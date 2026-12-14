# Grow a Garden 2D — SUPREMA v16.2

Jogo de fazenda em navegador, com visual cartoon/pixel-art, progressão por níveis, biomas, mutações, pets, encomendas, saves nomeados e salas cooperativas.

## Iniciar localmente

1. Abra esta pasta no Visual Studio Code.
2. Use um servidor local (por exemplo, Live Server) para abrir `index.html` por HTTP. Não é recomendado testar multiplayer abrindo o arquivo diretamente com `file://`.
3. Para executar a suíte de testes, instale as dependências e rode:

```powershell
npm.cmd install
npm.cmd test
```

`npm.cmd` evita o bloqueio de execução do arquivo `npm.ps1` em algumas configurações do PowerShell.

## Publicar no GitHub Pages

Envie o conteúdo desta pasta para a branch que o GitHub Pages publica. O projeto é estático e não precisa de etapa de build. O `vendor/peerjs.min.js` local é carregado primeiro para reduzir a dependência de CDN; os endereços externos são apenas fallback.

## Sistemas principais

- Fazenda individual e salas cooperativas PeerJS; a fazenda compartilhada é autoritativa no host.
- Fazendas começam em 3×3 e expandem a cada cinco níveis: nível 5 = 4×4, 10 = 5×5, 15 = 6×6, 20 = 7×7, seguindo até 14×14.
- Catálogo central de 105 culturas em `js/crops-data.js`, com 315 sprites PNG (semente, crescimento e planta pronta).
- Dez raridades de pets, ovo Legends e 51 companheiros no catálogo, incluindo o Cachorro Orelha.
- Habilidades de pets: colher automaticamente, encontrar sementes, acelerar crescimento, conceder XP, ajudar em mutações e aumentar chance de colheita dupla.
- Encomendas podem ser entregues, compradas parcialmente (somente faltantes) ou recusadas sem penalidade; não têm prazo de expiração.
- Cinco qualidades de solo por canteiro: Pobre, Comum, Fértil, Rico e Lendário. Melhorias custam moedas e persistem quando uma planta é colhida.
- Mutações especiais Sombria, Cristalina, Fantasma e Flamejante, além das demais mutações existentes.
- Cinco slots de save nomeados, carregamento, substituição e exclusão; validação de dados importados e migração do save principal antigo.
- Idioma PT/EN/ES com seletor. O seletor PT/EN/ES responde por evento delegado, salva a escolha e reaplica traduções a painéis dinâmicos. A tradução cobre rótulos e mensagens comuns; nomes próprios e textos não cadastrados podem permanecer no idioma original.
- Interface cartoon/pixel-art em 2D (sem modo 3D), fontes maiores, alto contraste, controles com alvos maiores em telas pequenas, tema escuro e opção de movimento reduzido.
- Tutorial obrigatório, missões diárias e semanais, biomas, rebirth, melhorias, fertilizantes, irrigadores, enciclopédia e resumo de retorno após ausência.

## Mecânicas de pet

Pets de colheita recolhem frutas maduras periodicamente. Pets de sementes encontram uma semente elegível. Pets de crescimento aceleram plantas em progresso. Pets de mutação podem aplicar uma mutação a uma planta em crescimento. Pets de duplicação aumentam a chance de uma colheita manual entregar uma fruta adicional. O Cachorro Orelha reúne as habilidades e recebe um bônus superior.

Slots de pets: nível 5 = 1; nível 15 = 2; nível 25 = 3; nível 35 = 4; nível 50 = 5.

O ovo Legends custa 30.000.000 moedas, exige nível 56 e 9 rebirths, contém apenas o Cachorro Orelha e o entrega garantidamente. Os dez ovos convencionais têm chances progressivas de encontrar o Orelha: 0,1%, 0,5%, 1%, 1,5%, 2%, 2,5%, 3%, 3,5%, 4% e 4,5%.

## Multiplayer e limites de infraestrutura

O multiplayer PeerJS existente trabalha com salas cooperativas e fazenda compartilhada. Os comandos importantes passam por validação no host. Reconexão automática e transferência de host são tentativas de recuperação, não uma garantia de conexão em toda rede.

Os recursos abaixo **não estão implementados nesta versão estática**:

- presença global de jogadores em fazendas solo diferentes;
- visitar a fazenda individual de outro jogador sem alterar o save;
- trade e presentes de frutas/sementes entre fazendas solo;
- sincronização persistente de inventário entre servidores globais.

Esses recursos exigem um backend online permanente com identidade/sessões, presença, banco de dados e validação transacional no servidor. GitHub Pages sozinho não executa esse backend. A pasta `backend/` contém material auxiliar PeerServer/TURN, mas não implementa essa economia global.

## Áudio externo

O jogo reconhece links de Spotify, Deezer, YouTube/YouTube Music e eSound. A reprodução depende das políticas de incorporação, login, região, direitos e navegador de cada provedor. O jogo não consegue forçar uma faixa completa quando o serviço externo bloqueia ou limita o embed.

## Testes e limites

`npm.cmd test` executa verificações estáticas e simulações de lógica em Node.js. Isso cobre sintaxe, CSS, IDs, recursos locais, catálogo de sprites, progressão, pets, encomendas, saves e comandos simulados de sala. Não substitui um teste visual completo em navegador, nem teste PeerJS real entre computadores/rede móvel. Esses testes reais ainda precisam ser executados no ambiente de publicação.

Consulte `CHANGELOG-v16.2.md` e `RELATORIO-TESTES-v16.2.md`.
