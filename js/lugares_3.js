/* Crônicas de Vaelmor — lugares do mundo aberto, parte 3: Sahrim.
   Chegadas, rumores e missões dos lugares m2_ de Sahrim (js/mundo_2.js). Prefixo l_.
   Missões: l_m_minas_prata (O Veio que Lembra) e l_m_cisterna (A Escada dos Teimosos). */
'use strict';
C.arquivo('lugares');

/* ---------- Criaturas e coisas de Sahrim ---------- */
C.monstro('l_guarda_tributo', { n: 'Guarda do Tributo', tipo: 'humanoide', nd: '2', ca: 15, pv: 39, m: [2, 2, 1, 0, 1, 0], multi: ['Cimitarra', 'Cimitarra'],
  ac: [{ n: 'Cimitarra', a: 4, d: '1d6+2', t: 'cort' }, { n: 'Besta de Mão', a: 4, d: '1d6+2', t: 'perf', dist: 1 }], ouro: '2d10',
  desc: 'Soldado de Sahrim de capa cor de areia, com uma máscara de prata polida no lugar do rosto, como a do Imperador.' });
C.monstro('l_mineiro_esquecido', { n: 'Mineiro Esquecido', tipo: 'humanoide', nd: '1/2', ca: 12, pv: 22, m: [2, 0, 2, -2, 0, -2],
  ac: [{ n: 'Picareta', a: 4, d: '1d8+2', t: 'perf' }], ouro: '1d6',
  desc: 'Mineiro de Azhar que ficou tempo demais no escuro. Trabalha pelo tato e não lembra o próprio nome.' });
C.item('l_lasca_veio', { n: 'Lasca do Veio que Lembra', k: 'chave', $: 0, desc: 'Uma lasca de prata escura e morna, tirada das Minas de Azhar. Quem encosta o dedo vê, por um instante, a lembrança de outra pessoa.' });
C.item('l_corda_sal', { n: 'Corda dos Salineiros', k: 'chave', $: 0, desc: 'Sessenta braças de corda de palmeira, dura de sal, das Salinas de Tamar. Aguenta um camelo. Aguenta vinte e três pessoas, uma de cada vez.' });
C.item('l_barbante_zubaida', { n: 'Barbante de Zubaida', k: 'acessorio', vantPer: ['historia', 'intuicao'], magico: 1, $: 400,
  desc: 'Vantagem em História e Intuição. Um barbante encardido com vinte e três nós, um para cada vida que alguém guardou no escuro.' });

C.pnj('l_uzair', { n: 'Escrivão Uzair', desc: 'Escrivão da porta do Caravançará das Três Luas. Anota três lembranças de cada viajante. Já pagou ao Tributo os quatro anos em que foi feliz.' });
C.pnj('l_dhafer', { n: 'Dhafer, o caravaneiro', desc: 'Velho caravaneiro que escondeu do Tributo a lembrança da esposa, Amal, por dez anos.' });
C.pnj('l_samira', { n: 'Samira, filha de Dhafer', desc: 'Filha de Dhafer. Conhece todos os poços do caminho do norte.' });
C.pnj('l_faruq', { n: 'Capataz Faruq', desc: 'Capataz das Minas de Azhar. Conta os mineiros com uma corda de nós há trinta anos, e há um mês a conta não fecha.' });
C.pnj('l_idris', { n: 'Idris', desc: 'Mineiro jovem de Azhar. Tocou o veio novo e lembrou que a mãe dele cantava.' });
C.pnj('l_rahima', { n: 'Coletora Rahima', desc: 'Coletora do Tributo que pesa a prata e os mineiros na boca das Minas de Azhar.' });
C.pnj('l_anan', { n: 'Mestra Anan', desc: 'A mais velha dos copistas da torre de barro. Escreve à mão, há sessenta anos, as lembranças que os outros vão pagar.' });
C.pnj('l_leila', { n: 'Leila', desc: 'Moça de véu que dita na torre dos copistas a lembrança de um irmão preso pelo Tributo.' });
C.pnj('l_hamdan', { n: 'Hamdan, o faroleiro', desc: 'Faroleiro Vazio do Farol de Espelho. Manda adiante os recados do Imperador e não lembra de nenhum.' });
C.pnj('l_ilyas', { n: 'Comandante Ilyas', desc: 'Comandante da Cisterna dos Teimosos. Desce a escada todo dia para perguntar quem quer esquecer, e chora dormindo.' });
C.pnj('l_zubaida', { n: 'Zubaida', desc: 'A mais velha dos teimosos da cisterna. Prefere morrer lembrando. Guarda a vida de vinte e dois vizinhos de cela.' });
C.pnj('l_hadla', { n: 'Hadla, a salineira', desc: 'Salineira cega de Tamar. Prometeu andar para o branco e, no dia, parou na borda.' });
C.pnj('l_murad', { n: 'Murad', desc: 'Filho de Hadla. Vendeu adiantado aos embalsamadores o corpo salgado da mãe, e o dinheiro já virou farinha.' });
C.pnj('l_wardah', { n: 'Sitt Wardah', desc: 'Anciã do conselho de Qasr-Velado. Chama de aritmética o que os de fora chamam de crueldade.' });
C.pnj('l_rashid', { n: 'Rashid', desc: 'Rapaz de Qasr-Velado que tirou a pedra branca no sorteio dos Vasos.' });
C.pnj('l_hayat', { n: 'Hayat', desc: 'Moça de véu verde de Qasr-Velado, noiva de Rashid. Gritou o nome dele na praça.' });
C.pnj('l_malika', { n: 'Trinta e Sete', desc: 'Mulher que vendeu o próprio nome, Malika, na Feira dos Nomes. Quem comprou cometeu um crime com ele.' });
C.pnj('l_jawad', { n: 'Jawad Sel', desc: 'Homem rico que compra nomes na Feira dos Nomes para fugir das próprias dívidas e dos próprios crimes.' });

/* ======================================================================
   Caravançará das Três Luas
   ====================================================================== */
C.chegada('m2_caravancara', { cena: 'l_caravancara', uma: 1 });
C.cena('l_caravancara', {
  t: 'O Escrivão da Porta',
  nos: {
    ini: {
      txt: [
        'O Caravançará das Três Luas é um quadrado de muros de barro com uma porta só, alta o bastante para um camelo carregado. Dentro há um pátio com poço, cocheiras, arcadas de sombra e um cheiro de esterco, cardamomo e couro quente. As caravanas chegam do norte pela estrada do Mosteiro do Jejum e descem para o deserto; carroças de prata sobem das Minas de Azhar com guardas sentados em cima da carga.',
        'Na porta, debaixo de um toldo, um escrivão do Império espera com um livro aberto e uma pena de vidro. É Uzair, magro, de turbante cinza e unhas limpas. Ele não pede ouro. Pede lembranças: três de cada viajante, ditas em voz alta, anotadas com data e hora.',
        '— Para conferir na saída — explica, sem levantar os olhos. — Quem sai lembrando mais do que entrou deve a diferença ao Imperador. Quem sai lembrando menos é problema do deserto, não meu.'
      ],
      fx: [{ flag: 'l_c_caravancara' }, { descobre: 'm2_minas_prata' }, { descobre: 'm2_jejum' }],
      op: [
        { t: 'Ditar três lembranças verdadeiras', fx: [{ flag: 'l_caravancara_honesto' }], ir: 'patio' },
        { t: 'Ditar três lembranças inventadas', teste: { per: 'enganacao', cd: 13 }, ok: 'patio', falha: 'desconfia' },
        { t: '[Erudito] Perguntar em que lei está escrita essa conferência', se: { antecedente: 'erudito' }, ir: 'uzair' }
      ]
    },
    desconfia: {
      txt: 'Uzair para a pena no ar. — Uma mãe de olhos de duas cores e um cachorro chamado Cevada. — Ele sopra a tinta. — Anotado. Vou conferir com muita atenção na saída. — E escreve mais uma linha, embaixo, numa letra miúda que vocês não conseguem ler.',
      fx: [{ flag: 'l_caravancara_marcado' }],
      op: [
        { t: 'Entrar no pátio sem responder', ir: 'patio' },
        { t: 'Dizer que o cachorro era muito bom', ir: 'patio' }
      ]
    },
    uzair: {
      txt: [
        'Uzair levanta os olhos pela primeira vez. — Decreto do Tributo, sétimo volume, artigo das portas. — Recita o artigo inteiro sem errar uma vírgula, e depois fica quieto, como quem percebeu que lembra coisas demais para um escrivão.',
        '— Eu mesmo já paguei quatro anos — diz, molhando a pena. — Os anos em que fui feliz. É o que se cobra primeiro, porque pesa mais no frasco. Não sinto falta. Não tenho como sentir. Três lembranças, por favor. As de verdade.'
      ],
      op: [
        { t: 'Ditar as três lembranças verdadeiras', fx: [{ flag: 'l_caravancara_honesto' }], ir: 'patio' },
        { t: 'Deixar uma moeda sobre o livro, sem dizer nada (1 po)', fx: [{ ouro: -1 }, { flag: 'l_caravancara_moeda' }], ir: 'patio' }
      ]
    },
    patio: {
      txt: [
        'No pátio, uma discussão parou tudo. Um velho caravaneiro, Dhafer, está de joelhos diante da mesa de saída, com dois guardas do Tributo de cimitarra na mão. Atrás dele, a caravana espera: doze camelos, três famílias, sal e tâmaras.',
        'O escrivão da saída lê em voz alta: na entrada, há dez anos, Dhafer declarou que não lembrava da esposa, Amal, porque ela tinha sido paga ao Tributo. Hoje, na saída, ele chorou falando dela. — Lembrança escondida — diz o escrivão. — Deve a esposa inteira, e mais um ano de multa.',
        'A filha de Dhafer, Samira, se oferece para pagar no lugar do pai. Dhafer grita que não. Os guardas esperam, entediados. O frasco já está aberto sobre a mesa.'
      ],
      op: [
        { t: 'Pagar a multa em ouro para fecharem o livro (40 po)', se: { ouro: 40 }, mostrar: 'Faltam 40 po.', fx: [{ ouro: -40 }, { rep: 'povo', v: 1 }, { flag: 'l_caravancara_pagou' }], ir: 'pago' },
        { t: 'Convencer o escrivão de que a anotação de dez anos atrás está errada', teste: { per: 'persuasao', cd: 15 }, ok: 'errado', falha: 'guardas' },
        { t: 'Ficar entre os guardas e o velho', ir: 'guardas' },
        { t: 'Deixar a lei seguir o curso dela', ir: 'lei' }
      ]
    },
    pago: {
      txt: [
        'Os guardas contam as moedas duas vezes e guardam sem recibo. O escrivão risca a linha com cuidado, como quem risca um nome de lista de mortos. — Dívida quitada em metal. Fica registrado que a lembrança foi comprada, não guardada. É pior para ele, mas é legal.',
        'Dhafer beija as mãos de {lider}. Samira não beija ninguém: olha para {voces} com uma desconfiança agradecida e diz que, se um dia precisarem de água no deserto, basta dizer o nome do pai dela em qualquer poço do norte.'
      ],
      fx: [{ xp: 120 }],
      op: [
        { t: 'Aceitar o agradecimento e seguir', fim: true },
        { t: 'Perguntar a Samira o que se sabe das Minas de Azhar', ir: 'azhar' }
      ]
    },
    errado: {
      txt: [
        'O escrivão folheia o livro velho, linha por linha, com {ator} apontando datas, pesos e o costume das portas. Em algum momento a dúvida entra nele: a letra da anotação não é a de quem estava de turno, e a data cai num dia de tempestade em que o caravançará ficou fechado.',
        '— Registro com vício — murmura, e fecha o frasco. Ninguém comemora: em Sahrim não se comemora diante de um escrivão. Dhafer só se levanta, devagar, apoiado no braço da filha.'
      ],
      fx: [{ xp: 150 }, { rep: 'povo', v: 1 }, { flag: 'l_caravancara_salvou' }],
      op: [
        { t: 'Ir embora antes que o escrivão pense melhor', fim: true },
        { t: 'Perguntar a Samira o que se sabe das Minas de Azhar', ir: 'azhar' }
      ]
    },
    guardas: {
      txt: [
        'Um guarda empurra {ator} com o cabo da cimitarra. O outro assobia, e das arcadas saem mais dois, de capa cor de areia e máscara de prata polida no lugar do rosto. Os mercadores recolhem as crianças para dentro das cocheiras.',
        '— Interferência na conferência — diz o escrivão, anotando. — Também é lembrança. Também se cobra.'
      ],
      op: [
        { t: 'Lutar contra os guardas do Tributo', luta: { inim: [['l_guarda_tributo', 3]], ok: 'venceu', fuga: 'fugiu' } },
        { t: 'Baixar as armas e pagar o que eles pedirem (60 po)', se: { ouro: 60 }, mostrar: 'Faltam 60 po.', fx: [{ ouro: -60 }], ir: 'pago' },
        { t: 'Recuar e deixar o velho com a lei', ir: 'lei' }
      ]
    },
    venceu: {
      txt: [
        'Os guardas ficam no chão do pátio, as máscaras de prata rachadas. Por baixo, rostos comuns, de gente cansada; um deles ainda tem espinhas. O escrivão da saída não fugiu: está sentado, anotando a luta inteira, com a mão tremendo.',
        'Dhafer e a filha já estão montados. A caravana sai pela porta alta sem conferir nada, e o deserto engole o barulho dos sinos. No livro aberto ficam os nomes de {voces}, ou o que o escrivão entendeu deles.'
      ],
      fx: [{ xp: 100 }, { rep: 'memoria', v: -2 }, { rep: 'povo', v: 1 }, { flag: 'l_caravancara_luta' }],
      op: [
        { t: 'Arrancar a página do livro', fx: [{ flag: 'l_caravancara_pagina' }], fim: true },
        { t: 'Deixar o livro e ir embora', fim: true },
        { t: 'Mandar o escrivão anotar que o velho está quite', fim: true }
      ]
    },
    fugiu: {
      txt: 'Vocês correm pelas arcadas e saem pela porta dos camelos, com os sinos tocando atrás. De longe ainda se ouve o escrivão ditando para si mesmo a descrição de cada um, com uma precisão que dá medo.',
      fx: [{ rep: 'memoria', v: -1 }, { flag: 'l_caravancara_luta' }],
      op: [
        { t: 'Seguir pela estrada sem olhar para trás', fim: true },
        { t: 'Esconder-se nas dunas até a noite', fx: [{ dias: 0.5 }], fim: true }
      ]
    },
    lei: {
      txt: [
        'O escrivão encosta o gargalo do frasco na testa de Dhafer. Dura o tempo de uma oração curta. Depois o velho pisca, olha em volta, olha para a filha e sorri, educado, como se sorri para uma moça que se encontra numa estrada.',
        '— Boa viagem — diz a Samira, e monta no camelo. Ela monta atrás e não diz nada enquanto vocês conseguem ver a caravana. O frasco vai para uma caixa forrada de palha, com uma etiqueta: "Amal, esposa. Bom estado."'
      ],
      fx: [{ rep: 'memoria', v: 1 }],
      op: [
        { t: 'Ir embora calado', fim: true },
        { t: 'Cuspir no chão do pátio', fx: [{ rep: 'memoria', v: -1 }], fim: true },
        { t: 'Perguntar à moça da cocheira o que se sabe das Minas de Azhar', ir: 'azhar' }
      ]
    },
    azhar: {
      txt: [
        'Ela faz o sinal que se faz em Sahrim diante de coisa ruim: a mão sobre os olhos, depois sobre a boca. — Meu primo desceu em Azhar para pagar uma dívida. Subiu dois anos depois sem saber o próprio nome. Dizem que agora sobem mais homens do que descem, e ninguém sabe de onde vêm os que sobram.',
        'Aponta a estrada do leste, onde as carroças de prata deixam sulcos fundos na areia. — E ao norte fica o Mosteiro do Jejum, de onde vêm os noviços magros que carregam as nossas cargas. Lá se paga com a barriga. Aqui, com a cabeça. Tudo é tributo, estrangeiro. Só muda o prato.'
      ],
      op: [
        { t: 'Agradecer e seguir caminho', fim: true },
        { t: 'Desejar boa água no caminho dela', fim: true },
        { t: 'Dar a ela uma ração para a viagem', se: { item: 'racao' }, fx: [{ tira: 'racao' }, { rep: 'povo', v: 1 }], fim: true }
      ]
    }
  }
});

