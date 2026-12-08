#!/usr/bin/env node
"use strict";
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const assert = require("node:assert/strict");
const postcss = require("postcss");
const { spawnSync } = require("node:child_process");

const root = path.resolve(__dirname, "..");
const read = p => fs.readFileSync(path.join(root, p), "utf8");
let passed = 0;
function check(name, fn) {
  try { fn(); passed++; console.log(`PASS ${name}`); }
  catch (error) { console.error(`FAIL ${name}: ${error.message}`); process.exitCode = 1; }
}
function parseArray(source, name) {
  const re = new RegExp(`const ${name}\\s*=\\s*(\\[[\\s\\S]*?\\]);`);
  const match = source.match(re);
  assert.ok(match, `array ${name} not found`);
  return JSON.parse(match[1]);
}

const html = read("index.html");
const configSource = read("js/config.js");
const core = read("js/core.js");
const systems = read("js/systems.js");
const scriptFiles = ["js/config.js", "js/audio.js", "js/core.js", "js/systems.js", "js/room-enhancements.js", "js/preferences.js"];
const cssFiles = ["style.css", "menu.css", "biomes.css", "animations.css", "theme-cute.css", "theme-dark.css", "theme-v14.4.css"];

check("Sintaxe JavaScript dos seis módulos", () => {
  for (const file of scriptFiles) new vm.Script(read(file), { filename: file });
});
check("Parsing das seis folhas CSS", () => {
  for (const file of cssFiles) postcss.parse(read(file), { from: file });
});
check("HTML sem IDs duplicados", () => {
  const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map(m => m[1]);
  assert.ok(ids.length >= 70, `expected >=70 IDs, got ${ids.length}`);
  assert.equal(new Set(ids).size, ids.length, "duplicate HTML id found");
});
check("Referências locais do HTML existem", () => {
  const refs = [...html.matchAll(/\b(?:src|href)=["']([^"']+)["']/g)].map(m => m[1]);
  for (const ref of refs) {
    if (/^(?:https?:|data:|#|mailto:|javascript:)/i.test(ref)) continue;
    const clean = decodeURIComponent(ref.split(/[?#]/, 1)[0]);
    assert.ok(fs.existsSync(path.join(root, clean)), `missing local reference: ${ref}`);
  }
});
check("Versão 14.4 e cache das referências", () => {
  assert.match(configSource, /VERSION:\s*14\.4/);
  assert.match(configSource, /gag-save-v14\.4/);
  assert.match(configSource, /gag-prefs-v14\.4/);
  assert.match(html, /Grow a Garden 2D — v14\.4/);
  assert.ok(html.includes("theme-cute.css?v=14.4"));
  for (const f of ["js/config.js", "js/audio.js", "js/core.js", "js/systems.js"]) {
    assert.ok(html.includes(`${f}?v=14.4`), `missing 14.2 cache tag for ${f}`);
  }
});

const raw = parseArray(core, "RAW");
const endFruits = parseArray(core, "END_FRUITS");
const ascended = parseArray(core, "ASCENDED_FRUITS");
const cropIds = [...raw.map(x => x[0]), ...endFruits.map(x => x[0]), ...ascended.map(x => x[0])];
const fruitDir = path.join(root, "assets/fruits");
const svgFiles = fs.readdirSync(fruitDir).filter(f => f.toLowerCase().endsWith(".svg"));
check("Catálogo: 105 frutas únicas e 105 ilustrações", () => {
  assert.equal(cropIds.length, 105, `catalog has ${cropIds.length} fruit records`);
  assert.equal(new Set(cropIds).size, 105, "duplicate crop IDs");
  assert.equal(svgFiles.length, 105, `found ${svgFiles.length} SVGs`);
  const art = new Set(svgFiles.map(f => f.replace(/\.svg$/i, "")));
  for (const id of cropIds) assert.ok(art.has(id), `missing fruit artwork: ${id}`);
});
check("SVGs bem formados e música em formato MP3", () => {
  const py = spawnSync("python3", ["-c", `import pathlib,xml.etree.ElementTree as ET,sys\np=pathlib.Path(sys.argv[1])\nfiles=list(p.glob('*.svg'))\nfor f in files: ET.parse(f)\nprint(len(files))`, fruitDir], { encoding: "utf8" });
  assert.equal(py.status, 0, py.stderr || "SVG parsing failed");
  assert.equal(Number(py.stdout.trim()), 105);
  const audio = spawnSync("file", [path.join(root, "assets/audio/relaxed-scene.mp3")], { encoding: "utf8" });
  assert.equal(audio.status, 0);
  assert.match(audio.stdout, /MPEG|Audio/i);
});

check("Economia: margens progressivas coerentes por raridade", () => {
  const block = core.match(/const SELL_MARGIN\s*=\s*Object\.freeze\([\s\S]*?\);\s*function cropSellPrice\(seed, rarity\)\{[^}]+\}/);
  assert.ok(block, "pricing function not found");
  const result = vm.runInNewContext(`${block[0]}; ({small:cropSellPrice(5,"common"),potato:cropSellPrice(8,"common"),mythic:cropSellPrice(1000000,"mythic"),secret:cropSellPrice(1000000,"secret"),margins:SELL_MARGIN})`);
  assert.equal(result.small, 8);
  assert.equal(result.potato, 12);
  assert.equal(result.margins.common, 1.5);
  assert.equal(result.margins.secret, 2.5);
  assert.ok(Object.values(result.margins).every(x => Number.isFinite(x) && x >= 1.5));
  assert.ok([5,8,15,150,1000,12345].every(seed => Number.isInteger(vm.runInNewContext(`${block[0]}; cropSellPrice(${seed}, "mythic")`))));
  assert.ok(result.mythic > 1_000_000);
  assert.ok(result.secret > result.mythic);
  const values = Object.values(result.margins);
  assert.ok(values.every((x,i) => x > 1 && (!i || x >= values[i-1])));
});
check("Preço de vendas de frutas míticas e superiores usa a mesma fórmula", () => {
  assert.match(core, /sell:cropSellPrice\(seed,"mythic"\)/);
  assert.match(core, /sell:cropSellPrice\(seed,r\)/);
  assert.doesNotMatch(core, /c\.sell=c\.seed===5\?8:c\.seed===8\?14/);
  assert.doesNotMatch(core, /Math\.floor\(seed\*1\.12\)/);
});
check("Progressão: oito estágios de fazenda até 30×30 no nível 56", () => {
  const ctx = { window: {} };
  vm.runInNewContext(configSource, ctx);
  const c = ctx.window.GAG_CONFIG;
  assert.equal(c.MAX_LEVEL, 56);
  assert.equal(c.MAX_FARM, 30);
  assert.equal(JSON.stringify(Array.from(c.FARM_STAGES, x => Array.from(x)[2])), JSON.stringify([1,10,20,30,38,46,52,56]));
  assert.equal(JSON.stringify(Array.from(c.FARM_STAGES.at(-1)).slice(0,2)), JSON.stringify([30,30]));
});
check("Níveis/rebirths/biomas controlam o desbloqueio de sementes", () => {
  assert.match(core, /function cropUnlocked\(c\)\{return !!c&&S\.level>=c\.lv&&\(S\.rebirths\|\|0\)>?=\(c\.rebirthRequired\|\|0\)/);
  assert.match(core, /function eligibleCrops\(\)\{return Object\.values\(CROPS\)\.filter\(c=>c\.seed>0&&c\.r!=="special"&&cropUnlocked\(c\)\)/);
  assert.match(systems, /const stages=\[/);
});
check("Encomendas: pagamento supera a venda direta e compra só os faltantes", () => {
  assert.match(core, /Math\.ceil\(plan\.directValue\*1\.25\)/);
  assert.match(core, /const payout=orderPayout\(o\),xp=orderXp\(o\)/);
  assert.match(core, /const buy=Math\.max\(0,q-available\)/);
  for (const field of ["ready", "growing", "ripeOnFarm", "owned"]) assert.ok(core.includes(field));
});
check("Semente misteriosa custa 7.000 e não paga dinheiro", () => {
  assert.match(core, /const PACK = \{cost:7000/);
  assert.match(core, /PACK_MONEY = \[\]/);
  assert.match(core, /Esta abertura não oferece prêmio em dinheiro/);
});
check("Pets: 30 companheiros, três por cada uma das dez raridades", () => {
  const petArray = systems.match(/const PETS_V13\s*=\s*\[([\s\S]*?)\];\s*PETS\.splice/);
  assert.ok(petArray, "PETS_V13 array not found");
  const entries = [...petArray[1].matchAll(/\{id:"([^"]+)"[\s\S]*?rarity:"([^"]+)"/g)].map(m => ({id:m[1],rarity:m[2]}));
  assert.equal(entries.length, 30);
  assert.equal(new Set(entries.map(p=>p.id)).size, 30);
  const rarityCounts = Object.fromEntries([...new Set(entries.map(p=>p.rarity))].map(r => [r,entries.filter(p=>p.rarity===r).length]));
  assert.equal(Object.keys(rarityCounts).length, 10);
  assert.ok(Object.values(rarityCounts).every(n=>n===3));
  assert.match(systems, /const EGG_INFO=\{/);
  assert.match(systems, /function petSlots\(\)\{return S\.level>=50\?5:S\.level>=35\?4:S\.level>=25\?3:S\.level>=15\?2:S\.level>=5\?1:0;\}/);
});
check("Biomas e habilidades existem", () => {
  const block = systems.match(/const BIOMES\s*=\s*\{([\s\S]*?)\n  \};/);
  assert.ok(block);
  const biomeCount = [...block[1].matchAll(/^\s{4}[a-zA-Z]+:\{/gm)].length;
  assert.equal(biomeCount, 14);
  const skills = systems.match(/const SKILLS\s*=\s*\{([\s\S]*?)\n  \};/);
  assert.ok(skills);
  assert.equal([...skills[1].matchAll(/^\s{4}[a-zA-Z]+:\{/gm)].length,12);
});
check("Fusão de frutas removida da interface e das ações", () => {
  assert.doesNotMatch(html, /data-tab="lab"|id="tab-lab"|fusionKind/);
  assert.doesNotMatch(core, /actions\.fuse|fusionPairs|hybridCatalog|fusionDiscoveries/);
  assert.doesNotMatch(systems, /consumeFusionItem|actions\.fuse|FusionItem|Laboratório de fusão/);
  assert.doesNotMatch(read("menu.css"), /#tab-lab/);
});
check("Vendedores: 75% bom, 25% maligno; aposta de 8.000 com prêmio acima do custo", () => {
  assert.match(systems, /const evil=prizePool\.length>0&&Math\.random\(\)<\.25/);
  assert.match(systems, /cost=8000/);
  assert.match(systems, /unitValue\(\`\$\{c\.id\}\|normal\|1\.00\`\)>8000/);
  assert.match(systems, /Math\.ceil\(reference\*\.75\)/);
  assert.match(systems, /addItem\(c\.id,"normal",\.65\)/);
});
check("Eventos e comerciantes seguem a frequência planejada", () => {
  assert.match(systems, /const VENDOR_INTERVAL=360000,VENDOR_DURATION=75000/);
  assert.match(systems, /const evil=prizePool\.length>0&&Math\.random\(\)<\.25/);
  assert.match(systems, /timedNext=now\+240000/);
});
check("Interface pastel está carregada e não reduz a área clicável da fazenda", () => {
  const theme = read("theme-cute.css");
  for (const token of ["--cute-mint", "--cute-pink", "--cute-lilac", "border-radius: 24px", ".tile.ready", "#gameArea"]) assert.ok(theme.includes(token));
  assert.match(read("style.css"), /#gameArea \.tile\{[^}]*pointer-events:auto/s);
  assert.match(theme, /\.tile\.ready/);
});
check("HUD tem contraste dedicado para dinheiro, nível, clima e cronômetro", () => {
  for (const id of ["coins", "lvl", "weather", "nextTimerPill"]) assert.ok(html.includes(`id="${id}"`), `missing ${id}`);
  for (const cls of ["pill-coins", "pill-level", "pill-weather", "pill-timer"]) assert.ok(html.includes(cls), `missing ${cls}`);
  const theme = read("theme-cute.css");
  assert.match(theme, /body\[class\*="biome-"\] header \.stats \.pill,\s*body\[class\*="biome-"\] header \.stats \.pill \*/);
  for (const id of ["#coins", "#lvl", "#weather", "#nextTimerPill"]) assert.ok(theme.includes(id), `missing high-contrast style for ${id}`);
});
check("Sistemas removidos não reaparecem no cliente", () => {
  const frontEnd = [html, ...scriptFiles.map(read), ...cssFiles.map(read)].join("\n");
  assert.doesNotMatch(frontEnd, /supabase|rankings?|\btrade\b/i);
  assert.match(read("menu.css"), /\.nuisance-event, \.mole-event, \.quick-harvest-event \{ display:none!important; \}/);
});
check("Multiplayer exige nome e valida versão/código da sala", () => {
  assert.match(html, /id="nameInput"[^>]*required/);
  assert.match(core, /function readName\(\)/);
  assert.match(core, /code\.length!==4/);
  assert.match(core, /Number\(m\.version\)!==VER/);
  assert.match(core, /const ROOM_SHARED_KEYS = \[/);
});


check("Multiplayer: colheita total permitida ao cliente e venda bloqueada", () => {
  const roomUi = read("js/room-enhancements.js");
  assert.match(roomUi, /actions\.harvestAll\s*=\s*\(\)\s*=>/);
  assert.match(roomUi, /roomRequest\("harvestAll",\s*\{\}\)/);
  assert.match(roomUi, /message\?\.action === "sell"/);
  assert.match(systems, /case "sell": fail\("Somente o host pode vender frutas nesta sala\."\);return;/);
  assert.match(core, /role==="client"\?""/);
});
check("Multiplayer: histórico de vendas e expulsão exclusivos do host", () => {
  const roomUi = read("js/room-enhancements.js");
  assert.match(roomUi, /S\.salesHistory\.unshift/);
  assert.match(roomUi, /Vendedor:/);
  assert.match(roomUi, /data-a="kick"/);
  assert.match(roomUi, /roomKicked/);
});
check("A publicação do estado compartilhado não redesenha a aba ativa", () => {
  const block = systems.match(/function publishSharedState\(\)\{([\s\S]*?)\n  \}/);
  assert.ok(block);
  assert.match(block[1], /refreshHudAndSeeds\(\)/);
  assert.doesNotMatch(block[1], /updateUI\(\)/);
});
check("Modo escuro opcional é persistido localmente", () => {
  assert.match(html, /id="darkModeChk"/);
  assert.ok(fs.existsSync(path.join(root,"theme-dark.css")));
  assert.match(read("js/preferences.js"), /gag-theme-dark-v1/);
  assert.match(read("js/preferences.js"), /dark-mode/);
});
check("Spotify Embed pessoal valida links e mantém seleção local", () => {
  assert.match(html, /id="spotifyUrl"/);
  assert.match(html, /id="spotifyPlayer"/);
  assert.match(read("js/preferences.js"), /gag-spotify-embed-v1/);
  assert.match(read("js/preferences.js"), /https:\/\/open\.spotify\.com\/embed/);
  assert.match(read("js/preferences.js"), /hostname\.toLowerCase\(\) !== "open\.spotify\.com"/);
});


check("Biomas aparecem em ordem crescente de nível e custo", () => {
  const block=systems.match(/const BIOMES\s*=\s*\{([\s\S]*?)\n  \};/);
  assert.ok(block);
  const rows=[...block[1].matchAll(/\w+:\{name:"[^"]+",emoji:"[^"]+",level:(\d+),cost:(\d+)/g)].map(m=>({level:+m[1],cost:+m[2]}));
  assert.equal(rows.length,14);
  assert.ok(rows.every((r,i)=>!i||(r.level>=rows[i-1].level&&r.cost>=rows[i-1].cost)));
  assert.match(systems,/Object\.entries\(BIOMES\)\.sort\(\(a,b\)=>a\[1\]\.level-b\[1\]\.level\|\|a\[1\]\.cost-b\[1\]\.cost\)/);
});
check("Progressão de XP e expansão desacelerada", () => {
  assert.match(core,/Math\.ceil\(80\*Math\.pow\(Math\.max\(1,l\),1\.95\)\)/);
  assert.match(systems,/n\*\.58/);
  assert.match(configSource,/\[30,30,56,10000000\]/);
  assert.match(core,/Math\.pow\(1\.85,l\)/);
  assert.match(core,/Math\.pow\(Math\.max\(0,c\.lv-1\),1\.35\)\*\.42/);
  assert.match(core,/c\.seed=Math\.ceil\(c\.baseSeed\*f\*1\.30\)/);
  assert.match(core,/S\.upgrades\?\.experience\|\|0\)\*0\.03/);
});
check("Controles da horta por setas e espaço", () => {
  assert.match(core,/event\.key===" "\)\{clickTile\(keyboardFarmIndex\)/);
  assert.match(core,/ArrowRight|ArrowLeft|ArrowUp|ArrowDown/);
  assert.match(read("theme-v14.4.css"),/\.tile\.keyboard-selected/);
});
check("Loja usa grade de cinco quantidades responsiva sem sobreposição", () => {
  assert.match(core,/\[1,5,10,15,25\]\.map/);
  const css=read("theme-v14.4.css");
  assert.match(css,/grid-template-columns:\s*repeat\(5,\s*minmax\(0,\s*1fr\)\)/);
  assert.match(css,/overflow:\s*hidden/);
});
check("Tutorial obrigatório: 5 segundos por etapa e sem pular/fechar", () => {
  assert.match(systems,/const TUTORIAL_STEP_MS=5000/);
  assert.match(systems,/if\(!tutorialReady\)\{toast/);
  assert.match(systems,/if\(!completed\|\|!tutorialReady\|\|tutorialIndex!==TUTORIAL_STEPS\.length-1\)/);
  assert.doesNotMatch(html,/tutorialSkip|tutorialClose|Pular tutorial|Fechar tutorial/);
});
check("Reduz trabalho de renderização: crescimento em 1s, snapshots espaçados e pets agrupados", () => {
  assert.match(core, /const dt=1000/);
  assert.match(core, /tickN%3===0/);
  assert.match(systems, /farmChanged=true;changed=true/);
  assert.match(systems, /if\(farmChanged\)\{renderFarm\(\);broadcastFarm\(\);\}/);
});
check("PeerJS trata peer-unavailable e restaura estado pessoal", () => {
  assert.match(systems,/hostConn\.on\("error"[\s\S]*?peer-unavailable/);
  assert.match(systems,/Host indisponível: código incorreto, host offline ou sala fechada/);
  assert.match(systems,/joinTimeout=setTimeout\(\(\)=>failJoin\([\s\S]*?,12000\)/);
  assert.match(systems,/restorePersonalRoomState/);
});
check("Histórico de compras do host registra comprador, produto, quantidade e valor", () => {
  const room=read("js/room-enhancements.js");
  assert.match(room,/S\.purchaseHistory\.unshift/);
  assert.match(room,/Comprador:/);
  assert.match(room,/purchaseInfo\(action,payload\)/);
  assert.match(room,/category/);
});
check("Ações de rede não publicam dois snapshots completos ao plantar/colher", () => {
  assert.match(systems,/!\(\["plant","harvest","harvestAll"\]\.includes\(m\.t\)\)/);
});

if (!process.exitCode) console.log(`\n${passed} verificações estáticas/estruturais passaram.`);
