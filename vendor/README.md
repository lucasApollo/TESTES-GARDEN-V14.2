# PeerJS local

`js/bootstrap.js` tenta carregar `vendor/peerjs.min.js` antes das CDNs. Para gerar esse arquivo com a versão fixada no `package.json`:

```powershell
npm install
npm run vendor:peerjs
```

Depois publique a pasta `vendor/` junto com o site. Sem esse passo, o jogo mantém os fallbacks CDN e o multiplayer ainda depende de internet para obter a biblioteca PeerJS.
