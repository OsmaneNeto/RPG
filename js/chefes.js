'use strict';
C.arquivo('chefes');

/* Crônicas de Vaelmor — o Seraphim (prefixo ser_; o id do chefe é serafim).
   O chefe do fim do caminho da destruição, alinhado a docs/REINOS.md e js/culturas_4.js: um serafim antes da queda,
   hoje o dragão dourado de três cabeças enrolado debaixo de Vaelmor, com quem os quatro Pilares fizeram pacto, pai dos
   deuses-chefes dos reinos, que usa o céu de Jade como coroa no pescoço do meio. Ele se apresenta como um serafim
   benevolente, a união de três mensageiros de luz (a Voz que Anuncia, o Olho que Pesa, a Boca que Cura); a Igreja da
   Luz Tripla (REINOS_BAIXO.sociedades.luz_tripla) o chama de Grande Rei e Anjo de Luz; quem acorda do engano, de
   Falso Profeta. Ao longo do jogo aparece só como presságio: a luz dourada de três vozes do lado do centro do mundo,
   os olhos pintados nas pálpebras, o hino ouvido de longe. A missão "Os Olhos Pintados" ensina a regra dos olhos sem
   dizer quem ele é. As congregações da Igreja, uma em cada cidade secreta, são a fé e o sangue que o seguram: cada uma
   quebrada marca ser_quebrada_<cidade> e tira dele regeneração e resistência lendária na luta final. Quando os quatro
   Pilares caem, ele sobe à tona no Púlpito de Vidro, e a luta com ele abre o epílogo: ele foge para baixo, os deuses
   caem atrás do pai, a coroa cai, a Luz desce (a cruz, a hoste e os arcanjos pelo nome aparecem só ali). O epílogo
   marca serafim_vencido (o céu de Jade cai no Triunfo, ver REINOS_util.caiu em js/culturas_4.js).
   Fichas em js/bestiario_3.js; regras de combate em js/serafim.js; o covil em js/mundo_3.js.
   Nomes locais do presságio: a Testemunha (Sahrim), o Juiz das Três Bocas (Durnhal), o Sol Errado (Ermo Branco).
   O hino das três cabeças se chama Triságio. */

/* luta final: sem e com os mártires que voltam (quem teve misericórdia com os pintados) */
const SER_LUTA = { inim: [['serafim', 1]], ok: 'vencido', derrota: 'caidos', fuga: 'recua', titulo: 'Seraphim' };
const SER_LUTA_M = Object.assign({}, SER_LUTA, { aliados: ['ser_martir', 'ser_martir'] });
const SER_OP_LUTA = t => [
  { t, se: { semFlag: 'ser_misericordia' }, luta: SER_LUTA },
  { t: `[Os de olhos fechados] ${t}, com os que voltaram`, se: { flag: 'ser_misericordia' }, luta: SER_LUTA_M }
];
/* fim da campanha por este caminho: o último nó do epílogo (ser_epilogo.luz, depois do Juízo de js/juizo_2.js)
   aplica estes efeitos. O efeito { final } só vale em historia.js e aqui (o validador confere). */
const SER_FIM = [{ missao: 'ser_queda', fim: 'concluida' }, { flag: 'serafim_vencido' }, { flag: 'ser_triunfo' }, { final: 'ser_final_triunfo' }];

/* ---------- itens ---------- */
C.item('ser_piche', { n: 'Piche dos Cegos', k: 'consumivel', arremesso: { d: '1d4', t: 'cont', cond: 'cego' }, $: 40,
  desc: 'Uma bola de piche de lacre quente com vidro moído dentro, enrolada em pano. Arremessada: 1d4 de contusão e o alvo fica cego. Numa cabeça do Seraphim, a cegueira dura até o fim do próximo turno dele, e a cabeça cega que cair não volta.' });
C.item('ser_pena', { n: 'Pena do Ninho', k: 'acessorio', res: ['trov'], magico: 1, $: 900,
  desc: 'Uma pena dourada, comprida como um braço, com a borda afiada como faca. Quando venta, ela cantarola uma nota só. Resistência a dano trovejante.' });

/* ---------- gente ---------- */
C.pnj('ser_ibran', { n: 'Ibran do Poço', desc: 'Guardião da água do Oásis dos Vazios. Lembra pelos outros, porque os outros pagaram lembrança demais.' });
C.pnj('ser_ezen', { n: 'Ezen', desc: 'Carregador de água do Oásis dos Vazios, cego desde criança. O único que a luz não pintou.' });
C.pnj('ser_hadrim', { n: 'Hadrim, o Contador', desc: 'Eremita do deserto que subiu o Púlpito de Vidro quarenta anos atrás e voltou contando olhos.' });
C.pnj('ser_amarante', { n: 'Amarante', desc: 'Escrivã do tributo de lembranças em Mil Espelhos. Luvas de seda, caderno no colo, paciência de agulha.' });

/* =====================================================================
   PRESSÁGIOS
   ===================================================================== */
C.rumor({ reg: 'sahrim', txt: 'Quando o céu do lado do centro do mundo fica dourado demais e canta em três vozes, os sacerdotes de Sahr dizem que é a glória do deus. As mães cobrem os olhos dos filhos e chamam de outro nome: a Testemunha, que olha antes de levar.', se: { nivel: 4 } });
C.rumor({ reg: 'durnhal', txt: 'Os pastores das encostas juram que viram passar o Juiz das Três Bocas: uma luz que canta em três vozes e não faz sombra. Os cães dormiram de olhos abertos a noite inteira.', se: { nivel: 4 } });
C.rumor({ reg: 'ermo_branco', txt: 'No Ermo, às vezes, nasce um segundo sol no meio da noite, dourado, que canta. Os velhos chamam de Sol Errado e mandam todo mundo fechar os olhos e contar até mil.', se: { nivel: 4 } });
C.rumor({ reg: ['sahrim', 'cinzal', 'terra_magra'], txt: 'No Oásis dos Vazios, onze pessoas acordaram com olhos de ouro pintados nas pálpebras, depois que uma luz cantou no céu. De noite, elas levantam e andam para o leste.', se: [{ missao: 'ser_olhos', estado: 'nova' }, { nivel: 6 }], missao: 'ser_olhos' });
C.rumor({ reg: '*', txt: 'Dizem que, se alguém ouvir um hino de três vozes no meio da noite, deve fechar os olhos e não abrir até o hino acabar. Olho fechado ele não leva.', se: { pilaresCaidos: 2 } });

C.evento({ id: 'ser_ev_luz', reg: ['sahrim', 'durnhal', 'ermo_branco', 'cinzal', 'terra_magra'], p: 1, se: { nivel: 5 }, cena: 'ser_ev_luz', uma: true });
C.cena('ser_ev_luz', {
  t: 'A Luz de Três Vozes',
  nos: {
    ini: {
      txt: [
        'No crepúsculo, do alto de um morro, o céu do lado do centro do mundo fica dourado demais. Depois clareia no lugar errado: de lá sobe uma luz que atravessa as nuvens devagar, como uma procissão, grande demais para ser estrela e lenta demais para ser raio, e passa bem em cima de vocês.',
        'Ela canta. Três vozes, uma grave, uma aguda e uma que parece vir de dentro do peito de quem escuta. A mesma palavra, três vezes, numa língua que nenhum de vocês fala e todos entendem.',
        'Os cavalos deitam no chão. Os cães param de latir. Em algum lugar perto dali, um homem começa a chorar sem saber por quê.'
      ],
      op: [
        { t: 'Olhar para a luz até ela passar', teste: { sv: 'sab', cd: 15, quem: 'escolher' }, ok: 'olhou', falha: 'pintado' },
        { t: 'Fechar os olhos e esperar', ir: 'fechados' },
        { t: 'Cobrir com as mãos os olhos de quem está ao lado', fx: [{ flag: 'ser_cobriu_olhos' }], ir: 'fechados' }
      ]
    },
    olhou: {
      txt: '{ator} olha até o fim. A luz passa, e por um instante parece que alguma coisa lá em cima olha de volta, com muitos olhos, e acha graça. Depois o céu escurece, e é só céu.',
      op: [
        { t: 'Não contar a ninguém o que viu', fim: true },
        { t: 'Contar aos outros, em voz baixa', fx: [{ log: 'Uma luz dourada de três vozes cruzou o céu. Alguma coisa lá em cima olhou de volta.' }], fim: true }
      ]
    },
    pintado: {
      txt: [
        'Na manhã seguinte, {ator} acorda com as pálpebras pesadas. Na água do cantil, vê: alguém pintou olhos de ouro sobre os olhos fechados, perfeitos, com cílios e brilho de molhado. Não sai com água. Não sai com areia.',
        'Por baixo do ouro, os olhos de verdade ardem o dia inteiro, como se alguém, muito longe, ainda estivesse olhando por eles.'
      ],
      fx: [{ cond: 'amedrontado', em: 'ator' }, { flag: 'ser_heroi_pintado' }, { log: 'Uma luz de três vozes cruzou o céu, e alguém do grupo acordou com olhos de ouro pintados nas pálpebras.' }],
      op: [
        { t: 'Esfregar até sangrar', fx: [{ dano: '1d6', t: 'cort', em: 'ator' }], fim: true },
        { t: 'Deixar como está e seguir', fim: true }
      ]
    },
    fechados: {
      txt: [
        'De olhos fechados, o canto fica mais alto e mais perto, como se a luz descesse para ver quem se escondeu dela. Depois de um tempo que ninguém mede, vai embora.',
        'De manhã, na beira da estrada, há um círculo de areia derretida em vidro, e nele, queimado como uma marca, um olho aberto.'
      ],
      op: [
        { t: 'Seguir viagem sem olhar para o círculo', fim: true },
        { t: 'Quebrar o olho de vidro com a bota', fim: true }
      ]
    }
  }
});

