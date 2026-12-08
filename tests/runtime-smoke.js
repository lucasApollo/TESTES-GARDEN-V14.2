#!/usr/bin/env node
"use strict";
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const assert = require("node:assert/strict");

const root = path.resolve(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
class ClassList {
  constructor(){ this.values = new Set(); }
  add(...xs){ xs.forEach(x=>this.values.add(x)); }
  remove(...xs){ xs.forEach(x=>this.values.delete(x)); }
  contains(x){ return this.values.has(x); }
  toggle(x, force){ const on = force === undefined ? !this.values.has(x) : !!force; on ? this.add(x) : this.remove(x); return on; }
}
class MockStyle { setProperty(k,v){this[k]=v;} removeProperty(k){delete this[k];} }
class MockElement {
  constructor(id="") { this.id=id; this.classList=new ClassList(); this.style=new MockStyle(); this.dataset={}; this.children=[]; this.attributes={}; this.value=""; this.checked=false; this.disabled=false; this.open=false; this.textContent=""; this.innerHTML=""; this.files=[]; this.scrollTop=0; this.clientWidth=900; this.clientHeight=640; this.parentElement=null; this.events={}; this.tagName="DIV"; }
  addEventListener(n,fn){ this.events[n]=fn; }
  removeEventListener(n){ delete this.events[n]; }
  appendChild(x){ this.children.push(x); x.parentElement=this; return x; }
  removeChild(x){ this.children=this.children.filter(y=>y!==x); return x; }
  replaceWith(x){ if(this.parentElement){const a=this.parentElement.children;const i=a.indexOf(this);if(i>=0)a[i]=x;} }
  setAttribute(k,v){this.attributes[k]=String(v);}
  getAttribute(k){return this.attributes[k]??null;}
  querySelectorAll(){return [];}
  querySelector(){return null;}
  closest(){return null;}
  getBoundingClientRect(){return {left:0,top:0,width:500,height:500,right:500,bottom:500};}
  insertAdjacentHTML(_where,html){this.innerHTML+=html;}
  click(){this.events.click?.({target:this,currentTarget:this,preventDefault(){}});}
  focus(){}
  remove(){ if(this.parentElement)this.parentElement.removeChild(this); }
  getContext(){return null;}
}
const elements = new Map();
const get = id => { if(!elements.has(id)) elements.set(id,new MockElement(id)); return elements.get(id); };
for (const m of html.matchAll(/\bid=["']([^"']+)["']/g)) get(m[1]);
const document = {
  hidden:false, body:get("body"), documentElement:get("html"), fullscreenElement:null,
  getElementById:get,
  querySelectorAll:()=>[],
  createElement:t=>{const e=new MockElement(t);e.tagName=String(t).toUpperCase();return e;},
  createTextNode:t=>({textContent:String(t)}),
  addEventListener(){}, removeEventListener(){}, dispatchEvent(){},
};
const storage = new Map();
const localStorage = {getItem:k=>storage.has(k)?storage.get(k):null,setItem:(k,v)=>storage.set(k,String(v)),removeItem:k=>storage.delete(k)};
let randomCursor = .137;
const math = Object.create(Math); math.random = () => { randomCursor = (randomCursor + .371) % 1; return randomCursor; };
const window = {addEventListener(){},removeEventListener(){},document,localStorage,navigator:{userAgent:"mock-runtime"}};
const context = {
  console, document, window, localStorage,
  location:{href:"file:///index.html",reload(){}}, navigator:window.navigator,
  confirm:()=>false, alert(){}, prompt:()=>null,
  addEventListener(){}, removeEventListener(){},
  setTimeout:()=>1, clearTimeout(){}, setInterval:()=>1, clearInterval(){},
  requestAnimationFrame:()=>1, cancelAnimationFrame(){},
  Blob, URL, FileReader:class { readAsText(){} },
  Math:math, Date, JSON, Map, Set, WeakMap, Promise,
  performance:{now:()=>0}, Audio:class{play(){return Promise.resolve();}pause(){}},
  Peer:undefined,
};
window.window=window; context.globalThis=context; vm.createContext(context);
function run(file){ vm.runInContext(fs.readFileSync(path.join(root,file),"utf8"),context,{filename:file,timeout:5000}); }
const results=[];
function test(name,fn){try{fn();results.push(`PASS ${name}`);}catch(e){results.push(`FAIL ${name}: ${e.stack||e.message}`);}}

for (const f of ["js/config.js","js/audio.js","js/core.js","js/systems.js"]) run(f);

test("Inicialização do jogo no DOM simulado",()=>{
  assert.equal(vm.runInContext("VER",context),14.2);
  assert.ok(vm.runInContext("S && F && Array.isArray(F.t)",context));
  assert.ok(vm.runInContext("typeof actions.tab === 'function'",context));
  assert.ok(vm.runInContext("typeof clickTile === 'function'",context));
});

test("Renderização das abas principais e sistemas adicionais",()=>{
  for (const tab of ["shop","bag","orders","market","book","pets","skills","rebirth","biomes","workshop","missions","lab"]) {
    vm.runInContext(`actions.tab({tab:${JSON.stringify(tab)}})`,context);
    const node=get(tab==="cfg"?"stats":`tab-${tab}`);
    assert.ok(node.innerHTML.length>0,`tab ${tab} produced no markup`);
  }
  assert.match(html,/id="tab-mp"[\s\S]*?Multiplayer cooperativo/);
  assert.match(html,/id="tab-cfg"[\s\S]*?Exportar progresso/);
});

test("Bloqueio de sementes acima do nível/rebirth",()=>{
  const allowed=vm.runInContext('cropUnlocked(CROPS.carrot)',context);
  const blocked=vm.runInContext('cropUnlocked(CROPS.aurora_melon)',context);
  assert.equal(allowed,true);
  assert.equal(blocked,false);
});

test("Plantio manual consome semente e cria a planta",()=>{
  vm.runInContext(`S.sfx=0; S.reduce=1; S.level=1; S.rebirths=0; S.activeBiome="garden"; S.unlockedBiomes=["garden"]; S.seeds={carrot:1}; sel="carrot"; F=ownFarm; role="solo"; clickTile(0);`,context);
  assert.equal(vm.runInContext('S.seeds.carrot||0',context),0);
  assert.equal(vm.runInContext('F.t[0].crop==="carrot"',context),true);
  assert.equal(vm.runInContext('S.stats.planted',context)>=1,true);
});

test("Colheita manual adiciona fruta ao inventário",()=>{
  vm.runInContext(`F.t[0].stage=3; F.t[0].prog=F.t[0].grow; F.t[0].rdy=Date.now()-10000; clickTile(0);`,context);
  assert.equal(vm.runInContext('S.stats.harvested>0',context),true);
  assert.equal(vm.runInContext('Object.keys(S.items).some(k=>k.startsWith("carrot|"))',context),true);
});

test("Encomenda calcula prêmio acima da venda direta",()=>{
  vm.runInContext(`S.items={"carrot|normal|1.00":1}; S.seeds={};`,context);
  const values=vm.runInContext(`(()=>{const o={id:"test",need:{carrot:1},coins:0};return {direct:orderPlan(o).directValue,payout:orderPayout(o)}})()`,context);
  assert.ok(values.payout>=Math.ceil(values.direct*1.25));
});

test("Entrega paga o mesmo valor apresentado na encomenda",()=>{
  vm.runInContext(`S.coins=100;S.items={"carrot|normal|1.00":1};S.orders=[{id:"pay-test",need:{carrot:1},coins:0,xp:5}];S.upgrades.orders=0;S.skills.merchant=2;S.skills.logistics=1;`,context);
  const before=vm.runInContext("S.coins",context);
  const shown=vm.runInContext("orderPayout(S.orders[0])",context);
  vm.runInContext("deliver(\"pay-test\")",context);
  const after=vm.runInContext("S.coins",context);
  assert.equal(after-before,shown);
  assert.equal(vm.runInContext("S.stats.orders",context)>=1,true);
});

test("Preços de venda sobem por raridade e cada unidade é inteira",()=>{
  const result=vm.runInContext(`(()=>{
    S.bonus=2; S.skills.tycoon=1; S.skills.harvester=1; S.upgrades.market=2;
    const rarities=["common","uncommon","rare","epic","legendary","mythic","celestial","divine","supreme","secret"];
    return {margins:rarities.map(r=>SELL_MARGIN[r]), common:cropSellPrice(100,"common"),secret:cropSellPrice(100,"secret"),unit:unitValue("carrot|normal|1.00"),money:money(1234.7)};
  })()`,context);
  assert.deepEqual(Array.from(result.margins),[1.5,1.6,1.7,1.8,1.9,2,2.1,2.2,2.3,2.5]);
  assert.equal(result.common,150);
  assert.equal(result.secret,250);
  assert.equal(Number.isInteger(result.unit),true);
  assert.equal(result.money,"1.235");
});

test("Todas as culturas compráveis têm venda inteira e respeitam o multiplicador",()=>{
  const result=vm.runInContext(`(()=>{
    S.bonus=8; S.skills.tycoon=10; S.skills.harvester=10; S.upgrades.market=10; S.rebirths=10; S.activeBiome="desert";
    const crops=Object.values(CROPS).filter(c=>c.seed>0);
    const badCrops=crops.filter(c=>!Number.isInteger(c.seed)||!Number.isInteger(c.sell)||c.sell<Math.ceil(c.seed*SELL_MARGIN[c.r])||c.sell!==cropSellPrice(c.seed,c.r));
    const unitValues=crops.flatMap(c=>Object.keys(MUT).map(m=>unitValue(c.id+"|"+m+"|1.00")));
    const goodsValues=["sauce","jam","chocolate","coffeeDrink"].flatMap(c=>Object.keys(MUT).map(m=>unitValue(c+"|"+m+"|1.00")));
    return {count:crops.length,badCrops:badCrops.map(c=>c.id),badUnits:[...unitValues,...goodsValues].filter(v=>!Number.isInteger(v)).length};
  })()`,context);
  assert.ok(result.count>=90,"expected broad crop catalog, got "+result.count);
  assert.deepEqual(Array.from(result.badCrops),[]);
  assert.equal(result.badUnits,0);
});

test("Saldo de sala é normalizado para moeda inteira",()=>{
  vm.runInContext('applySharedSnapshot({coins: 987.89, level: 1})',context);
  assert.equal(vm.runInContext('S.coins',context),987);
  assert.equal(vm.runInContext('Number.isInteger(S.coins)',context),true);
});

test("Compra de faltantes desconta sementes, crescimento, frutos prontos e estoque",()=>{
  vm.runInContext(`S.level=1;S.rebirths=0;S.activeBiome="garden";S.unlockedBiomes=["garden"];S.coins=100000;S.seeds={carrot:1};S.items={"carrot|normal|1.00":1};F.t[1]={crop:"carrot",stage:1,prog:100,grow:1000};F.t[2]={crop:"carrot",stage:3,prog:1000,grow:1000,rdy:Date.now()};`,context);
  const plan=vm.runInContext('orderSeedPlan({need:{carrot:6}})',context);
  assert.equal(plan.entries[0].ready,1);
  assert.equal(plan.entries[0].growing,1);
  assert.equal(plan.entries[0].ripeOnFarm,1);
  assert.equal(plan.entries[0].owned,1);
  assert.equal(plan.entries[0].buy,2);
});

test("Fusão consome os dois ingredientes quando ocorre falha",()=>{
  vm.runInContext(`S.level=1;S.rebirths=0;S.seeds={carrot:1,potato:1};S.items={};S.fusionPairs=[];S.fusionUsed=[];S.sfx=0;Math.random=()=>0;`,context);
  get("fusionKind").value="seed";get("fusionA").value="carrot";get("fusionB").value="potato";
  vm.runInContext('actions.fuse()',context);
  assert.equal(vm.runInContext('S.seeds.carrot||0',context),0);
  assert.equal(vm.runInContext('S.seeds.potato||0',context),0);
});

console.log(results.join("\n"));
const fails=results.filter(x=>x.startsWith("FAIL"));
console.log(`\n${results.length-fails.length}/${results.length} testes de execução simulada passaram.`);
if(fails.length)process.exitCode=1;
