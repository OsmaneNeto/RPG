/* Crônicas de Vaelmor — AMBIENTES AUTORAIS das Terras sem Reino (2/5).
   O resto do Turfal do Vau (Feira das Mortalhas, Turfeira do Santo, Cartório das Promessas) e o Malhadal
   (Pregaria, Forja Funda, Gafaria da Névoa), com três entradas da Cova dos Mil Pregos e a Catacumba da Turfa.
   Só AMB.registrar / AMB.registrarMuitos (docs/MUNDO.md §2). */
'use strict';

/* ======================================================================
   Feira das Mortalhas e o Mercado das Sombras
   ====================================================================== */
AMB.registrarMuitos({
  'lug:m2_feira_mortalhas': {
    txt: {
      desc: 'A Feira das Mortalhas é uma rua de barracas de lona cinzenta na beira da estrada, e tudo o que se vende nela serve a um morto: mortalhas dobradas em pilhas, pregos por dúzia, velas grossas, tábuas de caixão com travessa de ferro, carpideiras por hora. No fim da rua, debaixo de um toldo, um corretor anota nomes num livro de capa de couro, e os pobres fazem fila para vender a única coisa de valor que ainda têm, que é o próprio corpo, entregue depois.',
      clima: ['Uma carpideira de aluguel ensaia o choro sentada num caixote, e para quando ninguém olha.', 'Um homem de fita parda no tornozelo experimenta uma mortalha, para ver se serve.', 'O vento enfuna a lona das barracas, e por um instante parecem velas de barco.', 'Um vendedor grita a dúzia de pregos em três preços, um para cada tamanho de pobreza.'],
      sentidos: { cheiro: 'linho novo, sebo de vela e chá de salgueiro', som: 'pregões, martelinho de caixão e choro ensaiado', luz: 'cinza de lona, sem sol' },
      gente: 'Turfeiros que vêm comprar o enterro de um parente, prometidos de fita parda que vêm ver o próprio enterro, carpideiras, alquimistas de luvas e compradores de corpos que medem a altura das pessoas com uma vara.'
    },
    historia: {
      fundacao: 'Começou como três barracas no cruzamento da estrada do vau com a da turfa, onde as carroças paravam para dar água aos bois. Uma viúva vendia mortalha, um ferreiro vendia prego e um padre vendia reza. Em cinquenta anos, a reza ficou cara, o prego ficou contado, e a mortalha foi a única coisa que não subiu, porque quem costura é pobre também.',
      ferida: 'Há duas gerações, os alquimistas do Porto dos Ossos e os pregueiros do Malhadal descobriram que comprar o corpo em vida sai mais barato do que comprar o morto. A tabeliã do Cartório aceitou registrar. Desde então, a mercadoria mais vendida da Feira não está nas barracas: está na fila, de pé, esperando a vez de assinar com o dedo.',
      agora: 'A Feira nunca teve tanta freguesia. O ferro triplicou, o inverno vem duro, e quem não tem cova seca vende o corpo para pagar a da mãe ou a do marido. Os prometidos andam de fita parda no tornozelo e ninguém pode chorar por eles quando morrem. E ultimamente eles morrem mais depressa do que deviam, o que ninguém comenta em voz alta.',
      segredo: 'Debaixo de uma das barracas de mortalha há uma adega mais funda do que qualquer adega precisa ser. As carpideiras de aluguel sabem qual é, e cobram para não saber.',
      quem: [
        { n: 'Narciso Sepúlveda', papel: 'corretor de promessas, de casaco bom e fitas pardas no braço', quer: 'fechar mais promessas do que qualquer corretor do Turfal antes do inverno', teme: 'que alguém leia o livro dele com atenção' },
        { n: 'Urbano Turfeiro', papel: 'velho turfeiro que conta os prometidos que passam pela estrada', quer: 'saber por que tantos prometidos morrem antes do tempo', teme: 'acabar na própria conta' },
        { n: 'Engrácia Charneca', papel: 'turfeira velha que vendeu o corpo para dar casa paga ao marido', quer: 'ver a tabuleta do marido pregada no outeiro antes de morrer', teme: 'que o comprador venha buscá-la antes do inverno' },
        { n: 'Dona Celeste Linho', papel: 'costureira de mortalhas há quarenta anos', quer: 'costurar a própria mortalha com o linho bom que guarda escondido', teme: 'ser enterrada no brejo, onde os mortos voltam' }
      ]
    },
    pontos: [
      { id: 'fm_mortalha', t: 'Experimentar uma mortalha, por superstição', txt: 'Dona Celeste ajusta o linho nos ombros com alfinetes na boca e diz, sem tirar os alfinetes, que é costume do Turfal: quem experimenta a mortalha em vida engana a morte por um ano, porque a morte vê o corpo já vestido e acha que é serviço feito. "Não funciona", ela acrescenta, "mas o linho é bom, e vocês ficam bonitos."' },
      { id: 'fm_fila', t: 'Ouvir a fila do corretor', teste: { per: 'intuicao', cd: 13 }, desc: 'A fila diante do toldo de Narciso Sepúlveda é longa e calada, e cada um traz no rosto o preço que vai pedir.', ok: { txt: 'Ninguém na fila quer estar ali, e todos sabem exatamente quanto vale. Um homem forte calcula o próprio peso em voz baixa. Uma mulher conta nos dedos os invernos que o pai ainda aguenta. E três dos prometidos que saem com fita nova no tornozelo saem também com um copo de chá na mão, que o corretor oferece com um sorriso, e que nenhum dos três acha estranho.', fx: [{ flag: 'amb_fm_cha' }, { xp: 15 }] }, falha: { txt: 'É só uma fila de gente pobre, e a pobreza não tem graça de olhar. Um prometido de fita parda encara vocês de volta e pergunta, sem raiva, quanto vocês acham que ele vale.' } },
      { id: 'fm_carpideira', t: 'Contratar uma carpideira para chorar por alguém vivo', desc: '1 po', fx: [{ ouro: -1 }], txt: 'A carpideira não pergunta por quem. Senta, ajeita o véu e chora, de verdade, com lágrima e soluço, por um de vocês que está ali de pé, olhando. É a coisa mais estranha do mundo ouvir alguém chorar a sua morte com tanto talento. No fim ela assoa o nariz, guarda a moeda e diz: "Agora, quando for a hora, já está chorado."' },
      { id: 'fm_adega', t: 'Perguntar às carpideiras qual barraca tem adega funda', se: { semFlag: 'amb_fm_adega' }, teste: { per: 'persuasao', cd: 13 }, desc: 'As carpideiras de aluguel sabem de tudo o que acontece na Feira, e cobram para não saber.', ok: { txt: 'A mais velha delas olha para os lados e aponta com o queixo a barraca de Dona Celeste, a costureira. "Debaixo das pilhas de linho", diz. "Desce gente lá que não volta pela mesma porta. E não pergunta mais nada, que eu não chorei por vocês ainda."', fx: [{ flag: 'amb_fm_adega' }, { xp: 10 }] }, falha: { txt: 'As carpideiras se entreolham e começam a chorar, as sete ao mesmo tempo, alto, até juntar gente. Quando a gente junta, param. A mensagem é clara: aqui quem pergunta demais ganha velório.' } }
    ],
    v: 1
  },

  'lug:m2_feira_mortalhas/interior': {
    estrato: 'interior', variante: 'taverna',
    txt: {
      desc: 'O Lençol Dobrado é a estalagem da Feira, e tudo nela vem de segunda mão: os bancos são tábuas de caixão que não foram usadas, as toalhas são mortalhas que o freguês recusou, e as velas são as que sobraram dos velórios da semana. A dona diz que nada aqui dá azar, porque nada foi estreado. Os prometidos bebem num canto separado, de fita parda à mostra, e ninguém senta com eles, por respeito ou por medo de ser confundido.',
      clima: ['Um prometido brinda sozinho ao próprio comprador, e ri.', 'A vela de velório da mesa ainda tem o nome do morto escrito na cera.', 'Um alquimista de luvas paga a conta de um prometido e o observa beber.'],
      sentidos: { cheiro: 'cera, linho guardado e cerveja de centeio', som: 'conversa baixa e a lona da Feira batendo lá fora', luz: 'velas de velório, de todos os tamanhos' },
      gente: 'Compradores, vendedores, prometidos e carpideiras de folga. É a única taverna de Brumafunda onde se pode beber ao lado da pessoa que é dona do seu corpo.'
    },
    pontos: [
      { id: 'ld_canto', t: 'Sentar no canto dos prometidos', txt: 'Ninguém manda vocês saírem, mas a conversa para. Depois de um tempo, um rapaz de fita parda pergunta se vocês também venderam. Ele vendeu para pagar a cova da irmã, por seis peças, e acha que fez bom negócio, porque a cova custava nove e o comprador deu o resto em chá. "Chá bom", diz. "Para os nervos." As mãos dele tremem em volta do copo.' },
      { id: 'ld_vela', t: 'Ler os nomes escritos nas velas de velório', teste: { per: 'investigacao', cd: 12 }, desc: 'Cada vela que sobra de um velório vem com o nome do morto riscado na cera, e a dona as usa nas mesas até acabarem.', ok: { txt: 'Doze velas, doze nomes. Sete deles têm, riscado ao lado, um pequeno "p" de prometido. E os sete morreram no último mês, de "febre de nervos", segundo a dona, que diz isso com a naturalidade de quem diz que choveu. Ninguém morria de febre de nervos no Turfal até o ano passado.', fx: [{ flag: 'amb_fm_velas' }, { xp: 15 }] }, falha: { txt: 'A cera está mole, as letras borradas, e a vela de uma das mesas apaga sozinha quando vocês se debruçam sobre ela. A dona vem acender de novo e diz, sem olhar, que é melhor deixar os mortos em paz pelo menos na hora da janta.' } }
    ],
    luz: 'penumbra', perigo: 0, musica: 'taverna', v: 1
  },

  'lug:m2_feira_mortalhas/subsolo': {
    n: 'A Adega das Mortalhas', chamada: 'Descer à adega da barraca de linho', estrato: 'subsolo', variante: 'porao',
    acesso: { se: { flag: 'amb_fm_adega' }, fechado: 'Todas as barracas parecem iguais, de lona e tábua, e nenhuma delas parece ter porão. Alguém na Feira sabe qual tem. É preciso perguntar a quem sabe.', revela: 'amb_fm_adega' },
    txt: {
      desc: 'Debaixo das pilhas de linho da barraca de Dona Celeste, um alçapão de tábua dá numa adega de turfa cheia de rolos de mortalha guardados em prateleiras, como pão. Ao fundo, atrás do último rolo, a adega não acaba: continua num corredor estreito que desce em degraus de turfa, escorado com tábuas de caixão, e de lá de baixo vem um cheiro de enguia frita e uma conversa abafada.',
      clima: ['Um rolo de linho cai da prateleira e se desenrola sozinho até o meio da adega.', 'Lá embaixo, alguém ri, e o riso sobe pelos degraus como fumaça.'],
      sentidos: { cheiro: 'linho guardado, turfa e enguia', som: 'conversa abafada e água correndo longe', luz: 'nenhuma, além de uma vela de sebo no último degrau' }
    },
    pontos: [
      { id: 'am_linho', t: 'Procurar o linho bom que Dona Celeste esconde', uma: 1, teste: { per: 'investigacao', cd: 11 }, desc: 'Entre os rolos de mortalha de pobre, a costureira guarda um linho branco de verdade, para ela mesma.', ok: { txt: 'Está num baú pequeno, embrulhado em pano de saco, com um bilhete: "para mim, e não vendam". Debaixo do linho, uma bolsinha de moedas que ela juntou a vida inteira para a cova seca. Vocês podem deixar tudo onde está. A bolsinha não pesa muito.', fx: [{ flag: 'amb_fm_linho_visto' }, { xp: 10 }] }, falha: { txt: 'Só linho de pobre, enrolado e contado. Um dos rolos tem uma mancha velha de sangue que a lavagem não tirou, e alguém costurou um remendo por cima, com cuidado, em forma de flor.' } },
      { id: 'am_degraus', t: 'Escutar no alto dos degraus', fx: [{ flag: 'amb_rev_m2_feira_mortalhas_abismo' }], txt: 'A conversa lá embaixo é de compra e venda. "Seis pregos de ferro e uma sombra de carpideira." "Sombra de carpideira chora sozinha, não quero." "Então sete pregos." Alguém tilinta moedas que não soam como moedas. E por cima de tudo, muito baixo, uma velha cantarola uma canção de ninar sem letra.' }
    ],
    encontros: [{ p: 1, g: [['srd_rato_gigante', 3]] }, { p: 1, g: [['inquieto', 1]] }],
    substitui: ['pontos', 'encontros'],
    luz: 'trevas', perigo: 1, musica: 'subsolo', v: 1
  },

  'lug:m2_feira_mortalhas/subsolo/abismo': {
    n: 'O Mercado das Sombras', chamada: 'Descer ao Mercado das Sombras', estrato: 'abismo', variante: 'mercado', sociedade: 'despregadores',
    acesso: { teste: { per: 'furtividade', cd: 12 }, fechado: 'No fim dos degraus, um homem de unhas pretas está sentado num caixote, de vigia, e olha para o escuro com a paciência de quem já viu muita gente descer. Ou se passa por ele sem ser notado, ou se volta para cima.' },
    txt: {
      desc: 'Os degraus da adega terminam numa galeria larga da Cova, onde o povo de baixo faz feira em cima de passarelas de prancha. Aqui se vende o que lá em cima não tem nome: sombras engarrafadas em vidro escuro, que se mexem quando ninguém olha; pregos de prata, que valem uma fortuna; corpos prometidos, entregues antes da hora, deitados em pranchas com a fita parda no tornozelo. Ninguém grita pregão. Tudo se negocia no ouvido.',
      clima: ['Uma sombra dentro de um vidro encosta a mão no vidro, por dentro.', 'Um comprador pesa um saco de pregos tortos na mão, sem balança, e faz cara de quem foi roubado.', 'Uma carpideira de aluguel oferece choro a um morto que já está sendo vendido.', 'Alguém paga em prata limpa, e a galeria inteira olha para ver quem é.'],
      sentidos: { cheiro: 'enguia frita, cera e uma coisa fria que não tem nome', som: 'cochicho, vidro batendo em vidro e água por baixo das pranchas', luz: 'fogo-fátuo engarrafado, verde, pendurado em varas' },
      gente: 'Despregadores, necromantes de passagem, alquimistas sem luva, contrabandistas de corpos e fregueses de pálpebras pintadas que pagam o dobro sem pechinchar.'
    },
    pontos: [
      { id: 'ms_sombra', t: 'Perguntar quanto custa uma sombra', txt: 'Depende de quem era. Sombra de pobre vale três pregos tortos, porque não sabe fazer nada. Sombra de soldado vale uma prata, porque obedece. Sombra de carpideira não vale nada, porque chora sozinha dentro do vidro. A mais cara da feira é uma sombra de padre, que reza baixinho o dia inteiro, e que ninguém compra porque ninguém aguenta ouvir.' },
      { id: 'ms_vender', t: 'Vender a própria sombra', uma: 1, desc: 'paga bem, e não volta', fx: [{ ouro: 12 }, { trevas: 1 }, { log: 'Uma sombra ficou à venda no Mercado das Sombras.' }], txt: 'O despregador encosta um vidro escuro no chão, onde a sombra cai, e diz a fórmula baixinho. Não dói. A sombra sobe para dentro do vidro como água sobe num pano, e lá dentro ela se encolhe num canto, de costas. Ele paga em prata e pregos, sem regatear. Daqui em diante, nenhuma vela faz sombra de quem vendeu, e os cachorros de Brumafunda vão latir para essa pessoa sem saber por quê.' },
      { id: 'ms_formula', t: 'Aprender a fórmula dos despregadores', teste: { per: 'arcanismo', cd: 14 }, desc: 'Um velho despregador ensina a quem pagar uma rodada a fórmula que tira o passo de um morto, e jura que só funciona na boca de quem já arrancou um prego.', ok: { txt: '"Tiro o prego do teu tornozelo. Teu passo agora é meu." A frase é simples, mas o velho faz repetir até a voz sair certa, baixa, sem pressa, do jeito que se fala com bicho assustado. "E se ele perguntar de volta de quem é o teu passo", diz, "não responde. Nunca responde."', fx: [{ flag: 'amb_cova_formula' }, { xp: 20 }] }, falha: { txt: 'A voz sai alta demais, ou com pressa, ou com medo, e o velho balança a cabeça. Num vidro da banca ao lado, uma sombra se vira para vocês, interessada. "Viu?", diz o velho. "Errado assim, quem atende não é o morto."', fx: [{ trevas: 1 }] } },
      { id: 'ms_prometidos', t: 'Olhar as pranchas dos prometidos', teste: { per: 'medicina', cd: 13 }, desc: 'Os corpos prometidos chegam do Cartório deitados em pranchas, com a fita parda no tornozelo, à espera de quem os comprou.', ok: { txt: 'Quatro dos corpos têm os lábios roxos e um cheiro de amêndoa amarga debaixo do cheiro de turfa. Não morreram de febre. Alguém apressou a entrega. Um despregador vê vocês olhando e dá de ombros: "Lá em cima é que matam. Aqui embaixo só se compra."', fx: [{ flag: 'amb_ms_veneno' }, { xp: 20 }] }, falha: { txt: 'Mortos são mortos. O vendedor das pranchas cobra uma prata só por vocês terem olhado de perto, e paga-se, porque aqui não se discute com quem vende corpo.', fx: [{ ouro: -0.1 }] } },
      { id: 'ms_vigilia', t: 'Observar quem compra o sangue dos vidros pequenos', txt: 'Numa banca do canto, frascos pequenos, de vidro claro, com um sangue que não escurece. Quem compra são os de pálpebras pintadas, e só eles: pagam em prata limpa e perguntam sempre a mesma coisa, se o dono do sangue morreu rezando. O despregador da banca responde que sim para todos, e cospe depois que vão embora. Ninguém mais compra daquela banca.' },
      { id: 'ms_loja', t: 'Comprar mortalha, vela e prego de quem não pergunta nada', loja: 'm2_mortalhas', desc: 'o mesmo da Feira, mais barato e sem recibo' }
    ],
    encontros: [{ p: 2, g: [['inquieto', 2]] }, { p: 1, g: [['srd_fogo_fatuo', 1]] }, { p: 1, g: [['bandido', 3]] }, { p: 1, g: [['srd_livido', 1]], nv: [3, 10] }],
    substitui: ['pontos', 'encontros'],
    luz: 'penumbra', perigo: 2, musica: 'abismo', v: 1
  }
});

