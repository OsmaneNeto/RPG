/* Crônicas de Vaelmor — os reinos (culturas, parte 4).
   Os cinco reinos de Vaelmor, os seus panteões, o além, as festas e o que cai na Queda. O texto completo, com o que é
   segredo de bastidor, está em docs/REINOS.md (o Compêndio dos Reinos).
   Carrega depois de culturas.js, culturas_2.js e culturas_3.js (tools/ordem.js põe as partes numeradas em sequência)
   e só usa REGIOES e CULTURAS. Não apaga nada: acrescenta frases às listas das culturas de cada região, com os deuses
   do reino delas, no mesmo formato ('"Fala." (explicação)'), e marca CULTURAS[reg].reino.

   Globais:
     REINOS            ferro, memoria, vida, veu, jade (dados de jogador; o campo queda só vale depois da Queda do reino)
     REINOS_util       reinoDe(reg), de(id), deus(id), deuses(id), jura(reg, rnd), caiu(id), registrarSociedades()
     REINOS_TRIUNFO    bastidor: a hoste, os presságios, as quedas em ordem, o final novo
     REINOS_MARTIRES   os mártires da Alva (dados para quem for escrever as cenas)
     REINOS_BAIXO      as cidades secretas e as sociedades (reputação em G.rep.soc_<id>)
   CULTURAS[reg].reino é propriedade não enumerável (não entra em Object.keys nem nos testes de texto das culturas):
   'ferro', 'memoria', 'vida', 'veu', 'jade' ou null (Brumafunda e o Limiar). */
'use strict';

const REINOS = {};
/* frases acrescentadas às culturas de cada região (ver o fim do arquivo) */
const REINOS_ACRESCIMOS = {};

/* =====================================================================
   O IMPÉRIO DE FERRO (inspiração romana): Durnhal, Terra Magra, Vale Pútrido
   ===================================================================== */
REINOS.ferro = {
  id: 'ferro',
  n: 'Império de Ferro',
  titulo: 'a Coisa Jurada',
  inspiracao: 'romana',
  regioes: ['durnhal', 'terra_magra', 'vale_putrido'],
  coracao: 'durnhal',
  capital: 'ferrumgard',
  soberano: { n: 'Aurelian Vaskor', titulo: 'o Imperador de Ferro, Primeiro Juramentado, Pai da Lei', imp: 'ferro' },
  cores: ['#5a5f66', '#141414', '#8a3a22'],
  emblema: 'uma águia de ferro com um prego nas garras',
  cosmologia: 'O céu é a Abóbada, uma cúpula de ferro rebitada em que cada estrela é a cabeça de um prego: cada promessa cumprida crava um rebite, cada promessa quebrada solta um, e é por isso que caem estrelas. A Abóbada se apoia na coluna do Monte Juramento, e no alto dela os Fiadores sentam em cadeiras de ferro em semicírculo. Embaixo da terra fica o Cartório de Dívio; mais fundo, as Minas dos perjuros; e debaixo das Minas, dizem as avós, dorme com fome o Velho do Ouro.',
  resumo: 'Em Ferro não se reza: jura-se. Os deuses são os Fiadores de cada promessa, e cada contrato do Código cita o deus que fica por fiador. O céu é uma abóbada de ferro rebitada de estrelas que se apoia na coluna do Monte Juramento, e debaixo das minas, dizem as avós, dorme com fome o Velho do Ouro.',
  deuses: [
    { id: 'aurex', n: 'Aurex', epiteto: 'o Rei da Pedra Jurada', chefe: true, dominio: 'juramento, céu, raio, soberania', simbolo: 'a pedra negra caída do céu; a águia de ferro',
      desc: 'Homem alto de barba de limalha e olhos de forja, com uma pedra negra numa mão e um raio de ferro na outra, e uma auréola de ouro que os escultores fazem sempre rachada. Venceu o Velho do Ouro sem levantar a mão, com um trato que o Velho não conseguiu cumprir.',
      juras: ['"Por Aurex e pela pedra."', '"Se eu faltar, que Aurex me jogue como eu jogo esta pedra."'] },
    { id: 'matrena', n: 'Matrena', epiteto: 'a Mãe do Registro', dominio: 'casamento, nascimentos, o rol dos nomes, as casas', simbolo: 'a chave; os gansos que gritam',
      desc: 'Matrona severa de mãos grandes, cabelo preso em rede de ferro e chave no cinto, com gansos aos pés. Os gansos dela gritaram na noite do cerco e salvaram Ferrumgard; matar um é forca.',
      juras: ['"Pela chave de Matrena."', '"Por Matrena, que me contou quando nasci."'] },
    { id: 'hastor', n: 'Hastor', epiteto: 'o Lanceiro', dominio: 'guerra, legiões, fronteiras', simbolo: 'a lança fincada; a loba',
      desc: 'Soldado de couraça aberta em losango no peito, capa vermelha e capacete de crista, sem rosto debaixo da viseira. Pai dos gêmeos Durn e Varn, criados por uma loba no Fojo; toda guerra de Ferro começa com uma lança atirada por cima da fronteira.',
      juras: ['"Pela loba de Hastor."', '"Pela lança fincada."'] },
    { id: 'caldor', n: 'Caldor', epiteto: 'o Ferreiro Coxo', dominio: 'forja, ofícios, metal; o sopro que fez os homens', simbolo: 'o martelo e a perna de ferro',
      desc: 'Corcunda de braços de tora, com uma perna de ferro que forjou enquanto caía do céu, empurrado pelo irmão, um dia e uma noite de tombo. Fez os homens de limalha e sopro.',
      juras: ['"Pelo martelo de Caldor."'] },
    { id: 'larena', n: 'Larena', epiteto: 'a Brasa da Casa', dominio: 'o fogo do lar, a chama comum, a continuidade', simbolo: 'a lamparina que não apaga',
      desc: 'Não tem estátua, tem chama. Foi a única que não quis cadeira no céu e ficou perto do fogo, para alguém ficar com os homens. As Guardiãs da Brasa, de branco de bainha queimada, não dormem: se a chama de Ferrumgard apagar, a guardiã de turno é emparedada.',
      juras: ['"Pela brasa de Larena."'] },
    { id: 'mensor', n: 'Mensor', epiteto: 'o Agrimensor', dominio: 'estradas, medidas, marcos, comércio, impostos; guia dos mortos até o Cartório', simbolo: 'a vara de medir e o marco de pedra',
      desc: 'Magro, de chapéu de aba larga e sandálias com asas de ferro, sempre andando, com a vara de medir no ombro. Mediu o mundo em passos e errou uma vez, de propósito, para deixar uma faixa aos pobres.',
      juras: ['"Mensor mediu, Matrena anotou, eu cumpro."'] },
    { id: 'messalia', n: 'Messália', epiteto: 'a Mãe do Trigo', dominio: 'grão, semeadura, colheita, a fome justa', simbolo: 'a espiga dourada e a foice cega',
      desc: 'Mulher de cabelo de palha trançada e ventre largo, com uma foice sem gume: a foice dela não corta, colhe. Chorou tanto quando a filha foi levada para baixo que o trigo ficou cinzento.',
      juras: ['"Pela foice cega de Messália."'] },
    { id: 'divio', n: 'Dívio', epiteto: 'o Credor de Baixo', dominio: 'os mortos, as dívidas, a baixa', simbolo: 'o livro-caixa e a moeda fria',
      desc: 'Velho gordo e pálido atrás de um balcão de pedra, de óculos de vidro grosso, com o livro-caixa aberto e uma moeda fria entre os dedos. Tem o registro de tudo o que cada um deve, aos vivos e aos deuses.',
      juras: ['"Que Dívio me cobre em dobro se eu faltar."'] },
    { id: 'umbral', n: 'Umbral', epiteto: 'o de Duas Caras', dominio: 'portas, começos e fins, a primeira e a última palavra', simbolo: 'a chave dupla; o rosto que olha para os dois lados',
      desc: 'Um rosto de bronze que olha para trás e para a frente, numa porta de pedra sem casa em volta. Diz a primeira palavra de todo juramento e ouve a última; o ano de Ferro começa no dia dele.',
      juras: ['"Por Umbral, na entrada e na saída."'] },
    { id: 'brandor', n: 'Brandor', epiteto: 'o Matador do Touro', dominio: 'o culto secreto dos soldados: coragem, sangue, renascimento, o sol debaixo da terra', simbolo: 'o touro de joelhos e a faca curva',
      desc: 'Jovem de barrete curvo e capa estrelada que ajoelha sobre um touro e lhe corta o pescoço olhando para trás; do sangue brota trigo. Nasceu de uma pedra numa gruta. O Império diz que ele não existe; os legionários juram por ele em voz baixa.',
      juras: ['"Pelo sangue do touro."'] }
  ],
  /* a lacuna do panteão: só a pista, que pode ir para o jogador (ver "Deuses apagados" no Compêndio) */
  lacuna: { onde: 'Pórtico dos Onze, Ferrumgard', pista: 'Doze nichos e onze estátuas; a placa debaixo do nicho vazio foi raspada até ficar lisa, e no chão de pedra do nicho há a marca gasta de dois pés descalços. Nos altares mais velhos de Durnhal a dedicatória termina com "seja deus, seja deusa", e a reza de fim de dia não diz a quem pede.' },
  alem: {
    n: 'o Cartório de Baixo',
    desc: 'O morto vai ao balcão de Dívio acertar as contas. Quem cumpriu tudo segue para os Campos Cumpridos, uma planície sem cerca; quem deve espera no balcão; quem quebrou juramento desce às Minas para sempre.',
    limiar: 'o Termo',
    porque: 'Morto de juramento aberto continua cumprindo, e desde a Noite Sem Palavra o balcão de Dívio anda com fila: os que não foram atendidos voltam para casa para esperar perto das próprias dívidas.'
  },
  ritos: [
    'A baixa: o escrivão risca o nome e diz "cumprido"; o corpo é emparedado de pé, de frente para a pedra, com uma moeda fria sobre a marca.',
    'A máscara de baixa: o ferreiro bate uma folha de ferro sobre o rosto do morto, e a máscara vai para o armário da família.',
    'O prego do ano: um prego cravado na porta do Pórtico dos Onze no Dia de Umbral; os anos de Ferro se contam em pregos.',
    'A pedra atirada: nos juramentos graves, a pedra de Aurex é atirada ao chão diante das testemunhas.',
    'A lança: toda guerra começa com uma lança atirada por cima da fronteira, em nome de Hastor.',
    'A brasa emprestada: a lareira nova se acende com uma brasa da casa de um parente, nunca com pederneira, em nome de Larena.'
  ],
  arquitetura: 'Terraços de pedra escura escavados na montanha, arcos de volta perfeita de basalto com pedra-chave de ferro, aquedutos de três andares de arcos, ruas de lajes pretas com sulcos de roda. O Pórtico dos Onze é um templo sobre pódio alto, com escadaria só na frente, oito colunas cintadas de ferro e frontão triangular; a porta de bronze está cravada de pregos. O fórum tem basílica de três naves, cúria de cem placas e rostra com algemas; o anfiteatro é elíptico, de três andares de arcos, com toldo alcatroado e porão de grades ligado ao Fojo dos Lobos.',
  vestes: 'O manto jurado: um pano grande de lã cinza enrolado no corpo, com uma ponta sobre o ombro esquerdo e faixa cor de ferrugem para senadores e juízes; por baixo, a camisa de decote em losango. Legionários de couraça de lâminas aberta em losango, saiote de tiras e capa vermelha.',
  comida: 'Molho de peixe fermentado de Porto Grilhão em tudo, papa de legião, vinagre de marcha, pão do triunfo jogado ao povo, e o banquete deitado das casas de placa.',
  festas: [
    { id: 'ferro_umbral', dia: 1, dur: 1, n: 'O Dia de Umbral', reg: '*', desc: 'O ano novo de Ferro: troca-se a aldrava de trás da porta pela da frente e crava-se o prego do ano no Pórtico.' },
    { id: 'durnhal_brasa', dia: 7, dur: 1, n: 'Dia da Primeira Brasa', reg: 'durnhal' },
    { id: 'terra_magra_pao', dia: 35, dur: 1, n: 'O Pão da Deusa', reg: 'terra_magra' },
    { id: 'vale_tinas', dia: 150, dur: 1, n: 'A Bênção das Tinas', reg: 'vale_putrido' },
    { id: 'terra_magra_coleta', dia: 170, dur: 3, n: 'A Coleta', reg: 'terra_magra' },
    { id: 'durnhal_recontagem', dia: 180, dur: 3, n: 'A Recontagem', reg: 'durnhal' },
    { id: 'durnhal_forja', dia: 330, dur: 1, n: 'Noite da Forja Acesa', reg: 'durnhal' },
    { id: 'durnhal_ceia', dia: 350, dur: 2, n: 'A Ceia do Velho', reg: 'durnhal' }
  ],
  ditados: ['"Aurex não pede, Aurex cobra."', '"Até os deuses têm fiador."', '"Mensor mede o caminho, não o cansaço."', '"Quem jura na Ceia jura para o Velho."'],
  juramentos: ['"Por Aurex e pela pedra."', '"Pelos onze Fiadores."', '"Que Dívio me cobre em dobro se eu faltar."', '"Pela loba de Hastor."'],
  saudacoes: ['"Que Umbral te abra as duas portas."', '"Brasa na lareira."'],
  heresias: [
    { n: 'Os Cicatristas', desc: 'Dizem que a marca não prende nada e que a pele queima porque o corpo sabe que mentiu. Forca.' },
    { n: 'Os Desmarcados', desc: 'Arrancam a marca com faca quente e vivem nas galerias velhas das minas.' },
    { n: 'O Culto do Velho', desc: 'Adoram o Velho do Ouro como o deus que veio antes de Aurex e pintam ouro nas pálpebras. O Império os trata como loucos inofensivos.' },
    { n: 'A Fiança de Todos', desc: 'A ideia de que alguém pode ser fiador de todo mundo e pagar a dívida de todos de uma vez. É a pregação da Alva em Durnhal, e é a heresia que mais enforca.' },
    { n: 'A Morte Una', desc: 'A heresia de quem quer dar baixa no mundo inteiro de uma vez.' }
  ],
  lendas: [
    'Ulla Tábua-Viva carregou nas costas a primeira tábua da Lei através da Noite Sem Palavra, e quando a tábua quebrou ela continuou carregando os pedaços.',
    'Durn e Varn, os gêmeos da loba: Durn riscou a fronteira de Ferrumgard com a lança e matou o irmão por ter pulado o risco.',
    'O Cônsul que Pulou: quando se abriu no fórum uma fenda que nada fechava, um cônsul pulou dentro a cavalo, de armadura, e a fenda fechou.',
    'Hortênsio da Ponte segurou sozinho a Ponte dos Fiadores contra uma legião enquanto os companheiros a derrubavam atrás dele.'
  ],
  monstros: {
    best: ['srd_diabo_barbado', 'srd_diabo_correntes', 'srd_gorgona', 'srd_minotauro', 'inquieto', 'sepulcral', 'a_delator', 'n_capataz_morto', 'lobo_atroz', 'srd_mastim', 'n_sabujo_sangue', 'srd_gigante_pedra', 'srd_elemental_terra'],
    faltam: ['Águia de Ferro (constructo voador das legiões)', 'Lêmure de Baixa (morto de máscara de ferro que repete o próprio número)', 'Fúria do Perjúrio (corruptora que nasce da marca de quem morreu mentindo)']
  },
  luz: 'a Luz Sem Fiador',
  profecia: 'Quando a porta do Pórtico estiver cheia de pregos, a Abóbada vai cair como ferrugem, e virá um que não tem fiador.',
  /* a cena da Queda (só depois que o Imperador de Ferro morre): para a gravura e para a cena */
  queda: {
    deus: 'aurex',
    titulo: 'A Queda da Abóbada',
    luz: 'No alto, à esquerda, a abóbada de ferro racha como uma panela velha e se abre em cunha; da fenda desce uma luz branca e dura, e no vértice dela, pequeno e impossível de olhar, um estandarte de madeira crua. Uma fileira de figuras brancas de espada reta desce em diagonal, da esquerda alta para a direita baixa, sem pressa.',
    meio: 'Aurex cai de cabeça, a pedra negra escapando da mão e a auréola de ouro partindo em duas; Matrena desaba com a chave no peito e os gansos espalhados em volta; a lança de Hastor quebra no meio; a bigorna de Caldor despenca girando; a vara de Mensor se desenrola como fita; o touro de Brandor se solta e cai de pernas para cima. Os rebites da abóbada chovem como estrelas.',
    baixo: 'O Pórtico dos Onze desmorona; estátuas sem cabeça; as cadeiras de ferro do Senado tombadas; as máscaras de baixa espalhadas no chão do fórum, de rosto para cima; águias de ferro caídas de asa quebrada. Sacerdotes de manto cinza com a boca aberta e sem som, de olhos pintados nas pálpebras. Embaixo de tudo, no escuro, uma curva de escamas douradas mal se deixa ver.',
    cores: ['#e8e4da', '#5a5f66', '#141414', '#8a3a22', '#c9a25f'],
    efeito: 'Os sacerdotes dos Fiadores perdem a voz por uma lua; os juramentos pelos deuses de Ferro deixam de valer; a porta do Pórtico cai, com todos os pregos.'
  }
};

REINOS_ACRESCIMOS.durnhal = {
  juramentos: [
    '"Por Aurex e pela pedra." (jura grave de Ferrumgard: quem jura atira uma pedra no chão, e se faltar, dizem, Aurex atira o jurado)',
    '"Mensor mediu, Matrena anotou, eu cumpro." (jura de contrato de terra, dita diante de um marco de estrada)',
    '"Que Dívio me cobre em dobro se eu faltar." (jura de dívida; o devedor encosta uma moeda fria no peito)',
    '"Pela loba de Hastor." (jura de legionário, com o punho fechado sobre a marca)'
  ],
  expressoes: [
    '"Pelos gansos de Matrena!" (espanto de gente velha, ou de quem acordou com barulho)',
    '"Isso é conta para Dívio." (assunto de morto; e também: não é comigo)',
    '"Coxo como Caldor." (elogio a quem trabalha machucado e não reclama)',
    '"Duas caras, como Umbral." (xingamento: gente que diz uma coisa na porta e outra na rua)',
    '"Pedra no chão!" (fim de conversa: o que foi jurado está jurado)'
  ],
  proverbios: ['"Aurex não pede, Aurex cobra."', '"Até os deuses têm fiador."', '"Mensor mede o caminho, não o cansaço."', '"Quem jura na Ceia jura para o Velho."'],
  saudacoes: [
    '"Que Umbral te abra as duas portas." (saudação de ano novo, e de quem chega de viagem)',
    '"Brasa na lareira." (dito ao entrar numa casa; o dono responde "e na de Larena")'
  ],
  lendas: [
    'O Nicho Vazio: no Pórtico dos Onze, em Ferrumgard, há doze nichos e onze estátuas. A placa debaixo do vazio foi raspada até ficar lisa, e os juízes dizem que sempre foi assim.',
    'O Prego do Ano: na porta do Pórtico se crava um prego por ano desde que a forja acendeu, e os velhos dizem que no dia em que a porta estiver cheia a Abóbada do céu vai cair como ferrugem.',
    'O Velho do Ouro: debaixo das Minas de Durn dorme o pai dos deuses, que guardava os filhos dentro de si, e os mineiros que cavam fundo demais ouvem a barriga dele roncar.',
    'A Gruta do Touro: os legionários velhos falam de uma gruta pintada de estrelas onde se mata um touro uma vez por ano, e quem bebe o sangue não sente medo na batalha seguinte. Os sacerdotes de Aurex dizem que essa gruta não existe.'
  ],
  pequenas: [
    'Um ganso do Pórtico atravessa a avenida devagar, e uma carroça inteira para, porque matar um ganso de Matrena é forca.',
    'Uma Guardiã da Brasa passa de branco chamuscado e olhos vermelhos de quem não dorme, e as pessoas abaixam a cabeça.',
    'Um ferreiro deixa na bigorna a primeira ferradura do ano e não deixa ninguém tocar nela: é de Caldor.',
    'Um velho atira uma pedra no chão para fechar um negócio, e o comprador, nervoso, recolhe a pedra e guarda no bolso.',
    'Na porta de uma casa de placa, dois criados lustram as máscaras de ferro dos antepassados, uma por uma, e falam baixo perto delas.',
    'Um sacerdote de manto cinza passa de olhos fechados e não tropeça: tem um olho aberto pintado sobre cada pálpebra.'
  ],
  festas: [
    { id: 'durnhal_ceia', n: 'A Ceia do Velho', dia: 350, dur: 2,
      desc: 'Lembra a Idade do Velho, quando, dizem, senhores e servos comiam à mesma mesa e nada precisava ser jurado porque nada mentia.',
      costume: 'Por dois dias os juízes servem sopa aos condenados das minas, de luvas brancas, e as casas de placa servem os próprios criados. Ninguém jura nada, porque quem jura na Ceia jura para o Velho. As crianças ganham máscaras de papel dourado, e à noite as forjas ficam apagadas pela única vez no ano.',
      precos: -10, perigo: -1 }
  ]
};

