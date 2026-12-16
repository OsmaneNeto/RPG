'use strict';
C.arquivo('historia');

/* Crônicas de Vaelmor: trama principal, parte 2.
   Vau-das-Lápides depois da Noite do Dobre, Ato I (conversas, pistas, reuniões) e rumores. */

/* O grupo já enfrentou um Aspecto ou mudou o destino de um Imperador. */
const H2_ENFRENTOU = { ou: [{ aspectosResolvidos: 1 }, { nao: { imp: 'ferro', v: 'reina' } }, { nao: { imp: 'vida', v: 'reina' } }, { nao: { imp: 'memoria', v: 'reina' } }, { nao: { imp: 'veu', v: 'reina' } }] };
/* Ilvane está na abadia, livre e viva. */
const H2_ILVANE = { semFlag: 'h_ilvane_fora' };

/* =====================================================================
   VAU-DAS-LÁPIDES DEPOIS DA NOITE
   ===================================================================== */
C.acao('vau_lapides', { t: 'Ajudar a enterrar os mortos da Noite do Dobre', cena: 'h_vau_enterro', se: { flag: 'prologo_fim' }, uma: true, ico: 'caveira' });

C.cena('h_vau_enterro', {
  t: 'De Bruços, com Pregos',
  nos: {
    ini: {
      txt: [
        'Catorze covas abertas em fila no Campo dos Sem-Lápide. Os coveiros enterram como sempre se enterrou em Brumafunda: de bruços, para o morto cavar para baixo se acordar, e com dois pregos de ferro atravessando os tornozelos.',
        'Na última cova, uma viúva chamada Dália segura o braço do coveiro. "O Hilário não", ela diz. "Ele tinha pavor de prego. Chorava para tirar farpa. Não vou deixar furarem ele."',
        'O coveiro olha para vocês, como se vocês fossem autoridade. "Se não pregar, ele levanta. Pode ser semana que vem, pode ser daqui a um ano. E quando levantar, vai bater na porta dela primeiro."'
      ],
      op: [
        { t: 'Segurar a viúva enquanto o coveiro prega', ir: 'pregado' },
        { t: 'Deixar Dália enterrar o marido do jeito dela', ir: 'solto' },
        { t: 'Mandar chamar alguém da Abadia da Morte Una', ir: 'abadia' }
      ]
    },
    pregado: {
      txt: ['Dália grita até perder a voz. O coveiro trabalha depressa, com respeito, e ainda assim cada martelada soa como um tapa. No fim, ela para de lutar e fica olhando a terra cair sobre as costas do marido.', '"Obrigada", diz o coveiro a vocês, baixinho. Dália não diz nada. Nunca mais vai dizer nada a vocês.'],
      fx: [{ rep: 'povo', v: 1 }, { flag: 'h_dalia_odeia' }],
      op: [
        { t: 'Ajudar a fechar a cova', fx: [{ xp: 25 }], fim: true },
        { t: 'Ir embora antes que ela olhe para vocês', fim: true }
      ]
    },
    solto: {
      txt: ['O coveiro cospe no chão e entrega a pá. Dália enterra Hilário de costas, como nos contos antigos, com as mãos cruzadas sobre o peito e uma flor de brejo entre os dedos. Ela chora e agradece, e beija as mãos de {lider}.', 'O coveiro anota alguma coisa num caderninho sujo. "Cova catorze, sem prego", murmura. "Pra quando for preciso."'],
      fx: [{ rep: 'povo', v: -1 }, { flag: 'h_hilario_solto' }],
      op: [
        { t: 'Aceitar o agradecimento', fx: [{ xp: 25 }], fim: true },
        { t: 'Avisar a viúva para trancar a porta à noite', fim: true }
      ]
    },
    abadia: {
      txt: ['Quem vem é uma noviça magra, de hábito cinzento grande demais, com as mangas dobradas. Irmã Nádia, dezessete anos. Ela se ajoelha na lama ao lado da cova, segura a mão morta de Hilário e começa a dizer uma lista de nomes, um por um, devagar. São dez. {Voces} não conhece{m} nenhum.', 'No décimo nome, alguma coisa acontece. Não é luz nem som. É como uma porta fechando muito longe. O rosto de Hilário muda, fica mais morto do que estava.', '"Esse foi inteiro", diz Nádia, levantando-se com os joelhos sujos. "Não precisa de prego." Ela parece surpresa. "Quase nunca dá certo comigo."'],
      fx: [{ soma: 'h_saber', v: 1 }, { flag: 'h_viu_morte_inteira' }, { rep: 'igreja', v: 1 }],
      op: [
        { t: 'Perguntar a Nádia que nomes eram aqueles', ir: 'nomes' },
        { t: 'Agradecer e deixar a viúva com o marido', fx: [{ xp: 25 }], fim: true }
      ]
    },
    nomes: {
      txt: ['Nádia fica vermelha. "A irmã Ilvane diz que não é para contar para quem não é da casa", murmura. "Que saber essas coisas já queimou muita gente em Durnhal." Ela olha para os lados. "Eu só sei que são dez. E que antes era um."'],
      fx: [{ soma: 'h_saber', v: 1 }],
      op: [
        { t: 'Não insistir', fx: [{ xp: 25 }], fim: true },
        { t: 'Prometer que vão perguntar à própria Ilvane', fx: [{ xp: 25 }], fim: true }
      ]
    }
  }
});

C.acao('vau_lapides', { t: 'Jantar e dormir no Caixão Sorridente', cena: 'h_vau_caixao', se: [{ flag: 'prologo_fim' }, { flag: 'h_salvou_marta' }], ico: 'fala' });

C.cena('h_vau_caixao', {
  t: 'O Caixão Sorridente',
  nos: {
    ini: {
      txt: [
        'Marta recebe vocês com o mesmo grito de sempre: "Botas na porta!" Depois traz a sopa de cevada, pão escuro e uma jarra de cerveja choca, e não aceita uma moeda. "Quem me tirou do porão come de graça até eu morrer. E depois eu volto e sirvo de novo."',
        'O marido dela, Joaquim, conserta as tábuas do porão com tábuas de caixão. Na lareira, alguém prega tornozelo de defunto entre um gole e outro.'
      ],
      op: [
        { t: 'Dormir no quarto dos fundos', descanso: 'longo' },
        { t: 'Perguntar a Marta o que se fala na estrada', ir: 'fofoca' },
        { t: 'Agradecer e seguir viagem', fim: true }
      ]
    },
    fofoca: {
      txt: ['Marta se apoia no balcão, contente de ter público.'],
      extra: [
        { se: { semFlag: 'ato2' }, txt: '"O Corvin anda sumindo à noite. Vai para o lado do Campo, com a lanterna apagada. Diz que é para espantar a Ordem. O Joaquim acha que ele tem namorada no Charco."' },
        { se: { flag: 'h_ilvane_presa' }, txt: '"A irmã Ilvane está numa gaiola na Forca Alta, esperando sexta-feira. Toda a vila sabe. Ninguém faz nada. Eu também não faço, que eu sou covarde e tenho porão."' },
        { se: { semFlag: 'h_mara_conheceu' }, txt: '"Se quiserem atravessar o mar, procurem a Mara Cordasal, no Porto dos Ossos. Ela leva qualquer coisa para qualquer lugar. Gente, inclusive. Principalmente gente pequena."' },
        { se: { flag: 'ato2' }, txt: '"Disseram que foi o Corvin. Que era ele o tempo todo." Marta enxuga um copo que já está seco. "Ele jantava aqui todo domingo. Pagava sempre. Quem paga sempre tem alguma coisa para esconder, minha mãe dizia."' },
        { se: { flag: 'ato3' }, txt: '"Falam de uma cratera no meio do mundo. Que dá para ver o brilho de lá à noite, do alto do moinho. Eu não subo naquele moinho nem morta."' }
      ],
      op: [
        { t: 'Dormir no quarto dos fundos', descanso: 'longo' },
        { t: 'Agradecer e seguir viagem', fim: true }
      ]
    }
  }
});

C.acao('cemiterio_velho', { t: 'Voltar à câmara do sino falso', cena: 'h_capela_volta', se: { flag: 'prologo_fim' }, uma: true, ico: 'olho' });

C.cena('h_capela_volta', {
  t: 'O Sino Rachado',
  nos: {
    ini: {
      txt: [
        'De dia, as catacumbas são só frias. A câmara do sino ainda cheira a sebo. O sino falso está rachado de cima a baixo, pendurado torto na viga, e alguém já levou os corpos.',
        'Na borda do bronze, perto da boca, há uma inscrição que vocês não viram naquela noite: letras pequenas, cuidadosas, de outra mão que não a dos cultistas.'
      ],
      extra: [{ se: { flag: 'h_salvou_bertel' }, txt: 'Bertel veio junto, de lampião na mão, mancando. "Vinte anos coveiro aqui e nunca soube que tinha isso embaixo", resmunga. "Mas o Corvin vinha muito para cá. Rezar pelos indigentes, dizia. Homem bom."' }],
      op: [
        { t: 'Ler a inscrição na borda do sino', teste: { per: 'religiao', cd: 13 }, ok: 'inscricao', falha: 'inscricao_falha' },
        { t: 'Procurar rastros no chão da câmara', teste: { per: 'investigacao', cd: 13 }, ok: 'rastros', falha: 'rastros_falha' },
        { t: 'Ir embora daquele buraco', fim: true }
      ]
    },
    inscricao: {
      txt: ['A inscrição é uma oração, e {ator} a reconhece pelo estilo das rezas proibidas: "Fundido pelas irmãs da Morte Una, para estudar a voz que pode juntar o que foi partido. Que nunca seja tocado com raiva."', 'Então o sino não é da Ordem. É da fé de Ilvane. Alguém da Ordem sabia onde ele estava enterrado, e sabia que o badalo era especial.'],
      fx: [{ soma: 'h_saber', v: 1 }, { flag: 'h_sino_das_irmas' }],
      op: [
        { t: 'Procurar rastros no chão da câmara', teste: { per: 'investigacao', cd: 13 }, ok: 'rastros', falha: 'rastros_falha' },
        { t: 'Guardar a descoberta e sair', fim: true },
        { t: 'Raspar a inscrição para ninguém mais ler', fx: [{ rep: 'igreja', v: -1 }], fim: true }
      ]
    },
    inscricao_falha: {
      txt: ['As letras são pequenas demais e a língua é velha demais. Uma palavra se repete: "partido". Ou "partida". Pode ser qualquer coisa.'],
      op: [
        { t: 'Procurar rastros no chão da câmara', teste: { per: 'investigacao', cd: 13 }, ok: 'rastros', falha: 'rastros_falha' },
        { t: 'Desistir e sair', fim: true }
      ]
    },
    rastros: {
      txt: ['Entre as pegadas de botas de cultista, que vão e vêm por todo canto, há outras. Um par só, mais leve, de sola remendada. Vai direto ao sino, para, e volta. E onde parou, no chão, um pó branco e fino que não é cal.', '{ator} esfrega entre os dedos. É farinha.'],
      extra: [{ se: { flag: 'h_ouviu_farinha' }, txt: 'Voz mansa, cheiro de farinha. O rapaz amarrado tinha dito exatamente isso.' }],
      fx: [{ soma: 'h_suspeita', v: 1 }, { flag: 'h_viu_farinha' }],
      op: [
        { t: 'Ler a inscrição na borda do sino', se: { semFlag: 'h_sino_das_irmas' }, teste: { per: 'religiao', cd: 13 }, ok: 'inscricao', falha: 'inscricao_falha' },
        { t: 'Guardar um pouco da farinha num lenço e sair', fim: true },
        { t: 'Sair pensando em quem da vila tem moinho', fim: true }
      ]
    },
    rastros_falha: {
      txt: ['O chão está pisoteado demais. Cultistas, coveiros, vocês mesmos. Não dá para tirar nada dali.'],
      op: [
        { t: 'Ler a inscrição na borda do sino', se: { semFlag: 'h_sino_das_irmas' }, teste: { per: 'religiao', cd: 13 }, ok: 'inscricao', falha: 'inscricao_falha' },
        { t: 'Sair', fim: true },
        { t: 'Bater no sino rachado com o punho, só para ouvir', fx: [{ dano: '1', t: 'cont', em: 'ator' }], fim: true }
      ]
    }
  }
});

/* =====================================================================
   ATO I: AS CONVERSAS NA ABADIA E NO MOINHO
   Antes da revelação (h_revelado), Ilvane e Corvin só insinuam.
   ===================================================================== */