/* ======================================================================
   Turfeira do Santo e a Catacumba da Turfa
   ====================================================================== */
AMB.registrarMuitos({
  'lug:m2_turfeira': {
    txt: {
      desc: 'A Turfeira do Santo é um punhado de casas de turfa em volta de uma capela de junco trançado, no meio dos degraus pretos de onde se tira o chão para queimar. Dentro da capela, deitado num estrado de tábuas, está o homem que os cortadores tiraram inteiro do brejo há três gerações: pele de couro escuro, cabelo ruivo de lama, um laço de corda no pescoço e o rosto em paz. Ele nunca levantou. Ali dizem que é o único morto de Brumafunda que morreu direito.',
      clima: ['Os turfeiros cortam em fila, de joelhos, cantando baixo para saber onde está cada um na névoa.', 'A fumaça de uma lareira tem cheiro doce, e a família inteira dorme fora.', 'Antes de clarear, alguém sai da capela de junco e some na névoa, sem pressa.'],
      sentidos: { cheiro: 'turfa cortada, fumaça e junco seco', som: 'pás em fila e o canto baixo dos cortadores', luz: 'cinza grossa, de fumaça parada' },
      gente: 'Cortadores de turfa de costelas à mostra, velhos que vêm encostar a cabeça no peito do santo e, de madrugada, desconhecidos que repartem um pão na capela e vão embora sem dizer o nome.'
    },
    historia: {
      fundacao: 'Os primeiros cortadores vieram atrás da turfa boa, que queima devagar, e acharam no terceiro degrau um homem inteiro, deitado na água preta como quem dorme, de rosto em paz. Esperaram oito dias que ele levantasse. Ele não levantou. No nono dia trançaram a capela de junco em volta dele, e a aldeia cresceu em volta da capela.',
      ferida: 'Num inverno de fome, um turfeiro tentou vender o santo a um alquimista de Porto dos Ossos e o levou embora numa carroça. A turfa da aldeia teve cheiro doce durante um ano inteiro, e os mortos de três famílias entraram pela chaminé. O santo foi trazido de volta, e o turfeiro, enterrado no brejo, de bruços, onde ele quis vender o outro.',
      agora: 'A aldeia está mais pobre do que nunca, a turfa da última leva cheirou doce de novo, e um mercador de Mil Espelhos ofereceu pelo santo mais prata do que a Turfeira inteira já viu junta. Os velhos dizem não. Os moços, de costelas à mostra, olham para o inverno e não dizem nada.',
      segredo: 'O estrado do santo tem uma tábua solta, e debaixo dela há uma escada. Quem desce de madrugada e responde certo à saudação de quem está lá embaixo ganha pão, e quem responde errado volta para cima sem ter visto nada.',
      quem: [
        { n: 'Teodósio Turfeiro', papel: 'o velho que cuida do santo desde menino', quer: 'morrer como o santo, inteiro e quieto, e ser deitado ao lado dele', teme: 'que vendam o santo enquanto ele dorme' },
        { n: 'Benvinda Corte', papel: 'cortadora de turfa, mãe de quatro, a primeira da fila', quer: 'passar o inverno sem vender nada que não possa comprar de volta', teme: 'o cheiro doce da fumaça' },
        { n: 'Nasir Vel-Hadan', papel: 'mercador de Mil Espelhos, de turbante branco e caixão de vidro', quer: 'levar o santo para o Arquivo, onde ele seria lembrado para sempre', teme: 'voltar de mãos vazias a quem o mandou' }
      ]
    },
    pontos: [
      { id: 'tsa_peito', t: 'Encostar a cabeça no peito do santo', txt: 'O couro é frio e liso, e cheira a turfa e a um fumo muito antigo. Por um instante, não se ouve nada, nem o vento, nem as pás lá fora, nem o próprio coração. É o silêncio de que falam os turfeiros, e é por ele que os velhos vêm de longe. Quando a cabeça levanta, o mundo volta de uma vez, barulhento demais.' },
      { id: 'tsa_madrugada', t: 'Dormir na capela até a madrugada', teste: { per: 'percepcao', cd: 12 }, desc: 'Os turfeiros dizem que a capela tem visitas de madrugada, e que é melhor não estar acordado para ver.', ok: { txt: 'Antes do sol, a tábua do estrado se levanta sozinha e sai dela uma mulher de xale, com um pão debaixo do braço. Ela vê vocês, para e diz baixinho: "A manhã vem." Espera. Quando ninguém responde, sorri, triste, parte o pão, deixa metade no chão ao lado de vocês e sai pela porta de junco. A tábua ficou mal fechada.', fx: [{ flag: 'amb_turfa_senha' }, { xp: 15 }] }, falha: { txt: 'O sono vem pesado, cheio de água preta. De manhã, há meio pão no chão ao lado de vocês, ainda morno, e ninguém na capela além do santo.', fx: [{ item: 'racao' }] } },
      { id: 'tsa_gritar', t: 'Perguntar em voz alta onde os hereges se reúnem', fx: [{ flag: 'amb_turfa_senha' }, { rep: 'ferro', v: -1 }], txt: 'A aldeia inteira fica quieta como a capela. Ninguém responde. Mais tarde, uma velha que nunca tinha visto vocês passa por perto carregando turfa e diz, sem parar de andar e sem olhar: "A manhã vem." Atrás dela, um turfeiro de cara fechada já vai pela estrada do vau, apressado, na direção de quem paga por notícia de hereges.' },
      { id: 'tsa_mercador', t: 'Conversar com o mercador do caixão de vidro', teste: { per: 'intuicao', cd: 13 }, desc: 'Nasir Vel-Hadan espera na porta da capela, paciente, com o caixão de vidro encostado na parede de junco.', ok: { txt: 'Ele é sincero, e isso é o pior. Acredita que o santo seria mais feliz lembrado num salão de espelhos do que esquecido num brejo. Mas quando fala de quem o mandou, a voz muda: não é o Arquivo que quer o santo, é alguém que paga o Arquivo, e que perguntou, antes de tudo, se o homem do brejo "morreu de verdade".', fx: [{ xp: 15 }] }, falha: { txt: 'Ele fala de espelhos, de memória, de eternidade, com uma voz bonita e cansada, e no fim oferece a vocês uma comissão de dez por cento se convencerem os velhos. Ofende sem querer, e nem percebe.' } }
    ],
    v: 1
  },

  'lug:m2_turfeira/interior': {
    estrato: 'interior', variante: 'taverna',
    txt: {
      desc: 'O Torrão Quente é uma casa de turfa com uma lareira no meio do chão, sem chaminé, onde a fumaça sai por um buraco no teto quando quer. Os cortadores bebem fumo-de-cova sentados em tijolos de turfa e comem torta de turfeiro com as mãos sujas de terra. Antes de pôr turfa nova no fogo, o dono a cheira, devagar, e às vezes joga o tijolo de volta na pilha sem dizer por quê.',
      clima: ['O dono cheira um tijolo de turfa, franze a testa e o devolve à pilha.', 'A fumaça desce em vez de subir, e todo mundo tosse junto.'],
      sentidos: { cheiro: 'fumaça de turfa, toucinho e terra', som: 'tosse, riso curto e a brasa estalando', luz: 'vermelha, da lareira do chão' },
      gente: 'Cortadores de turfa, um ou outro devoto de passagem que veio ver o santo, e gente que dorme ali porque em casa a fumaça cheirou doce.'
    },
    pontos: [
      { id: 'tq_cheirar', t: 'Aprender a cheirar a turfa como o dono', teste: { per: 'sobrevivencia', cd: 12 }, desc: 'Turfa de terra de cova tem um cheiro doce, que os turfeiros reconhecem de longe; quem não reconhece dorme com os mortos dentro de casa.', ok: { txt: 'O doce está lá, por baixo da fumaça, como mel estragado. Vocês apontam o tijolo certo, e o dono ri pela primeira vez na noite. "Esse vai para o brejo", diz, e joga lá fora. "Agora vocês podem dormir em qualquer casa de Brumafunda."', fx: [{ xp: 10 }] }, falha: { txt: 'Todo tijolo cheira a fumaça e a terra. O dono balança a cabeça, com pena. "Então durmam perto da porta", aconselha. "Assim, se entrarem pela chaminé, vocês saem primeiro."' } },
      { id: 'dormir', t: 'Pedir um canto perto da lareira, com as famílias da fumaça doce', acao: 'estalagem' }
    ],
    luz: 'penumbra', perigo: 0, musica: 'taverna', v: 1
  },

  'lug:m2_turfeira/subsolo': {
    n: 'A Catacumba da Turfa', chamada: 'Descer pela tábua do estrado do santo', estrato: 'subsolo', variante: 'gruta', sociedade: 'turfa',
    acesso: { se: { flag: 'amb_turfa_senha' }, fechado: 'O estrado do santo é de tábuas velhas, e nenhuma parece solta. A capela não tem porta escondida, nem porão, nem nada além de junco e silêncio. Quem sabe onde fica a escada não conta a quem pergunta. Conta a quem passa a noite.', revela: 'amb_turfa_senha' },
    txt: {
      desc: 'Debaixo do santo, uma escada de turfa desce para uma gruta baixa, seca por milagre, de paredes alisadas à mão. Não há altar. Há um banco comprido, umas esteiras, um pão em cima de um pano e, pendurados na parede, dois gravetos amarrados com linha crua. Nos nichos dos lados, os mortos da gruta estão deitados de costas, de mãos juntas no peito e tornozelos limpos, sem prego nenhum. Nenhum deles raspa.',
      clima: ['Alguém lê baixinho uma folha copiada à mão: "Aos que estão em todos os reinos e em nenhum."', 'Um pequeno do Charco conta uma piada antes da prece, e a gruta inteira ri baixo.', 'Lá em cima, os pés de alguém passam pela capela, e todos ficam quietos até eles irem embora.'],
      sentidos: { cheiro: 'pão, turfa seca e cera de abelha', som: 'vozes baixas e riso contido', luz: 'uma vela só, que passa de mão em mão' },
      gente: 'Os da madrugada: turfeiros, gente de passagem de quatro impérios, de todo ofício e de nenhum. Ninguém pergunta o nome de ninguém.'
    },
    pontos: [
      { id: 'ct_saudacao', t: 'Responder "Já vem" a quem diz "A manhã vem"', txt: 'A mulher de xale que guarda a escada sorri como quem reencontra alguém. Ninguém pergunta de onde vocês vêm, nem a que deus juram, nem o que fizeram para chegar ali. Abrem espaço no banco. Aqui só há uma regra, e ela vem dita antes do pão: ninguém mata nesta casa. Nem para se defender. Nem os de cima, se descerem.' },
      { id: 'ct_pao', t: 'Repartir o pão com um desconhecido', fx: [{ cura: '1d8' }, { flag: 'amb_turfa_pao' }], txt: 'O pão é de centeio, duro, e parte-se com as mãos. Quem está ao lado é um velho de Ferro de marca no peito, ou uma moça de Sahrim de véu de viagem, ou um elfo que não come seiva; tanto faz, porque ninguém diz. O pão passa de mão em mão até acabar, e todos comem um pedaço igual. É pouco. Por alguma razão, alimenta como uma refeição inteira.' },
      { id: 'ct_cartas', t: 'Ler as Cartas copiadas à mão', teste: { per: 'religiao', cd: 12 }, desc: 'As Cartas são folhas sem assinatura, copiadas de mão em mão, que passam de reino em reino escondidas em bainhas, solas e forros.', ok: { txt: 'Dizem que acima dos céus dos deuses há uma luz que não cobra tributo. Que os deuses dos reinos vão cair como frutas maduras. Que a morte não vai ser remendada, vai ser vencida, e que os mortos deles vão levantar um dia, todos juntos e para o bem. Por isso os enterram de costas e sem prego: para não atrapalhar. É a fé mais assustadora de Brumafunda, e a mais calma.', fx: [{ xp: 20 }] }, falha: { txt: 'As letras são de muitas mãos, e as palavras são simples demais para fazer sentido de uma vez. Sobra uma frase, que fica na cabeça sem pedir licença: "A manhã vem."' } },
      { id: 'ct_carta', t: 'Aceitar levar uma Carta para outro reino', uma: 1, fx: [{ flag: 'amb_turfa_carta' }, { xp: 15 }], txt: 'A folha vem dobrada em oito e costurada no forro de um gibão, com linha crua. A mulher de xale avisa: em Ferro enforcam quem a carrega, na Memória apagam, na Vida queimam, no Véu entregam ao mar. "Se for pego, diga que achou", ela diz. "Ninguém acredita, mas às vezes ajuda." Ela beija os próprios dedos e encosta na costura.' },
      /* os da madrugada que se veem aqui (js/martires*.js): cada um só enquanto vive solto; o salvo não volta à
         Turfeira (Avelã foi para a Aldeia do Musgo, Anselmo para o Degredo Branco, Jamila é uma Vazia do oásis) */
      { id: 'ct_parteira', t: 'Sentar perto da parteira de cabelo branco', se: [{ semFlag: 'mr_avela_morto' }, { semFlag: 'mr_avela_preso' }, { semFlag: 'mr_avela_salvo' }], txt: 'Ela tem vinte e poucos anos e o cabelo todo branco, e mãos quentes, que esquenta ainda mais na vela antes de passá-la adiante. Cantarola uma cantiga de ninar com um buraco no meio do refrão e, quando chega no buraco, olha para quem está ao lado, esperando. Quem cantarola junto ganha um sorriso de quem achou parente.' },
      { id: 'ct_copista', t: 'Deixar a copista de mangas bordadas perguntar o seu nome', se: [{ semFlag: 'mr_jamila_morto' }, { semFlag: 'mr_jamila_preso' }, { semFlag: 'mr_jamila_salvo' }], txt: 'Ela fala depressa, ri de nervoso e tem as mangas bordadas até o cotovelo com nomes que não são dela. Pergunta o seu, e você diz. Ela não borda: só repete baixinho, duas vezes, como quem guarda no bolso. "Aqui ninguém pergunta o nome de ninguém", diz, envergonhada. "Eu sei. Eu pergunto assim mesmo."' },
      { id: 'ct_vagos', t: 'Reparar nos lugares vagos do banco comprido', se: { ou: [{ flag: 'mr_tito_morto' }, { flag: 'mr_anselmo_morto' }, { flag: 'mr_jamila_morto' }, { flag: 'mr_avela_morto' }, { flag: 'mr_estevao_morto' }, { flag: 'mr_hualin_morto' }] }, txt: 'No banco comprido, alguns lugares ficam vagos de propósito, e ninguém senta neles. Quando o pão passa, a mulher de xale estende a mão por cima de cada lugar vazio, devagar, como quem serve alguém, e segue. "A manhã vem", diz para o lugar. Não espera resposta.' },
      { id: 'ct_pintados', t: 'Perguntar o que fazem quando os de pálpebras pintadas batem à porta', se: [{ semFlag: 'mr_anselmo_morto' }, { semFlag: 'mr_anselmo_preso' }, { semFlag: 'mr_anselmo_salvo' }], txt: '"Damos pão", diz o carpinteiro enorme, devagar, como quem conta um artigo de lei. "Na porta. E não abrimos." Ele pensa um pouco. "Eles não insistem. Sorriem, agradecem, e voltam na lua seguinte. Os despregadores lá do fundo vendem para eles qualquer coisa. Nós não vendemos nada. Acho que é por isso que eles voltam."' },
      { id: 'ct_pintados_longe', t: 'Perguntar o que fazem quando os de pálpebras pintadas batem à porta', se: [{ semFlag: 'mr_anselmo_morto' }, { ou: [{ flag: 'mr_anselmo_preso' }, { flag: 'mr_anselmo_salvo' }] }], txt: '"Damos pão", diz a mulher de xale. "Na porta. E não abrimos." Ela olha para o canto do banco onde o carpinteiro enorme se sentava. "Quem respondia isso era ele, devagar, como quem conta um artigo de lei. A Lei de Ferro o levou para longe, e agora respondo eu, mais depressa. Eles sorriem, agradecem e voltam na lua seguinte. Nós continuamos sem vender nada."' },
      { id: 'ct_pintados_luto', t: 'Perguntar o que fazem quando os de pálpebras pintadas batem à porta', se: { flag: 'mr_anselmo_morto' }, txt: '"Damos pão", diz a mulher de xale. "Na porta. E não abrimos." Ela demora um pouco. "Quem respondia isso era o carpinteiro, devagar, como artigo de lei. O lugar dele no banco continua ali. Os de pálpebras pintadas ainda batem, e ainda ganham pão. Nós ainda não vendemos nada."' },
      { id: 'ct_dormir', t: 'Dormir na catacumba, entre os que esperam a manhã', descanso: 'longo' }
    ],
    substitui: ['pontos', 'encontros'],
    luz: 'penumbra', perigo: 0, musica: 'templo', v: 1
  }
});

