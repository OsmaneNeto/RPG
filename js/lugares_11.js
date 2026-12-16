/* Crônicas de Vaelmor — lugares do mundo aberto, parte 11: Vale Pútrido.
   Chegadas, rumores e missões dos lugares m2_ do Vale em js/mundo_2.js, por comarca:
   Cal-Branca (Estacada do Norte, As Caieiras, Acampamento do Cordão), Três Cadeados (Poço Doce, Jaula da Quarentena),
   Terra dos Bicos (Vila dos Bicos, Pátio dos Carregadores), Os Veraneios (Defumadouro do Rio Verde, Contadoria) e
   Sangradouro (Ermida dos Flagelantes, Sanatório das Sangrias, Tábua da Cal).
   Missões: l_m_bicos (nv 3) e l_m_sangrias (nv 4). Prefixo l_. */
'use strict';
C.arquivo('lugares');

/* ======================================================================
   Criaturas desta parte
   ====================================================================== */
C.monstro('l_cordao_soldado', { n: 'Soldado do Cordão', tipo: 'humanoide', nd: '1/2', ca: 15, pv: 16, m: [1, 1, 1, 0, 0, 0],
  ac: [{ n: 'Lança', a: 3, d: '1d6+1', t: 'perf' }, { n: 'Besta Leve', a: 3, d: '1d8+1', t: 'perf', dist: 1 }], ouro: '1d8',
  desc: 'Soldado de Ferro de pano de vinagre no rosto, que guarda as estacas do lado de fora e tem mais medo de tosse que de espada.' });
C.monstro('l_caieiras_capataz', { n: 'Capataz da Cal', tipo: 'humanoide', nd: '1', ca: 13, pv: 30, m: [2, 0, 2, 0, 0, 0],
  ac: [{ n: 'Corrente', a: 4, d: '1d8+2', t: 'cont' }, { n: 'Punhado de Cal', a: 3, d: '1d4', t: 'acido', dist: 1, c: ['cego', 1, 'con', 11] }], ouro: '2d8',
  desc: 'Ganha por peso de cal entregue, não por homem vivo no fim do dia. Tem as mãos brancas e as unhas limpas, porque nunca encosta em nada.' });
C.monstro('l_sangrias_enfermeiro', { n: 'Enfermeiro do Porão', tipo: 'humanoide', nd: '1/2', ca: 12, pv: 20, m: [2, 1, 1, 0, 0, -1],
  ac: [{ n: 'Porrete', a: 4, d: '1d6+2', t: 'cont' }, { n: 'Agulha de Sangria', a: 3, d: '1d4+1', t: 'perf', c: ['envenenado', 2, 'con', 11] }], ouro: '1d10',
  desc: 'Avental branco lavado todo dia e manga arregaçada. Segura os braços dos doadores com a mesma força com que segura os dos que fogem.' });
C.monstro('l_sangrias_sangrador', { n: 'Mestre-Sangrador Tibúrcio', tipo: 'humanoide', nd: '2', ca: 14, pv: 45, m: [1, 2, 2, 2, 1, 1], multi: ['Lanceta', 'Lanceta'],
  ac: [{ n: 'Lanceta', a: 4, d: '1d6+2', t: 'perf' }, { n: 'Frasco de Febre', sv: 'con', cd: 12, d: '2d6', t: 'ven', meia: 1, alvos: 2, rec: 5 }], ouro: '3d10',
  desc: 'O braço direito do doutor-diretor. Conhece o peso de cada gota e nunca derramou uma.' });

/* ======================================================================
   CAL-BRANCA
   ====================================================================== */

/* ---------- Estacada do Norte ---------- */
C.pnj('l_estacada_arminda', { n: 'Arminda Caleiro', desc: 'Caleira livre presa por dívida, com a argola dos condenados no pescoço. Fala com os de fora pela fresta do portão.' });
C.pnj('l_estacada_isidro', { n: 'Sargento Isidro Bastos', desc: 'Sargento de Ferro da porta da Estacada. Recebe de quem paga para ele não ver e do Império, que paga para ele ver tudo.' });

C.cena('l_estacada', {
  t: 'A Porta das Estacas',
  nos: {
    ini: {
      txt: [
        'A Estacada do Norte é uma muralha de troncos apontados para o céu, duas vezes a altura de um homem, que some na névoa para os dois lados. A única porta é um portão de tábuas cintado de ferro, com uma fresta na altura da boca. Do lado de fora ficam as barracas, as fogueiras e os soldados de Ferro, com panos molhados em vinagre amarrados no rosto. Do lado de dentro fica o Vale.',
        'Na fresta aparecem dez dedos de uma vez, abertos, palmas para baixo: é assim que os valeiros cumprimentam, mostrando as unhas. Estão limpas, esfoladas de tanto esfregar. Atrás delas, uma voz de mulher, rouca de cal: — Unhas limpas. {Voces} {sao} de fora. Me escute{m} antes que o sargento volte.',
        'Ela se chama Arminda Caleiro e tem no pescoço um aro de ferro, igual ao dos condenados. Desde o verão as Fossas pedem o dobro de cal, e o arrematante, sem presos bastantes, mandou prender por dívida quem devia uma moeda. — Hoje não tem lua. Vinte de nós vão tentar o portão de madrugada. Meu marido vai junto. — Ela engole em seco. — Os soldados sabem. Estão esperando com as bestas carregadas.',
        'O Sargento Isidro Bastos volta da fogueira limpando as mãos no avental. Ouve o fim da conversa sem pressa, como quem já sabia de tudo. — Tem gente que me paga para não ver — diz a {voces}, baixo. — E tem o Império, que me paga para ver tudo. Hoje eu ainda não decidi quem paga mais.'
      ],
      fx: [{ flag: 'l_c_estacada' }],
      op: [
        { t: 'Avisar Arminda pela fresta de que os soldados sabem e que ninguém deve vir', ir: 'aviso' },
        { t: 'Pagar o sargento para não ver nada de madrugada (15 po)', se: { ouro: 15 }, mostrar: 'Isidro quer 15 po pelo sono dele', fx: [{ ouro: -15 }], ir: 'suborno' },
        { t: 'Convencer o sargento de que mandar matar devedor não é ordem de ninguém', teste: { per: 'persuasao', cd: 13 }, ok: 'convencido', falha: 'teimoso' },
        { t: 'Oferecer ao sargento ajuda para vigiar o portão, por um soldo', ir: 'vigia' },
        { t: 'Seguir caminho: o portão não é problema de {voces}', fim: true }
      ]
    },
    aviso: {
      txt: [
        'Do outro lado da fresta, um silêncio comprido. Depois, a voz de Arminda, mais baixa: — Então eu fico com a argola. E ele também. Mas fica vivo. — Os dedos somem da fresta. Quando voltam, estão fechados, segurando alguma coisa: um pedaço de giz do tamanho de um ovo, embrulhado num pano. — É tudo o que eu tenho. Na Cal-Branca, giz é pão.',
        'À noite ninguém tenta o portão. As bestas dos soldados esfriam carregadas, e o sargento passa a madrugada inteira olhando para {voces} com uma cara que não é raiva. É desapontamento de quem perdeu uma aposta.'
      ],
      fx: [{ flag: 'l_estacada_aviso' }, { rep: 'povo', v: 1 }, { xp: 60 }],
      op: [
        { t: 'Prometer a Arminda passar nas Caieiras para ver o marido dela', fx: [{ descobre: 'm2_caieiras' }, { flag: 'l_estacada_promessa' }], fim: true },
        { t: 'Devolver o giz pela fresta: ela precisa mais', fx: [{ trevas: -1, em: 'ator' }], fim: true },
        { t: 'Guardar o giz e ir embora sem olhar o sargento', fim: true }
      ]
    },
    suborno: {
      txt: [
        'Isidro conta as moedas sem tirar o pano do rosto e manda os homens dormirem cedo. De madrugada o portão range, alguém tropeça, alguém abafa um palavrão, e passos descalços se afastam pela estrada da Encruzilhada. Nenhuma besta dispara. Vinte pessoas somem na névoa de Brumafunda.',
        'Ao amanhecer, presa numa lasca do portão, fica uma tira de pano rasgada de uma manga. Tem um fio verde, de quem já sobreviveu à febre. E tem, grudada no pano, uma unha arrancada. Preta da raiz até a ponta.'
      ],
      fx: [{ flag: 'l_estacada_fuga' }, { rep: 'povo', v: 1 }, { rep: 'ferro', v: -1 }, { xp: 60 }, { log: 'Vinte caleiros fugiram pela Estacada do Norte. Um deles levava a febre na unha.' }],
      op: [
        { t: 'Queimar o pano na fogueira e não pensar mais nisso', fim: true },
        { t: 'Contar ao sargento da unha preta, para ele mandar avisar Brumafunda', fx: [{ flag: 'l_estacada_avisou_febre' }, { rep: 'ferro', v: 1 }], fim: true },
        { t: 'Rezar baixo pelos vinte e pelo que vão levar consigo', fx: [{ rep: 'igreja', v: 1 }], fim: true }
      ]
    },
    convencido: {
      txt: [
        'Isidro escuta, puxa o pano para baixo do queixo e cospe no fogo. — A ordem diz para não deixar ninguém passar. Não diz para onde a besta tem de apontar. — Ele volta para a fogueira e diz alguma coisa aos homens que faz dois deles rir e um deles chorar.',
        'De madrugada as bestas disparam todas de uma vez, alto, por cima das estacas. Os vinte passam correndo sob as setas que assobiam para as estrelas. Um torce o pé. Ninguém morre. De manhã, o sargento registra no livro da porta: "Tentativa de fuga repelida. Sem baixas."'
      ],
      fx: [{ flag: 'l_estacada_fuga' }, { flag: 'l_estacada_isidro_amigo' }, { rep: 'povo', v: 1 }, { xp: 90 }],
      op: [
        { t: 'Apertar a mão do sargento, de luva', fim: true },
        { t: 'Perguntar a Isidro se ele dorme bem', fim: true },
        { t: 'Ir embora antes que o Império leia o livro', fim: true }
      ]
    },
    teimoso: {
      txt: [
        'Isidro espera o fim da conversa, por educação. — Bonito. Eu tenho mulher em Forca Alta e marca no peito. A marca queima quando eu falto. — Ele bate no esterno com dois dedos. — Hoje eu vejo tudo.',
        'A tarde cai. Os soldados enceram as cordas das bestas e esticam os panos de vinagre no rosto. Do outro lado da fresta, ninguém responde mais.'
      ],
      op: [
        { t: 'Gritar pela fresta, assim mesmo, que é uma armadilha', ir: 'aviso' },
        { t: 'Ficar acordado para ver o que acontece', ir: 'noite' },
        { t: 'Ir embora antes de escurecer', fim: true }
      ]
    },
    noite: {
      txt: [
        'O portão range às três da madrugada. As bestas disparam juntas, um estalo só. Depois o barulho é de gente: o grito de quem foi atingido, o de quem viu, os pés que voltam correndo para dentro. Os soldados recarregam devagar, porque não há pressa.',
        'De manhã há onze corpos espetados nas pontas das estacas, onde caíram tentando pular. Os soldados não os tiram de lá: é o aviso. Um deles tem uma argola de ferro no pescoço e as unhas limpas. Do lado de dentro, alguém chora alto, contra todos os costumes do Vale, e ninguém manda parar.'
      ],
      fx: [{ flag: 'l_estacada_massacre' }, { log: 'Onze caleiros morreram nas estacas da Estacada do Norte, numa noite sem lua.' }],
      op: [
        { t: 'Ajudar a tirar os corpos das estacas antes que levantem', fx: [{ rep: 'povo', v: 1 }, { trevas: -1, em: 'lider' }, { xp: 40 }], fim: true },
        { t: 'Ir embora pela estrada da Encruzilhada sem olhar para trás', fim: true },
        { t: 'Cuspir na fogueira do sargento ao passar', fx: [{ rep: 'ferro', v: -1 }], fim: true }
      ]
    },
    vigia: {
      txt: [
        'Isidro olha {voces} de cima a baixo, avaliando braços como se avalia cavalo. — Dez peças por cabeça de quem pular. O Império paga por argola devolvida, viva ou não. — Ele entrega uma besta de reserva e aponta um lugar na fila, entre dois soldados que não olham para os lados.',
        'O portão range às três. As bestas disparam juntas. O que acontece nos próximos minutos é rápido e barulhento e cheira a sangue e a cal. De manhã, o sargento conta as argolas e paga com as moedas ainda frias.'
      ],
      fx: [{ flag: 'l_estacada_massacre' }, { flag: 'l_estacada_atirou' }, { ouro: 30 }, { trevas: 1, em: 'todos' }, { rep: 'ferro', v: 1 }, { rep: 'povo', v: -2 }, { log: 'Vocês ajudaram os soldados de Ferro a matar os caleiros que fugiam pela Estacada.' }],
      op: [
        { t: 'Guardar as moedas e não contar a ninguém', fim: true },
        { t: 'Jogar as moedas por cima das estacas, para o lado de dentro', fx: [{ ouro: -30 }, { trevas: -1, em: 'lider' }], fim: true },
        { t: 'Pedir ao sargento trabalho para a próxima lua nova', fx: [{ trevas: 1, em: 'lider' }, { rep: 'ferro', v: 1 }], fim: true }
      ]
    }
  }
});
C.chegada('m2_estacada', { cena: 'l_estacada', uma: 1 });
C.rumor({ reg: ['vale_putrido', 'brumafunda'], txt: 'O cordão de estacas em volta do Vale só tem uma porta, a Estacada do Norte, a um dia da Encruzilhada. Dizem que o sargento de lá vende o sono dele, e que nas noites sem lua as bestas disparam sozinhas.', descobre: 'm2_estacada' });

/* ---------- As Caieiras ---------- */
C.pnj('l_caieiras_valdo', { n: 'Valdo Caleiro', desc: 'Caleiro livre preso por uma dívida de quatro moedas, com a argola dos condenados no pescoço. Marido de Arminda.' });
C.pnj('l_caieiras_nicasio', { n: 'Nicásio Moura', desc: 'Capataz das Caieiras. Ganha por peso de cal entregue às Fossas.' });

