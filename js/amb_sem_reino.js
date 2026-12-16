/* Crônicas de Vaelmor — AMBIENTES AUTORAIS das Terras sem Reino (1/5).
   O macroambiente (reino:sem_reino), as duas regiões, as nove comarcas e o coração do Turfal do Vau:
   Vau-das-Lápides (onde o jogo começa), o Moinho dos Corvos, o Campo dos Sem-Lápide e a Cova dos Mil Pregos.
   Só AMB.registrar / AMB.registrarMuitos (docs/MUNDO.md §2). Valide com: node tools/validar_ambientes.js js/amb_sem_reino.js */
'use strict';

/* ======================================================================
   Macroambiente, regiões e comarcas
   ====================================================================== */
AMB.registrarMuitos({
  'reino:sem_reino': {
    n: 'As Terras sem Reino',
    txt: {
      desc: 'Aqui nenhum trono manda e nenhum deus tem casa própria. A Marca de Brumafunda é a costura mal dada entre os quatro impérios, onde as estradas se cruzam debaixo de uma forca de quatro braços; o Limiar é a ferida no meio do mundo, que todos os mapas deixam em branco. Quem vive aqui não paga tributo a coroa nenhuma e paga a todas um pouco: em corda, em prego, em lágrima, em nome. Os impérios olham para cá como se olha para o fundo do quintal, onde se joga o que não presta e onde, de noite, alguma coisa remexe.',
      clima: ['Quatro estandartes rasgados batem no vento, e nenhum é daqui.', 'Um mascate jura por três deuses diferentes na mesma frase, por garantia.', 'Uma patrulha de Ferro passa sem parar, como quem atravessa um charco.', 'A névoa não respeita fronteira, e aqui ninguém finge que respeita.'],
      sentidos: { cheiro: 'turfa queimada, corda alcatroada e terra que não para de ser revolvida', som: 'martelos de prego, sinos rachados e, de vez em quando, uma unha na madeira', luz: 'um cinza que vem de todo lado e de lugar nenhum' },
      gente: 'Brumeiros de pá e prego, juncais que riem, cordoeiros, carpideiras, hereges de duas fés que os impérios queimam, e os da Borda, que escrevem o próprio nome no braço para não perdê-lo.'
    },
    pontos: [
      { id: 'sr_quem_manda', t: 'Perguntar quem manda aqui', txt: 'Ninguém, e todo mundo. O carrasco-mor tem a chave da corda, a tabeliã tem o livro das covas, o pregueiro-mor tem o ferro, o mestre do cais tem a balança, o barão tem a terra e a abadessa tem o choro. Na Borda, manda quem tem tinta. Nenhum deles tem um rei por cima, e é por isso que cada um manda como rei.' },
      { id: 'sr_medo', t: 'Perguntar do que se tem medo', txt: 'Do martelo que para. Da corda que afrouxa. Do silêncio no convento. Da névoa que tira a vontade e do chão quente que tira o nome. E, mais que tudo, do dia em que os quatro impérios resolverem concordar sobre alguma coisa, porque da última vez que concordaram uma cidade inteira virou cinza.' },
      { id: 'sr_vizinhos', t: 'Ouvir como os impérios falam daqui', txt: 'Em Ferrumgard dizem "terra sem jura", e não é elogio. Em Mil Espelhos, "o canto que o espelho não pega". Os elfos de Aelvarin dizem "o lodo", e as Marés, "a praia onde o mar cospe". Os quatro mandam soldados de vez em quando, para enforcar um herege, cobrar um imposto que ninguém paga ou pendurar um dos seus no braço certo da forca. Depois vão embora, e a névoa fecha atrás deles.' },
      { id: 'sr_fes', t: 'Perguntar pelas fés que sobram aqui', txt: 'Aqui se reza no altar que estiver mais perto e se jura pelo deus de quem estiver passando. Mas é aqui, porque ninguém manda direito, que vivem as duas fés que os impérios queimam: a das irmãs da Abadia, que querem que a morte volte a ser inteira, e a dos madrugadores, que repartem pão no escuro e se despedem dizendo que a manhã vem.' }
    ],
    musica: 'viagem', v: 1
  },

  'reg:brumafunda': {
    txt: {
      desc: 'Brumafunda é o pântano onde a terra devolve os mortos. A névoa sobe até os joelhos e não desce nunca, os cemitérios transbordam na cheia, e os vivos enterram de bruços, com dois pregos atravessando os tornozelos, e ainda assim ouvem unha raspando tampa de noite. É a Marca, fronteira de quatro impérios e terra de ninguém. Aqui o pobre vende o próprio corpo para pagar a cova da mãe, e a estalagem mais alegre se chama Caixão Sorridente, e as duas coisas são verdade ao mesmo tempo.',
      clima: ['Uma pá bate em pedra, longe, e para.', 'Um sino rachado toca a hora errada.', 'Alguém crava prego num tornozelo, e o som atravessa a névoa.', 'A lama engole a bota até o meio e devolve com um estalo.', 'Um corvo pousa num poste e conta os que passam, de cabeça torta.'],
      sentidos: { cheiro: 'turfa molhada, cal, sebo de vela e uma doçura podre que sobe do chão', som: 'sapos, martelos, choro de aluguel e o raspar que ninguém comenta', luz: 'branca e sem sombra, como dentro de um copo de leite' },
      gente: 'Turfeiros, malhadeiros, juncais, varzeanos, redeiros e outeireiros: seis povos que se desprezam com carinho e que, na hora da cheia, pregam os mortos uns dos outros sem cobrar.'
    },
    pontos: [
      { id: 'bru_lei', t: 'Aprender a lei da Marca', txt: 'Em Brumafunda não há lei de rei, há lei de ofício. Quem vende osso por ferro tem a mão pregada à mesa. Quem ri no turno de choro deve madrugadas ao convento. Quem esconde um prometido paga com o próprio corpo. Quem tem corda pode ser chamado a julgar. Cada comarca tem a sua, e todas acabam do mesmo jeito: com alguém de bruços e dois pregos.' },
      { id: 'bru_porque', t: 'Perguntar por que os mortos não ficam deitados', txt: 'Cada um tem a sua resposta. O padre de Vau diz que é castigo. As irmãs da Abadia dizem que a morte anda quebrada e chega pela metade. Os turfeiros dizem que a terra é ruim, os juncais dizem que é piada de mau gosto, e as carpideiras dizem que é falta de choro. Ninguém diz que não sabe, que é a única resposta que ninguém aguentaria ouvir.' }
    ],
    v: 1
  },

  'reg:limiar': {
    txt: {
      desc: 'O Limiar é a cratera no meio do mundo, redonda como um prato, onde nada cresce e o chão é morno como pele de febre. Cada reino dá a ela o nome do seu além: o Termo, o Poente Fundo, o Umbigo da Roda, a Outra Margem, a Décima Porta. Os que moram na Borda a chamam só de Ferida, escrevem o próprio nome no braço e leem de novo a cada vez que acordam, porque aqui o esquecimento sobe do chão como calor. No centro, a Torre do Último Sino cresce um osso por noite.',
      clima: ['Alguém para no meio de uma frase e não lembra como ela começava.', 'As pegadas atrás de vocês somem, e as da frente continuam.', 'Um pássaro cinzento voa baixo, sem barulho de asa.', 'A luz tem a cor de uma lembrança que não é de vocês.'],
      sentidos: { cheiro: 'metal quente, cinza de carvão e tinta', som: 'um zumbido de bronze que fica no ouvido depois que para', luz: 'desbotada, como roupa lavada demais' },
      gente: 'Guias de borda amarrados por corda, leitores de parede, esquecidos que sorriem, e os de capuz cinzento e sineta, que passam a caminho da Torre e diante de quem a Borda inteira tapa os ouvidos.'
    },
    pontos: [
      { id: 'lim_lei', t: 'Ler a lei da Borda', txt: 'Está na Pedra da Lei e no braço de cada morador: ninguém desce além da última pedra branca sem corda e sem alguém segurando a outra ponta. Quem solta a ponta tem o nome apagado. Quem cava no Campo dos Sinos é expulso a pedradas. E quem ajuda os de capuz a subir a Torre nunca mais é escrito por ninguém, o que aqui é o mesmo que nunca ter nascido.' },
      { id: 'lim_nome', t: 'Escrever o próprio nome no braço', fx: [{ flag: 'amb_lim_nome' }], txt: 'O carvão arranha. A letra sai torta na primeira vez e certa na segunda. Um guia de borda lê o que foi escrito em voz alta, devagar, e devolve o braço como quem devolve uma coisa emprestada. "Agora, se esquecer, pelo menos alguém lê para você."' },
      { id: 'lim_centro', t: 'Perguntar o que há no centro', txt: 'Ninguém responde direito. Uma guia diz que é onde o mundo foi cortado; um leitor de parede diz que é onde ele foi costurado; uma esquecida diz que foi para lá que desceu o porquê dela. Todos concordam que ali o chão é mais fino, e que quem desce sem corda encontra exatamente o que procurava e não volta para contar.' }
    ],
    v: 1
  },

  /* ---------- as comarcas de Brumafunda ---------- */
  'com:bru_outeiros_forca': {
    txt: {
      desc: 'A estrada sobe e a névoa fica para trás, deitada lá embaixo como um lençol sobre o pântano. Nos Outeiros a voz não volta, e por isso se fala alto; o vento seca as cordas novas esticadas entre estacas, e elas cantam. Tudo aqui tem cheiro de corda alcatroada, e todo viajante é um pouco juiz.',
      clima: ['Cordas novas cantam no vento como bicho fino.', 'Uma bota velha pende de um galho, sozinha, girando.', 'Corvos esperam nos braços da forca, todos virados para a mesma estrada.'],
      sentidos: { cheiro: 'corda alcatroada, sidra e capim seco', som: 'vento, cordas cantando e carroças das quatro estradas', luz: 'limpa e dura, a única de Brumafunda que faz sombra' }
    },
    pontos: [
      { id: 'out_juiz', t: 'Perguntar pelo Juiz Que Passa', txt: 'Não é santo de altar: é o primeiro estranho de cada manhã. Os outeireiros acreditam que o mundo manda pela estrada, todo dia, um juiz disfarçado. Ao amanhecer, quem chega primeiro à Encruzilhada recebe pão, sal e uma pergunta que a família guardou a noite inteira, e a resposta vale como sentença dentro de casa. Cuidado com o que se responde de barriga cheia.' },
      { id: 'out_pao', t: 'Comer pão de forca', txt: 'Redondo e duro, com um nó de massa por cima, assado nos dias de execução e vendido à multidão. Dizem que dá sorte comer o nó primeiro. A vendedora espera vocês morderem para dizer, sorrindo, que amanhã tem enforcamento, e que o pão de amanhã vai ser melhor.' }
    ],
    v: 1
  },
  'com:bru_turfal_vau': {
    txt: {
      desc: 'O chão cede a cada passo, macio e morno, como se respirasse. Degraus de turfa preta descem para a água em toda parte, a fumaça das lareiras fica parada sobre os telhados, e uma fila de carrinhos de mão leva defuntos para a Feira, cada um com uma fita parda no tornozelo. Aqui se enterra melhor que em qualquer canto de Brumafunda, e por isso se enterra caro.',
      clima: ['Um turfeiro encosta o ouvido na parede de turfa e só volta a cavar depois de um bom tempo.', 'A fumaça da turfa tem um cheiro doce, e uma família inteira arrasta o colchão para fora.', 'Uma tabuleta numa porta avisa: aqui mora um prometido, não se chora.'],
      sentidos: { cheiro: 'fumaça de turfa, lama preta e fumo-de-cova', som: 'pás em fila, um canto baixo de turfeiros e o vau correndo', luz: 'cinza e grossa, filtrada pela fumaça' }
    },
    pontos: [
      { id: 'tur_casa_paga', t: 'Perguntar o que é "casa paga"', txt: 'Cova seca, que não alaga. No Turfal é o maior luxo que um morto pode ter, e o outeiro das covas secas tem dona: cada nicho tem uma tabuleta com o nome do morto e a data em que o aluguel vence. Quando vence e ninguém paga, o morto vai para o brejo, onde os mortos voltam. "Morreu de casa paga, graças", diz o turfeiro, e tira o chapéu.' },
      { id: 'tur_fumo', t: 'Provar fumo-de-cova', txt: 'Aguardente de turfa envelhecida em barris enterrados ao lado dos mortos que pagaram aluguel. Tem gosto de fumaça, de terra e de um doce que ninguém quer explicar. O turfeiro que serve espera a careta, ri dela, e serve outra.' }
    ],
    v: 1
  },
  'com:bru_malhadal': {
    txt: {
      desc: 'Os martelos chegam antes das aldeias, como chuva batendo em telhado de lata, e não param nunca. Fumaça de forja e névoa se misturam num cinza amarelado que arde nos olhos, e pregos tortos brilham no barro do caminho sem que ninguém se abaixe para pegar. No Malhadal o silêncio é alarme: quando um martelo para, a rua inteira sai para ver qual cova se mexe.',
      clima: ['Um martelo para, e a estrada inteira fica quieta, escutando.', 'Uma fila de leprosos de capuz volta das forjas, cada um com um pão debaixo do braço.', 'A escória forma morrinhos pretos na beira da estrada, mornos até de manhã.'],
      sentidos: { cheiro: 'ferro quente, escória molhada e sal de mar', som: 'martelos, foles e gente gritando para ser ouvida', luz: 'amarela de fumaça e vermelha de brasa' }
    },
    pontos: [
      { id: 'mal_dente', t: 'Perguntar a diferença entre dente e dente de leite', txt: '"Dente" é o prego de ferro; "dente de leite", o de osso, que segura menos e se vende mais barato aos pobres. O ferro vem de Durnhal, caro e contado, e triplicou neste ano. Quem vende osso por ferro tem a mão pregada à mesa da forja por um dia, com um prego feito por ele mesmo, e quem passa pode conferir se segura.' },
      { id: 'mal_caldo', t: 'Tomar caldo de bigorna, em pé', txt: 'Nabo, sebo e osso de porco, cozidos numa panela pendurada sobre a brasa do fole e mexidos com uma barra de ferro que dá gosto de sangue. Os malhadeiros comem em pé, entre uma dúzia e outra, e olham com pena para quem senta.' }
    ],
    v: 1
  },
  'com:bru_juncal_fundo': {
    txt: {
      desc: 'A terra afunda num mar de taboa da altura de um homem grande, cortado por canais onde as palafitas se ligam por pontes de corda. Os pequenos do Charco riem de tudo, contam piada até para o morto que arpoam, e aprenderam que riso espanta a névoa melhor que reza. Mas o preço do osso quem marca é o cais, e o riso anda mais curto a cada estação.',
      clima: ['No taboal, alguém ri em todas as direções ao mesmo tempo.', 'Um peixe de pé passa boiando no canal, e três arpões saem de três palafitas.', 'Uma ponte de corda balança sob o peso de um pequeno carregando um cesto de ossos limpos.'],
      sentidos: { cheiro: 'enguia defumada, água salobra e taboa podre', som: 'risadas, arpões batendo e o mar ao longe', luz: 'verde de taboa e cinza de maré' }
    },
    pontos: [
      { id: 'jun_peixe', t: 'Aprender a falar como os juncais', txt: '"Peixe de pé" é o morto que boia; "prata branca", o osso limpo. "Peixe de pé na rede, prata branca no cesto", canta o arpoador. E a regra da casa: quem come enguia em três dobras sem rir paga a próxima rodada. Ninguém nunca pagou duas vezes.' },
      { id: 'jun_ra', t: 'Perguntar pela Velha Rã', txt: 'Uma rã gorda e enorme que vive no fundo do canal maior desde antes das palafitas e ri quando alguém se afoga por besteira. Os juncais dizem que ela come os mortos que eles não conseguem arpoar, e a respeitam como a uma tia mandona. Na primeira noite de enchente, cada família joga no canal uma bolinha de pão com um dente de peixe dentro.' }
    ],
    v: 1
  },
  'com:bru_varzea_noivos': {
    txt: {
      desc: 'A planície baixa alaga toda primavera, e cada família tem o seu cemitério pequeno, cercado, com covas lado a lado como camas de casal. Aqui se fala dos mortos com a ternura dos namorados, e em toda mesa há um prato a mais, virado para baixo. A urze é roxa, o mel é escuro, e a terra é toda do barão.',
      clima: ['Uma viúva passa com um cobertor dobrado, a caminho da cova do marido.', 'Na cerca de um cemitério pequeno, alguém pendurou um anel de junco novo.', 'A cheia deixou flores velhas presas nos galhos, à altura da cabeça.'],
      sentidos: { cheiro: 'urze, mel e água parada', som: 'abelhas, sapos e conversa baixa ao pé das covas', luz: 'mansa e úmida, de fim de tarde o dia inteiro' }
    },
    pontos: [
      { id: 'var_noiva', t: 'Perguntar pela Noiva da Cheia', txt: 'A moça que casou com o noivo afogado na primeira grande enchente e caminhou para dentro da água atrás dele. Os varzeanos a pintam de branco nas portas e pedem a ela que os mortos casados fiquem quietos. Dizem que toda primavera ela volta boiando, procurando o noivo, e que onde ela para um morto levanta, porque ela o chama.' },
      { id: 'var_licor', t: 'Provar licor de urze, em dois copos', txt: 'Um copo para o vivo e outro para o morto, que fica na beira da cova até evaporar. O varzeano que serve jura que o copo do morto sempre esvazia primeiro, e que quando um copo amanhece cheio é porque o morto foi embora para outro lugar e não volta mais, nem para raspar.' }
    ],
    v: 1
  },
  'com:bru_baixo_lodo': {
    txt: {
      desc: 'O Rio Lodo desce do Vale Pútrido gordo de mortos e se abre num delta de lama até o mar, verde-escuro, com espuma amarela nas margens. As casas não têm porta para o rio, e as janelas que dão para a água estão pregadas por dentro. De longe se ouve o convento chorar, dia e noite, e aqui o silêncio é o pior som que existe.',
      clima: ['Uma visita passa boiando de bota boa, e dois redeiros discutem de quem é.', 'O choro do convento falha por um instante, e todo mundo levanta a cabeça.', 'Na Praia do Lenço, as carpideiras lavam no mar os lenços da noite.'],
      sentidos: { cheiro: 'lama de delta, vinagre e chá de salgueiro', som: 'choro de longe, redes batendo e suspiro no fim de cada frase', luz: 'esverdeada, de água parada' }
    },
    pontos: [
      { id: 'lod_moeda', t: 'Perguntar o que é "moeda" no Baixo Lodo', txt: 'Lágrima. A terra inteira é do Convento das Carpideiras, e o aluguel não se paga em prata: cada família deve horas de choro na capela, todo mês, para manter os mortos deitados. "Paguei três moedas hoje e ainda devo duas", diz a redeira, e suspira. Quem chora mal, sem lágrima de verdade, paga em dobro no mês seguinte.' },
      { id: 'lod_peixe', t: 'Comer peixe de rede baixa', txt: 'Peixe miúdo do delta, frito inteiro em gordura de porco e comido com espinha e tudo, porque peixe que come morto tem de ser comido inteiro para não sobrar nada dele. Vem com cebola crua e sal de lágrima, raspado dos lenços das carpideiras.' }
    ],
    v: 1
  },

  /* ---------- as comarcas do Limiar ---------- */
  'com:lim_borda_ferida': {
    txt: {
      desc: 'Aqui se esquece mais depressa que em qualquer lugar da Borda. Os moradores escrevem o nome na palma da mão e no peito, em letra grande, e leem tudo de novo a cada vez que acordam de um cochilo. Estacas de corda descem para dentro da cratera, e algumas cordas descem e não sobem mais.',
      clima: ['Um guia canta sem parar, segurando uma corda que desce para a névoa.', 'Uma mulher acorda num banco, lê a tábua no colo, e só então abre os olhos de verdade.', 'Do lado do centro, o chão vibra baixinho, como um sino que ainda não tocou.'],
      sentidos: { cheiro: 'cal, terra morna e suor de corda', som: 'o canto dos guias e um zumbido que não vem de lugar nenhum', luz: 'branca e lavada, cada vez mais pálida para o centro' }
    },
    pontos: [
      { id: 'bor_volta', t: 'Aprender a falar como os da Borda', txt: 'Cada frase começa pelo nome de quem fala, para não perder o fio: "Anselma falando: segura a volta, que eu vou até o fim da corda." A corda dos guias é "a volta", e a última pedra branca é "o fim da corda". Quando a volta vem frouxa, alguém lê em voz alta o braço do que não voltou, para a mãe.' },
      { id: 'bor_guia', t: 'Perguntar pela Guia Que Voltou Duas Vezes', txt: 'Desceu além da última pedra branca duas vezes e voltou as duas: a primeira sem lembrar de nada, a segunda lembrando uma coisa que nunca disse a ninguém. Escreveu essa coisa no próprio braço e cobriu com um pano até morrer. Ninguém ousou levantar o pano. Antes de cada descida, os guias escrevem na palma do peregrino o nome de quem segura a outra ponta.' }
    ],
    v: 1
  },
  'com:lim_encosta_ossos': {
    txt: {
      desc: 'Abrigos de pedra sem porta se espalham pela encosta, e as paredes de cada um estão cobertas, do chão ao teto, do que estava escrito nos corpos de quem morreu ali antes. À noite, de todos eles sai o murmúrio de gente lendo. É a parte da Borda onde mais se escreve e onde menos se sabe.',
      clima: ['Um morador lê em voz alta um trecho da parede e termina dizendo "obrigado, avô".', 'Fumaça de forno de carvão sobe reta, sem vento, até as nuvens baixas.', 'Os pássaros cinzentos passam tão baixo que dá para ouvir o bico.'],
      sentidos: { cheiro: 'carvão, tinta e osso velho', som: 'murmúrio de leitura e o estalo dos fornos', luz: 'cinzenta, com as nuvens quase encostando no chão' }
    },
    pontos: [
      { id: 'oss_tinta', t: 'Perguntar pelo preço da tinta', txt: 'A tinta e o carvão saem de um único lugar, os fornos da mestra da tinta, e quem não paga não é escrito, e quem não é escrito esquece. Ela dobrou o preço depois que os de capuz cinzento compraram uma estação inteira de estoque. Metade da Encosta agora se escreve com cinza e com sangue, que saem com água, e a cada chuva alguém acorda sem saber quem é.' },
      { id: 'oss_cha', t: 'Tomar chá de tinta', txt: 'Chá preto forte, feito com a água em que se lavam as panelas de tinta. Os leitores de parede tomam para ficar acordados, e por isso riem de lábios fechados: os dentes de todos são pretos. O de vocês também vão ficar, por uns dias.' }
    ],
    v: 1
  },
  'com:lim_encosta_esquecidos': {
    txt: {
      desc: 'Barracas de todos os cantos do mundo se espalham pela encosta, e a gente que mora nelas sorri para quem chega como se sorri para um parente que demorou. Ninguém tem pressa e ninguém está triste, e todos perguntam, um por um, se por acaso alguém sabe o nome deles. Abaixo, centenas de sinos sem badalo dormem enterrados até a boca.',
      clima: ['Uma canção sem letra começa numa barraca e passa para a vizinha, sempre com palavras diferentes.', 'Um homem lê no próprio braço quanto deve, conta nos dedos e sorri, conformado.', 'O chão treme de leve, e por um instante o acampamento inteiro para de falar.'],
      sentidos: { cheiro: 'ensopado de raízes, fumaça e bronze', som: 'canções sem letra e uma nota só, muito baixa, quando o chão treme', luz: 'dourada de fogueira à noite, pálida de dia' }
    },
    pontos: [
      { id: 'esq_porque', t: 'Aprender o que é "o porquê"', txt: 'É o motivo da viagem, que cada esquecido trouxe de longe e perdeu na Borda. "Desculpe, o senhor sabe o meu porquê?", perguntam, gentis. As dívidas se chamam "a conta do braço", e se pagam em trabalho, mesmo quando quem deve não lembra de ter devido, porque está escrito.' },
      { id: 'esq_cordao', t: 'Olhar o varal dos cordões', txt: 'Num vale raso atrás do acampamento, varais de corda guardam os cordões de nós dos que morreram ali. Quando venta, os nós batem uns nos outros como contas. Quem não tem cordão escolhe um do varal e tenta adivinhar o que cada nó guardava, e cada um adivinha uma coisa diferente.' }
    ],
    v: 1
  }
});

