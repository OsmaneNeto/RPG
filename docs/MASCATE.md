# O Mascate: Fardel, o homem da mula manca

Um vendedor ambulante discreto e sombrio que cruza o caminho do grupo fora das cidades e parece saber o que falta na mochila de cada um. Este documento diz quem ele é (sem a trama), quando aparece, o que vende, quanto cobra e por que os números são estes. Tudo o que está aqui foi medido por `node tools/teste_mascate.js`.

| Arquivo | O que tem |
|---|---|
| `js/mascate.js` | O PNJ (`mc_fardel`), os itens dele (`mc_*`), a loja `LOJAS.mc_fardo`, a regra de aparição, o estoque e os ganchos no motor |
| `js/mascate_2.js` | As seis cenas: o arco (`mc_m1` a `mc_m5`) e o encontro de sempre (`mc_de_novo`) |
| `js/bolso.js` | A janela da LOJA generalizada (`LOJA.abrirEstoque`) e o contrato com a Biblioteca nas listas da LOJA e da MOCHILA |
| `tools/ordem.js` | `mascate` no fim de `MODULOS` e em `CONTEUDO_MODULOS` (o validador lê as cenas) |
| `tools/teste_mascate.js` | O teste: estoque, frequência, fluxo real, loja, cenas e economia |
| `tools/olhar_mascate.py` | A prévia em `tmp_olhar/mascate/` |

## 1. Quem ele é

Um homem velho, alto e magro, de capuz de lona encerada e um chapéu de feltro por cima do capuz. Na aba do chapéu há dezenas de plaquinhas de estanho costuradas, que batem umas nas outras como dentes. Um olho é leitoso. Anda com uma mula que manca da pata de trás, carregada de bolsas que não são dele: uma mochila de soldado, um bornal de fibra de casca, um saco de rede de pescador, uma bolsinha de contas de vidro. Cheira a cravo e cinza fria. Fala pouco, não pechincha, não come, não leva luz no escuro e não tropeça.

Na estrada o chamam de **Fardel**, "o que eu carrego". Nome e aparência são originais; nada vem de obra existente (o teste confere a lista `PROIBIDOS` de `tools/validar.js`).

**O que se insinua, e nunca se diz.** Ele também andou em grupo, de cinco, e era o que levava o fardel. A estrada matou os outros um por um, e sobrou ele com as bolsas. Desde então segue grupos como o dos heróis e vende a eles o que faltou ao dele, "para durarem mais do que nós", e também porque ouro em bolso de morto não compra nada. Cada plaquinha é um grupo que andou com ele um pedaço. Uma está raspada até quase furar, e ainda se lê um E e um L; ele diz que era "de alguém que levava o fardel, antes de mim". Outra está em branco: é a do grupo, "para quando chegar a hora". Não se sabe se ele é bondade ou comércio, nem há quanto tempo anda ("desde antes de esta estrada ter nome"). Nada disso toca a trama principal: não há Pilar, Aspecto, sino, Limiar nem ninguém da história nas falas dele (o teste barra).

**O arco**, um passo por encontro, e cada passo espera o nível médio do grupo, para se espalhar pela campanha de um ano:

| Cena | Nível | O que acontece |
|---|---|---|
| `mc_m1` O homem da mula manca | 1 | O primeiro encontro. As bolsas que não são dele, as plaquinhas. "Vai faltar." Se perguntarem, o nome: Fardel. |
| `mc_m2` Do outro lado do fogo | 1 | Ele pergunta quantos são, sabendo. As plaquinhas são "lembrança, de gente que andou comigo um pedaço". |
| `mc_m3` O que levava o fardel | 3 | "Eu também andava em grupo. Éramos cinco." A estrada mata um por um. |
| `mc_m4` A bolsa nova | 5 | Uma bolsa nova na mula, com um nome bordado. "Eles também acharam que tinham tempo." O grupo pode enterrá-la. |
| `mc_m5` A plaquinha em branco | 7 | A plaquinha raspada (E, L) e a em branco, que o grupo pode levar (`mc_plaquinha`, lembrança sem preço). |
| `mc_de_novo` Fardel, outra vez | — | O encontro de sempre, depois do arco ou enquanto o grupo não tem o nível do próximo passo. |

