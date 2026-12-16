'use strict';
C.arquivo('historia');

/* Crônicas de Vaelmor: trama principal, parte 3.
   O arco de Teodric Hale (quatro encontros, caçada e reação ao Imperador de Ferro) e o arco de Mara Cordasal (A Menina do Farol). */

const H3_TEO_VIVO = [{ semFlag: 'h_teodric_morto' }, { semFlag: 'h_teodric_inimigo' }, { semFlag: 'h_teodric_aliado' }, { semFlag: 'h_teo_partiu' }];
const H3_FERRO_DE_PE = { ou: [{ imp: 'ferro', v: 'reina' }, { imp: 'ferro', v: 'aliado' }] };

/* =====================================================================
   TEODRIC 1: A SEXTA DA FORCA (Vila da Forca Alta)
   ===================================================================== */
C.chegada('forca_alta', { cena: 'h_teo_forca', se: [{ flag: 'prologo_fim' }, { nivel: 2 }, { semFlag: 'h_teo_e1' }, { semFlag: 'h_ilvane_presa' }].concat(H3_TEO_VIVO), uma: true });
C.chegada('forca_alta', { cena: 'h_teo_fogueira', se: [{ flag: 'prologo_fim' }, { semFlag: 'h_teo_e1' }, { flag: 'h_ilvane_presa' }], uma: true });

C.cena('h_teo_forca', {
  t: 'A Sexta da Forca',
  nos: {
    ini: {
      txt: [
        'É sexta-feira na Vila da Forca Alta, e há feira. Barracas de castanha assada, quentão em caldeirão, um teatrinho de bonecos que encena um enforcamento para as crianças rirem. No meio da praça, a forca mais alta do império: três andares de madeira escura, com uma escada que range.',
        'Lá em cima, Teodric Hale lê a sentença em voz clara. "Hedda Brun, viúva de mineiro. Jurou entregar o filho, Joran, às Minas de Durn pela dívida do marido. Escondeu o filho. Juramento quebrado." A mulher tem a corda no pescoço e olha para o povo, procurando alguém.',
        'A multidão come castanha e espera.'
      ],
      extra: [
        { se: { flag: 'h_absalao_entregue' }, txt: 'Numa forca menor, ao lado, balança um corpo de túnica cinzenta. Absalão. Está ali desde a sexta passada, e ainda mexe os pés de vez em quando.' },
        { se: { flag: 'h_teo_enganado' }, txt: 'Teodric vê vocês na multidão. O olhar dele fica um instante em cada rosto. Ele sabe que vocês mentiram em Vau-das-Lápides. Ilvane não fugiu para brejo nenhum, e os espiões de Ferro contam tudo.' },
        { se: { flag: 'h_teo_acordo' }, txt: 'Teodric vê vocês na multidão e acena, uma vez, com a cabeça. Um ano e um dia.' },
        { se: { flag: 'h_teo_poupado' }, txt: 'Teodric vê vocês e toca, sem perceber, a cicatriz nova que vocês deixaram na barba dele.' }
      ],
      op: [
        { t: 'Gritar que a Lei não vale para um juramento feito diante de quem não podia ouvi-lo', teste: { per: 'historia', cd: 13 }, ok: 'lei_ok', falha: 'lei_falha' },
        { t: 'Subir na forca e jurar no lugar dela, como fiador', ir: 'fiador' },
        { t: 'Cortar a corda no instante da queda', teste: { atr: 'des', cd: 14 }, ok: 'corda_ok', falha: 'corda_falha' },
        { t: 'Pagar ao carrasco por um nó bem feito', se: { ouro: 10 }, ir: 'no_bem_feito' },
        { t: 'Assistir, como todo mundo', ir: 'assistir' }
      ]
    },
    lei_ok: {
      txt: [
        'A voz de {ator} corta a praça. A Lei de Ferro diz que um juramento de sangue, que envolve a própria cria, só vale se for feito diante de um Inquisidor. Hedda jurou diante do capataz da mina. O capataz não tinha o direito de ouvir aquilo.',
        'A praça inteira se cala. Teodric fica parado muito tempo, com o papel na mão. Depois vira para o escrivão, que folheia um livro grosso e fica branco.',
        '"É verdade", diz Teodric, alto. "O juramento não vale. A ré será julgada de novo." Ele tira a corda do pescoço de Hedda com as próprias mãos. "Por mim. Agora. Hedda Brun: livre." A multidão vaia, porque perdeu o espetáculo.'
      ],
      fx: [{ flag: 'h_hedda_salva' }, { soma: 'h_teo_racha', v: 1 }, { rep: 'povo', v: 1 }],
      op: [
        { t: 'Ajudar Hedda a descer', ir: 'depois' },
        { t: 'Encarar Teodric lá em cima', ir: 'depois' }
      ]
    },
    lei_falha: {
      txt: ['{ator} grita, mas o argumento sai torto, e Teodric conhece a Lei melhor do que qualquer um na praça. "A Lei de Ferro vale diante de quem a carrega no peito", responde, sem levantar a voz. "O capataz carrega. Ela carrega. Eu carrego." Ele faz um sinal ao carrasco.'],
      op: [
        { t: 'Subir na forca e jurar no lugar dela', ir: 'fiador' },
        { t: 'Cortar a corda no instante da queda', teste: { atr: 'des', cd: 15 }, ok: 'corda_ok', falha: 'corda_falha' },
        { t: 'Desistir e assistir', ir: 'assistir' }
      ]
    },
    fiador: {
      txt: [
        'Um de vocês sobe a escada que range. A Lei de Ferro aceita fiador: alguém que jura, com a marca no peito, cumprir o que o réu não cumpriu. Teodric olha para o voluntário um tempo longo. "Você sabe o que está jurando? Servir a Lei quando ela chamar. Pagar a dívida da mina. Ser marcado."',
        'O ferro chega da forja da feira, em brasa. Teodric mesmo aplica a marca. A mão dele, {voces} repara{m}, treme um pouco. O cheiro de pele queimada se mistura ao de castanha assada. Hedda chora, descendo a escada, e não consegue agradecer.'
      ],
      fx: [{ dom: 'h_marca_ferro', em: 'escolher' }, { flag: 'h_hedda_salva' }, { flag: 'h_fiador' }, { soma: 'h_teo_racha', v: 1 }, { rep: 'ferro', v: 1 }, { dano: '1d6', t: 'fogo', em: 'ator' }],
      op: [
        { t: 'Aguentar a dor sem gritar', ir: 'depois' },
        { t: 'Gritar, e não ter vergonha disso', ir: 'depois' }
      ]
    },
    corda_ok: {
      txt: ['O alçapão abre, a corda estica, e a lâmina de {ator} chega antes do estalo. Hedda cai no chão de terra embaixo da forca, viva, com a corda no pescoço, e um rapaz de dezesseis anos sai do meio da multidão e a arrasta pela feira. Joran, o filho.', 'Os juramentados descem a escada de espadas na mão. Teodric não. Teodric fica lá em cima, olhando.'],
      op: [
        { t: 'Lutar para dar tempo aos dois', luta: { inim: [['juramentado', 1], ['h_juramentado_escolta', 1]], ok: 'corda_vitoria', fuga: 'corda_fuga', titulo: 'A feira da forca' } },
        { t: 'Fugir pela feira, derrubando barracas', teste: { per: 'atletismo', cd: 13, quem: 'grupo' }, ok: 'corda_fuga', falha: 'corda_pego' }
      ]
    },
    corda_vitoria: {
      txt: ['Os juramentados ficam no chão entre castanhas pisadas. Hedda e Joran sumiram. Lá de cima, Teodric desce devagar a escada que range e para diante de vocês, sem espada.', '"Eu podia ter descido", diz. "Não desci." Ele parece tão surpreso com isso quanto vocês.'],
      fx: [{ flag: 'h_hedda_salva' }, { soma: 'h_teo_racha', v: 1 }, { rep: 'ferro', v: -2 }, { rep: 'povo', v: 1 }],
      op: [
        { t: 'Perguntar por que não desceu', ir: 'depois' },
        { t: 'Apontar a espada para ele', ir: 'depois' }
      ]
    },
    corda_fuga: {
      txt: ['Vocês somem no meio da feira e só param do outro lado da vila, sem fôlego. Hedda e o filho fugiram para o mato. À noite, um menino entrega um bilhete a vocês: "O Nó Bem Feito. Sozinho. Sem espada. T."'],
      fx: [{ flag: 'h_hedda_salva' }, { soma: 'h_teo_racha', v: 1 }, { rep: 'ferro', v: -2 }],
      op: [
        { t: 'Ir à taverna', cena: 'h_teo_noite' },
        { t: 'Ir à taverna, mas armado', cena: 'h_teo_noite' }
      ]
    },
    corda_pego: {
      txt: ['Uma barraca de quentão vira em cima de alguém, e o caldo fervendo queima até o osso. Os juramentados alcançam vocês na saída da feira e os jogam na lama, de joelhos. Teodric chega por último. "Multa de traição de feira", diz. "Dez peças por cabeça. E saiam da minha vila até sexta que vem."'],
      fx: [{ dano: '1d6', t: 'fogo', em: 'aleatorio' }, { ouro: -10 }, { rep: 'ferro', v: -1 }],
      op: [
        { t: 'Pagar e engolir', ir: 'depois' },
        { t: 'Pagar e cuspir aos pés dele', ir: 'depois' }
      ]
    },
    corda_falha: {
      txt: ['A lâmina passa a um dedo da corda. O alçapão abre, a corda estica, e Hedda chuta no ar enquanto a feira inteira olha para {ator}, de faca na mão, no pé da forca. Os juramentados chegam antes que alguém tente de novo.', 'Teodric desce a escada devagar e para diante de vocês. Atrás dele, os pés de Hedda param de chutar. "Tentativa de impedir a Lei", diz. "Dez peças por cabeça, ou a forca do lado. Escolham."'],
      fx: [{ flag: 'h_hedda_morta' }],
      op: [
        { t: 'Pagar a multa', fx: [{ ouro: -10 }, { rep: 'ferro', v: -1 }], ir: 'depois' },
        { t: 'Fugir pela feira', teste: { per: 'atletismo', cd: 13, quem: 'grupo' }, ok: 'corda_fuga_morta', falha: 'corda_pego' }
      ]
    },
    corda_fuga_morta: {
      txt: ['Vocês somem no meio das barracas e só param do outro lado da vila. Hedda ficou na forca. À noite, um menino entrega um bilhete: "O Nó Bem Feito. Sem espadas. Vocês tentaram. T."'],
      fx: [{ rep: 'ferro', v: -1 }],
      op: [
        { t: 'Ir à taverna', cena: 'h_teo_noite' },
        { t: 'Ir à taverna, mas armado', cena: 'h_teo_noite' }
      ]
    },
    no_bem_feito: {
      txt: ['O carrasco guarda as moedas sem olhar para vocês e refaz o nó, com cuidado de artesão. Quando o alçapão abre, o pescoço de Hedda quebra de uma vez. Ela não chuta. Não sufoca. Só para.', 'A multidão reclama: queria mais. Lá em cima, Teodric viu tudo. Ele não diz nada. À noite, manda um menino com um bilhete: "Nó bem feito é misericórdia. A Lei não proíbe misericórdia. O Nó Bem Feito, ao anoitecer. T."'],
      fx: [{ ouro: -10 }, { flag: 'h_hedda_morta' }],
      op: [
        { t: 'Ir à taverna', cena: 'h_teo_noite' },
        { t: 'Não ir, e beber sozinho em outro canto', fx: [{ flag: 'h_teo_e1' }, { missao: 'h_inquisidor', etapa: 1 }], fim: true }
      ]
    },
    assistir: {
      txt: ['O alçapão abre. O nó foi feito para durar, como manda a tradição da Forca Alta, e Hedda demora. Do meio da multidão, um rapaz grita "mãe" até a voz rasgar, e os juramentados o seguram.', 'Quando acaba, Teodric olha para o rapaz um tempo longo. "Soltem ele", diz. "A sentença era dela." E desce a escada.'],
      fx: [{ flag: 'h_hedda_morta' }],
      op: [
        { t: 'Seguir Teodric', ir: 'depois' },
        { t: 'Ir atrás do rapaz', ir: 'joran' }
      ]
    },
    joran: {
      txt: ['Joran está sentado atrás de uma barraca, com as mãos na cabeça. Quando vê vocês, não pede nada. "Ela me escondeu no poço da casa", diz. "Sete meses. Eu devia ter ido para a mina. Ela estaria viva."'],
      op: [
        { t: 'Dar a ele dinheiro para fugir de Durnhal', se: { ouro: 5 }, fx: [{ ouro: -5 }, { rep: 'povo', v: 1 }], ir: 'depois' },
        { t: 'Dizer que a culpa é da Lei, não dele', ir: 'depois' },
        { t: 'Deixá-lo com o luto', ir: 'depois' }
      ]
    },
    depois: {
      txt: ['A feira volta a funcionar como se nada tivesse acontecido. O teatrinho de bonecos enforca outro boneco. Ao anoitecer, um menino entrega a vocês um bilhete dobrado: "O Nó Bem Feito. Sem espadas. T."'],
      op: [
        { t: 'Ir à taverna', cena: 'h_teo_noite' },
        { t: 'Ir à taverna, com a espada escondida', cena: 'h_teo_noite' },
        { t: 'Ignorar o bilhete e partir', fx: [{ flag: 'h_teo_e1' }, { missao: 'h_inquisidor', etapa: 1 }], fim: true }
      ]
    }
  }
});

