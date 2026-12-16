# Compêndio dos Reinos

*Crônicas de Vaelmor: os cinco reinos, os seus deuses, os seus mortos, a Queda e o que vem depois.*

Este compêndio acrescenta uma camada ao mundo que já existe. Nada aqui apaga o que `js/mundo.js`, `js/culturas*.js`, `js/comarcas*.js`, `js/historia*.js`, `js/imperios*.js` e `js/aspectos*.js` já dizem: os nomes, os costumes e os fatos escritos valem. Onde a inspiração brigava com o que já existia, a inspiração cedeu.

Os dados prontos para o jogo estão em `js/culturas_4.js` (`REINOS`, `REINOS_util`, `REINOS_TRIUNFO`, `REINOS_MARTIRES`, `REINOS_BAIXO`).

## Sumário

1. O mundo em cinco reinos (o encaixe, o calendário, o Limiar, a Marca)
2. A cosmologia vertical
3. A fé pequena: a Alva
4. O Império de Ferro (romana)
5. O Império da Memória (egípcia)
6. O Império Verdejante, da Vida (indiana)
7. O Império do Véu (grega)
8. O Reino do Céu de Jade (chinesa)
9. Deuses apagados
10. O Triunfo
11. O fim do caminho da destruição: a Era da Luz
12. Os Mártires
13. O Mundo de Baixo
14. Para os outros módulos (e Cuidados)

## Como ler

- **[Jogador]**: o que o povo diz, reza e teme. Pode ir para texto de jogo a qualquer momento.
- **[Bastidor]**: o que é verdade por trás. **Não vai para texto de jogador**, a não ser onde está dito quando pode ir (depois de uma Queda, no epílogo etc.).
- Palavras que nunca aparecem em texto de jogador antes da hora (o validador e os testes barram): "primeiro mundo", "mundo anterior", "cortada em dez", "dez pedaços", "sustenta(m) o mundo", "segura(m) o mundo", "adaga do primeiro corte", "morte una foi". Nas frases de cultura, também "pilar" e "aspecto". Neste compêndio, os textos de jogador evitam até a raiz "sustent-": o povo diz que o céu **repousa**, **se apoia** ou **está posto** sobre alguma coisa.
- Nomes de deuses, heróis e lugares são **originais**. Nenhum é nome de deus real nem de personagem de obra existente.

## Nota sobre inspiração

Os reinos são **inspirados** na estética e na estrutura de mitologias antigas (romana, egípcia, indiana, grega e chinesa). **Não são representações dessas religiões nem dos povos que as vivem ou viveram.** Os deuses de Vaelmor são personagens de ficção, com nomes, histórias e culpas inventados, e a alegoria do final (ver "O Triunfo") cai sobre esses panteões fictícios, não sobre crença real nenhuma. A seção final ("Cuidados") lista o que foi evitado de propósito.

---

# 1. O mundo em cinco reinos

## O encaixe

| Reino | Inspiração | Regiões | Soberano | Facção do jogo |
|---|---|---|---|---|
| **Império de Ferro** | romana | Durnhal (coração), Terra Magra (celeiro), Vale Pútrido (província doente) | Aurelian Vaskor, o Imperador de Ferro | `ferro` |
| **Império da Memória** | egípcia | Sahrim (coração), Cinzal (a terra vermelha) | Oth-Ammon, o Imperador Sem Rosto | `memoria` |
| **Império Verdejante** (da Vida) | indiana | Aelvarin (coração), Planície Rubra (o campo da grande guerra) | Sylwen Maraluz, a Imperatriz Verdejante | `vida` |
| **Império do Véu** | grega | Marés Cinzentas | Morwenna, a Imperatriz Afogada | `veu` |
| **Reino do Céu de Jade** | chinesa | Ermo Branco (as montanhas do norte) | ninguém: o trono está vazio há mil anos | (sem facção; propor `jade`) |
| *A Marca* | (fronteira) | Brumafunda | ninguém, e os quatro ao mesmo tempo | — |
| *O Limiar* | (o além) | O Limiar | — | — |

`DIALOGO._dominio` já liga durnhal, vale_putrido e terra_magra a `ferro`, aelvarin a `vida`, sahrim a `memoria` e mares_cinzentas a `veu`. O compêndio acrescenta, como **pertença religiosa** (não como domínio político), cinzal a `memoria`, planicie_rubra a `vida` e ermo_branco a `jade`. `REINOS_util.reinoDe(reg)` devolve isso.

- **Cinzal** é a terra vermelha do deus do caos do panteão da Memória. Qal-Vitra era cidade vassala de Sahrim e queimou por recusar o tributo; hoje ninguém a governa, mas os mitos de Sahrim dizem que aquele chão sempre foi do Vermelho.
- **A Planície Rubra** está entre Ferro e Vida, e as duas coroas pagam por dente. Para os cantos sagrados da Vida, porém, ela é o **Campo do Dever**, o lugar onde foi cantada a grande guerra do fim da estação; por isso a cultura de lá é contada como da Vida, mesmo com metade dos mercenários jurando por deuses de Ferro.
- **O Ermo Branco** não pertence a império nenhum. A torre e o degredo são de Ferro, os fogueiros de Último Fogo não têm rei, mas acima da neve, nos mosteiros e nas câmaras de gelo, ainda funciona o resto de um reino que não morreu: o Céu de Jade.

## O calendário

O ano tem 360 dias, 12 luas de 30 dias, e o dia 1 é o começo da primavera (primavera 1–90, verão 91–180, outono 181–270, inverno 271–360), como em `CULTURAS_util`. Os escribas de Sahrim insistem que o ano verdadeiro tem cinco dias a mais, "os Dias que Faltam", raspados do calendário junto com um nome (ver "Deuses apagados").

## O Limiar: o mesmo lugar, cinco nomes

A cratera no centro do mundo é, para cada reino, a porta do seu além. Ninguém concorda sobre o que há do outro lado; todos concordam que é ali.

| Quem | Nome | O rito que aponta para lá |
|---|---|---|
| Os da Borda | **a Ferida** | Escrever tudo no corpo; amarrar corda na cintura para passar da última pedra branca. |
| Ferro | **o Termo** ("ir ao Termo" é morrer de vez) | Na baixa, o escrivão lança na direção do centro do mundo uma moeda fria com o número do juramento do morto. |
| Memória | **o Poente Fundo** | O recibo do Tributo é enterrado com o corpo, virado para o lado da cratera. |
| Vida | **o Umbigo da Roda** | Nas aldeias, a cinza das cascas queimadas às escondidas é soprada ao vento que sopra para o centro. |
| Véu | **a Outra Margem** | A escama de prata posta debaixo da língua do morto, para o Barqueiro, com a ponta virada para o sul. |
| Jade | **a Décima Porta** | Barquinhos de papel com o nome do morto, postos acesos nos buracos de pesca, apontados para o sul. |

## A Marca (Brumafunda)

Brumafunda não tem reino nem deus próprio. É a Marca: a terra de fronteira onde as quatro estradas se cruzam debaixo da forca de quatro braços (`encruzilhada`), um braço para cada império. Os brumeiros "rezam na igreja que estiver mais perto" e juram pelos deuses de quem estiver passando, com o mesmo cuidado com que pregam tornozelos. É ali, porque ninguém manda de verdade, que sobrevivem as duas fés que os quatro impérios queimam: a da **Morte Una**, na Abadia (`abadia_ilvane`), e a da **Alva**, a fé pequena e perseguida da Luz, escondida em volta do santo da Turfeira (`m2_turfeira`). Debaixo dela fica a cidade dos Despregadores (ver "O Mundo de Baixo").

---

# 2. A cosmologia vertical

## [Jogador] O que todos os povos dizem

Os cinco reinos discordam sobre quase tudo, mas os cinco desenham o mundo **de cima para baixo**:

1. **Em cima, os céus dos deuses.** Cada reino tem o seu: a abóbada de ferro rebitada de estrelas de Ferro; o avesso do espelho de Sahrim; a copa da árvore do mundo de Aelvarin; o mar de cima das Marés, cuja espuma é a chuva; os nove terraços de jade do norte.
2. **No meio, a terra dos vivos**, que os velhos de toda parte dizem estar "sem chão firme desde a noite em que tudo tremeu".
3. **Embaixo, os mortos**: o cartório, o salão da balança, as raízes, a outra margem, os dez tribunais.
4. **Mais embaixo ainda, o que ninguém desenha.** Todos os mitos têm, no fundo, um velho dourado que veio antes dos deuses e que foi posto para baixo por eles: o Velho do Ouro sob a montanha de Ferro, a Serpente de Ouro que engole o sol de Sahrim toda noite, a Serpente Sem-Fim em que dorme o Sonhador da Vida, o Velho do Abismo acorrentado sob o mar, o Dragão enrolado no trono vazio de Jade. Os povos acham que são cinco histórias diferentes.

E todos contam que o seu céu **repousa** sobre alguma coisa: a coluna do Monte Juramento, o Espelho Primeiro, a raiz que bate em Coração-de-Seiva, o trono de coral no fundo do mar. O de Jade, dizem os mandarins, sobre as quatro patas da tartaruga que a Remendadora pôs nos cantos do mundo (e o nome dela não se diz).

Os sacerdotes ainda recebem poder, as preces às vezes funcionam e quase sempre não. "Os deuses não respondem como antes", dizem os acólitos de toda parte, e ninguém sabe antes de quê.

## [Jogador] As duas luzes

Os povos temem duas luzes, e confundem as duas.

- **A luz dourada de três vozes.** Às vezes, no crepúsculo, o céu do lado do centro do mundo fica dourado demais, e quem está no alto de um morro ouve um canto de três vozes que diz a mesma palavra três vezes. Os sacerdotes dos deuses-chefes pintam um olho aberto sobre cada pálpebra, para que o deus os veja mesmo quando piscam, e chamam essa luz de glória do seu deus. Quando ela aparece, os templos se enchem.
- **A luz branca que não canta.** Uma fé estrangeira, pequena e sem templo, diz que um dia "a manhã vem", que os deuses vão cair "como frutas maduras" e que do outro lado do céu há uma luz que não pede nada em troca. Os quatro impérios queimam quem diz isso. Nas Quedas (ver "O Triunfo"), é essa luz que todos veem descer, com espadas.

## [Bastidor] A verdade vertical

- **A Morte era uma.** Morwenna a cortou para não perder o filho; o mundo que existia acabou, e Vaelmor nasceu "sem chão" (canônico em `historia_2.js`, `imperios_4.js`).
- **Por baixo de Vaelmor ficou o que restava: Seraphim.** Um serafim antes da sua queda, muito antes de qualquer mundo; hoje um **dragão dourado de três cabeças**, com muitos olhos ao longo dos pescoços e seis asas imensas, rasgadas. Quando o mundo ficou sem chão, Seraphim se enrolou embaixo dele e o segurou, e pediu um preço.
- **Os quatro pactos foram feitos com ele.** "Quatro reis humanos fizeram pacto com o que restava" (`historia_2.js`). Cada Pilar acha que fez pacto com outra coisa (a montanha, a raiz, o espelho, o fundo do mar). Era sempre ele, com uma cara diferente para cada um. A atrocidade anual de cada império é o tributo que sobe até ele.
- **Os Pilares estão de pé sobre ele, e os céus estão de pé sobre os Pilares.** O mundo é uma coluna de três andares: Seraphim embaixo, os quatro Pilares no meio, os céus dos deuses em cima. É a composição do quadro de Doré, de cabeça para baixo até o fim e de cabeça para cima no epílogo.
- **Os deuses-chefes são filhos de Seraphim.** Aurex (Ferro), Sahr (Memória), Saelvan (Vida), Aitheron (Véu) e Huan-Ji (Jade). Os outros deuses nasceram deles, ou do que eles fizeram. Quase nenhum sabe quem é o avô. Os deuses dos reinos são **ideias que moldaram civilizações**: as leis, os ritos, a beleza dos templos e das festas são de verdade e são humanos. O que há de podre está na raiz, não nas flores.
- **O Céu de Jade não tem Pilar.** Mil anos atrás havia cinco governantes. Quatro aceitaram o pacto. O quinto, Shou-Lan, imperador de Jade, recusou, subiu a escada da montanha para pedir socorro "acima do nono céu" e não voltou. Sem Pilar, o céu de Jade teria caído; Seraphim o pegou com a cabeça do meio e o usa desde então como **coroa**. O trono vazio é a única coisa de Vaelmor que nunca foi dele: o último edito do imperador foi "ninguém senta até eu voltar", e a burocracia de Jade obedece há mil anos sem saber por quê.
- **Quando um Pilar cai** (imperador `morto` em `G.imperadores`), o céu daquele reino perde o apoio e **o panteão cai de verdade**, despencando na direção do pai. Os templos racham, as estátuas choram pó, os sacerdotes perdem a voz. É a **Queda**. Quando um Pilar é **coroado** (um herói no lugar) ou **reformado**, o céu fica: no coroado, os deuses passam a depender de quem senta; no reformado, ficam sem o tributo e emagrecem, e os templos esvaziam de milagre.
- **A Luz é de verdade e não é deste mundo.** Cada Queda abre um rasgo no céu, e por ele desce a hoste branca para ocupar o vazio. No epílogo do caminho da destruição ela se revela inteira (ver "O Triunfo").
- **Os sacerdotes ainda curam** porque os Pilares e os deuses ainda estão de pé. A pergunta "de quem vem o poder deles" fica sem resposta para o jogador até o fim.

## [Bastidor] Pergunta em aberto

De onde veio a adaga de coral negro de Morwenna? O jogo nunca disse. Este compêndio **não decide**; registra só que a resposta "foi o primeiro presente do Pai" fecharia o desenho, e que essa decisão é de quem escreve a trama da narradora e a cena final.

---

# 3. A fé pequena: a Alva

## [Jogador]

- **Nome:** a Alva. Os fiéis se chamam "os da Alva"; os impérios os chamam de "madrugadores", "gente do graveto" ou simplesmente hereges.
- **Sinal:** dois gravetos amarrados em cruz com linha crua, "o madeiro". Riscado na poeira com o dedo e apagado com o pé.
- **Saudação:** "A manhã vem." Resposta: "Já vem."
- **O que pregam:** que acima dos céus dos deuses há uma Luz que não cobra tributo; que os deuses dos reinos vão cair; que a morte não vai ser remendada, vai ser **vencida**; que os mortos deles vão levantar um dia, todos juntos e para o bem, e por isso enterram os seus de costas, de mãos cruzadas e sem prego.
- **Como se reúnem:** de madrugada, em grupos de três a sete, em catacumbas, porões e grutas; repartem um pão e leem "as Cartas", folhas copiadas à mão, sem assinatura, que passam de reino em reino. A mais copiada começa assim: "Aos que estão em todos os reinos e em nenhum."
- **Onde:** em volta da Turfeira do Santo (`m2_turfeira`), cujo morto tirado do brejo "morreu direito" e nunca levantou; nos porões da Abadia da Morte Una; nas catacumbas debaixo de Durnhal; na Torre dos Copistas de Sahrim; no Asilo da Raiz de Aelvarin; no Barco das Famílias das Marés; nas câmaras de gelo do Ermo.
- **A Abadia e a Alva:** Ilvane abriga os da Alva porque a Abadia abriga qualquer um que vá morrer. As duas fés se respeitam e brigam: a Morte Una quer que a morte volte a ser inteira; a Alva diz que ela vai ser vencida. "Vencida? Então ninguém morre mais? Que fé mais assustadora", diz uma irmã. "A sua também assusta", responde o da Alva.
- **Os impérios:** Ferro enforca por perjúrio (os da Alva não juram pela marca), a Memória apaga (dizem que os nomes deles estão escritos "em outro livro"), a Vida queima ou entrega ao rio (eles acendem uma vela a cada reunião), o Véu entrega ao mar (eles se oferecem no lugar das crianças), Jade os julga nos Dez Tribunais por "abrir processo sem selo".

## [Bastidor]

A Alva é a semente da era que o epílogo mostra. A Luz que desce nas Quedas é a do Senhor deles. A Alva **não sabe** de Seraphim nem dos Pilares; sabe só que os deuses dos reinos "não são o fim do caminho". Ela é a fé dos Mártires (seção 12).

---
# 4. O Império de Ferro (inspiração romana)

## Ficha

- **Nome:** o Império de Ferro; nos documentos, **a Coisa Jurada**.
- **Títulos do soberano:** Aurelian Vaskor, o Imperador de Ferro, Primeiro Juramentado, Pai da Lei, Guardião da Forja. "A Lei não jura, a Lei é": ninguém reza ao Imperador.
- **Regiões:** Durnhal (coração; capital Ferrumgard), Terra Magra (o celeiro; "Província do Celeiro"), Vale Pútrido (a província doente, atrás do cordão).
- **Cores e emblema:** cinza de ferro, preto de forja e uma única cor, o vermelho de ferrugem. Emblema: uma águia de ferro com um prego nas garras.
- **Moeda:** jura, prego e elo (`CULTURAS.durnhal.moeda`).

## História em eras

1. **A Idade do Velho** *(mito)*. O mundo era governado pelo **Velho do Ouro**, e não havia lei porque nada mentia. Os senhores comiam com os servos, o trigo era amarelo e alto. O Velho guardava os filhos dentro de si, para que nenhum crescesse mais que ele.
2. **A Noite Sem Palavra** *(há cerca de mil anos)*. Numa só noite, as promessas pararam de valer: casamentos se desfizeram, tréguas viraram vento, e os mortos se levantaram para cobrar dívidas. É o Corte visto de Ferro, embora ninguém em Durnhal saiba disso.
3. **A República das Tábuas** *(de mil a trezentos anos atrás)*. Um legislador cujo nome as Tábuas não dizem gravou a Lei em placas de ferro na face do Monte Juramento, e o **Senado das Cem Placas** passou a governar em nome delas. As promessas voltaram a valer, devagar. Os deuses passaram a ser chamados de **Fiadores**: cada juramento tinha um deus por fiador.
4. **A Guerra dos Cônsules** *(há uns trezentos e trinta anos)*. As famílias de placa brigaram pelas Tábuas, e as Tábuas não bastavam: os juramentos começavam de novo a esfarelar. Aurelian Vaskor terminou a guerra subindo o Monte e **acendendo a forja** (a Noite da Forja Acesa, `durnhal_forja`, dia 330). Desde então a Lei não se grava em pedra: grava-se na carne, a brasa, aos sete anos.
5. **A Era da Marca** *(os últimos trezentos anos)*. O Senado ficou, de cadeiras vazias e placas polidas. Qal-Vitra foi acesa pelos quatro impérios juntos, e Ferro mandou o maior número de tochas. A Terra Magra foi tomada como celeiro, o Vale Pútrido foi cercado de estacas, e há quatro gerações a guerra com a Vida come a Planície Rubra.

**[Bastidor]** O legislador sem nome das Tábuas era o próprio Aurelian. Ele fez o pacto há mil anos, como os outros três; por setecentos anos segurou a Lei com placas e Senado; há trezentos, quando as placas falharam, aceitou um preço maior e acendeu a forja. Por isso "trezentos anos" de martelo e "quatro de nós fizeram pacto" são as duas coisas verdadeiras.

## Mito de criação

> No começo, o Velho do Ouro tinha os filhos dentro de si, e o mundo era dele. Aurex, o mais novo, escapou porque a mãe deu ao Velho uma pedra no lugar do menino. Quando cresceu, Aurex não lutou com o pai: fez com ele um trato. Jurou que lhe deixaria o mundo inteiro se o Velho jurasse nunca mais engolir ninguém. O Velho jurou e, no mesmo instante, teve fome; e o primeiro juramento quebrado do mundo pesou tanto que o Velho afundou na terra, e a terra fechou em cima dele. Os seus nós de dedos são as montanhas de Durnhal; o seu sangue, frio, é o ferro das minas. Dele saíram os irmãos de Aurex, inteiros, e Aurex lhes deu cadeiras no céu e um ofício cada um. Depois, com limalha de ferro e um sopro, Caldor fez os homens; Matrena lhes deu nome no registro; Mensor mediu as terras; e Aurex disse a primeira lei: "O que se jura, se cumpre."

**[Bastidor]** O Velho do Ouro é a cara que Seraphim mostra a Ferro. Ele não afundou por castigo: deitou-se debaixo do Monte para receber o Juramento Primeiro, a página lacrada do Livro.

## Panteão: os Fiadores

Em Durnhal não se reza: **jura-se**. Os deuses são invocados como fiadores das promessas, e cada contrato do Código cita o deus que "fica por fiador". Ninguém pede nada a eles. Cobra-se deles.

| Deus | Domínio | Símbolo |
|---|---|---|
| **Aurex**, o Rei da Pedra Jurada | juramento, céu, raio, soberania | a pedra negra caída do céu; a águia de ferro |
| **Matrena**, a Mãe do Registro | casamento, nascimentos, o rol dos nomes, as casas | a chave; os gansos que gritam |
| **Hastor**, o Lanceiro | guerra, legiões, fronteiras, a declaração de guerra | a lança fincada; a loba |
| **Caldor**, o Ferreiro Coxo | forja, ofícios, metal, o sopro que fez os homens | o martelo e a perna de ferro |
| **Larena**, a Brasa da Casa | o fogo do lar, a chama comum, a continuidade | a lamparina que não apaga |
| **Mensor**, o Agrimensor | estradas, medidas, marcos, comércio, impostos, guia dos mortos até o Cartório | a vara de medir e o marco de pedra |
| **Messália**, a Mãe do Trigo | grão, semeadura, colheita, a fome justa | a espiga dourada e a foice cega |
| **Dívio**, o Credor de Baixo | os mortos, as dívidas, a baixa | o livro-caixa e a moeda fria |
| **Umbral**, o de Duas Caras | portas, começos e fins, a primeira e a última palavra | a chave dupla; o rosto que olha para os dois lados |
| **Brandor**, o Matador do Touro | o culto secreto dos soldados: coragem, sangue, renascimento, o sol debaixo da terra | o touro de joelhos e a faca curva |
| **(o Nicho Raspado)** | — | ver "Deuses apagados" |

**Aurex, o Rei da Pedra Jurada.** Um homem alto, de barba de limalha e olhos de forja, de manto cinza dobrado no ombro, com uma pedra negra na mão direita e um raio de ferro na esquerda; a cabeça tem uma auréola de ouro que os escultores de Ferrumgard fazem sempre um pouco rachada. *Mito:* venceu o Velho do Ouro sem levantar a mão, com um trato. *Culto:* nos juramentos graves, a pedra de Aurex é atirada ao chão: "Se eu faltar, que Aurex me jogue como eu jogo esta pedra." Uma vez por ano, um prego é cravado na porta do Pórtico dos Onze para contar o ano, e os anos de Ferro se contam em pregos. Os sacerdotes de Aurex pintam um olho aberto sobre cada pálpebra.

**Matrena, a Mãe do Registro.** Uma matrona de rosto severo e mãos grandes, com o cabelo preso em rede de ferro e uma chave no cinto; aos pés, gansos. *Mito:* na noite do cerco de Ferrumgard, os seus gansos gritaram e acordaram a guarda; desde então gansos vivem soltos no Pórtico e matar um é crime de forca. *Culto:* toda criança é inscrita no rol dela antes de receber a marca; casamentos se juram com a mão na chave dela. As parteiras de Durnhal a chamam de "a Contadora", porque ela conta quem nasce.

**Hastor, o Lanceiro.** Um soldado de couraça segmentada aberta em losango no peito, de capa vermelha e capacete de crista, sem rosto debaixo da viseira. *Mito:* foi pai dos gêmeos Durn e Varn, criados por uma loba no fosso onde hoje o Império cria os lobos de caça (`m2_fojo`); Durn riscou a primeira fronteira de Ferrumgard com a lança e matou o irmão por ter pulado o risco. *Culto:* toda guerra começa com uma lança atirada por cima da fronteira; o Hastor de bronze do Forte das Correntes (`m2_correntes`) recebe a primeira gota de sangue de cada recruta.

**Caldor, o Ferreiro Coxo.** Corcunda, de braços de tora e uma perna de ferro que ele mesmo forjou depois de cair do céu. *Mito:* caiu porque o irmão o empurrou da abóbada, e passou o tombo inteiro, um dia e uma noite, forjando a perna que o aparou. *Culto:* os ferreiros deixam a primeira peça do ano na bigorna, sem dono, para ele; a Ferraria das Marcas (`m2_ferraria`) é o seu templo sem altar.

**Larena, a Brasa da Casa.** Não tem estátua: tem chama. As suas sacerdotisas, as **Guardiãs da Brasa**, vestem branco de bainha queimada e juram nunca ter casa própria. *Mito:* foi a única dos deuses que não quis cadeira no céu e ficou no chão, perto do fogo, "para alguém ficar com os homens". *Culto:* a chama de Larena, em Ferrumgard, nunca apagou; se apagar, a guardiã de turno é emparedada viva, e é por isso que elas não dormem. As famílias de Durnhal acendem a lareira com uma brasa trazida da casa de um parente, nunca com pederneira.

**Mensor, o Agrimensor.** Magro, de chapéu de aba larga e sandálias com asas de ferro, sempre andando, com a vara de medir no ombro. *Mito:* mediu o mundo em passos para que Aurex pudesse dividi-lo, e só errou uma vez, de propósito, para deixar fora da conta uma faixa onde os pobres pudessem plantar; essa faixa, dizem os magrenses, é a Terra Magra, e foi tomada mesmo assim. *Culto:* os marcos de estrada de Ferro, com a distância até Ferrumgard, são altares dele; os coletores levam uma medalha de Mensor no pescoço, e o povo cospe na medalha quando eles passam.

**Messália, a Mãe do Trigo.** Uma mulher de cabelo de palha trançada e ventre largo, com uma foice sem gume na mão: a foice dela não corta, colhe. *Mito:* chorou tanto quando a filha foi levada para baixo que o trigo ficou cinzento; a filha ainda não voltou. *Culto:* em Ferrumgard, os sacerdotes do Celeiro oferecem a ela pão branco; na Terra Magra, quem semeia deixa uma gota de sangue no sulco e não diz o nome dela, porque acha que ela foi embora com os coletores.

**Dívio, o Credor de Baixo.** Um velho gordo e pálido sentado atrás de um balcão de pedra, de óculos de vidro grosso, com um livro-caixa aberto e uma moeda fria entre os dedos. *Mito:* tem o registro de tudo o que cada um deve, aos vivos e aos deuses; quando alguém morre, o escrivão dá baixa, e a conta segue para o balcão dele. *Culto:* a moeda fria apertada sobre a marca do morto é o pagamento da primeira audiência. As famílias pobres juntam o "dinheiro da corda" por causa dele.

**Umbral, o de Duas Caras.** Um rosto de bronze que olha para trás e para a frente, numa porta de pedra sem casa em volta. *Mito:* é quem diz a primeira palavra de todo juramento e quem ouve a última. *Culto:* o ano de Ferro começa no dia dele (dia 1); as portas de Durnhal têm duas aldravas, uma de cada lado.

**Brandor, o Matador do Touro.** O deus que o Império não admite ter. Um jovem de barrete curvo e capa estrelada que ajoelha sobre um touro e lhe corta o pescoço, olhando para trás, para alguma coisa que não aparece; do sangue do touro brota trigo. *Mito:* nasceu de uma pedra, numa gruta, e matou o touro do mundo para que o trigo brotasse. *Culto:* secreto, só de homens e mulheres de armas, em grutas e galerias velhas das minas, com sete graus de iniciação (ver "O Mundo de Baixo"). Os sacerdotes de Aurex dizem que Brandor não existe. Os legionários juram por ele em voz baixa, antes da batalha.

### Deus menor e santos

- **Sortília**, a Roda, deusa do sorteio, amada pelos pobres e desprezada pelos juízes. A lei de Durnhal sorteia três moradores quando um condenado foge.
- **Os Lêmures**, os mortos sem baixa, que o povo trata como gente devendo.
- **A Viúva da Pedra**, que bateu o primeiro prego de tornozelo (a lenda é de Brumafunda; o Ferro a adotou como santa do Código).

## Cosmologia

O céu é **a Abóbada**: uma cúpula de ferro rebitada, e cada estrela é a cabeça de um prego. Cada promessa cumprida debaixo do céu crava um rebite novo; cada promessa quebrada solta um, e é por isso que caem estrelas. A Abóbada se apoia na Coluna, o Monte Juramento, talhado em forma de coluna (`monte_juramento`), e no alto dela fica o **Senado dos Deuses**, onde os Fiadores sentam em cadeiras de ferro em semicírculo. Embaixo da terra fica **o Cartório**, o balcão de Dívio, e, mais fundo, as Minas, onde os perjuros cavam para sempre. Debaixo das Minas, dizem as avós, o Velho do Ouro dorme com fome.

## A morte e o além

- **Rito:** em Durnhal não se enterra, registra-se (`CULTURAS.durnhal.mortos`). O escrivão dá baixa no juramento e diz "cumprido"; o corpo é emparedado de pé, de frente para a pedra, com uma moeda fria sobre a marca. Quem pode paga uma **máscara de baixa**: o ferreiro bate uma folha de ferro sobre o rosto do morto, e a máscara vai para o armário das máscaras da família. Nos enterros de família de placa, atores vestem as máscaras dos antepassados e andam na frente do cortejo, para que os mortos velhos vejam o novo chegar.
- **A alma:** vai ao Cartório de Dívio para acertar contas. Quem cumpriu tudo segue para **os Campos Cumpridos**, uma planície sem cerca. Quem deve fica no balcão até pagar; quem quebrou juramento desce às Minas.
- **Por que os mortos não ficam enterrados [Jogador]:** "Morto de juramento aberto continua cumprindo" (já dito em `culturas.js`). Os sacerdotes acrescentam que, desde a Noite Sem Palavra, o Cartório de Dívio anda **com fila**: os mortos que não foram atendidos voltam para casa para esperar perto das próprias dívidas. Por isso a baixa é cara e urgente.
- **O Limiar:** o Termo.

## Ordem social, leis e castigos