/* ======================================================================
   Vau-das-Lápides (onde o jogo começa)
   ====================================================================== */
AMB.registrarMuitos({
  'lug:vau_lapides': {
    txt: {
      desc: 'Vau-das-Lápides vive de enterrar. As casas de turfa e pedra têm grades nas janelas, e não é por causa de ladrões, e as portas têm duas trancas, uma de cada lado. Na praça, o poste de ferro espera de correntes abertas, e o rio passa raso e preto por cima de pedras-túmulo deitadas, cada uma com um nome que a água vai lambendo. É a primeira vila de quem chega a Brumafunda e quase sempre a última de quem nasce nela.',
      clima: ['Um coveiro passa de pá no ombro e cumprimenta pelo nome um morto da cerca.', 'O sino rachado da capela toca a hora, meio tom abaixo do certo.', 'Da estalagem vem cheiro de sopa de cevada e o grito de sempre: "Botas na porta!"', 'Duas velhas discutem qual dos vizinhos vai raspar primeiro neste inverno.', 'A névoa entra pelas grades e deita no chão das casas como um cachorro velho.'],
      sentidos: { cheiro: 'cal, turfa queimada e sopa de cevada', som: 'pás, correntes, o sino rachado e a água correndo sobre as lápides', luz: 'baixa e branca, sem sombra nenhuma' },
      gente: 'Coveiros de botas sujas, viúvas de mortalha no varal, barqueiros que sabem de cor os nomes das pedras do vau, e um padre que reza sem dormir.'
    },
    historia: {
      fundacao: 'A vila nasceu de um vau: um rio largo demais para ponte e raso demais para barco, que os primeiros coveiros calçaram com as lápides de um cemitério mais velho que eles, arrancadas e deitadas de lado. Quem atravessava pagava um cobre; quem morria do lado de cá era enterrado por quem cobrava. Em duas gerações, enterrar virou o único ofício de Vau.',
      ferida: 'No inverno das Duas Cheias, o rio subiu por cima das pedras e o Campo dos Sem-Lápide alagou inteiro. Os mortos boiaram até a praça e bateram nas portas. Foi depois daquilo que se ergueu o poste de ferro, que as janelas ganharam grade e que as portas ganharam a segunda tranca, do lado de fora.',
      agora: 'Vau vive da morte dos outros e paga caro por isso. Os pregos subiram com o ferro de Durnhal, as covas secas do outeiro têm dona e cobram aluguel, e o Campo dos Sem-Lápide recebe cada vez mais indigentes. Os coveiros enterram de dia e vigiam de noite, e ainda acham tempo de rir no Caixão Sorridente, porque quem não ri em Vau acaba raspando por dentro.',
      segredo: 'Os barqueiros dizem que uma das pedras do vau não tem nome, de propósito, e que quem pisa nela de noite volta para casa com um nome que ninguém consegue ler. Ninguém diz qual é. Mas todo barqueiro, ao atravessar, dá um passo mais comprido no mesmo lugar.',
      quem: [
        { n: 'Padre Doroteu', papel: 'padre da capela, chamado ao poste quando um morto acorda', quer: 'que os mortos de Vau fiquem deitados, nem que seja à força de reza e ferro', teme: 'que a reza já não sirva para nada e que só o prego funcione' },
        { n: 'Mestra Ilda Lousa', papel: 'coveira dos indigentes, que dá um nome inventado a cada morto sem nome', quer: 'que nenhum indigente do Campo fique fora do livro dela', teme: 'acabarem os nomes antes de acabarem os mortos' },
        { n: 'Lúcio Barqueiro', papel: 'barqueiro do vau, que recita os nomes das pedras a cada travessia', quer: 'passar o ofício e a ordem dos nomes a alguém de cabeça boa', teme: 'esquecer um nome no meio do rio' },
        { n: 'Anacleto Prego', papel: 'viúvo que passa as tardes no banco de frente para o poste', quer: 'conversar com a mulher a cada lua nova, quando ela vem', teme: 'o dia em que ela não vier mais' }
      ]
    },
    pontos: [
      { id: 'vau_poste', t: 'Examinar o poste de ferro da praça', txt: 'O ferro está liso nas alturas certas: na do pescoço, na da cintura e na dos tornozelos. As correntes têm elos de várias épocas, e um deles é de prata, pago por alguém que não queria a mãe acorrentada a ferro comum. No chão, em volta, a terra é mais escura, e ninguém varre ali.' },
      { id: 'vau_pedras', t: 'Atravessar o vau pisando nas lápides', teste: { per: 'acrobacia', cd: 10 }, desc: 'As pedras-túmulo do vau são lisas de limo e cada uma tem um nome; os barqueiros dizem que pisar no nome errado dá azar.', ok: { txt: 'De pedra em pedra, sem molhar a bota. No meio do rio, o barqueiro que olhava da margem tira o chapéu: quem atravessa o vau sem cair da primeira vez, dizem em Vau, ainda tem chão debaixo dos pés por muitos anos.', fx: [{ xp: 10 }] }, falha: { txt: 'Um pé escorrega no limo de um nome e a água preta engole a perna até o joelho. É fria como mão de defunto, e por um instante parece que segura. Na margem, alguém ri, sem maldade, e oferece um trapo seco.', fx: [{ dano: '1d4', t: 'frio' }] } },
      { id: 'vau_brucos', t: 'Deitar de bruços na praça, para ver como é', txt: 'A lama é morna e cheira a cal. Em pouco tempo junta gente em volta, e ninguém acha graça: uma velha se ajoelha e confere os tornozelos, por hábito, e um coveiro pergunta, muito sério, se é para pregar. Quando vocês levantam, ela cospe para o lado e diz que isso não se faz de dia, que dá ideia aos de baixo.' },
      { id: 'vau_vigia', t: 'Oferecer um braço na vigia da noite', se: { flag: 'prologo_fim' }, teste: { per: 'percepcao', cd: 12 }, desc: 'Os coveiros de Vau se revezam na vigia das covas novas, de lampião e pá, e um braço a mais é sempre bem-vindo.', ok: { txt: 'Lá pela terceira hora, uma tampa range no Campo, e são vocês que ouvem primeiro. A mão mal tinha saído da terra quando a pá do coveiro a devolve para baixo, e o prego novo entra no lugar. De manhã, a vigia paga em pão quente e em respeito.', fx: [{ rep: 'povo', v: 1 }, { item: 'racao' }] }, falha: { txt: 'O sono vence na quarta hora. Vocês acordam com o coveiro sacudindo um ombro e uma cova aberta a dez passos, vazia, com dois pregos tortos na borda. Ninguém reclama em voz alta. Mas o pão da manhã vem menor.' } }
    ],
    musica: 'cidade', v: 1
  },

  'lug:vau_lapides/ceu': {
    n: 'O Céu sobre o Vau', chamada: 'Olhar o céu sobre o vau', estrato: 'ceu', variante: 'aereo',
    txt: {
      desc: 'O céu de Vau quase nunca se vê: a névoa fecha em cima como tampa. Mas nas noites de vento norte ela rasga, e aparece um céu que não é de ninguém, costurado mal entre quatro: a borda de ferro rebitada ao leste, o brilho de espelho ao sul, a copa verde ao oeste e o mar de cima, cinzento, muito longe. Os coveiros olham para cima só para contar estrelas cadentes, porque cada uma, dizem, é um juramento quebrado em Ferro, e juramento quebrado é defunto novo.',
      clima: ['Uma estrela cai para o lado de Durnhal, e um coveiro risca uma marca no cabo da pá.', 'A lua sai inteira por um instante, e a vila inteira fecha as janelas.', 'Um bando de corvos atravessa a lua em silêncio, na direção do moinho.'],
      sentidos: { luz: 'pouca, quando a névoa deixa', som: 'o vento rasgando a névoa como pano velho' }
    },
    pontos: [
      { id: 'ceu_estrelas', t: 'Contar as estrelas cadentes até o amanhecer', teste: { per: 'religiao', cd: 12 }, desc: 'Os de Vau leem o inverno pelas estrelas que caem: para que lado, quantas, e se alguma cai para o mar.', ok: { txt: 'Sete estrelas caem para o leste, uma para o sul e nenhuma para o mar. Um velho coveiro que contava junto faz a conta nos dedos e diz que vai ser um inverno de muitos pregos, mas não de muitas covas abertas. É o melhor presságio que Vau ouve em um ano.', fx: [{ xp: 10 }] }, falha: { txt: 'A névoa fecha antes da terceira estrela. Sobram o frio e a certeza boba de que alguma coisa lá em cima estava olhando de volta.' } },
      { id: 'ceu_dourado', t: 'Esperar o vento norte rasgar a névoa', txt: 'Quando a névoa abre, vê-se por um instante, bem baixo para o lado do centro do mundo, um brilho dourado que não é de lua nem de estrela. Os de Vau não olham para ele. Dizem que quem olha demais para aquele lado começa a ouvir canto, e que é um canto bonito demais para ser coisa boa.' },
      { id: 'ceu_rezar', t: 'Rezar para as quatro bordas do céu, por garantia', txt: 'Uma reza para cada borda, como faz todo brumeiro: um juramento para o ferro, um nome para o espelho, um sopro para a copa e uma escama imaginária debaixo da língua para o mar. Ninguém responde. Mas o vento muda, e a névoa volta a fechar devagar, como quem puxa um cobertor.' }
    ],
    substitui: ['pontos'],
    luz: 'penumbra', perigo: 0, musica: 'ceu', v: 1
  },

  'lug:vau_lapides/alto': {
    n: 'O Campanário Rachado', chamada: 'Subir ao campanário da capela', estrato: 'alto', variante: 'campanario',
    txt: {
      desc: 'O campanário da capela de Vau é uma torre de pedra torta, mais alta do que devia para uma vila tão pobre, com uma escada de madeira que geme a cada degrau. Lá em cima mora o sino rachado, de voz meio tom abaixo do certo, que todo mundo em Vau reconhece de olhos fechados. Dali se vê a vila como uma ferida bem costurada: o vau, a praça do poste, o Campo dos Sem-Lápide a oeste e, quando a névoa deixa, o moinho girando sem vento.',
      clima: ['Um corvo pousado no badalo não se mexe quando vocês chegam.', 'Lá embaixo, três pessoas levam um caixão para o Campo, sem pressa.', 'O vento passa pela rachadura do sino e tira dele uma nota baixa, sozinha.'],
      sentidos: { cheiro: 'cocô de pombo, cera velha e ferrugem', som: 'o vento na rachadura do bronze', luz: 'a do dia inteiro, branca e sem sol' }
    },
    pontos: [
      { id: 'alt_tocar', t: 'Tocar o sino rachado', fx: [{ rep: 'povo', v: -1 }], txt: 'A voz rachada atravessa a névoa e volta duas vezes, do Campo e do moinho. Em Vau, sino fora de hora quer dizer morto solto, e num instante as portas se abrem, os coveiros saem de pá na mão, e o Padre Doroteu sobe a escada bufando para saber quem foi o idiota. A vila não esquece tão cedo.' },
      { id: 'alt_rachadura', t: 'Examinar a rachadura do sino', teste: { per: 'investigacao', cd: 12 }, desc: 'A rachadura atravessa o bronze de cima a baixo, antiga, e alguém tentou remendá-la com chumbo mais de uma vez.', ok: { txt: 'Por dentro da boca do sino, gravados no bronze, estão os nomes das famílias que pagaram o metal, de mãos diferentes. Um nome foi raspado com prego, com raiva. Na poeira da viga, um saquinho de couro esquecido guarda moedas velhas de quatro impérios, deixadas ali por alguém que pagava um favor ao sino.', fx: [{ ouro: 2 }, { xp: 10 }] }, falha: { txt: 'Só bronze, ferrugem e poeira. Uma lasca solta do remendo corta a ponta de um dedo, e a gota de sangue cai lá embaixo, na praça, sem ninguém notar.', fx: [{ dano: '1d2', t: 'cort' }] } },
      { id: 'alt_vigiar', t: 'Vigiar a vila do alto até a noite', txt: 'Do campanário dá para ver o que Vau não diz: a luz que acende na sacristia fora de hora, o barqueiro que atravessa o vau sozinho depois do toque de recolher e, perto da meia-noite, uma fila de lampiões verdes saindo do Campo dos Sem-Lápide para o oeste, longe da estrada. Eles somem na névoa antes de dar para contar.' }
    ],
    substitui: ['pontos'],
    luz: 'dia', perigo: 0, musica: 'alto', v: 1
  },

  'lug:vau_lapides/interior': {
    estrato: 'interior', variante: 'taverna',
    txt: {
      desc: 'O Caixão Sorridente tem o teto baixo, a lareira grande e um caixão de verdade pregado na parede, de tampa aberta, com uma caveira de madeira pintada que sorri para quem entra. A regra é "botas na porta", e ninguém discute. No balcão, entre as canecas, às vezes espera um defunto de camisa limpa pelos pregos, e quem bebe ao lado dele bebe do mesmo jeito. É a casa mais quente de Brumafunda, e os coveiros juram que é porque os mortos têm vergonha de raspar onde se ri tanto.',
      clima: ['Alguém crava prego num tornozelo entre um gole e outro, e a conversa nem para.', 'Um coveiro conta pela décima vez a história do defunto que pediu troco.', 'A porta abre, entram névoa e um viajante, e a névoa é que fica.', 'O grito vem do fundo, sem raiva: "Botas na porta!"'],
      sentidos: { cheiro: 'sopa de cevada, lã molhada, cerveja choca e cera de caixão', som: 'risada, colher batendo em tigela e o martelo de prego no balcão', luz: 'o fogo baixo e um lampião que fumega' },
      gente: 'Coveiros, barqueiros, carpideiras de folga e viajantes que ainda não entenderam onde estão. Ninguém pergunta o nome de quem senta, só se já pregou alguém.'
    },
    pontos: [
      { id: 'cxs_pregar', t: 'Ajudar a pregar o defunto do balcão', teste: { per: 'medicina', cd: 10 }, desc: 'O defunto da vez espera no balcão, de camisa limpa; a família pagou os pregos e falta mão firme.', ok: { txt: 'Dois pregos, inclinados, entre o osso e o tendão. A família agradece com um aceno e uma caneca paga. O defunto não diz nada, que é o melhor que um defunto pode dizer em Vau.', fx: [{ rep: 'povo', v: 1 }] }, falha: { txt: 'O martelo escorrega, o prego entra torto, e o pé do defunto dá um coice que derruba duas canecas. O balcão inteiro prende a respiração. Um coveiro termina o serviço em silêncio, alguém ri de nervoso, e a casa toda ri junto.' } },
      { id: 'cxs_caixao', t: 'Perguntar a história do caixão da parede', txt: 'Era de um coveiro que jurou nunca deitar nele. Morreu, foi deitado, levantou na oitava noite, saiu da cova, entrou na estalagem, sentou no lugar de sempre e pediu sopa. Serviram. Ele comeu, agradeceu, voltou para a cova e nunca mais raspou. O caixão ficou de lembrança, e a caveira sorrindo foi ideia de quem herdou a casa.' },
      { id: 'cxs_rodada', t: 'Pagar uma rodada para a casa inteira', desc: '2 po', fx: [{ ouro: -2 }, { rep: 'povo', v: 1 }], txt: 'A casa grita o brinde de Vau: "Que a gente morra de velho e fique deitado de preguiça!" Por uma noite, vocês são a melhor gente que já passou por Brumafunda, e três coveiros diferentes contam, cada um, onde estão os mortos que raspam mais, e qual deles vale a pena vigiar.' }
    ],
    luz: 'penumbra', perigo: 0, musica: 'taverna', v: 1
  },

  'lug:vau_lapides/subsolo': {
    n: 'O Cemitério sem Pedras', chamada: 'Descer à cripta debaixo da capela', estrato: 'subsolo', variante: 'catacumba',
    txt: {
      desc: 'Debaixo da capela de Vau há um cemitério mais velho que a vila, cavado na terra mole e escorado com vigas pretas. Os nichos estão todos lá, um morto em cada, mas nenhum tem pedra: as lápides foram arrancadas há séculos e deitadas no rio para fazer o vau. Os mortos daqui não têm nome, porque os nomes estão lá em cima, debaixo da água, sendo pisados todo dia por quem atravessa.',
      clima: ['Ouve-se o rio passando por cima, abafado, como sangue no ouvido.', 'Uma gota de água preta cai do teto exatamente sobre um nicho, e depois sobre outro.', 'Num dos nichos, o morto está de costas, de mãos juntas no peito, sem prego nenhum.'],
      sentidos: { cheiro: 'terra fria, água de turfa e osso molhado', som: 'o rio por cima e, às vezes, uma unha procurando o caminho', luz: 'só a que vocês trouxerem' }
    },
    pontos: [
      { id: 'csp_nomes', t: 'Procurar os nomes que faltam', uma: 1, teste: { per: 'investigacao', cd: 12 }, desc: 'Em alguns nichos, alguém riscou na terra, com o dedo, o desenho de uma pedra e o começo de um nome.', ok: { txt: 'Atrás de uma viga podre, um nicho guarda uma caixinha de chumbo com uma lista: os nomes do cemitério velho, copiados por alguém antes de as pedras irem para o rio, com a posição de cada nicho. A letra é de padre. No fundo da caixa, uma moeda de prata furada, para pagar a passagem de alguém que nunca passou.', fx: [{ flag: 'amb_vau_lista' }, { ouro: 1 }, { xp: 15 }] }, falha: { txt: 'Só terra, osso e o rio passando por cima. Um nicho cede ao peso de uma mão, e o morto de dentro escorrega um palmo para fora, de rosto para cima, como quem acorda para ver quem chegou.' } },
      { id: 'csp_ler', t: 'Ler a lista dos nomes em voz alta para os nichos', se: { flag: 'amb_vau_lista' }, uma: 1, fx: [{ xp: 25 }, { log: 'Os mortos do cemitério sem pedras ouviram os próprios nomes.' }], txt: 'Um nome por nicho, devagar, até a garganta secar. No meio da lista, o rio lá em cima muda de som, como se uma pedra tivesse virado. Quando o último nome é dito, ninguém raspa. Pela primeira vez em muitos anos, o cemitério sem pedras fica quieto de verdade.' },
      { id: 'csp_nicho', t: 'Abrir o nicho que raspa', txt: 'Um dos nichos tem tábua nova e prego novo, e mesmo assim alguma coisa lá dentro raspa com paciência. Quando a tábua cede, saem dois, abraçados como foram enterrados, e nenhum dos dois quer voltar.', luta: { inim: [['inquieto', 2]], ok: { txt: 'Os dois voltam ao nicho, agora quietos. Alguém da vila vai ter de pregar de novo, e vai cobrar.', fx: [{ xp: 20 }] } } },
      { id: 'csp_deitar', t: 'Deitar num nicho vazio e fechar os olhos um pouco', descanso: 'curto' }
    ],
    encontros: [{ p: 3, g: [['inquieto', 2]] }, { p: 2, g: [['esqueleto', 2]] }, { p: 1, g: [['rato_peste', 2]] }, { p: 1, g: [['sombra', 1]], nv: [2, 10] }],
    substitui: ['pontos', 'encontros'],
    luz: 'trevas', perigo: 1, musica: 'subsolo', v: 1
  },

  /* bairros novos: a vila do começo ganha o vau e a praça do poste */
  'lug:vau_lapides/b:porto': {
    n: 'O Vau das Pedras', chamada: 'Descer até o vau', variante: 'porto',
    txt: {
      desc: 'O vau é a rua mais movimentada de Vau-das-Lápides, e é uma rua de água. As pedras-túmulo atravessam o rio preto em fila torta, cada uma com um nome meio lambido, e os barqueiros ficam de pé na margem, de vara na mão, cobrando um cobre para guiar quem não sabe onde pisar. Na beira, as lavadeiras de mortalha batem pano nas pedras dos mortos dos outros e cantam baixo para não perder a conta.',
      clima: ['Uma mortalha escapa da mão de uma lavadeira e desce o rio aberta, como gente.', 'Um barqueiro recita os nomes das pedras para um mascate assustado, um nome por passo.', 'Uma carroça atravessa devagar, e as rodas batem em cada nome.'],
      sentidos: { cheiro: 'água de turfa, sabão de cinza e pano molhado', som: 'vara batendo em pedra, água correndo e o canto das lavadeiras', luz: 'cinza, refletida na água preta' },
      gente: 'Barqueiros de vara, lavadeiras de mortalha, carroceiros com medo de escorregar e um ou outro devoto que vem ler o nome de um parente numa pedra.'
    },
    pontos: [
      { id: 'vdp_barqueiro', t: 'Pagar um barqueiro para a travessia', desc: '1 pp', fx: [{ ouro: -0.1 }], txt: 'O barqueiro, Lúcio, anda na frente de costas, olhando para vocês e não para o rio, e diz um nome a cada pedra: "Aurélia. Bento Coxo. Os gêmeos da Várzea. Não pisa nesse, que é de padre." No meio do rio ele para numa pedra lisa demais, sem nome nenhum, e passa por cima dela com um passo comprido, sem explicar. Do outro lado, cobra e agradece.' },
      { id: 'vdp_lisa', t: 'Procurar a pedra de nome apagado', uma: 1, teste: { per: 'investigacao', cd: 14 }, desc: 'Os barqueiros juram que uma das pedras do vau não tem nome, de propósito, e que todos eles a pulam com um passo mais comprido.', ok: { txt: 'É a nona pedra a contar da margem de Vau, mais lisa que as outras, sem nenhuma letra. Por baixo dela, onde a água é mais funda, há uma coisa presa: um anel de ferro com um nome gravado por dentro, que não se lê. Quem segura o anel por muito tempo começa a esquecer o próprio nome, por um instante, e larga depressa.', fx: [{ flag: 'amb_vau_pedra_lisa' }, { xp: 15 }] }, falha: { txt: 'Todas as pedras parecem ter nome, e todas parecem não ter. Um barqueiro observa da margem, sem ajudar, e quando vocês voltam ele diz, sem olhar: "Quem procura essa pedra acha. Só que nunca no dia em que procura."' } },
      { id: 'vdp_lavar', t: 'Lavar uma mortalha com as lavadeiras', txt: 'As lavadeiras abrem espaço sem perguntar nada. A mortalha é de um desconhecido, e a água é tão fria que dói nos ossos da mão. Elas cantam a conta das peças para não perder nenhuma, e no fim uma delas cochicha que de noite as pedras do vau mudam de lugar, uma ou duas, e que os barqueiros sabem e fingem que não.' }
    ],
    substitui: ['pontos'],
    luz: 'dia', perigo: 0, musica: 'cidade', v: 1
  },

  'lug:vau_lapides/b:execucao': {
    n: 'A Praça do Poste', chamada: 'Ir até a praça do poste', variante: 'execucao',
    txt: {
      desc: 'A praça de Vau é um quadrado de lama batida em volta de um poste de ferro, e o poste é a coisa mais respeitada da vila. É ali que se acorrenta o morto que acorda, até o padre chegar, e é ali que a vila se junta para ver, de braços cruzados e boca fechada. Nos dias comuns, as velhas vendem pão e sal em volta, os cachorros dormem encostados no ferro, e o poste espera.',
      clima: ['Uma corrente balança no poste sem vento, e todo mundo finge que não viu.', 'Uma velha oferece sal grosso para jogar nos tornozelos de quem passa.', 'Um coveiro passa graxa nos elos, com o cuidado de quem cuida de um cavalo.'],
      sentidos: { cheiro: 'ferro, sal grosso e lama', som: 'correntes, conversa baixa e a freguesia do pão', luz: 'branca e chapada, sem sombra no poste' },
      gente: 'Vendedoras de pão e sal, coveiros de folga, curiosos, e quase sempre um velho sentado no banco de frente para o poste, que ninguém sabe se espera alguém ou espera a vez.'
    },
    pontos: [
      { id: 'pp_sal', t: 'Comprar sal grosso de tornozelo', desc: '1 pp', fx: [{ ouro: -0.1 }], txt: 'A velha embrulha o sal num cone de folha e explica: um punhado nos tornozelos do morto antes do prego, para a carne não querer andar. Não serve para nada, ela admite, mas a mãe dela fazia, e a avó também, e nunca ninguém da família raspou.' },
      { id: 'pp_banco', t: 'Sentar no banco ao lado do velho', txt: 'Ele se chama Anacleto e espera a mulher, que está na terceira cova da fila de cima e raspa toda lua nova. Quando ela vem, ele mesmo a acorrenta, conversa com ela até o padre chegar e conta as novidades: o preço do sal, o casamento da sobrinha, a goteira. Diz que ela sempre se acalma na parte da goteira.' },
      { id: 'pp_correntes', t: 'Testar as correntes do poste', uma: 1, teste: { per: 'atletismo', cd: 13 }, desc: 'Os elos são de várias épocas; dizem que um morto forte arrebenta o elo mais novo, e que a vila troca todo ano o elo mais fraco.', ok: { txt: 'O elo de prata aguenta, os de ferro velho aguentam, e um elo novo, de ferro de Durnhal comprado este ano, abre com um estalo na mão. O coveiro que olhava empalidece: é ferro ruim vendido como bom, e é com ele que a vila tem acorrentado os seus. Ele agradece e corre para contar ao padre.', fx: [{ rep: 'povo', v: 1 }, { xp: 15 }] }, falha: { txt: 'As correntes nem se mexem, e quem puxou fica com a palma marcada de ferrugem e a impressão desagradável de que o poste puxou de volta.' } }
    ],
    substitui: ['pontos'],
    luz: 'dia', perigo: 0, musica: 'cidade', v: 1
  },

  /* o que há em cima, dentro e embaixo dos dois bairros */
  'lug:vau_lapides/b:porto/alto': {
    n: 'O Telhado do Barracão', chamada: 'Subir ao telhado do barracão dos barqueiros', estrato: 'alto', variante: 'telhado',
    txt: {
      desc: 'O barracão dos barqueiros tem telhado de turfa com capim por cima, e dali se vê o vau inteiro como um colar arrebentado: a fila de pedras, a água preta passando entre elas, as lavadeiras ajoelhadas. Os barqueiros sobem aqui nas cheias para contar quantas pedras a água cobriu, porque cada pedra coberta é um nome que não se pode pisar.',
      clima: ['O capim do telhado está molhado e escorrega.', 'Lá embaixo, uma lavadeira levanta a cabeça e acena, sem saber para quem.'],
      sentidos: { cheiro: 'capim molhado e fumaça de turfa', som: 'o rio e as varas batendo em pedra', luz: 'branca, refletida na água' }
    },
    pontos: [
      { id: 'tb_contar', t: 'Contar as pedras do vau, como fazem os barqueiros', teste: { per: 'percepcao', cd: 11 }, desc: 'De cima, dá para ver todas as pedras de uma vez, e também as que deviam estar ali e não estão.', ok: { txt: 'São quarenta e uma pedras. Mas a fila tem um buraco perto da margem de lá, onde a água corre mais funda, e no fundo do buraco brilha uma coisa branca. Lúcio, lá embaixo, segue o olhar de vocês e cospe no rio. "Essa saiu sozinha numa cheia", grita. "E ninguém foi buscar."', fx: [{ xp: 10 }] }, falha: { txt: 'Trinta e nove, quarenta, quarenta e três. A conta não fecha nunca, e o barqueiro lá embaixo ri: "É assim mesmo. Elas não gostam de ser contadas de cima."' } },
      { id: 'tb_deitar', t: 'Deitar no capim e ouvir o rio', txt: 'Deitado, o rio parece falar. Não fala, é só água passando por pedra. Mas a água passa por pedra com nome, e de vez em quando o som muda de um jeito que lembra muito alguém chamando outra pessoa, de longe, sem pressa nenhuma.' }
    ],
    substitui: ['pontos', 'encontros'],
    luz: 'dia', perigo: 0, musica: 'alto', v: 1
  },
  'lug:vau_lapides/b:porto/interior': {
    n: 'O Barracão dos Barqueiros', chamada: 'Entrar no barracão dos barqueiros', estrato: 'interior', variante: 'oficina',
    txt: {
      desc: 'O barracão é um galpão de turfa onde os barqueiros guardam as varas, secam as botas e bebem fumo-de-cova sentados em caixotes. Na parede maior, a giz, está a lista das pedras do vau, em ordem, com o nome de cada uma, e ao lado de algumas um risco: são as que mudaram de lugar. Os aprendizes passam a noite decorando a lista em voz alta, e quem erra um nome paga a próxima garrafa.',
      clima: ['Um aprendiz recita a lista das pedras e trava sempre no mesmo nome.', 'Um barqueiro velho passa sebo na vara, devagar, como quem penteia um cavalo.'],
      sentidos: { cheiro: 'bota molhada, sebo e fumo-de-cova', som: 'nomes recitados em voz baixa e risada curta', luz: 'um lampião de sebo e a brasa de um fogareiro' },
      gente: 'Barqueiros de mãos rachadas, aprendizes de cabeça boa e, de vez em quando, uma viúva que vem perguntar em qual pedra está o nome do marido.'
    },
    pontos: [
      { id: 'bb_decorar', t: 'Decorar a lista das pedras com os aprendizes', teste: { per: 'historia', cd: 12 }, desc: 'São quarenta e uma pedras, e a ordem dos nomes é segredo de ofício; quem decora a lista inteira é tratado como barqueiro.', ok: { txt: 'Quarenta e um nomes, do primeiro ao último, sem travar. O barqueiro velho larga a vara e bate palmas devagar. "Agora vocês sabem onde pisar em Vau", diz, "e isso é mais do que muita gente que nasceu aqui." Ele serve uma dose de fumo-de-cova para cada um, de graça, que é o maior elogio que um barqueiro sabe fazer.', fx: [{ flag: 'amb_vau_lista_pedras' }, { xp: 15 }] }, falha: { txt: 'Lá pela vigésima pedra os nomes se embolam, Bento Coxo vira Bento Torto, e o barracão inteiro ri. Vocês pagam a garrafa, como manda a regra.', fx: [{ ouro: -0.5 }] } },
      { id: 'bb_riscos', t: 'Perguntar pelas pedras riscadas', txt: '"Mudam de lugar", diz o barqueiro, como quem fala do tempo. "Uma ou duas por ano, de noite, sempre para o meio do rio. Ninguém vê. A gente só nota de manhã, quando o pé procura o nome e acha outro." Ele risca mais um traço na parede, ao lado de Aurélia. "Essa já andou três vezes. Acho que está indo para algum lugar."' },
      { id: 'bb_fogo', t: 'Secar as botas no fogareiro dos barqueiros', descanso: 'curto' }
    ],
    substitui: ['pontos', 'encontros'],
    luz: 'penumbra', perigo: 0, musica: 'taverna', v: 1
  },
  'lug:vau_lapides/b:porto/subsolo': {
    n: 'Debaixo das Pedras', chamada: 'Descer pela margem, por baixo do vau', estrato: 'subsolo', variante: 'cisterna',
    txt: {
      desc: 'Na margem de Vau, atrás do barracão, um degrau de pedra desce para dentro da água e continua por baixo dela: um túnel baixo, velho, por onde o rio passa no inverno e que no verão fica com água pela cintura. O teto do túnel são as próprias pedras do vau, vistas de baixo. E as pedras também têm nome por baixo, riscado com outra letra: o nome de quem as arrancou do cemitério velho.',
      clima: ['A água empurra as pernas para o lado do meio do rio, sempre.', 'Uma enguia passa roçando a bota, e depois volta para ver de novo.', 'Lá em cima, alguém atravessa, e a luz entre as pedras pisca.'],
      sentidos: { cheiro: 'água de turfa e limo', som: 'o rio enchendo o túnel inteiro e passos abafados por cima', luz: 'fios de luz cinza entre as pedras do teto' }
    },
    pontos: [
      { id: 'dp_ler', t: 'Ler os nomes riscados por baixo das pedras', teste: { per: 'investigacao', cd: 13 }, desc: 'Os nomes de baixo estão de cabeça para baixo e meio comidos de limo, e é preciso ler deitado na água.', ok: { txt: 'Sete nomes se repetem por baixo de quase todas as pedras, sempre os mesmos: os primeiros coveiros de Vau, os que calçaram o rio. Um deles, Lourenço Lápide, escreveu ao lado do próprio nome, com letra tremida: "perdão". Hoje metade da vila descende desses sete. Ninguém em Vau sabe disso, ou todo mundo sabe e ninguém diz.', fx: [{ flag: 'amb_vau_sete' }, { xp: 20 }] }, falha: { txt: 'A água entra no nariz, o limo cobre as letras, e uma enguia escolhe aquele exato momento para morder um dedo. Sobra uma palavra lida pela metade, que pode ser "perdão" ou pode ser "perdido".', fx: [{ dano: '1d2', t: 'perf' }] } },
      { id: 'dp_branco', t: 'Mergulhar onde brilha a coisa branca', uma: 1, teste: { per: 'atletismo', cd: 13 }, desc: 'No meio do túnel, onde falta uma pedra no teto, a água é funda e alguma coisa branca brilha no fundo.', ok: { txt: 'É a pedra que saiu sozinha numa cheia, caída de lado no fundo, branca de cal. Debaixo dela, preso na lama, um cofre de ferro do tamanho de uma mão, enferrujado e leve. Dentro, uma lasca de osso enrolada num papel onde se lê só "a da Aurélia". Junto, quatro moedas de prata que a água não levou.', fx: [{ ouro: 4 }, { xp: 15 }] }, falha: { txt: 'A corrente é mais forte embaixo do que parece em cima, e empurra para o meio do rio. Quem mergulhou volta à tona engasgado, com o peito ardendo e uma vontade muito estranha de se deixar levar.', fx: [{ dano: '1d4', t: 'cont' }] } },
      { id: 'dp_afogado', t: 'Encarar o que espera na parte funda', se: { nivel: 2 }, txt: 'Onde o túnel encontra o rio de verdade, alguma coisa inchada está presa entre duas estacas, de olhos abertos debaixo da água, e se solta quando sente gente.', luta: { inim: [['afogado', 1]], ok: { txt: 'A coisa afunda de vez e a corrente leva o que sobrou dela para o meio do rio. Lá em cima, o barqueiro que estava na margem só pergunta se era homem ou mulher, e anota.', fx: [{ xp: 25 }] } } }
    ],
    encontros: [{ p: 2, g: [['srd_rato_gigante', 3]] }, { p: 1, g: [['inquieto', 2]] }, { p: 1, g: [['afogado', 1]], nv: [2, 10] }],
    substitui: ['pontos', 'encontros'],
    luz: 'penumbra', perigo: 1, musica: 'subsolo', v: 1
  },
  'lug:vau_lapides/b:execucao/alto': {
    n: 'A Gaiola do Vigia', chamada: 'Subir à gaiola do vigia', estrato: 'alto', variante: 'torre',
    txt: {
      desc: 'Num mastro de madeira preta ao lado da praça, a três homens de altura, fica a gaiola do vigia: uma cesta de vime com teto, onde cabe um homem sentado e um sino de mão. Dali se vê o Campo dos Sem-Lápide inteiro, e é dali que se toca o aviso quando uma vala se mexe. O vigia de turno sobe com pão, sobe com cobertor e sobe com medo, e desce de manhã sem falar com ninguém.',
      clima: ['O mastro balança no vento, e a gaiola range junto.', 'Do Campo sobe um fio de névoa mais grosso que os outros, e o vigia aperta o sino na mão.'],
      sentidos: { cheiro: 'vime molhado e pão dormido', som: 'vento, o mastro rangendo e, longe, o Campo', luz: 'a do céu inteiro, sem nada na frente' }
    },
    pontos: [
      { id: 'gv_turno', t: 'Fazer um turno na gaiola no lugar do vigia', teste: { per: 'percepcao', cd: 12 }, desc: 'O vigia de hoje é um rapaz de olheiras fundas que daria qualquer coisa por uma noite de sono.', ok: { txt: 'A noite inteira, nada. Depois, na hora mais fria, uma vala da fila nova abre um olho de terra. O sino de mão grita, a praça acorda, e quando os coveiros chegam o morto ainda está com metade do corpo dentro da cal. De manhã, o rapaz traz pão quente e não consegue dizer obrigado sem chorar um pouco.', fx: [{ rep: 'povo', v: 1 }, { xp: 15 }] }, falha: { txt: 'O frio entra pelos ossos e o sono fecha os olhos por um momento. Quando abrem, uma vala lá embaixo está aberta, e a fila de pegadas vai da cal até o rio. Ninguém morreu desta vez. O vigia sobe, olha, e não diz nada, que é pior.' } },
      { id: 'gv_sino', t: 'Tocar o sino de mão só para ver o que acontece', fx: [{ rep: 'povo', v: -1 }], txt: 'Em três respirações a praça se enche de coveiros de pá na mão e camisola, e todos olham para cima. Ninguém acha graça. O padre, de lampião, diz uma palavra que padre não devia saber.' }
    ],
    substitui: ['pontos', 'encontros'],
    luz: 'dia', perigo: 0, musica: 'alto', v: 1
  },
  'lug:vau_lapides/b:execucao/subsolo': {
    n: 'A Cela do Padre', chamada: 'Descer à cela debaixo da sacristia', estrato: 'subsolo', variante: 'masmorra',
    txt: {
      desc: 'Debaixo da sacristia, ao lado da praça, há uma cela de pedra com quatro argolas na parede. É para onde o padre leva os mortos que acordaram e não se acalmam no poste: ficam ali, acorrentados, enquanto ele reza, uma noite, duas, sete, até deitarem ou até ele desistir e mandar buscar os pregos grandes. A palha do chão é trocada toda semana. A mancha na parede, nunca saiu.',
      clima: ['Uma corrente se mexe numa argola vazia.', 'Lá em cima, passos de padre, e uma reza que para no meio.'],
      sentidos: { cheiro: 'palha velha, cera e ferro', som: 'correntes e uma reza abafada pelo teto', luz: 'uma vela de reza que nunca deixam apagar' }
    },
    pontos: [
      { id: 'cp_argolas', t: 'Examinar as argolas e a palha', teste: { per: 'medicina', cd: 12 }, desc: 'As argolas estão gastas em alturas diferentes, e a palha nova cobre a velha.', ok: { txt: 'Uma das argolas está gasta à altura de um homem sentado, não de pé: alguém ficou muito tempo ali, sentado, sem lutar. Na palha velha, por baixo, há uma fita parda de prometido, de tornozelo. O padre guarda aqui, às vezes, mortos que já foram vendidos, e que deviam estar com o comprador.', fx: [{ flag: 'amb_vau_cela_fita' }, { xp: 15 }] }, falha: { txt: 'Palha, ferro e cera. E o cheiro, que fica na roupa até o dia seguinte, e que cachorro nenhum de Vau quer cheirar.' } },
      { id: 'cp_rezar', t: 'Rezar junto com o padre por quem estiver acorrentado', txt: 'Hoje há uma, na argola do canto: uma velha de camisola, de olhos abertos, que não puxa a corrente. O padre reza sem olhar para ela. No meio da reza, ela começa a mexer a boca junto, sem som, palavra por palavra, como quem acompanha uma canção que conheceu em vida. Ninguém para. Quando acaba, ela fecha os olhos sozinha.' }
    ],
    encontros: [{ p: 1, g: [['inquieto', 1]] }],
    substitui: ['pontos', 'encontros'],
    luz: 'penumbra', perigo: 1, musica: 'subsolo', v: 1
  }
});

