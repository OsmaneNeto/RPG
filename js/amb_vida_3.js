/* Crônicas de Vaelmor — AMBIENTES AUTORAIS DO REINO DA VIDA, parte 3: a Planície Rubra, o Campo do Dever.
   (O subsolo do Pântano de Sangue e a sua entrada de Kundavar estão na parte 4.)
   Regra de camada: este arquivo só chama AMB.registrarMuitos. Flags escritas daqui começam com amb_. */
'use strict';

AMB.registrarMuitos({
  /* =====================================================================
     ACAMPAMENTO RUBRO
     ===================================================================== */
  'lug:acampamento_rubro': {
    n: 'Acampamento Rubro',
    txt: {
      desc: 'Uma cidade de lona e lama que cresce e encolhe com as temporadas, onde mercenários de todos os lados curam as feridas, bebem o soldo e esquecem de que lado lutaram. Aqui se vende de tudo: espadas, curativos, mulas, informação e gente. No centro, o Círculo de areia; ao lado, a Tenda do Corte, com uma corda enrolada no mastro que ninguém toca.',
      clima: ['Uma companhia passa cantando a Canção da Temporada, xingando outra no refrão.', 'Um agenciador grita as chances do duelo de amanhã.', 'Uma lavadeira de braços vermelhos abre caminho como se fosse capitã.'],
      sentidos: { cheiro: 'vinho barato, lama e cavalo cozido', som: 'apostas, martelos de ferreiro e risadas', luz: 'de lampião sujo, a noite inteira' },
      gente: 'Lonistas de fita no braço, de todas as companhias e de nenhuma, pagadores de Ferro e Mordomos da Seiva jantando juntos, e lavadeiras de duas tinas.'
    },
    historia: {
      fundacao: 'O Acampamento nasceu na terceira temporada da guerra, quando as companhias perceberam que era mais barato descansar juntas, entre uma batalha e outra, do que voltar para casa. A primeira tenda foi a de um ferreiro que consertava armas dos dois lados. A segunda foi a de alguém que vendia vinho para quem esperava.',
      ferida: 'Na trigésima temporada, duas companhias se mataram dentro do Acampamento por um contrato, e os mortos levantaram no dia seguinte e continuaram a briga entre as tendas por uma semana. Desde então existe a lei de lona: quem mata sem contrato sobe ao mastro da Tenda do Corte ao meio-dia.',
      agora: 'Sete capitães de sete companhias julgam com sete canecas, as brigas entre companhias se resolvem no Círculo com dois de cada lado, e ninguém pergunta de que exército alguém fugiu. Dente é prova, e uma prata por dente se paga na mesma mesa aos dois lados.',
      segredo: 'Contam baixo que o Conselho de Capitães vende aos dois exércitos o calendário das temporadas, e que a guerra só não acabou ainda porque o Acampamento não deixa.',
      quem: [
        { n: 'Gonçalo Rosk', papel: 'capitão-decano do Conselho, dono da maior caneca', quer: 'morrer de velho numa cama de verdade, coisa que nenhum Rosk conseguiu', teme: 'uma temporada sem contrato' },
        { n: 'Leonor Duas-Tinas', papel: 'lavadeira de lenço vermelho', quer: 'lavar uma lona que não tenha sangue de ninguém, uma só', teme: 'o dia em que as duas tinas ficarem de cores diferentes' },
        { n: 'Kees Mão-Leve', papel: 'agenciador de apostas', quer: 'acertar o vencedor de uma temporada inteira', teme: 'que alguém descubra que ele aposta contra o próprio irmão, que luta do outro lado' }
      ]
    },
    pontos: [
      { id: 'circulo', t: 'Assistir a um duelo de pares no Círculo', desc: 'No Círculo, as brigas se resolvem com dois de cada lado: um para lutar, outro para levantar quem cair. Nem um a mais, nem um a menos.', teste: { per: 'intuicao', cd: 13 }, ok: { txt: 'Vocês apostam no par que não ataca primeiro, porque o par dele levanta mais depressa, e ganham. O agenciador paga com cara de quem acabou de aprender alguma coisa e não gostou.', fx: [{ ouro: 4 }, { xp: 15 }] }, falha: { txt: 'Vocês apostam no maior. O maior cai, e o par dele demora a levantá-lo, porque estava apostando também.', fx: [{ ouro: -2 }] }, uma: 1 },
      { id: 'tinas', t: 'Ajudar uma lavadeira com as duas tinas', txt: 'Uma tina para a lona de Ferro, outra para a da Seiva. A água das duas tem a mesma cor. A lavadeira canta para a Mãe Rubra sem saber o nome dela, uma reza de lavadeira que pede que as manchas saiam, e quando vocês perguntam a quem ela reza, ela diz que reza para a que lava.' },
      { id: 'loja', t: 'Comprar e vender com as companhias', loja: 'mercenario', desc: 'Armas, armaduras e tudo o que se tira de alguém' },
      { id: 'quadro', t: 'Ler os avisos pregados a faca', acao: 'quadro', desc: 'Contratos e recompensas' }
    ],
    musica: 'cidade',
    luz: 'dia',
    perigo: 0
  },
  'lug:acampamento_rubro/interior': {
    n: 'A Tenda do Corte',
    chamada: 'Entrar na Tenda do Corte',
    variante: 'taverna',
    txt: {
      desc: 'A tenda maior do Acampamento, de lona dupla e chão de tábua de carroça, onde se bebe, se contrata e se julga. Os avisos do quadro são pregados à faca, e as facas ficam lá até alguém precisar. No centro, uma mesa redonda de sete canecas onde ninguém senta sem ser chamado, e no mastro, a corda enrolada com cuidado.',
      clima: ['Dois homens que tentaram se matar na temporada passada dividem a mesa e falam do preço das botas.', 'Um barbeiro-cirurgião mostra um serrote novo como quem mostra um anel de noivado.', 'Uma briga começa e para quando alguém lembra que não há contrato.'],
      sentidos: { cheiro: 'vinho de odre, suor e couro', som: 'a Canção da Temporada e o tilintar de dentes numa balança', luz: 'de lampião, amarela, suja' },
      gente: 'Mercenários entre temporadas, capitães, recolhedores de dente com o caderno aberto e um carregador de lança dormindo debaixo de uma mesa, abraçado à lança.'
    },
    pontos: [
      { id: 'odre', t: 'Beber do odre que passa de mão em mão', desc: 'O vinho barato vem num odre que passa de mão em mão. Quem bebe direto do bico paga dobrado.', teste: { per: 'prestidigitacao', cd: 12 }, ok: { txt: 'Vocês bebem sem encostar a boca, jorro alto na garganta, do jeito dos velhos. A mesa aplaude, e um capitão de uma orelha só oferece um contrato que ninguém vai aceitar, mas a oferta fica.', fx: [{ xp: 10 }, { rep: 'povo', v: 1 }] }, falha: { txt: 'O bico encosta. A mesa inteira grita "dobrado!", e vocês pagam a rodada.', fx: [{ ouro: -1 }] } },
      { id: 'dentes', t: 'Ver um capitão recomprar os dentes de um par morto', txt: 'Ele conta a prata em cima da mesa, moeda por moeda, e o recolhedor devolve os dentes num lenço. A tenda inteira se levanta em silêncio, e fica de pé até ele sair. Lá fora, ele vai enterrar os dentes num lugar que só ele sabe, para que o par não levante sem boca.' },
      { id: 'rumores', t: 'Ouvir os rumores das mesas', acao: 'rumores', desc: 'O que se fala aqui' },
      { id: 'dormir', t: 'Pagar um catre atrás da lona', acao: 'estalagem', desc: 'Descanso longo seguro' }
    ],
    musica: 'taverna',
    luz: 'penumbra',
    perigo: 0
  },
  'lug:acampamento_rubro/alto': {
    n: 'O Mastro da Tenda do Corte',
    chamada: 'Subir no mastro da Tenda do Corte',
    variante: 'torre',
    txt: {
      desc: 'O mastro da Tenda do Corte é um tronco de pinheiro da altura de quatro homens, com estacas pregadas para subir e uma trave no alto, onde se amarra a corda ao meio-dia quando há sentença. Lá de cima, o Acampamento é um mar de lona remendada, e a Planície, vermelha até o horizonte, tem fogueiras dos dois exércitos, uma de cada lado, e outras pequenas no meio, que ninguém acendeu.',
      clima: ['O vento sacode a lona da tenda embaixo como uma vela de barco.', 'A trave tem as marcas de muitas cordas.'],
      sentidos: { cheiro: 'fumaça de mil fogueiras', som: 'o Acampamento inteiro, de uma vez', luz: 'de horizonte, avermelhada' },
      gente: 'Ninguém sobe aqui sem motivo. O carrasco de lona sobe uma vez por semana, para engraxar a trave.'
    },
    pontos: [
      { id: 'fogueiras', t: 'Contar as fogueiras pequenas que ninguém acendeu', desc: 'Entre as linhas dos dois exércitos, à noite, brilham fogueiras pequenas que ninguém acendeu.', teste: { per: 'percepcao', cd: 14 }, ok: { txt: 'Doze, em fila, de oeste para leste. Não são fogueiras: são lampiões de mão, verdes, carregados devagar por gente que anda de lado entre as linhas, sem pressa. Recolhedores, desertores, ou outra coisa.', fx: [{ xp: 20 }] }, falha: { txt: 'Elas piscam e mudam de lugar toda vez que vocês piscam.' } },
      { id: 'trave', t: 'Engraxar a trave no lugar do carrasco', txt: 'O sebo é velho e cheira mal. A trave tem marcas fundas de corda, uma ao lado da outra, como riscos de contar. O carrasco de lona, lá embaixo, grita que vocês esqueceram um pedaço, e depois agradece, e diz que preferia nunca precisar dela.' }
    ],
    musica: 'alto',
    luz: 'dia',
    perigo: 0
  },
  'lug:acampamento_rubro/subsolo': {
    n: 'O Poço dos Lonistas',
    chamada: 'Descer ao poço do Acampamento',
    variante: 'cisterna',
    txt: {
      desc: 'O Acampamento bebe de um poço velho, mais velho que a guerra, com uma escada de pedra que desce em caracol até a água. A água do fundo é limpa, a única da Planície que não é vermelha, e por isso o poço tem dono, guarda e preço. Nas paredes da escada, cada companhia que passou riscou o nome e o número de mortos da temporada, até a pedra acabar.',
      clima: ['Um balde sobe pingando, e a água é clara, e todo mundo olha.', 'Um nome riscado na parede tem uma fita cortada presa na fresta.'],
      sentidos: { cheiro: 'pedra úmida e água limpa', som: 'baldes, correntes e eco', luz: 'de cima, cada vez menos' },
      gente: 'Aguadeiros da companhia que tem o direito do poço nesta temporada, e de vez em quando um velho que desce para ler os nomes.'
    },
    pontos: [
      { id: 'nomes', t: 'Ler os nomes das companhias riscados na escada', txt: 'Companhia dos Rosk, temporada noventa e um, quarenta e dois. Companhia dos Cardos, temporada cem, dezessete. Companhia do Alicate, temporada cento e dois, um risco só, enorme, e ao lado alguém escreveu: todos. Os números mais fundos, perto da água, estão quase apagados pela umidade, de tão antigos.' },
      { id: 'agua', t: 'Encher um cantil sem pagar', desc: 'A água limpa do poço tem dono nesta temporada, e os aguadeiros cobram em prata.', teste: { per: 'furtividade', cd: 13 }, ok: { txt: 'Vocês descem atrás de um balde e enchem os cantis antes que o aguadeiro olhe. A água é fria e sem gosto de ferro, e na Planície isso é a coisa mais rara que existe.', fx: [{ cura: '1d6', em: 'todos' }] }, falha: { txt: 'O aguadeiro vê, e não grita: cobra o dobro, e conta para a companhia dele.', fx: [{ ouro: -1 }] } },
      { id: 'fundo', t: 'Descer até a última pedra riscada', desc: 'Lá embaixo, perto da água, há nomes mais velhos que a guerra, riscados com outra letra.', teste: { per: 'historia', cd: 15 }, ok: { txt: 'Na pedra mais funda, quase dentro da água, não há nome de companhia. Há uma frase riscada em letra antiga, das escadarias do rio: "aqui a cinza descia limpa". Do tempo em que se queimavam os mortos na margem. O poço era uma escadaria do rio, antes de o rio mudar de lugar.', fx: [{ xp: 30 }] }, falha: { txt: 'A pedra está escorregadia e a água está perto, fria, escura. Vocês sobem antes de ler.' }, uma: 1 }
    ],
    encontros: [{ p: 1, g: [['srd_rato_gigante', 4]] }, { p: 1, g: [['afogado', 1]] }],
    musica: 'subsolo',
    luz: 'penumbra',
    perigo: 1
  },
  'lug:acampamento_rubro/ceu': {
    n: 'O Céu Vermelho do Acampamento',
    chamada: 'Olhar o céu sobre as lonas',
    variante: 'aereo',
    txt: {
      desc: 'O céu da Planície tem um fundo avermelhado, como se a terra se refletisse nele, e sobre o Acampamento ele é sujo de fumaça de mil fogueiras de cozinha, que aqui ninguém proíbe. Os abutres grandes demais dão voltas lentas, sem pressa nenhuma, porque sabem que não vai faltar.',
      clima: ['Um abutre pousa no mastro, olha a corda e vai embora, decepcionado.', 'A fumaça de cozinha sobe livre, e os que vêm de Aelvarin olham para ela com medo.'],
      sentidos: { cheiro: 'fumaça de cozinha', som: 'abutres e cantoria', luz: 'avermelhada, mesmo de dia' }
    },
    pontos: [
      { id: 'abutres', t: 'Contar os abutres sobre o Acampamento', txt: 'Trinta e um. Um lonista velho conta junto e diz que trinta e um é pouco, que quando passa de cinquenta é porque amanhã tem batalha grande, e que os abutres sabem antes dos capitães.' },
      { id: 'fumaca', t: 'Mostrar a um clareiro a fumaça subindo livre', txt: 'Um clareiro fugido, recém-chegado de Aelvarin, olha a fumaça subir acima das lonas e treme. Depois, devagar, estende a mão, como quem toca um bicho que não conhece, e ri. Ri até chorar, e diz que aqui ninguém paga por ela.' }
    ],
    musica: 'ceu',
    luz: 'dia',
    perigo: 0
  },

  /* =====================================================================
     CAMPO DAS MIL ESPADAS
     ===================================================================== */
  'lug:campo_espadas': {
    n: 'Campo das Mil Espadas',
    txt: {
      desc: 'O centro da guerra eterna: espadas fincadas no chão até onde a vista alcança, uma para cada soldado que caiu, e algumas ainda com a mão agarrada no punho. O vento passa entre elas e o campo inteiro assobia. De madrugada, a terra se mexe em alguns pontos, e vultos se levantam, se põem em fila e marcham para o leste.',
      clima: ['Uma mão solta o punho de uma espada, devagar, e agarra de novo.', 'Corvos sentados nos punhos, esperando.', 'Ao longe, uma colina com um estandarte vermelho que ninguém ousa olhar muito.'],
      sentidos: { cheiro: 'ferrugem, couro podre e orvalho', som: 'mil lâminas assobiando ao vento', luz: 'refletida em aço, de todos os lados' },
      gente: 'Colhedores de madrugada, com o direito comprado no Círculo, e mortos de farda que se levantam e marcham sem olhar para ninguém.'
    },
    pontos: [
      { id: 'mao', t: 'Soltar com cuidado a mão de um morto do punho da espada', desc: 'Algumas espadas ainda têm a mão agarrada no punho. Os colhedores dizem que a mão solta quando ouve a dispensa.', teste: { per: 'religiao', cd: 14 }, ok: { txt: 'Vocês dizem "dispensado" no ouvido do que sobrou, e cortam a fita da companhia do braço dele, como manda o costume. A mão abre. A espada fica fincada, sozinha, e o assobio dela muda de nota.', fx: [{ xp: 30 }, { flag: 'amb_vida_dispensa' }] }, falha: { txt: 'A mão aperta mais. O morto vira a cabeça para vocês, sem olhos, e pergunta onde está o par dele.', fx: [{ cond: 'amedrontado' }] }, uma: 1 },
      { id: 'fila', t: 'Ver os mortos se levantarem de madrugada', txt: 'A terra se abre sem barulho, e eles sentam, levantam, ajeitam a farda e se põem em fila, de frente para o leste. Um deles para ao passar por vocês, endireita o elmo de vocês com a mão fria, como um sargento, e segue. Ninguém dá a ordem. Eles vão.' },
      { id: 'nota', t: 'Achar a espada mais desafinada do campo', desc: 'Um colhedor velho diz que a espada do irmão dele é a mais desafinada da Planície, e que nunca a achou.', teste: { per: 'percepcao', cd: 16 }, ok: { txt: 'Uma nota rachada, aguda, no meio de mil notas limpas. Vocês seguem o som até uma espada torta, de lâmina lascada, com uma fita da Companhia dos Rosk ainda amarrada no punho. O colhedor, quando vocês contam, senta no chão e não diz nada por muito tempo.', fx: [{ xp: 35 }, { rep: 'povo', v: 1 }] }, falha: { txt: 'Todas desafinam um pouco, e o vento muda, e a nota some.' }, uma: 1 }
    ],
    musica: 'explorar',
    luz: 'dia',
    perigo: 2,
    encontros: [
      { p: 3, g: [['esqueleto', 5]] },
      { p: 2, g: [['srd_espada_voadora', 4]] },
      { p: 1, g: [['sepulcral', 1], ['esqueleto', 3]], nv: [4, 10] },
      { p: 1, g: [['s_corvos', 2]] }
    ]
  },
  'lug:campo_espadas/alto': {
    n: 'A Torre de Escudos',
    chamada: 'Subir na torre de escudos',
    variante: 'torre',
    txt: {
      desc: 'No meio do campo, alguém empilhou escudos, gerações de escudos dos dois lados, até fazer uma torre torta da altura de uma casa, amarrada com cinto de soldado. Os colhedores sobem nela para escolher, antes do sol, por onde vão andar. Lá de cima, as mil espadas parecem uma plantação de aço, e as fileiras dos mortos que levantam parecem regos de arado.',
      clima: ['Um escudo da base escorrega, e a torre inteira range.', 'Um brasão de Ferro, por cima de um da Seiva, por cima de outro de Ferro.'],
      sentidos: { cheiro: 'madeira podre e ferrugem', som: 'o assobio do campo, de cima', luz: 'aberta, de campo' },
      gente: 'Um colhedor de vigia, que avisa os outros com um apito quando a terra começa a mexer.'
    },
    pontos: [
      { id: 'longe', t: 'Olhar a colina do estandarte vermelho', desc: 'No horizonte, uma colina com um estandarte vermelho, e os colhedores dizem que quem olha muito tempo é chamado.', teste: { sv: 'sab', cd: 14 }, ok: { txt: 'Vocês olham o bastante para ver: no alto da colina, alguém de pé ao lado do estandarte, imóvel, enorme, virado para o campo. Depois desviam os olhos, e o colhedor de vigia aprova com a cabeça. Ele também não olha mais.', fx: [{ xp: 25 }] }, falha: { txt: 'Vocês olham demais. Por um instante alguém do grupo sente vontade de descer da torre e andar para lá, marchando, no compasso do tambor que ninguém toca. A vontade passa devagar.', fx: [{ cond: 'amedrontado' }, { trevas: 1 }] }, uma: 1 },
      { id: 'apito', t: 'Tomar o apito do vigia por uma madrugada', txt: 'Vocês avisam os colhedores quando a terra mexe: um apito, cuidado; dois, corram. Nenhum colhedor é pego pela fila nesta madrugada. De manhã, eles dividem com vocês um pedaço do que colheram, e a capitã da colheita diz o nome de vocês em voz alta no Acampamento.', fx: [{ ouro: 3 }, { rep: 'povo', v: 1 }] }
    ],
    musica: 'alto',
    luz: 'dia',
    perigo: 0
  },
  'lug:campo_espadas/subsolo': {
    n: 'O Ossuário das Linhas',
    chamada: 'Descer ao ossuário das linhas',
    variante: 'ossuario',
    txt: {
      desc: 'Debaixo do campo, as trincheiras das primeiras gerações afundaram e viraram galerias, e nas galerias os ossos dos que caíram e não levantaram mais estão arrumados por companhia, em paredes, com a fita de cada uma pendurada num prego. Alguém arrumou isto com paciência de anos, e continua arrumando: há ossos novos, de ontem, numa pilha ao lado.',
      clima: ['Uma fita de companhia balança sem vento.', 'Lá em cima, passos de marcha, abafados pela terra.', 'Um osso novo rola da pilha.'],
      sentidos: { cheiro: 'terra seca e osso velho', som: 'marcha, abafada, lá em cima', luz: 'nenhuma, só a que vocês trouxerem' },
      gente: 'Um coveiro de acampamento que desce sozinho para arrumar os ossos, e que conversa com eles por companhia, como quem chama a lista.'
    },
    pontos: [
      { id: 'lista', t: 'Ajudar o coveiro a chamar a lista', txt: 'Ele lê os nomes de um caderno de couro, um por um, e vocês respondem "dispensado" por cada um, como ele ensina. No fim da parede da Companhia dos Cardos, um osso que estava solto se encaixa no lugar, sozinho. O coveiro diz que é assim: quem é chamado, fica.' },
      { id: 'revirar', t: 'Procurar entre os ossos novos', desc: 'Na pilha de ossos de ontem ainda há coisas de quem caiu: anéis, fitas, cartas.', teste: { per: 'investigacao', cd: 13 }, ok: { txt: 'Um anel de casamento de ferro, uma fita de companhia sem nome e uma carta dobrada, para uma mulher da Vila das Mães de Lança, que diz só: "na terceira fila, com a lança torta, se você me procurar". Vocês guardam a carta.', fx: [{ ouro: 4 }, { flag: 'amb_vida_carta_lanca' }] }, falha: { txt: 'A pilha cede, e uma mão sem dono segura o tornozelo de alguém por um instante, e solta.', fx: [{ dano: '1d6', t: 'necro' }] }, uma: 1 }
    ],
    encontros: [
      { p: 2, g: [['esqueleto', 4]] },
      { p: 2, g: [['carnical', 2]] },
      { p: 1, g: [['sepulcral', 1]], nv: [4, 10] }
    ],
    musica: 'masmorra',
    luz: 'trevas',
    perigo: 2
  },
  'lug:campo_espadas/ceu': {
    n: 'O Céu dos Abutres',
    chamada: 'Olhar o céu do campo',
    variante: 'aereo',
    txt: {
      desc: 'Sobre o Campo das Mil Espadas o céu nunca está vazio: abutres grandes demais dão voltas, e de vez em quando um pássaro maior que todos, de penas sujas e pescoço pelado, desce e dança sobre os mortos, batendo as asas em compasso, antes de comer.',
      clima: ['Um abutre enorme dança em cima de uma espada.', 'O céu escurece de asas ao meio-dia.'],
      sentidos: { cheiro: 'carniça, trazida pelo vento de cima', som: 'asas e um grasnar que parece riso', luz: 'cortada por sombras de asa' }
    },
    pontos: [
      { id: 'danca', t: 'Assistir à dança do abutre maior', txt: 'Ele dança em compasso, o compasso do tambor que ninguém toca. Um colhedor diz que é o abutre que dança sobre os mortos, dos cantos velhos, e que quando ele dança perto de alguém vivo, aquele vivo não vê a próxima temporada. Vocês se afastam um passo.' },
      { id: 'espantar', t: 'Espantar o abutre de cima de um morto que ainda geme', desc: 'Um soldado caído ontem ainda geme, e um abutre grande demais pousou nele.', teste: { per: 'intimidacao', cd: 13 }, ok: { txt: 'O abutre levanta voo, ofendido, e vai dançar em outro lugar. O soldado olha vocês com os olhos que ainda tem e pede, educado, a dispensa. Vocês dão.', fx: [{ xp: 25 }] }, falha: { txt: 'O abutre abre as asas e grita, e outros três descem.', fx: [{ dano: '1d6', t: 'perf' }] }, uma: 1 }
    ],
    encontros: [{ p: 2, g: [['srd_abutre_gigante', 3]] }, { p: 1, g: [['srd_vrock', 1]], nv: [6, 10] }],
    musica: 'ceu',
    luz: 'dia',
    perigo: 1
  },

  /* =====================================================================
     PONTE PARTIDA
     ===================================================================== */
  'lug:ponte_partida': {
    n: 'Ponte Partida',
    txt: {
      desc: 'Uma ponte de pedra partida ao meio sobre o Rio Vermelho, cuja água corre da cor do sangue até um palmo de fundura. Na metade que restou, um homem montou uma mesa e cobra para contar o que viu do outro lado, e cobra mais para levar alguém até lá. Embaixo, nas margens, largas escadarias de pedra descem até a água, onde antes se queimavam os mortos.',
      clima: ['Uma lavadeira bate roupa nos degraus do rio, e a espuma sai rosada.', 'O homem da mesa conta moedas e olha para a outra margem.', 'Uma corda esticada sobre o rio balança.'],
      sentidos: { cheiro: 'água de ferro e pedra molhada', som: 'o rio e o bater de roupa', luz: 'vermelha na água, cinzenta no céu' },
      gente: 'Barqueiros, lavadeiras, compradores de dente que esperam na ponta da ponte e o homem da mesa, que nunca atravessa.'
    },
    pontos: [
      { id: 'degraus', t: 'Descer as escadarias do rio', txt: 'Os degraus são largos e gastos, e os de baixo estão pretos de fuligem velha, que nem quinhentos anos de água vermelha tiraram. Uma lavadeira velha conta que a avó da avó dela ainda viu a última fogueira aqui, ao amanhecer, com flores, e que a cinza foi para o rio cantando.' },
      { id: 'ponta', t: 'Ir até a ponta da metade que restou', desc: 'A ponte acaba no meio do rio, num degrau quebrado sobre a água vermelha.', teste: { per: 'acrobacia', cd: 12 }, ok: { txt: 'Na ponta, sentados com as pernas no vazio, vocês veem a outra metade da ponte do outro lado, também partida, também com uma mesa, também com um homem. Ele acena. O homem da mesa de cá não acena de volta. Diz que é o irmão dele, e que não se falam desde que a ponte caiu.', fx: [{ xp: 20 }] }, falha: { txt: 'A pedra da ponta está solta, e vocês recuam antes que ela decida.' } },
      { id: 'flores', t: 'Jogar flores no rio, como no rito antigo', txt: 'As flores boiam, giram e descem com a água vermelha até sumirem. Uma lavadeira para de bater roupa e olha, e depois faz o mesmo com um lenço, e outra também. Ninguém diz nada. Nos degraus pretos de fuligem, de repente, há gente demais olhando o rio.' }
    ],
    musica: 'explorar',
    luz: 'dia',
    perigo: 1,
    encontros: [{ p: 2, g: [['bandido', 3], ['capitao_bandido', 1]] }, { p: 1, g: [['afogado', 2]] }]
  },
  'lug:ponte_partida/alto': {
    n: 'O Arco Que Sobrou',
    chamada: 'Subir no arco da ponte',
    variante: 'torre',
    txt: {
      desc: 'O que sobrou do arco da ponte ainda tem a pedra de fecho, inteira, a uma boa altura sobre a água, e dá para subir nela pelas pedras quebradas. Lá em cima o vento é forte e úmido, e se vê o rio inteiro, vermelho, serpenteando pela Planície até sumir no sul, onde o chão fica morno e os mapas, em branco.',
      clima: ['Um barco de fundo chato passa embaixo, carregando um morto coberto.', 'O vento traz o bater de roupa das lavadeiras.'],
      sentidos: { cheiro: 'água e ferro', som: 'vento e o rio', luz: 'larga, de rio' },
      gente: 'Ninguém. Na pedra de fecho, nomes de namorados riscados, de um lado e do outro do rio, e nenhum dos dois juntos.'
    },
    pontos: [
      { id: 'nomes', t: 'Ler os nomes riscados na pedra de fecho', txt: 'Do lado de cá, Neel e Bosco. Do lado de lá, Trijn e Paio. Nenhum nome de um lado tem par do outro. No meio da pedra, onde a ponte partiu, há um nome só, cortado ao meio pela rachadura, e não dá para ler nenhuma das metades.' },
      { id: 'longe', t: 'Seguir com os olhos o rio até o sul', desc: 'Ao sul, onde o rio some, o chão solta um vapor que os barqueiros não gostam de comentar.', teste: { per: 'percepcao', cd: 13 }, ok: { txt: 'Lá longe, perto do horizonte, o rio passa por uma baixada onde a terra borbulha, vermelha e quente, e ali a água muda de cor, fica escura como vinho. Os barqueiros não descem até lá.', fx: [{ xp: 15 }] }, falha: { txt: 'O vapor se mistura com a névoa do rio, e o sul vira uma mancha.' } }
    ],
    musica: 'alto',
    luz: 'dia',
    perigo: 0
  },
  'lug:ponte_partida/subsolo': {
    n: 'Debaixo da Ponte',
    chamada: 'Descer para debaixo da ponte',
    variante: 'cisterna',
    txt: {
      desc: 'Debaixo da metade que restou, entre os pilares, a escadaria do rio continua descendo, por baixo da água vermelha, em degraus submersos que se veem pela cor. Nos pilares há nichos onde se guardavam as urnas de quem esperava a vez da fogueira, e alguns ainda têm as urnas, vazias, de tampa quebrada. A água aqui embaixo é parada e fria, e não é vermelha: é preta.',
      clima: ['Uma urna vazia rola no nicho, com a correnteza.', 'Uma bolha sobe da água preta e estoura sem cheiro.'],
      sentidos: { cheiro: 'lodo e pedra velha', som: 'o rio passando por cima, abafado', luz: 'vermelha, filtrada pela água' },
      gente: 'Às vezes um barqueiro que se esconde aqui com quem não pode ser visto atravessando.'
    },
    pontos: [
      { id: 'urnas', t: 'Examinar as urnas dos nichos', desc: 'As urnas eram de quem esperava a fogueira, no tempo em que havia fogo e rio. Estão vazias.', teste: { per: 'historia', cd: 14 }, ok: { txt: 'Uma das urnas tem, por dentro, uma marca de cinza que não saiu em quinhentos anos e, gravado na tampa, um nome, uma data e a palavra "esperando". A data é da véspera da Noite das Tochas. Ninguém veio queimar.', fx: [{ xp: 30 }] }, falha: { txt: 'A tampa se desfaz na mão como barro molhado.' }, uma: 1 },
      { id: 'barqueiro', t: 'Pagar um barqueiro escondido para atravessar por baixo', txt: 'Ele cobra caro e rema de pé, rente aos pilares, por baixo da ponte, onde nenhum dos dois homens das mesas consegue ver. Do outro lado, a terra é a mesma, vermelha e cheia de ossos. Ele espera vocês voltarem sem cobrar a volta, e diz que o irmão do homem da mesa paga o dobro por notícias de cá.', fx: [{ ouro: -2 }, { xp: 10 }] },
      { id: 'revirar', t: 'Descer os degraus submersos até onde der', desc: 'Os degraus da escadaria continuam por baixo da água, até um fundo que ninguém viu.', teste: { per: 'atletismo', cd: 15 }, ok: { txt: 'Doze degraus por baixo da água, e no décimo segundo uma pedra lisa, larga, com uma bacia cavada no meio, onde a cinza era misturada às flores antes de ir para o rio. Na bacia, moedas velhas de oferenda, de antes de tudo.', fx: [{ ouro: 9 }] }, falha: { txt: 'A água fria fecha o peito e alguma coisa no fundo puxa a perna de leve, curiosa. Vocês sobem.', fx: [{ dano: '1d6', t: 'frio' }] }, uma: 1 }
    ],
    encontros: [{ p: 2, g: [['afogado', 2]] }, { p: 1, g: [['srd_crocodilo', 2]] }],
    musica: 'subsolo',
    luz: 'penumbra',
    perigo: 1
  },
  'lug:ponte_partida/ceu': {
    n: 'O Céu do Rio Vermelho',
    chamada: 'Olhar o céu sobre o rio',
    variante: 'mitico',
    txt: {
      desc: 'Os cantos da Vida dizem que Jalavi desceu do céu tão forte que ia afogar o mundo, e que Kaelor a aparou no cabelo para que ela caísse devagar. Sobre o Rio Vermelho, nas tardes de chuva fina, a chuva cai torta, para o mesmo lado, como se ainda escorresse por um cabelo enorme que ninguém vê.',
      clima: ['Uma chuva fina que cai de lado, sem vento.', 'Um arco-íris de uma cor só, vermelha.'],
      sentidos: { cheiro: 'chuva e ferro', som: 'chuva no rio', luz: 'avermelhada, de chuva' }
    },
    pontos: [
      { id: 'chuva', t: 'Ficar debaixo da chuva torta', txt: 'Ela é morna e cai de lado, e escorre pela pele como se procurasse um caminho. Uma lavadeira diz que o rio vermelho é Jalavi de luto, porque não há mais cinza para levar, e que a chuva torta é ela procurando.' },
      { id: 'arco', t: 'Contar as cores do arco-íris de uma cor só', desc: 'Os barqueiros dizem que o arco-íris vermelho do rio tem, para quem olha bem, uma faixa de outra cor.', teste: { per: 'percepcao', cd: 15 }, ok: { txt: 'No meio do vermelho, fina como um fio, uma faixa branca. Só uma. Os barqueiros dizem que quem vê a faixa branca vê o fim da guerra, e não sabem dizer se isso é bom.', fx: [{ xp: 25 }] }, falha: { txt: 'Vermelho, de ponta a ponta.' }, uma: 1 }
    ],
    musica: 'ceu',
    luz: 'dia',
    perigo: 0
  },

  /* =====================================================================
     TRINCHEIRA DOS DESERTORES
     ===================================================================== */
  'lug:m2_trincheira': {
    n: 'Trincheira dos Desertores',
    txt: {
      desc: 'Uma cicatriz comprida no chão vermelho, coberta de lona, galhos e mato, tão velha que as paredes de terra viraram raiz. Na entrada, a carvão, numa tábua: DAQUI NINGUÉM VOLTA PARA A LINHA. Lá dentro vivem duzentos desertores dos dois exércitos, com mulheres, cachorros e uma horta de nabo em cima dos parapeitos, e têm juiz, lei e forca próprios.',
      clima: ['Dois vigias, um de cota de Ferro e outro de couro da Seiva, dividem o mesmo banco.', 'Um cachorro rói um osso tirado da parede.', 'Uma horta de nabo cresce em cima de um capacete.'],
      sentidos: { cheiro: 'terra revirada, nabo cozido e cachorro', som: 'pás, latidos e uma flauta mal tocada', luz: 'coada pela lona, marrom' },
      gente: 'Desertores de quatro gerações, alguns netos de desertores, que não têm bandeira, soldo nem volta, e chamam isso de liberdade.'
    },
    pontos: [
      { id: 'tabua', t: 'Assinar o livro da Trincheira', desc: 'Quem entra na Trincheira assina um livro de capa de lona, jurando não contar a ninguém onde ela fica.', teste: { per: 'enganacao', cd: 12 }, ok: { txt: 'Vocês assinam com um nome que não é de vocês, e o escrivão desertor aprova: aqui ninguém assina com o nome de verdade, é a primeira lição. Ele passa a chamar vocês pelo nome falso, com carinho.', fx: [{ xp: 10 }, { rep: 'povo', v: 1 }] }, falha: { txt: 'Vocês assinam com o nome verdadeiro, e o escrivão risca na hora, assustado, e diz que é para o bem de vocês.' } },
      { id: 'horta', t: 'Ajudar na horta dos parapeitos', txt: 'Os nabos crescem em capacetes cheios de terra, enfileirados no alto das paredes da trincheira. Para regar, é preciso pôr a cabeça para fora. Um desertor velho diz que é o único jeito de pôr a cabeça para fora da trincheira sem ninguém atirar: segurando um regador.' },
      { id: 'flauta', t: 'Ensinar a música certa ao flautista desertor', desc: 'Um desertor toca, há anos, a mesma música errada numa flauta de osso, e ninguém tem coragem de dizer.', teste: { per: 'atuacao', cd: 12 }, ok: { txt: 'Vocês ensinam. Ele aprende, toca certo uma vez, e para, e diz que a errada era mais bonita, e volta a tocar errado. A Trincheira inteira suspira de alívio.', fx: [{ xp: 15 }] }, falha: { txt: 'Vocês tocam pior que ele. Agora há duas músicas erradas na Trincheira.' } }
    ],
    musica: 'cidade',
    luz: 'penumbra',
    perigo: 0
  },
  'lug:m2_trincheira/interior': {
    n: 'A Toca do Juiz',
    substitui: ['pontos'],
    chamada: 'Entrar na toca do juiz',
    variante: 'salao',
    txt: {
      desc: 'Uma escavação mais larga, no meio da trincheira, coberta com uma lona de estandarte velho, onde o juiz dos desertores julga sentado num barril, mastigando nabo cru. As leis estão escritas a carvão na parede de terra, uma embaixo da outra, e algumas foram riscadas e reescritas tantas vezes que a terra ficou preta. A forca é do lado de fora, à vista de todos.',
      clima: ['O juiz cospe a casca do nabo e lê uma lei em voz alta.', 'Uma lei nova escrita ontem, com o carvão ainda brilhando.'],
      sentidos: { cheiro: 'carvão e nabo', som: 'a voz do juiz, rouca', luz: 'de vela de sebo, aqui permitida' },
      gente: 'O juiz, um sargento velho de um braço só, e os acusados do dia, que esperam sentados no chão.'
    },
    pontos: [
      { id: 'leis', t: 'Ler as leis escritas na parede', txt: 'Primeira lei: daqui ninguém volta para a linha. Segunda: quem volta, conta, mesmo sem querer. Terceira: quem pergunta de que lado alguém fugiu, cava a latrina por uma lua. Quarta, riscada e reescrita: a forca é para quem quer voltar. Quinta, a mais nova: a forca é para quem quer voltar, a não ser que o juiz esteja de bom humor.' },
      { id: 'julgamento', t: 'Defender o acusado do dia diante do juiz', desc: 'O acusado de hoje é um rapaz que tentou voltar para a linha porque o irmão dele ainda está lá. A lei é a forca.', teste: { per: 'persuasao', cd: 16 }, ok: { txt: 'Vocês argumentam que, se ele voltar com vocês e não com a companhia, ele não volta para a linha: volta para o irmão. O juiz mastiga o nabo por um tempo enorme, depois ri, e escreve na parede uma sexta lei, com o carvão: "quem volta para buscar alguém não está voltando". O rapaz sai da toca vivo.', fx: [{ xp: 45 }, { rep: 'povo', v: 2 }] }, falha: { txt: 'O juiz ouve tudo, educado, e diz que a lei é a lei, e que a Trincheira só existe porque ninguém volta. O rapaz não chora.', fx: [{ trevas: 1 }] }, uma: 1 },
      { id: 'tunel', t: 'Perguntar ao juiz pelos túneis velhos da Trincheira', txt: '— Tem túnel para todo lado — diz ele. — Da primeira geração. Um vai até o Forte Trocado. Outro vai para o sul, para o lado morno, e esse a gente tapou com terra e com nome de três que entraram. — Ele aponta a parede: três nomes riscados, sem lei nenhuma embaixo.' }
    ],
    musica: 'interior',
    luz: 'penumbra',
    perigo: 0
  },
  'lug:m2_trincheira/ceu': {
    n: 'O Céu de Lona',
    chamada: 'Pôr a cabeça para fora e olhar o céu',
    variante: 'aereo',
    txt: {
      desc: 'Para os desertores, o céu é um pedaço de azul entre duas lonas, e olhar para ele é pôr a cabeça para fora da trincheira, coisa que se faz pouco. Os que fazem dizem que é o mesmo céu da linha, e que é por isso que não fazem muito.',
      clima: ['Um corvo passa e olha para baixo, para dentro da trincheira.', 'A lona estala, e o pedaço de céu muda de forma.'],
      sentidos: { cheiro: 'ar aberto, de repente', som: 'tambores, longe, que lá dentro não se ouvem', luz: 'azul, de repente, demais' }
    },
    pontos: [
      { id: 'cabeca', t: 'Ficar com a cabeça para fora por uma hora', desc: 'Os desertores dizem que quem fica muito tempo com a cabeça para fora começa a ouvir a corneta da linha.', teste: { sv: 'sab', cd: 12 }, ok: { txt: 'Uma hora inteira de céu, e só céu. Quando vocês descem, os desertores olham com respeito, e um deles, velho, pede que vocês contem como estava. Vocês contam. Ele escuta como quem escuta notícia de casa.', fx: [{ xp: 15 }] }, falha: { txt: 'Lá pela metade da hora, uma corneta toca longe, chamando formação, e vocês já estão de pé, prontos, antes de entender.', fx: [{ cond: 'amedrontado' }] } },
      { id: 'corvo', t: 'Assobiar para o corvo que olha para baixo', txt: 'Ele desce até a borda da lona, inclina a cabeça e responde com um assobio igual. Os desertores dizem que esse corvo leva recado para a linha, e que é melhor assobiar uma coisa que não signifique nada.' }
    ],
    musica: 'ceu',
    luz: 'dia',
    perigo: 0
  },

  /* =====================================================================
     FORTE TROCADO
     ===================================================================== */
  'lug:m2_forte_trocado': {
    n: 'Forte Trocado',
    txt: {
      desc: 'Um forte de pedra no alto de uma colina vermelha, que mudou de dono duzentas e doze vezes, com os muros tão remendados que parecem colcha: pedra de Ferro sobre pedra da Seiva sobre pedra de ninguém. A bandeira do mastro de hoje é de um lado; a de ontem, do outro. A guarnição é metade viva, metade morta, e os mortos ainda lutam pelo lado em que caíram.',
      clima: ['Uma flecha cai no pátio, uma por hora, de uma torre do canto.', 'Os vivos atravessam o pátio correndo, por hábito.', 'Um morto de Ferro faz a ronda nas ameias, em silêncio.'],
      sentidos: { cheiro: 'pedra fria, ferro e gente que não toma banho', som: 'passos de ronda, vivos e mortos', luz: 'cinzenta, de muralha' },
      gente: 'Uma capitã de elmo debaixo do braço, uma guarnição de vivos cansados e mortos pontuais, e um cozinheiro que serve os dois turnos.'
    },
    pontos: [
      { id: 'brasoes', t: 'Contar os brasões raspados nos portões', desc: 'Os portões do Forte Trocado têm brasões raspados e repintados tantas vezes que viraram uma mancha.', teste: { per: 'investigacao', cd: 14 }, ok: { txt: 'Raspando com a unha, camada por camada: mastodonte, martelo, mastodonte, loba, mastodonte, e no fundo de tudo, na primeira pedra, um brasão que não é de nenhum dos dois, uma roda de oito raios com uma espada no meio. De antes de a guerra ter dono.', fx: [{ xp: 30 }] }, falha: { txt: 'A tinta sai na mão, a de hoje, e um sentinela grita do alto que quem estraga a bandeira do dia paga a próxima.' }, uma: 1 },
      { id: 'patio', t: 'Atravessar o pátio andando, sem correr', desc: 'Da torre do canto, um arqueiro morto da Seiva atira para dentro do pátio, uma flecha por hora, há onze anos. Os vivos atravessam correndo.', teste: { per: 'percepcao', cd: 13 }, ok: { txt: 'Vocês esperam a flecha da hora cair, contam, e atravessam devagar, de cabeça erguida. A guarnição inteira para para ver. A capitã diz que em onze anos ninguém tinha feito isso, e que agora vai ter de fazer também, para não ficar atrás.', fx: [{ xp: 20 }, { rep: 'povo', v: 1 }] }, falha: { txt: 'Vocês erram a conta. A flecha da hora crava aos pés de alguém, ainda vibrando.', fx: [{ dano: '1d6', t: 'perf' }] } },
      { id: 'cozinha', t: 'Comer do caldeirão que serve os dois turnos', txt: 'O cozinheiro serve os vivos de dia, numa tigela, e de noite põe uma tigela na frente de cada morto da ronda, que não come. De manhã, recolhe as tigelas cheias e serve os vivos de novo, com o que sobrou. Ninguém reclama. É o único lugar da Planície onde ninguém passa fome.' }
    ],
    musica: 'palacio',
    luz: 'dia',
    perigo: 1,
    encontros: [{ p: 2, g: [['esqueleto', 3]] }, { p: 1, g: [['juramentado', 1], ['esqueleto', 2]], se: { semFlag: 'imp_ferro_morto' } }]
  },
  'lug:m2_forte_trocado/alto': {
    n: 'As Ameias Remendadas',
    chamada: 'Subir às ameias',
    variante: 'muralha',
    txt: {
      desc: 'O adarve do forte é feito de três muralhas diferentes, uma por cima da outra, de três épocas, e anda-se nele em degraus que não combinam. Os mortos de Ferro fazem a ronda de dia e de noite, sem descanso, e cumprimentam os vivos com a cabeça, por hábito. Na torre do canto, isolada por uma escada desabada, o arqueiro morto da Seiva continua atirando.',
      clima: ['Um morto de ronda para, olha o horizonte e segue.', 'A bandeira do mastro é trocada, e ninguém lutou.'],
      sentidos: { cheiro: 'vento e pedra', som: 'passos que não cansam', luz: 'de horizonte inteiro' },
      gente: 'Sentinelas vivas e mortas, lado a lado, que não conversam.'
    },
    pontos: [
      { id: 'arqueiro', t: 'Chegar à torre do arqueiro morto', desc: 'A escada da torre do canto desabou há onze anos. O arqueiro morto da Seiva atira para dentro do pátio desde então.', teste: { per: 'atletismo', cd: 16 }, ok: { txt: 'Vocês escalam as pedras da escada caída até a torre. O arqueiro é um elfo de armadura de casca, seco, de olhos fundos, que vira a cabeça para vocês e puxa a corda. Vocês dizem a dispensa, em nome de Dharu, e cortam a fita do braço dele. Ele abaixa o arco, devagar, e senta. Lá embaixo, pela primeira vez em onze anos, ninguém precisa correr no pátio.', fx: [{ xp: 50 }, { rep: 'povo', v: 1 }] }, falha: { txt: 'Uma pedra da escada cede e vocês escorregam até o adarve, e da torre vem uma flecha, fora de hora, só para vocês.', fx: [{ dano: '1d8', t: 'perf' }] }, uma: 1 },
      { id: 'ronda', t: 'Fazer uma ronda inteira ao lado de um morto', txt: 'Ele anda no mesmo passo há trinta anos, e vocês aprendem o passo. No fim da ronda, ele para no mesmo lugar de sempre, olha para o norte, para Durnhal, e fica olhando. Um vivo diz que é a direção de casa dele, e que ele faz isso toda volta.' }
    ],
    encontros: [{ p: 1, g: [['esqueleto', 2]] }],
    musica: 'alto',
    luz: 'dia',
    perigo: 1
  },
  'lug:m2_forte_trocado/interior': {
    n: 'O Salão dos Duzentos Donos',
    substitui: ['pontos'],
    chamada: 'Entrar no salão do forte',
    variante: 'salao',
    txt: {
      desc: 'O salão do forte tem duzentos e doze pregos na parede, um para cada dono que teve, e em cada prego uma lembrança deixada pelo comandante daquela vez: uma luva, uma fita, um dente, uma carta, uma pena de ganso. A mesa do comandante é a mesma desde a primeira geração, e tem dois lados gastos, um de cada exército.',
      clima: ['Um prego vazio, o duzentos e treze, já pregado.', 'Uma carta antiga presa num prego se mexe com o vento da porta.'],
      sentidos: { cheiro: 'cera, couro e mofo de papel', som: 'o vento passando pelos pregos', luz: 'de seteira, em faixas' },
      gente: 'A capitã de hoje, que pendurou a luva dela no prego duzentos e doze e olha o duzentos e treze todos os dias.'
    },
    pontos: [
      { id: 'pregos', t: 'Ler as lembranças dos pregos', txt: 'Prego um: uma espada partida. Prego trinta: uma fita da Seiva com um nome élfico. Prego cem: uma carta de um comandante de Ferro para o comandante seguinte, dizendo onde fica o vazamento do telhado. Prego cento e um: a resposta, de um comandante da Seiva, dizendo obrigado. Os pregos seguintes se respondem, de um lado para o outro, há gerações.' },
      { id: 'carta', t: 'Deixar uma carta no prego vazio, para o próximo dono', desc: 'O prego duzentos e treze espera o próximo comandante, de qualquer lado. Quem deixa uma carta ali é lido.', teste: { per: 'historia', cd: 12 }, ok: { txt: 'Vocês escrevem onde fica o vazamento do telhado, que continua no mesmo lugar, e onde está a lenha seca, e que o arqueiro da torre do canto merece a dispensa. A capitã lê, dobra e devolve ao prego. Diz que vai deixar ali, para o próximo, seja de que lado for.', fx: [{ xp: 20 }] }, falha: { txt: 'A carta sai torta e sem graça, e a capitã diz, com delicadeza, que o prego merece coisa melhor.' }, uma: 1 }
    ],
    musica: 'palacio',
    luz: 'penumbra',
    perigo: 0
  },
  'lug:m2_forte_trocado/subsolo': {
    n: 'O Porão dos Dois Lados',
    chamada: 'Descer ao porão do forte',
    variante: 'masmorra',
    txt: {
      desc: 'Debaixo do forte, um porão de celas onde cada dono guardou os prisioneiros do outro, e onde, quando o forte mudava de mãos, os prisioneiros trocavam de lugar com os carcereiros. As paredes estão riscadas dos dois lados com a mesma contagem de dias, em letras diferentes. No fundo, a boca de um túnel velho, tapada com tábuas, que vai para o oeste.',
      clima: ['Um risco de contagem recente, de alguém que ainda está contando.', 'Um vento frio sai das tábuas do túnel.'],
      sentidos: { cheiro: 'palha podre e ferrugem', som: 'goteira e o vento do túnel', luz: 'nenhuma' },
      gente: 'Hoje, dois prisioneiros da Seiva e um morto de Ferro que os guarda sem saber que a guerra continua lá em cima.'
    },
    pontos: [
      { id: 'contagem', t: 'Comparar as contagens das paredes', txt: 'Dos dois lados das celas, a mesma conta, em letras de exércitos diferentes: dias, semanas, temporadas. Numa cela, alguém de Ferro contou até cento e doze e parou; na parede da frente, alguém da Seiva começou a contar do cento e treze, com a letra élfica, e continuou.' },
      { id: 'tunel', t: 'Abrir as tábuas do túnel velho', desc: 'O túnel tapado com tábuas vai para o oeste. Os desertores da Trincheira dizem que é da primeira geração.', teste: { per: 'atletismo', cd: 13 }, ok: { txt: 'As tábuas cedem e o túnel se abre, baixo e úmido, escorado com cabo de lança. Lá dentro, pegadas recentes, de botas, nos dois sentidos. Alguém anda por aqui, entre o forte e a Trincheira, e não é desertor.', fx: [{ xp: 25 }] }, falha: { txt: 'As tábuas estão pregadas por dentro. Alguém, do outro lado, não quer visita.' }, uma: 1 },
      { id: 'guarda', t: 'Dar a dispensa ao morto que guarda as celas', desc: 'O morto de Ferro que guarda as celas não sabe que o forte mudou de dono. Ele não deixa ninguém sair.', luta: { inim: [['esqueleto', 2], ['srd_armadura_animada', 1]], ok: { txt: 'O guarda morto cai, e com ele a armadura vazia que fazia a ronda do porão. Os dois prisioneiros da Seiva olham para vocês sem acreditar, e não sabem se agradecem ou pedem para voltar para a cela, porque lá fora é a guerra.', fx: [{ xp: 35 }] } } }
    ],
    encontros: [{ p: 2, g: [['esqueleto', 3]] }, { p: 1, g: [['srd_armadura_animada', 1]] }],
    musica: 'masmorra',
    luz: 'trevas',
    perigo: 2
  },

  /* =====================================================================
     MOSTEIRO DA TRÉGUA
     ===================================================================== */
  'lug:m2_tregua': {
    n: 'Mosteiro da Trégua',
    txt: {
      desc: 'Branco num campo vermelho, e por isso se vê de longe, como um osso. Uma vez por ano, os dois exércitos param um dia inteiro para enterrar os seus aqui, e os monges negociam a trégua, contam os corpos e guardam as armas na porta. Dizem que no último ano alguém não entregou a faca, e desde então a trégua anda frágil.',
      clima: ['Um monge caia de branco o muro que um tiro sujou.', 'Um armário de cem ganchos na porta, quase todos vazios hoje.', 'Pás encostadas no muro, esperando o dia.'],
      sentidos: { cheiro: 'cal, terra fresca e pão de dois lados', som: 'pás, cantos baixos e um sino branco', luz: 'branca, que fere a vista' },
      gente: 'Monges de hábito encardido de cal, feridos dos dois lados em macas lado a lado e um abade que já foi soldado e não diz de qual exército.'
    },
    pontos: [
      { id: 'armas', t: 'Entregar as armas na porta e pegar uma ficha', txt: 'O monge recebe cada lâmina com as duas mãos e devolve uma ficha de madeira com um número. — Aqui dentro ninguém mata ninguém — diz. — Lá fora, o que quiserem. — Ele olha vocês nos olhos enquanto guarda as armas, como quem confere se alguém trouxe uma segunda faca. Vocês entendem por que ele olha.' },
      { id: 'caiar', t: 'Ajudar a caiar o muro de branco', desc: 'Os monges caiam o muro todo dia, para que se veja de longe que ali é trégua. A cal queima as mãos.', teste: { per: 'atletismo', cd: 11 }, ok: { txt: 'Vocês caiam um trecho inteiro, até o muro brilhar. De longe, no campo, uma patrulha vê o branco novo e desvia, sem saber por quê. O monge diz que é para isso.', fx: [{ xp: 15 }, { rep: 'povo', v: 1 }] }, falha: { txt: 'A cal respinga nos olhos e arde por uma hora.', fx: [{ cond: 'cego' }] } },
      { id: 'templo', t: 'Pedir aos monges que cuidem das feridas', acao: 'templo', desc: 'Cura, purificação e os mortos' }
    ],
    musica: 'templo',
    luz: 'dia',
    perigo: 0
  },
  'lug:m2_tregua/interior': {
    n: 'O Dia Sem Guerra',
    substitui: ['pontos'],
    chamada: 'Entrar no Dia Sem Guerra',
    variante: 'taverna',
    txt: {
      desc: 'A hospedaria do mosteiro é um refeitório comprido de mesas brancas, onde se serve pão rosado do Moinho Vermelho e sopa sem carne, e onde a regra é sentar sempre ao lado de alguém do outro exército. Ninguém precisa conversar. Mas ninguém pode trocar de lugar.',
      clima: ['Um soldado de Ferro passa o sal para uma elfa da Seiva sem olhar para ela.', 'Duas fitas de companhias inimigas penduradas no mesmo prego.'],
      sentidos: { cheiro: 'pão rosado e sopa de legume', som: 'colheres e um silêncio educado', luz: 'branca, de cal' },
      gente: 'Feridos, desertores de passagem, monges e, uma vez por ano, os dois exércitos inteiros, sentados lado a lado.'
    },
    pontos: [
      { id: 'lado', t: 'Sentar ao lado de alguém do outro exército', txt: 'Do lado de vocês, um soldado de Ferro de marca no pulso, que come devagar. Depois de um tempo, ele diz, sem levantar os olhos, que a sopa daqui é a melhor da Planície, e que no ano que vem talvez ele esteja do outro lado da mesa, enterrado. Depois pede, educado, que vocês passem o pão.' },
      { id: 'faca', t: 'Perguntar quem não entregou a faca na última trégua', desc: 'No último dia de trégua, alguém entrou armado no claustro. Os monges não dizem quem.', teste: { per: 'intuicao', cd: 15 }, ok: { txt: 'O monge que serve a sopa demora muito para responder. Depois diz que a faca era de cozinha, e que a mão era de alguém que tinha trabalhado no refeitório. Não diz de que lado. Diz que desde então ele mesmo conta as facas da cozinha toda noite, e que nunca falta nenhuma, e que isso o assusta mais.', fx: [{ xp: 30 }] }, falha: { txt: 'O monge serve mais sopa e muda de assunto, para o tempo.' }, uma: 1 },
      { id: 'dormir', t: 'Pedir uma esteira no refeitório', acao: 'estalagem', desc: 'Descanso longo seguro' }
    ],
    musica: 'taverna',
    luz: 'dia',
    perigo: 0
  },
  'lug:m2_tregua/alto': {
    n: 'O Sino Branco',
    chamada: 'Subir ao sino branco',
    variante: 'campanario',
    txt: {
      desc: 'A torre do mosteiro é baixa e caiada, com um sino de bronze pintado de branco que só toca duas vezes por ano: no começo e no fim do dia da trégua. Lá de cima, o campo vermelho se estende para todos os lados, e as duas linhas de fogueiras dos exércitos ficam à mesma distância do mosteiro, como se alguém tivesse medido.',
      clima: ['O sino branco, parado, guarda o frio da noite.', 'As duas linhas de fogueiras brilham, uma de cada lado, iguais.'],
      sentidos: { cheiro: 'cal e vento', som: 'o silêncio do sino', luz: 'larga, de campo' },
      gente: 'Um monge sineiro que sobe todo dia para limpar o sino que não toca.'
    },
    pontos: [
      { id: 'medir', t: 'Medir a distância até as duas linhas', desc: 'Do alto da torre, as fogueiras dos dois exércitos parecem estar à mesma distância do mosteiro.', teste: { per: 'percepcao', cd: 14 }, ok: { txt: 'Não estão. A linha de Ferro está duzentos passos mais perto do que estava no ano passado, pelas marcas que o sineiro risca na parede da torre. A trégua está sendo empurrada, devagar, sem batalha.', fx: [{ xp: 25 }] }, falha: { txt: 'Iguais. Exatamente iguais. O sineiro, atrás de vocês, não diz nada.' }, uma: 1 },
      { id: 'tocar', t: 'Tocar o sino branco fora do dia da trégua', desc: 'O sino branco só toca no começo e no fim da trégua. Tocar fora do dia é chamar os dois exércitos para parar.', teste: { per: 'atletismo', cd: 13 }, ok: { txt: 'O sino toca, e o som atravessa o campo inteiro. Nas duas linhas, as fogueiras param de se mexer. Por uma hora, ninguém ataca, porque ninguém sabe se é trégua. Depois, recomeçam. Mas foi uma hora.', fx: [{ xp: 40 }, { rep: 'vida', v: -1 }] }, falha: { txt: 'O badalo é pesado demais e o sineiro segura o braço de vocês, com uma força que não parece de monge.' }, uma: 1 }
    ],
    musica: 'alto',
    luz: 'dia',
    perigo: 0
  },
  'lug:m2_tregua/subsolo': {
    n: 'O Ossuário dos Dois Lados',
    substitui: ['pontos'],
    chamada: 'Descer ao ossuário do mosteiro',
    variante: 'cripta',
    txt: {
      desc: 'Debaixo do claustro, os ossos dos que foram enterrados no dia da trégua e não levantaram, porque foram enterrados direito, com a dispensa. Os de Ferro de um lado, os da Seiva do outro, e um corredor no meio. Com os anos, os ossos foram escorregando para o corredor, e hoje se misturam ali, sem lado nenhum.',
      clima: ['Um crânio rola devagar para o corredor do meio.', 'Uma fita de Ferro e uma da Seiva amarradas uma na outra, num osso só.'],
      sentidos: { cheiro: 'cal e osso seco', som: 'nenhum, e é por isso que os monges descem aqui para rezar', luz: 'de vela de sebo' },
      gente: 'Um monge que desce todo dia para varrer o corredor do meio e que nunca separa os ossos que se misturaram.'
    },
    pontos: [
      { id: 'meio', t: 'Varrer o corredor do meio com o monge', txt: 'Ele varre com cuidado, sem separar nada, empurrando a poeira para os cantos e deixando os ossos onde estão. Diz que no começo os monges separavam, e que um dia pararam, porque perceberam que os ossos voltavam para o meio sozinhos, toda noite.' },
      { id: 'rezar', t: 'Rezar pelos dois lados ao mesmo tempo', desc: 'O ossuário é o único lugar da Planície onde se reza por todos os mortos de uma vez, sem dizer de que lado.', teste: { per: 'religiao', cd: 13 }, ok: { txt: 'Vocês rezam em nome de Dharu, o Primeiro que Morreu, que pesa os atos sem perguntar a bandeira. No meio da reza, os ossos do corredor param de escorregar. O monge chora e diz que fazia anos.', fx: [{ xp: 25 }, { cond: 'abencoado' }] }, falha: { txt: 'As palavras saem com o nome de um deus de um lado só, e um osso do outro lado rola, ofendido.' }, uma: 1 }
    ],
    encontros: [{ p: 1, g: [['inquieto', 3]] }],
    musica: 'luto',
    luz: 'penumbra',
    perigo: 0
  },

  /* =====================================================================
     MOINHO VERMELHO
     ===================================================================== */
  'lug:m2_moinho_vermelho': {
    n: 'Moinho Vermelho',
    txt: {
      desc: 'Um moinho de água num riacho que corre grosso e escuro desde que a guerra começou. A roda gira devagar, pesada, pingando vermelho, e a farinha que sai das pedras tem um tom de rosa que nenhuma peneira tira. O moleiro velho, branco de farinha da cabeça aos pés, faz pão para os dois lados e não pergunta de que lado é quem paga.',
      clima: ['A roda para por um instante, como quem toma fôlego, e volta.', 'Farinha rosa voando no ar, como pólen.', 'Uma carroça de requisição de um lado do pátio, outra do outro.'],
      sentidos: { cheiro: 'farinha, água de ferro e madeira molhada', som: 'a roda pesada e as pedras moendo', luz: 'rosada, de farinha no ar' },
      gente: 'O moleiro, ajudantes de passagem, carroceiros de requisição dos dois exércitos e lavadeiras que usam os degraus do riacho.'
    },
    pontos: [
      { id: 'roda', t: 'Empurrar a roda quando ela emperra', desc: 'A roda do moinho emperra quando o riacho vermelho fica grosso demais. O moleiro empurra sozinho, há anos.', teste: { per: 'atletismo', cd: 13 }, ok: { txt: 'Vocês empurram junto com o moleiro, os pés na lama vermelha, e a roda volta a girar com um gemido. Ele agradece com um pão rosado inteiro, ainda quente, e diz que é o primeiro que ele dá de graça nesta temporada.', fx: [{ item: 'racao', q: 2 }, { xp: 15 }] }, falha: { txt: 'A roda não cede, e a lama vermelha sobe até os joelhos. O moleiro ri e diz que ela é teimosa como ele.' } },
      { id: 'divisao', t: 'Propor a divisão da farinha entre os dois carroceiros', desc: 'Os dois exércitos mandaram carroças para levar toda a farinha. Cada um jura que a outra metade vai para o inimigo.', teste: { per: 'persuasao', cd: 15 }, ok: { txt: 'Vocês propõem que cada carroça leve metade e que os dois carroceiros comam juntos, no pátio, o primeiro pão da fornada, para provar que não está envenenado. Eles comem, desconfiados, e depois comem mais. A farinha é dividida. O moleiro dá uma piscadela.', fx: [{ xp: 35 }, { rep: 'povo', v: 1 }] }, falha: { txt: 'Os carroceiros olham para vocês como se vocês fossem do outro lado, os dois ao mesmo tempo.' }, uma: 1 }
    ],
    musica: 'explorar',
    luz: 'dia',
    perigo: 0
  },
  'lug:m2_moinho_vermelho/interior': {
    n: 'O Moinho por Dentro',
    substitui: ['pontos'],
    chamada: 'Entrar no moinho',
    variante: 'oficina',
    txt: {
      desc: 'Lá dentro, engrenagens de madeira do tamanho de um homem giram devagar, e a farinha rosa no ar faz a luz parecer neblina de amanhecer. As pedras de moer são velhas, de antes da guerra, e na pedra de baixo, gravada fundo, há uma inscrição que o moleiro não sabe ler e que ninguém nunca pediu para ler.',
      clima: ['As engrenagens rangem no compasso do tambor que ninguém toca.', 'Um rato branco de farinha atravessa uma viga.'],
      sentidos: { cheiro: 'farinha e madeira quente', som: 'engrenagens e o roçar das pedras', luz: 'rosada, de neblina de farinha' },
      gente: 'O moleiro, que trabalha calado e conta os sacos duas vezes, e um ajudante novo a cada temporada.'
    },
    pontos: [
      { id: 'inscricao', t: 'Ler a inscrição da pedra de baixo', desc: 'A pedra de moer de baixo tem uma inscrição antiga, gravada fundo, que gira há gerações sob a farinha.', teste: { per: 'historia', cd: 14 }, ok: { txt: 'É uma oração das escadarias do rio, do tempo da Primavera da Roda: "o trigo e o morto voltam pela mesma estrada". Quem gravou queria que a farinha soubesse. O moleiro escuta vocês lerem e fica muito tempo olhando o pão rosado.', fx: [{ xp: 30 }] }, falha: { txt: 'A farinha cobre as letras de novo antes que vocês terminem.' }, uma: 1 },
      { id: 'sacos', t: 'Ajudar a contar os sacos duas vezes', txt: 'Trinta e quatro na primeira conta. Trinta e cinco na segunda. O moleiro diz que é sempre assim: a segunda conta tem um a mais, e ele nunca descobriu de onde vem. Ele dá o saco a mais para quem pedir primeiro, sem perguntar de que lado é.' }
    ],
    musica: 'interior',
    luz: 'penumbra',
    perigo: 0
  },
  'lug:m2_moinho_vermelho/subsolo': {
    n: 'A Escadaria do Riacho',
    chamada: 'Descer os degraus do riacho',
    variante: 'cisterna',
    txt: {
      desc: 'Ao lado da roda, uma escadaria de pedra desce até o riacho vermelho, larga, gasta, de quando ali se queimavam os mortos e a cinza ia para a água. Por baixo do moinho, entre os pilares da roda, os degraus continuam numa galeria úmida onde a água corre escura e onde se guardavam as flores secas do rito, em nichos que ainda cheiram a pétala.',
      clima: ['Uma pétala seca cai de um nicho e boia na água vermelha.', 'A roda gira por cima, e a galeria inteira vibra.'],
      sentidos: { cheiro: 'pétala seca e água de ferro', som: 'a roda, por cima, enorme', luz: 'vermelha, refletida da água' },
      gente: 'Lavadeiras que batem roupa nos degraus de cima e nunca descem aos de baixo.'
    },
    pontos: [
      { id: 'revirar', t: 'Procurar nos nichos das flores secas', desc: 'Os nichos da galeria guardavam as flores secas que se jogavam no rio com a cinza.', teste: { per: 'investigacao', cd: 13 }, ok: { txt: 'Num nicho do fundo, um maço de flores secas amarrado com fita nova, de ontem. Alguém continua guardando flores aqui, para um rito que ninguém faz há quinhentos anos. Embaixo das flores, três traços de cinza riscados na pedra.', fx: [{ xp: 25 }, { flag: 'amb_vida_cinza_moinho' }] }, falha: { txt: 'As flores se desfazem em pó quando vocês tocam.' }, uma: 1 },
      { id: 'lavadeira', t: 'Perguntar a uma lavadeira por que ninguém desce', txt: 'Ela torce um lençol e diz que lá embaixo a água é de Jalavi, e que Jalavi está de luto, e que quem lava roupa no luto dos outros traz azar para casa. Depois diz que a avó dela descia, e que voltava cantando.' }
    ],
    encontros: [{ p: 1, g: [['afogado', 1]] }, { p: 1, g: [['srd_rato_gigante', 3]] }],
    musica: 'subsolo',
    luz: 'penumbra',
    perigo: 1
  },
  'lug:m2_moinho_vermelho/alto': {
    n: 'O Telhado do Moinho',
    chamada: 'Subir ao telhado do moinho',
    variante: 'telhado',
    txt: {
      desc: 'O telhado do moinho é de telha de barro, rosado de farinha, e dele se vê o riacho vermelho serpenteando até o Mosteiro da Trégua, branco no meio do campo. Ninhos de andorinha debaixo do beiral, as únicas andorinhas da Planície.',
      clima: ['Andorinhas entrando e saindo do beiral.', 'A farinha sobe com o vento e cobre as telhas.'],
      sentidos: { cheiro: 'farinha e vento', som: 'andorinhas', luz: 'rosada' },
      gente: 'Ninguém, a não ser as andorinhas.'
    },
    pontos: [
      { id: 'andorinhas', t: 'Contar as andorinhas do beiral', txt: 'Vinte e três ninhos. O moleiro diz que as andorinhas só fazem ninho em casa onde ninguém mata ninguém, e que é por isso que ele não mata nem os ratos.' },
      { id: 'longe', t: 'Olhar o caminho até o mosteiro branco', desc: 'Do telhado se vê o riacho até o Mosteiro da Trégua.', teste: { per: 'percepcao', cd: 12 }, ok: { txt: 'Uma fila pequena de gente de hábito, saindo do mosteiro e vindo pela margem do riacho até o moinho, devagar: os monges vêm buscar a farinha do pão da trégua. Atrás deles, a distância, alguém que não é monge os segue.', fx: [{ xp: 15 }] }, falha: { txt: 'Campo vermelho e um ponto branco.' } }
    ],
    musica: 'alto',
    luz: 'dia',
    perigo: 0
  },

  /* =====================================================================
     TENDAS DOS SERRADORES
     ===================================================================== */
  'lug:m2_serradores': {
    n: 'Tendas dos Serradores',
    txt: {
      desc: 'O hospital de campanha da guerra eterna: uma cidade de tendas manchadas até a altura do peito, onde cirurgiões dos dois lados trabalham juntos e trocam serras sem perguntar de que lado é a perna. O som que mais se ouve não é o grito: é o da serra, ritmado, como uma lima no ferro. Atrás das tendas há uma vala de braços e pernas, que se mexe à noite.',
      clima: ['Uma serra para, e alguém lá dentro para de gritar.', 'Aprendizes de avental carregando baldes de cal para a vala.', 'Um cirurgião de Ferro empresta a uma cirurgiã élfica a melhor serra dele.'],
      sentidos: { cheiro: 'vinagre, sangue velho e ferro quente', som: 'a serra, ritmada', luz: 'cinzenta, de lona molhada' },
      gente: 'Cirurgiões dos dois exércitos, aprendizes de olhos fundos, feridos em macas lado a lado e um vendedor de raiz-de-viúva na porta.'
    },
    historia: {
      fundacao: 'Na décima temporada, um barbeiro de Durnhal e uma curandeira élfica armaram uma tenda só, porque nenhum dos dois tinha serra boa e cada um tinha metade do que precisava. A tenda cresceu. Os exércitos fingiram não ver, porque os dois precisavam.',
      ferida: 'Os feridos que morrem inteiros levantam no dia seguinte e voltam para a linha, com o soldo. Os que perdem a perna vão para casa sem nada. Muitos imploram para não serem serrados, e os cirurgiões aprenderam a não ouvir.',
      agora: 'As tendas atendem quem chega, de qualquer lado, e cobram de quem pode. A vala de membros fica maior a cada temporada e se mexe mais a cada noite, e os aprendizes vão lá com pás.',
      segredo: 'Contam baixo que alguns cirurgiões vendem os membros da vala a um capelão de Ferro que costura mortos com arame, e que há soldados na linha com braços que não são deles.',
      quem: [
        { n: 'Adda Torvesk', papel: 'mestra-cirurgiã de Durnhal', quer: 'uma temporada inteira sem serrar ninguém que pediu para não ser serrado', teme: 'que a mão dela comece a tremer antes da última perna' },
        { n: 'Nelwen Orvalhada', papel: 'curandeira élfica, a única que fica aqui embaixo de lona', quer: 'entender por que os humanos preferem morrer a perder um pé', teme: 'começar a entender' },
        { n: 'Hanno Pé-de-Lama', papel: 'aprendiz da vala, de dezesseis anos', quer: 'nunca mais ir à vala de noite', teme: 'a mão que agarrou o cabo da pá dele na lua passada' }
      ]
    },
    pontos: [
      { id: 'serrar', t: 'Segurar um ferido enquanto a serra trabalha', desc: 'Os cirurgiões precisam de mãos fortes para segurar os feridos na maca. Pagam com o que têm.', teste: { sv: 'con', cd: 13 }, ok: { txt: 'Vocês seguram até o fim, olhando nos olhos do ferido, e o ferido olha de volta, e não desmaia. A mestra-cirurgiã diz que vocês têm braço para isso, e que isso não é um elogio. Paga com bálsamo.', fx: [{ item: 'pocao' }, { xp: 20 }] }, falha: { txt: 'Vocês aguentam até a metade. Um aprendiz assume, sem dizer nada, e vocês saem da tenda para respirar o vinagre de fora.', fx: [{ cond: 'amedrontado' }] }, uma: 1 },
      { id: 'raiz', t: 'Comprar raiz-de-viúva na porta', txt: 'O vendedor garante que a raiz tira a dor de qualquer coisa, menos de luto, que é para isso que se chama raiz-de-viúva. Vocês provam. Tira a dor, e a vontade de qualquer outra coisa, por uma tarde inteira.', fx: [{ ouro: -1 }, { cura: '1d6' }] },
      { id: 'templo', t: 'Pagar aos cirurgiões para tratar das feridas', acao: 'templo', desc: 'Cura, a preço de guerra' }
    ],
    musica: 'cidade',
    luz: 'dia',
    perigo: 0
  },
  'lug:m2_serradores/interior': {
    n: 'A Maca',
    chamada: 'Entrar na Maca',
    variante: 'taverna',
    txt: {
      desc: 'A estalagem das Tendas é uma tenda comprida de macas velhas viradas em bancos, onde cirurgiões de folga e feridos que já podem andar bebem vinagre com mel e aguardente de trincheira. Ninguém fala de trabalho. Ninguém consegue falar de outra coisa. Num canto, uma pilha de serras quebradas, que ninguém joga fora porque dá azar.',
      clima: ['Um cirurgião adormece com a caneca na mão e as mãos ainda vermelhas.', 'Um ferido sem perna aposta corrida com um sem braço.'],
      sentidos: { cheiro: 'aguardente, vinagre e lona', som: 'risos de exaustão e o chiado de uma serra lá fora', luz: 'de lampião, baixa' },
      gente: 'Cirurgiões, aprendizes e os feridos que vão para casa sem soldo e sem pressa, porque casa é longe e com uma perna só é mais longe.'
    },
    pontos: [
      { id: 'brinde', t: 'Brindar às pernas que foram para casa', txt: 'É o brinde dos Serradores, e a tenda inteira levanta a caneca: às pernas que foram para casa sem o resto, e ao resto que foi para casa sem as pernas, e a todos os que foram para casa. Um ferido de Ferro e um da Seiva batem as canecas tão forte que as duas racham.' },
      { id: 'serras', t: 'Consertar uma serra quebrada da pilha', desc: 'As serras quebradas do canto são de cirurgiões que se foram. Consertar uma é homenagem.', teste: { per: 'atletismo', cd: 12 }, ok: { txt: 'Vocês endireitam a lâmina e afiam os dentes com a pedra de um aprendiz. A mestra-cirurgiã pega a serra, olha a marca do cabo e diz de quem era. Depois a pendura na entrada da tenda, onde todos vão ver.', fx: [{ xp: 20 }] }, falha: { txt: 'A lâmina parte de novo, e a tenda inteira faz o sinal de afastar azar.' }, uma: 1 },
      { id: 'dormir', t: 'Dormir numa maca virada', acao: 'estalagem', desc: 'Descanso longo seguro' }
    ],
    musica: 'taverna',
    luz: 'penumbra',
    perigo: 0
  },
  'lug:m2_serradores/subsolo': {
    n: 'A Vala dos Membros',
    chamada: 'Descer à vala dos membros',
    variante: 'ossuario',
    txt: {
      desc: 'Atrás das tendas, uma vala funda e comprida, coberta de cal e de moscas, cheia de braços, pernas e mãos que foram serrados e não foram para casa. De dia, ela se mexe de leve. À noite, se mexe mais, e os dedos procuram a borda. Os aprendizes descem com pás e cal, e nunca sozinhos.',
      clima: ['Uma mão sobe pela cal e fica parada, aberta.', 'A vala inteira se acomoda, como quem se vira na cama.', 'Uma pá esquecida, de cabo arranhado.'],
      sentidos: { cheiro: 'cal, carne passada e moscas', som: 'um farfalhar de dedos e o zumbido', luz: 'de lampião, de aprendiz' },
      gente: 'Aprendizes com pás, que cantam alto para não ouvir, e um capelão de Ferro que vem às vezes, de noite, com um saco.'
    },
    pontos: [
      { id: 'cal', t: 'Jogar cal com os aprendizes à noite', desc: 'Cal sobre a vala, à noite, para acalmar o que se mexe. Os aprendizes cantam alto para não ouvir.', teste: { sv: 'sab', cd: 13 }, ok: { txt: 'Vocês cantam junto, alto, e jogam a cal, e a vala sossega. Lá pelo fim, o aprendiz mais novo para de cantar e ri, porque pela primeira vez a mão não agarrou a pá dele. Ele diz que agora vai conseguir dormir.', fx: [{ xp: 25 }, { rep: 'povo', v: 1 }] }, falha: { txt: 'Uma mão agarra o tornozelo de alguém do grupo e não solta até três pás de cal.', fx: [{ dano: '1d6', t: 'cont' }] }, uma: 1 },
      { id: 'capelao', t: 'Seguir o capelão de Ferro e o saco dele', desc: 'De noite, um capelão de Ferro vem à vala com um saco e escolhe com cuidado.', teste: { per: 'furtividade', cd: 14 }, ok: { txt: 'Ele escolhe braços fortes, de soldado, e enche o saco, rezando baixo. Depois leva para uma tenda isolada, de onde sai cheiro de arame quente e um murmúrio de oração. Ele costura os mortos da linha com o que acha aqui, para que voltem inteiros. Quem dá o soldo por um braço novo é Ferro.', fx: [{ xp: 30 }] }, falha: { txt: 'O capelão se vira e olha direto para vocês, com olhos pintados de ouro sobre as pálpebras, e sorri, e continua escolhendo.', fx: [{ cond: 'amedrontado' }] }, uma: 1 },
      { id: 'membros', t: 'Enfrentar o que sai da vala', desc: 'Às vezes a vala se levanta de uma vez, e os membros andam juntos, como um bicho.', luta: { inim: [['l_membros', 4]], ok: { txt: 'A vala sossega, e os aprendizes cobrem tudo de cal antes que se junte de novo.', fx: [{ xp: 30 }] } } }
    ],
    encontros: [{ p: 3, g: [['l_membros', 3]] }, { p: 1, g: [['carnical', 2]] }],
    musica: 'masmorra',
    luz: 'trevas',
    perigo: 2
  },

  /* =====================================================================
     MERCADO DOS DESPOJOS
     ===================================================================== */
  'lug:m2_despojos': {
    n: 'Mercado dos Despojos',
    txt: {
      desc: 'Uma várzea inteira de bancas de tábua sobre cavaletes, e tudo o que se vende ali já foi de um morto. Botas em pilhas amarradas pelos cadarços, espadas vendidas a peso numa balança de feira, vidros de dentes separados por tamanho, estandartes dos dois exércitos dobrados como cobertor, a duas peças o par.',
      clima: ['Uma viúva segura uma bota de oficial pelo cano e não solta.', 'Uma balança de feira pesando uma espada e uma mão de prata.', 'Corvos brigando com vendedores por uma mochila.'],
      sentidos: { cheiro: 'couro velho e ensopado de ração', som: 'regateio, balanças e corvos', luz: 'empoeirada, de várzea' },
      gente: 'Viúvas de três alianças em cada mão, desertores magros, recolhedores e os do Ninho, que correm para o campo antes dos corvos e vendem melhor que todo mundo.'
    },
    historia: {
      fundacao: 'O Mercado começou com uma viúva de Durnhal que veio buscar as botas do marido e não achou o marido, e vendeu as botas de outro para pagar a volta. Na volta seguinte, trouxe uma banca.',
      ferida: 'Os mortos da Planície levantam. Às vezes levantam de madrugada, ainda na banca, em cima da pilha do que foi deles, e vêm cobrar a bota.',
      agora: 'Achado de campo é de quem achou, e é a única lei do mercado. A rainha dos despojos, uma viúva de três maridos, marca os preços, decide quem monta banca e cobra o dízimo dela, que é um dente de ouro por semana.',
      segredo: 'Contam baixo que a rainha dos despojos guarda, numa arca debaixo da banca, uma bota de cada morto que voltou para cobrar, e que ela devolve, de noite, uma por uma.',
      quem: [
        { n: 'Mécia Mão-Leve', papel: 'rainha dos despojos, viúva de três maridos', quer: 'morrer antes do quarto', teme: 'reconhecer na balança, um dia, a espada do neto' },
        { n: 'Benno Toco', papel: 'desertor magro que vende calçados', quer: 'juntar o bastante para comprar uma bota que não tenha sido de ninguém', teme: 'o dono da bota que ele está usando' },
        { n: 'Hedwig Mardel', papel: 'viúva de Durnhal, de passagem', quer: 'pôr as botas do marido no nicho dele, já que a linha não devolve o corpo', teme: 'que as botas cheguem ao nicho antes dela' }
      ]
    },
    pontos: [
      { id: 'loja', t: 'Comprar e vender nas bancas dos Despojos', loja: 'm2_despojos', desc: 'Tudo o que já foi de alguém' },
      { id: 'dentes', t: 'Separar dentes por tamanho para uma banca', desc: 'Uma vendedora de dentes paga a quem ajudar a separar os vidros por tamanho. É trabalho de paciência e de estômago.', teste: { per: 'investigacao', cd: 12 }, ok: { txt: 'Molares de um lado, caninos do outro, os de ouro num vidro à parte. Num dos vidros, vocês acham um dente de leite com um furo, de cordão, desses que as mães penduram no pescoço dos filhos. A vendedora pega o dente da mão de vocês, devagar, e guarda no próprio bolso, e paga em dobro.', fx: [{ ouro: 3 }, { xp: 15 }] }, falha: { txt: 'Os dentes se misturam de novo, e a vendedora diz que vocês têm dedos de padre.' }, uma: 1 },
      { id: 'bota', t: 'Devolver uma bota a quem veio cobrar', txt: 'De madrugada, um morto de farda para diante de uma banca e olha para a pilha de botas. Não fala. O vendedor vira o rosto. Vocês acham, na pilha, a bota com a marca certa do pé dele, e entregam. Ele calça, devagar, e vai embora mancando menos, e a banca inteira respira.', fx: [{ xp: 20 }, { rep: 'povo', v: 1 }] }
    ],
    musica: 'cidade',
    luz: 'dia',
    perigo: 0
  },
  'lug:m2_despojos/interior': {
    n: 'O Bolso do Morto',
    chamada: 'Entrar no Bolso do Morto',
    variante: 'taverna',
    txt: {
      desc: 'A taverna do Mercado é uma carroça de guerra sem rodas, virada de lado, com uma lona estendida e mesas feitas de escudo. Os copos são capacetes pequenos, as cadeiras são selas, e o dono serve ensopado de ração em elmos virados. Na viga da carroça, pendurados por um cordão, os primeiros dentes de leite dos filhos dos fregueses, que ninguém vende.',
      clima: ['Um freguês bebe de um capacete com um furo de flecha e tapa o furo com o dedo.', 'Os dentes de leite da viga balançam quando alguém ri.'],
      sentidos: { cheiro: 'ensopado de ração e couro de sela', som: 'risos, regateio e moedas de três impérios', luz: 'de lampião, alaranjada' },
      gente: 'Vendedores do mercado depois do expediente, viúvas que não querem voltar para casa e desertores que pagam com notícia.'
    },
    pontos: [
      { id: 'comer', t: 'Comer o ensopado servido no elmo', txt: 'É grosso, quente e gorduroso, feito com as rações tiradas das mochilas dos mortos de três exércitos, e tem gosto de três cozinhas diferentes. O dono diz que é o único prato da Planície que tem o mesmo gosto para os dois lados.', fx: [{ ouro: -0.2 }, { cura: '1d4' }] },
      { id: 'viga', t: 'Perguntar pelos dentes de leite da viga', desc: 'Na viga da carroça, pendurados num cordão, há dentes de leite. É a única coisa no Mercado que não está à venda.', teste: { per: 'persuasao', cd: 12 }, ok: { txt: 'O dono conta que cada mãe do Mercado arranca o primeiro dente de leite do filho e pendura ali, para que pelo menos um pedaço de cada um nunca seja vendido. Ele diz o nome do dono de cada dente, sem errar. Todos os donos estão vivos. Ele faz questão de dizer isso.', fx: [{ xp: 20 }] }, falha: { txt: 'O dono fecha a cara e diz que aquilo não se pergunta.' }, uma: 1 },
      { id: 'rumores', t: 'Pagar uma notícia com outra', acao: 'rumores', desc: 'O que se fala aqui' },
      { id: 'dormir', t: 'Dormir debaixo da carroça', acao: 'estalagem', desc: 'Descanso longo seguro' }
    ],
    musica: 'taverna',
    luz: 'penumbra',
    perigo: 0
  },
  'lug:m2_despojos/alto': {
    n: 'O Morro dos Corvos Grandes',
    chamada: 'Subir no morro dos corvos',
    variante: 'torre',
    txt: {
      desc: 'Ao lado do mercado, um morro baixo onde os corvos grandes pousam para esperar, e de onde os vendedores olham o campo para ver onde os corvos vão descer, porque onde os corvos descem há o que colher. No topo, um poste com um sino de vaca, que se toca quando os corvos levantam voo todos juntos.',
      clima: ['Cem corvos levantam de uma vez, e o sino de vaca toca.', 'Um corvo grande olha os vendedores lá embaixo como quem olha concorrentes.'],
      sentidos: { cheiro: 'pena e terra seca', som: 'corvos e o sino de vaca', luz: 'aberta, de várzea' },
      gente: 'Uma vendedora velha que mora no morro e toca o sino.'
    },
    pontos: [
      { id: 'sino', t: 'Tocar o sino quando os corvos levantarem', desc: 'Quando os corvos grandes levantam voo todos juntos, há mortos novos no campo, e o sino avisa o mercado.', teste: { per: 'percepcao', cd: 12 }, ok: { txt: 'Vocês veem os corvos se arrumarem antes de levantar, e tocam o sino um instante antes. O mercado inteiro corre para o campo, e a vendedora velha diz que nunca ninguém tinha tocado antes dos corvos. Ela divide com vocês o que os vendedores trazem.', fx: [{ ouro: 4 }] }, falha: { txt: 'Vocês tocam cedo demais. O mercado corre para o campo e não acha nada, e volta resmungando.' } },
      { id: 'longe', t: 'Olhar para onde os corvos não descem', txt: 'Há um trecho do campo, ao sul, onde nenhum corvo desce, nem quando há mortos. A vendedora velha diz que é o caminho para o forte de madeira onde moram os do Ninho, e que os corvos sabem que ali quem colhe primeiro são eles.' }
    ],
    musica: 'alto',
    luz: 'dia',
    perigo: 0
  },
  'lug:m2_despojos/subsolo': {
    n: 'A Arca Debaixo da Banca',
    substitui: ['pontos'],
    chamada: 'Descer ao porão da banca da rainha',
    variante: 'porao',
    txt: {
      desc: 'Debaixo da banca da rainha dos despojos, um buraco de terra coberto com tábuas, onde ela guarda a arca. A arca é grande, de oficial, com fecho de ferro, e dentro dela há botas: uma de cada par, de cada morto que voltou para cobrar. Cada bota tem uma fita com um nome, e algumas fitas estão riscadas.',
      clima: ['Uma bota da arca está úmida de orvalho, como se tivesse andado.', 'Um nome riscado numa fita, ainda com o carvão fresco.'],
      sentidos: { cheiro: 'couro e terra', som: 'nada, e de repente um passo', luz: 'só a que vocês trouxerem' },
      gente: 'Só a rainha desce aqui, de noite, e sobe com uma bota na mão.'
    },
    pontos: [
      { id: 'arca', t: 'Abrir a arca da rainha', desc: 'A arca tem fecho de ferro, e a rainha dos despojos não gosta de visita.', teste: { per: 'prestidigitacao', cd: 15 }, ok: { txt: 'Dentro, quarenta e duas botas, de pé esquerdo, cada uma com uma fita. As riscadas já foram devolvidas. Na tampa da arca, por dentro, em letra de mulher que aprendeu a escrever tarde: "eu tiro do morto, eu devolvo ao morto". Vocês fecham a arca e não levam nada.', fx: [{ xp: 30 }] }, falha: { txt: 'O fecho range alto, e lá em cima uma voz de mulher pergunta, calma, quem está aí embaixo.', fx: [{ rep: 'povo', v: -1 }] }, uma: 1 },
      { id: 'devolver', t: 'Levar uma bota da arca ao campo, de noite', txt: 'Vocês escolhem uma fita sem risco, levam a bota ao campo de madrugada e a deixam em pé, sozinha, perto das espadas. De manhã ela não está mais lá. A rainha, quando sabe, não diz nada; só risca a fita, devagar, e serve a vocês um ensopado sem cobrar.' }
    ],
    musica: 'subsolo',
    luz: 'trevas',
    perigo: 0
  },

  /* =====================================================================
     MESA DOS ALISTADOS
     ===================================================================== */
  'lug:m2_recrutamento': {
    n: 'Mesa dos Alistados',
    txt: {
      desc: 'No meio do campo vermelho, debaixo de um toldo remendado com estandartes velhos, uma mesa de tábuas de vinte passos. De um lado, um sargento de Ferro de marca à vista; do outro, um mordomo da Seiva de luvas verdes. Cada um tem a sua fila, o seu escrivão e a sua bolsa de soldo adiantado. E há uma terceira fila, que não anda: mortos de farda, esperando a vez.',
      clima: ['Um rapaz troca de fila no meio do caminho, porque o soldo do outro lado subiu.', 'A terceira fila não se mexe, e ninguém olha para ela.', 'O toldo bate com o vento e mostra um brasão de cada lado.'],
      sentidos: { cheiro: 'tinta, suor e terra vermelha', som: 'penas arranhando e nomes chamados', luz: 'listrada, de toldo remendado' },
      gente: 'Rapazes, velhos, desertores do ano passado que voltaram pelo outro lado, escrivães dos dois exércitos e os mortos da semana, por costume.'
    },
    pontos: [
      { id: 'terceira', t: 'Entrar na terceira fila, a dos mortos', desc: 'A terceira fila é dos mortos da semana, que vêm por costume e esperam ser anotados de novo.', teste: { sv: 'sab', cd: 13 }, ok: { txt: 'Vocês ficam na fila, entre um morto de Ferro e um da Seiva, e esperam. Quando chega a vez, o escrivão de Ferro levanta os olhos pela primeira vez no dia, vê vocês, e ri, e anota o nome de vocês na coluna dos vivos, com uma nota: "veio pela fila errada". Os mortos da fila parecem achar graça.', fx: [{ xp: 25 }] }, falha: { txt: 'Os mortos da fila se viram para vocês ao mesmo tempo, educados, e esperam que vocês saiam. Vocês saem.', fx: [{ cond: 'amedrontado' }] }, uma: 1 },
      { id: 'divida', t: 'Pagar a dívida de quem está para se alistar', desc: 'Nas filas há quem venha se alistar só pelo soldo adiantado, para pagar uma dívida escrita num papel.', teste: { per: 'intuicao', cd: 12 }, ok: { txt: 'Vocês acham um homem com o papel da dívida da mãe dobrado na mão, e pagam a dívida ali mesmo, ao credor, que esperava na sombra do toldo. O homem sai da fila sem acreditar. O sargento de Ferro olha feio: um a menos na temporada.', fx: [{ ouro: -4 }, { xp: 30 }, { rep: 'povo', v: 1 }] }, falha: { txt: 'O homem que vocês escolhem não tem dívida nenhuma: quer ir. Ele ri e assina.' }, uma: 1 },
      { id: 'quadro', t: 'Ler os contratos pregados no poste', acao: 'quadro', desc: 'Contratos dos dois lados' }
    ],
    musica: 'explorar',
    luz: 'dia',
    perigo: 0
  },
  'lug:m2_recrutamento/interior': {
    n: 'A Tenda dos Escrivães',
    substitui: ['pontos'],
    chamada: 'Entrar na tenda dos escrivães',
    variante: 'biblioteca',
    txt: {
      desc: 'Atrás da mesa, uma tenda onde os escrivães dos dois exércitos guardam os livros de alistamento, um ao lado do outro, na mesma estante, porque é a mesma tenda. Os livros mais antigos estão no fundo, inchados de chuva; em muitos, o mesmo nome aparece nas duas colunas, a dos vivos e a dos mortos, e às vezes nos livros dos dois lados.',
      clima: ['Um escrivão de Ferro empresta tinta a um escrivão da Seiva.', 'Uma página de quatro gerações atrás se descola sozinha.'],
      sentidos: { cheiro: 'papel úmido e tinta', som: 'penas e chuva no toldo', luz: 'de lampião, amarela' },
      gente: 'Escrivães dos dois lados, que se conhecem há décadas e se chamam pelo primeiro nome.'
    },
    pontos: [
      { id: 'nome', t: 'Procurar um nome nos livros velhos', desc: 'Nos livros de alistamento de quatro gerações estão todos os que lutaram, de um lado e do outro.', teste: { per: 'investigacao', cd: 14 }, ok: { txt: 'No primeiro livro, primeira página, primeira linha, de Ferro: um nome, uma data e uma nota, "primeiro a cair, primeiro a levantar". Na coluna dos mortos, o mesmo nome, e ao lado, em letra mais nova, de outro escrivão, de outra geração: "ainda de pé, na colina, esperando ordem". Ninguém riscou.', fx: [{ xp: 30 }] }, falha: { txt: 'Os nomes se repetem tanto que parecem um nome só.' }, uma: 1 },
      { id: 'tinta', t: 'Ouvir os dois escrivães conversarem', txt: 'Eles conversam sobre os netos, o preço do papel e um terceiro escrivão que morreu no inverno e que os dois choraram juntos. Quando um capitão entra, eles param de conversar e se chamam de senhor, e quando o capitão sai, voltam aos netos.' }
    ],
    musica: 'interior',
    luz: 'penumbra',
    perigo: 0
  },
  'lug:m2_recrutamento/alto': {
    n: 'O Toldo dos Estandartes',
    chamada: 'Subir no toldo de estandartes',
    variante: 'telhado',
    txt: {
      desc: 'O toldo da Mesa dos Alistados é feito de estandartes velhos costurados, de todas as companhias e dos dois exércitos, esticado sobre postes de lança. Lá em cima, deitado sobre a lona, cada remendo é uma bandeira, e o toldo inteiro é a história da guerra contada em pano, com buracos de flecha em todos os períodos.',
      clima: ['O vento faz o toldo inteiro respirar.', 'Um estandarte ainda tem sangue seco de quatro gerações.'],
      sentidos: { cheiro: 'pano velho e poeira', som: 'o toldo estalando e, embaixo, nomes', luz: 'de céu aberto, sobre pano colorido' },
      gente: 'Ninguém. Só um costureiro, de vez em quando, que sobe para remendar com uma bandeira nova.'
    },
    pontos: [
      { id: 'remendos', t: 'Contar os remendos do toldo', txt: 'Trezentos e um estandartes costurados. No centro, o mais velho, desbotado até ficar cinza, com um brasão que não é de Ferro nem da Seiva: uma roda de oito raios com uma espada no meio, a mesma que aparece no fundo dos portões do Forte Trocado. O costureiro diz que esse foi o primeiro estandarte da guerra, e que ninguém sabe de quem era.' },
      { id: 'costurar', t: 'Costurar um remendo novo no toldo', desc: 'O toldo tem um buraco novo, de flecha. O costureiro dá a agulha a quem quiser.', teste: { per: 'prestidigitacao', cd: 12 }, ok: { txt: 'Vocês remendam o buraco com um pedaço de pano qualquer, de cor nenhuma, sem brasão. O costureiro aprova: diz que é o primeiro remendo do toldo que não é de ninguém.', fx: [{ xp: 15 }] }, falha: { txt: 'A agulha entra no dedo, e o remendo sai torto.', fx: [{ dano: '1', t: 'perf' }] }, uma: 1 }
    ],
    musica: 'alto',
    luz: 'dia',
    perigo: 0
  },

  /* =====================================================================
     BOSQUE PARTIDO
     ===================================================================== */
  'lug:m2_bosque_partido': {
    n: 'Bosque Partido',
    txt: {
      desc: 'A borda da floresta élfica, onde as árvores foram queimadas pela metade em todas as gerações da guerra. Os troncos são pretos do lado da Planície e verdes do lado de Aelvarin, como se um machado tivesse cortado as cores. No alto do lado verde, arqueiros da Seiva não se mexem; do lado preto, há trincheiras de Ferro. Entre os dois, uma faixa de cinza de quarenta passos onde nada cresce e tudo apodrece.',
      clima: ['Um tronco meio preto, meio verde, solta uma folha do lado verde.', 'Na faixa de cinza, um pé de bota, sem dono.', 'Um arqueiro da Seiva, lá no alto, muda o peso de perna.'],
      sentidos: { cheiro: 'cinza velha e flor, ao mesmo tempo', som: 'silêncio de mira, dos dois lados', luz: 'verde de um lado, cinza do outro' },
      gente: 'Arqueiros da Seiva no lado verde, besteiros de Ferro no lado preto e, às vezes, alguém caído na faixa, chamando por ajuda para o seu lado.'
    },
    pontos: [
      { id: 'faixa', t: 'Entrar na faixa de cinza', desc: 'Quem entra na faixa de cinza vira alvo dos dois lados. Os dois lados juram que só atiram em quem é do outro.', teste: { per: 'furtividade', cd: 16 }, ok: { txt: 'Vocês atravessam rente ao chão, cobertos de cinza, invisíveis dos dois lados. No meio da faixa, a cinza é morna, e por baixo dela há terra preta que nunca esfriou desde a primeira geração. Vocês chegam do outro lado sem que ninguém atire, e os dois lados ficam se olhando, desconfiados um do outro.', fx: [{ xp: 40 }] }, falha: { txt: 'Uma flecha de um lado, um virote do outro, e os dois erram por um palmo, e os dois lados se acusam de ter atirado primeiro.', fx: [{ dano: '1d8', t: 'perf' }] }, uma: 1 },
      { id: 'tronco', t: 'Encostar a mão no lado verde e no lado preto do mesmo tronco', txt: 'O lado verde é morno e bate devagar, como toda árvore de Aelvarin. O lado preto é frio e não bate. Mas, no meio, onde as cores se encontram, a casca está cicatrizando, devagar, de um lado para o outro, como uma ferida que fecha. Leva uma geração inteira. A guerra queima de novo antes.' },
      { id: 'grito', t: 'Gritar uma trégua para os dois lados', desc: 'Às vezes alguém cai na faixa e chama por ajuda. Nenhum lado vai buscar.', teste: { per: 'intimidacao', cd: 15 }, ok: { txt: 'Vocês gritam que vão buscar os caídos dos dois lados, e que quem atirar vai atirar num desarmado diante dos deuses de todos. Silêncio. Ninguém atira. Vocês trazem um de Ferro e um da Seiva, e entregam cada um ao seu lado, e os dois lados aceitam sem agradecer.', fx: [{ xp: 45 }, { rep: 'povo', v: 2 }] }, falha: { txt: 'O grito ecoa, e a resposta dos dois lados é a mesma: um virote e uma flecha, cravados aos pés de vocês, de aviso.' }, uma: 1 }
    ],
    musica: 'explorar',
    luz: 'dia',
    perigo: 1,
    encontros: [{ p: 2, g: [['juramentado', 1], ['srd_batedor', 2]], se: { semFlag: 'imp_ferro_morto' } }, { p: 2, g: [['driade', 2]] }, { p: 1, g: [['carnical', 3]] }]
  },
  'lug:m2_bosque_partido/alto': {
    n: 'O Lado Verde',
    chamada: 'Subir nas copas do lado verde',
    variante: 'torre',
    txt: {
      desc: 'Nas copas do lado verde, os arqueiros da Seiva têm plataformas de galho trançado, de onde vigiam a faixa de cinza há gerações, sem pressa, porque os elfos não têm pressa. Daqui de cima a Planície é uma mancha vermelha e preta até o horizonte, e Aelvarin, atrás, é um mar dourado. Os arqueiros não dormem: descansam um olho de cada vez.',
      clima: ['Um arqueiro élfico pisca um olho, depois o outro.', 'Uma flecha preparada há três anos, na mesma corda.'],
      sentidos: { cheiro: 'folha viva e cinza de longe', som: 'vento nas copas e nenhuma palavra', luz: 'dourada, de copa' },
      gente: 'Arqueiros élficos, imóveis, que acham os humanos lá embaixo muito apressados para morrer.'
    },
    pontos: [
      { id: 'arqueiro', t: 'Conversar com um arqueiro élfico', desc: 'Um arqueiro da Seiva vigia a faixa de cinza há duzentos anos, da mesma plataforma.', teste: { per: 'persuasao', cd: 14 }, ok: { txt: 'Ele responde sem tirar os olhos da faixa. Diz que viu o bisavô do comandante de Ferro de hoje cavar a primeira trincheira do lado preto, e que gostava dele, e que o matou. Diz que vai matar também o neto, se for preciso, e que vai gostar dele também.', fx: [{ xp: 25 }] }, falha: { txt: 'O arqueiro não responde. Depois de uma hora, diz só que humanos falam muito perto de quem está mirando.' }, uma: 1 },
      { id: 'flecha', t: 'Tirar a flecha da corda do arqueiro que dorme', desc: 'Um arqueiro dorme de olhos abertos, com uma flecha na corda há três anos, apontada para o lado preto.', teste: { per: 'prestidigitacao', cd: 17 }, ok: { txt: 'A flecha sai da corda sem que ele acorde. Quando ele acordar, vai ter de escolher de novo em quem atirar, e vai demorar mais uns três anos. Os elfos não têm pressa.', fx: [{ xp: 40 }, { rep: 'vida', v: -1 }] }, falha: { txt: 'Os olhos abertos dele se mexem, e se fixam em vocês, e a mão aperta a corda.', fx: [{ rep: 'vida', v: -1 }] }, uma: 1 }
    ],
    musica: 'alto',
    luz: 'dia',
    perigo: 0
  },
  'lug:m2_bosque_partido/subsolo': {
    n: 'As Raízes Queimadas',
    chamada: 'Descer entre as raízes queimadas',
    variante: 'raizes',
    txt: {
      desc: 'Debaixo da faixa de cinza, as raízes das árvores partidas se encontram: as do lado verde, vivas e mornas, e as do lado preto, carvão. Onde se tocam, a terra é quente e as raízes vivas tentam crescer por dentro das mortas, e falham, e tentam de novo. O calor vem de baixo, de uma brasa que nunca apagou desde a primeira geração.',
      clima: ['Uma raiz viva se enrola numa de carvão e estala.', 'Um fio de fumaça sobe de uma fresta, e a terra cobre de novo.'],
      sentidos: { cheiro: 'carvão e seiva fervendo', som: 'estalos, como de lenha', luz: 'um brilho vermelho, fraco, nas frestas' },
      gente: 'Ninguém. Às vezes um sapador de Ferro, cavando túnel para o lado verde, e às vezes uma raiz que acha o túnel antes.'
    },
    pontos: [
      { id: 'brasa', t: 'Achar a brasa que nunca apagou', desc: 'Em algum lugar debaixo da faixa há uma brasa acesa desde a primeira geração da guerra.', teste: { per: 'sobrevivencia', cd: 15 }, ok: { txt: 'No fundo, entre raízes de carvão, um nó de madeira que brilha vermelho e não se consome. É fogo, de verdade, vivo, debaixo de Aelvarin, aceso há quatro gerações. Os Ascetas da Cinza dariam qualquer coisa por ele. Os elfos dariam qualquer coisa para que ninguém soubesse.', fx: [{ xp: 40 }, { flag: 'amb_vida_brasa' }] }, falha: { txt: 'O calor aumenta, e uma raiz de carvão cede sob os pés, e as botas fumegam.', fx: [{ dano: '1d8', t: 'fogo' }] }, uma: 1 },
      { id: 'sapador', t: 'Ajudar um sapador de Ferro preso por uma raiz', desc: 'Um sapador de Ferro cavava um túnel para o lado verde, e uma raiz viva achou o túnel primeiro.', teste: { per: 'atletismo', cd: 14 }, ok: { txt: 'Vocês soltam a perna dele da raiz antes que ela beba demais. Ele agradece, e diz, rindo de nervoso, que o túnel não ia dar em lugar nenhum mesmo, porque as raízes do lado verde fecham qualquer túnel em três noites, e que ele já cavou quarenta.', fx: [{ xp: 25 }] }, falha: { txt: 'A raiz aperta, e o sapador fica, e pede que vocês avisem a companhia dele.', fx: [{ trevas: 1 }] }, uma: 1 }
    ],
    encontros: [{ p: 2, g: [['brasa_viva', 2]] }, { p: 1, g: [['arvore_desperta', 1]] }],
    musica: 'subsolo',
    luz: 'penumbra',
    perigo: 2
  },
  'lug:m2_bosque_partido/ceu': {
    n: 'O Céu das Duas Cores',
    chamada: 'Olhar o céu do bosque partido',
    variante: 'aereo',
    txt: {
      desc: 'Sobre o Bosque Partido o céu também se divide: do lado de Aelvarin, a copa do mundo filtra a luz e o céu é verde; do lado da Planície, a fumaça das gerações deixou uma mancha parda que nunca sai, e o céu é cor de ferrugem. Na linha do meio, sobre a faixa de cinza, há uma faixa de céu limpo, azul, como uma costura.',
      clima: ['Um pássaro voa exatamente pela costura azul.', 'A fumaça de uma fogueira de Ferro sobe e para, ao chegar na linha.'],
      sentidos: { cheiro: 'cinza e flor', som: 'pássaros de um lado, corvos do outro', luz: 'verde, azul e ferrugem' }
    },
    pontos: [
      { id: 'costura', t: 'Olhar a costura de céu limpo sobre a faixa', txt: 'A faixa azul é exata: quarenta passos de largura, como a faixa de cinza embaixo. É o único céu limpo da Planície, e fica justamente onde ninguém pode ficar. Um besteiro de Ferro diz que é o céu de ninguém, e que é o mais bonito que ele já viu.' },
      { id: 'passaro', t: 'Seguir o voo do pássaro pela costura', desc: 'Um pássaro voa sempre pela faixa azul, sem cruzar para nenhum dos lados.', teste: { per: 'percepcao', cd: 13 }, ok: { txt: 'O pássaro voa para o sul, pela costura, até onde ela some no horizonte, e lá desce. Lá onde o pássaro desce, alguém acende de noite uma luz pequena, que não é de nenhum dos dois exércitos.', fx: [{ xp: 15 }] }, falha: { txt: 'O pássaro some na fumaça.' } }
    ],
    musica: 'ceu',
    luz: 'dia',
    perigo: 0
  },

  /* =====================================================================
     VILA DAS MÃES DE LANÇA
     ===================================================================== */
  'lug:m2_maes_lanca': {
    n: 'Vila das Mães de Lança',
    txt: {
      desc: 'Uma aldeia de casas baixas de taipa vermelha, onde não se vê um homem entre os quinze e os cinquenta anos: foram todos para a linha. Em cada porta, um lenço branco num prego, lavado e passado, pronto para a manhã. Toda manhã as mães saem com os lenços para a beira do campo, procurando entre os mortos que voltam para a linha os rostos dos filhos, e chamam pelo nome.',
      clima: ['Um lenço branco é lavado, passado e pendurado de novo.', 'Uma mulher dobra um lenço em quatro, desdobra, dobra.', 'De manhã, a aldeia inteira caminha junta, em silêncio, para o campo.'],
      sentidos: { cheiro: 'sabão, taipa molhada e pão', som: 'tecelagem, galinhas e, de madrugada, nomes chamados', luz: 'vermelha, de taipa ao sol' },
      gente: 'Mulheres, velhos e meninos, que fazem todo o trabalho da aldeia e sabem de cor o nome de todos os que estão na linha.'
    },
    historia: {
      fundacao: 'A aldeia era uma aldeia de tecelões, antes. Quando a guerra começou, os homens foram primeiro como carroceiros, depois como soldados. As mulheres teceram os lenços brancos das primeiras viúvas, e depois os próprios.',
      ferida: 'Os mortos da Planície levantam e voltam para a linha, e os da aldeia também. As mães os veem passar, de farda, toda manhã, na terceira fila, na quinta, e chamam, e eles não viram o rosto.',
      agora: 'Toda manhã, a beira do campo. Quando uma mãe acha o filho na fila, chama pelo nome, e quase nunca adianta. Quando adianta, ele vira a cabeça, e ela o leva para casa pela mão, e ele não levanta mais, porque teve a dispensa.',
      segredo: 'Contam baixo que a dispensa não precisa ser dita por um capitão nem por um par: precisa ser dita por alguém que o morto escute, e que é por isso que as mães chamam pelo nome de casa, o de quando eram pequenos, e não pelo nome de soldado.',
      quem: [
        { n: 'Guiomar Estaca', papel: 'mãe que achou o filho ontem, na terceira fila', quer: 'que o Afonso vire a cabeça uma vez só', teme: 'parar de chamar' },
        { n: 'Sancha Vey', papel: 'a mais velha das mães, que já levou três para casa', quer: 'ensinar às outras o jeito de chamar', teme: 'esquecer o jeito, agora que não tem mais ninguém na linha' },
        { n: 'Gys Lança-Curta', papel: 'velho de setenta anos, o único homem que voltou da linha vivo e inteiro', quer: 'ser perdoado por ter voltado', teme: 'ser chamado pelo nome, de manhã, por alguém que se enganou' }
      ]
    },
    pontos: [
      { id: 'lenco', t: 'Lavar e passar um lenço branco com as mães', txt: 'O lenço é lavado com sabão de cinza, passado com pedra quente e dobrado em quatro. As mães ensinam sem falar. No fim, uma delas pendura o lenço que vocês passaram no prego da própria porta, e diz que amanhã vai levar esse, porque está mais branco.' },
      { id: 'chamar', t: 'Aprender com a mais velha o jeito de chamar', desc: 'A mãe mais velha da vila diz que há um jeito de chamar que faz os mortos da fila virarem a cabeça.', teste: { per: 'intuicao', cd: 14 }, ok: { txt: 'Não é a voz, diz ela: é o nome. Não o nome de soldado, nem o de batismo: o nome de casa, aquele que só a mãe usava, o apelido bobo. E nunca gritar. Dizer como se diz na porta, à tardinha, para chamar para a janta. Vocês aprendem. Vocês não sabem para quem vão usar.', fx: [{ xp: 30 }, { flag: 'amb_vida_chamar' }] }, falha: { txt: 'Ela explica, e vocês não entendem, e ela diz que é porque vocês nunca chamaram ninguém para a janta.' }, uma: 1 },
      { id: 'carta', t: 'Entregar a carta achada no ossuário do campo', se: { flag: 'amb_vida_carta_lanca' }, mostrar: 'Falta uma carta para entregar', txt: 'A carta diz "na terceira fila, com a lança torta, se você me procurar". A mulher que a recebe não chora. Dobra a carta junto com o lenço, em quatro, e diz que amanhã vai procurar na terceira fila, e que agora sabe que ele queria ser procurado.', fx: [{ xp: 40 }, { rep: 'povo', v: 2 }] }
    ],
    musica: 'cidade',
    luz: 'dia',
    perigo: 0
  },
  'lug:m2_maes_lanca/interior': {
    n: 'O Lenço Branco',
    chamada: 'Entrar no Lenço Branco',
    variante: 'taverna',
    txt: {
      desc: 'A taverna da vila é a casa de tecelagem antiga, com os teares encostados na parede e as mesas no meio, onde as mães se juntam à noite para fiar, beber vinho barato e dizer em voz alta os nomes de todos os que estão na linha, um por um, para que nenhum seja esquecido. Quem chega de fora é convidado a dizer um nome também.',
      clima: ['Um nome é dito, e alguém responde "presente", por ele.', 'Um tear range, sozinho, quando a porta abre.'],
      sentidos: { cheiro: 'lã, vinho e pão de saque', som: 'nomes, teares e um riso que surpreende todo mundo', luz: 'de vela, aqui permitida, e de lareira' },
      gente: 'As mães, as avós, os velhos, e de vez em quando um mercenário de passagem que se senta no canto e não sabe onde pôr as mãos.'
    },
    pontos: [
      { id: 'nomes', t: 'Ficar para a chamada dos nomes', txt: 'Afonso Estaca. Presente. Nuno Vey. Presente. Lopo e Paio Rhee. Presentes. A chamada dura uma hora, e a cada nome uma mulher diferente diz "presente" por ele. Quando chega a vez de vocês, uma mulher olha e espera. Vocês dizem um nome. Ela diz "presente".' },
      { id: 'fiar', t: 'Fiar com as mães noite adentro', desc: 'As mães fiam a lã dos lenços de amanhã enquanto conversam. Errar o fio é fazer um lenço que não é branco.', teste: { per: 'prestidigitacao', cd: 12 }, ok: { txt: 'O fio sai fino e igual. Uma das mães, Guiomar, olha o fio de vocês e diz que está bom para lenço de chamar. Depois conta, sem que ninguém peça, como era o Afonso quando pequeno, e ri, e o riso surpreende a sala inteira.', fx: [{ xp: 20 }] }, falha: { txt: 'O fio embola. As mães riem, com carinho, e uma delas desembola para vocês, sem pressa.' } },
      { id: 'dormir', t: 'Aceitar uma cama numa casa sem homens', acao: 'estalagem', desc: 'Descanso longo seguro' }
    ],
    musica: 'taverna',
    luz: 'penumbra',
    perigo: 0
  },
  'lug:m2_maes_lanca/alto': {
    n: 'O Muro dos Lenços',
    chamada: 'Subir no muro da beira do campo',
    variante: 'muralha',
    txt: {
      desc: 'Na saída da vila, um muro baixo de taipa marca o fim da aldeia e o começo do campo, e é ali que as mães sobem de manhã, com os lenços, para ver a fila passar. O alto do muro tem um pano branco pregado a cada palmo, um por filho que voltou para casa pela mão.',
      clima: ['Um pano novo pregado no muro, ainda dobrado.', 'Ao longe, a fila dos mortos se forma na névoa da manhã.'],
      sentidos: { cheiro: 'taipa e orvalho', som: 'passos de fila, longe', luz: 'de madrugada, cinza' },
      gente: 'As mães, de pé no muro, todas as manhãs, de lenço na mão.'
    },
    pontos: [
      { id: 'fila', t: 'Esperar a fila passar no muro, com as mães', desc: 'De madrugada a fila dos mortos passa pela beira do campo, e as mães procuram os rostos.', teste: { per: 'percepcao', cd: 13 }, ok: { txt: 'Na terceira fila, um rapaz de lança torta. Vocês apontam para a mulher do lado, e ela já tinha visto. Ela diz o nome de casa dele, baixinho, como quem chama para a janta. Ele para. Não vira a cabeça. Mas para, e a fila tem de desviar dele.', fx: [{ xp: 30 }] }, falha: { txt: 'Todos os rostos parecem o mesmo rosto, cinzento, de farda.' }, uma: 1 },
      { id: 'panos', t: 'Contar os panos brancos do muro', txt: 'Setenta e oito. Em quatro gerações, setenta e oito filhos voltaram para casa pela mão de alguém que os chamou do jeito certo. As mães dizem o número como quem diz uma vitória. E é.' }
    ],
    musica: 'alto',
    luz: 'penumbra',
    perigo: 0
  },
  'lug:m2_maes_lanca/ceu': {
    n: 'A Madrugada Cinza',
    chamada: 'Olhar o céu da madrugada',
    variante: 'aereo',
    txt: {
      desc: 'As mães de lança conhecem o céu da madrugada melhor do que ninguém: é a hora em que saem. Ele é cinza, depois branco, depois vermelho na borda, e a fila dos mortos se forma sempre quando o branco toca o campo. Nenhuma mãe olha para o céu muito tempo. Olha para baixo, para a fila.',
      clima: ['O branco da manhã toca o campo, e a terra se mexe.', 'Um galo canta, e um morto, na fila, vira a cabeça para o galo.'],
      sentidos: { cheiro: 'orvalho e ferro', som: 'um galo e passos', luz: 'cinza, depois branca' }
    },
    pontos: [
      { id: 'galo', t: 'Ver o morto que virou a cabeça para o galo', txt: 'Um só, na quinta fila. Virou a cabeça para o canto do galo, como quem lembra de um quintal. Uma mãe correu para o muro, mas não era o dela. Ela chamou assim mesmo, com o nome de casa do filho dela, e o morto ficou parado, olhando o galo, até a fila deixá-lo para trás.' },
      { id: 'branco', t: 'Medir quanto tempo falta para o branco tocar o campo', desc: 'As mães medem pela cor do céu o instante em que a fila vai se formar.', teste: { per: 'sobrevivencia', cd: 11 }, ok: { txt: 'O tempo de três respirações. Vocês dizem, e as mães descem do muro com os lenços, na hora exata. Uma delas agradece com a cabeça, sem olhar.', fx: [{ xp: 10 }] }, falha: { txt: 'O branco chega antes, e as mães já estavam lá, porque não precisam de ninguém para medir.' } }
    ],
    musica: 'ceu',
    luz: 'penumbra',
    perigo: 0
  },

  /* =====================================================================
     TUMBA DO PRIMEIRO SOLDADO
     ===================================================================== */
  'lug:m2_tumba_soldado': {
    n: 'Tumba do Primeiro Soldado',
    txt: {
      desc: 'Um monte de terra vermelha, baixo e largo, e em cima dele, de pé, um homem de armadura de couro fervido de um modelo que ninguém fabrica há quatro gerações, apoiado numa lança. A pele dele é couro, os olhos são dois furos. É o primeiro que caiu na guerra, que levantou na manhã seguinte e voltou para o posto. Ele não ataca ninguém. Ele espera a ordem de recuar.',
      clima: ['O vento mexe a fita desbotada da lança do primeiro soldado.', 'Alguém deixa uma moeda no pé do monte e vai embora sem olhar para cima.', 'Ele vira a cabeça um palmo, de manhã, para o leste, e de tarde, um palmo para o oeste.'],
      sentidos: { cheiro: 'terra vermelha e couro velho', som: 'o vento na lança, e nada mais', luz: 'de campo aberto' },
      gente: 'Soldados de passagem que deixam oferendas sem pedir nada, uma capitã que lê um livro velho ao pé do monte e dois homens de chapéu largo que não tiram os olhos dela.'
    },
    pontos: [
      { id: 'oferendas', t: 'Olhar as oferendas em volta do monte', txt: 'Fitas de companhias, moedas de três impérios, botas, um cachimbo, uma carta fechada e, numa caixinha de madeira, dentes de leite, que alguém trouxe para ele de presente, porque ele foi menino um dia, antes da primeira geração. Ninguém pede nada a ele. Só deixam.' },
      { id: 'saudar', t: 'Fazer a saudação de sentinela', desc: 'O primeiro soldado é um sentinela. Os mais velhos dizem que ele responde à saudação certa, da primeira geração.', teste: { per: 'historia', cd: 16 }, ok: { txt: 'Vocês fazem a saudação velha, de mão aberta no peito e depois no chão, que nenhum exército usa mais. Ele responde: a mão de couro solta a lança por um instante, toca o peito, e volta. Os soldados de passagem que viram ficam de joelhos.', fx: [{ xp: 45 }] }, falha: { txt: 'Vocês fazem uma saudação de hoje, e ele não se mexe. É de outro exército, que já não existe.' }, uma: 1 },
      { id: 'ordem', t: 'Gritar para ele a ordem de recuar', txt: 'Vocês gritam "recuar!", com todo o ar. Ele não se mexe. Não é a palavra: é de quem a diz. A ordem tem de vir de quem tinha o direito de dá-la, e quem tinha morreu na primeira geração, sem dá-la. Os homens de chapéu largo, ao longe, riem de vocês.' }
    ],
    musica: 'luto',
    luz: 'dia',
    perigo: 0
  },
  'lug:m2_tumba_soldado/subsolo': {
    n: 'O Monte por Dentro',
    substitui: ['pontos'],
    chamada: 'Descer pela fenda do monte',
    variante: 'camara',
    txt: {
      desc: 'Na base do monte, do lado de trás, a terra rachou numa fenda que dá para dentro: uma câmara baixa, de terra batida, onde a primeira companhia enterrou os seus na primeira noite da guerra, antes de saber que eles iam levantar. Os nichos estão vazios, todos menos um, e as paredes têm, riscados a ponta de lança, os nomes da companhia inteira e uma ordem pela metade.',
      clima: ['Um passo, lá em cima, do primeiro soldado mudando o peso.', 'Terra vermelha caindo do teto, fina.'],
      sentidos: { cheiro: 'terra antiga e couro', som: 'os passos de cima, abafados', luz: 'nenhuma' },
      gente: 'Ninguém, a não ser, no único nicho ocupado, um tambor de couro com uma baqueta atravessada.'
    },
    pontos: [
      { id: 'ordem', t: 'Ler a ordem pela metade riscada na parede', desc: 'Na parede da câmara, embaixo dos nomes, alguém riscou com ponta de lança uma ordem que não terminou.', teste: { per: 'investigacao', cd: 15 }, ok: { txt: '"A companhia recua ao toque de" e a lança parou. Ao lado, o tambor de couro no nicho. Não é uma palavra: é um toque. A ordem de recuar da primeira geração era tocada, não gritada. E o tambor está aqui, esperando quem saiba o toque.', fx: [{ xp: 40 }, { flag: 'amb_vida_toque' }] }, falha: { txt: 'A terra das letras se desfaz com o toque dos dedos.' }, uma: 1 },
      { id: 'tambor', t: 'Bater no tambor da companhia', desc: 'O tambor do nicho é da primeira companhia. Os soldados velhos dizem que o toque de recuar se perdeu com ela.', teste: { per: 'atuacao', cd: 18 }, ok: { txt: 'Vocês tentam um toque antigo, o mais simples, três batidas e uma pausa, que é o que o coração faz quando quer ir embora. Lá em cima, os passos do primeiro soldado param. Ficam parados muito tempo. Depois voltam. Não era o toque, mas foi perto. Ele ouviu.', fx: [{ xp: 50 }] }, falha: { txt: 'O couro do tambor racha na primeira batida, seco de quatro gerações, e lá em cima o primeiro soldado bate a lança no chão, uma vez, como quem manda calar.', fx: [{ cond: 'amedrontado' }] }, uma: 1 }
    ],
    encontros: [{ p: 1, g: [['inquieto', 2]] }],
    musica: 'luto',
    luz: 'trevas',
    perigo: 0
  },
  'lug:m2_tumba_soldado/ceu': {
    n: 'O Céu do Primeiro Posto',
    chamada: 'Olhar o céu como o primeiro soldado olha',
    variante: 'aereo',
    txt: {
      desc: 'O primeiro soldado olha o horizonte, e quem fica ao lado dele vê o que ele vê: o céu da Planície de quatro gerações atrás, se é possível ver isso. Ao amanhecer, uma estrela fica no céu depois que todas as outras somem, baixa sobre o leste, e o primeiro soldado não tira os olhos dela.',
      clima: ['A estrela que fica depois das outras pisca uma vez.', 'O sol nasce, e a estrela continua.'],
      sentidos: { cheiro: 'manhã fria', som: 'o vento na lança', luz: 'de amanhecer' }
    },
    pontos: [
      { id: 'estrela', t: 'Olhar a estrela que fica', txt: 'Os soldados dizem que é a estrela da primeira companhia, a que guiava a marcha, e que ela não apaga enquanto ele estiver de pé. Uma capitã que estuda os livros velhos diz que não, que é só uma estrela. Mas, quando ela diz isso, não olha para a estrela.' },
      { id: 'vigia', t: 'Fazer a vigia ao lado dele até o sol nascer', desc: 'Quem faz a vigia inteira ao lado do primeiro soldado, dizem, sai dali sem medo da primeira batalha.', teste: { sv: 'con', cd: 13 }, ok: { txt: 'A noite inteira, de pé, sem sentar. Lá pelo meio, a lança dele se inclina um pouco para o lado de vocês, como um companheiro de turno que encosta o ombro. De manhã, vocês descem do monte e a primeira coisa que fazem é rir.', fx: [{ xp: 30 }, { cond: 'inspirado' }] }, falha: { txt: 'Vocês sentam antes do sol. Ele não se mexe, mas a noite fica muito mais comprida.' }, uma: 1 }
    ],
    musica: 'ceu',
    luz: 'penumbra',
    perigo: 0
  },

  /* =====================================================================
     NINHO DOS ÓRFÃOS (sem perigo: aqui se protege)
     ===================================================================== */
  'lug:m2_ninho_orfaos': {
    n: 'Ninho dos Órfãos',
    txt: {
      desc: 'O que sobrou de um forte de madeira, com a paliçada remendada a corda e um portão feito de duas portas de casa diferentes. Em cima da paliçada, os do Ninho, de funda na mão, acompanham quem chega com os olhos. Na porta, a carvão: ADULTO SÓ ENTRA SEM ARMA. AQUI NINGUÉM VENDE DENTE. AQUI TODO MORTO GANHA A DISPENSA.',
      clima: ['Uma pedra de funda passa assobiando por cima da cabeça, de aviso, e acerta o poste certo.', 'Lá dentro, alguém conta piada, e a paliçada inteira ri.', 'Roupa lavada pendurada na ponta das lanças.'],
      sentidos: { cheiro: 'fumaça de cozinha e pão de saque', som: 'risos, ordens curtas e uma panela batendo', luz: 'de pátio aberto' },
      gente: 'Os do Ninho, de todas as idades até a de quem manda, que tem catorze anos e a voz mais firme da Planície.'
    },
    historia: {
      fundacao: 'O forte era de uma companhia que não voltou. Os primeiros do Ninho eram carregadores de lança dessa companhia, que esperaram os soldados por uma temporada inteira e, quando ninguém voltou, ficaram, remendaram a paliçada e escreveram a lei na porta.',
      ferida: 'Os adultos da Planície veem os do Ninho como mão de obra: compram carregadores no Acampamento, colhedores nos Despojos, recados nas Tendas. O Ninho existe para que ninguém de dentro precise ser vendido.',
      agora: 'O Ninho vive do que tira do campo antes dos corvos, vende melhor que os adultos e tem uma lei própria, uma chefe própria e um cemitério caprichado, onde enterra direito quem os adultos deixaram de qualquer jeito.',
      segredo: 'Contam baixo que a chefe do Ninho guarda uma lista com o nome de cada adulto que já tentou comprar alguém de lá, e que a lista anda de mão em mão nas companhias, e que ninguém quer estar nela.',
      quem: [
        { n: 'Urraca Sete-Luas', papel: 'chefe do Ninho, de catorze anos', quer: 'que o Ninho tenha um teto de verdade antes do inverno', teme: 'ficar adulta antes de achar quem mande no lugar dela' },
        { n: 'Bosco Pé-Leve', papel: 'o melhor fundeiro da paliçada', quer: 'aprender a ler a lista da chefe', teme: 'esquecer o rosto da mãe' },
        { n: 'Mor Corvo-Manso', papel: 'a do cemitério, que cuida das covas', quer: 'que cada cova tenha uma fita com nome', teme: 'uma cova sem ninguém para lembrar' }
      ]
    },
    pontos: [
      { id: 'armas', t: 'Deixar as armas na porta e entrar', txt: 'Um dos do Ninho recolhe as armas de vocês com uma seriedade de sargento, conta, guarda num barril e devolve uma pedrinha pintada para cada uma. Lá dentro, ninguém olha para vocês com medo. Olham com curiosidade, e com um pouco de pena, porque vocês parecem cansados.' },
      { id: 'teto', t: 'Ajudar a pôr um teto de verdade no galpão', desc: 'A chefe do Ninho quer um teto de verdade no galpão maior antes do inverno. Faltam braços de adulto para as vigas.', teste: { per: 'atletismo', cd: 13 }, ok: { txt: 'Vocês sobem as vigas e os do Ninho pregam as tábuas, rápidos, mandando em vocês como em ajudantes novos. No fim do dia, o galpão tem teto. A chefe agradece com um aperto de mão de adulto e escreve o nome de vocês numa lista que não é a lista ruim.', fx: [{ xp: 35 }, { rep: 'povo', v: 2 }] }, falha: { txt: 'Uma viga escorrega. Ninguém se machuca, porque os do Ninho saíram de baixo antes de vocês perceberem. A chefe diz, com paciência, que amanhã vocês tentam de novo.' }, uma: 1 },
      { id: 'lista', t: 'Perguntar à chefe pela lista', txt: 'Ela olha vocês de cima a baixo, demora, e diz que a lista não é segredo: quem quiser saber se está nela, que tente comprar alguém. Depois sorri, pela primeira vez, e diz que vocês não estão.' }
    ],
    musica: 'cidade',
    luz: 'dia',
    perigo: 0
  },
  'lug:m2_ninho_orfaos/interior': {
    n: 'O Ninho',
    chamada: 'Entrar no galpão do Ninho',
    variante: 'taverna',
    txt: {
      desc: 'O galpão maior do forte é a cozinha, o refeitório, a escola e a sala de conselho do Ninho, tudo ao mesmo tempo. Há uma panela enorme sempre no fogo, uma mesa comprida de tábuas de carroça e, na parede, a lei do Ninho escrita a carvão por muitas mãos diferentes, com os erros de ortografia corrigidos por cima, em outra cor.',
      clima: ['Alguém bate na panela, e todo mundo vem.', 'Uma discussão sobre a lei, séria, com voto de mão levantada.'],
      sentidos: { cheiro: 'sopa grossa e lenha', som: 'conversa, colher batendo e uma votação', luz: 'de fogo de cozinha, aqui permitido' },
      gente: 'Os do Ninho comendo juntos, e a chefe na ponta da mesa, que come por último.'
    },
    pontos: [
      { id: 'lei', t: 'Ler a lei do Ninho na parede', txt: 'Ninguém vende ninguém. Ninguém vende dente. Todo morto ganha a dispensa, de qualquer lado. Quem pega mais do campo divide mais. Adulto só entra sem arma. Adulto que ajuda pode jantar. A última lei, mais nova, numa letra caprichada: quem fica adulto pode ficar, se quiser, mas não manda mais.' },
      { id: 'jantar', t: 'Jantar com o Ninho', txt: 'A sopa é grossa e quente e sem perguntas. Ninguém deixa vocês lavarem a tigela, porque quem lava é quem está de turno, e vocês não estão no turno. No fim, alguém pede que vocês contem uma história de longe, e vocês contam, e o galpão inteiro escuta sem piscar.', fx: [{ cura: '1d6', em: 'todos' }] },
      { id: 'voto', t: 'Assistir a uma votação do conselho do Ninho', desc: 'O conselho do Ninho vota com a mão levantada. Hoje se vota se aceitam um adulto que pediu para ficar.', teste: { per: 'intuicao', cd: 12 }, ok: { txt: 'Vocês percebem que a votação já foi decidida antes, na hora de lavar as tigelas, e que agora é só para todo mundo ver. O adulto, um desertor de uma perna só, é aceito, com a condição de não mandar. Ele chora. A chefe diz que aqui não se chora na hora do voto, só depois.', fx: [{ xp: 20 }] }, falha: { txt: 'É confuso, rápido, e todos parecem saber de alguma coisa que vocês não sabem. Ao fim, aplaudem.' }, uma: 1 }
    ],
    musica: 'taverna',
    luz: 'penumbra',
    perigo: 0
  },
  'lug:m2_ninho_orfaos/alto': {
    n: 'A Paliçada',
    chamada: 'Subir na paliçada',
    variante: 'muralha',
    txt: {
      desc: 'A paliçada do Ninho é de troncos remendados a corda, com um passadiço por dentro onde os fundeiros fazem a vigia, de dia e de noite, em turnos. Lá de cima se vê o campo inteiro, os corvos, os vendedores dos Despojos correndo para colher, e a estrada por onde vêm os compradores.',
      clima: ['Um fundeiro gira a funda, sem soltar, só para treinar.', 'Ao longe, uma carroça de comprador para, olha, e dá meia-volta.'],
      sentidos: { cheiro: 'madeira e vento', som: 'o zumbido de fundas girando', luz: 'de campo aberto' },
      gente: 'Os fundeiros de vigia, que não sorriem em serviço.'
    },
    pontos: [
      { id: 'funda', t: 'Aprender a funda com o melhor fundeiro', desc: 'O melhor fundeiro do Ninho acerta um poste a cem passos. Ensina quem pedir com educação.', teste: { per: 'atletismo', cd: 13 }, ok: { txt: 'Na quinta pedra, vocês acertam o poste. O fundeiro aprova com a cabeça, sério, e diz que vocês ainda giram muito o braço, mas que serve. Dá a vocês uma funda dele, gasta.', fx: [{ item: 'funda' }, { xp: 15 }] }, falha: { txt: 'A pedra sai para trás. O fundeiro desvia sem esforço e diz que vai rezar por vocês.' }, uma: 1 },
      { id: 'vigia', t: 'Fazer um turno de vigia', txt: 'Vocês fazem o turno da madrugada, que é o pior. Nada acontece. De manhã, o fundeiro que vem render vocês confere o campo, confere vocês, e diz "obrigado pela vigia" do jeito que os soldados velhos dizem, e vai para o posto.' }
    ],
    musica: 'alto',
    luz: 'dia',
    perigo: 0
  },

  /* =====================================================================
     PÂNTANO DE SANGUE (o subsolo e Kundavar estão na parte 4)
     ===================================================================== */
  'lug:m2_pantano_sangue': {
    n: 'Pântano de Sangue',
    txt: {
      desc: 'Uma baixada onde o sangue de quatro gerações escorreu e ficou. A lama é vermelha e quente, borbulha devagar como um caldo esquecido no fogo e cheira a ferro e a carne passada. Os soldados dos dois lados contornam o lugar, mesmo em carga. Os que caem ali dentro não voltam para a linha na manhã seguinte. Voltam outra coisa.',
      clima: ['Uma bolha grande sobe e estoura, e o cheiro de ferro vem forte.', 'Uma companhia de fita preta no braço contorna a baixada de longe.', 'A lama mexe num ponto, como se alguma coisa embaixo se virasse.'],
      sentidos: { cheiro: 'ferro, carne passada e vapor', som: 'o borbulhar e, às vezes, um gemido que não é de ninguém', luz: 'avermelhada, de vapor' },
      gente: 'Ninguém fica. Companhias que contornam, mercenários que perderam alguém na lama e, de vez em quando, um asceta coberto de cinza que senta na beira e olha.'
    },
    pontos: [
      { id: 'beira', t: 'Andar pela beira firme da baixada', desc: 'A beira do pântano é firme num passo e mole no seguinte, e não se vê a diferença.', teste: { per: 'sobrevivencia', cd: 14 }, ok: { txt: 'Vocês aprendem a olhar as bolhas: onde elas sobem devagar, o chão aguenta; onde sobem depressa, não. Na outra ponta da baixada, numa pedra seca, alguém deixou três traços de cinza riscados e uma tigela de barro vazia.', fx: [{ xp: 25 }] }, falha: { txt: 'O pé afunda até o joelho, e a lama quente puxa, com uma força que parece vontade. Vocês saem, sem a bota.', fx: [{ dano: '1d6', t: 'fogo' }] } },
      { id: 'asceta', t: 'Sentar ao lado do asceta coberto de cinza', txt: 'Ele é magro, de cabelo emaranhado, coberto de cinza branca da cabeça aos pés, e ri sozinho. Quando vocês sentam, ele diz, sem olhar: — Árvore é madeira. — E espera. Se vocês não responderem, ele diz que tudo bem, que um dia vocês vão saber o resto, e volta a olhar a lama.' },
      { id: 'gota', t: 'Ver o que levanta da lama ao anoitecer', desc: 'Os mercenários dizem que, ao anoitecer, o pântano devolve alguma coisa para cada gota que bebeu.', teste: { sv: 'sab', cd: 14 }, ok: { txt: 'Da lama sobem coisas pequenas, do tamanho de um cão, vermelhas e moles, de boca larga, que se arrastam para fora e se espalham pela Planície, procurando onde alguém morreu odiando. Vocês contam onze. Não perseguem nenhuma. Sabem agora o que é a cria que os cantos chamam de filhos da gota.', fx: [{ xp: 35 }] }, falha: { txt: 'Uma delas vem na direção de vocês, sem pressa, farejando.', fx: [{ cond: 'amedrontado' }] }, uma: 1 }
    ],
    musica: 'masmorra',
    luz: 'penumbra',
    perigo: 2,
    encontros: [
      { p: 3, g: [['srd_dretch', 3]] },
      { p: 2, g: [['carnical', 2]] },
      { p: 1, g: [['sepulcral', 1], ['zumbi_peste', 2]], nv: [4, 10] }
    ]
  },
  'lug:m2_pantano_sangue/ceu': {
    n: 'O Céu Que Ferve',
    chamada: 'Olhar o céu sobre o pântano',
    variante: 'aereo',
    txt: {
      desc: 'O vapor do Pântano de Sangue sobe vermelho e forma, sobre a baixada, uma nuvem baixa que nunca sai do lugar, cor de ferida, e que às vezes chove. A chuva daqui é morna e tem gosto de ferro, e os abutres não voam por baixo da nuvem: dão a volta.',
      clima: ['A nuvem vermelha chove só sobre a baixada, e para.', 'Um abutre muda de rota para não passar por baixo.'],
      sentidos: { cheiro: 'ferro molhado', som: 'chuva morna no borbulhar', luz: 'vermelha, de dentro da nuvem' }
    },
    pontos: [
      { id: 'chuva', t: 'Deixar a chuva vermelha cair no rosto', desc: 'Os mercenários dizem que a chuva do pântano dá coragem a quem não tem e tira de quem tem.', teste: { sv: 'con', cd: 13 }, ok: { txt: 'A chuva morna escorre pelo rosto, e por um momento vocês sentem uma raiva enorme, sem dono, de quatro gerações, que não é de vocês. Vocês a deixam passar. Ela passa. Fica um cansaço bom.', fx: [{ xp: 20 }] }, falha: { txt: 'A raiva fica. Por uma hora, alguém do grupo quer brigar com qualquer um, por qualquer coisa.', fx: [{ trevas: 1 }] }, uma: 1 },
      { id: 'abutre', t: 'Ver por que os abutres dão a volta', txt: 'Um abutre jovem não dá a volta: passa por baixo da nuvem, e a nuvem desce um pouco, e o abutre cai na lama sem barulho, e a lama o engole devagar. Os outros abutres, lá no alto, continuam dando a volta.' }
    ],
    musica: 'ceu',
    luz: 'penumbra',
    perigo: 0
  },

  /* =====================================================================
     BANCA DAS ORELHAS
     ===================================================================== */
  'lug:m2_banca_orelhas': {
    n: 'Banca das Orelhas',
    txt: {
      desc: 'A tenda do pagador, onde os mercenários recebem por cabeça, e a prova da cabeça é a orelha. Na tábua pregada no poste: ORELHA REDONDA, UMA PRATA. ORELHA PONTUDA, DUAS. NADA DE DENTE. O pagador pesa, conta e paga em moedas de qualquer império, e tem uma faca fina para conferir se a orelha é fresca.',
      clima: ['Uma balança de pratos desce, e o pagador assobia.', 'Uma fila de mercenários de saco na mão, em silêncio.', 'Moscas, muitas.'],
      sentidos: { cheiro: 'sangue, sal e moscas', som: 'a balança, a faca e moedas', luz: 'de lona, abafada' },
      gente: 'Mercenários de saco na mão, um pagador pequeno de óculos grossos e, às vezes, alguém que traz orelhas que não vieram do campo.'
    },
    pontos: [
      { id: 'conferir', t: 'Ajudar o pagador a conferir um saco suspeito', desc: 'Um mercenário de dedos compridos despeja na balança um saco de orelhas pontudas, dezenas, ainda mornas. Mornas demais.', teste: { per: 'medicina', cd: 15 }, ok: { txt: 'Vocês olham o corte: limpo, de faca boa, sem marca de batalha, e as orelhas não têm uma cicatriz, um furo, um brinco. São de gente que não lutou. O pagador fica branco, fecha a balança e chama o Conselho. O mercenário some antes de chegarem, mas o saco fica.', fx: [{ xp: 40 }, { rep: 'povo', v: 1 }] }, falha: { txt: 'Parecem orelhas de campo. O pagador paga, e o mercenário sai assobiando três notas.' }, uma: 1 },
      { id: 'tabua', t: 'Perguntar por que orelha pontuda vale o dobro', txt: '— Porque elfo vive mais — diz o pagador, sem levantar os olhos. — Uma orelha de elfo é quinhentos anos que não vão acontecer. Ferro paga pelo tempo que tira. A Seiva paga a mesma coisa pela orelha redonda, só que diz que é por outro motivo.' },
      { id: 'enterrar', t: 'Comprar um saco de orelhas para enterrar', txt: 'O pagador vende o saco pelo preço da prata, sem entender. Vocês enterram as orelhas atrás da tenda, com a dispensa dita uma vez por todas. O pagador assiste da porta, de óculos na mão, e depois diz que nunca tinha pensado nisso, e volta a pesar.', fx: [{ ouro: -3 }, { xp: 20 }] }
    ],
    musica: 'explorar',
    luz: 'penumbra',
    perigo: 0
  },
  'lug:m2_banca_orelhas/interior': {
    n: 'A Tenda do Pagador',
    substitui: ['pontos'],
    chamada: 'Entrar na tenda do pagador',
    variante: 'oficina',
    txt: {
      desc: 'Atrás da balança, a tenda do pagador é um escritório de lona: um baú de moedas de três impérios, um livro de contas, um varal de orelhas salgadas secando para virar prova de registro, e uma caixa de óculos de vidro grosso, todos quebrados, que ele guarda porque não quer jogar fora. É o lugar mais organizado da Planície.',
      clima: ['O varal de orelhas balança quando a lona se mexe.', 'O pagador limpa os óculos pela décima vez.'],
      sentidos: { cheiro: 'sal, tinta e moeda', som: 'a pena no livro de contas', luz: 'de lampião, constante' },
      gente: 'O pagador, sozinho, e de vez em quando um capitão que vem acertar a conta da temporada.'
    },
    pontos: [
      { id: 'livro', t: 'Ler o livro de contas do pagador', desc: 'O livro de contas da Banca tem cada orelha paga, de cada mercenário, de cada temporada.', teste: { per: 'investigacao', cd: 14 }, ok: { txt: 'Nas contas desta temporada, uma companhia sem nome, de fita preta, entregou mais orelhas pontudas que todas as outras juntas, e sempre de madrugada, e sempre mornas. Ao lado de cada entrega, o pagador escreveu, pequeno, uma interrogação. Ninguém responde interrogação no livro de contas.', fx: [{ xp: 30 }] }, falha: { txt: 'Números, números, números. O pagador tira o livro de vocês com cuidado.' }, uma: 1 },
      { id: 'oculos', t: 'Consertar um dos óculos quebrados do pagador', desc: 'O pagador guarda uma caixa de óculos de vidro grosso, todos quebrados. Sem eles, não confere orelha nenhuma.', teste: { per: 'prestidigitacao', cd: 13 }, ok: { txt: 'Vocês emendam uma armação com arame e resina, e ele põe os óculos e vê vocês nítidos pela primeira vez, e ri, e diz que vocês têm cara de gente que não traz orelha. Paga o conserto em prata de três impérios.', fx: [{ ouro: 3 }, { xp: 15 }] }, falha: { txt: 'O vidro termina de quebrar. Ele guarda os pedaços na caixa, com os outros, sem reclamar.' }, uma: 1 }
    ],
    musica: 'interior',
    luz: 'penumbra',
    perigo: 0
  }
});
