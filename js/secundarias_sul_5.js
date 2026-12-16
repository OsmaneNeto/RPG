/* Crônicas de Vaelmor — missões secundárias do sul, parte 5: Marés Cinzentas (porta de entrada pelo Porto dos Ossos). Prefixo s_. */
'use strict';
C.arquivo('secundarias_sul');

/* ======================================================================
   MARÉS CINZENTAS (nível 5 a 10)
   ====================================================================== */
C.monstro('s_vigia_coral', { n: 'Vigia do Véu', tipo: 'humanoide', nd: '2', ca: 15, pv: 45, m: [3, 1, 2, 0, 1, 0], res: ['frio', 'necro'], cimu: ['afogando'],
  multi: ['Tridente de Coral', 'Mão Fria'],
  ac: [{ n: 'Tridente de Coral', a: 5, d: '1d8+3', t: 'perf', c: ['contido', 1, 'for', 13] }, { n: 'Mão Fria', a: 5, d: '1d6+3', t: 'frio' }],
  ouro: '2d10', desc: 'Servo da Imperatriz Afogada, com coral crescendo na pele e água no lugar dos olhos.' });
C.monstro('s_pescador', { n: 'Pescador da Ilha', tipo: 'humanoide', nd: '1/8', ca: 11, pv: 11, m: [1, 1, 1, 0, 0, 0],
  ac: [{ n: 'Arpão', a: 3, d: '1d6+1', t: 'perf' }], ouro: '1d6' });

/* ---------- A Escolha da Lua Nova — resgate com dilema (nível 6) ---------- */
C.pnj('s_dalva', { n: 'Dalva', desc: 'Viúva da Ilha do Farol. A pedra preta da lua nova caiu no filho dela.' });
C.pnj('s_ilan', { n: 'Ilan', desc: 'Filho de Dalva, sete anos. Pinta conchas e pergunta se o mar é frio.' });
C.pnj('s_gil', { n: 'Patrão Gil Cordeiro', desc: 'Patrão da Ilha do Farol. A mão dele sabe onde está a pedra preta.' });
C.item('s_seixo_preto', { n: 'Seixo Preto da Lua Nova', k: 'chave', $: 0, desc: 'O seixo da sorte da Ilha do Farol. Morno, sempre morno, de tanto ficar na mão do patrão.' });

C.missao('s_lua_nova', {
  n: 'A Escolha da Lua Nova', tipo: 'secundaria', reg: 'mares_cinzentas', nv: 6, grupo: 'qualquer',
  desc: 'Na Ilha do Farol, os pescadores tiram a sorte de quem entrega a criança do Tributo. A sorte tem olho de patrão.',
  etapas: ['Ir à Ilha do Farol com a viúva Dalva.', 'Descobrir como a sorte da lua nova é tirada.', 'Estar na praia das pedras furadas na lua nova.', 'Decidir o que acontece com Ilan e com a ilha.']
});

C.cena('s_lua_porto', {
  t: 'A Viúva no Cais',
  nos: {
    ini: {
      txt: [
        'No Gancho e a Costela, uma mulher de xale molhado pede passagem para a Ilha do Farol a todo barqueiro que entra. Ninguém leva. A Ilha do Farol fica a um dia de barco, e lá a lua nova custa caro.',
        'Ela se chama Dalva. — A sorte caiu no meu filho. Ilan, sete anos. É a terceira lua seguida que a pedra preta cai numa casa sem homem: primeiro a viúva Ana, depois a viúva Luzia, agora eu. A sorte não é cega. Tem olho de patrão.',
        '— Vim pedir ajuda a quem pudesse. Ninguém pode. Volto para a ilha a tempo da lua nova. Não tenho como pagar nada. Tenho a faca do meu marido.'
      ],
      extra: [{ se: { imp: 'veu', v: 'morto' }, txt: 'Morwenna, a Imperatriz Afogada, está morta. Ninguém mais cobra o Tributo das Marés. Mesmo assim, a Ilha do Farol continua tirando a sorte. — O patrão diz que se a gente parar, o mar cobra sozinho — diz Dalva. — Ninguém tem coragem de ver se é verdade.' }],
      op: [
        { t: 'Levar Dalva de volta à Ilha do Farol', fx: [{ descobre: 'ilha_farol' }, { missao: 's_lua_nova', etapa: 0 }], ir: 'aceita' },
        { t: 'Dizer que não há o que fazer', fim: true }
      ]
    },
    aceita: {
      txt: 'Dalva não agradece. Ajeita o xale e vai até o cais esperar o barco, sem olhar para trás, como quem tem medo de que a ajuda mude de ideia.',
      op: [
        { t: 'Acompanhar Dalva até o cais', fim: true },
        { t: 'Perguntar a ela o nome do marido', fim: true }
      ]
    }
  }
});

C.cena('s_lua_sorteio', {
  t: 'O Pote da Sorte',
  nos: {
    ini: {
      txt: [
        'A Ilha do Farol é uma pedra cinzenta com casas de pescador amontoadas em volta de um farol apagado. O farol não acende há trezentos anos, por ordem da Imperatriz. Na praia, pedras furadas esperam em fila, com cordas novas passadas pelos buracos.',
        'A sorte é tirada na casa do Patrão Gil Cordeiro, diante da ilha inteira: um pote de barro com seixos brancos e um preto, e a mão do patrão lá dentro, um seixo por família.',
        'Ilan está na Casa do Tributo, onde a criança escolhida espera a lua nova.'
      ],
      fx: [{ missao: 's_lua_nova', etapa: 1 }],
      op: [
        { t: 'Ir ver o pote da sorte', ir: 'hub' },
        { t: 'Ficar um tempo olhando as pedras furadas', ir: 'hub' }
      ]
    },
    hub: {
      txt: 'Faltam duas noites para a lua nova.',
      op: [
        { t: 'Examinar o pote da sorte', se: { semFlag: 's_lua_t1' }, fx: [{ flag: 's_lua_t1' }], teste: { per: 'investigacao', cd: 15 }, ok: 'pote', falha: 'pote_mal' },
        { t: 'Conversar com as mulheres dos pescadores', se: { semFlag: 's_lua_t2' }, fx: [{ flag: 's_lua_t2' }], teste: { per: 'intuicao', cd: 14 }, ok: 'mulheres', falha: 'mulheres_mal' },
        { t: 'Falar com o Patrão Gil', se: { semFlag: 's_lua_t3' }, fx: [{ flag: 's_lua_t3' }], ir: 'gil' },
        { t: 'Visitar Ilan na Casa do Tributo', se: { semFlag: 's_lua_t4' }, fx: [{ flag: 's_lua_t4' }], ir: 'ilan' },
        { t: 'Esperar a lua nova na praia', fx: [{ missao: 's_lua_nova', etapa: 2 }], cena: 's_lua_praia' },
        { t: 'Voltar depois', fim: true }
      ]
    },
    pote: {
      txt: [
        'O pote tem fundo duplo: um bolso de barro do lado de dentro, rente à borda, onde cabe um seixo e que só dedos que sabem acham.',
        'No bolso, o seixo preto. Morno. O patrão sabe onde está a pedra preta. Sempre soube.'
      ],
      fx: [{ flag: 's_lua_prova' }, { item: 's_seixo_preto' }],
      op: [
        { t: 'Guardar o seixo morno no bolso', ir: 'hub' },
        { t: 'Encaixar o seixo de volta no bolso de barro, para ninguém desconfiar', ir: 'hub' }
      ]
    },
    pote_mal: {
      txt: 'Um pote de barro comum, seixos comuns. Gil observa a inspeção com a paciência de quem não tem nada a esconder, ou de quem esconde bem.',
      op: [
        { t: 'Devolver o pote a Gil com um sorriso', ir: 'hub' },
        { t: 'Pesar o pote nas mãos mais uma vez', ir: 'hub' }
      ]
    },
    mulheres: {
      txt: 'As mulheres sabem. Todas sabem, e todas agradecem em silêncio que não foi a delas. Uma, Rute, chega a dizer em voz baixa: — Se alguém falar primeiro, eu falo depois. Eu vi o patrão ensaiar a mão no pote.',
      fx: [{ flag: 's_lua_rute' }],
      op: [
        { t: 'Prometer a Rute que alguém vai falar primeiro', ir: 'hub' },
        { t: 'Perguntar por que ninguém falou antes', ir: 'hub' }
      ]
    },
    mulheres_mal: {
      txt: 'As mulheres mudam de assunto. A lua nova está perto, e ninguém quer ser lembrada pelo mar.',
      op: [
        { t: 'Deixar que mudem de assunto', ir: 'hub' },
        { t: 'Insistir com a mais velha', ir: 'hub' }
      ]
    },
    gil: {
      txt: [
        'Patrão Gil Cordeiro tem a barriga de quem come e as mãos de quem não pesca mais. — A sorte é a sorte. O mar quer uma criança, a ilha escolhe com justiça.',
        'Ele empurra uma bolsa pela mesa. — Duzentas peças, para a viagem de volta de quem não é daqui. O barco do continente sai amanhã cedo.',
        'Atrás dele, uma menina de oito anos brinca com conchas no chão. Marina, a filha do patrão. O nome dela vai no pote todo mês, como o de todo mundo.'
      ],
      fx: [{ flag: 's_lua_bolsa' }],
      op: [
        { t: 'Empurrar a bolsa de volta', ir: 'hub' },
        { t: 'Deixar a bolsa na mesa, sem tocar nela', ir: 'hub' },
        { t: 'Perguntar a Marina se o pai tira a sorte dela também', ir: 'hub' }
      ]
    },
    ilan: {
      txt: 'Ilan pinta conchas com tinta de lula, sentado no chão da Casa do Tributo. Pergunta se o mar é frio. Pergunta se dá para levar as conchas. Dalva está sentada ao lado e responde tudo com a voz firme. As mãos dela não param de tremer.',
      op: [
        { t: 'Dizer a Ilan que o mar é frio, mas que ele não vai entrar', ir: 'hub' },
        { t: 'Pintar uma concha com ele', ir: 'hub' }
      ]
    }
  }
});

