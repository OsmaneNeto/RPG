/* Crônicas de Vaelmor — lugares do mundo aberto, parte 8: Planície Rubra (continua a parte 4, de Durnhal).
   Trincheira dos Desertores, Forte Trocado, Mosteiro da Trégua, Moinho Vermelho, Tendas dos Serradores, Mercado dos Despojos.
   Prefixo l_. A criatura l_membros e a etapa do Moinho Vermelho da missão l_m_fiadores estão em js/lugares_4.js. */
'use strict';
C.arquivo('lugares');

/* ======================================================================
   FORTE TROCADO (Planície Rubra) — missão A Duzentésima Décima Terceira
   ====================================================================== */
C.pnj('l_forte_trocado_dornach', { n: 'Capitã Gisla Dornach', desc: 'Comandante de Ferro do Forte Trocado nesta troca. Quarenta vivos, sessenta mortos e um muro que já caiu mais vezes do que ela sabe contar.' });
C.pnj('l_forte_trocado_faelan', { n: 'Faelan', desc: 'Arqueiro morto da Seiva, preso numa torre sem escada do Forte Trocado. Atira para dentro do pátio há onze anos.' });

C.missao('l_m_forte_trocado', {
  n: 'A Duzentésima Décima Terceira', tipo: 'secundaria', reg: 'planicie_rubra', nv: 5, grupo: 'qualquer',
  desc: 'A Seiva vai atacar o Forte Trocado pela duzentésima décima terceira vez. Dentro dos muros estão as famílias da guarnição, e quem toma o forte não pergunta de quem é cada uma.',
  etapas: ['Ir à Trincheira dos Desertores e pedir o caminho do túnel velho do forte.', 'Voltar ao Forte Trocado antes do ataque.', 'Escolher o que fazer na noite do ataque.']
});

C.chegada('m2_forte_trocado', { cena: 'l_forte_trocado', uma: 1 });
C.cena('l_forte_trocado', {
  t: 'O Forte de Duzentos Donos',
  nos: {
    ini: {
      txt: [
        'O Forte Trocado aparece no alto de uma colina vermelha, com os muros tão remendados que parecem colcha: pedra de Ferro sobre pedra da Seiva sobre pedra de ninguém. Os brasões dos portões foram raspados e repintados tantas vezes que viraram uma mancha marrom. Hoje a bandeira do mastro é de Ferro. Ontem, diz o sentinela, era da Seiva, mas só por meia hora.',
        'Nas ameias, a guarnição é metade viva, metade morta. Os mortos de Ferro ficam de pé nos seus postos, com as armaduras de quando caíram, e os vivos passam por eles sem olhar. Numa torre do canto, isolada por uma escada desabada, um arqueiro morto da Seiva continua atirando para dentro do pátio, uma flecha por hora, há onze anos. Os vivos aprenderam a atravessar o pátio correndo.',
        'A capitã Gisla Dornach recebe {voces} no portão, de elmo debaixo do braço. — Chegaram num bom dia para mercenário. A Seiva ataca hoje à noite, para tomar o forte pela duzentésima décima terceira vez. Se fosse o caso de fugir, os desertores da Trincheira, ao norte, conhecem um túnel velho. Mas eu não fujo, e eles não ajudam ninguém.'
      ],
      fx: [{ flag: 'l_c_forte_trocado' }, { descobre: 'm2_trincheira' }],
      op: [
        { t: 'Oferecer as armas para a noite do ataque', fx: [{ missao: 'l_m_forte_trocado', etapa: 0 }], ir: 'aceito' },
        { t: 'Perguntar pelo arqueiro morto da torre', ir: 'arqueiro' },
        { t: 'Perguntar quem vive no forte além dos soldados', ir: 'familias' },
        { t: 'Atravessar o pátio correndo e seguir viagem', ir: 'partir' }
      ]
    },
    arqueiro: {
      txt: 'Um cabo velho, de marca no peito e olhos cansados, conta: o arqueiro se chama Faelan e era da Seiva. Caiu na troca cento e noventa, mas a escada caiu antes dele, e o forte mudou de dono sem que ninguém subisse lá. Faelan não soube. Continua defendendo um forte que acha que é dele, de dentro de uma torre que é dele, contra um pátio cheio de inimigos. Já matou nove de Ferro. — E dois da Seiva — diz o cabo —, numa das vezes em que o forte era deles. Ele não olha bandeira.',
      op: [
        { t: 'Subir até a torre pela parede de fora', teste: { per: 'atletismo', cd: 15 }, ok: 'torre', falha: 'familias', falhaFx: [{ dano: '2d6', t: 'cont', em: 'ator' }] },
        { t: 'Voltar a falar com a capitã', ir: 'familias' }
      ]
    },
    torre: {
      txt: 'No alto da torre, entre penas de flecha e ossos de pombo, está Faelan: um elfo morto de pele cinzenta, de joelhos atrás da seteira, com a corda do arco gasta até o fio. Ele vira a cabeça para {voces} devagar. Não pergunta de que lado são. Ele nunca pergunta.',
      op: [
        { t: 'Lutar com o arqueiro morto', luta: { inim: [['sepulcral', 1]], ok: 'arqueiro_fim', fuga: 'familias', titulo: 'A torre sem escada' } },
        { t: '[Elfo] Dizer a ele, na língua da Seiva, que o forte é da Seiva e que ele pode descansar', se: { raca: 'elfo' }, teste: { per: 'persuasao', cd: 13 }, ok: 'arqueiro_fim', falha: 'familias', falhaFx: [{ dano: '2d6', t: 'perf', em: 'ator' }] },
        { t: 'Descer antes que ele vire o arco', ir: 'familias' }
      ]
    },
    arqueiro_fim: {
      txt: 'Faelan fica quieto atrás da seteira, enfim. Lá embaixo, os soldados vivos param de correr e atravessam o pátio andando, olhando para cima como quem não acredita. Um deles tira o elmo. A capitã manda tocar a corneta duas vezes, que no Forte Trocado quer dizer "um a menos", e não diz de qual lado.',
      fx: [{ xp: 150 }, { flag: 'l_forte_trocado_arqueiro' }, { rep: 'povo', v: 1 }],
      op: [
        { t: 'Descer e oferecer as armas para a noite', fx: [{ missao: 'l_m_forte_trocado', etapa: 0 }], ir: 'aceito' },
        { t: 'Descer e seguir viagem', ir: 'partir' }
      ]
    },
    familias: {
      txt: [
        'Gisla aponta para o pátio de trás, onde há roupa estendida e crianças carregando baldes. — As famílias dos soldados. Mulheres, velhos, filhos. Quando o forte troca de mão, quem entra não pergunta de quem é cada família. Na troca cento e oitenta, os de Ferro passaram todo mundo pela espada. Na cento e noventa e um, foi a Seiva. Esta noite pode ser a duzentésima décima terceira.',
        '— O túnel dos desertores sai do porão. Eles não ajudam ninguém da linha. Talvez ajudem quem não é da linha.'
      ],
      op: [
        { t: 'Prometer ajudar antes do anoitecer', fx: [{ missao: 'l_m_forte_trocado', etapa: 0 }], ir: 'aceito' },
        { t: 'Dizer que essa guerra não é de vocês', ir: 'partir' }
      ]
    },
    aceito: {
      txt: '— Quando as fogueiras da Seiva acenderem do outro lado da colina, começa — diz Gisla. — Até lá, façam o que acharem melhor: segurar o muro comigo, ou achar o túnel dos desertores e tirar as famílias. Eu não vou pedir as duas coisas. Não sou idiota.',
      op: [
        { t: 'Ir até a Trincheira dos Desertores', fim: true },
        { t: 'Ficar e examinar o muro', fim: true }
      ]
    },
    partir: {
      txt: 'O portão do Forte Trocado se fecha atrás de {voces}. Lá dentro, a corneta toca a hora, e uma flecha cai no pátio, pontual. Na estrada, o vento traz o cheiro de lenha empilhada do outro lado da colina, para as fogueiras de alguém.',
      op: [
        { t: 'Seguir pela estrada vermelha', fim: true },
        { t: 'Olhar a bandeira uma última vez, para lembrar de que cor era', fim: true }
      ]
    }
  }
});

