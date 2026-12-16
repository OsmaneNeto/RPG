/* Crônicas de Vaelmor — eventos de estrada, acampamento e exploração, e rumores de taverna.
   Prefixo e_. Partes: 1 criaturas e itens compartilhados e eventos gerais; 2 Brumafunda e Vale Pútrido;
   3 Terra Magra e Cinzal; 4 Sahrim e Durnhal; 5 Aelvarin e Planície Rubra; 6 Ermo Branco, Marés Cinzentas e Limiar. */
'use strict';
C.arquivo('eventos');

/* ======================================================================
   Criaturas e itens compartilhados pelos eventos
   ====================================================================== */
C.monstro('e_cacador', { n: 'Caçador de Recompensa', tipo: 'humanoide', nd: '1', ca: 14, pv: 27, m: [2, 2, 1, 0, 1, 0],
  ac: [{ n: 'Machadinha', a: 4, d: '1d6+2', t: 'cort' }, { n: 'Besta Pesada', a: 4, d: '1d10+2', t: 'perf', dist: 1 },
    { n: 'Rede com Ganchos', sv: 'des', cd: 12, alvos: 1, c: ['contido', 2, 'for', 12], rec: 5 }], ouro: '2d10',
  desc: 'Vive de cartaz e de corda. Não pergunta se o rosto é o certo, só se é parecido.' });
C.monstro('e_guarda_comboio', { n: 'Guarda de Comboio', tipo: 'humanoide', nd: '1/2', ca: 15, pv: 19, m: [2, 0, 1, 0, 0, -1],
  ac: [{ n: 'Maça', a: 4, d: '1d6+2', t: 'cont' }, { n: 'Besta Leve', a: 2, d: '1d8', t: 'perf', dist: 1 }], ouro: '2d6',
  desc: 'Leva presos para as minas. Recebe por cabeça entregue, viva ou morta.' });
C.monstro('e_desertor', { n: 'Desertor', tipo: 'humanoide', nd: '1/2', ca: 13, pv: 18, m: [1, 1, 1, 0, 0, -1],
  ac: [{ n: 'Lança', a: 3, d: '1d8+1', t: 'perf' }, { n: 'Funda', a: 3, d: '1d4+1', t: 'cont', dist: 1 }], ouro: '1d6',
  desc: 'Largou a farda e o juramento. Não largou o treino.' });

C.item('e_prego_bento', { n: 'Prego de Tornozelo Bento', k: 'acessorio', vantPer: ['religiao'], magico: 1, $: 60,
  desc: 'Prego tirado do tornozelo de um morto que nunca levantou. Vantagem em Religião.' });
C.item('e_faca_desertor', { n: 'Faca do Desertor', k: 'arma', base: 'adaga', bonus: 1, magico: 1, $: 300,
  desc: 'Adaga +1. No cabo, alguém raspou o brasão de Ferro com a ponta de outra faca.' });
C.item('e_unguento_cinza', { n: 'Unguento de Cinza', k: 'consumivel', cura: '1d8', remove: ['queimando'], $: 20,
  desc: 'Gordura de carneiro com cinza de Qal-Vitra. Recupera 1d8 PV e apaga a queimadura.' });
C.item('e_lente_duna', { n: 'Lente de Duna', k: 'acessorio', vantPer: ['investigacao'], magico: 1, $: 200,
  desc: 'Vidro de duna polido pelo vento até ficar mais limpo que água. Vantagem em Investigação.' });
C.item('e_concha_ouvido', { n: 'Concha que Escuta', k: 'acessorio', vantPer: ['intuicao'], magico: 1, $: 250,
  desc: 'Encostada na orelha, repete baixinho o que a pessoa à sua frente quis dizer. Vantagem em Intuição.' });

/* ======================================================================
   EVENTOS GERAIS (qualquer região)
   ====================================================================== */

/* ---------- Conversa à fogueira ---------- */
C.evento({ id: 'e_fogueira_confissao', reg: '*', p: 2, se: { grupo: [2, 6] }, cena: 'e_fogueira_confissao' });
C.cena('e_fogueira_confissao', {
  t: 'O Que Se Diz Perto do Fogo',
  nos: {
    ini: {
      txt: [
        'A lenha está úmida e o fogo demora a pegar. Quando pega, ninguém quer dormir primeiro.',
        '{lider} cutuca as brasas com a ponta da faca e pergunta, sem olhar para ninguém, qual foi a pior coisa que cada um já fez. Ninguém ri. A pergunta fica no ar como fumaça que não sobe.',
        'Do outro lado da fogueira, {grupo} se entreolham. Lá fora, alguma coisa pisa num galho e para.'
      ],
      op: [
        { t: 'Contar a verdade, inteira e feia', ir: 'verdade' },
        { t: 'Inventar uma história bonita no lugar da verdadeira', teste: { per: 'enganacao', cd: 13 }, ok: 'mentira', falha: 'descoberta' },
        { t: 'Dizer que isso não é conversa para a estrada e assumir a vigia', fim: true }
      ]
    },
    verdade: {
      txt: [
        'Alguém começa. A voz falha na metade, e ninguém interrompe. É uma história de porta trancada, de um grito que não foi atendido, de uma moeda que valeu mais que uma pessoa.',
        'Quando termina, o fogo está mais baixo e o silêncio é outro: o silêncio de gente que agora sabe onde o outro sangra.'
      ],
      op: [
        { t: 'Contar a sua também, para ninguém ficar sozinho com a vergonha', fx: [{ cond: 'inspirado', em: 'todos' }], fim: true },
        { t: 'Dizer que isso fica entre {voces} e o fogo', fx: [{ cura: '1d6', em: 'todos' }], fim: true },
        { t: 'Guardar a história na memória, para usar se um dia precisar', fx: [{ trevas: 1, em: 'escolher' }], fim: true }
      ]
    },
    mentira: {
      txt: [
        'A história é boa demais: um cachorro tirado de um poço, uma velha ajudada a atravessar o vau. {ator} conta com os olhos úmidos no lugar certo.',
        'Todo mundo finge acreditar. Talvez acreditem. A fogueira estala e a noite segue, um pouco mais leve e um pouco mais vazia.'
      ],
      op: [
        { t: 'Rir junto e ir dormir', fim: true },
        { t: 'Contar uma mentira ainda maior, só para ganhar a rodada', fx: [{ cond: 'inspirado', em: 'ator' }], fim: true }
      ]
    },
    descoberta: {
      txt: [
        'No meio da história, {ator} troca o nome do cachorro. Depois troca o poço por um rio. Alguém do outro lado da fogueira solta uma risada curta, sem graça nenhuma.',
        '— Se não quer contar, não conta. Mas não mente para quem dorme do seu lado.'
      ],
      op: [
        { t: 'Engolir o orgulho e contar a verdade, desta vez', ir: 'verdade' },
        { t: 'Virar de lado e fingir que dormiu', fx: [{ cond: 'zombado', em: 'ator' }], fim: true }
      ]
    }
  }
});