Em toda cena há pelo menos duas opções em cada nó, e o primeiro nó sempre deixa recusar e seguir caminho. Há também "tomar o fardo dele à força" (trevas +1): a mão de quem tenta fica fria, e ele some; a próxima aparição espera três vezes mais (`mc_afrontado`), e quando ele volta não fala disso. Sem criança, sem violência sexual, sem símbolo de fé (o teste confere textos, itens e as lembranças do preço escuro).

A figura dele em cena sai do ACERVO pelos traços do PNJ (`desc` com "mascate", "homem", "velho"; o teste confere `RETRATOS._tracos`: papel mercador, gênero m, idade velho); toda cena manda `retratos: [{ pnj: 'mc_fardel' }]`.

## 2. Onde e quando ele aparece

**Onde (nunca dentro de cidade):**

- **Na estrada** da viagem narrada: no fim de um trecho, antes da parada (`VIAGEM.parada`) ou da chegada (`VIAGEM.chegar`), e no fim da travessia pelo campo. O texto o põe na beira do caminho, antes de entrar no lugar. Nunca no barco, nunca num trecho que já teve outro acontecimento (um encontro por trecho).
- **No acampamento**, quando o grupo acampa longe de povoado (`ESTRADA.acampar`, inclusive pelos pontos dos ambientes): ele chega ao pôr do sol, antes da noite; depois da cena, a noite segue como seguiria (descanso, ou a emboscada de sempre).
- **Nas encruzilhadas**: a Encruzilhada da Forca e todo lugar sem povoado e sem serviço onde se cruzam três estradas ou mais. Ali a chance é 1,75 vez maior.

Depois da cena dele, a viagem continua de onde parou (a parada, a chegada ou a noite): a continuação fica guardada em `G.mc.seguir` e o gancho em `FLUXO.depoisDeCena` a executa.

**Quando:**

| Regra | Valor (`MASCATE.CFG`) |
|---|---|
| Primeiro encontro | garantido no primeiro trecho limpo (ou primeiro acampamento fora de vila) depois do prólogo (`prologo_fim`) |
| Intervalo mínimo | 3 dias fora (estrada, campo, acampamento) e 3 dias de calendário desde o último (`MIN_DIAS`, `MIN_CALENDARIO`) |
| Chance depois do mínimo | 30% por dia fora (`TAXA`), no máximo 85% |
| Apuro | +75% na taxa por apuro, até três (`APURO`): ferido abaixo da metade sem cura no grupo, envenenado sem antídoto, herói morto há até 10 dias, comida no fim; com a plaquinha em branco no grupo, mais meio apuro |
| Encruzilhada | ×1,75 (`CRUZ`) |
| Quem tentou tomar o fardo | intervalo ×3 (`AFRONTA`) |
| Semente | `G.id + dia + lugar` (e o tipo do ponto): recarregar o save não sorteia outra coisa |

Dias na cidade não contam: ele só aparece para quem anda.

## 3. O estoque

O estoque sai de uma semente (`G.id + dia + lugar + número do encontro`) e fica guardado em `G.mc.atual` (com a quantidade que já se comprou). Na ordem:

1. **O que falta agora.** Cura (a do nível: até o 2, Cera Negra e Poção de Cura; 3 e 4, Poção e Cera; 5 a 8, Poção e Poção Maior; 9 em diante, Poção Maior e Superior), uma por ferido sem cura, até 3; antídoto para quem está envenenado; o **diamante** (o componente de Revivificar e do templo) se alguém morreu há até 10 dias, que é quanto o templo ainda chama de volta; ração para três dias se as mochilas estão no fim; água benta (ou, até o nível 2, Sal de Vigília) onde 30% ou mais dos encontros da região são mortos-vivos; antídoto preventivo onde 15% dos encontros envenenam; fogo alquímico onde o que mora teme o fogo (vulnerável ou que regenera). A nota de cada item diz para quem é ("para a ferida de Brenna"). **Munição:** o motor não conta flechas nem virotes, então ele não vende.
2. **Melhorias**: até duas, uma por herói, de arma, armadura ou escudo comuns que alguém do grupo sabe usar (proficiência da classe), que ninguém tem ainda e que melhoram a CA ou o dano médio de verdade; armadura pesada só com a Força pedida, nada de desvantagem em Furtividade para ladino, patrulheiro e monge. O preço tem teto pelo nível (`TETO_MELHORIA`: 60 po no 1, 100 no 2, 160 no 3, 350 no 4, 800 no 5, 1.600 no 6, 2.500 no 7, 3.500 no 8, 5.000 no 9, 6.500 no 10, 9.000 acima), calibrado pela riqueza medida (seção 6).
3. **No máximo um item mágico**, e só às vezes (`MAGICO`: 25% dos encontros no patamar 1, 35% no 2, 45% no 3 e no 4). Só dos itens mágicos que **alguma loja do mundo já vende** (`MASCATE.poolMagico()`: Lâmina do Juramento, Escudo de Ferrumgard, Manto de Aelvarin, Espelho de Bolso, Arco da Seiva, Cajado das Raízes, Cimitarra de Brasa, Lanterna de Almas, Anel de Proteção, Amuleto dos Ecos) ou uma curiosidade mágica dele; que alguém do grupo use; que ninguém tenha. Nada de prêmio de missão. Nos níveis 1 a 4 o preço também cabe no bolso do nível (`TETO_MAGICO`: 150 po no 1, 300 no 2, 500 no 3, 800 no 4), então no começo só aparecem as curiosidades mágicas, e as incomuns da loja só do 4.
4. **Uma curiosidade** de sabor sombrio (as dele, abaixo); a mágica só entra na vaga do item mágico.
5. **Preço escuro** (do segundo encontro em diante): UM item, consumível, não mágico e de até 50 po no SRD, de preferência o mais urgente, pode ser pago com **uma lembrança**: o herói conta a ele um dia bom e esquece o que havia nele. Custa **trevas +1** a quem paga, uma unidade só, e ele recusa quem já tem trevas 8 ou mais. O ouro continua valendo; o preço escuro é um botão à parte, com confirmação.

**Nunca vende:** item de missão (`k: 'chave'` ou `chave: 1`), item sem preço (prêmio de história, `$: 0`), lendário e artefato, nada com imunidade, nada +3 antes do nível 17.

### Os itens dele

| Item | Efeito | Preço base | Raridade | Equilíbrio |
|---|---|---|---|---|
| Cera Negra de Fechar Talho | cura 1d4 + 1 | 10 po | de loja | metade da Poção de Cura (2d4 + 2) por um quinto do preço: melhor por PV, pior por ação; só dele, duas ou três por encontro; é o que um herói de nível 1 (10 a 15 po no bolso) consegue pagar |
| Sal de Vigília | arremesso: 1d6 radiante em morto-vivo | 12 po | de loja | metade da Água Benta (2d6, 25 po) pela metade do preço |
| Vela de Velório, Curta | encerra amedrontado | 40 po | de loja | o antídoto encerra envenenado por 50 po |
| Luva Esquerda de Coveiro | vantagem em Medicina | 90 po | comum | o Prego de Tornozelo Bento (vantagem em Religião) custa 60 |
| Prumo de Abrir Cova | vantagem em Sobrevivência | 100 po | comum | idem; ajuda a forragear, não dá comida |
| Olho de Vidro Morno | vantagem em Percepção | 250 po | incomum | a Concha que Escuta (vantagem em Intuição) custa 250 |
| Plaquinha de Estanho em Branco | nenhum (lembrança do quinto encontro) | — | — | `k: 'chave'`, não se vende |