C.acao('m2_forte_trocado', { t: 'Falar com a capitã Dornach sobre o ataque', cena: 'l_forte_trocado_capita', se: [{ flag: 'l_c_forte_trocado' }, { missao: 'l_m_forte_trocado', estado: 'nova' }], missao: 'l_m_forte_trocado', ico: 'fala' });
C.cena('l_forte_trocado_capita', {
  t: 'A Capitã do Forte',
  nos: {
    ini: {
      txt: 'Gisla Dornach conta flechas numa mesa de campanha, separando as de Ferro das da Seiva, que também servem. — A próxima troca não demora. As famílias continuam aqui, e o túnel dos desertores continua lá. Ainda querem trabalho?',
      op: [
        { t: 'Aceitar o trabalho', fx: [{ missao: 'l_m_forte_trocado', etapa: 0 }], fim: true },
        { t: 'Recusar e sair', fim: true }
      ]
    }
  }
});

C.acao('m2_trincheira', { t: 'Pedir aos desertores o caminho do túnel do Forte Trocado', cena: 'l_forte_trocado_tunel', se: { missao: 'l_m_forte_trocado', etapa: 0 }, missao: 'l_m_forte_trocado', ico: 'porta' });
C.cena('l_forte_trocado_tunel', {
  t: 'O Túnel Velho',
  nos: {
    ini: {
      txt: [
        'O juiz Remendo ouve sentado num caixote, mastigando um nabo cru, com a manga vazia presa no ombro por um alfinete. — O túnel existe. Eu saí por ele na troca cento e noventa e oito, com este braço numa mão e a vida na outra.',
        '— Mas se eu der o caminho, amanhã os de Ferro ou os da Seiva vão usá-lo para tomar o forte. E depois, para achar a Trincheira, porque o túnel termina perto daqui. O que vocês oferecem por isso?'
      ],
      op: [
        { t: 'Jurar que o túnel só vai servir às famílias e depois será desabado', teste: { per: 'persuasao', cd: 13 }, ok: 'mapa', falha: 'preco' },
        { t: 'Lembrar ao juiz que já juraram o silêncio da Trincheira', se: { flag: 'l_trincheira_jurou' }, ir: 'mapa' },
        { t: 'Pagar pelo caminho (25 po)', se: { ouro: 25 }, mostrar: 'Faltam 25 po.', fx: [{ ouro: -25 }], ir: 'mapa' },
        { t: 'Arrancar o caminho dele à força', luta: { inim: [['bandido', 4], ['capitao_bandido', 1]], ok: 'mapa_sangue', fuga: 'sem_mapa', titulo: 'A Trincheira dos Desertores' } }
      ]
    },
    preco: {
      txt: '— Palavra de quem vem da linha vale o mesmo que bandeira: muda com o vento — diz Remendo. — Ouro não muda. Sangue também não.',
      op: [
        { t: 'Pagar pelo caminho (25 po)', se: { ouro: 25 }, mostrar: 'Faltam 25 po.', fx: [{ ouro: -25 }], ir: 'mapa' },
        { t: 'Arrancar o caminho dele à força', luta: { inim: [['bandido', 4], ['capitao_bandido', 1]], ok: 'mapa_sangue', fuga: 'sem_mapa', titulo: 'A Trincheira dos Desertores' } },
        { t: 'Voltar ao forte sem o túnel', ir: 'sem_mapa' }
      ]
    },
    mapa: {
      txt: 'Remendo desenha o caminho na terra com o pé: o porão do paiol, a pedra solta atrás dos barris, trezentos passos de túnel onde só se anda agachado, e a saída num poço seco, a meia légua do forte. — Desabem a entrada depois — diz. — Se não desabarem, eu fico sabendo. A Trincheira sempre fica sabendo.',
      fx: [{ flag: 'l_forte_trocado_tunel' }, { missao: 'l_m_forte_trocado', etapa: 1 }, { xp: 100 }],
      op: [
        { t: 'Voltar depressa ao Forte Trocado', fim: true },
        { t: 'Agradecer ao juiz com um aperto da mão que sobrou', fim: true }
      ]
    },
    mapa_sangue: {
      txt: 'Remendo cospe o caminho junto com um dente: o porão do paiol, a pedra atrás dos barris, o poço seco. Os desertores que ainda estão de pé recuam para o fundo da trincheira e ficam olhando, de faca na mão. Agora a Trincheira sabe quem {voces} são.',
      fx: [{ flag: 'l_forte_trocado_tunel' }, { flag: 'l_forte_trocado_sangue' }, { missao: 'l_m_forte_trocado', etapa: 1 }, { trevas: 1, em: 'lider' }],
      op: [
        { t: 'Voltar ao forte sem dar as costas para a trincheira', fim: true },
        { t: 'Deixar ouro no caixote do juiz, pelo dente', fx: [{ ouro: -5 }], fim: true }
      ]
    },
    sem_mapa: {
      txt: 'Sem o túnel, resta o muro, ou a conversa, ou a estrada. {Voces} voltam para o forte pela trilha vermelha, com o sol já baixo.',
      fx: [{ missao: 'l_m_forte_trocado', etapa: 1 }],
      op: [
        { t: 'Apertar o passo', fim: true },
        { t: 'Pensar no que dizer à capitã', fim: true }
      ]
    }
  }
});

