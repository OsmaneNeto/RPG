/* Crônicas de Vaelmor — AMBIENTES AUTORAIS do Império da Memória (2/5): Sahrim, do Arquivo de Areia à Cisterna
   dos Teimosos (Arquivo, Oásis dos Vazios, Dunas de Vidro, Túmulos de Sal, Caravançará, Minas de Azhar, Torre dos
   Copistas, Farol de Espelho e Cisterna). As entradas do Mundo de Baixo (abismo) ficam em amb_memoria_5.js.
   Contrato: docs/MUNDO.md §4. Só AMB.registrar e AMB.registrarMuitos; flags com prefixo amb_. */
'use strict';

(() => {
  /* Jamila das Mangas (js/martires_2.js) só está à mão enquanto vive solta: presa, vai para a Pesagem; salva,
     vira uma Vazia do oásis que não lembra de ninguém; morta, fica o lugar dela */
  const JAMILA_AQUI = [{ semFlag: 'mr_jamila_morto' }, { semFlag: 'mr_jamila_preso' }, { semFlag: 'mr_jamila_salvo' }];
  const ENC_ESTANTES = [{ p: 2, g: [['n_vigia_estante', 1]] }, { p: 1, g: [['sentinela_vidro', 1]], nv: [6, 10] }, { p: 1, g: [['escaravelho', 4]] }];
  const ENC_SAL = [{ p: 2, g: [['mumia', 1], ['s_estatua_sal', 1]] }, { p: 1, g: [['srd_enxame_insetos', 2]] }, { p: 1, g: [['s_estatua_sal', 2]] }, { p: 1, g: [['aparicao', 1]], nv: [7, 10] }];
  const ENC_DESERTO = [{ p: 2, g: [['srd_hiena_gigante', 2]] }, { p: 2, g: [['bandido', 4], ['capitao_bandido', 1]] }, { p: 1, g: [['srd_escorpiao_gigante', 1]] }, { p: 1, g: [['srd_lamia', 1], ['bandido', 2]], nv: [5, 10] }];

  AMB.registrarMuitos({
    /* ==================================================================
       O ARQUIVO DE AREIA
       ================================================================== */
    'lug:arquivo_areia': {
      txt: {
        desc: 'O Arquivo de Areia é uma duna que virou pedra e foi furada por dentro como formigueiro. Na fachada, a areia petrificada foi talhada em mil nichos, e em cada nicho há um frasco virado para fora, com a etiqueta à mostra, para quem chega saber que tudo está guardado. Na rampa de entrada sobe, o dia inteiro, uma fila de mulas com cestas de frascos novos, e desce uma fila de gnomos de luvas brancas com recibos.',
        clima: ['Um gnomo confere uma etiqueta com lupa e franze a testa por uma vírgula.', 'Uma mula empaca na rampa, e cem frascos tilintam de susto.', 'Do alto da duna sai um sopro frio, como se o Arquivo respirasse.'],
        sentidos: { cheiro: 'papel velho, cera de selo e chuva que não cai', som: 'frascos, carimbos e passos miúdos em escadas de rodinhas', luz: 'a fachada branca de pedra-areia, quente, e a boca escura da entrada' },
        gente: 'Gnomos do Arquivo, catalogadores, carregadores de mula e visitantes que vieram pedir leitura de uma lembrança de família e esperam na fila de pé, com o recibo dobrado na mão.'
      },
      historia: {
        fundacao: 'Os gnomos contam que a duna petrificou numa noite só, quando o primeiro frasco foi posto dentro dela, e que o Arquivo é mais velho que o nome de Sahrim. Os escribas dizem que foi aberto na Era do Catálogo, quando os deuses antigos foram postos em frascos e os templos viraram repartições.',
        ferida: 'Os donos das lembranças chamam o Arquivo de ladrão, e há séculos alguém tenta queimá-lo, raspá-lo ou roubá-lo por dentro. A pedra não queima, e os gnomos aprenderam a catalogar até as tentativas.',
        agora: 'O Arquivo nunca esteve tão cheio. As alas novas são cavadas mais fundo a cada ano, e os gnomos falam baixo de um corredor que começa entre o dezesseis e o dezoito e que não consta em índice nenhum.',
        segredo: 'Há uma estante de frascos com as etiquetas dos deuses, e uma delas, ao lado da de Henut, foi raspada até sobrar só o fim de uma palavra e o desenho de uma pequena porta aberta. Nenhum gnomo aceita catalogar aquela prateleira.',
        quem: [
          { n: 'Ottla Bisagra', papel: 'gnoma catalogadora da Sala dos Deuses', quer: 'terminar o índice dos frascos divinos antes de se aposentar', teme: 'a etiqueta raspada, que ela limpa todo dia e todo dia amanhece raspada de novo' },
          { n: 'Ziad Carregador', papel: 'condutor de mulas da rampa', quer: 'descobrir o que tinha no frasco que ele mesmo entregou, o da própria mãe', teme: 'que lhe deem leitura e ele não reconheça nada' }
        ]
      },
      pontos: [
        { id: 'fila', t: 'Esperar na fila de leitura com os visitantes', txt: 'Uma mulher veio ouvir a lembrança do casamento dos pais, que eles pagaram ao Tributo e morreram sem lembrar. Ela tem um recibo de selo e uma esperança que dói de ver. O gnomo do balcão é gentil, pede três dias de prazo e cobra adiantado.' },
        { id: 'nichos', t: 'Ler as etiquetas dos nichos da fachada', teste: { per: 'historia', cd: 13 }, ok: { txt: '"Hesma, tributo, recusado." "Qal-Vitra, tudo, não catalogar." "Ankaret, nome, raspado." A fachada é um aviso escrito em letra miúda: tudo que tentou não ser guardado está guardado aqui, de frente para a estrada.', fx: [{ xp: 25 }] }, falha: { txt: 'A letra é miúda demais, e o sol na pedra branca faz os olhos lacrimejarem. Um gnomo oferece um lenço, e anota que você o usou.' } },
        { id: 'perguntar', t: 'Perguntar a um gnomo se dá para tirar uma lembrança de volta', txt: '"Tirar? Ninguém tira. Consulta-se." Ele explica com paciência sincera: o frasco é do Imperador, a lembrança é do frasco, e o dono tem direito a uma leitura por década, com taxa. "É mais do que muita gente tem das próprias lembranças lá fora", diz, e acredita.' }
      ]
    },
    'lug:arquivo_areia/interior': {
      n: 'A Sala dos Deuses', variante: 'biblioteca', chamada: 'Entrar nas estantes públicas do Arquivo',
      substitui: ['pontos'],
      txt: {
        desc: 'Corredores de estantes do chão ao teto, escadas de rodinhas e frascos do tamanho de um punho, cada um com uma névoa colorida que se mexe devagar como peixe em aquário. No fundo da ala pública fica a Sala dos Deuses, redonda e fria: uma prateleira só, de pedra negra, e nela os frascos dos deuses de Sahrim, cada um com o nome do deus na etiqueta e uma bandeja de frasquinhos menores com as rezas pagas.',
        clima: ['Um frasco na estante pública sussurra uma palavra e se cala.', 'Um gnomo sobe a escada de rodinhas cantarolando números.', 'Alguém chora atrás de uma estante, e o Vigia das Estantes vira a cabeça devagar.'],
        sentidos: { cheiro: 'vidro frio e pó de pedra', som: 'sussurros de frasco, e o rangido de uma cabeça de vidro girando nas esquinas', luz: 'lâmpadas de leitor penduradas, e a névoa colorida dos frascos' },
        gente: 'Gnomos catalogadores, leitores com recibo e os Vigias das Estantes, figuras de vidro do tamanho de homens paradas nas esquinas, de cabeça girando como coruja.'
      },
      pontos: [
        { id: 'deuses', t: 'Ler as etiquetas da prateleira dos deuses', txt: '"Sahr, sol, festa pública." "Henut, luto, lágrima com licença." "Dashar, tempestade, não abrir em dia de vento." "Ubbet, não catalogar." E, num canto, dois frascos de fora: "Morte Una, doutrina, não emprestar", com carimbo vermelho, e "Céu de Jade", com outra etiqueta por cima, mais nova: "não abrir".' },
        { id: 'raspada', t: 'Procurar a etiqueta raspada ao lado da de Henut', teste: { per: 'investigacao', cd: 15 }, ok: { txt: 'Lá está, ao lado do frasco de Henut, um frasco sem névoa nenhuma, vazio e limpo, com uma etiqueta raspada a faca. Sobrou o fim de uma palavra, o sinal que nas escritas antigas quer dizer deusa, e uma pequena porta aberta desenhada com cuidado. O frasco está morno.', fx: [{ flag: 'amb_arq_cartela' }, { xp: 40 }] }, falha: { txt: 'Uma gnoma de óculos aparece do seu lado antes que você chegue perto e pergunta, com voz de sino, qual frasco o senhor deseja consultar. Não é uma pergunta.' } },
        { id: 'rezar', t: 'Pagar uma reza com selo a Ibesh, o Íbis de Tinta', uma: 1, fx: [{ ouro: -2 }, { cond: 'inspirado' }], txt: 'O gnomo cobra, carimba e guarda o seu pedido num frasquinho do tamanho de um dente. Antes de começar, derrama uma gota de tinta no chão, como todo escriba faz pela manhã. "Para ele lembrar de você", diz. "Ele tem muita coisa para lembrar."' },
        { id: 'balcao', t: 'Comprar no Balcão do Arquivo', loja: 'arquivo' },
        { id: 'sussurro', t: 'Encostar o ouvido num frasco que sussurra', teste: { sv: 'sab', cd: 13 }, ok: { txt: 'É uma voz de homem contando um caminho de casa: a fonte, a figueira, a terceira porta. Você guarda o caminho. Um dia, quem sabe, alguém vai perguntar por ele.' }, falha: { txt: 'A voz sai do frasco e entra em você, e por uma hora você sabe o caminho de casa de um desconhecido e esqueceu o seu.', fx: [{ cond: 'esquecido' }] } }
      ],
      luz: 'penumbra', perigo: 0, musica: 'templo'
    },
    'lug:arquivo_areia/alto': {
      n: 'Os Respiradouros da Duna', variante: 'telhado', chamada: 'Subir ao topo da duna de pedra',
      substitui: ['pontos'],
      txt: {
        desc: 'No alto da duna petrificada, chaminés de pedra-areia saem do chão como dedos, e por elas o Arquivo respira: sopra um ar frio e seco que cheira a papel. Daqui se vê a fila das mulas lá embaixo, a estrada para Mil Espelhos e, ao sul, a mancha branca dos Brancos de Tamar. Os gnomos sobem aqui para fumar escondido, que é proibido lá dentro.',
        clima: ['Uma chaminé sopra, e o seu cabelo levanta sozinho.', 'Um gnomo fuma de costas para o vento e não oferece.']
      },
      pontos: [
        { id: 'chamine', t: 'Escutar o que sobe por uma chaminé', teste: { per: 'percepcao', cd: 14 }, ok: { txt: 'Com o ar sobe um murmúrio de milhões de vozes pequenas, tão misturadas que viram vento. E, por baixo do murmúrio, um número dito e repetido por alguém que conta, lá no fundo: dezessete, dezessete.', fx: [{ flag: 'amb_arq_dezessete' }] }, falha: { txt: 'Só vento frio e areia nos olhos.' } },
        { id: 'gnomo', t: 'Fumar com o gnomo escondido', txt: 'Ele aceita fumo de fora depois de muito olhar para os lados. Chama-se Brisk e é catalogador há oitenta anos. Diz que lá dentro tudo tem lugar, e que por isso sobe aqui: para ver uma coisa sem lugar nenhum, que é o céu.' }
      ],
      luz: 'dia', perigo: 0, musica: 'alto'
    },
    'lug:arquivo_areia/subsolo': {
      n: 'Os Corredores Numerados', variante: 'catacumba', chamada: 'Descer às alas fundas do Arquivo',
      substitui: ['pontos', 'encontros'],
      txt: {
        desc: 'Abaixo da ala pública, a duna é furada em corredores numerados que descem em espiral, cada um com mil nichos e mil frascos, e a luz das lâmpadas de leitor não chega ao fim de nenhum. Os números estão pintados em placas de bronze na boca de cada corredor. Contando direito, há um corredor entre o dezesseis e o dezoito que não tem placa, e cuja boca foi tapada com uma estante.',
        clima: ['Um Vigia das Estantes vira a cabeça na esquina, devagar.', 'Um frasco cai em algum lugar fundo e não quebra.', 'O ar fica mais frio a cada número.'],
        sentidos: { cheiro: 'pedra fria e um doce de resina que não devia estar aqui', som: 'o próprio passo, e às vezes outro passo, no corredor ao lado', luz: 'só a que se traz' }
      },
      pontos: [
        { id: 'contar', t: 'Contar os corredores com cuidado', desc: 'As placas de bronze descem: catorze, quinze, dezesseis. Depois vem o dezoito. Entre os dois há uma estante grande demais, encostada na parede como quem esconde uma porta.', teste: { per: 'investigacao', cd: 14 }, ok: { txt: 'Atrás da estante, a parede é de tijolo novo, e no tijolo há uma rachadura por onde passa uma corrente de ar quente, que cheira a resina e a pão. O Corredor Dezessete existe, e desce.', fx: [{ flag: 'amb_corredor_17' }, { xp: 30 }] }, falha: { txt: 'Você perde a conta na espiral e volta duas vezes ao quinze. Um gnomo que passa diz, gentil, que todo mundo perde a conta aqui embaixo, e que é melhor assim.' } },
        { id: 'frasco', t: 'Pegar um frasco solto de um nicho fundo', uma: 1, teste: { per: 'furtividade', cd: 15 }, ok: { txt: 'O frasco não tem etiqueta. Dentro, uma névoa cinza e uma voz que repete um nome de cidade que não está em mapa nenhum. Você o guarda, e por uma semana sonha com pedra amarela.', fx: [{ descobre: 'm2_ilim_sar' }] }, falha: { txt: 'Assim que a mão toca o vidro, uma cabeça de vidro gira na esquina e para, olhando para você.' } },
        { id: 'vigia', t: 'Enfrentar o Vigia que segue vocês pelas esquinas', uma: 1, txt: 'Ele não anda: aparece na esquina seguinte, sempre um pouco mais perto, de cabeça virada. Quando vocês param, ele levanta os braços de vidro.', luta: { inim: [['n_vigia_estante', 1], ['sentinela_vidro', 1]], ok: { txt: 'Os vigias caem em cacos, e os frascos das estantes em volta tremem, todos ao mesmo tempo, como plateia. Depois, silêncio de biblioteca.', fx: [{ xp: 60 }] } } }
      ],
      encontros: ENC_ESTANTES,
      luz: 'trevas', perigo: 2, musica: 'subsolo'
    },
    'lug:arquivo_areia/ceu': {
      n: 'O Céu Catalogado', variante: 'aereo', chamada: 'Olhar o céu sobre o Arquivo',
      substitui: ['pontos'],
      txt: {
        desc: 'Sobre o Arquivo, à noite, o céu parece mais organizado que em qualquer outro lugar, e não é impressão: os gnomos astrônomos deram número a cada estrela e as pintaram em mapas de linho, e quem olha muito tempo começa a ver as fileiras. Para os sahrinos as estrelas são lembranças vistas do lado de fora do vidro; para os gnomos, são o índice.',
        clima: ['Uma estrela cadente risca o céu, e um gnomo xinga, porque agora tem de corrigir o mapa.', 'A Via das Areias atravessa o céu como uma estante comprida.']
      },
      pontos: [
        { id: 'mapa', t: 'Pedir a um gnomo astrônomo que mostre o mapa de linho', txt: 'Cada estrela tem um número, e algumas têm dois, de épocas diferentes. Há cinco lugares do mapa onde o linho foi cortado e costurado de novo, como se cinco estrelas tivessem sido tiradas. O gnomo diz que são erros de cópia. Diz depressa.' },
        { id: 'contar', t: 'Tentar contar as estrelas de uma fileira', teste: { per: 'natureza', cd: 13 }, ok: { txt: 'Doze estrelas numa linha, como portas. Os escribas dizem que é por elas que a barca do sol passa de noite. Você conta de novo: são doze, e a décima segunda pisca diferente.', fx: [{ xp: 20 }] }, falha: { txt: 'No vigésimo você esquece o décimo, e o céu volta a ser só céu.' } }
      ],
      luz: 'dia', perigo: 0, musica: 'ceu'
    },

    /* ==================================================================
       O OÁSIS DOS VAZIOS
       ================================================================== */
    'lug:oasis_vazios': {
      txt: {
        desc: 'O Oásis dos Vazios é verde, calmo e gentil, e é o lugar mais triste do deserto. Tamareiras em volta de um poço de pedra, casas de barro de porta aberta, e gente que sorri para quem chega e oferece água, e cinco minutos depois oferece de novo, com o mesmo sorriso. São os que pagaram tributo demais: não lembram dos filhos, do próprio rosto, do motivo de estar ali.',
        clima: ['Um homem varre a mesma soleira pela terceira vez, feliz.', 'Uma mulher se apresenta a você e, mais tarde, se apresenta de novo.', 'Alguém escreveu nomes com giz nas portas, e a chuva rara não os apagou.'],
        sentidos: { cheiro: 'tâmara madura, água de poço e chá de hortelã', som: 'conversas que recomeçam do princípio', luz: 'sombra verde de tamareira, mansa, rara no deserto' },
        gente: 'Os Vazios, que lembram de quase nada, e as famílias da comarca que cuidam deles como de parentes, dando nome, casa e trabalho. E, à noite, gente de fora que vem ver se o oásis ainda está inteiro.'
      },
      historia: {
        fundacao: 'Ninguém fundou o oásis: os Vazios foram chegando, sozinhos, a pé, sem saber para onde, e paravam aqui porque havia água e sombra. Uma família de velados de Qasr foi a primeira a dar nome a um deles, e desde então a comarca inteira faz o mesmo.',
        ferida: 'Pela lei de Sahrim, quem não tem nome nem memória é bem sem dono, e bem sem dono pode ser registrado por quem chegar primeiro. A Corrente de Vidro vem com carroças e cartas de posse, e os Vazios vão sorrindo para as minas e para as salinas.',
        agora: 'As famílias se revezam no poço, de dia e de noite, e escrevem os nomes dos Vazios nas portas com giz, porque giz se refaz. Os de fora que passam são convidados a lembrar alguém por uma tarde: sentar, contar a ele quem ele é, e voltar no dia seguinte para contar de novo.',
        segredo: 'Algumas velhas do oásis juram que cada pessoa tem um ano que o espelho não consegue levar, o Ano que Fica, e passam as noites perguntando aos Vazios qual foi o deles. Às vezes um responde, de repente, com um ano inteiro de lembrança, e chora por horas.',
        quem: [
          { n: 'Safa Tamareira', papel: 'velha que cuida da cozinha comum do oásis', quer: 'achar o Ano que Fica de cada Vazio antes de morrer', teme: 'virar Vazia ela também, no próximo Tributo' },
          { n: 'Doru', papel: 'Vazio que conta pedras', quer: 'terminar de contar as pedras do poço, que nunca dá o mesmo número', teme: 'nada; só fica triste quando alguém vai embora sem se despedir' },
          { n: 'Idris do Poço', papel: 'rapaz velado de Qasr que vigia o poço à noite', quer: 'que nenhuma carta de posse com selo atravesse a linha das tamareiras', teme: 'ter de matar alguém e não esquecer nunca' }
        ]
      },
      pontos: [
        { id: 'lembrar', t: 'Sentar com um Vazio e contar a ele quem ele é', desc: 'Um velho de olhos claros pergunta, educado, se vocês o conhecem. Na porta da casa dele há um nome escrito a giz e, embaixo, uma lista curta: "tecelão; gosta de figo; tinha um irmão".', teste: { per: 'persuasao', cd: 13 }, ok: { txt: 'Você conta devagar, usando a lista da porta, e inventa o resto com cuidado. Ele escuta como quem ouve uma história boa. No fim, pergunta pelo irmão, e você diz que o irmão gostava de figo também. Ele ri. Amanhã alguém vai ter de contar de novo.', fx: [{ rep: 'povo', v: 1 }, { cond: 'abencoado' }] }, falha: { txt: 'Você erra o nome da porta, e ele repete o nome errado com gosto. Uma mulher da comarca corrige, sem bronca, e senta para contar no seu lugar.' } },
        { id: 'ano', t: 'Perguntar a um Vazio qual foi o ano que ficou', teste: { per: 'intuicao', cd: 15 }, ok: { txt: 'Ela pensa muito tempo. Depois diz: "O da seca. Eu carregava água para a vizinha, que estava de barriga. Todo dia, duas vezes." E lembra o nome da vizinha, e o da rua, e chora uma tarde inteira, de alegria. Safa, a velha da cozinha, chora junto.', fx: [{ xp: 40 }, { flag: 'amb_oasis_ano' }] }, falha: { txt: '"Que ano?", ela pergunta, e oferece água.' } },
        { id: 'giz', t: 'Reescrever com giz os nomes apagados das portas', txt: 'O vento apagou metade das letras. Você refaz porta por porta, e um Vazio vem atrás lendo em voz alta cada nome como quem lê um poema. No fim, ele pergunta qual é o seu, e escreve na sua manga, com o giz, torto.' }
      ]
    },
    'lug:oasis_vazios/interior': {
      n: 'O Poço Sem Nome', variante: 'taverna', chamada: 'Entrar n’O Poço Sem Nome',
      substitui: ['pontos'],
      txt: {
        desc: 'A estalagem do oásis é uma casa de barro de teto baixo, com esteiras no chão e uma chaleira que nunca esfria. O estalajadeiro foi escriba do Tributo, e as manchas de tinta antiga nos dedos dele não saem mais. Aqui os Vazios vêm à noite ouvir histórias, e quem conta história boa não paga o quarto.',
        clima: ['Um Vazio pede a mesma história pela quarta vez, e ninguém reclama.', 'A chaleira chia, e alguém despeja chá para todos sem perguntar.'],
        sentidos: { cheiro: 'hortelã, pão de areia e fumaça de esterco seco', som: 'uma história contada baixo e risos que chegam um pouco atrasados', luz: 'uma lamparina só, e a porta aberta para as estrelas' },
        gente: 'O estalajadeiro de dedos manchados, Vazios de olhos claros e gente da comarca que veio ajudar.'
      },
      pontos: [
        { id: 'historia', t: 'Contar uma história aos Vazios', teste: { per: 'atuacao', cd: 12 }, ok: { txt: 'Você conta, e eles ouvem de olhos abertos, como quem ouve chuva, rindo nas partes certas e nas erradas. No fim, um deles repete a história inteira para outro, com mudanças, e fica melhor. O estalajadeiro não cobra o quarto.', fx: [{ ouro: 3 }, { rep: 'povo', v: 1 }] }, falha: { txt: 'Você se perde no meio, e um Vazio termina a história por você, com um final que não tem nada a ver, e todo mundo aplaude.' } },
        { id: 'escriba', t: 'Perguntar ao estalajadeiro por que deixou o Tributo', txt: 'Ele limpa uma xícara que já está limpa. "Contei, um dia, quantos Vazios eu tinha ajudado a fazer. Parei de contar e vim. Não desfaço nenhum. Mas chá eu sei fazer." E serve mais chá.' },
        { id: 'copista', t: 'Sentar perto da copista de mangas bordadas', se: JAMILA_AQUI, txt: 'Ela fala rápido, ri de nervoso e copia num caderno o que os Vazios ainda lembram, uma frase por pessoa. As mangas dela são bordadas até o cotovelo com nomes alheios. "São de quem esqueceu", diz. "Alguém tem de carregar." Pergunta o seu nome e, se você deixar, borda um ponto na manga, pequeno, para começar.' },
        { id: 'copista_zero', t: 'Sentar perto da copista que borda do zero', se: [{ flag: 'mr_jamila_salvo' }, { flag: 'mr_jamila_visitada' }], txt: 'Ela está no canto de sempre, entre os Vazios, e só sabe o próprio nome depois que alguém diz de manhã. As mãos, não: bordam depressa, em letra de formiga, cada nome que se conta à mesa. Quando vocês sentam, ela levanta os olhos claros, educada, e pergunta: "Como é o seu nome? Posso anotar?"' },
        { id: 'copista_caderno', t: 'Olhar o caderno fechado no canto perto da porta', se: { flag: 'mr_jamila_morto' }, txt: 'No canto onde a copista de mangas bordadas sentava ficou um caderno fechado, amarrado com linha crua. O estalajadeiro não deixa ninguém levar. "Os Vazios não lembram dela", diz, e serve mais chá. "Alguém tem de carregar."' },
        { id: 'rumores', t: 'Ouvir as conversas da noite', acao: 'rumores' },
        { id: 'dormir', t: 'Dormir n’O Poço Sem Nome', acao: 'estalagem' }
      ],
      luz: 'penumbra', perigo: 0, musica: 'taverna'
    },
    'lug:oasis_vazios/alto': {
      n: 'A Tamareira do Vigia', variante: 'telhado', chamada: 'Subir na tamareira mais alta',
      substitui: ['pontos'],
      txt: {
        desc: 'Na beira do oásis há uma tamareira velha com degraus de corda amarrados no tronco e uma plataforma de varas no alto, entre as folhas. Daqui se vê a estrada de Mil Espelhos até muito longe e a nuvem de poeira de qualquer carroça que venha. O vigia de turno tem um corno de cabra para soprar e um saco de tâmaras para não dormir.',
        clima: ['As folhas batem umas nas outras como mãos aplaudindo devagar.', 'Ao longe, uma poeira que pode ser vento ou pode ser carroça.']
      },
      pontos: [
        { id: 'vigiar', t: 'Fazer um turno de vigia no lugar do rapaz', teste: { per: 'percepcao', cd: 13 }, ok: { txt: 'Horas de estrada vazia, e então, no fim da tarde, você vê: três carroças fechadas paradas atrás de uma duna, esperando a noite. Você sopra o corno. Lá embaixo, o oásis inteiro se mexe como um só corpo.', fx: [{ rep: 'povo', v: 1 }, { xp: 30 }] }, falha: { txt: 'O sol, o balanço das folhas, as tâmaras. Você acorda com o rapaz puxando o seu pé, rindo, e pedindo o corno de volta.' } },
        { id: 'olhar', t: 'Olhar o oásis lá de cima', txt: 'De cima, as casas formam um círculo em volta do poço, e as portas escritas a giz parecem um anel de letras. Os Vazios andam devagar entre elas, e de vez em quando um para, olha para cima e acena para você como se o conhecesse a vida inteira.' }
      ],
      luz: 'dia', perigo: 0, musica: 'alto'
    },
    'lug:oasis_vazios/subsolo': {
      n: 'O Olho do Poço', variante: 'cisterna', chamada: 'Descer pelo poço do oásis',
      substitui: ['pontos', 'encontros'],
      txt: {
        desc: 'O poço desce por uma escada de pedra até uma gruta de água verde e fria, onde a nascente brota de uma rachadura com um barulho de conversa. No fundo raso, debaixo da água, brilham as coisas que os Vazios deixaram cair ao longo dos anos sem saber por quê: anéis, chaves, uma colher, um sapato de couro, um broche com um nome.',
        clima: ['A água borbulha na rachadura como alguém que fala dormindo.', 'Uma chave no fundo brilha quando a tocha passa.']
      },
      pontos: [
        { id: 'fundo', t: 'Mergulhar a mão e tirar uma coisa do fundo', teste: { per: 'investigacao', cd: 12 }, ok: { txt: 'Um broche de cobre com um nome gravado: "Nur, da porta azul". Lá em cima há uma Vazia que se chama assim, e que não lembra de broche nenhum. Ela vai prender na roupa mesmo assim, e vai gostar.', fx: [{ rep: 'povo', v: 1 }] }, falha: { txt: 'A água é tão fria que a mão fica dormente, e você só tira lodo e uma pedra comum, que um Vazio lá em cima vai guardar com carinho do mesmo jeito.' } },
        { id: 'beber', t: 'Beber da nascente, direto da rachadura', fx: [{ cura: '1d8' }], txt: 'A água é doce, a única doce do deserto inteiro em muitas léguas. Por um instante, você lembra com nitidez de alguma coisa pequena e boa que achava ter esquecido.' }
      ],
      encontros: [{ p: 1, g: [['srd_serpente_venenosa', 2]] }],
      luz: 'trevas', perigo: 1, musica: 'subsolo'
    },
    'lug:oasis_vazios/ceu': {
      n: 'O Céu dos Nomes Novos', variante: 'aereo', chamada: 'Deitar na areia e olhar o céu',
      substitui: ['pontos'],
      txt: {
        desc: 'No oásis, os Vazios dão nome às estrelas toda noite, e toda noite os nomes são outros, porque ninguém lembra dos de ontem. Deitam-se na areia em fileira, apontam e dizem um nome qualquer, e riem. É o único lugar de Sahrim onde as estrelas não são lembranças: são novidade.',
        clima: ['Um Vazio aponta uma estrela e a chama de Figo.', 'O cheiro de tâmara vem com o vento morno.']
      },
      pontos: [
        { id: 'nomear', t: 'Dar nome a uma estrela com os Vazios', txt: 'Você escolhe uma e diz um nome. O Vazio do seu lado repete, gosta, e diz para o outro, que diz para o outro, e a fileira inteira repete o nome da sua estrela até alguém dormir. Amanhã ela vai ter outro. Esta noite, é sua.' },
        { id: 'velha', t: 'Ouvir uma velha do oásis contar o que as estrelas são', txt: '"Os escribas dizem que são lembranças do lado de fora do vidro", diz Safa. "Eu digo que são os anos que ficaram. Um por pessoa. Por isso tem tanta." E aponta uma, pequena, ao lado da lua: "Aquela é a minha. Não conto qual é."' }
      ],
      luz: 'dia', perigo: 0, musica: 'ceu'
    },

    /* ==================================================================
       AS DUNAS DE VIDRO
       ================================================================== */
    'lug:dunas_vidro': {
      txt: {
        desc: 'As Dunas de Vidro foram polidas pelo vento até virarem espelhos, e quem anda entre elas anda entre si mesmo. Cada passo se repete mil vezes nas curvas, e os reflexos demoram um pouco a imitar, como se pensassem antes. No centro do labirinto, dizem os numerados, há um espelho do tamanho de uma torre, e ninguém de nome inteiro volta de lá igual.',
        clima: ['O seu reflexo vira a cabeça um instante antes de você.', 'O sol quica de duna em duna, e não há sombra em lugar nenhum.', 'Uma rajada levanta areia brilhante, e por um segundo o mundo é um prisma.'],
        sentidos: { cheiro: 'vidro quente e nada mais', som: 'o vento passando pelas curvas com um assobio de garrafa', luz: 'luz de todos os lados, até de baixo' },
        gente: 'Quase ninguém. Às vezes, um guia numerado da Feira dos Nomes, que entra porque, sem nome, diz, a gente não se acha lá dentro e por isso não se perde.'
      },
      pontos: [
        { id: 'guia', t: 'Contratar um guia numerado na borda do vidro', fx: [{ ouro: -3 }], txt: 'Trinta e Um tem um pano amarrado nos olhos e anda pelo vidro de mão no ombro de quem guia. "Não olhem as caras", diz. "Olhem os pés. Os pés dos reflexos erram primeiro." Ele ri: diz que nunca se perdeu, porque não tem quem procurar.' },
        { id: 'olhar', t: 'Olhar demoradamente o próprio reflexo numa duna', teste: { sv: 'sab', cd: 14 }, ok: { txt: 'O reflexo é você, com uma diferença pequena que você não acha. Depois acha: ele tem uma cicatriz que você não tem. Ainda.', fx: [{ xp: 25 }] }, falha: { txt: 'O reflexo para de imitar. Fica parado, olhando, enquanto você se afasta. Quando você olha para trás, ele ainda está lá.', fx: [{ cond: 'amedrontado' }] } },
        { id: 'pegadas', t: 'Seguir uma trilha de pegadas no vidro', txt: 'Pegadas de sandália na poeira fina que cobre o vidro, indo para dentro. Os reflexos das pegadas, nas dunas em volta, vão para fora. Você decide não descobrir qual das duas trilhas é a de verdade.' }
      ]
    },
    'lug:dunas_vidro/ceu': {
      n: 'O Céu Duplicado', variante: 'aereo', chamada: 'Olhar o céu entre as dunas de vidro',
      substitui: ['pontos'],
      txt: {
        desc: 'Entre as Dunas de Vidro há dois céus, um em cima e outro embaixo, refletido nas curvas polidas, e quem deita de costas fica no meio dos dois como um inseto entre duas lâminas. De noite, as estrelas de baixo piscam um pouco fora do ritmo das de cima.',
        clima: ['Uma estrela de baixo se apaga, e a de cima continua.', 'A lua aparece em três lugares ao mesmo tempo.']
      },
      pontos: [
        { id: 'diferenca', t: 'Procurar a diferença entre os dois céus', teste: { per: 'percepcao', cd: 15 }, ok: { txt: 'No céu de baixo, onde devia estar a lua, há duas: uma clara e uma escura. Sahr perdeu um olho brigando com o Vermelho, dizem as velhas, e o olho perdido é a lua. No vidro, os dois olhos ainda estão no lugar.', fx: [{ xp: 30 }] }, falha: { txt: 'Os dois céus giram devagar em sentidos contrários, e você fica tonto até de manhã.' } },
        { id: 'deitar', t: 'Deitar no vidro entre os dois céus', txt: 'O vidro guarda o calor do dia e o devolve nas costas. Em cima e embaixo, estrelas. Por um momento você não sabe de que lado está o chão, e não se importa.' }
      ],
      luz: 'dia', perigo: 0, musica: 'ceu'
    },
    'lug:dunas_vidro/subsolo': {
      n: 'Debaixo do Vidro', variante: 'gruta', chamada: 'Descer pelas fendas das dunas',
      substitui: ['pontos'],
      txt: {
        desc: 'Por baixo das dunas, a areia que não virou vidro forma grutas de teto transparente, e o sol do deserto entra filtrado, verde e trêmulo, como luz debaixo d’água. Os escaravelhos de vidro fazem ninho aqui, e o chão é coberto das cascas que eles largam, finas e afiadas. Dizem que o labirinto de cima tem raízes aqui embaixo.',
        clima: ['Uma casca de escaravelho estala debaixo da bota.', 'A luz verde treme quando uma nuvem passa lá em cima.'],
        sentidos: { luz: 'verde e trêmula, coada pelo vidro do teto' }
      },
      pontos: [
        { id: 'masmorra', t: 'Explorar: O Labirinto de Reflexos', acao: 'masmorra', desc: 'Masmorra · nível 6+ · 7 salas', k: 'mas' },
        { id: 'ninho', t: 'Procurar um ninho de escaravelhos de vidro', teste: { per: 'sobrevivencia', cd: 13 }, ok: { txt: 'Um ninho abandonado, com bolas de vidro do tamanho de um ovo que os escaravelhos empurravam. Dentro de uma, fechada, há uma lembrança pequena: alguém rindo. Os vidreiros pagam bem por elas.', fx: [{ ouro: 10 }] }, falha: { txt: 'O ninho não está abandonado.', fx: [{ dano: '1d6', t: 'cort' }] } },
        { id: 'teto', t: 'Olhar para cima, pelo teto transparente', txt: 'Lá em cima, através do vidro, passam pés: os seus reflexos, andando pelo labirinto sem vocês.' }
      ],
      luz: 'penumbra', perigo: 2, musica: 'masmorra'
    },

    /* ==================================================================
       OS TÚMULOS DE SAL
       ================================================================== */
    'lug:tumulos_sal': {
      txt: {
        desc: 'Os Túmulos de Sal são pirâmides de blocos brancos, lisas como gelo, que brilham tanto ao meio-dia que os salineiros de guarda trabalham de olhos fechados. Aqui estão os reis de antes de Oth-Ammon, salgados com os nomes gravados por dentro, e os nomes foram raspados a cinzel, mas não da tumba. Diante de cada pirâmide há uma estela, e em todas, ao lado da cartela de Henut, há outra, raspada.',
        clima: ['O sal estala ao sol, como gelo de rio.', 'Um salineiro cego de guarda cumprimenta você pela respiração.', 'Uma rajada traz areia que risca as pirâmides com um som de giz.'],
        sentidos: { cheiro: 'sal, resina antiga e o frio que sai das portas', som: 'o estalo do sal e um silêncio que pesa', luz: 'branco que cega; de olhos semicerrados, tudo vira contorno' },
        gente: 'Salineiros cegos de Tamar, que guardam as tumbas sem saber o nome de ninguém lá dentro, ladrões de tumba que fingem ser peregrinos, e um ou outro escriba do Arquivo conferindo se os nomes continuam raspados.'
      },
      pontos: [
        { id: 'estela', t: 'Ler a estela diante da maior pirâmide', desc: 'A estela é de sal escuro, gasto pela areia. Os sinais da cartela de Henut ainda se leem: o trono pequeno, as asas. Do lado, outra cartela foi raspada a cinzel.', teste: { per: 'historia', cd: 14 }, ok: { txt: 'Da cartela raspada sobrou só o fim: o sinal que nas escritas antigas quer dizer deusa, e uma pequena porta aberta. Sempre ao lado de Henut, nunca no meio. Alguém apagou com muito cuidado, e deixou a porta.', fx: [{ flag: 'amb_tum_cartela' }, { xp: 30 }] }, falha: { txt: 'O sal brilha, os sinais dançam, e você só reconhece o trono pequeno de Henut. O resto é branco.' } },
        { id: 'salineiro', t: 'Pagar ao salineiro de guarda para entrar', fx: [{ ouro: -2 }], txt: 'Ele não pergunta o que você vai fazer. Diz só: "Não lambam as paredes, não roubem as moedas que ninguém reconhece, e não respondam se alguém lá dentro perguntar o nome de vocês." E volta a guardar o nada com muita atenção.' },
        { id: 'texto', t: 'Ler os textos das paredes na boca da tumba, contra a luz', teste: { per: 'religiao', cd: 16 }, ok: { txt: 'As letras raspadas ainda aparecem contra o sol, como marca d’água. É uma oração do Livro do Caminho, mais velha que a dos escribas. Termina assim: "e o sol sai da boca do seu pai". Os escribas dizem que é erro de cópia.', fx: [{ xp: 40 }] }, falha: { txt: 'Contra a luz, só sal e reflexo. Um salineiro ri baixinho: "Os que leem ficam. Os que não leem vão embora. É melhor."' } }
      ]
    },
    'lug:tumulos_sal/ceu': {
      n: 'O Céu Sobre o Sal', variante: 'mitico', chamada: 'Olhar o céu sobre as pirâmides',
      substitui: ['pontos'],
      txt: {
        desc: 'À noite as pirâmides de sal devolvem a luz das estrelas, e a necrópole fica acesa como um campo de lamparinas brancas. Os salineiros dizem que nessas noites o sopro dos reis sai das tumbas, um pássaro de rosto humano para cada rei, e voa em volta das pontas até o sol nascer.',
        clima: ['Uma sombra de asas passa diante de uma estrela e some.', 'O sal da pirâmide brilha mais forte de um lado, como se alguém soprasse por dentro.']
      },
      pontos: [
        { id: 'sopro', t: 'Esperar acordado pelos pássaros de rosto humano', teste: { per: 'percepcao', cd: 15 }, ok: { txt: 'Lá pela meia-noite, uma ave do tamanho de uma coruja pousa na ponta da pirâmide maior. Tem o rosto de uma mulher magra, de diadema fino, e olha para você com interesse. Depois voa para dentro do sal, como quem entra em casa.', fx: [{ xp: 35 }] }, falha: { txt: 'Você dorme. De manhã há penas brancas na areia em volta de você, em círculo.' } },
        { id: 'moeda', t: 'Deixar uma moeda na base da pirâmide, para os reis', fx: [{ ouro: -1 }], txt: 'De manhã a sua moeda sumiu, e no lugar há outra, pesada, de um metal que nenhum cambista reconhece, com o rosto de uma rainha que não tem nome. Os salineiros dizem que Ankaret ainda paga as contas dela.' }
      ],
      luz: 'dia', perigo: 0, musica: 'ceu'
    },
    'lug:tumulos_sal/subsolo': {
      n: 'Os Corredores de Sal', variante: 'catacumba', chamada: 'Descer pela escadaria de sal',
      substitui: ['pontos', 'encontros'],
      txt: {
        desc: 'A escadaria desce em espiral por dentro do sal, e cada degrau suga a umidade da boca, dos olhos e da pele. Os corredores sobem e descem sem razão, as paredes estão cobertas de nomes raspados que voltam a aparecer contra a tocha, e em nichos estreitos dormem os servos dos reis, salgados de pé. Nos degraus há pegadas antigas de sandália, todas descendo.',
        clima: ['Um nome raspado aparece na parede quando a tocha passa e some quando ela se afasta.', 'Um servo salgado num nicho parece ter mudado de posição.', 'A boca seca tanto que dói engolir.'],
        sentidos: { cheiro: 'sal e resina doce', som: 'o sal estalando com o calor da tocha', luz: 'a tocha, devolvida em mil cristais' }
      },
      pontos: [
        { id: 'masmorra', t: 'Explorar: A Necrópole de Sal', acao: 'masmorra', desc: 'Masmorra · nível 7+ · 8 salas', k: 'mas' },
        { id: 'nomes', t: 'Ler os nomes raspados contra a tocha', teste: { per: 'historia', cd: 14 }, ok: { txt: 'Um por um, os nomes dos reis de sal aparecem e somem. Você memoriza três. Na boca, eles pesam como pedra morna, e por dias você tem vontade de dizê-los em voz alta, numa praça.', fx: [{ flag: 'amb_tum_nomes' }, { xp: 30 }] }, falha: { txt: 'A tocha tremula, e os nomes escorrem antes que você os leia, como água em vidro.' } },
        { id: 'sarcofago', t: 'Procurar o sarcófago do rei raspado', teste: { per: 'investigacao', cd: 13 }, ok: { txt: 'No fim de um corredor que desce mais que os outros, um sarcófago de sal com o rosto deixado e o nome arrancado a faca. Atrás dele o sal é mais escuro, e de uma fresta sobe um ar quente que cheira a pão e a resina. Há um caminho para baixo, e agora vocês sabem onde.', fx: [{ flag: 'amb_natrao_portas' }, { xp: 25 }] }, falha: { txt: 'Os corredores sobem e descem sem razão, e todos os sarcófagos parecem o mesmo. A tocha encurta, e vocês voltam pelo caminho das pegadas.' } },
        { id: 'sarcofago_ver', t: 'Olhar de novo o sarcófago raspado', se: { flag: 'amb_natrao_portas' }, txt: 'No fim de um corredor que desce mais que os outros há um sarcófago de sal em forma de corpo, com o rosto deixado e o nome arrancado a faca. Atrás dele, o sal é mais escuro, e dali vem um ar quente que cheira a pão e a resina. Alguém, lá embaixo, está cozinhando.' },
        { id: 'servo', t: 'Enfrentar os servos salgados que acordam nos nichos', uma: 1, txt: 'O estalo vem de todos os nichos ao mesmo tempo. Os servos dos reis saem de pé, de olhos de cristal, e erguem as mãos secas para os seus nomes.', luta: { inim: [['mumia', 2], ['s_estatua_sal', 2]], ok: { txt: 'Os servos caem em pó de sal. Entre os restos, moedas que nenhum cambista reconhece e um amuleto de vidro em forma de olho fechado.', fx: [{ ouro: 18 }, { xp: 70 }] } } }
      ],
      encontros: ENC_SAL,
      luz: 'trevas', perigo: 2, musica: 'masmorra'
    },

    /* ==================================================================
       O CARAVANÇARÁ DAS TRÊS LUAS
       ================================================================== */
    'lug:m2_caravancara': {
      txt: {
        desc: 'O Caravançará das Três Luas é um quadrado de muros de barro com uma porta só, alta o bastante para um camelo carregado, e é por ela que o norte entra no deserto. Dentro, um pátio com poço, cocheiras e arcadas de sombra, e o cheiro de esterco, cardamomo e couro quente. Na porta, debaixo de um toldo, um escrivão do Império não pede ouro: pede três lembranças de cada viajante, para conferir na saída.',
        clima: ['Um camelo protesta na cocheira como velho acordado.', 'Uma carroça de prata entra com dois guardas sentados em cima da carga.', 'Alguém dita ao escrivão uma lembrança tão boa que a fila inteira escuta.'],
        sentidos: { cheiro: 'esterco, cardamomo, couro quente e pão no forno do pátio', som: 'sinos de camelo, línguas do norte e o raspar da pena do escrivão', luz: 'sombra de arcada e sol duro no pátio' },
        gente: 'Caravaneiros do norte, mercadores de prata de Azhar, guardas de comboio, um ferreiro de ferraduras e o escrivão da porta, magro, de turbante cinza e unhas limpas.'
      },
      historia: {
        fundacao: 'O caravançará foi erguido por três irmãs caravaneiras que chegaram juntas do norte, cada uma numa lua diferente, e acharam água aqui. Cada uma deu o nome a um dos três arcos do pátio, e as três luas pintadas nos arcos ainda são retocadas todo ano.',
        ferida: 'Desde a Era do Catálogo a porta tem escrivão, e os caravaneiros do norte, que não pagam Tributo nas terras deles, deixam aqui as primeiras lembranças. Muitos voltam para casa sem saber direito o que deixaram.',
        agora: 'As carroças de prata das Minas sobem por aqui, e com elas vêm os homens magros que esqueceram de ter descido, sentados em fila atrás da carga. O caravançará dá a eles pão e um canto na cocheira, e não pergunta nada.',
        segredo: 'Os caravaneiros espertos ditam ao escrivão lembranças falsas, decoradas antes, e há no pátio uma velha que vende lembranças falsas boas para a porta, de três em três, garantidas. O escrivão sabe, e anota assim mesmo.',
        quem: [
          { n: 'Lubna das Três Luas', papel: 'dona do caravançará, neta das irmãs', quer: 'que a porta continue aberta, com escrivão ou sem', teme: 'que o Império mande fechar o norte' },
          { n: 'Vó Ghada', papel: 'vendedora de lembranças falsas para a porta', quer: 'juntar o bastante para não pagar a própria década', teme: 'esquecer quais lembranças dela são verdadeiras' },
          { n: 'Kaspar Lenhadura', papel: 'caravaneiro do norte, de Ferro, que passa duas vezes por ano', quer: 'voltar para casa lembrando da mulher', teme: 'que o escrivão um dia peça justamente essa' }
        ]
      },
      pontos: [
        { id: 'escrivao', t: 'Ditar três lembranças ao escrivão da porta', desc: 'O escrivão molha a pena de vidro e espera, sem levantar os olhos. Três lembranças, ditas em voz alta, com data e hora, para conferir na saída.', teste: { per: 'enganacao', cd: 14 }, ok: { txt: 'Você dita três lembranças pequenas, de qualquer um, e ele anota sem desconfiar. Na saída vai conferir as três, e você vai lembrar de todas, porque nenhuma é sua.' }, falha: { txt: 'Ele para a pena no meio da segunda. "Essa não é sua." E anota uma que é: a que você tentou esconder. Você não sabe se ele a leva, ou só a escreve.', fx: [{ rep: 'memoria', v: -1 }] } },
        { id: 'ghada', t: 'Comprar lembranças falsas da Vó Ghada', fx: [{ ouro: -2 }], txt: 'Três por duas peças: "o cheiro da casa da avó, chuva no telhado, a primeira faca que se ganhou". Ela faz você repetir até sair natural, como um ator. "Diga devagar. Lembrança de verdade a gente diz devagar."' },
        { id: 'mineiros', t: 'Levar pão aos mineiros sentados em fila na cocheira', txt: 'Eles comem devagar, olhando o pão como coisa nova. Um deles pergunta se você sabe o nome dele. Você não sabe. Ele diz que tudo bem, que também não, e divide o pão com você.' }
      ]
    },
    'lug:m2_caravancara/interior': {
      n: 'As Três Luas', variante: 'taverna', chamada: 'Entrar na taverna das Três Luas',
      substitui: ['pontos'],
      txt: {
        desc: 'A taverna ocupa as arcadas do fundo, com almofadas no chão, braseiros de esterco seco e um forno de barro onde o pão sai o dia inteiro. Aqui se fala todas as línguas do norte e do deserto, e as regras são duas: ninguém pergunta o que o outro carrega, e ninguém dita lembrança dentro da taverna, nem de brincadeira.',
        clima: ['Um caravaneiro de Ferro canta uma canção de marcha e erra o ritmo de propósito.', 'O forno abre, e o pátio inteiro vira a cabeça para o cheiro.'],
        sentidos: { cheiro: 'pão, cardamomo e fumaça de esterco', som: 'muitas línguas, dados de osso e risos', luz: 'braseiros e a lua pintada no arco' },
        gente: 'Caravaneiros, guardas de comboio, mercadores de prata, e a dona, que conhece cada um pelo nome do camelo.'
      },
      pontos: [
        { id: 'pao', t: 'Comer o pão quente do forno do pátio', fx: [{ cura: '1d6' }], txt: 'Pão chato com cominho e manteiga de cabra, tão quente que queima os dedos. A dona diz que a receita é das irmãs, e que é a única coisa no deserto que nenhum escrivão consegue levar.' },
        { id: 'dados', t: 'Jogar dados de osso com os guardas de comboio', teste: { atr: 'sab', cd: 13 }, ok: { txt: 'Você ganha duas rodadas e perde uma de propósito, que é como se faz aqui para continuar convidado. Os guardas contam histórias da estrada do norte, e uma delas é sobre um mosteiro onde ninguém come.', fx: [{ ouro: 6 }] }, falha: { txt: 'Os dados de osso gostam mais deles. Você perde, paga, e eles pagam a sua cerveja por pena.', fx: [{ ouro: -3 }] } },
        { id: 'rumores', t: 'Ouvir as notícias das estradas', acao: 'rumores' },
        { id: 'dormir', t: 'Alugar um canto debaixo das arcadas', acao: 'estalagem' }
      ],
      luz: 'penumbra', perigo: 0, musica: 'taverna'
    },
    'lug:m2_caravancara/alto': {
      n: 'O Muro das Três Luas', variante: 'muralha', chamada: 'Subir ao muro do caravançará',
      substitui: ['pontos'],
      txt: {
        desc: 'O muro é largo o bastante para andar, e em cima dele os guardas do caravançará fazem a ronda com lanças e um tambor. Para o norte, a estrada sobe para o Planalto e some na pedra; para o sul, desce para o deserto branco, e no horizonte, de dia, pisca um farol de espelho.',
        clima: ['O tambor marca a troca da ronda.', 'Uma caravana aparece no norte como uma linha de formigas.']
      },
      pontos: [
        { id: 'ronda', t: 'Fazer a ronda com os guardas do muro', teste: { per: 'percepcao', cd: 13 }, ok: { txt: 'No fim da tarde você vê, na estrada do sul, dois cavaleiros parados olhando o caravançará há muito tempo. O guarda diz que são espiões da Corrente de Vidro, contando quantos homens magros sobem com a prata.', fx: [{ xp: 25 }] }, falha: { txt: 'Uma ronda longa, quente e sem nada. O guarda diz que é assim que ele gosta.' } },
        { id: 'farol', t: 'Contar os piscares do farol do sul', txt: 'Três curtos, um longo. Um guarda velho diz que esse é o sinal de "chamado ao Palácio", e que ele já o viu piscar para ele, uma vez, e não foi. Ri. Diz que esqueceu o caminho.' }
      ],
      luz: 'dia', perigo: 0, musica: 'alto'
    },
    'lug:m2_caravancara/subsolo': {
      n: 'A Cisterna do Pátio', variante: 'cisterna', chamada: 'Descer à cisterna do caravançará',
      substitui: ['pontos', 'encontros'],
      txt: {
        desc: 'Debaixo do pátio há uma cisterna de abóbada baixa, com colunas grossas e água até a canela, que as irmãs mandaram cavar antes do primeiro muro. Nas colunas, os caravaneiros de três séculos riscaram nomes, datas e desenhos de camelo, e ali ninguém nunca raspou nada.',
        clima: ['Uma gata atravessa a água pelas pedras sem molhar a pata.', 'Um nome riscado na coluna tem uma data de trezentos anos.']
      },
      pontos: [
        { id: 'nomes', t: 'Ler os nomes riscados nas colunas', txt: 'Nomes do norte, nomes do deserto, e um, bem fundo, de Qal-Vitra: "Baruc, vidreiro, a caminho de casa com o presente da filha". A data é de dez dias antes do fogo. Ao lado, alguém riscou depois, com outra mão: "lembramos".' },
        { id: 'riscar', t: 'Riscar o próprio nome numa coluna', uma: 1, fx: [{ flag: 'amb_carav_nome' }], txt: 'Você risca com a ponta da faca, entre um camelo torto e o nome de uma mulher do norte. Aqui embaixo, onde nenhum escrivão desce, o seu nome vai ficar.' }
      ],
      encontros: [{ p: 1, g: [['srd_serpente_venenosa', 1]] }],
      luz: 'trevas', perigo: 1, musica: 'subsolo'
    },
    'lug:m2_caravancara/ceu': {
      n: 'O Céu das Três Luas', variante: 'aereo', chamada: 'Olhar o céu do pátio',
      substitui: ['pontos'],
      txt: {
        desc: 'Os caravaneiros contam que, na noite em que as irmãs chegaram, havia três luas no céu, e que uma vez a cada geração as três aparecem de novo, para quem olha do pátio. Ninguém de hoje viu. Todo mundo olha.',
        clima: ['Uma lua só, magra, sobre o muro.', 'Um caravaneiro do norte aponta uma estrela e diz o nome dela na língua dele.']
      },
      pontos: [
        { id: 'luas', t: 'Esperar pelas três luas com os caravaneiros', teste: { per: 'religiao', cd: 16 }, ok: { txt: 'Lá pela madrugada, a lua se reflete no poço e na bacia do forno ao mesmo tempo, e por um instante, de onde você está, há três. Os caravaneiros não veem. Você decide não contar.', fx: [{ cond: 'inspirado' }] }, falha: { txt: 'Uma lua só, a noite inteira. Os caravaneiros dizem que é sempre assim, e que a graça é esperar.' } },
        { id: 'norte', t: 'Aprender o nome de uma estrela na língua do norte', txt: 'Kaspar diz que a estrela que não se mexe, lá no norte, se chama o Prego, porque segura o céu de Ferro no lugar. Os sahrinos a chamam de olho de Sahr. "Todo mundo pendura o céu num prego", diz ele, rindo.' }
      ],
      luz: 'dia', perigo: 0, musica: 'ceu'
    },

    /* ==================================================================
       AS MINAS DE PRATA DE AZHAR
       ================================================================== */
    'lug:m2_minas_prata': {
      txt: {
        desc: 'As Minas de Azhar começam numa fenda de rocha escura no meio das dunas, com um guindaste de madeira, uma roda de burros e um barracão de capatazes. Não há tocha na entrada: os mineiros descem no escuro, de mãos dadas, contando os degraus em voz baixa, porque prata polida à luz de vela mostra coisas. Cada um tem um cordão amarrado no pulso, para lembrar por ele.',
        clima: ['A roda de burros range, e o cesto de prata sobe da fenda.', 'Uma fila de mineiros desce de mãos dadas, contando em voz baixa.', 'Na fila dos que sobraram, sentada ao lado do barracão, ninguém conta nada.'],
        sentidos: { cheiro: 'rocha molhada, suor e um metálico que fica na língua', som: 'a contagem dos degraus subindo da fenda como reza', luz: 'sol de fora e um escuro de dentro que não se acende' },
        gente: 'Mineiros de Azhar de cordão no pulso, capatazes com cordas de nós, burros, e os homens magros que sobem sem lembrar de ter descido.'
      },
      pontos: [
        { id: 'cordao', t: 'Pedir a um mineiro que explique o cordão do pulso', txt: '"Três nós", ele mostra. "Nome, casa, quem espera. Se eu subir sem lembrar, a minha mulher desfaz um nó por dia e me conta o que era. No terceiro, eu sou eu de novo. Às vezes." O cordão dele tem nós refeitos muitas vezes.' },
        { id: 'fila', t: 'Sentar com a fila dos que sobraram', teste: { per: 'medicina', cd: 13 }, ok: { txt: 'São homens de unhas gastas até a carne, olhando o sol como coisa nova. Você trata as mãos de dois, e um deles, de repente, diz uma palavra: "Ilim". Depois esquece de novo. Mas disse.', fx: [{ rep: 'povo', v: 1 }, { xp: 20 }] }, falha: { txt: 'Eles agradecem com educação e não deixam você mexer nas mãos. Uma dor que não lembram de ter, mas não querem perder.' } },
        { id: 'veio', t: 'Encostar o dedo numa lasca de prata do cesto', teste: { sv: 'sab', cd: 14 }, ok: { txt: 'Por um instante, você vê uma lembrança que não é sua: uma cozinha, uma mulher de costas, uma panela no fogo. Depois só prata morna. O capataz diz que é assim: a prata daqui guarda o que os espelhos vão levar.', fx: [{ xp: 25 }] }, falha: { txt: 'A lembrança entra e não sai. Você passa o dia chamando alguém por um nome que não conhece.', fx: [{ cond: 'esquecido' }] } }
      ]
    },
    'lug:m2_minas_prata/subsolo': {
      n: 'As Galerias Escuras', variante: 'mina', chamada: 'Descer à mina de mãos dadas',
      substitui: ['pontos', 'encontros'],
      txt: {
        desc: 'Lá embaixo não há luz nenhuma, e não é descuido: os veios de prata nas paredes, se acesos, mostram lembranças, e quem olha esquece de subir. As galerias são estreitas e quentes, e os mineiros trabalham pelo tato, cantando para saber onde o outro está. Há galerias velhas onde não se canta mais, e de onde, às vezes, sobe alguém.',
        clima: ['Uma canção de mineiro passa por uma galeria ao lado e se afasta.', 'Uma mão no escuro toca o seu ombro e some.', 'A parede, sob os dedos, é lisa e morna como pele.'],
        sentidos: { cheiro: 'rocha quente e prata', som: 'cantos de trabalho, picaretas e, nas galerias velhas, um silêncio que respira', luz: 'nenhuma; e a que se acende é perigosa' }
      },
      pontos: [
        { id: 'masmorra', t: 'Explorar: As Galerias de Prata', acao: 'masmorra', desc: 'Masmorra · nível 6+ · 7 salas', k: 'mas' },
        { id: 'cordao', t: 'Amarrar um cordão no pulso antes de seguir fundo', uma: 1, fx: [{ flag: 'amb_minas_cordao' }], txt: 'Uma mineira amarra no seu pulso três nós e repete com você o que cada um quer dizer. Depois aponta, no escuro, a galeria velha onde ninguém canta. "Lá embaixo os mineiros esquecem de ter descido. Com o cordão, você esquece menos." O cordão aperta, como lembrete.' },
        { id: 'acender', t: 'Acender a tocha diante de um veio de prata', teste: { sv: 'sab', cd: 15 }, ok: { txt: 'O veio acende como um espelho comprido, e nele passam lembranças de mil pessoas, rápidas, uma por cima da outra: casamentos, febres, estradas. Você apaga antes de se perder, com o coração disparado, e com uma moeda de prata solta na mão.', fx: [{ ouro: 15 }, { xp: 30 }] }, falha: { txt: 'Você olha uma lembrança e outra e mais outra, e quando volta a si está sentado no chão, sem saber há quanto tempo, e uma mineira o puxa pelo cordão do pulso.', fx: [{ cond: 'esquecido' }, { dias: 1 }] } },
        { id: 'esquecidos', t: 'Seguir os passos que sobem da galeria velha', txt: 'Passos lentos, descalços, de quem não sabe para onde vai. São três homens de olhos abertos no escuro, magros, que sobem sem pressa. Um deles cheira a pão quente e a resina, um cheiro que não existe numa mina. Ele vem de mais fundo que a mina.' }
      ],
      encontros: [{ p: 2, g: [['l_mineiro_esquecido', 3]] }, { p: 1, g: [['reflexo', 2]] }, { p: 1, g: [['escaravelho', 4]] }, { p: 1, g: [['srd_elemental_terra', 1]], nv: [6, 10] }],
      luz: 'trevas', perigo: 2, musica: 'masmorra'
    },
    'lug:m2_minas_prata/ceu': {
      n: 'O Céu do Planalto', variante: 'aereo', chamada: 'Olhar o céu sobre a boca da mina',
      substitui: ['pontos'],
      txt: {
        desc: 'No Planalto o céu é mais alto e mais frio que no deserto, e à noite as estrelas são tão nítidas que os mineiros dizem que dá para ver a prata delas. Os que sobem da mina sem lembrar passam a noite olhando para cima, sentados na fila, e às vezes um deles aponta e diz um nome, e chora.',
        clima: ['O vento do Planalto assobia na fenda da mina.', 'Uma estrela cai devagar sobre as dunas do sul.']
      },
      pontos: [
        { id: 'apontar', t: 'Sentar com um dos que sobraram e olhar para onde ele aponta', txt: 'Ele aponta uma estrela vermelha, baixa no horizonte. "Lá", diz. "Eu morava lá." É a direção do Cinzal. Ele não diz mais nada, e você não sabe se é lembrança ou estrela.' },
        { id: 'frio', t: 'Passar a noite ao relento no Planalto', teste: { sv: 'con', cd: 12 }, ok: { txt: 'O frio é limpo e acorda a cabeça. De manhã, você lembra com clareza de um sonho em que descia uma escada de prata sem fim.' }, falha: { txt: 'O frio do Planalto entra nos ossos, e a manhã demora.', fx: [{ dano: '1d4', t: 'frio' }] } }
      ],
      luz: 'dia', perigo: 0, musica: 'ceu'
    },

    /* ==================================================================
       A TORRE DOS COPISTAS
       ================================================================== */
    'lug:m2_copistas': {
      txt: {
        desc: 'De fora, a Torre dos Copistas é uma ruína de barro cozido, com as janelas emparedadas e a areia subindo até a metade da porta. Mas a areia da porta foi varrida há pouco, e no chão há pegadas de sandália, muitas, pequenas e arrastadas, de gente velha. É o crime mais grave de Sahrim, e o mais antigo, e está ali, a meio dia da estrada, fingindo de morto.',
        clima: ['Um fio de fumaça de lamparina sai de uma fresta do alto.', 'Uma velha chega pela duna com um pão embrulhado e entra sem bater.', 'O vento empurra a areia de volta para a porta, e alguém de dentro varre de novo.'],
        sentidos: { cheiro: 'sebo de lamparina, tinta de fuligem e papel', som: 'um murmúrio de vozes ditando, por trás do barro', luz: 'sol na ruína; dentro, escuro de quem não quer ser visto' },
        gente: 'Velhos copistas que copiam à mão, em segredo, as lembranças que as pessoas contam antes de pagar o Tributo, e as pessoas que vêm, de véu, contar.'
      },
      pontos: [
        { id: 'pegadas', t: 'Seguir as pegadas até a porta', txt: 'As pegadas vão e voltam, todas devagar. Na soleira, alguém deixou uma tigela de água e um pano, para quem chega lavar o pó dos pés antes de entrar. Um velho de dentro diz, sem abrir a porta toda: "Veio ditar ou veio prender?"' },
        { id: 'vigiar', t: 'Vigiar a estrada para ver se alguém seguiu vocês', teste: { per: 'percepcao', cd: 14 }, ok: { txt: 'Ninguém na estrada. Mas, no alto de uma duna, a luz de um espelho de bolso pisca uma vez, longe, e para. Pode ser um caravaneiro. Pode ser um Medidor. Você avisa os velhos, e eles agradecem como quem já sabia.', fx: [{ flag: 'amb_cop_vigia' }] }, falha: { txt: 'Só areia e sol. Você não vê nada, e fica com a sensação de que alguém viu você.' } },
        { id: 'ditar', t: 'Ditar uma lembrança sua para um copista guardar', txt: 'Você escolhe uma e conta devagar. O copista escreve sem interromper, e no fim lê em voz alta, para conferir. É estranho ouvir a sua vida na voz de outro. Ele dobra o papel, escreve o seu nome por fora e guarda numa caixa de barro. "Se um dia o espelho levar, volte aqui."' }
      ]
    },
    'lug:m2_copistas/interior': {
      n: 'A Sala das Mesas Compridas', variante: 'biblioteca', chamada: 'Entrar na torre dos que escrevem',
      substitui: ['pontos'],
      acesso: { teste: { per: 'persuasao', cd: 13 }, fechado: 'A porta abre só um palmo, e um olho velho examina vocês de cima a baixo. Aqui só entra quem vem ditar, ou quem os velhos acham que não vai voltar com a Guarda.' },
      txt: {
        desc: 'À luz de lamparinas de sebo, vinte velhos escrevem sem parar em mesas compridas, e ao lado de cada mesa há um banquinho onde alguém fala baixinho enquanto o velho escreve. Uma mulher descreve o rosto do marido. Um homem conta o caminho da casa onde nasceu. Amanhã eles pagam o Tributo; hoje deixam a lembrança aqui, no papel, antes que o frasco a leve.',
        clima: ['Uma pena arranha o papel, e outra, e outra, como chuva fina.', 'Uma velha copista para, sopra a tinta e recomeça.', 'Alguém no banquinho chora, e o copista escreve o choro também.'],
        sentidos: { cheiro: 'sebo, tinta de fuligem e o pó das caixas de barro', som: 'vozes baixas ditando e penas escrevendo', luz: 'lamparinas e nenhuma janela' },
        gente: 'Os copistas, todos velhos, que roubam do Tributo há quatrocentos anos e nunca foram achados, porque quem vem aqui paga no dia seguinte e esquece o caminho.'
      },
      pontos: [
        { id: 'caixas', t: 'Perguntar onde as cópias são guardadas', txt: 'A mais velha aponta, com a pena, as caixas de barro empilhadas até o teto. "Quatrocentos anos." Cada caixa tem o nome de uma aldeia, e algumas aldeias não existem mais. "Elas existem aqui", diz. "Por enquanto."' },
        { id: 'copiar', t: 'Ajudar a copiar a lembrança de alguém', teste: { per: 'historia', cd: 13 }, ok: { txt: 'Um homem de véu dita o caminho de casa: a fonte, a figueira, a terceira porta. Você escreve sem errar uma vírgula e lê de volta. Ele chora, e agradece, e amanhã não vai lembrar de você. O papel vai.', fx: [{ xp: 30 }, { rep: 'povo', v: 1 }] }, falha: { txt: 'A sua letra é rápida demais, e uma velha toma a pena com delicadeza. "Devagar. Quem escreve lembrança escreve como quem segura passarinho."' } },
        { id: 'jamila', t: 'Conversar com a copista moça de mangas bordadas', se: JAMILA_AQUI, txt: 'É a mais nova da torre, de mangas bordadas de nomes alheios até o cotovelo. Fala rápido, cita versos do Caminho e faz careta de Ubbet quando fala dos escribas, que chama de "três vias". Quer copiar o Livro do Caminho inteiro e devolver a cada Vazio do oásis o próprio nome. Pergunta de onde você é, e anota.' },
        { id: 'jamila_oasis', t: 'Perguntar pela copista moça de mangas bordadas', se: [{ flag: 'mr_jamila_salvo' }, { semFlag: 'mr_jamila_morto' }], txt: 'A mais velha da torre aponta com a pena para o lado do oásis. "Mora lá agora, entre os Vazios", diz. "Vamos toda lua dizer o nome dela, e ela anota o próprio nome como se fosse de outra pessoa. A letra é a mesma." E volta a copiar, um pouco mais devagar.' },
        { id: 'jamila_banco', t: 'Olhar o banquinho na ponta da mesa comprida', se: { flag: 'mr_jamila_morto' }, txt: 'Na ponta da mesa comprida, o banquinho da copista mais nova continua no lugar, com um carretel de linha em cima. Ninguém senta nele. Os velhos copiam desse lado um pouco mais devagar, e de vez em quando um deles para e lê em voz alta um nome da caixa dela.' },
        { id: 'descanso', t: 'Descansar num canto, ouvindo as penas', descanso: 'curto' }
      ],
      luz: 'penumbra', perigo: 0, musica: 'templo'
    },
    'lug:m2_copistas/alto': {
      n: 'O Alto Emparedado', variante: 'torre', chamada: 'Subir ao alto da torre',
      substitui: ['pontos'],
      txt: {
        desc: 'No alto da torre, as janelas foram emparedadas com tijolo cru, todas menos uma fresta virada para a estrada, onde um velho passa o dia de vigia com um espelho de bolso coberto de pano. O chão é de esteiras gastas, e há um banco de onde se vê, longe, a costa e os faróis piscando.',
        clima: ['O vigia descobre o espelho, pisca uma vez para a costa e cobre de novo.', 'Uma andorinha entra pela fresta e não acha saída.']
      },
      pontos: [
        { id: 'espelho', t: 'Perguntar ao vigia para quem ele pisca', txt: '"Para o farol. O faroleiro não lembra de mensagem nenhuma, então é o melhor carteiro do mundo." Ele ri. "Uma luz, tudo bem. Duas, gente vindo. Três, fujam." Nunca piscou três.' },
        { id: 'andorinha', t: 'Ajudar a andorinha a sair pela fresta', teste: { per: 'adestrar', cd: 12 }, ok: { txt: 'Você a pega com as duas mãos e a solta pela fresta. Ela vai. O vigia diz que é bom sinal, e que os copistas têm muito pouco sinal bom.', fx: [{ cond: 'abencoado' }] }, falha: { txt: 'Ela se debate, foge, e acaba saindo sozinha, sem agradecer.' } }
      ],
      luz: 'dia', perigo: 0, musica: 'alto'
    },
    'lug:m2_copistas/subsolo': {
      n: 'O Porão das Caixas de Barro', variante: 'porao', chamada: 'Descer ao porão da torre',
      substitui: ['pontos', 'encontros'],
      txt: {
        desc: 'O porão da torre é mais largo que a torre, cavado na duna durante quatro séculos, e está cheio de caixas de barro lacradas com cera, empilhadas em corredores que se perdem no escuro. Cada caixa é uma aldeia, e cada papel dentro dela é uma lembrança que o Tributo levou e que, aqui, não foi levada.',
        clima: ['O barro das caixas estala com a mudança do frio.', 'Um rato passa entre as caixas, e os velhos lá em cima param de escrever até ele sumir.']
      },
      pontos: [
        { id: 'aldeia', t: 'Procurar a caixa de uma aldeia apagada dos mapas', teste: { per: 'investigacao', cd: 14 }, ok: { txt: 'Uma caixa com o nome raspado e refeito a carvão. Dentro, papéis de gente que morava numa vila que o Arquivo diz nunca ter existido. Você lê um: uma festa de colheita, uma briga por causa de um bode. Existiu.', fx: [{ xp: 30 }, { flag: 'amb_cop_aldeia' }] }, falha: { txt: 'Corredores e corredores de barro, e nenhum nome que você conheça. Os velhos lá em cima chamam para a sopa.' } },
        { id: 'ratos', t: 'Caçar os ratos que roem as caixas', uma: 1, txt: 'São muitos e grandes, e já roeram a cera de três caixas. Os velhos pedem, por favor, que vocês façam o que eles não conseguem.', luta: { inim: [['srd_rato_gigante', 6]], ok: { txt: 'O porão fica quieto. A copista mais velha desce, conta as caixas, e beija a mão de cada um de vocês, uma por uma, sem dizer nada.', fx: [{ xp: 30 }, { rep: 'povo', v: 1 }] } } }
      ],
      encontros: [{ p: 2, g: [['srd_rato_gigante', 4]] }],
      luz: 'trevas', perigo: 1, musica: 'subsolo'
    },
    'lug:m2_copistas/ceu': {
      n: 'O Céu dos Que Lembram', variante: 'aereo', chamada: 'Olhar o céu da porta da torre',
      substitui: ['pontos'],
      txt: {
        desc: 'Os copistas saem à porta só de noite, para descansar os olhos, e olham o céu como se lessem: devagar, de uma ponta a outra. Dizem que as estrelas são as lembranças que ninguém conseguiu levar, e que por isso há mais delas a cada ano.',
        clima: ['Um velho copista lê o céu mexendo os lábios.', 'A areia esfria, e o barro da torre estala.']
      },
      pontos: [
        { id: 'ler', t: 'Ler o céu com um velho copista', txt: 'Ele aponta uma constelação torta e diz que é a Viúva procurando os pedaços. Depois aponta um vazio entre as estrelas, ao lado dela, e diz que ali havia outra, que o Arquivo mandou não ver. "A gente não vê", diz. "A gente só copia o lugar."' },
        { id: 'contar', t: 'Contar quantas estrelas novas há perto da Viúva', teste: { per: 'percepcao', cd: 14 }, ok: { txt: 'Você conta cinco pequenas, em fila, que o velho jura não estarem lá na juventude dele. "Cinco", ele repete. "Sempre cinco."', fx: [{ xp: 20 }] }, falha: { txt: 'Você conta errado duas vezes, e o velho ri, e conta para você, devagar, como para uma aprendiz.' } }
      ],
      luz: 'dia', perigo: 0, musica: 'ceu'
    },

    /* ==================================================================
       O FAROL DE ESPELHO
       ================================================================== */
    'lug:m2_farol_espelho': {
      txt: {
        desc: 'O Farol de Espelho fica numa ponta de rocha branca sobre um mar parado, verde de tão raso. No alto da torre, um espelho de prata do tamanho de uma porta gira sobre um eixo de bronze, e de dia pisca: três luzes curtas, uma longa. Muito longe, no horizonte, outra torre pisca de volta, e assim as ordens do Imperador cruzam o deserto mais rápido que um cavalo.',
        clima: ['O espelho gira com um gemido de bronze, e a luz passa por você como um tapa.', 'Uma gaivota pousa no parapeito e é a única coisa que não brilha.', 'O mar raso está tão parado que reflete a torre de cabeça para baixo.'],
        sentidos: { cheiro: 'sal, algas mornas e graxa de eixo', som: 'o eixo gemendo e o mar que quase não faz barulho', luz: 'clarões de espelho a cada volta, e o verde do mar' },
        gente: 'O faroleiro, de olhos claros de Vazio, que escreve tudo numa lousa e apaga ao meio-dia, e às vezes um pescador que traz peixe em troca de ouvir as luzes.'
      },
      pontos: [
        { id: 'lousa', t: 'Ler a lousa do faroleiro', txt: 'O próprio nome, o nome da torre, as horas do dia e uma lista de recados copiados e riscados. No canto, numa letra que não é a dele, alguém escreveu e não riscou: "Não suba quando o espelho piscar três curtas e três longas". Ele não sabe quem escreveu.' },
        { id: 'pescador', t: 'Perguntar ao pescador por que ele ouve as luzes', txt: '"Porque ninguém mais lembra delas", diz. "Eu guardo uma por dia, de cabeça. Um dia alguém vai querer saber o que o Imperador mandou dizer na semana em que a minha mulher morreu." Ele sabe todas daquela semana, e não conta.' }
      ]
    },
    'lug:m2_farol_espelho/alto': {
      n: 'A Sala do Espelho Giratório', variante: 'torre', chamada: 'Subir à sala do espelho',
      substitui: ['pontos'],
      txt: {
        desc: 'A sala do alto é redonda e aberta para o mar, e o espelho de prata ocupa quase toda ela, girando num eixo de bronze movido por uma manivela. Quem gira o espelho fica de costas para a luz, sempre, e as paredes em volta estão cheias de marcas de mãos de faroleiros de séculos. A cada volta, o mundo inteiro fica branco.',
        clima: ['O espelho para, e o silêncio é maior que o mar.', 'Uma luz responde do horizonte, curta, longa, curta.']
      },
      pontos: [
        { id: 'girar', t: 'Girar a manivela do espelho para o faroleiro', teste: { atr: 'for', cd: 13 }, ok: { txt: 'O espelho é pesado e obedece. A luz sai pelo mar e pela costa, e no horizonte a outra torre pisca de volta. Você mandou uma ordem do Imperador sem saber qual. O faroleiro agradece e escreve na lousa: "ajudado".', fx: [{ xp: 20 }] }, falha: { txt: 'A manivela escapa e o espelho gira solto uma volta inteira. A luz bate em você de frente.', fx: [{ cond: 'cego' }] } },
        { id: 'ler', t: 'Tentar ler a mensagem que chega do horizonte', teste: { per: 'intuicao', cd: 16 }, ok: { txt: 'Você entende só uma parte, pela repetição: um nome, repetido três vezes, e depois "ao Palácio". Alguém está sendo chamado. O faroleiro copia, manda adiante e, ao meio-dia, não lembra.', fx: [{ flag: 'amb_farol_chamado' }, { xp: 30 }] }, falha: { txt: 'Luzes, luzes, luzes. Nada que você entenda.' } },
        { id: 'mentir', t: 'Mandar pelo espelho uma mensagem sua, inventada', teste: { per: 'enganacao', cd: 15 }, ok: { txt: 'Você pisca um ritmo qualquer, cheio de confiança, e a torre do horizonte responde: recebido. Em algum lugar do deserto, alguém vai receber uma ordem sem sentido do Imperador e cumprir. O faroleiro ri até tossir.', fx: [{ rep: 'memoria', v: -1 }, { rep: 'povo', v: 1 }] }, falha: { txt: 'A torre do horizonte responde três curtas e três longas. O faroleiro empalidece e cobre o espelho com o pano.' } }
      ],
      luz: 'dia', perigo: 0, musica: 'alto'
    },
    'lug:m2_farol_espelho/ceu': {
      n: 'O Céu dos Piscares', variante: 'aereo', chamada: 'Olhar o céu da ponta de rocha',
      substitui: ['pontos'],
      txt: {
        desc: 'Da ponta de rocha, à noite, quando o espelho para, o céu parece continuar a conversa: as estrelas piscam e, de tempos em tempos, uma luz longe, no deserto, pisca de volta, sem farol nenhum por perto. O faroleiro diz que são as caravanas. Não acredita.',
        clima: ['Uma luz pisca no deserto, onde não há torre.', 'O mar raso reflete as estrelas tão bem que a ponta de rocha parece flutuar.']
      },
      pontos: [
        { id: 'luz', t: 'Responder à luz que pisca no deserto', teste: { per: 'religiao', cd: 15 }, ok: { txt: 'Você pisca com a lanterna. A luz do deserto para, e depois pisca uma vez, longa e dourada demais, e some. O faroleiro, atrás de você, cobriu os olhos com as mãos e está cantarolando três notas iguais sem perceber.', fx: [{ trevas: 1 }, { xp: 30 }] }, falha: { txt: 'A luz não responde. Depois de um tempo, você nem tem certeza de ter visto.' } },
        { id: 'estrelas', t: 'Ver as estrelas refletidas no mar raso', txt: 'O mar é tão parado e tão raso que dá para tocar as estrelas de baixo com a ponta do pé. Quando você toca, elas tremem e voltam ao lugar, como frascos numa estante.' }
      ],
      luz: 'dia', perigo: 0, musica: 'ceu'
    },
    'lug:m2_farol_espelho/subsolo': {
      n: 'A Gruta da Maré Morta', variante: 'gruta', chamada: 'Descer à gruta debaixo da ponta',
      substitui: ['pontos', 'encontros'],
      txt: {
        desc: 'Debaixo da ponta de rocha, uma gruta onde o mar raso entra até a canela, e as paredes são cobertas de cracas brancas. Os faroleiros de séculos jogaram aqui os espelhos rachados, e eles brilham debaixo d’água, cada um mostrando um pedaço de luz que não é desta hora.',
        clima: ['Um espelho no fundo da água mostra sol, embora seja noite.', 'Um caranguejo branco passa por cima de um reflexo e some dentro dele.']
      },
      pontos: [
        { id: 'espelho', t: 'Tirar da água um espelho rachado', teste: { per: 'atletismo', cd: 12 }, ok: { txt: 'Um espelho de mão, com a moldura comida de sal. Na prata, um piscar parado: a luz de um dia antigo, presa no meio da mensagem. Os vidreiros da Vidraria pagariam bem, os copistas pagariam com gratidão.', fx: [{ ouro: 9 }] }, falha: { txt: 'O espelho corta a mão, e a água fica vermelha em volta das estrelas de baixo.', fx: [{ dano: '1d4', t: 'cort' }] } },
        { id: 'craca', t: 'Ler as marcas riscadas nas cracas da parede', txt: 'São contas de faroleiros: riscos de quatro com um atravessado, aos milhares. Uma conta para cada dia em que alguém girou o espelho e esqueceu. Na última fileira, os riscos param no meio.' }
      ],
      encontros: [{ p: 1, g: [['srd_crocodilo', 1]] }, { p: 1, g: [['reflexo', 1]], nv: [5, 10] }],
      luz: 'trevas', perigo: 1, musica: 'subsolo'
    },

    /* ==================================================================
       A CISTERNA DOS TEIMOSOS
       ================================================================== */
    'lug:m2_cisterna': {
      txt: {
        desc: 'A Cisterna dos Teimosos é um buraco redondo no chão de pedra, largo como uma eira, com uma mureta baixa, um toldo para os guardas e uma escada de madeira comprida deitada ao lado. Não há grades. Há só a escada, que é recolhida à noite, e os guardas que descem de manhã perguntar quem quer esquecer para sair. Do fundo sobe um cheiro de gente e um murmúrio contínuo, como de reza.',
        clima: ['Do fundo, um murmúrio que não para, nem à noite.', 'Um guarda joga um balde de água lá embaixo e conta até ouvir o barulho.', 'O toldo estala ao vento, e a escada deitada range como quem quer descer.'],
        sentidos: { cheiro: 'suor velho, pedra úmida e pão dormido', som: 'o murmúrio do fundo, que não é reza: são vozes contando a vida umas das outras', luz: 'sol duro na mureta e um escuro redondo no meio' },
        gente: 'Uma guarnição pequena de Guardas do Tributo, um comandante que pergunta a mesma coisa toda manhã há anos, e, lá embaixo, os teimosos, que se recusam a pagar.'
      },
      pontos: [
        { id: 'escutar', t: 'Debruçar na mureta e escutar o murmúrio', teste: { per: 'percepcao', cd: 13 }, ok: { txt: 'Não é reza. São vozes contando, em voz baixa, a vida umas das outras: "o teu pai tinha um barco", "a tua irmã cantava", "tu tinhas uma cicatriz no queixo de quando caíste do burro". Cada um guarda a vida do vizinho, para não esquecer.', fx: [{ xp: 20 }] }, falha: { txt: 'Só um zumbido de vozes, como abelhas num pote.' } },
        { id: 'comandante', t: 'Ouvir o comandante fazer a pergunta da manhã', txt: 'Ele desce a escada até a metade e pergunta para o escuro: "Quem quer esquecer para sair?" Ninguém responde. Ele espera o tempo de uma oração e recolhe a escada. Diz a você, sem que ninguém pergunte, que as ordens chegam pelo farol, e que há tempos não chega nenhuma.' },
        { id: 'pao', t: 'Jogar pão para o fundo', uma: 1, fx: [{ rep: 'memoria', v: -1 }, { rep: 'povo', v: 1 }], txt: 'Um dos guardas olha para o outro lado de propósito. Lá do fundo, uma voz agradece e diz o seu nome de volta, perguntando se é esse. Não é. Você diz o certo, e o fundo inteiro repete, baixinho, para guardar.' }
      ]
    },
    'lug:m2_cisterna/interior': {
      n: 'O Toldo dos Guardas', variante: 'salao', chamada: 'Entrar no posto debaixo do toldo',
      substitui: ['pontos'],
      txt: {
        desc: 'O posto da guarda é um toldo de lona sobre um piso de pedra, com esteiras, um braseiro, um baú de registros e um quadro de avisos onde as ordens do farol são pregadas. Faz um mês que nenhuma ordem nova foi pregada, e os guardas jogam damas com pedrinhas pretas e brancas, sem vontade.',
        clima: ['Um guarda move uma pedrinha e esquece de quem é a vez.', 'O braseiro estala, e o comandante olha para o farol, longe.'],
        gente: 'Seis guardas cansados e o comandante, que não dorme direito desde que as ordens pararam.'
      },
      pontos: [
        { id: 'registros', t: 'Ler o baú de registros da cisterna', teste: { per: 'investigacao', cd: 13 }, ok: { txt: 'Nome, aldeia, data de entrada, e uma coluna "saiu": vazia, quase toda. Os que saíram, saíram esquecendo. Na última página, o comandante escreveu, à mão, fora da coluna: "vinte e três, e nenhum quer".', fx: [{ xp: 20 }] }, falha: { txt: 'O comandante fecha o baú com o pé, sem raiva. "Isso é do Império. O que é do Império não é para ver."' } },
        { id: 'damas', t: 'Jogar damas com os guardas', teste: { atr: 'int', cd: 12 }, ok: { txt: 'Você ganha, e os guardas riem pela primeira vez no dia. Entre uma partida e outra, um deles conta que à noite, às vezes, o murmúrio lá de baixo para todo de uma vez, como se alguém tivesse entrado pelo fundo.', fx: [{ flag: 'amb_cist_fundo' }] }, falha: { txt: 'Você perde para um guarda que joga mal. Ele fica feliz o resto do turno.' } },
        { id: 'quadro', t: 'Ver o quadro de avisos da cisterna', acao: 'quadro' },
        { id: 'descanso', t: 'Descansar na sombra do toldo', descanso: 'curto' }
      ],
      luz: 'penumbra', perigo: 0, musica: 'cidade'
    },
    'lug:m2_cisterna/alto': {
      n: 'A Mureta dos Teimosos', variante: 'muralha', chamada: 'Andar pela mureta da cisterna',
      substitui: ['pontos'],
      txt: {
        desc: 'A mureta é baixa e larga, e da beira se vê o fundo só ao meio-dia, quando o sol entra reto: um círculo de gente sentada em roda, de costas para a parede, olhando para o meio. Em volta da cisterna, até onde a vista alcança, não há nada além de pedra e da costa, ao longe, onde o farol pisca.',
        clima: ['Ao meio-dia, o sol entra, e lá embaixo vinte e três rostos se viram para cima ao mesmo tempo.', 'Uma pedrinha cai da mureta e demora muito a fazer barulho.']
      },
      pontos: [
        { id: 'meio', t: 'Olhar o fundo ao meio-dia', txt: 'Eles estão em roda e, no meio da roda, há uma marca no chão de pedra: uma rachadura escura, por onde não entra sol nenhum. Ninguém senta perto dela. Mas todos olham.' },
        { id: 'farol', t: 'Contar os piscares do farol da costa', teste: { per: 'percepcao', cd: 14 }, ok: { txt: 'O farol pisca, mas não para cá: o espelho está virado para o norte. As ordens não chegam porque alguém virou a torre. Alguém, de propósito, esqueceu a Cisterna.', fx: [{ flag: 'amb_cist_farol' }, { xp: 25 }] }, falha: { txt: 'Muito longe. Só uma estrela de dia, que pisca.' } }
      ],
      luz: 'dia', perigo: 0, musica: 'alto'
    },
    'lug:m2_cisterna/subsolo': {
      n: 'O Fundo dos Teimosos', variante: 'cisterna', chamada: 'Descer ao fundo da cisterna',
      substitui: ['pontos', 'encontros'],
      acesso: { teste: { per: 'atletismo', cd: 13 }, fechado: 'A escada está recolhida, e a parede da cisterna é lisa, alta e úmida. Para descer sem a escada da guarda é preciso corda, mãos firmes e o comandante olhando para o farol.' },
      txt: {
        desc: 'No fundo, vinte e tantas pessoas vivem em roda, sobre esteiras podres, com um balde de água por dia e o pão que os guardas jogam. Estão magros, sujos e lúcidos. Cada um guarda a vida do vizinho e conta a ele todo dia, em voz baixa, para não esquecer, e o murmúrio é isso. No meio da roda, uma rachadura no chão de pedra sopra, às vezes, um ar quente que cheira a resina.',
        clima: ['Uma mulher conta a um velho como era a casa dele, e ele corrige um detalhe.', 'O ar da rachadura sobe quente, e todos se calam até passar.', 'Lá em cima, a boca da cisterna é uma moeda de céu.'],
        sentidos: { cheiro: 'gente, pedra úmida e, vindo da rachadura, um doce de resina e pão de tumba', som: 'o murmúrio, de perto: vidas inteiras sussurradas', luz: 'a moeda de céu lá em cima, e escuro em volta' }
      },
      pontos: [
        { id: 'roda', t: 'Sentar na roda e ouvir', txt: 'Uma velha, Nawal, conta a você a vida do homem ao lado dela: pescador, três filhas, uma briga com o irmão que nunca se resolveu. Ele escuta como se fosse novidade, e agradece. Depois ele conta a dela. "Ninguém aqui é um só", ela diz. "Somos vinte e três, cada um com vinte e dois dentro."' },
        { id: 'guardar', t: 'Pedir que guardem a sua vida também', uma: 1, fx: [{ cond: 'abencoado' }, { flag: 'amb_cist_guardado' }], txt: 'Eles ouvem a sua história inteira, sem interromper, e no fim um rapaz repete tudo, quase sem erro. "Agora você tem vinte e três lembrando", diz Nawal. "O espelho vai ter trabalho."' },
        { id: 'rachadura', t: 'Examinar a rachadura no meio da roda', desc: 'Ninguém senta perto dela. A pedra em volta é morna, e o ar que sai cheira a resina, a natrão e a pão. Às vezes, dizem, uma voz lá embaixo pergunta se alguém quer descer.', teste: { per: 'investigacao', cd: 14 }, ok: { txt: 'A rachadura alarga para baixo como garganta, e há degraus talhados nas bordas, gastos, de muito uso. Não é rachadura: é uma porta disfarçada. Os teimosos sabem, e nenhum desceu: dizem que quem desce troca uma prisão por um mercado.', fx: [{ flag: 'amb_cist_rachadura' }, { xp: 30 }] }, falha: { txt: 'Só pedra quebrada e um calor que não devia estar ali. Nawal pede que você saia de perto, por favor.' } },
        { id: 'tirar', t: 'Oferecer-se para tirar alguém da cisterna', teste: { per: 'persuasao', cd: 15 }, ok: { txt: 'Eles conversam em roda, baixinho, e escolhem o mais fraco, um velho de tosse funda, e o empurram para você com carinho. Ele não quer ir. Vai. Lá em cima, de noite, as Salinas escondem quem chega sem perguntar.', fx: [{ rep: 'povo', v: 2 }, { rep: 'memoria', v: -2 }] }, falha: { txt: '"Sair para onde?", pergunta Nawal. "Lá fora a gente esquece. Aqui a gente lembra. Obrigada." E ninguém se mexe.' } }
      ],
      encontros: [{ p: 1, g: [['l_guarda_tributo', 3]] }],
      luz: 'penumbra', perigo: 1, musica: 'subsolo'
    },
    'lug:m2_cisterna/ceu': {
      n: 'A Moeda de Céu', variante: 'aereo', chamada: 'Olhar o céu de dentro da cisterna',
      substitui: ['pontos'],
      txt: {
        desc: 'De dentro da cisterna, o céu é um círculo do tamanho de uma moeda grande, e os teimosos conhecem cada estrela que passa por ele ao longo do ano, porque é a única coisa nova que veem. Deram nome a todas, e os nomes não mudam: são os nomes das aldeias deles.',
        clima: ['Uma estrela entra na moeda de céu, e alguém diz baixinho o nome de uma aldeia.', 'Uma nuvem passa e apaga o céu inteiro.']
      },
      pontos: [
        { id: 'nomes', t: 'Aprender os nomes das estrelas da cisterna', txt: 'Hesma, Ilim, Tal-Amra, Poço Verde, Três Figueiras. Cada estrela que atravessa o círculo tem o nome de uma aldeia, e quando ela some do outro lado da borda, a roda inteira se despede. "Amanhã volta", diz alguém. Sempre volta.' },
        { id: 'esperar', t: 'Esperar a estrela de Hesma atravessar o círculo', teste: { per: 'percepcao', cd: 13 }, ok: { txt: 'Ela passa devagar, pequena e firme. A roda inteira canta uma frase só, sem melodia: "a aldeia que disse não". Depois, silêncio, e um velho ri no escuro, contente.', fx: [{ cond: 'inspirado' }] }, falha: { txt: 'Uma nuvem cobre a moeda de céu a noite toda. Os teimosos dizem que tudo bem, que Hesma estava lá do mesmo jeito.' } }
      ],
      luz: 'penumbra', perigo: 0, musica: 'ceu'
    }
  });
})();