const H2_OP_ILVANE = [
  { t: 'Perguntar por que os mortos não ficam enterrados', ir: 'mortos' },
  { t: 'Perguntar que fé é essa, da Morte Una', ir: 'fe' },
  { t: 'Examinar os afrescos raspados da capela', se: { semFlag: 'h_afresco' }, teste: { per: 'religiao', cd: 13 }, ok: 'afresco', falha: 'afresco_falha' },
  { t: 'Ajudar Ilvane com um moribundo', se: { semFlag: 'h_ajudou_rito' }, ir: 'rito' },
  { t: 'Perguntar sobre Corvin', ir: 'sobre_corvin' },
  { t: 'Perguntar sobre Teodric Hale', se: { semFlag: 'h_teodric_morto' }, ir: 'sobre_teodric' },
  { t: 'Perguntar sobre ela mesma', ir: 'ela' },
  { t: 'Perguntar sobre o Corte e a Adaga', se: { flag: 'h_revelado' }, ir: 'corte' },
  { t: 'Perguntar o que a fé dela quer de verdade', se: { flag: 'h_revelado' }, ir: 'una' },
  { t: 'Contar a Ilvane o que vocês desconfiam de Corvin', se: [{ cont: ['h_suspeita', '>=', 2] }, { semFlag: 'h_ilvane_avisada' }], ir: 'aviso' },
  { t: 'Despedir-se', ir: 'adeus' }
];

C.acao('abadia_ilvane', { t: 'Conversar com a Irmã Ilvane', cena: 'h_ilvane_conversa', se: [{ flag: 'prologo_fim' }, H2_ILVANE, { semFlag: 'ato2' }], ico: 'fala' });

C.cena('h_ilvane_conversa', {
  t: 'A Abadia da Morte Una',
  nos: {
    ini: {
      txt: [
        'A Abadia da Morte Una é meia ruína: um claustro de pedra com metade do telhado, uma horta de ervas amargas e uma enfermaria comprida onde os moribundos esperam em catres de palha. Aqui ninguém promete cura. Promete-se outra coisa.',
        'Ilvane está sempre trabalhando. Troca panos, lava corpos, segura mãos. Conversa com vocês sem parar de fazer nada disso.'
      ],
      extra: [
        { se: { flag: 'h_abadia_queimada' }, txt: 'O dormitório queimado ainda cheira a fumaça. As irmãs dormem na enfermaria, no chão, entre os doentes.' },
        { se: { flag: 'h_teo_enganado' }, txt: 'Ilvane anda de capuz até dentro de casa. Oficialmente, ela fugiu para o brejo.' }
      ],
      fx: [{ flag: 'h_conversou' }],
      op: H2_OP_ILVANE
    },
    menu: { txt: 'Ilvane torce um pano ensanguentado na bacia e espera a próxima pergunta.', op: H2_OP_ILVANE },
    mortos: {
      txt: ['"Porque a Morte está doente", diz Ilvane, sem levantar os olhos do curativo. "Ou ferida. Ou com raiva. Depende de quem você pergunta."', '"E você, o que acha?"', '"Eu acho que saber isso já queimou gente melhor do que vocês na Forca Alta." Ela aperta o nó. "Façam outra pergunta."'],
      extra: [{ se: { flag: 'h_revelado' }, txt: 'Ela suspira. "Vocês já sabem a resposta inteira. Eu contei. Só não gosto de repetir."' }],
      fx: [{ soma: 'h_saber', v: 1 }],
      op: [
        { t: 'Observar o que ela esconde', se: { semFlag: 'h_intu_ilvane' }, teste: { per: 'intuicao', cd: 13, quem: 'melhor' }, ok: 'mortos_intu', falha: 'mortos_intu_falha' },
        { t: 'Fazer outra pergunta', ir: 'menu' },
        { t: 'Insistir, sem medo de fogueira', ir: 'mortos_insiste' }
      ]
    },
    mortos_insiste: {
      txt: ['Ilvane ri pela primeira vez, um riso curto e sem graça. "Não é das fogueiras que eu tenho medo por vocês." Ela olha a fileira de catres. "Quando eu souber que vocês aguentam carregar, eu conto. Vão ver o mundo primeiro. Encarem alguma coisa grande lá fora. Depois voltem."'],
      op: [
        { t: 'Aceitar o trato', ir: 'menu' },
        { t: 'Dizer que ela é teimosa como mula', ir: 'menu' }
      ]
    },
    mortos_intu: {
      txt: ['{ator} vê. Não é segredo de seita, nem medo da Lei. É vergonha, a vergonha de quem carrega uma notícia ruim e não sabe como entregar. E pena: pena de vocês, por terem que saber.', 'Seja o que for, é grande. E ela acha que, se contar, vocês vão olhar para o mundo de outro jeito para sempre.'],
      fx: [{ flag: 'h_intu_ilvane' }, { soma: 'h_saber', v: 1 }],
      op: [
        { t: 'Fazer outra pergunta', ir: 'menu' },
        { t: 'Dizer a ela que vocês aguentam', ir: 'mortos_insiste' }
      ]
    },
    mortos_intu_falha: {
      txt: ['Ilvane é uma parede de pedra. Seja o que for que ela sabe, não aparece no rosto.'],
      fx: [{ flag: 'h_intu_ilvane' }],
      op: [
        { t: 'Fazer outra pergunta', ir: 'menu' },
        { t: 'Desistir por hoje', ir: 'adeus' }
      ]
    },
    fe: {
      txt: ['"A Morte Una", ela diz, e o nome soa como uma reza curta. "A gente acredita que a Morte devia ser uma só. Que veio uma só, um dia, e que vai voltar a ser. Os quatro impérios acham isso uma heresia tão grande que queimam quem diz em voz alta."', '"Por quê?"', '"Pergunte a eles." Ela sorri, cansada. "Quem sabe vocês têm mais sorte com Imperadores do que eu."'],
      extra: [{ se: { flag: 'h_viu_dez_maos' }, txt: 'Vocês lembram das dez mãos esculpidas em volta da porta das catacumbas. Uma delas, vazia.' }],
      fx: [{ soma: 'h_saber', v: 1 }],
      op: [
        { t: 'Falar das dez mãos da porta das catacumbas', se: { flag: 'h_viu_dez_maos' }, ir: 'dez_maos' },
        { t: 'Fazer outra pergunta', ir: 'menu' },
        { t: 'Perguntar se ela já falou com algum Imperador', ir: 'fe_imperador' }
      ]
    },
    fe_imperador: {
      txt: ['"Uma vez", diz Ilvane. "Com o rosto de um, pintado numa parede de Ferrumgard, enquanto me levavam para ser marcada a ferro. Fugi antes da marca." Ela abre a gola: uma cicatriz pequena, só a ponta do desenho. "Eles não gostam de quem pergunta."'],
      op: [
        { t: 'Fazer outra pergunta', ir: 'menu' },
        { t: 'Dizer que vocês vão perguntar mesmo assim', ir: 'menu' }
      ]
    },
    dez_maos: {
      txt: ['Ilvane para de trabalhar. É a primeira vez. "Vocês viram aquilo", diz, e não é pergunta. "Espada, neve, faca, tigela, gota, fio, brasa, lágrima, onda. E a décima mão, vazia."', '"O que é a décima?"', '"A décima é o que ninguém lembra." Ela volta ao curativo, com as mãos menos firmes. "Contem as mãos que encontrarem pelo mundo. Vão entender sozinhos. É melhor assim."'],
      fx: [{ soma: 'h_saber', v: 1 }, { flag: 'h_ilvane_dez' }],
      op: [
        { t: 'Fazer outra pergunta', ir: 'menu' },
        { t: 'Repetir a lista em voz baixa, para decorar', ir: 'menu' }
      ]
    },
    afresco: {
      txt: [
        'Na parede da capela, debaixo de uma camada de cal raspada a faca, há um afresco antigo. {ator} limpa com cuidado. Uma mulher de coroa segura uma adaga sobre uma figura deitada, enorme, de manto escuro. A figura está partida em pedaços, e de cada pedaço sai uma forma diferente, como fumaça tomando corpo.',
        'Os rostos foram raspados. Todos. O da mulher de coroa com mais força, até a pedra aparecer.',
        'Ilvane está na porta, olhando. "Foi minha antecessora que cobriu de cal", diz. "Por causa de Ferro. Eu nunca tive coragem de descobrir de novo."'
      ],
      fx: [{ flag: 'h_afresco' }, { soma: 'h_saber', v: 2 }],
      op: [
        { t: 'Perguntar quem é a mulher de coroa', ir: 'afresco_pergunta' },
        { t: 'Cobrir o afresco de novo com um pano', fx: [{ rep: 'igreja', v: 1 }], ir: 'menu' }
      ]
    },
    afresco_pergunta: {
      txt: ['"Uma mãe", diz Ilvane. "Que amava demais." É tudo o que ela diz. Mas a mão dela toca, sem querer, o lugar onde estaria uma adaga na cintura.'],
      extra: [{ se: { flag: 'h_revelado' }, txt: '"Vocês sabem o nome dela", completa Ilvane. "Morwenna. Não precisam que eu diga."' }],
      op: [
        { t: 'Fazer outra pergunta', ir: 'menu' },
        { t: 'Ficar mais um tempo olhando o afresco', ir: 'menu' }
      ]
    },
    afresco_falha: {
      txt: ['Debaixo da cal raspada há uma pintura antiga, mas a umidade comeu quase tudo. Uma coroa, talvez. Um braço erguido. Muitas manchas escuras que podem ser qualquer coisa.'],
      fx: [{ flag: 'h_afresco' }],
      op: [
        { t: 'Fazer outra pergunta', ir: 'menu' },
        { t: 'Desistir do afresco', ir: 'menu' }
      ]
    },
    rito: {
      txt: [
        'O velho no último catre se chama Severino e está morrendo desde o inverno. A febre-negra comeu os pulmões dele, e mesmo assim ele não morre: só apodrece um pouco mais a cada noite. Ilvane senta ao lado, segura a mão dele e pede que vocês segurem a outra.',
        '"Vou dizer os nomes", ela avisa. "Se der certo, vocês vão sentir. Se não der, vamos pregar os tornozelos dele amanhã, e ele vai para a cova sabendo que pode acordar."'
      ],
      op: [
        { t: 'Segurar a mão do velho e rezar junto', teste: { per: 'religiao', cd: 12 }, ok: 'rito_ok', falha: 'rito_falha' },
        { t: 'Segurar a mão do velho e só ficar ali', teste: { per: 'medicina', cd: 13 }, ok: 'rito_ok', falha: 'rito_falha' }
      ]
    },
    rito_ok: {
      txt: ['Ilvane diz dez nomes que {voces} não entende{m}, bem devagar. No décimo, a mão de Severino aperta a de {ator}. Depois fica leve. Não é como desmaiar, nem como dormir. É como uma porta que finalmente fecha, muito longe.', 'Severino morreu. Inteiro. Ilvane fecha os olhos dele e fica um tempo parada, com o rosto molhado. "Uma em três", diz. "Hoje foi a uma."'],
      fx: [{ flag: 'h_ajudou_rito' }, { flag: 'h_viu_morte_inteira' }, { soma: 'h_saber', v: 1 }, { rep: 'igreja', v: 1 }, { xp: 50 }],
      op: [
        { t: 'Perguntar o que acontece com os outros dois', ir: 'rito_outros' },
        { t: 'Ficar em silêncio com ela', ir: 'menu' }
      ]
    },
    rito_falha: {
      txt: ['Ilvane diz dez nomes que {voces} não entende{m}. No décimo, nada. Severino continua respirando com aquele barulho de folha molhada. Ilvane beija a testa dele e se levanta.', '"Amanhã a gente prega", diz, e a voz não falha. Falha depois, no corredor, quando acha que ninguém está ouvindo.'],
      fx: [{ flag: 'h_ajudou_rito' }, { rep: 'igreja', v: 1 }],
      op: [
        { t: 'Ir atrás dela no corredor', ir: 'rito_outros' },
        { t: 'Deixá-la sozinha', ir: 'menu' }
      ]
    },
    rito_outros: {
      txt: ['"Os outros ficam", diz Ilvane. "De bruços, com prego. E às vezes levantam assim mesmo, com os tornozelos rasgados, e andam até a beira do brejo e ficam lá. Esperando alguém que saiba o nome certo." Ela enxuga o rosto com a manga. "Ninguém sabe."'],
      op: [
        { t: 'Fazer outra pergunta', ir: 'menu' },
        { t: 'Deixar Ilvane com os doentes', ir: 'adeus' }
      ]
    },
    sobre_corvin: {
      txt: ['"Corvin chegou há oito anos, molhado de mar, com um sino de mão e nenhuma mala", conta Ilvane. "Enterrou um caixão vazio aqui no nosso cemitério: a filha dele, que o mar levou. Depois subiu no moinho velho e ficou. Conserta telhado de graça, ensina menino a ler, traz sopa para os meus doentes."', 'Ela para. "É o homem mais gentil que eu conheço. Às vezes acho que é gentil do jeito que é gentil um homem que já se despediu de tudo."'],
      op: [
        { t: 'Perguntar de onde ele veio', ir: 'corvin_origem' },
        { t: 'Fazer outra pergunta', ir: 'menu' }
      ]
    },
    corvin_origem: {
      txt: ['"De uma ilha das Marés Cinzentas. Ele nunca diz qual." Ilvane franze a testa. "Uma vez, com febre, ele falou de um farol que não acende. Depois negou."'],
      fx: [{ flag: 'h_ouviu_farol' }],
      op: [
        { t: 'Fazer outra pergunta', ir: 'menu' },
        { t: 'Guardar o detalhe do farol', ir: 'menu' }
      ]
    },
    sobre_teodric: {
      txt: ['"Teodric Hale queimou três casas da minha fé em Durnhal", diz Ilvane. "Em nenhuma delas mentiu para ninguém. Chegou, disse o que ia fazer, tirou os doentes para fora, e queimou." Ela pensa. "Eu tenho mais medo de homem honesto do que de mentiroso. O mentiroso pode mudar de ideia."'],
      extra: [
        { se: { flag: 'h_teo_acordo' }, txt: '"Um ano e um dia", ela completa. "Ele vai cumprir. Nos dois sentidos."' },
        { se: { flag: 'h_teodric_aliado' }, txt: '"E agora ele anda com vocês." Ela balança a cabeça. "O mundo muda até para homens como ele. Isso me dá medo e esperança na mesma medida."' }
      ],
      op: [
        { t: 'Fazer outra pergunta', ir: 'menu' },
        { t: 'Dizer que ele parece um bom homem servindo uma coisa ruim', ir: 'menu' }
      ]
    },
    ela: {
      txt: ['"Nasci na Clareira do Dízimo, em Aelvarin", diz Ilvane. "Aos nove anos, os sacerdotes da Seiva colheram dez anos de mim, como colhem de todas as crianças da aldeia. Acordei com o cabelo assim." Ela toca a trança branca. "Minha mãe pagou trinta anos para que não colhessem do meu irmão. Morreu velha, aos vinte e oito."', '"Fugi naquela primavera. As irmãs me acharam no Vale Pútrido, comendo raiz. Tenho trinta e um anos. Meu corpo tem quarenta e um. Não sei qual dos dois vai morrer primeiro."'],
      op: [
        { t: 'Perguntar pelo irmão dela', ir: 'irmao' },
        { t: 'Fazer outra pergunta', ir: 'menu' }
      ]
    },
    irmao: {
      txt: ['"Bran. Deve ter vinte e cinco agora. Ou cinquenta, se a Seiva o achou de novo." Ela torce o pano com força. "Não procurei. Se eu procurasse e achasse ele velho, eu ia ter que perdoar minha mãe por nada."'],
      op: [
        { t: 'Prometer que, se passarem pela Clareira, vão perguntar por ele', fx: [{ flag: 'h_promessa_bran' }], ir: 'menu' },
        { t: 'Não prometer nada', ir: 'menu' }
      ]
    },
    corte: {
      txt: [
        '"Morwenna", diz Ilvane, e agora o nome sai inteiro. "No Primeiro Mundo, a Morte era uma só. Vinha, pegava a mão, levava. Doía, mas acabava. Morwenna teve um filho doente e não quis soltar a mão dele. Quando a Morte veio, ela pegou a adaga e cortou. Dez vezes."',
        '"Desde então ninguém morre direito. Cada pedaço só sabe levar de um jeito. Quem morre do jeito errado não chega a lugar nenhum, e volta. A adaga ainda existe. Dizem que Morwenna a guarda até hoje, no fundo do mar."'
      ],
      op: [
        { t: 'Perguntar o que aconteceu com o filho', ir: 'filho' },
        { t: 'Fazer outra pergunta', ir: 'menu' }
      ]
    },
    filho: {
      txt: ['"Viveu", diz Ilvane. "É o que contam. Viveu tanto, tanto, que pediu para morrer, e nenhum dos dez pedaços sabia como levar um menino que a mãe se recusou a entregar." Ela olha para os catres. "Essa é a história que a minha fé conta para as noviças. Não sei se é verdade. Sei que é a única que explica isto aqui."'],
      op: [
        { t: 'Fazer outra pergunta', ir: 'menu' },
        { t: 'Pensar no filho por um tempo', ir: 'menu' }
      ]
    },
    una: {
      txt: ['"Que a Morte volte a ser uma", diz Ilvane. "Que os dez pedaços se juntem. Aí ninguém mais precisa de Pilar para segurar o que a Morte devia levar, nem de prego nos tornozelos, nem de Tributo." Ela respira fundo. "E todo mundo que deveria ter morrido nesses séculos todos vai morrer de uma vez. Inclusive gente que a gente ama."', '"Eu rezo por isso todos os dias. E todos os dias tenho medo de ser ouvida."'],
      op: [
        { t: 'Perguntar como os pedaços se juntariam', ir: 'una_como' },
        { t: 'Fazer outra pergunta', ir: 'menu' }
      ]
    },
    una_como: {
      txt: ['"Com a mesma coisa que separou", diz Ilvane. "A adaga. Ou com um sino que os dez escutem ao mesmo tempo. As irmãs antigas fundiram um sino para estudar isso, embaixo da Capela Afundada. Vocês tiraram o badalo dele." Ela olha para vocês com uma calma assustadora. "Por isso a Ordem queria aquele badalo. Eles acham que o mesmo sino que pode juntar a Morte pode acabar com tudo."'],
      fx: [{ soma: 'h_saber', v: 1 }],
      op: [
        { t: 'Fazer outra pergunta', ir: 'menu' },
        { t: 'Pensar em onde está o badalo agora', ir: 'menu' }
      ]
    },
    aviso: {
      txt: [
        'Vocês contam tudo: as batidas contadas nos dedos, as mãos que tremem perto do badalo, o cheiro de farinha, o mestre de Absalão. Ilvane escuta até o fim sem interromper. Depois joga o pano na bacia com tanta força que a água espirra.',
        '"Corvin traz sopa para os meus doentes há oito anos", diz. "Ensinou metade das crianças da vila a ler. Vocês estão me pedindo para acreditar que ele é o pior homem de Brumafunda." Ela fica muito tempo calada.',
        '"Não acredito", diz por fim. "Mas vou dormir com a porta trancada e uma faca embaixo do travesseiro. E vou mostrar às noviças o caminho do ossuário de fuga. Se eu estiver errada, vocês me pagam uma cerveja. Se eu estiver certa..." Ela não termina.'
      ],
      fx: [{ flag: 'h_ilvane_avisada' }],
      op: [
        { t: 'Prometer a cerveja', ir: 'menu' },
        { t: 'Dizer que torcem para estar errados', ir: 'menu' }
      ]
    },
    adeus: {
      txt: 'Ilvane já se virou para o próximo catre. "Voltem quando quiserem. A sopa é rala, mas é de graça."',
      op: [
        { t: 'Deixar umas moedas na caixa dos doentes', se: { ouro: 5 }, fx: [{ ouro: -5 }, { rep: 'igreja', v: 1 }], fim: true },
        { t: 'Ir embora', fim: true },
        { t: 'Ajudar a trocar os panos antes de ir', fx: [{ dias: 1 }, { rep: 'igreja', v: 1 }], fim: true }
      ]
    }
  }
});

