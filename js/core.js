"use strict";
  const $ = id => document.getElementById(id); const VER = window.GAG_CONFIG?.VERSION ?? 14.9, KEY = window.GAG_CONFIG?.SAVE_KEY ?? "gag-save", OLD = "gag-save"; const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c])); const rnd = a => a[Math.floor(Math.random()*a.length)];
   const COLORS = ["#e74c3c","#3498db","#f1c40f","#9b59b6","#e67e22"]; const RAR = {common:["Comum","#7f8c8d"],uncommon:["Incomum","#27ae60"],rare:["Rara","#2980b9"],epic:["Épica","#8e44ad"],legendary:["Lendária","#e67e22"],mythic:["Mítica","#6c5ce7"],celestial:["Celestial","#16a085"],divine:["Divina","#d4a017"],supreme:["Suprema","#e84393"],secret:["Secreta","#29234a"],special:["Especial","#e84393"]};
  const RAW = [ ["carrot","🥕","Cenoura",5,8,6,1,"common"],["potato","🥔","Batata",8,14,8,1,"common"], ["tomato","🍅","Tomate",15,42,12,2,"common"],["lettuce","🥬","Alface",12,36,10,2,"common"], ["cucumber","🥒","Pepino",25,75,15,3,"uncommon"],["berry","🍓","Morango",30,95,20,3,"uncommon"], ["grape","🍇","Uva",40,125,20,4,"uncommon"],["corn","🌽","Milho",60,210,30,4,"uncommon"], ["eggplant","🍆","Berinjela",55,175,25,5,"uncommon"],["melon","🍉","Melancia",150,540,50,5,"rare"], ["pepper","🫑","Pimentão",90,310,32,6,"rare"],["pumpkin","🎃","Abóbora",100,340,35,7,"rare"], ["onion","🧅","Cebola",130,450,40,8,"rare"],["pineapple","🍍","Abacaxi",220,780,55,10,"epic"], ["coconut","🥥","Coco",350,1300,70,12,"epic"],["broccoli","🥦","Brócolis",450,1700,80,14,"epic"], ["avocado","🥑","Abacate",600,2400,90,16,"legendary"],["pitaya","🪷","Pitaya",800,3300,100,18,"legendary"], ["coffee","☕","Café",1000,4200,110,20,"legendary"],["cacao","🍫","Cacau",1500,6500,130,22,"legendary"],  ["rainbowflower","🌈","Flor Arco-íris",0,2500,90,1,"special"],["mushroom","🍄","Cogumelo Mágico",0,3500,100,1,"special"], ["goldapple","🍎","Maçã Dourada",0,5000,120,1,"special"],["crystal","💎","Flor de Cristal",0,7000,150,1,"special"], ["dragon","🐲","Planta Dragão",0,20000,200,1,"special"], ["moonflower","🌙","Flor da Lua",2500,12000,180,25,"mythic"], ["starfruit","⭐","Fruta Estelar",4000,22000,210,27,"mythic"], ["cosmicpumpkin","🪐","Abóbora Cósmica",6500,36000,240,30,"mythic"],
  ["orange","🍊","Laranja",180,620,48,9,"rare"],["tangerine","🍊","Bergamota",210,720,52,10,"rare"],["kiwi","🥝","Kiwi",280,980,60,11,"epic"],["blackberry","🫐","Amora",320,1150,65,12,"epic"],["apple","🍎","Maçã",240,850,58,10,"rare"],["pear","🍐","Pera",260,920,60,11,"rare"],["banana","🍌","Banana",300,1050,62,12,"epic"],["cherry","🍒","Cereja",380,1450,70,14,"epic"],["peach","🍑","Pêssego",420,1600,75,15,"epic"],["lemon","🍋","Limão",160,560,45,8,"rare"],["papaya","🧡","Mamão",500,1900,82,16,"epic"],["mango","🥭","Manga",650,2500,90,18,"legendary"],["watermelongold","🍈","Melão Dourado",1200,5200,115,22,"legendary"],["dragonfruit","🐉","Fruta-dragão",1800,8000,140,25,"mythic"],["blueberry","🫐","Mirtilo",550,2100,85,17,"epic"],["raspberry","🍇","Framboesa",460,1750,78,15,"epic"],["starberry","🌟","Morango Estelar",3200,16000,190,28,"mythic"],["cloudberry","☁️","Amora Celeste",4200,21000,210,30,"mythic"],["fireapple","🔥","Maçã Flamejante",5000,26000,225,32,"mythic"],["moonmelon","🌕","Melancia Lunar",5800,31000,235,34,"mythic"], ["cactusfruit","🌵","Fruta de Cacto",2200,11000,130,28,"legendary"], ["datefruit","🌴","Tâmara do Deserto",2600,14000,145,30,"mythic"], ["sunmelon","☀️","Melão Solar",3200,19000,170,34,"mythic"], ["coralberry","🪸","Fruta Coral",4500,23000,180,33,"mythic"], ["pearlmelon","🫧","Melão Pérola",5500,30000,210,38,"mythic"], ["seagrape","🌿","Uva do Mar",3800,18000,160,32,"legendary"], ["emberberry","🔥","Fruta de Brasa",6200,31000,220,38,"mythic"], ["lavatomato","🌋","Tomate Vulcânico",7000,35000,230,40,"mythic"], ["obsidianpumpkin","🖤","Abóbora Obsidiana",9000,50000,260,43,"mythic"], ["pixieflower","🌸","Flor Encantada",7500,42000,240,42,"mythic"], ["fairyberry","🧚","Fruta das Fadas",10000,62000,280,45,"mythic"], ["faemushroom","🍄","Cogumelo Feérico",6500,35000,230,40,"mythic"], ["snowpea","🫛","Ervilha da Neve",5000,28000,210,38,"legendary"], ["frostberry","❄️","Amora Congelada",8500,50000,270,45,"mythic"], ["icemelon","🧊","Melão de Gelo",9500,59000,290,48,"mythic"], ["acaciaberry","🫐","Amora da Savana",5200,27000,205,36,"mythic"], ["baobabfruit","🌳","Fruta Baobá",6100,33000,225,38,"mythic"], ["sunlionmelon","🦁","Melão do Leão",7200,39000,245,40,"mythic"], ["crystalberry","🔮","Amora de Cristal",8800,48000,255,43,"mythic"], ["geodemelon","💠","Melão Geodo",10500,62000,285,46,"mythic"], ["glowmushroom","✨","Cogumelo Luminoso",7900,44000,250,44,"mythic"], ["sugarberry","🍬","Amora Açucarada",11000,65000,275,47,"mythic"], ["gumdropfruit","🍭","Fruta de Bala",12500,76000,300,49,"mythic"], ["cottoncandyflower","🍡","Flor Algodão-doce",14000,90000,320,50,"mythic"],["cloudpear","🍐","Pera das Nuvens",15500,98000,330,50,"mythic"],["auroragrape","🌌","Uva Aurora",17000,112000,340,50,"mythic"],["skyblossom","🌠","Flor Celeste",18500,125000,350,50,"mythic"],["junglefig","🪴","Figo da Selva",15000,94000,325,49,"mythic"],["vineberry","🌿","Amora Trepadeira",16500,108000,340,50,"mythic"],["elderflower","🌼","Flor Ancestral",18000,119000,350,50,"mythic"],["ghostberry","👻","Fruta Fantasma",16000,103000,330,49,"mythic"],["swamppear","🟢","Pera do Pântano",17500,115000,345,50,"mythic"],["bogmushroom","🍄","Cogumelo Sombrio",19500,132000,360,50,"mythic"]]; const CROPS = {}; RAW.forEach(r => CROPS[r[0]] = {id:r[0],e:r[1],n:r[2],seed:r[3],sell:r[4],grow:r[5]*1000,lv:r[6],r:r[7]}); ["moonflower","starfruit","cosmicpumpkin"].forEach(k => CROPS[k].biome="moon"); const BIOME_CROP_MAP={desert:["cactusfruit","datefruit","sunmelon"],ocean:["coralberry","pearlmelon","seagrape"],volcano:["emberberry","lavatomato","obsidianpumpkin"],enchanted:["pixieflower","fairyberry","faemushroom"],winter:["snowpea","frostberry","icemelon"],savanna:["acaciaberry","baobabfruit","sunlionmelon"],crystal:["crystalberry","geodemelon","glowmushroom"],candy:["sugarberry","gumdropfruit","cottoncandyflower"],sky:["cloudpear","auroragrape","skyblossom"],jungle:["junglefig","vineberry","elderflower"],marsh:["ghostberry","swamppear","bogmushroom"]}; Object.entries(BIOME_CROP_MAP).forEach(([b,ids])=>ids.forEach(id=>CROPS[id].biome=b));
  // Multiplicadores de venda por raridade. O valor base é o preço da semente;
  // a raridade aumenta o retorno, e Math.ceil garante moedas inteiras sem
  // pagar abaixo do multiplicador definido.
  const SELL_MARGIN = Object.freeze({common:1.47,uncommon:1.57,rare:1.67,epic:1.77,legendary:1.87,mythic:1.97,celestial:2.07,divine:2.17,supreme:2.27,secret:2.47});
  function cropSellPrice(seed, rarity){const base=Math.max(0,Math.floor(Number(seed)||0));const margin=SELL_MARGIN[rarity]||1.50;return Math.max(base+1,Math.ceil((base*Math.round(margin*100))/100));}
  Object.values(CROPS).forEach(c=>{c.baseSeed=c.seed;if(c.seed>0){const f=1+Math.pow(Math.max(0,c.lv-1),1.35)*.42;c.seed=Math.ceil(c.baseSeed*f*1.45);c.sell=cropSellPrice(c.seed,c.r);}});
  const END_FRUITS=[["nebula_peach","🍑","Pêssego Nebuloso",20500],["solar_berry","🌞","Amora Solar",21500],["galaxy_pear","🌌","Pera Galáctica",22500],["prism_melon","🔷","Melão Prisma",23500],["void_grape","🕳️","Uva do Vazio",24500],["nova_apple","💫","Maçã Nova",25500],["comet_cherry","☄️","Cereja Cometa",26500],["eclipse_plum","🌑","Ameixa Eclipse",27500],["nebula_orange","🪐","Laranja Nebulosa",28500],["stardust_fig","✨","Figo Estelar",29500],["infinity_berry","♾️","Amora Infinita",30500],["astral_coconut","🥥","Coco Astral",31500]];
  END_FRUITS.forEach(([id,e,n,baseSeed])=>{const lv=50,seed=Math.ceil(baseSeed*(1+Math.pow(lv-1,1.35)*.42)*1.45);CROPS[id]={id,e,n,baseSeed,seed,sell:cropSellPrice(seed,"mythic"),grow:480000,lv,r:"mythic"};});
  const ASCENDED_FRUITS=[
    ["aurora_melon","🌌","Melão Aurora",32300,"celestial",6],["starlight_peach","🌠","Pêssego Estelar",33100,"celestial",6],["comet_berry","☄️","Amora Cometa",33900,"celestial",6],
    ["divine_citrus","🍊","Cítrico Divino",34700,"divine",7],["sun_crown_apple","🍎","Maçã Coroa Solar",35500,"divine",7],["blessed_dragonfruit","🐉","Fruta-dragão Abençoada",36300,"divine",7],
    ["titan_watermelon","🍉","Melancia Titânica",37100,"supreme",8],["royal_pomegranate","👑","Romã Real",37900,"supreme",8],["crown_coconut","🥥","Coco da Coroa",38700,"supreme",8],
    ["void_mango","🥭","Manga do Vazio",39500,"secret",9],["genesis_fruit","🌌","Fruta Gênesis",40300,"secret",9],["eternity_berry","♾️","Amora da Eternidade",41100,"secret",9]
  ];
  ASCENDED_FRUITS.forEach(([id,e,n,baseSeed,r,rebirthRequired])=>{const lv=50,seed=Math.ceil(baseSeed*(1+Math.pow(lv-1,1.35)*.42)*1.45);CROPS[id]={id,e,n,baseSeed,seed,sell:cropSellPrice(seed,r),grow:540000,lv,r,rebirthRequired};});
  // Pacotinho de semente: cor pela raridade, fruta no rótulo (só CSS, leve)
  function seedIcon(c,size=30){return `<span class="seed-pack" style="--pk:${RAR[c.r]?.[1]||"#7f8c8d"};font-size:${size}px" role="img" aria-label="Semente de ${esc(c.n)}"><img class="seed-crop-sprite" src="assets/plants/${encodeURIComponent(c.id)}-seed.png" alt="" loading="lazy" onerror="this.onerror=null;this.replaceWith(document.createTextNode('${String(c.e||"🍓").replace(/'/g,"&#39;")}'))"></span>`;}
  function cropIcon(c,size=28){if(!c)return `<span class="crop-emoji" style="width:${size}px;height:${size}px">🍓</span>`;const fallback=String(c.e||"🍓").replace(/'/g,"&#39;");return `<img class="crop-icon" src="assets/plants/${encodeURIComponent(c.id)}-ready.png" width="${size}" height="${size}" alt="${esc(c.n)}" loading="lazy" onerror="this.onerror=null;this.replaceWith(document.createTextNode('${fallback}'))">`; }
  const rarityRank={common:0,uncommon:1,rare:2,epic:3,legendary:4,mythic:5,celestial:6,divine:7,supreme:8,secret:9,special:10};
  const SOIL_TIERS=[{name:"Pobre",emoji:"🟤",cost:0,bonus:0},{name:"Comum",emoji:"🌱",cost:7500,bonus:.04},{name:"Fértil",emoji:"🌿",cost:35000,bonus:.09},{name:"Rico",emoji:"🌻",cost:150000,bonus:.16},{name:"Lendário",emoji:"✨",cost:600000,bonus:.25}];
  const rebirthRarities=["epic","legendary","mythic","celestial","divine","supreme","secret"];
  Object.values(CROPS).forEach(c=>{if(["common","uncommon","rare","special"].includes(c.r))c.rebirthRequired=0;});
  rebirthRarities.forEach((rarity,index)=>{
    const sequence=Object.values(CROPS).filter(c=>c.r===rarity).sort((a,b)=>(a.baseSeed||a.seed)-(b.baseSeed||b.seed)||a.n.localeCompare(b.n));
    const midpoint=Math.ceil(sequence.length/2),firstRebirth=1+index*2;
    sequence.forEach((crop,i)=>{crop.rebirthRequired=i<midpoint?firstRebirth:firstRebirth+1;});
  });
 // XP acompanha o tempo de espera e a raridade sem saltos: 2 XP por segundo
 // nas culturas acima das duas iniciais. Cenoura=1+3; batata=2+5; teto=3.000.
 const xpOrder=Object.values(CROPS).sort((a,b)=>((rarityRank[a.r]??10)-(rarityRank[b.r]??10))||a.grow-b.grow||a.seed-b.seed);
 xpOrder.forEach((c,i,all)=>{
   const seconds=i===0?6:i===1?8:Math.round(8+1492*Math.pow((i-1)/Math.max(1,all.length-2),1.35));
   c.grow=seconds*1000;
   const total=i===0?4:i===1?7:Math.min(3000,Math.round(seconds*2));
   c.xpPlant=i===0?1:i===1?2:Math.max(1,Math.round(total*.25));
   c.xp=total-c.xpPlant;
 });
 const SPECIAL_W = {rainbowflower:30,mushroom:28,goldapple:24,crystal:13,dragon:5}; const MUT = {normal:{n:"Normal",x:1,i:""},gold:{n:"Dourada",x:3,i:"✨"},rainbow:{n:"Arco-íris",x:10,i:"🌈"},frozen:{n:"Congelada",x:4,i:"🧊"},giant:{n:"Gigante",x:1.5,i:"🦣"},electric:{n:"Elétrica",x:2,i:"⚡"},shadow:{n:"Sombria",x:3.2,i:"🌑"},crystal:{n:"Cristalina",x:3.5,i:"💎"},ghost:{n:"Fantasma",x:4,i:"👻"},flame:{n:"Flamejante",x:4.5,i:"🔥"}}; const WEATHER = {sun:"☀️ Sol",rain:"🌧️ Chuva (crescimento 2x)",storm:"⛈️ Tempestade (+10% crescimento e mutação elétrica)",snow:"❄️ Neve (+12% crescimento e mutação congelada)",fog:"🌫️ Neblina (+8% crescimento e chance dourada)",rainbow:"🌈 Arco-íris (+25% crescimento e chance muito maior de mutação Arco-íris)",meteor:"☄️ Meteoros (+15% crescimento e colheitas valem 4x)",summer:"🏖️ Festival de Verão (+30% crescimento e mutação dourada)",winterfest:"⛄ Festival de Inverno (+15% crescimento e mutação congelada)",halloween:"🎃 Noite de Halloween (+12% crescimento e mutações especiais)",christmas:"🎄 Natal na Fazenda (+20% crescimento e mutação congelada)"}; const WPOOL = [["rain",26],["storm",13],["snow",16],["fog",13],["rainbow",12],["meteor",8],["summer",4],["winterfest",3],["halloween",2.5],["christmas",2.5]]; const DIMS = window.GAG_CONFIG?.FARM_STAGES || [[3,3,1,0],[6,6,8,1200],[9,9,16,10000],[12,12,24,50000],[16,16,32,250000],[20,20,40,1000000],[25,25,48,3500000],[30,30,56,10000000]];
  const PACK = {cost:5000,odds:[["common",58],["uncommon",24],["rare",11],["epic",5],["legendary",1.6],["mythic",0.4],["celestial",0.08],["divine",0.025],["supreme",0.008],["secret",0.002]]}; const EXTRA_UPGRADES={harvest:{name:"Colheita dupla",emoji:"🌾",desc:"Aumenta a chance de receber uma fruta extra ao colher.",base:4500,max:10},mutation:{name:"Genética arco-íris",emoji:"🧬",desc:"Aumenta a chance de mutações especiais.",base:6000,max:10},orders:{name:"Negociador",emoji:"📦",desc:"Aumenta as moedas e o XP das encomendas.",base:5000,max:10},experience:{name:"Estudioso",emoji:"⭐",desc:"Concede 3% mais XP por nível desta melhoria.",base:12500,max:10},irrigation:{name:"Irrigação avançada",emoji:"🚿",desc:"Aumenta a eficiência e o alcance dos irrigadores.",base:4000,max:10},market:{name:"Mestre do mercado",emoji:"💹",desc:"Aumenta o valor de venda de todas as colheitas em 3% por nível.",base:7000,max:10},growth:{name:"Botânica acelerada",emoji:"🌱",desc:"Acelera o crescimento das plantas em 3,5% por nível.",base:6500,max:10},seedSaver:{name:"Semeadura econômica",emoji:"🌰",desc:"Dá chance de não consumir a semente ao plantar.",base:8000,max:10},packLuck:{name:"Sorte misteriosa",emoji:"🍀",desc:"Aumenta as chances de receber frutas raras na Semente Misteriosa.",base:10000,max:10},seedBonus:{name:"Colheita de sementes",emoji:"🌾",desc:"Aumenta a chance de receber uma semente de volta ao colher (2% por nível).",base:9000,max:10},fertilizerSaver:{name:"Composto econômico",emoji:"🧪",desc:"Dá chance de preservar o fertilizante usado (3% por nível).",base:8500,max:10},weatherBoost:{name:"Sintonia climática",emoji:"🌦️",desc:"Acelera o crescimento em 2% por nível durante climas especiais.",base:9500,max:10}}; const extraUpgradeCost=k=>Math.ceil(EXTRA_UPGRADES[k].base*1.25*Math.pow(1.90,Math.max(0,S.upgrades?.[k]||0))); const MAX_UPG = 8, FZ_NEED = 99999999, FZ_MS = 0, MULT_CAP = 4, GROW_CAP = 3; const xpNeed = l => Math.ceil(80*Math.pow(Math.max(1,l),1.95)); const upCost = l => Math.ceil(125*Math.pow(1.85,l)); const wpick = list => { let t=list.reduce((a,b)=>a+b[1],0)*Math.random(); for(const [k,w] of list){ if((t-=w)<=0) return k; } return list[0][0]; };
   const defState = () => ({v:VER,tutorialSeen:false,coins:30,seeds:{carrot:10},items:{},speed:0,bonus:0,upgrades:{harvest:0,mutation:0,orders:0,experience:0,irrigation:0,market:0,growth:0,seedSaver:0,packLuck:0,seedBonus:0,fertilizerSaver:0,weatherBoost:0},xp:0,level:1,name:"",color:COLORS[0],stats:{planted:0,harvested:0,sold:0,earned:0,bestCombo:0,bestSale:0,orders:0,fruitBought:0,fruitSpend:0,giantHarvests:0},disc:{},orders:[],size:0,rebirths:0,sfx:1,reduce:0,time:0,equippedPets:[],petLastActions:{},}); const mkTile = () => ({crop:null,stage:0,prog:0,grow:0,eta:null,owner:null,mut:"normal",rdy:0,ra:-1,soil:0}); const newFarm = (w,h) => ({w,h,t:Array.from({length:w*h},mkTile)}); function migrate(raw){   const s = Object.assign(defState(), raw);
   s.stats = Object.assign(defState().stats, raw.stats||{});
   if(raw && !raw.v && Object.keys(raw).length>0){      const m = raw.me || raw;
     s.coins = m.coins ?? 30; s.speed = m.speed||0; s.bonus = m.bonus||0; s.name = m.name||""; s.color = m.color||COLORS[0];
     s.items = {};
     for(const k in (m.inv||{})){ const n=m.inv[k], c=k.replace("_g",""); if(n>0 && CROPS[c]) s.items[`${c}|${k.endsWith("_g")?"gold":"normal"}|1.00`] = n; }     s.level = 5; s.size = 3; s.seeds = {carrot:5,tomato:5,berry:5,corn:5,melon:5};
    }   return s; }
function loadRaw(){
  // A chave canônica permanece estável entre versões. Migra saves das versões antigas
  // sem apagar progresso na atualização do jogo.
  const candidates=[KEY,"gag-save-v14.4","gag-save-v14.3","gag-save-v14.2","gag-save-v14.1","gag-save-v14.0",OLD];
  for(const key of [...new Set(candidates)]){
    try{const raw=JSON.parse(localStorage.getItem(key));if(raw&&typeof raw==="object"&&!Array.isArray(raw)){if(key!==KEY){try{localStorage.setItem(KEY,JSON.stringify(raw));}catch(e){}}return raw;}}catch(e){}
  }
  return null;
}
let offlineAwayMs=0;
function loadFarm(raw, S){   const f = raw && raw.farm;
   let farm;
   if(f && Array.isArray(f.t) && Number.isInteger(f.w) && Number.isInteger(f.h) && f.w>0 && f.h>0 && f.t.length===f.w*f.h) farm = f;
   else if(Array.isArray(f)) farm = {w:6,h:6,t:f.slice(0,36).map(o => o&&o.crop ? {crop:o.crop,stage:o.stage,prog:o.prog,grow:o.grow,owner:"host",mut:o.gold?"gold":"normal",rdy:0,ra:-1} : mkTile())};
   else { const d = DIMS[Math.max(0,Math.min(DIMS.length-1,Number(S.size)||0))]; farm = newFarm(d[0],d[1]); }
   if(!Array.isArray(farm.t)||farm.t.length!==farm.w*farm.h)farm=newFarm(3,3);
   farm.t = farm.t.map(t => (t.crop && !CROPS[t.crop]) ? mkTile() : Object.assign(mkTile(),t,{owner:t.crop?"host":null}));
   const awayMs=Math.max(0,Math.min(12*60*60*1000,Date.now()-(Number(raw?.lastSeenAt)||Date.now())));offlineAwayMs=awayMs;
   let readyDuringAbsence=0;
   farm.t.forEach(t=>{
     if(t.stage===3){t.rdy=Date.now()-5000;if(awayMs>60000)readyDuringAbsence++;}
     else if(t.crop&&awayMs>0){t.prog=Math.min(Number(t.grow)||0,(Number(t.prog)||0)+awayMs);if(t.eta!==null&&t.eta!==undefined)t.eta=Math.max(0,Number(t.eta)-Math.floor(awayMs/1000));if(t.prog>=(Number(t.grow)||0)){t.stage=3;t.eta=0;t.rdy=Date.now()-1000;readyDuringAbsence++;}}
   });
   if(readyDuringAbsence)S.offlineReadyCount=readyDuringAbsence;
   return farm; }
const rawSave = loadRaw(); const S = migrate(rawSave || {}); S.coins=Math.max(0,Math.floor(Number(S.coins)||0)); let F = loadFarm(rawSave, S), ownFarm = F;
if(F?.w&&F?.h){const exact=DIMS.findIndex(d=>d[0]===F.w&&d[1]===F.h);if(exact>=0)S.size=Math.max(Number(S.size)||0,exact);else{const fitting=DIMS.reduce((best,d,i)=>d[0]<=F.w&&d[1]<=F.h?i:best,-1);if(fitting>=0)S.size=Math.max(Number(S.size)||0,fitting);}}
let personalRoomBackup = null; const cloneData = value => JSON.parse(JSON.stringify(value)); if(/^Jogador\s*\d*$/i.test(String(S.name||""))) S.name=""; let lastBak = 0, saveBlocked = false; function save(){ if(saveBlocked) return;   try{
     const stateToSave=personalRoomBackup?personalRoomBackup.state:S;
     const farmToSave=personalRoomBackup?personalRoomBackup.farm:ownFarm;
     if(Date.now()-lastBak>60000){const cur=localStorage.getItem(KEY);if(cur){let slot=0;try{slot=(Number(localStorage.getItem(KEY+"-bak-index"))||0)%5;}catch(_){}try{localStorage.setItem(KEY+"-bak-"+slot,cur);localStorage.setItem(KEY+"-bak-index",String((slot+1)%5));localStorage.setItem(KEY+"-bak",cur);}catch(_){}}lastBak=Date.now();}
     const snapshot=Object.assign({},cloneData(stateToSave),{farm:cloneData(farmToSave),lastSeenAt:Date.now()});
     localStorage.setItem(KEY,JSON.stringify(snapshot));
   }catch(e){} } setInterval(save,5000); addEventListener("beforeunload",save);
   let soilUpgradeMode=false; let role="solo", myId="host", peer=null, hostConn=null; const conns={}, pendingConns=new Set(); let roomPacketHandler = null; let roomCommandHandler = null; let roomSessionId="", farmRevision=0, lastFarmRevision=0, lastHostHeartbeat=Date.now(); const processedRoomActions=new Map(); const players = {host:{name:S.name,color:S.color,lv:S.level,coins:S.coins,hv:S.stats.harvested}}; let wk="sun", wLeft=0, nextW=60000, mk={crop:null,left:0}, nextM=120000;let timedPhase="fruitWait",timedNext=Date.now()+240000; const book = {host:{cb:0,hc:0,fz:0}}; let myBook = {cb:0,hc:0,fl:0}, recvAt = performance.now(); let sel = null, tab = "shop", shopRarity = "common";
   function toast(t){ const e=$("toast"); e.textContent=t; e.classList.add("show"); clearTimeout(toast.t); toast.t=setTimeout(()=>e.classList.remove("show"),2200); }
function floatText(txt, el, color){   if(S.reduce || !el) return; const r=el.getBoundingClientRect(), d=document.createElement("div");
   d.className="float"; d.textContent=txt; d.style.left=(r.left+r.width/4)+"px"; d.style.top=r.top+"px"; if(color) d.style.color=color;
   document.body.appendChild(d); setTimeout(()=>d.remove(),1100); }
function animateTile(index,kind="plant"){if(S.reduce)return;const tile=tiles[index];if(!tile)return;const cls=kind==="harvest"?"harvest-burst":"plant-bloom";tile.classList.remove(cls);void tile.offsetWidth;tile.classList.add(cls);const particle=document.createElement("span");particle.className="tile-particle";particle.textContent=kind==="harvest"?"✨":kind==="grow"?"💚":"🌱";tile.appendChild(particle);setTimeout(()=>particle.remove(),850);setTimeout(()=>tile.classList.remove(cls),900);}
let actx; function beep(f=500,d=.1,type="sine"){   if(!S.sfx) return;if(window.GAGAudio?.tone){window.GAGAudio.tone(f===880?"level":f>=1100?"mutation":f>=850?"harvest":f>=600?"water":"plant");return;}
   try{ actx = actx || new (window.AudioContext||window.webkitAudioContext)();
     const o=actx.createOscillator(), g=actx.createGain(); o.type=type; o.frequency.value=f;
     g.gain.setValueAtTime(.1,actx.currentTime); g.gain.exponentialRampToValueAtTime(.001,actx.currentTime+d);
     o.connect(g); g.connect(actx.destination); o.start(); o.stop(actx.currentTime+d); }catch(e){} }
const money = n => Math.round(Number(n)||0).toLocaleString("pt-BR");
function awardCoins(amount){amount=Math.max(0,Math.floor(Number(amount)||0));if(!amount)return;S.coins+=amount;S.stats.earned=(S.stats.earned||0)+amount;}
function cropUnlocked(c){return !!c&&S.level>=c.lv&&(S.rebirths||0)>=(c.rebirthRequired||0)&&(!c.biome||((S.unlockedBiomes||["garden"]).includes(c.biome)&&S.activeBiome===c.biome));}
function eligibleCrops(){return Object.values(CROPS).filter(c=>c.seed>0&&c.r!=="special"&&cropUnlocked(c));}
function expansionBonus(){return Math.floor(Math.max(0,Number(S.size)||0)/3)*.05;}

   const ikey = (c,m,x) => `${c}|${m}|${x.toFixed(2)}`; const itemFactorLabel = x => x < 1 ? "revenda reduzida" : x > 1 ? `quantidade ×${Math.round(x)}` : "valor padrão"; function addItem(c,m,x,n=1){ const k=ikey(c,m,x); S.items[k]=(S.items[k]||0)+n; }
const parseKey = k => { const [c,m,x]=k.split("|"); return {c,m,x:parseFloat(x)}; }; const marketMul = c => (mk.crop===c && mk.left>0) ? 2 : 1; const sellMul = () => Math.min(1.65,(1 + 0.05*S.bonus) * (1 + ((S.skills&&S.skills.tycoon)||0)*0.02) * (1 + ((S.skills&&S.skills.harvester)||0)*0.01) * (1 + (S.upgrades?.market||0)*0.012)) * (1 + Math.max(0,Number(S.rebirths)||0)*0.03) * (S.activeBiome==="desert"?1.03:S.activeBiome==="candy"?1.04:S.activeBiome==="savanna"?1.02:1); function unitValue(k){ const {c,m,x}=parseKey(k); return Math.round(CROPS[c].sell * MUT[m].x * x * marketMul(c) * sellMul()); }
const invTotal = () => Object.values(S.items).reduce((a,b)=>a+b,0);
   function addXp(n){   n=Math.max(0,Math.round(n*(1+(S.upgrades?.experience||0)*0.03+(S.rebirths||0)*0.05))); S.xp += n;
   while(S.level<56 && S.xp>=xpNeed(S.level)){     S.xp -= xpNeed(S.level); S.level++; beep(880,.3,"triangle");
     const un = Object.values(CROPS).filter(c=>c.lv===S.level && c.r!=="special").map(c=>c.e).join(" ");
     const ex = DIMS.find(d=>d[2]===S.level);
     toast(`⭐ Nível ${S.level}! ${un?"Novas sementes: "+un:""} ${ex?"Nova expansão disponível!":""}`);
     floatText("LEVEL UP!", $("lvl"), "#ffd54a");
   } }   function bk(id){ return book[id] || (book[id]={hc:0,fz:0}); }
function growMult(i){   const t=F.t[i]; let m = ((wk==="rain"&&S.activeBiome!=="greenhouse")?2:1) * (bk(t.owner||"host").fz>Date.now()?2:1);
   if(t.mut==="electric") m*=1.3; m*=1+(SOIL_TIERS[Math.max(0,Math.min(4,Number(t.soil)||0))]?.bonus||0); m*=(1+expansionBonus())*(1+(S.rebirths||0)*.02); return Math.min(GROW_CAP,m); }
function rollMut(i){const p={gold:.05,rainbow:.003,frozen:.01,giant:.02,electric:.01};if(wk==="snow"&&S.activeBiome!=="greenhouse")p.frozen+=.08;if(wk==="storm"&&S.activeBiome!=="greenhouse")p.electric+=.08;if(wk==="rainbow"){p.rainbow+=.12;p.gold+=.02;}const keys=["giant","rainbow","frozen","electric","gold"],total=Object.values(p).reduce((a,b)=>a+b,0),extra=Math.min(.35,expansionBonus());if(Math.random()<Math.min(.95,total+extra)){return wpick(keys.map(k=>[k,p[k]+extra*(p[k]/total)]));}return "normal";}
function act(m){
  m.from=myId;
  if(role==="client"){
    if(!hostConn||!hostConn.open){toast("Conexão com o host perdida. Aguarde a reconexão antes de agir.");return false;}
    try{
      // Plantio e colheita seguem o mesmo canal autoritativo das demais ações
      // cooperativas, com sessão, ID único, deduplicação e confirmação do host.
      const action=m.t==="plant"?"plant":m.t==="harvest"?"harvest":m.t==="soilUpgrade"?"soilUpgrade":null;
      const payload=action==="plant"?{index:m.i,crop:m.crop}:action==="harvest"||action==="soilUpgrade"?{index:m.i}:null;
      if(action){
        hostConn.send({t:"roomCommand",action,payload,actionId:`${myId}-${Date.now()}-${Math.random().toString(36).slice(2,10)}`,session:roomSessionId});
      }else{
        m.actionId=`${myId}-${Date.now()}-${Math.random().toString(36).slice(2,10)}`;m.session=roomSessionId;hostConn.send(m);
      }
      return true;
    }catch(error){console.error("Falha ao enviar ação para o host:",error);toast("Não foi possível enviar a ação. Confira sua conexão.");return false;}
  }
  hostApply(m);return true;
}
function hostApply(m){
  const f=m.from||"host"; let tileFx=null;
  if(m.t==="harvestAll"){const ready=F.t.map((t,i)=>t.crop&&isTileReady(t)?i:-1).filter(i=>i>=0);if(!ready.length){if(f!=="host")reply(f,{t:"roomActionError",text:"Ainda não há plantas prontas para colher."});else toast("Ainda não há plantas prontas para colher.");return false;}ready.forEach(i=>hostApply({t:"harvest",i,from:f,bulk:true,silent:true}));renderFarm();broadcastFarm();updateUI();save();toast(`🧺 ${ready.length} plantas colhidas!`);return true;}
  if(m.t==="plant"){
    const i=Number.isInteger(+m.i)?+m.i:-1, c=CROPS[m.crop];
    if(!c||i<0||i>=F.t.length||F.t[i].crop){reply(f,{t:"roomActionError",text:"Esse canteiro não está disponível."});return false;}
    if((S.seeds[c.id]||0)<1){reply(f,{t:"roomActionError",text:`A fazenda não possui sementes de ${c.n}.`});return false;}
    if(!cropUnlocked(c)){reply(f,{t:"roomActionError",text:`${c.n} ainda está bloqueada. Confira nível, rebirth e bioma.`});return false;}
    const saveSeedChance=Math.min(.35,(S.upgrades?.seedSaver||0)*.025); if(Math.random()>=saveSeedChance){S.seeds[c.id]--;if(S.seeds[c.id]<=0)delete S.seeds[c.id];}else if(f==="host")toast("🌰 Semeadura econômica: a semente foi preservada!");
    S.stats.planted++;addXp(c.xpPlant,true);if(typeof progressMission==="function")progressMission("plant",1);
    const gm=Math.pow(0.9,Math.max(0,Math.min(8,S.speed||0)));
    const soilLevel=Math.max(0,Math.min(SOIL_TIERS.length-1,Number(F.t[i].soil)||0));F.t[i]=Object.assign(mkTile(),{crop:c.id,stage:1,prog:0,grow:c.grow*gm,eta:null,owner:f,mut:"normal",rdy:0,ra:-1,soil:soilLevel});F.t[i].eta=Math.max(1,Math.ceil(F.t[i].grow/1000/Math.max(.1,safeGrowValue(i))));F.t[i].mut=rollMut(i);tileFx={i,kind:"plant"};
  }else if(m.t==="harvest"){
    const i=Number.isInteger(+m.i)?+m.i:-1,t=F.t[i];
    if(!t||!t.crop){if(f!=="host")reply(f,{t:"roomActionError",text:"Não há planta neste espaço."});return false;}
    if(!isTileReady(t)){if(f!=="host")reply(f,{t:"roomActionError",text:"Essa planta ainda está crescendo."});else toast("🌱 Essa planta ainda está crescendo.");return false;}
    t.stage=3;t.prog=Math.max(Number(t.prog)||0,Number(t.grow)||0);t.rdy=t.rdy||Date.now();
    const cropId=t.crop,mutation=t.mut||"normal",fertExtraChance=Math.max(0,Math.min(1,Number(t.fertExtraChance)||0)),beforeCount=Object.values(S.items||{}).reduce((sum,q)=>sum+(Number(q)||0),0);
    const b=bk(f);const label="";
    const x=Math.min(MULT_CAP,(wk==="meteor"?4:1));b.hc=0;b.fz=0;
    const got={t:"got",i,crop:cropId,mut:mutation,x,label}; tileFx={i,kind:"harvest"};
    try{handle(got);}catch(error){
      console.error("Falha ao atualizar efeitos de colheita; aplicando recompensa de segurança.",error);
      const afterCount=Object.values(S.items||{}).reduce((sum,q)=>sum+(Number(q)||0),0);
      if(afterCount===beforeCount){addItem(cropId,mutation,x);S.stats.harvested=(S.stats.harvested||0)+1;if(mutation==="giant")S.stats.giantHarvests=(S.stats.giantHarvests||0)+1;}
    }finally{const soilLevel=Math.max(0,Math.min(SOIL_TIERS.length-1,Number(t.soil)||0));F.t[i]=Object.assign(mkTile(),{soil:soilLevel});}
    if(fertExtraChance>0&&Math.random()<fertExtraChance){addItem(cropId,mutation,x);toast("🧺 O fertilizante de colheita gerou uma fruta extra!");}
    const extraChance=Math.min(.5,(S.upgrades?.harvest||0)*.025+(S.skills?.gardener||0)*.02+(S.activeBiome==="savanna"?.03:0));
    if(Math.random()<extraChance){addItem(cropId,mutation,x,1);if(f!=="host")reply(f,{t:"extraHarvest",crop:cropId,mut:mutation,index:i});}
    const seedReturn=Math.min(.45,(S.upgrades?.seedBonus||0)*.02+(S.activeBiome==="jungle"?.04:0));
    if(Math.random()<seedReturn){S.seeds[cropId]=(S.seeds[cropId]||0)+1;if(f==="host")toast(`🌱 Você recuperou uma semente de ${CROPS[cropId].n}!`);else reply(f,{t:"seedReturn",crop:cropId,index:i});}
    if(f!=="host")reply(f,Object.assign({},got,{sharedApplied:true,shared:getSharedSnapshot()}));
  }else if(m.t==="soilUpgrade"){
    const i=Number.isInteger(+m.i)?+m.i:-1,t=F.t[i];
    if(!t||i<0||i>=F.t.length){reply(f,{t:"roomActionError",text:"Canteiro inválido para melhorar o solo."});return false;}
    const current=Math.max(0,Math.min(SOIL_TIERS.length-1,Number(t.soil)||0));
    if(current>=SOIL_TIERS.length-1){if(f!=="host")reply(f,{t:"roomActionError",text:"Este canteiro já possui solo lendário."});else toast("Este canteiro já possui solo lendário.");return false;}
    const next=current+1,cost=SOIL_TIERS[next].cost;
    if(S.coins<cost){if(f!=="host")reply(f,{t:"roomActionError",text:`São necessárias ${money(cost)} moedas para melhorar o solo.`});else toast(`São necessárias 💰${money(cost)} moedas.`);return false;}
    S.coins-=cost;t.soil=next;if(typeof progressMission==="function")progressMission("soil",1);tileFx={i,kind:"grow"};
    toast(`${SOIL_TIERS[next].emoji} Solo ${SOIL_TIERS[next].name} comprado por 💰${money(cost)}!`);
  }else if(m.t==="expand"&&f==="host"){doExpand();return true;}
  if(m.silent)return true;renderFarm();if(tileFx&&!S.reduce)animateTile(tileFx.i,tileFx.kind);broadcastFarm();if(m.t==="plant")refreshHudAndSeeds();else updateUI();save();return true;
}
function reply(to,m){
  if(to==="host"){handle(m);return true;}
  const direct=conns[to];
  if(direct?.open){try{direct.send(m);return true;}catch(error){console.warn("Falha ao responder ao participante:",error);}}
  const peerList=peer?.connections?.[to];
  for(const candidate of (Array.isArray(peerList)?peerList:[peerList]))if(candidate?.open){try{candidate.send(m);return true;}catch(error){console.warn("Falha ao responder pelo canal PeerJS:",error);}}
  return false;
}
function activeRoomConnections(){
  const found=new Set();
  // A conexão é indexada pelo peerId que recebeu o handshake. Não dependa
  // exclusivamente de connection.peer: alguns transportes/test doubles não o expõem.
  for(const [peerId,connection] of Object.entries(conns)){
    if(players[peerId]&&connection?.open&&typeof connection.send==="function")found.add(connection);
  }
  const peerConnections=peer?.connections;
  if(peerConnections&&typeof peerConnections==="object"){
    for(const [peerId,group] of Object.entries(peerConnections)){
      if(!players[peerId])continue;
      for(const connection of (Array.isArray(group)?group:[group])){
        if(connection?.open&&typeof connection.send==="function")found.add(connection);
      }
    }
  }
  return [...found];
}
function broadcast(m){
  for(const connection of activeRoomConnections()){
    try{connection.send(m);}catch(error){console.warn("Falha ao transmitir mensagem para um participante:",error);}
  }
}
const ROOM_SHARED_KEYS = [
  "coins","seeds","items","speed","bonus","xp","level","stats","disc","orders","size",
  "skills","skillPoints","unlockedBiomes","activeBiome","rebirths","rebirthShards","upgrades","structures","structureItems","jobs",
  "pets","petEgg","equippedPet","equippedPets","fertilizer","eggRecords","eventDiscoveries","petDiscoveries","missions","missionDay","weeklyMissions","missionWeek",
  "achievements","titles","activeTitle","lastDailySpin","roomSeconds","roomRewardsClaimed","fertilizers"
];
function getSharedSnapshot(){
  const out={};
  for(const key of ROOM_SHARED_KEYS)if(S[key]!==undefined)out[key]=cloneData(S[key]);
  return out;
}
function applySharedSnapshot(snapshot){
  if(!snapshot||typeof snapshot!=="object")return;
  for(const key of ROOM_SHARED_KEYS)if(Object.prototype.hasOwnProperty.call(snapshot,key))S[key]=cloneData(snapshot[key]);
  S.coins=Math.max(0,Math.floor(Number(S.coins)||0));
  S.level=Math.max(1,Math.min(56,Math.floor(Number(S.level)||1)));
  S.seeds=S.seeds&&typeof S.seeds==="object"&&!Array.isArray(S.seeds)?S.seeds:{};
  S.items=S.items&&typeof S.items==="object"&&!Array.isArray(S.items)?S.items:{};
  S.stats=Object.assign({planted:0,harvested:0,sold:0,earned:0,bestCombo:0,bestSale:0,orders:0},S.stats||{});
}
let lastSharedUiSignature="";
function sharedUiSignature(){
  return JSON.stringify({coins:S.coins,seeds:S.seeds,items:S.items,level:S.level,xp:S.xp,stats:S.stats,orders:S.orders,
    rebirths:S.rebirths,skills:S.skills,skillPoints:S.skillPoints,unlockedBiomes:S.unlockedBiomes,activeBiome:S.activeBiome,
    pets:S.pets,petEgg:S.petEgg,equippedPets:S.equippedPets,fertilizers:S.fertilizers,structureItems:S.structureItems,
    missions:S.missions,weeklyMissions:S.weeklyMissions,disc:S.disc,wk,mk});
}
function farmMsg(){
  const now=Date.now(),bks={};for(const id in book){const b=book[id];bks[id]={cb:b.cb,hc:b.hc,fl:Math.max(0,b.fz-now)};}
  return {t:"farm",version:VER,session:roomSessionId,revision:++farmRevision,serverTime:now,w:F.w,h:F.h,wk,wl:wLeft,mk,bks,shared:getSharedSnapshot(),tl:F.t.map(x=>({crop:x.crop,stage:x.stage,prog:Math.round(x.prog),grow:x.grow,eta:Number.isFinite(Number(x.eta))?Math.max(0,Math.floor(Number(x.eta))):null,owner:x.owner,mut:x.mut,soil:Math.max(0,Math.min(4,Number(x.soil)||0)),ra:x.stage===3&&x.rdy?now-x.rdy:-1}))};
}
function broadcastFarm(){
  if(role==="host"&&activeRoomConnections().length)broadcast(farmMsg());
  myBook = book.host?{hc:book.host.hc,fl:Math.max(0,book.host.fz-Date.now())}:myBook;
  updateHud();
}
function doExpand(){   const nx = S.size+1, d = DIMS[nx];
   if(!d){ toast("Fazenda no tamanho máximo!"); return; }   if(S.level<d[2]){ toast(`Requer nível ${d[2]}`); return; }   if(S.coins<d[3]){ toast("Moedas insuficientes!"); return; }   S.coins-=d[3]; S.size=nx;
   const nf=newFarm(d[0],d[1]);
   for(let y=0;y<F.h;y++) for(let x=0;x<F.w;x++) nf.t[y*d[0]+x]=F.t[y*F.w+x];
   F=nf; ownFarm=F; buildGrid(); renderFarm(); broadcastFarm(); beep(700,.2); toast(`Fazenda ${d[0]}x${d[1]}!`); updateUI(); } function safeGrowValue(i){
     try{const value=Number(growMult(i));return Number.isFinite(value)&&value>0?value:1;}
     catch(error){console.error("Falha no cálculo de crescimento; aplicado valor seguro.",error);return 1;}
   }
   let tickN=0; setInterval(()=>{ if(role==="client") return;
     const dt=1000; let ch=false;
     F.t.forEach((t,i)=>{
       if(!t.crop||t.stage>=3)return;
       const crop=CROPS[t.crop];
       if(!Number.isFinite(Number(t.grow))||Number(t.grow)<=0)t.grow=crop?.grow||6000;
       if(!Number.isFinite(Number(t.prog)))t.prog=0;
       if(t.eta===null||t.eta===undefined||!Number.isFinite(Number(t.eta)))t.eta=Math.max(1,Math.ceil((t.grow-t.prog)/1000/Math.max(.1,safeGrowValue(i))));
       t.eta=Math.max(0,Math.floor(Number(t.eta))-1);
       t.prog=Math.min(t.grow,Number(t.prog)+dt*safeGrowValue(i));
       const stage=(t.prog>=t.grow||t.eta<=0)?3:t.prog>=t.grow/2?2:1;
       if(stage!==t.stage){const previous=t.stage;t.stage=stage;if(stage===3){t.eta=0;t.prog=t.grow;t.rdy=Date.now();}ch=true;renderTile(i);if(stage>previous&&!S.reduce)animateTile(i,"grow");}
     });
     if(mk.left>0){mk.left-=dt;if(mk.left<=0){mk={crop:null,left:0};ch=true;}}
     updateFarmProgressBars();if(++tickN%1===0)broadcastFarm();if(mk.left<=0&&mk.crop===null&&ch)broadcastFarm();
   },1000);
   function handle(m){   if(m&&m.t==="hostTransfer"){handleHostTransfer(m);return;} if(role==="client"&&m&&typeof m==="object")lastHostHeartbeat=Date.now(); if(m.t==="helloAck"&&role==="client"){if(m.version!==VER){toast("Versão incompatível com a sala.");resetNet();return;}roomSessionId=String(m.session||roomSessionId);setStatus("Participante confirmado. Sincronizando fazenda...","ok");try{hostConn?.send({t:"snapshotRequest",session:roomSessionId});}catch(_){}return;} if(m.t==="roomActionAck"){if(m.ok===false)toast(m.message||"Ação não concluída.");return;} if(m.t==="heartbeatAck"){lastHostHeartbeat=Date.now();return;} if(m.t==="versionMismatch"){toast(`Versão incompatível. Atualize todos para a versão ${VER}.`);setStatus("Versão incompatível","bad");resetNet();return;} if(m.t==="farm"&&role==="client"&&m.version!==VER){toast("A sala está em outra versão. Atualize o jogo do host e entre novamente.");setStatus("Versão incompatível","bad");resetNet();return;} if(m.t==="packReveal"){showPackReveal(m.crop||{e:"🎁",n:"Prêmio"},m.rarity||"special",m.cashText||"");return;} if(m.t==="roomActionError"){toast(m.text||"A ação não pôde ser concluída.");return;} if(m.t==="refund"){ S.seeds[m.crop]=(S.seeds[m.crop]||0)+1; }   else if(m.t==="got"){
     if(m.sharedApplied&&m.shared){applySharedSnapshot(m.shared);}
     if(!m.sharedApplied){addItem(m.crop,m.mut,m.x);const st=S.stats;st.harvested++;if(m.mut==="giant")st.giantHarvests=(st.giantHarvests||0)+1;S.disc[m.crop+"|"+m.mut]=1;addXp(CROPS[m.crop].xp,true);}
     const el=tiles[m.i];
     floatText(m.label?`${m.label} x${Math.round(m.x)}`:"+1 "+CROPS[m.crop].e, el, m.label?"#ffd54a":"#fff");
     beep(600,.12,"sine");
     if(m.mut!=="normal") floatText(MUT[m.mut].i+MUT[m.mut].n+"!", el, "#7CFC00");
   }else if(m.t==="extraHarvest"){floatText("+1 extra",tiles[m.index]||$("coins"),"#b7ff80");}else if(m.t==="seedReturn"){floatText("+1 semente",tiles[m.index]||$("coins"),"#a8ffbd");}else if(m.t==="farm"){
     if(role==="client"){
       if(m.session&&m.session!==roomSessionId){roomSessionId=m.session;lastFarmRevision=0;}
       const incomingRevision=Number(m.revision)||0;
       if(incomingRevision&&incomingRevision<=lastFarmRevision)return;
       if(incomingRevision)lastFarmRevision=incomingRevision;
     }
     if(role==="client"&&m.shared){applySharedSnapshot(m.shared);const biomeClasses=["garden","greenhouse","moon","desert","ocean","volcano","enchanted","winter","savanna","crystal","candy","sky","jungle","marsh"].map(k=>"biome-"+k);document.body.classList.remove(...biomeClasses);document.body.classList.add("biome-"+(S.activeBiome||"garden"));for(const id of Object.keys(players)){players[id].coins=S.coins;players[id].lv=S.level;players[id].hv=S.stats.harvested;}renderPlayers();}
     if(F===ownFarm&&role==="client")F={w:m.w,h:m.h,t:[]};
     if(F.w!==m.w||F.h!==m.h)F={w:m.w,h:m.h,t:[]};
     const previousTiles=F.t||[];
     const nextTiles=m.tl.map(x=>Object.assign(mkTile(),x));
     const fxChanges=[],changed=[];
     for(let i=0;i<nextTiles.length;i++){
       const before=previousTiles[i]||mkTile(),after=nextTiles[i];
       const different=before.crop!==after.crop||before.stage!==after.stage||before.mut!==after.mut||before.owner!==after.owner||Number(before.soil||0)!==Number(after.soil||0);
       if(different)changed.push(i);
       if(!S.reduce&&different){if(!before.crop&&after.crop)fxChanges.push({i,kind:"plant"});else if(before.crop&&!after.crop)fxChanges.push({i,kind:"harvest"});else if(before.crop&&after.crop&&before.stage<after.stage)fxChanges.push({i,kind:"grow"});}
     }
     F.t=nextTiles;const g=F.t.length!==tiles.length;wk=m.wk;wLeft=m.wl;mk=m.mk;
     myBook=m.bks?.[myId]||myBook;recvAt=performance.now();if(g)buildGrid();changed.forEach(i=>renderTile(i));updateFarmProgressBars();updateFarmCursor();fxChanges.forEach(fx=>animateTile(fx.i,fx.kind));updateHud();
   }   else if(m.t==="players"){ for(const k in players) delete players[k]; Object.assign(players,m.players); renderPlayers(); }   else if(m.t==="chatmsg") addChat(m.name,m.color,m.text);
   if(m.t==="farm"){
     refreshHudAndSeeds();
     if(role==="client"){
       const signature=sharedUiSignature();
       if(signature!==lastSharedUiSignature){lastSharedUiSignature=signature;updateUI();}
     }
   }else updateUI(); }   const area=$("gameArea"); let tiles=[]; let keyboardFarmIndex=0;
   function fitGridWidth(){
     const viewport=area.parentElement||area;
     const availableW=Math.max(160,Number(viewport.clientWidth||area.parentElement?.clientWidth)||960);
     const availableH=Math.max(72,Number(viewport.clientHeight)||Math.floor((Number(window.innerHeight)||680)*.42));
     // Hortas pequenas se ajustam aos dois eixos disponíveis. Hortas grandes
     // preservam células clicáveis e passam a rolar apenas dentro da viewport.
     const minCell=F.w>=12?27:F.w>=8?26:F.w>=5?28:30;
     const minGrid=F.w*minCell+12;
     const fit=Math.floor(Math.min(availableW-12,availableH-12,920));
     const base=Math.max(minGrid,fit);
     const size=Math.round(Math.min(1400,base));
     area.style.width=size+"px";area.style.height=size+"px";area.style.maxWidth="none";area.style.maxHeight="none";
     area.style.setProperty("--cell-icon-size",`${Math.max(11,Math.min(76,Math.round((size/Math.max(1,F.w))*.52)))}px`);
     area.style.setProperty("--farm-gap",F.w>=12?"2px":"4px");
   }
   const farmViewport=$("farmViewport");
   function buildGrid(){
     area.innerHTML="";tiles=[];keyboardFarmIndex=Math.max(0,Math.min(keyboardFarmIndex,F.t.length-1));
     area.style.gridTemplateColumns=`repeat(${F.w},minmax(0,1fr))`;
     fitGridWidth();
     for(let i=0;i<F.t.length;i++){
       const d=document.createElement("div");
       d.className="tile";d.dataset.index=String(i);
       d.setAttribute("role","button");d.setAttribute("tabindex","0");
       d.setAttribute("aria-label",`Canteiro ${i+1}`);
       area.appendChild(d);tiles.push(d);
     }
     updateFarmCursor();
   }
   if(!area.dataset.dragHandlerBound){
     area.dataset.dragHandlerBound="true";
     let dragPointer=null,lastDragIndex=-1,dragMoved=false,lastPointerActionAt=0;
     const actOnTile=(tile)=>{if(!tile||!area.contains(tile))return;const index=Number(tile.dataset.index);if(!Number.isInteger(index)||index<0||index>=F.t.length||index===lastDragIndex)return;lastDragIndex=index;keyboardFarmIndex=index;updateFarmCursor();clickTile(index);};
     area.addEventListener("pointerdown",event=>{if(farmViewport?.classList.contains("pan-mode"))return;const tile=event.target.closest(".tile");if(!tile||event.button!==0)return;if(event.shiftKey){event.preventDefault();actions.harvestAll?.();lastPointerActionAt=Date.now();return;}dragPointer=event.pointerId;lastDragIndex=-1;dragMoved=false;lastPointerActionAt=Date.now();try{tile.setPointerCapture?.(event.pointerId);}catch(_){}actOnTile(tile);});
     document.addEventListener("pointermove",event=>{if(dragPointer===null||event.pointerId!==dragPointer)return;const tile=document.elementFromPoint(event.clientX,event.clientY)?.closest?.(".tile");if(tile&&Number(tile.dataset.index)!==lastDragIndex){dragMoved=true;lastPointerActionAt=Date.now();actOnTile(tile);}});
     const finishDrag=event=>{if(dragPointer===null||event.pointerId===dragPointer){dragPointer=null;if(dragMoved)lastPointerActionAt=Date.now();lastDragIndex=-1;if(dragMoved)event?.preventDefault?.();}};
     document.addEventListener("pointerup",finishDrag,{passive:false});document.addEventListener("pointercancel",finishDrag);
     area.addEventListener("click",event=>{if(farmViewport?.classList.contains("pan-mode")||dragPointer!==null||Date.now()-lastPointerActionAt<650)return;const tile=event.target.closest(".tile");if(!tile||!area.contains(tile))return;const index=Number(tile.dataset.index);if(Number.isInteger(index)&&index>=0&&index<F.t.length){keyboardFarmIndex=index;updateFarmCursor();clickTile(index);}});
   }
   window.addEventListener("resize",fitGridWidth,{passive:true});
   if(window.ResizeObserver&&!area.dataset.resizeObserved){const ro=new ResizeObserver(fitGridWidth);ro.observe(area.parentElement||area);area.dataset.resizeObserved="true";}
   function updateFarmCursor(){tiles.forEach((tile,i)=>tile?.classList.toggle("keyboard-selected",i===keyboardFarmIndex));}
   function updateFarmProgressBars(){
  const elapsedClientSeconds=role==="client"?Math.max(0,(performance.now()-recvAt)/1000):0;
  for(let i=0;i<F.t.length;i++){
    const t=F.t[i],bar=tiles[i]?.querySelector(".bar i"),timer=tiles[i]?.querySelector(".tile-time");
    if(bar&&t?.crop){const progressed=Number(t.prog||0)+(role==="client"?elapsedClientSeconds*1000:0);bar.style.width=`${Math.max(0,Math.min(100,progressed/Math.max(1,t.grow)*100))}%`;}
    if(timer&&t?.crop&&t.stage<3){const base=t.eta!==null&&t.eta!==undefined?Number(t.eta):Math.ceil((t.grow-t.prog)/1000/growMultSafe(i));timer.textContent=shortTime(Math.max(0,Math.ceil(base-elapsedClientSeconds)));}
  }
}
   document.addEventListener("keydown",event=>{
     const tutorial=$("tutorialModal");
     if(tutorial&&!tutorial.classList.contains("hidden")){if(event.key==="Escape"){event.preventDefault();event.stopPropagation();}return;}
     const target=event.target,tag=(target?.tagName||"").toLowerCase();
     if(["input","textarea","select","button","a","summary"].includes(tag)||target?.isContentEditable||event.ctrlKey||event.altKey||event.metaKey)return;
     if(event.key.toLowerCase()==="h"){event.preventDefault();actions.harvestAll?.();return;}
     if(event.key.toLowerCase()==="p"){event.preventDefault();if(sel)clickTile(keyboardFarmIndex);else toast("Selecione uma semente antes de plantar.");return;}
     if(event.key.toLowerCase()==="r"){event.preventDefault();actions.harvestAll?.();return;}
     if(!["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].includes(event.key))return;
     if(role!=="solo"&&role!=="host"&&role!=="client")return;
     const width=Math.max(1,F.w);let next=keyboardFarmIndex;
     if(event.key==="ArrowUp")next-=width;
     else if(event.key==="ArrowDown")next+=width;
     else if(event.key==="ArrowLeft")next=Math.floor(next/width)*width+Math.max(0,(next%width)-1);
     else if(event.key==="ArrowRight")next=Math.floor(next/width)*width+Math.min(width-1,(next%width)+1);
     event.preventDefault();
     if(event.key===" "){clickTile(keyboardFarmIndex);return;}
     keyboardFarmIndex=Math.max(0,Math.min(F.t.length-1,next));updateFarmCursor();
     const selected=tiles[keyboardFarmIndex];selected?.focus?.();if(selected&&area.parentElement){const box=selected.getBoundingClientRect(),view=area.parentElement.getBoundingClientRect();if(box.top<view.top)area.parentElement.scrollTop-=view.top-box.top;else if(box.bottom>view.bottom)area.parentElement.scrollTop+=box.bottom-view.bottom;if(box.left<view.left)area.parentElement.scrollLeft-=view.left-box.left;else if(box.right>view.right)area.parentElement.scrollLeft+=box.right-view.right;}
   });
const age = t => role==="client" ? (t.ra<0?1e9:t.ra+performance.now()-recvAt) : (t.rdy?Date.now()-t.rdy:1e9); function renderTile(i){   const d=tiles[i], t=F.t[i]; if(!d||!t) return; d.className="tile"; d.innerHTML=""; d.title="";
   const soilLevel=Math.max(0,Math.min(4,Number(t.soil)||0));
   if(soilLevel>0){d.classList.add("soil-level-"+soilLevel);const soil=document.createElement("span");soil.className="tile-soil";soil.textContent=SOIL_TIERS[soilLevel].emoji;soil.title="Solo "+SOIL_TIERS[soilLevel].name;d.appendChild(soil);}
   if(!t.crop) return;
   const c=CROPS[t.crop]; d.classList.add("s"+t.stage,"m-"+t.mut);if(isTileReady(t)){d.classList.add("ready");d.dataset.ready="true";d.setAttribute("aria-label",`${c?.n||"Planta"} pronta para colher`);}else{d.dataset.ready="false";d.setAttribute("aria-label",`${c?.n||"Planta"} crescendo`);}
   const o=players[t.owner]; if(o){ const e=document.createElement("div"); e.className="owner"; e.style.background=o.color; d.appendChild(e); }   const p=document.createElement("div"); p.className="plant"; const sprite=document.createElement("img");sprite.className="plant-sprite";sprite.src=`assets/plants/${encodeURIComponent(c.id)}-${t.stage===1?"seed":t.stage===2?"growing":"ready"}.png`;sprite.alt=c.n;sprite.draggable=false;sprite.onerror=()=>{sprite.replaceWith(document.createTextNode(c.e));};p.appendChild(sprite); d.appendChild(p);
   if(t.mut!=="normal"){ const e=document.createElement("span"); e.className="mk mk-"+t.mut; e.textContent=(MUT[t.mut]||MUT.normal).i; d.appendChild(e); }     if(t.stage<3){ const b=document.createElement("div"); b.className="bar"; b.innerHTML=`<i style="width:${Math.min(100,t.prog/t.grow*100)}%"></i>`; d.appendChild(b); const tm=document.createElement("span");tm.className="tile-time";tm.textContent=shortTime(t.eta!==null&&t.eta!==undefined?Number(t.eta):Math.ceil((t.grow-t.prog)/1000/growMultSafe(i)));d.appendChild(tm); }   d.title=`${c.n}${t.mut!=="normal"?" "+(MUT[t.mut]?.n||t.mut)+" ("+(MUT[t.mut]?.x||1)+"x)":""}`+(t.stage<3?` — faltam ~${(t.eta!==null&&t.eta!==undefined?Math.max(0,Number(t.eta)):Math.ceil((t.grow-t.prog)/1000/growMultSafe(i)))}s`:" — pronta!"); }
function shortTime(seconds){seconds=Math.max(0,Math.ceil(Number(seconds)||0));return `${seconds}s`;}
const growMultSafe = i => role==="client" ? 1 : Math.max(.1,growMult(i)); function renderFarm(){ F.t.forEach((_,i)=>renderTile(i)); updateFarmCursor(); updateFarmProgressBars(); }
   function isTileReady(t){
  if(!t||!t.crop)return false;
  const grow=Number(t.grow)||0,prog=Number(t.prog)||0,stage=Number(t.stage)||0;
  return stage>=3||(grow>0&&prog>=grow-0.5);
}
 function clickTile(i){keyboardFarmIndex=Math.max(0,Math.min(F.t.length-1,Number(i)||0));updateFarmCursor(); const t=F.t[i];
   if(soilUpgradeMode){soilUpgradeMode=false;act({t:"soilUpgrade",i});return;}
   if(!t.crop){     if(!sel||!(S.seeds[sel]>0)){ toast("Escolha uma semente disponível na mochila da fazenda"); return; }
     act({t:"plant",i,crop:sel}); beep(450,.08);
   } else if(isTileReady(t)) act({t:"harvest",i}); else { const remaining=Math.max(0,Math.ceil((Number(t.grow||0)-Number(t.prog||0))/1000)); toast(`🌱 ${CROPS[t.crop]?.n||"Planta"}: ainda está crescendo (${remaining}s).`); }
   }
function sellKeys(keys){   let total=0,n=0;
   keys.forEach(k=>{ const q=S.items[k]||0; if(q>0){ total+=unitValue(k)*q; n+=q; delete S.items[k]; } });
   if(!n){ toast("Nada para vender!"); return; }   total=Math.round(total); awardCoins(total); S.stats.sold+=n; if(total>S.stats.bestSale) S.stats.bestSale=total;
   addXp(Math.ceil(n/5)); beep(900,.2); toast(`Vendeu ${n} itens por 💰${money(total)}`); floatText("+"+money(total),$("coins"),"#ffd54a"); updateUI(); save(); }
function buySeed(c,n){const cr=CROPS[c];n=Math.max(1,Math.min(100,Math.floor(Number(n)||1)));if(!cr||cr.r==="special"||cr.seed<=0){toast("Semente inválida.");return false;}if(!cropUnlocked(cr)){toast(`🔒 ${cr.n} exige nível ${cr.lv} e ${cr.rebirthRequired||0} rebirth(s), além do bioma correto.`);return false;}const total=Math.ceil(cr.seed*n);if(!Number.isSafeInteger(total)||total<=0||S.coins<total){toast("Moedas insuficientes!");beep(150,.2,"square");return false;}S.coins-=total;S.seeds[c]=(S.seeds[c]||0)+n;S.stats.fruitBought=(S.stats.fruitBought||0)+n;S.stats.fruitSpend=(S.stats.fruitSpend||0)+total;if(!sel)sel=c;beep(500);updateUI();return true;}
function mysteryPackOdds(){const lvl=Math.max(0,Math.min(10,Number(S.upgrades?.packLuck)||0));const shift={common:-2,uncommon:.5,rare:.8,epic:.45,legendary:.18,mythic:.07,celestial:.035,divine:.018,supreme:.008,secret:.003};return PACK.odds.map(([r,w])=>[r,Math.max(.01,w+(shift[r]||0)*lvl)]);} let packRevealTarget=null; function showPackReveal(c,r,cashText=""){ const el=$("reveal"); if(!el)return; el.classList.remove("hidden"); el.textContent="🎁 Abrindo..."; beep(300,.6,"sawtooth"); setTimeout(()=>{el.innerHTML=`<div>${cropIcon(c,88)}<div>${esc(c.n)}</div><br><span style="color:${RAR[r]?.[1]||"#e84393"}">${RAR[r]?.[0]||"Especial"}</span><br><b style="display:block;margin-top:14px;font-size:1.15rem">${cashText}</b><br><small>clique para fechar</small></div>`;beep(r==="special"||r==="legendary"||r==="mythic"?1200:700,.4,"triangle");},S.reduce?100:1100); el.onclick=()=>el.classList.add("hidden"); } function openPack(){if(S.coins<PACK.cost){toast("Moedas insuficientes!");return;}const groups={};eligibleCrops().forEach(c=>(groups[c.r]??=[]).push(c));const odds=mysteryPackOdds().filter(([r])=>(groups[r]||[]).length);if(!odds.length){toast("Não há frutas liberadas para esta abertura.");return;}S.coins-=PACK.cost;const r=wpick(odds),c=rnd(groups[r]);addItem(c.id,"normal",1);const cashText="🍓 Você recebeu uma fruta! Esta abertura não oferece prêmio em dinheiro.";if(packRevealTarget&&packRevealTarget!=="host")reply(packRevealTarget,{t:"packReveal",crop:{id:c.id,e:c.e,n:c.n},rarity:r,cashText});else showPackReveal(c,r,cashText);packRevealTarget=null;updateUI();save();}
function buyUpgrade(k){
  if(["speed","bonus"].includes(k)){const level=Number(S[k])||0,cost=upCost(level);if(level>=MAX_UPG||S.coins<cost){toast("Saldo insuficiente ou melhoria no máximo.");return false;}S.coins-=cost;S[k]=level+1;toast(`Melhoria ${k==="speed"?"Crescimento":"Bônus de venda"} no nível ${S[k]}!`);beep(700);updateUI();save();return true;}
  const meta=EXTRA_UPGRADES[k];if(!meta){toast("Melhoria desconhecida.");return false;}const level=S.upgrades[k]||0,cost=extraUpgradeCost(k);if(level>=meta.max||S.coins<cost){toast("Saldo insuficiente ou melhoria no máximo.");return false;}S.coins-=cost;S.upgrades[k]=level+1;toast(`${meta.name} melhorada para o nível ${S.upgrades[k]}!`);beep(800,.15,"triangle");updateUI();save();return true;
}
const actions = {   tab:d=>{ tab=d.tab; document.querySelectorAll(".tab").forEach(e=>e.classList.add("hidden")); $("tab-"+tab).classList.remove("hidden");
     document.querySelectorAll(".tabs button").forEach(b=>b.classList.toggle("on",b.dataset.tab===tab)); const loc=$("menuLocation");if(loc){const current=document.querySelector(`.tabs button[data-tab="${tab}"]`);loc.textContent=current?current.textContent.trim():"Menu";} const drawer=$("mainMenu");if(drawer)drawer.open=false; updateUI(); },   sel:d=>{ sel=d.c; updateUI(); }, shopRarity:d=>{shopRarity=String(d.r||"common");updateUI();},   buy:d=>buySeed(d.c,+d.n), pack:openPack,   sell:d=>sellKeys([d.k]), sellAll:()=>sellKeys(Object.keys(S.items)), harvestAll:()=>role==="client"?sendRoomCommand("harvestAll",{}):hostApply({t:"harvestAll",from:"host"}),   upg:d=>{const k=String(d.w||"");if(role==="client")return sendRoomCommand("upgrade",{which:k});return buyUpgrade(k);},   expand:()=>{ if(role==="client"){ toast("Só o host expande a fazenda compartilhada"); return; }
const d=DIMS[S.size+1]; if(!d){ toast("Tamanho máximo!"); return; }     if(confirm(`Expandir para ${d[0]}x${d[1]} por 💰${money(d[3])}?`)) act({t:"expand"}); },   deliver:d=>deliver(d.id), buyOrder:d=>buyOrderMissing(d.id), }; document.addEventListener("click",e=>{ const b=e.target.closest("[data-a]"); if(b&&actions[b.dataset.a]) actions[b.dataset.a](b.dataset); });
   const CLIENTS=["👨‍🍳 Chef Bruno","🧁 Confeitaria Doce Mel","👵 Dona Maria","🍕 Pizzaria Napoli","🧑‍🌾 Seu João","🏪 Mercadinho Sol","🍹 Bar do Zé","🎪 Circo Alegria"]; function genOrder(){   const pool=eligibleCrops(); if(pool.length<1) return;
   const roll=Math.random(), diff=roll<.5?0:roll<.8?1:roll<.95?2:3, n=Math.min(pool.length,diff===0?1:diff===1?2:3);
   const src = diff===3 ? pool.slice().sort((a,b)=>b.sell-a.sell).slice(0,5) : pool;
   const chosen=[]; while(chosen.length<n){ const c=rnd(src); if(!chosen.includes(c)) chosen.push(c); if(src.length<n) break; }   const ramp=1+Math.min(8,Math.floor((S.stats.orders||0)/3)); const budget=[250,900,2600,7000][diff]*(1+S.level/12)*ramp, need={}; let value=0;
   chosen.forEach(c=>{ const q=Math.max(1,Math.min(250,Math.max(2,Math.round(budget/chosen.length/c.sell)))); need[c.id]=q; value+=q*c.sell; });
   const coins=Math.round(value*(1.25+diff*.1));
   S.orders.push({id:Date.now().toString(36)+Math.floor(Math.random()*999),who:diff===3?"🦄 Cliente Misterioso":rnd(CLIENTS),diff,need,coins,xp:Math.round(coins/5),seed:Math.random()<.1+diff*.1}); }
const have = c => Object.keys(S.items).filter(k=>k.startsWith(c+"|")).reduce((a,k)=>a+S.items[k],0);
function orderPlan(o){
  const picks=[];let directValue=0,complete=true,totalQty=0;
  for(const [c,q] of Object.entries(o.need)){
    let remaining=q;totalQty+=q;
    const ks=Object.keys(S.items).filter(k=>k.startsWith(c+"|")).sort((a,b)=>unitValue(a)-unitValue(b));
    for(const k of ks){const take=Math.min(remaining,S.items[k]||0);if(take>0){picks.push({key:k,qty:take});directValue+=take*unitValue(k);remaining-=take;}if(!remaining)break;}
    if(remaining>0)complete=false;
  }
  return {picks,directValue,complete,totalQty};
}
function orderPayout(o){const plan=orderPlan(o);const base=plan.complete?Math.max(o.coins,Math.ceil(plan.directValue*1.25)):o.coins;const skill=1+((S.skills?.merchant||0)*.04)+((S.skills?.logistics||0)*.02);return Math.ceil(base*(1+(S.upgrades?.orders||0)*0.03)*skill);}
function orderXp(o){const qty=Object.values(o.need).reduce((a,b)=>a+b,0);return Math.ceil(Math.max(o.xp,Math.ceil(qty*.75))*(1+(S.upgrades?.orders||0)*0.025)*(1+(S.skills?.logistics||0)*0.02));}
function orderSeedPlan(o){
  const entries=[];let cost=0,blocked="";
  for(const [c,q] of Object.entries(o.need)){
    const crop=CROPS[c],ready=have(c),growing=F.t.filter(t=>t.crop===c&&t.stage<3).length,
      ripeOnFarm=F.t.filter(t=>t.crop===c&&t.stage===3).length,owned=Math.max(0,Number(S.seeds[c])||0);
    const available=ready+growing+ripeOnFarm+owned;
    const buy=Math.max(0,q-available);
    if(buy&&(!crop||crop.seed<=0||!cropUnlocked(crop)))blocked=`${crop?.n||c} ainda não está liberada para compra.`;
    entries.push({crop:c,required:q,ready,growing,ripeOnFarm,owned,available,buy});
    if(crop)cost+=buy*crop.seed;
  }
  return {entries,cost,blocked};
}
function orderBuyCost(o){return orderSeedPlan(o).cost;}
function buyOrderMissing(id){
  const o=S.orders.find(x=>x.id===id);if(!o){toast("Essa encomenda não existe mais.");return false;}
  const plan=orderSeedPlan(o);
  if(plan.blocked){toast(plan.blocked);return false;}
  const toBuy=plan.entries.filter(x=>x.buy>0);
  if(!toBuy.length){toast("Você já tem as sementes necessárias no inventário. Plante-as para completar a encomenda.");return false;}
  if(S.coins<plan.cost){toast(`Faltam moedas. As sementes custam 💰${money(plan.cost)}.`);return false;}
  S.coins-=plan.cost;toBuy.forEach(x=>{S.seeds[x.crop]=(S.seeds[x.crop]||0)+x.buy;const crop=CROPS[x.crop];S.stats.fruitBought=(S.stats.fruitBought||0)+x.buy;S.stats.fruitSpend=(S.stats.fruitSpend||0)+x.buy*crop.seed;});
  const first=toBuy[0]; if(!sel||!(S.seeds[sel]>0))sel=first.crop;
  toast(`🌱 ${toBuy.reduce((n,x)=>n+x.buy,0)} sementes adicionadas ao inventário por 💰${money(plan.cost)}. Plante e colha para entregar.`);updateUI();save();return true;
}
function deliver(id){
  const idx=S.orders.findIndex(o=>o.id===id);if(idx<0)return;const o=S.orders[idx];const plan=orderPlan(o);
  if(!plan.complete){toast("Faltam itens!");return;}
  const payout=orderPayout(o),xp=orderXp(o);
  S.orders.splice(idx,1);
  for(const pick of plan.picks){S.items[pick.key]-=pick.qty;if(S.items[pick.key]<=0)delete S.items[pick.key];}
  awardCoins(payout);S.stats.orders++;addXp(xp);beep(800,.25,"triangle");
  let extra="";if(o.seed){const pool=eligibleCrops();const c=rnd(pool);S.seeds[c.id]=(S.seeds[c.id]||0)+3;extra=` + 3 sementes de ${c.n}`;}
  toast(`Encomenda entregue! 💰${money(payout)} ⭐${xp}${extra}`);updateUI();save();
} setInterval(()=>{ if(role==="client")return; if(S.orders.length<5&&Math.random()<.35){ genOrder(); if(tab==="orders") updateUI(); } },10000); while(S.orders.length<3) genOrder();
   function updateHud(){   const m=myBook;
   $("fzfill").style.width=(m.fl>0?m.fl/FZ_MS*100:Math.min(100,m.hc/FZ_NEED*100))+"%";
   $("fztxt").textContent=m.fl>0?`ATIVO ${Math.ceil(m.fl/1000)}s`:`${m.hc}/${FZ_NEED}`;
   document.body.classList.remove("w-sun","w-rain","w-storm","w-snow","w-fog","w-rainbow","w-meteor","w-summer","w-winterfest","w-halloween","w-christmas"); document.body.classList.add("w-"+wk);
   $("weather").textContent=WEATHER[wk]; const mp=$("marketPill");
   if(mk.crop){ mp.classList.remove("hidden"); mp.textContent=`🔥 ${CROPS[mk.crop].n} 2x (${Math.ceil(mk.left/1000)}s)`; } else mp.classList.add("hidden"); }
function refreshHudAndSeeds(){
   $("coins").textContent=money(S.coins); $("lvl").textContent=S.level; $("xpfill").style.width=(S.xp/xpNeed(S.level)*100)+"%"; $("xptxt").textContent=`${S.xp}/${xpNeed(S.level)}`;
   const owned=Object.keys(S.seeds).filter(c=>S.seeds[c]>0&&CROPS[c]); if(sel&&!(S.seeds[sel]>0)) sel=null; if(!sel&&owned.length) sel=owned[0];
   const seedBar=$("seedBar");
   const seedBarHTML=owned.map(c=>`<button class="seed ${sel===c?"sel":""}" data-a="sel" data-c="${c}"><b>${seedIcon(CROPS[c],34)}</b>${CROPS[c].n}<br>x${S.seeds[c]}</button>`).join("")||`<span class="hint">Sem sementes — compre na aba Loja.</span>`;
   // Atualizações de crescimento/plantio chegam com frequência no multiplayer. Não
   // recriar a barra quando o conteúdo é idêntico evita flicker e reflow do menu.
   if(seedBar.dataset.renderKey!==seedBarHTML){seedBar.innerHTML=seedBarHTML;seedBar.dataset.renderKey=seedBarHTML;}
   const nx=DIMS[S.size+1]; $("expandBtn").textContent=nx?`🌱 Expandir ${nx[0]}x${nx[1]} (💰${money(nx[3])}, nv ${nx[2]})`:"🌱 Tamanho máximo";
   $("expandBtn").disabled=!nx||role==="client";
   S.sfx=$("sfxChk").checked?1:0; S.reduce=$("redChk").checked?1:0; document.body.classList.toggle("reduce",!!S.reduce);
   players[myId]=Object.assign(players[myId]||{},{lv:S.level,coins:S.coins,hv:S.stats.harvested});
}
function updateUI(){ refreshHudAndSeeds(); ({shop:renderShop,bag:renderBag,orders:renderOrders,market:renderMarket,book:renderBook,cfg:renderCfg,mp:renderPlayers})[tab](); }
function renderShop(){
  let h=`<h3>⬆ Melhorias básicas</h3>`+[["speed","⚡ Crescimento"],["bonus","💎 Bônus de venda"]].map(([k,n])=>`<div class="item"><span>${n} nv ${S[k]}/${MAX_UPG}</span><button class="small" data-a="upg" data-w="${k}" ${S[k]>=MAX_UPG||S.coins<upCost(S[k])?"disabled":""}>${S[k]>=MAX_UPG?"MAX":"💰"+money(upCost(S[k]))}</button></div>`).join("");
  h+=`<h3>✨ Melhorias avançadas</h3>`+Object.entries(EXTRA_UPGRADES).map(([k,u])=>{const lv=S.upgrades[k]||0,cost=extraUpgradeCost(k);return `<div class="item upgrade-item"><span>${u.emoji} <b>${u.name}</b> · Nv ${lv}/${u.max}<br><small>${u.desc}</small></span><button class="small" data-a="upg" data-w="${k}" ${lv>=u.max||S.coins<cost?"disabled":""}>${lv>=u.max?"MAX":"💰"+money(cost)}</button></div>`;}).join("");
  const availablePackRarities=new Set(eligibleCrops().map(c=>c.r));
  const weightedPackOdds=mysteryPackOdds().filter(([rarity])=>availablePackRarities.has(rarity));
  const totalPackWeight=weightedPackOdds.reduce((sum,row)=>sum+row[1],0);
  const packOddsRows=PACK.odds.map(([rarity])=>{const weight=weightedPackOdds.find(row=>row[0]===rarity)?.[1];const chance=weight&&totalPackWeight>0?`${(weight/totalPackWeight*100).toFixed(3).replace(".",",")}%`:"Bloqueada";return `<span class="pack-odds-row"><b>${RAR[rarity][0]}</b><strong>${chance}</strong></span>`;}).join("");
  h+=`<h3>🎁 Semente Misteriosa — 💰${money(PACK.cost)}</h3><div class="item"><small>Custa 5.000 moedas e entrega somente frutas já liberadas para seu nível e rebirth. Nunca oferece dinheiro.</small><button class="small" data-a="pack" ${S.coins<PACK.cost?"disabled":""}>Abrir</button></div><div class="pack-odds"><b>🍀 Chances por raridade antes da compra</b><div>${packOddsRows}</div></div>`;
  const rarities=Object.keys(RAR).filter(r=>r!=="special"&&Object.values(CROPS).some(c=>c.r===r&&c.seed>0&&(Number(c.rebirthRequired)||0)<=(Number(S.rebirths)||0)));
  if(!rarities.includes(shopRarity))shopRarity=rarities[0]||"common";
  h+=`<h3>🌱 Sementes por raridade</h3><div class="shop-rarity-tabs">`+rarities.map(r=>`<button class="small ${shopRarity===r?"on":""}" data-a="shopRarity" data-r="${r}" style="--rc:${RAR[r][1]}">${RAR[r][0]}</button>`).join("")+`</div>`;
  const list=Object.values(CROPS).filter(c=>c.r===shopRarity&&c.seed>0&&(Number(c.rebirthRequired)||0)<=(Number(S.rebirths)||0)).sort((a,b)=>a.seed-b.seed||a.lv-b.lv||a.n.localeCompare(b.n));
  if(!list.length)h+=`<p class="hint">Essa raridade ainda não foi desbloqueada pelo rebirth.</p>`;
  const laterLocked=Object.values(CROPS).filter(c=>c.r===shopRarity&&c.seed>0&&(Number(c.rebirthRequired)||0)>(Number(S.rebirths)||0)).length;
  list.forEach(c=>{const lk=!cropUnlocked(c);h+=`<div class="item ${lk?"lock":""}" style="--rc:${RAR[c.r][1]}"><span>${seedIcon(c,32)} <b>${c.n}</b> <small>⭐ Plantio +${c.xpPlant} XP · Colheita +${c.xp} XP</small><br><small>Semente 💰${money(c.seed)} · Venda 💰${money(c.sell)} · ${Math.round(c.grow/1000)}s${lk?` · 🔒 Nv ${c.lv} · ${c.rebirthRequired||0} rebirth(s)`:""}</small></span><span class="btns">`+[1,5,10,25,50,100].map(n=>`<button class="small buy-quantity" data-a="buy" data-c="${c.id}" data-n="${n}" title="Preço unitário: ${money(c.seed)} · Total: ${money(c.seed*n)} · Venda estimada: ${money(c.sell*n)}" ${lk||S.coins<c.seed*n?"disabled":""}>x${n}<small>💰${money(c.seed*n)}<br>💵${money(c.sell*n)}</small></button>`).join("")+`</span></div>`;});
  if(laterLocked)h+=`<p class="hint">🔒 ${laterLocked} semente(s) desta raridade serão liberadas em rebirths futuros.</p>`;
  $("tab-shop").innerHTML=h;
}
function renderBag(){   const ks=Object.keys(S.items).sort((a,b)=>unitValue(b)-unitValue(a));
   $("tab-bag").innerHTML=`<h3>🎒 Colheita (${invTotal()})</h3>`+(role==="client"?`<p class="readonly-note">🔒 Apenas o host pode vender as frutas desta fazenda compartilhada. Você pode colher normalmente.</p>`:"")+(ks.map(k=>{ const {c,m,x}=parseKey(k), cr=CROPS[c];
     return `<div class="item"><span>${cropIcon(cr,26)}${MUT[m].i} ${cr.n}${m!=="normal"?" "+MUT[m].n:""} x${S.items[k]}<br><small>${itemFactorLabel(x)} · 💰${money(unitValue(k))} cada</small></span>${role==="client"?"":`<button class="small" data-a="sell" data-k="${k}">Vender</button>`}</div>`; }).join("")||"<p>Vazia.</p>")+     `<h3>🌰 Sementes</h3>`+(Object.keys(S.seeds).filter(c=>S.seeds[c]>0&&CROPS[c]).map(c=>`${seedIcon(CROPS[c],24)} x${S.seeds[c]}`).join(" &nbsp; ")||"Nenhuma"); }
function renderOrders(){
  const cards=[...S.orders].reverse().map(o=>{
    const ok=Object.entries(o.need).every(([c,q])=>have(c)>=q),payout=orderPayout(o),xp=orderXp(o),plan=orderSeedPlan(o);
    const buyQty=plan.entries.reduce((n,x)=>n+x.buy,0),waiting=plan.entries.filter(x=>x.growing||x.ripeOnFarm||x.owned);
    const products=plan.entries.map(x=>{
      const c=CROPS[x.crop];
      return `${cropIcon(c,18)} ${esc(c?.n||x.crop)} <small>📦 ${Math.min(x.ready,x.required)}/${x.required} · 🌿 ${x.growing} crescendo · 🧺 ${x.ripeOnFarm} pronta(s) · 🌰 ${x.owned} semente(s)</small>`;
    }).join('<br>');
    let purchaseControl='';
    if(!ok&&buyQty>0&&!plan.blocked){
      purchaseControl=`<button class="small" data-a="buyOrder" data-id="${o.id}" ${S.coins<plan.cost?'disabled':''} title="Compra apenas o que não está no inventário, na horta ou nas sementes guardadas">🛒 Comprar ${buyQty} · ${money(plan.cost)}</button>`;
    }else if(!ok&&plan.blocked){
      purchaseControl=`<span class="order-status blocked">🔒 ${esc(plan.blocked)}</span>`;
    }else if(!ok&&waiting.length){
      const hasSeed=waiting.some(x=>x.owned>0),hasGrowing=waiting.some(x=>x.growing>0),hasRipe=waiting.some(x=>x.ripeOnFarm>0);
      const parts=[];if(hasSeed)parts.push('plante as sementes');if(hasGrowing)parts.push('aguarde as plantas');if(hasRipe)parts.push('colha as plantas prontas');
      purchaseControl=`<span class="order-status">🌱 ${parts.join(' e ')}</span>`;
    }else if(ok){
      purchaseControl=`<span class="order-status ready">✅ Tudo disponível</span>`;
    }
    return `<div class="item order-item" style="--rc:${["#7f8c8d","#2980b9","#8e44ad","#e84393"][o.diff]}"><span class="order-info"><b>${esc(o.who)}</b><br>${products}<br><small>💰${money(payout)} ⭐${xp}${o.seed?" 🎁 sementes":""}</small></span><span class="order-buttons">${purchaseControl}<button class="small" data-a="deliver" data-id="${o.id}" ${ok?"":"disabled"}>Entregar</button></span></div>`;
  }).join("");
  $("tab-orders").innerHTML=`<h3>📋 Encomendas</h3><p class="hint">Comprar faltantes considera frutas guardadas, plantas crescendo ou prontas na horta e sementes no inventário. Só aparece compra quando realmente falta semente. Se você já possui o necessário, plante, aguarde ou colha — não compre novamente.</p>${cards||"<p>Nenhum cliente agora...</p>"}`;
}
function renderMarket(){ $("tab-market").innerHTML=`<h3>🌦️ Eventos e frutas em alta</h3><p>${mk.crop?`<b>${cropIcon(CROPS[mk.crop],26)} ${CROPS[mk.crop].n}</b> vale 2x por <span class="cd" data-left="${mk.left}" data-t="${Date.now()}"></span>`:"Nenhum produto em alta agora."}</p><h3>🌦️ Clima atual</h3><p>${WEATHER[wk]}</p><p class="hint">Cada clima dá bônus para toda a fazenda: chuva 2x crescimento; tempestade +10%; neve +12% e maior chance de mutação congelada; neblina +8% e maior chance dourada; arco-íris +25% e maior chance Arco-íris; meteoros +15% e colheitas 4x; verão +30%; inverno +15%; Halloween +12%; Natal +20%. As mutações também melhoram o valor da fruta e podem acelerar o crescimento. Todas as plantas têm a mesma chance-base de mutação. Crescimento limitado a ${GROW_CAP}x.</p>`; }
function renderBook(){
  const all=Object.values(CROPS);let got=0;const muts=Object.keys(MUT);
  all.forEach(c=>muts.forEach(m=>{if(S.disc[c.id+"|"+m])got++;}));
  const total=Math.max(1,all.length*muts.length);
  const petCount=(S.petDiscoveries||[]).length,eggCount=Object.keys(S.eggRecords||{}).filter(k=>(S.eggRecords[k]||0)>0).length;
  const eventCount=(S.eventDiscoveries||[]).length,giantCount=Number(S.stats?.giantHarvests)||0;
  $("tab-book").innerHTML=`<h3>📖 Enciclopédia ${Math.round(got/total*100)}%</h3><div class="prog"><i style="width:${got/total*100}%"></i></div><div class="bk"><b></b>${muts.map(m=>`<b>${MUT[m].i||"•"}</b>`).join("")}`+all.map(c=>`<span style="text-align:left">${cropIcon(c,20)} ${esc(c.n)}</span>`+muts.map(m=>`<span class="${S.disc[c.id+"|"+m]?"y":"n"}">${S.disc[c.id+"|"+m]?"✔":"?"}</span>`).join("")).join("")+`</div><h3>📚 Coleções especiais</h3><div class="collection-summary"><div>🐾 Pets descobertos <b>${petCount}</b></div><div>🥚 Tipos de ovos chocados <b>${eggCount}/8</b></div><div>🌦️ Acontecimentos registrados <b>${eventCount}</b></div><div>🌳 Frutas gigantes colhidas <b>${giantCount}</b></div></div>`;
}
function renderCfg(){   const s=S.stats, mm=Math.floor(S.time/60);
   $("stats").innerHTML=`<h3>📊 Estatísticas</h3>Plantadas: ${s.planted}<br>Colhidas: ${s.harvested}<br>Vendidas: ${s.sold}<br>Moedas ganhas: ${money(s.earned)}<br>Maior venda: ${money(s.bestSale)}<br>Encomendas: ${s.orders}<br>Tempo de jogo: ${mm} min`; }
function renderPlayers(){   const list=Object.entries(players), rich=Math.max(...list.map(([,p])=>p.coins||0));
   $("players").innerHTML=list.map(([,p])=>`<li style="--c:${p.color}">${(p.coins||0)>=rich&&list.length>1?"👑 ":""}${esc(p.name)} · Nv ${p.lv||1} · 💰${money(p.coins||0)} · 🧺${p.hv||0}</li>`).join(""); } setInterval(()=>{ S.time+=1;
   document.querySelectorAll(".cd").forEach(e=>{ const l=e.dataset.exp?(+e.dataset.exp-Date.now()):(+e.dataset.left-(Date.now()-(+e.dataset.t))); e.textContent=Math.max(0,Math.ceil(l/1000))+"s"; });
   if(role==="client"){updateFarmProgressBars();} updateHud(); },1000); function addChat(n,c,t){ const e=$("chat"); e.innerHTML+=`<div><b style="color:${c}">${esc(n)}:</b> ${esc(t)}</div>`; e.scrollTop=e.scrollHeight; }
function setStatus(t,c=""){ $("status").textContent=t; $("status").className="status "+c; }   function resetNet(){   Object.values(conns).forEach(c=>c.close()); for(const k in conns) delete conns[k];
   if(hostConn) hostConn.close(); hostConn=null; if(peer) peer.destroy(); peer=null; pendingConns.clear();processedRoomActions.clear();roomSessionId="";farmRevision=0;lastFarmRevision=0;
   role="solo"; myId="host"; lastSharedUiSignature=""; F=ownFarm; buildGrid(); for(const k in players) delete players[k]; players.host={name:S.name,color:S.color};
   for(const k in book) delete book[k]; book.host={hc:0,fz:0}; myBook={hc:0,fl:0};
   ["roomArea","joinArea","leaveBtn"].forEach(i=>$(i).classList.add("hidden")); $("createBtn").disabled=$("joinBtn").disabled=false;
   setStatus("Jogando sozinho"); renderFarm(); updateUI(); }
function readName(){const v=$("nameInput").value.trim();if(!v||/^jogador\s*\d*$/i.test(v)){toast("Digite um nome próprio antes de criar ou entrar em uma sala.");$("nameInput").focus();return false;}S.name=v.slice(0,14);$("nameInput").value=S.name;S.color=rnd(COLORS);players.host={name:S.name,color:S.color};return true;}
const randCode=()=>Array.from({length:4},()=>"ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[Math.floor(Math.random()*32)]).join(""); function pushPlayers(){ broadcast({t:"players",players}); renderPlayers(); } function getRuntimeIceServers(){
  const configured=Array.isArray(window.GAG_CONFIG?.TURN_SERVERS)?window.GAG_CONFIG.TURN_SERVERS.slice():[];
  try{
    const saved=JSON.parse(localStorage.getItem("gag-turn-config-v15")||"null");
    if(saved&&typeof saved.url==="string"&&/^(turn|turns):/i.test(saved.url)&&saved.username&&saved.credential){
      configured.push({urls:saved.url.trim(),username:String(saved.username).slice(0,200),credential:String(saved.credential).slice(0,300)});
    }
  }catch(error){console.warn("Configuração TURN local inválida; usando STUN.");}
  return [{urls:"stun:stun.l.google.com:19302"},...configured];
}
function createPeer(peerId){
  const options={config:{iceServers:getRuntimeIceServers(),iceCandidatePoolSize:6,bundlePolicy:"max-bundle"}};
  const server=window.GAG_CONFIG?.PEER_SERVER||{host:"0.peerjs.com",port:443,path:"/",secure:true};
  Object.assign(options,server);
  return peerId?new Peer(peerId,options):new Peer(options);
}
function handleRoomConnection(conn){
       const peerId=String(conn.peer||"");
       if(!peerId||(!players[peerId]&&Object.keys(players).filter(id=>id!=="host").length+pendingConns.size>=9)){
         const refuse=()=>{try{conn.send({t:"roomActionError",text:"A sala já atingiu o limite de 10 jogadores."});}catch(_){}setTimeout(()=>conn.close(),120);};
         if(conn.open)refuse();else conn.on("open",refuse);
         return;
       }
       // Registra antes do evento open: hello pode chegar quase junto do open.
       const previousConnection=conns[peerId]||null;
       pendingConns.add(peerId);conns[peerId]=conn;
       let accepted=false,initialSnapshotSent=false;
       const sendInitialSnapshot=()=>{
         if(!accepted||initialSnapshotSent||!conn.open)return;
         initialSnapshotSent=true;
         try{conn.send({t:"helloAck",version:VER,session:roomSessionId,playerId:peerId,playerName:players[peerId]?.name||"Jogador"});conn.send(farmMsg());}
         catch(error){console.warn("Não foi possível enviar o estado inicial da sala:",error);}
       };
       conn.on("open",()=>{conns[peerId]=conn;sendInitialSnapshot();});
       if(conn.open)sendInitialSnapshot();
       conn.on("error",error=>{console.warn("Conexão de participante com erro:",error);});
       conn.on("data",m=>{
         if(!m||typeof m!=="object")return;
         if(m.t==="hello"){
           if(accepted)return;
           pendingConns.delete(peerId);
           if(Number(m.version)!==VER){try{conn.send({t:"versionMismatch",required:VER});}catch(_){}setTimeout(()=>conn.close(),150);return;}
           const displayName=String(m.name||"Jogador").trim().slice(0,14)||"Jogador";
           if(previousConnection&&previousConnection!==conn&&previousConnection.open){try{previousConnection.close();}catch(_){}}
           const used=Object.entries(players).filter(([id])=>id!==peerId).map(([,player])=>player.color);
           players[peerId]={name:displayName,color:COLORS.find(color=>!used.includes(color))||COLORS[0],lv:1,coins:0,hv:0,title:""};
           bk(peerId);accepted=true;pushPlayers();sendInitialSnapshot();
           const joinedMessage=displayName+" entrou";
           addChat("Sala","#888",joinedMessage);broadcast({t:"chatmsg",name:"Sala",color:"#888",text:joinedMessage});
           broadcastFarm();
           return;
         }
         if(!accepted||!players[peerId])return;
         if(m.t==="snapshotRequest"){
           if(m.session&&m.session!==roomSessionId){try{conn.send({t:"roomActionError",text:"Esta sala mudou de sessão. Saia e entre novamente."});}catch(_){}}
           else {try{conn.send(farmMsg());conn.send({t:"roomActionAck",ok:true,message:"Estado sincronizado."});}catch(error){console.warn("Falha ao reenviar snapshot:",error);}}
         }else if(m.t==="heartbeat"){
           try{conn.send({t:"heartbeatAck",at:m.at||Date.now(),session:roomSessionId});}catch(_){}
         }else if(m.t==="roomRelay"){
           const target=String(m.to||""),packet=m.packet;
           if(!packet||typeof packet!=="object"||!target||target===peerId)return;
           packet.from=peerId;packet.to=target;
           if(target==="host"){if(roomPacketHandler)roomPacketHandler(packet,peerId);}
           else if(conns[target]&&conns[target].open){try{conns[target].send({t:"roomRelay",from:peerId,packet});}catch(error){console.warn("Falha ao retransmitir mensagem entre participantes:",error);}}
         }else if(m.t==="chat"){
           const player=players[peerId],chatMessage={t:"chatmsg",name:`${player.name}${player.title?" ["+player.title+"]":""} [Nv ${player.lv||1}]`,color:player.color,text:String(m.text).slice(0,120)};
           broadcast(chatMessage);handle(chatMessage);
         }else if(m.t==="stat"){
           players[peerId].title=String(m.title||"").slice(0,30);players[peerId].lv=Math.max(1,Math.floor(Number(m.lv)||1));players[peerId].coins=Math.max(0,Math.floor(Number(m.coins)||0));players[peerId].hv=Math.max(0,Math.floor(Number(m.hv)||0));pushPlayers();
         }else if(m.t==="roomCommand"){
           if(m.session&&m.session!==roomSessionId){reply(peerId,{t:"roomActionError",text:"A sala foi reiniciada. Saia e entre novamente para continuar."});return;}
           const commandId=String(m.actionId||"").slice(0,100);
           if(commandId&&processedRoomActions.has(commandId)){reply(peerId,{t:"roomActionAck",ok:true,duplicate:true});return;}
           if(commandId){processedRoomActions.set(commandId,Date.now());if(processedRoomActions.size>500)processedRoomActions.delete(processedRoomActions.keys().next().value);}
           if(roomCommandHandler)roomCommandHandler(m,peerId);
         }else if(["plant","harvest"].includes(m.t)){
           m.from=peerId;
           const actionId=String(m.actionId||"").slice(0,100);
           if(actionId&&processedRoomActions.has(actionId)){try{conn.send({t:"roomActionAck",ok:true,duplicate:true});}catch(_){}return;}
           if(actionId){processedRoomActions.set(actionId,Date.now());if(processedRoomActions.size>500){const oldest=processedRoomActions.keys().next().value;processedRoomActions.delete(oldest);}}
           if(m.session&&m.session!==roomSessionId){reply(peerId,{t:"roomActionError",text:"Sua conexão está em uma sessão antiga. Saia e entre novamente."});return;}
           hostApply(m);
           try{conn.send({t:"roomActionAck",ok:true});}catch(_){}
         }
       });
       conn.on("close",()=>{
         // Uma conexão antiga pode fechar depois de o mesmo peerId já ter reconectado.
         if(conns[peerId]!==conn)return;
         pendingConns.delete(peerId);const player=players[peerId];delete conns[peerId];delete players[peerId];delete book[peerId];
         pushPlayers();if(player){const leftMessage=player.name+" saiu";addChat("Sala","#888",leftMessage);broadcast({t:"chatmsg",name:"Sala",color:"#888",text:leftMessage});}
       });
  }

let hostPromotionTimer=null;
function handleHostTransfer(message){
  if(role!=="client")return;
  roomSessionId=String(message.session||roomSessionId);
  if(String(message.successor||"")!==String(myId)){
    setStatus("O host está transferindo a liderança da sala. Reconectando...","bad");
    return;
  }
  if(hostPromotionTimer)clearTimeout(hostPromotionTimer);
  setStatus("Você foi escolhido para assumir a fazenda. Preparando a sala...","ok");
  // O host antigo precisa encerrar o Peer ID fixo antes que o novo host o registre.
  hostPromotionTimer=setTimeout(()=>{
    hostPromotionTimer=null;
    const previousId=String(myId);
    const localPlayer=players[previousId]||{name:S.name,color:S.color,lv:S.level,coins:S.coins,hv:S.stats.harvested};
    const previousHostConnection=hostConn;hostConn=null;
    // Mudar o papel antes de fechar o canal evita que o evento close inicie uma reconexão como cliente.
    role="host";myId="host";
    try{previousHostConnection?.close();}catch(_){}
    try{peer?.destroy();}catch(_){}
    for(const id of Object.keys(conns)){try{conns[id]?.close();}catch(_){}delete conns[id];}
    pendingConns.clear();
    delete players[previousId];
    players.host={...localPlayer,name:S.name||localPlayer.name,color:S.color||localPlayer.color,lv:S.level,coins:S.coins,hv:S.stats.harvested};
    roomSessionId=String(message.session||`handoff-${Date.now()}`);
    farmRevision=0;lastFarmRevision=0;processedRoomActions.clear();
    if(!personalRoomBackup)ownFarm=F;
    const code=String(message.code||"").toUpperCase();
    if(!/^[A-Z0-9]{4}$/.test(code)){
      setStatus("A transferência recebeu um código inválido. Crie uma nova sala.","bad");
      toast("Não foi possível assumir a sala antiga. Sua fazenda atual foi preservada.");
      return;
    }
    const openRoom=(attempt=0)=>{
      if(attempt>=6){setStatus("Não foi possível assumir o código da sala. Crie uma nova sala.","bad");toast("A sala não pôde ser transferida. Seu progresso local foi preservado.");return;}
      try{
        peer=createPeer("gag-"+code);
        peer.on("open",()=>{
          peer.on("connection",handleRoomConnection);
          $("roomCode").textContent=code;$("roomArea").classList.remove("hidden");$("leaveBtn").classList.remove("hidden");
          $("joinArea").classList.add("hidden");$("createBtn").disabled=$("joinBtn").disabled=true;
          const badge=$("roomMode");if(badge)badge.classList.remove("hidden");
          setStatus("Liderança transferida. Você agora é o host.","ok");
          toast("👑 Você assumiu a liderança da fazenda compartilhada.");
          renderPlayers();renderFarm();updateUI();updateHud();broadcastFarm();
        });
        peer.on("error",error=>{
          if(error?.type==="unavailable-id"){
            try{peer.destroy();}catch(_){}
            setTimeout(()=>openRoom(attempt+1),600+attempt*300);
          }else setStatus("Falha ao assumir a sala: "+(error?.type||"erro de rede"),"bad");
        });
        peer.on("disconnected",()=>{try{peer.reconnect();}catch(_){} });
      }catch(error){setTimeout(()=>openRoom(attempt+1),700+attempt*300);}
    };
    openRoom();
  },850);
}
window.GAG_TRANSFER_HOST=function(unloading=false){
  if(role!=="host")return false;
  const successorIds=Object.keys(conns).filter(id=>conns[id]?.open&&players[id]).sort();
  if(!successorIds.length){if(!unloading)toast("Não há participantes conectados para assumir a liderança.");return false;}
  const successor=successorIds[0],code=String($("roomCode")?.textContent||"").toUpperCase();
  if(!/^[A-Z0-9]{4}$/.test(code))return false;
  const session=`handoff-${Date.now()}-${Math.random().toString(36).slice(2,8)}`;
  broadcast({t:"hostTransfer",successor,code,session});
  if(!unloading){setStatus(`Transferindo a liderança para ${players[successor].name||"outro participante"}...`);setTimeout(()=>resetNet(),450);}
  return true;
};
window.GAG_PROMOTE_AFTER_HOST_LOST=function(code){if(role!=="client")return false;handleHostTransfer({successor:myId,code:String(code||$("codeInput")?.value||"").toUpperCase(),session:`recovery-${Date.now()}-${Math.random().toString(36).slice(2,8)}`});return true;};
window.addEventListener("pagehide",()=>{if(role==="host")window.GAG_TRANSFER_HOST(true);});
$("createBtn").onclick=()=>{   if(typeof Peer==="undefined"){ toast("PeerJS não carregou (sem internet?)"); return; }   resetNet(); if(!readName())return; role="host"; myId="host"; roomSessionId=`room-${Date.now()}-${Math.random().toString(36).slice(2,10)}`;farmRevision=0;lastFarmRevision=0;processedRoomActions.clear();setStatus("Criando sala...");
   const go=()=>{     const code=randCode(); peer=createPeer("gag-"+code);
     peer.on("open",()=>{ $("roomCode").textContent=code; $("roomArea").classList.remove("hidden"); $("leaveBtn").classList.remove("hidden"); $("createBtn").disabled=$("joinBtn").disabled=true; setStatus("Sala aberta! Passe o código ao amigo","ok"); });
     peer.on("error",e=>{ if(e.type==="unavailable-id"){ peer.destroy(); go(); } else setStatus("Erro: "+e.type,"bad"); });
     peer.on("connection",handleRoomConnection);
   }; go(); }; $("joinBtn").onclick=()=>$("joinArea").classList.toggle("hidden"); $("connectBtn").onclick=()=>{   if(typeof Peer==="undefined"){ toast("PeerJS não carregou (sem internet?)"); return; }   const code=$("codeInput").value.trim().toUpperCase(); if(code.length!==4){ toast("Digite o código de 4 letras"); return; }   resetNet(); if(!readName())return; role="client"; setStatus("Conectando..."); peer=createPeer();
   peer.on("open",id=>{ myId=id; hostConn=peer.connect("gag-"+code,{reliable:true});
     const to=setTimeout(()=>{ if(!hostConn.open){ setStatus("Não encontrou a sala","bad"); resetNet(); } },20000);
     hostConn.on("open",()=>{ clearTimeout(to); hostConn.send({t:"hello",name:S.name,version:VER}); setStatus("Conectado à sala "+code,"ok"); $("leaveBtn").classList.remove("hidden"); $("createBtn").disabled=$("joinBtn").disabled=true; $("joinArea").classList.add("hidden"); });
     hostConn.on("data",m=>{ if(m&&m.t) handle(m); });
     hostConn.on("close",()=>{ toast("Host desconectou"); resetNet(); }); });
   peer.on("error",e=>setStatus(e.type==="peer-unavailable"?"Sala não existe":"Erro: "+e.type,"bad")); }; $("leaveBtn").onclick=resetNet; $("copyBtn").onclick=()=>{ navigator.clipboard&&navigator.clipboard.writeText($("roomCode").textContent); toast("Código copiado!"); }; function sendChat(){ const t=$("chatInput").value.trim(); if(!t) return; $("chatInput").value="";
   if(role==="client") hostConn.send({t:"chat",text:t}); else { const o={t:"chatmsg",name:`${S.name}${S.activeTitle?" ["+S.activeTitle+"]":""} [Nv ${S.level}]`,color:S.color,text:t}; broadcast(o); handle(o); } } $("chatBtn").onclick=sendChat; $("chatInput").onkeydown=e=>{ if(e.key==="Enter") sendChat(); }; setInterval(()=>{ if(role==="client"&&hostConn&&hostConn.open){try{hostConn.send({t:"stat",lv:S.level,coins:Math.floor(S.coins),hv:S.stats.harvested,title:S.activeTitle||""});hostConn.send({t:"heartbeat",at:Date.now(),session:roomSessionId});if(Date.now()-lastHostHeartbeat>18000)hostConn.close();}catch(error){console.warn("Falha ao verificar a conexão da sala:",error);}}
   if(role==="host"){ players.host=Object.assign(players.host,{lv:S.level,coins:Math.floor(S.coins),hv:S.stats.harvested,title:S.activeTitle||""}); pushPlayers(); } },3000);
   async function toggleFullscreen(){
     try{
       const active=document.fullscreenElement||document.webkitFullscreenElement;
       if(active){const exit=document.exitFullscreen||document.webkitExitFullscreen;if(exit)await exit.call(document);return;}
       const root=document.documentElement,request=root.requestFullscreen||root.webkitRequestFullscreen;
       if(!request){toast("Tela cheia não é compatível com este navegador.");return;}
       await request.call(root);
     }catch(error){console.warn("Fullscreen indisponível:",error);toast("O navegador bloqueou a tela cheia. Tente usar F11.");}
   }
   function refreshFullscreenButton(){const active=!!(document.fullscreenElement||document.webkitFullscreenElement);$("fsBtn").textContent=active?"↙ Sair da tela cheia":"🖥️ Tela cheia";document.body.classList.toggle("fullscreen-mode",active);}
   $("fsBtn").onclick=toggleFullscreen;
   document.addEventListener("fullscreenchange",refreshFullscreenButton);
   document.addEventListener("webkitfullscreenchange",refreshFullscreenButton);
   refreshFullscreenButton();
   // TURN configurável localmente por cada navegador (credenciais não são enviadas ao GitHub).
   const turnUrlInput=$("turnUrl"),turnUserInput=$("turnUsername"),turnCredentialInput=$("turnCredential"),turnStatus=$("turnConfigStatus");
   function loadTurnForm(){try{const saved=JSON.parse(localStorage.getItem("gag-turn-config-v15")||"null");if(saved){turnUrlInput.value=saved.url||"";turnUserInput.value=saved.username||"";turnStatus.textContent="TURN configurado neste navegador. Todos os participantes devem configurar um TURN compatível.";}}catch(_){}}
   $("saveTurnConfig")?.addEventListener("click",()=>{const url=String(turnUrlInput?.value||"").trim(),username=String(turnUserInput?.value||"").trim(),credential=String(turnCredentialInput?.value||"");if(!/^(turn|turns):[^\s]+$/i.test(url)||!username||!credential){if(turnStatus)turnStatus.textContent="Informe uma URL turn:/turns:, usuário e credencial válidos.";return;}try{localStorage.setItem("gag-turn-config-v15",JSON.stringify({url,username,credential}));if(turnStatus)turnStatus.textContent="TURN salvo neste navegador. Recarregue o jogo e peça aos participantes para configurar o mesmo serviço.";turnCredentialInput.value="";}catch(_){if(turnStatus)turnStatus.textContent="Não foi possível salvar a configuração TURN.";}});
   $("clearTurnConfig")?.addEventListener("click",()=>{localStorage.removeItem("gag-turn-config-v15");if(turnUrlInput)turnUrlInput.value="";if(turnUserInput)turnUserInput.value="";if(turnCredentialInput)turnCredentialInput.value="";if(turnStatus)turnStatus.textContent="TURN removido. O jogo usará somente STUN.";});
   loadTurnForm();
   // ESC alterna o menu principal sem interferir em campos de texto ou modais.
   const mainMenuElement=$("mainMenu");
   document.addEventListener("keydown",event=>{
     if(event.key!=="Escape")return;
     const active=document.activeElement;
     if(active&&(/INPUT|TEXTAREA|SELECT/.test(active.tagName)||active.isContentEditable))return;
     const blocking=["tutorialModal","vendorModal","welcomeBackModal","newSaveConfirm"].some(id=>{const element=$(id);return element&&!element.classList.contains("hidden");});
     if(blocking)return;
     if(mainMenuElement){event.preventDefault();mainMenuElement.open=!mainMenuElement.open;}
   });
   document.querySelectorAll(".tabs button[data-tab]").forEach(button=>button.addEventListener("click",()=>{
     const loc=$("menuLocation");if(loc)loc.textContent=button.textContent.trim();
   }));
   // A música é inicializada exclusivamente por js/audio.js.
   function validateImportedSave(data){
  if(!data||typeof data!=="object"||Array.isArray(data))return false;
  const finite=(v,min,max)=>v===undefined||(typeof v==="number"&&Number.isFinite(v)&&v>=min&&v<=max);
  if(!finite(data.coins,0,1e15)||!finite(data.level,1,10000)||!finite(data.xp,0,1e12)||!finite(data.rebirths,0,10000))return false;
  if(data.name!==undefined&&(typeof data.name!=="string"||data.name.length>32))return false;
  if(data.seeds!==undefined&&(!data.seeds||typeof data.seeds!=="object"||Array.isArray(data.seeds)||Object.entries(data.seeds).some(([k,v])=>!CROPS[k]||!Number.isSafeInteger(v)||v<0||v>1e9)))return false;
  if(data.items!==undefined&&(!data.items||typeof data.items!=="object"||Array.isArray(data.items)||Object.entries(data.items).some(([k,v])=>{const parts=String(k).split("|");return !CROPS[parts[0]]||!MUT[parts[1]]||!Number.isSafeInteger(v)||v<0||v>1e9;})))return false;
  if(data.farm!==undefined){const f=data.farm;if(!f||typeof f!=="object"||!Number.isInteger(f.w)||!Number.isInteger(f.h)||f.w<3||f.h<3||f.w>14||f.h>14||!Array.isArray(f.t)||f.t.length!==f.w*f.h||f.t.length>196)return false;for(const tile of f.t){if(!tile||typeof tile!=="object"||(tile.crop!==null&&tile.crop!==undefined&&(typeof tile.crop!=="string"||!CROPS[tile.crop]))||!finite(tile.stage,0,3)||!finite(tile.prog,0,1e12)||!finite(tile.grow,0,1e12))return false;}}
  return true;
}
  // Cinco saves nomeados, independentes do autosave e com validação antes de carregar.
  const SAVE_SLOTS_KEY="gag-save-slots-v15";
  function readSaveSlots(){try{const value=JSON.parse(localStorage.getItem(SAVE_SLOTS_KEY)||"[]");return Array.from({length:5},(_,i)=>value[i]&&typeof value[i]==="object"?value[i]:null);}catch(_){return Array(5).fill(null);}}
  function makeCurrentSnapshot(){const state=personalRoomBackup?personalRoomBackup.state:S;const farm=personalRoomBackup?personalRoomBackup.farm:ownFarm;return Object.assign({},cloneData(state),{farm:cloneData(farm),lastSeenAt:Date.now()});}
  function renderSaveSlots(){const panel=$("saveSlotsPanel");if(!panel)return;const slots=readSaveSlots();panel.innerHTML=slots.map((slot,index)=>{if(!slot)return `<div class="save-slot"><b>Espaço ${index+1}</b><input id="saveSlotName${index}" type="text" maxlength="24" placeholder="Nome deste save"><button class="small primary" data-a="saveSlotSave" data-slot="${index}">Salvar neste espaço</button></div>`;const date=new Date(Number(slot.savedAt)||0);return `<div class="save-slot"><b>Espaço ${index+1} · ${esc(slot.name||"Save sem nome")}</b><small>${date.toLocaleString("pt-BR")} · Nv ${Math.max(1,Number(slot.snapshot?.level)||1)} · 💰${money(slot.snapshot?.coins||0)}</small><div class="btns"><button class="small primary" data-a="saveSlotLoad" data-slot="${index}">Carregar</button><button class="small danger" data-a="saveSlotDelete" data-slot="${index}">Excluir</button></div></div>`;}).join("");}
  actions.saveSlotSave=d=>{const index=Math.floor(Number(d.slot));if(index<0||index>4)return;const name=String($("saveSlotName"+index)?.value||"").trim().slice(0,24);if(!name){toast("Digite um nome para este save.");return;}const slots=readSaveSlots();if(slots[index]&&!confirm("Substituir o save "+slots[index].name+"?"))return;slots[index]={name,savedAt:Date.now(),snapshot:makeCurrentSnapshot()};try{localStorage.setItem(SAVE_SLOTS_KEY,JSON.stringify(slots));renderSaveSlots();toast(`Save “${name}” guardado no espaço ${index+1}.`);}catch(error){toast("Não foi possível guardar. O armazenamento pode estar cheio.");}};
  actions.saveSlotLoad=d=>{const index=Math.floor(Number(d.slot)),slot=readSaveSlots()[index];if(!slot?.snapshot||!validateImportedSave(slot.snapshot)){toast("Este save está inválido ou corrompido. Seu progresso atual foi preservado.");return;}if(!confirm(`Carregar “${slot.name}”? O progresso atual será substituído pelo save selecionado.`))return;saveBlocked=true;localStorage.setItem(KEY,JSON.stringify(slot.snapshot));location.reload();};
  actions.saveSlotDelete=d=>{const index=Math.floor(Number(d.slot));if(index<0||index>4)return;const slots=readSaveSlots();if(!slots[index])return;if(!confirm(`Excluir o save “${slots[index].name}”?`))return;slots[index]=null;localStorage.setItem(SAVE_SLOTS_KEY,JSON.stringify(slots));renderSaveSlots();toast("Save excluído.");};
  renderSaveSlots();

  $("sfxChk").checked=!!S.sfx; $("redChk").checked=!!S.reduce; $("sfxChk").onchange=$("redChk").onchange=updateUI; $("exportBtn").onclick=()=>{ save(); const a=document.createElement("a"); a.href=URL.createObjectURL(new Blob([JSON.stringify(Object.assign({},S,{farm:ownFarm}))],{type:"application/json"})); a.download="grow-a-garden-save.json"; a.click(); }; $("importBtn").onclick=()=>$("importFile").click(); $("importFile").onchange=e=>{ const f=e.target.files[0]; if(!f) return; const r=new FileReader();
   r.onload=()=>{ try{ const j=JSON.parse(r.result); if(!validateImportedSave(j)) throw new Error("invalid-save"); saveBlocked=true; const current=localStorage.getItem(KEY); if(current){let slot=0;try{slot=(Number(localStorage.getItem(KEY+"-bak-index"))||0)%5;}catch(_){}localStorage.setItem(KEY+"-bak-"+slot,current);localStorage.setItem(KEY+"-bak-index",String((slot+1)%5));localStorage.setItem(KEY+"-bak",current);} localStorage.setItem(KEY,JSON.stringify(Object.assign({},migrate(j),{farm:j.farm}))); location.reload(); }catch(x){ toast("Arquivo de save inválido ou com dados fora dos limites"); } }; r.readAsText(f); }; 
   const newSaveModal=$("newSaveConfirm");
   function openNewSaveConfirm(){
     if(role!=="solo"){toast("Saia da fazenda compartilhada antes de começar um novo jogo.");return;}
     newSaveModal?.classList.remove("hidden");$("cancelNewSave")?.focus?.();
   }
   function closeNewSaveConfirm(){newSaveModal?.classList.add("hidden");}
   $("newGameBtn")?.addEventListener("click",openNewSaveConfirm);
   $("resetBtn")?.addEventListener("click",openNewSaveConfirm);
   $("cancelNewSave")?.addEventListener("click",closeNewSaveConfirm);
   newSaveModal?.addEventListener("click",event=>{if(event.target===newSaveModal)closeNewSaveConfirm();});
   document.addEventListener("keydown",event=>{if(event.key==="Escape"&&newSaveModal&&!newSaveModal.classList.contains("hidden"))closeNewSaveConfirm();});
   $("confirmNewSave")?.addEventListener("click",()=>{
     if(role!=="solo"){closeNewSaveConfirm();toast("Saia da fazenda compartilhada antes de apagar este save.");return;}
     saveBlocked=true;
     const keysToClear=[KEY,KEY+"-bak",KEY+"-bak-0",KEY+"-bak-1",KEY+"-bak-2",KEY+"-bak-3",KEY+"-bak-4",OLD,OLD+"-bak","gag-save-v14.5","gag-save-v14.5-bak","gag-save-v14.4","gag-save-v14.4-bak","gag-save-v14.3","gag-save-v14.3-bak","gag-save-v14.2","gag-save-v14.2-bak","gag-save-v14.1","gag-save-v14.1-bak","gag-save-v14.0","gag-save-v14.0-bak"];
     keysToClear.forEach(k=>localStorage.removeItem(k));
     location.reload();
   }); $("nameInput").value=S.name;
   buildGrid(); renderFarm(); updateHud(); updateUI();
  if(Number(S.offlineReadyCount)>0){const n=Number(S.offlineReadyCount);toast(`🌤️ Enquanto você estava fora, ${n} planta(s) ficaram prontas para colher!`);S.offlineReadyCount=0;save();}

// API somente de leitura para o renderizador isométrico.
window.GAG_WORLD_SOURCE = () => ({ farm: F, crops: CROPS, biome: S.activeBiome || "garden", players: Object.values(players || {}) });

function showWelcomeBack(){
  const modal=$("welcomeBackModal");if(!modal||offlineAwayMs<60000)return;
  const elapsed=Math.floor(offlineAwayMs/1000),hours=Math.floor(elapsed/3600),minutes=Math.floor((elapsed%3600)/60);
  const awayLabel=hours>0?`${hours}h ${minutes}min`:`${Math.max(1,minutes)}min`;
  const ready=Math.max(0,Number(S.offlineReadyCount)||0);
  $("welcomeBackTitle").textContent="🌤️ Bem-vindo de volta!";
  $("welcomeBackBody").textContent=`Você ficou fora por ${awayLabel}. ${ready>0?`${ready} planta(s) ficaram prontas para colher.`:"Suas plantas continuaram crescendo, mas nenhuma nova colheita ficou pronta."} Não houve vendas nem ganhos automáticos enquanto você esteve fora.`;
  modal.classList.remove("hidden");
}
$("welcomeBackClose")?.addEventListener("click",()=>{$("welcomeBackModal")?.classList.add("hidden");});
setTimeout(showWelcomeBack,650);
