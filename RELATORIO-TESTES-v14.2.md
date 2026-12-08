# Relatório de validação — Grow a Garden 2D v14.2

## Alterações verificadas
- Multiplicadores de venda progressivos: Comum 1,5×; Incomum 1,6×; Rara 1,7×; Épica 1,8×; Lendária 1,9×; Mítica 2,0×; Celestial 2,1×; Divina 2,2×; Suprema 2,3×; Secreta 2,5×.
- Preço unitário de venda arredondado para inteiro; saldo carregado e recebido pela sala também normalizado para moeda inteira.
- Preço de semente, valores de venda, mutações e bônus continuam usando a função de venda central para culturas. Produtos processados também arredondam o preço unitário.
- Etiquetas de saldo, nível/XP, clima, fruta em alta e cronômetro com cores de alto contraste e regra específica que vence o texto branco forçado pelos biomas.

## Testes automatizados
Execute `npm install` e depois `npm test`. Nesta revisão, passaram 21 verificações estáticas/estruturais e 12 testes de execução simulada. O comando verifica sintaxe JavaScript, parsing CSS, IDs e caminhos do HTML, catálogo e ilustrações, economia, progressão, sistemas principais, arredondamento de preços para todas as culturas compráveis e interações por DOM simulado.

## Limitações
- Teste DOM simulado não é uma partida gráfica real.
- É necessário validar visualmente em diferentes larguras de tela e em cada bioma.
- Multiplayer PeerJS entre dois computadores/redes distintas não é validado pelo teste local.
- O balanceamento deve ser observado em uma sessão longa, pois os bônus de habilidade, rebirth, clima e eventos se acumulam com a venda-base.

Não é correto declarar ausência total de bugs sem esses testes reais adicionais.
