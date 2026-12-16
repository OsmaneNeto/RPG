# ADR 0013 — Mesa online: WebRTC em estrela, sinalização cifrada pelo ntfy.sh e medida da conexão

- Status: aceito, em 16/12/2026.
- Contexto: sem servidor nosso, sem túnel, sem instalar nada e sem biblioteca (nada de PeerJS ou socket.io). Os jogadores estão atrás do roteador de casa. Navegador tem WebRTC (DataChannel) e `fetch`/`EventSource`; o ntfy.sh é um serviço público e gratuito de mensagens com CORS aberto (conferido: OPTIONS 200 com `Access-Control-Allow-Origin: *`, POST 200; mensagem acima de 4096 bytes vira anexo).

## Decisão
- **Interface de transporte** (`REDE.transporte(tipo)`): `iniciar(ev)`, `enviar(par, texto)`, `desligar(par)`, `fechar()`. Três implementações: `webrtc` (a de verdade), `local` (BroadcastChannel, duas abas na mesma máquina, para testar) e `memoria` (central em memória com atraso e perda simulados, para os testes no Node).
- **WebRTC em estrela**: cada espelho tem um RTCPeerConnection com o anfitrião, um DataChannel ordenado. STUN públicos (Google e Cloudflare); TURN opcional, do próprio jogador (campo no painel, só `turn:`/`turns:`).
- **Sinalização automática pelo ntfy.sh**: o código da sala (ADR 0015) gera, por SHA-256, o tópico (`vaelmor-` + 32 hex; o código nunca vai cru) e, por PBKDF2 (150 mil voltas, SHA-256), a chave AES-GCM-256. Toda mensagem do tópico é cifrada (IV de 12 bytes, AAD = tópico, formato `v1.<z>.<base64url>`), com hora (recusa se tiver mais de 3 minutos). ICE sem trickle: uma oferta do espelho, uma resposta do anfitrião; a oferta se repete a cada 12 s (até 6 vezes) até o canal abrir; texto grande se divide em pedaços de 3500 caracteres.
- **Escuta do tópico em duas vias**: o fluxo SSE (`/sse`, instantâneo em casa) e, junto, consultas curtas `GET /json?poll=1&since=<último id>` — o espelho a cada 2,5 s enquanto não liga; o anfitrião a cada 4 s nos 3 minutos depois de abrir ou de alguém chamar, e a cada 8 s no resto. O id de cada mensagem evita repetição. Motivo medido aqui: atrás do proxy da empresa o SSE nem abriu em 36 s, e o canal levou 91 s para abrir; com a consulta curta, 4,3 s.
- **Sinalização manual (sem ntfy)**: o anfitrião gera um convite (`VMC…`, SDP comprimido em base64url), o jogador cola e devolve a resposta (`VMR…`) por WhatsApp.
- **Canal** (`REDE.canal`): JSON, quadros de 16000 caracteres, ordem garantida por par, limite de tamanho e de quadros por lado (espelho→anfitrião: 64 KB e 6 quadros, sem compressão — o anfitrião recusa `Z` vindo de espelho; só a cópia pedida pelo anfitrião passa de 64 KB), batimento a cada 1 s.
- **Medida da conexão**: ping `P<seq>.<t>` a cada 3 s, o outro lado devolve `Q…`; RTT e jitter em média móvel (0,7/0,3), perda nos últimos 20 pings (sem resposta em 9 s = perdido), 15 s em silêncio = caiu. Do WebRTC, `getStats()` do par de candidatos escolhido: `currentRoundTripTime`, `availableOutgoingBitrate`, bytes, tipo dos candidatos (host/srflx/relay) e "direta" × "por retransmissão (TURN)". No painel: barras (verde, amarelo, vermelho), ms, detalhes no `title`, "visto há N s"; ruim duas vezes seguidas vira aviso no chat da mesa ("Fulano está com a conexão instável"); queda também. O espelho vê a própria ligação na barra de cima.
- **"Testar conexão"**: o ntfy.sh responde (`/v1/health`)? O STUN responde? Com dois servidores STUN, se o mesmo IP aparece com portas diferentes, o NAT é simétrico (pode precisar de TURN). Resultado em frase simples.
- **Reconexão**: o espelho guarda código, assento e token; caiu = tenta de novo (1,5 s, depois a cada 4 s no local e 15 s no WebRTC, até 40 vezes), volta no mesmo assento. O anfitrião guarda a sala e os assentos no `localStorage` e pode "Reabrir a mesa" com o mesmo código.

## Alternativas
1. **Servidor de sinalização próprio (WebSocket).** Exige backend pago ou túnel; fora das regras.
2. **PeerJS ou outro serviço de broker.** Biblioteca de terceiros e um servidor que vê o SDP em claro.
3. **Só o código colado (sem ntfy).** Funciona em qualquer rede, mas pede ida e volta pelo WhatsApp a cada jogador. Ficou como reserva.
4. **Malha (todos com todos).** Sem ganho: o anfitrião é a autoridade de qualquer jeito (ADR 0012).

## Consequências
- Boas:
  - nada para instalar nem pagar; o ntfy.sh vê só mensagens cifradas num tópico com nome de hash;
  - poucas mensagens: uma oferta e uma resposta por entrada;
  - funciona atrás de proxy que segura o SSE (pelas consultas curtas).
- Ruins:
  - NAT simétrico dos dois lados (comum em rede de empresa e em 4G) não liga direto: precisa de TURN, que não é grátis de forma confiável; o jogo só aceita o do jogador. Medido aqui: rede da empresa com NAT simétrico;
  - P2P mostra o IP de cada um ao anfitrião (e vice-versa), como numa chamada de vídeo; o TURN esconde (ADR 0015);
  - o ntfy.sh tem limite de pedidos (repõe 1 a cada 5 s, com folga de 60); a consulta do anfitrião a cada 8 s cabe, mas uma mesa aberta por dias gasta pedidos à toa — fechar a mesa para.