- **Ordem:** o Imperador; o Senado das Cem Placas (cem famílias antigas, as **famílias de placa**, que não governam e não podem ser enforcadas sem voto do Senado); os juízes de brasa; o Escrivão-Mor; os intendentes; os inquisidores; os **cidadãos de número** (o povo marcado); os condenados das minas; e, fora da conta, os Desmarcados. Cada cidadão de número tem um **fiador**, um patrono de placa que responde por ele, e por isso a Ponte dos Fiadores (`m2_fiadores`) tem ganchos.
- **Títulos:** Senador de Placa; Juiz de Brasa; Escrivão-Mor; Intendente; Inquisidor; Legado (general de legião); Centenário (capitão de cem); Leitor de Corvos (o áugure, que lê o voo dos corvos antes das batalhas e das sentenças); Guardiã da Brasa; Feixeiro (o guarda que anda à frente do juiz com um feixe de varas de ferro e um machado); o Tribuno Mudo (o último tribuno do povo, cargo que existe só para ficar calado no Senado).
- **Leis:** as de `CULTURAS.durnhal.leis` valem. Acrescentam-se: a **dízima** das legiões (a legião que foge sorteia um em cada dez para a forca, e quem sorteia é Sortília); a **lei do triunfo** (o general vitorioso desfila em Ferrumgard numa carroça de ferro, e um condenado vai atrás dele dizendo ao ouvido, o desfile inteiro, "lembra que juraste"); a **lei das máscaras** (a família que perde a placa perde o direito de mostrar as máscaras).
- **Castigos:** forca às sextas; minas; a gaiola da estrada; o ferro no rosto; para quem mata pai ou mãe, **o saco do Ferrugem**: o condenado é costurado num saco de couro e jogado no rio. A arena: nas sextas grandes, os condenados por perjúrio contra a fé vão ao **Anfiteatro das Sextas**, em Ferrumgard, onde os lobos do Fojo são soltos.

## Arquitetura (para desenho)

- **Ferrumgard.** Terraços de pedra escura escavados na montanha, ligados por escadarias retas e rampas para carroça. Em cada terraço, uma fileira de **arcos de volta perfeita** de basalto preto com uma pedra-chave de ferro. Aquedutos de três andares de arcos trazem a neve derretida dos picos até cisternas cobertas. As ruas são de lajes pretas, tão limpas "que parecem lâminas", com sulcos de roda gastos.
- **A Avenida das Cem Forcas.** Em linha reta do portão até o fórum, cem forcas de madeira preta, de dez em dez com um marco de Mensor gravado com a distância até o Monte.
- **O Fórum de Brasa.** Uma praça retangular cercada de pórticos de colunas lisas, com a **basílica** do Tribunal de Brasa num dos lados (um salão comprido de três naves, com uma abside onde fica a bigorna que queima a mão do perjuro), a **cúria** do Senado no outro (sala retangular com cem placas de ferro polido nas paredes e degraus de bancos vazios) e, no meio, a rostra de onde se lêem as sentenças, enfeitada com esporões de navios e algemas.
- **O Pórtico dos Onze.** O templo dos Fiadores, no terraço mais alto antes do Monte: um templo retangular sobre um pódio alto, com escadaria só na frente, oito colunas de basalto cintadas de ferro e um frontão triangular em que Aurex segura a mão do Velho do Ouro afundando. Dentro, doze nichos em semicírculo; onze têm estátua; um está vazio. A porta de bronze está cravada de pregos, um por ano, do chão até a altura de um homem.
- **O Anfiteatro das Sextas.** Elíptico, três andares de arcos com meias-colunas, coberto nos dias de sol por um toldo de lona alcatroada puxado por cordas; o chão de areia esconde um porão de grades de ferro ligado por túnel ao Fojo dos Lobos.
- **Arcos de triunfo.** Na entrada da cidade, três arcos de ferro e pedra com relevos de legiões, prisioneiros acorrentados e a águia; no ático, a lista dos povos vencidos em letras de bronze.
- **Casas.** Os cubos de pedra de porta numerada (`culturas.js`). As casas de placa têm **átrio**: um pátio coberto com uma abertura quadrada no teto e um tanque embaixo, onde cai a neve; ao lado, o armário das máscaras de baixa, de portinhas de ferro com o nome de cada antepassado. Os pobres moram em blocos de cinco andares de quartos iguais, com escada de fora.
- **Acampamentos.** Quadrados, de muro de estaca e fosso, com quatro portas e duas ruas que se cruzam no meio, onde fica a tenda do legado e o altar de Hastor. Todo acampamento de Ferro é igual a todos os outros, até o lugar da latrina.
- **Estradas.** Retas, de lajes de basalto sobre leito de pedra e areia, com valeta dos dois lados e marcos a cada mil passos.
- **Templos de Brandor.** Grutas compridas, de teto abobadado pintado de estrelas, com dois bancos de pedra ao longo das paredes e, no fundo, o relevo do touro; a luz entra por um furo no teto, uma vez por ano, no dia mais curto.

## Vestes

O **manto jurado**: um pano grande de lã cinza enrolado no corpo, com um lado jogado por cima do ombro esquerdo e uma faixa cor de ferrugem na borda para senadores e juízes. Por baixo, a camisa de decote em losango que mostra a marca (`culturas.js`). Legionários: couraça de lâminas de ferro com uma abertura em losango no peito, saiote de tiras de couro, capa vermelha, capacete de crista transversal para os centenários. Guardiãs da Brasa: branco liso, cabelo preso em seis tranças, bainha chamuscada. Leitores de Corvos: manto com capuz e um bastão curvo. Os sacerdotes de Aurex: manto cinza com o capuz puxado sobre a cabeça durante o rito e o olho pintado nas pálpebras.

## Comida

Além do que `culturas.js` lista (linguiça na brasa, pão de ração, sopa de forja, bolo do Juramento): o **molho de peixe do Grilhão**, salgado e fermentado ao sol nos telhados de Porto Grilhão, que vai em tudo; a **papa de legião**, de trigo cozido com toucinho; o **vinagre de marcha**, água com vinagre que os soldados bebem em campanha; e, nas casas de placa, o banquete deitado: os convivas comem reclinados em divãs em torno de uma mesa baixa, e o anfitrião serve por último a si mesmo. O **pão do triunfo**, branco e redondo, é jogado ao povo nos desfiles.

## Festas

| Dia | Festa | Onde |
|---|---|---|
| 1 | **O Dia de Umbral** (ano novo: troca-se a aldrava de trás pela da frente) | todo o Império |
| 7 | Dia da Primeira Brasa (`durnhal_brasa`) | Durnhal |
| 35 | **O Pão da Deusa** (`terra_magra_pao`, novo) | Terra Magra |
| 150 | **A Bênção das Tinas** (`vale_tinas`, novo) | Vale Pútrido |
| 170 | A Coleta (`terra_magra_coleta`) | Terra Magra |
| 180 | A Recontagem (`durnhal_recontagem`) | Durnhal |
| 330 | Noite da Forja Acesa (`durnhal_forja`) | Durnhal |
| 350 | **A Ceia do Velho** (`durnhal_ceia`, novo) | Durnhal e casas de placa de todo o Império |

- **A Ceia do Velho.** Em memória da Idade do Velho, quando senhores e servos comiam juntos. Por dois dias os juízes servem sopa aos condenados das minas, de luvas brancas, e os senhores servem os criados. Ninguém jura nada nesses dias, porque "quem jura na Ceia jura para o Velho". As crianças ganham máscaras de papel dourado. **[Bastidor]** É, sem que ninguém saiba, a festa de Seraphim.
- **O Pão da Deusa.** Na semeadura, os sacerdotes do Celeiro oferecem pão branco a Messália na porta do Celeiro do Rei, à vista das aldeias; nas aldeias, cada lavrador deixa a gota de sangue no sulco e ninguém diz o nome dela.
- **A Bênção das Tinas.** A igreja de Ferro abençoa os tachos do Vale em nome de Larena, por uma moeda o tacho. Os fervedores pagam rindo e dizem que a água ferveria do mesmo jeito.

## Textos sagrados

- **As Tábuas do Monte**: a lei antiga, gravada na face do Monte Juramento, hoje meio coberta de fuligem; a primeira tábua está quebrada.
- **O Livro dos Juramentos**: o registro de cada cidadão; a primeira página é lacrada (lenda de `culturas.js`).
- **O Código de Brasa**: as leis numeradas. O artigo 4.117 protege menores de doze verões de subir à forca sem sentença lida (já citado no jogo).
- **Os Fastos**: o calendário dos dias de jurar e dos dias proibidos, pendurado em cada tribunal.
- **O Rol dos Fiadores**: a litania dos onze nomes e de um silêncio, dita antes de cada sessão do Senado.
- **A Reza Sem Dono**: a reza de fim de dia que "não é de Ferro nem de império nenhum" (`culturas.js`). Ninguém sabe quem a ensinou. (Ver "Deuses apagados".)

## Heróis lendários

- **Ulla Tábua-Viva**, que carregou nas costas a primeira tábua da Lei através da Noite Sem Palavra, e a tábua quebrou quando ela caiu, e ela continuou carregando os pedaços.
- **Durn e Varn**, os gêmeos da loba: Durn fundou Ferrumgard e matou Varn por pular o risco da fronteira. Em Durnhal os pais contam a história como exemplo; as mães, como aviso.
- **O Cônsul que Pulou**: quando se abriu uma fenda no fórum que nada fechava, um cônsul montou a cavalo, de armadura, e pulou dentro, e a fenda fechou. Ainda há quem jogue moedas no lugar.
- **Hortênsio da Ponte**, que segurou sozinho a Ponte dos Fiadores contra uma legião enquanto os companheiros derrubavam a ponte atrás dele, e depois atravessou o rio a nado, de armadura.
- **O Juiz Sem Mãos** (lenda de `culturas.js`), santo do zelo.

## Monstros míticos

- Os **cobradores de Dívio**, que aparecem onde se jura em vão: `srd_diabo_barbado`, `srd_diabo_correntes`.
- O **touro de Brandor**, forjado e não nascido: `srd_gorgona`.
- O **filho do labirinto das minas**: `srd_minotauro`.
- Os **lêmures**, mortos sem baixa: `inquieto`, `sepulcral`, `a_delator`, `n_capataz_morto`.
- A **loba do Fojo** e as suas crias: `lobo_atroz`, `srd_mastim`, `n_sabujo_sangue` (o cão de ferro que bebe a gota).
- Os **gigantes calados da montanha**, que a Lei não alcança: `srd_gigante_pedra`, `srd_elemental_terra`.
- **Faltam** (para `bestiario_3.js` ou conteúdo): a **Águia de Ferro** (constructo voador das legiões, que leva a ordem do juiz e volta com o condenado); o **Lêmure de Baixa** (morto de máscara de ferro, que repete o próprio número); a **Fúria do Perjúrio** (corruptora que nasce da marca de quem morreu mentindo).

## Heresias

- **O Medo com Cicatriz** (lenda de `culturas.js`): a marca não prende nada, é só medo. Os que acreditam são os **Cicatristas**, e a pena é a forca.
- **Os Desmarcados**: arrancar a marca é a heresia que vira crime, e o crime que vira cidade (ver "O Mundo de Baixo").
- **O Culto do Velho**: os que adoram o Velho do Ouro como o único deus verdadeiro, "o que veio antes de Aurex", e pintam ouro nas pálpebras. O Império os trata como loucos inofensivos. **[Bastidor]** São o Coro Dourado de Ferro.
- **A Fiança de Todos**: a ideia de que alguém pode ser fiador de todo mundo de uma vez e pagar a dívida de todos. É a pregação da Alva em Durnhal, e é a heresia que mais enforca.
- **A Morte Una**: para Ferro, "a heresia de quem quer dar baixa no mundo inteiro de uma vez".

## Como Ferro vê os outros

- **A Abadia da Morte Una:** fé de suicidas e de traidores da Lei. Os inquisidores, como Teodric Hale, caçam as irmãs; os soldados, em voz baixa, mandam os seus moribundos para lá.
- **A Memória:** "os escribas sem rosto"; parceiros de selo. O **Tratado do Selo Duplo** (sal e prata de Sahrim por ferro e grão de Ferro) é o tratado mais velho em vigor.
- **A Vida:** "os ladrões de anos". Inimigo há quatro gerações na Planície Rubra. Os dois lados assinaram o **Tratado dos Dentes** (uma prata por dente de inimigo, na mesma mesa) e mantêm a **Trégua do Mosteiro** (um dia por ano, `m2_tregua`).
- **O Véu:** "a cobradora". Ferro manda navios de condenados de Porto Grilhão e compra pérolas de fôlego para pagar dívidas com Sahrim.
- **Jade:** "os mudos de cima". Ferro usa as planícies do Ermo como degredo e a Torre de Vigia do Norte como ponta de lança, e os mandarins chamam isso de ocupação.
- **O Pacto de Qal-Vitra:** o único acordo que os quatro impérios assinaram juntos. Ninguém em Ferro sabe dizer por que foi assinado.
- **A Trégua do Meio-Caminho:** a lei da porta da Estalagem do Meio-Caminho (`estalagem_meio`), que Aurelian cita como prova de que a forja segura até as tréguas dos outros.

---
# 5. O Império da Memória (inspiração egípcia)

## Ficha

- **Nome:** o Império da Memória; nos selos, **a Casa do Espelho**. O nome da terra vem do deus: Sahrim é "a terra de Sahr".
- **Títulos do soberano:** Oth-Ammon, o Imperador Sem Rosto, o Oculto do Trono, Senhor do Espelho Primeiro. "Ammon", na língua velha, quer dizer **o oculto**: o Imperador tomou o nome do que não se vê.
- **Regiões:** Sahrim (coração; capital a Cidade dos Mil Espelhos) e Cinzal, **a terra vermelha**, o chão do deus do caos, onde Qal-Vitra queima.
- **Cores e emblema:** branco de linho, prata polida e o preto do vidro de duna. Emblema: um espelho redondo sem reflexo, cercado por um olho aberto.
- **Moeda:** olho, espelhinho e grão; e frascos de lembrança com selo (`CULTURAS.sahrim.moeda`).

## História em eras

1. **A Idade dos Reis de Sal** *(mito e tumba)*. Reis-deuses governavam o deserto em nome do Sol-Prego, e cada rei, ao morrer, era salgado e posto numa pirâmide de sal com os seus nomes gravados por dentro. A rainha mais velha de que se tem notícia é **Ankaret** (`n_rei_sal`).
2. **O Grande Esquecimento** *(há cerca de mil anos)*. O esquecimento "entrou no mundo pela ferida" (palavras do Imperador, `imperios_3.js`): cidades esqueceram o próprio nome, mães esqueceram os filhos entre a porta e a mesa. É o Corte visto de Sahrim.
3. **A Subida do Oculto**. Um homem de Sahrim deu o rosto ao Espelho Primeiro e passou a segurar o passado do mundo. Os Reis de Sal foram selados nas tumbas com moedas que nenhum cambista reconhece, e o nome deles foi raspado das listas.
4. **A Era do Catálogo** *(os últimos trezentos anos)*. O Tributo de um ano a cada década foi lavrado; os deuses antigos foram "catalogados": os nomes deles foram postos em frascos no Arquivo de Areia, os templos viraram repartições, e os sacerdotes viraram escribas e Medidores. Qal-Vitra recusou o tributo e foi acesa pelos quatro impérios. Em trezentos anos, Sahrim não teve uma guerra civil, um levante, uma rixa de família que durasse duas gerações.

**[Bastidor]** A Subida foi há mil anos; o Catálogo, há trezentos, no mesmo ano do Concerto das Quatro Coroas (o pacto de Qal-Vitra). O homem que deu o rosto se chamava Ammon e era filho de uma tecelã (`imperios_3.js`); isso só sai no confronto final com ele.

## Mito de criação

> No começo havia a Água Sem Margem, preta e parada, e debaixo dela dormia uma serpente de ouro do tamanho de tudo. Thenef, o Soprador, subiu da água com a boca cheia de areia e soprou: a areia virou uma bolha de vidro, e a bolha foi o mundo, e o avesso da bolha foi o céu. Na primeira manhã, um gavião de fogo branco saiu da boca da serpente e pousou na primeira duna: era Sahr, e o seu olho era o sol. Desde então, toda tarde, a serpente engole Sahr no oeste, e toda manhã o devolve no leste, e a barca do sol atravessa por dentro dela, de noite, as doze portas da escuridão. Os escribas dizem que Sahr luta com a serpente toda noite e vence; os textos mais velhos das paredes de sal dizem outra coisa: "o sol sai da boca do seu pai".

**[Bastidor]** A Serpente de Ouro é a cara que Seraphim mostra a Sahrim. Os textos mais velhos estão certos.

## Panteão: os Deuses Catalogados

Sahrim "não reza a nada que se possa ver" (`culturas.js`): a fé oficial é o Tributo. Os deuses antigos não foram proibidos: foram **arquivados**. Cada um tem um frasco no Arquivo de Areia, com o nome escrito na etiqueta, e é permitido rezar a eles **com selo**: o escriba registra a reza, cobra a taxa e guarda a prece num frasco menor. As estátuas dos templos tiveram o rosto polido até virar espelho, como o do Imperador.

| Deus | Domínio | Símbolo |
|---|---|---|
| **Sahr**, o Sol-Prego | o sol, a realeza, a vista, a ordem do dia | o disco branco com um prego no meio; o gavião |
| **Henut**, a Viúva do Trono | luto, magia de palavra, maternidade, o trono | o trono pequeno na cabeça; as asas abertas |
| **Khaurem**, o Rei Costurado | o rei dos mortos, o junco, o grão que nasce da cova | o cajado e o rodo de sal; a pele verde |
| **Dashar**, o Vermelho | o deserto vermelho, a tempestade, o estrangeiro, o caos, a força | a Fera Sem Nome, de orelhas quadradas e cauda bifurcada |
| **Ibesh**, o Íbis de Tinta | escrita, cálculo, a lua, os registros | o íbis e a paleta de escriba |
| **Ashet**, a Pena Justa | verdade, equilíbrio, a ordem do mundo | a pena branca |
| **Hapsed**, o Cão do Sal | embalsamamento, tumbas, o caminho dos mortos | o chacal preto e a faca de sílex |
| **Ubbet**, a Que Come Corações | a segunda morte, a devoração | cabeça de crocodilo, juba de leoa, ventre de hipopótamo |
| **Thenef**, o Soprador | vidro, espelhos, ofícios, a criação | o tubo de soprar e a bolha |
| **Tamiu**, a Gata do Pátio | a casa, as cisternas, as mulheres que dão à luz, contra escorpiões | a gata sentada; a leoa quando zangada |
| **(a Cartela Raspada)** | — | ver "Deuses apagados" |

**Sahr, o Sol-Prego.** Um homem de cabeça de gavião de vidro branco, com o disco do sol sobre a cabeça e, no meio do disco, um prego; anda de pé numa barca dourada. Um dos olhos é de vidro escuro: perdeu o verdadeiro na briga com Dashar, e o olho perdido é a lua. *Mito:* filho de Henut; vingou o pai, o Rei Costurado, e herdou o trono do mundo dos vivos. *Culto:* o único deus de Sahrim com festa pública, a Barca de Sahr (dia 60). Os seus sacerdotes, os únicos que ainda vestem pele de leopardo de vidro, pintam um olho aberto sobre cada pálpebra; dizem que é para Sahr ver por eles. O povo diz "o sol é um prego branco" sem saber que é o nome do deus.

**Henut, a Viúva do Trono.** Uma mulher de linho branco com um trono pequeno sobre a cabeça e asas de penas de vidro abertas nos braços. *Mito:* quando o marido foi cortado, ela percorreu o deserto inteiro recolhendo os pedaços, chorando de um jeito que fez o rio de Sahrim existir; achou todos menos um, e costurou o marido com o próprio cabelo. *Culto:* as viúvas de Sahrim, em segredo, ainda choram por ela nas Lágrimas (`m2_lagrimas`), o oásis onde se chora com licença. O **Lamento da Viúva** é a canção mais proibida e mais cantada do império.

**Khaurem, o Rei Costurado.** Um rei de pele verde como junco novo, envolto em ataduras da cintura para baixo, de cajado e rodo de sal cruzados no peito, sentado num trono de sal. *Mito:* foi o primeiro rei do mundo, e o irmão vermelho o cortou em tantos pedaços quantas são as maneiras de morrer, por inveja; costurado pela mulher, voltou não para a vida, mas para governar os mortos. Do lugar onde cada pedaço caiu nasceu um tipo de junco. *Culto:* os embalsamadores de Tamar enterram um punhado de grão junto do morto, para ele brotar como Khaurem; nos Túmulos de Sal, os reis antigos estão pintados com a pele verde dele.

**Dashar, o Vermelho.** Um homem de cabeça da Fera Sem Nome, um bicho que não existe, de focinho curvo, orelhas quadradas e cauda bifurcada, ruivo dos pés à cabeça. *Mito:* senhor da terra vermelha e das tempestades, cortou o irmão, perdeu a guerra contra o sobrinho e foi mandado para o deserto, onde ainda manda. Mas também é ele quem, toda noite, de pé na proa da barca do sol, enfia a lança na serpente para a barca passar. *Culto:* Sahrim o odeia e precisa dele. Os catadores do Cinzal juram por ele, e as caravanas lhe deixam um cantil cheio na saída de Mil Espelhos, "para ele beber e não vir buscar". Os escribas dizem que foi ele quem acendeu Qal-Vitra.

**Ibesh, o Íbis de Tinta.** Homem de cabeça de íbis, de paleta e cálamo na mão, com o crescente da lua na testa. *Mito:* inventou a escrita para que os deuses não esquecessem o que tinham prometido uns aos outros; ganhou cinco dias da lua num jogo de dados, e depois perdeu os cinco de novo (ver "Os Dias que Faltam"). *Culto:* padroeiro dos escribas, dos gnomos do Arquivo e dos Medidores; todo escriba derrama uma gota de tinta no chão antes de começar o dia.

**Ashet, a Pena Justa.** Uma moça sentada, de pena branca no cabelo, de olhos fechados. *Mito:* não é deusa de fazer, é deusa de pesar: a pena dela é o peso do mundo certo. *Culto:* oficialmente, a pena dela fica no prato da balança do Tributo, no Grande Espelho, e o Tributo "deixa leve" o coração de quem paga. Em segredo, a Casa da Pena (ver "O Mundo de Baixo") guarda a balança verdadeira.

**Hapsed, o Cão do Sal.** Homem de cabeça de chacal preto, de avental de embalsamador e mãos brancas de sal. *Mito:* foi quem ensinou Henut a costurar o marido, e por isso é o padroeiro de quem trabalha com corpos. Guia o morto pelo caminho do oeste e ajusta o fiel da balança. *Culto:* as Salinas de Tamar (`m2_salinas`) são a sua casa; os salineiros, que ficam cegos de tanto branco, são chamados de "cães do sal" e não se importam.

**Ubbet, a Que Come Corações.** Não é bem uma deusa: é uma fome. Cabeça de crocodilo, juba e patas de leoa, traseiro de hipopótamo, sentada ao pé da balança. *Mito:* come o coração de quem pesa mais que a pena, e quem é comido por ela morre a segunda morte, a que não tem volta. *Culto:* ninguém a cultua; as mães a usam para assustar os filhos, e os condenados ao apagamento chamam o Grande Espelho de "a boca de Ubbet".

**Thenef, o Soprador.** Um velho anão, careca, de bochechas enormes, com um tubo de soprar vidro. *Mito:* soprou o mundo como bolha de vidro, e o céu é o avesso dela. *Culto:* padroeiro dos vidreiros da Vidraria (`m2_vidraria`) e dos polidores de espelho; a primeira bolha de cada fornada é quebrada em honra dele.

**Tamiu, a Gata do Pátio.** Uma gata preta sentada, de brinco de ouro; quando zangada, uma leoa de pé. *Mito:* defendeu a barca do sol de um escorpião do tamanho de uma duna e ganhou o direito de dormir no pátio de cada casa. *Culto:* toda casa sahrina com cisterna tem uma gata, e matar uma é crime contra a casa; as parteiras pedem a ela que segure a porta enquanto a criança nasce.

## Os Dias que Faltam

O calendário de Vaelmor tem 360 dias. Os escribas de Sahrim sabem, e anotam nas margens, que o ano verdadeiro tem 365: Ibesh ganhou cinco dias da lua num jogo de dados para que cinco deuses pudessem nascer fora do ano. Os cinco dias foram raspados do calendário "na Subida do Oculto", junto com um nome. Nas margens dos calendários velhos, os cinco dias estão escritos com tinta e cobertos com tinta mais escura. Nos cinco, nasceram Khaurem, Henut, Dashar, Sahr... e uma quinta, de nome raspado.

## Cosmologia

O mundo é uma bolha de vidro: dentro, a duna dos vivos; o avesso do vidro é o céu, e por isso as estrelas são lembranças vistas do lado de fora. O **Corredor das Doze Portas** fica por baixo da areia, dentro da serpente: a barca do sol atravessa uma porta por hora da noite, e os mortos que pagaram o caminho viajam nela.

A pessoa tem **cinco partes**: o corpo, que se salga; a sombra, que fica na tumba; o nome, que é a alma, e por isso se borda na manga; o coração, onde moram as lembranças, que se pesa; e o sopro, um pássaro de rosto humano que visita a tumba de noite. **O Tributo leva lembranças do coração.** É por isso que os Vazios não morrem: o coração deles fica leve demais.

## A morte e o além

- **Rito:** o corpo é lavado com areia, enrolado em linho branco, e os escribas recolhem num frasco o que restou das lembranças; a família recebe um recibo com selo, enterrado com o corpo nas dunas (`culturas_2.js`). Os ricos são salgados em Tamar, com os órgãos em quatro vasos de vidro com tampas de cabeça de bicho, e a boca aberta com uma faca de sílex para que o morto possa falar no salão. Os pobres sussurram a vida do morto num pote de areia.
- **A alma:** o morto atravessa as doze portas e chega ao **Salão da Pena**, onde o coração é pesado contra a pena de Ashet, Ibesh anota, Hapsed ajusta o fiel e Ubbet espera. Leve, a alma segue para os **Campos do Junco Branco**, onde Khaurem reina; pesado, Ubbet come.
- **O paradoxo oficial:** o Tributo **ensina** que pagar deixa o coração leve para a balança, e que quem paga de boa vontade passa no salão. Os que lembram respondem: "Coração vazio passa na balança porque não pesa nada. E o que não pesa nada, Ubbet come do mesmo jeito."
- **Por que os mortos não ficam enterrados [Jogador]:** a versão oficial: os que andam são os que esconderam lembrança e voltam para buscar (`culturas_2.js`). A versão velha, das paredes de sal: o Rei Costurado nunca ficou inteiro, falta um pedaço, e sem rei inteiro o Salão da Pena não abre; os mortos chegam à porta, esperam e voltam.
- **O Limiar:** o Poente Fundo. **Cinzal:** os catadores dizem que quem morre vira estrela "num céu do outro lado da cinza" e salgam os seus no Forno Frio; para Sahrim, é o povo de Dashar, que morre sem balança.

## Ordem social, leis e castigos

- **Ordem:** o Imperador; o **Primeiro Escriba**; os Senhores de Termo (governadores das comarcas, `COMARCAS`); os Medidores (que sabem quanto alguém lembra); os escribas; os gnomos do Arquivo; os cidadãos de nome bordado; os Vazios, que a lei chama de "bens sem dono" e que podem ser registrados por quem chegar primeiro; e, fora do registro, os catadores do Cinzal e os Velados de Qasr.
- **Títulos:** Primeiro Escriba; Senhor de Termo; Medidor do Colégio; Guarda Polida; Escriba de Três Vias; Salgador de Tamar; Sacerdote do Olho (o único sacerdócio público, o de Sahr); Polidora (as mulheres que polem os espelhos da avenida).
- **Leis:** as de `CULTURAS.sahrim.leis` valem. Acrescentam-se: a **lei do nome** (não existe pena de morte em Sahrim; a pena máxima é ser **apagado**, e o apagado é um Vazio legalmente sem nome); a **lei do recibo** (todo morto precisa de recibo para ser enterrado, e quem enterra sem recibo paga um ano); a **lei do rosto** (é proibido pintar ou esculpir rosto humano em lugar público, porque o Imperador não tem).
- **Castigos:** multa em anos, o Tributo em dobro, o apagamento diante do Grande Espelho, a Cisterna dos Teimosos (`m2_cisterna`), e, para o pior crime, o de gravar nome proibido, a **pesagem pública**: o condenado é posto diante do Grande Espelho com uma pena num prato da balança, e o espelho leva lembranças até o prato do coração subir.

## Arquitetura (para desenho)

- **Mil Espelhos.** Tudo de vidro polido e prata (`culturas_2.js`). As avenidas largas e retas são ladeadas de **esfinges de sal** de corpo de leão e rosto polido até virar espelho, e terminam em **pilonos**: duas torres trapezoidais de tijolo de vidro branco que se inclinam uma para a outra, com um portão no meio e mastros de bandeira encaixados em sulcos da fachada.
- **As repartições.** Os templos antigos, transformados: depois do pilono, um pátio aberto; depois, a **sala de colunas**, uma floresta de colunas grossas de vidro fosco em forma de feixes de papiro, com o teto alto no meio e baixo nas pontas, para que a luz entre por janelas de grade lá em cima; no fundo, o santuário escuro, onde antes ficava a estátua e agora fica um balcão de escriba e uma prateleira de frascos.
- **O Grande Espelho.** Na praça central, da altura de cinco homens, numa moldura de pedra negra com a balança da pena cravada embaixo.
- **Obeliscos.** Agulhas de vidro preto de duna, inteiriças, com a ponta revestida de prata; servem de relógio de sol e de mastro para os Faróis de Espelho que levam as ordens pelo deserto (`m2_farol_espelho`).
- **Os Túmulos de Sal.** Pirâmides de blocos de sal branco, lisas como gelo por fora; dentro, corredores estreitos que sobem e descem, câmaras com os nomes dos reis gravados nas paredes (raspados com cinzel, mas ainda legíveis contra a luz) e, no centro, o sarcófago de sal em forma de corpo, com o rosto deixado.
- **As casas.** Barro caiado, janelas pequenas e pátio com cisterna; a tabuleta com os nomes de quem mora ao lado da porta (`culturas_2.js`); a gata no pátio; os espelhos virados para a parede à noite.
- **A Vidraria e Qal-Vitra.** Qal-Vitra era a cidade dos vidreiros, de cúpulas de vidro colorido sobre casas de pedra amarela; hoje é vidro derretido, ruas que escorrem, estátuas que são gente (`LOCAIS.qal_vitra`).

