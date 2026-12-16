/* Crônicas de Vaelmor — lugares do mundo aberto, parte 15: Sahrim, segunda leva.
   Chegadas, rumores e a missão dos lugares m2_ de Sahrim acrescentados na segunda leva (js/mundo_2.js). Prefixo l_.
   Lugares: Oásis das Lágrimas, Colégio dos Medidores, A Caravana Parada, Ruínas de Ilim-Sar,
   Tenda das Lembranças Falsas e Dunas Cantantes.
   Missão: l_m_ilim_sar (O Nome Riscado), entre as Ruínas de Ilim-Sar e A Caravana Parada. */
'use strict';
C.arquivo('lugares');

/* ---------- Criaturas e coisas de Sahrim ---------- */
C.monstro('l_medidores_guarda', { n: 'Guarda Polida', tipo: 'humanoide', nd: '3', ca: 17, pv: 52, m: [3, 1, 2, 0, 1, 0], multi: ['Cimitarra', 'Cimitarra'],
  ac: [{ n: 'Cimitarra', a: 5, d: '1d6+3', t: 'cort' }, { n: 'Clarão da Armadura', sv: 'sab', cd: 13, alvos: 2, c: ['cego', 1], rec: 5 }], ouro: '2d10',
  desc: 'Soldado dos Espelhos de armadura polida como prata. Quem olha para ela não se vê: vê outra coisa, e perde o golpe.' });
C.monstro('l_ilim_sar_raspador', { n: 'Raspador do Arquivo', tipo: 'humanoide', nd: '1/2', ca: 12, pv: 18, m: [1, 2, 1, 0, 0, -1],
  ac: [{ n: 'Raspadeira', a: 4, d: '1d6+2', t: 'cort' }, { n: 'Pó de Polir', a: 4, d: '1d4', t: 'cont', dist: 1, c: ['cego', 1, 'con', 11] }], ouro: '1d10',
  desc: 'Trabalhador contratado pelo Arquivo para raspar das paredes o que não deve ser lido. Ganha por palmo raspado.' });
C.item('l_ilim_sar_frasco', { n: 'Último Tributo de Ilim-Sar', k: 'chave', $: 0,
  desc: 'Um frasco de vidro grosso, sem selo de catálogo, com uma névoa cinza que se mexe sozinha. Estava numa caixa lacrada da Caravana Parada. É o último ano que uma cidade inteira pagou antes de deixar de existir.' });
C.efeito('l_ilim_sar_nome', { n: 'O Nome de Ilim-Sar', d: 'Carrega o nome verdadeiro de uma cidade apagada: vantagem em História e resistência a dano psíquico.', vantPer: ['historia'], res: ['psi'] });

C.pnj('l_lagrimas_halim', { n: 'Halim Selado', desc: 'Cobrador do Oásis das Lágrimas. Vira a ampulheta de cada um que chega e cobra o choro por hora, com recibo.' });
C.pnj('l_lagrimas_nawal', { n: 'Nawal Areeiro', desc: 'Mãe de um mineiro de Azhar que não subiu. Paga a década na semana que vem e queria chorar pelo filho enquanto ainda lembra dele.' });
C.pnj('l_medidores_thurayya', { n: 'Mestra Thurayya Ampulheta', desc: 'Mestra do Colégio dos Medidores. Tem voz de vidro e mede uma tarde com precisão de minuto.' });
C.pnj('l_medidores_darim', { n: 'Darim Brunido', desc: 'Aluno do Colégio dos Medidores. O sujeito sete do exame é o pai dele, Sabir, que virou Vazio pagando os estudos do filho.' });
C.pnj('l_caravana_harun', { n: 'Harun Caravaneiro', desc: 'Chefe da Caravana Parada. Grita "amanhã partimos" todo dia de manhã há vinte anos.' });
C.pnj('l_caravana_salma', { n: 'Salma', desc: 'Moça nascida na Caravana Parada. Nunca viu uma cidade e quer saber para onde a caravana ia.' });
C.pnj('l_ilim_sar_tessel', { n: 'Tessel Lombada', desc: 'Gnoma do Arquivo de Areia contratada para provar que Ilim-Sar nunca existiu. Faz o trabalho com capricho e não dorme direito.' });
C.pnj('l_tenda_hala', { n: 'Hala Miragem', desc: 'Contadora de histórias que vende aos Vazios um passado feliz, inventado sob medida.' });
C.pnj('l_tenda_karim', { n: 'Karim', desc: 'Vazio que volta toda semana à tenda de Hala para ouvir de novo a história da vida que ele não teve.' });
C.pnj('l_tenda_basma', { n: 'Basma Tamareira', desc: 'Filha de Karim. Procurou o pai por três anos nos oásis e o achou sorrindo na tenda das lembranças falsas.' });
C.pnj('l_dunas_rafiq', { n: 'Rafiq das Dunas', desc: 'Nômade velho que acampa nas Dunas Cantantes há três semanas, esperando ouvir o nome do irmão que morreu de sede.' });

/* ======================================================================
   Oásis das Lágrimas
   ====================================================================== */
