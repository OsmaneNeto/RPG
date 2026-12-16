/* Crônicas de Vaelmor — lugares do mundo aberto, parte 12: Vale Pútrido, comarca do Sangradouro.
   Ermida dos Flagelantes, Sanatório das Sangrias (missão l_m_sangrias, nv 4) e Tábua da Cal.
   Continua js/lugares_11.js, que tem as criaturas l_sangrias_enfermeiro e l_sangrias_sangrador. Prefixo l_. */
'use strict';
C.arquivo('lugares');

/* ======================================================================
   SANGRADOURO
   ====================================================================== */

/* ---------- Sanatório das Sangrias e a missão O Sangue dos Pobres ---------- */
C.pnj('l_sangrias_aurelio', { n: 'Doutor Aurélio Lavanda', desc: 'Doutor-diretor do Sanatório das Sangrias e dono das terras do fundo do Vale, compradas barato das famílias que ele mesmo tratou.' });
C.pnj('l_sangrias_policarpo', { n: 'Policarpo Margem', desc: 'Doador do Sanatório, com noventa e oito nós no cordão do braço. Fugiu do porão. A filha ficou para pagar o resto do contrato.' });
C.pnj('l_sangrias_laudelina', { n: 'Laudelina Margem', desc: 'Filha de Policarpo. Paga no porão do Sanatório o sangue que o pai deixou de dar.' });
C.pnj('l_sangrias_tiburcio', { n: 'Mestre-Sangrador Tibúrcio Lodão', desc: 'O braço direito do doutor-diretor, que mede as doações no porão. Conhece o peso de cada gota.' });
C.item('l_sangrias_livro', { n: 'Livro das Doações', k: 'chave', $: 0, desc: 'O livro-razão do porão do Sanatório: cada doador, cada gota, cada família que deve o que faltou. E, numa coluna à parte, para quem foi vendido cada frasco.' });

C.missao('l_m_sangrias', {
  n: 'O Sangue dos Pobres', tipo: 'secundaria', reg: 'vale_putrido', nv: 4, grupo: 'qualquer',
  desc: 'No porão do Sanatório das Sangrias, os pobres do Sangradouro pagam com sangue a saúde dos ricos do Lazareto. Laudelina Margem está lá embaixo, pagando a dívida do pai.',
  etapas: [
    'Achar um jeito de entrar no porão do Sanatório das Sangrias.',
    'Descer ao porão e encontrar Laudelina Margem.',
    'Decidir o destino dos doadores do porão.'
  ]
});

