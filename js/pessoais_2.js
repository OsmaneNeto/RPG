/* Crônicas de Vaelmor — missões pessoais dos vínculos (parte 2: dívida). */
'use strict';
C.arquivo('pessoais');

/* ==================== DÍVIDA: "Devo minha vida a uma desconhecida que nunca mais vi." ==================== */

C.missao('p_divida', {
  n: 'A Dívida de Sal', tipo: 'pessoal', vinculo: 'divida', reg: 'brumafunda', nv: 2, grupo: 'qualquer',
  desc: 'Encontrar a mulher sem nome que salvou a vida do herói e pagar o que se deve, do jeito que ela cobrar.',
  etapas: [
    'No Porto dos Ossos, procurar na estalagem O Gancho e a Costela quem conheça a marca do anzol de osso.',
    'Ir ao Acampamento Rubro, na Planície Rubra, e perguntar pela Pescadora no mercado de meninos (nível 4).',
    'Ir sem companhia à Vila da Forca Alta, em Durnhal, antes da sexta-feira de enforcamentos (nível 6).',
    'Pegar um barco no Porto dos Ossos até a Ilha do Farol, nas Marés Cinzentas, e esperar a lua nova na praia das pedras (nível 8).'
  ]
});

C.pnj('p_crispim', { n: 'Crispim Tarrafa', desc: 'Marujo velho do Porto dos Ossos. Vende o que sabe por um quentão e o que não sabe por dois.' });
C.pnj('p_garra', { n: 'Mestre Garra', desc: 'Compra gente para os remos das galés no Porto dos Ossos. Pequeno, limpo e de luvas.' });
C.pnj('p_cravo', { n: 'Sargento Vilmar Cravo', desc: 'Vende meninos de doze anos aos dois lados da guerra, conforme quem paga melhor na semana.' });
C.pnj('p_pescadora', { n: 'A Pescadora', desc: 'Velha da Ilha do Farol que tira gente da água sem perguntar o nome. Tem uma cicatriz em forma de anzol na mão.' });

C.item('p_anzol_tres', { n: 'Anzol de Três Riscos', k: 'acessorio', vantPer: ['atletismo'], sv: 1, magico: 1, $: 0, desc: 'O primeiro anzol de osso da Pescadora. Vantagem em Atletismo e +1 nas salvaguardas.' });
C.efeito('p_folego_emprestado', { n: 'Fôlego Emprestado', d: 'Imune a afogar; +1 em salvaguardas de Constituição.', imuCond: ['afogando'], svAtr: { con: 1 } });

C.acao('porto_ossos', { t: 'Procurar a marca do anzol na estalagem', cena: 'p_divida_1', vinculo: 'divida', se: { pessoal: 0, nivel: 2 }, ico: 'olho' });
C.acao('acampamento_rubro', { t: 'Perguntar pela mulher do anzol no mercado de meninos', cena: 'p_divida_2', vinculo: 'divida', se: { pessoal: 1, nivel: 4 }, ico: 'fala' });
C.acao('forca_alta', { t: 'Ver os condenados de sexta-feira', cena: 'p_divida_3', vinculo: 'divida', se: { pessoal: 2, nivel: 6 }, solo: true, ico: 'caveira' });
C.acao('ilha_farol', { t: 'Esperar a lua nova na praia das pedras furadas', cena: 'p_divida_4', vinculo: 'divida', se: { pessoal: 3, nivel: 8 }, ico: 'mao' });
C.rumor({ reg: 'brumafunda', txt: 'No Gancho e a Costela, no Porto dos Ossos, tem um pilar com um anzol entalhado. Dizem que é marca de gente que tira gente da água.' });