## 4. Raridade (SRD 5.1)

`MASCATE.raridade(id)` é o maior entre a raridade pelas regras do SRD e a faixa de valor do preço do jogo:

- arma +1 incomum, +2 rara, +3 muito rara; com dano extra ou bônus de magia, um degrau acima; armadura +1 rara, +2 muito rara, +3 lendária; escudo +1 incomum, +2 raro; acessório com CA, salvaguarda, atributo ou resistência raro (como o Anel de Proteção); +1 em magia incomum; vantagem em duas perícias incomum; imunidade muito rara (e nunca à venda);
- Poção de Cura comum, Maior incomum, Superior rara;
- faixas de valor: comum 50 a 100 po, incomum 101 a 500, raro 501 a 5.000, muito raro 5.001 a 50.000, lendário acima.

**Teto pelo nível médio do grupo:** do 1 ao 4, até incomum (e só às vezes); do 5 ao 10, até raro; do 11 em diante, até muito raro; lendário e artefato nunca. O jogo para no nível 10 (`SRD.NIVEL_MAX`), mas a regra cobre o novo ciclo e o teste vai até o 20 (com um item muito raro de mentira, que só aparece do 11).

## 5. Preço

| Categoria | Ágio sobre o SRD |
|---|---|
| Urgente (o apuro de agora) | 50% |
| Prevenção (região, falta de cura) | 35% |
| Melhoria | 30% |
| Item mágico | 50%, e dentro da faixa de valor da raridade (no máximo 1,5 vez o topo da faixa) |
| Curiosidade | 25% |

Arredondado para cima em po (acima de 10 po) ou em pp, sem passar de 1,5 vez nem ficar abaixo de 1,25 vez o preço do SRD. Ele não pechincha, e reputação, festa e marca de ladrão não mudam o preço dele. **Ele compra do grupo a 40% do valor** (a loja paga 50%) e não compra item de missão. Quantidade contada por item (cura até 3, ração até 12, o resto 1 ou 2); cada herói paga com a própria bolsa, como na LOJA.

## 6. O equilíbrio, medido

**Como se mede a renda** (`tools/teste_mascate.js`, seção 7), para um grupo de quatro:

- **Lutas**: 200 encontros orçados (`GER.encontroOrcado`) nas regiões do nível, com o ouro médio do bestiário (`BEST[id].ouro`) e o XP de cada monstro;
- **Contratos**: 200 contratos do gerador (`GER.gerarContrato`) no nível;
- **Missões**: o maior pagamento em ouro das cenas de cada missão (101 missões), pela faixa de nível da missão;
- **XP**: o que falta para o próximo nível (`SRD.XP`; acima do 10, a tabela do SRD) vem 55% de lutas, 30% de missões (100 × nível por missão, o meio da referência de `docs/CONTEUDO.md`) e 15% de contratos (40 × nível mais a luta).
- **Riqueza** do grupo no meio do nível: ouro inicial (4 × 13 po) mais a renda dos níveis anteriores e metade da do nível. É ouro bruto, sem descontar estalagem, templo e loja; por isso o teste também confere o gasto com a riqueza pela metade.
- **Dias de estrada por nível**: três por missão ou contrato; encontros por nível = dias ÷ média medida entre encontros.
- Do 11 ao 20 a renda cresce na mesma razão do 7 ao 9 (extrapolação: o jogo não vai além do 10).

**Gasto típico por encontro** é o jeito mais barato, no fardo dele, de sair dos apuros comuns: uma cura por ferido sem cura, um antídoto por envenenado, ração para três dias. O diamante (quando alguém morreu) vai à parte.

