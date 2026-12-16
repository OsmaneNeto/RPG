/* Crônicas de Vaelmor — AMBIENTES AUTORAIS das Terras sem Reino (3/5).
   O Juncal Fundo (Charco dos Juncos, Porto dos Ossos, Três Arpões) e a Várzea dos Noivos (Abadia da Morte Una,
   Brejo Cinzento e a Escola da Procissão, Casal dos Noivos, Velário).
   Só AMB.registrar / AMB.registrarMuitos (docs/MUNDO.md §2). */
'use strict';

/* ======================================================================
   Charco dos Juncos
   ====================================================================== */
AMB.registrarMuitos({
  'lug:charco_juncos': {
    txt: {
      desc: 'O Charco dos Juncos é uma aldeia de palafitas sobre a água rasa, ligadas por pontes de corda e tábua que balançam a cada passo. Os pequenos que moram ali pescam mortos com arpão, limpam os ossos e vendem aos alquimistas, e riem de tudo, alto, porque aprenderam que riso espanta a névoa melhor que reza. É o lugar mais alegre de Brumafunda, e isso diz muito sobre Brumafunda.',
      clima: ['Um arpão sai de uma janela, acerta um peixe de pé no canal, e alguém grita o nome de um avô.', 'Uma ponte de corda balança, e três pequenos que passavam caem na água rindo.', 'Da palafita maior vem um cheiro de enguia defumada e uma piada contada aos berros.', 'Uma rã enorme coaxa no fundo do canal, e todo mundo responde com uma piada.'],
      sentidos: { cheiro: 'enguia defumada, taboa e água de brejo', som: 'riso, rima, arpão batendo em osso e tábua rangendo', luz: 'verde de taboa e prata de água' },
      gente: 'Juncais pequenos e descalços, de colar de dentes de peixe, que contam piada até para o morto que arpoam; e, ultimamente, uns que pararam de rir e guardam os ossos debaixo do assoalho.'
    },
    historia: {
      fundacao: 'Os juncais vieram do mar numa enchente, contam eles mesmos, numa jangada de taboa, rindo, porque não tinham mais nada a perder e acharam graça nisso. Fincaram as primeiras estacas no Canal Grande e descobriram que a enchente trazia mortos boiando todo ano, de graça. Em vez de chorar, aprenderam a arpoar.',
      ferida: 'Houve um ano em que a enchente trouxe tantos mortos que o Charco não deu conta de arpoar, e eles subiram pelas estacas à noite. Os juncais contam que só se salvaram porque uma velha começou a rir na palafita mais alta, e não parou, e os mortos ficaram parados ouvindo até o sol nascer. Ela virou a Velha Rã, dizem.',
      agora: 'O mestre do cais do Porto dos Ossos baixou pela metade o preço do osso e ameaça trazer arpoadores grandes de fora. Os pequenos guardam os ossos debaixo do assoalho em vez de vender, as palafitas rangem de tanto osso escondido, e o riso do Charco anda mais curto a cada estação. Alguns pararam de rir de vez, e no Charco isso é luto.',
      segredo: 'Um arpoador do Charco largou a venda de ossos para enterrar de costas, de mãos juntas e sem prego, os mortos que pescava. O Charco conta isso baixo, como quem conta piada perigosa, e ninguém termina a piada.',
      quem: [
        { n: 'Mestra Tula Remelga', papel: 'dona da oficina de ossos, que limpa e separa o que vai para os alquimistas', quer: 'que o preço do osso volte ao que era', teme: 'perder a oficina para os grandes do Porto' },
        { n: 'Seu Dâmaso Bolota', papel: 'dono da pesqueira de enguias, gordo e rosado, o único que ri lá dentro', quer: 'trabalhadores calados e baratos', teme: 'que a pesqueira volte a cantar' },
        { n: 'Fubi Juncal', papel: 'arpoador moço, primo de quem sumiu na estrada da turfa', quer: 'achar o primo, ou pelo menos o colar de dentes dele', teme: 'que a névoa leve o resto da família' }
      ]
    },
    pontos: [
      { id: 'cj_arpoar', t: 'Arpoar um peixe de pé no canal', teste: { per: 'atletismo', cd: 12 }, desc: 'Um morto vem boiando devagar pelo Canal Grande, e os juncais oferecem um arpão de osso a quem quiser tentar; quem acerta grita o nome de um parente morto.', ok: { txt: 'O arpão entra limpo, e o morto para no meio do canal. Os juncais batem palmas nas tábuas e exigem o grito: o nome de alguém que se perdeu. Vocês gritam. A aldeia inteira repete o nome, rindo, e depois alguém conta uma piada para o morto arpoado, que é o costume. Ele não ri. Os juncais riem por ele.', fx: [{ rep: 'povo', v: 1 }, { xp: 10 }] }, falha: { txt: 'O arpão bate na água, o morto vira de rosto para cima, e a corda escapa da mão. Um pequeno pula na água para buscar o arpão e volta com ele, e com uma piada nova sobre gente grande que não acerta peixe parado.' } },
      { id: 'cj_ponte', t: 'Atravessar o Charco só pelas pontes de corda', teste: { per: 'acrobacia', cd: 11 }, desc: 'As pontes de corda do Charco foram feitas para gente pequena, e balançam com gente grande.', ok: { txt: 'De palafita em palafita, sem cair. Na última, uma velha juncal oferece um pedaço de enguia em três dobras e espera. Vocês riem antes de comer, e ela aprova com a cabeça: quem come sem rir paga a próxima rodada.', fx: [{ xp: 10 }] }, falha: { txt: 'A corda vira, a tábua some, e a água do Charco é mais funda do que parece e mais fria do que devia. Quando vocês sobem de volta, cobertos de lodo, o Charco inteiro está na janela, e o aplauso é sincero.' } },
      { id: 'cj_piada', t: 'Contar uma piada para a Velha Rã, no canal', txt: 'É costume: a Velha Rã coaxa no fundo do Canal Grande, e quem ouve responde com a melhor piada que souber, aos gritos. A de vocês ecoa pela água. Por um instante, nada. Depois, de muito fundo, sobe uma bolha enorme, e outra, e outra, como uma gargalhada debaixo da água. Os juncais juram que nunca tinham visto ela rir de piada de forasteiro.' },
      /* Tito Juncal (js/martires.js): enquanto vive, aparece pelos ganchos dos mártires; morto, fica o arpão dele */
      { id: 'cj_arpao', t: 'Passar pela palafita do arpoador que não vendia osso', se: { flag: 'mr_tito_morto' }, txt: 'A palafita dele continua de porta aberta, e o arpão de osso está pendurado do lado de fora, de ponta para cima, que é como os juncais penduram o arpão de quem não volta. Quem passa conta uma piada curta para a porta e segue. Ninguém ri. É de propósito: a risada fica guardada para o dia em que todo mundo rir junto.' }
    ],
    v: 1
  },

  'lug:charco_juncos/interior': {
    estrato: 'interior', variante: 'taverna',
    txt: {
      desc: 'A Rã Afogada é a maior palafita do Charco, uma sala de tábuas sobre a água, com buracos no chão por onde se pesca enquanto se bebe. As cabaças de aguardente de taboa pendem do beiral como frutas, e na parede há uma rã de madeira enorme, com a boca aberta, onde quem perde a aposta tem de enfiar a cabeça e cantar. Os juncais bebem um gole para cada peixe de pé arpoado no dia, e param quando perdem a conta.',
      clima: ['Alguém fisga uma enguia por um buraco do chão sem largar a caneca.', 'Um juncal enfia a cabeça na boca da rã de madeira e canta, desafinado, e a casa vai abaixo.', 'Uma cabaça cai do beiral e é aparada no ar por três mãos pequenas.'],
      sentidos: { cheiro: 'aguardente de taboa, enguia e madeira molhada', som: 'gargalhada, rima e água batendo embaixo do chão', luz: 'lampiões de óleo de enguia, que fumegam' },
      gente: 'Juncais de folga, arpoadores com os braços cheios de cicatriz de anzol e, de vez em quando, um grande do Porto que veio comprar osso por fora e ninguém acha graça.'
    },
    pontos: [
      { id: 'ra_rima', t: 'Entrar no desafio de rima dos juncais', teste: { per: 'atuacao', cd: 13 }, desc: 'Os juncais rimam sem querer, e na Rã Afogada rimam de propósito: quem trava na rima enfia a cabeça na boca da rã de madeira e canta.', ok: { txt: 'A rima sai, e depois outra, e o juncal do outro lado da mesa, que nunca tinha perdido, trava em "osso". A casa inteira grita. Ele enfia a cabeça na rã e canta a canção do peixe de pé, e no fim paga a rodada de todo mundo com a dignidade de um rei.', fx: [{ rep: 'povo', v: 1 }, { xp: 10 }] }, falha: { txt: 'Trava na terceira rima. A boca da rã de madeira cheira a aguardente velha e a muita gente cantando lá dentro, e vocês cantam também. O Charco nunca mais vai esquecer essa noite, e vai contar errado de propósito.' } },
      { id: 'ra_buraco', t: 'Pescar pelos buracos do chão', txt: 'Linha, anzol, um pedaço de pão. Em pouco tempo sobe uma enguia, depois outra, e na terceira vez a linha prende em alguma coisa pesada, que não puxa de volta. Os juncais em volta param de rir. Um deles corta a linha com a faca, sem dizer nada, e serve mais uma dose. "Essa não é de pescar", diz. "Essa é de visita."' }
    ],
    luz: 'penumbra', perigo: 0, musica: 'taverna', v: 1
  },

  'lug:charco_juncos/subsolo': {
    n: 'Debaixo das Palafitas', chamada: 'Descer para baixo das palafitas', estrato: 'subsolo', variante: 'gruta',
    txt: {
      desc: 'Debaixo do Charco, entre as estacas, a água é rasa, morna e escura, e as palafitas formam um teto baixo de tábua por onde passam fios de luz e o riso de cima. Aqui embaixo se escondem as coisas que os juncais não querem que o cais veja: sacos e cestos de osso limpo, amarrados às estacas, rangendo. E, mais para o fundo do Canal Grande, onde a água fica funda de repente, há uma toca que nenhum juncal visita sem levar pão.',
      clima: ['Um saco de ossos amarrado numa estaca range quando a maré mexe.', 'Lá em cima, um pequeno ri tão alto que uma tábua do teto tremeu.', 'Uma bolha enorme sobe do fundo do canal e estoura devagar.'],
      sentidos: { cheiro: 'lodo, osso limpo e água morna', som: 'riso abafado de cima e o rangido das estacas', luz: 'fios de luz entre as tábuas' }
    },
    pontos: [
      { id: 'dpal_ossos', t: 'Contar os ossos escondidos nas estacas', teste: { per: 'investigacao', cd: 12 }, desc: 'Os juncais guardam ossos debaixo das palafitas em vez de vender pelo preço novo do cais.', ok: { txt: 'Há osso ali para um ano inteiro de venda, separado e limpo, com o nome da família amarrado em cada saco. Se o mestre do cais souber, perde-se o barco de todo mundo. Se ninguém comprar, o osso apodrece na água. É uma greve de gente pequena, e é a coisa mais corajosa que o Charco já fez em silêncio.', fx: [{ flag: 'amb_cj_ossos' }, { xp: 15 }] }, falha: { txt: 'Sacos e mais sacos, todos iguais, e um deles tem alguma coisa que se mexe lá dentro. Não é osso limpo. Vocês sobem depressa, e não perguntam.' } },
      { id: 'dpal_toca', t: 'Levar pão à toca da Velha Rã', desc: 'uma ração', fx: [{ tira: 'racao' }, { flag: 'amb_cj_ra' }], txt: 'A toca é uma boca de lama no fundo do canal, grande como um forno. O pão some na água escura sem barulho. Por um tempo, nada. Depois dois olhos amarelos, do tamanho de pratos, se abrem no escuro, olham para vocês com uma paciência enorme e fecham devagar. A água em volta fica quente, por um instante, como quando alguém ri baixinho.' },
      { id: 'dpal_visita', t: 'Enfrentar a visita que subiu pelas estacas', txt: 'Uma das estacas está arranhada de baixo para cima, e o que arranhou ainda está agarrado nela, meio dentro da água, de olhos brancos.', luta: { inim: [['afogado', 1]], ok: { txt: 'A coisa solta a estaca e afunda. Lá em cima, um juncal enfia a cabeça por um buraco do assoalho, vê o que aconteceu e grita para a aldeia que os grandes servem para alguma coisa, afinal.', fx: [{ xp: 25 }] } } }
    ],
    encontros: [{ p: 2, g: [['srd_sapo_gigante', 1]] }, { p: 1, g: [['inquieto', 2]] }, { p: 1, g: [['afogado', 1]], nv: [2, 10] }, { p: 1, g: [['srd_crocodilo', 1]], nv: [2, 10] }],
    substitui: ['pontos', 'encontros'],
    luz: 'penumbra', perigo: 1, musica: 'subsolo', v: 1
  }
});

