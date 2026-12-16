/* Crônicas de Vaelmor — missões pessoais dos vínculos (parte 3: vila). */
'use strict';
C.arquivo('pessoais');

/* ==================== VILA: "Minha vila foi apagada dos mapas; eu sou a última lembrança dela." ==================== */

C.missao('p_vila', {
  n: 'O Nome que Sobrou', tipo: 'pessoal', vinculo: 'vila', reg: 'brumafunda', nv: 2, grupo: 'qualquer',
  desc: 'Descobrir para onde foi a vila apagada dos mapas e o que fazer com o que restou dela.',
  etapas: [
    'Na Encruzilhada da Forca, procurar nos mapas dos mascates o lugar onde ficava a vila.',
    'Ir à Estalagem do Meio-Caminho, na Terra Magra, e esperar a caravana de Vazios que segue para Sahrim (nível 4).',
    'Procurar no Posto da Brasa, no Cinzal, quem grava em vidro os nomes de lugares apagados (nível 6).',
    'Entrar sem companhia no Arquivo de Areia, a leste de Mil Espelhos, e achar o Corredor dos Recolhidos Integrais (nível 8).'
  ]
});

C.pnj('p_nebet', { n: 'Nebet', desc: 'Escrivão de recolhimento do Arquivo de Areia. Compra mapas velhos e queima na hora. Educado como uma lâmina.' });
C.pnj('p_hesham', { n: 'Hesham Dunar', desc: 'Capataz de caravana que leva Vazios para Sahrim e vende alguns pelo caminho.' });
C.pnj('p_safira', { n: 'Safira Cal', desc: 'Catadora velha do Posto da Brasa, com meia cara de vidro. Guarda numa adega os nomes de lugares que ninguém lembra.' });
C.pnj('p_ambarina', { n: 'Mestra Ambarina Lupa', desc: 'Gnoma que cataloga o Corredor dos Recolhidos Integrais do Arquivo há sessenta anos.' });

C.item('p_caco_nome', { n: 'Caco do Nome', k: 'chave', $: 0, desc: 'Vidro morno de Qal-Vitra com o nome de uma vila que não existe mais nos mapas.' });
C.item('p_frasco_manha', { n: 'Frasco com Cheiro de Casa', k: 'acessorio', vantPer: ['historia', 'intuicao'], magico: 1, $: 0, desc: 'Uma manhã inteira da vila apagada, numa garrafinha do Arquivo. Vantagem em História e Intuição.' });
C.efeito('p_vila_devolvida', { n: 'A Vila Devolvida', d: '+1 em Sabedoria e vantagem em Intuição. Duzentas pessoas lembram do seu rosto.', at: { sab: 1 }, vantPer: ['intuicao'] });
C.efeito('p_curador', { n: 'Curador do Lote', d: 'Vantagem em História e Investigação. Seu nome está no catálogo do Arquivo.', vantPer: ['historia', 'investigacao'] });

C.acao('encruzilhada', { t: 'Procurar a vila nos mapas dos mascates', cena: 'p_vila_1', vinculo: 'vila', se: { pessoal: 0, nivel: 2 }, ico: 'olho' });
C.acao('estalagem_meio', { t: 'Esperar a caravana de Vazios', cena: 'p_vila_2', vinculo: 'vila', se: { pessoal: 1, nivel: 4 }, ico: 'fala' });
C.acao('posto_brasa', { t: 'Perguntar por quem grava nomes de lugares apagados', cena: 'p_vila_3', vinculo: 'vila', se: { pessoal: 2, nivel: 6 }, ico: 'fala' });
C.acao('arquivo_areia', { t: 'Entrar no Arquivo como visitante', cena: 'p_vila_4', vinculo: 'vila', se: { pessoal: 3, nivel: 8 }, solo: true, ico: 'porta' });
C.rumor({ reg: 'brumafunda', txt: 'Na Encruzilhada da Forca, um escrivão de Sahrim compra mapas velhos e queima na hora, sem nem abrir. Paga bem.' });

