/* Crônicas de Vaelmor — O MASCATE, parte 2: as cenas (prefixo mc_).
   Quem abre é o módulo (js/mascate.js): na estrada, no acampamento longe de povoado e nas encruzilhadas.
   Antes de abrir, ele marca onde o encontro acontece (mc_aqui_estrada, mc_aqui_fogo, mc_aqui_cruz) e o que o
   mascate vê no grupo (mc_ve_ferida, mc_ve_veneno, mc_ve_morto, mc_ve_fome, mc_ve_mortos, mc_tem_magico,
   mc_tem_escuro...); os parágrafos extras abaixo leem essas marcas. Todo nó tem pelo menos duas saídas, e todo
   encontro tem a de recusar e seguir caminho.

   O arco, um passo por encontro (cada passo espera o nível médio do grupo, para se espalhar pela campanha):
     mc_m1 (nível 1)  o homem da mula manca: as bolsas que não são dele, as plaquinhas de estanho no chapéu
     mc_m2 (nível 1)  do outro lado do fogo: ele pergunta quantos são, e as plaquinhas são "lembrança"
     mc_m3 (nível 3)  ele também andava em grupo; eram cinco, e ele levava o fardel
     mc_m4 (nível 5)  a bolsa nova na mula, de gente que achou que tinha tempo
     mc_m5 (nível 7)  a plaquinha raspada (um E, um L) e a plaquinha em branco, que é do grupo
     mc_de_novo       o encontro de sempre, depois do arco (ou enquanto o grupo não tem o nível do próximo passo)
   Ele insinua e não explica: nunca diz o próprio nome, nunca diz há quanto tempo anda, e nada aqui toca a trama
   principal. Sem criança, sem violência sexual, sem símbolo de fé. */
'use strict';
C.arquivo('mascate');

const MC_RETRATO = [{ pnj: 'mc_fardel' }];

/* onde: uma das três marcas vem sempre do módulo */
const MC_ONDE = [
  { se: { flag: 'mc_aqui_estrada' }, txt: 'Ele espera na beira da estrada, sem pressa nenhuma, como quem já sabia a hora em que o grupo ia passar.' },
  { se: { flag: 'mc_aqui_fogo' }, txt: 'Quando o fogo do acampamento pega, há um homem do outro lado dele. Ninguém o ouviu chegar. A mula está amarrada num galho, de costas para a luz.' },
  { se: { flag: 'mc_aqui_cruz' }, txt: 'Onde as estradas se cruzam, debaixo de um poste sem placa, ele espera no único ponto de onde se vê quem chega por qualquer lado.' }
];
/* o que ele vê: o fardo abre do lado do que falta */
const MC_VE = [
  { se: { flag: 'mc_ve_ferida' }, txt: 'Ele olha primeiro para o sangue de {ator}, depois para os cintos, onde não há frasco nenhum, e abre o fardo do lado certo antes de qualquer pergunta.' },
  { se: { flag: 'mc_ve_veneno' }, txt: 'Ele cheira o ar perto de quem está de boca roxa e tira do fundo do fardo um frasco de barro com rolha de cera, sem pressa, como quem já tinha separado.' },
  { se: { flag: 'mc_ve_morto' }, txt: 'Ele olha para {voces}, conta, e conta de novo, como se faltasse alguém. Depois põe à vista um embrulho de pano pequeno, pesado demais para o tamanho.' },
  { se: { flag: 'mc_ve_fome' }, txt: 'Ele repara nas mochilas murchas e põe em cima de tudo um saco de biscoito duro e carne salgada.' },
  { se: { flag: 'mc_ve_mortos' }, txt: 'Do fardo vem um cheiro de sal e de cera de vela. Nesta terra os mortos não ficam deitados, e ele carrega de acordo.' },
  { se: { flag: 'mc_tem_magico' }, txt: 'Embrulhada em couro, à parte do resto, há uma peça que não é de mascate nenhum. Ele não a mostra. Deixa que vejam.' },
  { se: { flag: 'mc_tem_escuro' }, txt: 'Por uma das coisas do fardo ele não diz preço em ouro. Diz que aceita outra forma de pagamento, e não diz qual.' },
  { se: { flag: 'mc_traz_plaquinha' }, txt: 'A plaquinha de estanho em branco, no bolso de quem a levou, esfriou um pouco antes de ele aparecer.' },
  { se: { flag: 'mc_lembra_afronta' }, txt: 'Ele não fala da última vez. A mão de quem tentou tomar o fardo ainda formiga quando ele está perto.' }
];
const MC_FARDO = { t: 'Ver o que ele carrega', loja: 'mc_fardo' };
/* tomar o fardo à força: ele some, e demora três vezes mais para voltar (mc_afrontado, lido pelo módulo) */
const MC_FORCA = {
  txt: ['{ator} estende a mão para a correia da mula. O couro está frio como ferro em noite de geada, e a mão perde a força. Quando {ator} levanta os olhos, não há mais ninguém ali: nem homem, nem mula, nem marca de casco no chão.', 'Fica só um cheiro de cravo e de cinza fria.'],
  fx: [{ flag: 'mc_afrontado' }],
  op: [{ t: 'Cuspir no chão e seguir', fim: true }, { t: 'Seguir calado, com a mão ainda dormente', fim: true }]
};

