/* Crônicas de Vaelmor — o mundo aberto: regiões, locais, estradas, lojas e encontros. */
'use strict';

/* ---------- Regiões ----------
   nv: faixa de nível sugerida. enc: tabela de encontros (base para um grupo de 4; o motor ajusta a quantidade ao tamanho do grupo).
   Cada encontro: { p: peso, g: [[monstro, qtd], ...], nv?: [min, max] do nível médio do grupo, se?: condição }. */
const REGIOES = {
  brumafunda: {
    n: 'Brumafunda', nv: [1, 3], cor: '#4d5a4a', aspecto: 'desalento',
    desc: 'Pântano de névoa baixa e cemitérios que transbordam. Desde antes de qualquer lembrança, a terra de Brumafunda devolve os mortos sem pedir licença. Os vivos aprenderam a enterrar de bruços, com pregos nos tornozelos, e ainda assim ouvem unhas raspando a tampa à noite.',
    clima: ['A névoa sobe até os joelhos.', 'Chuva fina, morna como sangue.', 'Um silêncio de sapo morto.', 'Corvos acompanham o grupo a distância.'],
    enc: [
      { p: 3, g: [['inquieto', 3]] }, { p: 2, g: [['esqueleto', 3]] }, { p: 2, g: [['lobo', 3]] },
      { p: 2, g: [['bandido', 3]] }, { p: 1, g: [['rato_peste', 2]] }, { p: 1, g: [['cultista', 4]], se: { flag: 'prologo_fim' } },
      { p: 1, g: [['carnical', 1], ['inquieto', 2]], nv: [2, 10] }, { p: 1, g: [['sombra', 2]], nv: [2, 10] }
    ]
  },
  vale_putrido: {
    n: 'Vale Pútrido', nv: [2, 5], cor: '#5b5a37', aspecto: 'peste',
    desc: 'Um vale de rios verdes e valas comuns cavadas às pressas. A febre-negra não mata depressa: ela espera, apodrece por dentro e devolve o doente andando. O Império de Ferro cercou o vale com estacas e deixou quem estava dentro morrer em ordem.',
    clima: ['Um cheiro doce de carne passada.', 'Moscas gordas pousam nas armas.', 'O ar arde no fundo da garganta.', 'Fogueiras de corpos fumegam no horizonte.'],
    enc: [
      { p: 3, g: [['zumbi_peste', 4]] }, { p: 2, g: [['rato_peste', 3]] }, { p: 1, g: [['carnical', 2]], nv: [2, 10] },
      { p: 1, g: [['cultista', 3], ['sineiro', 1]], nv: [3, 10] }, { p: 1, g: [['aranha_gigante', 2]], nv: [2, 10] }
    ]
  },
  terra_magra: {
    n: 'Terra Magra', nv: [3, 6], cor: '#7a6741', aspecto: 'fome',
    desc: 'Campos de trigo cinzento que não amadurece. Os coletores do Imperador de Ferro levam o grão para o Celeiro do Rei e deixam a fome para os camponeses. Nas aldeias, ninguém pergunta para onde foram os vizinhos que adoeceram. Ninguém pergunta do que é feito o ensopado.',
    clima: ['Vento seco levanta palha morta.', 'Um cão esquelético segue o grupo.', 'Cruzes de espantalho com gente de verdade.', 'O céu está amarelo e baixo.'],
    enc: [
      { p: 2, g: [['bandido', 4], ['capitao_bandido', 1]], nv: [3, 10] }, { p: 2, g: [['larva_fome', 4]] }, { p: 2, g: [['carnical', 3]] },
      { p: 1, g: [['lobo_atroz', 2]] }, { p: 1, g: [['ogro', 1], ['bandido', 2]] }, { p: 1, g: [['juramentado', 2]], se: { semFlag: 'imp_ferro_morto' } }
    ]
  },
  cinzal: {
    n: 'Cinzal', nv: [5, 8], cor: '#5e4038', aspecto: 'cinza',
    desc: 'Há trezentos anos Qal-Vitra se recusou a pagar o tributo de memórias a Sahrim. Os quatro impérios responderam juntos e acenderam a cidade com os moradores dentro. O fogo nunca apagou, porque nada mais morre direito. Os queimados ainda andam pelas ruas, ardendo.',
    clima: ['Cinza cai como neve morna.', 'O chão estala sob as botas.', 'Gritos distantes que não terminam.', 'Um brilho alaranjado por trás das dunas negras.'],
    enc: [
      { p: 3, g: [['brasa_viva', 4]] }, { p: 2, g: [['inquieto_chamas', 3]] }, { p: 1, g: [['gargula', 2]] },
      { p: 1, g: [['sineiro', 2], ['cultista', 3]] }, { p: 1, g: [['espectro', 2]] }
    ]
  },
  sahrim: {
    n: 'Sahrim', nv: [4, 9], cor: '#8c7a52', imperio: 'memoria',
    desc: 'Deserto de areia e vidro, onde as tempestades polem as dunas até virarem espelhos. O Imperador Sem Rosto cobra o tributo em lembranças: cada cidadão entrega um ano da vida a cada década. Os que pagam demais vagam pelos oásis sem saber o próprio nome. Os gnomos do Arquivo guardam tudo em frascos.',
    clima: ['O sol é um prego branco.', 'Seu reflexo nas dunas demora a imitar você.', 'Areia cantando ao vento.', 'Uma miragem de uma cidade que já não existe.'],
    enc: [
      { p: 2, g: [['escaravelho', 4]] }, { p: 2, g: [['bandido', 5]] }, { p: 1, g: [['mumia', 2]], nv: [5, 10] },
      { p: 1, g: [['reflexo', 2]], nv: [5, 10] }, { p: 1, g: [['sentinela_vidro', 1]], nv: [6, 10] }, { p: 1, g: [['aparicao', 1]], nv: [7, 10] }
    ]
  },
  durnhal: {
    n: 'Durnhal', nv: [3, 8], cor: '#55565f', imperio: 'ferro',
    desc: 'Montanhas de ferro e cidades de forca. Em Durnhal todo cidadão carrega o Juramento de Ferro marcado a brasa no peito, e quem quebra a lei é pendurado na entrada da cidade até os corvos terminarem. A ordem é perfeita. As crianças aprendem a delatar antes de aprender a ler.',
    clima: ['O vento traz o barulho de correntes.', 'Fumaça de forja mancha o céu.', 'Gaiolas de ferro balançam nos postes da estrada.', 'Um sino de patrulha toca ao longe.'],
    enc: [
      { p: 2, g: [['juramentado', 2]], se: { semFlag: 'imp_ferro_morto' } }, { p: 1, g: [['inquisidor', 1], ['juramentado', 2]], nv: [5, 10], se: { semFlag: 'imp_ferro_morto' } },
      { p: 2, g: [['ogro', 2]], nv: [4, 10] }, { p: 2, g: [['lobo_atroz', 3]] }, { p: 1, g: [['gargula', 2]] },
      { p: 2, g: [['bandido', 4], ['capitao_bandido', 1]] }, { p: 2, g: [['bandido', 6]], se: { flag: 'imp_ferro_morto' } }
    ]
  },
  aelvarin: {
    n: 'Aelvarin', nv: [3, 8], cor: '#38543c', imperio: 'vida',
    desc: 'Floresta antiga onde nada envelhece, porque os anos são cobrados de outros. A Imperatriz Verdejante cobra o Dízimo: cada aldeia humana entrega dez anos de vida por estação, colhidos pelos sacerdotes da Seiva. Os elfos de Aelvarin são belos e eternos. Nas aldeias, crianças de oito anos têm cabelos brancos.',
    clima: ['Folhas que brilham como pele molhada.', 'Raízes se movem quando ninguém olha.', 'Um perfume enjoativo de flor e carne.', 'Pássaros que cantam com voz humana.'],
    enc: [
      { p: 2, g: [['arvore_desperta', 1], ['driade', 2]] }, { p: 1, g: [['guardiao_seiva', 2]], nv: [4, 10], se: { semFlag: 'imp_vida_morto' } },
      { p: 2, g: [['aranha_gigante', 3]] }, { p: 2, g: [['lobo_atroz', 3]] }, { p: 1, g: [['sacerdote_seiva', 1], ['driade', 1]], se: { semFlag: 'imp_vida_morto' } },
      { p: 1, g: [['urso_pardo', 2]] }
    ]
  },
  planicie_rubra: {
    n: 'Planície Rubra', nv: [3, 6], cor: '#6b3a32', aspecto: 'guerra',
    desc: 'Entre Durnhal e Aelvarin fica a planície onde os dois impérios se matam há quatro gerações. A terra é vermelha até um palmo de fundura. Os soldados que morrem levantam-se na manhã seguinte e voltam para a linha, porque ninguém mandou parar.',
    clima: ['Tambores de guerra que ninguém toca.', 'Estandartes podres no chão.', 'O cheiro de ferro é tão forte que dá para sentir na língua.', 'Abutres grandes demais.'],
    enc: [
      { p: 3, g: [['esqueleto', 5]] }, { p: 2, g: [['sepulcral', 1], ['esqueleto', 3]], nv: [3, 10] },
      { p: 2, g: [['bandido', 4], ['capitao_bandido', 1]] }, { p: 1, g: [['juramentado', 2]], se: { semFlag: 'imp_ferro_morto' } },
      { p: 1, g: [['carnical', 3]] }, { p: 1, g: [['mago_inimigo', 1], ['bandido', 2]], nv: [5, 10] }
    ]
  },
  ermo_branco: {
    n: 'Ermo Branco', nv: [4, 7], cor: '#8a97a0', aspecto: 'inverno',
    desc: 'O norte congelado onde o Frio Paciente espera. Lá o inverno não termina, apenas descansa. Aldeias inteiras foram encontradas sentadas à mesa, congeladas no meio do jantar, com o fogo ainda aceso na lareira.',
    clima: ['A respiração congela na barba.', 'Neve sem som.', 'Pegadas que começam do nada.', 'Uma aurora verde que parece um olho.'],
    enc: [
      { p: 2, g: [['lobo_inverno', 2]] }, { p: 3, g: [['lobo_atroz', 4]] }, { p: 1, g: [['troll', 1]], nv: [5, 10] },
      { p: 2, g: [['urso_pardo', 2]] }, { p: 1, g: [['espectro', 3]] }, { p: 1, g: [['sepulcral', 2]], nv: [5, 10] }
    ]
  },
  mares_cinzentas: {
    n: 'Marés Cinzentas', nv: [5, 10], cor: '#3f4f5c', imperio: 'veu', aspecto: 'mare',
    desc: 'O mar sem fundo onde a Imperatriz Afogada reina de um palácio meio submerso. Os sacerdotes dela dizem que é o preço de o mar ficar no lugar, e Morwenna exige o Tributo das Marés: a cada lua nova, uma criança de cada ilha é amarrada a uma pedra e entregue à água. Os pescadores rezam para não ter filhos.',
    clima: ['Ondas cinzentas, lentas como óleo.', 'Cantos subindo do fundo.', 'Uma mão pálida aparece e some na espuma.', 'O sal racha os lábios.'],
    enc: [
      { p: 3, g: [['sahuagin', 5]] }, { p: 2, g: [['afogado', 3]] }, { p: 2, g: [['harpia', 3]] },
      { p: 1, g: [['afogado_real', 1], ['afogado', 2]], nv: [7, 10] }, { p: 1, g: [['espectro', 2]] }
    ]
  },
  limiar: {
    n: 'O Limiar', nv: [8, 10], cor: '#2c2530', aspecto: 'esquecimento', oculta: 1,
    desc: 'A cratera que todos os mapas deixam em branco. Os velhos dizem que ali algo foi cortado e que o corte nunca fechou. No centro, ergue-se a Torre do Último Sino, feita de ossos de quem tentou tocá-lo antes. Quanto mais perto, menos você lembra por que veio.',
    clima: ['As cores desbotam a cada passo.', 'Você esquece por um instante o nome de um companheiro.', 'Ecos de um sino que ainda não tocou.', 'O chão está quente como uma ferida.'],
    enc: [
      { p: 2, g: [['aparicao', 2]] }, { p: 2, g: [['sepulcral', 3]] }, { p: 2, g: [['sineiro', 3], ['mago_inimigo', 1]] },
      { p: 1, g: [['reflexo', 3]] }, { p: 1, g: [['sentinela_vidro', 2]] }
    ]
  }
};