## Vestes

Linho branco em camadas (`culturas_2.js`), com o nome bordado na manga esquerda. Os escribas usam o **lenço listrado** caído sobre os ombros e luvas brancas. Os Sacerdotes do Olho usam uma pele de leopardo feita de contas de vidro e pintam o olho sobre as pálpebras; todo o povo contorna os olhos com pó preto, contra o sol. Colares largos de contas de vidro em fileiras, para as festas. Os salgadores de Tamar usam avental de couro e máscara de chacal de linho engomado no trabalho. As Guardas Polidas usam máscara de prata no lugar do rosto (`l_guarda_tributo`).

## Comida

Tâmaras, pão de areia, lentilha com cominho, coalhada com mel, doce de gergelim (`culturas_2.js`); cebola e alho crus com tudo; peixe seco do rio das lágrimas de Henut; **cerveja grossa de pão**, coada com canudo de junco, que é a bebida do povo e dos mortos (deixa-se um pote dela em cada tumba). Nos funerais ricos, bolos em forma de pássaro de rosto humano.

## Festas

| Dia | Festa | Onde |
|---|---|---|
| 45 | Dia do Vento Limpo (`cinzal_vento`) | Cinzal |
| 60 | **A Barca de Sahr** (`sahrim_barca`, novo) | Sahrim |
| 100 | Dia da Água (`sahrim_agua`) | Sahrim |
| 105 | A Caravana da Água (`cinzal_caravana`) | Cinzal |
| 180 | A Festa do Tributo (`sahrim_tributo`) | Sahrim |
| 220 | **A Busca da Viúva** (`cinzal_busca`, novo) | Cinzal |
| 290 | A Noite em que a Cidade Grita (`cinzal_grito`) | Cinzal |
| 300 | Noite dos Nomes nas Paredes (`sahrim_paredes`) | Sahrim |
| (fora do ano) | **Os Dias que Faltam** (cinco noites que não existem; os escribas trabalham de olhos vendados) | Sahrim, em segredo |

- **A Barca de Sahr.** Uma barca dourada sobre trenós é puxada pelas dunas de Mil Espelhos até o Farol de Espelho mais próximo e de volta; dentro dela vai o frasco com o nome de Sahr. Nesse dia, e só nesse, é permitido olhar o sol de frente sem pagar taxa de luz, e os Sacerdotes do Olho andam de olhos fechados para mostrar os olhos pintados.
- **A Busca da Viúva.** No Cinzal, em memória de Henut, cada catador procura na cinza, do nascer ao pôr do sol, uma coisa perdida que não seja sua, e o que se acha é devolvido a quem perdeu ou posto na pedra do portão. Ninguém cata ouro nesse dia.

## Textos sagrados

- **O Livro do Caminho**: o guia dos mortos pelas doze portas, com as palavras para cada porteiro e a confissão diante da balança. A "Canção do Caminho" dos que lembram (`culturas_2.js`) é o que sobrou dele na boca do povo.
- **Os Textos das Paredes de Sal**: inscrições dentro das pirâmides, as mais antigas do mundo; dizem coisas que o Arquivo preferia não guardar, como "o sol sai da boca do seu pai".
- **O Catálogo**: a escritura oficial, uma lista; cada linha é um deus, uma cidade ou uma lembrança arquivada, com número e prateleira.
- **As Instruções da Pena**: conselhos de um escriba velho ao filho ("Não digas o que não viste; não pagues o que não deves; não esqueças o que te pediram para lembrar").
- **O Lamento da Viúva**: a canção de Henut procurando os pedaços.

## Heróis lendários

- **Ankaret, a Rainha de Sal**, que se recusou a ser esquecida e ainda paga com moedas que ninguém reconhece (`n_rei_sal`).
- **O escriba Nekhurem**, que copiou o Livro do Caminho na própria pele quando queimaram os rolos, e mandou que o salgassem sem lavar.
- **Hesma**, a aldeia que recusou o Tributo (lenda de `culturas_2.js`): os sahrinos a contam como heroína, no feminino, como se a aldeia fosse uma mulher.
- **A Polidora Cega**, que polia o Grande Espelho de olhos fechados para não ser levada, e um dia o espelho a chamou pelo nome.

## Monstros míticos

- Os mortos salgados e os reis apagados: `mumia`, `srd_senhor_mumias`, `n_rei_sal`, `s_estatua_sal`.
- O escorpião de Tamiu: `srd_escorpiao_gigante`. Os escaravelhos que empurram o sol: `escaravelho`.
- As rainhas dos oásis que não existem e a dos olhos de pedra: `srd_lamia`, `srd_medusa`.
- Os do espelho: `reflexo`, `sentinela_vidro`, `l_guarda_tributo`, `l_medidores_guarda`, `n_vigia_estante`.
- A tempestade de Dashar: `srd_dragao_azul_jovem`. O povo de Dashar no Cinzal: `inquieto_chamas`, `srd_cao_infernal`, `srd_elemental_fogo`, `srd_salamandra`, `srd_mefite_magma`, `srd_dragao_vermelho_jovem`, `s_brasa_fala`, `s_calcedon`.
- **Faltam:** a **Esfinge de Sal** (pergunta o nome verdadeiro de quem passa e come quem não sabe); **Ubbet** (a devoradora da balança, como chefe de uma pesagem); a **Fera Sem Nome** (o bicho de Dashar, que só aparece em tempestade vermelha).

## Heresias

- **Os que lembram** e o Caminho (`culturas_2.js`).
- **A Casa da Pena**: o sacerdócio antigo de Ashet, que guarda a balança verdadeira e diz que o Tributo é roubo.
- **Os Velados** de Qasr (`m2_qasr`): o espelho é a boca por onde o Imperador come.
- **O Ano que Fica**: a fé das velhas dos oásis, de que cada pessoa tem um ano que o espelho não leva. **[Bastidor]** É o que sobrou do culto da Cartela Raspada.
- **O Olho de Ouro**: sacerdotes de Sahr que dizem que a luz dourada de três vozes é Sahr voltando para devorar o espelho. **[Bastidor]** O Coro Dourado de Sahrim.
- **A Morte Una**: para Sahrim, "a heresia do esquecimento completo", porque uma morte inteira levaria tudo de uma vez, sem catálogo.

## Como a Memória vê os outros

- **A Abadia da Morte Una:** perigosa porque honesta. O Arquivo tem um frasco com a etiqueta "Morte Una, doutrina" e um carimbo vermelho: não emprestar.
- **Ferro:** "os de peito aberto"; parceiros do Tratado do Selo Duplo e do pacto de Qal-Vitra; Sahrim acha os enforcamentos um desperdício de lembranças.
- **A Vida:** "o outro ladrão do mesmo homem": a Vida leva os anos do corpo, a Memória leva os do coração. Os dois impérios se respeitam e se vigiam na Vigília dos Quatro (`m2_vigilia`).
- **O Véu:** os gnomos compram as pérolas de fôlego das Marés, e o sal de Tamar salga os afogados das ilhas por contrabando (`m2_salgadores`).
- **Jade:** no Arquivo há um frasco com a etiqueta "Céu de Jade" e outra por cima, mais nova: "não abrir".
- **O Cinzal:** para Sahrim, a terra de Dashar e a prova do que acontece com quem recusa.

---
# 6. O Império Verdejante, o Império da Vida (inspiração indiana)

## Ficha

- **Nome:** o Império Verdejante (`C.FACCOES.vida`); nos cantos, **a Roda Verde**.
- **Títulos da soberana:** Sylwen Maraluz, a Imperatriz Verdejante, a Raiz que Bate, Mãe de Todas as Folhas.
- **Regiões:** Aelvarin (coração; capital Coração-de-Seiva, dentro de uma árvore do tamanho de uma montanha) e a Planície Rubra, que os cantos chamam de **Campo do Dever**.
- **Cores e emblema:** verde de folha nova, ouro de seiva, vermelho de terra molhada. Emblema: uma roda de oito raios feita de raízes, com uma gota dourada no meio.
- **Moeda:** folha dourada, folha branca e bolota; e anos (`CULTURAS.aelvarin.moeda`).

## História em eras: as Quatro Estações do Mundo

Os cantos da Vida dizem que o mundo vive estações, como uma árvore, e que cada uma é pior que a anterior: a **Primavera da Roda**, quando os deuses andavam entre os homens e ninguém morria antes da hora; o **Verão das Taças**; o **Outono das Folhas**; e o **Inverno**, que os sábios chamam de **Estação do Ferro**, a de agora, em que o dever se esquece, os reis comem os povos e a guerra não termina. A Estação do Ferro acaba com a dança de Kaelor, que queima o mundo para a primavera voltar. A história que se conta nas aldeias:

1. **A Primavera da Roda** *(mito)*. Os mortos eram queimados na margem do rio sagrado, a cinza ia para a água, e a Roda os trazia de volta em outro corpo, segundo o peso dos seus atos.
2. **O Murchar** *(há cerca de mil anos)*. A vida perdeu o rumo: as sementes apodreciam, as feridas não fechavam, as mães pariam crianças mortas que mordiam (palavras da Imperatriz, `imperios_2.js`). É o Corte visto de Aelvarin.
3. **O Pacto da Raiz**. A Imperatriz desceu ao coração da árvore e saiu dele segurando a Vida do mundo inteiro. Começou o Dízimo: um ano em dez das aldeias humanas.
4. **A Noite das Tochas** *(há uns quinhentos anos)*. Os ascetas do Dançarino tentaram queimar a árvore para "fazer a Roda girar". Desde então, **o fogo é o pior crime de Aelvarin**, e o culto de Kaelor e de Anaru foi arrancado das aldeias.
5. **A Guerra das Quatro Gerações** *(há uns cento e dez anos até hoje)*. Começou por uma ofensa que ninguém lembra (`culturas_2.js`). Os cantos dizem que é a guerra do fim da estação, cantada antes de acontecer.

## Mito de criação: o Batimento do Mar de Seiva

> No começo havia só escuro e um ovo de ouro boiando nele. Do ovo nasceu Hiranel, o de Quatro Rostos, e cada rosto olhou para um lado e viu nada. Debaixo do ovo, enrolada no escuro, dormia a Serpente Sem-Fim, de três cabeças, e foi da gema do ovo, que escorreu, que nasceu o primeiro rio de seiva. Os deuses e os Sem-Taça, que eram irmãos e não se suportavam, fizeram uma trégua para bater o Mar de Seiva e tirar dele o que havia no fundo: usaram a Montanha Verde por batedor e a Serpente por corda, os deuses puxando a cauda, os Sem-Taça puxando as cabeças. Do mar batido saiu primeiro um veneno que ia matar tudo, e Kaelor o bebeu, e a garganta dele ficou preta para sempre. Depois saíram o mastodonte branco, a flor que não murcha e, por fim, a taça da **Seiva Primeira**, a que não deixa morrer. Os Sem-Taça a pegaram primeiro, mas Ishvel se disfarçou de dançarina e a roubou de volta enquanto eles olhavam, e os deuses beberam, e os Sem-Taça ficaram sem nada. Desde então os deuses não morrem, e os Sem-Taça morrem, e os seus filhos, que são os homens, também.

- **A doutrina dos elfos:** os humanos descendem dos Sem-Taça e devem aos deuses a taça que os avós tentaram roubar. O Dízimo é o pagamento dessa dívida antiga, e é por isso que os humanos "fazem fila sem que ninguém mande".
- **A doutrina das avós:** a taça foi roubada **dos** Sem-Taça, e um dia o rei deles volta para cobrar.

**[Bastidor]** A Serpente Sem-Fim é a cara que Seraphim mostra à Vida. Saelvan, o rei dos deuses, nasceu da gema que escorreu do ovo que ela deitou.

## Panteão

| Deus | Domínio | Símbolo |
|---|---|---|
| **Saelvan**, o Bebedor da Seiva Primeira | rei dos deuses, chuva, trovão, a taça | o mastodonte branco de sete trombas; a taça |
| **Ishvel**, o Sonhador | a conservação do mundo, o sonho, as Descidas | a serpente de três cabeças em que dorme; a concha e o disco |
| **Kaelor**, o Dançarino da Cinza | destruição e recomeço, o asceta, o fogo que limpa | o tambor de cintura, o terceiro olho de fogo, a garganta preta |
| **Hiranel**, o de Quatro Rostos | a criação, o ovo de ouro, a primeira palavra | quatro rostos e a flor de onde nasceu |
| **Suvena**, a da Flor que Não Murcha | a fartura, a beleza, a sorte | a flor pesada de ouro; as moedas que caem das mãos |
| **Rudhira**, a Mãe Rubra | a guerra justa, a mãe que protege matando, o sangue | os muitos braços armados; a leoa |
| **Jalavi**, a Que Desceu | o rio sagrado, a limpeza, a passagem dos mortos | o jarro e o crocodilo |
| **Bhadu**, o Abridor de Caminhos | os começos, os obstáculos, a escrita, os viajantes | a cabeça de mastodonte de presa quebrada; o rato |
| **Dharu**, o Primeiro que Morreu | o rei dos mortos, o dever, o juízo | o búfalo preto e o laço |
| **Anaru**, a Boca dos Deuses | o fogo das oferendas, o mensageiro, a lareira | duas cabeças de chama e sete línguas |
| **Darvan**, o Rei Sem Taça | o rei dos Sem-Taça; a generosidade, a volta | o guarda-sol de folha e o pé de alguém sobre a cabeça |
| **(a Metade Derrubada)** | — | ver "Deuses apagados" |

**Saelvan, o Bebedor da Seiva Primeira.** Um rei de pele dourada e quatro braços, sentado num mastodonte branco de sete trombas, com uma taça na primeira mão, o raio na segunda, a rede de chuva na terceira e a quarta aberta para receber. *Mito:* bebeu primeiro a Seiva Primeira e reina sobre o céu da copa; vence os Sem-Taça e depois os teme, porque eles sempre voltam. *Culto:* o deus dos elfos de Galho Alto: o Banquete do Solstício (`aelvarin_solsticio`) é dele, e as jarras de seiva levam o selo do mastodonte. Os seus sacerdotes pintam um olho aberto em cada pálpebra.

**Ishvel, o Sonhador.** Azul-escuro como água funda, de quatro braços com a concha, o disco, a maça e a flor, deitado sobre a Serpente Sem-Fim, de três cabeças abertas como um guarda-sol sobre ele. *Mito:* o mundo é o sonho dele; quando o mundo se perde, ele desce em outro corpo para endireitá-lo. Já desceu nove vezes; a **Décima Descida** virá no fim da Estação do Ferro, num cavalo branco, com uma espada de fogo. *Culto:* o deus dos Mordomos e das parteiras velhas; nas aldeias se diz "Ishvel sonha" quando alguma coisa dá certo sem motivo.

**Kaelor, o Dançarino da Cinza.** Um asceta magro coberto de cinza branca, de cabelo emaranhado preso com uma folha em meia-lua, com um tambor de cintura numa mão e uma chama na outra, a garganta preta do veneno, um terceiro olho de fogo fechado na testa. Dança sobre um anão, que é o esquecimento, dentro de um anel de chamas. *Mito:* bebeu o veneno do Mar e não morreu; quando a estação acaba, abre o terceiro olho e dança, e a dança queima tudo para que a primavera recomece. Os tambores que ninguém toca na Planície Rubra (`REGIOES.planicie_rubra.clima`) seriam o tambor dele. *Culto:* proibido desde a Noite das Tochas. Os Podadores não sabem, mas o refrão da canção deles ("árvore é madeira, madeira queima") é um verso velho do hino de Kaelor.

**Hiranel, o de Quatro Rostos.** Velho de barba branca e quatro rostos, sentado numa flor de ouro, com os quatro livros dos cantos nas mãos. *Mito:* criou os mundos, e mentiu uma vez: quando apareceu uma **coluna de fogo sem fim** entre ele e Ishvel, os dois foram procurar a ponta dela, um para cima, outro para baixo; Ishvel voltou dizendo que não achou o fim; Hiranel voltou dizendo que tinha achado o topo, e não tinha. A coluna se abriu, era Kaelor, e Kaelor o amaldiçoou a não ter templo. *Culto:* nenhum. Há um único santuário de Hiranel em Aelvarin, e está fechado com tábuas.

**Suvena, a da Flor que Não Murcha.** Uma mulher dourada sentada numa flor pesada, com moedas caindo das palmas das mãos e dois mastodontes derramando água sobre ela. *Mito:* saiu do Mar de Seiva no Batimento, escolheu Ishvel e é a sorte dele. *Culto:* a deusa da fartura élfica e da "Fruta que não apodrece" (`culturas.js`); os humanos a chamam de "a que nunca passou fome".

**Rudhira, a Mãe Rubra.** Uma mulher de pele vermelha e dezoito braços, cada um com uma arma, montada numa leoa, de língua para fora e um colar de dentes. *Mito:* nasceu da raiva de todos os deuses juntos para matar o **Semente-de-Sangue**, um Sem-Taça de quem cada gota de sangue que caía no chão virava outro igual a ele; ela o matou bebendo todo o sangue antes que tocasse a terra. *Culto:* a deusa da Planície Rubra. As lavadeiras de lenço vermelho rezam a ela sem saber o nome; os mercenários da Vida a pintam nos escudos. Os cantos dizem que ela dorme desde a Ofensa Esquecida.

**Jalavi, a Que Desceu.** Uma mulher de água, montada num crocodilo, com um jarro que nunca esvazia. *Mito:* descia do céu tão forte que ia afogar o mundo, e Kaelor a aparou no cabelo emaranhado para que ela caísse devagar. Era no rio dela que se jogava a cinza dos mortos. *Culto:* proibido junto com o fogo, porque sem fogo não há cinza; o rio dela, dizem os cantos, é o rio da Planície, e "o rio vermelho" (`culturas_2.js`) seria ela de luto.

**Bhadu, o Abridor de Caminhos.** Um homem barrigudo de cabeça de mastodonte, com uma presa quebrada, montado num rato, com um doce numa mão e um machado na outra. *Mito:* quebrou a própria presa para usá-la de pena quando o Grande Canto foi ditado e a pena de verdade partiu no meio do ditado. *Culto:* o deus mais amado dos clareiros, porque é pequeno: toda viagem, todo casamento e toda colheita começam com um doce deixado para ele no batente. Os elfos o toleram.

**Dharu, o Primeiro que Morreu.** Um rei verde-escuro, de coroa e laço, montado num búfalo preto, com um escriba ao lado que anota tudo o que cada um fez. *Mito:* foi o primeiro homem a morrer e achou o caminho, e por isso virou o rei dos mortos e o juiz do peso dos atos. Uma mulher chamada Amora o seguiu até a fronteira e discutiu com ele até ele devolver o marido dela. *Culto:* o deus de quem cumpre o dever. Na Planície, a dispensa (`culturas_2.js`) é, nos cantos, uma ordem dada em nome de Dharu.

**Anaru, a Boca dos Deuses.** Um homem vermelho de duas cabeças de chama e sete línguas, montado num carneiro. *Mito:* tudo o que se queima chega aos deuses pela boca dele; é o mensageiro entre o chão e a copa. *Culto:* proibido com o fogo. O fogo de cozinha das aldeias fica num buraco com tampa (`culturas.js`) "para a fumaça não subir e não ofender ninguém": nas aldeias velhas se diz que é para Anaru não levar recado.

**Darvan, o Rei Sem Taça.** Um rei de pele escura, generoso, de guarda-sol de folha, com uma marca de pé no alto da cabeça. *Mito:* era o rei dos Sem-Taça e o melhor dos reis; Ishvel, disfarçado de anão, lhe pediu três passos de terra, e Darvan deu; o anão cresceu, cobriu o mundo com dois passos e, com o terceiro, pisou na cabeça de Darvan e o mandou para debaixo da terra. Darvan pediu só uma coisa: voltar uma vez por ano para ver o seu povo. *Culto:* secreto, das aldeias humanas: a Volta do Rei Sem Taça (dia 250).

## Cosmologia

O mundo é uma árvore que nasceu da gema do ovo de ouro. **A copa** tem sete andares de céu, e no mais alto bebe Saelvan; **o tronco** é o mundo dos vivos; **as raízes** são o mundo de baixo, dos mortos e do reino serpentino dos Anelados (ver "O Mundo de Baixo"). Tudo gira na **Roda**: o que vive, morre, vira cinza, desce pelo rio e volta em outro corpo, mais leve ou mais pesado conforme **o lastro**, o peso dos atos. Cada um nasce num **galho**, o seu dever, e o melhor é cumprir o próprio galho mal do que o galho de outro bem. Os sacerdotes da Seiva ensinam que os anos colhidos voltam à raiz de todas as coisas e por isso não são perdidos; as avós ensinam que um dia a árvore devolve.

## A morte e o além

- **Rito antigo:** a fogueira na margem do rio, ao amanhecer, e a cinza entregue à água no dia seguinte, com flores. **Rito de agora:** os drenados viram cascas e são pendurados na árvore da praça com a fita da família; os outros são enterrados ao pé das árvores; e às escondidas, a queima, que é crime (`culturas.js`).
- **A alma:** vai ao tribunal de Dharu, que pesa o lastro, e volta à Roda.
- **Por que os mortos não ficam enterrados [Jogador]:** desde a Noite das Tochas não há fogo, e sem fogo não há cinza, e sem cinza o rio não leva ninguém: a Roda **emperrou**. As cascas que sussurram o próprio nome são almas que não conseguem descer. Na Planície Rubra a explicação é outra: o **Semente-de-Sangue** voltou, cada gota de sangue de soldado que cai na terra levanta outro soldado, e a Mãe Rubra dorme.
- **O Limiar:** o Umbigo da Roda.

## Ordem social, leis e castigos

- **As Quatro Alturas da Árvore.** No **Galho Alto**, os elfos, que bebem a seiva e não envelhecem; no **Meio**, os Mordomos (humanos e meio-elfos que escrevem a lista do Dízimo) e os sacerdotes da Seiva; nas **Raízes**, os servos de coleira de casca e as aldeias do Dízimo; e **Fora da Árvore**, os Podadores, os fugitivos e os ascetas da cinza, que a lei não conta. Cada um nasce numa altura e, dizem os sacerdotes, morre nela.
- **Títulos:** a Imperatriz; os Senhores de Galho; o Mordomo da Colheita; o Sacerdote da Cânula; o Caçador do Dízimo; a Ama do Berçário; o Guardião da Seiva; e, na Planície, o Pagador da Seiva, que paga por dente.
- **Leis:** as de `CULTURAS.aelvarin.leis` valem. Acrescentam-se: a **lei do galho** (é proibido fazer ofício de outra altura; humano que lê os cantos em voz alta perde a língua da isenção); a **lei da fumaça** (fumaça que suba acima das copas é fogo grande, e paga a aldeia inteira); a **lei da cinza** (guardar cinza de morto é crime de fogo).
- **Castigos:** a nuca riscada com espinho, o pendurado pelos pulsos no Bosque dos Enforcados, os anos dobrados da aldeia, a Prisão de Âmbar (`m2_ambar`), onde os elfos selam vivos os que não querem matar, porque "a eternidade é um presente grande demais para se tirar". O único fogo que a lei permite é a **Fogueira de Ensinar**: quando alguém é condenado por fogo, os Mordomos queimam o condenado diante da aldeia, "para a aldeia aprender o que o fogo faz".

## Arquitetura (para desenho)

- **Coração-de-Seiva.** Uma árvore do tamanho de uma montanha (`LOCAIS.coracao_seiva`). Os elfos não constroem: fazem crescer. Os **templos** são torres de madeira viva em forma de broto, que sobem estreitando em camadas como um botão prestes a abrir, cobertas de milhares de figuras esculpidas em alto-relevo (deuses de muitos braços, dançarinas, mastodontes, serpentes), e as figuras se mexem, muito devagar, ao longo dos anos. Na frente de cada torre, um **salão de raízes**: um pavilhão cujas colunas são raízes que descem do teto até o chão, torcidas como cordas.
- **Os poços em degrau.** Fendas quadradas abertas no chão da floresta, descendo dez andares até a água, com escadarias de raiz em zigue-zague nas quatro paredes, galerias e nichos com estátuas; à noite, vaga-lumes em jarras de vidro em cada degrau. São os lugares mais bonitos e mais frios de Aelvarin.
- **As escadarias do rio.** Na Planície, na Ponte Partida e no Moinho Vermelho, largas escadas de pedra que descem até a água, onde antes se queimavam os mortos; hoje as lavadeiras usam os degraus para bater roupa.
- **O Alambique** (`m2_alambique`): cobre verde e madeira viva, do tamanho de um castelo.
- **As aldeias.** Clareiras abertas a machado, casas de madeira escura e telhado de musgo viradas para a árvore da praça, sem chaminé (`culturas.js`).
- **O templo derrubado.** Nas Clareiras do Machado (`ael_clareiras_machado`), um terreno quadrado de pedra lisa, onde nada cresce, com a escada de três degraus que não leva a lugar nenhum. As pedras foram usadas nos alicerces do Alambique.

## Vestes

Os elfos: tecidos que parecem folhas vivas, joias de seiva endurecida e, quem bebeu na última colheita, **uma gota dourada pintada na testa** (`culturas.js`). Os humanos: linho cru, casca batida, lenço no cabelo das mulheres. Os ascetas: só cinza, um pano na cintura, um colar de contas de bolota, o cabelo emaranhado. A Planície: o que se tirou de alguém, e a fita da companhia (`culturas_2.js`).

## Comida

Pão de bolota, sopa de urtiga, cogumelo de tronco, mel de flor de carne, a fruta que não apodrece (`culturas.js`). Os ascetas não comem nada cozido. Nas festas humanas, **doces de mel em bolinhas** para Bhadu, deixados no batente. Os elfos comem quase nada: bebem.

## Festas

| Dia | Festa | Onde |
|---|---|---|
| 15 | Dia das Fitas Novas (`aelvarin_fitas`) | Aelvarin |
| 30 | **O Canto do Cocheiro** (`planicie_cocheiro`, novo) | Planície Rubra |
| 91 | Troca de Temporada (`planicie_temporada`) | Planície Rubra |
| 135 | Banquete do Solstício (`aelvarin_solsticio`) | Aelvarin |
| 150 | O Grande Círculo (`planicie_circulo`) | Planície Rubra |
| 200 | A Colheita de Outono (`aelvarin_colheita`) | Aelvarin |
| 250 | **A Volta do Rei Sem Taça** (`aelvarin_rei`, novo) | aldeias humanas de Aelvarin |
| 268 | Dia da Contagem (`planicie_contagem`) | Planície Rubra |
| 285 | **A Noite das Lamparinas Frias** (só em `REINOS.vida.festas`) | Coração-de-Seiva |

- **O Canto do Cocheiro.** O soldado mais velho de cada lado sobe num carro de guerra parado e recita, de noite, o diálogo do príncipe que não queria lutar contra os primos e do cocheiro que lhe disse que ele devia agir sem morder o fruto da ação. As duas linhas escutam caladas; ninguém ataca até o fim do canto, que dura a noite inteira.
- **A Volta do Rei Sem Taça.** Uma vez por ano, Darvan volta de debaixo da terra para ver se o seu povo está bem. As aldeias fazem tapetes de pétalas na porta de casa, cozinham o melhor que têm e põem um prato a mais. Os elfos fingem não ver; os Mordomos anotam quais casas tinham comida demais.
- **A Noite das Lamparinas Frias.** Os elfos enchem Coração-de-Seiva de jarras de vaga-lumes, em lugar de lamparinas, porque fogo é crime.

## Textos sagrados

- **Os Cantos da Raiz**: os hinos mais velhos, que só os elfos podem cantar e que os humanos sabem de ouvido.
- **O Grande Canto da Guerra das Folhas**: o poema mais longo do mundo, sobre duas famílias primas que se mataram num campo vermelho no fim de uma estação. A Vida diz que é a profecia da guerra com Ferro. Dentro dele está **o Canto do Cocheiro**.
- **As Leis do Galho**: as regras das quatro alturas.
- **Os Contos do Rei Sem Taça**: o texto secreto das aldeias, nunca escrito.

## Heróis lendários

- **O Príncipe Varuth e o Cocheiro**: o príncipe que largou o arco no meio do campo e o cocheiro que lhe mostrou, abrindo a boca, o mundo inteiro lá dentro.
- **Amora, a que Discutiu com o Primeiro que Morreu**: seguiu Dharu até a fronteira e lhe fez perguntas tão boas que ele lhe concedeu três desejos, e ela pediu filhos do marido morto, e Dharu, preso no próprio desejo, devolveu o marido.
- **A Mãe dos Galhos** (lenda de `culturas.js`), a enforcada que floresce e só mata caçadores do Dízimo.
- **O Elfo Velho** (lenda de `culturas.js`), o único que parou de beber.

## Monstros míticos

- Da árvore: `driade`, `guardiao_seiva`, `arvore_desperta`, `srd_arvore_ancia`, `n_enforcada`, `a_tecelao`.
- Da floresta: `srd_dragao_verde_jovem`, `srd_urso_coruja`, `aranha_gigante`, `srd_bruxa_verde`, `srd_lobisomem`, `srd_monte_rastejante`.
- Do Campo do Dever: `srd_vrock` (o abutre que dança sobre os mortos), `srd_espada_voadora`, `srd_esqueleto_cavalo`, `srd_abutre_gigante`, `srd_hiena_gigante`, `n_pelotao`, `a_alferes`, e `srd_dretch`, que brota onde muita gente morreu odiando: a cria do Semente-de-Sangue.
- **Faltam:** os **Anelados** (gente-serpente das raízes, de tronco humano e corpo de serpente, guardiões de joias e de ovos); o **Semente-de-Sangue** (chefe da Planície: cada golpe que o fere solta uma cria); o **Gavião-Rei** (pássaro enorme, inimigo das serpentes, que os ascetas chamam para limpar um ninho de Anelados).

## Heresias

- **Os Podadores**: "árvore é madeira, madeira queima".
- **O culto do Dançarino**: o fogo como sacramento; os **Ascetas da Cinza**.
- **A fé do Rei Sem Taça**: que a taça foi roubada dos humanos, e não pelos humanos.
- **A Fila Vazia**: não fazer a fila no dia da colheita, todos juntos, sem violência. Os Mordomos dobram a cota.
- **Os Doadores**: dar mais anos do que se deve, por fé (`m2_anos_doados`). Não é heresia: é a ortodoxia levada até onde dói, e os elfos a elogiam.
- **O Fogo Branco**: a pregação da Alva, que os elfos confundem com o culto de Kaelor; para eles é a pior heresia de todas.
- **A Morte Una**: para a Vida, "a heresia de quem quer que a Roda pare de vez".