REINOS_ACRESCIMOS.terra_magra = {
  juramentos: [
    '"Pela foice cega de Messália." (jura de lavrador: a foice dela não corta, colhe, e quem jura promete não tirar mais do que precisa)',
    '"Que Mensor erre a minha conta se eu mentir." (jura amarga, porque Mensor sempre erra a conta dos pobres)',
    '"Pela filha que Messália perdeu." (jura de mãe, dita baixinho)'
  ],
  expressoes: [
    '"Medalha de Mensor." (xingamento: coletor, ou quem conta o que é dos outros)',
    '"Messália foi embora." (não tem mais nada; a colheita acabou antes de começar)',
    '"Pão de Pórtico." (pão branco, de deus; coisa que nunca chega aqui)'
  ],
  proverbios: ['"Messália chora, e o trigo fica cinza."', '"O marco de Mensor anda quando o coletor quer."', '"Deus que come pão branco não conhece fome cinzenta."'],
  saudacoes: ['"Que o sulco beba a gota." (deseja-se a quem vai semear)'],
  lendas: [
    'A Faixa dos Pobres: Mensor mediu o mundo e errou uma faixa de propósito, para os pobres plantarem; os avós juram que a faixa era esta terra, e que Ferro mediu de novo.',
    'A Filha de Messália: a Mãe do Trigo teve uma filha que foi levada para baixo, e desde então chora; quando a filha voltar, o trigo vai amadurecer amarelo. Os coletores dizem que a filha já voltou e mora no Celeiro.',
    'A Ceia que Não Veio: os velhos de Grãoseco contam que em Ferrumgard, na Ceia do Velho, os senhores servem os criados; na Terra Magra a ceia nunca chegou, e as cadeiras continuam postas.'
  ],
  pequenas: [
    'Um lavrador corta a ponta do dedo com a foice e deixa a gota no sulco sem dizer o nome de ninguém, e a mulher dele olha para o céu como quem olha para um credor.',
    'Um coletor beija a medalha de Mensor antes de entrar na aldeia; atrás dele, uma velha cospe no chão onde ele pisou.',
    'Num poste da estrada, o marco de Mensor teve a distância até Ferrumgard raspada a faca, e por cima alguém escreveu: longe.',
    'Uma mulher amarra dois gravetos em cruz com linha crua, olha para os lados e enterra os gravetos ao pé da cerca.'
  ],
  festas: [
    { id: 'terra_magra_pao', n: 'O Pão da Deusa', dia: 35, dur: 1,
      desc: 'Na semeadura de primavera, os sacerdotes do Celeiro oferecem pão branco a Messália, a Mãe do Trigo, na porta do Celeiro do Rei.',
      costume: 'Os sacerdotes queimam pão branco num braseiro à vista das aldeias, para a deusa sentir o cheiro. Nas aldeias, no mesmo dia, cada lavrador deixa uma gota de sangue no sulco e ninguém diz o nome dela. À noite, a panela da praça ferve com o que sobrou do inverno, e é a única noite em que ninguém conta as bocas.',
      precos: 5, perigo: 0 }
  ]
};

REINOS_ACRESCIMOS.vale_putrido = {
  juramentos: [
    '"Pela chama de Larena e pela minha tina." (jura dos que pagaram a Bênção das Tinas; os fervedores acham graça)',
    '"Que Dívio me ponha no fim da fila se eu mentir." (jura séria: a fila do Credor é longa no Vale)',
    '"Por Matrena, que me contou quando nasci." (jura de quem ainda tem o nome no rol e quer lembrar disso)'
  ],
  expressoes: [
    '"Fila de Dívio." (a fila do Lazareto; e também: coisa que não anda nunca)',
    '"Bênção de tina." (coisa paga e inútil; diz-se da capela)',
    '"Larena que ferva!" (exclamação de cozinheira, de raiva ou de pressa)'
  ],
  proverbios: ['"Larena ferve a água do rico e a do pobre do mesmo jeito."', '"Dívio não tem pressa: todo mundo chega ao balcão dele."', '"Deus de Ferro abençoa o tacho; quem ferve é a gente."'],
  saudacoes: ['"Fervida e abençoada." (a resposta dos abençoados a "Ferveu hoje?"; os fervedores respondem só "fervida")'],
  lendas: [
    'O Balcão Cheio: os carregadores das Fossas dizem que os mortos do Vale levantam porque a fila no balcão de Dívio dá a volta no mundo, e quem morre de febre chega no fim dela e volta para casa para esperar.',
    'A Tina de Larena: a Guardiã da Brasa que veio benzer o primeiro tacho do Vale morreu de febre no terceiro dia, e a tina que ela benzeu ferve até hoje sozinha, numa casa queimada perto da Ponte Negra.',
    'O Santo de Vinagre: os fervedores têm um santo que nenhum padre reconhece, um homem que fervia a água dos outros e não a sua, e morreu de sede. O nome dele não se diz; a jura dele é soprar a água antes de dar.'
  ],
  pequenas: [
    'Um padre de manto cinza passa pela Rua das Tinas tocando cada tacho com um ramo molhado e cobrando uma moeda; atrás dele, uma velha mexe a água e não paga.',
    'Na capela, alguém pendurou uma moeda fria num barbante sobre o altar, para Dívio atender mais depressa o marido dela.',
    'Um carregador de cal risca com o dedo dois gravetos cruzados na poeira do muro e apaga com o pé quando vê o soldado.',
    'Uma moça mostra as unhas na porta e diz o nome de Matrena baixinho, como quem confere se ainda consta no rol.'
  ],
  festas: [
    { id: 'vale_tinas', n: 'A Bênção das Tinas', dia: 150, dur: 1,
      desc: 'A igreja de Ferro abençoa os tachos de ferver do Vale em nome de Larena, a Brasa da Casa, por uma moeda o tacho.',
      costume: 'O padre passa de rua em rua com um ramo molhado e um sacristão com a bolsa. Os abençoados enfeitam as tinas com fitas cinzentas; os fervedores pagam rindo e dizem que a água ferveria do mesmo jeito. À noite, todo o Vale ferve água ao mesmo tempo, e a fumaça cobre as estacas.',
      precos: 10, perigo: 0 }
  ]
};

/* =====================================================================
   O IMPÉRIO DA MEMÓRIA (inspiração egípcia): Sahrim, Cinzal
   ===================================================================== */
REINOS.memoria = {
  id: 'memoria',
  n: 'Império da Memória',
  titulo: 'a Casa do Espelho',
  inspiracao: 'egípcia',
  regioes: ['sahrim', 'cinzal'],
  coracao: 'sahrim',
  capital: 'mil_espelhos',
  soberano: { n: 'Oth-Ammon', titulo: 'o Imperador Sem Rosto, o Oculto do Trono, Senhor do Espelho Primeiro', imp: 'memoria' },
  cores: ['#efe8d6', '#c7c9cc', '#1b1814', '#b8862e'],
  emblema: 'um espelho redondo sem reflexo, cercado por um olho aberto',
  cosmologia: 'O mundo é uma bolha de vidro soprada sobre a Água Sem Margem: dentro, a duna dos vivos; o avesso do vidro é o céu, e as estrelas são lembranças vistas do lado de fora. Debaixo da areia, dentro de uma serpente de ouro, fica o Corredor das Doze Portas que a barca do sol atravessa de noite. A pessoa tem cinco partes: o corpo, a sombra, o nome, o coração e o sopro; o Tributo leva lembranças do coração.',
  resumo: 'Sahrim é a terra de Sahr, o Sol-Prego. Os deuses antigos não foram proibidos: foram arquivados em frascos no Arquivo de Areia, e só se reza a eles com selo. O mundo é uma bolha de vidro soprada sobre a água; o céu é o avesso do vidro; e debaixo da areia uma serpente de ouro engole o sol toda tarde e o devolve toda manhã.',
  deuses: [
    { id: 'sahr', n: 'Sahr', epiteto: 'o Sol-Prego', chefe: true, dominio: 'o sol, a realeza, a vista, a ordem do dia', simbolo: 'o disco branco com um prego no meio; o gavião',
      desc: 'Homem de cabeça de gavião de vidro branco, com o disco do sol sobre a cabeça e um prego no meio do disco, de pé numa barca dourada. Perdeu um olho na briga com Dashar, e o olho perdido é a lua. Toda tarde a serpente de ouro o engole no oeste e toda manhã o devolve no leste.',
      juras: ['"Pelo prego do sol."', '"Que Sahr me feche o olho que lhe resta se eu mentir."'] },
    { id: 'henut', n: 'Henut', epiteto: 'a Viúva do Trono', dominio: 'luto, magia de palavra, maternidade, o trono', simbolo: 'o trono pequeno sobre a cabeça; as asas abertas',
      desc: 'Mulher de linho branco com um trono pequeno sobre a cabeça e asas de penas de vidro nos braços. Recolheu pelo deserto os pedaços do marido, chorando de um jeito que fez o rio existir, e o costurou com o próprio cabelo; achou todos os pedaços menos um.',
      juras: ['"Pelo cabelo de Henut."', '"Pelo pedaço que a Viúva não achou."'] },
    { id: 'khaurem', n: 'Khaurem', epiteto: 'o Rei Costurado', dominio: 'o rei dos mortos, o junco, o grão que nasce da cova', simbolo: 'o cajado e o rodo de sal; a pele verde',
      desc: 'Rei de pele verde como junco novo, envolto em ataduras da cintura para baixo, de cajado e rodo de sal cruzados no peito. O irmão vermelho o cortou em pedaços, a viúva o costurou, e ele voltou não para a vida, mas para governar os mortos.',
      juras: ['"Pelas ataduras de Khaurem."'] },
    { id: 'dashar', n: 'Dashar', epiteto: 'o Vermelho', dominio: 'o deserto vermelho, a tempestade, o estrangeiro, o caos, a força', simbolo: 'a Fera Sem Nome, de orelhas quadradas e cauda bifurcada',
      desc: 'Homem de cabeça de um bicho que não existe, de focinho curvo e orelhas quadradas, ruivo dos pés à cabeça. Cortou o irmão e perdeu o trono para o sobrinho; ainda assim é ele quem, toda noite, de pé na proa da barca do sol, enfia a lança na serpente para a barca passar. O Cinzal é o chão dele.',
      juras: ['"Pela lança de Dashar."', '"Que o Vermelho me leve para a areia se eu mentir."'] },
    { id: 'ibesh', n: 'Ibesh', epiteto: 'o Íbis de Tinta', dominio: 'escrita, cálculo, a lua, os registros', simbolo: 'o íbis e a paleta de escriba',
      desc: 'Homem de cabeça de íbis, com paleta, cálamo e o crescente da lua na testa. Inventou a escrita para que os deuses não esquecessem o que tinham prometido; ganhou cinco dias da lua num jogo de dados, e o ano perdeu os cinco de novo.',
      juras: ['"Pela tinta de Ibesh, em três vias."'] },
    { id: 'ashet', n: 'Ashet', epiteto: 'a Pena Justa', dominio: 'verdade, equilíbrio, a ordem do mundo', simbolo: 'a pena branca',
      desc: 'Moça sentada de pena branca no cabelo e olhos fechados. Não é deusa de fazer: é deusa de pesar. A pena dela fica num prato da balança do Salão, e o coração do morto, no outro.',
      juras: ['"Pela pena de Ashet."'] },
    { id: 'hapsed', n: 'Hapsed', epiteto: 'o Cão do Sal', dominio: 'embalsamamento, tumbas, o caminho dos mortos', simbolo: 'o chacal preto e a faca de sílex',
      desc: 'Homem de cabeça de chacal preto, de avental de embalsamador e mãos brancas de sal. Ensinou Henut a costurar o marido, guia o morto pelo caminho do oeste e ajusta o fiel da balança.',
      juras: ['"Pelo sal de Hapsed."'] },
    { id: 'ubbet', n: 'Ubbet', epiteto: 'a Que Come Corações', dominio: 'a segunda morte, a devoração', simbolo: 'cabeça de crocodilo, juba de leoa',
      desc: 'Não é bem deusa: é uma fome sentada ao pé da balança, de cabeça de crocodilo, juba e patas de leoa e traseiro de hipopótamo. Come o coração de quem pesa mais que a pena, e quem ela come morre a morte que não volta.',
      juras: ['"Que Ubbet me coma se eu mentir."'] },
    { id: 'thenef', n: 'Thenef', epiteto: 'o Soprador', dominio: 'vidro, espelhos, ofícios, a criação', simbolo: 'o tubo de soprar e a bolha',
      desc: 'Velho anão, careca, de bochechas enormes, com um tubo de soprar vidro. Soprou o mundo como uma bolha sobre a água, e o céu é o avesso dela.',
      juras: ['"Pelo sopro de Thenef."'] },
    { id: 'tamiu', n: 'Tamiu', epiteto: 'a Gata do Pátio', dominio: 'a casa, as cisternas, os partos, contra escorpiões', simbolo: 'a gata sentada; a leoa quando zangada',
      desc: 'Gata preta sentada, de brinco de ouro, e leoa de pé quando zangada. Defendeu a barca do sol de um escorpião do tamanho de uma duna e ganhou o direito de dormir no pátio de cada casa.',
      juras: ['"Pelos bigodes de Tamiu."'] }
  ],
  lacuna: { onde: 'Túmulos de Sal e calendários velhos', pista: 'Em todas as estelas dos Túmulos de Sal há uma cartela raspada a cinzel, sempre ao lado da de Henut; só sobrou, no fim, o sinal que nas escritas antigas quer dizer deusa, e uma pequena porta aberta. Os calendários velhos têm cinco dias riscados na margem, e no quinto nasceu alguém cujo nome foi coberto com tinta mais escura.' },
  alem: {
    n: 'o Salão da Pena e os Campos do Junco Branco',
    desc: 'O morto atravessa as doze portas da noite na barca do sol e chega ao Salão da Pena: o coração é pesado contra a pena de Ashet, Ibesh anota, Hapsed ajusta o fiel e Ubbet espera. Leve, a alma segue para os Campos do Junco Branco, onde Khaurem reina; pesado, Ubbet come.',
    limiar: 'o Poente Fundo',
    porque: 'Oficialmente, os que andam são os que esconderam lembrança e voltam para buscá-la. As paredes de sal dizem outra coisa: o Rei Costurado nunca ficou inteiro, falta um pedaço, e sem rei inteiro o Salão não abre; os mortos chegam à porta, esperam e voltam.'
  },
  ritos: [
    'A lavagem com areia, o linho branco e o frasco das últimas lembranças, com recibo enterrado junto.',
    'A salga de Tamar: os órgãos em quatro vasos de vidro com tampas de cabeça de bicho e a boca aberta com uma faca de sílex, para o morto poder falar no Salão.',
    'O pote de areia: o pobre sussurra a vida do morto num pote e o enterra longe do corpo.',
    'A gota de tinta: todo escriba derrama uma gota no chão antes de começar o dia, para Ibesh.',
    'O olho pintado: os Sacerdotes do Olho pintam um olho aberto sobre cada pálpebra, para Sahr ver por eles.',
    'O cantil de Dashar: as caravanas deixam um cantil cheio na saída de Mil Espelhos, para o Vermelho beber e não vir buscar.'
  ],
  arquitetura: 'Avenidas ladeadas de esfinges de sal de rosto polido até virar espelho, terminando em pilonos: duas torres trapezoidais de tijolo de vidro branco que se inclinam uma para a outra, com um portão no meio. Depois, pátio aberto, sala de colunas de vidro fosco em feixes de papiro e santuário escuro, hoje com balcão de escriba e prateleira de frascos. Obeliscos de vidro preto de ponta de prata; pirâmides de sal liso como gelo.',
  vestes: 'Linho branco em camadas, o nome bordado na manga esquerda, os olhos contornados de pó preto; o lenço listrado dos escribas, as luvas brancas, a pele de leopardo de contas de vidro dos Sacerdotes do Olho, as máscaras de prata das Guardas Polidas.',
  comida: 'Tâmaras, pão de areia, lentilha com cominho, cebola e alho crus, peixe seco do rio, e cerveja grossa de pão coada com canudo de junco, que é a bebida do povo e a dos mortos.',
  festas: [
    { id: 'cinzal_vento', dia: 45, dur: 1, n: 'Dia do Vento Limpo', reg: 'cinzal' },
    { id: 'sahrim_barca', dia: 60, dur: 1, n: 'A Barca de Sahr', reg: 'sahrim' },
    { id: 'sahrim_agua', dia: 100, dur: 2, n: 'Dia da Água', reg: 'sahrim' },
    { id: 'cinzal_caravana', dia: 105, dur: 2, n: 'A Caravana da Água', reg: 'cinzal' },
    { id: 'sahrim_tributo', dia: 180, dur: 3, n: 'A Festa do Tributo', reg: 'sahrim' },
    { id: 'cinzal_busca', dia: 220, dur: 1, n: 'A Busca da Viúva', reg: 'cinzal' },
    { id: 'cinzal_grito', dia: 290, dur: 1, n: 'A Noite em que a Cidade Grita', reg: 'cinzal' },
    { id: 'sahrim_paredes', dia: 300, dur: 1, n: 'Noite dos Nomes nas Paredes', reg: 'sahrim' }
  ],
  ditados: ['"O sol é um prego branco."', '"Coração vazio passa na balança; Ubbet come do mesmo jeito."', '"Quem tem gata no pátio não tem escorpião na cama."', '"Dashar bebe o cantil que você esquece."'],
  juramentos: ['"Pelo prego do sol."', '"Pela pena de Ashet."', '"Pela tinta de Ibesh, em três vias."', '"Pelo pedaço que a Viúva não achou."'],
  saudacoes: ['"Que a pena te ache leve."', '"Sahr te veja."'],
  heresias: [
    { n: 'Os que lembram', desc: 'Guardam de cor os nomes apagados e recitam o Caminho.' },
    { n: 'A Casa da Pena', desc: 'O sacerdócio antigo de Ashet, que guarda a balança verdadeira e diz que o Tributo é roubo.' },
    { n: 'Os Velados', desc: 'Dizem que o espelho é a boca por onde o Imperador come, e quebraram todos os de Qasr.' },
    { n: 'O Ano que Fica', desc: 'A fé das velhas dos oásis: cada pessoa tem um ano que o espelho nunca consegue levar.' },
    { n: 'O Olho de Ouro', desc: 'Sacerdotes de Sahr que dizem que a luz dourada do crepúsculo é Sahr voltando para devorar o espelho.' },
    { n: 'A Morte Una', desc: 'A heresia do esquecimento completo: uma morte inteira levaria tudo de uma vez, sem catálogo.' }
  ],
  lendas: [
    'O escriba Nekhurem copiou o Livro do Caminho na própria pele quando queimaram os rolos, e mandou que o salgassem sem lavar.',
    'A Polidora Cega polia o Grande Espelho de olhos fechados para não ser levada, e um dia o espelho a chamou pelo nome.',
    'Os Dias que Faltam: o ano verdadeiro tem cinco dias a mais, ganhos por Ibesh num jogo de dados com a lua, e foram raspados do calendário junto com um nome.'
  ],
  monstros: {
    best: ['mumia', 'srd_senhor_mumias', 'n_rei_sal', 's_estatua_sal', 'srd_escorpiao_gigante', 'escaravelho', 'srd_lamia', 'srd_medusa', 'reflexo', 'sentinela_vidro', 'l_guarda_tributo', 'l_medidores_guarda', 'n_vigia_estante', 'srd_dragao_azul_jovem', 'inquieto_chamas', 'srd_cao_infernal', 'srd_elemental_fogo', 'srd_salamandra', 'srd_mefite_magma', 'srd_dragao_vermelho_jovem', 's_brasa_fala', 's_calcedon'],
    faltam: ['Esfinge de Sal (pergunta o nome verdadeiro e come quem não sabe)', 'Ubbet (a devoradora da balança, chefe de uma pesagem)', 'a Fera Sem Nome (o bicho de Dashar, que só aparece em tempestade vermelha)']
  },
  luz: 'o Dia Sem Sombra',
  profecia: 'Quando o espelho rachar, o sol vai cair de cara na areia, e virá um dia sem sombra que nenhum escriba consegue anotar.',
  queda: {
    deus: 'sahr',
    titulo: 'A Queda do Sol-Prego',
    luz: 'No alto, acima do sol, aparece outro disco, branco, sem prego e sem raio, que não deixa sombra em nada; a luz dele desce em diagonal pela direita, e por ela descem figuras brancas de espada reta, em fila, de rosto escondido pela própria luz. No vértice, pequeno, um estandarte de madeira crua.',
    meio: 'Sahr cai de bico para baixo, o disco do sol estilhaçando como espelho e o prego se soltando do meio; a barca dourada vira no céu e despeja estrelas. Henut desce de asas abertas sem conseguir voar, Khaurem se desenrola das ataduras, Ibesh solta os rolos que se abrem no ar, Dashar cai de lança na mão olhando para baixo, para a serpente. Só a pena de Ashet cai devagar, girando, mais devagar que tudo.',
    baixo: 'O Grande Espelho racha de canto a canto; os obeliscos de vidro preto se partem em agulhas; as esfinges de sal perdem a cabeça; os frascos do Arquivo estouram e soltam uma névoa de lembranças que sobe ao contrário de tudo. Sacerdotes de olhos pintados nas pálpebras, de boca selada, sem voz. Embaixo da areia, enorme, a curva de uma serpente de ouro se recolhe.',
    cores: ['#ffffff', '#efe8d6', '#c7c9cc', '#1b1814', '#b8862e'],
    efeito: 'Os sacerdotes perdem a voz por uma lua; os frascos sem selo se abrem sozinhos; as estátuas de rosto polido passam a mostrar o rosto de quem olha.'
  }
};

REINOS_ACRESCIMOS.sahrim = {
  juramentos: [
    '"Pela pena de Ashet." (jura de contrato, dita diante de um escriba com uma pena na mão; o escriba sopra a pena, e se ela cair no chão a jura vale)',
    '"Pela tinta de Ibesh, em três vias." (jura de escriba, que os outros acham engraçada)',
    '"Que Ubbet me coma o coração se eu mentir." (jura pesada, de mãe)',
    '"Pelo pedaço que a Viúva não achou." (jura dos que lembram, dita baixinho)'
  ],
  expressoes: [
    '"Pelos bigodes de Tamiu!" (espanto doméstico; e o que se diz quando um escorpião aparece)',
    '"Isso pesa mais que a pena." (coisa que não vai passar, nem aqui nem no Salão)',
    '"Barca virada." (desgraça completa; o dia que não amanhece)',
    '"Cantil de Dashar." (coisa dada para afastar gente ruim; suborno)'
  ],
  proverbios: ['"O sol é um prego branco."', '"Coração vazio passa na balança; Ubbet come do mesmo jeito."', '"Quem tem gata no pátio não tem escorpião na cama."'],
  saudacoes: [
    '"Que a pena te ache leve." (saudação formal, de templo e de repartição)',
    '"Sahr te veja." (dito de manhã, olhando de lado para o sol, nunca de frente)'
  ],
  lendas: [
    'A Cartela Raspada: nas estelas dos Túmulos de Sal, ao lado da cartela de Henut, sempre há outra, raspada a cinzel. Só sobrou o fim do nome, o sinal que quer dizer deusa e uma pequena porta aberta.',
    'Os Dias que Faltam: o ano verdadeiro tem cinco dias a mais, ganhos por Ibesh num jogo de dados com a lua, e foram raspados do calendário junto com um nome. Os escribas velhos ainda trabalham de olhos vendados nessas cinco noites que não existem.',
    'A Serpente de Baixo: toda tarde uma serpente de ouro engole o sol no oeste e toda manhã o devolve. Os escribas dizem que Sahr a vence toda noite; as paredes de sal dizem que o sol sai da boca do pai dele.'
  ],
  pequenas: [
    'Um escriba derrama uma gota de tinta no chão antes de abrir o livro, sem olhar, como quem cumprimenta alguém.',
    'Uma gata preta dorme na borda da cisterna de um pátio, e ninguém a tira dali, nem para tirar água.',
    'Uma caravana deixa um cantil cheio na saída da cidade, para o Vermelho beber e não vir buscar, e um menino de rua espera a caravana sumir para beber o cantil.',
    'Um sacerdote de pele de leopardo de contas de vidro anda de olhos fechados pela avenida, e sobre cada pálpebra há um olho aberto pintado.',
    'Uma velha borda na manga de um morto, antes do linho, os cinco dias que não existem, com linha branca, para ele ter onde descansar.'
  ],
  festas: [
    { id: 'sahrim_barca', n: 'A Barca de Sahr', dia: 60, dur: 1,
      desc: 'A única festa pública de um deus em Sahrim: a barca dourada do Sol-Prego navega as dunas com o frasco do nome de Sahr dentro.',
      costume: 'A barca vai sobre trenós, puxada por cem homens de linho branco, das portas de Mil Espelhos até o Farol de Espelho mais próximo e de volta. Nesse dia é permitido olhar o sol de frente sem pagar a taxa de luz, e os Sacerdotes do Olho andam de olhos fechados para mostrar os olhos pintados nas pálpebras. Quem chora de sol nos olhos não é multado.',
      precos: 10, perigo: 0 }
  ]
};

