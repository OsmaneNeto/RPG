/* Crônicas de Vaelmor — os Aspectos da Morte, parte 4: Velhice (Aelvarin) e Traição (Ferrumgard). Prefixo a_.
   A Velhice se liga ao Dízimo sem mexer no estado da Imperatriz. A Traição vive na corte de Ferro sob outro nome;
   o Imperador só é mencionado, nunca entra em cena. */
'use strict';
C.arquivo('aspectos');

/* ======================================================================
   VELHICE — a Fiandeira dos Anos (Aelvarin)
   ====================================================================== */
C.pnj('a_nina', { n: 'Nina Saibro', desc: 'Órfã de nove anos da Clareira do Dízimo, de cabelo branco e tosse de velha. Paga em dobro porque não tem família.' });
C.pnj('a_olavo', { n: 'Mestre Olavo Gris', desc: 'Chefe da Clareira do Dízimo. Faz a lista da colheita de anos e nunca põe a própria família nela.' });

C.monstro('a_tecelao', { n: 'Tecelão de Anos', tipo: 'morto-vivo', nd: '2', ca: 12, pv: 38, m: [1, 2, 1, 0, 1, -2], imu: ['ven'], cimu: ['envenenado', 'amedrontado'],
  ac: [{ n: 'Agulha de Roca', a: 5, d: '2d6+2', t: 'perf', c: ['envelhecido', 2, 'con', 13] }], ouro: '1d10',
  desc: 'Uma casca da árvore do Dízimo que ainda se mexe. Fia os anos dos outros porque já não tem os próprios.' });

C.item('a_fuso', { n: 'Fuso da Fiandeira', k: 'acessorio', sv: 1, magico: 1, $: 800,
  desc: '+1 nas salvaguardas. Um fuso de osso enrolado num fio cinzento que nunca termina.' });

C.efeito('a_marca_velhice', { n: 'Dez Anos na Roca', d: 'Você deu dez anos à Fiandeira. Seu cabelo embranqueceu de uma vez e suas mãos tremem nas manhãs frias.' });

C.missao('a_velhice', {
  n: 'A Velha da Roca', tipo: 'aspecto', reg: 'aelvarin', nv: 6, grupo: 'qualquer',
  desc: 'Na Clareira do Dízimo, crianças de nove anos têm cabelo branco, e à noite se ouve, do nordeste, uma roda de fiar. Dizem que a velha da roca vem buscar quem tem o fio curto.',
  etapas: [
    'Descobrir quem decide de onde saem os anos da Clareira do Dízimo.',
    'Seguir a carroça que leva as cascas para o nordeste.',
    'Subir a Roca da Fiandeira.',
    'Decidir o que fazer com a velha da roca.'
  ]
});

C.rumor({ reg: 'aelvarin', txt: 'Na Clareira do Dízimo há uma órfã de nove anos com cabelo branco e tosse de velha. Ela diz que ouve de noite uma roda de fiar, e que a velha da roca vem buscar quem tem o fio curto.', missao: 'a_velhice', se: { aspecto: 'velhice', v: 'vivo' } });
C.rumor({ reg: ['aelvarin', 'terra_magra'], txt: 'Toda lua, uma carroça de sacerdotes da Seiva sai da Clareira do Dízimo cheia de cascas da árvore da praça e vai para o nordeste, para além de Coração-de-Seiva. Volta vazia.', se: { aspecto: 'velhice', v: 'vivo' } });
C.rumor({ reg: '*', txt: 'Ninguém morre mais de velho. Os velhos continuam envelhecendo, encolhendo, secando, sem chegar ao fim. Em Aelvarin, os sacerdotes ainda colhem anos deles. Sempre sobra alguma coisa para colher de quem não pode morrer.', se: { aspecto: 'velhice', v: 'destruido' } });
C.rumor({ reg: 'aelvarin', txt: 'Na Clareira do Dízimo, as crianças de cabelo branco seguem em silêncio uma pessoa só pela rua, como quem segue alguém que sabe quanto tempo cada um tem.', se: { aspecto: 'velhice', v: 'acolhido' } });
C.rumor({ reg: ['aelvarin', 'terra_magra'], txt: 'Os teares de ouro de Coração-de-Seiva estão recebendo menos fio, e ninguém na corte élfica sabe dizer por quê. As colheitas da Clareira rendem o mesmo. O fio some no caminho.', se: { aspecto: 'velhice', v: 'poupado' } });

C.acao('clareira_dizimo', { t: 'Falar com a menina de cabelo branco que varre a casa dos órfãos', cena: 'a_vel_clareira', missao: 'a_velhice', se: [{ semFlag: 'a_vel_clareira' }, { aspecto: 'velhice', v: 'vivo' }], ico: 'fala' });
C.acao('clareira_dizimo', { t: 'Seguir ao anoitecer a carroça das cascas', cena: 'a_vel_carroca', missao: 'a_velhice', se: [{ missao: 'a_velhice' }, { semFlag: 'a_vel_carroca' }, { aspecto: 'velhice', v: 'vivo' }], ico: 'olho' });
C.acao('roca_fiandeira', { t: 'Entrar na torre de madeira viva', cena: 'a_vel_roca', missao: 'a_velhice', se: [{ semFlag: 'a_vel_covil' }, { aspecto: 'velhice', v: 'vivo' }], ico: 'caveira' });
C.acao('roca_fiandeira', { t: 'Voltar ao quarto da roda de fiar', cena: 'a_vel_fiandeira', missao: 'a_velhice', se: [{ flag: 'a_vel_covil' }, { aspecto: 'velhice', v: 'vivo' }], ico: 'luta' });
C.chegada('clareira_dizimo', { cena: 'a_vel_eco', se: [{ aspecto: 'velhice' }, { semFlag: 'a_vel_eco' }], uma: true });

const A_LUTA_VELHICE = { inim: [['asp_velhice', 1]], ok: 'vence', fuga: 'foge', derrota: 'derrota', titulo: 'A Velha da Roca' };

C.cena('a_vel_clareira', {
  t: 'Os Anos de Nina',
  nos: {
    ini: {
      txt: [
        'Na Clareira do Dízimo, as crianças têm rugas e os avós têm vinte anos. Ninguém acha isso estranho, porque ninguém lembra de outro jeito.',
        'Na porta da casa comprida dos órfãos, uma menina de nove anos, de cabelo branco como linha de algodão, varre o chão com uma vassoura maior que ela. Anda curvada. Para de varrer para tossir, uma tosse velha, de peito cansado.',
        '— Sou Nina — diz, sem que ninguém pergunte. — Vocês ouviram a roda de noite? Eu ouço. A velha da roca vem buscar quem tem o fio curto. O meu está curto.'
      ],
      fx: [{ missao: 'a_velhice', etapa: 0 }, { flag: 'a_vel_nina' }],
      op: [
        { t: 'Perguntar quanto ela já pagou', ir: 'nina' },
        { t: 'Perguntar sobre a roda de fiar', fx: [{ flag: 'a_vel_c1' }], ir: 'roda' },
        { t: 'Procurar quem cuida dos órfãos', ir: 'olavo' }
      ]
    },
    nina: {
      txt: '— Paguei a minha parte e a de outra pessoa. — Nina conta nos dedos tortos. — O Mestre Olavo diz que órfão paga em dobro, porque não tem família para dividir. A filha dele não paga nada. Ela tem dezesseis e parece ter dezesseis. Eu tenho nove e pareço a avó dela.',
      op: [
        { t: 'Prometer que alguém vai pagar a parte dela', fx: [{ flag: 'a_vel_promessa' }], ir: 'hub' },
        { t: 'Perguntar sobre a roda de fiar', se: { semFlag: 'a_vel_c1' }, fx: [{ flag: 'a_vel_c1' }], ir: 'roda' },
        { t: 'Ajudar Nina a terminar de varrer', ir: 'hub' }
      ]
    },
    roda: {
      txt: '— De noite, do nordeste, vem o barulho: tec, tec, tec. A velha da roca fia. Quando o fio de alguém acaba, a pessoa morre de velha, dormindo, e de manhã a casca vai para a árvore da praça. Depois os sacerdotes levam as cascas numa carroça, para o nordeste. Para ela.',
      op: [
        { t: 'Perguntar quando sai a próxima carroça', ir: 'hub' },
        { t: 'Perguntar se ela tem medo', ir: 'hub' }
      ]
    },
    hub: {
      txt: 'A Clareira trabalha em silêncio. Sacerdotes da Seiva passam de túnica verde, e ninguém levanta os olhos.',
      op: [
        { t: 'Falar com Mestre Olavo Gris, que faz a lista da colheita', se: { semFlag: 'a_vel_c2' }, ir: 'olavo' },
        { t: 'Entrar de noite na casa de Olavo e procurar o livro da colheita', se: { semFlag: 'a_vel_c3' }, fx: [{ flag: 'a_vel_c3' }], teste: { per: 'furtividade', cd: 14 }, ok: 'livro', falha: 'olavo_guarda' },
        { t: '[Druida] Perguntar às raízes da praça para onde vão as cascas', se: [{ classe: 'druida' }, { semFlag: 'a_vel_c4' }], fx: [{ flag: 'a_vel_c4' }], ir: 'raizes' },
        { t: 'Esperar a carroça das cascas, que sai ao anoitecer', fx: [{ flag: 'a_vel_clareira' }, { missao: 'a_velhice', etapa: 1 }], fim: true },
        { t: 'Ir embora da Clareira', fim: true }
      ]
    },
    olavo: {
      txt: [
        'Mestre Olavo Gris é o chefe da Clareira e o encarregado da lista. É um homem de quarenta anos com cara de quarenta anos, o que ali é sinal de riqueza. Recebe {voces} com cortesia, numa sala com cortina e tapete.',
        '— Os sacerdotes pedem dez anos por colheita. Alguém precisa decidir de onde vêm. Eu decido com justiça: quem não tem família para sustentar paga mais, porque não deixa ninguém sem pai. É matemática. — Ele sorri. — A Imperatriz agradece.'
      ],
      fx: [{ flag: 'a_vel_c2' }],
      op: [
        { t: 'Acusá-lo de vender os anos dos órfãos para poupar a família', teste: { per: 'intimidacao', cd: 15 }, ok: 'olavo_cede', falha: 'olavo_guarda' },
        { t: 'Pedir para ver o livro da colheita', teste: { per: 'persuasao', cd: 15 }, ok: 'livro', falha: 'olavo_guarda' },
        { t: 'Agradecer e sair', ir: 'hub' }
      ]
    },
    olavo_cede: {
      txt: '— Está bem, está bem. — Olavo baixa a voz e olha a porta. — Os sacerdotes pedem mais do que a Clareira tem. Se eu não tiro dos órfãos, tiro de mim. Da minha filha. Vocês fariam diferente? — Ele aponta o livro na estante, com a mão tremendo.',
      op: [
        { t: 'Pegar o livro da estante', ir: 'livro' },
        { t: 'Responder que sim, fariam diferente', ir: 'livro' }
      ]
    },
    olavo_guarda: {
      txt: '— Acho que vocês já estão de saída — diz Olavo. Dois lenhadores grandes da família Gris aparecem na porta, de machado no ombro.',
      op: [
        { t: 'Sair sem discutir', ir: 'hub' },
        { t: 'Derrubar os lenhadores e pegar o livro', luta: { inim: [['bandido', 3]], ok: 'livro', fuga: 'hub' } }
      ]
    },
    livro: {
      txt: [
        'O livro da colheita tem duas colunas: nome e anos. Ao lado dos nomes dos órfãos, os números são o dobro. Ao lado do nome Gris, em todas as colheitas, um zero.',
        'Na última página, numa letra élfica caprichada, uma anotação dos sacerdotes: "Excedente de órfãos: cascas para a Roca, conforme o acordo." E o desenho de uma torre de madeira em espiral, ao nordeste de Coração-de-Seiva.'
      ],
      fx: [{ flag: 'a_vel_livro' }, { descobre: 'roca_fiandeira' }],
      op: [
        { t: 'Levar o livro para a praça e mostrar a todos', ir: 'exposto' },
        { t: 'Guardar o livro', ir: 'hub' },
        { t: 'Arrancar a página da torre e devolver o resto', ir: 'hub' }
      ]
    },
    exposto: {
      txt: [
        'A Clareira se junta na praça, debaixo da árvore das cascas. O livro passa de mão em mão. As mães dos órfãos mortos leem os números, e os avós de vinte anos leem o zero ao lado do nome Gris.',
        'Olavo Gris é trazido para a praça pelos braços. A filha dele, de dezesseis anos que parecem dezesseis, chora atrás da multidão.'
      ],
      op: [
        { t: 'Exigir que a família Gris pague a parte de Nina na próxima colheita', fx: [{ flag: 'a_vel_gris_paga' }, { rep: 'povo', v: 1 }], ir: 'hub' },
        { t: 'Deixar que a Clareira resolva do seu jeito', fx: [{ flag: 'a_vel_olavo_morto' }, { trevas: 1, em: 'lider' }], ir: 'enforcado' },
        { t: 'Levar a queixa aos sacerdotes da Seiva', ir: 'sacerdote' }
      ]
    },
    enforcado: {
      txt: 'Penduram Olavo Gris na árvore da praça, entre as cascas, com a corda de tirar balde do poço. Ele demora a morrer. Ninguém puxa as pernas dele para apressar. No dia seguinte, a filha está na lista, com o número dobrado, porque agora também é órfã.',
      op: [
        { t: 'Ir embora da praça', ir: 'hub' },
        { t: 'Riscar o nome da filha da lista', fx: [{ rep: 'povo', v: -1 }], ir: 'hub' }
      ]
    },
    sacerdote: {
      txt: 'O sacerdote da Seiva escuta com paciência e devolve o livro sem abrir. — Anos são anos — diz, com voz bonita. — A Imperatriz não pergunta de quem. Os homens da Clareira decidem entre eles. Sempre decidiram.',
      fx: [{ rep: 'vida', v: 1 }],
      op: [
        { t: 'Agradecer por nada', ir: 'hub' },
        { t: 'Dizer a ele o que pensa da Imperatriz', fx: [{ rep: 'vida', v: -2 }], ir: 'hub' }
      ]
    },
    raizes: {
      txt: 'As raízes da árvore das cascas são fundas e falam devagar, em pressão e frio. Todas apontam o mesmo caminho: nordeste, além do coração da floresta, para um lugar onde uma árvore cresceu enrolada em si mesma, como fio num fuso, e onde as cascas chegam e não saem.',
      fx: [{ descobre: 'roca_fiandeira' }],
      op: [
        { t: 'Agradecer às raízes', ir: 'hub' },
        { t: 'Perguntar às raízes se doem', ir: 'hub' }
      ]
    }
  }
});

