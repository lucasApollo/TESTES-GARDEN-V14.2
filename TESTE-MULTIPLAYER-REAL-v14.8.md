# Teste multiplayer real — Grow a Garden v14.8

Este roteiro serve para validar duas instalações em redes diferentes. O teste precisa ser feito com dois dispositivos reais, pois uma simulação local não comprova conectividade P2P pela internet.

## Preparação

1. Publique a pasta completa da v14.8 em um único endereço HTTPS (por exemplo, GitHub Pages).
2. Abra exatamente o mesmo endereço nos dois dispositivos e confirme que ambos mostram v14.8.
3. Use dois dispositivos diferentes. Para redes distintas, deixe o computador do host no Wi-Fi e conecte o celular do cliente pelo 4G/5G, com o Wi-Fi desligado.
4. Escolha nomes diferentes para host e cliente.

## Roteiro

1. No dispositivo host, abra Multiplayer e crie uma sala. Anote o código.
2. No cliente, informe o código e entre. Confirme que os dois participantes aparecem na lista.
3. Plante e colha no host; confira se a alteração aparece no cliente. Repita plantando e colhendo pelo cliente.
4. Envie mensagens no chat em ambos os sentidos.
5. No cliente, solicite uma compra de sementes com quantidade x1 e depois x100. Confira se o host vê nome, item, quantidade e total.
6. No host, aceite uma compra e confirme saldo e sementes. Repita recusando outra compra.
7. No cliente, solicite a venda de uma fruta individual. Depois teste Vender tudo. No host, aceite uma e recuse a outra.
8. Com dois clientes conectados, ignore os pedidos de um deles por três minutos. Confirme que o segundo cliente continua podendo enviar solicitações.
9. Envie encomendas normalmente e confirme que elas não aparecem na fila de aprovação do host.
10. Teste uma desconexão breve de Wi-Fi/4G e registre se a sala se recupera ou se exige entrar novamente.

## Limitações conhecidas nesta versão

- O projeto aceita configuração TURN em `js/config.js`, mas `TURN_SERVERS` está vazio. Sem credenciais e serviço TURN ativo, conexões em redes com NAT/firewall restritivo podem falhar.
- PeerJS é baixado de duas CDNs externas (unpkg e jsDelivr). Se ambas estiverem indisponíveis, o modo multiplayer não inicia.
- A reconexão automática completa e a transferência do host quando ele fecha a página não estão implementadas. Se o host sair, a sala pode cair para todos.
- Uma conexão aprovada em Wi-Fi doméstico não garante funcionamento em redes móveis, escolares ou corporativas.

## Como registrar um erro

Anote o dispositivo/navegador de cada jogador, tipo de rede (Wi-Fi, 4G ou 5G), etapa em que falhou e mensagem exibida em Status. Se possível, envie uma captura de tela dos dois dispositivos.
