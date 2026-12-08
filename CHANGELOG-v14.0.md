# Grow a Garden 2D — v14.0

## Implementado
- Separação da base em scripts clássicos ordenados: config, áudio, core e sistemas.
- Correção do tutorial de primeira visita: removida chamada antes da declaração de `openTutorial`; abertura programada após o carregamento dos sistemas.
- Novo espaço de salvamento `gag-save-v14.0`. Preferências de áudio separadas.
- Áudio em loop com volume padrão de 60%, ajuste e preferência persistida.
- Fazenda inicial 3×3 com tamanho visual responsivo e limite 30×30.
- Expansões nos níveis 8, 16, 24, 32, 40, 48 e 56.
- Nível máximo 56.
- Bônus de expansão a cada três expansões: +5% crescimento e +5% chance de mutação.
- Progressão de raridades por rebirth: épica no 1º, lendária no 2º, cinco míticas no 3º, quinze no 4º e todas no 5º. Raridades superiores liberadas em rebirths posteriores.
- Requisitos de rebirth reorganizados sem metas redundantes de plantas/colheitas; primeiro rebirth mais acessível.
- Habilidades com efeitos integrados à economia, crescimento, mutação, pets e encomendas.
- Correção do fluxo de compra multiplayer: compras inválidas retornam erro ao cliente; compras válidas são publicadas pelo host.
- Probabilidade base de mutação não recebe bônus secretos por vizinhança de espécie; bônus vêm de fatores explícitos de jogo.
- Tutorial expandido para 23 etapas.
- Mantidos 30 pets, 10 ovos, fusão, biomas, fertilizantes, irrigadores, eventos e comerciantes.
- Sem rankings, Trade, Supabase ou mercado entre jogadores.

## Verificações executadas
- `node --check` nos quatro scripts JavaScript.
- Parsing do HTML.
- Parsing de todos os CSS.
- Conferência de caminhos locais referenciados.
- Integridade dos arquivos SVG e do MP3.
- Teste em DOM simulado: inicialização, grade inicial 3×3, tutorial, abas Loja/Pets/Habilidades/Encomendas/Laboratório/Biomas/Rebirth e interação de plantio/colheita simulada.

## Limitações conhecidas
- O multiplayer PeerJS depende de rede e servidores PeerJS externos; compra colaborativa foi verificada no código/fluxo local, mas não foi possível comprovar conexão real entre computadores distintos nesta execução.
- Não é possível garantir proteção absoluta contra adulteração em P2P no navegador; o host é a autoridade prática da sessão, não um servidor dedicado.
- O balanceamento econômico deve receber teste prolongado de partida real (40–50 minutos) por jogadores.

## Validação adicional em navegador Chromium (ambiente isolado)
- 14 painéis principais abertos e verificados com conteúdo não vazio.
- Catálogo de pets: 10 ovos, 30 pets e 3 pets por cada uma das 10 raridades.
- Árvore de habilidades: 12 habilidades renderizadas e melhoria de habilidade aplicada.
- Fertilizantes: compra, aplicação e efeito de crescimento, irrigação, mutação e colheita verificados.
- Colheita com fertilizante: fruta extra recebida e planta removida do canteiro.
- Encomenda: cálculo de sementes faltantes validado com frutas no inventário, sementes guardadas e plantas na fazenda.
- Progressão de loja: produtos ordenados por preço dentro de cada raridade; maior preço de semente e maior valor de venda superam 1.000.000 moedas.
- Bônus de rebirth isolados: +3% venda, +5% XP e +2% crescimento por rebirth, sem duplicação.
- Fusão: falha consome os dois ingredientes; resultado de melhoria fica acima da soma dos valores e respeita o limite de raridade dos ingredientes.
- Catálogo de frutas: 105 IDs de frutas correspondem exatamente a 105 SVGs, sem imagens ausentes.
- HTML: 74 IDs únicos, sem IDs duplicados; referências locais sem arquivos ausentes.
- Console e erros de execução: nenhum erro no roteiro de teste local.

## Limitações adicionais
- O teste de navegador usa estado local isolado e simula interações; não substitui uma sessão multiplayer real entre computadores.
- Não foi executado um ciclo completo de 40–50 minutos com jogadores para fechar o balanceamento econômico.
- A comunicação PeerJS requer acesso à rede e serviço PeerJS; não foi validada ponta a ponta nesta execução.