/* Etapa do diário depois da primeira conversa */
C.gatilho({ id: 'h_g_conversou', se: [{ flag: 'h_conversou' }, { semFlag: 'h_convite1' }, { semFlag: 'ato2' }], cena: 'h_sem_resposta', uma: true });

C.cena('h_sem_resposta', {
  t: 'Perguntas Sem Resposta',
  nos: {
    ini: {
      txt: ['Na estrada, vocês repassam o que ouviram em Brumafunda. Meias-palavras, dez nomes que ninguém explica, uma fé que os impérios queimam, um sineiro que conta as batidas nos dedos.', 'Ninguém ali vai entregar a verdade de graça. Talvez ela esteja lá fora: nas capitais, onde os Imperadores sentam, ou nas terras mortas, onde coisas antigas andam.'],
      fx: [{ missao: 'h_pilares', etapa: 1 }],
      op: [
        { t: 'Olhar o mapa e escolher um caminho', fim: true },
        { t: 'Jurar que vão descobrir, por bem ou por mal', fim: true }
      ]
    }
  }
});

C.acao('abadia_ilvane', { t: 'Falar com a Irmã Nádia', cena: 'h_nadia_conversa', se: [{ flag: 'prologo_fim' }, { flag: 'h_ilvane_fora' }, { semFlag: 'ato2' }], ico: 'fala' });

C.cena('h_nadia_conversa', {
  t: 'A Noviça',
  nos: {
    ini: {
      txt: ['Irmã Nádia toca a abadia sozinha, com duas irmãs velhas que já não enxergam. Dezessete anos, mãos firmes, olheiras de semanas. Os doentes chamam por Ilvane à noite, e ela responde por ela.'],
      extra: [
        { se: { flag: 'h_ilvane_presa' }, txt: '"Ela está numa gaiola na Forca Alta", diz Nádia antes que alguém pergunte. "Esperando sexta. Ferro queima depois dos enforcamentos, para aproveitar o público."' },
        { se: { flag: 'h_ilvane_morta' }, txt: 'Atrás da horta, há uma cova nova sem nome. Nádia leva flores de brejo todo dia, e não prega nada.' }
      ],
      fx: [{ flag: 'h_conversou' }],
      op: [
        { t: 'Perguntar o que Ilvane ensinava sobre os mortos', ir: 'ensino' },
        { t: 'Perguntar como ajudar a abadia', ir: 'ajuda' },
        { t: 'Ir embora', fim: true }
      ]
    },
    ensino: {
      txt: ['"Que antes era uma", diz Nádia, baixinho. "Que um dia vai ser de novo. Que o resto é castigo." Ela olha para a porta. "A irmã nunca me contou de quem é o castigo. Dizia que eu ia entender quando visse o mundo."'],
      extra: [{ se: { flag: 'h_revelado' }, txt: '"Vocês sabem, não é?", ela pergunta. "Dá para ver na cara. Um dia me contem."' }],
      fx: [{ soma: 'h_saber', v: 1 }],
      op: [
        { t: 'Perguntar como ajudar a abadia', ir: 'ajuda' },
        { t: 'Ir embora', fim: true }
      ]
    },
    ajuda: {
      txt: ['"Lenha. Pano limpo. Gente para cavar." Nádia conta nos dedos. "E alguém que traga a irmã de volta. Ou que me diga onde ela está enterrada."'],
      op: [
        { t: 'Passar o dia cavando e carregando lenha', fx: [{ dias: 1 }, { rep: 'igreja', v: 1 }, { xp: 25 }], fim: true },
        { t: 'Deixar moedas para comprar pano', se: { ouro: 5 }, fx: [{ ouro: -5 }, { rep: 'igreja', v: 1 }], fim: true },
        { t: 'Prometer notícias e partir', fim: true }
      ]
    }
  }
});

/* ---------- O moinho ---------- */
const H2_OP_CORVIN = [
  { t: 'Perguntar sobre a Ordem do Último Sino', ir: 'ordem' },
  { t: 'Perguntar sobre os corvos', ir: 'corvos' },
  { t: 'Perguntar sobre a filha dele', ir: 'filha' },
  { t: 'Espiar o caderno aberto na mesa enquanto ele sobe para alimentar os pássaros', se: { semFlag: 'h_espiou' }, teste: { per: 'investigacao', cd: 14 }, ok: 'caderno', falha: 'caderno_falha' },
  { t: 'Pedir o badalo de volta', se: { flag: 'h_badalo_corvin' }, teste: { per: 'persuasao', cd: 15 }, ok: 'badalo_volta', falha: 'badalo_fica' },
  { t: 'Perguntar o que é o Último Sino', se: { flag: 'h_revelado' }, ir: 'sino' },
  { t: 'Perguntar o que ele pensa dos Pilares', se: { flag: 'h_revelado' }, ir: 'pilares' },
  { t: 'Mostrar a Corvin a pérola de Lira', se: [{ item: 'perola_lira' }, { semFlag: 'h_corvin_ouviu_perola' }], ir: 'perola' },
  { t: 'Despedir-se', ir: 'adeus' }
];

C.acao('moinho_corvos', { t: 'Conversar com Corvin no moinho', cena: 'h_corvin_conversa', se: [{ flag: 'prologo_fim' }, { semFlag: 'ato2' }], ico: 'fala' });

