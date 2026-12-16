# ADR 0015 — Mesa online gratuita e segura: código forte, aprovação, validação, CSP e privacidade

- Status: aceito, em 16/12/2026.
- Contexto: a mesa liga navegadores de pessoas pela internet, por um serviço público (ntfy.sh), num site estático público. Tudo o que vem de um espelho é de origem não confiável: pode ser um navegador adulterado ou alguém que achou o código da sala.

## Decisão
- **Código da sala**: 5 palavras de uma lista de 256 (sem acento) + 2 números de 4 dígitos, sorteados com `crypto.getRandomValues` (≈ 66,6 bits; ex.: `veneno-tinta-9997-farol-arpao-7955-cervo`). Só o hash do código vira tópico do ntfy; a chave AES-GCM sai do código por PBKDF2 (ADR 0013). Quem não tem o código não lê nem escreve na sinalização.
- **O anfitrião aprova cada entrada** ("Fulano quer entrar: aceitar / recusar / bloquear"); antes de aprovado, o espelho não recebe nada do jogo. Expulsar e bloquear (por token e por nome) a qualquer momento. Na volta de quem caiu, o assento é reconhecido pelo token; ao "Assumir a mesa" (ADR 0016), pelo hash do token (SHA-256 com sal fixo), que é o que a cópia guarda.
- **Só mensagens do canal de um jogador aprovado** chegam ao jogo; cada par tem limite de taxa (balde: 40 mensagens com reposição de 15/s, 12 ações com 4/s, 6 falas com 1/s, pedaços de imagem 220 com 60/s); abuso repetido expulsa. O canal WebRTC é cifrado pelo próprio navegador (DTLS).
- **Intenções, nunca estado** (ADR 0012): nome de ação conferido como propriedade própria (`__proto__`, `constructor` e afins recusados), JSON limitado (profundidade, chaves, tamanho), presença do botão na tela do jogador, permissão. Nada de `eval` (o único que havia no jogo, em `U.ndNum`, virou leitura de fração por expressão regular).
- **Imagem de herói vinda de espelho**: só `data:image/png|jpeg|webp;base64`, conferida pelos bytes mágicos depois de decodificar, até 1,5 MB, remontada de no máximo 2,1 MB em pedaços de até 14000 caracteres; aparece só em `<img>`. O `Salvar.validar` também tira dos saves (importados, pontos, cópias) qualquer imagem fora desse formato, porque a interface põe o `src` sem escapar.
- **Textos de espelho** (nome do jogador, fala no chat, nome do herói): tamanho máximo, sem caractere de controle nem de direção (U+202E e afins), sempre passados por `U.esc`. O HTML das janelas que o anfitrião desenha passa por uma limpeza no espelho (lista de tags e atributos, sem `on*`, URLs só relativas, `data:image` ou do YouTube).
- **CSP** por `<meta>` no `index.html`, gerada pelo `tools/montar.js`: `script-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-src` só YouTube e youtube-nocookie; `img-src 'self' data: https://i.ytimg.com; connect-src 'self' https://ntfy.sh`. O script de partida que estava embutido no `index.html` foi para `js/inicio.js`, e o `onchange`/`oninput` embutido do diálogo livre virou ouvinte delegado. Conferido: o jogo, o vídeo do Seraphim, o Menestrel e os testes de navegador rodam sem nenhuma violação, por `http://` e por `file://`.
- **Privacidade**: nenhuma mensagem leva dado pessoal; o nome do jogador é o que ele digita. O User-Agent é o do navegador.

## Alternativas
1. **Senha separada do código.** Mais uma coisa para mandar pelo WhatsApp; a aprovação do anfitrião cobre o mesmo risco com menos atrito.
2. **CSP por cabeçalho HTTP.** O GitHub Pages não deixa configurar cabeçalhos; a `<meta>` é o que existe (sem `frame-ancestors`, que só vale por cabeçalho).
3. **Aceitar SVG ou URL externa como imagem de herói.** SVG executa script; URL externa vaza o IP de quem vê para terceiros.

## Consequências
- Boas:
  - ter o código não basta para entrar; um espelho adulterado não muda o jogo nem injeta script;
  - a CSP fecha a porta para script injetado mesmo que algum escape falhe.
- Ruins:
  - **P2P expõe o IP de cada jogador ao anfitrião, e o do anfitrião a cada jogador**, como numa chamada de vídeo. Um TURN (opcional, do jogador) esconde, porque a ligação passa por ele. Está escrito no guia;
  - script embutido no `index.html` não roda mais: módulo novo vai em arquivo `js/` (o `montar.js` avisa se encontrar script embutido ou atributo `on*`).
