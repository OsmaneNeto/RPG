# ADR 0017 — Desfazer o clique sem querer, sem diálogo de confirmação

- Status: aceito, em 16/12/2026.
- Contexto: ações são clicadas sem querer (a opção errada da cena, a compra a mais, o fim de turno antes da hora). Diálogo de confirmação em toda ação deixaria o jogo tedioso. Desfazer à vontade, por outro lado, vira trapaça: rolar o dado, não gostar e desfazer.

## Decisão
- A ação roda na hora, como sempre. Logo depois aparece um botão pequeno "↶ desfazer", fixo no canto de baixo à esquerda, com uma barrinha que encolhe; some em 6 s ou na ação seguinte.
- Antes de despachar uma ação de jogo, uma foto do `G` (JSON) e da interface que importa (tela, aba, janelas abertas, seleção do combate, herói da loja) entra numa fila curta (as 3 últimas). Desfazer volta à foto e regrava o save; só a última ação se desfaz.
- **Contra trapaça**: durante a ação, um contador vê se o jogo sorteou alguma coisa (`Math.random` fora do desenho e da geração de ids, `DADOS3D.lancar`, a rolagem do chat) ou revelou o que estava escondido (lugar descoberto, rumor, missão, evento). Se sim, o desfazer não vale: fora do combate o botão aparece apagado ("já rolou" ou "já viu") e some em 2 s; no combate, nem aparece.
- **Escolha em etapas** (Atacar → alvo): o cancelar que já existia continua visível, e a tecla Esc também cancela a escolha de alvo.
- **Mesa online**: o anfitrião guarda as fotos. Só o autor da ação desfaz, dentro da janela (com 3 s de folga para a ida e volta) e se ninguém agiu depois; o pedido vai como intenção (`rede_desfazer`) e o anfitrião confere. Na votação, o voto se troca enquanto está aberta, então a escolha com mais de um voto não oferece desfazer.
- Ações locais (abas, ficha, Biblioteca, mapa), chat, saves, a própria rede e o modo do mestre não oferecem desfazer.

## Alternativas
1. **Confirmar cada ação.** Seguro e tedioso; o pedido foi justamente não ser entediante.
2. **Desfazer sem limite (histórico completo).** Trapaça fácil e memória crescendo.
3. **Comandos com inverso.** Exige reescrever as ações; a foto do `G` é barata porque o estado já é JSON.

## Consequências
- Boas:
  - o clique errado custa um clique; o jogo não pergunta nada;
  - a regra do dado é clara: o que rolou, rolou.
- Ruins:
  - ação que usa `Math.random` só para enfeite também conta como "rolou" (melhor errar para o lado honesto);
  - a foto custa um `JSON.stringify(G)` por ação de jogo.
