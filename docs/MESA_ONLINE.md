# Mesa online

Jogar Crônicas de Vaelmor em vários computadores pela internet, cada um na sua casa, como numa mesa de RPG. Nada para instalar, nada para pagar: o jogo continua sendo o site estático (https://osmaneneto.github.io/RPG/). Decisões: ADRs [0012](adr/0012-mesa-online-anfitriao-com-autoridade.md) (autoridade e replicação), [0013](adr/0013-mesa-online-transporte-e-sinalizacao.md) (transporte, sinalização e medida), [0014](adr/0014-mesa-online-assentos-e-votacao.md) (assentos e votação), [0015](adr/0015-mesa-online-seguranca.md) (segurança), [0016](adr/0016-save-automatico-e-pontos-de-restauracao.md) (save automático) e [0017](adr/0017-desfazer-sem-confirmacao.md) (desfazer).

## Guia para quem joga

### Em 3 passos
1. **Quem abre a mesa** (o anfitrião): na tela de título (ou no menu ☰), **Mesa online** → escreva o seu nome → **Abrir a mesa**. Aparece o código da sala (`palavra-palavra-1234-palavra-palavra-5678-palavra`). Mande o código ou o link ("Copiar o link") pelo WhatsApp.
2. **Quem entra**: abra o link (ou o jogo, **Mesa online**, cole o código) → escreva o seu nome → **Entrar**. O anfitrião vê "Fulano quer entrar" e aperta **Aceitar**.
3. **Cada um cria o seu herói** no próprio computador (**Criar meu herói** ou **Herói aleatório**), ou pega um herói sem jogador ("Este é meu"). O anfitrião começa ou continua a crônica.

### Como a mesa decide
- **Escolhas do grupo** (cena, viagem, descanso): cada clique é um voto, e todos veem quem votou em quê. Passa com a maioria de quem está conectado, ou quando o anfitrião aperta **Confirmar**. Clicou errado? Clique na opção certa: o voto muda. O anfitrião pode trocar para "Quem clicar primeiro" ou "Só o anfitrião".
- **Escolhas pessoais** (o teste do seu herói, a compra com a bolsa dele, a vez dele na luta): são suas, sem votação. Na vez do seu herói, só você comanda; o anfitrião pode forçar, se alguém sumir.
- **Desfazer**: depois de uma ação, aparece "↶ desfazer" no canto de baixo por 6 segundos. Se a ação rolou dado ou revelou algo, não dá para desfazer. Na mesa online, só quem fez desfaz.

### Antes de jogar: Testar conexão
No painel da Mesa online, **Testar conexão** diz, em frase simples, se o ntfy.sh responde (a entrada pelo código), se o STUN responde e o tipo do seu roteador. "NAT simétrico" quer dizer que a ligação direta pode não passar.

### Medir a conexão durante o jogo
- O anfitrião vê, no painel, barras de sinal (verde, amarelo, vermelho) e os milissegundos de cada jogador; passando o mouse, o detalhe (RTT, variação, perda, se a ligação é direta ou "por retransmissão (TURN)", tipo dos candidatos) e "visto há N s".
- Cada jogador vê a própria ligação no selo da barra de cima ("Mesa de Ana · 12 ms").
- Quando alguém fica instável ou cai, o chat da mesa avisa.

### Quando não liga
- **Rede que bloqueia o ntfy.sh** (algumas empresas): use o convite colado. O anfitrião, no painel, **Gerar um convite** → manda o texto `VMC…`; o jogador cola em "Avançado: convite colado" e devolve a resposta `VMR…`; o anfitrião cola a resposta.
- **NAT simétrico dos dois lados** (rede de empresa, 4G): a ligação direta não passa. Precisa de um servidor TURN (seu ou de um amigo), no campo "Avançado: servidor TURN". O jogo não traz TURN gratuito: não há um confiável.
- **O anfitrião caiu**: os jogadores ficam esperando (o jogo tenta voltar sozinho). Se ele não volta, qualquer jogador aperta **Assumir a mesa**: vira o anfitrião com a cópia que o navegador guardou, com código novo; os outros entram no código novo e voltam aos mesmos lugares. Quando o anfitrião antigo voltar, ele vê a cópia mais nova e escolhe qual usar.

### Recuperar um save
- O jogo salva sozinho a cada 2 minutos e nos marcos (fim de luta, fim de cena, chegada de viagem, nível, descanso, compra) e ao fechar a aba. A barra de cima mostra "salvo às 22:41"; se aparecer **não salvou!** em vermelho, exporte o save pelo menu.
- **Pontos de restauração**: na tela de título, o botão ⟲ ao lado de cada crônica (ou no menu ☰ durante o jogo) lista os 8 últimos pontos com data, hora, dia de jogo e lugar. **Carregar** volta para aquele momento (os outros pontos ficam); **Exportar** baixa um arquivo; **Importar arquivo** abre um arquivo exportado.
- Na mesa online, quem salva é o anfitrião. O navegador de cada jogador guarda as 4 últimas cópias do que recebeu (aparecem na mesma janela, como "Cópias da mesa online").

### Privacidade
- Nenhuma mensagem leva dado pessoal: o nome é o que você digita.
- A ligação é direta entre os navegadores (P2P). Como numa chamada de vídeo, **o anfitrião vê o IP de cada jogador, e cada jogador vê o IP do anfitrião**. Um servidor TURN esconde o IP, porque a ligação passa por ele.
- O canal entre os navegadores é cifrado pelo próprio WebRTC (DTLS). O ntfy.sh só vê mensagens cifradas (AES-GCM) num tópico com nome de hash; o código da sala nunca sai do navegador.
- Ter o código não basta: o anfitrião aprova cada entrada, e pode expulsar e bloquear.

## C4 (resumido)

### Contexto
```
[Jogador anfitrião] --navegador--> [Site estático no GitHub Pages /RPG/]
[Jogador espelho]   --navegador--> [Site estático no GitHub Pages /RPG/]
[Anfitrião] <==WebRTC DataChannel (DTLS)==> [Espelho]        (um canal por espelho, em estrela)
[Anfitrião] / [Espelho] --HTTPS, mensagens cifradas--> [ntfy.sh]  (só para combinar a ligação)
[Anfitrião] / [Espelho] --UDP--> [STUN público]  (descobre o endereço externo)  · [TURN do jogador] (opcional)
```

### Contêineres (tudo dentro do navegador)
- **Jogo** (`js/*.js`, estado `G`, ações `ACOES`/`ACOES2`, `UI`): o mesmo do jogo solo.
- **REDE** (`js/rede.js`): transporte (`webrtc`, `local`, `memoria`), canal (quadros, compressão, ping), cifra (PBKDF2 + AES-GCM), ntfy (SSE + consultas curtas), teste de conexão.
- **REDE_MESA** (`js/rede_mesa.js`): papéis, assentos, aprovação, replicação do `G`, conferência e execução das intenções, votação, eventos replicados, cópias e "Assumir a mesa".
- **REDE_MESA_UI** (`js/rede_mesa_2.js`): painel, selos da barra, votação, tela de espera.
- **ARMAZEM / AUTOSAVE / GUARDA_UI** (`js/guarda.js`): IndexedDB, pontos de restauração, save automático, indicador.
- **DESFAZER** (`js/desfazer.js`): fotos do `G`, contador de sorteios, botão.
- **Partida** (`js/inicio.js`): abre o banco e desenha a primeira tela (fora do `index.html` por causa da CSP).

### Componentes do REDE_MESA
- `interceptar` (no despachante do `ui.js`): decide se a ação é local, vira intenção (espelho) ou passa pela votação (anfitrião).
- `aoMensagemAnf` → `receberAcao` → `classificar` (forma, presença, permissão) → `executarComo` (contexto do assento e da pilha) → `sincronizar` (diferenças do `G`, janelas por assento, eventos).
- `aoMensagemEsp` → `aplicarOps` (diferenças + hash) → desenho local; `sanitizar` para o HTML das janelas do anfitrião.
- `votar` / `confirmarVoto` / `reverVotos`; `receberHeroi` (rascunho → regras do anfitrião); `imagemHeroi` (pedaços + bytes mágicos).
- `serializarG` (sem `G.mestre`), `copiaParaAnfitriao`, `assumir`.

## Contratos com outros módulos
- `REDE_MESA.papel()` → `'anfitriao' | 'espelho' | null`. No espelho, o Modo do mestre não aparece; `G.mestre` não vai para os espelhos; ações `mestre*` vindas de espelho são recusadas.
- `NEC.donoDe(m)` (necromante): a vez de uma sombra com dono é do jogador sentado no herói dono.
- `REDE_MESA.enviarImagemHeroi(hid, url)` (recorte de fundo): manda a imagem nova de um herói já em jogo, a partir do espelho; devolve `true`/`false`; o anfitrião confere o dono e os bytes.

## Testes
- `node tools/teste_rede.js` — três instâncias (anfitrião e dois espelhos) pela central em memória, com relógio falso: cifra, aprovação, assentos, votação, recusas, loja, desfazer só do autor, combate, ping/RTT/perda, chat, reconexão, "Assumir a mesa", `G.mestre`, imagem e textos.
- `node tools/teste_save.js` — migração, marcos e relógio, rodízio, carregar ponto, exportar/importar, save adulterado, falha que vira aviso.
- `node tools/teste_desfazer.js` — desfazer no jogo solo.
- `py -3 tools/teste_mesa_online.py` — duas abas (transporte `local`), de ponta a ponta, com as telas lado a lado em `tmp_olhar/mesa_online/`.
- `py -3 tools/teste_mesa_webrtc.py` — WebRTC de verdade pelo ntfy.sh entre dois perfis de navegador (precisa de internet).