/* ---------- 1. O homem da mula manca ---------- */
C.cena('mc_m1', {
  t: 'O homem da mula manca', retratos: MC_RETRATO,
  nos: {
    ini: {
      txt: 'Há alguém à frente de {voces}, parado como um marco: um homem velho, alto e magro, de capuz de lona encerada e um chapéu de feltro por cima do capuz. Anda com ele uma mula que manca da pata de trás.',
      extra: [...MC_ONDE, ...MC_VE,
        { txt: 'A mula carrega mais bolsas do que um homem precisa: uma mochila de soldado, um bornal de fibra de casca, um saco de rede de pescador, uma bolsinha de contas de vidro. Nenhuma combina com a outra, e nenhuma parece dele. Na aba do chapéu há dezenas de plaquinhas de estanho costuradas, que batem umas nas outras quando ele mexe a cabeça, como dentes.' },
        { txt: '— Vai faltar — diz ele, e não diz o quê.' }],
      op: [
        MC_FARDO,
        { t: 'Perguntar quem ele é', ir: 'quem' },
        { t: 'Perguntar como ele sabe do que {voces} precisa{m}', ir: 'como' },
        { t: 'Tomar o fardo dele à força', fx: [{ trevas: 1, em: 'escolher' }], ir: 'forca' },
        { t: 'Recusar com a cabeça e seguir caminho', fim: true }
      ]
    },
    quem: {
      txt: ['— Fardel — diz ele. — É o que eu carrego, e é como me chamam na estrada. O outro nome ficou com quem sabia dizer.', 'Ele não pergunta o nome de ninguém. Parece já ter nomes demais para guardar.'],
      fx: [{ flag: 'mc_nome_fardel' }],
      op: [MC_FARDO, { t: 'Dizer o próprio nome mesmo assim', fx: [{ flag: 'mc_deu_nome' }], ir: 'nome' }, { t: 'Seguir caminho', fim: true }]
    },
    nome: {
      txt: 'Ele escuta o nome como quem escuta um preço, e repete baixinho, uma vez. Uma das plaquinhas do chapéu balança sem vento nenhum.',
      op: [MC_FARDO, { t: 'Seguir caminho com um arrepio na nuca', fim: true }, { t: 'Seguir caminho sem olhar para trás', fim: true }]
    },
    como: {
      txt: ['— Eu olho a bolsa antes de olhar a cara — diz ele. — A cara mente. A bolsa, não.', 'Ele aponta, sem tocar, para o cinto de quem está mais perto, e acerta o que falta nele.'],
      op: [MC_FARDO, { t: 'Perguntar quem ele é', ir: 'quem' }, { t: 'Seguir caminho', fim: true }]
    },
    forca: MC_FORCA
  }
});