C.cena('l_sangrias', {
  t: 'O Jardim Corado',
  nos: {
    ini: {
      txt: [
        'O Sanatório das Sangrias é um casarão branco no fundo do Vale, o único lugar da região onde a lama não chega. Tem jardim de roseiras, um chafariz que canta, cortinas limpas nas janelas. Nas cadeiras de vime do gramado, os pacientes ricos do Lazareto tomam sol de manta no colo, com as bochechas vermelhas como maçãs. Saem daqui corados. Todo mundo sabe que saem.',
        'O doutor-diretor, Aurélio Lavanda, recebe {voces} no portão de avental branco e sorriso calmo. Tem as mãos mais limpas do Vale e fala baixo, como quem não quer acordar ninguém. — Viajantes cansados. Temos quartos, sopa, um tratamento de três dias que devolve a cor. A doação dos pobres sustenta a saúde de todos.',
        'Uma porta lateral bate. Um homem sai correndo do lado da lavanderia, descalço, de camisola, branco como a parede. No braço esquerdo, um cordão cheio de nós, e embaixo do cordão, furos de agulha em fila, como pontos de costura. Dois enfermeiros de avental vêm atrás, sem pressa, de porrete na mão. O homem cai de joelhos diante de {voces}.',
        '— Policarpo Margem — ele diz, sem fôlego. — Noventa e oito nós. Faltavam dois. Eu não aguentava mais dois. — Ele agarra a barra da roupa de {lider}. — Minha filha está lá embaixo. A lei do Sangradouro: quem foge, a família paga o que faltou. Ela está pagando os meus dois. E os dela.'
      ],
      fx: [{ flag: 'l_c_sangrias' }, { descobre: 'm2_flagelantes' }],
      op: [
        { t: 'Ficar entre Policarpo e os enfermeiros', teste: { per: 'intimidacao', cd: 13 }, ok: 'protegido', falha: 'briga' },
        { t: 'Perguntar ao doutor o que é essa lei', ir: 'doutor' },
        { t: 'Devolver Policarpo aos enfermeiros', ir: 'devolvido' },
        { t: 'Não se meter na casa dos outros e seguir viagem', fim: true }
      ]
    },
    doutor: {
      txt: [
        'Aurélio responde sem levantar a voz, enquanto os enfermeiros esperam. — Doação. Contrato assinado, com testemunha, cem doações em troca de comida, sal e a carroça de cevada da aldeia. Ele assinou. Recebeu. Faltam duas. — Ele olha Policarpo com pena verdadeira. — Sem o porão, o Lazareto não tem com que curar os seus. Sem o Lazareto, o Vale inteiro tosse. Eu não inventei a fome, senhores. Só dou a ela uma serventia.',
        'Policarpo, de joelhos, não diz nada. Só mostra o braço, os furos em fila, como quem mostra uma conta.'
      ],
      op: [
        { t: 'Ficar do lado de Policarpo', teste: { per: 'intimidacao', cd: 13 }, ok: 'protegido', falha: 'briga' },
        { t: 'Aceitar o argumento do doutor e devolver o homem', ir: 'devolvido' },
        { t: 'Pagar as duas doações que faltam, em moeda (20 po)', se: { ouro: 20 }, mostrar: 'O doutor aceita 20 po pelas duas doações', fx: [{ ouro: -20 }], ir: 'comprado' }
      ]
    },
    comprado: {
      txt: [
        'O doutor recebe as moedas com um aceno educado e faz uma anotação num caderno de capa verde. — As de Policarpo estão quitadas. — Os enfermeiros abaixam os porretes. — As da filha, naturalmente, continuam. Cada contrato é um contrato.',
        'Policarpo olha as moedas sumirem e entende antes de {voces}. A filha dele continua lá embaixo.'
      ],
      fx: [{ flag: 'l_sangrias_policarpo_quitado' }],
      op: [
        { t: 'Prometer a Policarpo tirar a filha dele do porão', fx: [{ missao: 'l_m_sangrias', etapa: 0 }], ir: 'promessa' },
        { t: 'Ir embora: já fizeram o que dava', fim: true }
      ]
    },
    protegido: {
      txt: [
        'Os enfermeiros param a três passos, olham {voces}, olham um para o outro, e o doutor levanta a mão, como quem afasta uma mosca. — Deixem. Ele vai voltar. Sempre voltam, por causa da família. — Aurélio volta para dentro do casarão, e as cortinas brancas se fecham atrás dele.',
        'Policarpo leva {voces} para trás da sebe de roseiras, onde os jardineiros jogam as bacias de cobre para lavar. A água das bacias é vermelha. — Ela se chama Laudelina. Cama sete, a da parede do poço. Desce gente pela lavanderia, pela escada dos pacientes e pela porta dos doadores. Pela porta dos doadores, todo mundo entra. Ninguém sai.'
      ],
      fx: [{ missao: 'l_m_sangrias', etapa: 0 }, { rep: 'povo', v: 1 }, { xp: 50 }],
      op: [
        { t: 'Prometer a Policarpo que Laudelina sai daquele porão', ir: 'promessa' },
        { t: 'Mandar Policarpo esconder-se na Ermida dos Flagelantes enquanto isso', fx: [{ flag: 'l_sangrias_policarpo_ermida' }], ir: 'promessa' }
      ]
    },
    briga: {
      txt: [
        'Os enfermeiros não se intimidam: já seguraram gente mais brava. Um deles pega Policarpo pelo cabelo raspado, o outro levanta o porrete na direção de {voces}. Nas cadeiras de vime, os pacientes ricos viram o rosto para o outro lado, com delicadeza.'
      ],
      op: [
        { t: 'Lutar contra os enfermeiros', luta: { inim: [['l_sangrias_enfermeiro', 3]], ok: 'protegido', fuga: 'devolvido' } },
        { t: 'Recuar e deixar que levem o homem', ir: 'devolvido' }
      ]
    },
    devolvido: {
      txt: [
        'Os enfermeiros levantam Policarpo pelos braços, com cuidado para não abrir os furos. Ele não grita. Olha para {voces} uma vez, de perto, como quem decora um rosto, e depois deixa os pés arrastarem até a porta lateral.',
        'O doutor agradece com uma reverência pequena e manda servir sopa a {voces}, por conta da casa. É uma sopa boa, grossa, de cevada, com um pedaço de morcela escura no fundo.'
      ],
      fx: [{ flag: 'l_sangrias_devolveu' }, { trevas: 1, em: 'lider' }, { rep: 'povo', v: -1 }],
      op: [
        { t: 'Comer a sopa', fx: [{ cura: '1d8', em: 'todos' }], fim: true },
        { t: 'Recusar a sopa e ir embora', fim: true },
        { t: 'Perguntar ao doutor de quem é a morcela', fx: [{ log: 'No Sanatório das Sangrias, a morcela dada aos doadores é feita de sangue de porco. O doutor faz questão de dizer. Ninguém pergunta duas vezes.' }], fim: true }
      ]
    },
    promessa: {
      txt: [
        'Policarpo amarra no pulso de {lider} um pedaço do cordão dele, com um nó só. No Sangradouro, cordão de doador se enterra com o dono, como medalha. Dado em vida, é outra coisa. — Para ela saber que fui eu que mandei.'
      ],
      op: [
        { t: 'Começar a pensar em como entrar no porão', fim: true },
        { t: 'Perguntar a Policarpo o que mais sabe do porão', fx: [{ log: 'No porão do Sanatório há vinte camas de ferro, um mestre-sangrador e um livro onde se anota cada gota e para quem ela foi vendida.' }], fim: true }
      ]
    }
  }
});
C.chegada('m2_sangrias', { cena: 'l_sangrias', uma: 1 });
C.rumor({ reg: ['vale_putrido', 'brumafunda'], txt: 'No fundo do Vale, a meio dia da Ponte das Redes, há um casarão branco onde os ricos do Lazareto se tratam e saem corados. O Sanatório das Sangrias. Os pobres do Sangradouro dizem que a cor deles vem de baixo, do porão.', descobre: 'm2_sangrias', se: { flag: 'l_c_ponte_redes' } });
C.rumor({ reg: ['vale_putrido', 'brumafunda'], txt: 'Dizem que o doutor do Sanatório das Sangrias paga ao Lazareto para as carroças dele passarem o cordão sem revista. O que vai nas carroças, ninguém sabe. O que volta delas, todo mundo sabe: cevada para as aldeias que mandam doadores.', se: [{ flag: 'l_c_sangrias' }, { missao: 'l_m_sangrias', estado: 'nova' }], missao: 'l_m_sangrias' });

