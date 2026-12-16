# A Forja: materiais, confecção e economia

A lógica fica em `js/forja.js`, a tela em `js/forja_2.js` e os materiais em `js/materiais.js` (com as imagens em
`js/acervo_materiais.js`, geradas por `tools/materiais/montar.py`). O teste é `node tools/teste_forja.js`
(`--rapido` para menos amostras, `--tabela` para imprimir a régua de economia).

## O que o jogador faz

1. Junta materiais: no saque (pelo tipo do monstro), na coleta (minas, ruínas, túmulos, recifes), nas lojas e com o
   mascate.
2. Vai a um lugar com forja, ou a um especialista, ou forja no campo com Ferramentas de Ferreiro.
3. Abre **Ofícios → A forja** na tela do lugar, escolhe quem forja (é quem fica com o item), o jeito, o **tipo** (56
   tipos: toda arma e armadura do SRD, o escudo, cajados e focos, ferramentas e utensílios) e os materiais: um metal
   principal (a quantidade mínima é a massa do tipo; cada unidade a mais dá +1 no teste, até +2) e, se quiser, uma
   pedra, uma runa (uma ou duas) e uma coisa mística (uma ou duas).
4. Dá nome (até 40 caracteres) e, se quiser, uma descrição curta (até 200), e **envia uma imagem**. Sem imagem, o
   botão "Forjar" fica bloqueado e a tela diz por quê.
5. A tela mostra antes o resultado, o teto do nível, o tempo, o ouro, o material e a chance de cada teste.

## Onde se forja

| Jeito | O que precisa | Teste | Custo |
|---|---|---|---|
| Na forja do lugar | serviço `ferreiro` no lugar | Força + proficiência + 2 da forja | aluguel 2 po/dia + ofício |
| Com ajuda do especialista | o especialista no lugar | o mesmo, com vantagem se a área for a dele | aluguel + diária do especialista + ofício |
| Encomenda | o especialista no lugar | o especialista rola, com o bônus dele | duas diárias por dia + ofício |
| No campo | Ferramentas de Ferreiro e proficiência | sem o +2 da forja; dias em dobro | só o material; o metal rende um grau abaixo |

Lugares com forja: Cidade dos Mil Espelhos, Ferrumgard, Coração-de-Seiva, Acampamento Rubro, Qasr-Velado, Ferraria
das Marcas, Mercado dos Despojos, Forja Funda.

Proficiência: anões, gnomos, antecedente soldado, ou quem aprendeu o ofício (10 dias e 60 po com Orlo ou Bertolda).

| Especialista | Ofício | Onde | Área | Bônus | Diária | Ensina |
|---|---|---|---|---|---|---|
| Orlo Fole-Negro | pregueiro-mor da Forja Funda | Forja Funda | metal | +6 | 6 po | sim |
| Aulo Brasaterna | armeiro da Forja Imperial | Ferrumgard | metal | +9 | 25 po | |
| Sefet dos Mil Selos | gravadora de runas | Cidade dos Mil Espelhos | runa | +8 | 15 po | |
| Tâmis Cinza-Fria | catador e gravador de runas de fogo | Posto da Brasa (oficina própria) | runa | +6 | 8 po | |
| Ilvara Tolmen | alquimista | Coração-de-Seiva (oficina própria) | místico | +8 | 15 po | |
| Bertolda Três-Dedos | artífice dos despojos | Mercado dos Despojos | artifício | +7 | 10 po | sim |

## O resultado

- **Metal → qualidade:** ferro comum; aço e prata finos (+1 no ataque, sem ser mágico; armadura fina perde a
  desvantagem em Furtividade); ferro-morto e mithral +1; ferro-do-céu +2; coração de estrela +3. A prata faz a arma
  ferir como mágica; o mithral deixa a armadura leve (sem Força mínima e sem barulho).
- **Pedra → efeito menor:** luz (vidro morno: o item ilumina, e os ambientes escuros contam qualquer item com
  `luz: 1` em `PORTA.temLuz`, `js/mundo_adapt.js`, como contam a Lanterna Furta-Fogo), vantagem numa perícia (granada, âmbar, lápis-lazúli, pérola) ou +1 na
  CA contra um tipo de criatura (hematita: feras; obsidiana: elementais; jade: ínferos).
- **Runa → elemento:** numa arma, dano extra (1d4 com uma runa; 1d6 com duas, do 5º nível); em outro item, duas runas
  iguais dão resistência ao elemento.