C.cena('p_vila_1', {
  t: 'O Mapa Raspado',
  nos: {
    ini: {
      txt: [
        'Na Encruzilhada da Forca, quatro estradas se cruzam debaixo de uma forca de quatro braços, um para cada império. Hoje há um homem pendurado no braço de Sahrim, com moedas de vidro nos olhos. Ninguém sabe o crime: a placa foi raspada.',
        'Embaixo dele, uma mascate de mapas, Odete Régua, montou banca numa carroça: mapas de couro, de papel, de pano, rolos amarrados com barbante. {dono} pede o mapa da região onde ficava a vila. Odete abre três. Onde a vila deveria estar, há um rio, uma colina e nada.',
        'No quarto mapa, o mais velho, o pergaminho está mais fino num ponto, quase transparente. Raspado a faca. Do jeito que se raspa uma placa de forca.',
        'Do outro lado da carroça, um homem de túnica branca, com um disco de vidro no peito, espera com dois guardas de manto cor de areia e um braseiro aceso. — Compro mapas velhos — diz, educado. — Pago bem. Queimo na hora, para ninguém se confundir.'
      ],
      extra: [{ se: { grupo: [2, 6] }, txt: 'Os companheiros de {dono} conhecem a vila de ouvir falar na estrada. Agora, olhando o mapa, ninguém consegue lembrar o nome que {dono} disse tantas vezes.' }],
      fx: [{ missao: 'p_vila', etapa: 0 }],
      op: [
        { t: 'Comprar o mapa raspado antes dele (1 po)', se: { ouro: 1 }, mostrar: 'Falta dinheiro para o mapa.', fx: [{ ouro: -1 }], ir: 'mapa' },
        { t: 'Dizer o nome da vila em voz alta, para todo mundo ouvir', ir: 'nome' },
        { t: 'Perguntar ao homem de vidro por que ele queima mapas', ir: 'escrivao' },
        { t: 'Ir embora antes que o homem repare em você', fim: true }
      ]
    },
    nome: {
      txt: [
        '{dono} diz o nome. Uma vez, devagar. Odete franze a testa como quem ouve palavra de outra língua. Um carroceiro que passa nem vira a cabeça.',
        'Quando {dono} pede que alguém repita, ninguém consegue. As sílabas escorregam como sabão. Só uma pessoa na encruzilhada guardou o nome: o homem do disco de vidro. Ele já está escrevendo num caderno.'
      ],
      extra: [{ se: { grupo: [2, 6] }, txt: 'Os companheiros de {dono} tentam repetir também. Um deles chega perto, quase lá, e perde no meio. Fica pálido. Ninguém ri.' }],
      op: [
        { t: 'Ir tirar satisfação com o homem do caderno', ir: 'escrivao' },
        { t: 'Repetir o nome, mais alto', fx: [{ flag: 'p_vila_gritou' }], ir: 'escrivao' }
      ]
    },
    escrivao: {
      txt: [
        'Ele se apresenta: Nebet, escrivão de recolhimento do Arquivo de Areia, a serviço do tributo de Sahrim. Fala como quem explica uma receita de bolo.',
        '— Quando uma localidade deixa de pagar o tributo de lembranças, cobra-se a dívida inteira, de uma vez. Chamamos de tributo integral. Os moradores são recolhidos, o nome passa para o Arquivo e os mapas são corrigidos. É mais limpo assim. Nome solto confunde.',
        'Ele olha {dono} por cima do caderno, com interesse. — Mas às vezes sobra um resíduo. Alguém que estava longe no dia. Pessoa assim carrega um nome que não existe mais, e isso é irregular. Eu posso comprar o resíduo. Pago bem. Dói menos do que se imagina.'
      ],
      extra: [{ se: { flag: 'p_vila_gritou' }, txt: 'Ele sublinha alguma coisa no caderno, duas vezes. — E resíduo não deveria gritar nomes em encruzilhada.' }],
      op: [
        { t: 'Arrancar o caderno da mão dele', teste: { per: 'prestidigitacao', cd: 13 }, ok: 'livro', falha: 'briga' },
        { t: 'Atacar o escrivão e os guardas', luta: { inim: [['bandido', 3]], ok: 'livro' } },
        { t: 'Vender a ele um pedaço pequeno da lembrança, em troca do caminho', fx: [{ flag: 'p_vila_vendeu' }, { ouro: 2 }], ir: 'livro' }
      ]
    },
    mapa: {
      txt: [
        '{dono} ergue o mapa contra o sol. No ponto raspado, onde o pergaminho ficou fino como pele de cebola, a luz passa diferente. Restos de tinta que a faca não alcançou. Uma letra. Outra. O nome inteiro, ao contrário, como num espelho.',
        'Não era delírio. Nunca foi.',
        '— Esse mapa é irregular — diz o homem de vidro, já do lado de {dono}, com a mão estendida. — Vou ter de pedir que me entregue.'
      ],
      op: [
        { t: 'Entregar um mapa qualquer no lugar e guardar o certo', teste: { per: 'enganacao', cd: 12 }, ok: 'livro', falha: 'briga', okFx: [{ flag: 'p_vila_mapa' }] },
        { t: 'Recusar e encarar os guardas', fx: [{ flag: 'p_vila_mapa' }], luta: { inim: [['bandido', 3]], ok: 'livro' } },
        { t: 'Entregar o mapa e perguntar o que ele vai fazer com ele', ir: 'escrivao' }
      ]
    },
    briga: {
      txt: 'Os guardas de manto cor de areia sacam cimitarras curvas e finas. Odete Régua puxa a carroça para longe, xingando. O enforcado do braço de Sahrim balança com o vento, como se quisesse ver.',
      op: [
        { t: 'Lutar no meio da encruzilhada', luta: { inim: [['bandido', 3]], ok: 'livro' } },
        { t: 'Fugir pelo meio das carroças com o caderno que caiu aberto', fx: [{ flag: 'p_vila_fugiu' }], ir: 'livro' }
      ]
    },
    livro: {
      txt: [
        'O caderno de Nebet tem capa de couro branco e letra miúda. Numa página, o nome da vila de {dono}, raspado a faca até furar o papel, e ao lado, em letra caprichada: TRIBUTO INTEGRAL. MORADORES: 212. RECOLHIDOS AO OÁSIS DOS VAZIOS. RESÍDUOS EM TRÂNSITO: CARAVANAS DA ESTRADA DO MEIO, COM PARADA NA ESTALAGEM DO MEIO-CAMINHO.',
        'Duzentas e doze pessoas. {dono} sabe o nome de muitas delas. Talvez seja a única pessoa no mundo que sabe.'
      ],
      extra: [
        { se: { flag: 'p_vila_vendeu' }, txt: 'Nebet mostra a página de boa vontade, enquanto encosta um disco frio na têmpora de {dono}. Some alguma coisa. {dono} não sabe o quê. Fica a sensação de uma janela que alguém fechou num quarto vazio.' },
        { se: { flag: 'p_vila_mapa' }, txt: 'O mapa raspado está enrolado no fundo da mochila. É pouco. É prova.' },
        { se: { flag: 'p_vila_fugiu' }, txt: 'Na fuga, deu tempo de ler só essa página. Bastou.' }
      ],
      fx: [{ pessoal: 1 }, { missao: 'p_vila', etapa: 1 }, { xp: 200 }, { log: 'Os moradores da vila de {dono} foram recolhidos. As caravanas de Vazios param na Estalagem do Meio-Caminho.' }],
      op: [
        { t: 'Partir para a Terra Magra', fim: true },
        { t: 'Pagar a Odete para desenhar a vila de novo no mapa, com o nome', fx: [{ ouro: -0.5 }, { flag: 'p_vila_odete' }], fim: true },
        { t: 'Tirar as moedas de vidro dos olhos do enforcado', fx: [{ rep: 'memoria', v: -1 }], fim: true }
      ]
    }
  }
});

