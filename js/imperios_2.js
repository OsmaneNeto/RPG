/* Crônicas de Vaelmor — Impérios-Pilares (parte 2): o Império da Seiva. */
'use strict';
C.arquivo('imperios');

/* ==================== IMPÉRIO DA SEIVA — A Vida ==================== */

const I_VIDA_REINA = { imp: 'vida', v: 'reina' };

C.pnj('i_sylwen', { n: 'Sylwen Maraluz', desc: 'A Imperatriz Verdejante de Aelvarin. Vive fundida ao cerne da grande árvore de Coração-de-Seiva e cobra o Dízimo de anos das aldeias humanas.' });
C.pnj('i_thalen', { n: 'Thalen Maraluz', desc: 'Neto da Imperatriz, filho de uma elfa com um lenhador humano. Nunca bebeu seiva: tem vinte e cinco anos e cara de cinquenta.' });
C.pnj('i_ysmera', { n: 'Ysmera Valcorde', desc: 'Destiladora-Mor de Aelvarin, chefe dos sacerdotes da Seiva. Usa anéis de prata em forma de cânula em todos os dedos.' });
C.pnj('i_gerta', { n: 'Gerta Cedo-Branca', desc: 'Líder dos Podadores, que queimam as árvores de colheita. Tem dezenove anos e cabelo branco de velha.' });
C.pnj('i_odilia', { n: 'Mãe Odília', desc: 'Parteira da Clareira do Dízimo. Já pagou trinta anos e pagaria mais.' });
C.pnj('i_seraval', { n: 'Irmão Seraval', desc: 'Sacerdote da Seiva que faz a colheita na Clareira do Dízimo. Gentil, paciente e exato.' });

C.efeito('i_anos_dados', { n: 'Anos Dados', d: '+1 em Sabedoria. Você deu anos da própria vida para que uma criança não pagasse o Dízimo.', at: { sab: 1 } });
C.item('i_espinho_verde', { n: 'Espinho da Imperatriz', k: 'arma', base: 'espada_curta', bonus: 1, x: { d: '1d6', t: 'ven' }, magico: 1, $: 900, desc: 'Espada curta +1; +1d6 de veneno. Um espinho do trono de Sylwen Maraluz, que ainda escorre seiva.' });

C.missao('i_vida', {
  n: 'O Dízimo dos Anos', tipo: 'imperio', reg: 'aelvarin', nv: 6, grupo: 'qualquer',
  desc: 'Os sacerdotes da Seiva colhem anos de vida das aldeias humanas para os elfos de Aelvarin beberem. Descobrir o que a Imperatriz Verdejante faz com o Dízimo e decidir o que fazer com ela.',
  etapas: [
    'Chegar a Coração-de-Seiva, a capital élfica.',
    'Ser recebido na corte da Imperatriz Verdejante.',
    'Descer à Destilaria, sob as raízes, e descobrir para onde vão os anos.',
    'Escolher com quem conspirar (os Podadores, o príncipe Thalen ou a Coroa) e cumprir a sua parte.',
    'Subir por dentro do tronco da grande árvore até a Imperatriz.',
    'Decidir o destino de Sylwen Maraluz.'
  ]
});

/* ---------- Ganchos ---------- */
C.acao('clareira_dizimo', { t: 'Assistir à colheita de anos na praça', cena: 'i_vida_colheita', se: [{ semFlag: 'i_vida_colheita_vista' }, I_VIDA_REINA], missao: 'i_vida', ico: 'caveira' });
C.acao('bosque_enforcados', { t: 'Seguir as vozes entre as árvores', cena: 'i_vida_bosque', se: [{ semFlag: 'i_vida_bosque_visto' }, I_VIDA_REINA], missao: 'i_vida', ico: 'olho' });
C.chegada('coracao_seiva', { cena: 'i_vida_portao', se: [{ semFlag: 'i_vida_entrou' }, I_VIDA_REINA] });
C.acao('coracao_seiva', { t: 'Pedir audiência à Imperatriz Verdejante', cena: 'i_vida_corte', se: [{ flag: 'i_vida_entrou' }, { semFlag: 'i_vida_audiencia' }, I_VIDA_REINA], missao: 'i_vida', ico: 'coroa' });
C.acao('coracao_seiva', { t: 'Descer à Destilaria, sob as raízes', cena: 'i_vida_destilaria', se: [{ flag: 'i_vida_audiencia' }, { semFlag: 'i_vida_destilaria_vista' }, I_VIDA_REINA], missao: 'i_vida', ico: 'porta' });
C.acao('coracao_seiva', { t: 'Decidir com quem conspirar', cena: 'i_vida_conspiracao', se: [{ flag: 'i_vida_destilaria_vista' }, { semFlag: 'i_vida_lado' }, I_VIDA_REINA], missao: 'i_vida', ico: 'mao' });
C.acao('bosque_enforcados', { t: 'Procurar os Podadores e decidir com quem conspirar', cena: 'i_vida_conspiracao', se: [{ flag: 'i_vida_destilaria_vista' }, { semFlag: 'i_vida_lado' }, I_VIDA_REINA], missao: 'i_vida', ico: 'mao' });
C.acao('coracao_seiva', { t: 'Subir por dentro do tronco', cena: 'i_vida_tronco', se: [{ flag: 'i_vida_lado' }, { semFlag: 'i_vida_no_topo' }, I_VIDA_REINA], missao: 'i_vida', ico: 'porta' });
C.acao('coracao_seiva', { t: 'Voltar ao cerne da árvore', cena: 'i_vida_trono', se: [{ flag: 'i_vida_no_topo' }, I_VIDA_REINA], missao: 'i_vida', ico: 'coroa' });

C.chegada('clareira_dizimo', { cena: 'i_vida_depois_clareira', se: [{ imp: 'vida', v: 'morto' }, { semFlag: 'i_vida_depois_clareira' }], uma: true });
C.acao('coracao_seiva', { t: 'Ver o que restou da cidade', cena: 'i_vida_depois_coracao', se: [{ imp: 'vida', v: 'morto' }, { semFlag: 'i_vida_depois_coracao' }], uma: true, ico: 'caveira' });
C.chegada('clareira_dizimo', { cena: 'i_vida_depois_coroa', se: [{ imp: 'vida', v: 'coroado' }, { semFlag: 'i_vida_depois_coroa' }], uma: true });
C.acao('coracao_seiva', { t: 'Ir ao primeiro banquete depois da reforma', cena: 'i_vida_depois_reforma', se: [{ imp: 'vida', v: 'reformado' }, { semFlag: 'i_vida_depois_reforma' }], uma: true, ico: 'fala' });
C.chegada('clareira_dizimo', { cena: 'i_vida_depois_aliado', se: [{ imp: 'vida', v: 'aliado' }, { semFlag: 'i_vida_depois_aliado' }], uma: true });

/* ---------- Rumores ---------- */
C.rumor({ reg: ['planicie_rubra', 'terra_magra', 'durnhal', 'vale_putrido'], txt: 'Em Aelvarin os elfos não envelhecem porque bebem os anos das aldeias humanas. Na Clareira do Dízimo há avós de vinte anos e meninas de cabelo branco.', se: I_VIDA_REINA, missao: 'i_vida' });
C.rumor({ reg: 'aelvarin', txt: 'Quem foge do Dízimo vai parar no Bosque dos Enforcados. As árvores crescem em volta dos corpos, e alguns ainda falam.', se: [{ semFlag: 'i_vida_bosque_visto' }, I_VIDA_REINA] });
C.rumor({ reg: 'aelvarin', txt: 'Os Podadores queimam árvores de colheita à noite. Dizem que a líder deles tem dezenove anos e cabelo branco como uma velha.', se: [{ semFlag: 'i_vida_gerta' }, I_VIDA_REINA] });
C.rumor({ reg: 'aelvarin', txt: 'Debaixo das raízes de Coração-de-Seiva fica a Destilaria. Os criados de coleira dizem que os barris de lá não acabam nunca, e que os banquetes não dão conta de beber tudo.', se: [{ flag: 'i_vida_audiencia' }, { semFlag: 'i_vida_destilaria_vista' }, I_VIDA_REINA] });
C.rumor({ reg: 'aelvarin', txt: 'O príncipe Thalen é o único elfo de Aelvarin que envelhece. Dizem que nunca bebeu um gole de seiva, e que a avó não o perdoa por isso.', se: [{ flag: 'i_vida_entrou' }, I_VIDA_REINA] });
C.rumor({ reg: '*', txt: 'Desde que a Imperatriz Verdejante caiu, as feridas demoram a fechar e o trigo não espiga. Uma parteira de Brumafunda jura que fez três partos numa semana e nenhum chorou.', se: { imp: 'vida', v: 'morto' } });

