/* Crônicas de Vaelmor — AMBIENTES AUTORAIS do Império de Ferro, parte 1: o reino, as três regiões e as comarcas.
   Só AMB.registrarMuitos (docs/MUNDO.md §2). O que está aqui vence o gerado campo a campo (ADR 0003).
   Partes: amb_ferro.js (reino, regiões, comarcas) · amb_ferro_2.js (Ferrumgard) · amb_ferro_3.js (Durnhal)
           amb_ferro_4.js (o Antro, o Mundo de Baixo do Ferro) · amb_ferro_5.js (Terra Magra) · amb_ferro_6.js (Vale Pútrido). */
'use strict';

(() => {
  AMB.registrarMuitos({
    /* ==================================================================
       O MACROAMBIENTE: viver sob o Código
       ================================================================== */
    'reino:ferro': {
      n: 'O Império de Ferro',
      txt: {
        desc: 'Do Vale Pútrido às montanhas de Durnhal, tudo o que se promete aqui fica escrito em algum lugar: no Livro dos Juramentos, numa placa de forca, num gancho de ponte ou na pele, a brasa, aos sete anos. Em Ferro não se reza: jura-se, e os deuses são os Fiadores de cada promessa, cobrados e não pedidos. O céu é uma abóbada de ferro rebitada de estrelas, e cada estrela que cai é uma dívida que alguém não pagou.',
        clima: [
          'Um marco de Mensor na beira da estrada diz quantos mil passos faltam até Ferrumgard, e alguém riscou o número a faca.',
          'Duas pessoas fecham um negócio atirando uma pedra no chão, e nenhuma das duas sorri.',
          'Uma gaiola de estrada balança vazia num poste, com a placa ainda presa.',
          'No fim do dia, alguém reza baixinho uma reza que não diz a quem pede.'
        ],
        sentidos: { cheiro: 'ferro, fumaça de forja e o molho de peixe de Porto Grilhão, que vai em tudo', som: 'correntes, sinos de turno e o silêncio de quem não quer constar', luz: 'cinza de ferro, preto de forja e uma cor só, o vermelho da ferrugem' },
        gente: 'Cidadãos de número, de peito à mostra e marca visível; juízes de brasa de manto com faixa cor de ferrugem; legionários de capa vermelha; e, fora da conta, os Desmarcados, que ninguém admite ter visto.'
      },
      pontos: [
        { id: 'jurar', t: 'Aprender a jurar como se jura em Ferro', txt: 'Jura-se de pé, olhando o outro na cara. Nas juras graves, atira-se uma pedra no chão: "Se eu faltar, que Aurex me jogue como eu jogo esta pedra." Nas de terra, diante de um marco: "Mensor mediu, Matrena anotou, eu cumpro." Nas de dívida, encosta-se uma moeda fria no peito. E, para encerrar qualquer conversa, "Pedra no chão!", que quer dizer que o jurado está jurado.' },
        { id: 'pagar', t: 'Perguntar como se paga uma dívida em Ferro', txt: 'Em jura, prego e elo, e sempre com fiador. Todo contrato tem um patrono de placa que responde por ele, e quando o devedor foge, quem pende de cabeça para baixo na Ponte dos Fiadores é o fiador. O devedor que volta tira o fiador do gancho e sobe à forca no lugar dele. A conta, dizem, sempre fecha.' },
        { id: 'morrer', t: 'Perguntar como se morre em Ferro', txt: 'Ninguém é enterrado: é registrado. O escrivão dá baixa no juramento e diz "cumprido", e o corpo é emparedado de pé, de frente para a pedra, com uma moeda fria sobre a marca, para pagar a primeira audiência no balcão de Dívio. Quem pode paga uma máscara de ferro batida sobre o rosto; quem não pode junta, a vida inteira, o dinheiro da corda. Morrer de vez, sem voltar para cobrar ninguém, chama-se ir ao Termo.' },
        { id: 'fastos', t: 'Ler os Fastos pendurados na parede de um tribunal', teste: { per: 'historia', cd: 13 }, uma: 1,
          ok: { txt: 'Os Fastos dizem os dias de jurar e os dias proibidos. No dia 1, o Dia de Umbral, troca-se a aldrava de trás da porta pela da frente. No 330, a Noite da Forja Acesa. No 350 e no 351, na Ceia do Velho, ninguém jura nada, porque quem jura na Ceia jura para o Velho. Você decora os dias proibidos: são os únicos em que uma palavra não vira corda.', fx: [{ xp: 30 }] },
          falha: { txt: 'As colunas dos Fastos se embaralham diante dos olhos. Um escrivão para ao seu lado, lê junto com você por um tempo e anota o seu rosto, por hábito.' } },
        { id: 'profecia', t: 'Ouvir o que se diz baixinho sobre a porta do Pórtico', txt: '"Quando a porta do Pórtico estiver cheia de pregos, a Abóbada vai cair como ferrugem, e virá um que não tem fiador." Quem diz isso olha para os lados antes e depois, e conta nos dedos quantos palmos de porta ainda faltam.' },
        { id: 'reza', t: 'Ouvir a reza de fim de dia', txt: 'É curta, e todo mundo a sabe, dos juízes aos condenados das minas: pede que a noite passe, que a brasa da casa não apague e que ninguém venha cobrar antes do sol. Não diz a quem pede. Quem pergunta recebe sempre a mesma resposta: "É a reza sem dono. Sempre foi."' }
      ]
    },

    /* ==================================================================
       AS TRÊS REGIÕES
       ================================================================== */
    'reg:durnhal': {
      txt: {
        desc: 'Montanhas de ferro e estradas retas como réguas, de lajes de basalto, com valeta dos dois lados e um marco a cada mil passos. Aqui todo cidadão carrega o Juramento marcado a brasa no peito, e quem o quebra fica na entrada da cidade até os corvos terminarem. A ordem é perfeita, as portas não têm tranca, e as crianças aprendem o Código antes das letras.',
        clima: [
          'O vento traz barulho de correntes de um vale que não se vê.',
          'Uma patrulha de capa vermelha passa em passo contado e não olha para ninguém.',
          'Fumaça de forja sobe de buracos na montanha, como se ela respirasse.',
          'Um sino de turno toca, e outro responde três vales adiante.'
        ],
        sentidos: { cheiro: 'carvão, pinho e pedra molhada', som: 'martelos ao longe e sinos de turno', luz: 'cinza, mesmo ao meio-dia' },
        gente: 'Forjanos, mineiros, carrascos, escrivães e legionários: gente que fala pouco, paga em dia e sabe de cor o número do vizinho.'
      },
      pontos: [
        { id: 'marco', t: 'Ler um marco de Mensor na beira da estrada', txt: 'Gravado na pedra: a distância até Ferrumgard em mil passos, o nome do agrimensor que mediu e uma medalha de Mensor presa num prego. A medalha está cuspida. O número, não: ninguém em Durnhal mexe em medida.' },
        { id: 'gaiola', t: 'Olhar dentro de uma gaiola de estrada', teste: { sv: 'sab', cd: 12 }, uma: 1,
          ok: { txt: 'O homem da gaiola está morto há uma semana e continua de olhos abertos, cumprindo. A placa diz: PERJURO. Vocês leem e seguem, e o morto segue vocês com os olhos até a curva.', fx: [{ xp: 20 }] },
          falha: { txt: 'Ele estende a mão por entre as barras, devagar, e pede pão com a voz de quem não precisa mais de pão. Alguém do grupo não consegue tirar aquela voz da cabeça pelo resto do dia.', fx: [{ cond: 'amedrontado' }] } },
        { id: 'saudacao', t: 'Cumprimentar um viajante à moda daqui', txt: '"Que Umbral te abra as duas portas", diz você. O homem para, desconfiado de estrangeiro que sabe a saudação, e responde por obrigação: "E que feche a de trás." Depois apressa o passo, porque quem sabe demais costuma constar.' }
      ]
    },
    'reg:terra_magra': {
      txt: {
        desc: 'Campos de trigo cinzento que não amadurece, até onde a vista alcança, debaixo de um céu amarelo e baixo. Os coletores do Imperador levam o grão para o Celeiro do Rei e deixam a fome, que é a única colheita certa. Nas aldeias ninguém pergunta para onde foram os vizinhos que adoeceram, nem do que é feito o ensopado, e quem semeia deixa uma gota de sangue no sulco sem dizer o nome de ninguém.',
        clima: [
          'Vento seco levanta palha morta e a joga contra as pernas.',
          'Um cão de costelas à mostra segue o grupo sem latir, para não gastar força.',
          'Num poste da estrada, o marco de Mensor teve a distância raspada, e por cima alguém escreveu: longe.',
          'Uma carroça do Celeiro passa cheia, rangendo, e ninguém na beira da estrada olha para ela.'
        ],
        sentidos: { cheiro: 'palha, poeira e, às vezes, pão assando muito longe', som: 'vento no restolho e o sino de uma coletoria', luz: 'amarela e baixa, como de lamparina velha' },
        gente: 'Lavradores magros como as foices, respigadores atrás das carroças, coletores de medalha no pescoço e soldados gordos do Celeiro.'
      },
      pontos: [
        { id: 'sulco', t: 'Ver um lavrador semear', txt: 'Ele corta a ponta do dedo com a foice e deixa a gota no sulco, e não diz o nome de ninguém. A mulher olha o céu como quem olha um credor. Quando você pergunta para quem é a gota, ele responde que é para a terra, e que a terra sabe.' },
        { id: 'coletor', t: 'Esperar a passagem de um coletor', teste: { per: 'intuicao', cd: 13 }, uma: 1,
          ok: { txt: 'O coletor beija a medalha de Mensor antes de entrar na aldeia. Você repara que as casas por onde ele passa acendem o fogão de repente, para parecer que não há nada escondido no forno frio. É o truque mais velho da Terra Magra, e ele finge que não sabe.', fx: [{ xp: 25 }] },
          falha: { txt: 'O coletor olha o grupo de cima do cavalo e pergunta o que estrangeiros vieram comer numa terra que não tem o que comer. Ninguém tem resposta boa.' } },
        { id: 'mensor', t: 'Perguntar aos velhos sobre a faixa dos pobres', txt: 'Mensor, o Agrimensor, mediu o mundo em passos e errou uma vez, de propósito, para deixar fora da conta uma faixa onde os pobres pudessem plantar. Os avós juram que a faixa era esta terra. "Ferro mediu de novo", dizem, e cospem no chão ao lado do marco.' }
      ]
    },
    'reg:vale_putrido': {
      txt: {
        desc: 'Um vale de rios verdes e lentos e de valas cavadas às pressas, fechado por uma muralha de estacas que o Império cravou em volta dele inteiro. A febre-negra não mata depressa: espera, apodrece por dentro e devolve o doente andando. Do lado de fora ficam os soldados de pano molhado em vinagre no rosto; do lado de dentro, quem estava dentro quando as estacas subiram, morrendo em ordem.',
        clima: [
          'Um cheiro doce de carne passada vem de lugar nenhum e de todo lugar.',
          'Moscas gordas pousam nas armas e não querem sair.',
          'Uma fumaça baixa cobre as estacas: alguém está fervendo água.',
          'Um corvo numa gaiola de janela para de cantar, e a rua inteira fica em silêncio.'
        ],
        sentidos: { cheiro: 'cal, vinagre e um doce que não é de bolo', som: 'tosse, moscas e tachos fervendo', luz: 'verde e turva, como no fundo de um poço' },
        gente: 'Médicos de máscara de bico, carregadores de cal acorrentados de dois em dois, contadores de tosse com lousa e carvão, fervedores e penitentes.'
      },
      pontos: [
        { id: 'ferveu', t: 'Responder à saudação do Vale', txt: '"Ferveu hoje?", pergunta uma mulher na porta. Os abençoados respondem "fervida e abençoada", porque pagaram a moeda do tacho ao padre na Bênção das Tinas. Os fervedores respondem só "fervida", e riem. Ela ri também, e deixa vocês encherem os odres no tacho dela.' },
        { id: 'unhas', t: 'Mostrar as unhas na porta de uma casa', teste: { per: 'medicina', cd: 12 }, uma: 1,
          ok: { txt: 'Você mostra as unhas limpas antes que peçam, como fazem os do Vale, e a dona da casa abre a porta inteira, não só a fresta. Do lado de dentro há sopa, e um velho que fala da febre como quem fala do tempo.', fx: [{ cura: '1d6', em: 'todos' }] },
          falha: { txt: 'Você esquece de mostrar as unhas. A porta fecha devagar, sem raiva, e por trás dela alguém diz o nome de Matrena baixinho, como quem confere se ainda consta no rol.' } },
        { id: 'fila', t: 'Perguntar por que os mortos do Vale levantam', txt: 'Os carregadores das Fossas dizem que a fila no balcão de Dívio, o Credor de Baixo, dá a volta no mundo, e que quem morre de febre chega no fim dela e volta para casa para esperar. "Fila de Dívio", dizem, de qualquer coisa que não anda nunca.' }
      ]
    },

    /* ==================================================================
       AS COMARCAS: o que se sente ao entrar
       ================================================================== */
    /* ---------- Durnhal ---------- */
    'com:dur_marca_correntes': {
      txt: {
        desc: 'Entrar na Marca das Correntes é entrar numa fila. Os passos entre as montanhas de ferro e a Planície Rubra estão cheios de gente esperando papel: refugiados da guerra, desertores, mascates, viúvas, todos com o olhar de quem conta dias. A um dia de caminhada, no Campo das Placas, os enforcados de Ferrumgard esperam também, cada um debaixo do próprio crime.',
        clima: ['Uma fila de carroças que não anda se estende até sumir na curva do passo.', 'Um talhador de placas trabalha na beira da estrada, ao lado de uma pilha de placas novas sem crime escrito.', 'Do leste vem cheiro de seiva queimada e de cavalo morto.'],
        gente: 'Marqueiros, os mais desconfiados de Durnhal, o que é dizer muito.'
      },
      pontos: [
        { id: 'fila', t: 'Perguntar a quem espera há quanto tempo espera', txt: '"Dezenove dias", diz uma mulher de lenço, com o filho cochilando no colo. "O papel chega às terças. Na última terça não chegou." Atrás dela, um desertor sem botões finge que é mascate e vende botões.' },
        { id: 'placas', t: 'Olhar as placas novas do talhador', teste: { per: 'investigacao', cd: 12 }, uma: 1,
          ok: { txt: 'Ele grava os crimes antes de saber de quem são: DEVEDOR, PÃO SEM SELO, RECUSOU JURAR. "Sempre serve", diz. "Nunca sobra placa em Durnhal." E oferece uma em branco, se vocês quiserem levar de lembrança.', fx: [{ xp: 15 }] },
          falha: { txt: 'O talhador cobre as placas com um pano quando vocês chegam perto. Marqueiro não mostra o trabalho a estrangeiro.' } }
      ]
    },
    'com:dur_termo_forjas': {
      txt: {
        desc: 'O Termo das Forjas se ouve antes de se ver: martelos em cada encosta, sinos de turno, chaminés que saem direto da rocha. É a terra mais vigiada de Durnhal, porque aqui se faz o ferro de marcar de cada cidadão, e uma lima sem registro dá forca. Lá embaixo, a Avenida das Cem Forcas é a primeira coisa que os filhos dos forjanos aprendem a contar.',
        clima: ['O sino das forjas toca, e mil martelos param ao mesmo tempo.', 'Um inspetor de colete de couro pesa a sucata de um ferreiro e anota cada onça.', 'Fagulhas sobem de uma chaminé e caem como neve preta.'],
        gente: 'Forjanos de antebraço queimado, que acordam, almoçam e dormem com o sino.'
      },
      pontos: [
        { id: 'sino', t: 'Contar as badaladas do sino das forjas', txt: 'Três para acordar, duas para comer, uma para dormir. Ninguém aqui tem relógio; tem sino. Quando o sino toca fora de hora, quer dizer que alguém achou ferro sem papel, e as portas se fecham sozinhas.' },
        { id: 'sucata', t: 'Procurar sucata na beira da estrada', teste: { per: 'percepcao', cd: 13 }, uma: 1,
          ok: { txt: 'Um prego, um elo partido, uma ferradura torta: tudo com um número gravado de leve, porque até o lixo do Termo é registrado. Melhor deixar onde está, e vocês deixam.', fx: [{ xp: 15 }] },
          falha: { txt: 'Você pega um prego do chão. Um forjano do outro lado da estrada para de martelar e fica olhando até você soltar o prego.' } }
      ]
    },
    'com:dur_terra_sextas': {
      txt: {
        desc: 'Na Terra das Sextas a semana tem um dia só que importa. As colinas de pinheiro e as estradas de patrulha levam todas à Vila da Forca Alta, onde toda sexta há execução com feira, quentão e linguiça, e a comarca inteira vive disso como outras vivem da colheita. Mais ao sul, a Paliçada de Vigia tira uma gota de sangue de cada viajante, e a estrada do sul é a mais bem contada do mundo.',
        clima: ['Uma carroça de barris de quentão sobe a estrada para a Forca Alta, e o cocheiro canta.', 'Num pinheiro, alguém pregou um cartaz: a sentença da próxima sexta, com o nome em branco.', 'Um sabujo de patrulha cheira o chão onde vocês pisaram e espirra.'],
        gente: 'Sexteiros: gente alegre de um jeito que não se recomenda a ninguém.'
      },
      pontos: [
        { id: 'semana', t: 'Perguntar como foi a última semana', txt: '"Semana boa", diz o vendedor de castanhas. "Dois na sexta e um de reserva." Ele não está sendo cruel; está falando de dinheiro. "Semana sem condenado é semana sem pão", explica, e oferece castanha.' },
        { id: 'cartaz', t: 'Ler o cartaz da próxima sexta', teste: { per: 'investigacao', cd: 12 }, uma: 1,
          ok: { txt: 'Sentença lida, crime escrito, nome em branco. Embaixo, em letra miúda, o artigo do Código que permite ao juiz preencher o nome até a véspera. Vocês saem dali com vontade de não chamar atenção até sábado.', fx: [{ xp: 15 }] },
          falha: { txt: 'A letra é miúda e o cartaz está alto. Um sexteiro lê para vocês em voz alta, com gosto, e erra o artigo de propósito para ver se alguém corrige.' } }
      ]
    },
    'com:dur_retiro_inquisidores': {
      txt: {
        desc: 'É a terra mais bonita de Durnhal e a mais cansada: colinas mansas, pinhais, solares de pedra clara com um velho inquisidor em cada um. Eles não sabem parar, e interrogam os criados no café da manhã, por hábito, sobre o que fizeram e o que pensaram em fazer. Os camponeses daqui confessam todo mês, e já confessam de cor.',
        clima: ['De uma janela de solar vem uma voz calma perguntando a alguém, pela terceira vez, onde estava ontem às seis.', 'Um padeiro passa com um pão torto escondido debaixo do pão bom.', 'O vento nos pinhais faz um barulho de papel virando.'],
        gente: 'Inquisidores aposentados, criados de memória boa e camponeses que não pensam alto.'
      },
      pontos: [
        { id: 'confissao', t: 'Ouvir a confissão mensal de um camponês', txt: 'Ele confessa que pensou em comer a galinha do vizinho, que pensou em não pagar o dízimo, que pensou em pensar. O velho inquisidor anota tudo com uma letra linda e dá a absolvição de sempre: "Consta." O camponês vai embora aliviado, e os dois sabem que ele volta no mês que vem.' },
        { id: 'mudos', t: 'Perguntar por que os aposentados vão ao Mosteiro dos Mudos', teste: { per: 'intuicao', cd: 13 }, uma: 1,
          ok: { txt: 'Vão tentar arrancar uma palavra dos monges, como quem vai pescar. Nenhum conseguiu em quarenta anos. Um deles, de bengala, conta que um dia ouviu um monge suspirar, e que aquilo valeu a vida inteira de ofício.', fx: [{ xp: 15 }] },
          falha: { txt: 'O velho a quem você perguntou devolve a pergunta: por que você quer saber? E a conversa vira interrogatório, educado e longo, até a hora do jantar.' } }
      ]
    },
    'com:dur_fundo_durn': {
      txt: {
        desc: 'No Fundo de Durn as montanhas são ocas. As galerias descem tão fundo que os mineiros juram ouvir o mar por baixo, e nelas trabalham os condenados até morrer, e depois continuam trabalhando, porque a morte não os quer. Os fundeiros conversam por assobios, e só com quem nasceu ali; a estrangeiro, respondem com o silêncio de quem já viu um teto cair por causa de uma palavra.',
        clima: ['Uma vagoneta passa nos trilhos da beira da estrada, empurrada por um morto que não olha para ninguém.', 'Um assobio curto vem de uma encosta, e outro responde de mais longe.', 'O chão treme de leve, e os fundeiros nem levantam a cabeça.'],
        gente: 'Fundeiros de dez gerações, condenados de corrente frouxa e capatazes que contam pedras num ábaco.'
      },
      pontos: [
        { id: 'assobio', t: 'Tentar responder a um assobio', teste: { per: 'atuacao', cd: 14 }, uma: 1,
          ok: { txt: 'Você imita o assobio curto. Por um momento, silêncio. Depois vem um assobio comprido, que sobe e desce, e um fundeiro ri pela primeira vez: vocês acabaram de dizer bom dia a uma família inteira, e ela respondeu.', fx: [{ xp: 20 }] },
          falha: { txt: 'O assobio sai torto. Da encosta ninguém responde, e os fundeiros que estavam na estrada somem dentro das casas.' } },
        { id: 'velho', t: 'Perguntar a um fundeiro velho o que tem lá embaixo', txt: 'Ele demora. Depois diz que, nas galerias mais fundas, debaixo das Minas, dorme o Velho do Ouro, que tinha os filhos dentro de si, e que quem cava demais ouve a barriga dele roncar. "Por isso a gente para no décimo poço", diz. "Não é medo. É educação."' }
      ]
    },
    'com:dur_costa_grilhao': {
      txt: {
        desc: 'A Costa do Grilhão é a terra mais limpa de Durnhal, e é isso que dá medo. As colinas são varridas, as enseadas de pedra preta são calmas, as portas não têm tranca, e em Retidão não há crime registrado há dez anos. Quem é delatado aqui não sobe à forca, que estragaria o registro: desce ao porto, acorrentado pelo tornozelo a uma corrente só, de proa a popa.',
        clima: ['Um varredor varre uma estrada que já está limpa.', 'O mar bate na pedra preta como quem quer entrar.', 'Uma família sorri muito para vocês e fecha a janela logo depois.'],
        gente: 'Os retos: sorriem muito e não perguntam pelos vizinhos que se mudaram.'
      },
      pontos: [
        { id: 'vizinho', t: 'Perguntar por um vizinho que se mudou', txt: '"Mudou-se", diz a mulher, e sorri. "Para onde?" Ela sorri mais. "Para longe. Foi bom para ele." Atrás dela, na parede da casa ao lado, há um quadrado mais claro onde ficava a placa com o número da família.' },
        { id: 'molho', t: 'Provar o molho de peixe do Grilhão', teste: { sv: 'con', cd: 12 }, uma: 1,
          ok: { txt: 'Salgado, fermentado ao sol nos telhados, forte como um soco. Depois do primeiro susto, é bom. Os da costa batem nas suas costas: agora vocês comem como gente de Ferro.', fx: [{ xp: 10 }] },
          falha: { txt: 'O molho desce, e volta. Os da costa riem com educação e garantem que até os juízes de Ferrumgard choraram na primeira vez.' } }
      ]
    },
    'com:dur_ribeira_ferrugem': {
      txt: {
        desc: 'A Ribeira da Ferrugem corre ruiva entre moinhos e campos de centeio, e carrega, junto com o ferro da água, a dívida de todo mundo. Aqui ninguém empresta, ninguém pede e ninguém confia, porque todo contrato precisa de fiador e todo fiador tem um gancho com o próprio nome na Ponte dos Fiadores. Mesmo assim, quase todo ribeirinho é fiador de alguém que já foi embora.',
        clima: ['Uma roda de moinho gira devagar na água cor de sangue velho.', 'Um homem passa contando nos dedos, de cabeça baixa, quanto ainda deve.', 'Ao longe, na ponte, alguma coisa balança pendurada de cabeça para baixo.'],
        gente: 'Ribeirinhos de mão no bolso e olho no gancho.'
      },
      pontos: [
        { id: 'emprestimo', t: 'Pedir a um ribeirinho um favor pequeno', txt: 'Você pede uma corda emprestada. Ele olha a corda, olha você, e vende a corda em vez de emprestar, por um preço justo, porque emprestar pede fiador e fiador pede gancho. "Não é falta de vontade", explica. "É falta de ponte."' },
        { id: 'casamento', t: 'Perguntar por que os ribeirinhos casam entre primos', teste: { per: 'historia', cd: 12 }, uma: 1,
          ok: { txt: 'Para nunca ter de ser fiador de estranho. Na Ribeira, a família é a única dívida que se aceita de olhos fechados, e mesmo assim todo casamento tem fiador, e o fiador é sempre a avó.', fx: [{ xp: 15 }] },
          falha: { txt: 'A pergunta ofende. O ribeirinho responde que não é da conta de quem não tem gancho, e vai embora sem pedir desculpa, que também é dívida.' } }
      ]
    },

    /* ---------- Terra Magra ---------- */
    'com:ter_campo_balanca': {
      txt: {
        desc: 'No Campo da Balança tudo se pesa. Uma vez por estação as aldeias sobem com o grão nas costas até a Eira do Peso, e o que falta na conta é pago num prato largo o bastante para uma pessoa. Os balanceiros sabem quanto pesam, quanto pesam os filhos e quanto pesaria cada vizinho, e falam disso como outros falam do tempo.',
        clima: ['Uma fila de lavradores com sacos nas costas sobe o planalto sem dizer nada.', 'O vento faz ranger, ao longe, um cavalete de ferro.', 'Uma mulher pesa na mão um punhado de grão, e depois pesa o próprio pulso.'],
        gente: 'Balanceiros de olho treinado e lavradores que já sabem o próprio peso em grão.'
      },
      pontos: [
        { id: 'peso', t: 'Perguntar a um balanceiro quanto pesa o grupo', txt: 'Ele olha vocês de cima a baixo, um por um, e diz um número para cada, em arrobas, sem errar por muito. Depois diz quanto grão isso vale. Não é ameaça; é costume. "Aqui todo mundo sabe o próprio preço", diz. "É o que nos sobra de orgulho."' },
        { id: 'estalagem', t: 'Perguntar pela Estalagem do Meio-Caminho', txt: 'Fica no planalto, de porta aberta, e pertence a ninguém. Lei antiga: lá dentro ninguém mata ninguém. Do lado de fora da porta, sim, e por isso a estrada em volta é a mais vigiada da comarca, por gente que espera alguém sair.' }
      ]
    },
    'com:ter_searas_pretas': {
      txt: {
        desc: 'Nas Searas Pretas o trigo cresce, e é isso que assusta. Em volta da Seara Negra o campo é cinzento como no resto da Terra Magra, mas no meio dele o trigo amadurece preto, grosso e pesado, num chão que foi vala comum no ano da grande fome. Quem come o pão preto por muito tempo fala dormindo com vozes que não são as suas, e as famílias daqui já não estranham.',
        clima: ['Um homem cochila à sombra de um muro e fala, dormindo, com a voz de uma velha.', 'O cheiro de pão escuro vem de uma casa onde ninguém tem trigo.', 'Um espantalho de chapéu de feltro vira a cabeça com o vento, e depois não vira de volta.'],
        gente: 'Searistas de olheira funda, que dormem pouco e falam muito dormindo.'
      },
      pontos: [
        { id: 'pao', t: 'Aceitar um pedaço de pão preto', teste: { sv: 'sab', cd: 13 }, uma: 1,
          ok: { txt: 'O pão enche a barriga como nenhum outro na Terra Magra. À noite, alguém do grupo sonha com uma vala cheia de gente de mãos dadas, e acorda sem medo, o que é o mais estranho de tudo.', fx: [{ item: 'racao', q: 2 }] },
          falha: { txt: 'O pão enche a barriga. À noite, alguém do grupo fala dormindo com a voz de um velho que pede para não ser esquecido, e de manhã não lembra de nada, mas os outros lembram.', fx: [{ item: 'racao' }] } },
        { id: 'coletores', t: 'Perguntar por que os coletores não tocam na seara', txt: 'Por nojo, dizem uns. Por medo, dizem outros. Um velho diz que é por educação: "Não se cobra imposto de defunto. Nem o Rei." E ri, e o riso não chega aos olhos.' }
      ]
    },
    'com:ter_sombra_celeiro': {
      txt: {
        desc: 'A Sombra do Celeiro é a única terra da região onde há gente de barriga quase cheia, e é a que tem mais medo. Todo mundo aqui trabalha para a fortaleza do Rei, como carroceiro, porteiro, catador de rato ou lavadeira de soldado, e é desprezado pelo resto da Terra Magra por comer da mão que tira. Pelas seteiras do Celeiro sai cheiro de pão, e atrás das carroças andam os respigadores, catando grão do chão.',
        clima: ['Um catador de rato passa com uma vara cheia de ratos pendurados pelo rabo, e cumprimenta.', 'O cheiro de pão das seteiras faz a barriga doer.', 'Uma lavadeira estende no varal uma farda de soldado que vale mais que a casa dela.'],
        gente: 'A gente da Sombra: de barriga quase cheia, de cabeça sempre baixa.'
      },
      pontos: [
        { id: 'lavadeira', t: 'Conversar com uma lavadeira de soldado', txt: 'Ela lava as fardas do Celeiro e é paga em pão, e o pão dela alimenta três casas. "Os de Grãoseco cospem quando eu passo", conta, sem raiva. "Os filhos deles comem o meu pão escondido." Ela torce a farda como quem torce um pescoço, e sorri.' },
        { id: 'respiga', t: 'Andar atrás de uma carroça catando grão', teste: { per: 'furtividade', cd: 13 }, uma: 1,
          ok: { txt: 'Um punhado de grão no bolso, sem que o meirinho veja. Pela lei do Rei, espiga no chão é do Celeiro; pela lei da barriga, é de quem chega primeiro.', fx: [{ item: 'racao' }] },
          falha: { txt: 'O meirinho da carroça vê, desce e conta os grãos do seu punho, um por um, em voz alta, e manda devolver ao chão. Os respigadores em volta abaixam a cabeça por vocês.' } }
      ]
    },
    'com:ter_panelas': {
      txt: {
        desc: 'Na Terra das Panelas cada aldeia vive de uma panela comunitária sempre no fogo, na praça, e ninguém pergunta o que vai nela. Os panelistas são os mais pobres de uma terra pobre e os mais generosos, do jeito mais terrível que existe: dividem tudo, até o que não se divide. Às quintas há conselho, com três cadeiras, uma vela e a lista do inverno.',
        clima: ['A fumaça de uma panela de praça sobe reta no ar parado.', 'Uma velha mexe o caldo com uma colher do tamanho de um remo e não olha para dentro.', 'Numa varanda, uma mesa posta para seis espera ninguém.'],
        gente: 'Panelistas: magros, gentis e de poucas perguntas.'
      },
      pontos: [
        { id: 'panela', t: 'Aceitar uma tigela da panela da praça', teste: { sv: 'sab', cd: 12 }, uma: 1,
          ok: { txt: 'É caldo de raiz e de osso, ralo e quente. Você não pergunta de quê, e a velha agradece com os olhos por você não perguntar.', fx: [{ cura: '1d4' }] },
          falha: { txt: 'Você pergunta de que é o caldo. A velha para de mexer. A praça inteira para. Depois ela volta a mexer, e ninguém mais oferece nada a vocês naquele dia.' } },
        { id: 'quinta', t: 'Perguntar sobre o conselho de quinta-feira', txt: 'Três cadeiras, uma vela e uma folha de papel: a lista do inverno, que não se discute fora da casa do chefe. "É a lista de quem come primeiro", diz um homem, e a mulher dele diz que não, que é a lista de quem come por último, e os dois param de falar ao mesmo tempo.' }
      ]
    },
    'com:ter_moenda': {
      txt: {
        desc: 'Na Moenda nada se perde, e os moendeiros dizem isso com orgulho. Os defuntos viram farinha no Moinho dos Ossos e engrossam o pão de quem não tem trigo; os vivos viram trabalho na Feira dos Braços, sentados na beira da estrada com uma placa no pescoço dizendo o que sabem fazer e por quanto tempo se vendem. O pó branco do moinho cobre tudo, até as sobrancelhas.',
        clima: ['Uma carroça passa com dois volumes enrolados em juta e uma família a pé atrás dela.', 'O pó branco do moinho gruda na garganta e tem gosto de giz.', 'Na beira da estrada, um homem de placa no pescoço ensaia um sorriso para os compradores.'],
        gente: 'Moendeiros brancos de farinha e braços à venda.'
      },
      pontos: [
        { id: 'placa', t: 'Ler as placas dos que se vendem', txt: '"Ceifo e debulho. Um inverno por um saco." "Cozinho para vinte. Por comida." "Sei calar." "Sei contar até mil, e de volta." Os mais baratos são os velhos. Os mais caros são os que ainda têm dentes, e sorriem para mostrar.' },
        { id: 'po', t: 'Examinar o pó branco que o vento traz', teste: { per: 'medicina', cd: 13 }, uma: 1,
          ok: { txt: 'Farinha de osso, fina como talco. Dá para fazer pão com ela, e dá para saber, pelo cheiro, que não é de boi. Vocês lavam a boca e o nariz no primeiro riacho.', fx: [{ xp: 15 }] },
          falha: { txt: 'Vocês respiram o pó o dia inteiro sem pensar nele, e só à noite, comendo, alguém do grupo sente na boca um gosto que não sai.' } }
      ]
    },
    'com:ter_restolhos_cinza': {
      txt: {
        desc: 'Nos Restolhos de Cinza a Terra Magra encosta no Cinzal, e a cinza de Qal-Vitra cai sobre o trigo como neve morna. O trigo daqui nasce cinzento e morre preto, e os lavradores passam mais tempo varrendo as espigas do que colhendo, até desistirem e irem catar ouro derretido no sul. À noite o céu do sul é laranja, e os restolheiros dormem com o rosto virado para o norte.',
        clima: ['Cinza morna cai devagar e pousa nos ombros como caspa.', 'Um lavrador varre uma espiga com uma pena de galinha, grão por grão.', 'O horizonte do sul brilha laranja depois que o sol se põe.'],
        gente: 'Restolheiros de vassoura na mão e olho no norte.'
      },
      pontos: [
        { id: 'norte', t: 'Perguntar por que se dorme virado para o norte', txt: '"Para não sonhar com o fogo", diz uma mulher. "Lá no sul a cidade ainda queima, por baixo, e quem dorme de cara para lá acorda com cheiro de cabelo chamuscado." Ela vira as esteiras do grupo para o norte, sem pedir licença, e só depois sorri.' },
        { id: 'carcere', t: 'Olhar o Cárcere do Grão ao longe', teste: { per: 'percepcao', cd: 12 }, uma: 1,
          ok: { txt: 'Daqui se vê a fileira de celas viradas para a estrada, e em cada uma um saco de trigo pendurado fora do alcance das grades. De longe, parecem lanternas apagadas. De perto, dizem, é pior.', fx: [{ xp: 10 }] },
          falha: { txt: 'A cinza no ar não deixa ver longe. Só se ouve, trazido pelo vento, alguém chamando um nome de família, e outro alguém mandando calar.' } }
      ]
    },

    /* ---------- Vale Pútrido ---------- */
    'com:val_cal_branca': {
      txt: {
        desc: 'Em Cal-Branca tudo é branco: as estradas, as árvores, as sobrancelhas das pessoas, e a tosse tem gosto de giz. Os condenados de Ferro quebram a pedra e alimentam os fornos, e os aldeões livres carregam nas costas a cal ainda quente que vai cobrir as Fossas. Na Estacada do Norte, a única porta do cordão, as pessoas encostam a boca nas frestas e pedem pão aos soldados do outro lado.',
        clima: ['Uma nuvem de pó branco passa, e por um momento ninguém tem rosto.', 'Um carregador para, tosse branco e segue.', 'Do alto de um forno de cal sobe uma fumaça que cheira a pedra cozida.'],
        gente: 'Gente branca de cal da cabeça aos pés, de ombros untados de sebo.'
      },
      pontos: [
        { id: 'sebo', t: 'Perguntar aos carregadores por que untam os ombros', txt: 'Com sebo rançoso, para a cal não comer a pele até o osso. Não adianta muito. Um deles mostra o braço, em casca, e diz que chama a cal de pão quente "porque é a única coisa que nunca falta, e a única que queima quem pega".' },
        { id: 'nuvem', t: 'Atravessar a nuvem de cal sem pano no rosto', teste: { sv: 'con', cd: 12 }, uma: 1,
          ok: { txt: 'Vocês passam de olhos fechados e boca tapada com a manga, e saem do outro lado brancos como estátuas, tossindo, mas inteiros.', fx: [{ xp: 10 }] },
          falha: { txt: 'A cal entra nos olhos. Arde como pimenta, e alguém do grupo passa uma hora sem enxergar direito.', fx: [{ dano: '1d4', t: 'acido' }] } }
      ]
    },
    'com:val_terra_bicos': {
      txt: {
        desc: 'Na Terra dos Bicos a doença é um negócio, e o carimbo é o patrão. Os médicos andam de capa encerada e máscara de bico recheada de ervas, e o atestado de saúde que eles carimbam vale mais que ouro; cada família tem alguém trabalhando para eles, colhendo erva, lavando máscara ou carregando morto. O vento das Fossas traz um cheiro doce que ninguém consegue tirar da roupa.',
        clima: ['Uma gaiola de corvo pende de cada janela, e os corvos olham vocês passarem.', 'Um médico de bico passa sem pressa, e as pessoas param de tossir até ele virar a esquina.', 'O cheiro doce das Fossas chega e vai, como uma maré.'],
        gente: 'Bicudos de capa encerada e quem vive deles.'
      },
      pontos: [
        { id: 'corvo', t: 'Perguntar por que cada casa tem um corvo', txt: 'Porque o corvo para de cantar quando a febre entra na casa. Toda manhã a família escuta antes de abrir a porta. Se ele canta, sai-se; se não canta, ninguém sai até o médico passar, nem que demore uma semana. Os corvos daqui são os bichos mais bem tratados do Império.' },
        { id: 'carimbo', t: 'Perguntar quanto custa um atestado', teste: { per: 'intuicao', cd: 13 }, uma: 1,
          ok: { txt: 'O preço depende de quem pergunta, de onde vem e de quanto medo tem no rosto. Vocês aprendem a perguntar com cara de quem não precisa, e o preço cai pela metade, que ainda é caro demais.', fx: [{ xp: 15 }] },
          falha: { txt: 'Vocês perguntam com cara de quem precisa. O homem diz um número e, ao ver o rosto de vocês, sobe o número.' } }
      ]
    },
    'com:val_tres_cadeados': {
      txt: {
        desc: 'Em Três Cadeados a sede se mede em moedas. A única água limpa do norte do Vale sai do Poço Doce, debaixo de uma tampa de ferro com três cadeados de três donos que se odeiam, e cada copo é uma negociação entre famílias inimigas. Quem não pode pagar ferve a do rio e pede a Larena, e do Lazareto vêm os soldados que enforcam quem tenta tirar água de noite.',
        clima: ['Uma fila de copos de estanho espera na praça, sem gente: cada copo guarda o lugar de alguém.', 'Um tacho ferve água do rio na porta de uma casa, e a fumaça cheira a lodo.', 'Três homens se cruzam na rua e não se cumprimentam, com três chaves no cinto.'],
        gente: 'Gente que mede a sede em moedas e a raiva em gerações.'
      },
      pontos: [
        { id: 'copo', t: 'Perguntar o preço de um copo de água', txt: 'Depende do dia, do cadeado e de quem está brigando com quem. Hoje, dois cadeados abertos e um fechado: o copo não tem preço, porque não tem água. "Amanhã talvez", diz uma mulher, e põe o copo dela na fila e volta para casa.' },
        { id: 'ferver', t: 'Ferver a água do rio do jeito dos fervedores', teste: { per: 'sobrevivencia', cd: 12 }, uma: 1,
          ok: { txt: 'Três fervuras, um pano de linho, carvão no fundo do tacho e soprar antes de beber, que é a jura do Santo de Vinagre. A água fica com gosto de fumaça, e desce bem.', fx: [{ cura: '1d4', em: 'todos' }] },
          falha: { txt: 'A água ferve uma vez só, por pressa. Desce bem e volta mal, e alguém do grupo passa a noite de cócoras atrás de uma moita.', fx: [{ dano: '1d4', t: 'ven' }] } }
      ]
    },
    'com:val_veraneios': {
      txt: {
        desc: 'Os Veraneios são a parte mais bonita do Vale e a mais doente. Nas colinas do oeste, casas de pedra clara com jardim, chafariz e cortinas de renda esperam patrões que morreram ou fugiram há muito, e os netos dos criados ainda varrem as salas e põem a mesa. As flores não murcham, as frutas não apodrecem, e há sempre cheiro de bolo saindo de algum lugar.',
        clima: ['Um chafariz canta num jardim sem ninguém.', 'Uma criada de touca engomada sacode uma toalha numa varanda e acena, sorrindo demais.', 'O cheiro de bolo vem com o vento e some quando se procura de onde vem.'],
        gente: 'Veranistas: criados de criados de criados, à espera.'
      },
      pontos: [
        { id: 'criada', t: 'Perguntar a uma criada pelos patrões', txt: '"Chegam para o verão", ela diz, e sorri. É o que a avó dela dizia, e a bisavó. A mesa está posta para oito, com guardanapo dobrado em leque. "A Madrinha do Solar cuida da gente", acrescenta, e não explica, e não para de sorrir.' },
        { id: 'fruta', t: 'Resistir a uma fruta madura caída no caminho', teste: { sv: 'sab', cd: 13 }, uma: 1,
          ok: { txt: 'A fruta é perfeita demais: nem uma mosca, nem uma mancha, num vale onde as moscas pousam até nas armas. Vocês deixam a fruta onde está, e ela continua perfeita quando vocês olham para trás.', fx: [{ xp: 20 }] },
          falha: { txt: 'Alguém do grupo morde a fruta. É doce, e por dentro está quente como febre.', fx: [{ cond: 'envenenado' }] } }
      ]
    },
    'com:val_sangradouro': {
      txt: {
        desc: 'O Sangradouro é o fundo do Vale, a terra baixa por onde o rio sai para Brumafunda, e aqui a febre se trata com sangue. De um lado, o Sanatório das Sangrias, casarão branco de onde os ricos saem corados; do outro, a Ermida dos Flagelantes, de onde saem procissões de costas abertas que deixam a febre atrás de si como rastro. Entre os dois, as aldeias vendem o próprio sangue a uma casa e os filhos mais velhos à outra, e não sabem qual é pior.',
        clima: ['Uma procissão de penitentes passa ao longe, e o estalo dos chicotes chega antes deles.', 'Uma mulher de braço enfaixado volta do Sanatório com uma moeda na mão e o rosto branco.', 'O rio desce lento e verde, carregando rosas do jardim do casarão.'],
        gente: 'Gente de braço enfaixado e costas marcadas, que pede pouco e desconfia de tudo.'
      },
      pontos: [
        { id: 'braco', t: 'Perguntar à mulher do braço enfaixado', txt: '"Uma tigela de sangue, uma moeda", ela diz. "Os ricos do Lazareto bebem e saem corados." Ela aperta a moeda. "Na semana que vem eu volto. O meu marido já foi seis vezes, e agora não levanta da cama, mas a moeda dele comprou o sal do inverno."' },
        { id: 'procissao', t: 'Ouvir o que os penitentes cantam', teste: { per: 'religiao', cd: 13 }, uma: 1,
          ok: { txt: 'Cantam que a febre é castigo e que sangue lava, e cantam bem, em coro. Quem conhece o Vale nota que, por onde a procissão passa, a febre vai atrás. Vocês deixam a estrada livre para eles e não apertam a mão de ninguém.', fx: [{ xp: 15 }] },
          falha: { txt: 'Vocês chegam perto para ouvir, e um penitente segura a sua mão com a mão em carne viva, e agradece, e chora.', fx: [{ cond: 'envenenado' }] } }
      ]
    }
  });
})();