/* ---------- 2. Do outro lado do fogo ---------- */
C.cena('mc_m2', {
  t: 'Do outro lado do fogo', retratos: MC_RETRATO,
  nos: {
    ini: {
      txt: 'É ele outra vez: o chapéu de feltro por cima do capuz, as plaquinhas de estanho na aba, a mula que manca da pata de trás.',
      extra: [
        { se: { semFlag: 'mc_nome_fardel' }, txt: 'Desta vez ele diz o nome antes que alguém pergunte: Fardel. Diz como quem diz o que carrega.' },
        { se: { flag: 'mc_aqui_fogo' }, txt: 'Ele se senta do outro lado do fogo sem pedir licença e estende as mãos para o calor. As mãos são limpas demais para quem vive na estrada. Não come o que lhe oferecem, nem recusa: deixa a tigela no chão até esfriar.' },
        { se: { flag: 'mc_aqui_estrada' }, txt: 'Ele caminha ao lado do grupo por um trecho, no mesmo passo, e para quando o grupo para, como se já fizesse parte dele.' },
        { se: { flag: 'mc_aqui_cruz' }, txt: 'Ele espera onde as estradas se cruzam, sentado na mureta de um poço seco, como quem sabia por qual delas o grupo viria.' },
        ...MC_VE,
        { txt: 'Ele passa o dedo pelas plaquinhas do chapéu, uma por uma, como quem reza ou conta dinheiro. — Quantos são? — pergunta. Dá para ver que ele sabe. Quer ouvir dito.' }],
      op: [
        { t: 'Dizer quantos são, em voz alta', fx: [{ flag: 'mc_nome_fardel' }, { flag: 'mc_contou' }], ir: 'conta' },
        { t: 'Mentir e dizer que são mais', fx: [{ flag: 'mc_nome_fardel' }, { flag: 'mc_mentiu' }], ir: 'mentira' },
        { t: 'Não responder e pedir para ver o fardo', fx: [{ flag: 'mc_nome_fardel' }], loja: 'mc_fardo' },
        { t: 'Mandá-lo seguir o caminho dele', fx: [{ flag: 'mc_nome_fardel' }], ir: 'embora' }
      ]
    },
    conta: {
      txt: ['Ele repete o número, devagar, e acena como quem fecha uma conta. — É um bom número. Já vi menos chegar mais longe, e mais não chegar.', 'Uma das plaquinhas do chapéu é nova, ainda sem risco nenhum.'],
      op: [MC_FARDO, { t: 'Perguntar para que servem as plaquinhas', ir: 'plaquinhas' }, { t: 'Deixar o silêncio voltar', fim: true }]
    },
    mentira: {
      txt: 'Ele sorri pela primeira vez, sem mostrar os dentes. — Então falta mais do que estou vendo. — E não baixa o preço de nada.',
      op: [MC_FARDO, { t: 'Perguntar para que servem as plaquinhas', ir: 'plaquinhas' }, { t: 'Encerrar a conversa', fim: true }]
    },
    plaquinhas: {
      txt: ['— Lembrança — diz ele. — De gente que andou comigo um pedaço.', 'Ele não diz mais nada. As plaquinhas batem umas nas outras, e o som lembra dentes.'],
      op: [MC_FARDO, { t: 'Perguntar que pedaço', ir: 'pedaco' }, { t: 'Não perguntar mais nada', fim: true }]
    },
    pedaco: {
      txt: '— Até onde deu — responde ele, e se levanta para ajeitar a carga da mula, que é o jeito dele de dizer que a conversa acabou.',
      op: [{ t: 'Ver o fardo antes que ele vá', loja: 'mc_fardo' }, { t: 'Deixá-lo ir', fim: true }]
    },
    embora: {
      txt: ['Ele se levanta sem ofensa, puxa a mula e some no escuro. Não leva luz nenhuma, e não tropeça.', 'Por um bom tempo, ninguém consegue ficar de costas para o lado por onde ele foi.'],
      op: [{ t: 'Esquecer e seguir', fim: true }, { t: 'Chamá-lo de volta antes que suma', ir: 'volta' }]
    },
    volta: {
      txt: 'Ele volta como se não tivesse ido. O fardo já está aberto no chão.',
      op: [MC_FARDO, { t: 'Mudar de ideia e mandá-lo seguir', fim: true }]
    }
  }
});