## Como a Vida vê os outros

- **A Abadia da Morte Una:** os elfos acham a ideia de uma morte inteira de mau gosto; os humanos de Aelvarin acham que a Abadia é o único lugar do mundo onde se morre sem pagar.
- **Ferro:** "os que queimam árvores". A guerra, o Tratado dos Dentes, a Trégua do Mosteiro, o Bosque Partido (`m2_bosque_partido`), meio queimado por Ferro em todas as gerações.
- **A Memória:** "o outro ladrão"; respeito e vigilância.
- **O Véu:** os elfos admiram Morwenna em segredo: "a única que entendeu que uma mãe não solta".
- **Jade:** "os que subiram e não voltaram"; os elfos dizem que o imperador de Jade foi o único que não teve coragem.

---
# 7. O Império do Véu (inspiração grega)

## Ficha

- **Nome:** o Império do Véu; nas ilhas, **a Conta do Mar**.
- **Títulos da soberana:** Morwenna, a Imperatriz Afogada, a Cobradora, Senhora do Coral Negro, a Mãe que Espera.
- **Região:** as Marés Cinzentas, as ilhas.
- **Cores e emblema:** cinza de mar de inverno, preto de luto, branco de espuma, e o coral negro. Emblema: uma pedra furada com uma corda passando pelo furo.
- **Moeda:** lua, escama e anzol (`CULTURAS.mares_cinzentas.moeda`); a escama de prata é também a moeda dos mortos.

## História em eras

1. **O Tempo das Montanhas** *(mito)*. As ilhas eram montanhas, e o mar era longe (lenda de `culturas_3.js`). Na mais alta delas, o **Monte Cimeiro**, moravam os deuses, e os homens subiam em procissão para lhes levar o primeiro azeite.
2. **A Maré que Subiu** *(há cerca de mil anos)*. Numa noite o mar subiu até cobrir as montanhas, e só ficaram as pontas, que são as ilhas. Os deuses ficaram do outro lado do véu. Uma rainha sobreviveu de pé no alto do Monte Cimeiro, com a água até o pescoço, e nunca mais desceu. É o Corte visto das Marés.
3. **A Era do Tributo** *(mil anos até hoje)*. A cada lua nova, uma criança de cada ilha. O Palácio Afogado foi erguido em coral negro sobre o cume submerso do Monte Cimeiro.
4. **O Farol Apagado** *(há trezentos anos)*. No ano do pacto de Qal-Vitra, a Imperatriz mandou apagar o farol da Ilha do Farol e proibiu que acendesse (tabu de `culturas_3.js`). Mais tarde, com a Ordem do Último Sino, os sinos das ilhas perderam os badalos.

**[Bastidor]** A rainha que ficou de pé no Monte é Morwenna, que cortou a Morte para não perder o filho (canônico, `imperios_4.js`). A "Maré que Subiu" é a lembrança das ilhas do fim do mundo que havia antes. O Palácio Afogado fica sobre o cume do monte dos deuses: o trono de coral está, literalmente, sobre a casa deles.

## Mito de criação: a Teogonia do Fundo

> No começo era o Fundo, e do Fundo subiu a Espuma, e a Espuma se deitou sobre o Fundo e teve filhos, e o mais velho de todos foi o **Velho do Abismo**, dourado e de muitas cabeças. O Velho teve filhos também, e com medo de que algum crescesse mais que ele, guardava cada um dentro de si assim que nascia. A mãe deles, cansada de parir para dentro do Velho, enrolou uma pedra num pano de vela e deu ao Velho no lugar do mais novo, e o Velho engoliu a pedra. O mais novo cresceu escondido numa gruta do mar, ouvindo as cantoras, e quando cresceu deu ao pai um vinho de algas que o fez vomitar a pedra e os irmãos, inteiros. Houve uma guerra de dez anos entre os filhos e o Velho, e os filhos venceram com os raios que os ferreiros de um olho só fizeram para eles. As Três Redeiras teceram uma rede de bronze, e os filhos amarraram o Velho com ela e o jogaram no Abismo, debaixo do mar, onde ele ainda está. Quando a terra treme, é o Velho mexendo dentro da rede. Os filhos subiram ao Monte Cimeiro e tiraram a sorte: um ficou com o céu, um com o mar, um com os mortos.

**[Bastidor]** O Velho do Abismo é a cara que Seraphim mostra às Marés. A pedra que a mãe deu no lugar do filho é o espelho torto do Tributo: as ilhas dão o filho **com** a pedra. Ninguém nas ilhas faz essa ligação em voz alta; se alguém fizer, é uma cena forte.

## Panteão: os do Outro Lado

Nas ilhas "ninguém reza para a Imperatriz: paga-se" (`culturas_3.js`). Os deuses antigos ficaram do outro lado do véu quando o mar subiu, e os ilhéus falam deles no passado, como de parentes que emigraram. Os templos estão no fundo, nas encostas afogadas, e os mergulhadores de pérola conhecem as colunas.

| Deus | Domínio | Símbolo |
|---|---|---|
| **Aitheron**, o Rei das Tempestades | céu, raio, reis, juras, o hóspede | o raio e a águia branca |
| **Enosor**, o Sacudidor de Ilhas | o mar, os terremotos, os cavalos, os barcos | o arpão de três dentes |
| **Nyktor**, o Senhor Invisível | os mortos, as riquezas de baixo, as pérolas | o elmo que não se vê e o cão de três cabeças |
| **Rhoa**, a da Romã | a primavera, a semente, a descida e a volta | a romã aberta e a tocha |
| **Ankar**, o Barqueiro | a travessia dos mortos | o barco preto e a escama debaixo da língua |
| **As Três Redeiras**: Desma, Metra e Temna | o destino: a que dá o nó, a que mede, a que corta | a rede, a braça e a tesoura |
| **Lykaros**, o Arqueiro da Luz | a profecia, a música, a peste e a cura | o arco, a lira e a concha do oráculo |
| **Sophra**, a de Olhos Cinzentos | a sabedoria, a estratégia, o tear das velas | a coruja de sal e a lança |
| **Anadia**, a Nascida da Espuma | o amor, a beleza, o desejo do retorno | a concha aberta e a pomba do mar |
| **Hodeu**, o dos Caminhos de Água | mensageiro, viajantes, ladrões, guia das almas | o bastão com duas serpentes e as sandálias de asas |
| **(a Quarta)** | — | ver "Deuses apagados" |

**Aitheron, o Rei das Tempestades.** Um homem enorme de barba de nuvem e cabelo de chuva, sentado num trono de nuvem preta, com o raio na mão direita e uma águia branca no punho esquerdo. *Mito:* o mais novo, o da pedra; derrotou o pai e tirou na sorte o céu. É o deus do **hóspede**: quem bate à porta pode ser ele disfarçado, e é por isso que nas ilhas o estranho come primeiro. *Culto:* as juras grandes ainda se fazem "por Aitheron e pelo sal"; os sacerdotes dele, poucos, que vivem na Torre de Coral, pintam um olho aberto em cada pálpebra.

**Enosor, o Sacudidor de Ilhas.** Velho musculoso de barba verde de alga, de pé numa concha puxada por cavalos com rabo de peixe, com um arpão de três dentes. *Mito:* tirou o mar na sorte e nunca se conformou, porque queria o céu; quando bate o arpão no chão do mar, as ilhas tremem. *Culto:* os pescadores lhe jogam o primeiro peixe torto da rede e nunca assobiam no barco, para ele não achar que é chamado.

**Nyktor, o Senhor Invisível.** Um rei pálido de manto preto que ninguém vê, porque usa o elmo que esconde; ao lado dele, um cão de três cabeças deitado. *Mito:* tirou os mortos na sorte e foi o único que não reclamou. As pérolas são riqueza dele, e é por isso que quem pesca pérola "come carne e dorme mal" (`culturas_3.js`). *Culto:* ninguém diz o nome dele de dia; chamam-no "o Rico" e "o de Baixo".

**Rhoa, a da Romã.** Uma moça de cabelo escuro com uma romã aberta numa mão e uma tocha na outra. *Mito:* desceu por vontade própria ao reino de Nyktor para levar luz aos afogados, comeu lá sete sementes de romã e por isso tem de passar metade do ano embaixo; quando ela desce, é outono; quando volta, primavera. A mãe dela a procura com tochas todo outono. *Culto:* os **Mistérios da Romã**, a iniciação mais antiga das ilhas, que acontecem em grutas do mar (ver "O Mundo de Baixo"); quem passa por eles "não tem medo do fundo".

**Ankar, o Barqueiro.** Um velho magro de barba suja, num barco preto, de remo comprido, que cobra uma escama de prata posta debaixo da língua do morto. *Mito:* leva os mortos para a Outra Margem; quem não tem escama espera cem anos na praia. *Culto:* nas ilhas se diz que, desde que o Tributo começou, ele não vem mais buscar as crianças, e por isso elas ficam no mar.

**As Três Redeiras.** Três velhas sentadas numa gruta do fundo do mar consertando uma rede que não acaba: **Desma** dá o nó de cada vida, **Metra** mede o comprimento com a braça, **Temna** corta. *Mito:* nem Aitheron manda nelas. Alguém, um dia, roubou a tesoura de Temna, e desde então os fios não se cortam direito: se esgarçam. *Culto:* as viúvas consertam as redes cantando a canção delas, e a ilha inteira respeita o nó que uma viúva dá.

**Lykaros, o Arqueiro da Luz.** Um moço de cabelo de ouro, de arco de prata e lira, com uma concha grande pendurada no ombro. *Mito:* matou com flechas a serpente que guardava a gruta da profecia e ficou com a gruta; as flechas dele trazem a peste e a cura. *Culto:* o **oráculo da concha**, na Torre de Coral (`m2_torre_coral`): uma sibila senta sobre uma fenda de onde sobe névoa do mar, encosta uma concha ao ouvido e responde, em versos que servem para os dois lados.

**Sophra, a de Olhos Cinzentos.** Uma mulher alta de capacete puxado para trás, olhos cinzentos como o mar, com uma lança e uma coruja branca de sal no ombro. *Mito:* nasceu inteira e armada da cabeça do pai, depois de uma dor de cabeça que durou um inverno; ensinou aos ilhéus o tear das velas e a esperar a maré certa. *Culto:* padroeira das tecelãs de vela e dos patrões espertos; "paciência de rede" (`culturas_3.js`) é virtude dela.

**Anadia, a Nascida da Espuma.** Uma mulher de cabelo de espuma que a cobre como um manto, de pé numa concha aberta, com uma pomba do mar no ombro. *Mito:* nasceu da espuma do mar, e o desejo de voltar para casa, que todo marinheiro sente, é dela. *Culto:* as ilhas não se casam mais em nome dela, porque "nas ilhas, nascimento se recebe com pêsames" (`culturas_3.js`); os moços a invocam só em segredo, e as cantoras da Ilha dos Cantos vendem canções dela nos portos.

**Hodeu, o dos Caminhos de Água.** Um moço magro de chapéu de aba larga e sandálias com asas, com um bastão em que se enrolam duas serpentes. *Mito:* roubou os peixes de Enosor no dia em que nasceu e se safou contando uma mentira tão bonita que o tio riu. Guia as almas até o barco de Ankar. *Culto:* padroeiro dos contrabandistas e dos barqueiros de noite sem lua; quem navega o Barco das Famílias deixa uma escama para ele no cais.

### Outros deuses e criaturas do panteão

**Eurion**, o deus do vinho e das máscaras, duas vezes nascido, cuja festa virou a de Sair do Pote; os **ferreiros de um olho só**, que forjaram os raios; e as **Cantoras**, que eram moças que acompanhavam Rhoa e viraram pássaros de cabeça de mulher quando não conseguiram salvá-la (as `harpia` das Marés cantam com a voz de quem afogaram).

## Cosmologia

O mundo tem três mares. **O Mar de Cima** é o céu: a chuva é a espuma dele, e do lado de lá, no **Outro Lado do Véu de Cima**, moram os deuses desde que o Monte afundou. **O Mar do Meio** é o de verdade, com as ilhas. **O Mar de Baixo** fica atrás do **Véu de Baixo**, a pele entre os vivos e os mortos: lá corre **o Esquecedouro**, o rio de que os mortos bebem para esquecer, e ao lado dele, escondida, **a Fonte da Lembrança**, que só os iniciados sabem achar. No meio do Mar de Baixo fica a Outra Margem, onde Ankar desembarca. Debaixo de tudo, na rede de bronze, o Velho do Abismo. O **Labirinto de Coral** do Recife dos Afogados (`recife_afogados`) é, dizem, a entrada mais curta para o Mar de Baixo, e nele ainda anda o esqueleto do filho-touro de um rei antigo (`srd_esqueleto_minotauro`).

## A morte e o além

- **Rito:** os mortos de terra vão para a encosta mais alta, de costas para a água, com uma pedra furada amarrada sobre o peito "para o mar achar que já cobrou"; os afogados são queimados na praia, na maré vazante; as crianças do Tributo não têm cova, só uma touca numa caixa (`culturas_3.js`). Acrescenta-se: **a escama de prata debaixo da língua** do morto, para Ankar, com a ponta virada para o sul.
- **A alma:** desce pelo Véu de Baixo, paga a escama, atravessa no barco preto, bebe do Esquecedouro e chega à Outra Margem, onde Nyktor reina. Os iniciados da Romã não bebem do Esquecedouro: procuram a Fonte da Lembrança e chegam à outra margem sabendo quem são.
- **Por que os mortos não ficam enterrados [Jogador]:** o Véu tem furos, e a Imperatriz costura com luto (canônico); as velhas dizem também que o Barqueiro parou de vir, e que, desde que roubaram a tesoura de Temna, os fios não se cortam, se esgarçam, e os mortos esgarçados voltam pela borda do pano.
- **O Limiar:** a Outra Margem.

## Ordem social, leis e castigos

- **Ordem:** a Imperatriz no Palácio Afogado; os sacerdotes do Véu na Torre de Coral; os Vigias do Véu e os Coletores das Marés, de coral na pele; os **patrões** de cada ilha, que tiram a sorte; as viúvas, acima de todos os outros na rua; os pescadores, mergulhadores, canteiros e algueiros; os contrabandistas, que todos condenam e de quem todos compram.
- **Títulos:** a Sibila da Concha; o Patrão de Ilha; o Coletor das Marés; o Vigia do Véu; o Mestre Canteiro das Pedras Furadas; a Decana das Viúvas (a viúva mais velha de cada ilha, que dá o primeiro nó da rede no ano).
- **Leis:** as de `CULTURAS.mares_cinzentas.leis` valem. Acrescentam-se: a **lei do hóspede** (o estranho que bate à porta come primeiro e não pode ser expulso antes da terceira noite, porque pode ser Aitheron; quem expulsa paga ao mar); a **lei da escama** (enterrar sem escama é roubar do Barqueiro); a **lei do silêncio** (a ilha que cala alguém, `culturas_3.js`, é o ostracismo das Marés).
- **Castigos:** à moda do mar, o bote sem remos; a gaiola sobre a água funda; a ilha que cala; os navios-prisão dos Cascos (`m2_cascos`); e o **juízo da Sibila**, pelo qual o oráculo declara alguém "devedor do mar".

## Arquitetura (para desenho)

- **As vilas.** Casas baixas de pedra escura e lousa amarrada contra o vento, de costas para o mar; torres de sino mudas; a fila de pedras furadas na praia e a Casa do Tributo (`culturas_3.js`).
- **Os templos afogados.** Nas encostas debaixo da água, colunas de mármore cinzento de fuste com sulcos verticais, capitel simples em almofada, e frontões triangulares em que se vê, comida de coral, a guerra dos filhos contra o Velho. O coral cresce em volta das colunas como hera, e os peixes entram pelas portas.
- **O Palácio Afogado.** Coral negro sobre o cume do Monte Cimeiro, meio submerso, salões onde a maré entra (`LOCAIS.palacio_afogado`); o Trono da Maré, numa sala redonda sem paredes onde a água fica de pé (`imperios_4.js`).
- **A Torre de Coral.** Uma torre que cresceu, de coral branco; lá dentro, a fenda do oráculo, a trempe de bronze de quatro pés sobre ela (uma das pernas foi serrada), as conchas encostadas nas paredes.
- **O Teatro das Marés.** Na Ilha dos Cantos, um teatro em semicírculo cavado na falésia, com degraus de pedra descendo até um palco que a maré cobre e descobre; os atores de máscara representam quando a maré baixa, e a maré, quando sobe, faz o coro.
- **As galerias de redes.** Longos alpendres de colunas de madeira de naufrágio, abertos de um lado, onde as redes secam e os velhos sentam para discutir; cada ilha tem a sua, e é onde se decide tudo.
- **Os faróis.** O da Ilha do Farol, apagado; o Farol de Ossos, de costelas de baleia e luz verde (`m2_farol_ossos`).

## Vestes

Lã grossa encerada, pano de vela remendado, botas de foca, em cinza, preto e azul desbotado (`culturas_3.js`). Nas festas e nos mistérios, a **túnica de vela**: um retângulo de pano preso nos ombros com dois alfinetes de osso, cingido na cintura. As viúvas, de xale preto molhado. Os atores, de máscaras de casca de tartaruga. Os Vigias e Coletores, de coral na pele. Os iniciados da Romã levam, por baixo da roupa, uma folhinha de ouro dobrada com as palavras para os mortos (as Folhas de Ouro).

## Comida

Bacalhau seco, caldo de cabeça de peixe, pão de alga, mexilhão na brasa, ovo de gaivota (`culturas_3.js`). Nos mistérios, **o caldo da romã**, uma papa rala de cevada com menta e sementes de romã, que os iniciados bebem antes de descer. No banquete dos mortos, um prato de feijão cozido posto na soleira.

## Festas

| Dia | Festa | Onde |
|---|---|---|
| 60 | Festa dos Remos Enterrados (`mares_remos`) | todas as ilhas |
| 160 | Sair do Pote (`mares_pote`), a antiga festa de Eurion | todas as ilhas |
| 240 | **A Noite do Barqueiro** (`mares_barqueiro`, novo) | todas as ilhas |
| 270 | **A Descida de Rhoa** (só em `REINOS.veu.festas`): os Mistérios da Romã | grutas do mar |
| 330 | Noite das Toucas (`mares_toucas`) | todas as ilhas, sobretudo a dos Sinos |

- **A Noite do Barqueiro.** Uma noite do outono em que, dizem, os mortos de terra têm licença de visitar as casas. Põe-se uma escama de prata na soleira, para o Barqueiro, e um prato de feijão cozido, para os mortos; as portas são untadas com breu, para os que não são da família não entrarem. De manhã, varre-se a casa da porta para fora dizendo "fora, mortos, a noite acabou".

## Textos sagrados

- **A Teogonia do Fundo**: o canto da criação e da guerra contra o Velho.
- **O Cantar da Volta**: o poema do marinheiro Lisandro, que levou dez anos para voltar para casa entre monstros e deuses, e quando voltou só o cão o reconheceu.
- **Os Oráculos da Concha**: as respostas da Sibila, copiadas em tábuas de cera; todas servem para os dois lados.
- **As Folhas de Ouro**: instruções para os mortos dos Mistérios: "Passa ao largo da água mansa à esquerda, onde todos bebem. Diz ao guarda da outra fonte: sou filho do sal e do mar de cima; tenho sede; deixa-me beber da Lembrança."
- **Os Hinos às Redeiras**, cantados no conserto das redes.

## Heróis lendários

- **Lisandro das Mil Ilhas**, o que voltou para casa.
- **Mirandel, o Cantor que Desceu**, que desceu ao Mar de Baixo cantando para trazer de volta a mulher afogada; Nyktor deixou, desde que ele não olhasse para trás antes da praia; ele olhou.
- **Estela que Ninguém Ouvia**, a sibila que dizia a verdade e não era acreditada, e que avisou a ilha da Maré que Subiu.
- **A Mãe que Deu a Pedra**, a mãe dos deuses, que enganou o Velho; as mães das ilhas ainda põem um seixo na mão de cada bebê quando nasce.

## Monstros míticos

- As **Cantoras**: `harpia`. As do mar: `srd_bruxa_mar`, `srd_merrow`, `afogado`, `afogado_real`, `s_vigia_coral`, `l_coletor_mares`.
- A **cobra de muitas cabeças dos recifes**: `srd_hidra`. O **filho-touro do labirinto**: `srd_esqueleto_minotauro`. A **fera de três corpos**: `srd_quimera`. O **guardião do fundo**: `srd_chuul`. O **que lembra de antes**: `srd_aboleth`. O **Velho do Recife**: `s_velho_recife`. Os tubarões de Enosor: `srd_tubarao_cacador`.
- **Faltam:** a **Boca e o Redemoinho** (um par de monstros num estreito: de um lado seis cabeças num rochedo, do outro um redemoinho que engole navios três vezes por dia; o barco tem de escolher a quem perder); o **Cão de Três Cabeças** de Nyktor (guarda a entrada do Mar de Baixo nos Cascos); os **Ferreiros de Um Olho** (gigantes de forja, presos debaixo do vulcão de uma ilha).

## Heresias

- **A Ordem do Último Sino**, nas Marés: quem toca sino chama o Último.
- **Os do Farol**: acender o farol é a pior heresia das ilhas, porque na noite em que acendeu "todos os afogados subiram até a luz" (`culturas_3.js`). Os da Alva, nas ilhas, dizem que é isso mesmo que vai acontecer um dia, e que vai ser bom.
- **Os Órficos do Canto**: que a alma é uma faísca presa na carne por um crime antigo dos deuses e que a vida certa é não comer carne nem beber do Esquecedouro.
- **O Barco das Famílias**: tirar crianças das ilhas é roubar da conta do mar.
- **A Morte Una**: para as Marés, "a heresia de fechar a conta do mar de uma vez", que levaria todos os mortos de todas as luas.

## Como o Véu vê os outros

- **A Abadia da Morte Una:** as velhas das ilhas a respeitam e não dizem. Nas Marés, as irmãs são chamadas de "as que fecham a conta".
- **Ferro:** os navios de condenados de Porto Grilhão (`m2_porto_grilhao`) são comprados pela Imperatriz para o fundo, e Ferro chama isso de comércio.
- **A Memória:** os gnomos compram as pérolas de fôlego; o sal de Tamar salga os afogados das ilhas (`m2_salgadores`).
- **A Vida:** o Véu vende à Vida os ossos de baleia das pontes; a Imperatriz manda seiva aos afogados reais, para não apodrecerem.
- **Jade:** a frota congelada da Baía dos Navios Presos (`m2_baia_navios`) é, para as ilhas, uma frota de Jade que vinha invadir; para os mandarins, uma embaixada que nunca chegou.

---
# 8. O Reino do Céu de Jade (inspiração chinesa)

## Ficha

- **Nome:** o Reino do Céu de Jade; nos registros, **a Corte de Cima**; os fogueiros dizem só "os de Cima".
- **Soberano:** nenhum. **Shou-Lan, o Imperador que Subiu**, deixou o trono há mil anos com um único edito: "Ninguém senta até eu voltar." Governa em nome dele **o Grande Secretariado**, uma burocracia de mandarins vivos e mortos, com os mosteiros da neve e os ancestrais.
- **Não é um quinto Pilar.** São quatro, e Jade não tem nenhum.
- **Região:** o Ermo Branco, acima da linha da neve: os mosteiros, as câmaras de gelo, o Mirante e, além dele, nas montanhas do norte, o **Paço do Trono Vazio**.
- **Cores e emblema:** verde de jade, branco de luto (no Céu de Jade o branco é a cor dos mortos, e por isso o Ermo inteiro está de luto), vermelho de selo. Emblema: um trono vazio visto de frente, com um dragão de ouro enrolado no encosto.
- **Moeda:** nos registros, a "sapeca de jade" de furo quadrado; na prática, a de `CULTURAS.ermo_branco.moeda` (brasa, geada, lasca) e o papel de prata queimado para os mortos.

## Como o reino cabe no Ermo

O Ermo Branco que o jogo já descreve (Último Fogo, a Lei da Lenha, a Brasa-Mãe, os nomes de `CULTURAS.ermo_branco`) continua igual. O Céu de Jade é **um reino de cima**: os seus vivos são poucos (monges, mandarins, carregadores) e os seus súditos, na maioria, estão mortos. Os fogueiros são **"os de Baixo"**: descendentes da gente de fronteira que o Céu de Jade registrou como tributária há novecentos invernos. Ainda constam nos livros de Jade, sem saber; os mandarins os chamam de "a gente do fogo" e anotam, toda lua, as "lembranças quentes" que cada família entrega à Brasa-Mãe, e que eles acreditam ser o relatório da Senhora da Lareira ao céu.

| Lugar que já existe | O que é para Jade |
|---|---|
| Mosteiro do Sono Frio (`m2_sono_frio`) | o mosteiro dos que buscam a imortalidade do gelo |
| Câmara dos que Esperam (`m2_camara_espera`) | a sala de audiência dos mortos que aguardam o tribunal |
| Mirante da Aurora (`m2_mirante_aurora`) | o Terraço da Subida, de onde o Imperador partiu; os corpos sentados em anel são a corte que ficou esperando |
| Ponte de Gelo (`m2_ponte_gelo`) | o fio que a Tecelã jogou ao Pastor |
| Aldeia da Mesa Posta (`m2_mesa_posta`) | uma aldeia que congelou servindo o banquete dos espíritos famintos |
| Baía dos Navios Presos (`m2_baia_navios`) | a frota da embaixada de Jade que nunca chegou |
| Lago Congelado (`lago_hrimvald`) | o lago onde dorme um dos Reis-Dragão |
| Último Fogo (`ultimo_fogo`) | o fogão da Senhora da Lareira caída |
| **Novo (proposta para o mapa):** Paço do Trono Vazio, ao norte do Mirante, e a Escadaria dos Dez Mil Degraus | a capital e o caminho do Imperador |

## História em eras

1. **A Separação** *(mito)*. O céu e a terra estavam colados num ovo, e um gigante acordou dentro e empurrou os dois para longe por dezoito mil anos, crescendo um tanto a cada dia; quando morreu, o sopro virou vento, a voz virou trovão, os olhos viraram sol e lua, e os bichinhos do corpo dele viraram os homens. Num registro mais velho, outro, é uma mulher quem faz os homens com barro amarelo; essa versão está na prateleira dos papéis queimados.
2. **A Coluna Quebrada** *(mito)*. O Rebelde das Águas Negras bateu a cabeça na montanha que segurava o céu, e o céu inclinou. **A Remendadora** consertou o céu com pedras de cinco cores e o apoiou nas patas de uma tartaruga gigante, nos quatro cantos do mundo. O nome dela não se diz.
3. **O Céu Inclinado** *(há cerca de mil anos)*. Numa noite, o céu inclinou de novo, os mortos pararam de chegar aos tribunais e os registros celestes deixaram de bater com os da terra. É o Corte visto de Jade.
4. **A Subida** *(o mesmo ano)*. O Imperador Shou-Lan reuniu a corte no Terraço, disse que ia "pedir socorro acima do nono céu", deixou o edito e subiu a Escadaria dos Dez Mil Degraus. Não voltou. A corte ficou sentada no Terraço, esperando.
5. **O Século da Neve** *(há uns novecentos invernos)*. O inverno desceu e não subiu mais; a gente do fogo acendeu a Brasa-Mãe em Último Fogo; os mandarins e os mortos subiram para os mosteiros e as câmaras.
6. **A Longa Regência** *(novecentos anos até hoje)*. No céu governa o **Regente de Ouro**; na terra, o Grande Secretariado, em nome de um trono vazio. Ferro usa as planícies de baixo como degredo e ergueu a Torre de Vigia do Norte, e os mandarins anotam isso como ocupação. Jade é o único reino que não assinou o pacto de Qal-Vitra.

**[Bastidor]** Shou-Lan foi o quinto governante a quem Seraphim ofereceu o pacto, e o único que recusou. Sem Pilar, o céu de Jade teria caído; Seraphim o pegou com a cabeça do meio e o usa desde então como coroa. O Regente de Ouro, Huan-Ji, é filho dele. O trono vazio é a única coisa de Vaelmor que Seraphim não conseguiu: está enrolado nele, esperando que alguém sente, porque quem sentar será o quinto pacto. O edito de Shou-Lan é a resistência mais longa do mundo, e ninguém em Jade sabe que é resistência.

## Mito de criação (a versão dos mandarins)

> Primeiro havia o ovo, e dentro dele o gigante dormindo. Quando acordou, quebrou a casca, e a clara subiu e virou céu, e a gema desceu e virou terra; e ele ficou de pé no meio, empurrando, até o céu ficar alto o bastante para os deuses morarem. O céu é redondo e a terra é quadrada; o céu tem nove terraços de jade, e no mais alto fica o trono do Imperador do Céu, e debaixo dele as noventa e nove repartições onde se registra cada coisa que acontece embaixo. Mas o trono de cima também está vazio desde a Subida, e quem governa o céu é o Regente de Ouro, em nome de quem subiu.

## Panteão: a Corte Celeste

O Céu de Jade é uma repartição. Cada deus é um funcionário, tem um posto, um selo, um prazo e um superior, e pode ser **promovido, rebaixado ou demitido** por edito; os mortos ilustres viram deuses de cargo, e um deus que não atende as preces pode ser processado pelos mandarins da terra, com petição em três cópias queimadas no altar.

| Deus | Domínio | Símbolo |
|---|---|---|
| **Shou-Lan**, o Imperador que Subiu | (não é deus: é o ancestral de todos; o trono e o edito) | o trono vazio |
| **Huan-Ji**, o Regente de Ouro | regente do céu; ordem, registro, selos, chuva e seca | o selo vermelho e as escamas de ouro |
| **Mei-Ruo**, a Mãe do Poente | o pomar da imortalidade, as mulheres, a peste e a cura | as ameixas de jade e os dentes de tigre |
| **Os Dez Juízes** | os tribunais dos mortos, um para cada jeito de morrer | as dez tabuletas e a Ponte do Esquecimento |
| **Os Quatro Reis-Dragão** | a chuva, os rios, os mares dos quatro cantos | a pérola na garra |
| **Lu-Huo**, a Senhora da Lareira | o fogão de cada casa; o relatório anual ao céu | o fogão e a boca untada de mel |
| **Teng-Ku**, o Ministro do Trovão | os crimes escondidos, o castigo de cima | o tambor e o cinzel |
| **A Tecelã e o Pastor** | o amor separado, a tecelagem, o encontro de uma noite por ano | a ponte de pássaros |
| **Os Sete Imortais da Neve** | a imortalidade buscada, a alquimia, a respiração | a cabaça, o leque, a flauta e o forno |
| **Os Velhos da Terra** | o chão de cada aldeia, a colheita pequena, os mortos do lugar | o bastão e a barba branca |
| **(a Remendadora)** | — | ver "Deuses apagados" |