REINOS_ACRESCIMOS.cinzal = {
  juramentos: [
    '"Pela lança de Dashar." (jura de catador: o Vermelho é o dono deste chão, e quem jura por ele aceita a areia como juiz)',
    '"Pelo cabelo de Henut." (jura de viúva do Posto, com uma mecha do morto enrolada no dedo)',
    '"Que a Fera Sem Nome me ache se eu mentir." (jura de caravaneiro, que ninguém faz à toa)'
  ],
  expressoes: [
    '"Coisa do Vermelho." (tempestade, briga, fogo; tudo o que não tem conserto)',
    '"Orelha quadrada!" (xingamento: gente teimosa, que não escuta)',
    '"A Viúva acha." (consolo: o que se perdeu ainda pode voltar)'
  ],
  proverbios: ['"Dashar bebe o cantil que você esquece."', '"O Vermelho não queima o que já é dele."', '"A Viúva costurou o rei, mas não achou o último pedaço."'],
  saudacoes: ['"Que o Vermelho durma." (deseja-se a quem sai para a duna; responde-se "e acorde longe")'],
  lendas: [
    'O Chão do Vermelho: os escribas de Sahrim dizem que o Cinzal sempre foi de Dashar, o deus da terra vermelha, e que foi ele quem acendeu Qal-Vitra. Os catadores acham que os escribas precisavam de alguém para culpar.',
    'A Fera Sem Nome: nas tempestades vermelhas, anda pelas dunas um bicho que não existe, de focinho curvo, orelhas quadradas e cauda bifurcada, e quem o vê de perto esquece de que lado fica o Posto.',
    'O Pedaço Perdido: quando a Viúva recolheu os pedaços do marido pelo deserto, achou todos menos um, e os catadores mais velhos juram que é por isso que se cata no Cinzal: o pedaço está aqui, debaixo de alguma cinza.'
  ],
  pequenas: [
    'Um catador cava com cuidado em volta de uma coisa pequena e escura, e quando vê que é só um dedo de vidro, cobre de novo e diz o nome de Henut.',
    'Uma caravaneira derrama um gole do cantil na cinza, para Dashar, antes de beber.',
    'No portão do Posto, numa pedra lisa, alguém deixou um brinco, uma fivela e um botão de osso, achados na cinza, esperando os donos.'
  ],
  festas: [
    { id: 'cinzal_busca', n: 'A Busca da Viúva', dia: 220, dur: 1,
      desc: 'Em memória de Henut, a Viúva do Trono, que percorreu o deserto recolhendo os pedaços do marido.',
      costume: 'Do nascer ao pôr do sol, cada catador procura na cinza uma coisa perdida que não seja sua. O que se acha é devolvido a quem perdeu ou posto na pedra do portão, e ninguém cata ouro nesse dia. À noite, a turma conta em voz alta o que foi achado, e quem não achou nada é consolado com água.',
      precos: 0, perigo: 0 }
  ]
};

/* =====================================================================
   O IMPÉRIO VERDEJANTE, DA VIDA (inspiração indiana): Aelvarin, Planície Rubra
   ===================================================================== */
REINOS.vida = {
  id: 'vida',
  n: 'Império Verdejante',
  titulo: 'a Roda Verde',
  inspiracao: 'indiana',
  regioes: ['aelvarin', 'planicie_rubra'],
  coracao: 'aelvarin',
  capital: 'coracao_seiva',
  soberano: { n: 'Sylwen Maraluz', titulo: 'a Imperatriz Verdejante, a Raiz que Bate, Mãe de Todas as Folhas', imp: 'vida' },
  cores: ['#4f7a3e', '#c9a13a', '#7a2a1e', '#0c140c'],
  emblema: 'uma roda de oito raios feita de raízes, com uma gota dourada no meio',
  cosmologia: 'O mundo é uma árvore que nasceu da gema de um ovo de ouro: a copa tem sete andares de céu, e no mais alto bebe o rei dos deuses; o tronco é o mundo dos vivos; as raízes são o mundo dos mortos e o reino das serpentes. Tudo gira na Roda, conforme o peso dos atos, e cada um nasce num galho, que é o seu dever. Esta é a Estação do Ferro, a última das quatro.',
  resumo: 'O mundo é uma árvore que nasceu da gema de um ovo de ouro, e tudo gira na Roda: o que vive morre, vira cinza, desce pelo rio e volta em outro corpo, mais leve ou mais pesado conforme o peso dos atos. Esta é a Estação do Ferro, a última e a pior, e ela acaba com a dança do Dançarino. Desde a Noite das Tochas, o fogo é o pior crime de Aelvarin.',
  deuses: [
    { id: 'saelvan', n: 'Saelvan', epiteto: 'o Bebedor da Seiva Primeira', chefe: true, dominio: 'rei dos deuses, chuva, trovão, a taça', simbolo: 'o mastodonte branco de sete trombas; a taça',
      desc: 'Rei de pele dourada e quatro braços, montado num mastodonte branco de sete trombas, com a taça, o raio, a rede de chuva e uma mão aberta para receber. Bebeu primeiro a Seiva Primeira e reina na copa; vence os Sem-Taça e depois os teme, porque eles sempre voltam.',
      juras: ['"Pela taça de Saelvan."', '"Que o mastodonte branco me pise se eu mentir."'] },
    { id: 'ishvel', n: 'Ishvel', epiteto: 'o Sonhador', dominio: 'a conservação do mundo, o sonho, as Descidas', simbolo: 'a serpente de três cabeças em que dorme; a concha e o disco',
      desc: 'Azul-escuro como água funda, de quatro braços, deitado sobre a Serpente Sem-Fim, cujas três cabeças se abrem como um guarda-sol sobre ele. O mundo é o sonho dele; quando o mundo se perde, desce em outro corpo para endireitá-lo. Já desceu nove vezes; a décima vem no fim da estação, num cavalo branco, com uma espada de fogo.',
      juras: ['"Pelo sonho de Ishvel."'] },
    { id: 'kaelor', n: 'Kaelor', epiteto: 'o Dançarino da Cinza', dominio: 'destruição e recomeço, o asceta, o fogo que limpa', simbolo: 'o tambor de cintura, o terceiro olho de fogo, a garganta preta',
      desc: 'Asceta magro coberto de cinza branca, de cabelo emaranhado preso com uma folha em meia-lua, tambor numa mão e chama na outra, garganta preta do veneno que bebeu no Batimento e um terceiro olho de fogo fechado. Quando a estação acaba, abre o olho e dança. Culto proibido desde a Noite das Tochas.',
      juras: ['"Pela garganta preta de Kaelor."'] },
    { id: 'hiranel', n: 'Hiranel', epiteto: 'o de Quatro Rostos', dominio: 'a criação, o ovo de ouro, a primeira palavra', simbolo: 'quatro rostos e a flor de onde nasceu',
      desc: 'Velho de barba branca e quatro rostos, sentado numa flor de ouro, com os quatro livros dos cantos. Nasceu do ovo de ouro e criou os mundos; mentiu uma vez, dizendo que tinha achado o topo da coluna de fogo sem fim, e foi amaldiçoado a não ter templo.',
      juras: ['"Pelos quatro rostos, que veem para todo lado."'] },
    { id: 'suvena', n: 'Suvena', epiteto: 'a da Flor que Não Murcha', dominio: 'a fartura, a beleza, a sorte', simbolo: 'a flor pesada de ouro; as moedas que caem das mãos',
      desc: 'Mulher dourada sentada numa flor pesada, com moedas caindo das palmas e dois mastodontes derramando água sobre ela. Saiu do Mar de Seiva no Batimento e escolheu Ishvel. Os humanos a chamam de "a que nunca passou fome".',
      juras: ['"Pela flor de Suvena."'] },
    { id: 'rudhira', n: 'Rudhira', epiteto: 'a Mãe Rubra', dominio: 'a guerra justa, a mãe que protege matando, o sangue', simbolo: 'os muitos braços armados; a leoa',
      desc: 'Mulher de pele vermelha e dezoito braços armados, montada numa leoa, de língua para fora e colar de dentes. Matou o Semente-de-Sangue, de quem cada gota que caía virava outro igual, bebendo todo o sangue antes que tocasse a terra. Dorme desde a Ofensa Esquecida.',
      juras: ['"Pela língua da Mãe Rubra."', '"Que Rudhira me beba se eu faltar."'] },
    { id: 'jalavi', n: 'Jalavi', epiteto: 'a Que Desceu', dominio: 'o rio sagrado, a limpeza, a passagem dos mortos', simbolo: 'o jarro e o crocodilo',
      desc: 'Mulher de água montada num crocodilo, com um jarro que nunca esvazia. Descia do céu tão forte que ia afogar o mundo, e o Dançarino a aparou no cabelo para que caísse devagar. Era no rio dela que se entregava a cinza dos mortos.',
      juras: ['"Pela água de Jalavi."'] },
    { id: 'bhadu', n: 'Bhadu', epiteto: 'o Abridor de Caminhos', dominio: 'os começos, os obstáculos, a escrita, os viajantes', simbolo: 'a cabeça de mastodonte de presa quebrada; o rato',
      desc: 'Homem barrigudo de cabeça de mastodonte, presa quebrada, montado num rato, com um doce numa mão e um machado na outra. Quebrou a presa para usá-la de pena quando a pena do Grande Canto partiu no meio do ditado. O deus mais amado dos clareiros, porque é pequeno.',
      juras: ['"Pela presa quebrada de Bhadu."'] },
    { id: 'dharu', n: 'Dharu', epiteto: 'o Primeiro que Morreu', dominio: 'o rei dos mortos, o dever, o juízo', simbolo: 'o búfalo preto e o laço',
      desc: 'Rei verde-escuro, de coroa e laço, montado num búfalo preto, com um escriba ao lado que anota tudo o que cada um fez. Foi o primeiro homem a morrer e achou o caminho; por isso julga o peso dos atos.',
      juras: ['"Pelo laço de Dharu."'] },
    { id: 'anaru', n: 'Anaru', epiteto: 'a Boca dos Deuses', dominio: 'o fogo das oferendas, o mensageiro, a lareira', simbolo: 'duas cabeças de chama e sete línguas',
      desc: 'Homem vermelho de duas cabeças de chama e sete línguas, montado num carneiro. Tudo o que se queima chega aos deuses pela boca dele. Proibido com o fogo; o fogo de cozinha das aldeias fica num buraco com tampa, para Anaru não levar recado.',
      juras: ['"Pelas sete línguas de Anaru."'] },
    { id: 'darvan', n: 'Darvan', epiteto: 'o Rei Sem Taça', dominio: 'o rei dos Sem-Taça; a generosidade, a volta', simbolo: 'o guarda-sol de folha e a marca de um pé no alto da cabeça',
      desc: 'Rei de pele escura e guarda-sol de folha, o melhor dos reis. Deu três passos de terra a um anão, que era Ishvel disfarçado, e o anão cobriu o mundo com dois e, com o terceiro, o pisou para debaixo da terra. Volta uma vez por ano para ver o seu povo.',
      juras: ['"Pelo rei que volta."'] }
  ],
  lacuna: { onde: 'Clareiras do Machado e os relevos de Coração-de-Seiva', pista: 'Em todos os relevos antigos, o Dançarino dança com o braço esquerdo em volta de um vazio do tamanho de uma mulher, e a pedra ali foi raspada até ficar lisa. Nas Clareiras do Machado há um terreno quadrado onde nada cresce, com três degraus que não levam a lugar nenhum. As parteiras cantam uma cantiga de ninar que tem um buraco no meio do refrão, e cantarolam no lugar do nome.' },
  alem: {
    n: 'o tribunal de Dharu e a Roda',
    desc: 'A alma vai ao tribunal de Dharu, que pesa o lastro dos atos, e volta à Roda em outro corpo. No rito antigo, o morto era queimado na margem do rio e a cinza entregue à água.',
    limiar: 'o Umbigo da Roda',
    porque: 'Desde a Noite das Tochas não há fogo, sem fogo não há cinza, e sem cinza o rio não leva ninguém: a Roda emperrou. Na Planície Rubra, o Semente-de-Sangue voltou, cada gota de soldado que cai na terra levanta outro, e a Mãe Rubra dorme.'
  },
  ritos: [
    'A fila do Dízimo, sem que ninguém mande, de nuca à mostra.',
    'A fita da casca na árvore da praça e o nome sussurrado de volta ao anoitecer.',
    'O doce no batente para Bhadu, antes de toda viagem, casamento e colheita.',
    'A queima escondida das cascas, à noite, longe da aldeia, e a cinza soprada ao vento do centro do mundo.',
    'A dispensa da Planície, dita em nome de Dharu.',
    'O tapete de pétalas na porta na Volta do Rei Sem Taça.'
  ],
  arquitetura: 'Os elfos fazem crescer: templos de madeira viva em forma de broto, estreitando em camadas, cobertos de milhares de figuras em alto-relevo que se mexem devagar ao longo dos anos; salões de raízes com colunas que descem do teto como cordas torcidas; poços em degrau de dez andares com escadarias de raiz e jarras de vaga-lumes; na Planície, escadarias de pedra que descem ao rio.',
  vestes: 'Os elfos de tecido que parece folha viva, joias de seiva e uma gota dourada pintada na testa depois da colheita; os humanos de linho cru e casca batida, lenço no cabelo das mulheres; os ascetas só de cinza, pano na cintura e contas de bolota.',
  comida: 'Pão de bolota, sopa de urtiga, cogumelo de tronco, mel de flor de carne, a fruta que não apodrece e, nas festas humanas, bolinhas de mel para Bhadu no batente. Os ascetas não comem nada cozido; os elfos quase não comem: bebem.',
  festas: [
    { id: 'aelvarin_fitas', dia: 15, dur: 1, n: 'Dia das Fitas Novas', reg: 'aelvarin' },
    { id: 'planicie_cocheiro', dia: 30, dur: 1, n: 'O Canto do Cocheiro', reg: 'planicie_rubra' },
    { id: 'planicie_temporada', dia: 91, dur: 3, n: 'Troca de Temporada', reg: 'planicie_rubra' },
    { id: 'aelvarin_solsticio', dia: 135, dur: 1, n: 'Banquete do Solstício', reg: 'aelvarin' },
    { id: 'planicie_circulo', dia: 150, dur: 1, n: 'O Grande Círculo', reg: 'planicie_rubra' },
    { id: 'aelvarin_colheita', dia: 200, dur: 2, n: 'A Colheita de Outono', reg: 'aelvarin' },
    { id: 'aelvarin_rei', dia: 250, dur: 1, n: 'A Volta do Rei Sem Taça', reg: 'aelvarin' },
    { id: 'planicie_contagem', dia: 268, dur: 2, n: 'Dia da Contagem', reg: 'planicie_rubra' },
    { id: 'vida_lamparinas', dia: 285, dur: 1, n: 'A Noite das Lamparinas Frias', reg: 'aelvarin', desc: 'Os elfos enchem Coração-de-Seiva de jarras de vaga-lumes no lugar de lamparinas, porque fogo é crime.' }
  ],
  ditados: ['"Melhor cumprir mal o próprio galho do que bem o galho de outro."', '"Ishvel sonha."', '"Quem tem doce no batente tem caminho aberto."', '"Toda gota que cai levanta alguém."'],
  juramentos: ['"Pela taça de Saelvan."', '"Pelo laço de Dharu."', '"Pela língua da Mãe Rubra."', '"Pelo rei que volta."'],
  saudacoes: ['"Que Bhadu te abra o caminho."', '"Galho firme."'],
  heresias: [
    { n: 'Os Podadores', desc: '"Árvore é madeira, madeira queima." O refrão é um verso velho do hino do Dançarino.' },
    { n: 'Os Ascetas da Cinza', desc: 'O fogo como sacramento; queimam os mortos às escondidas e cobrem o corpo com a cinza.' },
    { n: 'A fé do Rei Sem Taça', desc: 'A taça foi roubada dos humanos, e não pelos humanos.' },
    { n: 'A Fila Vazia', desc: 'Não fazer a fila no dia da colheita, todos juntos, sem violência.' },
    { n: 'O Fogo Branco', desc: 'A pregação da Alva, que os elfos confundem com o culto do Dançarino.' },
    { n: 'A Morte Una', desc: 'A heresia de quem quer que a Roda pare de vez.' }
  ],
  lendas: [
    'O Príncipe Varuth largou o arco no meio do campo, e o cocheiro dele abriu a boca e lhe mostrou o mundo inteiro lá dentro.',
    'Amora seguiu o Primeiro que Morreu até a fronteira e lhe fez perguntas tão boas que ele lhe devolveu o marido.',
    'A Coluna de Fogo: o de Quatro Rostos e o Sonhador procuraram as pontas de uma coluna de fogo sem fim; um voltou dizendo que não achou, o outro mentiu que achou, e a coluna era o Dançarino.'
  ],
  monstros: {
    best: ['driade', 'guardiao_seiva', 'arvore_desperta', 'srd_arvore_ancia', 'n_enforcada', 'a_tecelao', 'srd_dragao_verde_jovem', 'srd_urso_coruja', 'aranha_gigante', 'srd_bruxa_verde', 'srd_lobisomem', 'srd_monte_rastejante', 'srd_vrock', 'srd_espada_voadora', 'srd_esqueleto_cavalo', 'srd_abutre_gigante', 'srd_hiena_gigante', 'n_pelotao', 'a_alferes', 'srd_dretch'],
    faltam: ['os Anelados (gente-serpente das raízes, guardiões de joias e de ovos)', 'o Semente-de-Sangue (chefe da Planície: cada golpe que o fere solta uma cria)', 'o Gavião-Rei (pássaro enorme, inimigo das serpentes)']
  },
  luz: 'o Fogo Branco',
  profecia: 'No fim da Estação do Ferro virá a Décima Descida, num cavalo branco, com uma espada de fogo, e os deuses vão cair da copa como frutas maduras.',
  queda: {
    deus: 'saelvan',
    titulo: 'A Queda da Copa',
    luz: 'No alto, a copa da árvore do mundo se abre como um telhado de folhas arrancado pelo vento, e por ali entra uma luz branca que não é de fogo nem de sol. Uma fileira de figuras brancas de espada desce em diagonal pela esquerda, por entre os galhos, que se afastam para deixá-las passar. No vértice, pequeno, um estandarte de madeira crua.',
    meio: 'Saelvan despenca de cima do mastodonte branco, as sete trombas para o ar, a taça derramando seiva dourada em arco; os deuses de muitos braços caem com os braços abertos em leque, como estrelas de mar, em diagonais cruzadas; Ishvel acorda no meio do tombo e escorrega da serpente; Suvena cai com as moedas saindo das mãos como chuva. Só o Dançarino não resiste: cai dançando, de olhos fechados, com o tambor batendo.',
    baixo: 'As torres-broto racham de alto a baixo e as figuras dos relevos param de se mexer; os canais de seiva estouram e escorrem pelo tronco; o Alambique tomba; elfos de joelhos, envelhecendo de uma vez, olham as próprias mãos. Sacerdotes de olhos pintados nas pálpebras e boca aberta sem som. Entre as raízes, no escuro, uma das três cabeças de uma serpente de ouro se recolhe.',
    cores: ['#ffffff', '#4f7a3e', '#c9a13a', '#7a2a1e', '#0c140c'],
    efeito: 'Os sacerdotes da Seiva perdem a voz por uma lua; as figuras dos templos param de se mexer; a seiva escurece; as cascas da praça param de sussurrar.'
  }
};