C.cena('a_vel_carroca', {
  t: 'A Carroça dos que Pagaram Tudo',
  nos: {
    ini: {
      txt: [
        'Ao anoitecer, dois sacerdotes da Seiva e uma dríade de pele de casca carregam uma carroça com o que foi tirado da árvore da praça: as peles secas e leves dos que pagaram tudo. Cada casca tem a forma de uma pessoa, oca, transparente como papel de cebola.',
        'A carroça parte para o nordeste, pela estrada de Coração-de-Seiva, sem tocha e sem pressa.'
      ],
      fx: [{ missao: 'a_velhice', etapa: 1 }],
      op: [
        { t: 'Seguir a carroça de longe', teste: { per: 'furtividade', cd: 14, quem: 'grupo' }, ok: 'trilha', falha: 'visto' },
        { t: 'Parar a carroça na estrada', ir: 'parar' },
        { t: '[Elfo] Juntar-se à escolta como se fosse da Seiva', se: { raca: 'elfo' }, teste: { per: 'enganacao', cd: 13 }, ok: 'escolta', falha: 'visto' }
      ]
    },
    parar: {
      txt: 'Os sacerdotes descem da carroça devagar, sem medo. A dríade sorri e as unhas dela crescem como galhos. — Ladrões de anos — diz um dos sacerdotes, quase com pena. — Sempre aparecem.',
      op: [
        { t: 'Lutar', luta: { inim: [['sacerdote_seiva', 2], ['driade', 1]], ok: 'cascas', fuga: 'fora' } },
        { t: 'Pedir desculpas e deixar a carroça passar', ir: 'fora' }
      ]
    },
    visto: {
      txt: 'A dríade vira a cabeça para trás, para a escuridão onde {voces} est{estao}, e fareja. — Tem gente viva seguindo os mortos — diz.',
      op: [
        { t: 'Lutar', luta: { inim: [['sacerdote_seiva', 2], ['driade', 1]], ok: 'cascas', fuga: 'fora' } },
        { t: 'Correr para dentro da floresta', ir: 'fora' }
      ]
    },
    cascas: {
      txt: [
        'Os sacerdotes ficam na estrada, um com a túnica verde manchada de seiva escura, que é o sangue deles. A carroça tombou. As cascas se espalharam pela terra e se mexem com o vento, leves, vazias.',
        'O sacerdote ferido ri baixinho. — Vocês acham que a gente gosta? A velha precisa comer, ou o tempo para. A torre fica ao nordeste do Coração. Vão. Ela não tem pressa nenhuma.'
      ],
      fx: [{ descobre: 'roca_fiandeira' }, { flag: 'a_vel_carroca' }, { missao: 'a_velhice', etapa: 2 }, { rep: 'vida', v: -1 }],
      op: [
        { t: 'Seguir a estrada até a torre', fim: true },
        { t: 'Queimar as cascas na estrada, para que ninguém as fie', fim: true },
        { t: 'Devolver as cascas à árvore da Clareira', fx: [{ rep: 'povo', v: 1 }], fim: true }
      ]
    },
    trilha: {
      txt: 'A carroça contorna Coração-de-Seiva por uma estrada escondida entre raízes e segue para o nordeste até uma torre de madeira viva, enrolada em espiral. De lá vem o barulho: tec, tec, tec. Os sacerdotes descarregam as cascas na entrada, sem olhar para dentro, e voltam.',
      fx: [{ descobre: 'roca_fiandeira' }, { flag: 'a_vel_carroca' }, { missao: 'a_velhice', etapa: 2 }],
      op: [
        { t: 'Ir até a torre agora', fx: [{ viajar: 'roca_fiandeira' }], cena: 'a_vel_roca' },
        { t: 'Voltar e se preparar antes', fim: true }
      ]
    },
    escolta: {
      txt: [
        'Os sacerdotes aceitam o elfo de cara séria sem perguntas. No caminho, conversam como quem fala de colheita. — A Fiandeira fia os anos que sobram, os que ninguém bebe. O fio vai para os teares do Coração. É com ele que se tecem as túnicas dos que não envelhecem.',
        '— E ela? — pergunta a dríade. — Ela come as cascas. Precisa. Sem ela, ninguém morreria de velho, e aí o que a gente colheria? — Os dois riem.'
      ],
      fx: [{ descobre: 'roca_fiandeira' }, { flag: 'a_vel_carroca' }, { flag: 'a_vel_segredo' }, { missao: 'a_velhice', etapa: 2 }],
      op: [
        { t: 'Ir até a torre agora', fx: [{ viajar: 'roca_fiandeira' }], cena: 'a_vel_roca' },
        { t: 'Sumir da escolta e voltar depois', fim: true }
      ]
    },
    fora: {
      txt: 'A floresta engole a estrada. O barulho da roda, lá longe, continua: tec, tec, tec.',
      op: [
        { t: 'Esperar a próxima carroça', fim: true },
        { t: 'Voltar à Clareira', fim: true }
      ]
    }
  }
});

