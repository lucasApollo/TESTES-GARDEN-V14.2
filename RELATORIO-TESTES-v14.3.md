# Relatório de testes — v14.3

A suíte incluída neste pacote verifica sintaxe JS, parsing CSS, estrutura HTML, arquivos e imagens, além de simulações de execução e fluxos principais.

## Resultado da suíte
- **26 verificações estruturais** aprovadas.
- **24 testes de execução simulada** aprovados.
- A suíte executada com `npm test` terminou sem falhas.

## Novos pontos cobertos
- A ação `harvestAll` do cliente envia um comando `roomCommand` válido para o host, e o host direciona a colheita compartilhada ao participante solicitante.
- Vendas recebidas de clientes são rejeitadas na camada de comando do host; a venda local do cliente também é bloqueada.
- O histórico local do host guarda vendedor, quantidade, itens e total.
- O plantio remoto não chama `updateUI()` nem substitui o HTML da aba ativa.
- O modo escuro guarda a preferência local e aplica a classe visual.
- Links de Spotify são validados contra o domínio oficial, criam o iframe Embed e guardam a seleção localmente.
- A expulsão foi simulada: o host envia o aviso, remove a conexão e o cliente retorna ao modo individual.
- O painel de vendas foi verificado como visível ao host e oculto aos clientes.
- Um comando de venda malicioso enviado manualmente pelo cliente foi recusado pelo host.

## Limitações
- Os testes usam DOM simulado; não equivalem a uma sessão completa em navegador real.
- É necessário testar uma sala com dois ou mais computadores para validar PeerJS, reconexões, colheita simultânea e expulsão real.
- O player Spotify depende de conexão com a internet, suporte do navegador a embeds e autenticação que o próprio Spotify solicitar. A seleção é individual e não é sincronizada entre jogadores.
