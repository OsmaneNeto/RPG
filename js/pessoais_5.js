/* Crônicas de Vaelmor — missões pessoais dos vínculos (parte 5: vingança). */
'use strict';
C.arquivo('pessoais');

/* ==================== VINGANÇA: "Jurei encontrar quem traiu minha família." ==================== */

C.missao('p_vinganca', {
  n: 'O Rapaz do Porão', tipo: 'pessoal', vinculo: 'vinganca', reg: 'vale_putrido', nv: 2, grupo: 'qualquer',
  desc: 'Descobrir quem entregou a família do herói à forca de Ferro, e decidir o que fazer com essa pessoa.',
  etapas: [
    'No Lazareto da Ponte Negra, achar Otmar Grilhão, o carcereiro doente que esteve no enforcamento da família.',
    'Ir ao Celeiro do Rei, na Terra Magra, onde se pagam os delatores do sul, e achar a denúncia no livro do grão (nível 4).',
    'Descer sem companhia às Minas de Durn, em Durnhal, para onde foram vendidos os corpos da família (nível 6).',
    'Ir à Clareira do Dízimo, em Aelvarin, e encontrar Iannis, o Fujão (nível 8).'
  ]
});

C.pnj('p_otmar', { n: 'Otmar Grilhão', desc: 'Carcereiro aposentado da Avenida das Forcas de Ferrumgard, apodrecendo de febre-negra no Lazareto.' });
C.pnj('p_anacleto', { n: 'Padre Anacleto Fel', desc: 'Vende atestados de saúde no Lazareto da Ponte Negra. Tem flores na janela.' });
C.pnj('p_rosa', { n: 'Rosa Debulha', desc: 'Lavradora de Grãoseco que juntou os famintos para atacar o Celeiro do Rei.' });
C.pnj('p_hilde', { n: 'Capataz Hilde Malho', desc: 'Capataz das Minas de Durn. Cobra visita de quem quer ver os seus mortos trabalhando.' });
C.pnj('p_iannis', { n: 'Iannis, o Fujão', desc: 'Fugiu do Dízimo, foi escondido por uma família e a entregou à forca. Hoje é colhedor de anos na Clareira do Dízimo.' });

C.efeito('p_juramento_cumprido', { n: 'Juramento Cumprido', d: '+1 nas jogadas de ataque. A mão não treme mais.', atk: 1 });

C.acao('lazareto', { t: 'Procurar o carcereiro que esteve no enforcamento', cena: 'p_vinganca_1', vinculo: 'vinganca', se: { pessoal: 0, nivel: 2 }, ico: 'fala' });
C.acao('celeiro_rei', { t: 'Procurar o livro das recompensas dos delatores', cena: 'p_vinganca_2', vinculo: 'vinganca', se: { pessoal: 1, nivel: 4 }, ico: 'porta' });
C.acao('minas_durn', { t: 'Descer às galerias onde trabalham os enforcados', cena: 'p_vinganca_3', vinculo: 'vinganca', se: { pessoal: 2, nivel: 6 }, solo: true, ico: 'caveira' });
C.acao('clareira_dizimo', { t: 'Procurar o colhedor da aldeia', cena: 'p_vinganca_4', vinculo: 'vinganca', se: { pessoal: 3, nivel: 8 }, ico: 'mao' });
C.rumor({ reg: 'vale_putrido', txt: 'Tem um carcereiro velho de Ferrumgard morrendo de febre-negra no Lazareto. Dizem que ele lembra o rosto de todo mundo que viu subir os degraus.' });