/* ======================================================================
   Minas de Prata de Azhar — chegada e gancho de O Veio que Lembra
   ====================================================================== */
C.missao('l_m_minas_prata', {
  n: 'O Veio que Lembra', tipo: 'secundaria', reg: 'sahrim', nv: 6, grupo: 'qualquer',
  desc: 'Nas Minas de Azhar apareceu um veio de prata que devolve lembranças a quem o toca. A coletora do Tributo vem pesar a prata na lua cheia.',
  etapas: ['Descer às galerias de Azhar com o mineiro Idris e achar o veio que lembra.', 'Sair das minas com a lasca do veio, passando pela coletora do Tributo na boca da mina.', 'Decidir quem fica com a lasca: os mineiros, os copistas da torre de barro ou ninguém.']
});

C.chegada('m2_minas_prata', { cena: 'l_minas_prata', uma: 1 });
C.cena('l_minas_prata', {
  t: 'A Corda de Nós',
  nos: {
    ini: {
      txt: [
        'As Minas de Prata de Azhar começam numa fenda de rocha escura no meio das dunas, com um guindaste de madeira, uma roda de burros e um barracão de capatazes. Não há tochas na entrada. Os mineiros descem no escuro, de mãos dadas, contando os degraus em voz baixa.',
        'O capataz Faruq conta os homens com uma corda de nós: um nó para cada um que desce, um nó desfeito para cada um que sobe. Faz isso há trinta anos. E há um mês a conta não fecha. Todo dia sobem mais homens do que desceram.',
        'Os que sobram ficam sentados em fila ao lado do barracão, magros, pálidos, de unhas gastas até a carne, olhando o sol como quem vê uma coisa nova. Não sabem o próprio nome. Alguns desceram há vinte anos. — Os velhos da torre de barro, a meio dia daqui, vêm buscar alguns para escrever o que eles ainda lembram — diz Faruq. — O Império não sabe. Eu finjo que não sei.'
      ],
      fx: [{ flag: 'l_c_minas_prata' }, { descobre: 'm2_copistas' }],
      op: [
        { t: 'Perguntar a Faruq por que sobem mais do que descem', ir: 'faruq' },
        { t: 'Ir falar com os homens sentados ao sol', ir: 'fila' },
        { t: 'Ir embora antes de pisar na fenda', fim: true }
      ]
    },
    faruq: {
      txt: [
        '— Porque lá embaixo apareceu um veio novo — diz Faruq, baixo. — Prata que brilha sem luz. Quem encosta a mão lembra. Lembra de tudo: do que pagou ao Tributo, do que esqueceu de criança, do que nem era dele. Os esquecidos do fundo encostam no veio, lembram que existe um em cima, e sobem.',
        '— A coletora do Tributo vem na lua cheia pesar a prata. Se ela vir o veio, lacram a mina com cal e cobram de todos nós os anos que voltaram. Inclusive os meus.',
        'Um mineiro jovem, de olhos brilhantes demais, se aproxima. É Idris. — Eu levo vocês até o veio. Eu toquei nele. Lembrei da minha mãe. Ela cantava. Eu não sabia que ela cantava.'
      ],
      op: [
        { t: 'Aceitar descer com Idris até o veio', fx: [{ missao: 'l_m_minas_prata', etapa: 0 }], ir: 'aceitou' },
        { t: 'Dizer a Faruq que isso não é assunto de forasteiro', ir: 'recusa' },
        { t: '[Anão] Perguntar sobre a rocha das galerias', se: { raca: 'anao' }, ir: 'anao' }
      ]
    },
    aceitou: {
      txt: '— Hoje à noite não — diz Idris. — À noite descem os capatazes contar a prata. Amanhã cedo, quando eu bater três vezes na porta do barracão. — Ele aperta a mão de {lider} com força demais, como quem tem medo de esquecer que apertou.',
      op: [
        { t: 'Combinar o sinal com Idris', fim: true },
        { t: 'Avisar Faruq que, se for armadilha, ele desce primeiro', fim: true }
      ]
    },
    recusa: {
      txt: 'Faruq dá de ombros e volta a contar nós. Idris fica olhando para {voces} um tempo, depois volta para a fila dos esquecidos e senta ao lado de um deles, segurando a mão dele, como se a dele fosse a mão que precisa de companhia.',
      op: [
        { t: 'Ir embora', fim: true },
        { t: 'Voltar atrás e dizer a Idris que vão descer', fx: [{ missao: 'l_m_minas_prata', etapa: 0 }], ir: 'aceitou' }
      ]
    },
    anao: {
      txt: 'A rocha das escoras é escura e úmida, e a prata aparece nela em fios finos, ramificados, como raiz. — Isso não se formou — diz {ator}, passando o polegar. — Isso cresceu. — Faruq concorda com a cabeça. — Como unha. E o veio novo aumenta toda semana.',
      op: [
        { t: 'Aceitar descer com Idris até o veio', fx: [{ missao: 'l_m_minas_prata', etapa: 0 }], ir: 'aceitou' },
        { t: 'Ir embora antes que alguém peça', fim: true }
      ]
    },
    fila: {
      txt: [
        'Os esquecidos respondem a tudo com educação e sem pressa. Um deles diz que se chama "o de amarelo", porque foi o que alguém disse dele. Outro conta, com detalhes, um casamento numa cidade de que ninguém aqui ouviu falar, e chora no meio, sem saber por quê.',
        'Um terceiro segura uma lasca de prata escura entre os dedos e não solta. Quando {ator} se aproxima, ele aperta a lasca contra o peito e sussurra um nome. Não é o dele.'
      ],
      op: [
        { t: 'Pedir com jeito para ver a lasca', teste: { per: 'persuasao', cd: 13 }, ok: 'lasca', falha: 'nao_solta' },
        { t: 'Deixar os esquecidos em paz e falar com o capataz', ir: 'faruq' },
        { t: 'Dar água e uma moeda a cada um da fila (5 po)', fx: [{ ouro: -5 }, { rep: 'povo', v: 1 }], ir: 'faruq' }
      ]
    },
    lasca: {
      txt: 'Ele abre a mão. A prata está morna. Quando {ator} encosta o dedo, por um instante vê uma cozinha que nunca viu, sente cheiro de pão de tâmara e ouve uma mulher chamando alguém para dentro. Depois passa. O esquecido sorri: — Agora você também sabe dela. Ela não some de vez.',
      fx: [{ xp: 80 }, { flag: 'l_minas_prata_viu' }],
      op: [
        { t: 'Devolver a lasca e perguntar ao capataz de onde ela veio', ir: 'faruq' },
        { t: 'Fechar a mão do homem sobre a lasca e ir embora', fim: true }
      ]
    },
    nao_solta: {
      txt: 'O esquecido se encolhe, a lasca apertada até o sangue escorrer entre os dedos. Os outros da fila o rodeiam sem uma palavra, como bois em volta de um bezerro. Faruq grita de longe para deixarem os homens quietos.',
      op: [
        { t: 'Pedir desculpas e ir falar com o capataz', ir: 'faruq' },
        { t: 'Recuar e ir embora', fim: true }
      ]
    }
  }
});
C.acao('m2_minas_prata', { t: 'Procurar Idris, o mineiro que tocou o veio', cena: 'l_minas_prata_aceitar', missao: 'l_m_minas_prata', ico: 'fala',
  se: [{ flag: 'l_c_minas_prata' }, { missao: 'l_m_minas_prata', estado: 'nova' }] });
