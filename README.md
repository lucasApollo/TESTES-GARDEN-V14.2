# Grow a Garden 2D — v14.4

Jogo de fazenda em HTML/CSS/JavaScript, sem etapa de build. Abra `index.html` com um servidor local (por exemplo, Live Server no VS Code) ou publique os arquivos na raiz de um site HTTPS como GitHub Pages.

## Novidades v14.4
- Progressão de níveis mais lenta e custo das sementes/valores de venda ampliados.
- Loja com quantidades x1, x5, x10, x15 e x25 em grade responsiva.
- Setas do teclado selecionam o canteiro; Espaço planta ou colhe.
- Histórico privado do host inclui compras e vendas, com jogador, produto, quantidade, data e valor.
- Ajustes de desempenho: crescimento em ciclos de 1 segundo, snapshots cooperativos espaçados e ações dos pets agrupadas.
- Erros de conexão `peer-unavailable` têm mensagem clara e retornam ao modo solo.
- Biomas organizados em ordem crescente de nível e preço.
- Tutorial obrigatório: cinco segundos por etapa, sem pular ou fechar.
- Sistema de fusão removido.
- Vendedores mantêm a oferta boa com 25% de desconto e a aposta maligna de 8.000 moedas, com 25% de chance de prêmio acima de 8.000.

## Testes
- `npm test` — verificações estruturais e smoke tests simulados.
- `npm run test:structure` — estrutura, CSS, assets e requisitos do projeto.
- `npm run test:runtime` — simulação do runtime e ações principais.

## Spotify
O Spotify usa o player oficial Embed. Cole um link de faixa, álbum, artista ou playlist em Configurações. Cada navegador toca sua própria seleção; não há transmissão nem sincronização de áudio pela sala. O iframe pode solicitar autenticação diretamente no Spotify.

## Multiplayer
O multiplayer é P2P via PeerJS. Para validar uma versão de produção, teste uma sala com dois computadores em redes externas. Os testes simulados deste pacote não comprovam conectividade PeerJS real nem substituem uma sessão multiplayer prolongada.