C.cena('p_vinganca_1', {
  t: 'O Carcereiro com Febre',
  nos: {
    ini: {
      txt: [
        'Foram semanas perguntando em tavernas por alguém que tivesse servido na Avenida das Forcas de Ferrumgard no ano em que a família de {dono} subiu os degraus. Um nome apareceu: Otmar Grilhão, carcereiro aposentado, que agora apodrece de febre-negra no Lazareto da Ponte Negra.',
        'O Lazareto é uma cidade dentro de uma cerca de estacas, com soldados de Ferro no portão. Entrar é fácil: os guardas só olham quem sai. Para sair, é preciso um atestado de saúde, e o atestado custa mais que a vida de quase todo mundo lá dentro.'
      ],
      extra: [{ se: { grupo: [2, 6] }, txt: 'Os companheiros de {dono} amarram panos no rosto antes de passar pelo portão. Não adianta muito. O cheiro entra pelos olhos.' }],
      fx: [{ missao: 'p_vinganca', etapa: 0 }],
      op: [
        { t: 'Ir direto à enfermaria de Otmar', ir: 'otmar' },
        { t: 'Perguntar primeiro quanto custa sair daqui', ir: 'padre' }
      ]
    },
    otmar: {
      txt: [
        'A enfermaria é um galpão com cem catres e um cheiro doce de carne passada. Otmar já foi grande; agora é um saco de ossos com manchas pretas subindo pelo pescoço. Ele abre um olho amarelo e demora em {dono}.',
        '— Eu lembro da sua cara — diz. — Não da sua: da deles. Você tem o mesmo queixo. Foi numa terça. Choveu.',
        '— Eu falo. Mas quero morrer lá fora, na beira do rio, onde eu nasci. Não aqui, num catre mijado, para levantar à noite e ser pregado no chão pelos irmãos de caridade. Me arranja um atestado e eu conto quem entregou a sua gente.'
      ],
      op: [
        { t: 'Prometer o atestado', ir: 'padre' },
        { t: 'Ameaçar: ele morre aqui de qualquer jeito, então que fale', teste: { per: 'intimidacao', cd: 14 }, ok: 'final', falha: 'padre', okFx: [{ flag: 'p_vinganca_ameacou' }, { trevas: 1, em: 'dono' }] },
        { t: 'Baixar a febre dele para que tenha força de falar', teste: { per: 'medicina', cd: 13 }, ok: 'final', falha: 'padre', okFx: [{ flag: 'p_vinganca_cuidou' }] }
      ]
    },
    padre: {
      txt: [
        'Padre Anacleto Fel vende atestados numa salinha limpa, com flores na janela, a única coisa viva e cheirosa do Lazareto. — Cinquenta peças de ouro, e eu assino que ele está curado — diz, sorrindo. — Ele não está. Mas papel não tem febre.',
        'Do lado de fora da salinha, uma fila de gente que nunca vai ter cinquenta peças espera assim mesmo, porque esperar é de graça.'
      ],
      op: [
        { t: 'Roubar um atestado em branco da gaveta', teste: { per: 'prestidigitacao', cd: 13 }, ok: 'saida', falha: 'briga' },
        { t: 'Falsificar a assinatura do padre num papel qualquer', teste: { per: 'enganacao', cd: 14 }, ok: 'saida', falha: 'briga' },
        { t: 'Pagar o preço do padre (50 po)', se: { ouro: 50 }, mostrar: 'Ninguém aqui tem cinquenta peças. Nem você.', fx: [{ ouro: -50 }], ir: 'saida' }
      ]
    },
    briga: {
      txt: 'O padre grita antes de você fechar a gaveta. Três irmãos de caridade, de avental de couro e porrete, saem de trás de uma cortina. Na fila, ninguém se mexe para ajudar nenhum dos lados.',
      op: [
        { t: 'Lutar com os irmãos de caridade', luta: { inim: [['bandido', 3]], ok: 'saida' } },
        { t: 'Pegar o carimbo do padre e correr', fx: [{ dano: '1d6', t: 'cont', em: 'ator' }], ir: 'saida' }
      ]
    },
    saida: {
      txt: [
        'O soldado do portão lê o atestado, cospe de lado e deixa passar. {dono} carrega Otmar nas costas até a beira do rio, onde ele pede para ser posto sentado, com os pés na água.',
        'Lá, de olhos no rio, ele fala.'
      ],
      fx: [{ flag: 'p_vinganca_rio' }],
      op: [
        { t: 'Sentar ao lado dele e ouvir', ir: 'final' },
        { t: 'Ficar de pé, com a mão na arma', ir: 'final' }
      ]
    },
    final: {
      txt: [
        '— Não foi vizinho — diz Otmar. — Foi alguém que dormia na casa. Eu estava na sala quando o inquisidor leu a denúncia em voz alta, rindo: "o rapaz do porão cantou bonito". Sua família escondia alguém. Um fugido, acho. E o fugido entregou.',
        '— A recompensa foi paga em grão. Todo delator do sul recebe no Celeiro do Rei, na Terra Magra. Lá tem um livro onde se anota cada saco, porque Ferro anota tudo.',
        '{dono} tenta lembrar de um rapaz no porão. Não lembra. Ou nunca soube, ou soube e não quis saber.'
      ],
      extra: [
        { se: { flag: 'p_vinganca_rio' }, txt: 'Quando termina, Otmar pede para ficar sozinho com o rio. De manhã ainda está sentado na margem, com os pés na água. Ninguém sabe se morreu ou se só parou.' },
        { se: { flag: 'p_vinganca_ameacou' }, txt: 'Ele fala com ódio, cuspindo sangue preto no lençol, e vira para a parede quando termina.' },
        { se: { flag: 'p_vinganca_cuidou' }, txt: 'Ele fala devagar, com a febre mais baixa, e no fim segura o pulso de {dono}. — Eles não amaldiçoaram ninguém, lá em cima. Achei que você devia saber.' }
      ],
      fx: [{ pessoal: 1 }, { missao: 'p_vinganca', etapa: 1 }, { xp: 200 }, { log: 'Quem entregou a família de {dono} foi o rapaz que ela escondia no porão. A recompensa foi paga no Celeiro do Rei.' }],
      op: [
        { t: 'Partir para a Terra Magra', fim: true },
        { t: 'Jogar uma moeda no rio por Otmar', fx: [{ ouro: -0.1 }], fim: true },
        { t: 'Passar pela salinha do padre e arrancar as flores da janela', fx: [{ rep: 'povo', v: 1 }], fim: true }
      ]
    }
  }
});