C.acao('m2_forte_trocado', { t: 'Esperar a noite do ataque no Forte Trocado', cena: 'l_forte_trocado_noite', se: { ou: [{ missao: 'l_m_forte_trocado', etapa: 0 }, { missao: 'l_m_forte_trocado', etapa: 1 }] }, missao: 'l_m_forte_trocado', ico: 'luta' });
C.cena('l_forte_trocado_noite', {
  t: 'A Noite da Troca',
  nos: {
    ini: {
      txt: [
        'Ao anoitecer, as fogueiras da Seiva se acendem do outro lado da colina, uma por uma, até parecerem uma cidade. Um arauto elfo sobe a encosta sozinho, sem pressa, com um ramo verde na mão. — Entreguem o forte e as famílias vivem. Como da última vez.',
        'Nas ameias, Gisla Dornach ri sem alegria. — Da última vez, não viveram. — Atrás dela, os mortos de Ferro levantam as lanças todos juntos, porque ouviram a palavra "entreguem" e ela nunca foi permitida a eles.'
      ],
      extra: [{ se: { flag: 'l_forte_trocado_tunel' }, txt: 'No porão do paiol, atrás dos barris, a pedra solta espera.' }],
      fx: [{ missao: 'l_m_forte_trocado', etapa: 2 }],
      op: [
        { t: 'Tirar as famílias pelo túnel dos desertores', se: { flag: 'l_forte_trocado_tunel' }, ir: 'tunel' },
        { t: 'Segurar o muro com a capitã', luta: { inim: [['guardiao_seiva', 1], ['sacerdote_seiva', 1], ['driade', 2]], ok: 'muro', fuga: 'queda', titulo: 'O muro do Forte Trocado' } },
        { t: 'Descer até o arauto e negociar a saída das famílias', teste: { per: 'persuasao', cd: 16 }, ok: 'acordo', falha: 'recusa' },
        { t: 'Abrir o portão para a Seiva em troca de ouro', ir: 'traicao' },
        { t: 'Ir embora antes que comece', ir: 'abandono' }
      ]
    },
    recusa: {
      txt: '— A Seiva não negocia com quem não tem anos para dar — diz o arauto, e volta encosta abaixo sem virar as costas. As primeiras flechas acendem no céu.',
      op: [
        { t: 'Correr para o muro', luta: { inim: [['guardiao_seiva', 1], ['sacerdote_seiva', 1], ['driade', 2]], ok: 'muro', fuga: 'queda', titulo: 'O muro do Forte Trocado' } },
        { t: 'Correr para o porão e o túnel', se: { flag: 'l_forte_trocado_tunel' }, ir: 'tunel' },
        { t: 'Fugir pelo lado de trás da colina', ir: 'abandono' }
      ]
    },
    tunel: {
      txt: [
        'As famílias descem para o porão em silêncio, com as crianças carregadas no colo e as galinhas amarradas pelos pés. Trezentos passos agachados no escuro, com o barulho da batalha chegando pela terra como um coração doente. Na saída do poço seco, a meia légua, a noite é fria e limpa, e ninguém fala por muito tempo.',
        'Gisla não veio. Ficou no portão com os mortos de Ferro, para segurar a entrada o tempo de um túnel. De manhã a bandeira do mastro é da Seiva, e o forte está vazio de quem poderia morrer de novo. A capitã está entre os mortos do muro, de pé, de lança na mão, já mudando de lado.'
      ],
      extra: [{ se: { flag: 'l_forte_trocado_sangue' }, txt: 'Na Trincheira, os desertores recebem as famílias com as lanças baixas e um ódio quieto para {voces}: o túnel agora é conhecido, e a Trincheira vai ter de mudar de lugar.' }],
      fx: [{ xp: 600 }, { ouro: 50 }, { rep: 'povo', v: 2 }, { flag: 'l_forte_trocado_familias' }, { missao: 'l_m_forte_trocado', fim: 'concluida' }, { log: 'As famílias do Forte Trocado saíram pelo túnel dos desertores.' }],
      op: [
        { t: 'Desabar a boca do túnel, como prometido', fx: [{ flag: 'l_forte_trocado_desabado' }], fim: true },
        { t: 'Levar as famílias até o Acampamento Rubro', fim: true }
      ]
    },
    muro: {
      txt: [
        'A carga da Seiva quebra no muro remendado como onda em pedra velha. Os mortos de Ferro não recuam, porque não sabem, e os vivos recuam só um passo, o bastante para respirar. Ao amanhecer, os elfos voltam para trás da colina, levando os seus feridos, deixando os seus mortos.',
        '— Duzentas e doze trocas, e nenhuma esta noite — diz Gisla, com o rosto preto de fumaça. Ela paga com recibo. Lá embaixo, os elfos que caíram esta noite já se mexem na lama, e a capitã sabe disso. — Na próxima lua eles atacam de dentro.'
      ],
      fx: [{ xp: 600 }, { ouro: 60 }, { rep: 'ferro', v: 1 }, { rep: 'vida', v: -1 }, { flag: 'l_forte_trocado_muro' }, { missao: 'l_m_forte_trocado', fim: 'concluida' }, { log: 'O Forte Trocado não trocou de dono naquela noite.' }],
      op: [
        { t: 'Ajudar a queimar os mortos da Seiva antes que levantem', fim: true },
        { t: 'Partir antes da próxima lua', fim: true }
      ]
    },
    queda: {
      txt: 'De longe, da estrada, {voces} veem a bandeira do mastro descer e outra subir, verde, sob um céu de fogo. Não se ouve mais nada do forte, e é isso o que mais pesa. A troca número duzentos e treze foi como a cento e oitenta, e como a cento e noventa e um.',
      fx: [{ rep: 'povo', v: -1 }, { missao: 'l_m_forte_trocado', fim: 'falhou' }],
      op: [
        { t: 'Seguir pela estrada sem olhar para trás', fim: true },
        { t: 'Ficar olhando até o fogo apagar', fim: true }
      ]
    },
    acordo: {
      txt: [
        'O arauto escuta até o fim, o que para um elfo da Seiva é uma forma de respeito. — As famílias saem pela estrada do sul, sem armas. Os soldados ficam. É o que a Seiva oferece, e é mais do que ofereceu nas outras duzentas vezes.',
        'Gisla aceita sem descer do muro. As famílias passam pela estrada iluminada pelas fogueiras, entre duas fileiras de elfos que não olham para elas. Depois a carga começa. De manhã a bandeira é da Seiva, e a capitã está entre os mortos do muro, de pé, já mudando de lado.'
      ],
      fx: [{ xp: 550 }, { ouro: 30 }, { rep: 'vida', v: 1 }, { rep: 'povo', v: 1 }, { flag: 'l_forte_trocado_acordo' }, { missao: 'l_m_forte_trocado', fim: 'concluida' }, { log: 'A Seiva deixou as famílias do Forte Trocado saírem pela estrada.' }],
      op: [
        { t: 'Acompanhar as famílias pela estrada do sul', fim: true },
        { t: 'Voltar para ver o forte com a bandeira nova', fim: true }
      ]
    },
    traicao: {
      txt: [
        'O arauto escuta a oferta e sorri sem mostrar os dentes. O ouro chega numa bolsa de couro fino, contado de um jeito que não é de Ferro. À meia-noite, {voces} tiram a tranca do portão.',
        'O que acontece lá dentro depois disso {voces} não veem, porque estão do lado de fora, contando moedas. Só ouvem. Ao amanhecer, a bandeira é da Seiva, o pátio de trás não tem mais roupa estendida, e nos muros os mortos de Ferro já mudam de lado.'
      ],
      fx: [{ ouro: 80 }, { trevas: 2, em: 'todos' }, { rep: 'vida', v: 2 }, { rep: 'ferro', v: -3 }, { rep: 'povo', v: -2 }, { flag: 'l_forte_trocado_traicao' }, { missao: 'l_m_forte_trocado', fim: 'falhou' }, { log: 'O portão do Forte Trocado foi aberto por dentro.' }],
      op: [
        { t: 'Partir com o ouro', fim: true },
        { t: 'Jogar a bolsa no riacho vermelho', fx: [{ ouro: -80 }], fim: true }
      ]
    },
    abandono: {
      txt: 'A colina fica para trás. Quando o vento vira, traz o som da batalha, e depois o de outra coisa. {Voces} não perguntam a ninguém, nos dias seguintes, quem ficou com o forte.',
      fx: [{ missao: 'l_m_forte_trocado', fim: 'falhou' }],
      op: [
        { t: 'Seguir viagem', fim: true },
        { t: 'Beber até esquecer o barulho', fim: true }
      ]
    }
  }
});