C.cena('s_lua_praia', {
  t: 'A Praia das Pedras Furadas',
  nos: {
    ini: {
      txt: [
        'Noite de lua nova. A praia das pedras furadas está cheia de lampiões. Ilan está sentado numa pedra, com a corda frouxa nos pulsos, porque ninguém teve coragem de apertar. Dalva é segurada pelos braços por dois vizinhos.',
        'Na água, a dez braças da praia, duas cabeças aparecem e somem: Vigias do Véu, servos da Imperatriz, com coral nas faces. Esperam a entrega. Não têm pressa.'
      ],
      extra: [{ se: { imp: 'veu', v: 'morto' }, txt: 'Não há vigias na água desta vez. A Imperatriz está morta, e o Véu, rasgado: o que sobe do mar agora são os afogados, sem dono. A ilha faz tudo igual mesmo assim, por costume, por medo.' }],
      op: [
        { t: 'Mostrar a todos o fundo falso do pote', se: { flag: 's_lua_prova' }, ir: 'exposto' },
        { t: 'Tirar Ilan da pedra e correr para o barco', teste: { per: 'furtividade', cd: 15 }, ok: 'fuga_barco', falha: 'luta' },
        { t: 'Enfrentar o que vier do mar e quebrar a pedra', ir: 'luta' },
        { t: 'Aceitar a bolsa do patrão e deixar acontecer', se: { flag: 's_lua_bolsa' }, fx: [{ trevas: 2, em: 'escolher' }, { ouro: 200 }], ir: 'entregue' },
        { t: 'Deixar acontecer', fx: [{ trevas: 1, em: 'escolher' }], ir: 'entregue' }
      ]
    },
    exposto: {
      txt: [
        'O pote vira na areia. O bolso de barro aparece à luz dos lampiões, com a marca dos dedos do patrão. Por um momento, ninguém fala.',
        'Gil grita que é mentira. A ilha exige uma sorte nova, justa, na frente de todos, tirada de olhos vendados. A pedra preta cai na mão da venda. Cai no nome de Marina, a filha do patrão.',
        'O mar continua esperando uma criança.'
      ],
      extra: [{ se: { flag: 's_lua_rute' }, txt: 'Antes da sorte nova, Rute fala, como prometeu que falaria depois de alguém. Então todas falam.' }],
      op: [
        { t: 'Deixar a sorte justa seguir', fx: [{ trevas: 1, em: 'escolher' }, { flag: 's_lua_marina' }, { flag: 's_lua_ilan_salvo' }], ir: 'marina' },
        { t: 'Impedir que qualquer criança vá para a água', ir: 'luta' }
      ]
    },
    marina: {
      txt: [
        'Marina é levada para a pedra sem entender. Gil se joga na areia e chora como Dalva chorou. Ninguém o segura. Ninguém precisa: ele não consegue levantar.',
        'O que acontece na beira da água, a ilha não deixa ninguém ver: os lampiões se apagam todos ao mesmo tempo, por costume. Quando acendem de novo, a pedra não está mais na praia.',
        'Ilan volta para os braços da mãe. A sorte foi justa. Ninguém dorme.'
      ],
      fx: [{ missao: 's_lua_nova', etapa: 3 }],
      op: [{ t: 'Esperar a manhã', cena: 's_lua_conta' },
        { t: 'Ficar ao lado de Gil na areia até amanhecer', cena: 's_lua_conta' }]
    },
    luta: {
      txt: 'Os lampiões recuam. Do mar, alguma coisa sobe para buscar o que é dela.',
      op: [
        { t: 'Lutar na beira da água', se: { semFlag: 'imp_veu_morto' }, luta: { inim: [['s_vigia_coral', 2], ['afogado', 1]], ok: 'quebrada' } },
        { t: 'Lutar na beira da água', se: { flag: 'imp_veu_morto' }, luta: { inim: [['afogado', 3]], ok: 'quebrada' } },
        { t: 'Arrastar Ilan e a pedra para longe da água', teste: { per: 'atletismo', cd: 15 }, ok: 'quebrada', falha: 'entregue' },
        { t: 'Desistir e deixar o mar levar o que veio buscar', fx: [{ trevas: 1, em: 'escolher' }], ir: 'entregue' }
      ]
    },
    quebrada: {
      txt: [
        'A pedra furada racha ao meio com o golpe seguinte. A corda de Ilan fica pendurada no vazio. Nenhuma criança entra na água nesta lua.',
        'A ilha inteira olha para o mar, esperando a conta.'
      ],
      fx: [{ flag: 's_lua_sem_tributo' }, { flag: 's_lua_ilan_salvo' }, { rep: 'veu', v: -2 }, { missao: 's_lua_nova', etapa: 3 }],
      op: [{ t: 'Esperar a manhã', cena: 's_lua_conta' },
        { t: 'Levar Ilan para a casa de Dalva', cena: 's_lua_conta' }]
    },
    fuga_barco: {
      txt: [
        'Ilan sai da corda frouxa como um peixe da rede. Dalva se solta dos vizinhos no mesmo instante, como se tivesse esperado a vida inteira por aquele empurrão.',
        'O barco se afasta no escuro. Na água, as cabeças dos vigias não seguem o barco: se viram para a praia. O mar cobra de quem fica.',
        'Ao amanhecer, sem outra terra a um dia de remo, o barco precisa voltar à ilha.'
      ],
      fx: [{ flag: 's_lua_sem_tributo' }, { flag: 's_lua_ilan_salvo' }, { rep: 'veu', v: -1 }, { missao: 's_lua_nova', etapa: 3 }],
      op: [{ t: 'Voltar à ilha de manhã', cena: 's_lua_conta' },
        { t: 'Prometer a Dalva que ninguém vai tocar nela', cena: 's_lua_conta' }]
    },
    entregue: {
      txt: [
        'Ilan vai até a água pela mão de um vizinho, sem gritar, porque a mãe pediu que ele fosse corajoso. Dalva é levada para casa antes, à força.',
        'O que acontece na beira da água, a ilha não deixa ninguém de fora ver: os lampiões se apagam todos ao mesmo tempo, por costume. Quando acendem de novo, a pedra não está mais na praia.',
        'De manhã, Dalva deixa a faca do marido na porta da taverna, para quem prometeu ajudar.'
      ],
      fx: [{ flag: 's_lua_entregue' }, { missao: 's_lua_nova', fim: 'falhou' }, { xp: 150 }],
      op: [
        { t: 'Pegar a faca do marido de Dalva', fim: true },
        { t: 'Deixar a faca na porta e ir embora', fim: true }
      ]
    }
  }
});

C.cena('s_lua_conta', {
  t: 'A Conta do Mar',
  nos: {
    ini: {
      txt: 'De manhã, a ilha se junta na porta da casa de Dalva. Alguém já trouxe corda.',
      extra: [
        { se: [{ flag: 's_lua_sem_tributo' }, { semFlag: 'imp_veu_morto' }], txt: 'Faltam três barcos no cais. O mar os levou durante a noite, com os homens dentro, e devolveu só os remos. — Se o menino não foi — diz um pescador — vai a mãe.' },
        { se: [{ flag: 's_lua_sem_tributo' }, { flag: 'imp_veu_morto' }], txt: 'O mar não cobrou nada. Nenhum barco virou. A ilha passou trezentos anos com medo de uma conta que ninguém mais manda, e não sabe o que fazer com isso, a não ser ter raiva de quem provou.' },
        { se: { flag: 's_lua_marina' }, txt: 'Gil passou a noite na praia. De manhã, ele aponta para Dalva com a mão que tirava a sorte. — Ela trouxe estrangeiros. Ela é a culpada.' }
      ],
      op: [
        { t: 'Proteger Dalva e Ilan da ilha', teste: { per: 'intimidacao', cd: 15 }, ok: 'protegidos', falha: 'turba' },
        { t: 'Convencer a ilha de que o culpado é o patrão', se: { flag: 's_lua_prova' }, teste: { per: 'persuasao', cd: 14 }, ok: 'gil', falha: 'turba' },
        { t: 'Levar Dalva e Ilan para longe da ilha', fx: [{ flag: 's_lua_partiu' }], ir: 'longe' }
      ]
    },
    turba: {
      txt: 'A corda vem. Os pescadores vêm atrás dela, com arpões e a cara de quem perdeu um irmão no mar ontem.',
      op: [{ t: 'Defender Dalva e Ilan', luta: { inim: [['s_pescador', 6]], ok: 'sangue' } },
        { t: 'Pôr-se na frente da corda e não se mexer', fx: [{ dano: '2d6', t: 'perf', em: 'escolher' }], ir: 'protegidos' }]
    },
    sangue: {
      txt: 'Três pescadores ficam na areia. Os outros recuam, e a ilha nunca vai esquecer quem fez isso nem por quem foi feito. Dalva e Ilan ficam vivos e sozinhos numa ilha que não fala mais com eles.',
      op: [
        { t: 'Limpar o sangue da areia', ir: 'fim' },
        { t: 'Não olhar para os três', ir: 'fim' }
      ]
    },
    protegidos: {
      txt: 'A corda para no meio do caminho. Ninguém quer ser o primeiro a passar. Dalva fica, e Ilan fica, mas a ilha não fala mais com eles, nem compra o peixe deles, nem cumprimenta na rua.',
      op: [
        { t: 'Comprar o peixe de Dalva antes de ir', fx: [{ ouro: -5 }], ir: 'fim' },
        { t: 'Deixar a ilha com o silêncio dela', ir: 'fim' }
      ]
    },
    gil: {
      txt: [
        'O seixo morno passa de mão em mão. Rute conta o que viu. Depois outra mulher, e outra. A corda muda de direção.',
        'A ilha não enforca o patrão. Faz pior, à moda do mar: põe Gil num bote sem remos, com um odre de água, e empurra para longe da praia na maré vazante. A bolsa dele é dividida entre as três viúvas.'
      ],
      fx: [{ rep: 'povo', v: 1 }, { flag: 's_lua_gil_exilado' }],
      op: [
        { t: 'Ver o bote sumir na vazante', ir: 'fim' },
        { t: 'Jogar um remo na água, para ele', ir: 'fim' }
      ]
    },
    longe: {
      txt: [
        'Dalva junta o que cabe num saco. Ilan leva as conchas. Ninguém se despede deles, e ninguém impede.',
        'Na taverna do Farol Cego, um contrabandista de barba ruiva bebe chá no canto e espera a próxima noite sem lua para partir para o continente, com o porão cheio de gente como eles.'
      ],
      op: [
        { t: 'Carregar o saco de Dalva', ir: 'fim' },
        { t: 'Ir à taverna falar com o contrabandista', ir: 'fim' }
      ]
    },
    fim: {
      txt: 'Antes de tudo terminar, Dalva entrega a faca do marido a quem ficou ao lado dela. Não diz nada. É tudo o que tem.',
      fx: [{ item: 'adaga' }, { missao: 's_lua_nova', fim: 'concluida' }, { xp: 600 }],
      op: [
        { t: 'Guardar a faca', fim: true },
        { t: 'Devolver a faca e dizer que ela vai precisar mais', fx: [{ tira: 'adaga' }, { rep: 'povo', v: 1 }], fim: true }
      ]
    }
  }
});