/* ======================================================================
   Cartório das Promessas
   ====================================================================== */
AMB.registrarMuitos({
  'lug:m2_cartorio': {
    txt: {
      desc: 'O Cartório das Promessas é um casarão de tijolo de turfa, de janelas gradeadas e cheiro de cera, perto do Vau. Na porta há sempre uma fila de gente pobre esperando desde a véspera, alguns com o defunto no carrinho de mão, à espera de uma cova seca que vague. Lá dentro, sobre uma mesa de pinho, está o Livro das Promessas, grosso como um tronco, onde cada página é um corpo vendido em vida.',
      clima: ['Um escrivão sai à porta, lê um nome em voz alta, e alguém na fila começa a chorar de alívio.', 'O cheiro de cera derretida chega até a estrada.', 'Um carrinho de mão com um defunto espera na fila, e o dono dorme sentado ao lado.'],
      sentidos: { cheiro: 'cera, tinta e turfa queimada', som: 'pena arranhando papel e a fila murmurando', luz: 'janelas gradeadas que cortam o dia em fatias' },
      gente: 'Pobres em fila, escrivães de dedos pretos, compradores de casaco bom e uma tabeliã que nunca levanta a voz.'
    },
    historia: {
      fundacao: 'Contam que o primeiro Livro das Promessas foi escrito por um padre que, numa noite de fome, comprou o corpo de toda a vila e morreu antes de receber o primeiro. A família Bastião herdou o livro e a ideia, ergueu o casarão e passou a registrar, com selo e testemunha, o que antes se prometia no aperto de mão.',
      ferida: 'Os corpos do livro do padre, sem dono depois da morte dele, levantaram juntos no oitavo dia e foram embora pela estrada do vau, e nunca se soube para onde. Desde então, cada promessa tem dois nomes, o do vendido e o do comprador, para que nenhum corpo fique sem dono e saia andando atrás de um.',
      agora: 'A tabeliã Leocádia Bastião é dona de quase todas as covas secas entre o vau e a Feira, e basta ela riscar um nome do livro das covas para uma família inteira enterrar os seus no brejo. Desde o outono, o livro aceita promessas assinadas por mães em nome de quem ainda não sabe assinar, e metade do Turfal fala em queimar o casarão com a tabeliã dentro.',
      segredo: 'O Livro das Promessas que fica na mesa é uma cópia. O verdadeiro está num cofre debaixo do casarão, e tem páginas que a cópia não tem: as dos compradores que nunca vieram buscar.',
      quem: [
        { n: 'Leocádia Bastião', papel: 'tabeliã das covas, dona do Livro das Promessas', quer: 'que o livro feche as contas certas, sem nenhum corpo sem dono', teme: 'o dia em que o Turfal parar de precisar dela' },
        { n: 'Clementina Covelo', papel: 'mãe que vendeu um corpo por febre e quer desfazer a venda', quer: 'que o nome do filho saia do livro', teme: 'que a promessa só se troque, nunca se desfaça' },
        { n: 'Gervásio Pena', papel: 'escrivão mais velho do Cartório, de dedos pretos de tinta', quer: 'aposentar antes de ter de registrar mais uma página daquelas', teme: 'o cofre de baixo, que só ele e a tabeliã abrem' }
      ]
    },
    pontos: [
      { id: 'cpr_fila', t: 'Esperar na fila com os pobres', txt: 'A fila anda um passo por hora. Na frente de vocês, um velho conta que vendeu o corpo há vinte anos, por uma cova para a mulher, e que o comprador morreu antes dele. "Agora eu sou de um defunto", diz, e acha graça. "Quando eu morrer, o morto vem me buscar. Pelo menos é gente conhecida."' },
      { id: 'cpr_livro', t: 'Ler por cima do ombro do escrivão', teste: { per: 'prestidigitacao', cd: 14 }, desc: 'O livro aberto na mesa mostra nomes, preços e compradores, e o escrivão vira as páginas devagar.', ok: { txt: 'A página aberta tem doze nomes. Nove compradores são alquimistas do Porto dos Ossos; dois são pregueiros do Malhadal; e um é só uma marca, um prego dobrado em anzol, sem nome nenhum. O preço pago por esse último é o maior da página, e a data de entrega está riscada e corrigida para mais cedo.', fx: [{ flag: 'amb_cpr_anzol' }, { xp: 15 }] }, falha: { txt: 'O escrivão fecha o livro sem pressa e olha vocês por cima dos óculos. "Promessa é de quem fez", diz. "Ler é furto." Ele não chama ninguém. Não precisa: a fila inteira viu.' } },
      { id: 'cpr_vender', t: 'Fingir que quer vender o próprio corpo', txt: 'A tabeliã mede quem se ofereceu com um olhar que pesa mais que balança. Pergunta a idade, se tosse, se bebe, se tem dívida com algum deus. Depois diz um preço, baixo, e explica que forasteiro vale menos, porque costuma morrer longe e dar trabalho para buscar. "Volte quando tiver decidido", conclui, e anota o nome mesmo assim, num caderno à parte.' }
    ],
    v: 1
  },

  'lug:m2_cartorio/interior': {
    n: 'O Salão do Livro', chamada: 'Entrar no salão do Cartório', estrato: 'interior', variante: 'biblioteca',
    txt: {
      desc: 'O salão do Cartório é comprido, de teto alto e chão de tábua encerada, e tem estantes do chão ao teto com os livros velhos de promessas, cada um de uma geração. A tabeliã despacha numa mesa de pinho, de costas para a janela, de modo que quem está diante dela só vê o contorno escuro e as mãos cruzadas sobre o Livro. Os escrivães escrevem em silêncio, e o único barulho é a pena, e às vezes o choro de alguém que assinou.',
      clima: ['Um escrivão derrama cera vermelha num selo, e o cheiro sobe doce.', 'A tabeliã vira uma página do Livro, e o salão inteiro escuta o papel.'],
      sentidos: { cheiro: 'cera de selo, papel velho e madeira encerada', som: 'pena, papel e uma respiração presa', luz: 'contra a janela, tudo é contorno' },
      gente: 'A tabeliã, quatro escrivães e quem estiver diante da mesa, assinando.'
    },
    pontos: [
      { id: 'sl_tabelia', t: 'Pedir audiência à tabeliã', teste: { per: 'persuasao', cd: 15 }, desc: 'Leocádia Bastião não recebe quem não traz promessa, a não ser que lhe interesse.', ok: { txt: 'Ela ouve sem interromper e responde com a calma de quem já ouviu tudo. "Vocês acham que eu compro corpos. Eu não compro nada. Eu escrevo. Se eu não escrever, compram assim mesmo, no escuro, e o corpo sai andando atrás do dono. O livro é a única coisa entre o Turfal e os de baixo." Ela fecha o Livro. "Querem que eu pare? Paguem as covas secas de todo mundo."', fx: [{ xp: 20 }] }, falha: { txt: '"Não há promessa em nome de vocês", diz a tabeliã, sem levantar os olhos. "Então não há o que tratar." Um escrivão já abre a porta.' } },
      { id: 'sl_estante', t: 'Folhear os livros velhos das estantes', teste: { per: 'historia', cd: 13 }, desc: 'Os livros mais velhos do Cartório estão nas prateleiras de cima, cheios de poeira, e ninguém os consulta há anos.', ok: { txt: 'No mais velho, de capa comida, há uma página que se repete de dez em dez anos com a mesma letra: um comprador sem nome, só um desenho de anzol, que compra três corpos a cada década, sempre de gente que morreu sem família. Nenhum deles foi buscado no Cartório. Mas todos constam como entregues.', fx: [{ flag: 'amb_cpr_anzol' }, { xp: 20 }] }, falha: { txt: 'Poeira, nomes, preços. Um livro inteiro de uma única peste, de cem anos atrás, em que todos os prometidos morreram na mesma semana. A letra do escrivão vai ficando tremida até a última página.' } }
    ],
    substitui: ['pontos'],
    luz: 'penumbra', perigo: 0, musica: 'cidade', v: 1
  },

  'lug:m2_cartorio/subsolo': {
    n: 'O Frio dos Prometidos', chamada: 'Descer ao porão do Cartório', estrato: 'subsolo', variante: 'camara',
    acesso: { teste: { per: 'furtividade', cd: 14 }, fechado: 'A porta do porão fica atrás da mesa da tabeliã, trancada a ferro, e há sempre um escrivão por perto. Ou se desce sem ninguém ver, ou não se desce.' },
    txt: {
      desc: 'O porão do Cartório é frio de propósito: as paredes são forradas de turfa molhada e o chão é de pedra lavada. É aqui que esperam os prometidos que morreram antes de o comprador vir buscar, deitados em pranchas, de fita parda no tornozelo e pregos frouxos, que é como o comprador exige. No fundo, um cofre de ferro do tamanho de um homem, preso à parede, guarda o livro verdadeiro.',
      clima: ['Um prometido mexe os dedos do pé, por baixo da fita, e para.', 'A turfa das paredes pinga num ritmo de relógio.'],
      sentidos: { cheiro: 'turfa molhada, pedra fria e cal', som: 'pingos e o arranhar baixo de quem tem prego frouxo', luz: 'só a que vocês trouxerem' }
    },
    pontos: [
      { id: 'fp_cofre', t: 'Tentar abrir o cofre do livro verdadeiro', uma: 1, teste: { per: 'prestidigitacao', cd: 16 }, desc: 'O cofre tem três fechaduras e uma delas é falsa, feita para quebrar a gazua de quem tenta.', ok: { txt: 'O livro verdadeiro tem as mesmas páginas da cópia e mais vinte, de compradores que nunca vieram: as últimas dez são do comprador do anzol, de gente sem família, e o lugar de entrega não é o Cartório. É "a capela de baixo". Entre as páginas, uma promessa antiga da própria família Bastião, assinada por uma avó da tabeliã, vendida ao mesmo comprador.', fx: [{ flag: 'amb_cpr_livro_verdadeiro' }, { xp: 30 }] }, falha: { txt: 'A gazua entra na fechadura falsa e quebra com um estalo que ecoa no porão inteiro. Lá em cima, uma cadeira se arrasta. É hora de sair.', fx: [{ rep: 'povo', v: -1 }] } },
      { id: 'fp_pregos', t: 'Apertar os pregos frouxos dos prometidos', txt: 'Um por um, até o último. Os pregos frouxos são exigência do comprador, para o corpo poder andar quando o buscarem. Apertados, os prometidos param de arranhar, e o porão fica em silêncio. Amanhã alguém vai descobrir, e alguém vai ter de explicar ao comprador por que a mercadoria não anda.' },
      { id: 'fp_levantam', t: 'Ficar de vigia ao lado das pranchas', txt: 'Na hora mais fria, três dos prometidos se sentam ao mesmo tempo, de fita parda no tornozelo, e olham para a escada como quem espera alguém. Quem eles esperam não são vocês.', luta: { inim: [['inquieto', 3]], ok: { txt: 'Os três voltam às pranchas. Um deles, ao cair, solta da mão fechada um prego dobrado em anzol, que estava segurando como quem guarda um bilhete.', fx: [{ xp: 20 }] } } }
    ],
    encontros: [{ p: 2, g: [['inquieto', 2]] }, { p: 1, g: [['srd_rato_gigante', 2]] }],
    substitui: ['pontos', 'encontros'],
    luz: 'trevas', perigo: 1, musica: 'subsolo', v: 1
  }
});