/* A variante com Ilvane na gaiola */
C.cena('h_teo_fogueira', {
  t: 'A Fogueira de Sexta',
  nos: {
    ini: {
      txt: [
        'É sexta-feira na Vila da Forca Alta, e há feira. Ao lado da forca mais alta do império, numa gaiola de ferro pendurada num poste, está a Irmã Ilvane. Magra, suja, com o hábito rasgado, sentada de pernas cruzadas como quem reza. Embaixo da gaiola, a pilha de lenha já está montada.',
        'Teodric Hale lê a sentença da escada da forca. "Ilvane, sem sobrenome, irmã da heresia da Morte Una. Rezou por outro mundo contra o mundo que o Trono sustenta. Fogo." O povo come castanha e espera. Alguns acenderam velas, escondidos, na beira da praça.'
      ],
      extra: [{ se: { flag: 'h_prometeu_ilvane' }, txt: 'Ilvane vê vocês na multidão e sorri. Vocês prometeram.' }],
      op: [
        { t: 'Pedir a Teodric, diante de todos, a vida de Ilvane', teste: { per: 'persuasao', cd: 14 }, ok: 'perdao', falha: 'perdao_falha' },
        { t: 'Abrir a gaiola no meio da confusão da feira', teste: { per: 'prestidigitacao', cd: 13 }, ok: 'solta', falha: 'solta_falha' },
        { t: 'Atacar os guardas e tirar Ilvane à força', luta: { inim: [['juramentado', 1], ['h_juramentado_escolta', 2]], ok: 'resgate', fuga: 'queima', titulo: 'A fogueira de sexta' } },
        { t: 'Subir na forca e jurar como fiador da herege', ir: 'fiador' },
        { t: 'Assistir', ir: 'queima' }
      ]
    },
    perdao: {
      txt: [
        'Vocês falam alto, para a praça inteira ouvir: da noite em Vau-das-Lápides, dos mortos, das mãos de Ilvane costurando gente na lama enquanto Ferro dormia. A multidão fica quieta. Uma mulher grita "ela salvou minha filha" e logo outros gritam também.',
        'Teodric escuta. Depois desce a escada e para diante da gaiola. "A Lei diz que a herege queima", fala, para todos. "A Lei não diz quando." Ele tira a chave do cinto e a deixa cair na lama, aos pés de vocês. "Perdi a chave. Até eu achar, ela não queima."'
      ],
      fx: [{ limpa: 'h_ilvane_presa' }, { limpa: 'h_ilvane_fora' }, { flag: 'h_ilvane_resgatada' }, { soma: 'h_teo_racha', v: 1 }, { rep: 'igreja', v: 2 }, { xp: 150 }],
      op: [
        { t: 'Pegar a chave e abrir a gaiola', ir: 'livre' },
        { t: 'Agradecer a Teodric antes de abrir', ir: 'livre' }
      ]
    },
    perdao_falha: {
      txt: ['Teodric escuta até o fim, com o respeito de sempre. "Tudo o que vocês disseram é verdade", responde. "Nada disso muda a Lei." Ele faz o sinal. Um juramentado se aproxima da lenha com a tocha.'],
      op: [
        { t: 'Atacar os guardas', luta: { inim: [['juramentado', 1], ['h_juramentado_escolta', 2]], ok: 'resgate', fuga: 'queima', titulo: 'A fogueira de sexta' } },
        { t: 'Correr para a gaiola antes da tocha', teste: { per: 'prestidigitacao', cd: 15 }, ok: 'solta', falha: 'queima' },
        { t: 'Desviar os olhos', ir: 'queima' }
      ]
    },
    solta: {
      txt: ['No meio do empurra-empurra, {ator} chega à gaiola com um arame torto e o coração na boca. O cadeado é velho. Abre. Ilvane salta para fora e some na multidão com o capuz de alguém sobre a cabeça.', 'Quando Teodric percebe, a gaiola está vazia e balançando. Ele olha para vocês por cima da praça. Não manda ninguém atrás.'],
      fx: [{ limpa: 'h_ilvane_presa' }, { limpa: 'h_ilvane_fora' }, { flag: 'h_ilvane_resgatada' }, { soma: 'h_teo_racha', v: 1 }, { rep: 'ferro', v: -1 }, { rep: 'igreja', v: 2 }, { xp: 150 }],
      op: [
        { t: 'Seguir Ilvane para fora da vila', ir: 'livre' },
        { t: 'Ficar e encarar Teodric', ir: 'livre' }
      ]
    },
    solta_falha: {
      txt: ['O arame quebra dentro do cadeado. Um juramentado agarra {ator} pelo colarinho, e a praça inteira vira para olhar.'],
      fx: [{ dano: '1d6', t: 'cont', em: 'ator' }],
      op: [
        { t: 'Lutar', luta: { inim: [['juramentado', 1], ['h_juramentado_escolta', 2]], ok: 'resgate', fuga: 'queima', titulo: 'A fogueira de sexta' } },
        { t: 'Render-se', ir: 'queima' }
      ]
    },
    fiador: {
      txt: ['Um de vocês sobe a escada. A Lei aceita fiador até de herege: alguém que jure, com a marca no peito, devolver a ré à fogueira se ela pregar de novo. Teodric aplica o ferro em brasa ele mesmo, e a mão dele treme.', '"Você vai ter que entregá-la, se ela rezar em voz alta", diz ao voluntário, baixo. "Sabe disso?" Ilvane, solta, ri pela primeira vez em semanas. "Então ele vai ter que me ouvir rezar baixinho."'],
      fx: [{ dom: 'h_marca_ferro', em: 'escolher' }, { flag: 'h_fiador' }, { limpa: 'h_ilvane_presa' }, { limpa: 'h_ilvane_fora' }, { flag: 'h_ilvane_resgatada' }, { soma: 'h_teo_racha', v: 1 }, { rep: 'ferro', v: 1 }, { xp: 150 }],
      op: [
        { t: 'Descer a escada com Ilvane', ir: 'livre' },
        { t: 'Olhar a marca queimando no peito', ir: 'livre' }
      ]
    },
    resgate: {
      txt: ['Os juramentados caem um por um. A multidão foge. Vocês arrebentam o cadeado da gaiola e Ilvane cai nos braços de {lider}, leve como um feixe de gravetos.', 'Teodric está no alto da forca. Desembainhou a espada, mas não desceu. "Vão", diz. "Antes que eu lembre quem eu sou."'],
      fx: [{ limpa: 'h_ilvane_presa' }, { limpa: 'h_ilvane_fora' }, { flag: 'h_ilvane_resgatada' }, { soma: 'h_teo_racha', v: 1 }, { rep: 'ferro', v: -2 }, { rep: 'igreja', v: 2 }, { xp: 150 }],
      op: [
        { t: 'Ir embora com Ilvane', ir: 'livre' },
        { t: 'Gritar um agradecimento para Teodric', ir: 'livre' }
      ]
    },
    livre: {
      txt: ['Na estrada para o sul, Ilvane anda apoiada no ombro de alguém. Não chora. "Teodric veio me ver todas as noites", conta. "Sentava do lado da gaiola e perguntava sobre a Morte Una. Eu respondia. Ele anotava." Ela balança a cabeça. "Acho que ele queria ter certeza de que estava queimando a coisa certa."', 'Ao anoitecer, um menino alcança vocês com um bilhete: "O Nó Bem Feito, quando quiserem. Sem espadas. T."'],
      fx: [{ log: 'A Irmã Ilvane foi salva da fogueira da Forca Alta.' }],
      op: [
        { t: 'Deixar Ilvane com um carroceiro rumo a Brumafunda e ir à taverna', cena: 'h_teo_noite' },
        { t: 'Levar Ilvane de volta à abadia e esquecer o bilhete', fx: [{ flag: 'h_teo_e1' }, { missao: 'h_inquisidor', etapa: 1 }], fim: true }
      ]
    },
    queima: {
      txt: [
        'A tocha toca a lenha. O fogo sobe devagar, porque a lenha da Forca Alta é verde de propósito. Ilvane não grita no começo. Fica de pé na gaiola e diz nomes, um por um, em voz alta e firme, enquanto a fumaça sobe.',
        'Depois grita. Grita muito. O cheiro chega ao fundo da praça. E então, no décimo nome, ela para. Não desmaia: para. O corpo fica quieto de um jeito que nenhum morto de Vaelmor fica. A Morte veio buscá-la inteira.',
        'Teodric está parado ao pé da gaiola, com o rosto molhado de suor ou de outra coisa. "Ela morreu de verdade", diz, para ninguém. "Eu vi."'
      ],
      fx: [{ limpa: 'h_ilvane_presa' }, { flag: 'h_ilvane_morta' }, { soma: 'h_teo_racha', v: 1 }, { rep: 'igreja', v: -2 }, { log: 'A Irmã Ilvane morreu na fogueira da Forca Alta.' }],
      op: [
        { t: 'Ficar até o fogo apagar', ir: 'cinzas' },
        { t: 'Ir embora sem olhar para trás', fx: [{ flag: 'h_teo_e1' }, { missao: 'h_inquisidor', etapa: 1 }], fim: true }
      ]
    },
    cinzas: {
      txt: ['Quando o fogo apaga, Teodric mesmo recolhe as cinzas numa caixa de madeira e entrega a vocês. "Enterrem onde ela quiser", diz. "Ninguém prega o tornozelo de cinza." Depois aponta a taverna. "Preciso beber. E preciso que vocês me digam o que eu vi."'],
      op: [
        { t: 'Ir à taverna com ele', cena: 'h_teo_noite' },
        { t: 'Recusar e levar as cinzas para a abadia', fx: [{ flag: 'h_teo_e1' }, { missao: 'h_inquisidor', etapa: 1 }], fim: true }
      ]
    }
  }
});

C.cena('h_teo_noite', {
  t: 'O Nó Bem Feito',
  nos: {
    ini: {
      txt: [
        'A taverna O Nó Bem Feito tem cordas penduradas no teto, cada uma com uma plaquinha: o nome do enforcado e o ano. Teodric está sozinho numa mesa do fundo, sem armadura, com uma caneca de quentão e as mãos queimadas abertas sobre a madeira.',
        '"Sentem", diz. "Ninguém aqui vai mexer com vocês enquanto eu estiver sentado."'
      ],
      op: [
        { t: 'Perguntar por que ele serve a Lei', ir: 'pai' },
        { t: 'Dizer que a Lei dele mata inocentes', teste: { per: 'persuasao', cd: 13 }, ok: 'inocentes_ok', falha: 'inocentes_falha' },
        { t: 'Dizer que concordam com ele: sem Lei, o mundo desmorona', ir: 'concorda' }
      ]
    },
    pai: {
      txt: [
        '"Meu pai jurou entregar a mim às Minas de Durn, pela dívida dele", diz Teodric. "Eu tinha doze anos. Depois achou quem pagasse mais e me vendeu para a linha de frente, para carregar lança. Quebrou o juramento para ganhar duas moedas a mais."',
        '"Voltei vivo aos quinze, de recruta da Inquisição. Minha primeira sentença foi ele." Teodric bebe. "Eu mesmo dei o nó. Bem feito. A Lei não tem exceção. Se tiver uma, tem mil, e aí os pais vendem os filhos duas vezes."'
      ],
      op: [
        { t: 'Observar o rosto dele enquanto conta', teste: { per: 'intuicao', cd: 12, quem: 'melhor' }, ok: 'pai_intu', falha: 'fim' },
        { t: 'Dizer que sentem muito', ir: 'fim' },
        { t: 'Dizer que ele virou o pai dele', teste: { per: 'persuasao', cd: 14 }, ok: 'inocentes_ok', falha: 'inocentes_falha' }
      ]
    },
    pai_intu: {
      txt: ['{ator} vê o que ninguém mais na Forca Alta vê: Teodric não conta essa história com orgulho. Conta como quem confessa. Ele repete "a Lei não tem exceção" como uma criança repete a oração para não ter medo do escuro.', 'Ele precisa que a Lei seja perfeita. Porque se ela não for, então ele enforcou o pai por nada.'],
      fx: [{ flag: 'h_teo_entendido' }],
      op: [
        { t: 'Guardar isso', ir: 'fim' },
        { t: 'Dizer a ele, com cuidado, o que viu', teste: { per: 'persuasao', cd: 12 }, ok: 'inocentes_ok', falha: 'inocentes_falha' }
      ]
    },
    inocentes_ok: {
      txt: ['Teodric não responde de imediato. Fica girando a caneca. Depois diz, muito baixo: "Hoje, quando eu vi..." e não termina. Bebe tudo de uma vez.', '"Vão embora", diz, sem raiva. "Eu preciso pensar, e não sei pensar com gente olhando."'],
      fx: [{ soma: 'h_teo_racha', v: 1 }],
      op: [
        { t: 'Deixar uma caneca cheia na mesa dele e sair', ir: 'fim' },
        { t: 'Sair sem dizer mais nada', ir: 'fim' }
      ]
    },
    inocentes_falha: {
      txt: ['"Inocente é quem não jurou nada", diz Teodric, firme. "Em Durnhal, todo mundo jurou." Ele termina o quentão. "Vocês têm bom coração. Isso não serve para segurar telhado."'],
      op: [
        { t: 'Desistir por hoje', ir: 'fim' },
        { t: 'Dizer que ainda vão discutir isso', ir: 'fim' }
      ]
    },
    concorda: {
      txt: ['Teodric olha para vocês com algo parecido com alívio. "Pelo menos alguém entende." Ele paga a rodada inteira da taverna. Mas quando vocês saem, ele fica olhando as cordas do teto, uma por uma, e não parece aliviado.'],
      fx: [{ rep: 'ferro', v: 1 }],
      op: [
        { t: 'Beber com ele', ir: 'fim' },
        { t: 'Recusar a bebida', ir: 'fim' }
      ]
    },
    fim: {
      txt: ['Lá fora, as cordas da forca balançam no vento. Teodric sai atrás de vocês, ajeitando a gola sobre a marca no peito. "Me mandaram para o Lazareto da Ponte Negra", diz. "Ordens do Inquisidor-Mor. Coisa de peste." Ele hesita. "Se passarem por lá, não me atrapalhem. Ou atrapalhem. Ainda não sei o que eu prefiro."'],
      fx: [{ flag: 'h_teo_e1' }, { missao: 'h_inquisidor', etapa: 1 }, { xp: 100 }],
      op: [
        { t: 'Prometer aparecer', fim: true },
        { t: 'Desejar boa sorte a ele', fim: true },
        { t: 'Dizer que vão atrapalhar', fim: true }
      ]
    }
  }
});

/* =====================================================================
   TEODRIC 2: MORRER EM ORDEM (Lazareto da Ponte Negra)
   ===================================================================== */
C.chegada('lazareto', { cena: 'h_teo_lazareto', se: [{ flag: 'h_teo_e1' }, { nivel: 3 }, { semFlag: 'h_teo_e2' }].concat(H3_TEO_VIVO), uma: true });

