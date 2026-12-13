# TURN próprio com Coturn

Este diretório contém uma configuração inicial para instalar um servidor TURN em uma VPS com IP público.

1. Instale Docker e Docker Compose na VPS.
2. Copie `.env.example` para `.env` e defina domínio, usuário e senha fortes.
3. Libere no firewall UDP/TCP 3478 e UDP 49160-49200.
4. Execute `docker compose up -d`.
5. Em Configurações > Multiplayer > Configuração avançada TURN, cada participante informa `turn:SEU_DOMINIO:3478`, o mesmo usuário e senha.

O serviço precisa de um endereço IP público/DNS e portas liberadas. O arquivo não cria nem hospeda uma VPS. Para produção, configure `external-ip` se o servidor estiver atrás de NAT e use TLS/DTLS conforme o seu ambiente. Não coloque as credenciais no repositório.