C.cena('a_vel_roca', {
  t: 'A Roca da Fiandeira',
  nos: {
    ini: {
      txt: [
        'A torre é uma árvore viva que cresceu em espiral, como fio enrolado num fuso. Não tem portas: tem uma fenda na casca, à altura de um homem, por onde sai um ar morno e um barulho constante, de dia e de noite: tec, tec, tec. Uma roda de fiar.',
        'Na entrada, as cascas que os sacerdotes deixaram estão empilhadas como lenha. Algumas se mexem com o vento. Outras se mexem sem vento.'
      ],
      op: [
        { t: 'Subir pela escada de dentro', ir: 'escada' },
        { t: 'Escalar por fora, pela casca da torre', teste: { per: 'atletismo', cd: 15, quem: 'todos' }, falhaFx: [{ dano: '2d6', t: 'cont' }], ok: 'fios', falha: 'escada' },
        { t: 'Voltar outro dia', fim: true }
      ]
    },
    escada: {
      txt: 'A escada de dentro sobe em espiral, e cada degrau é um anel da árvore. No terceiro degrau, {voces} sente{m}: cada passo custa alguma coisa. Os joelhos doem mais. A vista embaça. Os cabelos ficam um pouco mais finos.',
      op: [
        { t: 'Subir depressa, sem parar', teste: { sv: 'con', cd: 14, quem: 'todos' }, falhaFx: [{ cond: 'envelhecido' }], ok: 'fios', falha: 'fios' },
        { t: 'Subir de olhos fechados, sem contar os degraus', teste: { sv: 'sab', cd: 14, quem: 'todos' }, falhaFx: [{ cond: 'envelhecido' }], ok: 'fios', falha: 'fios' },
        { t: '[Clérigo] Rezar a cada degrau pelos que subiram antes', se: { classe: 'clerigo' }, ir: 'fios' }
      ]
    },
    fios: {
      txt: [
        'No meio da torre há uma sala redonda cheia de fios: cinzentos, finos como cabelo, esticados de parede a parede, milhares, cada um vibrando de leve. Cada fio tem uma etiqueta de folha seca com um nome. São vidas. Os fios dos humanos da Clareira, do Dízimo, de todas as aldeias da Seiva.',
        'Entre os fios andam os tecelões: cascas de gente que ainda se mexem, com agulhas de osso nas mãos, enrolando, cortando.'
      ],
      extra: [{ se: { flag: 'a_vel_nina' }, txt: 'Num canto, um fio muito curto, quase no fim, tem a etiqueta "Nina Saibro".' }],
      op: [
        { t: 'Lutar contra os tecelões', luta: { inim: [['a_tecelao', 3], ['driade', 1]], ok: 'tear', fuga: 'fora' } },
        { t: 'Passar entre os fios sem tocar em nenhum', teste: { per: 'acrobacia', cd: 15, quem: 'todos' }, falhaFx: [{ cond: 'envelhecido' }], ok: 'tear', falha: 'fios_luta' },
        { t: 'Procurar o fio de Nina', se: { flag: 'a_vel_nina' }, ir: 'nina_fio' }
      ]
    },
    nina_fio: {
      txt: [
        'O fio de Nina está quase no fim: um palmo, se tanto. Ao lado dele, esticados, há fios grossos e compridos com etiquetas da família Gris. A filha de Olavo tem fio para setenta anos.',
        'Os nós são simples. Um pedaço de um fio, emendado no outro, e a etiqueta nem precisa mudar.'
      ],
      op: [
        { t: 'Emendar no fio de Nina um pedaço do fio da filha de Olavo', fx: [{ flag: 'a_vel_emenda' }, { trevas: 1, em: 'escolher' }], ir: 'fios_luta' },
        { t: 'Emendar no fio de Nina um pedaço do fio de um de vocês', fx: [{ flag: 'a_vel_emenda_propria' }, { cond: 'envelhecido', em: 'escolher' }, { trevas: -1, em: 'escolher' }], ir: 'fios_luta' },
        { t: 'Não tocar em nada', ir: 'fios_luta' }
      ]
    },
    fios_luta: {
      txt: 'Os tecelões viram as cabeças ocas ao mesmo tempo. Um fio, em algum lugar, foi puxado fora de hora, e eles sentem.',
      op: [
        { t: 'Lutar', luta: { inim: [['a_tecelao', 4]], ok: 'tear', fuga: 'fora' } },
        { t: 'Recuar escada abaixo', ir: 'fora' }
      ]
    },
    tear: {
      txt: [
        'Mais acima fica a sala do tear: um tear élfico enorme, de madeira dourada, onde os fios cinzentos viram tecido brilhante, verde e ouro. Peças dobradas, prontas, com o selo da folha dourada. Túnicas para quem não envelhece.',
        'Dois guardiões de madeira viva protegem o tear. Atrás deles, uma escada estreita sobe para o alto, de onde vem o barulho da roda.'
      ],
      op: [
        { t: 'Lutar contra os guardiões', luta: { inim: [['guardiao_seiva', 2]], ok: 'topo', fuga: 'fora' } },
        { t: 'Pôr fogo nas túnicas prontas e lutar no meio da fumaça', fx: [{ flag: 'a_vel_tear' }, { rep: 'vida', v: -2 }], luta: { inim: [['guardiao_seiva', 2]], ok: 'topo', fuga: 'fora' } }
      ]
    },
    topo: {
      txt: 'No alto da torre, num quarto pequeno de teto baixo, uma velha fia numa roda de madeira escura. A roda não para. O fio passa pelos dedos dela, finos como raiz, e se enrola no fuso, e cada volta faz um barulho: tec. Ela não levanta os olhos.',
      fx: [{ flag: 'a_vel_covil' }, { missao: 'a_velhice', etapa: 3 }],
      op: [
        { t: 'Falar com a velha', cena: 'a_vel_fiandeira' },
        { t: 'Descer e voltar outro dia', fim: true }
      ]
    },
    fora: {
      txt: 'Lá fora, as cascas empilhadas se mexem com um vento que não existe. Alguém do grupo encontra um fio de cabelo branco que não tinha de manhã.',
      op: [
        { t: 'Voltar quando estiverem prontos', fim: true },
        { t: 'Arrancar o fio de cabelo branco e jogar fora', fim: true }
      ]
    }
  }
});

C.cena('a_vel_fiandeira', {
  t: 'A Fiandeira dos Anos',
  nos: {
    ini: {
      txt: [
        'Ela é a velha mais velha do mundo. A pele é tão fina que dá para ver os ossos se mexendo quando os dedos puxam o fio. Os olhos são brancos, sem pupila, e ainda assim acompanham cada um de {voces}. O cabelo cai até o chão e se mistura com o fio na roda, e não dá para saber onde termina um e começa o outro.',
        '— Sentem — diz ela, com uma voz de folha seca. — Não vou parar de fiar para receber visita. Se eu paro, alguém vive demais.'
      ],
      op: [
        { t: 'Perguntar quem ela é', ir: 'quem' },
        { t: 'Segurar a roda para que ela pare', teste: { atr: 'for', cd: 16, quem: 'escolher' }, ok: 'roda_ok', falha: 'roda_mal', falhaFx: [{ cond: 'envelhecido', em: 'ator' }, { dano: '3d8', t: 'necro', em: 'ator' }] },
        { t: 'Atacar', luta: A_LUTA_VELHICE }
      ]
    },
    quem: {
      txt: [
        '— Eu sou o fim que chega devagar. O mais justo de todos: vem para o rei e para o mendigo, só que depois de muito tempo. Ninguém me odeia de verdade. Todo mundo reza para chegar até mim. — A roda gira. Tec. — Meu nome se perdeu com os anos. Chamam-me de Fiandeira.',
        '— Vocês viram a sala dos fios. Eu não colho ninguém. Os sacerdotes colhem, os chefes de aldeia escolhem, e os órfãos pagam em dobro. Quando o fio de uma criança acaba aos nove anos, ela morre de velha, e é a mim que ela chega, e eu fio o que sobrou. Os elfos me pagam com as cascas e levam o fio. Fazem roupa de eternidade com ele.',
        '— Todos os meus irmãos têm pressa. Cortam, queimam, afogam. Eu sou a única que todos vocês esperam ter. Pensem nisso antes de levantar a mão para mim.'
      ],
      op: [
        { t: 'Perguntar pelo fio de Nina', se: { flag: 'a_vel_nina' }, ir: 'nina' },
        { t: 'Segurar a roda para que ela pare', teste: { atr: 'for', cd: 16, quem: 'escolher' }, ok: 'roda_ok', falha: 'roda_mal', falhaFx: [{ cond: 'envelhecido', em: 'ator' }, { dano: '3d8', t: 'necro', em: 'ator' }] },
        { t: 'Atacar', luta: A_LUTA_VELHICE }
      ]
    },
    nina: {
      txt: '— A menina da vassoura? — A Fiandeira sorri sem dentes. — O fio dela acaba na lua nova. Eu não decido. Eu só fio o que me dão. Se quiserem mais fio para ela, alguém tem que dar. Sempre alguém tem que dar.',
      op: [
        { t: 'Responder com a espada', luta: A_LUTA_VELHICE },
        { t: 'Ir embora pensando no que daria', fim: true }
      ]
    },
    roda_ok: {
      txt: [
        '{ator} segura a roda com as duas mãos. A roda empurra com a força de todos os anos do mundo, e {ator} segura. Tec. Tec... A roda para.',
        'Lá embaixo, na sala dos fios, todos os fios param de vibrar ao mesmo tempo. A Fiandeira levanta os olhos brancos pela primeira vez. — Ninguém nunca parou a minha roda. — Ela solta o fio no colo. — Decidam, então, enquanto ela está parada. Eu não aguento muito tempo assim.'
      ],
      op: [
        { t: 'Decidir sem soltar a roda', ir: 'escolha' },
        { t: 'Soltar a roda devagar e decidir', ir: 'escolha' }
      ]
    },
    roda_mal: {
      txt: '{ator} agarra a roda, e a roda leva {ator.o} junto. Uma volta. Duas. Cada volta custa um ano: o cabelo de {ator} embranquece nas têmporas, as mãos ganham manchas que não tinham. A Fiandeira nem olha.',
      op: [
        { t: 'Atacar antes que custe mais', luta: A_LUTA_VELHICE },
        { t: 'Soltar a roda e recuar', ir: 'foge' }
      ]
    },
    derrota: {
      txt: [
        'Vocês acordam ao pé da torre, deitados entre as cascas, mais velhos. Ninguém sabe dizer quanto: um ano, dez. As mãos de todos têm manchas que não tinham. Os dentes doem.',
        'Um sacerdote da Seiva passa com a carroça, olha, e não diz nada, como quem não comenta o tempo.'
      ],
      fx: [{ dias: 2 }, { cond: 'envelhecido', em: 'todos' }],
      op: [
        { t: 'Levantar devagar, apoiado em alguém', fim: true },
        { t: 'Contar os cabelos brancos novos e rir, porque é isso ou chorar', fim: true }
      ]
    },
    foge: {
      txt: 'Lá de cima, a roda continua: tec, tec, tec. A Fiandeira não levanta. Ela sabe que todo mundo chega até ela, um dia, sem precisar ser buscado.',
      op: [
        { t: 'Voltar outro dia', fim: true },
        { t: 'Descer a escada sem contar os degraus', fim: true }
      ]
    },
    vence: {
      txt: [
        'A Fiandeira cai da cadeira, e a roda gira sozinha mais três voltas antes de parar. Tec. Tec. Tec. Silêncio. Lá embaixo, na sala dos fios, todos os fios param de vibrar.',
        '— Então vocês decidem o tempo agora — diz ela, do chão, com a voz de folha seca. — Que pretensão. Decidam.'
      ],
      op: [
        { t: 'Decidir', ir: 'escolha' },
        { t: 'Ajudá-la a sentar de novo antes', ir: 'escolha' }
      ]
    },
    escolha: {
      txt: 'A roda está parada. Em algum lugar de Aelvarin, por um instante, ninguém envelhece.',
      op: [
        { t: 'Destruir a Fiandeira', ir: 'destroi' },
        { t: 'Um de vocês acolhe o que ela é', fx: [{ aspecto: 'velhice', v: 'acolhido', em: 'escolher' }], ir: 'acolhe' },
        { t: 'Ouvir o acordo que ela oferece', ir: 'acordo' },
        { t: 'Perguntar o que muda no mundo se ela deixar de existir', ir: 'pergunta' }
      ]
    },
    pergunta: {
      txt: '— Se eu acabar, ninguém mais morre de velho. — Ela ri, um riso de dobradiça. — E os velhos continuam envelhecendo. Para sempre. Encolhendo, secando, ficando cegos e surdos e moles, sem nunca chegar a mim. E os sacerdotes vão poder colher anos dos mesmos humanos para sempre, porque ninguém mais vai morrer por falta deles.',
      op: [
        { t: 'Pensar nisso', ir: 'escolha' },
        { t: 'Dizer que talvez alguém pare a colheita, então', ir: 'escolha' }
      ]
    },
    acordo: {
      txt: [
        '— Me deixem fiar. Eu paro de fiar para os elfos: o fio que sobrar das colheitas fica comigo, e os teares de ouro vão ter de se contentar com menos. As túnicas dos que não envelhecem vão rasgar mais cedo.',
        '— Mas o tempo não se cria, viajante. Alguém tem que dar. Dez anos, de um de vocês, aqui, agora, na minha roda.'
      ],
      extra: [{ se: { flag: 'a_vel_nina' }, txt: '— Com esses dez anos eu engrosso o fio da menina da vassoura. Ela vai ver os dezoito. Talvez os vinte.' }],
      op: [
        { t: 'Aceitar: um de vocês dá dez anos à roda', fx: [{ dom: 'a_marca_velhice', em: 'escolher' }], ir: 'poupa' },
        { t: 'Recusar e voltar à decisão', ir: 'escolha' }
      ]
    },
    destroi: {
      txt: [
        'A Fiandeira não resiste. Puxa o próprio cabelo da roda, fio por fio, e cada fio que sai vira pó. Quando o último sai, ela também é pó. A roda fica parada para sempre.',
        'Lá embaixo, os fios das paredes param de encurtar. Ficam esticados, vibrando de leve, sem fim. Ninguém em Vaelmor vai morrer de velho. Os velhos vão continuar envelhecendo, para sempre, sem chegar a lugar nenhum.',
        'No colo da cadeira vazia ficou o fuso dela, de osso, enrolado num fio cinzento que não termina.'
      ],
      fx: [{ aspecto: 'velhice', v: 'destruido' }, { missao: 'a_velhice', fim: 'concluida' }, { xp: 900 }, { item: 'a_fuso' }],
      op: [
        { t: 'Descer pela sala dos fios, sem tocar em nenhum', fim: true },
        { t: 'Cortar o fio da família Gris na saída', fx: [{ trevas: 1, em: 'escolher' }], fim: true },
        { t: 'Ir embora sem olhar para a roda', fim: true }
      ]
    },
    acolhe: {
      txt: [
        'A Fiandeira estende o fio para {ator}. — Segure. Não solte. — {ator} segura, e o fio entra pela palma como agulha, sobe pelo braço, e de repente {ator} sente o tempo de todo mundo: quanto falta para cada um, como um peso na mão. A velha sorri sem dentes e se desfaz.',
        '{ator} não vai envelhecer como os outros. Vai sentir, para sempre, o comprimento do fio de cada pessoa que encontrar. Inclusive dos companheiros.',
        'No colo da cadeira vazia ficou o fuso dela, de osso.'
      ],
      fx: [{ missao: 'a_velhice', fim: 'concluida' }, { xp: 900 }, { item: 'a_fuso' }],
      op: [
        { t: 'Perguntar a {ator} quanto tempo cada um tem', fim: true },
        { t: 'Pedir a {ator} que nunca diga', fim: true },
        { t: 'Descer a torre em silêncio', fim: true }
      ]
    },
    poupa: {
      txt: [
        '{ator} põe a mão na roda. A Fiandeira gira uma vez, devagar. Dez anos saem pelas pontas dos dedos de {ator} como fio de lã: o cabelo embranquece de uma vez, as mãos se enchem de manchas, a pele do rosto afina. Dói menos do que devia. Dói como lembrança.',
        'Os teares de ouro, lá embaixo, param de receber. A Fiandeira volta a fiar, só para ela. Tec. Tec. Ela entrega a {ator} o fuso velho, de osso, e começa outro.'
      ],
      extra: [{ se: { flag: 'a_vel_nina' }, txt: 'Na sala dos fios, o fio de Nina Saibro engrossa e cresce, um palmo, dois, dez.' }],
      fx: [{ aspecto: 'velhice', v: 'poupado' }, { missao: 'a_velhice', fim: 'concluida' }, { xp: 900 }, { item: 'a_fuso' }, { rep: 'vida', v: -1 }, { flag: 'a_vel_nina_salva' }],
      op: [
        { t: 'Ajudar {ator} a descer a escada', fim: true },
        { t: 'Descer na frente, sem olhar para o rosto novo de {ator}', fim: true }
      ]
    }
  }
});