C.acao('porto_ossos', { t: 'Falar com a mulher que pede barco para a Ilha do Farol', cena: 's_lua_porto', missao: 's_lua_nova', se: { missao: 's_lua_nova', estado: 'nova' }, ico: 'fala' });
C.acao('ilha_farol', { t: 'Ver como a sorte da lua nova é tirada', cena: 's_lua_sorteio', missao: 's_lua_nova', se: { ou: [{ missao: 's_lua_nova', etapa: 0 }, { missao: 's_lua_nova', etapa: 1 }] }, ico: 'olho' });
C.acao('ilha_farol', { t: 'Ir à praia das pedras furadas na lua nova', cena: 's_lua_praia', missao: 's_lua_nova', se: { missao: 's_lua_nova', etapa: 2 }, ico: 'caveira' });
C.rumor({ reg: 'brumafunda', txt: 'A Ilha do Farol fica a um dia de barco do Porto dos Ossos. Lá a pedra preta da lua nova cai sempre na casa de uma viúva.', descobre: 'ilha_farol', se: { missao: 's_lua_nova', estado: 'nova' } });

/* ---------- O Sino Debaixo da Água — mistério sobrenatural (nível 5) ---------- */
C.pnj('s_teresa', { n: 'Teresa Fundidora', desc: 'Viúva do último fundidor de sinos da Ilha dos Sinos Mudos. Acusada de esconder um badalo para a Ordem.' });
C.item('s_badalo_afogado', { n: 'Badalo da Capela Afundada', k: 'chave', $: 0, desc: 'Badalo de bronze verde de mar, arrancado do sino que as crianças do Tributo tocavam no fundo.' });

C.missao('s_sinos_mudos', {
  n: 'O Sino Debaixo da Água', tipo: 'secundaria', reg: 'mares_cinzentas', nv: 5, grupo: 'qualquer',
  desc: 'Na Ilha dos Sinos Mudos, onde todos os badalos foram arrancados, um sino toca no fundo do mar. A viúva do fundidor vai ser afogada por isso.',
  etapas: ['Descobrir quem toca o sino debaixo da água.', 'Descer à capela afundada.', 'Voltar ao cais antes que afoguem Teresa Fundidora.']
});

C.cena('s_sinos_barco', {
  t: 'Um Sino no Mar',
  nos: {
    ini: {
      txt: [
        'No meio da travessia, com o mar liso como óleo, o barqueiro levanta os remos e fica imóvel. Debaixo do barco, longe, um sino toca. Não no ar: na água.',
        '— A Ilha dos Sinos Mudos — diz o barqueiro, apontando uma sombra no horizonte. — Arrancaram o badalo de todos os sinos de lá, com medo da Ordem. E toda noite, mesmo assim, um sino toca.'
      ],
      op: [
        { t: 'Ouvir com atenção de onde vem o som', teste: { per: 'percepcao', cd: 14 }, ok: 'rumo', falha: 'nada' },
        { t: 'Mandar o barqueiro seguir viagem', fx: [{ descobre: 'ilha_sinos' }], fim: true }
      ]
    },
    rumo: {
      txt: 'O som vem de baixo, perto da ilha, a leste, onde o mar quebra num recife raso. Como se o sino estivesse no fundo, dentro de uma torre afundada.',
      fx: [{ descobre: 'ilha_sinos' }, { flag: 's_sinos_rumo' }],
      op: [
        { t: 'Mandar o barqueiro guardar o rumo de cabeça', fim: true },
        { t: 'Ficar ouvindo até o sino parar', fim: true }
      ]
    },
    nada: {
      txt: 'O som está em toda parte e em parte nenhuma. Depois para. O barqueiro volta a remar mais depressa.',
      fx: [{ descobre: 'ilha_sinos' }],
      op: [
        { t: 'Deixar o barqueiro remar depressa', fim: true },
        { t: 'Perguntar se ele já desceu para ver', fim: true }
      ]
    }
  }
});

C.cena('s_sinos_ini', {
  t: 'A Gaiola do Cais',
  nos: {
    ini: {
      txt: [
        'A Ilha dos Sinos Mudos tem seis torres de sino e nenhum badalo. Os badalos foram arrancados há vinte anos e jogados no mar, com medo da Ordem do Último Sino: dizem que quem toca um sino chama o Último.',
        'No cais, uma gaiola de ferro pende de um guindaste sobre a água funda. Dentro dela, uma mulher de mãos grossas e queimadas de forno: Teresa Fundidora, a viúva do último fundidor de sinos da ilha.',
        'Os pescadores dizem que ela escondeu um badalo e toca de noite para a Ordem. Ao amanhecer, baixam a gaiola. E naquela mesma noite, com Teresa presa na gaiola, o sino toca debaixo da água.'
      ],
      extra: [{ se: { sino: 4 }, txt: 'O relógio do mundo anda depressa, e a ilha sente. Os pescadores falam do Último Sino como de uma tempestade que já se vê no horizonte, e o medo deixou todos cruéis.' }],
      fx: [{ missao: 's_sinos_mudos', etapa: 0 }],
      op: [
        { t: 'Ir até a gaiola', ir: 'hub' },
        { t: 'Olhar as torres sem badalo', ir: 'hub' }
      ]
    },
    hub: {
      txt: 'A noite avança. O guindaste range com o vento.',
      op: [
        { t: 'Falar com Teresa na gaiola', se: { semFlag: 's_sinos_t1' }, fx: [{ flag: 's_sinos_t1' }], teste: { per: 'intuicao', cd: 13 }, ok: 'teresa', falha: 'teresa_mal' },
        { t: 'Seguir o som do sino até onde ele nasce', se: [{ semFlag: 's_sinos_local' }, { flag: 's_sinos_rumo' }], fx: [{ flag: 's_sinos_local' }], ir: 'local' },
        { t: 'Ouvir o sino e descobrir de onde vem', se: [{ semFlag: 's_sinos_local' }, { semFlag: 's_sinos_rumo' }, { semFlag: 's_sinos_t2' }], fx: [{ flag: 's_sinos_t2' }], teste: { per: 'percepcao', cd: 14 }, ok: 'local', falha: 'local_mal' },
        { t: '[Marujo das Marés] Perguntar aos barqueiros onde afundou a capela velha', se: [{ antecedente: 'marujo' }, { semFlag: 's_sinos_local' }], ir: 'local' },
        { t: 'Revistar a casa de Teresa', se: { semFlag: 's_sinos_t3' }, fx: [{ flag: 's_sinos_t3' }], teste: { per: 'investigacao', cd: 13 }, ok: 'casa', falha: 'casa_mal' },
        { t: 'Mergulhar até onde o sino toca', se: { flag: 's_sinos_local' }, fx: [{ missao: 's_sinos_mudos', etapa: 1 }], cena: 's_sinos_fundo' },
        { t: 'Voltar depois', fim: true },
        { t: 'Sentar no cais e escutar o que a ilha diz da viúva', ir: 'cais' }
      ]
    },
    teresa: {
      txt: [
        'Teresa não pede para sair. — O sino que toca é o da capela velha, que afundou com a ponta leste da ilha quando eu era menina. Conheço a voz daquele bronze. Foi meu pai que fundiu.',
        'Ela aperta as grades. — Badalo eu não tenho. Tive um filho. O mar levou na lua nova, há vinte anos. Não se diz o nome. É costume.'
      ],
      fx: [{ flag: 's_sinos_teresa' }],
      op: [
        { t: 'Dizer o nome do filho dela em voz baixa', fx: [{ flag: 's_sinos_disse_tome' }], ir: 'hub' },
        { t: 'Prometer que vai descer até a capela', ir: 'hub' }
      ]
    },
    teresa_mal: {
      txt: 'Teresa olha para a água e não responde. Já respondeu a perguntas demais.',
      op: [
        { t: 'Deixar água para ela na borda da gaiola', ir: 'hub' },
        { t: 'Desistir por enquanto', ir: 'hub' }
      ]
    },
    local: {
      txt: 'O sino toca perto do recife raso a leste da ilha. Ali, dizem os velhos, havia uma capela que afundou junto com a ponta da ilha, quarenta anos atrás, numa noite de tempestade.',
      fx: [{ flag: 's_sinos_local' }],
      op: [
        { t: 'Pedir um barco emprestado', ir: 'hub' },
        { t: 'Ficar olhando o mar no ponto onde o som nasce', ir: 'hub' }
      ]
    },
    local_mal: {
      txt: 'O som vem do mar, de algum lugar. O mar é grande.',
      op: [
        { t: 'Esperar o sino tocar outra vez', ir: 'hub' },
        { t: 'Perguntar aos pescadores', ir: 'hub' }
      ]
    },
    casa: {
      txt: 'Moldes de sino, ferramentas de fundição enferrujadas e, numa caixa de madeira forrada de pano, uma touca de criança bordada com um nome que ninguém deve dizer: Tomé.',
      fx: [{ flag: 's_sinos_tome' }],
      op: [
        { t: 'Guardar a touca de Tomé', ir: 'hub' },
        { t: 'Deixar a touca na caixa', ir: 'hub' }
      ]
    },
    casa_mal: {
      txt: 'Os pescadores já reviraram a casa antes. Não sobrou nada no lugar.',
      op: [
        { t: 'Arrumar o que dá para arrumar', ir: 'hub' },
        { t: 'Sair da casa revirada', ir: 'hub' }
      ]
    },
    cais: {
      txt: [
        'Os pescadores falam baixo, mas falam. Teresa fundia sinos com o marido. Teresa chora de noite. Teresa canta para o mar. Uma velha cospe: — Toda mãe da ilha chora de noite. Ela é a única que não esconde.'
      ],
      op: [
        { t: 'Perguntar à velha o nome do filho dela', ir: 'hub' },
        { t: 'Levantar e voltar ao trabalho', ir: 'hub' }
      ]
    }
  }
});