C.cena('h_teo_lazareto', {
  t: 'Morrer em Ordem',
  nos: {
    ini: {
      txt: [
        'A Ala da Cal, no canto leste do Lazareto, é um galpão comprido de tábua, cercado por estacas. Dentro, sessenta doentes da febre-negra. Metade já virou: andam de um lado para o outro, babando cal, batendo nas paredes. A outra metade espera, tossindo, agarrada às frestas para respirar.',
        'Teodric Hale está diante da porta com uma tocha acesa e um papel na outra mão. Os juramentados empilham palha seca contra as paredes.',
        '"Ordem do Inquisidor-Mor Varo Kesh", diz ele, quando vê vocês. "Queimar a Ala da Cal antes que a febre passe para o resto da cidade." Ele não tira os olhos da porta. "Os que ainda não viraram também. Para não arriscar."'
      ],
      op: [
        { t: 'Separar os que ainda não viraram', teste: { per: 'medicina', cd: 13, quem: 'melhor' }, ok: 'separar_ok', falha: 'separar_falha' },
        { t: 'Convencer Teodric a desobedecer a ordem', teste: { per: 'persuasao', cd: 15 }, ok: 'desobedece', falha: 'obedece' },
        { t: '[Teodric já duvida] Lembrar a ele da forca e da fogueira', se: { cont: ['h_teo_racha', '>=', 2] }, teste: { per: 'persuasao', cd: 12 }, ok: 'desobedece', falha: 'obedece' },
        { t: 'Investigar quem lucra com os atestados de saúde', se: { semFlag: 'h_teo_atestados' }, teste: { per: 'investigacao', cd: 13 }, ok: 'atestados', falha: 'atestados_falha' },
        { t: 'Abrir as estacas e deixar todos fugirem', ir: 'estacas' },
        { t: 'Ajudar a queimar a ala', ir: 'queimar' }
      ]
    },
    atestados: {
      txt: [
        'No escritório do escrivão dos atestados, um homem gordo chamado Lúcio Dorn, há um livro de contas mal escondido. Cada atestado vendido tem um nome, um preço, e uma divisão: um terço para Dorn, dois terços "para a Casa do Inquisidor-Mor". Os que estão na Ala da Cal são os que não puderam pagar. Os ricos que tinham febre saíram pela porta da frente há uma semana.',
        'Vocês levam o livro até Teodric. Ele lê em silêncio, página por página, com a tocha queimando na outra mão.'
      ],
      fx: [{ flag: 'h_teo_atestados' }, { soma: 'h_teo_racha', v: 1 }],
      op: [
        { t: 'Esperar a reação dele', ir: 'atestados_reacao' },
        { t: 'Dizer que o fogo dele serve para esconder roubo', ir: 'atestados_reacao' }
      ]
    },
    atestados_reacao: {
      txt: ['Teodric fecha o livro. "Varo Kesh me ensinou a ler", diz. "A Lei me ensinou o resto." Ele guarda o livro dentro do gibão, encostado na marca do peito. "Ainda tenho uma ordem para cumprir. Me ajudem a cumprir direito, ou me ajudem a não cumprir."'],
      op: [
        { t: 'Separar os que ainda não viraram', teste: { per: 'medicina', cd: 12, quem: 'melhor' }, ok: 'separar_ok', falha: 'separar_falha' },
        { t: 'Pedir que ele desobedeça', teste: { per: 'persuasao', cd: 12 }, ok: 'desobedece', falha: 'obedece' }
      ]
    },
    atestados_falha: {
      txt: ['O escrivão Lúcio Dorn não deixa ninguém entrar no escritório, e dois juramentados guardam a porta dele. Seja o que for que está lá dentro, está bem guardado.'],
      fx: [{ flag: 'h_teo_atestados_tentou' }],
      op: [
        { t: 'Separar os que ainda não viraram', teste: { per: 'medicina', cd: 13, quem: 'melhor' }, ok: 'separar_ok', falha: 'separar_falha' },
        { t: 'Convencer Teodric a desobedecer', teste: { per: 'persuasao', cd: 15 }, ok: 'desobedece', falha: 'obedece' },
        { t: 'Ajudar a queimar a ala', ir: 'queimar' }
      ]
    },
    separar_ok: {
      txt: [
        'Vocês entram na Ala da Cal com panos no rosto. É um trabalho de horas: olhar pupila, apertar pescoço, procurar o roxo debaixo das unhas, o cheiro doce no hálito. Os que viraram tentam morder; os juramentados os seguram com forquilhas. No fim, vinte e três pessoas saem pela porta dos fundos, tossindo e vivas.',
        'Teodric conta uma por uma. Depois põe fogo no resto. Ninguém lá dentro grita, porque os que sobraram já não sabem gritar.'
      ],
      fx: [{ soma: 'h_teo_racha', v: 1 }, { rep: 'povo', v: 2 }, { xp: 200 }],
      op: [
        { t: 'Ver a ala queimar', ir: 'conversa' },
        { t: 'Levar os vinte e três para longe do fogo', ir: 'conversa' }
      ]
    },
    separar_falha: {
      txt: ['Vocês erram. Uma mulher que parecia sã morde o braço de um juramentado no meio da triagem, e a febre passa nele na hora. Teodric para tudo. Oito saem. O resto queima, e o juramentado mordido queima junto, por ordem do próprio Teodric, com o rosto virado para a parede.'],
      fx: [{ rep: 'povo', v: 1 }, { dano: '1d6', t: 'ven', em: 'aleatorio' }],
      op: [
        { t: 'Olhar para Teodric', ir: 'conversa' },
        { t: 'Não olhar para ninguém', ir: 'conversa' }
      ]
    },
    desobedece: {
      txt: [
        'Teodric ouve. Olha para a tocha, para a porta, para os rostos colados nas frestas. Depois enfia a tocha num balde de água, devagar, até o chiado parar.',
        '"Desobediência de ordem do Inquisidor-Mor", diz, para os juramentados. "Anotem. Assino embaixo." Os homens se olham. Um deles, o mais velho, cospe na palha e começa a desmontá-la.',
        'Teodric manda abrir a ala para os médicos do Lazareto, os poucos que restam, e fica de guarda na porta a noite inteira, de espada na mão, para que ninguém que já virou saia.'
      ],
      fx: [{ flag: 'h_teo_desobedeceu' }, { soma: 'h_teo_racha', v: 1 }, { rep: 'povo', v: 2 }, { rep: 'ferro', v: -1 }, { xp: 200 }],
      op: [
        { t: 'Ficar de guarda com ele', ir: 'conversa' },
        { t: 'Ajudar os médicos lá dentro', fx: [{ dano: '1d4', t: 'ven', em: 'aleatorio' }], ir: 'conversa' }
      ]
    },
    obedece: {
      txt: ['"Vocês podem estar certos", diz Teodric. "Eu ainda tenho uma ordem." Ele joga a tocha na palha.', 'O galpão pega fogo de uma ponta à outra em pouco tempo. Os que ainda não viraram gritam. Batem nas tábuas. Uma mão sai por uma fresta e fica ali, aberta, até parar. Teodric não vira o rosto. Faz questão de ver tudo.'],
      fx: [{ rep: 'povo', v: -1 }],
      op: [
        { t: 'Ficar ao lado dele até acabar', ir: 'conversa' },
        { t: 'Ir embora no meio', ir: 'conversa' }
      ]
    },
    queimar: {
      txt: ['Vocês pegam a palha. Teodric olha para vocês com uma expressão que não é gratidão. Os juramentados trabalham mais rápido com ajuda. Quando o fogo pega, os que ainda não viraram gritam e batem nas tábuas. Uma mão sai por uma fresta e fica aberta, até parar.', '"Obrigado", diz Teodric. E isso é a pior coisa que vocês ouvem naquele dia.'],
      fx: [{ trevas: 1, em: 'todos' }, { rep: 'ferro', v: 1 }, { rep: 'povo', v: -2 }],
      op: [
        { t: 'Não responder', ir: 'conversa' },
        { t: 'Dizer a si mesmo que eles já estavam mortos', ir: 'conversa' }
      ]
    },
    estacas: {
      txt: ['Vocês arrancam a primeira estaca da cerca. Os juramentados gritam e correm para cima de vocês. Teodric não. Teodric fica parado com a tocha na mão, olhando os doentes saírem cambaleando pelo buraco, os vivos e os outros, todos juntos.'],
      op: [
        { t: 'Lutar contra os juramentados', luta: { inim: [['juramentado', 2]], ok: 'estacas_ok', fuga: 'estacas_fuga', titulo: 'As estacas do Lazareto' } },
        { t: 'Proteger os doentes enquanto fogem', luta: { inim: [['juramentado', 2]], ok: 'estacas_ok', fuga: 'estacas_fuga', titulo: 'As estacas do Lazareto' } }
      ]
    },
    estacas_ok: {
      txt: ['Os juramentados caem. A Ala da Cal está vazia: os vivos fugiram para os campos, os que viraram também. A febre vai junto com todos eles. Teodric apaga a tocha na lama. "Eu não vi nada", diz. "E não ajudei vocês." Ele parece não saber qual das duas frases é a mentira.'],
      fx: [{ flag: 'h_lazareto_aberto' }, { flag: 'h_teo_desobedeceu' }, { soma: 'h_teo_racha', v: 1 }, { rep: 'ferro', v: -2 }, { rep: 'povo', v: 1 }, { xp: 200 }],
      op: [
        { t: 'Perguntar se ele vai denunciar vocês', ir: 'conversa' },
        { t: 'Ir embora antes de mais soldados chegarem', ir: 'conversa' }
      ]
    },
    estacas_fuga: {
      txt: ['Vocês recuam para os becos do Lazareto. Pelo buraco da cerca, alguns doentes conseguiram fugir antes que os juramentados fechassem de novo. Depois, a ala queima com o resto dentro.'],
      fx: [{ flag: 'h_lazareto_aberto' }, { rep: 'ferro', v: -1 }],
      op: [
        { t: 'Procurar Teodric depois', ir: 'conversa' },
        { t: 'Sair do Lazareto', fx: [{ flag: 'h_teo_e2' }, { missao: 'h_inquisidor', etapa: 2 }], fim: true }
      ]
    },
    conversa: {
      txt: ['Mais tarde, Teodric está sentado no parapeito da Ponte Negra, olhando a água verde. Tirou o gibão. A marca no peito, o Juramento de Ferro, está vermelha e inchada, como se fosse nova.', '"Ela arde quando eu minto", diz. "Hoje ardeu o dia inteiro, e eu não menti nenhuma vez."'],
      extra: [
        { se: { flag: 'h_teo_desobedeceu' }, txt: '"Vou ser chamado a Ferrumgard por isso", ele continua. "Desobediência é forca. Eu sei, porque já enforquei gente por menos."' },
        { se: { imp: 'ferro', v: 'morto' }, txt: '"E desde que o Imperador morreu", ele toca a marca, "ela arde e não queima. Como fogo pintado."' }
      ],
      op: [
        { t: 'Dizer que talvez a marca esteja dizendo a verdade', teste: { per: 'persuasao', cd: 13 }, ok: 'conversa_ok', falha: 'fim' },
        { t: 'Oferecer água para a marca', ir: 'fim' },
        { t: 'Ficar em silêncio ao lado dele', ir: 'fim' }
      ]
    },
    conversa_ok: {
      txt: ['"A verdade", repete Teodric. Ele ri, um riso curto, de quem levou um soco. "Ninguém nunca me disse que a verdade doía tanto quanto a mentira." Ele veste o gibão de novo.'],
      fx: [{ soma: 'h_teo_racha', v: 1 }],
      op: [
        { t: 'Deixá-lo pensar', ir: 'fim' },
        { t: 'Bater no ombro dele', ir: 'fim' }
      ]
    },
    fim: {
      txt: ['Teodric se levanta do parapeito. "Me mandam para o Acampamento Rubro agora", diz. "Recrutar lanceiros para a linha de Ferro na Planície." A boca dele fica dura. "Comprar, melhor dizendo."'],
      fx: [{ flag: 'h_teo_e2' }, { missao: 'h_inquisidor', etapa: 2 }],
      op: [
        { t: 'Dizer que vão aparecer por lá', fim: true },
        { t: 'Perguntar o que ele quer dizer com comprar', fim: true },
        { t: 'Despedir-se', fim: true }
      ]
    }
  }
});

/* =====================================================================
   TEODRIC 3: MENINOS DE LANÇA (Acampamento Rubro)
   ===================================================================== */
C.chegada('acampamento_rubro', { cena: 'h_teo_acampamento', se: [{ flag: 'h_teo_e2' }, { nivel: 4 }, { semFlag: 'h_teo_e3' }].concat(H3_TEO_VIVO), uma: true });

C.cena('h_teo_acampamento', {
  t: 'Meninos de Lança',
  nos: {
    ini: {
      txt: [
        'No meio do Acampamento Rubro, entre a tenda do ferreiro e a dos curativos, há um cercado de corda. Dentro, uns trinta meninos de doze anos, sentados na lama, com os pés amarrados uns aos outros. Um homem ruivo e grande, de colete de couro e dentes de ouro, apregoa: "Lanceiros novinhos! Carregam lança, carregam água, carregam corpo! Não comem muito!"',
        'Teodric está diante do cercado com um saco de moedas e um papel de requisição: trinta lanceiros para a linha de Ferro no Campo das Mil Espadas. O mercador, Gaspar Ruivo, conta os meninos com a ponta da bota.',
        'Na Planície, os soldados que morrem levantam na manhã seguinte e voltam para a linha. Os meninos que carregam as lanças, não. Esses ficam caídos onde caem, porque ninguém mandou levantar.'
      ],
      extra: [
        { se: { imp: 'ferro', v: 'morto' }, txt: 'A requisição tem o selo de um Imperador que já morreu. Teodric cumpre assim mesmo, porque ninguém mandou parar.' },
        { se: { aspecto: 'guerra', v: 'destruido' }, txt: 'Dizem que desde que a Guerra foi destruída ninguém mais morre na linha de frente. Mas a linha continua lá, e os mercadores continuam vendendo meninos para segurar as lanças.' },
        { se: { flag: 'h_teo_desobedeceu' }, txt: 'Teodric está mais magro. Uma carta com o selo do Inquisidor-Mor aparece dobrada no cinto dele, e ele não a abriu.' }
      ],
      op: [
        { t: 'Perguntar a Teodric de onde ele veio', teste: { per: 'intuicao', cd: 13, quem: 'melhor' }, ok: 'origem', falha: 'origem_falha' },
        { t: 'Comprar a liberdade dos meninos', se: { ouro: 100 }, fx: [{ ouro: -100 }], ir: 'comprados' },
        { t: 'Desafiar Gaspar Ruivo e seus homens', luta: { inim: [['capitao_bandido', 1], ['bandido', 4]], ok: 'gaspar', fuga: 'fuga', titulo: 'O mercador de meninos' } },
        { t: 'Soltar os meninos à noite, escondidos', teste: { per: 'furtividade', cd: 14, quem: 'grupo' }, ok: 'soltos', falha: 'soltos_falha' },
        { t: 'Deixar Teodric levar os meninos', ir: 'levados' }
      ]
    },
    origem: {
      txt: [
        'Teodric olha para um menino na beira do cercado, de cabelo raspado e joelho ralado, que encara o chão sem piscar. {ator} vê o que se passa no rosto do Inquisidor antes mesmo que ele fale.',
        '"Eu estava num cercado assim", diz Teodric. "Neste mesmo acampamento. Meu pai recebeu quatro moedas. Carreguei lança por três anos na Planície. Dos trinta do meu cercado, voltaram dois."',
        'Ele segura o papel de requisição com tanta força que ele amassa.'
      ],
      fx: [{ flag: 'h_teo_lanceiro' }],
      op: [
        { t: 'Pedir que ele rasgue a requisição', teste: { per: 'persuasao', cd: 12 }, ok: 'rasga', falha: 'nao_rasga' },
        { t: 'Não dizer nada e esperar o que ele faz', ir: 'espera' }
      ]
    },
    origem_falha: {
      txt: ['Teodric responde seco: "De Durnhal. Como todo mundo que importa." E volta a contar moedas com Gaspar.'],
      op: [
        { t: 'Comprar a liberdade dos meninos', se: { ouro: 100 }, fx: [{ ouro: -100 }], ir: 'comprados' },
        { t: 'Desafiar Gaspar Ruivo', luta: { inim: [['capitao_bandido', 1], ['bandido', 4]], ok: 'gaspar', fuga: 'fuga', titulo: 'O mercador de meninos' } },
        { t: 'Deixar Teodric levar os meninos', ir: 'levados' }
      ]
    },
    espera: {
      txt: ['Teodric fica muito tempo parado. Gaspar Ruivo pigarreia. "Inquisidor? O preço é por cabeça. Se demorar, sobe."'],
      op: [
        { t: 'Pedir agora que ele rasgue a requisição', teste: { per: 'persuasao', cd: 11 }, ok: 'rasga', falha: 'nao_rasga' },
        { t: 'Mandar Gaspar calar a boca', ir: 'rasga_gaspar' }
      ]
    },
    rasga_gaspar: {
      txt: ['Gaspar abre a boca para responder e vê a cara de Teodric. Fecha. O Inquisidor rasga a requisição em quatro pedaços, devagar, e deixa cair na lama.'],
      fx: [{ soma: 'h_teo_racha', v: 1 }],
      op: [
        { t: 'Ver o que vem depois', ir: 'rasga' },
        { t: 'Sorrir para Gaspar', ir: 'rasga' }
      ]
    },
    rasga: {
      txt: [
        'Teodric rasga a requisição. Depois tira a espada e corta a corda que amarra os pés dos meninos, um por um, enquanto Gaspar grita que vai mandar carta a Ferrumgard.',
        '"Mande", diz Teodric. "Assino embaixo." Ele dá o saco de moedas da Inquisição ao menino de joelho ralado. "Divide com os outros. Vão para o sul, longe da Planície."'
      ],
      fx: [{ flag: 'h_teo_rasgou' }, { soma: 'h_teo_racha', v: 1 }, { rep: 'povo', v: 2 }, { rep: 'ferro', v: -1 }, { xp: 300 }],
      op: [
        { t: 'Ajudar a soltar os meninos', ir: 'conversa' },
        { t: 'Ficar de olho nos homens de Gaspar', ir: 'conversa' }
      ]
    },
    nao_rasga: {
      txt: ['"Se eu rasgar, amanhã vem outro Inquisidor e compra o dobro", diz Teodric. "E não vai olhar para a cara deles." Ele paga Gaspar e manda desamarrar os meninos para a marcha.'],
      op: [
        { t: 'Comprar a liberdade dos meninos com o próprio dinheiro', se: { ouro: 100 }, fx: [{ ouro: -100 }], ir: 'comprados' },
        { t: 'Atacar Gaspar antes que a marcha saia', luta: { inim: [['capitao_bandido', 1], ['bandido', 4]], ok: 'gaspar', fuga: 'fuga', titulo: 'O mercador de meninos' } },
        { t: 'Deixar a marcha sair', ir: 'levados' }
      ]
    },
    comprados: {
      txt: ['Gaspar Ruivo conta as moedas duas vezes, mordendo cada uma. "Negócio feito", diz, satisfeito. "Volto em um mês com outros trinta. Sempre tem."', 'Os meninos ficam parados no cercado aberto, sem saber para onde ir. Teodric olha para vocês como se olhasse alguém fazendo uma coisa ao mesmo tempo boa e inútil. Depois rasga a requisição. "Se vocês podem pagar por eles, eu posso não levar."'],
      fx: [{ flag: 'h_teo_rasgou' }, { soma: 'h_teo_racha', v: 1 }, { rep: 'povo', v: 1 }, { xp: 300 }],
      op: [
        { t: 'Mandar os meninos para o sul', ir: 'conversa' },
        { t: 'Prometer a Gaspar que, se voltar, morre', ir: 'conversa' }
      ]
    },
    gaspar: {
      txt: ['Gaspar Ruivo está caído na lama com os dentes de ouro espalhados em volta. Os homens dele fugiram. Os meninos olham, sem chorar, como quem já viu coisa pior.', 'Teodric não ajudou nem atrapalhou. Agora se aproxima, recolhe um dente de ouro do chão e o examina. "Ele vendeu meu cercado também", diz. "Ou o pai dele. Tinha o mesmo dente." Ele rasga a requisição.'],
      fx: [{ flag: 'h_teo_rasgou' }, { soma: 'h_teo_racha', v: 1 }, { rep: 'povo', v: 2 }, { xp: 300 }],
      op: [
        { t: 'Soltar os meninos', ir: 'conversa' },
        { t: 'Revistar os bolsos de Gaspar', fx: [{ ouro: 40 }], ir: 'conversa' }
      ]
    },
    fuga: {
      txt: ['Vocês recuam pelo acampamento, sangrando. Os homens de Gaspar riem. À tarde, a marcha sai: trinta meninos atrás de Teodric, em fila, de pés soltos agora, porque não há para onde correr.'],
      op: [
        { t: 'Seguir a marcha de longe', ir: 'levados' },
        { t: 'Desistir', ir: 'levados' }
      ]
    },
    soltos: {
      txt: ['À noite, o acampamento bebe. Vocês cortam a corda do cercado no escuro e os meninos fogem em silêncio, de mãos dadas, pela vala do sul. Pela manhã, Gaspar urra.', 'Teodric olha o cercado vazio. Depois olha para vocês, do outro lado do acampamento, e guarda a requisição no bolso sem dizer nada.'],
      fx: [{ soma: 'h_teo_racha', v: 1 }, { rep: 'povo', v: 2 }, { xp: 300 }],
      op: [
        { t: 'Ir falar com ele', ir: 'conversa' },
        { t: 'Evitar o Inquisidor', ir: 'conversa' }
      ]
    },
    soltos_falha: {
      txt: ['Um dos homens de Gaspar não estava tão bêbado. O grito acorda o acampamento. Os meninos ficam no cercado, e vocês ficam cercados.'],
      op: [
        { t: 'Lutar', luta: { inim: [['capitao_bandido', 1], ['bandido', 4]], ok: 'gaspar', fuga: 'fuga', titulo: 'O mercador de meninos' } },
        { t: 'Fugir na escuridão', ir: 'fuga' }
      ]
    },
    levados: {
      txt: ['A marcha sai para o Campo das Mil Espadas. Os meninos vão em fila, calados. Na manhã seguinte, a linha de Ferro recebe trinta lanças novas. Na outra manhã, dezenove. Ninguém conta depois disso.', 'Teodric volta sozinho ao acampamento três dias mais tarde. Não fala com ninguém.'],
      fx: [{ rep: 'ferro', v: 1 }],
      op: [
        { t: 'Ir falar com ele', ir: 'conversa' },
        { t: 'Deixá-lo em paz', ir: 'conversa' }
      ]
    },
    conversa: {
      txt: ['Teodric encontra vocês na Tenda do Corte, já de noite. Tem a carta do Inquisidor-Mor aberta na mão.'],
      extra: [
        { se: { cont: ['h_teo_racha', '>=', 3] }, txt: '"Fui chamado a Ferrumgard para prestar contas", diz. "Desobediência, perda de requisição, amizade com hereges." Ele dobra a carta. "Na Avenida das Cem Forcas tem sempre uma corda livre."' },
        { se: { cont: ['h_teo_racha', '<', 3] }, txt: '"Fui chamado a Ferrumgard", diz. "Promoção. Braço direito do Inquisidor-Mor." Ele não parece contente. "Querem que eu limpe Brumafunda de hereges. Começando pela abadia." Ele olha para vocês. "E por quem anda com eles."' }
      ],
      fx: [{ flag: 'h_teo_e3' }, { missao: 'h_inquisidor', etapa: 3 }],
      op: [
        { t: 'Dizer que vão encontrá-lo em Ferrumgard', fim: true },
        { t: 'Pedir que ele não vá', fim: true },
        { t: 'Pagar uma bebida a ele e ficar calado', fim: true }
      ]
    }
  }
});

