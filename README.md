# Grow a Garden 2D — v14.3

Jogo de fazenda em HTML/CSS/JavaScript, sem etapa de build. Para testar, abra `index.html` com um servidor local (por exemplo, Live Server no VS Code) ou publique a pasta na raiz de um site HTTPS como GitHub Pages.

## Novidades v14.3
- Pegar tudo corrigido para os clientes.
- Vendas bloqueadas para clientes; apenas host pode vender.
- Histórico de vendas privado para o host e ferramentas de expulsão de participantes.
- Atualizações compartilhadas não redesenham a aba de fusão a cada plantio.
- Modo escuro persistente.
- Spotify Embed pessoal para faixas, álbuns, artistas e playlists.

## Testes
- `npm test` — verificações estruturais e smoke tests simulados.
- `npm run test:structure` — estrutura, CSS, assets e requisitos do projeto.
- `npm run test:runtime` — simulação do runtime e ações principais.

Para usar o Spotify: procure a faixa ou playlist no Spotify, use Compartilhar > Copiar link, cole o link em Configurações > Seu Spotify e clique em Conectar. O jogo usa o player oficial Spotify Embed; isso não é uma integração OAuth completa da conta. O player é individual por navegador: o jogo não transmite nem sincroniza o áudio de um usuário para os demais. O player pode solicitar autenticação diretamente no Spotify.