C.cena('l_minas_prata_aceitar', {
  t: 'Três Batidas na Porta',
  nos: {
    ini: {
      txt: 'Idris está sentado na fila dos esquecidos, cantando baixinho uma canção sem palavras. Quando vê {voces}, levanta depressa. — Vocês voltaram. O veio continua lá embaixo, e a lua cheia está chegando. Vão descer comigo?',
      op: [
        { t: 'Aceitar descer com Idris amanhã cedo', fx: [{ missao: 'l_m_minas_prata', etapa: 0 }], fim: true },
        { t: 'Dizer que ainda não é a hora', fim: true }
      ]
    }
  }
});

/* ---------- O Veio que Lembra: a descida ---------- */
C.acao('m2_minas_prata', { t: 'Descer às galerias com Idris', cena: 'l_minas_prata_veio', missao: 'l_m_minas_prata', ico: 'porta', se: { missao: 'l_m_minas_prata', etapa: 0 } });
C.cena('l_minas_prata_veio', {
  t: 'A Galeria sem Luz',
  nos: {
    ini: {
      txt: [
        'Idris bate três vezes na porta do barracão antes do sol. Desce na frente, descalço, com a mão estendida para trás. — Mão na mão. Ninguém solta. Ninguém acende nada. A prata lá embaixo mostra coisas para quem traz luz.',
        'Os degraus são talhados na rocha e úmidos. Depois do centésimo, a escuridão fica tão grossa que parece entrar pelos ouvidos. Depois do ducentésimo, {ator} percebe que não lembra direito por que desceu.'
      ],
      op: [
        { t: 'Descer de mãos dadas, contando os degraus em voz alta', teste: { sv: 'sab', cd: 14, quem: 'todos' }, ok: 'galeria', falha: 'perdidos', falhaFx: [{ dano: '2d6', t: 'psi' }] },
        { t: 'Acender uma lanterna, contra o conselho de Idris', ir: 'luz' },
        { t: '[Anão] Descer na frente, enxergando no escuro', se: { raca: 'anao' }, ir: 'galeria' }
      ]
    },
    perdidos: {
      txt: 'Por um tempo que ninguém sabe medir, vocês ficam parados no escuro, de mãos dadas, sem saber de quem são as mãos. Quem traz de volta é Idris, cantando a canção da mãe, a mesma frase, de novo e de novo, até cada um lembrar o próprio nome.',
      op: [
        { t: 'Seguir a voz de Idris para o fundo', ir: 'galeria' },
        { t: 'Repetir o próprio nome em voz alta e seguir', ir: 'galeria' }
      ]
    },
    luz: {
      txt: 'A chama acende e as paredes respondem. A prata dos veios devolve a luz como espelho, e em cada espelho há um de vocês, um pouco atrasado, um pouco mais ferido. Os reflexos saem da parede. Do chão sobem escaravelhos do tamanho de gatos, atraídos pelo brilho.',
      op: [
        { t: 'Lutar contra o que saiu da prata', luta: { inim: [['reflexo', 2], ['escaravelho', 3]], ok: 'galeria' } },
        { t: 'Apagar a lanterna e descer correndo no escuro', fx: [{ dano: '1d8', t: 'psi', em: 'todos' }], ir: 'galeria' }
      ]
    },
    galeria: {
      txt: [
        'No fundo, a galeria se abre numa câmara baixa. E ali há gente. Dezenas de mineiros esquecidos trabalhando pelo tato, sem pressa, de picareta na mão, alguns com barbas até a cintura. No meio deles corre o veio novo: uma faixa de prata que brilha fraco, sozinha, como lua por trás de nuvem.',
        'Quando vocês entram, as picaretas param. Os esquecidos se viram todos juntos, sem olhos que sirvam para nada, e se põem entre vocês e o veio. Acham que vocês vieram lacrar.'
      ],
      op: [
        { t: 'Explicar aos esquecidos que ninguém veio lacrar o veio', teste: { per: 'persuasao', cd: 15 }, ok: 'veio', falha: 'briga' },
        { t: 'Abrir caminho à força', luta: { inim: [['l_mineiro_esquecido', 5]], ok: 'veio' } },
        { t: '[Bardo] Cantar a canção da mãe de Idris', se: { classe: 'bardo' }, ir: 'veio' }
      ]
    },
    briga: {
      txt: 'Um esquecido levanta a picareta, e os outros levantam junto, como se a mão de um fosse a mão de todos. Idris grita que são amigos. Ninguém lembra o que é amigo.',
      op: [
        { t: 'Lutar no escuro', luta: { inim: [['l_mineiro_esquecido', 5]], ok: 'veio', fuga: 'fuga' } },
        { t: 'Fugir escada acima', ir: 'fuga' }
      ]
    },
    fuga: {
      txt: 'Vocês sobem tropeçando, contando degraus errado, até a luz cinzenta da fenda. Idris ficou lá embaixo. Ao meio-dia ele sobe sozinho, com um corte na testa, e diz que dá para tentar de novo. Diz isso como quem já não tem certeza de ter tentado.',
      op: [
        { t: 'Prometer a Idris que vão voltar', fim: true },
        { t: 'Sentar na boca da mina até o coração acalmar', fim: true }
      ]
    },
    veio: {
      txt: [
        'O veio é morno. Quando {lider} encosta a palma, a câmara some: há uma casa, um quintal, uma voz que chama para o jantar. Não é lembrança de {lider}. É de alguém que desceu aqui há muito tempo e deixou tudo na pedra. Cada um que encosta vê outra coisa. Ninguém consegue tirar a mão logo.',
        'Idris, com uma pedra, parte uma lasca do tamanho de um dedo e estende para {voces}. — Lá em cima vão pesar a gente. Alguém tem que levar isso para fora. Eu não posso: eu sou mineiro, a coletora me conhece.'
      ],
      op: [
        { t: 'Pegar a lasca e subir', fx: [{ item: 'l_lasca_veio' }, { xp: 300 }, { missao: 'l_m_minas_prata', etapa: 1 }], cena: 'l_minas_prata_boca' },
        { t: 'Ficar mais um pouco com a mão no veio', ir: 'lembrar' }
      ]
    },
    lembrar: {
      txt: 'O veio devolve a {ator} uma coisa que {ator.ele} tinha perdido: o rosto exato de alguém, o som exato de uma risada, o nome de um cachorro de infância. Coisa pequena. Pesa como pedra no peito, e é bom que pese.',
      fx: [{ trevas: -1, em: 'escolher' }],
      op: [
        { t: 'Pegar a lasca que Idris oferece e subir', fx: [{ item: 'l_lasca_veio' }, { xp: 300 }, { missao: 'l_m_minas_prata', etapa: 1 }], cena: 'l_minas_prata_boca' },
        { t: 'Agradecer aos esquecidos e pegar a lasca', fx: [{ item: 'l_lasca_veio' }, { xp: 300 }, { missao: 'l_m_minas_prata', etapa: 1 }], cena: 'l_minas_prata_boca' }
      ]
    }
  }
});

/* ---------- O Veio que Lembra: a coletora na boca da mina ---------- */
C.acao('m2_minas_prata', { t: 'Subir pela boca da mina com a lasca', cena: 'l_minas_prata_boca', missao: 'l_m_minas_prata', ico: 'olho',
  se: [{ missao: 'l_m_minas_prata', etapa: 1 }, { item: 'l_lasca_veio' }] });
C.cena('l_minas_prata_boca', {
  t: 'O Peso da Saída',
  nos: {
    ini: {
      txt: [
        'Na boca da mina chegou a lua cheia antes da hora. A coletora Rahima mandou montar uma balança de pratos ao lado da corda de nós, e cada homem que sobe é pesado. Não na balança: num espelho de mão que ela encosta na testa de cada um e olha por um tempo.',
        '— Quem sobe pesado de lembrança paga — diz, sem levantar a voz. Seis guardas de máscara de prata esperam atrás dela. Faruq está de joelhos ao lado da balança, com a corda de nós no colo, e não olha para ninguém.'
      ],
      op: [
        { t: 'Esconder a lasca e passar na fila como mineiro', teste: { per: 'furtividade', cd: 15 }, ok: 'passou', falha: 'pegos' },
        { t: 'Entregar a lasca à coletora', ir: 'entregou' },
        { t: 'Atacar os guardas antes que o espelho chegue', luta: { inim: [['l_guarda_tributo', 4]], ok: 'passou_luta' } },
        { t: '[Nobre] Exigir passagem com a autoridade de quem nasceu em casa grande', se: { antecedente: 'nobre' }, teste: { per: 'intimidacao', cd: 14 }, ok: 'passou', falha: 'pegos' }
      ]
    },
    pegos: {
      txt: 'O espelho de Rahima encosta na testa de {ator} e ela sorri pela primeira vez. — Este aqui está cheio de coisa que não é dele. — Os guardas desembainham. Lá embaixo, na fenda, alguém começa a cantar a canção da mãe de Idris.',
      op: [
        { t: 'Lutar para sair', luta: { inim: [['l_guarda_tributo', 4]], ok: 'passou_luta' } },
        { t: 'Entregar a lasca e acabar com isso', ir: 'entregou' }
      ]
    },
    passou: {
      txt: 'O espelho passa pela testa de {voces} sem demorar, e Rahima acena para o próximo. A lasca, escondida, esquenta contra a pele como bicho vivo. Lá fora, longe da balança, Idris espera atrás de uma duna e pergunta, sem voz, só com a boca: — E agora? Quem fica com ela?',
      fx: [{ missao: 'l_m_minas_prata', etapa: 2 }],
      op: [
        { t: 'Decidir agora o destino da lasca', cena: 'l_minas_prata_destino' },
        { t: 'Dizer a Idris que vão pensar no caminho', fim: true }
      ]
    },
    passou_luta: {
      txt: 'A balança tombou, os pratos rolaram pela areia, e Rahima fugiu num camelo gritando nomes que vai lembrar de cobrar. Os mineiros que esperavam a pesagem se espalham pelas dunas. Faruq continua de joelhos, desfazendo os nós da corda um por um, como quem reza.',
      fx: [{ missao: 'l_m_minas_prata', etapa: 2 }, { rep: 'memoria', v: -2 }],
      op: [
        { t: 'Decidir agora o destino da lasca', cena: 'l_minas_prata_destino' },
        { t: 'Sair dali antes que a coletora volte com mais gente', fim: true }
      ]
    },
    entregou: {
      txt: [
        'Rahima segura a lasca contra a luz e não vê nada, porque não encosta a pele. Guarda numa caixa de chumbo. — Lealdade se paga — diz, e conta sessenta peças na mão de {lider}. Na mesma tarde, carroças de cal descem a estrada. Ao anoitecer a fenda está fechada, e a cal ainda fumega.',
        'Idris não diz nada. Fica sentado na fila dos esquecidos, cantando a canção da mãe cada vez mais devagar, até esquecer a melodia.'
      ],
      fx: [{ tira: 'l_lasca_veio' }, { ouro: 60 }, { rep: 'memoria', v: 2 }, { rep: 'povo', v: -2 }, { trevas: 1, em: 'lider' }, { missao: 'l_m_minas_prata', fim: 'falhou' }],
      op: [
        { t: 'Contar as moedas', fim: true },
        { t: 'Ir embora sem olhar para Idris', fim: true }
      ]
    }
  }
});

/* ---------- O Veio que Lembra: o destino da lasca ---------- */
C.acao('m2_minas_prata', { t: 'Decidir o que fazer com a lasca do veio', cena: 'l_minas_prata_destino', missao: 'l_m_minas_prata', ico: 'mao', se: { missao: 'l_m_minas_prata', etapa: 2 } });
C.acao('m2_copistas', { t: 'Entregar a lasca do veio aos copistas', cena: 'l_minas_prata_torre', missao: 'l_m_minas_prata', ico: 'mao',
  se: [{ missao: 'l_m_minas_prata', etapa: 2 }, { item: 'l_lasca_veio' }] });
