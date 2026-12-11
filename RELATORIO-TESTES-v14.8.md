# Relatório de testes — Grow a Garden 2D v14.8

## Testes automatizados

- **44/44 verificações estruturais** aprovadas.
- **41/41 testes de execução simulada** aprovados.
- `node --check` aprovado para `bootstrap.js`, `config.js`, `audio.js`, `core.js`, `systems.js`, `room-enhancements.js`, `preferences.js` e `world3d.js`.
- `npm test` foi executado novamente após a revisão final e concluiu com código de saída 0 (44/44 estruturais e 41/41 simulados).
- Foram verificados: IDs HTML, referências locais, parsing CSS consolidado, catálogo de 105 frutas e SVGs, expansão, XP, encomendas, missões, pets, saves, fila FIFO de aprovação, quantidades até 100, probabilidades da Semente Misteriosa, rebirths por metades, tutorial sem espera, sinergia removida, música por plataforma, tela de retorno e configuração ICE.

## Mudanças testadas em simulação

- Teste de cliente enviando pedido de compra sem efetuar a compra localmente.
- Teste de cliente enviando venda individual e venda de todo o inventário sem efetuar venda localmente.
- Teste do evento de conexão do host com cliente simulado: handshake, lista de participantes, envio do estado inicial da fazenda e aprovação de uma compra.

- Tutorial obrigatório: a próxima etapa fica habilitada imediatamente.
- Timers: barra e contador atualizam a cada segundo; texto usa somente segundos.
- Pedidos de compra e venda: fila ordenada por data/hora, com apenas o mais antigo no cartão de aprovação. Aceitar/recusar/ignorar remove o atual e expõe o próximo.
- Quantidades da loja: 1, 5, 10, 25, 50 e 100; a validação do pedido rejeita quantidades acima de 100.
- Clientes: vender tudo e vender um item individual enviam solicitação ao host.
- Backups: rotação entre cinco chaves independentes e backup legado.
- Importação: valida tipos, limites, dimensões da fazenda, culturas e mutações antes de substituir o save.
- Rebirth: metade das sementes de cada raridade superior é liberada em um rebirth; a outra metade no seguinte.
- Visual isométrico: módulo, canvas e integração estática verificados.
- CSS mobile: regras para retrato, paisagem, áreas de toque, painéis e cartões de aprovação verificadas por parsing e inspeção estrutural.

## Limitações e testes não realizados

- **Multiplayer em duas redes reais:** não foi possível validar sessão PeerJS com dois dispositivos em redes externas. Os testes de sala e de pedidos são simulados; não equivalem a uma sessão real pela internet.
- **TURN:** o código aceita uma lista `GAG_CONFIG.TURN_SERVERS`, mas ela está vazia. É necessário configurar credenciais de um provedor TURN. Não foi fornecido nem hospedado um servidor TURN.
- **PeerJS local:** a biblioteca ainda é carregada de CDN com fallback sequencial para outro CDN. A tentativa de acesso ao CDN não conseguiu resolver o domínio neste ambiente, então não foi possível baixar e incorporar o pacote PeerJS nem estabelecer uma sessão externa de teste.
- **Transferência de host e reconexão automática completa:** não foram implementadas nesta etapa.
- **Browser visual:** nova tentativa de executar Chromium headless local também excedeu o limite de execução sem produzir screenshot/DOM confiável. Portanto, não declarar teste visual de navegador aprovado.
- **Celular físico:** não foi testado em aparelho real. As melhorias mobile foram verificadas por CSS e testes estruturais, não por toque físico.
- **Fazendas solo de outros visitantes:** a visualização atual é isométrica 2.5D da fazenda local/compartilhada. Não mostra fazendas individuais de visitantes no horizonte, pois o projeto estático não possui presença global nem sincronização de fazendas solo.
- **Trade, presentes, visita a fazendas solo e localização global de jogadores:** não implementados; exigem backend online com identidade/presença, autorização e sincronização.
- **Sistema de cinco slots nomeados de save, solo fértil com cinco qualidades, mutações Sombria/Cristalina/Fantasma/Flamejante e rebalanceamento completo de missões:** não implementados nesta versão.
- **Refatoração integral de `systems.js` e `core.js`, remoção de todo código legado de combo/frenesi e modularização completa:** não concluídas. O CSS foi consolidado, mas a refatoração JavaScript completa requer etapa própria e regressão adicional.

## Revisão final

- O texto residual no tutorial que ainda mencionava três segundos foi corrigido. A interface agora informa para avançar quando terminar de ler; o botão é habilitado imediatamente ao abrir cada etapa.
- Foi incluído `TESTE-MULTIPLAYER-REAL-v14.8.md` com um roteiro para validação em dois dispositivos e redes diferentes.

## Observações

O projeto mantém a chave canônica `gag-save`, para preservar o progresso da v14.5. O backup rotativo fica no armazenamento local do navegador. O modo de teste offline pode ser aberto com `?offlineTest=1`, que ignora o carregamento remoto do PeerJS e inicia os módulos do jogo para inspeção local.
