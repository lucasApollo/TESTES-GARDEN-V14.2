# Grow a Garden 2D — v14.3

## Multiplayer e permissões
- Corrigida a ação Pegar tudo para clientes: o pedido é enviado corretamente ao host e a colheita é aplicada à fazenda compartilhada.
- Somente o host pode vender frutas, tanto na interface quanto na validação de comandos recebidos.
- O histórico de vendas do host registra vendedor, data/hora, quantidade total, cada fruta/mutação e valor recebido; o painel não é enviado aos clientes.
- Host pode expulsar participantes; a pessoa expulsa recebe aviso, sai da sala e recupera seu save individual.
- Publicar o estado compartilhado não redesenha mais a aba ativa a cada plantio, evitando que o Laboratório de Fusão pisque ou perca a seleção.

## Preferências
- Adicionado modo escuro opcional e persistido por navegador.
- Adicionado player oficial Spotify Embed: o jogador cola link de faixa, álbum, artista ou playlist; o player fica local a cada navegador, sem transmitir áudio pela sala.
- Ao conectar o player Spotify, a música ambiente local é pausada para evitar sobreposição.

## Observações
- O Spotify é carregado pelo próprio iframe oficial e pode solicitar login do usuário dentro do player. Links Spotify devem ser `https://open.spotify.com/...` ou URI `spotify:`.
- Os participantes escutam música de forma independente; a sala não sincroniza nem retransmite áudio.
- O multiplayer P2P real ainda precisa de validação entre computadores em rede externa.