/* ======================================================================
   Porto dos Ossos
   ====================================================================== */
AMB.registrarMuitos({
  'lug:porto_ossos': {
    txt: {
      desc: 'O Porto dos Ossos é o fim do pântano e o começo do mar: um cais comprido sustentado por pilares de costela de baleia, brancos de sal, e também por outros ossos, menores, que ninguém comenta. Escunas de contrabandistas balançam amarradas em fila, as balanças do mestre do cais pesam osso de morto em sacos, e os alquimistas compram tudo pelo triplo do que pagaram. O cais range de um jeito que não é de madeira.',
      clima: ['Um marinheiro enfia um osso de peixe numa fresta do cais antes de descer do barco, sem olhar.', 'A balança do cais estala, e um juncal pequeno discute o peso com um homem do dobro do tamanho dele.', 'Uma escuna negra, de velas remendadas, está amarrada no pilar mais afastado, longe das outras.', 'O mar joga espuma cinzenta contra as costelas, e elas soam como um sino rachado.'],
      sentidos: { cheiro: 'sal, peixe, alcatrão e osso velho', som: 'o cais rangendo, gaivotas e o grito das balanças', luz: 'cinza de mar, que machuca os olhos de quem vem do pântano' },
      gente: 'Contrabandistas das Marés, alquimistas de luvas, arpoadores do Charco vendendo osso, estivadores grandes que os juncais chamam de cais-ossudos e marinheiros que não dizem para onde vão.'
    },
    historia: {
      fundacao: 'Numa geração qualquer, o mar jogou na Ponta das Baleias uma baleia morta do tamanho de uma aldeia, e os pescadores do fim do pântano fizeram das costelas dela os pilares de um cais. Era o único cais de Brumafunda que não apodrecia. Os contrabandistas vieram atrás, e os alquimistas atrás dos contrabandistas.',
      ferida: 'O cais cresce. Uma tábua por ano, dizem os cais-ossudos, e ninguém sabe de onde vem o osso novo. Só sabem que, no mesmo ano, some um marinheiro. Por isso todo mundo que desce de um barco enfia um osso pequeno numa fresta, como pedágio, para o cais não engolir quem chegou.',
      agora: 'Custódio Baleeiro é dono do cais e de todas as balanças, compra osso dos juncais pelo preço que ele mesmo marca e vende pelo triplo, e quem vende para outro comprador perde o direito de atracar. Os alquimistas pagam bem e perguntam pouco. E os barcos que saem de noite para as ilhas saem cada vez mais pesados, de caixotes de peixe com furos de respiro.',
      segredo: 'Os cais-ossudos dizem que embaixo do cais, onde as costelas encontram a lama, há uma porta de osso, e que os marinheiros que sumiram não sumiram: foram trabalhar lá embaixo, no cais de baixo, que também cresce.',
      quem: [
        { n: 'Custódio Baleeiro', papel: 'mestre do cais, dono das balanças', quer: 'que todo osso de Brumafunda passe pela balança dele', teme: 'que os juncais aprendam a vender direto aos alquimistas' },
        { n: 'Mestre Silvério Nevoeiro', papel: 'alquimista de oficina no cais, comprador de corpos prometidos', quer: 'osso de morto que levantou, que dizem valer dez vezes o outro', teme: 'que perguntem o que ele faz com o que compra' },
        { n: 'Velho Brannoc', papel: 'barqueiro que leva gente às ilhas sem perguntar nada', quer: 'morrer no mar, e não no cais', teme: 'que o cais o engula antes' }
      ]
    },
    pontos: [
      { id: 'po_pedagio', t: 'Enfiar um osso numa fresta do cais, como pedágio', txt: 'Um osso de peixe, de galinha, de qualquer coisa. A fresta engole o osso com um estalo seco, e o cais range de leve, como quem aceita. Um estivador que passava faz um aceno de aprovação. "Agora ele sabe que vocês pagaram", diz, sério, e cospe no mar. Na fresta ao lado, há um dente humano enfiado, e ninguém comenta.' },
      { id: 'po_balanca', t: 'Vigiar a balança do mestre do cais', teste: { per: 'percepcao', cd: 13 }, desc: 'A balança do cais pesa o osso dos juncais em sacos, e todos dizem que ela mente, mas ninguém sabe dizer como.', ok: { txt: 'O prato de pesar tem um fundo falso: uma placa de chumbo fina, presa por baixo, que o balanceiro tira quando o vendedor é grande e põe quando é pequeno. A diferença é de um quinto do peso. Num ano, um quinto do osso do Charco foi parar de graça no bolso do cais.', fx: [{ flag: 'amb_po_balanca' }, { xp: 20 }] }, falha: { txt: 'A balança pesa, o balanceiro anota, o juncal reclama, e tudo parece certo. O balanceiro olha para vocês com um sorriso de dente de ouro e pergunta se vão vender alguma coisa, ou se só vieram aprender o ofício.' } },
      { id: 'po_brannoc', t: 'Perguntar ao velho Brannoc sobre os barcos da noite', txt: 'Brannoc fuma no fim do cais, de costas para a terra. "Barco da noite leva peixe", diz. "Peixe que respira, às vezes. Peixe que chora, às vezes. Não pergunto, não conto." Ele aponta com o cachimbo a escuna negra do pilar mais afastado. "E aquela ali não é da noite. É de antes da noite. Não se mete com ela, que ela não se mete com vocês."' }
    ],
    v: 1
  },

  'lug:porto_ossos/interior': {
    estrato: 'interior', variante: 'taverna',
    txt: {
      desc: 'O Gancho e a Costela é uma taverna de teto curvo, feita dentro do esqueleto de um barco virado, com as costelas do casco à mostra e um gancho de baleia enorme pendurado no meio, de onde pendem os lampiões. Os marujos falam baixo das ilhas e alto de peixe, e o dono finge que só ouve o peixe. Numa mesa do fundo, há sempre alguém escrevendo uma carta que não vai assinar.',
      clima: ['Um marujo conta, baixinho, quantos pegaram na última lua nova nas ilhas, e para quando alguém passa.', 'O gancho do teto balança com o vento que entra pela porta, e os lampiões dançam junto.', 'Uma mulher de mãos de estivador paga a conta de uma mesa inteira e sai sem olhar para trás.'],
      sentidos: { cheiro: 'rum de alga, peixe frito e alcatrão', som: 'conversa baixa, riso alto e o mar batendo no casco', luz: 'lampiões de óleo de baleia, amarelos' },
      gente: 'Marujos das Marés, contrabandistas, arpoadores do Charco que vieram beber o que ganharam e alquimistas que bebem sozinhos.'
    },
    pontos: [
      { id: 'gc_ilhas', t: 'Ouvir o que os marujos falam baixo das ilhas', teste: { per: 'intuicao', cd: 13 }, desc: 'Nas Marés, toda lua nova, cada ilha paga ao mar o Tributo; aqui, no fim do pântano, os marujos falam disso só em voz baixa.', ok: { txt: 'Falam de seixos pretos, de mães que esperam na praia, de pedras furadas. E falam de um barco que sai daqui na noite anterior à lua nova com caixotes de peixe vazios e volta, de madrugada, com os caixotes pesados e com furos de respiro. Ninguém diz o nome do barco. Todos olham para a mesma janela, a que dá para o pilar mais afastado.', fx: [{ xp: 15 }] }, falha: { txt: 'Os marujos mudam de assunto assim que vocês se aproximam, e passam a falar de peixe com um entusiasmo que nenhum peixe merece.' } },
      { id: 'gc_carta', t: 'Ajudar a mulher do fundo a escrever a carta', txt: 'Ela não sabe escrever direito e quer mandar notícia a uma irmã nas ilhas: que está viva, que tem trabalho, que o menino está bem. Não diz que menino. Vocês escrevem do jeito que ela dita, devagar. No fim, ela pede que não ponham o nome dela embaixo, nem o da irmã, nem o do menino. "Quem precisa saber, sabe pela letra", diz, e dobra o papel em oito.' }
    ],
    luz: 'penumbra', perigo: 0, musica: 'taverna', v: 1
  },

  'lug:porto_ossos/alto': {
    n: 'O Arco das Costelas', chamada: 'Subir pelas costelas do cais', estrato: 'alto', variante: 'torre',
    txt: {
      desc: 'No começo do cais, duas costelas de baleia se encontram no alto, formando um arco do tamanho de uma casa, por onde passa toda a carga do porto. Dá para subir por elas, apoiando o pé nos nós do osso, até o ponto em que se tocam. Lá de cima se vê o mar cinzento até o horizonte, o pântano inteiro para trás, e o cais comprido como uma espinha de peixe, com os barcos presos nas costas.',
      clima: ['O osso do arco está morno, como se ainda tivesse sangue dentro.', 'Uma gaivota pousa no alto do arco e encara vocês, dona do lugar.', 'Lá longe, no mar, uma vela negra se afasta das outras.'],
      sentidos: { cheiro: 'sal e osso velho', som: 'vento, gaivotas e o mar batendo nas costelas', luz: 'cinza aberto de mar, sem névoa' }
    },
    pontos: [
      { id: 'ac_mar', t: 'Olhar o mar até as ilhas', teste: { per: 'percepcao', cd: 14 }, desc: 'Em dia limpo, do alto do arco, dizem que se vê a primeira ilha das Marés e o farol apagado.', ok: { txt: 'Lá está, um risco escuro no horizonte, e mais além uma torre fina sem luz nenhuma. E, mais perto, no mar, uma coisa que não é barco: uma fileira de pontos claros boiando em linha reta, na direção das ilhas, como lanternas de papel. Quando o sol bate, eles somem. Ninguém no cais vai querer falar disso.', fx: [{ xp: 15 }] }, falha: { txt: 'O mar é só mar, cinzento até o fim. O vento quase derruba quem está no alto, e a descida é mais longa que a subida.' } },
      { id: 'ac_nome', t: 'Riscar o próprio nome no alto do arco', txt: 'O osso está cheio de nomes riscados com faca, de séculos de marinheiros que subiram ali para se despedir de terra. Alguns têm, ao lado, um risco depois: voltou. A maioria não tem. Vocês riscam os nomes de vocês entre os outros. Um dia, alguém vai subir ali e se perguntar se vocês voltaram.' }
    ],
    substitui: ['pontos'],
    luz: 'dia', perigo: 0, musica: 'alto', v: 1
  },

  'lug:porto_ossos/subsolo': {
    n: 'O Cais de Baixo', chamada: 'Descer pela lama, por baixo do cais', estrato: 'subsolo', variante: 'cisterna',
    txt: {
      desc: 'Na maré baixa, dá para descer pela lama até debaixo do cais, entre os pilares de costela. Aqui embaixo o cais é outro: as costelas da baleia são só a frente, e atrás delas, enterrados na lama e amarrados com corda podre, há pilares e mais pilares de ossos menores, de gente, encaixados com um cuidado de artesão. Cada tábua do cais de cima está pregada num osso. E o cais de baixo continua para dentro da lama, para longe do mar.',
      clima: ['A maré começa a subir, e a água chega aos tornozelos sem aviso.', 'Uma corda podre se rompe e um osso cai na lama, e logo outro ocupa o lugar dele sem ninguém pôr.', 'Lá em cima, passos no cais, e uma chuva fina de areia cai das frestas.'],
      sentidos: { cheiro: 'lama salgada, alga podre e osso', som: 'a maré e o rangido lá em cima', luz: 'cinza, entre as tábuas' }
    },
    pontos: [
      { id: 'cb_seguir', t: 'Seguir o cais de baixo para dentro da lama', teste: { per: 'sobrevivencia', cd: 14 }, desc: 'Os pilares de osso continuam terra adentro, debaixo da lama, e a maré não espera.', ok: { txt: 'Vinte passos, trinta, até onde a lama vira turfa e os pilares viram parede. Ali, gravado num fêmur grosso como um braço, há um nome de marinheiro e uma data de quatro anos atrás. E logo depois, mais fresco, outro nome e a data deste ano. Vocês voltam antes da maré, e sobem com a certeza de que alguém, lá dentro, ainda está construindo.', fx: [{ flag: 'amb_po_cais_baixo' }, { xp: 20 }] }, falha: { txt: 'A maré sobe mais depressa do que a lama deixa andar, e a volta é uma corrida com água no peito. Quando vocês saem, ofegantes, um estivador lá em cima diz só: "Ele quase pegou um."', fx: [{ dano: '1d6', t: 'cont' }] } },
      { id: 'cb_osso', t: 'Pôr de volta no lugar um osso que caiu', txt: 'O osso é de uma mão, pequeno, e se encaixa sozinho na amarração quando vocês o aproximam, como peça de quebra-cabeça. A corda podre aperta. O cais inteiro, lá em cima, para de ranger por um instante, como quem respira aliviado. Vocês não sabem se fizeram uma coisa boa.' }
    ],
    encontros: [{ p: 2, g: [['srd_crocodilo', 1]] }, { p: 1, g: [['afogado', 1]], nv: [2, 10] }, { p: 1, g: [['srd_rato_gigante', 3]] }],
    substitui: ['pontos', 'encontros'],
    luz: 'penumbra', perigo: 1, musica: 'subsolo', v: 1
  }
});

