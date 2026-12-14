// Catálogo central de culturas. Todos os grupos usam o mesmo formato de objeto.
(() => {
  "use strict";
  const base = [
  {
    "id": "carrot",
    "e": "🥕",
    "n": "Cenoura",
    "seed": 5,
    "sell": 8,
    "grow": 6000,
    "lv": 1,
    "r": "common"
  },
  {
    "id": "potato",
    "e": "🥔",
    "n": "Batata",
    "seed": 8,
    "sell": 14,
    "grow": 8000,
    "lv": 1,
    "r": "common"
  },
  {
    "id": "tomato",
    "e": "🍅",
    "n": "Tomate",
    "seed": 15,
    "sell": 42,
    "grow": 12000,
    "lv": 2,
    "r": "common"
  },
  {
    "id": "lettuce",
    "e": "🥬",
    "n": "Alface",
    "seed": 12,
    "sell": 36,
    "grow": 10000,
    "lv": 2,
    "r": "common"
  },
  {
    "id": "cucumber",
    "e": "🥒",
    "n": "Pepino",
    "seed": 25,
    "sell": 75,
    "grow": 15000,
    "lv": 3,
    "r": "uncommon"
  },
  {
    "id": "berry",
    "e": "🍓",
    "n": "Morango",
    "seed": 30,
    "sell": 95,
    "grow": 20000,
    "lv": 3,
    "r": "uncommon"
  },
  {
    "id": "grape",
    "e": "🍇",
    "n": "Uva",
    "seed": 40,
    "sell": 125,
    "grow": 20000,
    "lv": 4,
    "r": "uncommon"
  },
  {
    "id": "corn",
    "e": "🌽",
    "n": "Milho",
    "seed": 60,
    "sell": 210,
    "grow": 30000,
    "lv": 4,
    "r": "uncommon"
  },
  {
    "id": "eggplant",
    "e": "🍆",
    "n": "Berinjela",
    "seed": 55,
    "sell": 175,
    "grow": 25000,
    "lv": 5,
    "r": "uncommon"
  },
  {
    "id": "melon",
    "e": "🍉",
    "n": "Melancia",
    "seed": 150,
    "sell": 540,
    "grow": 50000,
    "lv": 5,
    "r": "rare"
  },
  {
    "id": "pepper",
    "e": "🫑",
    "n": "Pimentão",
    "seed": 90,
    "sell": 310,
    "grow": 32000,
    "lv": 6,
    "r": "rare"
  },
  {
    "id": "pumpkin",
    "e": "🎃",
    "n": "Abóbora",
    "seed": 100,
    "sell": 340,
    "grow": 35000,
    "lv": 7,
    "r": "rare"
  },
  {
    "id": "onion",
    "e": "🧅",
    "n": "Cebola",
    "seed": 130,
    "sell": 450,
    "grow": 40000,
    "lv": 8,
    "r": "rare"
  },
  {
    "id": "pineapple",
    "e": "🍍",
    "n": "Abacaxi",
    "seed": 220,
    "sell": 780,
    "grow": 55000,
    "lv": 10,
    "r": "epic"
  },
  {
    "id": "coconut",
    "e": "🥥",
    "n": "Coco",
    "seed": 350,
    "sell": 1300,
    "grow": 70000,
    "lv": 12,
    "r": "epic"
  },
  {
    "id": "broccoli",
    "e": "🥦",
    "n": "Brócolis",
    "seed": 450,
    "sell": 1700,
    "grow": 80000,
    "lv": 14,
    "r": "epic"
  },
  {
    "id": "avocado",
    "e": "🥑",
    "n": "Abacate",
    "seed": 600,
    "sell": 2400,
    "grow": 90000,
    "lv": 16,
    "r": "legendary"
  },
  {
    "id": "pitaya",
    "e": "🪷",
    "n": "Pitaya",
    "seed": 800,
    "sell": 3300,
    "grow": 100000,
    "lv": 18,
    "r": "legendary"
  },
  {
    "id": "coffee",
    "e": "☕",
    "n": "Café",
    "seed": 1000,
    "sell": 4200,
    "grow": 110000,
    "lv": 20,
    "r": "legendary"
  },
  {
    "id": "cacao",
    "e": "🍫",
    "n": "Cacau",
    "seed": 1500,
    "sell": 6500,
    "grow": 130000,
    "lv": 22,
    "r": "legendary"
  },
  {
    "id": "rainbowflower",
    "e": "🌈",
    "n": "Flor Arco-íris",
    "seed": 0,
    "sell": 2500,
    "grow": 90000,
    "lv": 1,
    "r": "special"
  },
  {
    "id": "mushroom",
    "e": "🍄",
    "n": "Cogumelo Mágico",
    "seed": 0,
    "sell": 3500,
    "grow": 100000,
    "lv": 1,
    "r": "special"
  },
  {
    "id": "goldapple",
    "e": "🍎",
    "n": "Maçã Dourada",
    "seed": 0,
    "sell": 5000,
    "grow": 120000,
    "lv": 1,
    "r": "special"
  },
  {
    "id": "crystal",
    "e": "💎",
    "n": "Flor de Cristal",
    "seed": 0,
    "sell": 7000,
    "grow": 150000,
    "lv": 1,
    "r": "special"
  },
  {
    "id": "dragon",
    "e": "🐲",
    "n": "Planta Dragão",
    "seed": 0,
    "sell": 20000,
    "grow": 200000,
    "lv": 1,
    "r": "special"
  },
  {
    "id": "moonflower",
    "e": "🌙",
    "n": "Flor da Lua",
    "seed": 2500,
    "sell": 12000,
    "grow": 180000,
    "lv": 25,
    "r": "mythic"
  },
  {
    "id": "starfruit",
    "e": "⭐",
    "n": "Fruta Estelar",
    "seed": 4000,
    "sell": 22000,
    "grow": 210000,
    "lv": 27,
    "r": "mythic"
  },
  {
    "id": "cosmicpumpkin",
    "e": "🪐",
    "n": "Abóbora Cósmica",
    "seed": 6500,
    "sell": 36000,
    "grow": 240000,
    "lv": 30,
    "r": "mythic"
  },
  {
    "id": "orange",
    "e": "🍊",
    "n": "Laranja",
    "seed": 180,
    "sell": 620,
    "grow": 48000,
    "lv": 9,
    "r": "rare"
  },
  {
    "id": "tangerine",
    "e": "🍊",
    "n": "Bergamota",
    "seed": 210,
    "sell": 720,
    "grow": 52000,
    "lv": 10,
    "r": "rare"
  },
  {
    "id": "kiwi",
    "e": "🥝",
    "n": "Kiwi",
    "seed": 280,
    "sell": 980,
    "grow": 60000,
    "lv": 11,
    "r": "epic"
  },
  {
    "id": "blackberry",
    "e": "🫐",
    "n": "Amora",
    "seed": 320,
    "sell": 1150,
    "grow": 65000,
    "lv": 12,
    "r": "epic"
  },
  {
    "id": "apple",
    "e": "🍎",
    "n": "Maçã",
    "seed": 240,
    "sell": 850,
    "grow": 58000,
    "lv": 10,
    "r": "rare"
  },
  {
    "id": "pear",
    "e": "🍐",
    "n": "Pera",
    "seed": 260,
    "sell": 920,
    "grow": 60000,
    "lv": 11,
    "r": "rare"
  },
  {
    "id": "banana",
    "e": "🍌",
    "n": "Banana",
    "seed": 300,
    "sell": 1050,
    "grow": 62000,
    "lv": 12,
    "r": "epic"
  },
  {
    "id": "cherry",
    "e": "🍒",
    "n": "Cereja",
    "seed": 380,
    "sell": 1450,
    "grow": 70000,
    "lv": 14,
    "r": "epic"
  },
  {
    "id": "peach",
    "e": "🍑",
    "n": "Pêssego",
    "seed": 420,
    "sell": 1600,
    "grow": 75000,
    "lv": 15,
    "r": "epic"
  },
  {
    "id": "lemon",
    "e": "🍋",
    "n": "Limão",
    "seed": 160,
    "sell": 560,
    "grow": 45000,
    "lv": 8,
    "r": "rare"
  },
  {
    "id": "papaya",
    "e": "🧡",
    "n": "Mamão",
    "seed": 500,
    "sell": 1900,
    "grow": 82000,
    "lv": 16,
    "r": "epic"
  },
  {
    "id": "mango",
    "e": "🥭",
    "n": "Manga",
    "seed": 650,
    "sell": 2500,
    "grow": 90000,
    "lv": 18,
    "r": "legendary"
  },
  {
    "id": "watermelongold",
    "e": "🍈",
    "n": "Melão Dourado",
    "seed": 1200,
    "sell": 5200,
    "grow": 115000,
    "lv": 22,
    "r": "legendary"
  },
  {
    "id": "dragonfruit",
    "e": "🐉",
    "n": "Fruta-dragão",
    "seed": 1800,
    "sell": 8000,
    "grow": 140000,
    "lv": 25,
    "r": "mythic"
  },
  {
    "id": "blueberry",
    "e": "🫐",
    "n": "Mirtilo",
    "seed": 550,
    "sell": 2100,
    "grow": 85000,
    "lv": 17,
    "r": "epic"
  },
  {
    "id": "raspberry",
    "e": "🍇",
    "n": "Framboesa",
    "seed": 460,
    "sell": 1750,
    "grow": 78000,
    "lv": 15,
    "r": "epic"
  },
  {
    "id": "starberry",
    "e": "🌟",
    "n": "Morango Estelar",
    "seed": 3200,
    "sell": 16000,
    "grow": 190000,
    "lv": 28,
    "r": "mythic"
  },
  {
    "id": "cloudberry",
    "e": "☁️",
    "n": "Amora Celeste",
    "seed": 4200,
    "sell": 21000,
    "grow": 210000,
    "lv": 30,
    "r": "mythic"
  },
  {
    "id": "fireapple",
    "e": "🔥",
    "n": "Maçã Flamejante",
    "seed": 5000,
    "sell": 26000,
    "grow": 225000,
    "lv": 32,
    "r": "mythic"
  },
  {
    "id": "moonmelon",
    "e": "🌕",
    "n": "Melancia Lunar",
    "seed": 5800,
    "sell": 31000,
    "grow": 235000,
    "lv": 34,
    "r": "mythic"
  },
  {
    "id": "cactusfruit",
    "e": "🌵",
    "n": "Fruta de Cacto",
    "seed": 2200,
    "sell": 11000,
    "grow": 130000,
    "lv": 28,
    "r": "legendary"
  },
  {
    "id": "datefruit",
    "e": "🌴",
    "n": "Tâmara do Deserto",
    "seed": 2600,
    "sell": 14000,
    "grow": 145000,
    "lv": 30,
    "r": "mythic"
  },
  {
    "id": "sunmelon",
    "e": "☀️",
    "n": "Melão Solar",
    "seed": 3200,
    "sell": 19000,
    "grow": 170000,
    "lv": 34,
    "r": "mythic"
  },
  {
    "id": "coralberry",
    "e": "🪸",
    "n": "Fruta Coral",
    "seed": 4500,
    "sell": 23000,
    "grow": 180000,
    "lv": 33,
    "r": "mythic"
  },
  {
    "id": "pearlmelon",
    "e": "🫧",
    "n": "Melão Pérola",
    "seed": 5500,
    "sell": 30000,
    "grow": 210000,
    "lv": 38,
    "r": "mythic"
  },
  {
    "id": "seagrape",
    "e": "🌿",
    "n": "Uva do Mar",
    "seed": 3800,
    "sell": 18000,
    "grow": 160000,
    "lv": 32,
    "r": "legendary"
  },
  {
    "id": "emberberry",
    "e": "🔥",
    "n": "Fruta de Brasa",
    "seed": 6200,
    "sell": 31000,
    "grow": 220000,
    "lv": 38,
    "r": "mythic"
  },
  {
    "id": "lavatomato",
    "e": "🌋",
    "n": "Tomate Vulcânico",
    "seed": 7000,
    "sell": 35000,
    "grow": 230000,
    "lv": 40,
    "r": "mythic"
  },
  {
    "id": "obsidianpumpkin",
    "e": "🖤",
    "n": "Abóbora Obsidiana",
    "seed": 9000,
    "sell": 50000,
    "grow": 260000,
    "lv": 43,
    "r": "mythic"
  },
  {
    "id": "pixieflower",
    "e": "🌸",
    "n": "Flor Encantada",
    "seed": 7500,
    "sell": 42000,
    "grow": 240000,
    "lv": 42,
    "r": "mythic"
  },
  {
    "id": "fairyberry",
    "e": "🧚",
    "n": "Fruta das Fadas",
    "seed": 10000,
    "sell": 62000,
    "grow": 280000,
    "lv": 45,
    "r": "mythic"
  },
  {
    "id": "faemushroom",
    "e": "🍄",
    "n": "Cogumelo Feérico",
    "seed": 6500,
    "sell": 35000,
    "grow": 230000,
    "lv": 40,
    "r": "mythic"
  },
  {
    "id": "snowpea",
    "e": "🫛",
    "n": "Ervilha da Neve",
    "seed": 5000,
    "sell": 28000,
    "grow": 210000,
    "lv": 38,
    "r": "legendary"
  },
  {
    "id": "frostberry",
    "e": "❄️",
    "n": "Amora Congelada",
    "seed": 8500,
    "sell": 50000,
    "grow": 270000,
    "lv": 45,
    "r": "mythic"
  },
  {
    "id": "icemelon",
    "e": "🧊",
    "n": "Melão de Gelo",
    "seed": 9500,
    "sell": 59000,
    "grow": 290000,
    "lv": 48,
    "r": "mythic"
  },
  {
    "id": "acaciaberry",
    "e": "🫐",
    "n": "Amora da Savana",
    "seed": 5200,
    "sell": 27000,
    "grow": 205000,
    "lv": 36,
    "r": "mythic"
  },
  {
    "id": "baobabfruit",
    "e": "🌳",
    "n": "Fruta Baobá",
    "seed": 6100,
    "sell": 33000,
    "grow": 225000,
    "lv": 38,
    "r": "mythic"
  },
  {
    "id": "sunlionmelon",
    "e": "🦁",
    "n": "Melão do Leão",
    "seed": 7200,
    "sell": 39000,
    "grow": 245000,
    "lv": 40,
    "r": "mythic"
  },
  {
    "id": "crystalberry",
    "e": "🔮",
    "n": "Amora de Cristal",
    "seed": 8800,
    "sell": 48000,
    "grow": 255000,
    "lv": 43,
    "r": "mythic"
  },
  {
    "id": "geodemelon",
    "e": "💠",
    "n": "Melão Geodo",
    "seed": 10500,
    "sell": 62000,
    "grow": 285000,
    "lv": 46,
    "r": "mythic"
  },
  {
    "id": "glowmushroom",
    "e": "✨",
    "n": "Cogumelo Luminoso",
    "seed": 7900,
    "sell": 44000,
    "grow": 250000,
    "lv": 44,
    "r": "mythic"
  },
  {
    "id": "sugarberry",
    "e": "🍬",
    "n": "Amora Açucarada",
    "seed": 11000,
    "sell": 65000,
    "grow": 275000,
    "lv": 47,
    "r": "mythic"
  },
  {
    "id": "gumdropfruit",
    "e": "🍭",
    "n": "Fruta de Bala",
    "seed": 12500,
    "sell": 76000,
    "grow": 300000,
    "lv": 49,
    "r": "mythic"
  },
  {
    "id": "cottoncandyflower",
    "e": "🍡",
    "n": "Flor Algodão-doce",
    "seed": 14000,
    "sell": 90000,
    "grow": 320000,
    "lv": 50,
    "r": "mythic"
  },
  {
    "id": "cloudpear",
    "e": "🍐",
    "n": "Pera das Nuvens",
    "seed": 15500,
    "sell": 98000,
    "grow": 330000,
    "lv": 50,
    "r": "mythic"
  },
  {
    "id": "auroragrape",
    "e": "🌌",
    "n": "Uva Aurora",
    "seed": 17000,
    "sell": 112000,
    "grow": 340000,
    "lv": 50,
    "r": "mythic"
  },
  {
    "id": "skyblossom",
    "e": "🌠",
    "n": "Flor Celeste",
    "seed": 18500,
    "sell": 125000,
    "grow": 350000,
    "lv": 50,
    "r": "mythic"
  },
  {
    "id": "junglefig",
    "e": "🪴",
    "n": "Figo da Selva",
    "seed": 15000,
    "sell": 94000,
    "grow": 325000,
    "lv": 49,
    "r": "mythic"
  },
  {
    "id": "vineberry",
    "e": "🌿",
    "n": "Amora Trepadeira",
    "seed": 16500,
    "sell": 108000,
    "grow": 340000,
    "lv": 50,
    "r": "mythic"
  },
  {
    "id": "elderflower",
    "e": "🌼",
    "n": "Flor Ancestral",
    "seed": 18000,
    "sell": 119000,
    "grow": 350000,
    "lv": 50,
    "r": "mythic"
  },
  {
    "id": "ghostberry",
    "e": "👻",
    "n": "Fruta Fantasma",
    "seed": 16000,
    "sell": 103000,
    "grow": 330000,
    "lv": 49,
    "r": "mythic"
  },
  {
    "id": "swamppear",
    "e": "🟢",
    "n": "Pera do Pântano",
    "seed": 17500,
    "sell": 115000,
    "grow": 345000,
    "lv": 50,
    "r": "mythic"
  },
  {
    "id": "bogmushroom",
    "e": "🍄",
    "n": "Cogumelo Sombrio",
    "seed": 19500,
    "sell": 132000,
    "grow": 360000,
    "lv": 50,
    "r": "mythic"
  }
];
  const end = [
  {
    "id": "nebula_peach",
    "e": "🍑",
    "n": "Pêssego Nebuloso",
    "baseSeed": 20500,
    "lv": 50,
    "r": "mythic",
    "grow": 480000
  },
  {
    "id": "solar_berry",
    "e": "🌞",
    "n": "Amora Solar",
    "baseSeed": 21500,
    "lv": 50,
    "r": "mythic",
    "grow": 480000
  },
  {
    "id": "galaxy_pear",
    "e": "🌌",
    "n": "Pera Galáctica",
    "baseSeed": 22500,
    "lv": 50,
    "r": "mythic",
    "grow": 480000
  },
  {
    "id": "prism_melon",
    "e": "🔷",
    "n": "Melão Prisma",
    "baseSeed": 23500,
    "lv": 50,
    "r": "mythic",
    "grow": 480000
  },
  {
    "id": "void_grape",
    "e": "🕳️",
    "n": "Uva do Vazio",
    "baseSeed": 24500,
    "lv": 50,
    "r": "mythic",
    "grow": 480000
  },
  {
    "id": "nova_apple",
    "e": "💫",
    "n": "Maçã Nova",
    "baseSeed": 25500,
    "lv": 50,
    "r": "mythic",
    "grow": 480000
  },
  {
    "id": "comet_cherry",
    "e": "☄️",
    "n": "Cereja Cometa",
    "baseSeed": 26500,
    "lv": 50,
    "r": "mythic",
    "grow": 480000
  },
  {
    "id": "eclipse_plum",
    "e": "🌑",
    "n": "Ameixa Eclipse",
    "baseSeed": 27500,
    "lv": 50,
    "r": "mythic",
    "grow": 480000
  },
  {
    "id": "nebula_orange",
    "e": "🪐",
    "n": "Laranja Nebulosa",
    "baseSeed": 28500,
    "lv": 50,
    "r": "mythic",
    "grow": 480000
  },
  {
    "id": "stardust_fig",
    "e": "✨",
    "n": "Figo Estelar",
    "baseSeed": 29500,
    "lv": 50,
    "r": "mythic",
    "grow": 480000
  },
  {
    "id": "infinity_berry",
    "e": "♾️",
    "n": "Amora Infinita",
    "baseSeed": 30500,
    "lv": 50,
    "r": "mythic",
    "grow": 480000
  },
  {
    "id": "astral_coconut",
    "e": "🥥",
    "n": "Coco Astral",
    "baseSeed": 31500,
    "lv": 50,
    "r": "mythic",
    "grow": 480000
  }
];
  const ascended = [
  {
    "id": "aurora_melon",
    "e": "🌌",
    "n": "Melão Aurora",
    "baseSeed": 32300,
    "r": "celestial",
    "rebirthRequired": 6,
    "lv": 50,
    "grow": 540000
  },
  {
    "id": "starlight_peach",
    "e": "🌠",
    "n": "Pêssego Estelar",
    "baseSeed": 33100,
    "r": "celestial",
    "rebirthRequired": 6,
    "lv": 50,
    "grow": 540000
  },
  {
    "id": "comet_berry",
    "e": "☄️",
    "n": "Amora Cometa",
    "baseSeed": 33900,
    "r": "celestial",
    "rebirthRequired": 6,
    "lv": 50,
    "grow": 540000
  },
  {
    "id": "divine_citrus",
    "e": "🍊",
    "n": "Cítrico Divino",
    "baseSeed": 34700,
    "r": "divine",
    "rebirthRequired": 7,
    "lv": 50,
    "grow": 540000
  },
  {
    "id": "sun_crown_apple",
    "e": "🍎",
    "n": "Maçã Coroa Solar",
    "baseSeed": 35500,
    "r": "divine",
    "rebirthRequired": 7,
    "lv": 50,
    "grow": 540000
  },
  {
    "id": "blessed_dragonfruit",
    "e": "🐉",
    "n": "Fruta-dragão Abençoada",
    "baseSeed": 36300,
    "r": "divine",
    "rebirthRequired": 7,
    "lv": 50,
    "grow": 540000
  },
  {
    "id": "titan_watermelon",
    "e": "🍉",
    "n": "Melancia Titânica",
    "baseSeed": 37100,
    "r": "supreme",
    "rebirthRequired": 8,
    "lv": 50,
    "grow": 540000
  },
  {
    "id": "royal_pomegranate",
    "e": "👑",
    "n": "Romã Real",
    "baseSeed": 37900,
    "r": "supreme",
    "rebirthRequired": 8,
    "lv": 50,
    "grow": 540000
  },
  {
    "id": "crown_coconut",
    "e": "🥥",
    "n": "Coco da Coroa",
    "baseSeed": 38700,
    "r": "supreme",
    "rebirthRequired": 8,
    "lv": 50,
    "grow": 540000
  },
  {
    "id": "void_mango",
    "e": "🥭",
    "n": "Manga do Vazio",
    "baseSeed": 39500,
    "r": "secret",
    "rebirthRequired": 9,
    "lv": 50,
    "grow": 540000
  },
  {
    "id": "genesis_fruit",
    "e": "🌌",
    "n": "Fruta Gênesis",
    "baseSeed": 40300,
    "r": "secret",
    "rebirthRequired": 9,
    "lv": 50,
    "grow": 540000
  },
  {
    "id": "eternity_berry",
    "e": "♾️",
    "n": "Amora da Eternidade",
    "baseSeed": 41100,
    "r": "secret",
    "rebirthRequired": 9,
    "lv": 50,
    "grow": 540000
  }
];
  const biomeMap = {desert:["cactusfruit","datefruit","sunmelon"],ocean:["coralberry","pearlmelon","seagrape"],volcano:["emberberry","lavatomato","obsidianpumpkin"],enchanted:["pixieflower","fairyberry","faemushroom"],winter:["snowpea","frostberry","icemelon"],savanna:["acaciaberry","baobabfruit","sunlionmelon"],crystal:["crystalberry","geodemelon","glowmushroom"],candy:["sugarberry","gumdropfruit","cottoncandyflower"],sky:["cloudpear","auroragrape","skyblossom"],jungle:["junglefig","vineberry","elderflower"],marsh:["ghostberry","swamppear","bogmushroom"]};
  window.GAG_CROP_DATA = Object.freeze({ base, end, ascended, biomeMap });
})();