C.cena('l_minas_prata_destino', {
  t: 'Quem Fica com a Lasca',
  nos: {
    ini: {
      txt: [
        'A lasca está morna na palma de {lider}. Idris conta nos dedos as escolhas, como quem conta camelos. — Os mineiros: a gente passa de mão em mão, de noite, e cada um lembra de alguma coisa antes de esquecer de novo. Vão descobrir, e vão mandar fogo. Os velhos da torre de barro: eles sabem ler lembrança em pedra e passar para o papel, e o papel eles escondem bem. Ou ninguém: a gente quebra, joga no vento, e acabou.',
        '— Ou vocês ficam com ela — diz por último, mais baixo. — Também é uma escolha.'
      ],
      op: [
        { t: 'Dar a lasca a Idris e aos mineiros', ir: 'mineiros' },
        { t: 'Levar a lasca à Torre dos Copistas', ir: 'levar' },
        { t: 'Quebrar a lasca em pó e jogar no vento', ir: 'quebrar' },
        { t: 'Guardar a lasca', ir: 'guardar' }
      ]
    },
    mineiros: {
      txt: [
        'Naquela noite, atrás do barracão, os mineiros fazem fila de novo, desta vez de mãos estendidas. Cada um segura a lasca o tempo de três respirações. Um lembra de uma filha. Outro, de uma dívida. Outro, de que nunca quis ser mineiro e vai embora pela duna antes do amanhecer.',
        'Faruq vê tudo e desfaz um nó da corda para cada um que vai embora. — Vão mandar fogo — diz. — Mas não hoje.'
      ],
      fx: [{ tira: 'l_lasca_veio' }, { xp: 600 }, { rep: 'povo', v: 2 }, { rep: 'memoria', v: -1 }, { flag: 'l_minas_prata_mineiros' }, { missao: 'l_m_minas_prata', fim: 'concluida' }],
      op: [
        { t: 'Ficar para ver a fila inteira', fim: true },
        { t: 'Partir antes do amanhecer, com os que vão embora', fim: true }
      ]
    },
    levar: {
      txt: 'Idris concorda com a cabeça e desenha na areia o caminho da torre de barro, devagar, duas vezes, para {voces} decorarem. — Lá eles vão saber o que fazer. Eles sempre souberam. A gente é que esquece de perguntar.',
      fx: [{ flag: 'l_minas_prata_levar' }, { descobre: 'm2_copistas' }],
      op: [
        { t: 'Partir para a Torre dos Copistas', fim: true },
        { t: 'Apagar o desenho da areia antes de partir', fim: true }
      ]
    },
    quebrar: {
      txt: 'A prata não quebra fácil. É preciso uma pedra, depois outra, depois o martelo de Faruq. Quando enfim vira pó, o vento leva para o deserto, e por um instante a duna inteira cheira a pão de tâmara. Idris chora sem barulho. — Foi para todo mundo — diz. — Um pouco para cada grão de areia.',
      fx: [{ tira: 'l_lasca_veio' }, { xp: 450 }, { rep: 'povo', v: 1 }, { missao: 'l_m_minas_prata', fim: 'concluida' }],
      op: [
        { t: 'Ficar até o cheiro passar', fim: true },
        { t: 'Ir embora e não contar a ninguém', fim: true }
      ]
    },
    guardar: {
      txt: 'Idris olha a lasca sumir na bolsa de {lider} e não protesta. — Então ela vai viajar — diz. — Talvez seja bom. Lembrança que viaja vê coisas. — De noite, quem dorme perto da bolsa sonha com casas que nunca viu.',
      fx: [{ xp: 450 }, { flag: 'l_minas_prata_guardou' }, { missao: 'l_m_minas_prata', fim: 'concluida' }],
      op: [
        { t: 'Prometer a Idris que a lasca será bem cuidada', fim: true },
        { t: 'Partir sem prometer nada', fim: true }
      ]
    }
  }
});
C.cena('l_minas_prata_torre', {
  t: 'A Pedra e o Papel',
  nos: {
    ini: {
      txt: [
        'Mestra Anan segura a lasca com um pano, sem encostar a pele, e a põe numa tigela de água limpa. Depois chama os três copistas mais velhos. Eles se revezam: um encosta o dedo, conta em voz baixa o que vê, e os outros dois escrevem, cada um numa página, para conferir depois.',
        '— Há trinta e uma vidas aqui dentro — diz Anan, ao fim da noite. — Mineiros. Uma cantora. Um menino que caiu do guindaste. Agora estão no papel, e o papel nós escondemos melhor que a prata. — Ela tira de uma caixa um espelho pequeno, de prata velha, e o entrega a {lider}. — Este não come ninguém. Este só mostra direito.'
      ],
      fx: [{ tira: 'l_lasca_veio' }, { item: 'espelho_bolso' }, { xp: 600 }, { rep: 'povo', v: 1 }, { flag: 'l_minas_prata_copistas' }, { missao: 'l_m_minas_prata', fim: 'concluida' }],
      op: [
        { t: 'Agradecer e deixar os copistas trabalhando', fim: true },
        { t: 'Pedir que escrevam também o nome de Idris', fim: true }
      ]
    }
  }
});

/* ======================================================================
   Torre dos Copistas
   ====================================================================== */
C.chegada('m2_copistas', { cena: 'l_copistas', uma: 1 });
C.cena('l_copistas', {
  t: 'Os Que Escrevem',
  nos: {
    ini: {
      txt: [
        'De fora, a Torre dos Copistas é uma ruína de barro cozido, com as janelas emparedadas e a areia subindo até a metade da porta. Mas a areia da porta foi varrida há pouco, e no chão há pegadas de sandália, muitas, pequenas e arrastadas, de gente velha.',
        'Lá dentro, à luz de lamparinas de sebo, vinte velhos escrevem sem parar em mesas compridas. Ao lado de cada mesa há um banquinho, e em cada banquinho alguém fala baixinho enquanto o velho escreve. Uma mulher descreve o rosto do marido. Um homem conta o caminho da casa onde nasceu. Amanhã eles pagam o tributo. Hoje deixam a lembrança aqui, no papel, antes que o frasco a leve.',
        'A mais velha, Mestra Anan, não levanta a pena. — Escrever lembrança é roubar do Tributo. Nós roubamos há quatrocentos anos, e ninguém nos achou, porque quem vem aqui paga o tributo no dia seguinte e esquece o caminho. — Num dos banquinhos, uma moça de véu, Leila, dita a lembrança de um irmão. Quando ouve as vozes de {voces}, ela se cala e olha para a porta. Duas vezes. Depois volta a ditar, mais depressa.'
      ],
      fx: [{ flag: 'l_c_copistas' }],
      op: [
        { t: '[Intuição] Observar a moça de véu', teste: { per: 'intuicao', cd: 14 }, ok: 'leila', falha: 'apito' },
        { t: 'Ditar uma lembrança sua num dos banquinhos', fx: [{ trevas: -1, em: 'escolher' }, { xp: 50 }], ir: 'apito' },
        { t: 'Agradecer em silêncio e ir embora', fim: true }
      ]
    },
    leila: {
      txt: [
        'Leila tem tinta nos dedos, e não é tinta de escrever: é a tinta azul dos selos dos escrivães do Tributo. Debaixo do banquinho dela há um apito de osso. {ator} percebe antes de todo mundo e, por um instante, só {ator} sabe.',
        'Ela percebe que foi percebida. Fala quase sem voz: — Eles estão com o meu irmão. Se eu apitar, soltam ele. Se eu não apitar, ele paga a vida inteira amanhã. Eu vim aqui ditar ele primeiro, para ele ficar em algum lugar. Depois eu ia apitar.'
      ],
      op: [
        { t: 'Pegar o apito e quebrar', ir: 'quebrou' },
        { t: 'Deixar Leila apitar e se preparar para os guardas', ir: 'apito' },
        { t: 'Contar tudo a Mestra Anan e deixar que ela decida', ir: 'anan' }
      ]
    },
    quebrou: {
      txt: [
        'O osso estala entre os dedos de {ator}. Leila não grita. Encosta a testa na mesa do copista e fica assim muito tempo, enquanto o velho termina a página do irmão dela com uma letra cuidadosa, mais bonita que as outras.',
        '— Ele vai ficar aqui — diz Anan, e costura o caderno. — Inteiro. Amanhã ele não vai saber disso. Você vai.'
      ],
      fx: [{ xp: 150 }, { rep: 'povo', v: 1 }, { flag: 'l_copistas_apito' }],
      op: [
        { t: 'Ficar ao lado de Leila até ela levantar a cabeça', fim: true },
        { t: 'Dizer a ela que escolheu o que dava para escolher', fim: true }
      ]
    },
    anan: {
      txt: [
        'Anan ouve tudo sem parar de escrever. Depois pousa a pena, pela primeira vez no dia, e põe a mão no ombro de Leila. — Apita amanhã, minha filha. Ao meio-dia. Hoje à noite a torre muda de lugar.',
        'Os velhos começam a costurar os cadernos e a amarrar as mesas. Fazem isso com uma calma de quem já fez muitas vezes. Leila chora de rosto descoberto, o que em Sahrim dá multa. Ninguém multa.'
      ],
      fx: [{ xp: 200 }, { rep: 'povo', v: 1 }, { flag: 'l_copistas_mudou' }],
      op: [
        { t: 'Ajudar a carregar os cadernos pela noite', fim: true },
        { t: 'Ir embora antes do meio-dia', fim: true }
      ]
    },
    apito: {
      txt: [
        'O apito soa curto e agudo, e lá fora alguém responde. Pela fresta da porta: cinco guardas do Tributo de máscara de prata subindo a duna, e um escrivão atrás com uma caixa de frascos vazios. Os velhos não correm. Continuam escrevendo, mais rápido, como quem quer terminar a última página.',
        'Anan, para {voces}: — Há uma saída pela cisterna dos fundos. Vocês podem ir. Ou podem ficar. Nenhuma das duas coisas é obrigação.'
      ],
      op: [
        { t: 'Defender a porta da torre', luta: { inim: [['l_guarda_tributo', 4]], ok: 'defendida', fuga: 'saida' } },
        { t: 'Esconder os velhos e os cadernos no porão e mentir aos guardas', teste: { per: 'enganacao', cd: 15 }, ok: 'escondidos', falha: 'saida' },
        { t: 'Sair pela cisterna dos fundos', ir: 'saida' },
        { t: 'Entregar a torre aos guardas em troca de recompensa', ir: 'entregue' }
      ]
    },
    defendida: {
      txt: [
        'Os guardas rolam duna abaixo, e o escrivão larga a caixa de frascos e corre. Os velhos terminam as páginas do dia, costuram os cadernos e começam, sem pressa, a encaixotar a torre inteira. — Vamos para outro lugar — diz Anan. — Sempre vamos. Já tivemos vinte torres.',
        'Anan entrega a {lider} um caderno fino, com uma página só escrita: o nome de cada um de {voces}, e o que disseram ao entrar.'
      ],
      fx: [{ xp: 250 }, { rep: 'povo', v: 2 }, { rep: 'memoria', v: -2 }, { flag: 'l_copistas_defendida' }],
      op: [
        { t: 'Ajudar a encaixotar os cadernos', fim: true },
        { t: 'Guardar o caderno fino e partir pela duna', fim: true }
      ]
    },
    escondidos: {
      txt: [
        'Quando os guardas entram, encontram uma ruína: mesas viradas, areia, lamparinas apagadas, e {voces} acampados num canto, fingindo surpresa. {ator} conta uma história comprida e chata sobre camelos perdidos. Os guardas reviram tudo, não acham o alçapão debaixo da areia e vão embora xingando Leila.',
        'Dos fundos sobe, abafado, o barulho de vinte penas que não pararam de escrever.'
      ],
      fx: [{ xp: 200 }, { rep: 'povo', v: 1 }, { flag: 'l_copistas_salva' }],
      op: [
        { t: 'Abrir o alçapão e avisar que o perigo passou', fim: true },
        { t: 'Ir embora sem abrir, para não saber o caminho', fim: true }
      ]
    },
    saida: {
      txt: 'Vocês saem pela cisterna dos fundos e sobem uma duna mais adiante. De longe, veem a fumaça. Fumaça de barro não sobe assim: aquela é de papel, muito papel, e o vento a leva para o deserto em folhas pretas que ainda brilham nas bordas.',
      fx: [{ flag: 'l_copistas_queimada' }],
      op: [
        { t: 'Seguir sem olhar para trás', fim: true },
        { t: 'Rezar pelos velhos, do jeito que souber', fim: true }
      ]
    },
    entregue: {
      txt: [
        'O escrivão conta cem peças na mão de {lider} e anota os nomes de {voces} na coluna dos colaboradores, com letra caprichada. Os velhos saem em fila, de mãos amarradas, sem largar as penas. Anan passa por último e não olha para ninguém.',
        'Os cadernos são empilhados no pátio, regados com óleo e acesos. Quatrocentos anos queimam em uma tarde.'
      ],
      fx: [{ ouro: 100 }, { trevas: 2, em: 'lider' }, { rep: 'memoria', v: 2 }, { rep: 'povo', v: -2 }, { flag: 'l_copistas_entregue' }],
      op: [
        { t: 'Contar as moedas', fim: true },
        { t: 'Não olhar para Anan quando ela passar', fim: true }
      ]
    }
  }
});