**Shou-Lan, o Imperador que Subiu.** Não tem estátua: tem o trono. Nos registros é "o Ancestral", e todas as tabuletas de família do reino têm, no alto, um espaço em branco para ele. *Mito:* subiu a escada para pedir socorro acima do nono céu. *Culto:* toda manhã, um mandarim de primeira classe lê em voz alta, diante do trono vazio, o relatório do dia, e espera um minuto pela resposta.

**Huan-Ji, o Regente de Ouro.** Um senhor alto de túnica amarela, de rosto sereno e olhos estreitos, com escamas de ouro nas costas das mãos e na nuca, que segura o selo vermelho do céu. *Mito:* "foi nomeado regente pelo Imperador na véspera da Subida" (ninguém achou o edito da nomeação). Governa os nove terraços com justiça perfeita e nunca sorri. *Culto:* todas as petições ao céu vão endereçadas a ele; os seus sacerdotes pintam um olho aberto em cada pálpebra; os dragões de ouro dos telhados de Jade são dele.

**Mei-Ruo, a Mãe do Poente.** Na versão dos mandarins, uma rainha de túnica de penas, coroada, que mora num palácio de jade no pico mais a oeste, onde cultiva **as ameixas de jade**, que amadurecem uma vez a cada três mil anos e dão a vida sem fim. Na versão mais velha, que os monges guardam, uma mulher de dentes de tigre e cauda de leopardo, que manda as pestes e as tira. *Culto:* os alquimistas e os monges do Sono Frio rezam a ela; as mulheres velhas, quando fazem anos, comem ameixa seca em nome dela.

**Os Dez Juízes.** Dez reis de toga preta e chapéu de abas de pedra, cada um numa corte debaixo da terra, cada corte para um jeito de morrer. O primeiro recebe e confere o nome; do segundo ao nono, julgam (uns dizem: um julga os mortos de frio, outro os de guerra, outro os de fome, outro os afogados...); **o décimo** fica na beira da **Ponte do Esquecimento**, onde uma velha, **a Velha da Sopa**, dá a cada alma uma tigela de caldo que faz esquecer, antes da Roda de nascer de novo. *Culto:* os mortos recebem papel de prata queimado para pagar as taxas das dez cortes; os mandarins mantêm na terra um **Tribunal dos Dez**, de dez juízes vivos que usam as máscaras dos dez, para julgar crimes contra os mortos.

**Os Quatro Reis-Dragão.** Quatro dragões de quatro garras, um de cada cor, que moram nos palácios do fundo dos quatro mares e mandam a chuva quando o Regente autoriza. *Mito:* o do norte desobedeceu uma vez e choveu sem ordem, para salvar uma aldeia; foi condenado a dormir debaixo do gelo, e é por isso que no Ermo não chove: neva. *Culto:* as procissões de dragão de pano, de vinte homens, para pedir chuva; no Ermo, para pedir degelo.

**Lu-Huo, a Senhora da Lareira.** Uma mulher gorda e risonha, de avental, que mora no fogão de cada casa e vê tudo o que a família faz o ano inteiro. No fim do ano sobe ao céu para dar o relatório ao Regente, e as famílias untam a boca da imagem dela com mel para que só diga coisas doces. *Mito:* desde o Céu Inclinado, dizem os mandarins, ela não sobe mais: ficou no fogo, ouvindo, e cobrando. *Culto:* uma imagem de papel colada acima do fogão, queimada e trocada todo ano. **[Bastidor]** Os mandarins acreditam que a Brasa-Mãe de Último Fogo, que os antigos chamavam de Aldra (`n_aldra`), é Lu-Huo caída; o compêndio deixa isso como crença, sem confirmar.

**Teng-Ku, o Ministro do Trovão.** Um homem de cara de pássaro, asas de morcego e garras, com um tambor nas costas e um cinzel na mão. *Mito:* castiga com raio quem cometeu um crime que ninguém viu. *Culto:* quem é atingido por raio tem o crime escrito nas costas, dizem, em letras que só os mandarins leem.

**A Tecelã e o Pastor.** Uma deusa que tecia as nuvens e um pastor da terra, que se casaram contra a vontade do céu e foram separados por um rio de estrelas. Uma vez por ano os pássaros fazem uma ponte com as próprias asas, e os dois se encontram uma noite. *Mito do Ermo:* a Ponte de Gelo (`m2_ponte_gelo`) "no começo era um fio" (`culturas.js`): é o fio que a Tecelã jogou ao Pastor quando os pássaros não vieram, e quem cai na fenda engrossa a ponte para o próximo ano.

**Os Sete Imortais da Neve.** Sete velhos (e uma velha) que alcançaram a vida sem fim pela respiração, pela alquimia e pelo frio, cada um com o seu objeto: a cabaça, o leque, a flauta, o forno, a muleta de ferro, a cesta de flores e a espada de madeira. *Culto:* o Mosteiro do Sono Frio (`m2_sono_frio`) quer imitá-los: os monges dormem no gelo para chegar perto do inverno sem morrer.

**Os Velhos da Terra.** Cada aldeia tem o seu, um velhinho de barba branca e bastão, num altar do tamanho de uma caixa, na entrada. *Mito:* desde que o chão congelou, eles estão surdos. *Culto:* quem passa por um bate o bastão três vezes no chão, para ele ouvir.

## Cosmologia

O céu é redondo e a terra é quadrada. O céu tem **nove terraços de jade**, com as noventa e nove repartições; debaixo da terra ficam **as Dez Cortes**; entre a nona e a décima corre o rio da Ponte do Esquecimento; do lado de lá, a **Roda**, onde as almas renascem. Ao lado da sétima corte há o **Mirante da Volta**, um terraço de onde os mortos podem olhar, uma única vez, a própria casa. O mundo é feito do Frio e do Quente, que se perseguem em círculo, e o Ermo está doente de Frio. Os mortos e os espíritos **andam em linha reta**, e por isso as pontes de Jade têm nove voltas, as portas têm um muro na frente e os caminhos dos mosteiros fazem zigue-zague.

## A morte e o além

- **Rito:** o morto é vestido com a melhor roupa, de branco por cima, e a família põe na boca dele uma conta de jade; queima-se papel de prata, casas de papel, cavalos de papel, para ele levar ao outro lado. Faz-se a **tabuleta do nome**, uma placa de madeira com o nome e o cargo, que vai para o altar dos antepassados e recebe chá e incenso toda manhã. No Ermo, onde não se pode cavar, o morto é posto de pé na Câmara dos que Esperam, com a tabuleta pendurada no pescoço, "esperando o degelo".
- **A alma:** passa pelas dez cortes, paga as taxas, é julgada, sobe ao Mirante da Volta para olhar a casa, toma a sopa da Velha e renasce.
- **Por que os mortos não ficam enterrados [Jogador]:** os tribunais estão parados desde que o Imperador subiu. Sem o selo do trono, nenhuma sentença vale, e os mortos esperam de pé na fila das cortes, ou voltam para casa para esperar perto da família. Os mortos da Câmara não estão "esperando o degelo": estão esperando a audiência.
- **O Limiar:** a Décima Porta.

## Ordem social, leis e castigos

- **Ordem:** o trono vazio; o Grande Secretariado; os mandarins, em nove graus, escolhidos pelos **Exames da Neve**; os abades dos mosteiros; os ancestrais, que continuam nos cargos depois de mortos (um mandarim morto de quinto grau manda num vivo de sexto); os carregadores, que levam as liteiras dos mortos ilustres pelas trilhas; e a gente do fogo, os de Baixo, registrados como tributários.
- **Títulos:** o Grande Secretário (hoje, **Lo-Ren**, uma velha mandarim de primeira classe que nunca saiu do Paço); o Juiz das Dez Máscaras; o Censor do Selo; o Escrivão do Selo; o Abade do Sono Frio; o Mestre dos Exames; o Carregador-Chefe.
- **Os Exames da Neve:** os candidatos passam três dias e três noites trancados em celas de gelo do tamanho de um armário, escrevendo dissertações sobre o dever com tinta que congela; quem escreve com o próprio sangue para a tinta não congelar é desclassificado por falta de método.
- **Leis:** **o Edito** (ninguém senta no trono; tocar o trono é crime contra o céu); **o tabu do nome** (os caracteres do nome do Imperador e da Remendadora não se escrevem inteiros; escreve-se sem o último traço); **a lei do registro** (todo morto deve ser registrado no prazo de sete dias, e morto sem registro é "espírito sem dono" e pode ser recolhido pelo Secretariado); **a lei da piedade** (filho que não serve os pais vivos e mortos é o pior criminoso).
- **Castigos:** a canga de madeira no pescoço, com o crime escrito; a tatuagem do crime na testa; o degredo para o gelo de baixo; e a pena maior, **esperar**: o condenado é posto de pé na Câmara, vivo, entre os mortos, até a audiência dele.

## Arquitetura (para desenho)

- **O Paço do Trono Vazio.** Na montanha ao norte do Mirante, terraços de pedra branca sobem a encosta em degraus, ligados por escadarias de três pistas: a do meio, de mármore entalhado com dragões, só o Imperador podia pisar, e ninguém pisa há mil anos. Em cada terraço, salões sobre plataformas de três degraus, de **telhados de beiral curvo para cima** cobertos de telhas vidradas de verde-jade, com uma **fila de bichinhos de cerâmica** na ponta de cada cumeeira, puxada por um homem montado numa galinha; colunas de laca vermelha escurecida pelo gelo; mísulas pintadas em azul, verde e ouro sob os beirais. O Salão da Suprema Espera fica no último terraço; dentro, sobre um estrado de nove degraus, **o trono**, de laca vermelha e ouro, com um dragão de ouro de três cabeças enrolado no encosto.
- **Portas e pátios.** Toda porta tem na frente um **muro de espírito**, uma parede solta que obriga a entrar desviando, porque os mortos só andam em linha reta. Portas redondas como lua cheia entre pátios. Pontes de nove voltas sobre lagos congelados.
- **A Escadaria dos Dez Mil Degraus.** Sobe do Paço até sumir nas nuvens; a cada cem degraus, um portal de madeira vermelha com um nome de virtude escrito na trave.
- **Os mosteiros.** Torres de nove beirais sobrepostos, cada beiral com sinos de vento sem badalo (os fogueiros acham sino coisa de gente da Ordem), cavadas no gelo e na rocha.
- **A Câmara dos que Esperam.** Um salão de gelo onde os mortos estão de pé em fileiras perfeitas, como um exército, cada um com a sua tabuleta no pescoço, de olhos abertos e geada nos cílios (`m2_camara_espera`).
- **As casas da gente de cima.** Pátios quadrados com quatro casas viradas para dentro, a principal ao norte, o altar dos antepassados no meio, a cozinha a leste, com a imagem de papel de Lu-Huo acima do fogão.

## Vestes

Os mandarins: túnica longa de seda acolchoada sob peles, com um **quadro bordado no peito** que mostra o grau (grou para o primeiro, faisão dourado para o segundo, pavão para o terceiro, garça para o sexto), e chapéu redondo com um botão de pedra no alto (jade, coral, cristal, conforme o grau). Os monges: túnica cinza, cabeça raspada coberta de geada. Os carregadores: casaco curto acolchoado e chapéu de palha cônico com neve em cima. Os mortos: vestidos com a roupa de corte, de branco por cima. O luto é branco, e no Ermo tudo é branco.

## Comida

Papa de painço com gordura de cabra; bolinhos de massa recheados, que se cozinham para os mortos na véspera de qualquer festa; chá de agulha de pinheiro (`culturas.js`); ameixa seca para os aniversários dos velhos; e, nos fornos dos alquimistas, **a pílula das nove voltas**, de cinábrio e ouro, que dá a vida sem fim ou mata, conforme o forno.

## Festas

| Dia | Festa | Onde |
|---|---|---|
| 1 | **O Ano Novo de Jade** (só em `REINOS.jade.festas`): batem-se panelas, porque fogo de artifício não acende no frio | mosteiros e Paço |
| 75 | O Degelo (`ermo_degelo`) | Ermo |
| 105 | **O Dia de Varrer as Tabuletas** (só em `REINOS.jade.festas`): limpa-se a neve das tabuletas dos mortos | Câmara dos que Esperam |
| 187 | **A Ponte dos Pássaros** (só em `REINOS.jade.festas`): a noite da Tecelã e do Pastor | Ponte de Gelo |
| 195 | **A Noite das Lanternas de Papel** (`ermo_lanternas`, novo): o mês dos espíritos famintos | Ermo inteiro |
| 230 | A Volta dos Trenós (`ermo_trenos`) | Último Fogo |
| 315 | A Noite Mais Escura (`ermo_escura`) | Último Fogo |
| 353 | **O Relatório da Lareira** (só em `REINOS.jade.festas`): a boca de Lu-Huo untada de mel | todas as casas de cima |

- **A Noite das Lanternas de Papel.** No meio do sétimo mês, dizem os mandarins, as portas das cortes se abrem e os mortos sem família, os **espíritos famintos**, de pescoço fino como agulha e barriga enorme, saem para comer. Põem-se mesas na neve, do lado de fora, com bolinhos e chá; soltam-se lanternas de papel nos buracos de pesca do lago, para guiar os afogados; e uma lanterna fica sempre apagada, "para quem não tem nome no registro". Os fogueiros não sabem de onde veio o costume, mas também põem uma tigela de caldo na porta nessa noite.

## Textos sagrados

- **O Registro dos Nove Céus**: o organograma do céu, com cada deus, cargo e prazo, atualizado por edito; uma página foi queimada.
- **O Livro dos Seis Traços**: sessenta e quatro figuras de seis traços inteiros ou partidos, que se tiram com varetas de milefólio para saber o que fazer; os mandarins não decidem nada sem ele.
- **Os Ditos do Mestre Ho**: conversas de um mestre com os discípulos sobre o dever, a piedade e o ritual ("O ritual é a ponte entre os vivos e os mortos; quem a deixa apodrecer não pode reclamar dos fantasmas").
- **O Edito do Trono Vazio**: uma única frase, gravada em jade sobre a porta do Salão.
- **O Manual do Forno de Nove Voltas**: o livro dos alquimistas, que ninguém consegue ler até o fim sem envelhecer.

## Heróis lendários

- **Lan-Ge, o Arqueiro dos Sóis**: houve um tempo em que dez sóis nasciam ao mesmo tempo e queimavam a terra; ele derrubou nove com flechas e deixou um, e ninguém sabe dizer se o décimo ficou porque ele errou ou porque teve pena.
- **A Remendadora**, cujo nome não se diz (ver "Deuses apagados").
- **O Carregador que Não Parou**, que levou nas costas a liteira de um mandarim morto pela Escadaria inteira e, quando chegou ao alto, viu que a liteira estava vazia, e desceu de novo para buscar.
- **A corte do Terraço**, que continua sentada esperando, e que os monges chamam de "os fiéis".

## Monstros míticos

- Do frio: `lobo_inverno`, `srd_mefite_gelo`, `troll`, `srd_gigante_gelo`, `srd_urso_branco`, `srd_mamute`, `srd_remorhaz`.
- O filhote de um Rei-Dragão: `srd_dragao_branco_jovem` (guarda os mortos congelados e conversa com eles à noite).
- Os mortos que esperam: `n_comensal`, `a_rosto`, `l_degredado`, `l_baia_tripulante`, `p_mestre_inquieto`.
- Os olheiros do céu: `n_corvos`. O hóspede faminto de boas maneiras: `srd_oni`.
- **Faltam:** os **Saltadores** (mortos congelados que andam aos pulos, de braços esticados, porque as juntas não dobram; acham os vivos pela respiração, e quem prende o fôlego some para eles; um papel de selo colado na testa os para); os **espíritos famintos** (de pescoço de agulha e barriga enorme, que aparecem na Noite das Lanternas); a **Raposa de Nove Rabos de Neve** (que se veste de mandarim morto e cobra taxas falsas); o **Cervo de Jade** (bicho de bom agouro que só aparece a quem nunca mentiu num registro).

## Heresias

- **Os que querem sentar**: quem prega que alguém precisa ocupar o trono para o céu voltar a funcionar. **[Bastidor]** Seraphim os inspira em sonho.
- **A Seita da Coluna**: os que acham que o céu deve cair para os tribunais abrirem.
- **A Irmandade das Três Gotas**: juramento de sangue contra o céu (ver "O Mundo de Baixo").
- **O culto da gente do fogo**: adorar a Brasa-Mãe sem registro; tolerado como coisa de tributário.
- **O Sol de Cima do Nono Céu**: a pregação da Alva em Jade, que diz que o Imperador subiu para encontrar uma luz que existe de verdade, e que vai voltar com ela.
- **A Morte Una**: para Jade, "a heresia do tribunal único", impossível e absurda: como uma corte só daria conta de todos os mortos?

## Como Jade vê os outros

- **A Abadia da Morte Una:** um processo arquivado, "sem competência".
- **Ferro:** "os de peito marcado", que ocupam as planícies de baixo com o degredo e a Torre.
- **A Memória:** "os que guardam o que deviam queimar", parceiros antigos no comércio de nomes.
- **A Vida:** "imortais de mau gosto", que conseguiram sem método o que os Sete Imortais conseguiram com disciplina.
- **O Véu:** a frota da embaixada congelada na Baía, que o Véu chama de invasão.
- **Os quatro impérios:** os mandarins guardam a cópia do pacto de Qal-Vitra com a anotação "não assinado por este reino", e é a única coisa de que Jade se orgulha em voz alta.

---
# 9. Deuses apagados

Em cada um dos cinco panteões há uma **lacuna**: um deus ou uma deusa cujo nome foi raspado, cujo templo foi derrubado, cujo nome virou maldição. **É a mesma entidade nos cinco reinos**, com cinco pistas diferentes. Este compêndio **não lhe dá nome, motivo nem plano**: isso pertence a quem escreve a narradora-guia. Deixa só as lacunas, as pistas e o que elas têm em comum.

## [Jogador] As cinco lacunas

| Reino | A lacuna | Onde se vê | As pistas |
|---|---|---|---|
| **Ferro** | **o Nicho Raspado** | Pórtico dos Onze, Ferrumgard | Doze nichos e onze estátuas; a placa do nicho vazio raspada até ficar lisa; no chão do nicho, a marca gasta de **dois pés descalços**. Nos altares mais velhos (o do Abrigo do Passo, `m2_abrigo_passo`, tem um), a dedicatória termina com "**seja deus, seja deusa**". O Rol dos Fiadores tem onze nomes e **um silêncio**. A **Reza Sem Dono** de fim de dia (`culturas.js`) não diz a quem pede. As viúvas de Durnhal deixam no nicho vazio um **prego sem cabeça**. |
| **Memória** | **a Cartela Raspada** | Túmulos de Sal; calendários velhos | Em toda estela, ao lado da cartela de Henut, outra raspada a cinzel; ficou só o fim, o sinal que quer dizer **deusa** e uma **pequena porta aberta**. Os **Dias que Faltam**: no quinto, nasceu alguém cujo nome foi coberto com tinta mais escura. A fé das velhas no **Ano que Fica** (`culturas_2.js`), "o ano que o espelho nunca consegue levar". |
| **Vida** | **a Metade Derrubada** | relevos de Coração-de-Seiva; Clareiras do Machado | O Dançarino dança com o **braço esquerdo em volta de um vazio** do tamanho de uma mulher, e a pedra ali foi raspada. Nas Clareiras do Machado, o terreno quadrado onde nada cresce e **três degraus que não levam a lugar nenhum**; as pedras do templo estão nos alicerces do Alambique. A cantiga de ninar das parteiras tem **um buraco no meio do refrão**. |
| **Véu** | **a Quarta** | Torre de Coral; barcos velhos | As Redeiras eram "**três e mais uma**"; o nome da quarta, dito num barco, obriga a raspar o casco. A trempe do oráculo tem **quatro pés, e um foi serrado**. As figuras de proa dos barcos mais velhos têm o **rosto raspado** a faca. E a lenda: **alguém roubou a tesoura de Temna**. |
| **Jade** | **a Remendadora** | Paço do Trono Vazio; o Registro | Consertou o céu quando a coluna quebrou. O caractere do nome dela se escreve **sem o último traço**. Ao lado do trono vazio, no estrado, as **marcas de um segundo trono arrancado**. Falta **uma página queimada** no Registro dos Nove Céus. Na Noite das Lanternas, **uma lanterna fica sempre apagada**. |

## O que as cinco pistas têm em comum

Para um jogador atento ligar as cinco, sem que ninguém diga:

1. **Ela está sempre ao lado de alguém.** Ao lado dos onze Fiadores, ao lado de Henut, no abraço do Dançarino, ao lado das três Redeiras, ao lado do trono do Imperador. Nunca no centro.
2. **Sempre o que sobra ou o que falta.** O décimo segundo nicho; o quinto dia; a metade da estátua; a quarta Redeira; o último traço do caractere.
3. **Um gesto de mão e de passagem.** Os pés descalços no nicho; a pequena porta aberta na cartela; o braço que abraça; a tesoura e o fio; o céu remendado. Quem tiver lido o que Ilvane diz da Morte que "vinha, pegava a mão, levava" (`historia_2.js`) e a lenda brumeira "A Que Parou de Vir" (`culturas.js`) vai ouvir um eco. **O compêndio não confirma o eco.**
4. **Ela foi apagada por quem manda.** Em Ferro, pelos juízes; na Memória, pelo Arquivo; na Vida, pelos elfos; no Véu, pelos barqueiros e pela Sibila; em Jade, pelo tabu do registro.

## [Bastidor] Regras para quem for usar as lacunas

- As pistas acima já estão em `REINOS[id].lacuna` e nas `lendas` e `pequenas` de `CULTURAS` (ver `js/culturas_4.js`); podem aparecer a qualquer momento.
- **Não dizer quem apagou de verdade, nem por quê.** A camada "foi apagada por quem manda" é o que o povo vê; a verdade é da narradora.
- As lacunas são **compatíveis** com várias leituras (que ela seja a Morte Una de antes do Corte; que seja a décima, a que ninguém lembra; que seja outra coisa, mais velha), e **nenhuma** delas está confirmada aqui.
- A relação dela com Seraphim está proposta, em opções, na seção "O fim do caminho da destruição".

---

# 10. O Triunfo

*Inspiração: a gravura de Gustave Doré "O Triunfo do Cristianismo sobre o Paganismo" (domínio público). Em cima, uma figura de luz com um estandarte, cercada de uma hoste que desce de espadas, guiada por um general; embaixo, os deuses antigos despencando na escuridão, estátuas quebradas e tronos tombados; no fundo de tudo, o pai dos deuses e do mal se retira, derrotado, com a coroa caindo.*

## Regras de uso

- **Durante a campanha**, a Luz é **misteriosa e temida**: uma força estrangeira que derruba os deuses dos reinos. Não há símbolo religioso real em texto de jogo: só a luz branca, o estandarte de madeira crua, a hoste de espadas e um general que pergunta. A jornada tem conflito moral de verdade.
- **No epílogo do caminho da destruição, e só nele**, a alegoria se revela: os símbolos ficam **cristãos e explícitos** (a figura de luz com a cruz por estandarte, a hoste de anjos com espadas, o arcanjo general), tratados **com reverência e sem caricatura**. A história termina ali.
- A alegoria cai sobre os **panteões fictícios de Vaelmor**. Os outros finais que já existem continuam valendo (ver adiante).

## [Jogador] A profecia: o que os povos dizem e temem

Ninguém em Vaelmor sabe a profecia inteira. Cada reino tem um pedaço, e cada pedaço parece uma ameaça:

- **Ferro:** "Quando a porta do Pórtico estiver cheia de pregos, a Abóbada vai cair como ferrugem, e virá um que não tem fiador."
- **Memória:** "Quando o espelho rachar, o sol vai cair de cara na areia, e virá um dia sem sombra que nenhum escriba consegue anotar."
- **Vida:** "No fim da Estação do Ferro virá a Décima Descida, num cavalo branco, com uma espada de fogo, e os deuses vão cair da copa como frutas maduras."
- **Véu:** "Quando o véu rasgar, os deuses vão cair no mar como gaivotas mortas, e a manhã vai chegar do outro lado, por cima da água."
- **Jade:** "Quando o Imperador voltar, o Regente vai descer do trono do céu, e as Dez Cortes vão abrir todas de uma vez."
- **A Alva:** "A manhã vem. Os deuses de todos os reinos vão cair, e a morte não vai ser remendada: vai ser vencida."
- **O medo comum:** **a Queda**, "o dia em que os deuses caírem". Os sacerdotes dos cinco reinos pregam que a luz dourada de três vozes, que às vezes enche o céu no crepúsculo, é a glória dos deuses voltando para impedir a Queda; e que a luz branca da Alva é a coisa que derruba. Quase ninguém pensa que pode ser o contrário.

## [Bastidor] O que é verdade

1. **Seraphim** (ver seção 2) é o pai dos deuses-chefes dos cinco reinos e o pai do mal. O povo nunca ouve esse nome antes do fim.
2. Os **Pilares** estão de pé sobre ele e os céus sobre os Pilares. Os pactos foram com ele; as atrocidades são o tributo dele.
3. Quando um Pilar cai, o céu do reino **cai de verdade**: a **Queda**. O panteão despenca na direção do pai. Por um rasgo no céu desce a hoste branca.
4. **A Luz** é de verdade e é boa, mas a sua vitória é **bela e terrível**. A hoste não mata quem se ajoelha nem quem foge; mata quem defende o ídolo de arma na mão, e nas Quedas muita gente defende. Ela quebra as estátuas, apaga a chama de Larena, despedaça os espelhos (soltando as lembranças roubadas, mas também apagando o Arquivo, que era a única história do mundo), corta as árvores-templo, cala o oráculo, rasga o Registro. **Com os ídolos, vai embora muito do que era humano nos velhos ritos**: as máscaras de baixa das famílias, as fitas nas cascas, as toucas das crianças nas caixas, as tabuletas dos avós. É isso que torna a jornada moralmente difícil.
5. **Os deuses não são só maus.** Larena ficou com os homens; Henut chorou; Bhadu é pequeno e bom; Rhoa desceu para levar luz aos afogados; a Tecelã e o Pastor se amam. Na Queda, alguns caem resistindo, outros caem aliviados, um ou outro se ajoelha. **O que é podre está na raiz.**
6. **A Luz e a Abadia.** A fé da Morte Una não é a da Luz. Ilvane quer a Morte inteira; a Luz vem vencer a morte. No epílogo, as duas coisas acontecem juntas: a Morte volta inteira e perde o seu poder. As duas fés eram perseguidas pelos mesmos; Ilvane, se viva, entende primeiro.
7. **A Ordem do Último Sino** acha que trabalha pelo mundo novo de Corvin. Sem saber, abre o caminho por onde Seraphim pretende subir para ser "a outra coisa que nasce" (`historia_2.js`: "do que sobrar nasce outra coisa"). Se o grupo tocar o Sino com os quatro Pilares caídos, é Seraphim quem sobe para tomar o mundo novo, e é a Luz quem desce para impedi-lo.

## Seraphim (fatos para o agente da cena final)

- **Nome:** Seraphim. No epílogo: **Satanás**, o Adversário, que era serafim antes da queda.
- **Aparência:** um **dragão dourado de três cabeças**, com **muitos olhos** abertos ao longo dos três pescoços, e **seis asas imensas**, rasgadas, como as dos serafins. Coroado: a coroa é o próprio **Céu de Jade**, nove terraços de jade sobre a cabeça do meio.
- **Ficha e cena:** id `serafim` em `js/bestiario_3.js` (ficha), cena final em `js/chefes.js` (prefixo `ser_`), regras em `js/serafim.js`, covil no Púlpito de Vidro (`js/mundo_3.js`). O epílogo de `js/chefes.js` marca `serafim_vencido` e `ser_triunfo` e usa o final `ser_final_triunfo`; `REINOS_util.caiu('jade')` lê `serafim_vencido`.
- **O falso anjo de luz.** Para os fiéis, ele não é dragão: é **um serafim benevolente**, a união de **três mensageiros de luz**, um em cada cabeça: **a Voz que Anuncia**, **o Olho que Pesa** e **a Boca que Cura**. **[Bastidor]** São as caricaturas dos três mensageiros da tradição (o que anuncia, o que pesa as almas, o que cura); os nomes reais só aparecem no epílogo, e o verdadeiro general da hoste é aquele que o Olho que Pesa imitava.
- **Títulos.** O culto o chama de **o Grande Rei** e **o Anjo de Luz**; os despertos, os que viram por baixo da luz, o chamam de **o Falso Profeta**. Nomes locais do presságio (de `js/chefes.js`): **a Testemunha** (Sahrim), **o Juiz das Três Bocas** (Durnhal), **o Sol Errado** (Ermo Branco).
- **A igreja falsa.** Presente nos cinco reinos e escondida dentro das outras fés, crê na santidade dele e justifica o sacrifício e a submissão. Id provisório **`luz_tripla`** ("a Igreja da Luz Tripla", até o agente do Seraphim escolher o nome). Ver "O Mundo de Baixo".
- **O sangue.** O sangue dos sacrifícios **ancora a forma dele** e **gera criaturas**. **Enquanto houver fé e sangue, ele não morre.** É por isso que as atrocidades dos quatro impérios, além de pagar os pactos, o mantêm de pé, e é por isso que a igreja falsa quer mártires: acha que sangue de mártir é o mais forte. **[Bastidor, proposta]** É o único sangue que ele não consegue beber, porque não foi dado a ele; os mártires que voltam para lutar ao lado do grupo no fim (`ser_martir` em `js/chefes.js`) são essa conta cobrada.
- **Os cinco rostos que ele mostrou aos reinos:** o **Velho do Ouro** (Ferro), a **Serpente de Ouro** que engole o sol (Memória), a **Serpente Sem-Fim** em que dorme o Sonhador (Vida), o **Velho do Abismo** acorrentado sob o mar (Véu), o **Dragão do Trono** enrolado no trono vazio (Jade).
- **Os filhos:** Aurex, Sahr, Saelvan, Aitheron e Huan-Ji. Quem sabe: Huan-Ji sabe; Sahr suspeita (as paredes de sal); Aitheron sabe que o pai está embaixo, mas não que ele é o pai de todos; Aurex e Saelvan não sabem.
- **Os presságios (só eles aparecem durante o jogo):**
  - **a luz dourada de três vozes** no céu do crepúsculo, para o lado do centro do mundo, que fica mais forte a cada Pilar caído;
  - **os olhos pintados nas pálpebras** dos sacerdotes dos deuses-chefes (e, depois de cada Queda, de gente comum que quer "ser vista");
  - **o hino de três vozes**, que repete a mesma palavra três vezes, ouvido de longe nos lugares altos. Os ilhéus das Marés, na língua velha deles, chamam esse canto de **triságio**, "três vezes"; é o único nome que ele tem em texto de jogador. **[Bastidor]** É o Triságio: "Santo, santo, santo", que Seraphim canta a si mesmo com as três bocas.