C.cena('s_sinos_fundo', {
  t: 'A Capela Afundada',
  nos: {
    ini: {
      txt: [
        'O recife raso a leste da ilha esconde a ponta que afundou. Com uma pedra amarrada na cintura e uma corda presa no barco, dá para descer.',
        'A água é cinza e fria. Lá embaixo, entre algas compridas como cabelo, a torre da capela velha ainda está de pé, e o sino dentro dela balança.'
      ],
      op: [{ t: 'Descer em silêncio', teste: { per: 'atletismo', cd: 15, quem: 'todos' }, falhaFx: [{ dano: '2d6', t: 'cont' }], ok: 'capela', falha: 'afogados' },
        { t: 'Mergulhar de uma vez, sem corda, pela linha mais curta', teste: { sv: 'con', cd: 15, quem: 'todos' }, falhaFx: [{ dano: '3d6', t: 'cont' }], ok: 'capela', falha: 'afogados' }]
    },
    afogados: {
      txt: 'O barulho da descida acorda quem guarda a capela: afogados de pele inchada, com redes enroladas no corpo, saindo das janelas da nave.',
      op: [{ t: 'Lutar debaixo da água', luta: { inim: [['afogado', 3]], ok: 'capela' } },
        { t: 'Nadar entre eles até a torre', fx: [{ dano: '2d8', t: 'cont', em: 'aleatorio' }], ir: 'capela' }]
    },
    capela: {
      txt: [
        'Dentro da torre afundada, o sino balança sozinho. Não sozinho: em volta da corda há luzes pálidas do tamanho de crianças, que puxam juntas.',
        'São as crianças do Tributo da Ilha dos Sinos. Quarenta anos delas. Na ilha, os filhos dados ao mar nunca mais têm o nome dito, para que os pais possam esquecer. Elas tocam para serem chamadas.'
      ],
      op: [
        { t: 'Perguntar os nomes delas', se: [{ semFlag: 's_sinos_nomes' }, { semFlag: 's_sinos_nomes_parte' }], teste: { per: 'religiao', cd: 14 }, ok: 'nomes', falha: 'nomes_mal' },
        { t: 'Arrancar o badalo do sino', se: { semFlag: 's_sinos_calado' }, teste: { per: 'atletismo', cd: 15 }, ok: 'badalo', falha: 'badalo_falha' },
        { t: 'Subir de volta ao barco', ir: 'saida' },
        { t: 'Segurar a corda do sino junto com as luzes', ir: 'toque' }
      ]
    },
    nomes: {
      txt: 'As luzes se juntam em volta de quem pergunta e sussurram, uma de cada vez, rápido, como quem tem medo de não dar tempo. Quarenta nomes. O último é Tomé, filho de Teresa.',
      fx: [{ flag: 's_sinos_nomes' }],
      op: [
        { t: 'Repetir os nomes para não esquecer', ir: 'capela' },
        { t: 'Dizer a Tomé que a mãe dele está viva', ir: 'capela' }
      ]
    },
    nomes_mal: {
      txt: 'As vozes se atropelam e a água engole metade. Alguns nomes ficam. Outros vão embora com as bolhas.',
      fx: [{ flag: 's_sinos_nomes_parte' }],
      op: [
        { t: 'Guardar os nomes que ficaram', ir: 'capela' },
        { t: 'Pedir que repitam, e ouvir só água', ir: 'capela' }
      ]
    },
    badalo: {
      txt: 'O badalo sai do sino com um gemido de bronze. O sino para. As luzes param também, e ficam penduradas na água, olhando, sem nada para puxar.',
      fx: [{ item: 's_badalo_afogado' }, { flag: 's_sinos_calado' }],
      op: [
        { t: 'Pedir desculpas às luzes', ir: 'capela' },
        { t: 'Não olhar para elas', ir: 'capela' }
      ]
    },
    badalo_falha: {
      txt: 'O badalo não cede. O fôlego acaba antes, e a subida até o ar é longa demais.',
      fx: [{ dano: '2d6', t: 'cont', em: 'ator' }],
      op: [
        { t: 'Subir para respirar e voltar', ir: 'capela' },
        { t: 'Desistir do badalo', ir: 'capela' }
      ]
    },
    saida: {
      txt: 'Antes da subida, uma das luzes, a menor, encosta na mão de quem desceu. — Os outros estão no coral de dedos — ela diz. — Lá ninguém toca nada. Lá ninguém chama.',
      fx: [{ descobre: 'recife_afogados' }, { flag: 's_sinos_recife' }, { missao: 's_sinos_mudos', etapa: 2 }],
      op: [{ t: 'Voltar ao cais antes do amanhecer', cena: 's_sinos_alvorada' },
        { t: 'Prometer à menor das luzes que os outros vão ser chamados', cena: 's_sinos_alvorada' }]
    },
    toque: {
      txt: [
        'A corda é fria e áspera. As luzes se afastam, depois voltam, e puxam junto. O sino toca uma vez, forte, e no fundo do mar alguém ri, uma risada de criança que dura uma bolha só.'
      ],
      op: [
        { t: 'Soltar a corda devagar', ir: 'capela' },
        { t: 'Puxar mais uma vez antes de soltar', fx: [{ dano: '1d6', t: 'cont', em: 'ator' }], ir: 'capela' }
      ]
    }
  }
});

C.cena('s_sinos_alvorada', {
  t: 'O Guindaste',
  nos: {
    ini: {
      txt: 'O dia nasce cinza sobre o cais. O guindaste range, e a gaiola de Teresa começa a descer devagar na direção da água funda. A ilha inteira assiste, de braços cruzados.',
      extra: [{ se: { flag: 's_sinos_calado' }, txt: 'Na noite passada, pela primeira vez em anos, o sino não tocou. A ilha acha que foi porque Teresa estava presa.' },
        { se: { flag: 's_sinos_disse_tome' }, txt: 'Teresa procura no cais os olhos de quem disse o nome do filho dela. Acha, e não desvia.' }],
      op: [
        { t: 'Correr até o guindaste', ir: 'escolha' },
        { t: 'Gritar para pararem', ir: 'escolha' }
      ]
    },
    escolha: {
      txt: 'A gaiola está a dois braços da água.',
      op: [
        { t: 'Dizer em voz alta os nomes das crianças do sino', se: { flag: 's_sinos_nomes' }, teste: { per: 'persuasao', cd: 13 }, ok: 'verdade', falha: 'nao_ouvem' },
        { t: 'Dizer em voz alta os nomes que a água deixou ouvir', se: { flag: 's_sinos_nomes_parte' }, teste: { per: 'persuasao', cd: 16 }, ok: 'verdade', falha: 'nao_ouvem' },
        { t: 'Mostrar o badalo e contar de onde ele veio', se: { item: 's_badalo_afogado' }, teste: { per: 'persuasao', cd: 16 }, ok: 'verdade', falha: 'pior' },
        { t: 'Entregar o badalo dizendo que estava com Teresa', se: { item: 's_badalo_afogado' }, fx: [{ tira: 's_badalo_afogado' }, { trevas: 2, em: 'escolher' }], ir: 'condenada' },
        { t: 'Intimidar a ilha até soltarem Teresa', se: { semFlag: 's_sinos_t4' }, fx: [{ flag: 's_sinos_t4' }], teste: { per: 'intimidacao', cd: 15 }, ok: 'resgatada', falha: 'briga' },
        { t: 'Tirar Teresa da gaiola à força', ir: 'briga' },
        { t: 'Deixar a ilha fazer o que decidiu', ir: 'condenada' }
      ]
    },
    nao_ouvem: {
      txt: 'Os pescadores gritam por cima dos nomes. Ninguém quer ouvir o que passou vinte anos sem dizer. O guindaste continua descendo.',
      op: [
        { t: 'Gritar mais alto', ir: 'escolha' },
        { t: 'Mudar de tática', ir: 'escolha' }
      ]
    },
    pior: {
      txt: 'O badalo de bronze, verde de mar, passa de mão em mão. — Ela trouxe! — grita alguém. — Estava com ela! — A prova vira o contrário da prova.',
      op: [
        { t: 'Tentar explicar de novo', ir: 'escolha' },
        { t: 'Calar e pensar depressa', ir: 'escolha' }
      ]
    },
    briga: {
      txt: 'Os pescadores fecham o cais com arpões e ganchos de barco. São muitos, e estão com medo, que é pior.',
      op: [{ t: 'Abrir caminho até o guindaste', luta: { inim: [['s_pescador', 6]], ok: 'resgatada' } },
        { t: 'Desistir e deixar a ilha fazer o que decidiu', ir: 'condenada' }]
    },
    resgatada: {
      txt: 'A gaiola sobe de novo, aos trancos. Teresa sai dela com as pernas fracas e vai embora da ilha no primeiro barco, sem olhar para as seis torres sem badalo. A ilha não muda nada. Os nomes continuam sem ser ditos.',
      extra: [{ se: { semFlag: 's_sinos_calado' }, txt: 'Na noite seguinte, o sino toca de novo debaixo da água. Agora ninguém tem a quem culpar.' }],
      fx: [{ flag: 's_sinos_resgatada' }, { missao: 's_sinos_mudos', fim: 'concluida' }, { xp: 500 }],
      op: [
        { t: 'Acompanhar Teresa até o barco', fim: true },
        { t: 'Olhar as seis torres antes de ir', fim: true }
      ]
    },
    condenada: {
      txt: 'A gaiola desce. Teresa não grita. Antes de a água chegar ao rosto, ela diz uma palavra só, alto o bastante para o cais inteiro ouvir: um nome que não se diz. Depois a água fecha.',
      extra: [
        { se: { semFlag: 's_sinos_calado' }, txt: 'Na noite seguinte, o sino toca de novo debaixo da água. Ninguém comenta.' },
        { se: { flag: 's_sinos_calado' }, txt: 'Na noite seguinte, o sino não toca. A ilha dorme tranquila, achando que fez justiça.' }
      ],
      fx: [{ flag: 's_sinos_teresa_morta' }, { missao: 's_sinos_mudos', fim: 'concluida' }, { xp: 250 }],
      op: [
        { t: 'Dizer o nome que ela disse, uma vez, baixinho', fim: true },
        { t: 'Sair da ilha no primeiro barco', fim: true }
      ]
    },
    verdade: {
      txt: [
        'Os nomes caem no cais um por um. No terceiro, uma pescadora tapa a boca. No décimo, um homem velho se ajoelha nas tábuas. Quando chega Tomé, Teresa diz junto, de dentro da gaiola.',
        'O guindaste para. Ninguém deu ordem. Os pescadores sobem a gaiola sozinhos, sem olhar uns para os outros.',
        'Naquela noite, a ilha inteira vai até a beira da água e diz os nomes, todos, em voz alta. O sino debaixo da água toca uma vez só, longo, e para.'
      ],
      fx: [{ flag: 's_sinos_verdade' }, { rep: 'povo', v: 1 }, { rep: 'veu', v: -1 }, { ouro: 80 }, { missao: 's_sinos_mudos', fim: 'concluida' }, { xp: 500 }],
      op: [
        { t: 'Dizer os nomes junto com a ilha à noite', fim: true },
        { t: 'Deixar a ilha com os mortos dela e partir', fim: true }
      ]
    }
  }
});

