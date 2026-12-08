# Relatório de testes — Grow a Garden 2D v14.4

## Resultado automatizado

- 36/36 verificações estruturais aprovadas.
- 30/30 testes de execução simulada aprovados.
- `npm test` concluiu sem falhas.
- Foram validados: sintaxe dos módulos JS, parsing CSS, IDs HTML, referências locais, catálogo e SVGs, fórmula da economia, moedas inteiras, curva de XP, preços, biomas em ordem crescente, loja responsiva com x15, controles de teclado, tutorial obrigatório, exclusão da fusão, vendedores, histórico privado de compras e vendas, bloqueio de venda para clientes, expulsão, compras remotas, modo escuro, Spotify Embed, e tratamento simulado de `peer-unavailable`.
- Foi verificado o agrupamento das atualizações dos pets e a redução da frequência de snapshots de crescimento.

## Multiplayer: limite da validação

O erro `peer-unavailable` foi testado com uma simulação de evento PeerJS: o estado retorna ao modo solo, libera uma nova tentativa e apresenta mensagem explicativa. Isso não comprova conectividade PeerJS real. Antes de publicar para todos os amigos, faça um teste com duas máquinas em redes externas, validando entrada na sala, plantio, colheita, histórico de compras, expulsão e saída do host.

## Descrição das mudanças v14.4

- XP por nível: `ceil(80 × nível^1,95)`; bônus da melhoria de XP de 3% por nível e bônus de rebirth limitado a 25%.
- Preço das sementes aumentado pela curva de nível: fator `1 + (nível da cultura − 1)^1,35 × 0,42`, com multiplicador 1,30.
- Loja com x1, x5, x10, x15 e x25; cinco colunas em telas maiores e três em telas estreitas.
- Crescimento local processado a cada segundo; sincronização do progresso a cada três ciclos.
- Ações de pets agrupadas para redesenhar e transmitir a horta uma vez por rodada.
- Histórico de compras continua privado do host e contém comprador, produto, quantidade, categoria, data/hora e total.
- Expulsão com envio de aviso antes do encerramento da conexão.
- Removidos estilos residuais da antiga fusão.
- Tutorial obrigatório com cinco segundos mínimos por etapa e sem botão de pular/fechar.