/* ======================================================================
   Farol de Espelho
   ====================================================================== */
C.chegada('m2_farol_espelho', { cena: 'l_farol_espelho', uma: 1 });
C.cena('l_farol_espelho', {
  t: 'A Luz que Fala',
  nos: {
    ini: {
      txt: [
        'O Farol de Espelho fica numa ponta de rocha branca sobre um mar parado, verde de tão raso. No alto da torre, um espelho de prata do tamanho de uma porta gira sobre um eixo de bronze. De dia ele pisca: três luzes curtas, uma longa. Muito longe, no horizonte, outra torre pisca de volta.',
        'O faroleiro, Hamdan, é um velho de túnica limpa e olhos claros de Vazio. Recebe {voces} com chá de hortelã e a gentileza de quem não guarda rancor de nada, porque não guarda nada. Escreve tudo numa lousa: o próprio nome, o nome da torre, as horas. Os recados que chegam pela luz ele copia, manda adiante e apaga. Ao meio-dia não lembra de nenhum.',
        '— Meu ajudante caiu da escada ontem — diz, apontando um monte de terra fresca atrás da torre. — Acho que era meu ajudante. Está escrito que era. Preciso de mãos para girar o espelho. O recado de hoje é comprido.'
      ],
      fx: [{ flag: 'l_c_farol_espelho' }],
      op: [
        { t: 'Subir e girar o espelho para ele', ir: 'torre' },
        { t: 'Enterrar direito o ajudante antes de qualquer coisa', fx: [{ rep: 'igreja', v: 1 }, { xp: 25 }], ir: 'torre' },
        { t: 'Dizer que não é trabalho de forasteiro e ir embora', fim: true }
      ]
    },
    torre: {
      txt: [
        'No alto, o vento é quente e o espelho queima as mãos. Hamdan lê a luz que chega da torre do oeste, letra por letra, e escreve na lousa com giz: "À Cisterna dos Teimosos. Ordem do Sem Rosto. Na lua cheia, recolham a escada para sempre. Os que não pagaram ficam."',
        '— Recolher a escada — repete Hamdan, satisfeito com a própria caligrafia. — Que palavras bonitas. Agora girem, por favor: três curtas, uma longa, e as letras da lousa.'
      ],
      extra: [{ se: { flag: 'l_c_cisterna' }, txt: 'Vocês já olharam para dentro daquela cisterna. Sabem quantas pessoas estão lá embaixo, e quanto tempo se leva para morrer de sede no escuro.' }],
      op: [
        { t: 'Mandar o recado como está escrito', ir: 'enviado' },
        { t: 'Trocar as letras do recado antes de mandar', teste: { per: 'historia', cd: 14 }, ok: 'trocado', falha: 'errado' },
        { t: 'Virar o espelho contra a pedra e quebrar a prata', ir: 'quebrar' }
      ]
    },
    enviado: {
      txt: 'A torre do leste pisca de volta: recebido. Hamdan apaga a lousa com a manga, devagar, e serve mais chá. — Que dia bonito — diz. — Aconteceu alguma coisa hoje?',
      fx: [{ rep: 'memoria', v: 1 }, { xp: 100 }],
      op: [
        { t: 'Dizer que não aconteceu nada', fim: true },
        { t: 'Escrever na lousa dele o que vocês fizeram, para ele ler amanhã', fx: [{ flag: 'l_farol_lousa' }], fim: true }
      ]
    },
    trocado: {
      txt: [
        '{ator} entende o código em poucas tentativas: as luzes longas separam as palavras, as curtas contam as letras. "Recolham a escada para sempre" vira "Desçam a escada com pão e água". A torre do leste pisca de volta: recebido.',
        'Hamdan lê o recado novo na lousa sem notar a diferença e acha as palavras ainda mais bonitas. Em algum lugar, um comandante vai receber uma ordem estranha e cumprir, porque ordem do Sem Rosto não se pergunta.'
      ],
      fx: [{ xp: 200 }, { rep: 'povo', v: 1 }, { flag: 'l_farol_trocado' }],
      op: [
        { t: 'Apagar a lousa antes que alguém confira', fim: true },
        { t: 'Agradecer o chá e descer', fim: true }
      ]
    },
    errado: {
      txt: 'As luzes saem tortas. A torre do leste pisca de volta uma pergunta, e outra, e depois um recado curto, que Hamdan copia feliz: "Torre da costa: aguardar inspeção." Ele não sabe o que é uma inspeção. Vai saber quando chegar.',
      fx: [{ flag: 'l_farol_errado' }],
      op: [
        { t: 'Descer antes que respondam de novo', fim: true },
        { t: 'Deixar umas moedas para Hamdan, por via das dúvidas (5 po)', fx: [{ ouro: -5 }], fim: true }
      ]
    },
    quebrar: {
      txt: 'O primeiro golpe trinca a prata de ponta a ponta. Do risco escorre luz, e a luz toma forma: uma figura alta de vidro e reflexo, o guardião que o Imperador põe dentro de cada espelho grande. Hamdan, no pé da escada, bate palmas como numa festa.',
      op: [
        { t: 'Lutar contra a sentinela do espelho', luta: { inim: [['sentinela_vidro', 1]], ok: 'quebrado' } },
        { t: 'Parar antes do segundo golpe e mandar o recado', ir: 'enviado' }
      ]
    },
    quebrado: {
      txt: [
        'O espelho cai em mil pedaços na rocha, e a luz para de falar. Por semanas, as ordens do Sem Rosto vão andar a cavalo, devagar, como as de qualquer rei.',
        'Hamdan varre os cacos com cuidado, sorrindo. — Ficou mais escuro aqui em cima — diz. — Gosto mais assim. Amanhã eu não vou lembrar por quê, mas hoje eu gosto.'
      ],
      fx: [{ xp: 300 }, { rep: 'memoria', v: -2 }, { flag: 'l_farol_quebrado' }],
      op: [
        { t: 'Ajudar a varrer os cacos', fim: true },
        { t: 'Descer antes que alguém venha ver por que a luz parou', fim: true }
      ]
    }
  }
});

/* ======================================================================
   Cisterna dos Teimosos — chegada e A Escada dos Teimosos
   ====================================================================== */
C.missao('l_m_cisterna', {
  n: 'A Escada dos Teimosos', tipo: 'secundaria', reg: 'sahrim', nv: 7, grupo: 'qualquer',
  desc: 'Vinte e três pessoas se recusam a pagar o tributo no fundo de uma cisterna seca. A velha Zubaida diz que saem todos ou nenhum.',
  etapas: ['Descer à Cisterna dos Teimosos e ouvir a velha Zubaida.', 'Conseguir corda com os salineiros das Salinas de Tamar.', 'Voltar à cisterna numa noite sem lua e tirar os vinte e três.', 'Levar os teimosos até as Salinas de Tamar, longe dos guardas.']
});

C.chegada('m2_cisterna', { cena: 'l_cisterna', uma: 1 });
C.cena('l_cisterna', {
  t: 'Quem Quer Esquecer?',
  nos: {
    ini: {
      txt: [
        'A Cisterna dos Teimosos é um buraco redondo no chão de pedra, largo como uma eira, com uma mureta baixa, um toldo para os guardas e uma escada de madeira comprida deitada ao lado. Do fundo sobe um cheiro de gente, de suor velho e de urina, e um murmúrio contínuo, como de reza.',
        'De manhã, os guardas descem a escada até a metade, e o comandante, Ilyas, pergunta para o escuro a mesma coisa de todos os dias: — Quem quer esquecer para sair? — Ninguém responde. Ele recolhe a escada. Faz isso há onze anos.',
        'Lá embaixo, o murmúrio não é reza. São vinte e três pessoas contando umas às outras, em voz baixa, a vida umas das outras, para não esquecer. Cada uma guarda a vida do vizinho. — As ordens chegam pelo Farol de Espelho, na costa — diz Ilyas, sem que ninguém pergunte. — Faz um mês que não chega nenhuma. Isso me tira o sono.'
      ],
      fx: [{ flag: 'l_c_cisterna' }, { descobre: 'm2_farol_espelho' }],
      op: [
        { t: 'Pedir ao comandante para descer e falar com os presos', ir: 'ilyas' },
        { t: 'Jogar pão lá embaixo', se: { item: 'racao' }, fx: [{ tira: 'racao' }, { rep: 'povo', v: 1 }], ir: 'pao' },
        { t: 'Perguntar a Ilyas por que eles não aceitam esquecer', ir: 'ilyas' },
        { t: 'Ir embora; isso não é da conta de ninguém', fim: true }
      ]
    },
    pao: {
      txt: 'A comida cai no escuro e ninguém briga por ela. Dá para ouvir dividirem, pedaço por pedaço, dizendo em voz alta o nome de quem recebe. — Isso — diz Ilyas, sem olhar para {voces} — não é proibido. Ninguém pensou em proibir.',
      op: [
        { t: 'Pedir para descer', ir: 'ilyas' },
        { t: 'Ir embora', fim: true }
      ]
    },
    ilyas: {
      txt: [
        'Ilyas é um homem largo e cansado, com a máscara de prata pendurada no cinto em vez de no rosto. — Não aceitam porque aceitar é pagar tudo. Eles devem o tributo de dez, vinte anos. Pagar tudo de uma vez é sair daqui sem nome, sem mãe, sem saber andar direito. A velha Zubaida diz que prefere morrer lembrando.',
        'Ele olha para o fundo. — E eu desço a escada todo dia para perguntar. Também já não lembro por que ainda pergunto. Se quiserem descer, desçam. Subir é outra conversa: lá embaixo a escada é minha.'
      ],
      op: [
        { t: 'Descer pela escada para ouvir Zubaida', fx: [{ missao: 'l_m_cisterna', etapa: 0 }], ir: 'fundo' },
        { t: 'Agradecer e ir embora', fim: true },
        { t: 'Perguntar a Ilyas se ele chora dormindo', ir: 'choro' }
      ]
    },
    choro: {
      txt: 'Ilyas fica vermelho, depois branco. — Quem disse? — Ninguém disse. Ele olha para o fundo da cisterna, de onde sobe, por um instante, uma risada velha de mulher. — Ela ouve tudo — murmura. — Do fundo, ouve tudo. Desçam, se quiserem. Ela vai gostar de visita.',
      op: [
        { t: 'Descer pela escada', fx: [{ missao: 'l_m_cisterna', etapa: 0 }], ir: 'fundo' },
        { t: 'Ir embora deixando o comandante com a vergonha dele', fim: true }
      ]
    },
    fundo: {
      txt: [
        'O fundo é escuro e úmido. Os presos se afastam da escada, mas não da luz. Zubaida é uma mulher pequena, de cabelo branco amarrado com barbante, que segura a mão de um homem cego enquanto conta o casamento dele com detalhes que ele não lembra mais. Quando termina, vira para {voces}.',
        '— Ninguém desce aqui para conversar. Então vieram para outra coisa. Se é para tirar a gente daqui, são os vinte e três ou nenhum. Precisamos de corda, de uma noite sem lua e de um comandante que durma. A corda, os salineiros de Tamar têm, a meio dia daqui. O comandante, eu não sei. Ele chora dormindo.'
      ],
      fx: [{ missao: 'l_m_cisterna', etapa: 1 }],
      op: [
        { t: 'Prometer tirar os vinte e três', fx: [{ flag: 'l_cisterna_promessa' }], ir: 'subir' },
        { t: 'Dizer que vão pensar', ir: 'subir' },
        { t: '[Clérigo] Rezar com eles antes de subir', se: { classe: 'clerigo' }, fx: [{ rep: 'igreja', v: 1 }], ir: 'subir' }
      ]
    },
    subir: {
      txt: 'Ilyas segura a escada enquanto {voces} sobem, e ajuda o último a passar a mureta. Não pergunta o que conversaram. — Eu não pergunto — diz. — Pergunto uma coisa só, uma vez por dia. É o que me cabe.',
      op: [
        { t: 'Partir para as Salinas de Tamar atrás de corda', fim: true },
        { t: 'Olhar mais um pouco para o comandante antes de ir', fim: true }
      ]
    }
  }
});
C.acao('m2_cisterna', { t: 'Pedir ao comandante Ilyas para descer à cisterna', cena: 'l_cisterna_aceitar', missao: 'l_m_cisterna', ico: 'porta',
  se: [{ flag: 'l_c_cisterna' }, { missao: 'l_m_cisterna', estado: 'nova' }] });