/* ---------- 3. O que levava o fardel ---------- */
C.cena('mc_m3', {
  t: 'O que levava o fardel', retratos: MC_RETRATO,
  nos: {
    ini: {
      txt: 'Fardel está à espera de novo, com a mula manca, como se a estrada tivesse um nó e ele morasse nele.',
      extra: [
        { se: { flag: 'mc_aqui_cruz' }, txt: 'É uma encruzilhada, e ele escolheu o lugar de onde se vê quem chega por qualquer lado. A mula dorme em pé, virada para o caminho por onde o grupo apareceu.' },
        { se: { flag: 'mc_aqui_fogo' }, txt: 'Ele já tinha um fogo aceso quando o grupo parou, pequeno, do tamanho certo para mais gente do que ele.' },
        { se: { flag: 'mc_aqui_estrada' }, txt: 'Está sentado na beira da estrada, costurando com linha preta a alça de uma das bolsas da mula.' },
        ...MC_VE,
        { txt: 'Desta vez é ele que fala primeiro. — Eu também andava em grupo. — Olha para {voces} como quem compara. — Éramos cinco. Eu era o que levava o fardel.' }],
      op: [
        { t: 'Perguntar o que aconteceu com os outros quatro', fx: [{ flag: 'mc_sabe_grupo' }], ir: 'outros' },
        { t: 'Perguntar por que ele vende para quem está na estrada', ir: 'porque' },
        MC_FARDO,
        { t: 'Dizer que ninguém aqui quer ouvir história de morto', ir: 'recusa' }
      ]
    },
    outros: {
      txt: ['— A estrada não mata de uma vez — diz ele. — Mata um por um. E sempre sobra alguém para carregar as bolsas.', 'Ele ajeita o chapéu, e as plaquinhas fazem o barulho de dentes. Não diz quanto tempo faz. Pela lona do capuz, gasta até a trama, faz muito.'],
      op: [{ t: 'Perguntar quanto tempo faz', ir: 'tempo' }, MC_FARDO, { t: 'Ficar em silêncio com ele um pouco', fim: true }]
    },
    tempo: {
      txt: '— Desde antes de esta estrada ter nome — diz ele, e não ri.',
      op: [MC_FARDO, { t: 'Seguir caminho, mais depressa do que precisava', fim: true }]
    },
    porque: {
      txt: ['— Para que {voces} dure{m} mais do que nós — diz ele. — E porque alguém tem de vender. Ouro em bolso de morto não compra nada.', 'Não fica claro se é bondade ou comércio. Talvez nem ele saiba mais.'],
      op: [MC_FARDO, { t: 'Perguntar o que aconteceu com os outros quatro', fx: [{ flag: 'mc_sabe_grupo' }], ir: 'outros' }, { t: 'Agradecer e seguir', fim: true }]
    },
    recusa: {
      txt: '— Ninguém quer, no começo — diz ele, sem mágoa, e abre o fardo assim mesmo.',
      op: [MC_FARDO, { t: 'Seguir caminho', fim: true }]
    }
  }
});

/* ---------- 4. A bolsa nova ---------- */
C.cena('mc_m4', {
  t: 'A bolsa nova', retratos: MC_RETRATO,
  nos: {
    ini: {
      txt: 'A mula manca está carregada de novo, e há uma bolsa que não estava ali da última vez: de couro bom, ainda escura de chuva, com um nome bordado à mão na aba. É um nome que ninguém do grupo conhece.',
      extra: [...MC_ONDE, ...MC_VE,
        { txt: 'Fardel percebe para onde foram os olhos. — Eles também acharam que tinham tempo — diz, e é só.' }],
      op: [
        { t: 'Perguntar quem eram', ir: 'quem' },
        { t: 'Pedir para enterrar a bolsa na beira do caminho', fx: [{ flag: 'mc_enterrou' }], ir: 'enterrar' },
        { t: 'Abrir a bolsa para ver o que havia dentro', fx: [{ flag: 'mc_abriu_bolsa' }], ir: 'abrir' },
        MC_FARDO,
        { t: 'Seguir caminho sem perguntar nada', fim: true }
      ]
    },
    quem: {
      txt: ['— Quatro — diz ele. — Uma cantava. Outro sabia o nome de todas as estrelas, e errava todos.', 'As plaquinhas do chapéu ficam quietas, como se escutassem.'],
      op: [{ t: 'Pedir para enterrar a bolsa', fx: [{ flag: 'mc_enterrou' }], ir: 'enterrar' }, MC_FARDO, { t: 'Seguir caminho', fim: true }]
    },
    enterrar: {
      txt: ['Fardel olha um tempo para {voces}, depois desamarra a bolsa da mula e a entrega sem dizer nada. Pesa como se estivesse cheia, e não está.', 'O buraco é raso, na beira do caminho. Ele não ajuda a cavar, mas tira o chapéu enquanto a terra cobre o couro. Debaixo, o cabelo é branco e curto, e a testa tem a marca funda de quem usou o mesmo chapéu a vida inteira.'],
      op: [MC_FARDO, { t: 'Dizer uma palavra pelos donos da bolsa', fim: true }, { t: 'Seguir em silêncio', fim: true }]
    },
    abrir: {
      txt: 'Ele deixa, sem interesse. Dentro há uma carta dobrada que nunca foi mandada, uma pedra lisa de rio e uma colher de pau gasta de um lado só. Nada que valha uma moeda. O que valia, ele já vendeu.',
      op: [{ t: 'Guardar tudo de volta e pedir para enterrar a bolsa', fx: [{ flag: 'mc_enterrou' }], ir: 'enterrar' }, MC_FARDO, { t: 'Devolver a bolsa e seguir', fim: true }]
    }
  }
});

