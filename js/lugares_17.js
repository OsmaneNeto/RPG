/* Crônicas de Vaelmor — lugares do mundo aberto, parte 17: segunda leva de Durnhal e da Planície Rubra.
   Durnhal: Escola de Brasa, Bolsa das Delações, Vila Carrasca, Vau do Ferrugem, Vila Corrente (missão O Elo do Meio), Fojo dos Lobos.
   Planície Rubra: Mesa dos Alistados, Bosque Partido, Vila das Mães de Lança (missão A Dispensa de Afonso), Tumba do Primeiro Soldado,
   Ninho dos Órfãos, Pântano de Sangue, Banca das Orelhas.
   Prefixo l_. Sem comarcas ainda para as duas regiões: nomes e costumes de CULTURAS.durnhal e CULTURAS.planicie_rubra. */
'use strict';
C.arquivo('lugares');

/* ======================================================================
   ESCOLA DE BRASA (Durnhal)
   ====================================================================== */
C.pnj('l_escola_brasa_clotilde', { n: 'Mestra Clotilde Tenaz', desc: 'Professora do Código na Escola de Brasa. Toga cinzenta, voz de sino e um livro onde anota o que cada criança recita.' });
C.pnj('l_escola_brasa_imke', { n: 'Imke Malho', desc: 'Menina de dez anos, de tranças apertadas e unhas roídas, que ensaiou a semana inteira a delação do próprio tio.' });
C.pnj('l_escola_brasa_dietmar', { n: 'Dietmar Malho', desc: 'Tio de Imke. Voltou da Planície Rubra sem a fita da companhia e dorme no porão da irmã, atrás das batatas.' });