/* ======================================================================
   Três Arpões
   ====================================================================== */
AMB.registrarMuitos({
  'lug:m2_tres_arpoes': {
    txt: {
      desc: 'Três Arpões são vinte palafitas na ponta do Charco, onde o mar entra no brejo e os mortos chegam salgados, inchados de água e duros de sal. Os juncais daqui são os mais pobres do Juncal Fundo e os que mais riem, ou eram. Desde que o mestre do cais baixou o preço pela metade, os assoalhos rangem de tanto osso guardado embaixo, e a ponta do Charco ficou com cara de luto.',
      clima: ['Um juncal ensaia uma piada sozinho na beira da palafita, e não ri dela.', 'O mar entra pelo canal com espuma cinzenta e um morto salgado de bruços.', 'Uma palafita range tanto que a família inteira dorme na do vizinho.'],
      sentidos: { cheiro: 'sal, osso e mar podre', som: 'o mar, o rangido dos assoalhos e um riso que não vem', luz: 'cinzenta e salgada, que racha os lábios' },
      gente: 'Arpoadores pequenos de braços cheios de cicatriz de anzol, que perderam barco para o cais e não perderam a teimosia.'
    },
    historia: {
      fundacao: 'Dizem que três irmãos juncais vieram do Charco para a ponta do mundo porque ali os mortos chegavam salgados, e morto salgado não apodrece: dá osso branco, que vale o dobro. Fincaram três arpões na lama para marcar o lugar, e os arpões ainda estão lá, comidos de sal, na entrada do canal.',
      ferida: 'Um inverno, o mar trouxe mortos de um naufrágio inteiro de uma vez, e os juncais de Três Arpões arpoaram por sete dias sem parar e venderam tudo. No oitavo dia descobriram que os mortos eram de uma escuna de Ferro, e Ferro mandou soldados para cobrar o osso dos seus. Pagou-se com barcos, e os de Três Arpões nunca mais tiveram mais que seis.',
      agora: 'O mestre do cais tomou o barco de quem vendeu osso fora da balança, e um arpoador que ficou sem barco se afogou na semana seguinte. Os juncais estão com raiva demais para rir, e no Charco um juncal que para de rir já está de luto. Falam em afundar as balanças do Porto numa noite de névoa.',
      segredo: 'Debaixo do assoalho da palafita maior, os de Três Arpões não guardam só osso: guardam um barco inteiro desmontado, tábua por tábua, comprado de um contrabandista em segredo, para o dia em que forem embora.',
      quem: [
        { n: 'Cacá Arpoeiro', papel: 'arpoadora de braços cheios de cicatriz de anzol, que manda sem ser chefe', quer: 'braço grande para carregar balança, e uma noite de névoa', teme: 'que os outros parem de rir antes dela' },
        { n: 'Lili Caniço', papel: 'irmã do arpoador afogado, a melhor contadora de piadas da ponta', quer: 'contar a piada certa e fazer o enterro do irmão acabar', teme: 'ter esquecido como se faz rir' },
        { n: 'Gonçalo Sal', papel: 'balanceiro do cais que mora em Três Arpões e ninguém fala com ele', quer: 'que os vizinhos voltem a lhe dar bom-dia', teme: 'que descubram que ele sabe o segredo da balança' }
      ]
    },
    pontos: [
      { id: 'ta_arpoes', t: 'Tocar os três arpões da entrada do canal', txt: 'Os três arpões estão comidos de sal até o miolo, e um deles balança quando a mão encosta. Os juncais dizem que, no dia em que o terceiro cair, Três Arpões acaba. Uma velha que remenda rede ali perto avisa, sem levantar os olhos: "Esse aí já caiu duas vezes. A gente finca de novo. Não conta para ninguém."' },
      { id: 'ta_rir', t: 'Fazer os de Três Arpões rirem de novo', teste: { per: 'atuacao', cd: 15 }, desc: 'Os juncais da ponta estão de luto e com raiva, e já ninguém ri de verdade; os de fora dizem que é impossível.', ok: { txt: 'Começa com uma careta, vira uma história sobre um mestre do cais que pesou a própria sombra, e termina com a balança caindo no mar. Lili Caniço é a primeira a rir, de susto, e depois a ponta inteira ri junto, até chorar. Ninguém ri assim desde a morte do irmão dela. Ela abraça vocês pela cintura, que é até onde alcança.', fx: [{ flag: 'amb_ta_riso' }, { rep: 'povo', v: 2 }, { xp: 25 }] }, falha: { txt: 'A piada cai na água e afunda. Os juncais olham com uma educação terrível, e uma pequena diz, com carinho: "Obrigada. Foi a pior. Ajudou um pouco." E ninguém ri.' } },
      { id: 'ta_balanca', t: 'Oferecer braço grande para carregar balança', se: { flag: 'amb_po_balanca' }, txt: 'Cacá Arpoeiro escuta o que vocês sabem do fundo falso da balança e fica muito quieta. Depois ri, curto, sem graça nenhuma. "Então não vamos afundar a balança", diz. "Vamos levar ela para o meio da praça do Porto e pesar o mestre do cais nela, na frente de todo mundo, com o chumbo e sem o chumbo." Os juncais em volta começam a rir. Desta vez, de verdade.' }
    ],
    v: 1
  },

  'lug:m2_tres_arpoes/interior': {
    estrato: 'interior', variante: 'taverna',
    txt: {
      desc: 'O Arpão Torto é uma palafita pequena onde cabem doze juncais ou quatro gente grande, e por isso as gentes grandes bebem sentadas no chão. Os arpões dos mortos da ponta estão pendurados no teto, cada um com o nome de um parente, e quando um arpão balança sozinho a casa inteira brinda. A aguardente é a mesma de todo o Charco, mas aqui a servem salgada, com uma pitada de sal do mar no copo, para lembrar.',
      clima: ['Um arpão do teto balança sozinho, e a casa inteira levanta o copo.', 'Alguém conta a piada do morto que pediu troco, e ninguém ri, e ele conta de novo.'],
      sentidos: { cheiro: 'aguardente salgada e rede molhada', som: 'conversa curta e o mar debaixo do assoalho', luz: 'um lampião só, de óleo de enguia' },
      gente: 'Arpoadores sem barco, viúvas que remendam rede e, num canto, um balanceiro do cais bebendo sozinho.'
    },
    pontos: [
      { id: 'at_brinde', t: 'Brindar com aguardente salgada pelos que o mar trouxe', txt: 'O sal arde no lábio rachado e a aguardente queima o resto. Os juncais brindam pelos mortos que arpoaram, que é o costume, e depois por um arpoador que se afogou sem barco, que não é costume nenhum. Ninguém diz o nome dele. Todos olham para o arpão novo, pendurado no teto, que balança.' },
      { id: 'at_balanceiro', t: 'Sentar com o balanceiro que bebe sozinho', teste: { per: 'persuasao', cd: 13 }, desc: 'Gonçalo Sal trabalha na balança do cais, mora em Três Arpões, e há meses ninguém fala com ele.', ok: { txt: 'Ele fala depressa, como quem segura há muito tempo. Sabe do chumbo. Não pôs o chumbo, mas pesa com ele todo dia, porque senão perde o emprego, e ele tem três filhos. "Se alguém quiser provar", diz, olhando o copo, "o chumbo sai com um prego. Qualquer prego. Eu não vi vocês."', fx: [{ flag: 'amb_po_balanca' }, { xp: 20 }] }, falha: { txt: 'Ele termina o copo, levanta e vai embora sem dizer palavra. Na mesa, deixa um cobre a mais, para a casa, que ninguém vai querer tocar.' } }
    ],
    luz: 'penumbra', perigo: 0, musica: 'taverna', v: 1
  }
});

