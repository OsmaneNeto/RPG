'use strict';
C.arquivo('historia');

/* Crônicas de Vaelmor: trama principal (prólogo e Ato I).
   Partes: historia.js (prólogo, Vau-das-Lápides, Ato I), historia_2.js (Teodric, Mara, pistas do Ato I, rumores),
   historia_3.js (Ato II, Ato III e finais). */

/* ---------- Condições reutilizadas ---------- */
/* O grupo já enfrentou um Aspecto ou mudou o destino de um Imperador: só depois disso a verdade inteira é contada. */
const H_ENFRENTOU = { ou: [{ aspectosResolvidos: 1 }, { nao: { imp: 'ferro', v: 'reina' } }, { nao: { imp: 'vida', v: 'reina' } }, { nao: { imp: 'memoria', v: 'reina' } }, { nao: { imp: 'veu', v: 'reina' } }] };

/* ---------- Missões ---------- */
C.missao('h_noite', {
  n: 'A Noite do Dobre', tipo: 'principal', reg: 'brumafunda', nv: 1, grupo: 'qualquer',
  desc: 'Os mortos de Vau-das-Lápides se levantaram ao som de um sino que não devia existir.',
  etapas: [
    'Defender a praça de Vau-das-Lápides dos mortos que acordaram.',
    'Descer às catacumbas da Capela Afundada, no Campo dos Sem-Lápide, e calar o sino.',
    'Voltar à vila com o que encontraram lá embaixo e encarar quem chegou com o amanhecer.'
  ]
});
C.missao('h_pilares', {
  n: 'Os Quatro Pilares', tipo: 'principal', reg: 'brumafunda', nv: 2, grupo: 'qualquer',
  desc: 'Os mortos não ficam enterrados, e ninguém em Brumafunda quer dizer por quê.',
  etapas: [
    'Perguntar por que os mortos não ficam enterrados. Corvin, no Moinho dos Corvos, e a Irmã Ilvane, na Abadia da Morte Una, sabem mais do que dizem.',
    'Ninguém em Brumafunda conta tudo. Talvez as respostas estejam nas capitais dos quatro impérios, ou naquilo que assombra as terras mortas. Vão aonde quiserem.',
    'Um corvo trouxe um bilhete: Corvin e Ilvane querem conversar. Parece que, desta vez, vão falar.',
    'Agora vocês sabem o que segura o mundo de pé e o que o devora. Derrubar ou sustentar, caçar ou poupar: a escolha é de vocês.',
    'Corvin pediu uma conversa no Moinho dos Corvos. Disse que achou uma pista.',
    'Seguir pelo mundo. Alguma coisa se aproxima, e os corvos andam inquietos.'
  ]
});
C.missao('h_sino_roubado', {
  n: 'O Sino Roubado', tipo: 'principal', reg: 'brumafunda', nv: 7, grupo: 'qualquer',
  desc: 'Corvin Malachar levou o badalo e sumiu com a Ordem do Último Sino.',
  etapas: [
    'Seguir o rastro da Ordem do Último Sino. Falam de enforcados na Encruzilhada da Forca, de bronze derretido no Posto da Brasa e de um homem na Ponte Partida que diz ter visto o outro lado.',
    'As pistas apontam para o centro do mundo. Ficar mais fortes e esperar o caminho se abrir.'
  ]
});
C.missao('h_limiar', {
  n: 'O Último Sino', tipo: 'principal', reg: 'limiar', nv: 8, grupo: 'qualquer',
  desc: 'No centro do mundo, Corvin espera ao lado do Sino.',
  etapas: [
    'Atravessar a Cratera do Primeiro Corte.',
    'Subir a Torre do Último Sino.',
    'Encarar Corvin Malachar diante do Sino.',
    'Enfrentar o que espera no alto e decidir o destino do Sino.'
  ]
});
C.missao('h_inquisidor', {
  n: 'O Inquisidor de Ferro', tipo: 'secundaria', reg: 'durnhal', nv: 2, grupo: 'qualquer',
  desc: 'Teodric Hale serve a Lei de Ferro. A Lei de Ferro não serve a ninguém.',
  etapas: [
    'Teodric Hale seguiu para a Vila da Forca Alta, em Durnhal. As execuções são às sextas.',
    'Dizem que Teodric foi mandado ao Lazareto da Ponte Negra, no Vale Pútrido.',
    'Teodric foi visto no Acampamento Rubro, na Planície Rubra.',
    'Teodric foi chamado a Ferrumgard. Lá o destino dele vai se decidir.',
    'Teodric Hale jurou caçar vocês pelas estradas.'
  ]
});
C.missao('h_farol', {
  n: 'A Menina do Farol', tipo: 'secundaria', reg: 'mares_cinzentas', nv: 5, grupo: 'qualquer',
  desc: 'Na Ilha do Farol, oito anos atrás, uma menina foi amarrada a uma pedra.',
  etapas: [
    'Navegar com a Capitã Mara até a Ilha do Farol e perguntar pela filha do sineiro.',
    'Descobrir o que aconteceu no Tributo de oito anos atrás.',
    'Buscar nas pedras furadas o que o mar devolveu da menina.',
    'Voltar ao Porto dos Ossos e contar a Mara o que encontraram.'
  ]
});

/* ---------- PNJs ---------- */
C.pnj('h_corvin', { n: 'Corvin Malachar', desc: 'Sineiro de Vau-das-Lápides. Mora no Moinho dos Corvos, cuida dos pássaros, conserta telhados de graça e diz caçar a Ordem do Último Sino. O mar levou a filha dele.' });
C.pnj('h_ilvane', { n: 'Irmã Ilvane', desc: 'Curandeira da fé proibida da Morte Una, na Abadia de Brumafunda. Tem o cabelo branco desde os nove anos e não responde a perguntas que não quer responder.' });
C.pnj('h_teodric', { n: 'Teodric Hale', desc: 'Inquisidor de Ferro. Brutal, honesto e convencido de que só a Lei segura o mundo de pé. Nunca mentiu para ninguém que queimou.' });
C.pnj('h_mara', { n: 'Capitã Mara Cordasal', desc: 'Contrabandista das Marés Cinzentas, dona da escuna Viúva Salgada. Tira crianças das ilhas antes da lua nova, por um preço.' });
C.pnj('h_bertel', { n: 'Bertel', desc: 'Coveiro-chefe de Vau-das-Lápides. Conhece cada túmulo do Campo dos Sem-Lápide e cada degrau da capela que afundou.' });
C.pnj('h_marta', { n: 'Marta', desc: 'Estalajadeira do Caixão Sorridente. Prega tornozelo de defunto sem parar de reclamar do preço do sal.' });
C.pnj('h_absalao', { n: 'Absalão', desc: 'Moço de Vau-das-Lápides que tocou o sino errado, na noite errada, por um motivo que parecia certo.' });
C.pnj('h_nadia', { n: 'Irmã Nádia', desc: 'Noviça da Abadia da Morte Una. Dezessete anos, mãos firmes, medo de tudo menos de sangue.' });

/* ---------- Monstros, itens e dons próprios ---------- */
C.monstro('h_teodric_prologo', { n: 'Teodric Hale, Inquisidor de Ferro', tipo: 'humanoide', nd: '2', ca: 16, pv: 52, m: [3, 0, 2, 1, 2, 2], chefe: 1, cimu: ['amedrontado'],
  ac: [{ n: 'Espada Longa', a: 5, d: '1d10+3', t: 'cort' }, { n: 'Sentença', sv: 'sab', cd: 12, alvos: 1, c: ['atordoado', 1], rec: 5, magia: 1 }], ouro: '3d10',
  desc: 'Uma noite inteira de estrada nas costas e ainda assim o homem mais perigoso da vila.' });
C.monstro('h_juramentado_escolta', { n: 'Escolta Juramentada', tipo: 'humanoide', nd: '1/2', ca: 15, pv: 19, m: [2, 0, 1, 0, 0, 0], res: ['psi'],
  ac: [{ n: 'Espada Longa', a: 4, d: '1d8+2', t: 'cort' }], ouro: '2d6', desc: 'Recrutas com a marca do Juramento ainda em carne viva no peito.' });
C.item('h_contas_ilvane', { n: 'Contas da Morte Una', k: 'acessorio', res: ['necro'], vantPer: ['medicina'], magico: 1, $: 0,
  desc: 'O rosário de ossinhos de dedo da Irmã Ilvane, gasto de tanto rezar. Resistência a dano necrótico e vantagem em Medicina.' });
C.efeito('h_marca_ferro', { n: 'Marca do Juramento', d: '+1 em salvaguardas de Sabedoria. Todo juramentado reconhece a marca no seu peito.', svAtr: { sab: 1 } });

/* =====================================================================
   PRÓLOGO: A NOITE DO DOBRE (Vau-das-Lápides, nível 1)
   ===================================================================== */
C.chegada('vau_lapides', { cena: 'h_prologo', se: { semFlag: 'prologo_fim' }, uma: true });