/* ---------- Locais ----------
   x, y: posição no mapa (0..1). tipo: cidade, vila, templo, ruina, masmorra, fortaleza, porto, marco, palacio.
   serv: taverna (rumores e descanso), templo (cura, ressurreição), loja, ferreiro, quadro (contratos), porto (barcos).
   conhecido: aparece no mapa desde o início. mas: masmorra procedural explorável. */
const LOCAIS = {
  /* Brumafunda */
  vau_lapides: { n: 'Vau-das-Lápides', reg: 'brumafunda', x: 0.27, y: 0.66, tipo: 'vila', conhecido: 1, serv: ['taverna', 'templo', 'loja', 'quadro'], loja: 'vila', estalagem: 'O Caixão Sorridente',
    desc: 'Vila de coveiros à beira de um vau de pedras-túmulo. As casas têm grades nas janelas, e não é por causa de ladrões. Na praça, um poste de ferro serve para acorrentar os mortos que acordam até que o padre chegue.' },
  cemiterio_velho: { n: 'Campo dos Sem-Lápide', reg: 'brumafunda', x: 0.225, y: 0.615, tipo: 'masmorra', conhecido: 1,
    desc: 'Cemitério de indigentes, valas sem nome e uma capela afundada no barro. Embaixo dela, catacumbas que ninguém mapeou.',
    mas: { n: 'Catacumbas da Capela Afundada', nv: 1, salas: 6, tema: 'cripta', inim: [[['inquieto', 2]], [['esqueleto', 2]], [['rato_peste', 1], ['inquieto', 1]], [['sombra', 1], ['esqueleto', 1]]], chefe: [['carnical', 1], ['inquieto', 2]], tesouro: 1 } },
  moinho_corvos: { n: 'Moinho dos Corvos', reg: 'brumafunda', x: 0.31, y: 0.6, tipo: 'marco', conhecido: 1,
    desc: 'Um moinho de vento que gira sem vento. Os corvos fazem ninho nas pás e as pessoas dizem que contam os vivos da vila.' },
  charco_juncos: { n: 'Charco dos Juncos', reg: 'brumafunda', x: 0.2, y: 0.735, tipo: 'vila', conhecido: 1, serv: ['taverna', 'loja', 'quadro'], loja: 'vila', estalagem: 'A Rã Afogada',
    desc: 'Aldeia halfling sobre palafitas. Gente pequena, risonha e prática, que aprendeu a pescar mortos-vivos com arpão e vender os ossos para os alquimistas.' },
  abadia_ilvane: { n: 'Abadia da Morte Una', reg: 'brumafunda', x: 0.335, y: 0.72, tipo: 'templo', conhecido: 1, serv: ['templo'],
    desc: 'Mosteiro meio arruinado de uma fé que os quatro impérios chamam de heresia. Aqui os moribundos vêm morrer de verdade, nas mãos das irmãs, e ninguém volta da cova.' },
  brejo_cinzento: { n: 'Brejo Cinzento', reg: 'brumafunda', x: 0.245, y: 0.8, tipo: 'masmorra',
    desc: 'Um brejo onde a névoa é tão cinza que apaga as cores das roupas. Quem entra sozinho costuma sentar numa pedra e simplesmente parar de querer.',
    mas: { n: 'O Brejo Sem Cor', nv: 3, salas: 7, tema: 'pantano', inim: [[['sombra', 2]], [['inquieto', 3]], [['espectro', 1], ['sombra', 1]], [['carnical', 2]]], tesouro: 2 } },
  porto_ossos: { n: 'Porto dos Ossos', reg: 'brumafunda', x: 0.15, y: 0.675, tipo: 'porto', conhecido: 1, serv: ['taverna', 'loja', 'quadro', 'porto'], loja: 'porto', estalagem: 'O Gancho e a Costela',
    desc: 'Porto de pescadores e contrabandistas no fim do pântano. O cais é sustentado por pilares de osso de baleia, e também por outros ossos menores que ninguém comenta.' },

  /* Vale Pútrido */
  lazareto: { n: 'Lazareto da Ponte Negra', reg: 'vale_putrido', x: 0.41, y: 0.645, tipo: 'vila', conhecido: 1, serv: ['taverna', 'templo', 'loja', 'quadro'], loja: 'vila', estalagem: 'O Último Gole',
    desc: 'Cidade-hospital cercada por estacas e soldados de Ferro. Quem entra não pode sair sem atestado de saúde, e o atestado custa mais do que a vida de quase todos ali.' },
  fossas: { n: 'As Fossas', reg: 'vale_putrido', x: 0.445, y: 0.715, tipo: 'masmorra',
    desc: 'Valas comuns do tamanho de lagoas, cobertas de cal que já não dá conta. Às vezes a cal se mexe.',
    mas: { n: 'As Fossas de Cal', nv: 3, salas: 7, tema: 'peste', inim: [[['zumbi_peste', 3]], [['rato_peste', 2]], [['carnical', 2]], [['zumbi_peste', 2], ['rato_peste', 1]]], chefe: [['carnical', 2], ['zumbi_peste', 2]], tesouro: 2 } },
  casa_sepulcra: { n: 'Solar de Sepulcra', reg: 'vale_putrido', x: 0.38, y: 0.715, tipo: 'masmorra',
    desc: 'Um solar de veraneio, intocado pela lama, com cortinas de renda e cheiro de bolo. É o lugar mais doente do vale.' },

  /* Terra Magra */
  graoseco: { n: 'Grãoseco', reg: 'terra_magra', x: 0.53, y: 0.66, tipo: 'vila', conhecido: 1, serv: ['taverna', 'loja', 'quadro'], loja: 'vila', estalagem: 'A Panela Vazia',
    desc: 'Aldeia de lavradores magros como espantalhos. As crianças não brincam: economizam força. Há uma panela comunitária sempre no fogo na praça, e ninguém fala sobre o que vai nela.' },
  celeiro_rei: { n: 'Celeiro do Rei', reg: 'terra_magra', x: 0.585, y: 0.6, tipo: 'fortaleza', conhecido: 1, serv: ['quadro'],
    desc: 'Fortaleza de pedra onde o grão confiscado da região apodrece trancado, guardado por soldados de Ferro gordos. O cheiro de pão sai pelas seteiras.',
    mas: { n: 'Os Porões do Celeiro', nv: 4, salas: 6, tema: 'fortaleza', inim: [[['juramentado', 1], ['bandido', 2]], [['rato_peste', 2]], [['juramentado', 2]], [['ogro', 1]]], chefe: [['inquisidor', 1], ['juramentado', 1]], tesouro: 3 } },
  mesa_vorragh: { n: 'A Mesa Longa', reg: 'terra_magra', x: 0.56, y: 0.735, tipo: 'masmorra',
    desc: 'Um salão de banquete no meio do campo, com uma mesa que se estende até perder de vista. Nunca falta comida nela. É isso que assusta.' },
  aldeia_criancas: { n: 'Aldeia Sem Crianças', reg: 'terra_magra', x: 0.5, y: 0.755, tipo: 'marco',
    desc: 'Uma aldeia onde há berços, brinquedos e roupinhas no varal, mas nenhuma criança. Os pais sorriem demais.' },

  /* Cinzal */
  posto_brasa: { n: 'Posto da Brasa', reg: 'cinzal', x: 0.535, y: 0.835, tipo: 'vila', conhecido: 1, serv: ['taverna', 'loja', 'quadro'], loja: 'brasa', estalagem: 'A Telha Quente',
    desc: 'Acampamento de catadores que vasculham as ruínas de Qal-Vitra atrás de ouro derretido. Todo mundo aqui tem queimaduras, e os que têm queimaduras demais são mandados embora antes que levantem.' },
  qal_vitra: { n: 'Qal-Vitra, a Cidade Queimada', reg: 'cinzal', x: 0.605, y: 0.86, tipo: 'ruina', conhecido: 1,
    desc: 'A cidade que ainda queima há trezentos anos. Ruas de vidro derretido, estátuas que são pessoas, e um palácio onde um rei de cinzas ainda dá audiências.',
    mas: { n: 'As Ruas em Brasa', nv: 6, salas: 8, tema: 'cinzas', inim: [[['brasa_viva', 3]], [['inquieto_chamas', 2]], [['gargula', 1], ['brasa_viva', 2]], [['espectro', 2]]], chefe: [['inquieto_chamas', 3], ['gargula', 1]], tesouro: 4 } },

  /* Sahrim */
  mil_espelhos: { n: 'Cidade dos Mil Espelhos', reg: 'sahrim', x: 0.78, y: 0.665, tipo: 'cidade', conhecido: 1, serv: ['taverna', 'templo', 'loja', 'ferreiro', 'quadro'], loja: 'espelhos', estalagem: 'O Reflexo Cansado', capital: 'memoria',
    desc: 'Capital de Sahrim, toda em vidro polido e prata. Os espelhos das ruas não mostram quem passa, mostram lembranças que alguém já pagou como tributo. É proibido chorar em público: o Imperador considera desperdício.' },
  arquivo_areia: { n: 'O Arquivo de Areia', reg: 'sahrim', x: 0.865, y: 0.6, tipo: 'templo', serv: ['loja'], loja: 'arquivo',
    desc: 'Biblioteca gnômica escavada numa duna petrificada. Em frascos de vidro, catalogadas e etiquetadas, estão as memórias de milhões. Os gnomos chamam isso de preservação. Os donos das memórias chamam de roubo.' },
  oasis_vazios: { n: 'Oásis dos Vazios', reg: 'sahrim', x: 0.72, y: 0.765, tipo: 'vila', conhecido: 1, serv: ['taverna', 'quadro'], estalagem: 'O Poço Sem Nome',
    desc: 'Um oásis onde vivem os que pagaram tributo demais. Gente que não lembra dos filhos, do próprio rosto, do motivo de estar ali. Eles são gentis do jeito que um copo vazio é gentil.' },
  dunas_vidro: { n: 'Dunas de Vidro', reg: 'sahrim', x: 0.84, y: 0.805, tipo: 'masmorra',
    desc: 'Dunas polidas até virarem espelhos. Quem anda muito por elas encontra a si mesmo, e nem sempre gosta do encontro.',
    mas: { n: 'O Labirinto de Reflexos', nv: 6, salas: 7, tema: 'vidro', inim: [[['escaravelho', 3]], [['reflexo', 2]], [['sentinela_vidro', 1]], [['escaravelho', 2], ['reflexo', 1]]], chefe: [['sentinela_vidro', 1], ['reflexo', 2]], tesouro: 4 } },
  tumulos_sal: { n: 'Túmulos de Sal', reg: 'sahrim', x: 0.905, y: 0.725, tipo: 'masmorra',
    desc: 'Necrópole dos reis anteriores a Oth-Ammon, embalsamados em sal. Eles foram apagados da história, mas não da tumba.',
    mas: { n: 'A Necrópole de Sal', nv: 7, salas: 8, tema: 'areia', inim: [[['mumia', 1], ['escaravelho', 2]], [['espectro', 2]], [['mumia', 2]], [['aparicao', 1]]], chefe: [['mumia', 2], ['aparicao', 1]], tesouro: 5 } },

  /* Durnhal */
  ferrumgard: { n: 'Ferrumgard', reg: 'durnhal', x: 0.22, y: 0.3, tipo: 'cidade', conhecido: 1, serv: ['taverna', 'templo', 'loja', 'ferreiro', 'quadro'], loja: 'ferro', estalagem: 'A Bigorna Fria', capital: 'ferro',
    desc: 'Capital do Império de Ferro, uma cidade-fortaleza escavada na montanha. Cem forcas enfeitam a avenida principal, cada uma com uma placa: o crime e o nome. A taxa de crimes é a menor do mundo.' },
  minas_durn: { n: 'Minas de Durn', reg: 'durnhal', x: 0.125, y: 0.365, tipo: 'masmorra', conhecido: 1,
    desc: 'As minas onde os condenados trabalham até morrer, e depois continuam trabalhando, porque a Morte não os quer.',
    mas: { n: 'As Galerias dos Condenados', nv: 4, salas: 8, tema: 'mina', inim: [[['inquieto', 4]], [['carnical', 2]], [['gargula', 1]], [['juramentado', 2]], [['ogro', 1], ['inquieto', 2]]], chefe: [['sepulcral', 1], ['inquieto', 3]], tesouro: 3 } },
  monte_juramento: { n: 'Monte Juramento', reg: 'durnhal', x: 0.285, y: 0.19, tipo: 'palacio', conhecido: 1,
    desc: 'Uma montanha talhada em forma de coluna, com uma forja acesa no topo que nunca apagou. Os soldados juram diante dela antes de receber a marca.' },
  forca_alta: { n: 'Vila da Forca Alta', reg: 'durnhal', x: 0.305, y: 0.375, tipo: 'vila', conhecido: 1, serv: ['taverna', 'loja', 'quadro'], loja: 'vila', estalagem: 'O Nó Bem Feito',
    desc: 'Aldeia de fronteira cuja única atração é a forca mais alta do império. Execuções às sextas, com feira e quentão.' },
  palicada: { n: 'Paliçada de Vigia', reg: 'durnhal', x: 0.36, y: 0.445, tipo: 'fortaleza', conhecido: 1, serv: ['quadro'],
    desc: 'Posto militar de Ferro que controla a estrada do sul. Cobram pedágio de sangue: uma gota de cada viajante, para registro.' },

  /* Aelvarin */
  coracao_seiva: { n: 'Coração-de-Seiva', reg: 'aelvarin', x: 0.765, y: 0.26, tipo: 'cidade', conhecido: 1, serv: ['taverna', 'templo', 'loja', 'ferreiro', 'quadro'], loja: 'seiva', estalagem: 'A Folha Eterna', capital: 'vida',
    desc: 'Capital élfica construída dentro de uma árvore do tamanho de uma montanha. A seiva que escorre pelos canais dourados é feita de anos humanos destilados. Os elfos bebem nos banquetes.' },
  clareira_dizimo: { n: 'Clareira do Dízimo', reg: 'aelvarin', x: 0.68, y: 0.36, tipo: 'vila', conhecido: 1, serv: ['taverna', 'quadro'], estalagem: 'O Ano Perdido',
    desc: 'Aldeia humana onde os sacerdotes da Seiva fazem a colheita de anos. Avós de vinte anos, crianças com rugas. Na praça, uma árvore onde se penduram as cascas dos que pagaram tudo.' },
  roca_fiandeira: { n: 'Roca da Fiandeira', reg: 'aelvarin', x: 0.845, y: 0.175, tipo: 'masmorra',
    desc: 'Uma torre de madeira viva onde se ouve, dia e noite, o barulho de uma roda de fiar.' },
  bosque_enforcados: { n: 'Bosque dos Enforcados', reg: 'aelvarin', x: 0.62, y: 0.27, tipo: 'masmorra', conhecido: 1,
    desc: 'Na borda da floresta, os elfos penduram os humanos que fogem do Dízimo. As árvores cresceram em volta dos corpos e agora eles fazem parte delas.',
    mas: { n: 'O Bosque que Respira', nv: 4, salas: 7, tema: 'floresta', inim: [[['aranha_gigante', 2]], [['arvore_desperta', 1]], [['driade', 2]], [['lobo_atroz', 2]]], chefe: [['arvore_desperta', 1], ['driade', 2]], tesouro: 3 } },

  /* Planície Rubra */
  acampamento_rubro: { n: 'Acampamento Rubro', reg: 'planicie_rubra', x: 0.47, y: 0.385, tipo: 'vila', conhecido: 1, serv: ['taverna', 'loja', 'ferreiro', 'quadro'], loja: 'mercenario', estalagem: 'A Tenda do Corte',
    desc: 'Cidade de lona e lama onde mercenários de todos os lados se recuperam entre as batalhas. Aqui se vende de tudo: espadas, curativos, mulas, informação e meninos de doze anos para carregar lanças.' },
  campo_espadas: { n: 'Campo das Mil Espadas', reg: 'planicie_rubra', x: 0.535, y: 0.33, tipo: 'ruina', conhecido: 1,
    desc: 'O centro da guerra eterna. Espadas fincadas no chão até onde a vista alcança, uma para cada soldado que caiu. Algumas ainda têm a mão agarrada no punho.',
    mas: { n: 'A Linha de Frente Eterna', nv: 5, salas: 8, tema: 'campo', inim: [[['esqueleto', 4]], [['sepulcral', 1], ['esqueleto', 2]], [['carnical', 3]], [['sepulcral', 2]]], chefe: [['sepulcral', 2], ['esqueleto', 3]], tesouro: 3 } },
  ponte_partida: { n: 'Ponte Partida', reg: 'planicie_rubra', x: 0.43, y: 0.455, tipo: 'marco', conhecido: 1,
    desc: 'Uma ponte de pedra partida ao meio sobre um rio de água vermelha. Na metade que restou, alguém montou uma mesa e cobra para contar o que viu do outro lado.' },

  /* Ermo Branco */
  ultimo_fogo: { n: 'Último Fogo', reg: 'ermo_branco', x: 0.385, y: 0.135, tipo: 'vila', conhecido: 1, serv: ['taverna', 'loja', 'quadro'], loja: 'vila', estalagem: 'A Brasa que Resta',
    desc: 'A aldeia mais ao norte do mundo, construída em volta de uma fogueira que não pode apagar. Cada família vigia o fogo um dia por mês. A família que deixou apagar da última vez foi dada ao frio.' },
  lago_hrimvald: { n: 'Lago Congelado', reg: 'ermo_branco', x: 0.5, y: 0.07, tipo: 'masmorra',
    desc: 'Um lago congelado onde, sob o gelo, há rostos olhando para cima. Milhares de rostos.' },
  torre_norte: { n: 'Torre de Vigia do Norte', reg: 'ermo_branco', x: 0.235, y: 0.1, tipo: 'ruina', conhecido: 1,
    desc: 'Torre de Ferro abandonada. A guarnição foi encontrada em posição de sentido, congelada, com os olhos arrancados pelos corvos.',
    mas: { n: 'A Guarnição Congelada', nv: 5, salas: 6, tema: 'gelo', inim: [[['sepulcral', 1], ['esqueleto', 2]], [['lobo_atroz', 2]], [['espectro', 2]], [['lobo_inverno', 1]]], chefe: [['troll', 1]], tesouro: 4 } },

  /* Marés Cinzentas */
  ilha_farol: { n: 'Ilha do Farol', reg: 'mares_cinzentas', x: 0.09, y: 0.565, tipo: 'porto', serv: ['taverna', 'loja', 'quadro', 'porto'], loja: 'farol', estalagem: 'O Farol Cego',
    desc: 'Ilha de pescadores ao redor de um farol que nunca acende, por ordem da Imperatriz. Na praia, pedras furadas esperam a próxima lua nova.' },
  ilha_sinos: { n: 'Ilha dos Sinos Mudos', reg: 'mares_cinzentas', x: 0.045, y: 0.44, tipo: 'vila', serv: ['taverna', 'quadro'], estalagem: 'A Concha Rachada',
    desc: 'Uma ilha de pescadores onde todos os sinos tiveram o badalo arrancado, por medo da Ordem do Último Sino.' },
  recife_afogados: { n: 'Recife dos Afogados', reg: 'mares_cinzentas', x: 0.06, y: 0.755, tipo: 'masmorra',
    desc: 'Um recife de coral que cresceu sobre os navios afundados e sobre as crianças do Tributo. O coral tem forma de dedos.',
    mas: { n: 'O Coral de Dedos', nv: 7, salas: 7, tema: 'mar', inim: [[['sahuagin', 3]], [['afogado', 2]], [['harpia', 2]], [['afogado', 1], ['sahuagin', 2]]], chefe: [['afogado_real', 1], ['afogado', 1]], tesouro: 5 } },
  palacio_afogado: { n: 'Palácio Afogado', reg: 'mares_cinzentas', x: 0.145, y: 0.885, tipo: 'palacio', conhecido: 1, capital: 'veu',
    desc: 'Um palácio de coral negro meio submerso, onde a maré entra pelos salões. Morwenna governa dali, sentada num trono que fica sempre com água até o pescoço.' },
  gruta_ondessa: { n: 'Gruta da que Não Devolve', reg: 'mares_cinzentas', x: 0.27, y: 0.935, tipo: 'masmorra',
    desc: 'Uma gruta marinha onde vão parar todas as coisas perdidas no mar: anéis, barcos, cartas, filhos.' },

  /* Ligações */
  encruzilhada: { n: 'Encruzilhada da Forca', reg: 'brumafunda', x: 0.395, y: 0.53, tipo: 'marco', conhecido: 1,
    desc: 'Quatro estradas se cruzam debaixo de uma forca de quatro braços, um para cada império. Nunca está vazia.' },
  estalagem_meio: { n: 'Estalagem do Meio-Caminho', reg: 'terra_magra', x: 0.615, y: 0.5, tipo: 'vila', conhecido: 1, serv: ['taverna', 'quadro'], estalagem: 'Meio-Caminho',
    desc: 'Uma estalagem que pertence a ninguém e atende a todos. Lei antiga: dentro dela ninguém mata ninguém. Do lado de fora da porta, sim.' },

  /* O Limiar */
  cratera: { n: 'Cratera do Primeiro Corte', reg: 'limiar', x: 0.5, y: 0.525, tipo: 'marco',
    desc: 'Uma ferida na terra, perfeitamente redonda, onde nada cresce. As bordas ainda sangram uma seiva escura nas noites de lua cheia.' },
  torre_sino: { n: 'Torre do Último Sino', reg: 'limiar', x: 0.51, y: 0.49, tipo: 'masmorra',
    desc: 'Uma torre de ossos que sobe até as nuvens. No alto, o Último Sino, feito do bronze dos sinos de todas as cidades destruídas.' }
};