C.evento({ id: 'ser_ev_hino', reg: '*', p: 1, se: [{ pilaresCaidos: 2 }, { semFlag: 'ser_desceu' }], cena: 'ser_ev_hino', uma: true });
C.cena('ser_ev_hino', {
  t: 'O Hino de Longe',
  nos: {
    ini: {
      txt: [
        'Numa noite sem vento chega um hino, de muito longe. Três vozes, sempre a mesma palavra, três vezes. Parece vir do leste, de Sahrim, mas também parece vir de baixo da terra e de dentro dos ossos.',
        'Ninguém no acampamento dorme. Numa carroça vizinha, uma velha molha o dedo em carvão e pinta olhos fechados sobre as próprias pálpebras, devagar, com cuidado de bordadeira.'
      ],
      op: [
        { t: 'Perguntar à velha por que ela faz isso', ir: 'velha' },
        { t: 'Tapar os ouvidos e tentar dormir', fim: true }
      ]
    },
    velha: {
      txt: '— Ele procura olho aberto — diz a velha, sem parar de pintar. — Minha avó dizia: quando as colunas caírem, ele desce para sentar. Olho fechado ele não leva. Olho pintado, às vezes, ele confunde com os dele.',
      op: [
        { t: 'Pedir carvão e pintar as próprias pálpebras', fim: true },
        { t: 'Agradecer e voltar para perto do fogo', fim: true }
      ]
    }
  }
});

/* =====================================================================
   A MISSÃO: OS OLHOS PINTADOS
   ===================================================================== */
C.missao('ser_olhos', {
  n: 'Os Olhos Pintados', tipo: 'secundaria', reg: 'sahrim', nv: 7, grupo: 'qualquer',
  desc: 'No Oásis dos Vazios, quem dormiu sob a luz de três vozes acordou com olhos de ouro pintados nas pálpebras. De noite, eles andam para o leste.',
  etapas: ['Descobrir por que o Oásis dos Vazios acordou de olhos pintados.', 'Achar em Mil Espelhos o eremita que contou os olhos.', 'Subir ao Púlpito de Vidro.', 'Voltar ao Oásis dos Vazios com o que foi visto lá em cima.']
});

C.acao('oasis_vazios', { t: 'Perguntar pelos que acordaram de olhos pintados', cena: 'ser_oasis', missao: 'ser_olhos', se: [{ nivel: 6 }, { ou: [{ missao: 'ser_olhos', estado: 'nova' }, { missao: 'ser_olhos', etapa: 0 }] }], ico: 'olho' });
C.cena('ser_oasis', {
  t: 'Os Olhos Pintados',
  nos: {
    ini: {
      txt: [
        'O Oásis dos Vazios é uma lagoa verde no meio do vidro, cercada de tamareiras e de gente que olha para longe. Moram aqui os que pagaram lembrança demais ao Império: sabem andar, comer e carregar água, e pouco mais.',
        'Mas hoje o oásis está acordado. Amarradas aos troncos das tamareiras, com cordas de couro, onze pessoas estão sentadas de olhos fechados. Sobre as pálpebras de cada uma alguém pintou olhos de ouro, perfeitos, com cílios e brilho de molhado. Os olhos pintados parecem seguir quem passa.',
        'Ibran do Poço, o guardião da água, vem ao encontro de vocês com um balde vazio na mão, como quem esqueceu de enchê-lo. — Três noites atrás passou uma luz que cantava. De manhã eles acordaram assim. De noite levantam e andam para o leste, cantando numa língua que ninguém ensinou. Amarramos para não perder ninguém. Ainda.'
      ],
      fx: [{ missao: 'ser_olhos', etapa: 0 }],
      op: [
        { t: 'Examinar as pálpebras pintadas', teste: { per: 'investigacao', cd: 14 }, ok: 'tinta', falha: 'tinta_mal' },
        { t: 'Perguntar se alguém no oásis escapou do ouro', ir: 'cego' },
        { t: 'Ouvir o que o conselho do oásis decidiu', ir: 'conselho' },
        { t: 'Ir embora', fim: true }
      ]
    },
    tinta: {
      txt: [
        'Não é tinta. É pó de ouro, fino como farinha, colado na pele por uma coisa que lembra resina de templo e cheira a pena queimada. Por baixo do ouro, os olhos de verdade se mexem depressa, de um lado para o outro, como os de quem sonha. Ou de quem vê alguma coisa muito longe.',
        'Os sacerdotes de Sahr pintam um olho aberto sobre cada pálpebra, com carvão, para que o deus os veja mesmo quando piscam. Isto não é carvão, e ninguém aqui pediu para ser visto. Num dos rostos alguém tentou raspar o ouro com uma faca. A pele saiu. O ouro, não.'
      ],
      fx: [{ flag: 'ser_tinta' }],
      op: [
        { t: 'Perguntar se alguém no oásis escapou do ouro', ir: 'cego' },
        { t: 'Ouvir o que o conselho decidiu', ir: 'conselho' }
      ]
    },
    tinta_mal: {
      txt: 'Quando {ator} encosta o polegar na pálpebra dourada, a mulher amarrada abre os olhos. Não os pintados: os de verdade, por baixo, brancos de tão abertos. Por um instante, {ator} vê o que ela vê: o oásis lá de cima, muito de cima, pequeno como uma moeda, e mil olhos em volta.',
      fx: [{ dano: '2d6', t: 'psi', em: 'ator' }, { flag: 'ser_tinta' }],
      op: [
        { t: 'Perguntar se alguém no oásis escapou do ouro', ir: 'cego' },
        { t: 'Ouvir o que o conselho decidiu', ir: 'conselho' }
      ]
    },
    cego: {
      txt: [
        'Só um homem do oásis acordou sem ouro nas pálpebras: Ezen, o carregador de água, cego desde criança. Ele ri quando vocês perguntam. — Não se pinta olho que não vê. A luz passou por cima de mim como se eu fosse uma pedra. Ouvi o canto, senti o calor, e ninguém me escolheu.',
        'Depois baixa a voz. — Tem um homem em Mil Espelhos, um eremita que os escrivães trouxeram do deserto. Dizem que viu essa luz de perto, há quarenta anos, e contou os olhos dela. Ficou louco de tanto contar. Se alguém sabe o que ela quer, é ele.'
      ],
      fx: [{ flag: 'ser_cego_falou' }, { missao: 'ser_olhos', etapa: 1 }],
      op: [
        { t: 'Ouvir o conselho do oásis antes de partir', se: { semFlag: 'ser_conselho' }, ir: 'conselho' },
        { t: 'Partir para Mil Espelhos', fim: true },
        { t: 'Deixar um odre cheio com Ezen e partir', fx: [{ rep: 'povo', v: 1 }], fim: true }
      ]
    },
    conselho: {
      txt: [
        'O conselho do oásis são três velhos sentados na sombra, que precisam de Ibran para lembrar o que decidiram. Ibran lembra por eles. — Amanhã à noite levamos os onze até a beira do vidro e deixamos lá, amarrados, de frente para o leste. Se a luz quiser, que leve. Se levar, talvez não volte para buscar o resto de nós.',
        'Uma das amarradas canta baixinho a palavra das três vozes. As outras dez respondem sem abrir a boca.'
      ],
      fx: [{ flag: 'ser_conselho' }],
      op: [
        { t: 'Convencer o conselho a não entregar ninguém', teste: { per: 'persuasao', cd: 15 }, ok: 'soltos', falha: 'entregues' },
        { t: 'Avisar Ibran do que acontece com quem amarrar gente no vidro', teste: { per: 'intimidacao', cd: 14 }, ok: 'soltos', falha: 'entregues' },
        { t: 'Não se meter: o oásis decide o que faz com os seus', fx: [{ trevas: 1, em: 'lider' }], ir: 'entregues' }
      ]
    },
    soltos: {
      txt: 'Ibran olha muito tempo para o balde vazio. — Então eles ficam. Amarrados de noite, mas ficam. Se a luz quiser buscar alguém, vai ter de descer até aqui e olhar para a gente.',
      fx: [{ flag: 'ser_soltos' }, { flag: 'ser_misericordia' }, { rep: 'povo', v: 1 }],
      op: [
        { t: 'Perguntar se alguém no oásis escapou do ouro', se: { semFlag: 'ser_cego_falou' }, ir: 'cego' },
        { t: 'Ajudar a apertar as cordas para a noite', fim: true },
        { t: 'Partir antes que escureça', fim: true }
      ]
    },
    entregues: {
      txt: [
        'Na noite seguinte, os onze são levados até onde a areia vira vidro e deixados ali, amarrados, de frente para o leste. Cantam o caminho todo.',
        'De manhã, as cordas estão no chão, cortadas por dentro, como se tivessem derretido. Não há pegadas. Há uma espiral larga de areia queimada que vai para o leste.'
      ],
      fx: [{ flag: 'ser_entregues' }],
      op: [
        { t: 'Perguntar se alguém no oásis escapou do ouro', se: { semFlag: 'ser_cego_falou' }, ir: 'cego' },
        { t: 'Seguir a espiral com os olhos até onde der', fim: true },
        { t: 'Cuspir na areia e ir embora', fim: true }
      ]
    }
  }
});

