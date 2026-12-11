# Changelog — v14.8

## Interface e jogabilidade
- Tutorial obrigatório sem temporizador de três segundos entre etapas.
- Timers de crescimento atualizados a cada segundo e exibidos sempre em segundos.
- Remoção dos bônus e indicadores de sinergia entre plantas vizinhas.
- Loja com quantidades 1, 5, 10, 25, 50 e 100.
- Probabilidades da Semente Misteriosa visíveis antes da compra.
- Margens de venda reduzidas ligeiramente e sementes mais caras.
- Progressão de raridades superiores dividida em duas metades por raridade e por dois rebirths.

## Multiplayer e dados
- Fila FIFO de solicitações comerciais com uma única notificação visível ao host.
- Solicitações individuais de venda e venda de todo o inventário pelos clientes, ambas aprovadas pelo host.
- Backups rotativos com cinco snapshots e validação de JSON importado.
- Configuração ICE extensível para TURN; remoção do fallback baseado em `document.write`.

## Visual e mobile
- CSS consolidado com a ordem de cascata anterior preservada.
- Áreas de toque maiores, layout responsivo, suporte a retrato/paisagem e rolagem interna.
- Cartão de aprovação compacto no canto inferior esquerdo.
- Visualização isométrica 2.5D com relevo.
- Tela de boas-vindas de retorno com resumo da ausência.
- Modo escuro e contraste dos timers reforçados.

## Música
- Campo “Coloque o link da sua playlist/música”.
- Reconhecimento de Spotify, Deezer, YouTube/YouTube Music e eSound, respeitando limitações de incorporação dos serviços.

## Correção final de revisão
- Texto residual do tutorial que ainda mencionava espera de três segundos foi atualizado; o botão de próxima etapa continua habilitado imediatamente.