/* ======================================================================
   Abadia da Morte Una
   ====================================================================== */
AMB.registrarMuitos({
  'lug:abadia_ilvane': {
    txt: {
      desc: 'A Abadia da Morte Una é meia ruína: um claustro de pedra com metade do telhado, uma horta de ervas amargas, um campanário sem sino e uma enfermaria comprida onde os moribundos esperam em catres de palha. Aqui ninguém promete cura. Promete-se outra coisa: que quem morre nas mãos das irmãs morre de verdade, e não volta da cova. Os quatro impérios chamam isso de heresia, e vêm de longe, mesmo assim, para morrer aqui.',
      clima: ['Uma irmã atravessa o claustro carregando uma bacia de água limpa e outra de água vermelha.', 'Do fundo da enfermaria vem um suspiro comprido, e depois o silêncio de quem foi.', 'Na horta, alguém arranca losna e arruda e não olha para cima.', 'Um carroceiro de Ferro deixa um velho na porta e vai embora sem dizer de onde.'],
      sentidos: { cheiro: 'ervas amargas, lençol fervido e pedra úmida', som: 'passos de irmã, uma reza curta e respiração de quem espera', luz: 'cinza, entrando pelo telhado que falta' },
      gente: 'Irmãs de mangas arregaçadas, moribundos de quatro impérios, famílias que trouxeram os seus de longe e não querem ir embora, e, às vezes, gente de madrugada que reza de outro jeito e é bem recebida assim mesmo.'
    },
    historia: {
      fundacao: 'Ninguém sabe quem fundou a Abadia, e as irmãs não contam. O que se sabe é que ela já era velha quando os quatro impérios nasceram, e que foi construída na Marca de propósito, onde nenhum deles manda, para que qualquer um pudesse vir morrer, de qualquer reino, sem pedir licença a deus nenhum.',
      ferida: 'Os impérios queimam quem diz em voz alta o que as irmãs acreditam: que a morte devia ser uma só, e que vai voltar a ser. Ao longo dos séculos, a Abadia foi incendiada três vezes, e as três vezes foi reconstruída pela metade. É por isso que o telhado falta, e que as irmãs não consertam: dizem que assim o céu vê o que elas fazem.',
      agora: 'A Abadia nunca teve tantos moribundos, e nunca teve tão pouco pão. Na Várzea, as irmãs andam dizendo que os mortos não precisam de noivo para descansar, só de uma morte de verdade, e muitos viúvos trazem os seus para cá em vez de casá-los na cova. O barão da Várzea chama isso de roubo de terra e mandou pedir soldados a Ferro.',
      segredo: 'Nos porões da Abadia, as irmãs escondem gente que não vem para morrer: hereges de outra fé, que repartem pão de madrugada e dizem que a morte não vai ser consertada, vai ser vencida. As duas fés brigam o tempo todo. E se protegem uma à outra.',
      quem: [
        { n: 'Irmã Brígida', papel: 'irmã que anda pela Várzea oferecendo morte de verdade aos que iam casar com morto', quer: 'que nenhum morto da Várzea precise de noivo para ficar deitado', teme: 'os soldados que o barão mandou pedir' },
        { n: 'Irmã Custódia', papel: 'porteira da Abadia, que decide quem entra e quem espera', quer: 'que ninguém fique do lado de fora numa noite de geada', teme: 'abrir a porta para quem traz tocha' },
        { n: 'Velho Aurélio Vaz', papel: 'moribundo do catre nove, carroceiro de Ferro, morrendo há três semanas', quer: 'morrer antes que o filho chegue para levá-lo de volta a Durnhal', teme: 'ser registrado, e não enterrado' }
      ]
    },
    pontos: [
      { id: 'ab_horta', t: 'Trabalhar uma tarde na horta de ervas amargas', txt: 'Losna, arruda, erva-moura, tudo amargo, porque o que é doce aqui atrai o que não deve. A irmã que trabalha ao lado não fala, só aponta o que arrancar e o que deixar. No fim da tarde ela dá a cada um de vocês um maço de ervas amarradas com linha. "Para quem vocês gostam, quando chegar a hora", diz. "Ferve, dá de beber, e segura a mão."' },
      { id: 'ab_velar', t: 'Velar um moribundo até o fim', teste: { sv: 'sab', cd: 12 }, desc: 'Na Abadia, ninguém morre sozinho; quando as irmãs não dão conta, pedem a quem estiver de passagem que segure uma mão.', ok: { txt: 'A mão é de um desconhecido, magra, quente demais. Ele conta coisas sem ordem: uma mulher, um cachorro, um campo de trigo em Ferro. Perto da madrugada, aperta forte, e depois solta. A irmã que vem fechar os olhos diz que foi uma morte boa, inteira, e que ele não vai voltar. É a primeira vez em Brumafunda que alguém diz isso e vocês acreditam.', fx: [{ trevas: -1 }, { xp: 20 }] }, falha: { txt: 'A noite é longa demais, e em algum momento a mão de vocês afrouxa. Quando acordam, o catre está vazio e uma irmã está trocando a palha. "Foi em paz", ela diz, sem acusar. "Mas foi sozinho." Não dá para saber qual das duas coisas dói mais.' } },
      { id: 'ab_perguntar', t: 'Perguntar às irmãs o que fazem para o morto não voltar', txt: 'A irmã que ouve a pergunta para de dobrar o lençol, olha para vocês com uma pena cansada e volta a dobrar. "Seguramos a mão", diz. "E fazemos a última coisa." Qual coisa? "A última." Ela empilha o lençol dobrado com os outros. "Quando vocês tiverem carregado peso bastante, alguém aqui conta. Agora não. Agora vocês ainda dormem."' }
    ],
    v: 1
  },

  'lug:abadia_ilvane/interior': {
    n: 'A Enfermaria Comprida', chamada: 'Entrar na enfermaria da Abadia', estrato: 'interior', variante: 'nave',
    txt: {
      desc: 'A enfermaria ocupa a antiga nave da Abadia, e onde havia bancos há catres, em duas filas, até o altar. O altar não tem imagem: tem uma bacia de pedra com água, onde as irmãs lavam as mãos entre um moribundo e outro. A luz entra pelo telhado que falta e cai bem no meio da nave, e é ali, debaixo do céu, que as irmãs põem quem está mais perto do fim.',
      clima: ['Uma irmã muda um catre de lugar, para debaixo do buraco do telhado.', 'Alguém num catre canta baixinho uma canção de outro reino, e o vizinho, de outro reino, acompanha.', 'A água da bacia do altar treme sozinha quando alguém morre.'],
      sentidos: { cheiro: 'ervas fervidas, palha e sabão de cinza', som: 'respiração, reza curta e passos de chinelo', luz: 'um quadrado de céu cinzento no meio da nave' },
      gente: 'Moribundos de quatro impérios, irmãs que não dormem e famílias sentadas no chão, encostadas nos catres.'
    },
    pontos: [
      { id: 'ec_bacia', t: 'Lavar as mãos na bacia do altar', txt: 'A água é fria e não tem cheiro nenhum, e depois de lavar as mãos nela fica uma sensação estranha de leveza, como se alguma coisa tivesse sido deixada ali. As irmãs fazem isso entre cada moribundo. Uma delas diz que é para não levar de um para o outro o que cada um carrega. Ela não diz o quê.' },
      /* Jamila das Mangas (js/martires_2.js) só copia aqui enquanto vive solta */
      { id: 'ec_copista', t: 'Conversar com a copista que anota os nomes dos que morrem', se: [{ semFlag: 'mr_jamila_morto' }, { semFlag: 'mr_jamila_preso' }, { semFlag: 'mr_jamila_salvo' }], teste: { per: 'persuasao', cd: 12 }, desc: 'Numa mesa perto da porta, uma moça de mangas bordadas de nomes até o cotovelo copia num caderno o nome e a vila de cada moribundo, antes do fim.', ok: { txt: 'Ela fala depressa e ri de nervoso, e cita versos de um livro que vocês não conhecem. Copia os nomes porque, de onde ela vem, nomes se apagam, e alguém tem de guardar. Mostra a manga esquerda: cada nome bordado é de alguém que morreu ali. "Se um dia eu esquecer quem eu sou", diz, "pelo menos lembro deles."', fx: [{ xp: 15 }] }, falha: { txt: 'Ela esconde o caderno com o braço, por instinto, e depois pede desculpas, envergonhada. "Hábito", diz. "De onde eu venho, quem lê o que você escreve leva junto."' } },
      { id: 'ec_caderno', t: 'Olhar a mesa perto da porta', se: { flag: 'mr_jamila_morto' }, txt: 'Na mesa perto da porta, o caderno dos nomes continua aberto. Uma irmã copia agora o nome e a vila de cada moribundo, com letra pior e mais devagar, e deixa a manga esquerda arregaçada, para não esquecer de quem aprendeu.' },
      { id: 'ec_templo', t: 'Pedir às irmãs cuidado para as feridas', acao: 'templo' }
    ],
    substitui: ['pontos'],
    luz: 'penumbra', perigo: 0, musica: 'templo', v: 1
  },

  'lug:abadia_ilvane/alto': {
    n: 'O Campanário sem Sino', chamada: 'Subir ao campanário vazio', estrato: 'alto', variante: 'campanario',
    txt: {
      desc: 'O campanário da Abadia não tem sino. Tirou-se há muito tempo, dizem, porque na Marca sino quer dizer morto solto, e aqui ninguém se solta. Sobrou a viga, a corda cortada e um ninho de corujas. Do alto se vê a Várzea inteira, alagada em quadrados como um tabuleiro, com os cemitérios pequenos de cerca branca, e, ao sul, a linha nítida onde o Brejo Cinzento começa a tirar a cor das coisas.',
      clima: ['Uma coruja abre um olho, julga, e fecha.', 'Lá embaixo, na Várzea, alguém solta um barquinho de vela no lago.'],
      sentidos: { cheiro: 'pena de coruja e pedra fria', som: 'vento na viga vazia e a corda cortada batendo', luz: 'a da Várzea inteira, mansa e úmida' }
    },
    pontos: [
      { id: 'cs_corda', t: 'Puxar a corda cortada do sino que não existe', txt: 'Não acontece nada, é claro. Mas lá embaixo, no claustro, uma irmã para no meio do caminho e olha para cima, e depois outra, e depois um moribundo que estava sentado no catre debaixo do buraco do telhado. Não ouviram nada. Mesmo assim, olharam. A corda cortada fica balançando por muito tempo depois que vocês a soltam.' },
      { id: 'cs_brejo', t: 'Olhar para o Brejo Cinzento lá de cima', teste: { per: 'percepcao', cd: 13 }, desc: 'Do campanário se vê a borda do brejo, onde a cor das coisas vai embora.', ok: { txt: 'Na borda cinza, sentados em pedras, há gente. Doze, quinze, imóveis, cada um numa pedra, de costas para a Várzea e de frente para a névoa. Não se mexem. E bem no fundo, onde a névoa é mais grossa, uma figura pequena anda de pedra em pedra, devagar, como quem confere se todos ainda estão ali.', fx: [{ xp: 15 }] }, falha: { txt: 'A névoa do brejo é só cinza, e olhar para ela por muito tempo dá uma vontade grande de sentar e não levantar mais. Vocês descem do campanário mais cansados do que subiram.' } }
    ],
    substitui: ['pontos'],
    luz: 'dia', perigo: 0, musica: 'alto', v: 1
  },

  'lug:abadia_ilvane/subsolo': {
    n: 'Os Porões da Abadia', chamada: 'Descer aos porões da Abadia', estrato: 'subsolo', variante: 'catacumba',
    acesso: { teste: { per: 'persuasao', cd: 13 }, fechado: 'A porta dos porões fica atrás da cozinha, e a irmã que guarda a cozinha não deixa passar ninguém que não saiba por que quer descer. É preciso convencê-la de que vocês não trazem tocha.' },
    txt: {
      desc: 'Os porões da Abadia são as catacumbas velhas do mosteiro, de abóbadas baixas, onde as irmãs de séculos dormem nos nichos, de costas, sem prego nenhum, e nenhuma raspa. Entre os nichos, em esteiras, há gente viva escondida: hereges de outra fé, fugitivos dos quatro impérios, gente que reparte pão de madrugada e se despede dizendo que a manhã vem. As irmãs descem com comida e brigam com eles sobre a morte. Depois sobem, e voltam no dia seguinte.',
      clima: ['Uma irmã e um herege discutem, baixinho, se a morte vai ser consertada ou vencida, e dividem o pão no meio da briga.', 'Alguém lê uma folha copiada à mão à luz de uma vela só.', 'Um nicho tem uma irmã tão antiga que o osso virou pedra, e ainda está de mãos juntas.'],
      sentidos: { cheiro: 'pedra fria, pão e cera de abelha', som: 'vozes baixas, discussão e riso contido', luz: 'uma vela que passa de esteira em esteira' }
    },
    pontos: [
      { id: 'pab_briga', t: 'Ouvir a briga entre as duas fés', txt: '"Vencida?", pergunta a irmã, de pão na mão. "Então ninguém morre mais? Que fé mais assustadora." O herege, um homem de marca de Ferro no peito, ri baixo: "A sua também assusta, irmã." Ela resmunga e dá a ele a metade maior do pão. Lá em cima, os quatro impérios queimariam os dois na mesma fogueira. Aqui embaixo, eles discutem como irmãos.' },
      { id: 'pab_ajudar', t: 'Ajudar a esconder um fugitivo recém-chegado', se: [{ semFlag: 'mr_jamila_morto' }, { semFlag: 'mr_jamila_preso' }, { semFlag: 'mr_jamila_salvo' }], teste: { per: 'enganacao', cd: 13 }, desc: 'Uma patrulha passou pela estrada da Várzea perguntando por uma mulher de mangas bordadas, e os porões precisam de uma história para contar à porta.', ok: { txt: 'A história que vocês inventam é tão boa que a irmã da cozinha a repete à patrulha palavra por palavra, sem piscar: uma moribunda de febre negra, contagiosa, que ninguém pode ver. A patrulha não desce. A mulher das mangas bordadas, nos porões, borda naquela noite um nome novo na manga, e não diz de quem é.', fx: [{ rep: 'povo', v: 1 }, { xp: 20 }] }, falha: { txt: 'A história não convence, e a patrulha desce até a cozinha. Não acha ninguém, porque os porões se esvaziam em silêncio por uma passagem que vocês não viram. Mas levam, por desconfiança, dois sacos de pão das irmãs.', fx: [{ rep: 'ferro', v: -1 }] } },
      /* a mesma ajuda quando a mulher das mangas já não foge por aqui: outro fugitivo */
      { id: 'pab_esconder', t: 'Ajudar a esconder um fugitivo recém-chegado', se: { ou: [{ flag: 'mr_jamila_morto' }, { flag: 'mr_jamila_preso' }, { flag: 'mr_jamila_salvo' }] }, teste: { per: 'enganacao', cd: 13 }, desc: 'Uma patrulha passou pela estrada da Várzea perguntando por um velho de Sahrim que fugiu do Tributo, e os porões precisam de uma história para contar à porta.', ok: { txt: 'A história que vocês inventam é tão boa que a irmã da cozinha a repete à patrulha palavra por palavra, sem piscar: um moribundo de febre negra, contagiosa, que ninguém pode ver. A patrulha não desce. O velho, nos porões, reparte o pão daquela noite com vocês e diz o próprio nome inteiro, devagar, como quem confere se ainda está lá.', fx: [{ rep: 'povo', v: 1 }, { xp: 20 }] }, falha: { txt: 'A história não convence, e a patrulha desce até a cozinha. Não acha ninguém, porque os porões se esvaziam em silêncio por uma passagem que vocês não viram. Mas levam, por desconfiança, dois sacos de pão das irmãs.', fx: [{ rep: 'ferro', v: -1 }] } },
      { id: 'pab_dormir', t: 'Dormir nos porões, entre as irmãs antigas', descanso: 'longo' }
    ],
    substitui: ['pontos', 'encontros'],
    luz: 'penumbra', perigo: 0, musica: 'templo', v: 1
  }
});