- **Coisa mística → lore:** cinza de Aspecto (dano extra contra Aspectos), osso de sombra (+1 na CA contra
  mortos-vivos), lágrima de carpideira (radiante contra mortos-vivos), seiva destilada (resistência a necrótico),
  coral negro (necrótico na arma, resistência a frio fora dela), vidro de memória (+1 na CA contra Aspectos). O que é
  sombrio cobra até **+2 de trevas** de quem fica com o item.

### O teto (pelo nível médio do grupo)

| Patamar | Bônus máximo | Dado extra | Poder máximo | Raridade máxima |
|---|---|---|---|---|
| 1º ao 4º | +1 | 1d4 | 3 | incomum |
| 5º ao 8º | +2 | 1d6 | 6 | raro |
| 9º e 10º | +3 | 1d6 | 9 | muito raro |

Armadura +3 é lendária: nunca sai. Pontos de poder (a raridade do SRD): +1 vale 2 (armadura 4), +2 vale 5 (armadura 7),
+3 vale 8; dado extra 1d4 vale 1, 1d6 vale 2; resistência 2; vantagem em perícia 1; CA contra um tipo 1; prata e
fino 0,5; leve 1. Metal melhor que o teto rende só o teto (a tela avisa); opcional que passa do poder é recusado com o
motivo.

### Teste, tempo e falha

- Ferramentas de ferreiro (Força) contra CD pela raridade: 10 (comum de loja), 12, 14, 17, 20.
- Runas e coisas místicas pedem também Arcanismo, contra a CD da raridade do material.
- Tempo: metade da massa (arredondada para cima) + 1 por grau acima do comum + 1 pela runa + 1 pela coisa mística;
  no campo, o dobro. Os dias passam (G.dia) com o que isso traz.
- **Falha:** metade de cada material (arredondada para cima) se perde, os dias passam, aluguel e diária ficam pagos,
  o ofício volta a quem pagou. Não há item. A rolagem não se desfaz (DESFAZER não volta ação com dado).

## Custo e economia

O ouro do ofício completa o **piso**: o item com poder (1 ponto ou mais) nunca custa, somando material e ouro, menos
que **1,5 vez** o preço do mesmo poder na tabela da loja, que é o ágio máximo que o mascate cobra por item mágico
(`MASCATE.CFG.AGIO.magico`). Então nada forjado sai mais barato e igual ou melhor que o mesmo item mágico de loja ou
do mascate. O comum e o fino pagam 75% da tabela. No campo não há ofício: o item nunca vale mais que o material que
entrou nele (o bônus cai até caber).

Valor do mesmo poder na tabela (po): arma, escudo +1/+2/+3 = 500/1.500/5.000; foco +1/+2/+3 = 1.200/3.600/9.000;
armadura +1/+2 = 1.500/4.500; fino +100 (arma, armadura); prata +100; leve +400; dano extra 1d4 250, 1d6 500; contra
um tipo 1d4 400, 1d6 760; resistência 400; vantagem em perícia 300; CA contra um tipo 300.

Vender o item criado: a loja paga metade do valor do material (`$` do item = valor do material); o mascate, 40%.

### Régua medida (grupo de 4, `node tools/teste_forja.js --tabela`)

A renda e a riqueza vêm do mesmo método de `docs/MASCATE.md` (lutas pelo orçamento de encontros, contratos e missões,
55/30/15 do XP). "Material do saque" é o valor médio que os monstros do nível deixam, vendido pela metade, como
fração da renda do nível (sai de uma amostra grande de encontros; varia uns 2 pontos de uma rodada para outra).

| Nível | Renda do nível (po) | Material do saque, vendido | Riqueza do grupo | Espada fina | Melhor espada do patamar | Custo forjado | Mascate cobra | % da riqueza | Dias |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 135 | 0,5% | 119 | 87 | +1 | 773 | 750 | 648% | 2 |
| 2 | 111 | 16,5% | 242 | 87 | +1 | 773 | 750 | 319% | 2 |
| 3 | 389 | 10,8% | 492 | 87 | +1 | 773 | 750 | 157% | 2 |
| 4 | 870 | 9,2% | 1.122 | 87 | +1 | 773 | 750 | 69% | 2 |
| 5 | 1.686 | 12,6% | 2.400 | 87 | +2 | 2.273 | 2.250 | 95% | 3 |
| 6 | 1.805 | 14,7% | 4.145 | 87 | +2 | 2.273 | 2.250 | 55% | 3 |
| 7 | 1.907 | 18,3% | 6.001 | 87 | +2 | 2.273 | 2.250 | 38% | 3 |
| 8 | 2.685 | 17,0% | 8.297 | 87 | +2 | 2.273 | 2.250 | 27% | 3 |
| 9 | 3.665 | 13,3% | 11.472 | 87 | +3 | 7.523 | 7.500 | 66% | 5 |
| 10 | 4.973 | 10,5% | 15.790 | 87 | +3 | 7.523 | 7.500 | 48% | 5 |