C.cena('a_vel_eco', {
  t: 'A Clareira, Depois da Roca',
  nos: {
    ini: {
      txt: 'A Clareira do Dízimo continua pagando a sua parte. A árvore da praça continua de pé, com as cascas penduradas balançando ao vento.',
      fx: [{ flag: 'a_vel_eco' }],
      extra: [
        { se: { aspecto: 'velhice', v: 'destruido' }, txt: 'Ninguém morre mais de velho. Os que pagaram tudo não viram casca: continuam vivos, encolhidos, secos como raiz, sentados em fila na casa comprida, sem enxergar, sem ouvir, sem morrer. Os sacerdotes ainda vêm colher deles. Sempre sobra alguma coisa para colher de quem não pode morrer.' },
        { se: { aspecto: 'velhice', v: 'acolhido' }, txt: 'As crianças de cabelo branco seguem quem carrega a Fiandeira pela rua, em silêncio, como quem segue alguém que sabe quanto tempo elas têm. Essa pessoa não diz. Os sacerdotes da Seiva mudaram de caminho para não cruzar com ela.' },
        { se: { aspecto: 'velhice', v: 'poupado' }, txt: 'Os sacerdotes estão nervosos: as colheitas rendem o mesmo, mas o fio que chega aos teares diminuiu, e ninguém em Coração-de-Seiva sabe por quê. A casca de uma velha ficou na árvore três dias sem que viessem buscar.' },
        { se: { flag: 'a_vel_olavo_morto' }, txt: 'O galho onde enforcaram Olavo Gris secou. Ninguém pendura casca nele.' },
        { se: { flag: 'a_vel_gris_paga' }, txt: 'A família Gris pagou a sua parte na última colheita. A filha de Olavo tem o cabelo grisalho nas têmporas e não fala com ninguém.' }
      ],
      op: [
        { t: 'Visitar a casa dos órfãos', ir: 'orfaos' },
        { t: 'Deixar moedas para a casa dos órfãos', fx: [{ ouro: -5 }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Seguir viagem', fim: true }
      ]
    },
    orfaos: {
      txt: 'A casa comprida dos órfãos continua com a porta aberta.',
      extra: [
        { se: { flag: 'a_vel_nina_salva' }, txt: 'Nina varre a porta de costas retas. O cabelo continua branco, mas a tosse passou. Ela corre, de repente, só para ver se consegue, e consegue.' },
        { se: [{ semFlag: 'a_vel_nina_salva' }, { ou: [{ flag: 'a_vel_emenda' }, { flag: 'a_vel_emenda_propria' }] }], txt: 'O fio de Nina foi emendado. Ela ainda tosse, mas passou da lua nova e da outra. Não sabe de quem são os anos que está vivendo.' },
        { se: [{ semFlag: 'a_vel_nina_salva' }, { semFlag: 'a_vel_emenda' }, { semFlag: 'a_vel_emenda_propria' }, { aspecto: 'velhice', v: 'destruido' }], txt: 'Nina está sentada na porta, curvada, com o cabelo branco até a cintura. O fio dela acabou na lua nova, e ela não morreu. Não vai morrer. Vai continuar envelhecendo, aos nove anos, para sempre.' },
        { se: [{ semFlag: 'a_vel_nina_salva' }, { semFlag: 'a_vel_emenda' }, { semFlag: 'a_vel_emenda_propria' }, { aspecto: 'velhice', v: 'acolhido' }], txt: 'Nina morreu na lua nova, dormindo, de velha. As outras crianças dizem que ela sorriu antes. A vassoura dela continua encostada na porta.' }
      ],
      op: [
        { t: 'Varrer a porta dos órfãos antes de ir', fim: true },
        { t: 'Sair sem dizer nada', fim: true }
      ]
    }
  }
});

/* ======================================================================
   TRAIÇÃO — Caelum, o Sorriso Amigo (Ferrumgard)
   Na corte de Ferro ele é Lorde Amiel Varo, Conselheiro do Selo. O grupo descobre aos poucos:
   placas das forcas → cartório → jantar → torre. Só no confronto ele diz o próprio nome.
   ====================================================================== */
C.pnj('a_marta', { n: 'Marta Cravo', desc: 'Viúva de Ferrumgard. O marido foi enforcado, denunciado pelo melhor amigo.' });
C.pnj('a_tome', { n: 'Tomé Grilo', desc: 'Escrivão-chefe do Cartório da Delação. Treme quando alguém fala alto.' });
C.pnj('a_varo', { n: 'Lorde Amiel Varo', desc: 'Conselheiro do Selo da corte de Ferro. O homem mais gentil do palácio.' });

C.monstro('a_delator', { n: 'Delator Enforcado', tipo: 'morto-vivo', nd: '2', ca: 12, pv: 38, m: [2, 1, 2, 0, 0, 1], imu: ['ven'], cimu: ['envenenado'],
  ac: [{ n: 'Corda', a: 5, d: '2d6+2', t: 'cont', c: ['contido', 1, 'for', 13] }, { n: 'Dedo que Aponta', sv: 'sab', cd: 13, alvos: 1, c: ['amedrontado', 1], rec: 5 }], ouro: '1d10',
  desc: 'Entregou o amigo e foi entregue pelo irmão. Ainda aponta para alguém.' });

C.item('a_anel_selo', { n: 'Anel das Mãos Dadas', k: 'acessorio', vantPer: ['intuicao', 'enganacao'], magico: 1, $: 800,
  desc: 'Vantagem em Intuição e Enganação. O selo do Conselheiro. Esquenta quando alguém mente para você, e também quando você mente.' });

C.efeito('a_marca_traicao', { n: 'Amigo de Caelum', d: 'Caelum é seu amigo, para sempre. Ele vai aparecer quando você mais precisar. Ele vai cobrar.' });

C.missao('a_traicao', {
  n: 'O Bom Amigo', tipo: 'aspecto', reg: 'durnhal', nv: 7, grupo: 'qualquer',
  desc: 'Em Ferrumgard, toda corrente de enforcados começa com uma conversa gentil numa taverna. As viúvas chamam o homem do sorriso bom de o Bom Amigo.',
  etapas: [
    'Ler as placas das cem forcas na avenida de Ferrumgard.',
    'Procurar no Cartório da Delação quem assina as recompensas.',
    'Jantar com o Conselheiro do Selo.',
    'Entrar na Torre do Selo.',
    'Decidir o que fazer com o Bom Amigo.'
  ]
});

C.rumor({ reg: 'durnhal', txt: 'Na avenida das cem forcas de Ferrumgard, cada placa traz o crime e o nome. Embaixo, em letra miúda, o nome de quem denunciou. Muitos desses nomes estão em outras placas, mais adiante.', missao: 'a_traicao', se: { aspecto: 'traicao', v: 'vivo' } });
C.rumor({ reg: ['durnhal', 'planicie_rubra'], txt: 'As viúvas de Ferrumgard dizem que toda desgraça começa com um estranho simpático que paga uma caneca e escuta. Chamam esse homem de o Bom Amigo. Ninguém lembra do rosto dele.', se: { aspecto: 'traicao', v: 'vivo' } });
C.rumor({ reg: '*', txt: 'Ninguém morre mais traído. Em Ferrumgard, os enforcados por delação ficam pendurados vivos, de olhos abertos, dias a fio. A cidade agora os tira da corda e manda para as minas. Trair ficou barato.', se: { aspecto: 'traicao', v: 'destruido' } });
C.rumor({ reg: 'durnhal', txt: 'Em Ferrumgard, dizem, há alguém que olha nos olhos e sabe quem vai entregar quem. O Mercado da Delação esvazia quando essa pessoa passa.', se: { aspecto: 'traicao', v: 'acolhido' } });
C.rumor({ reg: 'durnhal', txt: 'O Conselheiro do Selo deixou o palácio de Ferrumgard numa noite de chuva e nunca mais voltou. A Lei do Amigo Fiel foi revogada com o selo dele, o último que lacrou. Ninguém consegue lembrar direito o rosto do homem.', se: { aspecto: 'traicao', v: 'poupado' } });

C.acao('ferrumgard', { t: 'Ler as placas das cem forcas da avenida', cena: 'a_tra_forcas', missao: 'a_traicao', se: [{ semFlag: 'a_tra_forcas' }, { aspecto: 'traicao', v: 'vivo' }], ico: 'olho' });
C.acao('ferrumgard', { t: 'Procurar o Cartório da Delação', cena: 'a_tra_cartorio', missao: 'a_traicao', se: [{ missao: 'a_traicao' }, { semFlag: 'a_tra_cartorio' }, { aspecto: 'traicao', v: 'vivo' }], ico: 'olho' });
C.acao('ferrumgard', { t: 'Aceitar o convite para jantar com o Conselheiro do Selo', cena: 'a_tra_jantar', missao: 'a_traicao', se: [{ flag: 'a_tra_convite' }, { semFlag: 'a_tra_jantar' }, { aspecto: 'traicao', v: 'vivo' }], ico: 'fala' });
C.acao('ferrumgard', { t: 'Entrar à noite na Torre do Selo', cena: 'a_tra_torre', missao: 'a_traicao', se: [{ flag: 'a_tra_varo' }, { semFlag: 'a_tra_covil' }, { aspecto: 'traicao', v: 'vivo' }], ico: 'porta' });
C.acao('ferrumgard', { t: 'Voltar ao gabinete no alto da Torre do Selo', cena: 'a_tra_caelum', missao: 'a_traicao', se: [{ flag: 'a_tra_covil' }, { aspecto: 'traicao', v: 'vivo' }], ico: 'luta' });
C.chegada('ferrumgard', { cena: 'a_tra_eco', se: [{ aspecto: 'traicao' }, { semFlag: 'a_tra_eco' }], uma: true });

const A_LUTA_TRAICAO = { inim: [['asp_traicao', 1]], ok: 'vence', fuga: 'foge', derrota: 'derrota', titulo: 'O Bom Amigo' };

C.cena('a_tra_forcas', {
  t: 'As Placas das Forcas',
  nos: {
    ini: {
      txt: [
        'A avenida principal de Ferrumgard tem cem forcas, cinquenta de cada lado, e em nenhuma falta enforcado. Cada forca tem uma placa de ferro com o crime e o nome. "Murmúrio contra o Juramento. Tomás Cravo." "Esconder parente foragido. Jonas Leme." A taxa de crimes é a menor do mundo.',
        'Embaixo de cada placa, em letra miúda, gravada com o mesmo cuidado, há uma segunda linha: "Denunciado por seu amigo fiel", e um nome.',
        'Diante da forca de Tomás Cravo, uma mulher de luto segura um maço de cartas e não chora. Em Ferrumgard, chorar enforcado é crime.'
      ],
      fx: [{ missao: 'a_traicao', etapa: 0 }],
      op: [
        { t: 'Comparar as linhas miúdas das placas', fx: [{ flag: 'a_tra_f1' }], teste: { per: 'investigacao', cd: 14 }, ok: 'corrente', falha: 'corrente_mal' },
        { t: 'Falar com a mulher de luto', fx: [{ flag: 'a_tra_f2' }], ir: 'marta' },
        { t: 'Seguir pela avenida sem olhar para cima', fim: true }
      ]
    },
    hub: {
      txt: 'Os enforcados balançam devagar no vento que desce da montanha. As correntes rangem todas no mesmo ritmo.',
      op: [
        { t: 'Comparar as linhas miúdas das placas', se: { semFlag: 'a_tra_f1' }, fx: [{ flag: 'a_tra_f1' }], teste: { per: 'investigacao', cd: 14 }, ok: 'corrente', falha: 'corrente_mal' },
        { t: 'Falar com a mulher de luto', se: { semFlag: 'a_tra_f2' }, fx: [{ flag: 'a_tra_f2' }], ir: 'marta' },
        { t: 'Examinar o lacre das cartas de Marta', se: [{ flag: 'a_tra_cartas' }, { semFlag: 'a_tra_f3' }], fx: [{ flag: 'a_tra_f3' }], teste: { per: 'historia', cd: 14 }, ok: 'selo', falha: 'selo_mal' },
        { t: '[Soldado de Durnhal] Reconhecer o lacre das cartas', se: [{ antecedente: 'soldado' }, { flag: 'a_tra_cartas' }, { semFlag: 'a_tra_f3' }], fx: [{ flag: 'a_tra_f3' }], ir: 'selo' },
        { t: 'Procurar o Cartório da Delação, onde as recompensas são pagas', fx: [{ flag: 'a_tra_forcas' }, { missao: 'a_traicao', etapa: 1 }], fim: true },
        { t: 'Ir embora da avenida', fim: true }
      ]
    },
    corrente: {
      txt: [
        'Tomás Cravo foi denunciado por Jonas Leme, seu amigo fiel. Jonas Leme está três forcas adiante, denunciado pelo próprio irmão, Davi Leme. Davi está do outro lado da avenida, denunciado pelo sócio. As placas formam correntes, de forca em forca, de amigo em amigo.',
        'Algumas correntes têm doze elos. Nenhuma termina: a última placa de cada uma é sempre a mais nova, e o ferro dela ainda brilha.'
      ],
      fx: [{ flag: 'a_tra_corrente' }],
      op: [
        { t: 'Contar os elos da corrente mais comprida', ir: 'hub' },
        { t: 'Procurar o primeiro elo de uma corrente', ir: 'hub' }
      ]
    },
    corrente_mal: {
      txt: 'Nomes e mais nomes. Crimes e mais crimes. Depois de vinte placas, os olhos param de ler.',
      op: [
        { t: 'Desistir das placas', ir: 'hub' },
        { t: 'Ler mais vinte, por teimosia', ir: 'hub' }
      ]
    },
    marta: {
      txt: [
        '— Marta Cravo. — Ela não estende a mão. — O meu Tomás falava demais quando bebia. Mas só falava com o Jonas. E o Jonas só foi ao tenente porque um homem muito gentil pagou uma caneca para ele numa noite e escutou, e escutou, e disse que um amigo de verdade salva o amigo de si mesmo. Entregar era salvar. — Ela aperta as cartas. — Jonas me contou isso antes de ser enforcado. Pelo irmão.',
        '— Todas as viúvas desta avenida contam a mesma história. Um homem de sorriso bom, de quem ninguém lembra o rosto. A gente chama de o Bom Amigo.'
      ],
      fx: [{ flag: 'a_tra_marta' }],
      op: [
        { t: 'Pedir para ver as cartas', fx: [{ flag: 'a_tra_cartas' }], ir: 'cartas' },
        { t: 'Perguntar como era o sorriso', ir: 'sorriso' },
        { t: 'Oferecer ajuda para tirar o corpo de Tomás da forca', fx: [{ rep: 'ferro', v: -1 }, { rep: 'povo', v: 1 }], ir: 'hub' }
      ]
    },
    sorriso: {
      txt: '— Bom — diz Marta. — Só isso. Bom. Do tipo que faz você contar coisas. Cada viúva lembra de um rosto diferente: um velho, um rapaz, um padre, um mascate. Mas todas lembram do mesmo sorriso.',
      op: [
        { t: 'Pedir para ver as cartas', fx: [{ flag: 'a_tra_cartas' }], ir: 'cartas' },
        { t: 'Agradecer e deixar Marta com o marido', ir: 'hub' }
      ]
    },
    cartas: {
      txt: 'São as cartas de recompensa que o tenente mandou a Jonas Leme: "Pela lealdade ao Juramento, o dobro da recompensa ordinária, conforme a Lei do Amigo Fiel." No pé de cada uma, um lacre de cera vermelha: duas mãos dadas.',
      op: [
        { t: 'Examinar o lacre', fx: [{ flag: 'a_tra_f3' }], teste: { per: 'historia', cd: 14 }, ok: 'selo', falha: 'selo_mal' },
        { t: 'Devolver as cartas a Marta', ir: 'hub' }
      ]
    },
    selo: {
      txt: 'As mãos dadas são o selo do Conselheiro do Selo, o cargo mais antigo do palácio: o homem que lacra as leis do Imperador. A Lei do Amigo Fiel, que paga o dobro a quem entrega um amigo, saiu do gabinete dele. Os registros ficam no Cartório da Delação, ao lado do Mercado.',
      fx: [{ flag: 'a_tra_selo' }],
      op: [
        { t: 'Guardar o nome do cargo', ir: 'hub' },
        { t: 'Perguntar a Marta se ela sabe quem é o conselheiro', ir: 'hub' }
      ]
    },
    selo_mal: {
      txt: 'Mãos dadas em cera vermelha. Podia ser de qualquer repartição de Ferrumgard; todas têm selo bonito.',
      op: [
        { t: 'Devolver as cartas a Marta', ir: 'hub' },
        { t: 'Copiar o desenho do lacre para mostrar a alguém', ir: 'hub' }
      ]
    }
  }
});

C.cena('a_tra_cartorio', {
  t: 'O Cartório da Delação',
  nos: {
    ini: {
      txt: [
        'O Cartório da Delação fica ao lado do Mercado, numa casa de pedra com uma fila na porta que nunca acaba: gente de papel na mão, esperando a vez de entregar alguém. Lá dentro, escrivães copiam denúncias em livros grossos, e cada denúncia ganha um número, uma data e um valor.',
        'O escrivão-chefe, Tomé Grilo, é um homem pequeno que treme quando alguém fala alto.'
      ],
      extra: [{ se: { imp: 'ferro', v: 'morto' }, txt: 'O trono de Ferro está vazio, mas o Cartório não fechou um dia sequer. Ninguém revogou as leis do Selo.' }],
      fx: [{ missao: 'a_traicao', etapa: 1 }],
      op: [
        { t: 'Pedir os registros da Lei do Amigo Fiel', teste: { per: 'persuasao', cd: 15 }, ok: 'registros', falha: 'tome_medo' },
        { t: 'Assustar Tomé Grilo', teste: { per: 'intimidacao', cd: 13 }, ok: 'registros', falha: 'tome_grita' },
        { t: 'Entrar na fila e fazer uma denúncia, para ver como funciona', ir: 'denuncia' }
      ]
    },
    denuncia: {
      txt: '— Nome do denunciado? — pergunta o escrivão, de pena erguida, sem levantar os olhos. Atrás de {voces}, a fila espera, curiosa.',
      op: [
        { t: 'Denunciar um nome inventado', teste: { per: 'enganacao', cd: 13 }, ok: 'registros', falha: 'tome_grita' },
        { t: 'Denunciar o homem de trás da fila, só para passar da porta', fx: [{ trevas: 1, em: 'escolher' }], ir: 'registros' },
        { t: 'Desistir e sair da fila', ir: 'fora' }
      ]
    },
    registros: {
      txt: [
        'Os livros da Lei do Amigo Fiel ocupam uma parede inteira. A primeira página do primeiro livro tem duzentos anos e o lacre das mãos dadas. Em cada livro, na margem das recompensas maiores, a rubrica do Conselheiro do Selo.',
        'Os nomes dos conselheiros mudam a cada quarenta anos: Aurélio Vane, Cássio Mendel, Amiel Varo. A rubrica não muda. É a mesma letra, o mesmo floreio, a mesma pressão da pena no papel, em duzentos anos.'
      ],
      fx: [{ flag: 'a_tra_varo' }],
      op: [
        { t: 'Perguntar a Tomé quem é o conselheiro de agora', ir: 'tome' },
        { t: 'Arrancar a primeira página e guardar', ir: 'tome' }
      ]
    },
    tome: {
      txt: '— Lorde Amiel Varo — diz Tomé, baixinho, olhando a porta. — O homem mais gentil do palácio. Sabe o nome de todos os escrivães, pergunta pelos filhos. Não se lacra nada sem ele. Ele... ele pediu para avisar quando alguém perguntasse do Selo. Eu tenho que avisar. Se eu não avisar, alguém avisa que eu não avisei.',
      op: [
        { t: 'Pedir a Tomé que espere um dia antes de avisar', teste: { per: 'persuasao', cd: 14 }, ok: 'tome_espera', falha: 'tome_avisa' },
        { t: 'Deixar que ele avise', ir: 'tome_avisa' },
        { t: 'Ameaçar Tomé para que não diga nada', ir: 'tome_avisa' }
      ]
    },
    tome_avisa: {
      txt: 'Tomé escreve um bilhete de três linhas, lacra com cera comum e manda por um menino. Na manhã seguinte, um criado de libré bate na porta da estalagem com um convite em papel grosso: jantar com Lorde Amiel Varo, Conselheiro do Selo, "que ouviu falar muito bem de vocês".',
      fx: [{ flag: 'a_tra_convite' }, { flag: 'a_tra_cartorio' }, { missao: 'a_traicao', etapa: 2 }],
      op: [
        { t: 'Aceitar o convite', fim: true },
        { t: 'Guardar o convite e pensar', fim: true }
      ]
    },
    tome_espera: {
      txt: 'Tomé aceita, tremendo. Um dia. Nesse dia, {voces} olha{m} de longe a Torre do Selo, no bairro do palácio: estreita, de pedra preta, com uma única janela acesa a noite inteira. No dia seguinte, o convite chega mesmo assim. Tomé não avisou. Avisou outro escrivão, que viu Tomé conversando com estranhos.',
      fx: [{ flag: 'a_tra_convite' }, { flag: 'a_tra_cartorio' }, { missao: 'a_traicao', etapa: 2 }],
      op: [
        { t: 'Aceitar o convite', fim: true },
        { t: 'Voltar ao Cartório para ver se Tomé está bem', fim: true }
      ]
    },
    tome_medo: {
      txt: 'Tomé Grilo fica branco e diz que não pode mostrar livro nenhum sem ordem do Selo. Atrás dele, um escrivão já anota a descrição de {voces} numa folha avulsa.',
      op: [
        { t: 'Assustá-lo de outro jeito', teste: { per: 'intimidacao', cd: 13 }, ok: 'registros', falha: 'tome_grita' },
        { t: 'Sair antes que anotem mais', ir: 'fora' }
      ]
    },
    tome_grita: {
      txt: 'Tomé grita por guardas. Dois juramentados entram com a mão no cabo da espada e o Juramento brilhando no peito.',
      op: [
        { t: 'Lutar no Cartório', luta: { inim: [['juramentado', 2]], ok: 'registros', fuga: 'fora' } },
        { t: 'Sair com as mãos para cima', ir: 'fora' }
      ]
    },
    fora: {
      txt: 'Na rua, a fila do Cartório continua do mesmo tamanho. Alguém nela olha para {voces} e anota alguma coisa.',
      op: [
        { t: 'Voltar outro dia', fim: true },
        { t: 'Arrancar o papel da mão de quem anotou', fim: true }
      ]
    }
  }
});

C.cena('a_tra_jantar', {
  t: 'O Jantar do Conselheiro',
  nos: {
    ini: {
      txt: [
        'A casa de Lorde Amiel Varo, no bairro do palácio, é a única de Ferrumgard sem grades nas janelas. Há flores na mesa e música baixa. O próprio conselheiro abre a porta.',
        'É um homem de meia-idade, de cabelo grisalho bem penteado, roupa simples e cara de tio querido. O sorriso é tão bom que dá vontade de contar coisas. Ele sabe o nome de cada um de {voces} sem ter sido apresentado.',
        '— Que alegria. Faz tempo que eu queria conhecer gente que não tem medo de perguntar. Sentem. Comam. Aqui ninguém vai denunciar ninguém, eu prometo.'
      ],
      fx: [{ missao: 'a_traicao', etapa: 2 }],
      op: [
        { t: 'Comer e conversar, sem tirar os olhos dele', teste: { per: 'intuicao', cd: 15, quem: 'melhor' }, ok: 'olho', falha: 'encanto' },
        { t: 'Perguntar sobre a Lei do Amigo Fiel', ir: 'lei' },
        { t: 'Recusar o vinho', ir: 'vinho' }
      ]
    },
    lei: {
      txt: '— Uma lei triste — diz Varo, com toda a sinceridade. — Mas Ferrumgard era uma cidade de traidores antes dela. Agora é a cidade mais segura do mundo. Eu não inventei a traição. Só pus preço nela. Coisa com preço a gente controla.',
      op: [
        { t: 'Perguntar há quanto tempo ele é conselheiro', ir: 'tempo' },
        { t: 'Mudar de assunto e observá-lo', teste: { per: 'intuicao', cd: 15, quem: 'melhor' }, ok: 'olho', falha: 'encanto' }
      ]
    },
    tempo: {
      txt: '— Desde sempre, parece. — Ele ri, e todos riem junto sem querer. — O cargo cansa. Os conselheiros passam, o Selo fica. Mais vinho?',
      op: [
        { t: 'Aceitar mais vinho', ir: 'encanto' },
        { t: 'Recusar e olhar o reflexo dele na taça', ir: 'vinho' }
      ]
    },
    olho: {
      txt: 'O sorriso dele não chega aos olhos, e os olhos não piscam. No vinho da taça dele, o reflexo não é o rosto dele: é o rosto de {lider}, sorrindo do mesmo jeito.',
      fx: [{ flag: 'a_tra_suspeita' }],
      op: [
        { t: 'Fingir que não viu', ir: 'particular' },
        { t: 'Perguntar de quem é o rosto no vinho', ir: 'rosto' }
      ]
    },
    encanto: {
      txt: 'Varo é a melhor companhia que {voces} tem há meses. Escuta. Ri das piadas. Lembra de detalhes. Quando a noite acaba, todos já contaram a ele alguma coisa que nunca tinham contado a ninguém, nem uns aos outros.',
      fx: [{ flag: 'a_tra_contou' }],
      op: [
        { t: 'Terminar a sobremesa', ir: 'particular' },
        { t: 'Perceber tarde demais o que contou', ir: 'particular' }
      ]
    },
    vinho: {
      txt: 'Varo não insiste. — Desconfiança é saudável. Eu também não bebo na casa dos outros. — Ele bebe da própria taça. O reflexo dele no vinho demora um instante para acompanhar o movimento.',
      fx: [{ flag: 'a_tra_suspeita' }],
      op: [
        { t: 'Fingir que não viu', ir: 'particular' },
        { t: 'Encará-lo até ele desviar os olhos', ir: 'particular' }
      ]
    },
    rosto: {
      txt: 'Varo olha a própria taça, depois {lider}, e sorri um pouco mais. — Reflexo é coisa traiçoeira, não é? — E muda de assunto como quem fecha uma porta sem barulho.',
      op: [
        { t: 'Deixar o assunto morrer', ir: 'particular' },
        { t: 'Não tirar mais os olhos dele', ir: 'particular' }
      ]
    },
    particular: {
      txt: 'No fim do jantar, Varo pede para falar com um de {voces} a sós, na varanda. Só um minuto. Ele escolhe com cuidado, como quem escolhe uma fruta na feira.',
      op: [
        { t: 'Deixar que um de vocês vá à varanda com ele', fx: [{ flag: 'a_tra_varanda', em: 'escolher' }], ir: 'varanda' },
        { t: 'Recusar: ninguém fala a sós com ele', ir: 'recusa' },
        { t: 'Ir todos juntos à varanda', ir: 'recusa' }
      ]
    },
    varanda: {
      txt: [
        'Na varanda, com Ferrumgard acesa lá embaixo e as cem forcas da avenida parecendo uma fileira de velas, Varo põe a mão no ombro de {ator}.',
        '— Eu gosto de você. De verdade. Os outros não sabem o quanto você vale. Um dia eles vão deixar você para trás, porque é isso que gente faz. Quando esse dia chegar, ou antes, se quiser, me mande um bilhete dizendo onde eles dormem. Só isso. Eu cuido do resto, e você nunca mais vai precisar de ninguém.',
        'Ele põe na mão de {ator} uma bolsa pesada.'
      ],
      op: [
        { t: 'Aceitar a bolsa', fx: [{ ouro: 150 }, { trevas: 1, em: 'ator' }, { flag: 'a_tra_vendido' }], ir: 'saida' },
        { t: 'Devolver a bolsa e voltar para os outros', fx: [{ flag: 'a_tra_recusou' }], ir: 'saida' },
        { t: 'Aceitar a bolsa para enganá-lo depois', teste: { per: 'enganacao', cd: 16 }, ok: 'engana', falha: 'saida', okFx: [{ ouro: 150 }, { flag: 'a_tra_fingiu' }], falhaFx: [{ ouro: 150 }, { flag: 'a_tra_vendido' }, { trevas: 1, em: 'ator' }] }
      ]
    },
    engana: {
      txt: '{ator} sorri de volta, do mesmo jeito que ele. Por um instante, Varo parece satisfeito demais para notar. Depois nota. — Ah — diz, encantado. — Você mente bem. Vamos ser grandes amigos.',
      op: [
        { t: 'Voltar para a mesa', ir: 'saida' },
        { t: 'Apertar a mão dele com força', ir: 'saida' }
      ]
    },
    recusa: {
      txt: 'Varo não se ofende. — Unidos. Que bonito. Dura pouco, mas é bonito. — Ele acompanha {voces} até a porta e aperta a mão de cada um com as duas mãos, quentes.',
      op: [
        { t: 'Sair sem olhar para trás', ir: 'saida' },
        { t: 'Agradecer o jantar, por educação', ir: 'saida' }
      ]
    },
    saida: {
      txt: 'Na rua, a casa sem grades fica para trás. A Torre do Selo, no fim do bairro do palácio, tem uma única janela acesa.',
      fx: [{ flag: 'a_tra_jantar' }, { flag: 'a_tra_varo' }, { missao: 'a_traicao', etapa: 3 }],
      op: [
        { t: 'Ir embora pensando no sorriso dele', fim: true },
        { t: 'Olhar a janela acesa até ela apagar', fim: true }
      ]
    }
  }
});

C.cena('a_tra_torre', {
  t: 'A Torre do Selo',
  nos: {
    ini: {
      txt: [
        'A Torre do Selo é estreita e alta, de pedra preta, encostada na muralha do palácio. Dois juramentados guardam a porta. Lá em cima, a janela acesa.',
        'Não há grades nas janelas. Quem guarda os segredos de Ferrumgard não precisa de grade: ninguém entra no Selo sem ter sido entregue por alguém antes.'
      ],
      fx: [{ missao: 'a_traicao', etapa: 3 }],
      op: [
        { t: 'Derrubar os guardas da porta', luta: { inim: [['juramentado', 2]], ok: 'arquivo', fuga: 'fora' } },
        { t: 'Subir pelo muro do palácio', teste: { per: 'atletismo', cd: 15, quem: 'grupo' }, ok: 'arquivo', falha: 'muro' },
        { t: '[Soldado de Durnhal] Render a guarda como se fosse a troca de turno', se: { antecedente: 'soldado' }, ir: 'arquivo' }
      ]
    },
    muro: {
      txt: 'Uma pedra solta. Um grito. A guarda da muralha inteira acende tochas, e um inquisidor de capa preta desce a escada com a espada grande no ombro.',
      op: [
        { t: 'Lutar no pé da muralha', luta: { inim: [['juramentado', 2], ['inquisidor', 1]], ok: 'arquivo', fuga: 'fora' } },
        { t: 'Fugir pelos telhados', ir: 'fora' }
      ]
    },
    arquivo: {
      txt: [
        'O primeiro andar da torre é um arquivo de cartas: milhares de denúncias em pacotes amarrados com fita vermelha, do chão ao teto, organizados por família. Cada pacote tem uma etiqueta com dois nomes: quem entregou e quem foi entregue.',
        'Numa mesa, um pacote novo, com a fita ainda solta. A etiqueta diz: "{grupo}".'
      ],
      extra: [{ se: { flag: 'a_tra_vendido' }, txt: 'Dentro do pacote há só um bilhete em branco, esperando uma letra conhecida.' }],
      op: [
        { t: 'Queimar o arquivo inteiro', fx: [{ flag: 'a_tra_arquivo_queimado' }, { rep: 'povo', v: 1 }], ir: 'galeria' },
        { t: 'Levar o pacote com o nome do grupo', ir: 'galeria' },
        { t: 'Subir sem tocar em nada', ir: 'galeria' }
      ]
    },
    galeria: {
      txt: [
        'O segundo andar é uma galeria de retratos: os Conselheiros do Selo de duzentos anos, em fila, de roupas diferentes, de rostos diferentes. Mas o sorriso é o mesmo em todos. Exatamente o mesmo, como se o pintor tivesse copiado a boca de um quadro para o outro.',
        'No fim da galeria, o último quadro é de Lorde Amiel Varo. Ao lado dele, uma moldura vazia, já pendurada, esperando o próximo.'
      ],
      op: [
        { t: 'Olhar de perto os olhos dos retratos', teste: { sv: 'sab', cd: 14, quem: 'todos' }, falhaFx: [{ dano: '2d8', t: 'psi' }], ok: 'enforcados', falha: 'reflexos' },
        { t: 'Passar correndo pela galeria', ir: 'reflexos' }
      ]
    },
    reflexos: {
      txt: 'O vidro dos quadros escurece e mostra outra coisa: cada um de {voces}, num quarto de estalagem, escrevendo um bilhete sobre os outros. Os reflexos sorriem. Depois saem dos quadros.',
      op: [
        { t: 'Quebrar os próprios reflexos', luta: { inim: [['reflexo', 2]], ok: 'enforcados', fuga: 'fora', titulo: 'Os Rostos da Galeria' } },
        { t: 'Fechar os olhos e subir às cegas', fx: [{ dano: '2d6', t: 'cort', em: 'todos' }], ir: 'enforcados' }
      ]
    },
    enforcados: {
      txt: 'No terceiro andar, pendurados das vigas por cordas, balançam os primeiros delatores da Lei do Amigo Fiel: os que entregaram e depois foram entregues. Estão secos como couro. Quando o grupo entra, eles abrem os olhos, todos, e levantam o braço, e apontam. Cada um aponta para um de {voces}.',
      op: [
        { t: 'Lutar contra os enforcados', luta: { inim: [['a_delator', 3], ['sombra', 2]], ok: 'gabinete', fuga: 'fora' } },
        { t: 'Cortar as cordas antes que eles desçam', teste: { per: 'atletismo', cd: 14, quem: 'grupo' }, ok: 'gabinete', falha: 'enforcados_luta' }
      ]
    },
    enforcados_luta: {
      txt: 'As cordas não cortam. São de ferro trançado, como tudo em Ferrumgard. Os enforcados descem por elas, devagar, apontando.',
      op: [
        { t: 'Lutar', luta: { inim: [['a_delator', 4]], ok: 'gabinete', fuga: 'fora' } },
        { t: 'Recuar escada abaixo', ir: 'fora' }
      ]
    },
    gabinete: {
      txt: 'O último andar é um gabinete simples, de mesa limpa e lareira acesa. Lorde Amiel Varo está sentado, esperando, com taças servidas para todos. — Vocês demoraram — diz, sorrindo. — Eu sabia que viriam. Alguém sempre vem.',
      fx: [{ flag: 'a_tra_covil' }, { missao: 'a_traicao', etapa: 4 }],
      op: [
        { t: 'Sentar diante dele', cena: 'a_tra_caelum' },
        { t: 'Descer e voltar outro dia', fim: true }
      ]
    },
    fora: {
      txt: 'Ninguém persegue {voces} pelas ruas. Na Torre do Selo, a janela continua acesa.',
      op: [
        { t: 'Voltar outra noite', fim: true },
        { t: 'Sumir de Ferrumgard por uns dias', fim: true }
      ]
    }
  }
});

C.cena('a_tra_caelum', {
  t: 'O Sorriso Amigo',
  nos: {
    ini: {
      txt: [
        'Varo serve o vinho com cuidado e empurra as taças para o grupo. Atrás dele, na janela, as cem forcas da avenida. O sorriso continua o mesmo de sempre, o mesmo dos retratos, e de repente fica evidente que ele não sabe fazer outro.',
        '— Perguntem — diz ele. — Eu nunca menti para vocês. Nunca precisei.'
      ],
      extra: [{ se: { flag: 'a_tra_vendido' }, txt: 'Ele levanta a taça na direção de um de vocês, só um, num brinde discreto. Os outros veem.' }],
      op: [
        { t: 'Perguntar quem ele é de verdade', ir: 'quem' },
        { t: 'Dizer que ninguém aqui vai trair ninguém', teste: { sv: 'sab', cd: 15, quem: 'todos' }, falhaFx: [{ dano: '3d8', t: 'psi' }], ok: 'unidos', falha: 'duvida' },
        { t: 'Atacar', luta: A_LUTA_TRAICAO }
      ]
    },
    quem: {
      txt: [
        '— Meu nome verdadeiro é Caelum. — Ele diz isso como quem tira as luvas. — Eu sou o fim de quem confia. A faca nas costas, o veneno do amigo, a forca que o irmão escolheu para você. Antes desta cidade eu andava de banquete em banquete, de corte em corte, devagar. Aqui me deram uma lei. Uma lei inteira só para mim.',
        '— Mas reparem: eu nunca entreguei ninguém. Nem uma vez em duzentos anos. Eu só sentei ao lado, paguei a caneca e escutei. Quem escreveu a carta foram eles. Quem pagou o dobro foi o Império. Quem puxou a corda foi o carrasco. Eu sou só o sorriso que eles precisavam ver para ter coragem.',
        '— Meu irmão da lâmina e eu andamos juntos. Eu abro a porta, ele entra. Quase todas as guerras deste mundo começaram com uma conversa minha.'
      ],
      extra: [{ se: { flag: 'a_tra_vendido' }, txt: '— E um de vocês já me vendeu os outros, por cento e cinquenta moedas. Não é, amigo?' }],
      op: [
        { t: 'Perguntar quantos rostos ele já teve', ir: 'rostos' },
        { t: 'Dizer que ninguém aqui vai trair ninguém', teste: { sv: 'sab', cd: 15, quem: 'todos' }, falhaFx: [{ dano: '3d8', t: 'psi' }], ok: 'unidos', falha: 'duvida' },
        { t: 'Atacar', luta: A_LUTA_TRAICAO }
      ]
    },
    rostos: {
      txt: '— Rostos? — Caelum ri, e por um instante o rosto dele é o de Marta Cravo, depois o de Tomé Grilo, depois o de alguém que um de {voces} amou e perdeu. — Eu não tenho rosto. Eu tenho o rosto de quem vocês confiam. Sai mais barato.',
      op: [
        { t: 'Desviar os olhos e atacar', luta: A_LUTA_TRAICAO },
        { t: 'Perguntar quem ele é de verdade', ir: 'quem' },
        { t: 'Levantar da mesa e ir embora', fim: true }
      ]
    },
    unidos: {
      txt: 'Ninguém pega a taça. Ninguém olha para Caelum. Os olhos de cada um procuram os dos outros e encontram. O sorriso dele, pela primeira vez em duzentos anos, falha num canto da boca. — Que coisa rara — diz, e parece sincero. — Que coisa rara e frágil.',
      fx: [{ cond: 'abencoado', em: 'todos' }],
      op: [
        { t: 'Atacar agora, juntos', luta: A_LUTA_TRAICAO },
        { t: 'Perguntar quem ele é, agora que ele vacila', ir: 'quem' }
      ]
    },
    duvida: {
      txt: 'Alguém do grupo olha para o lado e, por um segundo, vê um companheiro escondendo uma faca. Não há faca nenhuma. A dúvida fica, como farpa debaixo da unha.',
      op: [
        { t: 'Atacar Caelum antes que a dúvida cresça', luta: A_LUTA_TRAICAO },
        { t: 'Perguntar quem ele é', ir: 'quem' }
      ]
    },
    derrota: {
      txt: [
        'Vocês acordam numa cela do Cartório da Delação, acusados de conspiração. Há uma carta de denúncia contra cada um, todas lacradas com as mãos dadas, todas assinadas por um dos outros. As letras são perfeitas.',
        'Três dias depois, sem explicação, a porta se abre. Num bilhete: "Amigos se perdoam. C."'
      ],
      fx: [{ dias: 3 }, { ouro: -50 }, { rep: 'ferro', v: -1 }, { viajar: 'ferrumgard' }],
      op: [
        { t: 'Rasgar o bilhete', fim: true },
        { t: 'Ler as cartas de denúncia uma por uma', fim: true }
      ]
    },
    foge: {
      txt: 'Ninguém persegue. Na porta da torre, os guardas abrem passagem com uma reverência. Caelum quer que {voces} volte{m}.',
      op: [
        { t: 'Voltar outra noite', fim: true },
        { t: 'Não olhar para a janela acesa', fim: true }
      ]
    },
    vence: {
      txt: [
        'Caelum cai na cadeira e não levanta. O sorriso continua no rosto, mas agora é só uma boca torta, de pintura velha. Por baixo, a cara muda sem parar, rosto atrás de rosto, como páginas viradas pelo vento.',
        '— Bem — diz ele, com a voz de muitos. — Agora vocês decidem se confiam no que vão fazer comigo.'
      ],
      op: [
        { t: 'Decidir', ir: 'escolha' },
        { t: 'Cobrir o rosto dele com um lenço antes', ir: 'escolha' }
      ]
    },
    escolha: {
      txt: 'Pela janela, a avenida das cem forcas continua acesa.',
      op: [
        { t: 'Destruir Caelum', ir: 'destroi' },
        { t: 'Um de vocês acolhe o que ele é', fx: [{ aspecto: 'traicao', v: 'acolhido', em: 'escolher' }], ir: 'acolhe' },
        { t: 'Ouvir o acordo que ele oferece', ir: 'acordo' },
        { t: 'Perguntar o que muda no mundo se ele deixar de existir', ir: 'pergunta' }
      ]
    },
    pergunta: {
      txt: '— Se eu acabar, ninguém mais morre traído. — Ele parece achar graça. — Os enforcados da avenida vão ficar pendurados vivos, de olhos abertos, esperando a corda apodrecer. O veneno do amigo vai doer e não vai matar. E a traição vai ficar barata, porque não vai custar mais vida nenhuma. Vocês acham que vão trair menos ou mais?',
      op: [
        { t: 'Pensar nisso', ir: 'escolha' },
        { t: 'Dizer que ele fala como quem quer continuar vivo', ir: 'escolha' }
      ]
    },
    acordo: {
      txt: [
        '— Me deixem ir. Eu saio de Ferrumgard esta noite. Lacro um último papel: a Lei do Amigo Fiel, revogada. O Cartório vai ter de se contentar com a recompensa ordinária. A cidade não vai ficar boa por isso, mas vai ficar mais lenta.',
        '— Só peço uma coisa: um amigo. Um de vocês vai ser meu amigo para sempre. Eu vou aparecer quando você mais precisar. E vou cobrar, um dia, como os amigos cobram.'
      ],
      op: [
        { t: 'Aceitar: um de vocês será amigo de Caelum', fx: [{ dom: 'a_marca_traicao', em: 'escolher' }], ir: 'poupa' },
        { t: 'Recusar e voltar à decisão', ir: 'escolha' }
      ]
    },
    destroi: {
      txt: [
        'Caelum ri, e o riso fica sem voz antes de acabar. O rosto para de mudar e se desmancha como cera perto do fogo, e por baixo não há nada: só a cadeira, a taça e o anel das mãos dadas rolando na mesa.',
        'Lá fora, na avenida, alguma coisa acontece com os enforcados. Os mais recentes param de balançar e começam a se mexer. Abrem os olhos. Estão vivos na corda, e não vão morrer dela.'
      ],
      fx: [{ aspecto: 'traicao', v: 'destruido' }, { missao: 'a_traicao', fim: 'concluida' }, { xp: 1050 }, { item: 'a_anel_selo' }],
      op: [
        { t: 'Descer à avenida para tirar os enforcados da corda', fx: [{ rep: 'povo', v: 1 }, { rep: 'ferro', v: -1 }], fim: true },
        { t: 'Sair de Ferrumgard antes que alguém pergunte pelo conselheiro', fim: true },
        { t: 'Ficar olhando a avenida pela janela', fim: true }
      ]
    },
    acolhe: {
      txt: [
        'Caelum estende a mão para {ator}, e o aperto é o mais caloroso que {ator} já recebeu na vida. — Seja meu amigo — diz ele, e entra pela mão, pelo pulso, pelo peito. Some. Na cadeira ficam a roupa dele e o anel.',
        '{ator} olha para os companheiros e, pela primeira vez, sabe exatamente o que cada um está pensando. Sabe quem mentiu hoje, e sobre o quê. É um dom. É também a coisa mais solitária do mundo.'
      ],
      fx: [{ missao: 'a_traicao', fim: 'concluida' }, { xp: 1050 }, { item: 'a_anel_selo' }],
      op: [
        { t: 'Perguntar a {ator} quem mentiu', fim: true },
        { t: 'Pedir a {ator} que nunca conte', fim: true },
        { t: 'Descer a torre sem olhar para {ator}', fim: true }
      ]
    },
    poupa: {
      txt: [
        'Caelum aperta a mão de {ator} com as duas mãos. — Amigos — diz. Lacra um papel na mesa, sem ler, e o entrega ao grupo: a revogação da Lei do Amigo Fiel, com o selo das mãos dadas. Depois põe um chapéu simples, pega a bengala e sai pela porta da frente da Torre do Selo, cumprimentando os guardas pelo nome.',
        'Na mesa ficou o anel. Nunca mais ele é visto em Ferrumgard. Nos dias seguintes, ninguém no palácio consegue lembrar direito o rosto dele.'
      ],
      fx: [{ aspecto: 'traicao', v: 'poupado' }, { missao: 'a_traicao', fim: 'concluida' }, { xp: 1050 }, { item: 'a_anel_selo' }, { trevas: 1, em: 'ator' }, { rep: 'povo', v: 1 }],
      op: [
        { t: 'Pregar a revogação na porta do Cartório', fim: true },
        { t: 'Guardar o papel e sair da torre em silêncio', fim: true }
      ]
    }
  }
});

C.cena('a_tra_eco', {
  t: 'Ferrumgard, Depois do Selo',
  nos: {
    ini: {
      txt: 'Ferrumgard continua de ferro: forcas na avenida, fila no Cartório, crianças decorando o Juramento antes de aprender a ler.',
      fx: [{ flag: 'a_tra_eco' }],
      extra: [
        { se: { aspecto: 'traicao', v: 'destruido' }, txt: 'Na avenida, os enforcados por delação estão vivos. Balançam na corda de olhos abertos há dias e não morrem. De noite, dá para ouvir os pés baterem na madeira. A cidade decidiu tirá-los da forca e mandá-los para as minas. O Cartório continua aberto, e a fila, maior: trair ficou barato, porque já não mata.' },
        { se: { aspecto: 'traicao', v: 'acolhido' }, txt: 'O Mercado da Delação esvazia quando quem carrega Caelum passa. Os delatores de profissão baixam os olhos, porque essa pessoa olha e sabe. Dois deles se enforcaram sozinhos antes de serem entregues.' },
        { se: { aspecto: 'traicao', v: 'poupado' }, txt: 'A Lei do Amigo Fiel foi revogada com o selo das mãos dadas, o último lacre do Conselheiro Varo, que sumiu numa noite de chuva. O Cartório paga só a recompensa ordinária. A fila diminuiu um terço. Os outros dois terços continuam.' },
        { se: { flag: 'a_tra_arquivo_queimado' }, txt: 'O arquivo da Torre do Selo queimou, e com ele duzentos anos de cartas. Algumas famílias nunca vão saber quem as entregou. Outras preferem assim.' }
      ],
      op: [
        { t: 'Procurar Marta Cravo na avenida', se: { flag: 'a_tra_marta' }, ir: 'marta' },
        { t: 'Passar pelo Cartório da Delação', ir: 'cartorio' },
        { t: 'Seguir viagem', fim: true }
      ]
    },
    marta: {
      txt: 'Marta Cravo continua de luto, na mesma avenida.',
      extra: [
        { se: { aspecto: 'traicao', v: 'destruido' }, txt: 'Ela está ao pé de uma forca nova, a do homem que denunciou Jonas Leme. Ele está vivo na corda, de olhos abertos. Marta olha para ele por muito tempo. Depois vai embora sem dizer nada.' },
        { se: { aspecto: 'traicao', v: 'acolhido' }, txt: 'Ela pergunta a quem carrega o Bom Amigo se ele sofreu. Não espera a resposta.' },
        { se: { aspecto: 'traicao', v: 'poupado' }, txt: 'Ela aponta a revogação pregada na porta do Cartório. — Acabou a recompensa em dobro — diz. — Agora vão entregar pela metade do preço.' }
      ],
      op: [
        { t: 'Ficar um pouco ao lado dela, calado', fim: true },
        { t: 'Deixar algumas moedas no bolso do casaco dela', fx: [{ ouro: -5 }, { rep: 'povo', v: 1 }], fim: true }
      ]
    },
    cartorio: {
      txt: 'Na porta do Cartório da Delação, a fila de sempre.',
      extra: [
        { se: { aspecto: 'traicao', v: 'destruido' }, txt: 'Tomé Grilo carimba denúncias mais depressa do que nunca. Ele não treme mais. Ninguém morre por isso agora, diz, então não há por que tremer.' },
        { se: { aspecto: 'traicao', v: 'acolhido' }, txt: 'Tomé Grilo vê quem carrega o Bom Amigo e fecha a janela do balcão. Ele sabe que essa pessoa sabe.' },
        { se: { aspecto: 'traicao', v: 'poupado' }, txt: 'Tomé Grilo foi promovido. O novo Conselheiro do Selo é um homem sem graça, de sorriso torto, que todos odeiam. Tomé acha isso um alívio.' }
      ],
      op: [
        { t: 'Entrar na fila e não denunciar ninguém, só para ocupar um lugar', fim: true },
        { t: 'Seguir viagem', fim: true }
      ]
    }
  }
});