C.cena('l_sangrias_retomar', {
  t: 'A Água Vermelha',
  nos: {
    ini: {
      txt: [
        'Atrás da sebe de roseiras do Sanatório, os jardineiros lavam as bacias de cobre num tanque. A água sai vermelha. Sentado na beira do tanque, Policarpo Margem, de novo de camisola, olha a água correr. Voltou, como o doutor disse que voltaria. Ainda não entrou.',
        '— Cama sete — ele diz, sem levantar os olhos. — A filha.'
      ],
      op: [
        { t: 'Prometer tirar Laudelina do porão', fx: [{ missao: 'l_m_sangrias', etapa: 0 }], fim: true },
        { t: 'Dizer que não podem ajudar', fim: true }
      ]
    }
  }
});
C.acao('m2_sangrias', { t: 'Procurar Policarpo atrás da sebe de roseiras', cena: 'l_sangrias_retomar', se: [{ flag: 'l_c_sangrias' }, { missao: 'l_m_sangrias', estado: 'nova' }], missao: 'l_m_sangrias', ico: 'fala' });

C.cena('l_sangrias_entrada', {
  t: 'Três Portas para o Porão',
  nos: {
    ini: {
      txt: [
        'O porão do Sanatório tem três entradas, como disse Policarpo. A escada dos pacientes, que desce do quarto de tratamento dos ricos e só abre por dentro. A janela da lavanderia, alta e estreita, por onde sobem os lençóis manchados. E a porta dos doadores, no pé do casarão, onde toda manhã os pobres do Sangradouro fazem fila de manga arregaçada, com o cordão de nós no braço.'
      ],
      op: [
        { t: 'Pagar o tratamento de três dias, como pacientes ricos (30 po)', se: { ouro: 30 }, mostrar: 'O tratamento custa 30 po', fx: [{ ouro: -30 }], ir: 'paciente' },
        { t: 'Entrar de madrugada pela janela da lavanderia', teste: { per: 'furtividade', cd: 13, quem: 'grupo' }, ok: 'janela', falha: 'pegos' },
        { t: 'Entrar na fila dos doadores, de manga arregaçada', ir: 'doador' }
      ]
    },
    paciente: {
      txt: [
        'O quarto de tratamento tem cortinas de renda, lençóis de linho e um cheiro de ferro que nenhuma flor disfarça. Às seis da tarde uma enfermeira traz um copo de vinho escuro, grosso, morno. — Para a cor — ela diz. O vinho tem gosto de moeda. {Voces} não bebe{m}, ou bebe{m} e se arrepende{m}.',
        'À meia-noite, a escada dos pacientes, no canto do quarto, fica destrancada por dentro, como sempre fica, para os enfermeiros subirem os frascos frescos. Lá embaixo, uma luz de vela e o barulho de muitas pessoas respirando devagar.'
      ],
      fx: [{ missao: 'l_m_sangrias', etapa: 1 }, { flag: 'l_sangrias_entrou_paciente' }],
      op: [
        { t: 'Descer agora', cena: 'l_sangrias_porao' },
        { t: 'Esperar a próxima noite', fim: true }
      ]
    },
    janela: {
      txt: [
        'A janela da lavanderia é estreita, e os lençóis de molho nas tinas lá embaixo estão cor de ferrugem. Ninguém vigia: quem vigiaria a roupa suja? Do outro lado da lavanderia, uma porta de ferro e, depois dela, uma escada que desce.',
        'Lá embaixo, uma luz de vela e o barulho de muitas pessoas respirando devagar.'
      ],
      fx: [{ missao: 'l_m_sangrias', etapa: 1 }, { flag: 'l_sangrias_entrou_janela' }],
      op: [
        { t: 'Descer agora', cena: 'l_sangrias_porao' },
        { t: 'Voltar outra noite', fim: true }
      ]
    },
    pegos: {
      txt: [
        'Uma tina vira com estrondo, e a água vermelha corre pelo chão de pedra até a porta. Um enfermeiro de vigia aparece com um lampião e um porrete, e grita por mais dois.'
      ],
      op: [
        { t: 'Calar os enfermeiros antes que acordem a casa', luta: { inim: [['l_sangrias_enfermeiro', 3]], ok: 'janela', fuga: 'fora' } },
        { t: 'Fugir pela janela', ir: 'fora' }
      ]
    },
    fora: {
      txt: [
        'O jardim do Sanatório fica para trás, com as roseiras e o chafariz. Lá dentro, as luzes se acendem uma a uma. Por uns dias, as janelas da lavanderia vão ter grade.'
      ],
      op: [
        { t: 'Tentar de novo outro dia', fim: true },
        { t: 'Pensar em outra porta', fim: true }
      ]
    },
    doador: {
      txt: [
        'A fila dos doadores anda devagar. Na porta, um escrivão de avental anota o nome, a aldeia e o tipo de braço. Quando chega a vez de {voces}, ele pede um só. — O porão está cheio. Um. Contrato de cem doações, com sal e cevada adiantados.',
        'Um de {voces} assina. A porta dos doadores se abre para uma escada estreita e úmida, e o cheiro de ferro sobe como um bafo.'
      ],
      op: [
        { t: 'Escolher quem desce como doador', fx: [{ dano: '2d6', t: 'necro', em: 'escolher' }, { flag: 'l_sangrias_entrou_doador' }, { missao: 'l_m_sangrias', etapa: 1 }], cena: 'l_sangrias_porao' },
        { t: 'Desistir e sair da fila', ir: 'ini' }
      ]
    }
  }
});
C.acao('m2_sangrias', { t: 'Procurar um jeito de entrar no porão do Sanatório', cena: 'l_sangrias_entrada', se: { missao: 'l_m_sangrias', etapa: 0 }, missao: 'l_m_sangrias', ico: 'porta' });
C.acao('m2_sangrias', { t: 'Descer ao porão do Sanatório', cena: 'l_sangrias_porao', se: { missao: 'l_m_sangrias', etapa: 1 }, missao: 'l_m_sangrias', ico: 'porta' });