/* =====================================================================
   TEODRIC 4: FERRUMGARD (quatro jeitos de terminar)
   ===================================================================== */
C.chegada('ferrumgard', { cena: 'h_teo_julgamento', se: [{ flag: 'h_teo_e3' }, { nivel: 5 }, { semFlag: 'h_teo_e4' }, H3_FERRO_DE_PE, { cont: ['h_teo_racha', '>=', 3] }].concat(H3_TEO_VIVO), uma: true });
C.chegada('ferrumgard', { cena: 'h_teo_mor', se: [{ flag: 'h_teo_e3' }, { nivel: 5 }, { semFlag: 'h_teo_e4' }, H3_FERRO_DE_PE, { cont: ['h_teo_racha', '<', 3] }].concat(H3_TEO_VIVO), uma: true });
C.chegada('ferrumgard', { cena: 'h_teo_caos', se: [{ flag: 'h_teo_e3' }, { nivel: 5 }, { semFlag: 'h_teo_e4' }, { imp: 'ferro', v: 'morto' }].concat(H3_TEO_VIVO), uma: true });
C.chegada('ferrumgard', { cena: 'h_teo_nova_lei', se: [{ flag: 'h_teo_e3' }, { nivel: 5 }, { semFlag: 'h_teo_e4' }, { ou: [{ imp: 'ferro', v: 'coroado' }, { imp: 'ferro', v: 'reformado' }] }].concat(H3_TEO_VIVO), uma: true });

C.cena('h_teo_julgamento', {
  t: 'A Avenida das Cem Forcas',
  nos: {
    ini: {
      txt: [
        'A Avenida das Cem Forcas sobe a montanha até o portão de Ferrumgard. Cada forca tem uma placa: o crime e o nome. Na nonagésima nona, a corda está nova, e a placa ainda não foi pintada.',
        'Teodric Hale está de pé numa plataforma de pedra, de mãos amarradas nas costas, sem gibão, com a marca do Juramento à mostra. Diante dele, num estrado, um homem de manto negro e cabelo oleoso lê a acusação com prazer: o Inquisidor-Mor Varo Kesh. Desobediência no Lazareto. Requisição rasgada. Convivência com hereges.',
        '"O réu tem algo a dizer?" Teodric olha para a multidão, acha vocês, e diz: "Não. Eu jurei."'
      ],
      op: [
        { t: 'Mostrar ao tribunal o livro dos atestados do Lazareto', se: { flag: 'h_teo_atestados' }, ir: 'livro' },
        { t: 'Defender Teodric diante do tribunal com a própria Lei', teste: { per: 'persuasao', cd: 15 }, ok: 'defesa_ok', falha: 'defesa_falha' },
        { t: 'Invadir a plataforma e arrancar Teodric dali', luta: { inim: [['inquisidor', 1], ['juramentado', 2]], ok: 'resgate', fuga: 'enforcado', titulo: 'A Avenida das Cem Forcas' } },
        { t: 'Assistir à execução', ir: 'enforcado' }
      ]
    },
    livro: {
      txt: [
        'Vocês sobem no estrado com o livro de Lúcio Dorn aberto na página certa. Dois terços para a Casa do Inquisidor-Mor. Varo Kesh fica cinza. A multidão, que veio ver um enforcamento, começa a murmurar o nome dele.',
        'A Lei de Ferro é a Lei de Ferro: um juiz que lucra com a sentença quebrou o próprio juramento. O escrivão do tribunal, um velho de óculos, confere o selo do livro três vezes. Depois se levanta. "Varo Kesh", diz, com a voz tremendo, "a forca noventa e nove está vazia."'
      ],
      fx: [{ flag: 'h_varo_enforcado' }, { soma: 'h_teo_racha', v: 1 }, { rep: 'ferro', v: 1 }, { rep: 'povo', v: 2 }],
      op: [
        { t: 'Ver Varo Kesh subir na forca dele', ir: 'livre' },
        { t: 'Ir direto desamarrar Teodric', ir: 'livre' }
      ]
    },
    defesa_ok: {
      txt: ['Vocês falam da Lei como Teodric falaria: um juramento a um juiz que mente não obriga ninguém, e um Inquisidor que desobedece a uma ordem injusta obedece a uma Lei maior. A multidão escuta. O escrivão escuta. Até os juramentados escutam.', 'O tribunal não absolve Teodric. Exila. "Fora de Durnhal até o fim da vida", lê o escrivão. "Sem marca, sem posto, sem nome." Teodric ouve como quem ouve a própria morte, e então, devagar, como quem ouve a própria vida.'],
      fx: [{ soma: 'h_teo_racha', v: 1 }],
      op: [
        { t: 'Esperar Teodric descer', ir: 'livre' },
        { t: 'Subir e cortar as cordas dele', ir: 'livre' }
      ]
    },
    defesa_falha: {
      txt: ['Varo Kesh ri de vocês, e a multidão ri junto, porque é o que se faz em Ferrumgard. "Hereges defendendo o réu", diz o Inquisidor-Mor. "Melhor prova não há." Ele faz um sinal ao carrasco.'],
      op: [
        { t: 'Invadir a plataforma', luta: { inim: [['inquisidor', 1], ['juramentado', 2]], ok: 'resgate', fuga: 'enforcado', titulo: 'A Avenida das Cem Forcas' } },
        { t: 'Não fazer nada', ir: 'enforcado' }
      ]
    },
    resgate: {
      txt: ['O Inquisidor que guardava a plataforma está caído de cara na pedra. Os juramentados recuam. Vocês cortam as cordas de Teodric. Ele esfrega os pulsos e olha para a Avenida das Cem Forcas, para a cidade onde nasceu, para a montanha onde o Pilar da Lei arde.', '"Agora eu sou um fugitivo", diz. "Igual a vocês."'],
      fx: [{ rep: 'ferro', v: -2 }],
      op: [
        { t: 'Correr para fora da cidade com ele', ir: 'livre' },
        { t: 'Esperar que ele decida', ir: 'livre' }
      ]
    },
    livre: {
      txt: ['Fora das muralhas de Ferrumgard, Teodric para na estrada. Arranca do pescoço o cordão com a insígnia de Inquisidor e o joga no barranco. A marca no peito ninguém arranca.', '"Eu não sei mais o que é a Lei", diz. "Sei o que não é. Isso já é alguma coisa." Ele olha para vocês. "Vocês andam para algum lugar. Posso andar junto, até descobrir para onde eu ando?"'],
      op: [
        { t: 'Aceitar Teodric no grupo', fx: [{ aliado: 'teodric' }, { flag: 'h_teodric_aliado' }, { flag: 'h_teo_e4' }, { missao: 'h_inquisidor', fim: 'concluida' }, { xp: 500 }], fim: true },
        { t: 'Dizer que ele precisa achar a própria estrada', fx: [{ flag: 'h_teo_partiu' }, { flag: 'h_teo_e4' }, { missao: 'h_inquisidor', fim: 'concluida' }, { xp: 400 }], fim: true }
      ]
    },
    enforcado: {
      txt: ['O alçapão abre. Teodric não chuta. Jurou não chutar. A corda da forca noventa e nove estica e fica parada, e um pintor sobe numa escada para escrever a placa: "Desobediência. Teodric Hale."', 'À noite, quando vocês passam pela avenida, ele ainda está lá. Os mortos de Durnhal não descansam, e o corpo de Teodric abre e fecha as mãos amarradas devagar, como quem tenta lembrar de alguma coisa.'],
      fx: [{ flag: 'h_teodric_morto' }, { flag: 'h_teo_e4' }, { missao: 'h_inquisidor', fim: 'falhou' }],
      op: [
        { t: 'Subir na forca à noite e cortar a corda', teste: { per: 'furtividade', cd: 14 }, ok: 'corta', falha: 'corta_falha' },
        { t: 'Ir embora de Ferrumgard', fim: true }
      ]
    },
    corta: {
      txt: ['Ninguém vê. Vocês descem Teodric da forca e o enterram fora da cidade, de bruços, com dois pregos nos tornozelos, do jeito de Brumafunda. Na cova, deixam a insígnia de Inquisidor. Ele parou de mexer as mãos quando a terra cobriu o rosto.'],
      fx: [{ rep: 'povo', v: 1 }],
      op: [
        { t: 'Dizer algumas palavras', fim: true },
        { t: 'Partir em silêncio', fim: true }
      ]
    },
    corta_falha: {
      txt: ['Um juramentado de guarda grita da guarita. Vocês fogem pela avenida, deixando Teodric pendurado entre as cem forcas, mexendo as mãos.'],
      op: [
        { t: 'Fugir', fim: true },
        { t: 'Prometer voltar um dia', fim: true }
      ]
    }
  }
});

