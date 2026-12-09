# Changelog — v14.5

## Layout e navegação
- A página e o documento ficam fixos, sem rolagem geral.
- Menus, lojas, encomendas, mochila e painéis rolam internamente.
- No celular em pé, a fazenda ocupa a área principal e o menu abre em um painel sobreposto.
- O dimensionamento do tabuleiro usa largura e altura; fazendas grandes continuam navegáveis dentro da viewport.
- Adicionados zoom e alternância entre arrastar para plantar/colher e arrastar para mover a horta.
- Timer de crescimento por canteiro e aviso de plantas prontas após ausência.

## Progressão e conteúdo
- XP por tempo de espera, com teto de 3.000 e XP/s limitado a 3× a cenoura.
- Tabela completa de XP exportada em Markdown e JSON.
- Expansão gradual a cada cinco níveis, começando em 3×3.
- Dez missões diárias e setenta missões semanais mais exigentes.
- Encomendas progressivas, considerando valor individual e mutações.
- Ovo Legends por 30 milhões, garantido; doze ovos regulares com chances progressivas do Cachorro Orelha.

## Multiplayer e saves
- Compras de sementes e vendas pela mochila passam pela autorização do host.
- Ignorar é individual por jogador e dura três minutos.
- Validação no host de quantidades, saldo, itens disponíveis e solicitações repetidas.
- Encomendas não entram no fluxo de aprovação.
- Save estável com migração; atualização não apaga progresso.
- Novo jogo com confirmação, preservando preferências e bloqueado durante sala compartilhada.

## Aparência e estabilidade
- Modo escuro com contraste reforçado.
- Título do cabeçalho sempre preto.
- Probabilidades dos ovos continuam abertas depois de uma atualização da interface.
- Artes SVG individuais refeitas com cores por raridade e efeitos leves.
- Correção de variável não declarada na leitura do link do Spotify.
- Embed Spotify limitado a links `track` e `playlist`, sem prometer contornar restrições de reprodução do Spotify.