/* ======================================================================
   Moinho dos Corvos
   ====================================================================== */
AMB.registrarMuitos({
  'lug:moinho_corvos': {
    txt: {
      desc: 'O Moinho dos Corvos gira sem vento. As pás de lona remendada rangem num ritmo lento de respiração, e em cada uma há corvos, dezenas, empoleirados de costas para a vila. Ninguém em Vau lembra de ter visto o moinho moer, e ninguém lembra de ter visto ele parado. Dizem que os corvos contam os vivos da vila, e que quem eles contam duas vezes não chega ao fim do mês.',
      clima: ['Os corvos viram a cabeça ao mesmo tempo, todos para o mesmo lado.', 'Uma pena preta cai girando devagar, como uma folha que pensa.', 'O rangido das pás para por um instante e recomeça antes que alguém respire.'],
      sentidos: { cheiro: 'farinha velha, pena molhada e cocô de pássaro', som: 'o rangido das pás e mil bicos batendo', luz: 'cinza, cortada pela sombra das pás que passam' },
      gente: 'Ninguém de Vau chega perto à noite. De dia, um ou outro sobe a lombada para deixar no pátio um pedaço de pão para os corvos, por precaução.'
    },
    pontos: [
      { id: 'mc_pao', t: 'Deixar pão para os corvos', desc: 'uma ração', fx: [{ tira: 'racao' }], txt: 'O pão some antes de tocar o chão. Um corvo grande, de olho branco, fica para trás e olha cada um de vocês por um tempo comprido, como quem decora. Depois sobe para a pá mais alta e grita uma vez só. Em Vau, dizem, um grito só é bom sinal: quer dizer que contou e esqueceu.' },
      { id: 'mc_contar', t: 'Contar os corvos', teste: { per: 'percepcao', cd: 13 }, desc: 'São centenas, e se mexem o tempo todo; os de Vau dizem que quem conta os corvos é contado por eles.', ok: { txt: 'Trezentos e onze. Trezentos e doze. Na terceira contagem dá trezentos e onze de novo, e vocês reparam: um deles muda de pá sempre que a conta chega nele, de propósito. Quando o olhar o encontra, ele abaixa a cabeça como quem foi pego.', fx: [{ xp: 10 }] }, falha: { txt: 'A conta se perde no duzentos e pouco, quando todos levantam voo juntos e pousam de novo em outro lugar. Fica a impressão desagradável de que a brincadeira era deles, e de que vocês perderam.' } },
      { id: 'mc_gritar', t: 'Gritar de volta para os corvos', txt: 'O grito ecoa na lombada. Por um instante, nada. Depois os corvos respondem todos juntos, num barulho que se ouve de Vau, e voam em círculo sobre o moinho três vezes antes de pousar. Lá embaixo, na vila, alguém fecha uma janela com força. Ninguém de Vau vai querer dividir mesa com vocês esta noite, e todo mundo vai querer saber o que os corvos disseram.' }
    ],
    v: 1
  },

  'lug:moinho_corvos/alto': {
    n: 'As Pás do Moinho', chamada: 'Subir pelas pás do moinho', estrato: 'alto', variante: 'telhado',
    acesso: { teste: { per: 'acrobacia', cd: 12 }, fechado: 'As pás passam devagar, uma de cada vez, e a próxima já vem chegando. É preciso pular no tempo certo e se agarrar à lona sem olhar para baixo.' },
    txt: {
      desc: 'Subir pelo lado de fora do moinho é subir por uma roda que não para: cada pá passa devagar, e é preciso pular de uma para a outra no tempo certo, com os corvos abrindo espaço de má vontade. No eixo, onde as quatro pás se encontram, há ninhos velhos feitos de coisas brilhantes: botões, dedais, pregos, um anel. Dali se vê Vau inteira, e se entende por que dizem que os corvos contam: daqui se vê cada porta.',
      clima: ['A pá desce, e a vila inteira gira devagar lá embaixo.', 'Um corvo bica a mão de quem chega perto demais do ninho.', 'O vento enche a lona, e o moinho inteiro geme como um navio.'],
      sentidos: { som: 'vento na lona e bicos batendo em madeira', luz: 'o céu cinza, girando', cheiro: 'lona velha e ninho' }
    },
    pontos: [
      { id: 'pm_ninhos', t: 'Revirar os ninhos do eixo', uma: 1, teste: { per: 'prestidigitacao', cd: 12 }, desc: 'Os ninhos ficam no ponto onde as pás se encontram, e os corvos não gostam de mão estranha ali.', ok: { txt: 'Entre botões e dedais, um anel de cobre com uma pedra verde, um dente de ouro e uma chave pequena que não abre nada em Vau. Os corvos olham sem atacar, como se tivessem decidido que isso aí vocês podem levar.', fx: [{ ouro: 3 }, { xp: 10 }] }, falha: { txt: 'O bando inteiro cai em cima de uma vez. São bicos, asas e unhas, e quando passa há sangue na testa e na mão, e o anel continua no ninho.', fx: [{ dano: '1d4', t: 'perf' }] } },
      { id: 'pm_espantar', t: 'Espantar os corvos do eixo', txt: 'Os corvos não gostam de quem fica. Juntam-se em duas nuvens pretas, gritando, e descem.', luta: { inim: [['s_corvos', 2]], ok: { txt: 'As penas caem por muito tempo depois que os corvos vão embora. Na lombada, os de Vau apontam e cochicham: ninguém espanta os corvos do moinho e dorme tranquilo.', fx: [{ xp: 15 }] } } },
      { id: 'pm_noite', t: 'Ficar no eixo, girando, até anoitecer', txt: 'A vila acende as luzes uma a uma. Perto da meia-noite, uma luz de vela anda no sótão, embaixo de vocês, e alguém lê em voz baixa uma lista de nomes. Não dá para entender os nomes. Dá para entender que são muitos, e que depois de cada um vem um número.' }
    ],
    encontros: [{ p: 1, g: [['s_corvos', 2]] }],
    substitui: ['pontos'],
    luz: 'dia', perigo: 1, musica: 'alto', v: 1
  }
});

