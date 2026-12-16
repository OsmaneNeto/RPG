/* Crônicas de Vaelmor — eventos e rumores, parte 6: Ermo Branco, Marés Cinzentas e Limiar. Prefixo e_. */
'use strict';
C.arquivo('eventos');

/* ======================================================================
   ERMO BRANCO (nível 4 a 7)
   ====================================================================== */

/* ---------- O jantar congelado ---------- */
C.evento({ id: 'e_ermo_jantar', reg: 'ermo_branco', p: 2, cena: 'e_ermo_jantar' });
C.cena('e_ermo_jantar', {
  t: 'O Jantar Congelado',
  nos: {
    ini: {
      txt: [
        'Uma casa de pedra no meio da neve, com fumaça saindo da chaminé. Dentro, uma família está sentada à mesa, congelada no meio do jantar: o pai com a colher a caminho da boca, a avó partindo o pão, a mãe olhando para a porta. Ao lado dela, uma cadeira pequena vazia, com o prato servido.',
        'O fogo da lareira está aceso e não esquenta nada. Na mesa, a comida está perfeita, congelada no ponto: pernil, pão, uma panela de sopa com crosta de gelo. Dá para uma semana.'
      ],
      op: [
        { t: 'Levar a comida da mesa', fx: [{ item: 'racao', q: 4 }], ir: 'frio' },
        { t: 'Procurar o que aconteceu com a casa', teste: { per: 'investigacao', cd: 14 }, ok: 'causa', falha: 'frio' },
        { t: 'Fechar a porta com cuidado e seguir', fim: true }
      ]
    },
    frio: {
      txt: ['Alguém mexe no que não devia. A família vira a cabeça, só a cabeça, devagar, com um barulho de gelo quebrando no pescoço. Da lareira sai um frio que apaga o próprio fogo, e três figuras pálidas se desprendem da parede, com as mesmas roupas dos que estão sentados.'],
      op: [
        { t: 'Lutar contra os mortos da casa', luta: { inim: [['espectro', 3]], ok: 'causa', fuga: 'neve' } },
        { t: 'Correr para a neve', ir: 'neve' }
      ]
    },
    causa: {
      txt: [
        'Na despensa, atrás de um saco de farinha, há um caderno de contas. A última linha diz: "Lenha do mês: não temos. Fogo de Último Fogo: negado. Não pagamos a vigia." A família foi deixada ao frio pelos vizinhos, por uma dívida de lenha.',
        'A cadeira pequena está vazia porque alguém, no fim, conseguiu levar a criança embora. Há pegadas pequenas, muito antigas, quase apagadas, indo para o sul.'
      ],
      fx: [{ xp: 50 }],
      op: [
        { t: 'Levar o resto da comida, já que ninguém mais vai comer', fx: [{ item: 'racao', q: 2 }], fim: true },
        { t: 'Deixar a mesa posta e acender a lareira de verdade, por eles', fx: [{ rep: 'povo', v: 1 }], fim: true }
      ]
    },
    neve: {
      txt: ['Lá fora, a neve não tem som. A porta se fecha sozinha, e pela janela dá para ver a família de novo à mesa, como se nada tivesse acontecido. A colher do pai está um pouco mais perto da boca.'],
      op: [
        { t: 'Voltar lá dentro e acabar com aquilo', luta: { inim: [['espectro', 3]], ok: 'causa', fuga: 'neve' } },
        { t: 'Seguir viagem sem olhar para a janela', fim: true }
      ]
    }
  }
});