C.chegada('m2_lagrimas', { cena: 'l_lagrimas', uma: 1 });
C.cena('l_lagrimas', {
  t: 'O Choro por Hora',
  nos: {
    ini: {
      txt: [
        'O Oásis das Lágrimas é um círculo de tamareiras em volta de uma fonte de pedra, com tendas de lona listrada encostadas umas nas outras. Na entrada há uma mesa, um livro com selo e uma ampulheta grande. Atrás dela, de luvas brancas, o cobrador Halim Selado anota o nome de cada um que chega e vira a ampulheta. Uma hora de choro custa uma peça de prata. Um dia inteiro, três de ouro.',
        'Das tendas vem um som que não se ouve em nenhum outro lugar de Sahrim: gente chorando alto, de soluçar, sem vergonha nenhuma. Carpideiras de aluguel ensinam os que esqueceram como se faz. A água da fonte é salgada, e os criados do oásis a recolhem em jarros lacrados que seguem de camelo para a capital.',
        'Na beira da estrada, do lado de fora da linha de pedras que marca onde o oásis começa, uma mulher está sentada na areia com o rosto entre os joelhos. Os ombros tremem. Dois guardas de branco se aproximam dela devagar, e Halim já molha a pena: — Choro em via pública. Um ano de multa. Nome?'
      ],
      fx: [{ flag: 'l_c_lagrimas' }],
      op: [
        { t: 'Perguntar à mulher por que chora do lado de fora', ir: 'nawal' },
        { t: 'Pôr-se entre os guardas e a mulher', teste: { per: 'intimidacao', cd: 15 }, ok: 'recuam', falha: 'multa' },
        { t: 'Pagar a entrada dela no oásis, um dia inteiro (3 po)', se: { ouro: 3 }, mostrar: 'Falta ouro para o dia inteiro (3 po).', fx: [{ ouro: -3 }], ir: 'paga' },
        { t: 'Não se meter na lei de Sahrim', ir: 'multa' }
      ]
    },
    nawal: {
      txt: [
        'Ela se chama Nawal Areeiro e não tem prata nem para a primeira hora. — Meu filho foi trabalhar nas Minas de Azhar e não subiu — diz, sem levantar o rosto. — Na semana que vem eu pago a minha década. O escrivão disse que o espelho escolhe sempre o ano mais pesado. Vai levar o meu filho inteiro: o rosto, a voz, o jeito que ele comia tâmara. Eu só queria chorar por ele uma vez, enquanto ainda sei quem ele é.',
        'Halim escuta tudo com a pena parada no ar. — A lei não pergunta o motivo — diz, com toda a educação do mundo. — Se perguntasse, ninguém pagaria.'
      ],
      op: [
        { t: 'Convencer Halim de que a beira da estrada ainda é oásis', teste: { per: 'persuasao', cd: 14 }, ok: 'linha', falha: 'multa' },
        { t: 'Sentar ao lado de Nawal e chorar junto, do lado de fora', fx: [{ cond: 'esquecido', em: 'escolher' }], ir: 'juntos' },
        { t: 'Pagar a entrada dela, o dia inteiro (3 po)', se: { ouro: 3 }, mostrar: 'Falta ouro para o dia inteiro (3 po).', fx: [{ ouro: -3 }], ir: 'paga' },
        { t: 'Deixar Halim fazer o trabalho dele', ir: 'multa' }
      ]
    },
    paga: {
      txt: [
        'Halim recebe as moedas, morde uma, anota no livro "Nawal Areeiro, um dia, pago por terceiros" e vira a ampulheta grande. Nawal entra numa tenda sem dizer nada. Por um tempo não se ouve nada. Depois se ouve. Ela chora como quem cava, até o sol baixar.',
        'Quando sai, tem o rosto inchado e as mãos calmas. — Agora pode levar — diz para ninguém. E, para {voces}: — Lembrem o nome dele por mim. Ele se chamava Imran.'
      ],
      fx: [{ rep: 'povo', v: 1 }, { xp: 150 }, { flag: 'l_lagrimas_imran' }],
      op: [
        { t: 'Prometer lembrar o nome de Imran', fx: [{ trevas: -1, em: 'lider' }], fim: true },
        { t: 'Pedir a Halim um recibo, por ironia', fim: true },
        { t: 'Ir embora antes que alguém veja {voces} chorar também', fim: true }
      ]
    },
    linha: {
      txt: [
        'Halim pensa, consulta o livro, passa o dedo enluvado por uma página de regulamentos e encontra o que {ator} disse: a linha de pedras foi posta onde estava a última tamareira, e a última tamareira secou e foi cortada há nove anos. Pela letra do regulamento antigo, a beira da estrada ainda é oásis.',
        '— Uma hora — concede, sem sorrir. — Pela letra da lei. — E vira a ampulheta pequena. Nawal chora a hora inteira, sentada no mesmo lugar, na areia. Os guardas ficam de costas, por decência ou por ordem.'
      ],
      fx: [{ xp: 175 }, { rep: 'povo', v: 1 }, { flag: 'l_lagrimas_imran' }],
      op: [
        { t: 'Ficar até a areia da ampulheta acabar', fim: true },
        { t: 'Agradecer a Halim pela letra da lei', fx: [{ rep: 'memoria', v: 1 }], fim: true },
        { t: 'Ir embora sem olhar para trás', fim: true }
      ]
    },
    juntos: {
      txt: [
        '{Voces} senta{m} na areia ao lado de Nawal e chora{m} também, do lado de fora da linha, de soluçar, até as tamareiras pararem de farfalhar. Halim espera com paciência de repartição. Quando acaba, traz um espelho pequeno de prata e o põe diante de {ator}, como quem estende uma conta.',
        '— Um ano é muito para quem é de fora — diz. — Cobro uma tarde. Olhe aqui. — {ator} olha. Uma tarde inteira sai pela prata, e fica um buraco no lugar dela, liso como vidro. Nawal segura a mão de {ator} com as duas mãos e não pede mais nada.'
      ],
      fx: [{ rep: 'povo', v: 2 }, { xp: 150 }, { trevas: -1, em: 'ator' }, { flag: 'l_lagrimas_imran' }],
      op: [
        { t: 'Perguntar a Nawal o nome do filho, para guardar no lugar da tarde perdida', fim: true },
        { t: 'Levantar e seguir viagem sem dizer nada', fim: true }
      ]
    },
    recuam: {
      txt: [
        'Os guardas olham para {voces}, para as armas, para Halim. Halim fecha o livro com cuidado. — Anoto como desacato a funcionário — diz, sem levantar a voz. — Será cobrado na próxima vez que {voces} passarem pelo Pedágio do Dia em Mil Espelhos. Em três vias.',
        'Nawal já fugiu para dentro do oásis, entre as tendas, e ninguém vai buscá-la. O choro dela, alto, se mistura com os outros.'
      ],
      fx: [{ rep: 'memoria', v: -1 }, { rep: 'povo', v: 1 }, { flag: 'l_lagrimas_desacato' }, { xp: 100 }],
      op: [
        { t: 'Ir embora antes que Halim mande chamar mais guardas', fim: true },
        { t: 'Cuspir na areia, do lado de fora da linha', fim: true },
        { t: 'Pagar a multa do desacato ali mesmo (2 po)', se: { ouro: 2 }, mostrar: 'Falta ouro para a multa (2 po).', fx: [{ ouro: -2 }, { rep: 'memoria', v: 1 }], fim: true }
      ]
    },
    multa: {
      txt: [
        'Halim anota: "choro em via pública, um ano". Os guardas levantam a mulher pelos braços, com cuidado, sem machucar, e a levam para a tenda branca dos fundos, onde fica o espelho da multa. Ela não resiste.',
        'Quando sai, uma hora depois, tem o rosto seco e calmo e cumprimenta {voces} como se nunca tivesse visto ninguém. — Que dia bonito — diz. Não lembra por que estava sentada na estrada.'
      ],
      fx: [{ xp: 50 }],
      op: [
        { t: 'Perguntar a ela de que se lembra agora', fim: true },
        { t: 'Entrar no oásis e chorar por ela, pagando a própria hora (1 po)', se: { ouro: 1 }, mostrar: 'Falta ouro para a hora (1 po).', fx: [{ ouro: -1 }, { trevas: -1, em: 'lider' }], fim: true },
        { t: 'Ir embora calado', fim: true }
      ]
    }
  }
});

/* ======================================================================
   Colégio dos Medidores
   ====================================================================== */