C.cena('h_corvin_conversa', {
  t: 'O Moinho dos Corvos',
  nos: {
    ini: {
      txt: [
        'O Moinho dos Corvos gira sem vento, devagar, com um rangido que parece respiração. Lá dentro, tudo é farinha e pena. Corvin mora no andar de baixo, entre a mó parada e um fogão de ferro onde sempre tem um mingau.',
        '"Sentem", ele diz, puxando banquinhos. "Tem mingau. Tem chá de casca de salgueiro, que é horrível. Tem conversa, que é de graça." Um corvo pousa no ombro dele e puxa o cabelo. "Esse é o Ernesto. Era o ferreiro."'
      ],
      fx: [{ flag: 'h_conversou' }],
      op: H2_OP_CORVIN
    },
    menu: { txt: 'Corvin serve mais chá sem perguntar se alguém quer.', op: H2_OP_CORVIN },
    ordem: {
      txt: ['"A Ordem do Último Sino acredita que o mundo é um defunto que ainda não sabe que morreu", diz Corvin, mexendo o mingau. "Que tudo isto aqui, os mortos andando, as forcas, os impostos de sangue, é a agonia. E que alguém tem que ter coragem de deixar o mundo deitar."', '"É uma ideia bonita, se você não pensar em quem mora dentro do defunto. Eu caço essa gente porque eles não pensam." Ele sorri. "E porque tocam muito mal."'],
      op: [
        { t: 'Perguntar quem lidera a Ordem', ir: 'mor' },
        { t: 'Fazer outra pergunta', ir: 'menu' }
      ]
    },
    mor: {
      txt: ['"O Sineiro-Mor. Ninguém viu. Fala atrás de grade, manda bilhete, tem gente em toda parte." Corvin dá de ombros. "Já segui três pistas dele. Uma deu num gnomo de Sahrim, outra numa abadessa de Ferrumgard, outra num pescador morto. Talvez nem exista. Talvez seja uma ideia que usa a boca de quem estiver perto."'],
      op: [
        { t: 'Observar Corvin enquanto ele fala do Mor', se: { semFlag: 'h_intu_mor' }, teste: { per: 'intuicao', cd: 15, quem: 'melhor' }, ok: 'mor_intu', falha: 'mor_intu_falha' },
        { t: 'Fazer outra pergunta', ir: 'menu' },
        { t: 'Dizer que vão ajudar a caçar o Mor', fx: [{ flag: 'h_prometeu_cacar' }], ir: 'menu' }
      ]
    },
    mor_intu: {
      txt: ['As três pistas saem prontas demais, na ordem certa, como uma oração decorada. Corvin já contou essa história antes, para outras pessoas, e ela funcionou.', '{ator} não sabe o que isso quer dizer. Sabe só que uma história decorada é uma história preparada.'],
      fx: [{ flag: 'h_intu_mor' }, { soma: 'h_suspeita', v: 1 }],
      op: [
        { t: 'Fazer outra pergunta', ir: 'menu' },
        { t: 'Sorrir de volta para ele', ir: 'menu' }
      ]
    },
    mor_intu_falha: {
      txt: ['Corvin fala do Mor como se fala de um lobo que come as galinhas há anos: com raiva cansada. Nada mais.'],
      fx: [{ flag: 'h_intu_mor' }],
      op: [
        { t: 'Fazer outra pergunta', ir: 'menu' },
        { t: 'Desejar boa caçada a ele', ir: 'menu' }
      ]
    },
    corvos: {
      txt: ['"Eles contam os vivos", diz Corvin, rindo, e não está brincando. "Juro. Quando alguém da vila morre, um deles some. Volta três dias depois, sem uma pena." Ele aponta as vigas. "Aquele é o Ernesto, aquela é a Dona Branca, aquele gordo é o padre Anselmo."'],
      extra: [{ se: { flag: 'h_absalao_morto' }, txt: 'Um corvo novo, magro, está encolhido sozinho numa viga mais baixa. "Esse é o Absalão", diz Corvin, e não olha para ele.' }],
      op: [
        { t: 'Olhar os corvos de perto', se: { semFlag: 'h_viu_sininhos' }, teste: { per: 'percepcao', cd: 13 }, ok: 'sininhos', falha: 'sininhos_falha' },
        { t: 'Fazer outra pergunta', ir: 'menu' },
        { t: 'Dar um pedaço de pão a um dos corvos', ir: 'menu' }
      ]
    },
    sininhos: {
      txt: ['Na perna de cada corvo há um anel de couro, e em cada anel, um sininho de bronze do tamanho de uma ervilha, com o badalo amarrado com linha para não tocar.', '"Para achar no nevoeiro", explica Corvin, quando percebe. Faz sentido. É só que um sino mudo, amarrado, é exatamente o que os cultistas da Ordem usam no pescoço.'],
      fx: [{ flag: 'h_viu_sininhos' }, { soma: 'h_suspeita', v: 1 }],
      op: [
        { t: 'Fazer outra pergunta', ir: 'menu' },
        { t: 'Comentar que a Ordem usa sinos parecidos', ir: 'sininhos_comenta' }
      ]
    },
    sininhos_comenta: {
      txt: ['"Usa?", Corvin pega um corvo e olha o sininho como se nunca tivesse visto. "Talvez eu tenha copiado deles sem perceber. Ou eles de mim." Ele solta o pássaro. "Sino é sino. Todo mundo que tem medo do silêncio usa."'],
      op: [
        { t: 'Aceitar a resposta', ir: 'menu' },
        { t: 'Não dizer nada', ir: 'menu' }
      ]
    },
    sininhos_falha: {
      txt: ['São corvos. Pretos, gordos, de olho esperto. Um deles tenta roubar o botão do casaco de {ator}.'],
      fx: [{ flag: 'h_viu_sininhos' }],
      op: [
        { t: 'Fazer outra pergunta', ir: 'menu' },
        { t: 'Proteger os botões', ir: 'menu' }
      ]
    },
    filha: {
      txt: ['"Lira", diz Corvin, e o nome sai como se doesse na boca. "Sete anos. Cabelo de palha, um dente da frente faltando, medo de trovão. O mar levou." Ele mexe o mingau. "Eu estava lá. Não consegui segurar."', 'É tudo o que ele diz. Os corvos ficam quietos nas vigas.'],
      extra: [{ se: { flag: 'h_ouviu_farol' }, txt: 'Vocês lembram do que Ilvane contou: uma ilha, um farol que não acende.' }],
      op: [
        { t: 'Observar Corvin enquanto ele fala da filha', se: { semFlag: 'h_intu_lira' }, teste: { per: 'intuicao', cd: 14, quem: 'melhor' }, ok: 'filha_intu', falha: 'filha_intu_falha' },
        { t: 'Perguntar como o mar a levou', ir: 'filha_como' },
        { t: 'Não perguntar mais nada', ir: 'menu' }
      ]
    },
    filha_como: {
      txt: ['Corvin para de mexer o mingau. "Do jeito que o mar leva as coisas nas Marés Cinzentas", diz, numa voz plana. "De propósito." Ele bate a colher na borda da panela, duas vezes. "Mais chá?"'],
      fx: [{ soma: 'h_saber', v: 1 }],
      op: [
        { t: 'Aceitar o chá e mudar de assunto', ir: 'menu' },
        { t: 'Pôr a mão no ombro dele', fx: [{ flag: 'h_consolou_corvin' }], ir: 'menu' }
      ]
    },
    filha_intu: {
      txt: ['{ator} conhece luto. Luto olha para trás. O de Corvin não olha para trás: olha para a frente, para alguma coisa que vai acontecer, com uma paciência de quem marcou a data.', 'Quando ele diz "o mar levou", a voz não tem medo do mundo. Tem saudade do fim dele.'],
      fx: [{ flag: 'h_intu_lira' }, { soma: 'h_suspeita', v: 1 }],
      op: [
        { t: 'Fazer outra pergunta', ir: 'menu' },
        { t: 'Mudar de assunto depressa', ir: 'menu' }
      ]
    },
    filha_intu_falha: {
      txt: ['É o luto de um pai, só isso. Não existe nada mais simples nem mais terrível.'],
      fx: [{ flag: 'h_intu_lira' }],
      op: [
        { t: 'Fazer outra pergunta', ir: 'menu' },
        { t: 'Ficar um tempo em silêncio com ele', ir: 'menu' }
      ]
    },
    caderno: {
      txt: [
        'Corvin sobe a escada de mão, assobiando para os pássaros. O caderno na mesa é grosso, de capa de couro gasta. Cada página é uma lista de nomes com datas, em letra pequena e redonda. Uns riscados, outros com um sino desenhado ao lado.',
        'Na última página escrita, um nome é novo: Absalão. Ao lado, a data da Noite do Dobre e duas palavras: "três vezes". Embaixo, mais fresco: "funciona".'
      ],
      fx: [{ flag: 'h_espiou' }, { soma: 'h_suspeita', v: 2 }],
      op: [
        { t: 'Fechar o caderno e sentar antes que ele desça', ir: 'menu' },
        { t: 'Arrancar a página e guardar', fx: [{ flag: 'h_pagina_caderno' }], ir: 'menu' }
      ]
    },
    caderno_falha: {
      txt: ['{ator} mal abre o caderno e a escada range. Corvin está parado nela, olhando, com um corvo em cada mão.', '"Os nomes dos que eu enterrei", diz, descendo devagar. "Pode ler, não tem segredo." Ele fecha o caderno com delicadeza e o guarda no bolso do casaco. Não abre mais na frente de vocês.'],
      fx: [{ flag: 'h_espiou' }],
      op: [
        { t: 'Pedir desculpas', ir: 'menu' },
        { t: 'Dizer que estavam curiosos, só isso', ir: 'menu' }
      ]
    },
    badalo_volta: {
      txt: ['Corvin olha para vocês por um tempo longo. Depois sobe a escada e volta com o pano de prato embrulhado. "Tem razão. Vocês ganharam isso lá embaixo, não eu." Ele entrega, e a mão dele demora um instante a mais do que devia antes de soltar.'],
      fx: [{ item: 'badalo' }, { limpa: 'h_badalo_corvin' }],
      op: [
        { t: 'Agradecer', ir: 'menu' },
        { t: 'Guardar o badalo sem dizer nada', ir: 'menu' }
      ]
    },
    badalo_fica: {
      txt: ['"Aqui ninguém procura", diz Corvin, gentil e firme. "Aí fora, com vocês, todo mundo procura. Confiem em mim." Ele serve mais chá. A conversa acabou.'],
      op: [
        { t: 'Confiar', ir: 'menu' },
        { t: 'Fingir que confia', fx: [{ soma: 'h_suspeita', v: 1 }], ir: 'menu' }
      ]
    },
    sino: {
      txt: ['"No meio do mundo há uma ferida redonda, onde a Morte foi cortada", diz Corvin. "No centro dela, uma torre de ossos, e no alto, o Último Sino, fundido com o bronze dos sinos de todas as cidades que morreram. Ele não tem badalo. Quem tentou tocar com outra coisa virou parte da torre."', '"O badalo que vocês tiraram da réplica é de ferro-morto, o metal que sobrou na cratera. Pode ser o único que o Sino aceite." Ele mexe o chá. "Se alguém tocar, os dez pedaços da Morte escutam juntos. O que eles fazem depois, ninguém sabe."'],
      op: [
        { t: 'Perguntar onde fica essa cratera', ir: 'sino_onde' },
        { t: 'Fazer outra pergunta', ir: 'menu' }
      ]
    },
    sino_onde: {
      txt: ['"Ninguém acha o caminho", diz Corvin. "Ele aparece para quem já esqueceu o bastante, ou para quem o mundo deixa passar." Ele sorri, triste. "Torçam para nunca encontrar."'],
      op: [
        { t: 'Fazer outra pergunta', ir: 'menu' },
        { t: 'Torcer, então', ir: 'menu' }
      ]
    },
    pilares: {
      txt: ['"Já viram uma forca de coroa?", pergunta Corvin. "Eu já vi quatro. Ferro marca criança a brasa. Seiva bebe os avós. Espelhos come a lembrança das mães. Coral amarra meninas em pedra." A voz dele falha na última palavra, e ele bebe chá para disfarçar.', '"Dizem que se os quatro caírem o mundo acaba. Talvez. Mas me digam com sinceridade: um mundo que precisa disso para ficar de pé merece ficar de pé?"'],
      op: [
        { t: 'Dizer que sim, porque há gente boa nele', ir: 'pilares_sim' },
        { t: 'Dizer que não', fx: [{ rep: 'sino', v: 1 }], ir: 'pilares_nao' },
        { t: 'Não responder', ir: 'menu' }
      ]
    },
    pilares_sim: {
      txt: ['Corvin olha para vocês com um carinho enorme. "Eu sei", diz. "Vocês são essa gente." E não diz mais nada sobre isso.'],
      op: [
        { t: 'Fazer outra pergunta', ir: 'menu' },
        { t: 'Perceber que ele não concordou', fx: [{ soma: 'h_suspeita', v: 1 }], ir: 'menu' }
      ]
    },
    pilares_nao: {
      txt: ['"Não é?", Corvin sorri, aliviado como quem acha companhia numa estrada escura. Depois o sorriso some. "Mas não digam isso perto da Ilvane. Ela ainda acredita em consertar."'],
      op: [
        { t: 'Fazer outra pergunta', ir: 'menu' },
        { t: 'Prometer não dizer', ir: 'menu' }
      ]
    },
    perola: {
      txt: [
        'Vocês põem a pérola na mesa, entre as tigelas de mingau. Corvin para de respirar. Ele não pergunta onde acharam nem como. Estende um dedo e toca a pérola, e ela fala, com a voz de uma menina de sete anos que perdeu um dente da frente.',
        'Corvin escuta. O rosto dele se desmancha como o de um morto quando o sino para. Depois ele empurra a pérola de volta para vocês, com as duas mãos, como quem afasta um prato envenenado.',
        '"Guardem isso", diz, com a voz rouca. "Por favor. Não me mostrem de novo. Eu não aguento ouvir duas vezes." Ele sobe a escada e não desce mais naquela noite.'
      ],
      fx: [{ flag: 'h_corvin_ouviu_perola' }, { soma: 'h_suspeita', v: 1 }],
      op: [
        { t: 'Esperar por ele', fx: [{ dias: 1 }], ir: 'adeus' },
        { t: 'Ir embora e deixá-lo sozinho', ir: 'adeus' }
      ]
    },
    adeus: {
      txt: 'Corvin acompanha vocês até a porta, como sempre, e fica acenando até a curva da estrada. Os corvos voam atrás de vocês por um tempo.',
      op: [
        { t: 'Acenar de volta', fim: true },
        { t: 'Contar quantos corvos seguem vocês', teste: { per: 'percepcao', cd: 12 }, ok: 'corvos_seguem', falha: 'corvos_seguem_falha' }
      ]
    },
    corvos_seguem: {
      txt: ['Três corvos não voltam para o moinho. Seguem vocês a distância, pulando de galho em galho, até muito depois da curva.'],
      fx: [{ flag: 'h_corvos_seguem' }],
      op: [
        { t: 'Jogar uma pedra para espantá-los', fim: true },
        { t: 'Deixá-los seguir', fim: true }
      ]
    },
    corvos_seguem_falha: {
      txt: ['Os corvos voltam para o moinho, um por um. Ou é o que parece.'],
      op: [
        { t: 'Seguir viagem', fim: true },
        { t: 'Olhar para trás mais uma vez', fim: true }
      ]
    }
  }
});

