/* Crônicas de Vaelmor — missões secundárias do sul, parte 3: Terra Magra (e a Estalagem do Meio-Caminho). Prefixo s_. */
'use strict';
C.arquivo('secundarias_sul');

/* ======================================================================
   TERRA MAGRA (nível 3 a 6)
   ====================================================================== */
C.monstro('s_coletor', { n: 'Coletor de Ferro', tipo: 'humanoide', nd: '1', ca: 15, pv: 30, m: [2, 1, 2, 0, 0, 0],
  ac: [{ n: 'Maça', a: 4, d: '1d6+2', t: 'cont' }, { n: 'Besta Leve', a: 3, d: '1d8+1', t: 'perf', dist: 1 }], ouro: '2d10',
  desc: 'Leva o grão para o Celeiro do Rei e deixa a fome para quem plantou.' });

/* ---------- O que Vai na Panela — investigação (nível 3) ---------- */
C.pnj('s_tico', { n: 'Tico', desc: 'Menino de Grãoseco. Economiza força para procurar a avó.' });
C.pnj('s_quiteria', { n: 'Vó Quitéria', desc: 'Fiandeira de oitenta anos que não fia mais. O conselho de Grãoseco decidiu que ela não aguenta o inverno.' });
C.pnj('s_abilio', { n: 'Abílio Seco', desc: 'Chefe do conselho de Grãoseco. Faz a lista das quintas-feiras e chora sozinho depois.' });
C.pnj('s_firmina', { n: 'Dona Firmina', desc: 'Parteira de Grãoseco. Sabe cortar, e por isso corta.' });

C.missao('s_panela', {
  n: 'O que Vai na Panela', tipo: 'secundaria', reg: 'terra_magra', nv: 3, grupo: 'qualquer',
  desc: 'Em Grãoseco, a panela da praça nunca esvazia, e os velhos vão morar com parentes que não existem.',
  etapas: ['Procurar Vó Quitéria em Grãoseco.', 'Descobrir o que o conselho decide às quintas-feiras.', 'Estar na reunião do conselho e mudar, ou não, a escolha.']
});