REINOS_ACRESCIMOS.aelvarin = {
  juramentos: [
    '"Pela presa quebrada de Bhadu." (jura humana, de feira e de estrada, com a mão no batente)',
    '"Pela taça de Saelvan." (jura élfica, dita sem olhar para humanos)',
    '"Pelo rei que volta." (jura das aldeias, só entre os de casa, com um dedo no chão)',
    '"Pela garganta preta." (jura dos Podadores e dos ascetas, nunca dita perto de elfo)'
  ],
  expressoes: [
    '"Ishvel sonha." (dá certo sem motivo; e também: ninguém sabe por que, então não pergunte)',
    '"Mastodonte branco!" (espanto élfico, raro, quando um elfo se esquece)',
    '"Doce no batente." (agrado, gorjeta; e também: pedido de licença)',
    '"Isso é lastro." (é culpa, e vai pesar; dito de quem faz coisa ruim)'
  ],
  proverbios: ['"Melhor cumprir mal o próprio galho do que bem o galho de outro."', '"Quem tem doce no batente tem caminho aberto."', '"O rio não leva quem não virou cinza."'],
  saudacoes: [
    '"Que Bhadu te abra o caminho." (saudação humana de quem chega de viagem)',
    '"Galho firme." (saudação élfica a quem cumpre o seu dever; dita a servo, é elogio e ameaça)'
  ],
  lendas: [
    'A Metade Derrubada: nos relevos velhos de Coração-de-Seiva, o Dançarino dança com o braço esquerdo em volta de um vazio do tamanho de uma mulher, e a pedra ali foi raspada até ficar lisa. Nas Clareiras do Machado há um terreno quadrado onde nada cresce, com três degraus que não levam a lugar nenhum.',
    'O Batimento: os deuses e os Sem-Taça bateram o Mar de Seiva com uma montanha e uma serpente de ouro de três cabeças, e os deuses roubaram a taça da seiva que não deixa morrer. Os elfos dizem que os humanos são filhos dos Sem-Taça e por isso pagam; as avós dizem que um dia o rei deles volta para cobrar.',
    'A Décima Descida: o Sonhador já desceu nove vezes ao mundo em outro corpo, e a décima vai ser num cavalo branco, com uma espada de fogo, no fim da estação. Os Mordomos dizem que ainda falta muito; as parteiras dizem que falta pouco.'
  ],
  pequenas: [
    'Uma mãe deixa uma bolinha de mel no batente antes de mandar o filho para a estrada, e uma formiga chega antes do deus.',
    'Um elfo de Galho Alto passa com uma gota dourada pintada na testa, e a criada que o segue tem o cabelo branco e vinte anos.',
    'Uma parteira cantarola uma cantiga de ninar e, no meio do refrão, fica só murmurando, e o bebê dorme justo nessa parte.',
    'Num relevo de madeira viva da ponte, uma dançarina de pedra mudou de lugar desde a última estação, e ninguém lembra para onde ela olhava antes.',
    'Um menino desenha uma roda de oito raios na terra com um graveto, e a avó apaga com o pé e desenha de novo, mais bonita.'
  ],
  festas: [
    { id: 'aelvarin_rei', n: 'A Volta do Rei Sem Taça', dia: 250, dur: 1,
      desc: 'Uma vez por ano, dizem as aldeias humanas, o Rei Sem Taça volta de debaixo da terra para ver se o seu povo está bem.',
      costume: 'Cada família faz um tapete de pétalas e folhas coloridas na porta de casa, cozinha o melhor que tem e põe um prato a mais na mesa, para o rei. Os elfos fingem não ver; os Mordomos anotam quais casas tinham comida demais, e na colheita seguinte essas casas pagam primeiro. Mesmo assim, ninguém deixa de fazer o tapete.',
      precos: 5, perigo: 0 }
  ]
};

REINOS_ACRESCIMOS.planicie_rubra = {
  juramentos: [
    '"Pela língua da Mãe Rubra." (jura de mercenário da Seiva, com a lâmina encostada na própria língua)',
    '"Pelo laço de Dharu." (jura de par: quem faltar, o laço o puxa primeiro)',
    '"Por Hastor e pela lança." (jura dos que lutam por Ferro nesta temporada)',
    '"Que Rudhira me beba se eu faltar." (jura antes do Círculo, cuspindo sangue na areia)'
  ],
  expressoes: [
    '"Semente-de-sangue!" (xingamento: gente que só traz mais gente ruim, ou briga que se multiplica)',
    '"A Mãe Rubra dorme." (está tudo perdido; ninguém vai acabar com isso)',
    '"Cocheiro!" (quem dá conselho que ninguém pediu; e também: o amigo que diz a verdade na hora certa)'
  ],
  proverbios: ['"Toda gota que cai levanta alguém."', '"Faz o serviço e não morde o fruto."', '"Deus de Ferro paga o dente; deusa da Seiva bebe o sangue."'],
  saudacoes: ['"Que a Mãe Rubra durma." (deseja-se a quem vai para a linha: que não haja carnificina hoje)'],
  lendas: [
    'O Campo do Dever: os cantos da Vida dizem que nesta planície foi cantada, antes de acontecer, a guerra de duas famílias primas no fim de uma estação, e que a guerra de agora é essa.',
    'O Semente-de-Sangue: havia um Sem-Taça de quem cada gota de sangue que caía no chão virava outro igual. A Mãe Rubra o matou bebendo todo o sangue antes que tocasse a terra. As lavadeiras dizem que ele voltou e que é por isso que os soldados levantam.',
    'O Tambor que Ninguém Toca: os tambores de guerra que se ouvem na Planície sem tocador são, dizem os ascetas, o tambor do Dançarino, afinando para a dança do fim.'
  ],
  pequenas: [
    'Uma lavadeira de lenço vermelho reza baixinho para uma mãe de muitos braços cujo nome não sabe, batendo roupa na escada de pedra do rio.',
    'Um mercenário pinta no escudo uma mulher vermelha montada numa leoa e paga uma rodada para quem souber o nome dela.',
    'Na véspera de uma batalha, um velho sobe num carro quebrado e começa a recitar, e os dois lados da linha param de afiar as lâminas para ouvir.'
  ],
  festas: [
    { id: 'planicie_cocheiro', n: 'O Canto do Cocheiro', dia: 30, dur: 1,
      desc: 'A noite em que se recita, nas duas linhas, o diálogo do príncipe que não queria lutar contra os primos e do cocheiro que lhe ensinou a agir sem morder o fruto da ação.',
      costume: 'O soldado mais velho de cada lado sobe num carro de guerra parado e recita de memória, a noite inteira. As duas linhas escutam caladas, e ninguém ataca até o fim do canto. Quem dorme durante o canto paga a bebida da companhia; quem chora não paga nada.',
      precos: 0, perigo: -2 }
  ]
};

/* =====================================================================
   O IMPÉRIO DO VÉU (inspiração grega): Marés Cinzentas
   ===================================================================== */
REINOS.veu = {
  id: 'veu',
  n: 'Império do Véu',
  titulo: 'a Conta do Mar',
  inspiracao: 'grega',
  regioes: ['mares_cinzentas'],
  coracao: 'mares_cinzentas',
  capital: 'palacio_afogado',
  soberano: { n: 'Morwenna', titulo: 'a Imperatriz Afogada, a Cobradora, Senhora do Coral Negro, a Mãe que Espera', imp: 'veu' },
  cores: ['#4e6474', '#101418', '#e6e8e4', '#2a1f24'],
  emblema: 'uma pedra furada com uma corda passando pelo furo',
  cosmologia: 'O mundo tem três mares. O Mar de Cima é o céu, a chuva é a espuma dele, e do outro lado moram os deuses desde que o monte deles afundou. O Mar do Meio é o das ilhas. O Mar de Baixo fica atrás do Véu, a pele entre os vivos e os mortos: lá correm o Esquecedouro e, escondida, a Fonte da Lembrança, e lá fica a Outra Margem. Debaixo de tudo, numa rede de bronze, o Velho do Abismo se mexe, e as ilhas tremem.',
  resumo: 'As ilhas eram montanhas, e na mais alta moravam os deuses; numa noite o mar subiu, e os deuses ficaram do outro lado do véu. Nas ilhas ninguém reza para a Imperatriz: paga-se. Dos deuses se fala no passado, como de parentes que emigraram, e os mergulhadores de pérola conhecem as colunas dos templos afogados.',
  deuses: [
    { id: 'aitheron', n: 'Aitheron', epiteto: 'o Rei das Tempestades', chefe: true, dominio: 'céu, raio, reis, juras, o hóspede', simbolo: 'o raio e a águia branca',
      desc: 'Homem enorme de barba de nuvem e cabelo de chuva, num trono de nuvem preta, com o raio na direita e uma águia branca no punho esquerdo. O mais novo, o que a mãe escondeu trocando por uma pedra; derrotou o Velho do Abismo e tirou na sorte o céu. Quem bate à porta pode ser ele disfarçado.',
      juras: ['"Por Aitheron e pelo sal."', '"Que o raio me ache no mar se eu mentir."'] },
    { id: 'enosor', n: 'Enosor', epiteto: 'o Sacudidor de Ilhas', dominio: 'o mar, os terremotos, os cavalos, os barcos', simbolo: 'o arpão de três dentes',
      desc: 'Velho musculoso de barba verde de alga, numa concha puxada por cavalos de rabo de peixe, com um arpão de três dentes. Tirou o mar na sorte e nunca se conformou; quando bate o arpão no fundo, as ilhas tremem.',
      juras: ['"Pelo arpão de Enosor."'] },
    { id: 'nyktor', n: 'Nyktor', epiteto: 'o Senhor Invisível', dominio: 'os mortos, as riquezas de baixo, as pérolas', simbolo: 'o elmo que não se vê e o cão de três cabeças',
      desc: 'Rei pálido de manto preto que ninguém vê, porque usa o elmo que esconde, com um cão de três cabeças deitado ao lado. Tirou os mortos na sorte e foi o único que não reclamou. Ninguém diz o nome dele de dia: chamam-no o Rico, ou o de Baixo.',
      juras: ['"Pelo Rico, que tudo guarda."'] },
    { id: 'rhoa', n: 'Rhoa', epiteto: 'a da Romã', dominio: 'a primavera, a semente, a descida e a volta', simbolo: 'a romã aberta e a tocha',
      desc: 'Moça de cabelo escuro com uma romã aberta e uma tocha. Desceu por vontade própria ao reino de Nyktor para levar luz aos afogados, comeu sete sementes e por isso passa metade do ano embaixo; quando ela desce, é outono.',
      juras: ['"Pelas sete sementes de Rhoa."'] },
    { id: 'ankar', n: 'Ankar', epiteto: 'o Barqueiro', dominio: 'a travessia dos mortos', simbolo: 'o barco preto e a escama debaixo da língua',
      desc: 'Velho magro de barba suja, num barco preto de remo comprido, que cobra uma escama de prata posta debaixo da língua do morto. Quem não tem escama espera cem anos na praia. Desde o Tributo, dizem, ele não vem mais buscar as crianças.',
      juras: ['"Pela escama de Ankar."'] },
    { id: 'redeiras', n: 'As Três Redeiras', epiteto: 'Desma, Metra e Temna', dominio: 'o destino: a que dá o nó, a que mede, a que corta', simbolo: 'a rede, a braça e a tesoura',
      desc: 'Três velhas numa gruta do fundo do mar consertando uma rede que não acaba: Desma dá o nó de cada vida, Metra mede com a braça, Temna corta. Nem Aitheron manda nelas. Alguém roubou a tesoura de Temna, e desde então os fios não se cortam: se esgarçam.',
      juras: ['"Pelo nó de Desma."', '"Pela tesoura que Temna perdeu."'] },
    { id: 'lykaros', n: 'Lykaros', epiteto: 'o Arqueiro da Luz', dominio: 'a profecia, a música, a peste e a cura', simbolo: 'o arco, a lira e a concha do oráculo',
      desc: 'Moço de cabelo de ouro, arco de prata e lira, com uma concha grande no ombro. Matou a serpente que guardava a gruta da profecia; as flechas dele trazem a peste e a cura. A Sibila da Torre de Coral responde em nome dele, em versos que servem para os dois lados.',
      juras: ['"Pela concha de Lykaros."'] },
    { id: 'sophra', n: 'Sophra', epiteto: 'a de Olhos Cinzentos', dominio: 'a sabedoria, a estratégia, o tear das velas', simbolo: 'a coruja de sal e a lança',
      desc: 'Mulher alta de capacete puxado para trás, olhos cinzentos como o mar, lança e uma coruja branca de sal no ombro. Nasceu armada da cabeça do pai depois de uma dor de cabeça que durou um inverno; ensinou o tear das velas e a esperar a maré certa.',
      juras: ['"Pelos olhos cinzentos de Sophra."'] },
    { id: 'anadia', n: 'Anadia', epiteto: 'a Nascida da Espuma', dominio: 'o amor, a beleza, o desejo do retorno', simbolo: 'a concha aberta e a pomba do mar',
      desc: 'Mulher de cabelo de espuma que a cobre como um manto, de pé numa concha aberta, com uma pomba do mar no ombro. O desejo de voltar para casa, que todo marinheiro sente, é dela. As ilhas não se casam mais em nome dela.',
      juras: ['"Pela espuma de Anadia."'] },
    { id: 'hodeu', n: 'Hodeu', epiteto: 'o dos Caminhos de Água', dominio: 'mensageiro, viajantes, ladrões, guia das almas', simbolo: 'o bastão com duas serpentes e as sandálias de asas',
      desc: 'Moço magro de chapéu de aba larga e sandálias com asas, com um bastão em que se enrolam duas serpentes. Roubou os peixes de Enosor no dia em que nasceu e se safou com uma mentira bonita. Guia as almas até o barco de Ankar.',
      juras: ['"Por Hodeu, que sabe o caminho."'] }
  ],
  lacuna: { onde: 'Torre de Coral e os barcos velhos', pista: 'As velhas dizem que as Redeiras eram três e mais uma, e o nome da quarta, dito num barco, obriga a raspar o casco inteiro. A trempe de bronze do oráculo tem quatro pés, e um foi serrado. Nas proas dos barcos mais antigos, a figura de mulher teve o rosto raspado a faca, e ninguém lembra quem raspou.' },
  alem: {
    n: 'a Outra Margem',
    desc: 'A alma desce pelo Véu de Baixo, paga a escama, atravessa no barco preto de Ankar, bebe do Esquecedouro e chega à Outra Margem, onde Nyktor reina. Os iniciados da Romã não bebem do Esquecedouro: procuram a Fonte da Lembrança e chegam sabendo quem são.',
    limiar: 'a Outra Margem',
    porque: 'O Véu tem furos, e a Imperatriz costura com luto. As velhas dizem também que o Barqueiro parou de vir e que, desde que roubaram a tesoura de Temna, os fios se esgarçam, e os mortos esgarçados voltam pela borda do pano.'
  },
  ritos: [
    'A encosta mais alta, de costas para a água, com a pedra furada amarrada sobre o peito.',
    'A escama de prata debaixo da língua, para o Barqueiro, com a ponta virada para o sul.',
    'O primeiro peixe torto da rede, jogado de volta para Enosor.',
    'O seixo na mão do recém-nascido, em memória da Mãe que Deu a Pedra.',
    'O nó da Decana: a viúva mais velha dá o primeiro nó da rede no começo do ano.',
    'O caldo da romã, bebido antes de descer às grutas dos Mistérios.'
  ],
  arquitetura: 'Templos afogados nas encostas, de colunas de mármore cinzento com sulcos verticais e capitel em almofada, frontões triangulares comidos de coral que mostram a guerra dos filhos contra o Velho; o Palácio Afogado de coral negro sobre o cume do monte dos deuses; a Torre de Coral que cresceu, com a fenda do oráculo; o Teatro das Marés cavado na falésia, cujo palco a maré cobre e descobre; galerias de redes de colunas de madeira de naufrágio.',
  vestes: 'Lã encerada, pano de vela remendado e botas de foca; nas festas, a túnica de vela presa nos ombros com dois alfinetes de osso; o xale preto molhado das viúvas; máscaras de casca de tartaruga no teatro.',
  comida: 'Bacalhau seco, caldo de cabeça de peixe, pão de alga, mexilhão na brasa; o caldo da romã dos Mistérios; e, na Noite do Barqueiro, um prato de feijão cozido posto na soleira para os mortos.',
  festas: [
    { id: 'mares_remos', dia: 60, dur: 1, n: 'Festa dos Remos Enterrados', reg: 'mares_cinzentas' },
    { id: 'mares_pote', dia: 160, dur: 2, n: 'Sair do Pote', reg: 'mares_cinzentas' },
    { id: 'mares_barqueiro', dia: 240, dur: 1, n: 'A Noite do Barqueiro', reg: 'mares_cinzentas' },
    { id: 'veu_romas', dia: 270, dur: 3, n: 'A Descida de Rhoa', reg: 'mares_cinzentas', desc: 'Os Mistérios da Romã, nas grutas do mar: quem passa por eles não tem medo do fundo.' },
    { id: 'mares_toucas', dia: 330, dur: 1, n: 'Noite das Toucas', reg: 'mares_cinzentas' }
  ],
  ditados: ['"Quem bate à porta pode ser Aitheron."', '"Desma dá o nó, Metra mede, e Temna perdeu a tesoura."', '"O Rico guarda tudo e não devolve nada."', '"Quem desce com a romã volta com a primavera."'],
  juramentos: ['"Por Aitheron e pelo sal."', '"Pelo nó de Desma."', '"Pelo arpão de Enosor."', '"Pela escama de Ankar."'],
  saudacoes: ['"Que a rede de Metra seja comprida."', '"Hóspede é de Aitheron."'],
  heresias: [
    { n: 'A Ordem do Último Sino', desc: 'Quem toca sino chama o Último.' },
    { n: 'Os do Farol', desc: 'Acender o farol, que na única noite em que acendeu fez todos os afogados subirem até a luz.' },
    { n: 'Os Órficos do Canto', desc: 'A alma é uma faísca presa na carne por um crime antigo dos deuses; não se come carne e não se bebe do Esquecedouro.' },
    { n: 'O Barco das Famílias', desc: 'Tirar crianças das ilhas é roubar da conta do mar.' },
    { n: 'A Morte Una', desc: 'A heresia de fechar a conta do mar de uma vez, levando todos os mortos de todas as luas.' }
  ],
  lendas: [
    'Lisandro das Mil Ilhas levou dez anos para voltar para casa entre monstros e deuses, e quando voltou só o cão o reconheceu.',
    'Mirandel desceu ao Mar de Baixo cantando para trazer de volta a mulher afogada, e o Rico deixou, desde que ele não olhasse para trás antes da praia; ele olhou.',
    'Estela que Ninguém Ouvia dizia a verdade e não era acreditada, e avisou a ilha da Maré que Subiu.'
  ],
  monstros: {
    best: ['harpia', 'srd_bruxa_mar', 'srd_merrow', 'afogado', 'afogado_real', 's_vigia_coral', 'l_coletor_mares', 'srd_hidra', 'srd_esqueleto_minotauro', 'srd_quimera', 'srd_chuul', 'srd_aboleth', 's_velho_recife', 'srd_tubarao_cacador'],
    faltam: ['a Boca e o Redemoinho (dois monstros num estreito: o barco escolhe a quem perder)', 'o Cão de Três Cabeças de Nyktor (guarda a entrada do Mar de Baixo)', 'os Ferreiros de Um Olho (gigantes de forja presos debaixo do vulcão de uma ilha)']
  },
  luz: 'a Manhã do Outro Lado',
  profecia: 'Quando o véu rasgar, os deuses vão cair no mar como gaivotas mortas, e a manhã vai chegar do outro lado, por cima da água.',
  queda: {
    deus: 'aitheron',
    titulo: 'A Queda do Mar de Cima',
    luz: 'No alto, o céu, que nas ilhas é o mar de cima, racha como gelo de lago, e por cima da rachadura não há mais água: há uma luz branca e sem ondas. Pela direita alta desce uma fileira de figuras brancas de espada, em diagonal, sobre a crista das nuvens. No vértice, pequeno, um estandarte de madeira crua.',
    meio: 'Aitheron cai de cabeça com o raio virado para cima, a águia branca soltando-se do punho; Enosor despenca com o arpão de três dentes, e os cavalos de rabo de peixe se debatem no ar; Anadia afunda de volta na espuma de onde nasceu; Hodeu perde as asas das sandálias, que caem como penas soltas; Lykaros solta a lira, e a lira toca sozinha enquanto cai. As Três Redeiras caem enroladas na própria rede.',
    baixo: 'As colunas dos templos afogados desabam debaixo da água, em câmera lenta; estátuas de mármore afundam de pé; a trempe do oráculo vira; o teatro na falésia racha no meio; os barcos pretos de Ankar boiam vazios. Os sacerdotes do Véu, de olhos pintados nas pálpebras, abrem a boca e sai só água. No fundo, entre os restos de uma rede de bronze, um olho dourado do tamanho de uma vela se abre e se fecha.',
    cores: ['#ffffff', '#4e6474', '#101418', '#e6e8e4', '#c9a25f'],
    efeito: 'A Sibila perde a voz; as conchas da Torre param de falar; as ilhas tremem por três dias; as pérolas de fôlego se calam.'
  }
};

REINOS_ACRESCIMOS.mares_cinzentas = {
  juramentos: [
    '"Por Aitheron e pelo sal." (a jura grande das ilhas, feita na porta de casa, onde o deus do hóspede pode estar)',
    '"Pelo nó de Desma." (jura de viúva, dando um nó na rede de quem ouve)',
    '"Pela escama de Ankar." (jura de quem aceita morrer sem barqueiro se faltar)',
    '"Pelo arpão de Enosor." (jura de pescador, batendo três vezes no casco)'
  ],
  expressoes: [
    '"O Rico guardou." (perdeu-se no fundo, e não volta)',
    '"Temna perdeu a tesoura." (coisa que não termina nunca; e também: gente que não morre)',
    '"Cara de Hodeu." (xingamento: contrabandista, mentiroso bonito)',
    '"Pela espuma!" (espanto de moço; os velhos acham indecente)'
  ],
  proverbios: ['"Quem bate à porta pode ser Aitheron."', '"Desma dá o nó, Metra mede, e Temna perdeu a tesoura."', '"Quem desce com a romã volta com a primavera."'],
  saudacoes: [
    '"Hóspede é de Aitheron." (o que se diz ao abrir a porta a um estranho; ele responde "e o sal é do mar")',
    '"Que a rede de Metra seja comprida." (deseja-se a quem faz anos, baixinho, para o mar não ouvir)'
  ],
  lendas: [
    'A Quarta: as velhas dizem que as Redeiras eram três e mais uma, e que o nome da quarta, dito num barco, obriga a raspar o casco inteiro. Nas proas dos barcos mais antigos, a figura de mulher teve o rosto raspado a faca, e ninguém lembra quem raspou.',
    'O Monte Cimeiro: debaixo do Palácio Afogado fica o cume da montanha mais alta, onde moravam os deuses antes de o mar subir, e os mergulhadores juram que lá embaixo ainda há tronos de mármore, de frente para cima.',
    'A Mãe que Deu a Pedra: a mãe dos deuses enganou o Velho do Abismo dando-lhe uma pedra embrulhada no lugar do filho mais novo. As mães das ilhas ainda põem um seixo na mão de cada bebê quando nasce, e ninguém diz em voz alta o que isso lembra.'
  ],
  pequenas: [
    'Um pescador tira da rede um peixe torto e o joga de volta sem olhar, murmurando um nome que começa com "E".',
    'Uma viúva põe uma escama de prata na boca do marido antes de amarrar a pedra no peito dele, e fecha o queixo com um pano.',
    'Na porta de uma casa pobre, um estranho de capa molhada recebe o primeiro prato da mesa, e os filhos esperam calados, porque hóspede é de Aitheron.',
    'Um mergulhador de pérola volta à tona contando que viu, lá embaixo, uma coluna de mármore com uma coruja esculpida, e que a coruja piscou.'
  ],
  festas: [
    { id: 'mares_barqueiro', n: 'A Noite do Barqueiro', dia: 240, dur: 1,
      desc: 'A noite de outono em que, dizem, os mortos de terra têm licença de visitar as casas, e o Barqueiro passa recolhendo as escamas.',
      costume: 'Põe-se uma escama de prata na soleira, para o Barqueiro, e um prato de feijão cozido, para os mortos da família. As portas são untadas com breu, para que os mortos que não são da casa não entrem. De manhã, varre-se a casa da porta para fora dizendo "fora, mortos, a noite acabou", e ninguém pesca até o meio-dia.',
      precos: 0, perigo: 1 }
  ]
};