C.cena('p_divida_1', {
  t: 'O Anzol no Pilar',
  nos: {
    ini: {
      txt: [
        'Do dia, {dono} lembra pouco. Água, ou fumaça, ou as duas coisas. Mãos frias puxando pela roupa. Uma voz rouca dizendo "respira, respira, desgraça". Depois nada, só o anzol de osso que ficou na palma da mão, de ponta quebrada, com três riscos no cabo. Nunca soube o nome dela.',
        'No Gancho e a Costela, a estalagem do Porto dos Ossos, o mesmo anzol está entalhado num dos pilares de osso de baleia que seguram o teto. Três riscos no cabo. A marca é velha, gasta de mãos que passaram por ela.',
        'Um marujo velho de nariz roxo, Crispim Tarrafa, vê {dono} parad{dono.o} diante do pilar e ri sem dentes. — Marca dos Anzóis. Gente que tira gente da água. Ou tirava. Faz tempo que não aparece anzol novo.'
      ],
      extra: [{ se: { grupo: [2, 6] }, txt: 'Os companheiros de {dono} veem a mão ir sozinha até o bolso onde o anzol fica guardado.' }],
      fx: [{ missao: 'p_divida', etapa: 0 }],
      op: [
        { t: 'Pagar um quentão a Crispim e perguntar pela mulher do anzol', fx: [{ ouro: -0.2 }], ir: 'crispim' },
        { t: 'Mostrar o anzol de osso a ele, sem dizer nada', ir: 'crispim' },
        { t: '[Marujo das Marés] Falar com ele na gíria do cais', se: { antecedente: 'marujo' }, fx: [{ rep: 'povo', v: 1 }], ir: 'crispim' },
        { t: 'Deixar o pilar em paz, por enquanto', fim: true }
      ]
    },
    crispim: {
      txt: [
        '— A Pescadora — diz Crispim, e a voz muda. — Ninguém sabia o nome. Ela tirava gente do mar, das jaulas do cais, de casa pegando fogo. Tirava sem perguntar nome. Dizia que nome pesa, e quem salva não pode carregar peso.',
        '— A última vez que vi, ela foi atrás dos meninos do Garra. Mestre Garra compra gente para os remos das galés: devedor, órfão, bêbado que dormiu na rua errada. Ela roubou três meninos da leva dele e sumiu. Garra jurou que ia vender ela também. — Ele aponta o cais com o queixo. — Tem leva saindo hoje. O armazém de telhado de costela, no fim do píer.'
      ],
      op: [
        { t: 'Ir direto ao armazém de Garra', ir: 'armazem' },
        { t: 'Desconfiar do velho antes de sair', teste: { per: 'intuicao', cd: 12 }, ok: 'armazem', falha: 'armazem', okFx: [{ flag: 'p_divida_avisado' }] }
      ]
    },
    armazem: {
      txt: [
        'O armazém de telhado de costela cheira a breu, mijo e medo. Lá dentro, uma jaula de varas de ferro do tamanho de um quarto. Sentadas no chão molhado, sete pessoas: dois homens com marca de devedor na testa, uma velha, uma mulher de braço na tipoia e três rapazes que ainda não têm idade para barba.',
        'Mestre Garra é um homem pequeno e limpo, de luvas de couro, que confere a leva numa lista. Quatro capangas jogam dados em cima de um barril. — Fechado para visita — diz Garra, sem levantar os olhos. — A não ser que seja para comprar. Ou para vender.'
      ],
      extra: [{ se: { flag: 'p_divida_avisado' }, txt: 'Crispim saiu da estalagem logo depois, a passo rápido, para o lado do píer, com cara de quem vai vender um recado. Mas foi pelo caminho comprido. Quando ele chegar, já vai ser tarde.' }],
      op: [
        { t: 'Atacar Garra e os capangas', luta: { inim: [['bandido', 4], ['capitao_bandido', 1]], ok: 'jaula' } },
        { t: 'Rodear o armazém e abrir a jaula pelos fundos', teste: { per: 'furtividade', cd: 13, quem: 'grupo' }, ok: 'jaula', falha: 'briga' },
        { t: 'Comprar uma pessoa da leva (5 po)', se: { ouro: 5 }, mostrar: 'Falta dinheiro para comprar alguém.', fx: [{ ouro: -5 }], ir: 'comprado' },
        { t: 'Surpreender Garra antes que o recado de Crispim chegue', se: { flag: 'p_divida_avisado' }, ir: 'garra' }
      ]
    },
    briga: {
      txt: 'Uma tábua solta range. Os dados param no meio do barril. Quatro cabeças viram ao mesmo tempo, e Garra dá um passo para trás, para longe da briga, como quem já viu muitas.',
      op: [
        { t: 'Lutar no meio dos barris', luta: { inim: [['bandido', 4], ['capitao_bandido', 1]], ok: 'jaula' } },
        { t: 'Correr para a jaula e arrebentar o cadeado no meio da confusão', teste: { per: 'atletismo', cd: 13 }, ok: 'jaula', falha: 'jaula', falhaFx: [{ dano: '2d6', t: 'cort', em: 'ator' }] }
      ]
    },
    comprado: {
      txt: [
        'Garra conta as moedas duas vezes e abre a jaula só o bastante para uma pessoa passar. A velha já está de pé: viu o anzol na mão de {dono}. — Eu — diz. — Me leva, que eu sei dela.',
        'Na saída, um dos rapazes segura a grade e não pede nada. Só olha. De madrugada, a leva embarca.',
        'Lá fora, a velha conta: chama-se Dorotéia, e a Pescadora a tirou daquela mesma jaula, anos atrás. — Depois Garra pegou ela. Vendeu para um sargento do Acampamento Rubro, na Planície, que estava atrás de quem roubasse os meninos da leva dele. Faz um inverno. Se ela ainda respira, é lá que sabem.'
      ],
      op: [
        { t: 'Ir embora com Dorotéia', ir: 'final' },
        { t: 'Voltar e soltar os outros à força', luta: { inim: [['bandido', 4], ['capitao_bandido', 1]], ok: 'jaula' } }
      ]
    },
    jaula: {
      txt: [
        'A jaula se abre. Os presos saem sem acreditar, devagar, com medo de que a porta seja outra jaula. A velha é a última. Ela segura o pulso de {dono}, vê o anzol e aperta.',
        '— Ela me tirou daqui uma vez — diz. Chama-se Dorotéia. — Depois Garra pegou ela. Vendeu para um sargento do Acampamento Rubro, na Planície, que estava atrás de quem roubasse os meninos da leva dele. Faz um inverno. Se ela ainda respira, é lá que sabem.'
      ],
      fx: [{ rep: 'povo', v: 1 }],
      op: [
        { t: 'Encurralar Garra antes que ele fuja', ir: 'garra' },
        { t: 'Levar os presos para longe do píer e deixar Garra para lá', ir: 'final' }
      ]
    },
    garra: {
      txt: [
        'Garra está encurralado contra os barris, sem as luvas, as mãos pequenas e brancas levantadas. — Sabe quanto vale uma leva dessas? — pergunta, com curiosidade sincera. — Amanhã eu compro outra. O porto inteiro vive disso. Os ossos do cais não são só de baleia.',
        '— A velha do anzol? Vendi, sim. Para Vilmar Cravo, do Acampamento Rubro. Ele queria quem roubava a mercadoria dele. Eu queria o mesmo. — Ele dá de ombros. — Foi um bom negócio para os dois.'
      ],
      op: [
        { t: 'Matar Garra ali mesmo', fx: [{ trevas: 1, em: 'dono' }, { flag: 'p_divida_garra_morto' }], ir: 'final' },
        { t: 'Prender Garra na própria jaula e deixar o porto decidir', fx: [{ flag: 'p_divida_garra_jaula' }], ir: 'final' },
        { t: 'Deixar Garra ir, com o aviso de que você volta', fx: [{ rep: 'povo', v: -1 }], ir: 'final' }
      ]
    },
    final: {
      txt: [
        'No fim do píer, a maré sobe sobre os ossos do cais. {dono} aperta o anzol até a ponta quebrada marcar a palma. Uma mulher sem nome, que tirava gente da água sem perguntar nada, foi vendida por causa de três meninos.',
        'O Acampamento Rubro fica na Planície Rubra, onde a guerra nunca para. Alguém precisa ir buscá-la.'
      ],
      extra: [
        { se: { flag: 'p_divida_garra_morto' }, txt: 'Garra ficou entre os barris, de olhos abertos. Até o amanhecer, os capangas dele já terão outro patrão.' },
        { se: { flag: 'p_divida_garra_jaula' }, txt: 'De manhã, a jaula de Garra está vazia e o cadeado, aberto. O porto decidiu. Ninguém sabe para que lado.' }
      ],
      fx: [{ pessoal: 1 }, { missao: 'p_divida', etapa: 1 }, { xp: 200 }, { log: '{dono} soube que a Pescadora foi vendida a Vilmar Cravo, do Acampamento Rubro.' }],
      op: [
        { t: 'Seguir para a Planície Rubra', fim: true },
        { t: 'Entalhar um anzol novo no pilar da estalagem', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Beber um quentão por ela antes de partir', fx: [{ ouro: -0.2 }, { cura: '1d4', em: 'dono' }], fim: true }
      ]
    }
  }
});

C.cena('p_divida_2', {
  t: 'Meninos de Doze Anos',
  nos: {
    ini: {
      txt: [
        'O Acampamento Rubro vende de tudo, e o que vende mais depressa fica num cercado de cordas perto da tenda do pagador: meninos. Doze, treze anos, magros, descalços, cada um com uma lança mais alta que ele. Um sargento de bigode encerado bate numa tábua com uma vara e grita os preços. Vinte pratas o menino. Trinta se já matou alguém.',
        'O sargento se chama Vilmar Cravo, e a leva dele é famosa: abastece os dois lados da guerra, conforme quem paga melhor na semana.',
        'No cercado, um dos meninos olha para a mão de {dono} e arregala os olhos. Está olhando para o anzol.'
      ],
      extra: [{ se: { grupo: [2, 6] }, txt: 'Alguém do grupo de {dono} fecha os punhos. Ninguém em volta repara: aqui, isso é paisagem.' }],
      op: [
        { t: 'Ir até o menino que reconheceu o anzol', ir: 'ilo' },
        { t: 'Perguntar ao sargento pela mulher que roubava meninos', ir: 'cravo' },
        { t: '[Soldado de Durnhal] Falar com Cravo de patente para patente', se: { antecedente: 'soldado' }, fx: [{ flag: 'p_divida_patente' }], ir: 'cravo' }
      ]
    },
    ilo: {
      txt: [
        'O menino se chama Ilo. Tem doze anos, uma cicatriz no lábio e a voz rouca de quem gritou muito. — Ela me tirou daqui no outro inverno — diz depressa, de olho no sargento. — Pagou com moeda falsa. Cravo descobriu e pegou a gente na estrada. Me vendeu de novo. A ela, entregou para os de Ferro.',
        '— Disseram que contrabando de desertor dá forca. Levaram ela para a Vila da Forca Alta, em Durnhal. Lá enforcam às sextas, com feira. — Ele engole em seco. — Me leva junto. Eu sei o caminho.'
      ],
      op: [
        { t: 'Comprar Ilo do sargento (2 po)', se: { ouro: 2 }, mostrar: 'Falta dinheiro para comprar o menino.', fx: [{ ouro: -2 }, { flag: 'p_divida_ilo' }], ir: 'final' },
        { t: 'Arrancar Ilo do cercado à força', luta: { inim: [['bandido', 4], ['capitao_bandido', 1]], ok: 'soltos' } },
        { t: 'Dizer a Ilo que não pode levar ninguém', fx: [{ flag: 'p_divida_ilo_ficou' }], ir: 'final' },
        { t: '[Ladino ou Contrabandista] Tirar Ilo pelo fundo do cercado', se: { ou: [{ classe: 'ladino' }, { antecedente: 'contrabandista' }] }, teste: { per: 'furtividade', cd: 14 }, ok: 'final', falha: 'cravo', okFx: [{ flag: 'p_divida_ilo' }], falhaFx: [{ dano: '1d6', t: 'cont', em: 'ator' }] }
      ]
    },
    cravo: {
      txt: [
        'Cravo enrola a ponta do bigode. — A velha do anzol? Me custou uma leva inteira e um saco de moeda falsa. Entreguei aos de Ferro, que pagam bem por contrabandista de desertor. Forca Alta, sexta-feira. Se correr, ainda pega a feira.',
        'Ele ri e bate a vara na tábua. — E então? Vai comprar ou vai olhar? Olhar também se paga.'
      ],
      extra: [{ se: { flag: 'p_divida_patente' }, txt: 'A insígnia faz efeito: Cravo endireita as costas e baixa o preço de tudo pela metade, como se isso fosse gentileza.' }],
      op: [
        { t: 'Pagar a taxa de olhar e procurar o menino do anzol', fx: [{ ouro: -0.5 }], ir: 'ilo' },
        { t: 'Quebrar o nariz de Cravo na frente da leva dele', luta: { inim: [['bandido', 4], ['capitao_bandido', 1]], ok: 'soltos' } },
        { t: 'Comprar todos os meninos do cercado (25 po)', se: { ouro: 25 }, mostrar: 'Falta ouro para comprar a leva inteira.', fx: [{ ouro: -25 }, { flag: 'p_divida_comprou_todos' }], ir: 'soltos' }
      ]
    },
    soltos: {
      txt: [
        'As cordas do cercado caem. Os meninos não correm logo: esperam ordem, porque é o que sabem fazer. Quando entendem, se espalham pelo acampamento como pardais. Alguns vão ser pegos de novo antes de anoitecer. Alguns, não.',
        'Ilo fica. Segura a lança como quem segura um cajado e não sai do lado de {dono}.'
      ],
      extra: [{ se: { flag: 'p_divida_comprou_todos' }, txt: 'Cravo conta o dinheiro de olho nos meninos que somem. — Semana que vem eles estão de volta — diz. — Menino sem dono é menino de quem pegar primeiro.' }],
      fx: [{ flag: 'p_divida_ilo' }, { rep: 'povo', v: 1 }],
      op: [
        { t: 'Sair do acampamento antes que os guardas cheguem', ir: 'final' },
        { t: 'Gritar para os meninos irem para o sul, longe da guerra', ir: 'final' }
      ]
    },
    final: {
      txt: [
        '{dono} sai do Acampamento Rubro com o nome de um lugar na cabeça: Vila da Forca Alta. Sexta-feira. A mulher que tirava gente da água vai ser pendurada no ar.',
        'Na estrada, um mascate que vem de Durnhal dá um conselho sem que ninguém peça: na feira da Forca Alta, forasteiro sozinho passa sem chamar atenção. Grupo armado, não. Os juramentados contam as espadas antes de contar as pessoas.'
      ],
      extra: [
        { se: { flag: 'p_divida_ilo' }, txt: 'Ilo vai junto até a encruzilhada da estrada. Depois diz que fica numa aldeia de lavradores onde ninguém compra menino. {dono} não sabe se essa aldeia existe. Ilo também não.' },
        { se: { flag: 'p_divida_ilo_ficou' }, txt: 'Atrás, a vara de Cravo bate na tábua. Ilo não chora. Na semana seguinte, a leva dele segue para a linha de frente.' }
      ],
      fx: [{ pessoal: 2 }, { missao: 'p_divida', etapa: 2 }, { xp: 400 }, { log: 'A Pescadora vai ser enforcada na Vila da Forca Alta, numa sexta-feira.' }],
      op: [
        { t: 'Partir para Durnhal', fim: true },
        { t: 'Dar a Ilo o que sobrar de comida', se: { flag: 'p_divida_ilo' }, fx: [{ tira: 'racao', q: 2 }], fim: true },
        { t: 'Cuspir na tábua de preços de Cravo ao passar', fx: [{ rep: 'povo', v: 1 }], fim: true }
      ]
    }
  }
});

C.cena('p_divida_3', {
  t: 'Sexta-feira na Forca Alta',
  nos: {
    ini: {
      txt: [
        'A Vila da Forca Alta está em festa. Barracas de quentão e linguiça, um realejo desafinado, crianças nos ombros dos pais para ver melhor. No meio da praça, a forca mais alta do império, de madeira preta, com degraus que rangem só de olhar. Amanhã é sexta.',
        'Ao pé da forca, numa gaiola de ferro pendurada num poste, está uma velha de pele queimada de sol e braços finos e duros como corda molhada. Na mão esquerda, uma cicatriz em forma de anzol. Ela dorme. Ou finge.',
        'Você chega perto sozinh{dono.o}. Ninguém repara: em Durnhal, olhar os condenados é passeio de domingo.'
      ],
      op: [
        { t: 'Chamá-la pelo único nome que você tem: Pescadora', ir: 'conversa' },
        { t: 'Mostrar o anzol de osso pela grade', ir: 'conversa' },
        { t: 'Estudar a gaiola, os guardas e a troca de turno antes de falar', teste: { per: 'investigacao', cd: 14 }, ok: 'conversa', falha: 'conversa', okFx: [{ flag: 'p_divida_estudou' }] }
      ]
    },
    conversa: {
      txt: [
        'Ela abre um olho e olha o anzol por muito tempo. — Não lembro de você — diz, por fim, sem pedir desculpa. — Tirei muita gente da água. Não guardo rosto. Guardar rosto pesa, e quem carrega peso afunda.',
        '— Se veio me tirar daqui, não tire. — Ela aponta com o queixo uma padaria de janelas fechadas do outro lado da praça. — Me pegaram na casa dos Rocha. O padeiro, a mulher dele e o neto de nove anos. A lei de Ferro diz que quem abriga responde pelo abrigado. Se eu sumir, amanhã quem sobe aqueles degraus são eles.',
        '— Eu já vivi muito. Eles, não. — Ela fecha o olho de novo. — Se quer pagar alguma coisa, me arranja um gole de quentão. Faz frio nessa gaiola.'
      ],
      op: [
        { t: 'Dar quentão a ela e ficar até a noite', fx: [{ ouro: -0.1 }], ir: 'noite' },
        { t: 'Dizer que não veio até aqui para assistir', ir: 'noite' },
        { t: 'Atravessar a praça e bater na porta dos Rocha', ir: 'rocha' }
      ]
    },
    rocha: {
      txt: [
        'O padeiro, Anselmo Rocha, abre a porta só uma fresta. Atrás dele, a mulher segura o neto pelos ombros. Os dois têm o Juramento de Ferro marcado no peito, como todo mundo aqui. — Ela bateu na nossa porta com febre — diz ele. — A gente abriu. Foi só isso. Alguém da rua contou. Aqui alguém sempre conta.',
        'O menino olha para você do jeito que criança olha para estranho: querendo saber se é perigo. É.'
      ],
      op: [
        { t: 'Prometer que ninguém daquela casa vai subir na forca', fx: [{ flag: 'p_divida_prometeu' }], ir: 'noite' },
        { t: 'Ir embora sem prometer nada', ir: 'noite' }
      ]
    },
    noite: {
      txt: [
        'A festa acaba tarde. Os guardas da gaiola são dois juramentados que trocam de turno à meia-noite e bebem o quentão que sobra das barracas. A chave fica com o carrasco, que dorme na casa ao lado da forca com a janela aberta.',
        'A velha não dorme. Você sabe porque ela canta, baixinho, uma cantiga de pescador, dessas de puxar rede.'
      ],
      extra: [
        { se: { flag: 'p_divida_estudou' }, txt: 'Você já sabe: na troca de turno há um minuto inteiro em que ninguém olha para a gaiola.' },
        { se: { flag: 'p_divida_prometeu' }, txt: 'Na padaria, uma vela continua acesa. Alguém lá dentro também não dorme.' }
      ],
      op: [
        { t: 'Abrir a gaiola e levar a Pescadora embora', teste: { per: 'prestidigitacao', cd: 15 }, ok: 'fuga', falha: 'guardas' },
        { t: 'Forjar um salvo-conduto e tirar da vila a velha e os Rocha, todos', teste: { per: 'enganacao', cd: 17 }, ok: 'todos', falha: 'guardas' },
        { t: 'Respeitar o pedido dela e esperar a sexta', ir: 'forca' },
        { t: 'Aproveitar o minuto da troca de turno', se: { flag: 'p_divida_estudou' }, ir: 'fuga' }
      ]
    },
    guardas: {
      txt: 'O cadeado estala alto demais. Um dos juramentados vira com o quentão ainda na mão, e o outro já está de espada fora, com o Juramento brilhando vermelho por baixo da camisa aberta.',
      op: [
        { t: 'Lutar com os guardas no pé da forca', luta: { inim: [['juramentado', 2]], ok: 'fuga', fuga: 'forca' } },
        { t: 'Sumir no escuro antes que vejam seu rosto', ir: 'forca' }
      ]
    },
    fuga: {
      txt: [
        'A Pescadora sai da gaiola como quem desce de um barco: firme, sem pressa. Para na beira da praça e olha a padaria de janelas fechadas. — Você sabe o que fez — diz. Não é pergunta.',
        'Ao amanhecer, quando acharem a gaiola vazia, os juramentados vão bater na porta dos Rocha. Você não vai estar lá para ver. Ela também não. Mas os dois vão saber, cada um por sua conta, pelo resto da vida.',
        'Na estrada, ela fala mais do que falou em anos. Nasceu na Ilha do Farol, nas Marés Cinzentas. Teve uma filha. Na lua nova em que a filha fez sete anos, amarraram a menina numa pedra furada e jogaram no mar. Desde então ela tira gente da água, e toda lua nova que pode volta à ilha e mergulha atrás da pedra. — Nunca cheguei a tempo — diz. — A próxima é daqui a pouco.'
      ],
      fx: [{ trevas: 1, em: 'dono' }, { flag: 'p_divida_viva' }],
      op: [
        { t: 'Seguir com ela para o sul', ir: 'farol' },
        { t: 'Voltar uma última vez para olhar a padaria', fx: [{ cond: 'amedrontado', em: 'dono' }], ir: 'farol' }
      ]
    },
    todos: {
      txt: [
        'O papel tem o selo certo, a letra certa e uma assinatura que só existe naquela noite. Os Rocha saem da vila numa carroça de farinha antes do galo, com o salvo-conduto no bolso e o menino dormindo nos sacos. A Pescadora vai com eles até a estrada e depois desce para o sul com você.',
        'Na estrada, ela fala mais do que falou em anos. Nasceu na Ilha do Farol, nas Marés Cinzentas. Teve uma filha. Na lua nova em que a filha fez sete anos, amarraram a menina numa pedra furada e jogaram no mar. Desde então ela tira gente da água, e toda lua nova que pode volta à ilha e mergulha atrás da pedra. — Nunca cheguei a tempo — diz. — A próxima é daqui a pouco.'
      ],
      fx: [{ flag: 'p_divida_viva' }, { rep: 'povo', v: 1 }, { rep: 'ferro', v: -1 }],
      op: [
        { t: 'Seguir com ela para o sul', ir: 'farol' },
        { t: 'Rasgar o salvo-conduto que sobrou e jogar no rio', ir: 'farol' }
      ]
    },
    forca: {
      txt: [
        'Na sexta, a praça enche. Os Rocha estão na primeira fila, porque é obrigatório para quem abrigou. O menino segura a mão do avô.',
        'A Pescadora sobe os degraus sozinha, sem empurrão. Lá em cima procura alguém na multidão e encontra você. Não sorri. Faz só um gesto pequeno com a mão da cicatriz: o gesto de quem joga um anzol.',
        'O alçapão abre. O corpo dança um pouco e para. A feira aplaude. E uma hora depois, quando o carrasco sobe para cortar a corda, ela abre os olhos.',
        'Aqui nada que morre fica morto, e o carrasco conta com isso: amarra os pés do corpo, joga numa carroça junto com outros dois que também se mexem e anuncia que segue para as Minas de Durn ao meio-dia. — Morto trabalha melhor que vivo — diz a quem quiser ouvir. — Não come.'
      ],
      op: [
        { t: 'Comprar o corpo dela do carrasco (5 po)', se: { ouro: 5 }, mostrar: 'Falta dinheiro para comprar o corpo.', fx: [{ ouro: -5 }, { flag: 'p_divida_morta' }], ir: 'corpo' },
        { t: 'Roubar a carroça na estrada das minas', teste: { per: 'furtividade', cd: 14 }, ok: 'corpo', falha: 'corpo', okFx: [{ flag: 'p_divida_morta' }], falhaFx: [{ flag: 'p_divida_morta' }, { dano: '2d8', t: 'cort', em: 'dono' }] },
        { t: 'Deixar que ela siga para as minas', fx: [{ flag: 'p_divida_minas' }], ir: 'farol' }
      ]
    },
    corpo: {
      txt: [
        'O corpo dela não tenta morder ninguém. Anda quando você anda e para quando você para, com a corda ainda no pescoço e os olhos virados para o sul. Sem que você diga nada, começa a andar na direção do mar. Mesmo morta, ela sabe aonde vai.',
        'Os Rocha estão vivos. A dívida, não está paga.'
      ],
      op: [
        { t: 'Ir atrás dela', ir: 'farol' },
        { t: 'Tirar a corda do pescoço dela antes de seguir', ir: 'farol' }
      ]
    },
    farol: {
      txt: [
        'O nome do lugar é Ilha do Farol, nas Marés Cinzentas, a um dia de barco do Porto dos Ossos. Lá, a cada lua nova, uma criança é amarrada numa pedra e entregue ao mar. É lá que a dívida de {dono} vai ser cobrada, de um jeito ou de outro.'
      ],
      extra: [
        { se: { flag: 'p_divida_viva' }, txt: 'A Pescadora anda do seu lado, de pés descalços. — Lá vou precisar de alguém que saiba prender a respiração — diz. — Vamos ver se eu salvei alguém que preste.' },
        { se: { flag: 'p_divida_morta' }, txt: 'O corpo dela vai na frente, sem cansar nunca, com o rosto virado para o cheiro do mar.' },
        { se: { flag: 'p_divida_minas' }, txt: 'A carroça segue para as minas com ela dentro. O carrasco, contando moedas, comenta à toa que a velha gritava o nome de uma ilha toda vez que acordava na gaiola. Ilha do Farol. Toda lua nova, dizia, alguém tem de mergulhar.' }
      ],
      fx: [{ descobre: 'ilha_farol' }, { pessoal: 3 }, { missao: 'p_divida', etapa: 3 }, { xp: 600 }, { log: 'A dívida de {dono} vai ser cobrada na Ilha do Farol, numa lua nova.' }],
      op: [
        { t: 'Seguir para o Porto dos Ossos atrás de um barco', fim: true },
        { t: 'Entalhar um anzol num degrau da forca antes de partir', fx: [{ rep: 'ferro', v: -1 }], fim: true },
        { t: 'Partir sem olhar para a forca', fim: true }
      ]
    }
  }
});

C.cena('p_divida_4', {
  t: 'A Pedra da Lua Nova',
  nos: {
    ini: {
      txt: [
        'A Ilha do Farol tem um farol que nunca acende, por uma ordem que ninguém aqui ousa discutir, e uma praia de pedras furadas, cada uma com uma corda nova passada pelo furo. Hoje é lua nova. A aldeia inteira está na praia, de roupa de domingo, e ninguém fala alto.',
        'A criança do mês se chama Benta. Tem sete anos, um vestido branco e uma fita no cabelo que a mãe passou a manhã amarrando. Não chora: ensinaram que chorar dá azar para a ilha. A mãe também não chora. Está de pé ao lado do padre, segurando a corda, porque é a mãe quem segura.',
        'O padre explica a quem é de fora: se uma ilha não paga, naquela mesma noite os afogados sobem pelo recife e levam a ilha inteira. Já aconteceu. Ele diz o nome de duas ilhas que não existem mais. E diz outra coisa, mais baixo: se a menina escolhida sumir, sorteia-se outra.'
      ],
      extra: [
        { se: { flag: 'p_divida_viva' }, txt: 'A Pescadora está ao lado de {dono}, de pés na água, olhando a pedra de Benta como quem mede a distância até o fundo. — É hoje ou é nunca — diz.' },
        { se: { flag: 'p_divida_morta' }, txt: 'O corpo da Pescadora entrou na água até a cintura logo na chegada e lá ficou, de frente para o mar, esperando.' },
        { se: { flag: 'p_divida_minas' }, txt: 'A Pescadora não está aqui. Mas alguém tem de mergulhar.' },
        { se: { grupo: [2, 6] }, txt: 'Quem veio com {dono} descobre que não sabe para onde olhar. Para a menina não dá. Para o mar também não.' }
      ],
      op: [
        { t: 'Esperar o rito e mergulhar atrás da pedra', ir: 'mergulho' },
        { t: 'Pegar a menina agora e fugir de barco', ir: 'barco' },
        { t: 'Impedir que alguém mergulhe: a ilha paga ou morre', ir: 'impedir' }
      ]
    },
    mergulho: {
      txt: [
        'O padre diz as palavras. A mãe solta a corda. A pedra rola pela areia molhada, entra na água com Benta amarrada e afunda sem barulho, porque a menina não grita.',
        '{dono} conta até três e mergulha atrás. A água das Marés Cinzentas é grossa, fria, de um cinza que engole a luz em dois palmos. Lá embaixo, a corda branca é a única coisa que se enxerga, descendo.'
      ],
      extra: [
        { se: { flag: 'p_divida_viva' }, txt: 'A Pescadora mergulha junto, sem barulho, como quem nasceu ali.' },
        { se: { flag: 'p_divida_morta' }, txt: 'O corpo da Pescadora afunda na frente, mais rápido que qualquer vivo, puxado pela corda que ainda leva no pescoço.' }
      ],
      op: [
        { t: 'Nadar até a pedra antes que ela toque o fundo', teste: { per: 'atletismo', cd: 16 }, ok: 'fundo', falha: 'fundo', falhaFx: [{ dano: '2d6', t: 'cont', em: 'ator' }] },
        { t: 'Agarrar a corda e se deixar afundar junto', teste: { sv: 'con', cd: 15 }, ok: 'fundo', falha: 'fundo', falhaFx: [{ dano: '3d6', t: 'cont', em: 'ator' }] },
        { t: '[Marujo das Marés] Descer pela corda do jeito que os pescadores sobem a rede', se: { antecedente: 'marujo' }, ir: 'fundo' }
      ]
    },
    fundo: {
      txt: [
        'A pedra bate no fundo e levanta uma nuvem de lodo. Benta está de olhos abertos, com as mãos na corda, segurando a respiração do jeito que as crianças da ilha aprendem antes de andar.',
        'Em volta há outras pedras furadas, dezenas, com cordas cortadas pela água e nada amarrado nelas. E entre as pedras, os afogados que guardam o recife se desprendem do coral e vêm nadando, com as mãos abertas e a boca cheia de mar.'
      ],
      op: [
        { t: 'Lutar com os afogados no fundo do mar', luta: { inim: [['afogado', 3], ['afogado_real', 1]], ok: 'escolha' } },
        { t: 'Cortar a corda e subir esquivando das mãos', teste: { sv: 'des', cd: 16, quem: 'todos' }, ok: 'escolha', falhaFx: [{ dano: '3d6', t: 'necro' }] }
      ]
    },
    escolha: {
      txt: [
        'A corda cede. Benta sobe. Mas a correnteza do fundo é mais forte do que parece e enrola o resto da corda nas pernas de quem estava mais perto da pedra.'
      ],
      extra: [
        { se: { flag: 'p_divida_viva' }, txt: 'É a Pescadora. Ela não se debate. Olha para {dono}, depois para a menina que sobe, e aponta para cima com a mão da cicatriz. Há fôlego para tirar uma pessoa da água. Uma só. Quem já mergulhou sabe disso.' },
        { se: { flag: 'p_divida_morta' }, txt: 'É o corpo da Pescadora: a corda da forca se enroscou na da pedra. Ela não precisa de ar, mas, presa ali, vai ficar no fundo para sempre. E Benta, subindo sozinha, já está perdendo as forças.' },
        { se: { flag: 'p_divida_minas' }, txt: 'É {dono}. A corda prende o tornozelo, o peito arde, e Benta, lá em cima, já está perdendo as forças. Dá para soltar o pé ou alcançar a menina. Não dá tempo para as duas coisas.' }
      ],
      op: [
        { t: 'Subir atrás de Benta', ir: 'menina' },
        { t: 'Voltar para a corda presa', ir: 'pescadora' }
      ]
    },
    menina: {
      txt: [
        '{dono} alcança Benta e sobe com ela presa no braço. A superfície é longe, depois é perto, depois é ar, ar sujo de sal, o melhor ar do mundo. A menina tosse água e não chora, porque ensinaram que dá azar.',
        'Na praia, ninguém viu nada. O padre acha que o mar recebeu. A mãe de Benta também acha, até que a menina aparece na porta dela de madrugada, enrolada num manto de estranho. Ela não grita. Fecha a porta, apaga a vela e esconde a filha no porão, onde vai ficar até um barco de contrabando levá-la para longe.',
        'Ninguém sorteia outra criança. Os afogados não sobem. Não nessa noite.'
      ],
      extra: [
        { se: { flag: 'p_divida_viva' }, txt: 'Lá embaixo, a Pescadora ficou. A última coisa que {dono} viu dela foi a mão da cicatriz abrindo devagar, como quem solta uma linha. Ela tirou gente da água a vida inteira. Tirou mais uma, e a conta fechou.' },
        { se: { flag: 'p_divida_morta' }, txt: 'Lá embaixo, o corpo da Pescadora ficou sentado entre as pedras vazias, de frente para o lugar onde um dia esteve a pedra da filha. Não parecia presa. Parecia que tinha chegado.' },
        { se: { flag: 'p_divida_minas' }, txt: '{dono} subiu com o tornozelo rasgado pela corda e o peito em fogo, e vai mancar por um bom tempo. A menina não sabe disso e nunca vai saber.' }
      ],
      fx: [{ dom: 'p_folego_emprestado', em: 'dono' }, { rep: 'povo', v: 1 }, { pessoal: 'fim' }, { missao: 'p_divida', fim: 'concluida' }, { xp: 1000 }, { log: '{dono} pagou a dívida de sal: tirou uma menina da água na Ilha do Farol.' }],
      op: [
        { t: 'Voltar à praia e olhar o mar até amanhecer', fim: true },
        { t: 'Deixar o anzol de osso na porta da mãe de Benta', fim: true },
        { t: 'Ir embora da ilha antes que alguém pergunte', fim: true }
      ]
    },
    pescadora: {
      txt: [
        '{dono} volta para a corda presa e corta, e corta, até a faca escapar da mão. A corda se solta.',
        'Benta não sobe. Quando {dono} olha para cima, só a fita do cabelo dela está ali, descendo devagar, sozinha, para o fundo cinzento.'
      ],
      extra: [
        { se: { flag: 'p_divida_viva' }, txt: 'Na praia, a Pescadora tosse água e sal e, quando consegue falar, não agradece. — Você pagou a mim — diz. — Era para pagar a ela. — Vai embora da ilha antes do sol, sem se despedir, e deixa na areia o anzol de osso dela, o primeiro, de três riscos inteiros.' },
        { se: { flag: 'p_divida_morta' }, txt: 'O corpo da Pescadora sai da água atrás de {dono}, livre da corda, e se senta na areia de frente para o mar. Fica ali. Os pescadores aprendem a contornar. Na mão dela, apertado, um anzol de osso de três riscos, que ela solta quando {dono} se abaixa.' },
        { se: { flag: 'p_divida_minas' }, txt: '{dono} solta o próprio pé e sobe sozinh{dono.o}. Na praia, encontra o anzol de osso no bolso, inteiro, e descobre que agora ele pesa.' }
      ],
      fx: [{ trevas: 1, em: 'dono' }, { item: 'p_anzol_tres', em: 'dono' }, { pessoal: 'fim' }, { missao: 'p_divida', fim: 'concluida' }, { xp: 1000 }, { log: 'Na Ilha do Farol, {dono} voltou para a corda presa, e a menina ficou no mar.' }],
      op: [
        { t: 'Ficar na praia até a maré levar a fita', fim: true },
        { t: 'Ir embora sem olhar para a casa da mãe de Benta', fim: true },
        { t: 'Contar à mãe o que aconteceu no fundo', fx: [{ trevas: -1, em: 'dono' }, { dano: '1d6', t: 'cont', em: 'dono' }], fim: true }
      ]
    },
    barco: {
      txt: [
        'Antes do rito, {dono} pega Benta pelo braço e corre para os barcos. A menina não resiste: não sabe que pode. A mãe vê e não grita. Abre a boca e fecha, e fica parada com a corda na mão.',
        'O barco ganha o mar. Da água, {dono} vê a praia inteira se mexer devagar, como formigueiro pisado. O padre ergue o saco do sorteio. Uma mão pequena tira um papel. Outra família começa a gritar.',
        'Benta cresce longe dali, numa vila de pescadores do continente, com outro nome. Nunca fica sabendo do papel. {dono} fica sabendo de tudo, todo dia.'
      ],
      extra: [
        { se: { flag: 'p_divida_viva' }, txt: 'A Pescadora não sobe no barco. Fica na praia, de frente para a família sorteada, e quando a pedra seguinte rola ela mergulha atrás. Ninguém a vê voltar.' },
        { se: { flag: 'p_divida_morta' }, txt: 'O corpo da Pescadora não sobe no barco. Entra no mar atrás da pedra seguinte e não volta mais.' }
      ],
      fx: [{ trevas: 2, em: 'dono' }, { dom: 'sem_correntes', em: 'dono' }, { pessoal: 'fim' }, { missao: 'p_divida', fim: 'concluida' }, { xp: 1000 }, { log: '{dono} roubou a menina da pedra, e a ilha sorteou outra.' }],
      op: [
        { t: 'Remar sem olhar para trás', fim: true },
        { t: 'Ensinar Benta a não ter medo de chorar', fx: [{ trevas: -1, em: 'dono' }], fim: true }
      ]
    },
    impedir: {
      txt: [
        '{dono} se põe entre a água e quem quer entrar nela.',
        'A pedra afunda sem barulho. A mãe solta a corda. A praia volta para casa em silêncio e, naquela noite, os afogados não sobem. A ilha está paga por mais um mês.',
        '— Foi a coisa certa — diz o padre, e põe na mão de {dono} uma moeda de prata pela ajuda. Ninguém na ilha discorda. É por isso que a ilha ainda existe.'
      ],
      extra: [
        { se: { flag: 'p_divida_viva' }, txt: '— Sai da frente — disse a Pescadora. {dono} não saiu. Ela tentou passar por baixo do braço, e {dono} segurou, e ela era velha e leve e não conseguiu nada. Ficou ali, presa, vendo a pedra rolar. Não gritou. Também tinha aprendido que dá azar.' },
        { se: { flag: 'p_divida_morta' }, txt: 'O corpo da Pescadora tentou entrar no mar. {dono} o segurou pela corda da forca até a pedra sumir.' }
      ],
      fx: [{ trevas: 1, em: 'dono' }, { ouro: 0.1 }, { rep: 'veu', v: 1 }, { dom: 'calma_profunda', em: 'dono' }, { pessoal: 'fim' }, { missao: 'p_divida', fim: 'concluida' }, { xp: 1000 }, { log: 'Na Ilha do Farol, {dono} impediu o mergulho, e a ilha pagou o mar.' }],
      op: [
        { t: 'Guardar a moeda do padre', fim: true },
        { t: 'Jogar a moeda no mar, atrás da pedra', fim: true }
      ]
    }
  }
});
