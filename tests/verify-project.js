#!/usr/bin/env node
"use strict";
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const assert = require("node:assert/strict");
const postcss = require("postcss");
const crypto = require("node:crypto");

const root = path.resolve(__dirname, "..");
const read = p => fs.readFileSync(path.join(root, p), "utf8");
let passed = 0;
function check(name, fn) {
  try { fn(); passed++; console.log(`PASS ${name}`); }
  catch (error) { console.error(`FAIL ${name}: ${error.message}`); process.exitCode = 1; }
}
function parseArray(source, name) {
  const re = new RegExp(`const ${name}\\s*=\\s*(\\[[\\s\\S]*?\\]);`);
  const match = source.match(re); assert.ok(match, `array ${name} not found`); return JSON.parse(match[1]);
}

const html = read("index.html"), configSource = read("js/config.js"), core = read("js/core.js"), systems = read("js/systems.js"), room = read("js/room-enhancements.js"), prefs = read("js/preferences.js");
const scriptFiles = ["js/bootstrap.js", "js/config.js", "js/i18n.js", "js/audio.js", "js/crops-data.js", "js/core.js", "js/systems.js", "js/room-enhancements.js", "js/preferences.js"];
const cssFiles = ["styles-v16.4.css"];

check("Sintaxe JavaScript dos módulos e bootstrap", () => { for (const file of scriptFiles) new vm.Script(read(file), { filename: file }); });
check("Parsing das folhas CSS", () => { for (const file of cssFiles) postcss.parse(read(file), { from: file }); });
check("HTML sem IDs duplicados", () => { const ids=[...html.matchAll(/\bid=["']([^"']+)["']/g)].map(m=>m[1]);assert.ok(ids.length>=75);assert.equal(new Set(ids).size,ids.length); });
check("Todas as referências locais do HTML existem", () => {
  const refs=[...html.matchAll(/\b(?:src|href)=["']([^"']+)["']/g)].map(m=>m[1]);
  for(const ref of refs){if(/^(?:https?:|data:|#|mailto:|javascript:)/i.test(ref))continue;const clean=decodeURIComponent(ref.split(/[?#]/,1)[0]);assert.ok(fs.existsSync(path.join(root,clean)),`missing ${ref}`);}
});
check("Versão SUPREMA 16.4 e cache uniforme", () => {
  const ctx={window:{}};vm.runInNewContext(configSource,ctx);assert.equal(ctx.window.GAG_CONFIG.VERSION,16.4);assert.equal(ctx.window.GAG_CONFIG.SAVE_KEY,"gag-save");assert.equal(ctx.window.GAG_CONFIG.PREFS_KEY,"gag-prefs-v16.0");
  assert.match(html,/Grow a Garden 2D — SUPREMA v16\.4/);for(const f of cssFiles)assert.ok(html.includes(`${f}?v=16.4`),`missing cache tag ${f}`);assert.ok(html.includes("js/bootstrap.js?v=16.4"));const bootstrap=read("js/bootstrap.js");for(const f of scriptFiles.slice(1))assert.ok(bootstrap.includes(`${f}?v=16.4`),`missing script cache tag ${f}`);
});

const cropCtx={window:{}};vm.runInNewContext(read("js/crops-data.js"),cropCtx);const cropData=cropCtx.window.GAG_CROP_DATA;
const cropIds=[...cropData.base,...cropData.end,...cropData.ascended].map(x=>x.id),plantDir=path.join(root,"assets/plants"),pngFiles=fs.readdirSync(plantDir).filter(f=>f.toLowerCase().endsWith(".png"));
check("Catálogo centralizado: 105 culturas únicas e 315 PNGs",()=>{assert.equal(cropData.base.length,81);assert.equal(cropData.end.length,12);assert.equal(cropData.ascended.length,12);assert.equal(cropIds.length,105);assert.equal(new Set(cropIds).size,105);assert.equal(pngFiles.length,315);const art=new Set(pngFiles);for(const id of cropIds)for(const stage of ["seed","growing","ready"])assert.ok(art.has(`${id}-${stage}.png`),`missing art ${id}-${stage}`);});
check("315 PNGs válidos, transparentes e distintos; áudio íntegro",()=>{const hashes=new Set();for(const file of pngFiles){const data=fs.readFileSync(path.join(plantDir,file));assert.equal(data.subarray(0,8).toString("hex"),"89504e470d0a1a0a",`${file} is not PNG`);assert.equal(data.readUInt32BE(16),128,`${file} width`);assert.equal(data.readUInt32BE(20),128,`${file} height`);assert.equal(data[25],6,`${file} must have RGBA alpha`);hashes.add(crypto.createHash("sha256").update(data).digest("hex"));}assert.equal(hashes.size,315,"sprites must not be copied or duplicated");const audio=fs.readFileSync(path.join(root,"assets/audio/relaxed-scene.mp3"));assert.ok(audio.length>1000);assert.ok(audio.subarray(0,3).toString()==="ID3"||(audio[0]===0xff&&(audio[1]&0xe0)===0xe0),"audio header invalid");});

check("Save estável: migra versões antigas sem limpar progresso",()=>{
  assert.match(core,/const candidates=\[KEY,"gag-save-v14\.4","gag-save-v14\.3","gag-save-v14\.2","gag-save-v14\.1","gag-save-v14\.0"/);
  assert.match(core,/if\(key!==KEY\)\{try\{localStorage\.setItem\(KEY,JSON\.stringify\(raw\)\)/);
  assert.match(core,/localStorage\.setItem\(KEY,JSON\.stringify\(snapshot\)\)/);
  assert.doesNotMatch(core,/localStorage\.clear\(/);
});
check("Novo jogo exige confirmação e Cancelar preserva o save",()=>{
  assert.match(html,/id="newGameBtn"/);assert.match(html,/id="newSaveConfirm"/);assert.match(html,/Tem certeza de que deseja excluir este save/);assert.match(html,/id="cancelNewSave"/);assert.match(html,/id="confirmNewSave"/);
  assert.match(core,/newGameBtn[\s\S]*?openNewSaveConfirm/);assert.match(core,/confirmNewSave[\s\S]*?keysToClear/);assert.match(core,/if\(role!=="solo"\).*Saia da fazenda compartilhada/);
  assert.match(prefs,/localStorage\.removeItem\("gag-spotify-embed-v1"\)/);
});
check("Expansão gradual começa em 3×3 e sobe a cada 5 níveis",()=>{
  const ctx={window:{}};vm.runInNewContext(configSource,ctx);const cfg=ctx.window.GAG_CONFIG;
  assert.deepEqual(Array.from(cfg.FARM_STAGES,(r)=>Array.from(r).slice(0,3)),[[3,3,1],[4,4,5],[5,5,10],[6,6,15],[7,7,20],[8,8,25],[9,9,30],[10,10,35],[11,11,40],[12,12,45],[13,13,50],[14,14,55]]);
  assert.equal(cfg.MAX_FARM,14);assert.match(core,/const nx = S\.size\+1, d = DIMS\[nx\]/);
  assert.match(core,/S\.size=Math\.max\(Number\(S\.size\)\|\|0,fitting\)/);
});
check("A página fica fixa; rolagem só ocorre dentro dos painéis e da fazenda",()=>{
  const css=read("styles-v16.4.css");assert.match(css,/html,body\{[^}]*overflow:hidden!important/s);assert.match(css,/\.farm-viewport\{[^}]*overflow:auto/s);assert.match(css,/\.card>\.tab\{[^}]*overflow-y:auto/s);assert.match(css,/\.menu-drawer \.tabs\{[^}]*overflow-y:auto/s);assert.match(css,/@media\(max-width:900px\)/);assert.match(css,/@media\(max-width:520px\)/);assert.match(css,/@media\(max-height:500px\)/);
});
check("Farm usa largura e altura, sem controles de zoom, com toque e perspectiva móvel",()=>{
  assert.match(core,/Math\.min\(availableW-12,availableH-12,920\)/);assert.doesNotMatch(core,/farmZoomOut|farmZoomIn|farmPanToggle/);assert.doesNotMatch(html,/farmZoomIn|farmZoomOut|farmPanToggle/);assert.doesNotMatch(html,/world3d|Ver em 3D/i);assert.match(core,/clickTile\(index\)/);
  assert.match(read("styles-v16.4.css"),/\.farm-viewport\.pan-mode #gameArea/);
});
check("Cada canteiro mostra o tempo restante",()=>{assert.match(core,/tm\.className="tile-time"/);assert.match(core,/updateFarmProgressBars/);assert.match(core,/updateFarmProgressBars\(\);if\(\+\+tickN%1===0\)broadcastFarm\(\);/);assert.match(core,/return `\$\{seconds\}s`/);});
check("Aviso de plantas prontas após ausência",()=>{assert.match(core,/lastSeenAt/);assert.match(core,/12\*60\*60\*1000/);assert.match(core,/offlineReadyCount/);assert.match(core,/Enquanto você estava fora/);});
check("XP base usa tempo de espera, sem saltos acima de 3× a cenoura",()=>{assert.match(core,/c\.xpPlant=i===0\?1:i===1\?2/);assert.match(core,/const total=i===0\?4:i===1\?7:Math\.min\(3000,Math\.round\(seconds\*2\)\)/);assert.match(core,/seconds\*1000/);});
check("Sementes e estágios usam PNGs individuais",()=>{assert.match(core,/function seedIcon\(c,size=30\)/);assert.match(core,/assets\/plants\/\$\{encodeURIComponent\(c\.id\)\}-seed\.png/);assert.match(core,/assets\/plants\/\$\{encodeURIComponent\(c\.id\)\}-ready\.png/);assert.match(core,/t\.stage===1\?"seed":t\.stage===2\?"growing":"ready"/);});
check("Encomendas pagam mais que venda individual e aceitam mutações",()=>{assert.match(core,/Math\.ceil\(plan\.directValue\*1\.25\)/);assert.match(core,/const payout=orderPayout\(o\),xp=orderXp\(o\)/);assert.match(core,/plan\.picks/);assert.match(core,/unitValue\(/);});
check("Encomendas progressivamente mais difíceis e compra só itens faltantes",()=>{assert.match(core,/const buy=Math\.max\(0,q-available\)/);assert.match(core,/const ramp=1\+Math\.min\(8/);assert.match(core,/1\+S\.level\/12/);});
check("Encomendas podem ser recusadas sem penalidade e não expiram",()=>{assert.match(core,/function declineOrder\(id\)/);assert.match(core,/ordersDeclined/);assert.match(core,/data-a="declineOrder"/);assert.match(systems,/case "declineOrder"/);});
check("Novos pets têm habilidades e duplicação de colheita manual",()=>{for(const type of ["harvest","seed","grow","double","burst","mutation"])assert.match(systems,new RegExp(`type:"${type}"`));assert.match(systems,/GAG_PET_EXTRA_HARVEST_CHANCE/);assert.match(core,/petExtraChance/);assert.match(systems,/twin_rabbit/);assert.match(systems,/void_lynx/);});
check("Missões: dez diárias e setenta semanais, progressão semanal mais exigente",()=>{const daily=systems.match(/const DAILY_MISSION_TEMPLATES=\[([\s\S]*?)\];/);assert.ok(daily);assert.equal([...daily[1].matchAll(/\{id:/g)].length,10);assert.match(systems,/targets:\[250,400,600,850,1100,1400,1750,2100,2500,3000\]/);assert.match(systems,/weeklyMissions\.length/);assert.match(systems,/70 desafios bem mais difíceis/);});
check("10 ovos normais têm chances progressivas e Ovo Legends custa 30 milhões",()=>{assert.match(systems,/legends:\{cost:30000000,level:56,rebirth:9\}/);assert.match(systems,/const ORELHA_CHANCE=\[\.001,\.005,\.01,\.015,\.02,\.025,\.03,\.035,\.04,\.045\]/);assert.match(systems,/divine:\{cost:10000000/);assert.match(systems,/supreme:\{cost:18000000/);assert.match(systems,/secret:\{cost:25000000/);assert.match(systems,/const rar=tier==="legends"\?"legends"/);assert.match(systems,/EGG_ODDS\.legends=\[\["legends",1\]\]/);assert.doesNotMatch(systems,/cost:187500000/);});
check("O Cachorro Orelha é categoria Legends e usa habilidades integradas",()=>{assert.match(systems,/PET_CATALOG_TIERS=\[\.\.\.PET_TIERS,"legends"\]/);assert.match(systems,/PETS\.push\(\{id:"orelha"/);assert.match(systems,/p\.kind==="orelha"/);assert.match(systems,/\["harvest","seed","burst","xp","extra","mutation","double"\]/);});
check("Painel de probabilidades mantém estado ao atualizar",()=>{assert.match(systems,/previouslyOpen=new Set/);assert.match(systems,/dataset\.eggKey/);assert.match(systems,/detailsOpen=previouslyOpen\.has\(t\)/);});
check("Tutorial obrigatório avança sem espera e sem mensagem de atraso",()=>{assert.doesNotMatch(systems,/TUTORIAL_STEP_MS|Aguarde 3s|aguarde 3 segundos/);assert.match(systems,/next\.disabled=false/);assert.doesNotMatch(html,/tutorialSkip|tutorialClose|Pular tutorial|Fechar tutorial|3 segundos de leitura/);assert.match(html,/avance quando estiver pronto/i);});
check("Pesquisa musical interna sem seletor de plataforma ou redirecionamento",()=>{assert.match(html,/id="musicSearchQuery"/);assert.match(html,/id="musicSearchBtn"/);assert.match(html,/id="musicSearchResult"/);assert.match(html,/id="musicSearchAudio"/);assert.doesNotMatch(html,/musicProvider|spotifyUrl|spotifyLoadBtn|spotifyPlayer|Coloque o link da sua playlist/);assert.match(prefs,/itunes\.apple\.com\/search/);assert.match(prefs,/previewUrl/);assert.match(prefs,/searchMusicByName/);assert.doesNotMatch(prefs,/window\.open|target=.*_blank|parseMusicLink/);});
check("Modo escuro define contraste para texto, cards, inputs, pets, missões e ovos",()=>{const dark=read("styles-v16.4.css");for(const selector of ["body.dark-mode{","body.dark-mode .card h3","body.dark-mode .item","body.dark-mode input","body.dark-mode .mission-row","body.dark-mode .egg-odds-list","body.dark-mode .pet-egg-legends","body.dark-mode .tx-request-card"])assert.ok(dark.includes(selector),`missing ${selector}`);assert.match(dark,/color: #f1f5f1 !important/);});
check("Cabeçalho mantém título preto em todos os biomas e temas",()=>{assert.match(read("styles-v16.4.css"),/header h1\{color:#111!important/);assert.match(read("styles-v16.4.css"),/header h1\{[^}]*color:#111!important/s);});
check("Compra e venda de clientes exigem aprovação do host",()=>{assert.match(room,/transactionRequest/);assert.match(room,/actions\.txAccept/);assert.match(room,/actions\.txReject/);assert.match(room,/actions\.txIgnore/);assert.match(room,/txIgnoreUntil\.set\(request\.from,Date\.now\(\)\+180000\)/);assert.match(room,/txSeenRequests/);assert.match(room,/txQueue\.values\(\)/);});
check("Ignorar pedido é individual por peer e dura 3 minutos",()=>{assert.match(room,/txIgnoreUntil\.get\(from\)/);assert.match(room,/txIgnoreUntil\.set\(request\.from,Date\.now\(\)\+180000\)/);assert.match(room,/3 minutos\. Outros jogadores não foram afetados/);});
check("A validação rejeita quantidades inválidas e revalida moedas/itens",()=>{assert.match(room,/Number\.isSafeInteger\(qty\)/);assert.match(room,/S\.coins<total/);assert.match(room,/available<qty/);assert.match(room,/txMoney\(unitValue\(item\.key\)\)/);});
check("Encomendas não entram no sistema de aprovação",()=>{assert.match(room,/message\?\.action === "transactionRequest"/);assert.match(room,/const before=Number\(S\.coins\)\|\|0, info=purchaseInfo/);assert.doesNotMatch(room,/action === "orderApproval"/);});
check("Expulsão informa participante e fecha conexão",()=>{assert.match(room,/roomKicked/);assert.match(room,/connection\?\.close\(\)/);assert.match(room,/setTimeout\(/);assert.match(room,/delete players\[id\]/);});
check("Fazenda compartilhada e colheita total para todos continuam",()=>{assert.match(room,/actions\.harvestAll/);assert.match(room,/roomRequest\("harvestAll"/);assert.match(core,/const ROOM_SHARED_KEYS = \[/);assert.match(core,/function loadFarm\(/);});
check("Fusão, rankings e trocas continuam removidos",()=>{assert.doesNotMatch(html,/data-tab="lab"|id="tab-lab"/);assert.doesNotMatch([html,...scriptFiles.map(read),...cssFiles.map(read)].join("\n"),/supabase|rankings?|\btrade\b/i);});
check("Pontos críticos não atualizam a página inteira nem deixam rolagem global",()=>{assert.match(core,/renderFarm\(\);/);assert.match(core,/updateFarmProgressBars\(\)/);assert.match(read("styles-v16.4.css"),/overflow:hidden!important/);assert.doesNotMatch(core,/location\.reload\(\).*save\(\)/);});


check("Aprovação de compras e vendas em fila FIFO com uma notificação por vez",()=>{assert.match(room,/sort\(\(a,b\)=>a\.at-b\.at\)\[0\]/);assert.match(room,/hostApprovalOverlay/);assert.match(room,/txIgnoreUntil\.set\(request\.from,Date\.now\(\)\+180000\)/);assert.match(room,/transactionRequestToHost\("sell"/);});
check("Quantidades de compra até 100",()=>{assert.match(core,/\[1,5,10,25,50,100\]/);assert.match(room,/qty>100/);});
check("Backups rotativos e validação do save importado",()=>{assert.match(core,/KEY\+"-bak-"\+slot/);assert.match(core,/function validateImportedSave/);assert.match(core,/validateImportedSave\(j\)/);});
check("Semente Misteriosa exibe chances antes da compra",()=>{assert.match(core,/Chances por raridade antes da compra/);assert.match(core,/packOddsRows/);});
check("Expansão de raridades em duas metades por rebirth",()=>{assert.match(core,/rebirthRarities=\["epic","legendary","mythic","celestial","divine","supreme","secret"\]/);assert.match(core,/midpoint=Math\.ceil\(sequence\.length\/2\)/);});
check("Modo 2D fixo: controles, scripts e interface 3D removidos",()=>{assert.doesNotMatch(html,/world3d|Ver em 3D|Visualização isométrica/i);assert.doesNotMatch(read("js/bootstrap.js"),/world3d/);assert.ok(!fs.existsSync(path.join(root,"js/world3d.js")));const css=read("styles-v16.4.css");assert.doesNotMatch(css,/world3d/i);assert.match(css,/@media\(max-width:700px\)/);assert.match(css,/min-height: var\(--touch-target\)/);});
check("PeerJS sem document.write e com configuração TURN",()=>{assert.doesNotMatch(html,/document\.write/);assert.match(core,/GAG_CONFIG\?\.TURN_SERVERS/);assert.match(configSource,/TURN_SERVERS/);});
check("Host e participante usam a mesma configuração ICE/STUN/TURN",()=>{assert.match(core,/function createPeer\(peerId\)/);assert.match(systems,/peer=createPeer\(\)/);assert.match(core,/getRuntimeIceServers\(\),iceCandidatePoolSize:6/);});
check("Plantio e colheita remotos passam pelo comando autoritativo da sala",()=>{assert.match(core,/hostConn\.send\(\{t:"roomCommand",action,payload/);assert.match(systems,/case "plant"/);assert.match(systems,/case "harvest"/);assert.match(systems,/hostApply\(\{t:"plant"/);assert.match(systems,/hostApply\(\{t:"harvest"/);});


check("Sinergia entre plantas vizinhas removida",()=>{assert.doesNotMatch(core,/function syn\(|syn\(i\)|Sombra do milho|Pepino vizinho|Cebola protege/);});
check("Menu em cartões e acessível por toque",()=>{const css=read("styles-v16.4.css");assert.match(css,/\.menu-group\s*\{/);assert.match(css,/\.menu-drawer \.tabs/);assert.match(css,/min-height:46px/);assert.match(css,/body\.dark-mode \.menu-group/);});
check("Tela de boas-vindas após ausência",()=>{assert.match(html,/id="welcomeBackModal"/);assert.match(core,/showWelcomeBack/);assert.match(core,/Não houve vendas nem ganhos automáticos/);});


check("Saves nomeados: cinco slots independentes, validação e operações de salvar/carregar/apagar",()=>{assert.match(html,/Meus saves \(5 espaços\)/);assert.match(core,/const SAVE_SLOTS_KEY="gag-save-slots-v16"/);assert.match(core,/LEGACY_SAVE_SLOTS_KEY="gag-save-slots-v15"/);assert.match(core,/function readSaveSlots\(\)/);assert.match(core,/actions\.saveSlotSave=/);assert.match(core,/actions\.saveSlotLoad=/);assert.match(core,/actions\.saveSlotDelete=/);assert.match(core,/validateImportedSave\(slot\.snapshot\)/);});
check("Solo em cinco níveis persiste ao plantar, colher e ser colhido por pet",()=>{assert.match(core,/const SOIL_TIERS=\[\{name:"Pobre"[\s\S]*?name:"Lendário"/);assert.match(core,/soil:soilLevel/);assert.match(core,/finally\{const soilLevel[\s\S]*?soil:soilLevel/);assert.match(core,/SOIL_TIERS\[next\]\.cost/);assert.match(systems,/retainedSoil/);});
check("Quatro novas mutações têm efeitos e chances específicas",()=>{for(const mutation of ["shadow","crystal","ghost","flame"])assert.ok(core.includes(`${mutation}:{`));assert.match(systems,/shadow:\.0018,crystal:\.002,ghost:\.0015,flame:\.002/);assert.match(systems,/mutationGrowthBoost=/);});
check("Missões semanais preservam 70 desafios sem depender de máquinas de produção",()=>{const group=systems.match(/const WEEKLY_MISSION_GROUPS=\[([\s\S]*?)\];/);assert.ok(group);const targets=[...group[1].matchAll(/targets:\[([^\]]+)\]/g)].flatMap(m=>m[1].split(","));assert.equal(targets.length,70);assert.match(group[1],/type:"soil"/);assert.doesNotMatch(group[1],/type:"craft"/);assert.match(core,/progressMission\("soil",1\)/);});
check("Idioma PT/EN/ES muda por evento delegado, persiste e traduz conteúdo dinâmico",()=>{assert.match(html,/id="languageSelect"/);assert.match(html,/id="languageStatus"/);const i18n=read("js/i18n.js");assert.match(i18n,/en:\s*\{/);assert.match(i18n,/es:\s*\{/);assert.match(i18n,/gag-language-v16/);assert.match(i18n,/document\.addEventListener\("change"/);assert.match(i18n,/event\.target\?\.id === "languageSelect"/);assert.match(i18n,/new MutationObserver/);assert.match(i18n,/localStorage\.setItem\(STORAGE_KEY, language\)/);assert.match(read("js/bootstrap.js"),/js\/i18n\.js\?v=16\.4/);});
check("Texto acessível: tipografia moderada e contraste forte",()=>{const css=read("styles-v16.4.css");assert.match(css,/font-size: 14\.5px !important/);assert.match(css,/--quantity-bg: #eef2ee/);assert.match(css,/body\.dark-mode \.quantity-badge[\s\S]*?background: #314b38 !important/);assert.match(css,/:root \{[\s\S]*?--quantity-bg: #eef2ee/);});
check("Contadores e preços usam badges de alto contraste em loja, mochila e sementes",()=>{const css=read("styles-v16.4.css");for(const selector of [".quantity-badge", ".seed-count-badge", ".order-quantity-badge", ".buy-quantity .buy-quantity-label", ".buy-quantity .buy-price-lines"])assert.ok(css.includes(selector),`missing ${selector}`);assert.match(core,/seed-count-badge/);assert.match(core,/buy-quantity-label/);assert.match(systems,/quantity-badge/);assert.match(systems,/stock-count-badge/);assert.match(css,/body\.dark-mode \.quantity-badge/);});
check("Mochila sem filtros de busca ou favoritos",()=>{assert.doesNotMatch(systems,/inventorySearch|inventoryFavOnly|inventory-fav|gag-inventory-favorites/);assert.match(systems,/Mochila · \$\{invTotal\(\)\} frutas/);});
check("Melhorias básicas mostram efeito atual, nível e custo seguinte",()=>{assert.match(core,/basic-upgrade-value/);assert.match(core,/Redução atual do tempo/);assert.match(core,/Bônus base atual nas vendas/);assert.match(core,/basic-upgrade-cost/);});
check("Troca de idioma responde ao seletor e grava a escolha",()=>{
  const listeners={},storage=new Map(),select={id:"languageSelect",value:"pt"},status={textContent:""};
  const documentElement={lang:"pt-BR",querySelectorAll:()=>[],matches:()=>false};
  const document={documentElement,createTreeWalker:()=>({nextNode:()=>null}),getElementById:id=>id==="languageSelect"?select:id==="languageStatus"?status:null,addEventListener:(type,fn)=>{listeners[type]=fn}};
  class FakeObserver{observe(){} disconnect(){}}
  const context={document,window:{},localStorage:{getItem:key=>storage.get(key)||null,setItem:(key,value)=>storage.set(key,value)},MutationObserver:FakeObserver,Node:{TEXT_NODE:3,ELEMENT_NODE:1,DOCUMENT_NODE:9},NodeFilter:{SHOW_TEXT:4}};
  vm.runInNewContext(read("js/i18n.js"),context);
  select.value="en";listeners.change({target:select});assert.equal(documentElement.lang,"en");assert.equal(storage.get("gag-language-v16"),"en");assert.match(status.textContent,/English/);
  select.value="es";listeners.change({target:select});assert.equal(documentElement.lang,"es");assert.equal(storage.get("gag-language-v16"),"es");assert.match(status.textContent,/Español/);
});
check("Transferência de host escolhe participante conectado, sinaliza a sala e permite promoção",()=>{assert.match(core,/window\.GAG_TRANSFER_HOST=function/);assert.match(core,/t:"hostTransfer",successor,code,session/);assert.match(core,/function handleHostTransfer\(message\)/);assert.match(core,/GAG_PROMOTE_AFTER_HOST_LOST/);assert.match(core,/peer=createPeer\("gag-"\+code\)/);assert.match(systems,/GAG_TRANSFER_HOST\?\.\(\)/);assert.match(systems,/role!=="client"\|\|reconnectTimer/);assert.match(systems,/Aguardando a transferência automática da sala/);});
check("Configuração avançada TURN removida da interface do jogador",()=>{assert.match(core,/getRuntimeIceServers/);assert.match(core,/GAG_CONFIG\?\.TURN_SERVERS/);assert.doesNotMatch(html,/network-settings|turnUrl|turnUsername|turnCredential|saveTurnConfig|clearTurnConfig/);assert.doesNotMatch(core,/localStorage\.setItem\("gag-turn-config-v15"/);});


check("Sons de fundo usam apenas a música original inicial",()=>{assert.match(read("js/audio.js"),/assets\/audio\/relaxed-scene\.mp3/);assert.doesNotMatch(read("js/audio.js"),/original-(dawn|garden|night|rain)/);for(const name of ["original-dawn.wav","original-garden.wav","original-night.wav","original-rain.wav"])assert.ok(!fs.existsSync(path.join(root,"assets/audio",name)),`${name} should be removed`);});
check("Texto claro preto, tamanho moderado e interface sem cartões amarelos",()=>{const css=read("styles-v16.4.css");assert.match(css,/body:not\(\.dark-mode\) :where\(\*\)[\s\S]*?color: #111 !important/);assert.match(css,/--quantity-bg: #eef2ee/);assert.match(css,/background: #eef2ee !important/);assert.match(css,/#tab-shop \.buy-quantity \{[\s\S]*?min-height: 40px/);});
check("Encomendas, enciclopédia e biomas usam cartões legíveis e valores contrastantes",()=>{assert.match(core,/order-card/);assert.match(core,/encyclopedia-rarity/);assert.match(systems,/biome-card/);const css=read("styles-v16.4.css");for(const selector of [".order-reward b", ".order-product-count", ".encyclopedia-rarity > summary", ".encyclopedia-crop-meta b", ".biome-status", ".biome-action"])assert.ok(css.includes(selector),`missing ${selector}`);assert.match(css,/\.order-card > \.order-card-header[\s\S]*?background: transparent !important/);});

if(!process.exitCode)console.log(`\n${passed} verificações estáticas/estruturais passaram.`);