C.acao('ilha_sinos', { t: 'Ver por que a ilha está reunida no cais', cena: 's_sinos_ini', missao: 's_sinos_mudos', se: { missao: 's_sinos_mudos', estado: 'nova' }, ico: 'caveira' });
C.acao('ilha_sinos', { t: 'Procurar de onde vem o sino debaixo da água', cena: 's_sinos_ini', missao: 's_sinos_mudos', se: { missao: 's_sinos_mudos', etapa: 0 }, ico: 'olho' });
C.acao('ilha_sinos', { t: 'Mergulhar de novo até a capela afundada', cena: 's_sinos_fundo', missao: 's_sinos_mudos', se: { missao: 's_sinos_mudos', etapa: 1 }, ico: 'porta' });
C.acao('ilha_sinos', { t: 'Correr ao cais antes que baixem a gaiola', cena: 's_sinos_alvorada', missao: 's_sinos_mudos', se: { missao: 's_sinos_mudos', etapa: 2 }, ico: 'caveira' });
C.evento({ id: 's_ev_sino_fundo', reg: 'mares_cinzentas', p: 2, se: { missao: 's_sinos_mudos', estado: 'nova' }, cena: 's_sinos_barco', uma: true });
C.rumor({ reg: 'brumafunda', txt: 'Na Ilha dos Sinos Mudos arrancaram todos os badalos. Mesmo assim, à noite, um sino toca debaixo da água.', descobre: 'ilha_sinos', se: { missao: 's_sinos_mudos', estado: 'nova' } });
C.rumor({ reg: 'mares_cinzentas', txt: 'Na Ilha dos Sinos Mudos vão afogar a viúva do fundidor de sinos ao amanhecer. Dizem que ela tem um badalo escondido para a Ordem.', descobre: 'ilha_sinos', se: { missao: 's_sinos_mudos', estado: 'nova' } });

/* ---------- O Farol Cego — resgate furtivo (nível 8, solo) ----------
   A escada do farol é estreita e os Vigias do Véu contam passos: um passo é vento, dois é gente. Só uma pessoa sobe sem ser contada. */
C.pnj('s_ezequiel', { n: 'Ezequiel Breu', desc: 'Dono da Garça Torta, que oficialmente pesca bacalhau. Leva famílias do Tributo para o continente.' });
C.pnj('s_benvinda', { n: 'Benvinda', desc: 'Faroleira cega da Ilha do Farol. Guarda há cinquenta anos a chave de uma luz que não pode acender.' });
C.item('s_chave_farol', { n: 'Chave do Farol Cego', k: 'chave', $: 0, desc: 'Chave de ferro gasta, que passou cinquenta anos no pescoço de uma faroleira cega.' });

C.missao('s_farol_cego', {
  n: 'O Farol Cego', tipo: 'secundaria', reg: 'mares_cinzentas', nv: 8, grupo: 'solo',
  desc: 'Trinta famílias fugidas do Tributo precisam passar pelo Recife dos Afogados numa noite sem lua. O farol não acende há trezentos anos.',
  etapas: ['Pegar a chave do farol com a faroleira Benvinda.', 'Subir ao farol na noite sem lua, sem companhia, e acender a luz.', 'Responder aos Vigias do Véu pela luz acesa.']
});

C.cena('s_farol_ini', {
  t: 'O Contrabandista do Canto',
  nos: {
    ini: {
      txt: [
        'No canto mais escuro da taverna do Farol Cego, um homem de barba ruiva e olho de vidro bebe chá, que é a bebida de quem precisa estar acordado. Chama-se Ezequiel Breu e é dono da Garça Torta, um barco que oficialmente pesca bacalhau.',
        '— Tenho trinta pessoas no porão. Famílias de três ilhas, com as crianças que iam para as pedras na próxima lua. Para chegar ao continente, a Garça precisa passar pelo canal do Recife dos Afogados, e o canal só se passa com luz. O farol não acende há trezentos anos. Uma hora de luz. É tudo.',
        '— Só uma pessoa sobe. A escada do farol é estreita, e os Vigias do Véu contam passos: um passo é vento, dois é gente. — Ele empurra uma bolsa pela mesa e a puxa de volta. — Trezentas peças, quando a Garça passar. A chave está com a faroleira cega.'
      ],
      extra: [
        { se: { ou: [{ flag: 's_lua_partiu' }, { flag: 's_lua_ilan_salvo' }] }, txt: 'Entre as famílias do porão estão Dalva e Ilan, de mãos dadas, esperando com as conchas no bolso.' },
        { se: { imp: 'veu', v: 'morto' }, txt: 'Morwenna está morta, mas os Vigias do Véu continuam nos postos, como cães que ninguém mandou para casa. A ordem do farol ainda vale para eles.' }
      ],
      op: [
        { t: 'Aceitar acender o farol', fx: [{ missao: 's_farol_cego', etapa: 0 }], ir: 'aceita' },
        { t: 'Recusar', fim: true }
      ]
    },
    aceita: {
      txt: 'Ezequiel aponta pela janela a casinha ao pé da torre. — Benvinda. Ela não sai de lá. A próxima noite sem lua é a última que eu espero.',
      op: [
        { t: 'Terminar o chá de Ezequiel por ele', fim: true },
        { t: 'Perguntar quantas crianças estão no porão', fim: true }
      ]
    }
  }
});

C.cena('s_farol_benvinda', {
  t: 'A Faroleira Cega',
  nos: {
    ini: {
      txt: [
        'Benvinda tem setenta anos, olhos brancos e uma chave de ferro pendurada no pescoço há cinquenta. É a faroleira da Ilha do Farol: guarda uma luz que não pode acender.',
        '— Minha filha Clara foi para as pedras há cinquenta anos. Eu fiquei com a chave porque alguém tinha que ficar com alguma coisa. — Ela vira o rosto para a porta. — Para que quer a chave?'
      ],
      op: [
        { t: 'Contar a verdade a ela', ir: 'verdade' },
        { t: 'Mentir que é ordem do patrão da ilha', teste: { per: 'enganacao', cd: 15 }, ok: 'mentira', falha: 'mentira_mal' },
        { t: 'Esperar que ela durma e tirar a chave do pescoço', teste: { per: 'prestidigitacao', cd: 16 }, ok: 'furto', falha: 'furto_mal' }
      ]
    },
    verdade: {
      txt: [
        'Benvinda escuta sem interromper. Depois tira a chave do pescoço, devagar, como quem tira uma atadura antiga.',
        '— Uma coisa só. Quando acender, volte e me conte como fica. Eu nunca vi o farol aceso. Ninguém viu.'
      ],
      fx: [{ item: 's_chave_farol' }, { flag: 's_farol_benvinda_sabe' }, { missao: 's_farol_cego', etapa: 1 }],
      op: [
        { t: 'Prometer que volta para contar', fim: true },
        { t: 'Segurar a mão dela antes de sair', fim: true }
      ]
    },
    mentira: {
      txt: 'Benvinda ri, curto. — O patrão nunca quis luz nenhuma. Mas tudo bem. Seja quem for que quer, leve. — Ela entrega a chave e não pergunta mais nada.',
      fx: [{ item: 's_chave_farol' }, { missao: 's_farol_cego', etapa: 1 }],
      op: [
        { t: 'Agradecer e sair depressa', fim: true },
        { t: 'Contar a verdade, agora que tem a chave', fx: [{ flag: 's_farol_benvinda_sabe' }], fim: true }
      ]
    },
    mentira_mal: {
      txt: 'Benvinda aperta a chave na mão. — O patrão nunca quis luz. Se quer a chave, pede direito.',
      op: [{ t: 'Contar a verdade a ela', ir: 'verdade' },
        { t: 'Pedir direito', ir: 'verdade' }]
    },
    furto: {
      txt: 'A corda da chave cede sem ruído. Benvinda continua dormindo, ou fingindo, com a mão aberta em cima do peito onde a chave estava.',
      fx: [{ item: 's_chave_farol' }, { flag: 's_farol_roubou' }, { missao: 's_farol_cego', etapa: 1 }],
      op: [
        { t: 'Sair na ponta dos pés', fim: true },
        { t: 'Deixar uma moeda na mão aberta dela', fx: [{ ouro: -1 }], fim: true }
      ]
    },
    furto_mal: {
      txt: 'A mão de Benvinda fecha no pulso de quem tentou, rápida como gaivota. — Pede — ela diz, sem abrir os olhos. — Eu dou se pedir.',
      op: [{ t: 'Contar a verdade a ela', ir: 'verdade' },
        { t: 'Pedir, com vergonha', ir: 'verdade' }]
    }
  }
});