/* ---------- Pegadas que começam do nada ---------- */
C.evento({ id: 'e_ermo_pegadas', reg: 'ermo_branco', p: 2, cena: 'e_ermo_pegadas' });
C.cena('e_ermo_pegadas', {
  t: 'Pegadas Que Começam do Nada',
  nos: {
    ini: {
      txt: [
        'Na neve lisa, sem marca nenhuma em volta, começam pegadas: pés descalços, de adulto, que surgem do nada no meio do campo branco e seguem para o norte em linha reta. Ao lado, gotas de sangue que não congelam.',
        'Mais longe, na mesma direção, uivos. Dois. Grandes.'
      ],
      op: [
        { t: 'Seguir as pegadas com cuidado', teste: { per: 'sobrevivencia', cd: 13 }, ok: 'cacador', falha: 'lobos' },
        { t: 'Seguir os uivos', ir: 'lobos' },
        { t: 'Ir na direção contrária', fim: true }
      ]
    },
    lobos: {
      txt: ['Os uivos estão perto demais. Dois lobos brancos, do tamanho de cavalos pequenos, saem da neve sem barulho, com a respiração em nuvens azuis que congelam o ar em volta.'],
      op: [
        { t: 'Lutar contra os lobos do inverno', luta: { inim: [['lobo_inverno', 2]], ok: 'cacador', fuga: 'cacador' } },
        { t: 'Correr pela neve funda', fx: [{ dano: '2d6', t: 'frio', em: 'aleatorio' }], ir: 'cacador' }
      ]
    },
    cacador: {
      txt: [
        'No fim de tudo, numa toca de neve, está um caçador de Último Fogo, nu da cintura para cima, com febre de frio, sorrindo. Tirou as botas e a camisa porque estava com calor. É assim que o frio mata: convence.',
        'No cinto ele tem a pele de um lobo branco e uma bolsa de carne seca.'
      ],
      op: [
        { t: 'Aquecer o caçador e levá-lo de volta para Último Fogo', fx: [{ rep: 'povo', v: 1 }, { xp: 50 }], fim: true },
        { t: 'Aquecer o caçador e dividir com ele a carne seca', fx: [{ item: 'racao' }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Pegar a carne seca e deixar o caçador dormir', fx: [{ item: 'racao', q: 3 }, { trevas: 1, em: 'escolher' }], fim: true }
      ]
    }
  }
});

/* ---------- O troll e o mamute ---------- */
C.evento({ id: 'e_ermo_troll', reg: 'ermo_branco', p: 1, se: { nivel: 5 }, cena: 'e_ermo_troll' });
C.cena('e_ermo_troll', {
  t: 'O Troll e o Mamute',
  nos: {
    ini: {
      txt: [
        'No meio da passagem entre dois morros, um troll do degelo come um mamute congelado há mil anos. Arranca pedaços com as mãos e mastiga com barulho de gelo e carne, e o mamute, de vez em quando, mexe a pata.',
        'A passagem é o único caminho pelo vale. Do outro lado, uma caravana de trenós espera, sem coragem de passar.'
      ],
      op: [
        { t: 'Lutar contra o troll', luta: { inim: [['troll', 1]], ok: 'passagem', fuga: 'volta' } },
        { t: 'Passar escondido enquanto ele come', teste: { per: 'furtividade', cd: 14, quem: 'grupo' }, ok: 'passagem', falha: 'acordado' },
        { t: 'Dar a volta pelo morro', fx: [{ dias: 1 }], fim: true }
      ]
    },
    acordado: {
      txt: ['O troll para de mastigar. Fareja o ar. Vira a cabeça devagar, com um pedaço de mamute pendurado na boca, e sorri.'],
      op: [
        { t: 'Lutar', luta: { inim: [['troll', 1]], ok: 'passagem', fuga: 'volta' } },
        { t: 'Correr de volta pela neve', ir: 'volta' }
      ]
    },
    passagem: {
      txt: ['Do outro lado, os condutores da caravana recebem o grupo com espanto e cerveja quente. Levam peles e óleo de baleia para o sul e pagam bem por escolta. — Fogo — diz o chefe, apontando o troll. — Troll só morre com fogo. O resto ele esquece.'],
      fx: [{ ouro: 20 }, { item: 'racao', q: 2 }],
      op: [
        { t: 'Acompanhar a caravana por um trecho', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Beber a cerveja e seguir sozinhos', fx: [{ cura: '1d8', em: 'todos' }], fim: true }
      ]
    },
    volta: {
      txt: ['O troll não persegue longe: tem comida demais para largar. Mas a passagem continua fechada, e a volta pelo morro custa um dia inteiro de neve até o joelho.'],
      fx: [{ dias: 1 }, { dano: '1d6', t: 'frio', em: 'todos' }],
      op: [
        { t: 'Voltar à passagem com fogo e raiva', luta: { inim: [['troll', 1]], ok: 'passagem', fuga: 'volta' } },
        { t: 'Seguir pelo morro, de dentes cerrados', fim: true }
      ]
    }
  }
});

/* ---------- Os que deixaram o fogo apagar ---------- */
C.evento({ id: 'e_ermo_exilados', reg: 'ermo_branco', p: 2, cena: 'e_ermo_exilados' });
C.cena('e_ermo_exilados', {
  t: 'Os Que Deixaram o Fogo Apagar',
  nos: {
    ini: {
      txt: [
        'Na estrada de Último Fogo, uma família anda para o norte, para longe da aldeia, sem casacos: um homem, uma mulher e um rapaz. Deixaram o fogo comunitário apagar na noite de vigia deles. A lei é antiga: quem deixa apagar é dado ao frio.',
        '— Ele dormiu — diz a mulher, apontando o rapaz. — Tem catorze anos. Dormiu. — O rapaz não levanta os olhos da neve.',
        'Atrás deles, a distância, quatro lobos atrozes acompanham sem pressa.'
      ],
      op: [
        { t: 'Dar casacos e comida à família (2 rações)', se: { item: 'racao' }, mostrar: 'Sem comida para dar.', fx: [{ tira: 'racao', q: 2 }, { rep: 'povo', v: 1 }], ir: 'lobos' },
        { t: 'Levar a família junto', ir: 'lobos' },
        { t: 'Seguir: é a lei de Último Fogo', fim: true }
      ]
    },
    lobos: {
      txt: ['Os lobos perdem a paciência quando o grupo para. Vêm em leque, os quatro, rosnando baixo.'],
      op: [
        { t: 'Lutar contra os lobos', luta: { inim: [['lobo_atroz', 4]], ok: 'abrigo', fuga: 'neve' } },
        { t: 'Correr e deixar a família para trás', ir: 'neve' }
      ]
    },
    abrigo: {
      txt: [
        'Com os lobos mortos, há carne e pele para uma semana. O homem esfola os bichos com a faca do rapaz, sem dizer nada, e faz casacos grosseiros para os três.',
        'Eles não podem voltar para Último Fogo. Vão tentar o sul, ou nada. — Obrigado pelo inverno a mais — diz a mulher.'
      ],
      fx: [{ item: 'racao', q: 3 }, { rep: 'povo', v: 1 }, { xp: 50 }],
      op: [
        { t: 'Indicar o caminho mais seguro para o sul', fim: true },
        { t: 'Voltar a Último Fogo e falar com os anciãos sobre a lei', fx: [{ rep: 'povo', v: 1 }, { log: 'Em Último Fogo, quem deixa o fogo apagar é dado ao frio. Uma família de três foi exilada porque um rapaz de catorze anos dormiu.' }], fim: true }
      ]
    },
    neve: {
      txt: ['O grupo recua. A família não tem para onde recuar. Os lobos não perseguem quem foge: já têm o que queriam. Por muito tempo, ninguém olha para trás.'],
      op: [
        { t: 'Voltar e lutar, tarde demais ou não', luta: { inim: [['lobo_atroz', 4]], ok: 'abrigo', fuga: 'neve' } },
        { t: 'Seguir viagem', fx: [{ trevas: 1, em: 'lider' }], fim: true }
      ]
    }
  }
});

/* ---------- A guarnição que ainda guarda ---------- */
C.evento({ id: 'e_ermo_guarnicao', reg: 'ermo_branco', p: 1, se: { nivel: 5 }, cena: 'e_ermo_guarnicao' });
C.cena('e_ermo_guarnicao', {
  t: 'A Guarnição Que Ainda Guarda',
  nos: {
    ini: {
      txt: [
        'Num posto de pedra na estrada, dois soldados de Ferro montam guarda. Estão congelados há anos, de pé, com gelo nos olhos e a barba branca de geada. Quando o grupo chega perto, as cabeças viram ao mesmo tempo.',
        '— Senha — diz um deles, com voz de vento entrando por fresta. — Sem senha, ninguém passa. Ordem do comandante.',
        'O comandante, se é ele, está sentado dentro do posto, com uma carta na mão e a cabeça na mesa.'
      ],
      op: [
        { t: '[Soldado de Durnhal] Dar a senha antiga das guarnições do norte', se: { antecedente: 'soldado' }, ir: 'carta' },
        { t: 'Inventar uma senha', teste: { per: 'enganacao', cd: 15 }, ok: 'carta', falha: 'guarda' },
        { t: 'Passar à força', luta: { inim: [['sepulcral', 2]], ok: 'carta', fuga: 'desvio' } },
        { t: 'Dar a volta pelo campo de neve', ir: 'desvio' }
      ]
    },
    guarda: {
      txt: ['— Senha errada — diz o soldado, e desembainha a espada com um estalo de gelo. O outro faz o mesmo. Movem-se como homens vivos: treinados, sem pressa, sem medo.'],
      op: [
        { t: 'Lutar', luta: { inim: [['sepulcral', 2]], ok: 'carta', fuga: 'desvio' } },
        { t: 'Recuar para a neve', ir: 'desvio' }
      ]
    },
    carta: {
      txt: [
        'Os soldados voltam à posição de sentido, ou caem e não levantam mais. Dentro do posto, a carta na mão do comandante é uma ordem de Ferrumgard: "Mantenham a posição. Reforços na primavera." A data é de quarenta anos atrás.',
        'Na gaveta há o soldo que ninguém recebeu e uma garrafa de aguardente ainda boa, porque aguardente não congela.'
      ],
      fx: [{ ouro: 25 }, { xp: 50 }],
      op: [
        { t: 'Beber à saúde da guarnição', fx: [{ cura: '1d8', em: 'todos' }], fim: true },
        { t: 'Escrever embaixo da ordem: reforços não vêm, dispensados', fx: [{ log: 'Uma guarnição congelada no Ermo Branco guardou a estrada por quarenta anos, esperando reforços da primavera.' }], fim: true }
      ]
    },
    desvio: {
      txt: ['A volta pelo campo de neve é longa e funda. Os dois guardas continuam olhando, sem piscar, até o grupo sumir. Mais tarde, outro viajante vai ouvir a mesma pergunta.'],
      fx: [{ dano: '1d6', t: 'frio', em: 'todos' }],
      op: [
        { t: 'Voltar ao posto e passar de qualquer jeito', luta: { inim: [['sepulcral', 2]], ok: 'carta', fuga: 'desvio' } },
        { t: 'Seguir viagem', fim: true }
      ]
    }
  }
});

/* ---------- Mundo: o inverno destruído ---------- */
C.evento({ id: 'e_ermo_degelo', reg: 'ermo_branco', p: 3, se: { aspecto: 'inverno', v: 'destruido' }, cena: 'e_ermo_degelo' });
C.cena('e_ermo_degelo', {
  t: 'O Degelo',
  nos: {
    ini: {
      txt: [
        'O Ermo Branco está derretendo. A neve virou lama até a canela, os rios do norte transbordam, e o gelo dos lagos racha com barulho de trovão. Pela primeira vez em séculos a terra aparece: preta, molhada, cheia de coisas que o frio guardava.',
        'As aldeias congeladas no meio do jantar estão degelando. Numa delas, um velho que passou duzentos anos com a colher na mão termina o gesto, engole a sopa e pergunta onde está todo mundo.',
        'Nas outras casas, nem todo mundo acorda do jeito certo.'
      ],
      op: [
        { t: 'Sentar com o velho e explicar o que aconteceu', ir: 'velho' },
        { t: 'Ir de casa em casa ver quem acordou', ir: 'casas' },
        { t: 'Seguir viagem pela lama', fim: true }
      ]
    },
    velho: {
      txt: [
        'O velho da colher escuta tudo, educado. Duzentos anos. A mulher dele está sentada ao lado, ainda de olhos abertos. Ele espera um tempo para ver se ela também acorda.',
        'Ela não acorda. Ele pega a mão dela, mole e fria, e fica ali, sentado, terminando a sopa.'
      ],
      fx: [{ xp: 50 }],
      op: [
        { t: 'Ficar com ele até o fim da sopa', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Deixar comida e lenha para o velho', se: { item: 'racao' }, fx: [{ tira: 'racao' }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Dizer que ele pode seguir com o grupo, se quiser', fim: true }
      ]
    },
    casas: {
      txt: ['Na maior casa da aldeia, a família não acorda: levanta. Duzentos anos de frio deixaram os mortos com a carne dura e a memória inteira, e eles lembram de quem os deixou congelar. Duas figuras de olhos brancos saem pela porta com as espadas que estavam penduradas na parede.'],
      op: [
        { t: 'Lutar contra os mortos degelados', luta: { inim: [['sepulcral', 2]], ok: 'despensa', fuga: 'velho' } },
        { t: 'Sair correndo para a casa do velho', ir: 'velho' }
      ]
    },
    despensa: {
      txt: [
        'Os dois mortos caem na lama e se desfazem como neve suja. Na parede da casa há marcas de unha, de dentro para fora, de duzentos anos atrás. Nem todos ficaram quietos esperando o frio.',
        'Na despensa, a comida ainda está boa: o frio guardou tudo.'
      ],
      fx: [{ item: 'racao', q: 3 }, { ouro: 10 }],
      op: [
        { t: 'Levar a comida e enterrar os mortos', fx: [{ rep: 'igreja', v: 1 }, { dias: 0.5 }], fim: true },
        { t: 'Levar a comida e queimar a casa', fim: true }
      ]
    }
  }
});

/* ---------- Rumores do Ermo Branco ---------- */
C.rumor({ reg: 'ermo_branco', txt: 'Em Último Fogo, cada família vigia a fogueira um dia por mês. A família que deixou apagar da última vez foi dada ao frio. Os vizinhos ainda põem um prato para eles do lado de fora da porta.' });
C.rumor({ reg: 'ermo_branco', txt: 'Há um lago ao norte onde, sob o gelo, há rostos olhando para cima. Os caçadores dizem que, se alguém deitar no gelo e ficar quieto, um deles pisca.' });
C.rumor({ reg: 'ermo_branco', txt: 'A guarnição da Torre de Vigia do Norte foi encontrada em posição de sentido, congelada. Ferrumgard mandou outra guarnição. Ela também está em posição de sentido.' });
C.rumor({ reg: 'ermo_branco', txt: 'No Ermo Branco, quem morre de frio não apodrece. Os caçadores usam os mortos como marcos de estrada, de pé na neve, com o braço apontando o caminho.' });
C.rumor({ reg: 'ermo_branco', txt: 'Um mercador do sul quis vender lenha em Último Fogo pelo triplo do preço. Os aldeões pagaram, esperaram ele dormir e o jogaram na fogueira. Dizem que a gordura rendeu mais que a lenha.' });

/* ======================================================================
   MARÉS CINZENTAS (nível 5 a 10) — no navio e nas ilhas
   ====================================================================== */

/* ---------- A mão no casco ---------- */
C.evento({ id: 'e_mares_casco', reg: 'mares_cinzentas', p: 2, uma: true, cena: 'e_mares_casco' });
C.cena('e_mares_casco', {
  t: 'A Mão no Casco',
  nos: {
    ini: {
      txt: [
        'No meio da travessia, uma batida no casco. Depois outra, do outro lado. Depois muitas, como chuva grossa vindo de baixo. O imediato fica branco e manda todo mundo pegar arpão.',
        'Mãos pálidas aparecem na amurada, depois braços, depois rostos inchados de água, com algas no cabelo. Os afogados sobem a bordo pingando, devagar, como quem volta para casa.'
      ],
      op: [
        { t: 'Defender o convés', luta: { inim: [['afogado', 3]], ok: 'conves', fuga: 'porao' } },
        { t: 'Ajudar a tripulação a despejar óleo fervendo pela amurada', teste: { per: 'atletismo', cd: 14, quem: 'grupo' }, ok: 'conves', falha: 'porao' },
        { t: 'Descer para o porão e trancar a escotilha', ir: 'porao' }
      ]
    },
    conves: {
      txt: [
        'O último afogado cai no mar de costas, sem barulho. O convés está cheio de água, de algas e das coisas que os mortos trouxeram de baixo: um anel, uma bota pequena, uma concha grande.',
        'O imediato pega a concha, encosta no ouvido e larga depressa. — Fica para quem quiser — diz. — Eu não quero ouvir o que ela diz.'
      ],
      fx: [{ xp: 50 }],
      op: [
        { t: 'Guardar a concha', fx: [{ item: 'e_concha_ouvido' }], fim: true },
        { t: 'Devolver a concha e a bota ao mar', fx: [{ rep: 'veu', v: 1 }], fim: true }
      ]
    },
    porao: {
      txt: ['No porão, a água entra pelas frestas. Lá em cima, os passos dos mortos andam pelo convés a noite inteira, de um lado para o outro, procurando alguma coisa. De madrugada, param. Quando a escotilha abre, falta um marinheiro e falta parte da carga.'],
      fx: [{ tira: 'racao', q: 2 }],
      op: [
        { t: 'Subir e ajudar a limpar o convés', fim: true },
        { t: 'Perguntar à tripulação quem era o marinheiro', fx: [{ log: 'Os afogados das Marés sobem a bordo à noite procurando alguma coisa. Levam quem não se tranca.' }], fim: true }
      ]
    }
  }
});

/* ---------- As redes cortadas ---------- */
C.evento({ id: 'e_mares_redes', reg: 'mares_cinzentas', p: 2, cena: 'e_mares_redes' });
C.cena('e_mares_redes', {
  t: 'As Redes Cortadas',
  nos: {
    ini: {
      txt: [
        'Um barco de pesca pequeno balança à deriva, com as redes cortadas e o mastro quebrado. Três pescadores acenam desesperados. Em volta, a água ferve de barbatanas: homens-peixe de dentes de agulha, com lanças de osso, cercando o barco.',
        '— Queriam as redes — grita um pescador. — Dissemos que levassem. Agora querem a gente também.'
      ],
      op: [
        { t: 'Lutar contra os homens-peixe', luta: { inim: [['sahuagin', 5]], ok: 'pescadores', fuga: 'deriva' } },
        { t: 'Passar rente ao barco e lançar cordas', teste: { per: 'atletismo', cd: 14 }, ok: 'pescadores', falha: 'deriva' },
        { t: 'Seguir viagem', fim: true }
      ]
    },
    pescadores: {
      txt: [
        'Os pescadores sobem a bordo encharcados, contando os dedos. Vêm de uma ilha ao norte da ilha do farol, onde os sinos não têm badalo: ninguém toca sino lá, por medo da seita que espera o último. — A gente marca as horas batendo panela — diz o mais velho, e ri sem graça.',
        'Como pagamento, dão o que salvaram: um cesto de peixe seco e o caminho de casa.'
      ],
      fx: [{ item: 'racao', q: 3 }, { descobre: 'ilha_sinos' }, { xp: 50 }],
      op: [
        { t: 'Levar os pescadores até perto da ilha deles', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Deixá-los no próximo porto', fim: true }
      ]
    },
    deriva: {
      txt: ['As cordas não chegam, ou chegam tarde. O barco de pesca vira devagar, puxado por baixo, e o mar fica calmo de novo, calmo demais, com três chapéus boiando.'],
      fx: [{ rep: 'povo', v: -1 }],
      op: [
        { t: 'Mergulhar atrás deles, com a faca nos dentes', luta: { inim: [['sahuagin', 5]], ok: 'pescadores', fuga: 'deriva' } },
        { t: 'Seguir viagem em silêncio', fim: true }
      ]
    }
  }
});

/* ---------- O canto das harpias ---------- */
C.evento({ id: 'e_mares_harpias', reg: 'mares_cinzentas', p: 2, cena: 'e_mares_harpias' });
C.cena('e_mares_harpias', {
  t: 'O Canto do Rochedo',
  nos: {
    ini: {
      txt: [
        'Num rochedo no meio do mar, mulheres de asas cinzentas cantam. Cada um a bordo ouve uma voz diferente: a da mãe, a de um filho, a de alguém que prometeu esperar. O timoneiro já virou o leme para o rochedo, sorrindo, com lágrimas no rosto.',
        'Os marinheiros velhos enchem os ouvidos de cera. Os novos se jogam no mar.'
      ],
      op: [
        { t: 'Resistir ao canto e arrancar o timoneiro do leme', teste: { sv: 'sab', cd: 14, quem: 'todos' }, ok: 'leme', falha: 'rochedo', falhaFx: [{ dano: '1d6', t: 'psi' }] },
        { t: 'Atirar nas harpias', luta: { inim: [['harpia', 3]], ok: 'leme', fuga: 'avaria' } },
        { t: 'Tapar os ouvidos e se amarrar ao mastro', ir: 'rochedo' }
      ]
    },
    leme: {
      txt: [
        'O navio vira para longe do rochedo no último instante, raspando o casco nas pedras. O canto fica para trás, mais triste, depois raivoso, depois nada.',
        'Dois marinheiros novos não voltaram do mar. O timoneiro chora por horas e não sabe dizer de quem era a voz.'
      ],
      fx: [{ xp: 100 }],
      op: [
        { t: 'Sentar com o timoneiro', fim: true },
        { t: 'Aprender com os velhos a fazer tampão de cera', fx: [{ log: 'As harpias das Marés cantam com a voz de quem se perdeu. Os marinheiros velhos usam cera nos ouvidos.' }], fim: true }
      ]
    },
    rochedo: {
      txt: ['O navio bate no rochedo com um grito de madeira. As harpias descem sobre o convés, arranhando, puxando gente pelo cabelo para o mar, cantando o tempo todo, mesmo de boca cheia.'],
      fx: [{ dano: '1d8', t: 'cort', em: 'aleatorio' }],
      op: [
        { t: 'Lutar no convés', luta: { inim: [['harpia', 3]], ok: 'leme', fuga: 'avaria' } },
        { t: 'Cortar as cordas do bote e fugir nele', ir: 'avaria' }
      ]
    },
    avaria: {
      txt: ['O navio se arrasta para longe do rochedo com o casco aberto e gente faltando. O capitão manda jogar carga fora para não afundar. O canto ainda se ouve por uma hora, cada vez mais longe.'],
      fx: [{ tira: 'racao', q: 2 }],
      op: [
        { t: 'Ajudar a tirar água do porão a noite toda', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Ficar na amurada ouvindo o canto até ele sumir', fx: [{ cond: 'amedrontado', em: 'aleatorio' }], fim: true }
      ]
    }
  }
});

/* ---------- A pedra furada ---------- */
C.evento({ id: 'e_mares_pedra', reg: 'mares_cinzentas', p: 2, se: [{ semFlag: 'imp_veu_morto' }, { nivel: 6 }], cena: 'e_mares_pedra' });
C.cena('e_mares_pedra', {
  t: 'A Pedra Furada',
  nos: {
    ini: {
      txt: [
        'De madrugada, um bote pequeno cruza a frente do navio. Um pescador rema com força. No fundo do bote, embrulhada numa rede, dorme uma menina de uns seis anos. Amarrada ao bote vai uma pedra furada, com a corda cortada.',
        'Atrás dele, na névoa, aparece outra embarcação: preta, de coral, sem remos, deslizando sozinha. Na proa, figuras de armadura escorrendo água. É lua nova. O Tributo das Marés não se atrasa.',
        'O pescador olha para o navio e pede, sem voz, só com a boca.'
      ],
      op: [
        { t: 'Puxar o bote para bordo e mentir para o navio de coral', teste: { per: 'enganacao', cd: 15 }, ok: 'escondidos', falha: 'coral' },
        { t: 'Enfrentar o navio de coral', luta: { inim: [['afogado_real', 1], ['afogado', 2]], ok: 'escondidos', fuga: 'coral', titulo: 'Os cobradores do Tributo' } },
        { t: 'Apontar o bote para o navio de coral', fx: [{ trevas: 2, em: 'escolher' }, { rep: 'veu', v: 2 }], ir: 'coral' },
        { t: 'Deixar o bote passar e não se meter', ir: 'coral' }
      ]
    },
    escondidos: {
      txt: [
        'O navio de coral passa ao lado, tão perto que se ouve a água escorrendo das armaduras, e some na névoa. Ou afunda, e não sobe mais. No porão, o pescador abraça a filha e não solta.',
        'Ele sabe o que fez. Na próxima lua nova, a ilha dele vai ter que dar outra criança no lugar. Ele sabe disso também, e não solta a filha.'
      ],
      fx: [{ rep: 'veu', v: -2 }, { rep: 'povo', v: 1 }, { xp: 150 }],
      op: [
        { t: 'Levar os dois para bem longe das ilhas', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Perguntar ao pescador de quem vai ser a próxima criança', fx: [{ log: 'Um pescador das Marés salvou a filha do Tributo. Na lua seguinte, a ilha dele deu outra criança no lugar.' }], fim: true }
      ]
    },
    coral: {
      txt: [
        'O navio de coral encosta no bote sem barulho. Mãos de armadura levantam a rede com a menina dentro, com cuidado, quase com carinho. O pescador não briga. Senta no fundo do bote e olha a água.',
        'A pedra furada sobe para o navio de coral com uma corda nova.'
      ],
      op: [
        { t: 'Jogar uma corda para o pescador', fim: true },
        { t: 'Desviar os olhos até a névoa fechar', fim: true }
      ]
    }
  }
});

/* ---------- O náufrago de coral ---------- */
C.evento({ id: 'e_mares_naufrago', reg: 'mares_cinzentas', p: 2, uma: true, cena: 'e_mares_naufrago' });
C.cena('e_mares_naufrago', {
  t: 'O Náufrago de Coral',
  nos: {
    ini: {
      txt: [
        'Um homem boia agarrado a um pedaço de mastro, com coral crescendo nos braços como pele nova. Está vivo. Puxado para bordo, vomita água preta e começa a falar sem parar de um recife a oeste da ilha do farol, onde o coral tem forma de dedos.',
        '— Os dedos seguram — diz. — Seguram os navios afundados, seguram os anéis, seguram as crianças da pedra. Eu peguei um anel. Eles me seguraram também.',
        'No dedo dele há um anel de ouro com o brasão de alguma casa nobre. O coral já cobre metade do anel.'
      ],
      fx: [{ descobre: 'recife_afogados' }],
      op: [
        { t: 'Arrancar o coral dos braços dele', teste: { per: 'medicina', cd: 14 }, ok: 'salvo', falha: 'estatua' },
        { t: 'Tirar o anel do dedo dele', teste: { per: 'prestidigitacao', cd: 13 }, ok: 'anel', falha: 'estatua' },
        { t: 'Jogá-lo de volta no mar antes que o coral pegue o navio', fx: [{ trevas: 1, em: 'escolher' }], fim: true }
      ]
    },
    salvo: {
      txt: [
        'O coral sai em lascas, com sangue e pedacinhos de pele. O homem grita até desmaiar. Quando acorda, consegue mexer os dedos. Chama-se Elmo e jura que não volta ao mar.',
        'Antes de desembarcar, desenha num pedaço de lona o caminho do recife. Para quem for louco, diz.'
      ],
      fx: [{ xp: 100 }, { rep: 'povo', v: 1 }],
      op: [
        { t: 'Guardar o desenho e o nome de Elmo', fim: true },
        { t: 'Pedir o anel como pagamento', fx: [{ ouro: 30 }, { trevas: 1, em: 'escolher' }], fim: true }
      ]
    },
    anel: {
      txt: [
        'O anel sai, e o coral vem junto, arrancando a pele do dedo como uma luva. O homem nem sente: já olha para o oeste, sorrindo, querendo voltar. À noite, pula no mar e nada para o recife, e ninguém consegue segurar.',
        'O anel é de ouro, pesado, com um brasão que ninguém a bordo reconhece.'
      ],
      fx: [{ ouro: 30 }],
      op: [
        { t: 'Guardar o anel e esquecer o homem', fim: true },
        { t: 'Jogar o anel no mar atrás dele', fx: [{ ouro: -30 }, { rep: 'veu', v: 1 }], fim: true }
      ]
    },
    estatua: {
      txt: ['O coral não quer sair. Cresce. Em uma hora cobre os ombros do homem; em duas, o pescoço. Ele para de falar no meio de uma frase sobre o recife, de olhos abertos, e fica no convés como uma estátua de dedos. De madrugada, a tripulação o devolve ao mar, rezando baixo.'],
      op: [
        { t: 'Rezar com a tripulação', fx: [{ rep: 'igreja', v: 1 }], fim: true },
        { t: 'Lavar as mãos com sal, por garantia', fim: true }
      ]
    }
  }
});

/* ---------- Mundo: a Imperatriz Afogada morta ---------- */
C.evento({ id: 'e_mares_andam', reg: 'mares_cinzentas', p: 3, se: { imp: 'veu', v: 'morto' }, cena: 'e_mares_andam' });
C.cena('e_mares_andam', {
  t: 'Os Que Andam sobre a Água',
  nos: {
    ini: {
      txt: [
        'Desde que a Imperatriz Afogada caiu, o mar não segura mais os mortos. À noite eles andam por cima da água, de pé, descalços, aos milhares, voltando para as ilhas onde nasceram. As ondas não os molham. Os vivos trancam as portas e não dormem.',
        'Uma fila passa ao lado do navio. Uma mulher pálida para, olha para o convés e chama um nome. Um dos marinheiros responde. É a mãe dele. Ela estende a mão.'
      ],
      op: [
        { t: 'Segurar o marinheiro a bordo', teste: { per: 'atletismo', cd: 14 }, ok: 'segurado', falha: 'agua' },
        { t: 'Afastar os mortos com fogo e aço', luta: { inim: [['espectro', 2]], ok: 'segurado', fuga: 'agua' } },
        { t: 'Deixar que ele vá', ir: 'agua' }
      ]
    },
    segurado: {
      txt: [
        'O marinheiro briga, chora, morde, e depois desiste, de joelhos no convés. A mulher pálida espera um tempo na água, de mão estendida, e depois segue com a fila, sem raiva, sem pressa. Amanhã vai estar na ilha. Vai bater na porta.',
        'Ninguém a bordo sabe se isso é um milagre ou o fim do mundo. Talvez as duas coisas.'
      ],
      fx: [{ xp: 100 }],
      op: [
        { t: 'Ficar de vigia até o amanhecer', fim: true },
        { t: 'Perguntar ao marinheiro o nome da mãe', fx: [{ log: 'Desde que o Véu se rasgou, os mortos das Marés andam sobre a água de volta para casa e batem nas portas.' }], fim: true }
      ]
    },
    agua: {
      txt: [
        'O marinheiro pula a amurada e não afunda. Anda sobre a água de mãos dadas com a mãe, primeiro devagar, depois no passo da fila. No meio dos mortos, olha para trás uma vez e acena, feliz.',
        'De manhã, a tripulação jura que ele afundou. Ninguém quer falar do aceno.'
      ],
      op: [
        { t: 'Acenar de volta', fim: true },
        { t: 'Rezar por ele, se ainda houver para onde ir', fx: [{ rep: 'igreja', v: 1 }], fim: true }
      ]
    }
  }
});

/* ---------- Rumores das Marés Cinzentas ---------- */
C.rumor({ reg: 'mares_cinzentas', txt: 'A oeste da ilha do farol há um recife que cresceu em forma de dedos, por cima dos navios afundados e das crianças do Tributo. Os mergulhadores voltam de lá com anéis e com pesadelos.', descobre: 'recife_afogados' });
C.rumor({ reg: 'mares_cinzentas', txt: 'Numa ilha ao norte, todos os sinos tiveram o badalo arrancado, por medo da seita que espera o último sino. Os pescadores de lá marcam as horas batendo panela.', descobre: 'ilha_sinos' });
C.rumor({ reg: 'mares_cinzentas', txt: 'Na lua nova, os pescadores que têm filhos pequenos dormem no barco, longe da praia. Não adianta. Os cobradores do Tributo sabem contar.' });
C.rumor({ reg: 'mares_cinzentas', txt: 'A Imperatriz Afogada governa sentada num trono com água até o pescoço. Dizem que nunca saiu dele, nem para dormir, e que a água em volta dela é sempre morna.' });
C.rumor({ reg: 'mares_cinzentas', txt: 'As harpias das Marés cantam com a voz de quem você perdeu. Os marinheiros velhos enchem os ouvidos de cera. Os novos acham que é lenda até ouvirem a mãe chamando.' });

/* ======================================================================
   O LIMIAR (nível 8 a 10) — só depois que o Limiar se abre
   ====================================================================== */

/* ---------- O nome que falta ---------- */
C.evento({ id: 'e_limiar_nomes', reg: 'limiar', p: 2, se: { flag: 'limiar_aberto' }, cena: 'e_limiar_nomes' });
C.cena('e_limiar_nomes', {
  t: 'O Nome Que Falta',
  nos: {
    ini: {
      txt: [
        'As cores desbotam a cada passo. Num momento qualquer, no meio de uma frase, um nome some. Primeiro o de quem vai na frente. Depois o de quem vai atrás. Fica um buraco liso no lugar, como de dente que caiu.',
        'Ninguém esqueceu o rosto, a voz, o jeito de andar. Só o nome. E o nome é o que segura o resto.'
      ],
      op: [
        { t: 'Dizer os nomes uns dos outros em voz alta, sem parar', teste: { sv: 'int', cd: 15, quem: 'todos' }, ok: 'nomes', falha: 'buraco', falhaFx: [{ cond: 'esquecido' }] },
        { t: 'Escrever o próprio nome na pele, com a ponta da faca', fx: [{ dano: '1d4', t: 'cort', em: 'todos' }], ir: 'nomes' },
        { t: 'Seguir em frente assim mesmo, com o buraco no lugar', ir: 'buraco' }
      ]
    },
    nomes: {
      txt: ['Os nomes voltam um por um, devagar, como gente voltando de uma viagem longa. Quem escreveu na pele sente arder o tempo todo. É bom. Dói onde precisa.'],
      fx: [{ xp: 200 }],
      op: [
        { t: 'Combinar uma palavra secreta para quando os nomes sumirem de novo', fx: [{ cond: 'inspirado', em: 'todos' }], fim: true },
        { t: 'Seguir com os nomes na boca', fim: true }
      ]
    },
    buraco: {
      txt: ['Durante horas, o grupo anda sem nomes. Não é tão ruim, e isso é o pior. Quando os nomes voltam, ao entardecer, alguns voltam tortos, com uma letra trocada, e ninguém tem certeza de qual era o certo.'],
      fx: [{ dano: '2d6', t: 'psi', em: 'todos' }],
      op: [
        { t: 'Repetir os nomes até doer a garganta', fim: true },
        { t: 'Rir do nome torto de alguém, porque rir ainda é possível', fx: [{ cond: 'inspirado', em: 'todos' }], fim: true }
      ]
    }
  }
});

/* ---------- Os que levam ossos ---------- */
C.evento({ id: 'e_limiar_ossos_casa', reg: 'limiar', p: 2, se: { flag: 'limiar_aberto' }, cena: 'e_limiar_ossos_casa' });
C.cena('e_limiar_ossos_casa', {
  t: 'Os Que Levam Ossos',
  nos: {
    ini: {
      txt: [
        'Uma procissão de peregrinos segue para a torre de ossos no centro da cratera. Cada um carrega um osso embrulhado em pano: um fêmur, uma costela, um maxilar. Ossos de casa, para acrescentar à torre. Cantam baixo, felizes.',
        'À frente vão três sineiros de capuz cinzento e um mago de manto preto que lê em voz alta de um livro aberto. Os peregrinos que cansam são deixados na beira da estrada, sentados, sorrindo, esperando o fim.'
      ],
      op: [
        { t: 'Atacar os que guiam a procissão', luta: { inim: [['sineiro', 3], ['mago_inimigo', 1]], ok: 'livres', fuga: 'torre' } },
        { t: 'Convencer os peregrinos cansados a voltar', teste: { per: 'persuasao', cd: 16 }, ok: 'volta', falha: 'torre' },
        { t: 'Deixar a procissão passar', ir: 'torre' }
      ]
    },
    livres: {
      txt: [
        'Os sineiros caem e o livro do mago se fecha sozinho. Os peregrinos param, confusos, segurando os ossos, e por um momento lembram de onde vieram. Uns choram. Outros recolhem também os ossos dos sineiros e seguem para a torre assim mesmo.',
        'Nem todo mundo quer ser salvo do fim.'
      ],
      fx: [{ xp: 100 }, { rep: 'sino', v: -1 }],
      op: [
        { t: 'Deixar ir quem quiser ir', fim: true },
        { t: 'Pegar o livro do mago', fx: [{ ouro: 30 }, { log: 'O livro dos guias do Limiar repete a mesma frase em todas as páginas, até ela soar como sino.' }], fim: true }
      ]
    },
    volta: {
      txt: ['Alguns dos cansados escutam. Levantam devagar e começam a andar de volta, para fora da cratera, levando os ossos de casa no colo, como quem leva um filho que adormeceu.'],
      fx: [{ rep: 'povo', v: 1 }, { xp: 100 }],
      op: [
        { t: 'Acompanhar os que voltam até a borda', fx: [{ dias: 0.5 }], fim: true },
        { t: 'Seguir para dentro da cratera', fim: true }
      ]
    },
    torre: {
      txt: ['A procissão segue. Ninguém olha para trás. Ao longe, a torre de ossos parece um pouco mais alta do que de manhã.'],
      op: [
        { t: 'Ir atrás da procissão', luta: { inim: [['sineiro', 3], ['mago_inimigo', 1]], ok: 'livres', fuga: 'torre' } },
        { t: 'Deixar que sigam', fim: true }
      ]
    }
  }
});

/* ---------- O que a torre deixou cair ---------- */
C.evento({ id: 'e_limiar_pilha', reg: 'limiar', p: 2, uma: true, se: { flag: 'limiar_aberto' }, cena: 'e_limiar_pilha' });
C.cena('e_limiar_pilha', {
  t: 'O Que a Torre Deixou Cair',
  nos: {
    ini: {
      txt: [
        'Um monte de ossos desmoronou da torre e ficou na estrada: ossos de quem tentou subir antes, ainda com pedaços de armadura, de anéis, de amuletos de todas as fés. Alguns ainda se mexem, como dedos procurando uma corda.',
        'Da pilha, três figuras se levantam devagar, juntando ossos de gente diferente num corpo só. Têm espadas. Têm o olhar de soldado que jurou e não lembra mais o quê.'
      ],
      op: [
        { t: 'Lutar contra os mortos da pilha', luta: { inim: [['sepulcral', 3]], ok: 'pilha', fuga: 'longe' } },
        { t: 'Passar pela pilha sem tocar em nada', teste: { per: 'furtividade', cd: 16, quem: 'grupo' }, ok: 'longe', falha: 'cerco' },
        { t: 'Dar meia-volta', fim: true }
      ]
    },
    cerco: {
      txt: ['Um osso estala debaixo de uma bota. As três figuras viram ao mesmo tempo.'],
      op: [
        { t: 'Lutar', luta: { inim: [['sepulcral', 3]], ok: 'pilha', fuga: 'longe' } },
        { t: 'Correr', ir: 'longe' }
      ]
    },
    pilha: {
      txt: ['Os mortos de muitos corpos se desfazem de novo em ossos soltos. Na pilha, entre costelas, há o que os que subiram antes levaram: moedas de reinos que não existem mais, um amuleto de prata em forma de sino rachado, uma lanterna de latão sem vidro que ainda brilha por dentro.'],
      fx: [{ ouro: 50 }],
      op: [
        { t: 'Levar a lanterna sem vidro', fx: [{ item: 'lanterna_almas' }], fim: true },
        { t: 'Levar só as moedas e deixar o resto aos mortos', fim: true },
        { t: 'Devolver tudo à pilha, até as moedas', fx: [{ ouro: -50 }, { rep: 'igreja', v: 1 }], fim: true }
      ]
    },
    longe: {
      txt: ['A pilha fica para trás, estalando. Por um bom tempo, dá para ouvir os ossos se arrastando pela estrada atrás do grupo, sem pressa, como quem sabe que todo mundo volta por ali.'],
      op: [
        { t: 'Voltar e enfrentar os mortos', luta: { inim: [['sepulcral', 3]], ok: 'pilha', fuga: 'longe' } },
        { t: 'Seguir sem olhar para trás', fim: true }
      ]
    }
  }
});

/* ---------- Os que voltam ---------- */
C.evento({ id: 'e_limiar_reflexos', reg: 'limiar', p: 2, se: { flag: 'limiar_aberto' }, cena: 'e_limiar_reflexos' });
C.cena('e_limiar_reflexos', {
  t: 'Os Que Voltam',
  nos: {
    ini: {
      txt: [
        'Na estrada da cratera, alguém vem na direção contrária. São iguais ao grupo: os mesmos rostos, as mesmas armas, as mesmas cicatrizes, só que mais velhos, mais cansados e cobertos de cinza. Param a dez passos.',
        'O que tem o rosto de {lider} fala primeiro, com uma voz sem cor. — Não adianta. A gente já foi. A gente já viu. Voltem.'
      ],
      op: [
        { t: 'Olhar bem nos olhos deles', teste: { per: 'intuicao', cd: 16 }, ok: 'verdade', falha: 'vidro' },
        { t: 'Atacar os que voltam', luta: { inim: [['reflexo', 3]], ok: 'cacos', fuga: 'vidro' } },
        { t: 'Dar meia-volta, como eles mandam', fx: [{ dias: 1 }], fim: true }
      ]
    },
    verdade: {
      txt: [
        '{ator} entende: não são o grupo do futuro. São o grupo como a cratera quer que ele seja, cansado, convencido, sem vontade. A cratera faz reflexos de quem desiste. Os olhos deles não têm fundo.',
        'Quando {ator} diz isso em voz alta, os reflexos racham como espelho e caem no chão em cacos.'
      ],
      fx: [{ xp: 200 }],
      op: [
        { t: 'Pisar nos cacos e seguir em frente', fim: true },
        { t: 'Guardar um caco com o próprio rosto', fx: [{ cond: 'inspirado', em: 'ator' }], fim: true }
      ]
    },
    vidro: {
      txt: ['Os reflexos sacam as armas: os mesmos golpes, as mesmas manhas. Lutar contra eles é lutar contra os próprios defeitos, e eles conhecem todos.'],
      op: [
        { t: 'Lutar', luta: { inim: [['reflexo', 3]], ok: 'cacos', fuga: 'vidro' } },
        { t: 'Fugir para fora da cratera', fx: [{ dias: 1 }, { dano: '2d6', t: 'cort', em: 'aleatorio' }], fim: true }
      ]
    },
    cacos: {
      txt: ['O último reflexo cai e se desfaz em vidro escuro. Nos cacos, por um instante, cada um vê o próprio rosto como está agora: sujo, ferido, ainda querendo. É o suficiente.'],
      fx: [{ cura: '2d8', em: 'todos' }],
      op: [
        { t: 'Seguir para dentro da cratera', fim: true },
        { t: 'Juntar os cacos maiores', fx: [{ ouro: 20 }], fim: true }
      ]
    }
  }
});

/* ---------- As sentinelas da ponte ---------- */
C.evento({ id: 'e_limiar_sentinelas', reg: 'limiar', p: 2, se: { flag: 'limiar_aberto' }, cena: 'e_limiar_sentinelas' });
C.cena('e_limiar_sentinelas', {
  t: 'As Sentinelas da Ponte',
  nos: {
    ini: {
      txt: [
        'Duas sentinelas de vidro do tamanho de uma casa guardam uma ponte de pedra sobre uma fenda sem fundo. Dentro do vidro delas há gente presa: viajantes que tentaram passar, parados no meio do passo, de olhos abertos.',
        'Na outra ponta, a estrada continua para o centro da cratera. Embaixo, na fenda, alguma coisa respira.'
      ],
      op: [
        { t: 'Lutar contra as sentinelas', luta: { inim: [['sentinela_vidro', 2]], ok: 'libertos', fuga: 'fenda' } },
        { t: 'Passar entre elas sem fazer barulho', teste: { per: 'furtividade', cd: 17, quem: 'grupo' }, ok: 'ponte', falha: 'fenda' },
        { t: 'Procurar outra passagem pela borda da fenda', fx: [{ dias: 1 }], fim: true }
      ]
    },
    ponte: {
      txt: ['O grupo passa entre as sentinelas pisando como quem pisa em gelo fino. Dentro do vidro, os rostos presos acompanham com os olhos, um por um, e nenhum pede ajuda. Talvez já tenham pedido demais.'],
      fx: [{ xp: 100 }],
      op: [
        { t: 'Voltar e quebrar as sentinelas para soltar os presos', luta: { inim: [['sentinela_vidro', 2]], ok: 'libertos', fuga: 'fenda' } },
        { t: 'Seguir em frente', fim: true }
      ]
    },
    libertos: {
      txt: ['As sentinelas se partem, e as figuras presas no vidro caem no chão, livres. Algumas ainda respiram. Um velho de armadura antiga agarra o braço de quem estiver mais perto. — Que ano é? — pergunta. — Que ano é?'],
      fx: [{ xp: 100 }],
      op: [
        { t: 'Dizer a ele que ano é', fx: [{ log: 'Nas sentinelas de vidro do Limiar há viajantes presos há séculos. Um deles perguntou que ano era e chorou com a resposta.' }], fim: true },
        { t: 'Dizer que não importa mais', fim: true }
      ]
    },
    fenda: {
      txt: ['O chão da ponte treme e uma das sentinelas dá um passo. A pedra cede, e alguém escorrega para a beira da fenda, segurado pelo cinto no último instante. O que respira lá embaixo respira mais forte.'],
      fx: [{ dano: '3d6', t: 'cont', em: 'aleatorio' }],
      op: [
        { t: 'Lutar contra as sentinelas na beira do abismo', luta: { inim: [['sentinela_vidro', 2]], ok: 'libertos', fuga: 'fenda' } },
        { t: 'Recuar e dar a volta pela borda', fx: [{ dias: 1 }], fim: true }
      ]
    }
  }
});

/* ---------- Relógio do fim: o chão que sangra ---------- */
C.evento({ id: 'e_limiar_sangra', reg: 'limiar', p: 3, se: [{ flag: 'limiar_aberto' }, { sino: 7 }], cena: 'e_limiar_sangra' });
C.cena('e_limiar_sangra', {
  t: 'O Chão Que Sangra',
  nos: {
    ini: {
      txt: [
        'O chão da cratera está quente como uma ferida e, por toda parte, sangra uma seiva escura que escorre para o centro, na direção da torre. O céu perdeu a cor. Não há sombra, porque não há luz que a faça.',
        'No meio da estrada, duas figuras pálidas e altas bebem da seiva de joelhos, como bichos num rio. Quando levantam a cabeça, a boca delas não tem fundo.',
        'Ao longe, um sino que ainda não tocou faz eco.'
      ],
      op: [
        { t: 'Lutar contra as figuras pálidas', luta: { inim: [['aparicao', 2]], ok: 'seiva', fuga: 'eco' } },
        { t: 'Contornar pela borda, longe da seiva', teste: { sv: 'con', cd: 16, quem: 'todos' }, ok: 'eco', falha: 'eco', falhaFx: [{ dano: '2d6', t: 'necro' }] },
        { t: 'Beber a seiva também, para entender', fx: [{ trevas: 2, em: 'escolher' }, { cura: 'tudo', em: 'ator' }], ir: 'eco' }
      ]
    },
    seiva: {
      txt: ['As figuras pálidas se desfazem como fumaça sobre a seiva. Onde elas beberam, a seiva coagulou numa crosta escura com gosto de ferro e de nada. Debaixo da crosta há moedas de todos os impérios, perdidas por quem passou antes.'],
      fx: [{ ouro: 40 }, { xp: 100 }],
      op: [
        { t: 'Guardar as moedas e seguir', fim: true },
        { t: 'Deixar as moedas onde estão: ali ninguém precisa delas', fx: [{ ouro: -40 }, { cond: 'abencoado', em: 'todos' }], fim: true }
      ]
    },
    eco: {
      txt: [
        'A seiva corre para o centro da cratera, e o grupo segue ao lado dela, de longe. O eco do sino fica mais forte a cada passo, como se alguém ensaiasse a última badalada.',
        'Ninguém fala. Ninguém precisa.'
      ],
      op: [
        { t: 'Parar e dizer em voz alta o motivo de estar ali, para não esquecer', fx: [{ cond: 'inspirado', em: 'todos' }], fim: true },
        { t: 'Seguir em frente', fim: true }
      ]
    }
  }
});

/* ---------- Rumores do Limiar (só depois que ele se abre) ---------- */
const E_PERTO_DO_LIMIAR = ['limiar', 'planicie_rubra', 'terra_magra', 'brumafunda'];
C.rumor({ reg: E_PERTO_DO_LIMIAR, se: { flag: 'limiar_aberto' }, txt: 'Desde que a cratera se abriu, quem dorme perto da estrada do sul acorda sem lembrar o nome de alguém. Primeiro de um vizinho. Depois de um filho.' });
C.rumor({ reg: E_PERTO_DO_LIMIAR, se: { flag: 'limiar_aberto' }, txt: 'A torre de ossos no meio da cratera sobe até as nuvens. Os peregrinos que vão para lá levam um osso de casa para acrescentar à torre. Ninguém sabe de quem são os ossos de baixo.' });
C.rumor({ reg: E_PERTO_DO_LIMIAR, se: { flag: 'limiar_aberto' }, txt: 'Nas bordas da cratera, a terra sangra uma seiva escura nas noites de lua cheia. Os boticários pagam caro por um frasco. Ninguém conta para que serve.' });
C.rumor({ reg: E_PERTO_DO_LIMIAR, se: { flag: 'limiar_aberto' }, txt: 'Um caçador entrou na cratera atrás de um cervo branco e voltou no mesmo dia, velho e sem saber falar. Aponta para o centro quando alguém pergunta qualquer coisa.' });
C.rumor({ reg: E_PERTO_DO_LIMIAR, se: { flag: 'limiar_aberto' }, txt: 'Perto da cratera, os mortos não se levantam mais. Ficam deitados de costas, de olhos abertos, como quem espera ouvir alguma coisa.' });
