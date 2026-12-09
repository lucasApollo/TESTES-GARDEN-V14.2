# Relatório de testes — Grow a Garden 2D v14.5

## Resultado automatizado

- **34/34 verificações estruturais** aprovadas.
- **38/38 testes de execução simulada** aprovados.
- `npm test` concluiu sem falhas na revisão final.
- Sintaxe dos seis módulos JavaScript, parsing de oito folhas CSS, HTML/IDs, referências locais, assets SVG, compatibilidade do save, nova confirmação, expansão, XP, encomendas, missões, ovos, tutorial, Spotify, modo escuro, permissões de sala, compras/vendas, bloqueio individual, validação de duplicatas, expulsão e tratamento simulado de `peer-unavailable` foram verificados.
- Catálogo contém 105 frutas e 105 arquivos SVG válidos, individualizados.

## Testes no navegador (Chromium)

A interface foi carregada no Chromium com os módulos JavaScript e CSS do projeto. Foram verificadas estas seis dimensões:

| Viewport | Página sem rolagem global | Fazenda visível dentro do layout |
|---|---|---|
| 1366×768 | Aprovado | Aprovado |
| 1920×1080 | Aprovado | Aprovado |
| 390×844 (retrato) | Aprovado | Aprovado |
| 844×390 (paisagem) | Aprovado | Aprovado |
| 360×640 (retrato) | Aprovado | Aprovado |
| 640×360 (paisagem) | Aprovado | Aprovado |

Também foram verificados:
- Rolagem das missões dentro do painel, mantendo `scrollY = 0`.
- Modo escuro ativo e cores de texto/fundo calculadas no navegador.
- Painel de probabilidade do ovo permanecendo aberto após `updateUI()`.
- Modal de novo jogo abrindo e ação Cancelar mantendo o save.
- Tutorial aparecendo automaticamente, com botão desabilitado inicialmente e habilitado após três segundos.
- Nenhum erro JavaScript (`pageerror`) durante o carregamento e as interações simuladas no navegador.

## Limites dos testes externos

- **PeerJS real:** não foi possível estabelecer nesta sessão uma sala com dois computadores em redes externas. Expulsão, protocolos e validações foram testados com simulação local, não como uma sessão multiplayer real de ponta a ponta.
- **Spotify integral:** foi testado parsing de links de música/playlist e criação do iframe oficial com `encrypted-media`. Não é possível confirmar áudio completo sem abrir o Spotify com uma conta real; o próprio Spotify pode limitar a reprodução a uma prévia conforme conta, faixa e região.
- **Toque físico:** o gesto de arrastar foi verificado por implementação e eventos de navegador, mas não em um celular físico.

## Observação de compatibilidade

A chave principal do save permanece `gag-save`. O jogo procura saves das versões anteriores e migra os dados sem zerar a fazenda. A ação de apagar o save é explícita, exige confirmação e não pode ser usada durante uma sala compartilhada. O save somente é excluído depois que o jogador confirma.