/* =====================================================================
   ATO I: PISTAS PELO MUNDO
   ===================================================================== */
C.acao('encruzilhada', { t: 'Examinar o enforcado do braço do Coral', cena: 'h_cronista', se: [{ flag: 'prologo_fim' }, { semFlag: 'h_revelado' }], uma: true, ico: 'olho' });

C.cena('h_cronista', {
  t: 'O Cronista Enforcado',
  nos: {
    ini: {
      txt: [
        'Debaixo da forca de quatro braços, um para cada império, sempre há alguém pendurado. Hoje, no braço que aponta para o mar, balança um homem magro de óculos tortos e tinta nos dedos. Uma placa no peito: "MENTIROSO".',
        'Ele está morto há dias. Os corvos já levaram os olhos. Mas, como em todo lugar desde sempre, morto não quer dizer parado: a mão dele se abre e fecha devagar, e a boca mexe, tentando falar.',
        'Na bolsa de couro amarrada na cintura dele, um livro de capa dura aparece pela metade.'
      ],
      op: [
        { t: 'Cortar a corda e tirar o livro', ir: 'livro' },
        { t: 'Escutar o que o enforcado tenta dizer', teste: { per: 'medicina', cd: 12 }, ok: 'fala', falha: 'fala_falha' },
        { t: 'Deixar o morto em paz e seguir', fim: true }
      ]
    },
    fala: {
      txt: ['{ator} chega perto o bastante para sentir o cheiro e entender o sopro que sai da garganta esmagada. São sempre as mesmas palavras, repetidas: "Quatro pactos. Quatro coroas. Quem quebra um, quebra o chão."'],
      fx: [{ soma: 'h_saber', v: 1 }, { flag: 'h_pista_pactos' }],
      op: [
        { t: 'Cortar a corda e tirar o livro', ir: 'livro' },
        { t: 'Pregar os tornozelos dele antes de partir', fx: [{ rep: 'povo', v: 1 }], fim: true }
      ]
    },
    fala_falha: {
      txt: ['Só sai ar e um gemido. O morto já não tem garganta que preste.'],
      op: [
        { t: 'Cortar a corda e tirar o livro', ir: 'livro' },
        { t: 'Seguir viagem', fim: true }
      ]
    },
    livro: {
      txt: ['O corpo cai na lama com um som mole. O livro se chama "Crônica dos Quatro Pactos", sem autor. Metade das páginas foi arrancada. As que sobraram estão cheias de datas antigas e de nomes de reis que ninguém mais conhece.'],
      op: [
        { t: 'Ler as páginas que sobraram', teste: { per: 'historia', cd: 14 }, ok: 'cronica', falha: 'cronica_falha' },
        { t: 'Guardar o livro para ler depois e seguir', fim: true }
      ]
    },
    cronica: {
      txt: [
        '{ator} junta as frases soltas como quem monta um prato quebrado. Depois de "um grande corte", o mundo "ficou sem chão". Quatro reis humanos "fizeram pacto com o que restava" e "viraram colunas". Cada coluna "segura uma coisa que antes se segurava sozinha". E cada pacto "cobra um preço do próprio povo, para sempre".',
        'A última página legível tem uma frase sublinhada duas vezes: "Se as quatro colunas caírem, o teto cai junto, e o que nascer embaixo dos escombros será outra coisa."',
        'O cronista foi enforcado como mentiroso. Talvez fosse. Talvez não.'
      ],
      fx: [{ soma: 'h_saber', v: 2 }, { flag: 'h_pista_colunas' }, { xp: 50 }],
      op: [
        { t: 'Enterrar o cronista com o livro', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Guardar o livro e seguir', fim: true }
      ]
    },
    cronica_falha: {
      txt: ['As frases estão soltas demais e a letra é miúda. Colunas, pactos, um corte. Parece um livro de lendas, e lendas há muitas.'],
      op: [
        { t: 'Guardar o livro mesmo assim', fim: true },
        { t: 'Deixar o livro com o morto', fim: true }
      ]
    }
  }
});

C.acao('estalagem_meio', { t: 'Falar com o homem que não sai da estalagem', cena: 'h_desertor', se: [{ flag: 'prologo_fim' }, { nivel: 3 }, { semFlag: 'ato2' }], uma: true, ico: 'fala' });

C.cena('h_desertor', {
  t: 'O Homem que Não Sai',
  nos: {
    ini: {
      txt: [
        'Num canto do Meio-Caminho, de costas para a parede, um homem de túnica cinzenta come devagar, como quem quer que o prato não acabe. Os outros fregueses dizem que ele está ali há onze dias. Dorme no banco, paga em moedas de cobre e não põe o pé lá fora.',
        'Lá fora, encostados na cerca, quatro sujeitos de capuz esperam. Um deles tem um sino de latão no pescoço, com o badalo amarrado.',
        'O homem de túnica vê vocês olhando e faz sinal para sentarem. "Me chamo Fausto", diz. "Eu era da Ordem do Último Sino. Agora sou só um homem que não pode sair da única casa do mundo onde ninguém mata ninguém."'
      ],
      op: [
        { t: 'Sentar e ouvir o que ele quer', ir: 'proposta' },
        { t: 'Avisar os homens lá fora de que ele está aqui, por uma recompensa', ir: 'vender' },
        { t: 'Ignorar o homem', fim: true }
      ]
    },
    proposta: {
      txt: ['"Me levem até o Porto dos Ossos vivo", diz Fausto. "Lá tem um navio que me leva para longe. Em troca, eu conto o que sei do Sineiro-Mor. Não é muito. Mas ninguém mais sabe nem isso."'],
      op: [
        { t: 'Exigir que ele conte primeiro', teste: { per: 'intimidacao', cd: 13 }, ok: 'conta', falha: 'nao_conta' },
        { t: 'Aceitar o trato e sair com ele pela porta da frente', ir: 'escolta' },
        { t: 'Recusar: não é problema de vocês', fim: true }
      ]
    },
    conta: {
      txt: [
        'Fausto engole seco. "Nunca vi o rosto dele. Ninguém viu. Ele fala atrás de grade ou manda bilhete. Mas eu fui mensageiro, e mensageiro cheira as coisas."',
        '"Os bilhetes vinham de Brumafunda. Sempre. O papel tinha pó branco nas dobras, fino, que não era cal: era farinha. E os bilhetes vinham amarrados na perna de um pássaro." Ele baixa a voz. "Um corvo."'
      ],
      fx: [{ soma: 'h_suspeita', v: 2 }, { flag: 'h_fausto_contou' }],
      op: [
        { t: 'Cumprir o trato e escoltá-lo para fora', ir: 'escolta' },
        { t: 'Deixá-lo lá dentro, agora que já falou', fx: [{ trevas: 1, em: 'lider' }], fim: true }
      ]
    },
    nao_conta: {
      txt: ['"Não", diz Fausto, com a calma de quem já perdeu tudo. "Primeiro o porto. Lá eu conto."'],
      op: [
        { t: 'Escoltá-lo para fora', ir: 'escolta' },
        { t: 'Desistir dele', fim: true }
      ]
    },
    escolta: {
      txt: ['Vocês saem pela porta da frente com Fausto no meio. A lei do Meio-Caminho acaba na soleira. Os quatro de capuz se desencostam da cerca, e o do sino corta o barbante do badalo com uma faca.'],
      op: [
        { t: 'Lutar para proteger Fausto', luta: { inim: [['sineiro', 1], ['cultista', 3]], ok: 'salvo', fuga: 'fugiram', titulo: 'A soleira do Meio-Caminho' } },
        { t: 'Empurrar Fausto de volta para dentro e lutar sozinhos', luta: { inim: [['sineiro', 1], ['cultista', 3]], ok: 'dentro', fuga: 'fugiram', titulo: 'A soleira do Meio-Caminho' } }
      ]
    },
    salvo: {
      txt: ['O último cultista cai na lama da estrada. Fausto está ajoelhado atrás de vocês, tremendo, inteiro. Ele não espera chegar ao porto para pagar.'],
      extra: [{ se: { semFlag: 'h_fausto_contou' }, txt: '"Os bilhetes do Mor vinham de Brumafunda", diz. "Com pó de farinha nas dobras. Amarrados na perna de um corvo."' }],
      fx: [{ flag: 'h_fausto_contou' }, { soma: 'h_suspeita', v: 1 }, { xp: 100 }, { rep: 'sino', v: -1 }],
      op: [
        { t: 'Levar Fausto até a estrada do porto e se despedir', fim: true },
        { t: 'Perguntar se ele conhece alguém de Brumafunda com corvos', ir: 'corvos' }
      ]
    },
    dentro: {
      txt: ['Fausto ficou lá dentro, colado à janela. Quando vocês terminam, ele abre a porta só um palmo. "Vocês são loucos", diz, e é um elogio. Depois conta o que sabe, sussurrando pela fresta: bilhetes de Brumafunda, pó de farinha nas dobras, um corvo na janela.'],
      fx: [{ flag: 'h_fausto_contou' }, { soma: 'h_suspeita', v: 1 }, { xp: 100 }, { rep: 'sino', v: -1 }],
      op: [
        { t: 'Dizer que agora ele pode sair', fim: true },
        { t: 'Perguntar se ele conhece alguém de Brumafunda com corvos', ir: 'corvos' }
      ]
    },
    corvos: {
      txt: ['Fausto ri, nervoso. "Em Brumafunda todo mundo tem corvo. Corvo come morto, e lá morto não falta." Ele aperta a mão de vocês. "Se descobrirem quem é, não contem para ninguém que fui eu."'],
      op: [
        { t: 'Prometer silêncio', fim: true },
        { t: 'Não prometer nada', fim: true }
      ]
    },
    fugiram: {
      txt: ['Vocês recuam para dentro do Meio-Caminho. Lá fora, os capuzes voltam a se encostar na cerca, pacientes. Fausto olha para o prato vazio. "Amanhã eu peço mais sopa", diz, para ninguém.'],
      op: [
        { t: 'Ir embora pelos fundos', fim: true },
        { t: 'Deixar umas moedas para a sopa dele', se: { ouro: 2 }, fx: [{ ouro: -2 }], fim: true },
        { t: 'Prometer a Fausto que voltam quando estiverem mais fortes', fim: true }
      ]
    },
    vender: {
      txt: ['O do sino escuta, sorri e põe uma bolsa de moedas na mão de {lider}. Fausto vê pela janela. Não grita. Só deixa a colher cair.', 'Na mesma noite, ele sai. Talvez tenha cansado de esperar. De manhã, está pendurado na cerca do Meio-Caminho, do lado de fora, onde a lei não vale.'],
      fx: [{ ouro: 30 }, { trevas: 2, em: 'lider' }, { rep: 'sino', v: 1 }],
      op: [
        { t: 'Contar as moedas', fim: true },
        { t: 'Não olhar para a cerca ao sair', fim: true }
      ]
    }
  }
});

C.evento({ id: 'h_ev_pregador', reg: ['brumafunda', 'vale_putrido', 'terra_magra', 'planicie_rubra'], p: 2, se: [{ flag: 'prologo_fim' }, { nivel: 3 }, { semFlag: 'ato2' }], cena: 'h_ev_pregador', uma: true });

C.cena('h_ev_pregador', {
  t: 'O Pregador do Sino',
  nos: {
    ini: {
      txt: [
        'Numa curva da estrada, uma pequena multidão cerca uma carroça. Em cima dela, um homem de túnica cinzenta toca um sino de mão e prega com voz de quem já chorou muito.',
        '"Vocês enterram seus filhos de bruços! Pregam os tornozelos das suas mães! Pagam com sangue, com anos, com lembrança, com criança! Para quê? Para segurar de pé um mundo que já morreu! Deixem cair! Deixem o sino tocar!"',
        'A multidão está dividida. Metade escuta, de olhos molhados. A outra metade arrasta um homem de dentro da roda, um coletor de impostos de Ferro, e começa a chutá-lo no chão.'
      ],
      op: [
        { t: 'Salvar o coletor de impostos', ir: 'coletor' },
        { t: 'Derrubar o pregador da carroça', luta: { inim: [['sineiro', 1], ['cultista', 2]], ok: 'pregador_vencido', fuga: 'fuga', titulo: 'O pregador do sino' } },
        { t: 'Seguir viagem sem se meter', fim: true }
      ]
    },
    coletor: {
      txt: ['Vocês afastam a multidão a empurrões. O coletor está com o nariz quebrado e dois dentes na mão. "A Lei vai saber disso", diz, cuspindo sangue. Ninguém agradece a vocês. O pregador olha de cima da carroça, curioso.', '"Vocês defendem quem cobra a fome deles", diz. "O Mor tem razão sobre vocês. Ainda não entenderam."'],
      fx: [{ rep: 'ferro', v: 1 }, { rep: 'povo', v: -1 }],
      op: [
        { t: 'Perguntar ao pregador o que o Mor disse sobre vocês', ir: 'mor' },
        { t: 'Ir embora com o coletor', fim: true }
      ]
    },
    mor: {
      txt: ['O pregador sorri. "Que vocês são bons. Que gente boa é a que mais demora a entender que não tem conserto." Ele toca o sino uma vez. "E que ele gosta de vocês. Muito."'],
      fx: [{ soma: 'h_suspeita', v: 1 }],
      op: [
        { t: 'Arrancar o sino da mão dele', luta: { inim: [['sineiro', 1], ['cultista', 2]], ok: 'pregador_vencido', fuga: 'fuga', titulo: 'O pregador do sino' } },
        { t: 'Ir embora com um frio na espinha', fim: true }
      ]
    },
    pregador_vencido: {
      txt: ['O pregador está caído ao lado da carroça, com o sino de mão rachado. Ele ri baixinho, com sangue nos dentes. "Pode me matar. Eu levanto. Todo mundo levanta. É isso que eu estava dizendo."', 'A multidão se dispersa em silêncio. Alguns olham para vocês como para salvadores. Outros, como para os cães do Imperador.'],
      fx: [{ xp: 75 }, { rep: 'sino', v: -1 }],
      op: [
        { t: 'Pregar os tornozelos do pregador enquanto ele ainda vive', fx: [{ trevas: 1, em: 'lider' }], fim: true },
        { t: 'Deixá-lo na beira da estrada', fim: true },
        { t: 'Perguntar quem mandou ele pregar aqui', teste: { per: 'intimidacao', cd: 13 }, ok: 'quem', falha: 'quem_falha' }
      ]
    },
    quem: {
      txt: ['"Um bilhete", diz o pregador. "Na perna de um corvo. Ele sempre manda assim." E ri de novo.'],
      fx: [{ soma: 'h_suspeita', v: 1 }],
      op: [
        { t: 'Deixá-lo ir', fim: true },
        { t: 'Entregá-lo ao coletor de Ferro', fx: [{ rep: 'ferro', v: 1 }, { trevas: 1, em: 'lider' }], fim: true }
      ]
    },
    quem_falha: {
      txt: ['O pregador só ri. Não há ameaça no mundo para quem acredita que a morte é um alívio.'],
      op: [
        { t: 'Deixá-lo ir', fim: true },
        { t: 'Quebrar o sino dele de vez', fim: true }
      ]
    },
    fuga: {
      txt: ['Vocês recuam pela estrada. O pregador nem os persegue. Continua tocando, e a multidão continua escutando.'],
      op: [
        { t: 'Seguir viagem', fim: true },
        { t: 'Olhar para trás e decorar o rosto dele', fim: true }
      ]
    }
  }
});

C.evento({ id: 'h_ev_corvo', reg: '*', p: 1, se: [{ flag: 'prologo_fim' }, { semFlag: 'ato2' }, { nivel: 2 }], cena: 'h_ev_corvo', uma: true });

C.cena('h_ev_corvo', {
  t: 'Um Corvo na Estrada',
  nos: {
    ini: {
      txt: ['Longe de Brumafunda, numa manhã de neblina, um corvo pousa na mochila de {lider} e fica ali, olhando. Na perna dele há um bilhete enrolado e um sininho de bronze com o badalo amarrado.', 'O bilhete é de Corvin, em letra pequena e redonda: "Só para saber se estão vivos. Comam direito. Não confiem em ninguém que sorri demais, nem em mim. Ha!"'],
      op: [
        { t: 'Escrever uma resposta no verso e mandar o corvo de volta', ir: 'resposta' },
        { t: 'Espantar o corvo', fim: true },
        { t: 'Pensar em como um corvo achou vocês tão longe', teste: { per: 'intuicao', cd: 14 }, ok: 'pensa', falha: 'pensa_falha' }
      ]
    },
    resposta: {
      txt: ['O corvo espera, paciente, enquanto vocês escrevem. Depois sai voando, mas não para o lado de Brumafunda. Voa para o lado de onde vocês vieram, como se fosse se encontrar com alguém antes.'],
      op: [
        { t: 'Seguir viagem', fim: true },
        { t: 'Achar graça e seguir', fim: true }
      ]
    },
    pensa: {
      txt: ['Um corvo não acha ninguém a dias de distância por sorte. Ele sabia onde vocês estavam. Alguém contou a ele. Ou alguém vem contando, dia após dia, por onde vocês passam.'],
      fx: [{ soma: 'h_suspeita', v: 1 }, { flag: 'h_corvos_seguem' }],
      op: [
        { t: 'Olhar para o céu à procura de outros corvos', fim: true },
        { t: 'Rir do bilhete assim mesmo', fim: true }
      ]
    },
    pensa_falha: {
      txt: ['Corvos são espertos. Corvin é mais. Deve ter seus jeitos.'],
      op: [
        { t: 'Seguir viagem', fim: true },
        { t: 'Guardar o bilhete no bolso', fim: true }
      ]
    }
  }
});

/* =====================================================================
   ATO I: AS REUNIÕES
   ===================================================================== */
C.gatilho({ id: 'h_g_convite1', se: [{ flag: 'prologo_fim' }, { semFlag: 'ato2' }, { semFlag: 'h_convite1' }, H2_ENFRENTOU], cena: 'h_convite1', uma: true });

C.cena('h_convite1', {
  t: 'Um Bilhete de Brumafunda',
  nos: {
    ini: {
      txt: ['Um corvo pousa no ombro de {lider} e estica a perna. O bilhete tem duas letras diferentes. Em cima, a de Corvin, pequena e redonda: "As notícias chegam rápido no moinho. Vocês fizeram uma coisa grande."', 'Embaixo, em letra apertada e firme, a de Ilvane: "Venham. Vocês encararam o mundo. Agora eu posso contar o que ele é."'],
      extra: [{ se: { flag: 'h_ilvane_fora' }, txt: 'A segunda letra não é de Ilvane. É de Corvin outra vez, mais trêmula: "Venham ao moinho. Alguém tem que contar a vocês o que ela contaria."' }],
      fx: [{ flag: 'h_convite1' }, { missao: 'h_pilares', etapa: 2 }],
      op: [
        { t: 'Guardar o bilhete e planejar a volta', fim: true },
        { t: 'Responder com uma palavra só: "Vamos"', fim: true }
      ]
    }
  }
});

C.acao('abadia_ilvane', { t: 'Jantar com Corvin e Ilvane', cena: 'h_reuniao1', se: [{ flag: 'h_convite1' }, { semFlag: 'h_reuniao1' }, H2_ILVANE, { semFlag: 'ato2' }], ico: 'fala' });
C.acao('moinho_corvos', { t: 'Jantar com Corvin no moinho', cena: 'h_reuniao1', se: [{ flag: 'h_convite1' }, { semFlag: 'h_reuniao1' }, { flag: 'h_ilvane_fora' }, { semFlag: 'ato2' }], ico: 'fala' });

C.cena('h_reuniao1', {
  t: 'A Verdade à Mesa',
  nos: {
    ini: {
      txt: ['A mesa é pequena e a sopa é rala, mas tem pão de verdade e uma garrafa de vinho que Corvin guardava "para quando o mundo merecer". Ele serve vocês primeiro.'],
      extra: [
        { se: H2_ILVANE, txt: 'É na cozinha da abadia, entre panelas de ervas e o cheiro dos doentes. Ilvane senta na ponta da mesa com uma agulha e linha na mão e costura um corte no braço de {lider} enquanto come. Não pergunta se pode.' },
        { se: { flag: 'h_ilvane_fora' }, txt: 'É no moinho. A cadeira da ponta, onde Ilvane sentaria, fica vazia. Corvin põe um prato nela assim mesmo.' }
      ],
      op: [
        { t: 'Contar tudo o que fizeram', ir: 'relato' },
        { t: 'Contar só o essencial e pedir a verdade em troca', ir: 'relato' }
      ]
    },
    relato: {
      txt: ['Vocês contam. Corvin escuta com o queixo apoiado nas mãos, sem interromper, como uma criança ouvindo história de assombração. A cada coisa que vocês dizem, o rosto dele muda um pouco.'],
      extra: [
        { se: { imp: 'ferro', v: 'morto' }, txt: 'Quando vocês falam do Imperador de Ferro morto, Corvin enche os copos sem dizer nada. As mãos dele estão firmes como nunca.' },
        { se: { imp: 'ferro', v: 'coroado' }, txt: 'A coroa de Ferro pesa agora na cabeça de um de vocês. Corvin olha para ela como quem olha uma forca bem feita. "Cuidado com o que ela vai pedir em troca", diz.' },
        { se: { imp: 'ferro', v: 'reformado' }, txt: '"Ferro mudou de lei?" Corvin ri, incrédulo. "Então talvez uma promessa ainda valha alguma coisa neste mundo."' },
        { se: { imp: 'ferro', v: 'aliado' }, txt: '"Vocês apertaram a mão do Imperador de Ferro", diz Corvin devagar. "Espero que tenham contado os dedos depois."' },
        { se: { imp: 'vida', v: 'morto' }, txt: 'Sobre a Imperatriz da Seiva, morta, Corvin só pergunta uma coisa: "E os anos que ela bebeu? Voltaram para alguém?" Ninguém sabe responder.' },
        { se: { imp: 'vida', v: 'coroado' }, txt: 'A coroa de seiva de um de vocês tem cheiro de flor e de carne. Corvin afasta a cadeira um palmo, sem perceber que fez isso.' },
        { se: { imp: 'vida', v: 'reformado' }, txt: '"Sem Dízimo?", Corvin repete. "Os elfos vão envelhecer, então. Que coisa triste para eles", diz, e não parece nada triste.' },
        { se: { imp: 'vida', v: 'aliado' }, txt: '"Fizeram acordo com a Seiva." Corvin mastiga o pão devagar. "Os avós da Clareira vão gostar de saber que alguém negociou o preço deles."' },
        { se: { imp: 'memoria', v: 'morto' }, txt: '"O Sem Rosto morreu?" Corvin fecha os olhos. "Então talvez eu esqueça algumas coisas. Seria bom. Seria tão bom."' },
        { se: { imp: 'memoria', v: 'coroado' }, txt: 'Um de vocês carrega agora a coroa dos Espelhos. Corvin pergunta, quase com esperança: "Dá para escolher o que se esquece?"' },
        { se: { imp: 'memoria', v: 'reformado' }, txt: '"Os Espelhos devolveram as lembranças?" Corvin fica pálido. "Tem gente que vai acordar lembrando do que fez. Vai ser uma noite comprida em Sahrim."' },
        { se: { imp: 'memoria', v: 'aliado' }, txt: '"Aliados de Oth-Ammon", diz Corvin. "Ele vai lembrar de vocês para sempre. Isso não é um elogio."' },
        { se: { imp: 'veu', v: 'morto' }, txt: 'Quando vocês contam que a Imperatriz Afogada está morta, Corvin se levanta, vai até a janela e fica ali muito tempo, de costas, com os ombros sacudindo. Ninguém sabe se ele está rindo ou chorando. Talvez ele também não saiba.' },
        { se: { imp: 'veu', v: 'coroado' }, txt: '"Um de vocês sentou no trono dela?" A voz de Corvin sai fina. "Então agora o Tributo é de vocês. As pedras. As cordas." Ele não diz mais nada pelo resto do jantar.' },
        { se: { imp: 'veu', v: 'reformado' }, txt: '"Sem Tributo", Corvin repete, como um menino aprendendo uma palavra. "Sem Tributo." E depois, baixinho, para o copo: "Tarde."' },
        { se: { imp: 'veu', v: 'aliado' }, txt: '"Vocês fizeram acordo com Morwenna." Corvin pousa a colher. Pela primeira vez desde que vocês o conhecem, ele não sorri.' },
        { se: { aspecto: 'guerra', v: 'destruido' }, txt: 'Sobre Garrath, a Lâmina Rubra, destruída, Corvin balança a cabeça. "Ninguém mais morre de guerra. Aposto que já estão inventando outro nome para o que fazem na Planície."' },
        { se: { aspecto: 'inverno', v: 'destruido' }, txt: 'Hrimvald destruído. Corvin esfrega as mãos, rindo: "Então posso dormir de janela aberta." Depois para de rir. "E os velhos que pediam para o frio vir buscar?"' },
        { se: { aspecto: 'traicao', v: 'destruido' }, txt: 'Quando vocês contam que destruíram Caelum, o Aspecto da Traição, Corvin derruba a colher. Pega do chão, limpa no casaco e demora um tempo longo para voltar a comer.' },
        { se: { aspecto: 'fome', v: 'destruido' }, txt: 'Vorragh destruído. "Ninguém morre de fome", repete Corvin. "Mas a barriga continua doendo, aposto."' },
        { se: { aspecto: 'peste', v: 'destruido' }, txt: 'Mãe Sepulcra destruída. Corvin pensa nos doentes do Lazareto e não diz se acha bom ou ruim.' },
        { se: { aspecto: 'velhice', v: 'destruido' }, txt: 'A Fiandeira destruída. "Ninguém mais morre de velho." Corvin olha as próprias mãos, rachadas de corda. "Que castigo."' },
        { se: { aspecto: 'cinza', v: 'destruido' }, txt: 'Ignar destruído. Corvin pergunta se Qal-Vitra finalmente apagou. Ninguém sabe dizer.' },
        { se: { aspecto: 'desalento', v: 'destruido' }, txt: 'Quando vocês falam do Menino Cinzento destruído, Corvin fica olhando o fogo. "Ele me visitava", diz, quase sem som. "Toda noite, por oito anos. Sentava no pé da cama." Depois muda de assunto.' },
        { se: { aspecto: 'mare', v: 'destruido' }, txt: 'Ondessa destruída. Corvin se levanta da mesa sem pedir licença e só volta muito depois, com os olhos vermelhos. "Oito anos tarde", é tudo o que diz.' },
        { se: { ou: [{ aspecto: 'guerra', v: 'acolhido' }, { aspecto: 'inverno', v: 'acolhido' }, { aspecto: 'traicao', v: 'acolhido' }, { aspecto: 'fome', v: 'acolhido' }, { aspecto: 'peste', v: 'acolhido' }, { aspecto: 'velhice', v: 'acolhido' }, { aspecto: 'cinza', v: 'acolhido' }, { aspecto: 'desalento', v: 'acolhido' }, { aspecto: 'mare', v: 'acolhido' }] }, txt: 'Um de vocês carrega um pedaço de alguma coisa por dentro agora. Corvin percebe antes de qualquer um contar: os corvos do telhado não pousam do lado da janela onde essa pessoa senta.' },
        { se: { ou: [{ aspecto: 'guerra', v: 'poupado' }, { aspecto: 'inverno', v: 'poupado' }, { aspecto: 'traicao', v: 'poupado' }, { aspecto: 'fome', v: 'poupado' }, { aspecto: 'peste', v: 'poupado' }, { aspecto: 'velhice', v: 'poupado' }, { aspecto: 'cinza', v: 'poupado' }, { aspecto: 'desalento', v: 'poupado' }, { aspecto: 'mare', v: 'poupado' }] }, txt: '"Vocês deixaram ir?", Corvin pergunta sobre a criatura que pouparam, e parece aliviado. "Às vezes é o mais difícil."' },
        { se: [H2_ILVANE, { imp: 'vida', v: 'morto' }], txt: 'Ilvane fica quieta muito tempo depois que vocês falam da Imperatriz da Seiva. "Minha mãe pagou trinta anos para aquela mulher", diz por fim. "Eu devia sentir alguma coisa. Só sinto cansaço."' },
        { se: [H2_ILVANE, { aspectosResolvidos: 1 }], txt: 'Ilvane não tira os olhos de vocês enquanto falam do Aspecto. Quando terminam, ela larga a agulha. "Então vocês viram um", diz. "Com os próprios olhos."' }
      ],
      op: [
        { t: 'Perguntar o que eles sabem e vocês não', ir: 'verdade' },
        { t: 'Exigir a verdade, agora, sem rodeios', ir: 'verdade' }
      ]
    },
    verdade: {
      txt: [
        'Corvin olha para Ilvane, ou para a cadeira vazia dela. E a verdade vem, enfim, inteira, entre o pão e o vinho.',
        'No Primeiro Mundo, a Morte era uma só. Uma rainha chamada Morwenna não quis entregar o filho e cortou a Morte em dez pedaços com uma adaga. Cada pedaço virou uma criatura com vontade própria, que só sabe levar de um jeito: Guerra, Inverno, Traição, Fome, Peste, Velhice, Cinza, Desalento, Maré, e um décimo que ninguém lembra. Quem morre do jeito errado não chega a lugar nenhum. Fica. Levanta.',
        'Depois do Corte, o mundo ficou sem chão. Quatro governantes humanos fizeram pactos e viraram Pilares. Ferro segura a Lei: promessas valem. Seiva segura a Vida: feridas fecham, coisas crescem. Espelhos segura a Memória: o passado continua existindo. Coral segura o Véu entre vivos e mortos. Cada um paga o pacto com uma atrocidade contra o próprio povo, todo ano, para sempre.',
        'Se um Pilar cai, a lei que ele segura enfraquece no mundo inteiro. Se os quatro caírem, Vaelmor acaba. E do que sobrar nasce outra coisa.'
      ],
      extra: [
        { se: H2_ILVANE, txt: 'Quem conta a parte da Morte é Ilvane, com a voz de quem reza. Quem conta a parte dos Pilares é Corvin, com a voz de quem acusa.' },
        { se: { flag: 'h_ilvane_fora' }, txt: 'Corvin conta tudo sozinho, e às vezes para no meio de uma frase, como se esperasse Ilvane completar.' },
        { se: { cont: ['h_saber', '>=', 6] }, txt: 'Nada daquilo é surpresa inteira para vocês. As dez mãos, a mulher de coroa raspada, as colunas do cronista: vocês já tinham as peças. Agora alguém só mostrou o desenho.' }
      ],
      fx: [{ flag: 'h_revelado' }, { soma: 'h_saber', v: 3 }, { missao: 'h_pilares', etapa: 3 }, { log: 'A verdade sobre o Corte, os Aspectos e os Quatro Pilares foi contada.' }],
      op: [
        { t: 'Perguntar sobre os pedaços da Morte', ir: 'aspectos' },
        { t: 'Perguntar o que acontece se os quatro caírem', ir: 'quatro' },
        { t: 'Ficar calado, digerindo', ir: 'ataque' }
      ]
    },
    aspectos: {
      txt: ['"Os Aspectos podem ser enfrentados", diz Corvin. "Por gente louca o bastante. Depois de vencido, um Aspecto pode ser destruído, e aquele jeito de morrer some do mundo, o que é bem mais estranho do que parece. Pode ser acolhido: um de vocês carrega o pedaço por dentro, com o poder e com a sombra. Ou pode ser poupado, deixado ir, às vezes com um acordo."'],
      extra: [{ se: H2_ILVANE, txt: '"Cada pedaço destruído é um pedaço que nunca mais volta para a Morte Una", diz Ilvane. "Lembrem disso antes de levantar a espada. E lembrem que eu não vou culpar vocês se levantarem."' }],
      op: [
        { t: 'Perguntar o que acontece se os quatro Pilares caírem', ir: 'quatro' },
        { t: 'Agradecer a verdade', ir: 'ataque' }
      ]
    },
    quatro: {
      txt: ['"O mundo acaba", diz Corvin, e a palavra sai leve. "E nasce outro, feito do que sobrar. Do que vocês deixarem de pé, do que vocês destruírem, de quem estiver vivo para lembrar." Ele gira o copo. "Ninguém sabe como seria. Talvez melhor."'],
      extra: [{ se: H2_ILVANE, txt: '"Talvez pior", corta Ilvane, seca. Os dois se olham por cima da mesa, e é a primeira vez que vocês os veem discordar de verdade.' }],
      op: [
        { t: 'Observar Corvin enquanto ele fala do fim', se: { semFlag: 'h_intu_fim' }, teste: { per: 'intuicao', cd: 14, quem: 'melhor' }, ok: 'quatro_intu', falha: 'ataque' },
        { t: 'Dizer que não querem o fim do mundo', ir: 'ataque' },
        { t: 'Dizer que talvez Corvin tenha razão', fx: [{ rep: 'sino', v: 1 }], ir: 'ataque' }
      ]
    },
    quatro_intu: {
      txt: ['Quando Corvin diz "talvez melhor", os olhos dele brilham como os de um homem diante de uma casa nova que ele mesmo construiu. Não é especulação. É planta de obra.'],
      fx: [{ flag: 'h_intu_fim' }, { soma: 'h_suspeita', v: 1 }],
      op: [
        { t: 'Guardar isso', ir: 'ataque' },
        { t: 'Perguntar se ele já pensou muito nisso', ir: 'quatro_pergunta' }
      ]
    },
    quatro_pergunta: {
      txt: ['"Todo dia", diz Corvin, sem hesitar. "Quem perdeu uma filha pensa todo dia em outro mundo." E é tão honesto que dói.'],
      op: [
        { t: 'Não responder', ir: 'ataque' },
        { t: 'Dizer a ele que sentem muito', fx: [{ flag: 'h_consolou_corvin' }], ir: 'ataque' }
      ]
    },
    ataque: {
      txt: ['Um vidro estoura. Pela janela entra uma pedra embrulhada num pano em chamas, e lá fora um sino de latão começa a tocar. "Ordem", diz Corvin, de pé, com o sino de mão já na mão. "Vieram atrás do badalo. Ou de mim. Fiquem perto."', 'Pela porta entram cultistas de capuz, e atrás deles um sineiro de túnica cinzenta com os olhos acesos de fé.'],
      op: [
        { t: 'Lutar ao lado de Corvin', luta: { inim: [['sineiro', 1], ['cultista', 4]], aliados: ['corvin'], ok: 'depois', titulo: 'A Ordem bate à porta' } },
        { t: 'Segurar a porta enquanto Corvin toca o sino dele', luta: { inim: [['sineiro', 1], ['cultista', 3]], aliados: ['corvin'], ok: 'depois', titulo: 'A Ordem bate à porta' } }
      ]
    },
    depois: {
      txt: ['Os cultistas caem como trigo. O sino de Corvin faz coisas que um sino de mão não devia fazer: cada badalada joga um homem contra a parede. No fim, só o sineiro ainda respira, encostado no batente, com um corte na barriga.', '"Deixem comigo", diz Corvin, ajoelhando-se ao lado dele. "Preciso saber quem mandou."'],
      op: [
        { t: 'Deixar Corvin sozinho com o moribundo', ir: 'sozinho' },
        { t: 'Ficar e ouvir', ir: 'ouvir' }
      ]
    },
    sozinho: {
      txt: ['Vocês esperam do lado de fora, recolhendo os corpos. Pela fresta da porta, dá para ver Corvin falando baixinho no ouvido do sineiro, e o sineiro segurando a mão dele.', 'Quando Corvin sai, enxugando as mãos, diz que o homem morreu sem falar nada. "Fanático até o fim." Atrás dele, pela fresta, o morto sorri.'],
      op: [
        { t: 'Olhar o sorriso do morto com atenção', teste: { per: 'intuicao', cd: 13, quem: 'melhor' }, ok: 'sorriso', falha: 'fim' },
        { t: 'Acreditar em Corvin', ir: 'fim' }
      ]
    },
    sorriso: {
      txt: ['Não é sorriso de fanático vencido. É sorriso de quem recebeu boa notícia. De quem foi perdoado. De quem ouviu, no último instante, a voz que esperava ouvir.'],
      fx: [{ soma: 'h_suspeita', v: 1 }],
      op: [
        { t: 'Guardar o que viu', ir: 'fim' },
        { t: 'Contar aos outros, longe de Corvin', ir: 'fim' }
      ]
    },
    ouvir: {
      txt: ['Corvin pergunta quem mandou. O sineiro olha para ele, e os olhos do homem se enchem de lágrimas. Ele não responde. Estende a mão e toca o rosto de Corvin como quem toca um santo.', 'Corvin segura o pulso dele, firme, e o tira do próprio rosto. "Descansa", diz. E o homem descansa.'],
      fx: [{ soma: 'h_suspeita', v: 1 }],
      op: [
        { t: 'Perguntar por que o homem tocou o rosto dele', ir: 'ouvir_pergunta' },
        { t: 'Não perguntar nada', ir: 'fim' }
      ]
    },
    ouvir_pergunta: {
      txt: ['"Fanáticos veem santo em tudo", diz Corvin, limpando o sangue da mão no casaco. "Esse aí deve ter me confundido com alguém." Ele não olha para vocês ao dizer isso.'],
      op: [
        { t: 'Aceitar', ir: 'fim' },
        { t: 'Não aceitar, mas calar', fx: [{ soma: 'h_suspeita', v: 1 }], ir: 'fim' }
      ]
    },
    fim: {
      txt: ['A noite termina com os mortos enterrados de bruços e o vinho que sobrou bebido no gargalo. Corvin os acompanha até a estrada, como sempre.', '"Agora vocês sabem", diz. "O que fazer com isso é de vocês. Só não deixem ninguém decidir por vocês. Nem eu."'],
      fx: [{ flag: 'h_reuniao1' }, { xp: 300 }],
      op: [
        { t: 'Partir com o peso do mundo nas costas', fim: true },
        { t: 'Prometer a Corvin que vão escolher bem', fx: [{ flag: 'h_prometeu_corvin' }], fim: true },
        { t: 'Perguntar a Corvin se ele já escolheu', ir: 'escolheu' }
      ]
    },
    escolheu: {
      txt: ['Corvin ri, e o riso dele é bonito. "Faz oito anos", diz. Depois ajeita o chapéu e volta para dentro.'],
      op: [
        { t: 'Partir', fim: true },
        { t: 'Ficar olhando a porta fechada', fim: true }
      ]
    }
  }
});

C.gatilho({ id: 'h_g_convite2', se: [{ flag: 'h_reuniao1' }, { semFlag: 'ato2' }, { semFlag: 'h_convite2' }, { ou: [{ aspectosResolvidos: 3 }, { pilaresCaidos: 1, aspectosResolvidos: 2 }, { nivel: 6 }] }], cena: 'h_convite2', uma: true });

C.cena('h_convite2', {
  t: 'Outro Bilhete',
  nos: {
    ini: {
      txt: ['O corvo dessa vez chega de noite e bica a janela até alguém abrir. O bilhete é só de Corvin, escrito com pressa: "Achei uma pista do Sineiro-Mor. Venham ao moinho. Tragam tudo o que têm. Não contem a ninguém."'],
      fx: [{ flag: 'h_convite2' }, { missao: 'h_pilares', etapa: 4 }],
      op: [
        { t: 'Guardar o bilhete', fim: true },
        { t: 'Reler a última linha mais uma vez', fim: true }
      ]
    }
  }
});

C.acao('moinho_corvos', { t: 'Ouvir a pista de Corvin', cena: 'h_reuniao2', se: [{ flag: 'h_convite2' }, { semFlag: 'h_reuniao2' }, { semFlag: 'ato2' }], ico: 'olho' });

C.cena('h_reuniao2', {
  t: 'A Pista de Corvin',
  nos: {
    ini: {
      txt: [
        'O moinho está diferente. As velas da mesa queimaram até o toco, e há mapas espalhados no chão, presos com tigelas. Corvin tem olheiras fundas e um sorriso grande demais.',
        '"Achei", diz, sem cumprimentar. "O Mor. Ou quase." Ele aponta um ponto no mapa, longe, no deserto de Sahrim. "Um gnomo do Arquivo de Areia. Compra lembranças de afogados há anos. A Ordem recebe dinheiro dele. Se derrubarmos o gnomo, a Ordem fica sem sino e sem voz."'
      ],
      extra: [
        { se: H2_ILVANE, txt: 'Ilvane está sentada num canto, de braços cruzados. Veio porque Corvin pediu. Não tira os olhos dele.' },
        { se: { pilaresCaidos: 1 }, txt: '"Um Pilar já caiu", diz Corvin, quase contente. "O mundo range. Dá para ouvir à noite, se ficar quieto."' },
        { se: { nao: { pilaresCaidos: 1 } }, txt: '"Nenhum Pilar caiu ainda", diz Corvin, olhando o mapa. "Ainda."' },
        { se: { aliado: 'teodric' }, txt: 'Corvin olha para Teodric, sentado à mesa com vocês, como quem olha o cão de guarda do vizinho.' },
        { se: { flag: 'h_teodric_inimigo' }, txt: '"Soube que o Inquisidor jurou caçar vocês", diz Corvin. "Homem honesto é o pior inimigo que existe. Ele nunca desiste por cansaço."' },
        { se: { flag: 'h_mara_aliada' }, txt: 'Quando vocês falam da Capitã Mara Cordasal, Corvin fica tenso. "Mara", repete. "Ainda tem aquela escuna?" E não pergunta mais nada.' },
        { se: { flag: 'h_farol_aceso' }, txt: '"Acenderam o farol da ilha?" Corvin fica branco como farinha. "Por quê? Quem pediu isso a vocês?"' }
      ],
      op: [
        { t: 'Perguntar como ele achou essa pista', ir: 'pista' },
        { t: 'Observar Corvin enquanto ele aponta o mapa', se: { semFlag: 'h_intu_pista' }, teste: { per: 'intuicao', cd: 15, quem: 'melhor' }, ok: 'pista_intu', falha: 'pista' },
        { t: 'Prometer ir atrás do gnomo', ir: 'promessa' }
      ]
    },
    pista: {
      txt: ['"Um sineiro preso falou, antes de morrer", diz Corvin. "E um corvo meu seguiu o dinheiro." Ele dobra o mapa com cuidado e entrega a vocês. "Não vou com vocês. Alguém tem que ficar de olho na vila. E no badalo."'],
      extra: [{ se: { item: 'badalo' }, txt: '"Aliás, o badalo", ele continua, com a mão aberta. "Deixem aqui. Vão para o deserto, para longe. Se o gnomo for mesmo o Mor, vocês estariam levando para ele o que ele mais quer."' }],
      op: [
        { t: 'Deixar o badalo com Corvin', se: { item: 'badalo' }, fx: [{ tira: 'badalo' }, { flag: 'h_badalo_corvin' }], ir: 'promessa' },
        { t: 'Guardar o badalo e o mapa', ir: 'promessa' },
        { t: 'Dizer que vão pensar', ir: 'promessa' }
      ]
    },
    pista_intu: {
      txt: ['{ator} já viu Corvin contar histórias. Ele conta bem. Mas essa ele conta olhando para as mãos, não para vocês, e o dedo que aponta Sahrim está longe demais de Brumafunda. É uma pista que manda vocês para o outro lado do mundo.', 'Para bem longe daqui.'],
      fx: [{ flag: 'h_intu_pista' }, { soma: 'h_suspeita', v: 2 }],
      op: [
        { t: 'Perguntar por que ele quer vocês tão longe', ir: 'longe' },
        { t: 'Fingir que acreditam', ir: 'promessa' }
      ]
    },
    longe: {
      txt: ['Corvin congela por um instante. Depois sorri. "Porque aqui é perigoso", diz. "E eu gosto de vocês." É verdade. {ator} sabe que é verdade. E é justamente isso que assusta.'],
      extra: [{ se: H2_ILVANE, txt: 'No canto, Ilvane descruza os braços devagar.' }],
      fx: [{ soma: 'h_suspeita', v: 1 }],
      op: [
        { t: 'Não pressionar mais', ir: 'promessa' },
        { t: 'Olhar para Ilvane', se: H2_ILVANE, ir: 'ilvane_olha' },
        { t: 'Dizer que vão ficar de olho nele também', ir: 'promessa' }
      ]
    },
    ilvane_olha: {
      txt: ['Ilvane não diz nada. Mas quando vocês saem, ela sai junto, e na curva da estrada aperta o braço de {lider} com força. "Eu vi também", sussurra. "Vou trancar a porta."'],
      fx: [{ flag: 'h_ilvane_avisada' }],
      op: [
        { t: 'Prometer voltar logo', ir: 'promessa' },
        { t: 'Dizer a ela que fuja se precisar', ir: 'promessa' }
      ]
    },
    promessa: {
      txt: ['Corvin acompanha vocês até a porta. Na soleira, segura o ombro de {lider}, como um pai faria. "Vocês são as melhores pessoas que eu conheci em oito anos", diz. "Lembrem que eu disse isso. Aconteça o que acontecer."'],
      fx: [{ flag: 'h_reuniao2' }, { missao: 'h_pilares', etapa: 5 }, { xp: 300 }],
      op: [
        { t: 'Dizer que ele também é', fim: true },
        { t: 'Perguntar o que ele acha que vai acontecer', ir: 'acontecer' },
        { t: 'Sair sem responder', fim: true }
      ]
    },
    acontecer: {
      txt: ['"O de sempre", diz Corvin. "Um sino vai tocar." E fecha a porta devagar.'],
      fx: [{ soma: 'h_suspeita', v: 1 }],
      op: [
        { t: 'Partir', fim: true },
        { t: 'Ficar um tempo olhando o moinho girar sem vento', fim: true }
      ]
    }
  }
});

/* =====================================================================
   RUMORES
   ===================================================================== */
C.rumor({ reg: 'brumafunda', txt: 'Dizem que a Capitã Mara Cordasal, no Porto dos Ossos, leva qualquer coisa para qualquer ilha, sem perguntar nome. Gente, inclusive. Principalmente gente pequena.', se: { flag: 'prologo_fim' } });
C.rumor({ reg: 'brumafunda', txt: 'Na Abadia da Morte Una, depois do brejo, os moribundos vão para morrer de verdade. Uma em três vezes dá certo, dizem as irmãs. As outras duas, pregam os tornozelos como todo mundo.' });
C.rumor({ reg: 'brumafunda', txt: 'O sineiro do Moinho dos Corvos caça a Ordem do Último Sino há oito anos. Ninguém sabe de onde ele veio. Uns dizem que do mar. Outros, que de dentro de um sino.', se: { semFlag: 'ato2' } });
C.rumor({ reg: 'brumafunda', txt: 'Na forca de quatro braços da Encruzilhada, enforcaram um cronista por mentir sobre os Imperadores. Dizem que ele ainda tenta falar.', se: [{ flag: 'prologo_fim' }, { semFlag: 'h_revelado' }] });
C.rumor({ reg: ['brumafunda', 'vale_putrido'], txt: 'Ferrumgard fica ao norte, depois da Paliçada de Vigia e da Vila da Forca Alta. É lá que mora o Imperador de Ferro, dentro de uma montanha. Quem vai pedir justiça costuma voltar pendurado.' });
C.rumor({ reg: ['vale_putrido', 'terra_magra'], txt: 'Seguindo para o leste, depois da Estalagem do Meio-Caminho, começa o deserto de Sahrim. A capital é a Cidade dos Mil Espelhos, onde se paga imposto em lembranças.' });
C.rumor({ reg: ['planicie_rubra', 'terra_magra'], txt: 'Além do Bosque dos Enforcados fica Coração-de-Seiva, a capital élfica dentro de uma árvore do tamanho de uma montanha. Os elfos bebem anos de gente nos banquetes.' });
C.rumor({ reg: ['brumafunda', 'mares_cinzentas'], txt: 'O Palácio Afogado da Imperatriz Morwenna fica no mar do sul. Só se chega de navio. A Capitã Mara Cordasal, do Porto dos Ossos, conhece o caminho.' });
C.rumor({ reg: 'mares_cinzentas', txt: 'Na Ilha do Farol, o farol nunca acende, por ordem da Imperatriz. Dizem que é para os barcos do Tributo não acharem o caminho de volta. A Capitã Mara Cordasal, do Porto dos Ossos, é a única que aceita levar alguém até lá.' });
C.rumor({ reg: 'durnhal', txt: 'Na Vila da Forca Alta, as execuções são às sextas, com feira e quentão. O Inquisidor Teodric Hale preside quando está na região. Dizem que ele nunca errou uma sentença, e que isso é o que mais assusta.', se: [{ flag: 'prologo_fim' }, { semFlag: 'h_teodric_morto' }, { semFlag: 'h_teo_e1' }] });
C.rumor({ reg: '*', txt: 'Pregadores de túnica cinzenta andam pelas estradas tocando sinos e dizendo que o mundo precisa acabar. O povo apedreja uns. Outros, o povo escuta.', se: [{ flag: 'prologo_fim' }, { semFlag: 'ato2' }] });
C.rumor({ reg: '*', txt: 'Os bilhetes da Ordem do Último Sino chegam amarrados na perna de corvos, dizem os que já desertaram. E quem deserta não dura muito.', se: [{ flag: 'prologo_fim' }, { nivel: 3 }, { semFlag: 'ato2' }] });
C.rumor({ reg: 'terra_magra', txt: 'Um homem da Ordem do Último Sino se escondeu na Estalagem do Meio-Caminho, onde ninguém mata ninguém. Está lá dentro há semanas. Lá fora, esperam por ele.', se: [{ flag: 'prologo_fim' }, { nivel: 3 }, { semFlag: 'ato2' }] });