C.cena('h_teo_mor', {
  t: 'O Braço Direito do Inquisidor-Mor',
  nos: {
    ini: {
      txt: [
        'Teodric espera vocês no portão de Ferrumgard, de capa nova, com a insígnia de prata do Inquisidor-Mor costurada no peito, por cima da marca. Doze juramentados atrás dele.',
        '"Tenho ordem de prender vocês", diz, sem rodeio. "Convivência com a heresia da Morte Una. A Lei dá a todo condenado um dia de vantagem antes da caçada. Eu vim entregar o dia pessoalmente."'
      ],
      extra: [{ se: { flag: 'h_fiador' }, txt: 'Ele olha para a marca no peito de quem jurou como fiador na Forca Alta. "Você, eu não posso caçar. Você jurou. Vai ter que vir comigo quando a Lei chamar."' }],
      op: [
        { t: 'Mostrar a ele o livro dos atestados do Lazareto', se: { flag: 'h_teo_atestados' }, ir: 'livro' },
        { t: 'Tentar convencê-lo de que a Lei dele está podre', teste: { per: 'persuasao', cd: 17 }, ok: 'virou', falha: 'cacada' },
        { t: 'Atacá-lo aqui, no portão', luta: { inim: [['teodric_inimigo', 1], ['juramentado', 2]], ok: 'vencido', fuga: 'cacada', titulo: 'O portão de Ferrumgard' } },
        { t: 'Aceitar o dia de vantagem e partir', ir: 'cacada' }
      ]
    },
    livro: {
      txt: ['Teodric lê o livro do Lazareto parado no portão, com os doze homens esperando atrás. O rosto não muda. Mas a mão que segura o livro fica branca.', '"Varo Kesh", diz por fim. "Meu mestre." Ele fecha o livro. "Vocês sabiam disso desde o Lazareto e guardaram para agora."'],
      op: [
        { t: 'Dizer que guardaram para o dia em que ele precisasse', teste: { per: 'persuasao', cd: 13 }, ok: 'virou', falha: 'cacada' },
        { t: 'Dizer que a Lei é dele, não de vocês: ele que decida', ir: 'virou' }
      ]
    },
    virou: {
      txt: ['Teodric arranca a insígnia de prata do peito, e o fio rasga o tecido até a marca. Joga a insígnia aos pés dos juramentados. "Digam ao Inquisidor-Mor que o braço direito dele foi cortado", diz. "Por ele mesmo."', 'Os juramentados se olham, e nenhum se mexe. Teodric passa entre eles, na direção de vocês. "Vou com vocês. Se quiserem."'],
      op: [
        { t: 'Aceitar Teodric no grupo', fx: [{ aliado: 'teodric' }, { flag: 'h_teodric_aliado' }, { flag: 'h_teo_e4' }, { missao: 'h_inquisidor', fim: 'concluida' }, { xp: 500 }], fim: true },
        { t: 'Mandá-lo procurar o próprio caminho', fx: [{ flag: 'h_teo_partiu' }, { flag: 'h_teo_e4' }, { missao: 'h_inquisidor', fim: 'concluida' }, { xp: 400 }], fim: true }
      ]
    },
    vencido: {
      txt: ['Teodric cai de joelhos diante do portão de Ferrumgard, como caiu um dia na lama de Vau-das-Lápides. Os juramentados recuam. "De novo", diz, e quase ri. "Vocês sempre me derrubam quando eu estou certo."'],
      op: [
        { t: 'Matá-lo', fx: [{ flag: 'h_teodric_morto' }, { trevas: 1, em: 'escolher' }, { flag: 'h_teo_e4' }, { missao: 'h_inquisidor', fim: 'falhou' }, { rep: 'ferro', v: -2 }], fim: true },
        { t: 'Deixá-lo vivo e partir', fx: [{ flag: 'h_teodric_inimigo' }, { flag: 'h_teo_e4' }, { missao: 'h_inquisidor', etapa: 4 }, { rep: 'ferro', v: -1 }], fim: true },
        { t: 'Perguntar se ele ainda acha que está certo', ir: 'certo' }
      ]
    },
    certo: {
      txt: ['"Acho", diz Teodric, com sangue nos dentes. "Mas pela primeira vez na vida eu queria estar errado." Ele não se levanta.'],
      op: [
        { t: 'Estender a mão a ele', teste: { per: 'persuasao', cd: 14 }, ok: 'virou', falha: 'recusa' },
        { t: 'Deixá-lo ali', fx: [{ flag: 'h_teodric_inimigo' }, { flag: 'h_teo_e4' }, { missao: 'h_inquisidor', etapa: 4 }], fim: true }
      ]
    },
    recusa: {
      txt: ['Teodric olha a mão estendida e não pega. "Ainda não", diz. "Quando eu achar vocês na estrada, vai ser de espada na mão. Desculpem."'],
      fx: [{ flag: 'h_teodric_inimigo' }, { flag: 'h_teo_e4' }, { missao: 'h_inquisidor', etapa: 4 }],
      op: [
        { t: 'Ir embora', fim: true },
        { t: 'Dizer que vão estar esperando', fim: true }
      ]
    },
    cacada: {
      txt: ['Teodric acena com a cabeça, como quem fecha um contrato. "Um dia", diz. "Depois eu vou atrás de vocês. E eu nunca desisto por cansaço." Os juramentados abrem caminho.', 'Ele fica parado no portão até vocês sumirem na estrada. Não parece um caçador. Parece um homem que preferia estar indo junto.'],
      fx: [{ flag: 'h_teodric_inimigo' }, { flag: 'h_teo_e4' }, { missao: 'h_inquisidor', etapa: 4 }, { log: 'Teodric Hale jurou caçar o grupo.' }],
      op: [
        { t: 'Usar o dia de vantagem', fim: true },
        { t: 'Olhar para trás uma última vez', fim: true }
      ]
    }
  }
});

C.cena('h_teo_caos', {
  t: 'A Lei Morta',
  nos: {
    ini: {
      txt: [
        'Ferrumgard sem Imperador é uma cidade que acordou de um pesadelo e descobriu que o pesadelo era a única coisa que a segurava. Na Avenida das Cem Forcas, o povo corta os enforcados e pendura os juízes. As marcas no peito dos cidadãos esfriaram. Ninguém cumpre mais nada do que jurou: os credores são mortos pelos devedores, os guardas abrem as portas por uma moeda.',
        'No meio da avenida, sozinho, com a espada na mão e a gola aberta, Teodric Hale grita a Lei para uma multidão que não escuta. "Ninguém toca no escrivão! Ele tem direito a julgamento!" Uma pedra acerta a testa dele. Ele continua de pé.'
      ],
      op: [
        { t: 'Ajudar Teodric a proteger o escrivão da multidão', luta: { inim: [['bandido', 4], ['capitao_bandido', 1]], ok: 'protegido', fuga: 'fuga', titulo: 'A avenida sem Lei' } },
        { t: 'Puxar Teodric para fora da avenida antes que o matem', teste: { per: 'atletismo', cd: 13 }, ok: 'puxado', falha: 'puxado_falha' },
        { t: 'Deixá-lo lá e entrar na cidade', fx: [{ flag: 'h_teodric_morto' }, { flag: 'h_teo_e4' }, { missao: 'h_inquisidor', fim: 'falhou' }, { log: 'Teodric Hale morreu na Avenida das Cem Forcas, defendendo uma Lei que já tinha morrido.' }], fim: true }
      ]
    },
    protegido: {
      txt: ['A multidão recua diante de vocês e de Teodric, ombro a ombro. O escrivão, um velho de óculos, chora agarrado ao livro do tribunal. Teodric limpa o sangue da testa. "A Lei morreu", diz, e a voz quebra. "Eu senti. A marca esfriou no meu peito como uma brasa jogada na neve."'],
      op: [
        { t: 'Dizer que a Lei morreu, mas ele não', teste: { per: 'persuasao', cd: 13 }, ok: 'junto', falha: 'perdido' },
        { t: 'Contar a verdade: o Imperador caiu por causa do que vocês fizeram', ir: 'confessa' }
      ]
    },
    puxado: {
      txt: ['Vocês arrastam Teodric pela gola até um beco, enquanto ele grita para ser solto. Lá dentro, ele para de lutar de repente e senta no chão. "A marca esfriou", diz, com a mão no peito. "Eu jurei a uma coisa que não existe mais."'],
      op: [
        { t: 'Dizer que a Lei morreu, mas ele não', teste: { per: 'persuasao', cd: 13 }, ok: 'junto', falha: 'perdido' },
        { t: 'Contar que o Imperador caiu por causa do que vocês fizeram', ir: 'confessa' }
      ]
    },
    puxado_falha: {
      txt: ['Teodric é pesado e não quer sair. A multidão avança. Uma faca entra no flanco dele antes que vocês consigam afastá-la, e o sangue escorre pela perna até a pedra.'],
      fx: [{ dano: '2d6', t: 'cort', em: 'aleatorio' }],
      op: [
        { t: 'Lutar contra a multidão', luta: { inim: [['bandido', 4], ['capitao_bandido', 1]], ok: 'protegido', fuga: 'fuga', titulo: 'A avenida sem Lei' } },
        { t: 'Arrastá-lo de qualquer jeito', ir: 'puxado' }
      ]
    },
    confessa: {
      txt: ['Teodric escuta com o rosto parado. Quando vocês terminam, ele fica muito tempo olhando para as próprias mãos queimadas.'],
      extra: [{ se: { cont: ['h_teo_racha', '>=', 3] }, txt: '"Então foi assim", diz por fim. E começa a rir, um riso sem alegria que vira choro e volta a ser riso. "Eu passei a vida enforcando gente para segurar uma coisa que vocês derrubaram em um dia. E sabem o pior? Eu durmo melhor sem ela."' }],
      op: [
        { t: '[Teodric já tinha rachado] Esperar a resposta dele', se: { cont: ['h_teo_racha', '>=', 3] }, ir: 'junto' },
        { t: 'Pedir que ele não os odeie', teste: { per: 'persuasao', cd: 16 }, ok: 'junto', falha: 'odio' },
        { t: 'Aceitar o que vier', ir: 'odio' }
      ]
    },
    odio: {
      txt: ['Teodric se levanta. Não puxa a espada. "Vocês quebraram o mundo", diz. "Eu vou consertar do único jeito que sei." Ele vai embora pela avenida, entre os enforcados, sem olhar para trás.'],
      fx: [{ flag: 'h_teodric_inimigo' }, { flag: 'h_teo_e4' }, { missao: 'h_inquisidor', etapa: 4 }, { log: 'Teodric Hale jurou caçar o grupo.' }],
      op: [
        { t: 'Deixá-lo ir', fim: true },
        { t: 'Gritar o nome dele', fim: true }
      ]
    },
    junto: {
      txt: ['Teodric fica de pé. A espada continua na mão, mas a ponta está baixa. "Se a Lei morreu, alguém tem que lembrar como ela era quando servia para alguma coisa", diz. "Eu lembro." Ele olha para vocês. "Me deixem andar com vocês. Para eu ver se ainda presta para alguma coisa."'],
      op: [
        { t: 'Aceitar Teodric no grupo', fx: [{ aliado: 'teodric' }, { flag: 'h_teodric_aliado' }, { flag: 'h_teo_reagiu' }, { flag: 'h_teo_e4' }, { missao: 'h_inquisidor', fim: 'concluida' }, { xp: 500 }], fim: true },
        { t: 'Dizer que ele precisa achar o próprio caminho', fx: [{ flag: 'h_teo_partiu' }, { flag: 'h_teo_e4' }, { missao: 'h_inquisidor', fim: 'concluida' }, { xp: 400 }], fim: true }
      ]
    },
    perdido: {
      txt: ['"Não sou nada sem ela", diz Teodric. "Vocês não entendem. Não tem homem por baixo da marca." Ele se levanta e vai para a montanha, para o Pilar apagado, onde a forja esfriou.', 'Vocês nunca mais o veem vivo.'],
      fx: [{ flag: 'h_teo_partiu' }, { flag: 'h_teo_e4' }, { missao: 'h_inquisidor', fim: 'falhou' }],
      op: [
        { t: 'Ir atrás dele', fim: true },
        { t: 'Deixá-lo ir', fim: true }
      ]
    },
    fuga: {
      txt: ['A multidão é grande demais. Vocês recuam por um beco, e quando olham para trás, Teodric sumiu no meio dela. Ouvem a voz dele gritando a Lei por mais um tempo. Depois não ouvem mais.'],
      fx: [{ flag: 'h_teodric_morto' }, { flag: 'h_teo_e4' }, { missao: 'h_inquisidor', fim: 'falhou' }],
      op: [
        { t: 'Ir embora de Ferrumgard', fim: true },
        { t: 'Voltar à avenida quando a multidão dispersar', fim: true }
      ]
    }
  }
});

C.cena('h_teo_nova_lei', {
  t: 'A Lei Nova',
  nos: {
    ini: {
      txt: ['Teodric encontra vocês na estrada de Ferrumgard, a pé, sem escolta, de gibão velho. A marca no peito está diferente: não arde mais. Ele parece mais velho e mais leve, como um homem que largou uma carga depois de carregar por muito tempo.'],
      extra: [
        { se: { imp: 'ferro', v: 'coroado' }, txt: 'Ele olha para quem de vocês carrega agora a coroa de Ferro, e se ajoelha na terra da estrada. "A Lei tem um rosto novo", diz. "Não sei se gosto dele. Mas jurei servir a Lei, e não o homem que a usava."' },
        { se: { imp: 'ferro', v: 'reformado' }, txt: '"Mudaram a Lei", diz ele. "Os juramentos voltaram a ser escolha. As forcas da avenida estão vazias." Ele balança a cabeça. "Eu não sei viver num mundo onde eu posso escolher. Ninguém me ensinou."' }
      ],
      op: [
        { t: 'Convidar Teodric a vir com vocês', fx: [{ aliado: 'teodric' }, { flag: 'h_teodric_aliado' }, { flag: 'h_teo_reagiu' }, { flag: 'h_teo_e4' }, { missao: 'h_inquisidor', fim: 'concluida' }, { xp: 500 }], fim: true },
        { t: 'Dizer que ele está livre para ir aonde quiser', fx: [{ flag: 'h_teo_partiu' }, { flag: 'h_teo_e4' }, { missao: 'h_inquisidor', fim: 'concluida' }, { xp: 400 }], fim: true },
        { t: 'Perguntar o que ele quer, agora que pode escolher', ir: 'quer' }
      ]
    },
    quer: {
      txt: ['Teodric pensa muito antes de responder. "Quero ver o fim do que vocês começaram", diz. "E quero estar do lado de alguém, pela primeira vez, porque escolhi."'],
      op: [
        { t: 'Aceitá-lo no grupo', fx: [{ aliado: 'teodric' }, { flag: 'h_teodric_aliado' }, { flag: 'h_teo_reagiu' }, { flag: 'h_teo_e4' }, { missao: 'h_inquisidor', fim: 'concluida' }, { xp: 500 }], fim: true },
        { t: 'Dizer que ainda não é hora', fx: [{ flag: 'h_teo_partiu' }, { flag: 'h_teo_e4' }, { missao: 'h_inquisidor', fim: 'concluida' }, { xp: 400 }], fim: true }
      ]
    }
  }
});

/* ---------- Teodric caçador ---------- */
C.evento({ id: 'h_ev_teo_cacada', reg: ['durnhal', 'brumafunda', 'planicie_rubra', 'vale_putrido', 'terra_magra'], p: 4, se: [{ flag: 'h_teodric_inimigo' }, { nivel: 6 }, { semFlag: 'h_teo_fim' }, { semFlag: 'h_teodric_morto' }], cena: 'h_teo_cacada', uma: true });