C.cena('h_prologo', {
  t: 'A Noite do Dobre',
  nos: {
    ini: {
      txt: [
        'O sol afunda atrás do vau quando {voces} chega{m} a Vau-das-Lápides. As pedras do rio são lápides velhas, deitadas de lado, com nomes que a água já lambeu até sumirem. As casas têm grades nas janelas. Na praça, um poste de ferro espera com as correntes abertas.',
        'A estalagem O Caixão Sorridente tem fogo aceso e cheiro de sopa de cevada. Os coveiros bebem calados, de botas sujas de barro. No balcão, entre as canecas, um defunto de camisa limpa espera os pregos. A estalajadeira, Marta, crava o primeiro no tornozelo dele sem parar de reclamar do preço do sal.',
        'Então um sino toca. Não o da capela da vila, que tem a voz rachada e que todo mundo conhece. Esse vem de baixo da terra, do lado do Campo dos Sem-Lápide, grave como um trovão enterrado. Uma vez. Duas. Três.',
        'O defunto do balcão abre os olhos.'
      ],
      fx: [{ missao: 'h_noite', etapa: 0 }, { soma: 'h_suspeita', v: 0 }, { soma: 'h_teo_racha', v: 0 }, { soma: 'h_saber', v: 0 }],
      op: [
        { t: 'Segurar o morto contra o balcão para Marta terminar de pregar', teste: { per: 'atletismo', cd: 11 }, ok: 'balcao_ok', falha: 'balcao_falha' },
        { t: '[Coveiro de Brumafunda] Tomar o martelo de Marta e fazer o que se faz', se: { antecedente: 'coveiro' }, ir: 'balcao_coveiro' },
        { t: 'Deixar o morto com os coveiros e correr para a praça', ir: 'praca' }
      ]
    },
    balcao_ok: {
      txt: ['{ator} prende os braços do morto contra a madeira. Não é força de gente viva: é força de coisa que não cansa. Marta crava o segundo prego com três marteladas, e o defunto volta a ser só um defunto, de olhos abertos e boca torta.', '"Obrigada", ela diz, limpando as mãos no avental. "Agora vão ver lá fora. Pelo barulho, não foi só ele."'],
      op: [
        { t: 'Correr para a praça', ir: 'praca' },
        { t: 'Gritar para os coveiros pegarem as pás e virem junto', fx: [{ rep: 'povo', v: 1 }], ir: 'praca' }
      ]
    },
    balcao_falha: {
      txt: ['O morto escorrega das mãos de {ator} e morde. Os dentes não cortam bem, mas apertam: o antebraço fica roxo na hora. Dois coveiros caem em cima dele com as pás e terminam o serviço do jeito feio, até a cabeça pender para o lado errado.', '"Lá fora", diz Marta, branca como farinha. "Pelo barulho, não foi só ele."'],
      fx: [{ dano: '1d4', t: 'perf', em: 'ator' }],
      op: [
        { t: 'Amarrar o braço num pano e correr para a praça', ir: 'praca' },
        { t: 'Pegar uma das pás dos coveiros antes de sair', ir: 'praca' }
      ]
    },
    balcao_coveiro: {
      txt: ['{ator} pega o martelo como quem pega a própria colher. Joelho no peito do morto, prego no osso do tornozelo, três batidas secas. Os coveiros da mesa olham com respeito de colega de ofício.', '"É dos nossos", diz Marta. "Então sabe que um sino daqueles não acorda um morto só. Corre lá fora."'],
      fx: [{ rep: 'povo', v: 1 }],
      op: [
        { t: 'Levar o martelo e um punhado de pregos', ir: 'praca' },
        { t: 'Devolver o martelo a Marta e sair', ir: 'praca' }
      ]
    },
    praca: {
      txt: [
        'A vila inteira grita. Do Campo dos Sem-Lápide e do fundo do vau, os mortos sobem pela lama: indigentes sem caixão, afogados inchados, um velho de mortalha que ainda segura o terço. Andam devagar, porque não precisam ter pressa.',
        'No poste de ferro da praça, uma mulher de hábito cinzento e cabelo branco como sal aperta torniquetes nos feridos que arrastaram até ali. Ela não corre nem grita. Diz "segura aqui" para um menino e "não olha" para a mãe dele, que tem a orelha pendurada por um fio de pele. É a Irmã Ilvane, da abadia que fica depois do brejo. Todo mundo em Brumafunda sabe o nome dela, e metade finge que não.',
        'Três mortos atravessam a praça na direção dos feridos. Um deles ainda usa o avental do açougue, duro de sangue velho.'
      ],
      op: [
        { t: 'Ficar entre os mortos e os feridos, ao lado de Ilvane', luta: { inim: [['inquieto', 3]], aliados: ['ilvane'], ok: 'praca_ok', derrota: 'praca_derrota', titulo: 'A praça de Vau-das-Lápides' } },
        { t: 'Virar as carroças da feira e fazer uma barricada antes que eles cheguem', teste: { per: 'atletismo', cd: 12, quem: 'grupo' }, ok: 'barricada', falha: 'barricada_falha' },
        { t: '[Clérigo ou Paladino] Erguer o símbolo sagrado contra os mortos', se: { ou: [{ classe: 'clerigo' }, { classe: 'paladino' }] }, teste: { per: 'religiao', cd: 12 }, ok: 'fe_ok', falha: 'fe_falha' }
      ]
    },
    barricada: {
      txt: ['Duas carroças de nabo tombam com estrondo e formam um muro torto entre os mortos e o poste. O primeiro morto tropeça nas rodas e fica preso, mexendo os braços como um besouro de costas.', 'Os outros dois contornam devagar. Agora vêm um de cada vez.'],
      op: [
        { t: 'Esperar atrás da barricada e acertar quem passar', luta: { inim: [['inquieto', 2]], aliados: ['ilvane'], ok: 'praca_ok', derrota: 'praca_derrota', titulo: 'A barricada das carroças' } },
        { t: 'Pular a barricada e atacar antes que eles se organizem', luta: { inim: [['inquieto', 2]], ok: 'praca_ok', derrota: 'praca_derrota', titulo: 'A barricada das carroças' } }
      ]
    },
    barricada_falha: {
      txt: ['A carroça vira para o lado errado. Um eixo estala e uma roda cai em cima de alguém, e os nabos rolam pela lama. Os mortos nem diminuem o passo.'],
      fx: [{ dano: '1d6', t: 'cont', em: 'aleatorio' }],
      op: [
        { t: 'Levantar e lutar do jeito que der', luta: { inim: [['inquieto', 3]], aliados: ['ilvane'], ok: 'praca_ok', derrota: 'praca_derrota', titulo: 'A praça de Vau-das-Lápides' } },
        { t: 'Recuar até o poste e lutar com Ilvane às costas', luta: { inim: [['inquieto', 3]], aliados: ['ilvane'], ok: 'praca_ok', derrota: 'praca_derrota', titulo: 'O poste de ferro' } }
      ]
    },
    fe_ok: {
      txt: ['{ator} ergue o símbolo e fala alto, mais alto que os gritos. Dois mortos param, como cães que ouviram o dono, e se viram para o vau. O terceiro, o açougueiro, continua vindo.', 'Ilvane olha para {ator} com uma curiosidade que não combina com a noite. "Eles ainda escutam alguma coisa", murmura. "Bom saber."'],
      fx: [{ soma: 'h_saber', v: 1 }],
      op: [
        { t: 'Enfrentar o açougueiro', luta: { inim: [['inquieto', 1]], aliados: ['ilvane'], ok: 'praca_ok', derrota: 'praca_derrota', titulo: 'O açougueiro' } },
        { t: 'Deixar Ilvane distrair o morto e atacar pelas costas', luta: { inim: [['inquieto', 1]], aliados: ['ilvane'], ok: 'praca_ok', derrota: 'praca_derrota', titulo: 'O açougueiro' } }
      ]
    },
    fe_falha: {
      txt: ['As palavras saem certas, mas os mortos não escutam. Um deles vira a cabeça para {ator}, quase curioso, e continua andando.'],
      op: [
        { t: 'Guardar o símbolo e pegar a arma', luta: { inim: [['inquieto', 3]], aliados: ['ilvane'], ok: 'praca_ok', derrota: 'praca_derrota', titulo: 'A praça de Vau-das-Lápides' } },
        { t: 'Rezar mais alto enquanto os outros lutam', luta: { inim: [['inquieto', 3]], aliados: ['ilvane'], ok: 'praca_ok', derrota: 'praca_derrota', titulo: 'A praça de Vau-das-Lápides' } }
      ]
    },
    praca_ok: {
      txt: ['O último morto cai de cara na lama, com metade do crânio aberta. Ilvane não comemora. Ajoelha ao lado dele, fecha os olhos que sobraram e diz baixinho uma palavra que {voces} não entende{m}.', 'Ela percebe o olhar. "É uma reza", diz. "A Lei de Ferro chama de heresia. Vocês não ouviram nada."'],
      fx: [{ soma: 'h_saber', v: 1 }],
      op: [
        { t: 'Perguntar que reza é essa', ir: 'reza' },
        { t: 'Prometer que não ouviram nada', fx: [{ rep: 'igreja', v: 1 }], ir: 'escolha' },
        { t: 'Limpar a arma e olhar em volta', ir: 'escolha' }
      ]
    },
    praca_derrota: {
      txt: ['O mundo fica escuro e cheira a lama. Quando a luz volta, Ilvane está ajoelhada no peito de {lider}, com as mãos sujas de sangue que não é dela, apertando um ferimento como quem fecha uma porta.', '"Respira", ela manda. Atrás dela, os coveiros terminam com as pás o que vocês começaram. "Ainda não acabou. Levanta."'],
      fx: [{ cura: '1d8', em: 'todos' }],
      op: [
        { t: 'Levantar, mesmo tonto', ir: 'escolha' },
        { t: 'Agradecer a Ilvane pelo que ela fez', fx: [{ rep: 'igreja', v: 1 }], ir: 'escolha' }
      ]
    },
    reza: {
      txt: ['Ilvane amarra mais um torniquete antes de responder. "Uma reza para os mortos irem embora inteiros. Às vezes funciona." Ela aperta o nó com os dentes. "Quase nunca."', '"Inteiros?", alguém pergunta. Ela já está de pé, olhando para o lado do vau, e finge que não ouviu.'],
      fx: [{ soma: 'h_saber', v: 1 }],
      op: [
        { t: 'Insistir na pergunta', ir: 'reza_insiste' },
        { t: 'Deixar para depois', ir: 'escolha' }
      ]
    },
    reza_insiste: {
      txt: ['"Inteiros", ela repete, seca. "Como antes. Hoje não é noite de aula de catecismo, e vocês não são meus alunos." Um grito vem do vau. "Ouviram isso? Isso é importante agora."'],
      op: [
        { t: 'Seguir o grito', ir: 'escolha' },
        { t: 'Guardar a palavra para perguntar outro dia', fx: [{ flag: 'h_perguntou_inteiros' }], ir: 'escolha' }
      ]
    },
    escolha: {
      txt: [
        'Dois gritos chegam ao mesmo tempo, de lados opostos da vila.',
        'Do lado do vau, o velho Bertel, coveiro-chefe, segura sozinho o portão do ossuário com as costas, e os mortos do rio empurram do outro lado. O portão é de madeira podre. Bertel tem setenta anos.',
        'Do lado da estalagem, a água preta do vau entrou pelo porão do Caixão Sorridente. Marta e o marido desceram para salvar os barris e ficaram presos lá embaixo, e alguma coisa está nadando com eles no escuro.',
        'Ilvane termina o último curativo e olha para {voces}. "Não dá para os dois. Escolham e corram."'
      ],
      op: [
        { t: 'Correr até o vau para salvar Bertel', ir: 'bertel' },
        { t: 'Correr até a estalagem para salvar Marta', ir: 'marta' },
        { t: 'Dividir o grupo e tentar salvar os dois', se: { grupo: [2, 6] }, mostrar: 'Exige pelo menos dois heróis', teste: { per: 'atletismo', cd: 14, quem: 'grupo' }, ok: 'ambos', falha: 'nenhum' }
      ]
    },
    bertel: {
      txt: [
        'O portão do ossuário estala quando vocês chegam. Bertel tem o rosto roxo de esforço e uma mão morta enfiada pela fresta, agarrando a camisa dele. Vocês puxam o velho para trás no instante em que a madeira cede, e o portão cai sobre os mortos como uma tampa.',
        'Bertel tosse, cospe, e aponta para o Campo com o queixo. "O sino. Embaixo da Capela Afundada. Tem uma escada que ninguém usa, e um degrau no meio dela que não é degrau. Pisem na parede." Ele enfia uma chave enferrujada na mão de {lider}. "Portão do ossuário de baixo. Ninguém abre há vinte anos."',
        'Do lado da estalagem, os gritos param. Ninguém precisa dizer o que isso quer dizer.'
      ],
      fx: [{ flag: 'h_salvou_bertel' }, { flag: 'h_marta_morta' }],
      op: [
        { t: 'Voltar para a praça em silêncio', ir: 'corvin' },
        { t: 'Correr até a estalagem, mesmo sabendo que é tarde', ir: 'marta_tarde' }
      ]
    },
    marta_tarde: {
      txt: ['O porão do Caixão Sorridente está cheio de água parada até o terceiro degrau. Um avental boia na superfície. Mais nada se mexe, e vocês não descem para ver.'],
      op: [
        { t: 'Fechar a porta do porão', ir: 'corvin' },
        { t: 'Dizer o nome de Marta em voz alta, para alguém lembrar', fx: [{ rep: 'povo', v: 1 }], ir: 'corvin' }
      ]
    },
    marta: {
      txt: [
        'O porão do Caixão Sorridente virou um poço. A água preta do vau chega no peito, gelada, e no escuro alguma coisa esbarra nas pernas de vocês: um afogado do rio, mole, procurando um tornozelo para puxar. Marta grita do alto de um barril, agarrada ao marido.',
        'Vocês tiram os dois de lá aos empurrões, chutando o que se mexe embaixo da água. Marta sai tossindo, de cabelo colado no rosto, e abraça {lider} com uma força de quem não pretende largar nunca mais.',
        'Do lado do vau, alguém grita o nome de Bertel. Depois ninguém grita mais.'
      ],
      fx: [{ flag: 'h_salvou_marta' }, { flag: 'h_bertel_morto' }, { item: 'pocao', q: 1 }],
      op: [
        { t: 'Aceitar a poção que Marta tira do avental e voltar para a praça', ir: 'corvin' },
        { t: 'Correr até o vau, mesmo sabendo que é tarde', ir: 'bertel_tarde' }
      ]
    },
    bertel_tarde: {
      txt: ['O portão do ossuário está caído. O que sobrou de Bertel está embaixo dele, ainda empurrando com as costas, porque ninguém avisou que acabou. Os mortos que passaram por cima seguiram para o Campo, como se alguém tivesse chamado.'],
      op: [
        { t: 'Cobrir o corpo com o casaco', fx: [{ rep: 'povo', v: 1 }], ir: 'corvin' },
        { t: 'Virar as costas e voltar para a praça', ir: 'corvin' }
      ]
    },
    ambos: {
      txt: [
        'O grupo se parte em dois e cada metade corre como nunca correu. No vau, o portão cede no instante em que Bertel é puxado para trás; no porão, Marta e o marido saem da água preta aos empurrões, com um afogado agarrado no vestido até alguém chutar a cara dele.',
        'Todo mundo volta para a praça sangrando, molhado e vivo. Bertel aperta uma chave enferrujada na mão de {lider}. "Portão do ossuário de baixo. E na escada da capela tem um degrau que não é degrau. Pisem na parede."'
      ],
      fx: [{ flag: 'h_salvou_bertel' }, { flag: 'h_salvou_marta' }, { dano: '1d6', t: 'cont', em: 'todos' }, { rep: 'povo', v: 1 }],
      op: [
        { t: 'Rir de alívio, mesmo com os dentes batendo', ir: 'corvin' },
        { t: 'Contar quem está ferido e seguir', ir: 'corvin' }
      ]
    },
    nenhum: {
      txt: [
        'Vocês correm para os dois lados e chegam tarde nos dois. O portão do ossuário cai sobre Bertel antes que alguém alcance a mão dele. No porão do Caixão Sorridente, a água preta fica quieta de repente, com um avental boiando.',
        'Na praça, Ilvane olha para o rosto de vocês e entende sem perguntar. "Não foi culpa de quem tentou", ela diz. Fala como quem já disse a mesma frase muitas vezes, e nunca acreditou nela.'
      ],
      fx: [{ flag: 'h_bertel_morto' }, { flag: 'h_marta_morta' }, { rep: 'povo', v: -1 }],
      op: [
        { t: 'Aceitar a frase dela', ir: 'corvin' },
        { t: 'Dizer que foi culpa, sim', fx: [{ trevas: 1, em: 'lider' }], ir: 'corvin' }
      ]
    },
    corvin: {
      txt: [
        'O sino debaixo da terra toca outra vez. Três batidas. Pela rua do moinho desce um homem magro de casaco remendado, com uma lanterna numa mão e um sino de mão na outra. Uns trinta corvos voam baixo atrás dele, em silêncio, como uma capa.',
        'Um morto se ergue da sarjeta na frente dele. O homem toca o sino de mão uma vez, de leve, quase com carinho, e o morto se desmancha no chão como um monte de roupa velha.',
        '"Corvin Malachar", ele diz, tirando o chapéu para vocês e para Ilvane, que revira os olhos. "Sineiro da vila, consertador de telhado, criador de passarinho. Alguém tocou um sino que não devia estar tocando, e eu sei de quem é a mão: gente da Ordem do Último Sino. Faz oito anos que eu caço essa gente." Ele tira o próprio cachecol e enrola no pescoço de um menino que treme ao lado do poste. "Segura isso para mim, campeão."',
        '"Preciso de quem desça embaixo da Capela Afundada e cale aquele sino. Eu fico aqui em cima segurando os mortos com o meu. Se eu descer, a vila cai."'
      ],
      fx: [{ xp: 50 }, { missao: 'h_noite', etapa: 1 }],
      op: [
        { t: 'Observar Corvin enquanto ele fala do sino', se: { semFlag: 'h_intu_praca' }, teste: { per: 'intuicao', cd: 14, quem: 'melhor' }, ok: 'corvin_intu_ok', falha: 'corvin_intu_falha' },
        { t: 'Perguntar o que é a Ordem do Último Sino', ir: 'ordem' },
        { t: 'Aceitar descer às catacumbas', ir: 'pronto' }
      ]
    },
    ordem: {
      txt: ['Corvin coça a barba rala. "Gente triste que ficou perigosa. Acham que o mundo está doente demais para sarar e que alguém precisa ter a coragem de deixá-lo morrer." Ele dá de ombros. "Tocam sinos. Sinos chamam. Hoje chamaram os mortos da vila."', '"Por quê?", alguém pergunta. Corvin sorri, cansado. "Se eu soubesse o porquê de tudo que eles fazem, não precisava caçar ninguém."'],
      op: [
        { t: 'Observar Corvin enquanto ele responde', se: { semFlag: 'h_intu_praca' }, teste: { per: 'intuicao', cd: 14, quem: 'melhor' }, ok: 'corvin_intu_ok', falha: 'corvin_intu_falha' },
        { t: 'Aceitar descer às catacumbas', ir: 'pronto' },
        { t: 'Dizer que não gostam de sinos', ir: 'pronto' }
      ]
    },
    corvin_intu_ok: {
      txt: ['{ator} repara numa coisa pequena. Quando o sino de baixo tocou, Corvin não olhou para o Campo, como todo mundo. Olhou para o chão, e contou nos dedos da mão livre: um, dois, três. Como quem confere se a encomenda chegou inteira.', 'Depois ele ergue os olhos e sorri para {ator}, e o sorriso é tão bom que a dúvida parece maldade.'],
      fx: [{ flag: 'h_intu_praca' }, { soma: 'h_suspeita', v: 1 }],
      op: [
        { t: 'Guardar o que viu para si', ir: 'pronto' },
        { t: 'Perguntar a Corvin por que ele contou as batidas', ir: 'corvin_conta' }
      ]
    },
    corvin_conta: {
      txt: ['"Contei?" Corvin olha para a própria mão como se ela fosse de outra pessoa. Depois ri, sem graça. "Mania de sineiro. A gente conta tudo: as batidas, as horas, os mortos." Ele coloca o chapéu. "Vamos? A noite não espera."'],
      op: [
        { t: 'Aceitar a resposta', ir: 'pronto' },
        { t: 'Não aceitar, mas fingir que sim', fx: [{ soma: 'h_suspeita', v: 1 }], ir: 'pronto' }
      ]
    },
    corvin_intu_falha: {
      txt: ['Corvin parece exatamente o que diz ser: um homem gentil, cansado, com medo pela vila. {ator} não vê nada além de um sineiro que dormiu pouco e ainda assim veio.'],
      fx: [{ flag: 'h_intu_praca' }],
      op: [
        { t: 'Confiar nele', ir: 'pronto' },
        { t: 'Desconfiar de todo mundo, por princípio', ir: 'pronto' }
      ]
    },
    pronto: {
      txt: ['Ilvane aparece ao lado de vocês com uma sacola de pano. Dentro, um frasco de remédio e duas ampolas de água benta. "Se encontrarem alguém vivo lá embaixo, tragam. Se encontrarem alguém morto que ainda anda, não tenham pena."', 'O Campo dos Sem-Lápide fica a meia légua, atrás da última casa. A Capela Afundada aparece primeiro: uma torre inclinada, enfiada no barro até a metade, com a boca do sino de baixo vibrando no chão.'],
      fx: [{ item: 'pocao', q: 1 }, { item: 'agua_benta', q: 2 }],
      op: [
        { t: 'Pedir a Ilvane uma bênção antes de descer', ir: 'bencao' },
        { t: 'Descer agora, sem perder tempo', cena: 'h_catacumbas' }
      ]
    },
    bencao: {
      txt: ['Ilvane não pergunta de que fé vocês são. Molha o polegar na água benta e risca uma linha na testa de cada um, de cima para baixo, como quem fecha um olho.', '"Que a Morte, quando vier, venha inteira", ela diz. Ninguém entende. Mas o frio da noite parece ficar um passo mais longe.'],
      fx: [{ cond: 'abencoado', em: 'todos' }, { soma: 'h_saber', v: 1 }],
      op: [
        { t: 'Descer às catacumbas', cena: 'h_catacumbas' },
        { t: 'Perguntar o que ela quis dizer com "inteira", e descer sem resposta', cena: 'h_catacumbas' }
      ]
    }
  }
});