/* ---------- 1. A colheita ---------- */
C.cena('i_vida_colheita', {
  t: 'O Dia da Colheita',
  nos: {
    ini: {
      txt: [
        'A Clareira do Dízimo parece uma aldeia como outra qualquer até que se olhe para as pessoas. Uma avó carrega um neto no colo e tem o rosto liso de uma moça de vinte anos: é que ela tem vinte anos. Um menino de oito, de cabelo branco ralo, ajuda o pai a amarrar o feno com mãos manchadas como as de um velho.',
        'No meio da praça cresce uma árvore enorme de galhos baixos, e dos galhos pendem coisas que parecem roupas secas. Não são. São os que pagaram tudo: corpos que ficaram tão sem anos que secaram até virar casca, leves como papel, balançando ao vento. Os parentes penduram ali, porque é o costume, e porque a casca de quem pagou tudo não apodrece.',
        'Hoje é dia de colheita. Os sacerdotes da Seiva chegaram de manhã, de mantos verdes, com estojos de couro cheios de cânulas de prata e frascos de cristal. A aldeia faz fila sem que ninguém mande.'
      ],
      fx: [{ flag: 'i_vida_colheita_vista' }],
      op: [
        { t: 'Chegar mais perto da fila', fx: [{ log: 'Na Clareira do Dízimo, os sacerdotes da Seiva colhem anos de vida dos humanos para os elfos de Coração-de-Seiva.' }], ir: 'fila' },
        { t: 'Perguntar a uma avó de vinte anos o que está acontecendo', fx: [{ log: 'Na Clareira do Dízimo, os sacerdotes da Seiva colhem anos de vida dos humanos para os elfos de Coração-de-Seiva.' }], ir: 'fila' }
      ]
    },
    fila: {
      txt: [
        'Irmão Seraval trabalha com paciência de jardineiro. Encosta a cânula de prata na nuca de cada um, logo abaixo do cabelo, e espera. Um fio dourado e grosso como mel sobe pelo tubo e escorre para o frasco. O doador amolece, os olhos afundam, a pele do rosto desce um pouco, como cera perto do fogo. Um ano. Dois. Três.',
        'Na frente da fila estão os Rocha. Tobias tem trinta e dois anos e parece ter setenta. Lenora, a mulher, ainda parece ter quarenta. A filha, Nina, tem nove anos e cabelo branco preso numa fita azul. A família deve dez anos nesta colheita.',
        '— Tobias tem três anos para dar antes de ir para a árvore — diz Seraval, com doçura. — Lenora pode dar quatro sem perigo. Faltam três. — Ele olha para Nina. — Anos de criança valem o dobro. Um ano e meio dela resolve tudo, e ela nem vai sentir até ficar mais velha.',
        'Lenora já está de joelhos, oferecendo a própria nuca outra vez. Seraval balança a cabeça, gentil: — Assim você vai para a árvore antes da filha crescer. Não é o que você quer.'
      ],
      op: [
        { t: 'Oferecer os próprios anos no lugar da menina', ir: 'oferta' },
        { t: 'Convencer Seraval a aceitar só os anos dos adultos', teste: { per: 'persuasao', cd: 14 }, ok: 'convenceu', falha: 'nao_convenceu' },
        { t: '[Druida] Observar para onde o fio dourado realmente vai', se: { classe: 'druida' }, ir: 'druida' },
        { t: 'Quebrar os frascos e expulsar os sacerdotes', luta: { inim: [['sacerdote_seiva', 1], ['driade', 2]], ok: 'quebrou', fuga: 'fugiu', derrota: 'derrota' } },
        { t: 'Não interferir', ir: 'nina' }
      ]
    },
    oferta: {
      txt: 'Seraval inclina a cabeça, interessado como um vinhateiro diante de uma uva nova. — Anos de estrangeiro — diz. — Nunca provei. São três anos, e ninguém escolhe quanto sente. Quem vai?',
      op: [
        { t: 'Dar a nuca à cânula', fx: [{ cond: 'envelhecido', em: 'escolher' }, { dano: '2d8', t: 'necro', em: 'ator' }, { dom: 'i_anos_dados', em: 'ator' }, { flag: 'i_vida_anos_dados' }, { rep: 'povo', v: 2 }, { xp: 150 }], ir: 'deu_anos' },
        { t: 'Pensar melhor', ir: 'fila' }
      ]
    },
    deu_anos: {
      txt: [
        'A prata é fria e entra sem doer. O que dói vem depois: uma saudade de coisas que ainda não aconteceram, como se o fim da vida de {ator} tivesse chegado um pouco mais perto e acenado. As mãos ficam mais finas. Aparece um fio branco na têmpora que não estava ali de manhã.',
        'Nina olha para {ator} como se olha um milagre. Lenora chora sem barulho. Seraval prova uma gota do frasco na ponta do dedo e fecha os olhos. — Amargo — diz. — Mas encorpado. Obrigado.'
      ],
      op: [
        { t: 'Sorrir para Nina, mesmo cansado', ir: 'odilia' },
        { t: 'Pedir a Seraval que nunca mais volte para essa família', ir: 'odilia' }
      ]
    },
    convenceu: {
      txt: 'Seraval suspira, como quem cede a uma criança teimosa. — Está bem. Três anos do pai e sete da mãe. Ela vai para a árvore em dez anos, em vez de vinte. A conta fecha. — Lenora agradece. Agradece de verdade, de joelhos, enquanto a cânula sobe pela nuca dela.',
      fx: [{ rep: 'povo', v: 1 }, { xp: 100 }],
      op: [
        { t: 'Ajudar Lenora a se levantar depois da cânula', ir: 'odilia' },
        { t: 'Olhar Seraval trabalhar, sem desviar os olhos', ir: 'odilia' }
      ]
    },
    nao_convenceu: {
      txt: '— A Imperatriz não negocia com estrangeiro — diz Seraval, sem perder a doçura, e já está com a cânula na mão.',
      op: [
        { t: 'Calar e assistir', ir: 'nina' },
        { t: 'Segurar a mão da menina enquanto acontece', fx: [{ rep: 'povo', v: 1 }], ir: 'nina' }
      ]
    },
    druida: {
      txt: [
        'O fio dourado não tem cheiro de seiva. Tem cheiro de gente: suor, leite, febre de criança, o fundo de uma panela de domingo. Não é alimento de árvore nenhuma. As raízes em volta da praça não se inclinam para os frascos, como se inclinariam para água.',
        'Isso não vai para a floresta. Vai para uma adega.'
      ],
      fx: [{ flag: 'i_vida_pista_adega' }],
      op: [
        { t: 'Guardar isso para si e voltar à fila', ir: 'fila' },
        { t: 'Contar aos outros o que sentiu', ir: 'fila' }
      ]
    },
    nina: {
      txt: [
        'A cânula entra na nuca de Nina com cuidado. A menina não chora: as crianças da Clareira aprendem cedo que chorar gasta. O fio que sobe é mais claro que o dos adultos, quase branco, e Seraval sorri ao ver.',
        'Quando acaba, Nina tem nove anos e mãos de onze. Ela vai até o pai e amarra de novo a fita azul, que tinha soltado. Ninguém na fila diz nada.'
      ],
      op: [
        { t: 'Ajudar a menina a amarrar a fita', ir: 'odilia' },
        { t: 'Virar o rosto', ir: 'odilia' }
      ]
    },
    quebrou: {
      txt: [
        'Os frascos estouram no chão, e uma névoa dourada sobe e procura os donos como cachorro procura a casa. Tobias respira fundo e endireita as costas. Lenora fica corada. Os sacerdotes que sobraram fogem pela estrada do norte, deixando um rastro de sangue verde-escuro.',
        'A aldeia não comemora. O velho da Clareira, um homem de vinte e seis anos com a barba toda branca, chega perto devagar. — Na próxima colheita eles voltam com os guardiões — diz. — E levam o dobro. E penduram alguém no Bosque, para lembrar. Vocês vão embora amanhã. Nós ficamos.'
      ],
      fx: [{ flag: 'i_vida_colheita_quebrada' }, { rep: 'vida', v: -2 }, { rep: 'povo', v: 1 }, { xp: 150 }],
      op: [
        { t: 'Prometer ao velho que vai cobrar isso da Imperatriz', ir: 'odilia' },
        { t: 'Dizer que o grupo não pediu licença a ninguém', fx: [{ rep: 'povo', v: -1 }], ir: 'odilia' }
      ]
    },
    fugiu: {
      txt: '{Voces} recua{m} para o mato. Pelas folhas, dá para ver Seraval limpar o sangue da bochecha, ajeitar o manto e voltar para a fila, como se nada tivesse acontecido. A colheita da Clareira continua até o pôr do sol.',
      fx: [{ rep: 'vida', v: -1 }],
      op: [
        { t: 'Ir embora da Clareira', fim: true },
        { t: 'Esperar o fim da colheita escondido no mato', fx: [{ dias: 1 }], fim: true }
      ]
    },
    derrota: {
      txt: [
        '{Voces} acorda{m} no chão da praça, ao pé da árvore das cascas. A nuca arde. Os sacerdotes cobraram a ousadia do jeito que sabem: um ano de cada, colhido durante o desmaio.',
        'Lenora traz água e pano molhado. — Não deviam ter feito isso — diz, e não fica claro se fala dos sacerdotes ou do grupo.'
      ],
      fx: [{ cond: 'envelhecido', em: 'todos' }, { dano: '1d8', t: 'necro', em: 'todos' }, { rep: 'vida', v: -1 }],
      op: [
        { t: 'Agradecer a Lenora e ir embora', fim: true },
        { t: 'Perguntar a Lenora o que ela quis dizer', fim: true }
      ]
    },
    odilia: {
      txt: [
        'No fim da tarde, uma velha de verdade, de mãos largas e avental manchado, senta ao lado de {voces} no banco da praça. Mãe Odília, a parteira. Já pagou trinta anos.',
        '— Querem saber por que a gente faz fila? Eu conto. Quando eu era menina, antes do Dízimo, minha mãe era parteira também. Metade das crianças que ela pegava nascia morta, e as mortas não ficavam paradas. Mordiam. Ela tinha as mãos cheias de cicatriz de dente de recém-nascido.',
        '— Hoje elas nascem chorando. Todas. Eu não sei por quê. Ninguém sabe por quê. Só sei que começou junto com o Dízimo, e que eu daria mais dez anos amanhã se fosse para continuar ouvindo esse choro.',
        'Ela se levanta com esforço. — Coração-de-Seiva fica a um dia daqui. Se quiserem reclamar com a Imperatriz, vão. Ela recebe todo mundo. É isso que dá mais medo.'
      ],
      fx: [{ flag: 'i_vida_odilia' }],
      op: [
        { t: 'Seguir para Coração-de-Seiva', fim: true },
        { t: 'Ficar para ajudar Mãe Odília no parto da noite', fx: [{ dias: 1 }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Ir embora da Clareira sem olhar para a árvore da praça', fim: true }
      ]
    }
  }
});

/* ---------- 2. O bosque ---------- */
C.cena('i_vida_bosque', {
  t: 'Os que Fugiram do Dízimo',
  nos: {
    ini: {
      txt: [
        'Na borda da floresta, as árvores do Bosque dos Enforcados têm troncos tortos, inchados em lugares estranhos. Olhando melhor, os inchaços são ombros. Joelhos. Um rosto, de boca aberta, coberto de casca até as sobrancelhas. Cada árvore cresceu em volta de alguém que os elfos penduraram ali por fugir do Dízimo.',
        'Uma voz fraca chama do meio dos galhos: — Água. Por favor. — É uma mulher. Só o rosto e uma das mãos ainda estão fora da madeira. O resto já é tronco. Os olhos dela se mexem.',
        'Ao mesmo tempo, mais para dentro do bosque, um grito de homem, galhos quebrando, e o som grave de alguma coisa grande andando entre as árvores sem pressa.'
      ],
      fx: [{ flag: 'i_vida_bosque_visto' }],
      op: [
        { t: 'Correr na direção do grito', ir: 'caca' },
        { t: 'Dar água à mulher da árvore', ir: 'mulher' }
      ]
    },
    mulher: {
      txt: [
        'Ela bebe pela boca torta, sem conseguir engolir direito. Chama-se Marta, ou se chamava. Fugiu da Clareira com o marido há três colheitas, para não pagar os anos da filha. Os elfos pegaram os dois aqui. O marido está na árvore ao lado; já não fala. A filha, ela não sabe.',
        '— Dói o tempo todo — diz. — A árvore come devagar. Ela vive do que sobrou de mim. Se tiverem fogo, por favor. Os elfos acham que fogo é o pior crime que existe. Para mim, seria a coisa mais bonita do mundo.'
      ],
      op: [
        { t: 'Atear fogo à árvore, como ela pede', fx: [{ rep: 'vida', v: -1 }, { rep: 'igreja', v: 1 }, { flag: 'i_vida_queimou_marta' }], ir: 'fogo' },
        { t: '[Druida] Pedir à árvore que a solte', se: { classe: 'druida' }, teste: { per: 'natureza', cd: 15 }, ok: 'solta', falha: 'nao_solta' },
        { t: 'Prometer voltar e seguir o grito', ir: 'caca' }
      ]
    },
    fogo: {
      txt: [
        'A casca seca pega rápido. Marta não grita. Fecha os olhos e respira a fumaça como quem respira o ar de casa. A árvore se contorce, estala, e por um instante todas as outras do bosque parecem se inclinar para longe.',
        'Quando o fogo baixa, o que sobra no meio das cinzas é pequeno e está quieto. Morreu de verdade. No Bosque dos Enforcados, é a coisa mais próxima de um enterro.'
      ],
      op: [
        { t: 'Ficar até a última brasa', ir: 'caca' },
        { t: 'Correr na direção do grito antes que seja tarde', ir: 'caca' }
      ]
    },
    solta: {
      txt: 'A madeira geme e se abre como uma boca cansada. Marta cai nos braços de {ator}, leve como um feixe de gravetos, sem pernas que aguentem o peso. Não vai viver muito fora da árvore, e ela sabe. — Pelo menos vejo o céu — diz. Morre antes do anoitecer, olhando para cima, e não se levanta depois.',
      fx: [{ rep: 'igreja', v: 1 }, { xp: 100 }],
      op: [
        { t: 'Ficar com ela até o fim e depois seguir o grito', ir: 'caca' },
        { t: 'Deixá-la olhando o céu e correr para o grito', ir: 'caca' }
      ]
    },
    nao_solta: {
      txt: 'A árvore escuta, e a resposta é não. As raízes apertam, e Marta geme baixinho. — Fogo — repete ela. — Fogo, só fogo.',
      op: [
        { t: 'Tentar outra coisa', ir: 'mulher' },
        { t: 'Pedir perdão a ela e seguir o grito', ir: 'caca' }
      ]
    },
    caca: {
      txt: [
        'Numa clareira mais adiante, um rapaz e uma moça de cabelos brancos estão encurralados contra uma rocha. Têm mochilas, um saco de pão e os pés sangrando. Diante deles, um guardião da Seiva, uma coisa de vinhas trançadas da altura de dois homens, e duas dríades de pele de casca, sorrindo.',
        '— Fugitivos do Dízimo — diz uma das dríades, sem tirar os olhos do casal. — Vão para as árvores. Vocês, estrangeiros, podem assistir ou ajudar. Quem ajuda ganha prata.'
      ],
      op: [
        { t: 'Enfrentar os caçadores', luta: { inim: [['guardiao_seiva', 1], ['driade', 2]], ok: 'salvou', fuga: 'fugiu', derrota: 'derrota' } },
        { t: 'Distrair os caçadores enquanto o casal some no mato', teste: { per: 'enganacao', cd: 14 }, ok: 'distraiu', falha: 'nao_distraiu' },
        { t: 'Ajudar a pegar o casal, pela prata', fx: [{ ouro: 40 }, { trevas: 1, em: 'escolher' }, { rep: 'vida', v: 1 }, { rep: 'povo', v: -1 }], ir: 'entregou' },
        { t: 'Não se meter', ir: 'entregou_sem' }
      ]
    },
    salvou: {
      txt: 'O guardião desaba em feixes de vinha que ainda se mexem no chão, e as dríades fogem sangrando seiva. O rapaz e a moça não sabem agradecer. Ficam olhando para {voces} como se a qualquer momento fossem pedir alguma coisa em troca.',
      fx: [{ rep: 'vida', v: -1 }, { rep: 'povo', v: 1 }, { xp: 200 }],
      op: [
        { t: 'Dar ao casal o pão que sobrou', fx: [{ rep: 'povo', v: 1 }], ir: 'gerta' },
        { t: 'Mandar o casal correr para o sul', ir: 'gerta' }
      ]
    },
    distraiu: {
      txt: 'A mentira é boa o bastante: um bando de fugitivos maior, para o lado do rio. As dríades se entreolham e vão, arrastando o guardião. Quando voltam, o casal já sumiu, e os estrangeiros estão sentados numa pedra, comendo pão.',
      fx: [{ rep: 'povo', v: 1 }, { xp: 150 }],
      op: [
        { t: 'Terminar o pão com calma', ir: 'gerta' },
        { t: 'Sair dali antes que as dríades desconfiem', ir: 'gerta' }
      ]
    },
    nao_distraiu: {
      txt: 'A dríade ri. — Mentir para quem vive mil anos é falta de educação. — O guardião se vira para o grupo.',
      op: [
        { t: 'Lutar', luta: { inim: [['guardiao_seiva', 1], ['driade', 2]], ok: 'salvou', fuga: 'fugiu', derrota: 'derrota' } },
        { t: 'Recuar e deixar o casal', ir: 'entregou_sem' }
      ]
    },
    entregou: {
      txt: 'Não é difícil: os dois estão cansados demais. A dríade conta as moedas de prata na mão de {ator}, uma por uma. Antes do anoitecer, há duas árvores novas na borda do bosque, ainda finas, com a casca começando a fechar sobre um rosto de moça.',
      fx: [{ flag: 'i_vida_entregou_fugitivos' }],
      op: [
        { t: 'Guardar a prata e ir embora', fim: true },
        { t: 'Voltar à borda e olhar o rosto na casca', fx: [{ trevas: 1, em: 'ator' }], fim: true }
      ]
    },
    entregou_sem: {
      txt: 'O guardião enrola o casal em vinhas e o leva para a borda do bosque. Antes do anoitecer, há duas árvores novas, ainda finas, com a casca começando a fechar.',
      op: [
        { t: 'Ir embora do Bosque', fim: true },
        { t: 'Guardar o rosto da moça na memória', fim: true }
      ]
    },
    fugiu: {
      txt: '{Voces} recua{m} entre os troncos. As árvores do bosque parecem se fechar atrás, e por um tempo é difícil achar a saída. Quando enfim a estrada aparece, o grito do casal já parou.',
      op: [
        { t: 'Ir embora do Bosque', fim: true },
        { t: 'Prometer a si mesmo voltar', fim: true }
      ]
    },
    derrota: {
      txt: [
        '{Voces} acorda{m} com raízes enroladas nas pernas, presos ao pé de uma árvore jovem. A casca já começou a subir pelos tornozelos.',
        'Quem corta as raízes, de madrugada, é uma moça de cabelo branco com uma faca de podar. — Mais um dia e ficavam aqui para sempre — diz. — Andem. Os Podadores não salvam ninguém duas vezes.'
      ],
      fx: [{ dano: '2d6', t: 'necro', em: 'todos' }, { flag: 'i_vida_gerta' }],
      op: [
        { t: 'Agradecer a moça e seguir', fim: true },
        { t: 'Perguntar o nome dela antes que suma', fim: true }
      ]
    },
    gerta: {
      txt: [
        'Do meio das folhas sai uma moça com uma faca de podar na cintura e o cabelo branco como algodão. Tem dezenove anos, rugas nos olhos e um sorriso de dentes faltando. — Gerta Cedo-Branca — diz. — Dos Podadores. A gente corta o que os elfos plantam.',
        '— A gente queima as árvores de colheita, aquelas que bebem os anos que os sacerdotes não carregam nos frascos. Uma por noite, quando dá. Não adianta muito. Mas é alguma coisa. — Ela aponta para o leste. — Se forem a Coração-de-Seiva, olhem bem para a cara da velha. Quando voltarem, me procurem aqui. Vou querer saber se ainda acham que dá para conversar com ela.'
      ],
      fx: [{ flag: 'i_vida_gerta' }],
      op: [
        { t: 'Prometer voltar com notícias', fim: true },
        { t: 'Perguntar a Gerta quantos anos ela já pagou', fim: true },
        { t: 'Dizer que queimar árvore não muda nada', fx: [{ rep: 'povo', v: -1 }], fim: true }
      ]
    }
  }
});

/* ---------- 3. A chegada à capital ---------- */
C.cena('i_vida_portao', {
  t: 'A Árvore que Bebe',
  nos: {
    ini: {
      txt: [
        'Coração-de-Seiva não fica numa árvore: é uma árvore. O tronco é tão largo que a estrada leva meio dia para contorná-lo, e a copa se perde nas nuvens. A cidade dos elfos sobe por dentro e por fora, em galerias de madeira viva, pontes de raiz e janelas que se abrem e se fecham como estômatos.',
        'Pelos canais escavados na casca escorre um líquido dourado, espesso, que brilha mesmo à sombra. Os elfos que passam pelas pontes molham os dedos nele e lambem, distraídos, como quem come uma uva da fruteira. São belos de um jeito que cansa os olhos. Nenhum tem uma ruga.',
        'Os humanos de Coração-de-Seiva usam coleiras de casca no pescoço, com um pequeno bico de prata na nuca. Carregam cestos, varrem pontes, servem mesas. Uma criada de cabelo branco e rosto de trinta anos abaixa a cabeça para {voces}. A coleira tem uma gota dourada pendurada no bico.',
        'No portão de raízes, uma elfa de verde oferece uma taça de cristal. — O brinde do hóspede — diz. — Um ano da safra da Clareira. É falta de educação recusar.'
      ],
      op: [
        { t: 'Beber o brinde', fx: [{ cura: 'tudo', em: 'todos' }, { trevas: 1, em: 'todos' }, { rep: 'vida', v: 1 }, { flag: 'i_vida_bebeu' }], ir: 'bebeu' },
        { t: 'Recusar com toda a cortesia', teste: { per: 'persuasao', cd: 12 }, ok: 'recusou', falha: 'ofendeu' },
        { t: '[Elfo] Responder na língua antiga que o seu povo bebe só água de chuva', se: { raca: 'elfo' }, ir: 'recusou' },
        { t: 'Derramar a taça no chão', fx: [{ rep: 'vida', v: -2 }], ir: 'derramou' }
      ]
    },
    bebeu: {
      txt: 'O gosto é de pão quente, de leite, de um dia de sol no campo, e no fundo, bem no fundo, de suor de alguém que trabalhou muito. Cada ferida fecha. Cada cansaço some. Por um instante tudo fica bonito como nunca foi. Depois a taça está vazia, e alguém na Clareira tem um ano a menos para viver.',
      op: [
        { t: 'Pedir outra taça', fx: [{ trevas: 1, em: 'escolher' }], ir: 'dentro' },
        { t: 'Devolver a taça e seguir, com o gosto ainda na boca', ir: 'dentro' }
      ]
    },
    recusou: {
      txt: 'A elfa sorri como quem recebe uma resposta engraçada de uma criança. Bebe ela mesma o brinde, de um gole, e abre caminho.',
      op: [
        { t: 'Agradecer a cortesia', ir: 'dentro' },
        { t: 'Perguntar de que família da Clareira era aquele ano', ir: 'dentro' }
      ]
    },
    ofendeu: {
      txt: 'A elfa franze a testa, ofendida de um jeito antigo e lento. — Humanos — diz, para ninguém. Abre caminho, mas os guardas do portão memorizam cada rosto.',
      fx: [{ rep: 'vida', v: -1 }],
      op: [
        { t: 'Pedir desculpas', ir: 'dentro' },
        { t: 'Não pedir', ir: 'dentro' }
      ]
    },
    derramou: {
      txt: 'O líquido dourado escorre pela raiz do portão, e os elfos em volta param de falar. A criada de coleira se ajoelha e lambe a seiva do chão, rápido, antes que alguém a impeça. Ninguém impede. Ninguém mais sorri para {voces} em Coração-de-Seiva.',
      op: [
        { t: 'Ajudar a criada a se levantar', fx: [{ rep: 'povo', v: 1 }], ir: 'dentro' },
        { t: 'Passar por cima e entrar', ir: 'dentro' }
      ]
    },
    dentro: {
      txt: [
        'Lá dentro, a cidade cheira a flor e a carne, como o perfume de uma festa no dia seguinte. Nas galerias mais altas fica o Salão do Cerne, onde a Imperatriz recebe quem pede. Nas mais baixas, os criados de coleira descem e sobem por escadas que levam a algum lugar sob as raízes. Ninguém explica aonde.',
        'Na Botica da Seiva, um elfo vende arcos de madeira viva e poções que fecham qualquer ferida. O preço vem em ouro, mas o rótulo diz de que aldeia veio cada frasco.'
      ],
      fx: [{ flag: 'i_vida_entrou' }],
      op: [
        { t: 'Entrar na Botica da Seiva', loja: 'seiva' },
        { t: 'Seguir pelas pontes até o Salão do Cerne', fx: [{ missao: 'i_vida', etapa: 0 }, { missao: 'i_vida', etapa: 1 }], fim: true },
        { t: 'Seguir uma fila de criados de coleira escada abaixo, só para ver aonde vão', fx: [{ missao: 'i_vida', etapa: 0 }, { missao: 'i_vida', etapa: 1 }, { flag: 'i_vida_viu_escada' }], fim: true }
      ]
    }
  }
});

/* ---------- 4. A corte ---------- */
C.cena('i_vida_corte', {
  t: 'O Trono de Raiz',
  nos: {
    ini: {
      txt: [
        'O Salão do Cerne é uma cavidade no miolo da árvore, tão alta que o teto se perde no escuro. As paredes são madeira viva, cortada por veios dourados que pulsam devagar, e o ar é quente e doce como o de uma estufa.',
        'Sylwen Maraluz não está sentada no trono: ela é o trono. Da cintura para baixo é tronco, raiz e casca, enterrada no chão do salão. Da cintura para cima é uma mulher de pele lisa como madeira encerada, com cabelos que são galhos finos cheios de folhas, e olhos verdes e úmidos como musgo depois da chuva. É bonita de um jeito que dói olhar por muito tempo.',
        'À direita dela, apoiado numa bengala, um elfo de rosto fino, cabelo grisalho e rugas fundas em volta da boca: o príncipe Thalen, o único elfo velho de Aelvarin. À esquerda, uma elfa de verde-escuro com anéis de prata em todos os dedos, cada anel terminando num bico fino como cânula: Ysmera Valcorde, a Destiladora-Mor.'
      ],
      op: [
        { t: 'Curvar-se diante da Imperatriz', ir: 'fala' },
        { t: 'Ficar de pé', ir: 'fala' },
        { t: '[Elfo] Saudar a Imperatriz na língua antiga', se: { raca: 'elfo' }, fx: [{ rep: 'vida', v: 1 }], ir: 'fala' }
      ]
    },
    fala: {
      txt: [
        '— Viram a Clareira — diz Sylwen. A voz dela vem das paredes, não da boca. — Viram as avós moças e as meninas de cabelo branco. Vieram me chamar de monstro. Fiquem à vontade. Já me chamaram de coisa pior em línguas que não existem mais.',
        '— Agora vejam o que eu vejo. Os humanos vivem setenta anos e gastam quarenta brigando. Queimam floresta para plantar trigo que a guerra pisa. Matam por um palmo de terra que vão perder para a febre. Eu tiro dez anos de cada aldeia a cada colheita. Em troca, as aldeias de Aelvarin existem. Nenhum exército de Ferro atravessa a minha floresta. Nenhuma criança da Clareira nasce morta. Perguntem à parteira.',
        '— Chamam isso de crueldade. Eu chamo de jardinagem. Ninguém pergunta à roseira se ela quer ser podada.'
      ],
      op: [
        { t: 'Perguntar o que ela faz com os anos colhidos', ir: 'anos' },
        { t: 'Perguntar sobre o príncipe que envelhece', ir: 'thalen_q' },
        { t: 'Perguntar o que ela quer do grupo', ir: 'servico' }
      ]
    },
    anos: {
      txt: '— Bebemos — responde Sylwen, simplesmente. — E o resto alimenta a árvore. A Destiladora cuida dos números. — Ysmera inclina a cabeça, e os anéis tilintam. Thalen olha para o chão com uma força que parece doer.',
      op: [
        { t: 'Perguntar quanto é o resto', ir: 'corredor' },
        { t: 'Olhar para Thalen em vez da Imperatriz', ir: 'corredor' }
      ]
    },
    thalen_q: {
      txt: '— Meu neto acha que pode envelhecer como um humano e continuar sendo meu herdeiro — diz Sylwen, e a voz dela, pela primeira vez, esfria. — Ele não bebe. Em vinte anos estará morto, e eu terei de escolher outro. É escolha dele. Respeito escolhas, até as idiotas.',
      op: [
        { t: 'Olhar para o príncipe', ir: 'corredor' },
        { t: 'Dizer que escolher envelhecer não é idiotice', fx: [{ rep: 'vida', v: -1 }], ir: 'corredor' }
      ]
    },
    servico: {
      txt: '— Os Podadores queimam as minhas árvores de colheita. Uma por noite. Cada árvore queimada é uma colheita perdida, e cada colheita perdida é uma aldeia que vai pagar o dobro na próxima. Tragam-me a líder deles, Gerta Cedo-Branca, e terão a Folha de Passagem. Com ela, qualquer porta do tronco se abre, até o meu cerne.',
      fx: [{ flag: 'i_vida_oferta' }],
      op: [
        { t: 'Dizer que vai pensar', ir: 'corredor' },
        { t: 'Perguntar o que acontece com os Podadores entregues', ir: 'corredor' }
      ]
    },
    corredor: {
      txt: [
        'A audiência termina quando Sylwen fecha os olhos. As folhas do cabelo dela se dobram, como as de uma planta à noite.',
        'Na galeria de saída, Ysmera acompanha o grupo, falando de outra coisa: amanhã há o Banquete do Solstício, e hóspedes de fora são sempre uma curiosidade. Mais adiante, Thalen alcança {voces}, mancando, e diz baixo, sem parar de andar: — Jardim dos Velhos. Ao entardecer.'
      ],
      op: [
        { t: 'Ir ao Jardim dos Velhos encontrar Thalen', se: { semFlag: 'i_vida_thalen' }, ir: 'thalen' },
        { t: 'Aceitar o convite de Ysmera para o banquete', se: { semFlag: 'i_vida_banquete' }, ir: 'banquete' },
        { t: 'Encerrar o dia', ir: 'fim_dia' },
        { t: 'Sair do Salão do Cerne em silêncio', ir: 'fim_dia' }
      ]
    },
    thalen: {
      txt: [
        'O Jardim dos Velhos é um terraço esquecido no lado de fora do tronco, onde crescem umas poucas árvores cinzentas e tortas. Foram elfos, um dia. Elfos que pararam de beber. Thalen se senta no chão entre elas, devagar, com o cuidado de quem tem os joelhos de um velho.',
        '— Minha mãe era elfa. Meu pai era lenhador da Clareira. Eu vi os sacerdotes colherem o meu pai até ele virar casca e ir para a árvore da praça. Eu tinha oito anos. Desde então não bebo. Meu pai está em cada taça.',
        '— Minha avó precisa de anos, eu acredito nisso. Mas não de tantos. Quando eu era menino, vi uma vez o livro da Destiladora aberto na mesa dela. A maior parte do que se colhe não sobe para o cerne. Desce para as adegas. — Ele levanta os olhos. — Desçam à Destilaria e vejam. Há um caminho de raiz que sai daqui, dos jardineiros antigos. Ninguém usa há cem anos.'
      ],
      fx: [{ flag: 'i_vida_thalen' }],
      op: [
        { t: 'Aceitar o convite de Ysmera para o banquete', se: { semFlag: 'i_vida_banquete' }, ir: 'banquete' },
        { t: 'Encerrar o dia', ir: 'fim_dia' },
        { t: 'Dizer a Thalen que vai descer à Destilaria', ir: 'fim_dia' }
      ]
    },
    banquete: {
      txt: [
        'O Banquete do Solstício é servido numa galeria aberta para as nuvens. Os criados de coleira trazem jarras de cristal, cada uma com um rótulo escrito à mão: "Ferreiro da Clareira, trinta e dois anos, safra de outono." "Primeiro inverno de menina." "Avó, último ano." Os elfos discutem as safras como se discute vinho. Um nobre reclama que a safra de criança anda doce demais.',
        'Ysmera bebe muito e fala mais. Em certo momento, rindo, bate com o anel de prata na própria taça: — Nunca falta. Nunca. A gente colhe e sobra, colhe e sobra. Às vezes eu acho que podia colher menos. Mas aí, pensa: para quê?'
      ],
      fx: [{ flag: 'i_vida_banquete' }],
      op: [
        { t: 'Entreter a Destiladora até ela falar demais', teste: { per: 'atuacao', cd: 14 }, ok: 'ysmera_fala', falha: 'ysmera_cala' },
        { t: 'Tirar um dos anéis de Ysmera do dedo dela', teste: { per: 'prestidigitacao', cd: 16 }, ok: 'anel', falha: 'ysmera_cala' },
        { t: 'Beber com os elfos', fx: [{ trevas: 1, em: 'escolher' }, { cura: 'tudo', em: 'ator' }, { rep: 'vida', v: 1 }], ir: 'bebeu' },
        { t: 'Ir embora do banquete', ir: 'fim_dia' }
      ]
    },
    ysmera_fala: {
      txt: 'Ysmera ri, pede mais uma jarra e, sem perceber, conta que a porta selada da Destilaria só abre com os anéis dela: cada anel é uma chave, e ela tem dez. — Uma vez perdi um no banquete — diz, mostrando a mão. — Nunca achei. Está em algum lugar da árvore, abrindo portas sozinho.',
      fx: [{ flag: 'i_vida_pista_anel' }],
      op: [
        { t: 'Rir junto com ela', ir: 'fim_dia' },
        { t: 'Sair do banquete antes que ela lembre do que disse', ir: 'fim_dia' }
      ]
    },
    anel: {
      txt: 'O anel sai do dedo dela no meio de um gesto largo, entre uma risada e outra. É frio, pesado, e o bico de prata na ponta ainda tem uma gota dourada. Ysmera tem nove agora e não percebe.',
      fx: [{ flag: 'i_vida_anel' }, { xp: 100 }],
      op: [
        { t: 'Guardar o anel e sair do banquete', ir: 'fim_dia' },
        { t: 'Ficar até o fim do banquete, como se nada fosse', ir: 'fim_dia' }
      ]
    },
    ysmera_cala: {
      txt: 'Ysmera percebe alguma coisa: um olhar, um gesto, uma pergunta a mais. Sorri e muda de assunto, e pelo resto da noite não diz nada que não pudesse ser repetido diante da Imperatriz.',
      op: [
        { t: 'Sair do banquete', ir: 'fim_dia' },
        { t: 'Ficar e observar os nobres', ir: 'fim_dia' }
      ]
    },
    bebeu: {
      txt: 'A taça tem gosto de primeira manhã de verão. {ator} se sente melhor do que nunca. Do outro lado da mesa, a criada que serviu tem a gola da coleira úmida de dourado.',
      op: [
        { t: 'Deixar uma moeda na bandeja da criada', fx: [{ ouro: -1 }], ir: 'fim_dia' },
        { t: 'Sair do banquete', ir: 'fim_dia' }
      ]
    },
    fim_dia: {
      txt: 'De noite, Coração-de-Seiva brilha por dentro como uma lanterna. Pelas escadas que descem para baixo das raízes, os criados de coleira continuam passando, em fila, sem fazer barulho.',
      fx: [{ flag: 'i_vida_audiencia' }, { xp: 200 }],
      op: [
        { t: 'Dormir na hospedaria A Folha Eterna', fx: [{ missao: 'i_vida', etapa: 2 }], fim: true },
        { t: 'Passar a noite olhando os criados descerem', fx: [{ missao: 'i_vida', etapa: 2 }, { flag: 'i_vida_viu_escada' }], fim: true }
      ]
    }
  }
});

/* ---------- 5. A Destilaria ---------- */
C.cena('i_vida_destilaria', {
  t: 'A Adega dos Anos',
  nos: {
    ini: {
      txt: [
        'As escadas dos criados descem em espiral por dentro das raízes, cada vez mais quentes e úmidas. O cheiro muda no caminho: perfume de flor em cima, depois mel, depois uma coisa mais funda, de suor e de leite azedo, como um quarto de doente fechado há dias.',
        'No fim, uma porta de madeira viva, sem fechadura, com um único buraco do tamanho de um dedo. Dois guardiões da Seiva dormem de pé dos lados dela, enrolados nas próprias vinhas.'
      ],
      extra: [{ se: { flag: 'i_vida_pista_anel' }, txt: 'O buraco na porta tem o tamanho exato do bico de um dos anéis da Destiladora.' }],
      op: [
        { t: 'Seguir o caminho de raiz que Thalen mostrou', se: { flag: 'i_vida_thalen' }, mostrar: 'Alguém da corte precisaria mostrar outro caminho.', ir: 'raiz' },
        { t: 'Abrir a porta com o anel de Ysmera', se: { flag: 'i_vida_anel' }, mostrar: 'A porta só abre com um anel da Destiladora.', ir: 'dentro' },
        { t: 'Descer com os criados, de coleira de casca no pescoço', teste: { per: 'enganacao', cd: 14, quem: 'grupo' }, ok: 'dentro', falha: 'guardas' },
        { t: 'Voltar', fim: true }
      ]
    },
    raiz: {
      txt: 'O caminho dos jardineiros antigos é um túnel entre raízes, tão baixo que é preciso andar de quatro, e tão velho que as raízes cresceram por cima das marcas de ferramenta. Ele desemboca atrás de um barril, dentro da Destilaria, sem porta nenhuma no caminho.',
      op: [
        { t: 'Entrar devagar, sem tocar nas paredes', ir: 'dentro' },
        { t: 'Espiar primeiro por cima do barril', ir: 'dentro' }
      ]
    },
    guardas: {
      txt: 'Um dos guardiões abre os olhos, que são duas flores brancas. As vinhas se desenrolam com um som de corda molhada.',
      op: [
        { t: 'Lutar na porta', luta: { inim: [['guardiao_seiva', 2]], ok: 'dentro', fuga: 'fora' } },
        { t: 'Subir correndo as escadas', ir: 'fora' }
      ]
    },
    fora: {
      txt: '{Voces} sobe{m} as escadas de volta, com o coração na boca. Os guardiões não seguem: foram plantados ali, não para caçar.',
      op: [
        { t: 'Ir embora da escada dos criados', fim: true },
        { t: 'Prometer voltar por outro caminho', fim: true }
      ]
    },
    dentro: {
      txt: [
        'A Destilaria é uma adega do tamanho de uma aldeia. Milhares de barris de madeira clara, empilhados até o teto, cada um com uma placa: nome da aldeia, colheita, quantos anos. Em prateleiras de cristal, os frascos menores, os das safras finas, etiquetados com letra bonita: "Menina, nove anos, ano e meio."',
        'Nas paredes, entre as raízes, há gente. Humanos presos à madeira pelas costas, com a cânula de prata fixa na nuca, ligada por um tubo fino a um barril. São os doadores contínuos: dão um dia por semana, todas as semanas, e são alimentados com um pouco do próprio dourado para não secar. Uma mulher de rosto jovem e cabelo branco vira a cabeça e pergunta a ninguém: — Quantos anos eu tenho?'
      ],
      op: [{ t: 'Seguir os tubos até o centro da adega', ir: 'veia' }, { t: 'Perguntar à mulher da parede como ela se chama', ir: 'veia' }]
    },
    veia: {
      txt: [
        'No centro da Destilaria, todos os tubos se juntam num tanque largo de madeira, e do tanque saem dois caminhos. Um é um fio dourado fino, da grossura de um dedo, que sobe pela parede e entra no teto, na direção do cerne da árvore. O outro são canos grossos como braços, que vão para as adegas dos banquetes, para as casas nobres, para a Botica.',
        'Sobre uma mesa de trabalho, aberto, está o Livro da Destilaria, na letra caprichada de Ysmera. Cada aldeia, cada colheita, uma linha. E em cada linha, três números: "Colhido: 10. Ao cerne: 1. À mesa: 9."',
        'A Imperatriz precisa de um ano em cada dez. Os outros nove são bebidos.'
      ],
      fx: [{ flag: 'i_vida_destilaria_vista' }, { missao: 'i_vida', etapa: 3 }, { xp: 300 }, { log: 'No Livro da Destilaria: de cada dez anos colhidos, um sobe para o cerne da árvore e nove vão para as mesas dos elfos.' }],
      op: [
        { t: 'Levar o Livro da Destilaria', fx: [{ flag: 'i_vida_livro' }], ir: 'veia2' },
        { t: '[Druida] Pôr a mão no fio dourado que sobe', se: { classe: 'druida' }, ir: 'druida' },
        { t: 'Seguir adiante sem tocar em nada', ir: 'veia2' }
      ]
    },
    druida: {
      txt: 'O fio é morno e vibra. Lá em cima, muito acima, alguma coisa bate devagar, como um coração enorme dormindo, e cada batida puxa um pouco do fio. A batida não é só da árvore. Ela vai longe, mais longe do que a floresta, como raiz que atravessa o mundo inteiro por baixo da terra. {ator} tira a mão, com a sensação de ter encostado em algo que não devia ser tocado.',
      fx: [{ flag: 'i_vida_pista_cerne' }],
      op: [
        { t: 'Limpar a mão na roupa e seguir', ir: 'veia2' },
        { t: 'Contar aos outros o que sentiu lá em cima', ir: 'veia2' }
      ]
    },
    veia2: {
      txt: 'Os doadores contínuos olham em silêncio. Alguns dormem. A mulher de cabelo branco ainda pergunta, de vez em quando, quantos anos tem.',
      op: [
        { t: 'Soltar os doadores contínuos das paredes', se: { semFlag: 'i_vida_doadores_soltos' }, ir: 'doadores' },
        { t: 'Sair pelas escadas dos criados, de cabeça baixa', teste: { per: 'furtividade', cd: 14, quem: 'grupo' }, ok: 'saiu', falha: 'alarme' },
        { t: 'Esperar atrás dos barris pela troca dos guardiões', teste: { per: 'percepcao', cd: 13, quem: 'melhor' }, ok: 'saiu', falha: 'alarme' },
        { t: 'Voltar pelo túnel de raiz dos jardineiros', se: { flag: 'i_vida_thalen' }, ir: 'saiu' }
      ]
    },
    doadores: {
      txt: [
        'As cânulas saem com um som molhado. Sem o dourado, os doadores amolecem como velas no sol. Uns choram. Outros pedem para voltar à parede, porque ali pelo menos havia comida e não doía. A mulher de cabelo branco se levanta sozinha e anda até a escada.',
        '— Quero ver o céu — diz. — Depois, tanto faz. — Quase todos vão com ela. Vão morrer em poucos dias, lá fora, ao sol. Morrer de verdade, sem árvore nenhuma.'
      ],
      fx: [{ flag: 'i_vida_doadores_soltos' }, { rep: 'povo', v: 1 }, { rep: 'vida', v: -1 }, { xp: 150 }],
      op: [
        { t: 'Ajudar os que querem subir', ir: 'veia2' },
        { t: 'Recolocar a cânula em quem pede para ficar', fx: [{ trevas: 1, em: 'escolher' }], ir: 'veia2' }
      ]
    },
    alarme: {
      txt: 'Na escada, um guardião acorda com o cheiro de gente de fora. As vinhas fecham o caminho, e uma árvore desperta se arranca da parede da adega.',
      op: [
        { t: 'Abrir caminho à força', luta: { inim: [['guardiao_seiva', 1], ['arvore_desperta', 1]], ok: 'saiu', fuga: 'perdeu_livro' } },
        { t: 'Correr de volta para o meio dos barris e se jogar no tanque', fx: [{ dano: '2d6', t: 'necro', em: 'todos' }], ir: 'perdeu_livro' }
      ]
    },
    perdeu_livro: {
      txt: 'A fuga é feia, escorregando em dourado, com vinhas agarrando os tornozelos. Quando enfim a escada termina e a cidade aparece lá em cima, todo mundo está inteiro. Quase.',
      extra: [{ se: { flag: 'i_vida_livro' }, txt: 'O Livro da Destilaria ficou para trás, caído entre as raízes, que o engolem como engolem tudo. Pelo menos o que estava escrito nele ninguém vai esquecer.' }],
      fx: [{ limpa: 'i_vida_livro' }],
      op: [
        { t: 'Recuperar o fôlego numa ponte qualquer', fim: true },
        { t: 'Rir de nervoso, alto demais para Coração-de-Seiva', fx: [{ rep: 'vida', v: -1 }], fim: true }
      ]
    },
    saiu: {
      txt: 'Lá em cima, a cidade brilha como sempre. Ninguém nas pontes faz ideia de onde vem o que bebe. Ou faz, e não se importa. Agora há três portas possíveis para o cerne da árvore: o fogo dos Podadores, o sangue do príncipe Thalen ou a Folha da Imperatriz.',
      op: [
        { t: 'Subir para as pontes', fim: true },
        { t: 'Parar na Botica e ler os rótulos de novo', fim: true }
      ]
    }
  }
});

/* ---------- 6. A conspiração ---------- */
C.cena('i_vida_conspiracao', {
  t: 'Fogo, Sangue ou Folha',
  nos: {
    ini: {
      txt: [
        'O cerne da árvore fica no alto do tronco, e só há três jeitos de chegar lá sem ser convidado.',
        'Gerta Cedo-Branca e os Podadores têm fogo-de-resina e, agora, o caminho da Destilaria: dali, o fogo sobe pelas raízes como sobe por um pavio. O príncipe Thalen tem o sangue dos Maraluz, e a Passagem das Folhas se abre para esse sangue. A Imperatriz tem a Folha de Passagem, e o preço dela é Gerta.',
        'E há Ysmera Valcorde, que não abre porta nenhuma, mas sabe exatamente para onde vão os nove anos.'
      ],
      op: [
        { t: 'Pesar cada caminho com calma', ir: 'escolha' },
        { t: 'Já saber qual caminho tomar', ir: 'escolha' }
      ]
    },
    escolha: {
      txt: 'Em Aelvarin, ninguém tem pressa. A próxima colheita da Clareira, porém, tem data marcada.',
      op: [
        { t: 'Mostrar o Livro da Destilaria a Ysmera', se: [{ flag: 'i_vida_livro' }, { semFlag: 'i_vida_ysmera_feito' }], ir: 'ysmera' },
        { t: 'Levar o fogo dos Podadores para dentro do tronco', se: { flag: 'i_vida_gerta' }, mostrar: 'É preciso conhecer Gerta Cedo-Branca, no Bosque dos Enforcados.', ir: 'podadores' },
        { t: 'Aceitar subir com o príncipe Thalen', ir: 'thalen' },
        { t: 'Entregar Gerta Cedo-Branca à Imperatriz', se: { flag: 'i_vida_gerta' }, mostrar: 'É preciso saber onde os Podadores se escondem.', ir: 'coroa' },
        { t: 'Pensar melhor e voltar depois', fim: true }
      ]
    },
    ysmera: {
      txt: [
        'Ysmera recebe o grupo no seu gabinete, perto da adega, e fica muito quieta ao reconhecer a própria letra. Depois sorri, um sorriso pequeno de quem faz contas.',
        '— Posso pagar — diz. — Bem. Ou posso chamar os guardiões. Ou vocês podem me dizer o que querem, e eu decido qual das duas coisas é mais barata.'
      ],
      fx: [{ flag: 'i_vida_ysmera_feito' }],
      op: [
        { t: 'Exigir que ela conte tudo e repita diante da Imperatriz', teste: { per: 'intimidacao', cd: 15 }, ok: 'ysmera_conta', falha: 'ysmera_guardas' },
        { t: 'Aceitar o ouro e devolver o Livro', fx: [{ ouro: 250 }, { trevas: 1, em: 'escolher' }, { limpa: 'i_vida_livro' }, { rep: 'vida', v: 1 }], ir: 'ysmera_compra' }
      ]
    },
    ysmera_conta: {
      txt: [
        'Ela pesa as opções por um tempo longo, como só um elfo consegue. Depois se senta.',
        '— O cerne precisa de um ano em dez. Sem esse ano, a árvore seca. A Imperatriz sabe, eu sei, o Conselho das Folhas sabe. Os outros nove são nossos. São a nossa eternidade. — Ela gira um dos anéis. — E não se enganem: a Imperatriz finge não ver por um motivo. Se ela cortasse os nove, a nobreza a arrancaria do cerne amanhã e plantaria lá alguém que cobraria vinte.',
        '— Repito tudo isso na frente dela, se for o preço de continuar viva. Mas guardem uma coisa: quem bebe os nove anos são os mesmos elfos que vocês vão ter de encarar depois.'
      ],
      fx: [{ flag: 'i_vida_testemunha' }, { xp: 200 }, { log: 'Ysmera Valcorde confessou: o cerne da árvore precisa de um ano em dez. Os outros nove são a eternidade dos nobres.' }],
      op: [
        { t: 'Dizer a Ysmera que ela vai repetir tudo', ir: 'escolha' },
        { t: 'Perguntar quanto ela mesma bebe', ir: 'escolha' }
      ]
    },
    ysmera_guardas: {
      txt: 'Ysmera bate um anel na mesa, e o som chama o que estava esperando atrás da porta.',
      op: [
        { t: 'Lutar e sair do gabinete', luta: { inim: [['guardiao_seiva', 1], ['sacerdote_seiva', 1]], ok: 'ysmera_conta', fuga: 'escolha' } },
        { t: 'Fugir pela janela do gabinete', fx: [{ dano: '2d6', t: 'cont', em: 'todos' }], ir: 'escolha' }
      ]
    },
    ysmera_compra: {
      txt: 'Ysmera conta as moedas uma por uma, depois joga o Livro no braseiro do gabinete e espera queimar inteiro. — Negócio bom é o que deixa as duas partes mais ricas — diz. — Voltem quando quiserem. Estrangeiro com preço é o melhor tipo de estrangeiro.',
      op: [
        { t: 'Guardar o ouro', ir: 'escolha' },
        { t: 'Contar o ouro na frente dela, devagar', ir: 'escolha' }
      ]
    },
    podadores: {
      txt: [
        'No acampamento do Bosque, Gerta escuta o que o grupo viu na Destilaria e não se surpreende. — Nove em dez — repete. — Eu achava que era tudo. Pior ainda: é por gula.',
        'O plano dela é simples: entrar pela Destilaria na noite do banquete, com fogo-de-resina, e acender os barris. O fogo sobe pelas raízes como por um pavio. — Árvore é madeira — diz ela. — Madeira queima.',
        'Só que bem ao lado da Destilaria, no tronco baixo, fica o Berçário das Folhas, onde dormem as crianças elfas. Gerta sabe. — Os filhos deles bebem os nossos anos desde o berço — diz, sem levantar os olhos da faca.'
      ],
      op: [
        { t: 'Queimar só a Destilaria e conter o fogo antes do Berçário', teste: { per: 'sobrevivencia', cd: 15, quem: 'melhor' }, ok: 'fogo_contido', falha: 'fogo_solto' },
        { t: '[Druida] Pedir às raízes que fechem o caminho do fogo', se: { classe: 'druida' }, teste: { per: 'natureza', cd: 13 }, ok: 'fogo_contido', falha: 'fogo_solto' },
        { t: 'Deixar o fogo subir para onde quiser', fx: [{ trevas: 2, em: 'escolher' }], ir: 'fogo_solto' },
        { t: 'Desistir do fogo', ir: 'escolha' }
      ]
    },
    fogo_contido: {
      txt: [
        'A Destilaria arde como uma fornalha. Dez mil barris de anos humanos fervem e explodem, e o vapor dourado sai pelas raízes procurando as aldeias de onde veio. Os Podadores cortam as raízes que levam ao Berçário e jogam terra molhada no corte. O fogo para ali.',
        'Lá em cima, a árvore inteira estremece, e pela primeira vez em séculos as folhas de Coração-de-Seiva caem fora de hora. O canal queimado sobe pelas raízes até perto do cerne. — Agora tem caminho — diz Gerta, com o rosto preto de fuligem. — E tem pressa.'
      ],
      fx: [{ flag: 'i_vida_fogo' }, { flag: 'i_vida_lado' }, { rep: 'vida', v: -3 }, { rep: 'povo', v: 2 }, { missao: 'i_vida', etapa: 4 }, { xp: 500 }],
      op: [
        { t: 'Seguir Gerta pelo canal queimado', fim: true },
        { t: 'Ficar e ajudar a apagar as brasas perto do Berçário', fx: [{ rep: 'vida', v: 1 }], fim: true }
      ]
    },
    fogo_solto: {
      txt: [
        'O fogo não respeita plano. Sobe pela Destilaria, pelas raízes, pelo tronco baixo, e chega ao tronco baixo, onde fica o Berçário das Folhas, antes que alguém consiga chegar lá. A fumaça sobe por aquele lado da árvore a noite inteira. Ninguém sabe ainda quantos estavam lá dentro. Vão saber de manhã.',
        'Gerta olha para o fogo e não diz nada por um tempo. Depois aperta a faca e aponta para o canal queimado que sobe na direção do cerne. — Agora não tem volta — diz. — Para ninguém.'
      ],
      fx: [{ flag: 'i_vida_fogo' }, { flag: 'i_vida_bercario' }, { flag: 'i_vida_lado' }, { rep: 'vida', v: -5 }, { trevas: 1, em: 'todos' }, { missao: 'i_vida', etapa: 4 }, { xp: 400 }],
      op: [
        { t: 'Seguir Gerta sem dizer nada', fim: true },
        { t: 'Voltar para tentar o Berçário', fx: [{ dano: '4d6', t: 'fogo', em: 'todos' }], fim: true }
      ]
    },
    thalen: {
      txt: [
        'Thalen recebe a proposta no Jardim dos Velhos, sentado entre as árvores cinzentas. — A Passagem das Folhas abre para o sangue Maraluz — diz. — Eu vou junto. Quero olhar para ela quando ouvir o que tem para ouvir.',
        '— Só uma coisa. Se ela me matar lá em cima, não deixem que me bebam. Queimem o que sobrar. Prometem?'
      ],
      extra: [{ se: { semFlag: 'i_vida_thalen' }, txt: 'Antes, ele conta por que não bebe: o pai, lenhador da Clareira, foi colhido até virar casca. — Meu pai está em cada taça — diz.' }],
      fx: [{ flag: 'i_vida_thalen' }],
      op: [
        { t: 'Prometer', fx: [{ flag: 'i_vida_thalen_junto' }, { flag: 'i_vida_lado' }, { missao: 'i_vida', etapa: 4 }, { xp: 400 }], ir: 'thalen_ok' },
        { t: 'Recusar a companhia dele', ir: 'escolha' }
      ]
    },
    thalen_ok: {
      txt: 'Thalen se levanta com a bengala, e por um instante parece mais moço. — Ao amanhecer, então. A Passagem fica atrás do Salão do Cerne. Minha avó vai saber que estou chegando. Ela sempre sabe quando eu me mexo. Sou o único pedaço dela que envelhece.',
      op: [
        { t: 'Despedir-se até o amanhecer', fim: true },
        { t: 'Ficar com Thalen entre as árvores cinzentas até tarde', fim: true }
      ]
    },
    coroa: {
      txt: [
        'O acampamento dos Podadores fica numa clareira escondida do Bosque, entre as árvores dos enforcados. Os guardiões da Imperatriz esperam na borda, prontos. Lá dentro, uns vinte humanos de cabelo branco cozinham uma sopa rala. Gerta afia a faca de podar perto do fogo.',
        'Ela vê o grupo chegar e, depois, vê os guardiões atrás. Entende tudo de uma vez.'
      ],
      op: [
        { t: 'Mandar os guardiões atacarem o acampamento', fx: [{ trevas: 2, em: 'lider' }, { trevas: 1, em: 'todos' }], ir: 'massacre' },
        { t: 'Convencer Gerta a se entregar sozinha, para que os outros vivam', teste: { per: 'persuasao', cd: 14 }, ok: 'entregou', falha: 'massacre' },
        { t: 'Desistir e mandar os guardiões embora', fx: [{ rep: 'vida', v: -1 }], ir: 'escolha' }
      ]
    },
    massacre: {
      txt: [
        'Os guardiões entram no acampamento como enchente. As vinhas puxam as pessoas pelos tornozelos, pelo pescoço, e as levam para as árvores mais próximas, onde a casca já começa a se abrir para recebê-las. Os Podadores lutam com facas de podar e foices. Não adianta.',
        'Gerta é a última. Ela não pede nada. Cospe no chão e olha para {voces} até as vinhas cobrirem os olhos dela.'
      ],
      fx: [{ flag: 'i_vida_coroa' }, { flag: 'i_vida_lado' }, { flag: 'i_vida_gerta_morta' }, { rep: 'vida', v: 3 }, { rep: 'povo', v: -3 }, { missao: 'i_vida', etapa: 4 }, { ouro: 200 }, { xp: 400 }, { log: 'Os Podadores foram entregues à Imperatriz. O grupo recebeu a Folha de Passagem.' }],
      op: [
        { t: 'Pegar a Folha e ir embora', fim: true },
        { t: 'Ficar até a última árvore fechar', fx: [{ cond: 'amedrontado', em: 'aleatorio' }], fim: true }
      ]
    },
    entregou: {
      txt: [
        'Gerta escuta, olhando para os vinte de cabelo branco que comem a sopa. Depois guarda a faca. — Eles vivem? Todos? — A palavra da Imperatriz é dada, e em Aelvarin palavra de Imperatriz se cumpre.',
        'Ela vai sozinha até os guardiões, sem amarras. No caminho, para diante de {voces} e diz baixinho: — Não bebam nada lá em cima. Nunca. — Na borda do Bosque, há uma árvore nova antes do anoitecer.'
      ],
      fx: [{ flag: 'i_vida_coroa' }, { flag: 'i_vida_lado' }, { flag: 'i_vida_gerta_morta' }, { trevas: 1, em: 'lider' }, { rep: 'vida', v: 2 }, { rep: 'povo', v: -1 }, { missao: 'i_vida', etapa: 4 }, { ouro: 200 }, { xp: 400 }, { log: 'Gerta Cedo-Branca se entregou à Imperatriz para salvar os Podadores. O grupo recebeu a Folha de Passagem.' }],
      op: [
        { t: 'Pegar a Folha e ir embora', fim: true },
        { t: 'Visitar a árvore nova antes de partir', fim: true }
      ]
    }
  }
});

/* ---------- 7. A subida pelo tronco ---------- */
C.cena('i_vida_tronco', {
  t: 'Por Dentro da Árvore',
  nos: {
    ini: {
      txt: [
        'Por dentro, o tronco de Coração-de-Seiva é um corpo. Há vasos do tamanho de túneis por onde a seiva sobe com um som de respiração, e paredes que se contraem devagar quando alguém encosta. Quanto mais alto, mais quente, e mais alto também o barulho que vem de cima: uma batida lenta, funda, que faz tremer os dentes.',
        'Os guardiões do tronco não dormem. Estão crescidos nas paredes e se soltam quando alguém passa sem permissão.'
      ],
      extra: [
        { se: { nao: { nivel: 6 } }, txt: 'A cada batida lá em cima, o chão inteiro pulsa, e dá para sentir na barriga o tamanho da coisa que bate. Gente pouco calejada não tem o que fazer contra isso.' },
        { se: { semFlag: 'i_vida_lado' }, txt: 'Sem fogo, sem sangue Maraluz e sem a Folha, as paredes não se abrem.' }
      ],
      op: [
        { t: 'Subir pelo canal que o fogo abriu', se: { flag: 'i_vida_fogo' }, mostrar: 'Só o fogo dos Podadores abriria um caminho pelas raízes.', ir: 'queimado' },
        { t: 'Abrir a Passagem das Folhas com o sangue de Thalen', se: { flag: 'i_vida_thalen_junto' }, mostrar: 'A Passagem das Folhas só abre para o sangue Maraluz.', ir: 'folhas' },
        { t: 'Mostrar a Folha de Passagem', se: { flag: 'i_vida_coroa' }, mostrar: 'A Folha de Passagem tem preço, e quem cobra é a Imperatriz.', ir: 'escolta' },
        { t: 'Descer', fim: true },
        { t: 'Encostar a mão na parede e sentir a batida', fx: [{ dano: '1d6', t: 'psi', em: 'ator' }], fim: true }
      ]
    },
    queimado: {
      txt: 'O canal queimado sobe entre as raízes como uma chaminé preta, ainda quente, cheirando a resina e a outra coisa. As paredes em volta sangram seiva grossa. No meio do caminho, uma árvore desperta e um guardião da Seiva, meio carbonizados, se arrancam da madeira para fechar a passagem.',
      op: [{ t: 'Abrir caminho pelo fogo', luta: { inim: [['arvore_desperta', 1], ['guardiao_seiva', 1]], ok: 'cerne', fuga: 'desce' } }, { t: 'Recuar pelo canal antes que fechem o caminho', ir: 'desce' }]
    },
    folhas: {
      txt: 'Thalen corta a palma com uma faca de jardineiro e encosta a mão na parede atrás do Salão do Cerne. A madeira se abre como pálpebra. Lá dentro, uma escada de folhas sobe em espiral, e as folhas se mexem sob os pés como se respirassem. A seiva aperta de todos os lados, pesada como água funda.',
      op: [{ t: 'Subir contra a pressão da seiva', teste: { sv: 'con', cd: 14, quem: 'todos' }, falhaFx: [{ dano: '2d8', t: 'cont' }], ok: 'cerne', falha: 'cerne' }, { t: 'Recuar antes que a seiva esmague alguém', ir: 'desce' }]
    },
    escolta: {
      txt: 'A Folha de Passagem é verde e nunca murcha. Quando ela toca a parede, as vinhas se afastam com respeito, e os guardiões do tronco curvam a cabeça de flor branca. Uma dríade acompanha o grupo até o alto, cantando baixinho uma canção que fala de poda.',
      op: [
        { t: 'Subir calado', ir: 'cerne' },
        { t: 'Pedir à dríade que cante mais alto', ir: 'cerne' }
      ]
    },
    cerne: {
      txt: [
        'O cerne é uma câmara redonda no alto do tronco, e no centro dela bate um coração. Um coração de madeira do tamanho de uma casa, coberto de veias douradas, que se contrai e relaxa com um som de tambor de guerra. O fio fino que vem da Destilaria entra nele por baixo.',
        'Sylwen Maraluz está fundida no coração, com o torso saindo da madeira como uma figura de proa. Os galhos do cabelo dela tocam o teto. Ela abre os olhos verdes antes que alguém diga nada.'
      ],
      fx: [{ flag: 'i_vida_no_topo' }],
      op: [{ t: 'Encarar a Imperatriz', fx: [{ missao: 'i_vida', etapa: 5 }, { xp: 300 }], cena: 'i_vida_trono' }, { t: 'Chamar a Imperatriz pelo nome', fx: [{ missao: 'i_vida', etapa: 5 }, { xp: 300 }], cena: 'i_vida_trono' }]
    },
    desce: {
      txt: '{Voces} desce{m} pelos vasos da árvore escorregando em seiva, até o chão. Lá em cima, a batida continua, paciente.',
      op: [
        { t: 'Sair da árvore', fim: true },
        { t: 'Descansar ao pé do tronco, ouvindo a batida', fim: true }
      ]
    }
  }
});

/* ---------- 8. O confronto ---------- */
C.cena('i_vida_trono', {
  t: 'O Coração Verde',
  nos: {
    ini: {
      txt: [
        '— Chegaram até o meu coração — diz Sylwen. — Então merecem saber o que ele é. — A batida enche a câmara. — Isto não é a árvore de Aelvarin. É um Pilar.',
        '— Quando a Morte se partiu, a vida perdeu o rumo junto com ela. As sementes apodreciam na terra. As feridas não fechavam. As mulheres pariam crianças mortas que mordiam. Quatro de nós fizeram pacto para segurar o que sobrou do mundo. Eu seguro a Vida. Não a de Aelvarin: a de toda parte. O trigo de Grãoseco espiga porque este coração bate. A ferida de uma espada fecha em Ferrumgard porque este coração bate. Quem pariu cada um de vocês pariu um filho vivo porque eu paguei.',
        '— O coração come um ano em dez das aldeias humanas. É pouco para o que compra. Os outros nove, os meus nobres bebem, e eu deixo, porque sem eles eu não ficaria um dia aqui dentro. Isso é governar. Agora digam o que vieram dizer.'
      ],
      extra: [
        { se: { flag: 'i_vida_fogo' }, txt: 'Há cheiro de queimado na câmara, e as veias douradas do coração estão mais finas, escuras nas bordas. — Fogo — diz Sylwen, sem raiva, só com cansaço. — Sempre o fogo.' },
        { se: { flag: 'i_vida_bercario' }, txt: '— O Berçário — acrescenta ela, e a voz das paredes treme. — Eu senti cada um. Vocês vão sentir também, quando chegar a hora de vocês.' },
        { se: { flag: 'i_vida_thalen_junto' }, txt: 'Thalen dá um passo à frente, apoiado na bengala. A avó olha para ele e, por um momento, a batida falha. — Meu menino velho — diz ela.' },
        { se: { flag: 'i_vida_coroa' }, txt: '— Meus caçadores de Podadores. Vieram buscar a recompensa?' }
      ],
      fx: [{ log: 'Sylwen Maraluz é um dos quatro Pilares: o coração da grande árvore sustenta a Vida no mundo inteiro.' }],
      op: [
        { t: 'Pôr a mão na arma', ir: 'escolha' },
        { t: 'Responder primeiro com palavras', ir: 'escolha' }
      ]
    },
    escolha: {
      txt: 'O coração bate. As raízes do cabelo da Imperatriz se mexem, devagar, à espera.',
      op: [
        { t: 'Lutar contra a Imperatriz Verdejante', se: { semFlag: 'i_vida_fogo' }, luta: { inim: [['imp_vida', 1], ['guardiao_seiva', 1]], ok: 'vencida', fuga: 'fuga', derrota: 'derrota', titulo: 'O Coração Verde' } },
        { t: 'Lutar contra a Imperatriz Verdejante', se: { flag: 'i_vida_fogo' }, luta: { inim: [['imp_vida', 1]], ok: 'vencida', fuga: 'fuga', derrota: 'derrota', titulo: 'O Coração Verde' } },
        { t: 'Exigir que o Dízimo das aldeias acabe', se: [{ flag: 'i_vida_testemunha' }, { semFlag: 'i_vida_exigiu' }], mostrar: 'Seria preciso provar, com voz da corte, para onde vão os nove anos.', fx: [{ flag: 'i_vida_exigiu' }], ir: 'exigencia' },
        { t: 'Aceitar a seiva do cerne e servir à Imperatriz', ir: 'alianca' },
        { t: 'Descer do cerne', fim: true }
      ]
    },
    exigencia: {
      txt: [
        'Ysmera aparece na entrada da câmara, trazida por quem a obrigou a vir, e repete o que disse no gabinete, palavra por palavra. Um ano em dez para o coração. Nove para a mesa. A nobreza sabe. A Imperatriz sabe.',
        '— E daí? — pergunta Sylwen. — Querem que eu corte os nove? Os nobres me arrancam daqui antes da lua cheia e plantam no meu lugar quem cobre vinte.',
        'A proposta é outra, e é simples de dizer: que o ano do coração pare de vir das aldeias. Que venha dos elfos. Um ano em cada dez de cada elfo de Aelvarin, que tem séculos para gastar. Que a mesa feche.'
      ],
      op: [
        { t: 'Pedir a Thalen que fale pela mãe e pelo pai dele', se: { flag: 'i_vida_thalen_junto' }, mostrar: 'Faltaria alguém do sangue dela para falar.', teste: { per: 'persuasao', cd: 18 }, ok: 'reforma', falha: 'recusa' },
        { t: 'Lembrar a ela dos doadores das paredes, que pediram para ver o céu', se: { flag: 'i_vida_doadores_soltos' }, teste: { per: 'persuasao', cd: 20 }, ok: 'reforma', falha: 'recusa' },
        { t: 'Insistir só com a confissão de Ysmera', teste: { per: 'persuasao', cd: 22 }, ok: 'reforma', falha: 'recusa' },
        { t: 'Desistir da exigência, por enquanto', ir: 'escolha' }
      ]
    },
    recusa: {
      txt: '— Vocês falam de justiça como quem nunca segurou nada — diz Sylwen. — Se eu tirar dos elfos, os elfos me tiram daqui. Se me tirarem daqui, o coração para. E se o coração parar, as crianças das aldeias que vocês querem salvar nascem mortas. Escolham outra coisa.',
      op: [
        { t: 'Calar', ir: 'escolha' },
        { t: 'Dizer que ela governa para os nobres, não para a vida', ir: 'escolha' }
      ]
    },
    reforma: {
      txt: [
        'Sylwen fecha os olhos por muito tempo. O coração bate mais devagar, como se pensasse junto.',
        '— Um ano de cada elfo — diz ela, por fim. — Eles vão me odiar. Vão tentar me arrancar daqui. Então vou dar primeiro, para que nenhum deles possa dizer que a Imperatriz não paga. — Ela afunda as mãos no próprio coração de madeira.',
        'A pele dela, lisa como madeira encerada, racha. Os galhos do cabelo perdem metade das folhas. Os olhos verdes ficam cinzentos nas bordas. Quando ela tira as mãos, Sylwen Maraluz tem, pela primeira vez em mil anos, o rosto de uma velha. Lá embaixo, na Clareira e em todas as aldeias de Aelvarin, a próxima colheita não vai acontecer.',
        'Mas o coração pede mais um preço, e Sylwen o diz em voz alta: o Dízimo muda de mão, e a mudança precisa de quem a pagou para acontecer. Ela aponta para {ator}. — Você. Dez anos. Para que eu não esqueça de onde veio a ideia.'
      ],
      op: [
        { t: 'Dar os dez anos', fx: [{ cond: 'envelhecido', em: 'ator' }, { dano: '4d10', t: 'necro', em: 'ator' }, { imp: 'vida', v: 'reformado' }, { missao: 'i_vida', fim: 'concluida' }, { item: 'cajado_raizes' }, { rep: 'povo', v: 3 }, { rep: 'vida', v: -1 }, { xp: 1500 }, { log: 'Sylwen Maraluz deu os próprios anos ao coração da árvore. O Dízimo das aldeias acabou: agora pagam os elfos. {ator} deu dez anos para isso.' }], ir: 'reforma_fim' },
        { t: 'Oferecer a mão em vez da nuca', fx: [{ cond: 'envelhecido', em: 'ator' }, { dano: '4d10', t: 'necro', em: 'ator' }, { imp: 'vida', v: 'reformado' }, { missao: 'i_vida', fim: 'concluida' }, { item: 'cajado_raizes' }, { rep: 'povo', v: 3 }, { rep: 'vida', v: -1 }, { xp: 1500 }, { log: 'Sylwen Maraluz deu os próprios anos ao coração da árvore. O Dízimo das aldeias acabou: agora pagam os elfos. {ator} deu dez anos para isso.' }], ir: 'reforma_fim' }
      ]
    },
    reforma_fim: {
      txt: 'A cânula da Imperatriz é a ponta de um galho. Dói como qualquer colheita, e um pouco mais. Quando acaba, {ator} tem rugas novas e um fio branco a mais, e nas mãos um cajado de raiz viva que Sylwen arranca do próprio trono. — Para quando os meus nobres vierem cobrar — diz ela. — Vão vir.',
      extra: [{ se: { flag: 'i_vida_thalen_junto' }, txt: 'Thalen chora sem barulho, encostado na parede do cerne. A avó estende a mão de velha para ele, e ele aceita.' }],
      op: [
        { t: 'Descer da árvore', fim: true },
        { t: 'Ficar ao lado da Imperatriz velha mais um pouco', fim: true }
      ]
    },
    vencida: {
      txt: [
        'Sylwen está meio arrancada do próprio coração, com o torso aberto em lascas e uma seiva verde e espessa escorrendo pelas rachaduras, como sangue de planta. O coração da árvore bate fora de compasso. Lá fora, as folhas da copa caem às centenas.',
        '— Se eu morrer, ele para — diz ela, com uma voz que já não vem das paredes. — Não amanhã. Agora. Em toda parte. Ou alguém entra no meu lugar e deixa as raízes subirem pelas pernas para sempre. Decidam. O coração não espera.'
      ],
      op: [
        { t: 'Matar Sylwen e deixar o coração parar', ir: 'morte' },
        { t: 'Matar Sylwen e entrar no lugar dela: alguém do grupo se funde ao coração', fx: [{ imp: 'vida', v: 'coroado', em: 'escolher' }, { missao: 'i_vida', fim: 'concluida' }, { ouro: 300 }, { xp: 1500 }, { log: 'Sylwen Maraluz morreu. {ator} entrou no coração da árvore e se tornou o novo Pilar da Vida.' }], ir: 'coroa' },
        { t: 'Poupá-la, se ela acabar com o Dízimo das aldeias', se: { flag: 'i_vida_testemunha' }, mostrar: 'Ela não aceita condição de quem não sabe para onde vão os nove anos.', teste: { per: 'intimidacao', cd: 17 }, ok: 'reforma', falha: 'vencida_recusa' }
      ]
    },
    vencida_recusa: {
      txt: '— Condição de quem está com a faca é ordem — diz Sylwen, e ri, um riso de folha seca. — Árvore não obedece. Acabem com isso.',
      op: [
        { t: 'Matar Sylwen e deixar o coração parar', ir: 'morte' },
        { t: 'Matar Sylwen e entrar no lugar dela: alguém do grupo se funde ao coração', fx: [{ imp: 'vida', v: 'coroado', em: 'escolher' }, { missao: 'i_vida', fim: 'concluida' }, { ouro: 300 }, { xp: 1500 }, { log: 'Sylwen Maraluz morreu. {ator} entrou no coração da árvore e se tornou o novo Pilar da Vida.' }], ir: 'coroa' }
      ]
    },
    morte: {
      txt: [
        'Ela leva muito tempo para parar de se mexer. Mesmo depois que o último golpe separa o torso da madeira, os dedos continuam procurando terra no chão do cerne. Mas o coração sabe. Ele bate uma vez, forte, outra vez, mais fraco, e então para, com um estalo de tronco velho se partindo.',
        'O silêncio desce pela árvore inteira. Lá fora, a copa de Coração-de-Seiva fica amarela em uma hora. Os canais dourados param de correr. Em toda Aelvarin, os elfos sentem o primeiro frio da vida deles.',
        'Longe dali, um soldado de Ferro olha a ferida no braço e percebe que ela não está fechando. Em Grãoseco, uma espiga de trigo para de crescer no meio do caminho. Em algum lugar, uma parteira segura um recém-nascido que não chora. A vida do mundo perdeu o fôlego.'
      ],
      extra: [
        { se: { flag: 'i_vida_thalen_junto' }, txt: 'Thalen se ajoelha ao lado do que sobrou da avó e fecha os olhos dela com a mão manchada. — Eu queria que ela pagasse — diz. — Não queria que ela morresse. Achei que era a mesma coisa.' },
        { se: { flag: 'i_vida_thalen_junto' }, txt: 'Depois ele lembra o grupo da promessa: queimar o que sobrar dele, um dia, e não deixar que o bebam.' }
      ],
      fx: [{ imp: 'vida', v: 'morto' }, { sino: 1 }, { missao: 'i_vida', fim: 'concluida' }, { item: 'i_espinho_verde' }, { ouro: 300 }, { xp: 1500 }, { rep: 'vida', v: -4 }, { log: 'Sylwen Maraluz morreu e o coração da grande árvore parou. A vida do mundo perdeu o fôlego.' }],
      op: [
        { t: 'Descer pela árvore morta', fim: true },
        { t: 'Queimar o que sobrou da Imperatriz, para que ninguém a beba', fx: [{ rep: 'vida', v: -1 }], fim: true }
      ]
    },
    coroa: {
      txt: [
        'Sylwen morre olhando para {ator}. Nos olhos verdes dela não há ódio: há uma coisa parecida com pena, e outra parecida com alívio.',
        'Quando {ator} encosta no coração, a madeira se abre como boca e fecha em volta das pernas. As raízes sobem, frias, pelas coxas, pela cintura. Não dói. É pior do que doer: é como voltar para casa. O coração bate outra vez, forte, e cada batida passa pelo peito de {ator} antes de ir para o mundo.',
        'Lá fora, a copa se enche de folhas novas. Em algum lugar, uma ferida fecha. Em algum lugar, uma criança chora ao nascer. E o coração, com a voz de Sylwen, pergunta baixinho de onde vai vir o ano da próxima colheita.'
      ],
      extra: [{ se: { flag: 'i_vida_thalen_junto' }, txt: 'Thalen olha para o novo Pilar fundido à madeira e se ajoelha, devagar, porque os joelhos doem. — Agora eu sou o único herdeiro de nada — diz.' }],
      op: [
        { t: 'Deixar as raízes subirem', fim: true },
        { t: 'Pedir aos outros que não voltem mais aqui', fim: true }
      ]
    },
    alianca: {
      txt: [
        '— Bebam do cerne — diz Sylwen, e do coração brota um fio dourado, mais claro que o das taças do banquete. — Não é ano de aldeia. É ano meu. Quem bebe disso não adoece, não envelhece enquanto me servir, e não esquece a quem serve.',
        'O gosto é de floresta depois da chuva, de primeira manhã do mundo. Quando a taça termina, o grupo sabe, sem que ninguém diga, que vai voltar a Aelvarin sempre que a Imperatriz chamar. E que vai vir.'
      ],
      extra: [
        { se: { flag: 'i_vida_thalen_junto' }, txt: 'Thalen vira as costas e desce sozinho pela Passagem das Folhas. Não se despede.' },
        { se: { flag: 'i_vida_fogo' }, txt: 'Lá embaixo, os Podadores que sobraram vão ser caçados até o último. Gerta sabia que o grupo podia mudar de lado.' }
      ],
      fx: [{ cura: 'tudo', em: 'todos' }, { imp: 'vida', v: 'aliado' }, { missao: 'i_vida', fim: 'concluida' }, { item: 'arco_seiva' }, { rep: 'vida', v: 3 }, { rep: 'povo', v: -2 }, { trevas: 1, em: 'todos' }, { xp: 1200 }, { log: 'O grupo bebeu do cerne e jurou servir a Sylwen Maraluz. O Dízimo continua.' }],
      op: [
        { t: 'Descer da árvore com o gosto do cerne na boca', fim: true },
        { t: 'Curvar-se diante da Imperatriz antes de ir', fx: [{ rep: 'vida', v: 1 }], fim: true }
      ]
    },
    fuga: {
      txt: '{Voces} se joga{m} pelos vasos da árvore e escorrega{m} até o chão em seiva quente. Sylwen não manda ninguém atrás. — Voltem quando estiverem cansados de envelhecer — diz a voz das paredes. — Todos voltam.',
      op: [
        { t: 'Sair da árvore correndo', fim: true },
        { t: 'Gritar de volta que vai voltar', fim: true }
      ]
    },
    derrota: {
      txt: [
        '{Voces} acorda{m} presos a uma parede da Destilaria, com a cânula de prata fixa na nuca. Um dia por semana, todas as semanas. A mulher de cabelo branco da parede ao lado pergunta quantos anos o grupo tem.',
        'Uma semana depois, um criado de coleira solta as cânulas à noite, sem dizer nada, e mostra a escada. Lá fora, ao sol, as mãos estão mais finas, e há fios brancos que não estavam ali antes. O caminho de volta leva à Clareira do Dízimo.'
      ],
      fx: [{ cond: 'envelhecido', em: 'todos' }, { dano: '2d10', t: 'necro', em: 'todos' }, { ouro: -100 }, { dias: 7 }, { viajar: 'clareira_dizimo' }],
      op: [
        { t: 'Ir para a Clareira e não olhar para trás', fim: true },
        { t: 'Olhar as mãos velhas e jurar que vai voltar', fim: true }
      ]
    }
  }
});

/* ---------- Depois da Seiva ---------- */
C.cena('i_vida_depois_clareira', {
  t: 'Os Anos que Voltaram',
  nos: {
    ini: {
      txt: [
        'Na noite em que o coração parou, a névoa dourada desceu das raízes de Coração-de-Seiva e se espalhou pela floresta como um nevoeiro de mel. Na Clareira do Dízimo, entrou pelas janelas. De manhã, as avós de vinte anos acordaram com cara de vinte anos de novo, e as meninas de cabelo branco acordaram com o cabelo da cor que deviam ter.',
        'Nina Rocha corre pela praça com o cabelo castanho solto e a fita azul na mão. Tobias, que tinha cara de setenta, levanta um saco de feno sozinho e chora de alegria no meio da rua.',
        'Na árvore da praça, as cascas dos que pagaram tudo caíram dos galhos durante a noite. No lugar delas, os moradores penduraram outra coisa: Irmão Seraval, o sacerdote da colheita, que não fugiu a tempo. Ele está vivo, porque ninguém morre direito. A aldeia inteira olha.'
      ],
      fx: [{ flag: 'i_vida_depois_clareira' }],
      op: [
        { t: 'Tirar Seraval da árvore', teste: { per: 'intimidacao', cd: 14 }, ok: 'tirou', falha: 'ficou' },
        { t: 'Deixar a aldeia com a sua vingança', ir: 'ficou' },
        { t: 'Ir falar com Mãe Odília', ir: 'odilia' }
      ]
    },
    tirou: {
      txt: 'A aldeia deixa, resmungando. Seraval cai no chão, de cara na terra, e fica ali, olhando para as próprias mãos de elfo. Pela primeira vez na vida, elas têm manchas. — Envelheço — diz, assombrado, para ninguém. — Eu envelheço.',
      fx: [{ rep: 'povo', v: -1 }, { xp: 150 }],
      op: [
        { t: 'Deixar Seraval ir embora a pé', ir: 'odilia' },
        { t: 'Dizer a ele que agora ele sabe como é', ir: 'odilia' }
      ]
    },
    ficou: {
      txt: 'Seraval balança na árvore das cascas. As crianças de cabelo novo jogam pedrinhas nele. Ninguém as manda parar.',
      op: [
        { t: 'Ir falar com Mãe Odília', ir: 'odilia' },
        { t: 'Jogar uma pedra também', fx: [{ trevas: 1, em: 'escolher' }], ir: 'odilia' }
      ]
    },
    odilia: {
      txt: [
        'Mãe Odília está sentada na porta de casa, com as mãos largas no colo, e não olha para a praça. Os trinta anos que ela pagou voltaram: parece uma mulher de quarenta, forte, de cabelo escuro. Não sorri.',
        '— Fiz um parto ontem — diz. — O menino da filha do moleiro. Não chorou. Mexeu, mas não chorou. Mandei chamar o padre das correntes. — Ela olha as mãos. — Recebi trinta anos de volta, e a primeira coisa que fiz com eles foi isso.',
        '— Ninguém aqui vai dizer obrigado ou maldito para vocês. As duas coisas são verdade.'
      ],
      fx: [{ rep: 'povo', v: 1 }, { xp: 200 }],
      op: [
        { t: 'Sentar ao lado dela em silêncio', fim: true },
        { t: 'Dizer a ela que valeu a pena', fim: true },
        { t: 'Ir embora sem dizer nada', fim: true }
      ]
    }
  }
});

C.cena('i_vida_depois_coracao', {
  t: 'A Árvore Morta',
  nos: {
    ini: {
      txt: [
        'Coração-de-Seiva está morrendo de pé. As folhas da copa caem como neve amarela, e o tronco geme à noite. Os canais dourados secaram e ficaram cor de mel velho. Nas pontes, elfos que nunca viram uma ruga no espelho envelhecem em dias o que não envelheceram em séculos: os mais antigos já têm cabelo branco, costas curvas, dedos tortos.',
        'Nas galerias baixas, humanos de coleira arrombada saqueiam a Botica e as adegas, raspando o fundo dos barris que sobraram. Nas galerias altas, os nobres se trancaram e trocam o último dourado por joias, por terras, por filhos de outros.',
        'Num canto da ponte principal, um elfo velho, velho de verdade, segura um frasco de cristal com uma dose de seiva dentro. Ele estende para quem passa. — Para os meus netos — diz. — Por favor. Eles têm quatro e seis anos e estão envelhecendo. Alguém leve isso até o Berçário.'
      ],
      fx: [{ flag: 'i_vida_depois_coracao' }],
      op: [
        { t: 'Levar o frasco até o Berçário', fx: [{ rep: 'vida', v: 1 }, { xp: 200 }], ir: 'bercario' },
        { t: 'Tomar o frasco para si', fx: [{ cura: 'tudo', em: 'escolher' }, { trevas: 1, em: 'ator' }], ir: 'tomou' },
        { t: 'Ajudar os criados de coleira a sair da cidade antes que a árvore caia', fx: [{ dias: 1 }, { rep: 'povo', v: 2 }, { xp: 250 }], ir: 'saida' }
      ]
    },
    bercario: {
      txt: 'O Berçário das Folhas está cheio de mães elfas caladas, ninando crianças com rostos de adultos pequenos. Uma delas recebe o frasco, divide em duas colheres e dá aos netos do velho. É pouco. Vai dar a eles mais alguns meses de infância. Depois, ninguém sabe.',
      op: [
        { t: 'Ir embora da árvore morta', fim: true },
        { t: 'Ficar e ninar uma das crianças', fim: true }
      ]
    },
    tomou: {
      txt: 'O dourado desce pela garganta de {ator} com gosto de verão. As feridas fecham. O velho elfo olha o frasco vazio, depois olha {ator}, e não diz nada. Volta a se sentar no canto da ponte, devagar, porque agora os joelhos dele doem.',
      op: [
        { t: 'Ir embora rápido', fim: true },
        { t: 'Dar ao velho algumas moedas', fx: [{ ouro: -10 }], fim: true }
      ]
    },
    saida: {
      txt: 'Leva o dia inteiro. São centenas de humanos de coleira descendo pelas raízes com o que conseguem carregar, e alguns elfos jovens que preferem ir com eles a ficar. Na estrada da Clareira, um ex-criado arranca a coleira de casca e a joga no mato. Os outros fazem o mesmo, um por um, até a estrada ficar coberta delas.',
      op: [
        { t: 'Seguir com os ex-criados até a Clareira', fim: true },
        { t: 'Voltar uma última vez para olhar a árvore', fim: true }
      ]
    }
  }
});

C.cena('i_vida_depois_coroa', {
  t: 'A Primeira Colheita do Novo Pilar',
  nos: {
    ini: {
      txt: [
        'É dia de colheita na Clareira do Dízimo, e os sacerdotes da Seiva chegam como sempre, de manto verde, com os estojos de cânulas. Mas a fila não se forma. A aldeia espera para saber o que o novo coração da árvore vai querer.',
        'O novo Pilar sente a fome do cerne de longe, como um estômago vazio do tamanho de uma floresta. A Vida do mundo continua de pé, e cobra.'
      ],
      fx: [{ flag: 'i_vida_depois_coroa' }],
      op: [
        { t: 'Mandar os sacerdotes embora: o novo Pilar paga com os próprios anos', fx: [{ cond: 'envelhecido', em: 'escolher' }, { dano: '3d10', t: 'necro', em: 'ator' }, { rep: 'povo', v: 3 }, { rep: 'vida', v: -2 }], ir: 'paga' },
        { t: 'Cobrar só o ano que o coração precisa, e mais nada', fx: [{ rep: 'povo', v: 1 }, { rep: 'vida', v: -1 }], ir: 'um_ano' },
        { t: 'Deixar a colheita seguir como sempre', fx: [{ trevas: 1, em: 'escolher' }, { rep: 'vida', v: 2 }], ir: 'como_sempre' }
      ]
    },
    paga: {
      txt: 'Os sacerdotes vão embora sem colher nada. Naquela noite, longe dali, {ator} acorda com o coração da árvore batendo dentro do peito, mais forte, mais faminto, e com um fio branco novo no cabelo. Vai ser assim a cada colheita. A Clareira comemora sem saber o preço. É melhor assim.',
      op: [
        { t: 'Aguentar o coração calado', fim: true },
        { t: 'Contar a verdade a Mãe Odília', fim: true }
      ]
    },
    um_ano: {
      txt: 'A fila se forma, menor. Um ano de cada família, não dez. Nina Rocha paga o dela de olhos fechados e depois pergunta a Seraval se é verdade que agora é só um. Ele não sabe responder. Na mesa dos elfos, nesta noite, não haverá vinho de anos.',
      op: [
        { t: 'Ficar até o fim da fila', fim: true },
        { t: 'Ir embora antes que alguém agradeça', fim: true }
      ]
    },
    como_sempre: {
      txt: 'A cânula de prata encosta na primeira nuca, e o fio dourado sobe. A aldeia olha para {ator} uma vez e depois não olha mais. Na árvore da praça, alguém pendura uma casca nova.',
      op: [
        { t: 'Ir embora', fim: true },
        { t: 'Ficar e assistir até o fim, para não esquecer', fim: true }
      ]
    }
  }
});

C.cena('i_vida_depois_reforma', {
  t: 'O Banquete sem Vinho',
  nos: {
    ini: {
      txt: [
        'O Banquete do Solstício acontece como manda o costume, na galeria aberta para as nuvens. Só que as jarras de cristal estão vazias. Os rótulos ainda estão lá, "Ferreiro da Clareira", "Primeiro inverno de menina", e os criados, agora sem coleira, servem água de chuva.',
        'Cada elfo da mesa tem, desde a última lua, uma pequena cicatriz na nuca: o ano que deu ao coração. Alguns já têm um fio de cabelo grisalho, e o tocam o tempo todo, como quem toca uma ferida. Sylwen não veio. Dizem que ela tem o rosto de uma velha e não quer ser vista.',
        'No meio do banquete, um nobre do Conselho das Folhas se levanta com a taça vazia na mão. — Mil anos de Aelvarin — diz — e agora pagamos como camponeses. Por causa deles. — E aponta para o grupo.'
      ],
      fx: [{ flag: 'i_vida_depois_reforma' }],
      op: [
        { t: 'Responder diante de todos', teste: { per: 'persuasao', cd: 15 }, ok: 'respondeu', falha: 'briga' },
        { t: 'Encarar o nobre até ele se sentar', teste: { per: 'intimidacao', cd: 14 }, ok: 'sentou', falha: 'briga' },
        { t: 'Ir embora do banquete', ir: 'saiu' }
      ]
    },
    respondeu: {
      txt: '{ator} fala dos barris da Destilaria, dos doadores das paredes, da árvore da praça. Fala que um ano, para um elfo, passa como um verão. A galeria fica em silêncio. Ninguém aplaude. Mas uma elfa jovem, no fim da mesa, enche a própria taça de água de chuva e bebe olhando para o nobre.',
      fx: [{ rep: 'vida', v: 1 }, { rep: 'povo', v: 1 }, { xp: 300 }],
      op: [
        { t: 'Erguer a taça de água de chuva também', fim: true },
        { t: 'Sair do banquete enquanto ainda está calmo', fim: true }
      ]
    },
    sentou: {
      txt: 'O nobre se senta. A conversa volta, mais baixa. Mais tarde, na saída, uma criada sem coleira passa por {voces} e sussurra que o Conselho das Folhas se reúne toda noite, desde a reforma, numa sala que não fica no mapa da árvore.',
      fx: [{ xp: 200 }],
      op: [
        { t: 'Guardar o aviso da criada', fim: true },
        { t: 'Procurar a sala que não fica no mapa', fx: [{ flag: 'i_vida_conselho_secreto' }], fim: true }
      ]
    },
    briga: {
      txt: 'O nobre joga a taça vazia, e ela se quebra no chão entre os pés de {ator}. Dois guardas da casa dele avançam, e só param porque a voz cansada de Sylwen sai das paredes, uma palavra só: chega. A reforma vale enquanto a Imperatriz aguentar. Todo mundo naquela galeria sabe disso.',
      fx: [{ rep: 'vida', v: -1 }],
      op: [
        { t: 'Sair do banquete', fim: true },
        { t: 'Pegar um caco da taça como lembrança', fim: true }
      ]
    },
    saiu: {
      txt: 'Na descida, as pontes de Coração-de-Seiva estão cheias de elfos tocando a nuca. A árvore continua verde. Um pouco menos verde do que antes, dizem os jardineiros. Ninguém sabe se é verdade ou saudade.',
      op: [
        { t: 'Ir embora de Coração-de-Seiva', fim: true },
        { t: 'Ficar mais uma noite na árvore', fim: true }
      ]
    }
  }
});

C.cena('i_vida_depois_aliado', {
  t: 'A Colheita Escoltada',
  nos: {
    ini: {
      txt: [
        'Os sacerdotes da Seiva voltaram à Clareira do Dízimo com o dobro de guardiões, e todos sabem que é por causa dos Podadores. A colheita desta vez é de quinze anos por família. Ninguém discute. O grupo, que bebeu do cerne, é recebido pelos sacerdotes como convidado de honra.',
        'Na árvore da praça, entre as cascas, há rostos novos presos na madeira: os Podadores que restavam. Um deles ainda mexe os lábios.',
        'Na fila, Nina Rocha espera a vez com a fita azul no cabelo branco. Seraval sorri para o grupo, gentil como sempre. — A Imperatriz manda dizer que os anos de hoje vão para a mesa em homenagem a vocês.'
      ],
      fx: [{ flag: 'i_vida_depois_aliado' }],
      op: [
        { t: 'Aceitar a homenagem', fx: [{ rep: 'vida', v: 1 }, { trevas: 1, em: 'escolher' }], ir: 'aceitou' },
        { t: 'Pedir que a menina seja poupada, em nome da aliança', teste: { per: 'persuasao', cd: 15 }, ok: 'poupada', falha: 'nao_poupada' },
        { t: 'Ir embora antes da colheita', ir: 'saiu' }
      ]
    },
    aceitou: {
      txt: 'Seraval enche a primeira taça da colheita e a oferece a {ator}. Do outro lado da praça, Mãe Odília assiste com as mãos no avental. Ela não diz nada. Faz o sinal que as parteiras da Clareira fazem para afastar o azar.',
      op: [
        { t: 'Beber', fx: [{ trevas: 1, em: 'escolher' }, { cura: 'tudo', em: 'ator' }], fim: true },
        { t: 'Segurar a taça sem beber até o fim da colheita', fim: true }
      ]
    },
    poupada: {
      txt: 'Seraval pensa e cede, com um sorriso. — Por vocês, sim. A família paga o resto. — Tobias Rocha vai para a cânula no lugar da filha. São os últimos anos dele. Antes do anoitecer, há uma casca nova na árvore da praça, e Nina amarra nela a fita azul.',
      fx: [{ xp: 150 }],
      op: [
        { t: 'Ir embora antes do anoitecer', fim: true },
        { t: 'Ficar para ver a fita na árvore', fim: true }
      ]
    },
    nao_poupada: {
      txt: '— A aliança é com a Imperatriz — diz Seraval, sem perder a doçura. — Não comigo, e não com a menina. — A cânula entra na nuca de Nina. O fio que sobe é quase branco.',
      op: [
        { t: 'Ir embora', fim: true },
        { t: 'Ficar ao lado de Nina até acabar', fim: true }
      ]
    },
    saiu: {
      txt: 'A estrada da Clareira é curta. Mesmo assim, por um bom pedaço dela, dá para ouvir o barulho da fila andando.',
      op: [
        { t: 'Seguir viagem', fim: true },
        { t: 'Parar no alto da estrada e olhar a Clareira', fim: true }
      ]
    }
  }
});