C.cena('l_cisterna_aceitar', {
  t: 'A Escada até a Metade',
  nos: {
    ini: {
      txt: 'Ilyas está sentado na mureta, com a escada deitada ao lado. — Querem descer? — pergunta, como quem pergunta a hora. — Desçam. Lá embaixo alguém sempre está acordado.',
      op: [
        { t: 'Descer e ouvir Zubaida', fx: [{ missao: 'l_m_cisterna', etapa: 0 }], cena: 'l_cisterna.fundo' },
        { t: 'Dizer que hoje não', fim: true }
      ]
    }
  }
});

C.acao('m2_salinas', { t: 'Pedir corda aos salineiros para a cisterna', cena: 'l_cisterna_corda', missao: 'l_m_cisterna', ico: 'fala', se: { missao: 'l_m_cisterna', etapa: 1 } });
C.cena('l_cisterna_corda', {
  t: 'Sessenta Braças de Sal',
  nos: {
    ini: {
      txt: [
        'O chefe das lagoas de Tamar é um homem cego chamado Mestre Sabir, que mede o mundo pela ponta da vara. Escuta o pedido de {voces} de cabeça baixa. — Corda nós temos. Corda de palmeira, dura de sal, que aguenta um camelo. Para quê?',
        'Quando ouve a palavra cisterna, a vara para. — Meu cunhado está lá. Faz nove anos. Ele contava as estrelas para mim quando eu ainda via. — Os salineiros em volta param de puxar o sal e esperam.'
      ],
      op: [
        { t: 'Pagar pela corda (25 po)', se: { ouro: 25 }, mostrar: 'Faltam 25 po.', fx: [{ ouro: -25 }], ir: 'corda' },
        { t: 'Contar a Sabir o que Zubaida disse e pedir a corda por ela', teste: { per: 'persuasao', cd: 14 }, ok: 'corda', falha: 'preco' },
        { t: 'Perguntar o que Tamar aceita em troca, além de ouro', ir: 'preco' },
        { t: 'Lembrar a Sabir o que fizeram por Hadla', se: { flag: 'l_salinas_hadla_casa' }, ir: 'corda' }
      ]
    },
    preco: {
      txt: '— Conversa bonita não puxa sal — diz Sabir. — E se o Império souber que a corda era de Tamar, quem paga é Tamar. Vinte e cinco peças, e a corda nunca foi nossa. Ou braço: dois dias puxando sal comigo, e a corda é de quem puxou.',
      op: [
        { t: 'Pagar as vinte e cinco peças', se: { ouro: 25 }, mostrar: 'Faltam 25 po.', fx: [{ ouro: -25 }], ir: 'corda' },
        { t: 'Puxar sal por dois dias', fx: [{ dias: 2 }, { dano: '1d6', t: 'cont', em: 'todos' }], ir: 'corda' },
        { t: 'Ir embora sem corda', fim: true }
      ]
    },
    corda: {
      txt: 'Sabir manda trazer um rolo de corda tão grande que dois salineiros carregam juntos. Antes de entregar, passa a mão por toda a extensão, devagar, procurando nós fracos. — Sessenta braças. Diz ao meu cunhado que eu ainda lembro de duas estrelas. Ele sabe quais.',
      fx: [{ item: 'l_corda_sal' }, { missao: 'l_m_cisterna', etapa: 2 }],
      op: [
        { t: 'Prometer levar o recado', fim: true },
        { t: 'Perguntar quais estrelas', fim: true }
      ]
    }
  }
});

C.acao('m2_cisterna', { t: 'Voltar à cisterna numa noite sem lua', cena: 'l_cisterna_noite', missao: 'l_m_cisterna', ico: 'luta',
  se: [{ missao: 'l_m_cisterna', etapa: 2 }, { item: 'l_corda_sal' }] });
C.cena('l_cisterna_noite', {
  t: 'A Noite sem Lua',
  nos: {
    ini: {
      txt: [
        'A noite sem lua em Sahrim é preta de verdade. As estrelas parecem mais perto, e a areia ainda devolve o calor do dia. Na mureta da cisterna, três guardas dormem sentados sob o toldo. Ilyas está deitado numa esteira, um pouco afastado, e chora dormindo, como Zubaida disse.',
        'Do fundo não sobe murmúrio nenhum. Eles estão esperando.'
      ],
      op: [
        { t: 'Baixar a corda em silêncio, sem acordar ninguém', teste: { per: 'furtividade', cd: 15, quem: 'grupo' }, ok: 'subida', falha: 'acordado' },
        { t: 'Acordar Ilyas e falar com ele cara a cara', teste: { per: 'persuasao', cd: 16 }, ok: 'ilyas', falha: 'acordado' },
        { t: 'Render os guardas antes que deem o alarme', luta: { inim: [['l_guarda_tributo', 3]], ok: 'subida' } }
      ]
    },
    acordado: {
      txt: 'Um guarda tropeça na corda e grita. Ilyas acorda com a mão já na cimitarra, e por um momento olha para {voces} sem entender, como quem acorda num lugar errado. Depois entende. — Onze anos — diz. — Onze anos eu perguntei. — E chama os guardas.',
      op: [
        { t: 'Lutar à beira da cisterna', luta: { inim: [['l_guarda_tributo', 3], ['reflexo', 1]], ok: 'subida', fuga: 'fuga' } },
        { t: 'Recolher a corda e fugir pelo escuro', ir: 'fuga' }
      ]
    },
    ilyas: {
      txt: [
        'Ilyas escuta tudo sentado na esteira, com o rosto molhado. Depois se levanta, vai até a escada deitada, a arrasta sozinho até a mureta e a desce inteira, até o fundo, pela primeira vez em onze anos.',
        '— Quem quer lembrar para sair? — pergunta para o escuro. E o escuro responde com vinte e três vozes. — Amarrem-me antes de irem — pede depois. — Bem amarrado. Para eu poder contar que não deixei.'
      ],
      fx: [{ flag: 'l_cisterna_ilyas' }, { missao: 'l_m_cisterna', etapa: 3 }, { xp: 300 }],
      op: [
        { t: 'Amarrar o comandante como ele pediu', fim: true },
        { t: 'Convidar Ilyas a fugir com os teimosos', fx: [{ flag: 'l_cisterna_ilyas_foge' }], fim: true }
      ]
    },
    subida: {
      txt: [
        'A corda desce, e os teimosos sobem um de cada vez, devagar, os mais fracos amarrados pela cintura e puxados por {voces}. Cada um, ao passar a mureta, diz em voz baixa o nome do vizinho que vem atrás. Zubaida sobe por último, de barbante no cabelo, e conta os vinte e três com o dedo antes de pisar na areia.',
        '— Agora andem — diz. — Até Tamar. O sal esconde bem.'
      ],
      fx: [{ missao: 'l_m_cisterna', etapa: 3 }, { xp: 300 }],
      op: [
        { t: 'Partir para as Salinas de Tamar com os vinte e três', fim: true },
        { t: 'Contar de novo os vinte e três antes de partir', fim: true }
      ]
    },
    fuga: {
      txt: 'Vocês correm pela areia escura com a corda nas costas, e atrás os gritos dos guardas viram assobios, e os assobios viram silêncio. A escada continua deitada ao lado da mureta. Lá embaixo, o murmúrio recomeça, um pouco mais baixo.',
      fx: [{ rep: 'memoria', v: -1 }],
      op: [
        { t: 'Esperar outra noite sem lua', fim: true },
        { t: 'Jurar baixinho que voltam', fim: true }
      ]
    }
  }
});

C.acao('m2_salinas', { t: 'Esconder os teimosos nas Salinas', cena: 'l_cisterna_fim', missao: 'l_m_cisterna', ico: 'mao', se: { missao: 'l_m_cisterna', etapa: 3 } });
C.cena('l_cisterna_fim', {
  t: 'Vinte e Três Nomes no Sal',
  nos: {
    ini: {
      txt: [
        'Os salineiros escondem os teimosos debaixo dos montes de sal, em tocas cavadas por dentro, como fazem com a carne das caravanas. Mestre Sabir abraça o cunhado sem enxergar e diz o nome de duas estrelas. O cunhado chora e diz que são essas.',
        'Mas Tamar é pequena, e os guardas vão chegar em três dias. Sabir conta nos dedos: — Aqui ficam dez, se ninguém falar. Os outros têm de ir. Para onde?'
      ],
      op: [
        { t: 'Mandar os que sobram para os copistas da torre de barro', se: { flag: 'l_c_copistas' }, mostrar: 'É preciso conhecer a Torre dos Copistas.', ir: 'torre' },
        { t: 'Mandá-los para o norte, pela estrada das caravanas, para fora de Sahrim', ir: 'norte' },
        { t: 'Deixar que fiquem todos em Tamar e torcer', ir: 'ficam' }
      ]
    },
    torre: {
      txt: 'Os copistas recebem treze teimosos numa noite e os põem para trabalhar: quem guardou a vida do vizinho por onze anos sabe ditar como ninguém. Zubaida fica em Tamar. Antes de {voces} partirem, ela tira o barbante do cabelo e o amarra no pulso de {lider}. Tem vinte e três nós.',
      fx: [{ item: 'l_barbante_zubaida' }, { xp: 900 }, { rep: 'povo', v: 2 }, { rep: 'memoria', v: -2 }, { missao: 'l_m_cisterna', fim: 'concluida' }],
      op: [
        { t: 'Prometer a Zubaida que o barbante fica inteiro', fim: true },
        { t: 'Perguntar de quem é cada nó', fim: true }
      ]
    },
    norte: {
      txt: 'Treze teimosos seguem para o norte de madrugada, a pé, com água, tâmaras e o nome uns dos outros. Ninguém sabe quantos chegam. Zubaida fica em Tamar, puxando sal com os cegos. Antes de {voces} partirem, ela tira o barbante do cabelo e o amarra no pulso de {lider}. Tem vinte e três nós.',
      fx: [{ item: 'l_barbante_zubaida' }, { xp: 800 }, { rep: 'povo', v: 2 }, { rep: 'memoria', v: -1 }, { missao: 'l_m_cisterna', fim: 'concluida' }],
      op: [
        { t: 'Ver os treze sumirem nas dunas', fim: true },
        { t: 'Partir antes deles, para abrir caminho', fim: true }
      ]
    },
    ficam: {
      txt: [
        'Os guardas chegam no terceiro dia, reviram as lagoas, furam os montes de sal com lanças e encontram sete. Os outros dezesseis ficam. Os sete voltam para a cisterna amarrados, e um deles, ao passar por {voces}, sorri e diz o nome de cada um de {voces}, para guardar.',
        'Zubaida, que não foi achada, amarra o próprio barbante no pulso de {lider} na manhã seguinte. — Dezesseis — diz. — Sempre tem alguém que sobra. Desta vez sobraram mais.'
      ],
      fx: [{ item: 'l_barbante_zubaida' }, { xp: 600 }, { rep: 'povo', v: 1 }, { missao: 'l_m_cisterna', fim: 'concluida' }],
      op: [
        { t: 'Aceitar o barbante em silêncio', fim: true },
        { t: 'Prometer voltar pelos sete', fim: true }
      ]
    }
  }
});