/* ======================================================================
   Campo dos Sem-Lápide e a Cova dos Mil Pregos (o Mundo de Baixo da Marca)
   ====================================================================== */
AMB.registrarMuitos({
  'lug:cemiterio_velho': {
    txt: {
      desc: 'O Campo dos Sem-Lápide é onde Brumafunda enterra quem ninguém paga: valas compridas, cobertas de uma cal que nunca seca, e estacas tortas no lugar de pedra. No meio, afundada no barro até as janelas, uma capela velha inclina o campanário para o lado, como quem escuta o chão. Embaixo dela há catacumbas que ninguém mapeou, e os coveiros de Vau só descem de dia, em dois, e voltam contando.',
      clima: ['A cal das valas novas ainda está úmida, e tem marcas de dedos por baixo.', 'Uma estaca tomba sozinha, devagar, e ninguém vai lá levantar.', 'De dentro da capela afundada sobe um cheiro de sebo queimado.', 'Uma coveira passa com um livro debaixo do braço, dando nome aos que não têm.'],
      sentidos: { cheiro: 'cal molhada, barro e sebo velho', som: 'corvos, pás e o raspar que a cal abafa', luz: 'cinza e baixa, sem horizonte' },
      gente: 'Coveiros dos indigentes, famílias pobres que não conseguiram cova seca e, às vezes, um vulto de capuz que desce para a capela afundada sem olhar para os lados.'
    },
    pontos: [
      { id: 'csl_nome', t: 'Ajudar a dar nome a um sem-nome', txt: 'A coveira dos indigentes abre o livro e pede um nome bom, inventado, para o defunto da vala nova. Vocês escolhem. Ela escreve com cuidado, repete em voz alta três vezes e crava na cabeceira da vala uma estaca com o nome a carvão. "Agora ele sabe para onde voltar, se precisar", diz. "E quem chamar por ele, ele atende."' },
      { id: 'csl_capela', t: 'Medir a inclinação da capela afundada', uma: 1, teste: { per: 'investigacao', cd: 12 }, desc: 'A capela afunda um pouco a cada cheia, e o campanário torto aponta sempre para o mesmo lado.', ok: { txt: 'O campanário não aponta para o vau nem para a estrada: aponta para o oeste, para as Valas e, mais longe, para a Gafaria. Num tijolo da base, alguém riscou uma seta e um prego dobrado em forma de anzol. O risco é recente.', fx: [{ flag: 'amb_cova_seta' }, { xp: 10 }] }, falha: { txt: 'A capela parece só torta, como tudo em Brumafunda. Um coveiro que passa diz que ela afunda um palmo por cheia e que, quando o campanário encostar no barro, o Campo inteiro vai acordar de uma vez. Ele ri. Não parece piada.' } },
      { id: 'csl_vigia', t: 'Vigiar as valas até a meia-noite', teste: { per: 'percepcao', cd: 13 }, desc: 'Os coveiros dizem que há noites em que o Campo tem mais movimento de gente viva do que de gente morta.', ok: { txt: 'Perto da meia-noite, uma fila de gente desce para a capela afundada sem lampião, guiada por uma luz verde engarrafada. Cada um leva um saco pequeno que tilinta como prego. Ninguém fala. O último, antes de entrar, olha para o escuro onde vocês estão e sorri, como quem já sabia.', fx: [{ flag: 'amb_cova_fila' }, { xp: 15 }] }, falha: { txt: 'A noite passa em cal e silêncio. Uma vala raspa, depois outra, depois para. De manhã, uma das estacas mudou de lugar, e o nome escrito nela não é o mesmo de ontem.' } },
      { id: 'csl_vala', t: 'Enfrentar o que levanta da vala nova', se: { flag: 'prologo_fim' }, txt: 'A cal da vala nova racha de dentro para fora. Saem três, ainda de bruços, arrastando os pregos de osso que não seguraram.', luta: { inim: [['inquieto', 3]], ok: { txt: 'Os três voltam para a cal. Os pregos eram de osso, de pobre, e um deles quebrou no meio. Alguém vai ter de pagar ferro para eles, e ninguém vai pagar.', fx: [{ xp: 20 }] } } }
    ],
    v: 1
  },

  'lug:cemiterio_velho/subsolo': {
    n: 'O Átrio das Catacumbas', chamada: 'Descer pela capela afundada', estrato: 'subsolo', variante: 'catacumba',
    txt: {
      desc: 'Desce-se pela janela da capela, que o barro deixou à altura do chão, e cai-se numa nave cheia de lama até a cintura dos bancos. Atrás do altar, uma escada de degraus gastos afunda nas catacumbas: nichos cavados na turfa, escorados com tábua de caixão, que se perdem em todas as direções. O ar se mexe aqui, e não deveria: alguma coisa lá embaixo respira por uma passagem que nenhum coveiro admite conhecer.',
      clima: ['A lama dos bancos tem pegadas novas, de pé descalço.', 'Uma vela de sebo, recém-apagada, ainda fumega num nicho.', 'Lá do fundo, abafado, alguém cantarola uma canção de ninar sem letra.'],
      sentidos: { cheiro: 'sebo de defunto, turfa e lama velha', som: 'água pingando nos bancos e um sopro que vem de baixo', luz: 'nenhuma, a não ser a que se traz' }
    },
    pontos: [
      { id: 'atr_ar', t: 'Seguir a corrente de ar até a parede que respira', teste: { per: 'percepcao', cd: 13 }, desc: 'Em algum lugar entre os nichos, o ar entra por uma fresta que não devia existir e deita a chama das velas para baixo.', ok: { txt: 'A chama se deita para o lado de um nicho vazio, no fundo de uma galeria baixa. A tábua do fundo não é parede: é porta, presa com um prego dobrado em anzol. Do outro lado, uma escada de turfa desce para um escuro morno, e de muito longe sobe um cheiro de enguia frita.', fx: [{ flag: 'amb_cova_passagem' }, { xp: 20 }] }, falha: { txt: 'As galerias se repetem, nicho depois de nicho, e a chama se deita para todos os lados. Quando vocês voltam à escada, há uma vela nova acesa no último degrau, que não estava lá, e nenhuma pegada além das suas.' } },
      { id: 'atr_bater', t: 'Bater três vezes num nicho e pedir passagem ao morto', teste: { atr: 'car', cd: 14 }, desc: 'Dizem os coveiros que os mortos das catacumbas conhecem os caminhos melhor que qualquer vivo, e que às vezes respondem.', ok: { txt: 'Do nicho, depois de um silêncio, vem uma batida de volta. Depois outra, mais adiante. As batidas vão de nicho em nicho pela galeria, como quem chama um vizinho, e param diante de uma tábua presa com um prego em forma de anzol. A tábua se abre por dentro. Ninguém aparece. Mas a passagem está ali.', fx: [{ flag: 'amb_cova_passagem' }, { trevas: 1 }] }, falha: { txt: 'O nicho responde com uma unha, raspando, impaciente. Depois outro. Depois todos. Vocês saem das catacumbas mais depressa do que entraram, e o raspar acompanha até a escada.' } },
      { id: 'atr_coveiro', t: 'Pagar um coveiro para mostrar o caminho', desc: '3 po', se: { flag: 'amb_cova_fila' }, fx: [{ ouro: -3 }, { flag: 'amb_cova_passagem' }], txt: 'O coveiro conta as moedas duas vezes, olha para os lados e leva vocês sem lampião até um nicho do fundo. "Eu não trouxe ninguém", diz, "e vocês não me viram." A tábua do fundo está presa com um prego dobrado em anzol. Ele vai embora antes que ela abra.' },
      { id: 'masmorra', t: 'Entrar nas galerias que ninguém mapeou', desc: 'as Catacumbas da Capela Afundada', acao: 'masmorra', k: 'mas' }
    ],
    encontros: [{ p: 3, g: [['inquieto', 2]] }, { p: 2, g: [['esqueleto', 2]] }, { p: 1, g: [['carnical', 1]], nv: [2, 10] }, { p: 1, g: [['cultista', 3]], se: { flag: 'prologo_fim' } }],
    substitui: ['pontos', 'encontros'],
    luz: 'trevas', perigo: 2, musica: 'subsolo', v: 1
  },

  'lug:cemiterio_velho/subsolo/abismo': {
    n: 'A Cova dos Mil Pregos', chamada: 'Descer à Cova dos Mil Pregos', estrato: 'abismo', variante: 'cidade', sociedade: 'despregadores',
    acesso: { se: { flag: 'amb_cova_passagem' }, fechado: 'As catacumbas acabam em nichos e mais nichos, e nenhum parece levar a lugar nenhum. Mas o ar se mexe, e uma vela recém-apagada ainda fumega num canto. A passagem existe. É preciso achá-la primeiro.', revela: 'amb_cova_passagem' },
    txt: {
      desc: 'A escada de turfa termina numa cidade. Galerias de turfa e osso se abrem em ruas, escoradas com tábuas de caixão, e a água preta corre entre passarelas de prancha onde gente anda, compra, discute e ri baixo. As paredes brilham: são forradas de pregos arrancados, milhões, cada um tirado do tornozelo de um morto. No meio de tudo, onde a galeria mais larga vira praça, ergue-se de pé outra capela, mais velha que a de cima, que afundou inteira há séculos, e é nela que a Cova se reúne.',
      clima: ['Um aprendiz passa com um balde de pregos tortos, que aqui é dinheiro.', 'Uma luz verde engarrafada balança na ponta de uma vara e ilumina rostos que não sorriem para fora.', 'Da capela vem a voz de uma velha cantarolando, e a praça inteira baixa o tom para ouvir.', 'Alguém crava um prego numa tábua, e a rua inteira para e olha, porque aqui não se crava prego.'],
      sentidos: { cheiro: 'enguia frita, sebo de defunto e água parada', som: 'passos em prancha, moeda de prego tilintando e uma canção de ninar ao longe', luz: 'velas de sebo e fogo-fátuo preso em garrafa' },
      gente: 'Despregadores de unhas pretas e voz mansa, carpideiras de véu furado que choram sem som, contrabandistas de mortalha, fugitivos de quatro impérios e, num canto da praça, gente de pálpebras pintadas que canta três notas iguais.'
    },
    pontos: [
      { id: 'cova_lei', t: 'Perguntar a lei da Cova', txt: 'Duas leis, e só. O prego é de quem arranca. E na Cova ninguém crava prego: quem crava é posto para fora, se tiver sorte, ou pregado ele mesmo numa tábua da parede, se não tiver. A moeda é prego, o de tornozelo vale um cobre e o de prata, uma fortuna; e há quem pague em sombra, que é coisa que ninguém lá de cima sabe que tem até perder.' },
      { id: 'cova_mestra', t: 'Pedir audiência à Mestra da Procissão', teste: { per: 'persuasao', cd: 14 }, desc: 'Quem governa a Cova é a Mestra dos Despregadores, uma velha que nunca sobe de dia e que recebe na nave da capela afundada, quando quer receber.', ok: { txt: 'Ilma Pé-Frio recebe sentada num banco da capela, de pés descalços na água preta, cantarolando. É gentil como uma avó e não pisca. Oferece enguia, pergunta de onde vocês vêm e quem enterraram por último, e no fim diz que a Cova tem lugar para quem não crava prego. "Aqui ninguém pergunta o teu nome. Pergunta o teu passo."', fx: [{ flag: 'amb_cova_ilma' }, { xp: 25 }] }, falha: { txt: 'Um Procissionário de mãos frias barra a porta da capela. "A Mestra está ocupada com os mortos", diz, e sorri com dentes demais. "Volta quando tiver arrancado o teu primeiro prego."' } },
      { id: 'cova_parede', t: 'Encostar a testa na parede de pregos', txt: 'Cada prego está frio de um jeito diferente. Alguns estão tortos de tanto o morto puxar, outros saíram limpos, com um fiapo de pele ainda preso. Os despregadores dizem que quem encosta a testa na parede ouve os passos que cada prego segurou, todos ao mesmo tempo, como chuva num telhado de lata. É verdade. Quem experimenta não descreve o que ouviu.' },
      { id: 'cova_vigilia', t: 'Observar os de pálpebras pintadas', teste: { per: 'intuicao', cd: 14 }, desc: 'Num canto da praça, debaixo de uma luz dourada que ninguém sabe de onde vem, meia dúzia de pessoas de olhos pintados nas pálpebras canta baixinho três notas iguais.', ok: { txt: 'Chamam-se a Vigília Dourada e não escondem nada, o que é o mais estranho. Compram dos despregadores o que eles têm de mais caro, pagam em prata limpa e sorriem sempre. Os despregadores vendem e cospem depois. As carpideiras mudas passam por eles de cabeça baixa, fingindo rezar junto. E os da madrugada, quando os veem, mudam de rua sem dizer palavra. "Ele vê", diz um dos pintados a vocês, gentil, sem que ninguém tenha perguntado nada.', fx: [{ flag: 'amb_cova_vigilia' }, { xp: 20 }] }, falha: { txt: 'As três notas continuam, iguais, e de repente vocês percebem que estão cantarolando junto, sem querer, há um bom tempo. Um dos pintados sorri e acena, como quem cumprimenta um parente. A sensação de ter sido visto demora a passar.' } },
      { id: 'cova_feira', t: 'Comprar na feira funda', loja: 'm2_mortalhas', desc: 'mortalhas, velas e o que sobrou dos de cima' },
      { id: 'cova_soltos', t: 'Separar uma briga de despregados soltos', txt: 'Numa ponte de prancha, três mortos despregados que ninguém colheu direito se soltaram das cordas e avançam contra quem estiver perto. Os de cá recuam e olham, curiosos, para ver o que os de cima sabem fazer.', luta: { inim: [['inquieto', 2], ['carnical', 1]], ok: { txt: 'A praça aplaude baixinho, batendo prego em prego. Um aprendiz recolhe as sombras dos três num vidro, com cara de quem acha desperdício, e deixa cair na mão de vocês um prego de prata pela ajuda.', fx: [{ ouro: 5 }, { xp: 30 }] } } }
    ],
    encontros: [{ p: 2, g: [['inquieto', 2]] }, { p: 1, g: [['carnical', 2]] }, { p: 1, g: [['srd_fogo_fatuo', 1]] }, { p: 1, g: [['srd_livido', 1], ['carnical', 1]], nv: [3, 10] }, { p: 1, g: [['srd_bruxa_noite', 1]], nv: [5, 10] }],
    substitui: ['pontos', 'encontros'],
    luz: 'penumbra', perigo: 2, musica: 'abismo', v: 1
  },

  'lug:cemiterio_velho/subsolo/abismo/interior': {
    n: 'A Capela de Baixo', chamada: 'Entrar na capela afundada', estrato: 'interior', variante: 'nave',
    txt: {
      desc: 'A capela de baixo afundou inteira há séculos, de pé, e o barro a guardou como a mão guarda uma pedra. Os bancos ainda estão em fila, de frente para um altar sem imagem, e a água preta cobre o chão até o tornozelo. Nas noites de enchente, quando a água sobe até os joelhos, a Mestra senta no primeiro banco e prega um sermão sobre paciência: que os mortos esperam, que os vivos esperam, e que só os despregadores pararam de esperar.',
      clima: ['Uma gota cai do teto no altar vazio, no mesmo lugar, há séculos.', 'No último banco, alguém dorme sentado, de mãos no colo, e não dá para saber se respira.', 'A água se mexe sozinha em volta dos tornozelos, morna, como um gato que se esfrega.'],
      sentidos: { cheiro: 'água parada, sebo e cera muito velha', som: 'pingos e um cantarolar baixo que não acaba', luz: 'quatro velas de sebo no altar, que alguém troca sem ninguém ver' },
      gente: 'Despregadores que vêm ouvir a Mestra, aprendizes de unhas sujas e, às vezes, uma carpideira muda sentada no fundo, que chora sem som e vai embora antes do fim.'
    },
    pontos: [
      { id: 'cb_sermao', t: 'Ouvir o sermão sobre paciência', txt: '"Os de cima pregam os mortos para eles esperarem", diz a Mestra, de pés na água. "Esperar o quê? Que a morte volte inteira? Isso é conversa da Abadia. Os mortos não esperam nada. Estão presos, e preso não espera, aguenta. Nós tiramos o prego. O passo que sobra é nosso, e com passo se anda." A capela murmura, de acordo. No fundo, a carpideira muda se levanta e sai.' },
      { id: 'cb_altar', t: 'Procurar a imagem que faltava no altar', uma: 1, teste: { per: 'religiao', cd: 15 }, desc: 'O altar da capela de baixo não tem imagem, mas o lugar onde ela ficava ainda está marcado na pedra.', ok: { txt: 'A marca na pedra é de uma figura de pé, sem rosto, de mãos abertas para a frente. Alguém raspou o nome da base com cuidado, letra por letra, e sobrou só o começo de uma palavra e o desenho de uma porta. Os despregadores dizem que o altar sempre foi vazio. As carpideiras mudas, quando vêm, se ajoelham exatamente ali.', fx: [{ flag: 'amb_cova_altar' }, { xp: 25 }] }, falha: { txt: 'Pedra lisa, molhada, e um cheiro de cera tão velho que parece de antes de tudo. Nada mais. Quando vocês se viram, a Mestra está olhando do primeiro banco, cantarolando, e não diz nada.' } },
      { id: 'cb_banco', t: 'Sentar no último banco e descansar com a água nos tornozelos', descanso: 'curto' },
      { id: 'cb_cravar', t: 'Cravar um prego no banco, de provocação', txt: 'O martelo bate uma vez e a capela inteira para de respirar. A Mestra para de cantarolar. Dois Procissionários se levantam, e atrás deles, da sombra dos bancos, levantam também os mortos que eles colheram, de tornozelos limpos.', luta: { inim: [['bandido', 2], ['inquieto', 2]], ok: { txt: 'Quando acaba, a Mestra volta a cantarolar como se nada fosse. "Agora tira o prego", diz, sem olhar. "É teu. Quem arranca, leva." Ninguém na Cova vai esquecer o rosto de vocês tão cedo.', fx: [{ flag: 'amb_cova_cravou' }, { xp: 30 }] } } }
    ],
    substitui: ['pontos', 'encontros'],
    luz: 'penumbra', perigo: 0, musica: 'templo', v: 1
  }
});