C.cena('p_vinganca_2', {
  t: 'O Livro do Grão',
  nos: {
    ini: {
      txt: [
        'O Celeiro do Rei é uma fortaleza de pedra no meio de campos que não dão nada. O cheiro de pão sai pelas seteiras. Lá dentro, o grão confiscado da região apodrece trancado, guardado por soldados de Ferro que são os únicos gordos da Terra Magra.',
        'Do lado de fora, no barranco, uns cem lavradores de Grãoseco esperam a noite com foices, forcados e a cara de quem já não tem nada para perder. Quem manda neles é uma mulher de braços finos e voz grossa, Rosa Debulha.',
        'O livro das recompensas fica no escritório do intendente, no alto da torre. Para chegar lá, {dono} vai ter de passar pela porta ou por cima de alguém.'
      ],
      extra: [{ se: { grupo: [2, 6] }, txt: 'Os companheiros de {dono} olham os lavradores e depois as seteiras, onde as bestas já estão armadas. Todo mundo sabe contar.' }],
      op: [
        { t: 'Falar com Rosa Debulha', ir: 'rosa' },
        { t: 'Entrar de noite pela calha de grão, longe da porta', teste: { per: 'furtividade', cd: 14, quem: 'grupo' }, ok: 'escritorio', falha: 'assalto' },
        { t: '[Soldado de Durnhal ou Herdeiro Nobre] Bater na porta como inspetor de Ferrumgard', se: { ou: [{ antecedente: 'soldado' }, { antecedente: 'nobre' }] }, ir: 'escritorio' }
      ]
    },
    rosa: {
      txt: [
        '— Vocês querem entrar, nós queremos entrar — diz Rosa. — Lá dentro tem grão para a Terra Magra inteira passar o inverno. Aqui fora, a gente come casca de árvore. Hoje à noite a gente arromba a porta. As bestas vão matar uns vinte de nós antes. A gente já contou. Vale a pena.',
        'Ela olha as armas de {dono}. — Se vocês vierem na frente, talvez morram só dez.'
      ],
      op: [
        { t: 'Ir na frente do ataque, com os lavradores', ir: 'assalto' },
        { t: 'Usar o ataque para entrar pelos fundos enquanto eles morrem na porta', fx: [{ trevas: 1, em: 'dono' }, { flag: 'p_vinganca_usou' }], ir: 'escritorio' },
        { t: 'Convencer Rosa a esperar outro dia', teste: { per: 'persuasao', cd: 15 }, ok: 'ini', falha: 'assalto', okFx: [{ flag: 'p_vinganca_rosa_esperou' }] }
      ]
    },
    assalto: {
      txt: [
        'A porta do Celeiro cede ao quinto golpe de tora. As bestas cantam das seteiras. Lavradores caem com o virote no peito e continuam a gritar no chão. O pátio se enche de foices, de soldados gordos de espada e de grão derramado, que estala sob as botas como ossinhos.',
        'Dois juramentados descem a escada da torre, abrindo caminho entre os lavradores como quem ceifa.'
      ],
      op: [
        { t: 'Enfrentar os juramentados na escada da torre', luta: { inim: [['juramentado', 2], ['bandido', 2]], ok: 'escritorio' } },
        { t: 'Puxar os feridos para fora da linha das bestas', teste: { per: 'atletismo', cd: 14, quem: 'grupo' }, ok: 'escritorio', falha: 'escritorio', okFx: [{ rep: 'povo', v: 1 }], falhaFx: [{ dano: '2d8', t: 'perf' }] }
      ]
    },
    escritorio: {
      txt: [
        'O escritório do intendente tem tapete, lareira e uma estante de livros de capa de couro, um para cada ano. {dono} acha o ano certo. Acha a terça certa. Acha a linha.',
        'DENÚNCIA Nº 3.208. DENUNCIANTE: IANNIS, DITO O FUJÃO, FORAGIDO DO DÍZIMO DE AELVARIN. DENUNCIADOS: A FAMÍLIA QUE O ABRIGAVA. CRIME: ABRIGO DE FUGITIVO. RECOMPENSA: TRÊS SACOS DE GRÃO, PERDÃO DA FUGA E SALVO-CONDUTO PARA O LESTE.',
        'Na margem, em outra tinta, mais apertado: MAIS QUATRO PEÇAS PELA VENDA DOS CORPOS ÀS MINAS DE DURN. RECIBO ANEXO.',
        'O recibo está lá, dobrado, com a marca de um polegar sujo de terra. Ele vendeu os corpos também. Já tinha vendido o resto.'
      ],
      extra: [{ se: { flag: 'p_vinganca_usou' }, txt: 'Lá embaixo, os gritos do pátio vão diminuindo. Não porque a luta acabou. Porque acabam os que gritam.' }],
      op: [
        { t: 'Arrancar a página e o recibo', ir: 'caio' },
        { t: 'Ler de novo, devagar, até decorar o nome', ir: 'caio' }
      ]
    },
    caio: {
      txt: [
        'O intendente, Caio Sêmola, está atrás da cortina da lareira, de camisola, com uma faca de cortar pão na mão. Tem o rosto vermelho e redondo de quem come três vezes por dia num lugar onde ninguém come. — Leve o livro que quiser — diz. — Leve o grão. Só não me leve.',
        'Ele aponta a página com a faca trêmula. — O Fujão? Lembro dele. Voltou para Aelvarin com o salvo-conduto. Dizem que virou colhedor de anos, na Clareira do Dízimo: escolhe quem paga mais. Gente assim sempre acha emprego.'
      ],
      op: [
        { t: 'Abrir os depósitos para os lavradores e deixar Caio com eles', fx: [{ trevas: 1, em: 'dono' }, { rep: 'povo', v: 2 }, { rep: 'ferro', v: -1 }, { flag: 'p_vinganca_caio_povo' }], ir: 'final' },
        { t: 'Trancar Caio no próprio depósito de grão podre', fx: [{ rep: 'povo', v: 1 }], ir: 'final' },
        { t: 'Deixar Caio em paz e ir embora com a página', ir: 'final' }
      ]
    },
    final: {
      txt: [
        'De longe, o Celeiro do Rei é só uma torre contra o céu amarelo. No bolso de {dono}, a página dobrada pesa como uma pedra: um nome, uma terça-feira, três sacos de grão.',
        'Antes do Fujão, há os corpos. As Minas de Durn ficam em Durnhal, a um dia de Ferrumgard. Lá os condenados trabalham até morrer e depois continuam trabalhando. Dizem que a capataz só deixa descer um visitante por vez.'
      ],
      extra: [
        { se: { flag: 'p_vinganca_caio_povo' }, txt: 'Os lavradores comem a noite inteira, com as mãos, de joelhos no grão. Caio Sêmola não aparece mais. Ninguém pergunta.' },
        { se: { flag: 'p_vinganca_rosa_esperou' }, txt: 'Rosa Debulha esperou. Talvez por isso ainda haja cem lavradores no barranco. Talvez por isso eles ainda estejam com fome.' }
      ],
      fx: [{ pessoal: 2 }, { missao: 'p_vinganca', etapa: 2 }, { xp: 400 }, { log: 'O traidor se chama Iannis, o Fujão. Vendeu também os corpos da família às Minas de Durn.' }],
      op: [
        { t: 'Partir para Durnhal', fim: true },
        { t: 'Levar um saco de grão para Rosa', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Queimar o livro do ano inteiro na lareira do intendente', fx: [{ rep: 'ferro', v: -1 }], fim: true }
      ]
    }
  }
});

C.cena('p_vinganca_3', {
  t: 'Os Que Ainda Trabalham',
  nos: {
    ini: {
      txt: [
        'As Minas de Durn são uma boca na montanha com trilhos saindo dela como uma língua. O barulho lá de dentro não para nunca: picaretas, correntes, carrinhos. Não há turno. Quem trabalha aqui não dorme.',
        'Na entrada, numa guarita, a Capataz Hilde Malho, uma mulher de ombros de touro, vende visitas. — Família paga para ver — explica, sem vergonha. — Uns choram, uns rezam, uns vêm todo mês. Desce um por vez, com lanterna e sem arma na mão. Os mortos não ligam, mas os vivos lá embaixo ficam nervosos.',
        'Você desce sozinh{dono.o}.'
      ],
      op: [
        { t: 'Pagar a visita (1 po)', fx: [{ ouro: -1 }], ir: 'galeria' },
        { t: 'Entrar escondid{dono.o} num carrinho de minério vazio', teste: { per: 'furtividade', cd: 14 }, ok: 'galeria', falha: 'galeria', falhaFx: [{ dano: '2d6', t: 'cont', em: 'dono' }, { flag: 'p_vinganca_visto' }] }
      ]
    },
    galeria: {
      txt: [
        'A galeria do fundo é baixa, quente e úmida, iluminada por lamparinas presas na rocha. Os mortos trabalham em fila, acorrentados pelo tornozelo, de picareta na mão. Alguns já perderam a pele das mãos e batem com o osso. Não param. Nunca param.',
        'E aí você vê. Não o rosto: o rosto já não está lá direito. Vê o jeito de segurar a picareta, com a mão esquerda por baixo, do mesmo jeito que alguém da sua casa segurava a enxada. Vê a cicatriz no antebraço. Vê, mais adiante na fila, outro corpo que se mexe como alguém que você conhecia.',
        'Na corrente de cada um há uma placa de latão: o seu sobrenome. E embaixo: COMPRADO DE IANNIS, O FUJÃO. 4 PO O LOTE.'
      ],
      op: [
        { t: 'Chamar pelo nome', ir: 'escolha' },
        { t: 'Segurar a picareta antes que ela desça de novo', ir: 'escolha' }
      ]
    },
    escolha: {
      txt: [
        'Ninguém responde ao nome. A picareta empurra a sua mão com força morta e volta a bater na rocha, no mesmo ritmo, como coração de pedra. Não há ninguém ali para salvar. Há só o que sobrou, trabalhando.',
        'Corpo inteiro levanta e anda. Corpo desfeito, não. Todo mundo em Vaelmor sabe disso, e ninguém diz em voz alta.'
      ],
      op: [
        { t: 'Desfazer os corpos dos seus com as próprias mãos, para que parem', ir: 'descanso' },
        { t: 'Comprar o corpo de um deles da capataz e levar embora (10 po)', se: { ouro: 10 }, mostrar: 'Falta dinheiro para comprar um corpo.', fx: [{ ouro: -10 }], ir: 'compra' },
        { t: 'Ir embora e deixá-los trabalhando', fx: [{ flag: 'p_vinganca_deixou' }], ir: 'registro' }
      ]
    },
    descanso: {
      txt: [
        'Você faz o que tem de fazer. Não vai lembrar dos detalhes depois, e é melhor assim. Lembra do peso da picareta deles nas suas mãos. Lembra do barulho, diferente do barulho da rocha. Lembra que nenhum deles tentou se defender, e que isso foi o pior.',
        'Quando acaba, a fila tem um buraco no meio. Os outros mortos continuam batendo, em volta, sem olhar. Você está sujo até os cotovelos e ninguém veio impedir.',
        'Ainda.'
      ],
      fx: [{ cond: 'amedrontado', em: 'dono' }, { flag: 'p_vinganca_descanso' }],
      op: [
        { t: 'Encarar quem estiver descendo a escada', ir: 'guardas' },
        { t: 'Recolher as placas de latão e subir', ir: 'guardas' }
      ]
    },
    guardas: {
      txt: [
        'Hilde Malho desce com dois juramentados e uma lanterna. Olha o buraco na fila e faz as contas em voz alta. — Dois trabalhadores. Propriedade da mina. Vinte peças cada, ou o seu tornozelo na corrente no lugar deles.'
      ],
      extra: [{ se: { flag: 'p_vinganca_visto' }, txt: '— E entrou sem pagar — acrescenta. — Isso eu não perdoo.' }],
      op: [
        { t: 'Lutar na galeria, entre os mortos que não param', luta: { inim: [['juramentado', 2]], ok: 'registro' } },
        { t: 'Convencer a capataz de que dois mortos a menos não aparecem nas contas', teste: { per: 'persuasao', cd: 16 }, ok: 'registro', falha: 'registro', falhaFx: [{ ouro: -10 }] },
        { t: 'Pagar a conta dela (40 po)', se: { ouro: 40 }, fx: [{ ouro: -40 }], ir: 'registro' }
      ]
    },
    compra: {
      txt: [
        'Hilde Malho solta a corrente de um deles com uma chave de cabo comprido e entrega o corpo como quem entrega um cavalo. — Ele continua cavando, viu? Onde puser, ele cava. Já vi família enterrar e o morto sair cavando pelo outro lado.',
        'Você sobe a escada com o corpo atrás, puxado pela corrente, batendo a picareta no ar, no mesmo ritmo. O resto da família fica lá embaixo, trabalhando.'
      ],
      fx: [{ flag: 'p_vinganca_comprou' }],
      op: [
        { t: 'Levar o corpo até o rio mais próximo e deixá-lo descansar na correnteza', ir: 'registro' },
        { t: 'Tirar a picareta da mão dele, à força', fx: [{ dano: '1d8', t: 'cont', em: 'dono' }], ir: 'registro' }
      ]
    },
    registro: {
      txt: [
        'Na guarita, o livro da mina está aberto em cima do balcão, e a capataz não liga para quem lê. Ao lado do lote do seu sobrenome, uma anotação: VENDEDOR: IANNIS, O FUJÃO. VOLTOU PARA AELVARIN. MORA NA CLAREIRA DO DÍZIMO, ONDE SERVE AOS SACERDOTES COMO COLHEDOR. TEM CRÉDITO AQUI.',
        'Crédito. Ele pode vender mais.',
        'Você sai das Minas de Durn com o barulho das picaretas ainda dentro da cabeça. Vai ficar ali muito tempo.'
      ],
      extra: [
        { se: { flag: 'p_vinganca_descanso' }, txt: 'As placas de latão com o seu sobrenome tilintam no bolso a cada passo.' },
        { se: { flag: 'p_vinganca_deixou' }, txt: 'Lá embaixo, no fundo, eles continuam batendo. Vão continuar quando você estiver longe, e quando estiver velho, e depois.' }
      ],
      fx: [{ pessoal: 3 }, { missao: 'p_vinganca', etapa: 3 }, { xp: 600 }, { log: 'Iannis, o Fujão, mora na Clareira do Dízimo, em Aelvarin, e é colhedor de anos.' }],
      op: [
        { t: 'Partir para Aelvarin', fim: true },
        { t: 'Riscar o crédito de Iannis no livro da mina', fx: [{ rep: 'ferro', v: -1 }], fim: true },
        { t: 'Sentar na boca da mina até o barulho parar de doer', fx: [{ descanso: 'curto' }], fim: true }
      ]
    }
  }
});

C.cena('p_vinganca_4', {
  t: 'O Colhedor',
  nos: {
    ini: {
      txt: [
        'É dia de colheita na Clareira do Dízimo. A aldeia inteira está na praça, em fila, diante da árvore onde se penduram as cascas dos que pagaram tudo. Dois sacerdotes da Seiva, de túnica dourada, esperam com sementes de âmbar na palma da mão. Quem recebe a semente no peito sai da fila mais velho. Avós de vinte anos ajudam netos com rugas a andar.',
        'Quem organiza a fila é um homem curvado, de cabelo branco ralo e mãos manchadas. Fala baixo com cada um, aponta quem paga cinco anos e quem paga dez. Os aldeões não olham para ele. É o colhedor.',
        'Pelo livro do grão, Iannis tinha dezesseis anos quando entregou a família de {dono}. Hoje deveria ter trinta e poucos. O homem da fila parece ter setenta.'
      ],
      extra: [{ se: { grupo: [2, 6] }, txt: 'Os companheiros de {dono} se espalham pela praça sem combinar, de olho nos sacerdotes, nas saídas e no rosto de {dono}.' }],
      op: [
        { t: 'Chamar Iannis pelo nome, em voz alta, no meio da praça', ir: 'iannis' },
        { t: 'Esperar a colheita acabar e segui-lo até em casa', ir: 'iannis' }
      ]
    },
    iannis: {
      txt: [
        'Ele reconhece {dono} antes de qualquer palavra. Pelo queixo. Fecha os olhos e fica parado, como quem espera um golpe que demorou demais.',
        '— Eu tinha dezesseis anos — diz. — Fugi do Dízimo porque iam tirar dez anos da minha mãe para pagar os meus. A sua família me deu o porão. Me deu sopa. Me ensinou a jogar dados. E quando a patrulha bateu na porta da vizinha, eu fiquei com tanto medo que contei antes que alguém perguntasse.',
        '— Depois vendi os corpos. Já tinha vendido o resto. — Ele abre os olhos. — Voltei para cá com o perdão no bolso e virei colhedor. Escolho quem paga mais. Escolho os outros, para não escolherem a minha casa. Faço isso há vinte anos. Sou bom nisso.'
      ],
      op: [
        { t: 'Perguntar quem mora na casa dele', ir: 'filha' },
        { t: 'Mandar que ele se ajoelhe', ir: 'filha' }
      ]
    },
    filha: {
      txt: [
        'Da porta da casa do colhedor, uma mulher magra de cabelo grisalho olha a cena com uma menina de dez anos pela mão. A menina tem fios brancos nas têmporas. É a filha dele, e a neta.',
        'Um dos sacerdotes da Seiva se aproxima, curioso, de mãos para trás. — Se o colhedor morrer hoje — diz, sem ninguém perguntar —, os anos que ele ainda deve passam para a casa dele. É a regra. Eu não fiz a regra. Eu só colho.',
        'Iannis não pede nada. Só olha a menina.'
      ],
      op: [
        { t: 'Matar Iannis ali, na frente da árvore', ir: 'matar' },
        { t: 'Perdoar', ir: 'perdoar' },
        { t: 'Contar à aldeia inteira o que o colhedor fez', ir: 'expor' },
        { t: 'Exigir que ele pague: todos os anos que lhe restam, para as crianças da fila', ir: 'anos' }
      ]
    },
    matar: {
      txt: [
        'Não demora. Não é bonito. Iannis cai sentado no pé da árvore das cascas e fica olhando o céu de folhas, surpreso de que doa tão pouco depois de esperar tanto.',
        'Os sacerdotes não interferem: anotam. Um deles vai até a porta da casa e encosta uma semente de âmbar no peito da mulher grisalha. Depois, menor, no da menina. As duas saem da porta mais devagar do que entraram.',
        'A família de {dono} está vingada. {dono} sabe disso porque a mão parou de tremer, e nunca mais vai tremer.'
      ],
      extra: [{ se: { grupo: [2, 6] }, txt: 'Os companheiros de {dono} não dizem nada no caminho de volta. Um deles, mais tarde, pergunta se valeu a pena. Ninguém responde.' }],
      fx: [{ trevas: 2, em: 'dono' }, { dom: 'p_juramento_cumprido', em: 'dono' }, { rep: 'vida', v: -1 }, { pessoal: 'fim' }, { missao: 'p_vinganca', fim: 'concluida' }, { xp: 1000 }, { log: '{dono} matou Iannis, o Fujão, na Clareira do Dízimo. A casa dele pagou a dívida.' }],
      op: [
        { t: 'Limpar a lâmina na casca da árvore', fim: true },
        { t: 'Olhar a menina nos olhos antes de ir', fx: [{ cond: 'amedrontado', em: 'dono' }], fim: true },
        { t: 'Ir embora sem olhar para trás', fim: true }
      ]
    },
    perdoar: {
      txt: [
        'A palavra sai difícil, como dente. {dono} diz assim mesmo.',
        'Iannis não agradece. Não sabe o que fazer com aquilo. Fica de pé no meio da praça, velho de trinta e poucos anos, segurando um perdão que não serve para nada, e começa a chorar de um jeito feio, de criança, com a boca aberta.',
        'Amanhã ele vai voltar a escolher quem paga. {dono} sabe disso. Mas o juramento acabou, e o peso que {dono} carregava desde a terça-feira em que choveu fica ali, na praça, ao lado dele.'
      ],
      fx: [{ trevas: -1, em: 'dono' }, { dom: 'sem_correntes', em: 'dono' }, { pessoal: 'fim' }, { missao: 'p_vinganca', fim: 'concluida' }, { xp: 1000 }, { log: '{dono} perdoou Iannis, o Fujão.' }],
      op: [
        { t: 'Dar as costas e sair da Clareira', fim: true },
        { t: 'Deixar as placas de latão da mina na porta da casa dele', fim: true }
      ]
    },
    expor: {
      txt: [
        '{dono} sobe num banco e conta tudo: o porão, a terça-feira, os três sacos de grão, os corpos vendidos às minas, o crédito na mina. A praça escuta em silêncio. Os sacerdotes também, interessados.',
        'Quando {dono} termina, ninguém diz nada por um tempo. Depois uma velha de vinte anos sai da fila, pega a corda da árvore das cascas e anda até Iannis. Outro aldeão a ajuda. Ninguém precisa de juiz. Aprenderam com Ferro e com a Seiva como se faz.',
        'Ele não resiste. Sobe no banco que {dono} desceu. O resto é rápido e igual a uma terça-feira de chuva, anos atrás, em outra praça.'
      ],
      fx: [{ trevas: 1, em: 'dono' }, { dom: 'escudo_juramento', em: 'dono' }, { rep: 'povo', v: 1 }, { pessoal: 'fim' }, { missao: 'p_vinganca', fim: 'concluida' }, { xp: 1000 }, { log: 'A Clareira do Dízimo enforcou Iannis, o Fujão, depois que {dono} contou tudo.' }],
      op: [
        { t: 'Ficar até o fim', fim: true },
        { t: 'Ir embora antes do banco cair', fim: true }
      ]
    },
    anos: {
      txt: [
        '— Faz sentido — diz o sacerdote da Seiva, quase alegre. — Anos de quem deve pegam bem. — Ele pousa a mão no peito de Iannis, que não se afasta.',
        'Dura o tempo de uma oração. O colhedor encolhe dentro da roupa. A pele seca, o cabelo cai, os dedos dobram. A cada criança da fila que o sacerdote toca em seguida, ele envelhece mais, e elas, um pouco menos. No fim, o que sobra cabe numa cadeira, respirando curto, de olhos abertos. Ainda vivo. Por pouco.',
        'Na fila, uma menina de rugas olha as próprias mãos e vê que estão lisas. Não entende. A mãe dela entende e chora.'
      ],
      fx: [{ trevas: 1, em: 'dono' }, { dom: 'anos_livres', em: 'dono' }, { rep: 'povo', v: 2 }, { pessoal: 'fim' }, { missao: 'p_vinganca', fim: 'concluida' }, { xp: 1000 }, { log: 'Iannis, o Fujão, pagou com os próprios anos às crianças da Clareira do Dízimo.' }],
      op: [
        { t: 'Deixar Iannis na cadeira, ao sol', fim: true },
        { t: 'Pedir à filha dele que cuide do que sobrou', fim: true },
        { t: 'Sair antes que alguém agradeça', fim: true }
      ]
    }
  }
});
