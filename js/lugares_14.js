/* Crônicas de Vaelmor — lugares do mundo aberto, parte 14: a segunda leva do Cinzal (Terra Magra em lugares_13.js).
   Chegadas, rumores e missões dos lugares m2_ de js/mundo_2.js (segunda leva). Prefixo l_.
   Cinzal: Sarjeta de Ouro, Fornalha dos Ourives, Portão dos Quatro Selos (missão l_m_portao_selos, nv 6),
   Praia de Vidro, Aldeia dos Apagadores e Farol de Brasa. */
'use strict';
C.arquivo('lugares');

/* ======================================================================
   Criaturas e objetos desta parte
   ====================================================================== */
C.monstro('l_farol_brasa_marujo', { n: 'Marujo do Coral', tipo: 'humanoide', nd: '1', ca: 14, pv: 27, m: [2, 2, 1, 0, 0, -1],
  ac: [{ n: 'Tridente', a: 4, d: '1d8+2', t: 'perf' }, { n: 'Arpão de Corda', a: 4, d: '1d6+2', t: 'perf', dist: 1, c: ['contido', 1, 'for', 12] }], ouro: '2d8',
  desc: 'Marinheiro das barcas brancas da Imperatriz, de pele rachada de sal e olhos que não piscam no escuro.' });
C.item('l_portao_selos_urna', { n: 'Urna de Cinza Fria', k: 'chave', $: 0,
  desc: 'Um pote grande de barro cheio de cinza das fornalhas apagadas. Lá dentro, encolhida, uma mulher que queima há trezentos anos. O barro está morno.' });

/* ======================================================================
   CINZAL
   ====================================================================== */

/* ---------- Sarjeta de Ouro ---------- */
C.pnj('l_sarjeta_jefte', { n: 'Jefté Dente-de-Ouro', desc: 'Chefe da turma que trabalha a Sarjeta de Ouro. Tem a boca cheia de ouro e a balança sempre no cinto.' });
C.pnj('l_sarjeta_boaz', { n: 'Boaz Escaldado', desc: 'Catador da turma da Sarjeta. Escorregou, e o fio de ouro derretido endureceu em volta do braço dele.' });
C.pnj('l_sarjeta_jael', { n: 'Jael Escaldada', desc: 'Mulher de Boaz. Catadora de luvas de couro molhado, que não pede nada a ninguém, até hoje.' });