- **Pistas semeadas** (já postas em `REINOS` e nas culturas): o pai que guardava os filhos dentro de si (Ferro e Véu), a serpente de onde sai o sol (Memória), a serpente de três cabeças sob o Sonhador e no Batimento (Vida), o dragão de três cabeças do trono (Jade), as escamas de ouro do Regente, a auréola de ouro rachada de Aurex, a Ceia do Velho em que "quem jura, jura para o Velho".

## O que cai em cada reino

| Ordem | Reino | Quando | Deus-chefe | A cena (para a gravura) |
|---|---|---|---|---|
| 1–4 | Ferro | Aurelian morto | Aurex | **A Queda da Abóbada**: a abóbada de ferro racha em cunha; Aurex cai de cabeça, a pedra negra escapando; rebites chovem como estrelas; o Pórtico dos Onze desaba |
| 1–4 | Memória | Oth-Ammon morto | Sahr | **A Queda do Sol-Prego**: um segundo sol, branco e sem sombra; o disco de Sahr estilhaça como espelho; a pena de Ashet cai mais devagar que tudo |
| 1–4 | Vida | Sylwen morta | Saelvan | **A Queda da Copa**: a copa se abre; deuses de muitos braços caem em leque; o Dançarino cai dançando |
| 1–4 | Véu | Morwenna morta | Aitheron | **A Queda do Mar de Cima**: o céu racha como gelo; os templos afogados desabam em câmera lenta; um olho dourado se abre no fundo |
| 5 (último) | Jade | no Triunfo, quando Seraphim é vencido | Huan-Ji | **A Queda da Coroa**: os nove terraços do céu escorregam como uma coroa que cai |

Os textos completos de cada cena estão em `REINOS[id].queda` (`luz`, `meio`, `baixo`, `cores`, `efeito`). **Composição para a gravura procedural** (estilo Doré, preto e branco com uma única cor por reino):

- **Três faixas.** Em cima, **luz** (branco puro, raios em cunha a partir de um ponto alto fora do centro); no meio, **os corpos caindo** (diagonais cruzadas, cabeça para baixo, braços abertos, panos esvoaçando, muitos tamanhos); embaixo, **ruína e escuro** (colunas partidas na diagonal, estatuária sem cabeça, tronos tombados, chão de sombra), e no canto mais baixo, quase fora do quadro, **um pedaço de escama dourada**.
- **As diagonais.** A hoste desce numa diagonal (alto-esquerda para baixo-direita em Ferro e Vida; alto-direita para baixo-esquerda em Memória e Véu; das duas em Jade); os deuses caem na diagonal oposta, cruzando a primeira.
- **O estandarte.** Sempre pequeno, sempre no ponto mais claro, sempre de madeira crua; **nunca desenhado como cruz durante a campanha**: só uma haste e, de longe, uma travessa que a luz apaga. No epílogo, a cruz inteira.
- **A única cor de cada reino:** ferrugem (Ferro), ouro velho (Memória), verde de folha (Vida), cinza-azulado (Véu), verde-jade e vermelho de selo (Jade).

## A hoste da Luz

| Durante a campanha (nome no mundo) | No epílogo |
|---|---|
| **o Vindouro**: a luz que ninguém consegue olhar, no alto; nunca aparece em figura | a figura de luz: **o Cristo** |
| **o Madeiro**: o estandarte de madeira crua | **a Cruz** |
| **o Que Pergunta**: o general da hoste, de asas abertas e espada levantada, cujo grito de guerra é uma pergunta que não termina: "Quem é como...?" | **o arcanjo Miguel**: "Quem como Deus?" |
| **os Arautos**: sete figuras de trombeta que anunciam cada Queda (o som chega antes da luz) | anjos das trombetas |
| **os Alvos**: as espadas da hoste, figuras brancas de espada reta e rosto escondido pela própria luz, que descem em fila | a hoste dos anjos |
| **os Escudos**: os que descem por último e ficam de pé na frente de quem se ajoelhou | anjos da guarda |

Os **Alvos** não falam. Não negociam. Não ferem quem se ajoelha nem quem foge. Diante de quem defende um ídolo de arma na mão, perguntam, com a voz do general, "Quem é como...?", e esperam um instante. Quem responde o nome do seu deus, luta.

## Inimigos e aliados que surgem

- **Os Alvos** (anjos-espadachins): inimigos se o grupo defender um templo durante uma Queda; aliados se o grupo estiver protegendo os da Alva; neutros no resto. Chefe de encontro: **o Que Pergunta**, que só aparece na quarta Queda e no Triunfo, e não pode ser vencido, só resistido por um número de rodadas.
- **Os deuses caídos e feridos** (chefes depois de cada Queda, no templo principal, durante uma lua):
  - Ferro: **Aurex Partido**, no Pórtico dos Onze, com a auréola rachada e a pedra negra presa à mão; ou **Hastor sem Lança**, no Anfiteatro das Sextas, com os lobos do Fojo.
  - Memória: **Sahr Cego**, nas Dunas de Vidro (`dunas_vidro`), com o disco quebrado, cegando quem olha.
  - Vida: **Saelvan Bêbado**, no Salão dos Banquetes Eternos (`m2_salao_banquetes`), bebendo seiva escura sem parar; ou **Rudhira Acordada**, na Planície, de muitos braços.
  - Véu: **Aitheron Afogado**, nos templos do fundo, perto do Naufrágio do Rei (`m2_naufragio_rei`), com o raio apagado.
  - Jade: **Huan-Ji, o Regente Caído**, no Mirante da Aurora, guardando o caminho de Seraphim no Triunfo.
  - Os deuses caídos não pedem preces: pedem **um Pilar novo**. Oferecem ao grupo poder em troca de alguém do grupo aceitar a coroa (o estado `coroado` em `G.imperadores`).
- **Os fiéis dos velhos deuses em resistência**: os **Fiéis do Arco** (Ferro, legionários de Brandor e sacerdotes de Aurex), os **Guardiões do Nome** (Memória), os **Dançarinos da Cinza** (Vida, que veem na Queda a dança do fim e lutam ao lado da hoste, para horror de todos), os **da Concha** (Véu), os **Mandarins do Selo Vermelho** (Jade). Depois de cada Queda, culpam a Alva, e é nessas luas que os Mártires mais morrem.
- **O Coro Dourado**: o nome que o povo dá aos que pintam os olhos nas pálpebras e cantam o hino de três vozes. Em cada Queda, gritam que o Grande Rei vai descer para salvá-los. **[Bastidor]** É a igreja falsa (`luz_tripla`); os mais baixos servem Seraphim sem saber, os do Primeiro Coro sabem.
- **Os da Alva**: cada Queda lhes dá mais gente e mais martírio. São aliados com preço: pedem que o grupo os proteja, e nunca pedem que o grupo mate.

## Ganchos de missão

1. **A Primeira Trombeta** (depois da primeira Queda): os Arautos tocam e as estátuas de um reino inteiro choram pó; o grupo é chamado ao templo principal, onde o deus caído ferido espera, e tem de escolher entre acabar com ele, ouvi-lo ou protegê-lo dos Alvos.
2. **O Sacerdote Mudo**: um sacerdote que perdeu a voz na Queda precisa que o grupo leve a uma cidade inimiga a última prece que ele escreveu; a prece é um mapa.
3. **A Coroa Oferecida**: o deus caído oferece a um herói ser o novo Pilar (`coroado`). Aceitar segura o céu daquele reino, e muda o final.
4. **As Máscaras de Baixa**: os Alvos estão quebrando as máscaras dos antepassados de Ferrumgard; uma família de placa paga para salvar as dela, e uma da Alva pede que o grupo não ajude.
5. **Os Frascos Soltos**: depois da Queda da Memória, as lembranças do Arquivo voltam aos donos numa tempestade; o grupo tem de decidir se salva o Arquivo (a história do mundo) ou deixa voltar tudo.
6. **O Fogo Branco**: os Dançarinos da Cinza oferecem queimar Coração-de-Seiva "para ajudar a manhã"; a Alva implora que não.
7. **A Sibila Muda**: com o oráculo calado, as ilhas não sabem quem sortear na lua nova; os patrões querem que o grupo tire a sorte.
8. **A Luz Dourada**: depois da terceira Queda, a luz de três vozes desce até o chão num lugar alto, e quem a vê pinta os olhos; o grupo segue o Coro Dourado até o Limiar e ouve o hino de perto pela primeira vez.
9. **Quem é Como?**: na quarta Queda, o Que Pergunta pousa diante do grupo e faz a pergunta. A resposta do grupo fica registrada (flag) e é lembrada no epílogo.
10. **O Trono Vazio**: antes do Triunfo, os mandarins de Jade pedem ao grupo que impeça alguém de sentar no trono; e alguém do grupo pode sentir vontade.

---

# 11. O fim do caminho da destruição: a Era da Luz

## Como se chega

- **Condição:** os **quatro Pilares caídos** (`pilaresCaidos() >= 4`, os quatro imperadores `morto`) e, no alto da Torre do Último Sino, a escolha de **tocar o Sino** (`H5_TOCAR`, que hoje leva a `h_final_renascer`).
- **O que muda (sem reescrever o que existe):** quando os quatro Pilares caem, Seraphim sobe à tona no Púlpito de Vidro (`js/chefes.js`, `js/mundo_3.js`), para ser "a outra coisa que nasce". O grupo luta contra ele. A hoste desce. Os restos dos cinco panteões caem passando pelo grupo. A coroa de Jade cai. A ligação com a escolha de tocar o Sino fica a cargo de quem escreve a cena (proposta: tocar o Sino com os quatro caídos abre o Púlpito).
- **Vitória:** flags `serafim_vencido` e `ser_triunfo`, e o final **novo**, já com id em `js/chefes.js`: **`ser_final_triunfo`**. (Se quiserem que o gancho que `FINAL.epilogos` já tem, `renasce = /renasc|sino/ && caiu >= 4`, reconheça este final, basta o id conter "renasc" ou "sino", ou ajustar o teste.)
- **Derrota:** um final sombrio sugerido, `h_final_ouro`: Seraphim toma o mundo novo; o sol do mundo novo é dourado e canta com três vozes; todo mundo pinta olhos nas pálpebras; ninguém lembra de Vaelmor. (Opcional; se não for escrito, a derrota cai em `_todos_mortos` ou no `h_final_dobre`.)
- **`h_final_renascer` continua** como está para 0 a 3 Pilares caídos.

## O epílogo (ponto de vista do quadro)

Escrito com reverência. Os símbolos, aqui e só aqui, são cristãos e explícitos.

> A luz que desceu em cada Queda desce agora inteira, e já não tem nada de estrangeira. No alto, sobre as nuvens que se abrem, está uma figura de luz que segura, por estandarte, uma cruz de madeira crua: é o Cristo, e o que vocês chamaram de Vindouro tinha rosto o tempo todo. Em volta dele, a hoste dos anjos desce com espadas, e à frente dela vai o arcanjo que perguntava, de asas abertas, e agora a pergunta se completa: "Quem como Deus?". Ninguém responde, porque não há resposta.
>
> Embaixo, os deuses dos cinco reinos despencam na escuridão: o rei da pedra jurada, o sol de cabeça de gavião, o bebedor da seiva, o rei das tempestades, o regente de ouro, e com eles as rainhas, os mensageiros, o matador do touro, as tecelãs, os juízes; caem os tronos, as estátuas, as colunas, as máscaras. E, embaixo de todos, no fundo do quadro, o pai deles se retira: o dragão de ouro de três cabeças, que um dia foi serafim, recua para o escuro com as seis asas rasgadas, os olhos dos pescoços se fechando um a um, e a coroa de jade escorrega da cabeça do meio e cai. O nome dele era Satanás.
>
> Na luz, entre os anjos, estão os que vocês viram morrer pelos reinos. Estão inteiros. Olham para vocês.
>
> A Morte, que voltou a ser uma, chega para todos os que deviam ter ido; e chega mansa, porque perdeu o aguilhão. Os mortos de Brumafunda deitam e não raspam mais. E começa outra era, que não é mais Vaelmor. A crônica termina aqui.

**Variações (extras do final):** a resposta do grupo ao Que Pergunta (gancho 9); cada mártir cuja morte o grupo testemunhou aparece nomeado na luz; Ilvane (viva) ajoelha e ri, porque estava certa pela metade; Corvin (redimido) chora por Lira e a vê, menina, nas costas de um anjo (sem confirmar se é ela); o imperador Shou-Lan aparece ajoelhado diante da luz, entregando o selo de Jade; a deusa esquecida (conforme a opção escolhida, abaixo).

## As faces do renascimento e os finais que já existem

O renascimento do mundo depende do grupo. As faces propostas e onde encaixam (o encaixe concreto é de outro agente):

| Face | Final existente | Como encaixa |
|---|---|---|
| **Sob a Luz** | **novo**, `ser_final_triunfo` (`js/chefes.js`) | quatro Pilares caídos + Seraphim vencido no Púlpito de Vidro |
| **Com os panteões restaurados** | `h_final_remendado` com Pilares `coroado` ou `reformado`; `h_final_renascer` com 0 caídos | os céus ficam de pé sobre Pilares novos ou mais justos; os deuses continuam, mais magros ou com outro dono |
| **Sem deus nenhum** | `h_final_renascer` com 1 a 3 caídos; `h_final_morte_una` | o mundo nasce torto ou fica de pé sozinho; os céus que caíram não são ocupados; a Luz desceu nas Quedas, mas não houve Triunfo |
| **Sob a deusa esquecida** | `h_final_morte_una` (recomendado) ou `h_final_trono` | depende da identidade escolhida para a narradora; a "costura" do final da Morte Una é o encaixe mais natural para as lacunas |
| (falhas) | `h_final_esquecimento`, `h_final_dobre`, `_todos_mortos` | continuam; podem ganhar um extra com a luz dourada vencendo |

## A deusa esquecida e Seraphim: opções

O compêndio não decide quem ela é. Propõe a relação dela com o Pai, em três opções coerentes com o que já existe:

1. **A primeira filha, a primeira a cair** *(recomendada)*. Antes dos deuses-chefes, Seraphim teve uma filha, e foi ela a primeira a ser posta para baixo, por ele ou pelos irmãos, muito antes dos Pilares. Por isso está "ao lado" de cada panteão e nunca no centro: é a irmã mais velha de todos os deuses-chefes, raspada dos registros pelos irmãos. Sabe como um deus cai, porque caiu primeiro, e por isso pode guiar os heróis pelas Quedas. **Por que recomendar:** explica as cinco lacunas de uma vez (a irmã apagada de cinco famílias), mantém a ambiguidade moral (ela quer vingança do pai? salvar os irmãos? ver a Luz?) e deixa o epílogo aberto: ela pode estar entre os que caem, entre os que se ajoelham ou entre os que estão na luz. É compatível com ela ser a Morte Una de antes do Corte (a filha que "vinha, pegava a mão e levava") ou a décima de que ninguém lembra.
2. **A consorte, a mãe dos deuses**. Foi a mulher de Seraphim e a mãe dos cinco deuses-chefes, e foi apagada para que o pai fosse a única fonte. Combina com a "Mãe que Deu a Pedra" do Véu e com a mãe que esconde o filho do Velho em Ferro: ela teria sido a mãe que salvou o filho mais novo. Mais trágica e mais materna; mais difícil de manter ambígua no fim.
3. **A máscara dele**. Ela não existe: é a voz doce que Seraphim usa para guiar os heróis a derrubar os Pilares, porque com os Pilares caídos ele pode subir. A mais sombria: a narradora seria o vilão final, e o Triunfo seria a única coisa que ele não previu. Coerente com Seraphim ser o "pai da mentira" da alegoria, mas apaga a deusa como personagem própria.

Seja qual for a escolhida, **as pistas das lacunas não mudam**.

---
# 12. Os Mártires

*Inspiração: a pintura dos mártires na arena romana (a multidão no anfiteatro, as feras soltas, os fiéis reunidos em volta de uma cruz de madeira, os corpos na areia). Aqui, sem gore: a dor está no laço.*

## Regras

- **Seis mártires**, todos **adultos**, todos fiéis da **Alva**. Um morto por cada reino, e um pela Marca, morto pelos quatro impérios juntos.
- O grupo conhece os seis **cedo**, em Brumafunda, e os reencontra **várias vezes** em lugares diferentes do mapa. Cada um presta um favor e tem um laço com um vínculo de criação (`C.VINCULOS`); se ninguém do grupo tiver aquele vínculo, o laço vira com o grupo inteiro.
- O martírio **usa a lei e o rito do reino**. É parte da alegoria, então **em geral acontece**; as escolhas mudam **como**: quem testemunha, se morre em paz ou em fúria, se é resgatado só para morrer depois, que relíquia ou bênção fica (um dom pequeno), quem se converte, que revolta nasce. Cada um tem **um caminho raro de salvação**, que custa caro.
- **Sem violência sexual, sem crianças no martírio, sem gratuidade.** A cena para antes do golpe; o que se mostra é o rosto de quem assiste.
- **No epílogo da Era da Luz**, os mártires aparecem na luz, inteiros, nomeados (se o grupo os conheceu).

## A madrugada da Turfeira (o primeiro encontro)

**Onde e quando:** Turfeira do Santo (`m2_turfeira`), Brumafunda, níveis 1–2, depois de `prologo_fim`. **Cena a escrever:** de madrugada, no frio, seis desconhecidos repartem um pão ao lado do homem tirado do brejo. O grupo chega por acaso (seguindo Tito, ou um rumor). Cada um diz uma frase; ninguém pergunta o nome de ninguém; todos se despedem com "A manhã vem". Ao sair, cada um vai por um caminho, e o grupo pode seguir um.

## Tito Juncal (a Marca)

- **Quem:** halfling do Charco dos Juncos (`charco_juncos`), ex-pescador de mortos com arpão. Parou de vender ossos aos alquimistas e enterra os mortos que pesca **de costas, de mãos cruzadas, sem prego**, o que apavora o Charco inteiro.
- **Jeito:** gordinho, risonho, conta uma piada por arpoada como manda o costume e canta desafinado de propósito. **Humor:** "Quatro impérios e nenhum sabe rir. Alguém tem de fazer o serviço."
- **Desejo:** ver todo mundo rindo junto, no mesmo dia, uma vez só, de propósito.
- **Defeito:** não leva nada a sério, nem o perigo; fala demais, e conta a quem não devia onde é a madrugada.
- **Laço:** vínculo **família** ("Este grupo é a única família que me restou"): Tito põe, na palafita dele, uma cadeira com o nome de cada herói e diz que agora eles têm onde voltar. Combina com `p_familia` (a Cadeira à Mesa) sem tocar nela.
- **Favor:** abrigo e barco no Charco; é quem apresenta os outros cinco; leva recados da Alva para todos os reinos.
- **Aparições:** Charco dos Juncos (nv 1–2); a madrugada da Turfeira (nv 1–2); Feira das Mortalhas (`m2_feira_mortalhas`, nv 2–3, comprando mortalhas para quem não pode pagar); Porto dos Ossos (`porto_ossos`, nv 3, embarcando Cartas).
- **Martírio: a Forca de Quatro Braços**, na Encruzilhada da Forca (`encruzilhada`), no começo do Ato II (`ato2`). Uma patrulha das quatro coroas juntas (a primeira desde Qal-Vitra) o prende, e cada braço da forca leva uma acusação: Ferro, perjúrio (nunca jurou); Memória, lembrar o que não devia; Vida, acender vela; Véu, dizer em voz alta o nome das crianças das pedras. Tito, no cadafalso: "Quatro braços e nenhum abraço."
- **Como as escolhas mudam:** quem testemunha (o grupo na multidão, os halflings do Charco, os cordoeiros de Nó-Cego); a corda partir (os cordoeiros fizeram uma corda fraca de propósito) e ele ser enforcado de novo; ele morrer rindo ou em silêncio; o grupo o tirar à força (ele sobrevive e morre semanas depois, das feridas, no Charco, numa cena de cama em que pede uma última piada).
- **Salvação rara:** a **lei da passagem** da Pousada da Corda (`m2_pousada_corda`): quem tem corda pode ser chamado a julgar. Um herói que carregue a corda da Pousada reclama o direito de julgar na Encruzilhada e perdoa Tito. **Custo:** −2 com os quatro impérios e o herói fica marcado como juiz de heresia (os inquisidores o caçam até o fim).
- **Relíquia:** o **Riso de Juncal** (dom pequeno: uma vez por dia, remove *amedrontado* de um aliado).
- **Conversão:** um dos quatro carrascos, o do braço do Véu, um Coletor das Marés, larga a corda.
- **Revolta:** os halflings do Charco param de vender ossos aos alquimistas do Porto dos Ossos; a Feira das Mortalhas fica sem mercadoria.
- **Cenas a escrever:** a madrugada; a palafita das cadeiras; a Feira; a prisão; a forca; a cama (se resgatado); o túmulo de costas.

## Anselmo Tenaz (Ferro)

- **Quem:** carrasco aposentado da Vila Carrasca (`m2_vila_carrasca`), de doze gerações de carrascos e o mesmo queixo de todos eles. Virou carpinteiro: faz berços e caixões **sem pregos**.
- **Jeito:** enorme, lento, de voz baixa; conta tudo em artigos do Código, por hábito. **Humor:** "Já vi muita gente subir sem pressa. É a única coisa que se faz sem pressa em Durnhal."
- **Desejo:** enterrar, um por um, os enforcados do Campo das Placas (`m2_placas`) com o nome verdadeiro, e não com a placa do crime.
- **Defeito:** orgulho da própria honestidade. Não mente nem para salvar alguém, e já entregou gente assim.
- **Laço:** vínculo **vingança** ("Jurei encontrar quem traiu minha família"): foi Anselmo quem puxou a alavanca no enforcamento da família do herói. Ele não traiu ninguém; cumpriu. O herói descobre isso no segundo encontro. (Confirmar com quem escreve `p_vinganca`; se não couber, foi Anselmo quem tirou os corpos da gaiola às escondidas e os enterrou.)
- **Favor:** ensina a **fiança de sangue** (lei antiga de `culturas.js`) e abriga o grupo em Ferrumgard sem registro.
- **Aparições:** a madrugada da Turfeira (nv 1–2: trouxe um caixão sem pregos); Encruzilhada da Forca (nv 2–3, desce um enforcado de noite); Vila da Forca Alta (`forca_alta`, nv 4, oferece-se como carrasco de uma sexta para que o verdadeiro não erre o nó); Ferrumgard (`ferrumgard`, nv 6–8, durante `i_ferro`).
- **Martírio: a Sexta das Feras**, no Anfiteatro das Sextas de Ferrumgard, com os lobos do Fojo (`m2_fojo`). A acusação: recusar-se a renovar o Juramento ("Não juro mais. Digo sim ou não."), e a marca dele nunca queima, porque ele nunca mente, e isso apavora os juízes mais que qualquer crime. Os da Alva presos com ele ajoelham em volta de dois gravetos amarrados na areia.
- **Como as escolhas mudam:** os lobos se deitam e não tocam nele, e um juramentado o mata com a lança (milagre ou medo, ninguém sabe); ele morre rezando pelos juízes, pelo nome; o grupo desce à arena (luta com os lobos; ele sai vivo e é preso de novo e mandado ao Degredo Branco, onde morre de frio, numa cena com Hua-Lin, se ela ainda viver).
- **Salvação rara:** a **fiança de sangue**: um herói assume a dívida dele, recebe a barra com a letra D e desce à arena no lugar dele. **Custo:** −3 com Ferro, a barra D na ficha (o herói não pode mais ser fiador de ninguém) e a luta com os lobos; Anselmo vive, degredado.
- **Relíquia:** a **Barra D** (dom pequeno: uma vez por descanso longo, o herói recebe no lugar de um aliado um golpe que o derrubaria).
- **Conversão:** o juramentado da lança joga a lança no chão da arena.
- **Revolta:** os carrascos da Vila Carrasca se recusam a trabalhar na sexta seguinte, e nenhuma forca de Ferrumgard funciona por uma semana.

## Jamila das Mangas (Memória)

- **Quem:** copista da Torre dos Copistas (`m2_copistas`), que copia à mão, em segredo, as lembranças que as pessoas contam antes de pagar o Tributo. Tem as duas mangas bordadas de nomes alheios até o cotovelo.
- **Jeito:** fala rápido, cita versos do Caminho, ri de nervoso. **Humor:** chama os escribas de "três vias" e faz careta de Ubbet pelas costas dos guardas.
- **Desejo:** copiar o Livro do Caminho inteiro e devolver a cada Vazio do Oásis o próprio nome.
- **Defeito:** curiosa até a imprudência; lê tudo, inclusive o que não devia, e conta.
- **Laço:** vínculo **vila** ("Minha vila foi apagada dos mapas; eu sou a última lembrança dela"): Jamila tem, na manga esquerda, o nome da vila do herói, copiado da boca de um Vazio. Combina com `p_vila` sem resolvê-la.
- **Favor:** borda o nome do herói na manga dele e ensina a Canção do Caminho; falsifica selos.
- **Aparições:** a madrugada da Turfeira e a Abadia da Morte Una (`abadia_ilvane`, nv 1–2: copiando os nomes dos moribundos); Estalagem do Meio-Caminho (`estalagem_meio`, nv 3–4, com a caravana de Vazios); Oásis dos Vazios (`oasis_vazios`, nv 5); Mil Espelhos (`mil_espelhos`, nv 6–8, durante `i_memoria`).
- **Martírio: a Pesagem Pública**, diante do Grande Espelho. O coração dela é posto contra a pena de Ashet, e o espelho leva lembranças até o prato subir: o grupo, o próprio nome, os nomes das mangas. No fim, ela ainda diz uma palavra que o espelho não consegue levar: "Manhã." Apagada, é registrada como bem sem dono e levada à Cisterna dos Teimosos (`m2_cisterna`), onde morre naquela noite, gentil como um copo vazio.
- **Como as escolhas mudam:** ela esquecer o herói mas reconhecer o bordado da manga dele; o grupo recitar na multidão o Caminho com o nome dela no meio, e ela morrer lembrando; ela morrer em fúria, gritando os nomes das mangas, e a guarda raspando as paredes no dia seguinte.
- **Salvação rara:** a lei "um ano por um ano": é permitido pagar o Tributo por outro. Os heróis pagam com lembranças próprias, diante do espelho, até o prato dela parar. **Custo:** cada herói que paga perde uma lembrança de verdade (uma marca de ficha: o vínculo dele fica em branco até o fim, e ele perde a missão pessoal), e −2 com a Memória. Jamila vive, sem lembrar de ninguém, e borda de novo, do zero, os nomes de quem a salvou.
- **Relíquia:** o **Nome Bordado** (dom pequeno: vantagem na primeira salvaguarda contra qualquer efeito de esquecimento ou de encantamento).
- **Conversão:** uma Polidora, de joelhos no vidro, para de polir.
- **Revolta:** na Noite dos Nomes nas Paredes seguinte, o nome dela aparece escrito em todas as paredes de Mil Espelhos, mil vezes.

## Avelã Bétula (Vida)

- **Quem:** parteira humana da Clareira do Dízimo (`clareira_dizimo`), de vinte e quatro anos e cabelo branco. Nunca escondeu que é da Alva e acende uma vela em cada madrugada, em Aelvarin, onde fogo é o pior crime.
- **Jeito:** calma, de mãos quentes, canta enquanto trabalha a cantiga de ninar que tem um buraco no refrão. **Humor:** chama os elfos de "os moços", porque eles têm quinhentos anos e se comportam como se tivessem quinze.
- **Desejo:** ver uma criança da Clareira chegar aos vinte anos de cabelo escuro.
- **Defeito:** teimosa e orgulhosa; despreza os Mordomos em público e põe os outros em risco.
- **Laço:** vínculo **cinzas** ("Carrego as cinzas de alguém que prometi enterrar direito"): Avelã sabe o rito antigo do fogo e do rio e oferece ao herói o jeito de dar às cinzas uma morte inteira, na escadaria do rio da Planície. Combina com `p_cinzas` sem resolvê-la.
- **Favor:** cura sem seiva e esconde o grupo dos caçadores do Dízimo.
- **Aparições:** a madrugada da Turfeira (nv 1–2: veio de longe trazer uma casca para ser enterrada direito); Feira das Estações (`m2_feira_estacoes`, nv 2–3); Asilo da Raiz (`m2_asilo_raiz`, nv 4–6, ajudando a irmã Olga Azevinho, que não é da Alva e brinca que Avelã ainda vai fazê-la ser queimada); Ponte Partida (`ponte_partida`, nv 5).
- **Martírio: a Fogueira de Ensinar**, na Clareira do Dízimo, na véspera da Colheita de Outono (dia 200) ou durante `i_vida`. É o único fogo que a lei élfica permite: quem é condenado por fogo é queimado diante da aldeia, "para a aldeia aprender o que o fogo faz". A aldeia é obrigada a assistir em fila, de nuca à mostra.
- **Como as escolhas mudam:** ela cantar a cantiga até o fim, e a aldeia inteira cantarolar o buraco do refrão junto; o grupo convencer o Mordomo a "deixar o rio decidir", e ela ser amarrada a um tronco na escadaria do rio da Planície e levada pela água, cantando (encontrada morta rio abaixo, de rosto em paz; ou, na salvação, viva); chover (magia de um herói) e o Mordomo mandar esperar o tempo secar, o que dá ao grupo uma noite.
- **Salvação rara:** roubar da adega do Alambique a seiva de dez anos e pagar com ela a dívida de fogo dela. **Custo:** crime de seiva (−3 com a Vida, caça do Dízimo atrás do grupo) e o Mordomo cobra a diferença em anos de outra aldeia (+1 de trevas para quem pagou). Avelã vive, e nunca perdoa o grupo pela outra aldeia.
- **Relíquia:** **a Cantiga com Buraco** (dom pequeno: uma vez por dia, o herói dá vantagem a todos os aliados numa salvaguarda contra medo).
- **Conversão:** o Mordomo que acendeu a fogueira.
- **Revolta:** **a Fila Vazia**: na colheita seguinte, a Clareira inteira não faz a fila.

