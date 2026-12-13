"use strict";
const { PeerServer } = require("peer");
const port = Number(process.env.PORT || 9000);
const path = process.env.PEER_PATH || "/peerjs";
const allowedOrigin = process.env.ALLOWED_ORIGIN || "*";
PeerServer({
  port,
  path,
  proxied: true,
  allow_discovery: false,
  corsOptions: { origin: allowedOrigin }
});
console.log(`PeerServer ativo na porta ${port}, caminho ${path}`);