C.chegada('m2_medidores', { cena: 'l_medidores', uma: 1 });
C.cena('l_medidores', {
  t: 'O Sujeito Sete',
  nos: {
    ini: {
      txt: [
        'O Colégio dos Medidores é um pátio quadrado de pedra branca, com arcadas em volta e, no centro, um espelho de prata do tamanho de uma porta, coberto por um pano. Rapazes e moças de luvas brancas andam em silêncio com cadernos de capa preta. Nas arcadas, presos por correntes finas a argolas na parede, há homens e mulheres sentados, de olhar parado e sorriso gentil: os sujeitos de prática. Cada um tem um número pintado na testa.',
        'Hoje é dia de exame. A Mestra Thurayya Ampulheta, uma senhora alta de voz de vidro, chama o aluno Darim Brunido para a frente do espelho e manda trazer o sujeito sete. O rapaz empalidece. O sujeito sete é um homem de barba grisalha que, ao passar por ele, diz baixinho: — Que nome bonito o seu, menino.',
        '— Medir quanto ele lembra e tirar uma tarde, com precisão de minuto — diz a mestra. — Se errar, repete o ano. Se recusar, sai do Colégio sem selo e paga a década da família inteira. — Darim olha para {voces}, que entraram atrás de uma fila de mercadores, como quem procura uma porta.'
      ],
      fx: [{ flag: 'l_c_medidores' }],
      op: [
        { t: 'Perguntar baixinho a Darim quem é o sujeito sete', ir: 'pai' },
        { t: 'Oferecer-se à mestra como sujeito do exame, no lugar do sete', fx: [{ cond: 'esquecido', em: 'escolher' }], ir: 'voluntario' },
        { t: 'Assistir ao exame em silêncio', ir: 'exame' }
      ]
    },
    pai: {
      txt: [
        'É o pai dele, Sabir Brunido, que pagou anos demais ao Tributo para que o filho estudasse aqui e virou Vazio no meio do caminho. O Colégio o registrou como bem sem dono, com carta de posse e selo, tudo legal. Darim o vê todo dia na arcada, e todo dia o pai acha o nome dele bonito.',
        '— Se eu tirar mais uma tarde dele — diz o rapaz, sem mexer os lábios —, não sei se sobra alguma coisa onde ele mora.'
      ],
      op: [
        { t: 'Convencer a mestra a trocar de sujeito', teste: { per: 'persuasao', cd: 15 }, ok: 'troca', falha: 'exame' },
        { t: 'Oferecer-se como sujeito, no lugar do pai dele', fx: [{ cond: 'esquecido', em: 'escolher' }], ir: 'voluntario' },
        { t: '[Ladino] Soltar a corrente do sete enquanto todos olham o espelho', se: { classe: 'ladino' }, teste: { per: 'prestidigitacao', cd: 15 }, ok: 'fuga', falha: 'pego' },
        { t: 'Dizer a Darim que faça o exame e sobreviva', ir: 'exame' }
      ]
    },
    voluntario: {
      txt: [
        '{ator} senta no banco diante do espelho. A mestra tira o pano. A prata não mostra o rosto de {ator}: mostra um pátio, uma tarde de chuva, alguém rindo. Darim mede com as mãos tremendo, anota, e a tarde sai pela prata como água por um ralo. Fica um buraco liso. {ator} sabe que havia alguém rindo, e não sabe mais quem.',
        'A mestra confere o caderno. — Precisão de dois minutos. Aprovado. — Entrega ao rapaz o espelho de bolso com o selo do Imperador. Ao passar pela arcada, Darim encosta a testa na testa do pai, rápido, e o pai acha o nome dele bonito.'
      ],
      fx: [{ xp: 200 }, { rep: 'povo', v: 1 }, { trevas: -1, em: 'ator' }, { flag: 'l_medidores_darim' }],
      op: [
        { t: 'Perguntar à mestra para onde vão as tardes tiradas', ir: 'frascos' },
        { t: 'Pedir a Darim que um dia devolva ao pai o que sobrou', fim: true },
        { t: 'Sair do pátio sem olhar para o espelho', fim: true }
      ]
    },
    frascos: {
      txt: 'A mestra responde sem pressa: as tardes tiradas no exame vão para o Arquivo de Areia, numa estante de material didático, e as mais bonitas são vendidas no Bazar de Vidro para pagar o pão dos alunos. — Nada se desperdiça aqui — diz. — Desperdício é crime. — E volta a cobrir o espelho com o pano.',
      op: [
        { t: 'Agradecer, com a educação de Sahrim', fim: true },
        { t: 'Dizer a ela que a tarde de {voces} não é material didático', fx: [{ rep: 'memoria', v: -1 }], fim: true }
      ]
    },
    troca: {
      txt: [
        'A mestra pesa {ator} com os olhos, e depois o pedido. — Sujeito com parentesco compromete a medida — admite, e manda trazer o sujeito doze, uma mulher que não tem ninguém no pátio. Darim faz o exame nela, perfeito, e passa.',
        'Ninguém agradece a {voces}. A mulher do doze não sabe que perdeu uma tarde, e o pai do rapaz não sabe que foi poupado. Só Darim sabe, e evita olhar para {voces} na saída.'
      ],
      fx: [{ xp: 150 }, { flag: 'l_medidores_darim' }],
      op: [
        { t: 'Deixar uma tâmara na mão da mulher do doze', fim: true },
        { t: 'Ir embora com o gosto de ter escolhido outra pessoa', fim: true }
      ]
    },
    fuga: {
      txt: 'A corrente cede com um estalo que ninguém ouve, porque o pano saiu do espelho e todos olham a prata. O sete se levanta, educado, e sai andando pela arcada atrás de {ator}, como quem vai buscar água. Só é dado por falta à noite. A essa altura já está numa caravana para o norte, sem saber por quê, com uma tâmara na mão e o nome do filho bordado por dentro da manga, na letra torta de {ator}.',
      fx: [{ xp: 200 }, { rep: 'memoria', v: -1 }, { rep: 'povo', v: 1 }, { flag: 'l_medidores_fuga' }],
      op: [
        { t: 'Voltar ao pátio para ver Darim fazer o exame em outro', fim: true },
        { t: 'Seguir a caravana até a primeira duna, por garantia', fim: true }
      ]
    },
    pego: {
      txt: 'A corrente range. A mestra vira a cabeça devagar, como uma coruja. — Furto de bem do Colégio — diz, sem levantar a voz, e dois guardas de armadura espelhada saem da arcada. Quem olha para eles não se vê: vê outra coisa.',
      op: [
        { t: 'Lutar contra os guardas', luta: { inim: [['l_medidores_guarda', 2]], ok: 'brigou', fuga: 'fugiu' } },
        { t: 'Largar a corrente e pedir desculpas', ir: 'exame' },
        { t: 'Pagar a multa do furto (8 po)', se: { ouro: 8 }, mostrar: 'Falta ouro para a multa (8 po).', fx: [{ ouro: -8 }], ir: 'exame' }
      ]
    },
    brigou: {
      txt: 'Os guardas caem com a armadura rachada, e as rachaduras mostram, por um instante, pedaços de lembranças que não são de ninguém ali. A mestra não se move. Os alunos se encostam nas paredes. Sabir Brunido levanta-se sozinho, a corrente pendurada no pulso, e segue {voces} para fora do pátio sem perguntar nada. Darim fica. Alguém tem de pagar a década.',
      fx: [{ xp: 250 }, { rep: 'memoria', v: -2 }, { rep: 'povo', v: 1 }, { flag: 'l_medidores_fuga' }],
      op: [
        { t: 'Levar Sabir até a primeira caravana para o norte', fim: true },
        { t: 'Gritar para Darim que ele sempre pode ir atrás do pai', fim: true }
      ]
    },
    fugiu: {
      txt: '{Voces} corre{m} pela arcada, por cima dos cadernos derrubados, e só param do lado de fora, na estrada. O sete ficou para trás, sentado no banco do espelho. Do pátio vem a voz de vidro da mestra, recomeçando o exame do zero, com calma.',
      fx: [{ rep: 'memoria', v: -1 }],
      op: [
        { t: 'Seguir viagem sem olhar para trás', fim: true },
        { t: 'Esperar Darim na estrada até o fim do dia', fim: true }
      ]
    },
    exame: {
      txt: [
        'A mestra tira o pano. Darim mede o pai. A medida é perfeita, de minuto, e a tarde sai pela prata como água por um ralo. A mestra assina o caderno e entrega o espelho de bolso com o selo.',
        'Na arcada, o sete olha para o rapaz que acabou de passar no exame e diz, com o mesmo sorriso de sempre: — Que nome bonito o seu, menino. — Darim não responde. Guarda o espelho no bolso de dentro, longe do rosto.'
      ],
      fx: [{ xp: 50 }],
      op: [
        { t: 'Esperar Darim do lado de fora e oferecer um gole de licor de tâmara', fim: true },
        { t: 'Ir embora: não é a lei de {voces}', fim: true }
      ]
    }
  }
});

/* ======================================================================
   A Caravana Parada
   ====================================================================== */
C.chegada('m2_caravana_parada', { cena: 'l_caravana_parada', uma: 1 });
C.cena('l_caravana_parada', {
  t: 'Amanhã Partimos',
  nos: {
    ini: {
      txt: [
        'A Caravana Parada é uma cidade de tendas no meio do deserto, em volta de trezentos camelos ajoelhados que ninguém lembra de levantar. As tendas foram remendadas tantas vezes que já não sobra pano da primeira. Na frente de cada uma, caixas de madeira com o lacre de cera do Tributo, empilhadas como muros, com a areia de vinte anos acumulada do lado do vento.',
        'Ao amanhecer, um velho de turbante desbotado sobe numa caixa e grita: — Amanhã partimos! — E todos concordam, sem levantar a cabeça. É Harun Caravaneiro, o chefe. Vende água, tâmaras e o conteúdo das caixas sem lacre, aos poucos, a quem passa. As lacradas ninguém abre: é crime contra o Tributo, e além disso ninguém lembra o que há dentro.',
        'Uma moça de uns vinte anos segue {voces} desde a primeira tenda. Chama-se Salma e nasceu aqui. Nunca viu uma cidade. — Para onde a gente ia? — pergunta, como quem pergunta as horas. — Meu pai sabia, e o espelho levou na década dele. Os lacres dizem um nome, mas o nome foi raspado.'
      ],
      fx: [{ flag: 'l_c_caravana_parada' }],
      op: [
        { t: 'Examinar o lacre raspado das caixas', teste: { per: 'investigacao', cd: 14 }, ok: 'lacre', falha: 'harun' },
        { t: 'Perguntar a Harun para onde a caravana ia', ir: 'harun' },
        { t: '[Erudito] Ler as marcas de rota pintadas no couro dos camelos', se: { antecedente: 'erudito' }, teste: { per: 'historia', cd: 13 }, ok: 'lacre', falha: 'harun' },
        { t: 'Comprar água e tâmaras e seguir viagem (1 po)', se: { ouro: 1 }, mostrar: 'Falta ouro para a água (1 po).', fx: [{ ouro: -1 }, { item: 'racao', q: 3 }], ir: 'paz' }
      ]
    },
    lacre: {
      txt: [
        'Debaixo da raspagem, a cera ainda guarda o relevo de um desenho: uma porta entre duas torres. {ator} já viu esse desenho uma vez, num mapa velho de mercador, e não havia nome nenhum embaixo, só um borrão de tinta, como se o mapa tivesse se recusado a ter aquela cidade.',
        'Salma passa o dedo no relevo como quem toca um rosto. — Se a gente abrisse uma — diz, baixinho —, talvez lembrasse. — Atrás dela, Harun desceu da caixa e olha para {voces} sem sorrir.'
      ],
      fx: [{ flag: 'l_caravana_parada_lacre' }],
      op: [
        { t: 'Abrir uma caixa lacrada', ir: 'abrir' },
        { t: 'Perguntar a Harun se ele quer lembrar', ir: 'harun' },
        { t: 'Deixar as caixas como estão', ir: 'paz' }
      ]
    },
    harun: {
      txt: [
        'Harun serve chá preto com cardamomo, fervendo, em copinhos de vidro. — Para onde? Para lá. — Aponta o leste com a mão inteira, um gesto que pega metade do deserto. — Sempre fomos para lá. Amanhã partimos.',
        'Ele ri, um riso educado e oco. — Estrangeiro sempre pergunta isso. Ninguém pergunta por que a gente parou. — Bebe. — A gente parou porque chegou tarde. Não sei de quê. Sei que, se abrir as caixas, a gente lembra, e se lembrar, a gente tem de chegar.'
      ],
      op: [
        { t: 'Abrir uma caixa lacrada, contra a vontade dele', ir: 'abrir' },
        { t: 'Dizer a Harun que chegar tarde é melhor que não chegar', teste: { per: 'persuasao', cd: 15 }, ok: 'abrir', falha: 'paz' },
        { t: 'Deixar a caravana em paz', ir: 'paz' }
      ]
    },
    abrir: {
      txt: [
        'O lacre quebra com um estalo seco. Dentro, em palha velha, há frascos de vidro grosso, centenas, sem etiqueta do Arquivo, cheios de uma névoa cinza que se mexe sozinha.',
        'Os caravaneiros se levantam todos ao mesmo tempo, devagar, e fazem um círculo em volta de {voces}. Não estão bravos. Estão com medo. Alguns têm facas de cortar tâmara na mão e não sabem o que fazer com elas.'
      ],
      op: [
        { t: 'Destampar um frasco ali mesmo', teste: { sv: 'sab', cd: 15 }, ok: 'lembra', falha: 'grito' },
        { t: 'Fechar a caixa e pedir perdão', ir: 'paz' },
        { t: 'Abrir caminho e levar a caixa à força', luta: { inim: [['bandido', 4], ['capitao_bandido', 1]], ok: 'levou', fuga: 'paz', titulo: 'Os guardas da caravana' } }
      ]
    },
    lembra: {
      txt: [
        '{ator} destampa um frasco e respira. Por um instante tem duas vidas. Na outra, é uma mulher de avental numa cidade de pedra amarela, numa manhã comum, varrendo a porta, e ouve do alto de uma torre alguém gritar o nome da cidade, três vezes, como um aviso. Depois não ouve mais nada, e a vida da mulher acaba no meio da vassourada, como uma frase cortada.',
        '{ator} volta à tenda de joelhos na areia, com o nome na ponta da língua e sem conseguir dizê-lo. Harun chora sem barulho, do jeito de Sahrim. — Era para lá que a gente ia — diz. — Uma cidade entre duas dunas, a nordeste das Minas de Azhar. A gente chegou, e não tinha mais ninguém. Os gnomos chamam o lugar de Ilim-Sar. Não é o nome. É a etiqueta.'
      ],
      fx: [{ descobre: 'm2_ilim_sar' }, { flag: 'l_caravana_parada_nome' }, { xp: 250 }],
      op: [
        { t: 'Prometer a Harun que alguém ainda vai chegar lá', fim: true },
        { t: 'Lacrar o frasco de novo com cera de vela e devolvê-lo à caixa', fim: true },
        { t: 'Perguntar se ainda dá para partir amanhã', fim: true }
      ]
    },
    grito: {
      txt: '{ator} destampa o frasco e o grito de uma cidade inteira entra de uma vez, mil vozes dizendo a mesma palavra, e nenhuma se deixa entender. O nariz de {ator} sangra. A névoa escapa pela boca do vidro e se desfaz no vento quente antes que alguém consiga tampá-la. Harun olha a névoa sumir como quem vê um parente ir embora pela estrada.',
      fx: [{ dano: '3d6', t: 'psi', em: 'ator' }],
      op: [
        { t: 'Tentar de novo com outro frasco', teste: { sv: 'sab', cd: 15 }, ok: 'lembra', falha: 'paz', falhaFx: [{ dano: '2d6', t: 'psi', em: 'ator' }] },
        { t: 'Fechar a caixa antes que mais névoa escape', ir: 'paz' }
      ]
    },
    levou: {
      txt: 'Os guardas da caravana são velhos que não lutam há vinte anos, e caem depressa, sangrando na areia. Harun não luta. Fica sentado, com o copo de chá na mão, e quando tudo acaba diz só: — Levem. Amanhã partimos. — Salma ajuda os feridos e não olha mais para {voces}.',
      fx: [{ trevas: 1, em: 'lider' }, { rep: 'povo', v: -1 }, { flag: 'l_caravana_parada_roubada' }, { item: 'l_ilim_sar_frasco' }],
      op: [
        { t: 'Ir embora com a caixa nas costas', fim: true },
        { t: 'Deixar ouro aos feridos antes de partir (5 po)', se: { ouro: 5 }, mostrar: 'Falta ouro (5 po).', fx: [{ ouro: -5 }], fim: true },
        { t: 'Dizer a Salma que um dia ela vai entender', fim: true }
      ]
    },
    paz: {
      txt: 'Harun volta para cima da caixa, embora não seja de manhã, e grita para ninguém: — Amanhã partimos! — Os caravaneiros concordam. Salma fica de pé na borda das tendas, olhando o leste, por muito tempo, como quem decora um caminho que nunca vai fazer.',
      fx: [{ xp: 75 }],
      op: [
        { t: 'Prometer a Salma voltar com uma resposta', fim: true },
        { t: 'Seguir viagem', fim: true }
      ]
    }
  }
});