C.rumor({ reg: 'planicie_rubra', txt: 'O Forte Trocado, ao norte do Campo das Mil Espadas, já mudou de dono duzentas e doze vezes. Dizem que numa torre sem escada há um arqueiro morto que atira para dentro do pátio há onze anos, e que nunca perguntou de quem é o forte.', descobre: 'm2_forte_trocado' });

/* ======================================================================
   TRINCHEIRA DOS DESERTORES (Planície Rubra)
   ====================================================================== */
C.pnj('l_trincheira_remendo', { n: 'Juiz Remendo', desc: 'Sargento velho de um braço só, juiz da Trincheira dos Desertores. Ninguém lembra de que exército ele fugiu.' });

C.chegada('m2_trincheira', { cena: 'l_trincheira', uma: 1 });
C.cena('l_trincheira', {
  t: 'Daqui Ninguém Volta',
  nos: {
    ini: {
      txt: [
        'A Trincheira dos Desertores é uma cicatriz comprida no chão vermelho, coberta de lona, galhos e mato, tão velha que as paredes de terra viraram raiz. Na entrada, escrito a carvão numa tábua: DAQUI NINGUÉM VOLTA PARA A LINHA. Dois vigias, um de cota de Ferro e outro de couro da Seiva, apontam bestas para {voces} sem pressa. Eles dividem o mesmo banco.',
        'Lá dentro vivem duzentos desertores dos dois exércitos, com mulheres, cachorros e uma horta de nabo. Têm juiz, um sargento velho de um braço só chamado Remendo, e têm uma forca, que hoje está ocupada: um rapaz de cabelo cor de palha, de mãos amarradas, de pé num banquinho. O crime dele está numa tábua: QUIS VOLTAR.',
        '— Quer voltar para a companhia porque o irmão ainda está lá — explica o juiz, mastigando um nabo cru. — Quem volta conta onde fica a Trincheira, mesmo sem querer. A linha tem jeitos de perguntar. Vocês, forasteiros, também viram onde fica. Então vão jurar silêncio, ou vão para o banquinho do lado.'
      ],
      fx: [{ flag: 'l_c_trincheira' }],
      op: [
        { t: 'Jurar silêncio sobre a Trincheira', fx: [{ flag: 'l_trincheira_jurou' }], ir: 'jurou' },
        { t: '[Soldado] Dizer que também já fugiu da linha uma vez', se: { antecedente: 'soldado' }, fx: [{ flag: 'l_trincheira_jurou' }], ir: 'jurou' },
        { t: 'Recusar o juramento e pôr a mão na arma', luta: { inim: [['bandido', 4], ['capitao_bandido', 1]], ok: 'vencidos', fuga: 'expulsos', titulo: 'A Trincheira dos Desertores' } },
        { t: 'Dar meia volta antes que as bestas disparem', ir: 'expulsos' }
      ]
    },
    jurou: {
      txt: 'O juiz cospe na mão e estende. Na Trincheira, jura-se com cuspe, porque marca e bandeira ficaram para trás. — Bem-vindos. Agora, o rapaz. A forca é a nossa lei, e a nossa lei é a única coisa que temos que não é de ninguém.',
      op: [
        { t: 'Pedir clemência para o rapaz', teste: { per: 'persuasao', cd: 14 }, ok: 'clemencia', falha: 'forca' },
        { t: 'Oferecer-se para levar um recado ao irmão no lugar dele', ir: 'recado' },
        { t: 'Não se meter na lei deles', ir: 'forca' }
      ]
    },
    clemencia: {
      txt: 'Remendo pensa mastigando. Depois manda votar, e na Trincheira se vota jogando nabo em dois cestos. O cesto da vida enche um pouco mais. O rapaz desce do banquinho e é amarrado a um poste, onde vai ficar uma lua inteira, até desistir de voltar ou até o irmão desistir de estar vivo.',
      fx: [{ rep: 'povo', v: 1 }, { xp: 100 }, { flag: 'l_trincheira_clemencia' }],
      op: [
        { t: 'Dar ao rapaz um gole de água antes de ir', fim: true },
        { t: 'Comer o nabo que o juiz oferece', fim: true }
      ]
    },
    recado: {
      txt: [
        'O rapaz dita, e {lider} escreve num pedaço de lona: "Estou vivo. Não me procure. Se morrer, não volte para a linha, volte para casa." O juiz lê duas vezes, pensa no que aquilo revela, e decide que não revela nada.',
        '— Ele fica — diz Remendo. — O recado vai. Se a linha pegar vocês com isso no bolso, digam que acharam num morto. Na Planície, todo papel foi achado num morto.'
      ],
      fx: [{ flag: 'l_trincheira_recado' }, { xp: 100 }],
      op: [
        { t: 'Guardar o recado no forro do casaco', fim: true },
        { t: 'Prometer ao rapaz que o irmão vai ler', fim: true }
      ]
    },
    forca: {
      txt: [
        'O juiz chuta o banquinho sem cerimônia. O rapaz chuta o ar por um tempo comprido. Depois para.',
        '— Amanhã ele levanta — diz Remendo, limpando a boca. — E volta para a linha, como todo morto da Planície. A lei da Trincheira só vale para os vivos. — Ninguém ri. Duzentos desertores voltam para a horta de nabo.'
      ],
      op: [
        { t: 'Ir embora da Trincheira em silêncio', fim: true },
        { t: 'Ficar para enterrá-lo antes que levante', fx: [{ rep: 'povo', v: 1 }], fim: true }
      ]
    },
    vencidos: {
      txt: 'Os desertores se espalham pela trincheira como ratos por um porão, e o juiz Remendo fica sentado no caixote, com a faca no colo, sem atacar. O rapaz da forca aproveita a confusão, rói a corda das mãos e corre para o leste, para a linha. Daqui a uns dias, alguém de alguma companhia vai perguntar a ele onde fica a Trincheira.',
      fx: [{ rep: 'povo', v: -1 }, { xp: 150 }, { flag: 'l_trincheira_exposta' }],
      op: [
        { t: 'Sair antes que eles se reagrupem', fim: true },
        { t: 'Avisar o juiz que a Trincheira vai ter de mudar de lugar', fim: true }
      ]
    },
    expulsos: {
      txt: 'As bestas acompanham {voces} até a última curva da trilha. Ninguém dispara, porque flecha custa caro, e porque forasteiro que foge também não volta para a linha.',
      op: [
        { t: 'Seguir para o sul', fim: true },
        { t: 'Gravar o lugar na memória, para outro dia', fim: true }
      ]
    }
  }
});

