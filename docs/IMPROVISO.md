# Improviso: como a mesa decide

O jogo é mundo aberto, então as decisões também são. Em qualquer cena, lugar, masmorra ou luta, os jogadores podem escrever o que tentam com as próprias palavras. Os módulos `js/improviso.js` e `js/improviso_2.js` leem o **tom** da jogada e respondem a cada um de um jeito, como um mestre faria.

## De onde veio

Pesquisei mesas filmadas, brasileiras e de fora: Critical Role, Dimension 20, Ordem Paranormal (Cellbit) e o NerdCast RPG (Jovem Nerd), além de discussões de mestres sobre improvisar. Os padrões que se repetem são estes.

| Padrão na mesa | Exemplo conhecido | Como o jogo responde |
|---|---|---|
| Decisão direta | "eu ataco", "eu pergunto" | Rolagem normal do SRD |
| Absurdo para fazer a mesa rir | Concurso de mergulho com magia; esconder-se atrás de um vaso | CD +2; **regra do legal**: d20 natural 18+ passa; falha engraçada e barata |
| Ideia genial | Usar o lugar, o item, o costume, o segredo da pessoa | **Vantagem**; plano com vários passos também ganha CD −2; **sim, mas** quando erra por pouco |
| Doido e genial ao mesmo tempo | "É tão doido que pode dar certo" | Vantagem, CD +1, d20 natural 16+ passa |
| Aposta ousada | Pular do penhasco virando peixe | CD +3; dá certo e vira canção, ou dá errado e **dói de verdade** |
| Ação trivial | Sentar, beber, afiar a lâmina | **A história vence os dados**: sem rolagem |
| Investigar demais o que não tem nada | A cadeira examinada até a alma | Na terceira olhada: "É uma cadeira." Na quarta, uma moeda esquecida |
| Zoar um colega | Pegadinhas, queda de braço, briga de taverna | Disputa entre os heróis; a vítima ganha direito a vingança com vantagem |
| Roubar de um colega | Bater a carteira do amigo | Vai para o sistema de furto, com punição se pegarem |
| O mundo lembra | Piadas internas e alcunhas | Proezas viram boato de taverna, cumprimento torto e alcunha |

Fontes consultadas:
- [CBR: momentos engraçados de Critical Role](https://www.cbr.com/critical-role-funniest-moments/)
- [CBR: melhores momentos de Brennan Lee Mulligan](https://www.cbr.com/dimension-20-best-brennan-lee-mulligan-moments/)
- [Dicebreaker: melhores actual plays](https://www.dicebreaker.com/games/dungeons-and-dragons-5e/best-games/best-dnd-actual-plays-critical-role)
- [Exame: Ordem Paranormal](https://exame.com/pop/ordem-paranormal-como-cellbit-criou-um-rpg-que-ja-soma-mais-de-200-milhoes-de-views/)
- [Wiki de Ordem Paranormal: Desconjuração, episódio extra](https://ordemparanormal.fandom.com/wiki/Desconjura%C3%A7%C3%A3o_-_Epis%C3%B3dio_Extra)
- [NerdCast 09: Pérolas do RPG](https://jovemnerd.com.br/podcasts/nerdcast/nerdcast-09-perolas-do-rpg)
- [Jezner: a história vence os dados](https://www.jezner.com/2021/03/21/dm-advice-story-trumps-dice/)
- [StartPlaying: improviso, "sim, e", falhar para a frente](https://startplaying.games/adventure/cmpsxzyra00j4jm04uct0obij)

## O que o leitor de tom procura

O leitor trabalha sobre o texto sem acento. Os sinais estão em `IMPROVISO.RX`, `IMPROVISO.ABSURDO` e `IMPROVISO.OUSADO`.

Somam pontos para **genial**:
- um item que o herói **carrega de verdade**;
- uma magia que ele conhece, usada de outro jeito (gasta o espaço de magia);
- o ambiente: telhado, lustre, lama, fumaça, multidão…
- um plano: "enquanto", "isca", "distrair";
- dizer o porquê;
- contar com um colega pelo nome;
- uma palavra de costume que só existe naquela região (vem de `CULTURAS`);
- um lugar conhecido;
- numa conversa, o que a pessoa quer, o que ela esconde ou o jeito dela.

Os tons são:
- **absurdo**: dança, canto, barulho de bicho, palhaçada, agrado inesperado ao monstro, gritos e "kkkk";
- **ousado**: pular de onde não se pula, atravessar o fogo, desafiar quem é maior;
- **doido**: absurdo e genial ao mesmo tempo.

## Regras fixas

1. O improviso nunca dá vitória de luta e nunca pula luta de chefe. Negociar não vale contra chefe nem em luta sem fuga.
2. Inspiração (vantagem no próximo teste) sai no máximo uma vez por herói por dia. Plano de mestre e crítico em jogada especial dão um pouco de XP.
3. Fora de combate, o improviso nunca derruba ninguém: o herói fica "por um fio" com 1 PV.
4. Fora de cena, cada herói tenta até 2 coisas a cada meio dia.
5. Crueldade custa trevas. Conteúdo sexual e violência contra criança continuam bloqueados pelo `LIVRE.classificar`.
6. Toda tela tem pelo menos duas saídas. Se uma cena ficar com uma só, o motor oferece "Parar um pouco antes de decidir", que é um descanso curto.

## No combate

O botão é **Improvisar…** e gasta a ação. Ele oferece:
- **manobras do SRD**:
  - empurrar e derrubar, ou agarrar: disputa de Atletismo; não vale contra criaturas grandes demais;
  - arremessar uma arma improvisada: 1d4, sem proficiência;
  - esconder-se;
  - estabilizar um caído: Medicina CD 10;
- **truques de mesa**: distrair, intimidar, provocar, fingir-se de morto (os inimigos param de mirar o herói por uma rodada), negociar uma trégua e oferecer ração a uma fera;
- **três elementos do lugar**, sorteados para cada luta conforme o terreno: pedras soltas no teto, lama funda, colmeia, barris, lampião… Cada elemento serve uma vez;
- **texto livre**: o jogo escolhe a manobra mais parecida e aplica o tom.

## Onde mora no save

Tudo fica em `G.improviso` (JSON puro):
- `proezas`: as últimas 160;
- `conta`: o placar por herói e por tom;
- `obs`: a cadeira;
- `premio`: a inspiração do dia;
- `rixa`: quem deve vingança a quem;
- `fora`: o limite fora de cena;
- `boato`: o que já foi contado hoje.

A alcunha fica em `h.alcunha`.

## Testes

- `node tools/teste_improviso.js`: leitura do tom, cena com teste, zoeira, a cadeira, fora de cena (povoado, ermo, masmorra, briga), combate com todas as manobras e elementos, chefe, fingir-se de morto, boato, lembrança, diário, alcunha e save.
- `py -3 tools/olhar_improviso.py`: capturas da tela do lugar, da ação livre, do menu de combate, do diário e do mapa.