C.cena('l_sangrias_porao', {
  t: 'O Porão',
  nos: {
    ini: {
      txt: [
        'O porão é comprido e baixo, caiado de branco e limpo como uma cozinha de rico. Vinte camas de ferro em duas fileiras. Em cada cama, um doador amarrado pelos tornozelos, com um tubo de junco preso no braço que goteja numa bacia de cobre no chão. As gotas caem em ritmo, como uma goteira. As pessoas não gemem. Já não têm sangue para gemer.',
        'No fundo, perto da parede do poço, a cama sete. Uma moça de cabelo raspado e lábios brancos, de olhos abertos. Laudelina Margem. No braço, um cordão com oito nós.',
        'Entre as camas anda um homem de avental impecável, com um caderno e uma pena, olhando cada bacia contra a luz. O Mestre-Sangrador Tibúrcio Lodão. Ele levanta os olhos para {voces} sem susto nenhum. — Visita no porão. Isso não está no livro.'
      ],
      extra: [{ se: { flag: 'l_sangrias_entrou_doador' }, txt: 'O tubo de junco ainda está no braço de quem entrou pela porta dos doadores. A cabeça gira um pouco, e as mãos tremem.' }],
      op: [
        { t: 'Atacar o mestre-sangrador e os enfermeiros', luta: { inim: [['l_sangrias_sangrador', 1], ['l_sangrias_enfermeiro', 2]], ok: 'livres', fuga: 'fuga' } },
        { t: 'Mostrar a Tibúrcio que {voces} {sao} quem sabe do livro e de para quem vai cada frasco', teste: { per: 'intimidacao', cd: 14 }, ok: 'acordo', falha: 'alarme' },
        { t: 'Tirar só Laudelina, em silêncio, pela parede do poço', teste: { per: 'furtividade', cd: 14, quem: 'melhor' }, ok: 'so_ela', falha: 'alarme' }
      ]
    },
    alarme: {
      txt: [
        'Tibúrcio não grita. Toca uma sineta de cobre que tem no cinto, três vezes. Lá em cima, passos. Ele fecha o caderno, guarda a pena atrás da orelha e tira da manga uma lanceta fina. — A casa vai lamentar.'
      ],
      op: [
        { t: 'Lutar', luta: { inim: [['l_sangrias_sangrador', 1], ['l_sangrias_enfermeiro', 3]], ok: 'livres', fuga: 'fuga' } },
        { t: 'Agarrar Laudelina e correr para a escada', ir: 'fuga' }
      ]
    },
    fuga: {
      txt: [
        'A escada é estreita, e a moça pesa pouco, quase nada. Os enfermeiros vêm atrás, mas o porão não pode ficar sem vigia e eles param no patamar. O jardim aparece de repente, com Laudelina nos braços de {lider}, e as roseiras arranham todo mundo.',
        'Atrás, no porão, as dezenove outras camas continuam gotejando.'
      ],
      fx: [{ flag: 'l_sangrias_laudelina_salva' }, { missao: 'l_m_sangrias', etapa: 2 }],
      op: [
        { t: 'Levar Laudelina até o pai', ir: 'so_ela_fim' },
        { t: 'Olhar para trás uma vez', ir: 'so_ela_fim' }
      ]
    },
    so_ela: {
      txt: [
        'O tubo de junco sai do braço de Laudelina com um estalo pequeno. Ela não diz nada, só olha o pedaço de cordão no pulso de {lider} e reconhece o nó do pai. Pela parede do poço sobe uma escada de ferro para a cozinha, e da cozinha se sai para a noite.',
        'Ninguém viu. Tibúrcio, de costas, continua olhando as bacias contra a luz. Amanhã de manhã vai anotar uma cama vazia no livro. E a família Margem vai dever o que faltou.'
      ],
      fx: [{ flag: 'l_sangrias_laudelina_salva' }, { missao: 'l_m_sangrias', etapa: 2 }],
      op: [
        { t: 'Levar Laudelina até o pai', ir: 'so_ela_fim' },
        { t: 'Voltar lá embaixo pelos outros dezenove', ir: 'ini' }
      ]
    },
    so_ela_fim: {
      txt: [
        'Policarpo espera na beira do tanque das bacias. Quando vê a filha, não corre: anda devagar, mostra as unhas, e só então, contra todos os costumes do Vale, a abraça. Os dois choram sem barulho nenhum.',
        'A lei do Sangradouro continua de pé: a família Margem deve o que faltou. Mas a família Margem está do lado de fora, e o lado de fora é grande.'
      ],
      fx: [{ rep: 'povo', v: 1 }, { xp: 300 }, { ouro: 10 }, { missao: 'l_m_sangrias', fim: 'concluida' }, { log: 'Laudelina Margem saiu do porão do Sanatório. Os outros dezenove ficaram.' }],
      op: [
        { t: 'Mandar os dois para longe do Sangradouro, pela Ponte das Redes', fim: true },
        { t: 'Deixar com eles o que sobrar de comida', se: { item: 'racao' }, mostrar: 'É preciso ter uma ração', fx: [{ tira: 'racao' }, { trevas: -1, em: 'lider' }], fim: true },
        { t: 'Ir embora sem esperar agradecimento', fim: true }
      ]
    },
    acordo: {
      txt: [
        'Tibúrcio escuta, imóvel, e quando {voces} termina{m} de falar ele abre o caderno numa página do fim. Ali, numa coluna à parte, estão os nomes dos compradores dos frascos: capitães, padres, mercadores do Lazareto. — Isso nunca foi segredo — diz. — É só uma coisa que ninguém quer ler em voz alta.',
        'Ele pesa {voces} com os olhos, como pesa uma bacia. — Levem a moça da cama sete e mais quem conseguir andar. Eu anoto que morreram. O livro aceita morto melhor do que aceita fugido. Em troca, ninguém lê a coluna do fim em praça nenhuma.'
      ],
      fx: [{ missao: 'l_m_sangrias', etapa: 2 }],
      op: [
        { t: 'Aceitar o acordo: Laudelina e os que andam', ir: 'acordo_feito' },
        { t: 'Exigir o livro também', teste: { per: 'intimidacao', cd: 15 }, ok: 'livro', falha: 'alarme' }
      ]
    },
    acordo_feito: {
      txt: [
        'Sete conseguem andar, apoiados uns nos outros. Laudelina é a primeira. Tibúrcio solta os tubos de junco ele mesmo, com mão de quem faz isso há vinte anos, e anota no livro, a cada um que sai: "Faleceu. Família quite."',
        'Os treze que não conseguem andar olham {voces} da cama. Ninguém diz nada. A goteira das bacias continua.'
      ],
      fx: [{ flag: 'l_sangrias_laudelina_salva' }, { flag: 'l_sangrias_acordo' }, { rep: 'povo', v: 1 }, { xp: 350 }, { missao: 'l_m_sangrias', fim: 'concluida' }, { log: 'Sete doadores saíram do porão do Sanatório dados por mortos, com as famílias quites. Treze ficaram.' }],
      op: [
        { t: 'Prometer aos treze que alguém vai voltar', fim: true },
        { t: 'Sair sem olhar para as camas', fim: true }
      ]
    },
    livro: {
      txt: [
        'Tibúrcio hesita pela primeira vez na vida. Depois arranca o livro do cinto e o entrega, com cuidado, como se entrega um recém-nascido. — Sem o livro, ninguém sabe quem deve o quê. As famílias ficam quites por falta de prova. — Ele limpa as mãos no avental. — E o doutor vai querer saber quem levou.'
      ],
      fx: [{ item: 'l_sangrias_livro' }],
      op: [
        { t: 'Descer com o livro e soltar os que conseguem andar', ir: 'livres' },
        { t: 'Sair com o livro e com Laudelina, antes que ele mude de ideia', ir: 'livres' }
      ]
    },
    livres: {
      txt: [
        'O porão fica em silêncio, a não ser pelas bacias. Um a um, os tubos de junco saem dos braços. Doze doadores conseguem ficar de pé, se apoiando nas camas. Oito não conseguem. Laudelina, da cama sete, é a que ajuda os outros a levantar.',
        'Agora é preciso decidir o que fazer com eles, e com o Sanatório. Lá fora, no pátio dos fundos, estão as carroças do doutor, as que passam o cordão sem revista. E na Ermida, a meia légua, os flagelantes juram há anos que vão limpar aquele porão com fogo.'
      ],
      fx: [{ flag: 'l_sangrias_laudelina_salva' }, { missao: 'l_m_sangrias', etapa: 2 }],
      op: [
        { t: 'Pôr os doadores nas carroças do doutor e tirá-los do Vale pelo cordão', teste: { per: 'enganacao', cd: 13 }, ok: 'carroças', falha: 'carroças_falha' },
        { t: 'Mandar chamar os flagelantes para cuidar do Sanatório', ir: 'fogo' },
        { t: 'Levar os que andam até a Ermida e voltar depois pelos outros oito', ir: 'ermida' }
      ]
    },
    'carroças': {
      txt: [
        'Os carroceiros do doutor estão acostumados a carregar coisas sem perguntar. Uma lona, uma ordem dita com segurança, uma moeda na mão do primeiro, e as três carroças saem pelo portão dos fundos antes do amanhecer, cheias de gente embrulhada em lençóis. No cordão, os soldados de Ferro olham o selo do Sanatório e abrem a passagem.',
        'Doze pessoas saem do Vale Pútrido deitadas onde costumam ir os frascos. Do outro lado, na estrada de Brumafunda, Laudelina é a primeira a descer, e a primeira a mostrar as unhas para {voces}, limpas.'
      ],
      fx: [{ flag: 'l_sangrias_doze_fora' }, { rep: 'povo', v: 2 }, { xp: 400 }, { ouro: 20 }, { missao: 'l_m_sangrias', fim: 'concluida' }, { log: 'Doze doadores do Sanatório das Sangrias saíram do Vale nas carroças do próprio doutor.' }],
      op: [
        { t: 'Voltar pelos oito que ficaram nas camas', fx: [{ trevas: -1, em: 'lider' }], fim: true },
        { t: 'Dar as carroças de presente aos doadores e seguir', fim: true },
        { t: 'Mandar um recado ao doutor: as carroças dele estão em Brumafunda', fim: true }
      ]
    },
    'carroças_falha': {
      txt: [
        'O carroceiro-chefe desconfia, chama o capataz, e o capataz chama o doutor. Aurélio Lavanda aparece no pátio de camisola branca, olha as carroças, olha os doadores embrulhados nos lençóis, e suspira como quem perde uma colheita.',
        '— Levem — diz, enfim. — Mas pelo portão da frente, a pé, e que todos vejam. Amanhã o Sangradouro inteiro vai saber que fugir do porão é possível, e as famílias vão perder a cevada. {Voces} decide{m} se isso é uma vitória.'
      ],
      fx: [{ flag: 'l_sangrias_a_pe' }, { rep: 'povo', v: 1 }, { xp: 350 }, { missao: 'l_m_sangrias', fim: 'concluida' }],
      op: [
        { t: 'Sair pelo portão da frente, devagar, com os doze', fim: true },
        { t: 'Dizer ao doutor que a cevada vai chegar por outro caminho', fim: true }
      ]
    },
    fogo: {
      txt: [
        'O Irmão-Mor da Ermida não precisa de muito para vir. Ao amanhecer, a procissão dos flagelantes chega ao portão do Sanatório cantando, de costas abertas e tochas na mão, com o chicote de São Flagelo na caixa de vidro à frente. Os enfermeiros fogem pela estrada. Os pacientes ricos fogem de camisola.',
        'O casarão branco queima com as cortinas limpas, as roseiras e o chafariz. Os doadores que conseguem andar assistem do gramado, embrulhados nos lençóis. Os penitentes, sangrando, abraçam um por um, molhados, febris, sem vinagre nenhum.'
      ],
      fx: [{ flag: 'l_sangrias_queimado' }, { trevas: 1, em: 'lider' }, { rep: 'igreja', v: 1 }, { rep: 'povo', v: 1 }, { xp: 350 }, { missao: 'l_m_sangrias', fim: 'concluida' }, { log: 'Os flagelantes queimaram o Sanatório das Sangrias. A febre andou com a procissão pelo gramado.' }],
      op: [
        { t: 'Tirar os doadores do meio dos penitentes', fim: true },
        { t: 'Assistir até o telhado cair', fim: true },
        { t: 'Ir embora antes que a fumaça chegue ao Lazareto', fim: true }
      ]
    },
    ermida: {
      txt: [
        'A meia légua de caminho leva a noite inteira, com doze pessoas sem sangue apoiadas umas nas outras. Na Ermida dos Flagelantes, o Irmão-Mor recebe os doadores na porta com pão e vinagre, como manda o costume, e os deita no chão da capela, debaixo das cruzes baixas.',
        'Quando {voces} volta{m} ao Sanatório pelos outros oito, as camas estão vazias e lavadas, e o porão cheira a cal. Tibúrcio anota alguma coisa no livro e não levanta os olhos.'
      ],
      fx: [{ flag: 'l_sangrias_doze_ermida' }, { rep: 'povo', v: 1 }, { rep: 'igreja', v: 1 }, { xp: 350 }, { missao: 'l_m_sangrias', fim: 'concluida' }, { log: 'Doze doadores do Sanatório foram para a Ermida dos Flagelantes. Os oito que não andavam não estavam mais nas camas na volta.' }],
      op: [
        { t: 'Perguntar a Tibúrcio onde estão os oito', fim: true },
        { t: 'Não perguntar nada e ir embora', fim: true }
      ]
    }
  }
});

