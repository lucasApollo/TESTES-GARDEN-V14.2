# Relatório de testes — SUPREMA v16.0

## Resultado

- **55/55 verificações estáticas/estruturais passaram.**
- **51/51 testes de execução simulada passaram.**
- Total: **106 verificações automatizadas aprovadas**.

## Verificações estruturais

Incluem sintaxe dos módulos JavaScript, parsing do CSS, unicidade de IDs HTML, existência de referências locais, correspondência de versão/cache, catálogo centralizado de 105 culturas, 315 imagens PNG válidas e distintas, arquivos de áudio, estrutura de saves, progressão por nível, layout responsivo, mutações, encomendas, pets, localização PT/EN/ES, multiplayer e ausência de sinergia entre culturas adjacentes.

## Simulações de runtime

Incluem inicialização em DOM simulado, renderização de abas, bloqueio de sementes, plantio/colheita, cálculo/entrega/recusa de encomendas, preços e XP, compras de faltantes, saves, habilidades de pets, colheita dupla manual, ovos, pedidos de compra/venda com aprovação do host, expulsão e handshake de sala simulado.

## O que estes testes não comprovam

- Não foi concluída uma inspeção visual automatizada em navegador real nas resoluções desktop e mobile.
- Não foi executado um teste de multiplayer PeerJS entre dois dispositivos em redes diferentes.
- Não foram testadas conexões globais de trade/visita entre fazendas solo, porque essas funções dependem de backend global e não fazem parte desta build estática.
- O comportamento final de embeds de Spotify, Deezer, YouTube e eSound depende das restrições dos próprios provedores.

## Como repetir

Na pasta do projeto:

```powershell
npm.cmd install
npm.cmd test
```

`npm.cmd` pode ser usado no PowerShell do Windows para evitar o bloqueio de política de execução do script `npm.ps1`.