C.cena('s_farol_subida', {
  t: 'A Escada do Farol',
  nos: {
    ini: {
      txt: [
        'Noite sem lua. A torre do farol é uma sombra mais escura no céu escuro. Na água em volta das pedras, cabeças de coral aparecem e somem. Dois Vigias do Véu sobem e descem a escada interna a cada hora, contando os degraus em voz alta, com voz de afogado.',
        'Na baía, sem luz nenhuma, a Garça Torta espera.',
        'Você está só. É assim que tem que ser.'
      ],
      op: [
        { t: 'Subir pela escada interna entre uma ronda e outra', teste: { per: 'furtividade', cd: 16 }, ok: 'lanterna', falha: 'vigias' },
        { t: 'Escalar a torre por fora, pelas pedras molhadas', teste: { per: 'atletismo', cd: 16 }, ok: 'lanterna', falha: 'queda' }
      ]
    },
    queda: {
      txt: 'Uma pedra solta, uma unha arrancada, três metros de queda nas rochas da base. O mar lambe as botas. Lá em cima, ninguém percebeu.',
      fx: [{ dano: '3d6', t: 'cont', em: 'lider' }],
      op: [{ t: 'Tentar a escada interna', teste: { per: 'furtividade', cd: 16 }, ok: 'lanterna', falha: 'vigias' },
        { t: 'Tentar de novo por fora, mais devagar', teste: { per: 'atletismo', cd: 16 }, ok: 'lanterna', falha: 'vigias' }]
    },
    vigias: {
      txt: 'Um degrau responde ao peso. Lá em cima, a contagem para. — Dois — diz a voz de afogado. — Dois.',
      op: [{ t: 'Lutar na escada estreita', luta: { inim: [['s_vigia_coral', 2]], ok: 'lanterna', fuga: 'fugiu' } },
        { t: 'Pular da escada para as pedras e correr', fx: [{ dano: '2d6', t: 'cont', em: 'lider' }], ir: 'fugiu' }]
    },
    fugiu: {
      txt: 'A fuga pela pedra molhada termina na praia, com sangue e sal na boca. A Garça Torta continua no escuro, esperando.',
      op: [
        { t: 'Esperar a próxima noite sem lua', fim: true },
        { t: 'Ir contar a Ezequiel que falhou', fim: true }
      ]
    },
    lanterna: {
      txt: 'A sala da lanterna está coberta de sal e ninhos de gaivota. A grande lâmpada de bronze tem um reservatório de óleo de baleia de trezentos anos, que virou cera amarela.',
      op: [
        { t: '[Com fogo alquímico] Quebrar o frasco no pavio', se: { item: 'fogo_alquimico' }, fx: [{ tira: 'fogo_alquimico' }], ir: 'luz' },
        { t: '[Mago] Acender o pavio com um truque', se: { classe: 'mago' }, ir: 'luz' },
        { t: '[Clérigo] Acender o pavio com uma chama sagrada', se: { classe: 'clerigo' }, ir: 'luz' },
        { t: 'Raspar a cera e acender com pederneira', teste: { per: 'sobrevivencia', cd: 15 }, ok: 'luz', falha: 'demora' },
        { t: 'Acender o pavio com a lanterna de mão e torcer para pegar', teste: { per: 'prestidigitacao', cd: 16 }, ok: 'luz', falha: 'demora' }
      ]
    },
    demora: {
      txt: 'A pederneira faísca, faísca, e nada. Lá embaixo, a contagem dos degraus recomeça, mais perto. Quando o pavio finalmente pega, há um vigia na porta.',
      op: [{ t: 'Lutar com o vigia na porta da lanterna', luta: { inim: [['s_vigia_coral', 1], ['afogado', 1]], ok: 'luz' } },
        { t: 'Apagar a lanterna de mão e se esconder atrás da lâmpada', fx: [{ dano: '2d8', t: 'perf', em: 'lider' }], ir: 'luz' }]
    },
    luz: {
      txt: [
        'O pavio pega. A lente gira, rangendo, e a luz do Farol Cego cai sobre o mar pela primeira vez em trezentos anos.',
        'O mar aparece. O canal, as pedras, a espuma. E o recife: coral em forma de dedos, milhares, apontando para cima. Debaixo da superfície, entre os dedos, rostos pálidos olham para a luz.',
        'Na baía, a Garça Torta acende uma lanterna em resposta e começa a passar.'
      ],
      op: [{ t: 'Manter a luz acesa por uma hora', ir: 'segurar' },
        { t: 'Olhar os rostos debaixo da água antes de qualquer coisa', ir: 'segurar' }]
    },
    segurar: {
      txt: 'Os Vigias sobem a escada correndo, sem contar mais nada.',
      op: [
        { t: 'Trancar a porta da lanterna e segurá-la com o corpo', teste: { per: 'atletismo', cd: 16 }, ok: 'passou', falha: 'porta' },
        { t: 'Esperar os vigias na porta', luta: { inim: [['s_vigia_coral', 2]], ok: 'passou' } }
      ]
    },
    porta: {
      txt: 'A porta cede no terceiro golpe de tridente.',
      op: [{ t: 'Lutar entre a porta e a lâmpada', luta: { inim: [['s_vigia_coral', 2]], ok: 'passou' } },
        { t: 'Empurrar o vigia escada abaixo', fx: [{ dano: '2d6', t: 'perf', em: 'lider' }], ir: 'passou' }]
    },
    passou: {
      txt: 'Quando a última lanterna da Garça Torta some depois do recife, o óleo acaba. A luz se apaga sozinha. Uma hora. Foi o prometido.',
      fx: [{ missao: 's_farol_cego', etapa: 2 }],
      op: [{ t: 'Descer e esperar a manhã', cena: 's_farol_manha' },
        { t: 'Ficar no alto até o sol nascer', cena: 's_farol_manha' }]
    }
  }
});

C.cena('s_farol_manha', {
  t: 'A Conta da Luz',
  nos: {
    ini: {
      txt: [
        'De manhã, a Ilha do Farol inteira está na praia, olhando para o mar. Do mar saíram seis Vigias do Véu, que esperam na areia com os tridentes de coral apontados para a ilha.',
        'Um deles fala, com água escorrendo da boca. — A luz foi acesa. A ordem foi quebrada. Quem acendeu vem conosco.',
        'Benvinda sai de casa apoiada na bengala e anda até os vigias. — Fui eu — ela diz. — A chave era minha.'
      ],
      extra: [{ se: { flag: 's_farol_roubou' }, txt: 'Ela não sabe quem tirou a chave do pescoço dela. Ou sabe, e escolheu não dizer.' }],
      op: [
        { t: 'Apresentar-se no lugar dela', ir: 'apresenta' },
        { t: 'Deixar Benvinda assumir a culpa', fx: [{ trevas: 1, em: 'lider' }], ir: 'benvinda' },
        { t: 'Lutar contra os vigias na praia', luta: { inim: [['s_vigia_coral', 3]], ok: 'vencidos' } }
      ]
    },
    apresenta: {
      txt: [
        'Os vigias olham para quem se apresentou, depois para Benvinda, e decidem pelo que foi feito. A mão de um deles, fria como fundo de mar, encosta no peito de quem acendeu. O ar sai dos pulmões e não volta direito por muito tempo.',
        '— Um fôlego pela luz — diz o vigia. — O Véu cobra pouco de quem paga sozinho. — E voltam para o mar.'
      ],
      fx: [{ dano: '4d10', t: 'necro', em: 'lider' }, { rep: 'veu', v: -2 }, { flag: 's_farol_pagou' }],
      op: [
        { t: 'Respirar devagar até o ar voltar', ir: 'fim' },
        { t: 'Olhar Benvinda e não dizer nada', ir: 'fim' }
      ]
    },
    benvinda: {
      txt: [
        'Os vigias pegam Benvinda pelos braços com cuidado, quase com respeito. Ela vira o rosto para o lugar onde o sol nasce, porque sente o calor.',
        'Ela entra no mar sorrindo. A água fecha.'
      ],
      extra: [{ se: { flag: 's_farol_benvinda_sabe' }, txt: 'Antes de entrar na água, ela pede, ao passar: — Me conta como ficou. — E escuta a resposta inteira, parada na espuma, antes de ir.' }],
      fx: [{ flag: 's_farol_benvinda_levada' }],
      op: [
        { t: 'Dizer a ela como ficou a luz', ir: 'fim' },
        { t: 'Olhar o mar até a espuma assentar', ir: 'fim' }
      ]
    },
    vencidos: {
      txt: 'Os vigias ficam na areia, em pedaços de coral. A ilha olha com horror: o mar vai cobrar isso, e com juros. Benvinda volta para casa sem dizer nada e fecha a porta.',
      fx: [{ rep: 'veu', v: -3 }, { flag: 's_farol_vigias_mortos' }],
      op: [
        { t: 'Bater na porta de Benvinda', ir: 'fim' },
        { t: 'Ir embora antes que o mar cobre', ir: 'fim' }
      ]
    },
    fim: {
      txt: 'Na taverna do Farol Cego, Ezequiel deixou a bolsa prometida com o taverneiro, e um bilhete: "Trinta e dois. Contei duas vezes."',
      extra: [{ se: { ou: [{ flag: 's_lua_partiu' }, { flag: 's_lua_ilan_salvo' }] }, txt: 'Dalva e Ilan estão entre os trinta e dois.' }],
      fx: [{ ouro: 300 }, { flag: 's_farol_aceso' }, { missao: 's_farol_cego', fim: 'concluida' }, { xp: 800 }],
      op: [
        { t: 'Guardar o bilhete de Ezequiel', fim: true },
        { t: 'Deixar parte da bolsa para a ilha pagar o que o mar cobrar', fx: [{ ouro: -100 }, { rep: 'povo', v: 1 }], fim: true }
      ]
    }
  }
});

C.acao('ilha_farol', { t: 'Falar com o contrabandista no canto do Farol Cego', cena: 's_farol_ini', missao: 's_farol_cego', se: { missao: 's_farol_cego', estado: 'nova' }, ico: 'fala' });
C.acao('ilha_farol', { t: 'Pedir a chave do farol à faroleira cega', cena: 's_farol_benvinda', missao: 's_farol_cego', se: { missao: 's_farol_cego', etapa: 0 }, ico: 'mao' });
C.acao('ilha_farol', { t: 'Subir ao farol na noite sem lua, sem ninguém junto', cena: 's_farol_subida', missao: 's_farol_cego', se: [{ missao: 's_farol_cego', etapa: 1 }, { item: 's_chave_farol' }], solo: true, ico: 'porta' });
C.rumor({ reg: 'mares_cinzentas', txt: 'O contrabandista do canto do Farol Cego precisa de luz numa noite sem lua, e paga bem. Dizem que o porão dele não cheira a bacalhau.', se: { missao: 's_farol_cego', estado: 'nova' } });

/* ---------- O Coral de Dedos — pacto com algo antigo (nível 9) ---------- */
C.pnj('s_matias', { n: 'Matias Perlado', desc: 'Chefe dos mergulhadores de pérola da Ilha do Farol. Vende fôlegos de criança aos gnomos do Arquivo.' });
C.pnj('s_velho', { n: 'O Velho do Recife', desc: 'Uma coisa de coral mais velha que a Imperatriz e que as ilhas. Guarda o que o mar não devolve.' });
C.monstro('s_mergulhador', { n: 'Mergulhador de Pérola', tipo: 'humanoide', nd: '1', ca: 13, pv: 32, m: [2, 3, 2, 0, 1, 0],
  ac: [{ n: 'Faca de Concha', a: 5, d: '1d6+3', t: 'cort' }, { n: 'Arpão', a: 5, d: '1d8+3', t: 'perf', dist: 1 }], ouro: '2d10' });