/* ---------- Ermida dos Flagelantes ---------- */
C.pnj('l_flagelantes_egidio', { n: 'Irmão-Mor Egídio', desc: 'Chefe dos Penitentes da Febre. Carrega à frente da procissão o chicote de São Flagelo numa caixa de vidro.' });
C.pnj('l_flagelantes_fulgencio', { n: 'Fulgêncio', desc: 'Penitente jovem que caiu na porta da Ermida, de unhas pretas.' });

C.cena('l_flagelantes', {
  t: 'Os que Limpam',
  nos: {
    ini: {
      txt: [
        'A Ermida dos Flagelantes é uma capela de pedra cercada por um campo de cruzes baixas, tão baixas que mal passam do joelho, uma para cada penitente morto na estrada. Na porta, a procissão se forma: quarenta homens e mulheres de costas nuas, cobertas de vergões antigos e novos, de chicote de tiras na mão. À frente, numa caixa de vidro, vai o chicote de São Flagelo, preto de sangue velho.',
        'O Irmão-Mor Egídio, um homem magro de olhos muito acesos, fala para a procissão e para {voces} ao mesmo tempo. — A febre é castigo. O sangue lava. O Sanatório chupa o sangue dos pobres para vender saúde aos ricos, e nós damos o nosso de graça, para limpar o Vale inteiro. — Os penitentes respondem em coro: — Os que limpam não param.',
        'Nesse momento, um rapaz da terceira fila cai de joelhos, depois de cara no chão. Fulgêncio. Tem as costas em carne viva e as unhas das duas mãos pretas da raiz à ponta. A procissão inteira o olha. O Irmão-Mor também. — Levantem o irmão. Ele vai conosco. Os que limpam não param.',
        'No Sangradouro todo mundo sabe a lei: quem dá abrigo a um flagelante doente é obrigado a seguir a procissão por uma lua. E todo mundo sabe também que, por onde a procissão passa, a febre vai atrás.'
      ],
      fx: [{ flag: 'l_c_flagelantes' }],
      op: [
        { t: 'Abrigar Fulgêncio na Ermida, e pagar o preço da lei', ir: 'abrigo' },
        { t: 'Dizer ao Irmão-Mor, diante de todos, que a procissão é a febre andando', teste: { per: 'religiao', cd: 14 }, ok: 'parada', falha: 'seguem' },
        { t: '[Medicina] Mostrar a todos as unhas de Fulgêncio e o que elas querem dizer', teste: { per: 'medicina', cd: 13 }, ok: 'parada', falha: 'seguem' },
        { t: 'Deixar a procissão partir com o rapaz', ir: 'seguem' }
      ]
    },
    abrigo: {
      txt: [
        'O Irmão-Mor sorri, contente, como quem ganha mais penitentes de graça. — A lei é a lei. Uma lua com os que limpam. — Fulgêncio é deitado num banco da capela, debaixo de um pano molhado, e uma penitente velha fica com ele, de chicote no colo.',
        'A procissão parte cantando, e {voces} segue{m} atrás, de pés descalços, como manda o costume, por um dia inteiro de estrada e lama, entre o cheiro de sangue e o de vinagre. À noite, o Irmão-Mor dispensa {voces} do resto da lua, porque gente de fora não chicoteia, e quem não chicoteia, diz ele, não serve para limpar nada.'
      ],
      fx: [{ flag: 'l_flagelantes_abrigou' }, { dias: 1 }, { dano: '1d4', t: 'cort', em: 'todos' }, { rep: 'igreja', v: 1 }, { rep: 'povo', v: 1 }, { xp: 80 }],
      op: [
        { t: 'Voltar à Ermida para ver Fulgêncio', ir: 'fulgencio' },
        { t: 'Seguir viagem com os pés em carne viva', fim: true }
      ]
    },
    fulgencio: {
      txt: [
        'Fulgêncio ainda respira, de olhos fechados, com a penitente velha passando um pano de vinagre na testa dele. Ele não vai melhorar. Mas vai morrer num banco, debaixo de um teto, sem andar por aldeia nenhuma.',
        'Quando morrer, a velha vai arrancar as unhas dele e queimá-las num caco de telha, longe do corpo, como se faz no Vale. Já deixou o caco separado.'
      ],
      op: [
        { t: 'Ficar um pouco com os dois', fx: [{ trevas: -1, em: 'ator' }], fim: true },
        { t: 'Deixar umas moedas para o vinagre da velha (2 po)', se: { ouro: 2 }, mostrar: 'São 2 po', fx: [{ ouro: -2 }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Ir embora', fim: true }
      ]
    },
    parada: {
      txt: [
        'A voz de {ator} cobre a procissão, e os penitentes param de cantar para ouvir. As unhas de Fulgêncio passam de mão em mão, de longe, na ponta de uma vara. Os que olham para elas olham depois para as próprias costas abertas, e para as dos vizinhos, e para as cruzes baixas.',
        'O Irmão-Mor não se convence. Mas a procissão se convence por ele: os penitentes guardam os chicotes, um a um, e sentam no campo de cruzes. Egídio fica de pé sozinho, com a caixa de vidro nos braços, e diz, sem raiva: — Quarenta dias. Depois os que limpam voltam.'
      ],
      fx: [{ flag: 'l_flagelantes_parada' }, { rep: 'povo', v: 2 }, { rep: 'igreja', v: -1 }, { xp: 120 }, { log: 'A procissão dos Penitentes da Febre parou por quarenta dias.' }],
      op: [
        { t: 'Ajudar a deitar Fulgêncio dentro da capela', fim: true },
        { t: 'Ir embora antes que o Irmão-Mor mude de ideia', fim: true }
      ]
    },
    seguem: {
      txt: [
        'O Irmão-Mor ergue a caixa de vidro. Dois penitentes levantam Fulgêncio pelos braços, as costas dele pingando, e a procissão sai cantando pela estrada das aldeias do sul. Os que limpam não param.',
        'Nas aldeias, as famílias fecham as janelas com pano molhado e deixam na porta um pão e um balde de vinagre. Em três dias, duas dessas aldeias vão ter gente de unhas pretas.'
      ],
      fx: [{ flag: 'l_flagelantes_seguiram' }],
      op: [
        { t: 'Seguir a procissão de longe, por um tempo', fim: true },
        { t: 'Ir na direção contrária', fim: true },
        { t: 'Deixar pão e vinagre na porta da Ermida, como fazem as famílias', fx: [{ rep: 'povo', v: 1 }], fim: true }
      ]
    }
  }
});
C.chegada('m2_flagelantes', { cena: 'l_flagelantes', uma: 1 });
C.rumor({ reg: 'vale_putrido', txt: 'Perto do Sanatório das Sangrias fica a Ermida dos Flagelantes, de onde sai a procissão dos Penitentes da Febre. Eles juram que o sangue lava o Vale. As famílias, quando os ouvem cantar, fecham as janelas com pano molhado.', descobre: 'm2_flagelantes', se: { flag: 'l_c_sangrias' } });

/* ---------- Tábua da Cal ---------- */
C.pnj('l_tabua_martim', { n: 'Martim Salgado', desc: 'Viúvo de um dia, acusado de bruxaria na Tábua da Cal por ter assado um bolo de mel para a mulher que morria.' });
C.pnj('l_tabua_zilda', { n: 'Zilda Valado', desc: 'Vizinha de Martim Salgado e acusadora dele na Tábua da Cal.' });
C.pnj('l_tabua_celso', { n: 'Padre Celso Gris', desc: 'Padre do tribunal da cal. Antes de cada sentença, pergunta quem fala pelo acusado.' });

C.cena('l_tabua_cal', {
  t: 'Quem Fala por Ele?',
  nos: {
    ini: {
      txt: [
        'A Tábua da Cal é uma prancha comprida de carvalho estendida por cima de uma vala de cal viva, que fumega branca e chia quando chove. Num dos lados da vala, a aldeia inteira, a um braço de distância uns dos outros, de pano de vinagre no rosto. Do outro, o padre do tribunal, Celso Gris, de estola preta, com a mão no cabo de uma alavanca de ferro presa à ponta da tábua.',
        'No meio da prancha, de pé, um homem de meia-idade, de mãos amarradas na frente. Martim Salgado. A mulher dele morreu ontem, de febre, de manhã. Na véspera, ela pediu uma coisa só: bolo de mel. Ele assou. O cheiro correu a rua inteira. No Vale, cheiro de bolo é cheiro de febre chegando.',
        '— Chamou a Senhora do Bolo para a rua — acusa a vizinha, Zilda Valado, de dedo esticado. — Agora a mulher dele vai levantar corada, e as nossas casas vão atrás. — A aldeia murmura. Ninguém sabe se é verdade. Todo mundo tem medo de que seja.',
        'O padre limpa a garganta e faz a pergunta que a lei manda fazer antes de qualquer sentença: — Quem fala por ele?'
      ],
      fx: [{ flag: 'l_c_tabua_cal' }],
      op: [
        { t: 'Falar por Martim: um bolo para quem está morrendo não é bruxaria', teste: { per: 'persuasao', cd: 13 }, ok: 'absolvido', falha: 'virada' },
        { t: '[Religião] Lembrar ao padre que nenhuma escritura chama pão de feitiço', teste: { per: 'religiao', cd: 12 }, ok: 'absolvido', falha: 'virada' },
        { t: 'Perguntar à vizinha o que ela ganha se Martim cair na cal', teste: { per: 'intuicao', cd: 12 }, ok: 'acusadora', falha: 'virada' },
        { t: 'Ficar em silêncio, como o resto da aldeia', ir: 'virada' }
      ]
    },
    absolvido: {
      txt: [
        'A aldeia escuta. Alguém lembra, baixo, que a própria mãe pediu sopa doce no último dia. Outro lembra do pai. O padre espera que todos terminem de lembrar, e depois tira a mão da alavanca. — Alguém falou por ele. A lei está cumprida.',
        'Martim desce da tábua andando de lado, devagar, porque as pernas não obedecem. Do outro lado da vala, Zilda Valado vira as costas e vai embora antes de todo mundo. Ninguém a segue.'
      ],
      fx: [{ flag: 'l_tabua_martim_absolvido' }, { rep: 'povo', v: 1 }, { xp: 90 }],
      op: [
        { t: 'Ajudar Martim a enterrar a mulher, de bruços, como manda o costume', ir: 'enterro' },
        { t: 'Mostrar as unhas a Martim e seguir viagem', fim: true }
      ]
    },
    enterro: {
      txt: [
        'A mulher de Martim não levanta, nem naquela noite nem na seguinte. Ele queima as unhas dela num caco de telha, longe do corpo, e planta um pé de alho no lugar onde ela dormia. Depois oferece a {voces} a única coisa que sobrou na casa: uma fatia do bolo de mel, dura, fria, com cheiro só de mel.',
        '— Ela comeu duas mordidas — diz. — Disse que estava bom.'
      ],
      fx: [{ trevas: -1, em: 'lider' }],
      op: [
        { t: 'Aceitar a fatia e comer ali mesmo, na frente dele', fx: [{ cura: '1d6', em: 'ator' }], fim: true },
        { t: 'Recusar com delicadeza e deixar o bolo para ele', fim: true }
      ]
    },
    acusadora: {
      txt: [
        'A pergunta pega Zilda desprevenida, e ela olha, sem querer, para a casa de Martim, do outro lado da rua. É a única da aldeia com forno de tijolo. A aldeia inteira segue o olhar dela até o forno, e o murmúrio muda de lado.',
        'O padre Celso tira a mão da alavanca devagar. — Um forno não é motivo de sentença. Nem para ele, nem para ela. — Martim desce da tábua. Zilda fica onde está, sozinha, com todo mundo a um braço de distância dela, de um jeito diferente.'
      ],
      fx: [{ flag: 'l_tabua_martim_absolvido' }, { flag: 'l_tabua_zilda_exposta' }, { rep: 'povo', v: 1 }, { xp: 100 }],
      op: [
        { t: 'Deixar a aldeia decidir o que fazer com Zilda', fim: true },
        { t: 'Pedir ao padre que ninguém mais suba na tábua por causa de um cheiro', fim: true }
      ]
    },
    virada: {
      txt: [
        'O silêncio dura o tempo de uma respiração. Depois o padre Celso Gris empurra a alavanca. A ponta da tábua sobe, e Martim Salgado escorrega pela prancha, de pé, sem gritar, até a cal.',
        'A cal recebe com um chiado comprido e um vapor branco. Martim se debate, agarrado com as mãos amarradas à beira da tábua, a pele dos braços já ficando branca e mole. Ainda está vivo. A aldeia recua um passo, junta.'
      ],
      op: [
        { t: 'Pular na beira da vala e puxar Martim pela corda das mãos', teste: { atr: 'for', cd: 14, quem: 'melhor' }, ok: 'puxado', falha: 'perdido', falhaFx: [{ dano: '2d6', t: 'acido', em: 'ator' }] },
        { t: 'Desviar os olhos, como a aldeia faz', ir: 'perdido' }
      ]
    },
    puxado: {
      txt: [
        'A corda arde nas mãos, a cal salta nas botas e no rosto, mas Martim sai da vala inteiro, branco da cintura para baixo, com a pele dos braços em casca, vivo. A aldeia não ajuda, mas também não impede. O padre olha {voces}, olha a alavanca, e decide que a lei já foi cumprida uma vez naquela manhã.',
        'Martim não consegue falar. Mostra as unhas, limpas, as únicas coisas do corpo dele que a cal não tocou.'
      ],
      fx: [{ flag: 'l_tabua_martim_puxado' }, { dano: '1d6', t: 'acido', em: 'ator' }, { rep: 'povo', v: 1 }, { xp: 100 }],
      op: [
        { t: 'Lavar a pele dele com vinagre e água fervida', fx: [{ trevas: -1, em: 'ator' }], fim: true },
        { t: 'Levar Martim até a Vila dos Bicos, para os médicos', fx: [{ descobre: 'm2_bicos' }], fim: true }
      ]
    },
    perdido: {
      txt: [
        'Martim para de se debater. A cal fecha por cima, devagar, com um último chiado. A aldeia espera mais um pouco, de pano de vinagre no rosto, e depois volta para casa em fila, cada um a um braço do outro.',
        'Zilda Valado é a última a sair. Ela olha para a casa de Martim, do outro lado da rua, a única com forno de tijolo. Amanhã, provavelmente, ela vai pedir a casa ao padre.'
      ],
      fx: [{ flag: 'l_tabua_martim_morto' }, { trevas: 1, em: 'lider' }, { log: 'Martim Salgado caiu na cal da Tábua por ter assado um bolo para a mulher que morria. Ninguém falou por ele.' }],
      op: [
        { t: 'Ir embora pela estrada da Contadoria', fim: true },
        { t: 'Ficar até a cal parar de fumegar', fim: true },
        { t: 'Cuspir na porta de Zilda ao passar', fx: [{ rep: 'povo', v: -1 }], fim: true }
      ]
    }
  }
});
C.chegada('m2_tabua_cal', { cena: 'l_tabua_cal', uma: 1 });
C.rumor({ reg: 'vale_putrido', txt: 'Na Tábua da Cal, entre a Contadoria e as Fossas, julgam-se as acusações de bruxaria do Vale numa prancha por cima da cal viva. Antes da sentença, o padre pergunta quem fala pelo acusado. Quase sempre ninguém fala.', descobre: 'm2_tabua_cal', se: { flag: 'l_c_contadoria' } });