/* ======================================================================
   Ruínas de Ilim-Sar · missão O Nome Riscado
   ====================================================================== */
C.missao('l_m_ilim_sar', {
  n: 'O Nome Riscado', tipo: 'secundaria', reg: 'sahrim', nv: 7, grupo: 'qualquer',
  desc: 'O Arquivo de Areia vai raspar das paredes de Ilim-Sar a única palavra que sobrou da cidade. Quem trouxer o nome antes, decide o que fazer com ele.',
  etapas: [
    'Achar a Caravana Parada, a oeste das Minas de Azhar, e abrir as caixas do último tributo da cidade.',
    'Voltar a Ilim-Sar com o frasco e abri-lo diante das paredes, antes que a raspagem termine.',
    'Decidir o que fazer com o nome da cidade.'
  ]
});

C.chegada('m2_ilim_sar', { cena: 'l_ilim_sar', uma: 1 });
C.cena('l_ilim_sar', {
  t: 'A Cidade que Nunca Existiu',
  nos: {
    ini: {
      txt: [
        'A cidade não está em nenhum mapa, e mesmo assim está aqui: pedra amarela entre duas dunas, ruas inteiras, portas abertas, panelas no fogão e roupa no varal, seca há cem anos. Não há corpos. Não há ossos. Não há nada que diga que alguém morreu aqui, só que alguém morava.',
        'Nas paredes, em todas, alguém riscou a mesma palavra milhares de vezes, a faca, a carvão, a unha. Ninguém de {voces} consegue lê-la: os olhos escorregam nela como em vidro molhado. Na praça, uma gnoma de óculos grossos e luvas brancas mede uma parede com uma régua e anota num caderno, e meia dúzia de homens com raspadeiras esperam a ordem dela.',
        '— Tessel Lombada, do Arquivo de Areia — apresenta-se, sem estender a mão. — Estou aqui para confirmar oficialmente que a cidade nunca existiu. Ilim-Sar é como o índice a chama: quer dizer "sem assento". Quando eu terminar a medição, eles raspam as paredes, e a confirmação fica perfeita. Dez dias, se o vento ajudar.'
      ],
      fx: [{ flag: 'l_c_ilim_sar' }],
      op: [
        { t: 'Perguntar a Tessel o que diz a palavra', ir: 'palavra' },
        { t: 'Tentar ler a palavra mesmo assim', teste: { sv: 'int', cd: 16 }, ok: 'quase', falha: 'escorrega' },
        { t: 'Mandar os raspadores embora', teste: { per: 'intimidacao', cd: 15 }, ok: 'medo', falha: 'briga' },
        { t: 'Deixar o Arquivo fazer o trabalho dele', ir: 'trabalho' }
      ]
    },
    palavra: {
      txt: [
        'Tessel tira os óculos e limpa as lentes por tempo demais. — Ninguém lê. Eu tentei. A sala dezessete tentou. É o nome dela, claro. Tiraram primeiro o nome do mundo, depois o resto, e a palavra ficou presa nas paredes, porque alguém aqui não quis pagar. Quem lembra o nome lê a palavra. Ninguém lembra.',
        'Ela baixa a voz, embora não haja ninguém para ouvir além dos raspadores. — Uma caravana vinha para cá quando aconteceu. Nunca chegou. Ainda está parada no deserto, ao sul, com as caixas do último tributo da cidade. Se alguém abrisse uma daquelas caixas... mas eu não disse isso. Eu sou do Arquivo.'
      ],
      fx: [{ descobre: 'm2_caravana_parada' }],
      op: [
        { t: 'Prometer a Tessel trazer o nome antes da raspagem', fx: [{ missao: 'l_m_ilim_sar', etapa: 0 }], ir: 'promessa' },
        { t: 'Perguntar quanto o Arquivo paga por uma cidade', ir: 'trabalho' },
        { t: 'Dizer que nomes apagados não são problema de {voces}', fim: true }
      ]
    },
    quase: {
      txt: '{ator} encara a palavra até os olhos arderem, e por um instante quase a ouve, como um nome dito em outro quarto, abafado por uma porta. O sangue escorre do nariz até a boca. A palavra escapa no último momento, e fica só a forma dela: curta, de duas sílabas, como se chama uma filha. Tessel anota no caderno: "visitante quase leu".',
      fx: [{ dano: '2d6', t: 'psi', em: 'ator' }, { flag: 'l_ilim_sar_quase' }, { xp: 100 }],
      op: [
        { t: 'Perguntar a Tessel se alguém já chegou tão perto', ir: 'palavra' },
        { t: 'Limpar o sangue e sair da cidade', fim: true }
      ]
    },
    escorrega: {
      txt: 'Os olhos de {ator} escorregam na palavra, e o chão escorrega junto. Por um instante horrível {ator} esquece o próprio nome e tem de procurá-lo na memória como quem procura uma moeda caída no escuro. Volta. Tessel oferece um lenço limpo, sem comentar.',
      fx: [{ dano: '1d6', t: 'psi', em: 'ator' }],
      op: [
        { t: 'Perguntar a Tessel o que diz a palavra', ir: 'palavra' },
        { t: 'Sair da cidade antes que aconteça de novo', fim: true }
      ]
    },
    medo: {
      txt: 'Os raspadores largam as raspadeiras na areia e recuam para trás das casas, de olho em {voces}. Tessel suspira e fecha o caderno. — Eles voltam com a Guarda Polida — diz. — {Voces} ganharam uns dias. Não a cidade.',
      fx: [{ flag: 'l_ilim_sar_adiada' }, { rep: 'memoria', v: -1 }, { xp: 100 }],
      op: [
        { t: 'Perguntar a Tessel o que diz a palavra', ir: 'palavra' },
        { t: 'Ir embora antes que a Guarda chegue', fim: true }
      ]
    },
    briga: {
      txt: 'Os raspadores não recuam: ganham por palmo raspado e não ganham nada por medo. Um deles assobia entre os dedos, e de trás de uma casa sai um guarda de armadura polida, que reflete as ruas vazias e, nelas, gente andando.',
      op: [
        { t: 'Lutar', luta: { inim: [['l_ilim_sar_raspador', 4], ['l_medidores_guarda', 1]], ok: 'medo', fuga: 'trabalho', titulo: 'Os raspadores do Arquivo' } },
        { t: 'Recuar e deixar a raspagem começar', ir: 'trabalho' }
      ]
    },
    promessa: {
      txt: 'Tessel não agradece. Anota alguma coisa num canto do caderno, onde ninguém vai ler, e volta a medir a parede com a régua, mais devagar do que antes. — Dez dias — diz, de costas. — Depois eu assino. Eu sempre assino.',
      fx: [{ log: 'Ilim-Sar: Tessel Lombada dá dez dias antes de raspar as paredes.' }],
      op: [
        { t: 'Partir para a Caravana Parada', fim: true },
        { t: 'Passar a noite na cidade vazia, entre as panelas frias', fim: true }
      ]
    },
    trabalho: {
      txt: [
        '— Quarenta peças pela confirmação, mais o palmo dos raspadores — diz Tessel, conferindo o caderno. — Uma cidade inteira. É o preço do índice. — A raspagem começa na primeira parede da rua de baixo. O som é baixo e contínuo, como o de alguém escovando os dentes de um morto.',
        'A cada palmo raspado, {voces} sente{m} uma coisa pequena e estranha: um cheiro de pão que não está ali, uma cantiga começada, um nome de rua. Depois, nada.'
      ],
      op: [
        { t: 'Prometer trazer o nome antes que terminem', fx: [{ missao: 'l_m_ilim_sar', etapa: 0 }], ir: 'promessa' },
        { t: 'Ficar e olhar a primeira parede ficar lisa', fim: true },
        { t: 'Ir embora', fim: true }
      ]
    }
  }
});