/* Estradas: [a, b, dias, {mar: navio, oculta: só aparece com a flag}] */
const ESTRADAS = [
  ['vau_lapides', 'cemiterio_velho', 0.5], ['vau_lapides', 'moinho_corvos', 0.5], ['vau_lapides', 'abadia_ilvane', 1],
  ['vau_lapides', 'charco_juncos', 1], ['charco_juncos', 'brejo_cinzento', 1], ['charco_juncos', 'porto_ossos', 1],
  ['vau_lapides', 'porto_ossos', 1.5], ['abadia_ilvane', 'lazareto', 1], ['lazareto', 'fossas', 0.5],
  ['lazareto', 'casa_sepulcra', 1], ['lazareto', 'graoseco', 1.5], ['moinho_corvos', 'encruzilhada', 1.5],
  ['encruzilhada', 'lazareto', 1], ['encruzilhada', 'ponte_partida', 1], ['encruzilhada', 'palicada', 1],
  ['palicada', 'forca_alta', 1], ['forca_alta', 'ferrumgard', 1], ['ferrumgard', 'minas_durn', 1],
  ['ferrumgard', 'monte_juramento', 1.5], ['monte_juramento', 'torre_norte', 1.5], ['torre_norte', 'ultimo_fogo', 1.5],
  ['ultimo_fogo', 'lago_hrimvald', 2], ['ultimo_fogo', 'acampamento_rubro', 2.5], ['ponte_partida', 'acampamento_rubro', 1],
  ['forca_alta', 'acampamento_rubro', 1.5], ['acampamento_rubro', 'campo_espadas', 1], ['acampamento_rubro', 'estalagem_meio', 1.5],
  ['campo_espadas', 'bosque_enforcados', 1.5], ['bosque_enforcados', 'clareira_dizimo', 1], ['clareira_dizimo', 'coracao_seiva', 1],
  ['coracao_seiva', 'roca_fiandeira', 1.5], ['clareira_dizimo', 'estalagem_meio', 1.5], ['estalagem_meio', 'graoseco', 1.5],
  ['estalagem_meio', 'mil_espelhos', 2], ['graoseco', 'celeiro_rei', 1], ['graoseco', 'mesa_vorragh', 1],
  ['graoseco', 'aldeia_criancas', 1], ['graoseco', 'posto_brasa', 1.5], ['posto_brasa', 'qal_vitra', 1],
  ['posto_brasa', 'oasis_vazios', 2], ['oasis_vazios', 'mil_espelhos', 1.5], ['mil_espelhos', 'arquivo_areia', 1],
  ['mil_espelhos', 'dunas_vidro', 1.5], ['dunas_vidro', 'tumulos_sal', 1], ['arquivo_areia', 'tumulos_sal', 1.5],
  ['celeiro_rei', 'estalagem_meio', 1.5], ['aldeia_criancas', 'fossas', 1.5],
  ['porto_ossos', 'ilha_farol', 1, { mar: 1 }], ['ilha_farol', 'ilha_sinos', 1, { mar: 1 }], ['ilha_farol', 'recife_afogados', 1, { mar: 1 }],
  ['ilha_farol', 'palacio_afogado', 2, { mar: 1 }], ['porto_ossos', 'palacio_afogado', 2, { mar: 1 }], ['palacio_afogado', 'gruta_ondessa', 1, { mar: 1 }],
  ['posto_brasa', 'gruta_ondessa', 2, { mar: 1 }],
  ['ponte_partida', 'cratera', 1, { oculta: 'limiar_aberto' }], ['estalagem_meio', 'cratera', 1, { oculta: 'limiar_aberto' }],
  ['cratera', 'torre_sino', 0.5, { oculta: 'limiar_aberto' }]
];