## Estêvão Pedreiro (Véu)

- **Quem:** canteiro da Ilhota das Pedras Furadas (`m2_pedreira_furos`), que talhou mil pedras do Tributo e um dia parou. Agora talha, nas costas das pedras da praia, os nomes das crianças que foram para as pedras, que ninguém pode dizer. Ajuda o Barco das Famílias.
- **Jeito:** calado, de mãos enormes e pó de pedra no cabelo; sorri com os olhos. **Humor:** conversa com as pedras ("Esta aqui é teimosa. Vai ser um bom muro").
- **Desejo:** acender o farol da Ilha do Farol, "para os barcos, e para os outros".
- **Defeito:** carrega a culpa de cada pedra que talhou e acha que tem de pagar com a vida. **Procura o martírio**, e isso é perigoso para quem anda com ele.
- **Laço:** vínculo **nome** ("Quero que meu nome seja lembrado depois que eu partir"): promete talhar o nome do herói numa pedra que o mar não leva, e talha. Combina com `p_nome` sem resolvê-la.
- **Favor:** barco, as grutas, e uma pedra sem furo.
- **Aparições:** a madrugada da Turfeira e o Porto dos Ossos (nv 2–3, com a Capitã Mara, se ela estiver por perto); Ilha dos Sinos Mudos (`ilha_sinos`, nv 5); a Ilhota das Pedras Furadas (nv 6); Ilha do Farol (`ilha_farol`, nv 6–8, durante `h_farol` ou `i_veu`).
- **Martírio: o Oráculo e o Mar.** A Sibila da Concha o declara **devedor do mar** por ter talhado nomes proibidos. Na lua nova seguinte, na Ilha do Farol, quando o seixo preto sai para uma família, Estêvão se oferece **no lugar da criança sorteada**. A lei diz que, se a criança não for, vai a mãe; a Sibila, pela primeira vez em mil anos, aceita outro: "o que talhou mil pedras vai na pedra que ficou por talhar". Ele é amarrado à última pedra que ele mesmo talhou e entregue ao mar na praia das pedras furadas. A criança vai para casa com a mãe.
- **Como as escolhas mudam:** o grupo acender o farol naquela noite (`h_farol_aceso`), e ele afundar olhando a luz; as mães da ilha ficarem na praia de lampião aceso, contra o costume; o grupo cortar a corda e ele voltar à tona, e morrer na praia de frio e de água, nos braços de quem cortou.
- **Salvação rara:** impedir o Tributo inteiro daquela noite (enfrentar os Coletores e as barcas brancas do Cais do Coral). **Custo:** −3 com o Véu, a Imperatriz cobra o dobro na lua seguinte (`i_veu_maes_lado` já prevê isso) e o grupo passa a ser caçado no mar. Estêvão vive e passa o resto da vida no farol.
- **Relíquia:** **o Cinzel** (dom pequeno: vantagem contra *afogando*, e uma vez por dia o herói não pode ser empurrado nem arrastado).
- **Conversão:** o Coletor das Marés que amarrou a pedra.
- **Revolta:** os canteiros da Ilhota param de talhar pedras do Tributo; na lua nova seguinte não há pedra para ninguém, e as ilhas têm de decidir o que fazer.

## Hua-Lin, a Escrivã do Selo (Jade)

- **Quem:** mandarim de sexto grau (garça bordada no peito), escrivã da Câmara dos que Esperam (`m2_camara_espera`), que guarda os processos dos mortos de pé. Leu as Cartas da Alva e começou a **encerrar os processos** em nome dela: lê o nome do morto, diz "vai em paz" e assina sem o selo do trono. Os mortos deitam.
- **Jeito:** formal, míope, de óculos de cristal, corrige a gramática de todo mundo, inclusive dos mortos. **Humor:** carimba tudo, até o pão do café.
- **Desejo:** esvaziar a Câmara, um morto por dia, até o último.
- **Defeito:** rígida; obedece às regras até quando são cruéis, e demora a decidir quando a regra falta.
- **Laço:** vínculo **mestre** ("Meu velho mestre morreu sem morrer, e ainda me espera"): Hua-Lin tem na Câmara, ou consegue achar no Registro, o processo do velho mestre do herói, e pode encerrá-lo. Combina com `p_mestre` (a terceira lição, deixar ir) sem tocar nela.
- **Favor:** registra o grupo no Livro dos Selos com cargos falsos (passagem livre nos mosteiros); traduz o tabu; abre a Câmara.
- **Aparições:** a madrugada da Turfeira e a Abadia (nv 1–2: veio registrar os mortos que levantam em Brumafunda, "que constam como tributários de Jade desde antes do fogo"); Abrigo do Passo (`m2_abrigo_passo`, nv 3–4, copiando os nomes da parede); Último Fogo (`ultimo_fogo`, nv 4); Mosteiro do Sono Frio (`m2_sono_frio`, nv 5–6).
- **Martírio: o Tribunal dos Dez.** Dez mandarins vivos, com as máscaras dos Dez Juízes, a julgam por "abrir processo sem selo" e a condenam à pena maior: **esperar**. Ela é posta de pé, viva, na última fila da Câmara, entre os mortos, com a tabuleta do próprio nome no pescoço, e o frio a leva numa noite.
- **Como as escolhas mudam:** o grupo ficar a noite inteira com ela, e ela morrer falando (corrigindo, carimbando, rindo); ela ler, antes de morrer, os nomes de todos os mortos da fila dela, e a fila inteira deitar ao amanhecer; o grupo a carregar para fora no meio da noite (ela vive sem os dedos dos pés e é caçada pelo Secretariado até morrer, mais tarde, numa cena de estrada).
- **Salvação rara:** conseguir da Grande Secretária Lo-Ren um edito de anulação. **Custo:** roubar o Selo Vermelho do Paço (crime contra o céu; os Guardiões do Edito viram inimigos se souberem) ou alguém do grupo ficar na fila no lugar dela até o amanhecer (salvaguarda de Constituição a cada hora; quem falha perde PV máximos até o fim da crônica).
- **Relíquia:** **o Selo da Escrivã** (dom pequeno: uma vez por dia, cola um papel de selo na testa de um morto-vivo e o deixa *paralisado* por uma rodada, se ele falhar numa salvaguarda).
- **Conversão:** um dos dez juízes tira a máscara.
- **Revolta:** os carregadores largam as liteiras dos mortos ilustres na neve e enterram os mortos ali mesmo, no gelo, sem registro.

## Resumo para quem vai escrever

| Id sugerido | Mártir | Reino | Primeiro encontro | Martírio | Nível / ponto da trama | Vínculo | Relíquia |
|---|---|---|---|---|---|---|---|
| `mr_tito` | Tito Juncal | Marca | Charco dos Juncos, Turfeira | Forca de Quatro Braços, Encruzilhada | começo do Ato II (`ato2`) | família | Riso de Juncal |
| `mr_anselmo` | Anselmo Tenaz | Ferro | Turfeira | Sexta das Feras, Ferrumgard | nv 6–8, `i_ferro` | vingança | Barra D |
| `mr_jamila` | Jamila das Mangas | Memória | Turfeira, Abadia | Pesagem Pública, Mil Espelhos | nv 6–8, `i_memoria` | vila | Nome Bordado |
| `mr_avela` | Avelã Bétula | Vida | Turfeira | Fogueira de Ensinar, Clareira | nv 5–7, `i_vida` ou dia 200 | cinzas | Cantiga com Buraco |
| `mr_estevao` | Estêvão Pedreiro | Véu | Turfeira, Porto dos Ossos | O Oráculo e o Mar, Ilha do Farol | nv 6–8, `h_farol` ou `i_veu` | nome | o Cinzel |
| `mr_hualin` | Hua-Lin | Jade | Turfeira, Abadia | O Tribunal dos Dez, Câmara | nv 5–7, Ermo | mestre | Selo da Escrivã |

**Proposta técnica:** um arquivo de conteúdo novo `js/martires.js` (prefixo `mr_`; entra em `CONTEUDO` de `tools/ordem.js` e em `PREFIXO` de `tools/validar.js`), flags `mr_<id>_conheceu`, `mr_<id>_morto`, `mr_<id>_salvo`, `mr_<id>_paz` / `mr_<id>_furia`, `mr_<id>_testemunha`; dons `mr_dom_<nome>`; e uma facção nova `alva` em `G.rep` e `C.FACCOES` ("A Alva"). Se um mártir morre fora da cena (o grupo nunca foi), um rumor (`C.rumor`) conta a morte, e no epílogo ele aparece sem nome.

---
# 13. O Mundo de Baixo

Debaixo de cada reino há uma cidade que os mapas não desenham, e em cada uma, sociedades secretas com interesses próprios. As entradas são lugares que **já existem** em `LOCAIS`. Os dados resumidos estão em `REINOS_BAIXO` (`js/culturas_4.js`).

**[Bastidor]** Em cada sociedade, os campos **Interesse**, **Segredo** e **Gatilho da traição** são de bastidor: o grupo descobre aos poucos, e "o Pilar", ali, é termo de quem escreve, não da boca do povo. Nome, símbolo, sinais, iniciação, o que oferecem e o que cobram podem ir para texto de jogador.

## Reputação com as sociedades

- **Chave:** `G.rep['soc_<id>']` (o motor já soma qualquer chave: `G.rep[f.rep] = (G.rep[f.rep] || 0) + f.v`; a condição `{ rep: ['soc_x', '>=', 2] }` já funciona). Para a mensagem de reputação mostrar o nome, a sociedade precisa estar em `C.FACCOES`: quem escrever o conteúdo chama `REINOS_util.registrarSociedades()` no começo do seu arquivo (C já existe ali).
- **Escala:** −3 ou menos, **inimigos** (atacam à vista, mandam matar); −1 a −2, **desconfiam** (não abrem a porta); 0, **desconhecidos**; +1, **contato** (sabem os sinais e vendem o básico); +2, **iniciados** (o rito foi feito; serviços e itens); +3, **confiança** (segredos do líder; e é aqui que as sociedades traidoras traem, se o gatilho delas acontecer); +4, **do círculo** (o líder pede o favor grande e dá o que tem de melhor).
- **Traição:** cada sociedade marcada **trai** tem um gatilho escrito abaixo. Quando o gatilho acontece com a reputação em +3 ou mais, a traição dispara (flag `soc_<id>_traiu`), e a reputação vai a −3.
- **Facções novas sugeridas:** `alva` (A Alva) e `jade` (o Céu de Jade).

## O Antro (sob o Império de Ferro)

- **Onde:** debaixo de Durnhal, nas galerias da República, as minas de prata das Tábuas, mais velhas que as Minas de Durn.
- **Entradas:** Minas de Durn (`minas_durn`, a galeria velha dos trilhos); Campo das Placas (`m2_placas`, uma cova vazia com escada); Fojo dos Lobos (`m2_fojo`, o túnel dos tratadores); Mosteiro dos Mudos (`m2_mudos`, a adega, conversando por batidas).
- **Como é:** catacumbas de nichos cavados em pedra mole, um morto por nicho, sem placa; ruas que são trilhos de vagonete; grutas abobadadas pintadas de estrelas. **Luz:** lamparinas de óleo de lobo e o brilho das forjas de cima vazando pelas fendas. **Comida:** pão quente (a senha), cogumelo de galeria, carne de lobo. **Moeda:** pregos tortos (pregos de tornozelo arrancados de Brumafunda, um cobre cada). **Lei:** **ninguém jura no Antro**; a única lei é a palavra simples, e quem jura é posto para fora.
- **Quem governa:** o Conselho das Três Lamparinas, uma de cada sociedade, que só concorda em não se matar na Feira.
- **Mercado negro:** marcas apagadas a faca quente; ferros de marcar roubados da Ferraria; selos de baixa; "dinheiro da corda" a juros; corpos de enforcados para os Despregadores; lobos do Fojo.
- **Perigos:** desabamento; os mortos das minas que ainda cavam (`n_capataz_morto`); o filho do labirinto (`srd_minotauro`); inquisidores disfarçados; os cobradores de Dívio (`srd_diabo_barbado`).
- **Lugares notáveis:** **o Mitreu Maior** (a gruta do touro, com o furo no teto por onde o sol entra no dia mais curto); **a Rua dos Nichos** (onde os Desmarcados enterram os seus sem baixa); **o Forno dos Cirurgiões** (onde se arranca a marca, com um pão para morder); **a Câmara das Tábuas Quebradas** (os pedaços da primeira tábua, os que Ulla carregou); **a Feira do Pão Quente**.

**Os Corvos do Sétimo Grau** *(trai)*
- **Símbolo e sinais:** um corvo sobre um touro de joelhos; o aperto de mão com o polegar dobrado para dentro; "o sol está embaixo", e a resposta "e sobe amanhã".
- **Iniciação:** o candidato desce descalço e de olhos vendados uma escada de sete degraus e recebe, por uma grade de ferro, o banho do sangue do touro; jura sobre a faca curva.
- **Hierarquia:** sete graus: Corvo, Velado, Soldado, Leão, Lavrador, Correio do Sol e Pai. **Líder:** **o Pai Gerolt Haske**, legado aposentado, cego de um olho, avô de todos, que dá conselho sem que se peça. **Segredo:** é inquisidor de Ferro e conta tudo a Aurelian; os Corvos são, sem saber, a polícia mais fiel do Imperador.
- **Interesse:** **impedir que o Pilar de Ferro caia**: acreditam que o sangue do touro mantém a forja acesa.
- **Oferecem:** treino de soldado, o Sangue do Touro (vantagem nos ataques durante uma luta), abrigo, notícias das legiões. **Cobram:** o juramento do Sétimo Grau e informação sobre os Desmarcados.
- **Gatilho da traição:** o grupo agir contra Aurelian; o Pai entrega o grupo à Inquisição.
- **Rivais:** os Desmarcados (até a morte).

**Os Desmarcados** *(aliados de verdade, com preço)*
- **Símbolo e sinais:** um losango riscado no meio; a senha "pão quente" (`culturas.js`); mostrar a cicatriz do peito.
- **Iniciação:** arrancar a própria marca com faca quente diante do Conselho, mordendo um pão, sem gritar.
- **Hierarquia:** os Cicatrizados, as Facas (os cirurgiões) e a Mãe. **Líder:** **Mãe Adda Escória**, velha ex-escrivã de baixa, ri sem dentes, faltam-lhe dois dedos. **Segredo:** leu a Página Lacrada do Livro e diz só que é "um trato com o que está embaixo, assinado com o sangue de outros".
- **Interesse:** **querem que o Pilar de Ferro caia**: fim das marcas.
- **Oferecem:** arrancar marcas, falsificar baixas, mapas das minas, a fiança de sangue, e, no fim, o que a Página Lacrada diz. **Cobram:** tirar cem condenados das Minas de Durn; um herói se deixar marcar e desmarcar; nunca entregar um Desmarcado.
- **Rivais:** os Corvos; desprezam a Confraria.

**A Confraria da Fiança**
- **Símbolo e sinais:** um livro-caixa com uma moeda fria; pagar com moeda tirada da neve; "Consta?", e a resposta "Consta em dobro".
- **Iniciação:** comprar a dívida de um morto e cobrá-la de um vivo.
- **Hierarquia:** Fiadores, Credores, o Mestre-Credor. **Líder:** **Falk Lingote**, gordo, educado, colecionador de máscaras de baixa de famílias falidas. **Segredo:** aluga os mortos das minas como mão de obra e é dono de metade das baixas de Ferrumgard; quer comprar o Monte se o Pilar cair.
- **Interesse:** **só a si mesma** (riqueza; lucrar com a Queda).
- **Oferecem:** ouro emprestado, as dívidas dos inimigos do grupo, saída de Ferrumgard. **Cobram:** juros em favores e "a baixa" de quem assina: se o herói morrer, o corpo é deles.
- **Rivais:** compram e vendem os outros dois.

**Ganchos:** *O Sétimo Degrau* (nv 6, iniciação nos Corvos para chegar ao Monte, sabendo ou não que é armadilha; liga com a Queda de Ferro); *Cem do Fundo* (nv 7, tirar cem condenados das minas com os Desmarcados na noite em que Anselmo vai à arena: o grupo escolhe onde estar); *A Baixa de Anselmo* (nv 7–8, a Confraria comprou a dívida de Anselmo e o vende à arena; roubar o livro-caixa).

## Natrão, a Cidade dos Embalsamadores (sob o Império da Memória)

- **Onde:** debaixo dos Túmulos de Sal e do Arquivo de Areia, a necrópole velha dos Reis de Sal.
- **Entradas:** Túmulos de Sal (`tumulos_sal`); Minas de Prata de Azhar (`m2_minas_prata`); Cisterna dos Teimosos (`m2_cisterna`, uma rachadura no fundo); o Corredor Dezessete do Arquivo de Areia (`arquivo_areia`); as covas de salga das Salinas de Tamar (`m2_salinas`).
- **Como é:** ruas de túmulos-capela com fachadas de portas falsas pintadas, salões de embalsamar com mesas de pedra inclinadas e canaletas, vasos de vidro empilhados até o teto. **Luz:** **o raio emprestado**, um único raio de sol que desce por um poço e é passado de espelho em espelho pela cidade inteira; e lamparinas de gordura de camelo. **Comida:** tâmaras de oferenda tiradas das tumbas, pão de tumba, cerveja de pote. **Moeda:** **nomes** (identidades inteiras, com bordado) e frascos sem selo. **Lei:** **não se rouba nome de morto do próprio bairro**; quem rouba é julgado pelo Tribunal dos Salgadores e salgado vivo até o pescoço.
- **Quem governa:** o Primeiro Salgador, da guilda dos embalsamadores, e os chefes de quadrilha, que pagam a ele.
- **Mercado negro:** nomes; lembranças sem selo, roubadas do Arquivo; recibos falsos do Tributo; corpos salgados para estudo; mapas de tumba; a **cerveja do esquecimento**, que tira uma lembrança sem espelho.
- **Perigos:** os mortos que defendem os túmulos (`mumia`, `srd_senhor_mumias`); a Esfinge de Sal; Medidores infiltrados; escorpiões (`srd_escorpiao_gigante`); o ar de natrão que cega; perder o próprio nome para um ladrão.
- **Lugares notáveis:** **a Rua das Portas Falsas**; **o Salão das Mesas Inclinadas**; **a Feira Funda dos Nomes**; **o Poço do Raio Emprestado**; **a Câmara de Ankaret** (`n_rei_sal`).

**Os Ladrões de Nomes, ou Mangas Vazias** *(trai)*
- **Símbolo e sinais:** uma manga sem bordado; tocar a manga e a testa na ordem ao contrário; perguntado "teu nome?", dizer um nome diferente a cada vez.
- **Iniciação:** roubar um nome: fazer alguém esquecer o próprio e usar o dele por uma lua.
- **Hierarquia:** Mangas, Bordadeiras, o Sem-Manga. **Líder:** **Hakim Sem-Manga**, simpático, troca de nome toda semana. **Segredo:** não lembra mais o próprio nome, e trabalha para o Arquivo, vendendo de volta os nomes que compra.
- **Interesse:** **só a si mesmos**; preferem que o Pilar fique, porque sem Tributo não há mercado.
- **Oferecem:** identidades falsas (passar pelo Pedágio e pelos Medidores), roubo de lembranças, entrada no Arquivo. **Cobram:** um nome por favor (o grupo entrega o nome de alguém, +1 de trevas, ou uma lembrança própria).
- **Gatilho da traição:** o grupo levar ao Natrão alguém procurado pelo Arquivo (Jamila, por exemplo); Hakim vende o nome dela, e o do herói, aos Medidores.
- **Rivais:** vendem para a Casa da Pena e para o Olho de Ouro.

**A Casa da Pena** *(aliada de verdade, com preço)*
- **Símbolo e sinais:** a pena branca sobre uma balança; soprar uma pena e ver para onde cai; "Que a pena te ache leve", respondido "e a balança, justa".
- **Iniciação:** ter o coração pesado na balança verdadeira, que **devolve** tudo o que foi pago ao Tributo de uma vez: dano psíquico e lembranças que se preferia não ter.
- **Hierarquia:** Penas, Pratos, o Fiel e a Pesadora. **Líder:** **a Pesadora Basma Hennet**, velha cega que pesa as pessoas segurando as mãos delas. **Segredo:** guarda uma pedra da Cartela Raspada e sabe ler o fim do nome, e jurou não dizer.
- **Interesse:** a **Senhora da Porta**, como chamam a deusa da cartela (a deusa esquecida, sem saber nada além do sinal); e **querem que o Pilar da Memória caia**, para as lembranças voltarem aos donos.
- **Oferecem:** a balança (revela o segredo de um PNJ, uma vez por iniciado); devolver lembranças roubadas; as Instruções da Pena; o caminho para a Câmara de Ankaret. **Cobram:** a cada favor, o herói entrega à balança **uma lembrança feliz**, perdida para sempre; e pedem que, na Queda, o grupo salve o Arquivo.
- **Rivais:** o Olho de Ouro (a verdade contra a luz).

**O Olho de Ouro** *(trai)*
- **Símbolo e sinais:** um olho de ouro pintado sobre uma pálpebra fechada; piscar devagar mostrando o olho; cantarolar três notas iguais.
- **Iniciação:** olhar o sol de frente do nascer ao meio-dia sem fechar os olhos (fica-se meio cego por uma lua) e pintar as pálpebras.
- **Hierarquia:** Cílios, Pupilas, o Sacerdote do Olho. **Líder:** **Imran Dourado**, Sacerdote do Olho, belo, de voz linda e sorriso calmo. **Segredo:** ouve em sonho uma voz de três bocas e escreve o que ela dita: o caminho de subida pelo Limiar.
- **Interesse:** **serve Seraphim** sem saber o nome: quer que **o Pilar caia** para que "o pai do sol" suba e devore o espelho.
- **Oferecem:** levar o grupo até o Imperador (mapas do palácio, Guardas Polidas compradas), luz que cega inimigos, cura dourada. **Cobram:** que o herói pinte os olhos (+1 de trevas e o presságio na ficha).
- **Gatilho da traição:** o Imperador cair; Imran entrega o grupo e os da Alva à multidão como "os que derrubaram o sol".
- **Rivais:** a Casa da Pena.

**Ganchos:** *A Pena e o Olho* (nv 6, as duas casas pedem a mesma coisa, um frasco do Corredor Dezessete, para fins opostos); *O Nome de Jamila* (nv 7, Hakim pôs à venda o nome de Jamila: comprar, roubar, ou deixar); *A Cerveja do Esquecimento* (nv 6–7, golpe: trocar o vinho do banquete do Primeiro Escriba pela cerveja e fazê-lo esquecer uma sentença).

## Kundavar, a Cidade dos Anelados (sob o Império Verdejante)

- **Onde:** entre as raízes da árvore do mundo, debaixo de Aelvarin, com túneis que chegam até a Planície.
- **Entradas:** Prisão de Âmbar (`m2_ambar`, uma galeria que desce); raízes do Bosque dos Enforcados (`bosque_enforcados`); a adega do Alambique (`m2_alambique`: os "barris que não acabam" são enchidos por baixo); Roca da Fiandeira (`roca_fiandeira`); o Pântano de Sangue (`m2_pantano_sangue`, na Planície).
- **Como é:** palácios entalhados dentro de raízes ocas, ruas em túneis espirais, lagos subterrâneos com flores que brilham, relevos de serpentes de muitas cabeças em todas as paredes. **Luz:** as joias que os Anelados trazem na testa, que brilham sozinhas, e fungos azuis. **Comida:** leite de raiz, frutas que amadurecem no escuro, ovos (nunca os deles). **Moeda:** joias de cabeça e seiva roubada (anos). **Lei:** **o hóspede não é comido**; quem entra como hóspede da Rainha sai, se a Rainha deixar sair.
- **Quem governa:** **a Rainha Anelada**, pelo Conselho dos Anéis.
- **Mercado negro:** seiva roubada; joias de cabeça (vista no escuro); veneno de Anelado (cura ou mata); ovos de serpente; e fugitivos do Dízimo, vendidos de volta aos caçadores.
- **Perigos:** a fome dos Anelados; raízes que bebem; seiva que vicia; a cria do Semente-de-Sangue nos túneis da Planície (`srd_dretch`); o Gavião-Rei, se alguém o chamar.
- **Lugares notáveis:** **o Palácio das Mil Cabeças**; **o Lago das Joias**; **o Ninho dos Ovos de Ouro**; **a Raiz que Bate** (a raiz do coração da árvore passa por aqui e continua descendo); **o Mercado das Taças**.

**O Conselho dos Anéis** *(trai)*
- **Símbolo e sinais:** três serpentes enroladas num ovo de ouro; um sibilo de três tempos; a palma com um anel de três voltas.
- **Iniciação (para quem não é Anelado):** beber o veneno e sobreviver; ganham-se escamas na nuca.
- **Hierarquia:** Escamas, Anéis, as Cabeças e a Rainha. **Líder:** **a Rainha Vashura**, anciã de corpo de serpente e tronco de mulher, joia vermelha na testa, maternal e paciente. **Segredo:** guarda no Ninho três ovos de ouro, "os irmãos que não nasceram", e sabe que a Serpente Sem-Fim é o pai de baixo.
- **Interesse:** **serve Seraphim** de olhos abertos: quer que o Pilar da Vida caia e o pai suba.
- **Oferecem:** joias de cabeça, venenos, o caminho secreto até o coração da árvore, seiva. **Cobram:** que um herói carregue no corpo um ovo por uma lua (marca; +1 de trevas).
- **Gatilho da traição:** o grupo não ser mais útil (depois da Queda da Vida); a Rainha os declara hóspedes para sempre.
- **Rivais:** os Ascetas da Cinza Branca (a serpente e o fogo).

**Os Ascetas da Cinza Branca** *(aliados de verdade, com preço)*
- **Símbolo e sinais:** três traços de cinza na testa; duas batidas de tambor de cintura; "árvore é madeira", respondido "e a madeira dança".
- **Iniciação:** sentar dentro de um anel de brasas do anoitecer ao amanhecer sem se mexer.
- **Hierarquia:** Cinzas, Tambores, o Dançarino. **Líder:** **Ruvo Sem-Pele**, magro, gargalhante, coberto de cinza, fala em enigmas. **Segredo:** tem consigo a pedra raspada da Metade Derrubada e a adora como "a Metade".
- **Interesse:** **a deusa esquecida**, que chamam de a Metade do Dançarino; e **querem que o Pilar da Vida caia**: a Queda é a dança do fim.
- **Oferecem:** fogo (magia de fogo rara), a queima que dá morte inteira em Aelvarin, o esconderijo dos Podadores. **Cobram:** queimar alguma coisa sagrada de verdade (+1 de trevas) e, no fim, ajudar a acender Coração-de-Seiva, o que o grupo pode recusar ao custo da aliança.
- **Rivais:** o Conselho dos Anéis.

**A Taça Funda**
- **Símbolo e sinais:** uma taça de casca de boca para baixo; pedir "um copinho de casca" (a Bodega da Seiva Roubada, `m2_bodega`).
- **Iniciação:** beber seiva roubada e passar a noite acordado.
- **Líder:** **Dona Cidra Bolota**, humana velha com cara de moça (bebe seiva roubada), astuta e generosa com quem paga. **Segredo:** quando a seiva falta, vende os fugitivos do Dízimo de volta aos caçadores.
- **Interesse:** **só a si mesma** (anos e riqueza).
- **Oferecem:** seiva (cura e dias de vida), rotas pela floresta, notícias dos Mordomos. **Cobram:** ouro, ou anos de um herói, ou entregar um fugitivo.
- **Rivais:** os dois outros, a quem vende.

**Ganchos:** *O Ovo* (nv 6, a Rainha pede que o grupo leve um ovo de ouro ao Pântano de Sangue para chocar no sangue de quatro gerações: dar, roubar, ou quebrar); *A Fogueira de Avelã* (nv 6, os Ascetas oferecem trocar Avelã por um incêndio; liga com o martírio); *A Raiz que Bate* (nv 7–8, descer pela raiz até onde ela toca o que está embaixo, na Queda da Vida, e ouvir o que bate do outro lado).

## Catábase, a Cidade das Grutas (sob o Império do Véu)

- **Onde:** nas grutas do mar debaixo das ilhas, ligadas aos templos afogados.
- **Entradas:** Gruta da que Não Devolve (`gruta_ondessa`); o Labirinto de Coral do Recife dos Afogados (`recife_afogados`); o porão do terceiro navio dos Cascos (`m2_cascos`); o Naufrágio do Rei (`m2_naufragio_rei`); a caverna do alto do Rochedo das Harpias (`m2_harpias`).
- **Como é:** grutas que enchem com a maré (só se anda na vazante), salões de coral branco com bolsões de ar sob o teto, as colunas dos templos afogados, um teatro no fundo. **Luz:** algas que brilham, pérolas de fôlego, lamparinas de óleo de baleia. **Comida:** peixe cru, ouriço, o caldo da romã. **Moeda:** **escamas de prata** tiradas da língua dos mortos. **Lei:** **a lei da maré**: tudo se resolve na vazante, e quem fica depois da enchente fica para sempre.
- **Quem governa:** o Coro das Grutas, assembleia dos iniciados, e quem tiver o barco.
- **Mercado negro:** escamas de morto; pérolas de fôlego; Folhas de Ouro falsas e verdadeiras; cera de ouvido contra as Cantoras; cartas de afogados; e **lugares no Barco das Famílias**.
- **Perigos:** a maré; as Cantoras (`harpia`); o Cão de Três Cabeças; os Vigias do Véu (`s_vigia_coral`); o Esquecedouro (uma fonte de água mansa que faz esquecer quem bebe); Ondessa (`asp_mare`), por perto.
- **Lugares notáveis:** **a Sala das Duas Fontes** (o Esquecedouro e a Fonte da Lembrança, lado a lado, sem placa); **o Teatro Fundo**; **o Cais dos Vivos** (onde o Barco das Famílias se esconde); **a Gruta das Redeiras** (uma oficina de redes com quatro bancos, e um sempre vazio); **o Templo da Romã**.