/* ======================================================================
   Brejo Cinzento e a Escola da Procissão
   ====================================================================== */
AMB.registrarMuitos({
  'lug:brejo_cinzento': {
    txt: {
      desc: 'Os juncos mortos acabam numa linha reta, como se alguém tivesse desenhado a borda. Do outro lado, a névoa é tão cinza que apaga as cores das roupas: o vermelho de um lenço vira cinza, o verde das folhas vira cinza, a pele vira cinza. Quem entra sozinho costuma sentar numa pedra e simplesmente parar de querer. As pedras do brejo estão cheias de gente sentada, e nenhuma delas se vira quando alguém passa.',
      clima: ['Um passo além da borda, e a cor do sangue de um arranhão sai cinza.', 'Uma pessoa sentada numa pedra respira devagar, de olhos abertos, e não pisca.', 'Lá dentro, longe, alguém chora baixo, sem soluço, de quem já não espera.', 'A vontade de voltar fica pesada, e depois fica leve, e depois some.'],
      sentidos: { cheiro: 'nenhum, e isso é o pior', som: 'um choro muito longe e o silêncio de perto', luz: 'cinza sem fim, sem sombra e sem cor' },
      gente: 'Os que sentaram nas pedras e pararam de querer. E, de vez em quando, gente de unhas pretas que anda pelo brejo sem sentar, como quem conhece o caminho.'
    },
    pontos: [
      { id: 'bc_sentado', t: 'Tentar levantar alguém sentado numa pedra', teste: { per: 'persuasao', cd: 14 }, desc: 'Na borda do brejo, um homem de roupa de noivo está sentado numa pedra há dias, de olhos abertos, esperando ninguém.', ok: { txt: 'Leva tempo. As palavras parecem não chegar, e então uma chega: o nome de alguém que ele deixou na Várzea. Ele pisca. A cor volta ao rosto devagar, como água subindo num pano. Levanta, olha em volta como quem acorda num lugar estranho, e chora de verdade, com som. Do brejo, de muito longe, o outro choro para por um instante.', fx: [{ trevas: -1 }, { xp: 25 }] }, falha: { txt: 'Ele não ouve. E depois de algum tempo falando com ele, a pedra ao lado começa a parecer um bom lugar para sentar um pouco, só um pouco. Vocês se arrancam dali com esforço, e a cor demora a voltar às mãos.', fx: [{ cond: 'exausto' }] } },
      { id: 'bc_unhas', t: 'Seguir a gente de unhas pretas que não senta', teste: { per: 'furtividade', cd: 13 }, desc: 'Às vezes, gente de unhas pretas atravessa o brejo sem parar, por um caminho que só eles parecem ver.', ok: { txt: 'O caminho deles é feito de pedras que não são pedras: tampas, de turfa endurecida, pintadas de cinza para parecer pedra. Numa delas, maior, eles batem três vezes com o pé, dizem uma frase baixa e a tampa se abre para dentro. Lá embaixo, uma escada. Lá embaixo, uma luz verde.', fx: [{ flag: 'amb_bc_tampa' }, { xp: 20 }] }, falha: { txt: 'Eles somem na névoa, e quando vocês percebem estão parados há muito tempo, de pé, olhando para nada. Alguém bate no ombro de vocês, de leve. Não há ninguém quando se viram. Mas o ombro ficou frio.' } },
      { id: 'bc_cantar', t: 'Cantar alto no brejo, para não parar de querer', txt: 'A voz sai cinza também, sem cor, mas sai. E enquanto ela sai, a vontade fica. Uma canção boba de taverna, depois outra, depois a canção do peixe de pé dos juncais. Os sentados nas pedras não se viram. Mas um deles, o mais perto, mexe um dedo no ritmo, e continua mexendo quando vocês já foram embora.' }
    ],
    v: 1
  },

  'lug:brejo_cinzento/subsolo': {
    n: 'A Pedra que é Tampa', chamada: 'Descer pela pedra que é tampa', estrato: 'subsolo', variante: 'gruta',
    acesso: { se: { flag: 'amb_bc_tampa' }, fechado: 'Todas as pedras do brejo são iguais: cinzas, frias e cheias de gente sentada. Se alguma é tampa, não é esta. É preciso saber qual, ou seguir quem sabe.', revela: 'amb_bc_tampa' },
    txt: {
      desc: 'Debaixo da tampa, uma escada de turfa desce para uma gruta onde a cor volta de repente, quase com violência: o verde da luz engarrafada, o vermelho da própria mão, o amarelo de uma vela. Os despregadores fizeram ali um posto de passagem, com bancos, um fogareiro e uma prateleira de vidros escuros. Daqui partem as procissões, e daqui se desce mais.',
      clima: ['A cor volta às mãos tão depressa que dói.', 'Num vidro da prateleira, uma sombra se encolhe quando a luz passa por ela.', 'Lá de baixo, muitos passos ao mesmo tempo, no mesmo ritmo, devagar.'],
      sentidos: { cheiro: 'turfa, fumaça de fogareiro e cera', som: 'passos ritmados que sobem de baixo', luz: 'verde e viva, depois de tanto cinza' }
    },
    pontos: [
      { id: 'pt_vidros', t: 'Examinar os vidros escuros da prateleira', teste: { per: 'arcanismo', cd: 13 }, desc: 'Os vidros do posto guardam sombras colhidas no brejo, e cada um tem um nome escrito a giz.', ok: { txt: 'As sombras do brejo são diferentes: não se mexem, não encostam a mão no vidro, não fazem nada. Ficam sentadas, de cabeça baixa, como os donos ficaram nas pedras lá em cima. Os despregadores colhem os que pararam de querer porque eles não reclamam. "Sombra de brejo é a mais obediente", diz uma etiqueta. "Anda para onde se manda."', fx: [{ xp: 15 }] }, falha: { txt: 'Os vidros são frios e escuros, e um deles, quando a mão encosta, fica mais escuro ainda. Melhor deixar onde está.' } },
      { id: 'pt_fogareiro', t: 'Esquentar as mãos no fogareiro do posto', descanso: 'curto' },
      { id: 'pt_passos', t: 'Seguir os passos ritmados que sobem de baixo', teste: { per: 'percepcao', cd: 13 }, desc: 'De algum lugar abaixo do posto sobem muitos passos no mesmo ritmo, devagar, e a prateleira de vidros treme a cada um.', ok: { txt: 'Atrás da prateleira de vidros, uma cortina de rede velha esconde uma escada de turfa que desce para uma galeria alta. Lá embaixo, uma fila de mortos anda em silêncio, de tornozelos limpos, e uma voz baixa repete a mesma frase a cada passo. É a Escola.', fx: [{ flag: 'amb_rev_brejo_cinzento_abismo' }, { xp: 20 }] }, falha: { txt: 'Os passos param quando vocês param, e recomeçam quando vocês andam, e depois de um tempo não dá mais para saber se são os de baixo ou os de vocês.' } },
      { id: 'masmorra', t: 'Voltar ao cinza e seguir até o fundo do brejo', desc: 'O Brejo Sem Cor, onde a névoa é mais grossa', acao: 'masmorra', k: 'mas' }
    ],
    encontros: [{ p: 2, g: [['a_cansado', 2]] }, { p: 1, g: [['sombra', 2]] }, { p: 1, g: [['inquieto', 2]] }],
    substitui: ['pontos', 'encontros'],
    luz: 'penumbra', perigo: 2, musica: 'subsolo', v: 1
  },

  'lug:brejo_cinzento/subsolo/abismo': {
    n: 'A Escola da Procissão', chamada: 'Descer até a Escola da Procissão', estrato: 'abismo', variante: 'cidade', sociedade: 'despregadores',
    acesso: { teste: { per: 'religiao', cd: 13 }, fechado: 'A escada do posto desce para uma galeria por onde passa uma procissão de mortos, em fila, devagar, guiados por gente viva. Quem desce no meio dela sem saber o passo certo é empurrado de volta, ou levado junto. É preciso entender o ritmo antes de entrar.' },
    txt: {
      desc: 'A Escola da Procissão é uma galeria comprida e alta da Cova, com degraus dos dois lados como um anfiteatro, e no meio, no chão de turfa batida, os mortos andam. Andam em fila, de tornozelos limpos, despregados, guiados por aprendizes que dizem a fórmula baixinho a cada passo. É aqui que os despregadores ensinam a Senda: arrancar o prego, colher a sombra, dar o passo. Os alunos assistem dos degraus, tomando nota, como estudantes de qualquer ofício.',
      clima: ['Um aprendiz erra a fórmula, e o morto que ele guiava para, vira a cabeça e olha para ele.', 'Uma Procissionária corrige a postura de um aluno com uma vareta, sem levantar a voz.', 'A fila de mortos faz a curva no fim da galeria e volta, como água num rego.'],
      sentidos: { cheiro: 'turfa batida, cera e uma coisa doce de carne velha', som: 'passos em uníssono e a fórmula repetida em cochicho', luz: 'fogo-fátuo em gaiolas penduradas no teto' },
      gente: 'Aprendizes da Vala, Meias-Sombras que já colheram, Procissionários de mãos frias, e, nos degraus de cima, alunos de fora, de outras regiões, que pagaram caro para aprender.'
    },
    pontos: [
      { id: 'ep_assistir', t: 'Assistir a uma aula da Senda dos Despregadores', txt: 'A Procissionária explica como quem ensina a cortar lenha: o prego sai inclinado, no sentido contrário ao que entrou, e se puxa com a respiração do morto, não com a do vivo. A sombra se colhe pelo calcanhar. E o passo, depois, é de quem disse a fórmula, até alguém mais forte dizer de novo. "Morto não é gente", ela diz, batendo a vareta na palma. "É ferramenta que já foi gente. Não se tem pena de ferramenta. Se cuida."' },
      { id: 'ep_aluno', t: 'Inscrever-se como aluno por uma noite', teste: { per: 'arcanismo', cd: 14 }, desc: 'A Escola aceita alunos de fora por uma noite, pelo preço de um corpo ou de uma sombra; quem tem jeito ganha desconto.', ok: { txt: 'O prego sai inclinado, como ensinaram, e a sombra vem pelo calcanhar como água por um pano. O morto dá um passo, e é o passo de vocês. A Procissionária assiste sem expressão e no fim faz um aceno curto. "Tem mão", diz. "Volta quando quiser aprender o resto. O resto é mais caro." Por um bom tempo depois disso, os mortos de Brumafunda olham de um jeito diferente para quem aprendeu.', fx: [{ flag: 'amb_ep_aluno' }, { trevas: 1 }, { xp: 30 }] }, falha: { txt: 'O prego sai reto, e o morto sente. Vira a cabeça, abre a boca, e a Procissionária tem de bater nele com a vareta três vezes até ele voltar à fila. Ela não grita. Só aponta a saída, e anota alguma coisa num caderno.', fx: [{ dano: '1d6', t: 'necro' }] } },
      { id: 'ep_romper', t: 'Romper a fila da procissão', txt: 'Basta entrar no meio dela e quebrar o ritmo. Os mortos param todos de uma vez, a fórmula se perde na boca dos aprendizes, e por um instante a procissão inteira é só gente morta, solta, sem dono, numa galeria cheia de vivos.', luta: { inim: [['inquieto', 3], ['carnical', 1]], ok: { txt: 'Quando a última volta a cair, a galeria está em silêncio. Os aprendizes olham com raiva; a Procissionária, com interesse. "Meia hora de aula perdida", diz ela. "E três sombras soltas, que agora são de ninguém. Vocês não entendem o que fizeram. Ou entendem, e é pior."', fx: [{ flag: 'amb_ep_rompeu' }, { xp: 35 }] } } },
      { id: 'ep_soltos', t: 'Perguntar para onde vão os mortos depois da aula', teste: { per: 'intuicao', cd: 14 }, desc: 'Os mortos da procissão saem da Escola por um túnel do fundo, guiados por Procissionários, e não voltam.', ok: { txt: 'Uma Meia-Sombra jovem, orgulhosa, responde sem pensar: vão para onde alguém pagou. Para as minas de Durnhal, que precisam de braço. Para o cais de baixo, no Porto. E alguns, os de sangue mais forte, para gente de pálpebras pintadas, que paga em prata e pergunta se o morto rezava. Ela percebe tarde que falou demais, e se cala.', fx: [{ flag: 'amb_ep_destino' }, { xp: 20 }] }, falha: { txt: '"Para casa", diz o Procissionário, sorrindo. "Todo morto quer ir para casa. Nós só mostramos o caminho." Ele não está brincando, e isso é o pior.' } }
    ],
    encontros: [{ p: 2, g: [['inquieto', 3]] }, { p: 1, g: [['carnical', 2]] }, { p: 1, g: [['sombra', 2]], nv: [2, 10] }, { p: 1, g: [['srd_livido', 1], ['inquieto', 2]], nv: [3, 10] }],
    substitui: ['pontos', 'encontros'],
    luz: 'penumbra', perigo: 2, musica: 'abismo', v: 1
  }
});