C.cena('l_sarjeta_ouro', {
  t: 'O Braço de Ouro',
  nos: {
    ini: {
      txt: [
        'A leste de Qal-Vitra, a pedra se abre numa ravina estreita, e pelo fundo dela escorre um fio de ouro derretido que nunca para. Desce devagar, brilhando como um pavio, e endurece nas pedras em dobras que parecem cera de vela. O calor bate no rosto como a boca de um forno. Os catadores trabalham ali de luvas de couro encharcado, soltando com ganchos o ouro que esfriou.',
        'Quando {voces} chega{m}, há gritos. Um catador escorregou e enfiou o braço no fio. O ouro endureceu em volta dele, do pulso ao cotovelo, e o prendeu na pedra. O homem, Boaz, está vivo. Parou de gritar há pouco, e isso é pior. O cheiro de carne cozida sobe pela ravina.',
        'O chefe da turma, Jefté Dente-de-Ouro, chega com a balança no cinto e o sorriso cheio de ouro. — O ouro em volta do braço é da turma. A lei é essa: o que se cata é de quem catou, e se divide na balança. Se tirar com talhadeira, estraga o pingo. Se tirar o braço no cotovelo, o pingo sai inteiro.',
        'A mulher de Boaz, Jael, está ajoelhada ao lado dele, segurando a cabeça do marido longe do fio. — Cortem o ouro — ela diz, sem olhar para o chefe. — O braço é dele.'
      ],
      fx: [{ flag: 'l_c_sarjeta_ouro' }],
      op: [
        { t: 'Talhar o ouro em volta do braço, lasca por lasca, sem ferir mais', teste: { atr: 'des', cd: 14 }, ok: 'talhou', falha: 'braco' },
        { t: 'Pagar à turma o valor do ouro em volta do braço (25 po)', se: { ouro: 25 }, mostrar: 'O chefe pesa com o olho e cobra 25 po', fx: [{ ouro: -25 }], ir: 'talhou' },
        { t: 'Cortar o braço pelo cotovelo, depressa, antes que o fogo suba', ir: 'braco' },
        { t: 'Ir embora: na Sarjeta, a lei é da turma', fim: true }
      ]
    },
    talhou: {
      txt: [
        'O ouro sai em lascas grossas, quentes, que a turma recolhe com os ganchos antes que esfriem no chão. Por baixo, o braço de Boaz está cozido até o osso da mão. A mão está perdida. O braço, não.',
        'Jael enrola o braço do marido em cinza fria das fornalhas apagadas, como se faz no Cinzal, e passa um dedo sujo de cinza na testa de cada um de vocês. O chefe pesa as lascas na balança, resmunga e, de má vontade, oferece uma parte a quem talhou.'
      ],
      fx: [{ flag: 'l_sarjeta_talhou' }, { rep: 'povo', v: 1 }, { xp: 150 }],
      op: [
        { t: 'Recusar a parte do ouro e mandar que vá para Boaz', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Aceitar a parte do chefe (10 po)', fx: [{ ouro: 10 }], fim: true },
        { t: 'Ir embora antes que alguém mais escorregue', fim: true }
      ]
    },
    braco: {
      txt: [
        'O corte é rápido, porque tem de ser. Boaz acorda no meio e desmaia de novo, e Jael segura a cabeça dele contra o peito com tanta força que deixa marcas. O coto é selado ali mesmo, na pedra quente da ravina, e o cheiro fica na roupa de {voces} por dias.',
        'O chefe solta da pedra o braço de ouro com a mão dentro, inteiro, como uma estátua, e põe na balança. — Pelo peso — ele diz, satisfeito —, a mão vale como ouro. — A turma ri. Jael cospe no chão, entre as botas do chefe.'
      ],
      fx: [{ flag: 'l_sarjeta_braco' }],
      op: [
        { t: 'Exigir que a parte do ouro do braço seja de Boaz', teste: { per: 'intimidacao', cd: 14 }, ok: 'parte', falha: 'riso' },
        { t: 'Ir embora com o cheiro na roupa', fim: true }
      ]
    },
    parte: {
      txt: [
        'O chefe pensa na balança, pensa na turma, pensa em {ator}. Depois tira o braço de ouro do prato e o entrega a Jael, com a mão dentro. — Herança se tira da boca — ele diz, mostrando os dentes. — Esta aí se tira do braço. É dele.',
        'Jael não agradece. Embrulha o braço de ouro num pano e o põe nas costas como quem carrega um filho. Vão ter com que pagar o sal, quando a hora de Boaz chegar.'
      ],
      fx: [{ rep: 'povo', v: 1 }, { xp: 120 }],
      op: [
        { t: 'Ajudar Jael a levar Boaz até o Posto da Brasa', fim: true },
        { t: 'Dizer "cinza fria" e seguir viagem', fim: true }
      ]
    },
    riso: {
      txt: [
        'O chefe ri e a turma ri com ele. Na Sarjeta, a balança não se discute. O braço de ouro vai para o saco da turma. Boaz, quando acordar, vai ter um coto, uma dívida de sal e uma mulher que não fala mais com ninguém da turma.',
        '— Volta antes do escuro — Jael diz a {voces}, que é o jeito do Cinzal de dizer que não há mais nada a fazer ali.'
      ],
      op: [
        { t: 'Voltar antes do escuro', fim: true },
        { t: 'Deixar a ração do dia ao lado de Boaz', se: { item: 'racao' }, mostrar: 'Ninguém do grupo tem ração', fx: [{ tira: 'racao' }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Olhar o chefe nos olhos e prometer que se lembra do rosto dele', fim: true }
      ]
    }
  }
});
C.chegada('m2_sarjeta_ouro', { cena: 'l_sarjeta_ouro', uma: 1 });
C.rumor({ reg: 'cinzal', txt: 'A leste de Qal-Vitra há uma ravina onde o ouro derretido da cidade escorre num fio que nunca para: a Sarjeta de Ouro. A turma de lá não aceita estranho a menos de um tiro de pedra.', descobre: 'm2_sarjeta_ouro' });

/* ---------- Fornalha dos Ourives ---------- */
C.pnj('l_fornalha_debora', { n: 'Débora Ourinho', desc: 'Ourives moça da Fornalha, de tosse funda de cadinho. Guarda os cunhos de Ferro quando é a vez dela.' });
C.pnj('l_fornalha_haller', { n: 'Inspetor Gerd Haller', desc: 'Inspetor da casa da moeda de Ferro, enviado ao Cinzal para achar quem cunha as moedas perfeitas do Rei.' });

C.cena('l_fornalha_ourives', {
  t: 'Os Cunhos do Rei',
  nos: {
    ini: {
      txt: [
        'A Fornalha dos Ourives é uma rua de oficinas baixas, encostadas umas nas outras, com chaminés de barro que soltam uma fumaça amarela e doce. Lá dentro, homens e mulheres de pulmão chiado refundem o ouro catado em Qal-Vitra e batem moedas dos quatro impérios, perfeitas, com a cara de cada imperador. Todo mundo sabe. Ninguém prova. Os cunhos mudam de esconderijo a cada noite.',
        'Hoje há um inspetor de Ferro na rua, com dois juramentados. Entra oficina por oficina, revira cadinhos, apalpa catadores. Não revista ninguém de pele inteira: forasteiro não tem cara de quem cunha moeda.',
        'Uma ourives moça, de tosse funda, esbarra em {lider} na esquina e deixa nas mãos dele um embrulho de pano pesado. — Os cunhos do Rei de Ferro — ela sussurra. — Se acharem comigo, sobem doze de nós na forca do Posto. Vocês são pele inteira. Pele inteira ninguém revista. — E some na fumaça.'
      ],
      fx: [{ flag: 'l_c_fornalha_ourives' }],
      op: [
        { t: 'Guardar o embrulho e passar pelo inspetor como quem não sabe de nada', teste: { per: 'enganacao', cd: 14 }, ok: 'passou', falha: 'revista' },
        { t: 'Entregar o embrulho ao inspetor', ir: 'entregou' },
        { t: 'Correr atrás da moça e devolver o embrulho: o problema é dela', ir: 'devolveu' }
      ]
    },
    passou: {
      txt: [
        'O inspetor olha para {voces}, olha para as botas, para as mãos sem queimadura, e passa. — Pele inteira — ele resmunga para o juramentado, como quem diz turista. Atrás dele, a rua inteira solta o ar.',
        'Na beira da duna, ao entardecer, a ourives aparece para buscar o embrulho. Chama-se Débora Ourinho. Paga com um punhado de moedas novas de Ferro, que brilham demais. — São tão boas quanto as dele — ela diz, e tosse. — Talvez melhores. As nossas pelo menos têm ouro de verdade.'
      ],
      fx: [{ ouro: 25 }, { rep: 'povo', v: 1 }, { rep: 'ferro', v: -1 }, { xp: 150 }, { flag: 'l_fornalha_passou' }],
      op: [
        { t: 'Perguntar a Débora se ela não tem medo do que respira', fim: true },
        { t: 'Morder uma das moedas, como fazem os desconfiados', fim: true }
      ]
    },
    revista: {
      txt: [
        'Desta vez o inspetor para. Algo no jeito de {ator} segurar a mochila o incomoda. — Abram — ele diz, e os dois juramentados se põem de cada lado, de mão no punho da espada. A rua inteira para de bater.'
      ],
      op: [
        { t: 'Lutar com os juramentados antes que abram a mochila', luta: { inim: [['juramentado', 2]], ok: 'fuga', titulo: 'Os juramentados do inspetor' } },
        { t: 'Dizer que acharam o embrulho na estrada e entregá-lo', ir: 'entregou' }
      ]
    },
    fuga: {
      txt: [
        'Os juramentados caem com a marca do peito ardendo, e o inspetor foge pela fumaça gritando o nome do Rei. Em uma hora a Fornalha inteira desmonta as oficinas e esconde tudo: cadinhos, cunhos, ouro, gente. Débora aparece de onde ninguém viu, pega o embrulho e beija {ator} na testa.',
        '— Agora vocês têm cara de quem cunha moeda — ela diz. — Bem-vindos.'
      ],
      fx: [{ rep: 'ferro', v: -2 }, { rep: 'povo', v: 1 }, { xp: 150 }, { flag: 'l_fornalha_luta' }],
      op: [
        { t: 'Sair do Cinzal pela estrada da duna', fim: true },
        { t: 'Aceitar o gole de água que a rua oferece', fim: true }
      ]
    },
    entregou: {
      txt: [
        'O inspetor desembrulha os cunhos devagar, como quem abre um presente, e sorri pela primeira vez. Paga em moeda limpa, de Ferro, cunhada em Ferrumgard. — O Rei agradece a quem tem a pele inteira.',
        'Na manhã seguinte há doze ourives na forca do Posto da Brasa, e a cabeça da mais moça num pote de água na entrada, para quem passar ver. A Fornalha não fecha. Na semana seguinte, as moedas perfeitas voltam a correr.'
      ],
      fx: [{ ouro: 20 }, { rep: 'ferro', v: 1 }, { rep: 'povo', v: -2 }, { trevas: 1, em: 'lider' }, { flag: 'l_fornalha_entregou' }],
      op: [
        { t: 'Gastar as moedas do Rei longe dali', fim: true },
        { t: 'Não passar pela entrada do Posto', fim: true }
      ]
    },
    devolveu: {
      txt: [
        'A moça olha para o embrulho nas mãos de {lider} como quem olha uma sentença. Pega, aperta contra o peito e entra na oficina mais próxima, onde o cadinho está aceso.',
        'Naquela noite sai fumaça demais da Fornalha. De manhã, o inspetor vai embora sem cunho nenhum e com um ourives velho amarrado na sela, que confessou tudo sozinho, e que ninguém viu cunhar uma moeda em vinte anos.'
      ],
      fx: [{ flag: 'l_fornalha_devolveu' }, { xp: 80 }],
      op: [
        { t: 'Perguntar quem era o velho', fim: true },
        { t: 'Ir embora sem perguntar nada', fim: true }
      ]
    }
  }
});
C.chegada('m2_fornalha_ourives', { cena: 'l_fornalha_ourives', uma: 1 });
C.rumor({ reg: ['cinzal', 'terra_magra'], txt: 'Entre o Posto da Brasa e Qal-Vitra há uma rua de ourives que batem moedas dos quatro impérios, perfeitas, com ouro da cidade queimada. Ferro mandou um inspetor para achar os cunhos.', descobre: 'm2_fornalha_ourives' });

/* ---------- Portão dos Quatro Selos · missão O Que Bate do Outro Lado ---------- */
C.pnj('l_portao_noemi', { n: 'Noemi Crosta', desc: 'Catadora velha que passa as manhãs sentada junto ao Portão dos Quatro Selos, com uma moringa de água, ouvindo quem bate do outro lado.' });
C.pnj('l_portao_agata', { n: 'Ágata da Rua dos Ourives', desc: 'Uma moradora de Qal-Vitra que queima há trezentos anos e bate no portão sul todo dia, na mesma hora, pedindo sal.' });

C.missao('l_m_portao_selos', {
  n: 'O Que Bate do Outro Lado', tipo: 'secundaria', reg: 'cinzal', nv: 6, grupo: 'qualquer',
  desc: 'Há trezentos anos alguém bate no Portão dos Quatro Selos, todo dia na mesma hora, pedindo sal. Ninguém quer ser o primeiro a quebrar um selo.',
  etapas: ['Entrar pelos arcos do Portão dos Quatro Selos e achar quem bate do outro lado, sem quebrar nenhum selo.', 'Levar a urna de cinza fria com Ágata até a Aldeia dos Apagadores, que guarda sal antigo.', 'Decidir, na Aldeia dos Apagadores, o que fazer com o sal e com Ágata.']
});

C.cena('l_portao_selos', {
  t: 'Os Quatro Selos',
  nos: {
    ini: {
      txt: [
        'O portão sul de Qal-Vitra tem duas folhas de ferro mais altas que uma casa, e o ferro ainda está morno na palma da mão. Na fresta entre as folhas, em fila, estão os quatro selos de bronze da noite do fogo: o martelo de Ferro, a folha da Seiva, o olho-espelho de Sahrim e o coral do Véu. Estão intactos há trezentos anos. Nenhum império quer ser o primeiro a quebrar o seu.',
        'Ao amanhecer passa a ronda da Vigília dos Quatro: quatro soldados, um de cada coroa. Cada um confere só o próprio selo, passa o dedo, assente e vai embora, sem olhar para os outros três.',
        'Então se ouve. Do outro lado do ferro, alguém bate: três batidas lentas, uma pausa, duas rápidas. Uma velha catadora sentada ao lado do portão, com uma moringa de água no colo, nem levanta a cabeça.',
        '— Todo dia, nessa hora, há trezentos anos — ela diz. — Sempre igual. Os velhos diziam que é uma mulher, e que ela quer sal. Eu me chamo Noemi. Venho ouvir. Mais ao sul tem a Praia de Vidro, para onde os que fugiram correram naquela noite. Ninguém bate de lá.'
      ],
      fx: [{ flag: 'l_c_portao_selos' }, { descobre: 'm2_praia_vidro' }],
      op: [
        { t: 'Bater de volta no portão: três lentas e duas rápidas', ir: 'resposta' },
        { t: 'Perguntar a Noemi se há outro jeito de entrar sem tocar nos selos', ir: 'arcos' },
        { t: 'Ir embora: o que está selado há trezentos anos fica selado', fim: true }
      ]
    },
    resposta: {
      txt: [
        'Silêncio. Depois, do outro lado, uma tempestade de batidas, muitas, desesperadas, de punhos que já não são de carne. E uma voz pela fresta, chiando como gordura no fogo: — Sal. Sal. Por favor. Eu quero dormir.',
        'E um nome, dito com cuidado, como quem tem medo de esquecer: — Ágata. Da Rua dos Ourives.',
        'Noemi põe a moringa no chão. Pela primeira vez, alguém responde ao portão, e ela chora sem barulho, do jeito que se chora no Cinzal.'
      ],
      op: [
        { t: 'Prometer a Ágata, pela fresta, que alguém vai buscá-la', ir: 'aceitou' },
        { t: 'Perguntar a Noemi se há outro jeito de entrar', ir: 'arcos' },
        { t: 'Afastar-se do portão em silêncio', fim: true }
      ]
    },
    arcos: {
      txt: [
        'Noemi aponta as laterais do portão, onde a muralha tem arcos de ronda meio desabados. — Por ali se passa por dentro da muralha sem tocar nas folhas nem nos selos. Os catadores não vão: lá dentro anda a guarda velha da cidade, queimando. E não se carrega um queimado sem se queimar junto.',
        'Ela levanta o pano que cobre um pote grande de barro, a seu lado. Está cheio de cinza fria das fornalhas apagadas. — Guardei para mim. Para a minha vez. Não vou precisar a tempo. Quem está no pote de cinza fria não queima quem carrega.'
      ],
      op: [
        { t: 'Aceitar a urna e prometer trazer quem bate', ir: 'aceitou' },
        { t: 'Bater de volta no portão antes de decidir', ir: 'resposta' },
        { t: 'Recusar: ninguém pediu isso a vocês', fim: true }
      ]
    },
    aceitou: {
      txt: [
        'Noemi entrega a urna de cinza fria com as duas mãos, como quem entrega um filho para batizar. — Entrem pelos arcos na hora mais fria, antes do amanhecer. Não toquem nos selos. Se um quebra, os quatro impérios vêm saber quem foi, e não vêm conversar.',
        '— E quando ela estiver no pote, levem para os Apagadores, a leste da praia. Eles guardam um barril de sal velho há trezentos anos. Para a última brasa, dizem. Ela não é a última. Mas está cansada.'
      ],
      fx: [{ missao: 'l_m_portao_selos', etapa: 0 }, { item: 'l_portao_selos_urna' }],
      op: [
        { t: 'Entrar pelos arcos agora', cena: 'l_portao_selos_arcos' },
        { t: 'Esperar outro dia, com mais força', fim: true }
      ]
    }
  }
});

C.cena('l_portao_selos_aceitar', {
  t: 'Noemi e o Portão',
  nos: {
    ini: {
      txt: [
        'Noemi continua no mesmo lugar, com a moringa no colo e o pote de cinza fria ao lado. Do outro lado do ferro, na hora de sempre, alguém bate: três lentas, duas rápidas. — Ela ainda bate — diz a velha. — E eu ainda guardo o pote.'
      ],
      op: [
        { t: 'Aceitar a urna e prometer trazer quem bate', fx: [{ missao: 'l_m_portao_selos', etapa: 0 }, { item: 'l_portao_selos_urna' }], ir: 'pronto' },
        { t: 'Ir embora de novo', fim: true }
      ]
    },
    pronto: {
      txt: ['— Antes do amanhecer, pelos arcos — Noemi repete. — E não toquem nos selos.'],
      op: [
        { t: 'Entrar pelos arcos agora', cena: 'l_portao_selos_arcos' },
        { t: 'Entrar outro dia', fim: true }
      ]
    }
  }
});

C.cena('l_portao_selos_arcos', {
  t: 'Dentro da Muralha',
  nos: {
    ini: {
      txt: [
        'O arco de ronda dá num corredor estreito por dentro da muralha, e o calor ali é o de uma porta de forno aberta. As paredes suam vidro. {Voces} anda{m} curvado{s}, com a urna de cinza fria abraçada, pisando em degraus que estalam.',
        'Mais adiante, no corredor, a guarda velha de Qal-Vitra ainda faz a ronda: três vultos em brasa, de lança derretida no ombro, indo e voltando pelo mesmo trecho, como fazem há trezentos anos. Atrás deles, o corredor desce para dentro da cidade.'
      ],
      op: [
        { t: 'Esperar a ronda passar, escondidos nas reentrâncias da muralha', teste: { per: 'furtividade', cd: 15 }, ok: 'agata', falha: 'ronda' },
        { t: 'Abrir caminho pela guarda em brasa', luta: { inim: [['inquieto_chamas', 3], ['brasa_viva', 3]], ok: 'agata', fuga: 'saiu', titulo: 'A guarda velha de Qal-Vitra' } },
        { t: 'Voltar para fora enquanto ainda dá', ir: 'saiu' }
      ]
    },
    ronda: {
      txt: ['Um dos vultos para. A cabeça em brasa vira devagar para a reentrância onde {voces} {estao}. A lança derretida se ergue.'],
      op: [
        { t: 'Lutar no corredor', luta: { inim: [['inquieto_chamas', 3], ['brasa_viva', 3]], ok: 'agata', fuga: 'saiu', titulo: 'A guarda velha de Qal-Vitra' } },
        { t: 'Correr de volta para o arco', fx: [{ dano: '2d6', t: 'fogo', em: 'aleatorio' }], ir: 'saiu' }
      ]
    },
    agata: {
      txt: [
        'O corredor termina numa pracinha do lado de dentro do portão, de chão de vidro preto. Encostada nas folhas de ferro, de joelhos, há uma mulher feita de brasa, com os nós dos dedos gastos até o osso de fogo, batendo: três lentas, duas rápidas. Ela se vira. O rosto é uma crosta acesa, e os olhos ainda são olhos.',
        '— Sal — ela diz. — Eu quero dormir.',
        'Quando a urna se abre, Ágata entra nela como quem entra numa cama: encolhe, encolhe, e a cinza fria chia e fumega por cima dela. O barro fica morno nas mãos de quem carrega. Lá de dentro vem um suspiro comprido, de trezentos anos.'
      ],
      fx: [{ flag: 'l_portao_agata' }, { xp: 250 }, { missao: 'l_m_portao_selos', etapa: 1 }, { descobre: 'm2_apagadores' }],
      op: [
        { t: 'Perguntar a Ágata por que só ela bate', ir: 'pergunta' },
        { t: 'Carregar a urna para fora pelos arcos, depressa', fim: true }
      ]
    },
    pergunta: {
      txt: [
        'A voz sai da urna, abafada pela cinza. — Os outros esqueceram como se bate. Eu não deixei. Três lentas e duas rápidas era o jeito da minha filha bater na porta de casa. Ela correu para o mar naquela noite. Eu fiquei para fechar a oficina. — Uma pausa. — Bater era o jeito de ela saber onde eu estava.'
      ],
      op: [
        { t: 'Prometer que ela vai dormir', fim: true },
        { t: 'Carregar a urna em silêncio', fim: true }
      ]
    },
    saiu: {
      txt: [
        '{Voces} volta{m} pelos arcos com a urna vazia e o cabelo chamuscado. Lá fora, Noemi não pergunta nada. Amanhã, na hora de sempre, alguém vai bater no portão.'
      ],
      op: [
        { t: 'Prometer a Noemi voltar', fim: true },
        { t: 'Sentar ao lado dela e esperar a batida', fim: true }
      ]
    }
  }
});
C.chegada('m2_portao_selos', { cena: 'l_portao_selos', uma: 1 });
C.acao('m2_portao_selos', { t: 'Sentar com a velha Noemi junto ao portão', cena: 'l_portao_selos_aceitar', se: [{ flag: 'l_c_portao_selos' }, { missao: 'l_m_portao_selos', estado: 'nova' }], missao: 'l_m_portao_selos', ico: 'fala' });
C.acao('m2_portao_selos', { t: 'Entrar pelos arcos de ronda do portão', cena: 'l_portao_selos_arcos', se: { missao: 'l_m_portao_selos', etapa: 0 }, missao: 'l_m_portao_selos', ico: 'porta' });
C.rumor({ reg: 'cinzal', txt: 'No portão sul de Qal-Vitra há quatro selos de bronze, um de cada império, intactos há trezentos anos. Todo dia, na mesma hora, alguém bate do lado de dentro.', descobre: 'm2_portao_selos' });

/* ---------- Praia de Vidro ---------- */
C.pnj('l_praia_nata', { n: 'Natã Escaldado', desc: 'Chefe dos pescadores da Praia de Vidro. Anda de tamanco de madeira grossa e quebra a remo o que o mar devolve.' });

C.cena('l_praia_vidro', {
  t: 'O Que o Mar Devolve',
  nos: {
    ini: {
      txt: [
        'A Praia de Vidro é verde e cortante. Na noite do fogo, o calor que desceu de Qal-Vitra fundiu a areia, e o mar nunca conseguiu desfazer o que o fogo fez. As ondas quebram com barulho de louça. Na beira, a água é morna, e os pescadores do Cinzal andam de tamancos de madeira grossa catando os peixes que o calor cozinha vivos.',
        'Ao amanhecer, alguém grita. Uma coisa está saindo do mar. É uma figura de vidro escuro, do tamanho de uma pessoa, com a água escorrendo pelos ombros, andando devagar praia acima, na direção de Qal-Vitra. A cada passo, um estalo, como gelo em rio.',
        'Os pescadores correm com remos e malhos. O chefe deles, Natã Escaldado, nem diminui o passo. — Todo ano sai um. São os que correram para o mar naquela noite. É vidro bom, e a Vidraria paga bem. É nosso.',
        'A figura para no meio da praia e ergue a mão fechada. Dentro do vidro, na palma, brilha uma coisa pequena e dourada. Ao longe, na estrada do leste, uma fileira de gente carrega baldes de água do mar na direção da cidade.'
      ],
      extra: [{ se: { flag: 'l_portao_agata' }, txt: 'Então a figura bate no próprio peito de vidro: três batidas lentas, uma pausa, duas rápidas.' }],
      fx: [{ flag: 'l_c_praia_vidro' }, { descobre: 'm2_apagadores' }],
      op: [
        { t: 'Deixar os pescadores quebrarem a figura e ficar com uma parte do vidro', ir: 'quebrou' },
        { t: 'Ficar entre a figura e os remos', teste: { per: 'intimidacao', cd: 14 }, ok: 'andou', falha: 'briga' },
        { t: 'Tocar a mão de vidro e tentar entender o que ela quer', teste: { per: 'religiao', cd: 14 }, ok: 'fala', falha: 'quebrou' },
        { t: 'Ir embora pela praia, de tamanco emprestado', fim: true }
      ]
    },
    quebrou: {
      txt: [
        'Os remos descem. O vidro estala, racha e cai em pedaços grandes e verdes, que os pescadores recolhem em cestos, com cuidado para não cortar as mãos. Não sai sangue de dentro. Sai água do mar, e um cheiro de queimado muito antigo.',
        'No meio dos cacos, Natã acha a coisa dourada que a figura segurava: um anel de casamento de ouro de Qal-Vitra, com dois nomes gravados por dentro, na língua velha da cidade. Ele o joga para {lider}, junto com a parte do vidro. — A parte de quem olhou.'
      ],
      fx: [{ ouro: 12 }, { flag: 'l_praia_quebrou' }],
      op: [
        { t: 'Guardar o anel e a parte do vidro', fim: true },
        { t: 'Jogar o anel de volta no mar', fx: [{ ouro: -4 }, { trevas: -1, em: 'lider' }], fim: true }
      ]
    },
    briga: {
      txt: [
        'Natã ri na cara de {ator}. — Forasteiro defendendo vidro? — Os pescadores fecham o cerco, de remo erguido. São pobres, magros e queimados, e não vão largar o melhor dia do ano por causa de pele inteira.'
      ],
      op: [
        { t: 'Enfrentar os pescadores', luta: { inim: [['bandido', 4]], ok: 'andou', titulo: 'Os pescadores da Praia de Vidro' } },
        { t: 'Sair da frente e deixar que quebrem', ir: 'quebrou' }
      ]
    },
    andou: {
      txt: [
        'Os pescadores recuam, resmungando. A figura de vidro retoma a caminhada praia acima, estalando a cada passo, sem pressa, na direção da estrada de Qal-Vitra. Ninguém a segue. Quando ela some atrás das dunas, Natã cospe na areia e volta para o mar sem dizer nada.',
        'Alguém na Vigília dos Quatro, mais tarde, vai anotar que uma estátua de vidro foi vista na estrada do portão sul. E não vai saber o que fazer com essa anotação.'
      ],
      fx: [{ flag: 'l_praia_andou' }, { xp: 150 }],
      op: [
        { t: 'Ver a figura sumir nas dunas', fim: true },
        { t: 'Pedir desculpas a Natã pelo vidro perdido', fim: true }
      ]
    },
    fala: {
      txt: [
        'O vidro é frio, mais frio do que qualquer coisa no Cinzal. Quando {ator} encosta a mão, a figura soa como um sino pequeno, uma nota só, e por dentro do vidro dá para ver: é uma moça, de cabelo preso, de boca aberta como quem chama alguém.',
        'Os dedos de vidro se abrem com um estalo, e a coisa dourada cai na mão de {ator}: um anel de casamento de ouro de Qal-Vitra. Depois a figura se vira, devagar, e volta para o mar, e entra nele até sumir, como quem desistiu de chegar.'
      ],
      fx: [{ ouro: 20 }, { xp: 150 }, { flag: 'l_praia_anel' }],
      op: [
        { t: 'Guardar o anel com cuidado', fim: true },
        { t: 'Dar o anel a Natã, para que os pescadores não fiquem sem nada', fx: [{ ouro: -20 }, { rep: 'povo', v: 1 }], fim: true }
      ]
    }
  }
});
C.chegada('m2_praia_vidro', { cena: 'l_praia_vidro', uma: 1 });
C.rumor({ reg: 'cinzal', txt: 'Ao sul do Portão dos Quatro Selos há uma praia de vidro verde, onde as ondas quebram com barulho de louça. Todo ano sai do mar uma estátua de vidro andando, e os pescadores a quebram a remo.', descobre: 'm2_praia_vidro', se: { flag: 'l_c_portao_selos' } });

/* ---------- Aldeia dos Apagadores ---------- */
C.pnj('l_apagadores_sefora', { n: 'Séfora Fumo', desc: 'Apagadora moça que subiu numa carroça de areia para dizer o que ninguém dizia em trezentos anos: que é inútil.' });
C.pnj('l_apagadores_josue', { n: 'Josué Balde', desc: 'O mais velho dos Apagadores depois da morte de Matusalém. Carrega dois baldes desde os seis anos.' });

C.cena('l_apagadores', {
  t: 'O Balde de Matusalém',
  nos: {
    ini: {
      txt: [
        'A Aldeia dos Apagadores é uma fila. Da beira do mar até a estrada de Qal-Vitra, gente de todas as idades passa baldes de água salgada de mão em mão, e na ponta da fila as carroças de areia esperam a vez. Fazem isso há trezentos anos. Nunca apagaram uma única brasa. Dizem que, no dia em que pararem, o fogo sai da cidade.',
        'Hoje a fila está parada. O chefe, o velho Matusalém Balde, morreu ao amanhecer com um balde nas mãos, de velhice, a única morte calma que o Cinzal conhece. Pela lei da aldeia, o novo chefe é quem carregar mais baldes num dia. Os velhos já arregaçam as mangas.',
        'Mas uma moça subiu numa carroça de areia. Chama-se Séfora Fumo. — Trezentos anos e nenhuma brasa! — ela grita. — Nossos avós morreram carregando, nossos pais vão morrer carregando. Tem alga na praia, tem peixe na beira. Vamos viver! — Os velhos respondem com a lei: quem para de carregar é posto para a duna, sem cantil.'
      ],
      fx: [{ flag: 'l_c_apagadores' }],
      op: [
        { t: 'Apoiar Séfora: viver vale mais que apagar', teste: { per: 'persuasao', cd: 14 }, ok: 'sefora', falha: 'expulsa' },
        { t: 'Carregar baldes o dia inteiro ao lado dos velhos, pela memória de Matusalém', teste: { sv: 'con', cd: 14, quem: 'grupo' }, ok: 'velhos', falha: 'velhos', falhaFx: [{ dano: '1d6', t: 'fogo', em: 'todos' }] },
        { t: 'Propor um meio-termo: metade carrega, metade planta alga', teste: { per: 'persuasao', cd: 16 }, ok: 'meio', falha: 'expulsa' },
        { t: 'Ir embora: fé de balde não é assunto de vocês', fim: true }
      ]
    },
    sefora: {
      txt: [
        'Os jovens descem da fila um por um e vão para perto da carroça. Os velhos não. Ficam com os baldes nas mãos, olhando, e por fim Josué Balde, o mais velho de todos, passa o balde dele para Séfora. — Então carrega a aldeia, menina. É mais pesado.',
        'À tarde, pela primeira vez em trezentos anos, metade da aldeia está na praia, catando alga. A outra metade continua passando baldes para a estrada. Ninguém foi para a duna.'
      ],
      fx: [{ flag: 'l_apagadores_sefora' }, { rep: 'povo', v: 1 }, { xp: 150 }],
      op: [
        { t: 'Ajudar a catar a primeira alga', fim: true },
        { t: 'Ajudar os velhos com os últimos baldes do dia', fim: true }
      ]
    },
    velhos: {
      txt: [
        'Os baldes pesam mais do que parecem, e a estrada de Qal-Vitra é quente perto do fim. No pôr do sol, quem mais carregou foi Josué Balde, de setenta anos, com as mãos em carne viva. Ele é o novo chefe, e agradece a {voces} com um gole de água doce, que no Cinzal não se dá a qualquer um.',
        'Séfora também carregou. Carregou chorando, o dia inteiro, sem parar. Quando acaba, ela se senta na beira da estrada e diz, baixinho, que vai carregar até morrer, porque não sabe fazer outra coisa.'
      ],
      fx: [{ flag: 'l_apagadores_velhos' }, { xp: 150 }],
      op: [
        { t: 'Sentar ao lado de Séfora', fim: true },
        { t: 'Beber a água doce e seguir viagem', fim: true }
      ]
    },
    expulsa: {
      txt: [
        'A fila vira as costas para Séfora, todos ao mesmo tempo, como numa reza. Ela desce da carroça, olha para cada um, e vai para a duna, sem cantil, como manda a lei. Três jovens vão atrás dela. Os velhos voltam a passar os baldes, e ninguém olha para a duna.'
      ],
      fx: [{ flag: 'l_apagadores_expulsa' }],
      op: [
        { t: 'Alcançar Séfora na duna e dar a ela a água do grupo', fx: [{ rep: 'povo', v: 1 }, { trevas: -1, em: 'ator' }], fim: true },
        { t: 'Deixar a aldeia com a lei dela', fim: true }
      ]
    },
    meio: {
      txt: [
        'Ninguém nunca tinha pensado em fazer as duas coisas. Os velhos discutem até o meio da tarde, Séfora discute com os velhos, Josué discute com todo mundo. No fim, a fila se divide em duas, e as duas continuam sendo a aldeia.',
        'Naquela noite os Apagadores comem sopa de alga e peixe, pela primeira vez em trezentos anos, e os baldes ficam enfileirados na porta de cada casa, prontos para amanhã. Ninguém foi para a duna.'
      ],
      fx: [{ flag: 'l_apagadores_meio' }, { rep: 'povo', v: 2 }, { xp: 200 }],
      op: [
        { t: 'Comer a sopa de alga com eles', fx: [{ descanso: 'curto' }], fim: true },
        { t: 'Seguir viagem antes que mudem de ideia', fim: true }
      ]
    }
  }
});
C.chegada('m2_apagadores', { cena: 'l_apagadores', uma: 1 });
C.rumor({ reg: 'cinzal', txt: 'A leste da Praia de Vidro vive gente que tenta apagar Qal-Vitra com baldes de água do mar, há trezentos anos. Nunca apagaram uma brasa. Dizem que guardam um barril de sal para a última.', descobre: 'm2_apagadores', se: { flag: 'l_c_praia_vidro' } });

C.cena('l_portao_selos_sal', {
  t: 'O Sal da Última Brasa',
  nos: {
    ini: {
      txt: [
        'Os Apagadores guardam o sal num barracão de pedra no meio da aldeia, num barril de carvalho preto tão velho que as aduelas viraram ferro. Ninguém abre o barril há trezentos anos. É o sal da última brasa: quando o fogo de Qal-Vitra apagar, a última brasa vai ser salgada, para nunca mais acender.',
        'A urna de cinza fria está morna nas mãos de {lider}. Lá de dentro, Ágata respira. Pedir o sal a eles é pedir que admitam que o fogo nunca vai apagar.'
      ],
      extra: [
        { se: { flag: 'l_apagadores_sefora' }, txt: 'Séfora, a nova chefe, já está com a mão na tampa do barril antes de vocês terminarem de explicar.' },
        { se: { flag: 'l_apagadores_velhos' }, txt: 'Josué Balde, o novo chefe, cruza os braços na frente do barracão. Ele carregou baldes a vida inteira para esse sal.' }
      ],
      fx: [{ missao: 'l_m_portao_selos', etapa: 2 }],
      op: [
        { t: 'Aceitar o sal que Séfora oferece', se: { ou: [{ flag: 'l_apagadores_sefora' }, { flag: 'l_apagadores_meio' }] }, ir: 'salgada' },
        { t: 'Pedir o sal em nome de Ágata, que bateu trezentos anos', teste: { per: 'persuasao', cd: 15 }, ok: 'salgada', falha: 'recusa' },
        { t: 'Pagar o sal ao preço do Forno Frio (50 po)', se: { ouro: 50 }, mostrar: 'Os Apagadores aceitariam 50 po pelo sal', fx: [{ ouro: -50 }], ir: 'salgada' },
        { t: 'Levar a urna ao mar da Praia de Vidro, para ver se a água faz o que o sal faria', ir: 'mar' }
      ]
    },
    recusa: {
      txt: [
        '— Não — diz o mais velho, e a aldeia inteira fica atrás dele. — Se esse sal sair do barril, a gente passa a ser gente que carrega balde à toa. Prefiro morrer carregando.'
      ],
      op: [
        { t: 'Tomar o sal à força', ir: 'tomou' },
        { t: 'Levar a urna ao mar da Praia de Vidro', ir: 'mar' },
        { t: 'Devolver Ágata ao portão', ir: 'devolveu' }
      ]
    },
    salgada: {
      txt: [
        'Abrem o barril. O sal é branco e grosso, e cheira a mar de outro tempo. Fazem uma cova rasa de sal no chão do barracão, e {lider} vira a urna devagar. Ágata se deita de rosto para cima, pequena, acesa como um carvão. O primeiro punhado cai, e o brilho dela diminui. O segundo, e diminui mais.',
        'Pelo costume do Cinzal, quem fica diz em voz alta o nome do morto, o próprio e o de quem ajudou. Alguém diz: Ágata, da Rua dos Ourives. Ela não responde. Dorme.',
        'Na boca dela, quando o brilho apaga de todo, há três dentes de ouro. Herança se tira da boca, diz um velho, e entrega os dentes a vocês, porque Ágata não tem mais ninguém. Na manhã seguinte, no portão sul, ninguém bate.'
      ],
      fx: [{ tira: 'l_portao_selos_urna' }, { ouro: 60 }, { xp: 600 }, { rep: 'povo', v: 2 }, { flag: 'l_portao_fim_salgada' }, { missao: 'l_m_portao_selos', fim: 'concluida' }],
      op: [
        { t: 'Dizer em voz alta o nome dela, o seu e o de quem ajudou', fim: true },
        { t: 'Ir contar a Noemi que, amanhã, ninguém vai bater', fim: true }
      ]
    },
    tomou: {
      txt: [
        'Os Apagadores não sabem lutar. Sabem carregar. Ficam parados enquanto {voces} abre{m} o barril, e olham como quem olha a própria casa pegar fogo. Ágata é salgada e dorme. O resto do sal fica no chão, espalhado.',
        '— Agora o fogo sai da cidade — diz o mais velho, sem raiva. — Vocês vão ver. — E volta para a fila, e passa o primeiro balde do dia.'
      ],
      fx: [{ tira: 'l_portao_selos_urna' }, { ouro: 60 }, { xp: 450 }, { trevas: 1, em: 'lider' }, { rep: 'povo', v: -1 }, { flag: 'l_portao_fim_tomou' }, { missao: 'l_m_portao_selos', fim: 'concluida' }],
      op: [
        { t: 'Ir embora sem olhar para a fila', fim: true },
        { t: 'Recolher o sal espalhado e pôr de volta no barril', fim: true }
      ]
    },
    mar: {
      txt: [
        'Na Praia de Vidro, a água está morna como sempre. {lider} abre a urna na beira, e Ágata sai dela engatinhando, acesa, e entra no mar. A água ferve em volta dela, chiando, e ela não apaga. Anda para o fundo, devagar, e o brilho continua por baixo das ondas, cada vez menor, cada vez mais longe.',
        'Ninguém sabe se o mar faz o que o sal faria. Os pescadores dizem que, desde aquela manhã, nenhuma estátua de vidro sai mais da água. Talvez ela tenha encontrado quem procurava. Talvez não.'
      ],
      fx: [{ tira: 'l_portao_selos_urna' }, { xp: 400 }, { flag: 'l_portao_fim_mar' }, { missao: 'l_m_portao_selos', fim: 'concluida' }],
      op: [
        { t: 'Ficar na praia até o brilho sumir', fim: true },
        { t: 'Bater três vezes lentas e duas rápidas numa pedra da praia', fim: true }
      ]
    },
    devolveu: {
      txt: [
        'O caminho de volta é longo. No portão, {lider} abre a urna diante dos arcos, e Ágata sai e volta para dentro, sem dizer nada, do jeito que se volta para casa depois de um passeio que não deu certo. Noemi não olha para vocês.',
        'No dia seguinte, na hora de sempre, alguém bate: três lentas, duas rápidas.'
      ],
      fx: [{ tira: 'l_portao_selos_urna' }, { flag: 'l_portao_fim_devolveu' }, { missao: 'l_m_portao_selos', fim: 'falhou' }],
      op: [
        { t: 'Ir embora do Cinzal', fim: true },
        { t: 'Sentar ao lado de Noemi e ouvir a batida', fim: true }
      ]
    }
  }
});
C.acao('m2_apagadores', { t: 'Pedir aos Apagadores o sal da última brasa', cena: 'l_portao_selos_sal', se: { missao: 'l_m_portao_selos', etapa: 1 }, missao: 'l_m_portao_selos', ico: 'mao' });

/* ---------- Farol de Brasa ---------- */
C.pnj('l_farol_obede', { n: 'Obede Pavio-Curto', desc: 'Velho catador que acende o Farol de Brasa com uma brasa de Qal-Vitra. Diz que alguém precisa ver o caminho, mesmo que seja proibido.' });
C.pnj('l_farol_ivone', { n: 'Oficial Ivone Salmoura', desc: 'Oficial das barcas brancas do Coral. Veio cobrir para sempre a única luz da costa sul, por ordem da Imperatriz.' });

C.cena('l_farol_brasa', {
  t: 'A Única Luz da Costa',
  nos: {
    ini: {
      txt: [
        'O Farol de Brasa é uma torre de pedra na ponta oeste do Cinzal. No alto, numa gaiola de ferro, arde uma brasa de Qal-Vitra que nunca apaga, e a luz dela, vermelha e baixa, é a única que se vê do mar em toda a costa sul. O faroleiro é um catador velho, Obede Pavio-Curto, de mãos enfaixadas e riso fácil.',
        'Esta noite há uma barca branca do Coral ancorada embaixo do farol, e uma oficial de casaca molhada sobe a escada com seis marujos, carregando uma campânula de chumbo do tamanho de um sino. — Ordem da Imperatriz — ela diz, sem raiva. — A luz não apaga. Então vai ser coberta, para sempre. Os navios do Véu não olham para fogo.',
        'Obede não sai da frente da gaiola. Baixinho, conta a {voces}: hoje à noite vem um barco das ilhas pequenas do sul, de famílias fugindo do Tributo, porque amanhã é lua nova. Eles vêm pelos recifes, guiados pela luz. — Sem ela — ele diz —, vão achar as pedras antes da praia.'
      ],
      fx: [{ flag: 'l_c_farol_brasa' }],
      op: [
        { t: 'Defender o farol contra os marujos', luta: { inim: [['l_farol_brasa_marujo', 4]], ok: 'defendeu', fuga: 'cobriu', titulo: 'Os marujos do Coral' } },
        { t: 'Enganar a oficial: cobrir a luz agora e descobrir assim que a barca partir', teste: { per: 'enganacao', cd: 15 }, ok: 'enganou', falha: 'cobriu' },
        { t: '[Marujo] Guiar o barco dos fugitivos com uma lanterna, por outro canal dos recifes', se: { antecedente: 'marujo' }, ir: 'sinal' },
        { t: 'Deixar que cubram a luz: é ordem da Imperatriz', fx: [{ trevas: 1, em: 'lider' }], ir: 'cobriu' }
      ]
    },
    defendeu: {
      txt: [
        'Os marujos do Coral lutam como se luta no convés, com tridente e arpão, e caem na escada do farol, um por cima do outro. A oficial desce de costas até a barca, de espada na mão, e da água grita que vai voltar com mais barcas. A campânula de chumbo rola escada abaixo e afunda.',
        'Ao amanhecer chega o barco das ilhas. Onze pessoas: velhos, mães, um homem de muletas. Ao pisar nas pedras da praia, beijam as pedras. Obede ri, chora e conta todos eles duas vezes, de dois em dois.'
      ],
      fx: [{ rep: 'veu', v: -2 }, { rep: 'povo', v: 2 }, { xp: 250 }, { flag: 'l_farol_defendeu' }],
      op: [
        { t: 'Ajudar as famílias a subir a praia', fim: true },
        { t: 'Ficar de vigia com Obede, esperando as barcas brancas', fim: true }
      ]
    },
    enganou: {
      txt: [
        'A campânula desce sobre a gaiola, e a luz some. A oficial confere, satisfeita, faz uma anotação num caderno encerado e volta para a barca. A barca branca levanta âncora e vai embora pelo escuro, sem luz, como andam os barcos do Véu.',
        'À meia-noite, {lider} e Obede levantam a campânula com uma alavanca. A luz vermelha volta a bater no mar. De madrugada, o barco das ilhas entra pelos recifes, atrasado, e chega inteiro.'
      ],
      fx: [{ rep: 'povo', v: 2 }, { xp: 250 }, { flag: 'l_farol_enganou' }],
      op: [
        { t: 'Esconder a campânula numa gruta da costa', fim: true },
        { t: 'Rir com Obede da cara da oficial, quando ela voltar', fim: true }
      ]
    },
    sinal: {
      txt: [
        'Enquanto os marujos baixam a campânula sobre a brasa, {ator} desce a falésia pelo outro lado com uma lanterna tapada. Todo marujo conhece os canais dos recifes de alguma costa, e estes não são tão diferentes. Uma luz pequena, aberta e fechada, aberta e fechada, longe do farol.',
        'O barco das ilhas entende. Entra por um canal estreito e encosta numa enseada onde a barca branca não tem como ver. Onze pessoas desembarcam em silêncio. A oficial vai embora convencida de que cumpriu a ordem.'
      ],
      fx: [{ rep: 'povo', v: 2 }, { xp: 250 }, { flag: 'l_farol_sinal' }],
      op: [
        { t: 'Levar as famílias para longe da costa antes do dia', fim: true },
        { t: 'Ensinar a Obede o sinal da lanterna, para as próximas noites', fim: true }
      ]
    },
    cobriu: {
      txt: [
        'A campânula de chumbo desce sobre a gaiola, e a costa sul fica escura como sempre foi antes de Obede. A barca branca vai embora. O velho se senta no último degrau da escada, de costas para a gaiola coberta, e não diz nada.',
        'Lá pela metade da noite, de longe, nos recifes, ouve-se madeira rachando, e gritos, e depois mais nada. De manhã a praia de vidro do oeste amanhece com tábuas, uma sandália, um cesto de roupa. Os mortos chegam no dia seguinte.'
      ],
      fx: [{ rep: 'veu', v: 1 }, { flag: 'l_farol_coberto' }],
      op: [
        { t: 'Ajudar Obede a recolher os mortos da praia', fim: true },
        { t: 'Ir embora antes que a maré traga mais', fim: true }
      ]
    }
  }
});
C.chegada('m2_farol_brasa', { cena: 'l_farol_brasa', uma: 1 });
C.rumor({ reg: ['cinzal', 'brumafunda'], txt: 'Na ponta oeste do Cinzal há um farol aceso com uma brasa de Qal-Vitra, a única luz da costa sul. Os navios do Coral têm ordem de não olhar para ela, e os que fogem do Tributo olham.', descobre: 'm2_farol_brasa', se: { ou: [{ flag: 'l_c_vidrados' }, { flag: 'l_c_carpideiras' }] } });