/* Lojas: estoque por tipo de comércio. Preços em peças de ouro (po) do SRD. */
const LOJAS = {
  vila: { n: 'Armazém', itens: ['pocao', 'antidoto', 'agua_benta', 'adaga', 'bordao', 'maca', 'lanca', 'azagaia', 'machadinha', 'funda', 'dardo', 'besta_leve', 'arco_curto', 'couro', 'gibao_peles', 'escudo'] },
  porto: { n: 'Armazém do Cais', itens: ['pocao', 'antidoto', 'fogo_alquimico', 'adaga', 'lanca', 'tridente', 'cimitarra', 'rapieira', 'espada_curta', 'besta_leve', 'besta_mao', 'couro', 'couro_batido', 'escudo'] },
  mercenario: { n: 'Arsenal dos Mercenários', itens: ['pocao', 'pocao_maior', 'antidoto', 'fogo_alquimico', 'espada_curta', 'espada_longa', 'espada_grande', 'machado_batalha', 'machado_grande', 'martelo_guerra', 'mangual', 'alabarda', 'machadinha', 'arco_longo', 'besta_leve', 'couro_batido', 'camisao_malha', 'cota_escamas', 'cota_malha', 'escudo'] },
  ferro: { n: 'Forja Imperial', itens: ['pocao', 'pocao_maior', 'agua_benta', 'diamante', 'espada_longa', 'espada_grande', 'machado_batalha', 'machado_grande', 'martelo_guerra', 'alabarda', 'mangual', 'rapieira', 'besta_leve', 'cota_malha', 'cota_talas', 'placas', 'meia_armadura', 'camisao_malha', 'escudo', 'escudo_ferro', 'espada_juramento'] },
  seiva: { n: 'Botica da Seiva', itens: ['pocao', 'pocao_maior', 'pocao_superior', 'antidoto', 'agua_benta', 'cimitarra', 'espada_curta', 'espada_longa', 'arco_curto', 'arco_longo', 'couro_batido', 'gibao_peles', 'camisao_malha', 'arco_seiva', 'manto_elfico', 'cajado_raizes'] },
  espelhos: { n: 'Bazar de Vidro', itens: ['pocao', 'pocao_maior', 'pocao_superior', 'antidoto', 'diamante', 'cimitarra', 'rapieira', 'besta_mao', 'couro_batido', 'meia_armadura', 'espelho_bolso', 'amuleto_ecos', 'anel_protecao'] },
  arquivo: { n: 'Balcão do Arquivo', itens: ['pocao_maior', 'diamante', 'espelho_bolso', 'amuleto_ecos'] },
  brasa: { n: 'Barraca dos Catadores', itens: ['pocao', 'pocao_maior', 'fogo_alquimico', 'antidoto', 'cimitarra', 'machadinha', 'couro', 'couro_batido', 'cimitarra_brasa'] },
  farol: { n: 'Mercado do Farol', itens: ['pocao', 'pocao_maior', 'antidoto', 'agua_benta', 'tridente', 'rapieira', 'arco_curto', 'couro_batido', 'lanterna_almas'] }
};

