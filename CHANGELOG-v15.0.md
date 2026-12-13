# Grow a Garden 2D v15.0

## Recursos e correções
- Continuidade do estado cooperativo: comandos de plantio/colheita passam pelo host, com validação, IDs únicos, deduplicação e snapshots para os participantes.
- Transferência de liderança ao host sair pelo botão; aviso de transferência também é enviado em `pagehide`. Clientes tentam eleição determinística se perderem o host.
- A fazenda pessoal de um participante continua salva separadamente quando ele entra na sala e também quando assume a liderança.
- Cinco saves nomeados: salvar, carregar e excluir; JSON validado antes de ser aceito.
- Solo por canteiro com cinco qualidades persistentes e custos progressivos.
- Mutações Sombria, Cristalina, Fantasma e Flamejante com probabilidades e efeitos de crescimento/valor.
- Idiomas português, inglês e espanhol para os rótulos e textos comuns da interface.
- TURN configurável localmente sem publicar credenciais no repositório.
- Incluídos modelos de PeerServer próprio e Coturn, e script para gerar cópia local do cliente PeerJS.
- Interface mobile, navegação de menu e recursos já existentes foram preservados.

## Limitações conhecidas
- O arquivo `vendor/peerjs.min.js` deve ser gerado pelo usuário com `npm install` e `npm run vendor:peerjs` em ambiente com internet antes de publicar; neste ambiente não foi possível baixar o pacote por falta de resolução de DNS.
- TURN exige VPS/provedor e credenciais próprios. O modelo Coturn não representa um servidor TURN já hospedado.
- Trade, presentes e visitas entre fazendas solo distintas necessitam de backend global persistente, ainda não publicado/configurado.
- Transferência automática foi testada por simulação; precisa de teste real entre duas redes, principalmente na queda abrupta do host.
- Não houve teste visual em celular físico.
