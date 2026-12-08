/* Grow a Garden 2D v14.4 — permissões, histórico e moderação da sala. */
(() => {
  "use strict";

  const $room = id => document.getElementById(id);
  const roomRequest = (action, payload = {}) => {
    if (role !== "client" || !hostConn || !hostConn.open) {
      toast("Você não está conectado à fazenda compartilhada.");
      return false;
    }
    hostConn.send({ t: "roomCommand", action, payload });
    return true;
  };

  // Pegar tudo é permitido para todos os participantes. O host valida e executa a colheita.
  actions.harvestAll = () => {
    if (role === "client") return roomRequest("harvestAll", {});
    return hostApply({ t: "harvestAll", from: "host" });
  };

  // Compras feitas por jogadores são registradas somente no histórico privado do host.
  S.purchaseHistory = Array.isArray(S.purchaseHistory) ? S.purchaseHistory : [];
  let purchaseBuyerOverride=null;
  let purchaseLoggedByAction=false;
  function recordPurchase(buyer, product, quantity, total, category="Compra") {
    if (role !== "host" || !(total > 0)) return;
    S.purchaseHistory.unshift({id:`${Date.now()}-${Math.random().toString(36).slice(2,8)}`,at:Date.now(),buyer:String(buyer||"Jogador").slice(0,32),product:String(product||category).slice(0,90),category,quantity:Math.max(1,Math.floor(Number(quantity)||1)),total:Math.max(0,Math.round(total))});
    S.purchaseHistory=S.purchaseHistory.slice(0,120);save();renderHostSalesHistory();
  }
  function purchaseInfo(action,payload){
    const p=payload||{};
    if(action==="buySeed") {const c=CROPS[String(p.crop||"")];return {product:c?`${c.e} ${c.n} (sementes)`:"Sementes",quantity:Math.max(1,Math.floor(Number(p.qty)||1)),category:"Loja"};}
    if(action==="vendorBuy") {const c=CROPS[String(p.crop||"")];return {product:c?`${c.e} ${c.n}`:"Fruta do vendedor",quantity:1,category:"Comerciante bom"};}
    if(action==="evilDeal") return {product:"Aposta do Comerciante das Sombras",quantity:1,category:"Comerciante maligno"};
    if(action==="pack") return {product:"Semente Misteriosa",quantity:1,category:"Loja"};
    if(action==="egg") return {product:`Ovo ${String(p.tier||"comum")}`,quantity:1,category:"Pets"};
    if(action==="biome") return {product:({garden:"Horta Principal",greenhouse:"Estufa",moon:"Horta Lunar",desert:"Deserto Dourado",ocean:"Costa Oceânica",savanna:"Savana Dourada",volcano:"Vale Vulcânico",enchanted:"Floresta Encantada",crystal:"Caverna de Cristal",winter:"Vale Invernal",candy:"Reino dos Doces",sky:"Ilhas Celestes",jungle:"Selva Ancestral",marsh:"Pântano Fantasma"})[String(p.id||"")]||"Bioma",quantity:1,category:"Biomas"};
    if(action==="structureBuy") return {product:({irrigator:"Irrigador"})[String(p.kind||"")]||"Equipamento",quantity:1,category:"Oficina"};
    if(action==="fertBuy") return {product:({growth:"Fertilizante de Crescimento",mutation:"Fertilizante de Mutação",harvest:"Fertilizante de Colheita",irrigation:"Fertilizante de Irrigação"})[String(p.type||"")]||"Fertilizante",quantity:Math.max(1,Math.floor(Number(p.qty)||1)),category:"Oficina"};
    if(action==="upgrade") return {product:`Melhoria ${String(p.which||"")}`,quantity:1,category:"Melhorias"};
    if(action==="buyOrder") return {product:"Itens faltantes de encomenda",quantity:Math.max(1,Math.floor(Number(p.qty)||1)),category:"Encomendas"};
    return null;
  }
  // A venda é exclusiva do host tanto na interface quanto na validação do host.
  const previousRoomCommandHandler = roomCommandHandler;
  roomCommandHandler = (message, from) => {
    if (message?.action === "sell") {
      reply(from, { t: "roomActionError", text: "Somente o host pode vender frutas nesta sala." });
      return;
    }
    const before=Number(S.coins)||0, info=purchaseInfo(message?.action,message?.payload);
    purchaseBuyerOverride=players[from]?.name||"Jogador";purchaseLoggedByAction=false;
    if (typeof previousRoomCommandHandler === "function") previousRoomCommandHandler(message, from);
    const spent=Math.max(0,before-(Number(S.coins)||0));
    if(info&&spent>0&&!purchaseLoggedByAction)recordPurchase(purchaseBuyerOverride,info.product,info.quantity,spent,info.category);
    purchaseBuyerOverride=null;purchaseLoggedByAction=false;
  };

  const previousSellKeys = sellKeys;
  sellKeys = keys => {
    if (role === "client") {
      toast("🔒 Somente o host pode vender frutas nesta sala.");
      return false;
    }

    const beforeSold = Number(S.stats?.sold) || 0;
    const picked = (Array.isArray(keys) ? keys : []).map(key => {
      const qty = Math.max(0, Math.floor(Number(S.items?.[key]) || 0));
      if (!qty) return null;
      const parsed = parseKey(key);
      const crop = CROPS[parsed.c];
      if (!crop) return null;
      return {
        cropId: crop.id,
        name: crop.n,
        emoji: crop.e,
        mutation: MUT[parsed.m]?.n || "Normal",
        mutationIcon: MUT[parsed.m]?.i || "",
        quantity: qty,
        unit: Math.round(unitValue(key))
      };
    }).filter(Boolean);

    const sold = previousSellKeys(keys);
    const afterSold = Number(S.stats?.sold) || 0;
    const quantity = afterSold - beforeSold;

    if (role === "host" && quantity > 0) {
      const total = picked.reduce((sum, item) => sum + item.quantity * item.unit, 0);
      S.salesHistory = Array.isArray(S.salesHistory) ? S.salesHistory : [];
      S.salesHistory.unshift({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        at: Date.now(),
        seller: String(players.host?.name || S.name || "Host").slice(0, 32),
        quantity,
        total: Math.round(total),
        items: picked
      });
      S.salesHistory = S.salesHistory.slice(0, 100);
      save();
      renderHostSalesHistory();
    }
    return sold;
  };

  actions.sell = data => {
    if (role === "client") return toast("🔒 Somente o host pode vender frutas nesta sala.");
    return sellKeys([data.k]);
  };
  actions.sellAll = () => {
    if (role === "client") return toast("🔒 Somente o host pode vender frutas nesta sala.");
    return sellKeys(Object.keys(S.items || {}));
  };

  function renderHostSalesHistory() {
    const panel = $room("hostSalesPanel");
    if (!panel) return;
    const isHost = role === "host";
    panel.classList.toggle("hidden", !isHost);
    if (!isHost) {
      panel.innerHTML = "";
      return;
    }

    const history = Array.isArray(S.salesHistory) ? S.salesHistory.slice(0, 25) : [];
    const purchases = Array.isArray(S.purchaseHistory) ? S.purchaseHistory.slice(0, 25) : [];
    const rows = history.map(entry => {
      const when = new Date(Number(entry.at) || Date.now()).toLocaleString("pt-BR");
      const products = (entry.items || []).map(item =>
        `${item.emoji || "🍓"} ${esc(item.name || item.cropId || "Fruta")}${item.mutation && item.mutation !== "Normal" ? ` ${esc(item.mutation)}` : ""} ×${Math.max(0, Number(item.quantity) || 0)}`
      ).join("<br>");
      return `<article class="sale-history-entry"><div class="sale-history-heading"><b>🧾 ${Math.max(0, Number(entry.quantity) || 0)} item(ns) · 💰${money(entry.total || 0)}</b><time>${esc(when)}</time></div><p><b>Vendedor:</b> ${esc(entry.seller || "Host")}</p><p class="sale-history-products">${products || "Itens não detalhados"}</p></article>`;
    }).join("");

    const purchaseRows=purchases.map(entry=>`<article class="sale-history-entry purchase-history-entry"><div class="sale-history-heading"><b>🛒 ${Math.max(1,Number(entry.quantity)||1)} unidade(s) · −💰${money(entry.total||0)}</b><time>${esc(new Date(Number(entry.at)||Date.now()).toLocaleString("pt-BR"))}</time></div><p><b>Comprador:</b> ${esc(entry.buyer||"Jogador")} · <b>Categoria:</b> ${esc(entry.category||"Compra")}</p><p>${esc(entry.product||"Produto")}</p></article>`).join("");
    panel.innerHTML = `<h3>🔐 Histórico da sala — somente host</h3><p class="hint">Registra vendas do host e compras de todos os participantes, com nome, produto, quantidade, horário e valor.</p><h4>🛒 Compras</h4>${purchaseRows||`<p class="empty-history">Ainda não houve compras registradas.</p>`}<h4>💰 Vendas</h4>${rows || `<p class="empty-history">Ainda não houve vendas nesta sala.</p>`}`;
  }

  const previousRenderPlayers = renderPlayers;
  renderPlayers = () => {
    const list = Object.entries(players);
    const richest = Math.max(0, ...list.map(([, player]) => Number(player.coins) || 0));
    const listElement = $room("players");
    if (listElement) {
      listElement.innerHTML = list.map(([id, player]) => {
        const host = id === "host";
        const crown = list.length > 1 && (Number(player.coins) || 0) >= richest ? "👑 " : "";
        const kick = role === "host" && !host
          ? `<button type="button" class="small danger kick-player" data-a="kick" data-id="${esc(id)}" title="Remover ${esc(player.name)} da sala">Expulsar</button>`
          : (host && role === "host" ? `<span class="host-label">HOST</span>` : "");
        return `<li class="player-entry" style="--c:${esc(player.color || "#77a77d")}"><span class="player-entry-name">${crown}${esc(player.name || "Jogador")}${player.title ? ` [${esc(player.title)}]` : ""} · Nv ${player.lv || 1} · 💰${money(player.coins || 0)} · 🧺${player.hv || 0}</span>${kick}</li>`;
      }).join("");
    }
    renderHostSalesHistory();
    if (!listElement && typeof previousRenderPlayers === "function") previousRenderPlayers();
  };

  function kickPlayer(peerId) {
    if (role !== "host") {
      toast("Somente o host pode remover participantes.");
      return;
    }
    const id = String(peerId || "");
    if (!id || id === "host" || !players[id]) return;
    const player = players[id];
    if (!confirm(`Remover ${player.name} da sala?`)) return;
    const connection = conns[id];
    if (connection?.open) {
      try { connection.send({ t: "roomKicked", message: "O host removeu você desta sala." }); } catch (error) { console.warn("Não foi possível enviar o aviso de expulsão.", error); }
    }
    addChat("Sala", "#888", `${player.name} foi removido pelo host`);
    delete players[id]; delete book[id]; delete conns[id]; pendingConns.delete(id);
    pushPlayers();
    // Mantém a conexão viva só o suficiente para o aviso de expulsão ser entregue.
    setTimeout(() => { try { connection?.close(); } catch (error) { console.warn("Falha ao fechar a conexão removida.", error); } }, 250);
  }
  actions.kick = data => kickPlayer(data.id);

  // O cliente recebe aviso explícito de expulsão e recupera seu save individual.
  const previousHandle = handle;
  handle = message => {
    if (message?.t === "roomKicked") {
      toast(message.message || "Você foi removido desta sala pelo host.");
      resetNet();
      setStatus("Você saiu da sala", "bad");
      return;
    }
    previousHandle(message);
  };

  // Registra também compras iniciadas diretamente pelo host na própria interface.
  function wrapHostPurchase(actionName, describe) {
    const beforeAction=actions[actionName];
    if(typeof beforeAction!=="function")return;
    actions[actionName]=data=>{
      if(role!=="host")return beforeAction(data);
      const before=Number(S.coins)||0;
      const result=beforeAction(data);
      const spent=Math.max(0,before-(Number(S.coins)||0));
      const info=describe(data||{});
      if(spent>0&&info){recordPurchase(purchaseBuyerOverride||players.host?.name||S.name,info.product,info.quantity,spent,info.category);if(purchaseBuyerOverride)purchaseLoggedByAction=true;}
      return result;
    };
  }
  wrapHostPurchase("buy",d=>({product:`${CROPS[String(d.c||"")]?.n||"Semente"} (sementes)`,quantity:Math.max(1,Math.floor(Number(d.n)||1)),category:"Loja"}));
  wrapHostPurchase("vendorBuy",d=>({product:CROPS[String(d.crop||"")]?.n||"Fruta do vendedor",quantity:1,category:"Comerciante bom"}));
  wrapHostPurchase("evilDeal",()=>({product:"Aposta do Comerciante das Sombras",quantity:1,category:"Comerciante maligno"}));
  wrapHostPurchase("pack",()=>({product:"Semente Misteriosa",quantity:1,category:"Loja"}));
  wrapHostPurchase("egg",d=>({product:`Ovo ${String(d.tier||"comum")}`,quantity:1,category:"Pets"}));
  wrapHostPurchase("biome",d=>({product:({garden:"Horta Principal",greenhouse:"Estufa",moon:"Horta Lunar",desert:"Deserto Dourado",ocean:"Costa Oceânica",savanna:"Savana Dourada",volcano:"Vale Vulcânico",enchanted:"Floresta Encantada",crystal:"Caverna de Cristal",winter:"Vale Invernal",candy:"Reino dos Doces",sky:"Ilhas Celestes",jungle:"Selva Ancestral",marsh:"Pântano Fantasma"})[String(d.id||"")]||"Bioma",quantity:1,category:"Biomas"}));
  wrapHostPurchase("structureBuy",d=>({product:({irrigator:"Irrigador"})[String(d.k||"")]||"Equipamento",quantity:1,category:"Oficina"}));
  wrapHostPurchase("fertBuy",d=>({product:({growth:"Fertilizante de Crescimento",mutation:"Fertilizante de Mutação",harvest:"Fertilizante de Colheita",irrigation:"Fertilizante de Irrigação"})[String(d.type||"")]||"Fertilizante",quantity:Math.max(1,Math.floor(Number(d.qty)||1)),category:"Oficina"}));
  wrapHostPurchase("upg",d=>({product:`Melhoria ${String(d.w||"")}`,quantity:1,category:"Melhorias"}));
  wrapHostPurchase("buyOrder",d=>({product:"Itens faltantes de encomenda",quantity:Math.max(1,Math.floor(Number(d.qty)||1)),category:"Encomendas"}));

  // O botão global de venda não fica disponível aos participantes clientes.
  const previousUpdateHud = updateHud;
  updateHud = () => {
    previousUpdateHud();
    const sellAllButton = $room("sellAllBtn");
    if (sellAllButton) sellAllButton.classList.toggle("hidden", role === "client");
  };

  renderPlayers();
  updateHud();
})();
