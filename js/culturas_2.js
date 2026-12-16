/* Crônicas de Vaelmor — culturas regionais (parte 2): Planície Rubra, Ermo Branco e Sahrim.
   Acrescenta ao objeto criado em culturas.js. Formato e calendário descritos no topo de culturas.js. */
'use strict';

Object.assign(CULTURAS, {
  /* ======================================================================
     PLANÍCIE RUBRA
     ====================================================================== */
  planicie_rubra: {
    povo: 'lonistas (a gente de lona do Acampamento Rubro e das companhias da Planície)',
    resumo: 'A Planície Rubra é a terra entre dois impérios que se matam há quatro gerações, e o seu povo é feito de quem vive dessa guerra: mercenários, lavadeiras, barbeiros-cirurgiões, recolhedores de dentes, meninos carregadores de lança e desertores de todos os lados. Ninguém ali pergunta de que exército alguém fugiu nem por quem vai lutar na próxima temporada, porque as companhias trocam de lado como quem troca de bota. O que vale é o contrato, o soldo e o par, o companheiro que levanta você quando cai. Os mortos se levantam na manhã seguinte e voltam para a linha, e os vivos aprenderam a fazer negócio com isso, a começar pelos dentes.',
    valores: [
      'O contrato: quem paga manda até o fim da temporada, nem um dia a mais.',
      'O par: um para lutar, outro para levantar quem cair; trair o par é a única traição que não se perdoa.',
      'Não perguntar de onde alguém veio.',
      'Lucro: a guerra é ofício, e ofício tem de render.',
      'Coragem de quem não tem nada a perder, e respeito pelo medo de quem tem.',
      'Viver hoje: amanhã é outra temporada.',
      'Enterrar os seus de boca cheia, se der para pagar.'
    ],
    tabus: [
      'Perguntar demais sobre os dentes: quem pergunta demais sobre os dentes vira dente.',
      'Pisar na areia do Círculo sem ser par.',
      'Matar no acampamento sem contrato.',
      'Usar a fita de uma companhia sem pertencer a ela.',
      'Contar as baixas de verdade em voz alta.',
      'Dormir sem as botas: quem dorme descalço acorda na linha.',
      'Arrancar do chão a espada de um morto do Campo das Mil Espadas: ela volta para o dono, e o dono vem junto.',
      'Gritar "avançar" perto de um morto de farda.',
      'Enterrar alguém sem antes dar a dispensa.'
    ],
    saudacoes: [
      '"De que lado, nesta temporada?" (o bom-dia; responde-se rindo, ou com o nome do pagador)',
      '"Boca cheia." (deseja-se a quem vai para a linha: que volte com todos os dentes)',
      'Bater o punho no peito do outro, duas vezes, como quem confere se ele ainda tem armadura.',
      '"Ainda par?" (pergunta a um conhecido: o seu companheiro ainda vive?)',
      '"Semana quieta." (saudação boa: desejo de uma semana sem batalha)'
    ],
    despedidas: [
      '"Volta com os dentes."',
      '"Que te paguem antes."',
      '"Até a outra temporada."',
      '"Levanta quem cair." (a despedida entre pares)',
      'Dar ao outro um dente de leite guardado, como amuleto: "esse ninguém vende".'
    ],
    expressoes: [
      '"Boca vazia!" (xingamento: morto pobre, sem valor, ou gente sem palavra)',
      '"Alicate!" (xingamento: aproveitador, quem lucra com morto)',
      '"Vira-casaca." (elogio: quem sabe ler a temporada)',
      '"Papel de pagador." (mentira oficial, número inventado)',
      '"Dente é dente." (não importa de quem; encerra qualquer escrúpulo)',
      '"Pela lona!" (espanto)',
      '"Lá vem a linha!" (os mortos estão levantando; e também: problema chegando)',
      '"Descansar!" (gritado de brincadeira para fazer alguém calar; os mortos de farda às vezes obedecem)',
      '"Dispensado." (fim, acabou, vai embora; e a palavra que solta os mortos de farda)',
      '"Morto pobre não rende." (de qualquer serviço mal pago)',
      'Falam alto e rápido, misturando gírias de cinco exércitos, e fecham negócio com um tapa na mão do outro.',
      'Contam o tempo em temporadas e semanas quietas, e o dinheiro em dentes.'
    ],
    proverbios: [
      '"Dente é prova."',
      '"Na Planície, quem pergunta demais sobre os dentes vira dente."',
      '"A Lei do Par protege no Círculo. Fora dele, não."',
      '"Quem entra e sai sem lutar perde."',
      '"Relatório rende verba."',
      '"Ninguém sabe dizer de que lado um dente lutou."',
      '"Quem morre jurando continua cumprindo."',
      '"Bandeira se lava; sangue, não."',
      '"A guerra não tem lado, tem pagador."',
      '"Dorme de bota, morre de pé."',
      '"Um para lutar, outro para levantar."',
      '"Gente com fome e espada é pior que guerra."'
    ],
    juramentos: [
      '"Palavra de lona." (jura de mercenário; vale até o fim da temporada)',
      '"Pelos meus dentes." (e bate nos dentes com a unha)',
      '"Que eu vire boca vazia se faltar."',
      'Contrato se jura com a impressão do polegar molhado no próprio sangue, ao lado do nome escrito pelo escrivão da companhia.',
      'Entre pares, a jura é trocar as facas, e cada um carrega a do outro até a morte de um dos dois.'
    ],
    forasteiros: 'Na Planície ninguém é estrangeiro, porque todo mundo veio de outro lugar, e ninguém pergunta de onde. O recém-chegado é medido pelo que sabe fazer e pelo preço que pede: quem luta encontra companhia em uma hora, quem cura encontra fila, e quem não serve para nada acaba vendido como carregador de lança. A hospitalidade é negócio, e a cortesia é a de quem talvez tenha de matar você na próxima temporada e prefere não guardar rancor.',
    nomes: {
      m: ['Afonso', 'Álvaro', 'Egas', 'Fernão', 'Gonçalo', 'Lopo', 'Mem', 'Nuno', 'Paio', 'Soeiro', 'Rodrigo', 'Vasco', 'Tristão', 'Bosco', 'Cort', 'Aart', 'Dirk', 'Evert', 'Floris', 'Joost', 'Kees', 'Wouter', 'Hanno', 'Gys'],
      f: ['Aldonça', 'Berengária', 'Branca', 'Constança', 'Guiomar', 'Leonor', 'Mécia', 'Mor', 'Sancha', 'Urraca', 'Violante', 'Aleid', 'Anke', 'Fenna', 'Geesje', 'Griet', 'Hilde', 'Lijs', 'Marrit', 'Mieke', 'Neel', 'Saskia', 'Trijn', 'Wendela'],
      sobrenomes: ['Lona', 'Cardo', 'Brack', 'Vey', 'Rhee', 'Vorn', 'Teck', 'Dael', 'Mours', 'Rosk', 'Três-Dedos', 'Meia-Orelha', 'Boca-Torta', 'Pé-de-Lama', 'Sete-Luas', 'Mão-Leve', 'Dente-Fino', 'Corvo-Manso', 'Barranco', 'Estaca', 'Sangria', 'Bandeira', 'Trincheira', 'Lança-Curta']
    },
    aparencia: [
      'Cicatrizes de todos os tamanhos, contadas com orgulho e com preço.',
      'Um colar de dentes, mas só de dentes de leite: os de adulto se vendem.',
      'Luvas de couro tingido de vermelho e avental de couro: recolhedor do Alicate.',
      'Braços vermelhos de lixívia até o cotovelo, de lavadeira das duas tinas.',
      'Armadura desemparelhada, cada peça de um exército, com os brasões raspados a faca.',
      'Boca com falhas onde um dia houve dentes, e um sorriso que se acostumou a elas.',
      'Os dentes contados a carvão na testa: condenado comprado por uma ninharia.',
      'Menino de doze anos com uma lança duas vezes maior do que ele.',
      'Botas enlameadas de vermelho até o cano, de uma terra que não sai.',
      'Cicatriz atravessando os dois lábios, de quem levou um golpe e continuou falando.',
      'Fita da companhia amarrada no braço: preta da Lona Preta, roxa dos Cardos.',
      'Barbeiro-cirurgião de avental manchado, com serrote no cinto e mãos que não tremem.',
      'Olhos vermelhos de quem dorme pouco e bebe vinho barato.',
      'Orelha cortada pela metade, marca de desertor de um exército que ninguém lembra mais.',
      'Um dente de ouro, raro e vigiado, o único que nenhum recolhedor arranca, porque é do dono.',
      'Pele queimada de sol e de vento, com as rugas cheias de pó vermelho.',
      'Capelão-engenheiro de óculos, com livro de anotações e arame enrolado no ombro.'
    ],
    roupas: 'Na Planície se veste o que se tirou de alguém: gibões de Ferro com o brasão raspado, mantos da Seiva desbotados, botas de dois tamanhos diferentes. A única peça que identifica alguém é a fita da companhia, amarrada no braço ou na lança, e trocar de fita é trocar de vida. As lavadeiras usam lenço vermelho na cabeça para o sangue não aparecer, e os pares costumam usar alguma peça igual, um lenço, um botão, um brinco, para se acharem no meio da batalha.',
    arquitetura: 'Cidade de lona e lama: tendas grandes de companhia, tendas pequenas de par, barracas de vinho e de cirurgião, tudo erguido em estacas e desmontável em uma hora. As ruas não têm nome fixo e se chamam pelo que há nelas nesta temporada, como a rua das lonas brancas dos barbeiros e as tendas do barranco, onde ninguém patrulha. A construção mais firme do Acampamento Rubro é o Círculo, uma roda de areia cercada de lanças fincadas, e a mais alta é o mastro da Tenda do Corte, que serve de forca. Fora do acampamento, as únicas construções da Planície são trincheiras antigas, com ossos encaixados nas paredes como tijolos.',
    oficios: [
      'Mercenário de companhia',
      'Campeão de Círculo',
      'Recolhedor de dentes (Companhia do Alicate)',
      'Lavadeira das duas tinas',
      'Barbeiro-cirurgião',
      'Agenciador de apostas',
      'Carregador de lança, quase sempre menino vendido',
      'Coveiro de acampamento',
      'Pagador imperial',
      'Contador de ponte, que cobra para contar o que viu',
      'Vendedor de vinho barato',
      'Ferreiro de reparo',
      'Saqueador do Campo, com direito comprado no Círculo',
      'Capelão-engenheiro de Ferro, que costura mortos com arame e oração',
      'Vendedor de raiz-de-viúva'
    ],
    comidas: [
      { n: 'Ensopado de cavalo', desc: 'O cavalo morto na batalha de ontem, cozido com feijão e pimenta na panela da companhia. Sempre tem.' },
      { n: 'Biscoito de soldado', desc: 'Bolacha dura de farinha e sal que dura uma temporada inteira no bolso. Amolece-se no vinho.' },
      { n: 'Linguiça de duas bandeiras', desc: 'Metade porco roubado de Ferro, metade veado caçado em terra da Seiva, vendida nas barracas como piada e como comida.' },
      { n: 'Papa vermelha', desc: 'Mingau de farinha com sangue de boi e beterraba, que deixa a boca vermelha e engana o estômago.' },
      { n: 'Pão de saque', desc: 'Qualquer pão tirado de uma carroça inimiga. Dizem que tem mais gosto que o comprado.' },
      { n: 'Cebola crua com sal', desc: 'A ração de antes da batalha. Dizem que limpa o sangue e que os mortos da linha não gostam do cheiro.' },
      { n: 'Carne seca de mula', desc: 'Dura e salgada, vendida a peso e mascada nas vigílias.' }
    ],
    bebidas: [
      { n: 'Vinho barato', desc: 'Tinto azedo vendido em odre e misturado com água do rio vermelho para render. A cor não muda.' },
      { n: 'Vinho de adega lacrada', desc: 'O vinho bom de cada companhia, guardado com lacre e com a chave no cinto do capitão. Abre-se para festejar contrato e para velar par.' },
      { n: 'Aguardente de trincheira', desc: 'Destilada num alambique feito de capacete, forte o bastante para lavar ferida. Os barbeiros a usam nas duas pontas do serviço.' },
      { n: 'Água de poço com vinagre', desc: 'A bebida de quem não confia no rio vermelho, isto é, de todo mundo que já viu o rio.' },
      { n: 'Leite de mula azedo', desc: 'A bebida dos carregadores, a única que os meninos conseguem pagar.' }
    ],
    fe: {
      n: 'A Dispensa',
      desc: 'A Planície não tem templos, só capelães de exército e superstições de trincheira. Os lonistas acreditam que os mortos voltam para a linha porque ninguém mandou parar, e que a única oração que funciona é uma ordem dada direito: "dispensado". Por isso o maior ato de piedade que existe ali é sussurrar a dispensa no ouvido de um morto, e o maior medo é morrer sem ninguém para dizê-la. Os mais velhos falam de uma coisa vermelha que anda entre as linhas nas noites de grande batalha, com uma lâmina na mão, e que não é de lado nenhum; os mais novos dizem que é só o reflexo do rio.',
      ritos: [
        'A dispensa: o capitão ou o par sussurra "dispensado" no ouvido do morto, corta a fita da companhia do braço dele e a guarda; o morto assim dispensado costuma não levantar.',
        'A espada fincada: crava-se a espada do morto onde ele caiu, de ponta para baixo, uma para cada soldado; foi assim que nasceu o Campo das Mil Espadas.',
        'Os dentes de volta: o capitão que recompra do Alicate os dentes dos seus mortos, para enterrá-los de boca cheia, ganha o respeito da Planície inteira.',
        'A troca das facas: dois que se tornam par trocam as facas diante da companhia e bebem do mesmo odre.',
        'O canto do rio: as parteiras velhas cantam para os afogados do rio vermelho como se canta para um bebê que não dorme.',
        'A véspera do Círculo: os campeões dormem cedo, ou fingem, e a companhia vela por eles bebendo em silêncio.'
      ]
    },
    mortos: 'Na Planície os mortos se levantam na manhã seguinte e voltam para a linha, porque ninguém mandou parar, e por isso ninguém enterra sem dar antes a dispensa: o capitão ou o par sussurra "dispensado" no ouvido do morto e corta a fita da companhia do braço dele. Depois crava-se a espada do morto onde ele caiu e enterra-se o corpo ali mesmo, raso, com os pés virados para o inimigo. Os dentes quase sempre já foram vendidos ao Alicate, e o morto vai de boca vazia, a não ser que alguém pague para recomprá-los. Os que morrem sem par e sem capitão vão para a vala comum do coveiro do acampamento, e na manhã seguinte muitos estão de pé de novo, em fila, esperando ordem.',
    leis: [
      'Lei de lona: quem mata no acampamento sem contrato paga com a vida, enforcado ao meio-dia no mastro da Tenda do Corte, e o parente paga multa em prata ao Conselho de Capitães.',
      'O Conselho de Capitães julga: sete mercenários de sete companhias, cada um com a sua caneca.',
      'Lei do Par: briga entre companhias se resolve no Círculo, com dois campeões de cada lado, um para lutar e outro para levantar quem cair; nem um a mais, nem um a menos.',
      'Quem entra no Círculo e sai sem lutar perde; quem pisa na areia sem ser par faz a própria companhia perder.',
      'O direito de colher o Campo das Mil Espadas, com as armas, as botas e os anéis dos mortos, se disputa no Círculo, e quem colhe sem direito é tratado como ladrão.',
      'Contrato vale até o fim da temporada: desertar no meio é crime; desertar entre temporadas é costume.',
      'Dente é prova: Ferro e Seiva pagam uma prata por dente de soldado inimigo, na mesma mesa, e ninguém confere de que lado o dente lutou.',
      'No Acampamento Rubro, ninguém pergunta de que exército alguém fugiu.'
    ],
    castigo: {
      furto: 'O ladrão paga em dentes, arrancados pelo Alicate na frente da Tenda do Corte, um para cada peça roubada, e os dentes ficam com o roubado, para vender. Quem já não tem dentes para pagar paga em dedos.',
      furtoGrave: 'Roubar de par, da adega lacrada ou do saque de outra companhia: a mão da espada é cortada no toco do mastro, e o ladrão é vendido como carregador de lança para a primeira linha.',
      pena: 'mao',
      multa: 3
    },
    musica: 'A música da Planície é de acampamento: tambor de couro esticado em escudo, flauta de osso, odre batido como bumbo, e canções que cada companhia carrega de exército em exército, trocando a letra conforme o pagador. Canta-se alto, em coro desafinado, na véspera de batalha e na noite de contrato, e baixo, quase sem voz, nos enterros. Há tambores de guerra que ninguém toca e que mesmo assim se ouvem no vento, e os lonistas cantam por cima deles para não ter de escutar.',
    cancoes: [
      { n: 'A Canção da Temporada', versos: ['Na primavera lutei pela folha,', 'no verão pelo ferro, que foi minha escolha.', 'No outono me pagaram em dentes,', 'no inverno enterrei os parentes.'] },
      { n: 'Levanta Quem Cair (canção de par)', versos: ['Um para a lança, outro para o chão,', 'um leva o golpe, o outro dá a mão.', 'Se eu cair primeiro, irmão, não demora:', 'me dá a dispensa e depois vai embora.'] },
      { n: 'Cantiga do Alicate (para assustar recruta)', versos: ['Lá vem o Alicate de luva vermelha,', 'contando os dentes de orelha a orelha.', 'Abre a boca, soldado, sorri para mim,', 'que cada sorriso é uma prata no fim.'] }
    ],
    festas: [
      { id: 'planicie_temporada', n: 'Troca de Temporada', dia: 91, dur: 3, desc: 'No começo do verão, os contratos vencem e as companhias renegociam com os pagadores de Ferro e da Seiva.', costume: 'Por três dias ninguém luta. As companhias desfilam pelo Acampamento Rubro com as fitas novas, os capitães bebem com os pagadores dos dois lados na mesma tenda, e quem mudou de lado paga a primeira rodada para quem ficou.', precos: 20, perigo: -1 },
      { id: 'planicie_circulo', n: 'O Grande Círculo', dia: 150, dur: 1, desc: 'Uma vez por ano, o direito de colher o Campo das Mil Espadas durante a estação inteira se disputa num duelo só, ao meio-dia.', costume: 'A véspera é feriado: os agenciadores montam bancas, os bêbados escolhem lados e os campeões dormem cedo, ou fingem. A multidão bate as lanças no chão até a areia tremer, e o Mestre do Círculo grava na Lâmina os nomes do par que vencer.', precos: 25, perigo: 1 },
      { id: 'planicie_contagem', n: 'Dia da Contagem', dia: 268, dur: 2, desc: 'No fim do outono, os pagadores imperiais contam os dentes do ano e mandam os relatórios para as capitais.', costume: 'A Ponte Partida vira mercado de dentes, com barris chacoalhando como cascalho. É a época de mais prata na Planície e de mais facas no escuro, porque todo mundo tem dentes para vender e ninguém quer saber de quem são.', precos: 10, perigo: 2 }
    ],
    moeda: {
      po: 'cabeça (o que se paga por uma)',
      pp: 'dente (uma prata é o preço de um dente de soldado)',
      pc: 'lasca',
      nota: 'Na Planície circula moeda de todos os lados, prata de Ferro, folha dourada da Seiva e o que vier na bolsa de um morto, tudo pesado na balança do vendedor. Dente de adulto inteiro é troco aceito em qualquer barraca. Os contratos se pagam metade antes e metade depois, e o direito de saque vale mais que o soldo; dívida sem pagar vira briga, e briga sem contrato vira forca.'
    },
    estrada: [
      'A terra é vermelha até onde a vista alcança, e as botas ficam vermelhas até o joelho.',
      'Estandartes podres no chão, de cores que ninguém reconhece mais.',
      'Tambores de guerra que ninguém toca soam no vento e param quando alguém tenta escutar.',
      'Uma fileira de espadas fincadas na terra, de ponta para baixo, cada uma com um pedaço de fita desbotada no punho.',
      'Um bando de abutres grandes demais levanta voo de um morro e escurece o sol por um instante.',
      'Uma lavadeira de lenço vermelho carrega duas tinas penduradas numa vara, uma de cada lado.',
      'O cheiro de ferro é tão forte que se sente na língua.',
      'Uma companhia de mercenários passa em marcha desordenada, cantando uma canção que fala mal do pagador da semana passada.',
      'Um morto de farda caminha sozinho pela planície, devagar, na direção da linha, sem olhar para ninguém.',
      'Uma carroça de dentes chacoalha pela estrada como carroça de cascalho, com dois homens de luva vermelha na boleia.',
      'Um menino senta-se à beira do caminho com uma lança no colo, esperando alguém que o comprou e não voltou.',
      'Uma trincheira antiga corta a estrada, com ossos encaixados nas paredes como tijolos.',
      'Um barbeiro-cirurgião montou uma mesa ao ar livre e serra uma perna, enquanto a fila espera com paciência.',
      'Ao longe, duas bandeiras se encaram por cima de um vale, sem ninguém embaixo delas.',
      'Um poço com um aviso pregado em três línguas de exército: "NÃO BEBA". Embaixo, numa quarta: "BEBI".',
      'Uma mulher com um bebê no colo vende vinho em odre na beira da estrada e pergunta de que lado é o comprador, para saber o preço.',
      'Um capacete de Ferro e um elmo da Seiva lado a lado na grama, cada um com um ninho de passarinho dentro.',
      'Pegadas de muitos pés seguem em linha reta, sem desviar de pedra, de cova nem de rio.',
      'Um estandarte da Seiva costurado num de Ferro, como colcha, pendurado na porta de uma tenda solitária.',
      'Moscas sobem de uma vala em nuvem, e o zumbido parece uma multidão falando ao mesmo tempo.',
      'Um velho de um braço só, parado numa encruzilhada, oferece-se para ler contratos a quem não sabe ler, a uma lasca a linha.',
      'Um corvo voa na direção da Ponte Partida com um dente no bico.',
      'O vento muda e traz, de muito longe, o som de mil espadas batendo umas nas outras.',
      'Desertores de cinco exércitos dividem uma fogueira em pleno dia e acenam para o grupo como quem acena para colegas.',
      'Um morto ainda segura o punho de uma espada fincada no chão, e a mão dele aperta quando alguém passa perto.',
      'Uma tenda de recrutamento com duas filas, uma para Ferro e outra para a Seiva, e um único escrivão para as duas.',
      'Sangue velho escurece as poças de chuva, e as poças nunca secam.',
      'Uma placa de latão presa no peito de um cadáver diz "ORDEM: AVANÇAR". O cadáver está de pé.',
      'Uma fileira de cruzes improvisadas com lanças quebradas, cada uma com um nome escrito a carvão e um número: quantos dentes ele tinha.',
      'Um par de mercenários dorme de costas um para o outro na beira da estrada, cada um com a faca do outro na mão.'
    ],
    noite: [
      'Tambores sem tocador soam a noite inteira, ora perto, ora longe.',
      'Lá pela madrugada, a terra se mexe num campo próximo, e vultos se levantam e se põem em fila, de frente para o leste.',
      'Fogueiras de dois exércitos brilham no horizonte, uma de cada lado, e entre elas, no escuro, outras pequenas que ninguém acendeu.',
      'Um grito de "avançar!" ecoa na planície, vindo de lugar nenhum, e depois o barulho de muitos passos.',
      'Os abutres não dormem: ficam pousados em volta do acampamento, esperando.',
      'O rio vermelho borbulha no escuro, e o cheiro de ferro velho sobe com o vapor.',
      'Um odre de vinho passa de mão em mão em volta do fogo, e cada um conta uma morte que viu, sem exagerar.',
      'A vigia aprende depressa que os mortos de farda passam reto por quem está deitado no chão.',
      'Uma voz no escuro pede dispensa, educada, várias vezes, e depois se cala.',
      'O céu tem um brilho avermelhado no fundo, como se a terra o refletisse para cima.',
      'Alguém afia uma faca a noite inteira, num ritmo lento, em algum lugar fora da luz.',
      'Lá pelas tantas, um cavalo sem cavaleiro atravessa o acampamento a galope, de sela vazia e estribos batendo.',
      'O vento traz cantoria de acampamento, desafinada e alegre, e depois um silêncio de repente.',
      'De manhã, ao lado da fogueira apagada, há uma espada fincada no chão que não estava lá à noite.'
    ],
    estalagem: [
      'Na Tenda do Corte, os avisos do quadro são pregados à faca, e as facas ficam lá até alguém precisar.',
      'Sete capitães de sete companhias bebem numa mesa redonda, cada um com a sua caneca, e ninguém senta àquela mesa sem ser chamado.',
      'O vinho barato vem num odre que passa de mão em mão; quem bebe direto do bico paga dobrado.',
      'Um agenciador de apostas grita as chances do duelo de amanhã, e alguém aposta contra o próprio irmão.',
      'Dois homens que tentaram se matar na temporada passada, de lados opostos, dividem a mesa e conversam sobre o preço das botas.',
      'Do mastro da tenda pende uma corda, enrolada com cuidado, que ninguém toca.',
      'Uma lavadeira entra de braços vermelhos de lixívia e pede vinho, e a sala abre espaço como se ela fosse capitã.',
      'Um recruta novo pergunta quantas baixas houve na semana. A mesa inteira se cala, e alguém paga uma bebida para ele, para ele calar também.',
      'Um barbeiro-cirurgião mostra um serrote novo como quem mostra um anel de noivado.',
      'No canto, um homem separa dentes numa mesinha, molares de um lado e caninos do outro, e anota tudo num caderno.',
      'Alguém começa a Canção da Temporada, e a tenda inteira canta junto, cada companhia trocando a letra para xingar outra.',
      'Um capitão recompra ali mesmo os dentes de um par morto, contando a prata em cima da mesa, e a tenda inteira se levanta em respeito.',
      'Uma briga começa e para de repente, quando alguém lembra que não há contrato. Os dois saem para o Círculo.',
      'O dono da tenda aceita pagamento em qualquer moeda, em dentes e em informação, e pesa tudo na mesma balança.',
      'Um menino carregador dorme debaixo de uma mesa, abraçado à lança, e os mercenários tomam cuidado para não pisar nele.',
      'Um pagador de Ferro e um Mordomo da Seiva jantam juntos, discutindo números em voz baixa, e riem de alguma coisa.'
    ],
    lendas: [
      'A Lâmina Rubra: nas noites de grande batalha, uma figura vermelha anda entre as duas linhas com uma lâmina na mão, e os dois exércitos lutam com mais fúria quando ela passa. Não é de lado nenhum.',
      'O Pelotão Costurado: vinte e três soldados mortos, costurados com arame e oração, marcham em linha reta, de dia, gritando números. Quem deita no chão sobrevive.',
      'A Outra Metade da Ponte: dizem que a metade que falta da Ponte Partida ainda existe, mas só para os mortos, e que do outro lado há uma estalagem onde a guerra já acabou.',
      'A Areia do Círculo: é a areia mais regada do mundo, e quem cavar até o fundo vai achar os ossos do primeiro par, abraçados.',
      'A Ofensa Esquecida: a guerra começou por causa de uma ofensa que ninguém lembra mais, e há um soldado morto de cada lado que sabe qual foi e continua lutando para não contar.',
      'As Baixas que Não Existiram: um soldado perguntou um dia quantas das baixas da guerra existiram de verdade, e foi enforcado antes da resposta. Desde então ninguém pergunta, e os pagadores continuam pagando.',
      'O Menino da Lança Comprida: um carregador de doze anos sobreviveu a quarenta batalhas e nunca cresceu. Ainda anda por aí com a mesma lança, e quem o encontra não deve perguntar a idade dele.',
      'O Rio que Bebeu a Planície: as parteiras dizem que o rio vermelho não é de água, é de tudo o que a planície bebeu, e que um dia vai transbordar.'
    ],
    pequenas: [
      'Uma lavadeira trabalha com duas tinas, uma para a lona de Ferro e outra para a da Seiva. A água das duas tem a mesma cor.',
      'Um mercenário troca a fita da companhia no braço sem tirar os olhos da bolsa do novo pagador.',
      'Dois pares se enfrentam numa estrada por um contrato, e um deles para no meio do golpe para ajudar o outro a levantar. Depois continuam.',
      'Uma mãe arranca o primeiro dente de leite do filho e o pendura no pescoço dele num cordão: "esse ninguém vende".',
      'Um recolhedor de luva vermelha trabalha cantarolando e para, educadamente, quando o morto ainda geme.',
      'Um capitão bêbado chora sobre a fita cortada de um par que morreu sem dispensa e levantou na manhã seguinte.',
      'Um menino de doze anos negocia o próprio preço com o comprador e consegue um odre de vinho a mais.',
      'Uma parteira velha canta para o rio vermelho, de cócoras na margem, como quem canta para um bebê.',
      'Um desertor de Ferro e um desertor da Seiva abrem juntos uma barraca de linguiça de duas bandeiras.',
      'O contador da ponte cobra uma peça para contar o que viu do outro lado e conta uma coisa diferente para cada freguês.',
      'O coveiro do acampamento enterra um morto, pede desculpa ao vizinho de cova por empurrá-lo um pouco e segue para o próximo.',
      'Uma companhia inteira se deita na lama quando passa o Pelotão Costurado. Não é respeito: deitar no chão salva.',
      'Um campeão grava na Lâmina do Círculo o nome do par morto e deixa um espaço ao lado, para o próprio nome.',
      'Um pagador imperial arredonda as baixas para cima e sorri: relatório rende verba.',
      'Uma mulher costura uma colcha com retalhos de estandartes dos dois lados e a vende como "bandeira da paz".',
      'Um mercenário velho tem trinta cicatrizes e sabe o preço que cobrou por cada uma.',
      'Na véspera do duelo, uma menina vende fitas de todas as companhias, para quem quiser torcer pelo lado que estiver ganhando.',
      'Um soldado morto, de pé na linha, segura uma carta que nunca entregou. Os vivos passam e leem por cima do ombro dele.'
    ]
  },

  /* ======================================================================
     ERMO BRANCO
     ====================================================================== */
  ermo_branco: {
    povo: 'fogueiros (a gente do Último Fogo e dos ermos do norte)',
    resumo: 'No Ermo Branco o inverno não termina, apenas descansa, e a vida inteira se organiza em volta de um fogo que não pode apagar. Os fogueiros são poucos, duros e calados: não sorriem, não conversam enquanto trabalham e medem tudo, até o afeto, em lenha. A Lei da Lenha, lida todo inverno de um couro gasto, diz que quando a lenha não chega ao degelo a aldeia conta as bocas, que a boca que sobra vai para o frio e que quem não é daqui pesa menos. Eles não delatam ninguém, como se faz em Durnhal: fazem pior, fazem juntos, em voz alta, e chamam de lei. E têm orgulho de novecentos invernos sem que o fogo apagasse, um orgulho que custou caro a muitos viajantes.',
    valores: [
      'O fogo antes de tudo: deixar apagar é o único crime sem perdão.',
      'A Lei da Lenha: é mais velha que todos e foi ela que manteve a aldeia viva.',
      'Fazer junto: o que é duro se decide em conselho, em voz alta, e ninguém carrega sozinho.',
      'Economia de calor: não se gasta lenha, nem palavra, nem riso.',
      'Os de dentro antes dos de fora: viajante vai embora na primavera; a aldeia fica.',
      'Medir: lenha com régua, sopa com concha marcada, parentesco no couro do Conselho.',
      'Aguentar calado: o frio suportado sem queixa é a maior prova de valor.'
    ],
    tabus: [
      'Deixar o fogo comum apagar, ou dormir na vigia.',
      'Responder ao fogo quando ele fala com quem vigia sozinho.',
      'Acender fogo no Poste do Frio, ou levar casaco a quem está amarrado nele.',
      'Acender a lareira da casa comprida do Conselho: lá dentro não se acende fogo, por respeito ao fogo de fora.',
      'Esconder lenha: quem esconde lenha esconde vida.',
      'Chorar fora de casa: choro é lenha desperdiçada.',
      'Dizer o nome de quem foi dado ao frio.',
      'Pisar nas cinzas do fogo comum, ou cuspir nelas.',
      'Sorrir para estranho: é prometer o que não se tem.',
      'No sul, dizem, comem os próprios velhos para passar o inverno; os fogueiros juram que nunca fariam isso e se ofendem com a comparação.'
    ],
    saudacoes: [
      '"Lenha?" — "Até o degelo." (a saudação de todo dia; a resposta, mesmo quando é mentira, é a mais educada)',
      '"Fogo aceso." (dito ao entrar numa casa)',
      'Mostrar as palmas das mãos ao fogo comum antes de cumprimentar qualquer pessoa: quem chega se apresenta primeiro ao fogo.',
      '"De qual banco?" (pergunta a alguém de outra família: de qual dos sete bancos da casa comprida você é?)',
      'Encostar a testa na testa do outro por um instante, para dividir o calor; só entre parentes.'
    ],
    despedidas: [
      '"Volta antes da neve."',
      '"Fica quente."',
      '"Leva fogo." E entrega-se a quem parte uma brasa numa lata de sebo, que ele deve manter acesa até chegar.',
      '"Até o degelo."',
      'Ninguém olha para trás ao sair da aldeia: quem olha para trás deixa o calor ali.'
    ],
    expressoes: [
      '"Dado ao frio." (morto, acabado, sem volta; e também: esquece isso)',
      '"Boca que sobra." (xingamento: inútil, peso morto, forasteiro)',
      '"Pele de sul." (xingamento: fraco, que reclama do frio)',
      '"Brasa morta!" (espanto ruim, desgraça)',
      '"Pelo couro!" (jura leve, pelo couro da Lei)',
      '"Escondeu lenha." (diz-se de quem é avarento ou desonesto)',
      '"Gelo na língua." (de quem fala demais e diz pouco; e também: cala a boca)',
      '"Tirou a preta." (azar grande, sorte de condenado)',
      '"Palmo de lenha." (pouca coisa, uma miséria)',
      '"Neve mansa." (tudo bem, sem problema)',
      'Falam em frases de três ou quatro palavras, sem verbo quando dá, e deixam silêncios longos que ninguém se sente obrigado a preencher.',
      'Contam a idade em invernos e o tempo em luas, e dividem o dia em "lenha da manhã" e "lenha da noite".'
    ],
    proverbios: [
      '"Quem esconde lenha esconde vida."',
      '"Viajante é viajante. O frio não pergunta o nome."',
      '"Aqui, choro é lenha desperdiçada."',
      '"O frio só leva quem está sozinho."',
      '"Viajante armado não conta: o frio também tem medo de espada."',
      '"Boca é boca, e boca de homem grande gasta mais lenha."',
      '"O inverno não termina; só descansa."',
      '"Fogo que fala não quer conversa: quer resposta."',
      '"Lenha cortada no verão aquece duas vezes."',
      '"Quem vigia sozinho vigia por todos."',
      '"A Lei é mais velha do que todos nós."',
      '"Neve não tem dono, mas tem conta."'
    ],
    juramentos: [
      '"Pelo fogo que não apagou." (a jura mais séria, de mão estendida para a fogueira comum, perto o bastante para queimar)',
      '"Que me deem ao frio se eu faltar."',
      '"Pelo couro." (jura sobre a Lei da Lenha, com a mão na arca do Conselho)',
      '"Pelos novecentos invernos."',
      'Jura-se também segurando uma brasa na palma pelo tempo de dizer a frase inteira; quem solta antes do fim não jurou.'
    ],
    forasteiros: 'Forasteiro em Último Fogo pode pedir lugar perto do fogo comum, e é só isso: ninguém oferece casa, quase ninguém oferece sopa, e ninguém pergunta o nome, porque o frio também não pergunta. O viajante desarmado é contado entre as bocas e, se o inverno for longo, é o primeiro a tirar a pedra da panela de barro; o armado é tratado com uma cortesia gelada e vigiado até a primavera. Quem chega trazendo lenha, sebo ou trenó é recebido quase como gente da casa.',
    nomes: {
      m: ['Arnor', 'Asgrim', 'Bard', 'Bersi', 'Dagur', 'Eyvind', 'Finnur', 'Grimolf', 'Gunnulf', 'Hallr', 'Halldor', 'Hrolf', 'Ingvar', 'Jorund', 'Ketil', 'Kolbein', 'Mord', 'Orm', 'Ragnvald', 'Steinar', 'Thorvald', 'Torkel', 'Ulfar', 'Vemund'],
      f: ['Alfhild', 'Asta', 'Bergljot', 'Dagrun', 'Eydis', 'Freydis', 'Gunnhild', 'Gyda', 'Halla', 'Hervor', 'Ingunn', 'Jorunn', 'Katla', 'Oddny', 'Ragna', 'Rannveig', 'Sigrid', 'Solveig', 'Svala', 'Thora', 'Torunn', 'Vigdis', 'Ylva', 'Yrsa'],
      sobrenomes: ['Geada', 'Lenhador', 'Pederneira', 'Fagulha', 'Tição', 'Rachalenha', 'Machado', 'Trenó', 'Cabreiro', 'Sebo', 'Pavio', 'Gelo-Fundo', 'Neve-Mansa', 'Lã-Grossa', 'Pinheiro-Preto', 'Fumeiro', 'Lareira', 'Borralho', 'Rescaldo', 'Acendalha', 'Brasa', 'Isca', 'Fornalha', 'Inverneiro']
    },
    aparencia: [
      'Metade do rosto curtida de vermelho pelo fogo e a outra metade branca de geada, de quem vigiou a fogueira comum.',
      'Barba e sobrancelhas cheias de gelo, que derretem e pingam quando a pessoa entra em casa.',
      'Rosto que não sorri, não por tristeza, mas como se nunca tivesse aprendido.',
      'Lã grossa em tantas camadas que a pessoa parece ter o dobro do tamanho.',
      'Dedos faltando, levados pelo frio, com os cotos enrolados em couro de cabra.',
      'Nariz e orelhas com manchas escuras de queimadura de gelo.',
      'Uma lata de sebo pendurada no pescoço, com uma brasa dentro.',
      'Uma régua de madeira entalhada pendurada no cinto, para medir lenha.',
      'Olhos apertados e cílios brancos de quem olha muito para a neve.',
      'Lábios e mãos rachados, untados de sebo de cabra.',
      'Botas de pele de cabra com o pelo para dentro, amarradas até o joelho.',
      'Machado de lenha nas costas, sempre, como outros levam espada.',
      'Cheiro de fumaça de pinho, de cabra e de sebo.',
      'Andar curto e pesado, sem balançar os braços, para não perder calor.',
      'Uma pulseira trançada de fiapos de lã de várias cores, achados presos nos espinhos da estrada.',
      'Cabelo trançado bem rente à cabeça e enfiado no capuz.',
      'Mãos grossas, de calos de machado em lugares onde espada não faz calo.',
      'Cordão de couro com sete nós no pescoço: mulher do Conselho da Brasa.'
    ],
    roupas: 'Lã de cabra em camadas, peles com o pelo para dentro e couro untado de sebo, nas cores da neve suja: branco, cinza, marrom. Todo mundo usa capuz forrado, luvas de dedo só e botas de pele até o joelho, e ninguém tira nada disso fora de casa, nem para cumprimentar. As mulheres do Conselho usam um cordão de couro com sete nós no pescoço, um para cada família, e os vigias do fogo vestem um avental de couro grosso para aguentar o calor de um lado só. Roupa colorida que vem de fora é desfeita e retecida em lã.',
    arquitetura: 'Último Fogo é um anel de casas de pedra em volta de uma fogueira do tamanho de uma casa, com as portas viradas para o fogo e as costas para o frio. As casas são meio enterradas, de paredes grossas de pedra e turfa congelada e telhado baixo coberto de neve, que também esquenta. Ao lado do fogo fica a casa comprida do Conselho, com sete bancos, um para cada família, e uma lareira no fundo que nunca é acesa. Além da última casa, onde a luz da fogueira acaba, fica o Poste do Frio, um tronco preto de gelo com cordas novas amarradas sobre cordas velhas.',
    oficios: [
      'Vigia do fogo (cada família, um dia por mês)',
      'Lenhador, que corta pinheiro preto a dias de distância',
      'Dono de trenó de lenha',
      'Pastor de cabras magras',
      'Cortador de gelo, para a água',
      'Medidor de lenha, que conta as toras com régua',
      'Curandeiro de queimadura de frio',
      'Estalajadeiro da Brasa que Resta',
      'Ferreiro sem fogo próprio, que trabalha na borda da fogueira comum',
      'Caçador de lobo do inverno',
      'Fazedor de sebo e de velas',
      'Guardiã do couro da Lei',
      'Conselheira da Brasa'
    ],
    comidas: [
      { n: 'Sopa de cabra', desc: 'Osso de cabra, sebo e neve derretida, fervidos na borda da fogueira comum. Sempre há, sempre rala, e cada casa recebe a sua medida numa concha marcada.' },
      { n: 'Carne de cabra congelada', desc: 'Cortada a machado em lascas finas, ainda dura, e comida crua, derretendo na boca. Aguenta o inverno inteiro pendurada do lado de fora.' },
      { n: 'Pão de cinza', desc: 'Massa de farinha grossa e sebo enterrada nas cinzas da fogueira comum até assar. Sai preto por fora e cheiroso por dentro, e quem acha cinza no dente agradece.' },
      { n: 'Queijo de cabra defumado', desc: 'Duro, salgado e escuro de fumaça de pinho. Um pedaço do tamanho de um dedo é o almoço de um lenhador.' },
      { n: 'Peixe do gelo', desc: 'Pescado por um buraco no gelo de um lago bem longe do lago dos rostos, onde ninguém pesca. Assado inteiro no espeto.' },
      { n: 'Tutano na brasa', desc: 'Osso de cabra rachado e posto na brasa; o tutano se come quente, com sal, nas noites mais frias.' },
      { n: 'Sebo doce', desc: 'Sebo de cabra batido com frutinhas vermelhas secas da tundra, guardado em bolinhas. As crianças ganham na noite mais escura.' }
    ],
    bebidas: [
      { n: 'Leite de cabra quente', desc: 'Pouco, grosso e fumegante, esquentado com uma pedra tirada do fogo. A bebida das manhãs.' },
      { n: 'Chá de agulha de pinheiro', desc: 'Agulhas de pinheiro preto fervidas, amargas e cheirosas, contra a doença de inverno que amolece os dentes.' },
      { n: 'Água de neve morna', desc: 'Neve derretida na borda do fogo, sempre morna, nunca fria: beber água fria é jogar calor fora.' },
      { n: 'Aguardente de leite', desc: 'Leite de cabra fermentado e congelado até separar a parte que não congela. Forte e azeda, servida só em casamento e em noite de Lei, num copinho de osso.' },
      { n: 'Sangue de cabra morno', desc: 'Bebido direto de um corte pequeno no pescoço da cabra, que depois se fecha, nos invernos em que não há mais nada.' }
    ],
    fe: {
      n: 'A Brasa-Mãe',
      desc: 'Os fogueiros não têm templo nem padre; têm o fogo. Chamam a fogueira comum de Brasa-Mãe e falam dela como de uma avó severa, que aquece quem a sustenta e que, dizem os velhos, fala com quem vigia sozinho, e é melhor não responder. Ninguém sabe dizer quando ela foi acesa: alguns velhos juram que ela já ardia quando os mortos ainda ficavam deitados, e outros, mais velhos, dizem que esse tempo nunca existiu. Cada família tem, uma vez por lua, "a sua lua", uma noite inteira sozinha diante do fogo, e o que acontece nessa noite não se conta a ninguém.',
      ritos: [
        'A vigia: cada família guarda o fogo um dia por mês e passa a vez com a frase "fogo aceso, lenha contada".',
        'A sua lua: uma vez por lua, uma família passa a noite sozinha diante da Brasa-Mãe; volta calada, e ninguém pergunta.',
        'A leitura da Lei: todo inverno, a anciã do Conselho lê a Lei da Lenha de um couro gasto, sem gaguejar, diante da aldeia inteira.',
        'A pedra da panela: quando a lenha não chega, os que não são da aldeia tiram, de mão fechada, uma pedra de uma panela de barro com pedras brancas e uma preta, e o estalajadeiro segura a vela.',
        'O casamento: a Lei é lida em voz alta para os noivos, que depois carregam juntos uma tora até o fogo comum e a jogam sem soltar as mãos.',
        'A última noite: o morto passa a noite deitado com os pés para a fogueira comum, para levar calor consigo.'
      ]
    },
    mortos: 'No Ermo o morto passa a última noite deitado com os pés para a fogueira comum, para levar calor, e de manhã o parente mais velho quebra os joelhos dele com o malho de rachar lenha, para que, se levantar, não ande. O corpo é levado ao gelo dos avós, um campo branco atrás da aldeia, e deitado de rosto para cima sob um monte de pedras, onde o frio o guarda melhor que qualquer cova. O cabelo do morto é queimado na Brasa-Mãe, para ele não sentir frio, e o nome dele não se diz até o degelo. Dos que foram dados ao frio ninguém cuida: o Poste não é cova, e os velhos dizem que o frio só leva quem está sozinho.',
    leis: [
      '"Quando a lenha não chega ao degelo, a aldeia conta as bocas. A boca que sobra vai para o frio, amarrada ao Poste, na noite mais escura. Quem não é daqui pesa menos." (a Lei da Lenha, lida todo inverno)',
      'Quem esconde lenha vai para o Poste ao anoitecer, ou é exilado sem trenó e sem casaco de reserva: se o frio quiser, o frio pega na estrada.',
      'A lenha confiscada é dividida por todas as casas, contada com régua.',
      'A Lei de Último Fogo não aceita fogo sem vigia: se uma família adoece, outra fica no lugar dela.',
      'Viajante armado não entra na conta das bocas; o desarmado tira a pedra.',
      'Quem tira a pedra preta pode ser trocado por quem se oferecer, desde que entregue as armas: boca é boca.',
      'É proibido acender fogo no Poste do Frio.',
      'O parentesco vale o que está escrito no couro do Conselho, e nada mais.',
      'A família que deixou o fogo apagar foi dada ao frio inteira, e a Lei diz que assim será de novo.'
    ],
    castigo: {
      furto: 'Quem rouba numa aldeia do Ermo rouba calor: devolve o dobro em lenha cortada e passa uma noite amarrado ao Poste do Frio, de casaco mas sem fogo; de manhã, o Conselho decide se ele volta a ser contado entre as bocas.',
      furtoGrave: 'Roubo de lenha, de sebo ou de comida de inverno: o ladrão é amarrado ao Poste na noite mais escura, sem casaco, ou exilado sem trenó na estrada branca, e o que ele tinha é dividido pelas casas, medido com régua.',
      pena: 'tronco',
      multa: 2
    },
    musica: 'No Ermo quase não se canta, porque canto gasta fôlego, e fôlego é calor. A música que existe é a das toras estalando, do vento nas pedras e de uma única canção longa, de versos curtos, que a vigia murmura para não dormir e que cada família continua de onde a outra parou. Nos casamentos há tambor de pele de cabra batido devagar, e nas noites de Lei a aldeia inteira bate os pés no chão congelado em compasso, sem dizer nada. Os velhos dizem que antigamente se cantava e se contava história em volta do fogo toda noite, mas ninguém lembra das letras.',
    cancoes: [
      { n: 'A Canção da Vigia (cada família continua de onde a outra parou)', versos: ['Fogo aceso. Lenha contada.', 'Neve na porta. Ninguém na estrada.', 'Se ela falar, não diz nada.', 'Fogo aceso. Lenha contada.'] },
      { n: 'Canção do Trenó', versos: ['Puxa, puxa, que o pinheiro é longe,', 'puxa, puxa, que a noite se esconde.', 'Uma tora é um dia, duas toras é sono,', 'três toras de volta e o inverno sem dono.'] },
      { n: 'Ninar da Noite Mais Escura', versos: ['Dorme perto, que o frio é grande,', 'dorme junto, que a noite é longa.', 'Quem dorme sozinho o frio leva embora,', 'quem dorme abraçado vê a aurora.'] }
    ],
    festas: [
      { id: 'ermo_degelo', n: 'O Degelo', dia: 75, dur: 3, desc: 'No fim da primavera do norte, quando a neve amolece nas bordas e o inverno vai descansar.', costume: 'A aldeia sai do anel de casas pela primeira vez em meses, os nomes dos mortos do inverno voltam a ser ditos em voz alta, e os viajantes que sobreviveram são mandados embora com uma brasa numa lata. É também quando os mortos do gelo dos avós amolecem e às vezes tentam andar, e os homens passam as noites de malho na mão.', precos: -10, perigo: 1 },
      { id: 'ermo_trenos', n: 'A Volta dos Trenós', dia: 230, dur: 2, desc: 'No meio do outono, quando os trenós de lenha voltam dos bosques de pinheiro preto, a dias de distância.', costume: 'A lenha é medida com régua diante do Conselho e empilhada em volta do anel de casas. É a única vez no ano em que os fogueiros parecem contentes: o estalajadeiro serve aguardente de leite, e a aldeia faz a conta das bocas em voz alta, para saber se neste ano alguém vai sobrar.', precos: 5, perigo: 0 },
      { id: 'ermo_escura', n: 'A Noite Mais Escura', dia: 315, dur: 1, desc: 'A noite mais longa do inverno, quando a Lei da Lenha é lida e, se a conta não fechar, cumprida.', costume: 'O Conselho da Brasa sai da casa comprida em fila, com a anciã na frente. As crianças ganham sebo doce e dormem todas juntas na casa comprida, de lareira apagada. Quem não é da aldeia passa a noite acordado, com as armas à vista.', precos: 30, perigo: 2 }
    ],
    moeda: {
      po: 'brasa',
      pp: 'geada',
      pc: 'lasca',
      nota: 'No Ermo a moeda de verdade é a lenha, medida em palmos com a régua do Conselho: um palmo de lenha vale mais que uma bolsa de ouro em pleno inverno e quase nada no degelo, e os preços sobem e descem com a altura da pilha. Também se paga em sebo, em lã e em dias de vigia. As moedas de Ferro que vieram da Torre de Vigia do Norte ficam na arca do Conselho, e só os mascates do sul as aceitam de volta.'
    },
    estrada: [
      'Neve sem som até o horizonte, e o céu da mesma cor da neve: não se sabe onde um termina e o outro começa.',
      'A respiração congela na barba e forma pingentes que tilintam a cada passo.',
      'Pegadas fundas começam do nada, no meio do campo branco, e seguem em linha reta para o norte.',
      'Uma aurora verde se abre no céu como um olho e fica olhando.',
      'Pinheiros pretos carregados de neve se dobram até o chão, como gente rezando.',
      'Um trenó de lenha abandonado, de carga intacta, sem cabras e sem condutor.',
      'Um monte de pedras à beira da trilha, do tamanho de um homem deitado, com uma lata de sebo vazia em cima.',
      'Um lobo branco observa de uma colina, imóvel, e quando o vento muda ele já não está lá.',
      'O frio entra pelas costuras das luvas e transforma os dedos em madeira.',
      'Um lenhador de machado nas costas passa puxando um trenó, sem cumprimentar, e só diz "lenha?" quando já está longe.',
      'Uma cachoeira congelada inteira, de cima a baixo, com bolhas de ar presas dentro como olhos.',
      'Um poste velho fincado sozinho no meio do nada, com cordas podres e uma dúzia de marcas a faca.',
      'O sol nasce tarde, baixo e sem calor, e se põe antes que alguém se acostume com ele.',
      'Uma casa de pedra meio enterrada na neve, de chaminé fria e porta aberta. Lá dentro, os pratos ainda estão postos na mesa.',
      'Um corvo com um olho de gente no lugar de um dos seus pousa num galho e acompanha a passagem do grupo.',
      'A neve estala sob as botas com um som de osso.',
      'Ao longe, uma única luz no meio do branco: o Último Fogo, a única luz que existe no Ermo.',
      'Uma fileira de cabras magras atravessa a trilha, guiada por uma menina que não sorri e não acena.',
      'Um vento de lado enche o rosto de agulhas de gelo e para de repente, como se tivesse se cansado.',
      'Rastros de muitos pés diferentes que andam como um só, todos no mesmo passo.',
      'Um machado cravado num tronco de pinheiro, com a lâmina coberta de gelo e o cabo gasto de mãos.',
      'Um lago congelado à esquerda da trilha. Ninguém do Ermo olha para ele, e quem olha vê alguma coisa olhando de volta debaixo do gelo.',
      'Neve azulada nas sombras e dourada no pouco sol, e nenhuma cor viva em lugar nenhum.',
      'Um marco de Ferro tombado na neve, com a distância até a Torre de Vigia do Norte gravada e um ninho de pássaro dentro da coroa.',
      'Uma fogueira apagada, com os restos de uma tora que não queimou inteira e a marca de alguém que dormiu ali abraçado a si mesmo.',
      'O silêncio é tão grande que se ouve o próprio sangue no ouvido.',
      'Uma árvore se parte ao meio com o gelo, num estalo que ecoa por um minuto inteiro.',
      'Um mascate do sul passa no sentido contrário, enrolado em seis mantas, e jura que nunca mais volta.',
      'Fiapos de lã, de seda e de burel presos num arbusto de espinho, tremendo ao vento.',
      'O caminho é marcado por estacas pintadas de preto a cada cem passos; onde falta uma, falta também a vontade de seguir.'
    ],
    noite: [
      'O frio desce de uma vez, como uma tampa, e o fogo do acampamento encolhe.',
      'Lobos uivam em três tons diferentes, e depois vem um quarto uivo, que não é de lobo.',
      'A aurora verde fica no céu a noite inteira, e ninguém consegue dormir de costas para ela.',
      'Quem vigia sozinho ouve o fogo estalar em palavras e lembra que é melhor não responder.',
      'A neve cai sem som e apaga em meia hora as pegadas de quem saiu do círculo.',
      'De madrugada, passos na neve em volta do acampamento: muitos pés, num passo só, devagar.',
      'Todos dormem encostados uns nos outros, sem vergonha, porque no Ermo quem dorme sozinho não acorda.',
      'O couro das mochilas congela duro como madeira, e as botas precisam dormir dentro das mantas.',
      'Lá pelas tantas, um estalo enorme do gelo de um lago distante, como uma porta batendo.',
      'O céu limpo mostra estrelas demais, frias e pontudas, que não esquentam nada.',
      'Uma voz chama de longe, pedindo para chegar perto do fogo, e diz que da última vez não cabia.',
      'A lenha queima mais depressa do que devia, e a pilha da noite acaba antes do amanhecer.',
      'O frio faz os dentes doerem e os sonhos ficarem lentos, brancos e sem gente.',
      'Perto do amanhecer, o fogo quase apaga sozinho, e quem acorda primeiro sopra as brasas com o coração na boca.'
    ],
    estalagem: [
      'O estalajadeiro mede com uma régua cada tora antes de jogar na lareira, e anota.',
      'Na Brasa que Resta, a sopa vem na medida de uma concha marcada, e quem quer mais paga em lenha.',
      'Os fregueses sentam virados para a lareira e de costas uns para os outros, e ninguém acha isso estranho.',
      'Ninguém conversa enquanto come. Depois de comer, também não.',
      'Um viajante do sul tira as luvas para se esquentar, e os fogueiros olham para as mãos dele como quem avalia lenha.',
      'Numa prateleira, uma panela de barro tampada que ninguém toca, e todos sabem o que tem dentro: pedras brancas e uma preta.',
      'Uma velha dá sopa a quem acaba de chegar, a única na aldeia que faz isso, e os outros a olham como quem olha uma desperdiçadora.',
      'O estalajadeiro pergunta ao forasteiro se ele está armado antes de perguntar o nome, e anota a resposta.',
      'Um lenhador conta em quatro palavras que achou na trilha um trenó carregado e sem ninguém. A sala inteira para de mastigar.',
      'Os quartos não têm fogo próprio: dorme-se de manta no chão do salão, encostados uns nos outros, em volta da única lareira.',
      'Uma criança olha para os viajantes sem sorrir e conta-os em voz baixa, apontando com o dedo.',
      'O estalajadeiro aceita uma espada como pagamento de três noites e a pesa nas mãos como quem pesa lenha.',
      'Quando a porta abre, o frio entra antes da pessoa, e a sala inteira grita a mesma palavra: "porta!".',
      'Na véspera da leitura da Lei, a estalagem fica cheia de viajantes desarmados que de repente querem comprar uma faca.',
      'A aguardente de leite é servida em copinho de osso, e quem bebe tem de dizer de que banco é.'
    ],
    lendas: [
      'O Frio Paciente: no norte há uma coisa que espera e não tem pressa nenhuma, porque o inverno é dela. Aldeias inteiras foram encontradas sentadas à mesa, congeladas no meio do jantar, com o fogo ainda aceso.',
      'O Comensal da Neve: os que foram dados ao frio se levantaram e fizeram o que gente com frio faz, se abraçaram. Andam juntos, muitos pés num passo só, e abraçam as portas das famílias que tiraram as pedras.',
      'O Lago dos Rostos: debaixo do gelo de um lago ao norte há milhares de rostos olhando para cima, e dizem que um deles é sempre o de quem está olhando.',
      'A Guarnição que Ninguém Rendeu: na Torre de Vigia do Norte, os soldados de Ferro morreram em posição de sentido e continuam de guarda, porque ninguém os rendeu. Pedem senha a quem passa.',
      'O Banco Vazio: a última família que deixou o fogo apagar foi dada inteira ao frio. O banco dela na casa comprida continua lá, e ninguém senta.',
      'A Brasa que Fala: o fogo de Último Fogo fala com quem vigia sozinho, e quem responde fica devendo alguma coisa que não sabe o que é.',
      'Os Olheiros: os corvos do Ermo comeram os olhos da guarnição da Torre e agora veem com eles, e contam aos mortos tudo o que se passa na estrada.',
      'A Pedra da Casa Mais Velha: debaixo da lareira da casa mais velha de Último Fogo há uma inscrição numa língua que ninguém fala, com um desenho de chamas com rosto. Os velhos dizem que aquilo é mais velho que o frio; os mais velhos dizem que nada é mais velho que o frio.'
    ],
    pequenas: [
      'Uma família inteira vigia o fogo comum de turno em turno, e ninguém dela fala o dia todo.',
      'Um menino aprende a medir lenha com régua antes de aprender a contar até dez.',
      'Dois noivos carregam juntos uma tora até a fogueira e a jogam sem soltar as mãos, e queimam os dedos, e não soltam.',
      'Uma velha guarda numa caixa de osso de cabra uma coisa que não mostra a ninguém, e diz que é a coisa mais quente que tem.',
      'Um lenhador volta da floresta com dois dedos a menos e diz só: "pinheiro bom".',
      'A família da vez volta da sua lua diante do fogo, calada, e nos dias seguintes a mãe não lembra o nome da cabra preferida.',
      'Um viajante do sul tenta fazer os fogueiros rirem e só consegue que um deles anote o nome dele num pedaço de couro.',
      'Uma criança se senta no banco vazio da casa comprida, e a mãe a tira de lá pela orelha sem dizer uma palavra.',
      'Um homem empresta o machado ao vizinho e cobra em lenha a lasca que a lâmina perdeu.',
      'Na noite mais escura, as crianças dormem todas juntas na casa comprida, e os adultos ficam do lado de fora, de vigia.',
      'Uma mulher descobre lendo o couro do Conselho que tem um irmão que não conhece, e vai até a casa dele só para olhar.',
      'Um caçador traz um lobo do inverno nas costas, e a pele é dividida em sete partes, uma para cada banco.',
      'Um viajante armado ri da Lei da Lenha na estalagem; no dia seguinte, a régua do estalajadeiro mede a lenha dele com muito mais cuidado.',
      'Um velho passa a tarde talhando estacas pretas para marcar o caminho, porque o caminho some toda semana.',
      'Ao amanhecer, alguém encontra cordas cortadas no Poste do Frio, e a aldeia inteira passa o dia sem olhar para ninguém.',
      'Uma moça raspa o gelo da janela com a unha para ver o fogo comum, e a avó manda parar: janela riscada deixa o frio entrar.',
      'Os fogueiros mostram as palmas ao fogo antes de se cumprimentarem uns aos outros.',
      'Um desertor de Ferro vive no Ermo há dez anos; a marca ainda está no peito dele, e ele diz que é a única coisa quente que trouxe do sul.'
    ]
  },

  /* ======================================================================
     SAHRIM
     ====================================================================== */
  sahrim: {
    povo: 'sahrinos (o povo dos espelhos, que paga em lembranças)',
    resumo: 'Em Sahrim a areia vira vidro e o passado vira imposto: cada cidadão paga ao Imperador Sem Rosto um ano de lembranças a cada década, e o espelho escolhe qual. É um povo silencioso, polido e burocrático, que não chora em público porque chorar é desperdício, que olha os espelhos de relance com medo de se reconhecer e que tem formulário em três vias para esquecer qualquer coisa. Os que pagam demais viram Vazios, gente gentil e sem passado, e por isso todo sahrino borda o próprio nome por dentro da manga, para nunca virar um bem sem dono. Debaixo da ordem perfeita corre um povo que lembra escondido, de boca em boca, porque boca o Imperador não alcança.',
    valores: [
      'Discrição: falar baixo, não chorar, não rir alto, não discutir em público.',
      'O nome registrado: ter o nome escrito e saber dizê-lo é o que separa gente de coisa.',
      'Esquecer bem: uma dor sem rosto dá para carregar, e quem esquece de boa vontade é chamado de generoso.',
      'Paciência de repartição: todo pedido tem prazo, e todo prazo é longo.',
      'Cuidar dos Vazios da família: o filho diz o próprio nome à mãe toda manhã.',
      'Polimento: casa, rua e rosto limpos como espelho.',
      'Entre os que lembram, escondidos: guardar os nomes que foram apagados.'
    ],
    tabus: [
      'Chorar em público: é desperdício, e custa um ano de multa.',
      'Olhar um espelho do Tributo por mais tempo que um suspiro: quem olha demais acaba sonhando a vida dos outros.',
      'Perguntar, pesquisar ou falar de Qal-Vitra: os espelhos ficam escuros.',
      'Gravar um nome proibido num espelho.',
      'Dizer "eu lembro" com orgulho diante da guarda dos espelhos.',
      'Andar sem o nome bordado na manga.',
      'Deixar espelho descoberto em casa durante a noite: vira-se para a parede ao deitar.',
      'Dar a alguém um frasco de lembrança sem selo.',
      'Chamar um Vazio de coisa: é a lei que chama, nunca a família.',
      'Cantar cantiga de ninar perto de uma mãe Vazia: ela passa a noite procurando o filho.'
    ],
    saudacoes: [
      '"Que o espelho escolha o teu pior ano." (a bênção de todo dia: que o Tributo leve o que você quer esquecer)',
      '"Teu nome?" E responde-se dizendo o nome completo, devagar, como quem treina para não esquecer.',
      'Tocar a manga esquerda, onde o nome está bordado, e depois a testa.',
      '"Com selo." (saudação de mercador: tudo em ordem, tudo legal)',
      'Entre os que lembram, em voz baixa: "Ainda?" E a resposta é "Ainda."'
    ],
    despedidas: [
      '"Amanhã, se eu lembrar." (até logo; e também: talvez)',
      '"Leva teu nome."',
      '"Que a prata não te veja."',
      'Dizer o nome do outro em voz alta ao se despedir, para que ele leve ao menos isso.',
      '"Década leve." (boa viagem a quem vai pagar o Tributo)'
    ],
    expressoes: [
      '"Vazio!" (xingamento cruel: gente sem cabeça, que esquece tudo)',
      '"Filho de ninguém." (xingamento: sem registro, sem família; é a fórmula dos coletores para quem perdeu os pais da memória)',
      '"Espelheiro." (delator, puxa-saco do Tributo)',
      '"Desperdício!" (dito a quem se emociona demais, meio brincadeira, meio ameaça)',
      '"Pela prata!" (espanto)',
      '"Isso é coisa de três vias." (assunto que não vai se resolver nunca)',
      '"Catalogar e selar." (encerrar o assunto, esquecer)',
      '"Mel no frasco." (lembrança boa; e também mentira bonita)',
      '"Que dia bonito." (dito com ironia sobre algo terrível; é o que dizem os que foram apagados em público)',
      '"Que o espelho escolha o dia do teu casamento." (praga pesada)',
      'Falam baixo, em frases polidas e cheias de condições: "se bem me lembro", "pelo que restou", "salvo engano".',
      'Contam a vida em décadas pagas: "estou na quarta década", "já paguei três anos".'
    ],
    proverbios: [
      '"O tributo é o tributo."',
      '"Uma dor sem rosto dá para carregar."',
      '"Lembrança no escuro azeda."',
      '"A lei não precisa de quem a fez; precisa só de quem a cumpra, e escriba é o que não falta."',
      '"Tudo legal, tudo com selo."',
      '"Boca o Imperador não alcança."',
      '"Um ano por um ano."',
      '"Gnomo não persegue. Gnomo anota."',
      '"Quem olha muito para a prata acaba sonhando a vida dos outros."',
      '"Água se divide; lembrança, não."',
      '"Areia polida vira espelho; gente polida vira Vazio."',
      '"Quem tem nome bordado não é bem sem dono."'
    ],
    juramentos: [
      '"Pelo meu nome, enquanto eu tiver."',
      '"Que o espelho leve este dia se eu mentir."',
      '"Com selo e com prata." (jura de contrato, diante de escriba)',
      '"Pelos nomes do Caminho." (jura dos que lembram, nunca dita em voz alta)',
      'Jura-se também com a mão sobre a própria manga bordada; quem jura em falso, dizem, esquece o próprio nome primeiro.'
    ],
    forasteiros: 'Estrangeiro em Sahrim é recebido com polidez impecável e um formulário: na entrada de Mil Espelhos paga o Pedágio do Dia, um dia de lembranças à escolha do espelho, e recebe um selo que deve mostrar a cada guarda dos espelhos. Os sahrinos não fazem perguntas pessoais, não tocam e não sorriem demais, mas observam com atenção de escriba, e no Bairro dos Polidores desconfiam de quem chega bem vestido, porque quem chega bem vestido costuma vir cobrar. Pesquisador com credencial do Arquivo não paga pedágio: produz.',
    nomes: {
      m: ['Anwar', 'Azim', 'Darim', 'Fadil', 'Hakim', 'Halim', 'Harun', 'Ilyas', 'Imran', 'Jamil', 'Karim', 'Khalil', 'Latif', 'Mahir', 'Malik', 'Munir', 'Nabil', 'Nasim', 'Qasim', 'Rafiq', 'Rashid', 'Sabir', 'Tahir', 'Zafir'],
      f: ['Amira', 'Basma', 'Dunya', 'Farida', 'Ghada', 'Hadil', 'Hala', 'Inas', 'Jamila', 'Karima', 'Layla', 'Lubna', 'Maysa', 'Nawal', 'Nisrin', 'Rania', 'Salma', 'Samira', 'Sawsan', 'Talia', 'Thurayya', 'Warda', 'Yara', 'Zahra'],
      sobrenomes: ['Polidor', 'Velado', 'Ferrete', 'do Poço', 'Vidreiro', 'Areeiro', 'Prateado', 'Selado', 'do Canal', 'Ampulheta', 'Caravaneiro', 'Tamareira', 'Salineiro', 'Miragem', 'das Dunas', 'Cristal', 'Escrivão', 'do Oásis', 'Brunido', 'Vitral', 'Azulejo', 'Quartzo', 'Sereno', 'Lavareia'],
      extra: {
        povo: 'gnomos do Arquivo de Areia (nomes secos, curtos; sobrenomes de papelaria)',
        m: ['Bertolf', 'Dalvin', 'Ezzo', 'Fennick', 'Gildo', 'Ilvo', 'Mirko', 'Nubbel', 'Quillo', 'Tibbe', 'Wendo', 'Orrin'],
        f: ['Bimba', 'Dilla', 'Ebbe', 'Filli', 'Gretta', 'Lirra', 'Mabbe', 'Nissa', 'Pippa', 'Tessel', 'Wibba', 'Zilla'],
        sobrenomes: ['Frasco', 'Lacre', 'Rótulo', 'Índice', 'Etiqueta', 'Lombada', 'Carimbo', 'Fichário', 'Pena-Fina', 'Rolha']
      }
    },
    aparencia: [
      'Roupa branca e limpa, sem uma mancha, porque mancha é lembrança que ficou.',
      'O nome bordado em linha escura por dentro da manga esquerda, às vezes com os nomes dos pais logo embaixo.',
      'Olhos que desviam de qualquer superfície brilhante, por hábito.',
      'Rosto parado e educado, sem lágrima, de quem aprendeu a não chorar em público.',
      'Mãos de polidora, de unhas gastas e dedos lisos e prateados de pó de polir.',
      'Turbante gasto de caravaneiro, desbotado de sol.',
      'Véu leve sobre o rosto, contra a areia e contra os espelhos.',
      'Luvas brancas de escriba, imaculadas.',
      'Vazio de sorriso gentil e olhar sem fundo, que pergunta a mesma coisa duas vezes.',
      'Coletor do Tributo vestido de branco, com um espelho de prata emoldurado nas costas como escudo.',
      'Guarda Polida de armadura espelhada, na qual quem olha não se vê: vê outra coisa.',
      'Pele queimada de sol e olhos apertados de areia.',
      'Um frasquinho de vidro do tamanho de um dedo pendurado no pescoço, com uma névoa cor de mel dentro.',
      'Lábios rachados de sede e um cantil bem cuidado no cinto.',
      'Gnomo do Arquivo de óculos de lente grossa, luvas brancas e caderninho na mão.',
      'Uma letra pequena tatuada no pulso, a inicial de alguém que a pessoa já não lembra quem é.',
      'Cabelo penteado com cuidado pelos dedos de outra pessoa, como os Vazios fazem uns com os outros.'
    ],
    roupas: 'Linho branco e algodão leve, em camadas soltas que deixam o vento passar e a areia sair, e véus para o rosto nas tempestades. O branco é a cor da cidade, e roupa manchada é malvista, porque mancha é lembrança que ficou. Todo sahrino borda o próprio nome por dentro da manga esquerda e, quando pode, os nomes dos pais logo abaixo; é a primeira coisa que uma mãe ensina a filha a costurar. Os ricos usam fio de prata na barra, os escribas usam luvas brancas, e os Vazios usam o que os outros lhes vestem.',
    arquitetura: 'Mil Espelhos é toda de vidro polido e prata, até as pedras da rua, e os espelhos das avenidas não mostram quem passa, mostram lembranças que alguém já pagou. Atrás das avenidas, o povo mora em casas baixas de tijolo de barro caiado, de janelas pequenas e pátio interno com cisterna, onde os espelhos domésticos ficam virados para a parede à noite. Nos oásis, tendas de lã de camelo cercam um poço de pedra, e uma casa de porta pintada serve de estalagem. Toda casa tem, ao lado da porta, uma tabuleta com os nomes de quem mora nela, refeita a cada década.',
    oficios: [
      'Polidora de espelho',
      'Escriba do Tributo',
      'Coletor do Tributo',
      'Vidreiro',
      'Lavador de areia para vidro',
      'Cambista de lembranças, com selo ou sem',
      'Caravaneiro de sal e de água',
      'Bordadeira de nomes',
      'Guardador de Vazios, que cuida dos que pagaram demais por uma moeda ao dia',
      'Leitor do céu, que prevê tempestade de areia',
      'Arquivista (gnomo do Arquivo de Areia)',
      'Pastor de cabras de oásis',
      'Recitador, que guarda nomes de cor, às escondidas',
      'Vendedor de água por copo'
    ],
    comidas: [
      { n: 'Tâmaras', desc: 'A comida de todo dia e de todo caminho: tâmaras secas prensadas em tijolos, levadas no bolso.' },
      { n: 'Pão de areia', desc: 'Pão chato assado enterrado na areia quente, debaixo das brasas, e sacudido antes de comer. Sempre sobra um grão de areia, e dizem que é para lembrar de onde veio.' },
      { n: 'Ensopado de lentilha com cominho', desc: 'Grosso e amarelo, cozido devagar em panela de barro. Prato de pátio, comido em silêncio.' },
      { n: 'Carne de camelo seca ao sol', desc: 'Cortada em tiras e pendurada nos telhados; mastiga-se o dia inteiro nas caravanas.' },
      { n: 'Coalhada de cabra com mel', desc: 'Servida a quem volta do Escritório do Tributo, porque o doce, dizem, ajuda a não sentir falta do ano que foi embora.' },
      { n: 'Gafanhoto torrado', desc: 'Petisco dos bairros pobres e dos oásis, vendido em cone de papel com sal.' },
      { n: 'Doce de gergelim', desc: 'Barra de gergelim e mel que a criança ganha no dia em que aprende a bordar o próprio nome.' }
    ],
    bebidas: [
      { n: 'Chá de lótus', desc: 'Pálido, perfumado e calmante. Serve-se nas visitas e também no rito de tirar lembranças, e por isso os desconfiados nunca aceitam a segunda xícara.' },
      { n: 'Água por copo', desc: 'Vendida nas esquinas em copos de vidro e nunca oferecida de graça, a não ser pelos Vazios, que oferecem sempre.' },
      { n: 'Chá preto com cardamomo', desc: 'Forte, doce e fervendo, servido em copinhos de vidro. A bebida das conversas de negócio.' },
      { n: 'Leite de camela azedo', desc: 'A bebida das caravanas e dos oásis, salgada e espessa.' },
      { n: 'Licor de tâmara', desc: 'Doce e forte, bebido em casa de janela fechada, porque bêbado chora, e choro em público custa um ano.' }
    ],
    fe: {
      n: 'A Prata e o Nome',
      desc: 'Sahrim não reza a nada que se possa ver, porque o Imperador não tem rosto e o que ele cobra não se toca. A fé oficial é o próprio Tributo, que os escribas descrevem como caridade: o povo esquece para que o passado continue guardado em frascos, catalogado e preservado, e quem esquece de boa vontade é chamado de generoso. Por baixo dela corre uma fé de boca, sem templo nem escrito, a dos que lembram, que guardam de cor os nomes apagados e acreditam que nome dito em voz alta não morre. As velhas dos oásis acrescentam uma terceira, mais simples: que toda pessoa tem um ano que o espelho nunca consegue levar, e que é nele que a gente mora quando esquece todo o resto.',
      ritos: [
        'O bordado do nome: aos sete anos, a criança borda o próprio nome por dentro da manga esquerda, com a mãe guiando a mão, e ganha um doce de gergelim.',
        'O nome da manhã: o filho de uma mãe Vazia diz a ela o próprio nome toda manhã, e ela responde "que nome bonito".',
        'O Tributo da década: diante do Grande Espelho, em fila, cada cidadão paga em silêncio o seu ano, olhando a prata até ela escolher.',
        'O espelho virado: ao deitar, os espelhos da casa são virados para a parede, para que não peguem nada durante o sono.',
        'O Caminho: os que lembram recitam de cor, em ordem, os nomes de quem morreu, como uma oração; quem erra um nome recomeça do primeiro.',
        'O livro do oásis: no Oásis dos Vazios, alguém escreve todo dia, no alto de uma página, a data e os nomes de quem chegou esquecido.'
      ]
    },
    mortos: 'O morto sahrino é lavado com areia, nunca com água, enrolado em linho branco e levado ao Escritório do Tributo para a última conta: os escribas recolhem num frasco o que restou das lembranças dele, e a família recebe um recibo com selo, que é enterrado junto com o corpo nas dunas. O povo diz que morto esvaziado não levanta, porque não lembra o caminho de casa, e que os que andam pelo deserto são os que esconderam lembrança. Quem não pode pagar a taxa sussurra a vida do morto num pote de areia e enterra o pote longe do corpo, para que ele não o encontre. Os que lembram fazem o contrário: dizem o nome do morto em voz alta todo ano, no mesmo dia, para que ele não precise voltar para buscá-lo.',
    leis: [
      'Todo cidadão paga um ano de lembranças a cada década, e o espelho escolhe qual; é permitido pagar por outro, um ano por um ano.',
      'Chorar em público é desperdício em via pública: um ano de multa.',
      'Roubo de lembrança é crime contra o Tributo, e a pena é pagar o Tributo em dobro.',
      'Gravar nome proibido num espelho é crime contra a Memória, e se paga com apagamento diante do Grande Espelho.',
      'Quem não tem nome nem memória é bem sem dono e pode ser registrado por quem chegar primeiro, com carta de posse e selo; mas o Vazio que tem o nome escrito no registro e sabe dizê-lo quando perguntado é gente.',
      'Estrangeiro paga o Pedágio do Dia na entrada da capital; fraude no pedágio custa uma semana.',
      'Vender a própria lembrança é legal, se o Tributo já estiver pago e o frasco tiver selo.',
      'Consulta a registro antigo se faz por formulário em três vias, com prazo de resposta de quarenta dias.'
    ],
    castigo: {
      furto: 'O ladrão paga em lembranças: o dobro do valor roubado, convertido pelo escriba em dias de memória e cobrado diante de um espelho do Tributo, que escolhe quais. A vítima pode ficar com os frascos, se quiser.',
      furtoGrave: 'Roubo de frasco, de selo ou de lembrança: o Tributo em dobro, dez anos de uma vez, e quem sai do Escritório raramente lembra o caminho de casa. Quem rouba de novo é apagado em público diante do Grande Espelho.',
      pena: 'multa',
      multa: 2
    },
    musica: 'Em Sahrim a música é feita para não incomodar: alaúdes de corda de tripa tocados baixo, flautas de vidro que soam como vento numa garrafa, e canções sem refrão, porque refrão é coisa que se aprende de cor, e o que se aprende de cor pode ser cobrado. Nos pátios, as mulheres cantam enquanto polem, num murmúrio que acompanha o movimento do pano. A música proibida é a dos que lembram, a Canção do Caminho, uma lista de nomes cantada em ordem, em que cada nome é uma curva, e quem erra um nome vira mais um nome.',
    cancoes: [
      { n: 'Canção da Polidora', versos: ['Pano na prata, prata no pano,', 'tira o meu rosto, deixa o teu ano.', 'Quanto mais brilha, menos eu sou,', 'quanto mais limpo, mais longe eu vou.'] },
      { n: 'Ninar do Nome na Manga', versos: ['Dorme, que o teu nome está costurado,', 'linha de mãe não sai do teu lado.', 'Se a prata perguntar quem você é,', 'mostra a manga e fica de pé.'] },
      { n: 'Canção do Caminho (só o começo; o resto são nomes)', versos: ['O primeiro nome é a porta,', 'o segundo é a curva torta.', 'Quem esquece um volta ao chão,', 'quem lembra todos sai pela mão.'] }
    ],
    festas: [
      { id: 'sahrim_agua', n: 'Dia da Água', dia: 100, dur: 2, desc: 'No começo do verão, quando chegam a Mil Espelhos as grandes caravanas de água e de sal.', costume: 'A água é vendida pela metade do preço na praça, e por dois dias é permitido rir alto na rua, desde que seja de alegria. As famílias enchem as cisternas dos pátios e lavam os espelhos da casa com a água da primeira caravana.', precos: -15, perigo: 0 },
      { id: 'sahrim_tributo', n: 'A Festa do Tributo', dia: 180, dur: 3, desc: 'No meio do ano, a cidade inteira faz fila diante do Grande Espelho da praça, da altura de cinco homens, e quem completou uma década paga o seu ano.', costume: 'A fila é silenciosa e dura três dias. Quem sai do espelho ganha coalhada com mel das mãos de um escriba e não deve ser perguntado sobre nada. À noite, as famílias se reúnem no pátio e cada um diz o próprio nome em voz alta, só para conferir.', precos: 15, perigo: -1 },
      { id: 'sahrim_paredes', n: 'Noite dos Nomes nas Paredes', dia: 300, dur: 1, desc: 'Uma noite do inverno que não está em calendário nenhum, mas que todos conhecem.', costume: 'Ao amanhecer, as paredes de vidro da cidade aparecem cobertas de nomes escritos a carvão, de gente apagada e de aldeias que não existem mais. A guarda passa o dia raspando. O povo passa o dia fingindo que não lê.', precos: 0, perigo: 1 }
    ],
    moeda: {
      po: 'olho (a peça de ouro de face polida, em que dá para se ver)',
      pp: 'espelhinho',
      pc: 'grão (de areia, que é o que vale)',
      nota: 'Em Sahrim, além do metal, circula lembrança: frascos do tamanho de um dedo, com selo e etiqueta caprichada, valem de três moedas a uma fortuna, e muita gente fala de preço em tempo ("isto custa uma tarde"). Água se paga por copo e é a única coisa que ninguém vende fiado. Todo contrato passa por escriba, com selo e em três vias, e mercadoria sem selo é desprezada mesmo quando é boa.'
    },
    estrada: [
      'O sol é um prego branco, e a areia devolve o calor de baixo para cima.',
      'As dunas foram polidas pelo vento até virar espelho, e o reflexo de quem passa demora um pouco a acompanhar.',
      'A areia canta ao vento numa nota longa e grave, que sobe pela sola das botas.',
      'Uma miragem de cidade, com torres e jardins, aparece no horizonte e some quando o guia diz o nome dela.',
      'Uma caravana de camelos carregados de sal passa em fila, e o caravaneiro cumprimenta tocando a manga esquerda.',
      'Um Vazio sentado à sombra de uma pedra oferece água do próprio cantil e pergunta, gentil, se alguém sabe onde ele mora.',
      'Uma tempestade de areia se forma ao longe, como uma mão que apaga uma lousa, e o guia manda todos cobrirem o rosto.',
      'Um marco de vidro na beira da trilha, com um nome raspado a cinzel. Ao lado, alguém escreveu o mesmo nome de novo, a carvão.',
      'Três coletores de branco, de espelhos nas costas, caminham devagar na direção de uma aldeia, e a aldeia inteira sai para esperá-los na porta.',
      'Um poço de pedra seco, com uma tabuleta: "AQUI HAVIA ÁGUA". Embaixo, outra mão escreveu: "E GENTE".',
      'Ossos de camelo, brancos e limpos, meio enterrados na areia como um barco virado.',
      'Uma carroça de grades passa tilintando, com correntes de elos de vidro e gente sorridente lá dentro, que acena.',
      'Um oásis de tamareiras aparece de repente atrás de uma duna, verde demais para ser verdade, e é verdade.',
      'O vento joga areia contra uma duna de vidro e faz um chiado de giz.',
      'Uma mulher de véu caminha sozinha pelo deserto, repetindo o próprio nome em voz baixa a cada passo.',
      'Um escaravelho do tamanho de um punho rola duna abaixo uma bola de alguma coisa.',
      'Um selo de prata perdido brilha na areia, e o guia sahrino não deixa ninguém pegar: selo sem dono é crime de alguém.',
      'Ruínas de uma aldeia de tijolo de barro sem nome, de portas abertas, com as tabuletas de nomes arrancadas das entradas.',
      'Uma estátua de vidro de uma pessoa ajoelhada, polida pelo vento até perder o rosto.',
      'Um vendedor de água ambulante, com dois odres nas costas, grita o preço em copos.',
      'O silêncio do deserto de dia é o mesmo da noite, e de dia é pior.',
      'Uma duna inteira reflete o grupo de cabeça para baixo, e um dos reflexos acena sozinho.',
      'Um pastor de cabras conta o rebanho em voz alta, e de novo, e de novo, sem nunca chegar ao mesmo número.',
      'Uma fileira de espelhos de prata do tamanho de portas, fincados na areia ao lado da estrada; em cada um, uma lembrança alheia passa devagar.',
      'O vento traz o cheiro de chá de lótus de uma tenda que não se vê.',
      'Pegadas na areia vão até uma duna de vidro e param, como se a pessoa tivesse entrado no reflexo.',
      'Uma menina borda o nome na manga sentada na garupa de um camelo, de língua de fora, concentrada.',
      'Uma placa do Escritório do Tributo pregada num poste: "PEDÁGIO DO DIA A MEIA LÉGUA. TENHA O SELO EM MÃOS".',
      'O calor faz o horizonte tremer como água, e a água que ele promete nunca chega.',
      'Uma dupla da guarda dos espelhos observa o grupo do alto de uma duna, sem se mexer e sem precisar gritar.'
    ],
    noite: [
      'O deserto esfria de uma vez quando o sol cai, e o frio é tão seco que racha os lábios.',
      'As estrelas são tantas e tão nítidas que parecem um registro de nomes escrito no céu.',
      'Ao longe, a areia canta sozinha, e as vozes parecem dizer nomes.',
      'A lua bate nas dunas de vidro, e o deserto inteiro brilha prateado como uma cidade de espelhos.',
      'Alguém do grupo acorda lembrando de uma coisa que nunca viveu, com uma saudade enorme dela.',
      'Um chacal ri no escuro, e outro responde mais perto.',
      'O fogo de esterco de camelo queima baixo e cheira a palha queimada.',
      'Na vigia, o reflexo da fogueira numa duna de vidro mostra mais gente sentada em volta do fogo do que há.',
      'Uma voz pergunta, educada, do lado de fora da luz: "Desculpem, alguém sabe o meu nome?"',
      'O vento muda de direção de madrugada e cobre metade do acampamento de areia fina.',
      'Escaravelhos estalam na areia em volta das mochilas, atrás do resto do pão.',
      'Perto do amanhecer, uma luz pálida corre pelas dunas como alguém carregando uma lanterna, sem deixar pegada.',
      'Os guias sahrinos dormem com a manga esquerda debaixo do rosto, como travesseiro.',
      'O silêncio do deserto à noite é tão grande que o próprio nome, dito baixinho, parece um grito.'
    ],
    estalagem: [
      'No Reflexo Cansado, os espelhos da parede estão cobertos de pano branco, e o dono cobra a mais por um quarto sem espelho.',
      'Um homem começa a chorar na mesa e é levado para trás de uma cortina pela própria mulher, antes que alguém da guarda veja.',
      'O chá de lótus é servido de graça na primeira xícara. A segunda custa caro, e muita gente não toma.',
      'No Poço Sem Nome, os fregueses são quase todos Vazios, que oferecem água uns aos outros e esquecem que já ofereceram.',
      'Um cambista abre na mesa uma caixinha de frascos de névoa colorida e cochicha os preços: uma tarde de verão, três moedas; um primeiro beijo, vinte.',
      'Na parede, uma tabuleta com os nomes de todos os hóspedes da semana, escritos a giz, que o dono lê em voz alta antes de servir o jantar.',
      'Um escriba de luvas brancas come sozinho, com o caderno aberto ao lado do prato.',
      'Uma mulher pergunta ao forasteiro de onde ele vem e anota a resposta num papel, "para lembrar por ele".',
      'O dono da estalagem do oásis escreve a data no alto de uma página do livro de nomes, todo dia, antes de abrir a porta.',
      'Ninguém ri alto. Quando alguém ri, os outros olham para a porta, por hábito.',
      'Um velho conta uma história e para no meio, procurando a continuação nos olhos dos outros, e ninguém sabe qual é.',
      'Uma criança diz o próprio nome à mãe, sentada ao lado dela, e a mãe responde "que nome bonito" e sorri, e a criança sorri também.',
      'Um gnomo do Arquivo pede uma xícara de chá e um frasco vazio, e guarda o frasco no bolso sem explicar.',
      'O licor de tâmara é servido num quarto dos fundos, de porta fechada, para quem quer beber até chorar.',
      'Quando alguém menciona Qal-Vitra, o espelho coberto da parede escurece debaixo do pano, e o dono muda de assunto.'
    ],
    lendas: [
      'Os Reis de Sal: ao leste, embalsamados em sal, dormem os reis de Sahrim de antes de Sahrim ter este nome. Foram apagados da história, mas não da tumba, e pagam com moedas que nenhum cambista reconhece.',
      'Hesma: houve uma aldeia que recusou o Tributo e foi apagada inteira em uma noite. Ninguém lembra onde ficava, e o nome dela reaparece escrito nas paredes, à noite.',
      'O Espelho Primeiro: no meio das Dunas de Vidro há um espelho de moldura de pedra negra, e quem se olha nele se encontra, e nem sempre gosta do encontro.',
      'O Frasco Sem Cor: dizem que no palácio do Sem Rosto há um frasco sem cor que ele visita sozinho uma vez por ano, e que é a única lembrança que guardou de si mesmo.',
      'O Corredor Dezessete: no Arquivo de Areia há um corredor de placa raspada que os gnomos fingem não existir. À noite, dizem, os frascos de lá batem no vidro.',
      'A Cidade que Queima: ninguém em Sahrim sabe dizer por que Qal-Vitra queima há trezentos anos, e quem pergunta vê os espelhos da casa escurecerem. Os caravaneiros juram que um dia a cidade se recusou a pagar alguma coisa.',
      'O Ano que Fica: as velhas dos oásis dizem que toda pessoa tem um ano que o espelho nunca consegue levar, por mais que tente, e que é nele que os Vazios moram.',
      'A Praça Esquecida: dizem que, longe daqui, uma cidade esqueceu para que servia a sua praça, e em um ano já não havia mais praça. Os escribas contam isso para explicar por que o Tributo existe; os que lembram contam para explicar por que ele não devia existir.'
    ],
    pequenas: [
      'Uma mãe ensina a filha de sete anos a bordar o nome por dentro da manga, guiando a mão ponto por ponto.',
      'Um menino diz o próprio nome à mãe Vazia toda manhã, e toda manhã ela acha o nome bonito.',
      'Uma polidora de joelhos limpa um espelho da avenida e para por um instante, porque viu na prata uma lembrança que podia ser dela.',
      'Um homem paga um ano do Tributo do irmão mais novo e no dia seguinte não lembra por que fez isso; o irmão lembra por ele.',
      'Um escriba recusa um pedido por falta da terceira via, com toda a gentileza do mundo.',
      'Uma velha chora sozinha dentro de casa, de janela fechada e espelho virado, e sai para a rua com o rosto perfeito.',
      'Dois amigos combinam, antes da década, guardar cada um uma lembrança do outro, para o caso de o espelho escolher mal.',
      'Um Vazio penteia com os dedos o cabelo de outro Vazio, devagar, na sombra de uma tamareira.',
      'Um cambista vende "colo de mãe" a quatro peças o frasco, e a fila é de homens adultos.',
      'Uma família refaz a tabuleta de nomes da porta, risca um, acrescenta outro, e ninguém diz se o riscado morreu ou esqueceu.',
      'Uma criança pergunta à avó o que é chorar, e a avó fecha a janela antes de responder.',
      'Um caravaneiro conta as cabras, as tâmaras e os copos de água, e diz que conta para não perder o hábito de lembrar.',
      'Na feira, uma mulher procura alguém pelo nome bordado nas mangas dos Vazios e acha o próprio sobrenome.',
      'Um guarda dos espelhos raspa um nome escrito a carvão na parede, devagar, e mexe os lábios enquanto lê.',
      'Um noivo e uma noiva trocam frascos com uma lembrança cada um no dia do casamento, e prometem nunca abrir.',
      'Um velho repete a mesma piada três vezes na mesma noite, e a família ri as três vezes, por amor.',
      'No oásis, um homem que não lembra de nada vai plantar uma tamareira todo dia no mesmo lugar, e todo dia ela já está lá.',
      'Um gnomo anota num caderninho tudo o que um forasteiro diz, e quando o forasteiro pergunta por quê, responde com outra pergunta.'
    ]
  },

  /* ======================================================================
     CINZAL
     ====================================================================== */
  cinzal: {
    povo: 'catadores (a gente queimada do Posto da Brasa e das dunas de cinza)',
    resumo: 'No Cinzal, a cidade de Qal-Vitra queima há trezentos anos com os moradores dentro, e em volta dela vive um povo que ganha a vida catando o ouro que o fogo derreteu. Os catadores são todos queimados, desconfiados e calados, guardam o que têm na boca, no pescoço e no cofre em que dormem sentados, e acham que confiar é coisa de quem tem a pele inteira. Ali a água é a única moeda que ninguém aceita emprestada, o sal é o único enterro que segura, e quem queima demais é empurrado para fora do portão antes de levantar. Os catadores conhecem as ruas da cidade, mas não os nomes dos mortos dela, e cantam que quem morre vira estrela num céu onde nunca se viu estrela nenhuma.',
    valores: [
      'O próprio ouro: o que você catou é seu, e o que está na sua boca é você.',
      'Desconfiança: ninguém confia em ninguém, e quem confia é o próximo a ser roubado.',
      'Aguentar a dor calado: morde-se um pano e não se grita.',
      'Água dividida é água sagrada: dar de beber é o maior gesto que existe no Cinzal.',
      'O ofício bem feito: catar sem se queimar demais e voltar antes do escuro.',
      'A turma: sai junta e volta junta, ou não volta.',
      'Entre os mais novos, uma regra que os velhos acham tola: ouro de chão a gente cata; ouro de gente, não.'
    ],
    tabus: [
      'Soprar brasa perto de um queimado: a pele dele acende como carvão quando alguém sopra.',
      'Perguntar quanto ouro o outro tem na boca.',
      'Acender fogo dentro da tenda: fogo é o que tem lá fora.',
      'Morrer dentro do Posto: quem queima demais é posto para fora antes, porque levantar lá dentro é proibido.',
      'Ajudar um expulso à vista de todos.',
      'Pedir água emprestada: água ninguém empresta, só dá ou vende.',
      'Entrar em Qal-Vitra depois do anoitecer.',
      'Andar em três sobre vidro: vidro aguenta dois e racha com três.',
      'Pechinchar o preço do sal com o salgador.',
      'Mostrar ouro catado fora do Posto, onde os Rapinas olham.'
    ],
    saudacoes: [
      '"Mãos?" E mostra-se as mãos enfaixadas, para provar que ainda se tem as duas.',
      '"Voltou." (a saudação do fim da tarde a quem chega de Qal-Vitra; responde-se "voltei", e mais nada)',
      '"Água?" (a oferta de cortesia, feita sabendo que vai ser recusada)',
      'Bater o gancho de ferro no chão duas vezes: estou aqui, não vim roubar.',
      '"Cinza fria." (bom-dia: que nada queime hoje)'
    ],
    despedidas: [
      '"Volta antes do escuro."',
      '"Não sopra." (cuidado; não provoque o que queima)',
      '"Que a cinza esfrie."',
      'Passar o dedo sujo de cinza fria na testa de quem parte.',
      '"Até a estrela." (adeus para sempre; dito a quem vai morrer)'
    ],
    expressoes: [
      '"Expulso!" (o pior xingamento: gente acabada, que já morreu e não sabe)',
      '"Torresmo." (xingamento: queimado demais, inútil)',
      '"Polido." (xingamento para gente de Sahrim: liso por fora, vazio por dentro)',
      '"Pele inteira." (xingamento: forasteiro, quem nunca se queimou, quem não sabe nada)',
      '"Pelo pingo!" (espanto; o pingo é a gota de ouro derretido)',
      '"Brasa na língua." (de quem fala o que não devia)',
      '"Ouro não ferve." (o que os magrenses dizem dos catadores, e que os catadores repetem rindo)',
      '"Sem sal, sem sono." (fim de conversa: é assim e pronto)',
      '"Tá quente." (perigo; e também: está bom, está rendendo)',
      '"Arde." (a resposta a qualquer pergunta sobre como a pessoa está)',
      'Falam pouco e de lado, com a boca meio fechada, por hábito de quem guarda ouro nos dentes.',
      'Medem distância em cantis: daqui ao Forno Frio são quatro cantis de duna.'
    ],
    proverbios: [
      '"Na duna, água é a única moeda que ninguém aceita emprestada."',
      '"Sem sal, sem sono."',
      '"Salgar custa. Sal não cai do céu."',
      '"O sal não liga para histórias."',
      '"Ninguém tira a coroa de quem caiu. Só de quem deu."',
      '"Ouro de chão a gente cata; ouro de gente, não."',
      '"Fogo não atravessa cinza fria com facilidade."',
      '"Quem guarda na boca não perde na estrada."',
      '"O vidro aguenta dois e racha com três."',
      '"Quem volta depois do escuro não volta."',
      '"Herança se tira da boca."',
      '"Queimado que encontra queimado para e reconhece."'
    ],
    juramentos: [
      '"Pelo meu dente de ouro." (e mostra o dente)',
      '"Que eu seja expulso se eu mentir."',
      '"Pela água que eu bebi." (jura sobre o cantil, que depois se oferece ao outro)',
      '"Pela cinza fria." (jura com a mão enterrada na cinza das fornalhas apagadas)',
      'Entre os da mesma turma, jura-se cuspindo na palma e apertando a mão do outro em cima da balança do chefe.'
    ],
    forasteiros: 'No Posto da Brasa, estranho de pele inteira é olhado com desprezo e com cálculo: desprezo porque não sabe nada, cálculo porque leva no corpo tudo o que se pode roubar. Ninguém o convida para nada, mas ninguém o impede de dormir perto da paliçada, e quem quer escolta para Qal-Vitra encontra turma em uma hora, pagando adiantado e em ouro pesado. Quem dá água a um catador sem pedir nada em troca ganha um amigo para a vida inteira, e todos os outros passam a desconfiar dele.',
    nomes: {
      m: ['Absalão', 'Amós', 'Baruc', 'Boaz', 'Efraim', 'Ezequias', 'Gedeão', 'Isaías', 'Jairo', 'Jefté', 'Joás', 'Josué', 'Levi', 'Malaquias', 'Matusalém', 'Natã', 'Neemias', 'Obede', 'Rúben', 'Saul', 'Simeão', 'Tobit', 'Uriel', 'Zacarias'],
      f: ['Abigail', 'Ada', 'Adina', 'Débora', 'Dina', 'Elisa', 'Ester', 'Hagar', 'Jael', 'Jemima', 'Keren', 'Lia', 'Mical', 'Miriã', 'Naamá', 'Noemi', 'Orfa', 'Quézia', 'Raquel', 'Rebeca', 'Sara', 'Séfora', 'Tamar', 'Zilpa'],
      sobrenomes: ['Tostado', 'Mão-de-Vidro', 'Pele-Nova', 'Sem-Unha', 'Bolha', 'Crosta', 'Fuligem', 'Chamuscado', 'Brasinha', 'Gancho', 'Escaldado', 'Fumo', 'Pavio-Curto', 'Vidrilho', 'Ourinho', 'Dente-de-Ouro', 'Pé-Quente', 'Labareda', 'Sal', 'Fundo', 'Cicatriz', 'Torrado', 'Vidrado', 'Faísca'],
      extra: {
        povo: 'queimados de Qal-Vitra (nomes antigos, de pedra e de metal, da língua velha da cidade)',
        m: ['Berilan', 'Jaspen', 'Onixar', 'Sardon', 'Ambrel', 'Corindo', 'Galenor', 'Pirito', 'Quarzan', 'Rubelo', 'Esmerin', 'Cinabre'],
        f: ['Ágata', 'Ametrina', 'Calcita', 'Opala', 'Turmalina', 'Malaquita', 'Selenita', 'Celestina', 'Aurina', 'Granada', 'Cornalina', 'Safirina'],
        sobrenomes: ['da Rua dos Ourives', 'da Rua das Fornalhas', 'da Praça dos Sinos', 'de Vitra', 'do Bronze', 'da Terceira Bancada', 'da Ponte de Vidro', 'do Censo']
      }
    },
    aparencia: [
      'Queimaduras por toda parte, velhas e novas, brilhantes como cera.',
      'Metade do rosto virada vidro, lisa e dura, e a outra metade sorrindo por ela.',
      'Mãos enfaixadas até os cotovelos em ataduras sujas de cinza.',
      'Dentes de ouro, um ou vários, que a pessoa esconde com a mão quando ri.',
      'Anéis em todos os dedos que sobraram, alguns derretidos uns nos outros.',
      'Um gancho de ferro na cintura e uma tenaz pendurada no ombro.',
      'Máscara de couro sobre a boca e o nariz, contra a cinza que cai.',
      'Sobrancelhas e cílios que nunca cresceram de volta.',
      'Pele escura de fuligem em todas as dobras, que nenhuma água tira.',
      'Olhos vermelhos e lacrimejantes, que piscam por causa da cinza no ar.',
      'Andar cuidadoso de quem pisa sempre onde o chão já estalou antes.',
      'Um cantil enorme amarrado no peito, por baixo da roupa, junto da pele.',
      'Criança de mãos ainda lisas, separando vidro de ouro com dedos rápidos.',
      'Um colar de panos mordidos pendurado no pescoço, cada um cheio de marcas de dente.',
      'Cabeça raspada, porque cabelo pega fogo.',
      'Pele que brilha fraca, como carvão quando alguém sopra: queimou demais e vai ser expulso.',
      'Rapina de máscara de couro e tenaz na cintura, com dentes de ouro alheios num cordão.'
    ],
    roupas: 'Couro grosso, lona encerada e tudo o que não pega fogo fácil, sempre cinza de fuligem por mais que se lave. Os catadores andam de máscara de couro sobre a boca, ataduras nas mãos e nos braços e um avental de couro de ferreiro para ajoelhar no vidro quente. O ouro não se usa como enfeite, usa-se como cofre: anéis em todos os dedos, fivelas, correntes por baixo da camisa, dentes. Os chefes de turma usam uma faixa de pano vermelho no braço e a balança pendurada no pescoço.',
    arquitetura: 'O Posto da Brasa é uma paliçada de troncos trazidos de longe em volta de tendas de lona encerada e telha velha catada nas ruínas, num chão que estala de cinza a cada passo. Ninguém acende fogo dentro de tenda: o fogo do Posto fica numa fogueira de pedra no meio da praça, e as tendas são aquecidas com pedras tiradas do chão quente de Qal-Vitra, que guardam calor por dias. Cada catador dorme sentado em cima do próprio cofre, com o gancho no colo, e a tenda do chefe é a única com porta de madeira e balança de ouro. Fora do portão começam as dunas de cinza preta, e no horizonte Qal-Vitra brilha laranja, de dia e de noite.',
    oficios: [
      'Catador de ouro derretido',
      'Separador de vidro (quase sempre criança)',
      'Chefe de turma',
      'Pesador de ouro, dono da balança',
      'Salgador, que salga os mortos no Forno Frio',
      'Vendedor de água',
      'Curador de queimadura, com cinza fria e pano molhado',
      'Guia de Qal-Vitra',
      'Puxador de trenó de lona nas dunas',
      'Fundidor de fundo de tenda, que refunde o ouro catado em barras',
      'Caravaneiro de sal e água vindo de Sahrim',
      'Rapina, salteador da estrada velha',
      'Colhedor de queimados, o ofício que ninguém confessa'
    ],
    comidas: [
      { n: 'Pão de chão', desc: 'Massa de farinha enterrada numa cova rasa do chão quente perto das ruínas, que assa sozinha em meia hora. Sai cheio de cinza, e todo mundo come assim mesmo.' },
      { n: 'Lagarto de duna', desc: 'Lagarto preto das dunas de cinza, assado inteiro sobre vidro quente. Tem gosto de fumaça e de nada.' },
      { n: 'Ovo na cinza', desc: 'Ovo de ave de duna enterrado na cinza morna até cozinhar. Comida de quem teve sorte.' },
      { n: 'Carne seca de caravana', desc: 'Carne de cabra salgada trazida pelas caravanas de Sahrim e vendida a peso de ouro, literalmente, na balança do chefe.' },
      { n: 'Papa de farinha e sal', desc: 'A comida da turma antes de entrar na cidade: pouca e salgada, para segurar a água no corpo.' },
      { n: 'Gafanhoto de cinza', desc: 'Torrado no vidro quente, crocante e amargo. As crianças pegam com as mãos nas dunas.' },
      { n: 'Tâmara de troca', desc: 'Tâmara seca de Sahrim, trocada uma a uma por lascas de ouro. A maior doçura que um catador conhece.' }
    ],
    bebidas: [
      { n: 'Água de cantil', desc: 'Contada em goles, guardada junto ao corpo e nunca emprestada. Dividir água é o maior gesto que existe no Cinzal.' },
      { n: 'Água de cinza', desc: 'Água fervida e coada em cinza fria, que fica com gosto de fumaça e não faz mal. Dizem que quem bebe muito queima menos.' },
      { n: 'Brasinha', desc: 'Aguardente de tâmara com pimenta, servida na Telha Quente em copo de vidro catado. Arde na boca do jeito que tudo arde no Cinzal.' },
      { n: 'Leite de cabra azedo', desc: 'Trazido pelas caravanas em odres e vendido a quem tem queimadura na boca e não aguenta mais nada.' },
      { n: 'Chá de fumaça', desc: 'Folhas de arbusto de duna secas no vapor das fornalhas, de gosto defumado. Toma-se depois da salga, em silêncio.' }
    ],
    fe: {
      n: 'A Estrela e o Sal',
      desc: 'Os catadores cantam que quem morre vira estrela, num céu de cinza e laranja onde ninguém nunca viu estrela nenhuma, e é justamente por isso que acreditam: do outro lado da cinza tem de haver céu. A fé deles não tem padre nem templo; tem o sal, que é o único enterro que segura, e a cinza fria, que protege do que queima. Os mais velhos dizem que o fogo de Qal-Vitra não apaga porque lá dentro um rei de cinzas ainda dá audiências, e os mais novos acham que é só fogo que não sabe morrer. Às vezes aparecem nas dunas uns de capuz e sineta dizendo que o fogo vai limpar o mundo antes do fim, e os catadores lhes dão água e distância.',
      ritos: [
        'A testa de cinza fria: antes de entrar em Qal-Vitra, cada catador passa cinza das fornalhas apagadas na testa e nas bordas das feridas.',
        'A salga: no Forno Frio, o morto deita numa cova rasa de sal; o parente joga o primeiro punhado, o salgador termina com a pá, devagar, enquanto o brilho apaga, e quem fica diz em voz alta o nome do morto, o próprio e o de quem ajudou.',
        'A contagem das estrelas: nos raros dias de vento limpo, quando a cinza abre, a turma inteira para e conta as estrelas em voz alta, dando a cada uma o nome de um morto.',
        'A herança da boca: antes de qualquer enterro, a família tira os dentes de ouro do morto, que são a herança, e os divide na balança.',
        'O pano mordido: quem vai ser tratado de queimadura recebe um pano para morder, e o pano depois é guardado; os mais velhos usam colares deles.',
        'A contagem do portão: na volta da cidade, a turma canta no portão do Posto, e cada um que chega acrescenta um verso, para se saber quem voltou.'
      ]
    },
    mortos: 'Quem queima demais levanta depois de morto, ardendo, e levantar dentro do Posto é proibido: por isso os catadores empurram para fora do portão os que brilham demais, e os expulsos esperam a morte na beira da duna. Quem pode pagar é salgado no Forno Frio, uma salina antiga no fundo de uma cratera, deitado numa cova rasa de sal com o rosto para o céu; os salgados dormem e não levantam, e a salga custa cem peças, ou dez anos de serviço de um parente ao salgador. Antes de qualquer enterro, a família tira os dentes de ouro do morto, porque herança se tira da boca. Os pobres que morrem sem sal são cobertos com cinza fria das fornalhas apagadas e com pedras, e todo mundo sabe que isso segura por pouco tempo.',
    leis: [
      'Quem queima demais levanta depois de morto, e levantar dentro do Posto é proibido: o que brilha demais é posto para fora do portão.',
      'O que se cata é de quem catou; a turma divide na balança do chefe, e a balança não se discute.',
      'Água não se empresta: dá-se ou vende-se.',
      'O chefe do Posto pode ser deposto e outro escolhido na mesma noite, se a turma quiser.',
      'Em Qal-Vitra vale a lei dos queimados: quem quer passar sem pagar enfrenta o duelo de dois, nunca um, que seria covardia deles, nunca três, que seria covardia de quem chega.',
      'A cabeça de quem foi morto por contrato do Posto fica num pote de água na entrada, para quem passar ver.',
      'Ninguém sai sozinho para Qal-Vitra, e ninguém volta depois do escuro.',
      'Ajudar um expulso é proibido, e todo mundo faz escondido.'
    ],
    castigo: {
      furto: 'O ladrão que rouba de outro catador tem a mão segurada na brasa da fogueira da praça durante uma contagem até dez, devolve o triplo na balança do chefe e passa a dormir longe dos cofres, de costas para a paliçada.',
      furtoGrave: 'Roubar água, sal ou o cofre de alguém: o ladrão é posto para fora do portão como se já tivesse queimado demais, sem cantil, e na duna os Rapinas e os queimados fazem o resto.',
      pena: 'exilio',
      multa: 3
    },
    musica: 'A música do Cinzal é feita de vidro e de ferro: sininhos de vidro catado pendurados nas tendas, que tilintam com o vento quente, ganchos batidos uns nos outros e uma flauta de osso que soa rouca de cinza. A canção dos catadores, que diz que quem morre vira estrela, é cantada no portão na volta de Qal-Vitra. Às vezes o vento traz da cidade um canto antigo, numa língua que ninguém fala, e os catadores param de trabalhar até ele passar.',
    cancoes: [
      { n: 'A Canção dos Catadores', versos: ['Quem cata ouro, catando morre;', 'quem morre catando vira estrela.', 'Atrás da cinza um céu se esconde,', 'e um dia a gente sobe para vê-la.'] },
      { n: 'Cantiga do Sal (do Forno Frio)', versos: ['Uma pá de sal para o sono,', 'duas pás de sal para esquecer.', 'Quem não tem sal não tem dono,', 'quem não tem dono volta a arder.'] },
      { n: 'Contagem do Portão', versos: ['Saíram sete, voltaram seis,', 'o sétimo ficou na rua quente.', 'Guarda o nome dele, que é a tua vez:', 'amanhã quem fica é outra gente.'] }
    ],
    festas: [
      { id: 'cinzal_vento', n: 'Dia do Vento Limpo', dia: 45, dur: 1, desc: 'Na primavera, quase sempre num dia só, o vento muda e abre a cinza do céu por algumas horas.', costume: 'Ninguém trabalha. A turma inteira sobe nas dunas e conta as estrelas do anoitecer em voz alta, dando a cada uma o nome de um morto. Quem vê uma estrela cadente deve um gole de água a quem estiver ao lado.', precos: 0, perigo: 0 },
      { id: 'cinzal_caravana', n: 'A Caravana da Água', dia: 105, dur: 2, desc: 'No começo do verão, chegam ao Posto da Brasa as caravanas de água e sal que saíram de Sahrim no Dia da Água.', costume: 'O ouro do ano inteiro troca de mãos na balança do chefe. Bebe-se água à vontade por uma noite, a única do ano, e os mais velhos lavam o rosto queimado na frente de todos, rindo.', precos: -20, perigo: 1 },
      { id: 'cinzal_grito', n: 'A Noite em que a Cidade Grita', dia: 290, dur: 1, desc: 'Uma noite do inverno em que o fogo de Qal-Vitra sobe mais alto e os gritos que nunca terminam ficam mais altos também.', costume: 'Ninguém sai do Posto. Os catadores apagam a fogueira da praça, sentam-se em cima dos cofres e cantam a canção dos catadores do anoitecer ao amanhecer, para não ouvir. Os velhos dizem que nessa noite os queimados da cidade saem para procurar o próprio ouro.', precos: 10, perigo: 2 }
    ],
    moeda: {
      po: 'pingo (a gota de ouro derretido)',
      pp: 'lasca',
      pc: 'fuligem (o cobre de lá vive tão sujo que mal se vê a cara)',
      nota: 'No Cinzal o ouro se pesa, não se conta: moeda cunhada vira lasca na balança do chefe, e um pingo de ouro de Qal-Vitra vale pelo peso, não pela cara. A moeda que manda, porém, é a água, que se troca por ouro e que ninguém aceita emprestada. Paga-se também em dentes de ouro e em dedos com anel, e os pobres pagam em serviço, como os que devem dez anos ao salgador.'
    },
    estrada: [
      'Cinza cai como neve morna, sem parar, e cobre os ombros em poucos passos.',
      'O chão estala sob as botas como casca de ovo e, por baixo, às vezes, brilha.',
      'Um brilho alaranjado por trás das dunas negras: Qal-Vitra, que nunca escurece.',
      'Gritos distantes que não terminam vêm da direção da cidade e, depois de um tempo, viram parte do vento.',
      'Uma turma de catadores volta em fila, de sacos nas costas e mãos enfaixadas, contando-se em voz baixa.',
      'Um expulso sentado na beira da duna, brilhando fraco por dentro, espera sem pressa e acena.',
      'Dunas de cinza grossa e preta escorregam sob os pés como areia molhada.',
      'Uma estátua de vidro de uma pessoa parada no meio de um grito, à beira da estrada velha.',
      'Uma brasa viva rola pela duna como mariposa atrás de lampião, atraída pelo calor de quem passa.',
      'Um trenó de lona carregado de vidro derretido atravessa a duna, puxado por três catadores em turnos.',
      'Um pote de água na boca de um caminho, com uma cabeça dentro, de olhos abertos.',
      'Rastros de pés descalços que derretem a cinza onde pisam e deixam pegadas de vidro.',
      'Uma criança corre na frente da turma separando com os dedos pedrinhas de vidro de pedrinhas de ouro.',
      'Um bando de homens de máscara de couro observa da crista de uma duna, de tenaz na cintura, e não desce.',
      'O ar treme de calor sobre as ruínas, e as torres de Qal-Vitra parecem se mexer.',
      'Uma muralha derretida escorre parada, como cera de vela, sobre um portão que já foi de ferro.',
      'Um rio de bronze derretido corre devagar ao longe, brilhando, com cheiro de sino quente.',
      'Na estrada velha, dentes de ouro arrancados espalhados no chão, onde alguém resolveu que não valiam a pena.',
      'Um poço seco com uma caneca pendurada e uma inscrição a carvão: "ÁGUA É A ÚNICA MOEDA".',
      'Um homem de pele inteira, vindo de longe, tosse cinza e pergunta se ainda falta muito. Os catadores riem sem abrir a boca.',
      'Fumaça sai de buracos no chão como a respiração de um bicho enterrado.',
      'Montes de cinza fria das fornalhas apagadas acompanham o caminho, e os catadores passam a mão neles por costume.',
      'Ao longe, uma fila de figuras de capuz tocando sinetas de bronze num ritmo lento conduz queimados pela duna como pastores.',
      'Uma telha inteira, vermelha e bonita, no meio do nada, que um menino guarda no saco como tesouro.',
      'O sol é uma mancha laranja atrás da cinza e não faz sombra.',
      'Uma cratera de sal branco aparece entre as dunas pretas, tão clara que dói nos olhos, com montes do tamanho de gente deitada em fileiras.',
      'Um anel de ouro derretido grudado numa pedra, com um dedo de vidro ainda dentro.',
      'O vento muda e, por um instante, traz cheiro de pão e de tinta de uma rua que não existe mais.',
      'Uma velha catadora ri sem dentes à beira da trilha e oferece, por uma lasca, um mapa riscado num pedaço de couro.',
      'O cantil fica mais leve a cada légua, e todo mundo da turma faz a mesma conta sem dizer nada.'
    ],
    noite: [
      'O céu do Cinzal à noite é laranja de um lado e preto do outro, e não tem estrela nenhuma.',
      'Os gritos de Qal-Vitra ficam mais nítidos no escuro, e dá para distinguir as vozes.',
      'O chão continua morno a noite inteira, e quem dorme deitado acorda suado de um lado e frio do outro.',
      'Brasas vivas rolam devagar em volta do acampamento, atraídas pelo calor dos corpos.',
      'Ninguém acende fogo: o calor do chão basta, e fogo atrai o que queima.',
      'Lá pela madrugada, uma figura brilhante atravessa a duna ao longe, martelando alguma coisa com cuidado.',
      'A cinza cai sobre as mantas a noite inteira, e de manhã todos acordam cinzentos.',
      'Uma sineta de bronze toca em algum lugar das dunas, num ritmo lento, e para quando alguém se levanta para ver.',
      'Um expulso canta sozinho, longe, a canção dos catadores, e a voz racha no verso da estrela.',
      'O vento quente sopra de Qal-Vitra e traz cheiro de carne e de ouro ao mesmo tempo.',
      'Na vigia, a pele queimada de um catador começa a brilhar fraco no escuro, e ele cobre o braço com cinza fria sem dizer nada.',
      'Um estalo de vidro, longe, como uma ponte se partindo, e depois uma nota longa e cantada.',
      'A água do cantil fica morna, e beber dela é como beber o próprio cansaço.',
      'Perto do amanhecer, o laranja do céu fica mais forte, e não se sabe se está nascendo o sol ou se a cidade cresceu.'
    ],
    estalagem: [
      'Na Telha Quente, cada freguês senta em cima do próprio cofre, com o gancho no colo.',
      'O dono serve brasinha em copos de vidro catado, cada um de uma cor, todos meio derretidos.',
      'Ninguém fala de quanto catou no dia; fala-se do vento e da cinza.',
      'Um catador ri e cobre a boca com a mão, para ninguém contar os dentes de ouro.',
      'Na parede, presos em pregos, panos mordidos de todos os tamanhos, cada um com o nome de quem o mordeu.',
      'O chefe da turma pesa na balança o jantar de todos antes de pagar, por hábito, até o pão.',
      'A água custa mais que a brasinha, e o dono a serve com mais cuidado, de jarra em jarra, contando.',
      'Uma criança de mãos ainda lisas passa de mesa em mesa oferecendo cinza fria para as feridas, a uma fuligem a mão cheia.',
      'Alguém começa a brilhar fraco num canto, e a sala inteira se afasta da mesa dele sem dizer uma palavra.',
      'Um forasteiro de pele inteira pede comida, e todo mundo olha para os dedos dele, para os anéis, para a boca.',
      'Dois catadores dividem um gole de água, e a sala inteira olha como quem assiste a um casamento.',
      'O dono guarda debaixo do balcão um balde de cinza fria e outro de água, e sabe muito bem qual jogar em quê.',
      'Um velho conta que já entrou na Torre do Tesouro e viu coroas afundadas no chão de ouro como peixes no gelo. Ninguém acredita, e ninguém para de ouvir.',
      'As telhas do teto estão quentes ao toque, e a cinza que cai pelas frestas forma montinhos nas mesas.',
      'Na saída, o dono passa cinza fria na testa de cada freguês que vai para a cidade de madrugada.'
    ],
    lendas: [
      'O Rei de Cinzas: no palácio de Qal-Vitra, um rei de cinzas ainda dá audiências num trono derretido, e cobra de quem passa um tributo que ninguém sabe qual é.',
      'O Ourives que Martela: um queimado de coroa de ouro derretido martela ouro numa bancada da Rua dos Ourives, sem fazer nada com ele, e pergunta a quem chega se veio pela cabeça ou pelos dedos dele.',
      'A Ponte de Vidro: a coisa mais bonita de Qal-Vitra aguenta dois e racha com três, e quando quebra canta uma nota longa que se ouve até o Posto.',
      'O Livro dos Nomes: em algum lugar da cidade há um livro com os nomes de todos os que moravam lá no ano do fogo, a única coisa fria de Qal-Vitra. Dizem que, quando alguém lê um nome em voz alta, um queimado para de procurar e vai embora.',
      'A Praça dos Sinos Derretidos: todos os sinos da cidade derreteram juntos numa praça, e os de capuz que andam pelas dunas dizem que o bronze deles foi levado para um lugar onde um último sino espera.',
      'Ainda Estamos Aqui: nas paredes de Qal-Vitra há uma frase escrita a carvão, em letra antiga, que se refaz sozinha quando alguém apaga.',
      'A Cidade que Recusou: dizem que os quatro impérios acenderam Qal-Vitra juntos porque ela se recusou a pagar alguma coisa, e que depois os espelhos de Sahrim fizeram o mundo esquecer. Os catadores não sabem se é verdade, e nenhum deles sabe o nome de um único morto da cidade.',
      'O Salgador Cego: o velho que salga os mortos no Forno Frio ficou cego de sal e, dizem, sabe fazer os salgados ficarem de pé quando bate o cajado três vezes. Ninguém nunca o viu fazer isso, e ninguém mexe com ele.'
    ],
    pequenas: [
      'Uma mãe enfaixa as mãos do filho de nove anos pela primeira vez, com o cuidado de quem veste o menino para uma festa.',
      'Um catador põe o primeiro dente de ouro que catou na própria boca, no lugar de um dente que perdeu.',
      'Dois catadores brigam por um fio de ouro e, no meio da briga, param para dividir um gole de água.',
      'A chefe do Posto bate a unha no vidro do próprio rosto enquanto pensa, e todo mundo espera o barulho parar.',
      'Um velho divide a água do cantil com um expulso na beira da duna, antes que alguém veja e vá contar à chefe.',
      'Uma menina conta os passos em voz baixa até dormir, como a mãe ensinou.',
      'Um catador de dezesseis anos recusa um dedo com anel que alguém lhe oferece e diz que ouro de gente, não.',
      'Um homem compra uma tâmara com uma lasca de ouro e a come em três mordidas, de olhos fechados.',
      'Um casal de catadores troca anéis de casamento feitos do mesmo pingo de ouro, partido ao meio.',
      'O salgador recebe um menino que vai trabalhar para ele dez anos pela salga da mãe, e lhe entrega a primeira pá.',
      'Na volta da cidade, a turma canta no portão, e o chefe risca na tábua um nome que não respondeu.',
      'Uma velha guarda num saquinho a cinza fria de uma fornalha onde, dizem, a avó dela cozinhava.',
      'Um forasteiro tira a máscara para respirar e tosse por meia hora; os catadores esperam, sem pressa, que ele aprenda.',
      'Um catador vende ao estrangeiro um caco de vidro "da Ponte" que todo mundo sabe que é de garrafa.',
      'Uma criança desenha estrelas na cinza do chão, muitas, e pergunta à mãe qual delas é o pai.',
      'Um queimado de Qal-Vitra para na beira do Posto ao entardecer, olha para a paliçada e vai embora, e ninguém comenta.',
      'Os dois únicos catadores gordos do Posto contam dinheiro numa mesa, um fala e o outro conta, e todo mundo finge não olhar.',
      'Um homem morde o pano enquanto a mulher limpa a queimadura dele com cinza fria, e depois pendura o pano novo no colar, ao lado dos outros.'
    ]
  }
});
