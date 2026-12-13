# Grow a Garden 2D — v15.0

Jogo de fazenda em HTML/CSS/JavaScript. O modo individual funciona como site estático e pode ser publicado no GitHub Pages. O multiplayer usa PeerJS/WebRTC e pode utilizar PeerServer e TURN próprios.

## Como executar

1. Extraia todo o ZIP mantendo a estrutura das pastas.
2. Abra a pasta no VS Code.
3. Inicie `index.html` com Live Server, ou publique todos os arquivos na raiz do GitHub Pages.
4. Para testar os módulos locais: instale Node.js 18 ou superior, abra o terminal na pasta do jogo e execute:

```bash
npm install
npm test
```

## O que entrou na v15.0

- Multiplayer cooperativo: o host valida plantio, colheita e melhoria de solo; aplica a ação uma única vez e transmite o snapshot atualizado para os participantes. Os comandos usam sessão e ID único para reduzir duplicação.
- Compras e vendas feitas por participantes continuam como solicitações ao host, com fila FIFO, quantidades 1, 5, 10, 25, 50 e 100, validação de saldo/inventário e ignorar por jogador durante três minutos. Encomendas não entram nessa aprovação.
- Transferência de host ao sair pelo botão. O host avisa a sala, um participante assume o mesmo código e os demais tentam reconectar. Em perda abrupta, clientes fazem eleição determinística de melhor esforço.
- O save pessoal fica separado da fazenda compartilhada e é preservado quando um participante assume o host ou sai da sala.
- Cinco slots independentes e nomeados de save, com operações salvar/carregar/excluir e validação dos dados antes de carregar.
- Cinco qualidades de solo por canteiro: Pobre, Comum, Fértil, Rico e Lendário. Melhorias têm custo progressivo e o solo persiste depois da colheita manual ou automática.
- Mutações Sombria, Cristalina, Fantasma e Flamejante, com chances e efeitos próprios.
- Seletor de português, inglês e espanhol. A tradução cobre os rótulos e mensagens comuns já cadastrados no dicionário; textos dinâmicos ainda podem aparecer em português.
- Configuração local de servidores TURN, sem gravar credenciais no repositório.
- Exemplo de PeerServer próprio e modelo Coturn em `backend/`.
- Script para gerar a cópia local do PeerJS em `vendor/`.
- Expansão gradual da fazenda, começando em 3×3 e ampliando a cada cinco níveis.
- Interface mobile, visão isométrica movimentável, menu pelo ESC, player musical multi-plataforma e demais recursos mantidos da versão anterior.

## Multiplayer: usar TURN e PeerServer próprios

O jogo usa PeerJS e WebRTC. Por padrão, usa o serviço público PeerServer e STUN. Isso não garante conexão em redes restritivas como algumas redes 4G, escolares ou corporativas.

### TURN

O projeto **não inclui um servidor TURN público já hospedado**. Para usar TURN:

1. Contrate/prepare um VPS com IP público.
2. Configure Coturn seguindo `backend/turn/README.md` e `backend/turn/.env.example`.
3. Abra as portas UDP/TCP indicadas no README do Coturn e no firewall do provedor.
4. No jogo, abra Configurações → Multiplayer/TURN e informe URL, usuário e senha emitidos pelo servidor em cada dispositivo que participará da conexão.
5. Nunca publique as credenciais reais em um repositório público.

### PeerServer próprio

O código de sinalização está em `backend/peer-server/`. Ele requer um serviço Node HTTPS com o processo em execução. Depois de publicar, ajuste `PEER_SERVER` em `js/config.js` para o domínio, porta e caminho do seu servidor.

### Hospedar PeerJS localmente

A biblioteca cliente está fixada em `peerjs` 1.5.5 como dependência. Em um computador com internet, dentro da pasta principal do jogo, execute:

```bash
npm install
npm run vendor:peerjs
```

Isso gera `vendor/peerjs.min.js`. O jogo tenta carregar esse arquivo primeiro e mantém fallback para CDN se o arquivo local não estiver presente. O arquivo vendorizado foi incluído em `vendor/peerjs.min.js` para carregar PeerJS localmente.

## Limites que exigem infraestrutura ou dispositivos externos

- A configuração TURN é funcional, mas depende de um servidor TURN real e de credenciais fornecidas pelo usuário/provedor.
- O PeerServer próprio está incluído como código de implantação, não como serviço já hospedado.
- A transferência de host passou por simulação automatizada. A transferência após fechamento abrupto do navegador depende da entrega de `pagehide` e é de melhor esforço; precisa de teste em dois dispositivos reais.
- Trade, presentes e visitas entre fazendas solo de pessoas que não estão na mesma sala compartilhada precisam de um backend global persistente, autenticação e armazenamento. O GitHub Pages sozinho não oferece esses serviços, portanto esses recursos não são apresentados como prontos nesta versão.
- Não foi possível validar WebRTC real entre duas redes externas nem testar toque em aparelhos físicos nesta execução.

## Música

O campo de link aceita Spotify, Deezer, YouTube/YouTube Music e eSound. A pesquisa pelo nome abre a pesquisa oficial do serviço escolhido; depois, selecione a faixa, copie o link e cole em **“Coloque o link da sua playlist/música”**. A pesquisa direta de catálogo dentro do menu exigiria integração/API e credenciais próprias para cada plataforma.

A reprodução integral não pode ser garantida pelo jogo: Spotify, Deezer e YouTube aplicam suas próprias regras de conta, região, incorporação e mídia protegida. O Spotify pode fornecer uma prévia em alguns ambientes. O eSound abre externamente quando não permite incorporação estável.

## Testes desta entrega

Execute `npm test`. Na verificação desta versão:

- 53 verificações estruturais/estáticas passaram.
- 47 testes de execução simulada passaram.
- A transferência de host foi simulada: participante escolhido assume o mesmo código, muda para papel de host e mantém backup da fazenda individual.
- Plantio e colheita por participantes, propagação para a sala e aprovação de compra/venda foram simulados.

Consulte `RELATORIO-TESTES-v15.0.md` e `CHANGELOG-v15.0.md` para detalhes e limitações.


## Sprites das plantas

O jogo inclui 315 sprites PNG originais: um para semente, um para crescimento e um para planta madura de cada uma das 105 plantas. Todos têm fundo transparente e identidade visual própria. A galeria completa está em `assets/galeria-plantas.html`.