/* =====================================================================
   O REINO DO CÉU DE JADE (inspiração chinesa): Ermo Branco
   Não é um quinto Pilar: o trono está vazio há mil anos.
   ===================================================================== */
REINOS.jade = {
  id: 'jade',
  n: 'Reino do Céu de Jade',
  titulo: 'a Corte de Cima',
  inspiracao: 'chinesa',
  regioes: ['ermo_branco'],
  coracao: 'ermo_branco',
  capital: null, /* o Paço do Trono Vazio ainda não está em LOCAIS (proposta no Compêndio) */
  soberano: { n: 'ninguém', titulo: 'o trono vazio de Shou-Lan, o Imperador que Subiu, governado pelo Grande Secretariado', imp: null },
  cores: ['#5f8f7a', '#f2f1ec', '#a3242a', '#c9a25f'],
  emblema: 'um trono vazio visto de frente, com um dragão de ouro enrolado no encosto',
  cosmologia: 'O céu é redondo e a terra é quadrada. O céu tem nove terraços de jade e noventa e nove repartições; debaixo da terra ficam as Dez Cortes dos mortos, a Ponte do Esquecimento e a Roda. Os mortos e os espíritos andam em linha reta, e por isso as pontes têm nove voltas e as portas têm um muro na frente. O mundo é feito do Frio e do Quente, que se perseguem em círculo, e o Ermo está doente de Frio.',
  resumo: 'Acima da neve do Ermo funciona o resto de um reino que não morreu: mandarins vivos e mortos, mosteiros de gelo e um trono vazio há mil anos, desde que o Imperador subiu a escada da montanha para pedir socorro acima do nono céu. O céu é uma repartição de nove terraços; debaixo da terra ficam as Dez Cortes dos mortos, e elas estão paradas.',
  deuses: [
    { id: 'shoulan', n: 'Shou-Lan', epiteto: 'o Imperador que Subiu', ancestral: true, dominio: 'o ancestral de todos; o trono e o edito', simbolo: 'o trono vazio',
      desc: 'Não tem estátua: tem o trono. Subiu a Escadaria dos Dez Mil Degraus para pedir socorro acima do nono céu e deixou um único edito: ninguém senta até eu voltar. Toda manhã um mandarim lê para o trono o relatório do dia e espera um minuto pela resposta.',
      juras: ['"Pelo trono que espera."'] },
    { id: 'huanji', n: 'Huan-Ji', epiteto: 'o Regente de Ouro', chefe: true, dominio: 'regente do céu; ordem, registro, selos, chuva e seca', simbolo: 'o selo vermelho e as escamas de ouro',
      desc: 'Senhor alto de túnica amarela, rosto sereno e olhos estreitos, com escamas de ouro nas costas das mãos e na nuca, segurando o selo vermelho do céu. Foi nomeado regente na véspera da Subida, dizem, embora ninguém tenha achado o edito da nomeação. Governa os nove terraços com justiça perfeita e nunca sorri.',
      juras: ['"Pelo selo vermelho do Regente."'] },
    { id: 'meiruo', n: 'Mei-Ruo', epiteto: 'a Mãe do Poente', dominio: 'o pomar da vida sem fim, as mulheres, a peste e a cura', simbolo: 'as ameixas de jade e os dentes de tigre',
      desc: 'Rainha de túnica de penas que mora num palácio de jade no pico mais a oeste e cultiva as ameixas de jade, que amadurecem uma vez a cada três mil anos e dão a vida sem fim. Na versão mais velha, que os monges guardam, tem dentes de tigre e cauda de leopardo, e manda as pestes e as tira.',
      juras: ['"Pelas ameixas do Poente."'] },
    { id: 'dezjuizes', n: 'Os Dez Juízes', epiteto: 'os reis das Dez Cortes', dominio: 'os tribunais dos mortos, um para cada jeito de morrer', simbolo: 'as dez tabuletas e a Ponte do Esquecimento',
      desc: 'Dez reis de toga preta e chapéu de abas de pedra, cada um numa corte debaixo da terra, cada corte para um jeito de morrer. O primeiro confere o nome, do segundo ao nono julgam, e o décimo fica na beira da Ponte do Esquecimento, onde a Velha da Sopa dá a cada alma a tigela que faz esquecer antes de nascer de novo.',
      juras: ['"Que a primeira corte me recuse o nome se eu mentir."', '"Pela sopa da Velha."'] },
    { id: 'reisdragao', n: 'Os Quatro Reis-Dragão', epiteto: 'os senhores da chuva', dominio: 'a chuva, os rios, os mares dos quatro cantos', simbolo: 'a pérola na garra',
      desc: 'Quatro dragões de quatro garras, um de cada cor, que moram no fundo dos quatro mares e mandam a chuva quando o Regente autoriza. O do norte choveu sem ordem para salvar uma aldeia e foi condenado a dormir debaixo do gelo: é por isso que no Ermo não chove, neva.',
      juras: ['"Pela pérola do dragão do norte."'] },
    { id: 'luhuo', n: 'Lu-Huo', epiteto: 'a Senhora da Lareira', dominio: 'o fogão de cada casa; o relatório anual ao céu', simbolo: 'o fogão e a boca untada de mel',
      desc: 'Mulher gorda e risonha, de avental, que mora no fogão de cada casa e vê tudo o que a família faz. No fim do ano subia ao céu para dar o relatório, e as famílias untavam a boca dela com mel. Desde o Céu Inclinado, dizem os mandarins, não sobe mais: ficou no fogo, ouvindo, e cobrando.',
      juras: ['"Que Lu-Huo conte tudo se eu mentir."'] },
    { id: 'tengku', n: 'Teng-Ku', epiteto: 'o Ministro do Trovão', dominio: 'os crimes escondidos, o castigo de cima', simbolo: 'o tambor e o cinzel',
      desc: 'Homem de cara de pássaro, asas de morcego e garras, com um tambor nas costas e um cinzel na mão. Castiga com raio quem cometeu um crime que ninguém viu, e escreve o crime nas costas do atingido em letras que só os mandarins leem.',
      juras: ['"Que o Ministro do Trovão me escreva nas costas se eu mentir."'] },
    { id: 'tecela', n: 'A Tecelã e o Pastor', epiteto: 'os separados', dominio: 'o amor separado, a tecelagem, o encontro de uma noite por ano', simbolo: 'a ponte de pássaros',
      desc: 'Uma deusa que tecia as nuvens e um pastor da terra, que se casaram contra a vontade do céu e foram separados por um rio de estrelas. Uma vez por ano os pássaros fazem uma ponte com as asas, e os dois se encontram uma noite. No Ermo, a Ponte de Gelo é o fio que a Tecelã jogou ao Pastor num ano em que os pássaros não vieram.',
      juras: ['"Pelo fio da Tecelã."'] },
    { id: 'seteimortais', n: 'Os Sete Imortais da Neve', epiteto: 'os que não morreram', dominio: 'a vida sem fim buscada, a alquimia, a respiração', simbolo: 'a cabaça, o leque, a flauta e o forno',
      desc: 'Sete velhos e uma velha que alcançaram a vida sem fim pela respiração, pela alquimia e pelo frio, cada um com o seu objeto: a cabaça, o leque, a flauta, o forno, a muleta de ferro, a cesta de flores e a espada de madeira. Os monges do Sono Frio dormem no gelo para imitá-los.',
      juras: ['"Pela cabaça dos Imortais."'] },
    { id: 'velhosterra', n: 'Os Velhos da Terra', epiteto: 'os do chão de cada aldeia', dominio: 'o chão de cada lugar, a colheita pequena, os mortos do lugar', simbolo: 'o bastão e a barba branca',
      desc: 'Cada aldeia de cima tem o seu, um velhinho de barba branca e bastão num altar do tamanho de uma caixa, na entrada. Desde que o chão congelou estão surdos, e quem passa bate o bastão três vezes no chão para ele ouvir.',
      juras: ['"Pelo Velho do chão, que é surdo mas não é cego."'] }
  ],
  lacuna: { onde: 'Paço do Trono Vazio e o Registro dos Nove Céus', pista: 'O caractere do nome da Remendadora, que consertou o céu quando a coluna quebrou, só se escreve sem o último traço, como manda o tabu, e ninguém lembra por que o tabu existe. Ao lado do trono vazio há, no chão do estrado, as marcas de um segundo trono que foi arrancado. No Registro dos Nove Céus falta uma página, queimada. Na Noite das Lanternas, uma lanterna fica sempre apagada.' },
  alem: {
    n: 'as Dez Cortes',
    desc: 'A alma passa pelas dez cortes, paga as taxas com o papel de prata queimado pela família, é julgada, sobe uma única vez ao Mirante da Volta para olhar a própria casa, toma a sopa da Velha e renasce.',
    limiar: 'a Décima Porta',
    porque: 'Os tribunais estão parados desde que o Imperador subiu: sem o selo do trono nenhuma sentença vale, e os mortos esperam de pé na fila das cortes, ou voltam para casa para esperar perto da família. Os mortos da Câmara não esperam o degelo: esperam a audiência.'
  },
  ritos: [
    'A conta de jade na boca do morto e o papel de prata queimado para as taxas das dez cortes.',
    'A tabuleta do nome no altar dos antepassados, com chá e incenso toda manhã.',
    'O relatório lido ao trono vazio, toda manhã, e o minuto de espera pela resposta.',
    'O mel na boca de Lu-Huo no fim do ano.',
    'As três batidas de bastão no altar do Velho da Terra.',
    'A lanterna de papel solta no buraco de pesca, para guiar os afogados.'
  ],
  arquitetura: 'Terraços de pedra branca subindo a montanha em degraus, escadarias de três pistas (a do meio, de dragões entalhados, só para o Imperador), salões sobre plataformas de três degraus com telhados de beiral curvo para cima, telhas vidradas verde-jade e uma fila de bichinhos de cerâmica em cada cumeeira; colunas de laca vermelha escurecida pelo gelo; muros de espírito na frente das portas, portas redondas como lua cheia, pontes de nove voltas, torres de nove beirais nos mosteiros.',
  vestes: 'Os mandarins de seda acolchoada sob peles, com um quadro bordado no peito que mostra o grau (grou, faisão dourado, pavão, garça) e chapéu redondo com botão de jade, coral ou cristal; os monges de cinza e cabeça raspada com geada; os carregadores de chapéu de palha cônico; os mortos com a roupa de corte e branco por cima, porque o luto é branco.',
  comida: 'Papa de painço com gordura de cabra, bolinhos recheados cozidos para os mortos na véspera de toda festa, chá de agulha de pinheiro, ameixa seca nos aniversários dos velhos e, nos fornos dos alquimistas, a pílula das nove voltas, que dá a vida sem fim ou mata.',
  festas: [
    { id: 'jade_ano', dia: 1, dur: 1, n: 'O Ano Novo de Jade', reg: 'ermo_branco', desc: 'Batem-se panelas a noite inteira, porque fogo de artifício não acende no frio.' },
    { id: 'ermo_degelo', dia: 75, dur: 3, n: 'O Degelo', reg: 'ermo_branco' },
    { id: 'jade_tabuletas', dia: 105, dur: 1, n: 'O Dia de Varrer as Tabuletas', reg: 'ermo_branco', desc: 'Limpa-se a neve das tabuletas dos mortos na Câmara dos que Esperam e oferecem-se bolinhos.' },
    { id: 'jade_ponte', dia: 187, dur: 1, n: 'A Ponte dos Pássaros', reg: 'ermo_branco', desc: 'A noite em que a Tecelã e o Pastor se encontram; os casais atravessam a Ponte de Gelo de mãos dadas.' },
    { id: 'ermo_lanternas', dia: 195, dur: 3, n: 'A Noite das Lanternas de Papel', reg: 'ermo_branco' },
    { id: 'ermo_trenos', dia: 230, dur: 2, n: 'A Volta dos Trenós', reg: 'ermo_branco' },
    { id: 'ermo_escura', dia: 315, dur: 1, n: 'A Noite Mais Escura', reg: 'ermo_branco' },
    { id: 'jade_lareira', dia: 353, dur: 1, n: 'O Relatório da Lareira', reg: 'ermo_branco', desc: 'Unta-se de mel a boca da imagem de Lu-Huo acima do fogão, para que no céu ela só diga coisas doces.' }
  ],
  ditados: ['"O ritual é a ponte entre os vivos e os mortos."', '"Morto sem registro é morto sem dono."', '"O trono espera; quem tem pressa não é do Céu."', '"Mel na boca da lareira, e o ano inteiro de silêncio."'],
  juramentos: ['"Pelo trono que espera."', '"Pelo selo vermelho do Regente."', '"Que a primeira corte me recuse o nome se eu mentir."', '"Pelo fio da Tecelã."'],
  saudacoes: ['"Que o teu nome conste."', '"O trono espera."'],
  heresias: [
    { n: 'Os que querem sentar', desc: 'Pregam que alguém precisa ocupar o trono para o céu voltar a funcionar.' },
    { n: 'A Seita da Coluna', desc: 'Acham que o céu deve cair para os tribunais abrirem.' },
    { n: 'A Irmandade das Três Gotas', desc: 'Juramento de sangue contra o céu.' },
    { n: 'O culto da gente do fogo', desc: 'Adorar a Brasa-Mãe sem registro; tolerado como coisa de tributário.' },
    { n: 'O Sol de Cima do Nono Céu', desc: 'A pregação da Alva: o Imperador subiu para encontrar uma luz que existe de verdade, e vai voltar com ela.' },
    { n: 'A Morte Una', desc: 'A heresia do tribunal único: como uma corte só daria conta de todos os mortos?' }
  ],
  lendas: [
    'Lan-Ge, o Arqueiro dos Sóis: houve um tempo em que dez sóis nasciam ao mesmo tempo e queimavam a terra; ele derrubou nove com flechas e deixou um, e ninguém sabe se o último ficou porque ele errou ou porque teve pena.',
    'O Carregador que Não Parou levou nas costas a liteira de um mandarim morto pela Escadaria inteira e, quando chegou ao alto, viu que a liteira estava vazia, e desceu para buscar.',
    'A Corte do Terraço: os que esperavam o Imperador no Mirante continuam sentados de rosto para o céu, e os monges os chamam de "os fiéis".'
  ],
  monstros: {
    best: ['lobo_inverno', 'srd_mefite_gelo', 'troll', 'srd_gigante_gelo', 'srd_urso_branco', 'srd_mamute', 'srd_remorhaz', 'srd_dragao_branco_jovem', 'n_comensal', 'a_rosto', 'l_degredado', 'l_baia_tripulante', 'p_mestre_inquieto', 'n_corvos', 'srd_oni'],
    faltam: ['os Saltadores (mortos congelados que andam aos pulos e acham os vivos pela respiração; um papel de selo na testa os para)', 'os espíritos famintos (de pescoço de agulha e barriga enorme)', 'a Raposa de Nove Rabos de Neve (veste-se de mandarim morto e cobra taxas falsas)', 'o Cervo de Jade (bom agouro, só aparece a quem nunca mentiu num registro)']
  },
  luz: 'o Sol de Cima do Nono Céu',
  profecia: 'Quando o Imperador voltar, o Regente vai descer do trono do céu, e as Dez Cortes vão abrir todas de uma vez.',
  /* Jade não tem Pilar: o céu dele cai por último, no Triunfo (ver REINOS_TRIUNFO) */
  queda: {
    deus: 'huanji',
    titulo: 'A Queda da Coroa',
    luz: 'No alto, a luz branca já é tudo: um vão aberto em cruz no céu, com o estandarte de madeira crua no centro, e a hoste inteira descendo em diagonais dos dois lados, de espadas retas, sob o comando de um capitão de asas abertas que aponta para baixo.',
    meio: 'Os nove terraços de jade do céu se soltam e escorregam como uma coroa que cai de uma cabeça; Huan-Ji despenca abraçado ao selo vermelho, perdendo escamas de ouro; os quatro Reis-Dragão caem em espiral, desfazendo-se em neve; as tabuletas das Dez Cortes caem como cartas; lanternas de papel queimam no ar.',
    baixo: 'O trono vazio, finalmente, racha no meio, e o dragão de ouro do encosto se desenrola e foge. Os telhados de beiral curvo desabam; os mortos da Câmara caem de joelhos, todos ao mesmo tempo, e fecham os olhos. No fundo de tudo, o Pai se retira: ver o Triunfo.',
    cores: ['#ffffff', '#5f8f7a', '#f2f1ec', '#a3242a', '#c9a25f'],
    efeito: 'As Dez Cortes abrem; os mortos da Câmara deitam; a neve do Ermo, pela primeira vez em novecentos invernos, para de cair.'
  }
};

REINOS_ACRESCIMOS.ermo_branco = {
  juramentos: [
    'Nos mosteiros: "Pelo trono que espera." (jura de monge e de mandarim, com as duas mãos escondidas nas mangas)',
    '"Que Lu-Huo conte tudo se eu mentir." (jura que os fogueiros aprenderam com os de Cima e fazem diante da Brasa-Mãe, de mão estendida)',
    'Nos mosteiros: "Que a primeira corte me recuse o nome." (a jura mais pesada dos de Cima: morrer sem ser recebido)'
  ],
  expressoes: [
    '"Coisa dos de Cima." (formalidade inútil, papelada; e também: assunto de morto)',
    '"Sem traço." (o que não se diz inteiro; segredo de família)',
    '"Linha reta!" (aviso: lá vem morto, desvia)',
    '"O Regente não sorri." (não adianta pedir; é assim e pronto)'
  ],
  proverbios: ['"Morto sem registro é morto sem dono."', '"O trono espera; quem tem pressa não é do Céu."', '"Mel na boca da lareira, e o ano inteiro de silêncio."'],
  saudacoes: [
    'Nos mosteiros: "Que o teu nome conste." (saudação dos de Cima; responde-se "e o teu também, nas dez cortes")',
    '"O trono espera." (o que os monges dizem ao se despedir, e os fogueiros, por costume, também)'
  ],
  lendas: [
    'Os de Cima: acima da neve, nas montanhas do norte, ainda funciona um reino de mandarins vivos e mortos, e os velhos de Último Fogo dizem que a aldeia consta nos livros deles desde antes do fogo, como tributária, sem nunca ter pago nada que soubesse.',
    'O Trono Vazio: além do Mirante da Aurora há um salão de telhado verde com um trono vermelho e um dragão de ouro de três cabeças enrolado no encosto, e ninguém senta nele há mil anos, porque o Imperador subiu a escada da montanha e mandou esperar.',
    'As Dez Cortes: os monges dizem que debaixo da terra há dez tribunais, um para cada jeito de morrer, e que os mortos da Câmara não estão esperando o degelo, estão esperando a audiência, e que o tribunal está parado desde que o Imperador subiu.',
    'A Remendadora: quando a coluna do céu quebrou, uma mulher consertou o céu com pedras de cinco cores e o apoiou nas patas de uma tartaruga. Os mandarins escrevem o nome dela sem o último traço e não sabem dizer por quê.'
  ],
  pequenas: [
    'Um monge de túnica cinza para no caminho em zigue-zague, bate o bastão três vezes num altarzinho de pedra do tamanho de uma caixa e segue, sem olhar para ninguém.',
    'Um mandarim de quadro bordado no peito anota num livro de capa vermelha o nome de cada viajante e, depois, o de cada morto da estalagem.',
    'Uma fogueira, na beira do lago, solta no buraco de pesca um barquinho de papel aceso, e diz um nome que não é dela.',
    'Um carregador de chapéu de palha cônico desce a trilha com uma liteira nas costas, e dentro da liteira, sentado, de olhos abertos e geada nos cílios, vai um velho de roupa de corte.',
    'Num pátio de cima, alguém unta de mel a boca de uma imagem de papel colada acima do fogão, e fala baixinho com ela, como quem pede desculpas.'
  ],
  festas: [
    { id: 'ermo_lanternas', n: 'A Noite das Lanternas de Papel', dia: 195, dur: 3,
      desc: 'No meio do sétimo mês, dizem os de Cima, as portas das Dez Cortes se abrem, e os mortos sem família, os espíritos famintos, saem para comer.',
      costume: 'Põem-se mesas na neve, do lado de fora, com bolinhos e chá, e soltam-se lanternas de papel nos buracos de pesca do lago para guiar os afogados. Uma lanterna fica sempre apagada, para quem não tem nome no registro. Em Último Fogo ninguém sabe de onde veio o costume, mas todas as casas põem uma tigela de caldo na porta nessas noites.',
      precos: 0, perigo: 1 }
  ]
};

/* a Marca e o Limiar não têm reino; ganham só algumas frases sobre os deuses dos outros e a fé pequena */
REINOS_ACRESCIMOS.brumafunda = {
  juramentos: ['"Pelos deuses de quem estiver passando." (jura de estalagem da Encruzilhada, metade riso, metade medo)'],
  expressoes: ['"Isso é deus de fora." (coisa que não segura morto nenhum; dito de reza estrangeira)', '"A manhã vem." (dito baixinho, quase sem mexer a boca, por gente que finge que é só um bom-dia)'],
  proverbios: ['"Na Encruzilhada, cada braço da forca tem o seu deus, e a corda é a mesma."'],
  lendas: [
    'Os Quatro Braços: cada braço da forca da Encruzilhada é de um império, e cada império enforca ali em nome dos seus deuses, mas a corda é sempre de Nó-Cego, e os cordoeiros não acreditam em deus nenhum.',
    'O Santo da Turfeira: o homem tirado inteiro do brejo e guardado na capela de junco da Turfeira morreu, dizem, rezando para uma manhã que ainda não veio, e por isso morreu direito. Há quem vá de madrugada rezar ao lado dele, e quem vá não conta para quem não foi.'
  ],
  pequenas: [
    'Na Turfeira do Santo, de madrugada, cinco pessoas dividem um pão em silêncio ao lado do homem tirado do brejo, e saem uma de cada vez, por caminhos diferentes.',
    'Um viajante risca no barro da estalagem dois gravetos cruzados; outro, do outro lado da mesa, risca o mesmo e apaga com a manga, e os dois não se olham mais.'
  ]
};