C.acao('m2_ilim_sar', { t: 'Procurar Tessel Lombada na praça', cena: 'l_ilim_sar_aceitar', missao: 'l_m_ilim_sar', ico: 'fala',
  se: [{ flag: 'l_c_ilim_sar' }, { missao: 'l_m_ilim_sar', estado: 'nova' }] });
C.cena('l_ilim_sar_aceitar', {
  t: 'Dez Dias',
  nos: {
    ini: {
      txt: [
        'Tessel continua na praça, agora com metade de uma rua medida. Os raspadores dormem à sombra. — Ainda não assinei — diz, sem que ninguém pergunte. — Faltam poucos dias.',
        '— Uma caravana vinha para cá quando aconteceu e nunca chegou. Está parada no deserto, ao sul, com as caixas do último tributo da cidade. Se alguém trouxesse de lá o que a cidade pagou por último, talvez a palavra se deixasse ler. Eu não disse isso.'
      ],
      fx: [{ descobre: 'm2_caravana_parada' }],
      op: [
        { t: 'Prometer trazer o nome antes da raspagem', fx: [{ missao: 'l_m_ilim_sar', etapa: 0 }], ir: 'aceito' },
        { t: 'Dizer que não, por enquanto', fim: true }
      ]
    },
    aceito: {
      txt: 'Tessel acena uma vez, curto, e volta à régua. — Dez dias — repete. — Depois eu assino. Eu sempre assino.',
      op: [
        { t: 'Partir para a Caravana Parada', fim: true },
        { t: 'Ficar mais uma noite entre as panelas frias', fim: true }
      ]
    }
  }
});

C.acao('m2_caravana_parada', { t: 'Abrir as caixas do último tributo de Ilim-Sar', cena: 'l_ilim_sar_caixas', missao: 'l_m_ilim_sar', ico: 'mao',
  se: { missao: 'l_m_ilim_sar', etapa: 0 } });
C.cena('l_ilim_sar_caixas', {
  t: 'O Último Tributo',
  nos: {
    ini: {
      txt: [
        'Quando {voces} dizem "Ilim-Sar" na Caravana Parada, ninguém reage: é só uma etiqueta. Mas quando contam da cidade de pedra amarela entre duas dunas, das panelas no fogão e da palavra nas paredes, Harun deixa cair o copo de chá. Salma o ampara.',
        '— As caixas são do Tributo — diz Harun, olhando as pilhas. — Abrir é crime. Os guardas da caravana não deixam. Não sabem por quê. Eu também não sei. Sei que estou cansado de não saber.'
      ],
      extra: [{ se: { flag: 'l_caravana_parada_nome' }, txt: 'Harun já sabe para onde ia. Lembra desde que {voces} abriram o primeiro frasco, e desde então não sobe mais na caixa de manhã para gritar.' }],
      op: [
        { t: 'Abrir as caixas à noite, com a ajuda de Salma', teste: { per: 'furtividade', cd: 14, quem: 'grupo' }, ok: 'frasco', falha: 'guardas' },
        { t: 'Pedir a Harun, de frente, que mande os guardas se afastarem', teste: { per: 'persuasao', cd: 15 }, ok: 'frasco', falha: 'guardas' },
        { t: 'Comprar uma caixa lacrada de Harun (25 po)', se: { ouro: 25 }, mostrar: 'Falta ouro para a caixa (25 po).', fx: [{ ouro: -25 }], ir: 'frasco' }
      ]
    },
    guardas: {
      txt: 'Os guardas da caravana aparecem entre as tendas, oito velhos de turbante com facas compridas e uma determinação sem motivo. Não falam. Fazem um muro na frente das caixas, como fizeram por vinte anos.',
      op: [
        { t: 'Abrir caminho à força', luta: { inim: [['bandido', 5], ['capitao_bandido', 1]], ok: 'frasco', fuga: 'saida', titulo: 'Os guardas da caravana' } },
        { t: 'Desistir por hoje', ir: 'saida' }
      ]
    },
    frasco: {
      txt: [
        'Na terceira caixa, no fundo, enrolado num pano bordado, há um frasco maior que os outros, de vidro grosso, sem selo de catálogo. A névoa lá dentro não é cinza: é amarela, da cor da pedra da cidade, e se encosta no vidro do lado de quem segura.',
        'Salma o entrega a {ator} com as duas mãos. — Se a cidade tem nome — diz —, a gente também ia para algum lugar.'
      ],
      fx: [{ item: 'l_ilim_sar_frasco' }, { missao: 'l_m_ilim_sar', etapa: 1 }, { xp: 300 }],
      op: [
        { t: 'Partir para Ilim-Sar antes que a raspagem termine', fim: true },
        { t: 'Deixar Salma sentir a névoa antes de partir', fx: [{ flag: 'l_ilim_sar_salma' }], fim: true }
      ]
    },
    saida: {
      txt: 'Os guardas voltam a sentar nas caixas. Harun não sobe para gritar. Os dias de Tessel continuam passando, e a areia, também.',
      op: [
        { t: 'Tentar de novo', ir: 'ini' },
        { t: 'Ir embora e voltar outro dia', fim: true }
      ]
    }
  }
});

C.acao('m2_ilim_sar', { t: 'Abrir o último tributo diante das paredes', cena: 'l_ilim_sar_nome', missao: 'l_m_ilim_sar', ico: 'olho',
  se: { missao: 'l_m_ilim_sar', etapa: 1 } });
