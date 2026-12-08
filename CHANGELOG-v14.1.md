# Grow a Garden 2D — v14.1

## Alterações desta versão
- Nova identidade visual pastel, mais acolhedora: tons de verde suave, creme, rosa e lilás; cartões e modais arredondados; sombras discretas; botões com estados de hover/foco; menu agrupado e mais leve.
- Tema visual isolado em `theme-cute.css`, carregado depois das folhas existentes.
- Área clicável da fazenda preservada; o tema não desativa `pointer-events` nos canteiros.
- Economia: fórmula única de valor de venda por raridade, com margens progressivas para manter escalonamento entre categorias e evitar a fórmula antiga inconsistente.
- Encomendas: cálculo da recompensa apresentado na tela e valor efetivamente pago usam a mesma função.
- Mantida a verificação de faltantes das encomendas, contabilizando frutas em estoque, sementes guardadas, plantas em crescimento e frutos prontos na fazenda.
- Chaves de salvamento e preferências alteradas para `gag-save-v14.1` e `gag-prefs-v14.1`, iniciando uma nova temporada.

## Testes executados nesta entrega
- 20 verificações estruturais: sintaxe dos scripts, parsing CSS, HTML sem IDs duplicados, referências locais, arquivos SVG/MP3, versão/cache, 105 frutas/ilustrações, economia, progressão, bloqueios de nível/rebirth, encomendas, semente misteriosa, pets/ovos, biomas/habilidades, fusões, eventos/comerciantes, tema e ausência de Supabase/rankings/Trade.
- 9 testes de interação simulada: inicialização, renderização de abas, bloqueio de sementes, plantio, colheita, cálculo de encomenda, pagamento igual ao valor exibido, compra apenas dos itens faltantes e consumo de ingredientes na falha de fusão.

## Limitações que permanecem
- O multiplayer PeerJS entre dois computadores não foi validado ponta a ponta; depende de rede e do serviço PeerJS externo.
- O balanceamento econômico precisa de uma partida prática prolongada (40–50 minutos) para confirmar o ritmo de progressão em condições reais.
- P2P com host no navegador não oferece segurança equivalente a um servidor autoritativo dedicado.
- Os testes simulados não conseguem reproduzir todas as ações, latência e condições de uma partida real. Não é correto afirmar que o jogo está livre de todos os bugs.
