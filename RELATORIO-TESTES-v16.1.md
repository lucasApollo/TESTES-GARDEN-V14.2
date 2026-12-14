# Relatório de testes — SUPREMA v16.1

## Resultado

- **57/57 verificações estáticas/estruturais aprovadas.**
- **51/51 testes de execução simulada aprovados.**
- **108 verificações aprovadas no total.**
- Parsing CSS, sintaxe JS, referências locais e integridade dos 315 sprites passaram.
- Verificada a troca PT → EN → ES, a persistência em localStorage e a atualização do estado do seletor.
- Confirmada a remoção do botão, painel, script e estilos ativos do modo 3D.

## Alterações verificadas

- Fonte base ampliada para 16 px; texto auxiliar mínimo de 13 px; botões e campos com maior altura.
- Contraste reforçado em tema claro e escuro.
- Seletor de idioma delegado ao documento, não dependendo da recriação dos painéis.
- Observador de mutações reaplica traduções a textos inseridos dinamicamente.
- O jogo fica somente em 2D; a fazenda, o toque e a grade existentes foram preservados.

## Limitações

- Não foi possível concluir a captura visual automatizada no Chromium: o processo headless permaneceu ativo até atingir o limite de execução. Portanto, não declaramos validação visual de navegador aprovada.
- Traduções cobrem rótulos e mensagens comuns. Nomes de culturas, nomes próprios e mensagens ainda não cadastradas podem permanecer no idioma original.
- Multiplayer PeerJS real entre computadores e redes diferentes não foi testado nesta atualização.
