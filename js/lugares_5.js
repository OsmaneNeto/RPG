/* Crônicas de Vaelmor — lugares do mundo aberto, parte 5: Aelvarin, Ermo Branco e o Limiar.
   Chegadas, rumores e missões dos lugares m2_ de js/mundo_2.js. Prefixo l_.
   Missões: l_m_alambique (A Safra de Folhavelha) e l_m_degredo (A Contagem da Primavera). */
'use strict';
C.arquivo('lugares');

/* ======================================================================
   Criaturas e objetos desta parte
   ====================================================================== */
C.monstro('l_cacador_dizimo', { n: 'Caçador do Dízimo', tipo: 'humanoide', nd: '3', ca: 15, pv: 52, m: [1, 4, 2, 1, 2, 1], multi: ['Lâmina de Espinho', 'Lâmina de Espinho'],
  ac: [{ n: 'Lâmina de Espinho', a: 6, d: '1d8+4', t: 'cort' }, { n: 'Arco Longo', a: 6, d: '1d8+4', t: 'perf', dist: 1 }, { n: 'Rede de Espinhos', a: 6, d: '1d4', t: 'perf', dist: 1, c: ['contido', 2, 'for', 13] }],
  ouro: '2d10', desc: 'Elfo de passo leve e paciência de séculos. Traz os fugitivos do Dízimo vivos, porque morto não paga.' });
C.monstro('l_degredado', { n: 'Degredado Congelado', tipo: 'morto-vivo', nd: '1', ca: 11, pv: 30, m: [2, -1, 3, -3, -1, -3], imu: ['frio', 'ven'], vul: ['fogo'], cimu: ['envenenado'],
  ac: [{ n: 'Mãos de Gelo', a: 4, d: '1d8+2', t: 'frio' }], ouro: '1d6', desc: 'Um homem que morreu de frio numa cela de gelo e continua de pé, esperando a contagem.' });
C.item('l_jarro_folhavelha', { n: 'Jarro de Folhavelha', k: 'chave', $: 0, desc: 'Jarro de barro lacrado com cera verde e uma etiqueta de casca: Folhavelha, colheita de outono. Pesa como um jarro de mel. Dentro, alguma coisa morna se mexe quando ninguém olha.' });

/* ======================================================================
   AELVARIN
   ====================================================================== */