C.cena('l_caieiras', {
  t: 'Pão Quente',
  nos: {
    ini: {
      txt: [
        'As Caieiras são um degrau branco aberto no morro, cheio de fornos redondos de pedra que fumegam como chaminés de casa. A poeira cobre tudo: o chão, os telhados de palha, as pessoas. Os homens que carregam a cal viva nos cestos têm os ombros untados de sebo rançoso e a pele dos braços em casca, comida até a carne. Chamam a cal de pão quente. É a única coisa que nunca falta ali.',
        'Quando {voces} chega{m}, o trabalho para de repente. Todas as picaretas batem na pedra, três vezes, juntas. Depois voltam ao serviço. Um velho caiu na boca de um forno. Ninguém foi buscá-lo. Na Cal-Branca, a cal vale mais que o corpo, e as três batidas são o único enterro que ele vai ter.',
        'O capataz Nicásio Moura passa entre os fornos com uma corrente enrolada no braço, de mãos brancas e unhas limpas, porque nunca encosta em nada. Atrás dele, preso pela argola a um carrinho de mão, um homem magro faz força para não tossir na frente do capataz. — Valdo Caleiro — o homem diz, sem levantar os olhos. — Devia quatro moedas ao arrematante. Agora devo o resto da vida.'
      ],
      fx: [{ flag: 'l_c_caieiras' }],
      extra: [{ se: { flag: 'l_estacada_promessa' }, txt: 'É o marido de Arminda, a mulher da fresta da Estacada. Ele reconhece o giz que ela mandou, quando {voces} o mostra{m}, e chora sem fazer barulho, do jeito do Vale.' }],
      op: [
        { t: 'Pagar a dívida de Valdo ao capataz, com os juros que ele inventar (15 po)', se: { ouro: 15 }, mostrar: 'Nicásio quer 15 po pela argola de Valdo', fx: [{ ouro: -15 }], ir: 'pago' },
        { t: 'Exigir que o capataz mostre o papel da dívida', teste: { per: 'investigacao', cd: 12 }, ok: 'papel', falha: 'corrente' },
        { t: 'Quebrar a argola de Valdo ali mesmo, na frente de todos', ir: 'corrente' },
        { t: 'Perguntar ao capataz o que se faz com os que caem no forno', ir: 'forneiro' }
      ]
    },
    forneiro: {
      txt: [
        'Nicásio dá de ombros. — Se cai, vira cal. Se vira cal, vai para as Fossas, cobrir os outros. Ninguém se perde aqui. — Ele aponta com o queixo para a parede de dentro do forno maior, apagado para conserto. Na pedra escura há uma mancha clara em forma de homem, de braços abertos. — O Forneiro. Os burros acendem os fornos rezando para ele. Eu acendo os fornos com lenha.',
        'Valdo, ainda preso ao carrinho, olha para a mancha e mexe os lábios sem som.'
      ],
      op: [
        { t: 'Pagar a dívida de Valdo (15 po)', se: { ouro: 15 }, mostrar: 'Nicásio quer 15 po pela argola de Valdo', fx: [{ ouro: -15 }], ir: 'pago' },
        { t: 'Quebrar a argola de Valdo e enfrentar o capataz', ir: 'corrente' },
        { t: 'Bater na pedra três vezes pelo velho e ir embora', fx: [{ rep: 'povo', v: 1 }], fim: true }
      ]
    },
    papel: {
      txt: [
        'O capataz entrega o papel com um sorriso de quem não espera que ninguém saiba ler. A dívida de Valdo era de quatro moedas. Embaixo, numa letra diferente, alguém escreveu um zero. E embaixo do zero, outro. E embaixo da assinatura do arrematante, uma data que ainda não chegou.',
        'Os caleiros que pararam para olhar começam a murmurar. Na Cal-Branca quase ninguém lê, mas todo mundo sabe contar zeros. Nicásio fecha o punho na corrente.'
      ],
      op: [
        { t: 'Ler o papel em voz alta, para todos ouvirem', teste: { per: 'intimidacao', cd: 12 }, ok: 'solto', falha: 'corrente' },
        { t: 'Rasgar o papel no meio e jogar no forno', ir: 'corrente' },
        { t: 'Devolver o papel e pagar a dívida verdadeira, quatro moedas (4 po)', se: { ouro: 4 }, mostrar: 'São 4 po', fx: [{ ouro: -4 }], ir: 'pago' }
      ]
    },
    solto: {
      txt: [
        'A voz carrega por cima dos fornos. Quando chega no segundo zero, os caleiros já pararam todos. Nicásio olha em volta, vê duzentos braços em casca e duzentas picaretas, e faz a conta que sabe fazer melhor: a de peso. Tira a chave da argola do bolso e joga no chão, aos pés de Valdo.',
        '— Quatro moedas — diz. — Até o fim da lua. — E vai embora, sem pressa, para o outro lado da pedreira. Valdo tira a argola com as mãos tremendo. O pescoço por baixo é branco e liso como pedra.'
      ],
      fx: [{ flag: 'l_caieiras_valdo_livre' }, { rep: 'povo', v: 2 }, { xp: 100 }],
      op: [
        { t: 'Deixar quatro moedas com Valdo para a dívida (4 po)', se: { ouro: 4 }, mostrar: 'São 4 po', fx: [{ ouro: -4 }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Mandar Valdo procurar Arminda na Estacada', fim: true },
        { t: 'Ir embora antes que o capataz volte com mais gente', fim: true }
      ]
    },
    pago: {
      txt: [
        'Nicásio pesa as moedas na palma, como pesa a cal, e abre a argola com uma chave pequena que leva no pescoço. — O arrematante agradece. — Ele não agradece de verdade: já está olhando o próximo devedor da fila.',
        'Valdo esfrega o pescoço e não sabe o que fazer com as mãos livres. Por fim, mostra as unhas a {voces}, palmas para baixo, dedos abertos, como se faz no Vale com gente de casa.'
      ],
      fx: [{ flag: 'l_caieiras_valdo_livre' }, { rep: 'povo', v: 1 }, { xp: 60 }],
      op: [
        { t: 'Mostrar as unhas de volta, do jeito do Vale', fim: true },
        { t: 'Perguntar quantos outros estão presos por dívida', fx: [{ log: 'Nas Caieiras, quarenta aldeões livres carregam cal com argola no pescoço, por dívidas de poucas moedas.' }], fim: true },
        { t: 'Dizer a Valdo que fuja do Vale enquanto pode', fim: true }
      ]
    },
    corrente: {
      txt: [
        'Nicásio desenrola a corrente do braço com um movimento só. — Quem mexe em argola do arrematante vira argola do arrematante. — Dois capangas largam os cestos e pegam as pás. Os caleiros recuam para perto dos fornos, olhando, sem decidir de que lado ficar.',
        'O capataz enfia a mão livre no cesto de cal viva. Quando a mão sai, está cheia de pó branco, e ele sorri.'
      ],
      op: [
        { t: 'Lutar contra o capataz e os capangas', luta: { inim: [['l_caieiras_capataz', 1], ['bandido', 2]], ok: 'vencido', fuga: 'fugiu' } },
        { t: 'Recuar e pagar a dívida, afinal (15 po)', se: { ouro: 15 }, mostrar: 'Nicásio quer 15 po', fx: [{ ouro: -15 }], ir: 'pago' },
        { t: 'Sair correndo das Caieiras', ir: 'fugiu' }
      ]
    },
    vencido: {
      txt: [
        'O capataz cai com o rosto num cesto de cal, e a cal faz com ele o que fazia com os outros. Os capangas fogem pela estrada das Fossas. Por um instante a pedreira inteira fica quieta, só com o chiado dos fornos.',
        'Depois alguém pega a chave do pescoço do capataz. E outro. E as argolas começam a cair no chão, uma, duas, quarenta, com o barulho de sinos rachados. Valdo é o primeiro a sair, e não olha para trás.'
      ],
      fx: [{ flag: 'l_caieiras_valdo_livre' }, { flag: 'l_caieiras_argolas' }, { rep: 'povo', v: 2 }, { rep: 'ferro', v: -1 }, { xp: 120 }, { log: 'Nas Caieiras, quarenta argolas de dívida caíram no chão. O arrematante da cal vai querer saber por quê.' }],
      op: [
        { t: 'Bater na pedra três vezes pelo capataz, por costume', fim: true },
        { t: 'Jogar o corpo do capataz no forno, como ele fazia com os outros', fx: [{ trevas: 1, em: 'ator' }], fim: true },
        { t: 'Ir embora antes que os soldados da Estacada venham', fim: true }
      ]
    },
    fugiu: {
      txt: [
        'Pó de cal nos olhos, pedra solta sob as botas, uma corrente que estala no ar atrás de {voces}. A estrada das Caieiras desce em curvas, e só depois da terceira o barulho fica para trás.',
        'Lá em cima, Valdo continua preso ao carrinho. Ele não olhou {voces} correndo. Estava olhando a mancha do Forneiro na parede do forno.'
      ],
      fx: [{ dano: '1d6', t: 'acido', em: 'aleatorio' }],
      op: [
        { t: 'Limpar os olhos com vinagre e seguir viagem', fim: true },
        { t: 'Jurar voltar com mais gente', fx: [{ flag: 'l_caieiras_jura' }], fim: true }
      ]
    }
  }
});
C.chegada('m2_caieiras', { cena: 'l_caieiras', uma: 1 });
C.rumor({ reg: ['vale_putrido', 'terra_magra'], txt: 'A cal que cobre as Fossas sai das Caieiras, ao norte de Grãoseco, ainda quente. Desde o verão o arrematante prende por dívida quem deve uma moeda, e põe argola no pescoço igual à dos condenados.', descobre: 'm2_caieiras' });

/* ---------- Acampamento do Cordão ---------- */
C.pnj('l_cordao_ulisses', { n: 'Ulisses Varjão', desc: 'Recruta de Ferro de dezenove anos que se recusou a pôr fogo num barraco com uma família dentro. Vai à forca por quebrar o Juramento.' });
C.pnj('l_cordao_damaso', { n: 'Tenente Dâmaso Coutinho', desc: 'Comandante do Acampamento do Cordão. Cumpre a lei de Ferro como quem lava as mãos: todo dia, sem pensar.' });

C.cena('l_cordao', {
  t: 'O Recruta da Estaca',
  nos: {
    ini: {
      txt: [
        'O Acampamento do Cordão é uma fileira de barracas de lona encostadas do lado de fora das estacas, com fogueiras de vigia de légua em légua. Os soldados bebem de pano no rosto e o levantam a cada gole. Cheira a vinagre, a fumaça e a medo bem disciplinado.',
        'No meio do acampamento, amarrado a uma estaca solta, está um rapaz de farda sem botões. Tem dezenove anos, a marca do Juramento ainda rosada no peito e um olho roxo. Chama-se Ulisses Varjão. Ontem recebeu ordem de pôr fogo num barraco com uma família de febre lá dentro. Não pôs. A marca queimou o peito dele a noite inteira.',
        'O Tenente Dâmaso Coutinho examina {voces} com o cuidado de quem vê estranhos raramente. — Viajantes. Ótimo. A lei de Ferro pede testemunhas de fora para enforcar um juramentado. Amanhã ao nascer do sol. {Voces} come{m} por conta do Império hoje. — Ele não pergunta se {voces} aceita{m}. Em Durnhal ninguém pergunta.'
      ],
      fx: [{ flag: 'l_c_cordao' }],
      op: [
        { t: 'Falar pelo recruta diante do tenente', teste: { per: 'persuasao', cd: 14 }, ok: 'comutado', falha: 'recusado' },
        { t: '[Soldado] Lembrar ao tenente o que o Código diz de ordem dada sem escrito', se: { antecedente: 'soldado' }, ir: 'comutado' },
        { t: 'Soltar o recruta de madrugada, enquanto a fogueira dorme', teste: { per: 'furtividade', cd: 13, quem: 'melhor' }, ok: 'fuga', falha: 'pegos' },
        { t: 'Aceitar ser testemunha. A lei é a lei', ir: 'forca' }
      ]
    },
    comutado: {
      txt: [
        'Dâmaso escuta tudo de pé, com as mãos nas costas. Quando {voces} termina{m}, ele pede o livro de ordens e lê a página de ontem duas vezes. A ordem de queimar o barraco não foi escrita. Foi gritada.',
        '— Ordem gritada é meia ordem — o tenente diz, por fim, com cara de quem está engolindo pedra. — Meio Juramento quebrado, meia pena. — Ulisses não vai à forca. Vai para o Pátio dos Carregadores, com argola no pescoço, carregar morto para as Fossas até o fim da dívida. É vida. Em Ferro, chamam isso de misericórdia.'
      ],
      fx: [{ flag: 'l_cordao_ulisses_vivo' }, { rep: 'povo', v: 1 }, { xp: 100 }, { descobre: 'm2_patio_carregadores' }],
      op: [
        { t: 'Dizer a Ulisses que ele fez a coisa certa', fx: [{ trevas: -1, em: 'ator' }], fim: true },
        { t: 'Perguntar ao tenente quem gritou a ordem', fx: [{ log: 'A ordem de queimar o barraco veio de cima, gritada por alguém que ninguém no Cordão quer nomear.' }], fim: true },
        { t: 'Comer a comida do Império e ir embora', fx: [{ item: 'racao', q: 1 }], fim: true }
      ]
    },
    recusado: {
      txt: [
        'O tenente escuta tudo até o fim, por educação, e depois manda trazer a corda. — {Voces} não {sao} de Durnhal. Lá, quem deixa uma ordem pela metade deixa uma rachadura. A rachadura vira buraco, e o Vale passa pelo buraco. — Ele aponta as estacas, sem precisar dizer mais nada.',
        'Ulisses ouviu tudo. Está mais calmo agora, de um jeito que dá medo.'
      ],
      op: [
        { t: 'Soltar o recruta de madrugada', teste: { per: 'furtividade', cd: 14, quem: 'melhor' }, ok: 'fuga', falha: 'pegos' },
        { t: 'Ser testemunha, já que não há mais o que fazer', ir: 'forca' },
        { t: 'Ir embora antes do amanhecer e não testemunhar nada', fx: [{ flag: 'l_cordao_recusou' }], fim: true }
      ]
    },
    fuga: {
      txt: [
        'Às três da madrugada a fogueira estala sozinha, e o soldado de guarda dorme sentado com o pano no rosto. A corda de Ulisses cede com uma faca. Ele não agradece: aponta a escuridão, para o lado das estacas, e não para o lado da estrada.',
        '— Lá dentro tem uma família que eu não queimei. Vou ver se ainda estão vivos. — Ele pula a estaca solta e some no Vale, para o lado de onde ninguém foge. De manhã, o tenente olha a corda cortada, olha {voces}, e manda registrar: "Fugido para dentro." É a primeira vez que alguém escreve isso.'
      ],
      fx: [{ flag: 'l_cordao_ulisses_fugiu' }, { rep: 'ferro', v: -1 }, { rep: 'povo', v: 1 }, { xp: 100 }],
      op: [
        { t: 'Sustentar o olhar do tenente', fim: true },
        { t: 'Partir antes que ele mude de ideia sobre as testemunhas', fim: true },
        { t: 'Deixar comida na estaca, para o caso de Ulisses voltar', fx: [{ tira: 'racao' }, { trevas: -1, em: 'lider' }], se: { item: 'racao' }, mostrar: 'É preciso ter uma ração', fim: true }
      ]
    },
    pegos: {
      txt: [
        'Um galho estala. O soldado de guarda acorda com a besta já apontada, e em um instante há seis lanças em volta de {voces} e do recruta meio desamarrado. O tenente chega de camisa, com a espada na mão e sem nenhuma pressa.',
        '— Testemunha que solta condenado vira condenado — diz. — Mas eu preciso de testemunhas amanhã. — Ele pensa um momento. — Paguem a multa pela corda cortada, ou tentem a sorte com os meus homens.'
      ],
      op: [
        { t: 'Pagar a multa (20 po)', se: { ouro: 20 }, mostrar: 'O tenente quer 20 po', fx: [{ ouro: -20 }], ir: 'forca' },
        { t: 'Lutar para tirar o recruta dali', luta: { inim: [['l_cordao_soldado', 4]], ok: 'vitoria', fuga: 'escapou' } },
        { t: 'Correr para a estrada e largar o recruta', ir: 'escapou' }
      ]
    },
    vitoria: {
      txt: [
        'O acampamento acorda inteiro com o barulho, mas quando chega ao meio, já acabou. Soldados de vinagre no rosto gemem no chão, e Ulisses está livre, com uma lança de Ferro na mão e uma cara de quem não sabe mais de que lado está.',
        'Ele foge para dentro do Vale, pelas estacas. {Voces} foge{m} para fora, pela estrada. Nenhum dos lados vai esquecer isso. O nome de {lider} vai para o livro do Cordão, com um traço embaixo.'
      ],
      fx: [{ flag: 'l_cordao_ulisses_fugiu' }, { flag: 'l_cordao_procurados' }, { rep: 'ferro', v: -2 }, { rep: 'povo', v: 1 }, { xp: 120 }],
      op: [
        { t: 'Correr até a Encruzilhada sem parar', fim: true },
        { t: 'Esconder as armas de Ferro e seguir como viajantes comuns', fim: true }
      ]
    },
    escapou: {
      txt: [
        'Uma besta dispara, a seta passa raspando, e a noite do Vale engole {voces}. Atrás, no acampamento, alguém grita ordens. Depois, ao amanhecer, ouve-se de longe o barulho seco de uma corda que estica de uma vez.'
      ],
      fx: [{ flag: 'l_cordao_ulisses_morto' }, { rep: 'ferro', v: -1 }],
      op: [
        { t: 'Seguir viagem em silêncio', fim: true },
        { t: 'Jurar que o nome de Ulisses Varjão não vai ser esquecido', fx: [{ log: 'Ulisses Varjão, recruta do Cordão, foi enforcado por não queimar uma família.' }], fim: true }
      ]
    },
    forca: {
      txt: [
        'Ao nascer do sol o acampamento forma em quadrado. O tenente lê a sentença, curta como uma lista de compras. Ulisses sobe no caixote sem ajuda e procura com os olhos o lado de dentro das estacas, onde fica o barraco que ele não queimou.',
        'O caixote cai. A marca do Juramento no peito dele brilha por um instante, vermelha, e apaga. Os soldados batem as lanças no chão uma vez. As testemunhas de fora assinam o livro. Na Lei de Ferro, agora está tudo certo.'
      ],
      fx: [{ flag: 'l_cordao_ulisses_morto' }, { rep: 'ferro', v: 1 }, { trevas: 1, em: 'lider' }, { log: 'Vocês assinaram como testemunhas a forca do recruta Ulisses Varjão.' }],
      op: [
        { t: 'Assinar o livro e partir', fim: true },
        { t: 'Perguntar ao tenente se o barraco foi queimado depois', fx: [{ log: 'O barraco foi queimado na mesma tarde, por outro recruta, mais obediente.' }], fim: true },
        { t: 'Tirar o corpo da corda antes que levante, por respeito', fx: [{ rep: 'povo', v: 1 }], fim: true }
      ]
    }
  }
});
C.chegada('m2_cordao', { cena: 'l_cordao', uma: 1 });
C.rumor({ reg: ['vale_putrido', 'terra_magra', 'brumafunda'], txt: 'Do lado de fora das estacas do Vale fica o Acampamento do Cordão, entre Grãoseco e a Encruzilhada. Os soldados de lá bebem de pano no rosto, e quem desobedece uma ordem vai para a mesma corda que os desertores.', descobre: 'm2_cordao' });

/* ======================================================================
   TRÊS CADEADOS
   ====================================================================== */

/* ---------- Poço Doce ---------- */
C.pnj('l_poco_doce_brigida', { n: 'Brígida Sarmento', desc: 'A chave-mestra do Poço Doce: a mais velha dos três donos dos cadeados e a única que sabe ler.' });
C.pnj('l_poco_doce_elpidio', { n: 'Elpídio Vaz', desc: 'Tanoeiro, dono do segundo cadeado do Poço Doce. Odeia Brígida e precisa dela.' });
C.pnj('l_poco_doce_ruperto', { n: 'Capelão Ruperto Lis', desc: 'Dono do terceiro cadeado do Poço Doce. Jurou não abrir enquanto os outros dois não lhe derem metade do lucro.' });

C.cena('l_poco_doce', {
  t: 'O Terceiro Cadeado',
  nos: {
    ini: {
      txt: [
        'O Poço Doce fica no meio de uma praça de terra batida, debaixo de uma tampa de ferro do tamanho de uma mesa, com três cadeados pendurados em três argolas. Dois estão abertos. O terceiro, de latão polido, está fechado há sete dias.',
        'Em volta da tampa, uma fila de gente com copos de estanho na mão, que não anda. Do lado, uma mulher velha de xale escuro, Brígida Sarmento, a chave-mestra, conta os dias numa lousa. O tanoeiro Elpídio Vaz, dono do segundo cadeado, está sentado num barril e não fala com ela. O dono do terceiro, o capelão Ruperto Lis, está na capela, rezando, e mandou dizer que só abre quando receber metade do lucro dos outros dois.',
        'Desde que o poço fechou, os poceiros bebem do rio, que eles chamam de o caro, porque cobra depois. A febre já entrou em duas ruas. Na própria tampa de ferro, pendurado pelo pescoço numa das argolas, está o corpo de um rapaz pego tirando água de madrugada. A lei de Três Cadeados manda que ele fique ali até os três donos virem abrir os seus cadeados. Como os três não vêm no mesmo dia, ele já está ali há uma semana.',
        '— Quanto vale para {voces} saber o resto? — pergunta Brígida, sem levantar os olhos da lousa. Em Três Cadeados toda pergunta é sobre preço.'
      ],
      fx: [{ flag: 'l_c_poco_doce' }],
      op: [
        { t: 'Ir à capela convencer o capelão a abrir o cadeado', teste: { per: 'persuasao', cd: 13 }, ok: 'capelao_ok', falha: 'capelao_nao' },
        { t: 'Pagar ao capelão a parte que ele exige, para a fila andar (20 po)', se: { ouro: 20 }, mostrar: 'O capelão quer 20 po', fx: [{ ouro: -20 }], ir: 'pago' },
        { t: 'Abrir o cadeado de latão de madrugada, com ferramenta e jeito', teste: { per: 'prestidigitacao', cd: 14 }, ok: 'noite', falha: 'pegos' },
        { t: 'Arrancar a tampa inteira, na frente da praça', teste: { atr: 'for', cd: 15, quem: 'grupo' }, ok: 'tampa', falha: 'pegos' },
        { t: 'Tirar o rapaz da argola antes de mais nada', ir: 'rapaz' }
      ]
    },
    rapaz: {
      txt: [
        'Os poceiros olham, mas ninguém impede: ninguém quer encostar. O corpo desce pesado e frio. Tem os dedos inchados e as unhas limpas, e na palma da mão ainda aperta o copo de estanho com que tentou tirar a água.',
        'Brígida para de contar. — Ele tinha uma mãe com febre. A lei é a lei. — Ela pensa um instante e acrescenta, mais baixo: — Mas a lei não diz quem tem de tirar ele. Agora já foi.'
      ],
      fx: [{ rep: 'povo', v: 1 }, { flag: 'l_poco_doce_rapaz' }],
      op: [
        { t: 'Ir à capela falar com o capelão', teste: { per: 'persuasao', cd: 12 }, ok: 'capelao_ok', falha: 'capelao_nao' },
        { t: 'Pagar a parte do capelão (20 po)', se: { ouro: 20 }, mostrar: 'O capelão quer 20 po', fx: [{ ouro: -20 }], ir: 'pago' },
        { t: 'Arrancar a tampa de uma vez', teste: { atr: 'for', cd: 15, quem: 'grupo' }, ok: 'tampa', falha: 'pegos' }
      ]
    },
    capelao_ok: {
      txt: [
        'O capelão Ruperto Lis é um homem gordo e limpo, de luvas de couro fino, que reza com um olho na porta. {Voces} fala{m} das duas ruas com febre, do rapaz na argola e do que o Lazareto vai fazer quando arrombar a tampa e levar a água inteira. No fim ele suspira como quem perde dinheiro.',
        '— Um terço do lucro, não metade. E que conste que eu abri por caridade. — Ele tira a chave do pescoço. Na praça, quando o latão estala, a fila inteira fecha os olhos ao mesmo tempo, como quem reza.'
      ],
      fx: [{ flag: 'l_poco_doce_aberto' }, { rep: 'povo', v: 2 }, { xp: 80 }],
      op: [
        { t: 'Beber um copo da água de cadeado, devagar, de olhos fechados', fx: [{ cura: '1d8', em: 'todos' }], fim: true },
        { t: 'Dizer ao capelão que a caridade dele vai constar, sim, em voz alta', fim: true },
        { t: 'Ir embora antes que os três comecem a brigar de novo', fim: true }
      ]
    },
    capelao_nao: {
      txt: [
        'O capelão escuta, assente, concorda com tudo e não se mexe. — Os senhores têm razão. A febre é castigo, e o castigo tem preço. Metade. — Ele volta a rezar, e a conversa acabou.',
        'Lá fora, na praça, um homem tosse com o copo vazio na mão, e a fila inteira dá um passo para trás.'
      ],
      op: [
        { t: 'Pagar a parte dele (20 po)', se: { ouro: 20 }, mostrar: 'O capelão quer 20 po', fx: [{ ouro: -20 }], ir: 'pago' },
        { t: 'Voltar de madrugada e abrir o cadeado à força de jeito', teste: { per: 'prestidigitacao', cd: 14 }, ok: 'noite', falha: 'pegos' },
        { t: 'Deixar Três Cadeados com os seus três donos', fim: true }
      ]
    },
    pago: {
      txt: [
        'O capelão conta as moedas, molha cada uma na tigela de vinagre do altar e só então sai, com a chave na mão e a cara de quem venceu. O latão estala. A fila anda.',
        'Brígida anota na lousa, com letra caprichada: "Aberto pelos de fora." Elpídio cospe. Os dois vão brigar por isso amanhã, e a água vai subir de preço, mas hoje a fila anda.'
      ],
      fx: [{ flag: 'l_poco_doce_aberto' }, { rep: 'povo', v: 1 }, { xp: 50 }],
      op: [
        { t: 'Ficar para ver a fila andar', fim: true },
        { t: 'Pedir um copo de água de presente, como se faz em Três Cadeados', fx: [{ cura: '1d6', em: 'ator' }], fim: true }
      ]
    },
    noite: {
      txt: [
        'De madrugada, a praça está vazia, menos pelo rapaz pendurado. O cadeado de latão é bom, mas foi feito para assustar, não para resistir: três voltas do arame, um estalo, e ele abre na mão.',
        'Ao amanhecer, quando a fila se forma, a tampa está destrancada. Ninguém viu nada. Brígida olha {voces} de longe, faz uma conta na lousa e apaga. O capelão sai da capela de camisola, vê o cadeado aberto, e não tem coragem de fechá-lo de novo na frente de todos.'
      ],
      fx: [{ flag: 'l_poco_doce_aberto' }, { rep: 'povo', v: 2 }, { xp: 90 }],
      op: [
        { t: 'Deixar o cadeado aberto no chão, para o capelão ver', fim: true },
        { t: 'Jogar o cadeado no poço', fx: [{ flag: 'l_poco_doce_sem_cadeado' }], fim: true },
        { t: 'Sair antes que alguém pergunte de quem é o arame', fim: true }
      ]
    },
    tampa: {
      txt: [
        'A tampa range, resiste, e vem. Os três cadeados ficam pendurados nas argolas, inúteis, enquanto o ferro bate no chão com um som de sino rachado. Por um instante, ninguém se mexe. Depois a praça inteira corre para o poço com os copos estendidos.',
        'Brígida não corre. Fica olhando a boca aberta do poço como quem olha uma ferida. — Sem tampa, entra rato. Entra poeira. Entra quem quiser. Em um mês vocês vão ter um poço igual ao rio. — Ela pode estar certa. Hoje, ninguém liga.'
      ],
      fx: [{ flag: 'l_poco_doce_quebrado' }, { rep: 'povo', v: 2 }, { xp: 80 }, { log: 'Vocês arrancaram a tampa do Poço Doce. A água ficou de todos, e sem dono.' }],
      op: [
        { t: 'Ajudar a fazer uma tampa de madeira que qualquer um possa abrir', fx: [{ trevas: -1, em: 'lider' }], fim: true },
        { t: 'Beber primeiro e deixar a briga para os poceiros', fim: true },
        { t: 'Dizer a Brígida que agora o poço tem quatro donos: a praça inteira', fim: true }
      ]
    },
    pegos: {
      txt: [
        'Um copo de estanho cai no chão, e o barulho acorda a praça. Em pouco tempo há uma roda de poceiros em volta de {voces}, com tacos e baldes, e o tanoeiro Elpídio na frente, de enxó na mão. — Mexer na água à noite é corda. A lei não tem nada contra estrangeiro.'
      ],
      op: [
        { t: 'Pagar aos três donos pelo incômodo (15 po)', se: { ouro: 15 }, mostrar: 'Elpídio quer 15 po', fx: [{ ouro: -15 }, { rep: 'povo', v: -1 }], fim: true },
        { t: 'Abrir caminho na força', luta: { inim: [['bandido', 4]], ok: 'brigou', fuga: 'correu', titulo: 'Os poceiros' } },
        { t: 'Correr para a estrada do Lazareto', ir: 'correu' }
      ]
    },
    brigou: {
      txt: [
        'Os poceiros não são lutadores. São gente com sede. Quando o último taco cai, a praça fica em silêncio, e o tanoeiro sangra pelo nariz em cima da tampa que ninguém abriu.',
        'Ninguém vai beber hoje. E amanhã os três donos vão concordar pela primeira vez em anos: em odiar {voces}.'
      ],
      fx: [{ rep: 'povo', v: -2 }, { trevas: 1, em: 'lider' }],
      op: [
        { t: 'Ir embora enquanto ainda dá', fim: true },
        { t: 'Ajudar o tanoeiro a se levantar antes de ir', fx: [{ trevas: -1, em: 'ator' }], fim: true },
        { t: 'Deixar moedas para o tanoeiro, pelo nariz (5 po)', se: { ouro: 5 }, mostrar: 'São 5 po', fx: [{ ouro: -5 }, { rep: 'povo', v: 1 }], fim: true }
      ]
    },
    correu: {
      txt: [
        'A estrada do Lazareto desce em curvas, e a roda de poceiros desiste no primeiro morro. Lá atrás, o terceiro cadeado continua fechado, e a fila continua parada, de copo na mão.'
      ],
      op: [
        { t: 'Seguir viagem com sede', fim: true },
        { t: 'Prometer a si mesm{lider.o} voltar quando o capelão estiver de bom humor', fim: true }
      ]
    }
  }
});
C.chegada('m2_poco_doce', { cena: 'l_poco_doce', uma: 1 });
C.rumor({ reg: 'vale_putrido', txt: 'A meio dia do Lazareto existe a única água limpa do norte do Vale: o Poço Doce, com três cadeados de três donos que se odeiam. Há uma semana um dos três não abre, e os poceiros já bebem do rio.', descobre: 'm2_poco_doce' });

/* ---------- Jaula da Quarentena ---------- */
C.pnj('l_jaula_lucilio', { n: 'Escrivão Lucílio Quarentão', desc: 'Escrivão da Jaula da Quarentena. Confere os nomes da lista, os dias contados e os atestados de quem quer sair pela Estacada.' });
C.pnj('l_jaula_celina', { n: 'Celina Estacal', desc: 'Viúva presa na Jaula com o filho adulto. Estão no trigésimo oitavo dia.' });

C.cena('l_jaula', {
  t: 'O Trigésimo Oitavo Dia',
  nos: {
    ini: {
      txt: [
        'A Jaula da Quarentena é um curral de estacas grossas, com teto de lona e chão de palha, ao lado da estrada que desce da Estacada. Dentro, umas trinta pessoas esperam com o nome escrito numa lista pregada na porta. Cada nome tem riscos ao lado: um por dia. Quarenta riscos e a pessoa sai. Uma tosse e os riscos são apagados.',
        'O Escrivão Lucílio Quarentão, de luvas e pano no rosto, passa a comida para dentro na ponta de uma vara comprida. Na frente da lista, uma mulher magra, Celina Estacal, segura a mão do filho através das estacas. Ele é um homem feito, Benício, de ombros largos. Os dois estão no trigésimo oitavo risco.',
        'Hoje cedo Benício tossiu. Uma vez, baixo, com a mão na boca. O escrivão estava longe, mexendo no braseiro de ervas. Agora ele vem com a lista na mão e olha para {voces}, que estavam mais perto. — Os de fora são testemunhas boas, porque não têm parente aqui dentro. Alguém tossiu nessa ponta?',
        'Celina não diz nada. Só olha para {voces}, com as unhas limpas cravadas na madeira das estacas.'
      ],
      fx: [{ flag: 'l_c_jaula' }],
      op: [
        { t: 'Dizer que ninguém tossiu', teste: { per: 'enganacao', cd: 12 }, ok: 'mentira_ok', falha: 'mentira_falha' },
        { t: 'Pedir para ver as unhas de Benício antes de responder', teste: { per: 'medicina', cd: 13 }, ok: 'exame', falha: 'duvida' },
        { t: 'Dizer a verdade: Benício tossiu', ir: 'verdade' },
        { t: 'Dizer ao escrivão que não estavam prestando atenção', ir: 'duvida' }
      ]
    },
    exame: {
      txt: [
        'Benício estende as mãos por entre as estacas, palmas para baixo. As unhas estão limpas da raiz à ponta, sem a sombra escura que a febre deixa primeiro. Os olhos não estão amarelos. A garganta está vermelha, irritada. E o vento, nessa ponta da jaula, sopra direto do braseiro de ervas do escrivão, cheio de arruda queimada e vinagre.',
        '— A tosse é da fumaça do seu braseiro — {ator} diz ao escrivão. — Ponha o braseiro do outro lado e ninguém mais tosse aqui.'
      ],
      op: [
        { t: 'Mostrar ao escrivão as unhas limpas e o caminho da fumaça', teste: { per: 'persuasao', cd: 11 }, ok: 'convencido', falha: 'verdade' },
        { t: 'Não explicar nada e simplesmente dizer que ninguém tossiu', ir: 'mentira_ok' }
      ]
    },
    convencido: {
      txt: [
        'Lucílio olha as unhas, olha o braseiro, olha o vento, e tira o pano do rosto para cheirar o ar, coisa que ninguém o viu fazer em anos. Tosse. Ele mesmo. Fica vermelho até as orelhas.',
        '— Constará — diz, e muda o braseiro de lugar. Os riscos de Benício continuam no trigésimo oitavo. Celina encosta a testa nas estacas e chora sem fazer barulho, do jeito do Vale. Em dois dias, ela e o filho saem pela estrada.'
      ],
      fx: [{ flag: 'l_jaula_benicio_livre' }, { rep: 'povo', v: 1 }, { xp: 90 }],
      op: [
        { t: 'Mostrar as unhas para Celina, de longe, como despedida', fim: true },
        { t: 'Perguntar ao escrivão quantos ele apagou por causa do braseiro', fx: [{ log: 'O escrivão da Jaula não sabe dizer quantas pessoas voltaram ao primeiro dia por causa da fumaça do braseiro dele.' }], fim: true }
      ]
    },
    mentira_ok: {
      txt: [
        'O escrivão olha {voces} por um tempo, depois olha a lista, e faz mais um risco ao lado do nome de Benício. — Constará. — Ele segue com a vara de comida para a outra ponta.',
        'Celina não agradece. Agradecer seria confessar. Ela só aperta a mão do filho, e Benício, de rosto virado, segura a próxima tosse com tanta força que as veias do pescoço saltam.'
      ],
      fx: [{ flag: 'l_jaula_mentiu' }, { xp: 50 }],
      op: [
        { t: 'Ficar em paz com a mentira', fim: true },
        { t: 'Dizer baixo a Celina que, se a tosse piorar, ela mesma tem de contar', fx: [{ trevas: -1, em: 'ator' }], fim: true },
        { t: 'Ir embora rápido, antes da próxima tosse', fim: true }
      ]
    },
    mentira_falha: {
      txt: [
        '— Hum — faz o escrivão, e chega mais perto. Benício, nervoso, tosse de novo, alto, na frente de todos. A ponta inteira da jaula se afasta dele, o mais que as estacas deixam.',
        'Lucílio apaga os trinta e oito riscos com a palma da luva, de uma vez. E olha para {voces} com uma pena cansada, que é pior que raiva. — Testemunha que mente, eu anoto também.'
      ],
      fx: [{ flag: 'l_jaula_benicio_preso' }, { rep: 'povo', v: -1 }],
      op: [
        { t: 'Pedir desculpas a Celina', fim: true },
        { t: 'Deixar comida para os dois na ponta da vara', se: { item: 'racao' }, mostrar: 'É preciso ter uma ração', fx: [{ tira: 'racao' }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Ir embora sem olhar para trás', fim: true }
      ]
    },
    duvida: {
      txt: [
        'O escrivão espera. A pergunta fica no ar, junto com a fumaça do braseiro. Celina olha {voces}. Benício olha o chão. Os outros trinta da jaula olham para Benício.'
      ],
      op: [
        { t: 'Dizer que ninguém tossiu', teste: { per: 'enganacao', cd: 13 }, ok: 'mentira_ok', falha: 'mentira_falha' },
        { t: 'Dizer a verdade', ir: 'verdade' }
      ]
    },
    verdade: {
      txt: [
        'Lucílio assente, agradece com a cabeça e apaga os trinta e oito riscos com a palma da luva. Benício começa a contar de novo, do um. Celina não grita. Ninguém grita no Vale. Ela só solta a mão do filho, devagar, e senta na palha.',
        '— Constará que a testemunha falou a verdade — diz o escrivão. Ele parece achar que isso consola alguém.'
      ],
      fx: [{ flag: 'l_jaula_benicio_preso' }, { rep: 'ferro', v: 1 }, { xp: 30 }],
      op: [
        { t: 'Dizer a Celina que a verdade também protege os outros trinta', fim: true },
        { t: 'Deixar comida para os dois na ponta da vara', se: { item: 'racao' }, mostrar: 'É preciso ter uma ração', fx: [{ tira: 'racao' }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Seguir para a estrada', fim: true }
      ]
    }
  }
});
C.chegada('m2_jaula', { cena: 'l_jaula', uma: 1 });
C.rumor({ reg: ['vale_putrido', 'brumafunda'], txt: 'Quem desce da Estacada para o Vale passa quarenta dias na Jaula da Quarentena, com o nome numa lista. Uma tosse e a conta volta para o um. Tem gente lá dentro que já começou a conta sete vezes.', descobre: 'm2_jaula' });

/* ======================================================================
   TERRA DOS BICOS
   ====================================================================== */

/* ---------- Pátio dos Carregadores ---------- */
C.pnj('l_patio_osorio', { n: 'Osório Ribeira', desc: 'Condenado de Ferro que carrega mortos para as Fossas, acorrentado de dois em dois. O par dele morreu de manhã.' });

C.cena('l_patio_carregadores', {
  t: 'O Par de Osório',
  nos: {
    ini: {
      txt: [
        'O Pátio dos Carregadores é um terreiro cercado de barracões compridos, cinzentos de cal, onde os condenados de Ferro dormem em fileiras, com argola de ferro no pescoço. Trabalham de dois em dois, presos um ao outro por uma corrente curta de tornozelo a tornozelo, levando os mortos do Vale para as Fossas numa padiola de tábuas. A regra é velha: o par só se desacorrenta no fim do turno.',
        'Encostado na cerca, um homem de barba branca de pó, Osório Ribeira, está sentado ao lado do par dele, que morreu de febre ao meio-dia. O corpo está deitado de bruços, as unhas pretas viradas para o chão. A corrente continua presa aos dois tornozelos.',
        'O guarda do portão, um soldado de pano no rosto, nem olha. — O turno acaba ao pôr do sol. Até lá, ele carrega o par. — O sol ainda está alto. E o morto, ao lado de Osório, acaba de mexer um dedo.'
      ],
      fx: [{ flag: 'l_c_patio_carregadores' }],
      extra: [{ se: { flag: 'l_cordao_ulisses_vivo' }, txt: 'Numa das fileiras, de argola nova no pescoço, está Ulisses Varjão, o recruta que não queimou o barraco. Ele reconhece {voces} e baixa os olhos.' }],
      op: [
        { t: 'Arrebentar a corrente antes que o morto acorde de vez', teste: { atr: 'for', cd: 13 }, ok: 'corrente', falha: 'acordou' },
        { t: 'Pagar ao guarda pela chave do turno (5 po)', se: { ouro: 5 }, mostrar: 'O guarda quer 5 po', fx: [{ ouro: -5 }], ir: 'chave' },
        { t: '[Clérigo] Rezar sobre o morto para mantê-lo deitado até a chave chegar', se: { classe: 'clerigo' }, teste: { per: 'religiao', cd: 12 }, ok: 'chave', falha: 'acordou' },
        { t: 'Esperar com Osório e ver o que ele faz', ir: 'acordou' }
      ]
    },
    corrente: {
      txt: [
        'O elo cede com um estalo seco. Osório arrasta a perna para longe no mesmo instante em que o par dele levanta a cabeça do chão, de boca aberta e olhos brancos. Sem a corrente, o morto tropeça e cai de novo, e o guarda, enfim, se mexe: crava a lança nas costas dele até ele parar.',
        'Depois o guarda olha a corrente arrebentada e pensa no que vai escrever. Osório pensa a mesma coisa. Corrente do Império quebrada é dívida do condenado.'
      ],
      op: [
        { t: 'Pagar a corrente quebrada para que não caia na conta de Osório (5 po)', se: { ouro: 5 }, mostrar: 'O guarda quer 5 po pela corrente', fx: [{ ouro: -5 }], ir: 'salvo' },
        { t: 'Encarar o guarda até ele decidir que a corrente quebrou sozinha', teste: { per: 'intimidacao', cd: 12 }, ok: 'salvo', falha: 'dividas' },
        { t: 'Deixar a corrente na conta de Osório e seguir', ir: 'dividas' }
      ]
    },
    chave: {
      txt: [
        'A chave do turno é pequena e enferrujada, e gira com dificuldade na argola do tornozelo. Osório se afasta do morto e fica de pé, esfregando a perna. O guarda chama dois carregadores para levar o corpo para a cal antes que ele termine de acordar.',
        'Osório mostra as unhas a {voces}, do jeito do Vale. Estão limpas. — Seis anos de turno e é a primeira vez que alguém tira a corrente antes do sol.'
      ],
      fx: [{ rep: 'povo', v: 1 }, { xp: 60 }],
      op: [
        { t: 'Perguntar a Osório o que se fala no Pátio à noite', ir: 'conversa' },
        { t: 'Ir embora sem esperar o fim do turno', fim: true }
      ]
    },
    salvo: {
      txt: [
        'O guarda resmunga, anota alguma coisa que não é o nome de Osório e volta para o portão. Osório senta de novo na cerca, longe do corpo, e respira como quem saiu de um poço.',
        '— Eu ia segurar ele com as mãos até o sol cair — diz. — Já segurei dois.'
      ],
      fx: [{ rep: 'povo', v: 1 }, { xp: 70 }],
      op: [
        { t: 'Perguntar a Osório o que se fala no Pátio à noite', ir: 'conversa' },
        { t: 'Deixar Osório descansar e seguir viagem', fim: true }
      ]
    },
    acordou: {
      txt: [
        'O morto levanta de uma vez, de quatro, e a corrente puxa a perna de Osório junto. O velho não grita: segura o par pelos pulsos, joelho nas costas dele, com a calma de quem já fez isso antes. Mas o morto é mais novo e mais forte, e a boca dele procura o braço de Osório.',
        'O guarda do portão observa, de lança na mão, sem decidir se a lei manda ajudar ou anotar.'
      ],
      op: [
        { t: 'Acabar com o morto antes que ele morda', luta: { inim: [['zumbi_peste', 1], ['inquieto', 1]], ok: 'salvo', fuga: 'mordido', titulo: 'O par de Osório' } },
        { t: 'Deixar Osório se virar sozinho', ir: 'mordido' }
      ]
    },
    mordido: {
      txt: [
        'Osório termina sozinho, com uma pedra, como já fez antes. Quando se levanta, tem uma meia-lua de dentes no antebraço, e olha para a mordida por muito tempo. Depois olha as unhas.',
        'Ainda estão limpas. Por enquanto. Ele amarra o braço com um pano de vinagre e volta a sentar ao lado do par, esperando o pôr do sol.'
      ],
      fx: [{ rep: 'povo', v: -1 }, { flag: 'l_patio_osorio_mordido' }],
      op: [
        { t: 'Dar a Osório um antídoto para a mordida', se: { item: 'antidoto' }, mostrar: 'É preciso ter um antídoto', fx: [{ tira: 'antidoto' }, { rep: 'povo', v: 1 }, { limpa: 'l_patio_osorio_mordido' }], fim: true },
        { t: 'Ir embora sem olhar o braço dele', fim: true },
        { t: 'Dizer a Osório que procure os bicos', fim: true }
      ]
    },
    dividas: {
      txt: [
        'O guarda não se impressiona. Já viu gente pior nas Fossas. — A corrente quebrada vai na conta dele — diz, e escreve devagar, letra por letra. — Mais um ano de turno.',
        'Osório não reclama. Um ano a mais no Pátio é um ano a mais de vida, de um jeito ou de outro.'
      ],
      fx: [{ flag: 'l_patio_osorio_divida' }],
      op: [
        { t: 'Perguntar a Osório o que se fala no Pátio à noite', ir: 'conversa' },
        { t: 'Ir embora com o peso da corrente quebrada', fim: true }
      ]
    },
    conversa: {
      txt: [
        'Osório baixa a voz. — À noite passam bicos por aqui. Moços, sem capa de colégio, com máscara velha e um saco de ervas. Vão pela trilha que os carregadores usam até as Fossas, e depois mais longe, para as aldeias que a decana declarou perdidas. Lá não vai mais médico, nem água, nem carroça.',
        '— Uma delas é Vila Calada. Tinha cinquenta pessoas no inverno. — Ele olha para o par morto no chão. — Ninguém sabe quantas tem agora. Ninguém contou.'
      ],
      fx: [{ flag: 'l_patio_trilha' }, { descobre: 'm2_bicos' }],
      op: [
        { t: 'Agradecer e guardar o nome de Vila Calada', fim: true },
        { t: 'Deixar umas moedas com Osório para o vinagre dele (2 po)', se: { ouro: 2 }, mostrar: 'São 2 po', fx: [{ ouro: -2 }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Dizer que isso não é assunto de viajante', fim: true }
      ]
    }
  }
});
C.chegada('m2_patio_carregadores', { cena: 'l_patio_carregadores', uma: 1 });
C.rumor({ reg: ['vale_putrido', 'terra_magra'], txt: 'Os condenados que carregam os mortos para as Fossas dormem no Pátio dos Carregadores, entre as Fossas e Grãoseco. Trabalham presos de dois em dois, e quando um morre, o outro carrega o par até o fim do turno.', descobre: 'm2_patio_carregadores' });

/* ---------- Vila dos Bicos e a missão Carimbo Falso ---------- */
C.pnj('l_bicos_amelia', { n: 'Amélia Corvo', desc: 'Decana do Colégio dos Bicos. Guarda o carimbo-mestre, sem o qual nenhum atestado vale fora do Vale, e decide quais aldeias são declaradas perdidas.' });
C.pnj('l_bicos_delfina', { n: 'Delfina Corvo', desc: 'Neta da decana, bica de dezenove anos. Entalhou em madeira de pereira uma cópia do carimbo-mestre.' });
C.pnj('l_bicos_candido', { n: 'Cândido Varela', desc: 'Bico jovem pego voltando à noite de uma aldeia perdida, sem carimbo e sem ordem.' });
C.item('l_bicos_atestados', { n: 'Seis atestados de Vila Calada', k: 'chave', $: 0, desc: 'Seis atestados de saúde com o carimbo da decana, perfeitos, e com nomes de gente de uma aldeia que a decana declarou perdida.' });
C.item('l_bicos_carimbo', { n: 'Carimbo de pereira', k: 'chave', $: 0, desc: 'Uma cópia entalhada do carimbo-mestre do Colégio dos Bicos. Nenhum escrivão do Vale distingue a marca dele da verdadeira.' });

C.missao('l_m_bicos', {
  n: 'Carimbo Falso', tipo: 'secundaria', reg: 'vale_putrido', nv: 3, grupo: 'qualquer',
  desc: 'Alguém na Vila dos Bicos carimba atestados de saúde com uma cópia do carimbo-mestre da decana, para tirar gente das aldeias que ela declarou perdidas.',
  etapas: [
    'Descobrir na Vila dos Bicos quem carimba os atestados falsos.',
    'Seguir a trilha do Pátio dos Carregadores até Vila Calada, a aldeia perdida, e trazer os seis da lista.',
    'Passar os seis de Vila Calada pelo escrivão da Jaula da Quarentena.',
    'Voltar à Vila dos Bicos e decidir o que fazer com o carimbo de pereira.'
  ]
});

C.cena('l_bicos', {
  t: 'O Corvo Calado',
  nos: {
    ini: {
      txt: [
        'Em cada janela da Vila dos Bicos há uma gaiola com um corvo. De manhã, antes de abrir a porta, a família escuta: se o corvo canta, sai-se de casa; se não canta, ninguém entra e ninguém sai até o médico passar. Os médicos andam de capa encerada até o chão e máscara de bico de couro recheada de arruda, alho e losna. Por trás das máscaras, todo mundo fala abafado.',
        'Na praça do Colégio há uma roda de capas pretas. No meio, um rapaz de joelhos, Cândido Varela, sem máscara, de rosto muito branco. Foi pego voltando de madrugada de uma aldeia que a decana declarou perdida, sem carimbo e sem ordem. Uma mulher alta e velha, de capa mais comprida que todas, corta com uma tesoura a capa dele em tiras, devagar. É a decana Amélia Corvo. No pescoço dela, numa corrente, pesa o carimbo-mestre.',
        'Quando termina, ela limpa a tesoura no avental e vem direto até {voces}. — Gente de fora. Ótimo. Os de fora não têm parente no Vale. — Ela tira da manga três papéis dobrados. — Atestados de saúde, achados com três fugidos na Jaula da Quarentena. O carimbo é o meu. A tinta é a minha. Eu não carimbei nenhum dos três.',
        '— Alguém da minha casa está carimbando morte para fora do Vale. Encontrem quem é, e o Colégio paga.'
      ],
      fx: [{ flag: 'l_c_bicos' }],
      op: [
        { t: 'Aceitar procurar o falsário', fx: [{ missao: 'l_m_bicos', etapa: 0 }], ir: 'aceito' },
        { t: 'Ir até Cândido, de joelhos na praça, antes de responder', ir: 'candido' },
        { t: 'Perguntar à decana por que as aldeias foram declaradas perdidas', ir: 'perdidas' },
        { t: 'Recusar: o carimbo é problema do Colégio', fim: true }
      ]
    },
    candido: {
      txt: [
        'Cândido não levanta. Tem as tiras da capa no colo e as mãos abertas em cima delas, palmas para baixo, para mostrar as unhas: limpas. — Vila Calada — diz, baixo, para ninguém mais ouvir. — Não tem água, não tem erva, não tem carroça. Tinha cinquenta no inverno. Eu contei trinta e um ontem.',
        '— A decana tem razão: a erva só dá para sete aldeias, e são dez. Alguém tinha de fazer a conta. — Ele ri sem som. — Mas alguém também tem de ir lá contar.'
      ],
      fx: [{ flag: 'l_bicos_calada_sabe' }],
      op: [
        { t: 'Aceitar o serviço da decana, agora sabendo do que se trata', fx: [{ missao: 'l_m_bicos', etapa: 0 }], ir: 'aceito' },
        { t: 'Ajudar Cândido a levantar, na frente da roda de capas', fx: [{ rep: 'povo', v: 1 }, { rep: 'igreja', v: -1 }], ir: 'aceito_nao' },
        { t: 'Ir embora da Vila dos Bicos', fim: true }
      ]
    },
    aceito_nao: {
      txt: [
        'As capas pretas se viram todas ao mesmo tempo para {voces}, como corvos num fio. A decana não diz nada. Só guarda os três atestados na manga de novo e espera, com uma paciência de quem já esperou muita gente morrer.'
      ],
      op: [
        { t: 'Aceitar o serviço mesmo assim', fx: [{ missao: 'l_m_bicos', etapa: 0 }], ir: 'aceito' },
        { t: 'Dar as costas à decana e sair da praça', fim: true }
      ]
    },
    perdidas: {
      txt: [
        'A decana responde como quem lê uma receita. — Arruda, alho e losna dão para sete aldeias nesta estação. São dez. Se eu divido para as dez, morrem as dez. Se eu escolho sete, ficam sete. Eu escolhi as que tinham mais crianças e menos tosse. — Ela não pisca. — Quem acha que sabe fazer conta melhor pode vir carimbar no meu lugar.',
        '— Uma aldeia perdida não recebe mais água, nem erva, nem visita. Até não precisar de mais nada.'
      ],
      op: [
        { t: 'Aceitar procurar o falsário', fx: [{ missao: 'l_m_bicos', etapa: 0 }], ir: 'aceito' },
        { t: '[Medicina] Dizer que fervura e vinagre não custam erva, e salvariam as três', teste: { per: 'medicina', cd: 13 }, ok: 'medicina', falha: 'aceito_nao' },
        { t: 'Deixar a decana com as contas dela', fim: true }
      ]
    },
    medicina: {
      txt: [
        'A decana escuta, pela primeira vez, como quem escuta um colega. Depois tira um caderno da capa e anota alguma coisa com letra miúda. — Fervura e vinagre exigem gente para ferver. Gente que vá lá. — Ela olha para Cândido, de joelhos, e para as tiras de capa no colo dele. — Constará.',
        'Não é uma promessa. Em Terra dos Bicos é o mais perto disso que se ouve.'
      ],
      fx: [{ flag: 'l_bicos_decana_ouviu' }, { xp: 40 }],
      op: [
        { t: 'Aceitar procurar o falsário', fx: [{ missao: 'l_m_bicos', etapa: 0 }], ir: 'aceito' },
        { t: 'Ir embora deixando a ideia com ela', fim: true }
      ]
    },
    aceito: {
      txt: [
        'A decana entrega os três atestados falsos a {lider}. — A tinta tem cheiro de máscara. Os aprendizes dormem no sótão das gaiolas, os médicos nas casas da praça, e eu durmo com o carimbo no pescoço. — Ela vira as costas. — Se for alguém da minha casa, quero saber primeiro.'
      ],
      op: [
        { t: 'Guardar os atestados e começar pela Vila', fim: true },
        { t: 'Perguntar quanto o Colégio paga', fx: [{ log: 'A decana Amélia Corvo promete quarenta peças pelo nome do falsário.' }], fim: true }
      ]
    }
  }
});
C.chegada('m2_bicos', { cena: 'l_bicos', uma: 1 });
C.rumor({ reg: ['vale_putrido', 'terra_magra'], txt: 'Perto de Grãoseco fica a Vila dos Bicos, dos médicos de máscara de bico. Lá se carimbam os atestados de saúde, e a decana do Colégio decide quais aldeias ainda recebem médico e quais são declaradas perdidas.', descobre: 'm2_bicos' });
C.rumor({ reg: 'vale_putrido', txt: 'Na Jaula da Quarentena pegaram três fugidos com atestado perfeito, carimbo da decana e tudo. Só que a decana jura que não carimbou. Os bicos estão olhando de lado uns para os outros.', se: [{ flag: 'l_c_jaula' }, { missao: 'l_m_bicos', estado: 'nova' }], missao: 'l_m_bicos' });

C.cena('l_bicos_retomar', {
  t: 'Os Três Atestados',
  nos: {
    ini: {
      txt: [
        'A decana Amélia Corvo está na porta do Colégio, escutando o corvo da gaiola como quem escuta um paciente. Quando vê {voces}, tira os três atestados falsos da manga sem dizer nada e os estende.'
      ],
      op: [
        { t: 'Aceitar procurar o falsário', fx: [{ missao: 'l_m_bicos', etapa: 0 }], fim: true },
        { t: 'Ainda não', fim: true }
      ]
    }
  }
});
C.acao('m2_bicos', { t: 'Falar com a decana sobre os atestados falsos', cena: 'l_bicos_retomar', se: [{ flag: 'l_c_bicos' }, { missao: 'l_m_bicos', estado: 'nova' }], missao: 'l_m_bicos', ico: 'fala' });

C.cena('l_bicos_falsario', {
  t: 'O Sótão das Gaiolas',
  nos: {
    ini: {
      txt: [
        'Os atestados falsos são perfeitos. O papel é o do Colégio, a tinta é de fuligem com óleo, e o carimbo tem até a rachadura do canto esquerdo, que o verdadeiro ganhou quando a decana o deixou cair, num inverno de muitos mortos. Quem copiou já viu o carimbo de perto. Muito de perto.',
        'A Vila dos Bicos dorme cedo. Às gaiolas, os corvos se ajeitam nos poleiros. Há três jeitos de começar.'
      ],
      op: [
        { t: 'Cheirar a tinta e procurar de onde ela vem', teste: { per: 'investigacao', cd: 12 }, ok: 'delfina', falha: 'nada' },
        { t: 'Vigiar a praça de madrugada, escondid{lider.o} entre as gaiolas', teste: { per: 'percepcao', cd: 12 }, ok: 'delfina', falha: 'nada' },
        { t: 'Conversar com o velho que cuida dos corvos do Colégio', teste: { per: 'persuasao', cd: 12 }, ok: 'delfina', falha: 'nada' }
      ]
    },
    nada: {
      txt: [
        'A noite passa sem nada além de tosses abafadas atrás das portas. De manhã, o corvo da gaiola do Colégio canta, e a decana passa por {voces} sem perguntar nada. Não precisa.'
      ],
      op: [
        { t: 'Tentar de novo por outro caminho', ir: 'ini' },
        { t: 'Desistir por hoje', fim: true }
      ]
    },
    delfina: {
      txt: [
        'A pista leva ao sótão das gaiolas, em cima do Colégio, onde os aprendizes dormem entre os corvos. Lá, à luz de uma vela tapada, uma moça de dezenove anos entalha um bloco de madeira de pereira com uma faca de bisturi. Tem o rosto da decana, sem as rugas. É Delfina Corvo, a neta.',
        'Ela não corre. Larga a faca e mostra as unhas, limpas, palmas para baixo. — Copiei o carimbo da minha avó enquanto ela dormia, com o rosto no travesseiro e o carimbo no pescoço. Levei sete noites. — Ao lado dela há uma pilha de papéis: seis atestados prontos, com nomes. — Vila Calada. Trinta e um vivos, ontem. Seis estão limpos. Se eu conseguir tirar os seis, a aldeia não morre inteira.',
        '— Os três que pegaram na Jaula foram sozinhos e com medo. Os próximos precisam de alguém que saiba passar por um escrivão. — Ela olha {voces}. — Ou {voces} me leva{m} para a minha avó. Ela vai cortar a minha capa como cortou a do Cândido, e ninguém mais vai a Vila Calada.'
      ],
      op: [
        { t: 'Ajudar Delfina: levar os seis de Vila Calada para fora do Vale', fx: [{ item: 'l_bicos_atestados' }, { flag: 'l_bicos_com_delfina' }, { missao: 'l_m_bicos', etapa: 1 }], ir: 'ajuda' },
        { t: 'Levar Delfina até a decana, como foi combinado', ir: 'entregue' },
        { t: 'Pedir que ela pare enquanto há tempo', ir: 'recusa' }
      ]
    },
    recusa: {
      txt: [
        '— Parar é fácil — Delfina diz. — Minha avó parou de ir a Vila Calada há dois meses. — Ela pega a faca de novo e termina o último traço do carimbo, com a mão firme de quem já abriu muito furúnculo. — {Voces} decide{m} se o próximo nome que eu escrevo é de lá ou de cá.'
      ],
      op: [
        { t: 'Ajudar Delfina com os seis de Vila Calada', fx: [{ item: 'l_bicos_atestados' }, { flag: 'l_bicos_com_delfina' }, { missao: 'l_m_bicos', etapa: 1 }], ir: 'ajuda' },
        { t: 'Levá-la até a decana', ir: 'entregue' }
      ]
    },
    ajuda: {
      txt: [
        'Delfina embrulha os seis atestados num pano limpo, do jeito que se embrulha atestado em Terra dos Bicos, e os põe na mão de {lider}. — A trilha começa no Pátio dos Carregadores e passa pelas Fossas. Peçam ao velho Osório. Ele não vai perguntar nada. — Ela guarda o carimbo de pereira no avental. — Os nomes estão na lista. Só os da lista. Prometam.'
      ],
      fx: [{ descobre: 'm2_patio_carregadores' }],
      op: [
        { t: 'Prometer: só os da lista', fx: [{ flag: 'l_bicos_prometeu' }], fim: true },
        { t: 'Não prometer nada e guardar os atestados', fim: true }
      ]
    },
    entregue: {
      txt: [
        'A decana recebe a neta na cozinha do Colégio, de madrugada, sem tirar a máscara. Olha o bloco de pereira por muito tempo. Passa o dedo na rachadura copiada. Depois chama duas capas pretas e manda cortar a de Delfina, ali mesmo, em tiras, como fez com a de Cândido.',
        'Paga {voces} com quarenta peças, contadas sobre a mesa com a mão firme. Só quando {voces} já {estao} na porta é que ela fala de novo, para a parede: — Ela tem o meu jeito com a faca. — Naquela semana ninguém mais vai a Vila Calada, e logo não há mais motivo para ir.'
      ],
      fx: [{ ouro: 40 }, { trevas: 1, em: 'lider' }, { rep: 'povo', v: -1 }, { flag: 'l_bicos_entregou' }, { missao: 'l_m_bicos', fim: 'concluida' }, { log: 'Vocês entregaram Delfina Corvo à decana. Vila Calada ficou perdida.' }],
      op: [
        { t: 'Guardar o dinheiro e não pensar em Vila Calada', fim: true },
        { t: 'Deixar parte do dinheiro no sótão das gaiolas, para Delfina (20 po)', fx: [{ ouro: -20 }, { trevas: -1, em: 'lider' }], fim: true },
        { t: 'Perguntar à decana se ela dorme bem', fim: true }
      ]
    }
  }
});
C.acao('m2_bicos', { t: 'Procurar quem carimba os atestados falsos', cena: 'l_bicos_falsario', se: { missao: 'l_m_bicos', etapa: 0 }, missao: 'l_m_bicos', ico: 'olho' });

C.cena('l_bicos_calada', {
  t: 'Vila Calada',
  nos: {
    ini: {
      txt: [
        'A trilha dos carregadores passa pela beira das Fossas, onde a cal se mexe devagar como leite talhando, e segue por um charco doce até uma aldeia de palafitas que ninguém mais visita. Em todas as portas de Vila Calada há uma gaiola, e em nenhuma gaiola o corvo canta. Alguns corvos estão mortos no fundo da gaiola. Ninguém teve forças para tirá-los.',
        'Os vivos saem devagar quando ouvem passos: trinta pessoas magras, com panos de vinagre que já não cheiram a vinagre. Bebem de uma poça. Mostram as unhas por costume, mesmo os que não deviam mostrar. Delfina contou trinta e um. Um morreu durante a noite.',
        'A lista tem seis nomes. Quando {lider} lê o primeiro em voz alta, um velho de unhas limpas, o velho Anísio Margem, dá um passo à frente e para. Depois puxa pelo braço um homem mais moço, de olhos amarelados, e o empurra para a frente. — Ele tem dois filhos esperando no Lazareto. Eu não tenho ninguém. Ele vai no meu lugar.',
        'O homem moço esconde as mãos atrás das costas.'
      ],
      op: [
        { t: 'Seguir a lista de Delfina, sem trocas', fx: [{ flag: 'l_bicos_lista' }], ir: 'lista' },
        { t: 'Aceitar a troca do velho Anísio', fx: [{ flag: 'l_bicos_febre' }], ir: 'troca' },
        { t: '[Medicina] Examinar todos e refazer a lista com os mais limpos', teste: { per: 'medicina', cd: 13 }, ok: 'refeita', falha: 'lista' }
      ]
    },
    lista: {
      txt: [
        'O velho Anísio assente, como quem já esperava, e solta o braço do homem moço. Os seis da lista se despedem de quem fica a um braço de distância, sem abraço, do jeito do Vale. Os que ficam não choram. Mostram as unhas uma última vez e voltam para dentro das casas sem corvo.'
      ],
      op: [
        { t: 'Prometer aos que ficam que alguém vai voltar', fx: [{ flag: 'l_bicos_promessa_calada' }], ir: 'volta' },
        { t: 'Partir sem prometer nada', ir: 'volta' }
      ]
    },
    troca: {
      txt: [
        'Anísio sorri sem dentes e senta na escada da casa dele, como quem chegou em casa. O homem moço não agradece. Pega o atestado com o nome do velho, dobra, guarda no peito e continua com as mãos escondidas.',
        'Ninguém em Vila Calada diz nada. Todo mundo viu os olhos dele.'
      ],
      op: [
        { t: 'Exigir que ele mostre as unhas', ir: 'unhas' },
        { t: 'Partir com os seis', ir: 'volta' }
      ]
    },
    unhas: {
      txt: [
        'Ele mostra, devagar. Três unhas estão escuras na raiz, uma sombra fina como a lua no primeiro dia. Ainda dá para chamar de sujeira. Na Jaula, em mais três dias, ninguém vai chamar de sujeira.',
        '— Dois filhos — ele diz. — No Lazareto. Eles não sabem que eu estou aqui.'
      ],
      op: [
        { t: 'Levar o homem assim mesmo', ir: 'volta' },
        { t: 'Devolver o atestado ao velho Anísio', fx: [{ limpa: 'l_bicos_febre' }, { flag: 'l_bicos_lista' }], ir: 'lista' }
      ]
    },
    refeita: {
      txt: [
        'Unhas, olhos, garganta, a cor da pele atrás da orelha. Um a um, trinta pessoas passam pelas mãos de {ator}. Um dos seis da lista de Delfina já tem a primeira sombra numa unha do pé, e sai da fila sem protestar. O velho Anísio está limpo. O homem moço de olhos amarelos, não.',
        'A lista nova tem seis nomes que vão chegar ao Lazareto com as unhas limpas. Delfina, se estivesse aqui, ia querer saber como se faz isso.'
      ],
      fx: [{ flag: 'l_bicos_refeita' }, { xp: 50 }],
      op: [
        { t: 'Partir com os seis da lista nova', ir: 'volta' },
        { t: 'Ensinar aos que ficam a ferver a água da poça antes de beber', fx: [{ rep: 'povo', v: 1 }], ir: 'volta' }
      ]
    },
    volta: {
      txt: [
        'A volta é pela mesma trilha, devagar, porque os seis andam como quem não come direito há semanas. Na beira das Fossas, a cal estala, rompe, e de dentro dela levantam-se os mortos que ninguém queimou direito, brancos da cabeça aos pés, com ratos gordos correndo por cima dos ombros.'
      ],
      op: [
        { t: 'Lutar para abrir caminho', luta: { inim: [['zumbi_peste', 3], ['rato_peste', 2]], ok: 'fora', fuga: 'ferido', titulo: 'A beira das Fossas' } },
        { t: 'Desviar pelo charco doce, arrastando os seis', teste: { per: 'sobrevivencia', cd: 13, quem: 'melhor' }, ok: 'fora', falha: 'ferido' }
      ]
    },
    fora: {
      txt: [
        'No fim da tarde, o Pátio dos Carregadores aparece na névoa, cinzento e feio, e os seis de Vila Calada sentam no chão de terra como quem chegou a um palácio. Osório, o velho carregador, lhes passa uma caneca de água fervida sem dizer nada. Falta só o escrivão da Jaula.'
      ],
      fx: [{ missao: 'l_m_bicos', etapa: 2 }, { xp: 100 }],
      op: [
        { t: 'Descansar uma noite antes da Jaula', fim: true },
        { t: 'Repassar com os seis o que dizer ao escrivão', fim: true }
      ]
    },
    ferido: {
      txt: [
        'Os mortos alcançam a fila pela retaguarda. Quando {voces} consegue{m} sair do charco, um dos seis ficou para trás, na cal, e ninguém volta para buscá-lo. Os outros cinco chegam ao Pátio dos Carregadores sem dizer nada, com a lama doce até os joelhos.'
      ],
      fx: [{ flag: 'l_bicos_perdeu_um' }, { missao: 'l_m_bicos', etapa: 2 }, { dano: '1d8', t: 'necro', em: 'aleatorio' }],
      op: [
        { t: 'Bater na pedra três vezes pelo que ficou', fim: true },
        { t: 'Seguir para a Jaula sem parar', fim: true }
      ]
    }
  }
});
C.acao('m2_patio_carregadores', { t: 'Seguir a trilha dos carregadores até Vila Calada', cena: 'l_bicos_calada', se: { missao: 'l_m_bicos', etapa: 1 }, missao: 'l_m_bicos', ico: 'porta' });

C.cena('l_bicos_saida', {
  t: 'O Escrivão e os Seis',
  nos: {
    ini: {
      txt: [
        'O Escrivão Lucílio Quarentão recebe os atestados na ponta da vara, como recebe tudo. Desenrola um por um, encosta o carimbo na luz, confere a rachadura do canto esquerdo e os nomes na lista dele. Os de Vila Calada esperam em fila, de mãos estendidas, palmas para baixo.',
        '— Vila Calada — ele lê em voz alta, e para. — Essa aldeia foi declarada perdida. Ninguém de lá recebe atestado.'
      ],
      extra: [
        { se: { flag: 'l_jaula_benicio_livre' }, txt: 'Lucílio reconhece {voces}: foram os que mostraram a ele de onde vinha a fumaça do braseiro. Ele não diz nada sobre isso. Mas não tira os olhos de {lider}.' },
        { se: { flag: 'l_bicos_febre' }, txt: 'Na fila, o homem moço de olhos amarelos esconde as mãos dentro das mangas.' }
      ],
      op: [
        { t: 'Dizer, com toda a calma, que a decana reabriu a aldeia ontem', teste: { per: 'enganacao', cd: 13 }, ok: 'passou', falha: 'barrado' },
        { t: 'Lembrar o escrivão do braseiro e do que ele deve a {voces}', se: { flag: 'l_jaula_benicio_livre' }, ir: 'passou' },
        { t: 'Deixar umas moedas na ponta da vara (15 po)', se: { ouro: 15 }, mostrar: 'O escrivão vale 15 po', fx: [{ ouro: -15 }], ir: 'passou' },
        { t: 'Contar a verdade e pedir piedade', teste: { per: 'persuasao', cd: 14 }, ok: 'passou', falha: 'barrado' }
      ]
    },
    passou: {
      txt: [
        'Lucílio enrola os atestados devagar, devolve um por um e risca os nomes da lista dele. — Constará — diz, e não especifica o quê. Os de Vila Calada passam pela Jaula sem ficar, com os papéis apertados contra o peito, em direção ao Lazareto e à estrada.',
        'No fim da fila, um deles para e volta, só para mostrar as unhas para {voces} de longe. Depois corre para alcançar os outros.'
      ],
      extra: [{ se: { flag: 'l_bicos_febre' }, txt: 'O homem moço passa por último. Na luz do portão, as três unhas da raiz escura não são mais sombra: são pretas. O escrivão não viu. Ainda dá tempo de chamá-lo de volta.' }],
      fx: [{ missao: 'l_m_bicos', etapa: 3 }, { xp: 80 }],
      op: [
        { t: 'Chamar o homem moço de volta e entregá-lo à Jaula', se: { flag: 'l_bicos_febre' }, fx: [{ limpa: 'l_bicos_febre' }, { flag: 'l_bicos_entregou_moco' }, { trevas: 1, em: 'lider' }], fim: true },
        { t: 'Deixar todos irem e voltar à Vila dos Bicos', fim: true },
        { t: 'Ficar um pouco olhando a estrada', fim: true }
      ]
    },
    barrado: {
      txt: [
        'O escrivão devolve os atestados sem riscar nada. — Atestado de aldeia perdida não vale. Mas gente de pé, sem tosse, que chega à Jaula, tem direito à Jaula. — Ele abre o portão de estacas. — Quarenta dias. Se ninguém tossir, saem com a lista.',
        'Não é a estrada. Mas é água fervida, comida na ponta da vara e quarenta dias de esperança. Os de Vila Calada entram na Jaula como quem entra num templo.'
      ],
      fx: [{ flag: 'l_bicos_na_jaula' }, { missao: 'l_m_bicos', etapa: 3 }, { xp: 50 }],
      op: [
        { t: 'Prometer voltar no quadragésimo dia', fim: true },
        { t: 'Voltar à Vila dos Bicos para falar com Delfina', fim: true }
      ]
    }
  }
});
C.acao('m2_jaula', { t: 'Levar os de Vila Calada até o escrivão da Jaula', cena: 'l_bicos_saida', se: { missao: 'l_m_bicos', etapa: 2 }, missao: 'l_m_bicos', ico: 'porta' });

C.cena('l_bicos_fim', {
  t: 'A Rachadura do Canto Esquerdo',
  nos: {
    ini: {
      txt: [
        'Delfina espera no sótão das gaiolas, sentada entre os corvos, com o carimbo de pereira no colo. Ouve tudo sem interromper. Quando {voces} termina{m}, ela levanta os olhos para o alçapão. A decana está ali, de pé na escada, sem máscara, e ninguém sabe há quanto tempo.',
        'Amélia Corvo olha a neta, olha o carimbo, e estende a mão aberta, palma para cima. Não para as unhas. Para o carimbo.'
      ],
      op: [
        { t: 'Entregar o carimbo à decana e pedir que Vila Calada volte a ser visitada', teste: { per: 'persuasao', cd: 14 }, ok: 'reaberta', falha: 'endurecida' },
        { t: 'Pôr o carimbo de pereira na vela antes que a decana o pegue', ir: 'queimado' },
        { t: 'Guardar o carimbo com {voces}: ele ainda pode tirar gente do Vale', fx: [{ item: 'l_bicos_carimbo' }], ir: 'guardado' }
      ]
    },
    reaberta: {
      txt: [
        'A decana pega o carimbo e o vira na palma, devagar, como se pesasse uma criança. — Seis atestados com o meu carimbo, e o escrivão não viu diferença. Então eles valem. — Ela fecha a mão. — Vila Calada volta para a lista de visitas. Fervura e vinagre, que não custam erva. Delfina vai, e o Cândido vai com ela. De capa nova, os dois.',
        'Delfina não comemora. Na Terra dos Bicos ninguém comemora atestado com barulho. Mas ela mostra as unhas para a avó, e a avó, depois de um tempo longo, mostra as dela.'
      ],
      fx: [{ flag: 'l_bicos_calada_reaberta' }, { rep: 'povo', v: 2 }, { ouro: 30 }, { xp: 250 }, { missao: 'l_m_bicos', fim: 'concluida' }, { log: 'Vila Calada voltou a ser visitada pelos bicos da decana Amélia Corvo.' }],
      op: [
        { t: 'Mostrar as unhas para as duas', fim: true },
        { t: 'Deixar o sótão das gaiolas em silêncio', fim: true }
      ]
    },
    endurecida: {
      txt: [
        'A decana guarda o carimbo de pereira no avental, junto com o verdadeiro. — Seis saíram. Os outros vinte e quatro continuam perdidos. É assim que a conta fecha. — Ela não corta a capa da neta. Faz pior: a manda para as gaiolas, cuidar dos corvos, sem visitar ninguém, até a próxima estação.',
        'Quando a decana desce a escada, Delfina fala baixo, para {voces}: — Seis é mais do que zero.'
      ],
      fx: [{ flag: 'l_bicos_decana_dura' }, { rep: 'povo', v: 1 }, { xp: 200 }, { missao: 'l_m_bicos', fim: 'concluida' }],
      op: [
        { t: 'Concordar com Delfina', fim: true },
        { t: 'Prometer voltar com erva para Vila Calada', fx: [{ flag: 'l_bicos_promessa_erva' }], fim: true }
      ]
    },
    queimado: {
      txt: [
        'A madeira de pereira pega fogo devagar, chiando, e o cheiro de fuligem enche o sótão. A rachadura do canto esquerdo é a última coisa a queimar. A decana não se mexe. Delfina também não.',
        '— Agora ninguém pode provar nada — diz a decana, enfim, e desce a escada. Não diz se isso foi um favor ou uma condenação. Na Terra dos Bicos, muitas vezes é a mesma coisa.'
      ],
      fx: [{ flag: 'l_bicos_carimbo_queimado' }, { rep: 'povo', v: 1 }, { xp: 200 }, { missao: 'l_m_bicos', fim: 'concluida' }],
      op: [
        { t: 'Abrir a janela do sótão para a fumaça sair', fim: true },
        { t: 'Dizer a Delfina que ela fez o que podia', fim: true }
      ]
    },
    guardado: {
      txt: [
        'A decana olha o carimbo sumir dentro da bolsa de {lider}. Por um instante parece que vai chamar as capas pretas. Não chama. — Quem leva um carimbo leva os nomes que ele assinar — diz. — Cuidado com a conta.',
        'Delfina olha {voces} com uma mistura de alívio e inveja. A partir de hoje, o carimbo de pereira é problema de {voces}.'
      ],
      fx: [{ flag: 'l_bicos_carimbo_guardado' }, { xp: 200 }, { missao: 'l_m_bicos', fim: 'concluida' }],
      op: [
        { t: 'Prometer usar o carimbo só para tirar gente limpa', fim: true },
        { t: 'Não prometer nada', fim: true }
      ]
    }
  }
});
C.acao('m2_bicos', { t: 'Voltar ao sótão das gaiolas e decidir o destino do carimbo', cena: 'l_bicos_fim', se: { missao: 'l_m_bicos', etapa: 3 }, missao: 'l_m_bicos', ico: 'mao' });

/* ======================================================================
   OS VERANEIOS
   ====================================================================== */

/* ---------- Defumadouro do Rio Verde ---------- */
C.pnj('l_defumadouro_raimundo', { n: 'Raimundo Lodão', desc: 'Mestre do Defumadouro do Rio Verde. Devolve ao rio os peixes de escama preta e cospe três vezes.' });
C.pnj('l_defumadouro_ivone', { n: 'Ivone', desc: 'Criada de uma casa dos Veraneios que fugiu pelo rio para chegar ao Lazareto. Tem cheiro de bolo.' });

C.cena('l_defumadouro', {
  t: 'O que a Rede Trouxe',
  nos: {
    ini: {
      txt: [
        'O Defumadouro do Rio Verde são seis galpões de tábua preta de fuligem na beira de um rio que corre verde e lento. Lá dentro, em varais de vara, o peixe defuma três dias inteiros, até virar couro. No Vale ninguém come peixe de outro jeito. Na porta de cada galpão há um balde com peixes de escama preta, esperando para voltar à água. O balde está cheio.',
        'Hoje de manhã a rede trouxe outra coisa. Na lama da margem, enrolada em malha de pesca, está uma moça viva, de avental de renda e touca branca, encharcada. Os pescadores fazem uma roda larga em volta dela, de varas na mão, e ninguém chega perto. O mestre Raimundo Lodão explica com o rosto virado, por educação: — Tem cheiro de bolo.',
        'No Vale, cheiro de bolo é cheiro de febre chegando. A moça se chama Ivone. É criada de uma casa dos Veraneios, as colinas de renda rio acima, e fugiu pela água para chegar ao Lazareto. — Lá em cima todo mundo está corado — ela diz, rindo e chorando ao mesmo tempo. — A patroa está tão corada.',
        'Pela trilha da margem descem dois velhos de libré, devagar, sem pressa nenhuma. Fazem uma reverência funda para {voces}. — Patrão. Patroa. A menina foi para o verão sem avisar. Os patrões não autorizam. A governanta-mor manda buscar.'
      ],
      fx: [{ flag: 'l_c_defumadouro' }],
      op: [
        { t: 'Examinar a moça antes de decidir qualquer coisa', teste: { per: 'medicina', cd: 13 }, ok: 'exame', falha: 'exame_nada' },
        { t: 'Levar Ivone até a Jaula da Quarentena, como manda a lei do Vale', ir: 'jaula' },
        { t: 'Entregar a moça aos criados dos Veraneios', ir: 'devolvida' },
        { t: 'Deixar os pescadores fazerem o que querem com ela', ir: 'rio' }
      ]
    },
    exame: {
      txt: [
        'As unhas de Ivone estão limpas, de raiz a ponta. Os olhos não estão amarelos. A pele está quente, mas é a quentura de quem correu e se molhou, não a da febre. O cheiro doce não vem dela: vem do bolso do avental. Lá dentro, embrulhada num guardanapo de renda, há uma fatia de bolo de mel e frutas.',
        'O rio passou por cima dela a manhã inteira. O bolo ainda está morno.',
        'Os criados de libré olham a fatia na mão de {ator} e sorriem do mesmo jeito, ao mesmo tempo. — É da Madrinha. Ela manda bolo quando alguém está triste.'
      ],
      fx: [{ flag: 'l_defumadouro_bolo' }],
      op: [
        { t: 'Jogar o bolo no rio, longe, e levar Ivone para a Jaula', fx: [{ rep: 'povo', v: 1 }], ir: 'jaula' },
        { t: 'Jogar o bolo no fogo do defumador', ir: 'fogo' },
        { t: 'Devolver a moça e o bolo aos criados', ir: 'devolvida' }
      ]
    },
    exame_nada: {
      txt: [
        'Unhas limpas, sim. Mas a pele queima, o cheiro doce enjoa, e os pescadores olham para {ator} esperando uma resposta que não vem. Na dúvida, o Vale tem uma regra só: quarenta dias.'
      ],
      op: [
        { t: 'Levar Ivone até a Jaula', ir: 'jaula' },
        { t: 'Entregar a moça aos criados', ir: 'devolvida' },
        { t: 'Deixar os pescadores decidirem', ir: 'rio' }
      ]
    },
    fogo: {
      txt: [
        'O bolo cai nas brasas do defumador e não queima como pão. Chia. Derrete devagar, como gordura, e a fumaça que sobe é doce e grossa e entra pelo pano de vinagre de todo mundo. Os peixes pendurados no varal de cima ficam com cheiro de festa.',
        'Raimundo manda jogar o varal inteiro no rio, peixe e tudo, três dias de trabalho. Ninguém discute. Os criados de libré assistem, sorrindo, e depois fazem uma reverência e sobem a trilha de volta sem a moça.'
      ],
      fx: [{ flag: 'l_defumadouro_queimou_bolo' }, { rep: 'povo', v: 1 }, { xp: 60 }],
      op: [
        { t: 'Levar Ivone para a Jaula da Quarentena', fx: [{ flag: 'l_defumadouro_ivone_jaula' }, { descobre: 'm2_jaula' }], fim: true },
        { t: 'Pagar a Raimundo o varal perdido (5 po)', se: { ouro: 5 }, mostrar: 'Três dias de peixe valem 5 po', fx: [{ ouro: -5 }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Lavar as mãos com vinagre até arderem', fim: true }
      ]
    },
    jaula: {
      txt: [
        'Os criados de libré não discutem. Fazem uma reverência ainda mais funda e dizem, sem tirar o sorriso: — A Madrinha vai sentir falta. — Depois sobem a trilha devagar, na direção das colinas, sem olhar para trás.',
        'Ivone vai para a Jaula com os pescadores a três varas de distância, de rosto virado. Lá, vai esperar quarenta dias. Se o cheiro doce passar, ela sai. Raimundo cospe três vezes no rio quando ela some na curva da estrada.'
      ],
      fx: [{ flag: 'l_defumadouro_ivone_jaula' }, { rep: 'povo', v: 1 }, { xp: 60 }, { descobre: 'm2_jaula' }],
      op: [
        { t: 'Comprar peixe defumado para a estrada (1 po)', se: { ouro: 1 }, mostrar: 'É 1 po', fx: [{ ouro: -1 }, { item: 'racao', q: 2 }], fim: true },
        { t: 'Perguntar a Raimundo quantas criadas o rio já trouxe', fx: [{ log: 'O rio verde já trouxe quatro criadas dos Veraneios este ano. Três ainda estavam vivas.' }], fim: true },
        { t: 'Seguir viagem', fim: true }
      ]
    },
    devolvida: {
      txt: [
        'Os criados pegam Ivone pelos dois braços, com delicadeza, como quem pega louça. Ela grita uma vez só, curta, e depois para. Começa a sorrir. — A patroa está tão corada — repete, enquanto sobe a trilha entre os dois. — Tão corada.',
        'Um dos velhos volta, sozinho, e deixa na mão de {lider} um embrulho de renda. Dentro, uma fatia de bolo, morna. — Para o patrão. Com os cumprimentos da Madrinha.'
      ],
      fx: [{ flag: 'l_defumadouro_ivone_devolvida' }, { trevas: 1, em: 'lider' }, { rep: 'povo', v: -1 }],
      op: [
        { t: 'Jogar o bolo no rio', fim: true },
        { t: 'Guardar o embrulho sem abrir', fx: [{ flag: 'l_defumadouro_guardou_bolo' }], fim: true },
        { t: 'Devolver o bolo ao velho, com uma reverência igual à dele', fim: true }
      ]
    },
    rio: {
      txt: [
        'Os pescadores não a matam. No Vale ninguém encosta em quem tem cheiro doce. Empurram Ivone de volta para a água com as varas compridas, devagar, como quem empurra um tronco, até a correnteza pegar. Ela não luta. Boia de costas, de olhos abertos, rindo baixinho, e o rio verde a leva para o sul, na direção da Ponte das Redes.',
        'Os criados de libré assistem da margem, fazem uma reverência para o rio e voltam para as colinas.'
      ],
      fx: [{ flag: 'l_defumadouro_ivone_rio' }, { trevas: 1, em: 'todos' }, { log: 'Os pescadores do Rio Verde devolveram ao rio uma criada dos Veraneios. Vocês deixaram.' }],
      op: [
        { t: 'Ir embora sem comprar peixe', fim: true },
        { t: 'Seguir a margem rio abaixo, por um tempo, olhando a água', fim: true },
        { t: 'Cuspir três vezes no rio, como os pescadores', fim: true }
      ]
    }
  }
});
C.chegada('m2_defumadouro', { cena: 'l_defumadouro', uma: 1 });
C.rumor({ reg: ['vale_putrido', 'brumafunda'], txt: 'Entre o Lazareto e a Abadia ficam os galpões do Defumadouro do Rio Verde. Os pescadores de lá devolvem ao rio todo peixe de escama preta, e dizem que este ano o rio está trazendo mais escama preta do que peixe.', descobre: 'm2_defumadouro' });

/* ---------- Contadoria ---------- */
C.pnj('l_contadoria_xisto', { n: 'Mestre Xisto Tinoco', desc: 'Contador-mor da Contadoria. Manda toda semana as listas de doentes ao Lazareto e à capitã de Ferro.' });
C.pnj('l_contadoria_clarisse', { n: 'Clarisse Ribas', desc: 'Governanta-mor dos Veraneios há cinquenta anos. Lê toda manhã as ordens dos patrões ausentes, de cartas que ninguém viu chegar.' });

C.cena('l_contadoria', {
  t: 'A Lista dos Veraneios',
  nos: {
    ini: {
      txt: [
        'A Contadoria é uma casa comprida de paredes caiadas, cheia de lousas penduradas: uma por rua, uma por aldeia, cada uma com nomes escritos a carvão e riscos ao lado. Os contadores voltam das rondas ao fim da tarde, com cuspe seco nas costas das capas, e passam a limpo a contagem da semana em papel, para o Lazareto e para a capitã de Ferro.',
        'O contador-mor, Mestre Xisto Tinoco, um homem de óculos e unhas roídas até a carne, está há uma hora diante de uma única folha. É a lista dos Veraneios, as colinas das casas ricas, onde os criados ficaram cuidando das casas dos patrões que não voltam. Nove casas. Catorze doentes, que os criados chamam de corados. Trinta sãos.',
        '— A capitã pediu essa lista — Xisto diz a {voces}, sem que ninguém pergunte. — Os soldados querem queimar os Veraneios desde o verão, e só precisam de um papel. Se eu mando a lista, sobem com as tochas, e a governanta-mor diz que ninguém sai sem ordem dos patrões. Se eu não mando, escondi doente da contagem. — Ele tira os óculos. — {Voces} não {tem} parente aqui. Diga{m} o que um homem faz.',
        'Atrás dele, um contador mais novo apaga uma lousa e escreve outra coisa: o aviso do julgamento de amanhã, na Tábua da Cal.'
      ],
      fx: [{ flag: 'l_c_contadoria' }, { descobre: 'm2_tabua_cal' }],
      op: [
        { t: 'Dizer que ele mande a lista verdadeira: a contagem é o que protege o Vale', ir: 'verdadeira' },
        { t: 'Convencer Xisto a escrever que os Veraneios estão limpos', teste: { per: 'persuasao', cd: 12 }, ok: 'falsa', falha: 'recusa_xisto' },
        { t: 'Subir até os Veraneios e falar com a governanta-mor antes de o papel sair', ir: 'subida' },
        { t: 'Dizer que isso é conta dele, não de viajante', fim: true }
      ]
    },
    verdadeira: {
      txt: [
        'Xisto põe os óculos de volta, assina a folha e a dobra em três, como se dobra mortalha. — Constará. — Ele chama um menino de recado e entrega a lista sem olhar.',
        'Do alto da Contadoria dá para ver as colinas dos Veraneios, com os jardins limpos e as casas brancas. Às quatro da tarde, como todo dia, as janelas se acendem uma a uma: os criados estão pondo a mesa para os patrões que não vêm. Em três dias, ou quatro, os soldados sobem.'
      ],
      fx: [{ flag: 'l_contadoria_lista_mandada' }, { rep: 'ferro', v: 1 }, { xp: 40 }, { log: 'A lista dos Veraneios foi para a capitã de Ferro. Os soldados vão subir as colinas com tochas.' }],
      op: [
        { t: 'Ficar para ver as janelas se acenderem', fim: true },
        { t: 'Subir aos Veraneios para avisar os sãos, antes dos soldados', ir: 'subida' },
        { t: 'Ir embora da Contadoria', fim: true }
      ]
    },
    falsa: {
      txt: [
        'Xisto pega o carvão e risca os catorze nomes, um por um, devagar, como quem fecha os olhos de um morto. Embaixo, escreve: "Sem febre. Criados corados de sol." Depois olha a frase por muito tempo e não apaga.',
        '— Se a capitã subir para conferir, eu vou para o pelourinho. — Ele dobra a folha. — E se ela não subir, os catorze continuam lá em cima, com os trinta, e o bolo. — Ninguém na Contadoria diz mais nada até o fim do dia.'
      ],
      fx: [{ flag: 'l_contadoria_lista_falsa' }, { rep: 'povo', v: 1 }, { rep: 'ferro', v: -1 }, { xp: 50 }],
      op: [
        { t: 'Prometer a Xisto que ninguém vai saber por {voces}', fim: true },
        { t: 'Subir aos Veraneios para tirar os sãos de lá, enquanto há tempo', ir: 'subida' }
      ]
    },
    recusa_xisto: {
      txt: [
        '— Não — Xisto diz. — Eu conto. É o que eu faço. Se eu começo a não contar, amanhã cada contador desta casa esconde um nome, e depois de amanhã o Vale inteiro tosse e ninguém sabe onde. — Ele assina a lista verdadeira. Antes de dobrar, levanta os olhos para {voces}: — Se alguém quiser salvar os trinta sãos, a estrada para as colinas está aberta. A lista ainda não saiu.'
      ],
      fx: [{ flag: 'l_contadoria_lista_mandada' }],
      op: [
        { t: 'Subir aos Veraneios antes da lista', ir: 'subida' },
        { t: 'Deixar Xisto com a lista dele', fim: true }
      ]
    },
    subida: {
      txt: [
        'A estrada para os Veraneios sobe entre ciprestes aparados e estátuas lavadas. As casas são brancas, de pérgula e varanda, e os jardins estão perfeitos. Às quatro da tarde, em cada sala de jantar, uma mesa posta com toalha, porcelana e chá fumegando, sem ninguém sentado. Os criados, de libré e touca, fazem reverência a {voces} e chamam todo mundo de patrão.',
        'A governanta-mor Clarisse Ribas recebe {voces} de pé, na escadaria da casa maior, com o molho de chaves de todas as outras no cinto. Ouve a história da lista sem mudar o rosto. — Os patrões não autorizam ninguém a sair. Os que estão corados ficam nas melhores camas, com flor na mesa. Os outros cuidam deles. É assim nesta casa há cinquenta anos.',
        'Atrás dela, uma criada de dezessete anos olha para a estrada de baixo, para o Lazareto, como quem olha o mar.'
      ],
      op: [
        { t: 'Convencer a governanta a mandar os trinta sãos descerem para o Lazareto', teste: { per: 'persuasao', cd: 14 }, ok: 'salvos', falha: 'recusa' },
        { t: 'Ler em voz alta uma carta dos patrões, inventada ali mesmo, mandando todos descerem', teste: { per: 'enganacao', cd: 13 }, ok: 'salvos', falha: 'recusa' },
        { t: 'Chamar os criados mais novos para descerem com {voces}, sem pedir licença', ir: 'jovens' }
      ]
    },
    salvos: {
      txt: [
        'Clarisse fica em silêncio por muito tempo. Depois tira do cinto uma chave pequena, a do portão branco do pé da colina, e a entrega à criada de dezessete anos. — Os sãos descem. Os corados ficam comigo. Alguém tem de servir o chá das quatro.',
        'Trinta criados descem a estrada em fila, de libré e touca, fazendo reverência a cada estátua por onde passam. Nenhum olha para trás. Lá em cima, às quatro em ponto, as janelas da casa maior se acendem. Uma só.'
      ],
      fx: [{ flag: 'l_contadoria_veraneios_salvos' }, { rep: 'povo', v: 2 }, { xp: 120 }, { log: 'Trinta criados sãos desceram dos Veraneios para o Lazareto. A governanta-mor ficou lá em cima com os corados.' }],
      op: [
        { t: 'Descer com eles até o Lazareto', fim: true },
        { t: 'Voltar à Contadoria e contar a Xisto que a conta mudou', fim: true }
      ]
    },
    recusa: {
      txt: [
        'Clarisse sorri pela primeira vez, um sorriso pequeno e educado. — O patrão é muito gentil. — E faz uma reverência que encerra a conversa. Os criados acompanham {voces} até o portão branco, com a mesma reverência, e o fecham por dentro.',
        'Ao descer, {voces} cruza{m} na estrada com o menino de recado da Contadoria, que sobe correndo com um papel dobrado em três.'
      ],
      op: [
        { t: 'Deixar o menino passar', fim: true },
        { t: 'Pedir ao menino o papel e rasgá-lo', fx: [{ flag: 'l_contadoria_lista_rasgada' }, { rep: 'ferro', v: -1 }], fim: true }
      ]
    },
    jovens: {
      txt: [
        'Os criados mais velhos se viram ao mesmo tempo, com o mesmo sorriso. Os mais novos hesitam. Seis deles largam as bandejas no chão, onde a porcelana se quebra com um barulho que as colinas não ouvem há anos, e correm para a estrada.',
        'A governanta-mor não grita. Manda os que ficaram recolherem os cacos e diz, para ninguém em especial: — Quem sai das colinas perde a proteção da Madrinha. — Os seis não diminuem o passo.'
      ],
      fx: [{ flag: 'l_contadoria_seis_fugiram' }, { rep: 'povo', v: 1 }, { xp: 80 }],
      op: [
        { t: 'Levar os seis até o Lazareto', fim: true },
        { t: 'Voltar para tentar convencer a governanta de novo', teste: { per: 'persuasao', cd: 15 }, ok: 'salvos', falha: 'recusa' }
      ]
    }
  }
});
C.chegada('m2_contadoria', { cena: 'l_contadoria', uma: 1 });
C.rumor({ reg: 'vale_putrido', txt: 'Na Contadoria, ao sul do Lazareto, os contadores de doentes passam a limpo a lista da semana para a capitã de Ferro. São recebidos com pão e cuspidos nas costas, e ninguém lá dentro mora sozinho.', descobre: 'm2_contadoria' });