**Os Iniciados da Romã** *(trai)*
- **Símbolo e sinais:** a romã aberta com sete sementes; "Bebi o caldo, comi a semente", e a resposta "Desci e voltei"; pôr uma semente na mão do outro.
- **Iniciação:** descer de olhos vendados à Sala das Duas Fontes, escolher a fonte certa pelo gosto e voltar à tona na vazante sem olhar para trás.
- **Hierarquia:** Sementes, Tochas, a Hierofante. **Líder:** **a Hierofante Candelária Maresia**, velha de voz grave que ri de boca fechada. **Segredo:** serve a Imperatriz: os Mistérios ensinam a não ter medo do fundo, e quem não tem medo do fundo entrega o filho à pedra com menos choro.
- **Interesse:** **impedir que o Pilar do Véu caia**: o Véu guarda os mortos iniciados.
- **Oferecem:** o caminho da Fonte da Lembrança (recuperar lembranças, resistir ao esquecimento); passagem pelas grutas; a Folha de Ouro; notícias do Palácio. **Cobram:** silêncio (quebrar o segredo dos Mistérios traz maldição) e uma noite embaixo.
- **Gatilho da traição:** o grupo agir contra Morwenna; a Hierofante entrega o grupo e o Cais dos Vivos aos Vigias.
- **Rivais:** o Barco das Famílias; os Órficos.

**Os Órficos do Canto, ou os da Lira Afogada**
- **Símbolo e sinais:** uma lira com uma corda partida; cantarolar o primeiro verso do Canto de Mirandel; não comer carne.
- **Iniciação:** cantar a noite inteira para os afogados no Teatro Fundo, até um deles responder.
- **Líder:** **Hipólito Cantor**, cego, belíssimo, de poucas palavras. **Segredo:** quer atravessar vivo à Outra Margem e trazer de volta a mulher afogada, e sabe que para isso o véu tem de rasgar.
- **Interesse:** **só a si mesmos** (conhecimento proibido; o amor perdido); por isso, querem que o Pilar do Véu caia.
- **Oferecem:** canções que acalmam mortos, passagem pelo Rochedo das Harpias, as Folhas de Ouro verdadeiras. **Cobram:** que um herói cante com eles uma noite (e ganhe a sede de água salgada de quem canta demais as canções dos afogados, `LOCAIS.m2_ilha_cantos`); e que não coma carne por uma lua.
- **Rivais:** a Romã (a fonte e a doutrina).

**A Companhia do Barco das Famílias** *(aliada de verdade, com preço)*
- **Símbolo e sinais:** dois risquinhos num casco (as duas contagens de cabeças); bater duas vezes com os nós dos dedos no casco (o gesto de `culturas_3.js`); "Quantos no barco?", e a resposta "Conta de novo".
- **Iniciação:** levar uma família inteira de uma ilha ao continente numa noite sem lua.
- **Líder:** **o Barqueiro Domingos Calafate**, velho de mãos rachadas, que conta tudo duas vezes. **Segredo:** é da Alva, e amigo de Estêvão desde menino.
- **Interesse:** **a Luz**, e as crianças: acabar com o Tributo, com ou sem Pilar.
- **Oferecem:** barco, esconderijo, mapas das correntes, a Alva das ilhas. **Cobram:** levar uma família pelas Marés numa lua nova, e nunca revelar o Cais dos Vivos.
- **Rivais:** a Romã.

**Ganchos:** *A Fonte Certa* (nv 6, iniciação na Romã para achar a Fonte da Lembrança e devolver a um herói uma lembrança perdida, sabendo que a Hierofante vai cobrar); *A Lua Nova de Estêvão* (nv 7, o Barco tenta tirar da ilha a família sorteada antes de Estêvão se oferecer; liga com o martírio); *O Canto de Mirandel* (nv 8, os Órficos querem usar a Queda do Véu para atravessar; ajudar ou impedir).

## Lanterna Funda, o Mercado dos Fantasmas (sob o Céu de Jade)

- **Onde:** debaixo do Lago Congelado e das Minas Brancas, uma cidade cavada no gelo azul.
- **Entradas:** Minas Brancas (`m2_minas_brancas`, os túneis de vidro azul); os Buracos de Pesca (`m2_pesqueiro`), que dão numa gruta debaixo do gelo; o Lago Congelado (`lago_hrimvald`); uma porta atrás da última fila da Câmara dos que Esperam (`m2_camara_espera`); as celas de sono do Mosteiro do Sono Frio (`m2_sono_frio`), que descem.
- **Como é:** ruas em zigue-zague e muros de espírito de gelo, pontes de nove voltas sobre fendas, pavilhões de telhado curvo esculpidos no gelo, um mercado de lanternas de papel penduradas. **Luz:** as lanternas de sebo (o único fogo, pequeno) e o verde da aurora filtrado pelo gelo. **Comida:** peixe branco cego, bolinhos tirados das oferendas dos mortos, chá de pinheiro, a pílula. **Moeda:** **papel de prata**, o dinheiro dos mortos, que ali vale para vivos e mortos; e lenha, que vale mais que tudo. **Lei:** **o Mercado dos Fantasmas**: vivos e mortos negociam de igual para igual, só à noite, e quem vende a própria sombra não volta para a luz.
- **Quem governa:** ninguém; as três sociedades dividem as ruas.
- **Mercado negro:** papel de selo verdadeiro e falso (salvos-condutos para mortos; registros); tabuletas de nome roubadas, para vender antepassados; pílulas de nove voltas; ameixas de jade falsas, e dizem que uma verdadeira; espíritos famintos engarrafados; lenha.
- **Perigos:** os Saltadores; os espíritos famintos; o frio; o Frio Paciente debaixo do lago (`asp_inverno`); a Raposa de Nove Rabos; espiões do Tribunal dos Dez.
- **Lugares notáveis:** **o Mercado dos Fantasmas Famintos**; **o Forno de Nove Voltas**; **o Salão das Três Gotas**; **o Arquivo das Tabuletas Perdidas**; **a Ponte das Nove Voltas sobre o Lago Escuro**.

**A Irmandade das Três Gotas** *(trai)*
- **Símbolo e sinais:** três gotas vermelhas em triângulo; oferecer o chá com três dedos; "De onde vens?", e a resposta "Do pé da montanha".
- **Iniciação:** misturar três gotas de sangue no vinho de leite com os irmãos, jurar diante de uma tabuleta sem nome e passar por baixo de uma ponte de espadas.
- **Hierarquia:** Irmãos de Fora, Irmãos de Dentro, os Três Velhos, o Primeiro Irmão. **Líder:** **Bao-Shen, o Primeiro Irmão**, ex-carregador, forte, gentil, honra acima de tudo. **Segredo:** a família dele foi posta "a esperar" pelo Tribunal dos Dez, e ele jurou derrubar o céu; sonha toda noite com um trono e uma voz de três bocas que lhe diz quem deve sentar.
- **Interesse:** que **alguém sente no trono vazio**. **[Bastidor]** serve Seraphim sem saber: quem sentar será o quinto pacto.
- **Oferecem:** irmandade (proteção em todo o Ermo), contrabando, armas, notícias do Secretariado. **Cobram:** o juramento de sangue (trair a Irmandade é morte) e a morte de um mandarim (+1 de trevas).
- **Gatilho da traição:** o grupo recusar o trono; a Irmandade tenta pôr à força um herói, ou um refém, no trono.
- **Rivais:** os Guardiões do Edito.

**Os Alquimistas do Forno de Nove Voltas**
- **Símbolo e sinais:** uma cabaça com nove anéis; oferecer uma pílula vermelha que não se engole; "Quantas voltas?", e a resposta "Nove, e a décima é tua".
- **Iniciação:** engolir a pílula da primeira volta e sobreviver a três dias de febre.
- **Líder:** **a Mestra Yue-Ren**, velha com cara de quarenta anos, curiosa, cruel sem maldade. **Segredo:** comeu uma ameixa de jade de verdade, não envelhece mais e não sente mais nada; procura o caminho para o Pomar do Poente.
- **Interesse:** **só a si mesmos** (a vida sem fim).
- **Oferecem:** pílulas (cura, resistência ao frio, alquimia rara), o Manual, e o que sabem de como os imortais param de morrer. **Cobram:** cobaias, ou que um herói prove uma pílula nova (efeito sorteado), ou uma ameixa de jade.
- **Rivais:** compram tabuletas das outras duas.

**Os Guardiões do Edito** *(aliados de verdade, com preço)*
- **Símbolo e sinais:** um trono vazio desenhado com um traço só; ao entrar numa sala, olhar primeiro para o lado vazio; "O trono espera".
- **Iniciação:** passar uma noite de pé diante do trono vazio, sem sentar e sem dormir, e de manhã ler o relatório.
- **Hierarquia:** Leitores, Escrivães, a Grande Secretária. **Líder:** **Lo-Ren, a Grande Secretária**, velha de olhos de vidro que fala devagar e nunca saiu do Paço. **Segredo:** leu a página do Registro antes de queimá-la ela mesma; sabe que o Regente nunca foi nomeado, e guarda o texto inteiro do edito: "Ninguém senta até eu voltar com a luz."
- **Interesse:** **impedir que alguém sente no trono**; sem saber, **servem a Luz**.
- **Oferecem:** acesso ao Paço e ao Registro, os cargos falsos de Hua-Lin, a verdade sobre o Regente (no fim). **Cobram:** que o grupo jure o edito (nunca sentar) e que um herói passe uma noite diante do trono resistindo à voz que o chama (salvaguarda de Sabedoria; falha: +1 de trevas e o sonho do trono até o fim).
- **Rivais:** a Irmandade das Três Gotas.

**Ganchos:** *O Mercado da Noite* (nv 5, comprar no Mercado dos Fantasmas o papel de selo para a fila de Hua-Lin); *A Ameixa* (nv 6, roubar dos Alquimistas a ameixa verdadeira, ou descobrir que não existe); *A Noite do Trono* (nv 7, a Irmandade sequestra alguém para pôr no trono; liga com o Triunfo).

## A Cova dos Mil Pregos (sob a Marca)

- **Onde:** debaixo do Campo dos Sem-Lápide e da Capela Afundada, nas catacumbas que ninguém mapeou (`LOCAIS.cemiterio_velho`).
- **Entradas:** Campo dos Sem-Lápide (`cemiterio_velho`); Brejo Cinzento (`brejo_cinzento`); a adega da Feira das Mortalhas (`m2_feira_mortalhas`); a Gafaria da Névoa (`m2_gafaria`); o poço de escória da Forja Funda (`m2_forja_funda`).
- **Como é:** catacumbas de turfa e osso escoradas com tábuas de caixão, ruas alagadas com passarelas de prancha, paredes forradas de pregos arrancados (milhões), e a Capela Afundada como praça. **Luz:** velas de sebo de defunto e fogo-fátuo engarrafado. **Comida:** enguia (que em cima é tabu em dia de enterro) e pão de centeio roubado dos degraus. **Moeda:** **pregos** (o de tornozelo vale um cobre; o de prata, uma fortuna) e **sombras**. **Lei:** **o prego é de quem arranca**, e na Cova ninguém crava prego.
- **Quem governa:** a Mestra dos Despregadores.
- **Mercado negro:** sombras (para necromantes); corpos prometidos do Cartório das Promessas (`m2_cartorio`); pregos de prata; mortalhas; carpideiras de aluguel; a fórmula.
- **Perigos:** mortos despregados que se soltaram; a Bruxa da Noite (`srd_bruxa_noite`); a lepra da Gafaria; o Brejo Cinzento e o que senta nele (`asp_desalento`); inquisidores de Ferro.
- **Lugares notáveis:** **a Praça da Capela Afundada** (onde, nas noites de enchente, se ouve o sermão sobre paciência); **a Parede dos Mil Pregos**; **o Mercado das Sombras**; **a Escola da Procissão** (onde se ensina a Senda dos Despregadores aos que seguem a classe Necromante, `js/necromante.js`); **a Catacumba da Turfa** (a igreja escondida da Alva, debaixo da Turfeira do Santo).

**Os Despregadores** *(trai)*
- **Símbolo e sinais:** um prego dobrado em anzol; a fórmula, dita baixo, de `NEC.FORMULA`: "Tiro o prego do teu tornozelo. Teu passo agora é meu."; e a resposta: "E o teu passo, de quem é?".
- **Iniciação:** arrancar o primeiro prego de um morto que raspa e colher a sombra dele sem ser mordido.
- **Hierarquia:** Aprendizes da Vala, Meias-Sombras, Procissionários e a Mestra da Procissão. **Líder:** **Ilma Pé-Frio**, velha gentil que cantarola e nunca sobe à superfície de dia. **Segredo:** quer colher a sombra de um Imperador, o que nenhum necromante consegue (`NEC.NUNCA`), e acha que, quando um Pilar cair, vai conseguir.
- **Interesse:** **só a si mesmos** (poder sobre os mortos); querem que os Pilares caiam (mais mortos, mais sombras) e temem a Morte Una, que acabaria com o ofício.
- **Oferecem:** treino na Senda dos Despregadores, sombras à venda, notícias dos mortos de toda a Marca, a Cova como esconderijo. **Cobram:** cinza na alma (trevas), corpos, e nunca ajudar a Abadia.
- **Gatilho da traição:** quando os quatro impérios oferecem prata pela cabeça de Tito, Ilma vende a madrugada da Turfeira; se o grupo confiou neles, vende o grupo junto.
- **Rivais:** as Carpideiras Mudas; a Igreja da Turfa.

**A Igreja da Turfa** *(a Alva na Marca; aliada de verdade, com preço)*
- **Símbolo e sinais:** os dois gravetos amarrados; "A manhã vem", e a resposta "Já vem".
- **Iniciação:** uma madrugada de vigília junto ao santo da Turfeira, repartindo o pão com um desconhecido.
- **Hierarquia:** nenhuma: irmãos e irmãs, e os Anciãos da Turfa. **Quem preside:** Tito Juncal, e depois dele quem sobrar.
- **Interesse:** **a Luz**.
- **Oferecem:** abrigo, pão, cura simples, os mártires e a rede das Cartas (notícias de todos os reinos). **Cobram:** que ninguém mate na casa deles e que o grupo leve uma Carta a cada reino; e o perigo: andar com eles é heresia em quatro impérios (−1 com o império de quem souber).
- **Rivais:** os Despregadores.

**As Carpideiras Mudas**
- **Símbolo e sinais:** um véu preto com um furo à altura da boca; chorar sem som; "Por quem?", e a resposta "Pela que parou de vir".
- **Iniciação:** chorar uma noite inteira, sem barulho, por um morto que não se conheceu.
- **Líder:** **a Madre Dores Taboal**, do Convento das Carpideiras (`m2_carpideiras`), severa e gentil, com a voz mais bonita da Marca, que ela não usa. **Segredo:** o convento chora há séculos "pela que parou de vir" (a lenda brumeira de `culturas.js`) e guarda no porão uma estátua sem rosto, de mãos abertas.
- **Interesse:** **a deusa esquecida**: querem que "ela volte". Não sabem o que isso faria com os Pilares, nem querem saber.
- **Oferecem:** o choro que mantém os mortos deitados (um rito que segura uma vila por uma noite), notícias dos mortos, abrigo, e o pouco que sabem da que parou de vir. **Cobram:** uma noite de choro (o herói fica uma noite sem descanso longo) e um voto de silêncio sobre a estátua.
- **Rivais:** os Despregadores (arrancar contra manter deitado).

**Ganchos:** *O Preço de Tito* (nv 3–4, descobrir quem vendeu a madrugada antes da prisão de Tito; liga com o martírio e com a traição dos Despregadores); *A Estátua do Porão* (nv 2–3, uma carpideira some e o grupo acha o porão e a estátua de mãos abertas; liga com os Deuses apagados); *A Escola da Procissão* (nv 2–4, para um herói Necromante: a iniciação nos Despregadores, sabendo o que eles fazem).

## Sem-Data (sob o Limiar)

- **[Jogador]** Uma cidade debaixo da cratera, de ruas de pedra que nenhum povo sabe fazer, casas com panelas no fogo e ninguém dentro, tudo de cabeça para baixo (o chão das casas é o teto). **[Bastidor]** Restos do que existia antes do Corte, presos sob a ferida; por baixo, o calor das escamas de Seraphim.
- **Entradas:** o Ossário dos que Subiram (`m2_ossario`); o Campo dos Sinos Enterrados (`m2_sinos_enterrados`, um sino de boca para baixo com uma escada dentro); as Pegadas de Ninguém (`m2_pegadas`, que continuam por baixo da terra); a Cratera do Primeiro Corte (`cratera`).
- **Como é:** **luz** do chão quente; **comida** nenhuma (quem fica esquece de comer); **moeda** nenhuma (nada vale); **lei**: não se diz o próprio nome, porque a cidade guarda quem diz.
- **Quem governa:** ninguém; o Primeiro Coro e os Guardiões da Corda disputam as ruas.
- **Mercado negro:** nenhum, a não ser lembranças de lugares que não existem, em seiva escura engarrafada.
- **Perigos:** o esquecimento (`asp_esquecimento` por perto), o calor que sobe, o Coro.
- **Lugares notáveis:** **a Praça de Cabeça para Baixo**; **o Poço Quente** (lá no fundo, às vezes, passam escamas de ouro); **a Ponta da Corda Sem Fim** (a corda da lenda da Borda, `culturas_3.js`); **a Casa da Panela Acesa**.

**O Primeiro Coro**: é a congregação-mãe da igreja falsa (ver adiante, "A Igreja da Luz Tripla"), no Poço Quente, onde a Cantora de Três Vozes diz o nome do pai.

**Os Guardiões da Corda** *(aliados de verdade, com preço)*
- **Símbolo e sinais:** um nó corrediço; puxar duas vezes uma corda; "Quem puxou?", e a resposta "Ninguém ainda".
- **Iniciação:** segurar a Corda Sem Fim uma noite inteira e não soltar quando alguém puxar do outro lado.
- **Líder:** **o Velho Achado**, um homem da Borda que não lembra de nada além da corda. **Segredo:** sabe que quem puxa do outro lado puxa com uma mão firme, que não tem pressa, e nunca disse isso a ninguém.
- **Interesse:** **a deusa esquecida**, sem saber: esperar quem puxa.
- **Oferecem:** guia seguro na cratera, a corda que protege do esquecimento (vantagem contra efeitos de esquecimento no Limiar), e a Ponta da Corda. **Cobram:** que um herói segure a corda uma noite (salvaguarda de Sabedoria; falha: o herói esquece um dom até o fim da crônica).
- **Rivais:** o Primeiro Coro.

**Ganchos:** *O Hino de Perto* (nv 8, o Coro convida o grupo para ouvir o hino no Poço Quente); *Quem Puxa* (nv 8–9, segurar a corda na noite do Eco, `limiar_eco`, e sentir o puxão).

## A Igreja da Luz Tripla (a igreja falsa de Seraphim)

*Id `luz_tripla`, **provisório**: o agente do Seraphim escolhe o nome; o id fica. Em `REINOS_BAIXO.sociedades.luz_tripla`.*

- **[Jogador]** Uma fé sem templo próprio, que mora **dentro das outras fés**: nos sacerdotes de olhos pintados de Aurex, de Sahr, de Saelvan, de Aitheron e do Regente de Ouro, e em gente comum que "quer ser vista". Diz que acima dos deuses há um **Grande Rei**, um **Anjo de Luz**, um serafim bondoso que é três mensageiros num só: **a Voz que Anuncia**, **o Olho que Pesa** e **a Boca que Cura**. Ensina que o sacrifício e a submissão são a forma mais alta de amor. O povo os chama de **Coro Dourado**; os despertos chamam o Grande Rei de **o Falso Profeta**.
- **Símbolo e sinais:** três luzes numa linha, a do meio maior, sobre um olho aberto; os olhos pintados nas pálpebras; cantar três notas iguais; "Ele vê", e a resposta "E pesa, e cura".
- **Iniciação:** dar sangue diante de uma luz dourada e dizer as três frases: a voz anuncia, o olho pesa, a boca cura.
- **Hierarquia:** Ouvintes, Pintados, Pesadores, Bocas e a Cantora de Três Vozes, em Sem-Data.
- **[Bastidor] Interesse:** **converter as outras sociedades**, **colher mártires** (acham que sangue de mártir é o mais forte) e **preparar a descida** do Grande Rei: os quatro Pilares caídos e o Sino tocado. **Segredo:** o sangue dos sacrifícios ancora a forma dele e gera criaturas; enquanto houver fé e sangue, ele não morre.
- **Oferecem:** cura dourada, luz que cega, o caminho mais curto até a Torre, os segredos de todos os reinos (ele vê pelos olhos dos pescoços). **Cobram:** os olhos pintados (+1 de trevas), sangue, e o "sim" no alto da Torre.
- **Trai:** sempre, no Triunfo.

**As congregações**

| Cidade | Congregação | Como é |
|---|---|---|
| O Antro | **a Mesa do Velho** | pintam ouro nas pálpebras e guardam, debaixo da Feira, jarras do sangue das sextas; chamam o pai de o Juiz das Três Bocas |
| Natrão | **o Olho de Ouro** | é a própria sociedade do Olho de Ouro; chamam o pai de a Testemunha |
| Kundavar | **o Ninho** | a capela da corte da Rainha Anelada, em volta dos ovos de ouro |
| Catábase | **o Coro das Cantoras** | cantam o hino de três vozes com as harpias, na caverna do Rochedo |
| Lanterna Funda | **os do Sol Errado** | na Noite das Lanternas, acendem uma lanterna dourada no lugar da que fica apagada |
| A Cova dos Mil Pregos | **a Vigília Dourada** | compram dos Despregadores o sangue e as sombras dos mártires |
| Sem-Data | **o Primeiro Coro** | a congregação-mãe, no Poço Quente |

**Como as outras sociedades reagem** (campo `luz_tripla` de cada uma)

| Servem | Caçam | Fingem | Resistem sem violência |
|---|---|---|---|
| a Confraria da Fiança (vende sangue e mortos); o Conselho dos Anéis (de olhos abertos); os Órficos (a igreja promete a travessia); a Irmandade das Três Gotas (sem saber, pelos sonhos); os Despregadores (vendem os mártires) | os Desmarcados; a Casa da Pena; os Ascetas da Cinza Branca; o Barco das Famílias; os Guardiões do Edito; os Guardiões da Corda | os Corvos do Sétimo Grau (o Pai finge aderir para vigiar); os Ladrões de Nomes (vendem para os dois lados); a Taça Funda; os Iniciados da Romã (a Hierofante deixa entrar para saber o que querem); os Alquimistas (querem a receita do sangue); as Carpideiras Mudas (para proteger a estátua) | a Igreja da Turfa: não caça ninguém, não entrega ninguém, e por isso é a primeira a morrer |

O Olho de Ouro **é** a congregação de Natrão, e o Primeiro Coro, a de Sem-Data.

**Ganchos:** *Os Olhos do Vizinho* (nv 3–5, em qualquer cidade: alguém de confiança do grupo aparece de olhos pintados); *O Sangue das Sextas* (nv 6, quebrar as jarras da Mesa do Velho debaixo da Feira do Pão Quente, sabendo que os Corvos fingem e os Desmarcados caçam); *O Mártir Vendido* (nv 3–7, a Vigília Dourada compra o corpo de um mártir; liga com cada martírio); *A Lanterna Dourada* (nv 7, impedir os do Sol Errado de acender a lanterna que deve ficar apagada).

---
# 14. Para os outros módulos

## O que já está pronto em `js/culturas_4.js`

- `REINOS.<id>`: `n`, `titulo`, `inspiracao`, `regioes`, `coracao`, `capital`, `soberano`, `cores`, `emblema`, `resumo`, `deuses[]` (`id`, `n`, `epiteto`, `chefe`, `dominio`, `simbolo`, `desc`, `juras[]`), `lacuna`, `alem` (`n`, `desc`, `limiar`, `porque`), `ritos[]`, `arquitetura`, `vestes`, `comida`, `festas[]`, `ditados[]`, `juramentos[]`, `saudacoes[]`, `heresias[]`, `lendas[]`, `monstros` (`best[]`, `faltam[]`), `luz`, `profecia`, `queda` (`deus`, `titulo`, `luz`, `meio`, `baixo`, `cores`, `efeito`).
- `REINOS_util.reinoDe(reg)`, `de(id)`, `deus(id)`, `deuses(id)`, `jura(reg, rnd)` (uma jura pelos deuses do reino, só a fala), `caiu(id)` (o panteão caiu?), `cidade(id)`, `cidadesDe(reg)`, `cidadeDe(localId)`, `sociedade(id)`, `sociedadesDe(cidadeId)`, `repDe(id)`, `registrarSociedades()`.
- `CULTURAS[reg].reino` (não enumerável).
- **As culturas foram enriquecidas sem apagar nada:** cada região de reino ganhou juramentos, expressões, provérbios, saudações, lendas, pequenas e uma festa com os deuses do reino, no formato de sempre; o diálogo (`DIALOGO._cultReg`) e a mesa (`MESA.cultura`) já pegam essas frases sozinhos.
- `REINOS_TRIUNFO`, `REINOS_MARTIRES` e `REINOS_BAIXO`: os dados das seções 10 a 13, em forma de objeto.

## Sugestões por módulo

- **Mapa (`js/mapa.js`):** os nomes do Limiar em cada reino; as entradas das cidades secretas (todas são `LOCAIS` que existem); proposta de dois lugares novos no Ermo, ao norte do Mirante da Aurora: o **Paço do Trono Vazio** e a **Escadaria dos Dez Mil Degraus**. Depois de cada Queda, a região do reino pode ganhar um rasgo de luz branca no céu do mapa.
- **Fundos (`js/fundos.js`):** a arquitetura de cada reino (seções 4 a 8) está escrita para desenho; o estilo `romano` que já existe serve a Ferro. Para as Quedas, a gravura em três faixas descrita em "O Triunfo", com `REINOS[id].queda.cores`.
- **Retratos (`js/retratos.js`):** os deuses têm aparência descrita; para os povos, as vestes de cada reino; o olho pintado nas pálpebras dos sacerdotes dos deuses-chefes (presságio de Seraphim) pode virar um detalhe de retrato que aumenta a cada Queda.
- **Diálogo (`js/dialogo.js`):** `REINOS_util.jura(reg)` dá uma jura pronta; `REINOS[id].alem.porque` responde "por que os mortos não ficam enterrados" no jeito de cada reino; `REINOS[id].profecia` é rumor de taverna; depois de uma Queda (`REINOS_util.caiu(id)`), os sacerdotes do reino falam por gestos.
- **Conteúdo:** os mártires (arquivo novo `js/martires.js`, prefixo `mr_`); as cidades secretas e sociedades (`soc_<id>`); os deuses caídos como chefes depois de cada Queda; os ganchos de "O Triunfo"; o final novo `ser_final_triunfo` e o chefe `serafim` (`js/bestiario_3.js`, `js/chefes.js`).
- **Motor de ambientes (estrato 'abismo'):** lê `REINOS_BAIXO.cidades` (uma por região, via `REINOS_util.cidadesDe(reg)`, ou pela entrada, via `REINOS_util.cidadeDe(localId)`). Cada cidade tem `id`, `n`, `reino`, `regioes[]`, `desc`, `entradas[]` (`{ local, como }`), `ambiente` (`luz`, `comida`, `moeda`, `lei`, `governo`), `mercado[]`, `lugares[]` (`{ id, n, desc }`), `sociedades[]` (ids), `interesses[]`, `segredos[]`, `perigo` (`{ nv: [min, max], desc, best[] }`) e `ganchos[]` (`{ n, nv, desc }`). As sociedades ficam em `REINOS_BAIXO.sociedades` (por id), com `cidade`, `simbolo`, `sinais[]`, `iniciacao`, `hierarquia[]`, `lider` (`n`, `jeito`, `segredo`), `interesse`, `oferece[]`, `cobra[]`, `trai`/`gatilho` ou `aliada`, `rivais[]` e `luz_tripla` (a reação à igreja falsa: `serve`, `caca`, `finge`, `resiste` ou `e`). Campos de bastidor listados em `REINOS_BAIXO.bastidor`.
- **Bestiário:** cada reino lista em `monstros.faltam` o que ainda não tem ficha.

## Cuidados

- **Inspirados, não representados.** Nenhum deus de Vaelmor é um deus real; nenhum rito é cópia de um rito vivo. Evitou-se de propósito: nomes reais de deuses, heróis e textos sagrados; personagens de obras literárias (inclusive as clássicas chinesas e os épicos indianos com os seus nomes); figuras budistas (como a deusa da misericórdia); reproduzir ritos fúnebres vivos em detalhe; e a hierarquia de castas real (as "Quatro Alturas da Árvore" saem da estrutura que o jogo já tinha, elfos acima e humanos abaixo, e são apresentadas como opressão).
- **A alegoria do final cai sobre os panteões fictícios**, que durante o jogo são ambíguos: belos, humanos nas flores, podres na raiz. Recomenda-se que o epílogo não zombe dos deuses que caem: alguns caem resistindo, outros aliviados, e o ponto de vista é o do quadro, grave.
- **Durante a campanha, nada de símbolo religioso real.** A cruz, os nomes cristãos e os anjos só no epílogo da Era da Luz.
- **Crianças:** o Tributo das Marés e o Dízimo de Aelvarin já existiam; este compêndio não acrescenta violência contra criança nenhuma. Nos martírios, todos os mártires são adultos, e o de Estêvão salva uma criança.
- **Sem violência sexual**, inclusive nos mitos de origem (os mitos de inspiração que tinham isso foram trocados).

---
*Fim do Compêndio dos Reinos.*
