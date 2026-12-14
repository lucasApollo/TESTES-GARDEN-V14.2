# Relatório de testes — SUPREMA v16.4

## Resultado automatizado

- **63/63 verificações estruturais** aprovadas.
- **54/54 testes de execução simulada** aprovados.
- **117 verificações automatizadas aprovadas no total.**
- Parsing de CSS, sintaxe dos módulos JavaScript, referências locais, IDs de HTML e integridade dos 315 sprites PNG conferidos.
- Projeto testado com `npm test`.

## Cobertura específica desta atualização

- Texto preto e contraste reforçado no tema claro.
- Tema escuro com contraste próprio e superfícies neutras.
- Componentes de quantidade, compra/venda e valores menores na loja.
- Valores das melhorias básicas.
- Cartões de encomendas com quantidade, recompensa, XP e ações; teste de renderização com um pedido simulado.
- Enciclopédia com grupos por raridade, culturas e indicadores de mutação.
- Biomas com estados de uso/desbloqueio e botão selecionado.
- Busca musical por música, álbum ou artista na própria interface, sem seletor de plataforma ou redirecionamento.
- Apenas a trilha original inicial permanece no pacote.
- Remoção da configuração avançada TURN da interface.
- Ausência de controles, scripts e arquivo de renderização 3D.

## Limitações e testes ainda necessários

- A inspeção visual automatizada por Chromium foi tentada, mas o processo encerrou por timeout antes de produzir uma captura confiável. Portanto, os resultados não substituem uma conferência visual manual no navegador.
- O multiplayer PeerJS foi validado por simulações, não por uma sessão real entre computadores e redes diferentes.
- A busca musical usa o catálogo de pesquisa da Apple/iTunes. As prévias dependem da disponibilidade regional e do serviço e podem ser curtas; não há garantia de faixa completa.
- Trade, presentes e visitas entre fazendas solo diferentes continuam dependendo de backend global com presença, persistência e validação no servidor.
