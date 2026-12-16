/* Crônicas de Vaelmor — eventos e rumores, parte 3: Terra Magra e Cinzal. Prefixo e_. */
'use strict';
C.arquivo('eventos');

/* ======================================================================
   TERRA MAGRA (nível 3 a 6)
   ====================================================================== */

/* ---------- Os coletores do grão ---------- */
C.evento({ id: 'e_magra_coletores', reg: 'terra_magra', p: 2, se: { semFlag: 'imp_ferro_morto' }, cena: 'e_magra_coletores' });
C.cena('e_magra_coletores', {
  t: 'A Semente do Ano Que Vem',
  nos: {
    ini: {
      txt: [
        'Os coletores do Imperador reviram uma casa de taipa na beira da estrada: dois soldados de Ferro de armadura completa e um escrivão com uma balança. Jogam no chão os colchões, furam as paredes com a lança, abrem a barriga de um porco morto para ver se tem grão dentro.',
        'Atrás da casa, uma menina de uns doze anos corre até o grupo com um saco pequeno nos braços e o empurra para a primeira mão que encontra. — Por favor — ela diz. — É a semente do ano que vem.',
        'O escrivão olha para a estrada.'
      ],
      op: [
        { t: 'Esconder o saco debaixo da capa', teste: { per: 'prestidigitacao', cd: 13 }, ok: 'escondido', falha: 'achado' },
        { t: '[Soldado de Durnhal] Mostrar a insígnia e mandar os coletores seguirem viagem', se: { antecedente: 'soldado' }, ir: 'escondido' },
        { t: 'Enfrentar os coletores', luta: { inim: [['juramentado', 2]], ok: 'livres', fuga: 'achado', titulo: 'Os coletores do grão' } },
        { t: 'Entregar o saco ao escrivão', fx: [{ ouro: 3 }, { rep: 'ferro', v: 1 }, { rep: 'povo', v: -1 }, { trevas: 1, em: 'escolher' }], fim: true }
      ]
    },
    escondido: {
      txt: [
        'O escrivão passa os olhos pelo grupo, demora um instante a mais em quem segura a capa fechada e decide que não vale a pena. Os coletores levam o porco e duas galinhas. Na saída, um deles cospe na porta.',
        'Quando a poeira assenta, a menina pega o saco de volta e conta as sementes ali mesmo, uma por uma, na palma da mão.'
      ],
      fx: [{ rep: 'povo', v: 1 }, { xp: 50 }],
      op: [
        { t: 'Ajudar a família a esconder a semente num lugar melhor', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Aceitar a sopa rala que a mãe oferece', fx: [{ cura: '1d6', em: 'todos' }], fim: true }
      ]
    },
    achado: {
      txt: [
        'O escrivão encontra o saco antes de qualquer explicação. Pesa, anota, sorri. — Ocultação de tributo — diz, e aponta a casa para os soldados.',
        'Eles levam o pai. A menina não chora. Olha para o grupo como quem tenta entender de que lado ele estava.'
      ],
      fx: [{ rep: 'povo', v: -1 }],
      op: [
        { t: 'Ir atrás dos soldados', luta: { inim: [['juramentado', 2]], ok: 'livres', fuga: 'achado', titulo: 'Os coletores do grão' } },
        { t: 'Seguir viagem sem olhar para a menina', fim: true }
      ]
    },
    livres: {
      txt: [
        'Os dois soldados caem pesados, com o barulho de panela que armadura faz quando cai. O escrivão foge pela estrada abraçado à balança, e ninguém corre atrás dele.',
        'A família sabe o que vem agora: outros soldados, mais perguntas, uma forca. O pai começa a juntar as coisas na mesma hora.'
      ],
      fx: [{ rep: 'ferro', v: -2 }, { rep: 'povo', v: 2 }, { ouro: 8 }],
      op: [
        { t: 'Ajudar a família a fugir para longe do Celeiro', fx: [{ dias: 1 }], fim: true },
        { t: 'Enterrar as armaduras e apagar os rastros', fim: true },
        { t: 'Ir atrás do escrivão antes que ele chegue ao Celeiro', fx: [{ trevas: 1, em: 'escolher' }], fim: true }
      ]
    }
  }
});

/* ---------- A panela da aldeia ---------- */
C.evento({ id: 'e_magra_panela', reg: 'terra_magra', p: 2, cena: 'e_magra_panela' });
C.cena('e_magra_panela', {
  t: 'A Panela Que Nunca Esfria',
  nos: {
    ini: {
      txt: [
        'Numa aldeia de beira de estrada, a panela comunitária ferve na praça. Os aldeões, magros como cabides, convidam o grupo com uma alegria que dá medo. Há carne no ensopado. Carne de verdade, em pedaços grandes, numa terra onde não se vê uma galinha há meses.',
        '— Come, come — diz o velho que mexe a panela. — Aqui ninguém passa fome. Aqui a gente cuida de quem fica.',
        'Numa casa da praça, a porta está pregada com tábuas por fora.'
      ],
      op: [
        { t: 'Comer o ensopado', ir: 'comeu' },
        { t: 'Olhar a carne de perto antes de comer', teste: { per: 'medicina', cd: 13 }, ok: 'carne', falha: 'comeu' },
        { t: 'Perguntar quem está na casa pregada', ir: 'casa' },
        { t: 'Recusar com educação e seguir', fim: true }
      ]
    },
    comeu: {
      txt: [
        'A carne é macia e doce, um pouco mais doce do que devia. Todo mundo repete. Os aldeões olham comer com uma satisfação esquisita, como quem vê uma conta ser paga.',
        'Na hora de ir embora, o velho embrulha um pedaço para a viagem e não aceita moeda nenhuma.'
      ],
      fx: [{ cura: '1d8', em: 'todos' }, { item: 'racao', q: 2 }],
      op: [
        { t: 'Agradecer e seguir viagem', fim: true },
        { t: 'Perguntar, já na saída, de que bicho era a carne', ir: 'carne' }
      ]
    },
    casa: {
      txt: [
        'O velho para de mexer a panela. — A família da casa pregada está doente — diz. — Estamos esperando.',
        'Lá de dentro vem um barulho de unhas na madeira e uma voz rouca que repete um nome. Não dá para saber se quem chama ainda está vivo.'
      ],
      op: [
        { t: 'Arrancar as tábuas', luta: { inim: [['carnical', 3]], ok: 'carne', fuga: 'carne', titulo: 'A casa pregada' } },
        { t: 'Deixar a casa como está e sentar para comer', ir: 'comeu' },
        { t: 'Ir embora da aldeia', fim: true }
      ]
    },
    carne: {
      txt: [
        'O velho não tenta esconder mais nada. Aponta a panela com a colher. No fundo, entre os pedaços, há um dente com obturação de chumbo.',
        '— Estavam doentes — diz, sem levantar a voz. — Os da casa pregada vão para a panela quando pararem de chamar. Assim não voltam, e as crianças comem. O Celeiro do Rei está cheio de pão. A gente não come pão faz dois anos.'
      ],
      op: [
        { t: 'Virar a panela no chão', fx: [{ rep: 'povo', v: -1 }], fim: true },
        { t: 'Deixar umas moedas para eles comprarem grão (5 po)', se: { ouro: 5 }, mostrar: 'Falta dinheiro.', fx: [{ ouro: -5 }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Deixar a aldeia comer em paz e ir embora', fim: true }
      ]
    }
  }
});

/* ---------- Crias da fome ---------- */
C.evento({ id: 'e_magra_crias', reg: 'terra_magra', p: 2, cena: 'e_magra_crias' });
C.cena('e_magra_crias', {
  t: 'A Vaca Que Se Mexe',
  nos: {
    ini: {
      txt: [
        'No meio da estrada, uma vaca morta incha ao sol. Ela se mexe. Não a vaca: o que está dentro dela. A barriga sobe e desce, e de um rasgo no couro sai uma coisa branca, cega, do tamanho de um gato, que fareja o ar e abre uma boca redonda cheia de dentes.',
        'Um lavrador com uma enxada espera na beira do campo. — Saem de onde tem carne — diz. — Depois vão para onde tem gente.'
      ],
      op: [
        { t: 'Atacar antes que saiam todas', luta: { inim: [['larva_fome', 4]], ok: 'campo', fuga: 'fome' } },
        { t: 'Queimar a carcaça com fogo alquímico', se: { item: 'fogo_alquimico' }, fx: [{ tira: 'fogo_alquimico' }], ir: 'campo' },
        { t: 'Cercar a vaca com palha seca e atear fogo', teste: { per: 'sobrevivencia', cd: 13 }, ok: 'campo', falha: 'fome' },
        { t: 'Seguir pela estrada, bem longe da vaca', fim: true }
      ]
    },
    campo: {
      txt: [
        'As crias morrem guinchando como leitões. Da vaca não sobra nada que preste, mas o lavrador agradece mesmo assim e oferece o que tem: um pedaço de pão escuro e um aviso.',
        '— O Celeiro está mandando os coletores de novo. Amanhã, não sigam pela estrada principal.'
      ],
      fx: [{ item: 'racao' }, { xp: 50 }],
      op: [
        { t: 'Agradecer e seguir por outro caminho', fim: true },
        { t: 'Devolver o pão, que ele precisa mais', fx: [{ tira: 'racao' }, { rep: 'povo', v: 1 }], fim: true }
      ]
    },
    fome: {
      txt: ['Uma das crias acerta uma mordida, e a fome entra com ela: uma fome que não é da barriga, que enche a boca de saliva olhando o braço do companheiro do lado. As crias somem no trigo cinzento, para onde tem gente.'],
      fx: [{ cond: 'faminto', em: 'aleatorio' }],
      op: [
        { t: 'Ir atrás delas no trigo', luta: { inim: [['larva_fome', 4]], ok: 'campo', fuga: 'fome' } },
        { t: 'Avisar o lavrador e seguir viagem', fim: true }
      ]
    }
  }
});

/* ---------- O ogro que cozinha ---------- */
C.evento({ id: 'e_magra_ogro', reg: 'terra_magra', p: 1, se: { nivel: 3 }, cena: 'e_magra_ogro' });
C.cena('e_magra_ogro', {
  t: 'O Ogro de Avental',
  nos: {
    ini: {
      txt: [
        'No fim de uma ponte de pedra, um ogro de avental mexe um caldeirão do tamanho de uma banheira. Dois salteadores magros cortam cebola ao lado dele. O cheiro é tão bom que alguém do grupo geme sem querer.',
        '— Pedágio — diz o ogro, com uma educação enorme. — Ouro não quero. Ouro não tempera nada. Quero comida. Três rações, e ninguém vira ingrediente.',
        'Um dos salteadores ri baixinho. O outro não ri, e olha para o tamanho das panelas.'
      ],
      op: [
        { t: 'Pagar o pedágio (3 rações)', se: { item: 'racao' }, mostrar: 'Sem ração para pagar.', fx: [{ tira: 'racao', q: 3 }], ir: 'jantar' },
        { t: 'Elogiar o cheiro e pedir a receita', teste: { per: 'persuasao', cd: 13 }, ok: 'jantar', falha: 'rio' },
        { t: 'Atacar o ogro', luta: { inim: [['ogro', 1], ['bandido', 2]], ok: 'caldeirao', fuga: 'rio' } },
        { t: 'Voltar e procurar outra ponte rio acima', fx: [{ dias: 1 }], fim: true }
      ]
    },
    jantar: {
      txt: [
        'O ogro sorri com todos os dentes. — Gente de bom gosto — diz, e serve uma concha para cada um, sem perguntar. É ensopado de nabo, toucinho e alguma coisa que pode ser coelho. É a melhor comida que alguém come em semanas.',
        'Antes da despedida, ele embrulha um pedaço de toucinho em folha de couve. — Para a estrada. Cozinheiro que deixa freguês com fome não é cozinheiro.'
      ],
      fx: [{ cura: '1d8', em: 'todos' }, { item: 'racao' }],
      op: [
        { t: 'Agradecer e seguir viagem de barriga cheia', fim: true },
        { t: 'Perguntar o que vai no ensopado quando falta coelho', fx: [{ log: 'Um ogro de avental cobra pedágio em comida numa ponte de Terra Magra. Quando falta coelho, ele pisca.' }], fim: true }
      ]
    },
    caldeirao: {
      txt: [
        'O ogro cai de cara no próprio caldeirão, e o ensopado transborda chiando nas pedras. Os salteadores fogem, ou não fogem a tempo.',
        'A comida está perfeita. No bolso do avental há um caderno de receitas com letra caprichada e, na última página, uma lista: nabo, toucinho, cebola, viajante.'
      ],
      fx: [{ item: 'racao', q: 3 }, { ouro: 10 }],
      op: [
        { t: 'Comer o ensopado, que seria pecado desperdiçar', fx: [{ cura: '1d8', em: 'todos' }], fim: true },
        { t: 'Virar o caldeirão no rio sem olhar o fundo', fim: true }
      ]
    },
    rio: {
      txt: ['A saída mais rápida da ponte é o rio, e todo mundo acaba nele, de um jeito ou de outro: pulando, empurrado ou atropelado pela concha do ogro. A correnteza é fria e rasa e larga o grupo meia légua abaixo, sem chapéu e com a dignidade em pedaços.'],
      fx: [{ dano: '1d6', t: 'cont', em: 'aleatorio' }],
      op: [
        { t: 'Voltar à ponte e acertar as contas', luta: { inim: [['ogro', 1], ['bandido', 2]], ok: 'caldeirao', fuga: 'rio' } },
        { t: 'Seguir pela margem, pingando', fim: true }
      ]
    }
  }
});

/* ---------- Mundo: reputação com o povo ---------- */
C.evento({ id: 'e_magra_presente', reg: 'terra_magra', p: 3, se: { rep: ['povo', '>=', 3] }, cena: 'e_magra_presente' });
C.cena('e_magra_presente', {
  t: 'O Pano com Pão',
  nos: {
    ini: {
      txt: [
        'Na entrada de uma aldeia de lavradores, alguém reconhece o grupo e grita. Logo há gente na estrada, magra, descalça, sorrindo. As histórias sobre o grupo correm de vila em vila, e cresceram no caminho.',
        'Uma velha estende um pano com pão de cevada e um queijo pequeno. Um menino traz um odre de água. Tudo o que a aldeia tem para uma semana está naquele pano.',
        '— Para a estrada — diz a velha. — E, se puderem, lá no morro tem lobo. Já levaram dois.'
      ],
      op: [
        { t: 'Aceitar o presente', fx: [{ item: 'racao', q: 3 }], ir: 'morro' },
        { t: 'Recusar com jeito: a aldeia precisa mais', fx: [{ rep: 'povo', v: 1 }], ir: 'morro' },
        { t: 'Aceitar só a água e perguntar dos lobos', ir: 'morro' }
      ]
    },
    morro: {
      txt: ['O morro fica a meia hora dali. As pegadas dos lobos têm o tamanho de um prato. No caminho há um sapato pequeno, só um, sem sangue. A velha não falou de criança. Talvez não tenha tido coragem.'],
      op: [
        { t: 'Subir o morro e caçar os lobos', luta: { inim: [['lobo_atroz', 2]], ok: 'pele', fuga: 'desce' } },
        { t: 'Explicar à aldeia que não dá para ficar', fim: true }
      ]
    },
    pele: {
      txt: [
        'Os lobos atrozes custam a morrer e morrem com os dentes fechados em alguma coisa. No covil, debaixo de ossos de ovelha, não há nada que alguém queira encontrar, e ninguém procura muito.',
        'Na volta, a aldeia inteira espera na estrada. A velha não pergunta nada. Só segura a mão de cada um por um instante.'
      ],
      fx: [{ rep: 'povo', v: 1 }, { xp: 100 }],
      op: [
        { t: 'Ficar para a sopa da noite', fx: [{ descanso: 'curto' }], fim: true },
        { t: 'Seguir viagem antes que inventem mais histórias', fim: true }
      ]
    },
    desce: {
      txt: ['Os lobos são grandes demais, ou são muitos demais. Na descida, ninguém fala. A aldeia vê o grupo voltar e entende sem perguntar.'],
      fx: [{ rep: 'povo', v: -1 }],
      op: [
        { t: 'Subir de novo, antes que escureça', luta: { inim: [['lobo_atroz', 2]], ok: 'pele', fuga: 'desce' } },
        { t: 'Prometer voltar e ir embora', fim: true }
      ]
    }
  }
});

/* ---------- Mundo: a fome destruída ---------- */
C.evento({ id: 'e_magra_sem_fome', reg: 'terra_magra', p: 3, se: { aspecto: 'fome', v: 'destruido' }, cena: 'e_magra_sem_fome' });
C.cena('e_magra_sem_fome', {
  t: 'A Aldeia Que Esqueceu de Comer',
  nos: {
    ini: {
      txt: [
        'Nos campos de trigo cinzento, ninguém tem fome. É a primeira coisa que os lavradores contam, sorrindo. Desde a última lua a barriga não ronca, ninguém sonha com pão. Comer virou um costume, como lavar o rosto, e muita gente esquece.',
        'Estão mais magros do que nunca. Uma mulher, com os ossos do rosto marcando a pele, embala um bebê que chora sem parar. — Chora à toa — ela diz, tranquila. — Não pode ser fome. Ninguém mais sente fome.'
      ],
      op: [
        { t: 'Obrigar a mãe a comer, para o leite voltar', se: { item: 'racao' }, mostrar: 'Sem comida para dar.', fx: [{ tira: 'racao' }, { rep: 'povo', v: 1 }], ir: 'sino' },
        { t: 'Explicar à aldeia que todos estão morrendo de fome sem sentir', teste: { per: 'persuasao', cd: 14 }, ok: 'sino', falha: 'riso' },
        { t: 'Seguir viagem: cada aldeia com seus problemas', fim: true }
      ]
    },
    sino: {
      txt: [
        'A mãe come sem vontade, mastigando como quem obedece. Depois de um tempo, o leite volta e o bebê se cala. A aldeia olha aquilo como quem vê mágica.',
        'Até o anoitecer, o grupo ajuda a montar uma regra: um sino na praça, três vezes por dia, e todo mundo come, querendo ou não. É ridículo. Vai salvar a aldeia.'
      ],
      fx: [{ rep: 'povo', v: 2 }, { xp: 100 }],
      op: [
        { t: 'Ficar para tocar o sino pela primeira vez', fx: [{ dias: 0.5 }], fim: true },
        { t: 'Seguir viagem e avisar a próxima aldeia', fx: [{ log: 'Desde que a fome deixou de existir, ninguém em Terra Magra sente vontade de comer. Estão morrendo magros e contentes.' }], fim: true }
      ]
    },
    riso: {
      txt: [
        'Os lavradores riem com carinho, como quem ri de criança com medo de trovão. — Fome? — diz o velho. — Fome acabou. Não sente quem não tem.',
        'Na beira do campo, um homem está sentado no trigo, muito magro, sorrindo. Faz três dias que não levanta. Ninguém acha estranho.'
      ],
      op: [
        { t: 'Deixar comida na porta da mãe, sem dizer nada', se: { item: 'racao' }, fx: [{ tira: 'racao' }], ir: 'sino' },
        { t: 'Desistir e seguir', fim: true },
        { t: 'Rir junto, porque não há mais nada a fazer', fim: true }
      ]
    }
  }
});

/* ---------- Rumores de Terra Magra ---------- */
C.rumor({ reg: 'terra_magra', txt: 'O Celeiro do Rei tem grão para alimentar a Terra Magra por três anos. Os soldados de lá jogam o pão velho para os porcos, e os porcos do Celeiro são os únicos bichos gordos da região.' });
C.rumor({ reg: 'terra_magra', txt: 'Em Grãoseco, a panela da praça nunca esfria. Quem some da aldeia nunca é procurado. As duas coisas não têm relação nenhuma, dizem todos, muito depressa.' });
C.rumor({ reg: 'terra_magra', txt: 'Existe um salão no meio do campo onde a mesa nunca fica vazia. Quem senta para comer não levanta. Os poucos que voltaram voltaram gordos, e não falam mais com ninguém.' });
C.rumor({ reg: 'terra_magra', txt: 'A Estalagem do Meio-Caminho tem uma lei antiga: dentro dela ninguém mata ninguém. Do lado de fora da porta, o estalajadeiro aluga pás.' });
C.rumor({ reg: 'terra_magra', txt: 'Os coletores pesam o grão numa balança com uma pedra presa embaixo do prato. Todo mundo sabe. Quem reclama vai para a balança da forca, que não tem pedra nenhuma.' });

/* ======================================================================
   CINZAL (nível 5 a 8)
   ====================================================================== */

/* ---------- O que queimou demais ---------- */
C.evento({ id: 'e_cinzal_queimado', reg: 'cinzal', p: 2, cena: 'e_cinzal_queimado' });
C.cena('e_cinzal_queimado', {
  t: 'O Que Queimou Demais',
  nos: {
    ini: {
      txt: [
        'Na estrada de cinza, catadores do Posto da Brasa arrastam um homem pelos braços. Ele está queimado da cabeça aos pés, a pele preta e rachada, mas fala, e pede que não o levem. — Ainda estou vivo — repete. — Olhem. Ainda estou vivo.',
        'A líder dos catadores, uma mulher sem sobrancelhas chamada Brásia, explica sem raiva: queimadura assim levanta. Talvez hoje, talvez daqui a um mês. Ninguém dorme ao lado de quem vai levantar em brasa. A regra já salvou o Posto mais de uma vez.',
        'Eles vão deixá-lo nas dunas negras, com um odre de água.'
      ],
      op: [
        { t: 'Convencer Brásia a deixar o homem com o grupo', teste: { per: 'persuasao', cd: 13 }, ok: 'leva', falha: 'dunas' },
        { t: '[Clérigo] Rezar sobre as queimaduras e assumir a responsabilidade por ele', se: { classe: 'clerigo' }, fx: [{ rep: 'igreja', v: 1 }], ir: 'leva' },
        { t: 'Acompanhar os catadores até as dunas', ir: 'dunas' },
        { t: 'Deixar os catadores cumprirem a regra', fim: true }
      ]
    },
    leva: {
      txt: [
        'Brásia cede e cospe na cinza. — Agora ele é problema de quem quis — diz, e vai embora com os outros.',
        'Ele se chama Tobias, era vidreiro, e passa o caminho contando como era Qal-Vitra antes, do jeito que o avô contava. À noite, pede para dormir longe do fogo.'
      ],
      op: [
        { t: 'Vigiar Tobias a noite inteira', ir: 'noite' },
        { t: 'Deixá-lo dormir longe e dormir também', fx: [{ dano: '2d6', t: 'fogo', em: 'aleatorio' }], ir: 'noite' }
      ]
    },
    noite: {
      txt: [
        'De madrugada, a pele de Tobias começa a brilhar por dentro, como carvão quando alguém sopra. Ele acorda, olha as próprias mãos e entende antes de todo mundo.',
        '— Antes que eu esqueça quem sou — ele diz. — Por favor.'
      ],
      op: [
        { t: 'Fazer o que ele pede, rápido e limpo', fx: [{ xp: 50 }], ir: 'dunas' },
        { t: 'Segurar a mão dele até o fim e lutar com o que sobrar', luta: { inim: [['inquieto_chamas', 1], ['brasa_viva', 2]], ok: 'dunas', fuga: 'dunas', titulo: 'O que sobrou de Tobias' } },
        { t: 'Deixar Tobias no escuro e fugir', fx: [{ trevas: 1, em: 'escolher' }], fim: true }
      ]
    },
    dunas: {
      txt: [
        'Mais adiante, a estrada passa pelas dunas negras. Ali vive quem queimou demais: uns ainda vivos, outros não mais, sentados juntos em volta de um fogo de que não precisam. Acenam de longe, sorrindo com o que sobrou da boca.',
        'Ninguém ali ataca ninguém. Quando alguém levanta em brasa, os outros o abraçam até ele lembrar quem era. Às vezes funciona.'
      ],
      op: [
        { t: 'Deixar água e comida para os queimados (2 rações)', se: { item: 'racao' }, fx: [{ tira: 'racao', q: 2 }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Acenar de volta e seguir', fim: true },
        { t: 'Passar depressa, sem olhar', fim: true }
      ]
    }
  }
});

/* ---------- A estátua que sussurra ---------- */
C.evento({ id: 'e_cinzal_estatua', reg: 'cinzal', p: 2, cena: 'e_cinzal_estatua' });
C.cena('e_cinzal_estatua', {
  t: 'A Estátua Que Sussurra',
  nos: {
    ini: {
      txt: [
        'Na beira da estrada, perto das ruínas, há uma estátua de vidro escuro: uma mulher abraçada a uma criança, as duas derretidas uma na outra. O vidro está quente. De perto, ouve-se um sussurro lá dentro, repetindo a mesma frase numa língua que ninguém fala há trezentos anos.',
        'Um catador passa com uma marreta no ombro. — Vidro de Qal-Vitra vale bem — diz. — Essa aí dá umas vinte peças, se quebrar direito.'
      ],
      op: [
        { t: 'Tentar entender o que a mulher sussurra', teste: { per: 'historia', cd: 14 }, ok: 'frase', falha: 'racha' },
        { t: 'Mandar o catador seguir caminho', teste: { per: 'intimidacao', cd: 12 }, ok: 'frase', falha: 'racha' },
        { t: 'Deixar o catador quebrar a estátua e ficar com uma parte', fx: [{ ouro: 10 }, { trevas: 1, em: 'escolher' }], ir: 'racha' },
        { t: 'Seguir caminho', fim: true }
      ]
    },
    frase: {
      txt: [
        'Com o catador longe, as palavras ficam mais claras. É a língua velha de Qal-Vitra, e alguém do grupo reconhece um pedaço de livro antigo. A mulher repete, há trezentos anos, a mesma coisa:',
        '— Não abram a porta. São os nossos vizinhos. Não abram a porta.'
      ],
      op: [
        { t: 'Cobrir a estátua com um pano, para ninguém quebrar', fx: [{ xp: 50 }], fim: true },
        { t: 'Anotar a frase e seguir', fx: [{ xp: 50 }, { log: 'Uma estátua de vidro perto de Qal-Vitra repete há trezentos anos: não abram a porta, são os nossos vizinhos.' }], fim: true }
      ]
    },
    racha: {
      txt: ['O vidro racha com um estalo de osso. Sai calor, sai fumaça, e duas figuras em brasa se desprendem da estátua, ainda abraçadas. Depois se soltam. Depois não se reconhecem mais.'],
      op: [
        { t: 'Lutar contra os mortos em chamas', luta: { inim: [['inquieto_chamas', 2]], ok: 'cacos', fuga: 'cacos' } },
        { t: 'Correr para longe da fumaça', ir: 'cacos' }
      ]
    },
    cacos: {
      txt: ['O vidro esfria na estrada. Os dois vultos em brasa já não estão ali: caídos, ou andando pelas dunas, abraçados de novo. Ninguém viu direito na fumaça. O catador sumiu com a parte dele.'],
      op: [
        { t: 'Juntar os cacos maiores para vender', fx: [{ ouro: 8 }], fim: true },
        { t: 'Deixar os cacos onde estão', fim: true }
      ]
    }
  }
});

/* ---------- A caravana de cinza ---------- */
C.evento({ id: 'e_cinzal_caravana', reg: 'cinzal', p: 2, cena: 'e_cinzal_caravana' });
C.cena('e_cinzal_caravana', {
  t: 'A Caravana de Cinza',
  nos: {
    ini: {
      txt: [
        'Uma caravana de mulas carregadas de sacos de cinza atravessa o campo de vidro rachado. Cinza de Qal-Vitra vale bem em Sahrim: os gnomos dizem que guarda as lembranças de quem queimou. Os condutores cantam alto para espantar o que mora nas fendas.',
        'Não adianta. Das fendas sobem pontos de luz, pequenos, que dançam no ar e depois mergulham nas mulas. A primeira mula pega fogo por dentro e grita como gente.'
      ],
      op: [
        { t: 'Lutar contra as brasas vivas', luta: { inim: [['brasa_viva', 4]], ok: 'salvos', fuga: 'perdidos' } },
        { t: 'Cortar as cordas e espantar as mulas para longe das fendas', teste: { per: 'adestrar', cd: 13 }, ok: 'salvos', falha: 'perdidos' },
        { t: 'Sair do caminho e deixar a caravana queimar', ir: 'perdidos' }
      ]
    },
    salvos: {
      txt: [
        'As brasas se apagam uma a uma, chiando na cinza como água em ferro quente. Duas mulas se perderam, e um condutor, que não quis largar a carga.',
        'O dono da caravana, um tiefling de mãos enfaixadas, paga do jeito que pode: moedas e dois potes de unguento de cinza, a única coisa que fecha queimadura em Cinzal, ele jura.'
      ],
      fx: [{ ouro: 12 }, { item: 'e_unguento_cinza', q: 2 }],
      op: [
        { t: 'Ajudar a enterrar o condutor', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Seguir com a caravana até o fim do vidro', fim: true }
      ]
    },
    perdidos: {
      txt: [
        'A caravana queima inteira, mulas, sacos e gente, e a cinza que carregavam volta para o chão de onde saiu. O fogo não faz barulho de fogo. Faz barulho de gente falando baixo.',
        'No fim, só o dono da caravana sobra de pé, olhando para as mãos enfaixadas.'
      ],
      op: [
        { t: 'Dar ao homem um pouco de comida e água', se: { item: 'racao' }, fx: [{ tira: 'racao' }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Revirar os restos atrás do que não queimou', fx: [{ ouro: 6 }, { trevas: 1, em: 'escolher' }], fim: true },
        { t: 'Seguir em silêncio', fim: true }
      ]
    }
  }
});

/* ---------- O altar das moedas ---------- */
C.evento({ id: 'e_cinzal_altar', reg: 'cinzal', p: 1, se: { nivel: 5 }, cena: 'e_cinzal_altar' });
C.cena('e_cinzal_altar', {
  t: 'O Altar das Moedas',
  nos: {
    ini: {
      txt: [
        'Num arco de pedra que sobrou de um templo, duas gárgulas de pedra preta vigiam um altar. No altar, moedas de ouro derretidas umas nas outras formam uma poça dura e brilhante, com dedos de gente presos dentro, como moscas em âmbar.',
        'Os catadores contam que quem tenta pegar o ouro do altar nunca chega ao Posto. Contam também que as gárgulas só olham para quem olha para o ouro.'
      ],
      op: [
        { t: 'Arrancar o ouro do altar', luta: { inim: [['gargula', 2]], ok: 'ouro', fuga: 'fuga' } },
        { t: 'Pegar o ouro de olhos fechados', teste: { atr: 'des', cd: 14 }, ok: 'ouro', falha: 'acordam' },
        { t: 'Deixar o altar como está', fim: true }
      ]
    },
    acordam: {
      txt: ['Alguém abre os olhos no pior momento. As gárgulas viram a cabeça ao mesmo tempo, com um barulho de túmulo sendo aberto.'],
      op: [
        { t: 'Lutar', luta: { inim: [['gargula', 2]], ok: 'ouro', fuga: 'fuga' } },
        { t: 'Largar tudo e correr', ir: 'fuga' }
      ]
    },
    ouro: {
      txt: ['O ouro do altar sai inteiro, numa peça só, pesada como uma criança. Os dedos presos dentro não se soltam. Num deles, um anel de casamento.'],
      fx: [{ ouro: 40 }],
      op: [
        { t: 'Quebrar os dedos para fora e enterrá-los', fx: [{ rep: 'igreja', v: 1 }], fim: true },
        { t: 'Vender tudo do jeito que está, com dedos e anel', fx: [{ ouro: 10 }], fim: true }
      ]
    },
    fuga: {
      txt: ['As gárgulas não perseguem para longe do arco. Ficam lá em cima, imóveis de novo, olhando o ouro, esperando o próximo.'],
      op: [
        { t: 'Voltar e tentar outra vez', luta: { inim: [['gargula', 2]], ok: 'ouro', fuga: 'fuga' } },
        { t: 'Seguir viagem de mãos vazias', fim: true }
      ]
    }
  }
});

/* ---------- O batismo de brasa ---------- */
C.evento({ id: 'e_cinzal_batismo', reg: 'cinzal', p: 1, se: { nivel: 5 }, cena: 'e_cinzal_batismo' });
C.cena('e_cinzal_batismo', {
  t: 'O Batismo de Brasa',
  nos: {
    ini: {
      txt: [
        'Numa praça de vidro derretido, nas bordas da cidade queimada, homens de capuz cinzento descem um rapaz amarrado até uma fenda onde o fogo nunca apagou. Ele não resiste. Canta junto com eles.',
        '— O fogo de Qal-Vitra não termina nada — diz um dos encapuzados, com uma sineta na mão. — Ele mostra. Quem queima aqui vê o fim do mundo antes de todo mundo. Quer ver também?',
        'A corda que segura o rapaz já está chamuscada.'
      ],
      op: [
        { t: 'Atacar os encapuzados e puxar o rapaz', luta: { inim: [['sineiro', 2], ['cultista', 3]], ok: 'puxado', fuga: 'brasa' } },
        { t: 'Assistir ao batismo até o fim', ir: 'brasa' },
        { t: 'Seguir caminho antes que eles ofereçam de novo', fim: true }
      ]
    },
    puxado: {
      txt: [
        'O rapaz sai da fenda com as pernas queimadas até os joelhos e uma raiva enorme. — Eu ia ver! — grita. — Eu ia ver o fim!',
        'Depois ele chora, e depois dorme, e quando acorda não lembra de ter cantado.'
      ],
      fx: [{ xp: 100 }, { rep: 'sino', v: -1 }],
      op: [
        { t: 'Levar o rapaz até o Posto da Brasa', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Revistar os encapuzados caídos', fx: [{ ouro: 15 }, { log: 'Encapuzados com sinetas batizam gente no fogo de Qal-Vitra para que vejam o fim do mundo.' }], fim: true }
      ]
    },
    brasa: {
      txt: [
        'A corda arrebenta. O rapaz cai na fenda cantando, e a canção vira um grito, e o grito vira outra coisa. Quando ele sobe, sobe sozinho, em brasa, sorrindo, e os encapuzados se ajoelham.',
        '— Ele viu — sussurram. — Ele viu.'
      ],
      op: [
        { t: 'Ir embora antes que o batizado olhe para o grupo', fim: true },
        { t: 'Perguntar ao batizado o que ele viu', fx: [{ dano: '2d6', t: 'psi', em: 'lider' }, { log: 'Um rapaz batizado no fogo de Qal-Vitra disse ter visto o fim do mundo. Disse que é bonito e que tem som de sino.' }], fim: true }
      ]
    }
  }
});

/* ---------- Mundo: a cinza destruída ---------- */
C.evento({ id: 'e_cinzal_esfriou', reg: 'cinzal', p: 3, se: { aspecto: 'cinza', v: 'destruido' }, cena: 'e_cinzal_esfriou' });
C.cena('e_cinzal_esfriou', {
  t: 'Quando Qal-Vitra Esfriou',
  nos: {
    ini: {
      txt: [
        'O brilho alaranjado atrás das dunas negras sumiu. Pela primeira vez em trezentos anos, Qal-Vitra está fria. A cinza não cai mais morna: cai cinzenta e leve, como cinza de verdade.',
        'Os queimados que andavam pelas ruas pararam onde estavam e se desfizeram em pó, devagar, de pé, sem dor. No Posto da Brasa os catadores comemoraram por um dia e passaram o segundo fazendo contas: sem fogo, o vidro racha, e o ouro derretido fica exposto. A cidade inteira está aberta para quem chegar primeiro.',
        'Na estrada, uma família de Sahrim passa com pás e sacos vazios. Atrás dela, outra. Atrás, cinquenta.'
      ],
      op: [
        { t: 'Garimpar ouro nas ruas recém-esfriadas', ir: 'saque' },
        { t: 'Ficar no Posto e ajudar os catadores a organizar quem entra', fx: [{ rep: 'povo', v: 1 }, { dias: 1 }], fim: true },
        { t: 'Seguir viagem e deixar a corrida para os outros', fim: true }
      ]
    },
    saque: {
      txt: ['As ruas de vidro estalam sob as botas, cheias de gente cavando. Numa casa ainda fechada, o ouro escorreu pela escada como mel. Quando a primeira pá encosta nele, o ar esfria de repente, e duas figuras pálidas saem das paredes: os donos da casa, que já não queimam e não gostaram de acordar.'],
      op: [
        { t: 'Lutar pelos degraus de ouro', luta: { inim: [['espectro', 2]], ok: 'ouro', fuga: 'fuga' } },
        { t: 'Pedir licença aos mortos e sair da casa', ir: 'fuga' }
      ]
    },
    ouro: {
      txt: [
        'Quando as figuras pálidas se desfazem, o ouro da escada sai em placas. Na sala, sentados à mesa, há dois montinhos de pó.',
        'Na porta aparece uma velha com um papel dobrado em oito: um desenho de rua feito pela mãe dela, que ouviu da mãe dela. A casa é essa. — Faz trezentos anos que a família espera para enterrar — ela diz.'
      ],
      fx: [{ ouro: 30 }],
      op: [
        { t: 'Ajudar a velha a recolher o pó dos avós num pote', fx: [{ rep: 'povo', v: 1 }, { xp: 50 }], fim: true },
        { t: 'Dar à velha metade do ouro da escada', fx: [{ ouro: -15 }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Mandar a velha procurar outra casa', fx: [{ trevas: 1, em: 'escolher' }], fim: true }
      ]
    },
    fuga: {
      txt: ['Os mortos não seguem para fora da casa. Ficam na porta, pálidos, olhando a rua cheia de pás. Em outras casas, os gritos começam também. Qal-Vitra esfriou, mas não está vazia.'],
      op: [
        { t: 'Voltar para a casa e insistir', luta: { inim: [['espectro', 2]], ok: 'ouro', fuga: 'fuga' } },
        { t: 'Voltar à estrada e deixar a cidade para quem tiver coragem', fim: true }
      ]
    }
  }
});

/* ---------- Rumores de Cinzal ---------- */
C.rumor({ reg: 'cinzal', txt: 'Em Qal-Vitra há um palácio onde um rei de cinzas ainda dá audiências. Os catadores que entram com pedidos voltam com as mãos queimadas e uma resposta. Nunca é a resposta que queriam.' });
C.rumor({ reg: 'cinzal', txt: 'O ouro derretido de Qal-Vitra vale o dobro em Sahrim. Os gnomos compram tudo e dizem que o ouro de lá guarda o calor das lembranças de quem morreu queimado.' });
C.rumor({ reg: 'cinzal', txt: 'Os quatro impérios queimaram Qal-Vitra juntos. Foi a única coisa que fizeram juntos. Nas quatro capitais, nenhum livro de história fala disso, e quem pergunta muito vira catador.' });
C.rumor({ reg: 'cinzal', txt: 'No Posto da Brasa, quem tem queimadura demais é mandado embora antes de levantar. Os expulsos fizeram uma aldeia nas dunas negras e acenam de longe para os catadores, sorrindo com o que sobrou da boca.' });
C.rumor({ reg: 'cinzal', txt: 'Um catador achou na cinza um sino de bronze derretido pela metade. Vendeu por uma fortuna a um homem de capuz cinzento que pagou sem pechinchar. O catador morreu na semana seguinte. Ninguém sabe do quê.' });