/* ---------- Ponte de Raízes ---------- */
C.cena('l_ponte_raizes', {
  t: 'A Ponte que Bebe',
  nos: {
    ini: {
      txt: [
        'A ponte nasce de um tronco grosso como uma torre e se lança sobre o desfiladeiro em raízes trançadas, vivas, que rangem baixinho com o vento. Lá embaixo não há fundo: só uma névoa verde que sobe e desce como um peito respirando.',
        'O tronco do começo é liso e escuro, gasto de mãos. Ao lado, numa cadeira que cresceu do chão, um elfo de manto verde lê um livro de folhas secas. Ithuren Brancaluz, guardião da passagem, não levanta os olhos. — Seiva clara. A mão no tronco, por favor. Um de cada vez.',
        'Na beira da trilha, uma mulher de cabelo branco e rosto de sessenta anos espera há horas. Malva Toco tem vinte e seis, diz. O filho dela serve do outro lado, em Coração-de-Seiva, e mandou recado de que está doente.',
        '— A ponte bebe um ano de quem passa. Eu não sei se ainda tenho um ano. — Ela conta nos dedos, devagar, o que acha que lhe resta. São poucos dedos.'
      ],
      extra: [{ se: { imp: 'vida', v: 'morto' }, txt: 'Ithuren está magro de um jeito que elfo nenhum deveria estar. Desde que a Imperatriz caiu, ele diz, a ponte bebe mais. Ela também ficou com sede.' }],
      fx: [{ flag: 'l_c_ponte_raizes' }, { descobre: 'm2_cova_elfo' }],
      op: [
        { t: 'Pôr a mão no tronco no lugar de Malva', fx: [{ cond: 'envelhecido', em: 'escolher' }], ir: 'pagar' },
        { t: 'Procurar nas raízes um jeito de passar pagando menos', teste: { per: 'natureza', cd: 14 }, ok: 'raiz_ok', falha: 'raiz_falha' },
        { t: '[Druida] Pedir à ponte, na fala das raízes, que deixe a mulher passar', se: { classe: 'druida' }, ir: 'druida' },
        { t: 'Avisar o elfo de que a ponte vai queimar se beber dela', ir: 'fogo' },
        { t: 'Descer a trilha com Malva e deixar a ponte para outro dia', ir: 'recuar' }
      ]
    },
    pagar: {
      txt: [
        'A madeira é morna como pele. {ator} sente a ponte beber: não dói, é como se uma tarde de sol fosse embora pelo braço, depois outra, depois um inverno inteiro. Quando solta, tem fios brancos no cabelo e os joelhos de quem subiu uma serra carregando pedra.',
        'Malva atravessa sem tocar o tronco. Ithuren molha a pena e escreve uma linha no livro. — Há trezentos anos ninguém paga por ninguém nesta ponte — diz, sem tom nenhum. — Agora eu tenho de lembrar de vocês.',
        'Do outro lado, Malva faz o gesto das aldeias: toca o próprio cabelo e depois o peito. Eu ainda tenho. Antes de sumir entre as árvores, grita uma coisa só: — A cova do velho, atrás do segundo pinheiro! Deixem um fio de cabelo por mim!'
      ],
      fx: [{ rep: 'povo', v: 1 }, { xp: 150 }, { flag: 'l_ponte_raizes_pagou' }],
      op: [
        { t: 'Atravessar atrás dela, cada um com a mão no tronco', fx: [{ cond: 'envelhecido', em: 'todos' }], fim: true },
        { t: 'Perguntar a Ithuren por que ele anota quem paga por quem', ir: 'livro' },
        { t: 'Voltar pela trilha com os joelhos doendo', fim: true }
      ]
    },
    livro: {
      txt: [
        '— A ponte não se importa de quem bebe. Eu me importo de saber — diz Ithuren, e pela primeira vez olha para {voces}. Os olhos dele são verdes e cansados, de um cansaço que não é de corpo. — Os elfos acham que eu leio. Eu conto. Os humanos que pagaram por outro humano cabem numa página só.',
        'Ele fecha o livro e volta a olhar para o abismo, como se a conversa tivesse terminado há um século.'
      ],
      op: [
        { t: 'Agradecer e atravessar', fim: true },
        { t: 'Dizer a ele que contar não paga a passagem de ninguém', fim: true },
        { t: 'Pedir que escreva também o nome de Malva', fx: [{ rep: 'povo', v: 1 }], fim: true }
      ]
    },
    raiz_ok: {
      txt: [
        '{ator} encontra, no meio das raízes vivas, uma grossa e cinzenta que morreu sem cair. A ponte não bebe por ela. Quem pisa só nela passa sem pagar, devagar, de lado, com o abismo a um palmo do pé.',
        'Malva atravessa agarrada no braço de {ator}, de olhos fechados, contando em voz baixa os anos que não perdeu. Ithuren observa sem dizer nada. Quando o sol baixa, a raiz cinzenta já não está mais lá: alguém a podou.'
      ],
      fx: [{ xp: 200 }, { rep: 'povo', v: 1 }],
      op: [
        { t: 'Atravessar pela raiz morta antes que ela suma', fim: true },
        { t: 'Perguntar a Ithuren se ele vai contar a alguém', ir: 'livro' },
        { t: 'Voltar pela trilha, satisfeito{s} com a pequena vitória', fim: true }
      ]
    },
    raiz_falha: {
      txt: [
        'As raízes são todas vivas, todas mornas, e uma delas se fecha no tornozelo de {ator} enquanto procura. A ponte bebe sem pedir licença. Quando solta, a perna dói como a de um velho, e Malva recua um passo, assustada.'
      ],
      fx: [{ cond: 'envelhecido', em: 'ator' }],
      op: [
        { t: 'Já que a ponte começou, pôr a mão no tronco por Malva', fx: [{ cond: 'envelhecido', em: 'escolher' }], ir: 'pagar' },
        { t: 'Avisar o elfo de que essa ponte merece fogo', ir: 'fogo' },
        { t: 'Descer a trilha com Malva', ir: 'recuar' }
      ]
    },
    druida: {
      txt: [
        'A ponte responde devagar, como as árvores respondem: com uma vontade antiga e sem raiva. Ela tem sede, sempre teve. Mas aceita beber outra coisa, uma gota de sangue de quem fala com raízes, posta no tronco como quem paga uma conta pequena.',
        'Malva passa. Ithuren ergue as sobrancelhas, coisa que elfo quase nunca faz, e anota alguma coisa no livro com muito cuidado.'
      ],
      fx: [{ dano: '1d6', t: 'necro', em: 'escolher' }, { xp: 200 }, { rep: 'povo', v: 1 }],
      op: [
        { t: 'Atravessar em silêncio, para não ofender a ponte', fim: true },
        { t: 'Agradecer à ponte em voz alta, como se agradece a um vizinho', fim: true }
      ]
    },
    fogo: {
      txt: [
        'A palavra cai no desfiladeiro como uma pedra. Ithuren fecha o livro. Nas copas, alguma coisa grande se mexe devagar.',
        '— Em Aelvarin — ele diz, sem levantar a voz — falar disso já é meio crime. Fazer é o crime inteiro. E quem paga não são vocês.',
        'Malva agarra a manga de quem falou. — Pela fita, não. Quem paga é a minha aldeia, em anos dobrados.'
      ],
      op: [
        { t: 'Acender a tocha assim mesmo', fx: [{ trevas: 1, em: 'lider' }], luta: { inim: [['guardiao_seiva', 1], ['driade', 2]], ok: 'queimou' } },
        { t: 'Guardar a tocha e pôr a mão no tronco por ela', fx: [{ cond: 'envelhecido', em: 'escolher' }], ir: 'pagar' },
        { t: 'Recuar e descer a trilha com Malva', ir: 'recuar' }
      ]
    },
    queimou: {
      txt: [
        'O guardião arde como um feixe de lenha seca, e o cheiro é de mel queimado. A ponta da ponte pega fogo e grita, um som fino e comprido, de bicho pequeno. Malva atravessa correndo pelo meio da fumaça, sem pagar, sem olhar para trás.',
        'Ithuren apaga com a mão uma brasa que caiu no livro. — Vou ter de escrever o nome de vocês em outro livro — diz. — Sinto muito. É o meu trabalho. — E a Clareira do Dízimo vai pagar a ponte em anos, na próxima colheita. Todo mundo ali sabe disso.'
      ],
      fx: [{ rep: 'vida', v: -2 }, { flag: 'l_ponte_raizes_queimada' }, { xp: 250 }],
      op: [
        { t: 'Atravessar enquanto a ponte ainda treme', fim: true },
        { t: 'Arrancar o livro das mãos de Ithuren e jogar no abismo', fx: [{ trevas: 1, em: 'escolher' }, { flag: 'l_ponte_raizes_livro' }], fim: true },
        { t: 'Sumir pela trilha antes que cheguem outros', fim: true }
      ]
    },
    recuar: {
      txt: [
        'Malva desce a trilha ao lado de {voces} sem dizer nada por muito tempo. Depois conta nos dedos, outra vez, e decide que vai esperar o filho voltar. Se ele voltar.',
        '— Ninguém pode ter raiva de uma árvore — diz, como dizem as avós. Não parece acreditar. Na despedida, aponta um atalho entre os pinheiros: — Ali tem uma cova que a gente visita escondido. Se passarem, deixem um fio de cabelo por mim.'
      ],
      op: [
        { t: 'Deixar cinco moedas na mão dela, para a espera', fx: [{ ouro: -5 }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Amarrar uma fita no pulso dela, como fazem as aldeias', fim: true },
        { t: 'Seguir viagem calado{s}', fim: true }
      ]
    }
  }
});
C.chegada('m2_ponte_raizes', { cena: 'l_ponte_raizes', uma: 1 });
C.rumor({ reg: 'aelvarin', txt: 'Ao norte do Bosque dos Enforcados há uma ponte de raízes vivas sobre um abismo. Os elfos passam de graça. Gente como a gente sai do outro lado com um ano a menos e um fio branco a mais.', descobre: 'm2_ponte_raizes' });

/* ---------- Cova do Velho Elfo ---------- */
C.cena('l_cova_elfo', {
  t: 'A Cova sem Nome',
  nos: {
    ini: {
      txt: [
        'A clareira é pequena e silenciosa, cercada de pinheiros escuros. No meio, uma cova de terra comum, coberta de musgo, com uma pedra lisa em cima. Sobre a pedra, centenas de fios de cabelo branco presos com cera, com resina, com nós, alguns tão finos que só se veem quando o vento passa.',
        'Os clareiros dizem que ali está o único elfo que se recusou a beber, envelheceu, encolheu e morreu de velho, há duzentos anos. As avós dizem outra coisa: que ele foi o único que morreu, não o único que parou de beber.',
        'Ajoelhada diante da pedra há uma elfa jovem, de manto de pratafolha, com as mãos na terra. Ela se vira quando ouve {voces}, e tenta esconder as mãos. Não consegue rápido o bastante: nas costas da mão esquerda há uma ruga. Uma só, fina como um corte de papel.',
        'E pela trilha, do outro lado, vêm vozes e o barulho de uma tesoura de poda: o jardineiro da Seiva, que toda lua vem arrancar os fios da pedra.'
      ],
      fx: [{ flag: 'l_c_cova_elfo' }],
      op: [
        { t: 'Esconder a elfa no mato antes que o jardineiro chegue', teste: { per: 'furtividade', cd: 13, quem: 'melhor' }, ok: 'escondida', falha: 'vista' },
        { t: 'Ficar entre a pedra e o jardineiro', ir: 'jardineiro' },
        { t: 'Chamar o jardineiro e mostrar a mão da elfa', ir: 'entregar' },
        { t: 'Deixar um fio de cabelo na pedra e ir embora', fx: [{ rep: 'povo', v: 1 }], fim: true }
      ]
    },
    escondida: {
      txt: [
        'Ela se deita nas samambaias sem fazer barulho, do jeito que só elfo sabe. O jardineiro chega com dois ajudantes, corta os fios um por um com a tesoura, guarda tudo num saco e cheira o ar como quem procura alguma coisa. Não acha. Vai embora cantando.',
        'Quando a trilha fica quieta, a elfa se levanta. Chama-se Lunwe Sempreflor e tem cento e doze anos. — Parei de beber na primavera — diz, olhando a ruga. — Queria saber se dói. Não dói. É só estranho. Cada manhã acordo um pouco mais minha.'
      ],
      fx: [{ xp: 200 }, { flag: 'l_cova_lunwe' }],
      op: [
        { t: 'Perguntar o que ela vai fazer quando os outros perceberem', ir: 'lunwe' },
        { t: 'Ajudá-la a recolocar alguns fios na pedra antes de ir', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Dizer que ela é louca e seguir caminho', fim: true }
      ]
    },
    vista: {
      txt: [
        'Um galho estala. O jardineiro para, inclina a cabeça e sorri do jeito educado dos elfos que vão denunciar alguém. — Lunwe Sempreflor. Que surpresa boa. Deixe-me ver suas mãos, querida.',
        'Os dois ajudantes não são jardineiros. São guardiões de seiva, altos e verdes, e vêm devagar.'
      ],
      op: [
        { t: 'Lutar para dar tempo a ela de fugir', luta: { inim: [['sacerdote_seiva', 1], ['guardiao_seiva', 1]], ok: 'lutou', fuga: 'perdeu' } },
        { t: 'Mentir que a ruga é um corte de espinho', teste: { per: 'enganacao', cd: 15 }, ok: 'escondida', falha: 'perdeu' },
        { t: 'Recuar e deixar que a levem', ir: 'perdeu' }
      ]
    },
    jardineiro: {
      txt: [
        'O jardineiro da Seiva é um elfo baixo e gentil, de avental de couro e tesoura de prata. Para diante de {voces} com um sorriso de paciência. — Humanos na cova do velho. Que costume bonito, e que proibido. Licença. São só uns cabelos.',
        'Atrás de {voces}, Lunwe aperta a mão contra o peito e não respira.'
      ],
      op: [
        { t: 'Mandar o jardineiro voltar outro dia, com a mão na arma', teste: { per: 'intimidacao', cd: 14 }, ok: 'recuou', falha: 'vista' },
        { t: 'Oferecer uma moeda para que ele deixe os fios em paz uma lua', fx: [{ ouro: -10 }], ir: 'recuou' },
        { t: 'Sair da frente', ir: 'vista' }
      ]
    },
    recuou: {
      txt: [
        'O jardineiro guarda a tesoura no avental com o cuidado de quem guarda uma joia. — Uma lua, então. Uma lua não é nada. — Vai embora pela trilha sem olhar para trás, e a clareira fica com os fios na pedra e uma elfa tremendo atrás de {voces}.',
        'Ela se chama Lunwe Sempreflor. Mostra a ruga sem medo agora. — Parei de beber na primavera. Queria saber se dói. Não dói. Cada manhã acordo um pouco mais minha.'
      ],
      fx: [{ xp: 200 }, { flag: 'l_cova_lunwe' }],
      op: [
        { t: 'Perguntar o que ela vai fazer quando os outros perceberem', ir: 'lunwe' },
        { t: 'Deixar um fio de cabelo na pedra e partir', fx: [{ rep: 'povo', v: 1 }], fim: true }
      ]
    },
    lunwe: {
      txt: [
        '— Vou envelhecer devagar, como ele — diz Lunwe, e toca a pedra. — Os outros vão me olhar como olham um enforcado. Depois vão me esquecer. Elfo é bom em esquecer o que dá trabalho.',
        'Ela tira do cabelo um fio, ainda escuro, e prende na pedra com uma gota de resina. É o primeiro fio de elfo ali. — Contem aos humanos. Que um de nós também deixou.'
      ],
      fx: [{ rep: 'povo', v: 1 }, { rep: 'vida', v: -1 }],
      op: [
        { t: 'Prometer contar', fim: true },
        { t: 'Aconselhá-la a fugir de Aelvarin antes que a ruga cresça', fim: true },
        { t: 'Dizer que um fio de cabelo não paga o Dízimo de ninguém', fim: true }
      ]
    },
    entregar: {
      txt: [
        'O jardineiro olha a mão de Lunwe como quem olha uma fruta podre no cesto. — Obrigado. É raro um humano entender as coisas tão depressa. — Os ajudantes a levam pelos braços, sem violência nenhuma, e ela não grita, porque elfo não grita.',
        'Antes de ir, o jardineiro corta os fios da pedra e deixa na mão de {lider} uma moeda de folha dourada, pelo incômodo.'
      ],
      fx: [{ trevas: 1, em: 'lider' }, { rep: 'vida', v: 1 }, { rep: 'povo', v: -1 }, { ouro: 30 }],
      op: [
        { t: 'Guardar a moeda', fim: true },
        { t: 'Jogar a moeda na cova', fx: [{ ouro: -30 }], fim: true }
      ]
    },
    lutou: {
      txt: [
        'O guardião cai em pedaços de casca e seiva, e o sacerdote foge entre os pinheiros com a túnica rasgada, gritando de um jeito que elfo não grita. Lunwe já sumiu na floresta. Na pedra, alguém deixou um fio de cabelo escuro preso com resina, ainda morno.',
        'Agora o nome de {voces} vai ser dito em Coração-de-Seiva, devagar, com nojo.'
      ],
      fx: [{ rep: 'vida', v: -2 }, { rep: 'povo', v: 1 }, { xp: 250 }, { flag: 'l_cova_lunwe' }],
      op: [
        { t: 'Recolher os fios espalhados e devolvê-los à pedra', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Sair da clareira antes que voltem com mais gente', fim: true }
      ]
    },
    perdeu: {
      txt: [
        'Os guardiões levam Lunwe pelos braços. Ela olha para trás uma vez, sem raiva, e o jardineiro corta os fios da pedra um por um, cantando baixinho. Quando a clareira fica vazia, a pedra está lisa de novo.'
      ],
      op: [
        { t: 'Deixar um fio de cabelo na pedra assim mesmo', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Ir embora sem olhar para a cova', fim: true }
      ]
    }
  }
});
C.chegada('m2_cova_elfo', { cena: 'l_cova_elfo', uma: 1 });
C.rumor({ reg: ['aelvarin', 'ermo_branco'], txt: 'Perto da Ponte de Raízes, numa clareira escondida, há a cova de um elfo que morreu de velho. A gente vai lá escondida deixar um fio de cabelo branco. A Seiva manda arrancar todos, toda lua, e toda lua tem mais.', se: { ou: [{ flag: 'l_c_ponte_raizes' }, { flag: 'l_c_ponte_gelo' }] }, descobre: 'm2_cova_elfo' });

/* ---------- O Alambique (e a missão A Safra de Folhavelha) ---------- */
C.missao('l_m_alambique', {
  n: 'A Safra de Folhavelha', tipo: 'secundaria', reg: 'aelvarin', nv: 6, grupo: 'qualquer',
  desc: 'Um criado do Alambique quer roubar o jarro com os anos colhidos de Folhavelha, onde a irmã dele está morrendo velha aos doze anos.',
  etapas: ['Achar o jarro de Folhavelha nas caldeiras do Alambique.', 'Levar o jarro até a casa dos Freixo, em Folhavelha.', 'Decidir, em Folhavelha, o que fazer com os anos de Linde.']
});

C.cena('l_alambique', {
  t: 'O Cheiro do Pão',
  nos: {
    ini: {
      txt: [
        'O Alambique aparece entre as árvores como um castelo de cobre verde, com chaminés de madeira viva e tubos que entram no chão e saem nos galhos. O cheiro chega antes: pão quente, leite morno, cabelo queimado. Por baixo de tudo, um cheiro doce que gruda no fundo da boca.',
        'No pátio, carroças descarregam jarros de barro lacrados com cera verde, cada um com uma etiqueta de casca: o nome de uma aldeia, a estação, o peso. Criados humanos de coleira de casca carregam os jarros em fila, de cabeça baixa. Nenhum deles tem cabelo escuro.',
        'Um elfo alto, de avental de couro sobre a túnica dourada, vem receber {voces} com a mão aberta e um sorriso cansado. — Mestre-Destilador Naeron Douramel. Visitantes, que coisa rara. Querem ver as caldeiras? Poucos humanos pedem. Os que pedem costumam ficar quietos depois.',
        'Atrás dele, um criado de vinte e poucos anos e rosto de cinquenta deixa cair um jarro de propósito, perto dos pés de {lider}, e sussurra enquanto recolhe os cacos: — Preciso falar com vocês. Atrás dos galpões. Pela fita.'
      ],
      fx: [{ flag: 'l_c_alambique' }, { descobre: 'm2_pouso_cacadores' }, { descobre: 'm2_ambar' }],
      op: [
        { t: 'Ir atrás dos galpões ouvir o criado', cena: 'l_alambique_tavo' },
        { t: 'Aceitar a visita às caldeiras', ir: 'visita' },
        { t: 'Contar ao mestre-destilador que o criado quebrou o jarro de propósito', ir: 'denuncia' },
        { t: 'Recusar a visita e partir', fim: true }
      ]
    },
    visita: {
      txt: [
        'As caldeiras são enormes, de cobre batido, e cada uma tem um nome escrito em letras élficas: Primavera Clara, Outono de Criança, Ano Gordo. Os jarros são abertos sobre funis de prata, e o que escorre não é líquido, é uma luz morna e grossa que se mexe sozinha, como mel vivo.',
        '— A de criança anda doce demais — comenta Naeron, provando com a ponta do dedo. — Os velhos de vinte anos dão uma safra mais firme. — Ele suspira. — Trabalho aqui há seiscentos anos. É o único lugar de Aelvarin onde a gente sente o tempo passar. Não recomendo.'
      ],
      fx: [{ xp: 100 }],
      op: [
        { t: 'Perguntar de onde vem cada jarro', ir: 'livro' },
        { t: 'Provar a seiva quando ele oferecer', fx: [{ cura: '2d8', em: 'ator' }, { trevas: 1, em: 'ator' }, { rep: 'vida', v: 1 }], ir: 'provou' },
        { t: 'Sair para o pátio antes de vomitar', fim: true }
      ]
    },
    livro: {
      txt: [
        'Naeron mostra o livro de entrada sem desconfiar de nada: aldeia, estação, peso, nomes. Clareira do Dízimo, dez anos. Folhavelha, vinte anos, porque Folhavelha paga dobrado e pede para pagar. Na linha de Folhavelha, ao lado de um nome, a anotação: Linde Freixo, doze anos, sete colhidos, a pedido da família.',
        '— Uma aldeia devota — diz Naeron. — As outras deviam aprender.'
      ],
      op: [
        { t: 'Guardar o nome e sair', fim: true },
        { t: 'Procurar o criado atrás dos galpões', cena: 'l_alambique_tavo' }
      ]
    },
    provou: {
      txt: [
        'Tem gosto de pão quente, de leite, de um dia de sol no campo. No fundo, de suor. Por um instante, {ator} lembra de uma infância que não é a sua: uma mãe chamando da porta, um cão, um rio. Depois passa, e fica uma força nova nos braços e uma vergonha que não sai.',
        'Naeron sorri, contente como um anfitrião. — Viram? Não há crime nenhum num gosto desses.'
      ],
      op: [
        { t: 'Agradecer e sair sem dizer mais nada', fim: true },
        { t: 'Cuspir no chão de cobre', fx: [{ rep: 'vida', v: -1 }], fim: true }
      ]
    },
    denuncia: {
      txt: [
        'Naeron olha o criado com uma tristeza educada. — Tavo. De novo. — Dois guardiões de seiva levam o rapaz pelos braços até o fundo do pátio, onde há um poste de madeira viva. Ninguém bate nele. Só amarram e deixam, para que a árvore beba um pouco, como castigo.',
        'Naeron agradece com uma pequena reverência e uma bolsa de moedas de folha. — É raro um visitante ajudar. Voltem quando quiserem.'
      ],
      fx: [{ trevas: 1, em: 'lider' }, { rep: 'vida', v: 1 }, { rep: 'povo', v: -1 }, { ouro: 40 }, { flag: 'l_alambique_denunciou' }],
      op: [
        { t: 'Guardar a bolsa e partir', fim: true },
        { t: 'Olhar Tavo no poste antes de ir', fim: true }
      ]
    }
  }
});
C.chegada('m2_alambique', { cena: 'l_alambique', uma: 1 });

C.cena('l_alambique_tavo', {
  t: 'Atrás dos Galpões',
  nos: {
    ini: {
      txt: [
        'Atrás dos galpões, entre pilhas de jarros vazios, o criado espera tremendo. Chama-se Tavo Freixo, é de Folhavelha e tem vinte e três anos. Puxa a coleira de casca para mostrar a nuca: uma fila de cicatrizes redondas, uma para cada colheita.',
        '— Minha irmã Linde tem doze anos e cabelo branco. Minha mãe deu sete anos dela ao Dízimo, de graça, para que a casa tivesse a graça da Seiva. Linde não levanta mais da cama. — A voz dele quebra e ele cala por um instante, porque chorar gasta.',
        '— O jarro de Folhavelha chegou ontem. Está nas caldeiras de baixo, esperando a vez. As avós dizem que quem bebe os próprios anos antes da destilação ganha eles de volta. Eu não sei se é verdade. Sei que, se o jarro chegar ao funil, não tem mais volta.'
      ],
      op: [
        { t: 'Prometer achar o jarro', fx: [{ missao: 'l_m_alambique', etapa: 0 }], ir: 'aceito' },
        { t: 'Perguntar o que acontece com Folhavelha se o jarro sumir', ir: 'preco' },
        { t: 'Dizer que não é assunto de {voces}', fim: true }
      ]
    },
    preco: {
      txt: [
        '— A cota fica sem pagar — diz Tavo, sem desviar os olhos. — E a lei da Seiva é a cota dobrada na colheita seguinte. A aldeia inteira paga por Linde. Minha mãe vai me odiar. A aldeia vai querer me pendurar pelos pulsos.',
        'Ele engole em seco. — Mas Linde tem doze anos. Eu tenho vinte e três e cara de cinquenta. Alguém nesta família tem de sobrar.'
      ],
      op: [
        { t: 'Prometer achar o jarro mesmo assim', fx: [{ missao: 'l_m_alambique', etapa: 0 }], ir: 'aceito' },
        { t: 'Dizer que não vão fazer uma aldeia inteira pagar por uma menina', fim: true },
        { t: 'Pedir um tempo para pensar', fim: true }
      ]
    },
    aceito: {
      txt: [
        '— As caldeiras de baixo ficam abertas à noite, para a seiva respirar — explica Tavo, depressa. — Há guardiões, e o mestre Naeron não dorme, só fecha os olhos. O jarro tem cera verde e a etiqueta de Folhavelha. Eu não posso entrar: os criados são contados.',
        'Ele segura a mão de {lider} com força, coisa que nenhum clareiro faz com estranho. — Que a árvore esqueça vocês.'
      ],
      op: [
        { t: 'Esperar a noite para descer às caldeiras', fim: true },
        { t: 'Perguntar como chegar a Folhavelha depois', fx: [{ descobre: 'm2_folhavelha' }], fim: true }
      ]
    }
  }
});
C.acao('m2_alambique', { t: 'Procurar o criado Tavo atrás dos galpões', cena: 'l_alambique_tavo', missao: 'l_m_alambique', ico: 'fala',
  se: [{ flag: 'l_c_alambique' }, { missao: 'l_m_alambique', estado: 'nova' }, { semFlag: 'l_alambique_denunciou' }] });

C.cena('l_alambique_caldeiras', {
  t: 'As Caldeiras de Baixo',
  nos: {
    ini: {
      txt: [
        'De noite, as caldeiras de baixo respiram. O cobre estala, os tubos gemem, e a luz morna que vaza pelas juntas pinta as paredes de um dourado de vela. Fileiras de jarros esperam a vez, centenas, cada um com o seu nome de aldeia.',
        'Entre as fileiras andam dois guardiões de seiva, devagar, como quem rega um jardim. Mais ao fundo, numa cadeira de madeira viva, o mestre Naeron está de olhos fechados. Não dorme. Elfo não dorme, só descansa.'
      ],
      op: [
        { t: 'Procurar o jarro entre as fileiras sem ser visto', teste: { per: 'furtividade', cd: 14, quem: 'grupo' }, ok: 'achou', falha: 'visto' },
        { t: 'Ler as etiquetas depressa, à luz das juntas', teste: { per: 'investigacao', cd: 15 }, ok: 'achou', falha: 'visto' },
        { t: 'Atacar os guardiões antes que deem o alarme', luta: { inim: [['guardiao_seiva', 2], ['sacerdote_seiva', 1]], ok: 'achou_luta' } },
        { t: 'Desistir e subir de volta', fim: true }
      ]
    },
    visto: {
      txt: [
        'Um jarro tine contra outro. Os guardiões param ao mesmo tempo e viram as cabeças de casca para o barulho. Na cadeira, Naeron abre os olhos, sem pressa nenhuma. — Ah. Então é isso. Que pena. Eu gostava de visitas.'
      ],
      op: [
        { t: 'Lutar', luta: { inim: [['guardiao_seiva', 2], ['sacerdote_seiva', 1]], ok: 'achou_luta', fuga: 'fugiu' } },
        { t: 'Pedir a Naeron que entregue o jarro de Folhavelha', teste: { per: 'persuasao', cd: 16 }, ok: 'naeron', falha: 'fugiu' },
        { t: 'Correr para a escada', ir: 'fugiu' }
      ]
    },
    naeron: {
      txt: [
        'Naeron escuta a história de Linde com a cabeça inclinada. Quando termina, fica muito tempo calado, olhando a caldeira chamada Outono de Criança. — Seiscentos anos — diz por fim. — Eu sei o nome de todos os jarros. Nunca soube o rosto de ninguém.',
        'Ele mesmo tira o jarro da fileira e põe nos braços de {lider}. — Eu vou escrever que quebrou na carroça. Vão acreditar. Jarros quebram. — E volta a fechar os olhos, como se nada tivesse acontecido.'
      ],
      fx: [{ item: 'l_jarro_folhavelha', em: 'lider' }, { missao: 'l_m_alambique', etapa: 1 }, { descobre: 'm2_folhavelha' }, { xp: 300 }, { flag: 'l_alambique_naeron' }],
      op: [
        { t: 'Agradecer e subir com o jarro', fim: true },
        { t: 'Perguntar se ele vai ficar bem', fim: true }
      ]
    },
    achou: {
      txt: [
        'Na terceira fileira, quase no fim, o jarro de cera verde: Folhavelha, colheita de outono. É mais pesado do que parece e morno como um bicho dormindo. Quando {ator} o levanta, alguma coisa dentro se mexe, devagar, e para.',
        'Ninguém viu. A escada está ali, a quinze passos.'
      ],
      fx: [{ item: 'l_jarro_folhavelha', em: 'ator' }, { missao: 'l_m_alambique', etapa: 1 }, { descobre: 'm2_folhavelha' }, { xp: 300 }],
      op: [
        { t: 'Subir devagar com o jarro', fim: true },
        { t: 'Trocar a etiqueta de outro jarro para ganhar tempo', fx: [{ flag: 'l_alambique_etiqueta' }], fim: true }
      ]
    },
    achou_luta: {
      txt: [
        'Os guardiões caem em lascas de casca, sangrando seiva dourada no chão de cobre. Uma caldeira rachou na briga e a luz morna escorre pelo piso, gemendo baixinho, sem voltar para ninguém. Naeron não está mais na cadeira.',
        'O jarro de Folhavelha está inteiro, na terceira fileira. É preciso sair já: em pouco tempo o Alambique inteiro vai saber.'
      ],
      fx: [{ item: 'l_jarro_folhavelha', em: 'lider' }, { missao: 'l_m_alambique', etapa: 1 }, { descobre: 'm2_folhavelha' }, { rep: 'vida', v: -2 }, { xp: 200 }],
      op: [
        { t: 'Pegar o jarro e correr', fim: true },
        { t: 'Abrir mais caldeiras antes de fugir, para nada ali virar seiva', fx: [{ rep: 'vida', v: -1 }, { rep: 'povo', v: 1 }, { trevas: 1, em: 'lider' }], fim: true }
      ]
    },
    fugiu: {
      txt: [
        'A escada, o pátio, as árvores. Ninguém persegue {voces} além da porta: elfo não corre. Mas, quando o sol nascer, o jarro de Folhavelha vai estar no funil, e Tavo vai ser contado entre os criados como todos os dias.'
      ],
      op: [
        { t: 'Voltar outra noite', fim: true },
        { t: 'Desistir de Folhavelha', fx: [{ missao: 'l_m_alambique', fim: 'falhou' }], fim: true }
      ]
    }
  }
});
C.acao('m2_alambique', { t: 'Descer às caldeiras atrás do jarro de Folhavelha', cena: 'l_alambique_caldeiras', missao: 'l_m_alambique', ico: 'porta', se: { missao: 'l_m_alambique', etapa: 0 } });

C.cena('l_alambique_fim', {
  t: 'Os Anos de Linde',
  nos: {
    ini: {
      txt: [
        'A casa dos Freixo tem flores na janela e um retrato de uma moça bonita na parede, que ninguém da família reconhece mais. Linde está na cama de palha: doze anos, cabelo branco, mãos de avó em cima da coberta. Respira curto. Tavo chegou antes, pelo atalho dos criados, e está ajoelhado ao lado dela.',
        'Quando {voces} põe{m} o jarro na mesa, a mãe, Murta Freixo, recua como se fosse uma cobra. — Isso é da Seiva. Isso é a nossa graça. Vocês querem que a aldeia pague dobrado por causa de uma menina que já ia mesmo?',
        'Na porta, vizinhos se juntam. Ninguém grita, porque em Folhavelha ninguém grita. O Mordomo da aldeia, gordo e rosado, olha o jarro e faz as contas em silêncio.'
      ],
      op: [
        { t: 'Abrir o jarro e dar de beber a Linde', ir: 'beber' },
        { t: 'Entregar o jarro ao Mordomo, para que a aldeia não pague dobrado', ir: 'mordomo' },
        { t: 'Quebrar o jarro nas raízes da árvore da praça, como fazem os Podadores', ir: 'quebrar' },
        { t: 'Convencer Murta a deixar Linde decidir', teste: { per: 'persuasao', cd: 15 }, ok: 'linde', falha: 'murta' }
      ]
    },
    murta: {
      txt: [
        '— Ela tem doze anos — diz Murta, e a voz não treme. — Quem decide é a família. A família já decidiu na primavera. — Ela cobre o rosto da filha com a mão, como quem fecha uma janela. Tavo olha para {voces}. Agora é com {voces}.'
      ],
      op: [
        { t: 'Abrir o jarro assim mesmo', ir: 'beber' },
        { t: 'Entregar o jarro ao Mordomo', ir: 'mordomo' },
        { t: 'Quebrar o jarro na árvore da praça', ir: 'quebrar' }
      ]
    },
    linde: {
      txt: [
        'Murta tira a mão do rosto da filha. Linde abre os olhos, cinzentos e muito velhos, e olha o jarro por um tempo comprido. — É meu? — pergunta. Ninguém sabe responder direito. Metade do que está ali é dela. A outra metade é de vizinhos que estão na porta, olhando.',
        '— Eu queria correr — diz Linde. — Só uma vez. Antes.'
      ],
      op: [
        { t: 'Abrir o jarro para ela', ir: 'beber' },
        { t: 'Explicar a ela que a aldeia vai pagar dobrado', ir: 'linde2' }
      ]
    },
    linde2: {
      txt: [
        'Linde escuta. Depois olha os vizinhos na porta, um por um, como se contasse. — Então devolve — diz. — Eu já ia mesmo. — E fecha os olhos, porque falar gasta.',
        'Tavo põe a mão no rosto e não chora, porque chorar também gasta.'
      ],
      op: [
        { t: 'Fazer o que ela pediu e entregar o jarro ao Mordomo', ir: 'mordomo' },
        { t: 'Abrir o jarro assim mesmo', ir: 'beber' },
        { t: 'Quebrar o jarro na árvore da praça', ir: 'quebrar' }
      ]
    },
    beber: {
      txt: [
        'A cera verde cede. Dentro, a mesma luz morna das caldeiras, que sobe pelo gargalo como se tivesse fome de ar. Tavo segura a cabeça da irmã e ela bebe, devagar, engasgando. A casa inteira cheira a pão quente e a leite.',
        'Não é um milagre limpo. O cabelo dela não escurece; fica cinza. As mãos continuam de velha. Mas a respiração alonga, e as bochechas ganham cor, e quando ela se senta na cama sozinha os vizinhos na porta recuam um passo. Linde ri. Gasta o riso inteiro, sem economizar.',
        'O Mordomo anota alguma coisa no caderno e vai embora sem uma palavra. Na próxima colheita, Folhavelha paga vinte anos a mais. Murta não olha para o filho.'
      ],
      fx: [{ tira: 'l_jarro_folhavelha' }, { missao: 'l_m_alambique', fim: 'concluida' }, { xp: 600 }, { rep: 'vida', v: -1 }, { rep: 'povo', v: 1 }, { flag: 'l_linde_bebeu' }],
      op: [
        { t: 'Ficar até Linde conseguir andar até a porta', fx: [{ trevas: -1, em: 'todos' }], fim: true },
        { t: 'Deixar ouro com Tavo para a família sair de Folhavelha', fx: [{ ouro: -40 }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Ir embora antes que os vizinhos decidam o que fazer', fim: true }
      ]
    },
    mordomo: {
      txt: [
        'O Mordomo recebe o jarro com as duas mãos, como quem recebe um bebê, e sorri para a aldeia na porta. — Ninguém paga dobrado. A graça de Folhavelha continua. — Os vizinhos suspiram de alívio e voltam para casa, devagar, sem olhar para a cama.',
        'Ele põe uma bolsa de moedas de folha na mesa, pelo incômodo da viagem. Tavo olha para a bolsa e depois para {voces}, e não diz nada. Linde dorme. Não vai ver o inverno.'
      ],
      fx: [{ tira: 'l_jarro_folhavelha' }, { missao: 'l_m_alambique', fim: 'falhou' }, { xp: 300 }, { ouro: 80 }, { rep: 'vida', v: 1 }, { trevas: 1, em: 'lider' }],
      op: [
        { t: 'Pegar a bolsa e ir', fim: true },
        { t: 'Deixar a bolsa na mesa, para Tavo', fx: [{ ouro: -80 }, { rep: 'povo', v: 1 }], fim: true }
      ]
    },
    quebrar: {
      txt: [
        'A praça de Folhavelha tem uma árvore enfeitada de flores. O jarro se parte contra as raízes, e a luz morna escorre pela casca, sobe, se espalha. Por um momento a árvore inteira cheira a pão. Depois as flores ficam vermelhas, todas de uma vez, e começam a cair.',
        'Ninguém bebeu. Ninguém recebeu nada de volta. A aldeia vai pagar dobrado. Mas Tavo, no meio da praça, solta uma risada curta que ninguém ali ouvia há anos: — Árvore é madeira — diz, baixinho, e os vizinhos fingem que não ouviram.'
      ],
      fx: [{ tira: 'l_jarro_folhavelha' }, { missao: 'l_m_alambique', fim: 'concluida' }, { xp: 450 }, { rep: 'vida', v: -2 }, { rep: 'povo', v: 1 }, { flag: 'l_folhavelha_flores' }],
      op: [
        { t: 'Ficar ao lado de Tavo enquanto as flores caem', fim: true },
        { t: 'Sair da aldeia antes do Mordomo voltar', fim: true }
      ]
    }
  }
});
C.acao('m2_folhavelha', { t: 'Levar o jarro de Folhavelha à casa dos Freixo', cena: 'l_alambique_fim', missao: 'l_m_alambique', ico: 'mao', se: [{ missao: 'l_m_alambique', etapa: 1 }, { item: 'l_jarro_folhavelha' }] });
C.rumor({ reg: 'aelvarin', txt: 'O Alambique fica a leste de Coração-de-Seiva. É lá que o Dízimo vira seiva. Os criados que voltam de lá não comem pão por um mês, porque o cheiro é o mesmo.', descobre: 'm2_alambique' });
C.rumor({ reg: 'aelvarin', txt: 'Um criado do Alambique, um tal Tavo Freixo, anda dizendo que quem bebe os próprios anos antes da destilação ganha eles de volta. As avós dizem que é verdade. Os Mordomos dizem que é heresia. Ninguém nunca tentou.', se: [{ flag: 'l_c_alambique' }, { missao: 'l_m_alambique', estado: 'nova' }] });

/* ---------- Pouso dos Caçadores ---------- */
C.cena('l_pouso_cacadores', {
  t: 'As Tranças na Parede',
  nos: {
    ini: {
      txt: [
        'O Pouso fica nas copas, a vinte braças do chão: um pavilhão de madeira clara, sem pregos, crescido em volta de três troncos. Sobe-se por uma escada de raiz que se recolhe sozinha. Lá em cima, o salão é bonito como uma capela e silencioso como uma.',
        'A parede do fundo é coberta de tranças. Tranças de cabelo humano, castanho, preto, ruivo, branco, presas em fileiras retas com pinos de prata, cada uma com uma plaquinha: aldeia, estação, nome. São centenas. Algumas são muito curtas.',
        'No meio do salão, dois caçadores elfos acabam de chegar com uma rede de corda trançada com espinho. Dentro dela, um homem magro e uma menina de cabelo castanho, os dois vivos, os dois calados. A chefe do Pouso, Maerith Altaseiva, se aproxima com uma tesoura de prata para cortar a trança da menina.',
        '— Visitantes — diz Maerith, sem pressa. — Sentem. Vão ver como se faz direito. Ninguém aqui é cruel. Fugitivo morto não paga.'
      ],
      fx: [{ flag: 'l_c_pouso_cacadores' }],
      op: [
        { t: 'Oferecer anos de estrangeiro pela menina', ir: 'anos' },
        { t: 'Esperar a noite e soltar os dois da rede', teste: { per: 'furtividade', cd: 15, quem: 'grupo' }, ok: 'noite_ok', falha: 'noite_falha' },
        { t: 'Pedir para ouvir de onde eles fugiram', ir: 'ouvir' },
        { t: 'Aceitar a oferta de trabalho que Maerith faz em seguida', ir: 'trabalho' }
      ]
    },
    ouvir: {
      txt: [
        'O homem se chama Corin Amieiro, da Clareira do Dízimo. A filha, Faia, tem oito anos e ainda tem o cabelo da cor da mãe. — O nome dela estava na lista do Mordomo — diz ele, sem levantar a cabeça. — Três anos, para começar. Eu achei que conseguia chegar ao trigo antes.',
        'Maerith escuta com interesse educado. — Ele quase conseguiu. Chegou mais longe que a maioria. Vou escrever isso na placa.'
      ],
      op: [
        { t: 'Oferecer anos de estrangeiro pela menina', ir: 'anos' },
        { t: 'Esperar a noite para soltá-los', teste: { per: 'furtividade', cd: 15, quem: 'grupo' }, ok: 'noite_ok', falha: 'noite_falha' },
        { t: 'Ir embora antes de ver a tesoura', fim: true }
      ]
    },
    anos: {
      txt: [
        'Maerith ergue as sobrancelhas. — Anos de estrangeiro. Que generoso. A lei diz que dez deles tiram um nome da lista. — Ela tira do cinto um estojo de couro com cânulas de prata. — Dói pouco. Na nuca, por favor. Quem vai ser?',
        'Faia olha para {voces} de dentro da rede, sem entender. O pai entende. Fecha os olhos.'
      ],
      op: [
        { t: 'Oferecer a nuca e pagar os anos', fx: [{ cond: 'envelhecido', em: 'escolher' }, { dano: '2d6', t: 'necro', em: 'escolher' }], ir: 'pago' },
        { t: 'Mudar de ideia diante da prata', ir: 'recusa' }
      ]
    },
    pago: {
      txt: [
        'A cânula entra fria na nuca de {ator}, e o que sai não é sangue: é uma tarde, um verão, uma década inteira de coisas que ainda não aconteceram. Quando acaba, {ator} se levanta devagar, com as costas de quem carregou muito peso, e um fio branco caído no ombro.',
        'Maerith corta a rede com a mesma tesoura que ia cortar a trança. — Nome riscado. Podem ir. — E, para o caçador ao lado, sem baixar a voz: — Anote. O estrangeiro pagou. Vamos ver se volta a pagar.'
      ],
      fx: [{ xp: 300 }, { rep: 'povo', v: 2 }, { trevas: -1, em: 'ator' }, { flag: 'l_pouso_pagou' }],
      op: [
        { t: 'Levar Corin e Faia até a borda da floresta', fim: true },
        { t: 'Pedir a Maerith que tire uma trança da parede, a mais curta', teste: { per: 'persuasao', cd: 15 }, ok: 'tranca', falha: 'recusa_tranca' }
      ]
    },
    tranca: {
      txt: [
        'Maerith olha para {ator} muito tempo, como olha uma presa que fez uma coisa inesperada. Depois arranca um pino de prata e entrega uma trança fina, loira, de uma plaquinha que diz só: Folhavelha, inverno. — Ninguém veio buscar essa — diz. — Já faz trinta anos.'
      ],
      fx: [{ rep: 'povo', v: 1 }, { flag: 'l_pouso_tranca' }],
      op: [
        { t: 'Guardar a trança com cuidado', fim: true },
        { t: 'Enterrá-la ao pé do primeiro tronco morto do caminho', fim: true }
      ]
    },
    recusa_tranca: {
      txt: [
        '— A parede é o nosso livro — diz Maerith, e já não sorri. — Livro não se rasga. Vão, antes que eu mude de ideia sobre a menina.'
      ],
      op: [
        { t: 'Descer a escada de raiz com os dois', fim: true },
        { t: 'Encarar a parede uma última vez', fim: true }
      ]
    },
    recusa: {
      txt: [
        'Maerith guarda as cânulas sem decepção nenhuma, como quem já esperava. A tesoura corta a trança de Faia rente à nuca. A menina não chora, porque já aprendeu que chorar gasta. Amanhã os dois voltam para a Clareira, para pagar em dobro.'
      ],
      op: [
        { t: 'Sair sem olhar a parede', fim: true },
        { t: 'Prometer à menina, baixinho, que alguém vai voltar', fim: true }
      ]
    },
    noite_ok: {
      txt: [
        'Elfo não dorme, mas descansa, e no descanso fica longe. A rede é cortada em silêncio, a escada de raiz desce sem ranger, e Corin carrega a filha nas costas pelo meio das samambaias. Na borda do trigo, ele se vira e faz o gesto das aldeias: toca o cabelo da menina e depois o próprio peito.',
        'De manhã, no Pouso, vai faltar uma trança na parede que nunca chegou a ser posta.'
      ],
      fx: [{ xp: 300 }, { rep: 'povo', v: 2 }, { rep: 'vida', v: -1 }, { flag: 'l_pouso_soltou' }],
      op: [
        { t: 'Voltar ao Pouso como se nada tivesse acontecido', fim: true },
        { t: 'Seguir com os dois até o trigo cinza', fim: true }
      ]
    },
    noite_falha: {
      txt: [
        'A rede range. Do alto de um galho, uma voz calma: — Que pena. — Maerith e dois caçadores descem do escuro como folhas caindo, com as lâminas de espinho já na mão.'
      ],
      op: [
        { t: 'Lutar pela menina', luta: { inim: [['l_cacador_dizimo', 2]], ok: 'luta_ok', fuga: 'fuga' } },
        { t: 'Largar a rede e fugir', ir: 'fuga' }
      ]
    },
    luta_ok: {
      txt: [
        'Os caçadores caem sem gritar, como elfos caem. Maerith recua para as copas com um corte no braço e o rosto, pela primeira vez em séculos, assustado. Corin já está correndo com a filha nos ombros.',
        'Na parede do salão, as tranças balançam com o vento que entra pela porta aberta. Nenhuma delas é de Faia.'
      ],
      fx: [{ xp: 200 }, { rep: 'povo', v: 2 }, { rep: 'vida', v: -2 }, { flag: 'l_pouso_soltou' }],
      op: [
        { t: 'Arrancar algumas tranças da parede antes de ir', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Descer a escada de raiz e sumir', fim: true }
      ]
    },
    fuga: {
      txt: [
        '{Voces} desce{m} pela escada de raiz enquanto ela ainda obedece. Lá em cima, a tesoura de prata faz um barulho pequeno e limpo. Ninguém persegue. Não precisam.'
      ],
      op: [
        { t: 'Correr até a borda da floresta', fim: true },
        { t: 'Parar no meio das samambaias e esperar o coração acalmar', fim: true }
      ]
    },
    trabalho: {
      txt: [
        'Maerith corta a trança de Faia, prende na parede, e só então se vira. — Há um fugitivo de Folhavelha escondido no trigo. Humano conhece humano. Tragam-no vivo, e o Pouso paga em moeda de folha, o que vocês quiserem.',
        'Corin, na rede, olha para {voces} como quem olha um vizinho que vendeu a casa.'
      ],
      op: [
        { t: 'Aceitar e receber um adiantamento', fx: [{ trevas: 1, em: 'lider' }, { rep: 'vida', v: 1 }, { rep: 'povo', v: -1 }, { ouro: 50 }], fim: true },
        { t: 'Recusar e descer a escada', fim: true },
        { t: 'Oferecer anos de estrangeiro pela menina, em vez disso', ir: 'anos' }
      ]
    }
  }
});
C.chegada('m2_pouso_cacadores', { cena: 'l_pouso_cacadores', uma: 1 });
C.rumor({ reg: 'aelvarin', txt: 'Os caçadores do Dízimo moram nas copas, entre o Alambique e a Roca. Guardam as tranças de quem pegaram numa parede, com plaquinha e tudo. Dizem que a parede já não tem lugar e que eles começaram outra.', se: { flag: 'l_c_alambique' }, descobre: 'm2_pouso_cacadores' });

/* ---------- Prisão de Âmbar ---------- */
C.cena('l_ambar', {
  t: 'Os que Piscam',
  nos: {
    ini: {
      txt: [
        'A árvore morta é do tamanho de uma colina, cinzenta, sem uma folha. As galerias entram pelo tronco como veias, e as paredes delas são de âmbar: âmbar grosso, dourado, morno, com gente dentro. Gente de pé, de braços abertos, de boca aberta no meio de uma palavra. A luz que atravessa a resina deixa todos da cor do mel.',
        'Eles piscam. Devagar, um de cada vez, como quem acorda e volta a dormir. Alguns estão ali há quinhentos anos, diz a placa de cobre na entrada. A placa também diz o crime de cada galeria: fogo, fogo, fuga, fogo, ofensa à Imperatriz, fogo.',
        'Na entrada, uma velha sentada num banco de casca espera alguém. Sálvia Cepa tem setenta anos de verdade, coisa rara em Aelvarin, porque nunca pagou o Dízimo: a aldeia dela pagou por ela, como castigo. Na terceira galeria, a vinte passos, está o marido, Ezra, preso aos vinte e dois anos por acender uma fogueira para aquecer a filha doente.',
        '— Ele ainda é moço — diz Sálvia, sem tirar os olhos da galeria. — Eu é que fiquei velha esperando. Venho todo ano. Este ano eu queria que alguém me dissesse o que ele está piscando.'
      ],
      fx: [{ flag: 'l_c_ambar' }],
      op: [
        { t: 'Ficar diante de Ezra e tentar ler o que ele pisca', teste: { per: 'intuicao', cd: 14 }, ok: 'leu', falha: 'nao_leu' },
        { t: 'Quebrar o âmbar e tirar o homem de lá', ir: 'quebrar' },
        { t: 'Sentar com Sálvia no banco e ouvir a história dela', ir: 'historia' },
        { t: 'Entrar nas galerias e deixar a velha com a espera dela', fim: true }
      ]
    },
    historia: {
      txt: [
        '— Era inverno e a menina tossia sangue. Ezra acendeu uma fogueira grande no meio da casa, grande demais, porque estava com medo. A fumaça subiu acima das árvores. Os elfos vieram de manhã. — Sálvia alisa a saia. — A menina viveu. Teve filhos, e eles pagaram o Dízimo, e os filhos deles também. Ezra não sabe nada disso. Ezra só sabe da fogueira.',
        'Ela aponta com o queixo para a galeria. — Vai lá. Os olhos dele estão abrindo agora.'
      ],
      op: [
        { t: 'Ir até a galeria e ler o que ele pisca', teste: { per: 'intuicao', cd: 12 }, ok: 'leu', falha: 'nao_leu' },
        { t: 'Dizer a Sálvia que algumas esperas não têm fim', fim: true }
      ]
    },
    leu: {
      txt: [
        'É um código de criança: piscada longa, piscada curta, como as mães das aldeias ensinam para conversar em silêncio na véspera da colheita. Ezra repete a mesma coisa, sem parar, há cinquenta anos. {ator} lê, e lê de novo, para ter certeza.',
        'Queima. Queima. Queima.',
        'Sálvia ouve sem se mexer. Depois diz, baixinho: — Ele sempre foi assim. Primeiro a fogueira, depois pensa.'
      ],
      fx: [{ xp: 200 }],
      op: [
        { t: 'Acender fogo no âmbar de Ezra, como ele pede', ir: 'queimar' },
        { t: 'Quebrar o âmbar e trazê-lo de volta, em vez disso', ir: 'quebrar' },
        { t: 'Dizer a Sálvia que não vão fazer isso', ir: 'nada' }
      ]
    },
    nao_leu: {
      txt: [
        'As piscadas são lentas demais, e o âmbar torce a luz. {ator} não consegue ler nada além de um homem cansado de ficar de olho aberto. Sálvia suspira. — Ele quer sair. Só pode ser isso. O que mais alguém ia querer, preso aí?'
      ],
      op: [
        { t: 'Quebrar o âmbar para ela', ir: 'quebrar' },
        { t: 'Dizer a Sálvia que não vão fazer isso', ir: 'nada' }
      ]
    },
    quebrar: {
      txt: [
        'O âmbar é duro como pedra e morno como pele. Na primeira pancada, a galeria inteira treme, e de dentro das paredes vem um gemido comprido que não é de ninguém. Nas galerias de cima, a madeira morta se mexe. Alguma coisa vem guardar o que é dela.'
      ],
      op: [
        { t: 'Continuar batendo enquanto os outros seguram os guardiões', luta: { inim: [['guardiao_seiva', 2], ['driade', 1]], ok: 'solto', fuga: 'nada' } },
        { t: 'Parar antes que seja tarde', ir: 'nada' }
      ]
    },
    solto: {
      txt: [
        'O âmbar se parte como gelo de lago. Ezra cai de joelhos no chão da galeria, nu, coberto de resina, com vinte e dois anos e a boca ainda aberta no meio da palavra que estava dizendo meio século atrás. Tosse. Respira. Olha em volta procurando a filha.',
        'Sálvia se levanta do banco. Ele olha para ela e não a reconhece. Ela sabe disso antes dele. — Sou a mãe da Romã — diz, e é tudo o que consegue dizer.'
      ],
      fx: [{ xp: 350 }, { rep: 'vida', v: -2 }, { rep: 'povo', v: 1 }, { flag: 'l_ambar_ezra_solto' }],
      op: [
        { t: 'Dar uma capa a Ezra e levar os dois para fora', fim: true },
        { t: 'Deixar os dois sozinhos na galeria', fim: true },
        { t: 'Contar a Ezra que a filha dele viveu', fx: [{ trevas: -1, em: 'escolher' }], fim: true }
      ]
    },
    queimar: {
      txt: [
        'O âmbar pega fogo devagar, com uma chama baixa e dourada que cheira a resina de pinheiro. Ezra não se mexe dentro dela. Só pisca uma última vez, longa, e fecha os olhos. Pela primeira vez em cinquenta anos, o rosto dele descansa.',
        'Não levanta. O fogo dá a morte inteira, a que não volta. Sálvia segura a mão de {ator} enquanto a galeria queima, e não chora, porque chorar gasta, e ela já gastou tudo esperando.',
        'Nas galerias vizinhas, outros presos começam a piscar mais depressa. Todos a mesma coisa.'
      ],
      fx: [{ xp: 350 }, { rep: 'vida', v: -2 }, { rep: 'igreja', v: 1 }, { flag: 'l_ambar_ezra_queimado' }],
      op: [
        { t: 'Atender os outros que piscam', fx: [{ trevas: 1, em: 'escolher' }, { rep: 'vida', v: -1 }, { rep: 'igreja', v: 1 }], fim: true },
        { t: 'Levar Sálvia para fora antes que a fumaça suba', fim: true },
        { t: 'Ficar até a última brasa', fim: true }
      ]
    },
    nada: {
      txt: [
        'Sálvia aceita como aceitam as velhas de Aelvarin: com a cabeça baixa e as mãos no colo. — No ano que vem eu venho de novo — diz. Ninguém ali acredita que haja outro ano para ela. Na galeria, Ezra continua piscando.'
      ],
      op: [
        { t: 'Prometer voltar', fim: true },
        { t: 'Seguir para dentro das galerias', fim: true }
      ]
    }
  }
});
C.chegada('m2_ambar', { cena: 'l_ambar', uma: 1 });
C.rumor({ reg: 'aelvarin', txt: 'Elfo não mata ninguém: sela vivo no âmbar, dentro de uma árvore morta a leste do Mosteiro dos Anos Doados. Quem passa por lá jura que os presos piscam. Um velho do Alambique disse que é o castigo mais gentil do mundo, e riu.', se: { ou: [{ flag: 'l_c_alambique' }, { flag: 'l_c_anos_doados' }] }, descobre: 'm2_ambar' });

/* ---------- Mosteiro dos Anos Doados ---------- */
C.cena('l_anos_doados', {
  t: 'O Voto dos Vinte Anos',
  nos: {
    ini: {
      txt: [
        'O mosteiro é uma casa comprida de madeira escura, com um claustro de musgo e um sino de madeira que não faz barulho. Os monges andam de bengala, devagar, curvados. Nenhum tem mais de trinta anos. Todos têm cara de oitenta.',
        'Hoje há uma tomada de votos. No claustro, uma moça de cabelo castanho e dezesseis anos, Hera Lenho, está ajoelhada diante de um sacerdote da Seiva com o estojo de cânulas aberto. O voto é de vinte anos de uma vez, entregues por fé. O Irmão-Ancião Benno Carvalhal, de vinte e quatro anos e mãos que tremem, segura a mão dela.',
        'Na porta, um rapaz de botas de lama grita o nome dela. Davo Lenho, o irmão, andou três dias para chegar a tempo. Dois monges velhos de vinte e poucos anos o seguram pelos braços, sem força nenhuma, e ele não tem coragem de empurrá-los.',
        '— Ela não quer! — grita Davo. — O Mordomo prometeu isenção para a nossa casa se ela viesse!'
      ],
      fx: [{ flag: 'l_c_anos_doados' }, { descobre: 'm2_ambar' }, { descobre: 'm2_folhavelha' }],
      op: [
        { t: 'Perguntar a Hera, diante de todos, se ela quer mesmo', teste: { per: 'persuasao', cd: 14 }, ok: 'hera_fala', falha: 'votos' },
        { t: 'Pedir para ver o papel de isenção que o Mordomo deu à família', teste: { per: 'investigacao', cd: 13 }, ok: 'papel', falha: 'votos' },
        { t: '[Clérigo] Lembrar ao Irmão-Ancião que voto pago não é voto de fé', se: { classe: 'clerigo' }, ir: 'hera_fala' },
        { t: 'Respeitar o mosteiro e assistir em silêncio', ir: 'votos' }
      ]
    },
    hera_fala: {
      txt: [
        'O claustro inteiro fica esperando. Hera olha o irmão na porta, olha o estojo de prata, olha as próprias mãos, que ainda são mãos de moça. — Eu queria que a casa ficasse livre — diz. — Não queria ser velha.',
        'O Irmão-Ancião Benno solta a mão dela, devagar. — Então não é fé — diz, com uma tristeza enorme e sincera. — É dívida. E dívida não entra aqui. Pode ir, filha.'
      ],
      fx: [{ xp: 200 }, { flag: 'l_anos_hera_livre' }],
      op: [
        { t: 'Levar Hera até a porta, onde o irmão espera', ir: 'saida' },
        { t: 'Perguntar ao Irmão-Ancião por que ele mesmo doou tanto', ir: 'benno' }
      ]
    },
    papel: {
      txt: [
        'Davo tira da camisa um papel dobrado, com um selo dourado de cera. {ator} o examina contra a luz do claustro: o selo é de verdade, mas a folha não é. É papel de casca das aldeias, não papel de Coração-de-Seiva, e a assinatura do Mordomo tem a tinta fresca demais. Uma isenção que não isenta ninguém.',
        'Hera lê por cima do ombro de {ator}. Não diz nada. Fecha o estojo do sacerdote com a própria mão.'
      ],
      fx: [{ xp: 200 }, { flag: 'l_anos_hera_livre' }, { flag: 'l_anos_mordomo_falso' }],
      op: [
        { t: 'Levar Hera até a porta, onde o irmão espera', ir: 'saida' },
        { t: 'Guardar o papel falso como prova contra o Mordomo', fx: [{ flag: 'l_anos_papel_guardado' }], ir: 'saida' }
      ]
    },
    votos: {
      txt: [
        'Hera não olha para o irmão. Oferece a nuca. A cânula de prata entra fria, e o claustro inteiro fica em silêncio enquanto vinte anos saem dela, um depois do outro, como contas de um colar arrebentado. Quando ela se levanta, se apoia numa bengala que já estava ali, esperando.',
        'Davo para de gritar. Os monges o soltam. Ele chega perto da irmã, devagar, e toca o cabelo dela, que agora é cinza. — Que a árvore te esqueça — diz, e vai embora pela estrada da lama.'
      ],
      fx: [{ flag: 'l_anos_hera_votos' }],
      op: [
        { t: 'Ir atrás de Davo na estrada', ir: 'davo' },
        { t: 'Ficar no mosteiro e falar com o Irmão-Ancião', ir: 'benno' },
        { t: 'Sair sem falar com ninguém', fim: true }
      ]
    },
    benno: {
      txt: [
        '— Eu doei cinquenta anos — diz Benno, sentado num banco de musgo, com as mãos trêmulas no colo. — Por fé, só por fé. Acredito que os anos voltam para a raiz de todas as coisas, e que a raiz segura o mundo. Alguém tem de dar mais do que deve. Senão, quem segura?',
        'Ele sorri, e o sorriso é de moço num rosto de velho. — Vocês acham que é loucura. Os elfos também acham. Mas eles bebem o que eu dou.'
      ],
      op: [
        { t: 'Deixar uma oferta para o mosteiro', fx: [{ ouro: -10 }, { rep: 'vida', v: 1 }], fim: true },
        { t: 'Dizer a ele que os elfos riem dessa fé', fim: true },
        { t: 'Pedir a bênção dele antes de partir', fx: [{ cura: '1d8', em: 'todos' }], fim: true }
      ]
    },
    saida: {
      txt: [
        'Na porta, Davo abraça a irmã com força, coisa que clareiro nenhum faz em público. Hera chora, e ninguém manda ela parar, nem os monges. O sacerdote da Seiva guarda as cânulas sem pressa: há outros mosteiros, outros votos, outras moças.',
        '— A casa vai continuar na lista — diz Hera, enxugando o rosto. — Mas eu vou estar lá para ver.'
      ],
      fx: [{ rep: 'povo', v: 1 }, { rep: 'vida', v: -1 }],
      op: [
        { t: 'Acompanhar os dois até a estrada', fim: true },
        { t: 'Dar algumas moedas para a viagem deles', fx: [{ ouro: -10 }, { rep: 'povo', v: 1 }], fim: true }
      ]
    },
    davo: {
      txt: [
        'Davo anda depressa na lama, sem olhar para trás. Quando {voces} o alcança{m}, ele para e cospe no chão. — O Mordomo vai riscar o nome da nossa casa, diz que vai. Ela pagou por isso. Eu vou ter de ver o Mordomo todo dia e agradecer.'
      ],
      op: [
        { t: 'Dizer que a escolha foi dela', fim: true },
        { t: 'Dizer que o Mordomo também paga, um dia', fim: true }
      ]
    }
  }
});
C.chegada('m2_anos_doados', { cena: 'l_anos_doados', uma: 1 });
C.rumor({ reg: 'aelvarin', txt: 'A sudeste de Coração-de-Seiva há um mosteiro de gente que dá ao Dízimo mais anos do que deve, por fé. Monge de vinte e cinco andando de bengala. Os elfos gostam muito deles, do jeito que se gosta de um cão.', descobre: 'm2_anos_doados' });

/* ---------- Folhavelha ---------- */
C.cena('l_folhavelha', {
  t: 'O Dia da Graça',
  nos: {
    ini: {
      txt: [
        'Folhavelha é a aldeia mais bonita do sul de Aelvarin. As casas têm flores na janela, as ruas são varridas, e nas paredes há retratos pintados de gente moça: os filhos que foram servir em Coração-de-Seiva. Os pais olham os retratos como quem olha uma janela para outro país. Ninguém mais se lembra direito daqueles rostos.',
        'Hoje é o Dia da Graça. Na praça, debaixo da árvore enfeitada, o Mordomo da aldeia, Abner Medronho, gordo e rosado, escolhe as crianças mais bonitas para a próxima leva. As famílias penteiam os filhos, esfregam as bochechas deles para dar cor, empurram para a frente. É uma honra. Quem é escolhido paga o dobro de Dízimo, e a casa ganha a graça.',
        'Numa porta fechada, uma mulher, Amora Bolota, segura o filho escondido atrás da saia. O menino tem cabelo escuro e é bonito demais para o gosto dela. Os vizinhos já olharam para a porta duas vezes. Em Folhavelha, quem aponta uma criança escondida ganha isenção.',
        'O Mordomo vê {voces} e abre os braços. — Estrangeiros! Que sorte. Precisamos de testemunhas de fora para a contagem das casas. É a lei. Vocês ajudam?'
      ],
      fx: [{ flag: 'l_c_folhavelha' }],
      extra: [{ se: { flag: 'l_folhavelha_flores' }, txt: 'A árvore da praça está sem flores, com a casca manchada de um vermelho que não sai. Os vizinhos não falam disso.' }],
      op: [
        { t: 'Ajudar Amora a esconder o menino durante a contagem', teste: { per: 'enganacao', cd: 13 }, ok: 'escondido', falha: 'achado' },
        { t: 'Aceitar ser testemunha e contar as casas direito, incluindo a de Amora', ir: 'denunciar' },
        { t: 'Subir no banco da praça e falar contra a graça', teste: { per: 'persuasao', cd: 15 }, ok: 'discurso_ok', falha: 'discurso_falha' },
        { t: 'Recusar a contagem e seguir viagem', fim: true }
      ]
    },
    escondido: {
      txt: [
        'Enquanto o Mordomo conta as casas da rua de cima, {ator} conta outra história: na casa de Amora mora uma viúva sozinha, que perdeu o filho para a febre no inverno. Conta com tanta tristeza que o Mordomo tira o chapéu e passa adiante.',
        'O menino passa a tarde no forno frio do quintal, quieto como pedra. Quando a contagem acaba, Amora sai na rua e não olha para {voces}. É o jeito de agradecer em Folhavelha: fingir que nunca aconteceu nada.'
      ],
      fx: [{ xp: 200 }, { rep: 'povo', v: 1 }, { flag: 'l_folhavelha_menino' }],
      op: [
        { t: 'Ir embora antes que alguém pergunte da viúva', fim: true },
        { t: 'Deixar um pão na janela de Amora', fim: true }
      ]
    },
    achado: {
      txt: [
        'O Mordomo não é bobo. Para diante da porta de Amora, cheira o ar como um cão e sorri. — Uma viúva sozinha não precisa de tanta roupa pequena no varal. — Bate na porta com o nó dos dedos, três vezes, educado.',
        'O menino sai sozinho, antes que alguém o puxe, e fica de pé na frente da mãe, de queixo erguido. É mesmo muito bonito.'
      ],
      op: [
        { t: 'Ficar entre o Mordomo e o menino', teste: { per: 'intimidacao', cd: 14 }, ok: 'recuo', falha: 'escolhido' },
        { t: 'Deixar o Mordomo levar o menino', ir: 'escolhido' }
      ]
    },
    recuo: {
      txt: [
        'O Mordomo olha a arma, olha a praça, olha os vizinhos que não fazem nada. — Este ano a leva já está cheia — diz, alto, para todos ouvirem. — No ano que vem ele vai estar ainda mais bonito. — Vai embora sorrindo.',
        'Amora puxa o filho para dentro e fecha a porta. Lá de dentro, ninguém agradece. Na rua, dois vizinhos anotam alguma coisa num pedaço de casca.'
      ],
      fx: [{ xp: 150 }, { rep: 'povo', v: 1 }, { rep: 'vida', v: -1 }, { flag: 'l_folhavelha_menino' }],
      op: [
        { t: 'Encarar os vizinhos até eles guardarem a casca', fim: true },
        { t: 'Sair da aldeia antes do anoitecer', fim: true }
      ]
    },
    escolhido: {
      txt: [
        'O Mordomo põe a mão no ombro do menino com carinho e o leva para a fila debaixo da árvore. A praça aplaude, baixinho, como se aplaude em Aelvarin. Amora fica na porta, de braços caídos. Ninguém vai até ela. É uma honra.'
      ],
      op: [
        { t: 'Ir até Amora', fim: true },
        { t: 'Ir embora sem olhar a fila', fim: true }
      ]
    },
    denunciar: {
      txt: [
        'A contagem é simples e limpa. Casa por casa, nome por nome. Na casa de Amora, {voces} conta{m} uma mulher e um menino, como manda a lei. O Mordomo agradece, comovido, e o menino vai para a fila debaixo da árvore. A praça aplaude baixinho.',
        'O Mordomo entrega a {lider} uma bolsa e um papel de selo dourado. — Isenção de uma colheita, para quem ajudar a contagem. Podem vender a qualquer família da Clareira. Vale ouro.'
      ],
      fx: [{ trevas: 1, em: 'lider' }, { rep: 'vida', v: 1 }, { rep: 'povo', v: -1 }, { ouro: 40 }],
      op: [
        { t: 'Guardar a bolsa e o papel', fim: true },
        { t: 'Dar o papel de isenção a Amora', fx: [{ rep: 'povo', v: 1 }], fim: true }
      ]
    },
    discurso_ok: {
      txt: [
        '{ator} fala de retratos que ninguém reconhece, de filhos que não voltam, de uma graça que se paga em dobro. A praça escuta em silêncio. Ninguém aplaude. Mas três mães, devagar, puxam os filhos de volta da fila, e o Mordomo faz que não vê, porque três são poucos e o dia é longo.',
        'Amora abre a porta da casa e fica ali, de pé, com o filho atrás da saia, olhando a praça. Pela primeira vez em anos, alguém em Folhavelha olha o Mordomo nos olhos.'
      ],
      fx: [{ xp: 250 }, { rep: 'povo', v: 2 }, { rep: 'vida', v: -1 }, { flag: 'l_folhavelha_discurso' }],
      op: [
        { t: 'Descer do banco e sair da praça', fim: true },
        { t: 'Ficar até o fim da escolha, de braços cruzados, ao lado de Amora', fim: true }
      ]
    },
    discurso_falha: {
      txt: [
        'As palavras caem na praça como pedra em lago parado. Uma mulher de lenço na cabeça é a primeira a responder: — Fácil falar, para quem não paga. — Depois outra. Depois todos. Ninguém grita, porque em Folhavelha ninguém grita. Só pedem, com muita educação, que os estrangeiros saiam antes do anoitecer.',
        'O Mordomo sorri. Na porta de Amora, a mão dela fecha a fresta devagar.'
      ],
      fx: [{ rep: 'povo', v: -1 }],
      op: [
        { t: 'Ir embora como pediram', fim: true },
        { t: 'Cuspir aos pés do Mordomo antes de sair', fx: [{ rep: 'vida', v: -1 }], fim: true }
      ]
    }
  }
});
C.chegada('m2_folhavelha', { cena: 'l_folhavelha', uma: 1 });
C.rumor({ reg: ['aelvarin', 'terra_magra'], txt: 'Folhavelha paga ao Dízimo o dobro do que deve, de livre vontade, e manda os filhos mais bonitos servir em Coração-de-Seiva. As outras aldeias chamam isso de graça. Não é elogio.', se: { ou: [{ flag: 'l_c_feira_estacoes' }, { flag: 'l_c_anos_doados' }] }, descobre: 'm2_folhavelha' });

/* ---------- Feira das Estações ---------- */
C.cena('l_feira_estacoes', {
  t: 'Uma Canção por um Ano',
  nos: {
    ini: {
      txt: [
        'A feira fica no lugar exato onde a floresta acaba: de um lado, árvores douradas que nunca perdem as folhas; do outro, o trigo cinzento de Terra Magra até o horizonte. Barracas de lona de um lado, pavilhões de seda verde do outro. No meio, uma faixa de terra batida onde os dois povos se encontram sem se tocar.',
        'Os elfos vendem frutas que não apodrecem, mel escuro e remédios em frascos de cristal. Os humanos vendem lã, lenha, ovos. E, numa fila ao lado do pavilhão maior, vendem a si mesmos: quem se oferece para servir uma estação em Coração-de-Seiva tem um ano de Dízimo perdoado para a família.',
        'Na fila há um menino de onze anos e cabelo branco, Wim Musgo, de pé, muito reto. Atrás dele, uma mulher de trinta anos e cara de setenta, a avó Urze, puxa a manga dele sem força. — Eu não preciso do ano, Wim. Eu já estou no fim.',
        'Dentro do pavilhão, o elfo Orivel Douramel escolhe os criados como quem escolhe frutas. Ele vê {voces} e se interessa na hora, porque estrangeiro é sempre novidade. — Humanos de longe. Contem-me alguma coisa bonita. Eu pago.'
      ],
      fx: [{ flag: 'l_c_feira_estacoes' }, { descobre: 'm2_folhavelha' }],
      op: [
        { t: 'Oferecer ao elfo uma canção, um poema ou uma história, em troca do ano do menino', teste: { per: 'atuacao', cd: 14 }, ok: 'canto_ok', falha: 'canto_falha' },
        { t: 'Oferecer ouro pelo ano do menino', ir: 'ouro' },
        { t: 'Conversar com Wim antes que ele entre no pavilhão', ir: 'wim' },
        { t: 'Passear pela feira e deixar a fila em paz', fim: true }
      ]
    },
    wim: {
      txt: [
        '— A vó tem um ano, talvez dois — diz Wim, sério como um homem. — Se eu servir uma estação, a casa não paga na colheita, e ela fica com eles. Eu volto na primavera. Os que voltam dizem que lá tem comida todo dia.',
        'Ele não pergunta o que acontece com os que não voltam. Sabe que não deve perguntar.'
      ],
      op: [
        { t: 'Oferecer ao elfo uma canção pelo ano dele', teste: { per: 'atuacao', cd: 13 }, ok: 'canto_ok', falha: 'canto_falha' },
        { t: 'Deixar Wim decidir por si', ir: 'servir' }
      ]
    },
    ouro: {
      txt: [
        'Orivel olha as moedas na palma de {lider} com uma curiosidade educada, como quem olha um besouro bonito. — Ouro. Vocês ainda usam isso. — Ri, sem maldade. — Um ano não se compra com metal, estrangeiro. Mas eu gosto de coleções. Cinquenta peças, e eu perdoo o ano do menino, só para ter a história de que um dia alguém pagou em ouro.'
      ],
      op: [
        { t: 'Pagar as cinquenta peças', se: { ouro: 50 }, mostrar: 'Falta ouro: cinquenta peças.', fx: [{ ouro: -50 }], ir: 'livre' },
        { t: 'Tentar uma canção, então', teste: { per: 'atuacao', cd: 14 }, ok: 'canto_ok', falha: 'canto_falha' },
        { t: 'Desistir e deixar Wim decidir', ir: 'servir' }
      ]
    },
    canto_ok: {
      txt: [
        'O que {ator} oferece é simples e verdadeiro: uma canção de estrada, ou a história de uma noite ruim que acabou bem, ou um poema de taverna dito sem pressa. Orivel fecha os olhos para ouvir. Os outros elfos do pavilhão param de conversar.',
        'Quando acaba, Orivel fica um momento em silêncio. — Faz cem anos que ninguém me oferece uma coisa que eu não posso beber — diz. — O ano do menino está perdoado. E o da avó também, por essa última parte. — Ele anota alguma coisa num papel dourado e entrega a Urze sem olhar para ela.'
      ],
      fx: [{ xp: 250 }, { rep: 'povo', v: 2 }, { flag: 'l_feira_cancao' }],
      op: [
        { t: 'Levar Wim e a avó para longe da fila', ir: 'livre' },
        { t: 'Perguntar a Orivel o que ele vai fazer com a canção', ir: 'orivel' }
      ]
    },
    canto_falha: {
      txt: [
        'Orivel escuta com um sorriso paciente até o fim. Depois aplaude, duas vezes, devagar. — Que esforço. É bonito ver um humano se esforçar. — Ele se vira para a fila. — O próximo. — Wim entra no pavilhão sem olhar para trás.'
      ],
      op: [
        { t: 'Oferecer ouro, em vez disso', ir: 'ouro' },
        { t: 'Ficar com Urze enquanto a fila anda', ir: 'servir' }
      ]
    },
    orivel: {
      txt: [
        '— Vou lembrar dela — diz Orivel. — Daqui a quatrocentos anos, quando vocês todos estiverem mortos, alguém vai cantar isso num banquete em Coração-de-Seiva, e ninguém vai saber de onde veio. — Ele sorri, satisfeito. — É o melhor que um humano pode querer, não é?'
      ],
      op: [
        { t: 'Dizer que não, e ir embora com o menino', ir: 'livre' },
        { t: 'Dizer que talvez seja, e ir embora com o menino', ir: 'livre' }
      ]
    },
    livre: {
      txt: [
        'Urze segura a mão de Wim e vai embora pela beira do trigo, devagar, os dois do mesmo tamanho de cansaço. Na saída da feira ela se vira e faz o gesto das aldeias, o cabelo e o peito. Depois aponta o sul, para uma aldeia de flores na janela que se vê ao longe. — Não vão a Folhavelha — avisa. — Lá eles pagam de propósito.'
      ],
      op: [
        { t: 'Comprar frutas que não apodrecem para a viagem', fx: [{ item: 'racao', q: 3 }, { ouro: -3 }], fim: true },
        { t: 'Voltar à feira', fim: true }
      ]
    },
    servir: {
      txt: [
        'Wim entra no pavilhão de seda verde. Sai com uma coleira de casca no pescoço e uma túnica limpa, e acena para a avó do jeito que se acena em Aelvarin, de longe, sem tocar. Urze fica olhando o pavilhão muito tempo depois que a fila acaba.',
        '— Ele vai voltar na primavera — diz, para ninguém. — Os que voltam dizem que lá tem comida todo dia.'
      ],
      op: [
        { t: 'Ficar um pouco com Urze', fim: true },
        { t: 'Voltar às barracas', fim: true }
      ]
    }
  }
});
C.chegada('m2_feira_estacoes', { cena: 'l_feira_estacoes', uma: 1 });
C.rumor({ reg: ['aelvarin', 'planicie_rubra', 'terra_magra'], txt: 'Na borda sul da floresta, onde acaba Aelvarin e começa o trigo, elfos e humanos fazem feira uma vez por estação. Dá para comprar fruta que não apodrece. Também dá para vender um filho por um ano de Dízimo.', descobre: 'm2_feira_estacoes' });

/* ======================================================================
   O LIMIAR (só depois que ele se abre)
   ====================================================================== */
const L_LIMIAR_REGS = ['limiar', 'planicie_rubra', 'terra_magra', 'vale_putrido', 'brumafunda'];

/* ---------- Ossário dos que Subiram ---------- */
C.cena('l_ossario', {
  t: 'Os Ossos Arrumados',
  nos: {
    ini: {
      txt: [
        'A encosta da cratera é uma colina de ossos, e ninguém jogou nenhum deles ali. Estão arrumados. Crânios em fileiras, de frente para a Torre. Fêmures empilhados como lenha boa. Costelas encaixadas umas nas outras como cestos. As mãos, em montinhos pequenos, com os dedos todos no lugar.',
        'São os que tentaram subir antes. Armaduras de todos os impérios, enferrujadas e dobradas com capricho ao lado de cada pilha. Espadas de punho para cima. Sinos pequenos, sem badalo, em fila.',
        'Os ossos mais novos estão no alto, perto da trilha, limpos demais, brancos demais. Ao lado deles, um alforje de couro ainda inteiro. E, logo depois, um espaço de terra alisado com cuidado, sem nenhuma pedra, com o tamanho exato de {n} corpo{s} deitado{s} lado a lado.',
        'O vento da cratera não faz barulho aqui. Ninguém vê quem arruma. Mas a terra do espaço vazio está fresca, como se tivesse sido varrida hoje cedo.'
      ],
      fx: [{ flag: 'l_c_ossario' }],
      op: [
        { t: 'Abrir o alforje do último que subiu', teste: { per: 'investigacao', cd: 15 }, ok: 'alforje', falha: 'acordam' },
        { t: 'Esperar a noite escondido{s} para ver quem arruma', teste: { sv: 'sab', cd: 16, quem: 'todos' }, ok: 'vigia_ok', falha: 'vigia_falha', falhaFx: [{ cond: 'esquecido' }] },
        { t: 'Pisar no espaço alisado e desmanchar a terra', ir: 'espaco' },
        { t: 'Rezar pelos que subiram e seguir para a Torre', fx: [{ rep: 'igreja', v: 1 }], fim: true }
      ]
    },
    alforje: {
      txt: [
        'Os dedos de {ator} acham o fecho no lugar onde fica o fecho de todos os alforjes do mundo, e ele abre sem barulho. Dentro, um frasco de remédio inteiro, moedas de três impérios e um caderno de capa mole, com uma frase só, escrita muitas vezes, cada vez com a letra pior:',
        'Não subam com pressa. Subam com o nome.',
        'Na última página, alguém escreveu um nome e depois riscou tanto que o papel furou.'
      ],
      fx: [{ item: 'pocao_superior', em: 'ator' }, { ouro: 80 }, { xp: 400 }, { flag: 'l_ossario_caderno' }],
      op: [
        { t: 'Guardar o caderno', fim: true },
        { t: 'Deixar o caderno ao lado dos ossos do dono', fx: [{ trevas: -1, em: 'ator' }], fim: true }
      ]
    },
    acordam: {
      txt: [
        'O fecho do alforje range. Na colina, nada se mexe, e depois tudo se mexe ao mesmo tempo: os crânios das fileiras viram, juntos, para o lado de {voces}. Das pilhas de armadura sobe uma forma sem forma, cinzenta, de mãos compridas, que estava ali arrumando e não gosta de ser interrompida.'
      ],
      op: [
        { t: 'Lutar', luta: { inim: [['aparicao', 1], ['esqueleto', 4]], ok: 'luta_ok', fuga: 'fuga' } },
        { t: 'Largar o alforje e recuar devagar', ir: 'fuga' }
      ]
    },
    luta_ok: {
      txt: [
        'A forma cinzenta se desfaz como fumaça num quarto fechado. Os esqueletos caem, e caem arrumados: crânio, costelas, ossos compridos, mãos. Quando {voces} olha{m} de novo, eles já estão nas pilhas, como se nunca tivessem saído.',
        'O alforje está aberto no chão. Dentro, um frasco, moedas, e um caderno com uma frase repetida: Não subam com pressa. Subam com o nome.'
      ],
      fx: [{ item: 'pocao_superior', em: 'lider' }, { ouro: 80 }, { xp: 300 }, { flag: 'l_ossario_caderno' }],
      op: [
        { t: 'Pegar tudo e sair da colina', fim: true },
        { t: 'Pegar só o caderno e devolver o resto', fim: true }
      ]
    },
    fuga: {
      txt: [
        'Ninguém persegue. Na trilha, a cem passos, {voces} olha{m} para trás: a colina está quieta, os crânios de frente para a Torre outra vez, e o alforje fechado no lugar de antes. O espaço de terra alisada continua lá, esperando.'
      ],
      op: [
        { t: 'Seguir para a Torre', fim: true },
        { t: 'Voltar outro dia', fim: true }
      ]
    },
    vigia_ok: {
      txt: [
        'A noite na cratera não tem estrelas. Por horas, nada. Depois, sem barulho, as mãos dos montinhos se levantam. Só as mãos, sem braço, sem dono, e andam pelos ossos como aranhas cansadas, ajeitando um crânio torto, empilhando de novo um fêmur que o vento derrubou. Trabalham com carinho. Como quem arruma a casa para visita.',
        'Quando o céu clareia, voltam para os montinhos e ficam quietas. O espaço alisado foi varrido de novo. Agora tem o tamanho de {n} corpo{s} e mais um pouco, como se alguém tivesse lembrado de uma visita a mais.'
      ],
      fx: [{ xp: 400 }, { flag: 'l_ossario_viu_maos' }],
      op: [
        { t: 'Ir embora antes que as mãos acordem de novo', fim: true },
        { t: 'Deixar uma pedra no meio do espaço alisado, como recusa', fim: true }
      ]
    },
    vigia_falha: {
      txt: [
        'O sono vem sem pedir licença. Quando o céu clareia, {voces} acorda{m} deitado{s} no espaço de terra alisada, lado a lado, de mãos cruzadas no peito. Alguém arrumou. As armas estão dobradas com capricho ao lado de cada um.',
        'Ninguém lembra de ter deitado. Alguém, talvez, não lembra mais de outra coisa também.'
      ],
      op: [
        { t: 'Levantar depressa e sair da colina', fim: true },
        { t: 'Ficar deitado{s} mais um instante, só para ver o que acontece', fx: [{ dano: '2d8', t: 'necro', em: 'todos' }], fim: true }
      ]
    },
    espaco: {
      txt: [
        'A terra cede sob as botas, macia como farinha, e as pegadas ficam fundas e feias no meio do espaço alisado. Por um momento, nada. Depois a colina inteira suspira, um som baixo e comprido, como uma casa velha quando a porta abre.',
        'Na manhã seguinte, se alguém voltar para olhar, o espaço estará liso de novo, e um pouco maior.'
      ],
      fx: [{ flag: 'l_ossario_pisou' }],
      op: [
        { t: 'Abrir o alforje, já que a colina acordou', teste: { per: 'investigacao', cd: 15 }, ok: 'alforje', falha: 'acordam' },
        { t: 'Sair da colina sem olhar para trás', fim: true }
      ]
    }
  }
});
C.chegada('m2_ossario', { cena: 'l_ossario', uma: 1, se: { flag: 'limiar_aberto' } });
C.rumor({ reg: L_LIMIAR_REGS, txt: 'Quem voltou da borda da cratera fala de uma colina de ossos arrumados, crânios de frente para a Torre. Todos os que tentaram subir antes. E diz que alguém arruma, toda noite, com carinho, e que ninguém nunca viu quem.', se: { flag: 'limiar_aberto' }, descobre: 'm2_ossario' });

/* ---------- Acampamento dos Esquecidos ---------- */
C.cena('l_esquecidos', {
  t: 'Alguém Sabe o Meu Nome?',
  nos: {
    ini: {
      txt: [
        'As barracas são de todos os jeitos: lona de soldado, couro de pastor, seda élfica rasgada, uma vela de barco. Gente de todos os cantos do mundo cozinha em panelas que não combinam, remenda roupa, canta canções que não têm letra. Ninguém está triste. Ninguém está com pressa. Todos sorriem para {voces} do jeito que se sorri para um parente que demorou a chegar.',
        '— Vocês vieram por quê? — pergunta um homem de barba grisalha, servindo sopa. — Eu vim por um motivo muito bom. Tenho certeza. — Ele ri. — Às vezes acordo com um som no ouvido, como de bronze. Deve ter a ver.',
        'Uma mulher de lenço vermelho se aproxima com um papel dobrado nas mãos, gasto de tanto ser aberto e fechado. — Alguém aqui sabe ler? Eu sabia. Esse papel é meu, eu sei que é. Diz o meu nome, eu acho. Alguém sabe o meu nome?'
      ],
      fx: [{ flag: 'l_c_esquecidos' }],
      op: [
        { t: 'Ler o papel para a mulher', ir: 'carta' },
        { t: 'Aceitar a sopa e passar a noite no acampamento', teste: { sv: 'sab', cd: 15, quem: 'todos' }, ok: 'sopa_ok', falha: 'sopa_falha', falhaFx: [{ cond: 'esquecido' }] },
        { t: 'Perguntar ao homem da sopa há quanto tempo ele está ali', ir: 'tempo' },
        { t: 'Não aceitar nada e seguir pela borda da cratera', fim: true }
      ]
    },
    tempo: {
      txt: [
        'O homem pensa muito. Conta nos dedos e se perde. — Uma semana — diz, satisfeito. A mulher do lenço ri baixinho. Atrás dele, a barraca de lona de soldado tem o tecido podre de tanto sol, e o brasão costurado é de uma companhia da Planície que acabou há trinta anos.'
      ],
      op: [
        { t: 'Ler o papel para a mulher', ir: 'carta' },
        { t: 'Ir embora antes de perder a conta do próprio tempo ali', fim: true }
      ]
    },
    carta: {
      txt: [
        'A letra é dela mesma, de antes. Ficou mais torta a cada linha, como se tivesse sido escrita em dias diferentes, cada dia lembrando menos.',
        'Teu nome é Edla. Vieste de Pregaria buscar o teu filho, que subiu a Torre há sete invernos. Ele não está lá em cima. Ele não está em lugar nenhum. Volta para casa. Volta para casa. Vol',
        'Edla olha para {ator} com o rosto aberto, esperando, sem saber ainda se o que vai ouvir é bom ou ruim.'
      ],
      fx: [{ xp: 300 }],
      op: [
        { t: 'Ler tudo para ela, até a última palavra', ir: 'tudo' },
        { t: 'Ler só o nome', ir: 'nome' },
        { t: 'Dizer que o papel está apagado demais e guardá-lo', fx: [{ trevas: 1, em: 'ator' }], ir: 'guardar' }
      ]
    },
    tudo: {
      txt: [
        'Edla escuta de pé. Na palavra filho, o sorriso sai do rosto dela devagar, como água de uma bacia rachada. Ela não chora. Pega o papel de volta, dobra com cuidado e olha para a Torre por muito tempo.',
        '— Eu tinha esquecido que estava triste — diz. — Era melhor? — Ninguém responde. Ela desmonta a barraca naquela tarde, sozinha, e sai pela borda da cratera no rumo de onde o sol se põe, repetindo o próprio nome a cada dez passos.'
      ],
      fx: [{ rep: 'povo', v: 1 }, { trevas: -1, em: 'ator' }, { flag: 'l_esquecidos_edla_foi' }],
      op: [
        { t: 'Acompanhar Edla até a saída da cratera', fim: true },
        { t: 'Ficar e ver se mais alguém tem um papel', fim: true }
      ]
    },
    nome: {
      txt: [
        '— Edla — repete ela, e o rosto inteiro se ilumina. — Edla! É bonito. É meu? — Ela abraça {ator}, o que ninguém mais faz em lugar nenhum do mundo, e sai correndo pelo acampamento contando a todo mundo. Todos ficam felizes por ela. Ninguém lembra o próprio.',
        'À noite ela pergunta de novo. Alguém responde por ela. Amanhã, talvez, ninguém responda.'
      ],
      fx: [{ rep: 'povo', v: 1 }],
      op: [
        { t: 'Escrever o nome dela num pano e amarrar no pulso dela', fim: true },
        { t: 'Guardar o resto da carta para si', fim: true }
      ]
    },
    guardar: {
      txt: [
        'Edla aceita, sem desapontamento nenhum. — Tudo bem — diz. — Amanhã alguém lê. — Ela volta para a barraca e começa a cantar uma canção sem letra, muito bonita, com o papel que não é mais dela fazendo volume no bolso de {ator}.'
      ],
      op: [
        { t: 'Ir embora com o papel', fim: true },
        { t: 'Devolver o papel sem dizer nada', fim: true }
      ]
    },
    sopa_ok: {
      txt: [
        'A sopa é boa. A noite é calma. No meio dela, o som de bronze passa por dentro do sono, longe, como um sino que alguém pensou em tocar e desistiu. De manhã, {voces} lembra{m} de tudo, e isso parece, de repente, uma coisa preciosa e pesada, como carregar ouro.',
        'O homem da sopa acena na despedida. — Voltem quando quiserem. Vocês vieram por um motivo muito bom. Tenho certeza.'
      ],
      fx: [{ descanso: 'longo' }, { xp: 200 }],
      op: [
        { t: 'Ler o papel da mulher do lenço antes de ir', ir: 'carta' },
        { t: 'Partir enquanto ainda lembra{m} por que vieram', fim: true }
      ]
    },
    sopa_falha: {
      txt: [
        'A sopa é boa. A noite é calma. De manhã, alguém de {voces} acorda sem saber por um instante onde está, nem com quem, nem por quê, e o instante demora mais do que devia. Os peregrinos sorriem com muita ternura. — Bem-vindo{s} — dizem. — Fica mais um dia. Ninguém aqui tem pressa.'
      ],
      fx: [{ descanso: 'longo' }],
      op: [
        { t: 'Ir embora agora, mesmo sem lembrar de tudo', fim: true },
        { t: 'Pedir à mulher do lenço que leia o papel dela, para ter o que fazer', ir: 'carta' }
      ]
    }
  }
});
C.chegada('m2_esquecidos', { cena: 'l_esquecidos', uma: 1, se: { flag: 'limiar_aberto' } });
C.rumor({ reg: L_LIMIAR_REGS, txt: 'Na borda da cratera tem um acampamento de peregrinos que vieram de longe e esqueceram para quê. São gentis, cozinham bem e perguntam o nome de quem chega. Quem passa a noite lá volta lembrando um pouco menos.', se: { flag: 'limiar_aberto' }, descobre: 'm2_esquecidos' });