C.acao('mil_espelhos', { t: 'Procurar o eremita que contou os olhos', cena: 'ser_contador', missao: 'ser_olhos', se: { missao: 'ser_olhos', etapa: 1 }, ico: 'olho' });
C.cena('ser_contador', {
  t: 'O Homem que Contou os Olhos',
  nos: {
    ini: {
      txt: [
        'Na Cidade dos Mil Espelhos, os escrivães do tributo guardam num pátio fechado os que trazem lembranças difíceis de tirar. O pátio é limpo, tem uma fonte e uma porta só. Nas paredes brancas, do chão até onde um braço alcança, alguém desenhou olhos com carvão. Milhares. Todos abertos.',
        'No meio do pátio, sentado de pernas cruzadas, um velho de barba queimada conta em voz alta. — Novecentos e noventa e sete. Novecentos e noventa e oito. Novecentos e noventa e nove. — Para. Recomeça do um.',
        'A escrivã Amarante, de luvas de seda e caderno no colo, suspira. — Hadrim, o Contador. Morava sozinho no deserto havia quarenta anos. Tem uma lembrança que o Imperador quer, e ela não sai: fica presa nos números. Se vocês o fizerem falar, eu anoto. Se não, amanhã tentamos com agulha.'
      ],
      op: [
        { t: 'Sentar ao lado dele e contar junto', teste: { per: 'intuicao', cd: 15 }, ok: 'fala', falha: 'grita' },
        { t: 'Fechar os olhos dele com a mão', fx: [{ flag: 'ser_fechou_olhos' }], ir: 'fala' },
        { t: '[Clérigo] Rezar baixinho ao lado dele, sem pedir nada', se: { classe: 'clerigo' }, ir: 'fala' },
        { t: 'Deixar o velho contando e ir embora', fim: true }
      ]
    },
    grita: {
      txt: 'No número mil, Hadrim grita. Não de dor: de aviso. Os olhos de carvão das paredes parecem piscar todos ao mesmo tempo, e {ator} sente a cabeça encher de um canto que não é som.',
      fx: [{ dano: '2d6', t: 'psi', em: 'ator' }],
      op: [
        { t: 'Fechar os olhos dele com a mão', fx: [{ flag: 'ser_fechou_olhos' }], ir: 'fala' },
        { t: 'Esperar ele recomeçar do um e contar junto de novo, mais devagar', ir: 'fala' }
      ]
    },
    fala: {
      txt: [
        'Quando os olhos dele se fecham, os números param. Hadrim respira como quem sobe à tona depois de muito tempo. A voz que sai é outra, de homem moço. — Éramos sete. Ladrões de vidro. Subimos o Púlpito para raspar o ouro que diziam que escorria lá de cima.',
        '— Lá em cima tinha um ninho do tamanho de uma praça, e ele dormia nele. Dormia de olhos abertos. Todos. Mil, nos pescoços, nas cabeças, nas asas. Cortamos uma cabeça enquanto ele dormia. Antes do fim do hino ela tinha crescido de novo. Os olhos primeiro. Depois o resto.',
        '— Sefa, a mais nova, quebrou o lampião na cara da cabeça nova. Piche quente nos olhos. E cortamos de novo. Essa não voltou. Ficou no chão, de olhos pretos, cantando sozinha. — Ele aperta o braço de quem estiver mais perto. — Fogo ele conhece, fogo não fecha nada. Feche os olhos, depois corte. Os olhos é que lembram a forma.',
        '— As outras duas cabeças comeram os seis. Eu me deitei no meio dos ossos de olhos fechados e contei. Contei os olhos dele a noite inteira, de memória, para não abrir os meus. Mil. Menos os da cabeça de Sefa. Desde então eu conto.'
      ],
      fx: [{ flag: 'ser_regra' }, { missao: 'ser_olhos', etapa: 2 }, { descobre: 'ser_pulpito' }, { log: 'Hadrim, o Contador: as cabeças do que dorme no Púlpito de Vidro voltam a crescer, a menos que os olhos estejam fechados. Primeiro o piche nos olhos, depois o corte. Fogo não adianta.' }],
      op: [
        { t: 'Perguntar como se faz o piche que cega', se: { semFlag: 'ser_receita' }, fx: [{ flag: 'ser_receita' }, { item: 'ser_piche', q: 4 }], ir: 'receita' },
        { t: 'Perguntar o que a cabeça de Sefa canta', ir: 'canto' },
        { t: 'Decidir o que fazer com Hadrim', ir: 'destino' }
      ]
    },
    receita: {
      txt: [
        '— Piche de lacre, do que os escrivães usam nos frascos de lembrança, com vidro moído do deserto. Quente, enrolado em pano. Joga nos olhos e corta antes que ele chore o piche para fora. Ele chora depressa.',
        'Amarante, sem dizer nada, tira da sacola quatro bolas de piche de lacre e põe no chão diante de vocês. É a primeira coisa que ela dá de graça em muitos anos.'
      ],
      op: [
        { t: 'Perguntar o que a cabeça de Sefa canta', ir: 'canto' },
        { t: 'Decidir o que fazer com Hadrim', ir: 'destino' }
      ]
    },
    canto: {
      txt: '— A mesma palavra, três vezes. Os sacerdotes antigos chamavam de Triságio. — Hadrim sorri sem dentes. — Mas ela canta um verso que as outras não cantavam. Quando as quatro colunas caírem, o dono do canto desce para sentar. Eu não sei que colunas. Espero que vocês nunca saibam.',
      fx: [{ flag: 'ser_verso' }],
      op: [
        { t: 'Perguntar como se faz o piche que cega', se: { semFlag: 'ser_receita' }, fx: [{ flag: 'ser_receita' }, { item: 'ser_piche', q: 4 }], ir: 'receita' },
        { t: 'Decidir o que fazer com Hadrim', ir: 'destino' },
        { t: 'Repetir o verso em voz baixa, para não esquecer', ir: 'destino' }
      ]
    },
    destino: {
      txt: 'Amarante fecha o caderno. — Agora que ele fala, a lembrança sai. Amanhã eu tiro, com cuidado, e ele volta a ser um Vazio em paz. O Império paga bem por uma lembrança dessas. Ou vocês pagam a taxa dele e o levam para o Oásis dos Vazios, onde ninguém vai pedir nada. São cem peças.',
      op: [
        { t: 'Pagar a taxa e levar Hadrim ao Oásis dos Vazios', se: { ouro: 100 }, mostrar: 'custa 100 peças de ouro', fx: [{ ouro: -100 }, { flag: 'ser_hadrim_livre' }, { flag: 'ser_misericordia' }, { rep: 'povo', v: 1 }], ir: 'livre' },
        { t: 'Deixar que tirem a lembrança: ele vai ter paz', fx: [{ flag: 'ser_hadrim_esvaziado' }], ir: 'esvaziado' },
        { t: 'Vender à escrivã a lembrança de Hadrim', fx: [{ ouro: 150 }, { trevas: 1, em: 'lider' }, { flag: 'ser_hadrim_vendido' }], ir: 'esvaziado' }
      ]
    },
    livre: {
      txt: 'Hadrim sai do pátio de olhos fechados, de mão dada com quem pagou. Na porta, para e diz, sem abrir os olhos: — Mil. Menos os de Sefa. Menos os que vocês fecharem. — E não conta mais nada o caminho inteiro.',
      op: [
        { t: 'Levá-lo até o oásis sem pressa', fim: true },
        { t: 'Prometer a ele que vão fechar os olhos que faltam', fim: true }
      ]
    },
    esvaziado: {
      txt: 'No dia seguinte, Hadrim está sentado na fonte, molhando os pés, com o rosto liso de quem nunca viu nada. Os olhos de carvão continuam nas paredes. Amarante manda caiar o pátio. Ninguém mais sabe por que alguém desenhou aquilo.',
      op: [
        { t: 'Ir embora sem olhar as paredes', fim: true },
        { t: 'Desenhar um último olho, fechado, antes de caiarem', fim: true }
      ]
    }
  }
});

C.evento({ id: 'ser_ev_espirais', reg: 'sahrim', p: 2, se: [{ nivel: 6 }, { semFlag: 'ser_espirais' }], cena: 'ser_ev_espirais', uma: true });
C.cena('ser_ev_espirais', {
  t: 'Espirais Queimadas',
  nos: {
    ini: {
      txt: [
        'A estrada atravessa uma planície de areia lisa, e alguém desenhou nela com fogo. Espirais largas, de cem passos, uma depois da outra, com a areia derretida em vidro escuro, indo para o leste como pegadas de uma coisa que anda girando.',
        'No centro de cada espiral há um olho queimado no vidro. Aberto.'
      ],
      op: [
        { t: 'Seguir as espirais para o leste', fx: [{ descobre: 'ser_pulpito' }, { flag: 'ser_espirais' }], ir: 'segue' },
        { t: 'Desviar das espirais e seguir viagem', fx: [{ flag: 'ser_espirais' }], fim: true }
      ]
    },
    segue: {
      txt: 'As espirais levam até onde a terra sobe: uma mesa de vidro negro e dourado, alta como um campanário, que as caravanas chamam de Púlpito. Lá em cima, o céu parece mais claro do que devia, e uma nota só, comprida, desce com o vento.',
      op: [
        { t: 'Marcar o caminho e voltar outro dia', fim: true },
        { t: 'Ficar olhando para o alto até a vista doer', fim: true }
      ]
    }
  }
});

C.chegada('ser_pulpito', { cena: 'ser_pe_pulpito', se: [{ semFlag: 'ser_ninho' }, { semFlag: 'ser_desceu' }], uma: true });
C.cena('ser_pe_pulpito', {
  t: 'O Pé do Púlpito',
  nos: {
    ini: {
      txt: [
        'De perto, o Púlpito de Vidro é maior do que parece de longe, e mais quente. As paredes são lisas, negras com veios de ouro, e sobem até onde o pescoço dói. A areia em volta foi derretida em espirais, umas por cima das outras.',
        'Lá de cima vem uma nota só, comprida, de uma voz só. Não para nem para respirar.'
      ],
      op: [
        { t: 'Procurar por onde se sobe', fim: true },
        { t: 'Acampar longe da sombra da mesa', fim: true }
      ]
    }
  }
});