C.cena('h_teo_cacada', {
  t: 'O Inquisidor na Estrada',
  nos: {
    ini: {
      txt: [
        'Na saída de uma ponte, alguém espera de pé no meio da estrada, sem se esconder. Teodric Hale, de armadura escura e espada grande, com dois juramentados atrás. Ele cumpriu a promessa: nunca desistiu por cansaço.',
        '"Eu podia ter emboscado vocês dez vezes", diz. "Não é assim que a Lei faz. A Lei avisa." Ele ergue a espada. "Estou avisando."'
      ],
      extra: [{ se: { imp: 'ferro', v: 'morto' }, txt: 'A marca no peito dele está fria há meses. Ele caça vocês mesmo assim, porque foi a última coisa que jurou.' }],
      op: [
        { t: 'Lutar', luta: { inim: [['teodric_inimigo', 1], ['juramentado', 2]], ok: 'vencido', fuga: 'fuga', titulo: 'O Inquisidor na estrada' } },
        { t: 'Baixar as armas e falar com ele', teste: { per: 'persuasao', cd: 16 }, ok: 'conversa', falha: 'luta_mesmo' },
        { t: '[Fiador da Forca Alta] Lembrá-lo de que um dos seus jurou a Lei', se: { flag: 'h_fiador' }, teste: { per: 'persuasao', cd: 13 }, ok: 'conversa', falha: 'luta_mesmo' }
      ]
    },
    luta_mesmo: {
      txt: ['"Palavras", diz Teodric. "Eu já ouvi todas." E avança.'],
      op: [
        { t: 'Lutar', luta: { inim: [['teodric_inimigo', 1], ['juramentado', 2]], ok: 'vencido', fuga: 'fuga', titulo: 'O Inquisidor na estrada' } },
        { t: 'Fugir pela ponte', ir: 'fuga' }
      ]
    },
    conversa: {
      txt: ['Teodric para a dois passos de vocês, com a espada ainda erguida. Vocês falam de Vau-das-Lápides, da forca, do Lazareto, dos meninos. De tudo o que ele viu ao lado de vocês e fingiu não ver.', 'A espada desce devagar. "Eu não sei mais por que estou caçando vocês", diz. "Só sei que jurei."'],
      op: [
        { t: 'Dizer que um juramento a uma coisa errada não é Lei', teste: { per: 'persuasao', cd: 14 }, ok: 'aliado', falha: 'partiu' },
        { t: 'Dizer que ele pode ir embora em paz', ir: 'partiu' }
      ]
    },
    aliado: {
      txt: ['Teodric enfia a espada grande na terra da estrada e a deixa ali, de pé, como uma lápide. "Então eu quebro meu último juramento", diz. "Que seja por vocês." Os dois juramentados se olham e vão embora sem ele.'],
      fx: [{ aliado: 'teodric' }, { flag: 'h_teodric_aliado' }, { limpa: 'h_teodric_inimigo' }, { flag: 'h_teo_fim' }, { missao: 'h_inquisidor', fim: 'concluida' }, { xp: 600 }],
      op: [
        { t: 'Dar a ele uma arma nova', fim: true },
        { t: 'Seguir viagem com Teodric', fim: true }
      ]
    },
    partiu: {
      txt: ['Teodric balança a cabeça. "Ainda não", diz. Vira as costas e vai embora pela estrada, devagar. Os juramentados vão atrás. Vocês nunca mais o veem.'],
      fx: [{ limpa: 'h_teodric_inimigo' }, { flag: 'h_teo_partiu' }, { flag: 'h_teo_fim' }, { missao: 'h_inquisidor', fim: 'concluida' }, { xp: 300 }],
      op: [
        { t: 'Ver ele sumir na curva', fim: true },
        { t: 'Gritar um adeus', fim: true }
      ]
    },
    vencido: {
      txt: ['Teodric cai de costas na estrada, com a armadura amassada e a espada longe. Os juramentados estão mortos. Ele olha para o céu, respirando com dificuldade. "Pela terceira vez", diz. "Acho que a Lei está tentando me dizer alguma coisa."'],
      op: [
        { t: 'Terminar o serviço', fx: [{ flag: 'h_teodric_morto' }, { limpa: 'h_teodric_inimigo' }, { flag: 'h_teo_fim' }, { trevas: 1, em: 'escolher' }, { missao: 'h_inquisidor', fim: 'falhou' }, { log: 'Teodric Hale morreu na estrada.' }], fim: true },
        { t: 'Estender a mão a ele', teste: { per: 'persuasao', cd: 13 }, ok: 'aliado', falha: 'partiu' },
        { t: 'Deixá-lo na estrada, vivo, e ir embora', ir: 'partiu' }
      ]
    },
    fuga: {
      txt: ['Vocês fogem pela ponte. Teodric não corre atrás: ele nunca corre. Vai achar vocês de novo, em outro dia, em outra estrada.'],
      op: [
        { t: 'Seguir viagem olhando para trás', fim: true },
        { t: 'Rir de nervoso', fim: true }
      ]
    }
  }
});
/* depois de uma fuga, a caçada volta */
C.evento({ id: 'h_ev_teo_cacada2', reg: ['durnhal', 'brumafunda', 'planicie_rubra', 'vale_putrido', 'terra_magra', 'aelvarin', 'ermo_branco'], p: 2, se: [{ flag: 'h_teodric_inimigo' }, { nivel: 7 }, { semFlag: 'h_teo_fim' }, { semFlag: 'h_teodric_morto' }], cena: 'h_teo_cacada' });

/* ---------- Teodric reage ao destino do Imperador de Ferro ---------- */
C.gatilho({ id: 'h_g_teo_ferro', se: [{ aliado: 'teodric' }, { semFlag: 'h_teo_reagiu' }, { ou: [{ imp: 'ferro', v: 'morto' }, { imp: 'ferro', v: 'coroado' }, { imp: 'ferro', v: 'reformado' }] }], cena: 'h_teo_ferro', uma: true });

C.cena('h_teo_ferro', {
  t: 'A Marca no Peito',
  nos: {
    ini: {
      txt: ['No acampamento, à noite, Teodric tira o gibão e fica olhando a marca do Juramento à luz do fogo. Ela mudou.'],
      extra: [
        { se: { imp: 'ferro', v: 'morto' }, txt: 'Esfriou. Não arde mais, não queima, não dói. É só uma cicatriz velha. "O Imperador morreu", diz ele, sem precisar que ninguém conte. "Eu senti. Como uma vela apagando dentro do peito."' },
        { se: { imp: 'ferro', v: 'coroado' }, txt: 'Brilha de leve, com uma cor nova, e ele olha para quem de vocês usa a coroa de Ferro. "Agora é você quem arde aqui dentro", diz, com uma voz que não é de raiva nem de alegria.' },
        { se: { imp: 'ferro', v: 'reformado' }, txt: 'Está mais clara, quase apagada. "Mudaram a Lei", diz. "Os juramentos voltaram a ser escolha." Ele ri, sem graça. "Eu nunca escolhi nenhum."' },
        { se: { imp: 'ferro', v: 'aliado' }, txt: 'Arde mais forte, e ele faz uma careta. "Vocês fizeram aliança com Aurelian", diz. "A Lei agora anda com vocês. Eu ando com vocês. Não sei mais quem segue quem."' }
      ],
      fx: [{ flag: 'h_teo_reagiu' }],
      op: [
        { t: 'Perguntar o que ele vai fazer agora', ir: 'agora' },
        { t: 'Sentar ao lado dele em silêncio', ir: 'agora' }
      ]
    },
    agora: {
      txt: ['"Ficar", diz Teodric, depois de muito tempo. "Se vocês ainda quiserem. Eu já desobedeci a todo mundo que mandava em mim. Agora só falta obedecer a alguém que eu escolhi."'],
      extra: [{ se: { cont: ['h_teo_racha', '<', 3] }, txt: 'Mas a mão dele não larga a marca, e o olhar vai para o norte, para Durnhal, como se alguém o chamasse de lá.' }],
      op: [
        { t: 'Dizer que querem', fim: true },
        { t: 'Dizer que ele pode voltar para casa, se precisar', fx: [{ semAliado: 'teodric' }, { limpa: 'h_teodric_aliado' }, { flag: 'h_teo_partiu' }], fim: true }
      ]
    }
  }
});

/* =====================================================================
   MARA CORDASAL E A MENINA DO FAROL
   ===================================================================== */
C.acao('porto_ossos', { t: 'Procurar a Capitã Mara Cordasal', cena: 'h_mara_porto', se: [{ flag: 'prologo_fim' }, { semFlag: 'h_mara_conheceu' }], ico: 'fala' });

C.cena('h_mara_porto', {
  t: 'A Viúva Salgada',
  nos: {
    ini: {
      txt: [
        'A Viúva Salgada é uma escuna baixa e negra, de velas remendadas, amarrada no pilar mais afastado do cais de ossos. No convés, uma mulher de uns quarenta anos, braços de estivador e uma cicatriz que corta a sobrancelha, descarrega caixotes de peixe com os marujos.',
        'Os caixotes têm furos de respiro. De dentro de um deles, um par de olhos de criança espia {lider} pela fresta e some.',
        '"Mara Cordasal", diz a mulher, sem largar o caixote. "Se é peixe que querem, não tenho. Se é passagem, tenho. Se é para me entregar ao Coral, vão ter que nadar mais rápido que eu."'
      ],
      op: [
        { t: 'Perguntar o que tem nos caixotes', ir: 'caixotes' },
        { t: 'Pedir passagem para as ilhas', ir: 'passagem' },
        { t: 'Perguntar se ela conhece um sineiro chamado Corvin', ir: 'corvin' }
      ]
    },
    caixotes: {
      txt: [
        '"Peixe", diz Mara. Depois olha para os lados e abre a tampa de um. Dentro, três crianças encolhidas, magras, com sal na pele. "Peixe pequeno, das ilhas do sul. A lua nova é em seis dias. Em cada ilha, uma criança vai para a pedra. Os pais dessas pagaram para não ser a deles."',
        '"E as que não pagaram?"',
        '"Ficaram lá", diz Mara, e fecha a tampa. "Eu tenho um barco, não uma frota. E o barco come."'
      ],
      op: [
        { t: 'Perguntar quanto custa salvar uma criança', ir: 'preco' },
        { t: 'Dizer que isso é comércio de gente', ir: 'comercio' }
      ]
    },
    preco: {
      txt: ['"Quarenta peças", diz Mara. "Comida, suborno para a patrulha do Coral, o risco de ser afogada viva se me pegarem." Ela enxuga a testa. "Já baixei para trinta, umas vezes. Para vinte, uma vez. Nunca de graça."', 'Ela diz isso olhando o mar, e por um instante parece que está falando de uma vez específica.'],
      op: [
        { t: 'Observar o que ela não está dizendo', teste: { per: 'intuicao', cd: 13, quem: 'melhor' }, ok: 'preco_intu', falha: 'passagem' },
        { t: 'Pedir passagem para as ilhas', ir: 'passagem' }
      ]
    },
    preco_intu: {
      txt: ['{ator} conhece a cara da culpa. Mara não tem medo de patrulha nem de afogamento. Tem um nome preso na garganta, de alguém que ela não levou porque faltou dinheiro. É por isso que conta os caixotes com tanto cuidado.'],
      fx: [{ flag: 'h_mara_culpa' }],
      op: [
        { t: 'Perguntar quem foi', ir: 'corvin' },
        { t: 'Deixar quieto e pedir passagem', ir: 'passagem' }
      ]
    },
    comercio: {
      txt: ['"É", diz Mara, sem se ofender. "O Coral cobra uma criança por ilha por lua. Eu cobro quarenta peças por criança. Um de nós dois devolve as crianças vivas." Ela cospe no mar. "Vão julgar outro."'],
      op: [
        { t: 'Pedir desculpas', ir: 'passagem' },
        { t: 'Perguntar se ela conhece um sineiro chamado Corvin', ir: 'corvin' }
      ]
    },
    passagem: {
      txt: ['"Levo vocês ao Palácio Afogado, se tiverem coragem de pedir audiência à Imperatriz. Ou a qualquer ilha que pagar o frete." Mara apoia o cotovelo na amurada. "Tem uma que eu não gosto de ir. A Ilha do Farol. Não é longe. Tem um farol que nunca acende e uma velha cega que cuida dele."', '"Por que não gosta?" Mara demora a responder. "Porque lá uma vez eu disse não para um homem."'],
      op: [
        { t: 'Perguntar quem era esse homem', ir: 'corvin' },
        { t: 'Combinar a passagem e deixar para outro dia', ir: 'fim_sem' }
      ]
    },
    corvin: {
      txt: [
        'Mara fica parada com o caixote nos braços. Depois o põe no convés com muito cuidado, como se pudesse quebrar.',
        '"Corvin Malachar", diz. "O sineiro da Ilha do Farol. Ele tinha uma filha de sete anos, Lira. Faz oito anos, o nome dela saiu na sorte da lua nova. Ele veio me procurar na véspera com doze peças. Eu cobrava quarenta." Ela olha para as mãos. "Disse para ele voltar quando tivesse o resto."',
        '"Ele voltou na manhã seguinte, com as quarenta. Tinha vendido a casa. Era tarde." Mara pega o caixote de novo. "Não sei o que aconteceu com ele. Não quero saber."'
      ],
      extra: [{ se: { flag: 'ato2' }, txt: 'Quando vocês contam o que Corvin virou, Mara fecha os olhos. "Então eu ajudei a fazer isso também", diz.' }],
      fx: [{ flag: 'h_mara_contou' }, { soma: 'h_saber', v: 1 }],
      op: [
        { t: 'Pedir que ela leve vocês à Ilha do Farol', ir: 'farol' },
        { t: 'Contar a ela onde Corvin vive agora', se: { semFlag: 'ato2' }, ir: 'corvin_vive' },
        { t: 'Não dizer nada', ir: 'farol' }
      ]
    },
    corvin_vive: {
      txt: ['"Em Brumafunda?" Mara se apoia na amurada. "A um dia de barco daqui. Oito anos." Ela ri, um riso feio. "Ele nunca veio me cobrar. Eu teria preferido que viesse."'],
      op: [
        { t: 'Pedir que ela leve vocês à Ilha do Farol', ir: 'farol' },
        { t: 'Dizer que talvez ele não a culpe', ir: 'farol' }
      ]
    },
    farol: {
      txt: ['"Vocês querem ver a ilha", diz Mara. "Ver as pedras. Perguntar." Ela assente devagar. "A velha do farol, Isaura, sabe mais do que todo mundo. Dizem que o mar devolve alguma coisa de cada criança que leva. Uma pérola. Eu nunca tive coragem de perguntar se a de Lira voltou."', '"Eu levo vocês. Quando quiserem. É só me procurar no cais."'],
      fx: [{ flag: 'h_mara_conheceu' }, { flag: 'h_farol_revelado' }, { descobre: 'ilha_farol' }, { missao: 'h_farol', etapa: 0 }],
      op: [
        { t: 'Partir agora para a ilha', ir: 'partir' },
        { t: 'Agradecer e voltar outro dia', fim: true }
      ]
    },
    partir: {
      txt: ['Mara grita ordens, os marujos soltam as amarras e a Viúva Salgada sai do cais de ossos para o mar cinzento. As crianças dos caixotes ficam no porto, com uma mulher que as leva para algum lugar que Mara não diz.'],
      op: [
        { t: 'Ficar na proa, olhando o mar', fx: [{ dias: 1 }, { viajar: 'ilha_farol' }], fim: true },
        { t: 'Ajudar os marujos nas velas', fx: [{ dias: 1 }, { viajar: 'ilha_farol' }], fim: true }
      ]
    },
    fim_sem: {
      txt: ['"Quando quiserem", diz Mara. "Vinte peças até o Palácio. Ou trabalho no convés, se o bolso estiver vazio. Eu não pergunto nome."'],
      fx: [{ flag: 'h_mara_conheceu' }, { flag: 'h_farol_revelado' }, { descobre: 'ilha_farol' }],
      op: [
        { t: 'Despedir-se', fim: true },
        { t: 'Voltar mais tarde para perguntar do homem', fim: true }
      ]
    }
  }
});

C.acao('porto_ossos', { t: 'Embarcar na Viúva Salgada', cena: 'h_mara_passagem', se: { flag: 'h_mara_conheceu' }, ico: 'porta' });