C.monstro('s_velho_recife', { n: 'O Velho do Recife', tipo: 'monstruosidade', nd: '8', ca: 16, pv: 160, m: [5, 0, 5, 2, 3, 2], res: ['fogo', 'cort', 'perf'], imu: ['ven'], cimu: ['envenenado', 'amedrontado', 'contido', 'afogando'], chefe: 1, lend: 1,
  multi: ['Dedos de Coral', 'Dedos de Coral'],
  ac: [{ n: 'Dedos de Coral', a: 8, d: '2d10+5', t: 'perf', c: ['contido', 1, 'for', 16] }, { n: 'Maré Antiga', sv: 'for', cd: 16, d: '6d6', t: 'cont', meia: 1, alvos: 99, rec: 5, c: ['caido', 1] },
    { n: 'Canto dos Fôlegos', sv: 'sab', cd: 15, alvos: 2, c: ['incapacitado', 1], rec: 4, magia: 1 }],
  fases: [{ em: 0.5, txt: 'O recife inteiro se mexe. Os dedos de coral se fecham em volta da caverna, e os afogados saem de dentro deles.', inv: [['afogado', 2]] }],
  ouro: '6d10', desc: 'Um rosto do tamanho de um penhasco, feito de coral branco, com olhos de pérola maiores que um homem.' });
C.item('s_perola_velho', { n: 'Pérola-Mãe do Recife', k: 'acessorio', res: ['necro'], magico: 1, $: 1200, desc: 'Pérola do tamanho de uma cabeça, onde mil fôlegos de criança cantam. Resistência a dano necrótico.' });
C.efeito('s_folego_recife', { n: 'Fôlego do Recife', d: 'Você deu um ano de ar ao Velho do Recife. Respira devagar, com gosto de sal. Imune a afogar; +1 em salvaguardas de Constituição.', imuCond: ['afogando'], svAtr: { con: 1 } });

C.missao('s_coral_dedos', {
  n: 'O Coral de Dedos', tipo: 'secundaria', reg: 'mares_cinzentas', nv: 9, grupo: 'qualquer',
  desc: 'No Recife dos Afogados, o coral guarda o último fôlego das crianças do Tributo. Os mergulhadores vendem. Algo velho cobra.',
  etapas: ['Chegar ao coração do Recife dos Afogados.', 'Ouvir o Velho do Recife.', 'Voltar à Ilha do Farol e acertar contas com Matias Perlado.']
});

C.cena('s_coral_ini', {
  t: 'Pérolas que Cantam',
  nos: {
    ini: {
      txt: [
        'Os mergulhadores de pérola da Ilha do Farol moram numa casa comprida na ponta da praia e são os únicos da ilha que comem carne toda semana. O chefe, Matias Perlado, tem os pulmões de um peixe e as mãos de um joalheiro.',
        'Ele abre uma caixinha de veludo. Dentro, pérolas cinzentas. — Segure no ouvido.',
        'Dentro da pérola, uma voz pequena diz mãe. Em outra, alguém cantarola uma cantiga de ninar pela metade e para, como quem engole água.',
        '— Pérolas de fôlego. Crescem no Recife dos Afogados, em volta do último ar das crianças da lua nova. Os gnomos do Arquivo de Areia pagam cem peças cada. — Matias fecha a caixa. — Mas o recife tem dono, uma coisa mais velha que a Imperatriz. Levou quatro mergulhadores meus em uma lua. Seiscentas peças para quem matar.'
      ],
      extra: [{ se: { flag: 's_sinos_recife' }, txt: 'As crianças do sino da Ilha dos Sinos Mudos falaram do coral de dedos. Lá ninguém toca nada. Lá ninguém chama.' }],
      op: [
        { t: 'Aceitar o contrato de Matias', fx: [{ descobre: 'recife_afogados' }, { missao: 's_coral_dedos', etapa: 0 }], ir: 'aceita' },
        { t: 'Recusar', fim: true }
      ]
    },
    aceita: {
      txt: 'Matias desenha na areia o caminho pelo casco da galé afundada. — Lá embaixo, bem no fundo, o coral tem cara. Quando ele falar, não responda.',
      op: [
        { t: 'Perguntar a Matias o nome dos quatro que o recife levou', fim: true },
        { t: 'Devolver a pérola que ainda está na mão', fim: true }
      ]
    }
  }
});

C.cena('s_coral_canto', {
  t: 'O Canto do Recife',
  nos: {
    ini: {
      txt: [
        'O Recife dos Afogados cresce sobre navios afundados e sobre outra coisa. O coral tem forma de dedos, milhares, apontando para cima.',
        'Quando a maré baixa, sai dele um canto pequeno, de muitas vozes. Ninguém mergulha aqui sem motivo.'
      ],
      extra: [{ se: { flag: 's_sinos_recife' }, txt: 'As crianças do sino disseram: os outros estão no coral de dedos.' }],
      op: [
        { t: 'Descer ao coração do recife', fx: [{ missao: 's_coral_dedos', etapa: 0 }], cena: 's_coral_descida' },
        { t: 'Ir embora', fim: true }
      ]
    }
  }
});

C.cena('s_coral_descida', {
  t: 'O Casco da Galé',
  nos: {
    ini: {
      txt: [
        'A descida é pelo casco de uma galé afundada, aberto como uma caixa de costelas. Em volta, os dedos de coral se fecham devagar quando alguém passa, e abrem de novo. Dentro de cada dedo, uma bolha de ar presa, brilhando.',
        'Mais fundo, sahuagin raspam o coral com facas de osso, enchendo sacos de pérolas. Não são só os mergulhadores da ilha que vendem fôlego.'
      ],
      op: [
        { t: 'Passar pelos sahuagin sem ser visto', teste: { per: 'furtividade', cd: 16, quem: 'grupo' }, ok: 'coracao', falha: 'sahuagin' },
        { t: 'Abrir caminho entre eles', ir: 'sahuagin' }
      ]
    },
    sahuagin: {
      txt: 'Os sahuagin largam os sacos e erguem as lanças. Entre eles, afogados se soltam do coral como frutos podres.',
      op: [{ t: 'Lutar no casco da galé', luta: { inim: [['sahuagin', 5], ['afogado', 2]], ok: 'coracao' } },
        { t: 'Nadar por baixo deles, pelo casco', fx: [{ dano: '2d8', t: 'perf', em: 'aleatorio' }], ir: 'coracao' }]
    },
    coracao: {
      txt: 'Depois da galé, o coral desce em degraus até uma caverna. O canto vem de lá.',
      fx: [{ missao: 's_coral_dedos', etapa: 1 }],
      op: [{ t: 'Entrar na caverna', cena: 's_coral_velho' },
        { t: 'Seguir o canto com a mão na parede de coral', cena: 's_coral_velho' }]
    }
  }
});

C.cena('s_coral_velho', {
  t: 'O Velho do Recife',
  nos: {
    ini: {
      txt: [
        'No coração do recife, o coral forma uma caverna, e a caverna tem um rosto. Um rosto do tamanho de um penhasco, de coral branco e pedra, com dois olhos de pérola maiores que um homem.',
        'O Velho do Recife fala com a voz da maré baixando. — Eu já era velho quando as ilhas eram montanhas. Guardo o que o mar não devolve. Não sou a outra, a que não devolve nunca. Eu devolveria, se alguém pedisse direito.',
        '— Os fôlegos das crianças ficam no meu coral porque ninguém lá em cima quer lembrar deles. Os de cima vêm arrancar os fôlegos para vender. Eu levo os de cima. É justo?'
      ],
      extra: [{ se: { imp: 'veu', v: 'morto' }, txt: 'Sem Morwenna, o Véu está rasgado, e o recife sente. Os fôlegos se mexem dentro das bolhas como peixes num balde. O Velho parece maior, e mais cansado.' }],
      op: [
        { t: 'Perguntar o que ele quer para soltar os fôlegos', ir: 'oferta' },
        { t: 'Prometer que os mergulhadores não vão mais voltar', se: { semFlag: 's_coral_t1' }, fx: [{ flag: 's_coral_t1' }], teste: { per: 'persuasao', cd: 17 }, ok: 'trato', falha: 'furia' },
        { t: 'Lutar contra o Velho do Recife', luta: { inim: [['s_velho_recife', 1], ['afogado', 2]], ok: 'morto', fuga: 'recua' } }
      ]
    },
    recua: {
      txt: 'A subida pelo casco da galé é uma fuga no escuro, com o recife fechando os dedos atrás. O Velho não persegue. Ele nunca precisou.',
      op: [
        { t: 'Voltar à superfície e respirar até doer', fim: true },
        { t: 'Prometer ao recife que volta', fim: true }
      ]
    },
    furia: {
      txt: 'O Velho ri, e o recife inteiro treme. — Promessa de vivo. O mar está cheio delas, no fundo, com os donos.',
      op: [{ t: 'Lutar', luta: { inim: [['s_velho_recife', 1], ['afogado', 2]], ok: 'morto', fuga: 'recua' } },
        { t: 'Recuar pelo casco da galé', ir: 'recua' }]
    },
    oferta: {
      txt: '— Um fôlego vivo. Um ano do ar de quem respira lá em cima. Com ele eu fecho a conta, solto os fôlegos, e as crianças acabam. As pérolas vão apagar. — Os olhos de pérola giram devagar. — Quem dá?',
      op: [
        { t: 'Dar o próprio fôlego ao Velho', teste: { sv: 'con', cd: 15, quem: 'escolher' }, ok: 'pacto', falha: 'pacto_duro' },
        { t: 'Recusar e lutar', luta: { inim: [['s_velho_recife', 1], ['afogado', 2]], ok: 'morto', fuga: 'recua' } },
        { t: 'Recusar e ir embora', ir: 'recua' }
      ]
    },
    pacto: {
      txt: [
        'O Velho estende um dedo de coral do tamanho de um mastro e toca o peito de {ator}. O ar sai e não volta. Por um instante que dura demais, não há fôlego nenhum. Depois há, mas diferente: mais lento, mais fundo, com gosto de sal.',
        'Em volta, os dedos de coral se abrem todos ao mesmo tempo. As bolhas sobem. Milhares. Sobem rindo, ou chorando, ou cantando metade de uma cantiga, e estouram na superfície como chuva ao contrário.',
        'O recife fica quieto. Pela primeira vez em trezentos anos, não canta.'
      ],
      fx: [{ dano: '2d10', t: 'necro', em: 'ator' }, { dom: 's_folego_recife', em: 'ator' }, { flag: 's_coral_pacto' }, { flag: 's_coral_soltos' }, { missao: 's_coral_dedos', etapa: 2 }],
      op: [
        { t: 'Subir com o fôlego novo', fim: true },
        { t: 'Ficar ouvindo o recife calado mais um pouco', fim: true }
      ]
    },
    pacto_duro: {
      txt: [
        'O dedo de coral toca o peito de {ator}, e o ar sai tão depressa que o mundo escurece. {ator} acorda caíd{ator.o} no chão da caverna, com sal na boca e as costelas doendo como se alguém tivesse sentado nelas.',
        'Em volta, as bolhas sobem. Milhares. O recife fica quieto. Pela primeira vez em trezentos anos, não canta.'
      ],
      fx: [{ dano: '4d10', t: 'necro', em: 'ator' }, { dom: 's_folego_recife', em: 'ator' }, { flag: 's_coral_pacto' }, { flag: 's_coral_soltos' }, { missao: 's_coral_dedos', etapa: 2 }],
      op: [
        { t: 'Subir com o fôlego novo, devagar', fim: true },
        { t: 'Deixar que alguém carregue quem pagou', fim: true }
      ]
    },
    trato: {
      txt: '— Promessa de vivo — diz o Velho, e a maré baixa um pouco mais. — Eu aceito, porque estou cansado. Se eles pararem, eu paro. Os fôlegos ficam comigo, guardados. Ninguém vende, ninguém leva.',
      fx: [{ flag: 's_coral_trato' }, { missao: 's_coral_dedos', etapa: 2 }],
      op: [
        { t: 'Agradecer ao Velho', fim: true },
        { t: 'Prometer de novo, para ele ouvir duas vezes', fim: true }
      ]
    },
    morto: {
      txt: [
        'O Velho do Recife não cai: desmorona. O rosto de coral racha da testa ao queixo, e os olhos de pérola rolam para o fundo da caverna. Um deles, o esquerdo, continua brilhando.',
        'É a pérola-mãe, do tamanho de uma cabeça, onde todos os fôlegos do recife estão presos. Dentro dela, mil vozes pequenas chamam ao mesmo tempo.'
      ],
      fx: [{ flag: 's_coral_velho_morto' }],
      op: [
        { t: 'Arrancar a pérola-mãe e levá-la', fx: [{ item: 's_perola_velho' }, { trevas: 1, em: 'escolher' }, { flag: 's_coral_perola' }, { missao: 's_coral_dedos', etapa: 2 }], ir: 'levada' },
        { t: 'Esmagar a pérola-mãe e soltar os fôlegos', fx: [{ flag: 's_coral_soltos' }, { missao: 's_coral_dedos', etapa: 2 }], ir: 'esmagada' }
      ]
    },
    levada: {
      txt: 'A pérola-mãe é pesada e morna. Levada contra o peito, canta baixinho, em mil vozes, a mesma cantiga de ninar pela metade.',
      op: [
        { t: 'Tapar a pérola com a mão para não ouvir', fim: true },
        { t: 'Ouvir a cantiga até a superfície', fim: true }
      ]
    },
    esmagada: {
      txt: 'A pérola-mãe racha como gelo fino. As bolhas sobem, milhares, e estouram na superfície como chuva ao contrário. O recife fica quieto.',
      op: [
        { t: 'Olhar as bolhas subirem', fim: true },
        { t: 'Juntar os cacos da pérola-mãe', fim: true }
      ]
    }
  }
});