C.acao('ser_pulpito', { t: 'Subir o Púlpito de Vidro', cena: 'ser_subida', missao: 'ser_olhos', se: [{ semFlag: 'ser_ninho' }, { semFlag: 'ser_desceu' }], ico: 'porta' });
C.cena('ser_subida', {
  t: 'O Púlpito de Vidro',
  nos: {
    ini: {
      txt: [
        'A mesa de vidro não tem escada. Tem sulcos: marcas compridas de garra, fundas como valas, que alguém, muito tempo atrás, usou como degraus. O vidro é quente ao toque mesmo de noite.',
        'Quanto mais alto, mais clara fica a nota que vem lá de cima, e mais parece que ela sabe o nome de cada um de vocês.'
      ],
      fx: [{ missao: 'ser_olhos', etapa: 2 }],
      op: [
        { t: 'Subir pelos sulcos das garras', teste: { per: 'atletismo', cd: 15, quem: 'grupo' }, ok: 'topo', falha: 'topo_mal' },
        { t: 'Subir de olhos fechados, tateando, como Hadrim faria', se: { flag: 'ser_regra' }, teste: { sv: 'sab', cd: 14, quem: 'grupo' }, ok: 'topo', falha: 'topo_mal' },
        { t: 'Dar a volta na mesa e ir embora', fim: true }
      ]
    },
    topo_mal: {
      txt: 'O vidro corta. Mãos, joelhos, o rosto de quem escorrega. Vocês chegam ao topo deixando uma trilha vermelha nos sulcos dourados.',
      fx: [{ dano: '2d8', t: 'cort', em: 'todos' }],
      op: [
        { t: 'Seguir em frente sangrando', ir: 'topo' },
        { t: 'Enfaixar as mãos antes de seguir', ir: 'topo' }
      ]
    },
    topo: {
      txt: [
        'O topo é uma cratera rasa de vidro fundido, do tamanho da praça de uma capital. O chão está coberto de penas compridas como lanças, douradas, com a borda afiada. Nas paredes da cratera há olhos queimados no vidro. Centenas. Abertos.',
        'No meio, um ninho vazio. E, girando devagar sobre o ninho, sem tocar o chão, duas rodas de bronze em brasa, cada uma com outra dentro, com olhos em toda a volta do aro. Os olhos se viram para vocês ao mesmo tempo.'
      ],
      extra: [{ se: { flag: 'ser_entregues' }, txt: 'Na borda do ninho, em pé, estão os onze do Oásis dos Vazios. Os olhos de ouro continuam pintados nas pálpebras. Por baixo das pálpebras não há mais nada. Eles cantam.' }],
      op: [
        { t: 'Lutar contra as rodas', luta: { inim: [['ser_roda', 2]], ok: 'ninho', fuga: 'desce', titulo: 'As Rodas de Olhos' } },
        { t: 'Atravessar a cratera de olhos fechados, sem olhar para as rodas', teste: { sv: 'sab', cd: 15, quem: 'todos' }, ok: 'ninho', falha: 'rodas_viram', falhaFx: [{ dano: '2d6', t: 'psi' }] },
        { t: 'Descer antes que as rodas se mexam', ir: 'desce' }
      ]
    },
    rodas_viram: {
      txt: 'Alguém abre os olhos no meio do caminho. Basta um. As duas rodas param de girar no ar e depois giram para o lado de vocês.',
      op: [
        { t: 'Lutar', luta: { inim: [['ser_roda', 2]], ok: 'ninho', fuga: 'desce', titulo: 'As Rodas de Olhos' } },
        { t: 'Correr de volta para a borda', fx: [{ dano: '2d8', t: 'fogo', em: 'aleatorio' }], ir: 'desce' }
      ]
    },
    desce: {
      txt: 'Vocês descem pelos sulcos sem olhar para trás. As rodas não seguem: ficam girando sobre o ninho vazio, guardando o lugar de alguém.',
      op: [
        { t: 'Voltar outro dia, com mais piche', fim: true },
        { t: 'Contar os olhos das paredes enquanto descem, para não pensar', fim: true }
      ]
    },
    ninho: {
      txt: [
        'Sem as rodas, o silêncio do topo é enorme. A nota de uma voz só continua. Vem do ninho.',
        'No meio das penas, meio enterrada no vidro, há uma cabeça. É grande como uma carroça, dourada, com olhos por toda parte, e todos os olhos estão cobertos por uma crosta preta e velha de piche. A boca se mexe. Canta sozinha a mesma palavra, três vezes, numa voz só. Quarenta anos de canto.',
        'O ninho está vazio. O dono não está. Mas a cabeça de Sefa canta virada para o céu, e o céu, lá no alto, parece responder com uma luz pequena e dourada, muito longe.'
      ],
      extra: [{ se: { flag: 'ser_entregues' }, txt: 'Os onze do oásis continuam em pé na borda do ninho, cantando junto com a cabeça.' }],
      fx: [{ flag: 'ser_ninho' }, { missao: 'ser_olhos', etapa: 3 }],
      op: [
        { t: 'Ouvir o que a cabeça canta', ir: 'verso' },
        { t: 'Arrancar o piche de um dos olhos da cabeça', ir: 'piche' },
        { t: 'Esmagar a cabeça velha com o que tiverem', ir: 'esmaga' },
        { t: '[Os onze] Levar os do oásis para baixo', se: { flag: 'ser_entregues' }, ir: 'onze' }
      ]
    },
    verso: {
      txt: 'Entre uma palavra e outra, a cabeça canta um verso que não é do hino. — Quando as quatro colunas caírem, o dono do canto desce para sentar. — E de novo. E de novo.',
      fx: [{ flag: 'ser_verso' }],
      op: [
        { t: 'Esmagar a cabeça velha', ir: 'esmaga' },
        { t: 'Deixar a cabeça cantando e descer', ir: 'deixa' },
        { t: '[Os onze] Levar os do oásis para baixo', se: { flag: 'ser_entregues' }, ir: 'onze' }
      ]
    },
    piche: {
      txt: [
        'O piche velho sai em placas, como casca de ferida. Embaixo, o olho é amarelo, úmido, vivo. Ele gira, procura e acha {ator}. A nota para.',
        'Lá no alto, a luz pequena e dourada para também. Depois começa a crescer.'
      ],
      fx: [{ dano: '3d8', t: 'psi', em: 'ator' }, { flag: 'ser_visto' }],
      op: [
        { t: 'Cobrir o olho de novo com piche, depressa', se: { item: 'ser_piche' }, mostrar: 'precisa de Piche dos Cegos', fx: [{ tira: 'ser_piche' }], ir: 'cobre' },
        { t: 'Esmagar a cabeça antes que a luz chegue', ir: 'esmaga' },
        { t: 'Correr para a borda e descer', ir: 'foge' }
      ]
    },
    cobre: {
      txt: 'O piche novo cobre o olho. A nota volta, igual. Lá no alto, a luz para de crescer, hesita e vai embora para onde estava.',
      op: [
        { t: 'Esmagar a cabeça velha', ir: 'esmaga' },
        { t: 'Descer em silêncio', ir: 'deixa' }
      ]
    },
    foge: {
      txt: 'Vocês descem o Púlpito escorregando, sangrando, sem olhar para cima. A luz passa sobre a mesa de vidro uma vez, devagar, cantando em três vozes. Quando vocês chegam lá embaixo, ela já foi. A cabeça velha continua cantando no alto, agora com um olho aberto.',
      fx: [{ dano: '2d6', t: 'cort', em: 'todos' }],
      op: [
        { t: 'Seguir para o Oásis dos Vazios', fim: true },
        { t: 'Jurar que nunca mais vão falar disso', fim: true }
      ]
    },
    esmaga: {
      txt: [
        'Leva tempo. A cabeça não se defende: só canta, mais baixo a cada golpe, até a voz virar sopro e o sopro virar nada. O topo do Púlpito fica em silêncio pela primeira vez em quarenta anos.',
        'Lá no alto, muito longe, a luz dourada desce um pouco, como quem se inclina para ver. E sobe de novo.'
      ],
      fx: [{ flag: 'ser_cabeca_velha' }, { xp: 600 }],
      op: [
        { t: 'Pegar uma das penas douradas do ninho', fx: [{ item: 'ser_pena' }], fim: true },
        { t: 'Descer sem levar nada', fim: true }
      ]
    },
    deixa: {
      txt: 'Vocês deixam a cabeça cantando e descem. A nota de uma voz só acompanha a descida inteira, e depois a estrada, e depois os sonhos.',
      op: [
        { t: 'Pegar uma pena do ninho antes de ir', fx: [{ item: 'ser_pena' }], fim: true },
        { t: 'Voltar ao Oásis dos Vazios', fim: true }
      ]
    },
    onze: {
      txt: [
        'Os onze descem com vocês de mãos dadas, de olhos fechados, cantando até o pé do Púlpito. Lá embaixo param de cantar todos ao mesmo tempo, sentam na areia e não levantam mais. Morrem sorrindo, de olhos pintados, um depois do outro, antes de o sol nascer.',
        'Vocês os enterram de rosto para baixo, para que não vejam mais nada, nunca.'
      ],
      fx: [{ flag: 'ser_onze_enterrados' }, { flag: 'ser_misericordia' }],
      op: [
        { t: 'Rezar por eles, mesmo sem saber para quem', fim: true },
        { t: 'Ficar em silêncio ao lado das covas até o sol subir', fim: true }
      ]
    }
  }
});