C.cena('l_ilim_sar_nome', {
  t: 'O Nome Riscado',
  nos: {
    ini: {
      txt: [
        'Os dez dias quase acabaram. A Guarda Polida chegou de Mil Espelhos com mais raspadores, e metade da cidade já está lisa como um prato. Falta a rua da torre. Tessel está ao pé dela, com a pena na mão e o selo do Arquivo aberto sobre uma pedra.',
        'Quando vê {voces}, e o frasco, ela não diz nada. Só deixa a pena cair na areia, como por acaso, e demora a pegá-la. O capitão da Guarda Polida vira o rosto espelhado na direção de {voces}.'
      ],
      op: [
        { t: 'Abrir o frasco ali mesmo, diante da torre', se: { item: 'l_ilim_sar_frasco' }, mostrar: 'Sem o frasco do último tributo.', ir: 'lida' },
        { t: 'Afastar a Guarda da torre antes', luta: { inim: [['l_medidores_guarda', 2], ['l_ilim_sar_raspador', 3]], ok: 'livre', fuga: 'perdida', titulo: 'A Guarda Polida' } },
        { t: 'Deixar a raspagem terminar', ir: 'perdida' }
      ]
    },
    livre: {
      txt: 'Os guardas caem com a armadura trincada, e nas trincas, por um instante, aparecem ruas cheias de gente, mercado, crianças correndo atrás de uma galinha. Os raspadores fogem pelas dunas. Tessel não fugiu. Está sentada na pedra do selo, com o caderno fechado no colo, esperando.',
      fx: [{ rep: 'memoria', v: -1 }, { xp: 200 }],
      op: [
        { t: 'Abrir o frasco diante da torre', se: { item: 'l_ilim_sar_frasco' }, mostrar: 'Sem o frasco do último tributo.', ir: 'lida' },
        { t: 'Perguntar a Tessel de que lado ela está', ir: 'tessel' },
        { t: 'Ir embora antes que venha mais guarda', ir: 'perdida' }
      ]
    },
    tessel: {
      txt: '— Do lado do índice — diz Tessel. — O índice diz que esta cidade não existe. Se existir, o índice está errado. Eu passei a vida achando que o índice não erra. — Ela olha o frasco. — Abre logo. Eu quero saber se errei.',
      op: [
        { t: 'Abrir o frasco', se: { item: 'l_ilim_sar_frasco' }, mostrar: 'Sem o frasco do último tributo.', ir: 'lida' },
        { t: 'Dizer a ela que nunca vai saber, e ir embora', ir: 'perdida' },
        { t: 'Esperar a noite antes de abrir', ir: 'perdida' }
      ]
    },
    lida: {
      txt: [
        '{ator} destampa o frasco. A névoa amarela sai devagar, sobe pela torre como fumaça de pão e entra nas paredes. E a palavra, em todas as paredes ao mesmo tempo, se deixa ler. É curta, de duas sílabas, como se chama uma filha: Hesma.',
        'Por um instante a cidade inteira lembra que é uma cidade. As panelas parecem mornas. Há um cheiro de tâmara. Depois tudo volta a ser pedra e silêncio, mas a palavra continua legível, e agora todos {voces} a carregam. Tessel escreve o nome no caderno, devagar, com letra de criança, e não arranca a página.'
      ],
      fx: [{ missao: 'l_m_ilim_sar', etapa: 2 }, { xp: 300 }],
      op: [
        { t: 'Levar o nome para os oásis e dizê-lo em voz alta a quem quiser ouvir', ir: 'dito' },
        { t: 'Entregar o nome e o frasco a Tessel, para a sala dezessete do Arquivo', ir: 'arquivo' },
        { t: 'Guardar o nome só para si e derramar a névoa na areia', ir: 'guardado' }
      ]
    },
    dito: {
      txt: [
        'Nos oásis de Sahrim há uma fé de boca, sem templo: nome dito em voz alta não morre. {Voces} dizem Hesma na beira de cada poço, de cada fogueira de caravana, para quem quiser ouvir. Muitos fingem que não ouviram. Alguns repetem. Uma velha no Oásis das Lágrimas paga uma hora inteira só para chorar por uma cidade de que nunca tinha ouvido falar.',
        'Duas semanas depois, os escribas de Mil Espelhos já sabem. Os espelhos das casas onde o nome foi dito ficam escuros por um dia. Ninguém consegue raspar uma boca.'
      ],
      fx: [{ missao: 'l_m_ilim_sar', fim: 'concluida' }, { rep: 'povo', v: 2 }, { rep: 'memoria', v: -2 }, { xp: 400 }, { flag: 'l_ilim_sar_hesma_dita' }, { log: 'O nome de Hesma, a cidade que o índice chamava de Ilim-Sar, anda de boca em boca pelos oásis.' }],
      op: [
        { t: 'Dizer o nome uma última vez, na praça vazia, e partir', fim: true },
        { t: 'Deixar um copo de chá na porta da torre, para quem morava ali', fim: true }
      ]
    },
    arquivo: {
      txt: [
        'Tessel recebe o frasco com as duas mãos enluvadas e o embrulha no pano bordado. — Sala dezessete — diz. — A que não existe. Lá ninguém lê, mas também ninguém raspa. O nome fica guardado. Em ordem. Para sempre. — Paga a {voces} do próprio bolso, com moedas novas, e assina a confirmação errada: "existiu".',
        'Os raspadores voltam no dia seguinte e encontram as paredes já lisas. Ninguém sabe quem as raspou durante a noite.'
      ],
      fx: [{ missao: 'l_m_ilim_sar', fim: 'concluida' }, { tira: 'l_ilim_sar_frasco' }, { ouro: 120 }, { rep: 'memoria', v: 1 }, { xp: 350 }, { flag: 'l_ilim_sar_arquivada' }],
      op: [
        { t: 'Perguntar a Tessel se ela vai lembrar do nome', fim: true },
        { t: 'Ir embora sem olhar as paredes lisas', fim: true }
      ]
    },
    guardado: {
      txt: [
        '{Voces} derrama{m} a névoa amarela na areia, e a areia a bebe. A palavra some das paredes, uma por uma, e não é raspagem: é como uma boca que se fecha. Fica só um lugar onde a palavra mora agora, e é a cabeça de quem a carrega.',
        'Tessel assina a confirmação: "nunca existiu". Depois olha para {voces} com uma coisa parecida com inveja. — Isso também é preservação — diz. — A mais antiga.'
      ],
      fx: [{ missao: 'l_m_ilim_sar', fim: 'concluida' }, { tira: 'l_ilim_sar_frasco' }, { dom: 'l_ilim_sar_nome', em: 'escolher' }, { xp: 350 }, { flag: 'l_ilim_sar_guardada' }],
      op: [
        { t: 'Repetir o nome baixinho, a caminho da estrada', fim: true },
        { t: 'Prometer nunca dizer o nome em voz alta', fim: true }
      ]
    },
    perdida: {
      txt: [
        'A Guarda Polida volta à torre. Os raspadores sobem nos andaimes, e a última parede fica lisa antes do pôr do sol. A palavra some como água em areia quente. Tessel assina a confirmação sem tremer a mão: "nunca existiu".',
        'À noite, na praça vazia, ainda dá para ouvir, por um instante, o barulho de uma cidade jantando. Depois, nem isso.'
      ],
      fx: [{ missao: 'l_m_ilim_sar', fim: 'falhou' }, { tira: 'l_ilim_sar_frasco' }, { flag: 'l_ilim_sar_raspada' }],
      op: [
        { t: 'Ir embora pelas dunas', fim: true },
        { t: 'Riscar a palavra que ninguém lê numa pedra, só para riscar', fim: true }
      ]
    }
  }
});

/* ======================================================================
   Tenda das Lembranças Falsas
   ====================================================================== */