Medição de 15/12/2026 (grupo de 4; po; "mágico" é a mediana do item mágico das lojas no fardo, sem as curiosidades; nos níveis 1 a 3 só as curiosidades mágicas cabem no bolso do nível):

| Nível | Renda do nível | Riqueza | Gasto típico | Item mágico | Diamante (450 po) | Encontros no nível | Ofertas mágicas no nível |
|---|---|---|---|---|---|---|---|
| 1 | 140 | 122 | 30 (24,5%) | — | 368% | 0,7 | 0,17 |
| 2 | 114 | 250 | 30 (12%) | — | 180% | 0,7 | 0,17 |
| 3 | 404 | 509 | 30 (5,9%) | — | 88% | 1,4 | 0,35 |
| 4 | 923 | 1.172 | 30 (2,6%) | 750 (64%) | 38% | 2,1 | 0,54 |
| 5 | 1.727 | 2.497 | 75 (3%) | 1.050 (42%) | 18% | 3,2 | 1,11 |
| 6 | 1.796 | 4.258 | 75 (1,8%) | 1.050 (25%) | 11% | 3,2 | 1,11 |
| 7 | 1.948 | 6.130 | 75 (1,2%) | 1.050 (17%) | 7% | 3,3 | 1,16 |
| 8 | 2.889 | 8.549 | 75 (0,9%) | 1.050 (12%) | 5% | 3,6 | 1,25 |
| 9 | 3.541 | 11.764 | 75 (0,6%) | 1.050 (9%) | 4% | 3,6 | 1,25 |
| 10 | 5.161 | 16.115 | 75 (0,5%) | 900 (6%) | 3% | 4,1 | 1,45 |
| 11 a 20 | extrapolada | 22 mil a 270 mil | 75 (0,3% ou menos) | 750 a 1.350 (6% ou menos) | 2% ou menos | 4,1 | 1,86 |

Leitura: o gasto para sair de um apuro comum é um quarto da riqueza no nível 1 e some depois do 3. O diamante é caro de propósito até o nível 3 (o templo também cobra 500 po e o diamante, e a primeira morte de cada herói já tem o Limiar do motor). O item mágico do patamar 1 só aparece no nível 4, e custa dois terços da riqueza; do 5 em diante, um raro custa de 42% a 6% dela. Do 11 em diante não há item muito raro em loja nenhuma, então o fardo continua nos raros: a riqueza extrapolada cresce, o poder não.

**O que o teste exige e o que dá:**

- o gasto típico fica abaixo de 30% da riqueza no nível 1 (onde uma poção do SRD na loja da vila já custa 40% do que o grupo tem) e abaixo de 25% do 2 em diante, e abaixo de 12,5% do 3 em diante (o mesmo limite com a riqueza pela metade);
- o item mágico custa no máximo uma vez e meia a riqueza do grupo nos níveis 1 a 4 e no máximo a riqueza inteira do 5 em diante; do 8 ao 10 já custa menos de 45% dela;
- o item mágico chega devagar: oferecido em torno de 25% / 35% / 45% dos encontros, conforme o patamar (o teste confere a amostra a 3,5 desvios da binomial); isso dá no máximo 0,6 oferta por nível no patamar 1 (menos de duas no patamar inteiro), 1,6 do 5 ao 10. Oferecido não é comprado: no nível 5 um item raro custa um terço da riqueza bruta, e cada oferta é de um item que a Forja Imperial, a Botica da Seiva, o Bazar de Vidro, a Barraca dos Catadores ou o Mercado do Farol já vendem por dois terços do preço dele. O mascate não traz poder novo: traz conveniência, mais cara.

**Frequência medida** (4.000 dias de estrada simulados com os trechos de verdade do mapa e a chance de outro acontecimento por trecho da `VIAGEM.continuar`):

