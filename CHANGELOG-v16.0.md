# Grow a Garden 2D — SUPREMA v16.0

## Melhorias desta versão

- Padronizada a identificação do projeto como v16.0 e atualizados os parâmetros de cache dos módulos principais.
- Extraído o catálogo de culturas para `js/crops-data.js`. As culturas base, END e ASCENDED usam o mesmo formato de objeto, com 105 IDs únicos e suporte a 315 sprites PNG.
- Corrigida uma declaração duplicada de `CROPS` introduzida durante a extração dos dados.
- Encomendas agora possuem ação visível **Recusar**. A recusa remove a encomenda sem penalidade e registra `ordersDeclined`. As encomendas não possuem expiração.
- Catálogo de pets expandido para 10 raridades convencionais (Comum a Secreta) + Legends, com 51 pets únicos incluindo Cachorro Orelha.
- Adicionados 15 pets Divinos, Supremos e Secretos; IDs duplicados foram separados para preservar os dois companheiros.
- Habilidade de colheita dupla de pets conectada à colheita manual. O bônus acumula com as outras fontes de chance, com limite total de 65% para a colheita extra e limite de 38% proveniente dos pets.
- Mantido o ovo Legends de 30.000.000 moedas, com apenas Cachorro Orelha e recompensa garantida. Os dez ovos comuns têm chances progressivas do Orelha até 4,5%.
- Adicionada migração automática dos cinco slots nomeados da chave antiga `gag-save-slots-v15` para `gag-save-slots-v16`; o save principal `gag-save` permanece preservado.
- Identidade visual finalizada com acabamento cartoon/pixel-art, estilo de botões e painéis mais lúdico, filtros visuais para mutações, alvos maiores para toque e suporte a movimento reduzido.
- Atualizados testes e documentação para SUPREMA v16.0.

## Mantido da base

- 105 culturas e 315 sprites PNG.
- Expansão 3×3 inicial e aumento de uma linha/coluna a cada cinco níveis.
- Cinco qualidades de solo, custos altos para níveis superiores e persistência do solo no canteiro.
- Mutações Sombria, Cristalina, Fantasma e Flamejante.
- Cinco slots de save, tutorial obrigatório, missões, biomas, rebirth, modos claro/escuro, áudio externo, visão isométrica e multiplayer de sala compartilhada.
- Sinergias entre culturas plantadas lado a lado permanecem removidas.
- Fusão e rankings continuam fora do projeto.

## Limitações conhecidas

Trade, presentes e visitas entre fazendas individuais em modo solo não foram ativados: precisam de backend global com persistência, sessões e transações autoritativas. A hospedagem estática do GitHub Pages não fornece esse serviço. O multiplayer PeerJS existente conecta salas de fazenda compartilhada, mas a conectividade real varia por rede e ainda requer testes em dispositivos distintos.

A tradução PT/EN/ES cobre rótulos e mensagens comuns; não é uma tradução editorial completa de cada descrição e conteúdo dinâmico. A reprodução de música externa depende das regras do provedor.