/* Sementes do mapa para pintar o terreno: cada região tem pontos de influência. */
const TERRENO = {
  sementes: {
    ermo_branco: [[0.42, 0.08], [0.25, 0.1], [0.6, 0.06], [0.34, 0.15]],
    durnhal: [[0.2, 0.31], [0.3, 0.26], [0.14, 0.4], [0.27, 0.38]],
    aelvarin: [[0.72, 0.24], [0.82, 0.33], [0.65, 0.17], [0.86, 0.2], [0.68, 0.34]],
    planicie_rubra: [[0.48, 0.33], [0.55, 0.4], [0.43, 0.42], [0.53, 0.26]],
    limiar: [[0.5, 0.51]],
    brumafunda: [[0.27, 0.63], [0.2, 0.72], [0.33, 0.74], [0.38, 0.54], [0.25, 0.79]],
    vale_putrido: [[0.41, 0.67], [0.44, 0.6], [0.4, 0.72]],
    terra_magra: [[0.53, 0.68], [0.58, 0.61], [0.62, 0.52], [0.5, 0.76]],
    cinzal: [[0.59, 0.84], [0.53, 0.86], [0.64, 0.9]],
    sahrim: [[0.78, 0.63], [0.86, 0.74], [0.72, 0.72], [0.9, 0.58], [0.75, 0.52]]
  },
  ilhas: [[0.09, 0.565, 0.035], [0.045, 0.44, 0.03], [0.06, 0.755, 0.03], [0.145, 0.885, 0.04], [0.27, 0.935, 0.025], [0.03, 0.6, 0.015], [0.19, 0.97, 0.02]],
  /* continente: elipse deformada; o mar ocupa o oeste e o sudoeste */
  continente: { cx: 0.56, cy: 0.5, rx: 0.47, ry: 0.5 }
};