C.cena('h_mara_passagem', {
  t: 'Passagem na Viúva Salgada',
  nos: {
    ini: {
      txt: ['Mara está no convés, contando caixotes. "Para onde?"'],
      extra: [{ se: { flag: 'h_mara_aliada' }, txt: '"Para vocês, de graça", ela acrescenta. "Já paguei minha dívida com o mar. Vocês pagaram a de vocês comigo."' }],
      op: [
        { t: 'Pagar vinte peças até o Palácio Afogado', se: { ouro: 20 }, fx: [{ ouro: -20 }, { dias: 2 }, { viajar: 'palacio_afogado' }], fim: true },
        { t: 'Pagar dez peças até a Ilha do Farol', se: { ouro: 10 }, fx: [{ ouro: -10 }, { dias: 1 }, { viajar: 'ilha_farol' }], fim: true },
        { t: '[Mara aliada] Pedir que ela leve vocês ao Palácio Afogado', se: { flag: 'h_mara_aliada' }, fx: [{ dias: 2 }, { viajar: 'palacio_afogado' }], fim: true },
        { t: 'Trabalhar no convés em troca da passagem até a Ilha do Farol', fx: [{ dias: 2 }, { viajar: 'ilha_farol' }, { dano: '1d4', t: 'cont', em: 'todos' }], fim: true },
        { t: 'Trabalhar no convés em troca da passagem até o Palácio Afogado', fx: [{ dias: 3 }, { viajar: 'palacio_afogado' }, { dano: '1d6', t: 'cont', em: 'todos' }], fim: true },
        { t: 'Desistir da viagem', fim: true }
      ]
    }
  }
});

C.chegada('ilha_farol', { cena: 'h_farol_ilha', se: { flag: 'h_farol_revelado' }, uma: true });

C.cena('h_farol_ilha', {
  t: 'A Ilha do Farol',
  nos: {
    ini: {
      txt: [
        'A Ilha do Farol é uma pedra cinzenta com casas de pescador grudadas como cracas. No alto, o farol: uma torre de pedra branca, sem luz, com a lanterna coberta por uma lona negra amarrada com correntes. Na praia, em fila, pedras furadas do tamanho de um homem, cada uma com uma corda nova enrolada.',
        'A lua nova é em três dias. Na porta da casa do mestre das pedras, um homem gordo de barba branca e anel de ouro, Abran Sal, pendurou um nome numa tabuleta: "Nilo, filho de Rosa". Uma mulher chora na escada, e ninguém a consola.',
        'Os pescadores olham para vocês de lado. Estranhos na lua nova dão azar.'
      ],
      fx: [{ missao: 'h_farol', etapa: 1 }],
      op: [
        { t: 'Perguntar pelos pescadores sobre a filha do antigo sineiro', teste: { per: 'persuasao', cd: 13 }, ok: 'conversa_ok', falha: 'conversa_falha' },
        { t: 'Subir até o farol e procurar a velha Isaura', ir: 'isaura' },
        { t: 'Ir falar com a mãe que chora na escada', ir: 'rosa' }
      ]
    },
    conversa_ok: {
      txt: ['Um velho pescador, de mãos tortas de rede, aceita falar por uma caneca de aguardente. "Lira, a filha do Corvin. Menina esperta. Saiu na sorte de oito anos atrás." Ele baixa a voz. "Saiu duas vezes, se quer saber. O nome dela tava duas vezes no saco do Abran."', '"Por quê?" O velho dá de ombros. "O Corvin não pagou o Abran. Ninguém que não paga o Abran fica com o nome uma vez só."'],
      fx: [{ flag: 'h_abran_sorte' }, { flag: 'h_lira_verdade' }],
      op: [
        { t: 'Ir confrontar Abran Sal', ir: 'abran' },
        { t: 'Subir até o farol', ir: 'isaura' }
      ]
    },
    conversa_falha: {
      txt: ['Os pescadores viram as costas. "Não se fala de quem foi para a pedra", diz uma mulher, fechando a janela. "Dá azar e dá afogado."'],
      op: [
        { t: 'Subir até o farol', ir: 'isaura' },
        { t: 'Ir falar com a mãe que chora na escada', ir: 'rosa' }
      ]
    },
    rosa: {
      txt: ['Rosa tem as mãos rachadas de sal e os olhos inchados. "Nilo tem sete anos", diz, sem que ninguém pergunte. "O Abran falou que, se eu der dez peças, ele tira o nome do saco na próxima. Mas essa é agora. Essa já saiu."', 'Ela agarra a manga de {lider}. "Vocês vieram no barco da Mara Cordasal, não vieram? Eu vi a vela preta."'],
      op: [
        { t: 'Prometer levar Nilo para longe no barco de Mara', ir: 'nilo' },
        { t: 'Dizer que não podem fazer nada', fx: [{ flag: 'h_nilo_abandonado' }], ir: 'rosa_nao' },
        { t: 'Perguntar sobre Abran Sal', ir: 'rosa_abran' }
      ]
    },
    rosa_nao: {
      txt: ['Rosa solta a manga. Não grita. Volta a sentar na escada, como se vocês nunca tivessem existido.'],
      op: [
        { t: 'Subir até o farol', ir: 'isaura' },
        { t: 'Ir falar com Abran Sal', ir: 'abran' }
      ]
    },
    rosa_abran: {
      txt: ['"Abran tira os nomes do saco", diz Rosa. "Quem paga, tem o nome tirado. Quem não paga, tem o nome posto de novo, duas, três vezes." Ela ri, feia. "A Imperatriz quer uma criança por lua. Não diz qual. Quem diz qual é o Abran."'],
      fx: [{ flag: 'h_abran_sorte' }, { flag: 'h_lira_verdade' }],
      op: [
        { t: 'Ir confrontar Abran Sal', ir: 'abran' },
        { t: 'Prometer levar Nilo para longe', ir: 'nilo' }
      ]
    },
    abran: {
      txt: ['Abran Sal recebe vocês na sala melhor da ilha: tapete, louça de Sahrim, peixe defumado pendurado. Ele não nega nada. "A Imperatriz quer uma criança. Eu escolho a mais barata para a ilha", diz, servindo vinho. "Quem paga, ajuda a ilha. Quem não paga, também ajuda, de outro jeito. É matemática."', '"Lira?" Ele pensa. "A do sineiro. O pai se recusou a pagar e ainda se recusou a tocar o sino no Tributo. Mau exemplo. A ilha precisava de uma lição."'],
      op: [
        { t: 'Contar aos pescadores o que Abran faz', ir: 'abran_povo' },
        { t: 'Obrigar Abran a devolver o dinheiro às famílias e tirar o nome de Nilo', teste: { per: 'intimidacao', cd: 14 }, ok: 'abran_paga', falha: 'abran_ri' },
        { t: 'Aceitar o vinho e o ouro que ele oferece para irem embora', ir: 'abran_suborno' },
        { t: 'Matar Abran Sal ali mesmo', ir: 'abran_morto' }
      ]
    },
    abran_povo: {
      txt: [
        'Vocês contam na praça, alto, para quem quiser ouvir. Os pescadores escutam em silêncio, e o silêncio vai ficando pesado como rede cheia. Alguém busca o saco das sortes na casa de Abran e despeja na areia: o nome de Nilo aparece quatro vezes. O de nenhum filho de família com barco aparece.',
        'Arrastam Abran até as pedras furadas. Ele grita, oferece ouro, chama a Imperatriz. Amarram-no numa pedra com a corda nova que era para Nilo e o empurram no mar na maré alta. Ninguém chora.'
      ],
      fx: [{ flag: 'h_abran_morto' }, { trevas: 1, em: 'lider' }, { rep: 'povo', v: 1 }, { rep: 'veu', v: -1 }],
      op: [
        { t: 'Ver a água se fechar', ir: 'depois_abran' },
        { t: 'Virar as costas antes', ir: 'depois_abran' }
      ]
    },
    abran_paga: {
      txt: ['Abran olha nos olhos de {ator} e entende que dessa vez a matemática é outra. Abre um baú embaixo da cama: ouro, muito, de oito anos de sortes. Vocês o fazem distribuir na praça, casa por casa, e queimar o saco das sortes na frente de todos.', 'Na próxima lua, a ilha vai tirar a sorte de novo. Mas pela primeira vez cada nome vai estar lá uma vez só.'],
      fx: [{ flag: 'h_abran_humilhado' }, { rep: 'povo', v: 2 }, { xp: 200 }],
      op: [
        { t: 'Subir até o farol', ir: 'isaura' },
        { t: 'Ir contar a Rosa', ir: 'nilo' }
      ]
    },
    abran_ri: {
      txt: ['Abran ri. "Vocês vão embora no barco da Mara. Eu fico. A Imperatriz fica. O mar fica." Ele toca uma sineta, e quatro pescadores grandes entram com arpões.'],
      op: [
        { t: 'Sair sem briga', ir: 'isaura' },
        { t: 'Contar a verdade na praça, então', ir: 'abran_povo' }
      ]
    },
    abran_suborno: {
      txt: ['Abran enche a bolsa de {lider} com moedas e uma pérola pequena, sem brilho, de outra criança. "Para a viagem", diz. "E para a boca fechada."'],
      fx: [{ ouro: 60 }, { trevas: 2, em: 'lider' }, { rep: 'povo', v: -1 }],
      op: [
        { t: 'Subir até o farol', ir: 'isaura' },
        { t: 'Ir embora da casa sem olhar para trás', ir: 'isaura' }
      ]
    },
    abran_morto: {
      txt: ['A lâmina entra fácil na barriga gorda. Abran senta no tapete, surpreso, segurando o vinho. Morre devagar, olhando a louça de Sahrim. Quando os pescadores entram, ninguém pergunta nada: só olham o saco das sortes caído do bolso dele.'],
      fx: [{ flag: 'h_abran_morto' }, { trevas: 2, em: 'ator' }, { rep: 'veu', v: -1 }],
      op: [
        { t: 'Limpar a lâmina na cortina', ir: 'depois_abran' },
        { t: 'Mostrar o saco aos pescadores', ir: 'depois_abran' }
      ]
    },
    depois_abran: {
      txt: ['A ilha fica quieta pelo resto do dia. À tarde, os pescadores apagam o nome de Nilo da tabuleta. Ninguém escreve outro. Ainda.'],
      op: [
        { t: 'Subir até o farol', ir: 'isaura' },
        { t: 'Procurar Rosa e o menino', ir: 'nilo' }
      ]
    },
    nilo: {
      txt: ['Nilo é miúdo, de cabelo queimado de sol, e não entende por que a mãe chora tanto. Rosa abraça o menino com força e o entrega a {lider}. "Na Viúva Salgada", diz. "Longe. Qualquer lugar."', 'Um pescador velho vê a cena da porta. "Se esse menino sair da ilha", avisa, "o mar vem buscar outro. Ou vem buscar todo mundo. A Imperatriz não aceita troco."'],
      op: [
        { t: 'Levar Nilo para o barco de Mara', ir: 'nilo_barco' },
        { t: 'Devolver Nilo à mãe e não se meter', fx: [{ flag: 'h_nilo_abandonado' }], ir: 'isaura' }
      ]
    },
    nilo_barco: {
      txt: [
        'Mara recebe o menino sem uma palavra e o esconde num caixote de peixe com furos de respiro. Não cobra nada. Vocês notam.',
        'Naquela noite, a maré sobe mais do que devia. Da água preta, na praia das pedras furadas, saem afogados: pescadores mortos há anos, inchados, com algas no cabelo, vindo pela areia na direção das casas, como quem vem cobrar.'
      ],
      fx: [{ flag: 'h_nilo_salvo' }, { rep: 'veu', v: -2 }],
      op: [
        { t: 'Defender as casas dos pescadores', luta: { inim: [['afogado', 3]], ok: 'mare_ok', fuga: 'mare_fuga', titulo: 'A maré que cobra' } },
        { t: 'Defender só o caminho até o barco', luta: { inim: [['afogado', 2]], ok: 'mare_barco', fuga: 'mare_fuga', titulo: 'A maré que cobra' } }
      ]
    },
    mare_ok: {
      txt: ['Os afogados voltam ao mar, em pedaços. As casas estão de pé. De manhã, os pescadores olham vocês com uma mistura de raiva e gratidão. "Na próxima lua", diz o velho pescador, "a ilha tira a sorte de novo. Vocês vão estar aqui?"', 'Ninguém responde.'],
      fx: [{ rep: 'povo', v: 1 }, { xp: 200 }],
      op: [
        { t: 'Subir até o farol', ir: 'isaura' },
        { t: 'Prometer que alguém vai acabar com o Tributo', fx: [{ flag: 'h_prometeu_tributo' }], ir: 'isaura' }
      ]
    },
    mare_barco: {
      txt: ['Vocês seguram o caminho até o cais. Atrás de vocês, ouvem portas sendo arrombadas e gritos nas casas dos pescadores. De manhã, falta uma família inteira na ilha. A casa está aberta, cheia de algas.', 'Nilo está a salvo no barco. A ilha não perdoa.'],
      fx: [{ rep: 'povo', v: -1 }, { trevas: 1, em: 'lider' }],
      op: [
        { t: 'Subir até o farol', ir: 'isaura' },
        { t: 'Não conseguir olhar para os pescadores', ir: 'isaura' }
      ]
    },
    mare_fuga: {
      txt: ['Vocês recuam até o barco. A maré leva duas casas antes do amanhecer. Nilo está a salvo. Duas famílias não estão.'],
      fx: [{ rep: 'povo', v: -2 }],
      op: [
        { t: 'Subir até o farol de manhã', ir: 'isaura' },
        { t: 'Ficar no barco até a hora de subir', ir: 'isaura' }
      ]
    },
    isaura: {
      txt: [
        'A escada do farol tem cento e doze degraus, e no alto, sentada ao lado da lanterna coberta, está Isaura: uma velha cega de olhos brancos, tecendo rede no escuro. "Vocês vieram por causa da menina do sineiro", diz, antes que alguém fale. "Todo mundo que sobe aqui vem por causa de uma criança."',
        '"O mar devolve um pedaço de cada uma", conta Isaura. "Uma pérola, com a última coisa que disseram. Elas ficam presas nas pedras furadas, lá no fundo, na maré mais baixa do ano. Que é amanhã." Ela sorri, sem dentes. "A de Lira deve estar lá. Ninguém nunca foi buscar."'
      ],
      extra: [{ se: { flag: 'h_nilo_salvo' }, txt: '"E vocês tiraram o menino da ilha", continua Isaura. "Bom. O mar vai ficar bravo lá embaixo. Tomem cuidado."' }],
      fx: [{ flag: 'h_farol_isaura' }, { flag: 'h_lira_verdade' }, { missao: 'h_farol', etapa: 2 }],
      op: [
        { t: 'Perguntar por que o farol nunca acende', ir: 'luz' },
        { t: 'Agradecer e esperar a maré baixa', fim: true }
      ]
    },
    luz: {
      txt: ['"Porque a Imperatriz proibiu", diz Isaura. "Luz no mar, à noite, chama os afogados para a praia. Os do Tributo também. Eles voltariam para casa. Ninguém aqui quer os filhos de volta do jeito que eles voltariam." Ela passa a mão na lona negra. "Eu acenderia. Mas eu sou velha e cega e tenho medo."'],
      op: [
        { t: 'Esperar a maré baixa', fim: true },
        { t: 'Dizer a Isaura que talvez um dia acendam', fim: true }
      ]
    }
  }
});

C.acao('ilha_farol', { t: 'Descer às pedras furadas na maré baixa', cena: 'h_farol_pedras', se: [{ flag: 'h_farol_isaura' }, { semFlag: 'h_perola_achada' }], ico: 'mao' });