/* ---------- A ração que sumiu (conversa e comida) ---------- */
C.evento({ id: 'e_fogueira_racao', reg: '*', p: 1, se: [{ grupo: [2, 6] }, { item: 'racao' }], cena: 'e_fogueira_racao' });
C.cena('e_fogueira_racao', {
  t: 'A Ração Que Sumiu',
  nos: {
    ini: {
      txt: [
        'De manhã, falta comida. Uma ração inteira sumiu durante a noite: a carne salgada, o biscoito duro e até o punhado de passas que ninguém gostava.',
        'Há migalhas perto do saco de dormir de {lider}. Há também pegadas pequenas de bicho perto da lenha. E há o fato de que todo mundo anda com fome e todo mundo sabe disso.'
      ],
      fx: [{ tira: 'racao' }],
      op: [
        { t: 'Procurar rastros do ladrão', teste: { per: 'sobrevivencia', cd: 12 }, ok: 'bicho', falha: 'acusacao' },
        { t: 'Perguntar em voz alta quem comeu', ir: 'acusacao' },
        { t: 'Dividir o que sobrou em partes iguais e esquecer o assunto', fim: true }
      ]
    },
    bicho: {
      txt: [
        'As pegadas levam a um buraco entre as raízes. Lá dentro, um texugo velho e sarnento dorme abraçado ao embrulho de carne, com a barriga estufada e a cara de quem não se arrepende de nada.',
        'Boa parte da comida ainda está inteira, babada, mas inteira.'
      ],
      op: [
        { t: 'Recuperar o que sobrou e deixar o bicho dormir', fx: [{ item: 'racao' }], fim: true },
        { t: 'Recuperar a comida e levar o texugo para a panela também', fx: [{ item: 'racao', q: 2 }], fim: true },
        { t: 'Rir até doer a barriga e deixar tudo com ele', fx: [{ cond: 'inspirado', em: 'todos' }], fim: true }
      ]
    },
    acusacao: {
      txt: [
        'A pergunta sai com cara de acusação. Os olhos param em quem dormiu mais perto das migalhas, e quem foi olhado fica vermelho, depois branco, depois muito quieto.',
        'Ninguém acha a ração. Mais tarde, alguém vê pegadas de bicho perto da lenha e não comenta. Pelo resto do dia a estrada fica mais comprida.'
      ],
      op: [
        { t: 'Pedir desculpas na frente de todo mundo', fim: true },
        { t: 'Insistir que foi gente, e não bicho', fx: [{ trevas: 1, em: 'escolher' }], fim: true }
      ]
    }
  }
});