C.cena('p_vila_2', {
  t: 'A Caravana dos Vazios',
  nos: {
    ini: {
      txt: [
        'A Estalagem do Meio-Caminho não pertence a ninguém e atende a todos. A lei está pintada em cima da porta: AQUI DENTRO NINGUÉM MATA NINGUÉM. Do lado de fora, numa estaca, alguém pendurou a mão de quem esqueceu disso.',
        'Ao meio-dia chega a caravana. Trinta pessoas a pé, amarradas pela cintura por uma corda macia, de algodão, para não machucar. Andam sem reclamar. Sorriem para as mulas, para as moscas, para quem cospe nelas. São Vazios a caminho de Sahrim, e o capataz, um homem gordo de turbante sujo chamado Hesham Dunar, vende alguns pelo caminho.',
        '— Vazio não foge, não reclama, não lembra que apanhou ontem — diz Hesham ao feitor do Celeiro do Rei, que veio comprar braços para a colheita. — Trabalha até cair. Depois é só não dar comida.',
        'E {dono} vê o rosto. Um homem grande, de mãos queimadas de forja, barba grisalha cortada torta. Não há dúvida nenhuma: é Abel, o ferreiro da vila, o que deixava as crianças baterem no ferro frio. Ele está sorrindo para uma galinha.'
      ],
      extra: [{ se: { grupo: [2, 6] }, txt: 'Quem viaja com {dono} vê a cor sumir do rosto {dono.dele} e entende sem precisar perguntar.' }],
      op: [
        { t: 'Ir até Abel e dizer o nome dele', ir: 'abel' },
        { t: 'Falar com Hesham antes que o feitor feche negócio', ir: 'hesham' },
        { t: 'Esperar a noite, quando a caravana dorme do lado de fora', ir: 'noite' }
      ]
    },
    abel: {
      txt: [
        '— Abel — diz {dono}. O homem olha, educado, esperando o resto da frase. Não reconhece o nome. Não reconhece nada. Mas, quando {dono} pega a mão dele, o polegar procura sozinho o calo que todo ferreiro tem no indicador, e aperta.',
        'Na vila havia uma cantiga de forja, dessas de bater o martelo no tempo certo. Talvez alguma coisa dela tenha sobrado no corpo, onde o funil não alcança.'
      ],
      op: [
        { t: 'Cantar baixinho a cantiga de forja da vila', teste: { per: 'atuacao', cd: 14 }, ok: 'cancao', falha: 'hesham' },
        { t: 'Contar a ele da vila, devagar, sem esperar resposta', fx: [{ flag: 'p_vila_contou' }], ir: 'hesham' }
      ]
    },
    cancao: {
      txt: [
        '{dono} canta baixo, batendo o ritmo na mesa. Abel não canta. Mas, na quarta batida, a mão dele bate junto, no tempo certo, sem errar. Na sexta, os olhos dele se enchem de água, e ele não sabe por quê, e pede desculpas por isso.',
        '— Tem um frasco — diz ele de repente, com uma voz que não é a dele de agora. — Numa prateleira. Eu sinto ele. Como um dente que arrancaram.'
      ],
      fx: [{ flag: 'p_vila_cantou' }],
      op: [
        { t: 'Ir falar com Hesham', ir: 'hesham' },
        { t: 'Ficar com Abel até a caravana se deitar', ir: 'noite' }
      ]
    },
    hesham: {
      txt: [
        'Hesham Dunar recebe {dono} com um sorriso de dente de ouro. — Gostou do grandão? Bom de braço. O feitor do Celeiro ofereceu seis peças. Por oito, é seu. Com corda e tudo.',
        'Ele aponta o resto da fila com o queixo. — Ou leve todos, se tiver estômago e bolso. Mas aviso: solto na Terra Magra, Vazio morre de fome em três dias. Sorrindo. Eles não sabem pedir.',
        'E ri da cara de {dono}. — Tem uns doidos no Posto da Brasa, no Cinzal, que gravam nome de lugar apagado em vidro queimado. Se a sua vila tinha nome, talvez esteja lá. Eles vendem para gente sentimental.'
      ],
      extra: [{ se: { flag: 'p_vila_contou' }, txt: 'Ele ouviu tudo do balcão. — Não mexa na mercadoria com conversa — avisa. — Vazio que lembra um pedaço fica triste, e triste rende menos.' }],
      op: [
        { t: 'Pagar oito peças por Abel', se: { ouro: 8 }, mostrar: 'Falta dinheiro para comprar Abel.', fx: [{ ouro: -8 }, { flag: 'p_vila_abel' }], ir: 'final' },
        { t: 'Pechinchar ameaçando contar ao feitor que Abel tem febre', teste: { per: 'enganacao', cd: 14 }, ok: 'final', falha: 'noite', okFx: [{ ouro: -3 }, { flag: 'p_vila_abel' }] },
        { t: 'Dizer que vai pensar e esperar a noite', ir: 'noite' }
      ]
    },
    noite: {
      txt: [
        'Do lado de fora da estalagem, a lei não vale. A caravana dorme em volta de uma fogueira, ainda amarrada pela cintura. Dois guardas de Hesham jogam dados. Mais adiante, a carroça do feitor do Celeiro, com os braços que ele já comprou deitados na palha.',
        'Abel está entre os que dormem. Sorrindo, mesmo dormindo.'
      ],
      op: [
        { t: 'Atacar os guardas e cortar a corda da caravana inteira', luta: { inim: [['bandido', 4], ['capitao_bandido', 1]], ok: 'soltos' } },
        { t: 'Tirar só Abel da corda, no escuro', teste: { per: 'furtividade', cd: 14 }, ok: 'final', falha: 'pego', okFx: [{ flag: 'p_vila_abel' }] },
        { t: 'Deixar a caravana seguir e guardar só a cantiga', fx: [{ flag: 'p_vila_perdeu' }], ir: 'final' }
      ]
    },
    pego: {
      txt: 'A corda puxa a fila inteira quando Abel se levanta. Trinta Vazios acordam ao mesmo tempo, educados, sem entender. Um guarda grita. Hesham sai da estalagem enrolando o turbante.',
      op: [
        { t: 'Lutar ali mesmo, na beira do fogo', luta: { inim: [['bandido', 4], ['capitao_bandido', 1]], ok: 'soltos' } },
        { t: 'Largar Abel e voltar para dentro, onde ninguém mata ninguém', fx: [{ flag: 'p_vila_perdeu' }], ir: 'final' }
      ]
    },
    soltos: {
      txt: [
        'A corda de algodão é fácil de cortar. Difícil é o que vem depois. Os Vazios não fogem: ficam sentados em volta do fogo, esperando alguém dizer o que fazer. Hesham, amarrado num poste com o próprio turbante, ri até tossir. — Agora são seus. Todos. Boa sorte.',
        '{dono} passa a noite levando gente para dentro da estalagem, onde ninguém pode matar ninguém. De manhã, alguns já saíram andando para qualquer lado. A dona da estalagem promete sopa para os que ficarem. Por uma semana.'
      ],
      fx: [{ flag: 'p_vila_abel' }, { rep: 'povo', v: 1 }, { rep: 'memoria', v: -1 }],
      op: [
        { t: 'Deixar ouro para a sopa durar o inverno (5 po)', se: { ouro: 5 }, fx: [{ ouro: -5 }, { rep: 'povo', v: 1 }], ir: 'final' },
        { t: 'Partir com Abel ao nascer do sol', ir: 'final' },
        { t: 'Ficar mais um dia ajudando a acomodar todos', fx: [{ dias: 1 }], ir: 'final' }
      ]
    },
    final: {
      txt: [
        'O caminho agora tem duas pontas. No Posto da Brasa, no Cinzal, dizem que há quem grave em vidro os nomes de lugares apagados. E em algum lugar de Sahrim há uma prateleira com duzentos e doze frascos que doem como dente arrancado.'
      ],
      extra: [
        { se: { flag: 'p_vila_abel' }, txt: 'Abel segue com {dono} até a aldeia seguinte, onde um ferreiro aceita um ajudante que não fala e não cansa. Na despedida, Abel bate na mesa o ritmo da cantiga. Não sabe o que é. Bate certo.' },
        { se: { flag: 'p_vila_perdeu' }, txt: 'A caravana parte de madrugada. Abel vai no meio da fila, sorrindo para as mulas. Não olha para trás, porque não tem para quem.' }
      ],
      fx: [{ pessoal: 2 }, { missao: 'p_vila', etapa: 2 }, { xp: 400 }, { log: 'No Posto da Brasa, no Cinzal, há quem grave em vidro os nomes de lugares apagados.' }],
      op: [
        { t: 'Partir para o Cinzal', fim: true },
        { t: 'Escrever o nome da vila na parede da estalagem', fx: [{ rep: 'memoria', v: -1 }], fim: true },
        { t: 'Beber sozinh{dono.o} no balcão até a cantiga passar', fx: [{ ouro: -0.3 }], fim: true }
      ]
    }
  }
});