C.cena('s_panela_ini', {
  t: 'A Avó de Tico',
  nos: {
    ini: {
      txt: [
        'Tico tem nove anos e anda devagar, como todas as crianças de Grãoseco: correr gasta o que não se tem. Para na frente de quem tem cara de estrangeiro e fala sem rodeio.',
        '— O conselho chamou minha vó ontem. Disseram que ela foi morar com a filha em Vale-Raso. A vó não tem filha em Vale-Raso. A vó só tem eu.',
        'Atrás dele, na praça, a panela comunitária ferve como sempre. Uma mulher mexe com uma pá de madeira. O cheiro é de carne, e ninguém em Grãoseco tem carne desde a última coleta.'
      ],
      extra: [
        { se: { flag: 's_davi_graoseco' }, txt: 'Ao lado de Tico está um menino mais novo, de pele marcada por queimadura antiga, que olha a panela com fome e medo. É Davi, o filho de Melina, que agora mora com a tia aqui.' },
        { se: { aspecto: 'fome', v: 'destruido' }, txt: 'Desde que a Fome foi destruída, ninguém em Grãoseco morre de fome. Emagrecem até virar couro sobre osso e continuam de pé. A panela não ficou vazia por isso.' }
      ],
      op: [
        { t: 'Prometer procurar a avó dele', fx: [{ missao: 's_panela', etapa: 0 }], ir: 'aceita' },
        { t: 'Dizer que a avó deve estar bem', fim: true }
      ]
    },
    aceita: {
      txt: 'Tico não agradece. Aponta a casa do conselho, depois a panela, e vai sentar na sombra para não gastar força.',
      op: [
        { t: 'Dar a Tico o pão que tiver na mochila', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Dizer a ele que guarde as forças e espere', fim: true }
      ]
    }
  }
});

C.cena('s_panela_busca', {
  t: 'A Panela da Praça',
  nos: {
    ini: {
      txt: [
        'Grãoseco é uma aldeia de lavradores magros como espantalhos. As portas ficam abertas porque não há nada para roubar. No meio da praça, a panela comunitária, do tamanho de uma banheira, ferve sobre um fogo que nunca apaga.',
        'O conselho se reúne às quintas-feiras na casa de Abílio Seco. Hoje é terça.'
      ],
      fx: [{ missao: 's_panela', etapa: 1 }],
      op: [
        { t: 'Olhar a panela de perto', ir: 'hub' },
        { t: 'Perguntar às crianças da praça quem sumiu', ir: 'hub' }
      ]
    },
    hub: {
      txt: 'O que procurar em Grãoseco?',
      op: [
        { t: 'Examinar o que boia na panela', se: { semFlag: 's_panela_t1' }, fx: [{ flag: 's_panela_t1' }], teste: { per: 'medicina', cd: 12 }, ok: 'ossos', falha: 'ossos_mal' },
        { t: 'Seguir Dona Firmina à noite', se: { semFlag: 's_panela_t2' }, fx: [{ flag: 's_panela_t2' }], teste: { per: 'furtividade', cd: 13 }, ok: 'defumador', falha: 'flagra' },
        { t: 'Conversar com Dona Firmina', se: { semFlag: 's_panela_t3' }, fx: [{ flag: 's_panela_t3' }], teste: { per: 'intuicao', cd: 13 }, ok: 'firmina', falha: 'firmina_mal' },
        { t: 'Esperar a reunião de quinta-feira', fx: [{ missao: 's_panela', etapa: 2 }], cena: 's_panela_conselho' },
        { t: 'Voltar depois', fim: true }
      ]
    },
    ossos: {
      txt: [
        'Os ossos da panela são finos demais para porco e compridos demais para cão. No fundo, preso entre dois, um botão de osso talhado em forma de flor.',
        'Uma vizinha empalidece ao ver o botão. Era do casaco de Seu Anselmo, que na lua passada foi morar com o filho. Seu Anselmo não tinha filho.'
      ],
      fx: [{ flag: 's_panela_prova' }],
      op: [
        { t: 'Guardar o botão em forma de flor', ir: 'hub' },
        { t: 'Devolver o botão à vizinha', ir: 'hub' }
      ]
    },
    ossos_mal: {
      txt: 'O caldo é grosso e escuro. A mulher da pá olha feio e fecha a tampa. — Quem não planta, não prova.',
      op: [
        { t: 'Recuar sem discutir', ir: 'hub' },
        { t: 'Perguntar o que ela planta, se não há semente', ir: 'hub' }
      ]
    },
    defumador: {
      txt: [
        'Firmina sai depois da meia-noite com uma tigela de caldo e vai até o defumador atrás da casa do conselho. Destranca a porta, entra, sai sem a tigela, tranca de novo.',
        'Pelas frestas, uma voz de velha agradece. Outras duas tossem. Lá dentro estão Vó Quitéria, um homem que cospe sangue e uma moça de perna quebrada. Vivos. Esperando quinta-feira.'
      ],
      fx: [{ flag: 's_panela_viva' }],
      op: [
        { t: 'Prometer pela fresta que alguém volta', ir: 'hub' },
        { t: 'Ir embora sem fazer barulho', ir: 'hub' }
      ]
    },
    flagra: {
      txt: 'Uma tábua estala. Firmina se vira com a tigela na mão e olha longamente para a escuridão. Depois volta para casa sem ir aonde ia.',
      op: [
        { t: 'Ficar imóvel até ela entrar', ir: 'hub' },
        { t: 'Sair do escuro e dar boa noite', ir: 'hub' }
      ]
    },
    firmina: {
      txt: [
        'Firmina é parteira há trinta anos. Puxou metade de Grãoseco para o mundo. Quando a pergunta certa chega, ela não mente. Só olha para as mãos.',
        '— Os coletores levaram o grão até a semente. Temos trinta crianças. Toda quinta o conselho escolhe quem não aguenta o inverno. Eu corto. Sou parteira: sei cortar sem que doa muito.',
        '— As crianças comem. Ninguém conta para elas o quê.'
      ],
      fx: [{ flag: 's_panela_firmina' }],
      op: [
        { t: 'Segurar as mãos dela', ir: 'hub' },
        { t: 'Perguntar quem faz a lista', ir: 'hub' }
      ]
    },
    firmina_mal: {
      txt: 'Firmina fala do tempo, da coleta, do preço do sal. Não fala de mais nada.',
      op: [
        { t: 'Falar do tempo também', ir: 'hub' },
        { t: 'Agradecer e ir embora', ir: 'hub' }
      ]
    }
  }
});

C.cena('s_panela_conselho', {
  t: 'A Lista de Quinta-Feira',
  nos: {
    ini: {
      txt: [
        'A reunião é na casa de Abílio Seco: três cadeiras, uma vela, uma folha de papel. Abílio lê com a voz de quem lê o preço do trigo.',
        '— Quitéria, oitenta anos, fiandeira, não fia mais. Joaquim Pardo, tosse de sangue. Zélia, perna quebrada, não colhe nesta safra. — Ele larga o papel. — Três nesta semana.',
        'Ele olha para os estrangeiros sem raiva. — A conta é essa: trinta crianças, nenhum grão, quatro meses de inverno. Quem tiver outra conta, que me mostre.'
      ],
      extra: [
        { se: { flag: 's_panela_adiada' }, txt: 'A semana de prazo passou. Abílio não guardou a lista. Só esperou.' },
        { se: { flag: 's_celeiro_grao' }, txt: 'Mas desta vez há sacos de grão no galpão comunitário, tirados do Celeiro do Rei numa noite que Grãoseco não vai esquecer. Abílio não sabe para onde olhar.' },
        { se: { flag: 's_panela_viva' }, txt: 'Três pessoas esperam no defumador. Ainda estão vivas.' }
      ],
      op: [
        { t: '[Com o grão do Celeiro] Lembrar ao conselho que há grão para o inverno', se: { flag: 's_celeiro_grao' }, ir: 'grao' },
        { t: 'Comprar comida para a aldeia atravessar o inverno (150 po)', se: { ouro: 150 }, mostrar: 'Precisa de 150 po.', fx: [{ ouro: -150 }], ir: 'compra' },
        { t: 'Caçar no trigo morto para encher a panela de outra carne', ir: 'caca' },
        { t: 'Pedir uma semana: o grão do Celeiro do Rei pode vir', se: [{ semFlag: 's_celeiro_grao' }, { semFlag: 's_panela_adiada' }], fx: [{ flag: 's_panela_adiada' }], ir: 'adiada' },
        { t: 'Tirar os três do defumador à força', ir: 'forca' },
        { t: 'Aceitar a conta deles e ir embora', fx: [{ trevas: 1, em: 'escolher' }], ir: 'aceita' }
      ]
    },
    grao: {
      txt: [
        'Abílio pega a folha da lista e a segura sobre a vela até ela acender. Firmina chora pela primeira vez em anos, sem barulho. O terceiro conselheiro vai pessoalmente abrir o defumador.',
        'Vó Quitéria sai apoiada em Tico. Pergunta se perdeu a quinta-feira. Ninguém tem coragem de responder.',
        'Naquela noite, a panela da praça ferve com grão e mais nada. Tem gosto de nada. É o melhor caldo de Grãoseco em dois anos.'
      ],
      fx: [{ rep: 'povo', v: 2 }, { flag: 's_panela_vazia' }, { missao: 's_panela', fim: 'concluida' }, { xp: 300 }],
      op: [
        { t: 'Ficar para o caldo da noite', fim: true },
        { t: 'Ir embora antes que alguém agradeça', fim: true }
      ]
    },
    compra: {
      txt: [
        'Cento e cinquenta peças compram sacos de feijão, toucinho e farinha de mascates que nunca param em Grãoseco porque ninguém aqui compra nada. Dá para o inverno. Raspando, dá.',
        'Abílio dobra a lista e põe no bolso, em vez de queimar. — Para o próximo inverno — ele diz. — Que vai vir.',
        'Tico leva a avó para casa no colo, quase. Ela pesa menos que ele.'
      ],
      fx: [{ rep: 'povo', v: 2 }, { flag: 's_panela_vazia' }, { missao: 's_panela', fim: 'concluida' }, { xp: 300 }],
      op: [
        { t: 'Ajudar a descarregar os sacos', fim: true },
        { t: 'Pedir a Abílio que queime a lista quando o inverno acabar', fim: true }
      ]
    },
    caca: {
      txt: 'No trigo morto em volta de Grãoseco há coisas que comem as raízes e às vezes as pessoas: larvas do tamanho de cães, crias da Fome. Carne é carne.',
      op: [{ t: 'Caçar as crias da Fome', luta: { inim: [['larva_fome', 5]], ok: 'carne', fuga: 'ini' } },
        { t: 'Desistir da caça e voltar à mesa do conselho', ir: 'ini' }]
    },
    carne: {
      txt: [
        'A carne das crias é cinzenta e amarga, mas ferve. Dá para um mês. Abílio aceita e libera os três do defumador.',
        '— Um mês — ele repete, olhando a lista. — Depois a conta volta.'
      ],
      fx: [{ rep: 'povo', v: 1 }, { missao: 's_panela', fim: 'concluida' }, { xp: 300 }],
      op: [
        { t: 'Dividir a primeira tigela com Tico', fim: true },
        { t: 'Avisar Abílio que a carne não vai durar', fim: true }
      ]
    },
    adiada: {
      txt: 'Abílio pensa muito tempo. — Uma semana. Firmina leva caldo para o defumador. Se em sete dias o grão do Rei não aparecer, a lista vale.',
      fx: [{ log: 'O conselho de Grãoseco deu uma semana. O grão está no Celeiro do Rei, a um dia de estrada.' }],
      op: [
        { t: 'Prometer que o grão vem', fim: true },
        { t: 'Levar caldo para o defumador antes de ir', fim: true }
      ]
    },
    forca: {
      txt: [
        'Ninguém em Grãoseco tem força para impedir. A porta do defumador cede no segundo chute. Quitéria, Joaquim e Zélia saem para a praça, piscando para a luz.',
        'Abílio assiste da janela e depois pega uma folha nova. — Então na semana que vem escolhemos três outros — diz, para ninguém em especial. Quitéria vai embora com Tico, pela estrada da Estalagem do Meio-Caminho, a pé.'
      ],
      fx: [{ flag: 's_panela_forca' }, { missao: 's_panela', fim: 'concluida' }, { xp: 300 }],
      op: [
        { t: 'Acompanhar Quitéria e Tico até a estrada', fim: true },
        { t: 'Encarar Abílio pela janela antes de ir', fim: true }
      ]
    },
    aceita: {
      txt: [
        'Ninguém pede que fiquem para a quinta-feira. Na sexta, a panela ferve mais forte.',
        'Tico continua sentado na sombra da praça, esperando a avó voltar de Vale-Raso.'
      ],
      fx: [{ missao: 's_panela', fim: 'concluida' }, { xp: 150 }],
      op: [
        { t: 'Passar por Tico sem olhar', fim: true },
        { t: 'Dizer a Tico que a avó foi para longe', fx: [{ trevas: 1, em: 'escolher' }], fim: true }
      ]
    }
  }
});

C.acao('graoseco', { t: 'Falar com o menino que procura a avó', cena: 's_panela_ini', missao: 's_panela', se: { missao: 's_panela', estado: 'nova' }, ico: 'fala' });
C.acao('graoseco', { t: 'Investigar a panela e o conselho', cena: 's_panela_busca', missao: 's_panela', se: { ou: [{ missao: 's_panela', etapa: 0 }, { missao: 's_panela', etapa: 1 }] }, ico: 'olho' });
C.acao('graoseco', { t: 'Ir à reunião do conselho', cena: 's_panela_conselho', missao: 's_panela', se: { missao: 's_panela', etapa: 2 }, ico: 'fala' });
C.rumor({ reg: 'terra_magra', txt: 'Em Grãoseco a panela da praça nunca esvazia. Ninguém pergunta o que vai nela. Às quintas-feiras o conselho se reúne, e na sexta alguém foi morar com parentes.', se: { missao: 's_panela', estado: 'nova' } });

/* ---------- Os Sacos do Rei — roubo (nível 5, dupla) ----------
   Coletores andam sempre em dupla: o porteiro do Celeiro conta dois e abre; três já é patrulha e precisa de ordem escrita. */
C.pnj('s_firmo', { n: 'Firmo', desc: 'Ferreiro de Grãoseco sem ferro para trabalhar. Tem um plano e trinta sacos vazios.' });
C.pnj('s_gusmao', { n: 'Irmãos Gusmão', desc: 'Lauro e Nico, coletores de Ferro. Bebem toda noite na Estalagem do Meio-Caminho com o pão branco que tiram de Grãoseco.' });
C.pnj('s_brandt', { n: 'Comandante Otávio Brandt', desc: 'Comanda o Celeiro do Rei. Conta os sacos todas as manhãs, e conta as forcas quando faltam sacos.' });
C.item('s_uniformes', { n: 'Fardas de Coletor', k: 'chave', $: 0, desc: 'Duas fardas de coletor de Ferro, com a insígnia do Celeiro do Rei. Cheiram a cerveja e a pão branco.' });

C.missao('s_celeiro', {
  n: 'Os Sacos do Rei', tipo: 'secundaria', reg: 'terra_magra', nv: 5, grupo: 'dupla',
  desc: 'Duas fardas de coletor, uma porta que conta até dois e um porão cheio do grão que Grãoseco plantou.',
  etapas: ['Conseguir duas fardas de coletor na Estalagem do Meio-Caminho.', 'Entrar no Celeiro do Rei na contagem da tarde.', 'Abrir a calha do porão à meia-noite.', 'Decidir em quem cai a culpa.']
});

C.cena('s_celeiro_ini', {
  t: 'O Plano do Ferreiro',
  nos: {
    ini: {
      txt: [
        'Firmo, o ferreiro de Grãoseco, não tem ferro há dois anos. Os coletores levaram até as ferraduras. Tem braços de ferreiro e o resto do corpo de lavrador faminto.',
        '— Os coletores andam sempre em dupla. O porteiro do Celeiro conta dois e abre. Três já é patrulha, e patrulha precisa de ordem escrita. Duas fardas, duas pessoas, e a porta abre sozinha.',
        '— À meia-noite, alguém lá dentro abre a calha do porão norte. A gente espera do lado de fora com trinta sacos vazios. Só isso.',
        '— Os irmãos Gusmão bebem toda noite na Estalagem do Meio-Caminho. As fardas deles servem. O resto, é com quem tiver coragem.'
      ],
      extra: [{ se: { imp: 'ferro', v: 'morto' }, txt: 'Desde que o Imperador de Ferro morreu, metade da guarnição do Celeiro desertou. A outra metade ficou para vender o grão por conta própria. Os juramentos ainda ardem no peito deles, mas ninguém mais sabe a quem obedecer.' }],
      op: [
        { t: 'Aceitar o plano', fx: [{ missao: 's_celeiro', etapa: 0 }], ir: 'aceita' },
        { t: 'Recusar', fim: true }
      ]
    },
    aceita: {
      txt: 'Firmo aperta a mão da dupla com uma força que não combina com a magreza. — Dentro da estalagem ninguém mata ninguém. Lembrem disso. Do lado de fora da porta, é outra conversa.',
      op: [
        { t: 'Pedir a Firmo que reze pela dupla', fim: true },
        { t: 'Perguntar a Firmo o que ele vai fazer se der errado', fim: true }
      ]
    }
  }
});

C.cena('s_celeiro_fardas', {
  t: 'Os Irmãos Gusmão',
  nos: {
    ini: {
      txt: [
        'Na Estalagem do Meio-Caminho, os irmãos Gusmão bebem num canto com as fardas de coletor abertas no peito, mostrando o Juramento em brasa velha. Cantam uma canção sobre trigo. Em cima da mesa há um saco de pão branco que nenhum lavrador de Grãoseco vê há um ano.',
        'A estalajadeira, Ama Corrente, enxuga canecas e observa tudo. Na parede atrás dela, pintada a cal, a lei da casa: aqui dentro ninguém mata ninguém.'
      ],
      op: [
        { t: 'Pagar rodada atrás de rodada até os dois dormirem', teste: { per: 'enganacao', cd: 13 }, ok: 'dormem', falha: 'briga' },
        { t: 'Tirar as fardas do quarto deles enquanto bebem', teste: { per: 'prestidigitacao', cd: 14 }, ok: 'furto', falha: 'briga' },
        { t: 'Comprar as fardas (60 po)', se: { ouro: 60 }, mostrar: 'Precisa de 60 po.', fx: [{ ouro: -60 }], ir: 'compra' },
        { t: 'Esperar os dois do lado de fora da porta', ir: 'emboscada' }
      ]
    },
    dormem: {
      txt: 'Na sexta rodada, Nico canta sozinho. Na oitava, Lauro dorme com a cara no pão. As fardas saem dos ombros deles sem que nenhum dos dois perceba. Ama Corrente vê tudo e não diz nada: roubo não é morte.',
      fx: [{ item: 's_uniformes' }, { flag: 's_celeiro_gusmao_vivos' }, { missao: 's_celeiro', etapa: 1 }],
      op: [
        { t: 'Deixar uma moeda para Ama Corrente pelo incômodo', fx: [{ ouro: -1 }], fim: true },
        { t: 'Sair antes que os Gusmão acordem', fim: true }
      ]
    },
    furto: {
      txt: 'O quarto dos Gusmão fica em cima do estábulo. As fardas estão penduradas num prego, ao lado de uma lista de nomes de Grãoseco com cruzes. A lista fica. As fardas vão.',
      fx: [{ item: 's_uniformes' }, { flag: 's_celeiro_gusmao_vivos' }, { missao: 's_celeiro', etapa: 1 }],
      op: [
        { t: 'Levar também a lista de nomes de Grãoseco', fx: [{ flag: 's_celeiro_lista' }], fim: true },
        { t: 'Deixar a lista onde está e sair', fim: true }
      ]
    },
    compra: {
      txt: 'Lauro ri tanto que engasga. — Farda se perde. Diz que foi roubada, ganha outra. Sessenta peças é mais do que a gente tira de Grãoseco num mês. Quase.',
      fx: [{ item: 's_uniformes' }, { flag: 's_celeiro_gusmao_vivos' }, { missao: 's_celeiro', etapa: 1 }],
      op: [
        { t: 'Vestir a farda na frente deles', fim: true },
        { t: 'Sair sem rir junto', fim: true }
      ]
    },
    briga: {
      txt: 'Nico percebe. Levanta, derruba a cadeira, leva a mão à maça. Ama Corrente bate com a caneca no balcão uma vez só, e a estalagem inteira fica em silêncio. — Aqui dentro, não. — Os Gusmão saem resmungando para a noite.',
      op: [
        { t: 'Pedir desculpas a Ama Corrente', ir: 'emboscada' },
        { t: 'Seguir os Gusmão para fora', ir: 'emboscada' }
      ]
    },
    emboscada: {
      txt: 'Do lado de fora da porta da estalagem a lei antiga acaba. Os irmãos Gusmão saem cambaleando para a estrada, rindo, e encontram a dupla esperando no escuro.',
      op: [
        { t: 'Lutar contra os Gusmão', luta: { inim: [['s_coletor', 2]], ok: 'mortos' } },
        { t: 'Cortar a garganta dos dois enquanto urinam na vala', fx: [{ trevas: 1, em: 'escolher' }], ir: 'mortos' }
      ]
    },
    mortos: {
      txt: 'Os Gusmão ficam na vala da estrada, a dez passos da porta da estalagem. Lá dentro, ninguém viu nada, porque lá dentro ninguém matou ninguém. As fardas têm sangue na gola. Vai secar.',
      fx: [{ item: 's_uniformes' }, { flag: 's_celeiro_gusmao_mortos' }, { missao: 's_celeiro', etapa: 1 }],
      op: [
        { t: 'Arrastar os corpos para longe da estrada', fim: true },
        { t: 'Deixar os Gusmão na vala, para os corvos', fim: true }
      ]
    }
  }
});

C.cena('s_celeiro_entrada', {
  t: 'A Contagem da Tarde',
  nos: {
    ini: {
      txt: [
        'O Celeiro do Rei é uma fortaleza de pedra no meio dos campos cinzentos. O cheiro de pão sai pelas seteiras. Lá embaixo, na estrada, os lavradores passam de cabeça baixa para não sentir.',
        'Na contagem da tarde, os coletores voltam em duplas, com as carroças vazias. O porteiro, um velho de Ferro com uma lista e um lápis, conta cada dupla em voz alta: — Um, dois. Entra. — Um, dois. Entra.',
        'A farda dos Gusmão aperta nos ombros.'
      ],
      extra: [{ se: { imp: 'ferro', v: 'morto' }, txt: 'O porteiro está bêbado, a lista rasgada, e metade das seteiras não tem vigia.' }],
      op: [
        { t: 'Passar pela contagem como se fosse só mais uma tarde', se: { item: 's_uniformes' }, mostrar: 'Precisa das fardas de coletor.', teste: { per: 'enganacao', cd: 14 }, ok: 'dentro', falha: 'suspeita' },
        { t: '[Soldado de Durnhal] Responder à contagem como um veterano', se: [{ antecedente: 'soldado' }, { item: 's_uniformes' }], ir: 'dentro' },
        { t: 'Entrar no meio da confusão da guarnição sem dono', se: [{ imp: 'ferro', v: 'morto' }, { item: 's_uniformes' }], ir: 'dentro' },
        { t: 'Esperar a próxima dupla de coletores e entrar colado nela', teste: { per: 'furtividade', cd: 16 }, ok: 'dentro', falha: 'suspeita' },
        { t: 'Desistir desta contagem e voltar na próxima', fim: true }
      ]
    },
    suspeita: {
      txt: 'O porteiro levanta os olhos da lista. — Gusmão tem barba. Os dois têm barba. — O lápis para no ar.',
      op: [
        { t: 'Dizer que a barba foi cortada por causa dos piolhos', teste: { per: 'intimidacao', cd: 14 }, ok: 'dentro', falha: 'portao' },
        { t: 'Calar o porteiro antes que ele grite', ir: 'portao' }
      ]
    },
    portao: {
      txt: 'O porteiro grita. Um juramentado aparece na guarita e um coletor desce do muro.',
      op: [{ t: 'Lutar no portão', luta: { inim: [['juramentado', 1], ['s_coletor', 1]], ok: 'dentro_alarme' } },
        { t: 'Correr para dentro antes que o portão feche', fx: [{ dano: '1d8', t: 'perf', em: 'aleatorio' }], ir: 'dentro_alarme' }]
    },
    dentro_alarme: {
      txt: 'O portão é atravessado com sangue e pressa. O alarme não tocou ainda, mas vai tocar. A dupla se enfia entre as pilhas de sacos e espera a meia-noite no escuro, sem respirar alto.',
      fx: [{ flag: 's_celeiro_alarme' }],
      op: [
        { t: 'Prender a respiração e esperar', ir: 'dentro' },
        { t: 'Limpar o sangue da farda com palha', ir: 'dentro' }
      ]
    },
    dentro: {
      txt: [
        'Lá dentro, sacos de grão até o teto. Muitos estão podres, com o trigo germinando dentro da juta, e ninguém tira. Soldados gordos jogam cartas em cima dos sacos.',
        'No fundo do pátio, uma cela de grades: lavradores presos por esconder semente. Um deles reconhece as fardas e cospe no chão.'
      ],
      fx: [{ flag: 's_celeiro_presos' }, { missao: 's_celeiro', etapa: 2 }],
      op: [{ t: 'Esperar a meia-noite', cena: 's_celeiro_porao' },
        { t: 'Prometer aos presos, com os olhos, que alguém volta', cena: 's_celeiro_porao' }]
    }
  }
});

C.cena('s_celeiro_porao', {
  t: 'A Calha do Porão Norte',
  nos: {
    ini: {
      txt: [
        'Meia-noite. O porão norte cheira a mofo e a pão. A calha de despejo, por onde o grão desce para as carroças nos tempos de envio, está trancada com um cadeado do tamanho de um punho.',
        'Do outro lado da parede, no escuro do campo, Firmo e trinta lavradores esperam com sacos vazios.'
      ],
      op: [
        { t: 'Bater três vezes na parede, como combinado com Firmo', ir: 'hub' },
        { t: 'Começar pelo cadeado sem perder tempo', ir: 'hub' }
      ]
    },
    hub: {
      txt: 'O tempo corre. O próximo turno de guarda passa em uma hora.',
      op: [
        { t: 'Soltar os lavradores presos na cela', se: [{ flag: 's_celeiro_presos' }, { semFlag: 's_celeiro_t1' }], fx: [{ flag: 's_celeiro_t1' }], teste: { per: 'furtividade', cd: 14 }, ok: 'cela', falha: 'barulho' },
        { t: 'Arrombar o cadeado da calha', teste: { per: 'prestidigitacao', cd: 15 }, ok: 'aberta', falha: 'barulho' },
        { t: 'Arrancar a calha na força', teste: { per: 'atletismo', cd: 15 }, ok: 'aberta', falha: 'barulho' }
      ]
    },
    cela: {
      txt: 'As grades da cela cedem com um ferro de alavanca. Os presos saem descalços, sem uma palavra. O que cuspiu nas fardas agora segura a lamparina para a dupla trabalhar.',
      fx: [{ flag: 's_celeiro_soltos' }],
      op: [
        { t: 'Mandar os presos ficarem quietos', ir: 'hub' },
        { t: 'Dar a lamparina ao que cuspiu', ir: 'hub' }
      ]
    },
    barulho: {
      txt: 'O ferro bate na pedra com um estrondo que corre o porão inteiro. Passos na escada. Uma lanterna. O Irmão-Inquisidor do Celeiro desce de espada na mão, e um juramentado vem atrás.',
      op: [
        { t: 'Lutar', se: { semFlag: 'imp_ferro_morto' }, luta: { inim: [['inquisidor', 1], ['juramentado', 1]], ok: 'aberta', fuga: 'fuga' } },
        { t: 'Lutar', se: { flag: 'imp_ferro_morto' }, luta: { inim: [['s_coletor', 3]], ok: 'aberta', fuga: 'fuga' } },
        { t: 'Pular pela calha meio aberta', ir: 'fuga' },
        { t: 'Apagar a lanterna com um saco de grão e se esconder', teste: { per: 'furtividade', cd: 15 }, ok: 'aberta', falha: 'fuga' }
      ]
    },
    fuga: {
      txt: 'A dupla salta pela calha meio aberta e cai entre os lavradores. Alguns sacos descem junto, rasgados. Firmo enche o que pode e todos correm pelo campo antes que as tochas apareçam no muro.',
      fx: [{ flag: 's_celeiro_grao' }, { flag: 's_celeiro_pouco' }, { rep: 'povo', v: 1 }, { rep: 'ferro', v: -1 }, { missao: 's_celeiro', etapa: 3 }],
      op: [{ t: 'Esperar a manhã', cena: 's_celeiro_culpa' },
        { t: 'Carregar um saco rasgado nas costas', cena: 's_celeiro_culpa' }]
    },
    aberta: {
      txt: [
        'A calha abre, e o grão escorre por ela como água. Do lado de fora, alguém começa a chorar e é mandado calar. Os sacos enchem, vão nas costas, voltam vazios, enchem de novo.',
        'Duzentos sacos até a primeira luz. Os lavradores levam nas costas, de dois em dois, pelo campo cinzento, e não deixam cair um grão.'
      ],
      extra: [{ se: { flag: 's_celeiro_soltos' }, txt: 'Os presos da cela vão junto, carregando mais do que os outros.' }],
      fx: [{ flag: 's_celeiro_grao' }, { rep: 'povo', v: 2 }, { rep: 'ferro', v: -1 }, { missao: 's_celeiro', etapa: 3 }],
      op: [
        { t: 'Levar também o cofre do comandante', ir: 'cofre' },
        { t: 'Sair só com o grão', cena: 's_celeiro_culpa' }
      ]
    },
    cofre: {
      txt: 'O cofre de Brandt fica no escritório em cima do porão. Duzentas peças de prata de Ferro, em pilhas. É o pagamento da guarnição desta lua. Agora não é mais.',
      fx: [{ ouro: 200 }, { flag: 's_celeiro_cofre' }],
      op: [{ t: 'Sumir no campo antes do amanhecer', cena: 's_celeiro_culpa' },
        { t: 'Deixar dez peças para os presos da cela', fx: [{ ouro: -10 }, { rep: 'povo', v: 1 }], cena: 's_celeiro_culpa' }]
    }
  }
});

C.cena('s_celeiro_culpa', {
  t: 'A Culpa',
  nos: {
    ini: {
      txt: [
        'De manhã, o Comandante Brandt conta os sacos que faltam. Ao meio-dia, um cavaleiro chega a Grãoseco com a ordem: se até o pôr do sol não houver culpado, dez lavradores sobem na forca do Celeiro. Um de cada casa.',
        'Firmo ouve a ordem com os sacos escondidos debaixo do chão da forja. Depois olha para a dupla.'
      ],
      op: [
        { t: 'Deixar as fardas dos Gusmão na calha, como prova', se: [{ flag: 's_celeiro_gusmao_vivos' }, { item: 's_uniformes' }], fx: [{ tira: 's_uniformes' }, { trevas: 1, em: 'escolher' }], ir: 'gusmao' },
        { t: 'Espalhar que foram os salteadores da estrada', teste: { per: 'enganacao', cd: 15 }, ok: 'bandidos', falha: 'represalia' },
        { t: 'Pregar na porta do Celeiro um bilhete assinado por quem fez', fx: [{ rep: 'ferro', v: -3 }, { flag: 's_celeiro_procurados' }], ir: 'assume' },
        { t: 'Não fazer nada e deixar o comandante escolher', ir: 'represalia' }
      ]
    },
    gusmao: {
      txt: [
        'As fardas aparecem na calha, com o grão grudado. Os irmãos Gusmão acordam na estalagem com dor de cabeça e saem para trabalhar sem farda. São presos na estrada.',
        'Sobem na forca do Celeiro jurando inocência, o que é verdade, e chamando os nomes de Grãoseco que tinham na lista, o que ninguém escuta.'
      ],
      fx: [{ missao: 's_celeiro', fim: 'concluida' }, { xp: 500 }],
      op: [
        { t: 'Assistir à forca do Celeiro', fim: true },
        { t: 'Não ir ver', fim: true }
      ]
    },
    bandidos: {
      txt: [
        'A história corre: salteadores de estrada, muitos, com carroças. Brandt manda patrulhas para as estradas e não para Grãoseco.',
        'Em três dias, as patrulhas enforcam seis viajantes como salteadores. Nenhum deles era. A estrada da Terra Magra fica mais vazia e mais assustada.'
      ],
      fx: [{ trevas: 1, em: 'escolher' }, { missao: 's_celeiro', fim: 'concluida' }, { xp: 500 }],
      op: [
        { t: 'Não pensar nos seis viajantes', fim: true },
        { t: 'Ir até a forca da estrada e ler as placas', fim: true }
      ]
    },
    assume: {
      txt: [
        'O bilhete diz o que foi feito e por quem, em letra clara, e termina com uma frase que Firmo sugere: o grão é de quem plantou.',
        'Brandt arranca o bilhete da porta, lê duas vezes e manda copiar para todas as guarnições de Ferro. Grãoseco é poupada. A dupla, a partir de hoje, tem o rosto descrito em cartazes do Celeiro.'
      ],
      fx: [{ rep: 'povo', v: 2 }, { missao: 's_celeiro', fim: 'concluida' }, { xp: 500 }],
      op: [
        { t: 'Copiar o bilhete numa parede de Grãoseco também', fim: true },
        { t: 'Sair da Terra Magra por um tempo', fim: true }
      ]
    },
    represalia: {
      txt: [
        'Ao pôr do sol, os soldados de Ferro entram em Grãoseco com uma lista. Batem em dez portas. Levam dez pessoas: um pai, uma avó, um rapaz de quinze anos, Firmo.',
        'O grão roubado continua escondido debaixo do chão da forja. Grãoseco vai comer neste inverno. Vai comer chorando.'
      ],
      fx: [{ flag: 's_celeiro_represalia' }, { rep: 'povo', v: -1 }, { missao: 's_celeiro', fim: 'concluida' }, { xp: 500 }],
      op: [
        { t: 'Ficar para ver os soldados entrarem', fim: true },
        { t: 'Ir embora antes do pôr do sol', fim: true }
      ]
    }
  }
});

C.cena('s_celeiro_forca', {
  t: 'As Dez Cordas',
  nos: {
    ini: {
      txt: [
        'Na estrada entre Grãoseco e o Celeiro do Rei há dez corpos pendurados num carvalho seco, com placas de madeira no peito: cúmplice. Os corvos já começaram.',
        'Na praça de Grãoseco, as mulheres mexem a panela comunitária. Hoje vai grão nela. Ninguém olha para os estrangeiros.'
      ],
      op: [
        { t: 'Ajudar a tirar os corpos e enterrá-los', fx: [{ dias: 1 }, { rep: 'povo', v: 1 }], ir: 'enterro' },
        { t: 'Seguir caminho', fim: true }
      ]
    },
    enterro: {
      txt: 'Um dia de pá e corda. As famílias cavam ao lado sem dizer nada. Quando a última cova se fecha, a viúva de Firmo traz uma tigela de caldo de grão e a deixa no chão, perto, como se deixa para um cão que não se quer perto demais.',
      op: [
        { t: 'Comer o caldo, mesmo assim', fim: true },
        { t: 'Deixar a tigela onde está', fim: true }
      ]
    }
  }
});

C.acao('graoseco', { t: 'Ouvir o plano do ferreiro Firmo', cena: 's_celeiro_ini', missao: 's_celeiro', se: { missao: 's_celeiro', estado: 'nova' }, dupla: true, ico: 'fala' });
C.acao('estalagem_meio', { t: 'Procurar os irmãos Gusmão no salão', cena: 's_celeiro_fardas', missao: 's_celeiro', se: { missao: 's_celeiro', etapa: 0 }, dupla: true, ico: 'mao' });
C.acao('celeiro_rei', { t: 'Entrar na contagem da tarde vestindo as fardas', cena: 's_celeiro_entrada', missao: 's_celeiro', se: { missao: 's_celeiro', etapa: 1 }, dupla: true, ico: 'porta' });
C.chegada('graoseco', { cena: 's_celeiro_forca', se: { flag: 's_celeiro_represalia' }, uma: true });
C.rumor({ reg: 'terra_magra', txt: 'Os coletores do Celeiro do Rei andam sempre em dupla. Três é patrulha, e patrulha precisa de ordem escrita. O ferreiro de Grãoseco pensa nisso todo dia.', se: { missao: 's_celeiro', estado: 'nova' } });

/* ---------- A Lei da Porta — intriga entre facções (nível 4) ---------- */
C.pnj('s_ama', { n: 'Ama Corrente', desc: 'Estalajadeira do Meio-Caminho. Guarda a lei antiga da casa: dentro, ninguém mata ninguém.' });
C.pnj('s_vasques', { n: 'Comissário Leandro Vasques', desc: 'Comissário de Ferro que enforcou meia Forca Alta por roubo de pão. Morre envenenado na estalagem.' });
C.pnj('s_aelith', { n: 'Irmão-Colhedor Aelith', desc: 'Sacerdote élfico da Seiva. Compra anos humanos e sorri como quem já viu cem invernos.' });
C.pnj('s_dalbo', { n: 'Dalbo Frasco', desc: 'Gnomo do Arquivo de Areia. Compra lembranças incômodas para que deixem de existir.' });
C.pnj('s_severino', { n: 'Severino Mão-Torta', desc: 'Chefe de salteadores da Terra Magra. Vende qualquer coisa a quem pagar mais, inclusive gente.' });
C.pnj('s_tobias', { n: 'Tobias', desc: 'Cozinheiro velho da estalagem. O filho dele foi enforcado em Forca Alta por roubar um pão.' });
C.pnj('s_caio', { n: 'Caio Brandão', desc: 'Ex-escrivão de um coletor de Ferro. Carrega a prova de que Ferro vende sangue de criança para a Seiva.' });

C.missao('s_lei_porta', {
  n: 'A Lei da Porta', tipo: 'secundaria', reg: 'terra_magra', nv: 4, grupo: 'qualquer',
  desc: 'Na Estalagem do Meio-Caminho ninguém mata ninguém. Até que alguém mata o comissário de Ferro.',
  etapas: ['Descobrir quem os quatro hóspedes esperam na Estalagem do Meio-Caminho.', 'Descobrir quem matou o comissário dentro da estalagem.', 'Entregar alguém à porta antes do amanhecer, ou quebrar a lei.']
});

C.cena('s_porta_ini', {
  t: 'Quatro Mesas',
  nos: {
    ini: {
      txt: [
        'O salão do Meio-Caminho tem quatro mesas ocupadas, e nenhuma olha para a outra. Na primeira, um comissário de Ferro com o Juramento bordado em ouro na farda e seis juramentados esperando lá fora, na chuva. Na segunda, um elfo de manto verde que bebe água em taça de vidro.',
        'Na terceira, um gnomo de óculos de lente grossa, com uma caixa de frascos vazios no colo. Na quarta, um homem de mão torta e sorriso de faca, cercado de capangas que fingem dormir.',
        'Ama Corrente, a estalajadeira, enxuga canecas atrás do balcão. — Estão todos esperando a mesma pessoa — ela diz, sem baixar a voz. — Isso nunca termina bem do lado de fora.'
      ],
      op: [
        { t: 'Esperar com eles', fx: [{ missao: 's_lei_porta', etapa: 0 }], ir: 'chegada' },
        { t: 'Não se meter', fim: true }
      ]
    },
    chegada: {
      txt: 'Perto da meia-noite, a porta abre, e quem entra pingando de chuva para no meio do salão ao ver as quatro mesas.',
      extra: [
        { se: { flag: 's_odila_livre' }, txt: 'É Odila Ferrante, a desertora da Encruzilhada, com o irmão Dino pela mão. Ela reconhece os rostos de quem a julgou, e é para essa mesa que ela vem.' },
        { se: { semFlag: 's_odila_livre' }, txt: 'É um rapaz magro de óculos quebrados, Caio Brandão, que foi escrivão de um coletor de Ferro. Segura uma bolsa de couro contra o peito como quem segura um filho.' }
      ],
      op: [
        { t: 'Abrir espaço na mesa para quem chegou', ir: 'segredo' },
        { t: 'Fingir que não reparou e continuar bebendo', ir: 'segredo' }
      ]
    },
    segredo: {
      txt: [
        'O segredo cabe numa folha de papel dobrada: um recibo da Botica da Seiva, em Coração-de-Seiva, pago a um coletor de Ferro. Quarenta frascos de sangue de criança, duas peças cada.',
        'O comissário quer o recibo e quem o carrega na forca, para que Ferro nunca tenha vendido nada. O elfo quer o recibo, para que a Seiva nunca tenha comprado nada. O gnomo quer comprar a lembrança e apagá-la de todas as cabeças da sala. O salteador quer vender o recibo e a pessoa para quem pagar mais.',
        'A pessoa que carrega o recibo quer só sair viva por aquela porta.'
      ],
      fx: [{ missao: 's_lei_porta', etapa: 1 }],
      op: [{ t: 'Dormir com um olho aberto', cena: 's_porta_noite' },
        { t: 'Pedir a Ama Corrente um quarto ao lado do da recém-chegada', cena: 's_porta_noite' }]
    }
  }
});

C.cena('s_porta_noite', {
  t: 'O Comissário Morto',
  nos: {
    ini: {
      txt: [
        'Os gritos começam antes da segunda vela. No quarto de cima, o Comissário Vasques está caído ao lado da cama, com a boca azul e uma taça de vinho tombada no chão. Morto, dentro da estalagem.',
        'Ama Corrente sobe a escada devagar, olha o corpo e diz a lei como quem lê uma placa: — Quem mata dentro sai pela porta. Sempre foi assim. Do lado de fora, é com eles.',
        'Lá fora, na chuva, o sargento dos juramentados já sabe. — Até o amanhecer — ele grita. — Ou a gente queima a estalagem com todo mundo dentro. A lei da porta não vale para fogo.'
      ],
      op: [
        { t: 'Descer antes que alguém feche as portas', ir: 'hub' },
        { t: 'Olhar o rosto de cada hóspede', ir: 'hub' }
      ]
    },
    hub: {
      txt: 'A noite está pela metade. As quatro mesas, agora três, se vigiam.',
      op: [
        { t: 'Examinar o corpo do comissário', se: { semFlag: 's_porta_t1' }, fx: [{ flag: 's_porta_t1' }], teste: { per: 'medicina', cd: 13 }, ok: 'veneno', falha: 'veneno_mal' },
        { t: 'Revistar a cozinha', se: { semFlag: 's_porta_t2' }, fx: [{ flag: 's_porta_t2' }], teste: { per: 'investigacao', cd: 13 }, ok: 'cozinha', falha: 'cozinha_mal' },
        { t: 'Interrogar o gnomo Dalbo Frasco', se: { semFlag: 's_porta_t3' }, fx: [{ flag: 's_porta_t3' }], teste: { per: 'intuicao', cd: 14 }, ok: 'dalbo', falha: 'dalbo_mal' },
        { t: 'Ouvir o Irmão-Colhedor Aelith', se: { semFlag: 's_porta_t4' }, fx: [{ flag: 's_porta_t4' }], ir: 'aelith' },
        { t: 'Apertar Severino Mão-Torta', se: { semFlag: 's_porta_t5' }, fx: [{ flag: 's_porta_t5' }], teste: { per: 'intimidacao', cd: 13 }, ok: 'severino', falha: 'severino_mal' },
        { t: 'Esperar o amanhecer', fx: [{ missao: 's_lei_porta', etapa: 2 }], cena: 's_porta_aurora' },
        { t: 'Ouvir o que Ama Corrente tem a dizer', ir: 'ama' }
      ]
    },
    veneno: {
      txt: 'Lábios azuis, pupilas largas, o coração parado de repente depois de bater rápido demais. Dedaleira, fervida até virar xarope, misturada no vinho doce. Quem fez isso sabe cozinhar.',
      fx: [{ flag: 's_porta_dedaleira' }],
      op: [
        { t: 'Cobrir o rosto do comissário', ir: 'hub' },
        { t: 'Cheirar a taça mais uma vez', ir: 'hub' }
      ]
    },
    veneno_mal: {
      txt: 'Um homem morto com a boca azul. Veneno, com certeza. Qual, e de quem, o corpo não conta.',
      op: [
        { t: 'Desistir do corpo', ir: 'hub' },
        { t: 'Revistar os bolsos dele', ir: 'hub' }
      ]
    },
    cozinha: {
      txt: [
        'Numa panela pequena, escondida atrás das grandes, há folhas de dedaleira cozidas. No avental pendurado do cozinheiro Tobias, uma plaquinha de madeira, dessas que penduram no peito dos enforcados de Forca Alta: "Inácio, filho de Tobias. Roubou um pão."',
        'O comissário Vasques assinava essas plaquinhas.'
      ],
      fx: [{ flag: 's_porta_tobias' }],
      op: [
        { t: 'Guardar a plaquinha no bolso', ir: 'hub' },
        { t: 'Deixar tudo como estava', ir: 'hub' }
      ]
    },
    cozinha_mal: {
      txt: 'Panelas, facas, cebolas. Tobias, o cozinheiro velho, corta pão e não levanta os olhos. A cozinha cheira a ervas, todas elas.',
      op: [
        { t: 'Aceitar um pedaço de pão de Tobias', ir: 'hub' },
        { t: 'Sair da cozinha', ir: 'hub' }
      ]
    },
    dalbo: {
      txt: [
        'Dalbo Frasco ajeita os óculos. — Eu vi o cozinheiro subir com o vinho. Não vi mais nada, e posso fazer com que ninguém tenha visto. — Ele bate na caixa de frascos. — Cinquenta peças por cabeça. Amanhã cedo esta sala não lembra de nada, nem do recibo.',
        'Ele não mente sobre o cozinheiro. Mente sobre o resto: o Arquivo quer o recibo tanto quanto os outros.'
      ],
      fx: [{ flag: 's_porta_viu_tobias' }],
      op: [
        { t: 'Recusar a oferta dos frascos', ir: 'hub' },
        { t: 'Perguntar quanto custaria apagar o próprio comissário', ir: 'hub' }
      ]
    },
    dalbo_mal: {
      txt: 'Dalbo responde tudo com outras perguntas e anota as respostas num caderninho. No fim, quem foi interrogado parece ser o interrogador.',
      op: [
        { t: 'Desistir do gnomo', ir: 'hub' },
        { t: 'Pegar o caderninho e ler', ir: 'hub' }
      ]
    },
    aelith: {
      txt: [
        'O elfo sorri com dentes perfeitos. — Duzentas peças para quem entregar o salteador como assassino e me trouxer o recibo. Ninguém sentirá falta de Severino. Nem a mãe dele, que vendeu os anos dela para mim há muito tempo.',
        'Ele toma um gole de água. — Ou trezentas pelo recibo e pela pessoa que o carrega. Ela tem uma dívida de dízimo, como todos os humanos.'
      ],
      fx: [{ flag: 's_porta_oferta_seiva' }],
      op: [
        { t: 'Não responder', ir: 'hub' },
        { t: 'Perguntar quantos anos ele já bebeu', ir: 'hub' }
      ]
    },
    severino: {
      txt: 'Severino ri com a mão torta no peito. — Eu? Envenenar? Eu degolo, que é mais honesto. — Ele inclina a cabeça. — Mas se o recibo vier comigo, divido o que o elfo pagar. Metade. Palavra de salteador.',
      op: [
        { t: 'Rir da palavra de salteador', ir: 'hub' },
        { t: 'Guardar a oferta para depois', ir: 'hub' }
      ]
    },
    severino_mal: {
      txt: 'Severino estala os dedos da mão boa, e três capangas param de fingir que dormem. Aqui dentro ninguém mata ninguém. Mas a noite vai acabar.',
      op: [
        { t: 'Sorrir de volta e se afastar', ir: 'hub' },
        { t: 'Contar os capangas', ir: 'hub' }
      ]
    },
    ama: {
      txt: [
        'Ama Corrente enxuga a mesma caneca há uma hora. — Eu não vi nada. E se visse, não diria. A lei desta casa é a porta, não a língua. — Ela olha para a cozinha e depois não olha mais.'
      ],
      op: [
        { t: 'Agradecer e voltar ao salão', ir: 'hub' },
        { t: 'Seguir o olhar dela até a cozinha', ir: 'hub' }
      ]
    }
  }
});

C.cena('s_porta_aurora', {
  t: 'A Porta',
  nos: {
    ini: {
      txt: [
        'O céu clareia. Lá fora, os juramentados acenderam tochas e as seguram perto das paredes de madeira, sem encostar. Ainda.',
        'Ama Corrente abre a tranca da porta e fica ao lado dela, de braços cruzados. — Alguém sai. Ou todos queimam. A lei da casa não diz quem: diz que sai.'
      ],
      extra: [{ se: { ou: [{ flag: 's_porta_tobias' }, { flag: 's_porta_viu_tobias' }] }, txt: 'O cozinheiro Tobias tira o avental, dobra com cuidado e põe no balcão. Ele já sabe que sabem.' }],
      op: [
        { t: 'Entregar Tobias, o cozinheiro', se: { ou: [{ flag: 's_porta_tobias' }, { flag: 's_porta_viu_tobias' }] }, ir: 'tobias' },
        { t: 'Entregar Severino Mão-Torta como assassino', fx: [{ trevas: 1, em: 'escolher' }, { rep: 'ferro', v: 1 }], ir: 'severino' },
        { t: 'Entregar o gnomo Dalbo como assassino', fx: [{ trevas: 1, em: 'escolher' }, { rep: 'memoria', v: -2 }], ir: 'dalbo' },
        { t: 'Entregar quem carrega o recibo', fx: [{ trevas: 2, em: 'escolher' }, { rep: 'ferro', v: 1 }, { rep: 'vida', v: 1 }], ir: 'recibo' },
        { t: 'Não entregar ninguém e enfrentar os juramentados', ir: 'luta' }
      ]
    },
    tobias: {
      txt: [
        'Tobias não espera ser empurrado. Põe a plaquinha de madeira do filho no pescoço e caminha até a porta sozinho.',
        '— Eu cozinhei para ele três noites — diz, para Ama Corrente. — Na terceira, ele elogiou o vinho. — Sai para a chuva. Os juramentados o penduram na viga da porteira antes de o sol nascer de vez.'
      ],
      fx: [{ rep: 'ferro', v: 1 }, { flag: 's_porta_lei_mantida' }],
      op: [
        { t: 'Segurar a porta para ele', ir: 'recibo_destino' },
        { t: 'Não olhar a viga da porteira', ir: 'recibo_destino' }
      ]
    },
    severino: {
      txt: 'Severino entende tarde. Os capangas dele olham para a porta, para os juramentados, para o chefe, e se afastam. Ele sai xingando a mãe de todos. Lá fora, morre degolado, do jeito que ele achava mais honesto. A lei da casa foi cumprida com a pessoa errada.',
      extra: [{ se: { flag: 's_porta_oferta_seiva' }, txt: 'Aelith deixa duzentas peças sobre a mesa, como prometido, e estende a mão para o recibo.' }],
      fx: [{ flag: 's_porta_lei_mantida' }],
      op: [
        { t: 'Não sentir nada', ir: 'recibo_destino' },
        { t: 'Olhar Tobias, que continua na cozinha', ir: 'recibo_destino' }
      ]
    },
    dalbo: {
      txt: 'Dalbo Frasco protesta em três idiomas e segura a caixa de frascos contra o peito. Lá fora, os juramentados não entendem nenhum dos três. Os frascos quebram na lama. Lembranças de cem pessoas escorrem com a chuva.',
      fx: [{ flag: 's_porta_lei_mantida' }],
      op: [
        { t: 'Pisar nos cacos ao sair', ir: 'recibo_destino' },
        { t: 'Juntar um frasco inteiro da lama', ir: 'recibo_destino' }
      ]
    },
    recibo: {
      txt: [
        'A pessoa que confiou em quem a recebeu à mesa sai pela porta sem gritar. Os juramentados queimam o recibo na tocha e penduram quem o carregava na viga da porteira.',
        'Aelith suspira de alívio, educadamente. Dalbo anota alguma coisa. Ama Corrente fecha a porta e não serve mais ninguém naquela mesa.'
      ],
      extra: [{ se: { flag: 's_odila_livre' }, txt: 'Dino, o irmão de Odila, fica na estalagem. Ama Corrente o põe para lavar canecas. Ele nunca mais fala com estrangeiros.' }],
      fx: [{ ouro: 300 }, { flag: 's_porta_entregou' }, { missao: 's_lei_porta', fim: 'concluida' }, { xp: 400 }],
      op: [
        { t: 'Contar o dinheiro do elfo', fim: true },
        { t: 'Sair da estalagem antes que Ama Corrente fale', fim: true }
      ]
    },
    luta: {
      txt: 'A porta abre, mas quem sai são os que se recusaram a entregar alguém. A lei da casa não proíbe isso. Só não protege.',
      op: [{ t: 'Enfrentar os juramentados na chuva', luta: { inim: [['juramentado', 2], ['s_recruta', 3]], ok: 'vencidos' } },
        { t: 'Voltar para dentro e escolher alguém', ir: 'ini' }]
    },
    vencidos: {
      txt: [
        'Os juramentados ficam na lama do pátio, com as tochas apagadas. O sargento foge a cavalo para avisar a Paliçada.',
        'Ama Corrente olha o pátio por muito tempo. — Ninguém de fora entrou, ninguém de dentro saiu morto. Mas a porta não protege mais ninguém. Amanhã vem um batalhão. — Ela começa a encher sacos com mantimentos.'
      ],
      fx: [{ rep: 'ferro', v: -2 }, { flag: 's_porta_quebrada' }],
      op: [
        { t: 'Ajudar Ama Corrente a encher os sacos', ir: 'recibo_destino' },
        { t: 'Ficar olhando a estrada da Paliçada', ir: 'recibo_destino' }
      ]
    },
    recibo_destino: {
      txt: 'Resta o recibo, nas mãos de quem o trouxe até aqui. A pessoa pede um conselho, ou uma ordem.',
      op: [
        { t: 'Vender o recibo ao Irmão-Colhedor Aelith', fx: [{ ouro: 200 }, { rep: 'vida', v: 1 }, { trevas: 1, em: 'escolher' }], ir: 'vendido' },
        { t: 'Mandar a pessoa levar o recibo para as estradas e mostrar a todos', fx: [{ rep: 'povo', v: 1 }, { rep: 'vida', v: -1 }, { rep: 'ferro', v: -1 }], ir: 'estrada' },
        { t: 'Queimar o recibo e mandar a pessoa sumir', ir: 'queimado' }
      ]
    },
    vendido: {
      txt: 'Aelith dobra o recibo e o guarda num estojo de casca. — A Seiva nunca comprou nada — ele diz, e sorri como quem já viu cem invernos. A pessoa que o carregou vai embora com uma parte das moedas e uma cara de quem foi vendida também.',
      fx: [{ missao: 's_lei_porta', fim: 'concluida' }, { xp: 400 }],
      op: [
        { t: 'Pegar a parte das moedas', fim: true },
        { t: 'Dar a sua parte para a pessoa que carregou o recibo', fx: [{ ouro: -100 }, { rep: 'povo', v: 1 }], fim: true }
      ]
    },
    estrada: {
      txt: 'O recibo vai para a estrada. Na próxima feira de Forca Alta, alguém o lê em voz alta na praça. Na outra, alguém o copia. Ninguém em Ferro ou na Seiva admite nada, mas as mães começam a esconder os filhos dos coletores de pedágio.',
      fx: [{ flag: 's_porta_recibo_publico' }, { missao: 's_lei_porta', fim: 'concluida' }, { xp: 400 }],
      op: [
        { t: 'Copiar o recibo antes que ele parta', fim: true },
        { t: 'Desejar boa estrada', fim: true }
      ]
    },
    queimado: {
      txt: 'O recibo vira cinza na lareira do Meio-Caminho. Ninguém nunca vendeu nada, ninguém nunca comprou. A pessoa que o carregou some na estrada, mais leve e mais pobre.',
      fx: [{ missao: 's_lei_porta', fim: 'concluida' }, { xp: 400 }],
      op: [
        { t: 'Ver o recibo virar cinza até o fim', fim: true },
        { t: 'Sair antes de a cinza esfriar', fim: true }
      ]
    }
  }
});

C.acao('estalagem_meio', { t: 'Reparar nos quatro hóspedes que esperam alguém', cena: 's_porta_ini', missao: 's_lei_porta', se: { missao: 's_lei_porta', estado: 'nova' }, ico: 'olho' });
C.rumor({ reg: 'terra_magra', txt: 'Na Estalagem do Meio-Caminho, um comissário de Ferro, um colhedor da Seiva, um gnomo do Arquivo e um salteador esperam a mesma pessoa. Dentro ninguém mata ninguém. Do lado de fora, sim.', se: { missao: 's_lei_porta', estado: 'nova' } });

/* ---------- As Cruzes de Espantalho — cerco (nível 6) ---------- */
C.pnj('s_ulrico', { n: 'Capitão Ulrico Brann', desc: 'Capitão dos coletores. Pregou seis lavradores em cruzes no meio do trigo por esconderem semente.' });
C.pnj('s_lucia', { n: 'Lúcia Cardosa', desc: 'Lavradora da Herdade Cardosa. O marido dela ainda respira na cruz.' });
C.monstro('s_espantalho', { n: 'O Primeiro Espantalho', tipo: 'morto-vivo', nd: '5', ca: 14, pv: 105, m: [4, 2, 3, -2, 1, -1], imu: ['ven'], vul: ['fogo'], cimu: ['envenenado', 'amedrontado'], chefe: 1,
  multi: ['Garras de Palha', 'Garras de Palha'],
  ac: [{ n: 'Garras de Palha', a: 6, d: '2d6+4', t: 'cort', c: ['faminto', 1] }, { n: 'Grito da Fome', sv: 'sab', cd: 14, alvos: 99, c: ['amedrontado', 1], rec: 5, magia: 1 }],
  fases: [{ em: 0.5, txt: 'O trigo em volta se ergue. As crias da Fome saem da palha costurada na barriga do Espantalho.', inv: [['larva_fome', 2]] }],
  ouro: '3d10', desc: 'O primeiro lavrador de Vale-Raso pregado como espantalho. Os mortos o tiraram da cruz e o puseram na frente.' });

C.missao('s_espantalhos', {
  n: 'As Cruzes de Espantalho', tipo: 'secundaria', reg: 'terra_magra', nv: 6, grupo: 'qualquer',
  desc: 'Na Herdade Cardosa, coletores de Ferro com oitenta sacos de grão estão cercados pelos mortos da fome. Os lavradores querem que os mortos entrem.',
  etapas: ['Chegar à Herdade Cardosa.', 'Sobreviver à primeira noite do cerco.', 'Escolher de que lado da paliçada ficar.', 'Acabar com o cerco.']
});

C.cena('s_esp_lucia', {
  t: 'A Mulher do Homem na Cruz',
  nos: {
    ini: {
      txt: [
        'Lúcia Cardosa veio a pé da Herdade Cardosa, meio dia de estrada, e não para de andar nem quando fala.',
        '— O capitão Ulrico achou semente escondida no nosso forno. Pregou meu marido e mais cinco nas cruzes do trigo, como espantalho, para os outros aprenderem. Aí os mortos de Vale-Raso chegaram. Os que morreram de fome no inverno passado.',
        '— Os coletores se trancaram no pátio com oitenta sacos de grão. A gente está no celeiro de madeira com foice. Os mortos estão no trigo, em volta de tudo. — Ela respira. — Meu marido ainda respira na cruz. Os mortos não chegam perto das cruzes. Ainda.'
      ],
      op: [
        { t: 'Ir com ela até a herdade', fx: [{ missao: 's_espantalhos', etapa: 0 }, { flag: 's_esp_lavradores' }], cena: 's_esp_herdade' },
        { t: 'Não ir', fim: true }
      ]
    }
  }
});

C.cena('s_esp_contrato', {
  t: 'Socorro ao Comboio',
  nos: {
    ini: {
      txt: [
        'O aviso no quadro do Celeiro do Rei tem o selo do Comandante Brandt: "Trezentas peças a quem trouxer de volta o capitão Ulrico Brann e os oitenta sacos do comboio, cercados na Herdade Cardosa por mortos e por lavradores amotinados."',
        'O soldado que guarda o quadro acrescenta, sem que ninguém pergunte: — Lavrador amotinado vale o mesmo que morto. Não precisa trazer.'
      ],
      op: [
        { t: 'Aceitar o contrato', fx: [{ missao: 's_espantalhos', etapa: 0 }, { flag: 's_esp_ferro' }], cena: 's_esp_herdade' },
        { t: 'Deixar o aviso no quadro', fim: true }
      ]
    }
  }
});

C.cena('s_esp_estrada', {
  t: 'Fumaça no Trigo',
  nos: {
    ini: {
      txt: [
        'No horizonte da Terra Magra, uma coluna de fumaça fina sobe de uma herdade no meio do trigo cinzento. Em volta dela, a distância, o trigo está cheio de vultos parados, como espantalhos. Centenas.',
        'Na beira da estrada, um corvo bica alguma coisa numa cruz. A coisa na cruz levanta a cabeça.'
      ],
      op: [
        { t: 'Ir até a herdade', fx: [{ missao: 's_espantalhos', etapa: 0 }], cena: 's_esp_herdade' },
        { t: 'Desviar pela estrada de cima', fim: true }
      ]
    }
  }
});

C.cena('s_esp_herdade', {
  t: 'A Herdade Cardosa',
  nos: {
    ini: {
      txt: [
        'A Herdade Cardosa fica no meio de um mar de trigo cinzento. Na beira do campo, seis cruzes com gente pregada pelos pulsos, de chapéu de palha na cabeça, como espantalho. Cinco estão mortos e quietos. O sexto respira.',
        'No pátio da casa, uma paliçada de carroças tombadas e oito coletores de Ferro com bestas, em volta dos sacos de grão. No celeiro de madeira, vinte lavradores com foices e enxadas.',
        'E no trigo, em volta de tudo, de pé e imóveis, os mortos de Vale-Raso: magros, de boca aberta, olhando para os sacos.'
      ],
      op: [
        { t: 'Olhar o homem que respira na cruz', ir: 'hub' },
        { t: 'Contar as bestas dos coletores', ir: 'hub' },
        { t: 'Ir direto ao celeiro dos lavradores', ir: 'hub' }
      ]
    },
    hub: {
      txt: 'O sol desce. Os mortos do trigo esperam a noite.',
      op: [
        { t: 'Tirar o homem vivo da cruz', se: { semFlag: 's_esp_t1' }, fx: [{ flag: 's_esp_t1' }], teste: { per: 'medicina', cd: 14 }, ok: 'joaquim', falha: 'joaquim_morre' },
        { t: 'Falar com o capitão Ulrico atrás da paliçada', se: { semFlag: 's_esp_t2' }, fx: [{ flag: 's_esp_t2' }], ir: 'ulrico' },
        { t: 'Falar com os lavradores no celeiro', se: { semFlag: 's_esp_t3' }, fx: [{ flag: 's_esp_t3' }], ir: 'lavradores' },
        { t: 'Preparar as defesas para a noite', fx: [{ missao: 's_espantalhos', etapa: 1 }], cena: 's_esp_noite' },
        { t: 'Contar os mortos parados no trigo', ir: 'contar' }
      ]
    },
    joaquim: {
      txt: [
        'Os pregos saem com um alicate de ferradura e um grito que os mortos do trigo escutam, todos virando a cabeça ao mesmo tempo. Joaquim Cardoso desce da cruz com os pulsos destruídos, vivo, e chora no colo da mulher como uma criança.',
        'Ele nunca mais vai segurar uma enxada. Vai viver.'
      ],
      fx: [{ flag: 's_esp_joaquim' }, { rep: 'povo', v: 1 }],
      op: [
        { t: 'Enfaixar os pulsos dele', ir: 'hub' },
        { t: 'Olhar para Ulrico atrás da paliçada', ir: 'hub' }
      ]
    },
    joaquim_morre: {
      txt: 'O segundo prego sai, e com ele o resto da força de Joaquim. Ele morre no chão, ao pé da cruz, com a mulher segurando a cabeça dele. Antes da meia-noite, a mão dele começa a se mexer sozinha, e Lúcia pede o martelo.',
      fx: [{ flag: 's_esp_joaquim_morto' }],
      op: [
        { t: 'Entregar o martelo a Lúcia', ir: 'hub' },
        { t: 'Fazer o trabalho do martelo no lugar dela', ir: 'hub' }
      ]
    },
    ulrico: {
      txt: [
        'Ulrico Brann é um homem largo, de barba aparada, que fala como quem lê um regulamento. — Grão do Rei. Oitenta sacos. Se esses ratos de foice puserem a mão nele, eu prego mais seis. E se os mortos entrarem, que comam os ratos primeiro.',
        '— Os mortos? São os de Vale-Raso. A aldeia da curva do rio. Coletei lá no outono. — Ele dá de ombros. — Coletei o que a lei manda.'
      ],
      op: [
        { t: 'Perguntar quantos morreram em Vale-Raso', ir: 'hub' },
        { t: 'Deixar Ulrico falando sozinho', ir: 'hub' }
      ]
    },
    lavradores: {
      txt: [
        'No celeiro, os lavradores falam baixo, de foice no colo. Lúcia fala por eles.',
        '— Quando os mortos vierem, a gente abre a paliçada para eles. Que comam os coletores e deixem o grão. Depois a gente divide com Vale-Raso o que sobrar. Os mortos de lá também plantaram esse trigo.'
      ],
      op: [
        { t: 'Dizer que vai pensar', ir: 'hub' },
        { t: 'Perguntar quantos deles já mataram alguém', ir: 'hub' }
      ]
    },
    contar: {
      txt: [
        'Cento e vinte, talvez mais. Parados no trigo como espantalhos sem cruz, com a cabeça virada para os sacos de grão. Alguns ainda têm o avental de lavrador. Um deles segura um pedaço de pão de pedra que nunca comeu.'
      ],
      op: [
        { t: 'Parar de contar', ir: 'hub' },
        { t: 'Procurar crianças entre eles, e não achar nenhuma', ir: 'hub' }
      ]
    }
  }
});

C.cena('s_esp_noite', {
  t: 'A Primeira Noite',
  nos: {
    ini: {
      txt: [
        'Os mortos saem do trigo quando o sol some. Não correm: caminham, magros, com a boca aberta e as mãos estendidas para os sacos de grão, como mendigos numa porta. Morreram de fome com esse grão a meio dia de distância.',
        'Atrás deles, os mais famintos já não andam como gente. As crias da Fome rastejam entre as pernas deles.'
      ],
      op: [
        { t: 'Segurar a paliçada', luta: { inim: [['carnical', 4], ['larva_fome', 3]], ok: 'madrugada' } },
        { t: 'Atear fogo ao trigo em volta da herdade', teste: { per: 'sobrevivencia', cd: 15 }, ok: 'fogo', falha: 'fogo_falha' }
      ]
    },
    fogo: {
      txt: 'O trigo seco pega como palha de colchão. Um anel de fogo corre em volta da herdade, e os mortos recuam, uivando, como os vivos uivariam. Só os que já estavam dentro do anel continuam vindo.',
      op: [{ t: 'Lutar contra os que passaram', luta: { inim: [['carnical', 2], ['larva_fome', 2]], ok: 'madrugada' } },
        { t: 'Recuar para dentro da paliçada e segurar a porta', fx: [{ dano: '2d6', t: 'fogo', em: 'aleatorio' }], ir: 'madrugada' }]
    },
    fogo_falha: {
      txt: 'O vento vira. A fumaça vem para dentro da paliçada, e os mortos vêm junto, por dentro dela.',
      op: [{ t: 'Segurar a paliçada', luta: { inim: [['carnical', 4], ['larva_fome', 3]], ok: 'madrugada' } },
        { t: 'Tapar o rosto com pano molhado e segurar a linha', fx: [{ dano: '2d8', t: 'cort', em: 'aleatorio' }], ir: 'madrugada' }]
    },
    madrugada: {
      txt: 'A madrugada chega com a paliçada de pé e o chão coberto de mortos que voltaram a morrer. No trigo, os outros esperam. Muitos.',
      fx: [{ missao: 's_espantalhos', etapa: 2 }],
      op: [{ t: 'Encarar o dia', cena: 's_esp_escolha' },
        { t: 'Dormir uma hora antes de decidir qualquer coisa', cena: 's_esp_escolha' }]
    }
  }
});

C.cena('s_esp_escolha', {
  t: 'Dois Lados da Paliçada',
  nos: {
    ini: {
      txt: [
        'De manhã, os dois lados chegam ao mesmo tempo.',
        'Ulrico, com a besta no ombro: — Mais uma noite e eles se cansam. Aí a gente sai com o grão para o Celeiro. Ajudem, e são duzentas peças da minha bolsa.',
        'Lúcia, com a foice na mão: — Abram a paliçada hoje à noite. Deixem os mortos fazerem o que a gente não tem coragem.'
      ],
      extra: [
        { se: { flag: 's_esp_joaquim' }, txt: 'Joaquim, com os pulsos enfaixados, olha para Ulrico e não diz nada. Não precisa.' },
        { se: { flag: 's_esp_ferro' }, txt: 'O contrato do Celeiro pede o capitão e o grão de volta.' }
      ],
      op: [
        { t: 'Ouvir os dois até o fim', ir: 'escolha' },
        { t: 'Mandar os dois calarem a boca', ir: 'escolha' }
      ]
    },
    escolha: {
      txt: 'De que lado da paliçada ficar?',
      op: [
        { t: 'Abrir a paliçada para os mortos', fx: [{ trevas: 2, em: 'escolher' }, { rep: 'ferro', v: -2 }, { rep: 'povo', v: 1 }, { flag: 's_esp_coletores_mortos' }], ir: 'abertura' },
        { t: 'Defender os coletores e escoltá-los com o grão até o Celeiro', fx: [{ rep: 'ferro', v: 2 }, { rep: 'povo', v: -2 }, { ouro: 200 }, { flag: 's_esp_comboio' }], ir: 'comboio' },
        { t: 'Obrigar Ulrico a dividir o grão com os lavradores', se: { semFlag: 's_esp_t4' }, fx: [{ flag: 's_esp_t4' }], teste: { per: 'intimidacao', cd: 15 }, ok: 'dividido', falha: 'recusa' },
        { t: 'Matar Ulrico e entregar o grão aos lavradores', fx: [{ trevas: 1, em: 'escolher' }, { rep: 'ferro', v: -2 }, { rep: 'povo', v: 2 }, { flag: 's_esp_ulrico_morto' }], ir: 'ulrico_morto' }
      ]
    },
    recusa: {
      txt: 'Ulrico ri na cara de quem ameaçou. — Grão do Rei é do Rei. Pode me matar, mas aí quem explica ao Celeiro é quem me matou. — Os coletores apontam as bestas para fora e para dentro.',
      op: [
        { t: 'Recuar um passo', ir: 'escolha' },
        { t: 'Não baixar a arma', ir: 'escolha' }
      ]
    },
    abertura: {
      txt: [
        'Ao anoitecer, duas carroças da paliçada são puxadas para o lado. Os mortos entram devagar, quase com educação.',
        'Os coletores gritam até o fim. Ulrico, por último, ainda lendo o regulamento. Os lavradores assistem da porta do celeiro, de foice na mão, e não fazem nada. Ninguém faz nada.'
      ],
      op: [{ t: 'Enfrentar o que vem depois', cena: 's_esp_final' },
        { t: 'Ficar na porta do celeiro com os lavradores, sem fazer nada', fx: [{ trevas: 1, em: 'escolher' }], cena: 's_esp_final' }]
    },
    comboio: {
      txt: 'Os coletores arrumam as carroças para a saída. Os lavradores assistem do celeiro e entendem. Lúcia cospe no chão entre os próprios pés e vira as costas.',
      op: [{ t: 'Abrir caminho pelo trigo', cena: 's_esp_final' },
        { t: 'Passar por Lúcia sem olhar', cena: 's_esp_final' }]
    },
    dividido: {
      txt: 'Ulrico mede a lâmina, depois os lavradores, depois os mortos no trigo. — Metade — ele diz, por fim. — E isso não aconteceu. — Os coletores tiram quarenta sacos e jogam no chão do pátio como se jogassem para porcos. Os lavradores pegam do chão.',
      fx: [{ rep: 'povo', v: 2 }, { flag: 's_esp_dividido' }],
      op: [{ t: 'Abrir caminho pelo trigo', cena: 's_esp_final' },
        { t: 'Ajudar os lavradores a recolher o grão do chão', cena: 's_esp_final' }]
    },
    ulrico_morto: {
      txt: 'Ulrico cai sobre os sacos que defendia. Os coletores largam as bestas sem precisar de ordem: sem capitão, não há regulamento. Os lavradores entram no pátio e começam a carregar o grão.',
      op: [{ t: 'Enfrentar o que vem depois', cena: 's_esp_final' },
        { t: 'Fechar os olhos de Ulrico', cena: 's_esp_final' }]
    }
  }
});

C.cena('s_esp_final', {
  t: 'O Primeiro Espantalho',
  nos: {
    ini: {
      txt: [
        'O cerco não acaba enquanto o primeiro espantalho não cair. Ele se levanta do meio do trigo: o primeiro lavrador de Vale-Raso pregado na cruz pelo capitão no outono, arrancado dela pelos próprios mortos, com a barriga vazia costurada e cheia de palha.',
        'Os outros mortos param e esperam por ele, como esperariam por um chefe de aldeia.'
      ],
      fx: [{ missao: 's_espantalhos', etapa: 3 }],
      op: [
        { t: 'Enfrentar o Primeiro Espantalho', luta: { inim: [['s_espantalho', 1], ['carnical', 2]], ok: 'fim' } },
        { t: 'Abrir um saco de grão e oferecer a ele', teste: { per: 'religiao', cd: 15 }, ok: 'paz', falha: 'recusa' }
      ]
    },
    recusa: {
      txt: 'O Espantalho cheira o grão e solta um grito que não é de fome. É de raiva. Grão agora não adianta mais.',
      op: [{ t: 'Lutar', luta: { inim: [['s_espantalho', 1], ['carnical', 2]], ok: 'fim' } },
        { t: 'Atirar o saco de grão nele e recuar', ir: 'fim' }]
    },
    paz: {
      txt: [
        'O Espantalho se ajoelha diante do saco aberto e enfia as mãos no grão, devagar, como quem lava o rosto. Não come. Só segura. O grão escorre entre os dedos de palha.',
        'Depois ele se deita no trigo, com as mãos cheias, e não se levanta mais. Os mortos de Vale-Raso se deitam em volta dele, um por um, como uma aldeia que finalmente janta.'
      ],
      fx: [{ rep: 'povo', v: 1 }],
      op: [
        { t: 'Deixar o resto do saco aberto ao lado dele', ir: 'fim' },
        { t: 'Ficar em silêncio até o último deitar', ir: 'fim' }
      ]
    },
    fim: {
      txt: 'O cerco da Herdade Cardosa acaba com o sol alto.',
      extra: [
        { se: { flag: 's_esp_coletores_mortos' }, txt: 'Do pátio sobram ossos de coletor e oitenta sacos de grão. Os lavradores dividem com ninguém: Vale-Raso não existe mais.' },
        { se: { flag: 's_esp_comboio' }, txt: 'O comboio chega ao Celeiro do Rei com oitenta sacos e oito coletores. Ulrico é promovido. Na Herdade Cardosa, os lavradores enterram os pregados e começam a passar fome com calma.' },
        { se: { flag: 's_esp_dividido' }, txt: 'Quarenta sacos vão para o Celeiro. Quarenta ficam. Ulrico manda dizer, no relatório, que o comboio foi atacado e perdeu metade. Ninguém no Celeiro duvida.' },
        { se: { flag: 's_esp_ulrico_morto' }, txt: 'Os coletores sem capitão vão embora pela estrada, sem grão e sem olhar para trás. Em uma lua, o Celeiro vai mandar outro capitão. Até lá, a Herdade Cardosa come.' },
        { se: { flag: 's_esp_joaquim' }, txt: 'Joaquim Cardoso não pode mais segurar nada, mas no fim da tarde pede à mulher que o leve até as cruzes. Fica lá até escurecer, olhando os cinco que não desceram.' }
      ],
      fx: [{ missao: 's_espantalhos', fim: 'concluida' }, { xp: 600 }],
      op: [
        { t: 'Ajudar a descer os cinco das cruzes', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Ir embora pela estrada de cima', fim: true }
      ]
    }
  }
});

C.acao('graoseco', { t: 'Ouvir a mulher que pede ajuda para a Herdade Cardosa', cena: 's_esp_lucia', missao: 's_espantalhos', se: { missao: 's_espantalhos', estado: 'nova' }, ico: 'fala' });
C.acao('celeiro_rei', { t: 'Ler o aviso de socorro ao comboio do capitão Brann', cena: 's_esp_contrato', missao: 's_espantalhos', se: { missao: 's_espantalhos', estado: 'nova' }, ico: 'luta' });
C.evento({ id: 's_ev_espantalhos', reg: 'terra_magra', p: 2, se: [{ missao: 's_espantalhos', estado: 'nova' }, { nivel: 5 }], cena: 's_esp_estrada', uma: true });
C.rumor({ reg: 'terra_magra', txt: 'Na Herdade Cardosa, o capitão dos coletores pregou seis lavradores em cruzes no meio do trigo. Agora os mortos de Vale-Raso cercam a herdade e ninguém sabe de que lado eles estão.', se: { missao: 's_espantalhos', estado: 'nova' } });
