# Grow a Garden 2D — versão 14.2

Projeto estático em HTML, CSS e JavaScript. Não precisa de etapa de build para abrir localmente ou publicar em hospedagem estática.

## Destaques da v14.2
- Economia de venda progressiva por raridade, de 1,5× (Comum) até 2,5× (Secreta).
- Valores unitários e saldo sempre inteiros.
- HUD com alto contraste para saldo, nível, clima e cronômetro, inclusive em biomas escuros.
- Preserva os sistemas e a identidade visual delicada da v14.1.

## Executar localmente
1. Extraia o ZIP.
2. Abra a pasta `grow-a-garden-v14.2` no Visual Studio Code.
3. Abra `index.html` com uma extensão de servidor local, como Live Server.

## Testes
Instale Node.js, execute `npm install` e depois `npm test` na raiz do projeto. Os testes verificam sintaxe, arquivos locais, catálogo, economia e interações simuladas.

## Observação sobre o multiplayer
O multiplayer usa PeerJS. Uma sessão real entre computadores e redes distintas precisa ser testada com dois navegadores; o teste automatizado local não comprova conectividade externa.

## Salvamento
A versão 14.2 utiliza a chave `gag-save-v14.2` e inicia uma nova temporada, mantendo o comportamento de reset entre versões adotado pelo projeto. Exporte o progresso antes de atualizar caso deseje guardar uma cópia.
