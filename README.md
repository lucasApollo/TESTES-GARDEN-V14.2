# Grow a Garden 2D — SUPREMA v16.4

Jogo de fazenda para navegador, com visual cartoon/pixel-art, fazenda em 2D, progressão por níveis, biomas, mutações, pets, encomendas, saves nomeados e salas cooperativas.

## Iniciar localmente

1. Abra esta pasta no Visual Studio Code.
2. Use um servidor local, como Live Server, para abrir `index.html` por HTTP. Não é recomendado testar multiplayer abrindo o arquivo diretamente com `file://`.
3. Para executar os testes, instale as dependências e rode:

```powershell
npm.cmd install
npm.cmd test
```

`npm.cmd` evita o bloqueio de execução do arquivo `npm.ps1` em algumas configurações do PowerShell.

## Publicar no GitHub Pages

Envie o conteúdo desta pasta para a branch publicada pelo GitHub Pages. O projeto principal é estático e não precisa de etapa de build. O `vendor/peerjs.min.js` local é carregado primeiro para reduzir a dependência de CDN; os endereços externos são apenas fallback.

## Sistemas principais

- Fazenda individual e salas cooperativas PeerJS; a fazenda compartilhada é autoritativa no host.
- Fazendas começam em 3×3 e expandem a cada cinco níveis: nível 5 = 4×4, 10 = 5×5, 15 = 6×6, 20 = 7×7, seguindo até 14×14.
- Catálogo central de 105 culturas em `js/crops-data.js`, com 315 sprites PNG (semente, crescimento e planta pronta).
- Dez raridades convencionais de pets e Legends, com 51 companheiros no catálogo. A raridade Legends contém somente o Cachorro Orelha.
- Habilidades de pets: colher automaticamente, encontrar sementes, acelerar crescimento, conceder XP, ajudar em mutações e aumentar a chance de colheita dupla.
- Encomendas podem ser entregues, compradas parcialmente (somente itens faltantes) ou recusadas sem penalidade; não têm prazo de expiração.
- Cinco qualidades de solo por canteiro: Pobre, Comum, Fértil, Rico e Lendário. Melhorias custam moedas e persistem quando uma planta é colhida.
- Mutações especiais Sombria, Cristalina, Fantasma e Flamejante, além das demais mutações existentes.
- Cinco slots de save nomeados, carregamento, substituição e exclusão; validação de dados importados e migração do save principal antigo.
- Idioma PT/EN/ES com seletor. A escolha é salva e reaplicada aos painéis dinâmicos; nomes próprios e textos não cadastrados ainda podem permanecer no idioma original.
- Interface 2D cartoon/pixel-art. O tema claro usa texto preto e superfícies neutras; o tema escuro usa painéis grafite com texto claro. Os componentes de loja, mochila, encomendas, enciclopédia e biomas usam estilos compactos de contraste reforçado.
- Tutorial obrigatório, missões diárias e semanais, biomas, rebirth, melhorias, fertilizantes, irrigadores, enciclopédia e resumo de retorno após ausência.

## Loja, encomendas e coleção

A loja separa as sementes por raridade e mostra quantidades de compra com valores de compra e venda estimada. As melhorias básicas exibem nível, efeito atual e custo seguinte. A mochila não usa filtros de busca ou favoritos. A enciclopédia agrupa as culturas por raridade e acompanha as mutações descobertas. Os biomas exibem claramente os estados EM USO, DESBLOQUEADO e BLOQUEADO.

## Áudio e pesquisa de música

A única música de fundo é `assets/audio/relaxed-scene.mp3`, em loop. Sons de efeitos e sons ambientes têm controles independentes.

O Player de música permite pesquisar por nome de música, álbum ou artista. Os resultados aparecem dentro do jogo e a seleção toca a prévia no próprio painel, sem seletor de plataforma e sem abrir outra aba. A busca consulta o catálogo de pesquisa da Apple/iTunes; as prévias dependem da disponibilidade regional e geralmente são trechos curtos. Não é possível garantir a faixa completa para todo resultado.

## Configuração de rede

A configuração avançada TURN foi retirada da interface do jogador. Uma instância própria pode ser configurada pelo responsável pela implantação em `js/config.js` (`TURN_SERVERS`), sem expor credenciais para quem joga. A configuração TURN não é necessária em todas as redes e não garante conectividade universal.

## Multiplayer e limites de infraestrutura

O multiplayer PeerJS existente trabalha com salas cooperativas e fazenda compartilhada. Os comandos importantes passam por validação no host. Reconexão automática e transferência de host são tentativas de recuperação, não garantia de conexão em toda rede.

Os recursos abaixo **não estão implementados nesta versão estática**:

- presença global de jogadores em fazendas solo diferentes;
- visitar a fazenda individual de outro jogador sem alterar o save;
- trade e presentes de frutas/sementes entre fazendas solo;
- sincronização persistente de inventário entre servidores globais.

Esses recursos exigem um backend online permanente com identidade/sessões, presença, banco de dados e validação transacional no servidor. GitHub Pages sozinho não executa esse backend. A pasta `backend/` contém material auxiliar PeerServer/TURN, mas não implementa essa economia global.

## Testes e limites

`npm.cmd test` executa verificações estruturais e simulações de lógica em Node.js. A v16.4 passou em **63 verificações estruturais e 54 testes simulados**. Isso cobre sintaxe, CSS, IDs, recursos locais, catálogo de sprites, progressão, pets, encomendas, saves, interface da enciclopédia/biomas e comandos simulados de sala.

Os testes automatizados não substituem uma inspeção visual manual em diferentes resoluções, nem um teste PeerJS real entre computadores e redes diferentes. Consulte `RELATORIO-TESTES-v16.4.md` para detalhes e limitações.