/* ======================================================================
   Casal dos Noivos
   ====================================================================== */
AMB.registrarMuitos({
  'lug:m2_casal_noivos': {
    txt: {
      desc: 'O Casal dos Noivos é uma aldeia de casas baixas no meio da Várzea, cercada de cemitérios pequenos de cerca branca, um para cada família, com covas lado a lado como camas de casal. Em todas as mesas há um prato a mais, virado para baixo, e nas portas a Noiva da Cheia está pintada a cal, caminhando para dentro da água. Aqui os viúvos continuam casados, e os mortos solteiros casam no oitavo dia, para ter por que ficar deitados.',
      clima: ['Uma viúva passa com um cobertor dobrado debaixo do braço, a caminho da cova do marido.', 'Numa cerca branca, um anel de junco novo foi pendurado de manhã.', 'Um meirinho de chapéu e livro conta os cemitérios de longe, e anota.', 'O cheiro de mel de urze sobe das colmeias atrás das casas.'],
      sentidos: { cheiro: 'urze, mel e cera de vela', som: 'abelhas, conversa doce e um anel de junco sendo trançado', luz: 'mansa, de fim de tarde, o dia inteiro' },
      gente: 'Viúvos e viúvas de anel de junco, famílias inteiras casadas com os seus mortos, apicultores de urze e o meirinho do barão, que todos cumprimentam e ninguém convida.'
    },
    historia: {
      fundacao: 'A Noiva da Cheia, dizem, era daqui: casou com o noivo afogado na primeira grande enchente e caminhou para dentro da água atrás dele. Os mortos da aldeia ficaram quietos por um ano inteiro depois disso. Desde então, o Casal casa os seus mortos com os seus vivos, e os mortos casados ficam deitados, quase sempre.',
      ferida: 'A várzea já foi dos varzeanos, e foi comprada ao Império de Ferro por um punhado de prata pela família Lousão, quando ninguém mais a queria. O primeiro barão fez a lei: quem é casado com morto não herda, não vende e não arrenda terra. Em três gerações, metade da várzea dos viúvos foi parar no outeiro do barão, e a outra metade está indo.',
      agora: 'As irmãs da Abadia andam pela várzea dizendo que os mortos não precisam de noivo, só de morte de verdade, e muitas famílias começaram a levar os seus para lá em vez de casá-los na cova. O barão chama isso de heresia e de roubo de terra e mandou pedir soldados a Ferro. Os jovens do Casal estão divididos, e os cemitérios pequenos, cheios.',
      segredo: 'A taxa do anel, que o barão cobra de cada casamento com morto, não vai para o outeiro. Vai, toda lua, para um homem de unhas pretas que espera na Margem Cinzenta, e que nunca casou ninguém.',
      quem: [
        { n: 'Teodora Urzal', papel: 'mãe que casa o filho morto com a vizinha no oitavo dia', quer: 'que o filho fique deitado, nem que custe a terra da vizinha', teme: 'que ele levante e venha bater na porta' },
        { n: 'Idalina Salgueiro', papel: 'moça de dezesseis anos, noiva de um morto por escolha alheia', quer: 'casar com quem está vivo, do outro lado da cerca', teme: 'o anel de junco queimado no dedo' },
        { n: 'Bartolomeu Sapal', papel: 'meirinho do barão, de chapéu e livro', quer: 'anotar cada casamento com morto, e cada terra que muda de mão', teme: 'que o barão descubra o que ele anota a mais' },
        { n: 'Aldemar Lousão', papel: 'barão da Várzea, último da família, que janta em pé', quer: 'a várzea inteira, pedaço por pedaço', teme: 'a cadeira à cabeceira da mesa, onde ninguém senta' }
      ]
    },
    pontos: [
      { id: 'cn_prato', t: 'Sentar no lugar do prato virado, sem convite', txt: 'A casa inteira para de comer. Pela lei da Várzea, quem senta no lugar do noivo de baixo sem convite tem de casar com o morto da casa. A dona da casa, uma senhora de anel de junco, olha para vocês um longo tempo e depois ri, a primeira risada de verdade que se ouve no Casal em semanas. "O meu está lá embaixo há trinta anos", diz. "Ele ia gostar de vocês. Mas eu tenho ciúme." E desvira o prato para vocês comerem nele.' },
      { id: 'cn_anel', t: 'Aprender a trançar um anel de junco', teste: { per: 'prestidigitacao', cd: 11 }, desc: 'Os anéis dos casamentos com morto são trançados de junco verde, com sete voltas, e quem trança mal dá azar ao casal.', ok: { txt: 'Sete voltas, apertadas, sem ponta solta. A velha que ensina examina o anel contra a luz e o guarda no avental, satisfeita. "Esse vai para um casamento bom", diz. "Um dos raros, em que o vivo quis." Ela dá em troca um favo de mel de urze embrulhado em folha.', fx: [{ item: 'racao' }, { xp: 10 }] }, falha: { txt: 'A sexta volta escapa, o junco se desfaz, e a velha faz o sinal de afastar azar três vezes sobre a cabeça de quem trançou. "Melhor nunca casar com morto", aconselha. "Nem com vivo, talvez."' } },
      { id: 'cn_meirinho', t: 'Espiar o livro do meirinho do barão', teste: { per: 'prestidigitacao', cd: 14 }, desc: 'Bartolomeu Sapal anota tudo num livro de capa preta, e não o larga nem para comer.', ok: { txt: 'O livro tem duas colunas: na primeira, os casamentos com morto e as terras que mudaram de mão. Na segunda, em letra menor, a taxa do anel de cada casamento, e ao lado de cada taxa a mesma marca, um prego dobrado em anzol, e uma data: a da lua nova seguinte. O dinheiro do anel não vai para o barão.', fx: [{ flag: 'amb_cn_anel' }, { xp: 20 }] }, falha: { txt: 'O meirinho fecha o livro e olha para vocês com uma calma ofensiva. "Está tudo escrito aqui", diz, batendo na capa. "Inclusive quem tentou ler." Ele anota alguma coisa, devagar, e vai embora.' } }
    ],
    v: 1
  },

  'lug:m2_casal_noivos/interior': {
    estrato: 'interior', variante: 'taverna',
    txt: {
      desc: 'O Anel de Junco é a estalagem do Casal, uma casa comprida de pedra baixa onde todas as mesas têm dois pratos, e um deles fica sempre virado. Nas paredes, centenas de anéis de junco secos estão pendurados em pregos, um para cada casamento com morto da aldeia, com o nome dos dois noivos numa fita. O licor de urze é servido em dois copos, e o segundo fica na beira da mesa até evaporar.',
      clima: ['Uma fita de anel se desamarra sozinha da parede e cai no chão, e a dona a recoloca sem comentar.', 'Um viúvo brinda com o copo do morto antes de beber o próprio.'],
      sentidos: { cheiro: 'licor de urze, cera e pão de castanha', som: 'conversa doce e brinde em dois copos', luz: 'velas de cera de abelha, amarelas e mansas' },
      gente: 'Viúvos, casais em que um dos dois está debaixo da terra, e apicultores que vendem o mel do bolo de noivado.'
    },
    pontos: [
      { id: 'comer', t: 'Comer bolo de noivado', desc: '2 pp', fx: [{ ouro: -0.2 }, { cura: '1d4' }], txt: 'O bolo é escuro, de castanha e mel de urze, e vem partido ao meio, como no casamento: uma metade se come, a outra se embrulha para enterrar. A dona da casa explica que quem não tem morto para quem enterrar a metade pode deixá-la no prato virado. "Alguém vem buscar", diz, e não explica quem.' },
      { id: 'aj_aneis', t: 'Ler as fitas dos anéis da parede', teste: { per: 'investigacao', cd: 12 }, desc: 'Cada anel de junco da parede tem uma fita com o nome de dois noivos, um vivo e um morto.', ok: { txt: 'Na fileira mais velha, os nomes são de gente que casou por amor com quem perdeu. Nas fileiras novas, os vivos se repetem: o mesmo homem casado com quatro mortas, a mesma moça com dois mortos, famílias pobres que casaram todo mundo com todo mundo. E em todas as fitas novas, um carimbo pequeno do barão: taxa paga.', fx: [{ xp: 10 }] }, falha: { txt: 'São nomes demais, fitas demais, e o junco seco esfarela ao toque. A dona da casa pede, gentil, que não mexam, porque cada anel que cai é um morto que pode acordar.' } }
    ],
    luz: 'penumbra', perigo: 0, musica: 'taverna', v: 1
  },

  'lug:m2_casal_noivos/subsolo': {
    n: 'Os Leitos Alagados', chamada: 'Descer aos leitos de família, na cheia', estrato: 'subsolo', variante: 'catacumba',
    txt: {
      desc: 'Debaixo dos cemitérios pequenos de cerca branca, as famílias mais antigas do Casal cavaram leitos de pedra, covas duplas lado a lado, para o vivo deitar um dia ao lado do morto com quem casou. Na cheia, a água entra por baixo e enche tudo até a cintura. As flores que as famílias jogam lá em cima descem pelas frestas e boiam aqui embaixo, em cima dos leitos, como num casamento debaixo da água.',
      clima: ['Uma flor desce por uma fresta e pousa na água, devagar.', 'Num leito duplo, um dos lados está vazio, esperando, e tem um cobertor dobrado em cima.', 'A água se mexe em volta de um leito como se alguém virasse de lado lá dentro.'],
      sentidos: { cheiro: 'flor apodrecida, água parada e cera', som: 'água gotejando e um suspiro que pode ser bolha', luz: 'só a que vocês trouxerem' }
    },
    pontos: [
      { id: 'la_vazio', t: 'Deitar no lado vazio de um leito duplo', txt: 'A pedra é fria e a água chega à orelha. Ao lado, debaixo da tampa de pedra do outro lado do leito, uma coisa se mexe, só um pouco, como quem chega mais perto para não ficar sozinho. Não raspa. Não ataca. Só chega mais perto. Vocês levantam antes de descobrir o que acontece se ficarem.' },
      { id: 'la_noiva', t: 'Esperar a Noiva da Cheia nos leitos alagados', se: { nivel: 2 }, txt: 'Na água, uma figura de vestido branco boia de leito em leito, procurando, e onde ela para, alguém levanta. Ela para perto de vocês.', luta: { inim: [['afogado', 1], ['inquieto', 2]], ok: { txt: 'A figura de branco afunda, e os que ela chamou voltam a deitar. Lá em cima, na aldeia, ninguém ouviu nada. Amanhã, duas famílias vão achar as covas dos seus mortos remexidas e as flores espalhadas, e vão ter de casar de novo.', fx: [{ xp: 30 }] } } }
    ],
    encontros: [{ p: 2, g: [['inquieto', 2]] }, { p: 1, g: [['afogado', 1]], nv: [2, 10] }, { p: 1, g: [['srd_sapo_gigante', 1]] }],
    substitui: ['pontos', 'encontros'],
    luz: 'trevas', perigo: 1, musica: 'subsolo', v: 1
  }
});