C.rumor({ reg: ['planicie_rubra', 'ermo_branco'], txt: 'No norte da Planície há uma trincheira esquecida da primeira geração da guerra, onde vivem desertores dos dois lados, com juiz e forca próprios. Na entrada, um aviso a carvão: daqui ninguém volta para a linha.', se: { ou: [{ flag: 'l_c_forte_trocado' }, { flag: 'l_c_tregua' }, { flag: 'l_c_degredo' }] }, descobre: 'm2_trincheira' });

/* ======================================================================
   MOSTEIRO DA TRÉGUA (Planície Rubra)
   ====================================================================== */
C.pnj('l_tregua_abade', { n: 'Abade Egbert', desc: 'Abade do Mosteiro da Trégua. Já foi soldado de algum dos lados e não diz qual.' });
C.pnj('l_tregua_brenner', { n: 'Tenente Falk Brenner', desc: 'Oficial de Ferro ferido, levado ao Mosteiro da Trégua na mesma carroça que a oficial inimiga.' });
C.pnj('l_tregua_maelis', { n: 'Maelis Douramel', desc: 'Oficial da Seiva. O irmão dela morreu dentro do Mosteiro da Trégua, no último dia de trégua.' });

C.chegada('m2_tregua', { cena: 'l_tregua', uma: 1 });
C.cena('l_tregua', {
  t: 'A Faca que Não Foi Entregue',
  nos: {
    ini: {
      txt: [
        'O Mosteiro da Trégua é branco num campo vermelho, e por isso se vê de longe, como um osso. Na porta, um armário de madeira com cem ganchos numerados, onde quem entra pendura as armas. Um monge de hábito encardido recebe cada lâmina com as duas mãos e devolve uma ficha de madeira. — Aqui dentro ninguém mata ninguém. Lá fora, o que quiserem.',
        'No pátio, em duas macas lado a lado, estão dois oficiais feridos trazidos na mesma carroça: um tenente de Ferro de peito marcado, Falk Brenner, e uma elfa da Seiva de cabelo de prata, Maelis Douramel, com uma flecha quebrada na coxa. Os dois se odeiam com os olhos, porque não podem fazer mais nada.',
        'O abade Egbert, um velho magro que já foi soldado de algum dos lados e não diz qual, chama {voces} para um canto. — No último dia de trégua, alguém não entregou a faca. O irmão dela morreu no claustro, enquanto enterrava os seus. Ela diz que foi o tenente. A nossa regra manda entregar quem mata aqui dentro ao lado do morto. Vocês não são de lado nenhum. Julguem por nós. E se a sentença pesar, há uma trincheira de desertores ao norte que aceita qualquer um.'
      ],
      fx: [{ flag: 'l_c_tregua' }, { descobre: 'm2_trincheira' }],
      op: [
        { t: 'Interrogar os dois feridos, um de cada vez', teste: { per: 'intuicao', cd: 14 }, ok: 'verdade', falha: 'duvida' },
        { t: 'Pedir que o tenente jure pela marca', ir: 'jura' },
        { t: 'Recusar o julgamento e pegar as armas na porta', ir: 'recusa' }
      ]
    },
    duvida: {
      txt: 'Os dois contam a mesma história ao contrário, com a mesma raiva, os mesmos detalhes e a mesma pressa. Um dos dois mente muito bem. Talvez os dois. O abade espera, de mãos dentro das mangas.',
      op: [
        { t: 'Pedir que o tenente jure pela marca', ir: 'jura' },
        { t: 'Desistir de julgar', ir: 'recusa' }
      ]
    },
    jura: {
      txt: 'O tenente põe a mão sobre a marca e jura: — Não matei ninguém neste mosteiro. — A marca esquenta. Ele tira a mão depressa, como de uma panela, e o cheiro de pele queimada sobe no pátio. Todos viram. — Foi ele quem puxou primeiro — diz o tenente, e para no meio, porque a marca continua quente.',
      op: [
        { t: 'Entregar o tenente à elfa, como manda a regra', ir: 'entrega' },
        { t: 'Perguntar à elfa se o irmão dela também tinha uma faca', teste: { per: 'intuicao', cd: 12 }, ok: 'verdade', falha: 'entrega' },
        { t: 'Desistir de julgar', ir: 'recusa' }
      ]
    },
    verdade: {
      txt: [
        'Maelis demora a responder, o que entre elfos pode durar muito. Depois diz, sem baixar os olhos: — Tinha. Todos tinham. Metade das lâminas daquele armário era de madeira pintada. Os dois lados entraram armados no dia de enterrar os mortos. O meu irmão foi só o mais lento.',
        'O abade fecha os olhos. Os monges, que fingiam varrer o pátio, param de varrer.'
      ],
      fx: [{ flag: 'l_tregua_verdade' }],
      op: [
        { t: 'Entregar o tenente assim mesmo: foi ele quem matou', ir: 'entrega' },
        { t: 'Sentenciar os dois a enterrar juntos os mortos do próximo dia de trégua, presos pela mesma corda', ir: 'pena' },
        { t: 'Dizer ao abade que a regra dele está morta, e ir embora', ir: 'recusa' }
      ]
    },
    entrega: {
      txt: [
        'Os monges carregam a maca do tenente até o portão, devagar, e o deixam do lado de fora, no chão vermelho. Maelis se levanta com a flecha ainda na coxa, apoiada num cajado, e passa pelo armário das armas. O monge devolve a ela uma lâmina pela ficha de madeira.',
        'O portão se fecha. Do lado de fora, um grito curto. Depois, nada. Lá fora, o que quiserem.'
      ],
      fx: [{ rep: 'vida', v: 1 }, { rep: 'ferro', v: -1 }, { xp: 100 }, { flag: 'l_tregua_entregue' }],
      op: [
        { t: 'Pegar as armas na porta e partir', fim: true },
        { t: 'Perguntar ao abade se a regra foi cumprida', fim: true }
      ]
    },
    pena: {
      txt: [
        'O abade abre os olhos e sorri pela primeira vez, um sorriso velho e torto. — Uma corda de três braças, do pulso dele ao pulso dela. Um dia inteiro de cova, lado a lado, enterrando os de Ferro e os da Seiva sem escolher. Isso nenhum dos dois exércitos sabe fazer.',
        'Nenhum dos dois oficiais agradece. Mas no dia seguinte, quando a carroça vem buscá-los, sobem nela calados, e o tenente estende a mão para ajudar a elfa a subir, por reflexo, e só depois percebe o que fez.'
      ],
      fx: [{ rep: 'povo', v: 1 }, { xp: 150 }, { flag: 'l_tregua_pena' }],
      op: [
        { t: 'Prometer voltar no dia da trégua para ver a sentença cumprida', fim: true },
        { t: 'Pegar as armas na porta e partir', fim: true }
      ]
    },
    recusa: {
      txt: 'O abade suspira e vira as costas. O monge da porta devolve as armas pela ficha, uma por uma, com as duas mãos. No próximo dia de trégua, ninguém vai entregar a faca, e o armário dos cem ganchos vai ficar vazio.',
      fx: [{ flag: 'l_tregua_recusou' }],
      op: [
        { t: 'Sair do mosteiro branco', fim: true },
        { t: 'Deixar uma das próprias facas pendurada num gancho, de propósito', fim: true }
      ]
    }
  }
});

