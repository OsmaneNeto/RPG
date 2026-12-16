/* Crônicas de Vaelmor — comarcas (parte 2): Terra Magra e Durnhal.
   Carregado depois de js/comarcas.js, que cria COMARCAS. Formato e regras no cabeçalho de lá.
   Teste: node tools/teste_comarcas.js */
'use strict';

Object.assign(COMARCAS, {
  /* ======================================================================
     TERRA MAGRA
     ====================================================================== */
  ter_campo_balanca: {
    reg: 'terra_magra', n: 'Campo da Balança',
    centro: [0.654, 0.524],
    resumo: 'O Campo da Balança é o planalto do norte da Terra Magra, onde fica a Eira do Peso, a eira de pedra do tamanho de uma praça com a balança de ferro do Império no meio. Uma vez por estação todas as aldeias da comarca sobem com o grão nas costas para pesar, e o que falta na conta é pago de outro jeito, num prato largo o bastante para uma pessoa. Perto dali, os monges do Mosteiro do Jejum passam fome no lugar dos ricos de Ferrumgard, e a Estalagem do Meio-Caminho guarda a lei de que lá dentro ninguém mata ninguém. Os balanceiros sabem quanto pesam, quanto pesam os filhos e quanto pesaria cada vizinho, e falam disso como outros falam do tempo.',
    senhor: { n: 'Januário Debulha', titulo: 'fiel da balança', desc: 'Pesador do Império na Eira do Peso, nascido numa aldeia da comarca e escolhido justamente por isso, porque conhece cada família e sabe quanto cada uma esconde. Guarda a pedra de aferir na própria casa, e ninguém nunca viu a pedra ser conferida.' },
    povo: 'balanceiros (gente da eira)',
    fala: 'Falam em pesos o tempo todo e chamam as pessoas pelo que pesam, com uma intimidade que assusta o forasteiro. Dizem "pesado" para rico, "leve" para morto de fome e "subir no prato" para ser levado: "O Tonico está leve este ano, coitado" e "Se a conta não fechar, alguém sobe no prato."',
    costumes: [
      'As crianças são pesadas na eira no dia em que completam sete anos, e o peso delas é escrito a carvão na porta de casa; quem pesa menos que a irmã mais nova é chamado de leve pelo resto da vida.',
      'Ninguém do Campo da Balança sobe numa balança fora da eira: pesar-se à toa é chamar o prato largo.',
      'Nas noites antes da pesagem, as famílias misturam pedrinhas ao grão, e os pais ensinam aos filhos a escolher pedra do tamanho de um grão de trigo, nem maior, nem menor.',
      'Quem volta da eira com a conta fechada pendura na porta um feixe de palha amarrado com fita, e os vizinhos que não fecharam a conta não olham para ele.'
    ],
    prato: { n: 'Pão de pedrinha', desc: 'Pão de joio e palha moídos com o pouco trigo que sobra da pesagem, cheio de pedrinhas que ninguém tira, porque a pedra que não foi para a balança vai para a farinha. Come-se devagar, de dente cuidadoso.' },
    bebida: { n: 'Água do jejum', desc: 'Água quente com uma folha de hortelã, a única coisa que os monges do Mosteiro do Jejum tomam nos dias de fome encomendada, e que os balanceiros bebem para enganar a barriga. Chamam-na de caldo dos santos.' },
    santo: { n: 'O Monge Leve', desc: 'Um monge do Mosteiro do Jejum que, dizem, jejuou por tantos ricos ao mesmo tempo que ficou leve como palha e foi levado pelo vento da eira num dia de pesagem. Os balanceiros pedem a ele que o prato largo fique vazio.', rito: 'No dia da pesagem, cada família deixa um grão de trigo no degrau do mosteiro ao passar, e na volta, se a conta fechou, deixa outro.' },
    lei: 'No Campo da Balança, a família cuja conta não fecha na eira escolhe quem sobe no prato largo, e quem sobe trabalha para o Império até o grão que faltou ser pago. Quem é pego com pedra no grão sobe no prato sem escolha.',
    conflito: 'Um menino viu o fiel da balança trocar a pedra de aferir na noite antes da pesagem, e agora metade das aldeias jura que o prato largo sempre pesou mais do que devia. O Celeiro nega, o fiel manda dizer que menino leve vê coisas, e as famílias que já mandaram gente para o prato querem a pedra antiga de volta, ou a cabeça dele.',
    marcos: [
      { n: 'Chapada da Eira', tipo: 'serra', x: 0.686, y: 0.479, desc: 'Um planalto de pedra lisa e vento constante, varrido de palha, onde não cresce nada além de líquen. De cima se vê a Eira do Peso brilhar como um prato de estanho.' },
      { n: 'Pedra Velha de Aferir', tipo: 'ruina_antiga', x: 0.646, y: 0.496, desc: 'Um bloco de granito do tamanho de um homem agachado, gasto e marcado com números antigos, que servia de contrapeso da balança antes do Império. Os balanceiros sentam nela para fazer as contas, porque dizem que ela não mente.' },
      { n: 'Ribeira Seca', tipo: 'rio', x: 0.626, y: 0.556, desc: 'Um leito de rio quase sempre vazio, de pedras brancas, que só corre no degelo e por três semanas. As aldeias marcam o ano pelo dia em que a água chega.' },
      { n: 'Restolhal dos Monges', tipo: 'vale', x: 0.679, y: 0.524, desc: 'Campos de restolho cinzento em volta do Mosteiro do Jejum, lavrados pelos noviços, onde o trigo nasce e morre sem nunca encher a espiga. Os monges colhem a palha e a comem.' },
      { n: 'Alto do Meio-Caminho', tipo: 'pico', x: 0.596, y: 0.496, desc: 'O morro mais alto da comarca, ao lado da estrada que leva à Estalagem do Meio-Caminho, com uma cruz de madeira no topo. Quem foi posto para fora pela porta da estalagem costuma ser achado ali de manhã.' }
    ],
    toponimos: {
      prefixos: ['Prato', 'Eira', 'Peso', 'Palha', 'Balança', 'Joio', 'Feixe'],
      sufixos: [' da Eira', ' do Fiel', ' Leve', ' do Jejum', ' de Pedra', ' do Prato'],
      nomes: ['Prato Largo', 'Eirinha', 'Peso Certo', 'Três Feixes', 'Palhal', 'Conta Fechada', 'Grão Contado', 'Pedrinha', 'Casal do Fiel', 'Balança Velha', 'Sítio do Leve', 'Joiotal', 'Fita de Palha', 'Degrau do Monge', 'Restolho', 'Caldo dos Santos', 'Meia Arroba', 'Pedra Branca da Eira', 'Mão Vazia', 'Arroba Funda', 'Vento da Eira', 'Prato Vazio']
    },
    estrada: [
      'O vento do planalto levanta palha morta em redemoinhos que andam pela estrada como gente.',
      'Uma família sobe para a eira com sacos nas costas, do avô à criança, todos curvados do mesmo jeito.',
      'A balança de ferro da Eira do Peso aparece ao longe, com os dois pratos parados no ar.',
      'Um noviço do Mosteiro do Jejum passa, tão magro que o hábito parece pendurado num cabide.',
      'Pedrinhas do tamanho de um grão estão juntadas em montinhos na beira do caminho.',
      'Um coletor de Ferro confere uma lista de pesos, molhando o dedo na língua a cada página.',
      'Na porta de uma casa, um feixe de palha com fita balança no vento; na casa ao lado, nada.',
      'O sino do mosteiro toca a hora da fome, e os monges param no campo de mãos postas.',
      'A estrada para a Estalagem do Meio-Caminho tem marcas de corpo arrastado até o alto do morro.',
      'Um velho pesa uma pedra na mão, depois outra, e guarda a mais leve no bolso.',
      'O céu é baixo e amarelo, e a eira de pedra brilha embaixo dele como uma moeda gasta.'
    ],
    pequenas: [
      'Uma mãe pesa os filhos na mão, um por um, antes de dormir, e não diz o resultado.',
      'Um rico de Ferrumgard chega ao mosteiro com o monge que alugou para jejuar por ele e reclama que o monge está gordo.',
      'Duas irmãs discutem quem sobe no prato largo, e cada uma insiste que é a mais pesada.',
      'O fiel da balança passa a cavalo, e as crianças correm para dentro de casa antes que ele as olhe.',
      'Um menino jura a quem quiser ouvir que viu o fiel trocar a pedra, e a mãe tapa a boca dele com a mão.',
      'Um noviço foge do mosteiro com um pão debaixo do hábito e é pego no portão pelos próprios irmãos.',
      'Na estalagem, um coletor e um lavrador comem lado a lado, de faca na mesa, sem trocar uma palavra.',
      'Uma velha separa as pedrinhas do grão da vizinha, uma por uma, para a vizinha não ser pega.',
      'Um homem que já subiu no prato largo volta depois de três anos, e ninguém da família o reconhece.',
      'Um balanceiro oferece ao grupo o próprio peso em trabalho por um saco de grão.',
      'Crianças brincam de balança com uma tábua sobre uma pedra, e a que sobe perde.'
    ],
    lendas: [
      'Dizem que a Pedra Velha de Aferir pesava certo porque tinha dentro o coração de um juiz honesto, e que o Império a trocou pela pedra nova no mesmo ano em que a fome começou. Quem encosta o ouvido nela à noite ouve um coração batendo devagar, cansado.',
      'Conta-se que num certo ano a conta de todas as aldeias fechou exata, grão por grão, pela primeira vez na história da eira. O fiel desconfiou e mandou pesar de novo, e na segunda pesagem faltou o peso de uma aldeia inteira, que subiu no prato largo e nunca voltou.',
      'Os monges do Jejum contam que, se um deles jejuar até morrer pelo mesmo rico, o rico morre de fome no mesmo dia, de barriga cheia, no meio do jantar. Por isso os ricos de Ferrumgard trocam de monge a cada lua.'
    ]
  },

  ter_searas_pretas: {
    reg: 'terra_magra', n: 'Searas Pretas',
    centro: [0.661, 0.634],
    resumo: 'As Searas Pretas são as terras do leste da Terra Magra em volta da Seara Negra, o único campo da região onde o trigo amadurece: preto, grosso e pesado, num chão que foi vala comum no ano da grande fome. Os coletores de Ferro nunca tocaram nele, por superstição ou por nojo, e os famintos o colhem à noite e fazem um pão escuro que enche a barriga e dá sonhos com os mortos da vala. Quem come o pão preto por muito tempo começa a falar dormindo com vozes que não são as suas, e as famílias da comarca já não estranham. Em volta da seara, o resto dos campos é cinzento como no resto da Terra Magra, e as cruzes de espantalho têm gente de verdade.',
    senhor: { n: 'Inácio Joio', titulo: 'cura da seara', desc: 'Padre da capela de taipa da Seara Negra, que benze o trigo preto toda lua e decide quem pode colher e quanto. Fica com um saco em cada dez para a capela, e os sacos da capela vão, à noite, para compradores de Ferrumgard que pagam caro por pão que dá sonhos.' },
    povo: 'searistas (os do pão preto; os outros magrenses dizem os que comem os mortos)',
    fala: 'Falam devagar, como quem acorda, e às vezes trocam o nome das pessoas pelo de outras que já morreram, sem perceber. Chamam o pão preto de "pão dos avós" e o sonho que ele dá de "visita": "Comi o pão dos avós e tive visita a noite inteira" e "Não liga, que ela fala com a voz do tio quando dorme."',
    costumes: [
      'Antes de colher o trigo preto, cada searista pede licença à vala em voz alta, dizendo o nome de um morto do ano da fome; quem não sabe nenhum nome não colhe.',
      'Ninguém das Searas dorme sozinho num quarto: quem come o pão preto fala dormindo, e alguém da família tem de estar acordado para ouvir e responder.',
      'Os searistas não fazem espantalho de palha: fazem de roupa velha dos mortos, recheada de joio, porque dizem que os corvos respeitam o cheiro.'
    ],
    prato: { n: 'Pão dos avós', desc: 'Pão escuro e pesado de trigo preto da Seara Negra, de miolo úmido e cheiro de terra revolvida, que sustenta um dia inteiro de trabalho com uma fatia. Dá sono pesado e sonhos que não são de quem come.' },
    bebida: { n: 'Cerveja preta de seara', desc: 'Cerveja grossa e amarga feita com a palha e os grãos quebrados do trigo preto, fermentada em potes de barro enterrados na beira da seara. Quem bebe muito chora sem saber por quê.' },
    santo: { n: 'Os Avós da Vala', desc: 'Os mortos do ano da grande fome, enterrados sem nome debaixo da Seara Negra, que os searistas tratam como família e a quem agradecem o trigo. Não há imagem: há a seara, e há o silêncio dela ao meio-dia.', rito: 'Na noite da colheita, cada família leva à beira da seara um prato vazio e uma colher e os deixa ali até de manhã, para os avós saberem que não foram esquecidos e que ainda há fome.' },
    lei: 'Nas Searas Pretas, quem colhe trigo preto sem a bênção do cura passa uma noite amarrado a uma cruz de espantalho no meio da seara, com um pão preto pendurado no pescoço. Quem vende pão preto fora da comarca sem passar pela capela tem a língua marcada a brasa.',
    conflito: 'O Celeiro do Rei mandou dizer que neste ano a Seara Negra entra na coleta, porque um intendente de Ferrumgard provou o pão e gostou. Os searistas juram que preferem queimar o trigo a entregá-lo, e o cura, que vende o pão escondido há anos, não sabe de que lado ficar.',
    marcos: [
      { n: 'Vala do Ano da Fome', tipo: 'vale', x: 0.641, y: 0.644, desc: 'Uma depressão comprida e funda ao sul da Seara Negra, onde a terra afundou sobre os corpos e o trigo preto cresce mais alto. Ali ninguém fala alto e ninguém pisa sem tirar as botas.' },
      { n: 'Colinas do Joio', tipo: 'serra', x: 0.681, y: 0.594, desc: 'Morros baixos cobertos de joio e de capim cinzento, de onde as famílias vigiam a estrada do Celeiro nas noites de colheita. Os vigias assobiam como coruja quando vem coletor.' },
      { n: 'Riacho Preto', tipo: 'rio', x: 0.681, y: 0.664, desc: 'Um fio de água escura que nasce no meio da seara e corre para o leste, com gosto de ferro e de terra. As mães lavam nele o trigo preto antes de moer, para tirar o sonho ruim.' },
      { n: 'Campo dos Espantalhos', tipo: 'vale', x: 0.651, y: 0.681, desc: 'Campos de trigo cinzento cheios de cruzes de espantalho, umas de roupa velha recheada de joio, outras com gente pregada pelos pulsos e chapéu de palha. De longe não se sabe quais são quais.' },
      { n: 'Morro da Semente', tipo: 'pico', x: 0.681, y: 0.626, desc: 'Um morro pelado com uma pedra furada no topo, onde, dizem, se escondeu a última semente boa da Terra Magra. Muita gente já cavou ali, e o morro está cheio de buracos.' }
    ],
    toponimos: {
      prefixos: ['Seara', 'Joio', 'Espiga', 'Vala', 'Cruz', 'Sonho', 'Coruja'],
      sufixos: [' dos Avós', ' do Cura', ' da Vala', ' do Sonho', ' de Palha', ' da Noite'],
      nomes: ['Seara Funda', 'Pão Preto', 'Joial', 'Espiga Grossa', 'Cruz de Roupa', 'Casal dos Avós', 'Sonhada', 'Vala Mansa', 'Trigo da Noite', 'Capela de Taipa', 'Mesa dos Avós', 'Semente Escondida', 'Fala-Dormindo', 'Três Cruzes', 'Riacho Escuro', 'Sítio da Visita', 'Palheiro do Cura', 'Colher Velha', 'Pé Descalço', 'Corujal', 'Joio Bravo', 'Restolho Preto']
    },
    estrada: [
      'No meio dos campos cinzentos aparece de repente uma mancha de trigo preto, alto e pesado, balançando sem vento.',
      'Um homem dorme encostado num muro e fala, de olhos fechados, com voz de mulher velha.',
      'As cruzes de espantalho se enfileiram na beira da estrada, e algumas têm botas de verdade.',
      'Um assobio de coruja corta o campo em pleno dia, e outro responde de longe.',
      'Pratos vazios com colheres estão deixados na beira da seara, limpos, alinhados.',
      'O cheiro do pão preto assando sai das casas, quente, de terra molhada.',
      'Uma criança descalça atravessa o trigo preto com as botas na mão.',
      'O riacho escuro corre ao lado do caminho, sem som nenhum.',
      'Corvos pousam nos espantalhos de roupa velha e não bicam nada.',
      'Um coletor de Ferro para na beira da Seara Negra, olha por um bom tempo e dá meia-volta.',
      'Ao meio-dia, um silêncio desce sobre o campo, e até os pardais param.'
    ],
    pequenas: [
      'Uma velha chama o grupo pelos nomes de filhos que perdeu, um nome para cada um, e sorri.',
      'Um menino conta, muito sério, que o avô morto o visitou à noite e mandou dizer que a seara não é do Rei.',
      'O cura conta sacos de trigo preto na porta da capela e anota numa folha que esconde na manga.',
      'Um casal discute porque o marido falou dormindo com a voz de um homem que ela amou antes dele.',
      'Uma família oferece aos viajantes uma fatia de pão preto e fica olhando para ver se eles comem.',
      'Um forasteiro de Ferrumgard compra pão preto escondido e pede que embrulhem em pano duplo.',
      'Um homem pregado numa cruz no meio do trigo cinzento ainda respira, e a família dele traz água às escondidas.',
      'Duas crianças colhem trigo preto à noite e pedem licença à vala aos sussurros, cada uma com um nome diferente.',
      'Uma mulher acordada a noite inteira ao lado do marido adormecido anota num papel tudo o que ele diz.',
      'Um velho jura que já cavou o Morro da Semente inteiro e que a semente está num lugar que ele não conta a ninguém.',
      'Uma moça que nunca comeu o pão preto é olhada na aldeia como quem tem alguma coisa a esconder.'
    ],
    lendas: [
      'Dizem que o trigo da Seara Negra ficou preto porque os mortos da vala comeram terra antes de morrer, de tanta fome, e que agora devolvem o que comeram em forma de pão. Quando o último deles terminar de devolver, a seara vai ficar cinzenta como as outras.',
      'Conta-se que um coletor de Ferro colheu uma vez um saco de trigo preto para o Celeiro e naquela noite sonhou com cada um dos mortos da vala, um por um. Acordou de cabelo branco e foi sentar na beira da seara para pedir desculpas, e morreu ali, e o trigo cresceu por cima dele em uma semana.',
      'Os searistas contam que quem come pão preto todas as noites durante um ano inteiro acaba sonhando com o próprio enterro, e que, se não chorar no sonho, nunca mais vai sentir fome. Ninguém sabe se é verdade, porque todos choram.'
    ]
  },

  ter_sombra_celeiro: {
    reg: 'terra_magra', n: 'Sombra do Celeiro',
    centro: [0.584, 0.636],
    resumo: 'A Sombra do Celeiro são as aldeias em volta do Celeiro do Rei, a fortaleza de pedra onde o grão confiscado da Terra Magra apodrece trancado e de onde sai cheiro de pão pelas seteiras. Quem vive ali trabalha para a fortaleza, como carroceiro, porteiro, catador de rato ou lavadeira de soldado, e é desprezado pelo resto da região por comer da mão que tira. Atrás das carroças do Celeiro andam os respigadores, velhos e crianças que catam do chão o grão que cai, e a meirinha manda contar até esses grãos. É a única terra da região onde há gente de barriga quase cheia, e é a que tem mais medo.',
    senhor: { n: 'Ermelinda Trigal', titulo: 'meirinha do Celeiro', desc: 'Magrense de nascimento, subiu a meirinha delatando a própria aldeia, e hoje comanda os carroceiros, os porteiros e os respigadores em nome dos oficiais de Ferro da fortaleza. Sabe de quem é cada saco que entra e de quem é cada saco que sai pela porta dos fundos à noite, e cobra das duas coisas.' },
    povo: 'celeireiros (os do Celeiro; os outros magrenses dizem lambe-sacos)',
    fala: 'Falam com o jeito servil de quem depende de patrão, baixinho, e se calam no meio da frase quando um soldado passa. Contam tudo de dois em dois, como o porteiro do Celeiro, e chamam o grão de "o do Rei" mesmo quando é deles: "Um, dois, e não me pergunta de onde veio" e "Isso aí é do Rei, larga."',
    costumes: [
      'As famílias dos carroceiros comem de portas fechadas e janelas tapadas, para que o cheiro da comida não chegue aos vizinhos respigadores.',
      'Os respigadores amarram um saquinho no pescoço das crianças e as mandam atrás das carroças; o saquinho que volta cheio é festejado com um grão a mais na sopa da criança.',
      'Na porta do Celeiro, todo mundo que passa encosta o nariz numa seteira e respira fundo o cheiro do pão, de graça, e os soldados deixam, porque acham graça.'
    ],
    prato: { n: 'Sopa de respigo', desc: 'Sopa rala de grão catado do chão, ainda com terra e um pouco de esterco de cavalo, lavado três vezes e cozido com raiz-de-cão. É a sopa dos respigadores, e os carroceiros fingem que nunca a comeram.' },
    bebida: { n: 'Cerveja de rato', desc: 'Cerveja turva feita com o grão roído pelos ratos do Celeiro, que os catadores de rato recolhem e vendem barato. Tem um gosto adocicado que ninguém comenta.' },
    santo: { n: 'Santa Respiga', desc: 'Uma velha respigadora que, dizem, catou atrás das carroças do Celeiro por sessenta anos e nunca ficou com um grão para si, dando tudo às crianças da aldeia. Os celeireiros a pintam curvada, de saco no pescoço, nos muros de taipa.', rito: 'Quem cata o primeiro grão do dia atrás de uma carroça não o come: joga-o por cima do ombro esquerdo e diz "para a Respiga", e só então começa a catar para si.' },
    lei: 'Na Sombra do Celeiro, o grão que cai de uma carroça é do Rei até tocar o chão, e é do respigador depois. Quem empurra o saco para cair perde a mão para a fortaleza, e quem pega o grão antes de tocar o chão perde as duas.',
    conflito: 'Os ratos do Celeiro estão comendo mais grão do que nunca, e os oficiais de Ferro acusam as aldeias da Sombra de roubar e pôr a culpa nos ratos. A meirinha prometeu entregar dez culpados até a próxima lua, e as famílias de carroceiros e de respigadores já se acusam umas às outras para não estar na lista.',
    marcos: [
      { n: 'Morro das Seteiras', tipo: 'pico', x: 0.596, y: 0.566, desc: 'Um morro calvo ao norte do Celeiro, de onde se veem as seteiras da fortaleza soltando fumaça de forno. Os respigadores sobem ali para sentir o cheiro de pão quando o vento sopra do sul.' },
      { n: 'Valas dos Ratos', tipo: 'vale', x: 0.561, y: 0.619, desc: 'Valetas compridas cavadas a oeste da fortaleza, onde se joga o grão podre do Celeiro e onde os ratos fazem cidade. Os catadores de rato trabalham ali de noite, com lanterna e porrete.' },
      { n: 'Ribeiro do Moinho Parado', tipo: 'rio', x: 0.601, y: 0.646, desc: 'Um ribeiro que movia o moinho do Celeiro antes de o Império decidir que grão moído some mais fácil que grão inteiro. A roda está parada há vinte anos, coberta de musgo, e as crianças pescam sentadas nela.' },
      { n: 'Lagoa do Pão', tipo: 'lago', x: 0.556, y: 0.654, desc: 'Uma lagoa rasa onde os soldados do Celeiro jogam o pão que sobra e mofa, para não dar aos aldeões. As carpas da lagoa são enormes, e pescá-las é crime.' },
      { n: 'Trigal do Rei', tipo: 'vale', x: 0.594, y: 0.674, desc: 'Os únicos campos da Terra Magra lavrados com semente boa, cercados de estacas e vigiados por soldados, onde o trigo nasce dourado e vai inteiro para dentro da fortaleza. Os lavradores que trabalham ali são revistados na saída, até a boca.' }
    ],
    toponimos: {
      prefixos: ['Saco', 'Seteira', 'Carroça', 'Respiga', 'Rato', 'Porteira', 'Grão'],
      sufixos: [' do Rei', ' do Celeiro', ' de Baixo', ' da Meirinha', ' das Carroças', ' dos Ratos'],
      nomes: ['Um-Dois', 'Porta dos Fundos', 'Saco Furado', 'Respigal', 'Rataria', 'Seteirinha', 'Casal do Carroceiro', 'Grão no Chão', 'Moinho Parado', 'Lambe-Saco', 'Rua das Lavadeiras', 'Sítio da Meirinha', 'Carroça Torta', 'Estaca do Rei', 'Pão Mofado', 'Cheiro de Pão', 'Fila do Portão', 'Saquinho', 'Ponte das Carroças', 'Respiga Velha', 'Lagoa Proibida', 'Seis Seteiras']
    },
    estrada: [
      'O cheiro de pão quente sai das seteiras do Celeiro e atravessa a estrada, e todo mundo diminui o passo.',
      'Uma carroça carregada passa devagar, e atrás dela uma fila de crianças curvadas cata grão no chão.',
      'O porteiro do Celeiro conta em voz alta, um, dois, e só então destrava a porta.',
      'Ratos grandes atravessam a estrada sem pressa, de barriga cheia.',
      'Soldados de Ferro gordos jogam dados na sombra do muro, com pão branco ao lado.',
      'Uma lavadeira estende uniformes de soldado num varal comprido, e nenhum tem remendo.',
      'Os campos cercados do Trigal do Rei brilham dourados no meio da terra cinzenta.',
      'Um catador de rato passa com uma vara cheia de ratos mortos pendurados pelo rabo.',
      'A roda do moinho parado range no vento, sem girar.',
      'Um carroceiro cumprimenta o grupo, e uma velha na beira da estrada cospe no rastro dele.',
      'De noite, uma porta pequena nos fundos do Celeiro se abre, e uma carroça sem lanterna sai.'
    ],
    pequenas: [
      'Um respigador velho mostra a mão vazia e diz que foi um dia bom, porque ainda tem a mão.',
      'Uma criança de carroceiro come pão branco escondida atrás da casa, e outra criança, magra, a olha da cerca.',
      'A meirinha passa lendo uma lista em voz baixa, e as pessoas param de trabalhar para ouvir se o nome delas está nela.',
      'Um soldado joga um pão mofado na lagoa e ri quando três meninos se jogam atrás.',
      'Uma mulher tenta vender ao grupo um rato gordo do Celeiro, assado, dizendo que é carne de rei.',
      'Um carroceiro deixa cair um saco de propósito e olha para o outro lado enquanto as crianças catam.',
      'Dois vizinhos, um carroceiro e um respigador, fingem não se conhecer na frente do soldado.',
      'Uma velha encosta o nariz na seteira do Celeiro, fecha os olhos e chora sem barulho.',
      'Um catador de rato jura que viu sair do Celeiro um rato do tamanho de um cão, com um saco nas costas.',
      'Uma família pinta Santa Respiga no muro de casa, e no dia seguinte alguém pinta um saco cheio no pescoço dela.',
      'Um menino conta grãos de dois em dois, como o porteiro, e a mãe dá um tapa na mão dele.'
    ],
    lendas: [
      'Dizem que no fundo do Celeiro há um salão onde o grão de cem anos de coleta está empilhado até o teto, podre, preto, morno como um corpo, e que no meio dele dorme uma coisa que come grão e vai acordar quando o salão estiver cheio. Por isso o Celeiro nunca esvazia.',
      'Conta-se que Santa Respiga, no último dia de vida, catou atrás das carroças um único grão de ouro e o plantou no quintal, e que dali nasceu o Trigal do Rei. O Império tomou o campo no ano seguinte e enforcou o neto dela por dizer que era da família.',
      'Os catadores de rato juram que os ratos do Celeiro falam entre si com voz de gente e repetem os nomes que a meirinha lê nas listas. Quando um rato diz o seu nome no escuro, é porque você está na próxima.'
    ]
  },

  ter_panelas: {
    reg: 'terra_magra', n: 'Terra das Panelas',
    centro: [0.529, 0.716],
    resumo: 'A Terra das Panelas é o miolo faminto da Terra Magra, em volta de Grãoseco, onde cada aldeia vive de uma panela comunitária sempre no fogo na praça e ninguém pergunta o que vai nela. As quintas-feiras são de conselho: três cadeiras, uma vela e uma folha de papel, a lista do inverno, que não se discute fora da casa do chefe. Mais ao sul ficam a Mesa Longa, o salão onde a comida nunca falta e de onde ninguém volta igual, e a Aldeia Sem Crianças, onde os pais sorriem demais. Os panelistas são os mais pobres de uma terra pobre, e os mais generosos, do jeito mais terrível que existe.',
    senhor: { n: 'Fortunata Raso', titulo: 'coletora-geral', desc: 'Coletora de Ferro das aldeias do centro da Terra Magra, filha de lavradores, que marca a cota de cada panela no começo do outono e volta com os soldados no fim do inverno para conferir. Nunca entra numa casa de conselho, mas os conselhos de quinta-feira fazem a lista pensando nela.' },
    povo: 'panelistas (gente da panela; os do Celeiro dizem os do caldo)',
    fala: 'Falam pouco e baixo, para economizar força, e usam meias palavras para tudo que diz respeito ao inverno. Dizem "foi morar com parentes" para quem não aparece mais e "pôr na panela" para qualquer coisa dada à aldeia: "O seu Gumercindo foi morar com parentes, Deus o tenha" e "Pus na panela, não é mais meu."',
    costumes: [
      'Quem chega a uma aldeia das Panelas põe alguma coisa na panela da praça antes de comer dela, nem que seja uma raiz, um couro ou um punhado de terra; quem não põe nada não come, e quem põe demais é vigiado.',
      'Nas quintas-feiras de conselho, ninguém da aldeia acende fogo em casa: todos ficam olhando a vela que se vê pela fresta da casa do chefe, e a aldeia inteira respira quando ela apaga.',
      'As mulheres da pá, que mexem a panela da praça, nunca provam o caldo, e quando uma delas prova é porque vai deixar o ofício.'
    ],
    prato: { n: 'O caldo da semana', desc: 'O caldo da panela da praça, que recebe tudo o que a aldeia junta na semana, raiz, couro, osso, larva, folha, e mais alguma coisa no fim do inverno. Ninguém pergunta, ninguém recusa, e todo mundo come o mesmo, do chefe ao órfão.' },
    bebida: { n: 'Chá de quinta-feira', desc: 'Chá ralo de raiz-de-cão servido só nas noites de conselho, em três xícaras, uma para cada cadeira. O que sobra no bule é derramado na porta, para quem está na lista beber primeiro.' },
    santo: { n: 'A Mulher da Pá', desc: 'A primeira mulher da pá de Grãoseco, que, dizem, mexeu a panela sozinha durante o inverno mais longo e nunca deixou ninguém ver o que punha dentro. Os panelistas pedem a ela que o inverno seja curto e que a lista seja pequena.', rito: 'No primeiro dia de frio, a mulher da pá mais velha bate três vezes com a pá na borda da panela e diz o nome de todos os vivos da aldeia, e quem tem o nome dito come primeiro naquela semana.' },
    lei: 'Na Terra das Panelas, quem esconde comida da panela da praça come por último durante um inverno inteiro, e o nome dele entra na lista antes do de qualquer velho. Quem foge da aldeia depois de ter o nome na lista é caçado pela própria família.',
    conflito: 'A coletora-geral dobrou a cota das panelas neste outono, e os conselhos de quinta-feira terão de fazer listas duas vezes maiores. Os mais velhos começaram a sair à noite na direção da Mesa Longa para não pesar na lista, e os filhos não sabem se os seguram ou se rezam para que cheguem.',
    marcos: [
      { n: 'Campos da Lista', tipo: 'vale', x: 0.509, y: 0.706, desc: 'Campos de trigo cinzento entre Grãoseco e a Aldeia Sem Crianças, onde cada aldeia tem um pedaço cercado de pedras e uma cruz com os nomes dos que foram morar com parentes. As cruzes estão cheias de nomes, escritos uns por cima dos outros.' },
      { n: 'Morro do Defumador', tipo: 'serra', x: 0.554, y: 0.694, desc: 'Um morro baixo com um barracão de pedra sem janela no topo, o defumador comum de três aldeias. No inverno sai fumaça dele, e ninguém sobe para ver o que está pendurado.' },
      { n: 'Ribeira da Panela', tipo: 'rio', x: 0.536, y: 0.754, desc: 'Um riacho raso onde as mulheres da pá lavam a panela grande uma vez por estação, esfregando com areia. A água desce gordurosa por um dia inteiro, e os peixes sobem para comer.' },
      { n: 'Bosque das Bolotas', tipo: 'floresta', x: 0.524, y: 0.676, desc: 'Um carvalhal magro ao sul de Grãoseco, de onde sai a bolota da papa de inverno, catada até a última. Os carvalhos estão descascados até a altura de um homem, porque casca também vai para a panela.' },
      { n: 'Lagoa Magra', tipo: 'lago', x: 0.504, y: 0.741, desc: 'Uma lagoa rasa de água turva perto da Aldeia Sem Crianças, onde às vezes boiam brinquedos de madeira. Os pais da aldeia vêm pescá-los e os levam de volta para casa, sorrindo.' }
    ],
    toponimos: {
      prefixos: ['Panela', 'Caldo', 'Pá', 'Lista', 'Bolota', 'Vela', 'Tacho'],
      sufixos: [' da Praça', ' de Quinta', ' do Conselho', ' de Inverno', ' dos Parentes', ' do Frio'],
      nomes: ['Três Cadeiras', 'Panela Velha', 'Caldo Ralo', 'Casa do Chefe', 'Vela Curta', 'Bolotal', 'Morar-com-Parentes', 'Tacho Grande', 'Quinta-Feira', 'Couro Cozido', 'Sítio da Pá', 'Raiz-de-Cão', 'Folha Única', 'Lista Curta', 'Fumaceiro', 'Fogo da Praça', 'Panelinha', 'Cruz dos Nomes', 'Inverno Longo', 'Mão no Caldo', 'Carvalho Pelado', 'Larvário', 'Banco Vazio', 'Vela Apagada', 'Terceira Cadeira']
    },
    estrada: [
      'A fumaça da panela da praça é a primeira coisa que se vê de cada aldeia, fina e cinzenta.',
      'As crianças sentadas na beira do caminho não se levantam quando o grupo passa: economizam força.',
      'Uma mulher da pá mexe a panela grande com as duas mãos, de olhos fechados, sem provar.',
      'Uma cruz de madeira na beira do campo está coberta de nomes, escritos uns por cima dos outros.',
      'Os carvalhos do bosque estão sem casca até a altura de um homem, brancos como ossos.',
      'Um velho caminha devagar na direção do sul, sozinho, com uma trouxa pequena, sem olhar para trás.',
      'O vento traz de longe um cheiro de banquete, de carne assada e pão quente, e todo mundo finge não sentir.',
      'Uma vela acesa brilha pela fresta de uma casa no meio da tarde, e a rua está vazia.',
      'No varal de uma casa da Aldeia Sem Crianças, roupinhas secam ao sol, e ninguém as usa.',
      'Um cão magro segue o grupo por uma légua inteira e desaparece quando passa perto de uma aldeia.',
      'A fumaça do defumador do morro sobe preta e grossa, e ninguém olha para ela.'
    ],
    pequenas: [
      'Uma menina oferece à panela da praça o único sapato que tem, e a mulher da pá aceita sem dizer nada.',
      'O chefe de uma aldeia passa a quinta-feira inteira escrevendo e riscando uma lista, e chora sozinho depois.',
      'Um velho pergunta ao grupo se a Mesa Longa é muito longe e se lá servem caldo quente.',
      'Duas famílias brigam porque uma pôs na panela um couro de bota e a outra jura que era couro de outra coisa.',
      'Uma criança conta os vizinhos nos dedos e se atrapalha porque eram mais na semana passada.',
      'Um homem queima uma folha de papel na vela do conselho, e a aldeia inteira respira aliviada.',
      'Uma mãe da Aldeia Sem Crianças convida o grupo para jantar e põe na mesa pratos para os filhos que não estão.',
      'Uma mulher da pá prova o caldo pela primeira vez em vinte anos, e as outras param de mexer.',
      'Um coletor de Ferro confere a cota de uma panela enfiando uma vara de medir no caldo.',
      'Um menino guarda uma larva frita no bolso para o dia em que o nome dele sair na lista.',
      'Uma avó ensina a neta a andar devagar e a não rir, para durar mais.'
    ],
    lendas: [
      'Dizem que a primeira mulher da pá de Grãoseco, no fim do inverno mais longo, pôs a si mesma na panela, para que a aldeia não precisasse fazer a lista. Desde então as mulheres da pá não provam o caldo, porque têm medo de reconhecer o gosto.',
      'Conta-se que a Mesa Longa já foi a casa de um senhor generoso que nunca negou comida a ninguém, e que a mesa cresceu um pouco a cada convidado que ficou. Hoje ela é tão comprida que quem senta numa ponta não vê a outra, e ninguém sabe quem está na cabeceira.',
      'Os panelistas contam que, se a vela de um conselho se apagar sozinha antes de a lista terminar, ninguém daquela aldeia morre naquele inverno. Já aconteceu duas vezes em cem anos, e nas duas o chefe do conselho foi achado morto de manhã, sentado na terceira cadeira.'
    ]
  },

  ter_moenda: {
    reg: 'terra_magra', n: 'A Moenda',
    centro: [0.599, 0.736],
    resumo: 'A Moenda é a terra do Moinho dos Ossos e da Feira dos Braços, a sudeste da Terra Magra, onde os mortos viram farinha e os vivos viram trabalho. As famílias trazem os seus mortos de carroça até o moinho de pedra e voltam para casa com um saco de farinha de osso, que engrossa o pão de quem não tem trigo e garante que o morto não levante. Na beira da estrada, os famintos sentam em fila com uma placa no pescoço dizendo o que sabem fazer e por quanto tempo se vendem, e são pagos em comida. Os moendeiros dizem que nada se perde na Moenda, e é verdade.',
    senhor: { n: 'Gaudêncio Farelo', titulo: 'moleiro-mor', desc: 'Dono do Moinho dos Ossos e da feira que cresceu em volta dele, diz fazer caridade e cobra um saco em cada três pela moagem. Tem um livro com o peso de cada morto moído nos últimos trinta anos e vende partes dele aos agenciadores da Feira dos Braços, que sabem assim quais famílias estão perto do fim.' },
    povo: 'moendeiros (gente do moinho; os de fora dizem comedores de avô)',
    fala: 'Falam com uma praticidade seca, sem rodeios, e tratam o corpo como coisa, porque de outro jeito não aguentariam. Chamam a farinha de osso de "farinha da família" e a placa da feira de "o cartaz": "Esse pão tem farinha da família, come com respeito" e "Pendurei o cartaz: três anos de lavoura por um saco por mês."',
    costumes: [
      'O saco de farinha da família é guardado num nicho da parede com o nome do morto escrito no pano, e só se abre no dia de fazer o pão, que a família come em silêncio.',
      'Quem pendura o cartaz na Feira dos Braços corta o cabelo bem curto antes, para mostrar que não esconde doença, e a família guarda o cabelo até a pessoa voltar.',
      'As crianças moendeiras brincam de moinho girando em roda de mãos dadas, e quem solta a mão primeiro vira farinha.'
    ],
    prato: { n: 'Pão de família', desc: 'Pão cinzento e áspero de farinha de osso misturada com farelo e raiz, que range nos dentes e enche a barriga por um dia. Cada família diz que o seu tem gosto diferente, e não diz de quê.' },
    bebida: { n: 'Água de mó', desc: 'A água que escorre da mó do Moinho dos Ossos, branca e grossa, que os pobres recolhem em baldes e bebem fervida como se fosse leite. O moleiro cobra por balde.' },
    santo: { n: 'O Moleiro Bom', desc: 'O primeiro moleiro dos ossos, que, dizem, moeu o próprio pai no ano da grande fome para fazer pão para a aldeia e depois pediu para ser moído também. Os moendeiros o chamam de santo, e o moleiro-mor de hoje o chama de exemplo.', rito: 'Antes de entregar um morto ao moinho, a família põe uma moeda de cobre na boca dele e a tira de volta no último instante, dizendo "ficou o valor", para o morto saber que ainda vale alguma coisa.' },
    lei: 'Na Moenda, o morto que não é moído em oito dias passa a ser do moinho, e a família perde o direito à farinha dele. Quem se vende na Feira dos Braços e foge antes do prazo pode ser levado ao moinho pelo contratante, e o moleiro não pergunta se está morto.',
    conflito: 'Agenciadores de Durnhal compram na Feira dos Braços famílias inteiras para as minas, pagando em comida para o inverno, e nenhuma família voltou até agora. O moleiro-mor ganha comissão por família vendida, e as aldeias da Moenda começaram a esconder os filhos fortes nos porões quando os agenciadores chegam.',
    marcos: [
      { n: 'Ribeira da Moenda', tipo: 'rio', x: 0.611, y: 0.751, desc: 'O riacho que movia o Moinho dos Ossos antes de o moleiro trocar a roda de água por bois, que fazem menos barulho. A água desce branca de pó de osso até a feira.' },
      { n: 'Pedreira das Mós', tipo: 'serra', x: 0.619, y: 0.684, desc: 'Uma serra de pedra dura de onde saem as mós do moinho, talhadas por canteiros que se vendem na feira por dez anos de cada vez. Há mós abandonadas pela encosta, rachadas ao meio.' },
      { n: 'Vale das Carroças', tipo: 'vale', x: 0.586, y: 0.714, desc: 'O vale por onde as famílias descem com os mortos para o moinho, numa estrada funda de sulcos de roda. Nas manhãs de inverno há fila de carroças do vale inteiro, e ninguém conversa na fila.' },
      { n: 'Charco Branco', tipo: 'pantano', x: 0.574, y: 0.749, desc: 'Um charco onde o pó do moinho assenta em camadas e a água fica branca como leite azedo. Os bichos que vivem ali são pálidos, e os moendeiros não os comem, o que diz muito.' },
      { n: 'Outeiro dos Cartazes', tipo: 'serra', x: 0.636, y: 0.714, desc: 'Um outeiro ao lado do moinho onde os que se venderam esperam o contratante, sentados na grama com o cartaz no pescoço. Quem passa mais de um mês sem ser escolhido desce para o moinho, e não é para trabalhar.' }
    ],
    toponimos: {
      prefixos: ['Mó', 'Farinha', 'Cartaz', 'Saco', 'Farelo', 'Carroça', 'Moinho'],
      sufixos: [' da Família', ' do Moleiro', ' dos Braços', ' de Osso', ' da Fila', ' da Feira'],
      nomes: ['Moinho Velho', 'Saco de Avô', 'Fila da Manhã', 'Pão Cinzento', 'Farelal', 'Casal do Cartaz', 'Três Mós', 'Mó Rachada', 'Cabelo Curto', 'Feira Pequena', 'Sítio do Contratante', 'Pó Branco', 'Nicho da Parede', 'Sulco Fundo', 'Valor Ficado', 'Boi da Roda', 'Braço Alugado', 'Dez Anos', 'Moedinha', 'Leite de Mó', 'Saco Cheio', 'Pouso dos Agenciadores', 'Roda Calada', 'Cartaz Caído', 'Farinha Fina']
    },
    estrada: [
      'O rangido da mó do Moinho dos Ossos chega pela estrada, lento, como dentes moendo.',
      'Uma fila de carroças desce o vale, cada uma com um volume enrolado em pano, e ninguém conversa.',
      'Gente sentada na beira da estrada com cartazes no pescoço levanta a cabeça quando o grupo passa.',
      'O pó branco do moinho cobre as folhas, os telhados e as sobrancelhas de quem mora perto.',
      'Uma família volta do moinho com um saco nas costas e anda mais devagar do que foi.',
      'Um agenciador de Durnhal confere dentes e braços na feira e anota num caderno de capa de ferro.',
      'Bois cegos giram a roda do moinho, em círculos, sem ninguém tocar neles.',
      'O cheiro de pão de família assando sai das casas, quente e estranho.',
      'Um cartaz caído na estrada diz: sei arar, sei costurar, cinco anos por um saco por mês.',
      'Crianças brincam de roda na beira do caminho, cantando uma cantiga sobre farinha.',
      'O riacho corre branco ao lado da estrada, e a espuma dele não desmancha.'
    ],
    pequenas: [
      'Uma viúva pede ao moleiro que moa o marido devagar, e ele responde que a mó só tem uma velocidade.',
      'Um rapaz forte de cabelo raspado pergunta ao grupo se querem contratar alguém que sabe lutar.',
      'Uma família discute se põe o avô na carroça hoje ou espera ele terminar de morrer.',
      'Um agenciador oferece por um menino de doze anos o dobro do que oferece pelo pai dele.',
      'Uma mulher guarda o saco da mãe no nicho da parede e passa a mão no nome escrito no pano.',
      'Um velho da feira está sentado com o cartaz no pescoço há trinta dias e ainda sorri para quem passa.',
      'Um menino se esconde num porão com a irmã enquanto os agenciadores conversam com o pai na porta.',
      'O moleiro-mor lê em voz alta o peso de um morto, e a família inteira abaixa a cabeça.',
      'Uma moendeira oferece ao grupo uma fatia de pão de família e explica de quem é antes de eles morderem.',
      'Dois irmãos se vendem juntos na feira para não serem separados, e o contratante só quer um.',
      'Uma criança pergunta ao pai se, quando ele morrer, o pão dele vai ter gosto de quê.'
    ],
    lendas: [
      'Dizem que o Moleiro Bom não foi moído: quando chegou a vez dele, a mó parou sozinha e não girou mais por sete dias, e só voltou a girar quando ele morreu de fome sentado ao lado dela. Os moendeiros juram que a mó ainda para um instante, todo ano, no dia da morte dele.',
      'Conta-se que um pão de família feito com a farinha de uma mãe ficou quente por um ano inteiro dentro do nicho, e que o filho que o guardou não sentiu frio nem fome naquele inverno. Desde então, toda mãe da Moenda pede para ir para o pão do filho mais novo.',
      'Os agenciadores contam entre si que as famílias da Moenda vendidas para as minas de Durnhal não descansam quando morrem lá: continuam cavando, porque morreram longe da mó. Os moendeiros dizem que é por isso que preferem moer os seus.'
    ]
  },

  ter_restolhos_cinza: {
    reg: 'terra_magra', n: 'Restolhos de Cinza',
    centro: [0.501, 0.811],
    resumo: 'Os Restolhos de Cinza são o sul da Terra Magra, onde os campos já tocam as dunas negras do Cinzal e a cinza de Qal-Vitra cai sobre o trigo como neve morna. O trigo daqui nasce cinzento e morre preto, e os lavradores passam mais tempo varrendo a cinza das espigas do que colhendo, até desistirem e irem catar ouro derretido no Posto da Brasa. No meio dos campos fica o Cárcere do Grão, onde famílias inteiras que esconderam semente olham, por trás das grades, um saco de trigo pendurado fora do alcance. À noite o céu do sul é laranja, e os restolheiros dormem com o rosto virado para o norte.',
    senhor: { n: 'Herculano Sequeiro', titulo: 'alcaide do Cárcere', desc: 'Comandante do Cárcere do Grão, um velho soldado de Ferro que nunca deixou o sul e governa os Restolhos como governa os presos, pela fome e pela espera. Solta uma família por estação, a que confessar primeiro onde está o resto da semente, e faz as outras assistirem pela grade.' },
    povo: 'restolheiros (os da cinza; os do norte dizem os de cara suja)',
    fala: 'Falam cuspindo, porque a cinza entra na boca a cada frase, e põem um "sopra" no lugar de qualquer xingamento. Chamam a cinza que cai de "neve do sul" e o Posto da Brasa de "a saída": "Choveu neve do sul a noite inteira, perdi a espiga" e "O mais velho foi para a saída e voltou sem as sobrancelhas."',
    costumes: [
      'Os restolheiros varrem as espigas uma por uma com vassourinhas de pena de galinha, e os casamentos se fazem no campo, com os convidados varrendo enquanto os noivos juram.',
      'Toda casa tem na porta um balde de água para lavar o rosto ao entrar, e a água suja de cinza é guardada para regar a horta, porque cinza também é adubo.',
      'Os pais que vão para o Posto da Brasa deixam com os filhos um punhado de trigo cinzento num saquinho, para lembrá-los de voltar, e a maioria dos saquinhos espera para sempre.'
    ],
    prato: { n: 'Bolo de cinza', desc: 'Bolinho de farinha de trigo cinzento assado direto nas pedras quentes que se trazem do Cinzal, com uma crosta preta de cinza que ninguém raspa. Tem gosto de fumaça e um amargo no fim que fica na língua até o dia seguinte.' },
    bebida: { n: 'Água de balde', desc: 'Água de poço deixada a assentar no balde para a cinza descer, bebida da parte de cima com uma concha. A parte de baixo vai para as galinhas, e as galinhas dos Restolhos são pretas.' },
    santo: { n: 'O Varredor', desc: 'Um lavrador que, conta-se, varreu a cinza do campo todos os dias por quarenta anos sem colher uma espiga boa, e que no quadragésimo primeiro colheu um trigo dourado e morreu sorrindo antes de comer. Os restolheiros pedem a ele paciência, que é a única coisa que ainda têm de sobra.', rito: 'No primeiro dia de cada estação, a família inteira varre o campo em fila, do mais velho ao mais novo, e a última vassourada é dada pela criança, que depois enterra a vassoura velha na beira do campo.' },
    lei: 'Nos Restolhos, quem esconde semente vai com a família inteira para o Cárcere do Grão, e quem delata o esconderijo de outra família tira a sua de lá. Quem vai para o Posto da Brasa sem pagar a cota da estação perde a casa, e a casa vai para quem ficou.',
    conflito: 'A cinza do sul tem caído mais grossa a cada ano, e as aldeias do sul dos Restolhos já não colhem nada; metade dos homens foi para o Posto da Brasa e voltou queimada, ou não voltou. O alcaide continua cobrando das aldeias que restam a cota das que se esvaziaram, e as que restam voltaram a esconder semente, sabendo para onde isso leva.',
    marcos: [
      { n: 'Restolhal Cinzento', tipo: 'vale', x: 0.474, y: 0.811, desc: 'Campos largos de trigo morto e cinza, onde as espigas quebram ao toque e levantam uma nuvem preta. As vassourinhas de pena dos lavradores estão espetadas nas cercas, gastas até o cabo.' },
      { n: 'Dunas da Cinza Fria', tipo: 'deserto', x: 0.549, y: 0.811, desc: 'O começo das dunas negras do Cinzal, onde a cinza já não está quente e o vento a amontoa em ondas por cima dos campos abandonados. Às vezes uma duna anda e descobre um telhado.' },
      { n: 'Alto da Fumaça', tipo: 'pico', x: 0.486, y: 0.756, desc: 'O morro mais alto do sul da Terra Magra, de onde se vê de noite o brilho laranja de Qal-Vitra no horizonte. Os que vão para o Posto da Brasa param ali para olhar para trás pela última vez.' },
      { n: 'Ribeira de Cinza', tipo: 'rio', x: 0.506, y: 0.829, desc: 'Um riacho cinzento e lento, grosso de cinza, que corre para o sul e some nas dunas. As lavadeiras não lavam nele, e as crianças fazem nele bonecos de lama preta.' },
      { n: 'Charco Negro', tipo: 'pantano', x: 0.454, y: 0.844, desc: 'Um charco de água preta e cinza molhada no canto sudoeste da comarca, onde a lama tem cheiro de lareira apagada. Os restolheiros jogam ali o trigo podre e as vassouras velhas.' }
    ],
    toponimos: {
      prefixos: ['Cinza', 'Restolho', 'Vassoura', 'Espiga', 'Fumo', 'Balde', 'Pena'],
      sufixos: [' do Sul', ' da Duna', ' do Cárcere', ' da Saída', ' de Neve', ' do Varredor'],
      nomes: ['Neve do Sul', 'Vassourinha', 'Cara Suja', 'Espiga Morta', 'Cinzeiro', 'Casal do Varredor', 'Balde Preto', 'Duna Mansa', 'Telhado Enterrado', 'Pena de Galinha', 'Três Vassouras', 'Grade Velha', 'Saco Pendurado', 'Sítio da Saída', 'Galinha Preta', 'Trigal Morto', 'Fumaça Baixa', 'Saquinho de Trigo', 'Céu Laranja', 'Cinza Fria', 'Restolhal', 'Lama Preta', 'Pedra Quente', 'Sopra', 'Varrida']
    },
    estrada: [
      'Uma cinza fina cai do céu sem parar, e a estrada é preta de um lado ao outro.',
      'Um lavrador varre as espigas do campo uma por uma, com uma vassourinha de pena, sem levantar a cabeça.',
      'O brilho laranja do sul tinge as nuvens baixas, até de dia.',
      'Uma fila de homens magros segue para o sul com ganchos e sacos, em direção ao Posto da Brasa.',
      'Os muros do Cárcere do Grão aparecem baixos no meio do campo, com sacos de trigo pendurados do lado de fora de cada grade.',
      'Uma duna de cinza cobriu metade de uma casa, e a outra metade ainda tem cortina.',
      'Galinhas pretas ciscam a cinza da estrada atrás de qualquer coisa.',
      'Um menino lava o rosto num balde, e a água fica preta na hora.',
      'O vento muda, e chega do sul um cheiro de queimado que não é de lenha.',
      'Uma mulher espera na porta de casa olhando para o sul, com um saquinho de trigo nas mãos.',
      'Um homem de rosto queimado volta do sul pela estrada, sem sobrancelhas, contando moedas de ouro torto.'
    ],
    pequenas: [
      'Uma criança mostra ao grupo um pedaço de ouro derretido que o pai trouxe do sul e pergunta se dá para comprar um pai novo com aquilo.',
      'Pela grade do Cárcere, uma família inteira olha o saco de trigo pendurado do lado de fora, e ninguém fala.',
      'Um velho lavrador jura que no ano que vem a cinza vai parar e o trigo vai nascer dourado.',
      'Uma noiva varre o campo de vestido de casamento, e os convidados varrem atrás dela.',
      'Um soldado do Cárcere come pão sentado na frente das grades, devagar, por ordem do alcaide.',
      'Duas famílias discutem quem fica com a casa de um vizinho que foi para o Posto da Brasa sem pagar a cota.',
      'Um homem queimado demais volta do sul, e a família não o deixa entrar, com medo de que ele levante dentro de casa.',
      'Uma mulher enterra uma vassoura velha na beira do campo e diz uma oração ao Varredor.',
      'Um menino colhe uma única espiga quase dourada, e a família inteira vem ver, de joelhos.',
      'Um delator caminha pela aldeia de cabeça baixa, e as portas se fecham na frente dele uma por uma.',
      'Uma velha regou a horta com água de cinza por tanto tempo que as couves nasceram cinzentas.'
    ],
    lendas: [
      'Dizem que, se a cinza do sul parar de cair um dia inteiro, é porque o fogo de Qal-Vitra apagou, e que nesse dia todos os queimados de lá vão andar para o norte procurando onde morrer de verdade. Por isso os restolheiros não rezam para a cinza parar.',
      'Conta-se que o primeiro alcaide do Cárcere pendurou um saco de trigo fora da grade de uma família que tinha escondido semente, e que a família ficou olhando o saco por três anos sem confessar. Quando o alcaide abriu o saco, estava cheio de cinza, e a família tinha comido a semente escondida logo no primeiro inverno.',
      'Os restolheiros juram que o trigo dourado do Varredor ainda nasce, uma espiga por ano, em algum campo abandonado dos Restolhos, e que quem a acha e come não sente fome pelo resto da vida. Ninguém nunca achou, mas todo mundo procura.'
    ]
  },

  /* ======================================================================
     DURNHAL
     ====================================================================== */
  dur_marca_correntes: {
    reg: 'durnhal', n: 'Marca das Correntes',
    centro: [0.361, 0.284],
    resumo: 'A Marca das Correntes é a fronteira leste de Durnhal, terra de passos e escarpas entre as montanhas de ferro e a Planície Rubra, guardada pelo Forte das Correntes. Uma corrente grossa como um braço atravessa a estrada no passo e só baixa com ordem escrita, e do outro lado dela se acumula uma fila permanente de refugiados da guerra, desertores e mascates que esperam papel. Perto da capital fica o Campo das Placas, o cemitério dos enforcados de Ferrumgard, e as aldeias da Marca vivem de talhar placas novas para os túmulos e de vigiar os parentes que vêm arrancá-las à noite. Os marqueiros são os durnenses mais desconfiados de Durnhal, o que é dizer muito.',
    senhor: { n: 'Irmgard Krell', titulo: 'castelã das Correntes', desc: 'Comandante do Forte das Correntes e senhora da Marca, que nunca baixou a corrente sem três assinaturas e nunca deixou de enforcar um falsificador de assinatura. Os prisioneiros elfos pendurados nos muros dela estão ali há tanto tempo que alguns já sabem o nome de cada soldado da guarnição.' },
    povo: 'marqueiros (gente da Marca; os de Ferrumgard dizem guarda-correntes)',
    fala: 'Falam por documentos: tudo é "conforme", "lavrado" e "com selo", e qualquer frase sem papel termina com um "a confirmar". Chamam o refugiado de "o da fila" e a placa de enforcado de "o recibo": "O da fila quer passar sem papel, a confirmar" e "Ladrão de recibo de novo no Campo, o pedreiro vai ter trabalho."',
    costumes: [
      'Cada casa da Marca tem um livro de visitas, e quem entra assina, mesmo que seja o vizinho de todo dia; a castelã manda conferir os livros a cada estação.',
      'Os pedreiros de placas talham a primeira placa do aprendiz com o nome dele e um crime inventado, e o aprendiz a guarda debaixo da cama para lembrar como é fácil.',
      'Nas noites de inverno, as famílias da Marca deixam uma lanterna acesa na janela voltada para a fila do passo, e ninguém fala disso em voz alta, porque ajudar o da fila é crime.'
    ],
    prato: { n: 'Pão de corrente', desc: 'Pão comprido e trançado como elos de corrente, com o selo da padaria do Forte queimado na crosta. Cada elo se quebra e se come por vez, e criança que quebra dois de uma vez leva bronca por gula.' },
    bebida: { n: 'Aguardente de passo', desc: 'Aguardente de zimbro forte, vendida em canecas de lata pelos mascates da fila, que juram ter sido destilada do outro lado da corrente. Ninguém pode provar, e por isso ninguém pode multar.' },
    santo: { n: 'O Escrivão do Passo', desc: 'Um escrivão do Forte que, conta-se, lavrou numa noite de nevasca mil ordens de passagem com a própria mão, para a fila inteira, e foi enforcado na corrente por isso. Os marqueiros não o chamam de santo em voz alta; chamam de exemplo, e cada um entende o que quer.', rito: 'Quando alguém da Marca precisa de coragem, escreve num papel o próprio nome e uma permissão qualquer, assina, dobra em quatro e queima na vela, sem deixar ninguém ver.' },
    lei: 'Na Marca das Correntes, papel sem selo vale como mentira, e mentira escrita se paga com a mão que escreveu. Quem arranca uma placa no Campo das Placas é enforcado ali mesmo, e a placa dele diz: arrancou uma placa.',
    conflito: 'A fila do outro lado da corrente passou de mil pessoas desde que a guerra apertou na Planície, e há crianças morrendo de frio na estrada à vista dos muros. A castelã recebeu ordem de Ferrumgard para não baixar a corrente, a guarnição está dividida, e alguém tem passado gente pela escarpa à noite com papéis falsos muito bem feitos.',
    marcos: [
      { n: 'Desfiladeiro das Correntes', tipo: 'desfiladeiro', x: 0.366, y: 0.264, desc: 'O passo estreito entre as escarpas por onde a estrada desce para a Planície Rubra, com a corrente do Forte atravessada de uma parede à outra. Os elos estão polidos de tantas mãos que se agarraram neles.' },
      { n: 'Serra das Placas', tipo: 'serra', x: 0.324, y: 0.291, desc: 'A serra de pedra cinzenta de onde se tira a laje das placas de enforcado, cortada em degraus pelos pedreiros do Império. As lascas que sobram forram a estrada, e em algumas ainda se lê meia palavra de crime.' },
      { n: 'Várzea da Fila', tipo: 'vale', x: 0.384, y: 0.319, desc: 'O vale raso do lado de fora da corrente, onde a fila acampou e virou uma aldeia de lona, lama e fogueiras. Tem mercado, tem enterro e tem nascimento, e ninguém ali tem papel.' },
      { n: 'Ribeira dos Recibos', tipo: 'rio', x: 0.346, y: 0.314, desc: 'Um riacho frio que desce do Campo das Placas, onde os parentes jogam as placas arrancadas dos túmulos para o Império não as achar. O leito está cheio de lajes com crimes escritos, lavadas até ficarem quase lisas.' },
      { n: 'Pico Vigia', tipo: 'pico', x: 0.4, y: 0.31, desc: 'O cume de onde os vigias do Forte contam a fila toda manhã e mandam o número para Ferrumgard. O número sobe todos os dias, e a resposta é sempre a mesma.' }
    ],
    toponimos: {
      prefixos: ['Elo', 'Placa', 'Corrente', 'Selo', 'Escarpa', 'Laje', 'Passo'],
      sufixos: [' do Forte', ' da Fila', ' do Escrivão', ' do Passo', ' das Placas', ' com Selo'],
      nomes: ['Elo Partido', 'Placa Nova', 'Três Selos', 'Laje Lisa', 'Casal do Pedreiro', 'Livro de Visitas', 'Fila Velha', 'A Confirmar', 'Recibo', 'Escarpa Fria', 'Sítio do Selo', 'Lanterna na Janela', 'Passo Fechado', 'Pedreira das Placas', 'Corrente Baixa', 'Vigia Velha', 'Lajedo do Crime', 'Assinatura', 'Tinta Seca', 'Pouso dos Mascates', 'Canela de Ferro', 'Ordem Escrita', 'Selo Quebrado', 'Lona Branca']
    },
    estrada: [
      'A estrada sobe entre escarpas cinzentas, e cada curva tem um posto com um escrivão sentado.',
      'O tilintar da grande corrente no vento chega antes da vista do Forte.',
      'Elfos pendurados nos muros do Forte olham a estrada com olhos calmos, sem envelhecer.',
      'Do outro lado da corrente, a fumaça de mil fogueiras sobe da fila.',
      'Lascas de laje com meia palavra escrita forram o caminho: "...rou pão", "...ertor".',
      'Um pedreiro talha uma placa nova na beira da estrada, e a palavra é "delação falsa".',
      'Uma lanterna acesa numa janela, em pleno dia, aponta para o passo.',
      'Um soldado confere o papel de um mascate três vezes, contra a luz.',
      'O vento do leste traz o cheiro de ferro e de terra vermelha da Planície.',
      'No Campo das Placas, as covas sem nome se alinham em fileiras perfeitas, cada uma com o seu crime.',
      'Uma criança da fila acena pelos elos da corrente, e um soldado finge não ver.'
    ],
    pequenas: [
      'Um escrivão do posto pede o papel do grupo, lê em voz alta e pede outro papel que confirme o primeiro.',
      'Uma mulher da fila oferece a própria aliança por um pedaço de papel com qualquer selo.',
      'Um pedreiro de placas reclama que não tem mais laje para tanto crime.',
      'Uma viúva é pega no Campo das Placas com um cinzel na mão e jura que estava só limpando.',
      'Um soldado da guarnição divide a ração com um elfo pendurado no muro, que agradece em verso.',
      'Um menino marqueiro assina o livro de visitas da própria casa ao voltar da escola.',
      'Um mascate vende na fila papéis em branco a uma prata cada, e os compradores choram de alegria.',
      'Dois soldados discutem em voz baixa se baixariam a corrente se a ordem viesse, e param quando um terceiro chega.',
      'Uma família recém-passada pela escarpa pede comida numa casa e mostra um papel perfeito demais.',
      'Um velho pedreiro talha a própria placa, com um crime que nunca cometeu, para não dar trabalho a ninguém.',
      'A castelã passa a cavalo, e os escrivães endireitam as costas e molham as penas ao mesmo tempo.'
    ],
    lendas: [
      'Dizem que nas noites de nevasca a corrente do passo baixa sozinha, elo por elo, sem que ninguém gire o sarilho, e que é o Escrivão do Passo cumprindo a última ordem que lavrou. Os soldados de guarda nessas noites juram que dormiram e não viram nada.',
      'Conta-se que um dos elfos pendurados nos muros do Forte já estava ali quando o primeiro castelão nasceu, e que sabe de cor os nomes de todos os castelãos e a data em que cada um vai morrer. A castelã de hoje nunca passou perto dele.',
      'Os marqueiros juram que uma placa arrancada do Campo das Placas e jogada na Ribeira dos Recibos perde as letras em sete anos, e que no dia em que a última letra some o enforcado daquela cova descansa de verdade. Por isso arrancam, apesar da forca.'
    ]
  },

  dur_termo_forjas: {
    reg: 'durnhal', n: 'Termo das Forjas',
    centro: [0.251, 0.281],
    resumo: 'O Termo das Forjas é o cinturão de vilas de pedra escura em volta de Ferrumgard, encravado nas encostas entre a capital e o mar, onde as chaminés saem da montanha e o ferro de todo o Império é batido, contado e marcado. Aqui fica a Ferraria das Marcas, onde se forjam os ferros de marcar de cada cidadão, e por isso o Termo é a terra mais vigiada de Durnhal: ter uma lima, um molde ou um pedaço de ferro sem registro dá forca. Os forjanos acordam com o sino das forjas, almoçam com o sino das forjas e dormem quando o sino deixa, e todo vizinho sabe quanto ferro o outro usou na semana. Lá embaixo, a avenida das cem forcas da capital é a primeira coisa que os filhos deles aprendem a contar.',
    senhor: { n: 'Berthold Cinzel', titulo: 'mestre das marcas', desc: 'Mestre da Ferraria das Marcas e senhor do Termo por ordem do Imperador, o único homem de Durnhal que conhece o número de todos os ferros de marcar já feitos. Dorme com a chave do cofre dos moldes amarrada ao pulso e manda vendar os olhos de qualquer aprendiz que chegue perto das peças de número.' },
    povo: 'forjanos (os do Termo; os de fora dizem os de ferro contado)',
    fala: 'Falam em números, como se toda coisa tivesse registro, e chamam os vizinhos pelo número da marca quando querem ser formais. Dizem "pesar o ferro" para desconfiar de alguém e "ferro sem papel" para qualquer coisa errada: "O mil e quarenta e dois anda pesando o ferro da vizinha" e "Isso aí é ferro sem papel, não toca."',
    costumes: [
      'Toda família do Termo tem um cofre de ferro com as ferramentas registradas, aberto uma vez por semana diante de um fiscal que conta cada lima e cada prego.',
      'Quando nasce uma criança, o pai leva à Ferraria um prego da casa para ser fundido no ferro de marcar dela, que só será usado aos sete anos; dizem que ferro com prego de casa queima menos.',
      'Os aprendizes da Ferraria trabalham de olhos vendados nas peças de número, e no dia em que tiram a venda pela primeira vez a família faz um bolo com sete velas pretas.'
    ],
    prato: { n: 'Sopa de bigorna do Termo', desc: 'Sopa grossa de feijão, toucinho e nabo cozida num caldeirão pendurado sobre a forja da família e servida com pão de ração de selo. Os forjanos dizem que a sopa fica melhor quando a forja trabalhou o dia inteiro.' },
    bebida: { n: 'Cerveja de têmpera', desc: 'Cerveja escura da Bigorna, servida em caneca de ferro aquecida na brasa, que chia quando a cerveja cai. Bebe-se de um gole só, e quem não aguenta o calor da caneca paga a rodada.' },
    santo: { n: 'O Primeiro Ferro', desc: 'O ferro de marcar mais antigo do Império, guardado numa vitrine da Ferraria das Marcas, com o número um gravado ao contrário. Os forjanos acreditam que quem toca a vitrine com a testa nunca vai ter a marca acesa por mentira.', rito: 'No aniversário de marca de cada filho, a família vai à Ferraria, e o filho encosta a testa no vidro do Primeiro Ferro enquanto o pai diz em voz alta o número dele.' },
    lei: 'No Termo das Forjas, quem tem ferro sem registro em casa vai para a forca no mesmo dia, sem Voz e sem juiz, e o ferro é derretido na frente da família. Quem delata ferro sem papel recebe de presente uma ferramenta nova.',
    conflito: 'Apareceram em Ferrumgard marcas falsas tão perfeitas que nem o mestre das marcas consegue distinguir, e o molde só pode ter saído da Ferraria. Os fiscais abrem os cofres de todas as famílias do Termo todos os dias, os aprendizes estão sendo interrogados um por um, e já houve três enforcamentos sem que o molde aparecesse.',
    marcos: [
      { n: 'Costa de Ferro', tipo: 'costa', x: 0.196, y: 0.264, desc: 'Uma costa de rochas pretas abaixo da capital, onde as forjas despejam a escória no mar e as ondas quebram com cheiro de ferrugem. Os pescadores daqui pescam pregos e chaves velhas tanto quanto peixe.' },
      { n: 'Escarpa das Cem Forcas', tipo: 'serra', x: 0.254, y: 0.241, desc: 'A parede de montanha onde está escavada Ferrumgard, vista do Termo como uma colmeia de pedra com cem forcas enfileiradas na avenida. De longe, os enforcados parecem as contas de um ábaco.' },
      { n: 'Vale das Chaminés', tipo: 'vale', x: 0.251, y: 0.324, desc: 'Um vale estreito onde as chaminés das forjas saem da encosta como dedos, todas fumegando ao mesmo tempo. A fuligem cai preta nos telhados, e as crianças escrevem nela o número da marca com o dedo.' },
      { n: 'Ribeira das Escórias', tipo: 'rio', x: 0.221, y: 0.264, desc: 'Um rio curto e quente que desce da capital para o mar com a água das têmperas, soltando vapor no inverno. Os forjanos lavam roupa nele, e ela sai cheirando a moeda.' },
      { n: 'Pico da Forja Velha', tipo: 'pico', x: 0.289, y: 0.249, desc: 'Um cume com as ruínas da primeira forja do Termo, abandonada desde que o Império passou a forjar só dentro da montanha. Dizem que o fogo dela ainda arde debaixo das pedras, e os aprendizes sobem lá para esquentar as mãos.' }
    ],
    toponimos: {
      prefixos: ['Bigorna', 'Lima', 'Molde', 'Chaminé', 'Têmpera', 'Ferro', 'Cofre'],
      sufixos: [' do Termo', ' de Selo', ' da Marca', ' do Mestre', ' do Fiscal', ' de Brasa'],
      nomes: ['Mil e Um', 'Cofre Fechado', 'Chaminé Torta', 'Bigorna Velha', 'Fuligem', 'Casal do Fiscal', 'Lima Registrada', 'Três Chaminés', 'Molde Quebrado', 'Ferro Novo', 'Sítio da Venda', 'Prego de Casa', 'Brasa Viva', 'Têmpera Fria', 'Sete Velas', 'Escadinha', 'Número Um', 'Forja de Encosta', 'Rua do Cofre', 'Vapor', 'Ferrinho', 'Encosta Preta', 'Malho Contado', 'Rebite Novo']
    },
    estrada: [
      'O sino das forjas toca a hora em todo o Termo de uma vez, e o barulho dos martelos para e recomeça.',
      'As chaminés da encosta soltam fumaça preta em fila, como uma cerca de fumaça.',
      'Um fiscal de capa cinzenta passa de porta em porta com um livro e uma balança de bolso.',
      'A estrada é calçada de lajes negras tão limpas que refletem o céu.',
      'Na avenida da capital, lá embaixo, as cem forcas aparecem uma ao lado da outra, com as placas girando no vento.',
      'Um aprendiz de olhos vendados é conduzido pela mão por um ferreiro até a porta da Ferraria.',
      'O vapor do rio das têmperas sobe na curva da estrada e cheira a moeda quente.',
      'Uma família abre o cofre de ferramentas na calçada, e o fiscal conta as limas uma por uma.',
      'Gaivotas brigam por restos de peixe nas rochas pretas da costa.',
      'Um número de marca está pintado a cal em cada porta, e não há nenhuma tranca.',
      'Um carroção de ferro em barras sobe para a capital escoltado por seis juramentados.'
    ],
    pequenas: [
      'Um menino de seis anos conta, orgulhoso, que no ano que vem vai ganhar a marca, e pergunta se dói.',
      'Um fiscal acha uma lima a mais num cofre, e a família inteira fica em silêncio na calçada.',
      'Um aprendiz tira a venda pela primeira vez e chora ao ver o próprio número, ao contrário, no molde.',
      'Uma mulher delata o vizinho por ferro sem papel e recebe na hora um martelo novo, que segura sem saber o que fazer.',
      'Dois ferreiros discutem números de marca como outros discutem cavalos.',
      'Uma velha esconde na boca um anel de família de ferro quando o fiscal passa.',
      'Um forasteiro pergunta onde comprar uma faca, e todos na taverna olham para ele ao mesmo tempo.',
      'Um pai leva à Ferraria um prego da casa para o ferro do filho recém-nascido, embrulhado num lenço.',
      'A caixa de delações da taverna está tão cheia que a tampa não fecha.',
      'Um ferreiro velho, de mãos trêmulas, pede para ser enforcado antes de perder o ofício, porque sem ofício não tem número.',
      'Um menino brinca de fiscal com a irmã, contando as colheres da cozinha.'
    ],
    lendas: [
      'Dizem que o Primeiro Ferro foi forjado com o ferro da coroa do primeiro senhor de Durnhal, e que ele marcou com ele o próprio peito antes de marcar qualquer outro. A marca dele nunca apagou, e brilha ainda numa cripta debaixo da Ferraria.',
      'Conta-se que um aprendiz da Ferraria, vendado, forjou por engano um ferro sem número, e que quem foi marcado com ele nunca mais teve a marca acesa por mentira nenhuma. O ferro sumiu no mesmo dia, e os fiscais ainda o procuram nos cofres do Termo, de geração em geração.',
      'Os forjanos juram que quem acende uma vela no fogo escondido da Forja Velha e a leva acesa até em casa, sem que apague, consegue dizer uma mentira sem que a marca queime. Ninguém nunca chegou em casa com a vela acesa.'
    ]
  },

  dur_terra_sextas: {
    reg: 'durnhal', n: 'Terra das Sextas',
    centro: [0.329, 0.384],
    resumo: 'A Terra das Sextas é a fronteira sul de Durnhal, de colinas de pinheiro e estradas de patrulha, cujo centro é a Vila da Forca Alta, a da forca mais alta do Império. Toda sexta-feira há execução, com feira, quentão e linguiça, e vem gente de todo Durnhal para assistir, comprar e vender, de modo que a comarca inteira vive do enforcamento como outras vivem da colheita. Mais ao sul, a Paliçada de Vigia cobra uma gota de sangue de cada viajante, para registro, e os sexteiros dizem que a estrada do sul é a mais bem contada do mundo. Uma semana sem condenado é uma semana sem dinheiro, e todos sabem disso.',
    senhor: { n: 'Adelheid Malho', titulo: 'juíza de sexta', desc: 'Juíza de toga cinzenta da Forca Alta, que sentencia de segunda a quinta e assiste às sextas da varanda do tribunal, com uma caneca de quentão na mão. É também dona da maior barraca da feira, e ninguém em Durnhal acha isso estranho.' },
    povo: 'sexteiros (gente da feira da forca)',
    fala: 'Falam como pregoeiros de feira, alto e animado, e misturam o vocabulário da forca com o do comércio sem perceber. Chamam o condenado de "a atração" e a semana sem execução de "semana seca": "Quem é a atração desta sexta?" e "Mais uma semana seca e eu fecho a barraca."',
    costumes: [
      'As crianças da Forca Alta ganham um apito de osso no primeiro aniversário e apitam quando o alçapão abre; quem apita antes da hora leva uma palmada da mãe e uma linguiça do vendedor.',
      'Na véspera de cada sexta, as famílias fazem fila no tribunal para ler o nome da atração, e quem conhece o condenado leva a ele, na cela, a última linguiça, que é sempre a melhor.',
      'Os noivos da comarca se casam numa sexta, logo depois da execução, debaixo da forca ainda balançando, porque é o dia em que há mais gente para servir de testemunha.'
    ],
    prato: { n: 'Linguiça de sexta', desc: 'Linguiça grossa de porco e alho na brasa, servida num pão de selo com mostarda escura e vendida às centenas na feira da forca. Os sexteiros dizem que a melhor é a da barraca mais perto do alçapão, e a fila de lá começa de madrugada.' },
    bebida: { n: 'Quentão da forca', desc: 'Quentão de vinho tinto, gengibre e cravo, servido fervendo em caneca de barro com o desenho da forca queimado no fundo. Quem termina a caneca no exato instante em que o alçapão abre ganha outra de graça.' },
    santo: { n: 'A Corda Alta', desc: 'Não é pessoa: é a corda da forca da Forca Alta, trocada a cada cem execuções, cujos pedaços velhos são vendidos como amuleto contra mentira, contra febre e contra má sorte nos negócios. Os sexteiros a tratam com um respeito de igreja.', rito: 'Quando a corda é trocada, a vila inteira desfila atrás dela pela rua principal até a casa do carrasco, e cada família corta com a tesoura um fio da corda velha e o costura na bainha da roupa de domingo.' },
    lei: 'Na Terra das Sextas, o condenado que pede para ser executado numa sexta tem o pedido atendido, e a família dele recebe um décimo do que a feira lucrar naquele dia. Quem tenta salvar um condenado na hora da execução vira a atração da sexta seguinte.',
    conflito: 'Houve poucos crimes neste ano, as semanas secas se repetem, e a feira da forca está quebrando. Os sexteiros desconfiam que a caixa de delações anda sendo enchida pelos donos das barracas, e há duas semanas a atração foi um menino de quinze anos acusado de algo que ninguém consegue explicar direito.',
    marcos: [
      { n: 'Serra da Sexta-Feira', tipo: 'serra', x: 0.366, y: 0.361, desc: 'Uma serra de pinheiros pretos de onde se corta a madeira da forca e das barracas da feira. Os lenhadores dali cortam às quintas e vendem às sextas.' },
      { n: 'Vale do Quentão', tipo: 'vale', x: 0.321, y: 0.346, desc: 'O vale largo ao norte da Forca Alta onde as caravanas acampam na véspera das execuções, com fogueiras e caldeirões de quentão. Na madrugada de sexta, o vale inteiro cheira a cravo e a vinho.' },
      { n: 'Ribeira do Pedágio', tipo: 'rio', x: 0.349, y: 0.429, desc: 'O rio que corre ao lado da estrada da Paliçada, onde os viajantes lavam o dedo furado depois de dar a gota de sangue. A água desce rosada nos dias de muito movimento.' },
      { n: 'Pico da Gaiola', tipo: 'pico', x: 0.351, y: 0.391, desc: 'Um morro de pedra com uma gaiola de ferro pendurada num poste no topo, visível de toda a comarca, onde se põe quem a juíza quer que todos vejam. Raramente está vazia.' },
      { n: 'Pinhal das Cordas', tipo: 'floresta', x: 0.304, y: 0.404, desc: 'Um pinhal escuro ao sul da vila, onde os cordoeiros trançam as cordas da forca à sombra, longe do sol que as resseca. Nos galhos baixos pendem cordas de teste com sacos de areia do peso de um homem.' }
    ],
    toponimos: {
      prefixos: ['Sexta', 'Alçapão', 'Linguiça', 'Quentão', 'Gaiola', 'Pinhal', 'Apito'],
      sufixos: [' da Forca', ' da Feira', ' do Pedágio', ' da Corda', ' da Juíza', ' de Sexta'],
      nomes: ['Semana Seca', 'Barraca Grande', 'Alçapão Velho', 'Casal do Carrasco', 'Quentão Quente', 'Três Linguiças', 'Gaiola Alta', 'Apito de Osso', 'Pinhalzinho', 'Sítio da Atração', 'Gota de Sangue', 'Feira Velha', 'Cravo e Vinho', 'Fila da Madrugada', 'Corda Nova', 'Varanda da Juíza', 'Pregão', 'Pão de Selo', 'Mostarda', 'Cem Execuções', 'Estrada Contada', 'Dedo Furado', 'Cordoaria', 'Véspera']
    },
    estrada: [
      'A forca da Forca Alta aparece por cima dos pinheiros muito antes da vila, mais alta que qualquer torre.',
      'Uma caravana de famílias com cestos de comida segue para a vila na véspera da sexta.',
      'O cheiro de linguiça na brasa e de quentão vem com o vento do sul.',
      'Uma gaiola de ferro balança num poste da estrada, e o homem lá dentro está quieto.',
      'Na Paliçada, um escrivão do sangue fura o dedo de cada viajante e anota o nome numa folha manchada.',
      'Pregoeiros anunciam a atração desta sexta nas encruzilhadas, com nome, crime e hora.',
      'Cordas de teste com sacos de areia pendem dos galhos do pinhal, girando devagar.',
      'Crianças apitam na beira do caminho, treinando para sexta.',
      'Uma patrulha de juramentados passa contando os viajantes em voz alta.',
      'A ribeira da estrada corre rosada perto da Paliçada.',
      'Barracas desmontadas esperam empilhadas na praça da vila, prontas para a próxima sexta.'
    ],
    pequenas: [
      'Um vendedor de linguiça reclama da semana seca e pergunta, meio brincando, se alguém do grupo cometeu algum crime.',
      'Uma menina vende fios da corda velha como amuleto e garante que são da corda de verdade.',
      'A mãe de um condenado compra a melhor linguiça da feira para levar a ele na cela.',
      'Um casal de noivos espera o alçapão abrir para poder casar.',
      'Um carrasco aposentado conta, na taverna, quantas sextas trabalhou, e erra a conta de propósito, para baixo.',
      'Um viajante se recusa a dar a gota de sangue na Paliçada e é levado para dentro sem uma palavra.',
      'Um dono de barraca enfia um papel na caixa de delações e olha para os lados.',
      'Duas famílias brigam pela barraca mais perto do alçapão, e a juíza resolve no ato, a favor de quem paga mais.',
      'Um menino apita antes da hora e ganha uma palmada e uma linguiça.',
      'Um velho jura que ainda se lembra da primeira execução da Forca Alta e descreve o tempo que fazia.',
      'Um juramentado compra quentão para o condenado da semana e bebe metade no caminho.'
    ],
    lendas: [
      'Dizem que a forca da Forca Alta foi construída mais alta que qualquer outra para que os enforcados pudessem ver Ferrumgard antes de morrer, e que o último olhar de cada um fica preso lá em cima. Quem sobe a escada da forca num dia claro vê a capital cheia de olhos.',
      'Conta-se que num certo ano a Forca Alta ficou sete sextas sem condenado, e que na oitava a própria juíza subiu ao alçapão, acusando-se de ter deixado a vila passar fome. A feira daquele dia foi a mais rica da história, e a juíza seguinte jurou que aquilo nunca mais ia se repetir.',
      'Os sexteiros contam que a Corda Alta escolhe quem vai enforcar: quando a corda nova é pendurada, quem passar debaixo dela primeiro será a atração antes do fim do ano. Por isso, no dia da troca, a vila inteira dá a volta pela rua de trás.'
    ]
  },

  dur_retiro_inquisidores: {
    reg: 'durnhal', n: 'Retiro dos Inquisidores',
    centro: [0.216, 0.399],
    resumo: 'O Retiro dos Inquisidores é a terra de colinas mansas e pinhais no oeste de Durnhal onde o Império dá a cada inquisidor que se aposenta um solar, um pedaço de chão e as famílias que moram nele. Os velhos inquisidores não sabem parar: interrogam os criados no café da manhã, mandam açoitar o padeiro por um pão torto e fazem os camponeses confessar todo mês, por hábito, o que fizeram e o que pensaram em fazer. Perto dali fica o Mosteiro dos Mudos, cujos monges não falam para nunca quebrar um juramento, e os aposentados vão até lá tentar arrancar uma palavra deles como quem vai pescar. É a comarca mais bonita de Durnhal e a mais cansada.',
    senhor: { n: 'Hartwin Haske', titulo: 'decano dos retirados', desc: 'O mais velho dos inquisidores aposentados, que serviu sessenta anos e se gaba de nunca ter queimado um inocente, porque inocente nenhum resistiu às perguntas dele. Preside o conselho dos solares, e as famílias de todos os solares confessam a ele uma vez por estação, além de ao próprio senhor.' },
    povo: 'retirantes (os servos dos solares; os inquisidores os chamam de rebanho)',
    fala: 'Falam com muito cuidado, em frases curtas e completas, sem nunca deixar uma pergunta sem resposta, porque silêncio aqui vale confissão. Respondem com "conforme perguntado" e "nada a acrescentar", e chamam o interrogatório de "conversa": "Tive conversa com o senhor ontem, nada a acrescentar" e "Conforme perguntado, eu não estava lá."',
    costumes: [
      'No primeiro dia de cada lua, cada família de retirantes se ajoelha no pátio do solar e confessa, em voz alta e na ordem da idade, o que fez e o que pensou em fazer, e o senhor anota.',
      'As crianças aprendem desde cedo a ter sempre um pecado pequeno pronto, para dar ao senhor quando ele insistir, porque quem diz que não pecou é interrogado até achar.',
      'Os retirantes nunca fecham os olhos diante de um inquisidor: dizem que os velhos leem as pálpebras como livro.'
    ],
    prato: { n: 'Torta de confissão', desc: 'Torta de maçã de crosta dura que os retirantes assam no dia de confessar, para comer depois, em família, sem falar do que foi dito no pátio. Diz-se que torta queimada é sinal de confissão malfeita.' },
    bebida: { n: 'Chá de conversa', desc: 'Chá preto, amargo e muito forte que os inquisidores aposentados oferecem aos servos durante as conversas, e que ninguém recusa. Os retirantes juram que solta a língua; os inquisidores, que só esquenta as mãos.' },
    santo: { n: 'O Monge Que Falou', desc: 'Um irmão do Mosteiro dos Mudos que, dizem, quebrou o voto de silêncio uma única vez, para dizer a um inquisidor que o homem que ele ia queimar era inocente, e morreu no mesmo instante. Os retirantes não sabem o nome dele e não o pintam em lugar nenhum.', rito: 'Quando alguém da família vai ter conversa no solar, os outros batem três vezes na mesa de madeira, à maneira dos monges mudos, para dizer sem palavras que estão com ele.' },
    lei: 'No Retiro, quem não confessa nada no dia da lua é interrogado até confessar alguma coisa, e o que confessar é punido em dobro, por ter escondido. Quem mente na confissão e é descoberto passa a confessar todos os dias.',
    conflito: 'O decano morreu de velho e levantou, como acontece em Durnhal com quem morre de juramento aberto, e continua presidindo o conselho como se nada fosse, interrogando os servos com a voz cada vez mais lenta. Os outros inquisidores não ousam dizer que ele está morto, porque ninguém quer ser o primeiro a acusar um decano, e os retirantes já não sabem a quem confessar.',
    marcos: [
      { n: 'Colinas dos Solares', tipo: 'serra', x: 0.249, y: 0.369, desc: 'Colinas mansas cobertas de solares de pedra cinzenta com jardins aparados, cada um com uma torre baixa e uma sala sem janela no porão. Do alto de cada torre se vê o pátio do vizinho.' },
      { n: 'Vale das Confissões', tipo: 'vale', x: 0.199, y: 0.391, desc: 'Um vale de pastos verdes onde, no primeiro dia de cada lua, se ouve de longe o murmúrio de centenas de pessoas confessando ao mesmo tempo nos pátios. As ovelhas não pastam nesse dia.' },
      { n: 'Pico do Silêncio', tipo: 'pico', x: 0.255, y: 0.41, desc: 'Um cume escarpado aonde os monges mudos sobem uma vez por ano para escutar o vento sem responder. Os inquisidores aposentados sobem atrás deles, com cadernos.' },
      { n: 'Ribeira Mansa', tipo: 'rio', x: 0.216, y: 0.439, desc: 'Um rio lento e claro, o mais bonito de Durnhal, onde os velhos inquisidores pescam de tarde em cadeiras de vime. Os servos carregam as cadeiras e os cadernos.' },
      { n: 'Pinhal dos Mudos', tipo: 'floresta', x: 0.174, y: 0.421, desc: 'O pinhal escuro em volta do Mosteiro dos Mudos, onde os monges conversam por batidas nos troncos. Quem anda ali de noite ouve as árvores baterem sozinhas.' }
    ],
    toponimos: {
      prefixos: ['Solar', 'Torre', 'Pátio', 'Caderno', 'Vime', 'Silêncio', 'Pinho'],
      sufixos: [' do Decano', ' da Conversa', ' dos Retirados', ' do Inquisidor', ' da Confissão', ' da Lua'],
      nomes: ['Solar Cinzento', 'Nada a Acrescentar', 'Conforme', 'Torre Baixa', 'Pátio da Lua', 'Casal do Rebanho', 'Caderno Velho', 'Cadeira de Vime', 'Três Batidas', 'Sala Sem Janela', 'Sítio do Decano', 'Pecado Pequeno', 'Pinhal Escuro', 'Torta Queimada', 'Pasto Verde', 'Chá Forte', 'Ovelha Calada', 'Jardim Aparado', 'Voz Lenta', 'Pergunta Feita', 'Quinta do Retiro', 'Lagoa dos Cadernos', 'Pomar dos Velhos', 'Toga Desbotada']
    },
    estrada: [
      'A estrada passa entre solares de jardins aparados, e de cada janela alta alguém observa o grupo.',
      'Um velho de toga desbotada interroga um pastor na beira do caminho, com um caderno no joelho.',
      'Batidas ritmadas vêm do pinhal, como alguém conversando com os nós dos dedos.',
      'Servos carregam cadeiras de vime e cadernos para a beira do rio, atrás de dois velhos de bengala.',
      'O pasto é verde e bonito, e as ovelhas estão todas viradas para o mesmo lado.',
      'Um murmúrio de vozes confessando sobe dos pátios em toda a volta.',
      'Uma criança corre para dentro de casa quando vê uma toga cinzenta na curva.',
      'No pátio de um solar, uma família inteira está ajoelhada em fila, em silêncio.',
      'Um monge mudo passa de olhos baixos, e um inquisidor aposentado o segue a dez passos, falando sem parar.',
      'O cheiro de torta de maçã sai de uma casa de servos no fim da tarde.',
      'Uma placa num portão diz apenas: aqui se pergunta.'
    ],
    pequenas: [
      'Um velho inquisidor pergunta ao grupo de onde vêm, para onde vão e o que pensaram no caminho, e anota tudo.',
      'Uma menina ensaia com a mãe o pecado pequeno que vai dizer amanhã no pátio.',
      'Um servo confessa ter roubado uma maçã que nunca roubou, só para a conversa acabar.',
      'Dois inquisidores aposentados disputam quem vai interrogar um mascate que chegou à vila.',
      'Um monge mudo bate três vezes na mesa da taverna, e o taverneiro lhe serve um copo de água sem perguntar.',
      'Uma velha pede ao grupo que, se forem ao solar, não digam que viram a filha dela na estrada.',
      'Um inquisidor senil interroga o próprio retrato no corredor do solar.',
      'Um criado leva chá ao senhor e sai da sala de costas, sem fechar os olhos.',
      'Um menino conta que o senhor dele morreu na semana passada e continua fazendo perguntas, só que mais devagar.',
      'Uma família de servos foge do solar à noite e é encontrada de manhã no solar vizinho, confessando.',
      'Um inquisidor aposentado oferece ao grupo uma fortuna por uma pergunta que ele nunca tenha ouvido.'
    ],
    lendas: [
      'Dizem que debaixo do Mosteiro dos Mudos há uma sala onde estão guardadas todas as palavras que os monges deixaram de dizer, e que um inquisidor desceu lá certa vez e não voltou, porque as palavras o soterraram. Os monges o enterraram em silêncio, como enterram tudo.',
      'Conta-se que o primeiro inquisidor a se aposentar no Retiro interrogou a si mesmo todas as noites, durante vinte anos, sozinho numa sala sem janela, até confessar o crime que tinha cometido. Ninguém sabe qual era, e a sala ainda está trancada.',
      'Os retirantes juram que o Monge Que Falou ainda aparece no pinhal nas noites de lua nova, e que quem o encontra pode fazer uma pergunta e receber a resposta verdadeira, uma só. Os inquisidores aposentados passam as luas novas no pinhal, de caderno na mão.'
    ]
  },

  dur_fundo_durn: {
    reg: 'durnhal', n: 'Fundo de Durn',
    centro: [0.136, 0.351],
    resumo: 'O Fundo de Durn é a terra das minas, no oeste montanhoso de Durnhal, onde as galerias descem tão fundo que os mineiros dizem ouvir o mar por baixo. Ali trabalham os condenados até morrer, e depois continuam trabalhando, porque a morte não os quer; ao lado deles, nas galerias de cima, cavam os mineiros livres, de famílias que estão ali há dez gerações. Os fundeiros não falam com estranhos: em Durnhal qualquer palavra pode virar delação, e no fundo da mina uma palavra errada derruba o teto, então eles conversam por assobios e só com quem nasceu ali. A Companhia das Minas manda em tudo, e está descobrindo que morto não pede pão.',
    senhor: { n: 'Egbert Picão', titulo: 'capataz-geral', desc: 'Capataz-geral da Companhia das Minas de Durn, que divide as galerias entre condenados, mortos e livres e paga os livres pelo peso, não pelo dia. Fez as contas e descobriu que um morto cava metade do que cava um vivo, mas cava para sempre e não come, e as contas dele não param aí.' },
    povo: 'fundeiros (os da mina; os de fora dizem os de boca fechada)',
    fala: 'Falam o mínimo, por monossílabos, e quase nunca com quem não é do Fundo; entre si usam assobios curtos, herdados das galerias, que nenhum forasteiro entende. Chamam o morto que cava de "colega" e a galeria de "casa": "Colega na casa de baixo, não desce" e "Assobia duas vezes se o teto chorar."',
    costumes: [
      'Os fundeiros só falam com estranhos por meio de um parente que já tenha casado com alguém de fora; quem não tem esse parente simplesmente não responde.',
      'Cada família tem um assobio próprio, ensinado às crianças antes do nome, para que possam ser achadas no escuro de uma galeria desmoronada.',
      'Quando um mineiro livre morre e levanta, a família não o enterra: leva-o até a galeria dele, deixa-o cavando lá e passa a visitá-lo no domingo com uma lamparina.'
    ],
    prato: { n: 'Carne de lamparina', desc: 'Pedaços de carneiro salgado cozidos lentamente num pote de barro preso em cima da lamparina, durante um turno inteiro de mina. Sai mole e escura, com gosto de fumaça de sebo, e é comida no fundo da galeria, no escuro.' },
    bebida: { n: 'Água de veio', desc: 'Água que escorre pelas paredes das galerias fundas, recolhida em canecas de lata, fria e com gosto de pedra e de metal. Os fundeiros dizem que quem bebe dela nunca se perde debaixo da terra.' },
    santo: { n: 'O Colega Velho', desc: 'O primeiro morto que levantou nas Minas de Durn e voltou a cavar, há séculos, numa galeria tão funda que ninguém mais desce até lá. Os fundeiros juram que ainda se ouve a picareta dele e que, enquanto ela bater, a montanha não cai.', rito: 'Antes de descer pela primeira vez, todo aprendiz encosta o ouvido na rocha do poço principal e espera ouvir a picareta do Colega Velho; quem não ouve volta para casa e tenta no dia seguinte.' },
    lei: 'No Fundo de Durn, quem fala com estranho sobre o que há debaixo da terra fica proibido de descer por um ano, e um ano sem descer é um ano sem pão. Quem tira um colega da galeria para enterrar paga à Companhia o que ele cavaria em dez anos.',
    conflito: 'A Companhia começou a trocar os mineiros livres por mortos nas galerias de cima, porque morto não come, e as famílias livres estão perdendo o trabalho que tinham há dez gerações. Nas galerias velhas, os Desmarcados oferecem esconderijo e luta a quem quiser, e os fundeiros, que não falam com ninguém, precisam decidir com quem vão falar.',
    marcos: [
      { n: 'Montanha Oca', tipo: 'pico', x: 0.149, y: 0.359, desc: 'O pico sobre as Minas de Durn, furado por dentro como um formigueiro, de onde saem as fumaças das galerias por cem respiros. Nas noites frias, a montanha inteira assobia.' },
      { n: 'Costa das Vagonetas', tipo: 'costa', x: 0.091, y: 0.334, desc: 'Uma costa de penhascos onde terminam os trilhos que trazem o minério até os barcos. Vagonetas velhas e enferrujadas estão caídas pelas pedras, e o mar bate nelas como num sino.' },
      { n: 'Vale do Escoamento', tipo: 'vale', x: 0.176, y: 0.331, desc: 'Um vale de lama vermelha onde a água das minas sai da montanha e corre para o mar, matando a grama por onde passa. As crianças dos fundeiros brincam na lama e voltam ruivas da cabeça aos pés.' },
      { n: 'Rio Negro de Durn', tipo: 'rio', x: 0.131, y: 0.406, desc: 'Um rio que nasce de dentro de uma galeria abandonada, preto de carvão e frio como gelo. Os fundeiros não o atravessam sem assobiar.' },
      { n: 'Serra dos Respiros', tipo: 'serra', x: 0.149, y: 0.304, desc: 'Uma serra cheia de buracos por onde as minas respiram, cada um com uma pedra empilhada ao lado com o nome da família que o cavou. Alguns respiros soltam ar quente e cheiro de gente.' }
    ],
    toponimos: {
      prefixos: ['Veio', 'Galeria', 'Respiro', 'Picareta', 'Lamparina', 'Vagoneta', 'Poço'],
      sufixos: [' de Baixo', ' do Colega', ' da Companhia', ' do Escuro', ' do Assobio', ' de Minério'],
      nomes: ['Boca Fechada', 'Assobio Curto', 'Casa de Baixo', 'Veio Velho', 'Três Respiros', 'Lamparina Acesa', 'Picareta Torta', 'Galeria Seca', 'Sítio do Capataz-Geral', 'Lama Ruiva', 'Poço do Colega', 'Teto Chorão', 'Trilho Velho', 'Dez Gerações', 'Carneiro Salgado', 'Escuro Fundo', 'Vagoneta Caída', 'Caneca de Lata', 'Água de Pedra', 'Ouvido na Rocha', 'Domingo de Lamparina', 'Monte Furado', 'Casal do Assobio', 'Rocha Fria']
    },
    estrada: [
      'Trilhos de ferro acompanham a estrada, e de vez em quando passa uma vagoneta empurrada por um morto.',
      'Um assobio curto vem de uma encosta, e outro responde de mais longe.',
      'Os fundeiros na beira do caminho param de conversar quando o grupo passa e só recomeçam depois.',
      'Fumaça sai de buracos na montanha, como se a montanha respirasse.',
      'A lama do vale é vermelha como ferrugem e gruda nas botas até o joelho.',
      'Um condenado acorrentado ergue a cabeça e olha o grupo com olhos que já não piscam.',
      'Lamparinas acesas balançam na boca das galerias, mesmo de dia.',
      'O barulho de picaretas vem de dentro da terra, por baixo dos pés.',
      'Uma família leva uma lamparina e um pão até a boca de uma galeria, num domingo.',
      'O mar bate nas vagonetas caídas da costa com um som oco de sino.',
      'Um juramentado da guarnição das minas conta os mineiros que saem do turno, e a conta não fecha.'
    ],
    pequenas: [
      'Um mineiro não responde ao cumprimento do grupo, mas assobia algo para o filho, que vem perguntar o que eles querem.',
      'Uma velha leva sopa para o marido morto na galeria e diz que ele cava melhor depois da sopa, embora não coma.',
      'Um capataz da Companhia passa com a lista das famílias que vão perder a galeria neste mês.',
      'Um menino treina o assobio da família, e o avô corrige uma nota.',
      'Uma moça casada com um forasteiro serve de intérprete para a aldeia inteira e cobra em pão.',
      'Dois fundeiros discutem por assobios, e pelo tom a discussão é feia.',
      'Um homem livre desce na mina ao lado do irmão morto, e os dois cavam no mesmo ritmo.',
      'Uma mulher pergunta baixinho ao grupo se conhecem alguém que precise de mineiros longe de Durnhal.',
      'Um aprendiz encosta o ouvido na rocha do poço por horas e sai sorrindo.',
      'Um desmarcado de peito queimado aparece na porta de uma casa, e a família o deixa entrar sem dizer uma palavra.',
      'Um menino conta as vagonetas que sobem e jura que uma delas vinha empurrada por ninguém.'
    ],
    lendas: [
      'Dizem que a galeria do Colega Velho desce até um mar escuro debaixo da montanha, e que ele está cavando um caminho para que os mortos das minas possam ir embora, todos juntos, no dia em que terminar. Os capatazes mandaram tapar a galeria três vezes, e três vezes ela foi achada aberta.',
      'Conta-se que um fundeiro falou com um estranho sobre um veio de prata que tinha achado, e que no dia seguinte o teto da galeria caiu sem motivo, em cima dele e do veio. Desde então os fundeiros acreditam que a montanha ouve, e que tem ciúme.',
      'Os fundeiros juram que cada família tem, nas galerias fundas, um antepassado que ainda cava, e que nas noites de assobio se ouve o assobio da família vindo lá de baixo, respondendo. Quando o assobio deixa de responder, a família sobe e não desce nunca mais.'
    ]
  },

  dur_costa_grilhao: {
    reg: 'durnhal', n: 'Costa do Grilhão',
    centro: [0.169, 0.506],
    resumo: 'A Costa do Grilhão é o sudoeste de Durnhal, uma faixa de colinas varridas e enseadas de pedra preta entre Retidão, a vila-modelo do Império, e o Porto Grilhão, de onde partem os navios de condenados. É a comarca mais limpa e mais calma de Durnhal: não há crime registrado há dez anos, as portas não têm tranca, as ruas são varridas duas vezes ao dia, e a forca da praça de Retidão é nova e nunca foi usada. As caixas de delação se esvaziam toda manhã, e quem é delatado não vai para a forca, que estragaria o registro: vai para o porto, acorrentado pelo tornozelo a uma corrente só, de proa a popa. Os retos sorriem muito e não perguntam pelos vizinhos que se mudaram.',
    senhor: { n: 'Gertrud Lingote', titulo: 'intendente-modelo', desc: 'Intendente de Retidão, premiada sete anos seguidos pelo Escrivão-Mor, que governa a Costa do Grilhão com uma lista de virtudes e um contrato com os navios do porto. Esvazia pessoalmente a caixa de delações toda manhã e decide sozinha o que é crime e o que é mudança.' },
    povo: 'retos (os de Retidão e da costa; os marinheiros do porto dizem os sorridentes)',
    fala: 'Falam com uma cortesia impecável e um sorriso fixo, sem gírias nem palavrões, e nunca usam palavras ligadas a crime, castigo ou desaparecimento. Quem some "mudou-se para o mar", e quem é delatado "recebeu um convite": "A família do moleiro mudou-se para o mar, que sorte a deles" e "Ouvi dizer que ele recebeu um convite, que bom."',
    costumes: [
      'As ruas são varridas ao nascer e ao pôr do sol por todos os moradores ao mesmo tempo, em fila, e quem falta à varrição é anotado como desleixado, o primeiro degrau de uma ficha.',
      'Cada casa deixa a porta aberta durante o dia para que qualquer vizinho veja que não há nada a esconder, e fechar a porta de dia é tomado por confissão.',
      'Quando uma família se muda para o mar, os vizinhos limpam a casa vazia, pintam as paredes e põem flores na janela, para que a rua continue bonita para o prêmio.'
    ],
    prato: { n: 'Pão-modelo', desc: 'Pão branco de selo, perfeitamente redondo, assado em formas de ferro iguais para todas as casas, pelo mesmo tempo e na mesma hora. Pão torto é jogado fora, e família que joga pão fora demais é anotada.' },
    bebida: { n: 'Chá de virtude', desc: 'Chá de erva-cidreira com mel, servido em xícaras brancas idênticas na casa da intendente aos domingos, quando os moradores vão agradecer o prêmio. Ninguém recusa a segunda xícara.' },
    santo: { n: 'A Vizinha Atenta', desc: 'A primeira moradora de Retidão a delatar o próprio marido, cuja estátua de bronze sorridente fica na praça, ao lado da caixa de delações. Os retos a chamam de exemplo cívico e põem flores aos pés dela.', rito: 'No dia do prêmio, cada criança de Retidão escreve num papel uma coisa boa sobre um vizinho e outra que achou estranha nele, e põe os dois papéis na caixa de delações, aos pés da estátua.' },
    lei: 'Na Costa do Grilhão não há forca usada: quem é delatado recebe o convite e embarca no Porto Grilhão na mesma semana, sem julgamento, para não sujar o registro. Quem pergunta pelo destino de um convidado é convidado também.',
    conflito: 'O oitavo prêmio está perto, e a intendente decidiu que nem os navios bastam: os convidados agora embarcam à noite, sem lista, para que nem a partida conste dos papéis. Uma família de Retidão recebeu carta de um parente embarcado dizendo que os navios não chegam a lugar nenhum, e a carta está passando de mão em mão, de casa aberta em casa aberta.',
    marcos: [
      { n: 'Enseada Preta', tipo: 'costa', x: 0.111, y: 0.511, desc: 'A enseada de pedra preta onde fica o Porto Grilhão, de águas fundas e quietas, cercada de penhascos com argolas de ferro chumbadas na rocha. Quando a maré baixa, aparecem argolas no fundo também.' },
      { n: 'Campos Varridos', tipo: 'vale', x: 0.199, y: 0.479, desc: 'Pastos tão bem cuidados que parecem tapete, com cercas brancas pintadas todo ano e nenhuma pedra fora do lugar. Os pastores varrem o esterco das ovelhas com vassoura.' },
      { n: 'Colina do Prêmio', tipo: 'serra', x: 0.236, y: 0.526, desc: 'A colina acima de Retidão, com os sete estandartes do prêmio do Escrivão-Mor fincados em fila. Há lugar para mais um, já cavado.' },
      { n: 'Pântano dos Grilhões', tipo: 'pantano', x: 0.159, y: 0.551, desc: 'Um brejo de água salobra ao sul do porto, onde vêm dar na lama os grilhões partidos dos navios naufragados. Os retos não vão ali, e as crianças que vão não contam o que acharam.' },
      { n: 'Cabo da Corrente Única', tipo: 'costa', x: 0.121, y: 0.449, desc: 'Um cabo de rocha preta na saída da enseada, de onde os moradores veem partir os navios de condenados com a corrente única esticada de proa a popa. Ninguém acena.' }
    ],
    toponimos: {
      prefixos: ['Vassoura', 'Convite', 'Cerca', 'Virtude', 'Porta', 'Prêmio', 'Grilhão'],
      sufixos: [' do Mar', ' da Intendente', ' do Porto', ' de Retidão', ' dos Sorridentes', ' do Domingo'],
      nomes: ['Porta Aberta', 'Rua Varrida', 'Casa das Flores', 'Sete Estandartes', 'Convite', 'Mudança', 'Caixinha', 'Xícara Branca', 'Pão Redondo', 'Sítio da Vizinha', 'Vassoura de Domingo', 'Ovelha Limpa', 'Pasto Penteado', 'Corrente Única', 'Argola na Rocha', 'Cais Quieto', 'Casa Pintada', 'Oitavo Prêmio', 'Sorriso', 'Bom Vizinho', 'Rua do Exemplo', 'Ficha Limpa', 'Maré Baixa', 'Porto Calado']
    },
    estrada: [
      'A estrada é varrida até a última pedra, e as cercas dos dois lados acabaram de ser pintadas.',
      'Todas as portas estão abertas, e de dentro das casas as pessoas sorriem para o grupo.',
      'Uma fila de moradores varre a rua ao mesmo tempo, em silêncio, no mesmo ritmo.',
      'Na praça de Retidão, uma forca nova brilha de verniz, sem marca de corda.',
      'Uma casa vazia tem as paredes recém-pintadas e flores frescas na janela.',
      'Do alto da colina se vê um navio saindo da enseada preta, com uma corrente esticada no convés.',
      'Uma criança deposita dois papéis dobrados na caixa de delações aos pés da estátua sorridente.',
      'O vento do mar traz cheiro de sal e de ferro molhado.',
      'Um pastor varre esterco num pasto que parece um tapete.',
      'Na beira da estrada, um banco pintado de branco tem uma placa: para o descanso do bom cidadão.',
      'À noite, ouve-se o tilintar de correntes descendo a estrada do porto, e as janelas se apagam uma por uma.'
    ],
    pequenas: [
      'Uma mulher sorridente pergunta ao grupo se estão gostando de Retidão e anota a resposta num caderninho.',
      'Um menino diz que o melhor amigo se mudou para o mar e que ele vai se mudar também, quando crescer.',
      'A intendente esvazia a caixa de delações com luvas brancas e lê cada papel em silêncio.',
      'Um homem fecha a porta de casa por um instante para trocar de roupa, e três vizinhos aparecem na janela.',
      'Uma família pinta a casa de um vizinho convidado e discute qual cor ficaria melhor para o prêmio.',
      'Um velho marinheiro do porto bebe sozinho e se recusa a dizer para onde vão os navios.',
      'Uma moça passa de casa em casa com uma carta escondida no avental.',
      'Duas crianças brincam de convite: uma amarra a outra pelo tornozelo, e as duas riem.',
      'Um forasteiro deixa cair um papel na rua, e quatro pessoas correm para pegá-lo e entregá-lo à intendente.',
      'Uma viúva sorri o tempo todo, até quando o grupo pergunta pelo marido dela.',
      'O padeiro joga fora três pães tortos e olha em volta para ver se alguém anotou.'
    ],
    lendas: [
      'Dizem que os navios do Porto Grilhão não chegam a lugar nenhum: navegam em círculo para além do horizonte, com a corrente única cada vez mais pesada, e voltam vazios um ano depois para buscar mais. Os marinheiros que voltam nunca falam, e não é por voto.',
      'Conta-se que a Vizinha Atenta, depois de delatar o marido, delatou todos os vizinhos, um por um, até ficar sozinha na rua, e que no fim delatou a si mesma e embarcou feliz. A estátua dela foi feita de memória, e por isso sorri.',
      'Os retos juram que, no ano em que Retidão ganhar o oitavo prêmio, o Imperador em pessoa virá à praça usar a forca nova pela primeira vez, e que o primeiro enforcado será quem ainda tiver alguma coisa a esconder. Por isso todos varrem tão bem.'
    ]
  },

  dur_ribeira_ferrugem: {
    reg: 'durnhal', n: 'Ribeira da Ferrugem',
    centro: [0.286, 0.476],
    resumo: 'A Ribeira da Ferrugem é o vale do Rio Ferrugem, no sul de Durnhal, terra de centeio, moinhos de água e devedores, onde todo contrato precisa de um fiador e todo fiador tem um gancho com o seu nome na Ponte dos Fiadores. Quando o devedor foge, é o fiador que fica pendurado no parapeito, vivo, até o devedor voltar, e há ganchos com placas de quinze anos. Por isso os ribeirinhos não emprestam, não pedem e não confiam, e casam os filhos dentro da família para não ter de ser fiador de estranho. Mesmo assim, a dívida corre aqui como o rio, de pai para filho, e quase todo mundo é fiador de alguém que já foi embora.',
    senhor: { n: 'Ingram Tenaz', titulo: 'mestre-fiador', desc: 'Dono da Casa de Fianças da Ribeira, que empresta a quase todos os lavradores do vale e escolhe pessoalmente os fiadores de cada contrato entre os vizinhos do devedor. Nunca precisou mandar caçar um devedor fugido: espera, sentado na ponte, que a família do fiador vá buscá-lo.' },
    povo: 'ribeirinhos (gente da Ferrugem; os de fora dizem os de gancho)',
    fala: 'Falam devagar e nunca prometem nada sem dizer quem garante, e todo pedido, até o de um copo de água, vem com um "quem fica?". Chamam a dívida de "ferrugem" e o fiador de "gancho": "Essa ferrugem é do meu avô e vai ser do meu neto" e "Te empresto a enxada, mas quem fica de gancho?"',
    costumes: [
      'Os casamentos da Ribeira só se fazem depois que as duas famílias leem em voz alta, diante dos convidados, a lista de todas as dívidas e fianças que têm, e há casamentos que acabam ali.',
      'Os ribeirinhos visitam os fiadores pendurados na ponte aos domingos, levando sopa e um banquinho para apoiar os pés por uma hora, e chamam isso de dia de ponte.',
      'Quando um devedor fugido volta, a aldeia toca o sino da ponte, o fiador descido é carregado em ombros até em casa, e o devedor nunca mais é cumprimentado.'
    ],
    prato: { n: 'Sopa de gancho', desc: 'Sopa grossa de centeio, couve e toucinho, levada aos fiadores da ponte em marmitas de lata penduradas por um barbante. É a mesma sopa de todos os domingos, há gerações, e os velhos dizem que tem gosto de espera.' },
    bebida: { n: 'Cerveja de centeio', desc: 'Cerveja escura e azeda de centeio do vale, servida em caneca de madeira com o nome do dono gravado, que ninguém empresta. Quem bebe na caneca de outro passa a ser fiador dele por um dia.' },
    santo: { n: 'O Fiador da Ponte', desc: 'Um homem que, conta-se, ficou pendurado num gancho da ponte por quarenta anos esperando um devedor que nunca voltou, e que não morreu, porque em Durnhal juramento aberto não deixa morrer direito. Os ribeirinhos pedem a ele que os seus devedores tenham vergonha e voltem.', rito: 'Quem assina como fiador vai antes à ponte e amarra uma fita no gancho vazio mais velho, para pedir ao Fiador da Ponte que aquele gancho continue vazio.' },
    lei: 'Na Ribeira da Ferrugem, a dívida do devedor fugido passa ao fiador, e a do fiador morto passa ao filho mais velho dele, com gancho e tudo. Quem ajuda um fiador a descer da ponte antes do tempo fica no gancho dele.',
    conflito: 'O mestre-fiador começou a comprar as dívidas antigas das outras casas de empréstimo do sul de Durnhal, e agora quase todos os ribeirinhos devem a ele ou são fiadores de quem deve. A ponte está ficando sem ganchos vazios, e ele mandou um ferreiro do Termo pregar uma segunda fileira.',
    marcos: [
      { n: 'Rio Ferrugem', tipo: 'rio', x: 0.246, y: 0.474, desc: 'O rio cor de ferrugem que atravessa o sul de Durnhal, lento e fundo, tingido pelo minério das montanhas onde nasce. Na altura da ponte, a água reflete os ganchos como uma fileira de dentes.' },
      { n: 'Vale dos Moinhos', tipo: 'vale', x: 0.296, y: 0.494, desc: 'Um vale de campos de centeio e moinhos de água, cada um com uma placa de dívida pregada na porta. Os moleiros moem de graça para quem é fiador deles, o que quer dizer quase todo mundo.' },
      { n: 'Serra do Penhor', tipo: 'serra', x: 0.341, y: 0.474, desc: 'Uma serra de pedra vermelha onde a Casa de Fianças guarda, em cavernas fechadas a ferro, os bens penhorados do vale. Há arados, berços e uma porta de igreja.' },
      { n: 'Charco Ruivo', tipo: 'pantano', x: 0.256, y: 0.516, desc: 'Um charco de água vermelha onde o Rio Ferrugem se espalha antes de seguir para o sul, cheio de garças e de sapos. Os devedores que fogem costumam passar por ali, e os sapos param de coaxar quando alguém passa.' },
      { n: 'Pico do Fiador', tipo: 'pico', x: 0.309, y: 0.451, desc: 'Um morro alto acima da Ponte dos Fiadores, de onde os pendurados conseguem ver, nos dias claros, a estrada por onde os devedores foram embora. Os parentes sobem ali para olhar a mesma estrada.' }
    ],
    toponimos: {
      prefixos: ['Gancho', 'Ferrugem', 'Centeio', 'Moinho', 'Penhor', 'Fiança', 'Ponte'],
      sufixos: [' da Ribeira', ' do Fiador', ' da Dívida', ' de Domingo', ' do Penhor', ' da Espera'],
      nomes: ['Quem Fica', 'Gancho Vazio', 'Dívida Velha', 'Moinho da Placa', 'Centeial', 'Casal do Fiador', 'Ponte de Domingo', 'Fita no Gancho', 'Sino da Ponte', 'Caneca Própria', 'Sítio do Penhor', 'Quarenta Anos', 'Três Ganchos', 'Marmita de Lata', 'Devedor Voltou', 'Ferrugenta', 'Banquinho', 'Vau Vermelho', 'Lista de Casamento', 'Segunda Fileira', 'Garçal', 'Porta Penhorada', 'Rio Lento', 'Espera Longa']
    },
    estrada: [
      'A estrada segue a margem do Rio Ferrugem, e a água tem a cor de um prego velho.',
      'Na Ponte dos Fiadores, gente pendurada pelos ganchos do parapeito olha a estrada sem pedir nada.',
      'Uma família leva marmitas de lata e um banquinho para a ponte, num domingo.',
      'Moinhos de água giram devagar, cada um com uma placa de dívida pregada na porta.',
      'Campos de centeio ondulam dos dois lados, e ninguém trabalha sem um vizinho olhando.',
      'Um sino pequeno na ponte toca de repente, e gente sai correndo das casas.',
      'Garças pescam no charco vermelho, imóveis como estacas.',
      'Um homem de casaco bom senta numa cadeira na ponte e lê um livro de contas.',
      'Fitas de muitas cores tremulam amarradas num gancho vazio e velho.',
      'Um ferreiro prega ganchos novos numa segunda fileira do parapeito, e o martelo ecoa no rio.',
      'Uma placa de gancho diz quinze anos, e por baixo alguém riscou o número e escreveu dezesseis.'
    ],
    pequenas: [
      'Um lavrador pede um favor ao grupo e, antes que respondam, pergunta quem vai ficar de gancho.',
      'Uma noiva ouve em voz alta a lista de dívidas da família do noivo e pede para pensar.',
      'Um fiador pendurado há três anos conversa com o grupo sobre o tempo, com toda a educação.',
      'Um menino carrega o banquinho do pai para a ponte e o segura enquanto o pai descansa os pés.',
      'O sino da ponte toca, um devedor volta de cabeça baixa, e ninguém fala com ele, nem a mãe.',
      'Uma mulher bebe sem querer na caneca do vizinho e fica pálida.',
      'Um ferreiro de passagem é contratado pela Casa de Fianças para fazer mais ganchos, recusa e, no dia seguinte, aceita.',
      'Duas irmãs discutem quem vai ser fiadora do irmão, e nenhuma das duas quer.',
      'Um velho fiador é descido da ponte depois de onze anos e não consegue mais andar direito.',
      'Um homem jura que o devedor dele foi visto em Ferrumgard e pede ao grupo que o tragam de volta, por qualquer preço.',
      'Uma criança amarra uma fita no gancho do avô, que ainda está pendurado nele.'
    ],
    lendas: [
      'Dizem que o Fiador da Ponte só desceu do gancho no dia em que o devedor dele, já velho, voltou para morrer na Ribeira, e que os dois se abraçaram no meio da ponte e caíram juntos no rio. Desde então nenhum corpo afunda no Rio Ferrugem perto da ponte: todos boiam, esperando alguém.',
      'Conta-se que um mestre-fiador antigo foi fiador de si mesmo, por esperteza, para nunca ser cobrado, e que quando fugiu da Ribeira com o dinheiro de todos ficou pendurado no próprio gancho e na própria estrada ao mesmo tempo. Os ribeirinhos dizem que ele ainda está nos dois lugares.',
      'Os ribeirinhos juram que a ferrugem do rio é a dívida do vale inteiro dissolvida na água, e que no dia em que a última dívida for paga o Rio Ferrugem vai correr limpo, claro como vidro. Ninguém espera ver esse dia, mas todos olham o rio de manhã.'
    ]
  },

  /* @fim-parte-2 */
});