C.chegada('m2_escola_brasa', { cena: 'l_escola_brasa', uma: 1 });
C.cena('l_escola_brasa', {
  t: 'O Concurso de Recitação',
  nos: {
    ini: {
      txt: [
        'A Escola de Brasa é um pátio de pedra cercado de bancos, com uma forja pequena e apagada no canto e uma lousa onde alguém escreveu, em letras do tamanho de uma mão: SERVIR À LEI. DELATAR QUEM A QUEBRA. PAGAR O QUE SE DEVE. Quarenta crianças de camisa aberta repetem as três frases em coro, e as marcas ainda rosadas no peito das menores brilham de suor.',
        'Hoje é dia de concurso. Uma a uma, as crianças sobem num caixote e recitam um artigo do Código, um trecho do Livro ou uma delação. A delação vale mais pontos, porque é serviço. O prêmio está numa mesa, debaixo de um pano: um cartão de ração dobrada para a família inteira, por um inverno.',
        'A Mestra Clotilde Tenaz anota tudo num livro de capa de ferro. — Uma delação de criança vale mais que a de um adulto — explica a {voces}, sem que ninguém tenha perguntado. — Criança não tem interesse. — Perto do portão, uma menina de uns dez anos ensaia de olhos fechados, mexendo os lábios, com um papel dobrado na mão. Ela olha para {voces} uma vez e não olha mais.'
      ],
      fx: [{ flag: 'l_c_escola_brasa' }],
      op: [
        { t: 'Chegar perto da menina do papel dobrado', ir: 'menina' },
        { t: 'Sentar no banco dos visitantes e assistir ao concurso', ir: 'recita' },
        { t: 'Ir embora antes que alguém recite o seu nome', fim: true }
      ]
    },
    menina: {
      txt: [
        'Imke Malho tem dez anos, tranças apertadas e as unhas roídas até a carne. Ela não esconde o papel. Em Durnhal não se esconde nada.',
        '— É sobre o meu tio Dietmar — diz, baixinho e muito exata. — Ele voltou da Planície no outono, sem a fita da companhia. Desertou. Dorme no porão da nossa casa, atrás das batatas, e a mãe sabe. Se eu disser, ele sobe na sexta. A mãe sobe junto, por acobertar. Eu e o Hamo ficamos com a ração dobrada e vamos para a Casa dos Pupilos.',
        'Ela pensa um pouco, como quem confere uma conta. — O Hamo tem seis anos e ainda não tem marca. Ele não sabe que o tio está lá. — E depois, mais baixo ainda: — Vocês não têm marca. Se o tio não estiver no porão quando os guardas forem, a delação continua verdadeira, e a mãe pode jurar que lá não tem ninguém.'
      ],
      op: [
        { t: '[Persuasão] Convencer Imke a recitar um artigo do Código no lugar da delação', teste: { per: 'persuasao', cd: 14 }, ok: 'codigo', falha: 'recita' },
        { t: 'Correr à casa dos Malho e tirar Dietmar do porão antes do fim do concurso', ir: 'casa' },
        { t: 'Pedir à Mestra que a delação espere, porque todo acusado tem direito a uma Voz', teste: { per: 'persuasao', cd: 15 }, ok: 'casa', falha: 'recita', okFx: [{ flag: 'l_escola_brasa_voz' }] },
        { t: 'Dizer a Imke que a escolha é dela', ir: 'recita' }
      ]
    },
    codigo: {
      txt: [
        'Imke sobe no caixote, desdobra o papel, olha para ele e o guarda no bolso. Recita de cor o artigo 4.117 do Código de Brasa: nenhum menor de doze verões sobe à forca sem sentença lavrada por juiz e lida em voz alta. Não erra uma vírgula.',
        'A Mestra anota: recitou bem, não serviu. O cartão de ração vai para um menino que delatou o vizinho por pão sem selo. Imke desce, passa por {voces} e diz, sem parar: — O tio ainda está no porão. Agora ele tem de ir embora sozinho.'
      ],
      fx: [{ xp: 60 }, { flag: 'l_escola_brasa_codigo' }],
      op: [
        { t: 'Ir à casa dos Malho e ajudar Dietmar a sair', ir: 'casa' },
        { t: 'Pôr uma moeda na mão de Imke para o inverno', fx: [{ ouro: -2 }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Ir embora: o resto é com a família', fim: true }
      ]
    },
    casa: {
      txt: [
        'A casa dos Malho fica a três ruas da escola, com a porta sem tranca, como todas. A mãe, Almut, está na cozinha e fica branca ao ver estranhos. No porão, atrás dos sacos de batata, um homem magro de barba suja está sentado no escuro com uma faca de cozinha no colo. Na Planície ele aprendeu a ouvir passos.',
        '— Foi a Imke, não foi? — diz Dietmar. Não parece zangado. Parece cansado. — Ela é boa de conta. Puxou ao avô.'
      ],
      op: [
        { t: 'Levá-lo pelas vielas até a estrada do sul, como se fosse um de vocês', teste: { per: 'furtividade', cd: 13, quem: 'grupo' }, ok: 'fuga', falha: 'pegos' },
        { t: 'Convencê-lo a se entregar sozinho: confissão espontânea vale meia pena', ir: 'entrega' },
        { t: 'Voltar à escola e deixar a família decidir', ir: 'recita' }
      ]
    },
    pegos: {
      txt: 'Na esquina da forja, um menino de uns oito anos aponta para o grupo e grita, com voz de quem aprendeu bem: — Peito-coberto! — Em um minuto há dois juramentados de besta na viela, e as janelas se enchem de rostos que não piscam. Dietmar aperta a faca.',
      op: [
        { t: 'Abrir caminho até a estrada', fx: [{ rep: 'ferro', v: -1 }], luta: { inim: [['juramentado', 2]], ok: 'fuga', titulo: 'A viela da forja' } },
        { t: 'Entregar Dietmar aos guardas antes que alguém morra', fx: [{ trevas: 1, em: 'lider' }], ir: 'entrega' }
      ]
    },
    fuga: {
      txt: [
        'Longe das últimas casas, na estrada do sul, Dietmar aperta a mão de {lider}, diz "consta" por hábito e some no mato, na direção do Vau do Ferrugem. Vocês voltam devagar.',
        'Quando os guardas descem ao porão dos Malho, só acham as batatas. Almut põe a mão sobre o peito, diante do escrivão: — Juro pela marca que não há ninguém no meu porão. — A marca fica fria. É verdade: não há. O escrivão anota "delatado fugiu" e vai embora. Imke ganha o cartão de ração dobrada, e ninguém sobe na sexta.'
      ],
      fx: [{ xp: 120 }, { rep: 'povo', v: 1 }, { flag: 'l_escola_brasa_dietmar_fugiu' }],
      op: [
        { t: 'Ir embora antes que alguém faça a pergunta certa', fim: true },
        { t: 'Passar na escola e ver Imke receber o prêmio', fim: true }
      ]
    },
    entrega: {
      txt: [
        'Dietmar sobe a rua sozinho, de peito aberto, e para diante da mesa da Mestra no meio do concurso. Diz nome, número de registro, companhia e o dia em que correu. Confissão espontânea vale meia pena: em vez da sexta, seis anos nas Minas de Durn. A irmã não é acusada de nada, porque ninguém precisou delatar.',
        'Imke recita o artigo 4.117 com a voz firme e não ganha prêmio. Quando os guardas levam o tio, ela fica de pé no caixote até o fim, de olhos secos, porque chorar em público é anotado.'
      ],
      fx: [{ xp: 80 }, { rep: 'ferro', v: 1 }, { flag: 'l_escola_brasa_dietmar_minas' }],
      op: [
        { t: 'Esperar Imke descer do caixote', fim: true },
        { t: 'Sair da escola sem olhar para trás', fim: true }
      ]
    },
    recita: {
      txt: [
        'Imke sobe no caixote, desdobra o papel e não lê: sabe de cor. Recita o nome do tio, o dia em que ele voltou, o lugar atrás das batatas. A voz não treme. A Mestra anota, assente, e dois guardas saem pelo portão sem pressa.',
        'Ao fim do concurso, Imke recebe o cartão de ração dobrada e uma medalha de cobre. Ninguém vem buscá-la na saída. A Mestra a manda esperar no banco, com o cartão no colo, até alguém da Casa dos Pupilos chegar.'
      ],
      fx: [{ flag: 'l_escola_brasa_delatou' }],
      op: [
        { t: 'Sentar ao lado de Imke até alguém chegar', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Ir embora sem olhar para o banco', fim: true },
        { t: 'Dizer à Mestra o que vocês pensam da escola dela', fx: [{ rep: 'ferro', v: -1 }], fim: true }
      ]
    }
  }
});
C.rumor({ reg: 'durnhal', txt: 'Na Escola de Brasa, entre Ferrumgard e Forca Alta, as crianças aprendem o Código antes das letras. Uma vez por ano há concurso de recitação, e a delação vale mais pontos que o artigo, porque é serviço.', descobre: 'm2_escola_brasa' });

/* ======================================================================
   BOLSA DAS DELAÇÕES (Durnhal)
   ====================================================================== */
C.pnj('l_bolsa_delacoes_kaspar', { n: 'Corretor Kaspar Lingote', desc: 'Corretor da Bolsa das Delações. Gordo, gentil e exato; cobra dez por cento e dá recibo de tudo, inclusive de você.' });
C.pnj('l_bolsa_delacoes_irmgard', { n: 'Irmgard Ruhl', desc: 'Compradora da Casa da Inquisição na Bolsa das Delações. Luvas pretas, toga cinzenta e o hábito de comprar sem olhar o lote.' });

C.chegada('m2_bolsa_delacoes', { cena: 'l_bolsa_delacoes', uma: 1 });
C.cena('l_bolsa_delacoes', {
  t: 'O Lote Quarenta e Dois',
  nos: {
    ini: {
      txt: [
        'A Bolsa das Delações é um galpão comprido de pedra com mesas numeradas e lousas penduradas nas vigas, onde homens e mulheres de marca à vista falam baixo e anotam tudo. Nas lousas, a giz: PADEIRA, RUA DO SELO, PÃO SEM SELO, DUAS TESTEMUNHAS, LANCE MÍNIMO UM PORCO. VIÚVA, QUINTA DO MEIO, CHOROU NA PRAÇA, TRÊS PREGOS.',
        'Um pregoeiro bate numa bigorna de mão. — Lote quarenta e dois! Estrangeiros vistos na estrada de Forca Alta perguntando demais sobre delação. Testemunha: o próprio corretor. — Ele aponta, educado, para {voces}. — Os estrangeiros estão presentes. Lance mínimo: vinte peças.',
        'O corretor, um homem gordo chamado Kaspar Lingote, sorri com o livro aberto. — Nada pessoal. Em Durnhal, quem vê e não anota divide a corda. Mas o dono de uma delação faz com ela o que quiser, inclusive queimar. Querem dar um lance?'
      ],
      fx: [{ flag: 'l_c_bolsa_delacoes' }],
      op: [
        { t: 'Dar o lance mínimo e comprar a própria delação (20 po)', se: { ouro: 20 }, mostrar: 'Falta dinheiro para o lance.', fx: [{ ouro: -20 }], ir: 'queimada' },
        { t: 'Esperar para ver quem mais dá lance', ir: 'leilao' },
        { t: '[Investigação] Pedir para ver o livro do corretor, como é direito de quem é delatado', teste: { per: 'investigacao', cd: 14 }, ok: 'virada', falha: 'leilao' },
        { t: 'Sair do galpão sem dar lance', ir: 'saida' }
      ]
    },
    leilao: {
      txt: 'Uma mulher de toga cinzenta e luvas pretas levanta a mão no fundo do galpão. — Vinte e cinco, pela Casa da Inquisição. — O galpão fica um pouco mais quieto. Kaspar anota o lance com cuidado. — Os estrangeiros podem cobrir. A Casa gosta de saber quem pergunta.',
      op: [
        { t: 'Cobrir o lance da Inquisição (30 po)', se: { ouro: 30 }, mostrar: 'Falta dinheiro para cobrir.', fx: [{ ouro: -30 }], ir: 'queimada' },
        { t: '[Intimidação] Ir até ela e perguntar, baixinho, se a Casa sabe quem compra as delações dela', teste: { per: 'intimidacao', cd: 15 }, ok: 'recua', falha: 'saida', falhaFx: [{ flag: 'l_bolsa_delacoes_inquisicao' }] },
        { t: 'Deixar a Inquisição levar o lote', fx: [{ flag: 'l_bolsa_delacoes_inquisicao' }], ir: 'saida' }
      ]
    },
    queimada: {
      txt: [
        'Kaspar escreve "vendido" na lousa, destaca a página do livro com o cuidado de quem destaca dinheiro e a entrega a {lider}, com recibo. — Pode queimar no braseiro da porta, é o costume. Ou guardar. Uma delação guardada vale mais do que uma queimada: um dia vocês podem precisar provar que ela existiu.',
        'Ele ri sozinho da própria piada. Na lousa, o pregoeiro já escreveu o lote seguinte.'
      ],
      fx: [{ xp: 50 }],
      op: [
        { t: 'Queimar a página no braseiro da porta', fim: true },
        { t: 'Guardar a página dobrada no bolso', fx: [{ flag: 'l_bolsa_delacoes_pagina' }], fim: true },
        { t: 'Perguntar quanto custa o lote da viúva que chorou na praça, e queimar também (3 po)', se: { ouro: 3 }, fx: [{ ouro: -3 }, { rep: 'povo', v: 1 }], fim: true }
      ]
    },
    virada: {
      txt: [
        'O livro de Kaspar é limpo, numerado e mentiroso. A padeira da Rua do Selo aparece vendida três vezes, a três compradores, com três recibos. Isso tem nome em Durnhal: delação dobrada, e se paga com a mesma corda.',
        'Kaspar empalidece quando {ator} encosta o dedo na linha. — Lote quarenta e dois retirado — diz em voz alta, sem tirar os olhos do dedo. — Erro de registro.'
      ],
      fx: [{ xp: 80 }],
      op: [
        { t: 'Aceitar o recuo e sair', fim: true },
        { t: 'Delatar Kaspar ali mesmo, em voz alta, para o galpão inteiro', fx: [{ trevas: 1, em: 'ator' }, { rep: 'ferro', v: 1 }, { ouro: 15 }, { flag: 'l_bolsa_delacoes_kaspar_preso' }], fim: true },
        { t: 'Exigir que ele queime as três vendas da padeira na sua frente', fx: [{ rep: 'povo', v: 1 }], fim: true }
      ]
    },
    recua: {
      txt: 'Irmgard Ruhl olha para {ator} por um tempo longo. Depois tira as luvas, devagar, e retira o lance. — A Casa não tem pressa — diz. — A Lei não corre atrás de ninguém. Ela espera. — O lote quarenta e dois fica sem comprador, e Kaspar, sem saber o que fazer, risca a linha.',
      fx: [{ xp: 60 }, { flag: 'l_bolsa_delacoes_irmgard' }],
      op: [
        { t: 'Sair antes que ela mude de ideia', fim: true },
        { t: 'Agradecer a Kaspar pela gentileza do registro', fim: true }
      ]
    },
    saida: {
      txt: 'Na rua, o pregoeiro já está lendo o lote seguinte. Duas sombras de toga cinzenta saem da Bolsa atrás de {voces} e seguem à distância de uma rua, sem esconder que seguem.',
      op: [
        { t: 'Despistá-los pelos becos', teste: { per: 'furtividade', cd: 14, quem: 'grupo' }, ok: 'livres', falha: 'cerco' },
        { t: 'Esperá-los na esquina, de arma na mão', fx: [{ rep: 'ferro', v: -1 }], luta: { inim: [['juramentado', 2]], ok: 'livres', titulo: 'A esquina da Bolsa' } },
        { t: 'Deixar que sigam: não há nada a esconder', fx: [{ flag: 'l_bolsa_delacoes_seguidos' }], fim: true }
      ]
    },
    cerco: {
      txt: 'Os dois de toga alcançam {voces} sem correr, como quem sabe que não precisa. Pedem nomes, origem e destino, com toda a educação, e anotam numa tabuinha de cera. Um deles pergunta se estrangeiro jura. O outro responde por ele: — Jura, mas não queima.',
      op: [
        { t: 'Dar os nomes verdadeiros', fx: [{ flag: 'l_bolsa_delacoes_registrados' }], fim: true },
        { t: 'Dar nomes inventados: estrangeiro não tem marca para acender', fx: [{ flag: 'l_bolsa_delacoes_nomes_falsos' }], fim: true }
      ]
    },
    livres: {
      txt: 'Duas ruas depois não há mais ninguém atrás de {voces}. Numa parede, alguém riscou a carvão: QUEM COMPRA MENTIRA JURA MENTIRA. Embaixo, outra mão escreveu: CONSTA.',
      op: [
        { t: 'Seguir viagem', fim: true },
        { t: 'Apagar a frase com a manga, por via das dúvidas', fim: true }
      ]
    }
  }
});
C.rumor({ reg: 'durnhal', txt: 'Perto de Forca Alta há um galpão onde delação se compra e se vende como trigo, com recibo e dez por cento para o corretor. Dizem que estrangeiro que pergunta demais vira lote no dia seguinte.', descobre: 'm2_bolsa_delacoes' });

/* ======================================================================
   VILA CARRASCA (Durnhal)
   ====================================================================== */
C.pnj('l_vila_carrasca_hartwin', { n: 'Mestre Hartwin Forjaz', desc: 'Carrasco do Império por quarenta anos, hoje cego. Diz que nunca mentiu para ninguém porque nunca precisou.' });
C.pnj('l_vila_carrasca_roswitha', { n: 'Roswitha Forjaz', desc: 'Neta de Hartwin, vinte anos. Faz e desfaz o mesmo nó desde os sete. Na sexta sobe na Forca Alta pela primeira vez.' });

C.chegada('m2_vila_carrasca', { cena: 'l_vila_carrasca', uma: 1 });
C.cena('l_vila_carrasca', {
  t: 'O Pão da Mão Limpa',
  nos: {
    ini: {
      txt: [
        'A estrada para a Vila Carrasca é a única de Durnhal sem gaiolas nos postes. As casas são limpas, as hortas bem cuidadas, e todos os moradores, do velho ao menino, têm o mesmo queixo quadrado e as mesmas mãos grandes.',
        'Na entrada, uma mulher de avental estende a {voces} um pão redondo num pano branco, sem dizer nada. Atrás dela, um menino segura uma jarra de água. Na pedra do marco, alguém riscou fundo: QUEM COME O PÃO DA MÃO LIMPA NÃO COME MAIS COM NINGUÉM. Em Durnhal é verdade.',
        'A mulher espera. Doze gerações de gente que ninguém toca aprenderam a esperar.'
      ],
      fx: [{ flag: 'l_c_vila_carrasca' }],
      op: [
        { t: 'Pegar o pão e comer ali mesmo, diante dela', fx: [{ flag: 'l_vila_carrasca_pao' }], ir: 'pao' },
        { t: 'Agradecer e recusar com educação', ir: 'recusa' },
        { t: '[Coveiro de Brumafunda] Comer o pão: coveiro também sabe o que é ser evitado', se: { antecedente: 'coveiro' }, fx: [{ flag: 'l_vila_carrasca_pao' }, { rep: 'povo', v: 1 }], ir: 'pao' }
      ]
    },
    pao: {
      txt: [
        'A mulher sorri pela primeira vez. — Agora vocês são da casa, para o resto de Durnhal. Ninguém lá fora vai dizer nada. Só não vão mais encher o copo de vocês.',
        'Ela os leva à casa grande, onde um velho cego descasca maçãs com uma faquinha, sem errar a casca: Mestre Hartwin Forjaz, carrasco do Império por quarenta anos. Ao lado dele, uma moça de uns vinte anos faz e desfaz o mesmo nó numa corda de cânhamo, sem olhar para as mãos.',
        '— Sexta ela sobe na Forca Alta pela primeira vez — diz o velho. — Primeira corda de carrasco é a que mais pesa. Ela pediu para conhecer estrangeiros antes. Quer ver gente que não sabe quem nós somos.'
      ],
      op: [
        { t: 'Perguntar a Roswitha se ela quer subir', ir: 'roswitha' },
        { t: 'Perguntar ao velho quem vai ser enforcado na sexta', ir: 'condenado' }
      ]
    },
    recusa: {
      txt: 'A mulher assente, sem ofensa. — É o mais sensato. — Ela dobra o pano sobre o pão e volta para dentro. Ninguém na vila fala com {voces} depois disso, a não ser para indicar a estrada. Mas na saída, quando as últimas casas ficam para trás, uma moça alcança o grupo correndo, com uma corda enrolada no ombro.',
      op: [
        { t: 'Esperar a moça', ir: 'roswitha' },
        { t: 'Seguir viagem sem parar', fim: true }
      ]
    },
    condenado: {
      txt: [
        'O velho diz o nome sem pensar: Berthold Fole, padeiro de Forca Alta. Pão sem selo, três vezes. Ele vendia sem selo porque o selo custa um elo por pão e os pobres da rua dele não tinham o elo.',
        '— Carrasco não pergunta o crime — diz Hartwin, e continua descascando a maçã. — Mas eu sempre soube. Quarenta anos sabendo. Por isso a minha mão era boa: quem sabe o que o homem fez não tem raiva dele.'
      ],
      op: [
        { t: 'Ouvir o que a neta tem a dizer', ir: 'roswitha' },
        { t: 'Ir embora com o nome do padeiro na cabeça', fx: [{ flag: 'l_vila_carrasca_padeiro' }], fim: true }
      ]
    },
    roswitha: {
      txt: [
        '— Eu sei dar o nó — diz Roswitha. — Sei o peso, a altura, a queda. O avô me ensinou com sacos de areia desde os sete. Na sexta é um homem de verdade. Se eu errar a altura, ele morre devagar, e a vila inteira vai saber que a Forjaz nova tem mão torta. Se eu acertar, ele morre depressa, e eu vou ser carrasca até morrer.',
        'Ela olha para a estrada como quem olha para um rio que não sabe nadar. — Ou eu vou embora hoje com vocês, e o avô sobe no meu lugar, cego, e erra.'
      ],
      op: [
        { t: '[Medicina] Ajudá-la a treinar a queda com sacos de areia até o anoitecer', teste: { per: 'medicina', cd: 13 }, ok: 'treino_ok', falha: 'treino_mal' },
        { t: 'Oferecer-se para levá-la para fora de Durnhal', ir: 'fuga' },
        { t: 'Dizer que a escolha é dela e deixá-la com a corda', fim: true }
      ]
    },
    treino_ok: {
      txt: 'No fim da tarde, o saco de areia cai limpo, uma vez, duas, dez. Roswitha para de tremer na nona. Ela agradece com a mão espalmada sobre a marca e diz uma coisa que vocês não esperavam: — Na sexta ele não vai sentir nada. É o que eu posso dar a ele.',
      fx: [{ xp: 100 }, { flag: 'l_vila_carrasca_treino' }],
      op: [
        { t: 'Jantar com os Forjaz antes de partir', fim: true },
        { t: 'Partir antes que chegue a sexta', fim: true }
      ]
    },
    treino_mal: {
      txt: 'A queda sai torta. O saco gira na corda, bate na trave e fica balançando, devagar, sem parar. Roswitha olha para a corda como se ela fosse um bicho. Lá dentro, o avô tossiu duas vezes. Ele não precisa ver para saber.',
      op: [
        { t: 'Insistir no treino até a noite', fx: [{ dias: 0.5 }], fim: true },
        { t: 'Oferecer-se para levá-la embora', ir: 'fuga' }
      ]
    },
    fuga: {
      txt: [
        'À noite, Roswitha sai de casa com uma trouxa e a corda enrolada no ombro, por hábito. Na pedra do marco ela para e passa os dedos pelas letras riscadas. Fora de Durnhal, ninguém sabe o que é o pão da Mão Limpa. Ela vai ter de aprender a comer com estranhos.',
        'Vocês a deixam na estrada do sul, longe das últimas gaiolas. Dias depois, as estradas contam que na sexta Mestre Hartwin subiu na Forca Alta guiado pelo braço do menino da jarra, e acertou a altura de olhos fechados.'
      ],
      fx: [{ xp: 100 }, { rep: 'ferro', v: -1 }, { rep: 'povo', v: 1 }, { flag: 'l_vila_carrasca_roswitha' }],
      op: [
        { t: 'Voltar para a estrada sem olhar para a vila', fim: true },
        { t: 'Desejar a ela que a marca esfrie', fim: true }
      ]
    }
  }
});
C.rumor({ reg: 'durnhal', txt: 'Os carrascos do Império moram numa vila só deles, entre Ferrumgard e o Monte Juramento. Quem come o pão deles não come mais com ninguém em Durnhal. Dizem que são a gente mais honesta da montanha, porque nunca precisaram mentir.', descobre: 'm2_vila_carrasca' });

/* ======================================================================
   VAU DO FERRUGEM (Durnhal)
   ====================================================================== */
C.pnj('l_vau_ferrugem_raban', { n: 'Raban Grilhão', desc: 'Balseiro do Vau do Ferrugem. Braços de corda e o hábito de olhar para o peito dos passageiros no meio do rio.' });
C.pnj('l_vau_ferrugem_greta', { n: 'Greta Escória', desc: 'Mãe de um menino de seis anos. Jurou que ia a Retidão visitar a irmã. Não ia.' });

C.chegada('m2_vau_ferrugem', { cena: 'l_vau_ferrugem', uma: 1 });
C.cena('l_vau_ferrugem', {
  t: 'A Travessia Jurada',
  nos: {
    ini: {
      txt: [
        'O Rio Ferrugem desce largo e lento, com água da cor de sangue velho. Na margem há uma balsa de troncos presa a um cabo de ferro, um escrivão debaixo de um toldo e uma fila. Cada viajante diz em voz alta nome, origem, destino e motivo, põe a mão sobre a marca e jura. O escrivão anota.',
        'O balseiro, Raban Grilhão, puxa a balsa pelo cabo com braços de corda e olha para o peito de cada passageiro durante a travessia inteira. — No meio do rio a água é mais funda e mais vermelha — explica o escrivão, entediado. — É lá que acende, em quem mentiu. Estrangeiro jura com a mão no livro. Não queima, mas consta.'
      ],
      fx: [{ flag: 'l_c_vau_ferrugem' }],
      op: [
        { t: 'Jurar a travessia e embarcar', ir: 'balsa' },
        { t: 'Descer o rio e atravessar a nado, sem jurar nada', teste: { per: 'atletismo', cd: 13, quem: 'todos' }, ok: 'nado', falhaFx: [{ dano: '1d6', t: 'cont' }] },
        { t: 'Voltar pela estrada: o rio fica para outro dia', fim: true }
      ]
    },
    balsa: {
      txt: [
        'Na balsa vão {voces}, um mascate de panelas e uma mulher jovem com um menino de uns seis anos pela mão. Ela jurou na margem: Greta Escória, de Vau do Ferrugem, destino Retidão, visitar a irmã.',
        'No meio do rio, onde a água fica quase preta de tão vermelha, a marca dela acende. Uma luz alaranjada por baixo do linho, e o cheiro de pele queimando. Greta morde o lábio e não grita. O menino olha para a mãe e depois para o rio. Raban para de puxar o cabo.',
        '— Mentiu na travessia — diz ele, sem raiva. — Tenho de voltar com ela para o escrivão. É a lei do vau. — Greta olha para {voces}. — Eu vou para a Brumafunda. O Ingo faz sete anos na primavera. Eu não quero que ele tenha marca.'
      ],
      op: [
        { t: '[Enganação] Dizer ao balseiro que foi o sol batendo na água de ferro', teste: { per: 'enganacao', cd: 14 }, ok: 'outra_margem', falha: 'volta' },
        { t: 'Tomar o cabo e puxar a balsa até a outra margem', teste: { per: 'atletismo', cd: 14, quem: 'melhor' }, ok: 'outra_margem', falha: 'volta', okFx: [{ rep: 'ferro', v: -1 }] },
        { t: 'Oferecer a Raban um motivo para não escrever o que viu (10 po)', se: { ouro: 10 }, mostrar: 'Falta dinheiro.', fx: [{ ouro: -10 }], ir: 'outra_margem' },
        { t: 'Deixar o balseiro cumprir a lei do vau', ir: 'volta' }
      ]
    },
    outra_margem: {
      txt: [
        'A balsa encosta na margem sul. Greta desce com o menino pela mão e não agradece: corre curvada para os juncos, onde começa, ao longe, a névoa da Brumafunda. O menino olha para trás uma vez.',
        'Raban enrola o cabo devagar. — Eu não minto — diz, para ninguém. — Mas posso não escrever. O que não está anotado não aconteceu. — E cospe na água vermelha.'
      ],
      fx: [{ xp: 75 }, { rep: 'povo', v: 1 }, { flag: 'l_vau_ferrugem_greta' }],
      op: [
        { t: 'Seguir viagem pela margem sul', fim: true },
        { t: 'Perguntar a Raban quantas vezes ele já não escreveu', fim: true }
      ]
    },
    volta: {
      txt: 'Raban puxa a balsa de volta. Na margem, o escrivão anota "travessia falsa" com a mesma letra com que anota tudo, e manda o menino de recados chamar os guardas. Greta não resiste. O filho dela fica sentado na escada do toldo, com os pés balançando, olhando para {voces} enquanto a mãe é levada.',
      fx: [{ rep: 'povo', v: -1 }, { flag: 'l_vau_ferrugem_greta_presa' }],
      op: [
        { t: 'Ir embora sem olhar para a escada', fim: true },
        { t: 'Deixar uma moeda na mão do menino', fx: [{ ouro: -1 }], fim: true }
      ]
    },
    nado: {
      txt: 'Mais abaixo, onde ninguém olha, vocês atravessam com água pelo peito, contra uma correnteza mais forte do que parecia. Do outro lado, encharcados de água ruiva que mancha a pele por dias, ouvem os balseiros rindo lá em cima: — Estrangeiro não consta nem molhado.',
      fx: [{ xp: 40 }],
      op: [
        { t: 'Torcer a roupa e seguir', fim: true },
        { t: 'Gritar de volta um juramento que ninguém pode anotar', fim: true }
      ]
    }
  }
});
C.rumor({ reg: ['durnhal', 'brumafunda'], txt: 'No Vau do Ferrugem, ao norte da Brumafunda, toda travessia se jura diante de um escrivão. Os balseiros olham para o peito dos passageiros no meio do rio, porque é lá que a marca acende em quem mentiu.', descobre: 'm2_vau_ferrugem' });

/* ======================================================================
   VILA CORRENTE (Durnhal) — missão O Elo do Meio
   ====================================================================== */
C.pnj('l_vila_corrente_mechthild', { n: 'Velha Mechthild Carvoeiro', desc: 'Guarda da corrente da Vila Corrente. Mora na primeira casa, unta a corrente todo dia e avisa a Lei de tudo.' });
C.pnj('l_vila_corrente_gerold', { n: 'Gerold Stauch', desc: 'Carvoeiro da Vila Corrente. Deve ao Banco do Juramento quarenta jura que não consegue pagar.' });
C.pnj('l_vila_corrente_konrad', { n: 'Konrad Stauch', desc: 'Filho de Gerold, dezesseis anos. A dívida do pai passa para ele: seis anos nas Minas de Durn.' });
C.pnj('l_vila_corrente_haske', { n: 'Sigmar Haske', desc: 'Agiota da mesa doze da Bolsa das Delações. Compra barato as notas do Banco do Juramento e cobra o preço cheio.' });
C.item('l_vila_corrente_nota', { n: 'Nota de Gerold Stauch', k: 'chave', $: 0, desc: 'Nota promissória do Banco do Juramento, jurada sobre a marca: Gerold Stauch, carvoeiro, quarenta jura. Quem tem a nota tem a dívida.' });

C.missao('l_m_vila_corrente', {
  n: 'O Elo do Meio', tipo: 'secundaria', reg: 'durnhal', nv: 4, grupo: 'qualquer',
  desc: 'Na Vila Corrente, presa de porta a porta por uma corrente, uma família prepara a fuga para salvar o filho das minas. Se fugirem, três vizinhos sobem na forca.',
  etapas: ['Descobrir com a velha Mechthild, na primeira casa da Vila Corrente, quem tem a nota da dívida de Gerold Stauch.', 'Encontrar o agiota Sigmar Haske na mesa doze da Bolsa das Delações e resolver a nota.', 'Voltar à Vila Corrente na noite marcada para a fuga.']
});

C.chegada('m2_vila_corrente', { cena: 'l_vila_corrente', uma: 1 });
C.cena('l_vila_corrente', {
  t: 'A Corrente de Porta a Porta',
  nos: {
    ini: {
      txt: [
        'Vocês ouvem a Vila Corrente antes de vê-la: um tilintar baixo e contínuo, como de mil chaves. Uma corrente de ferro grossa como um pulso sai da aldraba da primeira casa, passa pela da segunda, da terceira, e dá a volta na aldeia inteira até voltar à primeira, sem fecho. Quem entra ou sai de casa tem de passar por cima dela. As crianças pulam. Os velhos se apoiam.',
        'Na taverna O Elo do Meio, um elo partido está pregado no balcão, com uma placa: SETE ANOS DE CORRENTE. TRÊS FAMÍLIAS FUGIRAM. NOVE MORADORES SUBIRAM. Ninguém fala dos nove. Todo mundo olha de vez em quando para a mesa do canto, onde um homem de mãos pretas de carvão conversa baixo com um rapaz de dezesseis anos e não toca na caneca.'
      ],
      fx: [{ flag: 'l_c_vila_corrente' }],
      op: [
        { t: 'Sentar perto do homem e do rapaz', ir: 'stauch' },
        { t: 'Perguntar à taverneira o que é a corrente', ir: 'corrente' },
        { t: 'Beber a caneca e não se meter', fim: true }
      ]
    },
    corrente: {
      txt: [
        'A taverneira, uma mulher grande de avental de couro, fala sem baixar a voz, porque em Durnhal ninguém esconde nada. — Sete anos atrás, três famílias passaram por cima da corrente numa noite e não voltaram. Pela Lei, se o condenado foge, alguém sobe no lugar dele. Subiram três por família. No sorteio, com chapéu.',
        'Ela enxuga uma caneca que já está seca. — Desde então ninguém precisa de soldado aqui. A gente vigia a gente. — E olha para a mesa do canto. — Vai acontecer de novo. Todo mundo sabe. Ninguém delatou ainda, porque ninguém quer ser sorteado por ter ficado quieto.'
      ],
      op: [
        { t: 'Ir até a mesa do canto', ir: 'stauch' },
        { t: 'Sair da taverna antes que alguém resolva', fim: true }
      ]
    },
    stauch: {
      txt: [
        'O homem se chama Gerold Stauch, carvoeiro, juramento quarenta e dois mil e alguma coisa. O rapaz é o filho, Konrad. Gerold deve ao Banco do Juramento quarenta jura, uma nota jurada sobre a marca. Não pagou na data. Pela Lei, a dívida do pai que não paga passa para o filho, e o filho paga em trabalho: seis anos nas Minas de Durn.',
        '— Seis anos nas minas é a vida inteira dele — diz Gerold. — Na lua nova a gente passa por cima da corrente. — Konrad não levanta os olhos. — Eu vou para as minas, pai. Prefiro a mina a ver três vizinhos subirem por minha causa. — Você não vai — diz Gerold. Os dois falam baixo. A taverna inteira escuta.'
      ],
      op: [
        { t: 'Prometer achar outro jeito de pagar a dívida antes da lua nova', fx: [{ missao: 'l_m_vila_corrente', etapa: 0 }], ir: 'aceito' },
        { t: 'Oferecer ajuda para a fuga, hoje mesmo, e que os vizinhos se virem', ir: 'fuga_cedo' },
        { t: 'Dizer que a decisão é da família e ir embora', fim: true }
      ]
    },
    aceito: {
      txt: 'Gerold aperta o braço de {lider} com a mão preta de carvão. — A nota é do Banco, mas quem cobra é um agiota da Bolsa das Delações, Sigmar Haske, mesa doze. A velha Mechthild sabe mais do que diz. Ela cuida da corrente desde o primeiro dia. Mora na primeira casa.',
      op: [
        { t: 'Bater agora na porta da velha Mechthild', cena: 'l_vila_corrente_mechthild' },
        { t: 'Dormir no Elo do Meio e procurar Mechthild depois', fim: true }
      ]
    },
    fuga_cedo: {
      txt: [
        'Naquela noite, os Stauch passam por cima da corrente com {voces} à frente, e ninguém na vila abre a janela. De manhã, a corrente continua inteira. A casa dos Stauch, vazia.',
        'Na sexta seguinte, em Forca Alta, há três cordas a mais e três nomes da Vila Corrente lidos pelo arauto. Foram sorteados num chapéu. Um deles era a taverneira.'
      ],
      fx: [{ trevas: 1, em: 'lider' }, { rep: 'povo', v: -1 }, { flag: 'l_vila_corrente_fuga_cedo' }],
      op: [
        { t: 'Não voltar nunca mais à Vila Corrente', fim: true },
        { t: 'Dizer a si mesm{lider.o} que os Stauch estão vivos', fim: true }
      ]
    }
  }
});
C.acao('m2_vila_corrente', { t: 'Procurar os Stauch na mesa do canto do Elo do Meio', cena: 'l_vila_corrente_retomar', se: [{ flag: 'l_c_vila_corrente' }, { missao: 'l_m_vila_corrente', estado: 'nova' }, { semFlag: 'l_vila_corrente_fuga_cedo' }], missao: 'l_m_vila_corrente', ico: 'fala' });
C.cena('l_vila_corrente_retomar', {
  t: 'A Mesa do Canto',
  nos: {
    ini: {
      txt: 'Gerold Stauch continua na mesa do canto, com a caneca cheia e fria. Konrad foi buscar carvão. — Ainda falta para a lua nova — diz Gerold, sem que ninguém pergunte. — Mas falta pouco.',
      op: [
        { t: 'Prometer achar outro jeito de pagar a dívida e ir falar com Mechthild', fx: [{ missao: 'l_m_vila_corrente', etapa: 0 }], cena: 'l_vila_corrente_mechthild' },
        { t: 'Prometer e voltar mais tarde', fx: [{ missao: 'l_m_vila_corrente', etapa: 0 }], fim: true },
        { t: 'Dizer que não podem ajudar', fim: true }
      ]
    }
  }
});

C.acao('m2_vila_corrente', { t: 'Bater na porta da velha Mechthild, na primeira casa', cena: 'l_vila_corrente_mechthild', se: { missao: 'l_m_vila_corrente', etapa: 0 }, missao: 'l_m_vila_corrente', ico: 'porta' });
C.cena('l_vila_corrente_mechthild', {
  t: 'A Guarda da Corrente',
  nos: {
    ini: {
      txt: [
        'A primeira casa é a mais limpa da vila, e a corrente começa na aldraba dela, lustrosa de tanta graxa. Mechthild Carvoeiro tem oitenta anos e um pano de untar nas mãos. Ela não convida ninguém a entrar, mas também não fecha a porta.',
        '— Fui eu que delatei as três famílias, sete anos atrás — diz, antes de qualquer pergunta. — Delação é dever. Fui eu que avisei o Banco de que o Gerold não ia pagar na data. Eu aviso tudo. Por isso estou viva: na vila todo mundo sabe que quem guarda a corrente não entra no chapéu.',
        'Ela passa o pano num elo que já brilha. — A nota está com Sigmar Haske, na Bolsa das Delações, mesa doze. Ele compra as notas do Banco pela metade e cobra inteiro.'
      ],
      op: [
        { t: 'Perguntar por que ela está contando isso agora', ir: 'porque' },
        { t: 'Partir para a Bolsa das Delações', fx: [{ missao: 'l_m_vila_corrente', etapa: 1 }], fim: true }
      ]
    },
    porque: {
      txt: [
        'Mechthild demora. — Porque o Konrad me trazia lenha quando era deste tamanho. E porque nove subiram pela minha boca, e a corda não me quer. — Ela dobra o pano em quatro.',
        '— O Haske tem um peso limado na balança, o de dez jura. Pesa a moeda dos outros com ele e ganha um elo em cada dez. Peso falso é delação dobrada. Se a Lei souber, a corda que era do Gerold vira dele.'
      ],
      fx: [{ flag: 'l_vila_corrente_peso' }],
      op: [
        { t: 'Partir para a Bolsa das Delações', fx: [{ missao: 'l_m_vila_corrente', etapa: 1 }], fim: true },
        { t: 'Pedir a ela que não delate a fuga, se a fuga acontecer', fx: [{ missao: 'l_m_vila_corrente', etapa: 1 }, { flag: 'l_vila_corrente_mechthild_cala' }], fim: true }
      ]
    }
  }
});

C.acao('m2_bolsa_delacoes', { t: 'Procurar o agiota Sigmar Haske na mesa doze', cena: 'l_vila_corrente_haske', se: { missao: 'l_m_vila_corrente', etapa: 1 }, missao: 'l_m_vila_corrente', ico: 'mao' });
C.cena('l_vila_corrente_haske', {
  t: 'A Mesa Doze',
  nos: {
    ini: {
      txt: [
        'Sigmar Haske é magro, de luvas de couro fino e uma balança de latão na mesa, com uma caixinha de pesos numerados. Ele acha a nota de Gerold sem procurar: sabe onde está cada uma. — Quarenta jura. Jurada sobre a marca, vencida há nove dias. O preço é o preço. Pechinchar é suspeito.',
        'Atrás dele, numa lousa, a lista das notas que ele tem: carvoeiros, padeiras, viúvas, um juiz. Ao lado de cada nome, um número de anos. São os anos de mina que cada dívida vale.'
      ],
      op: [
        { t: 'Pagar a dívida inteira e levar a nota (40 po)', se: { ouro: 40 }, mostrar: 'Faltam quarenta peças.', fx: [{ ouro: -40 }, { item: 'l_vila_corrente_nota' }, { missao: 'l_m_vila_corrente', etapa: 2 }], fim: true },
        { t: 'Pedir que ele pese as moedas com o peso de dez na frente de todos', se: { flag: 'l_vila_corrente_peso' }, ir: 'peso' },
        { t: '[Investigação] Conferir os pesos da balança enquanto ele fala', teste: { per: 'investigacao', cd: 15 }, ok: 'peso', falha: 'desconfia' },
        { t: 'Perguntar pela fiança de sangue: um de vocês assume a dívida de Gerold', ir: 'fianca' }
      ]
    },
    peso: {
      txt: [
        'O peso de dez jura tem um lado limado, liso, brilhante. {ator} o coloca na balança ao lado de dez moedas boas, e a balança pende para o lado errado diante de três corretores que se viraram para ver. O galpão fica quieto do jeito que só um galpão de Durnhal fica.',
        'Haske não se levanta. Empurra a nota de Gerold pela mesa com dois dedos. — Leve. Erro de registro. Nunca estive aqui.'
      ],
      op: [
        { t: 'Pegar a nota e esquecer o peso', fx: [{ item: 'l_vila_corrente_nota' }, { missao: 'l_m_vila_corrente', etapa: 2 }, { xp: 100 }], fim: true },
        { t: 'Pegar a nota e delatar Haske assim mesmo, em voz alta', fx: [{ item: 'l_vila_corrente_nota' }, { missao: 'l_m_vila_corrente', etapa: 2 }, { trevas: 1, em: 'ator' }, { rep: 'ferro', v: 1 }, { flag: 'l_vila_corrente_haske_preso' }], fim: true },
        { t: 'Exigir também as notas das viúvas da lousa', fx: [{ item: 'l_vila_corrente_nota' }, { missao: 'l_m_vila_corrente', etapa: 2 }, { rep: 'povo', v: 2 }, { flag: 'l_vila_corrente_viuvas' }], fim: true }
      ]
    },
    desconfia: {
      txt: 'Haske fecha a caixinha de pesos antes que {ator} chegue perto dela. — Estrangeiro que mexe em balança alheia costuma constar — diz, educado, e escreve alguma coisa num livro pequeno. — O preço continua o mesmo. Quarenta jura.',
      op: [
        { t: 'Pagar os quarenta (40 po)', se: { ouro: 40 }, mostrar: 'Faltam quarenta peças.', fx: [{ ouro: -40 }, { item: 'l_vila_corrente_nota' }, { missao: 'l_m_vila_corrente', etapa: 2 }], fim: true },
        { t: 'Perguntar pela fiança de sangue', ir: 'fianca' },
        { t: 'Voltar à Vila Corrente sem a nota', fx: [{ missao: 'l_m_vila_corrente', etapa: 2 }], fim: true }
      ]
    },
    fianca: {
      txt: [
        'Haske sorri pela primeira vez. — Lei velha. Quase ninguém lembra. O fiador recebe na carne a barra com a letra D e assume a dívida. Se não pagar em um ano, vai para a mina no lugar do devedor. Estrangeiro sem marca recebe a barra no braço. — Ele já tem o ferro pequeno na mão, e um braseiro aceso debaixo da mesa. Não é a primeira vez.',
        'Em Durnhal, quase ninguém aceita. Quase.'
      ],
      op: [
        { t: 'Estender o braço e receber a barra da fiança', fx: [{ dano: '2d6', t: 'fogo', em: 'escolher' }, { flag: 'l_vila_corrente_fianca' }, { missao: 'l_m_vila_corrente', etapa: 2 }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Desistir da fiança e voltar à conversa', ir: 'ini' }
      ]
    }
  }
});

C.acao('m2_vila_corrente', { t: 'Voltar à Vila Corrente na noite da lua nova', cena: 'l_vila_corrente_noite', se: { missao: 'l_m_vila_corrente', etapa: 2 }, missao: 'l_m_vila_corrente', ico: 'caveira' });
C.cena('l_vila_corrente_noite', {
  t: 'A Noite Sem Lua',
  nos: {
    ini: {
      txt: [
        'Na noite sem lua, a Vila Corrente está acordada e às escuras. Em cada janela, um rosto e uma lamparina tapada. Na porta da casa dos Stauch, Frida, a mãe, amarra uma trouxa. Gerold segura Konrad pelo braço. A corrente tilinta baixinho no vento, e ninguém respira alto.',
        'Mechthild está na porta da primeira casa, com o pano de untar na mão, olhando.'
      ],
      extra: [
        { se: { item: 'l_vila_corrente_nota' }, txt: 'A nota de Gerold está no bolso de {lider}, com o selo do Banco do Juramento.' },
        { se: { flag: 'l_vila_corrente_fianca' }, txt: 'A barra da letra D ainda arde no braço de quem aceitou a fiança.' }
      ],
      op: [
        { t: 'Mostrar a nota a Gerold e queimá-la na lamparina da porta', se: { item: 'l_vila_corrente_nota' }, fx: [{ tira: 'l_vila_corrente_nota' }], ir: 'quitada' },
        { t: '[Fiança de sangue] Mostrar a Gerold a barra no braço: a dívida agora é de vocês', se: { flag: 'l_vila_corrente_fianca' }, ir: 'quitada' },
        { t: 'Cortar a corrente para os Stauch passarem sem tocar nela', teste: { atr: 'for', cd: 16, quem: 'melhor' }, ok: 'corte', falha: 'barulho' },
        { t: '[Persuasão] Convencer Konrad a ir para as minas e poupar os vizinhos', teste: { per: 'persuasao', cd: 13 }, ok: 'minas', falha: 'barulho' },
        { t: 'Ajudar os Stauch a fugir por cima da corrente', ir: 'fuga' }
      ]
    },
    quitada: {
      txt: [
        'Gerold demora a entender. Depois senta na soleira, ali mesmo, com as mãos pretas no rosto, e a vila inteira ouve um carvoeiro de Durnhal chorar em público. Ninguém anota.',
        'Frida desamarra a trouxa. Konrad passa por cima da corrente, de propósito, ida e volta, como as crianças fazem, e Mechthild, na primeira casa, unta o elo da aldraba dela mais uma vez antes de fechar a porta.'
      ],
      fx: [{ missao: 'l_m_vila_corrente', fim: 'concluida' }, { xp: 400 }, { rep: 'povo', v: 2 }, { flag: 'l_vila_corrente_quitada' }],
      op: [
        { t: 'Aceitar o saco de carvão bom que Gerold insiste em dar', fx: [{ ouro: 20 }], fim: true },
        { t: 'Ir embora antes do amanhecer, sem pedir nada', fim: true },
        { t: 'Beber no Elo do Meio até a taverneira expulsar todo mundo', fim: true }
      ]
    },
    corte: {
      txt: [
        'O ferro de Durnhal é bom, e o elo demora a ceder, mas cede. Os Stauch passam pela abertura sem tocar na corrente e somem na escuridão, na direção da Paliçada. Ninguém na vila abre a janela.',
        'Antes do amanhecer, a vila inteira sai de casa sem uma palavra. Três ferreiros trazem um braseiro e soldam o elo de novo, com o carvão do próprio Gerold. Quando os escrivães vierem perguntar, todos vão poder jurar pela marca que a corrente não abriu. E a marca vai ficar fria, porque não abriu: foi aberta, e fechou.'
      ],
      fx: [{ missao: 'l_m_vila_corrente', fim: 'concluida' }, { xp: 400 }, { rep: 'povo', v: 1 }, { rep: 'ferro', v: -1 }, { flag: 'l_vila_corrente_cortada' }],
      op: [
        { t: 'Ajudar a soldar o elo', fim: true },
        { t: 'Ir embora antes que os escrivães cheguem', fim: true }
      ]
    },
    barulho: {
      txt: 'O ferro não cede, ou Konrad não cede, e o barulho se espalha pela corrente de casa em casa, como um aviso. As lamparinas se destampam. Mechthild desce os dois degraus da porta. — Decidam agora — diz ela, para ninguém e para todos. — Antes que alguém decida por vocês.',
      op: [
        { t: 'Ajudar os Stauch a fugir assim mesmo', ir: 'fuga' },
        { t: 'Deixar Konrad ir para as minas', ir: 'minas' }
      ]
    },
    fuga: {
      txt: [
        'Os Stauch passam por cima da corrente e somem na noite. Mechthild olha a família ir embora e entra em casa sem dizer nada. Ninguém sabe se ela vai delatar. Ela também não.',
        'Dias depois, as estradas contam que na Vila Corrente houve sorteio, com chapéu, e que três cordas novas subiram em Forca Alta na sexta.'
      ],
      extra: [{ se: { flag: 'l_vila_corrente_mechthild_cala' }, txt: 'Contam também que a velha Mechthild foi a primeira a pôr o nome no chapéu, sem ser chamada.' }],
      fx: [{ missao: 'l_m_vila_corrente', fim: 'falhou' }, { trevas: 1, em: 'lider' }, { flag: 'l_vila_corrente_fugiram' }],
      op: [
        { t: 'Seguir viagem com os Stauch vivos na consciência', fim: true },
        { t: 'Seguir viagem com os sorteados na consciência', fim: true }
      ]
    },
    minas: {
      txt: [
        'Konrad solta o braço do pai devagar. — Seis anos, pai. Eu volto com vinte e dois. — Gerold não responde. Na manhã seguinte, o rapaz se apresenta sozinho ao escrivão da Paliçada, de camisa aberta e marca à vista, e desce para as Minas de Durn com uma fila de condenados.',
        'Ninguém na Vila Corrente sobe na forca naquela sexta. Na taverna, alguém pendura no balcão um elo novo, ao lado do partido, sem placa nenhuma.'
      ],
      fx: [{ missao: 'l_m_vila_corrente', fim: 'falhou' }, { xp: 150 }, { flag: 'l_vila_corrente_minas' }],
      op: [
        { t: 'Prometer a Gerold que vão procurar Konrad nas minas', fim: true },
        { t: 'Ir embora calad{lider.o}', fim: true }
      ]
    }
  }
});
C.rumor({ reg: 'durnhal', txt: 'Há uma aldeia perto da Paliçada de Vigia onde todas as casas estão presas por uma corrente, de porta em porta. Três famílias fugiram uma vez, numa noite. Subiram nove.', descobre: 'm2_vila_corrente' });

/* ======================================================================
   FOJO DOS LOBOS (Durnhal)
   ====================================================================== */
C.pnj('l_fojo_traudl', { n: 'Traudl Cinzel', desc: 'Tratadora do Fojo dos Lobos. Chorou em público uma vez, tapando a boca com o avental.' });
C.pnj('l_fojo_burkhard', { n: 'Burkhard Cinzel', desc: 'O melhor tratador do Fojo, de barba ruiva. Os lobos olham para ele há dois dias.' });
C.pnj('l_fojo_rutger', { n: 'Mestre-tratador Rutger Ferragem', desc: 'Chefe do Fojo dos Lobos. Tem um sobrinho que precisa de um posto, e um posto que precisa de um vago.' });

C.chegada('m2_fojo', { cena: 'l_fojo', uma: 1 });
C.cena('l_fojo', {
  t: 'Os Lobos Sabem',
  nos: {
    ini: {
      txt: [
        'O Fojo é um buraco redondo do tamanho de uma praça, cavado na colina e cercado de estacas, com uma rampa de pedra que desce até o fundo. Lá embaixo, quarenta lobos cinzentos andam em círculos sobre ossos roídos. Em volta, cabanas de tratadores, gaiolas de carne e um cheiro de covil que gruda na roupa. Toda manhã uma carroça de Ferrumgard despeja no fosso o que desceu das forcas.',
        'Quando {voces} chegam, os lobos param todos ao mesmo tempo. Quarenta focinhos se viram, não para os estranhos, mas para um tratador de barba ruiva que carrega um balde. O homem larga o balde. A mulher dele, do outro lado do fosso, começa a chorar e tapa a boca com o avental, depressa, porque choro em público é anotado.',
        '— Eles sabem — diz um velho tratador, sem tirar o cachimbo da boca. — Sete dias antes, sentem o cheiro da corda. O Burkhard sobe na sexta que vem. E ainda nem foi delatado.'
      ],
      fx: [{ flag: 'l_c_fojo' }],
      op: [
        { t: 'Falar com Burkhard e com o velho do cachimbo', ir: 'burkhard' },
        { t: 'Ir direto à cabana do mestre-tratador', ir: 'rutger' },
        { t: 'Ir embora: lobos e cordas não são assunto de estrangeiro', fim: true }
      ]
    },
    burkhard: {
      txt: [
        'Burkhard põe a mão aberta sobre o peito, diante de todos. — Juro pela marca que não fiz nada que dê corda. — A marca fica fria. Os tratadores se entreolham. — Então alguém vai mentir sobre mim — diz ele, sem raiva, como quem constata o tempo. — E os lobos já sabem quem vai acreditar.',
        'O velho do cachimbo cospe no fosso. — O mestre Rutger tem um sobrinho que quer posto. O Burkhard tem o melhor posto do Fojo e ração de três. Eu não disse nada. Consta?'
      ],
      op: [
        { t: '[Investigação] Revistar a cabana do mestre enquanto ele está no fosso', teste: { per: 'investigacao', cd: 13 }, ok: 'achado', falha: 'cheiro' },
        { t: 'Aconselhar Burkhard e Traudl a fugirem antes da sexta', ir: 'foge' },
        { t: 'Confrontar Rutger de frente', ir: 'rutger' }
      ]
    },
    rutger: {
      txt: 'Rutger Ferragem é um homem quadrado de avental de couro, com um apito de osso pendurado no pescoço. Ele recebe {voces} na porta da cabana e não deixa ninguém entrar. — Estrangeiro não tem assunto no Fojo. Os lobos são do Império, e o Burkhard também.',
      op: [
        { t: '[Intimidação] Exigir que ele jure pela marca que não escreveu delação contra Burkhard', teste: { per: 'intimidacao', cd: 13 }, ok: 'jura', falha: 'cheiro' },
        { t: 'Recuar e procurar Burkhard', ir: 'burkhard' }
      ]
    },
    jura: {
      txt: [
        'Rutger olha para os tratadores que pararam de trabalhar para ver. Recusar um juramento diante de todos é admitir. Ele põe a mão sobre o peito. — Juro pela marca que não escrevi... — A frase não termina. Pela abertura do avental sobe uma luz alaranjada e um cheiro de couro queimado, e Rutger dobra o corpo, mordendo o grito.',
        'Lá embaixo, no fosso, quarenta focinhos se viram devagar, todos ao mesmo tempo, para a cabana do mestre-tratador.'
      ],
      fx: [{ xp: 120 }, { flag: 'l_fojo_rutger_queimou' }],
      op: [
        { t: 'Chamar o escrivão do Fojo: delação falsa se paga com a mesma corda', fx: [{ rep: 'ferro', v: 1 }, { rep: 'povo', v: 1 }, { flag: 'l_fojo_rutger_preso' }], fim: true },
        { t: 'Deixar Rutger com a marca ardendo e os lobos olhando', fim: true }
      ]
    },
    achado: {
      txt: [
        'Debaixo do colchão de palha de Rutger há uma folha escrita com letra caprichada: Burkhard Cinzel, tratador, deu carne da forca à própria família em tempo de ração, contra o Código. Duas testemunhas, com os nomes. Falta só a data.',
        'É mentira. Os vizinhos de Burkhard comem pão de ração como todo mundo. Mas a folha está pronta para a caixa de delações de sexta, e com duas testemunhas pagas uma mentira dura o bastante.'
      ],
      fx: [{ xp: 100 }],
      op: [
        { t: 'Levar a folha ao escrivão do Fojo: delação falsa se paga com a mesma corda', fx: [{ rep: 'ferro', v: 1 }, { flag: 'l_fojo_rutger_preso' }], ir: 'virada' },
        { t: 'Queimar a folha e avisar Rutger de que vocês sabem', fx: [{ rep: 'povo', v: 1 }, { flag: 'l_fojo_aviso' }], fim: true },
        { t: 'Devolver a folha ao colchão: não é assunto de estrangeiro', fim: true }
      ]
    },
    virada: {
      txt: 'O escrivão do Fojo lê a folha duas vezes, chama as duas testemunhas e pergunta a cada uma, diante da marca, se viram o que assinaram. A segunda não termina a frase. Rutger é levado para Ferrumgard antes do anoitecer. Quando a carroça passa pela borda do fosso, os lobos se viram todos para ela, e Burkhard pega o balde de volta.',
      op: [
        { t: 'Ficar para ver a primeira refeição dos lobos sem o mestre', fim: true },
        { t: 'Seguir viagem antes que os lobos olhem para mais alguém', fim: true }
      ]
    },
    cheiro: {
      txt: 'Rutger põe o apito de osso na boca e sopra uma nota que quase não se ouve. Na rampa do fosso, dois lobos grandes sobem devagar, de pelo eriçado. — Estrangeiros mexendo no que é do Império — diz ele, alto, para os tratadores ouvirem. — Isso consta.',
      op: [
        { t: 'Enfrentar os lobos', luta: { inim: [['lobo_atroz', 2]], ok: 'achado', fuga: 'foge', titulo: 'A rampa do Fojo' } },
        { t: 'Recuar devagar, sem dar as costas', ir: 'foge' }
      ]
    },
    foge: {
      txt: 'Burkhard e Traudl partem naquela noite, a pé, com uma trouxa e um lobo novo que os segue sem coleira. Não há delação ainda, então ninguém sobe no lugar deles: só um posto fica vago no Fojo, e o sobrinho do mestre o ocupa na manhã seguinte. Lá embaixo, os quarenta lobos uivam a noite inteira, para lado nenhum.',
      fx: [{ xp: 60 }, { rep: 'povo', v: 1 }, { flag: 'l_fojo_fugiram' }],
      op: [
        { t: 'Seguir viagem pela mesma estrada que eles', fim: true },
        { t: 'Olhar uma última vez para o fosso', fim: true }
      ]
    }
  }
});
C.rumor({ reg: 'durnhal', txt: 'No Fojo dos Lobos, a oeste de Ferrumgard, o Império cria lobos de caça com a carne das forcas. Os tratadores dizem que os bichos sentem o cheiro de quem vai ser enforcado, sete dias antes, e que nunca erram.', descobre: 'm2_fojo' });

/* ======================================================================
   MESA DOS ALISTADOS (Planície Rubra)
   ====================================================================== */
C.pnj('l_recrutamento_kees', { n: 'Kees Barranco', desc: 'Menino de treze anos, de pés descalços, que veio se alistar no lugar do pai para pagar a dívida da mãe.' });
C.pnj('l_recrutamento_goncalo', { n: 'Gonçalo Barranco', desc: 'Pai de Kees. Morreu na temporada passada sem dispensa e entra toda semana na fila dos mortos da Mesa dos Alistados.' });
C.pnj('l_recrutamento_lopo', { n: 'Escrivão Lopo Teck', desc: 'Escrivão de Ferro da Mesa dos Alistados. Anota os mortos numa coluna à parte, porque o pagador paga por baixa.' });

C.chegada('m2_recrutamento', { cena: 'l_recrutamento', uma: 1 });
C.cena('l_recrutamento', {
  t: 'A Fila dos Dois Lados',
  nos: {
    ini: {
      txt: [
        'No meio do campo vermelho, debaixo de um toldo remendado com estandartes velhos, há uma mesa de tábuas de vinte passos. De um lado, um sargento de Ferro de marca à vista; do outro, um mordomo da Seiva de luvas verdes. Cada um tem a sua fila, o seu escrivão e a sua bolsa de soldo adiantado. Nas duas filas há rapazes, velhos e desertores do ano passado, que voltaram pelo outro lado.',
        'E há uma terceira fila, que não anda. São mortos de farda, de pé, em silêncio, alguns ainda com a lança, esperando a vez. O escrivão de Ferro, Lopo Teck, anota o nome de cada um numa coluna à parte do livro, sem levantar os olhos. — Costume — diz. — Eles vêm toda semana.',
        'Na fila de Ferro, um menino de uns treze anos, de pés descalços, segura um papel com o nome da mãe e uma dívida escrita embaixo. Ele está quase na vez.'
      ],
      fx: [{ flag: 'l_c_recrutamento' }],
      op: [
        { t: 'Falar com o menino antes que ele chegue à mesa', ir: 'kees' },
        { t: 'Olhar de perto a fila dos mortos', ir: 'mortos' },
        { t: 'Perguntar ao escrivão por que ele anota os mortos', ir: 'coluna' }
      ]
    },
    kees: {
      txt: [
        'O menino se chama Kees Barranco. A mãe deve quinze peças ao barbeiro-cirurgião que serrou a perna da irmã dele. O soldo adiantado de Ferro paga a dívida. — A Seiva paga mais — diz ele, entendido. — Mas leva para longe, e aí quem cuida da perna da Neel?',
        'Depois aponta, sem emoção nenhuma, para a fila parada. — O meu pai está ali. O quarto. Ele vem toda semana, desde a temporada passada. Ninguém deu a dispensa para ele. Eu vim me alistar no lugar dele.'
      ],
      op: [
        { t: 'Pagar a dívida da mãe e mandar Kees para casa (15 po)', se: { ouro: 15 }, mostrar: 'Faltam quinze peças.', fx: [{ ouro: -15 }], ir: 'pago' },
        { t: 'Levar Kees até o pai, na fila dos mortos', ir: 'mortos' },
        { t: 'Deixar o menino escolher a própria fila', ir: 'alistado' }
      ]
    },
    mortos: {
      txt: 'Os mortos não se mexem quando vocês chegam perto. Têm a pele da cor do campo e as fardas de quatro temporadas diferentes. O quarto da fila é um homem magro de barba rala, com a fita da companhia ainda amarrada no braço. Ninguém cortou a fita. Ninguém disse a palavra no ouvido dele.',
      op: [
        { t: 'Chamar Kees para que ele mesmo diga a dispensa ao pai', ir: 'dispensa' },
        { t: '[Intimidação] Gritar "Descansar!" para a fila inteira, com voz de capitão', teste: { per: 'intimidacao', cd: 13 }, ok: 'dispensa', falha: 'linha' },
        { t: 'Voltar para perto da mesa', ir: 'kees' }
      ]
    },
    linha: {
      txt: 'A voz sai errada, ou a palavra. A fila inteira se vira ao mesmo tempo, com um estalo de juntas secas, e os mortos baixam as lanças na direção de {voces}. — Lá vem a linha! — grita alguém na fila de Ferro, e os vivos se jogam no chão.',
      op: [
        { t: 'Enfrentar a fila dos mortos', luta: { inim: [['esqueleto', 3], ['inquieto', 2]], ok: 'dispensa', fuga: 'alistado', titulo: 'A fila que não anda' } },
        { t: 'Chamar Kees, depressa', ir: 'dispensa' }
      ]
    },
    dispensa: {
      txt: [
        'Kees chega perto do pai, fica na ponta dos pés e diz no ouvido dele, como viu os capitães fazerem: — Dispensado. — Depois corta a fita do braço com uma faquinha de pão. O homem magro dobra os joelhos devagar e deita na terra vermelha, de lado, como quem pega no sono no meio da conversa.',
        'Kees guarda a fita no bolso. Na mesa, Lopo Teck risca uma linha da coluna à parte e faz uma careta: uma baixa a menos na conta da semana.'
      ],
      fx: [{ xp: 100 }, { rep: 'povo', v: 1 }, { flag: 'l_recrutamento_dispensa' }],
      op: [
        { t: 'Pagar a dívida da mãe e mandar Kees para casa (15 po)', se: { ouro: 15 }, mostrar: 'Faltam quinze peças.', fx: [{ ouro: -15 }], ir: 'pago' },
        { t: 'Deixar que Kees decida se ainda quer se alistar', ir: 'alistado' },
        { t: 'Dizer a Kees que o pai agora descansa e que ele pode ir para casa', fx: [{ flag: 'l_recrutamento_kees_casa' }], fim: true }
      ]
    },
    coluna: {
      txt: 'Lopo Teck não se ofende. — O pagador paga por alistado e paga por baixa. Morto que volta para a linha é baixa de novo toda semana, e cada baixa rende uma prata no relatório de Ferrumgard. Do lado de lá da mesa a Seiva faz igual, e o mordomo ganha mais do que eu. — Ele molha a pena. — Relatório rende verba.',
      op: [
        { t: 'Exigir uma parte da verba para não contar ao Conselho de Capitães', fx: [{ ouro: 20 }, { trevas: 1, em: 'lider' }], fim: true },
        { t: 'Voltar para o menino da fila', ir: 'kees' },
        { t: 'Ir embora: na Planície, número é número', fim: true }
      ]
    },
    pago: {
      txt: 'Kees conta as moedas duas vezes, em voz alta, como quem já foi enganado. Depois sai correndo pela estrada, descalço, sem se despedir, e para no meio do caminho para gritar "boca cheia!" para {voces}, que é o que se deseja a quem vai para a linha. Na fila de Ferro, o próximo da vez é um velho.',
      fx: [{ xp: 50 }, { rep: 'povo', v: 1 }, { flag: 'l_recrutamento_kees_casa' }],
      op: [
        { t: 'Responder "volta com os dentes"', fim: true },
        { t: 'Seguir viagem sem olhar o velho da fila', fim: true }
      ]
    },
    alistado: {
      txt: 'Kees chega à mesa, diz o nome, a idade, que aumenta em dois anos, e molha o polegar no próprio sangue para assinar ao lado do nome. O sargento de Ferro lhe dá o soldo adiantado e uma lança que é maior do que ele. — Carregador — diz. — Primeira linha. — Kees amarra a fita da companhia no braço com o nó que o pai usava.',
      fx: [{ flag: 'l_recrutamento_kees_lanca' }],
      op: [
        { t: 'Desejar a ele "boca cheia"', fim: true },
        { t: 'Ir embora antes de ver ele marchar', fim: true }
      ]
    }
  }
});
C.rumor({ reg: 'planicie_rubra', txt: 'Ao sul da Trincheira dos Desertores há uma mesa comprida onde os dois exércitos alistam gente, um de cada lado. Os mortos da semana também fazem fila, por costume, e o escrivão anota o nome deles de novo.', descobre: 'm2_recrutamento' });

/* ======================================================================
   BOSQUE PARTIDO (Planície Rubra)
   ====================================================================== */
C.pnj('l_bosque_partido_sereth', { n: 'Sereth', desc: 'Arqueiro da Seiva com cara de vinte anos e idade de trezentos. Caiu na faixa de cinza com uma flecha de Ferro no ombro.' });
C.pnj('l_bosque_partido_eckart', { n: 'Eckart Molde', desc: 'Soldado de Ferro de perna presa num laço de raiz no meio da faixa de cinza do Bosque Partido.' });

C.chegada('m2_bosque_partido', { cena: 'l_bosque_partido', uma: 1 });
C.cena('l_bosque_partido', {
  t: 'A Faixa de Cinza',
  nos: {
    ini: {
      txt: [
        'O Bosque Partido é a borda da floresta, onde as árvores foram queimadas pela metade em todas as gerações da guerra. Os troncos são pretos do lado da Planície e verdes do lado de Aelvarin, como se um machado tivesse cortado as cores. No alto do lado verde, arqueiros da Seiva não se mexem. Do lado preto, há trincheiras de Ferro e bestas apoiadas em sacos de terra.',
        'Entre os dois, uma faixa de cinza de quarenta passos onde nada cresce e tudo apodrece. No meio dela, dois homens caídos chamam por ajuda, cada um para o seu lado. Um é um soldado de Ferro, de perna presa num laço de raiz. O outro é um elfo de armadura de casca, com um virote de Ferro no ombro, que pede água numa língua bonita.',
        'Ninguém atira. Ninguém vai buscar. Quem entrar na faixa para buscar um vira alvo do outro lado.'
      ],
      fx: [{ flag: 'l_c_bosque_partido' }],
      op: [
        { t: 'Correr pela faixa e buscar o soldado de Ferro', teste: { per: 'acrobacia', cd: 13 }, ok: 'ferro', falha: 'ferro', falhaFx: [{ dano: '2d6', t: 'perf', em: 'ator' }] },
        { t: 'Correr pela faixa e buscar o elfo', teste: { per: 'acrobacia', cd: 13 }, ok: 'elfo', falha: 'elfo', falhaFx: [{ dano: '2d6', t: 'perf', em: 'ator' }] },
        { t: 'Erguer as mãos vazias e buscar os dois, devagar, pedindo trégua aos gritos', teste: { per: 'persuasao', cd: 15, quem: 'melhor' }, ok: 'ambos', falha: 'fogo_cruzado' },
        { t: 'Contornar a faixa e seguir viagem', fim: true }
      ]
    },
    ferro: {
      txt: 'Vocês arrastam Eckart Molde para a trincheira de Ferro com uma flecha verde zunindo por cima das cabeças. Na trincheira, os soldados batem duas vezes o punho na marca. O sargento olha para {voces} com aprovação. — Escolheram lado. Isso é bom. Na Planície, quem não escolhe é escolhido. — Lá no meio da cinza, o elfo parou de pedir água.',
      fx: [{ xp: 75 }, { rep: 'ferro', v: 1 }, { rep: 'vida', v: -1 }],
      op: [
        { t: 'Voltar à faixa pelo elfo, agora que ninguém espera', teste: { per: 'acrobacia', cd: 16 }, ok: 'ambos', falha: 'fogo_cruzado' },
        { t: 'Seguir viagem com o agradecimento de Ferro', fim: true }
      ]
    },
    elfo: {
      txt: 'Vocês arrastam Sereth para baixo das árvores verdes com um virote batendo no tronco ao lado. Os arqueiros da Seiva descem das copas sem ruído e o levam. Um deles, de rosto liso e olhos muito velhos, inclina a cabeça para {voces}. — Os anos dele são longos. Vocês acabam de guardar trezentos. — No meio da cinza, o soldado de Ferro chama pela mãe.',
      fx: [{ xp: 75 }, { rep: 'vida', v: 1 }, { rep: 'ferro', v: -1 }],
      op: [
        { t: 'Voltar à faixa pelo soldado de Ferro', teste: { per: 'acrobacia', cd: 16 }, ok: 'ambos', falha: 'fogo_cruzado' },
        { t: 'Seguir viagem com o silêncio da Seiva', fim: true }
      ]
    },
    ambos: {
      txt: [
        'No fim, os dois estão fora da faixa, cada um do seu lado, enfaixados por {voces}. Por um tempo que ninguém conta, nenhuma flecha e nenhum virote cruza a cinza. Os arqueiros olham as trincheiras. As trincheiras olham os arqueiros.',
        'Eckart Molde, encostado num saco de terra, levanta a mão para o lado verde. Do alto de um galho, alguém levanta a mão de volta. Depois o sargento grita uma ordem, e a guerra volta, como volta sempre.'
      ],
      fx: [{ xp: 150 }, { rep: 'povo', v: 1 }, { flag: 'l_bosque_partido_ambos' }],
      op: [
        { t: 'Ir embora enquanto a trégua de um minuto dura', fim: true },
        { t: 'Ficar para ver se alguém atira primeiro', fim: true }
      ]
    },
    fogo_cruzado: {
      txt: 'Uma flecha e um virote cruzam a faixa ao mesmo tempo, vindos dos dois lados, e os dois lados acertam. Na Planície ninguém atira em quem fica parado no meio: atira em quem se mexe. Vocês estão no meio da cinza, sangrando, com dois feridos e tempo para um.',
      fx: [{ dano: '2d6', t: 'perf', em: 'todos' }],
      op: [
        { t: 'Arrastar o soldado de Ferro para a trincheira', ir: 'ferro' },
        { t: 'Arrastar o elfo para as árvores', ir: 'elfo' },
        { t: 'Recuar e deixar os dois na cinza', fx: [{ rep: 'povo', v: -1 }], fim: true }
      ]
    }
  }
});
C.rumor({ reg: ['planicie_rubra', 'aelvarin'], txt: 'Na borda da floresta, a leste do Campo das Mil Espadas, há um bosque queimado pela metade, preto de um lado e verde do outro. No meio, uma faixa de cinza onde ninguém entra. Quem cai ali fica, e os dois lados olham.', descobre: 'm2_bosque_partido' });

/* ======================================================================
   VILA DAS MÃES DE LANÇA (Planície Rubra) — missão A Dispensa de Afonso
   ====================================================================== */
C.pnj('l_maes_lanca_guiomar', { n: 'Guiomar Estaca', desc: 'Mãe de lança da vila do mesmo nome. Achou o filho Afonso entre os mortos que voltam para a linha, na terceira fila.' });
C.pnj('l_maes_lanca_dirk', { n: 'Dirk Vorn', desc: 'Par de Afonso Estaca. Correu quando a linha de Ferro quebrou na Várzea do Gado e se alista toda temporada de um lado diferente.' });

C.missao('l_m_maes_lanca', {
  n: 'A Dispensa de Afonso', tipo: 'secundaria', reg: 'planicie_rubra', nv: 4, grupo: 'qualquer',
  desc: 'Na Vila das Mães de Lança, Guiomar Estaca achou o filho morto entre os que voltam para a linha. Só o par dele pode dar a dispensa, e o par está vivo, em outra fila.',
  etapas: ['Ir com Guiomar à beira do campo ao amanhecer e ver a linha com os próprios olhos.', 'Achar Dirk Vorn, o par de Afonso, na Mesa dos Alistados.', 'Voltar à beira do campo ao amanhecer para dar a dispensa a Afonso.']
});

C.chegada('m2_maes_lanca', { cena: 'l_maes_lanca', uma: 1 });
C.cena('l_maes_lanca', {
  t: 'Os Lenços Brancos',
  nos: {
    ini: {
      txt: [
        'A Vila das Mães de Lança é uma aldeia de casas baixas de taipa vermelha onde não se vê um homem entre os quinze e os cinquenta anos. Há velhos, meninos e mulheres. Em cada porta, um lenço branco pendurado num prego, lavado e passado, pronto para a manhã.',
        'Na porta da taverna, uma mulher de uns cinquenta anos dobra um lenço em quatro, desdobra, dobra de novo. Chama-se Guiomar Estaca. — Achei o meu ontem — diz a {voces}, como quem conta do tempo. — O Afonso. Na terceira fila, com a lança torta. Chamei, e ele não virou. Eles nunca viram.'
      ],
      fx: [{ flag: 'l_c_maes_lanca' }],
      op: [
        { t: 'Perguntar o que ela precisa', ir: 'precisa' },
        { t: 'Perguntar às outras mães por que vão todo dia à beira do campo', ir: 'outras' },
        { t: 'Deixar uma moeda no lenço dela e seguir viagem', fx: [{ ouro: -1 }], fim: true }
      ]
    },
    outras: {
      txt: [
        'Uma velha de lenço na cabeça responde sem parar de descascar cebola. — Porque um dia um deles vira. Aconteceu com a Sancha, faz onze anos. O filho virou o rosto, olhou para ela e voltou a marchar. Ela vai lá até hoje.',
        '— O que solta morto de farda é a dispensa — diz outra. — Dita pelo capitão ou pelo par, no ouvido, com a fita cortada. Os nossos quase nunca têm par vivo. A Guiomar tem. É por isso que ela está assim.'
      ],
      op: [
        { t: 'Voltar a Guiomar e perguntar pelo par do filho', ir: 'precisa' },
        { t: 'Ir embora antes do amanhecer', fim: true }
      ]
    },
    precisa: {
      txt: [
        'Guiomar para de dobrar o lenço. — O Afonso tinha par. Dirk Vorn, filho da costureira, o menino que ele levou para a companhia. Os dois trocaram as facas na frente de todo mundo. Na Várzea do Gado a linha de Ferro quebrou, e o Dirk voltou sozinho, e foi embora sem passar aqui.',
        '— Dizem que ele se alista toda temporada na Mesa dos Alistados, cada vez de um lado. — Ela olha para a estrada. — Se o Dirk disser a palavra no ouvido dele, o meu filho deita. Eu só quero que ele deite.'
      ],
      op: [
        { t: 'Prometer ir com ela ver a linha ao amanhecer e trazer o par de Afonso', fx: [{ missao: 'l_m_maes_lanca', etapa: 0 }], ir: 'aceito' },
        { t: 'Dizer que não podem fazer isso por ela', fim: true }
      ]
    },
    aceito: {
      txt: 'Guiomar não agradece. Pendura o lenço no prego da porta, alisa as dobras e diz: — Amanhã, quando bater o sino de lata da praça. Vocês veem com os próprios olhos. Depois a gente fala do Dirk.',
      op: [
        { t: 'Dormir no Lenço Branco e esperar o sino', fim: true },
        { t: 'Sair e voltar ao amanhecer', fim: true }
      ]
    }
  }
});
C.acao('m2_maes_lanca', { t: 'Sentar com Guiomar Estaca na porta da taverna', cena: 'l_maes_lanca_retomar', se: [{ flag: 'l_c_maes_lanca' }, { missao: 'l_m_maes_lanca', estado: 'nova' }], missao: 'l_m_maes_lanca', ico: 'fala' });
C.cena('l_maes_lanca_retomar', {
  t: 'A Porta da Taverna',
  nos: {
    ini: {
      txt: 'Guiomar Estaca continua na porta do Lenço Branco, dobrando o mesmo lenço. — O Afonso passou de novo hoje — diz. — Terceira fila. A lança cada vez mais torta.',
      op: [
        { t: 'Prometer ir com ela ver a linha e trazer o par de Afonso', fx: [{ missao: 'l_m_maes_lanca', etapa: 0 }], fim: true },
        { t: 'Sentar um pouco com ela, em silêncio, e ir embora', fim: true }
      ]
    }
  }
});

C.acao('m2_maes_lanca', { t: 'Ir com Guiomar à beira do campo ao amanhecer', cena: 'l_maes_lanca_linha', se: { missao: 'l_m_maes_lanca', etapa: 0 }, missao: 'l_m_maes_lanca', ico: 'caveira' });
C.cena('l_maes_lanca_linha', {
  t: 'A Linha ao Amanhecer',
  nos: {
    ini: {
      txt: [
        'O sino de lata bate três vezes, e as mães saem de casa com os lenços na mão. Na beira do campo, a terra vermelha se mexe. Os mortos da noite se levantam das covas rasas, sacodem a terra das fardas, pegam as lanças e entram em forma, em filas, sem uma palavra de comando. Depois marcham para o norte, para a linha.',
        'As mães chamam nomes, cada uma o seu, de lenço erguido. Nenhum morto vira. Na terceira fila, um rapaz de lança torta e fita de companhia no braço passa a cinco passos de Guiomar. Ela chama: — Afonso. — Ele não vira.'
      ],
      op: [
        { t: 'Entrar na fila e segurar Afonso pelo braço', luta: { inim: [['esqueleto', 3], ['sepulcral', 1]], ok: 'depois', fuga: 'depois', titulo: 'A terceira fila' } },
        { t: 'Ficar ao lado de Guiomar e olhar a linha passar', ir: 'olhar' }
      ]
    },
    depois: {
      txt: 'Quando a fila se recompõe, Afonso está de pé de novo, lança na mão, e segue marchando com os outros, como se nada tivesse acontecido. Amanhã vai levantar de novo. Guiomar põe a mão no braço de quem tentou. — Não adianta força. Só a palavra, e só da boca certa. Achem o Dirk.',
      fx: [{ missao: 'l_m_maes_lanca', etapa: 1 }, { xp: 50 }],
      op: [
        { t: 'Partir para a Mesa dos Alistados', fim: true },
        { t: 'Esperar a linha sumir no horizonte com as mães', fim: true }
      ]
    },
    olhar: {
      txt: 'A linha passa inteira, fila após fila, e some na poeira vermelha do norte. As mães voltam para casa com os lenços dobrados. Guiomar fica até o fim. — Vocês viram — diz. — Ele não vira para mim. Talvez vire para o par. Achem o Dirk na Mesa dos Alistados. Ele está sempre numa fila.',
      fx: [{ missao: 'l_m_maes_lanca', etapa: 1 }],
      op: [
        { t: 'Partir para a Mesa dos Alistados', fim: true },
        { t: 'Ajudar as mães a recolher os lenços', fim: true }
      ]
    }
  }
});

C.acao('m2_recrutamento', { t: 'Procurar Dirk Vorn nas filas da Mesa dos Alistados', cena: 'l_maes_lanca_dirk', se: { missao: 'l_m_maes_lanca', etapa: 1 }, missao: 'l_m_maes_lanca', ico: 'fala' });
C.cena('l_maes_lanca_dirk', {
  t: 'O Par que Voltou Sozinho',
  nos: {
    ini: {
      txt: [
        'Dirk Vorn está na fila da Seiva nesta temporada, com uma fita verde nova no braço e a faca de outro homem no cinto: a faca de Afonso, trocada no dia em que viraram par. Tem vinte e dois anos e o rosto de quem dorme de bota.',
        'Quando ouve o nome de Guiomar, ele não olha para {voces}. — Eu corri — diz. — Na Várzea do Gado, quando a linha de Ferro quebrou, eu corri, e o Afonso ficou de pé. Par que corre não tem dispensa para dar. Se eu chegar perto dele, ele me leva para a linha junto.'
      ],
      op: [
        { t: '[Persuasão] Dizer a ele que a dispensa não é para ele, é para a mãe', teste: { per: 'persuasao', cd: 14 }, ok: 'aceita', falha: 'recusa' },
        { t: '[Intimidação] Arrancar a fita verde do braço dele: par é par até o fim', teste: { per: 'intimidacao', cd: 14 }, ok: 'aceita', falha: 'briga' },
        { t: 'Pagar o soldo adiantado que ele perderia se faltasse à Seiva (10 po)', se: { ouro: 10 }, mostrar: 'Falta dinheiro.', fx: [{ ouro: -10 }], ir: 'aceita' }
      ]
    },
    recusa: {
      txt: 'Dirk dá um passo para a frente na fila. Faltam dois para a mesa. — Digam a ela que eu morri também — pede. — É quase verdade.',
      op: [
        { t: 'Segurar Dirk pelo ombro antes que ele assine', ir: 'briga' },
        { t: 'Deixá-lo assinar e voltar à vila sem ele', fx: [{ missao: 'l_m_maes_lanca', etapa: 2 }, { flag: 'l_maes_lanca_sem_dirk' }], fim: true }
      ]
    },
    briga: {
      txt: 'A fila da Seiva é a companhia nova de Dirk, e companhia na Planície não deixa ninguém arrancar um alistado da fila. Quatro mercenários de fita verde saem do lugar com as facas na mão. — Ele é nosso nesta temporada — diz o mais velho. — Contrato é contrato.',
      op: [
        { t: 'Lutar pelo par de Afonso', luta: { inim: [['bandido', 3], ['capitao_bandido', 1]], ok: 'aceita', fuga: 'recusa', titulo: 'A fila da Seiva' } },
        { t: 'Baixar as armas e deixar Dirk na fila', fx: [{ missao: 'l_m_maes_lanca', etapa: 2 }, { flag: 'l_maes_lanca_sem_dirk' }], fim: true }
      ]
    },
    aceita: {
      txt: 'Dirk tira a fita verde do braço, devagar, e a deixa em cima da mesa dos alistados. O mordomo da Seiva risca o nome dele sem levantar os olhos. — Amanhã cedo — diz Dirk. — Antes que eu mude de ideia. — Ele põe a mão na faca de Afonso, no cinto, como quem confere se ainda está ali.',
      fx: [{ missao: 'l_m_maes_lanca', etapa: 2 }, { flag: 'l_maes_lanca_dirk' }, { xp: 75 }],
      op: [
        { t: 'Levar Dirk à Vila das Mães de Lança', fim: true },
        { t: 'Pagar a ele um vinho barato pelo caminho (1 po)', fx: [{ ouro: -1 }], fim: true }
      ]
    }
  }
});

C.acao('m2_maes_lanca', { t: 'Ir à beira do campo ao amanhecer para a dispensa de Afonso', cena: 'l_maes_lanca_dispensa', se: { missao: 'l_m_maes_lanca', etapa: 2 }, missao: 'l_m_maes_lanca', ico: 'mao' });
C.cena('l_maes_lanca_dispensa', {
  t: 'Dispensado',
  nos: {
    ini: {
      txt: [
        'O sino de lata bate três vezes. A terra vermelha se mexe, os mortos levantam, entram em forma e marcham. Guiomar está na beira do campo com o lenço na mão. Na terceira fila, a lança torta.',
        'A linha não ataca quem anda com ela. Ataca quem fica no caminho.'
      ],
      extra: [
        { se: { flag: 'l_maes_lanca_dirk' }, txt: 'Dirk Vorn está ao lado de {voces}, com a faca de Afonso na mão e a cara branca.' },
        { se: { flag: 'l_maes_lanca_sem_dirk' }, txt: 'Dirk não veio. Guiomar não pergunta por ele.' }
      ],
      op: [
        { t: 'Entrar na linha com Dirk no meio do grupo, no passo dos mortos', se: { flag: 'l_maes_lanca_dirk' }, teste: { per: 'atletismo', cd: 13, quem: 'grupo' }, ok: 'dispensa', falha: 'dispensa', falhaFx: [{ dano: '2d6', t: 'perf', em: 'todos' }] },
        { t: 'Um de vocês corta a fita de Afonso e diz a dispensa, como se fosse o par', se: { flag: 'l_maes_lanca_sem_dirk' }, teste: { per: 'religiao', cd: 15 }, ok: 'outro', falha: 'nada' },
        { t: 'Deixar Guiomar entrar na linha e dizer ela mesma a palavra', ir: 'mae' },
        { t: 'Desistir e voltar para a vila', fx: [{ missao: 'l_m_maes_lanca', fim: 'falhou' }], fim: true }
      ]
    },
    dispensa: {
      txt: [
        'Dirk alcança Afonso na terceira fila e anda ao lado dele, no mesmo passo, como andavam. Põe a boca perto do ouvido do amigo e diz a palavra, uma vez, baixo: — Dispensado. — Depois corta a fita da companhia com a faca de Afonso.',
        'Afonso para. A fila se abre em volta dele e segue marchando. Ele dobra os joelhos, deita na terra vermelha de lado, e não levanta mais. Guiomar chega correndo, de lenço na mão, e o estende sobre o rosto do filho. Dirk entrega a ela a fita cortada e a faca. Ela aceita as duas.'
      ],
      fx: [{ missao: 'l_m_maes_lanca', fim: 'concluida' }, { xp: 400 }, { ouro: 40 }, { rep: 'povo', v: 2 }, { flag: 'l_maes_lanca_afonso_deitou' }],
      op: [
        { t: 'Ajudar Guiomar a enterrar o filho de boca cheia', fim: true },
        { t: 'Ficar com Dirk enquanto ele olha a linha ir embora', fim: true },
        { t: 'Partir antes que as outras mães peçam o mesmo', fim: true }
      ]
    },
    outro: {
      txt: 'A palavra sai certa, e a fita cai cortada, mas a boca não é a do par. Afonso para, dobra os joelhos e fica ali, ajoelhado na beira do campo, de lança no chão, olhando para a vila. Não volta mais para a linha. Também não deita. Guiomar senta ao lado dele, e as outras mães, ao voltar, trazem para ela um banquinho.',
      fx: [{ missao: 'l_m_maes_lanca', fim: 'concluida' }, { xp: 300 }, { rep: 'povo', v: 1 }, { flag: 'l_maes_lanca_afonso_ajoelhado' }],
      op: [
        { t: 'Deixar Guiomar com o filho', fim: true },
        { t: 'Prometer voltar com Dirk um dia', fim: true }
      ]
    },
    nada: {
      txt: 'A palavra sai, mas não pega. Afonso continua andando, no mesmo passo, e a fila o leva embora para o norte. Guiomar dobra o lenço em quatro. — Amanhã ele levanta de novo — diz. — E depois de amanhã. Eu sei esperar.',
      fx: [{ missao: 'l_m_maes_lanca', fim: 'falhou' }],
      op: [
        { t: 'Ficar com ela até a linha sumir', fim: true },
        { t: 'Ir embora sem dizer nada', fim: true }
      ]
    },
    mae: {
      txt: [
        'Guiomar entra na linha sem medo, porque mãe de lança não tem mais medo de morto. Anda ao lado do filho, no passo dele, e diz no ouvido dele a palavra que não é dela: — Dispensado.',
        'Pela primeira vez, Afonso vira o rosto. Olha para a mãe por um instante, de olhos secos e opacos. Depois volta a olhar para a frente e segue marchando. Guiomar fica parada no meio do campo, com a linha passando por ela dos dois lados. — Ele virou — diz, quando vocês a alcançam. — Ele nunca tinha virado.'
      ],
      fx: [{ missao: 'l_m_maes_lanca', fim: 'falhou' }, { xp: 150 }, { flag: 'l_maes_lanca_virou' }],
      op: [
        { t: 'Levar Guiomar de volta para a vila', fim: true },
        { t: 'Dizer a ela que é mais do que a Sancha teve', fim: true }
      ]
    }
  }
});
C.rumor({ reg: 'planicie_rubra', txt: 'Na Vila das Mães de Lança, perto da Ponte Partida, não há homem entre quinze e cinquenta anos. Toda manhã as mães vão à beira do campo com lenços brancos, procurando os filhos entre os mortos que voltam para a linha.', descobre: 'm2_maes_lanca' });

/* ======================================================================
   TUMBA DO PRIMEIRO SOLDADO (Planície Rubra)
   ====================================================================== */
C.pnj('l_tumba_soldado_mecia', { n: 'Capitã Mécia Dael', desc: 'Capitã de companhia e leitora de livros velhos. Acha que achou a palavra de recuar da primeira geração da guerra.' });
C.pnj('l_tumba_soldado_fernao', { n: 'Fernão Boca-Torta', desc: 'Capanga de um pagador imperial. Ganha por cabeça, e a guerra é o ofício dele.' });

C.chegada('m2_tumba_soldado', { cena: 'l_tumba_soldado', uma: 1 });
C.cena('l_tumba_soldado', {
  t: 'A Ordem de Recuar',
  nos: {
    ini: {
      txt: [
        'O monte de terra vermelha é baixo e largo, e em cima dele, de pé, está um homem de armadura de couro fervido de um modelo que ninguém fabrica há quatro gerações, apoiado numa lança. A pele dele é couro, os olhos são dois furos. Em volta do monte há fitas de companhias, moedas, dentes de leite, botas velhas: oferendas. Ninguém pede nada a ele. Só deixam.',
        'Ao pé do monte, uma mulher de casaco de capitã folheia um livro de capa podre. — Capitã Mécia Dael — apresenta-se, sem tirar os olhos da página. — Ele é o primeiro que caiu. Levantou na manhã seguinte e voltou para o posto, e espera a ordem de recuar. Ninguém vivo sabe dá-la, porque ninguém mais recua. Achei a palavra num livro de ordens da primeira geração. Vou ler esta noite.',
        'A vinte passos, dois homens de chapéu largo comem linguiça encostados num cavalo e não tiram os olhos dela.'
      ],
      fx: [{ flag: 'l_c_tumba_soldado' }],
      op: [
        { t: 'Ficar ao lado de Mécia quando ela ler a ordem', ir: 'leitura' },
        { t: 'Perguntar aos dois homens do cavalo o que querem', ir: 'capangas' },
        { t: 'Deixar a capitã com o morto dela', fim: true }
      ]
    },
    capangas: {
      txt: 'O mais velho limpa a boca com as costas da mão. Chama-se Fernão Boca-Torta, e a boca é mesmo torta. — Um pagador do Meio-Caminho paga bem a quem levar a capitã e o livro para longe antes da noite. Dizem as velhas que, no dia em que o Primeiro recuar, a linha toda recua junto. — Ele ri. — Eu não acredito. Mas o pagador não quer saber de lenda que custa dinheiro. A guerra é ofício.',
      op: [
        { t: 'Aceitar o dinheiro e ajudar a levar o livro (25 po)', fx: [{ ouro: 25 }, { trevas: 1, em: 'lider' }], ir: 'vendido' },
        { t: '[Intimidação] Mandar os dois embora', teste: { per: 'intimidacao', cd: 13 }, ok: 'leitura', falha: 'briga' },
        { t: 'Voltar para perto de Mécia sem responder', ir: 'leitura' }
      ]
    },
    briga: {
      txt: 'Fernão assobia, e mais dois homens saem de trás do monte, de besta na mão. — Então é com vocês também — diz ele, com pena sincera. — Paciência. Paga igual.',
      op: [
        { t: 'Lutar pela capitã e pelo livro', luta: { inim: [['bandido', 3], ['capitao_bandido', 1]], ok: 'leitura', titulo: 'Ao pé da tumba' } },
        { t: 'Entregar o livro para evitar sangue', fx: [{ trevas: 1, em: 'lider' }], ir: 'vendido' }
      ]
    },
    leitura: {
      txt: [
        'De noite, Mécia sobe até a metade do monte, abre o livro e lê, com a voz rouca, uma palavra numa língua que ninguém fala mais, uma palavra de quatro sílabas que soa como pedra caindo em poço. O homem de couro não se mexe.',
        'Ela lê de novo. Nada. — A pronúncia — murmura. — Ninguém sabe mais como se dizia.'
      ],
      op: [
        { t: '[História] Ajudá-la com a pronúncia antiga das ordens de campo', teste: { per: 'historia', cd: 14 }, ok: 'recua', falha: 'sem_ordem' },
        { t: 'Gritar a palavra junto com ela, com voz de capitão', teste: { per: 'intimidacao', cd: 15 }, ok: 'recua', falha: 'sem_ordem' },
        { t: 'Deixar que ela tente sozinha até o amanhecer', ir: 'sem_ordem' }
      ]
    },
    recua: {
      txt: [
        'A palavra sai certa. O homem de couro levanta a cabeça devagar, como quem acorda de um cochilo de quatro gerações. Baixa a lança, vira-se, desce o monte pelo outro lado e começa a andar para o leste, um passo de cada vez, para fora da Planície. Não olha para trás.',
        'Nada mais acontece. A guerra continua. Os tambores que ninguém toca continuam tocando. Mas, dias depois, nas tendas do Acampamento Rubro, conta-se que naquela noite a linha ficou uma lança mais curta. Ninguém soube dizer de que lado.'
      ],
      fx: [{ xp: 150 }, { rep: 'povo', v: 1 }, { flag: 'l_tumba_soldado_recuou' }],
      op: [
        { t: 'Ver o Primeiro sumir no escuro', fim: true },
        { t: 'Deixar uma oferenda no monte vazio', fx: [{ ouro: -1 }], fim: true }
      ]
    },
    sem_ordem: {
      txt: 'O amanhecer chega, e o homem de couro continua de pé, apoiado na lança, olhando para o mesmo ponto do horizonte. Mécia fecha o livro com cuidado. — Ou a palavra está errada — diz —, ou ele não quer. Às vezes acho que eles não querem. — Ela guarda o livro no casaco e vai embora para o Acampamento Rubro.',
      fx: [{ xp: 50 }],
      op: [
        { t: 'Ficar mais um pouco ao pé do monte', fim: true },
        { t: 'Seguir viagem', fim: true }
      ]
    },
    vendido: {
      txt: 'Fernão põe o livro debaixo do braço e Mécia na garupa do cavalo, amarrada, com a delicadeza de quem já fez aquilo muitas vezes. Ela cospe no chão diante de {voces} e não diz nada. No alto do monte, o Primeiro continua esperando a ordem, de lança na mão.',
      fx: [{ flag: 'l_tumba_soldado_vendido' }],
      op: [
        { t: 'Contar as moedas e seguir viagem', fim: true },
        { t: 'Não olhar para o monte ao passar', fim: true }
      ]
    }
  }
});
C.rumor({ reg: ['planicie_rubra', 'terra_magra'], txt: 'Perto da Estalagem do Meio-Caminho, o primeiro soldado da guerra ainda está de pé em cima da própria cova, de lança na mão, esperando a ordem de recuar. Ninguém vivo sabe dar essa ordem.', descobre: 'm2_tumba_soldado' });

/* ======================================================================
   NINHO DOS ÓRFÃOS (Planície Rubra)
   ====================================================================== */
C.pnj('l_ninho_orfaos_saskia', { n: 'Saskia Lança-Curta', desc: 'Chefe do Ninho dos Órfãos, catorze anos. Tem trinta bocas, uma lei e um cemitério onde ninguém é enterrado de qualquer jeito.' });
C.pnj('l_ninho_orfaos_joost', { n: 'Joost Mours', desc: 'Comprador de carregadores de lança para as companhias. Paga em farinha e fala com as crianças como se fala com cavalos.' });

C.chegada('m2_ninho_orfaos', { cena: 'l_ninho_orfaos', uma: 1 });
C.cena('l_ninho_orfaos', {
  t: 'A Lei do Ninho',
  nos: {
    ini: {
      txt: [
        'O Ninho é o que sobrou de um forte de madeira, com a paliçada remendada a corda e um portão feito de duas portas de casa diferentes. Em cima da paliçada, seis crianças de funda na mão acompanham {voces} com os olhos. A mais nova não tem mais de oito anos. A pedra dela é a maior.',
        'Na porta, uma tábua pintada a carvão: ADULTO SÓ ENTRA SEM ARMA. AQUI NINGUÉM VENDE DENTE. AQUI TODO MORTO GANHA A DISPENSA. Lá dentro, entre barracas de lona, dá para ver um cemitério pequeno e caprichado, cada cova com a sua espada fincada e uma fita cortada amarrada no punho.'
      ],
      fx: [{ flag: 'l_c_ninho_orfaos' }],
      op: [
        { t: 'Entregar as armas no portão, como manda a tábua, e entrar', fx: [{ flag: 'l_ninho_orfaos_armas' }], ir: 'negocio' },
        { t: 'Ficar do lado de fora e seguir viagem', fim: true }
      ]
    },
    negocio: {
      txt: [
        'Lá dentro, numa mesa de caixotes, uma menina de catorze anos de cabelo curto e cicatriz na sobrancelha negocia com um homem de colete de couro. Ela é Saskia Lança-Curta, a chefe. Ele é Joost Mours, comprador de carregadores para as companhias. Trinta crianças escutam em silêncio, de longe, sem fingir que não escutam.',
        '— Dois sacos de farinha por menino de doze para cima — diz Joost, paciente. — O inverno vem aí. — Saskia não pisca. — Eu tenho trinta bocas e farinha para doze dias. — Ela olha para {voces}, mede, calcula. — Se os adultos vieram para ajudar, ajudem. Se vieram para olhar, olhem calados.'
      ],
      op: [
        { t: 'Comprar a farinha do inverno no lugar de Joost (30 po)', se: { ouro: 30 }, mostrar: 'Faltam trinta peças.', fx: [{ ouro: -30 }], ir: 'farinha' },
        { t: '[Intimidação] Mandar Joost sair do Ninho', teste: { per: 'intimidacao', cd: 14 }, ok: 'expulso', falha: 'capangas' },
        { t: '[Persuasão] Ajudar Saskia a arrancar um preço melhor', teste: { per: 'persuasao', cd: 13 }, ok: 'acordo', falha: 'acordo_ruim' },
        { t: 'Olhar calado: a lei do Ninho é deles', ir: 'acordo_ruim' }
      ]
    },
    farinha: {
      txt: 'As crianças não gritam: o Ninho aprendeu a comemorar em silêncio, como as companhias antes de batalha. Saskia aperta a mão de {lider} com a força de quem fecha contrato. — O Ninho paga o que deve. — Ela tira do pescoço um dente de leite num cordão e o põe na mão de {lider}. — Esse ninguém vende. — Joost dá de ombros, sem rancor, e vai procurar outro forte.',
      fx: [{ xp: 100 }, { rep: 'povo', v: 2 }, { flag: 'l_ninho_orfaos_farinha' }],
      op: [
        { t: 'Ajudar a carregar os sacos para dentro', fim: true },
        { t: 'Pedir para ver o cemitério antes de partir', fim: true }
      ]
    },
    capangas: {
      txt: 'Joost se levanta sem pressa. Do portão entram três homens grandes de cassetete, que estavam esperando do lado de fora. — Ninguém expulsa comprador de contrato honesto — diz ele. As armas de {voces} estão no portão, com as crianças. Saskia assobia, e três meninos jogam as armas de volta por cima das cabeças.',
      op: [
        { t: 'Pegar as armas no ar e lutar', luta: { inim: [['srd_bruto', 2], ['bandido', 1]], ok: 'expulso', titulo: 'O pátio do Ninho' } },
        { t: 'Baixar a cabeça e pedir desculpa a Saskia', ir: 'acordo_ruim' }
      ]
    },
    expulso: {
      txt: 'Joost sai pelo portão sem olhar para trás, com os homens dele. Saskia senta de novo na mesa de caixotes e conta a farinha que tem, em voz alta, para todos ouvirem. — Doze dias — repete. — Fome a gente conhece. — Depois olha para {voces}. — Vocês tiraram o comprador. Agora o inverno é um pouco de vocês também.',
      fx: [{ xp: 75 }, { rep: 'povo', v: 1 }, { flag: 'l_ninho_orfaos_joost_expulso' }],
      op: [
        { t: 'Deixar o que puderem de comida (5 po)', se: { ouro: 5 }, fx: [{ ouro: -5 }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Prometer voltar antes da neve', fim: true },
        { t: 'Ir embora sem prometer nada', fim: true }
      ]
    },
    acordo: {
      txt: 'Com {voces} ao lado, Saskia arranca três sacos por menino, e só dos que têm catorze ou mais e querem ir. Dois levantam a mão. Joost suspira, paga, e os dois saem com ele levando lanças maiores do que eles, olhando para trás uma vez só. Saskia escreve o nome deles numa tábua, ao lado de uma fileira de nomes riscados.',
      fx: [{ xp: 75 }, { flag: 'l_ninho_orfaos_acordo' }],
      op: [
        { t: 'Perguntar o que são os nomes riscados', fim: true },
        { t: 'Desejar "boca cheia" aos dois que partem', fim: true }
      ]
    },
    acordo_ruim: {
      txt: 'Saskia fecha negócio do jeito que dá: quatro meninos, dois sacos cada um. Os quatro saem com Joost em fila, de cabeça erguida, porque no Ninho ninguém chora na frente dos menores. Saskia fica olhando o portão depois que ele fecha. — Eles vão voltar — diz, para ninguém. — Ou vão para o cemitério. Aqui. Com dispensa.',
      fx: [{ flag: 'l_ninho_orfaos_vendidos' }],
      op: [
        { t: 'Ir embora sem olhar para o portão', fim: true },
        { t: 'Ficar para a sopa da noite, se ela deixar', fim: true }
      ]
    }
  }
});
C.rumor({ reg: ['planicie_rubra', 'terra_magra'], txt: 'As crianças sem pais da Planície vivem num forte de madeira perto do Meio-Caminho, com chefe, lei e cemitério próprios. Adulto só entra sem arma, e lá ninguém vende dente.', descobre: 'm2_ninho_orfaos' });

/* ======================================================================
   PÂNTANO DE SANGUE (Planície Rubra)
   ====================================================================== */
C.pnj('l_pantano_sangue_soeiro', { n: 'Cabo Soeiro Rosk', desc: 'Cabo da Companhia da Fita Preta. Escorregou na lama vermelha e viu o que mora embaixo.' });
C.pnj('l_pantano_sangue_mor', { n: 'Mor Dente-Fino', desc: 'Par de Soeiro na Companhia da Fita Preta. Segura a corda dele com as duas mãos e não tem ordem para puxar.' });

C.chegada('m2_pantano_sangue', { cena: 'l_pantano_sangue', uma: 1 });
C.cena('l_pantano_sangue', {
  t: 'A Lama que Puxa',
  nos: {
    ini: {
      txt: [
        'A baixada é uma lama vermelha e quente que borbulha devagar, como um caldo esquecido no fogo, e cheira a ferro e a carne passada. Na beira, uma companhia de mercenários de fita preta no braço parou a marcha. Um deles, o cabo Soeiro Rosk, está afundado até a cintura, a dez passos da margem, segurando uma corda.',
        'Na outra ponta da corda está a par dele, Mor Dente-Fino, com os dois pés fincados no chão firme e os braços tremendo. O capitão da companhia não deixa ninguém ajudar. — Quem cai ali não volta para a linha — diz, alto, para a companhia toda. — Volta outra coisa. Solta a corda, Mor. É ordem.',
        'Mor não solta. Soeiro afunda um palmo.'
      ],
      fx: [{ flag: 'l_c_pantano_sangue' }],
      op: [
        { t: 'Pegar a corda junto com Mor e puxar', teste: { atr: 'for', cd: 14, quem: 'melhor' }, ok: 'salvo', falha: 'puxado' },
        { t: '[Sobrevivência] Procurar pedras firmes na lama para chegar até ele', teste: { per: 'sobrevivencia', cd: 13 }, ok: 'salvo', falha: 'puxado' },
        { t: 'Cortar a corda, como manda o capitão', fx: [{ trevas: 1, em: 'lider' }], ir: 'cortada' }
      ]
    },
    puxado: {
      txt: 'A lama segura. Alguma coisa embaixo agarra o tornozelo de {ator}, uma mão, depois outra, mãos de dedos sem unha, quentes como a lama. A superfície se abre em volta de Soeiro, e coisas vermelhas sobem dela, devagar, com fardas podres de dois exércitos diferentes.',
      op: [
        { t: 'Lutar com o que sobe da lama', luta: { inim: [['carnical', 2], ['zumbi_peste', 1]], ok: 'salvo', fuga: 'cortada', titulo: 'O fundo do Pântano' } },
        { t: 'Soltar a corda e se salvar', ir: 'cortada' }
      ]
    },
    salvo: {
      txt: [
        'Soeiro sai da lama como um bezerro de parto, vermelho da cabeça aos pés, e fica de quatro na margem, vomitando lama quente. Mor o abraça sem se importar com o cheiro. O capitão olha para {voces} e não diz nada, o que na Planície é um agradecimento.',
        'Quando consegue falar, Soeiro diz uma frase só, para quem estiver perto: — Tem outra linha lá embaixo. Em formação. Esperando.'
      ],
      fx: [{ xp: 100 }, { ouro: 10 }, { rep: 'povo', v: 1 }, { flag: 'l_pantano_sangue_soeiro' }],
      op: [
        { t: 'Perguntar a ele esperando o quê', fim: true },
        { t: 'Lavar a lama das mãos e seguir viagem', fim: true }
      ]
    },
    cortada: {
      txt: 'A corda solta, e Soeiro afunda sem gritar, com os olhos abertos para a par. A lama fecha por cima dele com um estalo gordo, e duas bolhas sobem depois. Mor fica de joelhos na margem, com a ponta cortada da corda na mão, e chora alto, como se chora na Planície, sem que ninguém anote.',
      fx: [{ flag: 'l_pantano_sangue_afundou' }],
      op: [
        { t: 'Ficar ao lado de Mor até a companhia seguir marcha', fim: true },
        { t: 'Ir embora antes que a lama devolva alguma coisa', fim: true }
      ]
    }
  }
});
C.rumor({ reg: 'planicie_rubra', txt: 'Entre o Acampamento Rubro e o Campo das Mil Espadas há uma baixada de lama vermelha e quente que os soldados dos dois lados contornam, mesmo em carga. Quem cai ali não volta para a linha na manhã seguinte. Volta outra coisa.', descobre: 'm2_pantano_sangue' });

/* ======================================================================
   BANCA DAS ORELHAS (Planície Rubra)
   ====================================================================== */
C.pnj('l_banca_orelhas_vasco', { n: 'Pagador Vasco Sangria', desc: 'Pagador da Banca das Orelhas. Diz que orelha é prova mais honesta que dente, porque dente cai sozinho.' });
C.pnj('l_banca_orelhas_hanno', { n: 'Hanno Mão-Leve', desc: 'Mercenário sem companhia que traz orelhas pontudas frescas demais para terem vindo do campo.' });

C.chegada('m2_banca_orelhas', { cena: 'l_banca_orelhas', uma: 1 });
C.cena('l_banca_orelhas', {
  t: 'Orelha Pontuda Vale o Dobro',
  nos: {
    ini: {
      txt: [
        'A tenda do pagador tem uma balança de pratos, uma faca fina, um livro e uma tábua pregada no poste: ORELHA REDONDA, UMA PRATA. ORELHA PONTUDA, DUAS. NADA DE DENTE. O pagador, Vasco Sangria, é um homem pequeno de óculos de vidro grosso que trata cada orelha como um ourives trata uma pedra.',
        '— A Companhia do Alicate paga por dente — explica, sem que ninguém peça. — Dente cai sozinho, de velho, de pancada, de fome. Orelha, não. Orelha é prova honesta. — Ele corta uma fatia fina da orelha que tem na mão e olha a cor do corte. — E tem de ser fresca.',
        'Na frente de {voces}, um mercenário de dedos compridos despeja na balança um saco de orelhas pontudas, dezenas, ainda mornas. Vasco confere três com a faca, assobia e começa a contar prata.'
      ],
      fx: [{ flag: 'l_c_banca_orelhas' }],
      op: [
        { t: 'Perguntar ao mercenário de que batalha vieram as orelhas', ir: 'hanno' },
        { t: 'Perguntar ao pagador se ele sabe de quem são', ir: 'vasco' },
        { t: 'Sair da tenda', fim: true }
      ]
    },
    vasco: {
      txt: 'Vasco não levanta os olhos da prata. — Não pergunto. A guerra paga por inimigo fora de combate. Se o inimigo está vivo e sem orelha, é problema dele, e fora de combate ele está. — Ele empurra uma prata pela mesa. — Se vocês trouxerem orelhas, eu pago também. Pontuda vale o dobro.',
      op: [
        { t: 'Aceitar: trazer as orelhas de quem vocês matarem na Planície', fx: [{ flag: 'l_banca_orelhas_contrato' }], fim: true },
        { t: 'Perguntar ao mercenário de onde vieram as do saco', ir: 'hanno' }
      ]
    },
    hanno: {
      txt: [
        'O mercenário se chama Hanno Mão-Leve, e ri antes de responder. — Batalha nenhuma. Do Forte das Correntes. O sargento de lá deixa a gente subir no muro onde ficam pendurados os elfos presos, por uma prata a subida. Elfo não morre. A orelha não cresce de novo, mas cada um tem duas.',
        'Ele conta a prata que Vasco lhe passa. — Mais uns dez anos e eles vão estar todos redondos. Aí eu mudo de negócio.'
      ],
      op: [
        { t: 'Comprar o saco de orelhas para enterrar (15 po)', se: { ouro: 15 }, mostrar: 'Faltam quinze peças.', fx: [{ ouro: -15 }], ir: 'enterro' },
        { t: '[Intimidação] Tomar o saco de Hanno', teste: { per: 'intimidacao', cd: 13 }, ok: 'enterro', falha: 'briga' },
        { t: 'Dar de ombros: na Planície, orelha é orelha', fim: true }
      ]
    },
    briga: {
      txt: 'Hanno não entrega. Assobia, e três amigos dele, que bebiam vinho barato do lado de fora, entram na tenda de faca na mão. Vasco tira os óculos e se encolhe atrás da balança, protegendo o livro. — Fora daqui! — grita. — Dentro da banca não!',
      op: [
        { t: 'Lutar com Hanno e os amigos dele', luta: { inim: [['bandido', 3], ['capitao_bandido', 1]], ok: 'enterro', titulo: 'A tenda do pagador' } },
        { t: 'Deixar Hanno com o saco e sair', fim: true }
      ]
    },
    enterro: {
      txt: 'Vocês enterram o saco num canto da terra vermelha, longe da tenda, sem saber direito o que se diz para orelhas. Alguém crava uma faca no lugar, de ponta para baixo, como se faz com os mortos da Planície. Lá no Forte das Correntes, os elfos dos muros continuam pendurados, e vão continuar por muito tempo. Agora vocês sabem disso.',
      fx: [{ xp: 75 }, { rep: 'vida', v: 1 }, { flag: 'l_banca_orelhas_enterro' }],
      op: [
        { t: 'Seguir para o Forte das Correntes com isso na cabeça', fim: true },
        { t: 'Seguir viagem e tentar esquecer a tábua da tenda', fim: true }
      ]
    }
  }
});
C.rumor({ reg: 'planicie_rubra', txt: 'O Alicate paga por dente, mas perto do Campo das Mil Espadas há um pagador que paga por orelha, e orelha pontuda vale o dobro. Ele tem uma faca fina para conferir se a orelha é fresca.', descobre: 'm2_banca_orelhas' });
