# Grow a Garden 2D — SUPREMA v16.4

## Correções de interface e acessibilidade

- Padronizadas as letras em preto no tema claro, incluindo números, preços, etiquetas, botões, estados e textos dinâmicos.
- Reformulado o tema escuro com painéis grafite e texto claro; controles e contadores usam fundos neutros e contraste consistente.
- Removidos os fundos amarelos dos componentes da interface, inclusive contadores, botões de quantidade, estados, avisos, etiquetas e cartões de raridade. Efeitos amarelos próprios das mutações no canteiro continuam fazendo parte da arte do jogo.
- Reduzidos os tamanhos dos botões de compra por quantidade e dos valores Compra/Venda na seção Sementes por raridade.
- Reduzidos e alinhados os valores das melhorias básicas, mantendo nível, efeito atual e custo do próximo nível visíveis.
- Reconstruídas as encomendas em cartões compactos com cliente, dificuldade, recompensa, XP, quantidade necessária, estado, compra de itens faltantes, entrega e recusa. Corrigido o cabeçalho interno para não herdar o fundo verde do cabeçalho principal.
- Reorganizada a enciclopédia em grupos expansíveis por raridade, cartões individuais de cultura e marcadores de mutações descobertas.
- Refeitos os cartões de biomas, com estados `EM USO`, `DESBLOQUEADO` e `BLOQUEADO` e botão de ação legível.
- Removida a configuração avançada de TURN da interface do jogador. A configuração de servidor, se necessária, continua disponível somente como configuração de implantação em `js/config.js`.
- Mantida a mochila sem filtros de busca ou favoritos.

## Música e pesquisa

- Removidos os seletores de plataforma e os campos de link do Spotify/Deezer/YouTube/eSound.
- Adicionada busca interna por nome de música, álbum ou artista. Os resultados aparecem dentro do painel do jogo, sem abrir outra aba ou direcionar o usuário para outro site.
- As faixas disponíveis podem ser ouvidas pelo controle de áudio interno. O catálogo de pesquisa fornece prévias curtas quando disponíveis; não garante reprodução integral de todas as músicas.
- Removidas as trilhas alternativas `original-dawn.wav`, `original-garden.wav`, `original-night.wav` e `original-rain.wav`. A música de fundo permanece apenas `assets/audio/relaxed-scene.mp3`.

## Preservado

- Jogo em 2D, sem modo 3D.
- Progresso e chave de save existentes, pets e suas habilidades, missões, rebirth, oficina, multiplayer, expansões de fazenda e cinco espaços de save.
- Raridade Legends contém somente o Cachorro Orelha.
- Bônus de sinergia entre culturas vizinhas continua removido.
