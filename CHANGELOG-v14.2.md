# Grow a Garden 2D — v14.2

## Economia por raridade
- Venda-base definida em 1,5× o preço da semente para frutas comuns.
- Multiplicadores aumentam progressivamente por raridade: 1,6× Incomum; 1,7× Rara; 1,8× Épica; 1,9× Lendária; 2,0× Mítica; 2,1× Celestial; 2,2× Divina; 2,3× Suprema; 2,5× Secreta.
- O arredondamento é sempre para cima no preço-base e para inteiro no valor unitário final. Não há frações de moeda no saldo ou em vendas.
- Frutas especiais não compráveis mantêm seus valores próprios de recompensa.

## HUD e legibilidade
- Indicadores de saldo, nível/XP, clima, fruta em alta e contagem regressiva ganharam fundos próprios e texto escuro de alto contraste.
- Corrigida a regra dos biomas que forçava os textos do cabeçalho para branco sobre etiquetas claras.
- Espaçamento do HUD ajustado para telas menores; cronômetro e clima permanecem legíveis.

## Versão e salvamento
- Versão 14.2; nova chave de salvamento `gag-save-v14.2` para manter a política de temporada nova por atualização.

## Validação
- `npm test` executa verificações estáticas e testes de interação simulada.
- O ambiente de teste não substitui partidas longas nem valida uma conexão PeerJS real entre computadores.
