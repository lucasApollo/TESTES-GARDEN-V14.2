/* Localization layer — SUPREMA v16.0. Translates fixed interface labels and common notices. */
(() => {
  "use strict";
  const STORAGE_KEY = "gag-language-v16";
  const DICTIONARY = {
    en: {
      "Abrir menu":"Open menu", "Loja":"Shop", "Mochila":"Backpack", "Eventos":"Events",
      "Encomendas":"Orders", "Missões":"Missions", "Enciclopédia":"Encyclopedia", "Biomas":"Biomes",
      "Pets":"Pets", "Habilidades":"Skills", "Rebirth":"Rebirth", "Oficina":"Workshop",
      "Multiplayer":"Multiplayer", "Configurações":"Settings", "Criar sala":"Create room",
      "Entrar em sala":"Join room", "Conectar player":"Connect player", "Seu nome (obrigatório para criar ou entrar)":"Your name (required to create or join)",
      "Código da sala:":"Room code:", "Copiar":"Copy", "Sair da sala":"Leave room", "Participantes":"Players",
      "Mensagem...":"Message...", "Enviar":"Send", "Efeitos sonoros":"Sound effects", "Modo escuro":"Dark mode",
      "Reduzir animações":"Reduce animations", "Música de fundo (em loop)":"Background music (loop)",
      "Volume da música":"Music volume", "Seu player de música":"Your music player",
      "Plataforma para pesquisar":"Search platform", "Nome da música ou artista":"Song or artist name",
      "Pesquisar":"Search", "Coloque o link da sua playlist/música":"Paste your playlist/song link",
      "Conectar player":"Connect player", "Desconectar":"Disconnect", "Exportar progresso":"Export progress",
      "Importar":"Import", "Idioma do jogo":"Game language", "Progresso salvo automaticamente":"Progress saved automatically",
      "Começar novo jogo":"Start a new game", "Apagar progresso":"Delete progress", "Pegar tudo":"Harvest all",
      "Vender tudo":"Sell all", "Expandir":"Expand", "Tela cheia":"Fullscreen", "Crescendo":"Growing",
      "Pronta para colher":"Ready to harvest", "Nenhuma semente.":"No seeds.", "Vazia.":"Empty.",
      "Ainda não houve compras registradas.":"No purchases have been recorded yet.", "Ainda não houve vendas nesta sala.":"No sales in this room yet.",
      "Salvar configuração neste navegador":"Save settings in this browser", "Limpar":"Clear", "Salvar":"Save",
      "Carregar":"Load", "Excluir":"Delete", "Solo pobre":"Poor soil", "Solo comum":"Common soil",
      "Solo fértil":"Fertile soil", "Solo rico":"Rich soil", "Solo lendário":"Legendary soil",
      "Melhorar solo":"Upgrade soil", "Canteiro":"Plot", "Pesquisar pelo nome":"Search by name"
    },
    es: {
      "Abrir menu":"Abrir menú", "Loja":"Tienda", "Mochila":"Mochila", "Eventos":"Eventos",
      "Encomendas":"Pedidos", "Missões":"Misiones", "Enciclopédia":"Enciclopedia", "Biomas":"Biomas",
      "Pets":"Mascotas", "Habilidades":"Habilidades", "Rebirth":"Renacimiento", "Oficina":"Taller",
      "Multiplayer":"Multijugador", "Configurações":"Configuración", "Criar sala":"Crear sala",
      "Entrar em sala":"Entrar en una sala", "Conectar player":"Conectar jugador", "Seu nome (obrigatório para criar ou entrar)":"Tu nombre (obligatorio para crear o entrar)",
      "Código da sala:":"Código de sala:", "Copiar":"Copiar", "Sair da sala":"Salir de la sala", "Participantes":"Participantes",
      "Mensagem...":"Mensaje...", "Enviar":"Enviar", "Efeitos sonoros":"Efectos de sonido", "Modo escuro":"Modo oscuro",
      "Reduzir animações":"Reducir animaciones", "Música de fundo (em loop)":"Música de fondo (en bucle)",
      "Volume da música":"Volumen de música", "Seu player de música":"Tu reproductor de música",
      "Plataforma para pesquisar":"Plataforma de búsqueda", "Nome da música ou artista":"Nombre de canción o artista",
      "Pesquisar":"Buscar", "Coloque o link da sua playlist/música":"Pega el enlace de tu lista/canción",
      "Conectar player":"Conectar reproductor", "Desconectar":"Desconectar", "Exportar progresso":"Exportar progreso",
      "Importar":"Importar", "Idioma do jogo":"Idioma del juego", "Progresso salvo automaticamente":"Progreso guardado automáticamente",
      "Começar novo jogo":"Empezar una partida nueva", "Apagar progresso":"Borrar progreso", "Pegar tudo":"Cosechar todo",
      "Vender tudo":"Vender todo", "Expandir":"Expandir", "Tela cheia":"Pantalla completa", "Crescendo":"Creciendo",
      "Pronta para colher":"Lista para cosechar", "Nenhuma semente.":"No hay semillas.", "Vazia.":"Vacía.",
      "Ainda não houve compras registradas.":"Todavía no hay compras registradas.", "Ainda não houve vendas nesta sala.":"Todavía no hay ventas en esta sala.",
      "Salvar configuração neste navegador":"Guardar configuración en este navegador", "Limpar":"Limpiar", "Salvar":"Guardar",
      "Carregar":"Cargar", "Excluir":"Eliminar", "Solo pobre":"Suelo pobre", "Solo comum":"Suelo común",
      "Solo fértil":"Suelo fértil", "Solo rico":"Suelo rico", "Solo lendário":"Suelo legendario",
      "Melhorar solo":"Mejorar suelo", "Canteiro":"Parcela", "Pesquisar pelo nome":"Buscar por nombre"
    }
  };
  const originals = new WeakMap();
  let language = "pt";
  let applying = false;
  const normalize = value => String(value || "").replace(/\s+/g, " ").trim();
  function translateText(root = document) {
    if (applying) return;
    applying = true;
    try {
      const dictionary = DICTIONARY[language] || {};
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
          if (!node.nodeValue || !normalize(node.nodeValue)) return NodeFilter.FILTER_REJECT;
          const parent = node.parentElement;
          if (!parent || /^(SCRIPT|STYLE|TEXTAREA|INPUT|OPTION)$/i.test(parent.tagName)) return NodeFilter.FILTER_REJECT;
          return NodeFilter.FILTER_ACCEPT;
        }
      });
      const nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);
      for (const node of nodes) {
        const original = originals.has(node) ? originals.get(node) : node.nodeValue;
        originals.set(node, original);
        const key = normalize(original);
        const translated = dictionary[key];
        if (translated && node.nodeValue !== translated) node.nodeValue = translated;
        else if (!translated && node.nodeValue !== original) node.nodeValue = original;
      }
      if (root.querySelectorAll) {
        root.querySelectorAll("[placeholder], [title], [aria-label]").forEach(element => {
          for (const attribute of ["placeholder", "title", "aria-label"]) {
            if (!element.hasAttribute(attribute)) continue;
            const sourceKey = `data-gag-original-${attribute}`;
            if (!element.hasAttribute(sourceKey)) element.setAttribute(sourceKey, element.getAttribute(attribute));
            const original = element.getAttribute(sourceKey);
            element.setAttribute(attribute, dictionary[normalize(original)] || original);
          }
        });
      }
      document.documentElement.lang = language === "pt" ? "pt-BR" : language;
    } finally { applying = false; }
  }
  function setLanguage(value) {
    language = ["pt", "en", "es"].includes(value) ? value : "pt";
    try { localStorage.setItem(STORAGE_KEY, language); } catch (_) {}
    translateText(document);
    const select = document.getElementById("languageSelect");
    if (select && select.value !== language) select.value = language;
  }
  try { language = localStorage.getItem(STORAGE_KEY) || "pt"; } catch (_) {}
  if (!["pt", "en", "es"].includes(language)) language = "pt";
  document.addEventListener("DOMContentLoaded", () => translateText(document));
  const observer = new MutationObserver(records => {
    if (applying) return;
    for (const record of records) {
      if (record.type === "childList") record.addedNodes.forEach(node => {
        if (node.nodeType === Node.ELEMENT_NODE) translateText(node);
        else if (node.nodeType === Node.TEXT_NODE) translateText(node.parentElement || document);
      });
      else if (record.type === "characterData") translateText(record.target.parentElement || document);
    }
  });
  observer.observe(document.documentElement, { subtree: true, childList: true, characterData: true });
  document.getElementById("languageSelect")?.addEventListener("change", event => setLanguage(event.target.value));
  window.GAGI18N = Object.freeze({ setLanguage, getLanguage: () => language, t: key => (DICTIONARY[language] || {})[key] || key, apply: translateText });
  setLanguage(language);
})();
