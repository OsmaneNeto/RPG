/* Crônicas de Vaelmor — AMBIENTES AUTORAIS do Império de Ferro, parte 2: Ferrumgard, a capital.
   A cidade, o céu, as chaminés, a Bigorna Fria, as catacumbas de pé e a Fenda do Cônsul; os seis bairros de sempre
   e três novos (o Fórum de Brasa, o Aqueduto dos Três Andares e o Anfiteatro das Sextas), com os seus estratos.
   Coerente com i_ferro_portao, i_ferro_delacao e n_tribunal (a Bigorna Fria de Gunda Ferrolho, a Praça do Ouvido,
   o Bairro da Bigorna, o Juramento do Hóspede). Só AMB.registrarMuitos. */
'use strict';

(() => {
  AMB.registrarMuitos({
    /* ==================================================================
       A CIDADE
       ================================================================== */
    'lug:ferrumgard': {
      n: 'Ferrumgard',
      txt: {
        desc: 'Ferrumgard não foi erguida: foi tirada da montanha, terraço por terraço, e cada terraço tem a sua fileira de arcos de basalto preto com uma pedra-chave de ferro. As ruas são lajes tão limpas que parecem lâminas, gastas em dois sulcos pelas rodas de trezentos anos. Lá em cima, a forja do Monte Juramento brilha como um olho que não pisca; cá embaixo, cem forcas contam quem piscou.',
        clima: [
          'Um ganso de Matrena atravessa a rua devagar, e uma carroça inteira espera.',
          'O sino das forjas marca a hora, e a cidade troca de turno sem ninguém mandar.',
          'Alguém atira uma pedra no chão para fechar um negócio, e o outro a recolhe, nervoso, e guarda no bolso.',
          'O vento desce do Monte com cheiro de carvão e de neve.',
          'Uma Guardiã da Brasa passa de branco chamuscado e olhos vermelhos de quem não dorme, e as pessoas abaixam a cabeça.'
        ],
        sentidos: { cheiro: 'carvão, neve derretida e o molho de peixe do Grilhão em tudo', som: 'martelos, correntes, sinos de turno e ninguém gritando', luz: 'cinza de dia; de noite, vermelha, das bocas das forjas' },
        gente: 'Gente de peito descoberto e marca à vista, que se cumprimenta com uma palavra só: "Juro." Ninguém fura fila, ninguém olha muito tempo para estrangeiro, e uma bolsa esquecida num banco de pedra fica ali até o dono voltar.'
      },
      historia: {
        fundacao: 'Durn riscou com a lança a primeira fronteira de Ferrumgard e matou o gêmeo, Varn, por ter pulado o risco. A loba de Hastor tinha criado os dois no fosso onde hoje se criam os lobos de caça, e a cidade nunca esqueceu a lição: o risco é a lei, e a lei vale mais que o irmão. Os pais contam a história como exemplo; as mães, como aviso.',
        ferida: 'Há trezentos e poucos anos a Guerra dos Cônsules rachou o Senado das Cem Placas, e as promessas começaram a esfarelar como na Noite Sem Palavra. Aurelian Vaskor subiu o Monte, acendeu a forja e desceu com a Lei nova, que não se grava em pedra: grava-se na carne, a brasa, aos sete anos. Desde então os anos se contam em pregos cravados na porta do Pórtico dos Onze.',
        agora: 'A cidade tem a menor taxa de crimes do mundo e a maior fila do mundo no Cartório. Uma palavra errada dita na taverna chega ao guichê da Praça do Ouvido antes de o dono da palavra chegar em casa. O Senado continua de cadeiras vazias e placas polidas, a chama de Larena continua acesa, e nas sextas grandes o Anfiteatro enche.',
        segredo: 'No Pórtico dos Onze há doze nichos e onze estátuas, e a placa do vazio foi raspada até ficar lisa. As viúvas deixam ali, de noite, um prego sem cabeça, e os sacerdotes mandam varrer antes do sol sem perguntar de quem é cada prego. Ninguém em Ferrumgard sabe dizer o nome que falta, e quem tenta adivinhar em voz alta é ouvido.',
        quem: [
          { n: 'Gunda Ferrolho', papel: 'dona da taverna A Bigorna Fria', quer: 'que a Lei continue de pé, porque já viu de perto o mundo sem ela', teme: 'o dia em que a marca não doer mais quando ela mentir' },
          { n: 'Ottokar Lacre', papel: 'escrivão de baixa do Cartório, de turno da noite', quer: 'dar baixa em todos os mortos da fila antes que eles voltem para casa para esperar', teme: 'achar o próprio nome no fim da fila' },
          { n: 'Velda', papel: 'Guardiã da Brasa, de seis tranças e bainha queimada', quer: 'dormir uma noite inteira, uma vez só, antes de ficar velha', teme: 'que a chama de Larena apague no turno dela' },
          { n: 'Corvino Feixe', papel: 'feixeiro que anda à frente do Juiz de Brasa com as varas e o machado', quer: 'chegar à aposentadoria sem nunca ter usado o machado', teme: 'que o juiz se lembre de que ele existe' }
        ]
      },
      pontos: [
        { id: 'hospede', t: 'Ler o Juramento do Hóspede gravado no portão', txt: 'Em letra funda, numa chapa de ferro ao lado do braseiro: "Juro obedecer à Lei de Ferro enquanto estiver sob a montanha." Embaixo, menor, em letra de escrivão: "A marca da mão some em um mês. A promessa, não." Alguém riscou, muito tempo atrás, uma terceira linha, e o ferro foi polido por cima até ela sumir.' },
        { id: 'bolsa', t: 'Mexer na bolsa esquecida no banco de pedra', teste: { sv: 'sab', cd: 14 }, uma: 1,
          ok: { txt: 'A mão para no meio do caminho. Alguém do grupo ajeita a bolsa no banco, longe da borda, e segue andando. Uma velha que viu tudo de uma janela acena com a cabeça, devagar, como quem aprova um aluno.', fx: [{ xp: 25 }] },
          falha: { txt: 'A mão fecha na bolsa. Três pessoas se viram ao mesmo tempo, sem pressa, e uma delas já está andando na direção da Praça do Ouvido. Vocês largam a bolsa onde estava. Tarde: o rosto de vocês já consta.', fx: [{ rep: 'ferro', v: -1 }] } },
        { id: 'pedra', t: 'Fechar uma compra do jeito daqui, atirando uma pedra no chão', teste: { per: 'persuasao', cd: 12 }, uma: 1,
          ok: { txt: 'O mercador recolhe a pedra, guarda no bolso e baixa o preço sem dizer nada. Em Ferrumgard, estrangeiro que sabe jurar é quase gente.', fx: [{ xp: 20 }] },
          falha: { txt: 'A pedra quica errado e rola até o pé de um feixeiro. Ele olha a pedra, olha vocês, e anota alguma coisa num caderninho preso ao cinto.' } },
        { id: 'terracos', t: 'Perguntar o caminho pelos terraços', txt: 'Um aguadeiro conta nos dedos: embaixo, o portão dos Arcos e a Avenida das Cem Forcas; depois o Mercado das Lajes e o Bairro da Bigorna, onde ninguém olha para cima; no meio, o Fórum de Brasa e as casas de placa; ao lado, o Aqueduto e o Anfiteatro; e no terraço mais alto antes do Monte, o Pórtico dos Onze. "Para baixo de tudo", acrescenta, "só os mortos e o Cartório. E não é caminho, é fila."' },
        { id: 'silencio', t: 'Escutar as forjas da montanha', se: { imp: 'ferro', v: 'morto' }, txt: 'As chaminés da montanha estão frias. Pela primeira vez em trezentos anos não há martelo, e a cidade inteira fala baixo, como numa casa onde morreu alguém que mandava em tudo. Uma mulher passa a mão no peito, na marca cinzenta, e não sabe se está aliviada ou com medo.' }
      ]
    },

    /* ---------- o céu: a Abóbada rebitada ---------- */
    'lug:ferrumgard/ceu': {
      n: 'A Abóbada Rebitada',
      chamada: 'Subir ao terraço mais alto e olhar a Abóbada',
      estrato: 'ceu', variante: 'mitico',
      txt: {
        desc: 'Do terraço mais alto antes do Monte, o céu de Ferro fica perto demais: uma cúpula de ferro escuro, rebitada de estrelas que não piscam, posta sobre a coluna do Monte Juramento. Cada promessa cumprida debaixo dela crava um rebite novo; cada promessa quebrada solta um, e é por isso que caem estrelas. Lá no alto da coluna, dizem os sacerdotes, os Fiadores sentam em cadeiras de ferro, em semicírculo, e escutam.',
        clima: [
          'Uma estrela se solta e risca a Abóbada; alguém ao lado cospe e diz que foi dívida cobrada.',
          'A forja do Monte pulsa, e os rebites mais perto dela ficam vermelhos por um instante.',
          'No crepúsculo, para o lado do centro do mundo, o céu fica dourado demais, e quem está no alto jura ter ouvido um canto de três vozes que repete a mesma palavra.',
          'Nem uma nuvem: em Ferrumgard até o céu parece varrido.'
        ],
        sentidos: { cheiro: 'neve e limalha', som: 'o vento batendo na montanha como num sino rachado', luz: 'estrelas paradas como cabeças de prego' },
        gente: 'Namorados que vêm jurar debaixo do céu, um sacerdote de Aurex contando estrelas caídas num caderno, e um velho que sobe toda noite para ver se a dele ainda está lá.'
      },
      substitui: ['pontos'],
      pontos: [
        { id: 'contar', t: 'Contar os rebites de uma constelação', teste: { per: 'religiao', cd: 13 }, uma: 1,
          ok: { txt: 'Com a ajuda do sacerdote do caderno, você acha o Martelo Coxo, que aparece nas noites de forja acesa; a Loba de Hastor, de dentes à mostra sobre o norte; e a Chave de Matrena, que só se vê inteira no inverno. O sacerdote anota o seu nome ao lado das três, por cortesia, e diz que agora você consta no céu também.', fx: [{ xp: 30 }] },
          falha: { txt: 'A conta não fecha. Você recomeça três vezes, e há sempre um rebite a mais do que devia. O sacerdote fecha o caderno e diz que isso acontece com todo mundo, e que é melhor não pensar nisso.' } },
        { id: 'estrela', t: 'Esperar uma estrela cair e correr atrás dela', teste: { per: 'atletismo', cd: 15 }, uma: 1,
          ok: { txt: 'A estrela risca o céu e some atrás do Pórtico. Vocês correm três escadarias e acham, no lajedo, um rebite de ferro do tamanho de um punho, ainda morno. Ninguém compra; todo mundo quer ver. Um sacerdote pede, educado, que vocês o joguem no fosso da forja, "para não ficar devendo".', fx: [{ xp: 40 }, { flag: 'amb_ferro_rebite' }] },
          falha: { txt: 'Vocês correm, a estrela some, e alguém do grupo pisa em falso numa escadaria de basalto. A cidade inteira, de janela em janela, viu um estrangeiro correr atrás de dívida alheia.', fx: [{ dano: '1d4', t: 'cont' }] } },
        { id: 'crepusculo', t: 'Esperar o crepúsculo virado para o centro do mundo', teste: { sv: 'sab', cd: 13 }, uma: 1,
          ok: { txt: 'O céu do lado do centro do mundo fica dourado demais, e de muito longe vem um canto de três vozes que diz a mesma palavra três vezes. Os sacerdotes de olhos pintados nas pálpebras sobem correndo e se ajoelham: chamam aquilo de glória de Aurex. Vocês escutam até o fim e não cantam junto, e descem com a garganta seca.', fx: [{ xp: 40 }] },
          falha: { txt: 'Vocês escutam o canto de três vozes até o fim. No caminho de volta, alguém do grupo se pega cantarolando três notas iguais, e não sabe de onde tirou.', fx: [{ flag: 'amb_ferro_ouviu_tres' }] } },
        { id: 'jurar', t: 'Jurar alguma coisa debaixo da Abóbada', txt: 'Você pega uma pedra do terraço e diz em voz alta: "Se eu faltar, que Aurex me jogue como eu jogo esta pedra." A pedra bate no lajedo, e lá em cima, por um instante, você tem certeza de que um rebite brilhou. Os namorados do banco ao lado aplaudem baixinho.' }
      ],
      musica: 'ceu', luz: 'penumbra', perigo: 0
    },

    /* ---------- o alto: as chaminés da montanha ---------- */
    'lug:ferrumgard/alto': {
      n: 'O Terraço das Chaminés',
      chamada: 'Subir ao terraço das chaminés',
      estrato: 'alto', variante: 'muralha',
      txt: {
        desc: 'O telhado de Ferrumgard é a própria montanha. Aqui em cima as chaminés das forjas saem direto da rocha, cada uma com o número da forja gravado, e a fumaça sobe em colunas retas que o vento do Monte quebra lá no alto. Os fuliginosos, homens e mulheres pretos de carvão até os dentes, descem por elas com corda e escova e voltam cantando.',
        clima: ['Uma chaminé tosse uma nuvem de fagulhas, e um fuliginoso pula para o lado rindo.', 'O calor sobe da pedra e esquenta os pés através das botas.', 'Uma gárgula de ferro, em cima de uma chaminé, parece ter mudado de posição desde a última vez que alguém olhou.'],
        sentidos: { cheiro: 'carvão, enxofre e couro chamuscado', som: 'martelos lá embaixo, como chuva grossa num telhado', luz: 'cinza de fumaça, cortada de vermelho' },
        gente: 'Fuliginosos de corda no ombro, um vigia de forja com sino de mão, e gárgulas de ferro que ninguém lembra de ter visto instalar.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'fuliginoso', t: 'Ajudar um fuliginoso preso numa chaminé', teste: { per: 'atletismo', cd: 13 }, uma: 1,
          ok: { txt: 'Vocês puxam a corda juntos, e o homem sai da chaminé como uma rolha, preto e tossindo, e ri. Paga com o que tem: uma moeda e um conselho, "nunca respire quando a forja de número par soprar". Vocês não entendem o conselho, mas ele parece sério.', fx: [{ ouro: 1 }, { xp: 20 }] },
          falha: { txt: 'A corda escorrega, o fuliginoso desce mais um palmo e xinga em três dialetos de Durnhal. Os colegas dele chegam e resolvem, e olham vocês com pena.' } },
        { id: 'cidade', t: 'Ler a cidade lá de cima', teste: { per: 'percepcao', cd: 13 }, uma: 1,
          ok: { txt: 'Daqui se conta o mundo: a Avenida em linha reta até o portão, os três andares do Aqueduto, o Anfiteatro como uma panela de pedra, o Campo das Placas lá fora, e, a oeste, a fumaça baixa do Fojo dos Lobos. Você entende, de repente, que a cidade foi desenhada para ser vista daqui, por alguém que nunca desce.', fx: [{ xp: 25 }] },
          falha: { txt: 'A fumaça não deixa ver. Você só distingue a forja do Monte, lá em cima, e tem a sensação desconfortável de que ela também está distinguindo você.' } },
        { id: 'gritar', t: 'Gritar um juramento falso lá do alto, só para ver', txt: 'Você grita que vai pagar a cerveja de todo mundo amanhã. Ninguém lá embaixo ouve. Mas a palma da mão de quem jurou como hóspede arde de repente, como se tivesse encostado de novo na chapa do portão, e os fuliginosos riem até tossir. "A montanha ouve tudo", diz um. "Até o que é piada."' },
        { id: 'gargula', t: 'Encarar a gárgula que mudou de lugar', luta: { inim: [['gargula', 2]] } }
      ],
      encontros: [{ p: 1, g: [['gargula', 2]] }],
      musica: 'alto', luz: 'dia', perigo: 1
    },

    /* ---------- o interior: a Bigorna Fria ---------- */
    'lug:ferrumgard/interior': {
      n: 'A Bigorna Fria',
      chamada: 'Entrar na Bigorna Fria',
      estrato: 'interior', variante: 'taverna',
      txt: {
        desc: 'A Bigorna Fria é uma sala comprida de abóbada baixa, com uma bigorna de verdade no meio, que serve de balcão e não esquenta nunca. Gunda Ferrolho serve cerveja escura a quem tem marca e, aos hóspedes, depois de olhar a palma da mão de cada um. Na lareira ardem duas brasas em potes de barro, cada uma trazida da casa de um parente, como manda Larena.',
        clima: ['Um ferreiro conta a mesma piada pela terceira vez, e a mesa ri pela terceira vez, por educação.', 'Gunda limpa a bigorna com um pano, devagar, como quem acaricia um cão velho.', 'Alguém bate duas vezes o punho fechado sobre a marca, e outro responde do outro lado da sala.'],
        sentidos: { cheiro: 'cerveja escura, linguiça na brasa e ferro frio', som: 'canecas de estanho batendo na bigorna, e o riso baixo de quem paga antes de beber', luz: 'lamparinas de sebo e o vermelho das duas brasas' },
        gente: 'Ferreiros de antebraço queimado, legionários de folga, uma Guardiã da Brasa que entra só para esquentar as mãos, e Gunda, enorme, de braços cobertos de queimaduras antigas.'
      },
      substitui: ['pontos'],
      pontos: [
        { id: 'cerveja', t: 'Pedir cerveja escura e pagar antes', se: { ouro: 0.3 }, mostrar: 'A cerveja custa 3 pp, pagos antes', fx: [{ ouro: -0.3 }], txt: 'Gunda recebe a moeda primeiro e só depois enche a caneca. "Aqui se paga antes", explica. "Promessa de pagar depois é jura, e jura de bêbado é a que mais enforca." A cerveja é preta, amarga e quente na barriga como um conselho bom.' },
        { id: 'braco', t: 'Desafiar o ferreiro mais forte para uma queda de braço', teste: { per: 'atletismo', cd: 15 }, uma: 1,
          ok: { txt: 'O braço dele cede com um estalo que a sala inteira ouve. O ferreiro olha a própria mão com espanto, depois ri, paga uma rodada e jura, de pedra no chão, que vai treinar até a próxima.', fx: [{ ouro: 2 }, { xp: 25 }] },
          falha: { txt: 'O ferreiro deita o seu braço na madeira sem pressa, como quem fecha uma porta. Ninguém zomba: em Ferrumgard, quem perde e paga a rodada sai mais respeitado do que entrou.', fx: [{ ouro: -0.5 }, { dano: '1d4', t: 'cont' }] } },
        { id: 'brasas', t: 'Perguntar por que a lareira tem duas brasas', txt: 'Gunda leva um tempo para responder. "Uma veio da casa da minha irmã, quando abri a taverna. A outra veio da casa de uma vizinha, quando a minha irmã morreu e a brasa dela apagou junto." Ela ajeita os potes com a mão nua. "Larena não quis cadeira no céu. Ficou aqui, perto do fogo. Alguém tinha de ficar com a gente."' },
        { id: 'gunda', t: 'Perguntar a Gunda o que ela acha dos estrangeiros', txt: '"Choram pelos enforcados", ela diz, sem raiva. "Ninguém chora pelos que não foram roubados, nem vendidos, nem queimados, porque a Lei estava de pé." Depois põe mais cerveja na caneca de quem perguntou, sem cobrar. "Essa é por conta. Não é jura. É presente. Aprendam a diferença, que aqui ela salva vida."' },
        { id: 'rumores', t: 'Ouvir o que se fala nas mesas', acao: 'rumores', desc: 'O que se fala aqui' },
        { id: 'dormir', t: 'Pedir um catre no sótão da Bigorna', acao: 'estalagem', desc: 'Descanso longo seguro' },
        { id: 'pausa', t: 'Sentar perto das brasas por uma hora', descanso: 'curto', desc: 'Descanso curto' }
      ],
      musica: 'taverna', luz: 'penumbra', perigo: 0
    },

    /* ---------- o subsolo: as catacumbas de pé ---------- */
    'lug:ferrumgard/subsolo': {
      n: 'As Catacumbas de Pé',
      chamada: 'Descer às catacumbas de pé',
      estrato: 'subsolo', variante: 'catacumba',
      txt: {
        desc: 'Debaixo dos terraços, os mortos de Ferrumgard estão de pé. Cada um foi emparedado de frente para a pedra, com uma moeda fria sobre a marca, e na argamassa de cada nicho o escrivão escreveu o número e a palavra "cumprido". Os corredores seguem a cidade de cima, rua por rua, e quem conhece as catacumbas sabe em que casa está pela altura das moedas.',
        clima: ['Uma gota cai de uma moeda fria e faz um barulho de sino pequeno.', 'Atrás de uma parede, alguém arrasta os pés, devagar, sem sair do lugar.', 'O ar cheira a cal velha e, por um instante, a pão.'],
        sentidos: { cheiro: 'cal, pedra úmida e cera de vela apagada', som: 'gotas, e de vez em quando um raspar dentro de uma parede', luz: 'nenhuma, a não ser a que vocês trazem' },
        gente: 'Escrivães de baixa com lanterna e livro, um pedreiro que repara nichos rachados, e, de madrugada, gente que não devia estar ali.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'cumprido', t: 'Ler os nichos de uma rua de mortos', txt: '"Número 4.812. Cumprido." "Número 4.813. Cumprido." "Número 4.814. Cumprido em parte." Este último tem a moeda fria pregada com dois pregos, e a argamassa em volta foi refeita muitas vezes. O pedreiro que passa diz, sem parar: "Esse ainda está pagando. Volta e meia empurra."' },
        { id: 'madrugada', t: 'Seguir, de madrugada, um cheiro de pão e um sussurro', teste: { per: 'furtividade', cd: 14 }, uma: 1,
          ok: { txt: 'Num corredor sem saída, cinco pessoas repartem um pão no escuro, de joelhos, e uma lê em voz baixa uma folha copiada à mão: "Aos que estão em todos os reinos e em nenhum." Quando percebem vocês, ninguém corre. Uma mulher estende um pedaço de pão. "A manhã vem", diz. Se alguém do grupo responde "já vem", ela sorri; se não, sorri do mesmo jeito. Depois saem, cada um por um corredor.', fx: [{ xp: 50 }, { flag: 'amb_ferro_madrugada' }] },
          falha: { txt: 'Uma pedra rola debaixo da sua bota. O sussurro para. Quando vocês chegam, o corredor está vazio, e no chão de poeira alguém riscou com o dedo dois gravetos amarrados, e apagou com o pé quase tudo.' } },
        { id: 'ar', t: 'Seguir o tilintar de moedas que vem de debaixo do Fórum', teste: { per: 'percepcao', cd: 14 },
          ok: { txt: 'Vocês andam rua de mortos atrás de rua de mortos, guiados por um barulho de moeda caindo, até onde a cidade de cima é o Fórum. Ali a última parede não tem nicho: tem uma fenda funda e estreita, e de dentro dela sobe um ar quente, com cheiro de metal velho. Uma moeda passa raspando pela borda e some lá embaixo sem bater no fundo. Agora vocês sabem onde fica a Fenda do Cônsul.', fx: [{ flag: 'amb_ferro_fenda' }, { xp: 30 }] },
          falha: { txt: 'O tilintar vem de toda parte e de lugar nenhum, batendo de parede em parede. Vocês viram três esquinas de mortos e voltam ao mesmo nicho, o do número 4.814. Talvez com mais silêncio, outra noite, o som diga de onde vem.' } },
        { id: 'divida', t: 'Ler em voz alta a dívida escrita num nicho', luta: { inim: [['inquieto', 3], ['sepulcral', 1]] } },
        { id: 'escrivao', t: 'Ajudar Ottokar Lacre a conferir a fila da noite', teste: { per: 'investigacao', cd: 13 }, uma: 1,
          ok: { txt: 'O escrivão lê os números, vocês acham os nichos, e em duas horas ele dá baixa em onze mortos que estavam esperando havia meses. Ottokar chora sem barulho, de alívio, e diz que hoje ninguém da lista dele vai voltar para casa para esperar.', fx: [{ xp: 40 }, { rep: 'povo', v: 1 }] },
          falha: { txt: 'Vocês trocam dois números. Ottokar percebe a tempo, empalidece e refaz tudo sozinho, devagar. "Baixa errada é pior que baixa nenhuma", diz. "O morto volta, e volta bravo."' } }
      ],
      encontros: [{ p: 2, g: [['inquieto', 3]] }, { p: 1, g: [['sepulcral', 1], ['inquieto', 2]], nv: [4, 10] }],
      musica: 'subsolo', luz: 'trevas', perigo: 1
    },

    /* ---------- o abismo: a Fenda do Cônsul ---------- */
    'lug:ferrumgard/subsolo/abismo': {
      n: 'A Fenda do Cônsul',
      chamada: 'Descer pela fenda que nada fechava',
      estrato: 'abismo', variante: 'escadaria',
      txt: {
        desc: 'No fim da rua de mortos que fica debaixo do Fórum, a parede se abre numa fenda funda e estreita, que desce em degraus de pedra quebrada. É a fenda da lenda, a que se abriu no fórum e que nada fechava, até um cônsul pular dentro a cavalo, de armadura. Lá em cima ela fechou; aqui embaixo, nunca.',
        clima: ['Uma moeda cai de algum lugar lá de cima, quica de pedra em pedra e some sem bater no fundo.', 'O ar sobe quente, com cheiro de moeda velha e de pão.', 'A chama da lanterna se inclina para o fundo, sozinha.'],
        sentidos: { cheiro: 'metal velho, pedra quente e, muito ao longe, óleo de lobo', som: 'um tilintar de moedas que não para, e às vezes uma respiração enorme', luz: 'nenhuma que venha de baixo' },
        gente: 'Ninguém. Só moedas de trezentos anos, cada uma atirada lá em cima por alguém que precisava de coragem.'
      },
      acesso: { teste: { per: 'atletismo', cd: 14 }, fechado: 'A fenda é estreita, de pedra lisa e úmida. Sem corda, sem mão firme ou sem coragem, o fundo fica para outro dia.', revela: 'amb_ferro_fenda' },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'consul', t: 'Examinar o que sobrou do Cônsul que Pulou', txt: 'Numa laje, meio coberta de moedas, uma armadura antiga de couraça segmentada, vazia por dentro, e ao lado os ossos de um cavalo de guerra, inteiros, de pernas dobradas como quem descansa. No peito da couraça alguém riscou com a ponta de uma faca, de dentro para fora: "Jurei fechar." Lá em cima a fenda fechou. Ele cumpriu.' },
        { id: 'moedas', t: 'Encher os bolsos com as moedas de trezentos anos', teste: { sv: 'sab', cd: 13 }, uma: 1,
          ok: { txt: 'A mão para em cima das moedas. Cada uma tem um nome riscado e um pedido: coragem para jurar, coragem para não jurar, coragem para a sexta. Vocês deixam todas onde estão, e a fenda, por um instante, fica em silêncio, como quem agradece.', fx: [{ xp: 40 }] },
          falha: { txt: 'Os bolsos enchem. As moedas são frias, pesadas, e cada uma tem um nome riscado. Quem as carrega sente o peso de cada nome durante dias.', fx: [{ ouro: 10 }, { trevas: 1 }] } },
        { id: 'rumo', t: 'Seguir o ar quente pelas fendas laterais', teste: { per: 'sobrevivencia', cd: 15 }, uma: 1,
          ok: { txt: 'A fenda continua para o oeste por galerias de prata velha, mais velhas que as Minas de Durn, com trilhos de vagonete de ferro gasto. Está entulhada, mas o ar que passa cheira a pão quente e a óleo de lobo, e de muito longe vem um murmúrio de feira. Quem quiser chegar lá vai ter de descer por outra porta: pelas Minas de Durn, pelo Campo das Placas, pelo Fojo dos Lobos ou pelo Mosteiro dos Mudos.', fx: [{ xp: 50 }, { flag: 'amb_antro_rumo' }] },
          falha: { txt: 'Uma laje cede, e vocês escorregam um degrau inteiro de pedra antes de conseguir parar. Quando a poeira assenta, a passagem lateral está mais entulhada do que antes.', fx: [{ dano: '1d6', t: 'cont' }] } },
        { id: 'escutar', t: 'Encostar o ouvido na pedra do fundo', txt: 'Por baixo do tilintar das moedas, devagar como as estações, alguma coisa respira. Os fundeiros dizem que é o mar. As avós dizem que é a barriga do Velho do Ouro, roncando de fome. Vocês ficam muito tempo sem dizer nada, e quando falam, falam baixo.' }
      ],
      encontros: [{ p: 1, g: [['srd_diabo_barbado', 2]], nv: [5, 10] }, { p: 1, g: [['srd_elemental_terra', 1]], nv: [6, 10] }, { p: 1, g: [['gargula', 2]] }],
      musica: 'abismo', luz: 'trevas', perigo: 1
    },

    /* ==================================================================
       OS BAIRROS
       ================================================================== */
    'lug:ferrumgard/b:execucao': {
      n: 'A Avenida das Cem Forcas',
      chamada: 'Andar pela Avenida das Cem Forcas',
      variante: 'execucao',
      txt: {
        desc: 'Do portão até o Fórum, em linha reta, cem forcas de madeira preta, cinquenta de cada lado, cada uma com uma placa de ferro: o crime e o nome. De dez em dez forcas há um marco de Mensor com a distância até o Monte, como se os enforcados também estivessem a caminho de algum lugar. Os pendurados se mexem, porque aqui ninguém morre na corda, e uma mulher repete a própria placa em voz baixa, sem parar, como quem reza.',
        clima: ['Um corvo pousa numa forca, lê a placa com a cabeça torta e vai para a seguinte.', 'Um carroceiro conta as forcas em voz alta, por hábito, e erra na de número setenta.', 'O vento faz as cem cordas rangerem ao mesmo tempo, e a avenida inteira parece respirar.'],
        sentidos: { cheiro: 'madeira alcatroada, corvo e ferro frio', som: 'cordas rangendo e uma voz que repete um crime', luz: 'cinza, e as placas brilhando quando o sol acha um buraco' },
        gente: 'Carroceiros, legionários em passo contado, parentes que trazem água às escondidas e o pintor de placas, com a lata de tinta e uma escada.'
      },
      pontos: [
        { id: 'placas', t: 'Ler as placas, uma por uma', txt: '"Wendela Saibro: pesou pão com o polegar." "Rudolf e Karin Fole: fiaram quem fugiu." "Sem nome: não quis dizer o nome." "Ewald Prego, carcereiro: deixou a porta aberta por pena." Na última da fileira, a placa ainda está em branco, e o pintor de placas, sentado embaixo dela, almoça.' },
        { id: 'agua', t: 'Dar água à mulher que reza a própria placa', txt: 'Ela bebe sem parar de repetir: "Hilde Moura, aguadeira, vendeu água do aqueduto sem selo." Depois da água, a voz dela fica mais clara, e ela repete com mais vontade. Um legionário que passa finge que não viu. Outro, mais novo, para e olha a placa como quem lê o próprio nome.' },
        { id: 'cortar', t: 'Cortar a corda de um enforcado que ainda se mexe', teste: { per: 'furtividade', cd: 16 }, uma: 1,
          ok: { txt: 'A corda cede, o morto cai de pé, olha a própria placa no chão, pega a placa com cuidado e sai andando, devagar, rua acima, na direção da Praça do Ouvido. Vai se entregar de novo. Em Ferrumgard, até os mortos cumprem.', fx: [{ xp: 30 }] },
          falha: { txt: 'O feixeiro do juiz estava olhando. A vara de ferro desce nas suas costas sem raiva nenhuma, como quem conserta um erro, e o seu rosto vai para o caderninho.', fx: [{ dano: '1d6', t: 'cont' }, { rep: 'ferro', v: -1 }] } },
        { id: 'delator', t: 'Encarar o delator enforcado que desceu da corda', luta: { inim: [['a_delator', 1], ['inquieto', 2]] } }
      ],
      musica: 'cidade', luz: 'dia', perigo: 0
    },

    'lug:ferrumgard/b:templos': {
      n: 'O Terraço do Pórtico',
      chamada: 'Subir ao Terraço do Pórtico',
      variante: 'templos',
      txt: {
        desc: 'No terraço mais alto antes do Monte fica o Pórtico dos Onze, o templo dos Fiadores: um pódio alto, escadaria só na frente, oito colunas de basalto cintadas de ferro e um frontão em que Aurex segura a mão do Velho do Ouro afundando. A porta de bronze está cravada de pregos, um por ano, do chão até a altura de um homem. Gansos andam soltos pela escadaria, e todo mundo desvia deles.',
        clima: ['Um ganso grita, e uma fileira inteira de fiéis para no meio da escada.', 'Um sacerdote de manto cinza passa de olhos fechados e não tropeça: tem um olho aberto pintado sobre cada pálpebra.', 'Uma viúva de preto sobe a escada com a mão fechada, como quem leva alguma coisa pequena.'],
        sentidos: { cheiro: 'incenso de resina e penas molhadas', som: 'gansos, sandálias na pedra e o Rol dos Fiadores sendo dito lá dentro', luz: 'a do céu, branca e dura, batendo no bronze da porta' },
        gente: 'Sacerdotes de Aurex de olhos pintados, Guardiãs da Brasa, viúvas, gansos e um velho contador de pregos.'
      },
      pontos: [
        { id: 'pregos', t: 'Contar os pregos da porta de bronze', txt: 'O velho contador de pregos faz isso há quarenta anos e diz o número antes de você terminar: trezentos e trinta e um, e o próximo é no Dia de Umbral. Depois aponta, sem dizer nada, para o palmo de bronze liso que ainda sobra no alto da porta, e passa o dedo na garganta, rindo, como quem conta uma piada velha.' },
        { id: 'ganso', t: 'Tentar segurar um ganso de Matrena', teste: { per: 'adestrar', cd: 14 }, uma: 1,
          ok: { txt: 'O ganso se deixa pegar, grita uma vez e se aquieta no seu braço como um gato. Uma velha se aproxima, toca a sua mão e diz que os gansos acordaram a guarda na noite do cerco, e que quem eles escolhem é guarda também.', fx: [{ xp: 20 }] },
          falha: { txt: 'O ganso grita como uma cidade sitiada, e mais vinte respondem. Em um instante há dois legionários de lança baixa entre você e as aves. "Matar um ganso é forca", lembra um. "Assustar é multa."', fx: [{ ouro: -1 }] } },
        { id: 'viuva', t: 'Seguir a viúva de mão fechada até a porta lateral', txt: 'Ela entra pela porta pequena do lado do pódio, vai até o fundo e abre a mão diante do nicho vazio: é um prego sem cabeça. Deixa o prego no chão de pedra, junto de outros, e sai sem olhar para trás. Quando você pergunta para quem é, ela responde só: "Para quem não tem nome na placa."' },
        { id: 'templo', t: 'Procurar os sacerdotes de manto cinza', acao: 'templo', desc: 'Cura, purificação e os mortos' }
      ],
      musica: 'cidade', luz: 'dia', perigo: 0
    },
    'lug:ferrumgard/b:templos/interior': {
      n: 'A Nave dos Doze Nichos',
      chamada: 'Entrar no Pórtico dos Onze',
      estrato: 'interior', variante: 'nave',
      txt: {
        desc: 'Dentro do Pórtico, doze nichos em semicírculo olham para quem entra. Onze têm estátua de ferro e bronze: Aurex no meio, de pedra negra na mão e auréola de ouro rachada; Matrena com os gansos aos pés; Hastor sem rosto debaixo da viseira; Caldor coxo; Mensor andando; Dívio atrás do balcão; Umbral de duas caras. Um nicho está vazio, e a placa debaixo dele foi raspada até ficar lisa.',
        clima: ['O Rol dos Fiadores é dito em voz alta: onze nomes e, no lugar do décimo segundo, um silêncio do tamanho de um nome curto.', 'A chama de Larena arde numa lareira baixa, fora dos nichos, porque ela não quis cadeira.', 'Um sacerdote varre o chão do nicho vazio com uma vassoura de palha, sem olhar para o que varre.'],
        sentidos: { cheiro: 'cera, ferro e resina', som: 'a litania, e o eco de cada passo indo de nicho em nicho', luz: 'lamparinas aos pés de cada estátua, menos de uma' },
        gente: 'Sacerdotes de olhos pintados, juramentados que vêm renovar o Juramento e uma Guardiã da Brasa de turno, de pé, acordada.'
      },
      substitui: ['pontos'],
      pontos: [
        { id: 'nicho', t: 'Olhar de perto o nicho vazio', txt: 'A placa foi raspada com tanto cuidado que ficou mais lisa que as outras, como se alguém tivesse polido um nome até ele sair. No chão de pedra do nicho há a marca gasta de dois pés descalços, mais funda nos calcanhares, de quem ficou de pé ali muito tempo. Os pregos sem cabeça das viúvas estão empilhados num canto, à espera da vassoura.' },
        { id: 'rol', t: 'Ouvir o Rol dos Fiadores do começo ao fim', teste: { per: 'religiao', cd: 14 }, uma: 1,
          ok: { txt: 'Onze nomes, ditos em ordem. Depois, no lugar do décimo segundo, os sacerdotes param juntos, respiram juntos e seguem, como músicos que pulam um compasso que todos sabem. O silêncio dura exatamente o tempo de um nome curto. Você sai sabendo o tamanho da coisa que falta, mesmo sem saber o que é.', fx: [{ xp: 40 }, { flag: 'amb_ferro_silencio' }] },
          falha: { txt: 'Você conta dez nomes, ou doze, nunca onze. Um sacerdote percebe a sua boca se mexendo e diz, com doçura, que contar os Fiadores é coisa de herege, e que estrangeiro só escuta.' } },
        { id: 'prego', t: 'Deixar um prego sem cabeça no nicho, como as viúvas', teste: { per: 'furtividade', cd: 13 }, uma: 1,
          ok: { txt: 'O prego fica no chão de pedra, junto dos outros. Ninguém viu. Por um instante a nave inteira parece mais silenciosa, e a chama de Larena, na lareira baixa, estala uma vez.', fx: [{ xp: 30 }, { flag: 'amb_ferro_prego_nicho' }] },
          falha: { txt: 'Um sacerdote de olhos pintados vê. Não diz nada. Mas no dia seguinte o prego não está mais lá, e o seu nome está num papel na Praça do Ouvido, ao lado da palavra "curioso".', fx: [{ rep: 'ferro', v: -1 }] } },
        { id: 'olhos', t: 'Perguntar a um sacerdote por que pinta os olhos', txt: '"Para que Aurex me veja mesmo quando eu piscar", ele responde, e fecha os olhos para mostrar: as pálpebras têm dois olhos abertos, pintados com cuidado, de íris dourada. "Nos crepúsculos de glória, quando o céu do centro fica dourado, a gente pinta de novo." Ele não pisca o resto da conversa, e isso cansa mais a você do que a ele.' },
        { id: 'templo', t: 'Pedir aos sacerdotes cura ou bênção', acao: 'templo', desc: 'Cura, purificação e os mortos' }
      ],
      musica: 'conversa', luz: 'penumbra', perigo: 0
    },
    'lug:ferrumgard/b:templos/subsolo': {
      n: 'A Lareira de Larena',
      chamada: 'Descer à chama de Larena',
      estrato: 'subsolo', variante: 'camara',
      txt: {
        desc: 'Debaixo do Pórtico, numa câmara baixa de abóbada enegrecida, arde a chama de Larena, que nunca apagou. As Guardiãs da Brasa velam por turnos, de branco liso com a bainha queimada e o cabelo em seis tranças, e não dormem, porque se a chama apagar a guardiã de turno é emparedada viva. Na parede do fundo há uma fileira de nichos fechados com argamassa antiga, cada um com um nome de mulher.',
        clima: ['A chama baixa um dedo, e três guardiãs se inclinam ao mesmo tempo para soprar.', 'Uma guardiã jovem belisca o próprio braço para não fechar os olhos.', 'O calor da câmara cheira a lenha boa, e é o único lugar quente de verdade em Ferrumgard.'],
        sentidos: { cheiro: 'lenha de faia, cera e tecido chamuscado', som: 'o estalo da chama e a respiração de quem não dorme', luz: 'dourada, inteira, a única luz boa da cidade' },
        gente: 'As Guardiãs da Brasa, e Velda, a do turno da noite, que não dorme há nove anos.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'brasa', t: 'Pedir uma brasa emprestada para uma lareira nova', txt: 'A guardiã põe a brasa num pote de barro com cinza e entrega com as duas mãos, como se entrega um recém-nascido. "Não é minha", diz. "É dela. Vocês devolvem acendendo outra." Em Durnhal, lareira acesa com pederneira é casa sem família.' },
        { id: 'velar', t: 'Oferecer-se para velar a chama uma hora, para Velda fechar os olhos', teste: { sv: 'con', cd: 13 }, uma: 1,
          ok: { txt: 'Velda dorme sentada, segurando a sua manga, por uma hora inteira. A chama não baixa. Quando acorda, ela chora sem barulho e diz que foi a primeira vez em nove anos. Depois volta ao posto, mais reta, e não agradece, porque agradecer seria admitir que dormiu.', fx: [{ xp: 50 }, { flag: 'amb_ferro_velou' }] },
          falha: { txt: 'O calor é bom demais. Você cochila, a chama baixa, e Velda acorda gritando e sopra até ela subir de novo. Ninguém fala com vocês na saída, e isso é pior do que qualquer castigo.' } },
        { id: 'nomes', t: 'Ler os nomes dos nichos fechados da parede', txt: '"Aurélia, do turno da madrugada." "Brígida, a moça." "Sem nome, a que tossiu." São onze nichos em trezentos anos. As guardiãs passam por eles todo dia, de cabeça baixa, e cada uma tem a sua preferida, para quem conta as coisas do turno.' },
        { id: 'soprar', t: 'Soprar a chama para ver se ela apaga mesmo', txt: 'Antes que o ar saia da sua boca, três guardiãs estão entre você e a chama, de mãos abertas, sem dizer nada. A mais velha tem o rosto de quem já viu alguém tentar. Vocês saem sem ser expulsos, o que é pior.', fx: [{ rep: 'ferro', v: -1 }] }
      ],
      musica: 'conversa', luz: 'dia', perigo: 0
    },
    'lug:ferrumgard/b:templos/alto': {
      n: 'O Frontão de Aurex',
      chamada: 'Subir ao frontão do Pórtico',
      estrato: 'alto', variante: 'telhado',
      txt: {
        desc: 'Pela escada dos limpadores se chega ao frontão do Pórtico, onde o relevo de Aurex é maior que uma casa. O deus segura a mão do Velho do Ouro, que afunda na terra de boca aberta, e os escultores puseram na boca do Velho uma pedra, a pedra que a mãe deu no lugar do menino. De perto não dá para saber se Aurex está puxando o pai para cima ou empurrando para baixo.',
        clima: ['O vento do Monte assobia na auréola rachada de Aurex.', 'Um limpador raspa musgo dos dedos do Velho, com cuidado de enfermeiro.', 'Lá embaixo, a porta de bronze brilha como um prato de moedas.'],
        sentidos: { cheiro: 'pedra fria e excremento de ganso', som: 'vento e o raspar de uma escova', luz: 'branca, de céu aberto' },
        gente: 'Limpadores de frontão, que trabalham amarrados e não olham para baixo.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'maos', t: 'Olhar as duas mãos de perto', teste: { per: 'investigacao', cd: 13 }, uma: 1,
          ok: { txt: 'A mão de Aurex é de basalto liso. A do Velho foi pintada de ouro tantas vezes que a pintura ficou grossa como couro, e por baixo dela os dedos do Velho apertam os de Aurex com mais força do que os de Aurex apertam os dele. Os limpadores sabem disso, e não comentam.', fx: [{ xp: 30 }] },
          falha: { txt: 'De perto, as duas mãos são só pedra, e a pedra não diz nada. Um limpador ri da sua cara e diz que todo mundo sobe esperando entender alguma coisa.' } },
        { id: 'aureola', t: 'Perguntar por que a auréola é rachada', txt: 'O limpador mais velho dá de ombros. "Sempre foi. O escultor que fez a primeira inteira morreu na semana seguinte, e desde então todo escultor de Ferrumgard deixa uma rachadura, por garantia." Ele passa o dedo na fenda dourada. "Aurex não reclama. Acho que ele acha que é verdade."' },
        { id: 'prego', t: 'Cravar um prego no frontão, por conta própria', teste: { per: 'atletismo', cd: 15 }, uma: 1,
          ok: { txt: 'O prego entra na argamassa entre duas pedras, num lugar que ninguém vai achar. Os limpadores fingem que não viram, e um deles, depois, crava o dele do lado.', fx: [{ xp: 25 }] },
          falha: { txt: 'O martelo escorrega, o pé escorrega atrás, e só a corda dos limpadores salva você de um tombo de três terraços. Eles puxam você de volta sem dizer nada, e cobram a corda.', fx: [{ dano: '1d4', t: 'cont' }, { ouro: -1 }] } }
      ],
      musica: 'alto', luz: 'dia', perigo: 0
    },

    'lug:ferrumgard/b:forum': {
      n: 'O Fórum de Brasa',
      chamada: 'Andar até o Fórum de Brasa',
      variante: 'execucao',
      txt: {
        desc: 'O Fórum de Brasa é uma praça retangular cercada de pórticos de colunas lisas. Num lado fica a basílica do Tribunal de Brasa, um salão de três naves com uma abside onde está a bigorna que queima a mão do perjuro; no outro, a cúria do Senado, de portas sempre abertas para cadeiras sempre vazias. No meio, a rostra de onde se leem as sentenças, enfeitada com esporões de navio e algemas.',
        clima: ['Da rostra, um arauto lê uma sentença com voz de quem lê o preço do trigo.', 'Um feixeiro passa à frente de um juiz de manto com faixa cor de ferrugem, com o feixe de varas e o machado no ombro.', 'Num ponto do lajedo, sem marca nenhuma, as pessoas jogam uma moeda ao passar, por costume.'],
        sentidos: { cheiro: 'pedra varrida e o cheiro de carne queimada que sai, às vezes, da basílica', som: 'sentenças, e o silêncio de quem as ouve', luz: 'branca, de céu aberto, sem uma sombra fora do lugar' },
        gente: 'Juízes de brasa, escrivães, feixeiros, réus de mãos atadas e uma multidão que vem ouvir as sentenças como quem vem ouvir música.'
      },
      pontos: [
        { id: 'sentenca', t: 'Ouvir as sentenças lidas da rostra', txt: '"Joachim Ferraz, por jurar preço e cobrar outro: a mão na bigorna." "Liesl Ganso, por esconder o filho desertor: a família inteira às minas." "Sem nome, por recusar o Juramento: o Anfiteatro, na sexta grande." A multidão não aplaude nem vaia. Escuta, anota de cabeça e vai embora.' },
        { id: 'moeda', t: 'Jogar uma moeda no lugar da fenda que fechou', se: { ouro: 0.1 }, fx: [{ ouro: -0.1 }], txt: 'A moeda quica no lajedo, rola e para. Ninguém a pega: é do Cônsul que Pulou. Um velho do lado diz que, quando ele era menino, a pedra ali ainda era morna, e que de noite, encostando o ouvido, dava para ouvir moedas caindo lá embaixo, muito fundo.' },
        { id: 'voz', t: 'Oferecer-se como Voz de um réu que ninguém defende', teste: { per: 'persuasao', cd: 15 }, uma: 1,
          ok: { txt: 'O juiz demora a entender que um estrangeiro pediu a palavra, e mais ainda a decidir que a Lei permite. Você fala. A sentença muda de forca para mina, que em Durnhal é chamada de misericórdia. O réu não agradece; olha você como quem não sabe se ganhou ou perdeu. A multidão guarda o seu rosto.', fx: [{ xp: 60 }, { rep: 'povo', v: 1 }] },
          falha: { txt: 'A sentença não muda. O seu nome vai para o Livro dos Juramentos com uma anotação ao lado: "falou por perjuro". O escrivão escreve com uma letra muito bonita.', fx: [{ rep: 'ferro', v: -1 }] } },
        { id: 'basilica', t: 'Espiar a basílica pela porta lateral', txt: 'Três naves de colunas, bancos de pedra cheios, e lá no fundo, na abside, a bigorna, vermelha de brasa. Um homem de mãos amarradas é levado até ela. Antes de você ver o resto, um feixeiro fecha a porta lateral com o pé, educado. "Sessão fechada para estrangeiro", diz. "Aberta para o cheiro."' }
      ],
      musica: 'cidade', luz: 'dia', perigo: 0
    },
    'lug:ferrumgard/b:forum/interior': {
      n: 'A Cúria das Cem Placas',
      chamada: 'Entrar na Cúria do Senado',
      estrato: 'interior', variante: 'salao',
      txt: {
        desc: 'A Cúria é uma sala retangular de degraus de bancos vazios, com cem placas de ferro polido nas paredes, uma para cada família de placa. Os senadores existem, e não vêm: o Senado não governa desde que a forja acendeu. Só um homem está sempre ali, sentado no banco mais baixo, de manto cinza: o Tribuno Mudo, o último tribuno do povo, num cargo que existe para ficar calado.',
        clima: ['Um escravo de limpeza lustra uma placa até ela refletir o rosto dele inteiro.', 'O Tribuno Mudo abre a boca, como se fosse falar, e fecha de novo.', 'Uma placa da parede está virada ao contrário, com o lado liso para fora.'],
        sentidos: { cheiro: 'óleo de lustrar e pó de trezentos anos', som: 'o eco de cada passo, que volta multiplicado por cem', luz: 'cem placas devolvendo a mesma lamparina' },
        gente: 'Lustradores de placa, um ou outro senador idoso que vem dormir, e o Tribuno Mudo.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'placa', t: 'Perguntar por que uma placa está virada', txt: 'Um lustrador explica baixinho: é a lei das máscaras. Família que perde a placa perde o direito de mostrar as máscaras dos antepassados, e a placa dela é virada para a parede até alguém comprar o nome. "Os Ferrate venderam as máscaras no inverno passado", conta. "Quem comprou, ninguém diz. Mas dizem que paga com moeda tirada da neve."' },
        { id: 'tribuno', t: 'Sentar ao lado do Tribuno Mudo e esperar', teste: { per: 'intuicao', cd: 14 }, uma: 1,
          ok: { txt: 'Vocês ficam uma hora em silêncio com ele. No fim, sem olhar para vocês, o Tribuno levanta um dedo e aponta para os bancos de cima, todos vazios, e depois para a porta, por onde se ouve a cidade. Depois põe a mão no peito, sobre a marca, e fecha os olhos. Vocês entendem que ele falou, e que disse muito.', fx: [{ xp: 40 }] },
          falha: { txt: 'Vocês esperam, falam, perguntam. O Tribuno não se mexe. Um lustrador avisa, com pena, que o último a fazer o Tribuno falar foi o próprio Tribuno, trinta anos atrás, e que desde então o cargo ficou mais difícil.' } },
        { id: 'sentar', t: 'Sentar numa cadeira de senador, já que estão todas vazias', teste: { per: 'enganacao', cd: 15 }, uma: 1,
          ok: { txt: 'Você senta com a cara de quem herdou a cadeira. Um lustrador vem, faz uma mesura e pergunta se o senador deseja a placa lustrada hoje. Você deseja. Por meia hora, uma família de placa de Ferrumgard tem um representante, e é você.', fx: [{ xp: 25 }] },
          falha: { txt: 'Dois feixeiros aparecem na porta antes de você se ajeitar. Não tocam em você. Esperam você levantar, como se espera uma criança terminar a birra.', fx: [{ rep: 'ferro', v: -1 }] } }
      ],
      musica: 'conversa', luz: 'penumbra', perigo: 0
    },

    'lug:ferrumgard/b:mercado': {
      n: 'O Mercado das Lajes',
      chamada: 'Andar até o Mercado das Lajes',
      variante: 'mercado',
      txt: {
        desc: 'O Mercado das Lajes ocupa um terraço inteiro, e as bancas não têm tranca nem cadeado: a mercadoria passa a noite ali, coberta com um pano, e de manhã está toda lá. Vende-se linguiça na brasa, pão de ração, sopa de forja, papa de legião e o molho de peixe do Grilhão em potes lacrados, e vende-se sem gritar. Ao lado fica a Forja Imperial, que tem o melhor aço do continente, e, mais adiante, a Praça do Ouvido, onde se vende o resto.',
        clima: ['Uma vendedora de linguiça vira a brasa com os dedos e não se queima.', 'Uma criança paga um pão com uma moeda e espera o troco com a mão aberta, séria como um juiz.', 'O martelo da Forja Imperial dá a hora melhor que o sino.'],
        sentidos: { cheiro: 'linguiça na brasa, pão de ração e peixe fermentado', som: 'pregões falados baixo e o martelo da Forja Imperial', luz: 'cinza, com o vermelho das brasas das bancas' },
        gente: 'Forjanos de avental, donas de casa de cesto e lista, legionários comprando vinagre de marcha e escreventes da Praça do Ouvido em horário de almoço.'
      },
      pontos: [
        { id: 'forja', t: 'Entrar na Forja Imperial', loja: 'ferro', desc: 'Armas, armaduras e o aço de Ferro' },
        { id: 'sopa', t: 'Comer uma tigela de sopa de forja', se: { ouro: 0.1 }, fx: [{ ouro: -0.1 }, { cura: '1d4' }], txt: 'Sopa grossa de feijão, toucinho e pão velho, cozida numa panela de ferro em cima de uma brasa de forja, que dá a ela um gosto de fumaça e de ferro. Os forjanos comem de pé, em três colheradas, e voltam ao trabalho. Você come sentado, e a vendedora acha graça.' },
        { id: 'bolsa', t: 'Deixar a própria bolsa num banco de pedra e voltar uma hora depois', txt: 'A bolsa continua lá, intacta. Em volta dela, três velhos fazem roda, vigiando. Não saíram para almoçar por causa de vocês. Um deles estende a mão e cobra a hora de vigia, um cobre por cabeça, e os outros dois concordam com a cabeça: é justo.', fx: [{ ouro: -0.03 }] },
        { id: 'ouvido', t: 'Passar pela Praça do Ouvido sem parar', txt: 'Um balcão de pedra comprido, vinte guichês e vinte escreventes. Num quadro de ardósia, os preços do dia. A fila dá a volta na praça, e ninguém fala alto. Vocês passam sem parar, como recomendou Gunda, e mesmo assim um escrevente levanta os olhos quando vocês passam e molha a pena.' }
      ],
      musica: 'cidade', luz: 'dia', perigo: 0
    },

    'lug:ferrumgard/b:nobre': {
      n: 'As Casas de Placa',
      chamada: 'Andar até as Casas de Placa',
      variante: 'nobre',
      txt: {
        desc: 'Nos terraços do meio ficam as casas das cem famílias de placa, que não governam e não podem ser enforcadas sem voto do Senado. São cubos de pedra escura de porta numerada como os outros, mas por dentro têm átrio: um pátio coberto com uma abertura quadrada no teto e um tanque embaixo, onde cai a neve. Na porta, criados lustram as máscaras de ferro dos antepassados, uma por uma, e falam baixo perto delas.',
        clima: ['De uma porta entreaberta vem o barulho de um banquete deitado: risos, taças e alguém recitando os Fastos.', 'Um criado sai com uma máscara de ferro embrulhada num pano, como quem leva um bebê ao médico.', 'Neve derretida pinga de um átrio para a rua, por um cano de bronze em forma de boca.'],
        sentidos: { cheiro: 'óleo de lustrar, carne assada e neve', som: 'taças, e o tilintar das portinhas de ferro dos armários de máscaras', luz: 'a do átrio, que cai de cima em quadrado' },
        gente: 'Senadores de manto com faixa cor de ferrugem, criados de casa antiga e atores contratados para os enterros, que ensaiam andar como os mortos.'
      },
      pontos: [
        { id: 'mascaras', t: 'Ver os criados lustrarem as máscaras', txt: 'Cada máscara é uma folha de ferro batida sobre o rosto de um morto, com o nome gravado na testa por dentro. Os criados falam com elas enquanto lustram: "Bom dia, senhor avô." "Hoje tem neve, senhora tia." Nos enterros de família, atores vestem as máscaras e andam na frente do cortejo, para que os mortos velhos vejam o novo chegar.' },
        { id: 'banquete', t: 'Entrar num banquete deitado como artistas contratados', teste: { per: 'atuacao', cd: 14 }, uma: 1,
          ok: { txt: 'Os convivas comem reclinados em divãs em torno de uma mesa baixa, e o anfitrião serve por último a si mesmo, como manda o costume. Vocês cantam, contam, fazem rir, e no fim são pagos em prata e numa travessa de sobras que alimentaria o Bairro da Bigorna por um dia.', fx: [{ ouro: 5 }, { xp: 30 }] },
          falha: { txt: 'A apresentação não agrada. O anfitrião, educado, manda servir vocês por último, depois dele, que é o último. Vocês saem sem comer, com uma moeda de cobre cada e muita cortesia.', fx: [{ ouro: 0.1 }] } },
        { id: 'fiador', t: 'Pedir a uma família de placa que seja fiadora do grupo', txt: 'O porteiro leva o pedido para dentro e volta rindo. O senador mandou dizer que fiador de estrangeiro é gancho na Ponte, e que ele já tem idade para ficar de cabeça para baixo. Mas mandou também um pão do triunfo, branco e redondo, pela ousadia.', fx: [{ item: 'racao' }] }
      ],
      musica: 'cidade', luz: 'dia', perigo: 0
    },
    'lug:ferrumgard/b:nobre/interior': {
      n: 'O Átrio da Casa Ferrate',
      chamada: 'Entrar no átrio da Casa Ferrate',
      estrato: 'interior', variante: 'salao',
      txt: {
        desc: 'A Casa Ferrate perdeu a placa no inverno passado, e o átrio dela é o retrato disso. O tanque continua recebendo a neve pela abertura do teto, os divãs continuam em volta da mesa baixa, mas o armário das máscaras, de portinhas de ferro com o nome de cada antepassado, está aberto e vazio. Uma velha criada, Hermínia, continua lustrando as portinhas.',
        clima: ['A neve cai no tanque e derrete sem barulho.', 'Hermínia diz bom dia a uma portinha vazia, por hábito, e depois pede desculpas.', 'O último Ferrate, um rapaz magro, atravessa o átrio sem olhar para o armário.'],
        sentidos: { cheiro: 'óleo de lustrar e casa fria', som: 'pingos no tanque e portinhas de ferro batendo com o vento', luz: 'o quadrado branco do teto' },
        gente: 'Hermínia, a criada, e o último dos Ferrate, que ainda não decidiu se vai embora.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'herminia', t: 'Perguntar a Hermínia para onde foram as máscaras', txt: '"Vendidas", ela diz, lustrando. "Para pagar a dívida do patrão velho. Um senhor gordo, muito educado, veio buscar, e contou uma por uma, e pagou com moeda fria, molhada, como se tivesse tirado da neve." Ela para de lustrar. "Ele disse que coleciona. Que guarda bem. Que eles ficam todos juntos, com os de outras casas, numa parede. Os meus senhores numa parede de estranhos."' },
        { id: 'portinha', t: 'Abrir a única portinha que está trancada', teste: { per: 'prestidigitacao', cd: 15 }, uma: 1,
          ok: { txt: 'Dentro, uma máscara pequena, de mulher, que o comprador não levou porque Hermínia escondeu a chave no avental. Ela vê, e não briga: chora. "É a da senhora, a primeira que eu servi." Você fecha a portinha e devolve a chave a ela, e Hermínia guarda a chave no peito.', fx: [{ xp: 40 }, { flag: 'amb_ferro_mascara_ferrate' }] },
          falha: { txt: 'A fechadura é velha e boa. Hermínia ouve o barulho, vem devagar e fica de pé ao seu lado até você desistir, sem dizer uma palavra.' } },
        { id: 'rapaz', t: 'Conversar com o último Ferrate', txt: 'Ele tem dezenove anos e a marca ainda rosada. Diz que vai se alistar numa legião da Planície, porque legionário morto em batalha tem máscara paga pelo Império. "Assim pelo menos um Ferrate volta para o armário", diz, e ri, e o riso não dá certo.' }
      ],
      musica: 'conversa', luz: 'penumbra', perigo: 0
    },

    'lug:ferrumgard/b:cortico': {
      n: 'O Bairro da Bigorna',
      chamada: 'Descer ao Bairro da Bigorna',
      variante: 'cortico',
      txt: {
        desc: 'No terraço mais baixo, onde desembocam os canais de escória que descem da montanha como rios de vidro escuro, fica o Bairro da Bigorna, onde ninguém olha para cima. Os pobres de Ferrumgard moram em blocos de cinco andares de quartos iguais, com escada de fora, e cada porta tem o seu número pintado. Aqui a Lei é a mesma de cima, mas chega mais cansada.',
        clima: ['Um canal de escória estala ao esfriar, e uma fileira de roupa no varal estremece.', 'Uma mulher sobe cinco andares de escada de fora com um pote de brasa nas mãos, sem derramar uma fagulha.', 'De uma janela, alguém canta a canção do ninar da marca, baixinho.'],
        sentidos: { cheiro: 'escória quente, sopa rala e lã molhada', som: 'escadas de ferro rangendo, crianças contando forcas, uma bigorna de rua', luz: 'o laranja dos canais, que ilumina tudo de baixo para cima' },
        gente: 'Forjanos de turno da noite, aguadeiras, catadores de escória, viúvas da Avenida e gente que olha para os pés.'
      },
      pontos: [
        { id: 'senha', t: 'Perguntar baixinho onde se compra pão quente', teste: { per: 'intuicao', cd: 14 }, uma: 1,
          ok: { txt: 'Uma velha de xale escolhe o momento em que a escória estala para responder. "Pão quente se compra embaixo, onde ninguém jura. Pela galeria velha dos trilhos das Minas de Durn, depois da última lamparina dos condenados. Ou por uma cova vazia do Campo das Placas, que tem escada." Ela some na escada antes de você agradecer.', fx: [{ xp: 30 }, { flag: 'amb_antro_senha' }] },
          falha: { txt: 'A velha a quem você perguntou responde em voz alta, clara, para o pátio inteiro: "Pão quente é na padaria da Rua do Fole, estrangeiro." Uma janela se fecha. Outra se abre.' } },
        { id: 'brasa', t: 'Ajudar uma família a subir uma brasa emprestada cinco andares', teste: { per: 'atletismo', cd: 12 }, uma: 1,
          ok: { txt: 'Vocês sobem a escada de fora com o pote como quem leva uma coroa, e no quinto andar a lareira nova acende com a brasa da casa da avó. A família convida para a sopa, rala e quente, e o pai bate duas vezes o punho sobre a marca na direção de vocês, que é o maior cumprimento que ele sabe.', fx: [{ cura: '1d6', em: 'todos' }, { rep: 'povo', v: 1 }] },
          falha: { txt: 'No terceiro andar o pote escorrega, e a brasa rola escada abaixo, quicando, e apaga no pátio. A família ri, apesar de tudo, e manda o filho do meio buscar outra na casa da tia.' } },
        { id: 'gritar', t: 'Gritar no pátio que alguém do bloco mentiu', txt: 'Em um minuto o pátio está vazio. Cada porta tem um olho na fresta, e cada olho está decidindo se vale a pena ir até a Praça do Ouvido contar que um estrangeiro gritou. Ninguém vai. Mas ninguém, também, abre a porta para vocês pelo resto do dia.', fx: [{ rep: 'povo', v: -1 }] },
        { id: 'escoria', t: 'Seguir um canal de escória até onde ele sai da montanha', txt: 'O canal desce da rocha num arco de vidro escuro, ainda morno, e entra no bairro por uma boca de pedra. É por ali que entra quem não quer pôr a mão na chapa do Juramento do Hóspede, e os moradores sabem, e fingem que não sabem, porque entrou por ali também o avô de metade deles.' }
      ],
      musica: 'cidade', luz: 'penumbra', perigo: 0
    },
    'lug:ferrumgard/b:cortico/interior': {
      n: 'A Cozinha do Bloco Nove',
      chamada: 'Entrar na cozinha comum do Bloco Nove',
      estrato: 'interior', variante: 'taverna',
      txt: {
        desc: 'O Bloco Nove tem uma cozinha só para os cinco andares, no térreo, com um fogão de ferro do tamanho de uma carroça e uma mesa comprida onde come quem chegar. Cada família traz o que tem, e a panela é uma só. Não é taverna, porque não se cobra; mas é onde se conta tudo, e onde o Bairro da Bigorna ri.',
        clima: ['Uma avó corta pão de ração em fatias tão finas que dá para ler através delas.', 'Alguém começa uma canção de legião, e a mesa inteira completa os versos sujos.', 'O fogão estala, e um gato pula da mesa para o colo de um estranho.'],
        sentidos: { cheiro: 'papa de legião, toucinho e lã secando perto do fogo', som: 'colheres, risadas e a canção do ninar da marca, cantada em deboche', luz: 'a boca do fogão, vermelha, e uma lamparina só' },
        gente: 'Famílias inteiras de forjanos, um legionário de muleta, aguadeiras e quem estiver com fome.'
      },
      substitui: ['pontos'],
      pontos: [
        { id: 'papa', t: 'Pôr alguma coisa na panela e comer junto', se: { ouro: 0.2 }, mostrar: 'Quem senta, contribui: 2 pp', fx: [{ ouro: -0.2 }, { cura: '1d6', em: 'todos' }], txt: 'A papa de legião é trigo cozido com toucinho, grossa como argamassa e boa como abraço. Você ganha a melhor colher da casa, a que tem o cabo inteiro, e uma pergunta de cada lado da mesa ao mesmo tempo.' },
        { id: 'cancao', t: 'Aprender a canção do ninar da marca', txt: '"Dorme, que a brasa já esfriou, / dorme, que a Lei te anotou. / Quem diz verdade dorme quente, / quem diz mentira o peito sente." No Bairro da Bigorna se canta com um verso a mais, que não está em lugar nenhum e todo mundo sabe: "E quem não jura dorme em paz, / que a Lei não sabe o que ele faz." A mesa inteira canta o último verso baixinho, olhando a porta.' },
        { id: 'legionario', t: 'Ouvir o legionário de muleta', txt: 'Ele perdeu a perna na Planície Rubra e voltou com o soldo cortado pela metade. Conta que, antes da batalha, os veteranos juravam baixinho "pelo sangue do touro", e que os sacerdotes de Aurex dizem que esse deus não existe. "Não existe", ele concorda. "Mas quem jurou por ele voltou mais vezes do que quem não jurou."' },
        { id: 'rumores', t: 'Ouvir o que se conta na mesa comprida', acao: 'rumores', desc: 'O que se fala aqui' },
        { id: 'pausa', t: 'Cochilar perto do fogão', descanso: 'curto', desc: 'Descanso curto' }
      ],
      musica: 'taverna', luz: 'penumbra', perigo: 0
    },

    'lug:ferrumgard/b:portao': {
      n: 'Os Arcos do Triunfo',
      chamada: 'Andar até os Arcos do Triunfo',
      variante: 'portao',
      txt: {
        desc: 'Na entrada da cidade, três arcos de ferro e pedra, com relevos de legiões em marcha, prisioneiros acorrentados e a águia de ferro com um prego nas garras. No ático do arco do meio, em letras de bronze, a lista dos povos vencidos. Debaixo dele, ao lado de um braseiro aceso, a chapa do Juramento do Hóspede espera a palma de cada estrangeiro.',
        clima: ['Um oficial de luvas grossas aponta a chapa para uma família de mascates, sem dizer nada.', 'Um corvo pousa no ático e bica uma letra de bronze, como quem lê.', 'Uma carroça de presos entra pelo arco da esquerda, e a cidade abre caminho sem olhar.'],
        sentidos: { cheiro: 'brasa, pele queimada e cavalo', som: 'cascos no lajedo, o chiado da chapa e um oficial dizendo as mesmas palavras o dia inteiro', luz: 'a do braseiro, e o bronze das letras quando o sol bate' },
        gente: 'Oficiais do portão, mascates em fila, legionários voltando de campanha e um Leitor de Corvos, de capuz e bastão curvo, que olha o céu.'
      },
      pontos: [
        { id: 'lista', t: 'Ler a lista dos povos vencidos no ático', teste: { per: 'historia', cd: 12 }, uma: 1,
          ok: { txt: 'Povos que já não existem, cidades que viraram aldeia, reinos que viraram comarca. Lá no fim, em letra nova e ainda brilhante, está escrito "a Planície Rubra" pela metade, com espaço de sobra depois, à espera.', fx: [{ xp: 25 }] },
          falha: { txt: 'As letras estão altas e gastas. Você só consegue ler, com certeza, a primeira palavra: "Vencidos".' } },
        { id: 'triunfo', t: 'Perguntar pela lei do triunfo', txt: 'O oficial conta com orgulho: o general vitorioso desfila numa carroça de ferro, e um condenado vai atrás dele o desfile inteiro, dizendo ao ouvido: "Lembra que juraste." O povo ganha pão do triunfo, branco e redondo, jogado das carroças. "O último desfile foi há dois anos", diz. "O condenado errou a frase uma vez. Foi enforcado no fim, por perjúrio."' },
        { id: 'corvos', t: 'Perguntar ao Leitor de Corvos o que o céu diz hoje', teste: { per: 'intuicao', cd: 13 }, uma: 1,
          ok: { txt: 'Ele lê o voo de três corvos antes de responder, e responde para você, não para o oficial: "Dizem que vocês vão ficar mais tempo do que pensam." Depois baixa a voz. "Os corvos sempre dizem isso de estrangeiro. Às vezes acertam."', fx: [{ xp: 20 }] },
          falha: { txt: 'O Leitor de Corvos olha para você em vez de olhar para os corvos, e não diz nada. Um oficial explica, depois, que ele não lê gente, só passarinho.' } }
      ],
      musica: 'cidade', luz: 'dia', perigo: 0
    },
    'lug:ferrumgard/b:portao/alto': {
      n: 'O Ático dos Vencidos',
      chamada: 'Subir ao ático do arco do meio',
      estrato: 'alto', variante: 'muralha',
      txt: {
        desc: 'Pela escada estreita dentro do pilar se chega ao ático do arco do meio, onde as letras de bronze da lista dos vencidos são do tamanho de um braço. Daqui se vê a Avenida das Cem Forcas inteira, em linha reta, e a estrada do sul sumindo nas colinas de pinheiro. O vento é tanto que os Leitores de Corvos amarram o capuz.',
        clima: ['Uma letra de bronze solta range no vento, presa por um prego só.', 'Lá embaixo, as cem forcas parecem uma cerca.', 'Um corvo pousa a um braço de distância e espera alguma coisa de você.'],
        sentidos: { cheiro: 'vento e bronze', som: 'o vento nas letras, como uma flauta de lata', luz: 'muita, e sem sombra nenhuma' },
        gente: 'Um Leitor de Corvos aprendiz, que vem treinar sozinho, e os corvos.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'letra', t: 'Arrancar a letra de bronze solta', teste: { per: 'atletismo', cd: 15 }, uma: 1,
          ok: { txt: 'A letra sai na sua mão: um "O" de bronze do tamanho de um escudo pequeno, pesado e frio. Agora algum povo vencido está escrito errado lá em cima. Um ferro-velho do Bairro da Bigorna paga bem e não pergunta.', fx: [{ ouro: 4 }, { rep: 'ferro', v: -1 }] },
          falha: { txt: 'A letra cede de uma vez, você desequilibra, e só o parapeito salva o resto do corpo. A letra cai na Avenida, quica e para aos pés de um feixeiro.', fx: [{ dano: '1d6', t: 'cont' }] } },
        { id: 'aprendiz', t: 'Aprender com o aprendiz a ler um voo de corvo', teste: { per: 'natureza', cd: 13 }, uma: 1,
          ok: { txt: 'Corvo que voa para o Monte: sentença confirmada. Para o mar: perdão, ou fuga. Em roda: alguém mentiu. O aprendiz confessa que o mestre inventa metade, e que a outra metade acerta.', fx: [{ xp: 25 }] },
          falha: { txt: 'Os corvos voam em todas as direções ao mesmo tempo. O aprendiz diz que isso quer dizer "não pergunte".' } },
        { id: 'vista', t: 'Olhar a estrada do sul até onde a vista alcança', txt: 'A estrada desce em linha reta, de marco em marco, até as colinas de pinheiro da Terra das Sextas, e lá longe se vê, num morro, uma forca de três andares, a mais alta do Império. Daqui ela parece um brinquedo. Daqui, tudo em Durnhal parece um brinquedo bem guardado.' }
      ],
      musica: 'alto', luz: 'dia', perigo: 0
    },

    'lug:ferrumgard/b:aqueduto': {
      n: 'O Aqueduto dos Três Andares',
      chamada: 'Andar até o Aqueduto dos Três Andares',
      variante: 'mercado',
      txt: {
        desc: 'O Aqueduto atravessa a cidade em três andares de arcos, trazendo a neve derretida dos picos até as cisternas cobertas. Debaixo dele, as aguadeiras enchem as bilhas nas bicas de bronze e carregam a água para os terraços, e cada bica tem um selo, porque envenenar água em Ferrumgard dá forca para a rua inteira. É a água mais limpa do Império, e a mais vigiada.',
        clima: ['Uma aguadeira equilibra três bilhas na cabeça e cumprimenta com o queixo.', 'A água canta dentro do canal lá em cima, como um riacho que mora num prédio.', 'Um vigia de água prova um gole de cada bica, devagar, e anota o gosto.'],
        sentidos: { cheiro: 'pedra molhada e neve', som: 'água correndo lá no alto e bilhas batendo', luz: 'a sombra dos arcos, listrada' },
        gente: 'Aguadeiras, vigias de água com a sua caneca de estanho e meninos de recado que correm entre os pilares.'
      },
      pontos: [
        { id: 'beber', t: 'Beber da bica de bronze', fx: [{ cura: '1d4', em: 'todos' }], txt: 'A água é tão fria que dói nos dentes e tão limpa que tem gosto de nada, o que no resto do Império é luxo. Uma aguadeira ri da sua cara de espanto. "Neve do Monte", diz. "Jurada. Ninguém mexe."', uma: 1 },
        { id: 'vigia', t: 'Perguntar ao vigia de água como ele sabe que não há veneno', txt: '"Provando", ele diz, e prova. "Trinta e um anos." Mostra a caneca de estanho, gasta de tanta boca. "Se um dia eu cair duro aqui, a cidade inteira fica sabendo antes de beber. É o ofício mais honrado de Ferrumgard, e o mais curto, quando dá errado."' },
        { id: 'canal', t: 'Descer o canal de cima numa tábua', teste: { per: 'acrobacia', cd: 15 }, uma: 1,
          ok: { txt: 'A tábua corre no canal como um trenó na neve, por cima dos três andares de arcos, e a cidade passa embaixo, terraço por terraço. Vocês saem molhados até a alma, rindo, numa cisterna de distribuição, e um vigia escandalizado anota o nome de cada um como "nadador".', fx: [{ xp: 40 }] },
          falha: { txt: 'A tábua bate num desvio de pedra, e você para de cara num registro de bronze. A água continua; você não.', fx: [{ dano: '1d6', t: 'cont' }] } }
      ],
      musica: 'cidade', luz: 'dia', perigo: 0
    },
    'lug:ferrumgard/b:aqueduto/alto': {
      n: 'O Canal do Alto',
      chamada: 'Subir à torre do aqueduto',
      estrato: 'alto', variante: 'torre',
      txt: {
        desc: 'No alto da torre de distribuição, onde o canal se divide em três, a água corre ao lado dos pés numa calha de pedra, e a cidade inteira fica embaixo. Daqui se vê a Abóbada de perto, com os rebites aparecendo um por um quando escurece, e os picos de neve de onde a água vem. É o lugar mais alto de Ferrumgard que não pertence a um deus.',
        clima: ['A primeira estrela aparece em cima do Monte, como um prego que alguém acabou de bater.', 'O canal sussurra, e às vezes parece dizer um nome.', 'Um vigia velho fuma um cachimbo de barro, de costas para a cidade, olhando a neve.'],
        sentidos: { cheiro: 'água fria e fumo de cachimbo', som: 'o canal, e lá embaixo a cidade baixinha', luz: 'o crepúsculo, e depois os rebites do céu' },
        gente: 'Bertholdo, o vigia mais velho do Aqueduto, que sobe todo fim de tarde.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'ceu', t: 'Olhar a Abóbada aparecer, rebite por rebite', txt: 'Escurece, e as estrelas aparecem uma de cada vez, paradas, como cabeças de prego numa tampa de ferro. Bertholdo conta em voz baixa: "Uma promessa. Outra. Outra." Uma estrela risca o céu e some. Ele para de contar e tira o cachimbo da boca, como quem tira o chapéu num enterro.' },
        { id: 'bertholdo', t: 'Perguntar a Bertholdo por que olha a neve e não a cidade', teste: { per: 'persuasao', cd: 12 }, uma: 1,
          ok: { txt: '"Porque a cidade eu conheço", diz. "A neve, não. A neve vem de cima de tudo, de onde nem a Lei chega, e cai igual na Avenida e no Pórtico, no juiz e no enforcado." Ele oferece o cachimbo. "Quando eu morrer, quero a baixa aqui em cima. Já pedi. Negaram. Peço de novo todo ano."', fx: [{ xp: 25 }] },
          falha: { txt: 'Bertholdo não responde. Fuma. Depois de muito tempo diz que estrangeiro faz pergunta demais, e que a neve não faz pergunta nenhuma, e por isso é boa companhia.' } },
        { id: 'nome', t: 'Escutar o que o canal parece dizer', teste: { sv: 'sab', cd: 14 }, uma: 1,
          ok: { txt: 'Não é nome nenhum: é a água batendo nas juntas da calha, de três em três pedras, num ritmo que parece fala. Você entende isso, e o encanto passa, e fica só a água, que já é muito.', fx: [{ xp: 20 }] },
          falha: { txt: 'O canal diz um nome, e é o seu. Você sabe que não é, e mesmo assim desce da torre olhando para trás.', fx: [{ cond: 'amedrontado' }] } }
      ],
      musica: 'ceu', luz: 'penumbra', perigo: 0
    },
    'lug:ferrumgard/b:aqueduto/subsolo': {
      n: 'A Cisterna Coberta',
      chamada: 'Descer à cisterna coberta',
      estrato: 'subsolo', variante: 'cisterna',
      txt: {
        desc: 'Debaixo do último arco do Aqueduto, uma escada desce para uma cisterna coberta do tamanho de um templo, com colunas de pedra em fileiras que somem no escuro e uma água preta e parada até os joelhos das colunas. Uma barca de tábua amarrada a um anel serve aos vigias. Nas paredes do fundo, de antes da Lei nova, há inscrições da República.',
        clima: ['Uma gota cai do teto e o círculo dela demora muito para chegar à parede.', 'Alguma coisa transparente desliza entre duas colunas, devagar.', 'O seu próprio passo volta do escuro três vezes.'],
        sentidos: { cheiro: 'pedra molhada e água parada', som: 'gotas, eco e o remo na água', luz: 'nenhuma, e a água devolve a lanterna em dobro' },
        gente: 'Ninguém, a não ser na troca dos vigias, de manhã.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'remar', t: 'Remar até a parede do fundo e ler as inscrições', teste: { per: 'historia', cd: 13 }, uma: 1,
          ok: { txt: 'Letras da República, gastas pela umidade: "O que se promete à água, a água guarda." Embaixo, outra mão, mais nova, acrescentou: "E devolve." E, mais embaixo ainda, alguém riscou dois gravetos amarrados, tão pequenos que só se veem com a lanterna encostada.', fx: [{ xp: 30 }] },
          falha: { txt: 'A barca gira no escuro e vocês perdem a direção da parede. Quando acham, a lanterna está fraca demais para ler.' } },
        { id: 'eco', t: 'Gritar uma palavra na cisterna', txt: 'Você grita "juro", porque é a palavra que sai. A cisterna devolve: "juro", "juro", "juro", cada vez mais longe, e depois, muito longe, uma quarta vez, mais baixa, que não parece o seu eco. Vocês remam de volta sem combinar.' },
        { id: 'mergulho', t: 'Mergulhar atrás das moedas que brilham no fundo', teste: { per: 'atletismo', cd: 14 }, uma: 1,
          ok: { txt: 'Moedas de promessa, jogadas por gerações de aguadeiras: você volta com um punhado e com os dentes batendo de frio.', fx: [{ ouro: 4 }] },
          falha: { txt: 'A água é tão fria que o corpo esquece de nadar. Você volta à tona sem moeda nenhuma, sem ar e sem uma das botas.', fx: [{ dano: '1d4', t: 'frio' }] } },
        { id: 'cubo', t: 'Enfrentar a coisa transparente entre as colunas', luta: { inim: [['srd_cubo_gelatinoso', 1]] } }
      ],
      encontros: [{ p: 1, g: [['srd_cubo_gelatinoso', 1]] }, { p: 1, g: [['srd_rato_gigante', 4]] }],
      musica: 'subsolo', luz: 'trevas', perigo: 1
    },

    'lug:ferrumgard/b:anfiteatro': {
      n: 'O Anfiteatro das Sextas',
      chamada: 'Andar até o Anfiteatro das Sextas',
      variante: 'execucao',
      txt: {
        desc: 'O Anfiteatro das Sextas é uma elipse de pedra de três andares de arcos com meias-colunas, que nos dias de sol se cobre com um toldo de lona alcatroada puxado por cordas. Nos dias comuns a areia está rastelada, lisa como uma página em branco. Nas sextas grandes, os condenados por perjúrio contra a fé descem a ela, e por baixo da areia, ligado por um túnel ao Fojo, há um porão de grades de onde vêm os lobos.',
        clima: ['Um rasteleiro alisa a areia e, de vez em quando, joga mais areia por cima de uma mancha escura.', 'O toldo enfunado estala como uma vela de navio.', 'De baixo da areia vem um uivo abafado, e os pombos da arquibancada voam todos ao mesmo tempo.'],
        sentidos: { cheiro: 'areia, alcatrão e bicho', som: 'cordas, lona, e por baixo de tudo os lobos', luz: 'a sombra listrada do toldo, ou o sol inteiro na areia' },
        gente: 'Rasteleiros, marinheiros de terra que puxam o toldo, vendedores de almofada para a pedra da arquibancada e tratadores do Fojo.'
      },
      pontos: [
        { id: 'areia', t: 'Andar na areia rastelada', txt: 'A areia é funda e fofa, e os seus passos ficam marcados atrás de você como numa praia. No meio da arena há uma pedra lisa, à altura do joelho, sem inscrição nenhuma, que os rasteleiros contornam. "É onde os da fé ajoelham", diz um. "Sempre ali. Ninguém manda. Eles vão sozinhos."' },
        { id: 'toldo', t: 'Ajudar a turma do toldo a puxar as cordas', teste: { per: 'atletismo', cd: 13 }, uma: 1,
          ok: { txt: 'O toldo sobe com um estalo, e a arena inteira cai na sombra. Os marinheiros de terra pagam a ajuda em prata e em histórias: que nas sextas grandes vem gente de todo Durnhal, e que a sexta mais cheia da memória deles foi a de um homem que não quis jurar e que os lobos não quiseram comer.', fx: [{ ouro: 2 }, { xp: 20 }] },
          falha: { txt: 'A corda queima as palmas e escapa. O toldo cai torto sobre um lado da arquibancada, e os marinheiros de terra suspiram como quem já esperava.', fx: [{ dano: '1d4', t: 'cont' }] } },
        { id: 'juizes', t: 'Sentar no banco dos juízes, de pedra polida', txt: 'Você senta. O banco é frio e tem o desenho de nádegas importantes gasto na pedra. Um rasteleiro olha de longe e cospe na areia, devagar, e depois rastela o cuspe. É tudo o que ele pode dizer, e diz.', fx: [{ rep: 'ferro', v: -1 }] }
      ],
      musica: 'cidade', luz: 'dia', perigo: 0
    },
    'lug:ferrumgard/b:anfiteatro/subsolo': {
      n: 'O Porão das Grades',
      chamada: 'Descer ao porão debaixo da areia',
      estrato: 'subsolo', variante: 'masmorra',
      txt: {
        desc: 'Debaixo da arena, corredores de pedra baixa cheios de grades de ferro: jaulas para os lobos do Fojo de um lado, celas para os condenados das sextas do outro, e no meio um túnel que vai até o Fojo, uma légua de escuro com cheiro de bicho. A areia da arena peneira pelas frestas do teto e cai como poeira de ampulheta.',
        clima: ['Um lobo encosta o focinho na grade e cheira o ar na sua direção, com calma.', 'Uma voz de mulher, numa cela, diz baixinho uma frase de três palavras e outra voz responde com duas.', 'A areia cai do teto num fio fino e contínuo.'],
        sentidos: { cheiro: 'lobo, palha suja e ferro', som: 'patas na pedra, correntes e uma reza curta', luz: 'tochas de piche nos cantos' },
        gente: 'Tratadores do Fojo, carcereiros de sexta e os condenados que esperam a próxima.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'presa', t: 'Falar com a mulher da cela que reza', txt: 'Ela tem cabelo grisalho e mãos de lavadeira, e foi presa porque não quis jurar pela marca. "Digo sim ou não", explica, como quem explica uma receita. "Isso não basta para eles." Quando vocês vão embora, ela diz "a manhã vem", e da cela ao lado alguém responde "já vem", e as duas riem baixinho, como meninas.' },
        { id: 'grade', t: 'Abrir a grade da cela', teste: { per: 'prestidigitacao', cd: 16 }, uma: 1,
          ok: { txt: 'A fechadura cede. A mulher olha a grade aberta, depois olha vocês, e não sai. "Se eu fugir, sorteiam três da minha rua", diz. "É a lei de Sortília." Ela fecha a grade de novo, com cuidado, por dentro, e agradece como quem agradece uma visita.', fx: [{ xp: 40 }] },
          falha: { txt: 'O carcereiro de sexta ouve o metal e vem, sem pressa, com a tocha. Não prende ninguém: só anota. Em Ferrumgard, anotar é pior.', fx: [{ rep: 'ferro', v: -1 }] } },
        { id: 'tunel', t: 'Seguir o túnel na direção do Fojo', txt: 'Uma légua de escuro, com cheiro de bicho e marcas de unha nas paredes. Na metade, uma passagem lateral, mais velha, desce, tapada com pedras soltas e com carne seca pendurada na frente, para os lobos não sentirem o cheiro que sai dela. O cheiro é de vela e de gente.' },
        { id: 'lobos', t: 'Entrar na jaula dos lobos de sexta', luta: { inim: [['lobo_atroz', 3]] } }
      ],
      encontros: [{ p: 2, g: [['lobo_atroz', 2]] }, { p: 1, g: [['juramentado', 1], ['srd_mastim', 2]], se: { semFlag: 'imp_ferro_morto' } }],
      musica: 'subsolo', luz: 'penumbra', perigo: 1
    }
  });
})();