C.rumor({ reg: 'planicie_rubra', txt: 'No Mosteiro da Trégua, os dois exércitos param um dia por ano para enterrar os seus. Os monges guardam as armas na porta. Dizem que no último ano alguém não entregou a faca.', descobre: 'm2_tregua' });

/* ======================================================================
   MOINHO VERMELHO (Planície Rubra)
   ====================================================================== */
C.pnj('l_moinho_galm', { n: 'Velho Galm', desc: 'Moleiro do Moinho Vermelho. Faz pão para os dois lados da guerra e não pergunta de que lado é quem paga.' });

C.chegada('m2_moinho_vermelho', { cena: 'l_moinho_vermelho', uma: 1 });
C.cena('l_moinho_vermelho', {
  t: 'A Farinha dos Dois Lados',
  nos: {
    ini: {
      txt: [
        'O Moinho Vermelho fica num riacho que corre grosso e escuro desde que a guerra começou. A roda gira devagar, pesada, pingando vermelho, e a farinha que sai das pedras tem um tom de rosa que nenhuma peneira tira. Na porta, um velho branco de farinha da cabeça aos pés, o moleiro Galm, conta sacos com um toco de carvão.',
        'Hoje há fregueses demais. De um lado do pátio, dois juramentados de Ferro com quatro carroceiros e uma ordem de requisição. Do outro, dois guardiões da Seiva, altos e verdes de musgo, também com uma carroça e também com uma ordem. Os dois lados querem toda a farinha do moinho. Os dois juram que a outra metade vai para o inimigo. O moleiro está sentado no último saco, de braços cruzados.',
        '— Eu faço pão para os dois lados — diz Galm para {voces}, sem levantar a voz. — Os dois lados comem. Se um levar tudo, o outro vem amanhã e queima o moinho. Se cada um levar metade, os dois me chamam de traidor e me enforcam. Vocês têm cara de quem não é de lado nenhum.'
      ],
      extra: [{ se: { missao: 'l_m_fiadores', etapa: 1 }, txt: 'Entre os ajudantes que carregam sacos, um homem de peito marcado vira o rosto quando vê {voces}.' }],
      fx: [{ flag: 'l_c_moinho_vermelho' }],
      op: [
        { t: 'Convencer os dois lados a dividir a farinha em partes iguais, pesadas na balança do moleiro', teste: { per: 'persuasao', cd: 14 }, ok: 'dividida', falha: 'briga' },
        { t: 'Ficar do lado de Ferro e mandar a Seiva embora', fx: [{ rep: 'ferro', v: 1 }, { rep: 'vida', v: -1 }], luta: { inim: [['guardiao_seiva', 2]], ok: 'vitoria', fuga: 'queimado' } },
        { t: 'Ficar do lado da Seiva e mandar Ferro embora', fx: [{ rep: 'vida', v: 1 }, { rep: 'ferro', v: -1 }], luta: { inim: [['juramentado', 2]], ok: 'vitoria', fuga: 'queimado' } },
        { t: 'Sair do pátio e deixar que se resolvam', ir: 'briga' }
      ]
    },
    briga: {
      txt: 'Os dois lados sacam ao mesmo tempo. Um saco se rasga com o primeiro golpe e a farinha sobe no ar como neve cor de rosa, e dentro dela ninguém sabe mais quem é quem. O moleiro grita para pararem. Ninguém para.',
      op: [
        { t: 'Entrar no meio e separar os dois lados à força', teste: { per: 'intimidacao', cd: 15, quem: 'melhor' }, ok: 'dividida', falha: 'queimado' },
        { t: 'Puxar o moleiro para dentro do moinho e esperar', ir: 'queimado' }
      ]
    },
    dividida: {
      txt: [
        'A balança do moleiro decide o que as ordens não decidiam: dezoito sacos para cada lado, pesados em voz alta, com o carvão de Galm riscando cada um. Os dois lados assinam recibos, cada um na sua língua, e saem pelo mesmo portão em direções opostas, sem se olhar.',
        'Galm dá a {voces} um saco de pão de farinha rosa e promete batizar uma fornada com o nome de quem quiser. — Amanhã os dois vão dizer que eu sou traidor — diz ele. — Mas os dois vão dizer isso de barriga cheia.'
      ],
      fx: [{ xp: 100 }, { item: 'racao', q: 3 }, { rep: 'povo', v: 1 }, { flag: 'l_moinho_dividida' }],
      op: [
        { t: 'Dar o nome de {lider} à fornada', fim: true },
        { t: 'Comer o pão rosa ali mesmo, ao lado da roda', fim: true }
      ]
    },
    vitoria: {
      txt: 'O lado que {voces} escolheram carrega a carroça até o eixo ranger, sem deixar um saco. O outro lado foi embora pela estrada, levando os seus feridos e o recado de que vai voltar. Galm olha para o pátio vazio de farinha e não diz nada. Amanhã, se vier alguém, vai ser com tochas.',
      fx: [{ xp: 100 }, { flag: 'l_moinho_lado' }],
      op: [
        { t: 'Ficar uma noite para vigiar o moinho', fx: [{ descanso: 'longo' }], fim: true },
        { t: 'Ir embora com os vencedores', fim: true }
      ]
    },
    queimado: {
      txt: 'Quando a farinha assenta, metade dos carroceiros está no chão, os sacos foram levados por quem conseguiu, e alguém jogou uma tocha no telhado para que o outro lado não aproveitasse o resto. O moinho queima. A roda continua girando dentro do fogo, pingando vermelho, porque o riacho não sabe parar.',
      fx: [{ rep: 'povo', v: -1 }, { flag: 'l_moinho_queimado' }],
      op: [
        { t: 'Ajudar o moleiro a salvar as pedras de moer', fim: true },
        { t: 'Ir embora antes que alguém culpe {voces}', fim: true }
      ]
    }
  }
});