C.cena('s_coral_volta', {
  t: 'A Casa dos Mergulhadores',
  nos: {
    ini: {
      txt: 'Matias Perlado espera na porta da casa comprida, com os mergulhadores atrás dele.',
      extra: [
        { se: { flag: 's_coral_soltos' }, txt: 'Todas as pérolas da ilha estão foscas. Seguradas no ouvido, não fazem barulho nenhum. Matias segura uma caixa cheia delas como quem segura cinza.' },
        { se: { flag: 's_coral_trato' }, txt: 'O recife ainda canta à noite. Mas nenhum mergulhador foi levado desde a descida.' }
      ],
      op: [
        { t: 'Cobrar o pagamento pela morte do Velho', se: { flag: 's_coral_velho_morto' }, ir: 'pago' },
        { t: 'Dizer a Matias que o comércio acabou', se: { flag: 's_coral_soltos' }, ir: 'acabou' },
        { t: 'Contar aos mergulhadores o trato com o Velho', se: { flag: 's_coral_trato' }, teste: { per: 'persuasao', cd: 16 }, ok: 'trato_aceito', falha: 'acabou' },
        { t: 'Vender a pérola-mãe a Matias', se: { item: 's_perola_velho' }, fx: [{ tira: 's_perola_velho' }, { ouro: 900 }, { trevas: 1, em: 'escolher' }], ir: 'vendida' },
        { t: 'Contar a Matias o que há no coração do recife', ir: 'conta' },
        { t: 'Devolver o contrato e ir embora', ir: 'devolve' }
      ]
    },
    pago: {
      txt: 'Matias conta seiscentas peças, devagar, molhando o dedo.',
      extra: [{ se: { flag: 's_coral_soltos' }, txt: 'Ele paga sabendo que pagou para matar o próprio negócio. As pérolas foscas na caixa não valem nem o veludo.' }],
      fx: [{ ouro: 600 }, { missao: 's_coral_dedos', fim: 'concluida' }, { xp: 900 }],
      op: [
        { t: 'Contar as peças na frente dos mergulhadores', fim: true },
        { t: 'Deixar uma parte para as mães da ilha', fx: [{ ouro: -100 }, { rep: 'povo', v: 1 }], fim: true }
      ]
    },
    acabou: {
      txt: 'Matias entende tudo de uma vez. Os mergulhadores atrás dele também: sem fôlego para vender, voltam a pescar como todo mundo, e a passar fome como todo mundo. Facas de concha aparecem nas mãos.',
      op: [
        { t: 'Encarar os mergulhadores até desistirem', teste: { per: 'intimidacao', cd: 17 }, ok: 'desistem', falha: 'luta' },
        { t: 'Lutar', ir: 'luta' }
      ]
    },
    luta: {
      txt: 'Os mergulhadores avançam pela areia molhada.',
      op: [{ t: 'Lutar contra os mergulhadores', luta: { inim: [['s_mergulhador', 4], ['capitao_bandido', 1]], ok: 'desistem' } },
        { t: 'Recuar até a água e deixar Matias sozinho com as pérolas', ir: 'desistem' }]
    },
    desistem: {
      txt: 'Matias joga a caixa de pérolas foscas no mar, com raiva. As mulheres da ilha, que assistiam de longe, não dizem nada. Algumas sorriem, pela primeira vez em muitas luas.',
      fx: [{ rep: 'povo', v: 1 }, { missao: 's_coral_dedos', fim: 'concluida' }, { xp: 900 }],
      op: [
        { t: 'Sorrir de volta para as mulheres', fim: true },
        { t: 'Ir embora antes que Matias pense em outra coisa', fim: true }
      ]
    },
    trato_aceito: {
      txt: 'Os mergulhadores discutem a noite toda. De manhã, aceitam: ninguém quer morrer no coral, e o Velho não mente. Matias vende a casa comprida e vai embora para o continente. O recife continua cantando, guardado.',
      fx: [{ rep: 'povo', v: 1 }, { missao: 's_coral_dedos', fim: 'concluida' }, { xp: 900 }],
      op: [
        { t: 'Desejar boa viagem a Matias', fim: true },
        { t: 'Ficar para ouvir o recife à noite', fim: true }
      ]
    },
    vendida: {
      txt: 'Matias segura a pérola-mãe contra o ouvido e fecha os olhos. Dentro dela, mil crianças dizem mãe ao mesmo tempo. Ele sorri e paga novecentas peças. Os gnomos do Arquivo vão pagar dez vezes isso.',
      fx: [{ missao: 's_coral_dedos', fim: 'concluida' }, { xp: 900 }],
      op: [
        { t: 'Contar as novecentas peças', fim: true },
        { t: 'Não olhar para o mar ao sair', fim: true }
      ]
    },
    conta: {
      txt: [
        'Matias escuta sem piscar. Quando a história chega ao rosto de coral, ele ri curto. — Eu sei o que tem lá. Sempre soube. Pérola não cresce de nada.'
      ],
      op: [
        { t: 'Perguntar como ele dorme', ir: 'ini' },
        { t: 'Encerrar a conversa', ir: 'ini' }
      ]
    },
    devolve: {
      txt: [
        'Matias pega o contrato e o rasga em quatro, sem raiva. — Então o recife continua sendo problema de quem mergulha. — Atrás dele, os mergulhadores voltam para dentro da casa comprida.'
      ],
      fx: [{ missao: 's_coral_dedos', fim: 'concluida' }, { xp: 600 }],
      op: [
        { t: 'Ir embora pela praia', fim: true },
        { t: 'Avisar que o Velho também sabe o nome dele', fim: true }
      ]
    }
  }
});

C.acao('ilha_farol', { t: 'Falar com os mergulhadores de pérola', cena: 's_coral_ini', missao: 's_coral_dedos', se: [{ missao: 's_coral_dedos', estado: 'nova' }, { nivel: 7 }], ico: 'fala' });
C.acao('recife_afogados', { t: 'Seguir o canto que vem do coral', cena: 's_coral_canto', missao: 's_coral_dedos', se: { missao: 's_coral_dedos', estado: 'nova' }, ico: 'olho' });
C.acao('recife_afogados', { t: 'Descer pelo casco da galé afundada', cena: 's_coral_descida', missao: 's_coral_dedos', se: { missao: 's_coral_dedos', etapa: 0 }, ico: 'porta' });
C.acao('recife_afogados', { t: 'Voltar à caverna do Velho do Recife', cena: 's_coral_velho', missao: 's_coral_dedos', se: { missao: 's_coral_dedos', etapa: 1 }, ico: 'caveira' });
C.acao('ilha_farol', { t: 'Voltar à casa dos mergulhadores', cena: 's_coral_volta', missao: 's_coral_dedos', se: { missao: 's_coral_dedos', etapa: 2 }, ico: 'fala' });
C.rumor({ reg: 'mares_cinzentas', txt: 'Os mergulhadores da Ilha do Farol vendem pérolas que cantam para os gnomos de Sahrim. Ninguém pergunta de quem é o canto.', descobre: 'recife_afogados', se: [{ missao: 's_coral_dedos', estado: 'nova' }, { nivel: 7 }] });