O teste garante: material do saque até 25% da renda de cada nível; a espada forjada nunca abaixo do preço do mascate;
o +1 até o 3º nível custa metade ou mais da riqueza (não é atalho); do 5º em diante o item do patamar cabe na
riqueza. Também confere, item a item, os mágicos de loja e do mascate que a forja consegue igualar (Lâmina do
Juramento, Escudo de Ferrumgard, Arco da Seiva, Machado do Degelo, Cimitarra de Brasa, Rapieira de Coral Negro,
Tridente das Marés, Placas do Cavaleiro Afogado, Lanterna de Almas, Amuleto dos Ecos, Manto do Degelo, Olho de Vidro),
nos três jeitos pagos, e milhares de combinações ao acaso.

Monstro de ND abaixo de 1 tem a chance de material reduzida na proporção do ND (mínimo um quarto), para o material
não inflar a renda dos primeiros níveis.

## Materiais e onde se acham

| Material | Grupo | Raridade | po | Efeito | Sombrio | Onde |
|---|---|---|---|---|---|---|
| Lingote de Ferro | metal | comum | 2 | comum | | coleta (Minas de Durn, Minas Brancas, Campo das Mil Espadas, Torre do Norte, Portão dos Quatro Selos, Forja Funda), saque, lojas, mascate |
| Barra de Aço Temperado | metal | comum | 15 | fino | | coleta (Campo das Mil Espadas, Forja Funda), saque, lojas, mascate |
| Barra de Prata de Lei | metal | incomum | 40 | fino, prateada | | Minas de Prata de Azhar, saque, Bazar de Vidro |
| Ferro-Morto | metal | incomum | 120 | +1 | sim | Minas de Durn, saque |
| Veio de Mithral | metal | raro | 300 | +1, leve | | Minas de Durn, Minas de Prata de Azhar, saque |
| Ferro-do-Céu | metal | raro | 900 | +2 | | Minas Brancas, saque |
| Coração de Estrela | metal | muito raro | 3.000 | +3 | | saque de dragões |
| Vidro Morno de Qal-Vitra | pedra | comum | 10 | luz | | Dunas de Vidro, Poço das Brasas, Qal-Vitra, Campo dos Vidrados, lojas, mascate |
| Granada da Planície | pedra | comum | 25 | vantagem em Intimidação | | Campo das Mil Espadas, saque, Banca dos Despojos, mascate |
| Hematita de Durn | pedra | comum | 30 | +1 CA contra feras | | Minas de Durn, As Caieiras, saque, Forja Imperial, mascate |
| Âmbar da Prisão | pedra | incomum | 60 | vantagem em Intuição | | Prisão de Âmbar, saque, Botica da Seiva |
| Lápis-lazúli de Sahrim | pedra | incomum | 60 | vantagem em Investigação | | Minas de Azhar, Ilim-Sar, Túmulos de Sal, lojas |
| Obsidiana do Poço | pedra | incomum | 70 | +1 CA contra elementais | | Poço das Brasas, Qal-Vitra, Campo dos Vidrados, saque, Barraca dos Catadores |
| Jade do Céu | pedra | incomum | 80 | +1 CA contra ínferos | | Minas Brancas, saque, Tendas do Degelo |
| Pérola Baça das Marés | pedra | raro | 150 | vantagem em Percepção | | Recife dos Afogados, saque |
| Runas da Brasa, da Geada, do Trovão, do Relâmpago, da Cal e da Febre | runa | incomum | 75 | fogo, frio, trovejante, elétrico, ácido, veneno | | ruínas e portões (Qal-Vitra, Poço das Brasas, Portão dos Quatro Selos, Minas Brancas, Torre do Norte, Campo das Mil Espadas, Sinos Enterrados, Ilim-Sar, Caieiras, Fossas), saque de cultistas |
| Cinza de Aspecto | místico | raro | 400 | dano extra contra Aspectos | sim | todo Aspecto derrotado deixa 1 ou 2 |
| Osso de Sombra | místico | incomum | 80 | +1 CA contra mortos-vivos | sim | Túmulos de Sal, Fossas, Sem-Lápide, saque de sombras |
| Lágrima de Carpideira | místico | incomum | 100 | radiante contra mortos-vivos | | Sem-Lápide, Carpideiras, saque |
| Seiva Destilada | místico | raro | 250 | resistência a necrótico | sim | Prisão de Âmbar, saque de plantas |
| Coral Negro | místico | incomum | 90 | necrótico / resistência a frio | sim | Recife dos Afogados, saque de afogados, Mercado do Farol |
| Vidro de Memória | místico | raro | 200 | +1 CA contra Aspectos | sim | Dunas de Vidro, Ilim-Sar, saque de reflexos |