/* ======================================================================
   Velário
   ====================================================================== */
AMB.registrarMuitos({
  'lug:m2_velario': {
    txt: {
      desc: 'O Velário é uma aldeia de barqueiros na beira do Lago das Velas, um lago raso e redondo onde as cheias se demoram. Cada morto da Várzea ganha um barquinho de casca com uma vela acesa, solto no lago na oitava noite. Se a vela chega acesa ao meio do lago, o morto fica. Se apaga antes, ele vai raspar. De noite o lago inteiro brilha como um céu deitado, e a margem é coberta de cera de séculos.',
      clima: ['Um barquinho de vela se solta da margem sozinho e vai para o meio do lago.', 'A cera da margem estala sob a bota, como gelo fino.', 'Uma viúva de xale preto olha uma vela parada na metade do caminho e não pisca.', 'Os barqueiros cantam baixinho para o vento não soprar.'],
      sentidos: { cheiro: 'cera derretida, casca de árvore e água de lago', som: 'o estalo da cera e o canto baixo dos barqueiros', luz: 'mil velas pequenas na água, à noite; de dia, cinza e cera' },
      gente: 'Barqueiros que fazem barquinhos de casca, viúvas que esperam na margem, e o mestre dos barqueiros, que vende duas velas: uma que apaga e uma que não.'
    },
    historia: {
      fundacao: 'Dizem que o lago se encheu de velas pela primeira vez na noite em que a Noiva da Cheia caminhou para dentro da água: as mulheres da Várzea soltaram barquinhos com luz para ela achar o caminho de volta, e ela não voltou, mas os mortos daquela noite ficaram todos deitados. A aldeia nasceu em volta da margem, para fazer os barquinhos.',
      ferida: 'Há uma geração, um inverno de vento forte apagou todas as velas da oitava noite antes do meio do lago, e quarenta mortos levantaram de uma vez na Várzea. Desde então, o mestre dos barqueiros passou a vender a vela de cera branca, que não apaga, por cinco peças de ouro. Os pobres compram a de sebo.',
      agora: 'Os pobres compram a vela de sebo, que apaga, e os mortos dos pobres raspam. Os ricos compram a de cera branca, e os mortos dos ricos ficam. Ninguém no Velário diz isso em voz alta, mas todo mundo sabe, e as pegadas molhadas que saem do lago de madrugada são sempre de pés descalços.',
      segredo: 'A vela de cera branca não apaga porque o pavio é feito de cabelo de morto que nunca levantou, e o mestre dos barqueiros compra esse cabelo, aos fios, de alguém que vem pelo Brejo Cinzento.',
      quem: [
        { n: 'Olegário Corvelo', papel: 'mestre dos barqueiros, que vende as duas velas', quer: 'que o Velário continue sendo a única aldeia que vende vela que não apaga', teme: 'que descubram o que tem no pavio' },
        { n: 'Severina Ribanceira', papel: 'viúva cuja vela apagou na metade do lago', quer: 'que o marido fique deitado, e não sabe como', teme: 'as pegadas molhadas na porta de casa' },
        { n: 'Zezito Lasca', papel: 'aprendiz de barqueiro, que faz os barquinhos mais bonitos do lago', quer: 'fazer um barquinho que chegue ao meio com vela de sebo', teme: 'o vento da oitava noite' }
      ]
    },
    pontos: [
      { id: 'vl_barquinho', t: 'Fazer um barquinho de casca com o aprendiz', teste: { per: 'prestidigitacao', cd: 12 }, desc: 'Zezito Lasca jura que um barquinho bem feito leva até vela de sebo ao meio do lago, se for feito com cuidado e sem pressa.', ok: { txt: 'A casca dobra, o mastro de junco entra firme, a vela de sebo fica bem no centro. Na água, o barquinho anda reto e devagar, sem virar, e a chama treme mas não apaga. Chega ao meio. Zezito grita, depois tapa a boca, porque no Velário não se grita na beira do lago, e depois ri tanto que chora.', fx: [{ flag: 'amb_vl_barco' }, { xp: 15 }] }, falha: { txt: 'O barquinho tomba de lado na primeira onda e a vela se apaga com um chiado. Zezito suspira e diz que o lago é assim, que só respeita quem tem paciência, e que amanhã ele ensina de novo.' } },
      { id: 'vl_vela', t: 'Comprar uma vela de cera branca para uma viúva pobre', desc: '5 po', fx: [{ ouro: -5 }, { rep: 'povo', v: 1 }], txt: 'Olegário embrulha a vela branca em pano e a entrega como quem entrega uma joia, sem olhar para quem vai usar. Severina Ribanceira recebe sem agradecer, porque não consegue falar, e põe a vela no barquinho do marido com as mãos tremendo. A chama vai até o meio do lago e fica lá, pequena, a noite inteira.' },
      { id: 'vl_pavio', t: 'Examinar o pavio de uma vela branca', teste: { per: 'investigacao', cd: 14 }, desc: 'As velas de cera branca do mestre dos barqueiros nunca apagam, e ninguém sabe por quê.', ok: { txt: 'O pavio não é de algodão. É de cabelo trançado, fino, escuro, de gente. Cabelo de morto, e de morto que não levantou: os de Brumafunda sabem pelo cheiro de turfa limpa, sem a doçura podre. Alguém está vendendo os cabelos dos mortos que ficaram deitados, para que os dos ricos fiquem também.', fx: [{ flag: 'amb_vl_pavio' }, { xp: 20 }] }, falha: { txt: 'O pavio é duro e escuro e não se desmancha. Olegário vê vocês mexendo na vela e a toma de volta, com um sorriso que não chega aos olhos. "Vela comprada se usa", diz. "Não se estuda."' } }
    ],
    v: 1
  },

  'lug:m2_velario/ceu': {
    n: 'O Céu Deitado', chamada: 'Olhar o lago e o céu de uma vez', estrato: 'ceu', variante: 'mitico',
    txt: {
      desc: 'Na oitava noite de algum morto, quando todas as velas estão no lago, o céu do Velário fica de cabeça para baixo: em cima, a névoa abre e aparecem as estrelas; embaixo, as velas brilham na água, e não dá mais para saber qual é qual. Os barqueiros dizem que nessa hora o céu e o lago trocam de lugar por um instante, e que é assim que os mortos que ficam deitados sobem para algum lugar. Os que raspam, não.',
      clima: ['Uma vela do lago apaga, e uma estrela do céu cai no mesmo instante.', 'O reflexo da lua no lago tem uma vela no meio, que ninguém soltou.', 'Uma estrela cadente atravessa o céu de lado, e os barqueiros cantam mais baixo.'],
      sentidos: { luz: 'velas e estrelas ao mesmo tempo, sem diferença', som: 'o canto dos barqueiros e a água parada', cheiro: 'cera quente e noite de lago' }
    },
    pontos: [
      { id: 'cd_contar', t: 'Contar as velas que chegam ao meio', teste: { per: 'percepcao', cd: 12 }, desc: 'Os barqueiros contam as velas que chegam acesas ao meio do lago, e cada uma é um morto que fica.', ok: { txt: 'Dezesseis chegam. Nove apagam antes. Das nove, sete eram de sebo. E das dezesseis que chegaram, onze eram de cera branca. Vocês não precisam de barqueiro para fazer essa conta, e nenhum barqueiro faz em voz alta.', fx: [{ xp: 10 }] }, falha: { txt: 'As velas e as estrelas se misturam, e a conta se perde no reflexo. Por um instante, parece que vocês estão boiando no céu, e não em pé na margem.' } },
      { id: 'cd_soprar', t: 'Soprar o vento a favor das velas de sebo', txt: 'Não serve para nada, todo mundo sabe. Mas vocês sopram assim mesmo, da margem, devagar, na direção do meio do lago. E as viúvas pobres da margem, uma a uma, começam a soprar também, sem dizer nada, até a margem inteira estar soprando. Três velas de sebo chegam ao meio naquela noite. Pode ter sido o vento.' }
    ],
    substitui: ['pontos'],
    luz: 'penumbra', perigo: 0, musica: 'ceu', v: 1
  },

  'lug:m2_velario/interior': {
    estrato: 'interior', variante: 'taverna',
    txt: {
      desc: 'A Vela Torta é ao mesmo tempo taverna e oficina: numa ponta, barqueiros bebem licor de urze; na outra, as velas secam penduradas pelo pavio em varais, centenas, brancas e amarelas, balançando com o calor do fogo. O teto é preto de fuligem de cera, e tudo ali dentro cheira a vela, inclusive a sopa.',
      clima: ['Uma vela de sebo cai do varal e a dona a pendura de novo sem olhar.', 'As velas brancas, num varal separado, ficam trancadas atrás de uma grade.'],
      sentidos: { cheiro: 'cera, sebo e sopa que cheira a vela', som: 'o crepitar do fogo e a conversa baixa dos barqueiros', luz: 'cem velas acesas para secar, e nenhuma para iluminar' },
      gente: 'Barqueiros, viúvas que esperam a oitava noite e o mestre dos barqueiros, que conta as velas brancas antes de dormir.'
    },
    pontos: [
      { id: 'vt_varal', t: 'Contar as velas brancas do varal trancado', txt: 'São vinte e duas, cada uma com um papelzinho amarrado: o nome de quem encomendou. São nomes de gente da Várzea que tem terra, e do barão, e do meirinho, e de uma tabeliã do Turfal que não tem morto na Várzea nenhum. A dona da Vela Torta vê vocês olhando e passa um pano sobre a grade, como quem cobre uma gaiola.' },
      { id: 'dormir', t: 'Pedir um canto para dormir entre os varais', acao: 'estalagem' }
    ],
    luz: 'penumbra', perigo: 0, musica: 'taverna', v: 1
  }
});
