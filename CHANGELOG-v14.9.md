# Changelog — Grow a Garden 2D v14.9

## Multiplayer cooperativo
- Plantio e colheita de clientes passaram a usar `roomCommand` com `actionId` único e `roomSessionId`.
- O host valida o índice, a semente disponível, a cultura desbloqueada e o estado do canteiro antes de aplicar plantio/colheita.
- Alterações aceitas são aplicadas pelo host e propagadas por snapshot da fazenda para todos os participantes.
- Ações inválidas recebem `roomActionError`; duplicatas são deduplicadas pela sessão.
- Host e participante chamam a mesma função `createPeer()`, usando o mesmo conjunto de parâmetros ICE/STUN e os servidores TURN que forem configurados.
- Compras e vendas continuam no fluxo de solicitação e aprovação do host, sem mutação local antecipada.

## Música
- Pesquisa por nome para Spotify, Deezer, YouTube, YouTube Music e eSound, abrindo os resultados oficiais e mantendo um link de fallback.
- Instrução explícita para copiar o link da faixa escolhida e colar no campo “Coloque o link da sua playlist/música”.
- Mensagens do player explicam limitações de reprodução/preview dependentes das plataformas e do suporte a mídia protegida.
- Toast apresenta o provedor correto.

## Interface e sistemas
- Menu por ESC com seção atual indicada e sem caret animado.
- Removidos controles manuais de zoom/ajuste; câmera isométrica permanece movimentável.
- Informações duplicadas de frutas em alta/clima removidas da loja.
- Rótulos de XP da loja explicitam plantio e colheita.
- Seleção de frutas em alta considera as raridades liberadas, sem excluir por saldo insuficiente.
- Mantidos 36 pets: sete ovos normais com cinco pets cada e ovo Legends exclusivo do Cachorro Orelha.
- Redefinição de habilidades custa 100.000 moedas.
- Biomas removidos como seção redundante da Enciclopédia; Oficina sem painel de máquinas de produção.
- CSS consolidado em `styles-v14.9.css`; removidos elementos legados de combo/frenesi não utilizados.