C.cena('h_farol_pedras', {
  t: 'As Pedras Furadas',
  nos: {
    ini: {
      txt: [
        'Na maré mais baixa do ano, o mar recua tanto que deixa à mostra o fundo da enseada: um campo de pedras furadas, centenas, cobertas de alga e cracas, cada uma com um pedaço de corda podre ainda preso no furo.',
        'Entre elas, no lodo, há pontos de brilho pálido. Pérolas. Muitas. Cada uma do tamanho de um dente de criança.',
        'A água começa a voltar mais rápido do que devia. Vocês têm pouco tempo.'
      ],
      op: [
        { t: 'Procurar a pérola de Lira entre as outras', teste: { per: 'investigacao', cd: 14, quem: 'melhor' }, ok: 'acha', falha: 'nao_acha' },
        { t: 'Escutar as pérolas, uma por uma, até achar a voz certa', teste: { per: 'percepcao', cd: 13, quem: 'melhor' }, ok: 'acha', falha: 'nao_acha' },
        { t: 'Desistir e voltar antes da maré', fim: true }
      ]
    },
    nao_acha: {
      txt: ['Cada pérola que vocês pegam sussurra uma frase de criança. "Tô com frio." "Mãe?" "Eu não fiz nada." Nenhuma é a de Lira, e a água já chega nos joelhos. Da espuma, cabeças inchadas começam a surgir.'],
      op: [
        { t: 'Lutar e continuar procurando', luta: { inim: [['afogado', 2]], ok: 'acha_luta', fuga: 'fuga', titulo: 'As pedras furadas' } },
        { t: 'Mergulhar mais fundo, prendendo o fôlego', teste: { sv: 'con', cd: 13, quem: 'todos' }, falhaFx: [{ dano: '2d6', t: 'cont' }, { cond: 'envenenado' }], ok: 'acha', falha: 'fuga' }
      ]
    },
    acha_luta: {
      txt: ['Os afogados afundam de novo, desmanchados. Na pedra mais afastada, perto do canal, presa numa corda mais nova que as outras, há uma pérola um pouco maior. Brilha mais. Tem um risco pequeno, como um dente faltando.'],
      op: [
        { t: 'Pegar a pérola', ir: 'perola' },
        { t: 'Pegar a pérola e mais umas outras para devolver às famílias', fx: [{ flag: 'h_perolas_familias' }], ir: 'perola' }
      ]
    },
    acha: {
      txt: ['Na pedra mais afastada, perto do canal, presa numa corda mais nova que as outras, há uma pérola um pouco maior. Brilha mais. Tem um risco pequeno, como um dente faltando. Quando a mão de {ator} se aproxima, a água em volta esfria.', 'Da espuma, cabeças inchadas surgem. O mar não quer devolver essa.'],
      op: [
        { t: 'Lutar contra os afogados', luta: { inim: [['afogado', 2]], ok: 'perola', fuga: 'fuga', titulo: 'O mar não devolve' } },
        { t: 'Arrancar a pérola e correr para a praia', teste: { per: 'atletismo', cd: 14, quem: 'grupo' }, ok: 'perola', falha: 'arrancar_falha' }
      ]
    },
    arrancar_falha: {
      txt: ['A corrente puxa as pernas de alguém para o fundo, e mãos frias agarram tornozelos. Vocês saem do mar com a pérola, sangrando e cuspindo água.'],
      fx: [{ dano: '2d6', t: 'cont', em: 'aleatorio' }],
      op: [
        { t: 'Abrir a mão e olhar a pérola', ir: 'perola' },
        { t: 'Correr até a areia seca antes de olhar', ir: 'perola' }
      ]
    },
    perola: {
      txt: [
        'Na areia, com a água escorrendo, {ator} abre a mão. A pérola fala, com a voz de uma menina de sete anos que perdeu um dente da frente, assustada e tentando não estar:',
        '"Pai, não fica bravo com eles. Acende o farol, que eu acho o caminho."',
        'Depois, silêncio. A pérola repete a frase toda vez que alguém a segura. Só essa. Para sempre.'
      ],
      fx: [{ item: 'perola_lira' }, { flag: 'h_perola_achada' }, { missao: 'h_farol', etapa: 3 }, { xp: 400 }, { log: 'Encontraram a pérola de Lira nas pedras furadas da Ilha do Farol.' }],
      op: [
        { t: 'Subir ao farol com a pérola', cena: 'h_farol_luz' },
        { t: 'Guardar a pérola e voltar ao barco', fim: true },
        { t: 'Ouvir a frase de novo', ir: 'de_novo' }
      ]
    },
    de_novo: {
      txt: ['"Pai, não fica bravo com eles. Acende o farol, que eu acho o caminho." A mesma voz. O mesmo medo. A mesma coragem.'],
      op: [
        { t: 'Subir ao farol', cena: 'h_farol_luz' },
        { t: 'Guardar a pérola e voltar ao barco', fim: true }
      ]
    },
    fuga: {
      txt: ['A maré volta com força e vocês correm para a areia. A enseada fecha sobre as pedras furadas. Amanhã a água vai estar alta de novo. A maré mais baixa só volta no ano que vem, diz Isaura. Ou quando o mar quiser.'],
      op: [
        { t: 'Esperar outra maré baixa, custe o tempo que custar', fx: [{ dias: 5 }], fim: true },
        { t: 'Voltar ao barco', fim: true }
      ]
    }
  }
});

C.acao('ilha_farol', { t: 'Subir ao farol com a pérola', cena: 'h_farol_luz', se: [{ item: 'perola_lira' }, { semFlag: 'h_farol_aceso' }, { semFlag: 'h_farol_recusou' }], ico: 'olho' });

C.cena('h_farol_luz', {
  t: 'O Farol que Nunca Acende',
  nos: {
    ini: {
      txt: [
        'No alto do farol, Isaura escuta a pérola com a mão no peito. "Ela pediu", diz. "Pediu com a última coisa que tinha." A velha toca a lona negra e as correntes que prendem a lanterna. "Há óleo lá embaixo. Há fogo na minha lareira. Só falta alguém."',
        'Se o farol acender, os afogados do mar vão ver a luz. Todos. Os pescadores mortos e as crianças do Tributo. Isaura não sabe dizer o que eles vão fazer quando chegarem. Ninguém sabe. A Imperatriz proibiu por algum motivo.'
      ],
      op: [
        { t: 'Arrancar a lona e acender o farol', ir: 'acende' },
        { t: 'Não acender', ir: 'recusa_luz' }
      ]
    },
    recusa_luz: {
      txt: ['Isaura assente, sem julgar. "É sensato", diz. "Eu também nunca acendi." Ela volta a tecer a rede no escuro.'],
      fx: [{ flag: 'h_farol_recusou' }],
      op: [
        { t: 'Descer os cento e doze degraus', fim: true },
        { t: 'Prometer voltar quando tiverem coragem', fx: [{ limpa: 'h_farol_recusou' }], fim: true }
      ]
    },
    acende: {
      txt: [
        'As correntes caem. A lona voa com o vento. O óleo pega, a lente gira devagar, rangendo depois de décadas parada, e a luz corta a noite das Marés Cinzentas pela primeira vez em mais de cem anos.',
        'Lá embaixo, o mar se mexe. Da água, devagar, sobem formas pálidas. Pescadores mortos, mulheres de vestido de noiva, e crianças. Muitas. Andam pela água rasa na direção da praia, olhando para a luz.',
        'Os pescadores saem das casas com lampiões e arpões, e param. Uma mulher solta o arpão e corre para a água, gritando um nome.'
      ],
      fx: [{ flag: 'h_farol_aceso' }, { rep: 'veu', v: -2 }, { sino: 1 }],
      op: [
        { t: 'Descer até a praia', ir: 'praia' },
        { t: 'Ficar no alto, girando a lente, para a luz não parar', ir: 'praia' }
      ]
    },
    praia: {
      txt: [
        'As crianças do Tributo não atacam ninguém. Chegam à areia, olham as casas, olham os pais que ainda estão vivos, e deitam. Uma por uma. Deitam na areia molhada e param, como Ilvane disse que se para quando a Morte vem inteira. A luz do farol mostrou o caminho que elas não achavam.',
        'Mas não são só as crianças que viram a luz. Do canal fundo sobe uma coisa grande, de armadura de coral negro, com um tridente: um guarda do Palácio Afogado, vindo apagar o farol em nome da Imperatriz.'
      ],
      op: [
        { t: 'Enfrentar o guarda afogado na praia', luta: { inim: [['afogado_real', 1], ['afogado', 1]], ok: 'vitoria', fuga: 'apagado', titulo: 'O guarda da Imperatriz' } },
        { t: 'Proteger a escada do farol', luta: { inim: [['afogado_real', 1], ['afogado', 2]], ok: 'vitoria', fuga: 'apagado', titulo: 'A escada do farol' } }
      ]
    },
    vitoria: {
      txt: ['O guarda afogado afunda na areia, de armadura rachada. O farol continua aceso. Na praia, dezenas de formas pequenas deitadas na areia, quietas de verdade. Os pescadores ajoelham ao lado deles e choram como ninguém chora em Vaelmor, porque desta vez dá para enterrar.', 'Isaura desce os cento e doze degraus sozinha, devagar, e senta na areia. "Agora a Imperatriz vai lembrar desta ilha", diz. "Que lembre."'],
      fx: [{ xp: 500 }, { rep: 'povo', v: 2 }],
      op: [
        { t: 'Ajudar os pescadores a enterrar', fx: [{ dias: 1 }], fim: true },
        { t: 'Voltar ao barco antes que venha outro', fim: true }
      ]
    },
    apagado: {
      txt: ['O guarda afogado sobe a escada do farol e esmaga a lente com o tridente. A luz apaga. Na praia, algumas crianças já tinham deitado. As outras pararam no meio da água, olharam em volta, perdidas, e afundaram de novo.'],
      fx: [{ xp: 200 }],
      op: [
        { t: 'Ajudar a enterrar as que deitaram', fx: [{ dias: 1 }], fim: true },
        { t: 'Voltar ao barco', fim: true }
      ]
    }
  }
});

C.acao('porto_ossos', { t: 'Contar a Mara o que encontraram na ilha', cena: 'h_mara_volta', se: [{ flag: 'h_lira_verdade' }, { semFlag: 'h_mara_volta' }], ico: 'fala' });

C.cena('h_mara_volta', {
  t: 'O Que o Mar Devolveu',
  nos: {
    ini: {
      txt: ['Mara escuta tudo sentada num caixote, no convés vazio. Não interrompe. Quando vocês terminam, ela entra na cabine e volta com uma caixinha de lata. Dentro, doze peças de ouro, verdes de tempo.', '"As doze dele", diz. "Ele deixou no cais naquela noite, quando eu disse não. Nunca gastei." Ela fecha a caixa. "Eu cobrava quarenta. A diferença entre a vida da menina e a morte foi vinte e oito peças."'],
      extra: [
        { se: { item: 'perola_lira' }, txt: 'Vocês mostram a pérola. Mara não quer tocar. Escuta de longe, e na frase da menina, quando ela diz "não fica bravo com eles", Mara cobre o rosto com as duas mãos.' },
        { se: { flag: 'h_nilo_salvo' }, txt: '"O menino da ilha, o Nilo", diz ela depois. "Eu levei de graça. Foi o primeiro. Não sei se vai ter segundo."' },
        { se: { flag: 'h_farol_aceso' }, txt: '"Vi a luz do farol daqui do porto", diz. "A cidade inteira viu. Ninguém dormiu."' }
      ],
      fx: [{ flag: 'h_mara_volta' }, { missao: 'h_farol', fim: 'concluida' }, { xp: 300 }],
      op: [
        { t: 'Dizer que a culpa foi de Abran e da Imperatriz, não dela', ir: 'perdao' },
        { t: 'Dizer que ela precisa carregar isso', ir: 'carrega' },
        { t: 'Usar a culpa dela: exigir passagem de graça para sempre', ir: 'chantagem' }
      ]
    },
    perdao: {
      txt: ['Mara olha para vocês um tempo longo. "Não é perdão que eu quero", diz. "É fazer alguma coisa com o que sobrou." Ela guarda a caixinha de lata no bolso do casaco. "Vocês andam atrás de coisas grandes. Coisas que talvez acabem com o Tributo. Me levem. Eu sei navegar, sei brigar e sei ter vergonha. Uma das três vai servir."'],
      op: [
        { t: 'Aceitar Mara no grupo', fx: [{ aliado: 'mara' }, { flag: 'h_mara_aliada' }], fim: true },
        { t: 'Dizer que ela é mais útil no barco, salvando crianças', fx: [{ flag: 'h_mara_barco' }, { rep: 'povo', v: 1 }], fim: true }
      ]
    },
    carrega: {
      txt: ['"Eu carrego", diz Mara. "Faz oito anos." Ela se levanta. "A partir de hoje, quem não tiver quarenta peças viaja por trinta. Quem não tiver trinta, por vinte. Quem não tiver nada, viaja no caixote, de graça, e eu que me vire com a fome." Ela olha para vocês. "E se precisarem de mim para alguma coisa grande, sabem onde me achar."'],
      op: [
        { t: 'Chamar Mara para vir com vocês agora', fx: [{ aliado: 'mara' }, { flag: 'h_mara_aliada' }], fim: true },
        { t: 'Deixá-la com o barco e as crianças', fx: [{ flag: 'h_mara_barco' }, { rep: 'povo', v: 1 }], fim: true }
      ]
    },
    chantagem: {
      txt: ['Mara ri, e o riso é de desprezo. "Passagem de graça para sempre. Por uma menina morta." Ela cospe no convés. "Feito. Vocês e eu, agora, somos o mesmo tipo de gente." Ela entra na cabine e bate a porta.'],
      fx: [{ trevas: 1, em: 'lider' }, { flag: 'h_mara_aliada' }],
      op: [
        { t: 'Ir embora com o acordo', fim: true },
        { t: 'Bater na porta e pedir desculpas', fx: [{ limpa: 'h_mara_aliada' }, { trevas: -1, em: 'lider' }], fim: true }
      ]
    }
  }
});

/* ---------- Rumores do arco ---------- */
C.rumor({ reg: 'vale_putrido', txt: 'Um Inquisidor de Ferro chegou ao Lazareto da Ponte Negra com uma tocha e um papel. Dizem que vão queimar a Ala da Cal com os doentes dentro.', se: [{ flag: 'h_teo_e1' }, { semFlag: 'h_teo_e2' }] });
C.rumor({ reg: ['planicie_rubra', 'durnhal'], txt: 'O Inquisidor Teodric Hale foi visto no Acampamento Rubro, comprando lanceiros para a linha de Ferro. Meninos de doze anos, a quatro moedas cada.', se: [{ flag: 'h_teo_e2' }, { semFlag: 'h_teo_e3' }] });
C.rumor({ reg: '*', txt: 'Teodric Hale foi chamado a Ferrumgard. Uns dizem que para ser promovido. Outros, que para ser enforcado na Avenida das Cem Forcas.', se: [{ flag: 'h_teo_e3' }, { semFlag: 'h_teo_e4' }] });
C.rumor({ reg: ['durnhal', 'brumafunda'], txt: 'Teodric Hale levou uma herege da Morte Una para a gaiola da Forca Alta. A fogueira é na próxima sexta, depois dos enforcamentos.', se: [{ flag: 'h_ilvane_presa' }] });
C.rumor({ reg: '*', txt: 'Um Inquisidor de Ferro anda pelas estradas sozinho, caçando um grupo de forasteiros. Dizem que ele nunca embosca ninguém. Avisa antes.', se: { flag: 'h_teodric_inimigo' } });
C.rumor({ reg: 'mares_cinzentas', txt: 'Na Ilha do Farol, alguém acendeu o farol proibido. Os pescadores juram que as crianças do Tributo saíram do mar e deitaram na areia para morrer de verdade.', se: { flag: 'h_farol_aceso' } });
C.rumor({ reg: ['brumafunda', 'mares_cinzentas'], txt: 'A Capitã Mara Cordasal anda levando crianças das ilhas de graça. Os outros contrabandistas dizem que ela ficou louca. As mães dizem outra coisa.', se: { flag: 'h_mara_barco' } });
