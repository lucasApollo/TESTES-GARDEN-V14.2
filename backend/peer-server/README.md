# PeerServer próprio

O jogo pode apontar para este serviço em vez de depender do PeerServer público.
É um serviço Node separado; GitHub Pages não executa servidores Node.

1. Publique esta pasta em um serviço Node com HTTPS (Render, Railway, VPS ou equivalente).
2. Configure `PORT` (o provedor normalmente define), `PEER_PATH=/peerjs` e `ALLOWED_ORIGIN` com o domínio do GitHub Pages.
3. Depois de publicar, ajuste `PEER_SERVER` em `js/config.js` para `{ host: "SEU_HOST", port: 443, path: "/peerjs", secure: true }`.
4. Use o mesmo servidor para todos os participantes e republique o site.

O PeerServer próprio resolve o serviço de sinalização/CDN do servidor, mas não substitui TURN. Para redes restritivas, configure também TURN em cada navegador.
