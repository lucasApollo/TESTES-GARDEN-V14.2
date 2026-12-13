# Roteiro de teste multiplayer real — v14.9

Os testes automatizados desta versão simulam conexões e confirmam o caminho de sincronização no código, mas não substituem uma sessão PeerJS real. Faça o teste com dois dispositivos em redes diferentes.

## Preparação
1. Publique todos os arquivos desta versão em um único endereço HTTPS.
2. Abra o mesmo endereço no computador do host e no celular/computador do cliente.
3. Para usar redes diferentes, deixe um dispositivo no Wi-Fi e o outro em 4G/5G com Wi-Fi desligado.
4. Confirme que os dois carregaram v14.9 e use nomes diferentes.

## Entrada e sincronização
1. O host cria uma sala e compartilha o código de quatro caracteres.
2. O cliente digita o código e entra.
3. Confirme que ambos veem os participantes e a mesma fazenda, dinheiro, nível, sementes e inventário compartilhados.
4. O host planta uma cultura. Confirme que o canteiro muda no cliente.
5. O cliente planta outra cultura. Confirme que o host e todos os outros clientes veem a mesma planta e que apenas uma semente foi consumida.
6. Repita a colheita em ambas as direções e confira se o inventário compartilhado e o estado do canteiro são idênticos.
7. Teste Pegar tudo quando houver plantas prontas.

## Aprovação do host
1. No cliente, envie um pedido de compra de sementes x1; depois teste x100.
2. Confirme que o pedido aparece somente na área de aprovação do host, com nome, item, quantidade e total.
3. Aceite um pedido e confirme que o saldo e o estoque compartilhados mudam para todos.
4. Repita recusando outro pedido e confirme que nada é debitado.
5. Teste venda individual e Vender tudo. Ambas devem exigir aprovação do host.
6. Teste encomendas; elas continuam fora da fila de aprovação.

## Rede instável
1. Com a sala aberta, desligue brevemente o Wi-Fi/4G do cliente.
2. Registre se o cliente reconecta e se recebe o snapshot mais recente.
3. Repita com o host perdendo conexão.
4. Registre o erro e o estado mostrado nos dois dispositivos.

## Limites conhecidos
- `TURN_SERVERS` está vazio. Uma rede escolar, empresarial ou móvel com NAT restritivo pode impedir a conexão direta.
- PeerJS ainda usa CDN externa com fallback para outra CDN.
- Se o host fechar a página, a transferência automática de liderança não está implementada.

## Informações para registrar se falhar
- Navegador e versão em cada aparelho.
- Tipo de rede de cada aparelho (Wi-Fi, 4G ou 5G).
- Em qual etapa ocorreu o erro.
- Texto de Status e mensagem completa de erro.
- Se a falha ocorreu na entrada, no plantio, na colheita, no chat ou em pedidos ao host.