/* ======================================================================
   Salinas de Tamar
   ====================================================================== */
C.chegada('m2_salinas', { cena: 'l_salinas', uma: 1 });
C.cena('l_salinas', {
  t: 'Andar para o Branco',
  nos: {
    ini: {
      txt: [
        'As Salinas de Tamar são um tabuleiro de lagoas rasas que se perde de vista, cada quadrado de uma cor: verde, rosa, cinza e, nos mais velhos, um branco tão forte que dói. Homens e mulheres de pano no rosto puxam o sal com rodos de madeira, em silêncio, e o empilham em montes do tamanho de casas.',
        'Quase todo salineiro velho é cego. Andam pelas bordas das lagoas com uma vara, guiados por crianças que cantam o caminho: "dois passos, curva, água". Hoje as crianças não cantam. Hoje uma velha vai andar para o branco.',
        'É o costume de Tamar: quando um salineiro não serve mais, caminha sozinho para dentro das salinas velhas até cair, e o sal o cobre em três dias. O corpo salgado é vendido aos embalsamadores dos Túmulos, e a família come o ano inteiro. A velha Hadla prometeu, no ano passado, diante de todos. Hoje está parada na borda, de vara na mão, e não anda.',
        'Uma salineira ao lado de {voces} cochicha: — O irmão dela está na Cisterna dos Teimosos, a leste, porque não quis pagar. Ela dizia que ia andar para o branco antes de esquecer dele.'
      ],
      fx: [{ flag: 'l_c_salinas' }, { descobre: 'm2_cisterna' }],
      op: [
        { t: 'Falar com Hadla', ir: 'hadla' },
        { t: 'Falar com o filho dela, que espera com o contrato dos embalsamadores', ir: 'murad' },
        { t: 'Não se meter no costume dos outros', ir: 'costume' }
      ]
    },
    hadla: {
      txt: 'Hadla tem a pele rachada de sal e os olhos brancos. Reconhece {voces} pelo passo. — Gente de fora. Pisa pesado. — Aperta a vara. — Eu prometi. Lembro de prometer. Mas no ano passado eu achava que estava pronta, e agora acho que não. Qual das duas sou eu?',
      op: [
        { t: '[Medicina] Ver se ela está em seu juízo', teste: { per: 'medicina', cd: 13 }, ok: 'lucida', falha: 'murad' },
        { t: 'Dizer a ela que a promessa é dela, e ela pode desfazer', ir: 'murad' },
        { t: 'Dizer que promessa feita diante de todos se cumpre', ir: 'costume' }
      ]
    },
    lucida: {
      txt: 'O pulso de Hadla é forte, a voz é firme, e ela lembra o nome de cada lagoa e de cada criança que já a guiou. — Eu não estou pronta porque quero ver meu irmão sair daquela cisterna — diz, de repente. — Uma vez. Depois eu ando. Depois eu ando cantando.',
      fx: [{ flag: 'l_salinas_lucida' }],
      op: [
        { t: 'Defender diante do filho que ela fica', ir: 'murad' },
        { t: 'Prometer trazer notícia do irmão', fx: [{ flag: 'l_salinas_irmao' }], ir: 'murad' }
      ]
    },
    murad: {
      txt: [
        'Murad, o filho, é um homem de trinta anos com mãos de quarenta. Segura um papel com o selo dos embalsamadores: o corpo de Hadla já está vendido, pago adiantado, e o dinheiro já virou farinha. — Se ela não for, eles cobram em dobro. Se cobram em dobro, minha filha pequena vai para as lagoas antes da hora e fica cega aos vinte, como todo mundo.',
        '— Eu não quero que ela vá — diz, baixo. — Mas também não quero ser eu a dizer isso.'
      ],
      op: [
        { t: 'Pagar a dívida com os embalsamadores (30 po)', se: { ouro: 30 }, mostrar: 'Faltam 30 po.', fx: [{ ouro: -30 }, { rep: 'povo', v: 2 }, { flag: 'l_salinas_hadla_casa' }], ir: 'casa' },
        { t: 'Convencer o agente dos embalsamadores a esperar a próxima colheita de sal', teste: { per: 'persuasao', cd: 15 }, ok: 'casa', falha: 'costume', okFx: [{ rep: 'povo', v: 1 }, { flag: 'l_salinas_hadla_casa' }] },
        { t: 'Deixar que mãe e filho decidam sozinhos', ir: 'costume' }
      ]
    },
    casa: {
      txt: 'Hadla larga a vara na borda e estende a mão para o filho, que a segura como se fosse a primeira vez. As crianças voltam a cantar, "dois passos, curva, água", e ela vai para casa no meio delas. O chefe das lagoas, Mestre Sabir, cego também, passa a mão no ombro de {lider} e diz que Tamar fica devendo.',
      fx: [{ xp: 150 }],
      op: [
        { t: 'Dizer que Tamar não deve nada', fim: true },
        { t: 'Guardar a dívida para quando precisarem', fim: true }
      ]
    },
    costume: {
      txt: [
        'Hadla anda. Devagar, tateando a borda com a vara, e depois sem vara, porque a larga no primeiro quadrado de água. As crianças voltam a cantar, mas cantam o caminho errado de propósito, "curva, curva, água, água", para ela andar mais tempo. Ninguém as manda calar.',
        'No fim da tarde ela é só um ponto escuro no branco. No terceiro dia, só branco.'
      ],
      op: [
        { t: 'Ficar até ela sumir de vista', fim: true },
        { t: 'Ir embora antes', fim: true },
        { t: 'Perguntar às crianças a canção inteira, para lembrar', fx: [{ flag: 'l_salinas_cancao' }], fim: true }
      ]
    }
  }
});

/* ======================================================================
   Qasr-Velado
   ====================================================================== */
C.chegada('m2_qasr', { cena: 'l_qasr', uma: 1 });
C.cena('l_qasr', {
  t: 'A Pedra Branca',
  nos: {
    ini: {
      txt: [
        'Qasr-Velado aparece no meio das dunas como um punhado de cubos de barro sem janelas, ligados por passagens cobertas. Na porta, um guarda de véu azul estende um pano para cada um de {voces}. — O rosto aqui não se mostra. Rosto mostrado é rosto que alguém pode lembrar, e o que se lembra se cobra.',
        'Dentro, as ruas são frescas e escuras. Não há um espelho em lugar nenhum: os poços são cobertos, as jarras são de barro opaco, até as facas são foscas, raspadas com areia. Nas paredes, desenhos de olhos riscados a carvão. Na saída oeste espera uma caravana de farinha que vem do Moinho dos Ossos, na Terra Magra, e ninguém pergunta do que é feita a farinha.',
        'Na praça do poço, hoje, há um sorteio. Os velados tiram pedrinhas de um saco de couro, em fila, em silêncio. Um rapaz, Rashid, abre a mão e olha a pedra branca como quem olha uma cobra. Uma moça de véu verde, Hayat, grita o nome dele, e um grito em Qasr é mais escandaloso que qualquer rosto.'
      ],
      fx: [{ flag: 'l_c_qasr' }, { descobre: 'm2_moinho_ossos' }],
      op: [
        { t: 'Aceitar o véu e perguntar o que significa a pedra branca', fx: [{ flag: 'l_qasr_veu' }], ir: 'vaso' },
        { t: 'Recusar o véu e entrar de rosto descoberto', ir: 'rosto' },
        { t: 'Ir direto até a moça que gritou', ir: 'vaso' }
      ]
    },
    rosto: {
      txt: 'Na rua, as pessoas viram as costas para {voces}, todas, como uma onda. Uma anciã de véu negro, Sitt Wardah, do conselho, se aproxima sem pressa. — Se o Império vier atrás de um rosto, vem atrás de todos. Fiquem, se quiserem. Mas fiquem longe das crianças.',
      fx: [{ rep: 'povo', v: -1 }],
      op: [
        { t: 'Pôr o véu, enfim', fx: [{ flag: 'l_qasr_veu' }], ir: 'vaso' },
        { t: 'Manter o rosto descoberto e perguntar sobre a pedra branca', ir: 'vaso' }
      ]
    },
    vaso: {
      txt: [
        'Sitt Wardah explica sem pressa, como quem explica a chuva. Qasr paga o tributo inteiro, de todos, sempre em dia. Paga pelos Vasos: a cada lua, a pessoa sorteada passa uma noite ouvindo os velados contarem a ela tudo o que devem, e de manhã entrega ao escrivão do Imperador, de uma vez só, as lembranças da cidade inteira. Depois fica vazia como um jarro lavado.',
        '— Um paga por mil. Mil não pagam nada. Os de fora acham cruel. Nós achamos aritmética. — Os Vasos vivem numa casa atrás do poço, alimentados e penteados pela cidade. Não lembram de nada. Sorriem.',
        'Rashid continua parado com a pedra branca na mão. Hayat segura o braço dele. Dois velados de bastão já vêm buscá-lo para a casa da contagem.'
      ],
      op: [
        { t: 'Ajudar Rashid e Hayat a fugir da cidade', ir: 'fuga' },
        { t: 'Oferecer-se para carregar parte das lembranças no lugar dele', ir: 'carregar' },
        { t: 'Deixar a cidade cumprir o sorteio', ir: 'sorteio' }
      ]
    },
    fuga: {
      txt: 'Hayat conhece as passagens cobertas como as linhas da própria mão. Rashid não diz nada; aperta a pedra branca até os dedos ficarem brancos também. A saída oeste está a três ruas, e a caravana de farinha sai ao entardecer.',
      op: [
        { t: 'Levá-los pelas passagens até a caravana de farinha', teste: { per: 'furtividade', cd: 15 }, ok: 'fugiram', falha: 'pegos' },
        { t: 'Desistir e deixar o sorteio seguir', ir: 'sorteio' }
      ]
    },
    fugiram: {
      txt: [
        'Os dois saem escondidos entre os sacos de farinha, cobertos de pó branco como fantasmas. Antes de a carroça partir, Hayat tira do dedo um anel de cobre e o põe na mão de {lider}. — Para vender. Não é para lembrar.',
        'Sitt Wardah aparece na porta da praça quando a caravana já vai longe. Não grita. Não manda ninguém atrás. Pega o saco de couro, sacode e estende para a fila de novo. A pedra branca não voltou para o saco. Outra mão vai tirar outra.'
      ],
      fx: [{ xp: 200 }, { ouro: 15 }, { rep: 'povo', v: 1 }, { flag: 'l_qasr_fuga' }],
      op: [
        { t: 'Ir embora de Qasr antes do próximo sorteio', fim: true },
        { t: 'Ficar para ver quem tira a pedra agora', fim: true }
      ]
    },
    pegos: {
      txt: 'Na terceira rua, os velados de bastão já esperam. Ninguém bate em ninguém: Rashid larga a mão de Hayat sozinho e vai com eles, de cabeça baixa. Sitt Wardah pede a {voces}, com toda a educação, que saiam da cidade antes do anoitecer e não voltem de rosto descoberto.',
      fx: [{ rep: 'povo', v: -1 }, { flag: 'l_qasr_expulsos' }],
      op: [
        { t: 'Sair da cidade', fim: true },
        { t: 'Olhar para Hayat uma última vez', fim: true }
      ]
    },
    carregar: {
      txt: [
        'O conselho discute em batidas de bastão no chão, um código que {voces} não entendem. Depois Sitt Wardah aceita. — Metade. Uma noite. Quem ouvir vai saber mil vidas por algumas horas, e depois entrega tudo ao escrivão, junto com um pouco de si. O rapaz paga a outra metade e fica com o nome e com o rosto da noiva.',
        'A noite é a mais longa que alguém de {voces} já viveu. Velados se revezam no banquinho contando dívidas, partos, mortes, brigas de vizinho, o gosto de uma fruta. De manhã, o escrivão encosta o frasco na testa, e por um tempo as coisas ficam opacas como as jarras de Qasr.'
      ],
      fx: [{ cond: 'esquecido', em: 'escolher' }, { xp: 250 }, { rep: 'povo', v: 2 }, { flag: 'l_qasr_carregou' }],
      op: [
        { t: 'Perguntar a Rashid se ele ainda sabe quem é Hayat', fim: true },
        { t: 'Sair de Qasr devagar, aprendendo de novo o caminho', fim: true }
      ]
    },
    sorteio: {
      txt: 'Os velados levam Rashid para a casa da contagem. Hayat senta na beira do poço coberto e fica. Dias depois, quem passa pela casa atrás do poço vê Rashid sentado ao sol, penteado, de véu limpo, sorrindo para todo mundo do mesmo jeito.',
      op: [
        { t: 'Ir embora de Qasr', fim: true },
        { t: 'Sentar ao lado de Hayat em silêncio por um tempo', fim: true }
      ]
    }
  }
});