REINOS_ACRESCIMOS.limiar = {
  lendas: [
    'Os Cinco Nomes: cada reino chama esta cratera por um nome. Para Ferro é o Termo; para a Memória, o Poente Fundo; para a Vida, o Umbigo da Roda; para as Marés, a Outra Margem; para os de Cima, a Décima Porta. Os da Borda chamam de Ferida e acham os outros nomes bonitos demais.'
  ],
  pequenas: [
    'Uma peregrina de Sahrim enterra um recibo com selo virado para o centro, uma de Ferro joga uma moeda fria na mesma direção, e as duas se olham como quem descobre que veio ao mesmo velório.'
  ]
};

/* =====================================================================
   BASTIDOR: O TRIUNFO (Compêndio, seções 10 e 11). Nada daqui vai para texto de jogador antes da hora:
   'jogador' pode ir a qualquer momento; 'campanha' depois de cada Queda; 'epilogo' só no final da Era da Luz.
   ===================================================================== */
const REINOS_TRIUNFO = {
  /* o que o povo sabe e teme (jogador) */
  medo: 'a Queda: o dia em que os deuses caírem',
  luzes: {
    dourada: { jogador: 'Uma luz dourada que às vezes enche o céu do crepúsculo para o lado do centro do mundo, com um canto de três vozes que repete a mesma palavra três vezes. Os sacerdotes dizem que é a glória dos deuses voltando.', bastidor: 'É Seraphim. Fica mais forte a cada Pilar caído.' },
    branca: { jogador: 'A luz branca que não canta, da fé pequena da Alva. É a que se vê descer nas Quedas, com espadas.', bastidor: 'É a Luz verdadeira; no epílogo, o Cristo.' }
  },
  /* presságios de Seraphim: o único jeito de ele aparecer antes do fim */
  pressagios: [
    'a luz dourada de três vozes no céu do crepúsculo, para o lado do centro do mundo',
    'olhos abertos pintados sobre as pálpebras dos sacerdotes dos deuses-chefes, e de gente comum depois de cada Queda',
    'um hino de três vozes que repete a mesma palavra três vezes, ouvido de longe nos lugares altos; nas Marés o chamam de triságio'
  ],
  /* a ordem das quedas: os quatro em qualquer ordem (imperador morto), Jade por último, no Triunfo */
  quedas: [
    { reino: 'ferro', quando: 'G.imperadores.ferro === "morto"' },
    { reino: 'memoria', quando: 'G.imperadores.memoria === "morto"' },
    { reino: 'vida', quando: 'G.imperadores.vida === "morto"' },
    { reino: 'veu', quando: 'G.imperadores.veu === "morto"' },
    { reino: 'jade', quando: 'flag serafim_vencido (no Triunfo)' }
  ],
  /* a hoste: nome no mundo (campanha) e no epílogo */
  hoste: [
    { id: 'vindouro', n: 'o Vindouro', campanha: 'a luz que ninguém consegue olhar, no alto; nunca aparece em figura', epilogo: 'o Cristo' },
    { id: 'madeiro', n: 'o Madeiro', campanha: 'o estandarte de madeira crua, sempre pequeno e no ponto mais claro; nunca desenhado como cruz antes do fim', epilogo: 'a Cruz' },
    { id: 'pergunta', n: 'o Que Pergunta', campanha: 'o general da hoste, de asas abertas e espada levantada, cujo grito de guerra é uma pergunta que não termina: "Quem é como...?"', epilogo: 'o arcanjo Miguel: "Quem como Deus?"' },
    { id: 'arautos', n: 'os Arautos', campanha: 'sete figuras de trombeta que anunciam cada Queda; o som chega antes da luz', epilogo: 'os anjos das trombetas' },
    { id: 'alvos', n: 'os Alvos', campanha: 'as espadas da hoste: figuras brancas de espada reta e rosto escondido pela própria luz; não falam, não negociam, não ferem quem se ajoelha nem quem foge', epilogo: 'a hoste dos anjos' },
    { id: 'escudos', n: 'os Escudos', campanha: 'os que descem por último e ficam de pé na frente de quem se ajoelhou', epilogo: 'os anjos da guarda' }
  ],
  /* o Pai: fatos para a ficha (js/bestiario_3.js, id serafim) e a cena final (js/chefes.js) */
  serafim: {
    id: 'serafim',
    n: 'Seraphim',
    epilogo: 'Satanás, o Adversário, que era serafim antes da queda',
    aparencia: 'dragão dourado de três cabeças, com muitos olhos abertos ao longo dos três pescoços e seis asas imensas, rasgadas; coroado com o Céu de Jade, nove terraços de jade sobre a cabeça do meio',
    rostos: { ferro: 'o Velho do Ouro', memoria: 'a Serpente de Ouro que engole o sol', vida: 'a Serpente Sem-Fim em que dorme o Sonhador', veu: 'o Velho do Abismo', jade: 'o Dragão do Trono' },
    filhos: { ferro: 'aurex', memoria: 'sahr', vida: 'saelvan', veu: 'aitheron', jade: 'huanji' },
    hino: 'o Triságio: "Santo, santo, santo", cantado por ele mesmo com as três bocas',
    /* o falso anjo de luz: como os fiéis o veem */
    falsoAnjo: { tres: ['a Voz que Anuncia', 'o Olho que Pesa', 'a Boca que Cura'], titulos: ['o Grande Rei', 'o Anjo de Luz'], despertos: 'o Falso Profeta',
      locais: { sahrim: 'a Testemunha', durnhal: 'o Juiz das Três Bocas', ermo_branco: 'o Sol Errado' }, igreja: 'luz_tripla' },
    sangue: 'O sangue dos sacrifícios ancora a forma dele e gera criaturas; enquanto houver fé e sangue, ele não morre.',
    cena: { ficha: 'js/bestiario_3.js (serafim)', final: 'js/chefes.js (prefixo ser_)', covil: 'o Púlpito de Vidro (js/mundo_3.js)', flags: ['serafim_vencido', 'ser_triunfo'] },
    verdade: 'Quando o mundo ficou sem chão, ele se enrolou embaixo e o segurou. Os quatro pactos foram feitos com ele; as atrocidades são o tributo dele. Os Pilares estão de pé sobre ele, e os céus sobre os Pilares. Shou-Lan recusou o pacto; Seraphim pegou o céu de Jade com a cabeça do meio e o usa como coroa. Se o Sino tocar com os quatro Pilares caídos, ele sobe para ser a outra coisa que nasce.'
  },
  /* o final novo (implementado em js/chefes.js) */
  final: {
    id: 'ser_final_triunfo',
    condicao: 'pilaresCaidos() >= 4 e Seraphim vencido no Púlpito de Vidro (flags serafim_vencido e ser_triunfo)',
    derrota: 'h_final_ouro (opcional): Seraphim toma o mundo novo; o sol é dourado e canta com três vozes',
    faces: {
      luz: 'ser_final_triunfo',
      panteoes: 'h_final_remendado com Pilares coroados ou reformados; h_final_renascer com nenhum caído',
      semDeus: 'h_final_renascer com 1 a 3 caídos; h_final_morte_una',
      esquecida: 'h_final_morte_una (recomendado) ou h_final_trono'
    }
  },
  /* a deusa esquecida e Seraphim: opções (o Compêndio não decide) */
  deusaEsquecida: [
    { id: 'filha', n: 'a primeira filha, a primeira a cair', recomendada: true },
    { id: 'consorte', n: 'a consorte, a mãe dos deuses' },
    { id: 'mascara', n: 'a máscara dele' }
  ]
};

/* =====================================================================
   OS MÁRTIRES DA ALVA (Compêndio, seção 12): dados para quem escrever js/martires.js (prefixo mr_)
   ===================================================================== */
const REINOS_MARTIRES = [
  { id: 'mr_tito', n: 'Tito Juncal', reino: null, oficio: 'halfling, ex-pescador de mortos do Charco dos Juncos', vinculo: 'familia',
    jeito: 'gordinho, risonho, conta uma piada por arpoada e canta desafinado de propósito', desejo: 'ver todo mundo rindo junto, no mesmo dia, uma vez só, de propósito', defeito: 'não leva nada a sério e fala demais',
    favor: 'abrigo e barco no Charco; apresenta os outros mártires', aparece: ['charco_juncos', 'm2_turfeira', 'm2_feira_mortalhas', 'porto_ossos'],
    martirio: { onde: 'encruzilhada', quando: 'começo do Ato II (ato2)', como: 'a Forca de Quatro Braços, pelos quatro impérios juntos' },
    salvacao: 'a lei da passagem da Pousada da Corda (m2_pousada_corda); custo: -2 com os quatro impérios', reliquia: 'Riso de Juncal' },
  { id: 'mr_anselmo', n: 'Anselmo Tenaz', reino: 'ferro', oficio: 'carrasco aposentado da Vila Carrasca, hoje carpinteiro de berços e caixões sem pregos', vinculo: 'vinganca',
    jeito: 'enorme, lento, de voz baixa; conta tudo em artigos do Código', desejo: 'enterrar com o nome verdadeiro os enforcados do Campo das Placas', defeito: 'orgulho da própria honestidade; não mente nem para salvar alguém',
    favor: 'ensina a fiança de sangue; abriga o grupo em Ferrumgard', aparece: ['m2_turfeira', 'encruzilhada', 'forca_alta', 'ferrumgard'],
    martirio: { onde: 'ferrumgard', quando: 'nível 6 a 8, durante i_ferro', como: 'a Sexta das Feras, no Anfiteatro das Sextas, com os lobos do Fojo' },
    salvacao: 'a fiança de sangue: um herói desce à arena no lugar dele; custo: -3 com Ferro e a barra D na ficha', reliquia: 'Barra D' },
  { id: 'mr_jamila', n: 'Jamila das Mangas', reino: 'memoria', oficio: 'copista da Torre dos Copistas', vinculo: 'vila',
    jeito: 'fala rápido, cita versos do Caminho, ri de nervoso; mangas bordadas de nomes alheios', desejo: 'devolver a cada Vazio o próprio nome', defeito: 'curiosa até a imprudência; lê e conta o que não devia',
    favor: 'borda o nome do herói na manga; ensina a Canção do Caminho; falsifica selos', aparece: ['m2_turfeira', 'abadia_ilvane', 'estalagem_meio', 'oasis_vazios', 'mil_espelhos'],
    martirio: { onde: 'mil_espelhos', quando: 'nível 6 a 8, durante i_memoria', como: 'a Pesagem Pública diante do Grande Espelho, e a Cisterna dos Teimosos' },
    salvacao: 'um ano por um ano: os heróis pagam o Tributo por ela com lembranças próprias; custo: o vínculo em branco e -2 com a Memória', reliquia: 'Nome Bordado' },
  { id: 'mr_avela', n: 'Avelã Bétula', reino: 'vida', oficio: 'parteira humana da Clareira do Dízimo', vinculo: 'cinzas',
    jeito: 'calma, de mãos quentes, canta a cantiga com o buraco no refrão', desejo: 'ver uma criança da Clareira chegar aos vinte anos de cabelo escuro', defeito: 'teimosa e orgulhosa; desafia os Mordomos em público',
    favor: 'cura sem seiva; esconde o grupo dos caçadores do Dízimo', aparece: ['m2_turfeira', 'm2_feira_estacoes', 'm2_asilo_raiz', 'ponte_partida'],
    martirio: { onde: 'clareira_dizimo', quando: 'nível 5 a 7, durante i_vida ou na véspera da colheita (dia 200)', como: 'a Fogueira de Ensinar, o único fogo da lei élfica' },
    salvacao: 'pagar a dívida de fogo com seiva roubada do Alambique; custo: -3 com a Vida e +1 de trevas', reliquia: 'Cantiga com Buraco' },
  { id: 'mr_estevao', n: 'Estêvão Pedreiro', reino: 'veu', oficio: 'canteiro da Ilhota das Pedras Furadas, que parou de talhar pedras do Tributo', vinculo: 'nome',
    jeito: 'calado, mãos enormes, pó de pedra no cabelo; conversa com as pedras', desejo: 'acender o farol da Ilha do Farol', defeito: 'procura o martírio, por culpa das pedras que talhou',
    favor: 'barco, as grutas e uma pedra sem furo', aparece: ['m2_turfeira', 'porto_ossos', 'ilha_sinos', 'm2_pedreira_furos', 'ilha_farol'],
    martirio: { onde: 'ilha_farol', quando: 'nível 6 a 8, durante h_farol ou i_veu', como: 'o Oráculo e o Mar: oferece-se no lugar da criança sorteada e é entregue ao mar amarrado à última pedra que talhou' },
    salvacao: 'impedir o Tributo inteiro daquela noite; custo: -3 com o Véu e o Tributo em dobro na lua seguinte', reliquia: 'o Cinzel' },
  { id: 'mr_hualin', n: 'Hua-Lin', reino: 'jade', oficio: 'escrivã do selo da Câmara dos que Esperam, mandarim de sexto grau', vinculo: 'mestre',
    jeito: 'formal, míope, de óculos de cristal; corrige a gramática de todos e carimba tudo', desejo: 'esvaziar a Câmara, um morto por dia', defeito: 'rígida; demora a decidir quando a regra falta',
    favor: 'cargos falsos no Livro dos Selos; abre a Câmara; traduz o tabu', aparece: ['m2_turfeira', 'abadia_ilvane', 'm2_abrigo_passo', 'ultimo_fogo', 'm2_sono_frio'],
    martirio: { onde: 'm2_camara_espera', quando: 'nível 5 a 7, no Ermo', como: 'o Tribunal dos Dez: condenada a esperar, de pé e viva, entre os mortos' },
    salvacao: 'um edito de anulação da Grande Secretária Lo-Ren; custo: roubar o Selo Vermelho, ou alguém ficar na fila no lugar dela', reliquia: 'Selo da Escrivã' }
];

/* =====================================================================
   O MUNDO DE BAIXO (Compêndio, seção 13): cidades secretas e sociedades. Reputação: G.rep['soc_' + id].
   trai: a sociedade trai quem confia demais (gatilho no Compêndio); aliada: aliada de verdade, com preço.
   ===================================================================== */