C.chegada('m2_tenda_lembrancas', { cena: 'l_tenda_lembrancas', uma: 1 });
C.cena('l_tenda_lembrancas', {
  t: 'O Pátio Azul',
  nos: {
    ini: {
      txt: [
        'A tenda é de listras vermelhas e brancas, armada na beira da estrada entre a capital e o Oásis dos Vazios, com tapetes no chão, almofadas e um bule de chá de lótus sempre quente. Na porta, uma tabuleta: "Lembranças de Família. Sob medida. Pagamento em água ou em moeda."',
        'Lá dentro, a contadora Hala Miragem, de véu cor de areia e voz de quem canta para dormir, segura as mãos de um homem de uns cinquenta anos e conta a ele, devagar, a vida dele: a casa de pátio azul, a mulher que fazia pão de areia, o filho que ganhou um doce de gergelim no dia de bordar o nome. Karim, o Vazio, chora de felicidade. Vem toda semana. Paga em água.',
        'Do lado de fora, uma mulher jovem de turbante de caravana espera de braços cruzados e olhos vermelhos. — É meu pai — diz a {voces}, sem que ninguém pergunte. — Basma Tamareira. Procurei por ele três anos. A casa dele nunca teve pátio azul. Minha mãe morreu de febre na estrada, e ele pagou ao espelho tudo o que tinha para não lembrar dela. Eu vim levá-lo. Ele não me conhece. Ele conhece a história da tenda.'
      ],
      fx: [{ flag: 'l_c_tenda_lembrancas' }],
      op: [
        { t: 'Entrar na tenda e ouvir Hala até o fim', ir: 'hala' },
        { t: 'Ajudar Basma a contar ao pai a vida verdadeira', ir: 'verdade' },
        { t: 'Reparar no que Hala tem nas mãos enquanto conta', teste: { per: 'intuicao', cd: 15 }, ok: 'segredo', falha: 'hala' }
      ]
    },
    hala: {
      txt: [
        'Hala termina a história com o filho dormindo no colo da mãe, no pátio azul, debaixo de uma tamareira. Karim beija as mãos dela e sai sorrindo, e passa por Basma como quem passa por uma árvore.',
        'Hala serve chá a {voces}, e cumprimenta Basma pelo nome: ela sabe quem é a moça. — Eu não minto para ele — diz. — Eu dou a ele uma casa onde morar. A sua casa tem uma mãe morta na estrada. A minha tem pátio azul. Diga você qual ele merece.'
      ],
      op: [
        { t: 'Dizer que a verdade é dele, por pior que seja', ir: 'verdade' },
        { t: 'Pedir a Hala uma história nova, em que Basma seja a filha', teste: { per: 'persuasao', cd: 14 }, ok: 'mistura', falha: 'patio' },
        { t: 'Dizer a Basma que deixe o pai ficar com o pátio azul', ir: 'patio' }
      ]
    },
    verdade: {
      txt: [
        'Basma senta diante do pai, na beira da estrada, e conta: a tenda de caravana, a febre, a mãe enterrada na areia sem nome porque não houve dinheiro para o Escritório, o dia em que ele foi ao espelho e voltou sorrindo. Conta tudo, com a voz firme, sem chorar, do jeito de Sahrim.',
        'Karim escuta com o sorriso parado. — Que história triste — diz, por fim, com educação. — Não é a minha. A minha tem pátio azul. — Basma se levanta devagar, como quem levanta um peso.'
      ],
      op: [
        { t: '[Bardo] Cantar a cantiga que Basma diz que a mãe cantava', se: { classe: 'bardo' }, teste: { per: 'atuacao', cd: 15 }, ok: 'lembra', falha: 'paciencia' },
        { t: 'Dizer a Basma que tente de novo amanhã, e depois de amanhã', ir: 'paciencia' },
        { t: 'Deixar Karim com a história da tenda', ir: 'patio' }
      ]
    },
    segredo: {
      txt: [
        'Enquanto conta, Hala segura entre os dedos um frasco do tamanho de um dedo, sem selo, e de vez em quando o leva ao nariz, como quem cheira uma flor. {ator} entende: as histórias não são inventadas. São lembranças verdadeiras de outras pessoas, compradas sem selo no mercado dos Polidores, de gente que vendeu o passado por um prato de lentilha.',
        'O pátio azul existiu. Era de outra família. Hala percebe o olhar de {ator} e não esconde o frasco. — Alguém vendeu isso com fome — diz, baixinho. — Pelo menos alguém usa.'
      ],
      op: [
        { t: 'Denunciar Hala aos guardas da estrada', ir: 'denuncia' },
        { t: 'Exigir que ela ajude Basma, em troca do silêncio', ir: 'mistura' },
        { t: 'Ficar calado: a casa de pátio azul ao menos tem alguém morando nela', ir: 'patio' }
      ]
    },
    patio: {
      txt: 'Karim vai embora pela estrada, sorrindo, assobiando uma música que não é dele. Basma o segue a uns cem passos, de longe, como fez por três anos. Antes de ir, diz a {voces}: — Se ele só lembra o que ela conta, eu aprendo a contar. — E não se despede.',
      fx: [{ xp: 100 }],
      op: [
        { t: 'Desejar a ela que o espelho escolha o pior ano', fim: true },
        { t: 'Seguir viagem', fim: true }
      ]
    },
    mistura: {
      txt: [
        'Hala pensa um pouco, mexe o chá, e chama Karim de volta. Conta uma história nova, que ninguém pagou: a de uma filha que procurou o pai três anos no deserto, de oásis em oásis, e o achou numa tenda de listras na beira da estrada. Não é verdade inteira. Não é mentira inteira.',
        'Karim olha para Basma como se a visse pela primeira vez. — Que filha boa eu tenho — diz, e segura a mão dela. Basma não chora. É Hala quem vira o rosto.'
      ],
      fx: [{ xp: 200 }, { rep: 'povo', v: 1 }, { trevas: -1, em: 'lider' }, { flag: 'l_tenda_filha' }],
      op: [
        { t: 'Deixar pai e filha sozinhos na estrada', fim: true },
        { t: 'Pagar a Hala pela história que ninguém pagou (3 po)', se: { ouro: 3 }, mostrar: 'Falta ouro (3 po).', fx: [{ ouro: -3 }], fim: true },
        { t: 'Ir embora antes que alguém perceba o nó na garganta', fim: true }
      ]
    },
    lembra: {
      txt: [
        '{ator} canta, baixo, a cantiga de caravana que Basma ensina na hora, palavra por palavra. No meio da segunda volta, Karim para de sorrir. Fica muito quieto. — Amira — diz, de repente. — Ela cantava isso errado. Trocava o camelo pela cabra.',
        'É só isso que volta: um nome e um erro numa canção. Basma se ajoelha na areia e abraça o pai pela cintura, e ele deixa, sem entender por que tem vontade de chorar e sem saber se pode.'
      ],
      fx: [{ xp: 250 }, { rep: 'povo', v: 2 }, { flag: 'l_tenda_karim_lembrou' }],
      op: [
        { t: 'Cantar a cantiga mais uma vez, do jeito errado', fim: true },
        { t: 'Deixar os dois na estrada e partir', fim: true }
      ]
    },
    paciencia: {
      txt: 'Basma fica. Monta a tenda de caravana do lado da de Hala e, todo dia de manhã, diz ao pai o próprio nome, como os filhos das mães Vazias fazem em Sahrim. Ele acha o nome bonito. Amanhã vai achar de novo. Não é pouco.',
      fx: [{ xp: 150 }, { rep: 'povo', v: 1 }, { flag: 'l_tenda_basma_fica' }],
      op: [
        { t: 'Ajudar Basma a armar a tenda antes de ir', fim: true },
        { t: 'Ir embora sem olhar para trás', fim: true }
      ]
    },
    denuncia: {
      txt: [
        'Os guardas da estrada levam Hala com o frasco no bolso. Roubo de lembrança: o Tributo em dobro, dez anos de uma vez. Ela sai do Escritório sem lembrar como se conta uma história, e vai vender água no oásis.',
        'Na semana seguinte, Karim chega à tenda de listras e a encontra vazia. Senta na almofada, serve-se de chá frio e espera, sorrindo, que alguém venha contar a vida dele.'
      ],
      fx: [{ trevas: 1, em: 'lider' }, { rep: 'memoria', v: 1 }, { rep: 'povo', v: -1 }, { ouro: 10 }, { flag: 'l_tenda_denunciada' }],
      op: [
        { t: 'Contar a Karim, você mesmo, a história do pátio azul', fim: true },
        { t: 'Receber a recompensa da denúncia e seguir', fim: true }
      ]
    }
  }
});

/* ======================================================================
   Dunas Cantantes
   ====================================================================== */