/* ---------- As catacumbas da Capela Afundada ---------- */
C.cena('h_catacumbas', {
  t: 'As Catacumbas da Capela Afundada',
  nos: {
    ini: {
      txt: [
        'A Capela Afundada é uma igreja que o pântano engoliu até as janelas. Lá dentro, os bancos apodrecidos boiam num palmo de água, e o altar está torto, como se alguém tivesse tentado arrancá-lo. Atrás dele, uma escada desce para o escuro. Do fundo vem o som: não o sino, agora, mas o zumbido que ele deixou no ar, como um dente doendo.',
        'Há três caminhos. A escada principal, larga e escorregadia. A cripta alagada do lado esquerdo, onde a água entra por uma rachadura e some para baixo. E, no canto, uma grade baixa de ferro, trancada, com uma corrente nova em volta da antiga.'
      ],
      fx: [{ missao: 'h_noite', etapa: 1 }],
      op: [
        { t: 'Descer pela escada principal', ir: 'escada' },
        { t: 'Abrir a grade do ossuário com a chave de Bertel', se: { flag: 'h_salvou_bertel' }, mostrar: 'Só Bertel tinha essa chave', ir: 'ossuario' },
        { t: 'Mergulhar pela cripta alagada', teste: { per: 'atletismo', cd: 12, quem: 'todos' }, falhaFx: [{ dano: '1d4', t: 'cont' }], ok: 'alagada', falha: 'alagada_mal' }
      ]
    },
    escada: {
      txt: ['A escada desce em caracol. Os degraus são de pedra lisa, gastos no meio por séculos de pés descalços de coveiro. No décimo terceiro degrau, a pedra parece igual às outras. Parece.'],
      extra: [{ se: { flag: 'h_salvou_bertel' }, txt: 'Vocês lembram do que Bertel disse: um degrau que não é degrau.' }],
      op: [
        { t: 'Procurar o degrau falso antes de pisar', teste: { per: 'percepcao', cd: 12, quem: 'melhor' }, ok: 'escada_ok', falha: 'escada_cai' },
        { t: 'Pisar na parede, como Bertel ensinou', se: { flag: 'h_salvou_bertel' }, ir: 'escada_ok' },
        { t: 'Descer depressa, confiando na sorte', ir: 'escada_cai' }
      ]
    },
    escada_ok: {
      txt: ['{ator} encosta a ponta da bota no degrau, e ele afunda sem barulho, revelando um poço curto com pás de coveiro cravadas de ponta para cima, afiadas e enferrujadas. Uma delas ainda tem um pedaço de bota presa. Vocês passam rente à parede, um de cada vez.'],
      op: [
        { t: 'Seguir em frente', ir: 'galeria' },
        { t: 'Arrancar a pá mais afiada do poço e levar', ir: 'galeria' }
      ]
    },
    escada_cai: {
      txt: ['O degrau some debaixo do pé e alguém cai até a cintura num poço de pás de coveiro cravadas de ponta para cima. O ferro enferrujado entra na coxa com um som molhado. Puxar para fora dói mais do que entrar.'],
      fx: [{ dano: '2d4', t: 'perf', em: 'aleatorio' }, { cond: 'envenenado', em: 'aleatorio' }],
      op: [
        { t: 'Amarrar a perna e seguir', ir: 'galeria' },
        { t: 'Xingar a capela, o sino e quem os construiu', ir: 'galeria' }
      ]
    },
    ossuario: {
      txt: ['A chave de Bertel gira com um gemido. Do outro lado, um corredor estreito de ossos empilhados até o teto, crânios virados para dentro, como se não quisessem olhar para quem passa. Ninguém andou ali em vinte anos: a poeira é lisa.', 'O corredor contorna a escada principal e desemboca numa galeria maior. Vocês chegam por trás de quem está lá.'],
      fx: [{ flag: 'h_cat_atras' }],
      op: [
        { t: 'Seguir na ponta dos pés', ir: 'galeria' },
        { t: 'Contar os crânios enquanto anda, para não pensar', ir: 'galeria' }
      ]
    },
    alagada: {
      txt: ['A água da cripta é preta e mais funda do que parecia. Vocês mergulham, tateiam a rachadura e saem do outro lado, num túnel baixo, cuspindo lodo. Estão atrás da galeria principal, num lugar onde ninguém espera ver alguém chegar.'],
      fx: [{ flag: 'h_cat_atras' }],
      op: [
        { t: 'Torcer a roupa e seguir', ir: 'galeria' },
        { t: 'Conferir se ninguém trouxe uma sanguessuga junto', ir: 'galeria' }
      ]
    },
    alagada_mal: {
      txt: ['A rachadura é mais estreita do que parecia. Alguém fica preso pelo cinto, e o fôlego acaba antes da força. Quando todos saem do outro lado, tossindo água preta, estão atrás da galeria principal, encharcados e tremendo.'],
      fx: [{ flag: 'h_cat_atras' }],
      op: [
        { t: 'Esperar o fôlego voltar', ir: 'galeria' },
        { t: 'Seguir tremendo mesmo', ir: 'galeria' }
      ]
    },
    galeria: {
      txt: ['A Galeria dos Ossos é um corredor largo, com nichos dos dois lados, cada um com um morto embrulhado em pano. Metade dos nichos está vazia. Os panos estão no chão. Dois mortos de mortalha e um esqueleto de cota velha estão parados no meio do caminho, de costas, virados para o fundo, onde o zumbido do sino é mais forte.'],
      extra: [{ se: { flag: 'h_cat_atras' }, txt: 'Vocês chegaram por trás. Eles ainda não perceberam.' }],
      op: [
        { t: 'Atacar os mortos', luta: { inim: [['inquieto', 2], ['esqueleto', 1]], ok: 'galeria_ok', titulo: 'A Galeria dos Ossos' } },
        { t: 'Passar por eles em silêncio, colado nos nichos', teste: { per: 'furtividade', cd: 12, quem: 'grupo' }, ok: 'galeria_passa', falha: 'galeria_luta' },
        { t: 'Atirar a água benta e atacar em seguida', se: { item: 'agua_benta' }, fx: [{ tira: 'agua_benta' }], luta: { inim: [['inquieto', 1], ['esqueleto', 1]], ok: 'galeria_ok', titulo: 'A Galeria dos Ossos' } }
      ]
    },
    galeria_luta: {
      txt: ['Um osso estala debaixo de uma bota. O esqueleto vira a cabeça primeiro, devagar, e os dois mortos de mortalha viram o corpo inteiro.'],
      op: [
        { t: 'Lutar', luta: { inim: [['inquieto', 2], ['esqueleto', 1]], ok: 'galeria_ok', titulo: 'A Galeria dos Ossos' } },
        { t: 'Recuar para um nicho estreito e lutar um de cada vez', luta: { inim: [['inquieto', 2], ['esqueleto', 1]], ok: 'galeria_ok', titulo: 'Os nichos' } }
      ]
    },
    galeria_ok: {
      txt: ['Os mortos voltam a ser pano e osso. O esqueleto tinha uma insígnia de Ferro, de um exército que ninguém lembra mais. Nos nichos vazios, alguém riscou com carvão o desenho de um sino, muitas vezes, com mão de criança ou de louco.'],
      op: [
        { t: 'Seguir o zumbido', ir: 'ratos' },
        { t: 'Examinar os desenhos de carvão', teste: { per: 'investigacao', cd: 12 }, ok: 'desenhos', falha: 'ratos' }
      ]
    },
    galeria_passa: {
      txt: ['Vocês passam a um palmo dos mortos, sentindo o cheiro deles: terra, gordura velha, flor murcha. Eles não viram. Estão ocupados demais escutando o fundo. Nos nichos vazios, alguém riscou com carvão o desenho de um sino, muitas vezes.'],
      op: [
        { t: 'Seguir o zumbido', ir: 'ratos' },
        { t: 'Examinar os desenhos de carvão', teste: { per: 'investigacao', cd: 12 }, ok: 'desenhos', falha: 'ratos' }
      ]
    },
    desenhos: {
      txt: ['Os desenhos não são todos iguais. São o mesmo sino, desenhado de novo e de novo, cada vez mais preciso, como alguém aprendendo. Embaixo do último, em letra caprichada de quem foi à escola há pouco: "três vezes, como o mestre ensinou".'],
      fx: [{ flag: 'h_viu_desenhos' }],
      op: [
        { t: 'Guardar a frase na memória', ir: 'ratos' },
        { t: 'Apagar o último desenho com a manga', ir: 'ratos' }
      ]
    },
    ratos: {
      txt: ['O túnel desce até um ossuário antigo, dos tempos de alguma peste esquecida: ossos pequenos e grandes misturados com cal, num monte que chega ao teto. O monte se mexe. Das órbitas dos crânios saem ratos, primeiro um, depois mil, num tapete cinzento que guincha e vem.'],
      op: [
        { t: 'Lutar contra o enxame', luta: { inim: [['rato_peste', 2]], ok: 'ratos_ok', titulo: 'O Ossuário da Peste' } },
        { t: 'Atear fogo nos ossos secos com o óleo das lamparinas', teste: { per: 'sobrevivencia', cd: 12 }, ok: 'ratos_fogo', falha: 'ratos_fogo_mal' },
        { t: 'Correr pelo meio do enxame até a porta do outro lado', teste: { sv: 'des', cd: 12, quem: 'todos' }, falhaFx: [{ dano: '1d6', t: 'perf' }, { cond: 'envenenado' }], ok: 'ratos_ok', falha: 'ratos_ok' }
      ]
    },
    ratos_fogo: {
      txt: ['O óleo pega nos ossos secos com um sopro, e o monte inteiro vira uma fogueira. Os ratos gritam num som que parece gente. O cheiro de pelo queimado e de gordura antiga enche o túnel, e vocês passam pela borda do fogo com os olhos ardendo.'],
      op: [
        { t: 'Seguir antes que a fumaça encha tudo', ir: 'ratos_ok' },
        { t: 'Esperar o fogo baixar, tossindo', fx: [{ dano: '1d4', t: 'fogo', em: 'todos' }], ir: 'ratos_ok' }
      ]
    },
    ratos_fogo_mal: {
      txt: ['O óleo pega, mas pega para o lado errado. O fogo sobe pela manga de alguém, e metade do enxame foge do calor direto para cima de vocês.'],
      fx: [{ dano: '1d6', t: 'fogo', em: 'aleatorio' }],
      op: [
        { t: 'Bater o fogo e lutar', luta: { inim: [['rato_peste', 1]], ok: 'ratos_ok', titulo: 'O Ossuário da Peste' } },
        { t: 'Pisotear os ratos com raiva', luta: { inim: [['rato_peste', 1]], ok: 'ratos_ok', titulo: 'O Ossuário da Peste' } }
      ]
    },
    ratos_ok: {
      txt: ['Do outro lado do ossuário, uma porta de ferro fecha o túnel. Não tem fechadura nem maçaneta: tem uma caveira esculpida com uma coroa de espinhos, e embaixo dela uma inscrição numa língua antiga, de letras fundas.', 'Ao redor da porta, na pedra, alguém esculpiu dez mãos abertas, cada uma segurando uma coisa diferente. Estão gastas demais para ver o quê.'],
      op: [
        { t: 'Ler a inscrição', ir: 'enigma' },
        { t: 'Examinar as dez mãos esculpidas', teste: { per: 'religiao', cd: 12 }, ok: 'maos_ok', falha: 'enigma' }
      ]
    },
    maos_ok: {
      txt: ['{ator} limpa o limo com a manga. Uma mão segura uma espada. Outra, um floco de neve. Outra, uma faca virada para trás, para as costas de quem segura. Uma tigela vazia. Uma gota. Um fio de lã. Uma brasa. Uma lágrima. Uma onda.', 'A décima mão está aberta e vazia. Não quebrada: esculpida assim, segurando nada.', 'É uma heresia antiga, das que a Lei de Ferro queima. {ator} não sabe o que quer dizer, mas sabe que não esquecerá.'],
      fx: [{ soma: 'h_saber', v: 1 }, { flag: 'h_viu_dez_maos' }],
      op: [
        { t: 'Ler a inscrição da porta', ir: 'enigma' },
        { t: 'Desenhar as mãos num pedaço de pano para mostrar a alguém', fx: [{ flag: 'h_desenhou_maos' }], ir: 'enigma' }
      ]
    },
    enigma: {
      txt: [
        'A inscrição é antiga, mas a língua ainda é parente da que se fala em Brumafunda. Dá para ler, com esforço:',
        '"Antes eu fechava todas as portas, e ninguém voltava. Agora as portas não fecham, e todos voltam. Diga meu nome e passe."'
      ],
      op: [
        { t: 'Dizer "A Morte"', ir: 'porta_abre' },
        { t: 'Dizer "O Sino"', ir: 'porta_erro' },
        { t: 'Dizer "A Noite"', ir: 'porta_erro' }
      ]
    },
    porta_erro: {
      txt: ['A caveira coroada abre a boca de ferro e morde a mão de quem está mais perto. Os dentes são pequenos e afiados como agulhas de costura. O sangue escorre pela inscrição, preenche as letras, e a porta se abre devagar, satisfeita.', 'Ela não queria a resposta. Queria pagamento.'],
      fx: [{ dano: '1d6', t: 'necro', em: 'aleatorio' }],
      op: [
        { t: 'Enrolar a mão e passar', ir: 'antessala' },
        { t: 'Cuspir na caveira antes de passar', ir: 'antessala' }
      ]
    },
    porta_abre: {
      txt: ['A palavra ecoa pelo túnel mais do que devia, como se muita gente tivesse dito junto. A porta se abre sem ruído. Do outro lado, vozes rezando e o cheiro de vela de sebo.'],
      fx: [{ soma: 'h_saber', v: 1 }],
      op: [
        { t: 'Avançar devagar', ir: 'antessala' },
        { t: 'Apagar as lanternas antes de entrar', fx: [{ flag: 'h_cat_escuro' }], ir: 'antessala' }
      ]
    },
    antessala: {
      txt: ['Numa câmara redonda, três homens e uma mulher de capuz cinzento rezam ajoelhados diante de uma fresta na parede. Pela fresta sai o zumbido e uma luz alaranjada. Atrás deles, encostado na parede, um morto de pé, de olhos abertos, esperando ordens que ninguém dá.'],
      extra: [{ se: { flag: 'h_cat_escuro' }, txt: 'Com as lanternas apagadas, vocês são só mais uma sombra no túnel.' }],
      op: [
        { t: 'Atacar os cultistas enquanto rezam', luta: { inim: [['cultista', 3], ['inquieto', 1]], ok: 'antessala_ok', titulo: 'A antessala do sino' } },
        { t: 'Escutar a reza escondidos', teste: { per: 'furtividade', cd: 12, quem: 'grupo' }, ok: 'escuta', falha: 'descobertos' },
        { t: 'Mandar os cultistas se renderem', teste: { per: 'intimidacao', cd: 13 }, ok: 'rendidos', falha: 'descobertos' }
      ]
    },
    escuta: {
      txt: [
        'A reza não é reza. É uma conversa baixa, de gente com medo.',
        '"Três vezes. Ele disse três vezes, e se o badalo for o certo, os mortos levantam. Se levantar, é ele."',
        '"Levantaram a vila inteira, Joca. É ele."',
        '"Então depois a gente leva para o Mor. E o Absalão para de chorar. Não aguento mais o Absalão chorando."'
      ],
      fx: [{ flag: 'h_ouviu_mor' }],
      op: [
        { t: 'Atacar de surpresa', luta: { inim: [['cultista', 2], ['inquieto', 1]], ok: 'antessala_ok', titulo: 'A antessala do sino' } },
        { t: 'Passar pela fresta enquanto eles conversam', teste: { per: 'furtividade', cd: 13, quem: 'grupo' }, ok: 'chefe', falha: 'descobertos' }
      ]
    },
    descobertos: {
      txt: ['A mulher de capuz se vira e grita. Os três homens se levantam com cimitarras curtas, de lâmina nova, e o morto encostado na parede dá o primeiro passo.'],
      op: [
        { t: 'Lutar', luta: { inim: [['cultista', 3], ['inquieto', 1]], ok: 'antessala_ok', titulo: 'A antessala do sino' } },
        { t: 'Lutar de costas para a porta, para ninguém fugir', luta: { inim: [['cultista', 3], ['inquieto', 1]], ok: 'antessala_ok', titulo: 'A antessala do sino' } }
      ]
    },
    rendidos: {
      txt: ['A voz de {ator} enche a câmara. Dois cultistas largam as cimitarras na hora e se encolhem contra a parede. São rapazes da vila, de mão de lavrador. Um deles chora. O terceiro e a mulher fogem pela fresta, gritando "Absalão!"'],
      fx: [{ flag: 'h_cultistas_rendidos' }],
      op: [
        { t: 'Mandar os rendidos subirem e esperarem na capela', fx: [{ rep: 'povo', v: 1 }], ir: 'antessala_ok' },
        { t: 'Amarrar os dois e perguntar quem é o Mor', ir: 'rendidos_pergunta' }
      ]
    },
    rendidos_pergunta: {
      txt: ['"Ninguém viu o Mor", diz o que chora. "Ele fala com a gente atrás da grade do confessionário velho, aqui embaixo. Voz mansa. Cheiro de farinha." O outro chuta o primeiro. "Cala a boca, Joca."'],
      fx: [{ flag: 'h_ouviu_farinha' }],
      op: [
        { t: 'Deixar os dois amarrados e seguir', ir: 'antessala_ok' },
        { t: 'Soltar os dois e mandar irem para casa', fx: [{ rep: 'povo', v: 1 }], ir: 'antessala_ok' }
      ]
    },
    antessala_ok: {
      txt: ['A fresta na parede dá para uma escada curta, e a escada dá para a câmara do sino. A luz alaranjada é de dezenas de velas de sebo. O zumbido agora entra pelos dentes.'],
      op: [
        { t: 'Descer até a câmara', ir: 'chefe' },
        { t: 'Tomar um gole de água e descer', ir: 'chefe' }
      ]
    },
    chefe: {
      txt: [
        'O sino está pendurado numa viga de carvalho preto, no meio de uma câmara redonda: um sino do tamanho de um homem, de bronze tão escuro que parece molhado. É uma cópia de alguma coisa. Dá para sentir, como se sente que uma estátua é de alguém.',
        'Embaixo dele, segurando a corda com as duas mãos, um rapaz de uns dezenove anos chora. Tem o rosto inchado, a túnica cinzenta da Ordem e um sino pequeno de latão pendurado no pescoço. Dois cultistas o ladeiam, de cimitarra na mão.',
        '"Vocês não entendem", ele diz, sem largar a corda. "Minha mãe morreu no inverno e levantou na primavera. Está acorrentada no quintal desde então. Quando o sino de verdade tocar, ela para. Todo mundo para. Ele prometeu."'
      ],
      fx: [{ missao: 'h_noite', etapa: 1 }],
      op: [
        { t: 'Convencer o rapaz a largar a corda', teste: { per: 'persuasao', cd: 13 }, ok: 'absalao_para', falha: 'absalao_toca' },
        { t: 'Cortar a corda do sino antes que ele puxe de novo', teste: { per: 'acrobacia', cd: 13 }, ok: 'corda_cortada', falha: 'corda_falha' },
        { t: 'Atacar antes que ele toque', luta: { inim: [['sineiro', 1], ['cultista', 2]], ok: 'vitoria', derrota: 'derrota', titulo: 'O sineiro da réplica' } }
      ]
    },
    absalao_para: {
      txt: ['As palavras de {ator} chegam onde precisavam. O rapaz olha para as próprias mãos, depois para a corda, e solta. "Absalão", ele diz, como quem se apresenta para um enterro. "Meu nome é Absalão."', 'Os dois cultistas se entreolham. "Traidor", diz um deles, e avança com a cimitarra para as costas do rapaz.'],
      fx: [{ flag: 'h_absalao_vivo' }],
      op: [
        { t: 'Proteger Absalão', luta: { inim: [['cultista', 3]], ok: 'absalao_salvo', titulo: 'Os guardas do sino' } },
        { t: 'Deixar que se matem e atacar o que sobrar', fx: [{ limpa: 'h_absalao_vivo' }, { trevas: 1, em: 'lider' }], luta: { inim: [['cultista', 2]], ok: 'absalao_morto', titulo: 'Os guardas do sino' } }
      ]
    },
    absalao_toca: {
      txt: ['"Não", diz Absalão. E puxa a corda com o corpo inteiro. O sino toca bem em cima de vocês, e o som é uma pancada no peito. Lá em cima, longe, a vila inteira grita outra vez.'],
      fx: [{ dano: '1d4', t: 'trov', em: 'todos' }],
      op: [
        { t: 'Lutar', luta: { inim: [['sineiro', 1], ['cultista', 2]], ok: 'vitoria', derrota: 'derrota', titulo: 'O sineiro da réplica' } },
        { t: 'Lutar gritando o nome dele, para ele ouvir', luta: { inim: [['sineiro', 1], ['cultista', 2]], ok: 'vitoria', derrota: 'derrota', titulo: 'O sineiro da réplica' } }
      ]
    },
    corda_cortada: {
      txt: ['{ator} salta, e a lâmina passa na corda um palmo acima das mãos de Absalão. O rapaz cai sentado com a ponta solta no colo, olhando para ela como se tivesse perdido um braço. Depois puxa uma adaga do cinto e se levanta. Um dos cultistas já fugiu pela escada.'],
      op: [
        { t: 'Lutar', luta: { inim: [['sineiro', 1], ['cultista', 1]], ok: 'vitoria', derrota: 'derrota', titulo: 'O sineiro da réplica' } },
        { t: 'Pedir que ele largue a adaga, e lutar se não largar', luta: { inim: [['sineiro', 1], ['cultista', 1]], ok: 'vitoria', derrota: 'derrota', titulo: 'O sineiro da réplica' } }
      ]
    },
    corda_falha: {
      txt: ['A lâmina erra a corda. Absalão puxa, e o sino toca uma quarta vez. Na parede atrás dele, um nicho se abre e um morto sai, de mortalha suja, atraído pelo som como mariposa por vela.'],
      fx: [{ dano: '1d4', t: 'trov', em: 'todos' }],
      op: [
        { t: 'Lutar', luta: { inim: [['sineiro', 1], ['cultista', 2], ['inquieto', 1]], ok: 'vitoria', derrota: 'derrota', titulo: 'O sineiro da réplica' } },
        { t: 'Ir direto em Absalão, ignorando o resto', luta: { inim: [['sineiro', 1], ['cultista', 2], ['inquieto', 1]], ok: 'vitoria', derrota: 'derrota', titulo: 'O sineiro da réplica' } }
      ]
    },
    vitoria: {
      txt: ['Absalão está caído embaixo do sino, com a túnica empapada e a mão ainda procurando a corda. Ele olha para cima, para o bronze escuro, e não para vocês.', '"Diz a ele que eu toquei certo", murmura. "Três vezes, como ele ensinou. Diz que eu toquei certo." A boca dele fica parada no meio da palavra seguinte.'],
      extra: [{ se: { flag: 'h_viu_desenhos' }, txt: 'Três vezes, como o mestre ensinou. Era a mesma letra caprichada dos desenhos de carvão.' }],
      fx: [{ flag: 'h_absalao_morto' }],
      op: [
        { t: 'Pensar em quem é esse "ele"', teste: { per: 'intuicao', cd: 13, quem: 'melhor' }, ok: 'vitoria_intu', falha: 'badalo' },
        { t: 'Fechar os olhos do rapaz', fx: [{ rep: 'povo', v: 1 }], ir: 'badalo' },
        { t: 'Ir direto até o sino', ir: 'badalo' }
      ]
    },
    vitoria_intu: {
      txt: ['{ator} conhece esse tom. Não é o jeito de um fanático falar de um profeta distante. É o jeito de um aprendiz falar de um mestre que mora na mesma rua. Alguém que dava bronca e dava pão. Alguém de quem ele ainda tem saudade, e a quem ainda quer agradar.', '"Ele" está perto. Perto da vila.'],
      fx: [{ soma: 'h_suspeita', v: 1 }],
      op: [
        { t: 'Guardar a suspeita', ir: 'badalo' },
        { t: 'Contar aos outros o que percebeu', ir: 'badalo' }
      ]
    },
    absalao_salvo: {
      txt: ['O último cultista cai. Absalão está encolhido atrás do sino, com um corte feio no ombro, vivo. "Eu só queria que ela parasse", repete. "Só isso."', 'Ele vai precisar responder pela noite. A vila tem viúvas novas. E lá em cima, ao amanhecer, alguém vai querer saber quem tocou o sino.'],
      op: [
        { t: 'Amarrar as mãos dele e levar junto', ir: 'badalo' },
        { t: 'Dizer a ele que fuja pelo túnel e nunca mais volte', fx: [{ limpa: 'h_absalao_vivo' }, { flag: 'h_absalao_fugiu' }, { rep: 'povo', v: -1 }], ir: 'badalo' }
      ]
    },
    absalao_morto: {
      txt: ['Quando vocês terminam com os guardas, Absalão já está morto, com a cimitarra de um dos amigos enfiada entre as costelas. Morreu olhando para o sino, como se ainda esperasse ouvir alguma coisa.'],
      fx: [{ flag: 'h_absalao_morto' }],
      op: [
        { t: 'Ir até o sino', ir: 'badalo' },
        { t: 'Deitar o corpo de bruços, como se faz em Brumafunda', fx: [{ rep: 'povo', v: 1 }], ir: 'badalo' }
      ]
    },
    derrota: {
      txt: [
        'O chão sobe e bate na cara de alguém. Quando a visão volta, a câmara está cheia de corvos. Dezenas, pousados no sino, na viga, nos corpos. Corvin Malachar está de pé no meio deles, com o sino de mão ainda vibrando.',
        'Absalão está caído aos pés dele, de olhos abertos, morto sem um arranhão. Corvin olha para o rapaz por um tempo longo. "Eu ensinei esse menino a ler", diz. Depois se abaixa, ajuda {lider} a levantar e coloca na mão dele uma peça pesada de metal escuro. "Vocês fizeram o mais difícil. Eu só cheguei no fim."'
      ],
      fx: [{ flag: 'h_absalao_morto' }, { flag: 'h_corvin_desceu' }, { cura: '1d6', em: 'todos' }, { item: 'badalo' }, { xp: 150 }, { missao: 'h_noite', etapa: 2 }],
      op: [
        { t: 'Perguntar como ele matou o rapaz sem tocar nele', ir: 'derrota_pergunta' },
        { t: 'Agradecer e subir', cena: 'h_teodric_chega' }
      ]
    },
    derrota_pergunta: {
      txt: ['"Não matei", diz Corvin, e é a primeira vez que a voz dele sai dura. "O sino dele parou. Ele parou junto. Esses meninos amarram a vida num sino e depois..." Ele aperta os lábios. "A vila precisa de vocês lá em cima. Vamos."'],
      fx: [{ soma: 'h_suspeita', v: 1 }],
      op: [
        { t: 'Subir com ele', cena: 'h_teodric_chega' },
        { t: 'Subir na frente dele, sem dar as costas', cena: 'h_teodric_chega' }
      ]
    },
    badalo: {
      txt: [
        'De perto, o sino é mais estranho ainda. O bronze tem nomes gravados por dentro, centenas, de cabeça para baixo. E o badalo não é de bronze: é uma peça de metal escuro e fosco que não reflete a luz das velas, fria como pedra de rio mesmo depois de tanto bater.',
        'Quando vocês o soltam do gancho, o sino racha de cima a baixo com um gemido, e o zumbido para. O silêncio que vem depois é tão grande que dá para ouvir as velas.'
      ],
      fx: [{ item: 'badalo' }, { xp: 150 }, { missao: 'h_noite', etapa: 2 }],
      op: [
        { t: 'Subir de volta para a vila com o badalo', cena: 'h_teodric_chega' },
        { t: 'Ler alguns nomes gravados no sino antes de subir', teste: { per: 'historia', cd: 13 }, ok: 'nomes', falha: 'nomes_falha' }
      ]
    },
    nomes: {
      txt: ['Os nomes são de cidades, não de pessoas. Cidades que {ator} só conhece de canção de taverna, porque não existem mais. Qal-Vitra está entre elas. Algumas estão riscadas, e ao lado de cada risco há uma data. Uma das datas é de oito anos atrás, ao lado de um nome que {ator} não conhece: Ilha do Farol.'],
      fx: [{ soma: 'h_saber', v: 1 }, { flag: 'h_viu_nomes' }],
      op: [
        { t: 'Subir com o badalo', cena: 'h_teodric_chega' },
        { t: 'Copiar o nome riscado e subir', cena: 'h_teodric_chega' }
      ]
    },
    nomes_falha: {
      txt: ['As letras estão de cabeça para baixo e gastas. São nomes de lugares, isso dá para perceber, mas de lugares que {ator} não reconhece.'],
      op: [
        { t: 'Subir com o badalo', cena: 'h_teodric_chega' },
        { t: 'Dar uma última olhada no sino rachado e subir', cena: 'h_teodric_chega' }
      ]
    }
  }
});