/* ======================================================================
   Pregaria, Forja Funda e a Parede dos Mil Pregos
   ====================================================================== */
AMB.registrarMuitos({
  'lug:m2_pregaria': {
    txt: {
      desc: 'Pregaria se ouve antes de se ver: dezenas de martelos batendo na névoa, cada um no seu ritmo, como um coração de muitos lados. Nos batentes das portas, pregos cravados do chão para cima marcam a idade dos filhos, um por inverno, e onde falta um prego falta alguém. No meio da praça, rachada ao meio, fica a bigorna de Mestre Bigorna, que ninguém usa. Quando um martelo para, a aldeia inteira sai à rua.',
      clima: ['Um martelo para, e todas as portas se abrem ao mesmo tempo.', 'Um aprendiz de orelhas enroladas em pano grita um cumprimento que ninguém entende.', 'A fumaça das forjas desce na névoa e deixa tudo da cor de ferrugem.', 'Dois malhadeiros conversam só por batidas na bigorna, e riem juntos.'],
      sentidos: { cheiro: 'ferro em brasa, carvão e água de têmpera', som: 'martelos sem fim e gente gritando para ser ouvida', luz: 'brasa vermelha nas portas abertas' },
      gente: 'Ferreiros surdos de braço grosso, aprendizes de orelha enrolada, mulheres que batem prego na cozinha e leprosos da Gafaria que passam de manhã a caminho dos foles.'
    },
    historia: {
      fundacao: 'Pregaria nasceu na noite em que os mortos do Campo dos Sem-Lápide levantaram todos juntos, e um ferreiro de nome esquecido bateu pregos por sete dias sem parar para pregar de volta cada um deles. No oitavo dia caiu morto com o martelo erguido, e a bigorna dele rachou ao meio. Os aprendizes ficaram, e nunca mais pararam de bater.',
      ferida: 'Há duas gerações, num inverno de geada, o martelo de vigia calou por uma noite inteira porque o vigia morreu de frio no posto. De manhã, sete casas estavam de porta aberta e vazias. Desde então, a família que deixa o martelo de vigia calar paga a ronda da aldeia por um mês, e ninguém dorme sem ouvi-lo.',
      agora: 'O ferro de Durnhal triplicou de preço, e o pregueiro-mor repassou tudo. Os ferreiros pequenos começaram a bater dente de leite escondidos, de osso de boi, e vender como se fosse de ferro, e a lei do Malhadal manda pregar a mão de quem é pego. O pior é que os pregos que andam cedendo no Campo dos Sem-Lápide não são os de osso.',
      segredo: 'Na Forja Funda, os pregos de ferro bom saem com a marca da casa na cabeça. Há pregos com essa marca nas covas que raspam, e não são pregos que tenham cedido: alguém os tirou e os pôs de volta frouxos.',
      quem: [
        { n: 'Belmiro Cravelho', papel: 'ferreiro pequeno, surdo, de prego honesto e preço baixo', quer: 'que a praça acredite que os pregos de osso dele seguram', teme: 'a mesa da forja, e o prego feito por ele mesmo' },
        { n: 'Albertina Cravelho', papel: 'mulher de Belmiro, que completa as frases dele', quer: 'que o marido termine o inverno com as duas mãos', teme: 'que alguém de fora se meta e piore tudo' },
        { n: 'Mestre Rufo Tenaz', papel: 'mestre da ronda, o que confere os pregos da aldeia', quer: 'que a lei do Malhadal seja cumprida, com ou sem pena', teme: 'ter de pregar a mão de um amigo' }
      ]
    },
    pontos: [
      { id: 'pg_bigorna', t: 'Bater uma vez na bigorna rachada', txt: 'O som é surdo, rachado, feio. Toda a praça para de bater e olha. Na bigorna de Mestre Bigorna só se bate quando morre um malhadeiro, em fila, uma batida de cada, e o último a bater herda as ferramentas do morto. Uma velha se aproxima e pergunta, muito séria, quem morreu. Ninguém. "Então agora alguém vai", ela diz, e volta para casa.' },
      { id: 'pg_vigia', t: 'Revezar o martelo de vigia por uma noite', teste: { sv: 'con', cd: 12 }, desc: 'O martelo de vigia bate uma batida por respiração, a noite inteira, e quem o deixa calar paga a ronda da aldeia por um mês.', ok: { txt: 'Uma batida por respiração, até os braços virarem pau. Na hora mais fria, todas as casas de Pregaria dormem, e vocês são o único coração da aldeia batendo. De manhã, o mestre da ronda confere a mão de quem bateu, aprova com a cabeça e oferece caldo de bigorna. Em Pregaria, isso é quase adoção.', fx: [{ rep: 'povo', v: 1 }, { xp: 15 }] }, falha: { txt: 'Lá pela terceira hora o braço falha e o martelo cala, por duas respirações só. Basta. Todas as portas se abrem, a aldeia sai de lampião e pá, e vocês pagam a ronda: uma peça por cabeça acordada.', fx: [{ ouro: -2 }] } },
      { id: 'pg_dente', t: 'Comparar um dente de ferro com um dente de leite', teste: { per: 'investigacao', cd: 12 }, desc: 'Os malhadeiros juram que um ferreiro de verdade sabe pelo som se o prego é bom; quem não sabe pode olhar a ponta.', ok: { txt: 'O de osso é bom: boi, serrado reto, a ponta temperada no fogo até ficar dura como chifre. O de ferro, com a marca da Forja Funda na cabeça, é ferro bom também. Mas a ponta deste foi limada depois de pronto, de leve, o suficiente para entrar e não segurar. Alguém quis que ele cedesse.', fx: [{ flag: 'amb_pg_ponta' }, { xp: 15 }] }, falha: { txt: 'Prego é prego. Um aprendiz que assiste ri sem som e bate na própria orelha enrolada, como quem diz que vocês têm o ouvido pior que o dele.' } }
    ],
    v: 1
  },

  'lug:m2_pregaria/interior': {
    estrato: 'interior', variante: 'taverna',
    txt: {
      desc: 'A Bigorna Torta é a taverna dos surdos: as mesas são bigornas velhas com tábua por cima, e para pedir cerveja se bate na mesa, uma batida por caneca. Ninguém conversa baixo, porque ninguém ouve, e as histórias são contadas aos gritos e completadas com murros. Na parede, pregos de cada ferreiro de Pregaria, um de cada, cravados em fila, e alguns arrancados, com um nome escrito a giz no lugar.',
      clima: ['Alguém bate duas vezes na mesa, e chegam duas canecas sem uma palavra.', 'Um ferreiro conta uma história com as mãos, e a taverna inteira entende.'],
      sentidos: { cheiro: 'cerveja, suor de forja e carvão', som: 'batidas na mesa, gritos e gargalhada sem medida', luz: 'brasa e lampião de óleo de peixe' },
      gente: 'Malhadeiros depois do turno, de braços queimados e ouvidos mortos, que riem de tudo e não ouvem nada.'
    },
    pontos: [
      { id: 'bt_batidas', t: 'Aprender a conversar por batidas', teste: { per: 'atuacao', cd: 12 }, desc: 'Os surdos de forja têm uma língua de batidas na madeira e na bigorna, e gostam de ensinar a quem tem paciência.', ok: { txt: 'Uma batida é sim, duas é não, três é "repete", e uma batida comprida com o punho é palavrão. No fim da noite vocês já contam uma piada inteira na mesa, sem abrir a boca, e a Bigorna Torta inteira ri, batendo de volta.', fx: [{ flag: 'amb_pg_batidas' }, { xp: 10 }] }, falha: { txt: 'A batida comprida com o punho sai sem querer no meio de um cumprimento, e o ferreiro da mesa fica vermelho, depois ri tanto que derruba a caneca, e conta para a taverna inteira.' } },
      { id: 'comer', t: 'Pedir caldo de bigorna e tomar em pé, como eles', desc: '2 pp', fx: [{ ouro: -0.2 }, { cura: '1d4' }], txt: 'Nabo, sebo e osso de porco, cozidos sobre a brasa do fole e mexidos com uma barra de ferro que deixa no caldo um gosto de sangue. Ninguém na Bigorna Torta senta para comer. Quem senta é olhado com pena, e um ferreiro de braço queimado bate duas vezes na mesa, que na língua das batidas quer dizer "coitado".' },
      { id: 'bt_pregos', t: 'Perguntar pelos pregos arrancados da parede', txt: 'Cada prego da parede é de um ferreiro vivo. Quando um morre, o prego dele é arrancado e vai junto no caixão, e o nome fica a giz no lugar até alguém da família bater um prego novo. Há quatro lugares de giz recentes. Três são de ferreiros que bateram dente de leite este ano e depois sumiram. O quarto é do vigia que morreu de frio há duas gerações, e ninguém nunca bateu o prego dele.' }
    ],
    luz: 'penumbra', perigo: 0, musica: 'taverna', v: 1
  },

  'lug:m2_pregaria/subsolo': {
    n: 'As Covas de Ferro', chamada: 'Descer ao cemitério dos ferreiros', estrato: 'subsolo', variante: 'catacumba',
    txt: {
      desc: 'Os ferreiros de Pregaria são enterrados debaixo da própria aldeia, em covas de pedra cavadas sob a praça, porque não confiam em cemitério de outra gente. Cada cova tem quatro pregos em vez de dois, de ferro do bom, batidos pelo próprio morto em vida. E mesmo assim, de madrugada, algumas raspam. Lá em cima, o martelo de vigia bate, e aqui embaixo se conta o tempo por ele.',
      clima: ['A batida do martelo de vigia desce pelo teto, uma por respiração.', 'Uma cova raspa no mesmo ritmo do martelo, como quem acompanha.', 'Um prego frouxo cai de uma cova e rola até os pés de vocês.'],
      sentidos: { cheiro: 'pedra fria, ferrugem e cal', som: 'o martelo lá em cima e o raspar aqui embaixo', luz: 'só a que vocês trouxerem' }
    },
    pontos: [
      { id: 'cf_raspam', t: 'Encontrar quais covas raspam e por quê', teste: { per: 'investigacao', cd: 13 }, desc: 'Nem todas as covas raspam, e as que raspam não são as mais velhas nem as mais pobres.', ok: { txt: 'As covas que raspam têm todas pregos novos, recolocados, de cabeça limpa demais, com a marca da Forja Funda. Alguém desceu aqui, tirou os pregos que os próprios mortos bateram e pôs no lugar pregos comprados, de ponta limada. Na poeira do chão, entre as covas, pegadas de pé descalço, e um prego dobrado em anzol, deixado de propósito.', fx: [{ flag: 'amb_pg_covas' }, { xp: 20 }] }, falha: { txt: 'Todas parecem raspar, e nenhuma parece raspar. O martelo lá em cima para por uma respiração, e o subsolo inteiro fica em silêncio total, até ele voltar.' } },
      { id: 'cf_repregar', t: 'Repregar uma cova que raspa com prego de ferro bom', desc: 'é preciso pagar o ferro', fx: [{ ouro: -1 }, { rep: 'povo', v: 1 }], txt: 'Quatro pregos novos, entre o osso e o tendão, inclinados, com a cabeça rente. A cova para de raspar na hora, e lá em cima, como se soubesse, o martelo de vigia bate uma vez mais forte. Vocês nunca vão saber quem era o ferreiro. A família dele vai saber que alguém veio.' },
      { id: 'cf_levanta', t: 'Abrir uma cova de ferro', txt: 'A tampa de pedra pesa como três homens, e o que está embaixo esperava há tempo. Sobe ainda de avental de couro, de braços enormes, com as mãos fechadas como quem segura um martelo.', luta: { inim: [['srd_livido', 1]], ok: { txt: 'O ferreiro morto cai de volta na cova, de bruços, como mandam. As mãos se abrem e soltam um prego de ferro bom, batido por ele mesmo, que ele estava segurando como quem segura uma lembrança.', fx: [{ xp: 30 }, { item: 'l_pregaria_prego' }] } } }
    ],
    encontros: [{ p: 2, g: [['inquieto', 2]] }, { p: 1, g: [['esqueleto', 2]] }, { p: 1, g: [['srd_livido', 1]], nv: [3, 10] }],
    substitui: ['pontos', 'encontros'],
    luz: 'trevas', perigo: 1, musica: 'subsolo', v: 1
  },

  'lug:m2_forja_funda': {
    txt: {
      desc: 'A Forja Funda é um galpão de pedra preta em cima da Costa das Escórias, onde o mar devolve em pedrinhas lisas a escória de cem anos. Quarenta foles sopram dia e noite, puxados por leprosos da Gafaria que cantam para marcar o ritmo, e os pregos de toda Brumafunda saem dali em barris. A aldeia em volta é feita de gente que trabalha na forja e de gente que espera trabalho, e as duas olham para o galpão do mesmo jeito.',
      clima: ['O canto dos foles muda de tom, e os martelos acompanham sem ninguém mandar.', 'Uma carroça carregada de barris de prego sai escoltada por quatro homens armados.', 'Na praia preta, alguém cata pedrinhas de escória e as guarda na boca para não perder.'],
      sentidos: { cheiro: 'carvão, escória molhada e sal', som: 'quarenta foles, o canto dos leprosos e o mar', luz: 'um clarão vermelho que sai pelas frestas do galpão' },
      gente: 'Malhadeiros surdos que param de falar quando um estranho entra, leprosos de capuz, catadores de escória e os homens armados do pregueiro-mor.'
    },
    historia: {
      fundacao: 'A Forja Funda começou como a forja de um homem só, o avô do pregueiro-mor, que trouxe de Durnhal o segredo de temperar ferro na água do mar. Os pregos dele seguravam morto como nenhum outro, e em vinte anos a família Fornalha tinha três forjas, quarenta foles e o único contrato de ferro com os mercadores de Durnhal.',
      ferida: 'Para puxar quarenta foles dia e noite, a forja precisou de braços que não cansam e não cobram, e o velho Fornalha fez um trato com a Gafaria: os leprosos puxam, e recebem pão. O trato vale até hoje, e os leprosos que caem no fole são enterrados na escória, sem prego, porque ninguém quer tocar neles.',
      agora: 'Duarte Fornalha decide quanto custa a dúzia de pregos em Brumafunda inteira, e a aldeia que bate preço por fora descobre que o ferro dela não chegou. Com o ferro triplicado, ele repassou tudo aos pobres, e agora contrata escolta para as carroças, porque andam dizendo pela região que o ferro é de todo mundo.',
      segredo: 'No fundo do galpão há um poço de escória onde se joga o que não presta, e os malhadeiros juram que o poço não tem fundo. Às vezes, de madrugada, sobe dele um cheiro de enguia frita.',
      quem: [
        { n: 'Duarte Fornalha', papel: 'pregueiro-mor, dono das três maiores forjas do Malhadal', quer: 'manter o contrato de Durnhal e o preço da dúzia na mão dele', teme: 'que os pequenos aprendam a fazer prego bom sem ferro dele' },
        { n: 'Saulo Fole', papel: 'leproso, voz-mestra do canto dos foles', quer: 'ser enterrado com prego de ferro, como gente', teme: 'cair no fole e ir para a escória' },
        { n: 'Ivo Ferrugem', papel: 'aprendiz da forja, o único que ainda ouve', quer: 'saber por que os mestres param de falar quando estranho entra', teme: 'ouvir a resposta' }
      ]
    },
    pontos: [
      { id: 'ff_cantar', t: 'Cantar com os leprosos nos foles', txt: 'O canto não tem letra, só ritmo: uma nota para puxar, uma para soltar, e uma terceira, comprida, para respirar. Os leprosos abrem espaço no fole e cantam mais alto para cobrir a voz desafinada de quem chegou. Depois de uma hora, os braços queimam e a voz some, e Saulo, o voz-mestra, diz que agora vocês sabem por que o ferro batido ao som daquele canto segura o dobro: ele foi pago com isso.' },
      { id: 'ff_preco', t: 'Perguntar ao pregueiro-mor quanto custa a dúzia para os pobres', teste: { per: 'intimidacao', cd: 14 }, desc: 'Duarte Fornalha grita tudo o que diz e não gosta de perguntas sobre preço.', ok: { txt: 'Ele grita, depois para de gritar, o que é pior. "Três vezes o que custava. Porque Durnhal cobra três vezes. Querem saber quem ganha? Ninguém aqui." Ele aponta para um barril com a marca de Ferro. "Os barris de cima vão para Durnhal de volta, pagos em ferro bom. Os de baixo ficam aqui. Adivinhem quais têm a ponta limada."', fx: [{ flag: 'amb_ff_barris' }, { xp: 20 }] }, falha: { txt: '"FORASTEIRO QUE PERGUNTA PREÇO NÃO COMPRA!", berra o pregueiro-mor, e dois homens armados aparecem do lado de vocês, por coincidência. A conversa acabou.' } }
    ],
    v: 1
  },

  'lug:m2_forja_funda/interior': {
    n: 'O Galpão dos Quarenta Foles', chamada: 'Entrar no galpão da forja', estrato: 'interior', variante: 'oficina',
    txt: {
      desc: 'Dentro do galpão, o calor bate no rosto como uma porta. Quarenta foles em duas filas sopram em quarenta brasas, e os malhadeiros batem pregos em fila, surdos, de olhos baixos, enquanto o canto dos leprosos sobe e desce como maré. No fundo, atrás de uma grade de ferro, fica o poço de escória, que fumega, e para onde ninguém olha.',
      clima: ['Uma fagulha pousa no braço de um malhadeiro, e ele nem olha.', 'O canto dos foles para por um instante, e os martelos erram o ritmo juntos.', 'Um barril cheio de pregos é selado com a marca da casa, a fogo.'],
      sentidos: { cheiro: 'ferro, suor e carvão em brasa', som: 'foles, martelos e o canto sem letra', luz: 'vermelha, de quarenta brasas' },
      gente: 'Malhadeiros, leprosos de capuz e um aprendiz de olhos vivos que finge não ouvir nada.'
    },
    pontos: [
      { id: 'gf_martelar', t: 'Pegar um martelo e bater uma dúzia', teste: { per: 'atletismo', cd: 12 }, desc: 'O mestre da fila deixa qualquer um tentar, se não estragar ferro.', ok: { txt: 'Doze pregos, retos, de ponta firme. O mestre da fila os examina contra a luz, um por um, e guarda onze no barril. O décimo segundo ele devolve, com um aceno: o primeiro prego que se faz sozinho não se vende, joga-se no Campo dos Sem-Lápide, para algum indigente ter pelo menos um.', fx: [{ xp: 10 }] }, falha: { txt: 'O ferro amassa, a ponta entorta, um dedo vai junto debaixo do martelo. O mestre da fila não ri: tira o martelo da mão de quem errou e joga a peça estragada no poço de escória, sem olhar.', fx: [{ dano: '1d4', t: 'cont' }] } },
      { id: 'gf_aprendiz', t: 'Puxar conversa com o aprendiz que ouve', txt: 'Ivo Ferrugem fala baixo, sem mexer a boca, porque os mestres leem lábio. Diz que de madrugada, quando os foles diminuem, homens de unhas pretas sobem do poço de escória, compram barris de prego de ferro e descem de novo. "Pagam em prego", diz ele. "Prego torto, usado. Arrancado. E o mestre aceita."' },
      { id: 'gf_grade', t: 'Olhar pela grade do poço de escória', txt: 'A escória fumega lá embaixo, e não se vê fundo. Mas na parede do poço há degraus de ferro cravados na pedra, um palmo de largura cada, que descem para dentro da fumaça. Os degraus de cima estão gastos pelo uso. A grade tem cadeado, e o cadeado está sempre aberto.' }
    ],
    substitui: ['pontos', 'encontros'],
    luz: 'penumbra', perigo: 0, musica: 'cidade', v: 1
  },

  'lug:m2_forja_funda/subsolo': {
    n: 'O Poço de Escória', chamada: 'Descer pelos degraus do poço de escória', estrato: 'subsolo', variante: 'mina',
    txt: {
      desc: 'Os degraus de ferro descem para dentro da fumaça morna, e a escória dos lados é preta e brilhante como vidro de garrafa. O poço é muito mais fundo do que a forja precisaria, e a certa altura deixa de ser poço e vira galeria, cavada na pedra, de teto baixo e paredes de escória empilhada. Daqui para baixo, o canto dos foles chega abafado, e já não se sabe se é canto ou respiração.',
      clima: ['Um pedaço de escória quente desce rolando pelos degraus e passa por vocês.', 'O canto dos foles lá em cima vira um zumbido que se sente nos dentes.', 'A fumaça se abre e mostra, por um instante, a galeria descendo ainda mais.'],
      sentidos: { cheiro: 'escória quente e enxofre', som: 'o canto abafado dos foles e o estalo da escória esfriando', luz: 'um brilho vermelho que vem da escória ainda viva' }
    },
    pontos: [
      { id: 'pe_descer', t: 'Achar o caminho da galeria entre a fumaça', teste: { per: 'sobrevivencia', cd: 13 }, desc: 'A fumaça do poço esconde a galeria e engana o olho; quem não acha o caminho certo anda em círculo até o ar acabar.', ok: { txt: 'Seguindo os degraus gastos e o vento que puxa a fumaça para baixo, a galeria aparece: estreita, escorada com tábuas de caixão, e no fim dela uma parede que brilha à luz, como se fosse feita de moedas. Não é moeda. São pregos.', fx: [{ flag: 'amb_ff_galeria' }, { xp: 20 }] }, falha: { txt: 'A fumaça fecha, o ar arde, e quando o caminho de volta aparece vocês estão tossindo sangue preto e com os olhos chorando. Do alto, alguém de capuz olha pela grade, e vai embora.', fx: [{ dano: '1d6', t: 'fogo' }] } },
      { id: 'pe_leprosos', t: 'Seguir os leprosos que descem de madrugada', se: { flag: 'amb_ff_barris' }, fx: [{ flag: 'amb_ff_galeria' }], txt: 'Dois leprosos descem os degraus com um barril de pregos nas costas, sem tocha, de memória. Vocês descem atrás. No fim da fumaça, eles entregam o barril a um homem de unhas pretas, recebem um saco de pregos tortos em troca e sobem de novo, sem uma palavra. A galeria continua, e eles deixaram o caminho marcado com escória clara.' }
    ],
    encontros: [{ p: 2, g: [['srd_gosma_cinzenta', 2]] }, { p: 1, g: [['srd_rato_gigante', 3]] }, { p: 1, g: [['inquieto', 2]] }],
    substitui: ['pontos', 'encontros'],
    luz: 'penumbra', perigo: 1, musica: 'subsolo', v: 1
  },

  'lug:m2_forja_funda/subsolo/abismo': {
    n: 'A Parede dos Mil Pregos', chamada: 'Seguir a galeria até a parede que brilha', estrato: 'abismo', variante: 'camara', sociedade: 'despregadores',
    acesso: { se: { flag: 'amb_ff_galeria' }, fechado: 'A fumaça do poço esconde tudo, e a galeria, se existe, não se deixa ver. É preciso achar o caminho, ou seguir quem já sabe.', revela: 'amb_ff_galeria' },
    txt: {
      desc: 'A galeria desemboca numa caverna alta, e a caverna inteira é forrada de pregos. Milhões, cravados lado a lado nas paredes de turfa e osso, do chão até onde a luz alcança, cada um arrancado do tornozelo de um morto de Brumafunda. Uns tortos, outros limpos, uns de osso, outros de ferro, e alguns, poucos, de prata. Os despregadores chamam aquilo de parede, como quem chama um templo de casa.',
      clima: ['Um aprendiz crava na parede o prego do dia, com a mão, sem martelo, e se ajoelha um instante.', 'A luz de uma vela anda pela parede, e cada prego pisca de volta.', 'Um Procissionário lê a parede com os dedos, de olhos fechados, como quem lê um livro.'],
      sentidos: { cheiro: 'ferrugem, turfa e osso', som: 'um tinido baixo, de prego encostando em prego, quando passa ar', luz: 'velas de sebo e o brilho dos pregos de prata' },
      gente: 'Despregadores que vêm prender o prego do dia, aprendizes que separam os pregos por metal, e um velho cego que sabe de quem é cada prego de prata.'
    },
    pontos: [
      { id: 'pmp_prata', t: 'Perguntar ao velho cego de quem são os pregos de prata', txt: 'Ele toca um de cada vez, sem errar o lugar. "Esse foi de um barão da Várzea. Esse, de uma abadessa de antes desta. Esse, de um juiz de Ferro que passou pela Encruzilhada e não voltou." Os pregos de prata são dos ricos, que pagavam caro para ficar deitados. Todos foram arrancados igual. "A prata segura mais", diz o velho, sorrindo, "mas sai do mesmo jeito."' },
      { id: 'pmp_procurar', t: 'Procurar na parede os pregos de ferro de ponta limada', teste: { per: 'investigacao', cd: 14 }, desc: 'Os pregos da parede são separados por metal e por ano, e quem sabe o que procura acha.', ok: { txt: 'Estão juntos, numa faixa recente, centenas, todos com a marca da Forja Funda na cabeça e a ponta limada de leve. Foram arrancados com facilidade demais, quase sem pele presa. Debaixo da faixa, a giz, uma conta: quantos barris, quantos pregos tortos pagos, e um nome que se repete. É o nome do mestre de fila da Forja Funda.', fx: [{ flag: 'amb_pmp_conta' }, { xp: 25 }] }, falha: { txt: 'São pregos demais. Depois de um tempo olhando, eles parecem se mexer, todos de uma vez, como capim no vento. Um aprendiz puxa vocês pelo braço, com pena: "Não olha assim muito tempo, que a parede olha de volta."' } },
      { id: 'pmp_arrancar', t: 'Arrancar um prego da parede para levar', uma: 1, desc: 'aqui, o prego é de quem arranca', fx: [{ item: 'e_prego_bento' }, { trevas: 1 }], txt: 'Ninguém impede. A lei da Cova é clara: o prego é de quem arranca. O que sai na mão é um prego de tornozelo antigo, liso de tanto uso, de um morto que nunca levantou. Quem o segura sente um peso que não é de ferro. Na parede, o buraco fica, e um aprendiz já vem com outro prego para tapar.' },
      { id: 'pmp_soltos', t: 'Enfrentar os despregados que guardam a parede', txt: 'Na ponta da caverna, três mortos de tornozelos limpos estão de pé, de frente para a parede, imóveis, como sentinelas. Quando alguém estranho toca num prego de prata, eles se viram juntos.', luta: { inim: [['inquieto', 2], ['carnical', 1]], ok: { txt: 'Os três caem, e os despregadores que assistiam não se metem: só recolhem as sombras deles em vidros e voltam ao trabalho. O velho cego diz que agora a parede conhece vocês.', fx: [{ xp: 30 }] } } }
    ],
    encontros: [{ p: 2, g: [['inquieto', 2]] }, { p: 1, g: [['carnical', 2]] }, { p: 1, g: [['srd_fogo_fatuo', 1]] }],
    substitui: ['pontos', 'encontros'],
    luz: 'penumbra', perigo: 2, musica: 'abismo', v: 1
  }
});