/* ---------- Visita no acampamento ---------- */
C.evento({ id: 'e_acampamento_visita', reg: '*', p: 2, cena: 'e_acampamento_visita' });
C.cena('e_acampamento_visita', {
  t: 'Alguém à Beira do Fogo',
  nos: {
    ini: {
      txt: [
        'Já é tarde quando uma mulher sai da escuridão com as mãos abertas, para mostrar que não traz nada. Está descalça, com os pés em carne viva, e pede só para se aquecer um pouco.',
        'Ela fala pouco, olha muito para as mochilas e senta perto demais de quem dorme. Quando o fogo estala, ela não pisca.',
        'Longe, no escuro atrás dela, alguém tosse e para de tossir.'
      ],
      op: [
        { t: 'Deixar que se aqueça, sem tirar os olhos dela', teste: { per: 'intuicao', cd: 12 }, ok: 'isca', falha: 'roubo' },
        { t: 'Dar a ela comida e um cobertor', se: { item: 'racao' }, fx: [{ tira: 'racao' }], ir: 'isca' },
        { t: 'Deixar que fique e ir dormir', ir: 'roubo' },
        { t: 'Mandá-la embora com a ponta da arma', fim: true }
      ]
    },
    isca: {
      txt: [
        'Ela desaba antes de terminar a primeira mentira. São quatro, ela diz. Esperam na beira da estrada que ela apague o fogo. Estão com o filho dela, de seis anos, amarrado numa carroça. Se ela voltar sem nada, ele não volta.',
        '— Eu ia deixar {voces} vivos — ela diz, como se isso ajudasse. — Juro que ia.'
      ],
      op: [
        { t: 'Ir atrás dos salteadores antes que eles venham', luta: { inim: [['bandido', 4]], ok: 'filho', fuga: 'roubo', titulo: 'Os salteadores da estrada' } },
        { t: 'Dar a ela 10 po para comprar o filho de volta', se: { ouro: 10 }, fx: [{ ouro: -10 }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Dizer que o filho é problema dela e mandá-la embora', fx: [{ trevas: 1, em: 'escolher' }], fim: true }
      ]
    },
    filho: {
      txt: [
        'O último salteador cai com a cara na lama e não levanta. Na carroça, um menino magro olha para {voces} sem chorar. Faz tempo que ele não chora.',
        'A mãe o pega no colo e sai andando pela estrada sem dizer obrigado. Na carroça ficam um saco de moedas sujas e um pouco de comida.'
      ],
      fx: [{ ouro: 8 }, { item: 'racao', q: 2 }],
      op: [
        { t: 'Gritar para ela o nome da vila mais próxima', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Revistar os corpos com calma antes de partir', fx: [{ ouro: 4 }], fim: true }
      ]
    },
    roubo: {
      txt: [
        'Quando o dia clareia, a mulher sumiu, e com ela uma bolsa de moedas e parte da comida. Na lama, pegadas de quatro homens e de uma mulher descalça que tropeçava; ao lado, as marcas pequenas de uma criança.',
        'Ninguém sabe dizer se ela levou tudo por maldade ou por amor. Talvez não haja diferença.'
      ],
      fx: [{ ouro: -6 }, { tira: 'racao', q: 2 }],
      op: [
        { t: 'Deixar para lá e seguir viagem', fim: true },
        { t: 'Amaldiçoar a mulher em voz alta, para a estrada ouvir', fim: true }
      ]
    }
  }
});

/* ---------- Pesadelo compartilhado ---------- */
C.evento({ id: 'e_pesadelo_mesa', reg: '*', p: 1, cena: 'e_pesadelo_mesa' });
C.cena('e_pesadelo_mesa', {
  t: 'O Mesmo Sonho',
  nos: {
    ini: {
      txt: [
        'Naquela noite, todos sonham a mesma coisa. Uma mesa posta para muitos. Cadeiras demais. Em cada prato, um nome escrito com sangue seco, e um dos nomes é o de quem sonha.',
        'Uma voz sem boca pergunta, com muita educação, se já terminaram. Ao acordar, a fogueira está apagada e as cinzas formam um círculo perfeito em volta de cada saco de dormir.'
      ],
      extra: [{ se: { trevas: 5 }, txt: 'Para um de {voces}, o prato não estava vazio. Estava cheio, e a comida era boa.' }],
      op: [
        { t: 'Anotar cada detalhe antes que o sonho fuja', teste: { per: 'religiao', cd: 13 }, ok: 'sentido', falha: 'medo', falhaFx: [{ cond: 'amedrontado', em: 'ator' }] },
        { t: 'Reacender o fogo e não falar disso', teste: { sv: 'sab', cd: 12, quem: 'todos' }, ok: 'calma', falha: 'medo', falhaFx: [{ cond: 'amedrontado' }] },
        { t: 'Apagar o círculo de cinzas com o pé, rindo de nervoso', ir: 'calma' }
      ]
    },
    sentido: {
      txt: [
        '{ator} anota tudo antes que se apague: o número de cadeiras, o desenho da toalha, o tom da voz. Sonho assim não é sonho. É convite. Alguém está contando os convidados.',
        'É pouco, mas é alguma coisa saber que se está sendo contado.'
      ],
      fx: [{ xp: 50 }],
      op: [
        { t: 'Guardar a anotação e seguir viagem', fx: [{ log: 'Todos sonharam com uma mesa posta e cadeiras demais. Alguém está contando os convidados.' }], fim: true },
        { t: 'Queimar o papel e cuspir nas cinzas', fx: [{ cond: 'abencoado', em: 'ator' }], fim: true }
      ]
    },
    calma: {
      txt: ['O fogo pega de novo e o círculo de cinzas some debaixo das botas. Ninguém fala do sonho, e por isso todos pensam nele o dia inteiro.'],
      op: [
        { t: 'Partir antes do sol, sem olhar para trás', fim: true },
        { t: 'Dormir mais um pouco, de dia, com a fogueira bem alta', fx: [{ descanso: 'curto' }], fim: true }
      ]
    },
    medo: {
      txt: ['Ninguém consegue dormir de novo. As mãos tremem ao arrumar as mochilas, e cada sombra parece uma cadeira vazia esperando alguém.'],
      op: [
        { t: 'Contar o sonho em voz alta, palavra por palavra, para ele perder a força', ir: 'sentido' },
        { t: 'Seguir viagem com os olhos ardendo', fim: true }
      ]
    }
  }
});

/* ---------- Mercador estranho ---------- */
C.evento({ id: 'e_mascate_coisas', reg: '*', p: 2, uma: true, cena: 'e_mascate_coisas' });
C.cena('e_mascate_coisas', {
  t: 'O Mascate de Coisas Pequenas',
  nos: {
    ini: {
      txt: [
        'Na beira do caminho, debaixo de um guarda-chuva de couro remendado, um homem pequeno vende coisas pequenas: dentes de leite em frascos, botões de farda, chaves sem porta, um olho de vidro que acompanha quem passa.',
        '— Tudo tem dono — ele diz, sorrindo com a gengiva. — Eu só guardo até o dono voltar. Os donos quase nunca voltam.',
        'Ao lado dele há também coisas úteis: rações embrulhadas em pano limpo e frascos de um líquido vermelho que ele jura ser remédio de verdade.'
      ],
      op: [
        { t: 'Comprar comida (4 rações por 3 po)', se: { ouro: 3 }, mostrar: 'Falta dinheiro.', fx: [{ ouro: -3 }, { item: 'racao', q: 4 }], ir: 'compra' },
        { t: 'Comprar um frasco vermelho sem perguntar nada (12 po)', se: { ouro: 12 }, mostrar: 'Falta dinheiro.', fx: [{ ouro: -12 }, { item: 'pocao' }], ir: 'compra' },
        { t: 'Perguntar de quem é o olho de vidro', ir: 'olho' },
        { t: 'Seguir caminho sem comprar nada', fim: true }
      ]
    },
    compra: {
      txt: [
        'Ele embrulha tudo com o cuidado de quem embrulha presente e conta as moedas duas vezes, mordendo cada uma.',
        '— Volte sempre. Se não voltar, eu guardo alguma coisa sua.'
      ],
      op: [
        { t: 'Perguntar o que ele guardaria', ir: 'olho' },
        { t: 'Agradecer e ir embora depressa', fim: true }
      ]
    },
    olho: {
      txt: [
        '— De um juiz de Ferrumgard — diz o mascate. — Ele me vendeu o olho para não ver a própria sentença. Funcionou: morreu sem ver nada.',
        'Ele abre um estojo forrado de veludo. Lá dentro, em fileira, há coisas de viajantes. Um anel. Uma fivela. E um botão idêntico aos do casaco de {lider}, que {lider} não lembra de ter perdido. No casaco, falta um.',
        '— Devolvo por uma lembrança pequena. Nada importante. A cor da porta da casa onde {lider.ele} nasceu, digamos.'
      ],
      op: [
        { t: 'Trocar a lembrança pelo botão', fx: [{ dom: 'memoria_doada', em: 'lider' }, { log: '{lider} trocou com um mascate a cor de uma porta por um botão. Agora não lembra da cor.' }], fim: true },
        { t: 'Comprar o botão com moedas (5 po)', se: { ouro: 5 }, mostrar: 'Falta dinheiro.', fx: [{ ouro: -5 }], fim: true },
        { t: 'Dizer que ele pode ficar com o botão e ir embora', fx: [{ log: 'Um mascate de estrada guarda um botão de {lider}. Disse que guarda até o dono voltar.' }], fim: true }
      ]
    }
  }
});

/* ---------- Peregrinos ---------- */
C.evento({ id: 'e_peregrinos_corda', reg: '*', p: 2, cena: 'e_peregrinos_corda' });
C.cena('e_peregrinos_corda', {
  t: 'Os Que Andam para Morrer',
  nos: {
    ini: {
      txt: [
        'Uma fila de peregrinos arrasta os pés pela estrada, uns vinte, magros, amarrados um ao outro por uma corda na cintura. Vão para a Abadia da Morte Una, dizem. Querem morrer de verdade, uma vez só, nas mãos das irmãs.',
        'O velho que guia a fila não tem os dentes da frente. Pede comida, não para ele: para a moça do fim da corda, que está grávida e não come há três dias.',
        'Mais atrás, três homens a cavalo acompanham a fila sem pressa, como quem acompanha gado.'
      ],
      op: [
        { t: 'Dar comida aos peregrinos (2 rações)', se: { item: 'racao' }, mostrar: 'Sem ração para dar.', fx: [{ tira: 'racao', q: 2 }, { rep: 'igreja', v: 1 }], ir: 'cavaleiros' },
        { t: 'Perguntar ao velho quem são os cavaleiros', ir: 'cavaleiros' },
        { t: 'Seguir sem parar', fim: true }
      ]
    },
    cavaleiros: {
      txt: [
        '— Caçadores de herege — o velho diz, baixo. — Esperam a gente chegar perto da abadia para ver onde fica a porta. Depois voltam com soldados.',
        'Os três cavaleiros param quando percebem que estão sendo olhados. Um deles levanta a mão num cumprimento educado. Tem uma corda enrolada na sela, muito mais comprida que a dos peregrinos.'
      ],
      op: [
        { t: 'Ir até os cavaleiros e mandá-los voltar por onde vieram', luta: { inim: [['e_cacador', 2]], ok: 'livres', fuga: 'cercados', titulo: 'Caçadores de herege' } },
        { t: 'Desviar os cavaleiros por uma trilha errada', teste: { per: 'enganacao', cd: 13 }, ok: 'livres', falha: 'cercados' },
        { t: 'Dizer ao velho que isso não é problema seu', fim: true }
      ]
    },
    livres: {
      txt: [
        'Quando a poeira assenta, não há mais cavaleiro na estrada. A fila de peregrinos já se afasta, devagar, puxada pela corda. O velho ergue a mão sem se virar.',
        'A moça do fim da corda olha para trás uma vez.'
      ],
      fx: [{ rep: 'igreja', v: 1 }, { xp: 50 }],
      op: [
        { t: 'Acompanhar a fila até a próxima curva, por segurança', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Seguir o próprio caminho', fim: true }
      ]
    },
    cercados: {
      txt: [
        'Os cavaleiros sabem o que fazem. Logo {voces} {estao} fora da estrada, ofegantes, e a fila de peregrinos está cercada. A corda comprida desenrola devagar.',
        'Ninguém grita. Os peregrinos já tinham feito as pazes com a morte. Só não era essa.'
      ],
      fx: [{ rep: 'igreja', v: -1 }],
      op: [
        { t: 'Guardar na memória o rosto dos três', fx: [{ log: 'Três caçadores de herege levaram uma fila de peregrinos da Morte Una. Um deles cumprimenta com educação.' }], fim: true },
        { t: 'Seguir viagem e tentar não pensar nisso', fim: true }
      ]
    }
  }
});

/* ---------- Viajantes mortos ---------- */
C.evento({ id: 'e_carroca_tombada', reg: '*', p: 2, cena: 'e_carroca_tombada' });
C.cena('e_carroca_tombada', {
  t: 'A Carroça Tombada',
  nos: {
    ini: {
      txt: [
        'Uma carroça tombada atravessa a estrada. O burro ainda está preso aos arreios, morto há dias, inchado. Em volta, quatro viajantes caídos como se tivessem parado para descansar e esquecido de levantar.',
        'Não há sangue. As bocas estão abertas e cheias de terra, como se tivessem comido o chão, e as mãos apertam a própria garganta.',
        'Debaixo da carroça há uma caixa de madeira. Um dos mortos tem uma bolsa no cinto, ainda cheia.'
      ],
      op: [
        { t: 'Examinar os corpos antes de tocar em qualquer coisa', teste: { per: 'medicina', cd: 12 }, ok: 'causa', falha: 'levanta' },
        { t: 'Pegar a bolsa e a caixa', ir: 'levanta' },
        { t: 'Contornar a carroça sem tocar em nada', fim: true }
      ]
    },
    levanta: {
      txt: [
        'Quando uma mão encosta na carroça, o primeiro morto senta. A terra escorre da boca dele. Os outros três levantam logo depois, com o pescoço torto, e o burro inchado começa a escoicear o ar.'
      ],
      op: [
        { t: 'Lutar contra os mortos', luta: { inim: [['inquieto', 4]], ok: 'causa', fuga: 'fugiu' } },
        { t: 'Largar tudo e correr', ir: 'fugiu' }
      ]
    },
    causa: {
      txt: [
        'Com os mortos quietos no chão, dá para ver o que os matou. Debaixo das unhas e no canto da boca há farinha cinzenta: centeio podre, do tipo que dá visões e depois fecha a garganta. Alguém vendeu farinha de fome a essa gente.',
        'Na caixa, mais três sacos da mesma farinha e um recibo com o selo de um moinho. Na bolsa do morto, as moedas que ele não chegou a gastar.'
      ],
      op: [
        { t: 'Queimar a farinha e enterrar os quatro, com pregos nos tornozelos', fx: [{ rep: 'povo', v: 1 }, { ouro: 6 }], fim: true },
        { t: 'Levar a bolsa e o recibo e deixar os corpos para os corvos', fx: [{ ouro: 12 }, { log: 'Quatro viajantes mortos por farinha podre. O recibo tinha o selo de um moinho.' }], fim: true },
        { t: 'Levar a farinha também: alguém sempre compra', fx: [{ ouro: 20 }, { trevas: 1, em: 'escolher' }], fim: true }
      ]
    },
    fugiu: {
      txt: ['{Voces} só para{m} de correr quando o gemido fica para trás. Os mortos não perseguem muito: param no meio da estrada, de pé, esperando a próxima carroça.'],
      op: [
        { t: 'Riscar um aviso numa árvore da estrada', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Seguir por outro caminho, mais longo', fim: true }
      ]
    }
  }
});

/* ---------- Crianças perdidas ---------- */
C.evento({ id: 'e_criancas_pedra', reg: '*', p: 2, cena: 'e_criancas_pedra' });
C.cena('e_criancas_pedra', {
  t: 'Duas Crianças na Pedra',
  nos: {
    ini: {
      txt: [
        'Duas crianças esperam sentadas numa pedra no meio do nada: uma menina de uns dez anos e um menino menor, de mãos dadas. Estão limpas demais para quem se perdeu. A menina diz que o pai foi buscar água e não voltou, faz dois dias.',
        'O menino não fala. Olha para as botas, para as armas, para as mochilas. Conta alguma coisa nos dedos.',
        'Atrás da pedra, uma trilha desce para um bosque baixo.'
      ],
      op: [
        { t: 'Olhar bem para as crianças antes de qualquer coisa', teste: { per: 'intuicao', cd: 12 }, ok: 'isca', falha: 'fuga', falhaFx: [{ dano: '1d8', t: 'perf', em: 'aleatorio' }] },
        { t: 'Dar comida às crianças', se: { item: 'racao' }, mostrar: 'Sem comida para dar.', fx: [{ tira: 'racao' }], ir: 'isca' },
        { t: 'Descer a trilha atrás do pai, com as armas na mão', luta: { inim: [['bandido', 4]], ok: 'resgate', fuga: 'fuga', titulo: 'Emboscada na trilha' } },
        { t: 'Indicar a direção da vila mais próxima e seguir', fim: true }
      ]
    },
    isca: {
      txt: [
        'A menina abaixa a voz. Não tem pai nenhum. Tem o Tio, e o Tio e os amigos esperam no bosque, embaixo da trilha. Viajante que desce para ajudar não sobe mais. As crianças ganham um pedaço de pão por viajante.',
        '— Se a gente voltar sem ninguém — diz o menino, a primeira coisa que diz —, a gente não ganha pão.'
      ],
      op: [
        { t: 'Descer preparados e acabar com o Tio', luta: { inim: [['bandido', 4]], ok: 'resgate', fuga: 'fuga', titulo: 'O bando do Tio' } },
        { t: 'Levar as crianças embora agora, até a próxima vila', fx: [{ dias: 1 }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Deixar as crianças ali e evitar o bosque', fx: [{ trevas: 1, em: 'lider' }], fim: true }
      ]
    },
    resgate: {
      txt: [
        'O Tio morre de olhos abertos, surpreso, com a mão no bolso onde guardava o pão das crianças. No acampamento há moedas, botas de viajantes empilhadas e um caderno com riscos: trinta e um.',
        'Quando {voces} sobe{m} a trilha, as crianças estão de volta à pedra. A menina pergunta, sem emoção nenhuma, se agora o Tio é outro.'
      ],
      fx: [{ ouro: 10 }, { xp: 50 }],
      op: [
        { t: 'Pagar alguém na próxima vila para cuidar delas (5 po)', se: { ouro: 5 }, mostrar: 'Falta dinheiro.', fx: [{ ouro: -5 }, { rep: 'povo', v: 2 }], fim: true },
        { t: 'Levá-las junto até a próxima vila, custe o tempo que custar', fx: [{ dias: 1 }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Dar a elas o pão do Tio e deixar que escolham o caminho', fim: true }
      ]
    },
    fuga: {
      txt: [
        'A trilha era uma armadilha: uma corda esticada no chão, virotes saindo do mato, homens rindo. {Voces} sobe{m} de volta aos tropeços, com o barulho das bestas nas costas.',
        'Lá em cima, a pedra está vazia. As crianças sumiram.'
      ],
      op: [
        { t: 'Voltar lá embaixo e acertar as contas', luta: { inim: [['bandido', 4]], ok: 'resgate', fuga: 'fuga', titulo: 'O bando do Tio' } },
        { t: 'Gritar para o bosque que {voces} volta{m} um dia', fx: [{ log: 'Num bosque de beira de estrada, salteadores usam duas crianças como isca.' }], fim: true },
        { t: 'Seguir viagem sem olhar para pedras no caminho', fim: true }
      ]
    }
  }
});

/* ---------- Desertores ---------- */
C.evento({ id: 'e_desertores', reg: '*', p: 2, cena: 'e_desertores' });
C.cena('e_desertores', {
  t: 'Os Que Largaram a Lança',
  nos: {
    ini: {
      txt: [
        'Três homens se levantam de trás de um muro caído. Fardas rasgadas, sem insígnia: arrancaram com faca, e o tecido em volta ficou mais escuro. Um deles tem o peito enfaixado onde devia estar a marca do Juramento.',
        '— Não queremos briga — diz o mais velho, com a lança baixa. — Só comida. E que ninguém saiba que viu a gente. Na Paliçada pagam vinte peças por desertor. Trinta, se for entregue vivo.'
      ],
      op: [
        { t: 'Dividir a comida com eles (2 rações)', se: { item: 'racao' }, mostrar: 'Sem ração para dividir.', fx: [{ tira: 'racao', q: 2 }, { rep: 'povo', v: 1 }], ir: 'gratos' },
        { t: 'Mandar que se rendam, para cobrar a recompensa', teste: { per: 'intimidacao', cd: 14 }, ok: 'presos', falha: 'fogem' },
        { t: 'Atacar antes que levantem as lanças', luta: { inim: [['e_desertor', 3]], ok: 'presos', fuga: 'fogem' } },
        { t: 'Fingir que não viu ninguém e seguir', fim: true }
      ]
    },
    gratos: {
      txt: [
        'Eles comem como bichos, de costas uns para os outros, vigiando a estrada. O mais velho conta, de boca cheia, que a companhia dele recebeu ordem de queimar uma aldeia que não pagou o grão. Ele queimou. Na segunda aldeia, não conseguiu.'
      ],
      extra: [{ se: { semFlag: 'e_faca_dada' }, txt: 'Antes de ir, ele tira da bota uma faca fina de lâmina escura e a estende pelo cabo. — Era do meu capitão. Ele não vai mais precisar.' }],
      op: [
        { t: 'Aceitar a faca', se: { semFlag: 'e_faca_dada' }, fx: [{ item: 'e_faca_desertor' }, { flag: 'e_faca_dada' }], fim: true },
        { t: 'Indicar a eles um caminho sem patrulhas', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Desejar sorte e seguir', fim: true }
      ]
    },
    presos: {
      txt: [
        'Os que ainda respiram largam as lanças. O mais novo chora sem barulho. Amarrados, andam na frente de {voces} até a guarnição mais próxima, onde um sargento conta as moedas sem olhar para eles.',
        'Na saída, dá para ouvir o martelo começar a bater nos postes da forca. Trinta peças cada um, vivos. Ninguém disse por quanto tempo.'
      ],
      fx: [{ dias: 1 }, { ouro: 45 }, { rep: 'ferro', v: 1 }, { rep: 'povo', v: -1 }],
      op: [
        { t: 'Contar as moedas duas vezes', fx: [{ trevas: 1, em: 'escolher' }], fim: true },
        { t: 'Ir embora sem olhar para trás', fim: true }
      ]
    },
    fogem: {
      txt: [
        'A coisa se desfaz como essas coisas se desfazem: os três se espalham pelo mato como lebres, cada um para um lado, e o mato engole todos. Por um tempo se ouvem galhos quebrando. Depois nem isso.',
        'Na estrada ficam uma lança, um cantil vazio e o pano da farda com o buraco onde ficava a insígnia.'
      ],
      op: [
        { t: 'Deixar que corram', fim: true },
        { t: 'Contar na próxima guarnição para onde eles foram', fx: [{ rep: 'ferro', v: 1 }, { trevas: 1, em: 'escolher' }], fim: true }
      ]
    }
  }
});

/* ---------- Caçadores de recompensa ---------- */
C.evento({ id: 'e_procurado', reg: '*', p: 1, cena: 'e_procurado' });
C.cena('e_procurado', {
  t: 'Procura-se',
  nos: {
    ini: {
      txt: [
        'Na parede de uma capela de beira de estrada há cartazes de procurados, colados uns por cima dos outros, com as pontas comidas pela chuva. Num deles, desenhado a carvão, um rosto que lembra muito o de {lider}. O nome está errado. A recompensa, não: oitenta peças.',
        'Sentados na escada da capela, três homens afiam facas e olham do cartaz para {lider}, e de {lider} para o cartaz, sem pressa nenhuma.'
      ],
      op: [
        { t: 'Explicar, com calma, que é engano', teste: { per: 'persuasao', cd: 13 }, ok: 'estrada', falha: 'briga' },
        { t: 'Atacar antes que eles se levantem', luta: { inim: [['e_cacador', 3]], ok: 'despojos', fuga: 'estrada', titulo: 'Caçadores de recompensa' } },
        { t: 'Seguir viagem como se não fosse com {voces}', ir: 'estrada' }
      ]
    },
    briga: {
      txt: [
        '— Engano, claro — diz o mais alto, levantando. — Sempre é. A gente confere depois, com calma.',
        'Ele desenrola uma rede com ganchos na ponta. Os outros dois já estão de pé.'
      ],
      op: [
        { t: 'Lutar', luta: { inim: [['e_cacador', 3]], ok: 'despojos', fuga: 'estrada', titulo: 'Caçadores de recompensa' } },
        { t: 'Pagar para eles conferirem outro dia (15 po)', se: { ouro: 15 }, mostrar: 'Falta dinheiro.', fx: [{ ouro: -15 }], ir: 'estrada' },
        { t: 'Correr', ir: 'estrada' }
      ]
    },
    despojos: {
      txt: [
        'O último caçador morre tentando puxar a rede de volta. Nas bolsas há moedas, correntes e uma pilha de cartazes dobrados: rostos de gente que talvez fosse culpada, talvez não. Ao lado de cada rosto, um valor escrito à mão e, em alguns, um risco.',
        'O rosto parecido com {lider} está na pilha também. Embaixo, numa letra diferente, alguém escreveu: serve qualquer um parecido.'
      ],
      fx: [{ ouro: 15 }],
      op: [
        { t: 'Queimar todos os cartazes', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Pendurar os corpos na placa da capela, como aviso', fx: [{ trevas: 1, em: 'escolher' }], fim: true },
        { t: 'Seguir viagem', fim: true }
      ]
    },
    estrada: {
      txt: ['Por um tempo, os três seguem pela mesma estrada, cinquenta passos atrás. Depois somem numa curva. Um deles levou o cartaz dobrado no bolso.'],
      op: [
        { t: 'Andar mais rápido até a próxima vila', fim: true },
        { t: 'Sujar o rosto de {lider} com lama, só por garantia', fx: [{ cond: 'zombado', em: 'lider' }], fim: true }
      ]
    }
  }
});

/* ---------- Carroça de presos ---------- */
C.evento({ id: 'e_carroca_grades', reg: '*', p: 2, cena: 'e_carroca_grades' });
C.cena('e_carroca_grades', {
  t: 'A Carroça das Grades',
  nos: {
    ini: {
      txt: [
        'Uma carroça com grades de ferro range na estrada, puxada por dois bois magros. Dentro, sete presos sentados no próprio fedor, com argolas no pescoço presas a uma corrente só. Dois guardas vão na boleia; um terceiro anda atrás, com a besta no ombro.',
        'Um dos presos, um velho de olhos leitosos, agarra as grades. — Roubei um pão — ele diz. — Um só. Vão me mandar para as minas por um pão.',
        'Ao lado dele, um homem grande sorri e não diz nada. Tem sangue seco até os cotovelos.'
      ],
      op: [
        { t: 'Perguntar aos guardas para onde levam os presos', ir: 'guardas' },
        { t: 'Atacar os guardas e abrir a carroça', luta: { inim: [['e_guarda_comboio', 3]], ok: 'soltos', fuga: 'recuo', titulo: 'Os guardas da carroça' } },
        { t: 'Seguir sem se meter', fim: true }
      ]
    },
    guardas: {
      txt: [
        '— Para as Minas de Durn — diz o guarda da boleia, sem parar a carroça. — Pagam por cabeça. Viva vale mais, mas morta também serve, que lá embaixo morto trabalha igual.',
        'Ele aponta o velho com o queixo. — Esse roubou pão. O grandão matou uma família inteira por causa de uma vaca. Na mina, os dois valem a mesma coisa. Se quiser comprar algum, faço preço.'
      ],
      op: [
        { t: 'Comprar a liberdade do velho (15 po)', se: { ouro: 15 }, mostrar: 'Falta dinheiro.', fx: [{ ouro: -15 }, { rep: 'povo', v: 1 }, { log: 'Na estrada, um velho que roubou um pão foi comprado de uma carroça de presos e solto.' }], fim: true },
        { t: 'Atacar os guardas', luta: { inim: [['e_guarda_comboio', 3]], ok: 'soltos', fuga: 'recuo', titulo: 'Os guardas da carroça' } },
        { t: 'Deixar a carroça seguir', fim: true }
      ]
    },
    soltos: {
      txt: [
        'O último guarda cai da boleia com um virote no pescoço e fica olhando o céu. A chave da corrente está no cinto dele, presa num anel de ferro.',
        'Os presos se calam. Todos olham para a chave. O homem grande sorri um pouco mais.'
      ],
      op: [
        { t: 'Soltar todos: não cabe a {voces} julgar ninguém', fx: [{ rep: 'povo', v: 1 }, { rep: 'ferro', v: -1 }], fim: true },
        { t: 'Soltar todos menos o homem grande', fx: [{ rep: 'ferro', v: -1 }], fim: true },
        { t: 'Soltar os outros e matar o homem grande ali mesmo, acorrentado', fx: [{ trevas: 1, em: 'escolher' }, { rep: 'ferro', v: -1 }], fim: true }
      ]
    },
    recuo: {
      txt: ['A besta do guarda de trás dispara primeiro. {Voces} recua{m} para fora da estrada enquanto a carroça acelera, sacudindo os presos contra as grades. O velho ainda grita alguma coisa sobre o pão.'],
      op: [
        { t: 'Correr atrás da carroça e tentar de novo', luta: { inim: [['e_guarda_comboio', 3]], ok: 'soltos', fuga: 'recuo', titulo: 'Os guardas da carroça' } },
        { t: 'Deixar para lá e cuidar das feridas', fim: true }
      ]
    }
  }
});

/* ---------- Curandeiro charlatão ---------- */
C.evento({ id: 'e_charlatao', reg: '*', p: 2, cena: 'e_charlatao' });
C.cena('e_charlatao', {
  t: 'O Remédio de Mestre Albuíno',
  nos: {
    ini: {
      txt: [
        'Numa encruzilhada, um homem de casaca verde discursa de cima de uma carroça pintada. MESTRE ALBUÍNO, diz a placa, CURA DA VOLTA. Ele ergue um frasco de líquido cor de âmbar: uma colher por dia e o seu morto não levanta. Duas colheres e você também não levanta, ele brinca, e o povo ri de nervoso.',
        'Uma fila de camponeses segura moedas. Uma mulher magra traz o marido doente pelo braço, para ele mesmo beber e garantir que fica no túmulo quando chegar a hora. O frasco custa o que ela ganha num mês.'
      ],
      op: [
        { t: 'Provar o remédio e descobrir o que é', teste: { per: 'medicina', cd: 12 }, ok: 'farsa', falha: 'mal' },
        { t: 'Oferecer sociedade a Mestre Albuíno', ir: 'socio' },
        { t: 'Seguir caminho', fim: true }
      ]
    },
    farsa: {
      txt: [
        '{ator} reconhece no primeiro gole: aguardente barata, mel e casca de salgueiro. Alivia dor de cabeça. Não segura morto nenhum.',
        'Albuíno percebe o olhar e baixa a voz. — Ninguém aqui pode pagar padre nem abadia. Eu vendo esperança em frasco. É pouco, mas é mais do que eles têm.'
      ],
      op: [
        { t: 'Contar a verdade em voz alta e deixar o povo decidir o que fazer com ele', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Exigir que ele devolva o dinheiro da mulher magra e deixar o resto', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Cobrar 10 po para ficar de boca fechada', fx: [{ ouro: 10 }, { trevas: 1, em: 'ator' }], fim: true }
      ]
    },
    mal: {
      txt: [
        'O gosto é de mel e de óleo de lampião. Uma hora depois, quem provou está de joelhos atrás de uma árvore, devolvendo o café da manhã e o da véspera.',
        'Albuíno, ao saber, oferece um segundo frasco, que segundo ele cura os efeitos do primeiro. Pela metade do preço.'
      ],
      fx: [{ cond: 'envenenado', em: 'ator' }],
      op: [
        { t: 'Rir da própria desgraça e seguir', fim: true },
        { t: 'Arrastar Albuíno da carroça e mostrar ao povo o que ele vende', fx: [{ rep: 'povo', v: 1 }], fim: true }
      ]
    },
    socio: {
      txt: [
        'Albuíno mede o grupo de cima a baixo: as armas, as cicatrizes. — Cara de quem já viu morto levantar — ele diz. — Isso vale ouro. Vocês contam umas histórias, juram que o remédio funcionou, e a gente divide.',
        'Na fila, a mulher magra conta as moedas outra vez, uma por uma.'
      ],
      op: [
        { t: 'Aceitar e contar as histórias mais horríveis que conhecem', fx: [{ ouro: 20 }, { trevas: 1, em: 'escolher' }, { rep: 'povo', v: -1 }], fim: true },
        { t: '[Artista de Estrada] Fazer o espetáculo e, no final, dizer ao povo que o frasco não presta', se: { antecedente: 'artista' }, fx: [{ ouro: 5 }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Recusar e cuspir na roda da carroça', fim: true }
      ]
    }
  }
});

/* ---------- Relógio do fim: sinos que tocam sozinhos ---------- */
C.evento({ id: 'e_sinos_sozinhos', reg: '*', p: 3, se: { sino: 4 }, cena: 'e_sinos_sozinhos' });
C.cena('e_sinos_sozinhos', {
  t: 'Os Sinos Que Ninguém Toca',
  nos: {
    ini: {
      txt: [
        'Ao anoitecer, um sino toca longe. Depois outro, mais perto, de uma capela que está abandonada há anos. Depois todos, de todas as direções, cada um num ritmo, nenhum no ritmo certo.',
        'Na estrada aparece gente andando no escuro, sem tocha, de olhos abertos, todos para o mesmo lado. Um ferreiro de avental. Uma velha com a colher de pau ainda na mão. Um rapaz descalço deixando sangue nas pedras. Ninguém responde quando chamado.',
        'Mais à frente, homens de capuz cinzento esperam os sonâmbulos com sinetas na mão e recebem cada um com um abraço.'
      ],
      op: [
        { t: 'Sacudir o rapaz descalço e gritar até ele acordar', teste: { per: 'intimidacao', cd: 14 }, ok: 'acordam', falha: 'longe' },
        { t: 'Atacar os encapuzados', luta: { inim: [['cultista', 4], ['sineiro', 1]], ok: 'acordam', fuga: 'longe', titulo: 'Os que recebem os sonâmbulos' } },
        { t: 'Sair da estrada e esperar o barulho parar', ir: 'longe' }
      ]
    },
    acordam: {
      txt: [
        'O rapaz descalço acorda primeiro, chorando de dor nos pés. Depois a velha, que larga a colher e não sabe onde está. Os encapuzados somem no escuro ou ficam no chão, e as sinetas param.',
        'Os sinos das capelas, não. Esses tocam até o amanhecer, e de manhã ninguém sabe explicar quem subiu nas torres.'
      ],
      fx: [{ rep: 'povo', v: 1 }, { xp: 100 }],
      op: [
        { t: 'Levar os sonâmbulos de volta para casa', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Guardar uma das sinetas dos encapuzados para mostrar a alguém', fx: [{ log: 'Na noite em que todos os sinos tocaram sozinhos, gente adormecida andou na direção de homens de capuz cinzento com sinetas.' }], fim: true }
      ]
    },
    longe: {
      txt: [
        'Fora da estrada, no mato, só resta ouvir. Os sinos tocam a noite inteira. De vez em quando passa mais alguém, andando para o mesmo lado, e ninguém volta.',
        'De manhã, o silêncio é tão grande que dói nos ouvidos.'
      ],
      op: [
        { t: 'Contar os rastros na lama antes de partir', fx: [{ log: 'Uma noite inteira de sinos. Mais de quarenta pares de pés descalços foram para o mesmo lado, e nenhum voltou.' }], fim: true },
        { t: 'Seguir viagem sem falar disso', fim: true }
      ]
    }
  }
});

/* ---------- Trevas alta: o cachorro que não chega perto ---------- */
C.evento({ id: 'e_cheiro_porao', reg: '*', p: 3, se: { trevas: 5 }, cena: 'e_cheiro_porao' });
C.cena('e_cheiro_porao', {
  t: 'O Cachorro Que Não Chega Perto',
  nos: {
    ini: {
      txt: [
        'Numa aldeia de beira de estrada, as pessoas abrem caminho. Não por respeito. As mães puxam as crianças para dentro, e os velhos fazem o sinal contra a volta dos mortos, dois dedos sobre os olhos.',
        'Um vira-lata segue o grupo por um tempo, abanando o rabo para todos. Quando chega perto de um de {voces}, para, rosna baixo e foge com o rabo entre as pernas.',
        'Na fonte da praça, uma velha cega levanta o rosto. — Tem um aí que já não é inteiro — ela diz. — Sinto o cheiro. É cheiro de porão.'
      ],
      op: [
        { t: 'Perguntar à velha o que ela quer dizer', ir: 'velha' },
        { t: 'Mandar a velha calar a boca', fx: [{ trevas: 1, em: 'escolher' }], ir: 'medo' },
        { t: 'Atravessar a aldeia sem parar', fim: true }
      ]
    },
    velha: {
      txt: [
        'Ela pega a mão de cada um, um por um, e solta depressa uma delas, como quem encosta numa panela quente.',
        '— Ainda dá para voltar — ela diz para essa mão. — Pouco, mas dá. Precisa dar alguma coisa que doa. Não para mim. Para alguém que não possa pagar de volta.'
      ],
      op: [
        { t: 'Dar 20 po à família mais pobre da aldeia, sem dizer o nome', se: { ouro: 20 }, mostrar: 'Falta dinheiro.', fx: [{ ouro: -20 }, { trevas: -1, em: 'escolher' }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Perguntar o que acontece se não voltar', ir: 'medo' },
        { t: 'Rir da velha e das superstições dela', fim: true }
      ]
    },
    medo: {
      txt: [
        'A velha sorri sem dentes. — Aí um dia a pessoa acorda e já não sente falta de nada. Nem de ninguém. É assim que começa. Os mortos daqui não voltam porque querem. Voltam porque esqueceram como se descansa.',
        'O cachorro uiva de longe. Ninguém na praça olha para o grupo até o grupo sair da aldeia.'
      ],
      op: [
        { t: 'Deixar uma moeda na mão da velha', fx: [{ ouro: -1 }], fim: true },
        { t: 'Sair da aldeia em silêncio', fim: true },
        { t: 'Chutar o balde da fonte e ir embora', fx: [{ trevas: 1, em: 'escolher' }], fim: true }
      ]
    }
  }
});