/* ---------- O amanhecer e o Inquisidor ---------- */
C.cena('h_teodric_chega', {
  t: 'O Inquisidor ao Amanhecer',
  nos: {
    ini: {
      txt: [
        'Vocês saem da Capela Afundada com o céu ficando cinza. Pelo Campo dos Sem-Lápide, os mortos caíram onde estavam quando o sino parou, como marionetes de corda cortada. Na vila, os coveiros já arrastam corpos com ganchos.',
        'Pela estrada do norte vem um carro de lenha puxado por bois, e seis homens de armadura escura marchando ao lado, com o mesmo passo. Na frente, um homem grande de cabelo grisalho cortado rente, sem elmo. A gola aberta deixa ver, no peito, a cicatriz de uma marca de ferro em brasa. As mãos dele têm queimaduras velhas.',
        'Ele para na praça, olha os mortos, os feridos, o poste, e por fim Ilvane, que acabou de chegar da abadia com uma noviça e duas macas.',
        '"Teodric Hale, Inquisidor de Ferro", ele diz, numa voz que não precisa gritar. "Por ordem do Trono de Ferro, a Abadia da Morte Una é casa de heresia e será queimada hoje. A Irmã Ilvane vem comigo para a fogueira da Forca Alta. Não tenho nada contra ninguém mais. Não me deem motivo."'
      ],
      fx: [{ missao: 'h_noite', etapa: 2 }],
      op: [
        { t: 'Perguntar de que heresia ela é acusada', ir: 'heresia' },
        { t: 'Ficar na frente de Ilvane', ir: 'decisao' }
      ]
    },
    heresia: {
      txt: ['Teodric responde sem hesitar, como quem recita. "Ela reza para a Morte. Diz que a Morte está errada do jeito que está, e que deve ser outra coisa. A Lei de Ferro diz que o mundo é como o Trono sustenta. Quem reza por outro mundo reza contra este."', '"E hoje à noite", ele aponta o Campo com o queixo, "um sino tocou embaixo de uma capela da fé dela, e os mortos levantaram. Para mim, chega."'],
      fx: [{ soma: 'h_saber', v: 1 }],
      op: [
        { t: 'Dizer que quem tocou o sino foi outra gente', ir: 'decisao' },
        { t: 'Olhar para Ilvane, esperando que ela se defenda', ir: 'ilvane_fala' }
      ]
    },
    ilvane_fala: {
      txt: ['Ilvane não se defende. "Eu curo gente", diz, só. "Isso a Lei de Ferro também queima?"', '"Queima quem cura em nome do que não deve", responde Teodric. Os dois se olham como quem já se conhecia de nome há muito tempo.'],
      op: [
        { t: 'Tomar a frente da conversa', ir: 'decisao' },
        { t: 'Deixar o silêncio pesar mais um pouco', ir: 'decisao' }
      ]
    },
    decisao: {
      txt: ['Teodric espera. Os juramentados já começaram a descarregar a lenha do carro. Corvin, que subiu do moinho, ficou atrás de vocês, com os corvos pousados no telhado da estalagem.'],
      op: [
        { t: 'Negociar com o Inquisidor usando a própria Lei de Ferro', teste: { per: 'persuasao', cd: 14 }, ok: 'acordo', falha: 'acordo_falha' },
        { t: '[Soldado de Durnhal] Invocar a patente e exigir julgamento antes da fogueira', se: { antecedente: 'soldado' }, teste: { per: 'persuasao', cd: 11 }, ok: 'acordo', falha: 'acordo_falha' },
        { t: 'Entregar Absalão como prova viva de quem tocou o sino', se: { flag: 'h_absalao_vivo' }, ir: 'prova' },
        { t: 'Mentir: dizer que Ilvane fugiu para o brejo durante a noite', teste: { per: 'enganacao', cd: 13 }, ok: 'mentira_ok', falha: 'mentira_falha' },
        { t: 'Deixar Teodric levar Ilvane', ir: 'entrega' },
        { t: 'Ficar entre os juramentados e a abadia, de armas na mão', ir: 'luta' },
        { t: 'Observar Corvin, que ficou para trás', se: { semFlag: 'h_intu_teo_corvin' }, teste: { per: 'intuicao', cd: 12, quem: 'melhor' }, ok: 'corvin_sombra', falha: 'corvin_sombra_falha' }
      ]
    },
    corvin_sombra: {
      txt: ['Corvin não olha para Ilvane, nem para o Inquisidor. Olha para o saco onde vocês guardaram o badalo. Quando percebe que {ator} percebeu, chega mais perto e sussurra, com a voz mais doce do mundo: "Se ele vir aquilo, leva. Me deem para guardar depois. Ninguém procura nada num moinho."'],
      fx: [{ flag: 'h_intu_teo_corvin' }, { soma: 'h_suspeita', v: 1 }],
      op: [
        { t: 'Fazer que sim com a cabeça e voltar ao Inquisidor', ir: 'decisao' },
        { t: 'Apertar o saco contra o corpo e voltar ao Inquisidor', ir: 'decisao' }
      ]
    },
    corvin_sombra_falha: {
      txt: ['Corvin está pálido e quieto, segurando o sino de mão contra o peito. Parece com medo, como todo mundo na praça. Medo de Ferro, talvez. Todo mundo em Brumafunda tem.'],
      fx: [{ flag: 'h_intu_teo_corvin' }],
      op: [
        { t: 'Voltar a encarar o Inquisidor', ir: 'decisao' },
        { t: 'Dar um tapinha no ombro de Corvin e voltar ao Inquisidor', ir: 'decisao' }
      ]
    },
    acordo: {
      txt: [
        'Vocês falam a língua dele. A Lei de Ferro diz que heresia se prova com testemunho jurado, não com sino. Vocês desceram, viram quem tocou, e juram que não foi ela. E se a Lei de Ferro queima sem testemunho, então não é Lei: é só fogo.',
        'Teodric escuta até o fim sem piscar. Depois olha para a lenha, para Ilvane, e para vocês. "Um ano e um dia", diz. "A Lei dá esse prazo a quem tem testemunha. Se nesse tempo eu souber de outro sino, de outro morto, de outra reza, eu volto com o dobro da lenha. E vocês vão estar na pilha também, porque juraram."',
        'Os juramentados recolocam a lenha no carro. Não parecem surpresos. Parecem homens acostumados a obedecer a qualquer coisa.'
      ],
      fx: [{ missao: 'h_inquisidor', etapa: 0 }, { flag: 'h_teo_acordo' }, { soma: 'h_teo_racha', v: 1 }, { rep: 'ferro', v: 1 }, { rep: 'igreja', v: 1 }],
      op: [
        { t: 'Apertar a mão do Inquisidor', fx: [{ flag: 'h_teo_mao' }], ir: 'manha' },
        { t: 'Só acenar com a cabeça', ir: 'manha' }
      ]
    },
    acordo_falha: {
      txt: ['"Vocês falam bonito", diz Teodric. "Eu sei a Lei melhor do que vocês, porque foi ela que me criou. Testemunha é quem jurou o Juramento de Ferro. Vocês não juraram nada." Ele faz um sinal, e os juramentados pegam os primeiros feixes de lenha.'],
      op: [
        { t: 'Ficar entre os juramentados e a abadia', ir: 'luta' },
        { t: 'Deixar Teodric levar Ilvane', ir: 'entrega' }
      ]
    },
    prova: {
      txt: [
        'Vocês empurram Absalão para a frente, de mãos amarradas. Ele conta tudo, chorando: o sino, a mãe no quintal, os cultistas, a promessa. Não sabe o nome de quem prometeu.',
        'Teodric escuta, e algo no rosto dele afrouxa um pouco. "Um culpado com nome vale mais que cem com cheiro", diz. "Ele vai para a forca da Forca Alta na sexta. A abadia fica de pé. Por enquanto."',
        'Quando é levado pelos juramentados, Absalão passa por Corvin e abaixa a cabeça, como um aprendiz que errou a lição na frente do mestre.'
      ],
      fx: [{ missao: 'h_inquisidor', etapa: 0 }, { flag: 'h_absalao_entregue' }, { limpa: 'h_absalao_vivo' }, { soma: 'h_teo_racha', v: 1 }, { rep: 'ferro', v: 1 }, { rep: 'sino', v: -1 }],
      op: [
        { t: 'Olhar para Corvin', teste: { per: 'intuicao', cd: 11, quem: 'melhor' }, ok: 'prova_corvin', falha: 'manha' },
        { t: 'Desviar os olhos do rapaz', ir: 'manha' }
      ]
    },
    prova_corvin: {
      txt: ['Corvin está de olhos fechados. A boca dele se mexe sem som, e {ator} lê nos lábios uma palavra só, repetida: "desculpa, desculpa, desculpa". Pode ser para Absalão. Pode ser para qualquer um.'],
      fx: [{ soma: 'h_suspeita', v: 1 }],
      op: [
        { t: 'Deixar para lá', ir: 'manha' },
        { t: 'Guardar aquilo bem guardado', ir: 'manha' }
      ]
    },
    mentira_ok: {
      txt: ['Vocês contam a história com detalhes: a fuga no meio da noite, a lanterna sumindo no brejo, o hábito cinzento rasgado num galho. Ilvane, inteligente, já desapareceu atrás das macas.', 'Teodric acredita. Acredita porque é honesto, e gente honesta acha que os outros também são. "Então a abadia é só uma casa de doentes sem dona", diz. "Não queimo doente." Ele monta e manda o carro voltar.'],
      fx: [{ missao: 'h_inquisidor', etapa: 0 }, { flag: 'h_teo_enganado' }, { rep: 'igreja', v: 1 }],
      op: [
        { t: 'Esperar o Inquisidor sumir na estrada', ir: 'manha' },
        { t: 'Sentir o gosto ruim da mentira', ir: 'manha' }
      ]
    },
    mentira_falha: {
      txt: ['Teodric ouve a mentira inteira com paciência. Depois ergue o queixo para trás de vocês. Ilvane está ali, de pé, com o hábito sujo de sangue dos feridos, olhando para vocês com uma pena cansada.', '"Eu estou bem aqui, Inquisidor", ela diz. "E eles mentiram para me proteger. Isso também é crime na sua Lei?" Teodric não responde. Só faz o sinal para a lenha.'],
      op: [
        { t: 'Ficar entre os juramentados e a abadia', ir: 'luta' },
        { t: 'Deixar Teodric levar Ilvane', ir: 'entrega' }
      ]
    },
    entrega: {
      txt: [
        'Vocês dão um passo para o lado. Ilvane olha para cada um, sem raiva, e entrega a sacola de remédios para a noviça. "Nádia, os do fundo precisam de troca de pano duas vezes por dia." Depois estende os pulsos para Teodric.',
        '"A abadia fica", diz o Inquisidor, prendendo as correntes com cuidado, quase com delicadeza. "A Lei quer a herege, não a casa." Ele a coloca no carro de lenha, sentada em cima dos feixes que vão queimá-la, e parte para o norte.'
      ],
      fx: [{ missao: 'h_inquisidor', etapa: 0 }, { flag: 'h_ilvane_presa' }, { flag: 'h_ilvane_fora' }, { trevas: 1, em: 'todos' }, { rep: 'ferro', v: 2 }, { rep: 'igreja', v: -2 }],
      op: [
        { t: 'Ver o carro sumir na névoa', ir: 'manha' },
        { t: 'Dizer a Ilvane que vão buscá-la', fx: [{ flag: 'h_prometeu_ilvane' }], ir: 'manha' }
      ]
    },
    luta: {
      txt: ['Teodric suspira como quem vê chuva chegando. "Eu avisei", diz, e tira a espada longa das costas. Dois juramentados largam a lenha e se colocam ao lado dele. Os outros seguram os bois.'],
      op: [
        { t: 'Lutar', luta: { inim: [['h_teodric_prologo', 1], ['h_juramentado_escolta', 2]], ok: 'luta_ok', fuga: 'luta_fuga', derrota: 'luta_derrota', titulo: 'O Inquisidor de Ferro' } },
        { t: 'Recuar, afinal', ir: 'decisao' }
      ]
    },
    luta_ok: {
      txt: ['Teodric cai de joelhos na lama da praça, com o sangue escorrendo da barba e a espada atravessada no chão à frente dele. Os dois recrutas estão caídos. Os outros juramentados não se mexem: esperam ordem.', '"Termina", ele diz, olhando para vocês sem medo. "Ou me deixa ir, e eu volto. É o que a Lei manda."'],
      op: [
        { t: 'Deixar o Inquisidor ir embora', ir: 'poupado' },
        { t: 'Terminar o serviço', ir: 'executado' }
      ]
    },
    poupado: {
      txt: [
        'Vocês abaixam as armas. Teodric se levanta devagar, apoiado na espada, e por um instante não sabe o que fazer com as mãos. Ninguém nunca o poupou.',
        '"A Lei vai lembrar de vocês", ele diz. Não soa como ameaça. Soa como alguém anotando uma dívida. Ele manda os juramentados recolherem os feridos e parte sem a lenha.'
      ],
      fx: [{ missao: 'h_inquisidor', etapa: 0 }, { flag: 'h_teo_poupado' }, { soma: 'h_teo_racha', v: 1 }, { rep: 'ferro', v: -1 }, { rep: 'igreja', v: 1 }],
      op: [
        { t: 'Ver o Inquisidor partir', ir: 'manha' },
        { t: 'Gritar para ele não voltar', ir: 'manha' }
      ]
    },
    executado: {
      txt: ['{ator} dá o golpe. Teodric não fecha os olhos. A lâmina entra no pescoço, e o Inquisidor tomba na lama, ao lado do poste de ferro onde a vila acorrenta os seus mortos. Os juramentados recolhem o corpo sem uma palavra e partem para o norte.', 'Ilvane olha para {ator} por um tempo longo. "Ele não ia mentir para você", diz. "Era a única coisa boa nele."'],
      fx: [{ flag: 'h_teodric_morto' }, { trevas: 2, em: 'escolher' }, { rep: 'ferro', v: -2 }],
      op: [
        { t: 'Pregar os tornozelos do Inquisidor antes que levem o corpo', fx: [{ rep: 'povo', v: 1 }], ir: 'manha' },
        { t: 'Limpar a lâmina e não dizer nada', ir: 'manha' }
      ]
    },
    luta_fuga: {
      txt: ['Vocês recuam com Ilvane para dentro da névoa do brejo, e ninguém os segue lá dentro. Do meio dos juncos, veem a fumaça subir do lado da abadia. Teodric carregou os doentes para fora antes de acender a lenha: vocês o veem de longe, com um velho nos braços, botando o homem na grama com cuidado. Depois queima a casa.'],
      fx: [{ missao: 'h_inquisidor', etapa: 0 }, { flag: 'h_abadia_queimada' }, { rep: 'igreja', v: -1 }],
      op: [
        { t: 'Esperar a fumaça baixar', ir: 'manha' },
        { t: 'Segurar Ilvane, que quer voltar', ir: 'manha' }
      ]
    },
    luta_derrota: {
      txt: ['Quando {voces} acorda{m}, é meio-dia e a cabeça dói como se tivesse levado uma martelada. A noviça Nádia troca os panos das feridas de vocês, chorando. Do lado da abadia ainda sobe fumaça.', '"Ele levou a irmã", ela diz. "Disse que vocês lutaram pela coisa errada com a coragem certa. E mandou eu cuidar de vocês."'],
      fx: [{ missao: 'h_inquisidor', etapa: 0 }, { flag: 'h_ilvane_presa' }, { flag: 'h_ilvane_fora' }, { flag: 'h_abadia_queimada' }, { cura: '1d8', em: 'todos' }],
      op: [
        { t: 'Levantar e procurar Corvin', ir: 'manha' },
        { t: 'Prometer à noviça que vão buscar a irmã', fx: [{ flag: 'h_prometeu_ilvane' }], ir: 'manha' }
      ]
    },
    manha: {
      txt: [
        'O sol sobe sobre uma vila que conta seus mortos. Os coveiros pregam tornozelos em fila, na praça, e as viúvas lavam os rostos antes. Ninguém chora alto em Vau-das-Lápides. Dizem que atrai.',
        'Corvin leva vocês até o Moinho dos Corvos, que gira devagar sem vento nenhum, e serve mingau quente em tigelas lascadas. Os corvos pousam nas vigas e olham a comida. Ele os chama pelo nome.'
      ],
      extra: [
        { se: { flag: 'h_ilvane_presa' }, txt: '"Vamos tirar Ilvane de lá", diz Corvin, mexendo o mingau com força demais. "Na Forca Alta só queimam às sextas, depois dos enforcamentos. A gente tem tempo. Pouco, mas tem."' },
        { se: { flag: 'h_teodric_morto' }, txt: '"Ferro vai mandar outro no lugar dele", diz Corvin. "Sempre manda. E o próximo talvez minta."' },
        { se: { flag: 'h_abadia_queimada' }, txt: 'Da janela do moinho dá para ver o telhado da abadia, preto e aberto para o céu.' },
        { se: { flag: 'h_marta_morta' }, txt: 'O Caixão Sorridente está fechado. Alguém pendurou um pano preto na porta.' },
        { se: { flag: 'h_bertel_morto' }, txt: 'Os coveiros trabalham sem o velho Bertel, e trabalham pior. Ninguém sabe onde ele guardava as pás boas.' }
      ],
      fx: [{ xp: 100 }, { flag: 'prologo_fim' }, { missao: 'h_noite', fim: 'concluida' }, { missao: 'h_pilares', etapa: 0 }, { log: 'Vau-das-Lápides sobreviveu à Noite do Dobre. O badalo do sino falso ficou com o grupo.' }],
      op: [
        { t: 'Perguntar a Corvin por que os mortos não ficam enterrados', ir: 'pergunta' },
        { t: 'Comer o mingau em silêncio', ir: 'pedido' }
      ]
    },
    pergunta: {
      txt: ['Corvin sopra a colher. "Sempre foi assim, desde que o avô do meu avô era menino. A terra devolve. Por quê?" Ele dá de ombros. "Pergunte à Ilvane. Ela tem uma resposta. Só não sei se vai querer dar." E muda de assunto rápido demais.'],
      fx: [{ soma: 'h_saber', v: 1 }],
      op: [
        { t: 'Deixar o assunto morrer', ir: 'pedido' },
        { t: 'Notar que ele mudou de assunto', fx: [{ soma: 'h_suspeita', v: 1 }], ir: 'pedido' }
      ]
    },
    pedido: {
      txt: ['Depois do mingau, Corvin limpa as mãos no casaco e aponta o saco onde está o badalo. "Isso aí é o que a Ordem queria. Vão voltar para buscar. Eu tenho um esconderijo no moinho que nem os corvos acham." Ele estende a mão aberta, sem pressa. "Se quiserem, eu guardo."'],
      op: [
        { t: 'Entregar o badalo a Corvin', fx: [{ tira: 'badalo' }, { flag: 'h_badalo_corvin' }], ir: 'fim_entregou' },
        { t: 'Guardar o badalo com vocês', ir: 'fim_guardou' },
        { t: 'Observar as mãos de Corvin enquanto ele pede', se: { semFlag: 'h_intu_maos' }, teste: { per: 'intuicao', cd: 13, quem: 'melhor' }, ok: 'maos_ok', falha: 'maos_falha' }
      ]
    },
    maos_ok: {
      txt: ['A mão aberta de Corvin não treme por cansaço. Treme do jeito que treme a mão de um bêbado diante do copo cheio. Ele percebe, fecha os dedos e ri. "Frio", diz. "O moinho é frio de manhã."'],
      fx: [{ flag: 'h_intu_maos' }, { soma: 'h_suspeita', v: 1 }],
      op: [
        { t: 'Entregar o badalo assim mesmo', fx: [{ tira: 'badalo' }, { flag: 'h_badalo_corvin' }], ir: 'fim_entregou' },
        { t: 'Dizer que preferem ficar com ele', ir: 'fim_guardou' }
      ]
    },
    maos_falha: {
      txt: ['As mãos de Corvin são mãos de trabalhador: rachadas, com calos de corda de sino e uma queimadura velha no polegar. Nada nelas chama a atenção.'],
      fx: [{ flag: 'h_intu_maos' }],
      op: [
        { t: 'Entregar o badalo a Corvin', fx: [{ tira: 'badalo' }, { flag: 'h_badalo_corvin' }], ir: 'fim_entregou' },
        { t: 'Guardar o badalo com vocês', ir: 'fim_guardou' }
      ]
    },
    fim_entregou: {
      txt: ['Corvin embrulha o badalo num pano de prato com uma delicadeza estranha, como quem embrulha um passarinho morto, e o leva escada acima. Quando volta, está sorrindo. "Pronto. Agora é problema meu."', 'Lá fora, Vau-das-Lápides começa a enterrar seus mortos. A estrada sai da vila para todos os lados: para o norte, onde fica Ferro; para o leste, para o Vale Pútrido; para o porto, a oeste. Ninguém aqui vai explicar nada a vocês de graça.'],
      op: [
        { t: 'Partir, com a cabeça cheia de perguntas', fim: true },
        { t: 'Ficar mais um pouco ajudando os coveiros', fx: [{ rep: 'povo', v: 1 }, { dias: 1 }], fim: true }
      ]
    },
    fim_guardou: {
      txt: ['Corvin recolhe a mão e a enfia no bolso do casaco. "Melhor assim, talvez", diz, sem olhar para o saco. "Mas não durmam em cima dele em lugar que não conhecem."', 'Lá fora, Vau-das-Lápides começa a enterrar seus mortos. A estrada sai da vila para todos os lados: para o norte, onde fica Ferro; para o leste, para o Vale Pútrido; para o porto, a oeste. Ninguém aqui vai explicar nada a vocês de graça.'],
      op: [
        { t: 'Partir, com a cabeça cheia de perguntas', fim: true },
        { t: 'Ficar mais um pouco ajudando os coveiros', fx: [{ rep: 'povo', v: 1 }, { dias: 1 }], fim: true }
      ]
    }
  }
});