/* ---------- 5. A plaquinha em branco ---------- */
C.cena('mc_m5', {
  t: 'A plaquinha em branco', retratos: MC_RETRATO,
  nos: {
    ini: {
      txt: 'Fardel tira o chapéu e o põe no colo, de aba para cima, para que as plaquinhas de estanho fiquem à vista. São dezenas. Cada uma tem um risco fundo, ou dois, ou cinco, feitos com a ponta de uma faca.',
      extra: [...MC_ONDE, ...MC_VE,
        { txt: 'Ele aponta duas. Uma foi riscada de lado a lado, raspada até quase furar, e ainda se lê o começo do que era: um E, um L, e mais nada. A outra está limpa.' },
        { txt: '— Esta é de {voces} — diz ele, da limpa. — Para quando chegar a hora.' }],
      op: [
        { t: 'Perguntar de quem era a plaquinha raspada', ir: 'raspada' },
        { t: 'Pedir que ele jogue fora a plaquinha em branco', ir: 'jogar' },
        { t: 'Tomar a plaquinha em branco', fx: [{ item: 'mc_plaquinha', em: 'escolher' }, { flag: 'mc_tomou_plaquinha' }], ir: 'tomar' },
        MC_FARDO,
        { t: 'Levantar e seguir', fim: true }
      ]
    },
    raspada: {
      txt: ['Ele demora para responder. — De alguém que levava o fardel — diz, por fim. — Antes de mim.', 'O olho bom dele não pisca enquanto fala. O outro, o leitoso, parece olhar para muito longe, para trás.'],
      op: [{ t: 'Perguntar o nome dele, o de verdade', ir: 'nome' }, MC_FARDO, { t: 'Não perguntar mais', fim: true }]
    },
    nome: {
      txt: ['— Já disse. — Ele põe o chapéu de volta. — Fardel é o que eu carrego. O resto ficou na plaquinha.', 'Não fica claro de qual plaquinha ele fala.'],
      op: [MC_FARDO, { t: 'Seguir caminho', fim: true }]
    },
    jogar: {
      txt: '— No dia em que ninguém aqui precisar mais de mim — diz ele, e põe o chapéu de volta na cabeça.',
      op: [MC_FARDO, { t: 'Seguir caminho', fim: true }]
    },
    tomar: {
      txt: ['Ele não impede. A plaquinha é fria, e mais pesada do que um pedaço de estanho tem o direito de ser.', '— Tanto faz quem carrega — diz ele. — Eu sei onde ela está.'],
      op: [MC_FARDO, { t: 'Guardar a plaquinha e seguir', fim: true }, { t: 'Seguir caminho, com a plaquinha pesando no bolso', fim: true }]
    }
  }
});

/* ---------- O encontro de sempre ---------- */
C.cena('mc_de_novo', {
  t: 'Fardel, outra vez', retratos: MC_RETRATO,
  nos: {
    ini: {
      txt: 'O homem da mula manca, outra vez, sem aviso: o chapéu de feltro por cima do capuz, as plaquinhas de estanho batendo como dentes.',
      extra: [...MC_ONDE, ...MC_VE,
        { txt: 'Ele não cumprimenta. Abre o fardo do lado certo, e espera.' }],
      op: [
        MC_FARDO,
        { t: 'Perguntar o que ele viu na estrada', ir: 'estrada' },
        { t: 'Perguntar de novo pelo grupo dele', se: { flag: 'mc_sabe_grupo' }, ir: 'grupo' },
        { t: 'Tomar o fardo dele à força', fx: [{ trevas: 1, em: 'escolher' }], ir: 'forca' },
        { t: 'Seguir caminho', fim: true }
      ]
    },
    estrada: {
      txt: '— Bolsa demais — diz ele. — E cada vez mais para o lado para onde o grupo vai.',
      op: [MC_FARDO, { t: 'Agradecer o aviso e seguir', fim: true }, { t: 'Seguir sem agradecer', fim: true }]
    },
    grupo: {
      txt: '— Eram cinco — diz ele, como se fosse a primeira vez que alguém pergunta. — Sobrou quem levava as bolsas.',
      op: [MC_FARDO, { t: 'Seguir caminho', fim: true }]
    },
    forca: MC_FORCA
  }
});