const REINOS_BAIXO = {
  versao: 2,
  /* escala da reputação G.rep['soc_' + id] */
  escala: { inimigos: -3, desconfiam: -1, contato: 1, iniciados: 2, confianca: 3, circulo: 4 },
  /* campos de bastidor (não vão para texto de jogador antes de o grupo descobrir): interesses, segredos, segredo, gatilho, interesse */
  bastidor: ['interesses', 'segredos', 'segredo', 'gatilho', 'interesse'],
  /* reações à igreja falsa (luz_tripla): serve, caca (caça), finge, resiste (sem violência), e (é ela) */
  reacoes: ['serve', 'caca', 'finge', 'resiste', 'e'],

  /* ---------- as cidades secretas (estrato 'abismo' de cada região) ---------- */
  cidades: {
    antro: {
      id: 'antro', n: 'O Antro', reino: 'ferro', regioes: ['durnhal'],
      desc: 'Debaixo de Durnhal, nas galerias da República, as minas de prata das Tábuas, mais velhas que as Minas de Durn: catacumbas de nichos cavados em pedra mole, um morto por nicho e sem placa, ruas que são trilhos de vagonete e grutas abobadadas pintadas de estrelas.',
      entradas: [
        { local: 'minas_durn', como: 'pela galeria velha dos trilhos, depois da última lamparina dos condenados' },
        { local: 'm2_placas', como: 'por uma cova vazia do Campo das Placas, que tem escada' },
        { local: 'm2_fojo', como: 'pelo túnel dos tratadores, no fundo do fosso dos lobos' },
        { local: 'm2_mudos', como: 'pela adega do Mosteiro dos Mudos, pedindo passagem com batidas na madeira' }
      ],
      ambiente: { luz: 'lamparinas de óleo de lobo e o brilho das forjas de cima vazando pelas fendas', comida: 'pão quente, cogumelo de galeria, carne de lobo', moeda: 'pregos tortos, arrancados dos tornozelos de Brumafunda', lei: 'ninguém jura no Antro; a única lei é a palavra simples, e quem jura é posto para fora', governo: 'o Conselho das Três Lamparinas, uma de cada sociedade' },
      mercado: ['marcas apagadas a faca quente', 'ferros de marcar roubados da Ferraria', 'selos de baixa', 'dinheiro da corda a juros', 'corpos de enforcados', 'lobos do Fojo'],
      lugares: [
        { id: 'antro_mitreu', n: 'o Mitreu Maior', desc: 'a gruta do touro, com um furo no teto por onde o sol entra no dia mais curto' },
        { id: 'antro_nichos', n: 'a Rua dos Nichos', desc: 'a catacumba onde os Desmarcados enterram os seus sem baixa' },
        { id: 'antro_forno', n: 'o Forno dos Cirurgiões', desc: 'onde se arranca a marca, com um pão para morder' },
        { id: 'antro_tabuas', n: 'a Câmara das Tábuas Quebradas', desc: 'os pedaços da primeira tábua da Lei, os que Ulla carregou' },
        { id: 'antro_feira', n: 'a Feira do Pão Quente', desc: 'o mercado, onde as três sociedades combinaram não se matar' }
      ],
      sociedades: ['corvos', 'desmarcados', 'fianca', 'luz_tripla'],
      interesses: ['os Corvos querem a forja acesa', 'os Desmarcados querem a forja apagada', 'a Confraria quer lucrar com qualquer dos dois'],
      segredos: ['o Pai dos Corvos é inquisidor e conta tudo ao Imperador', 'a Mãe dos Desmarcados leu a página lacrada do Livro', 'a Mesa do Velho guarda sangue de sexta-feira em jarras debaixo da Feira'],
      perigo: { nv: [6, 8], desc: 'desabamento, mortos das minas que ainda cavam, o filho do labirinto, inquisidores disfarçados', best: ['n_capataz_morto', 'srd_minotauro', 'srd_diabo_barbado', 'inquisidor', 'sepulcral'] },
      ganchos: [
        { n: 'O Sétimo Degrau', nv: 6, desc: 'iniciação nos Corvos para chegar ao Monte; liga com a Queda de Ferro' },
        { n: 'Cem do Fundo', nv: 7, desc: 'tirar cem condenados das minas na noite em que Anselmo vai à arena' },
        { n: 'A Baixa de Anselmo', nv: 7, desc: 'a Confraria comprou a dívida de Anselmo e o vende à arena' }
      ]
    },
    natrao: {
      id: 'natrao', n: 'Natrão, a Cidade dos Embalsamadores', reino: 'memoria', regioes: ['sahrim', 'cinzal'],
      desc: 'Debaixo dos Túmulos de Sal e do Arquivo de Areia, a necrópole velha dos Reis de Sal: ruas de túmulos-capela com fachadas de portas falsas pintadas, salões de embalsamar com mesas de pedra inclinadas e canaletas, vasos de vidro empilhados até o teto.',
      entradas: [
        { local: 'tumulos_sal', como: 'por um corredor que desce atrás do sarcófago de um rei raspado' },
        { local: 'm2_minas_prata', como: 'pela galeria escura onde os mineiros esquecem de ter descido' },
        { local: 'm2_cisterna', como: 'por uma rachadura no fundo da Cisterna dos Teimosos' },
        { local: 'arquivo_areia', como: 'pelo Corredor Dezessete, que os gnomos fingem não existir' },
        { local: 'm2_salinas', como: 'pelas covas de salga das Salinas de Tamar' }
      ],
      ambiente: { luz: 'o raio emprestado: um único raio de sol que desce por um poço e é passado de espelho em espelho; lamparinas de gordura de camelo', comida: 'tâmaras de oferenda, pão de tumba, cerveja de pote', moeda: 'nomes (identidades inteiras, com bordado) e frascos sem selo', lei: 'não se rouba nome de morto do próprio bairro; quem rouba é salgado vivo até o pescoço', governo: 'o Primeiro Salgador e os chefes de quadrilha que pagam a ele' },
      mercado: ['nomes', 'lembranças sem selo', 'recibos falsos do Tributo', 'corpos salgados', 'mapas de tumba', 'a cerveja do esquecimento'],
      lugares: [
        { id: 'natrao_portas', n: 'a Rua das Portas Falsas', desc: 'túmulos-capela com portas pintadas que só os mortos atravessam' },
        { id: 'natrao_mesas', n: 'o Salão das Mesas Inclinadas', desc: 'a oficina de embalsamar' },
        { id: 'natrao_feira', n: 'a Feira Funda dos Nomes', desc: 'onde os nomes passam de dono em dono' },
        { id: 'natrao_poco', n: 'o Poço do Raio Emprestado', desc: 'por onde entra a única luz da cidade' },
        { id: 'natrao_ankaret', n: 'a Câmara de Ankaret', desc: 'a rainha de sal mais velha, que se recusou a ser esquecida' }
      ],
      sociedades: ['nomes', 'pena', 'olho', 'luz_tripla'],
      interesses: ['os Ladrões de Nomes querem o Tributo de pé, porque sem ele não há mercado', 'a Casa da Pena quer as lembranças de volta aos donos', 'o Olho de Ouro quer o espelho quebrado e o pai do sol livre'],
      segredos: ['o Sem-Manga trabalha para o Arquivo', 'a Pesadora sabe ler o fim do nome da cartela raspada', 'o Olho de Ouro escreve o que uma voz de três bocas dita em sonho'],
      perigo: { nv: [6, 8], desc: 'mortos que defendem os túmulos, a esfinge, Medidores infiltrados, escorpiões, o ar de natrão que cega, perder o próprio nome', best: ['mumia', 'srd_senhor_mumias', 'n_rei_sal', 'srd_escorpiao_gigante', 'l_medidores_guarda', 'reflexo'] },
      ganchos: [
        { n: 'A Pena e o Olho', nv: 6, desc: 'as duas casas pedem o mesmo frasco do Corredor Dezessete, para fins opostos' },
        { n: 'O Nome de Jamila', nv: 7, desc: 'o Sem-Manga pôs à venda o nome de Jamila' },
        { n: 'A Cerveja do Esquecimento', nv: 6, desc: 'fazer o Primeiro Escriba esquecer uma sentença' }
      ]
    },
    kundavar: {
      id: 'kundavar', n: 'Kundavar, a Cidade dos Anelados', reino: 'vida', regioes: ['aelvarin', 'planicie_rubra'],
      desc: 'Entre as raízes da árvore do mundo, debaixo de Aelvarin, com túneis que chegam à Planície: palácios entalhados dentro de raízes ocas, ruas em túneis espirais, lagos subterrâneos com flores que brilham e relevos de serpentes de muitas cabeças em todas as paredes.',
      entradas: [
        { local: 'm2_ambar', como: 'por uma galeria da Prisão de Âmbar que desce em vez de subir' },
        { local: 'bosque_enforcados', como: 'pelas raízes de uma árvore que cresceu em volta de um enforcado' },
        { local: 'm2_alambique', como: 'pela adega dos barris que não acabam, que são enchidos por baixo' },
        { local: 'roca_fiandeira', como: 'pelo poço da roda da torre de madeira viva' },
        { local: 'm2_pantano_sangue', como: 'pela lama quente do Pântano de Sangue, na Planície' }
      ],
      ambiente: { luz: 'as joias que os Anelados trazem na testa e fungos azuis', comida: 'leite de raiz, frutas que amadurecem no escuro, ovos que nunca são dos Anelados', moeda: 'joias de cabeça e seiva roubada', lei: 'o hóspede não é comido, e sai se a Rainha deixar', governo: 'a Rainha Anelada, pelo Conselho dos Anéis' },
      mercado: ['seiva roubada', 'joias de cabeça que dão vista no escuro', 'veneno de Anelado', 'ovos de serpente', 'fugitivos do Dízimo vendidos de volta'],
      lugares: [
        { id: 'kundavar_palacio', n: 'o Palácio das Mil Cabeças', desc: 'a corte da Rainha, toda de relevos de serpentes' },
        { id: 'kundavar_lago', n: 'o Lago das Joias', desc: 'águas paradas onde as joias de cabeça brilham no fundo' },
        { id: 'kundavar_ninho', n: 'o Ninho dos Ovos de Ouro', desc: 'três ovos de ouro guardados há mil anos' },
        { id: 'kundavar_raiz', n: 'a Raiz que Bate', desc: 'a raiz do coração da árvore, que passa por aqui e continua descendo' },
        { id: 'kundavar_tacas', n: 'o Mercado das Taças', desc: 'onde se vende o que se tira dos canais de seiva' }
      ],
      sociedades: ['aneis', 'cinza', 'taca', 'luz_tripla'],
      interesses: ['o Conselho dos Anéis quer o pai de baixo à tona', 'os Ascetas querem a dança do fim e a volta da Metade', 'a Taça Funda quer anos e ouro'],
      segredos: ['a Rainha guarda três ovos de ouro, os irmãos que não nasceram', 'Ruvo Sem-Pele adora a pedra raspada da Metade Derrubada', 'Dona Cidra vende fugitivos quando falta seiva'],
      perigo: { nv: [6, 8], desc: 'a fome dos Anelados, raízes que bebem, seiva que vicia, a cria do Semente-de-Sangue', best: ['srd_dretch', 'guardiao_seiva', 'srd_arvore_ancia', 'aranha_gigante', 'srd_monte_rastejante'] },
      ganchos: [
        { n: 'O Ovo', nv: 6, desc: 'levar um ovo de ouro ao Pântano de Sangue para chocar, ou quebrá-lo' },
        { n: 'A Fogueira de Avelã', nv: 6, desc: 'os Ascetas oferecem trocar Avelã por um incêndio' },
        { n: 'A Raiz que Bate', nv: 7, desc: 'descer pela raiz até onde ela toca o que está embaixo' }
      ]
    },
    catabase: {
      id: 'catabase', n: 'Catábase, a Cidade das Grutas', reino: 'veu', regioes: ['mares_cinzentas'],
      desc: 'Nas grutas do mar debaixo das ilhas, ligadas aos templos afogados: salões de coral branco com bolsões de ar sob o teto, as colunas dos templos do fundo e um teatro escavado onde a água sobe e desce. Só se anda na vazante.',
      entradas: [
        { local: 'gruta_ondessa', como: 'pelo fundo da gruta das coisas perdidas, na maré baixa' },
        { local: 'recife_afogados', como: 'pelo Labirinto de Coral, seguindo os dedos de coral' },
        { local: 'm2_cascos', como: 'pelo porão do terceiro navio-prisão, quando a maré desce' },
        { local: 'm2_naufragio_rei', como: 'pela proa de ouro do navio do rei sem nome' },
        { local: 'm2_harpias', como: 'pela caverna do alto do Rochedo das Harpias, de cera nos ouvidos' }
      ],
      ambiente: { luz: 'algas que brilham, pérolas de fôlego e lamparinas de óleo de baleia', comida: 'peixe cru, ouriço, o caldo da romã', moeda: 'escamas de prata tiradas da língua dos mortos', lei: 'a lei da maré: tudo se resolve na vazante, e quem fica depois da enchente fica para sempre', governo: 'o Coro das Grutas, assembleia dos iniciados, e quem tiver o barco' },
      mercado: ['escamas de morto', 'pérolas de fôlego', 'Folhas de Ouro falsas e verdadeiras', 'cera de ouvido contra as Cantoras', 'cartas de afogados', 'lugares no Barco das Famílias'],
      lugares: [
        { id: 'catabase_fontes', n: 'a Sala das Duas Fontes', desc: 'o Esquecedouro e a Fonte da Lembrança, lado a lado, sem placa' },
        { id: 'catabase_teatro', n: 'o Teatro Fundo', desc: 'onde os afogados respondem a quem canta a noite inteira' },
        { id: 'catabase_cais', n: 'o Cais dos Vivos', desc: 'onde o Barco das Famílias se esconde' },
        { id: 'catabase_redeiras', n: 'a Gruta das Redeiras', desc: 'uma oficina de redes com quatro bancos, e um sempre vazio' },
        { id: 'catabase_roma', n: 'o Templo da Romã', desc: 'onde se faz a iniciação dos Mistérios' }
      ],
      sociedades: ['roma', 'orficos', 'barco', 'luz_tripla'],
      interesses: ['os Iniciados da Romã querem o Véu de pé', 'os Órficos querem o véu rasgado para atravessar vivos', 'o Barco quer o fim do Tributo'],
      segredos: ['a Hierofante serve a Imperatriz', 'Hipólito Cantor quer trazer a mulher afogada de volta', 'o Barqueiro é da Alva'],
      perigo: { nv: [6, 9], desc: 'a maré, as Cantoras, o Cão de Três Cabeças, os Vigias do Véu, o Esquecedouro', best: ['harpia', 's_vigia_coral', 'afogado', 'afogado_real', 'srd_chuul', 'srd_hidra', 'srd_esqueleto_minotauro'] },
      ganchos: [
        { n: 'A Fonte Certa', nv: 6, desc: 'iniciação na Romã para devolver a um herói uma lembrança perdida' },
        { n: 'A Lua Nova de Estêvão', nv: 7, desc: 'tirar da ilha a família sorteada antes de Estêvão se oferecer' },
        { n: 'O Canto de Mirandel', nv: 8, desc: 'os Órficos querem usar a Queda do Véu para atravessar' }
      ]
    },
    lanterna: {
      id: 'lanterna', n: 'Lanterna Funda, o Mercado dos Fantasmas', reino: 'jade', regioes: ['ermo_branco'],
      desc: 'Debaixo do Lago Congelado e das Minas Brancas, uma cidade cavada no gelo azul: ruas em zigue-zague e muros de espírito de gelo, pontes de nove voltas sobre fendas, pavilhões de telhado curvo esculpidos no gelo e um mercado de lanternas de papel penduradas.',
      entradas: [
        { local: 'm2_minas_brancas', como: 'pelos túneis de vidro azul, passando pelos mineiros presos na parede' },
        { local: 'm2_pesqueiro', como: 'por um buraco de pesca que não tem fundo, numa gruta debaixo do gelo' },
        { local: 'lago_hrimvald', como: 'pela borda norte do lago, onde os rostos olham para o outro lado' },
        { local: 'm2_camara_espera', como: 'por uma porta atrás da última fila dos que esperam' },
        { local: 'm2_sono_frio', como: 'pelas celas de sono do mosteiro, que descem' }
      ],
      ambiente: { luz: 'lanternas de papel com velas de sebo e o verde da aurora filtrado pelo gelo', comida: 'peixe branco cego, bolinhos das oferendas dos mortos, chá de pinheiro, a pílula', moeda: 'papel de prata, o dinheiro dos mortos, e lenha, que vale mais que tudo', lei: 'vivos e mortos negociam de igual para igual, só à noite, e quem vende a própria sombra não volta para a luz', governo: 'ninguém; as sociedades dividem as ruas' },
      mercado: ['papel de selo verdadeiro e falso', 'tabuletas de nome roubadas', 'pílulas de nove voltas', 'ameixas de jade falsas', 'espíritos famintos engarrafados', 'lenha'],
      lugares: [
        { id: 'lanterna_mercado', n: 'o Mercado dos Fantasmas Famintos', desc: 'onde vivos e mortos negociam à luz de lanternas' },
        { id: 'lanterna_forno', n: 'o Forno de Nove Voltas', desc: 'o laboratório dos alquimistas' },
        { id: 'lanterna_salao', n: 'o Salão das Três Gotas', desc: 'onde a Irmandade faz o juramento de sangue' },
        { id: 'lanterna_tabuletas', n: 'o Arquivo das Tabuletas Perdidas', desc: 'antepassados de mil famílias, à venda' },
        { id: 'lanterna_ponte', n: 'a Ponte das Nove Voltas', desc: 'sobre o Lago Escuro, onde os mortos não conseguem passar em linha reta' }
      ],
      sociedades: ['tresgotas', 'forno', 'edito', 'luz_tripla'],
      interesses: ['as Três Gotas querem alguém no trono vazio', 'os Alquimistas querem a vida sem fim', 'os Guardiões do Edito querem o trono vazio até o fim'],
      segredos: ['o Primeiro Irmão sonha com uma voz de três bocas que lhe diz quem deve sentar', 'a Mestra Yue-Ren comeu uma ameixa de jade e não sente mais nada', 'a Grande Secretária sabe que o Regente nunca foi nomeado'],
      perigo: { nv: [5, 8], desc: 'os Saltadores, os espíritos famintos, o frio, o que espera debaixo do lago, espiões do Tribunal dos Dez', best: ['lobo_inverno', 'srd_mefite_gelo', 'a_rosto', 'l_degredado', 'srd_remorhaz', 'n_comensal'] },
      ganchos: [
        { n: 'O Mercado da Noite', nv: 5, desc: 'comprar o papel de selo para a fila de Hua-Lin' },
        { n: 'A Ameixa', nv: 6, desc: 'roubar dos Alquimistas a ameixa verdadeira, ou descobrir que não existe' },
        { n: 'A Noite do Trono', nv: 7, desc: 'a Irmandade sequestra alguém para pôr no trono; liga com o Triunfo' }
      ]
    },
    cova: {
      id: 'cova', n: 'A Cova dos Mil Pregos', reino: null, regioes: ['brumafunda'],
      desc: 'Debaixo do Campo dos Sem-Lápide e da Capela Afundada, nas catacumbas que ninguém mapeou: galerias de turfa e osso escoradas com tábuas de caixão, ruas alagadas com passarelas de prancha, paredes forradas de pregos arrancados, e a capela afundada como praça.',
      entradas: [
        { local: 'cemiterio_velho', como: 'pelas catacumbas debaixo da Capela Afundada' },
        { local: 'brejo_cinzento', como: 'por uma pedra do brejo que é tampa, e não pedra' },
        { local: 'm2_feira_mortalhas', como: 'pela adega de uma barraca de mortalhas' },
        { local: 'm2_gafaria', como: 'pelo poço da Gafaria, que os leprosos guardam' },
        { local: 'm2_forja_funda', como: 'pelo poço de escória da grande forja' }
      ],
      ambiente: { luz: 'velas de sebo de defunto e fogo-fátuo engarrafado', comida: 'enguia e pão de centeio roubado dos degraus', moeda: 'pregos (o de tornozelo vale um cobre; o de prata, uma fortuna) e sombras', lei: 'o prego é de quem arranca, e na Cova ninguém crava prego', governo: 'a Mestra dos Despregadores' },
      mercado: ['sombras', 'corpos prometidos do Cartório das Promessas', 'pregos de prata', 'mortalhas', 'carpideiras de aluguel', 'a fórmula'],
      lugares: [
        { id: 'cova_capela', n: 'a Praça da Capela Afundada', desc: 'onde, nas noites de enchente, se ouve o sermão sobre paciência' },
        { id: 'cova_parede', n: 'a Parede dos Mil Pregos', desc: 'milhões de pregos arrancados, cada um de um morto' },
        { id: 'cova_sombras', n: 'o Mercado das Sombras', desc: 'onde se compram e vendem sombras' },
        { id: 'cova_escola', n: 'a Escola da Procissão', desc: 'onde se ensina a Senda dos Despregadores' },
        { id: 'cova_turfa', n: 'a Catacumba da Turfa', desc: 'a igreja escondida da Alva, debaixo da Turfeira do Santo' }
      ],
      sociedades: ['despregadores', 'turfa', 'carpideiras', 'luz_tripla'],
      interesses: ['os Despregadores querem mais mortos e mais sombras', 'a Igreja da Turfa espera a manhã', 'as Carpideiras querem que a que parou de vir volte'],
      segredos: ['a Mestra Ilma quer colher a sombra de um Imperador', 'os Despregadores vão vender a madrugada da Turfeira', 'as Carpideiras guardam no porão uma estátua sem rosto de mãos abertas'],
      perigo: { nv: [2, 4], desc: 'mortos despregados que se soltaram, a bruxa que senta no peito, a lepra da Gafaria, o brejo e o que senta nele, inquisidores', best: ['inquieto', 'carnical', 'srd_bruxa_noite', 'srd_fogo_fatuo', 'a_cansado', 'srd_livido'] },
      ganchos: [
        { n: 'O Preço de Tito', nv: 3, desc: 'descobrir quem vendeu a madrugada antes da prisão de Tito' },
        { n: 'A Estátua do Porão', nv: 2, desc: 'uma carpideira some, e o porão guarda uma estátua de mãos abertas' },
        { n: 'A Escola da Procissão', nv: 2, desc: 'a iniciação de um herói Necromante nos Despregadores' }
      ]
    },
    semdata: {
      id: 'semdata', n: 'Sem-Data', reino: null, regioes: ['limiar'],
      desc: 'Debaixo da cratera, uma cidade de ruas de pedra que nenhum povo sabe fazer, casas com panelas no fogo e ninguém dentro, tudo de cabeça para baixo: o chão das casas é o teto. O chão é quente.',
      entradas: [
        { local: 'm2_ossario', como: 'por baixo da colina de ossos arrumados' },
        { local: 'm2_sinos_enterrados', como: 'por dentro de um sino de boca para baixo, que tem uma escada' },
        { local: 'm2_pegadas', como: 'seguindo as pegadas que continuam por baixo da terra' },
        { local: 'cratera', como: 'pelo centro da cratera, onde a terra é mais fina' }
      ],
      ambiente: { luz: 'o brilho do chão quente', comida: 'nenhuma: quem fica esquece de comer', moeda: 'nada vale', lei: 'não se diz o próprio nome, porque a cidade guarda quem diz', governo: 'ninguém; o Primeiro Coro e os Guardiões da Corda disputam as ruas' },
      mercado: ['lembranças de lugares que não existem, em seiva escura engarrafada'],
      lugares: [
        { id: 'semdata_praca', n: 'a Praça de Cabeça para Baixo', desc: 'uma praça cujo chão é o céu de pedra' },
        { id: 'semdata_poco', n: 'o Poço Quente', desc: 'lá no fundo, às vezes, passam escamas de ouro' },
        { id: 'semdata_corda', n: 'a Ponta da Corda Sem Fim', desc: 'a corda da lenda da Borda, que alguém puxa do outro lado' },
        { id: 'semdata_panela', n: 'a Casa da Panela Acesa', desc: 'uma casa com a panela no fogo, sempre, e ninguém' }
      ],
      sociedades: ['corda', 'luz_tripla'],
      interesses: ['o Primeiro Coro quer o Sino tocado com os quatro caídos', 'os Guardiões da Corda esperam quem puxa'],
      segredos: ['a Cantora de Três Vozes sabe o nome do pai e só o diz no Poço', 'quem puxa a corda puxa com uma mão firme, que não tem pressa'],
      perigo: { nv: [8, 10], desc: 'o esquecimento, o calor que sobe, o Coro', best: ['sombra', 'aparicao', 'espectro', 'srd_fantasma'] },
      ganchos: [
        { n: 'O Hino de Perto', nv: 8, desc: 'ouvir o hino de três vozes no Poço Quente' },
        { n: 'Quem Puxa', nv: 8, desc: 'segurar a corda na Noite do Eco e sentir o puxão' }
      ]
    }
  },

  /* ---------- as sociedades (reputação em G.rep['soc_' + id]) ---------- */
  sociedades: {
    corvos: { id: 'corvos', n: 'Os Corvos do Sétimo Grau', cidade: 'antro', reino: 'ferro', simbolo: 'um corvo sobre um touro de joelhos',
      sinais: ['o aperto de mão com o polegar dobrado para dentro', '"O sol está embaixo." / "E sobe amanhã."'],
      iniciacao: 'descer descalço e de olhos vendados uma escada de sete degraus e receber, por uma grade, o banho do sangue do touro; jurar sobre a faca curva',
      hierarquia: ['Corvo', 'Velado', 'Soldado', 'Leão', 'Lavrador', 'Correio do Sol', 'Pai'],
      lider: { n: 'o Pai Gerolt Haske', jeito: 'legado aposentado, cego de um olho, avô de todos, que dá conselho sem que se peça', segredo: 'é inquisidor de Ferro e conta tudo ao Imperador' },
      interesse: 'impedir que o Pilar de Ferro caia', oferece: ['treino de soldado', 'o Sangue do Touro', 'abrigo', 'notícias das legiões'], cobra: ['o juramento do Sétimo Grau', 'informação sobre os Desmarcados'],
      trai: true, gatilho: 'o grupo agir contra Aurelian', rivais: ['desmarcados'], luz_tripla: 'finge' },
    desmarcados: { id: 'desmarcados', n: 'Os Desmarcados', cidade: 'antro', reino: 'ferro', simbolo: 'um losango riscado no meio',
      sinais: ['a senha "pão quente"', 'mostrar a cicatriz do peito'],
      iniciacao: 'arrancar a própria marca com faca quente diante do Conselho, mordendo um pão, sem gritar',
      hierarquia: ['Cicatrizados', 'Facas', 'a Mãe'],
      lider: { n: 'Mãe Adda Escória', jeito: 'velha ex-escrivã de baixa, ri sem dentes, faltam-lhe dois dedos', segredo: 'leu a página lacrada do Livro: um trato com o que está embaixo, assinado com o sangue de outros' },
      interesse: 'que o Pilar de Ferro caia', oferece: ['arrancar marcas', 'falsificar baixas', 'mapas das minas', 'a fiança de sangue'], cobra: ['tirar cem condenados das minas', 'um herói se deixar marcar e desmarcar'],
      aliada: true, rivais: ['corvos'], luz_tripla: 'caca' },
    fianca: { id: 'fianca', n: 'A Confraria da Fiança', cidade: 'antro', reino: 'ferro', simbolo: 'um livro-caixa com uma moeda fria',
      sinais: ['pagar com moeda tirada da neve', '"Consta?" / "Consta em dobro."'],
      iniciacao: 'comprar a dívida de um morto e cobrá-la de um vivo',
      hierarquia: ['Fiadores', 'Credores', 'o Mestre-Credor'],
      lider: { n: 'Falk Lingote', jeito: 'gordo, educado, colecionador de máscaras de baixa de famílias falidas', segredo: 'aluga os mortos das minas e quer comprar o Monte se o Pilar cair' },
      interesse: 'só a si mesma', oferece: ['ouro emprestado', 'as dívidas dos inimigos', 'saída de Ferrumgard'], cobra: ['juros em favores', 'a baixa de quem assina: o corpo é deles'],
      rivais: ['corvos', 'desmarcados'], luz_tripla: 'serve' },
    nomes: { id: 'nomes', n: 'Os Ladrões de Nomes', cidade: 'natrao', reino: 'memoria', simbolo: 'uma manga sem bordado',
      sinais: ['tocar a manga e a testa na ordem ao contrário', 'dizer um nome diferente cada vez que perguntam'],
      iniciacao: 'fazer alguém esquecer o próprio nome e usar o dele por uma lua',
      hierarquia: ['Mangas', 'Bordadeiras', 'o Sem-Manga'],
      lider: { n: 'Hakim Sem-Manga', jeito: 'simpático, troca de nome toda semana', segredo: 'não lembra o próprio nome e vende ao Arquivo os nomes que compra' },
      interesse: 'só a si mesmos; preferem o Tributo de pé', oferece: ['identidades falsas', 'roubo de lembranças', 'entrada no Arquivo'], cobra: ['um nome por favor', 'uma lembrança própria'],
      trai: true, gatilho: 'o grupo levar ao Natrão alguém procurado pelo Arquivo', rivais: ['pena', 'olho'], luz_tripla: 'finge' },
    pena: { id: 'pena', n: 'A Casa da Pena', cidade: 'natrao', reino: 'memoria', simbolo: 'a pena branca sobre uma balança',
      sinais: ['soprar uma pena e ver para onde cai', '"Que a pena te ache leve." / "E a balança, justa."'],
      iniciacao: 'ter o coração pesado na balança verdadeira, que devolve tudo o que foi pago ao Tributo de uma vez',
      hierarquia: ['Penas', 'Pratos', 'o Fiel', 'a Pesadora'],
      lider: { n: 'a Pesadora Basma Hennet', jeito: 'velha cega que pesa as pessoas segurando as mãos delas', segredo: 'guarda uma pedra da cartela raspada e sabe ler o fim do nome' },
      interesse: 'a Senhora da Porta (a deusa esquecida) e que o Pilar da Memória caia', oferece: ['a balança, que revela um segredo', 'devolver lembranças', 'o caminho para a Câmara de Ankaret'], cobra: ['uma lembrança feliz por favor', 'salvar o Arquivo na Queda'],
      aliada: true, rivais: ['olho'], luz_tripla: 'caca' },
    olho: { id: 'olho', n: 'O Olho de Ouro', cidade: 'natrao', reino: 'memoria', simbolo: 'um olho de ouro pintado sobre uma pálpebra fechada',
      sinais: ['piscar devagar mostrando o olho pintado', 'cantarolar três notas iguais'],
      iniciacao: 'olhar o sol de frente do nascer ao meio-dia sem fechar os olhos, e pintar as pálpebras',
      hierarquia: ['Cílios', 'Pupilas', 'o Sacerdote do Olho'],
      lider: { n: 'Imran Dourado', jeito: 'belo, de voz linda e sorriso calmo', segredo: 'escreve o que uma voz de três bocas dita em sonho' },
      interesse: 'serve o pai do sol sem saber o nome; quer o espelho quebrado', oferece: ['o caminho até o Imperador', 'luz que cega', 'cura dourada'], cobra: ['pintar os olhos'],
      trai: true, gatilho: 'o Imperador Sem Rosto cair', rivais: ['pena'], luz_tripla: 'e' },
    aneis: { id: 'aneis', n: 'O Conselho dos Anéis', cidade: 'kundavar', reino: 'vida', simbolo: 'três serpentes enroladas num ovo de ouro',
      sinais: ['um sibilo de três tempos', 'a palma com um anel de três voltas'],
      iniciacao: 'beber o veneno e sobreviver; ganham-se escamas na nuca',
      hierarquia: ['Escamas', 'Anéis', 'as Cabeças', 'a Rainha'],
      lider: { n: 'a Rainha Vashura', jeito: 'anciã de corpo de serpente e tronco de mulher, joia vermelha na testa, maternal e paciente', segredo: 'guarda três ovos de ouro e sabe que a Serpente Sem-Fim é o pai de baixo' },
      interesse: 'serve o pai de baixo de olhos abertos', oferece: ['joias de cabeça', 'venenos', 'o caminho até o coração da árvore', 'seiva'], cobra: ['carregar um ovo no corpo por uma lua'],
      trai: true, gatilho: 'o grupo não ser mais útil, depois da Queda da Vida', rivais: ['cinza'], luz_tripla: 'serve' },
    cinza: { id: 'cinza', n: 'Os Ascetas da Cinza Branca', cidade: 'kundavar', reino: 'vida', simbolo: 'três traços de cinza na testa',
      sinais: ['duas batidas de tambor de cintura', '"Árvore é madeira." / "E a madeira dança."'],
      iniciacao: 'sentar dentro de um anel de brasas do anoitecer ao amanhecer sem se mexer',
      hierarquia: ['Cinzas', 'Tambores', 'o Dançarino'],
      lider: { n: 'Ruvo Sem-Pele', jeito: 'magro, gargalhante, coberto de cinza, fala em enigmas', segredo: 'adora a pedra raspada da Metade Derrubada' },
      interesse: 'a Metade (a deusa esquecida) e a dança do fim', oferece: ['fogo', 'a queima que dá morte inteira', 'o esconderijo dos Podadores'], cobra: ['queimar uma coisa sagrada', 'ajudar a acender Coração-de-Seiva'],
      aliada: true, rivais: ['aneis'], luz_tripla: 'caca' },
    taca: { id: 'taca', n: 'A Taça Funda', cidade: 'kundavar', reino: 'vida', simbolo: 'uma taça de casca de boca para baixo',
      sinais: ['pedir um copinho de casca'],
      iniciacao: 'beber seiva roubada e passar a noite acordado',
      hierarquia: ['Copinhos', 'Barris', 'a Dona'],
      lider: { n: 'Dona Cidra Bolota', jeito: 'humana velha com cara de moça, astuta e generosa com quem paga', segredo: 'vende fugitivos do Dízimo quando a seiva falta' },
      interesse: 'só a si mesma', oferece: ['seiva', 'rotas pela floresta', 'notícias dos Mordomos'], cobra: ['ouro', 'anos de um herói', 'entregar um fugitivo'],
      rivais: ['aneis', 'cinza'], luz_tripla: 'finge' },
    roma: { id: 'roma', n: 'Os Iniciados da Romã', cidade: 'catabase', reino: 'veu', simbolo: 'a romã aberta com sete sementes',
      sinais: ['"Bebi o caldo, comi a semente." / "Desci e voltei."', 'pôr uma semente na mão do outro'],
      iniciacao: 'descer de olhos vendados à Sala das Duas Fontes, escolher a certa pelo gosto e voltar na vazante sem olhar para trás',
      hierarquia: ['Sementes', 'Tochas', 'a Hierofante'],
      lider: { n: 'a Hierofante Candelária Maresia', jeito: 'velha de voz grave que ri de boca fechada', segredo: 'serve a Imperatriz' },
      interesse: 'impedir que o Pilar do Véu caia', oferece: ['o caminho da Fonte da Lembrança', 'passagem pelas grutas', 'a Folha de Ouro'], cobra: ['silêncio sobre os Mistérios', 'uma noite embaixo'],
      trai: true, gatilho: 'o grupo agir contra Morwenna', rivais: ['barco', 'orficos'], luz_tripla: 'finge' },
    orficos: { id: 'orficos', n: 'Os Órficos do Canto', cidade: 'catabase', reino: 'veu', simbolo: 'uma lira com uma corda partida',
      sinais: ['cantarolar o primeiro verso do Canto de Mirandel', 'não comer carne'],
      iniciacao: 'cantar a noite inteira para os afogados no Teatro Fundo até um deles responder',
      hierarquia: ['Ouvintes', 'Cantores', 'o Cantor'],
      lider: { n: 'Hipólito Cantor', jeito: 'cego, belíssimo, de poucas palavras', segredo: 'quer atravessar vivo à Outra Margem e trazer de volta a mulher afogada' },
      interesse: 'só a si mesmos; querem o véu rasgado', oferece: ['canções que acalmam mortos', 'passagem pelo Rochedo das Harpias', 'as Folhas de Ouro verdadeiras'], cobra: ['cantar com eles uma noite', 'não comer carne por uma lua'],
      rivais: ['roma'], luz_tripla: 'serve' },
    barco: { id: 'barco', n: 'A Companhia do Barco das Famílias', cidade: 'catabase', reino: 'veu', simbolo: 'dois risquinhos num casco',
      sinais: ['bater duas vezes com os nós dos dedos no casco', '"Quantos no barco?" / "Conta de novo."'],
      iniciacao: 'levar uma família inteira de uma ilha ao continente numa noite sem lua',
      hierarquia: ['Remadores', 'Contadores', 'o Barqueiro'],
      lider: { n: 'o Barqueiro Domingos Calafate', jeito: 'velho de mãos rachadas, que conta tudo duas vezes', segredo: 'é da Alva, e amigo de Estêvão desde menino' },
      interesse: 'a Luz e o fim do Tributo', oferece: ['barco', 'esconderijo', 'mapas das correntes', 'a Alva das ilhas'], cobra: ['levar uma família numa lua nova', 'nunca revelar o Cais dos Vivos'],
      aliada: true, rivais: ['roma'], luz_tripla: 'caca' },
    tresgotas: { id: 'tresgotas', n: 'A Irmandade das Três Gotas', cidade: 'lanterna', reino: 'jade', simbolo: 'três gotas vermelhas em triângulo',
      sinais: ['oferecer o chá com três dedos', '"De onde vens?" / "Do pé da montanha."'],
      iniciacao: 'misturar três gotas de sangue no vinho de leite, jurar diante de uma tabuleta sem nome e passar por baixo de uma ponte de espadas',
      hierarquia: ['Irmãos de Fora', 'Irmãos de Dentro', 'os Três Velhos', 'o Primeiro Irmão'],
      lider: { n: 'Bao-Shen, o Primeiro Irmão', jeito: 'ex-carregador, forte, gentil, honra acima de tudo', segredo: 'sonha toda noite com um trono e uma voz de três bocas que lhe diz quem deve sentar' },
      interesse: 'que alguém sente no trono vazio', oferece: ['proteção em todo o Ermo', 'contrabando', 'armas', 'notícias do Secretariado'], cobra: ['o juramento de sangue', 'a morte de um mandarim'],
      trai: true, gatilho: 'o grupo recusar o trono', rivais: ['edito'], luz_tripla: 'serve' },
    forno: { id: 'forno', n: 'Os Alquimistas do Forno de Nove Voltas', cidade: 'lanterna', reino: 'jade', simbolo: 'uma cabaça com nove anéis',
      sinais: ['oferecer uma pílula vermelha que não se engole', '"Quantas voltas?" / "Nove, e a décima é tua."'],
      iniciacao: 'engolir a pílula da primeira volta e sobreviver a três dias de febre',
      hierarquia: ['Primeira Volta', 'Quinta Volta', 'Nona Volta', 'a Mestra'],
      lider: { n: 'a Mestra Yue-Ren', jeito: 'velha com cara de quarenta anos, curiosa, cruel sem maldade', segredo: 'comeu uma ameixa de jade e não envelhece nem sente mais nada' },
      interesse: 'só a si mesmos (a vida sem fim)', oferece: ['pílulas', 'o Manual', 'o que sabem de como os imortais param de morrer'], cobra: ['cobaias', 'provar uma pílula nova', 'uma ameixa de jade'],
      rivais: ['tresgotas', 'edito'], luz_tripla: 'finge' },
    edito: { id: 'edito', n: 'Os Guardiões do Edito', cidade: 'lanterna', reino: 'jade', simbolo: 'um trono vazio desenhado com um traço só',
      sinais: ['ao entrar numa sala, olhar primeiro para o lado vazio', '"O trono espera."'],
      iniciacao: 'passar uma noite de pé diante do trono vazio, sem sentar e sem dormir, e de manhã ler o relatório',
      hierarquia: ['Leitores', 'Escrivães', 'a Grande Secretária'],
      lider: { n: 'Lo-Ren, a Grande Secretária', jeito: 'velha de olhos de vidro que fala devagar e nunca saiu do Paço', segredo: 'sabe que o Regente nunca foi nomeado e guarda o edito inteiro: ninguém senta até eu voltar com a luz' },
      interesse: 'que ninguém sente no trono (servem a Luz sem saber)', oferece: ['o Paço e o Registro', 'cargos falsos', 'a verdade sobre o Regente'], cobra: ['jurar o edito', 'uma noite diante do trono resistindo à voz'],
      aliada: true, rivais: ['tresgotas'], luz_tripla: 'caca' },
    despregadores: { id: 'despregadores', n: 'Os Despregadores', cidade: 'cova', reino: null, simbolo: 'um prego dobrado em anzol',
      sinais: ['"Tiro o prego do teu tornozelo. Teu passo agora é meu." / "E o teu passo, de quem é?"'],
      iniciacao: 'arrancar o primeiro prego de um morto que raspa e colher a sombra dele sem ser mordido',
      hierarquia: ['Aprendizes da Vala', 'Meias-Sombras', 'Procissionários', 'a Mestra da Procissão'],
      lider: { n: 'a Mestra Ilma Pé-Frio', jeito: 'velha gentil que cantarola e nunca sobe à superfície de dia', segredo: 'quer colher a sombra de um Imperador' },
      interesse: 'só a si mesmos; querem os Pilares caídos e temem a Morte Una', oferece: ['treino na Senda dos Despregadores', 'sombras', 'notícias dos mortos', 'esconderijo'], cobra: ['trevas', 'corpos', 'nunca ajudar a Abadia'],
      trai: true, gatilho: 'os quatro impérios oferecerem prata pela cabeça de Tito', rivais: ['carpideiras', 'turfa'], luz_tripla: 'serve' },
    turfa: { id: 'turfa', n: 'A Igreja da Turfa', cidade: 'cova', reino: null, simbolo: 'dois gravetos amarrados em cruz com linha crua',
      sinais: ['"A manhã vem." / "Já vem."'],
      iniciacao: 'uma madrugada de vigília junto ao santo da Turfeira, repartindo o pão com um desconhecido',
      hierarquia: ['irmãos e irmãs', 'os Anciãos da Turfa'],
      lider: { n: 'Tito Juncal, e depois quem sobrar', jeito: 'quem preside a madrugada reparte o pão primeiro', segredo: 'guardam cópias das Cartas de todos os reinos' },
      interesse: 'a Luz', oferece: ['abrigo', 'pão', 'cura simples', 'os mártires', 'a rede das Cartas'], cobra: ['ninguém mata na casa deles', 'levar uma Carta a cada reino'],
      aliada: true, rivais: ['despregadores'], luz_tripla: 'resiste' },
    carpideiras: { id: 'carpideiras', n: 'As Carpideiras Mudas', cidade: 'cova', reino: null, simbolo: 'um véu preto com um furo à altura da boca',
      sinais: ['chorar sem som', '"Por quem?" / "Pela que parou de vir."'],
      iniciacao: 'chorar uma noite inteira, sem barulho, por um morto que não se conheceu',
      hierarquia: ['Noviças', 'Choradeiras', 'a Madre'],
      lider: { n: 'a Madre Dores Taboal', jeito: 'severa e gentil, com a voz mais bonita da Marca, que ela não usa', segredo: 'guarda no porão uma estátua sem rosto, de mãos abertas' },
      interesse: 'que a que parou de vir volte (a deusa esquecida)', oferece: ['o choro que mantém os mortos deitados', 'notícias dos mortos', 'abrigo'], cobra: ['uma noite de choro', 'silêncio sobre a estátua'],
      rivais: ['despregadores'], luz_tripla: 'finge' },
    corda: { id: 'corda', n: 'Os Guardiões da Corda', cidade: 'semdata', reino: null, simbolo: 'um nó corrediço',
      sinais: ['puxar duas vezes uma corda', '"Quem puxou?" / "Ninguém ainda."'],
      iniciacao: 'segurar a corda sem fim uma noite inteira e não soltar quando alguém puxar do outro lado',
      hierarquia: ['Seguradores', 'o Velho'],
      lider: { n: 'o Velho Achado', jeito: 'um homem da Borda que não lembra de nada além da corda', segredo: 'quem puxa do outro lado puxa com uma mão firme, que não tem pressa' },
      interesse: 'esperar quem puxa (a deusa esquecida, sem saber)', oferece: ['guia na cratera', 'a corda que protege do esquecimento', 'a Ponta da Corda'], cobra: ['segurar a corda uma noite'],
      aliada: true, rivais: ['luz_tripla'], luz_tripla: 'caca' },

    /* a igreja falsa de Seraphim (id provisório: o agente do Seraphim escolhe o nome; o id fica) */
    luz_tripla: { id: 'luz_tripla', n: 'a Igreja da Luz Tripla', provisorio: true, cidades: ['antro', 'natrao', 'kundavar', 'catabase', 'lanterna', 'cova', 'semdata'], reino: null,
      simbolo: 'três luzes numa linha, a do meio maior, sobre um olho aberto',
      sinais: ['olhos abertos pintados sobre as pálpebras', 'cantar três notas iguais', '"Ele vê." / "E pesa, e cura."'],
      iniciacao: 'dar sangue diante de uma luz dourada e dizer as três frases: a voz anuncia, o olho pesa, a boca cura',
      hierarquia: ['Ouvintes', 'Pintados', 'Pesadores', 'Bocas', 'a Cantora de Três Vozes'],
      lider: { n: 'a Cantora de Três Vozes', jeito: 'uma mulher sem nome que canta com três vozes ao mesmo tempo, terrivelmente bela', segredo: 'sabe o nome do pai e só o diz no Poço Quente de Sem-Data' },
      titulos: ['o Grande Rei', 'o Anjo de Luz'], despertos: 'o Falso Profeta',
      tres: ['a Voz que Anuncia', 'o Olho que Pesa', 'a Boca que Cura'],
      interesse: 'converter as outras sociedades, colher mártires, preparar a descida do Grande Rei',
      crenca: 'que o Grande Rei é um serafim benevolente, a união de três mensageiros de luz, e que o sacrifício e a submissão são a forma mais alta de amor',
      segredo: 'o sangue dos sacrifícios ancora a forma dele e gera criaturas; enquanto houver fé e sangue, ele não morre',
      oferece: ['cura dourada', 'luz que cega', 'o caminho mais curto até a Torre', 'segredos de todos os reinos'], cobra: ['os olhos pintados', 'sangue', 'o sim no alto da Torre'],
      trai: true, gatilho: 'sempre, no Triunfo', rivais: ['corda', 'pena', 'cinza', 'barco', 'edito', 'desmarcados', 'turfa'], luz_tripla: 'e',
      congregacoes: {
        antro: { n: 'a Mesa do Velho', desc: 'pintam ouro nas pálpebras e guardam jarras do sangue das sextas debaixo da Feira; chamam o pai de o Juiz das Três Bocas' },
        natrao: { n: 'o Olho de Ouro', desc: 'é a própria sociedade do Olho de Ouro; chamam o pai de a Testemunha' },
        kundavar: { n: 'o Ninho', desc: 'a capela da corte da Rainha, em volta dos ovos de ouro' },
        catabase: { n: 'o Coro das Cantoras', desc: 'cantam o hino de três vozes com as harpias, na caverna do rochedo' },
        lanterna: { n: 'os do Sol Errado', desc: 'acendem uma lanterna dourada na Noite das Lanternas, no lugar da que fica apagada' },
        cova: { n: 'a Vigília Dourada', desc: 'compram dos Despregadores o sangue e as sombras dos mártires' },
        semdata: { n: 'o Primeiro Coro', desc: 'a congregação-mãe, no Poço Quente, onde a Cantora diz o nome' }
      } }
  }
};