| Medida | Valor | Exigido |
|---|---|---|
| Primeiro encontro depois do prólogo | no primeiro trecho limpo (1º a 3º trecho) | nos primeiros trechos |
| Média entre encontros, sem apuro | 6,4 dias de estrada (621 encontros) | entre 5 e 8 |
| Média em apuro permanente (ferido sem cura) | 4,9 dias | menor que sem apuro |
| Menor intervalo | 3,5 dias de estrada, 3 ou mais de calendário | 3 e 3 |
| Encruzilhadas no mapa (sem povoado nem serviço, 3 estradas ou mais) | 41, da Encruzilhada da Forca à Ponte de Gelo | 5 ou mais |

**O preço escuro nunca é melhor que o ouro.** Ele vale só para um item de até 50 po no SRD (75 po no fardo), uma unidade por encontro. Uma trevas no jogo custa o mesmo que furtar um companheiro; tirar uma trevas custa enterrar um morto do grupo com tudo o que era dele (quase sempre centenas de po), e trevas 6 ou mais pesam no fim. Trocar isso por uma poção é tentação de quem está sem dinheiro, não pechincha.

## 7. A janela da loja

`LOJA.abrir(id)` continua igual para as lojas fixas (preço do SRD com o fator do lugar, venda a 50%, pechincha). Se `LOJAS[id].estoque` for uma função, ela devolve um estoque e a janela abre como `LOJA.abrirEstoque(est)`:

```js
LOJA.abrirEstoque({ n, id, itens: [{ id, q, preco, nota, escuro }], compraFator: 0.4, aviso, sair,
  naoCompra(id), aoComprar(it, h, q, pc), aoVender(id, h, pc), aoEscuro(it, h) })
```

`preco` em pc; `q` desce a cada compra no próprio objeto (o do save); `escuro: { rotulo, aviso, texto }` vira um botão à parte (`loja_escuro`, com confirmação `loja_escuro_ok`), e quem decide se aceita é `aoEscuro`, que devolve o texto do aviso ou `null`.

**Contrato com a Biblioteca de itens** (outro módulo, `js/biblioteca*.js`), com guarda `typeof`, nas listas da LOJA (comprar e vender, fixa e dinâmica) e da MOCHILA (mochila e equipado): cada `<li>` tem `data-item="<id>"`, a miniatura `ITENS_IMG.html(id, 'p')` e o botão "ⓘ" (`data-a="biblioteca_item" data-v="<id>"`) só quando `ACOES.biblioteca_item` existe. Ao mostrar o estoque dele, o módulo chama `BIBLIOTECA.ver(ids)`.

## 8. No save

`G.mc` (criado na primeira vez; saves antigos ganham os campos que faltam): `n` encontros, `arco` passo do arco, `desde` dias fora desde o último, `fora` total, `ultimo` dia do último, `atual` o estoque do encontro (com a quantidade que sobrou), `oferecidos` quantas vezes cada item mágico foi oferecido (repetir pesa menos), `hist` os últimos 40 encontros, `seguir` a continuação da viagem, `gasto`, `vendido` e `escuros`. As marcas de cena (`mc_aqui_*`, `mc_ve_*`, `mc_tem_*`) são limpas quando a cena acaba; as do arco (`mc_nome_fardel`, `mc_sabe_grupo`, `mc_enterrou`, `mc_tomou_plaquinha`, `mc_arco_fim`...) ficam. O módulo não acrescenta ação nem chegada a lugar nenhum, então não mexe nos índices guardados nos saves.

## 9. Testes e prévia

- `node tools/teste_mascate.js` (ou `--rapido`, com metade das amostras; `--tabela` mostra a tabela no modo rápido).
- `py -3 tools/olhar_mascate.py`: o primeiro encontro na estrada, o fardo, um encontro no acampamento com item mágico e preço escuro, a confirmação do preço escuro, a mochila e o fardo no celular, em `tmp_olhar/mascate/`.
- O validador avisa que nenhuma ação, chegada ou evento leva às seis cenas: é verdade, quem as abre é o módulo.
