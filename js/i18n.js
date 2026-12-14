/* Localization layer — SUPREMA v16.2. Applies to static and dynamically rendered interface text. */
(() => {
  "use strict";
  const STORAGE_KEY = "gag-language-v16";
  const DICTIONARY = {
    en: {
      "Abrir menu":"Open menu", "Fazenda":"Farm", "Objetivos":"Goals", "Descobertas":"Discoveries", "Progressão":"Progression", "Comunidade":"Community", "Preferências":"Preferences",
      "Loja":"Shop", "Mochila":"Backpack", "Eventos":"Events", "Encomendas":"Orders", "Missões":"Missions", "Enciclopédia":"Encyclopedia", "Biomas":"Biomes",
      "Pets":"Pets", "Habilidades":"Skills", "Rebirth":"Rebirth", "Oficina":"Workshop", "Configurações":"Settings", "Criar sala":"Create room",
      "Entrar em sala":"Join room", "Conectar player":"Connect player", "Seu nome (obrigatório para criar ou entrar)":"Your name (required to create or join)",
      "Digite seu nome":"Enter your name", "Código da sala:":"Room code:", "Copiar":"Copy", "Sair da sala":"Leave room", "Participantes":"Players",
      "Mensagem...":"Message...", "Enviar":"Send", "Jogando sozinho":"Playing solo", "Todos compartilham saldo, sementes, colheitas, melhorias e canteiro. O host mantém a sala aberta.":"Everyone shares coins, seeds, harvests, upgrades and plots. The host keeps the room open.",
      "Efeitos sonoros":"Sound effects", "Modo escuro":"Dark mode", "Reduzir animações":"Reduce animations", "Música de fundo (em loop)":"Background music (loop)",
      "Volume da música":"Music volume", "Volume dos efeitos":"Sound effects volume", "Sons ambientes de fazenda":"Farm ambience", "Trilha original por clima":"Original weather soundtrack",
      "Automática (hora do dia)":"Automatic (time of day)", "Amanhecer":"Dawn", "Chuva tranquila":"Gentle rain", "Noite estrelada":"Starry night", "Jardim calmo":"Peaceful garden",
      "Seu player de música":"Your music player", "Música, álbum ou artista":"Song, album or artist", "Digite o nome da música, álbum ou artista":"Enter a song, album or artist", "Digite uma busca para encontrar músicas.":"Enter a search to find music.", "Ouvir prévia":"Play preview", "Nenhuma faixa selecionada":"No track selected", "Plataforma para pesquisar":"Search platform", "Nome da música ou artista":"Song or artist name", "Pesquisar":"Search",
      "Coloque o link da sua playlist/música":"Paste your playlist/song link", "Conectar player":"Connect player", "Desconectar":"Disconnect", "Exportar progresso":"Export progress",
      "Importar":"Import", "Idioma do jogo":"Game language", "Progresso salvo automaticamente":"Progress saved automatically", "Começar novo jogo":"Start a new game", "Apagar progresso":"Delete progress",
      "Pegar tudo":"Harvest all", "Vender tudo":"Sell all", "Expandir":"Expand", "Tela cheia":"Fullscreen", "Crescendo":"Growing", "Pronta para colher":"Ready to harvest",
      "Nenhuma semente.":"No seeds.", "Vazia.":"Empty.", "Salvar configuração neste navegador":"Save settings in this browser", "Limpar":"Clear", "Salvar":"Save", "Carregar":"Load", "Excluir":"Delete",
      "Solo pobre":"Poor soil", "Solo comum":"Common soil", "Solo fértil":"Fertile soil", "Solo rico":"Rich soil", "Solo lendário":"Legendary soil", "Melhorar solo":"Upgrade soil", "Canteiro":"Plot",
      "Pesquisar pelo nome":"Search by name", "Colheita":"Harvest", "Sementes":"Seeds", "Frutas":"Fruits", "Fertilizantes":"Fertilizers", "Comprar":"Buy", "Melhorar":"Upgrade", "Requisitos":"Requirements",
      "Bônus permanentes acumulados":"Permanent bonuses", "Seus pets":"Your pets", "Ovos disponíveis":"Available eggs", "Catálogo de companheiros":"Companion collection", "Equipar":"Equip", "Desequipar":"Unequip",
      "Você ainda não tem pets.":"You don't have any pets yet.", "Nenhum participante conectado.":"No players connected.", "Fazenda compartilhada":"Shared farm", "Apenas o host":"Host only", "Somente o host":"Host only",
      "Recusar":"Decline", "Aceitar":"Accept", "Rejeitar":"Reject", "Sem prazo de expiração":"No expiration time", "Você pode recusar qualquer encomenda sem penalidade.":"You can decline any order without a penalty.",
      "Meta de hoje:":"Today's goal:", "Nv":"Lv", "Próximo evento em":"Next event in", "Sol":"Sunny", "Chuva":"Rain", "Tempestade":"Storm", "Neve":"Snow", "Neblina":"Fog",
      "Bem-vindo de volta!":"Welcome back!", "Continuar jogando":"Continue playing", "Enquanto você estava fora":"While you were away", "Cancelar":"Cancel", "Aplicar":"Apply", "Volte amanhã":"Come back tomorrow", "Girar grátis":"Free spin",
      "Digite um nome para este save.":"Enter a name for this save.", "Salvar neste espaço":"Save in this slot", "Save sem nome":"Unnamed save", "Substituir o save":"Replace save", "Save excluído.":"Save deleted.",
      "Ainda não houve compras registradas.":"No purchases have been recorded yet.", "Ainda não houve vendas nesta sala.":"No sales in this room yet.", "Encomendas":"Orders", "Missões diárias":"Daily missions", "Missões semanais":"Weekly missions",
      "Voltar":"Back", "Próximo":"Next", "Anterior":"Previous", "Fechar":"Close", "Continuar":"Continue", "Desbloqueado":"Unlocked", "Bloqueado":"Locked", "Nível":"Level", "Preço":"Price", "Valor":"Value", "Quantidade":"Quantity"
    },
    es: {
      "Abrir menu":"Abrir menú", "Fazenda":"Granja", "Objetivos":"Objetivos", "Descobertas":"Descubrimientos", "Progressão":"Progreso", "Comunidade":"Comunidad", "Preferências":"Preferencias",
      "Loja":"Tienda", "Mochila":"Mochila", "Eventos":"Eventos", "Encomendas":"Pedidos", "Missões":"Misiones", "Enciclopédia":"Enciclopedia", "Biomas":"Biomas",
      "Pets":"Mascotas", "Habilidades":"Habilidades", "Rebirth":"Renacimiento", "Oficina":"Taller", "Configurações":"Configuración", "Criar sala":"Crear sala",
      "Entrar em sala":"Entrar en una sala", "Conectar player":"Conectar jugador", "Seu nome (obrigatório para criar ou entrar)":"Tu nombre (obligatorio para crear o entrar)",
      "Digite seu nome":"Escribe tu nombre", "Código da sala:":"Código de sala:", "Copiar":"Copiar", "Sair da sala":"Salir de la sala", "Participantes":"Participantes",
      "Mensagem...":"Mensaje...", "Enviar":"Enviar", "Jogando sozinho":"Jugando solo", "Todos compartilham saldo, sementes, colheitas, melhorias e canteiro. O host mantém a sala aberta.":"Todos comparten monedas, semillas, cosechas, mejoras y parcelas. El anfitrión mantiene la sala abierta.",
      "Efeitos sonoros":"Efectos de sonido", "Modo escuro":"Modo oscuro", "Reduzir animações":"Reducir animaciones", "Música de fundo (em loop)":"Música de fondo (en bucle)",
      "Volume da música":"Volumen de música", "Volume dos efeitos":"Volumen de efectos", "Sons ambientes de fazenda":"Sonidos ambientales de la granja", "Trilha original por clima":"Música original según el clima",
      "Automática (hora do dia)":"Automática (hora del día)", "Amanhecer":"Amanecer", "Chuva tranquila":"Lluvia suave", "Noite estrelada":"Noche estrellada", "Jardim calmo":"Jardín tranquilo",
      "Seu player de música":"Tu reproductor de música", "Música, álbum ou artista":"Canción, álbum o artista", "Digite o nome da música, álbum ou artista":"Escribe el nombre de la canción, álbum o artista", "Digite uma busca para encontrar músicas.":"Escribe una búsqueda para encontrar música.", "Ouvir prévia":"Escuchar vista previa", "Nenhuma faixa selecionada":"Ninguna pista seleccionada", "Plataforma para pesquisar":"Plataforma de búsqueda", "Nome da música ou artista":"Nombre de canción o artista", "Pesquisar":"Buscar",
      "Coloque o link da sua playlist/música":"Pega el enlace de tu lista/canción", "Conectar player":"Conectar reproductor", "Desconectar":"Desconectar", "Exportar progresso":"Exportar progreso",
      "Importar":"Importar", "Idioma do jogo":"Idioma del juego", "Progresso salvo automaticamente":"Progreso guardado automáticamente", "Começar novo jogo":"Empezar una partida nueva", "Apagar progresso":"Borrar progreso",
      "Pegar tudo":"Cosechar todo", "Vender tudo":"Vender todo", "Expandir":"Ampliar", "Tela cheia":"Pantalla completa", "Crescendo":"Creciendo", "Pronta para colher":"Lista para cosechar",
      "Nenhuma semente.":"No hay semillas.", "Vazia.":"Vacía.", "Salvar configuração neste navegador":"Guardar configuración en este navegador", "Limpar":"Limpiar", "Salvar":"Guardar", "Carregar":"Cargar", "Excluir":"Eliminar",
      "Solo pobre":"Suelo pobre", "Solo comum":"Suelo común", "Solo fértil":"Suelo fértil", "Solo rico":"Suelo rico", "Solo lendário":"Suelo legendario", "Melhorar solo":"Mejorar suelo", "Canteiro":"Parcela",
      "Pesquisar pelo nome":"Buscar por nombre", "Colheita":"Cosecha", "Sementes":"Semillas", "Frutas":"Frutas", "Fertilizantes":"Fertilizantes", "Comprar":"Comprar", "Melhorar":"Mejorar", "Requisitos":"Requisitos",
      "Bônus permanentes acumulados":"Bonificaciones permanentes", "Seus pets":"Tus mascotas", "Ovos disponíveis":"Huevos disponibles", "Catálogo de companheiros":"Colección de compañeros", "Equipar":"Equipar", "Desequipar":"Desequipar",
      "Você ainda não tem pets.":"Todavía no tienes mascotas.", "Nenhum participante conectado.":"No hay jugadores conectados.", "Fazenda compartilhada":"Granja compartida", "Apenas o host":"Solo el anfitrión", "Somente o host":"Solo el anfitrión",
      "Recusar":"Rechazar", "Aceitar":"Aceptar", "Rejeitar":"Rechazar", "Sem prazo de expiração":"Sin fecha de vencimiento", "Você pode recusar qualquer encomenda sem penalidade.":"Puedes rechazar cualquier pedido sin penalización.",
      "Meta de hoje:":"Objetivo de hoy:", "Nv":"Nv", "Próximo evento em":"Próximo evento en", "Sol":"Soleado", "Chuva":"Lluvia", "Tempestade":"Tormenta", "Neve":"Nieve", "Neblina":"Niebla",
      "Bem-vindo de volta!":"¡Bienvenido de nuevo!", "Continuar jogando":"Seguir jugando", "Enquanto você estava fora":"Mientras estabas fuera", "Cancelar":"Cancelar", "Aplicar":"Aplicar", "Volte amanhã":"Vuelve mañana", "Girar grátis":"Giro gratis",
      "Digite um nome para este save.":"Escribe un nombre para esta partida.", "Salvar neste espaço":"Guardar en este espacio", "Save sem nome":"Partida sin nombre", "Substituir o save":"Reemplazar partida", "Save excluído.":"Partida eliminada.",
      "Ainda não houve compras registradas.":"Todavía no hay compras registradas.", "Ainda não houve vendas nesta sala.":"Todavía no hay ventas en esta sala.", "Encomendas":"Pedidos", "Missões diárias":"Misiones diarias", "Missões semanais":"Misiones semanales",
      "Voltar":"Volver", "Próximo":"Siguiente", "Anterior":"Anterior", "Fechar":"Cerrar", "Continuar":"Continuar", "Desbloqueado":"Desbloqueado", "Bloqueado":"Bloqueado", "Nível":"Nivel", "Preço":"Precio", "Valor":"Valor", "Quantidade":"Cantidad"
    }
  };

  const originals = new WeakMap();
  let language = "pt";
  let observer = null;
  let translating = false;
  const normalize = value => String(value ?? "").replace(/\s+/g, " ").trim();
  const escapeRegExp = value => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  function translateValue(value, dictionary) {
    const raw = String(value ?? "");
    if (!raw || language === "pt") return raw;
    const leading = raw.match(/^\s*/)?.[0] || "";
    const trailing = raw.match(/\s*$/)?.[0] || "";
    let body = raw.slice(leading.length, raw.length - trailing.length || undefined);
    if (!body) return raw;
    if (dictionary[normalize(body)]) return leading + dictionary[normalize(body)] + trailing;

    // Keep leading emoji/symbols intact, then translate the text following them.
    const firstLetter = body.search(/[A-Za-zÀ-ÿ]/);
    if (firstLetter > 0) {
      const prefix = body.slice(0, firstLetter);
      const remainder = body.slice(firstLetter);
      if (dictionary[normalize(remainder)]) return leading + prefix + dictionary[normalize(remainder)] + trailing;
      body = prefix + remainder;
    }

    // Dynamic cards often append prices, levels or counts to a fixed label.
    // Replace longer phrases first, avoiding short ambiguous words and crop names.
    const entries = Object.entries(dictionary).filter(([key]) => key.length >= 5).sort((a, b) => b[0].length - a[0].length);
    for (const [source, target] of entries) {
      if (!body.includes(source)) continue;
      body = body.replace(new RegExp(escapeRegExp(source), "g"), target);
    }
    return leading + body + trailing;
  }

  function translateText(root = document) {
    if (translating || !root) return;
    translating = true;
    if (observer) observer.disconnect();
    try {
      const dictionary = DICTIONARY[language] || {};
      const processText = node => {
        if (!node || node.nodeType !== Node.TEXT_NODE || !node.nodeValue || !normalize(node.nodeValue)) return;
        const parent = node.parentElement;
        if (!parent || /^(SCRIPT|STYLE|TEXTAREA|INPUT|OPTION|CODE|PRE)$/i.test(parent.tagName)) return;
        if (!originals.has(node)) originals.set(node, node.nodeValue);
        const original = originals.get(node);
        const translated = translateValue(original, dictionary);
        if (node.nodeValue !== translated) node.nodeValue = translated;
      };
      if (root.nodeType === Node.TEXT_NODE) processText(root);
      else if (root.createTreeWalker || root.ownerDocument) {
        const doc = root.nodeType === Node.DOCUMENT_NODE ? root : root.ownerDocument || document;
        const walker = doc.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        const nodes = [];
        while (walker.nextNode()) nodes.push(walker.currentNode);
        nodes.forEach(processText);
      }
      const elementRoot = root.nodeType === Node.ELEMENT_NODE ? root : root.documentElement || root;
      if (elementRoot.querySelectorAll) {
        const elements = [];
        if (elementRoot.matches?.("[placeholder], [title], [aria-label]")) elements.push(elementRoot);
        elements.push(...elementRoot.querySelectorAll("[placeholder], [title], [aria-label]"));
        for (const element of elements) {
          for (const attribute of ["placeholder", "title", "aria-label"]) {
            if (!element.hasAttribute(attribute)) continue;
            const sourceKey = `data-gag-original-${attribute}`;
            if (!element.hasAttribute(sourceKey)) element.setAttribute(sourceKey, element.getAttribute(attribute));
            const original = element.getAttribute(sourceKey);
            element.setAttribute(attribute, translateValue(original, dictionary));
          }
        }
      }
      document.documentElement.lang = language === "pt" ? "pt-BR" : language;
      const select = document.getElementById("languageSelect");
      if (select && select.value !== language) select.value = language;
      const status = document.getElementById("languageStatus");
      if (status) status.textContent = language === "en" ? "Language applied: English" : language === "es" ? "Idioma aplicado: Español" : "Idioma aplicado: Português";
    } finally {
      translating = false;
      if (observer) observer.observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ["placeholder", "title", "aria-label"] });
    }
  }

  function setLanguage(value) {
    language = ["pt", "en", "es"].includes(value) ? value : "pt";
    try { localStorage.setItem(STORAGE_KEY, language); } catch (_) {}
    document.documentElement.lang = language === "pt" ? "pt-BR" : language;
    translateText(document);
    const select = document.getElementById("languageSelect");
    if (select) select.value = language;
  }

  try { language = localStorage.getItem(STORAGE_KEY) || "pt"; } catch (_) { language = "pt"; }
  if (!["pt", "en", "es"].includes(language)) language = "pt";

  observer = new MutationObserver(records => {
    if (translating) return;
    for (const record of records) {
      if (record.type === "childList") {
        record.addedNodes.forEach(node => {
          if (node.nodeType === Node.ELEMENT_NODE || node.nodeType === Node.TEXT_NODE) translateText(node);
        });
      } else if (record.type === "characterData") {
        translateText(record.target);
      } else if (record.type === "attributes") {
        translateText(record.target);
      }
    }
  });
  observer.observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ["placeholder", "title", "aria-label"] });

  // Delegated listener survives panel redraws and keeps the selector functional.
  document.addEventListener("change", event => {
    if (event.target?.id === "languageSelect") setLanguage(event.target.value);
  }, true);

  window.GAGI18N = Object.freeze({
    setLanguage,
    getLanguage: () => language,
    t: key => (DICTIONARY[language] || {})[key] || key,
    apply: translateText
  });
  translateText(document);
})();
