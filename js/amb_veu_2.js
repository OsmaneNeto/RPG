/* Crônicas de Vaelmor — AMBIENTES AUTORAIS do Império do Véu, parte 2 (docs/MUNDO.md §4).
   O norte calado (Ilha dos Sinos Mudos, Rochedo das Harpias, Cais do Coral), o meio das pedras (Ilha do Farol,
   Ilhota das Pedras Furadas, Ilha dos Salgadores), o sudoeste (Recife dos Afogados, Ilha das Viúvas, Ilha das
   Algas) e as águas do palácio (Mercado das Jangadas, Farol de Ossos). As entradas de Catábase ficam em amb_veu_4.
   Camada de conteúdo: só AMB.registrarMuitos. Flags: amb_veu_*, amb_cat_*. */
'use strict';
(() => {
  const ENC = {
    raso: [{ p: 3, g: [['sahuagin', 4]] }, { p: 2, g: [['afogado', 2]] }, { p: 1, g: [['srd_merrow', 2]] }],
    fundo: [{ p: 2, g: [['afogado', 3]] }, { p: 1, g: [['afogado_real', 1], ['afogado', 1]], nv: [7, 10] }, { p: 1, g: [['srd_chuul', 1]], nv: [6, 10] }],
    ar: [{ p: 2, g: [['harpia', 2]] }],
    harpias: [{ p: 3, g: [['harpia', 3]] }, { p: 1, g: [['harpia', 2], ['afogado', 1]] }],
    coral: [{ p: 2, g: [['s_vigia_coral', 2]] }, { p: 1, g: [['l_coletor_mares', 1], ['s_vigia_coral', 1]], nv: [6, 10] }],
    tubarao: [{ p: 2, g: [['srd_tubarao_cacador', 1], ['sahuagin', 2]] }, { p: 1, g: [['srd_bruxa_mar', 1], ['afogado', 1]] }]
  };

  AMB.registrarMuitos({
    /* ==================================================================
       ILHA DOS SINOS MUDOS
       ================================================================== */
    'lug:ilha_sinos': {
      txt: {
        desc: 'Uma ilha de pescadores onde todo sino perdeu o badalo, e o silêncio virou costume, depois lei, depois caráter. A torre da capela continua de pé, muda, servindo de pombal. Aqui ninguém bate panela, ninguém deixa caneca tilintar, e as crianças aprendem cedo a fechar as portas devagar.',
        clima: ['O vento passa pela torre sem badalo e faz um som que é quase um sino.', 'Uma mulher fecha a porta de casa com as duas mãos, para não bater.', 'Pombos saem da torre muda todos ao mesmo tempo.'],
        sentidos: { cheiro: 'Bacalhau secando em varais de corda.', som: 'Nenhum metal. Só madeira, voz baixa e mar.', luz: 'Cinza baixo, com a torre preta recortada.' },
        gente: 'Pescadores de poucas palavras, as mulheres que perderam alguém na lua nova e se juntam no cais ao entardecer, e uma viúva de fundidor que a ilha inteira olha de lado.'
      },
      historia: {
        fundacao: 'Antes de tudo ficar mudo, esta era a ilha dos fundidores: daqui saíam os sinos das Marés inteiras, e cada barco levava um pequeno, pendurado na proa, para Enosor saber que vinha gente.',
        ferida: 'Quando a Ordem do Último Sino começou a pregar que quem toca sino chama o Último, veio do palácio a ordem de arrancar os badalos. Os fundidores que reclamaram foram para a gaiola sobre a água funda, e a capela velha, com o último sino que ainda tocava, afundou numa noite de tempestade que ninguém explica.',
        agora: 'A ilha pesca e cala. Na lua nova, a sorte é tirada na capela sem sino, com um jarro de barro, e as mulheres que já perderam alguém nela se encontram no cais ao entardecer, sem combinar.',
        segredo: 'Os velhos da ilha guardam, cada um, uma peça de um badalo desmontado, escondida em lugares diferentes, para que ninguém sozinho seja culpado se um dia a ilha quiser tocar de novo.',
        quem: [
          { n: 'Nhara Redepreta', papel: 'pescadora que perdeu dois na lua nova', quer: 'que a ilha pare de olhar para o chão quando a sorte é tirada', teme: 'que a raiva dela custe a casa de outra mãe' },
          { n: 'Teresa Fundidora', papel: 'viúva do último fundidor de sinos', quer: 'que o nome do marido volte a ser dito sem cuspir', teme: 'a gaiola' },
          { n: 'Leonel Pombal', papel: 'velho que cuida dos pombos da torre muda', quer: 'mandar um pombo até o continente com uma carta que escreve há vinte anos', teme: 'que um pombo, um dia, bata as asas no bronze' }
        ]
      },
      pontos: [
        { id: 'is_cais', t: 'Ficar no cais ao entardecer com as mulheres', txt: 'Ninguém combina, e todas vêm. Ficam de pé olhando a água, de xale molhado, sem conversar. Uma delas, Nhara Redepreta, olha para o grupo uma vez, longamente, como quem mede. Depois volta a olhar a água. Ao escurecer, vão embora juntas.' },
        { id: 'is_porta', t: 'Bater numa porta, à moda das ilhas', teste: { per: 'persuasao', cd: 12 },
          ok: { txt: '"Hóspede é de Aitheron", diz o velho que abre, e põe o primeiro prato na frente do grupo antes de servir os da casa. Peixe seco, pão de alga, chá. Ninguém fala enquanto come. Depois ele conta que a ilha já foi a mais barulhenta das Marés, e ri sem som.', fx: [{ cura: '1d6', em: 'todos' }, { xp: 25 }] },
          falha: { txt: 'A porta abre um palmo. "E o sal é do mar", diz alguém lá dentro, que é a resposta certa e quer dizer, aqui, "volta amanhã".' } },
        { id: 'is_teresa', t: 'Perguntar por que todos olham de lado para a viúva do fundidor', txt: 'Dizem que Teresa Fundidora esconde um badalo. Ela diz que não. A ilha inteira acha que sim e, por isso, compra o peixe dela de olhos baixos e paga um pouco mais, como quem paga a alguém por um risco que não quer correr sozinho.' },
        { id: 'is_quadro', t: 'Ler os pedidos pregados na porta da capela', acao: 'quadro' }
      ],
      substitui: ['pontos'],
      musica: 'cidade', luz: 'dia', perigo: 0
    },
    'lug:ilha_sinos/ceu': {
      n: 'O Céu sem Badalo', chamada: 'Olhar o céu por cima da torre muda', estrato: 'ceu', variante: 'aereo',
      txt: {
        desc: 'Um céu baixo e cinza, cortado pela torre preta e pelos pombos. Nas noites sem vento, os velhos juram que, se a pessoa ficar muito quieta e olhar para o alto, ouve lá de cima um sino que não é desta ilha, tocando uma vez, longe, como quem chama de outra margem.',
        clima: ['Pombos em círculo sobre a torre.', 'Uma nuvem comprida, da forma de um barco.', 'O vento para de repente, e tudo fica quieto demais.']
      },
      pontos: [
        { id: 'isc_ouvir', t: 'Ficar quieto e escutar o céu', teste: { sv: 'sab', cd: 14 },
          ok: { txt: 'Uma vez. Longe. Não é sino de bronze: é mais fundo, como uma pedra caindo num poço sem fim. Depois, só os pombos. Quem ouviu fica com o som na cabeça a noite inteira e não sabe se foi em cima ou embaixo.', fx: [{ xp: 50 }] },
          falha: { txt: 'Só vento e pombos. Um pescador que passa diz que é melhor assim: quem ouve o sino de cima começa a ouvir o de baixo.' } },
        { id: 'isc_pombos', t: 'Contar os pombos que saem da torre', txt: 'Trinta e um. Trinta voltam ao entardecer. Leonel Pombal, que cuida deles, diz que é sempre assim: um vai e não volta, toda lua, e ele não sabe para onde. Escreve o nome de cada um num caderno e não conta para ninguém que chora.' }
      ],
      substitui: ['pontos'],
      musica: 'ceu', luz: 'dia', perigo: 0
    },
    'lug:ilha_sinos/alto': {
      n: 'A Torre Muda', chamada: 'Subir à torre do sino sem badalo', estrato: 'alto', variante: 'campanario',
      txt: {
        desc: 'Uma escada de pedra em caracol, gasta no meio, sobe até a câmara do sino. O sino ainda está lá, enorme, verde de azinhavre, de boca aberta para baixo e sem badalo, como uma boca sem língua. Os pombos fizeram ninho dentro dele. Pelas janelas da torre se vê a ilha inteira e o Rochedo das Harpias, branco, ao norte.',
        clima: ['Penas no chão da câmara do sino.', 'O vento entra pelas janelas e o bronze zumbe, baixinho.', 'Uma corda velha pendurada, cortada a faca.'],
        sentidos: { cheiro: 'Pombo e bronze velho.', som: 'Um zumbido de bronze que não chega a ser som.', luz: 'Quatro janelas de luz cinza.' }
      },
      pontos: [
        { id: 'ita_bronze', t: 'Encostar a mão no bronze do sino', teste: { sv: 'sab', cd: 13 },
          ok: { txt: 'O bronze está morno, apesar do vento. E vibra, devagar, como se alguma coisa muito longe estivesse tocando outro sino, e este respondesse sem poder. Tirar a mão custa um pouco.', fx: [{ xp: 50 }] },
          falha: { txt: 'O zumbido entra pela mão e chega aos dentes. Por um instante, a vontade de achar um badalo e bater é tão grande que assusta.', fx: [{ trevas: 1, em: 'ator' }] } },
        { id: 'ita_norte', t: 'Olhar o Rochedo das Harpias pela janela norte', fx: [{ descobre: 'm2_harpias' }], txt: 'Um dente branco no mar, sujo até a ponta, com aves grandes demais voando em volta, devagar. Mesmo daqui, quando o vento vira, chega um fio de canto. Os pescadores da ilha passam por lá de ouvido cheio de cera, remando de memória.' },
        { id: 'ita_pombo', t: 'Ajudar Leonel a amarrar a carta num pombo', uma: 1, teste: { per: 'adestrar', cd: 12 },
          ok: { txt: 'O pombo aceita o papel dobrado na pata e sai pela janela do sul, reto, sem dar a volta na torre. Leonel fica olhando até ele virar um ponto. "Vinte anos", diz. "Era só uma carta para a minha irmã, no continente. Dizendo que eu estou bem." E não está, e sabe.', fx: [{ xp: 50 }, { rep: 'povo', v: 1 }] },
          falha: { txt: 'O pombo bica, escapa, e bate as asas na boca do sino. O bronze responde com um gemido grave que se espalha pela ilha. Lá embaixo, todas as portas se fecham ao mesmo tempo.', fx: [{ rep: 'veu', v: -1 }] } }
      ],
      substitui: ['pontos'],
      musica: 'alto', luz: 'dia', perigo: 0
    },
    'lug:ilha_sinos/interior': {
      n: 'A Concha Rachada', chamada: 'Entrar na Concha Rachada', estrato: 'interior', variante: 'taverna',
      txt: {
        desc: 'A taverna da ilha tem canecas de barro e pratos de lousa, porque nada ali pode tilintar. O dono serve sem perguntar e chama os fregueses com duas batidas de nó de dedo na mesa. Na parede, um sino pequeno de proa, sem badalo, pendurado de boca para cima, cheio de flores secas.',
        clima: ['Duas batidas na mesa, e o dono vem.', 'Um pescador ri, e a sala inteira olha para ele.', 'O chá é servido antes que a caneca esvazie.'],
        sentidos: { cheiro: 'Chá preto forte e lã molhada.', som: 'Madeira, barro e vozes baixas.', luz: 'Uma lareira pequena, de costas para o mar.' },
        gente: 'Pescadores, um ou outro remador do Coral bebendo sozinho, e uma velha que conta histórias da ilha barulhenta de antes, quando ninguém está ouvindo.'
      },
      pontos: [
        { id: 'icr_velha', t: 'Pagar um chá para a velha das histórias', fx: [{ ouro: -1 }], txt: 'Ela conta que, no tempo do avô dela, a ilha tocava sino para tudo: para nascimento, para barco que voltava, para peixe grande. Que o som atravessava o estreito e chegava ao Rochedo, e as harpias ficavam caladas, com medo. "Agora elas cantam", diz, "e a gente cala. Trocamos."' },
        { id: 'icr_remador', t: 'Sentar perto do remador que bebe sozinho', teste: { per: 'intuicao', cd: 13 },
          ok: { txt: 'Ele não quer conversa. Quer companhia. Bebe três canecas em silêncio, depois diz, olhando a mesa: "A barca volta leve. É só isso. Volta leve." E paga a conta de todo mundo e vai embora.', fx: [{ xp: 50 }] },
          falha: { txt: 'O remador levanta e muda de mesa. Aqui, sentar perto de quem bebe sozinho é pergunta, e ele não quer pergunta.' } },
        { id: 'rumores', t: 'Ouvir as mesas', acao: 'rumores' },
        { id: 'dormir', t: 'Pedir um canto para dormir', acao: 'estalagem' }
      ],
      substitui: ['pontos'],
      musica: 'taverna', luz: 'penumbra', perigo: 0
    },
    'lug:ilha_sinos/subsolo': {
      n: 'A Cisterna Velha', chamada: 'Descer à cisterna de chuva debaixo da capela', estrato: 'subsolo', variante: 'cisterna',
      txt: {
        desc: 'Debaixo da capela sem sino fica a cisterna de chuva da ilha, uma sala de pedra abobadada, meio cheia de água doce, preta e parada. É a coisa mais cuidada da ilha: nada que faça barulho pode cair ali dentro, nem uma moeda. Nas paredes, marcas de nível riscadas a faca, ano por ano, e nomes de quem cuidou.',
        clima: ['Uma gota cai do teto e o eco dura demais.', 'A água preta não mexe.', 'Uma marca de nível nova, mais baixa que a do ano passado.'],
        sentidos: { cheiro: 'Pedra fria e água doce.', som: 'Gota, e o eco da gota.', luz: 'Nenhuma.' }
      },
      pontos: [
        { id: 'icv_nivel', t: 'Ler as marcas de nível nas paredes', teste: { per: 'investigacao', cd: 12 },
          ok: { txt: 'A água baixa um pouco todo ano, há trinta anos. Não é falta de chuva: as marcas de chuva estão certas. Alguém tira água da cisterna por baixo, por uma fresta que ninguém achou, e a leva para algum lugar mais fundo.', fx: [{ xp: 50 }] },
          falha: { txt: 'Riscos, nomes, datas. A cisterna guarda a conta dela, como tudo nas ilhas.' } },
        { id: 'icv_fresta', t: 'Procurar a fresta por onde a água sai', teste: { per: 'percepcao', cd: 16 },
          ok: { txt: 'Embaixo d\'água, na parede norte, uma fresta do tamanho de uma mão, por onde a água escorre devagar para o escuro. Encostando o ouvido na pedra, muito longe, um som abafado: uma vez, como um sino debaixo do mar. Depois nada.', fx: [{ xp: 100 }] },
          falha: { txt: 'A água está fria demais para procurar por muito tempo. Quem tentou sai tremendo e com a certeza de ter sido observado de baixo.', fx: [{ dano: '1d6', t: 'frio', em: 'ator' }] } }
      ],
      substitui: ['pontos', 'encontros'],
      encontros: [{ p: 1, g: [['afogado', 1]] }],
      musica: 'subsolo', luz: 'trevas', perigo: 1
    },

    /* ==================================================================
       ROCHEDO DAS HARPIAS
       ================================================================== */
    'lug:m2_harpias': {
      txt: {
        desc: 'Um rochedo branco de excremento ao norte dos Sinos Mudos, onde as harpias fazem ninho e cantam com a voz de quem afogaram. O canto começa quando o barco passa da primeira pedra, e sempre chama pelo nome certo. No alto do rochedo há uma caverna que, dizem, guarda tudo o que os navios perdidos levavam.',
        clima: ['Aves grandes demais em círculos lentos.', 'Uma voz conhecida chama da rocha.', 'Penas cinzentas boiando na água, compridas como braços.'],
        sentidos: { cheiro: 'Excremento de ave e peixe podre.', som: 'O canto, que entra pela cera mesmo assim.', luz: 'Branco ofuscante da rocha suja.' },
        gente: 'Ninguém mora aqui. Barqueiros passam ao largo de ouvidos cheios de cera; os que vêm de propósito costumam ser loucos, órfãos de alguém ou contrabandistas.'
      },
      pontos: [
        { id: 'rh_cera', t: 'Pôr cera nos ouvidos antes de chegar perto', se: { flag: 'amb_veu_cera' }, txt: 'A cera abafa o mundo. O canto vira um zumbido, e o zumbido ainda tem a forma de um nome, mas não chega a ser nome. Dá para remar. Dá para pensar. Quase.' },
        { id: 'rh_ouvir', t: 'Escutar o canto de ouvido aberto', teste: { sv: 'sab', cd: 15 },
          ok: { txt: 'A voz chama por um nome de família, de alguém que o ouvinte perdeu. Diz que está com frio. Diz que é logo ali. E quem escuta, sabendo que é mentira, aguenta até o fim do verso e entende uma coisa: as harpias não inventam a voz. Elas guardaram.', fx: [{ xp: 100 }] },
          falha: { txt: 'A voz chama, e o corpo obedece antes da cabeça. Alguém do grupo segura pela roupa quando a água já está nos joelhos.', fx: [{ cond: 'amedrontado', em: 'ator' }, { dano: '1d6', t: 'frio', em: 'ator' }] } },
        { id: 'rh_luta', t: 'Enfrentar as harpias que descem', luta: { inim: [['harpia', 3]] } },
        { id: 'rh_bardo', t: '[Bardo] Cantar mais alto que elas', se: { classe: 'bardo' }, teste: { per: 'atuacao', cd: 15 },
          ok: { txt: 'Uma canção de remo, de coro, das que se cantam em terra. As harpias param no meio da palavra, confusas, e por um momento o rochedo inteiro escuta. Depois voltam a cantar, mais baixo, como quem perdeu uma discussão.', fx: [{ xp: 100 }] },
          falha: { txt: 'A voz falha no verso alto, e as harpias pegam o verso e o devolvem, perfeito, com a voz de quem cantou.' } }
      ],
      substitui: ['pontos'],
      encontros: ENC.ar,
      musica: 'explorar', luz: 'dia', perigo: 2
    },
    'lug:m2_harpias/alto': {
      n: 'Os Ninhos do Alto', chamada: 'Escalar até os ninhos e a boca da caverna', estrato: 'alto', variante: 'torre',
      txt: {
        desc: 'No alto do rochedo, os ninhos são montes de ossos de peixe, de pano de vela e de coisas de gente: um sapato, um gorro de pescador, um anzol de prata. Entre eles se abre a boca da caverna, escura e úmida, de onde sai um ar morno que cheira a fumaça e a gente. As harpias pousam em volta com as asas fechadas como mantos.',
        clima: ['Uma harpia arruma o ninho com cuidado de mãe.', 'Ar morno sai da caverna, contra o vento.', 'Um anel de ouro brilha entre ossos de peixe.'],
        sentidos: { cheiro: 'Ninho, sal e uma fumaça que não devia estar aqui.', som: 'Penas, e o canto baixinho, de quem ninava.', luz: 'Sol branco na rocha e a boca preta da caverna.' }
      },
      pontos: [
        { id: 'masmorra', t: 'Entrar nos Ninhos do Rochedo', acao: 'masmorra', k: 'mas', desc: 'Masmorra: os ninhos e as galerias do alto' },
        { id: 'rha_ninho', t: 'Revirar um ninho atrás do que os navios levavam', teste: { per: 'furtividade', cd: 14 },
          ok: { txt: 'Entre ossos e penas, um anel de ouro, uma bússola de bronze parada no sul, e uma carta lacrada endereçada a uma mulher de Porto Grilhão. A harpia do ninho volta e olha, sem atacar, como quem reconhece um ladrão de outro ladrão.', fx: [{ ouro: 35 }, { xp: 50 }] },
          falha: { txt: 'A harpia do ninho volta antes da hora e grita, com a voz de uma velha brava.', fx: [{ dano: '1d8', t: 'cort', em: 'ator' }] } },
        { id: 'rha_fumaca', t: 'Seguir o cheiro de fumaça para dentro da caverna', teste: { per: 'sobrevivencia', cd: 14 },
          ok: { txt: 'A caverna não termina: desce. Há degraus cavados na rocha, gastos por pés descalços, e marcas de ouro de lampião nas paredes, à altura dos olhos. Alguém usa este caminho com frequência, e cantando.', fx: [{ flag: 'amb_cat_harpias' }, { xp: 50 }] },
          falha: { txt: 'O ar morno some numa curva, e a caverna parece só caverna. As harpias, lá fora, começaram a cantar mais perto.' } }
      ],
      substitui: ['pontos'],
      encontros: ENC.harpias,
      musica: 'masmorra', luz: 'dia', perigo: 2
    },
    'lug:m2_harpias/subsolo': {
      n: 'A Garganta do Rochedo', chamada: 'Descer pela garganta de pedra por dentro do rochedo', estrato: 'subsolo', variante: 'gruta',
      txt: {
        desc: 'Por dentro, o rochedo é oco como um dente cariado: uma chaminé de pedra desce do alto até o nível do mar, com degraus cavados e marcas de ouro nas paredes. A cada volta da descida o canto das harpias fica para trás e outro canto começa a subir de baixo, de gente, com três notas iguais.',
        clima: ['Três notas iguais, muito longe, subindo pela pedra.', 'Uma marca de ouro na parede, à altura dos olhos.', 'O mar bate do outro lado da rocha, perto demais.'],
        sentidos: { cheiro: 'Sal, sebo de lampião e incenso doce.', som: 'O canto de baixo, e o próprio coração.', luz: 'Nenhuma, a não ser um brilho dourado lá no fundo.' }
      },
      pontos: [
        { id: 'rhs_marcas', t: 'Examinar as marcas de ouro nas paredes', teste: { per: 'religiao', cd: 14 },
          ok: { txt: 'Três pontos de ouro em linha, o do meio maior, sobre um olho aberto. Pintados com o dedo, muitas vezes, por muitas mãos. Quem desce por aqui marca a parede como quem se benze. Os ilhéus chamariam isso de coisa do Coro Dourado, e cuspiriam, ou não.', fx: [{ xp: 100 }] },
          falha: { txt: 'Manchas de ouro, de dedo. Parecem enfeite. Não parecem perigosas, e isso é o que mais incomoda.' } },
        { id: 'rhs_descer', t: 'Descer até onde a garganta encontra as grutas do mar', se: { flag: 'amb_cat_harpias' }, txt: 'A chaminé termina numa gruta de coral branco, com o teto alto cheio de bolsões de ar e o chão molhado de maré. Daqui para a frente, é outro lugar. Os de cera nos ouvidos chamam de Catábase.' },
        { id: 'rhs_achar', t: 'Procurar por onde a garganta continua', se: { semFlag: 'amb_cat_harpias' }, teste: { per: 'investigacao', cd: 15 },
          ok: { txt: 'Atrás de uma laje, os degraus continuam para baixo, e o canto de três notas fica mais claro. Alguém passou por aqui há pouco: o sebo de um lampião ainda está mole no chão.', fx: [{ flag: 'amb_cat_harpias' }, { xp: 50 }] },
          falha: { txt: 'Pedra, mais pedra, e o som que vem de lugar nenhum. A garganta guarda o segredo dela.' } }
      ],
      substitui: ['pontos', 'encontros'],
      encontros: [{ p: 1, g: [['harpia', 2]] }, { p: 1, g: [['cultista', 3]] }],
      musica: 'subsolo', luz: 'trevas', perigo: 1
    },

    /* ==================================================================
       CAIS DO CORAL
       ================================================================== */
    'lug:m2_cais_coral': {
      txt: {
        desc: 'Um braço de coral negro enfiado no mar do norte, liso como pedra polida. Ao longo dele, doze barcas de casco fundo pintadas de branco, sem lanterna nenhuma, balançam amarradas. Calafates de mãos pretas de piche trabalham em silêncio, e Vigias do Véu andam entre eles com água parada no lugar dos olhos.',
        clima: ['O cheiro de breu quente cobre até o do mar.', 'Uma barca branca é pintada de novo, embora já esteja branca.', 'Um Vigia para, olha a água, e segue.'],
        sentidos: { cheiro: 'Breu, piche e cal de pintar casco.', som: 'Martelos de calafate, ritmados, e nenhuma voz.', luz: 'O branco das barcas contra o preto do cais.' },
        gente: 'Calafates do Coral, Vigias, remadores convocados que ainda não sabem, e o Mestre de Barcas, de capa seca e botas que nunca molharam.'
      },
      historia: {
        fundacao: 'O cais cresceu do fundo na mesma noite em que o farol da Ilha do Farol foi apagado, dizem os nortenhos; antes dele as barcas saíam do palácio, e as ilhas viam a luz delas chegando.',
        ferida: 'Há doze barcas porque houve uma décima terceira. Uma noite ela saiu e não voltou, nem leve nem cheia, e o Coral nunca disse o que aconteceu. Desde então nenhuma barca branca sai com menos de dois Vigias a bordo.',
        agora: 'Os calafates trabalham dia e noite. Na véspera de cada lua nova, a capitã das barcas escolhe os remadores entre os pescadores das três ilhas do norte, e nenhum deles pode recusar duas vezes.',
        segredo: 'Um calafate velho, nascido na Ilha das Algas, conserta há trinta anos as barcas que levam a gente da ilha dele. Os outros calafates acham que é devoção. É outra coisa, e ele nunca conta.',
        quem: [
          { n: 'Olavo Preamar', papel: 'Mestre de Barcas, que comanda o cais', quer: 'que nenhuma barca saia atrasada enquanto ele viver', teme: 'ter de entrar numa delas' },
          { n: 'Eirlys Casco-Branco', papel: 'capitã das doze barcas', quer: 'remadores que não chorem no meio do caminho', teme: 'o dia em que ela mesma chorar' },
          { n: 'Domingos Calafate', papel: 'calafate velho, que conta tudo duas vezes', quer: 'que as barcas continuem precisando dele', teme: 'que alguém conte as barcas com mais cuidado que ele' }
        ]
      },
      pontos: [
        { id: 'cc_barcas', t: 'Contar as barcas brancas', txt: 'Doze. Depois, com calma, de novo: doze. Um calafate velho que passa conta junto, em voz baixa, e conta duas vezes, como se a segunda contagem pudesse dar outro número. Não dá.' },
        { id: 'cc_breu', t: 'Ajudar um calafate a vedar um casco', uma: 1, teste: { per: 'atletismo', cd: 12 },
          ok: { txt: 'Breu quente nas juntas, a espátula correndo, o casco ficando liso. O calafate agradece com a cabeça e conta as tábuas do casco em voz baixa, duas vezes, como quem confere uma coisa que só ele sabe.', fx: [{ ouro: 5 }, { xp: 50 }] },
          falha: { txt: 'O breu queima a mão e o casco fica pior do que estava. O calafate refaz em silêncio, sem reclamar, porque aqui ninguém reclama.', fx: [{ dano: '1d4', t: 'fogo', em: 'ator' }] } },
        { id: 'cc_vigia', t: 'Encarar um Vigia do Véu', teste: { sv: 'sab', cd: 14 },
          ok: { txt: 'O Vigia aguenta o olhar com água parada nos olhos. Depois, sem aviso, desvia, e segue a ronda. Um calafate solta o ar que estava prendendo.', fx: [{ xp: 50 }] },
          falha: { txt: 'O olhar do Vigia é frio como água funda. Dá vontade de pedir desculpa sem saber de quê.', fx: [{ cond: 'amedrontado', em: 'ator' }] } },
        { id: 'cc_quadro', t: 'Ler as ordens pregadas no mastro do cais', acao: 'quadro' }
      ],
      substitui: ['pontos'],
      encontros: ENC.coral,
      musica: 'cidade', luz: 'dia', perigo: 1
    },
    'lug:m2_cais_coral/ceu': {
      n: 'O Céu da Véspera', chamada: 'Olhar o céu por cima das barcas', estrato: 'ceu', variante: 'aereo',
      txt: {
        desc: 'O céu do norte é limpo e frio, e por isso a lua se vê bem daqui, melhor que em qualquer ilha. Os calafates não olham para cima: sabem de cor quantos dias faltam. Na véspera, quando a lua some, o céu fica de um preto sem fundo, e as barcas saem por baixo dele sem nenhuma luz.',
        clima: ['Uma unha de lua sobre o mar.', 'Estrelas demais, e frias.', 'Uma gaivota sozinha, voando para o sul.']
      },
      pontos: [
        { id: 'ccc_lua', t: 'Medir a lua com o polegar, como os calafates', teste: { per: 'natureza', cd: 11 },
          ok: { txt: 'Um polegar de lua: três noites. O calafate do lado faz a mesma conta e volta ao trabalho mais depressa.', fx: [{ xp: 25 }] },
          falha: { txt: 'A lua não cabe na conta. Um calafate ri sem graça: "Ela cabe quando quer."' } },
        { id: 'ccc_estrela', t: 'Procurar a estrela dos barqueiros', txt: 'Os barqueiros de noite sem lua se guiam por uma estrela que chamam de Sandália de Hodeu, baixa, ao sul. Os contrabandistas deixam uma escama no cais para ele antes de sair. Os do Coral não precisam: as barcas brancas sabem o caminho.' }
      ],
      substitui: ['pontos'],
      musica: 'ceu', luz: 'dia', perigo: 0
    },
    'lug:m2_cais_coral/alto': {
      n: 'O Mastro de Vigia', chamada: 'Subir ao mastro de vigia do cais', estrato: 'alto', variante: 'torre',
      txt: {
        desc: 'Um galho de coral negro alto como três mastros, com uma gávea de tábuas no topo, de onde os Vigias olham o mar do norte. Lá de cima se vê o caminho que as barcas fazem: uma linha reta para o sul, sem curva nenhuma, que nenhum barco de pesca usa.',
        clima: ['A gávea balança.', 'Uma corda nova amarrada sobre uma velha.', 'O caminho das barcas, marcado na água por uma faixa mais lisa.']
      },
      pontos: [
        { id: 'cca_caminho', t: 'Seguir com os olhos o caminho das barcas', teste: { per: 'percepcao', cd: 14 },
          ok: { txt: 'A faixa lisa vai reta para o sul, por cima da água funda, e some antes do horizonte numa direção em que não há ilha nenhuma no mapa. Só mar. Só mar e o lado do centro do mundo.', fx: [{ xp: 50 }] },
          falha: { txt: 'O mar é igual para todo lado. Só os Vigias sabem ver a faixa, e não ensinam.' } },
        { id: 'cca_vigia', t: 'Esperar a troca de Vigias', txt: 'O Vigia que desce não fala com o que sobe. Cada um passa pelo outro na escada de coral como se o outro fosse vento. Um calafate, lá embaixo, diz que eles não se conhecem: cada Vigia é de uma ilha, e as ilhas não se perdoam.' }
      ],
      substitui: ['pontos'],
      encontros: [{ p: 1, g: [['s_vigia_coral', 1]] }],
      musica: 'alto', luz: 'dia', perigo: 1
    },
    'lug:m2_cais_coral/interior': {
      n: 'O Refeitório dos Calafates', chamada: 'Entrar no refeitório comprido dos calafates', estrato: 'interior', variante: 'salao',
      txt: {
        desc: 'Um galpão comprido de madeira de naufrágio, com uma mesa só e um fogo no fundo, onde os calafates comem em turno, sem tirar o piche das mãos. Não se conversa: come-se. Na parede, um quadro de giz com os nomes das barcas e, ao lado, uma conta de dias que alguém apaga e reescreve toda manhã.',
        clima: ['Mãos pretas de piche segurando pão branco.', 'Um calafate dorme sentado, de colher na mão.', 'O giz do quadro está quase no fim.'],
        sentidos: { cheiro: 'Breu, caldo e suor.', som: 'Colheres em tigela de madeira.', luz: 'O fogo do fundo e a luz cinza da porta.' }
      },
      pontos: [
        { id: 'ccr_comer', t: 'Sentar e comer com os calafates', fx: [{ cura: '1d6', em: 'todos' }], txt: 'O caldo é ralo e quente. Ninguém pergunta quem é o grupo, porque aqui todo mundo é do Coral até prova em contrário. O calafate do lado, um velho que conta tudo duas vezes, divide o pão em duas metades exatas e dá uma.' },
        { id: 'ccr_quadro', t: 'Ler o quadro de giz', teste: { per: 'investigacao', cd: 13 },
          ok: { txt: 'Doze nomes de barca, todos de virtude: Paciência, Conta Justa, Maré Mansa. Embaixo, numa letra miúda que não é a do mestre, um décimo terceiro nome, apagado e reescrito tantas vezes que o giz afundou na madeira. Não se lê mais. Alguém insiste em escrever.', fx: [{ xp: 50 }] },
          falha: { txt: 'Nomes de barca e uma conta de dias. Nada que um estranho deva ler, dizem os olhos do calafate mais perto.' } },
        { id: 'ccr_pausa', t: 'Descansar perto do fogo do fundo', descanso: 'curto' }
      ],
      substitui: ['pontos'],
      musica: 'taverna', luz: 'penumbra', perigo: 0
    },
    'lug:m2_cais_coral/subsolo': {
      n: 'Os Porões do Cais', chamada: 'Descer aos porões debaixo do braço de coral', estrato: 'subsolo', variante: 'masmorra',
      txt: {
        desc: 'Debaixo do cais o coral é oco, cheio de câmaras que a maré enche e esvazia. É ali que o Coral guarda o que não deve ser visto em cima: cordas vermelhas, pedras sobressalentes, e às vezes gente. Os Vigias descem com lanternas tapadas, e o que sobe deles é só o barulho das botas.',
        clima: ['Cordas vermelhas enroladas em pilhas.', 'A maré entra por uma fresta com um assobio.', 'Uma lanterna tapada deixa passar um fio de luz verde.'],
        sentidos: { cheiro: 'Corda molhada e coral vivo.', som: 'Água entrando e saindo, como respiração.', luz: 'Nenhuma.' }
      },
      pontos: [
        { id: 'masmorra', t: 'Entrar nos Porões do Cais', acao: 'masmorra', k: 'mas', desc: 'Masmorra: os porões do Coral' },
        { id: 'ccs_cordas', t: 'Examinar as cordas vermelhas', teste: { per: 'investigacao', cd: 13 },
          ok: { txt: 'Corda nova, tingida com alga vermelha, trançada por cordoeiros de fora. Cada rolo tem um nó de selo do Coral e o nome de uma ilha. Não há rolo para a Ilha da Torre de Coral, nem para a do Naufrágio do Rei. E há um rolo a mais, sem nome de ilha nenhum.', fx: [{ xp: 50 }] },
          falha: { txt: 'Corda vermelha. Muita. Mexer nelas dá uma sensação ruim nas mãos, e o grupo deixa onde estava.' } }
      ],
      substitui: ['pontos', 'encontros'],
      encontros: ENC.coral,
      musica: 'masmorra', luz: 'trevas', perigo: 2
    },

    /* ==================================================================
       ILHA DO FAROL
       ================================================================== */
    'lug:ilha_farol': {
      txt: {
        desc: 'Uma pedra cinzenta com casas de pescador grudadas como cracas, e no alto a torre branca do farol, sem luz, com a lanterna coberta por uma lona negra amarrada com correntes. Na praia, em fila, as pedras furadas do tamanho de um homem esperam a próxima lua nova. Estranhos na lua nova dão azar, e os pescadores olham de lado.',
        clima: ['A lona do farol estala ao vento.', 'Uma pedra furada tem uma corda nova enrolada.', 'Mergulhadores de pérola comem carne num canto, e todos fingem não sentir o cheiro.'],
        sentidos: { cheiro: 'Peixe seco, carne assada de mergulhador e piche.', som: 'Correntes batendo na torre do farol.', luz: 'A torre branca, morta, contra o céu.' },
        gente: 'Pescadores, mergulhadores de pérola que comem carne e dormem mal, uma faroleira cega, o patrão da ilha, e as mães que já sabem a data da próxima lua.'
      },
      historia: {
        fundacao: 'A ilha nasceu em volta do farol, não o contrário: quando as montanhas viraram ilhas, a primeira coisa que os sobreviventes fizeram foi acender um fogo no ponto mais alto, para os barcos acharem as pontas de pedra no escuro.',
        ferida: 'Há trezentos anos, por ordem da Imperatriz, o farol foi apagado e coberto. Na única noite em que alguém o acendeu de novo, dizem, todos os afogados subiram até a luz. Acender o farol virou a pior heresia das ilhas.',
        agora: 'A ilha vive de bacalhau e de pérola, e gira em volta da lua nova. O faroleiro-mor tira a sorte nas três ilhas do meio, e a faroleira cega guarda, há cinquenta anos, a chave de uma luz que não pode acender.',
        segredo: 'Os mergulhadores mais velhos dizem que, debaixo do farol, no fundo, há outro farol, de mármore, mais antigo, com a escada ainda inteira, e que de lá embaixo a torre de cima parece um dedo apontando o caminho de volta.',
        quem: [
          { n: 'Ifan Chave-Fria', papel: 'faroleiro-mor, que tira a sorte da lua nova nas três ilhas', quer: 'nunca errar a conta de ninguém', teme: 'que um dia o seixo preto seja tirado para ele, que não tem família' },
          { n: 'Benvinda', papel: 'faroleira cega, guarda da chave', quer: 'morrer com a chave no bolso e a consciência limpa', teme: 'que alguém descubra o que ela faz com a chave nas noites sem lua' },
          { n: 'Odete Remo', papel: 'velha mergulhadora que joga uma coisa no mar por dia', quer: 'não esquecer o caminho', teme: 'o dia em que não tiver mais nada para jogar' }
        ]
      },
      pontos: [
        { id: 'if_lona', t: 'Olhar a lona negra do farol de perto', txt: 'É lona de vela tingida, trocada toda primavera, amarrada com correntes de ferro presas em argolas chumbadas na pedra. Cada argola tem um selo de coral. Ninguém da ilha toca na lona: só os do Coral, que vêm de barco trocá-la, e que não olham para cima enquanto trocam.' },
        { id: 'if_odete', t: 'Acompanhar a velha que joga coisas no mar', teste: { per: 'intuicao', cd: 12 },
          ok: { txt: 'Hoje é um pente de osso. Odete Remo joga do alto da pedra, conta até sete e só então sai. "Para não esquecer o caminho", explica, sem explicar. "Um dia eu vou atrás. Quero saber por onde."', fx: [{ xp: 25 }] },
          falha: { txt: 'A velha joga o pente e vai embora sem olhar para ninguém. Na ilha, ninguém pergunta à Odete. É de mau gosto, e dá azar.' } },
        { id: 'if_pescar', t: 'Ajudar a tirar uma rede de bacalhau', teste: { per: 'atletismo', cd: 12 },
          ok: { txt: 'A rede vem pesada, prata e viva. O primeiro peixe torto vai de volta para Enosor, sem olhar; o primeiro da semana vai para a viúva da casa ao lado. O resto é dividido, e uma parte vem para o grupo, como manda a lei do hóspede.', fx: [{ ouro: 4 }, { cura: '1d6', em: 'todos' }] },
          falha: { txt: 'A rede escapa, e com ela metade do peixe. Os pescadores não dizem nada, e é pior do que se dissessem.' } },
        { id: 'if_loja', t: 'Ver o que se vende no mercado do farol', loja: 'farol' }
      ],
      substitui: ['pontos'],
      musica: 'cidade', luz: 'dia', perigo: 0
    },
    'lug:ilha_farol/ceu': {
      n: 'O Céu sem Farol', chamada: 'Olhar o céu escuro em volta da torre apagada', estrato: 'ceu', variante: 'aereo',
      txt: {
        desc: 'À noite, sem farol, o céu da ilha é o mais escuro das Marés. As estrelas parecem mais perto, e os pescadores aprenderam a navegar por elas como os avós navegavam pela luz. Nas noites de lua nova, nem estrela: só a torre branca, que de alguma forma se vê mesmo no breu.',
        clima: ['A torre branca aparece no escuro, sem luz nenhuma.', 'Uma estrela cadente cai para o lado do palácio.', 'O céu e o mar têm a mesma cor, e não se sabe onde um termina.']
      },
      pontos: [
        { id: 'ifc_estrelas', t: 'Aprender a navegar pelas estrelas, como os pescadores', teste: { per: 'sobrevivencia', cd: 13 },
          ok: { txt: 'Três estrelas em fila são o Remo; a vermelha baixa é o Olho de Enosor; e a que não se mexe, ao norte, é o Cravo, onde a rede do céu está presa. Com isso se volta para casa. Sem isso, se volta para o fundo.', fx: [{ xp: 50 }, { flag: 'amb_veu_estrelas' }] },
          falha: { txt: 'As estrelas são muitas e todas iguais. Um pescador velho dá de ombros: quem não nasceu aqui navega de dia.' } },
        { id: 'ifc_torre', t: 'Ficar olhando a torre branca no escuro', teste: { sv: 'sab', cd: 12 },
          ok: { txt: 'A torre não brilha. Só é mais clara que o resto, como um osso numa praia de noite. Olhando muito, dá a impressão de que alguém, lá em cima, está olhando de volta, e espera.', fx: [{ xp: 25 }] },
          falha: { txt: 'A torre parece crescer no escuro. Quem olhou demais desce para dormir e não consegue.' } }
      ],
      substitui: ['pontos'],
      musica: 'ceu', luz: 'trevas', perigo: 0
    },
    'lug:ilha_farol/alto': {
      n: 'O Morro do Farol', chamada: 'Subir o caminho de pedra até a porta do farol', estrato: 'alto', variante: 'torre',
      txt: {
        desc: 'Um caminho de pedra em zigue-zague sobe da vila até a torre, gasto no meio por trezentos anos de faroleiros que subiam para olhar a lona e desciam. A porta do farol é de ferro, com três fechaduras e um selo de coral sobre cada uma. Do morro se vê a praia inteira e a fila das pedras furadas, como dentes.',
        clima: ['O vento empurra para o lado da porta.', 'Um selo de coral rachado, colado de novo com breu.', 'Lá embaixo, uma mulher varre a areia em volta das pedras.'],
        sentidos: { cheiro: 'Vento e ferro enferrujado.', som: 'As correntes da lona batendo, lá em cima.', luz: 'O céu aberto e a sombra da torre na pedra.' }
      },
      pontos: [
        { id: 'ifa_porta', t: 'Ler o que está gravado na porta de ferro', teste: { per: 'historia', cd: 13 },
          ok: { txt: '"Por ordem de quem governa as Marés: esta luz não acende. Quem acender paga ao Véu." E embaixo, mais velho, quase apagado pelo sal: um verso dos oráculos da concha, dos que servem para os dois lados. "A luz que guia os vivos também guia os outros."', fx: [{ xp: 50 }] },
          falha: { txt: 'Letras comidas de sal e um selo do Coral. Não é preciso ler: a ilha inteira sabe o que diz.' } },
        { id: 'ifa_praia', t: 'Contar as pedras furadas da praia, daqui de cima', txt: 'Uma por família, em fila, do tamanho de um homem, cada uma com a corda nova enrolada. Daqui de cima parecem pequenas. Na praia, perto delas, uma mulher varre a areia todos os dias, para que a pedra da família dela fique limpa, e não diz por quê.' }
      ],
      substitui: ['pontos'],
      musica: 'alto', luz: 'dia', perigo: 0
    },
    'lug:ilha_farol/interior': {
      n: 'O Farol Cego', chamada: 'Entrar no Farol Cego', estrato: 'interior', variante: 'taverna',
      txt: {
        desc: 'A taverna da ilha tem o nome que todo mundo usa para o farol, e serve chá sem parar: o dono enche a caneca antes que ela esvazie. Na parede, pendurados em pregos, os remos de barcos que não voltaram, cada um com um nome entalhado. No canto mais escuro, sempre alguém de capa molhada que não é da ilha.',
        clima: ['O chá vem antes do pedido.', 'Uma viúva entra e a sala inteira se levanta.', 'No canto escuro, um homem de olho de vidro bebe água.'],
        sentidos: { cheiro: 'Chá preto, lã e sal.', som: 'Vozes baixas e o mar na janela.', luz: 'Lamparina de óleo de baleia.' },
        gente: 'Pescadores, mergulhadores de pérola, viúvas servidas primeiro e sem pagar, e contrabandistas de passagem.'
      },
      pontos: [
        { id: 'ifi_viuva', t: 'Levantar quando a viúva entrar, como todos', fx: [{ rep: 'povo', v: 1 }], uma: 1, txt: 'A sala se levanta, o grupo também. A viúva passa sem olhar para ninguém, senta, e o dono serve primeiro, sem cobrar. Depois, quando todos já sentaram, ela faz um aceno pequeno de cabeça na direção do grupo. É raro. Os pescadores percebem.' },
        { id: 'ifi_canto', t: 'Sentar no canto escuro com o homem de capa molhada', teste: { per: 'enganacao', cd: 14 },
          ok: { txt: 'Ele finge que não está ali para nada e, no fim, oferece um lugar num barco "para o continente, na próxima noite sem lua, para quem precisa". Cobra caro. Não pergunta quem precisa. Diz só: "Quantos no barco?" E espera a resposta certa, que o grupo ainda não sabe.', fx: [{ xp: 50 }] },
          falha: { txt: 'O homem de capa paga a conta e sai sem terminar a água. No Farol Cego, estranho que senta no canto dos contrabandistas é Coletor até prova em contrário.' } },
        { id: 'rumores', t: 'Ouvir as mesas', acao: 'rumores' },
        { id: 'dormir', t: 'Pedir um quarto que dá para a terra', acao: 'estalagem' }
      ],
      substitui: ['pontos'],
      musica: 'taverna', luz: 'penumbra', perigo: 0
    },
    'lug:ilha_farol/subsolo': {
      n: 'As Locas dos Mergulhadores', chamada: 'Descer às locas de pedra debaixo do cais', estrato: 'subsolo', variante: 'gruta',
      txt: {
        desc: 'Debaixo do cais, a maré cavou locas na pedra, grutinhas baixas onde os mergulhadores de pérola guardam as cestas, treinam o fôlego e dormem quando não querem voltar para casa. As paredes têm riscos: quanto tempo cada um aguentou debaixo d\'água, ano por ano, até o risco parar.',
        clima: ['Um mergulhador prende o fôlego sentado, de olhos abertos.', 'Cestas de pérola vazias penduradas.', 'A maré entra até o tornozelo e sai.'],
        sentidos: { cheiro: 'Alga, carne fria e pedra molhada.', som: 'A respiração lenta de quem treina.', luz: 'A luz verde que entra pela boca da loca.' }
      },
      pontos: [
        { id: 'ifs_folego', t: 'Treinar o fôlego com os mergulhadores', teste: { sv: 'con', cd: 13 },
          ok: { txt: 'Uma contagem inteira de cem, de olhos abertos debaixo d\'água, olhando o verde. O mergulhador mais velho risca a parede com o nome de quem aguentou, ao lado dos outros. "Agora você é da loca", diz. "Não conta para ninguém."', fx: [{ xp: 50 }, { flag: 'amb_veu_folego' }] },
          falha: { txt: 'A água entra pelo nariz no setenta. Sair tossindo é o batismo de todo mundo, dizem os mergulhadores, e riem, e dão um pedaço de carne.', fx: [{ dano: '1d4', t: 'cont', em: 'ator' }] } },
        { id: 'ifs_riscos', t: 'Ler os riscos que param', txt: 'Um nome, um risco por ano, cada risco mais comprido que o outro, até que o último é curto, e depois não há mais. Os mergulhadores não comentam. Quem pesca pérola come carne e dorme mal, e um dia não volta do verde.' },
        { id: 'ifs_fundo', t: 'Mergulhar até ver o fundo debaixo do farol', se: { flag: 'amb_veu_folego' }, uma: 1, teste: { per: 'percepcao', cd: 15 },
          ok: { txt: 'Lá embaixo, onde a luz quase não chega, uma escada de mármore cinzento desce em espiral em volta de uma torre afogada, mais velha e mais larga que a de cima. Na ponta dela, de boca para o alto, uma bacia de bronze vazia, do tamanho de uma casa. O farol de antes do mar.', fx: [{ xp: 150 }] },
          falha: { txt: 'O verde engole tudo a dez braças. O peito aperta, e é hora de subir.' } }
      ],
      substitui: ['pontos', 'encontros'],
      encontros: [{ p: 1, g: [['srd_merrow', 2]] }, { p: 1, g: [['afogado', 2]] }],
      musica: 'subsolo', luz: 'penumbra', perigo: 1
    },

    /* ==================================================================
       ILHOTA DAS PEDRAS FURADAS
       ================================================================== */
    'lug:m2_pedreira_furos': {
      txt: {
        desc: 'Uma rocha cinza sem árvore nem sombra, coberta por um pó fino que entra nos dentes. O barulho dos cinzéis não para. Ao longo da praia esperam as pedras do Tributo, todas do mesmo tamanho, todas com um furo para a corda e o peso certo para não deixar subir. Não há berço nem brinquedo na ilhota: nenhum canteiro quis ter filhos.',
        clima: ['Pó cinza no cabelo de todo mundo.', 'Um cinzel para, e todos olham, e ele recomeça.', 'Nas costas de uma pedra da praia, nomes gravados miúdos.'],
        sentidos: { cheiro: 'Pó de pedra e suor.', som: 'Cinzel, cinzel, cinzel.', luz: 'Sol branco refletido na rocha cinza.' },
        gente: 'Canteiros velhos e velhas, cinzentos de pó dos pés à cabeça, que não levantam os olhos do cinzel.'
      },
      historia: {
        fundacao: 'Antes de o mar subir, daqui saía a pedra cinzenta dos templos das encostas: as colunas de fuste sulcado que hoje os mergulhadores visitam no fundo foram cortadas nesta ilhota, quando ela ainda era o ombro de uma montanha.',
        ferida: 'Quando veio do palácio a primeira encomenda de pedra furada, o mestre de então recusou e foi o primeiro a sair no bote sem remos. O mestre seguinte aceitou. Desde então a ilhota talha uma pedra por ilha por lua, e ninguém aqui teve filhos de propósito.',
        agora: 'Bastião Cinzel comanda a pedreira e mede cada pedra na balança de bronze. Foi Estêvão Pedreiro, que talhou mil pedras e um dia parou, quem começou a gravar nas costas das pedras da praia os nomes que não se dizem, e a ajudar os barcos que saem em noite sem lua.',
        segredo: 'Os canteiros erram de propósito, uma vez por ano, o peso de uma pedra: um dedo mais leve. Ninguém sabe qual pedra, nem quem erra. Todos sabem que existe.',
        quem: [
          { n: 'Bastião Cinzel', papel: 'mestre da pedreira', quer: 'que a balança nunca minta, porque é a única coisa justa que ele tem', teme: 'a encomenda que vier com um nome que ele conhece' },
          { n: 'Perpétua Pó', papel: 'a canteira mais velha, que afia os cinzéis', quer: 'ensinar a alguém de fora o ofício bom, o dos templos', teme: 'que o ofício bom morra com ela' }
        ]
      },
      pontos: [
        { id: 'pf_nomes', t: 'Ler os nomes gravados nas costas das pedras', teste: { per: 'investigacao', cd: 12 },
          ok: { txt: 'Miúdos, fundos, um embaixo do outro, cada um com o nome da ilha ao lado: Caetano, das Algas; Rosário, dos Sinos; um nome de peixe riscado e o nome de verdade escrito por cima. Quem começou foi Estêvão Pedreiro, de noite, quando o cinzel dos outros parava. Ele não pediu segredo. Pediu só que ninguém apagasse.', fx: [{ xp: 100 }, { flag: 'amb_veu_estevao' }] },
          falha: { txt: 'Riscos miúdos que o pó já começou a encher. Um canteiro que passa joga areia por cima sem querer, ou querendo.' } },
        /* Estêvão Pedreiro (js/martires_3.js): preso, espera a lua nova na Ilha do Farol; salvo, mora no farol e não
           sai de lá; morto, fica o canto dele na praia */
        { id: 'pf_estevao', t: 'Procurar o homem de mãos enormes que não talha', se: [{ semFlag: 'mr_estevao_morto' }, { semFlag: 'mr_estevao_preso' }, { semFlag: 'mr_estevao_salvo' }], txt: 'Estêvão Pedreiro sorri com os olhos e mostra uma pedra da praia sem furo nenhum. "Esta aqui é teimosa", diz. "Vai ser um bom muro." E volta a gravar. Não fala do Tributo. Fala das pedras como quem fala de parentes.' },
        { id: 'pf_estevao_ilha', t: 'Procurar o homem de mãos enormes que não talha', se: [{ flag: 'mr_estevao_preso' }, { semFlag: 'mr_estevao_morto' }, { semFlag: 'mr_estevao_salvo' }], txt: 'O canto dele na praia está vazio. Perpétua Pó diz, sem parar de afiar, que ele pegou um barco para a Ilha do Farol, para terminar uma pedra que tinha deixado pela metade. "Foi conversando com ela", diz. "Não quis que ninguém fosse junto."' },
        { id: 'pf_estevao_farol', t: 'Procurar o homem de mãos enormes que não talha', se: [{ flag: 'mr_estevao_salvo' }, { semFlag: 'mr_estevao_morto' }], txt: 'Bastião Cinzel aponta com o queixo o lado da Ilha do Farol. "Mora lá agora, na casa do faroleiro, e não sai de lá", diz. "Dizem que tapa os furos das pedras velhas com argamassa, uma por uma." E pesa a pedra seguinte duas vezes, sem precisar.' },
        { id: 'pf_estevao_canto', t: 'Olhar o canto da praia onde o homem de mãos enormes gravava', se: { flag: 'mr_estevao_morto' }, txt: 'No canto da praia onde ele gravava, os canteiros não põem pedra nenhuma. Desviam dali com o carrinho, sem combinar. E de noite alguém continua gravando nomes nas costas das pedras, em letra mais fraca, de quem ainda está aprendendo.' },
        { id: 'pf_perpetua', t: 'Pedir a Perpétua que ensine o corte de antes', uma: 1, teste: { per: 'historia', cd: 13 },
          ok: { txt: 'Ela mostra como se tira o sulco de uma coluna: um golpe inclinado, outro reto, e paciência de rede. "Assim cortavam para os deuses", diz. "Agora corto para o mar." E deixa o grupo levar uma lasca com o sulco começado, como lembrança.', fx: [{ xp: 100 }] },
          falha: { txt: 'O cinzel escorrega e a lasca sai torta. Perpétua ri, a primeira risada que se ouve na ilhota. "Também era assim comigo, no começo do mundo."' } },
        { id: 'pf_quadro', t: 'Ler o que foi deixado preso por uma pedra na praia', acao: 'quadro' }
      ],
      substitui: ['pontos'],
      musica: 'cidade', luz: 'dia', perigo: 0
    },
    'lug:m2_pedreira_furos/ceu': {
      n: 'O Céu de Pó', chamada: 'Olhar o céu através do pó da pedreira', estrato: 'ceu', variante: 'aereo',
      txt: {
        desc: 'O pó da pedreira sobe e fica no ar como neblina, e o sol atravessa cinza. De longe, das outras ilhas, a ilhota parece fumegar o tempo todo. Ao entardecer, quando os cinzéis param, o pó baixa e o céu limpa de repente, e os canteiros sentam para olhar, porque é a única hora bonita do dia.',
        clima: ['O sol cinza atrás do pó.', 'O céu limpa quando o último cinzel para.', 'Uma gaivota pousa numa pedra furada e não fica.']
      },
      pontos: [
        { id: 'pfc_tarde', t: 'Sentar com os canteiros na hora em que o pó baixa', fx: [{ cura: '1d4', em: 'todos' }], txt: 'Ninguém fala. O céu vai de cinza a rosa, de rosa a um azul de mar fundo. Bastião Cinzel olha para cima com o rosto todo de pó e, por um instante, parece um homem que ainda vai ter uma vida.' },
        { id: 'pfc_sinal', t: 'Procurar o presságio que os canteiros temem', teste: { per: 'religiao', cd: 13 },
          ok: { txt: 'Uma nuvem comprida com um furo no meio, por onde passa a luz. Os canteiros a chamam de pedra do céu. Quando ela aparece, alguém da ilhota deixa o ofício. Hoje ela está lá, sobre o mar do sul, e todos fingem não ver.', fx: [{ xp: 50 }] },
          falha: { txt: 'Nuvens e pó. O presságio, se havia, passou.' } }
      ],
      substitui: ['pontos'],
      musica: 'ceu', luz: 'dia', perigo: 0
    },
    'lug:m2_pedreira_furos/alto': {
      n: 'O Alto da Pedreira', chamada: 'Subir à crista de onde se corta a pedra', estrato: 'alto', variante: 'telhado',
      txt: {
        desc: 'A crista da ilhota é a borda da pedreira: degraus de corte, gigantescos, descendo até o mar, cada um com as marcas de um século de cinzel. Do alto se vê o estreito e, do outro lado, a Ilha das Viúvas, com as redes estendidas. As viúvas olham para cá. Os canteiros não olham para lá.',
        clima: ['O vento levanta o pó em redemoinho.', 'Um bloco cortado pela metade, abandonado.', 'As redes da outra ilha, brancas de sol.']
      },
      pontos: [
        { id: 'pfa_bloco', t: 'Ver o bloco abandonado pela metade', txt: 'Um bloco de pedra do tamanho de uma casa, cortado até a metade com o sulco de coluna de templo, e largado. Dizem que foi a última coluna para os deuses, cortada na noite em que o mar subiu. Ninguém nunca terminou, e ninguém deixa mexer.' },
        { id: 'pfa_viuvas', t: 'Acenar para a Ilha das Viúvas', teste: { per: 'intuicao', cd: 12 },
          ok: { txt: 'Uma das viúvas, lá longe, levanta a mão. Não é aceno: é a mão aberta, parada, como quem mostra que não segura nada. Perpétua, ao lado, explica: "Elas sabem quem talha. Não odeiam. Só mostram a mão."', fx: [{ xp: 25 }] },
          falha: { txt: 'Lá longe, as viúvas continuam remendando. Daqui, ninguém responde aceno.' } }
      ],
      substitui: ['pontos'],
      musica: 'alto', luz: 'dia', perigo: 0
    },
    'lug:m2_pedreira_furos/interior': {
      n: 'A Oficina da Balança', chamada: 'Entrar na oficina onde as pedras são pesadas', estrato: 'interior', variante: 'oficina',
      txt: {
        desc: 'Uma oficina de pedra sem janela, com uma balança de bronze no meio, de braço comprido, e prateleiras de pesos marcados. Cada pedra do Tributo passa por aqui antes de ir para a praia. Na parede, riscados a cinzel, os nomes de todos os mestres, e ao lado do primeiro, um bote desenhado sem remos.',
        clima: ['O braço da balança oscila sozinho.', 'Pesos de pedra em fila, do maior para o menor.', 'Um cinzel novo, ainda sem pó.'],
        sentidos: { cheiro: 'Bronze e pó.', som: 'O tique do braço da balança.', luz: 'Uma lamparina presa no teto.' }
      },
      pontos: [
        { id: 'pfi_balanca', t: 'Pesar uma pedra com Bastião', teste: { per: 'investigacao', cd: 14 },
          ok: { txt: 'O braço baixa e para no risco. Bastião confere duas vezes e escreve o peso a giz na pedra. Depois, sem olhar, pega o peso menor da prateleira, o de um dedo, e o gira na mão como quem pensa. Devolve ao lugar. "Hoje não", diz, para ninguém.', fx: [{ xp: 100 }] },
          falha: { txt: 'O braço não para. Bastião tira a pedra, sopra o pó da balança e começa de novo, sozinho. Aqui ninguém de fora pesa pedra.' } },
        { id: 'pfi_mestres', t: 'Ler os nomes dos mestres na parede', txt: 'Vinte e três nomes. O primeiro tem um bote sem remos desenhado ao lado. O segundo tem só uma data. O vigésimo terceiro é Bastião, e o espaço embaixo do nome dele está liso, esperando, como uma pedra sem furo.' }
      ],
      substitui: ['pontos'],
      musica: 'interior', luz: 'penumbra', perigo: 0
    },
    'lug:m2_pedreira_furos/subsolo': {
      n: 'A Pedreira Funda', chamada: 'Descer à galeria onde se corta a pedra boa', estrato: 'subsolo', variante: 'mina',
      txt: {
        desc: 'A pedra boa, a de antes, está embaixo: uma galeria cavada para dentro da ilhota, que desce abaixo do nível do mar e sua água salgada pelas paredes. Os canteiros só descem para a pedra dos templos, e há séculos ninguém corta templo. Lá dentro, colunas cortadas pela metade, de pé, esperando.',
        clima: ['Água salgada escorrendo da parede.', 'Uma coluna cortada pela metade, de pé.', 'Um eco de cinzel que ninguém está batendo.'],
        sentidos: { cheiro: 'Sal e pedra fria.', som: 'O mar do outro lado da rocha.', luz: 'Nenhuma.' }
      },
      pontos: [
        { id: 'pfs_eco', t: 'Seguir o eco de cinzel', teste: { per: 'percepcao', cd: 15 },
          ok: { txt: 'No fundo da galeria, uma parede onde alguém está cortando, devagar, há anos, um nicho de templo. Ninguém lá. Só o nicho, pela metade, e um cinzel deixado no chão, limpo. Ao lado, riscado: "para quando voltarem".', fx: [{ xp: 100 }] },
          falha: { txt: 'O eco vem de toda parte e de lugar nenhum. A água escorre mais forte, e é hora de subir.' } },
        { id: 'pfs_colunas', t: 'Passar a mão nos sulcos das colunas de antes', txt: 'Os sulcos são perfeitos, mais perfeitos que qualquer pedra furada da praia. Quem cortou isto cortava para alguém que ia olhar. A pedra está fria e, ainda assim, parece trabalho de mão quente.' }
      ],
      substitui: ['pontos', 'encontros'],
      encontros: [{ p: 1, g: [['srd_elemental_agua', 1]], nv: [6, 10] }, { p: 1, g: [['afogado', 2]] }],
      musica: 'subsolo', luz: 'trevas', perigo: 1
    },

    /* ==================================================================
       ILHA DOS SALGADORES
       ================================================================== */
    'lug:m2_salgadores': {
      txt: {
        desc: 'Uma fileira de galpões compridos de madeira escura, de costas para o vento, e dentro deles barris empilhados até o teto. Em cada tampa, um nome a giz e uma data. Nas outras ilhas os afogados que o mar devolve são queimados na praia; aqui são salgados, para que as famílias tenham onde bater.',
        clima: ['Uma família rema até o cais com flores e um bolo.', 'De dentro de um galpão, uma pancada surda, de baixo para cima.', 'Mãos brancas de sal, rachadas até sangrar.'],
        sentidos: { cheiro: 'Sal grosso e madeira encharcada.', som: 'Nós de dedo batendo em tampa de barril, e alguém contando novidades.', luz: 'Cinza, com reflexo branco de sal.' },
        gente: 'Salgadores de mãos rachadas, famílias que vêm no aniversário dos seus mortos, e uma moça que escreve nomes a giz com a letra mais bonita das Marés.'
      },
      historia: {
        fundacao: 'A ilha foi o primeiro lugar das Marés a receber sal de Sahrim, no tempo em que os gnomos ainda compravam pérola em troca. Um salgador de bacalhau, viúvo, salgou o corpo da mulher que o mar devolveu, para não ter de queimá-la, e os vizinhos fizeram igual.',
        ferida: 'Numa primavera de sal ruim, metade dos barris começou a bater ao mesmo tempo. A ilha passou uma semana sem dormir, salgando de novo, um por um, de noite, e os que não deu tempo foram queimados na praia, com os nomes. Os salgadores ainda contam essa semana em voz baixa.',
        agora: 'O sal vem de contrabando, por uma rota que muda toda lua. Quando o contrabandista atrasa, os barris com pouco sal começam a bater, e o Mestre Silvestre sabe de cor quanto sal cada morto ainda tem.',
        segredo: 'No último galpão há barris sem nome, só com a data, que nenhuma família vem visitar. Nazaré Giz escreve neles, todo aniversário, um nome inventado, para que ninguém fique sem nome.',
        quem: [
          { n: 'Silvestre Salmoura', papel: 'mestre dos salgadores', quer: 'que o sal nunca falte enquanto houver nome escrito numa tampa', teme: 'a próxima semana sem dormir' },
          { n: 'Amparo Cordame', papel: 'viúva que vem bater na tampa do marido', quer: 'contar a ele a novidade que ela ainda não teve coragem de contar', teme: 'que ele bata de volta' },
          { n: 'Nazaré Giz', papel: 'moça que escreve os nomes nas tampas', quer: 'aprender a letra dos escribas de Sahrim, que dura para sempre', teme: 'que alguém descubra os nomes que ela inventa' }
        ]
      },
      pontos: [
        { id: 'sg_bater', t: 'Bater numa tampa e contar uma novidade', txt: 'Duas batidas de nó de dedo, como em casco de barco. Depois, a novidade, qualquer uma: o preço do peixe, a lua, o tempo. As famílias fazem assim, e quem é de fora pode fazer pelos barris que ninguém visita. Lá dentro, nada responde. É assim que deve ser.' },
        { id: 'sg_salgar', t: 'Ajudar a salgar de novo os barris que batem', uma: 1, teste: { per: 'medicina', cd: 13 },
          ok: { txt: 'Tampa fora, sal grosso por cima, a mão firme sem olhar demais, tampa batida. Um por um, os barris param. Silvestre Salmoura agradece mostrando as mãos rachadas: é o único agradecimento que ele sabe.', fx: [{ xp: 100 }, { rep: 'povo', v: 1 }] },
          falha: { txt: 'Uma tampa salta antes do sal, e uma mão branca de sal agarra o pulso. Soltar custa sangue.', fx: [{ dano: '1d8', t: 'necro', em: 'ator' }] } },
        { id: 'sg_nazare', t: 'Ver Nazaré escrever os nomes', txt: 'A letra dela é redonda e firme, a mais bonita das ilhas. Escreve o nome, a data, e um risquinho embaixo que é só dela. Nos barris sem família, escreve nomes inventados: Aurora, Simão, Onélia. "Ninguém fica sem nome aqui", diz, e pede que o grupo não conte ao mestre.' }
      ],
      substitui: ['pontos'],
      musica: 'luto', luz: 'dia', perigo: 0
    },
    'lug:m2_salgadores/ceu': {
      n: 'O Céu do Sal', chamada: 'Olhar o céu branco sobre os galpões', estrato: 'ceu', variante: 'aereo',
      txt: {
        desc: 'O céu daqui é baixo e branco, quase da cor do sal. Quando chove, a chuva é a espuma do mar de cima, e os salgadores correm para cobrir os barris abertos, porque água doce estraga a salga. Por isso, nesta ilha, ninguém gosta de chuva, e todos olham para cima com desconfiança.',
        clima: ['Uma nuvem branca como monte de sal.', 'Os salgadores olham para cima e correm.', 'Uma gota cai num barril aberto, e alguém xinga.']
      },
      pontos: [
        { id: 'sgc_chuva', t: 'Ajudar a cobrir os barris antes da chuva', fx: [{ rep: 'povo', v: 1 }], uma: 1, txt: 'Lonas, tábuas, mãos. A chuva chega salgada do mar de cima, e por sorte não estraga nada. Os salgadores riem molhados, coisa rara, e dizem que Aitheron quis salgar os barris ele mesmo.' },
        { id: 'sgc_ler', t: 'Ler o tempo nas nuvens como os salgadores', teste: { per: 'natureza', cd: 12 },
          ok: { txt: 'Nuvem de sal amontoada é chuva amanhã; nuvem esgarçada é vento sem chuva. "Desde que Temna perdeu a tesoura, até as nuvens se esgarçam", diz um salgador.', fx: [{ xp: 25 }] },
          falha: { txt: 'O céu é branco e igual. Os salgadores não confiam em quem não sabe ler nuvem de sal.' } }
      ],
      substitui: ['pontos'],
      musica: 'ceu', luz: 'dia', perigo: 0
    },
    'lug:m2_salgadores/interior': {
      n: 'O Galpão dos Aniversários', chamada: 'Entrar no galpão onde as famílias visitam', estrato: 'interior', variante: 'salao',
      txt: {
        desc: 'O galpão maior tem um corredor no meio, entre paredes de barris, e um banco comprido onde as famílias sentam para conversar com os seus. Há bolos velhos em cima de tampas, flores secas, brinquedos de madeira, cartas. O cheiro de sal é tão forte que lacrimeja, e é por isso, dizem, que todo mundo sai daqui de olho molhado.',
        clima: ['Uma mulher conta a um barril que a filha casou.', 'Um bolo de aniversário seco em cima de uma tampa.', 'Alguém ri baixinho, contando uma piada para um nome a giz.'],
        sentidos: { cheiro: 'Sal que arde nos olhos.', som: 'Conversas de um lado só.', luz: 'Frestas de luz entre as tábuas.' }
      },
      pontos: [
        { id: 'sgi_amparo', t: 'Sentar perto de Amparo e do barril do marido', teste: { per: 'intuicao', cd: 13 },
          ok: { txt: 'Amparo conta ao barril o preço da lã, a goteira da casa, a vizinha. Depois para, respira, e conta a novidade que veio contar: vai casar de novo, com o salgador de bigode. Espera. Nada bate. Ela sorri, chorando, e diz: "Eu sabia que você ia gostar."', fx: [{ xp: 50 }] },
          falha: { txt: 'Amparo percebe o grupo perto e fica calada até ele ir embora. A conversa é dela.' } },
        { id: 'sgi_carta', t: 'Ler uma das cartas deixadas numa tampa', teste: { per: 'investigacao', cd: 11 },
          ok: { txt: 'Letra de criança grande, cuidadosa: "Pai, o barco novo tem o teu nome. A mãe diz que você ia achar feio. Eu acho bonito." Ninguém do grupo tem coragem de pôr a carta de volta de qualquer jeito.', fx: [{ xp: 25 }] },
          falha: { txt: 'A tinta borrou com o sal. Sobra só a assinatura, e um desenho de barco.' } }
      ],
      substitui: ['pontos'],
      musica: 'luto', luz: 'penumbra', perigo: 0
    },
    'lug:m2_salgadores/subsolo': {
      n: 'A Adega dos Barris Fundos', chamada: 'Descer à adega dos barris mais velhos', estrato: 'subsolo', variante: 'porao',
      txt: {
        desc: 'Debaixo dos galpões, uma adega de pedra guarda os barris mais velhos, de famílias que acabaram: o sal ali já virou pedra, os nomes a giz já sumiram, e ninguém vem bater. É aqui que os barris batem mais, nas noites de sal ruim, porque não há ninguém do lado de fora para contar novidade.',
        clima: ['Uma pancada, depois silêncio, depois outra.', 'Sal duro como pedra cobrindo as tampas.', 'Um barril rachado, vazio por dentro.'],
        sentidos: { cheiro: 'Sal velho e madeira podre.', som: 'Pancadas de baixo para cima.', luz: 'Nenhuma.' }
      },
      pontos: [
        { id: 'sgs_rachado', t: 'Examinar o barril rachado e vazio', teste: { per: 'investigacao', cd: 14 },
          ok: { txt: 'A rachadura é de dentro para fora. O sal em volta tem marcas de dedos, e as marcas seguem pelo chão até uma grade velha, que dá para a água. Alguém saiu do barril e voltou para o mar sozinho.', fx: [{ xp: 100 }] },
          falha: { txt: 'Só madeira podre e sal. A pancada recomeça, mais perto.' } },
        { id: 'sgs_luta', t: 'Enfrentar o que saiu do barril', luta: { inim: [['afogado', 2]] } },
        { id: 'sgs_novidade', t: 'Contar uma novidade para os barris que ninguém visita', fx: [{ trevas: -1, em: 'ator' }], uma: 1, txt: 'Sobre o tempo, sobre a lua, sobre o grupo. A pancada para. Não é milagre: é sal e paciência. Mas, por uma noite, a adega fica quieta, e Silvestre, lá em cima, dorme a noite inteira pela primeira vez na estação.' }
      ],
      substitui: ['pontos', 'encontros'],
      encontros: [{ p: 2, g: [['afogado', 2]] }],
      musica: 'subsolo', luz: 'trevas', perigo: 2
    },

    /* ==================================================================
       RECIFE DOS AFOGADOS
       ================================================================== */
    'lug:recife_afogados': {
      txt: {
        desc: 'Um recife de coral que cresceu sobre os navios afundados entre as Ilhas das Viúvas e das Algas. O coral tem forma de dedos, e os dedos estão sempre um pouco mais perto do que estavam na maré anterior. Na vazante aparecem os cascos, presos no coral como ossos numa mão fechada.',
        clima: ['Dedos de coral saem da água na vazante.', 'Um canto fino vem de dentro do recife.', 'Um barco de algueiro passa longe, muito longe.'],
        sentidos: { cheiro: 'Coral vivo e madeira podre.', som: 'A água correndo entre os dedos de coral.', luz: 'Verde-claro na água rasa, preto nos buracos.' },
        gente: 'Ninguém de bom senso. Mergulhadores de pérola às vezes, contrabandistas que conhecem o labirinto, e o que mora nele.'
      },
      pontos: [
        { id: 'ra_dedos', t: 'Medir quanto os dedos cresceram desde a última maré', teste: { per: 'natureza', cd: 13 },
          ok: { txt: 'Um palmo, desde a lua passada, e na direção das cordas de alga da Ilha das Algas. O coral não cresce assim. Este cresce como quem procura alguém.', fx: [{ xp: 50 }] },
          falha: { txt: 'Coral é coral. Mas o barco ficou preso num dedo que não estava ali quando o grupo chegou.' } },
        { id: 'ra_canto', t: 'Escutar o canto fino que vem de dentro', teste: { sv: 'sab', cd: 14 },
          ok: { txt: 'Não é harpia. É mais baixo, mais velho, sem palavras, como alguém cantarolando enquanto trabalha num lugar muito grande e muito fundo. O canto para quando o grupo para de remar, e recomeça quando ele recomeça.', fx: [{ xp: 50 }] },
          falha: { txt: 'O canto entra pelos ossos e dá sono. O remo cai da mão sem querer.', fx: [{ cond: 'amedrontado', em: 'ator' }] } },
        { id: 'ra_explorar', t: 'Rodear o recife na vazante', acao: 'explorar' }
      ],
      substitui: ['pontos'],
      encontros: ENC.raso,
      musica: 'explorar', luz: 'dia', perigo: 2
    },
    'lug:recife_afogados/ceu': {
      n: 'O Céu sobre o Recife', chamada: 'Olhar o céu refletido na água rasa do recife', estrato: 'ceu', variante: 'aereo',
      txt: {
        desc: 'A água rasa do recife é tão parada que o céu aparece nela inteiro, e por isso o recife parece flutuar no ar. Quem olha para cima e depois para baixo perde por um momento a noção de qual é qual. Os algueiros dizem que é assim que o coral pega os distraídos.',
        clima: ['O céu de cima e o de baixo se encontram no horizonte.', 'Uma nuvem passa embaixo do barco.', 'Gaivotas pousam nos dedos de coral.']
      },
      pontos: [
        { id: 'rac_espelho', t: 'Olhar o céu refletido até não saber mais qual é qual', teste: { sv: 'sab', cd: 13 },
          ok: { txt: 'Por um instante, o céu de baixo mostra colunas de mármore entre as nuvens, como o mar de cima mostra às vezes depois da tempestade. Depois o vento enruga a água, e é só coral.', fx: [{ xp: 50 }] },
          falha: { txt: 'O mundo vira. Quem olhou demais se agarra ao barco como se fosse cair para cima.', fx: [{ cond: 'amedrontado', em: 'ator' }] } },
        { id: 'rac_gaivotas', t: 'Seguir as gaivotas até um casco aparente', txt: 'Elas pousam num casco que a vazante descobriu: uma galé de remos, presa de lado, com o nome apagado. Em volta, os dedos de coral fecham devagar.' }
      ],
      substitui: ['pontos'],
      musica: 'ceu', luz: 'dia', perigo: 0
    },
    'lug:recife_afogados/subsolo': {
      n: 'O Labirinto de Coral', chamada: 'Entrar no labirinto de coral pelos cascos', estrato: 'subsolo', variante: 'gruta',
      txt: {
        desc: 'Por baixo dos dedos, o recife é um labirinto de corredores de coral entre cascos de navio, cheio de bolsões de ar e de água até o peito. As paredes se mexem devagar, crescendo. Os mergulhadores dizem que quem segue os dedos de coral, sempre na direção em que apontam, chega a um lugar onde há templos e gente; quem segue ao contrário fica.',
        clima: ['Um dedo de coral aponta para baixo.', 'Ossos de navio no teto.', 'Um passo pesado, de casco, ecoando longe.'],
        sentidos: { cheiro: 'Coral vivo, alga e algo de touro molhado.', som: 'Água e, às vezes, um mugido abafado.', luz: 'Algas que brilham num verde fraco.' }
      },
      pontos: [
        { id: 'masmorra', t: 'Entrar no Coral de Dedos', acao: 'masmorra', k: 'mas', desc: 'Masmorra: o coral de dedos' },
        { id: 'ral_dedos', t: 'Seguir os dedos de coral na direção em que apontam', teste: { per: 'sobrevivencia', cd: 15 },
          ok: { txt: 'Um dedo para a esquerda, dois para baixo, um para o lado da maré. O corredor desce, depois sobe, depois abre numa câmara onde o coral é branco e há degraus de mármore indo para o fundo. Daqui em diante, os dedos não apontam mais: esperam.', fx: [{ flag: 'amb_cat_labirinto' }, { xp: 100 }] },
          falha: { txt: 'Os dedos apontam para lugares diferentes a cada maré. O grupo volta ao mesmo casco três vezes antes de achar a saída.', fx: [{ dano: '1d6', t: 'cort', em: 'ator' }] } },
        { id: 'ral_mugido', t: 'Seguir o mugido abafado', luta: { inim: [['srd_esqueleto_minotauro', 1]] } }
      ],
      substitui: ['pontos', 'encontros'],
      encontros: [{ p: 2, g: [['sahuagin', 3]] }, { p: 1, g: [['srd_esqueleto_minotauro', 1]] }, { p: 1, g: [['afogado', 2]] }],
      musica: 'masmorra', luz: 'penumbra', perigo: 2
    },

    /* ==================================================================
       ILHA DAS VIÚVAS
       ================================================================== */
    'lug:m2_viuvas': {
      txt: {
        desc: 'Uma lombada de pedra e capim com um cais torto e casas baixas de pedra seca. Por toda parte há redes estendidas e mulheres de todas as idades consertando redes com agulhas de osso, sem conversa. Os maridos foram levados pelo mar; os filhos, pelo Tributo. Elas ficaram, e cobram o dobro dos navios do Coral.',
        clima: ['Agulhas de osso entrando e saindo.', 'Uma rede nova estendida para um barco que não existe.', 'Do outro lado do estreito, o pó cinza da pedreira.'],
        sentidos: { cheiro: 'Peixe salgado e corda molhada.', som: 'A rede passando pelas mãos, e o mar.', luz: 'Sol de vento, sem calor.' },
        gente: 'Viúvas, só viúvas, de todas as idades. A decana dá o primeiro nó da rede no começo do ano, e a ilha inteira respeita o nó que ela dá.'
      },
      historia: {
        fundacao: 'Foi uma ilha de pescadores como as outras, até o inverno grande em que a frota inteira saiu e não voltou. As viúvas daquele ano ficaram, e as viúvas dos anos seguintes vieram de outras ilhas para morar com elas.',
        ferida: 'Na última estação, a decana recusou vender peixe ao Coral pelo preço do Coral. O coletor pesou o peixe dela com a balança errada, de propósito, diante de todas, e ela pagou. A ilha inteira lembra o peso daquele dia.',
        agora: 'As viúvas pescam, salgam, remendam redes de barcos que não voltam e cobram o dobro dos navios do Coral. Do outro lado do estreito, a ilhota das pedras furadas trabalha sem parar, e as viúvas olham para lá de mão aberta.',
        segredo: 'Nas redes que as viúvas consertam há sempre um nó a mais, escondido, diferente dos outros. As mais velhas dizem que é para a quarta, a que não se nomeia, e que uma rede sem esse nó rasga na primeira tempestade.',
        quem: [
          { n: 'Graciete Rede', papel: 'decana das viúvas, que dá o primeiro nó do ano', quer: 'que o Coral pague o preço dela, uma vez só, diante de todas', teme: 'morrer antes de ensinar o nó escondido à mais nova' },
          { n: 'Ermelinda Sargaço', papel: 'salgadeira que negocia com os navios do Coral', quer: 'juntar escamas bastantes para comprar um barco que leve as mais novas para o continente', teme: 'que descubram para que ela junta' },
          { n: 'Jovita Remador', papel: 'viúva moça que ainda espera um barco', quer: 'que o barco do marido volte, nem que vazio', teme: 'parar de esperar' }
        ]
      },
      pontos: [
        { id: 'vi_no', t: 'Pedir a Graciete que mostre o nó escondido', teste: { per: 'persuasao', cd: 15 },
          ok: { txt: 'A decana mostra, devagar, uma vez só: um nó que dá a volta por dentro de si mesmo e não aperta, e que segura mais que todos. "Para a quarta", diz, e não diz mais. "Agora você sabe. Não ensina em barco."', fx: [{ xp: 100 }, { flag: 'amb_veu_quarta' }] },
          falha: { txt: 'Graciete continua remendando como se ninguém tivesse falado. Depois, sem levantar os olhos: "Primeiro remenda. Depois pergunta."' } },
        { id: 'vi_remendar', t: 'Sentar e remendar redes com elas', uma: 1, teste: { per: 'prestidigitacao', cd: 12 },
          ok: { txt: 'O nó comum sai certo, depois outro, depois cem. Ninguém elogia. Mas, no fim do dia, Jovita, a mais moça, divide o pão e pergunta de onde o grupo veio, e é a primeira pergunta que alguém faz.', fx: [{ rep: 'povo', v: 1 }, { xp: 50 }] },
          falha: { txt: 'O nó desfaz. A viúva ao lado desfaz o resto, refaz certo, e devolve a agulha sem dizer nada. Tenta de novo.' } },
        { id: 'vi_loja', t: 'Comprar peixe salgado e corda', loja: 'vila' },
        { id: 'vi_quadro', t: 'Ver os pedidos deixados na galeria das redes', acao: 'quadro' }
      ],
      substitui: ['pontos'],
      musica: 'cidade', luz: 'dia', perigo: 0
    },
    'lug:m2_viuvas/ceu': {
      n: 'O Céu das Redes', chamada: 'Olhar o céu através das redes estendidas', estrato: 'ceu', variante: 'aereo',
      txt: {
        desc: 'Visto de baixo das redes estendidas, o céu da ilha é quadriculado, como se as viúvas tivessem pescado as nuvens. As mais velhas dizem que o céu é uma rede também, de Metra, que mede, e que as estrelas são os nós dela.',
        clima: ['Nuvens presas nos quadrados das redes.', 'Uma rede rasgada deixa passar um pedaço de céu inteiro.', 'O vento faz as redes respirarem.']
      },
      pontos: [
        { id: 'vic_nos', t: 'Contar as estrelas como nós de rede', teste: { per: 'religiao', cd: 12 },
          ok: { txt: 'De nó em nó, o céu vira uma rede de verdade, com o Cravo ao norte segurando tudo. Há um lugar, a oeste, onde a rede de estrelas está esgarçada, sem nó, como uma rede cortada por tesoura cega. As viúvas olham para lá e mudam de assunto.', fx: [{ xp: 50 }] },
          falha: { txt: 'Estrelas demais para contar. Graciete ri pela primeira vez: "Ninguém conta. Só Metra."' } },
        { id: 'vic_jovita', t: 'Perguntar a Jovita para onde ela olha', txt: 'Para o oeste, para o mar aberto, sempre na mesma direção. "Ele saiu por ali", diz. "Se voltar, volta por ali." Ela não diz há quanto tempo. As outras viúvas também não.' }
      ],
      substitui: ['pontos'],
      musica: 'ceu', luz: 'dia', perigo: 0
    },
    'lug:m2_viuvas/alto': {
      n: 'O Morro da Espera', chamada: 'Subir ao morro de onde as viúvas olham o mar', estrato: 'alto', variante: 'telhado',
      txt: {
        desc: 'O ponto mais alto da ilha é um morro de capim com um banco de pedra virado para o oeste. As viúvas sobem aqui para olhar o mar, uma de cada vez, nunca duas juntas, e o banco tem a marca de tantas que a pedra afundou no meio. Atrás dele, na encosta, os túmulos de terra, de costas para a água.',
        clima: ['O banco de pedra afundado no meio.', 'Uma pedra furada amarrada sobre um túmulo de terra.', 'Um barco no horizonte, que não é o esperado.']
      },
      pontos: [
        { id: 'via_banco', t: 'Sentar no banco e olhar o mar', fx: [{ cura: '1d4', em: 'ator' }], txt: 'O mar a oeste é aberto, sem ilha nenhuma, só a linha do horizonte. Sentado ali, entende-se por que elas sobem sozinhas: o banco é estreito demais para duas esperas.' },
        { id: 'via_tumulos', t: 'Ver os túmulos de costas para a água', teste: { per: 'religiao', cd: 11 },
          ok: { txt: 'Cada túmulo tem uma pedra furada amarrada sobre o peito do morto, com corda nova, para o mar achar que já cobrou. E uma escama de prata, dizem, debaixo da língua. As viúvas trocam as cordas todo ano. É o único lugar da ilha onde há flores frescas.', fx: [{ xp: 25 }] },
          falha: { txt: 'Montes de terra com pedras por cima. Melhor não pisar: as viúvas estão olhando.' } }
      ],
      substitui: ['pontos'],
      musica: 'luto', luz: 'dia', perigo: 0
    },
    'lug:m2_viuvas/interior': {
      n: 'A Galeria das Redes', chamada: 'Entrar na galeria comprida onde as redes secam', estrato: 'interior', variante: 'salao',
      txt: {
        desc: 'Um alpendre comprido de colunas de madeira de naufrágio, aberto de um lado para o mar, onde as redes secam e as viúvas sentam para decidir tudo. Não há chefe: há a decana, e a palavra dela vale porque ela é a que mais perdeu. Quando a ilha decide, decide aqui, de mãos ocupadas.',
        clima: ['Colunas de casco de barco com o nome ainda pintado.', 'Uma votação de mãos levantadas, sem parar de remendar.', 'Uma rede enorme, de barco grande, que ninguém usa.'],
        sentidos: { cheiro: 'Rede molhada e chá.', som: 'Agulhas, e às vezes uma voz decidindo.', luz: 'A luz cinza do lado aberto.' }
      },
      pontos: [
        { id: 'vii_conselho', t: 'Pedir para falar diante das viúvas reunidas', teste: { per: 'persuasao', cd: 14 },
          ok: { txt: 'Elas ouvem sem parar de remendar. Quando o grupo termina, a decana levanta a mão; as outras levantam também, uma a uma. É um sim. Na ilha das viúvas, um sim desses vale por um juramento de patrão, e dura mais.', fx: [{ rep: 'povo', v: 1 }, { xp: 50 }, { flag: 'amb_veu_viuvas_sim' }] },
          falha: { txt: 'Ninguém levanta a mão. Ninguém fala. Depois de um tempo, a decana diz: "O mar decide devagar. Nós também." E a galeria volta a remendar.' } },
        { id: 'vii_ermelinda', t: 'Negociar peixe com Ermelinda', teste: { per: 'persuasao', cd: 13 },
          ok: { txt: 'Ermelinda cobra o preço justo, não o dobro, e no fim conta, baixo, para que serve o dinheiro que ela junta: um barco, um dia, para levar as mais novas para o continente. "Não diz às velhas. Elas acham que a ilha é para sempre."', fx: [{ ouro: -3 }, { cura: '1d6', em: 'todos' }, { xp: 25 }] },
          falha: { txt: 'Ermelinda cobra o dobro, olhando nos olhos. "Vocês têm cara de Coral", diz. Talvez seja só a cara de quem chegou de barco.' } },
        { id: 'dormir', t: 'Pedir abrigo para a noite', acao: 'estalagem' }
      ],
      substitui: ['pontos'],
      musica: 'interior', luz: 'penumbra', perigo: 0
    },
    'lug:m2_viuvas/subsolo': {
      n: 'A Salgadeira', chamada: 'Descer à salgadeira cavada na pedra', estrato: 'subsolo', variante: 'porao',
      txt: {
        desc: 'Debaixo da galeria, uma salgadeira cavada na pedra guarda o bacalhau aberto em camadas de sal grosso, do chão ao teto. É o tesouro da ilha. Num canto, separada, uma tina de sal com uma pilha de peixe marcado com um nó de cordão: o peixe do Coral, pesado na balança das viúvas, que é honesta.',
        clima: ['Camadas de peixe e sal, como páginas.', 'Uma tina separada, com um cordão de nó.', 'O frio de pedra conserva tudo, até o silêncio.'],
        sentidos: { cheiro: 'Sal e peixe, tanto que tira o fôlego.', som: 'Nada.', luz: 'Uma lamparina de sebo na entrada.' }
      },
      pontos: [
        { id: 'vis_tina', t: 'Examinar o peixe separado para o Coral', teste: { per: 'investigacao', cd: 13 },
          ok: { txt: 'Peixe bom por cima, peixe velho embaixo, e no meio de cada fardo, enrolada em alga, uma pedra pequena da praia, sem furo. O Coral paga peso; as viúvas cobram em pedra. Pela primeira vez na ilha, alguém sorri na frente do grupo.', fx: [{ xp: 50 }] },
          falha: { txt: 'Peixe salgado, bem arrumado. As viúvas fazem tudo direito, até o que não fazem direito.' } },
        { id: 'vis_pausa', t: 'Descansar no frio quieto da salgadeira', descanso: 'curto' }
      ],
      substitui: ['pontos'],
      musica: 'subsolo', luz: 'penumbra', perigo: 0
    },

    /* ==================================================================
       ILHA DAS ALGAS
       ================================================================== */
    'lug:m2_ilha_algas': {
      txt: {
        desc: 'Uma ilha tão baixa que na preamar as casas de pedra parecem boiar. Em volta, na água rasa, estacas e mais estacas com cordas esticadas, e nas cordas a alga cresce em cortinas verde-escuras. A alga seca vira pão, sopa, telhado e remédio. É tudo o que a ilha tem.',
        clima: ['A preamar chega à porta das casas.', 'Cortinas de alga balançando nas cordas.', 'Um algueiro de pernas na água, imóvel como uma garça.'],
        sentidos: { cheiro: 'Alga fresca e alga podre, ao mesmo tempo.', som: 'Água batendo em estaca.', luz: 'Verde, de todos os lados.' },
        gente: 'Algueiros de pernas finas e ombros largos, uma velha que decide onde cada corda é amarrada, e um patrão que está há dias no palácio pedindo prazo.'
      },
      historia: {
        fundacao: 'Os primeiros algueiros eram pescadores que perderam os barcos e aprenderam a plantar no mar. A velha mais velha de cada geração decide onde vão as cordas, e a ilha nunca passou fome desde que obedece.',
        ferida: 'A ilha deve ao Coral três luas de alga seca, porque o inverno passado apodreceu metade das cordas. O patrão foi pedir prazo no Palácio Afogado e ainda não voltou.',
        agora: 'As melhores cordas crescem onde a água tem alguém por baixo, e ninguém reclama quando o mar leva alguém para perto delas. O recife de dedos, ao lado, cresceu este ano na direção das cordas.',
        segredo: 'Os algueiros amarram nas estacas, sem que a velha saiba, uma fita colorida para cada pessoa da ilha. Quando uma fita some, a família procura a pessoa antes de procurar a fita.',
        quem: [
          { n: 'Dores Polvo', papel: 'a mais velha, que decide onde cada corda é amarrada', quer: 'que a ilha passe mais um inverno sem fome', teme: 'que o recife chegue às cordas antes da primavera' },
          { n: 'Ventura Algueiro', papel: 'moço cuja mãe está debaixo da melhor corda', quer: 'enterrar a mãe na encosta, de costas para a água', teme: 'que a ilha passe fome por causa dele' },
          { n: 'Teotônio Anzol', papel: 'patrão da ilha, há dias no palácio', quer: 'voltar com um prazo de uma lua', teme: 'voltar sem prazo e ter de tirar a sorte de novo' }
        ]
      },
      pontos: [
        { id: 'al_corda', t: 'Ajudar a esticar uma corda nova entre as estacas', teste: { per: 'atletismo', cd: 12 },
          ok: { txt: 'A corda estica, o nó segura, e a velha Dores aprova com um movimento de queixo. A alga vai pegar em duas luas. Uma algueira amarra, na estaca, uma fita de cor nova, e não explica.', fx: [{ xp: 50 }, { rep: 'povo', v: 1 }] },
          falha: { txt: 'A estaca escorrega no fundo mole, e a corda afunda. Dores Polvo manda refazer sem levantar a voz. Aqui, corda mal amarrada é fome no inverno.' } },
        { id: 'al_pao', t: 'Provar o pão de alga assado na pedra', fx: [{ cura: '1d4', em: 'todos' }], txt: 'Verde-escuro, salgado e duro, assado em pedra quente. Mastiga-se muito. Depois de um tempo, tem um gosto doce, lá no fundo, que os algueiros dizem ser o gosto do mar quando ele está de bom humor.' },
        { id: 'al_patrao', t: 'Levar notícia do patrão que espera no palácio', se: { flag: 'amb_pal_teotonio' }, txt: 'A ilha se junta no cais para ouvir. Ninguém comemora nem chora: um prazo é só um prazo. Mas Dores Polvo, no fim, manda assar pão para todos, e na Ilha das Algas isso é festa.' },
        { id: 'al_loja', t: 'Comprar alga seca e remédio de alga', loja: 'vila' }
      ],
      substitui: ['pontos'],
      musica: 'cidade', luz: 'dia', perigo: 0
    },
    'lug:m2_ilha_algas/ceu': {
      n: 'O Céu Verde', chamada: 'Olhar o céu que a água verde devolve', estrato: 'ceu', variante: 'aereo',
      txt: {
        desc: 'Num dia parado, a água em volta das cordas é tão verde que o céu, refletido nela, também parece verde. Os algueiros dizem que é por isso que a alga cresce: o céu de baixo empresta a cor ao de cima, e a chuva volta verde para as cordas.',
        clima: ['Nuvens verdes na água.', 'Uma chuva fina sobre as cordas.', 'Uma garça de verdade, cinzenta, entre os algueiros.']
      },
      pontos: [
        { id: 'agc_chuva', t: 'Ficar na chuva com os algueiros', fx: [{ cura: '1d4', em: 'ator' }], txt: 'A chuva salgada do mar de cima cai sobre as cordas, e os algueiros param de trabalhar para senti-la. Ninguém corre. Aqui a chuva é bem-vinda, porque a alga gosta, e o que a alga gosta a ilha gosta.' },
        { id: 'agc_presagio', t: 'Perguntar o que o céu verde anuncia', txt: 'Fartura, dizem os moços. As velhas dizem que céu verde demais é o mar olhando para cima, procurando alguém, e que é dia de contar as fitas nas estacas antes de dormir.' }
      ],
      substitui: ['pontos'],
      musica: 'ceu', luz: 'dia', perigo: 0
    },
    'lug:m2_ilha_algas/interior': {
      n: 'A Casa do Pão de Alga', chamada: 'Entrar na casa onde se assa o pão de alga', estrato: 'interior', variante: 'taverna',
      txt: {
        desc: 'A casa maior da ilha é forno, cozinha e taverna ao mesmo tempo: uma pedra larga aquecida no fogo, onde o pão de alga assa em fileiras, e bancos em volta onde a ilha come, conversa e decide. O teto é de alga seca trançada, e cheira a mar e a pão.',
        clima: ['Pão de alga assando em fileira.', 'Um algueiro dorme sentado, de pernas ainda molhadas.', 'Alguém conta as fitas das estacas em voz baixa.'],
        sentidos: { cheiro: 'Pão quente e alga.', som: 'O estalo da pedra quente.', luz: 'O fogo do forno, laranja.' }
      },
      pontos: [
        { id: 'agi_dores', t: 'Sentar com Dores Polvo e ouvir o que ela teme', teste: { per: 'intuicao', cd: 13 },
          ok: { txt: '"O recife", diz a velha, sem rodeio. "Vem para cá. Um palmo por lua. Na primavera chega às cordas. E coral não larga o que pega." Ela parte um pão no meio. "Se alguém de fora quiser fazer alguma coisa, faça. Os de dentro não têm como."', fx: [{ xp: 50 }] },
          falha: { txt: 'Dores fala do tempo, da alga e do pão, e de nada mais. Os medos dela são da ilha, não de quem chegou ontem.' } },
        { id: 'rumores', t: 'Ouvir as conversas em volta do forno', acao: 'rumores' },
        { id: 'dormir', t: 'Pedir um banco perto do forno para a noite', acao: 'estalagem' }
      ],
      substitui: ['pontos'],
      musica: 'taverna', luz: 'penumbra', perigo: 0
    },
    'lug:m2_ilha_algas/subsolo': {
      n: 'Debaixo das Cordas', chamada: 'Mergulhar debaixo das cordas de alga', estrato: 'subsolo', variante: 'gruta',
      txt: {
        desc: 'Debaixo das cordas, a água é verde e quieta, e a alga desce em cortinas até o fundo de lodo. Entre as cortinas se veem as estacas, as pedras de ancorar e, às vezes, onde a alga é mais grossa, uma forma deitada no lodo, coberta de verde. Os algueiros mergulham de olhos fechados.',
        clima: ['Cortinas de alga balançando devagar.', 'Uma forma deitada sob a alga mais verde.', 'Peixes pequenos entrando e saindo da alga.'],
        sentidos: { cheiro: 'Nenhum: só água.', som: 'O próprio sangue nos ouvidos.', luz: 'Verde, filtrado, sem sombra.' }
      },
      pontos: [
        { id: 'ags_ventura', t: 'Mergulhar com Ventura até a mãe dele', teste: { sv: 'con', cd: 13 },
          ok: { txt: 'Debaixo da corda mais grossa, deitada no lodo, uma mulher coberta de alga verde-viva, de rosto em paz. Ventura toca a mão dela e sobe sem tirar. Na tona, diz só: "Ainda não. Mas eu sei onde ela está." Às vezes isso é o que dá para fazer.', fx: [{ xp: 50 }] },
          falha: { txt: 'A alga enrola nas pernas, e o fôlego acaba antes da corda grossa. Ventura puxa o grupo para cima e não tenta de novo hoje.', fx: [{ dano: '1d6', t: 'cont', em: 'ator' }] } },
        { id: 'ags_coral', t: 'Ver até onde o recife já chegou', teste: { per: 'percepcao', cd: 13 },
          ok: { txt: 'Na borda leste das cordas, os primeiros dedos de coral já saem do lodo, finos, brancos, apontando para a ilha. A dois palmos da primeira estaca.', fx: [{ xp: 50 }] },
          falha: { txt: 'Só alga e lodo. Mas um dos peixes pequenos foge para o leste, depressa, como quem foge de alguma coisa.' } }
      ],
      substitui: ['pontos', 'encontros'],
      encontros: [{ p: 1, g: [['srd_merrow', 1]] }, { p: 1, g: [['afogado', 1]] }],
      musica: 'subsolo', luz: 'penumbra', perigo: 1
    },

    /* ==================================================================
       MERCADO DAS JANGADAS
       ================================================================== */
    'lug:m2_jangadas': {
      txt: {
        desc: 'Cem jangadas amarradas umas às outras, com passarelas de tábua entre elas, ancoradas num baixio à vista do Palácio Afogado, que daqui parece uma mão de coral negro saindo do mar. Tudo o que o mar devolve se vende aqui: madeira de naufrágio, anéis, botas boas, garrafas lacradas e, às vezes, um afogado que ainda fala.',
        clima: ['O mercado inteiro sobe e desce com a onda.', 'Um vendedor grita o preço de um anel com o dedo ainda dentro.', 'Uma gaiola de rede balança na água, com um queixo para fora.'],
        sentidos: { cheiro: 'Madeira molhada, piche e pão que cheira a sal.', som: 'Tábuas rangendo e gente pechinchando.', luz: 'Cinza, com o preto do palácio no horizonte.' },
        gente: 'Jangadeiros que nunca dormem em terra, compradores de toda ilha, um mercador que vende perguntas a um afogado, e os fiscais da camareira do palácio cobrando a licença.'
      },
      historia: {
        fundacao: 'As primeiras jangadas eram restos de barco amarrados por quem não tinha mais ilha: gente que o mar deixou sem casa e que decidiu morar em cima dele, à vista do palácio, para cobrar de perto.',
        ferida: 'A licença das jangadas é vendida pela camareira do palácio, e cada lua fica mais cara. Duas famílias que não pagaram tiveram as amarras cortadas numa noite de vento, e as jangadas delas foram para o sul, para o lado da gruta que não devolve.',
        agora: 'O mercado vende o que o mar devolve e não faz perguntas. O afogado da gaiola de rede responde uma pergunta por peça, e já disse a muita gente onde ficam os Cascos e quantos lá dentro ainda respiram.',
        segredo: 'Os jangadeiros mais velhos amarram as jangadas com um nó que se desfaz com um puxão só. Se um dia a camareira mandar cortar todas, eles saem antes, juntos, e o mercado inteiro vai embora numa noite.',
        quem: [
          { n: 'Lourenço Taina', papel: 'mercador do afogado que fala', quer: 'perguntar ao afogado, um dia, a pergunta que nunca teve coragem de pagar', teme: 'a resposta' },
          { n: 'Marisa', papel: 'vendedora de jangada, filha do afogado da gaiola', quer: 'comprar o pai de Lourenço e dar a ele um enterro de pedra no fundo, onde ele fique', teme: 'que o pai responda a pergunta errada de alguém antes de ela juntar o dinheiro' },
          { n: 'Ondino Amarra', papel: 'jangadeiro velho que ensina o nó de um puxão só', quer: 'nunca pisar em terra até morrer', teme: 'que o mercado aprenda a ter medo' }
        ]
      },
      pontos: [
        { id: 'jg_pergunta', t: 'Pagar uma peça e fazer uma pergunta ao afogado', fx: [{ ouro: -1 }], txt: 'O afogado abre os olhos inchados e responde sem pressa, com voz de água na garganta, e sempre a verdade, porque não tem mais nada a perder. A resposta é curta. Quem perguntou leva a resposta e mais uma coisa: a sensação de que o afogado perguntou alguma coisa de volta, sem falar.' },
        { id: 'jg_no', t: 'Aprender com Ondino o nó de um puxão só', uma: 1, teste: { per: 'prestidigitacao', cd: 13 },
          ok: { txt: 'O nó segura uma jangada inteira contra a corrente e se desfaz com um puxão do jeito certo. Ondino ri sem dente nenhum: "Agora você pode ir embora de qualquer lugar." E pede que ninguém ensine aos fiscais.', fx: [{ xp: 100 }, { flag: 'amb_veu_no_puxao' }] },
          falha: { txt: 'O nó segura demais, depois de menos. Ondino desfaz com um puxão e diz: "Amanhã. O mar ensina devagar."' } },
        { id: 'jg_loja', t: 'Andar entre as bancas de naufrágio', loja: 'm2_jangadas' },
        { id: 'jg_fiscal', t: 'Ver os fiscais da camareira cobrando a licença', txt: 'Dois homens de pés secos, em botas altas, passam jangada por jangada com uma tábua de cera. Quem paga ganha um nó de selo na amarra. Quem não paga ganha um risco na tábua. O risco, dizem, é pior.' }
      ],
      substitui: ['pontos'],
      musica: 'cidade', luz: 'dia', perigo: 0
    },
    'lug:m2_jangadas/ceu': {
      n: 'O Céu Balançando', chamada: 'Deitar numa jangada e olhar o céu', estrato: 'ceu', variante: 'aereo',
      txt: {
        desc: 'Deitado numa jangada, o céu balança, e com ele o palácio negro no canto do olho. À noite, dali, se vê de um lado o fogo verde do Farol de Ossos e do outro as janelas do palácio, que às vezes acendem todas juntas, como olhos abrindo.',
        clima: ['O céu sobe e desce com a onda.', 'As janelas do palácio acendem de uma vez.', 'O fogo verde ao norte, firme.']
      },
      pontos: [
        { id: 'jgc_janelas', t: 'Esperar as janelas do palácio acenderem', teste: { per: 'percepcao', cd: 13 },
          ok: { txt: 'Acendem juntas, todas, e apagam juntas, três vezes. Os jangadeiros dizem que é a Imperatriz contando as ilhas. Ondino diz que é alguém chamando alguém, e que um dia alguém vai responder.', fx: [{ xp: 25 }] },
          falha: { txt: 'O sono chega antes das janelas. De manhã, um jangadeiro conta que acenderam, sim, como sempre.' } },
        { id: 'jgc_dormir', t: 'Dormir ao relento, embalado pela onda', descanso: 'curto' }
      ],
      substitui: ['pontos'],
      musica: 'ceu', luz: 'trevas', perigo: 0
    },
    'lug:m2_jangadas/interior': {
      n: 'A Jangada do Chá', chamada: 'Subir na jangada coberta onde se serve chá', estrato: 'interior', variante: 'taverna',
      txt: {
        desc: 'A maior jangada tem um telhado de vela velha e um fogareiro de ferro em cima de pedras chatas, onde uma velha serve chá preto e aguardente de alga para quem paga em escama. As mesas são tampas de barril, os bancos são caixas, e quando a onda é grande, todo mundo segura a caneca ao mesmo tempo.',
        clima: ['Todos seguram a caneca juntos quando a onda vem.', 'Um comprador mostra um anel e pergunta de quem era.', 'A velha do chá cobra pelo cheiro.'],
        sentidos: { cheiro: 'Chá, piche e fumaça.', som: 'Tábuas e conversa.', luz: 'O fogareiro e o céu cinza nas bordas da vela.' }
      },
      pontos: [
        { id: 'jgi_anel', t: 'Perguntar ao comprador de quem era o anel', teste: { per: 'intuicao', cd: 12 },
          ok: { txt: 'O anel tem uma inscrição de casamento, de uma ilha do norte. O comprador quer devolver à família, se achar a família. "O mar devolve as coisas", diz, "a gente devolve o resto."', fx: [{ xp: 25 }] },
          falha: { txt: 'O comprador guarda o anel e diz que é dele. Aqui, tudo é de quem pagou.' } },
        { id: 'rumores', t: 'Ouvir o que se fala no mercado', acao: 'rumores' },
        { id: 'dormir', t: 'Alugar uma caixa coberta para dormir', acao: 'estalagem' }
      ],
      substitui: ['pontos'],
      musica: 'taverna', luz: 'penumbra', perigo: 0
    },
    'lug:m2_jangadas/subsolo': {
      n: 'Debaixo das Jangadas', chamada: 'Mergulhar debaixo do mercado', estrato: 'subsolo', variante: 'cisterna',
      txt: {
        desc: 'Debaixo das cem jangadas a água é sombra: uma floresta de cordas de âncora, redes de guardar peixe vivo, gaiolas, e coisas caídas das bancas ao longo dos anos. A luz entra pelas frestas das tábuas em listras. Os jangadeiros mergulham aqui para recuperar o que cai, e às vezes voltam com o que não caiu deles.',
        clima: ['Listras de luz entre as tábuas.', 'Uma gaiola de rede vazia, aberta.', 'Moedas brilhando no baixio.'],
        sentidos: { cheiro: 'Nenhum.', som: 'Passos em cima, abafados.', luz: 'Listras de luz cinza.' }
      },
      pontos: [
        { id: 'jgs_moedas', t: 'Catar o que caiu das bancas', uma: 1, teste: { per: 'percepcao', cd: 13 },
          ok: { txt: 'Escamas, anzóis, uma colher de prata, um botão de farda do Coral. E, presa numa corda de âncora, uma carta lacrada em pano encerado, seca por dentro, endereçada ao Cais dos Vivos. Não há cais com esse nome em mapa nenhum.', fx: [{ ouro: 12 }, { xp: 50 }, { flag: 'amb_cat_carta' }] },
          falha: { txt: 'O baixio é mais fundo do que parece, e a luz engana. O grupo volta com as mãos vazias e os ouvidos zumbindo.' } },
        { id: 'jgs_gaiola', t: 'Olhar a gaiola do afogado por baixo', txt: 'Debaixo d\'água, a gaiola de rede está amarrada a uma âncora de pedra. O afogado vira a cabeça devagar e fica olhando para cima, para a jangada pequena ao lado, onde uma moça de pés descalços olha para baixo também.' }
      ],
      substitui: ['pontos', 'encontros'],
      encontros: [{ p: 1, g: [['srd_tubarao_cacador', 1]] }, { p: 1, g: [['sahuagin', 2]] }],
      musica: 'subsolo', luz: 'penumbra', perigo: 1
    },

    /* ==================================================================
       FAROL DE OSSOS
       ================================================================== */
    'lug:m2_farol_ossos': {
      txt: {
        desc: 'Um farol feito de costelas de baleia fincadas na rocha e amarradas no alto com corda de cabelo trançado. No topo, numa bacia de ferro, queima um fogo verde e frio que não aquece a mão. Não é para os navios. Os pescadores dizem que é para os afogados acharem o caminho de casa, e por isso ninguém pesca por perto.',
        clima: ['O fogo verde acende no mesmo minuto toda noite.', 'Uma costela range ao vento.', 'Pegadas molhadas na rocha, subindo.'],
        sentidos: { cheiro: 'Óleo de baleia e osso velho.', som: 'A corda de cabelo rangendo, e o fogo sem estalo.', luz: 'Verde, frio, que faz as sombras parecerem afogadas.' },
        gente: 'Um faroleiro velho de paciência de quarenta anos, e, de noite, os que sobem.'
      },
      pontos: [
        { id: 'fo_abel', t: 'Aceitar o caldo do faroleiro', fx: [{ cura: '1d6', em: 'todos' }], txt: 'Abel Sargo serve caldo de peixe e fala da mulher, Lurdes, que se afogou no ano do naufrágio grande. "O fogo é para ela achar o caminho", diz. "Para todos eles. Alguém tem de deixar a luz acesa para quem está do lado de lá."' },
        { id: 'fo_marcas', t: 'Ler as marcas gravadas nas costelas', teste: { per: 'investigacao', cd: 13 },
          ok: { txt: 'Nomes, centenas, gravados a faca no osso: os que o fogo trouxe de volta, diz Abel, e que subiram a rocha e foram embora para casa. Ao lado de alguns, um risco. Abel não explica os riscos. Diz só que não são todos que chegam.', fx: [{ xp: 50 }] },
          falha: { txt: 'Riscos e nomes, comidos de sal. O osso guarda melhor que a pedra, mas não guarda tudo.' } },
        { id: 'fo_explorar', t: 'Rodear o rochedo sem nome', acao: 'explorar' }
      ],
      substitui: ['pontos'],
      encontros: [{ p: 2, g: [['afogado', 2]] }],
      musica: 'explorar', luz: 'penumbra', perigo: 1
    },
    'lug:m2_farol_ossos/ceu': {
      n: 'O Céu Verde-Frio', chamada: 'Olhar o céu tingido pelo fogo verde', estrato: 'ceu', variante: 'aereo',
      txt: {
        desc: 'O fogo verde sobe e tinge as nuvens baixas por baixo, e de noite o céu em volta do rochedo fica de uma cor que não existe em mais lugar nenhum: o verde da água vista de dentro. Os pescadores de longe veem a mancha no céu e remam para o outro lado.',
        clima: ['Nuvens verdes por baixo.', 'Uma estrela some na mancha verde.', 'Gaivotas evitam o rochedo.']
      },
      pontos: [
        { id: 'foc_mancha', t: 'Olhar a mancha verde até ver o que ela mostra', teste: { sv: 'sab', cd: 14 },
          ok: { txt: 'Na mancha, por um instante, as nuvens parecem a superfície do mar vista de baixo, com a luz do dia lá em cima. Como se o céu fosse a água e o rochedo fosse o fundo. Quem viu entende o que os afogados veem quando olham o fogo.', fx: [{ xp: 50 }] },
          falha: { txt: 'O verde entra nos olhos e fica. Tudo, por uma hora, parece debaixo d\'água, e as vozes do grupo chegam abafadas, de longe.' } },
        { id: 'foc_lurdes', t: 'Perguntar a Abel se Lurdes já veio', txt: 'Abel olha para o fogo. "Ainda não", diz. "Mas é longe, de onde ela está." Ele põe mais óleo na bacia, com cuidado, como quem põe cobertor em alguém.' }
      ],
      substitui: ['pontos'],
      musica: 'ceu', luz: 'trevas', perigo: 0
    },
    'lug:m2_farol_ossos/alto': {
      n: 'A Bacia do Fogo Verde', chamada: 'Subir pelas costelas até a bacia do fogo', estrato: 'alto', variante: 'torre',
      txt: {
        desc: 'Sobe-se por dentro das costelas, de nó em nó da corda de cabelo, até a bacia de ferro do topo. O fogo verde não queima a mão, mas gela. De perto, dentro da chama, há formas, como peixes, como dedos, que sobem e somem.',
        clima: ['O fogo gela a pele de quem chega perto.', 'Formas dentro da chama, subindo.', 'A corda de cabelo range a cada passo.']
      },
      pontos: [
        { id: 'foa_fogo', t: 'Encostar a mão no fogo verde', teste: { sv: 'con', cd: 13 },
          ok: { txt: 'O fogo gela até o osso e não deixa marca. Dentro dele, por um instante, uma mão de mulher segura a de quem encostou, firme, e solta. Abel, lá embaixo, grita alguma coisa que o vento leva.', fx: [{ xp: 100 }] },
          falha: { txt: 'O frio sobe pelo braço e chega ao peito. Os dedos ficam brancos por uma hora.', fx: [{ dano: '2d6', t: 'frio', em: 'ator' }] } },
        { id: 'foa_oleo', t: 'Ajudar Abel a pôr óleo na bacia', uma: 1, fx: [{ trevas: -1, em: 'ator' }], txt: 'Óleo de baleia, devagar, sem deixar o fogo baixar. Abel agradece com um aceno. "É bom ter mais mãos", diz. "Um dia as minhas não vão subir."' }
      ],
      substitui: ['pontos'],
      musica: 'alto', luz: 'penumbra', perigo: 0
    },
    'lug:m2_farol_ossos/subsolo': {
      n: 'A Gruta dos que Sobem', chamada: 'Descer à gruta por onde os afogados sobem', estrato: 'subsolo', variante: 'gruta',
      txt: {
        desc: 'Debaixo do rochedo há uma gruta que dá direto para o mar fundo, e é por ela que os afogados sobem de noite, atrás da luz verde. As paredes são lisas de tanto corpo molhado passando. No chão, pegadas de pés descalços, todas na mesma direção: para cima.',
        clima: ['Pegadas molhadas, todas subindo.', 'A água da gruta sobe sem maré.', 'Um anel de casamento no chão, perdido no caminho.'],
        sentidos: { cheiro: 'Mar fundo e alga de baixo.', som: 'Passos molhados, devagar.', luz: 'O verde do fogo, que chega aqui embaixo como um fio.' }
      },
      pontos: [
        { id: 'fos_esperar', t: 'Esperar os que sobem, de lado, sem barrar', teste: { sv: 'sab', cd: 14 },
          ok: { txt: 'Eles passam devagar, pingando, de olhos fixos no fio de luz verde lá em cima. Um deles para, olha o grupo, e pergunta, com voz de água: "É por aqui?" Quem responde que sim vê o afogado sorrir com a boca cheia de mar e seguir.', fx: [{ xp: 100 }] },
          falha: { txt: 'Um deles para, e não segue. Fica olhando o grupo, e outro para atrás dele, e outro. A luz verde, lá em cima, parece longe demais.', fx: [{ cond: 'amedrontado', em: 'ator' }] } },
        { id: 'fos_luta', t: 'Barrar a passagem dos afogados', luta: { inim: [['afogado', 3]] } },
        { id: 'fos_anel', t: 'Pegar o anel perdido no chão', uma: 1, fx: [{ ouro: 10 }], txt: 'É de ouro fino, gasto, com duas letras dentro. Na manhã seguinte, há pegadas molhadas descendo até a gruta, uma só pessoa, e voltando. Alguém veio procurar.' }
      ],
      substitui: ['pontos', 'encontros'],
      encontros: [{ p: 3, g: [['afogado', 2]] }, { p: 1, g: [['afogado_real', 1]], nv: [7, 10] }],
      musica: 'subsolo', luz: 'penumbra', perigo: 2
    }
  });
})();
