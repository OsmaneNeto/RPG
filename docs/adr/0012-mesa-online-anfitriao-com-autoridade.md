# ADR 0012 — Mesa online: o anfitrião tem a autoridade, os outros são espelhos

- Status: aceito, em 16/12/2026.
- Contexto: o jogo precisa rodar em vários computadores pela internet, cada jogador na sua casa, como numa mesa de RPG. É um site estático (GitHub Pages, em /RPG/), sem servidor nosso, sem instalar nada e sem biblioteca de terceiros. O jogo inteiro mora num estado global `G` e em ações `data-a`/`data-v` despachadas pelo `ui.js`; a interface tem estado próprio (`UI.aba`, `UI.cbSel`, `UI.lojaHeroi`, `LOJA.id`...) que muda o que cada ação faz.

## Decisão
- **Um navegador abre a mesa (o anfitrião) e roda o jogo inteiro**: dono do `G`, dos dados e dos saves. Os outros entram como **espelhos**: recebem o `G` no formato do `Salvar` (o JSON do `G`), desenham a tela sozinhos e nunca executam ação de jogo.
- **Replicação**: a primeira remessa é o `G` inteiro; depois, só as diferenças estruturais do JSON (`{p,v}` troca, `{p,x}` apaga, `{p,n}` corta, `{p,s}` tira do começo de lista com teto), com um hash FNV-1a do resultado. Hash diferente = o espelho pede o estado inteiro de novo. As remessas saem no máximo a cada 110 ms, comprimidas com `CompressionStream('deflate-raw')` (só do anfitrião para o espelho). O espelho guarda a base pura (`base`, `baseJson`) e aplica no `G` vivo só as chaves de topo que mudaram; `G.id` diferente = `Salvar.abrir` completo.
- **Ação local × ação de jogo**: as locais (abas, ficha, Biblioteca, mapa, zoom, chat, dados na tela) rodam no próprio navegador (`REDE_MESA.LOCAIS`). As de jogo, no espelho, viram a intenção `{ a, v, ctx }` mandada ao anfitrião (`ctx` leva a vista do jogador: aba, seleção do mapa, herói da loja, a janela de onde veio e os campos de formulário por posição).
- **O anfitrião confere cada intenção antes de executar**: (1) forma — nome de ação que existe (`own(ACOES|ACOES2)`), tamanhos e tipos; nunca `eval`, nunca HTML vindo do espelho; (2) presença — o par (`data-a`, `data-v`) tem de existir, habilitado, no HTML que o anfitrião desenha para aquele jogador (a janela do topo dele ou a tela principal com a vista dele); (3) permissão (ADR 0014); (4) execução no contexto do jogador (`executarComo`): troca as chaves de interface do assento (`CH_ASSENTO`) e as da pilha de janelas (`CH_PILHA`), roda, guarda de volta, e suprime o desenho do anfitrião durante a execução.
- **Janelas em pilhas**: cada modal do anfitrião ganha `_pilha` = `'mesa'` (todos veem), o id de um assento (só aquele jogador: loja com a bolsa dele, saque, furto, ficha) ou `'anfitriao'`. O anfitrião desenha a janela do topo de cada jogador e manda o HTML; o espelho passa esse HTML por uma limpeza (template inerte, lista de tags e atributos permitidos, URLs conferidas) antes de mostrar.
- **Combate**: no espelho, os passos de preparação (`cb_acao`, `cb_alvo`, magia, item) rodam localmente; o `BATALHA.executar` é interceptado e vira a intenção `cb_exec`, conferida pelo sentido (ação que existe em `CB.acoes`, magia/item que o herói tem, alvos que existem, opções da lista) e pela vez (`heroiDaVez`, inclusive sombras do necromante via `NEC.donoDe`).
- **Eventos visuais replicados**: toasts e dados 3D viram eventos com destino (todos, só o anfitrião ou só um assento); o dano flutuante e a entrada de cena saem do próprio estado.
- O anfitrião nunca aceita estado vindo de espelho; só intenções. O `G.mestre` (senha do Modo do mestre) é filtrado na serialização (`PRIVADAS`), e as ações do mestre são recusadas vindas de espelho.

## Alternativas
1. **Lockstep (todos rodam o jogo, só as entradas viajam).** Menos tráfego, mas o jogo usa `Math.random`, `Date.now` e timers em centenas de lugares; qualquer divergência vira dessincronia silenciosa, e todo mundo poderia trapacear com o console.
2. **Mandar o HTML pronto da tela inteira.** Simples, mas pesado a cada clique e perde a interface local (abas, ficha, mapa e chat de cada um).
3. **Reescrever as ações como comandos puros.** O certo num jogo novo; aqui seriam centenas de ações reescritas.

## Consequências
- Boas:
  - o espelho não tem como trapacear nem quebrar o jogo do anfitrião: o pior que manda é uma intenção recusada;
  - o jogo solo não muda: os embrulhos ficam inertes fora da mesa;
  - o formato do estado é o mesmo do save, então a cópia do espelho serve para "Assumir a mesa" (ADR 0016).
- Ruins:
  - o anfitrião precisa estar com a aba aberta; se cair, a mesa para até ele voltar ou alguém assumir;
  - a conferência de presença redesenha a tela do jogador no anfitrião a cada intenção (custo de CPU no anfitrião, não na rede);
  - ação nova que dependa de estado de interface fora de `CH_ASSENTO`/`CH_PILHA` precisa entrar nessas listas para funcionar certo no espelho.