/* ======================================================================
   Feira dos Nomes
   ====================================================================== */
C.chegada('m2_feira_nomes', { cena: 'l_feira_nomes', uma: 1 });
C.cena('l_feira_nomes', {
  t: 'Trinta e Sete',
  nos: {
    ini: {
      txt: [
        'A Feira dos Nomes é um labirinto de lonas presas em estacas, na borda das Dunas de Vidro, onde o vento joga areia brilhante em tudo. Em cada barraca há uma mesa, um escrivão de aluguel e uma tábua de vidro onde se gravam nomes com ponta de diamante. As tábuas vêm da Vidraria, no Cinzal, e são a única coisa aqui que não mente.',
        'Os vendedores ficam sentados em esteiras, com o nome escrito num cartaz no peito: "Halim, filho de Saad, bons dentes, sem dívidas." Os compradores leem, regateiam, pagam. O escrivão grava a venda na tábua e entrega ao vendedor um número de cobre para pendurar no pescoço.',
        'No meio da feira, dois guardas arrastam uma mulher que grita um nome, Malika, que não é mais dela. No pescoço, um número: trinta e sete. — Vendeu o nome há dois anos — explica um escrivão, entediado. — Quem comprou matou um homem em Mil Espelhos semana passada, com o nome dela. É o nome que responde pelo crime, e ela é a última dona registrada que ainda está viva.'
      ],
      fx: [{ flag: 'l_c_feira_nomes' }, { descobre: 'm2_vidraria' }],
      op: [
        { t: 'Perguntar quem comprou o nome', ir: 'comprador' },
        { t: 'Pagar aos guardas para soltarem a mulher (30 po)', se: { ouro: 30 }, mostrar: 'Faltam 30 po.', fx: [{ ouro: -30 }], ir: 'solta' },
        { t: 'Seguir pela feira; nomes não são da conta de ninguém', ir: 'feira' }
      ]
    },
    comprador: {
      txt: 'O escrivão gira a tábua de vidro para {voces}. Na linha gravada: "Malika, filha de Hassan, vendido a Jawad Sel." Embaixo, outras vendas do mesmo comprador, uma por ano. Jawad compra um nome, usa até sujar, e compra outro. — Ele está na feira hoje — diz o escrivão, e se arrepende de ter dito.',
      op: [
        { t: 'Procurar Jawad Sel pela feira', teste: { per: 'investigacao', cd: 14 }, ok: 'jawad', falha: 'tarde' },
        { t: 'Comprar ali mesmo um nome novo para a mulher (20 po)', se: { ouro: 20 }, mostrar: 'Faltam 20 po.', fx: [{ ouro: -20 }], ir: 'nome_novo' },
        { t: 'Deixar os guardas levarem a mulher', ir: 'tarde' }
      ]
    },
    jawad: {
      txt: 'Jawad Sel está numa barraca de veludo, bem vestido, de unhas limpas, com dois capangas atrás e a mão estendida para um velho de cartaz no peito: "Halim, filho de Saad". Ao ver {voces}, ele entende tudo de uma vez e sorri. — Quanto custa vocês esquecerem que me viram? Pago em ouro. Aqui, ouro ainda é ouro.',
      op: [
        { t: 'Arrastar Jawad até o escrivão à força', luta: { inim: [['bandido', 3], ['capitao_bandido', 1]], ok: 'pego' } },
        { t: 'Denunciá-lo aos guardas com a tábua de vidro na mão', teste: { per: 'persuasao', cd: 15 }, ok: 'pego', falha: 'tarde' },
        { t: 'Aceitar o ouro dele (80 po)', fx: [{ ouro: 80 }, { trevas: 2, em: 'lider' }, { flag: 'l_feira_nomes_suborno' }], ir: 'tarde' }
      ]
    },
    pego: {
      txt: [
        'Diante da tábua, o escrivão decide em voz alta, para a feira inteira ouvir: venda feita para esconder crime não vale. O nome Malika volta para a dona. O crime volta para o nome que Jawad tinha antes de todos os outros, o primeiro, gravado numa tábua velha que o escrivão demora a achar.',
        'Malika toca o próprio cartaz como quem toca o rosto de um filho. Os guardas levam Jawad. Em Sahrim, a pena para assassinato é pagar ao Tributo a vida inteira de uma vez. De algum jeito, isso parece pouco, e parece muito.'
      ],
      fx: [{ xp: 250 }, { ouro: 40 }, { rep: 'povo', v: 2 }, { flag: 'l_feira_nomes_justica' }],
      op: [
        { t: 'Devolver a Malika o cartaz com o nome dela', fim: true },
        { t: 'Ir embora antes que alguém queira comprar o nome de vocês', fim: true }
      ]
    },
    tarde: {
      txt: 'Quando {voces} voltam ao centro da feira, Jawad já não está em barraca nenhuma, e um velho sem cartaz, de número no pescoço, conta moedas novas sentado na esteira. Os guardas levam a mulher para Mil Espelhos. Ela já parou de gritar o nome. Em Sahrim, o nome responde; o dono, não.',
      fx: [{ flag: 'l_feira_nomes_tarde' }],
      op: [
        { t: 'Ir embora da feira', fim: true },
        { t: 'Perguntar ao velho que nome ele vendeu', fim: true }
      ]
    },
    solta: {
      txt: 'Os guardas guardam as moedas e soltam o braço da mulher, mas avisam: o crime continua no nome, e o nome continua no pescoço dela, pela tábua. Na próxima cidade, outro guarda vai ler. Ela olha para {voces} sem saber se agradece. — Eu preciso de outro nome — diz. — Qualquer um. Um que não deva nada.',
      op: [
        { t: 'Comprar para ela um nome novo (20 po)', se: { ouro: 20 }, mostrar: 'Faltam 20 po.', fx: [{ ouro: -20 }], ir: 'nome_novo' },
        { t: 'Dizer que ela fuja para longe de Sahrim', fim: true },
        { t: 'Perguntar quem comprou o nome dela', ir: 'comprador' }
      ]
    },
    nome_novo: {
      txt: 'O escrivão vende, por vinte peças, "Farida, filha de ninguém, boa costureira, sem dívidas". Grava na tábua de vidro e pendura o cartaz no peito dela. Ela repete o nome baixinho, muitas vezes, como quem aprende uma canção, e na quinta vez já responde quando alguém chama.',
      fx: [{ xp: 150 }, { rep: 'povo', v: 1 }, { flag: 'l_feira_nomes_farida' }],
      op: [
        { t: 'Chamá-la pelo nome novo, para ela se acostumar', fim: true },
        { t: 'Ir embora sem saber o nome antigo dela', fim: true }
      ]
    },
    feira: {
      txt: 'Pela feira, há bancas que vendem nomes de gente famosa morta, de reis apagados, de santos que ninguém mais sabe que eram santos. Um corretor de dentes de ouro segue {voces} por três barracas. — Nome de forasteiro vale o dobro: ninguém em Sahrim deve nada a ele. Cem peças pelo nome de {lider}. Ele passa a ser um número, e eu passo a ser um herói.',
      op: [
        { t: 'Vender o nome de {lider} por cem peças', fx: [{ ouro: 100 }, { flag: 'l_feira_nomes_vendeu' }, { log: 'Na Feira dos Nomes, alguém comprou o nome de {lider}. Em Sahrim, há agora outro {lider} andando por aí.' }], fim: true },
        { t: 'Recusar e ir embora', fim: true },
        { t: 'Voltar e perguntar pela mulher que gritava', ir: 'comprador' }
      ]
    }
  }
});

/* ======================================================================
   Rumores de Sahrim
   ====================================================================== */
C.rumor({ reg: ['sahrim', 'terra_magra'], txt: 'No Caravançará das Três Luas, na entrada norte do deserto, o escrivão da porta não cobra ouro: anota três lembranças de cada viajante e confere na saída. Quem sai lembrando mais, paga a diferença.', descobre: 'm2_caravancara' });
C.rumor({ reg: 'sahrim', txt: 'Das Minas de Prata de Azhar sobem mais homens do que descem. Os que sobram não sabem o próprio nome, e alguns desceram há vinte anos.', se: { flag: 'l_c_caravancara' }, descobre: 'm2_minas_prata' });
C.rumor({ reg: 'sahrim', txt: 'Entre Azhar e o Arquivo de Areia há uma torre de barro de janelas emparedadas, onde velhos escrevem à mão o que as pessoas contam antes de pagar o tributo. Quem vai lá não lembra o caminho de volta.', se: { flag: 'l_c_minas_prata' }, descobre: 'm2_copistas' });
C.rumor({ reg: 'sahrim', txt: 'As ordens do Sem Rosto atravessam o deserto pela luz: de torre em torre, espelhos piscam até a costa leste, onde um faroleiro manda adiante recados de que não lembra.', se: { flag: 'l_c_cisterna' }, descobre: 'm2_farol_espelho' });
C.rumor({ reg: 'sahrim', txt: 'Na Cisterna dos Teimosos, a leste das Salinas, todo dia de manhã o comandante desce a escada até a metade e pergunta quem quer esquecer para sair. Faz onze anos que ninguém responde.', se: { flag: 'l_c_salinas' }, descobre: 'm2_cisterna' });
C.rumor({ reg: 'sahrim', txt: 'Os salineiros de Tamar ficam cegos antes dos quarenta. Quando não servem mais, andam sozinhos para dentro do sal, e o corpo salgado é vendido aos embalsamadores dos Túmulos.', descobre: 'm2_salinas' });
C.rumor({ reg: ['sahrim', 'terra_magra'], txt: 'Em Qasr-Velado não há um espelho inteiro, e ninguém mostra o rosto. Mesmo assim, o tributo de Qasr chega sempre completo. Os escrivães não perguntam como.', descobre: 'm2_qasr' });
C.rumor({ reg: ['sahrim', 'cinzal'], txt: 'Na borda das Dunas de Vidro há uma feira onde se vende o próprio nome. Dizem que um nome bom, sem dívida, vale um camelo, e que nome de forasteiro vale dois.', descobre: 'm2_feira_nomes' });
C.rumor({ reg: 'sahrim', txt: 'Contam que acharam a torre dos copistas e queimaram quatrocentos anos de cadernos numa tarde. A fumaça foi vista do Arquivo de Areia, e os gnomos fecharam as janelas.', se: { flag: 'l_copistas_entregue' } });
C.rumor({ reg: 'sahrim', txt: 'Faz semanas que os espelhos da costa não piscam. Os escrivães do interior cumprem ordens velhas, porque não chega ordem nova, e alguns já começaram a inventar.', se: { flag: 'l_farol_quebrado' } });
C.rumor({ reg: 'sahrim', txt: 'Em Azhar, os mineiros passam de mão em mão, à noite, uma lasca de prata que faz lembrar. Os capatazes fingem dormir. A coletora do Tributo já pediu cal.', se: { flag: 'l_minas_prata_mineiros' } });

