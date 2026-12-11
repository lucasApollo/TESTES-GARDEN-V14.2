# Grow a Garden 2D — v14.8

Jogo de fazenda em HTML/CSS/JavaScript, sem etapa de build. Abra `index.html` com um servidor local (por exemplo, Live Server no VS Code) ou publique os arquivos na raiz de um site HTTPS como GitHub Pages.

## Alterações v14.8

- Tutorial obrigatório continua sem opção de pular, mas cada etapa avança imediatamente: removida a espera de 3 segundos.
- Contadores das plantas atualizam a cada segundo, em sequência, e exibem somente segundos (`120s`, `119s`, `118s` etc.).
- Removidos os bônus e indicadores de sinergia entre plantas vizinhas.
- Loja oferece quantidades x1, x5, x10, x25, x50 e x100.
- Compras e vendas dos participantes continuam exigindo aprovação do host. O host vê somente a solicitação mais antiga em um aviso compacto no canto inferior esquerdo; aceitar ou recusar avança para a próxima da fila.
- O botão “Vender tudo” do cliente também envia uma solicitação para o host; a venda individual envia apenas o item selecionado.
- Backups locais rotativos em cinco posições, além do backup legado.
- Importação de saves valida tipos, dimensões e limites antes de substituir o progresso.
- Probabilidades efetivas da Semente Misteriosa ficam visíveis antes da compra, considerando as raridades disponíveis no momento.
- Desbloqueio de raridades superiores em duas metades por categoria: Épica nos rebirths 1/2, Lendária 3/4, Mítica 5/6 e assim por diante.
- Margens de venda reduzidas levemente (0,03 por raridade) e custos de sementes aumentados de 1,30× para 1,45× sobre a fórmula-base.
- Folhas CSS consolidadas em `styles-v14.8.css`, mantendo a ordem original da cascata.
- Melhorias de layout e alvos de toque para celular, orientação retrato/paisagem e cartões de aprovação compactos.
- Adicionada uma visualização isométrica 2.5D com relevo de canteiros, caules e frutos.
- Adicionada tela de “Bem-vindo de volta” com duração da ausência e resumo das plantas prontas.
- Campo de música renomeado para “Coloque o link da sua playlist/música”; reconhecimento de Spotify, Deezer, YouTube/YouTube Music e eSound. eSound abre seu player oficial em outra aba; os embeds das demais plataformas dependem das políticas de cada serviço.
- PeerJS mantém o CDN primário e fallback dinâmico sem `document.write`. A configuração aceita servidores ICE/TURN externos em `GAG_CONFIG.TURN_SERVERS`.

## Testes executados

Para repetir as verificações em um computador com Node.js instalado, execute `npm install` e depois `npm test`. O script executa 44 verificações estruturais e 41 testes de execução simulada. Consulte `RELATORIO-TESTES-v14.8.md`. Para validar a conexão pela internet, use também o roteiro `TESTE-MULTIPLAYER-REAL-v14.8.md`.

## Multiplayer: configuração e limitações

O projeto usa PeerJS com conexões P2P. O `js/bootstrap.js` carrega o PeerJS primário e, se falhar, tenta o CDN alternativo antes de iniciar os módulos do jogo. `TURN_SERVERS` está vazio por padrão. Para redes que bloqueiam conexões diretas, configure servidores TURN fornecidos por um provedor de confiança em `js/config.js`. Cada entrada deve seguir o formato ICE do navegador, por exemplo:

```js
{ urls: "turn:turn.seuprovedor.com:3478", username: "USUARIO_TEMPORARIO", credential: "CREDENCIAL_TEMPORARIA" }
```

Não publique credenciais permanentes em um repositório público. O projeto não inclui um TURN próprio nem credenciais de TURN. Também não foi possível hospedar a biblioteca PeerJS localmente neste ambiente sem acesso ao pacote; por isso o carregamento ainda depende de CDN, com fallback para outro CDN.

**Não foram validados nesta entrega:** sessão real entre duas redes externas, reconexão automática completa, transferência de host, visita às fazendas solo de outros visitantes, trade/presentes globais, e sincronização global de fazendas solo. Esses recursos precisam de infraestrutura e testes reais além do GitHub Pages estático. A visão isométrica atual representa a fazenda local/compartilhada; não inventa fazendas remotas que o servidor não sincroniza.

## Segurança de saves

O importador rejeita valores fora dos limites e faz backup do save atual antes da substituição. Os cinco backups locais são independentes, mas permanecem no armazenamento do navegador daquele dispositivo.
