// ===== Grow a Garden 2D v13.2 — economia e progressão =====
// Os dados abaixo são adicionados ao save existente; nenhum progresso antigo é descartado.
(() => {
  const EXTRA_DEFAULTS = {
    pets: [], petEgg: null, equippedPet: null, equippedPets: [], hybridCatalog:[], fusionUsed:[], fusionDiscoveries:0, petLastActions:{}, eggRecords:{}, eventDiscoveries:[], petDiscoveries:[], fertilizers:{growth:0,mutation:0,harvest:0,irrigation:0},
    skills: {alchemist:0, tycoon:0, botanist:0}, skillPoints: 0,
    unlockedBiomes: ["garden"], activeBiome: "garden",
    structures: [], structureItems: {irrigator:0, scarecrow:0, flower:0, fountain:0},
    jobs: [], missions: [], missionDay: "", weeklyMissions: [], missionWeek: "",
    achievements: {}, titles: [], activeTitle: "",
    lastDailySpin: "", roomSeconds: 0, roomRewardsClaimed: 0,
    visitRequests: [], upgrades:{harvest:0,mutation:0,orders:0,experience:0,irrigation:0,market:0,growth:0,seedSaver:0,packLuck:0,seedBonus:0,fertilizerSaver:0,weatherBoost:0}, rebirthShards:0
  };
  for (const [k,v] of Object.entries(EXTRA_DEFAULTS)) {
    if (S[k] === undefined || S[k] === null) S[k] = v === null ? null : (Array.isArray(v) ? [...v] : (typeof v === "object" ? {...v} : v));
  }
  S.skills = Object.assign({alchemist:0,tycoon:0,botanist:0,harvester:0,gardener:0,merchant:0,meteorologist:0,petmaster:0,explorer:0,botanistPlus:0,logistics:0,rainDancer:0}, S.skills || {});
  S.structureItems = Object.assign({irrigator:0,scarecrow:0,flower:0,fountain:0}, S.structureItems || {});
  S.unlockedBiomes = Array.isArray(S.unlockedBiomes) ? S.unlockedBiomes : ["garden"];
  if (!S.unlockedBiomes.includes("garden")) S.unlockedBiomes.unshift("garden");
  S.pets = Array.isArray(S.pets) ? S.pets : [];
  S.structures = Array.isArray(S.structures) ? S.structures : [];
  S.jobs = Array.isArray(S.jobs) ? S.jobs : [];
  S.missions = Array.isArray(S.missions) ? S.missions : [];
  S.achievements = S.achievements || {};
  S.titles = Array.isArray(S.titles) ? S.titles : [];
  S.fertilizer = Math.max(0, Number(S.fertilizer)||0);
  S.fertilizers = Object.assign({growth:0,mutation:0,harvest:0,irrigation:0}, S.fertilizers||{});
  S.fertilizers.growth = Math.max(0,Number(S.fertilizers.growth)||0) + (S.fertilizer||0);
  S.fertilizer = 0;
  S.upgrades = Object.assign({harvest:0,mutation:0,orders:0,experience:0,irrigation:0,market:0,growth:0,seedSaver:0,packLuck:0,seedBonus:0,fertilizerSaver:0,weatherBoost:0},S.upgrades||{});
  S.rebirthShards = Math.max(0,Number(S.rebirthShards)||0);

  const PETS = [
    {id:"bee",name:"Abelha",emoji:"🐝",rarity:"Comum",weight:45,ability:"Acelera o crescimento em 5% por nível."},
    {id:"dog",name:"Cachorro",emoji:"🐶",rarity:"Comum",weight:30,ability:"Encontra moedas periodicamente."},
    {id:"frog",name:"Sapo",emoji:"🐸",rarity:"Raro",weight:18,ability:"Aumenta a chance de mutação durante a chuva."},
    {id:"owl",name:"Coruja",emoji:"🦉",rarity:"Épico",weight:7,ability:"Concede 20% mais experiência."},
    {id:"cat",name:"Gato",emoji:"🐱",rarity:"Comum",weight:28,ability:"Encontra sementes extras ocasionalmente."},
    {id:"rabbit",name:"Coelho",emoji:"🐰",rarity:"Comum",weight:25,ability:"Aumenta a chance de colheita dupla."},
    {id:"fox",name:"Raposa",emoji:"🦊",rarity:"Raro",weight:16,ability:"Aumenta o valor de venda em 3% por nível."},
    {id:"turtle",name:"Tartaruga",emoji:"🐢",rarity:"Raro",weight:14,ability:"Reduz efeitos negativos do clima."},
    {id:"parrot",name:"Papagaio",emoji:"🦜",rarity:"Épico",weight:9,ability:"Aumenta recompensas de encomendas."},
    {id:"unicorn",name:"Unicórnio",emoji:"🦄",rarity:"Lendário",weight:3,ability:"Aumenta chance de mutações raras."},
    {id:"dragonpet",name:"Dragãozinho",emoji:"🐉",rarity:"Mítico",weight:1,ability:"Acelera crescimento e melhora mutações."},
    {id:"penguin",name:"Pinguim",emoji:"🐧",rarity:"Raro",weight:12,ability:"Melhora mutações congeladas."},
    {id:"hamster",name:"Hamster",emoji:"🐹",rarity:"Comum",weight:22,ability:"Gera pequenas moedas periodicamente."}
  ];
  const SKILLS = {
    alchemist:{name:"Alquimista",emoji:"🧪",desc:"Adiciona 0,1 ponto percentual a cada tipo de mutação especial por nível."},
    tycoon:{name:"Magnata",emoji:"💰",desc:"Aumenta o valor de venda em 5% por nível."},
    botanist:{name:"Botânico",emoji:"🌿",desc:"Acelera o crescimento em 4% por nível."},
    harvester:{name:"Colhedor",emoji:"🧺",desc:"Aumenta em 1% o valor das frutas por nível."},
    gardener:{name:"Jardineiro",emoji:"🪴",desc:"Aumenta em 2% a chance de colheita dupla."},
    merchant:{name:"Comerciante",emoji:"🏪",desc:"Melhora em 4% as recompensas de encomendas."},
    meteorologist:{name:"Meteorologista",emoji:"🌦️",desc:"Aumenta em 0,5% os efeitos de crescimento dos climas por nível."},
    petmaster:{name:"Mestre dos Pets",emoji:"🐾",desc:"Aumenta em 5% a eficiência geral das habilidades dos pets por nível."},
    explorer:{name:"Explorador",emoji:"🧭",desc:"Ganha 3% de chance por nível de encontrar uma semente liberada quando começa uma fruta em alta ou evento (máximo 30%)."},
    botanistPlus:{name:"Geneticista",emoji:"🧬",desc:"Aumenta em 0,2 ponto percentual por nível a chance de cada mutação especial."},
    logistics:{name:"Logística",emoji:"📦",desc:"Aumenta em 2% as recompensas de encomendas por nível."},
    rainDancer:{name:"Dançarino da Chuva",emoji:"💧",desc:"Melhora em 4% o crescimento durante chuva por nível."}
  };
  const BIOMES = {
    garden:{name:"Horta Principal",emoji:"🌻",level:1,cost:0,desc:"Sua fazenda original, clima equilibrado e crescimento padrão."},
    greenhouse:{name:"Estufa",emoji:"🏡",level:15,cost:20000,desc:"Ambiente protegido: chuva não acelera as plantas, mas reduz os efeitos ruins do clima."},
    moon:{name:"Horta Lunar",emoji:"🌙",level:25,cost:100000,desc:"Solo cósmico e frutas lunares exclusivas."},
    desert:{name:"Deserto Dourado",emoji:"🏜️",level:28,cost:160000,desc:"Areia quente, plantas resistentes e +5% no valor das vendas."},
    ocean:{name:"Costa Oceânica",emoji:"🌊",level:32,cost:300000,desc:"Um jardim submerso com frutos marinhos e crescimento favorecido pela chuva."},
    volcano:{name:"Vale Vulcânico",emoji:"🌋",level:38,cost:650000,desc:"Terreno vulcânico, colheitas valiosas e mutações de fogo."},
    enchanted:{name:"Floresta Encantada",emoji:"🧚",level:40,cost:900000,desc:"Cogumelos mágicos, flores raras e maior chance de mutações especiais."},
    winter:{name:"Vale Invernal",emoji:"❄️",level:45,cost:1500000,desc:"Neve permanente, frutos gelados e mutações congeladas mais frequentes."},
    savanna:{name:"Savana Dourada",emoji:"🦒",level:36,cost:520000,desc:"Planícies ensolaradas, frutos selvagens e +3% de chance de colheita extra."},
    crystal:{name:"Caverna de Cristal",emoji:"💎",level:43,cost:1800000,desc:"Cavernas brilhantes com frutos cristalinos e mais mutações douradas."},
    candy:{name:"Reino dos Doces",emoji:"🍭",level:47,cost:3200000,desc:"Um bioma açucarado com frutas raras e +10% no valor das vendas."},
    sky:{name:"Ilhas Celestes",emoji:"☁️",level:49,cost:5000000,desc:"Ilhas flutuantes, frutos de nuvem e +8% de experiência."},
    jungle:{name:"Selva Ancestral",emoji:"🌴",level:49,cost:6500000,desc:"Uma floresta antiga com plantas resistentes e mais sementes de volta na colheita."},
    marsh:{name:"Pântano Fantasma",emoji:"🪷",level:50,cost:8500000,desc:"Um pântano misterioso com cogumelos sombrios e mais mutações douradas."}
  };
  function applyBiomeTheme(id=S.activeBiome){const ids=Object.keys(BIOMES);document.body.classList.remove(...ids.map(k=>"biome-"+k));document.body.classList.add("biome-"+(ids.includes(id)?id:"garden"));}
  const FERTILIZERS = {
    growth:{name:"Fertilizante de Crescimento",emoji:"⚡",cost:750,desc:"Remove imediatamente 50% do tempo restante da planta."},
    mutation:{name:"Fertilizante de Mutação",emoji:"🌈",cost:2200,desc:"Aplica uma tentativa extra de mutação especial à planta."},
    harvest:{name:"Fertilizante de Colheita",emoji:"🧺",cost:2800,desc:"Concede 35% de chance de colher uma fruta extra desta planta."},
    irrigation:{name:"Fertilizante de Irrigação",emoji:"💧",cost:1800,desc:"Aumenta em 25% a velocidade de crescimento desta planta até a colheita."}
  };
  const STRUCTURES = {
    irrigator:{name:"Irrigador",emoji:"💧",cost:1200,desc:"Acelera as plantas em até duas casas de distância. Pode ser colocado em cima de uma planta."},
    scarecrow:{name:"Espantalho",emoji:"🪶",cost:1800,desc:"Reduz a frequência de eventos de pragas."},
    flower:{name:"Vaso de flores",emoji:"🌷",cost:500,desc:"Decoração para personalizar a fazenda."},
    fountain:{name:"Fonte",emoji:"⛲",cost:2500,desc:"Decoração para personalizar a fazenda."}
  };
  Object.assign(STRUCTURES, {
    fence:{name:"Cerca de madeira",emoji:"🪵",cost:700,desc:"Decoração para marcar os limites da horta."},
    goldenFence:{name:"Cerca dourada",emoji:"🌟",cost:4500,desc:"Uma cerca brilhante para fazendas especiais."},
    stonePath:{name:"Caminho de pedra",emoji:"🪨",cost:900,desc:"Caminho decorativo para sua fazenda."},
    tree:{name:"Árvore decorativa",emoji:"🌳",cost:1100,desc:"Deixa a fazenda mais arborizada."},
    house:{name:"Casinha",emoji:"🏡",cost:6500,desc:"Uma pequena casa decorativa."},
    barn:{name:"Celeiro",emoji:"🏚️",cost:9000,desc:"Um celeiro para completar o visual rural."},
    windmill:{name:"Moinho",emoji:"🌬️",cost:12000,desc:"Um moinho decorativo de fazenda."},
    statue:{name:"Estátua",emoji:"🗿",cost:3500,desc:"Uma estátua para destacar sua horta."},
    lamp:{name:"Lampião",emoji:"🏮",cost:800,desc:"Iluminação decorativa para a fazenda."}
  });
  for(const k of Object.keys(STRUCTURES))if(k!=="irrigator")delete STRUCTURES[k];
  S.structures=Array.isArray(S.structures)?S.structures.filter(x=>x.type==="irrigator"):[];
  S.structureItems={irrigator:Number(S.structureItems?.irrigator)||0};
  S.weeklyMissions = Array.isArray(S.weeklyMissions) ? S.weeklyMissions : [];
  S.visitRequests = Array.isArray(S.visitRequests) ? S.visitRequests : [];
  S.stats=Object.assign({fruitBought:0,fruitSpend:0,fusions:0,giantHarvests:0,eggsHatched:0,eventsSeen:0},S.stats||{});
  S.equippedPets=Array.isArray(S.equippedPets)?S.equippedPets:(S.equippedPet?[S.equippedPet]:[]);
  S.hybridCatalog=Array.isArray(S.hybridCatalog)?S.hybridCatalog:[];S.fusionUsed=Array.isArray(S.fusionUsed)?S.fusionUsed:[];S.fusionPairs=Array.isArray(S.fusionPairs)?S.fusionPairs:[];
  S.petLastActions=S.petLastActions||{};S.fusionDiscoveries=Number(S.fusionDiscoveries)||0;S.fusionRewards=Array.isArray(S.fusionRewards)?S.fusionRewards:[];
  S.hybridCatalog.forEach(h=>{if(h&&h.id&&!CROPS[h.id])CROPS[h.id]={id:h.id,e:h.e,n:h.n,seed:0,sell:h.sell||0,grow:h.grow||180000,lv:h.lv||1,r:h.r||"uncommon",rebirthRequired:Number(h.rebirthRequired)||0,hybrid:true,parts:h.parts||[]};});


  const GOODS = {
    sauce:{id:"sauce",e:"🥫",n:"Molho de tomate",sell:250},
    jam:{id:"jam",e:"🍯",n:"Geleia de morango",sell:500},
    chocolate:{id:"chocolate",e:"🍫",n:"Chocolate",sell:22000},
    coffeeDrink:{id:"coffeeDrink",e:"☕",n:"Café processado",sell:24000}
  };
  const RECIPES = {
    sauce:{name:"Molho de tomate",emoji:"🥫",inputs:{tomato:5},time:30000,output:"sauce",level:3},
    jam:{name:"Geleia de morango",emoji:"🍯",inputs:{berry:5},time:45000,output:"jam",level:5},
    chocolate:{name:"Chocolate",emoji:"🍫",inputs:{cacao:3},time:90000,output:"chocolate",level:22},
    coffeeDrink:{name:"Café processado",emoji:"☕",inputs:{coffee:5},time:60000,output:"coffeeDrink",level:20}
  };
  const ACHIEVEMENTS = [
    {id:"firstHarvest",name:"Primeira colheita",desc:"Colha sua primeira planta.",title:"Aprendiz da Horta",coins:100,ok:()=>S.stats.harvested>=1},
    {id:"harvest100",name:"Mãos verdes",desc:"Colha 100 plantas.",title:"Mestre Botânico",coins:1000,ok:()=>S.stats.harvested>=100},
    {id:"goldHunter",name:"Caçador de ouro",desc:"Descubra uma planta dourada.",title:"Caçador de Ouro",coins:500,ok:()=>Object.keys(S.disc).some(k=>k.endsWith("|gold"))},
    {id:"millionaire",name:"Milionário",desc:"Tenha 100.000 moedas ao mesmo tempo.",title:"Milionário",coins:2500,ok:()=>S.coins>=100000},
    {id:"petOwner",name:"Melhor amigo",desc:"Choque seu primeiro pet.",title:"Amigo dos Animais",coins:500,ok:()=>S.pets.length>=1},
    {id:"orderPro",name:"Cliente satisfeito",desc:"Complete 10 encomendas.",title:"Fornecedor Oficial",coins:1500,ok:()=>S.stats.orders>=10},
    {id:"moonExplorer",name:"Além da Terra",desc:"Desbloqueie a Horta Lunar.",title:"Explorador Lunar",coins:3000,ok:()=>S.unlockedBiomes.includes("moon")}
  ];
  let placingStructure = null;
  let fertilizerMode = false;
  let lastDogCoin = Date.now() + 60000;
  let communityBank = 0;

  function dayKey(){ const d=new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`; }
  function activePet(){ return S.pets.find(p=>p.id===S.equippedPet) || null; }
  function petLevel(id){ const p=activePet(); return p&&p.kind===id ? Math.max(1,p.level||1) : 0; }
  function hasStructure(type,index){ return S.structures.some(o=>o.type===type && (index===undefined || (o.y*F.w+o.x)===index)); }
  function structureNear(type,index,radius=1){
    const x=index%F.w,y=Math.floor(index/F.w);
    return S.structures.some(o=>o.type===type && Math.abs(o.x-x)+Math.abs(o.y-y)<=radius);
  }
  function progressMission(type,amount=1){
    let changed=false;
    for(const m of S.missions){ if(m.type===type&&!m.claimed){ m.progress=Math.min(m.target,(m.progress||0)+amount); changed=true; } }
    if(changed && tab==="missions") renderMissions();
  }
  function ensureMissions(){
    const today=dayKey();
    if(S.missionDay===today && S.missions.length) return;
    S.missionDay=today;
    S.missions=[
      {id:"dailyHarvest",type:"harvest",name:"Colheita do dia",desc:"Colha 25 plantas.",target:25,progress:0,reward:500,xp:40,claimed:false},
      {id:"dailySell",type:"sell",name:"Feira movimentada",desc:"Venda 20 produtos.",target:20,progress:0,reward:700,xp:55,claimed:false},
      {id:"dailyOrder",type:"order",name:"Cliente fiel",desc:"Complete 2 encomendas.",target:2,progress:0,reward:900,xp:70,claimed:false},
      {id:"dailyPlant",type:"plant",name:"Novas sementes",desc:"Plante 15 sementes.",target:15,progress:0,reward:400,xp:35,claimed:false}
    ];
  }
  ensureMissions();
  function weekKey(){
    const d=new Date();
    const monday=new Date(d.getFullYear(),d.getMonth(),d.getDate());
    monday.setDate(monday.getDate()-((monday.getDay()+6)%7));
    return `${monday.getFullYear()}-${String(monday.getMonth()+1).padStart(2,"0")}-${String(monday.getDate()).padStart(2,"0")}`;
  }
  function ensureWeeklyMissions(){
    const key=weekKey();
    if(S.missionWeek===key && S.weeklyMissions.length) return;
    S.missionWeek=key;
    S.weeklyMissions=[
      {id:"weeklyHarvest",type:"harvest",name:"Grande colheita",desc:"Colha 250 plantas nesta semana.",target:250,progress:0,reward:5000,xp:350,claimed:false},
      {id:"weeklySell",type:"sell",name:"Feira da semana",desc:"Venda 100 produtos.",target:100,progress:0,reward:6500,xp:400,claimed:false},
      {id:"weeklyOrders",type:"order",name:"Fornecedor de confiança",desc:"Complete 8 encomendas.",target:8,progress:0,reward:7000,xp:450,claimed:false},
      {id:"weeklyMutations",type:"mutation",name:"Colecionador de mutações",desc:"Descubra 10 plantas com mutações.",target:10,progress:0,reward:8500,xp:500,claimed:false},
      {id:"weeklyCraft",type:"craft",name:"Produção artesanal",desc:"Conclua 5 produções na oficina.",target:5,progress:0,reward:6000,xp:400,claimed:false},
      {id:"weeklyEvents",type:"event",name:"Caçador de eventos",desc:"Participe de 4 eventos aleatórios.",target:4,progress:0,reward:4500,xp:300,claimed:false},
      {id:"weeklyVisits",type:"visit",name:"Conheça a comunidade",desc:"Visite 2 fazendas de amigos.",target:2,progress:0,reward:3500,xp:250,claimed:false}
    ];
  }
  ensureWeeklyMissions();
  setInterval(()=>{
    if(role==="client")return;
    const beforeDay=S.missionDay,beforeWeek=S.missionWeek;
    ensureMissions();ensureWeeklyMissions();
    if(beforeDay!==S.missionDay||beforeWeek!==S.missionWeek){updateUI();save();}
  },60000);
  const progressMissionDailyBase=progressMission;
  progressMission=function(type,amount=1){
    progressMissionDailyBase(type,amount);
    let changed=false;
    for(const m of S.weeklyMissions){
      if(m.type===type&&!m.claimed){m.progress=Math.min(m.target,(m.progress||0)+amount);changed=true;}
    }
    if(changed&&tab==="missions") renderMissions();
  };

  // A experiência do pet Coruja e os pontos de habilidade são integrados ao XP atual.
  const addXpBase = addXp;
  addXp = function(n){
    const before=S.level, owl=petLevel("owl")>0;
    // Core addXp já aplica o bônus permanente correto de +5% por rebirth.
    addXpBase(Math.max(0,Math.round(n*(owl?1.2:1)*(1+(S.activeBiome==="sky"?.08:0)))));
    const gained=S.level-before;
    if(gained>0){ const points=gained*3; S.skillPoints=(S.skillPoints||0)+points; toast(`🌟 Você recebeu ${points} pontos de habilidade!`); }
    checkAchievements();
  };
  const growMultBase = growMult;
  growMult = function(i){
    let mult=growMultBase(i);
    const bee=petLevel("bee"),bot=(S.skills.botanist||0);
    if(bee) mult*=1+Math.min(.25,bee*.05);
    if(bot) mult*=1+bot*.04;
    if(structureNear("irrigator",i,2+Math.floor((S.upgrades?.irrigation||0)/5))) mult*=1.15+(S.upgrades?.irrigation||0)*0.025;
    mult*=1+(S.upgrades?.growth||0)*0.035;if(wk!=="sun")mult*=1+(S.upgrades?.weatherBoost||0)*0.02;
    if(S.activeBiome==="ocean"&&wk==="rain")mult*=1.2;
    const weatherGrowthBoost={storm:1.10,snow:1.12,fog:1.08,rainbow:1.25,meteor:1.15,summer:1.30,winterfest:1.15,halloween:1.12,christmas:1.20};
    mult*=weatherGrowthBoost[wk]||1;if(wk!=="sun")mult*=1+(S.skills?.meteorologist||0)*.005;if(wk==="rain")mult*=1+(S.skills?.rainDancer||0)*.04;
    const mutationGrowthBoost={gold:1.03,rainbow:1.08,frozen:1.04,electric:1.10,giant:1.02};
    mult*=mutationGrowthBoost[F.t[i]?.mut]||1;
    if(S.activeBiome==="volcano")mult*=1.05;
    if(S.activeBiome==="candy")mult*=.97;
    const owner=F.t[i]&&F.t[i].owner;
    if(S.activeBiome==="greenhouse" && wk==="rain") mult/=2; // estufa não recebe o bônus climático normal
    mult *= Math.max(1, Number(F.t[i]?.fertGrowth) || 1);
    // O bônus de rebirth de crescimento já é aplicado em growMultBase (+2% por renascimento).
    return Math.max(.25,Math.min(GROW_CAP,mult));
  };
  rollMut = function(i){
    const frog=petLevel("frog"), alchemy=(S.skills.alchemist||0), genetics=(S.skills.botanistPlus||0), mutation=S.upgrades?.mutation||0;
    const p={gold:.025,rainbow:.0025,frozen:.008,giant:.012,electric:.008};
    if(wk==="snow"&&S.activeBiome!=="greenhouse")p.frozen+=.035;
    if(wk==="storm"&&S.activeBiome!=="greenhouse")p.electric+=.035;
    if(wk==="rainbow")p.rainbow+=.035;
    if(wk==="christmas"||wk==="winterfest")p.frozen+=.025;
    if(wk==="summer")p.gold+=.022;
    if(wk==="fog")p.gold+=.016;
    if(wk==="meteor"){p.electric+=.016;p.gold+=.006;}
    if(wk==="halloween"){p.gold+=.02;p.electric+=.02;p.rainbow+=.01;}
    if(S.activeBiome==="enchanted")p.rainbow+=.006;
    if(S.activeBiome==="winter")p.frozen+=.025;
    if(S.activeBiome==="volcano")p.electric+=.02;
    if(S.activeBiome==="crystal")p.gold+=.025;
    if(S.activeBiome==="marsh")p.gold+=.015;
    for(const key of Object.keys(p))p[key]+=alchemy*.001+genetics*.002;
    p.gold+=mutation*.0005;
    p.rainbow+=mutation*.0015+(S.activeBiome==="sky"?.006:0);
    if(wk==="rain"&&frog)p.gold+=Math.min(.02,frog*.003);
    const expansionFactor=1+expansionBonus();
    for(const key of Object.keys(p))p[key]*=expansionFactor;
    let r=Math.random(),a=0;
    for(const k of ["rainbow","giant","frozen","electric","gold"]){a+=p[k];if(r<a)return k;}
    return "normal";
  };

  function checkAchievements(){
    for(const a of ACHIEVEMENTS){
      if(!S.achievements[a.id] && a.ok()){
        S.achievements[a.id]=true; awardCoins(a.coins);
        if(!S.titles.includes(a.title)) S.titles.push(a.title);
        toast(`🏆 Conquista: ${a.name}! +💰${money(a.coins)} · Título: ${a.title}`);
        beep(1000,.22,"triangle");
      }
    }
  }
  const handleBase = handle;
  handle = function(m){
    if(m.t==="bankState"){ communityBank=m.amount||0; renderMPExtra(); return; }
    if(m.t==="bankReward"){ toast(`🏗️ Projeto comunitário concluído! A recompensa entrou na carteira da equipe.`); updateUI(); return; }
    handleBase(m);
    if(m.t==="got"){
      progressMission("harvest",1);
      if(m.mut!=="normal") progressMission("mutation",1);
      const pet=activePet(); if(pet){ pet.xp=(pet.xp||0)+5; if(pet.xp>=100){ pet.xp-=100; pet.level=Math.min(5,(pet.level||1)+1); toast(`${PETS.find(p=>p.id===pet.kind)?.emoji||"🐾"} ${pet.name} subiu para o nível ${pet.level}!`); } }
      checkAchievements();
    }
  };
  const sellKeysBase = sellKeys;
  sellKeys = function(keys){
    const before=S.stats.sold; sellKeysBase(keys);
    const sold=S.stats.sold-before; if(sold>0){ progressMission("sell",sold); checkAchievements(); }
  };
  const deliverBase = deliver;
  deliver = function(id){ const before=S.stats.orders; deliverBase(id); if(S.stats.orders>before){ progressMission("order",1); checkAchievements(); } };
  const buySeedBase = buySeed;
  buySeed = function(c,n){
    const crop=CROPS[c];
    if(crop&&crop.biome&&(!S.unlockedBiomes.includes(crop.biome)||S.activeBiome!==crop.biome)){ toast(`Essa semente só pode ser comprada no bioma ${BIOMES[crop.biome]?.name||crop.biome} desbloqueado e selecionado.`); return false; }
    return buySeedBase(c,n);
  };
  function applyFertilizerToTile(type,index,from="host"){
    const tile=F.t[index],definition=FERTILIZERS[type];
    if(!definition||!tile||!tile.crop||tile.stage>=3){toast("Escolha uma planta que ainda esteja crescendo.");return false;}
    if((S.fertilizers?.[type]||0)<1){toast(`Você não tem ${definition.name.toLowerCase()}.`);return false;}
    if(type==="mutation"&&tile.mut!=="normal"){toast("Use o fertilizante de mutação em uma planta que ainda não tenha mutação.");return false;}
    const saver=Math.min(.3,(S.upgrades?.fertilizerSaver||0)*.03);
    if(Math.random()>=saver)S.fertilizers[type]--;else toast("🧪 Composto econômico preservou o fertilizante!");
    if(type==="growth"){
      tile.prog=Math.min(tile.grow,tile.prog+(tile.grow-tile.prog)*.5);
      if(tile.prog>=tile.grow){tile.stage=3;tile.rdy=Date.now();}else tile.stage=tile.prog>=tile.grow/2?2:1;
    }else if(type==="mutation"){
      if(tile.mut==="normal"){
        const candidate=rollMut(index);
        if(candidate!=="normal")tile.mut=candidate;
        else if(Math.random()<.22){tile.mut=wpick([["gold",35],["rainbow",10],["frozen",20],["electric",20],["giant",15]]);}
      }else{toast("A planta já possui uma mutação; o fertilizante foi aplicado sem substituir sua mutação.");}
    }else if(type==="harvest"){
      tile.fertExtraChance=Math.max(Number(tile.fertExtraChance)||0,.35);
    }else if(type==="irrigation"){
      tile.fertGrowth=Math.max(Number(tile.fertGrowth)||1,1.25);
    }
    fertilizerMode=false;
    if(typeof progressMission==="function")progressMission("fertilize",1);
    renderFarm();broadcastFarm();updateHud();updateUI();save();
    toast(`${definition.emoji} ${definition.name} aplicado: ${definition.desc}`);
    return true;
  }
  const clickTileBase = clickTile;
  clickTile = function(i){
    if(fertilizerMode){
      const type=String(fertilizerMode);fertilizerMode=false;
      if(role==="client")return sendRoomCommand("fertilize",{index:i,type});
      applyFertilizerToTile(type,i,"host");return;
    }
    if(placingStructure){
      if(role==="client"){ toast("Estruturas só podem ser colocadas na fazenda do host."); placingStructure=null; return; }
      if(F.t[i]&&F.t[i].crop&&placingStructure!=="irrigator"){ toast("Somente o irrigador pode ficar sobre uma planta."); return; }
      if(S.structures.some(o=>o.x===i%F.w&&o.y===Math.floor(i/F.w))){ toast("Já existe uma estrutura nesse local."); return; }
      S.structures.push({type:placingStructure,x:i%F.w,y:Math.floor(i/F.w)});
      S.structureItems[placingStructure]=Math.max(0,(S.structureItems[placingStructure]||0)-1);
      toast(`${STRUCTURES[placingStructure].name} colocado!`); placingStructure=null; renderFarm(); updateUI(); save(); return;
    }
    const before=S.stats.planted;
    if(F.t[i]&&F.t[i].crop===null&&sel&&CROPS[sel]?.biome&&S.activeBiome!==CROPS[sel].biome){ toast(`Essa planta só cresce no bioma ${BIOMES[CROPS[sel].biome]?.name||CROPS[sel].biome}.`); return; }
    clickTileBase(i);
    if(S.stats.planted>before){ progressMission("plant",1); }
  };
  const clickTileWithPlacement = clickTile;
  clickTile=function(i){
    const x=i%F.w,y=Math.floor(i/F.w);
    if(placingStructure==="remove"){
      const idx=S.structures.findIndex(o=>o.x===x&&o.y===y);
      if(idx<0){toast("Não há irrigador neste canteiro.");return;}
      const [removed]=S.structures.splice(idx,1);
      S.structureItems[removed.type]=(S.structureItems[removed.type]||0)+1;
      placingStructure=null; toast(`${STRUCTURES[removed.type]?.name||"Equipamento"} voltou ao inventário.`); renderFarm(); updateUI(); save(); return;
    }
    if(!placingStructure&&!F.t[i]?.crop&&hasStructureAt(x,y)){toast("Este espaço já possui um irrigador. Remova-o antes de plantar.");return;}
    return clickTileWithPlacement(i);
  };
  function hasStructureAt(x,y){ return S.structures.some(o=>o.x===x&&o.y===y); }
  const renderTileBase = renderTile;
  renderTile = function(i){
    renderTileBase(i);
    const tile=tiles[i]; if(!tile) return;
    const st=S.structures.find(o=>o.x===i%F.w&&o.y===Math.floor(i/F.w));
    if(st){ const icon=document.createElement("span"); icon.className="structure-mark structure-"+st.type; icon.textContent=STRUCTURES[st.type]?.emoji||"🏡"; tile.appendChild(icon); }
  };
  const updateUIBase = updateUI;
  updateUI = function(){
    const current=tab;
    const extras=["pets","skills","biomes","workshop","missions","rebirth","lab"];
    if(extras.includes(tab)) tab="shop";
    updateUIBase();
    tab=current;
    if(current==="pets") renderPets();
    else if(current==="skills") renderSkills();
    else if(current==="rebirth") renderRebirth();
    else if(current==="biomes") renderBiomes();
    else if(current==="workshop") renderWorkshop();
    else if(current==="missions"){renderMissions();}
    else if(current==="lab") renderFusion();
    if(current==="shop"){$("tab-shop").insertAdjacentHTML("beforeend",`<h3>🔥 Frutas em alta e clima</h3>${$("tab-market").innerHTML}`);}
    if(current==="book"){renderBiomes();$("tab-book").insertAdjacentHTML("beforeend",`<h3>🗺️ Biomas descobertos</h3>${$("tab-biomes").innerHTML}`);}
    if(current==="mp") renderMPExtra();
    const pet=activePet(), buddy=$("petBuddy"); if(buddy){buddy.textContent=pet?(PETS.find(p=>p.id===pet.kind)?.emoji||"🐾"):"";buddy.classList.toggle("hidden",!pet);buddy.title=pet?`${pet.name} · nível ${pet.level||1}`:"";}
  };

  function buyEgg(tier){
    if(S.petEgg){ toast("Você já tem um ovo incubando."); return; }
    const cost=tier==="rare"?2500:500;
    if(S.coins<cost){ toast("Moedas insuficientes!"); return; }
    S.coins-=cost; S.petEgg={tier,hatchAt:Date.now()+(tier==="rare"?60000:30000)};
    toast("🥚 Ovo colocado na incubadora! Volte quando estiver pronto."); beep(500); updateUI(); save();
  }
  function hatchEgg(){
    if(!S.petEgg||Date.now()<S.petEgg.hatchAt) return;
    const pool=PETS.map(p=>[p.id,p.weight*(S.petEgg.tier==="rare"?(p.id==="owl"?4:1):1)]);
    const kind=wpick(pool), def=PETS.find(p=>p.id===kind);
    const pet={id:`pet-${Date.now()}-${Math.floor(Math.random()*9999)}`,kind,name:def.name,level:1,xp:0};
    S.pets.push(pet); S.petEgg=null;
    if(!S.equippedPet) S.equippedPet=pet.id;
    toast(`${def.emoji} Seu ovo chocou: ${def.name}!`); beep(1100,.35,"triangle"); checkAchievements(); updateUI(); save();
  }
  function equipPet(id){
    if(S.equippedPet===id){ S.equippedPet=null; toast("Pet desequipado."); }
    else if(S.pets.some(p=>p.id===id)){ S.equippedPet=id; toast(`${S.pets.find(p=>p.id===id).name} equipado!`); }
    updateUI(); save();
  }
  function renderPets(){
    const egg=S.petEgg?`<div class="item"><span>🥚 Ovo ${S.petEgg.tier==="rare"?"raro":"comum"}<br><small>${Math.max(0,Math.ceil((S.petEgg.hatchAt-Date.now())/1000))}s para chocar</small></span><b>Incubando</b></div>`:"";
    const list=S.pets.map(p=>{ const d=PETS.find(x=>x.id===p.kind); return `<div class="item"><span>${d.emoji} <b>${esc(p.name)}</b> · Nv ${p.level||1}<br><small>${d.ability} · XP ${p.xp||0}/100</small></span><button class="small" data-a="petEquip" data-id="${p.id}">${S.equippedPet===p.id?"Desequipar":"Equipar"}</button></div>`; }).join("");
    $("tab-pets").innerHTML=`<h3>🐾 Pets ajudantes</h3><p class="hint">Equipe um pet por vez. Pets ganham experiência quando você colhe.</p><div class="item"><span>🥚 Ovo comum<br><small>Abelha, cachorro, sapo ou coruja.</small></span><button class="small" data-a="egg" data-tier="common" ${S.petEgg||S.coins<500?"disabled":""}>Comprar · 💰500</button></div><div class="item"><span>🥚 Ovo raro<br><small>Maior chance de encontrar uma coruja.</small></span><button class="small" data-a="egg" data-tier="rare" ${S.petEgg||S.coins<2500?"disabled":""}>Comprar · 💰2.500</button></div>${egg}<h3>Seus pets (${S.pets.length})</h3>${list||"<p>Você ainda não tem pets.</p>"}`;
  }
  function upgradeSkill(k){
    if(!SKILLS[k]||S.skillPoints<1||S.skills[k]>=10){ toast("Pontos insuficientes ou habilidade no máximo."); return; }
    S.skills[k]++; S.skillPoints--; toast(`${SKILLS[k].name} melhorado para o nível ${S.skills[k]}!`); beep(700); updateUI(); save();
  }
  function resetSkills(){
    const spent=Object.values(S.skills).reduce((a,b)=>a+b,0), cost=spent*1000;
    if(!spent){ toast("Você ainda não gastou pontos."); return; }
    if(S.coins<cost){ toast(`Redefinir custa 💰${money(cost)}.`); return; }
    if(!confirm(`Redefinir habilidades por 💰${money(cost)}?`)) return;
    S.coins-=cost; S.skillPoints+=spent; S.skills=Object.fromEntries(Object.keys(SKILLS).map(k=>[k,0])); updateUI(); save();
  }
  function renderSkills(){
    $("tab-skills").innerHTML=`<h3>🌳 Árvore de habilidades</h3><p>⭐ Pontos disponíveis: <b>${S.skillPoints}</b></p>`+Object.entries(SKILLS).map(([k,v])=>`<div class="item"><span>${v.emoji} <b>${v.name}</b> · Nv ${S.skills[k]}/10<br><small>${v.desc}</small></span><button class="small" data-a="skill" data-k="${k}" ${S.skillPoints<1||S.skills[k]>=10?"disabled":""}>Melhorar</button></div>`).join("")+`<p class="hint">Cada nível do jogador concede 3 pontos, permitindo completar toda a árvore. A redefinição custa 1.000 moedas por ponto já gasto.</p><button class="small danger" data-a="resetSkills">Redefinir habilidades</button>`;
  }
  function rebirthChecks(){
    const count=Math.max(0,Number(S.rebirths)||0);
    const stages=[
      {level:16,size:2,coins:12000,orders:2,biomes:2,skills:1,skillLv:2},
      {level:28,size:3,coins:150000,orders:8,biomes:3,skills:2,skillLv:3},
      {level:38,size:4,coins:600000,orders:18,biomes:5,skills:4,skillLv:5},
      {level:45,size:5,coins:2500000,orders:35,biomes:7,skills:7,skillLv:7},
      {level:56,size:7,coins:10000000,orders:60,biomes:10,skills:10,skillLv:10}
    ];
    const g=count<5?stages[count]:(()=>{const extra=count-5;return {level:56,size:7,coins:Math.round(15000000*Math.pow(1.55,extra)),orders:Math.round(80*Math.pow(1.25,extra)),biomes:10,skills:10,skillLv:10};})();
    const unlocked=(S.unlockedBiomes||[]).length;
    const skillCount=Object.keys(SKILLS).filter(k=>(S.skills[k]||0)>=g.skillLv).length;
    const currentDim=DIMS[Math.min(S.size,DIMS.length-1)];
    const targetDim=DIMS[g.size];
    return [
      {id:"level",label:`Alcançar nível ${g.level}`,ok:S.level>=g.level,progress:`${S.level}/${g.level}`},
      {id:"size",label:`Expandir até ${targetDim[0]}×${targetDim[1]}`,ok:S.size>=g.size,progress:`${currentDim[0]}×${currentDim[1]} / ${targetDim[0]}×${targetDim[1]}`},
      {id:"coins",label:`Ter ${money(g.coins)} moedas`,ok:S.coins>=g.coins,progress:`${money(S.coins)}/${money(g.coins)}`},
      {id:"orders",label:`Completar ${g.orders} encomendas`,ok:S.stats.orders>=g.orders,progress:`${S.stats.orders}/${g.orders}`},
      {id:"biomes",label:`Desbloquear ${g.biomes} biomas`,ok:unlocked>=g.biomes,progress:`${unlocked}/${g.biomes}`},
      {id:"skills",label:`Melhorar ${g.skills} habilidades até nível ${g.skillLv}`,ok:skillCount>=g.skills,progress:`${skillCount}/${g.skills}`}
    ];
  }
  function renderRebirth(){
    const checks=rebirthChecks(),count=Math.max(0,Number(S.rebirths)||0),ready=checks.every(x=>x.ok),pct=Math.round(checks.filter(x=>x.ok).length/checks.length*100);
    const labels=["Primeiro renascimento: objetivo inicial e alcançável; libera sementes épicas.","Segundo: objetivo intermediário; libera sementes lendárias.","Terceiro: objetivo avançado; libera as cinco sementes míticas mais baratas.","Quarto: objetivo difícil; libera as quinze sementes míticas mais baratas.","Quinto: grande objetivo de temporada; libera todas as sementes míticas."];
    const label=count<5?labels[count]:"Todas as sementes míticas estão liberadas. Os próximos renascimentos liberam raridades Celestial, Divina, Suprema e Secreta, com requisitos progressivamente maiores.";
    $("tab-rebirth").innerHTML=`<h3>♻️ Renascimento #${count+1}</h3><div class="rebirth-hero"><div class="rebirth-emblem">♻️</div><div><b>Próximo rebirth #${count+1}</b><small>${label}</small></div></div><div class="rebirth-progress"><i style="width:${pct}%"></i></div><b>${checks.filter(x=>x.ok).length}/${checks.length} requisitos</b>${checks.map(x=>`<div class="item rebirth-check"><span>${x.ok?"✅":"🔒"} ${x.label}</span><small>${x.progress}</small></div>`).join("")}<h4>✨ Bônus permanentes acumulados</h4><div class="rebirth-boosts"><span>💰 +${count*3}% vendas</span><span>⭐ +${count*5}% XP</span><span>🌱 +${count*2}% crescimento</span></div><p class="hint">O rebirth reinicia a partida como um novo jogo: nível, dinheiro, sementes, frutas, plantas, encomendas, pets, biomas e melhorias são apagados. Apenas rebirths e bônus permanentes permanecem. Não existe limite total de renascimentos.</p>${role!=="client"?`<button class="rebirth-button" data-a="rebirth" ${ready?"":"disabled"}>♻️ Fazer rebirth #${count+1}</button>`:'<p class="hint">Somente o host pode fazer o rebirth da fazenda compartilhada.</p>'}`;
  }
  function performRebirth(){
    if(role==="client"){toast("Somente o host pode fazer o rebirth da fazenda compartilhada.");return;}
    const checks=rebirthChecks(),missing=checks.filter(x=>!x.ok);
    if(missing.length){toast("Ainda faltam requisitos para o rebirth.");return;}
    const nextCount=(Number(S.rebirths)||0)+1;
    if(!confirm(`Fazer o REBIRTH #${nextCount}?\n\nToda a temporada será reiniciada. Você manterá apenas o contador de rebirths e os bônus permanentes (+3% venda, +5% XP e +2% crescimento por renascimento).`))return;
    const keep={name:S.name,color:S.color,sfx:S.sfx,reduce:S.reduce,rebirths:nextCount};
    const fresh=defState();
    for(const [k,v] of Object.entries(EXTRA_DEFAULTS))fresh[k]=JSON.parse(JSON.stringify(v));
    fresh.skills=Object.fromEntries(Object.keys(SKILLS).map(k=>[k,0]));fresh.skillPoints=0;
    fresh.structureItems=Object.fromEntries(Object.keys(STRUCTURES).map(k=>[k,0]));
    Object.assign(fresh,keep,{v:VER,tutorialSeen:!!S.tutorialSeen,tut:1});
    for(const key of Object.keys(S))delete S[key];Object.assign(S,fresh);
    F=newFarm(DIMS[0][0],DIMS[0][1]);ownFarm=F;sel=null;
    wk="sun";wLeft=0;nextW=60000;mk={crop:null,left:0};nextM=120000;
    if(activeVendor){activeVendor=null;eventButton?.classList.add("hidden");}
    communityBank=0;nextVendorAt=Date.now()+VENDOR_INTERVAL;lastDogCoin=Date.now()+60000;
    if(role==="host")broadcast({t:"rebirthReset",rebirths:nextCount});
    for(const id of Object.keys(book))delete book[id];
    for(const id of Object.keys(players)){book[id]={cb:0,hc:0,fz:0};players[id]=Object.assign(players[id],{lv:1,coins:S.coins,hv:0,title:""});}
    book.host=book.host||{cb:0,hc:0,fz:0};
    S.orders=[];while(S.orders.length<3)genOrder();ensureMissions();ensureWeeklyMissions();applyBiomeTheme("garden");
    document.body.classList.remove("frenzy","w-rain","w-storm","w-snow","w-fog","w-rainbow","w-meteor");document.body.classList.add("w-sun");
    buildGrid();renderFarm();updateHud();updateUI();if(role==="host")publishSharedState();else save();
    toast(`♻️ Rebirth #${nextCount} concluído! Seus bônus permanentes aumentaram.`);
  }
  actions.rebirth=performRebirth;
  function unlockBiome(id){
    const b=BIOMES[id]; if(!b)return;
    if(S.unlockedBiomes.includes(id)){ S.activeBiome=id; applyBiomeTheme(id); toast(`${b.name} selecionada!`); updateUI(); save(); return; }
    if(S.level<b.level){ toast(`Requer nível ${b.level}.`); return; }
    if(S.coins<b.cost){ toast("Moedas insuficientes!"); return; }
    S.coins-=b.cost; S.unlockedBiomes.push(id); S.activeBiome=id;
    applyBiomeTheme(id);
    toast(`${b.emoji} ${b.name} desbloqueada!`); checkAchievements(); updateUI(); save();
  }
  function renderBiomes(){
    $("tab-biomes").innerHTML=`<h3>🗺️ Biomas</h3><p class="hint">Cada bioma compartilha o progresso do jogador, mas tem vantagens e sementes próprias.</p>`+Object.entries(BIOMES).map(([id,b])=>{
      const unlocked=S.unlockedBiomes.includes(id), active=S.activeBiome===id;
      return `<div class="item"><span>${b.emoji} <b>${b.name}</b>${active?" · ATIVO":""}<br><small>${b.desc}<br>Nível ${b.level} · ${unlocked?"Desbloqueado":"💰"+money(b.cost)}</small></span><button class="small" data-a="biome" data-id="${id}" ${!unlocked&&(S.level<b.level||S.coins<b.cost)?"disabled":""}>${active?"Selecionado":unlocked?"Visitar":"Desbloquear"}</button></div>`;
    }).join("")+`<h3>🌱 Dica de exploração</h3><p>Cada bioma tem sementes exclusivas. Desbloqueie-o, selecione-o e visite a Loja para comprar suas plantas especiais.</p>`;
  }
  function buyStructure(type){
    const d=STRUCTURES[type]; if(!d)return;
    if(S.coins<d.cost){ toast("Moedas insuficientes!"); return; }
    S.coins-=d.cost; S.structureItems[type]=(S.structureItems[type]||0)+1;
    toast(type==="irrigator"?`${d.name} comprado! Você pode posicioná-lo sobre uma planta ou em um canteiro vazio.`:`${d.name} comprado! Escolha um canteiro vazio para posicionar.`); placingStructure=type; updateUI(); save();
  }
  function placeStructure(type){ if((S.structureItems[type]||0)<1){toast("Você não possui esse item.");return;} placingStructure=type; toast(type==="irrigator"?"Clique em qualquer canteiro, inclusive em cima de uma planta, para colocar o irrigador.":`Clique em um canteiro vazio para colocar ${STRUCTURES[type].name}.`); }
  function hasItems(c,q){ return have(c)>=q; }
  function consumeItems(c,q){
    const keys=Object.keys(S.items).filter(k=>parseKey(k).c===c).sort((a,b)=>unitValue(a)-unitValue(b));
    let left=q;
    for(const k of keys){ const take=Math.min(left,S.items[k]); S.items[k]-=take; left-=take; if(S.items[k]<=0) delete S.items[k]; if(!left) break; }
    return left===0;
  }
  function startRecipe(id){
    const r=RECIPES[id]; if(!r||S.level<r.level){ toast(`Receita requer nível ${r?.level||1}.`); return; }
    if(!Object.entries(r.inputs).every(([c,q])=>hasItems(c,q))){ toast("Você não possui os ingredientes necessários."); return; }
    Object.entries(r.inputs).forEach(([c,q])=>consumeItems(c,q));
    S.jobs.push({id:`job-${Date.now()}-${Math.random()}`,recipe:id,ends:Date.now()+r.time});
    toast(`${r.name} começou a ser produzido!`); beep(500); updateUI(); save();
  }
  function finishJobs(){
    const now=Date.now(), done=S.jobs.filter(j=>j.ends<=now); if(!done.length)return;
    S.jobs=S.jobs.filter(j=>j.ends>now);
    for(const j of done){ const r=RECIPES[j.recipe]; addItem(r.output,"normal",1); progressMission("craft",1); toast(`✅ Produção concluída: ${r.name}!`); }
    updateUI(); save();
  }
  const unitValueBase=unitValue;
  unitValue=function(k){
    const {c,m,x}=parseKey(k); if(GOODS[c]) return Math.round(GOODS[c].sell*MUT[m].x*x*sellMul());
    return unitValueBase(k);
  };
  // A mochila aceita tanto culturas quanto produtos processados.
  renderBag=function(){
    const ks=Object.keys(S.items).sort((a,b)=>unitValue(b)-unitValue(a));
    const crops=(ks.map(k=>{ const {c,m,x}=parseKey(k), cr=CROPS[c]||GOODS[c]; if(!cr)return "";
      return `<div class="item"><span>${cropIcon(cr,26)}${MUT[m].i} ${esc(cr.n)}${m!=="normal"?" "+MUT[m].n:""} x${S.items[k]}<br><small>${itemFactorLabel(x)} · 💰${money(unitValue(k))} cada</small></span><button class="small" data-a="sell" data-k="${k}">Vender</button></div>`; }).join("")||"<p>Vazia.</p>");
    const seeds=Object.keys(S.seeds).filter(c=>S.seeds[c]>0&&CROPS[c]).sort((a,b)=>CROPS[a].seed-CROPS[b].seed).map(c=>`<div class="item"><span>${cropIcon(CROPS[c],22)} ${esc(CROPS[c].n)} · x${S.seeds[c]}</span><button class="small" data-a="sel" data-c="${c}">Selecionar</button></div>`).join("")||"<p>Nenhuma semente.</p>";
    const fertilizers=Object.entries(FERTILIZERS).map(([type,f])=>{const count=Number(S.fertilizers?.[type])||0;return count>0?`<div class="item"><span>${f.emoji} <b>${f.name}</b> · x${count}<br><small>${f.desc}</small></span><button class="small" data-a="fertilizerMode" data-type="${type}">Usar</button></div>`:"";}).join("")||"<p>Nenhum fertilizante. Compre na Oficina.</p>";
    $("tab-bag").innerHTML=`<h3>🎒 Colheita (${invTotal()})</h3>${crops}<h3>🌰 Sementes</h3>${seeds}<h3>🧪 Fertilizantes</h3>${fertilizers}`;
  };
  function renderWorkshop(){
    const structures=Object.entries(STRUCTURES).map(([k,d])=>`<div class="item"><span>${d.emoji} <b>${d.name}</b> · ${d.desc}<br><small>Em estoque: ${S.structureItems[k]||0} · 💰${money(d.cost)}</small></span><span class="btns"><button class="small" data-a="structureBuy" data-k="${k}" ${S.coins<d.cost?"disabled":""}>Comprar</button><button class="small" data-a="structurePlace" data-k="${k}" ${(S.structureItems[k]||0)<1?"disabled":""}>Colocar</button></span></div>`).join("");
    const removeIrrigator=`<button class="small danger" data-a="structureRemoveMode" ${S.structures.length?"":"disabled"}>🧹 Remover irrigador da fazenda</button>`;
    const recipes=Object.entries(RECIPES).map(([k,r])=>`<div class="item"><span>${r.emoji} <b>${r.name}</b><br><small>${Object.entries(r.inputs).map(([c,q])=>`${CROPS[c].e} x${q}`).join(" + ")} · ${Math.ceil(r.time/1000)}s · requer nv ${r.level}</small></span><button class="small" data-a="recipe" data-k="${k}" ${S.level<r.level||!Object.entries(r.inputs).every(([c,q])=>hasItems(c,q))?"disabled":""}>Produzir</button></div>`).join("");
    const jobs=S.jobs.map(j=>`<div class="item"><span>${RECIPES[j.recipe].emoji} ${RECIPES[j.recipe].name}<br><small>${Math.max(0,Math.ceil((j.ends-Date.now())/1000))}s restantes</small></span><b>Em produção</b></div>`).join("");
    const fertilizerCards=Object.entries(FERTILIZERS).map(([type,f])=>{const count=Number(S.fertilizers?.[type])||0,cost5=f.cost*5;return `<div class="item fertilizer-card"><span>${f.emoji} <b>${f.name}</b> · x${count}<br><small>${f.desc}</small></span><span class="btns"><button class="small" data-a="fertBuy" data-type="${type}" data-qty="1" ${S.coins<f.cost?"disabled":""}>Comprar 1 · 💰${money(f.cost)}</button><button class="small" data-a="fertBuy" data-type="${type}" data-qty="5" ${S.coins<cost5?"disabled":""}>Comprar 5 · 💰${money(cost5)}</button><button class="small" data-a="fertilizerMode" data-type="${type}" ${count<1?"disabled":""}>Usar</button></span></div>`;}).join("");
    $("tab-workshop").innerHTML=`<h3>🏭 Oficina e equipamentos</h3><p class="hint">Todos os produtos da oficina têm efeitos funcionais. Escolha um fertilizante e clique em uma planta em crescimento para aplicá-lo. O irrigador pode ser colocado em um canteiro vazio ou sobre uma planta.</p><h3>🧪 Fertilizantes funcionais</h3>${fertilizerCards}${structures}${removeIrrigator}<h3>⚙️ Máquinas de produção</h3><p class="hint">Transforme colheitas em produtos de maior valor.</p>${recipes}<h3>⏳ Produções ativas</h3>${jobs||"<p>Nenhuma produção em andamento.</p>"}`;
  }
  function claimMission(id){
    const m=S.missions.find(x=>x.id===id)||S.weeklyMissions.find(x=>x.id===id);
    if(!m||m.claimed||m.progress<m.target)return;
    m.claimed=true; awardCoins(m.reward); addXp(m.xp);
    toast(`Missão concluída! +💰${money(m.reward)} +${m.xp} XP`); beep(900,.2); updateUI(); save();
  }
  function spinDaily(){
    if(S.lastDailySpin===dayKey()){ toast("Você já girou a roleta hoje. Volte amanhã!"); return; }
    const rewards=[ ["coins",500,35],["coins",1200,25],["coins",3000,12],["xp",250,15],["fertilizer",1,8],["seed",1,4],["rareSeed",1,1] ];
    const r=wpick(rewards.map(x=>[x,x[2]])); S.lastDailySpin=dayKey();
    if(r[0]==="coins") awardCoins(r[1]);
    else if(r[0]==="xp") addXp(r[1]);
    else if(r[0]==="fertilizer") S.fertilizers.growth=(S.fertilizers.growth||0)+1;
    else if(r[0]==="seed"){ const c=rnd(eligibleCrops()); S.seeds[c.id]=(S.seeds[c.id]||0)+1; }
    else if(r[0]==="rareSeed"){ const eligible=eligibleCrops().filter(c=>c.r==="legendary"); const pool=eligible.length?eligible:eligibleCrops().filter(c=>c.r==="epic"); const c=pool.length?rnd(pool):null; if(c) S.seeds[c.id]=(S.seeds[c.id]||0)+1; }
    const labels={coins:`💰${money(r[1])}`,xp:`⭐${r[1]} XP`,fertilizer:"⚡ Fertilizante de crescimento",seed:"🌱 Semente aleatória",rareSeed:"✨ Semente lendária"};
    toast(`🎡 Roleta diária: ${labels[r[0]]}!`); beep(1100,.35,"triangle"); updateUI(); save();
  }
  function selectTitle(title){
    if(title!==""&&!S.titles.includes(title)){ toast("Você ainda não desbloqueou esse título."); return; }
    S.activeTitle=title; toast(title?`Título equipado: ${title}`:"Título removido."); updateUI(); save();
  }
  function renderMissions(){
    const makeMission=m=>`<div class="item"><span><b>${esc(m.name)}</b><br><small>${esc(m.desc)} · ${m.progress}/${m.target}<br>Recompensa: 💰${money(m.reward)} + ${m.xp} XP</small><span class="prog"><i style="width:${Math.min(100,m.progress/m.target*100)}%"></i></span></span><button class="small" data-a="missionClaim" data-id="${m.id}" ${m.claimed||m.progress<m.target?"disabled":""}>${m.claimed?"Resgatada":"Resgatar"}</button></div>`;
    const missionHtml=S.missions.map(makeMission).join("");
    const weeklyHtml=S.weeklyMissions.map(makeMission).join("");
    const ach=ACHIEVEMENTS.map(a=>`<div class="item"><span><b>${S.achievements[a.id]?"🏆":"🔒"} ${a.name}</b><br><small>${a.desc}${S.achievements[a.id]?" · Título: "+a.title:""}</small></span><b>${S.achievements[a.id]?"Concluída":"Pendente"}</b></div>`).join("");
    const titleOptions=["",...S.titles].map(t=>`<option value="${esc(t)}" ${S.activeTitle===t?"selected":""}>${t?"["+esc(t)+"]":"Sem título"}</option>`).join("");
    $("tab-missions").innerHTML=`<h3>📋 Missões diárias</h3><p class="hint">As missões diárias são renovadas a cada dia.</p>${missionHtml}<h3>🗓️ Missões semanais</h3><p class="hint">As missões semanais são renovadas na segunda-feira. Complete várias para ganhar recompensas maiores.</p>${weeklyHtml}<h3>🎡 Roleta diária</h3><div class="item"><span>Gire uma vez por dia e ganhe moedas, XP, fertilizantes ou sementes.</span><button class="small" data-a="spin" ${S.lastDailySpin===dayKey()?"disabled":""}>${S.lastDailySpin===dayKey()?"Volte amanhã":"Girar grátis"}</button></div><h3>🏆 Conquistas</h3>${ach}<h3>🏷️ Título no chat</h3><div class="item"><span>Escolha um título já desbloqueado.</span><span class="btns"><select id="titleSelect">${titleOptions}</select><button class="small" data-a="titleApply">Aplicar</button></span></div>`;
    const select=$("titleSelect"); if(select) select.value=S.activeTitle||"";
  }
  function renderMPExtra(){const el=$("mpExtra");if(!el)return;const list=Object.values(players).map(p=>`<div class="item"><span>👤 ${esc(p.name||"Jogador")} · Nv ${p.lv||1}</span><b>💰${money(S.coins)}</b></div>`).join("");el.innerHTML=`<h3>👥 Participantes da fazenda</h3>${list||"<p class='hint'>Nenhum participante conectado.</p>"}<p class="hint">Todos compartilham o mesmo saldo, inventário e canteiro. A fazenda compartilhada mantém a mesma progressão para todos os participantes.</p>`;}
  const hostApplyBase=hostApply;
  hostApply=function(m){
    if(m.t==="bank"){
      const amount=Math.max(0,Math.min(500,+m.amount||0)); communityBank+=amount; broadcast({t:"bankState",amount:communityBank});
      if(communityBank>=10000){ communityBank=0; awardCoins(500); for(const [id,c] of Object.entries(conns)){ if(c.open)c.send({t:"bankReward",coins:500}); } broadcast({t:"bankState",amount:communityBank}); toast("🏗️ Meta comunitária concluída! Você recebeu 500 moedas."); }
      return;
    }
    hostApplyBase(m);
  };

  // Ações adicionais conectam as novas abas aos sistemas de jogo.
  actions.egg=d=>buyEgg(d.tier);
  actions.petEquip=d=>equipPet(d.id);
  actions.skill=d=>upgradeSkill(d.k);
  actions.resetSkills=resetSkills;
  actions.biome=d=>unlockBiome(d.id);
  actions.structureBuy=d=>buyStructure(d.k);
  actions.structurePlace=d=>placeStructure(d.k);
  actions.recipe=d=>startRecipe(d.k);
  actions.fertilizerMode=d=>{const type=FERTILIZERS[String(d.type||"")];if(!type)return;if((S.fertilizers?.[String(d.type)]||0)<1){toast(`Você não tem ${type.name.toLowerCase()}.`);return;}fertilizerMode=String(d.type);toast(`Clique em uma planta em crescimento para aplicar ${type.name}.`);};
  actions.missionClaim=d=>claimMission(d.id);
  actions.spin=spinDaily;
  actions.titleApply=()=>selectTitle($("titleSelect")?.value||"");
  actions.contribute=d=>{
    const amount=Math.max(0,Math.min(500,+d.value||0));
    if(S.coins<amount){toast("Moedas insuficientes!");return;}
    if(role==="solo"){toast("Entre em uma sala para contribuir com o banco.");return;}
    S.coins-=amount;
    const m={t:"bank",amount,from:myId};
    if(role==="client"&&hostConn&&hostConn.open) hostConn.send(m); else hostApply(m);
    updateUI(); save();
  };

  // Vendedores itinerantes: intervalo de seis minutos; o host gera uma oferta compartilhada.
  const eventButton=$("randomEvent");const VENDOR_INTERVAL=360000,VENDOR_DURATION=75000;let activeVendor=null,nextVendorAt=Date.now()+VENDOR_INTERVAL;
  function vendorCropPool(){return eligibleCrops();}
  function showVendorButton(){if(!eventButton||!activeVendor)return;eventButton.textContent=activeVendor.evil?"👿 VENDEDOR MALIGNO — clique":"🧙 VENDEDOR MISTERIOSO — clique";eventButton.classList.remove("hidden");eventButton.style.left="50%";eventButton.style.top="12px";eventButton.style.transform="translateX(-50%)";}
  function hideVendorButton(){eventButton?.classList.add("hidden");}
  function despawnVendor(){activeVendor=null;hideVendorButton();if(role==="host")broadcast({t:"vendorGone"});closeVendor();}
  function spawnVendor(){
    if(!eventButton||document.hidden||activeVendor||role==="client")return;
    const evil=Math.random()<.25,pool=vendorCropPool().filter(c=>cropUnlocked(c));
    const normalOffers=pool.slice().sort(()=>Math.random()-.5).slice(0,3).map(c=>c.id);
    const good=pool.filter(c=>!['common','uncommon'].includes(c.r)).sort((a,b)=>a.seed-b.seed)[0]||pool[0]||CROPS.carrot;
    activeVendor={id:`vendor-${Date.now()}-${Math.floor(Math.random()*1e6)}`,evil,ends:Date.now()+VENDOR_DURATION,offers:normalOffers,goodCrop:good.id,evilCost:Math.max(8000,Math.round(good.seed*2.1))};
    showVendorButton();broadcast({t:"vendorSpawn",vendor:activeVendor});toast(evil?"👿 Um vendedor maligno apareceu!":"🧙 Um vendedor misterioso chegou!");
    setTimeout(()=>{if(activeVendor&&Date.now()>=activeVendor.ends)despawnVendor();},VENDOR_DURATION+1500);
  }
  function closeVendor(){$("vendorModal")?.classList.add("hidden");}
  function openVendor(){
    if(!activeVendor||Date.now()>activeVendor.ends){despawnVendor();return;}
    const v=activeVendor,body=$("vendorBody"),modal=$("vendorModal");if(!body||!modal)return;
    if(v.evil){const good=CROPS[v.goodCrop]||CROPS.carrot,cost=Number(v.evilCost)||Math.max(8000,Math.round(good.seed*2.1));body.innerHTML=`<div class="vendor-art evil">👿</div><h2>👿 Comerciante das Sombras</h2><p>Ele cobra 💰${money(cost)}. Você tem 40% de chance de receber a semente especial anunciada e 60% de chance de receber uma fruta comum de pouco valor.</p><button class="primary" data-a="evilDeal" ${S.coins<cost?'disabled':''}>🎲 Aceitar aposta · 💰${money(cost)}</button>`;}
    else{const offers=(v.offers||[]).map(id=>CROPS[id]).filter(c=>c&&cropUnlocked(c));body.innerHTML=`<div class="vendor-art good">🧙</div><h2>🧙 Comerciante Viajante</h2><p>Frutas prontas por 5% abaixo do valor de referência. Para evitar lucro automático, frutas compradas aqui têm valor de revenda reduzido em 10%. Elas vão direto para sua mochila.</p>${offers.map(c=>{const reference=unitValue(`${c.id}|normal|1`),cost=Math.max(1,Math.round(reference*.95));return `<div class="item"><span>${cropIcon(c,30)} <b>${c.n}</b><br><small>${RAR[c.r][0]} · referência ${money(reference)} · revenda ${money(reference*.90)}</small></span><button class="small" data-a="vendorBuy" data-crop="${c.id}" ${S.coins<cost?'disabled':''}>Comprar fruta · 💰${money(cost)}</button></div>`;}).join("")||'<p>Sem frutas liberadas para seu nível.</p>'}`;}
    modal.classList.remove("hidden");
  }
  eventButton?.addEventListener("click",openVendor);$("vendorClose")?.addEventListener("click",closeVendor);
  function recordVendorPurchase(crop,unitPrice){S.stats.fruitBought=(S.stats.fruitBought||0)+1;S.stats.fruitSpend=(S.stats.fruitSpend||0)+unitPrice;}
  actions.vendorBuy=d=>{
    if(role==="client")return sendRoomCommand("vendorBuy",{crop:String(d.crop||"")});
    const c=CROPS[String(d.crop||"")];if(!activeVendor||activeVendor.evil||!c||!(activeVendor.offers||[]).includes(c.id)||!cropUnlocked(c)){toast("Oferta indisponível ou semente bloqueada.");return;}
    const reference=unitValue(`${c.id}|normal|1`),cost=Math.max(1,Math.round(reference*.95));if(S.coins<cost){toast("Moedas insuficientes.");return;}
    S.coins-=cost;addItem(c.id,"normal",.90);recordVendorPurchase(c.id,cost,"vendor");toast(`🧙 Você comprou uma fruta ${c.n}. A revenda dessa compra tem taxa de 10%.`);despawnVendor();updateUI();save();if(role==="host")publishSharedState();
  };
  actions.evilDeal=()=>{
    if(role==="client")return sendRoomCommand("evilDeal",{});
    if(!activeVendor||!activeVendor.evil){toast("O vendedor maligno não está disponível.");return;}
    const good=CROPS[activeVendor.goodCrop]||CROPS.carrot,cost=Number(activeVendor.evilCost)||Math.max(8000,Math.round(good.seed*2.1));if(S.coins<cost){toast("Moedas insuficientes.");return;}
    S.coins-=cost;const success=Math.random()<.4&&cropUnlocked(good);if(success){S.seeds[good.id]=(S.seeds[good.id]||0)+1;recordVendorPurchase(good.id,cost,"evil_vendor",good.id);toast(`👿 Você teve sorte e recebeu a semente ${good.e} ${good.n}!`);}else{const common=eligibleCrops().filter(c=>c.r==="common").sort((a,b)=>a.seed-b.seed)[0]||CROPS.carrot;addItem(common.id,"normal",1);recordVendorPurchase(common.id,cost,"evil_vendor",good.id);toast(`👿 O vendedor enganou você: entregou uma fruta comum (${common.n}).`);}despawnVendor();updateUI();save();if(role==="host")publishSharedState();
  };
  function recordSeasonEvent(kind,label){
    S.eventDiscoveries=Array.isArray(S.eventDiscoveries)?S.eventDiscoveries:[];
    const key=`${kind}:${label}`;
    if(!S.eventDiscoveries.includes(key)){S.eventDiscoveries.push(key);S.stats.eventsSeen=(S.stats.eventsSeen||0)+1;}
  }
  function explorerEventDrop(){
    const level=Math.max(0,Number(S.skills?.explorer)||0),chance=Math.min(.30,level*.03);
    if(!level||Math.random()>=chance)return;
    const pool=eligibleCrops().filter(c=>!c.hybrid&&c.seed>0);
    if(!pool.length)return;
    const crop=rnd(pool);S.seeds[crop.id]=(S.seeds[crop.id]||0)+1;
    toast(`🧭 Explorador encontrou uma semente de ${crop.n} durante o acontecimento!`);
  }
  const nextTimer=$("nextTimerPill");
  setInterval(()=>{if(role==="client")return;const now=Date.now();if(mk.left<=0&&wk==="sun"&&now>=timedNext){if(timedPhase==="fruitWait"){const pool=eligibleCrops();if(pool.length){mk={crop:rnd(pool).id,left:90000};recordSeasonEvent("hotfruit",mk.crop);explorerEventDrop();toast(`🔥 ${CROPS[mk.crop].n} em alta por 1 minuto e 30 segundos!`);}timedPhase="weatherWait";timedNext=now+240000;}else{wk=wpick(WPOOL);wLeft=90000;recordSeasonEvent("weather",wk);explorerEventDrop();toast(`🌦️ Evento climático: ${WEATHER[wk]} (1 minuto e 30 segundos)`);timedPhase="fruitWait";timedNext=now+240000;}broadcastFarm();updateHud();}if(wk!=="sun"){wLeft=Math.max(0,wLeft-1000);if(wLeft===0){wk="sun";updateHud();}}if(nextTimer){const sec=Math.max(0,Math.ceil((timedNext-now)/1000));nextTimer.textContent=`⏳ Próximo ${timedPhase==="fruitWait"?"2x em fruta":"evento climático"} em ${String(Math.floor(sec/60)).padStart(2,"0")}:${String(sec%60).padStart(2,"0")}`;}},1000);

  // Tarefas periódicas: incubação, produção, cachorro, eventos e recompensas de sala.
  setInterval(()=>{
    if(role==="client")return;
    hatchEgg(); finishJobs();

    if(Date.now()>=nextVendorAt&&!activeVendor){spawnVendor();nextVendorAt=Date.now()+VENDOR_INTERVAL;}
  },1000);
  setInterval(()=>{
    if(role==="host"&&!document.hidden){
      S.roomSeconds=(S.roomSeconds||0)+1;
      const due=Math.floor(S.roomSeconds/600);
      if(due>(S.roomRewardsClaimed||0)){
        S.roomRewardsClaimed=due; const prize=300+Math.floor(Math.random()*300); awardCoins(prize);
        toast(`⏱️ Bônus de sala por 10 minutos: +💰${money(prize)}!`); addXp(30); updateUI(); save();
      }
    }
    
  },1000);

  // ===== VISITAS ÀS FAZENDAS E MISSÕES SEMANAIS =====

  function sendRoomPacket(target,packet){
    if(role==="solo"){toast("Entre em uma sala multiplayer para usar este recurso.");return false;}
    const msg=Object.assign({},packet,{from:myId,to:target});
    if(role==="host"){
      if(target==="host"){receiveRoomPacket(msg,"host");return true;}
      if(conns[target]&&conns[target].open){conns[target].send({t:"roomRelay",from:"host",packet:msg});return true;}
    }else if(role==="client"&&hostConn&&hostConn.open){hostConn.send({t:"roomRelay",to:target,packet:msg});return true;}
    toast("Jogador desconectado ou não encontrado.");return false;
  }
  function makeVisitSnapshot(){
    const farm=ownFarm||F,tiles=(farm.t||[]).slice(0,900).map(t=>({crop:CROPS[t.crop]?t.crop:null,stage:Math.max(0,Math.min(3,t.stage||0)),mut:MUT[t.mut]?t.mut:"normal"}));
    return {w:Math.max(1,Math.min(30,farm.w||6)),h:Math.max(1,Math.min(30,farm.h||6)),tiles,biome:S.activeBiome||"garden",structures:(S.structures||[]).slice(0,100).filter(o=>STRUCTURES[o.type]&&Number.isInteger(o.x)&&Number.isInteger(o.y)).map(o=>({type:o.type,x:o.x,y:o.y})),name:S.name,level:S.level,title:S.activeTitle||""};
  }
  let visitOverlay=null;
  function closeVisit(){if(visitOverlay){visitOverlay.remove();visitOverlay=null;}}
  function showVisit(snapshot,visitorName){
    closeVisit();
    const snap=snapshot||{},w=Math.max(1,Math.min(30,Math.floor(snap.w)||3)),h=Math.max(1,Math.min(30,Math.floor(snap.h)||3));
    const validTiles=Array.isArray(snap.tiles)?snap.tiles.slice(0,w*h):[];
    const decor=Array.isArray(snap.structures)?snap.structures.slice(0,100):[];
    visitOverlay=document.createElement("div");visitOverlay.className="visit-overlay";
    const biomeName=BIOMES[snap.biome]?.name||"Horta Principal";
    const title=esc(String(snap.name||visitorName||"Jogador").slice(0,20));
    visitOverlay.innerHTML=`<div class="visit-card"><div class="visit-head"><div><b>🏡 Visitando: ${title}</b><small>${biomeName} · Nível ${Math.max(1,Math.floor(snap.level)||1)} ${snap.title?" · ["+esc(String(snap.title).slice(0,30))+"]":""}</small></div><button type="button" class="small" id="closeVisitBtn">Fechar ✕</button></div><div class="visit-grid" style="grid-template-columns:repeat(${w},minmax(0,1fr))"></div><p class="hint">Modo de visita: somente visualização. Você não pode plantar, colher ou alterar esta fazenda.</p></div>`;
    const grid=visitOverlay.querySelector(".visit-grid");
    for(let i=0;i<w*h;i++){
      const t=validTiles[i]||{},crop=CROPS[t.crop],deco=decor.find(o=>o.x===i%w&&o.y===Math.floor(i/w));
      const cell=document.createElement("div");cell.className="visit-tile";
      if(crop){cell.textContent=t.stage>=3?crop.e:t.stage===2?"🌿":"🌱";if(t.mut&&t.mut!=="normal")cell.classList.add("m-"+t.mut);cell.title=crop.n+(MUT[t.mut]?.n?" · "+MUT[t.mut].n:"");}
      else if(deco){cell.textContent=STRUCTURES[deco.type]?.emoji||"🏡";cell.title=STRUCTURES[deco.type]?.name||"Decoração";}
      else cell.textContent="";
      grid.appendChild(cell);
    }
    document.body.appendChild(visitOverlay);visitOverlay.querySelector("#closeVisitBtn").addEventListener("click",closeVisit);
    visitOverlay.addEventListener("click",e=>{if(e.target===visitOverlay)closeVisit();});
  }
  function receiveRoomPacket(packet,senderId){
    if(!packet||typeof packet!=="object"||packet.to!==myId)return;
    const from=String(senderId||packet.from||"");
    if(!from||from===myId)return;
    const known=players[from];
    if(packet.t==="visitRequest"){
      if(!known||S.visitRequests.some(x=>x.from===from))return;
      S.visitRequests.push({from,name:known.name,created:Date.now()});toast(`🏡 ${known.name} quer visitar sua fazenda.`);renderMPExtra();save();return;
    }
    if(packet.t==="visitSnapshot"){
      const snap=packet.snapshot;if(!snap||!Array.isArray(snap.tiles))return;
      S.visitRequests=S.visitRequests.filter(x=>!(x.outgoing&&x.target===from));
      showVisit(snap,known?.name||"Jogador");progressMission("visit",1);save();renderMPExtra();return;
    }
    if(packet.t==="visitDecline"){
      S.visitRequests=S.visitRequests.filter(x=>!(x.outgoing&&x.target===from));
      toast(`${known?.name||"O jogador"} não aceitou a visita.`);renderMPExtra();save();return;
    }
  }
  roomPacketHandler=receiveRoomPacket;

  // Intercepta o envelope encaminhado pelo host sem misturar mensagens sociais com o estado da horta.
  const handleRoomRelayBase=handle;
  handle=function(m){
    if(m&&m.t==="roomRelay"){
      const packet=m.packet||{};receiveRoomPacket(packet,packet.from||m.from);return;
    }
    if(m&&m.t==="rebirthReset"){
      communityBank=0;activeVendor=null;eventButton?.classList.add("hidden");
        // O rebirth da sala também reinicia o save individual dos participantes conectados.
      if(role==="client"&&personalRoomBackup){
        const keep={name:personalRoomBackup.state.name,color:personalRoomBackup.state.color,sfx:personalRoomBackup.state.sfx,reduce:personalRoomBackup.state.reduce};
        const fresh=defState();
        for(const [k,v] of Object.entries(EXTRA_DEFAULTS))fresh[k]=JSON.parse(JSON.stringify(v));
        fresh.skills=Object.fromEntries(Object.keys(SKILLS).map(k=>[k,0]));
        fresh.structureItems=Object.fromEntries(Object.keys(STRUCTURES).map(k=>[k,0]));
        Object.assign(fresh,keep,{rebirths:Math.max(0,Number(m.rebirths)||0),tut:1});
        personalRoomBackup={state:fresh,farm:newFarm(3,3)};
        save();
      }
      renderMPExtra();return;
    }
    handleRoomRelayBase(m);
  };

  function requestVisit(target){
    if(role==="solo"||!target||target===myId||!players[target]){toast("Escolha um amigo conectado para visitar.");return;}
    if(S.visitRequests.some(x=>x.target===target)){toast("Você já enviou um pedido para esse jogador.");return;}
    if(sendRoomPacket(target,{t:"visitRequest"})){S.visitRequests.push({target,name:players[target].name,outgoing:true,created:Date.now()});toast(`Pedido de visita enviado para ${players[target].name}.`);renderMPExtra();save();}
  }
  function acceptVisit(from){
    const req=S.visitRequests.find(x=>x.from===from);if(!req)return;
    S.visitRequests=S.visitRequests.filter(x=>x.from!==from);
    sendRoomPacket(from,{t:"visitSnapshot",snapshot:makeVisitSnapshot()});toast(`Você permitiu que ${req.name} visitasse sua fazenda.`);renderMPExtra();save();
  }
  function declineVisit(from){
    const req=S.visitRequests.find(x=>x.from===from);if(!req)return;
    S.visitRequests=S.visitRequests.filter(x=>x.from!==from);sendRoomPacket(from,{t:"visitDecline"});renderMPExtra();save();
  }

  function renderSocialPanel(){
    const el=$("mpExtra");if(!el)return;
    const connected=Object.entries(players).filter(([id])=>id!==myId);
    const incomingVisits=S.visitRequests.filter(x=>x.from).map(r=>`<div class="item"><span>🏡 <b>${esc(r.name||players[r.from]?.name||"Jogador")}</b><br><small>Quer visitar sua fazenda.</small></span><span class="btns"><button class="small" data-a="visitAccept" data-target="${esc(r.from)}">Permitir</button><button class="small danger" data-a="visitDecline" data-target="${esc(r.from)}">Recusar</button></span></div>`).join("");
    const outgoingVisits=S.visitRequests.filter(x=>x.outgoing).map(r=>`<div class="item"><span>Pedido enviado para ${esc(r.name||"jogador")}</span><b>Aguardando</b></div>`).join("");
    el.insertAdjacentHTML("beforeend",`<h3>🏡 Visitas às fazendas</h3>${connected.map(([id,p])=>`<div class="item"><span>${esc(p.name)}<br><small>Solicite uma visita à fazenda pessoal.</small></span><button class="small" data-a="visitRequest" data-target="${esc(id)}">Pedir visita</button></div>`).join("")||"<p class='hint'>Nenhum amigo conectado no momento.</p>"}<h4>Pedidos recebidos</h4>${incomingVisits||"<p class='hint'>Nenhum pedido de visita.</p>"}${outgoingVisits}`);
  }
  const renderMPExtraSocialBase=renderMPExtra;
  renderMPExtra=function(){renderMPExtraSocialBase();renderSocialPanel();};

  actions.structureRemoveMode=()=>{if(!S.structures.length){toast("Não há irrigadores posicionados para remover.");return;}placingStructure="remove";toast("Clique no irrigador que deseja retirar.");};
  actions.visitRequest=d=>requestVisit(d.target);
  actions.visitAccept=d=>acceptVisit(d.target);
  actions.visitDecline=d=>declineVisit(d.target);
  actions.visitClose=closeVisit;

  // Remove pedidos de visita e propostas antigas que já expiraram; propostas confirmadas permanecem recuperáveis.
  setInterval(()=>{
    const cutoff=Date.now()-10*60*1000;
    S.visitRequests=S.visitRequests.filter(x=>!x.created||x.created>Date.now()-5*60*1000);

  },15000);

  // Botões de navegação para a aba de decoração e controles das novas telas.
  const updateUIDecorBase=updateUI;
  updateUI=function(){
    const current=tab;
    if(current==="decor"){
      tab="shop";updateUIDecorBase();tab=current;renderDecor();
    }else updateUIDecorBase();
  };

  // ===== ECONOMIA COOPERATIVA COMPARTILHADA =====
  // No modo sala, o host é a autoridade do saldo, sementes, inventário e fazenda.
  // Cada cliente guarda seu save solo e recebe temporariamente a cópia compartilhada.
  function sendRoomCommand(action,payload={}){
    if(role!=="client"||!hostConn||!hostConn.open){toast("Você não está conectado à fazenda compartilhada.");return false;}
    hostConn.send({t:"roomCommand",action,payload});
    return true;
  }
  function publishSharedState(){
    if(role!=="host")return;
    for(const id of Object.keys(players))players[id]=Object.assign(players[id],{coins:S.coins,lv:S.level,hv:S.stats.harvested});
    players.host=Object.assign(players.host||{name:S.name,color:S.color},{coins:S.coins,lv:S.level,hv:S.stats.harvested});
    broadcastFarm();pushPlayers();save();updateUI();
  }
  function capturePersonalRoomState(){
    personalRoomBackup={state:cloneData(S),farm:cloneData(ownFarm)};
  }
  function restorePersonalRoomState(){
    if(!personalRoomBackup)return;
    for(const key of Object.keys(S))delete S[key];
    Object.assign(S,cloneData(personalRoomBackup.state));
    ownFarm=cloneData(personalRoomBackup.farm);F=ownFarm;personalRoomBackup=null;
    buildGrid();renderFarm();updateUI();save();
  }

  function dispatchRoomCommand(message,from){
    if(role!=="host"||!players[from]||!message||typeof message.action!=="string")return;
    const p=message.payload&&typeof message.payload==="object"?message.payload:{};
    const fail=text=>reply(from,{t:"roomActionError",text});
    try{
      switch(message.action){
        case "buySeed": if(!buySeed(String(p.crop||""),Math.max(1,Math.min(25,Math.floor(Number(p.qty)||1))))){fail("A compra não foi concluída. Confira saldo, nível, rebirth e bioma.");return;}break;
        case "harvestAll": hostApply({t:"harvestAll",from});break;
        case "sell": {const keys=Array.isArray(p.keys)?p.keys.filter(k=>typeof k==="string").slice(0,100):[];if(!keys.length){fail("Nenhum produto foi selecionado.");return;}sellKeys(keys);break;}
        case "pack": packRevealTarget=from; openPack();break;
        case "fusion": doFusion(String(p.kind||"fruit"),String(p.a||""),String(p.b||""),from);break;
        case "upgrade": {const k=String(p.which||"");if(!["speed","bonus",...Object.keys(EXTRA_UPGRADES)].includes(k)){fail("Melhoria inválida.");return;}if(!buyUpgrade(k)){fail("Saldo insuficiente ou melhoria no máximo.");return;}break;}
        case "expand": doExpand();break;
        case "deliver": {const before=S.stats.orders;deliver(String(p.id||""));if(S.stats.orders===before){fail("Não foi possível entregar: confira se todas as frutas estão no inventário.");return;}break;}
        case "buyOrder": if(!buyOrderMissing(String(p.id||""))){fail("A compra da encomenda não foi concluída. Confira saldo e itens disponíveis.");return;}break;
        case "egg": buyEgg(PET_TIERS.includes(p.tier)?p.tier:"common");break;
        case "biome": unlockBiome(String(p.id||""));break;
        case "structureBuy": buyStructure(String(p.kind||""));break;
        case "recipe": startRecipe(String(p.id||""));break;
        case "missionClaim": claimMission(String(p.id||""));break;
        case "spin": spinDaily();break;
        case "skill": upgradeSkill(String(p.kind||""));break;
        case "resetSkills": resetSkills();break;
        case "petEquip": equipPet(String(p.id||""));break;
        case "bank": actions.contribute({value:Math.max(0,Math.min(500,Number(p.amount)||0))});break;
        case "placeStructure": {
          const kind=String(p.kind||""),i=Math.floor(Number(p.index));
          if(!STRUCTURES[kind]||i<0||i>=F.t.length||(S.structureItems[kind]||0)<1||(F.t[i].crop&&kind!=="irrigator")||S.structures.some(o=>o.x===i%F.w&&o.y===Math.floor(i/F.w))){fail("Não foi possível colocar essa estrutura nesse espaço.");return;}
          S.structureItems[kind]--;S.structures.push({type:kind,x:i%F.w,y:Math.floor(i/F.w)});placingStructure=null;toast(`${STRUCTURES[kind].name} colocada na horta compartilhada!`);renderFarm();break;
        }
        case "removeStructure": {
          const i=Math.floor(Number(p.index));if(i<0||i>=F.t.length){fail("Posição inválida.");return;}
          const x=i%F.w,y=Math.floor(i/F.w),idx=S.structures.findIndex(o=>o.x===x&&o.y===y);if(idx<0){fail("Não há decoração nesse espaço.");return;}
          const [removed]=S.structures.splice(idx,1);S.structureItems[removed.type]=(S.structureItems[removed.type]||0)+1;placingStructure=null;toast("Decoração devolvida ao estoque compartilhado.");renderFarm();break;
        }
        case "fertBuy": if(!buyFertilizer(String(p.type||"growth"),p.qty)){fail("Não foi possível comprar o fertilizante.");return;}break;
        case "vendorOpen": reply(from,{t:"vendorOpen"});break;
        case "vendorBuy": actions.vendorBuy({crop:String(p.crop||"")});break;
        case "evilDeal": actions.evilDeal({});break;
        case "fertilize": {
          const type=String(p.type||"growth"),i=Math.floor(Number(p.index));if(!applyFertilizerToTile(type,i,from)){fail("Não foi possível aplicar o fertilizante. Confira o estoque e a planta selecionada.");return;}break;
        }
        default: fail("Ação cooperativa desconhecida.");return;
      }
      publishSharedState();
    }catch(error){console.error("Ação cooperativa falhou:",error);fail("Não foi possível concluir a ação compartilhada.");}
  }
  roomCommandHandler=dispatchRoomCommand;

  // Encaminha pedidos dos clientes para o host; no host, executa as funções normais.
  const buySeedBeforeCoop=buySeed;
  buySeed=function(c,n){if(role==="client")return sendRoomCommand("buySeed",{crop:c,qty:n});const r=buySeedBeforeCoop(c,n);if(role==="host")publishSharedState();return r;};
  const sellKeysBeforeCoop=sellKeys;
  sellKeys=function(keys){if(role==="client")return sendRoomCommand("sell",{keys:Array.isArray(keys)?keys:[]});const r=sellKeysBeforeCoop(keys);if(role==="host")publishSharedState();return r;};
  const openPackBeforeCoop=openPack;
  openPack=function(){if(role==="client")return sendRoomCommand("pack");const r=openPackBeforeCoop();if(role==="host")publishSharedState();return r;};
  const deliverBeforeCoop=deliver;
  deliver=function(id){if(role==="client")return sendRoomCommand("deliver",{id});const before=S.stats.orders,r=deliverBeforeCoop(id);if(role==="host"&&S.stats.orders!==before)publishSharedState();return r;};
  const buyOrderBeforeCoop=buyOrderMissing;
  buyOrderMissing=function(id){if(role==="client")return sendRoomCommand("buyOrder",{id});const r=buyOrderBeforeCoop(id);if(role==="host"&&r)publishSharedState();return r;};
  const buyEggBeforeCoop=buyEgg;
  buyEgg=function(tier){if(role==="client")return sendRoomCommand("egg",{tier});const r=buyEggBeforeCoop(tier);if(role==="host")publishSharedState();return r;};
  const unlockBiomeBeforeCoop=unlockBiome;
  unlockBiome=function(id){if(role==="client")return sendRoomCommand("biome",{id});const r=unlockBiomeBeforeCoop(id);if(role==="host")publishSharedState();return r;};
  const buyStructureBeforeCoop=buyStructure;
  buyStructure=function(kind){if(role==="client")return sendRoomCommand("structureBuy",{kind});const r=buyStructureBeforeCoop(kind);if(role==="host")publishSharedState();return r;};
  const startRecipeBeforeCoop=startRecipe;
  startRecipe=function(id){if(role==="client")return sendRoomCommand("recipe",{id});const r=startRecipeBeforeCoop(id);if(role==="host")publishSharedState();return r;};
  const claimMissionBeforeCoop=claimMission;
  claimMission=function(id){if(role==="client")return sendRoomCommand("missionClaim",{id});const r=claimMissionBeforeCoop(id);if(role==="host")publishSharedState();return r;};
  const spinDailyBeforeCoop=spinDaily;
  spinDaily=function(){if(role==="client")return sendRoomCommand("spin");const r=spinDailyBeforeCoop();if(role==="host")publishSharedState();return r;};
  const upgradeSkillBeforeCoop=upgradeSkill;
  upgradeSkill=function(k){if(role==="client")return sendRoomCommand("skill",{kind:k});const r=upgradeSkillBeforeCoop(k);if(role==="host")publishSharedState();return r;};
  const equipPetBeforeCoop=equipPet;
  equipPet=function(id){if(role==="client")return sendRoomCommand("petEquip",{id});const r=equipPetBeforeCoop(id);if(role==="host")publishSharedState();return r;};
  const resetSkillsBeforeCoop=resetSkills;
  resetSkills=function(){if(role==="client")return sendRoomCommand("resetSkills");const r=resetSkillsBeforeCoop();if(role==="host")publishSharedState();return r;};

  // Substitui as ações de interface para que todos possam gastar o mesmo saldo.
  const upgActionBeforeCoop=actions.upg;
  actions.upg=d=>{if(role==="client")return sendRoomCommand("upgrade",{which:d.w});const r=upgActionBeforeCoop(d);if(role==="host")publishSharedState();return r;};
  actions.expand=()=>{
    const d=DIMS[S.size+1];if(!d){toast("Fazenda no tamanho máximo!");return;}
    if(S.level<d[2]){toast(`Requer nível ${d[2]}`);return;}
    if(S.coins<d[3]){toast("Moedas insuficientes!");return;}
    if(role==="client")return sendRoomCommand("expand");
    if(confirm(`Expandir para ${d[0]}x${d[1]} por 💰${money(d[3])}?`))doExpand();
  };
  actions.pack=()=>{if(role==="client")return sendRoomCommand("pack");return openPack();};actions.buy=d=>role==="client"?sendRoomCommand("buySeed",{crop:d.c,qty:+d.n}):buySeed(d.c,+d.n);actions.sell=d=>role==="client"?sendRoomCommand("sell",{keys:[d.k]}):sellKeys([d.k]);actions.sellAll=()=>role==="client"?sendRoomCommand("sell",{keys:Object.keys(S.items)}):sellKeys(Object.keys(S.items));actions.buyOrder=d=>role==="client"?sendRoomCommand("buyOrder",{id:d.id}):buyOrderMissing(d.id);
  actions.egg=d=>buyEgg(d.tier);actions.biome=d=>unlockBiome(d.id);actions.structureBuy=d=>buyStructure(d.k);actions.recipe=d=>startRecipe(d.k);
  actions.missionClaim=d=>claimMission(d.id);actions.spin=spinDaily;actions.skill=d=>upgradeSkill(d.k);actions.petEquip=d=>equipPet(d.id);actions.resetSkills=resetSkills;
  actions.contribute=d=>{if(role==="client")return sendRoomCommand("bank",{amount:+d.value||0});if(role==="solo"){toast("Entre em uma sala para contribuir com o banco.");return;}const amount=Math.max(0,Math.min(500,+d.value||0));if(S.coins<amount){toast("Moedas insuficientes!");return;}S.coins-=amount;hostApply({t:"bank",amount,from:"host"});publishSharedState();};

  const clickTileBeforeCoop=clickTile;
  clickTile=function(i){
    if(role==="client"&&fertilizerMode){const type=String(fertilizerMode);fertilizerMode=false;return sendRoomCommand("fertilize",{index:i,type});}
    if(role==="client"&&placingStructure&&placingStructure!=="remove"){const kind=placingStructure;placingStructure=null;return sendRoomCommand("placeStructure",{kind,index:i});}
    if(role==="client"&&placingStructure==="remove"){placingStructure=null;return sendRoomCommand("removeStructure",{index:i});}
    return clickTileBeforeCoop(i);
  };
  actions.fertilizerMode=d=>{const type=FERTILIZERS[String(d.type||"")];if(!type)return;if((S.fertilizers?.[String(d.type)]||0)<1){toast(`Você não tem ${type.name.toLowerCase()}.`);return;}fertilizerMode=String(d.type);toast(`Clique em uma planta em crescimento para aplicar ${type.name}.`);};
  function buyFertilizer(type,n){type=FERTILIZERS[type]?type:"growth";n=Math.max(1,Math.min(5,Math.floor(Number(n)||1)));const cost=FERTILIZERS[type].cost*n;if(S.coins<cost){toast("Moedas insuficientes.");return false;}S.coins-=cost;S.fertilizers[type]=(S.fertilizers[type]||0)+n;toast(`${FERTILIZERS[type].emoji} ${n} ${FERTILIZERS[type].name.toLowerCase()} adicionado(s) ao inventário.`);updateUI();save();return true;}
  actions.fertBuy=d=>role==="client"?sendRoomCommand("fertBuy",{type:String(d.type||"growth"),qty:+d.qty||1}):buyFertilizer(String(d.type||"growth"),+d.qty||1);
  actions.structureRemoveMode=()=>{if(!S.structures.length){toast("Não há irrigadores posicionados para remover.");return;}placingStructure="remove";toast("Clique no irrigador que deseja retirar.");};

  // Recompensas cooperativas são creditadas uma única vez no saldo do host.
  const hostApplyBeforeCoop=hostApply;
  hostApply=function(m){hostApplyBeforeCoop(m);if(role==="host"&&!m.silent)publishSharedState();};

  // Cliente conserva o save individual durante a sessão cooperativa.
  const resetNetForPersonalSave=resetNet;
  resetNet=function(){const wasClient=role==="client";resetNetForPersonalSave();if(wasClient)restorePersonalRoomState();const badge=$("roomMode");if(badge)badge.classList.add("hidden");};
  const updateHudForCoop=updateHud;
  updateHud=function(){updateHudForCoop();const badge=$("roomMode");if(badge)badge.classList.toggle("hidden",role==="solo");};

  // Ao conectar, o cliente guarda seus dados locais; depois recebe o inventário e o dinheiro do host.
  $("connectBtn").onclick=function(){
    if(role==="client")resetNet();
    const code=$("codeInput").value.trim().toUpperCase();if(code.length!==4){toast("Digite o código de 4 letras");return;}
    if(!readName())return;capturePersonalRoomState();resetNet();role="client";setStatus("Conectando à fazenda compartilhada...");
    if(typeof Peer==="undefined"){toast("PeerJS não carregou (sem internet?)");role="solo";restorePersonalRoomState();return;}
    peer=new Peer();peer.on("open",id=>{
      myId=id;hostConn=peer.connect("gag-"+code,{reliable:true});
      const timeout=setTimeout(()=>{if(!hostConn.open){setStatus("Sala não encontrada","bad");resetNet();}},8000);
      hostConn.on("open",()=>{clearTimeout(timeout);hostConn.send({t:"hello",name:S.name,version:VER});setStatus("Conectado! Fazenda, sementes, inventário e moedas compartilhados.","ok");$("leaveBtn").classList.remove("hidden");$("createBtn").disabled=$("joinBtn").disabled=true;$("joinArea").classList.add("hidden");const badge=$("roomMode");if(badge)badge.classList.remove("hidden");});
      hostConn.on("data",m=>{if(m&&m.t)handle(m);});hostConn.on("close",()=>{toast("Host desconectou");resetNet();});
    });
    peer.on("error",e=>{setStatus(e.type==="peer-unavailable"?"Sala não existe":"Erro ao conectar: "+e.type,"bad");if(e.type==="peer-unavailable"||e.type==="network"||e.type==="server-error"){toast("Não foi possível conectar. Confira o código e sua internet.");}});
  };
  const createButtonBeforeCoop=$("createBtn").onclick;
  $("createBtn").onclick=function(){const result=createButtonBeforeCoop.call(this);if(role==="host"){publishSharedState();const badge=$("roomMode");if(badge)badge.classList.remove("hidden");toast("🤝 Sala cooperativa criada! Todos usam a mesma fazenda e o mesmo saldo.");}return result;};

  // O host mantém os saldos de todos iguais no placar. O campo moedas é o saldo da equipe.
  const renderPlayersBeforeCoop=renderPlayers;
  renderPlayers=function(){if(role==="host")for(const id of Object.keys(players)){players[id].coins=S.coins;players[id].lv=S.level;players[id].hv=S.stats.harvested;}return renderPlayersBeforeCoop();};

  // ===== Pets V13: 30 companheiros em dez raridades =====
  const PETS_V13=[
    {id:"bee",name:"Abelha",emoji:"🐝",rarity:"common",ability:"Acelera o crescimento.",type:"grow"},
    {id:"cat",name:"Gato",emoji:"🐱",rarity:"common",ability:"Encontra sementes comuns.",type:"seed"},
    {id:"rabbit",name:"Coelho",emoji:"🐰",rarity:"common",ability:"Chance pequena de colheita extra.",type:"extra"},
    {id:"dog",name:"Cachorro",emoji:"🐶",rarity:"uncommon",ability:"Recolhe uma fruta madura periodicamente.",type:"harvest"},
    {id:"turtle",name:"Tartaruga",emoji:"🐢",rarity:"uncommon",ability:"Acelera uma planta próxima.",type:"grow"},
    {id:"squirrel",name:"Esquilo",emoji:"🐿️",rarity:"uncommon",ability:"Procura sementes na horta.",type:"seed"},
    {id:"fox",name:"Raposa",emoji:"🦊",rarity:"rare",ability:"Encontra sementes incomuns e raras.",type:"seed"},
    {id:"owl",name:"Coruja",emoji:"🦉",rarity:"rare",ability:"Concede mais experiência.",type:"xp"},
    {id:"parrot",name:"Papagaio",emoji:"🦜",rarity:"rare",ability:"Recolhe frutas maduras.",type:"harvest"},
    {id:"penguin",name:"Pinguim",emoji:"🐧",rarity:"epic",ability:"Acelera plantas durante o frio.",type:"grow"},
    {id:"raccoon",name:"Guaxinim",emoji:"🦝",rarity:"epic",ability:"Recolhe frutas maduras com frequência.",type:"harvest"},
    {id:"deer",name:"Cervo",emoji:"🦌",rarity:"epic",ability:"Pode encontrar sementes especiais.",type:"seed"},
    {id:"unicorn",name:"Unicórnio",emoji:"🦄",rarity:"legendary",ability:"Aumenta a chance de mutação.",type:"mutation"},
    {id:"phoenix",name:"Fênix",emoji:"🔥",rarity:"legendary",ability:"Acelera muito uma planta.",type:"burst"},
    {id:"griffin",name:"Grifo",emoji:"🦅",rarity:"legendary",ability:"Procura sementes lendárias liberadas.",type:"seed"},
    {id:"dragonpet",name:"Dragão Cósmico",emoji:"🐉",rarity:"mythic",ability:"Reduz grande parte do crescimento restante.",type:"burst"},
    {id:"celestialwolf",name:"Lobo Celestial",emoji:"🐺",rarity:"mythic",ability:"Recolhe frutas e encontra sementes míticas.",type:"harvest"},
    {id:"cosmiccat",name:"Gato Cósmico",emoji:"🐈‍⬛",rarity:"mythic",ability:"Acelera plantas e encontra sementes raras.",type:"seed"},
    {id:"star_deer",name:"Cervo das Estrelas",emoji:"🦌",rarity:"celestial",ability:"Acelera muito uma planta e concede XP.",type:"burst"},
    {id:"nebula_fox",name:"Raposa Nebulosa",emoji:"🦊",rarity:"celestial",ability:"Encontra sementes celestiais já liberadas.",type:"seed"},
    {id:"aurora_swan",name:"Cisne Aurora",emoji:"🦢",rarity:"celestial",ability:"Colhe frutas prontas e pode gerar uma extra.",type:"harvest"},
    {id:"solar_phoenix",name:"Fênix Solar",emoji:"🌞",rarity:"divine",ability:"Acelera drasticamente uma planta.",type:"burst"},
    {id:"moon_guardian",name:"Guardião Lunar",emoji:"🌙",rarity:"divine",ability:"Ajuda plantas a sofrer mutações.",type:"mutation"},
    {id:"divine_kitsune",name:"Kitsune Divina",emoji:"🦊",rarity:"divine",ability:"Encontra sementes divinas liberadas.",type:"seed"},
    {id:"titan_turtle",name:"Tartaruga Titã",emoji:"🐢",rarity:"supreme",ability:"Acelera várias plantas com grande eficiência.",type:"grow"},
    {id:"royal_griffin",name:"Grifo Real",emoji:"🦅",rarity:"supreme",ability:"Recolhe frutas maduras e pode gerar extras.",type:"harvest"},
    {id:"star_dragon",name:"Dragão das Estrelas",emoji:"🐲",rarity:"supreme",ability:"Encontra sementes supremas liberadas.",type:"seed"},
    {id:"void_cat",name:"Gato do Vazio",emoji:"🐈‍⬛",rarity:"secret",ability:"Recolhe frutas e aumenta a chance de colheita extra.",type:"extra"},
    {id:"chrono_fox",name:"Raposa do Tempo",emoji:"🦊",rarity:"secret",ability:"Acelera uma planta em grande proporção.",type:"burst"},
    {id:"genesis_butterfly",name:"Borboleta Gênesis",emoji:"🦋",rarity:"secret",ability:"Encontra sementes de raridade alta liberadas.",type:"seed"}
  ];
  PETS.splice(0,PETS.length,...PETS_V13);
  const PET_TIERS=["common","uncommon","rare","epic","legendary","mythic","celestial","divine","supreme","secret"];
  const EGG_INFO={
    common:{cost:700,level:1,rebirth:0},uncommon:{cost:4500,level:8,rebirth:0},rare:{cost:18000,level:18,rebirth:0},
    epic:{cost:85000,level:28,rebirth:1},legendary:{cost:350000,level:38,rebirth:2},mythic:{cost:1250000,level:48,rebirth:3},
    celestial:{cost:5000000,level:50,rebirth:6},divine:{cost:15000000,level:50,rebirth:7},supreme:{cost:50000000,level:50,rebirth:8},secret:{cost:150000000,level:50,rebirth:9}
  };
  const EGG_ODDS=Object.fromEntries(PET_TIERS.map((egg,i)=>[egg,PET_TIERS.map((pet,j)=>[pet,j===i?70:j<i?18*Math.pow(.45,i-j):3*Math.pow(.16,j-i)])]));
  function petSlots(){return S.level>=50?5:S.level>=35?4:S.level>=25?3:S.level>=15?2:S.level>=5?1:0;}
  function activePets(){return (S.equippedPets||[]).map(id=>S.pets.find(p=>p.id===id)).filter(Boolean);}
  activePet=function(){return activePets()[0]||null;};
  petLevel=function(id){return activePets().filter(p=>p.kind===id).reduce((n,p)=>Math.max(n,p.level||1),0);};
  hatchEgg=function(){if(!S.petEgg||Date.now()<S.petEgg.hatchAt)return;const tier=S.petEgg.tier||"common",rar=wpick(EGG_ODDS[tier]||EGG_ODDS.common),pool=PETS.filter(p=>p.rarity===rar);if(!pool.length)return;const d=rnd(pool),pet={id:`pet-${Date.now()}-${Math.floor(Math.random()*999999)}`,kind:d.id,name:d.name,level:1,xp:0};S.pets.push(pet);S.petDiscoveries=Array.isArray(S.petDiscoveries)?S.petDiscoveries:[];if(!S.petDiscoveries.includes(d.id))S.petDiscoveries.push(d.id);S.eggRecords=S.eggRecords||{};S.eggRecords[tier]=(S.eggRecords[tier]||0)+1;S.stats.eggsHatched=(S.stats.eggsHatched||0)+1;S.petEgg=null;if(!S.equippedPets.length&&petSlots()>0)S.equippedPets=[pet.id];S.equippedPet=S.equippedPets[0]||null;toast(`${d.emoji} Ovo chocou: ${d.name} (${RAR[rar][0]})!`);beep(1100,.35,"triangle");updateUI();save();};
  buyEgg=function(tier){const info=EGG_INFO[tier];if(!info)return;if(S.petEgg){toast("Você já tem um ovo incubando.");return;}if(S.level<info.level||(S.rebirths||0)<(info.rebirth||0)){toast(`Esse ovo exige nível ${info.level} e ${info.rebirth||0} rebirth(s).`);return;}if(S.coins<info.cost){toast("Moedas insuficientes.");return;}S.coins-=info.cost;S.petEgg={tier,hatchAt:Date.now()+45000+PET_TIERS.indexOf(tier)*15000};toast(`🥚 Ovo ${RAR[tier][0]} colocado na incubadora!`);updateUI();save();};
  equipPet=function(id){const set=new Set(S.equippedPets||[]);if(set.has(id))set.delete(id);else{if(!S.pets.some(p=>p.id===id))return;if(set.size>=petSlots()){toast(`Seu nível libera ${petSlots()} espaço(s) de pet.`);return;}set.add(id);}S.equippedPets=[...set];S.equippedPet=S.equippedPets[0]||null;updateUI();save();};
  renderPets=function(){
    const eggs=PET_TIERS.map(t=>{
      const v=EGG_INFO[t],weights=EGG_ODDS[t],total=weights.reduce((n,x)=>n+x[1],0);
      const odds=weights.map(([rar,w])=>`<div class="egg-odds-row"><span>${RAR[rar][0]}</span><b>${(w/total*100).toFixed(w/total<.001?3:1)}%</b></div>`).join("");
      return `<div class="item pet-egg-card"><div class="pet-egg-info">🥚 Ovo ${RAR[t][0]}<br><small>Maior chance de ${RAR[t][0].toLowerCase()} · Nv ${v.level} · ${v.rebirth||0} rebirth(s) · ${S.eggRecords?.[t]||0} chocados</small><details class="egg-probabilities"><summary>Ver probabilidades</summary><div class="egg-odds-list">${odds}</div></details></div><button class="small" data-a="egg" data-tier="${t}" ${S.petEgg||S.level<v.level||(S.rebirths||0)<(v.rebirth||0)||S.coins<v.cost?"disabled":""}>💰${money(v.cost)}</button></div>`;
    }).join("");
    const active=new Set(S.equippedPets||[]);
    const list=S.pets.map(p=>{const d=PETS.find(x=>x.id===p.kind)||PETS[0];return `<div class="item"><span>${d.emoji} <b>${esc(p.name)}</b> · Nv ${p.level||1}<br><small>${RAR[d.rarity][0]} · ${d.ability} · XP ${p.xp||0}/${100*Math.max(1,p.level||1)}</small></span><button class="small" data-a="petEquip" data-id="${p.id}">${active.has(p.id)?"Desequipar":"Equipar"}</button></div>`;}).join("");
    const egg=S.petEgg?`<div class="item"><span>🥚 Incubando ${RAR[S.petEgg.tier][0]}<br><small>${Math.max(0,Math.ceil((S.petEgg.hatchAt-Date.now())/1000))}s</small></span>⏳</div>`:"";
    const catalog=PET_TIERS.map(t=>{const group=PETS.filter(p=>p.rarity===t);return `<details class="pet-catalog-group"><summary>${RAR[t][0]} · ${group.length} companheiros · ${group.filter(p=>(S.petDiscoveries||[]).includes(p.id)).length} descobertos</summary><div class="pet-catalog-grid">${group.map(p=>`<div class="pet-catalog-card"><span class="pet-catalog-emoji">${p.emoji}</span><b>${(S.petDiscoveries||[]).includes(p.id)?esc(p.name):"???"}</b><small>${RAR[t][0]}</small><small>${(S.petDiscoveries||[]).includes(p.id)?esc(p.ability):"Descubra em ovos desta raridade ou de ovos superiores."}</small></div>`).join("")}</div></details>`;}).join("");
    $("tab-pets").innerHTML=`<h3>🐾 Companheiros</h3><p class="hint">30 pets em 10 raridades. Slots: Nv 5=1 · Nv 15=2 · Nv 25=3 · Nv 35=4 · Nv 50=5. Equipados ${active.size}/${petSlots()}. Habilidades são ativadas automaticamente a cada 10 segundos, conforme o tipo de pet.</p>${eggs}${egg}<h4>Seus pets (${S.pets.length})</h4>${list||"<p>Você ainda não tem pets. Abra um ovo para descobrir seu primeiro companheiro.</p>"}<h4>📚 Catálogo de companheiros (30)</h4>${catalog}`;
  };
  function renderPetBuddies(){const box=$("petBuddy");if(!box)return;box.innerHTML=activePets().map((p,i)=>{const d=PETS.find(x=>x.id===p.kind)||PETS[0];return `<span class="pet-sprite pet-r-${d.rarity}" style="--pet-index:${i}">${d.emoji}</span>`;}).join("");box.classList.toggle("hidden",!activePets().length);}
  function animatePetToTile(pet,index,kind="collect"){
    if(S.reduce||!tiles[index])return;
    const wrap=document.querySelector(".farm-wrap"),tile=tiles[index];if(!wrap||!tile)return;
    const wr=wrap.getBoundingClientRect(),tr=tile.getBoundingClientRect();
    const startX=Math.max(22,wr.width-42),startY=36,targetX=tr.left-wr.left+tr.width/2,targetY=tr.top-wr.top+tr.height/2;
    const sprite=document.createElement("span");sprite.className=`pet-action-flight pet-action-${kind}`;sprite.textContent=(PETS.find(x=>x.id===pet.kind)||PETS[0]).emoji;
    sprite.style.left=`${startX}px`;sprite.style.top=`${startY}px`;wrap.appendChild(sprite);
    const dx=targetX-startX,dy=targetY-startY;
    const animation=sprite.animate([
      {transform:"translate(0,0) scale(.7)",opacity:0},
      {transform:"translate(0,0) scale(1)",opacity:1,offset:.12},
      {transform:`translate(${dx}px,${dy}px) scale(1.12)`,opacity:1,offset:.78},
      {transform:`translate(${dx}px,${dy}px) scale(.62)`,opacity:0}
    ],{duration:1050,easing:"cubic-bezier(.2,.72,.25,1)"});
    animation.onfinish=()=>sprite.remove();
  }
  let nextPetAction=Date.now()+10000;function runPetActions(){if(role==="client"||Date.now()<nextPetAction)return;nextPetAction=Date.now()+10000;let changed=false;for(const p of activePets()){const d=PETS.find(x=>x.id===p.kind);if(!d)continue;const last=S.petLastActions[p.id]||0;if(Date.now()-last<10000)continue;S.petLastActions[p.id]=Date.now();const petSkillBoost=1+(S.skills?.petmaster||0)*.05;p.xp=(p.xp||0)+Math.round(10*(1+(rarityRank[d.rarity]||0)*.15)*petSkillBoost);changed=true;const need=100*Math.max(1,p.level||1);if(p.xp>=need){p.xp-=need;p.level=(p.level||1)+1;toast(`✨ ${d.name} subiu para o nível ${p.level}!`);changed=true;}if(d.type==="harvest"){const i=F.t.findIndex(t=>t.crop&&t.stage===3);if(i>=0){animatePetToTile(p,i,"harvest");const t=F.t[i];addItem(t.crop,t.mut,1);S.stats.harvested++;if(t.mut==="giant")S.stats.giantHarvests=(S.stats.giantHarvests||0)+1;S.disc[t.crop+"|"+t.mut]=1;F.t[i]=mkTile();toast(`${d.emoji} ${p.name} recolheu uma fruta pronta!`);renderFarm();broadcastFarm();changed=true;}}else if(d.type==="seed"&&Math.random()<Math.min(.18,.025+(rarityRank[d.rarity]||0)*.01+(S.skills?.petmaster||0)*.003)){const pool=eligibleCrops().filter(c=>(rarityRank[c.r]||0)<=(rarityRank[d.rarity]||0));if(pool.length){const tileIndex=F.t.findIndex(t=>!!t.crop);if(tileIndex>=0)animatePetToTile(p,tileIndex,"seed");const c=rnd(pool);S.seeds[c.id]=(S.seeds[c.id]||0)+1;toast(`${d.emoji} ${p.name} encontrou ${c.n}!`);changed=true;}}else if(d.type==="grow"||d.type==="burst"){const eligible=F.t.map((t,i)=>({t,i})).filter(x=>x.t.crop&&x.t.stage<3);if(eligible.length){const {t,i}=rnd(eligible);animatePetToTile(p,i,"grow");const remain=Math.max(0,t.grow-t.prog),levelBonus=(1+Math.max(0,(p.level||1)-1)*.04)*petSkillBoost,portion=d.type==="burst"?Math.min(.70,.30+(rarityRank[d.rarity]||0)*.045):Math.min(0.12+(rarityRank[d.rarity]||0)*.012,3000/Math.max(1,t.grow));t.prog=Math.min(t.grow,t.prog+Math.max(3000,remain*portion)*levelBonus);if(t.prog>=t.grow){t.stage=3;t.rdy=Date.now();}renderFarm();broadcastFarm();changed=true;}}else if(d.type==="xp"){addXp(12+(rarityRank[d.rarity]||0)*7);changed=true;}else if(d.type==="extra"){const i=F.t.findIndex(t=>t.crop&&t.stage===3);if(i>=0&&Math.random()<Math.min(.55,.12+(rarityRank[d.rarity]||0)*.04+(S.skills?.petmaster||0)*.01)){animatePetToTile(p,i,"extra");const t=F.t[i];addItem(t.crop,t.mut,1);toast(`${d.emoji} ${p.name} encontrou uma fruta extra!`);changed=true;}}else if(d.type==="mutation"){const i=F.t.findIndex(t=>t.crop&&t.stage<3&&t.mut==="normal");if(i>=0&&Math.random()<Math.min(.48,.08+(rarityRank[d.rarity]||0)*.038+(S.skills?.petmaster||0)*.008)){animatePetToTile(p,i,"mutation");F.t[i].mut=rollMut(i);toast(`${d.emoji} ${p.name} ajudou uma planta a sofrer mutação!`);renderFarm();broadcastFarm();changed=true;}}}if(changed){updateUI();save();}}
  setInterval(runPetActions,1000);
  // ===== Laboratório de fusão =====
  function checkFusionRewards(){const tiers=[{n:10,coins:2500},{n:25,coins:9000},{n:50,coins:30000},{n:100,coins:100000}];for(const t of tiers){if((S.fusionDiscoveries||0)>=t.n&&!S.fusionRewards.includes(t.n)){S.fusionRewards.push(t.n);awardCoins(t.coins);toast(`🏅 Coleção de fusões ${t.n}/100 concluída! +💰${money(t.coins)}`);}}}
  function fusionSecretPair(){const ids=eligibleCrops().map(c=>c.id).sort();if(ids.length<2)return "";const slot=Math.floor(Date.now()/600000),a=ids[(slot*17)%ids.length],b=ids[(slot*31+7)%ids.length];return a===b?"":[a,b].sort().join("|");}
  function registerHybrid(a,b){const parts=[a.id,b.id].sort(),id="hybrid_"+parts.join("_");let h=S.hybridCatalog.find(x=>x.id===id);if(h)return h;const sum=a.sell+b.sell,next=eligibleCrops().filter(c=>!c.hybrid&&c.sell>sum).sort((x,y)=>x.sell-y.sell)[0];const hybridRank=Math.max(1,Math.min(rarityRank[next?.r||"uncommon"]||1,Math.max(1,rarityRank[a.r]||0,rarityRank[b.r]||0)+1));const rarity=Object.keys(rarityRank).find(k=>rarityRank[k]===hybridRank)||"uncommon",rarityRebirth={epic:1,legendary:2,mythic:3,celestial:6,divine:7,supreme:8,secret:9};h={id,e:a.e+b.e,n:`Híbrida ${a.n} + ${b.n}`,sell:Math.round(sum+Math.max(1,sum*.35)),grow:Math.round((a.grow+b.grow)/2),lv:Math.max(a.lv,b.lv),r:rarity,rebirthRequired:Math.max(Number(a.rebirthRequired)||0,Number(b.rebirthRequired)||0,rarityRebirth[rarity]||0),parts,hybrid:true};S.hybridCatalog.push(h);CROPS[id]=Object.assign({seed:0,baseSeed:0},h);return h;}
  function consumeFusionItem(kind,id){if(kind==="seed"){S.seeds[id]=(S.seeds[id]||0)-1;if(S.seeds[id]<=0)delete S.seeds[id];return;}const k=Object.keys(S.items).find(x=>parseKey(x).c===id&&(S.items[x]||0)>0);if(k){S.items[k]--;if(S.items[k]<=0)delete S.items[k];}}
  function doFusion(kindArg=null,aArg=null,bArg=null,from="host"){const kind=kindArg||$("fusionKind")?.value||"fruit",aId=aArg||$("fusionA")?.value,bId=bArg||$("fusionB")?.value,a=CROPS[aId],b=CROPS[bId];if(!["fruit","seed"].includes(kind)||!a||!b||aId===bId){toast("Selecione dois ingredientes diferentes do mesmo tipo.");return false;}if(!cropUnlocked(a)||!cropUnlocked(b)){toast("Ingrediente bloqueado pelo nível ou rebirth.");return false;}const qty=id=>kind==="seed"?(S.seeds[id]||0):have(id);if(qty(aId)<1||qty(bId)<1){toast("Você não possui os dois ingredientes.");return false;}consumeFusionItem(kind,aId);consumeFusionItem(kind,bId);S.stats.fusions=(S.stats.fusions||0)+1;const pair=[aId,bId].sort().join("|");if(!S.fusionPairs.includes(pair)){S.fusionPairs.push(pair);S.fusionDiscoveries=S.fusionPairs.length;checkFusionRewards();}const ra=rarityRank[a.r]||0,rb=rarityRank[b.r]||0,cap=Math.max(1,ra,rb),sum=a.sell+b.sell,best=Object.values(CROPS).filter(c=>c.seed>0&&!c.hybrid&&c.sell>sum&&S.level>=c.lv&&(S.rebirths||0)>=(c.rebirthRequired||0)&&(!c.biome||(S.unlockedBiomes||[]).includes(c.biome))&&(rarityRank[c.r]||0)<=cap).sort((x,y)=>x.sell-y.sell)[0];const secretKey=pair,secret=fusionSecretPair()===pair&&!S.fusionUsed.includes(secretKey),fail=.28,own=.24,up=best?Math.min(.15,.06+(ra+rb)*.008):0,hybridChance=secret?Math.min(.04,.015+Math.min(ra,rb)*.004):0,roll=Math.random();if(secret)S.fusionUsed.push(secretKey);let result=null,msg="";if(roll<fail)msg="A fusão falhou. Os dois ingredientes foram consumidos.";else if(roll<fail+own){result=a;msg=`Semente exata recebida: ${a.n}.`;}else if(roll<fail+own*2){result=b;msg=`Semente exata recebida: ${b.n}.`;}else if(best&&roll<fail+own*2+up){result=best;msg=`Melhoria! A próxima fruta acima de ${money(sum)} é ${best.n}.`;}else if(roll<fail+own*2+up+hybridChance){result=registerHybrid(a,b);msg=`🌈 Híbrida descoberta: ${result.n}!`;}else msg="A fusão não produziu uma semente.";if(result){S.seeds[result.id]=(S.seeds[result.id]||0)+1;S.disc[result.id+"|normal"]=1;}toast(msg);const el=$("reveal");if(el){el.classList.remove("hidden");el.innerHTML=`<div class="fusion-reveal"><div class="fusion-result">${result?result.e:"💨"}</div><b>${esc(result?.n||"Sem resultado")}</b><p>${esc(msg)}</p><small>toque para fechar</small></div>`;el.onclick=()=>el.classList.add("hidden");}updateUI();save();if(role==="host")publishSharedState();if(role==="host"&&from!=="host")reply(from,{t:"fusionResult",result:result?{e:result.e,n:result.n,r:result.r}:null,msg});else if(role==="host")broadcast({t:"fusionResult",result:result?{e:result.e,n:result.n,r:result.r}:null,msg});return true;}
  function renderFusion(){const kind=$("fusionKind")?.value||"fruit",ids=kind==="seed"?Object.keys(S.seeds).filter(k=>S.seeds[k]>0&&CROPS[k]&&cropUnlocked(CROPS[k])):[...new Set(Object.keys(S.items).map(k=>parseKey(k).c))].filter(k=>have(k)>0&&CROPS[k]&&cropUnlocked(CROPS[k])),options=ids.map(id=>`<option value="${id}">${CROPS[id].e} ${CROPS[id].n} · x${kind==="seed"?S.seeds[id]:have(id)}</option>`).join("");$("tab-lab").innerHTML=`<h3>🧪 Laboratório de fusão</h3><p class="hint">Escolha duas frutas ou duas sementes. Não é permitido misturar uma fruta com uma semente. Os dois ingredientes são consumidos em qualquer resultado.</p><label>Tipo<select id="fusionKind"><option value="fruit" ${kind==="fruit"?"selected":""}>🍓 Duas frutas</option><option value="seed" ${kind==="seed"?"selected":""}>🌱 Duas sementes</option></select></label><div class="fusion-selects"><label>Ingrediente A<select id="fusionA">${options}</select></label><label>Ingrediente B<select id="fusionB">${options}</select></label></div><button class="primary" data-a="fuse" ${ids.length<2?"disabled":""}>🧬 Fundir</button><p class="hint">Resultados: falha, semente exata de A, semente exata de B, melhoria acima do valor somado ou híbrida. Ingredientes comuns não podem produzir míticas por melhoria.</p><p>📚 Combinações diferentes descobertas: <b>${S.fusionDiscoveries||0}</b>/100</p><div class="prog"><i style="width:${Math.min(100,S.fusionDiscoveries||0)}%"></i></div>`;$("fusionKind")?.addEventListener("change",renderFusion);}
  actions.fuse=()=>{if(role==="client"){const kind=$("fusionKind")?.value||"fruit";return sendRoomCommand("fusion",{kind,a:$("fusionA")?.value,b:$("fusionB")?.value});}doFusion();};
  actions.vendorBuy=actions.vendorBuy||(()=>{});actions.evilDeal=actions.evilDeal||(()=>{});
  const handleBeforeVendorPackets=handle;
  handle=function(m){
    if(m&&m.t==="vendorSpawn"&&role==="client"){activeVendor=m.vendor||null;showVendorButton();return;}
    if(m&&m.t==="vendorGone"&&role==="client"){activeVendor=null;hideVendorButton();closeVendor();return;}
    if(m&&m.t==="vendorOpen"&&role==="client"){openVendor();return;}
    handleBeforeVendorPackets(m);
  };
  // All rarity eggs and pet slots are controlled by player level; pets grant only currently unlocked seeds.
  const updateUIV9Base=updateUI;updateUI=function(){updateUIV9Base();renderPetBuddies();};

  // Integração visual dos biomas e informações dos novos sistemas.
  applyBiomeTheme(S.activeBiome);

  const renderPlayersBase=renderPlayers;
  renderPlayers=function(){
    const list=Object.entries(players), rich=Math.max(...list.map(([,p])=>p.coins||0));
    $("players").innerHTML=list.map(([,p])=>`<li style="--c:${p.color}">${(p.coins||0)>=rich&&list.length>1?"👑 ":""}${esc(p.name)} ${p.title?`[${esc(p.title)}]`:""} · Nv ${p.lv||1} · 💰${money(p.coins||0)} · 🧺${p.hv||0}</li>`).join("");
  };
  // A cada três segundos, atualiza também o título escolhido no placar.
  ensureMissions(); ensureWeeklyMissions(); checkAchievements(); updateUI(); renderFarm();

  // ===== Tutorial interativo de primeira visita =====
  const TUTORIAL_STEPS=[
    ["🌻 Sua fazenda","A fazenda começa em 3×3. Clique em um espaço vazio para plantar a semente selecionada. Clique em uma planta madura para colher."],
    ["🌱 Sementes e plantio","Compre sementes na Loja, escolha uma na barra abaixo da fazenda e clique no canteiro vazio. O plantio é manual."],
    ["⏳ Crescimento","Cada planta tem um tempo próprio. Acompanhe o estágio e a barra de crescimento. Irrigadores, clima, habilidades e rebirth podem acelerar o processo."],
    ["🧺 Colheita e Pegar tudo","Clique numa planta pronta para colher individualmente ou use Pegar tudo para colher todas as plantas maduras. Plantas ainda crescendo não são afetadas."],
    ["🛍️ Loja e raridades","A Loja mantém abas separadas por raridade e ordena cada aba do menor para o maior preço. Os botões x1, x5, x10 e x25 mostram o total antes da compra."],
    ["🎒 Mochila","A Mochila guarda frutas colhidas, mutações e sementes. Você pode vender frutas individualmente ou usar Vender tudo."],
    ["📦 Encomendas","Encomendas pedem frutas específicas e pagam mais que a venda direta. Comprar faltantes verifica frutas, sementes e plantas na horta para não comprar sementes repetidas."],
    ["🧭 Missões","Missões propõem objetivos de plantio, colheita, mutações, vendas, encomendas, biomas e pets. Resgate as recompensas quando completar os requisitos."],
    ["🧪 Fertilizantes e oficina","Compre fertilizantes na oficina, escolha o fertilizante e clique numa planta válida para aplicar. Cada item consome uma unidade e mostra o efeito aplicado."],
    ["💧 Irrigadores","Compre irrigadores na oficina e coloque-os em espaços vazios ou sobre plantas. Eles aceleram o crescimento de plantas próximas."],
    ["🌳 Habilidades","Você recebe pontos de habilidade ao subir de nível. Cada habilidade tem até 10 níveis e oferece efeitos reais de economia, mutações, crescimento, pets ou encomendas."],
    ["🗺️ Biomas","Desbloqueie biomas com nível e moedas. Alguns biomas permitem plantar sementes exclusivas e oferecem condições especiais."],
    ["🌦️ Clima e eventos","Chuva, tempestade, neve, neblina, arco-íris, meteoros e eventos sazonais afetam o crescimento e as mutações. O aviso do topo mostra quando vem o próximo acontecimento."],
    ["🔥 Fruta em alta","Periodicamente, uma fruta recebe preço de venda aumentado. Veja a fruta em alta no topo ou no painel de Mercado antes de vender."],
    ["✨ Mutações","Dourada, Arco-íris, Congelada, Elétrica e Gigante mudam a aparência e o valor da fruta. A Gigante vale exatamente 1,50× antes dos outros bônus."],
    ["🧬 Vendedores itinerantes","O comerciante bom aparece com mais frequência e vende frutas com desconto. Clique no vendedor que aparecer para ver seu estoque."],
    ["😈 Comerciante maligno","O comerciante maligno oferece uma aposta paga: há 40% de chance de recompensa boa e 60% de chance de uma fruta comum de baixo valor. Leia o risco antes de aceitar."],
    ["🐾 Pets","Compre ovos, choque pets e equipe-os nos espaços liberados pelo seu nível. Pets podem colher, encontrar sementes, acelerar plantas ou ajudar com mutações."],
    ["🥚 Ovos e raridades","Existem dez categorias de ovos e pets. Cada ovo favorece sua raridade, mas pode ter chances menores de outras categorias. As probabilidades são exibidas antes da compra."],
    ["🧪 Laboratório de fusão","Misture duas frutas ou duas sementes do mesmo tipo. Os dois ingredientes são consumidos. O resultado pode falhar, devolver A, devolver B, melhorar acima da soma de valores ou criar uma híbrida."],
    ["♻️ Rebirth","Rebirth reinicia a temporada: dinheiro, nível, sementes, frutas, plantas, pets, habilidades, encomendas, biomas e expansões são perdidos. Você mantém os rebirths e os bônus permanentes: +3% vendas, +5% XP e +2% crescimento por rebirth."],
    ["👥 Multiplayer","Digite seu nome antes de criar ou entrar numa sala. O host cria a fazenda compartilhada. Até 10 jogadores podem participar, comprar sementes e colaborar no mesmo progresso."],
    ["⚙️ Configurações","Ajuste música e efeitos sonoros, volume, animações e tela cheia. Você também pode exportar seu progresso e reabrir este tutorial depois. Boa colheita!"]
  ];
  let tutorialIndex=0;
  function renderTutorialStep(){const modal=$("tutorialModal"),step=TUTORIAL_STEPS[tutorialIndex];if(!modal||!step)return;$("tutorialStepLabel").textContent=`ETAPA ${tutorialIndex+1} DE ${TUTORIAL_STEPS.length}`;$("tutorialTitle").textContent=step[0];$("tutorialBody").innerHTML=`<p>${step[1]}</p>`;$("tutorialProgress").style.width=`${(tutorialIndex+1)/TUTORIAL_STEPS.length*100}%`;$("tutorialPrev").disabled=tutorialIndex===0;$("tutorialNext").textContent=tutorialIndex===TUTORIAL_STEPS.length-1?"Concluir":"Próximo";}
  function closeTutorial(completed=true){const modal=$("tutorialModal");modal?.classList.add("hidden");if(completed){S.tutorialSeen=true;save();}}
  function openTutorial(){const modal=$("tutorialModal");if(!modal)return;tutorialIndex=0;renderTutorialStep();modal.classList.remove("hidden");}
  $("tutorialNext")?.addEventListener("click",()=>{if(tutorialIndex<TUTORIAL_STEPS.length-1){tutorialIndex++;renderTutorialStep();}else closeTutorial(true);});
  $("tutorialPrev")?.addEventListener("click",()=>{if(tutorialIndex>0){tutorialIndex--;renderTutorialStep();}});
  $("tutorialSkip")?.addEventListener("click",()=>closeTutorial(true));
  $("tutorialClose")?.addEventListener("click",()=>closeTutorial(true));
  actions.tutorial=()=>openTutorial();
  // A primeira visita só abre o tutorial depois que todos os sistemas e handlers existem.
  if(!S.tutorialSeen){setTimeout(()=>{if(!S.tutorialSeen)openTutorial();},1100);}

})();