C.rumor({ reg: ['planicie_rubra', 'durnhal'], txt: 'O Moinho Vermelho mói trigo num riacho que corre vermelho desde o começo da guerra. O moleiro faz pão para os dois lados e não pede marca a ninguém. Muita gente que precisa sumir vai parar lá carregando sacos.', descobre: 'm2_moinho_vermelho' });

/* ======================================================================
   TENDAS DOS SERRADORES (Planície Rubra)
   ====================================================================== */
C.pnj('l_serradores_torvesk', { n: 'Mestra Adda Torvesk', desc: 'Cirurgiã de Durnhal nas Tendas dos Serradores. Já serrou dez mil pernas e lembra de quase todas.' });
C.pnj('l_serradores_wendel', { n: 'Wendel Brasal', desc: 'Soldado de Ferro de dezessete anos, com a perna preta do joelho para baixo.' });

C.chegada('m2_serradores', { cena: 'l_serradores', uma: 1 });
C.cena('l_serradores', {
  t: 'A Perna de Wendel',
  nos: {
    ini: {
      txt: [
        'As Tendas dos Serradores cheiram a vinagre, a sangue velho e a ferro quente. Lonas manchadas até a altura do peito, macas dos dois exércitos lado a lado, cirurgiões de avental de couro que trocam serras entre si sem perguntar de que lado é a perna. O som que mais se ouve não é o grito: é o da serra, ritmado, como uma lima no ferro.',
        'Atrás das tendas fica a vala dos membros. Braços, pernas, mãos inteiras, cobertos de cal e de moscas. Ela se mexe de leve, mesmo de dia. À noite, dizem os aprendizes, se mexe mais.',
        'Uma cirurgiã de Durnhal, a mestra Adda Torvesk, chama {voces} com a serra na mão. Numa maca, um rapaz de Ferro de dezessete anos, Wendel Brasal, com a perna esquerda preta do joelho para baixo, segura a borda da maca com as duas mãos. — Não deixem — ele pede. — Se eu perder a perna, me mandam para casa sem soldo. Se eu morrer inteiro, levanto amanhã, volto para a linha, e o soldo continua indo para a minha mãe. Os mortos da Planície recebem. Eu prefiro morrer.'
      ],
      fx: [{ flag: 'l_c_serradores' }],
      op: [
        { t: 'Segurar o rapaz para a cirurgiã', teste: { atr: 'for', cd: 13, quem: 'melhor' }, ok: 'serrado', falha: 'serrado', falhaFx: [{ dano: '1d6', t: 'cont', em: 'ator' }] },
        { t: '[Medicina] Tentar salvar a perna, limpando a podridão até o osso', teste: { per: 'medicina', cd: 16 }, ok: 'salva', falha: 'serrado' },
        { t: 'Pagar à cirurgiã o soldo de um ano, para a mãe dele, e segurá-lo (20 po)', se: { ouro: 20 }, mostrar: 'Faltam 20 po.', fx: [{ ouro: -20 }, { flag: 'l_serradores_soldo' }], ir: 'serrado' },
        { t: 'Respeitar a escolha dele', ir: 'escolha' }
      ]
    },
    serrado: {
      txt: 'A mestra Torvesk trabalha depressa, como quem já fez isso dez mil vezes. O grito do rapaz dura o tempo de uma serra atravessar um osso, que é mais do que parece. Depois ela fecha a carne com ferro em brasa, e o cheiro fica na tenda por muito tempo. A perna vai para o balde, e o balde vai para a vala. Wendel vive. Quando acorda, não olha para {voces}.',
      extra: [{ se: { flag: 'l_serradores_soldo' }, txt: 'A cirurgiã põe na mão dele as moedas de {voces}, o soldo de um ano, para a mãe. Então ele chora, pela primeira vez, sem barulho.' }],
      fx: [{ xp: 100 }, { rep: 'povo', v: 1 }],
      op: [
        { t: 'Ajudar os aprendizes com as pás na vala, à noite', ir: 'vala' },
        { t: 'Sair da tenda e seguir viagem', fim: true }
      ]
    },
    salva: {
      txt: 'Com faca fina, vinho e uma paciência que a mestra Torvesk não tem tempo de ter, {ator} corta a carne podre até aparecer o osso branco e limpo, e para ali. A perna fica torta, curta, feia. Mas fica. A cirurgiã examina o serviço, resmunga um elogio de Durnhal, que é um "consta", e dá a {voces} um frasco da tenda.',
      fx: [{ xp: 150 }, { rep: 'povo', v: 2 }, { item: 'pocao', q: 1 }, { flag: 'l_serradores_perna' }],
      op: [
        { t: 'Ajudar os aprendizes com as pás na vala, à noite', ir: 'vala' },
        { t: 'Deixar o rapaz dormir e partir', fim: true }
      ]
    },
    escolha: {
      txt: 'A mestra limpa a serra e passa para a próxima maca. Wendel morre de madrugada, inteiro, segurando a mão de quem ficou ao lado dele. De manhã levanta, procura a lança e vai embora andando para o leste, para a linha. O soldo continua indo para a mãe.',
      fx: [{ xp: 50 }, { flag: 'l_serradores_wendel_morto' }],
      op: [
        { t: 'Ajudar os aprendizes com as pás na vala, à noite', ir: 'vala' },
        { t: 'Ir embora antes que ele passe pela tenda', fim: true }
      ]
    },
    vala: {
      txt: 'À meia-noite, a cal da vala se abre como uma boca. O que sai não tem cabeça nem dono: dezenas de braços e pernas que se agarraram uns nos outros no escuro e rastejam juntos, com dedos de dois exércitos. Os aprendizes levantam as pás e olham para {voces}.',
      op: [
        { t: 'Lutar com a coisa da vala', luta: { inim: [['l_membros', 3]], ok: 'vala_fim', fuga: 'vala_fim', titulo: 'A vala dos membros' } },
        { t: 'Jogar fogo alquímico dentro da vala', se: { item: 'fogo_alquimico' }, fx: [{ tira: 'fogo_alquimico' }, { xp: 50 }], ir: 'vala_fim' },
        { t: 'Voltar para a tenda e deixar os aprendizes com as pás', fim: true }
      ]
    },
    vala_fim: {
      txt: 'De manhã, a vala está quieta, coberta de cal nova, e os aprendizes dormem em cima das pás. Um deles dá a {voces} uma ficha de madeira com um número: dá direito a uma maca, um dia, se precisarem. — Todo mundo precisa — diz ele, e volta a dormir.',
      fx: [{ xp: 100 }],
      op: [
        { t: 'Guardar a ficha de madeira', fim: true },
        { t: 'Devolver a ficha para quem precisar primeiro', fim: true }
      ]
    }
  }
});