**Saque** (`MATERIAIS.SAQUE`, a primeira regra que casa): Aspectos sempre; sombras e espectros; afogados; mortos-vivos;
reflexos; constructos (metais); dragões; criaturas de fogo e de gelo; elementais e gárgulas (pedras); gigantes;
ínferos; plantas; gosmas e aberrações; cultistas (runas); humanoides armados (ferro e aço). A raridade sai pelo ND
(incomum a partir de ND 1/2, raro de 3, muito raro de 8). Na tela do fim da luta aparece "Material de forja nos
restos"; dividir põe o material nas mochilas em rodízio; quem furta leva o material também.

**Coleta** (**Ofícios → coletar** na tela do lugar, uma vez por dia por lugar, meio dia): cada herói que trabalha faz
um teste de um dos dois jeitos do lugar (mina: Atletismo ou Natureza; ruína: Investigação ou Arcanismo; túmulo:
Religião ou Medicina; mar: Atletismo ou Sobrevivência; vidro: Percepção ou Atletismo; templo: Religião ou Persuasão;
escória: Atletismo ou Investigação), e quem fica de guarda não rola. A ferramenta certa (picareta, gancho) dá
vantagem e o bônus dela. O total escolhe o melhor achado cuja CD passou; um 1 natural machuca (1d6).

## A imagem do item criado (obrigatória)

- Aceita só PNG, JPEG ou WebP, conferidos **pelos bytes** (assinatura e cabeçalho), de 16 a 1024 px de lado e até
  200 KB depois de decodificar. SVG, HTML, GIF, link de rede e texto qualquer são recusados.
- A tela abre o editor de recorte (`RECORTE.abrir`, de `js/recorte.js`) quando ele existe, em 512×512 com fundo
  escuro; sem ele, lê com FileReader (data:, nunca blob:, por causa da CSP) e reduz no canvas para 512 px, em WebP e
  depois JPEG, baixando a qualidade até caber.
- Fica em `G.itensCriados[id] = { def, img, autor, dia }`, com id único `cr_<tipo>_<n>`, e entra em `SRD.itens[id]`
  com `img: { src, autor }` (crédito "imagem enviada por <autor>" em `js/acervo_itens.js`). Aparece na loja, na
  mochila, na ficha e na Biblioteca, onde o item criado é sempre conhecido.
- O save guarda o item; ao abrir (`Salvar.abrir`), ao começar um jogo novo e antes de cada desenho, `FORJA.sincronizar`
  tira os itens do G anterior e registra os deste. Save adulterado: a def é refeita só com os campos conhecidos e nos
  limites (`FORJA.conferirDef`), e item com imagem inválida não entra.

## Mesa online

`FORJA.criar(def, img)` é a ação de jogo que o anfitrião executa. `def` = `{ tipo, hid, modo ('forja' | 'ajuda' |
'encomenda' | 'campo'), esp, metal, qMetal, pedra, runa, qRuna, runaModo ('dano' | 'res'), mistico, qMistico, nome,
desc }`; `img` = data:URL. Confere tudo de novo (herói do grupo e no lugar, especialista presente, materiais com quem
está junto, ouro, teto, nome e imagem pelos bytes) e devolve `{ ok, id, item, texto, dias, testes, custo }` ou
`{ ok: false, erro, erros }`. `FORJA.previa(def, img)` faz o mesmo cálculo sem efeito nenhum. A imagem vai no G
(`G.itensCriados`), então o espelho da mesa leva junto; cada uma tem até 200 KB.

## Imagens dos materiais e das bases novas

Todas reais, de acervo de museu ou do Wikimedia Commons, só CC0 ou domínio público conferido, mídia checada pelos
bytes. Lista, licença e fonte de cada uma: `docs/CREDITOS_MATERIAIS.md`.
