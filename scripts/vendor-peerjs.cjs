"use strict";
const fs = require("node:fs");
const path = require("node:path");

let entry;
try {
  entry = require.resolve("peerjs");
} catch {
  console.error("PeerJS não está instalado. Execute npm install primeiro.");
  process.exit(1);
}
const packageDir = path.dirname(entry);
const candidates = [
  path.join(packageDir, "peerjs.min.js"),
  path.join(packageDir, "..", "dist", "peerjs.min.js"),
  path.join(packageDir, "dist", "peerjs.min.js")
];
const source = candidates.find(candidate => fs.existsSync(candidate));
if (!source) {
  console.error("Não encontrei dist/peerjs.min.js dentro do pacote PeerJS instalado.");
  process.exit(1);
}
const outputDir = path.resolve(__dirname, "..", "vendor");
fs.mkdirSync(outputDir, { recursive: true });
fs.copyFileSync(source, path.join(outputDir, "peerjs.min.js"));
console.log("PeerJS local copiado para vendor/peerjs.min.js");