/* ===================================================================== */
/* fim dos dados; utilitários e enriquecimento das culturas abaixo */

/* ---------- Utilitários puros (sem DOM) ---------- */
const REINOS_util = {
  /* região -> reino (pertença religiosa; o domínio político continua em DIALOGO._dominio) */
  REG: { durnhal: 'ferro', terra_magra: 'ferro', vale_putrido: 'ferro', sahrim: 'memoria', cinzal: 'memoria', aelvarin: 'vida', planicie_rubra: 'vida', mares_cinzentas: 'veu', ermo_branco: 'jade', brumafunda: null, limiar: null },
  _r(rnd) { return typeof rnd === 'function' ? rnd() : Math.random(); },
  reinoDe(reg) { const id = REINOS_util.REG[reg]; return id && REINOS[id] ? id : null; },
  de(id) { return REINOS[id] || null; },
  deuses(id) { return (REINOS[id] && REINOS[id].deuses) || []; },
  /* deus pelo id, em qualquer reino */
  deus(id) {
    for (const r of Object.values(REINOS)) { const d = (r.deuses || []).find(x => x.id === id); if (d) return Object.assign({ reino: r.id }, d); }
    return null;
  },
  /* uma jura (só a fala, sem aspas) pelos deuses do reino da região, ou null */
  jura(reg, rnd) {
    const r = REINOS[REINOS_util.reinoDe(reg)]; if (!r) return null;
    const todas = [].concat(r.juramentos || [], ...(r.deuses || []).map(d => d.juras || []));
    if (!todas.length) return null;
    const s = todas[Math.floor(REINOS_util._r(rnd) * todas.length) % todas.length];
    const m = String(s).match(/"([^"]+)"/);
    return m ? m[1] : s;
  },
  /* o panteão do reino caiu? (Pilar morto; Jade só cai no Triunfo, pela flag do final) */
  caiu(id) {
    try {
      if (typeof G === 'undefined' || !G) return false;
      if (id === 'jade') return !!(G.flags && G.flags.serafim_vencido);
      return !!(G.imperadores && G.imperadores[id] === 'morto');
    } catch (e) { return false; }
  },
  /* ---------- o Mundo de Baixo ---------- */
  /* a cidade secreta pelo id */
  cidade(id) { return (REINOS_BAIXO.cidades && REINOS_BAIXO.cidades[id]) || null; },
  /* as cidades secretas debaixo de uma região (lista, normalmente uma) */
  cidadesDe(reg) { return Object.values(REINOS_BAIXO.cidades || {}).filter(c => (c.regioes || []).includes(reg)); },
  /* a cidade secreta que tem entrada num local de LOCAIS (ou null) */
  cidadeDe(local) { return Object.values(REINOS_BAIXO.cidades || {}).find(c => (c.entradas || []).some(e => e.local === local)) || null; },
  /* a sociedade pelo id; e as sociedades de uma cidade (objetos) */
  sociedade(id) { return (REINOS_BAIXO.sociedades && REINOS_BAIXO.sociedades[id]) || null; },
  sociedadesDe(cidadeId) { const c = REINOS_util.cidade(cidadeId); return c ? (c.sociedades || []).map(REINOS_util.sociedade).filter(Boolean) : []; },
  /* chave de reputação da sociedade em G.rep */
  repDe(id) { return 'soc_' + id; },
  /* registra os nomes das sociedades em C.FACCOES (chame depois que C existir), para as mensagens de reputação */
  registrarSociedades() {
    if (typeof C === 'undefined' || !C || !C.FACCOES || typeof REINOS_BAIXO === 'undefined') return 0;
    let n = 0;
    for (const s of Object.values(REINOS_BAIXO.sociedades || {})) {
      const k = 'soc_' + s.id; if (!C.FACCOES[k]) { C.FACCOES[k] = s.n; n++; }
    }
    return n;
  }
};

/* ---------- Enriquecimento das culturas (só acrescenta) ---------- */
(function () {
  if (typeof CULTURAS === 'undefined' || !CULTURAS) return;
  const LISTAS = ['juramentos', 'expressoes', 'proverbios', 'saudacoes', 'lendas', 'pequenas'];
  for (const reg of Object.keys(CULTURAS)) {
    const c = CULTURAS[reg];
    if (!c || typeof c !== 'object') continue;
    /* não enumerável: o teste de textos das culturas percorre Object.keys */
    Object.defineProperty(c, 'reino', { value: REINOS_util.reinoDe(reg), enumerable: false, writable: true, configurable: true });
    const a = REINOS_ACRESCIMOS[reg];
    if (!a) continue;
    for (const k of LISTAS) {
      if (!Array.isArray(a[k])) continue;
      if (!Array.isArray(c[k])) c[k] = [];
      for (const s of a[k]) if (typeof s === 'string' && !c[k].includes(s)) c[k].push(s);
    }
    if (Array.isArray(a.festas) && Array.isArray(c.festas)) {
      for (const f of a.festas) if (f && f.id && c.festas.length < 4 && !c.festas.some(x => x.id === f.id)) c.festas.push(f);
    }
  }
})();