C.chegada('m2_dunas_cantantes', { cena: 'l_dunas_cantantes', uma: 1 });
C.cena('l_dunas_cantantes', {
  t: 'A Duna que Canta Nomes',
  nos: {
    ini: {
      txt: [
        'As Dunas Cantantes ficam na borda oeste do deserto, altas como torres, de areia fina cor de mel. Quando o vento passa por cima delas, elas cantam: um som grave e comprido, como um sopro numa jarra, que entra pelo chão e sobe pelos ossos. Os nômades dizem que a areia guarda a voz de quem morreu de sede, e que, prestando atenção, dá para ouvir nomes.',
        'Ao pé da duna maior há um acampamento pequeno: uma tenda, dois camelos magros e um velho, Rafiq das Dunas, deitado com o ouvido encostado na areia. Está ali há três semanas. — Meu irmão Nasim — diz, sem levantar a cabeça. — Saiu com o rebanho no verão da grande seca. A areia canta o nome de todos os que ela guarda. O dele ainda não cantou. Quando cantar, eu sei onde cavar.',
        'No horizonte, uma parede marrom sobe do chão até o céu. Tempestade. Os camelos já se deitaram, de costas para ela. Rafiq não se mexe.'
      ],
      fx: [{ flag: 'l_c_dunas_cantantes' }],
      op: [
        { t: 'Deitar ao lado de Rafiq e escutar a duna antes da tempestade', teste: { per: 'percepcao', cd: 15, quem: 'melhor' }, ok: 'nome', falha: 'tempestade' },
        { t: 'Levar Rafiq à força para o abrigo das pedras', teste: { per: 'atletismo', cd: 13 }, ok: 'abrigo', falha: 'tempestade' },
        { t: 'Deixar o velho com a duna e procurar abrigo', ir: 'tempestade' }
      ]
    },
    nome: {
      txt: [
        'Com o ouvido na areia, {ator} ouve. Primeiro só o sopro. Depois, dentro dele, como alguém falando em outro quarto, nomes: dezenas, devagar, um atrás do outro, alguns cansados de tanto ser ditos. Nasim está entre eles, à esquerda, perto de uma pedra que aparece e some com o vento. E logo depois de Nasim, sem pausa, a duna canta um nome vivo: {lider}.',
        'Rafiq levanta a cabeça e olha para {lider} com pena. — Às vezes ela canta antes — diz. — Para quem vai morrer de sede no ano. Os velhos dizem que, se a pessoa der água à duna, a duna esquece.'
      ],
      op: [
        { t: 'Cavar onde a voz de Nasim soou', ir: 'cavar' },
        { t: 'Derramar a água de um odre na duna, para ela esquecer', se: { item: 'racao' }, mostrar: 'Ninguém tem odre nem ração para dar.', fx: [{ tira: 'racao' }], ir: 'agua' },
        { t: 'Rir da superstição do velho', ir: 'riso' }
      ]
    },
    cavar: {
      txt: [
        'Cavam com as mãos, com as tigelas, com as bainhas das armas, enquanto o vento engrossa. A um braço de fundo aparece um pano de linho, e dentro dele uma manga com um nome bordado em linha escura: Nasim das Dunas. Os ossos estão inteiros, encolhidos, como de quem dormiu com frio.',
        'Rafiq lava os ossos com areia, nunca com água, como manda o costume, e os enrola na própria manta. — Agora ele não precisa mais cantar — diz. E se senta ao lado do irmão, de costas para a tempestade que chega.'
      ],
      fx: [{ xp: 250 }, { rep: 'povo', v: 1 }, { flag: 'l_dunas_nasim' }],
      op: [
        { t: 'Correr para as pedras antes da tempestade', ir: 'tempestade' },
        { t: 'Arrastar Rafiq e os ossos para o abrigo', teste: { per: 'atletismo', cd: 14 }, ok: 'abrigo', falha: 'tempestade' }
      ]
    },
    agua: {
      txt: 'A água desce pela areia e some num instante, com um chiado. A duna muda de nota, mais baixa, mais lenta, como quem engole. O nome de {lider} não volta a ser cantado. Se foi a água, ou se a duna só tinha outra coisa para dizer, ninguém sabe. Rafiq acena, satisfeito, como quem viu uma conta ser paga.',
      fx: [{ xp: 150 }, { flag: 'l_dunas_agua' }],
      op: [
        { t: 'Cavar onde a voz de Nasim soou', ir: 'cavar' },
        { t: 'Correr para as pedras antes da tempestade', ir: 'tempestade' }
      ]
    },
    riso: {
      txt: 'O riso de {lider} sai mais alto do que devia no meio do deserto. A duna responde, mais alto também, e canta o nome de {lider} duas vezes, devagar, quase com carinho. Rafiq não ri. Os camelos levantam a cabeça ao mesmo tempo.',
      fx: [{ flag: 'l_dunas_cantou' }],
      op: [
        { t: 'Cavar onde a voz de Nasim soou, depressa', ir: 'cavar' },
        { t: 'Correr para as pedras antes da tempestade', ir: 'tempestade' }
      ]
    },
    tempestade: {
      txt: 'A parede marrom chega de uma vez. O céu some. A areia corta como vidro moído, entra nos olhos, nas orelhas, debaixo das unhas, e o canto da duna vira um rugido que não deixa ouvir o próprio grito.',
      op: [
        { t: 'Aguentar abraçado aos camelos', teste: { sv: 'con', cd: 14, quem: 'todos' }, ok: 'depois', falhaFx: [{ dano: '2d6', t: 'cort' }] },
        { t: 'Cavar uma trincheira de pano e areia', teste: { per: 'sobrevivencia', cd: 14, quem: 'melhor' }, ok: 'depois', falha: 'depois', falhaFx: [{ dano: '2d6', t: 'cort', em: 'todos' }] }
      ]
    },
    abrigo: {
      txt: [
        'Rafiq xinga o caminho inteiro, em três línguas, enquanto {voces} o carrega{m} para as pedras. A tempestade passa por cima delas durante a noite, com um barulho de mar. Ao amanhecer, a duna maior está vinte passos mais para o leste, e o lugar onde o velho escutava é agora uma planície lisa.',
        '— Agora ela vai cantar ele em outro lugar — diz Rafiq. Depois de um tempo, enche os odres, levanta os camelos e vai atrás da duna, devagar, sem dizer adeus. Está vivo. Não parece agradecido. Parece com pressa.'
      ],
      fx: [{ xp: 150 }, { rep: 'povo', v: 1 }, { flag: 'l_dunas_rafiq_vivo' }],
      op: [
        { t: 'Dar ao velho um pouco da comida de viagem', se: { item: 'racao' }, mostrar: 'Ninguém tem ração para dar.', fx: [{ tira: 'racao' }, { trevas: -1, em: 'lider' }], fim: true },
        { t: 'Olhar o velho sumir atrás da duna', fim: true },
        { t: 'Seguir viagem para o lado oposto', fim: true }
      ]
    },
    depois: {
      txt: [
        'Quando a tempestade passa, o mundo é outro. A duna andou vinte passos para o leste. Da tenda de Rafiq sobrou só a ponta de um mastro saindo da areia lisa. O velho não está em lugar nenhum.',
        'Quando o vento volta, a duna canta, baixinho, um nome novo, que ninguém precisa encostar o ouvido para ouvir: Rafiq.'
      ],
      fx: [{ xp: 100 }, { flag: 'l_dunas_rafiq' }],
      op: [
        { t: 'Deixar uma tâmara na ponta do mastro', fim: true },
        { t: 'Seguir viagem sem encostar o ouvido em duna nenhuma', fim: true }
      ]
    }
  }
});

/* ======================================================================
   Rumores de Sahrim (segunda leva)
   ====================================================================== */
C.rumor({ reg: 'sahrim', txt: 'Em Mil Espelhos é proibido chorar em público. Mas a leste da capital há um oásis onde se chora com licença, por hora, com recibo e ampulheta. A água da fonte é salgada, e alguém a leva em jarros lacrados para a cidade.', descobre: 'm2_lagrimas' });
C.rumor({ reg: 'sahrim', txt: 'Os escrivães que medem as lembranças do Tributo estudam num colégio ao norte da capital. Praticam em gente acorrentada nas arcadas, com números pintados na testa. Os alunos que passam ganham um espelho de bolso e nunca mais se olham nele.', descobre: 'm2_medidores' });
C.rumor({ reg: ['sahrim', 'terra_magra'], txt: 'No deserto a oeste da capital há uma caravana de trezentos camelos que parou há vinte anos. Todo dia de manhã o chefe sobe numa caixa e grita que amanhã partem. As caixas têm lacre do Tributo, e ninguém abre.', descobre: 'm2_caravana_parada' });
C.rumor({ reg: 'sahrim', txt: 'Os mineiros de Azhar dizem que, a leste das galerias, há uma cidade de pedra amarela que não está em mapa nenhum, com panelas ainda no fogão. Os gnomos do Arquivo juram que ela nunca existiu, e mandaram gente com raspadeiras para provar.', se: { flag: 'l_c_minas_prata' }, descobre: 'm2_ilim_sar' });
C.rumor({ reg: 'sahrim', txt: 'Na estrada do Oásis dos Vazios, uma contadora de histórias vende aos esquecidos um passado feliz, feito sob medida. Os Vazios saem da tenda dela sorrindo e voltam toda semana para ouvir de novo.', descobre: 'm2_tenda_lembrancas' });
C.rumor({ reg: ['sahrim', 'cinzal'], txt: 'Na borda oeste do deserto as dunas cantam quando venta. Os nômades encostam o ouvido na areia para ouvir os nomes dos que morreram de sede. Às vezes, dizem, a duna canta um nome vivo.', descobre: 'm2_dunas_cantantes' });
C.rumor({ reg: 'sahrim', txt: 'Nos oásis repetem um nome que ninguém sabe de onde veio: Hesma. Os escribas proibiram, e agora todo mundo repete mais baixo.', se: { flag: 'l_ilim_sar_hesma_dita' } });
C.rumor({ reg: 'sahrim', txt: 'O Colégio dos Medidores perdeu um sujeito de prática, o número sete. Pregaram o número em todas as estacas de caravana, como se alguém fosse reconhecer um homem por um número.', se: { flag: 'l_medidores_fuga' } });
C.rumor({ reg: 'sahrim', txt: 'Os nômades das Dunas Cantantes falam de um forasteiro que riu quando a duna cantou o nome dele. Contam isso como quem conta uma dívida.', se: { flag: 'l_dunas_cantou' } });
C.rumor({ reg: 'sahrim', txt: 'Na tenda de listras da estrada do oásis, agora há duas contadoras: uma vende passados felizes, a outra ensina um Vazio a lembrar a filha, um pouco por dia.', se: { flag: 'l_tenda_basma_fica' } });
