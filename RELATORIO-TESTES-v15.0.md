# Relatório de testes — Grow a Garden 2D v15.0

## Resultado automatizado

Execução de `npm test` nesta pasta de projeto:

- **53/53 verificações estruturais/estáticas aprovadas.**
- **47/47 testes de execução simulada aprovados.**
- Sintaxe dos módulos JavaScript, parsing CSS, IDs HTML, referências locais, catálogo de culturas, SVGs, áudio e regras principais verificadas.

## Multiplayer verificado por simulação

- O host recebe comandos remotos com sessão e ID único.
- Plantio e colheita de participantes são validados pelo host, aplicados uma vez e replicados aos clientes.
- Pedidos de compra/venda continuam aguardando aprovação do host.
- A transferência de host foi simulada: o sucessor escolhido abre novamente o mesmo código, assume o papel de host e mantém seu backup de fazenda individual.
- A eleição após perda do host foi verificada estruturalmente, mas não foi exercitada em WebRTC real.

## Outros recursos verificados

- Cinco slots independentes de save com salvar, carregar, excluir e validação.
- Solo em cinco qualidades, custos progressivos e persistência após colheita manual e automática.
- Quatro mutações novas com efeitos e chances específicos.
- Seletor PT/EN/ES e armazenamento da preferência.
- Configuração TURN por navegador, sem credenciais fixas no repositório.
- Modelos de servidor PeerJS/Coturn e script de vendorização local.

## O que não foi possível comprovar neste ambiente

- Conexão PeerJS/WebRTC real entre duas redes ou operadoras diferentes.
- Eficácia de um servidor TURN real, pois é necessário hospedar Coturn e fornecer credenciais.
- Transferência de host após fechamento abrupto: o mecanismo usa aviso `pagehide` e eleição de melhor esforço, mas os navegadores não garantem a entrega desse aviso ao fechar/encerrar o processo.
- PeerServer próprio em produção: o código está incluído, mas precisa ser hospedado num serviço Node HTTPS.
- Biblioteca PeerJS local: o script de geração está incluído, mas `vendor/peerjs.min.js` não pôde ser obtido devido à falha de resolução de DNS dos CDNs durante a preparação. O carregamento tem fallback para CDN.
- Trade/presentes/visitas globais entre fazendas solo independentes: exigem backend global persistente, autenticação e implantação fora do GitHub Pages.
- Teste visual completo em Chromium: a execução headless excedeu o limite de tempo neste ambiente.
- Toques reais em dispositivos físicos iOS/Android.

## Roteiro real recomendado

1. Publique a mesma versão em HTTPS.
2. Abra o jogo em dois dispositivos ligados a redes diferentes (por exemplo, Wi-Fi e 4G/5G).
3. Crie uma sala no primeiro dispositivo e entre pelo código no segundo.
4. Plante e colha em ambos e confira a atualização nos dois lados.
5. Faça solicitação de compra e de venda no participante; confirme que o estado só muda após aceitar no host.
6. Saia da sala pelo botão no host e confirme que o sucessor assume o mesmo código e que o outro jogador reconecta.
7. Repita fechando a aba do host para avaliar a transferência de melhor esforço.
8. Para redes restritivas, configure TURN verdadeiro nos dois navegadores e repita.