C.cena('p_vila_3', {
  t: 'A Adega dos Nomes',
  nos: {
    ini: {
      txt: [
        'O Posto da Brasa cheira a cabelo queimado. Os catadores voltam de Qal-Vitra no fim da tarde com sacos de ouro derretido e bolhas novas na pele, e são contados na entrada: quem tem queimadura demais não dorme dentro. Dorme lá fora, numa vala, e de manhã é mandado embora antes que levante.',
        'Perguntar por quem grava nomes é perguntar por encrenca. Ninguém responde. Até que uma catadora velha, com metade do rosto coberta de cicatriz brilhante como vidro, segura {dono} pelo braço. Chama-se Safira Cal. — Fala baixo — diz. — E me paga uma sopa.'
      ],
      extra: [{ se: { grupo: [2, 6] }, txt: 'Safira olha os companheiros de {dono} um por um, demorada, como quem pesa ouro. — Esses aí lembram de você? — pergunta. — Então podem descer.' }],
      op: [
        { t: 'Pagar a sopa e seguir a velha', fx: [{ ouro: -0.2 }], ir: 'adega' },
        { t: 'Dizer o nome da vila no ouvido dela', ir: 'adega' },
        { t: '[Erudito dos Espelhos] Falar com ela em termos de lote e catálogo', se: { antecedente: 'erudito' }, fx: [{ flag: 'p_vila_erudito' }], ir: 'adega' }
      ]
    },
    adega: {
      txt: [
        'Embaixo da tenda de Safira há um alçapão, e embaixo do alçapão uma adega cavada na cinza dura. Prateleiras de tábua queimada, do chão ao teto. Em cada prateleira, cacos de vidro de Qal-Vitra do tamanho de uma mão, ainda mornos. Em cada caco, um nome gravado com ponta de prego.',
        '— Lugares apagados — diz Safira. — Aldeias, ruas, poços, um mosteiro inteiro. Gente que passou por aqui e lembrava de um nome que mais ninguém lembrava. A gente grava no vidro da cidade que não quis esquecer. O vidro de lá não deixa a lembrança escorrer. Não sei por quê. Funciona.',
        'Ela empurra uma lamparina para {dono}. — Procura.'
      ],
      extra: [{ se: { flag: 'p_vila_erudito' }, txt: 'Safira ri do vocabulário de {dono}. — Catálogo. Aqui é bagunça, com amor.' }],
      op: [
        { t: 'Procurar o nome da vila entre os cacos', teste: { per: 'investigacao', cd: 13 }, ok: 'achou', falha: 'achou', falhaFx: [{ flag: 'p_vila_tarde' }] },
        { t: 'Procurar devagar, caco por caco, a noite inteira', fx: [{ flag: 'p_vila_tarde' }], ir: 'achou' }
      ]
    },
    achou: {
      txt: [
        'Está numa prateleira do fundo, quase no chão, num caco rachado: o nome da vila, inteiro, com a letra tremida de quem gravou sem pressa e sem jeito. Embaixo, menor: GRAVADO POR UM TROPEIRO QUE COMPRAVA QUEIJO LÁ. ONZE INVERNOS.',
        'Um tropeiro. Alguém que comprava queijo. Alguém que, onze invernos atrás, passou pelo Posto da Brasa e achou que aquele nome valia uma sopa e um prego. {dono} não era a última lembrança, afinal. Era a penúltima.'
      ],
      extra: [{ se: { grupo: [2, 6] }, txt: 'Os companheiros de {dono} se aproximam do caco e leem o nome. Dessa vez, conseguem guardar.' }],
      op: [
        { t: 'Apertar o caco contra o peito', ir: 'ataque' },
        { t: 'Gravar embaixo o próprio nome, como segunda testemunha', fx: [{ flag: 'p_vila_testemunha' }], ir: 'ataque' }
      ]
    },
    ataque: {
      txt: [
        'Passos no alçapão. Muitos. Um homem de túnica branca e disco de vidro no peito desce os degraus, seguido de guardas de manto cor de areia e de um mago de dedos manchados de tinta. Trazem martelos.',
        '— Inventário de irregularidades — diz o homem de túnica, educado. — Cacos com nomes recolhidos são propriedade do Arquivo. Os outros, a gente quebra. Ninguém precisa se machucar.',
        'Safira Cal pega uma pá. Tem setenta anos e meia cara de vidro.'
      ],
      extra: [
        { se: { flag: 'p_vila_tarde' }, txt: 'Eles chegaram antes que {dono} terminasse de procurar. As prateleiras da entrada já viraram pó brilhante.' },
        { se: { flag: 'p_vila_gritou' }, txt: 'O homem de túnica olha direto para {dono}. É Nebet. — Resíduo — diz. — Eu sabia que você ia acabar aqui.' }
      ],
      op: [
        { t: 'Defender a adega inteira', luta: { inim: [['bandido', 4], ['mago_inimigo', 1]], ok: 'salvos' } },
        { t: 'Pegar o caco da vila e fugir pelo túnel dos fundos', ir: 'quebrados' },
        { t: 'Oferecer Safira em troca das prateleiras', fx: [{ trevas: 2, em: 'dono' }, { flag: 'p_vila_vendeu_safira' }], ir: 'vendida' }
      ]
    },
    salvos: {
      txt: [
        'Quando a luta acaba, há sangue na cinza e vidro moído no ar, brilhando na luz da lamparina como neve. Metade das prateleiras caiu. A outra metade está de pé. Safira passa a mão nos cacos inteiros, um por um, contando em voz baixa.',
        'O caco da vila está inteiro. Por pouco.'
      ],
      fx: [{ rep: 'memoria', v: -1 }, { rep: 'povo', v: 1 }],
      op: [
        { t: 'Ajudar Safira a varrer o vidro', ir: 'final' },
        { t: 'Revistar o homem de túnica caído', fx: [{ ouro: 3 }], ir: 'final' }
      ]
    },
    quebrados: {
      txt: [
        'O túnel dos fundos sai numa vala de cinza a cem passos do posto. Lá atrás, o barulho dos martelos dura até de madrugada: um vidro de cada vez, com calma, com método. Quando o barulho para, {dono} sabe que a adega não existe mais.',
        'Safira chega pela vala horas depois, com a pá e sem mais nada. Não reclama. Olha o caco no peito de {dono} e diz: — Um sobrou. Já é mais do que costuma sobrar.'
      ],
      op: [
        { t: 'Pedir desculpas a Safira', ir: 'final' },
        { t: 'Prometer que um dia ela vai ter outra adega', fx: [{ flag: 'p_vila_promessa_safira' }], ir: 'final' }
      ]
    },
    vendida: {
      txt: [
        'O homem de túnica pensa um pouco e aceita. — Faz sentido — diz. — Sem quem grava, vidro é só vidro. — Os guardas levam Safira pelo alçapão. Ela não resiste. Na escada, vira a meia cara de vidro para {dono} e diz um nome, só um, que não é o dela. Depois some.',
        'De manhã, uma Vazia nova senta na porta do Posto da Brasa e sorri para quem passa.'
      ],
      fx: [{ rep: 'memoria', v: 1 }],
      op: [
        { t: 'Passar pela porta sem olhar para ela', ir: 'final' },
        { t: 'Sentar ao lado dela e repetir o nome que ela disse', ir: 'final' }
      ]
    },
    final: {
      txt: [
        '{dono} sai do Posto da Brasa com o caco da vila embrulhado num pano. As lembranças dos recolhidos ficam no Arquivo de Areia, numa duna petrificada a leste de Mil Espelhos, no Corredor dos Recolhidos Integrais. Os gnomos deixam entrar um visitante por vez, e só em silêncio.',
        'Um visitante por vez. {dono} vai ter de entrar sozinh{dono.o}.'
      ],
      extra: [{ se: { flag: 'p_vila_vendeu_safira' }, txt: 'Quem explicou o caminho foi o homem de túnica, por gentileza, enquanto contava os cacos que ia levar.' }],
      fx: [{ item: 'p_caco_nome', em: 'dono' }, { descobre: 'arquivo_areia' }, { pessoal: 3 }, { missao: 'p_vila', etapa: 3 }, { xp: 600 }, { log: 'As lembranças da vila de {dono} estão no Arquivo de Areia, no Corredor dos Recolhidos Integrais.' }],
      op: [
        { t: 'Partir para Sahrim', fim: true },
        { t: 'Gravar o nome da vila num caco novo antes de ir', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Ir embora sem dizer nada a ninguém', fim: true }
      ]
    }
  }
});

C.cena('p_vila_4', {
  t: 'O Corredor dos Recolhidos',
  nos: {
    ini: {
      txt: [
        'O Arquivo de Areia é uma duna que virou pedra, furada por dentro como formigueiro. Na entrada, um gnomo de luvas brancas confere os visitantes e repete a regra a cada um: um por vez, em silêncio, sem tocar nos frascos. Você entra sozinh{dono.o}, com o caco no peito.',
        'Lá dentro, corredores sem fim de prateleiras de vidro e, em cada prateleira, frascos. Milhões. Cada um com uma etiqueta caprichada e uma luz pequena dentro, que se mexe quando você passa, como peixe em aquário. O cheiro é de papel velho e de chuva que não cai.',
        'O Corredor dos Recolhidos Integrais fica no fundo, depois de uma porta de ferro com um aviso: ACESSO RESTRITO A CATALOGADORES.'
      ],
      op: [
        { t: 'Esperar a troca dos catalogadores e passar pela porta', teste: { per: 'furtividade', cd: 16 }, ok: 'corredor', falha: 'alarme' },
        { t: 'Fingir ser catalogador de outro posto', teste: { per: 'enganacao', cd: 16 }, ok: 'corredor', falha: 'alarme' },
        { t: '[Erudito dos Espelhos ou Gnomo] Mostrar que conhece o sistema de lotes e pedir passagem', se: { ou: [{ antecedente: 'erudito' }, { raca: 'gnomo' }] }, ir: 'corredor' }
      ]
    },
    alarme: {
      txt: 'Uma sineta de vidro toca em algum lugar, fina como grito de inseto. Do fundo do corredor vem uma sentinela de vidro, alta como uma porta, sem rosto, com as mãos fechadas em martelo. Atrás dela, num espelho da parede, alguém com o seu rosto sorri e sai do vidro.',
      op: [
        { t: 'Lutar entre as prateleiras sem quebrar nada', luta: { inim: [['sentinela_vidro', 1], ['reflexo', 1]], ok: 'corredor' } },
        { t: 'Correr pela porta restrita antes que ela feche', teste: { per: 'acrobacia', cd: 15 }, ok: 'corredor', falha: 'corredor', falhaFx: [{ dano: '3d8', t: 'cont', em: 'dono' }] }
      ]
    },
    corredor: {
      txt: [
        'A prateleira está lá. Não tem nome: o nome foi trocado por um número. LOTE 4471. TRIBUTO INTEGRAL. Duzentos e doze frascos em fila, do tamanho de um punho.',
        'Você encosta o dedo num deles, só um. A luz lá dentro pula para o seu lado do vidro, e você sente: o cheiro do forno da padaria às cinco da manhã. A mão de alguém sacudindo farinha do avental. Um nome de criança gritado da janela. Não é lembrança sua. É de alguém que estava lá.',
        'Outro frasco: o martelo de Abel batendo o ritmo da cantiga. Outro: o rio no verão. Outro: o dia da cobrança, gente de túnica branca na praça, um funil de vidro, alguém implorando, e depois mais nada.',
        '— Você é do lote — diz uma voz atrás de você. Não é pergunta.'
      ],
      op: [
        { t: 'Virar devagar', ir: 'ambarina' },
        { t: 'Proteger a prateleira com o corpo', ir: 'ambarina' }
      ]
    },
    ambarina: {
      txt: [
        'É uma gnoma velha, de cabelo branco preso com lápis e uma lupa pendurada no pescoço. Mestra Ambarina Lupa, catalogadora do Corredor dos Integrais há sessenta anos. Ela não chama ninguém. Senta num banquinho e olha a prateleira junto com você.',
        '— Eu cataloguei esse lote — diz. — Lembro do dia em que chegou. Os frascos ainda estavam quentes.',
        '— Se quebrar, as lembranças voltam para os donos, onde eles estiverem. Todas de uma vez, inclusive a do dia da cobrança. Alguns vão enlouquecer. Alguns vão voltar para casa e não achar casa nenhuma. E o tributo vai ser cobrado de novo, porque a dívida volta junto. — Ela tira a lupa do olho. — Se deixar aqui, um dia a Casa Alabastro ou alguém como ela compra o lote para pagar a própria dívida, e as lembranças de duzentas e doze pessoas viram o tributo de outra família. É o que acontece com quase tudo aqui.',
        '— Você decide. Eu só limpo as prateleiras.'
      ],
      op: [
        { t: 'Quebrar os frascos, todos', ir: 'quebrar' },
        { t: 'Beber os frascos, um por um, e levar a vila dentro de você', ir: 'beber' },
        { t: 'Levar um frasco só, o que tiver cheiro de casa', ir: 'levar' },
        { t: '[Erudito, Nobre, Bardo ou Gnomo] Convencer Ambarina a passar o lote para o acervo que nunca se vende', se: { ou: [{ antecedente: 'erudito' }, { antecedente: 'nobre' }, { classe: 'bardo' }, { raca: 'gnomo' }] }, ir: 'curador' }
      ]
    },
    quebrar: {
      txt: [
        'O primeiro frasco faz um barulho pequeno, de copo caindo em outra sala. A luz sobe, gira uma vez no ar como quem procura a saída e some pela parede, para o oeste. O segundo vai atrás. O terceiro.',
        'Você quebra os duzentos e doze. Ambarina não impede. Conta em voz baixa, por hábito.',
        'Longe dali, no Oásis dos Vazios e ao longo da Estrada do Meio, duzentas pessoas param no meio do que estavam fazendo. Algumas caem de joelhos. Algumas começam a andar. Uma mulher grita um nome de criança da beira de um poço. Um ferreiro, numa aldeia da Terra Magra, larga o martelo e chora alto, de soluçar, e sabe exatamente por quê.',
        'O Arquivo vai cobrar. Talvez cobre de você também. Mas por um tempo, curto ou longo, a vila existe de novo, espalhada pelo mundo, em duzentas cabeças que lembram do seu rosto.'
      ],
      fx: [{ rep: 'memoria', v: -2 }, { rep: 'povo', v: 2 }, { dom: 'p_vila_devolvida', em: 'dono' }, { pessoal: 'fim' }, { missao: 'p_vila', fim: 'concluida' }, { xp: 1000 }, { log: '{dono} quebrou os frascos do lote 4471. A vila lembra de si de novo.' }],
      op: [
        { t: 'Sair do Arquivo antes que a sineta toque', fim: true },
        { t: 'Agradecer a Ambarina', fim: true },
        { t: 'Deixar o caco do nome na prateleira vazia', fx: [{ tira: 'p_caco_nome' }], fim: true }
      ]
    },
    beber: {
      txt: [
        'Você tira a rolha do primeiro e bebe. Não tem gosto: tem peso. Uma vida inteira desce pela garganta, quente, e se acomoda atrás dos olhos. O segundo. O terceiro. No vigésimo, você já não sabe qual das infâncias é a sua.',
        'Você bebe os duzentos e doze. Leva horas. Ambarina segura sua cabeça quando você vomita e depois traz água.',
        'Quando sai, a vila inteira está dentro de você: cada telhado, cada briga de vizinho, cada receita, cada morto, o dia da cobrança visto duzentas e doze vezes de duzentos e doze lugares. Os Vazios continuam vazios, e a salvo, porque não sobrou nada neles para cobrar. A vila não morreu. Mora em você, e é barulhenta.'
      ],
      fx: [{ trevas: 1, em: 'dono' }, { dano: '4d6', t: 'psi', em: 'dono' }, { cond: 'esquecido', em: 'dono' }, { dom: 'memoria_retomada', em: 'dono' }, { pessoal: 'fim' }, { missao: 'p_vila', fim: 'concluida' }, { xp: 1000 }, { log: '{dono} bebeu as lembranças da vila inteira.' }],
      op: [
        { t: 'Andar até a saída sem tropeçar', fim: true },
        { t: 'Cantar a cantiga de forja em voz baixa, com duzentas vozes', fim: true }
      ]
    },
    levar: {
      txt: [
        'Você passa os dedos pelos frascos, um por um, até achar o que tem cheiro de casa. Não importa de quem é. É de lá. Guarda no bolso e fecha a mão em volta.',
        '— E os outros? — pergunta Ambarina.',
        'Você não responde. Ela pega o espanador e volta a limpar a prateleira, com cuidado, em volta do espaço vazio.'
      ],
      fx: [{ item: 'p_frasco_manha', em: 'dono' }, { pessoal: 'fim' }, { missao: 'p_vila', fim: 'concluida' }, { xp: 1000 }, { log: '{dono} levou do Arquivo uma só manhã da vila.' }],
      op: [
        { t: 'Ir embora sem olhar para a prateleira', fim: true },
        { t: 'Pedir a Ambarina que avise se alguém vier comprar o lote', fx: [{ flag: 'p_vila_aviso' }], fim: true }
      ]
    },
    curador: {
      txt: [
        'Você fala de lotes, de números, de procedimento, da diferença entre tributo e acervo. Ambarina escuta com a lupa no olho. No fim, ri, um riso curto e seco de quem não ria há décadas.',
        '— Acervo Permanente — diz, e troca a etiqueta com a própria mão. — Nunca se vende, nunca se empresta, nunca se bebe. Fica aqui até a duna cair. É o mais perto de um cemitério que esse lugar tem. — Ela escreve outra linha. — Curadoria: e o seu nome.',
        'Os Vazios continuam vazios. Mas nenhuma família rica vai pagar a própria dívida com a vila. E toda vez que alguém abrir o catálogo, vai ler o seu nome ao lado do nome que ninguém mais lembra.'
      ],
      fx: [{ dom: 'p_curador', em: 'dono' }, { rep: 'memoria', v: 1 }, { pessoal: 'fim' }, { missao: 'p_vila', fim: 'concluida' }, { xp: 1000 }, { log: '{dono} virou curador do lote da própria vila, no Arquivo de Areia.' }],
      op: [
        { t: 'Assinar o catálogo', fim: true },
        { t: 'Ficar mais um pouco no corredor, em silêncio', fx: [{ descanso: 'curto' }], fim: true }
      ]
    }
  }
});