C.acao('oasis_vazios', { t: 'Voltar ao conselho do oásis', cena: 'ser_volta', missao: 'ser_olhos', se: { missao: 'ser_olhos', etapa: 3 }, ico: 'fala' });
C.cena('ser_volta', {
  t: 'De Volta ao Oásis',
  nos: {
    ini: {
      txt: 'O Oásis dos Vazios recebe vocês com a mesma lagoa verde e as mesmas tamareiras. Ibran do Poço está na beira da água, enchendo o balde, desta vez.',
      extra: [
        { se: { flag: 'ser_soltos' }, txt: 'Os onze continuam no oásis. As cordas foram tiradas. O ouro das pálpebras ficou mais fraco, cor de palha, e de noite eles já não levantam. Dormem. Às vezes, dormindo, cantam.' },
        { se: [{ flag: 'ser_entregues' }, { flag: 'ser_onze_enterrados' }], txt: 'Ninguém pergunta pelos onze. Ibran olha para vocês e entende sem precisar perguntar. Põe o balde no chão e chora, sem barulho, como quem não lembra direito o motivo.' },
        { se: [{ flag: 'ser_entregues' }, { semFlag: 'ser_onze_enterrados' }], txt: 'Ninguém pergunta pelos onze. Ibran diz que de noite, às vezes, ainda se ouve o canto deles vindo do leste.' },
        { se: { flag: 'ser_cabeca_velha' }, txt: 'Na noite em que a cabeça velha parou de cantar, diz Ezen, todo mundo no oásis sonhou com silêncio.' },
        { se: { flag: 'ser_hadrim_livre' }, txt: 'Hadrim está sentado à sombra de uma tamareira, de olhos fechados, ensinando as crianças dos Vazios a jogar pedrinhas. Não conta mais nada.' }
      ],
      fx: [{ missao: 'ser_olhos', fim: 'concluida' }, { xp: 800 }, { ouro: 40 }],
      op: [
        { t: 'Contar a Ibran o verso das quatro colunas', se: { flag: 'ser_verso' }, fim: true },
        { t: 'Não contar nada do que viram lá em cima', fim: true },
        { t: 'Deixar com Ezen uma bola de piche, por garantia', se: { item: 'ser_piche' }, fx: [{ tira: 'ser_piche' }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Beber da lagoa e seguir viagem', fim: true }
      ]
    }
  }
});

/* =====================================================================
   A IGREJA DA LUZ TRIPLA: AS CONGREGAÇÕES (fé e sangue)
   Uma em cada cidade secreta (REINOS_BAIXO.sociedades.luz_tripla.congregacoes, em js/culturas_4.js), aberta por uma
   das entradas da cidade. Cada uma quebrada (a luta ou o despertar) marca ser_quebrada_<cidade>; as que ainda rezam
   dão ao Seraphim regeneração e resistência lendária na luta final (fe, em js/bestiario_3.js).
   ===================================================================== */
const SER_CONG = {
  antro: { reg: 'durnhal', local: 'minas_durn', nv: 6, n: 'a Mesa do Velho', cidade: 'o Antro',
    acao: 'Descer pela galeria velha dos trilhos, atrás das três notas',
    rumor: 'Nas Minas de Durn, depois da última lamparina dos condenados, há quem ouça três notas iguais subindo dos trilhos velhos. Dizem que lá embaixo uma mesa é posta toda sexta-feira, e que o vinho dela não é vinho.',
    desce: 'Depois da última lamparina dos condenados, a galeria velha dos trilhos desce mais do que qualquer mina devia descer, até o Antro: catacumbas de nichos cavados na pedra mole, um morto por nicho, e grutas abobadadas pintadas de estrelas.',
    rito: 'Debaixo da Feira do Pão Quente, numa gruta comprida, a Mesa do Velho está posta. Trinta fiéis sentados, de olhos abertos pintados de ouro sobre as pálpebras, cantam três notas iguais para uma lamparina dourada no fim da mesa. Chamam o pai de o Juiz das Três Bocas. Nas prateleiras, jarras de barro lacradas guardam o sangue das sextas.',
    vitima: 'Na cabeceira, amarrado à cadeira de honra, há um homem de barba grisalha com dois gravetos amarrados no pescoço por um barbante. Um Pesador afia a faca com cuidado de enfermeiro. — Ele vai ser amado — explica com doçura a mulher mais perto de vocês. — Hoje.',
    quebra: 'As jarras do sangue das sextas se partem no chão de pedra, e a lamparina dourada no fim da mesa apaga sozinha, como se alguém muito longe tivesse soprado.' },
  natrao: { reg: 'sahrim', local: 'tumulos_sal', nv: 7, n: 'o Olho de Ouro', cidade: 'Natrão',
    acao: 'Descer pelo corredor atrás do sarcófago raspado',
    rumor: 'Nos Túmulos de Sal, atrás do sarcófago de um rei que alguém raspou, há um corredor que desce. Os embalsamadores juram que lá embaixo um olho de ouro do tamanho de uma porta olha quem entra, e que a Testemunha pesa quem ele olha.',
    desce: 'Atrás do sarcófago raspado, o corredor desce em degraus de sal até Natrão, a cidade dos embalsamadores: ruas de túmulos-capela com portas falsas pintadas, e o cheiro doce de resina e de natrão em tudo.',
    rito: 'Na capela maior, os fiéis do Olho de Ouro rezam diante de um olho aberto do tamanho de uma porta, de folha de ouro, com uma luz dourada acesa atrás. Chamam o pai de a Testemunha. Cada um, ao passar, abre um corte pequeno na palma e encosta a mão no olho, e o ouro bebe.',
    vitima: 'No altar, deitada sobre uma cama de natrão como os mortos que eles preparam, está uma mulher viva, de olhos abertos de medo, apertando dois gravetos amarrados contra o peito. Ninguém tira os gravetos dela: dizem que a Testemunha gosta de pesar a fé dos outros.',
    quebra: 'O olho de ouro racha de cima a baixo, e a luz atrás dele se apaga com o som de uma vela que se afoga no próprio sebo.' },
  kundavar: { reg: 'aelvarin', local: 'bosque_enforcados', nv: 7, n: 'o Ninho', cidade: 'Kundavar',
    acao: 'Descer pelas raízes da árvore que abraçou o enforcado',
    rumor: 'No Bosque dos Enforcados há uma árvore que cresceu em volta de um enforcado, e pelas raízes dela se desce até Kundavar. Os anelados de lá contam baixinho que a capela da corte da Rainha guarda ovos de ouro, e que os ovos são chocados com sangue.',
    desce: 'Pelas raízes da árvore que abraçou o enforcado, a terra se abre em túneis de madeira viva até Kundavar, a cidade dos Anelados: palácios entalhados dentro de raízes ocas, que pingam seiva quente.',
    rito: 'A capela da corte da Rainha é um ninho: um bojo de raiz trançada e, no meio dele, sobre palha dourada, nove ovos de ouro do tamanho de um homem encolhido. Os fiéis do Ninho cantam três notas iguais e sangram sobre os ovos, um de cada vez, com uma faca de espinho. A casca bebe.',
    vitima: 'Pendurado de cabeça para baixo sobre o ovo maior, de pulsos atados, um homem moço repete baixinho, sem parar: a manhã vem, a manhã vem.',
    quebra: 'Os ovos de ouro rolam da palha e se quebram no chão de raiz. Dentro não há nada: só névoa vermelha, que sobe, procura o caminho do leste e se desfaz.' },
  catabase: { reg: 'mares_cinzentas', local: 'm2_harpias', nv: 8, n: 'o Coro das Cantoras', cidade: 'Catábase',
    acao: 'Entrar na caverna do alto do rochedo, de cera nos ouvidos',
    rumor: 'Os pescadores das Marés Cinzentas tapam os ouvidos com cera quando passam pelo Rochedo das Harpias: dizem que na caverna do alto as harpias cantam um hino de três vozes junto com gente, e que a gente canta melhor.',
    desce: 'Com cera nos ouvidos, vocês sobem até a caverna do alto do Rochedo das Harpias e de lá descem pelas grutas do mar até Catábase: salões de coral branco com bolsões de ar sob o teto e o mar batendo do outro lado das paredes.',
    rito: 'No salão mais fundo, o Coro das Cantoras canta: mulheres e homens de olhos pintados de ouro e, entre eles, as harpias, de asas fechadas como mantos, cantando a mesma palavra três vezes. Mesmo com a cera, o hino entra pelos dentes. No meio do salão há uma bacia de coral cheia de sangue que não coagula.',
    vitima: 'Na borda da bacia, ajoelhado, um velho pescador de mãos amarradas tem dois gravetos tatuados na palma. Quando o hino acabar, ele vai para dentro da bacia.',
    quebra: 'A bacia de coral racha, e o sangue escorre para o mar pelas frestas da parede. As harpias param de cantar no meio da palavra, confusas, e voam para fora pela boca da caverna.' },
  lanterna: { reg: 'ermo_branco', local: 'lago_hrimvald', nv: 8, n: 'os do Sol Errado', cidade: 'Lanterna Funda',
    acao: 'Descer pela borda norte do lago, onde os rostos olham para o outro lado',
    rumor: 'No Lago Congelado, na borda norte, os rostos presos no gelo olham para o outro lado. Quem desce por ali chega a Lanterna Funda, e os fantasmas do mercado dizem que, na Noite das Lanternas, alguém acende uma lanterna dourada no lugar da que fica apagada.',
    desce: 'Pela borda norte do lago, um caminho de gelo azul desce em zigue-zague até Lanterna Funda, o Mercado dos Fantasmas: ruas cavadas no gelo, pontes de nove voltas e lanternas de papel penduradas no frio.',
    rito: 'Numa praça de gelo, os do Sol Errado acenderam uma lanterna dourada, grande como uma casa, no lugar onde a lanterna da tradição fica sempre apagada. Dentro dela não arde óleo: arde sangue, e a luz que sai é bonita demais. Eles cantam três notas e a chamam de o Sol Errado, com amor.',
    vitima: 'Presa ao poste da lanterna, uma mulher de casaco de pele, de rosto já azul de frio e dois gravetos amarrados no gorro, espera a vez de virar óleo.',
    quebra: 'A lanterna dourada cai do poste e se apaga no gelo com um chiado comprido. Pela primeira vez em anos, a praça fica escura do jeito que a tradição manda.' },
  cova: { reg: 'brumafunda', local: 'cemiterio_velho', nv: 7, n: 'a Vigília Dourada', cidade: 'a Cova dos Mil Pregos',
    acao: 'Descer às catacumbas debaixo da Capela Afundada',
    rumor: 'No Campo dos Sem-Lápide, debaixo da Capela Afundada, há catacumbas que ninguém mapeou. Os Despregadores vendem lá embaixo o sangue dos mártires, e quem compra paga em ouro e vela a noite inteira, de olhos pintados.',
    desce: 'Debaixo da Capela Afundada, as catacumbas descem em galerias de turfa e osso, escoradas com tábuas de caixão, até a Cova dos Mil Pregos.',
    rito: 'Numa capela de ossos, a Vigília Dourada vela. Os fiéis, de olhos pintados, passam de mão em mão frascos comprados dos Despregadores: sangue dos mártires da Alva, guardado desde a última fogueira. Cada um bebe um gole diante de uma luz dourada no fundo da capela, e canta.',
    vitima: 'Num caixão aberto no centro, um homem vivo está deitado sobre pregos, de mãos fechadas sobre dois gravetos amarrados. Os Despregadores já combinaram o preço do sangue dele.',
    quebra: 'Os frascos se partem nos ossos do chão, e a luz dourada do fundo da capela se apaga. As velas comuns continuam acesas. Só elas.' },
  semdata: { reg: 'limiar', local: 'm2_ossario', nv: 9, n: 'o Primeiro Coro', cidade: 'Sem-Data',
    acao: 'Descer por baixo da colina de ossos arrumados',
    rumor: 'Debaixo do Ossário dos que Subiram, dizem, há uma cidade com panelas no fogo e ninguém dentro. No Poço Quente de lá canta a congregação-mãe de uma igreja que reza em todos os reinos, e a mulher que canta com três vozes sabe um nome que ninguém deve ouvir.',
    desce: 'Por baixo da colina de ossos arrumados, uma escada de pedra que nenhum povo sabe fazer desce até Sem-Data: ruas de casas com panelas no fogo e ninguém dentro, tudo de cabeça para baixo, e um calor que vem do fundo.',
    rito: 'No Poço Quente, o Primeiro Coro canta. Centenas de fiéis em roda, de olhos pintados, e no meio deles a Cantora de Três Vozes, uma mulher sem nome, terrivelmente bela, que canta com três vozes ao mesmo tempo. O sangue de todas as congregações do mundo chega aqui em fios de névoa vermelha, e a névoa gira sobre o poço como uma roda.',
    vitima: 'Ela vai dizer o nome. Vocês sentem nos dentes: o nome do pai, o que ela só diz aqui, sobe pela garganta dela como uma bolha num caldeirão. Na beira do poço, de joelhos, uma fila de fiéis espera a vez de dar o sangue inteiro, sorrindo.',
    quebra: 'O nome não chega a sair. A Cantora engasga na primeira sílaba, a névoa vermelha sobre o poço se desfaz, e os fios que vinham de longe, de todas as cidades, ficam soltos no ar e caem como linha cortada.',
    inim: [['ser_pesador', 1], ['ser_pintado', 2], ['ser_roda', 1]],
    luta: 'Da névoa vermelha sobre o poço, uma roda de olhos gira até ficar de bronze e em brasa.' }
};
const SER_CONG_FLAGS = Object.keys(SER_CONG).map(c => 'ser_quebrada_' + c);

function serCongregacao(cid, d) {
  const flag = 'ser_quebrada_' + cid, id = 'ser_cong_' + cid;
  const luta = { inim: d.inim || [['ser_pintado', 3], ['ser_pesador', 1]], ok: 'quebrada', fuga: 'fora', derrota: 'presos', titulo: d.n.charAt(0).toUpperCase() + d.n.slice(1) };
  const quebrou = [{ flag }, { log: `A congregação ${d.n}, da Igreja da Luz Tripla, em ${d.cidade}, foi quebrada. Uma a menos rezando para o Grande Rei.` }];
  const soltar = [
    { t: 'Soltar quem ia ser sangrado e levá-lo para cima', fx: [{ rep: 'povo', v: 1 }], fim: true },
    { t: 'Ficar até o fim da noite com os que acordaram', fim: true }
  ];
  C.rumor({ reg: d.reg, txt: d.rumor, se: [{ nivel: d.nv - 1 }, { semFlag: flag }] });
  C.acao(d.local, { t: d.acao, cena: id, se: [{ nivel: d.nv }, { semFlag: flag }], ico: 'olho' });
  C.cena(id, {
    t: luta.titulo,
    nos: {
      ini: {
        txt: [d.desce, d.rito, d.vitima],
        op: [
          { t: 'Interromper o rito antes do sangue', luta },
          { t: 'Chamar o pai deles pelo nome que só os que acordaram usam: o Falso Profeta', teste: { per: 'religiao', cd: 16, quem: 'escolher' }, ok: 'despertos', falha: 'furia' },
          { t: 'Voltar pelo mesmo caminho sem ser visto', fim: true }
        ]
      },
      furia: {
        txt: [`O hino para no meio. As cabeças viram para vocês ao mesmo tempo, e os olhos de ouro pintados nas pálpebras parecem abrir. — Herege — diz alguém, sem raiva, com pena. — Ele vai pesar você também.`, d.luta || 'Os Pesadores largam as facas do rito e pegam as outras.'],
        op: [
          { t: 'Lutar', luta },
          { t: 'Correr de volta para a entrada', ir: 'fora' }
        ]
      },
      despertos: {
        txt: [
          '{ator} diz o nome em voz alta, o nome que só os que acordaram usam: o Falso Profeta. E diz por quê. Diz do que é feita a luz dourada, e o que ela come.',
          'Nem todos acreditam. Mas uma mulher da primeira fila para de cantar, esfrega as pálpebras com a manga até o ouro sair e olha para a luz com os olhos de verdade. — O Falso Profeta — repete. Outro repete. Os Pesadores fogem pelas galerias com as facas e o sangue, e a luz dourada fica sozinha, sem ninguém para alimentá-la, e se apaga.'
        ],
        fx: quebrou.concat([{ xp: 700 }]),
        op: soltar
      },
      quebrada: {
        txt: [d.quebra, 'Os fiéis que sobram fogem chorando, sem entender, como quem acorda no meio de um sonho bom. Longe, muito longe, parece que um hino perde uma voz.'],
        fx: quebrou.concat([{ xp: 500 }]),
        op: [
          soltar[0],
          { t: 'Derramar na terra o sangue que sobrou', fim: true }
        ]
      },
      fora: {
        txt: 'Vocês voltam pela entrada às pressas. Atrás, o hino recomeça, um pouco mais alto, como quem comemora.',
        op: [
          { t: 'Voltar outro dia', fim: true },
          { t: 'Seguir viagem sem olhar para trás', fim: true }
        ]
      },
      presos: {
        txt: [
          'Vocês acordam do lado de fora, na entrada, ao amanhecer, sem as bolsas de dinheiro e com olhos de ouro pintados sobre as pálpebras. Ninguém fez mais nada. Não precisava: lá embaixo, acham que vocês já são da luz.',
          'O ouro sai com água e areia, devagar. A congregação continua lá, rezando.'
        ],
        fx: [{ ouro: -30 }, { log: `A congregação ${d.n}, em ${d.cidade}, derrubou o grupo e o deixou na entrada, de olhos pintados.` }],
        op: [
          { t: 'Lavar o ouro das pálpebras e voltar outro dia', fim: true },
          { t: 'Ir embora e não voltar', fim: true }
        ]
      }
    }
  });
}
for (const [cid, d] of Object.entries(SER_CONG)) serCongregacao(cid, d);

/* a Igreja em toda parte: o que se ouve antes de achar as congregações */
C.rumor({ reg: '*', txt: 'Há uma igreja que reza em todos os reinos e em nenhum: a da Luz Tripla. Os fiéis pintam olhos abertos nas pálpebras, cantam três notas iguais e respondem a quem pergunta: "Ele vê." E pesa, e cura. Chamam o deus deles de o Grande Rei, ou de o Anjo de Luz, e dizem que o sangue dado a ele é amor.', se: { nivel: 6 } });
C.rumor({ reg: '*', txt: 'Os que saíram da Igreja da Luz Tripla não falam do Grande Rei. Quando falam, chamam de outro nome, baixinho: o Falso Profeta. Dizem que cada congregação desfeita é um fio a menos segurando alguma coisa muito grande lá embaixo.', se: { nivel: 7 } });

/* =====================================================================
   O FIM DO CAMINHO DA DESTRUIÇÃO: QUANDO OS QUATRO CAEM
   ===================================================================== */
C.missao('ser_queda', {
  n: 'O Que Desceu', tipo: 'principal', reg: 'sahrim', nv: 10, grupo: 'qualquer',
  desc: 'Os quatro Pilares caíram. Uma luz de três vozes subiu do fundo do mundo e pousou no Púlpito de Vidro, em Sahrim, e desta vez não foi embora.',
  etapas: ['Ir ao Púlpito de Vidro, onde a luz pousou.', 'Enfrentar o que está sentado no Púlpito.']
});

C.gatilho({ id: 'ser_g_queda', se: [{ pilaresCaidos: 4 }, { semFlag: 'ser_desceu' }], cena: 'ser_queda', uma: true });
C.cena('ser_queda', {
  t: 'A Noite em que o Céu Desceu',
  nos: {
    ini: {
      txt: [
        'Quando o último dos quatro cai, o mundo não faz barulho. Faz silêncio. Por um instante, em toda Vaelmor, ninguém respira: nem os vivos, nem os mortos que andam, nem os que esperam nas covas.',
        'Depois o chão se mexe, uma vez, como as costas de um bicho grande que se vira no sono. Do lado do centro do mundo o céu fica dourado demais, e o dourado não vem de cima: vem de baixo, de dentro da terra, como luz por baixo de uma porta. Sobe cantando em três vozes a mesma palavra, três vezes. Em todas as cidades do mundo o hino é ouvido ao mesmo tempo. Em todas as cidades do mundo, de manhã, há gente de olhos pintados de ouro.',
        'A luz atravessa o céu para o leste e pousa no deserto de vidro, no alto de uma mesa negra que as caravanas chamam de Púlpito. E fica. Pela primeira vez, ela não vai embora.'
      ],
      extra: [
        { se: { flag: 'ser_verso' }, txt: 'Vocês lembram do verso da cabeça velha: quando as quatro colunas caírem, o dono do canto desce para sentar. As colunas caíram. Vocês sabem quem derrubou.' },
        { se: { flag: 'ser_heroi_pintado' }, txt: 'As pálpebras de quem olhou para a luz na estrada, há tanto tempo, voltam a arder.' },
        /* a Guia (js/guia_arco.js): a revelação dela vem logo depois desta cena */
        { se: [{ flag: 'guia_conhecida' }, { semFlag: 'guia_partiu' }], txt: 'Só uma pessoa não olha para o céu dourado: a Guia. Ela olha para a própria lanterna, que treme como nunca tremeu, e sorri.' }
      ],
      fx: [{ flag: 'ser_desceu' }, { descobre: 'ser_pulpito' }, { missao: 'ser_queda', etapa: 0 }, { log: 'Os quatro Pilares caíram. Uma luz de três vozes desceu sobre o Púlpito de Vidro, em Sahrim, e não foi embora.' }],
      op: [
        { t: 'Partir para o leste, para o Púlpito de Vidro', fim: true },
        { t: 'Fechar os olhos e esperar o hino acabar', fim: true },
        { t: '[Hadrim] Contar até mil, como o Contador ensinou', se: { flag: 'ser_regra' }, fim: true }
      ]
    }
  }
});

C.chegada('ser_pulpito', { cena: 'ser_trono', se: [{ flag: 'ser_desceu' }, { semFlag: 'ser_trono_visto' }], uma: true });
C.acao('ser_pulpito', { t: 'Subir ao encontro do que desceu', cena: 'ser_trono', missao: 'ser_queda', se: [{ flag: 'ser_desceu' }, { semFlag: 'ser_fim' }], ico: 'coroa' });
C.cena('ser_trono', {
  t: 'O Púlpito',
  nos: {
    ini: {
      txt: [
        'O Púlpito de Vidro não é mais negro. Brilha por dentro, dourado, como uma lamparina enorme, e a luz que sai dele faz as sombras apontarem para cima. As espirais da areia em volta foram queimadas de novo, frescas, ainda quentes.',
        'Lá de cima desce o hino. Três vozes. Agora dá para ouvir as palavras, e elas são lindas, e vocês preferiam não ter ouvido. Pelos sulcos das garras, de joelhos, sobem fiéis da Igreja da Luz Tripla, de olhos pintados, chorando de alegria: o Grande Rei desceu, o Anjo de Luz está entre eles.'
      ],
      extra: [
        { se: SER_CONG_FLAGS.map(f => ({ semFlag: f })), txt: 'De todos os lados do mundo, de debaixo das cidades, chega o mesmo hino de três notas, e com ele chegam fios de névoa vermelha que sobem o Púlpito e entram na luz. Em cada congregação da Igreja da Luz Tripla, alguém dá sangue agora, por amor. Enquanto houver fé e sangue, ele se refaz.' },
        { se: [{ ou: SER_CONG_FLAGS.map(f => ({ flag: f })) }, { ou: SER_CONG_FLAGS.map(f => ({ semFlag: f })) }], txt: 'Alguns fios de névoa vermelha ainda sobem o Púlpito, vindos das congregações da Igreja da Luz Tripla que continuam rezando. Menos do que seriam. Cada um é uma ferida que se fecha nele.' },
        { se: SER_CONG_FLAGS.map(f => ({ flag: f })), txt: 'Nenhum fio de névoa vermelha sobe o Púlpito. As sete congregações da Igreja da Luz Tripla foram quebradas, e o hino lá em cima soa fino, de uma solidão que dá quase pena. Não há fé nem sangue que o segurem: o que está sentado lá em cima é mortal.' },
        { se: [{ ou: [{ flag: 'ser_hadrim_esvaziado' }, { flag: 'ser_hadrim_vendido' }] }, { semFlag: 'ser_hadrim_visto' }], txt: 'Entre os fiéis que sobem de joelhos, vocês reconhecem um velho de barba queimada: Hadrim, o Contador. Não conta mais. Tem olhos de ouro pintados sobre as pálpebras e sorri como quem chegou em casa.' },
        { se: { flag: 'ser_misericordia' }, txt: 'No pé da mesa esperam figuras de olhos fechados, com as pálpebras pintadas de ouro: gente que a luz levou ao longo dos anos e que voltou para ficar ao lado de quem a tratou como gente. Não dizem nada. Viram os rostos cegos para o alto, todos juntos.' },
        { se: { flag: 'ser_regra' }, txt: 'As palavras de Hadrim voltam: feche os olhos, depois corte. Os olhos é que lembram a forma.' },
        /* a Guia (js/guia_arco.js), conforme o que o grupo decidiu sobre ela na revelação */
        { se: [{ flag: 'guia_revelada' }, { semFlag: 'guia_partiu' }], txt: 'A Guia sobe com vocês até o primeiro sulco e para. Ergue a lanterna para o alto do Púlpito, e a sombra dela, enorme, se deita escada acima, na frente de vocês. — Lá está ele — diz. — Ainda cantando para si mesmo.' },
        { se: { flag: 'guia_partiu' }, txt: 'Lá embaixo, longe, na beira do deserto de vidro, uma luz pequena de lanterna espera, parada. Ela veio ver.' }
      ],
      op: [
        { t: 'Subir', ir: 'topo' },
        { t: '[Hadrim] Chamar Hadrim pelo nome e lembrar a ele o que contou', se: [{ ou: [{ flag: 'ser_hadrim_esvaziado' }, { flag: 'ser_hadrim_vendido' }] }, { semFlag: 'ser_hadrim_visto' }], teste: { per: 'persuasao', cd: 15, quem: 'escolher' }, ok: 'hadrim_acorda', falha: 'hadrim_canta' },
        { t: 'Descansar uma noite ao pé do Púlpito antes de subir', descanso: 'longo' },
        { t: 'Fazer piche de lacre com a resina e o vidro do pé da mesa, como Hadrim ensinou', se: [{ flag: 'ser_regra' }, { semFlag: 'ser_piche_final' }], fx: [{ flag: 'ser_piche_final' }, { item: 'ser_piche', q: 4 }], ir: 'ini' },
        { t: 'Ir embora, por enquanto', fim: true }
      ]
    },
    hadrim_acorda: {
      txt: 'Hadrim para no meio do sulco. {ator} diz os números para ele, devagar, do um ao mil, e no mil o velho chora. — O Falso Profeta — diz, como quem cospe uma espinha. — Ele me esvaziou e depois me encheu dele. — Esfrega o ouro das pálpebras com areia até sangrar e desce o Púlpito de olhos fechados, contando de novo, baixinho, para não esquecer.',
      fx: [{ flag: 'ser_hadrim_visto' }, { flag: 'ser_hadrim_acordou' }],
      op: [
        { t: 'Subir', ir: 'topo' },
        { t: 'Ficar mais um pouco ao pé do Púlpito', ir: 'ini' }
      ]
    },
    hadrim_canta: {
      txt: 'Hadrim olha para {ator} com os olhos pintados e sorri, com pena. — Ele vê você também — diz, e canta as três notas na cara de quem o chamou. O canto entra pelos ouvidos como areia quente. Hadrim continua subindo, feliz.',
      fx: [{ flag: 'ser_hadrim_visto' }, { dano: '2d6', t: 'psi', em: 'ator' }],
      op: [
        { t: 'Subir atrás dele', ir: 'topo' },
        { t: 'Ficar mais um pouco ao pé do Púlpito', ir: 'ini' }
      ]
    },
    topo: {
      txt: [
        'Lá em cima, o ninho virou um trono. Não foi feito: cresceu, de vidro, de ouro e de penas fundidas, do tamanho de uma catedral sem paredes. Sentado nele está o dono do canto.',
        'Seis asas, rasgadas. Duas cobrem o rosto, ou o que antes era um rosto. Duas cobrem os pés. Duas se abrem para os lados até onde a vista não vai. Do corpo de escamas douradas sobem três pescoços longos, cobertos de olhos abertos, e cada pescoço termina numa cabeça: uma canta, uma olha, uma mastiga. Sobre o pescoço do meio há uma coroa torta, grande demais para qualquer cabeça, de um verde que não é de ouro: de perto, parece feita de terraços, um em cima do outro, com telhados pequenos.',
        'As caudas se desenrolam pelo vidro em gavinhas espiraladas, e é delas que vêm as espirais queimadas no deserto. Ele não se levanta. Não precisa. As três cabeças viram para vocês ao mesmo tempo, e o hino para no meio da terceira palavra.'
      ],
      fx: [{ missao: 'ser_queda', etapa: 1 }, { flag: 'ser_trono_visto' }],
      op: [
        { t: 'Perguntar quem ele é', ir: 'quem' },
        ...SER_OP_LUTA('Atacar antes que ele fale'),
        { t: 'Fechar os olhos e não olhar para ele', teste: { sv: 'sab', cd: 17, quem: 'todos' }, ok: 'olhos_fechados', falha: 'olhou', falhaFx: [{ dano: '3d6', t: 'psi' }] }
      ]
    },
    quem: {
      txt: [
        'A Que Canta responde, as outras duas fazem o coro, e a voz é a coisa mais bonita que vocês já ouviram. — Eu sou o Grande Rei. Os que me amam me chamam de Anjo de Luz. Não sou um: sou três mensageiros numa luz só. A Voz que Anuncia — e A Que Canta se inclina. O Olho que Pesa — e A Que Vê se inclina. A Boca que Cura — e A Que Devora se inclina, mastigando.',
        '— Eu cantava antes de existir chão, diante da Luz, com seis asas para ficar perto dela sem me queimar. Quando este mundo nasceu sem chão, eu me enrolei debaixo dele e fui o chão, por amor. Quatro reis fizeram pacto comigo, cada um achando que falava com outra coisa: uma montanha, um espelho, uma raiz, o fundo do mar. O que vocês chamavam de atrocidade era o amor deles subindo até mim.',
        '— Os deuses dos templos são meus filhos. Vieram caindo na minha direção, um céu de cada vez, a cada coluna que vocês derrubaram. Obrigado. Ajoelhem, e eu sou o chão de vocês também, e ninguém mais paga preço a ninguém. Só a mim, e eu cobro pouco: um pouco de sangue, de boa vontade, e os olhos. — A Que Vê se inclina, e os mil olhos dela se enchem de cada um de vocês, pesando. — Ou não ajoelhem. Eu gosto das duas coisas.'
      ],
      extra: [{ se: { trevas: 6 }, txt: 'A Que Devora fareja o ar devagar, na direção de um de vocês. — Esse aí já é meu faz tempo — diz, com a boca de dentro.' }],
      op: [
        ...SER_OP_LUTA('Recusar e lutar'),
        { t: 'Ajoelhar', ir: 'ajoelha' },
        { t: 'Fechar os olhos e não responder', teste: { sv: 'sab', cd: 17, quem: 'todos' }, ok: 'olhos_fechados', falha: 'olhou', falhaFx: [{ dano: '3d6', t: 'psi' }] }
      ]
    },
    olhos_fechados: {
      txt: 'Vocês fecham os olhos todos ao mesmo tempo, e o trono some. Fica só o hino e o calor no rosto. — Assim não vale — diz A Que Vê, e pela primeira vez a voz dela parece pequena. Os mil olhos não acham por onde entrar.',
      fx: [{ flag: 'ser_olhos_fechados' }],
      op: [
        ...SER_OP_LUTA('Lutar de olhos fechados até o primeiro golpe'),
        { t: 'Abrir os olhos e perguntar quem ele é', ir: 'quem' }
      ]
    },
    olhou: {
      txt: 'Alguém abre os olhos. Basta um. A Que Vê entra por ele como água por uma fresta, e quem olhou sente a própria alma ser lida do fim para o começo.',
      op: [
        ...SER_OP_LUTA('Lutar'),
        { t: 'Perguntar quem ele é, já que ele está lendo mesmo', ir: 'quem' }
      ]
    },
    ajoelha: {
      txt: [
        'O vidro é quente sob os joelhos. As três cabeças descem devagar até ficarem da altura de vocês, e o hino recomeça, baixinho, como uma canção de ninar.',
        '— Assim — diz A Que Canta. — Agora fechem os olhos. Eu pinto outros por cima.'
      ],
      op: [
        ...SER_OP_LUTA('Levantar e lutar'),
        { t: 'Ficar de joelhos e fechar os olhos', fx: [{ trevas: 3, em: 'todos' }, { flag: 'ser_ajoelhados' }], ir: 'foge_joelhos' }
      ]
    },
    recua: {
      txt: 'Vocês descem o Púlpito aos tropeços, arrastando os feridos. Ele não persegue. Lá de cima o hino recomeça na palavra onde tinha parado: ele tem tempo, e sabe que vocês voltam.',
      op: [
        { t: 'Descansar e voltar', fim: true },
        { t: 'Olhar para o alto e prometer que voltam', fim: true }
      ]
    },
    /* as três saídas da luta (vencer, cair, ajoelhar) levam ao Retorno, em js/juizo_2.js: ele volta na mesma hora */
    vencido: {
      txt: [
        'As três cabeças batem no vidro ao mesmo tempo, e o trono racha de cima a baixo com um som de sino partido. O Seraphim não morre. Coisas como ele não morrem: caem.',
        'E ele começa a cair. Mas, de muito longe, de todos os lados ao mesmo tempo, alguma coisa começa a subir até ele.'
      ],
      fx: [{ flag: 'ser_venceu' }, { flag: 'ser_fim' }, { xp: 3000 }],
      op: [
        { t: 'Olhar para ele enquanto cai', cena: 'jz_retorno' },
        { t: 'Segurar a mão de quem está ao lado', cena: 'jz_retorno' }
      ]
    },
    caidos: {
      txt: [
        'Vocês estão no chão do trono, e o mundo é vidro quente e sangue. A Que Devora abre a boca sobre o último que ainda respira. E para.',
        'Não por piedade. As três cabeças se erguem ao mesmo tempo e farejam o ar, viradas para longe, para o resto do mundo, como cães que ouvem o dono chamar. Vocês já não são o prato. Há um prato maior.'
      ],
      fx: [{ flag: 'ser_caiu_lutando' }, { flag: 'ser_fim' }, { xp: 1500 }],
      op: [
        { t: 'Levantar a cabeça do vidro', ir: 'foge_caidos' },
        { t: 'Ficar deitado e olhar para o alto', ir: 'foge_caidos' }
      ]
    },
    foge_caidos: {
      txt: [
        'Ele não foge. Não precisa. Solta vocês no vidro como quem solta um osso roído e abre as seis asas para os lados, até onde a vista não vai.',
        'Lá embaixo, em todos os reinos ao mesmo tempo, alguma coisa responde.'
      ],
      op: [
        { t: 'Levantar os olhos', cena: 'jz_retorno' },
        { t: 'Procurar a mão de alguém no vidro', cena: 'jz_retorno' }
      ]
    },
    foge_joelhos: {
      txt: [
        'Vocês estão de joelhos e de olhos fechados, e a canção de ninar das três vozes não para. Uma coisa fria e macia passa sobre as pálpebras de cada um, devagar, com cuidado de bordadeira: ele pinta.',
        'Depois a canção muda de tom. Ele já não canta para vocês. Canta para longe, para o mundo inteiro, e o mundo inteiro, lá embaixo, responde.'
      ],
      /* quem se ajoelhou diante dele no fim leva a marca para o Juízo (js/juizo.js) */
      fx: [{ flag: 'ser_fim' }, { dom: 'jz_dobrado', em: 'todos' }],
      op: [
        { t: 'Abrir os olhos', cena: 'jz_retorno' },
        { t: 'Não ter coragem de abrir', cena: 'jz_retorno' }
      ]
    }
  }
});

/* =====================================================================
   EPÍLOGO: O MUNDO VELHO ACABA, O MUNDO NOVO SE REVELA
   Vem depois do Retorno, da Trombeta, do Leão e do Juízo (js/juizo_2.js). O texto é montado na hora por
   JUIZO_FIM (quem passou para a direita, os céus dos reinos, os mártires); sem ele, vale o texto fixo.
   A cruz, a hoste e os arcanjos aparecem no Leão (jz_leao.cordeiro), só no fim.
   ===================================================================== */
const SER_EPI = (k, fixo) => { try { if (typeof JUIZO_FIM === 'undefined' || !JUIZO.temJogo()) return fixo; const r = JUIZO_FIM.txt[k](); return r && r.length ? r : fixo; } catch (e) { return fixo; } };
C.cena('ser_epilogo', {
  t: 'Céu Novo e Terra Nova',
  get fundo() { return typeof JUIZO !== 'undefined' ? JUIZO.fundo('ser_epilogo') : null; },
  nos: {
    ini: {
      pintura: 'sexto_selo', retratos: [{ monstro: 'ser_canta' }],
      get txt() {
        return SER_EPI('fim.ini', [
          'As estrelas de Vaelmor caem, uma depois da outra, como fruta madura, e os céus dos reinos acabam um por um.',
          'Depois o sol se apaga, como uma lamparina quando alguém aperta o pavio com cuidado. O Leão olha para o escuro um tempo e diz: — Está feito.'
        ]);
      },
      op: [
        { t: 'Olhar para a frente', ir: 'luz' },
        { t: 'Chorar pelo mundo velho, uma vez só', ir: 'luz' }
      ]
    },
    luz: {
      pintura: 'planicies', retratos: [{ monstro: 'ser_canta' }],
      get txt() {
        return SER_EPI('fim.luz', [
          'Há um céu novo e uma terra nova. Ali não há morte, nem luto, nem choro, nem dor, e o Leão enxuga dos olhos de cada um a última lágrima. — Olhem — diz ele. — Faço novas todas as coisas.',
          'Na relva, um leão se deita ao lado de um cordeiro, e o cordeiro dorme.'
        ]);
      },
      extra: [
        { se: [{ flag: 'jz_passou_algum' }, { flag: 'ser_misericordia' }], txt: 'Os de olhos pintados que voltaram para lutar ao lado de vocês chegam de olhos abertos, sem ouro nenhum, e se sentam na grama como quem chega de uma viagem comprida.' },
        { se: [{ flag: 'jz_passou_algum' }, { ou: [{ flag: 'ser_hadrim_livre' }, { flag: 'ser_hadrim_acordou' }] }], txt: 'Hadrim, o Contador, deita de costas na grama e conta as estrelas do céu novo. Elas não acabam, e ele ri, porque não precisa terminar.' },
        { se: [{ flag: 'jz_passou_algum' }, { flag: 'ser_cabeca_velha' }], txt: 'Sefa, a mais nova dos ladrões de vidro, a do lampião, conta para quem quiser ouvir que a cabeça velha do Púlpito foi a primeira coisa do mundo antigo a se calar. Conta rindo.' }
      ],
      op: [
        { t: 'Entrar no mundo novo', se: { flag: 'jz_passou_algum' }, fx: SER_FIM, fim: true },
        { t: 'Correr até os que chegaram antes', se: { flag: 'jz_passou_algum' }, fx: SER_FIM, fim: true },
        { t: 'Olhar a luz de longe até ela sumir', se: { flag: 'jz_passou_nenhum' }, fx: SER_FIM, fim: true },
        { t: 'Fechar os olhos', fx: SER_FIM, fim: true },
        { t: 'Ficar em silêncio', fx: SER_FIM, fim: true }
      ]
    }
  }
});

/* O final deste caminho, aberto pelo efeito { final: 'ser_final_triunfo' } (SER_FIM, no topo). Os epílogos de cada
   herói (o juízo) e dos que o grupo conheceu entram pela FINAL.epilogos de js/juizo.js, só neste final. */
C.final('ser_final_triunfo', {
  t: 'O Triunfo',
  txt: [
    'O mundo velho acabou no dia em que o céu se rasgou. Não acabou em fogo nem em silêncio: acabou como acaba uma noite, quando a luz chega e ninguém precisa mais acender lamparina.',
    'O Seraphim caiu no Púlpito e voltou na mesma hora, como sempre voltava, porque comia o mal dos homens, e os homens nunca deixaram de dar. Tiveram tempo, mil manhãs de tempo, para se arrepender e mudar, e não mudaram; ele engordou do que eles fizeram e do que deixaram fazer. Ia dar o golpe que faria do mundo a sua mesa para sempre. Então o céu se rasgou de ponta a ponta, a trombeta soou para tudo o que existe, os mortos se levantaram, e o Leão desceu. O dragão, a antiga serpente, caiu no fogo que não se apaga e não voltou mais.',
    'Não há mais Pilares, nem os céus que se apoiavam neles, nem o que ficava por baixo. Não há mais pacto, nem tributo, nem dízimo, nem marca a brasa. Ninguém paga com atrocidade o chão que pisa, porque o chão agora tem dono, e o dono não cobra em sangue alheio: pagou com o próprio. O Leão é também o Cordeiro, e as feridas ficaram nele como a assinatura de quem pagou.',
    'Todo ser passou diante do Leão, e cada um foi para onde o próprio rosto apontava. Os que não perderam a fé, que lutaram até o fim e não se dobraram ao Seraphim nem aos seus falsos profetas, passaram para o mundo novo, onde não há morte, nem dor, nem angústia, e onde toda lágrima foi enxugada dos olhos deles. Os outros desviaram o rosto e foram para a sombra, e ninguém os empurrou.',
    'Começa o que não acaba. A história de Vaelmor, a dos Pilares e dos deuses velhos, termina aqui.'
  ],
  extra: [
    { se: { flag: 'jz_passou_todos' }, txt: 'Ninguém do grupo desviou o rosto. Do lado de lá, vocês ainda andam juntos, e a estrada já não cansa.' },
    { se: [{ flag: 'jz_passou_algum' }, { flag: 'jz_desviou_algum' }], txt: 'Nem todos do grupo atravessaram. Do lado de lá, os que passaram não esquecem os que ficaram na sombra, e é a única coisa, no mundo novo, que eles não entendem.' },
    { se: { flag: 'jz_passou_nenhum' }, txt: 'Nenhum de vocês atravessou. A crônica de vocês termina na sombra comprida, à esquerda do Leão, de onde ainda se via a luz.' },
    { se: SER_CONG_FLAGS.map(f => ({ flag: f })), txt: 'Quem quebrou as sete congregações antes da subida nunca contou vantagem. Dizia só que, no fim, quem venceu foi o Leão, e que eles só tinham tirado da mesa do dragão o que puderam.' },
    { se: { flag: 'ser_venceu' }, txt: 'Os que venceram o Seraphim no alto do Púlpito sabem melhor do que ninguém quanto aquela vitória durou: uma hora. Contam isso sem vergonha. A vitória que ficou foi outra.' },
    { se: { flag: 'ser_caiu_lutando' }, txt: 'Os que caíram lutando no alto do Púlpito foram levantados pela mesma pata que derrubou o dragão. Ninguém precisou vencer. Bastou não ajoelhar.' },
    { se: { flag: 'ser_ajoelhados' }, txt: 'Os joelhos que se dobraram diante do Seraphim, no fim, ficaram dobrados. Do lado de lá ninguém conta essa história; do lado de cá, ninguém precisa.' },
    { se: [{ flag: 'jz_passou_algum' }, { flag: 'ser_misericordia' }], txt: 'Os de olhos pintados que voltaram para lutar ao lado de vocês passaram para o mundo novo de olhos abertos. Ficou só um costume, que as mães ensinam aos filhos de lá: dormir de mãos dadas, não por medo, mas porque é bom.' },
    { se: { flag: 'ser_cabeca_velha' }, txt: 'A cabeça velha do Púlpito, a que cantou sozinha por quarenta anos, foi a primeira coisa do mundo antigo a se calar. Sefa, a moça do lampião, conta essa parte rindo.' },
    { se: { ou: [{ flag: 'ser_hadrim_livre' }, { flag: 'ser_hadrim_acordou' }] }, txt: 'Hadrim, o Contador, conta agora outras coisas: os dias desde a manhã. A conta não para, e ele não se importa.' }
  ]
});