C.rumor({ reg: 'planicie_rubra', txt: 'Nas Tendas dos Serradores, perto do Acampamento Rubro, os cirurgiões dos dois exércitos trocam serras entre si. Atrás das tendas há uma vala de braços e pernas que se mexe à noite, e os aprendizes vigiam com pás.', descobre: 'm2_serradores' });

/* ======================================================================
   MERCADO DOS DESPOJOS (Planície Rubra)
   ====================================================================== */
C.pnj('l_despojos_hedwig', { n: 'Hedwig Mardel', desc: 'Viúva de Durnhal que reconheceu no Mercado dos Despojos as botas do marido morto.' });
C.pnj('l_despojos_benno', { n: 'Benno Toco', desc: 'Desertor que vende calçados de mortos no Mercado dos Despojos. Tem um filho descalço.' });

C.chegada('m2_despojos', { cena: 'l_despojos', uma: 1 });
C.cena('l_despojos', {
  t: 'As Botas do Oficial',
  nos: {
    ini: {
      txt: [
        'O Mercado dos Despojos ocupa uma várzea inteira, em bancas de tábua sobre cavaletes, e tudo o que se vende ali já foi de um morto. Botas em pilhas amarradas pelos cadarços. Espadas vendidas a peso, numa balança de feira. Vidros cheios de dentes, separados por tamanho. Estandartes dos dois exércitos dobrados como cobertor, a duas peças o par.',
        'Numa banca de calçados, uma viúva de Durnhal, Hedwig Mardel, segura pelo cano uma bota de oficial com uma ferradura pequena pregada no salto, e chora sem barulho. — Eu mesma preguei essa ferradura, para dar sorte. A linha não devolve o corpo. Quero pôr as botas no nicho dele, pelo menos.',
        'O vendedor, um desertor magro chamado Benno Toco, segura o outro pé e não solta. — Achado de campo é de quem achou. É a lei do mercado, e é a única que a gente tem. — Atrás dele, descalço, um menino de uns oito anos esfrega os pés frios um no outro. As botas iam ser dele.'
      ],
      fx: [{ flag: 'l_c_despojos' }],
      op: [
        { t: 'Comprar as botas para a viúva (5 po)', se: { ouro: 5 }, mostrar: 'Faltam 5 po.', fx: [{ ouro: -5 }], ir: 'compradas' },
        { t: 'Comprar as botas para a viúva e outro par para o menino (8 po)', se: { ouro: 8 }, mostrar: 'Faltam 8 po.', fx: [{ ouro: -8 }], ir: 'dois_pares' },
        { t: 'Mandar o vendedor entregar as botas de graça', teste: { per: 'intimidacao', cd: 13 }, ok: 'tomadas', falha: 'mercado' },
        { t: 'Respeitar a lei do mercado e seguir', ir: 'lei' }
      ]
    },
    compradas: {
      txt: 'Benno conta as moedas, morde uma, e entrega o outro pé sem olhar para o filho. Hedwig abraça as botas como se fossem o marido inteiro e vai embora pela várzea, de cabeça erguida, como se anda em Durnhal. O menino continua esfregando os pés.',
      fx: [{ rep: 'povo', v: 1 }],
      op: [
        { t: 'Comprar um par pequeno para o menino, agora (3 po)', se: { ouro: 3 }, mostrar: 'Faltam 3 po.', fx: [{ ouro: -3 }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Seguir pelo mercado', fim: true },
        { t: 'Dizer ao menino que a guerra ainda vai deixar muitas botas', fim: true }
      ]
    },
    dois_pares: {
      txt: [
        'A viúva leva as botas do marido. O menino ganha um par de botinhas de tambor de alguma companhia, com o nome de outro menino escrito por dentro a carvão, e sai pulando pela várzea para mostrar a alguém. Benno olha para {voces} desconfiado, como quem procura o preço escondido.',
        'Não achando, ele tira de baixo da banca um vidrinho com um dente de ouro e põe na mão de {lider}. — Para não ficar devendo. Na Planície, quem fica devendo vai para a vala.'
      ],
      fx: [{ rep: 'povo', v: 2 }, { xp: 75 }, { ouro: 4 }],
      op: [
        { t: 'Aceitar o dente de ouro', fim: true },
        { t: 'Devolver o dente para o menino', fx: [{ ouro: -4 }], fim: true }
      ]
    },
    tomadas: {
      txt: 'Benno entrega as botas, tremendo, e o mercado inteiro vê. A viúva agradece de olhos baixos e vai embora depressa. O menino descalço olha para {voces} com uma coisa que, aos oito anos, ainda não sabe que se chama ódio.',
      fx: [{ rep: 'povo', v: -1 }],
      op: [
        { t: 'Deixar uma moeda na banca, por vergonha', fx: [{ ouro: -1 }], fim: true },
        { t: 'Seguir pelo mercado sem olhar para trás', fim: true }
      ]
    },
    mercado: {
      txt: 'Benno assobia. Das bancas vizinhas saem outros desertores, de faca na mão e botas de mortos nos pés, porque a lei do mercado é a única que eles têm e eles a defendem. — Ou paga, ou some — diz um deles.',
      op: [
        { t: 'Enfrentar os desertores do mercado', luta: { inim: [['bandido', 4]], ok: 'tomadas', fuga: 'lei', titulo: 'A lei do mercado' } },
        { t: 'Recuar e deixar como está', ir: 'lei' }
      ]
    },
    lei: {
      txt: 'Hedwig solta a bota, devagar, um dedo de cada vez. Ela não discute: em Durnhal ninguém discute com uma lei, mesmo com a lei dos outros. Vai embora pela várzea com as mãos vazias, e o menino calça as botas do oficial, que lhe chegam até a coxa.',
      op: [
        { t: 'Seguir pelo mercado', fim: true },
        { t: 'Alcançar a viúva e caminhar um pouco ao lado dela', fx: [{ rep: 'povo', v: 1 }], fim: true }
      ]
    }
  }
});

C.rumor({ reg: ['planicie_rubra', 'terra_magra', 'aelvarin'], txt: 'Tudo o que se tira dos mortos da Planície vai parar no Mercado dos Despojos: botas em pilhas, espadas a peso, dentes em vidros. Dizem que lá dá para vestir um exército inteiro, para quem não se importa com o cheiro.', descobre: 'm2_despojos' });
