# Grow a Garden 2D — v14.4

## Progressão e economia
- Experiência desacelerada: requisitos por nível aumentados para `ceil(80 × nível^1,95)`; a melhoria de XP concede 3% por nível, e o bônus de rebirth é limitado a 25%.
- Preços de sementes e valores de venda aumentados em relação à v14.3; a progressão por nível da cultura usa fator `0,42` e multiplicador adicional `1,30`.
- Mantidos valores monetários inteiros.
- Estágios de expansão da horta continuam escalonados até 30×30 e nível 56.

## Loja
- Botões de quantidade agora oferecem x1, x5, x10, x15 e x25.
- Grade com cinco colunas em telas maiores e três colunas em telas estreitas; nomes, preços e totais não se sobrepõem.

## Multiplayer e histórico
- Histórico privado do host registra compras remotas e locais com nome do comprador, produto, quantidade, categoria, horário e valor gasto.
- Histórico de vendas permanece exclusivo do host, com nome, quantidade, frutas/mutações e total.
- Expulsão de participantes mantém aviso antes de encerrar a conexão.
- Falha `peer-unavailable` passa a explicar que o host está offline ou o código está incorreto, restaura o save pessoal e libera uma nova tentativa.

## Controles e desempenho
- Setas selecionam os canteiros e Espaço executa plantio/colheita no canteiro selecionado.
- Crescimento simulado em ciclos de 1 segundo, com snapshots cooperativos a cada três ciclos.
- Ações dos pets são agrupadas: redesenho da horta e transmissão da fazenda acontecem uma vez por rodada, mesmo com vários pets.
- Removidos os estilos residuais da fusão; o sistema de fusão continua removido da interface e das ações.
- Biomas ordenados por nível e custo crescentes.
- Tutorial obrigatório, sem pular ou fechar, com tempo mínimo de cinco segundos por etapa.

## Testes e limites
- `npm test` executa verificações estruturais e testes simulados de runtime.
- Inclui teste de registro de compra remota e de recuperação simulada do erro `peer-unavailable`.
- A conexão PeerJS precisa ser validada em uma sala real com dois computadores; simulações não substituem esse ensaio externo.
