/* Grow a Garden 2D v14.3 — permissões, histórico e moderação da sala. */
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

  // A venda é exclusiva do host tanto na interface quanto na validação do host.
  const previousRoomCommandHandler = roomCommandHandler;
  roomCommandHandler = (message, from) => {
    if (message?.action === "sell") {
      reply(from, { t: "roomActionError", text: "Somente o host pode vender frutas nesta sala." });
      return;
    }
    if (typeof previousRoomCommandHandler === "function") previousRoomCommandHandler(message, from);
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

    const history = Array.isArray(S.salesHistory) ? S.salesHistory.slice(0, 30) : [];
    const rows = history.map(entry => {
      const when = new Date(Number(entry.at) || Date.now()).toLocaleString("pt-BR");
      const products = (entry.items || []).map(item =>
        `${item.emoji || "🍓"} ${esc(item.name || item.cropId || "Fruta")}${item.mutation && item.mutation !== "Normal" ? ` ${esc(item.mutation)}` : ""} ×${Math.max(0, Number(item.quantity) || 0)}`
      ).join("<br>");
      return `<article class="sale-history-entry"><div class="sale-history-heading"><b>🧾 ${Math.max(0, Number(entry.quantity) || 0)} item(ns) · 💰${money(entry.total || 0)}</b><time>${esc(when)}</time></div><p><b>Vendedor:</b> ${esc(entry.seller || "Host")}</p><p class="sale-history-products">${products || "Itens não detalhados"}</p></article>`;
    }).join("");

    panel.innerHTML = `<h3>🔐 Histórico de vendas — somente host</h3><p class="hint">Mostra quem realizou a venda, a quantidade, os produtos e o valor recebido. As vendas de clientes são bloqueadas.</p>${rows || `<p class="empty-history">Ainda não houve vendas nesta sala.</p>`}`;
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
    setTimeout(() => {
      if (players[id]) {
        delete players[id];
        delete book[id];
        delete conns[id];
        pushPlayers();
      }
      try { connection?.close(); } catch (error) { console.warn("Falha ao fechar a conexão removida.", error); }
    }, 180);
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