/* ======================================================================
   Gafaria da Névoa e o Poço das Mudas
   ====================================================================== */
AMB.registrarMuitos({
  'lug:m2_gafaria': {
    txt: {
      desc: 'A Gafaria da Névoa é um pátio de casas baixas atrás de um muro que mal chega ao peito, com um sino de aviso pendurado no portão. Do lado de dentro andam devagar os leprosos de Brumafunda, de panos nas mãos e no rosto. Aqui a lepra não mata: só come. Há gente apodrecendo neste pátio há quarenta anos, rezando por uma morte que não vem, e cantando todo dia, nos foles do Malhadal, por um pão.',
      clima: ['O sino do portão toca quando alguém se aproxima, e os leprosos cobrem o rosto, por educação.', 'Do fundo do pátio sobe um canto sem letra, de vozes que perderam o nariz e não a afinação.', 'Uma carroça da Forja Funda espera no portão, e os que ainda têm braço sobem nela devagar.'],
      sentidos: { cheiro: 'vinagre, pano úmido e carne doente', som: 'o sino de aviso, passos arrastados e um canto muito limpo', luz: 'névoa branca do mar, que não sai nunca' },
      gente: 'Leprosos de todas as idades, um guarda de cajado que não chega perto, e, às vezes, uma irmã da Abadia que vem trocar panos e não tem medo.'
    },
    historia: {
      fundacao: 'Os primeiros leprosos foram postos ali pelos de Pregaria, na ponta do mundo, entre o Campo dos Sem-Lápide e o mar, com um muro baixo para marcar a linha e um sino para avisar. O muro nunca precisou ser alto: ninguém de dentro tinha para onde ir.',
      ferida: 'Em Brumafunda, a lepra não mata. Os leprosos envelhecem apodrecendo, e quando finalmente morrem, levantam como todo mundo, só que pior. Por isso a Gafaria enterra os seus dentro do próprio muro, num poço fundo, e guarda o poço como quem guarda a última porta.',
      agora: 'A Gafaria vive do trato com a Forja Funda: braços para os foles em troca de pão. Os que ainda cantam comem; os que já não cantam dividem o que sobra. E há os que só querem ir para a Abadia, morrer de verdade nas mãos das irmãs, de frente para o céu e sem prego, e o guarda diz que leproso não sai.',
      segredo: 'O poço onde a Gafaria enterra os seus não tem fundo de terra. Os leprosos descem pão por ele, numa cesta, toda noite, e a cesta volta vazia.',
      quem: [
        { n: 'Filomena Taboal', papel: 'leprosa de voz mais limpa dos foles', quer: 'morrer na Abadia, com as irmãs, de frente para o céu', teme: 'esperar mais quarenta anos' },
        { n: 'Macário Musgueira', papel: 'guarda do portão, de cajado comprido', quer: 'que ninguém saia e ninguém entre sem pagar', teme: 'tocar num leproso, ou que um leproso toque nele' },
        { n: 'Velha Joana Poço', papel: 'a leprosa mais velha, que guarda a corda do poço', quer: 'que a cesta de pão desça toda noite, haja o que houver', teme: 'a noite em que a cesta subir cheia' }
      ]
    },
    pontos: [
      { id: 'gf_panos', t: 'Ajudar a trocar os panos dos leprosos', teste: { per: 'medicina', cd: 12 }, desc: 'Os panos se trocam com vinagre e paciência, e os leprosos dizem que mão firme dói menos.', ok: { txt: 'A carne por baixo dos panos é pior que qualquer morto, e é viva. Mas os leprosos se deixam tratar com uma gratidão tão simples que acaba sendo difícil olhar para eles. A velha Joana, no fim, diz que vocês têm mão de irmã da Abadia, e que isso aqui é o maior elogio que existe.', fx: [{ rep: 'povo', v: 1 }, { xp: 15 }] }, falha: { txt: 'A mão hesita, o pano gruda, e o leproso não grita, só fecha os olhos. Depois agradece assim mesmo, o que dói mais do que se tivesse reclamado.' } },
      { id: 'gf_cantar', t: 'Pedir aos leprosos uma canção dos foles', txt: 'Eles cantam sentados no pátio, sem fole nenhum, só o ritmo nas mãos sobre os joelhos. A voz de Filomena sobe por cima de todas, limpa como água de chuva, e o guarda no portão para de bater o cajado para ouvir. Quando acaba, ninguém bate palma. Em Brumafunda, aquilo é trabalho, e trabalho não se aplaude.' },
      { id: 'gf_muro', t: 'Pular o muro baixo de noite, sem tocar o sino', teste: { per: 'furtividade', cd: 12 }, desc: 'O muro mal chega ao peito; o problema é o sino do portão, que toca com qualquer vento, e o guarda, que dorme mal.', ok: { txt: 'Por cima do muro, sem um som, até o pátio. Os leprosos acordados não se assustam: estão acostumados a gente que entra de noite. Uma mulher sem nariz aponta para o fundo, para um poço com uma corda e uma cesta, e diz só: "É ali que eles vêm buscar o pão."', fx: [{ flag: 'amb_gaf_poco' }, { xp: 10 }] }, falha: { txt: 'O sino toca. O guarda acorda, aparece no portão com o cajado e uma tocha, e grita para a noite que leproso não sai, e quem entra também não sai. Vocês já estão do lado de fora. Ele não vai atrás.' } }
    ],
    v: 1
  },

  'lug:m2_gafaria/interior': {
    n: 'A Enfermaria dos que Esperam', chamada: 'Entrar na enfermaria da Gafaria', estrato: 'interior', variante: 'nave',
    txt: {
      desc: 'A enfermaria da Gafaria é uma casa comprida, sem janela, com catres de palha em duas filas e, no fundo, um altar pequeno onde cada leproso pôs uma coisa de casa: uma colher, um brinco, um pedaço de pano bordado. Não há deus no altar. Há as coisas. Os que já não andam ficam ali, deitados, esperando, e quem passa diz o nome de cada um em voz alta, para eles saberem que ainda têm.',
      clima: ['Alguém num catre do fundo pede água, e três vozes respondem ao mesmo tempo.', 'Uma colher do altar cai no chão, e a dona dela, num catre, sorri.'],
      sentidos: { cheiro: 'vinagre, palha e cera barata', som: 'respiração lenta e nomes ditos em voz baixa', luz: 'duas velas no altar e a fresta da porta' },
      gente: 'Leprosos que já não andam e os que ainda andam, cuidando deles.'
    },
    pontos: [
      { id: 'ef_nomes', t: 'Dizer o nome de cada um em voz alta', txt: 'São vinte e três catres. Os nomes vêm de uma lista pregada na porta, escrita por uma irmã da Abadia. Alguns respondem com a mão, outros com os olhos, um responde com um palavrão carinhoso. O último catre não tem nome na lista. A mulher que está nele pede que vocês inventem um, bonito, porque o dela ela esqueceu há muito tempo.' },
      { id: 'ef_altar', t: 'Deixar uma coisa no altar sem deus', desc: '5 pp', fx: [{ ouro: -0.5 }, { trevas: -1 }], txt: 'Uma moeda, um botão, um fio de cabelo: qualquer coisa serve, dizem os leprosos, desde que seja de alguém. O que vocês deixam fica entre a colher e o brinco. Uma velha num catre próximo diz que agora vocês têm um pedaço guardado num lugar onde ninguém vai roubar, porque ninguém tem coragem de entrar.' },
      { id: 'ef_descansar', t: 'Sentar entre os catres e descansar um pouco', descanso: 'curto' }
    ],
    substitui: ['pontos', 'encontros'],
    luz: 'penumbra', perigo: 0, musica: 'templo', v: 1
  },

  'lug:m2_gafaria/subsolo': {
    n: 'O Poço da Gafaria', chamada: 'Descer pela corda do poço', estrato: 'subsolo', variante: 'cisterna',
    acesso: { se: { flag: 'amb_gaf_poco' }, fechado: 'O poço fica no fundo do pátio, atrás das casas, e os leprosos não deixam estranho chegar perto dele de dia. É preciso entrar quando eles deixam, ou quando não estão olhando.', revela: 'amb_gaf_poco' },
    txt: {
      desc: 'O poço da Gafaria é largo, de pedra, e a corda da cesta de pão desce por ele até sumir no escuro. Descendo pela corda, a pedra vira turfa, e a turfa vira osso: o poço passa por entre os leprosos enterrados de séculos, deitados em nichos nas paredes, todos de bruços e todos com quatro pregos. Lá embaixo, onde a corda acaba, há uma plataforma de tábuas e um corredor que segue em silêncio.',
      clima: ['A cesta de pão passa subindo, vazia, e alguém lá em cima puxa sem pressa.', 'Um leproso num nicho tem as mãos amarradas com pano, para não arranhar os vizinhos.'],
      sentidos: { cheiro: 'vinagre, turfa e pão', som: 'nenhum, o que dá medo', luz: 'só a que vocês trouxerem' }
    },
    pontos: [
      { id: 'pg_cesta', t: 'Descer junto com a cesta de pão', fx: [{ flag: 'amb_rev_m2_gafaria_abismo' }], txt: 'A velha Joana desce a cesta devagar, cantando baixinho, e a cesta para na plataforma de baixo. Do corredor, uma mulher de véu preto, com um furo à altura da boca, vem buscar o pão. Não diz nada. Pega a cesta, encosta a mão no peito, faz uma reverência para cima, na direção da Gafaria, e vai embora pelo corredor, chorando sem som.' },
      { id: 'pg_nichos', t: 'Examinar os leprosos dos nichos', teste: { per: 'religiao', cd: 13 }, desc: 'Os leprosos do poço estão enterrados com quatro pregos e um pano na boca, e alguns têm alguma coisa nas mãos.', ok: { txt: 'O pano na boca não é para calar: é um véu preto com um furo à altura da boca, o mesmo da mulher que vem buscar o pão. Quem enterrou estes leprosos chorou por eles a noite inteira, sem som, e deixou o véu como recibo. Nenhum deles raspa. Nenhum.', fx: [{ flag: 'amb_gaf_veus' }, { xp: 15 }] }, falha: { txt: 'O escuro do poço pesa, e os nichos parecem mais perto do que estão. Um dos leprosos mortos tem os olhos abertos. Não se mexe. Só tem os olhos abertos, voltados para cima, para o pão.' } }
    ],
    encontros: [{ p: 1, g: [['inquieto', 2]] }, { p: 1, g: [['srd_estirge', 3]] }],
    substitui: ['pontos', 'encontros'],
    luz: 'trevas', perigo: 1, musica: 'subsolo', v: 1
  },

  'lug:m2_gafaria/subsolo/abismo': {
    n: 'O Corredor das Mudas', chamada: 'Seguir o corredor das mulheres de véu', estrato: 'abismo', variante: 'templo', sociedade: 'carpideiras',
    acesso: { teste: { per: 'furtividade', cd: 13 }, fechado: 'O corredor da plataforma é estreito e silencioso, e qualquer passo ecoa. As mulheres de véu que vêm buscar o pão desaparecem nele sem barulho nenhum. Para segui-las, é preciso andar como elas.' },
    txt: {
      desc: 'O corredor desce em silêncio até uma galeria longa da Cova, onde a água preta foi represada em tanques e a única luz são velas dentro de potes de barro. Ao longo das paredes, mulheres de véu preto com um furo à altura da boca estão sentadas em fila, e choram. Choram de verdade, com lágrima e soluço, mas sem som nenhum. É a coisa mais barulhenta que se pode ver em silêncio, e a Cova inteira passa por ali de cabeça baixa.',
      clima: ['Uma das mulheres para de chorar, enxuga o rosto, e outra começa no lugar dela, sem sinal combinado.', 'Um despregador passa apressado, de olhos no chão, como quem passa por um cemitério.', 'Uma lágrima cai num tanque, e a água preta treme inteira.'],
      sentidos: { cheiro: 'cera, água parada e sal de lágrima', som: 'nenhum, nenhum mesmo, a não ser o coração de quem chegou', luz: 'velas em potes de barro, baixas como olhos' },
      gente: 'As Carpideiras Mudas, de véu furado, que vêm do Convento do Baixo Lodo e de outros lugares, e que não respondem a quem pergunta o nome.'
    },
    pontos: [
      { id: 'cm_porquem', t: 'Perguntar baixinho por quem elas choram', txt: 'Uma das mulheres para, ergue o véu até o furo e diz, num sussurro tão baixo que quase não existe: "Pela que parou de vir." Depois volta a chorar. Ninguém explica quem é. Mas todas, quando dizem isso, olham para a mesma parede vazia, no fundo da galeria, como quem olha para uma porta fechada.' },
      { id: 'cm_chorar', t: 'Sentar na fila e chorar uma noite sem som', uma: 1, teste: { sv: 'sab', cd: 13 }, desc: 'É a iniciação das Mudas: chorar a noite inteira, sem barulho, por um morto que não se conheceu.', ok: { txt: 'O choro vem devagar, por ninguém e por todo mundo, e a garganta fecha para não deixar sair som. De madrugada, a mulher ao lado põe a mão no ombro de quem chorou, um instante só, e vai embora. No chão, ao pé de vocês, ela deixou um véu preto com um furo à altura da boca.', fx: [{ flag: 'amb_mudas_veu' }, { xp: 30 }, { descanso: 'curto' }] }, falha: { txt: 'No meio da noite, um soluço escapa, alto, e ecoa pela galeria inteira como um prato quebrando. Todas as mulheres viram o rosto para vocês ao mesmo tempo, sem raiva. Uma delas aponta a saída. Não é castigo: é que agora a noite delas precisa recomeçar.' } },
      { id: 'cm_parede', t: 'Olhar a parede vazia do fundo', teste: { per: 'percepcao', cd: 15 }, desc: 'A parede para onde as Mudas olham quando dizem "a que parou de vir" é lisa e úmida, sem nada nela.', ok: { txt: 'Não é lisa. De perto, sob a umidade, há o contorno de uma porta, da altura de uma pessoa, desenhada na pedra com o dedo e repassada tantas vezes que virou sulco. No centro da porta, à altura do coração, a pedra está gasta em forma de mão aberta, de tanta gente que encostou ali a palma.', fx: [{ flag: 'amb_mudas_porta' }, { xp: 25 }] }, falha: { txt: 'Pedra molhada, nada mais. Quando vocês se viram, todas as mulheres da fila estão olhando, e uma delas balança a cabeça devagar, como quem diz que não é assim que se olha.' } },
      { id: 'cm_dourados', t: 'Ver o que fazem quando passa alguém de pálpebras pintadas', txt: 'Passa um, cantarolando três notas iguais, e as Mudas não param de chorar: só abaixam a cabeça e mexem os lábios, como se rezassem junto. Ele sorri, satisfeito, e segue. Quando some, a mulher mais velha da fila cospe no tanque, sem som, e todas voltam a erguer o rosto para a parede vazia.' }
    ],
    encontros: [{ p: 1, g: [['inquieto', 1]] }, { p: 1, g: [['srd_fogo_fatuo', 1]] }],
    substitui: ['pontos', 'encontros'],
    luz: 'penumbra', perigo: 1, musica: 'abismo', v: 1
  }
});
