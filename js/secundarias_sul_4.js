/* Crônicas de Vaelmor — missões secundárias do sul, parte 4: Cinzal. Prefixo s_. */
'use strict';
C.arquivo('secundarias_sul');

/* ======================================================================
   CINZAL (nível 5 a 8)
   ====================================================================== */
const S_CINZA_DESTRUIDA = 'Desde que o Rei-Cinza foi destruído, o fogo não mata mais ninguém em Vaelmor. Os queimados de Qal-Vitra continuam ardendo, mas agora é só fogo: dói, consome, e não leva a lugar nenhum.';

C.pnj('s_dulcina', { n: 'Dulcina Vidrada', desc: 'Chefe dos catadores do Posto da Brasa. Metade do rosto virou vidro; a outra metade sorri por ela.' });
C.monstro('s_catador', { n: 'Catador do Posto', tipo: 'humanoide', nd: '1/2', ca: 13, pv: 22, m: [1, 2, 1, 0, 0, 0], res: ['fogo'],
  ac: [{ n: 'Gancho de Ferro', a: 4, d: '1d8+2', t: 'perf' }, { n: 'Tenaz em Brasa', a: 4, d: '1d4+2', t: 'cont', x: [{ d: '1d4', t: 'fogo' }] }], ouro: '2d8',
  desc: 'Gente queimada que vive de vasculhar Qal-Vitra atrás de ouro derretido.' });

/* ---------- A Brasa que Fala — caçada a monstro (nível 5) ---------- */
C.pnj('s_pio', { n: 'Pio', desc: 'Catador de dezesseis anos. A Brasa que Fala o soltou uma vez, e ele não esqueceu.' });
C.pnj('s_ismar', { n: 'Ismar, o Ourives', desc: 'Ourives de Qal-Vitra que queima há trezentos anos. Queima as mãos de quem arranca os anéis dos seus.' });
C.monstro('s_brasa_fala', { n: 'Ismar, a Brasa que Fala', tipo: 'morto-vivo', nd: '4', ca: 14, pv: 85, m: [3, 2, 3, 2, 1, 2], imu: ['fogo', 'ven'], cimu: ['envenenado', 'amedrontado'], chefe: 1,
  multi: ['Mãos de Ourives', 'Mãos de Ourives'],
  ac: [{ n: 'Mãos de Ourives', a: 6, d: '1d10+3', t: 'cont', x: [{ d: '1d6', t: 'fogo' }] }, { n: 'Ouro Derretido', sv: 'des', cd: 14, d: '4d6', t: 'fogo', meia: 1, alvos: 2, rec: 5, c: ['queimando', 2] }],
  ouro: '4d10', desc: 'Um homem alto feito de brasa, com uma coroa de ouro derretido escorrendo pela testa.' });
C.item('s_anel_ourives', { n: 'Anel do Ourives', k: 'acessorio', vantPer: ['investigacao'], magico: 1, $: 400, desc: 'Anel de casamento que Ismar fez para a própria mulher. Vantagem em Investigação.' });

C.missao('s_brasa_fala', {
  n: 'A Brasa que Fala', tipo: 'secundaria', reg: 'cinzal', nv: 5, grupo: 'qualquer',
  desc: 'Os catadores do Posto da Brasa pagam pela cabeça de um queimado que fala e queima as mãos deles.',
  etapas: ['Rastrear a Brasa que Fala nas ruas de Qal-Vitra.', 'Encontrar a Casa dos Ourives.', 'Voltar ao Posto da Brasa e acertar contas com Dulcina Vidrada.']
});

C.cena('s_brasa_ini', {
  t: 'O Contrato de Dulcina',
  nos: {
    ini: {
      txt: [
        'No Posto da Brasa todo mundo tem queimadura. As tendas são de lona encerada e telha velha, e o chão estala de cinza. Os catadores voltam de Qal-Vitra ao anoitecer com sacos de vidro derretido e, às vezes, com um fio de ouro.',
        'Dulcina Vidrada recebe os estrangeiros na tenda maior. Metade do rosto dela é vidro liso, onde o fogo a beijou; a outra metade sorri por ela.',
        '— Trezentas peças pela cabeça da Brasa que Fala. Um queimado alto, de coroa. Fala, pensa e mata meu pessoal. Sete numa lua, todos achados com as mãos queimadas até o osso. — Ela bate a unha no vidro do rosto. — Queimado não pensa. Esse pensa. Isso é ruim para o negócio.'
      ],
      extra: [{ se: { aspecto: 'cinza', v: 'destruido' }, txt: S_CINZA_DESTRUIDA }],
      op: [
        { t: 'Aceitar o contrato', fx: [{ missao: 's_brasa_fala', etapa: 0 }], ir: 'pio' },
        { t: 'Recusar', fim: true }
      ]
    },
    pio: {
      txt: [
        'Na saída da tenda, um catador de dezesseis anos puxa a manga de quem passa. Chama-se Pio e tem as mãos enfaixadas até os cotovelos.',
        '— Ela me pegou uma vez, a Brasa. Eu estava sozinho na Rua dos Ourives. Ela olhou para as minhas mãos e disse: essas ainda não. E me soltou. — Ele engole seco. — Perguntem para a Dulcina o que os outros sete estavam fazendo quando ela pegou eles.'
      ],
      op: [
        { t: 'Perguntar a Pio o que os outros sete estavam fazendo', fx: [{ flag: 's_brasa_pio_falou' }], fim: true },
        { t: 'Dizer a Pio que guarde isso para ele', fim: true },
        { t: 'Contar a Dulcina o que o garoto disse', fx: [{ trevas: 1, em: 'escolher' }, { flag: 's_brasa_pio_delatado' }], fim: true }
      ]
    }
  }
});

C.cena('s_brasa_rastro', {
  t: 'As Ruas em Brasa',
  nos: {
    ini: {
      txt: [
        'Qal-Vitra queima há trezentos anos. As ruas são de vidro derretido, liso como gelo, e as estátuas das praças são pessoas que pararam no meio de um grito. O ar treme de calor.',
        'Num muro, alguém escreveu com carvão, em letra antiga: AINDA ESTAMOS AQUI.'
      ],
      op: [
        { t: 'Seguir o rastro de vidro pisado até a Rua dos Ourives', teste: { per: 'sobrevivencia', cd: 14 }, ok: 'colheita', falha: 'brasas' },
        { t: 'Ir direto pela rua principal, sem rastro nenhum', ir: 'brasas' }
      ]
    },
    brasas: {
      txt: 'O rastro se perde num largo onde o chão ferve. As brasas do largo se levantam do chão como cães acordando.',
      op: [{ t: 'Lutar', luta: { inim: [['brasa_viva', 3], ['inquieto_chamas', 1]], ok: 'colheita', fuga: 'recua' } },
        { t: 'Correr pelo largo fervente antes que as brasas cerquem', fx: [{ dano: '2d6', t: 'fogo', em: 'aleatorio' }], ir: 'colheita' }]
    },
    recua: {
      txt: 'A retirada pelas ruas de vidro custa pele e fôlego. A Rua dos Ourives vai continuar lá amanhã.',
      op: [
        { t: 'Esfriar as queimaduras na cinza fria', fim: true },
        { t: 'Voltar ao Posto e beber água até doer', fim: true }
      ]
    },
    colheita: {
      txt: [
        'Na esquina da Rua dos Ourives, quatro catadores trabalham. Prenderam uma queimada no chão com correntes encharcadas, que chiam e soltam vapor. Ela se debate sem voz.',
        'Um deles segura a mão dela com uma tenaz. O outro corta. O anel de ouro derretido sai com o dedo junto, e o dedo vai para o saco também, porque tem ouro dentro. A queimada não morre. Não pode.',
        'O chefe da turma vê os estrangeiros e acena, simpático. — Quer ajudar? A Dulcina paga por dedo.'
      ],
      op: [
        { t: 'Expulsar os catadores e soltar a queimada', luta: { inim: [['s_catador', 4], ['capitao_bandido', 1]], ok: 'soltou' } },
        { t: 'Mandar que soltem a queimada', teste: { per: 'intimidacao', cd: 15 }, ok: 'soltou', falha: 'briga' },
        { t: 'Deixar os catadores trabalharem e perguntar onde fica a Brasa', ir: 'segue' }
      ]
    },
    briga: {
      txt: 'O chefe da turma ri e puxa o gancho. — Contrato da Dulcina não dá direito de mandar em ninguém.',
      op: [{ t: 'Lutar', luta: { inim: [['s_catador', 4], ['capitao_bandido', 1]], ok: 'soltou' } },
        { t: 'Largar a ideia e perguntar onde fica a Brasa', ir: 'segue' }]
    },
    soltou: {
      txt: 'As correntes saem com um chiado. A queimada se arrasta pelo vidro, segurando a mão sem dedos contra o peito. Antes de sumir num portal, ela olha para trás e aponta uma casa de cúpula rachada no fim da rua: a Casa dos Ourives.',
      fx: [{ flag: 's_brasa_soltou' }, { rep: 'povo', v: 1 }, { missao: 's_brasa_fala', etapa: 1 }],
      op: [{ t: 'Ir até a Casa dos Ourives', cena: 's_brasa_casa' },
        { t: 'Seguir a direção que ela apontou', cena: 's_brasa_casa' },
        { t: 'Olhar a mão sem dedos dela até ela sumir', cena: 's_brasa_casa' }]
    },
    segue: {
      txt: 'O chefe da turma aponta com o gancho uma casa de cúpula rachada no fim da rua. — A Casa dos Ourives. Ela fica lá com a família dela. Tem ouro lá dentro que dá para comprar o Posto inteiro. Boa caçada.',
      fx: [{ flag: 's_brasa_viu' }, { missao: 's_brasa_fala', etapa: 1 }],
      op: [{ t: 'Ir até a Casa dos Ourives', cena: 's_brasa_casa' },
        { t: 'Passar pela queimada acorrentada sem olhar', cena: 's_brasa_casa' },
        { t: 'Perguntar ao chefe da turma quanto vale um dedo', cena: 's_brasa_casa' }]
    }
  }
});

C.cena('s_brasa_casa', {
  t: 'A Casa dos Ourives',
  nos: {
    ini: {
      txt: [
        'A Casa dos Ourives era a sede de uma guilda. Agora é uma oficina de fantasmas em chamas: uma dúzia de queimados sentados nas bancadas, martelando ouro derretido por hábito, sem fazer nada com ele.',
        'No fundo, de pé, está a Brasa que Fala. Um homem alto, todo brasa, com uma coroa de ouro derretido escorrendo pela testa como suor. Ele não ataca. Olha para as mãos de quem entrou.',
        '— Vieram pela minha cabeça — ele diz, com voz de forja — ou pelos meus dedos?'
      ],
      extra: [{ se: { flag: 's_brasa_soltou' }, txt: 'A queimada solta na rua está encostada na parede, sem dedos. Ismar já sabe o que aconteceu na esquina.' }],
      op: [
        { t: 'Lutar contra a Brasa que Fala', luta: { inim: [['s_brasa_fala', 1], ['inquieto_chamas', 2]], ok: 'morto', fuga: 'recua' } },
        { t: 'Ouvir o que ele tem a dizer', ir: 'fala' }
      ]
    },
    recua: {
      txt: 'A Casa dos Ourives fica para trás, com o martelar das bancadas. Ismar não persegue ninguém. Ele espera.',
      op: [
        { t: 'Voltar ao Posto sem a cabeça e sem resposta', fim: true },
        { t: 'Ficar ouvindo o martelar das bancadas mais um pouco', fim: true }
      ]
    },
    fala: {
      txt: [
        '— Meu nome é Ismar. Fui ourives. Fiz os anéis de casamento de meia Qal-Vitra, e o da minha mulher, que está ali, na terceira bancada. Há trezentos anos queimamos. Não morremos, não dormimos, não paramos.',
        '— Os seus catadores arrancam os anéis que eu fiz. Com os dedos. Eu queimo as mãos deles. Parece justo. — A coroa escorre. — Eu paro quando eles pararem.'
      ],
      op: [
        { t: 'Prometer que a colheita de queimados vai acabar', se: { semFlag: 's_brasa_soltou' }, teste: { per: 'persuasao', cd: 15 }, ok: 'promessa', falha: 'furia' },
        { t: 'Prometer que a colheita de queimados vai acabar', se: { flag: 's_brasa_soltou' }, teste: { per: 'persuasao', cd: 15, vant: true }, ok: 'promessa', falha: 'furia' },
        { t: 'Pedir a coroa dele para enganar Dulcina', ir: 'coroa' },
        { t: 'Atacar enquanto ele fala', luta: { inim: [['s_brasa_fala', 1], ['inquieto_chamas', 2]], ok: 'morto', fuga: 'recua' } }
      ]
    },
    furia: {
      txt: 'Ismar ri, e o riso é um estalo de lenha. — Promessa de vivo. Já ouvi trezentos anos delas. — As bancadas param de martelar.',
      op: [{ t: 'Lutar', luta: { inim: [['s_brasa_fala', 1], ['inquieto_chamas', 2]], ok: 'morto', fuga: 'recua' } },
        { t: 'Recuar até a rua', ir: 'recua' }]
    },
    promessa: {
      txt: [
        'Ismar olha muito tempo. Depois tira do próprio dedo um anel de ouro que não derreteu, porque foi a última coisa que ele fez antes do fogo, e o põe na mão de quem prometeu. Queima sem ferir.',
        '— Era o par do da minha mulher. Se a promessa quebrar, eu venho buscar.'
      ],
      fx: [{ flag: 's_brasa_promessa' }, { item: 's_anel_ourives' }, { missao: 's_brasa_fala', etapa: 2 }],
      op: [
        { t: 'Pôr o anel no dedo', fim: true },
        { t: 'Guardar o anel num pano, longe da pele', fim: true }
      ]
    },
    coroa: {
      txt: [
        'Ismar entende antes de terminar a frase. Tira a coroa da cabeça, e ela sai com um pedaço de testa em brasa. — Leve. Diga que eu acabei. Eu fico quieto por um tempo.',
        '— Mas se eles continuarem cortando, eu volto. Com ou sem coroa.'
      ],
      fx: [{ flag: 's_brasa_coroa' }, { missao: 's_brasa_fala', etapa: 2 }],
      op: [
        { t: 'Embrulhar a coroa e sair sem pressa', fim: true },
        { t: 'Prometer a Ismar que a coroa volta', fim: true }
      ]
    },
    morto: {
      txt: [
        'Ismar cai entre as bancadas, e os queimados param de martelar todos ao mesmo tempo. Ele não morre. Fica no chão, ardendo, com a cabeça separada do corpo, e a boca ainda se mexe.',
        'A cabeça vai para o saco. Pesa como uma bigorna e esquenta as costas de quem a carrega a estrada inteira.'
      ],
      fx: [{ flag: 's_brasa_morto' }, { missao: 's_brasa_fala', etapa: 2 }],
      op: [
        { t: 'Fechar a boca da cabeça com um pano', fim: true },
        { t: 'Deixar a boca falar sozinha no saco', fim: true }
      ]
    }
  }
});

C.cena('s_brasa_volta', {
  t: 'As Contas do Posto',
  nos: {
    ini: {
      txt: 'Dulcina Vidrada espera na tenda maior, com os catadores mais velhos em volta e uma balança de ouro em cima da mesa.',
      extra: [{ se: { flag: 's_brasa_promessa' }, txt: 'O anel de Ismar queima no dedo, sem ferir, como um lembrete.' },
        { se: { flag: 's_brasa_pio_delatado' }, txt: 'Pio não está na tenda. Os catadores dizem que Dulcina o mandou para a Rua das Fornalhas, sozinho.' },
        { se: { flag: 's_brasa_pio_falou' }, txt: 'Pio contou o que os sete faziam quando a Brasa os pegou: estavam com tenazes na mão, na Rua dos Ourives.' }],
      op: [
        { t: 'Entregar a cabeça de Ismar', se: { flag: 's_brasa_morto' }, ir: 'paga' },
        { t: 'Mostrar a coroa de ouro derretido como prova', se: { flag: 's_brasa_coroa' }, teste: { per: 'enganacao', cd: 15 }, ok: 'paga_coroa', falha: 'desmascara' },
        { t: 'Exigir o fim da colheita de queimados vivos', se: { flag: 's_brasa_promessa' }, ir: 'exige' },
        { t: 'Propor a Dulcina uma colheita grande na Casa dos Ourives', se: { semFlag: 's_brasa_morto' }, fx: [{ trevas: 2, em: 'escolher' }], ir: 'colheita' },
        { t: 'Dizer a Dulcina que a Brasa sumiu e não há cabeça', teste: { per: 'enganacao', cd: 15 }, ok: 'sem_cabeca', falha: 'sem_cabeca' },
        { t: 'Devolver o contrato e dizer que não vai cumprir', ir: 'sem_cabeca' }
      ]
    },
    paga: {
      txt: [
        'Dulcina pesa a cabeça na balança, por hábito. A boca de Ismar ainda se mexe. Ela paga trezentas peças e manda pôr a cabeça num pote de água, na entrada do Posto, para quem passar ver.',
        'Na semana seguinte, as turmas de catadores voltam à Rua dos Ourives. A Casa dos Ourives não tem mais quem a guarde.'
      ],
      fx: [{ ouro: 300 }, { missao: 's_brasa_fala', fim: 'concluida' }, { xp: 500 }],
      op: [
        { t: 'Contar as peças em cima da balança', fim: true },
        { t: 'Olhar a cabeça no pote ao sair do Posto', fim: true }
      ]
    },
    paga_coroa: {
      txt: 'Dulcina pesa a coroa e sorri com a metade que sorri. — Vale mais que a cabeça. — Paga trezentas peças. Ismar fica quieto por um tempo, como prometeu. As turmas voltam à Rua dos Ourives. Ele vai voltar também.',
      fx: [{ ouro: 300 }, { flag: 's_brasa_enganou' }, { missao: 's_brasa_fala', fim: 'concluida' }, { xp: 500 }],
      op: [
        { t: 'Contar as peças em cima da balança', fim: true },
        { t: 'Sair antes que ela pese mais alguma coisa', fim: true }
      ]
    },
    desmascara: {
      txt: 'Dulcina vira a coroa na mão e para de sorrir. — Ninguém tira a coroa de quem caiu. Só de quem deu. — Ela estala os dedos, e os catadores mais velhos puxam os ganchos.',
      op: [{ t: 'Lutar', luta: { inim: [['s_catador', 4], ['capitao_bandido', 1]], ok: 'motim' } },
        { t: 'Gritar para os catadores o que acontece na Rua dos Ourives', ir: 'exige' }]
    },
    exige: {
      txt: [
        'Dulcina escuta a exigência com a balança parada. — Acabar com a colheita? A colheita é o Posto. Sem ela, a gente vira expulso, e expulso morre na duna.',
        'Mas os catadores em volta ouvem também, e alguns olham para as próprias mãos. Pio está na porta da tenda.'
      ],
      op: [
        { t: 'Falar aos catadores, por cima da cabeça de Dulcina', teste: { per: 'persuasao', cd: 14 }, ok: 'motim', falha: 'desmascara' },
        { t: 'Ameaçar Dulcina diante de todos', teste: { per: 'intimidacao', cd: 16 }, ok: 'cede', falha: 'desmascara' }
      ]
    },
    motim: {
      txt: [
        'Metade dos catadores larga os ganchos. A outra metade fica com Dulcina, e depois de pouco tempo fica sem ela. O Posto da Brasa escolhe outro chefe na mesma noite: Pio, com as mãos enfaixadas e a voz tremendo.',
        '— Ouro de chão a gente cata — ele diz. — Ouro de gente, não. Nem de queimado.',
        'Vai ser um Posto mais pobre. Ismar, na Casa dos Ourives, volta a martelar.'
      ],
      fx: [{ flag: 's_brasa_pacto' }, { rep: 'povo', v: 2 }, { missao: 's_brasa_fala', fim: 'concluida' }, { xp: 500 }],
      op: [
        { t: 'Apertar as mãos enfaixadas de Pio', fim: true },
        { t: 'Ir embora antes que alguém se arrependa', fim: true }
      ]
    },
    cede: {
      txt: 'Dulcina mede quem a ameaça, depois os catadores que olham, e solta a balança. — Ouro de chão, então. Até os estrangeiros irem embora. — Ninguém acredita no fim da frase, mas por um tempo ninguém corta dedo nenhum.',
      fx: [{ flag: 's_brasa_tregua' }, { rep: 'povo', v: 1 }, { missao: 's_brasa_fala', fim: 'concluida' }, { xp: 500 }],
      op: [
        { t: 'Lembrar a Dulcina que Ismar conta os dedos', fim: true },
        { t: 'Sair sem acreditar nela', fim: true }
      ]
    },
    colheita: {
      txt: [
        'Dulcina sorri com a metade que sorri. — Uma colheita grande. A Casa inteira.',
        'Três dias depois, quarenta catadores entram na Rua dos Ourives com correntes molhadas. Os queimados da Casa não fogem: não sabem fazer outra coisa a não ser martelar. Ismar luta, e cai, e é acorrentado como os outros.',
        'A colheita dura dois dias. O Posto da Brasa nunca foi tão rico. A parte de quem deu a ideia é de quatrocentas peças.'
      ],
      fx: [{ ouro: 400 }, { flag: 's_brasa_colheita' }, { rep: 'povo', v: -1 }, { missao: 's_brasa_fala', fim: 'concluida' }, { xp: 500 }],
      op: [
        { t: 'Contar as quatrocentas peças', fim: true },
        { t: 'Não voltar à Rua dos Ourives para ver', fim: true }
      ]
    },
    sem_cabeca: {
      txt: [
        'Dulcina rasga o contrato sem pressa. — Sem cabeça, sem peça. — Ela vira para os catadores mais velhos e manda dobrar as turmas da Rua dos Ourives. Ninguém olha mais para os estrangeiros.'
      ],
      fx: [{ missao: 's_brasa_fala', fim: 'concluida' }, { xp: 300 }],
      op: [
        { t: 'Sair da tenda sem olhar para trás', fim: true },
        { t: 'Avisar que Ismar conta cada dedo', fim: true }
      ]
    }
  }
});

C.acao('posto_brasa', { t: 'Ler o contrato de Dulcina Vidrada', cena: 's_brasa_ini', missao: 's_brasa_fala', se: { missao: 's_brasa_fala', estado: 'nova' }, ico: 'luta' });
C.acao('qal_vitra', { t: 'Rastrear a Brasa que Fala até a Rua dos Ourives', cena: 's_brasa_rastro', missao: 's_brasa_fala', se: { missao: 's_brasa_fala', etapa: 0 }, ico: 'olho' });
C.acao('qal_vitra', { t: 'Voltar à Casa dos Ourives', cena: 's_brasa_casa', missao: 's_brasa_fala', se: { missao: 's_brasa_fala', etapa: 1 }, ico: 'porta' });
C.acao('posto_brasa', { t: 'Voltar à tenda de Dulcina', cena: 's_brasa_volta', missao: 's_brasa_fala', se: { missao: 's_brasa_fala', etapa: 2 }, ico: 'fala' });
C.rumor({ reg: 'cinzal', txt: 'Dulcina Vidrada paga trezentas peças pela cabeça de uma brasa que fala. Dizem que ela só queima as mãos de quem corta dedo de queimado.', se: { missao: 's_brasa_fala', estado: 'nova' } });

/* ---------- Os que Queimam Demais — escolta (nível 6) ---------- */
C.pnj('s_melina', { n: 'Melina Sal', desc: 'Catadora com queimadura demais. Quer ser salgada antes de levantar, para o filho não ver.' });
C.pnj('s_davi', { n: 'Davi', desc: 'Filho de Melina, nove anos. Pergunta se a mãe vai virar estrela.' });
C.pnj('s_salomao', { n: 'Velho Salomão', desc: 'Guardião do Forno Frio. Salga os mortos para que durmam, e cobra pelo sal.' });
C.monstro('s_estatua_sal', { n: 'Guardião de Sal', tipo: 'constructo', nd: '2', ca: 15, pv: 45, m: [3, -1, 3, -4, 0, -5], vul: ['cont'], imu: ['ven', 'psi', 'fogo'], cimu: ['envenenado', 'amedrontado', 'dominado'],
  ac: [{ n: 'Pancada de Sal', a: 5, d: '2d6+3', t: 'cont', c: ['cego', 1, 'con', 12] }], ouro: '0', desc: 'Um morto salgado que Salomão ensinou a ficar de pé.' });

C.missao('s_expulsos', {
  n: 'Os que Queimam Demais', tipo: 'secundaria', reg: 'cinzal', nv: 6, grupo: 'qualquer',
  desc: 'Melina foi expulsa do Posto da Brasa porque vai levantar. Quer chegar ao Forno Frio antes disso, com o filho ao lado.',
  etapas: ['Sair do Posto da Brasa com Melina e Davi.', 'Atravessar as dunas negras até o Forno Frio.', 'Entregar Melina ao sal.', 'Decidir o destino de Davi.']
});

C.cena('s_exp_portao', {
  t: 'O Portão do Posto',
  nos: {
    ini: {
      txt: [
        'No portão do Posto da Brasa, os catadores empurram para fora os que têm queimadura demais. É lei: quem queima demais levanta depois de morto, e levantar dentro do Posto é proibido.',
        'Hoje é Melina Sal, trinta anos, com dois terços do corpo em carne viva por baixo das ataduras. Ela ainda fala, ainda anda, ainda segura a mão do filho com a mão boa. Davi tem nove anos e não chora, porque ela pediu.',
        '— Forno Frio — ela diz, para quem quiser ouvir. — Dois dias de duna. O velho Salomão salga os mortos para eles dormirem. Eu não quero que ele me veja levantar.'
      ],
      extra: [{ se: { aspecto: 'cinza', v: 'destruido' }, txt: 'Desde que o Rei-Cinza foi destruído, queimadura não mata mais. Melina não vai morrer disso. Vai só arder, para sempre. Ela quer o sal mesmo assim: o sal faz dormir.' }],
      op: [
        { t: 'Levar Melina e Davi até o Forno Frio', fx: [{ missao: 's_expulsos', etapa: 0 }], ir: 'amaro' },
        { t: 'Deixá-los ir sozinhos', fim: true }
      ]
    },
    amaro: {
      txt: 'Antes da partida, um catador velho chamado Amaro passa por Melina e enfia na mão dela o cantil de água dele, a ração de três dias. Vai embora depressa, antes que alguém veja e conte para Dulcina. Na duna, água é a única moeda que ninguém aceita emprestada.',
      fx: [{ missao: 's_expulsos', etapa: 1 }],
      op: [{ t: 'Entrar nas dunas negras', cena: 's_exp_dunas' },
        { t: 'Dividir a própria água com Amaro antes de partir', fx: [{ rep: 'povo', v: 1 }], cena: 's_exp_dunas' },
        { t: 'Ajeitar Melina no trenó e partir', cena: 's_exp_dunas' }]
    }
  }
});

C.cena('s_exp_dunas', {
  t: 'As Dunas Negras',
  nos: {
    ini: {
      txt: [
        'As dunas do Cinzal são de cinza grossa, preta, que escorrega sob as botas. Melina vai num trenó de lona, puxado por turnos. Davi caminha ao lado e conta os passos em voz baixa.',
        'No horizonte, as ruínas de Qal-Vitra brilham laranja. Ao norte, a estrada velha da cidade corta caminho entre as dunas.'
      ],
      op: [
        { t: 'Seguir pelas cristas, longe da estrada velha', teste: { per: 'sobrevivencia', cd: 15, quem: 'grupo' }, ok: 'longe', falha: 'rapinas' },
        { t: 'Ir pelo caminho curto, pela estrada velha', ir: 'rapinas' }
      ]
    },
    longe: {
      txt: 'As cristas são lentas e cansativas, mas vazias. Ao longe, na estrada velha, um grupo de homens mascarados espera com tenazes ao lado de uma fogueira. Não veem o trenó passar.',
      op: [
        { t: 'Seguir em silêncio até escurecer', ir: 'noite' },
        { t: 'Contar a Davi uma história para ele não olhar a fogueira', ir: 'noite' }
      ]
    },
    rapinas: {
      txt: [
        'Cinco homens com máscaras de couro e tenazes na cintura saem de trás de uma duna. Rapinas: vivem dos expulsos do Posto, que andam pela duna com dentes de ouro e anéis que não conseguiram vender.',
        'O chefe deles aponta Melina com a tenaz. — A boca dela tem ouro. Deixem a boca, e o resto pode seguir.'
      ],
      op: [
        { t: 'Lutar contra os Rapinas', luta: { inim: [['bandido', 5], ['capitao_bandido', 1]], ok: 'noite' } },
        { t: 'Pagar para passar (80 po)', se: { ouro: 80 }, mostrar: 'Precisa de 80 po.', fx: [{ ouro: -80 }], ir: 'pago' },
        { t: 'Deixar Melina arrancar ela mesma o dente de ouro e entregar', ir: 'dente' }
      ]
    },
    pago: {
      txt: 'O chefe dos Rapinas conta as moedas e dá passagem com uma mesura de deboche. Melina não olha para eles.',
      op: [
        { t: 'Responder à mesura com outra', ir: 'noite' },
        { t: 'Gravar o rosto do chefe na memória', ir: 'noite' }
      ]
    },
    dente: {
      txt: 'Melina pede a faca de alguém. Arranca o dente sozinha, sem um som, e o joga na cinza aos pés do chefe dos Rapinas. Davi vira o rosto. Os Rapinas deixam passar. Ninguém fala até a noite.',
      fx: [{ flag: 's_exp_dente' }],
      op: [
        { t: 'Segurar a mão boa de Melina', ir: 'noite' },
        { t: 'Prometer aos Rapinas que vai voltar por eles', ir: 'noite' }
      ]
    },
    noite: {
      txt: [
        'Na primeira noite, Melina começa a arder por dentro. As ataduras esquentam, e por baixo delas a pele brilha como carvão quando alguém sopra. Ela morde um pano para não gritar e assustar o filho.',
        'Davi segura a mão boa dela e pergunta, baixinho, se a mãe vai virar estrela, como diz a canção dos catadores.'
      ],
      op: [
        { t: 'Cuidar das queimaduras de Melina', teste: { per: 'medicina', cd: 14 }, ok: 'alivio', falha: 'piora' },
        { t: 'Deixar Davi segurar a mão dela e não fazer nada', ir: 'piora' }
      ]
    },
    alivio: {
      txt: 'Água do cantil de Amaro, cinza fria nas bordas das feridas, ataduras trocadas. O brilho por baixo da pele diminui. Melina dorme uma hora, e acorda lúcida.',
      fx: [{ flag: 's_exp_lucida' }],
      op: [
        { t: 'Deixar Davi dormir encostado na mãe', ir: 'davi' },
        { t: 'Ficar de vigia a noite inteira', ir: 'davi' }
      ]
    },
    piora: {
      txt: 'Nada do que se faz resolve. O brilho cresce até os ombros. Melina para de morder o pano porque já não tem força para morder. De madrugada, ela já não reconhece a voz do filho.',
      fx: [{ flag: 's_exp_piora' }],
      op: [
        { t: 'Falar com Melina mesmo assim', ir: 'davi' },
        { t: 'Tirar Davi de perto dela', ir: 'davi' }
      ]
    },
    davi: {
      txt: 'Davi ainda espera a resposta sobre a estrela.',
      op: [
        { t: 'Dizer a verdade a ele', fx: [{ flag: 's_exp_verdade' }], ir: 'brasas' },
        { t: 'Dizer que sim, que ela vai virar estrela', ir: 'brasas' }
      ]
    },
    brasas: {
      txt: 'O calor de Melina atrai coisas na escuridão. Brasas vivas rolam pelas dunas na direção do acampamento, como mariposas buscando lampião.',
      op: [{ t: 'Proteger o acampamento', luta: { inim: [['brasa_viva', 4]], ok: 'manha' } },
        { t: 'Apagar a fogueira e levar o trenó para longe do brilho', fx: [{ dano: '1d6', t: 'fogo', em: 'aleatorio' }], ir: 'manha' }]
    },
    manha: {
      txt: 'Na segunda tarde, o horizonte fica branco. Uma cratera de sal no meio das dunas negras, e no centro dela um forno de tijolo, frio.',
      fx: [{ missao: 's_expulsos', etapa: 2 }],
      op: [{ t: 'Descer até o Forno Frio', cena: 's_exp_forno' },
        { t: 'Dizer a Melina que chegaram', cena: 's_exp_forno' }]
    }
  }
});

C.cena('s_exp_forno', {
  t: 'O Forno Frio',
  nos: {
    ini: {
      txt: [
        'O Forno Frio é uma salina antiga no fundo de uma cratera. Em volta do forno, fileiras de montes de sal, cada um do tamanho de uma pessoa deitada. Debaixo deles, os mortos que foram salgados dormem. Nenhum levanta.',
        'O Velho Salomão sai do forno apoiado num cajado. É cego de sal, com os olhos brancos como a cratera. — Salgar custa — diz, antes de qualquer pergunta. — Sal não cai do céu. Cem peças. Ou o menino fica e trabalha para mim até pagar. Dez anos, mais ou menos.'
      ],
      extra: [
        { se: { flag: 's_exp_piora' }, txt: 'Melina já quase não fala. Os olhos dela brilham laranja por trás das pálpebras fechadas.' },
        { se: { flag: 's_exp_lucida' }, txt: 'Melina escuta o preço e aperta a mão de Davi com força.' }
      ],
      op: [
        { t: 'Perguntar a Salomão se ele cobra também dos mortos', ir: 'preco' },
        { t: 'Olhar as fileiras de montes de sal', ir: 'preco' }
      ]
    },
    preco: {
      txt: 'Salomão espera, com o cajado fincado no sal.',
      op: [
        { t: 'Pagar as cem peças', se: { ouro: 100 }, mostrar: 'Precisa de 100 po.', fx: [{ ouro: -100 }], ir: 'salga' },
        { t: 'Convencer Salomão a salgar de graça', se: { semFlag: 's_exp_t1' }, fx: [{ flag: 's_exp_t1' }], teste: { per: 'persuasao', cd: 15 }, ok: 'salomao_cede', falha: 'salomao_nega' },
        { t: 'Obrigar Salomão a salgar', ir: 'forca' },
        { t: 'Deixar Davi como aprendiz de Salomão', fx: [{ trevas: 1, em: 'escolher' }, { flag: 's_davi_forno' }], ir: 'salga' }
      ]
    },
    salomao_cede: {
      txt: 'Salomão vira os olhos brancos para Davi. — Eu salguei meu filho aqui, há quarenta anos. Ele tinha a idade dela. — Fica quieto um tempo. — Uma pá de sal quem joga é o menino. Esse é o preço.',
      op: [
        { t: 'Dar a pá a Davi', ir: 'salga' },
        { t: 'Perguntar o nome do filho de Salomão', ir: 'salga' }
      ]
    },
    salomao_nega: {
      txt: 'Salomão bate o cajado no chão. — Sem sal, sem sono. Todo mundo que chega aqui tem uma história triste. O sal não liga para histórias.',
      op: [
        { t: 'Dizer que o sal também não liga para dinheiro', ir: 'preco' },
        { t: 'Calar e pensar em outra saída', ir: 'preco' }
      ]
    },
    forca: {
      txt: 'Salomão não se assusta. Bate o cajado três vezes, e dois montes de sal se levantam da fileira, com a forma de gente e o peso de pedra.',
      op: [{ t: 'Lutar contra os guardiões de sal', luta: { inim: [['s_estatua_sal', 2]], ok: 'forca_fim' } },
        { t: 'Baixar as armas e voltar a negociar', ir: 'preco' }]
    },
    forca_fim: {
      txt: 'Os guardiões voltam a ser montes de sal espalhados. Salomão abaixa o cajado. — Salgo — diz. — Mas que fique dito: salgar à força não dá sono bom.',
      op: [
        { t: 'Dizer que sono ruim é melhor que nenhum', ir: 'salga' },
        { t: 'Ajudar a recolher o sal espalhado', ir: 'salga' }
      ]
    },
    salga: {
      txt: [
        'Melina deita numa cova rasa de sal, do lado de fora da fileira. Ela pede para ver o céu uma última vez, e o céu do Cinzal é cinza e laranja, sem estrela nenhuma.',
        'Davi joga o primeiro punhado. Depois o segundo. Salomão termina o resto com a pá, devagar, enquanto o brilho por baixo do sal vai apagando.',
        'O monte de Melina fica igual aos outros. Davi senta ao lado dele e não sai.'
      ],
      extra: [
        { se: { flag: 's_exp_lucida' }, txt: 'Antes do sal cobrir o rosto, Melina diz alguma coisa para o filho, baixinho. Ninguém mais ouve. Davi nunca conta.' },
        { se: { flag: 's_exp_piora' }, txt: 'Melina já não fala. Davi fala por ela: diz o nome da mãe, o dele, e o de Amaro, que deu a água.' },
        { se: { flag: 's_exp_verdade' }, txt: 'Davi não procura estrela no céu. Ele sabe.' }
      ],
      fx: [{ missao: 's_expulsos', etapa: 3 }],
      op: [
        { t: 'Segurar Davi pelos ombros', ir: 'destino' },
        { t: 'Jogar o último punhado de sal', ir: 'destino' }
      ]
    },
    destino: {
      txt: 'Resta Davi.',
      op: [
        { t: 'Deixar Davi com Salomão, como foi combinado', se: { flag: 's_davi_forno' }, ir: 'fim_forno' },
        { t: 'Levar Davi até a tia dele, em Grãoseco', se: { semFlag: 's_davi_forno' }, fx: [{ flag: 's_davi_graoseco' }, { rep: 'povo', v: 1 }], ir: 'fim_graoseco' },
        { t: 'Ficar com Davi e cuidar dele', se: { semFlag: 's_davi_forno' }, fx: [{ flag: 's_davi_grupo' }], ir: 'fim_grupo' },
        { t: 'Devolver Davi ao Posto da Brasa, aos cuidados de Amaro', se: { semFlag: 's_davi_forno' }, fx: [{ flag: 's_davi_posto' }], ir: 'fim_posto' },
        { t: 'Deixar Davi decidir', ir: 'davi_decide' },
        { t: 'Perguntar a Salomão o que ele faria', ir: 'conselho' }
      ]
    },
    fim_forno: {
      txt: 'Davi fica no Forno Frio com uma pá do tamanho dele. Vai comer todo dia e salgar mortos por dez anos, mais ou menos. Quando os estrangeiros sobem a borda da cratera, ele não acena. Está ocupado.',
      fx: [{ missao: 's_expulsos', fim: 'concluida' }, { xp: 600 }],
      op: [
        { t: 'Acenar mesmo assim', fim: true },
        { t: 'Prometer a Salomão voltar para ver o menino', fim: true }
      ]
    },
    fim_graoseco: {
      txt: 'A tia de Davi, em Grãoseco, é magra como todo mundo lá. Recebe o sobrinho na porta, olha para os estrangeiros, olha para o menino, e abre espaço na esteira. Uma boca a mais na Terra Magra é uma conta difícil. Ela faz a conta e aceita.',
      fx: [{ missao: 's_expulsos', fim: 'concluida' }, { xp: 600 }],
      op: [
        { t: 'Deixar com a tia o que sobrar de comida', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Ir embora antes que Davi chore', fim: true }
      ]
    },
    fim_grupo: {
      txt: 'Davi carrega a mochila mais leve e anda no meio do grupo. Pergunta muito. Não pergunta da mãe. À noite, às vezes, conta os passos em voz baixa até dormir.',
      fx: [{ missao: 's_expulsos', fim: 'concluida' }, { xp: 600 }],
      op: [
        { t: 'Ensinar a Davi a primeira coisa útil', fim: true },
        { t: 'Deixar que ele escolha o caminho de hoje', fim: true }
      ]
    },
    fim_posto: {
      txt: 'Amaro recebe Davi no portão do Posto sem dizer nada e o põe para separar vidro de ouro. Daqui a uns anos, Davi vai ter as mãos queimadas como todo mundo. Até lá, tem água.',
      fx: [{ missao: 's_expulsos', fim: 'concluida' }, { xp: 600 }],
      op: [
        { t: 'Dar a Amaro o cantil cheio', fim: true },
        { t: 'Pedir a Amaro que não deixe o menino na Rua dos Ourives', fim: true }
      ]
    },
    davi_decide: {
      txt: [
        'Davi olha para o monte de sal da mãe por muito tempo. — Eu fico — ele diz. — Alguém tem que cuidar do sal dela. — Salomão não cobra nada. Põe uma pá do tamanho do menino encostada no forno.'
      ],
      fx: [{ missao: 's_expulsos', fim: 'concluida' }, { xp: 600 }],
      op: [
        { t: 'Respeitar a escolha dele', fim: true },
        { t: 'Prometer a Davi que alguém vai voltar para vê-lo', fim: true }
      ]
    },
    conselho: {
      txt: [
        'Salomão apoia o queixo no cajado. — Eu? Eu salguei meu filho e fiquei com o sal. Não sei se foi bom. Sei que não fui embora. — Ele cospe no chão branco. — A decisão é de {voces}, que ainda {tem} para onde ir.'
      ],
      op: [
        { t: 'Voltar a pensar em Davi', ir: 'destino' },
        { t: 'Agradecer ao velho e decidir', ir: 'destino' }
      ]
    }
  }
});

C.acao('posto_brasa', { t: 'Ver a expulsão no portão do Posto', cena: 's_exp_portao', missao: 's_expulsos', se: { missao: 's_expulsos', estado: 'nova' }, ico: 'mao' });
C.rumor({ reg: 'cinzal', txt: 'No Posto da Brasa, quem tem queimadura demais é posto para fora antes de levantar. Os que têm sorte chegam ao Forno Frio, onde um velho cego salga os mortos para eles dormirem.', se: { missao: 's_expulsos', estado: 'nova' } });

/* ---------- A Ponte de Vidro — duelo (nível 7, dupla) ----------
   A ponte de vidro aguenta dois e racha com três; pela lei de Qal-Vitra, o campeão enfrenta dois, nunca um, nunca três. */
C.pnj('s_fundo', { n: 'Irmãos Fundo', desc: 'Nestor e Bruno Fundo, catadores ricos. Testam a ponte de vidro jogando expulsos nela.' });
C.pnj('s_calcedon', { n: 'Sor Calcedon', desc: 'Último campeão de Qal-Vitra. Guarda a Torre do Tesouro e o Livro dos Nomes há trezentos anos.' });
C.monstro('s_calcedon', { n: 'Sor Calcedon, o Campeão Queimado', tipo: 'morto-vivo', nd: '6', ca: 17, pv: 115, m: [4, 1, 4, 1, 2, 2], imu: ['fogo', 'ven'], cimu: ['envenenado', 'amedrontado'], chefe: 1, lend: 1,
  multi: ['Montante de Vidro', 'Montante de Vidro'],
  ac: [{ n: 'Montante de Vidro', a: 7, d: '2d6+4', t: 'cort', x: [{ d: '1d6', t: 'fogo' }] }, { n: 'Brasa do Juramento', sv: 'con', cd: 15, d: '4d8', t: 'fogo', meia: 1, alvos: 2, rec: 5, c: ['queimando', 2] }],
  fases: [{ em: 0.5, txt: 'O vidro da armadura de Calcedon racha, e o fogo de dentro escapa pelas frestas.', dano: 2 }],
  ouro: '4d10', desc: 'Armadura de vidro derretido com fogo dentro, e dentro do fogo, um homem que ainda cumpre o turno.' });
C.item('s_escudo_calcedon', { n: 'Escudo de Calcedon', k: 'escudo', ca: 3, res: ['fogo'], magico: 1, $: 1500, desc: 'Escudo +1 de vidro fumê de Qal-Vitra, quente ao toque. Resistência a dano de fogo.' });
C.item('s_livro_nomes', { n: 'Livro dos Nomes de Qal-Vitra', k: 'chave', $: 0, desc: 'O censo de Qal-Vitra no ano do fogo. Todos os nomes de quem queimou.' });

C.missao('s_ponte_vidro', {
  n: 'A Ponte de Vidro', tipo: 'secundaria', reg: 'cinzal', nv: 7, grupo: 'dupla',
  desc: 'Uma ponte de vidro que aguenta dois leva à Torre do Tesouro de Qal-Vitra. Do outro lado, um campeão espera um duelo de dois.',
  etapas: ['Encontrar a Ponte de Vidro em Qal-Vitra.', 'Atravessar a ponte e enfrentar o campeão.', 'Decidir o que fazer com a Torre do Tesouro.', 'Decidir o destino do Livro dos Nomes no Posto da Brasa.']
});

C.cena('s_ponte_ini', {
  t: 'A Oferta dos Irmãos Fundo',
  nos: {
    ini: {
      txt: [
        'Os irmãos Fundo são os únicos catadores gordos do Posto da Brasa. Nestor fala, Bruno conta dinheiro.',
        '— Em Qal-Vitra há uma ponte de vidro sobre um rio de bronze derretido. Leva à Torre do Tesouro. Aguenta dois. Três, racha: a gente testou. — Nestor aponta para um homem amarrado num poste atrás da tenda, um expulso de pele em brasa. — Esse é o próximo teste.',
        '— Do outro lado tem um campeão queimado, de armadura de vidro. Aceita duelo pela lei da cidade: dois contra ele. Nunca um, nunca três. Quinhentas peças para a dupla que limpar o caminho.'
      ],
      op: [
        { t: 'Aceitar a oferta', fx: [{ missao: 's_ponte_vidro', etapa: 0 }], ir: 'aceita' },
        { t: 'Exigir que soltem o expulso antes de qualquer conversa', se: { semFlag: 's_ponte_t1' }, fx: [{ flag: 's_ponte_t1' }], teste: { per: 'intimidacao', cd: 15 }, ok: 'solto', falha: 'riem' },
        { t: 'Recusar', fim: true }
      ]
    },
    solto: {
      txt: 'Bruno para de contar dinheiro. Nestor ri, nervoso, e corta a corda do expulso. — Era só um teste. — O homem cambaleia para a duna sem agradecer, e a dupla fica com a sensação de ter comprado uma coisa muito pequena por um preço muito grande.',
      fx: [{ flag: 's_ponte_expulso_solto' }],
      op: [
        { t: 'Aceitar a oferta', fx: [{ missao: 's_ponte_vidro', etapa: 0 }], ir: 'aceita' },
        { t: 'Recusar', fim: true }
      ]
    },
    riem: {
      txt: 'Os irmãos riem juntos. — Ele vai na ponte de qualquer jeito. A diferença é se vai sozinho ou na frente de vocês.',
      op: [
        { t: 'Aceitar a oferta', fx: [{ missao: 's_ponte_vidro', etapa: 0 }], ir: 'aceita' },
        { t: 'Recusar', fim: true }
      ]
    },
    aceita: {
      txt: 'Nestor desenha o caminho na cinza: Rua das Fornalhas, Praça dos Sinos Derretidos, e o rio de bronze. — A ponte é a coisa mais bonita que vocês vão ver na vida. Tentem não cair dela.',
      op: [
        { t: 'Perguntar quantos já caíram da ponte', fim: true },
        { t: 'Sair sem responder à piada', fim: true }
      ]
    }
  }
});

C.cena('s_ponte_travessia', {
  t: 'A Ponte de Vidro',
  nos: {
    ini: {
      txt: [
        'O rio de bronze corre devagar, vermelho, borbulhando. Sobre ele, a ponte de vidro: um arco fino, transparente, com o fogo do rio aceso dentro dela. É a coisa mais bonita de Qal-Vitra. Range a cada passo.',
        'Do outro lado, diante da porta da Torre do Tesouro, está o campeão. Armadura de vidro derretido com fogo dentro, um montante de vidro apoiado no chão. Ele vê dois, e acena com a cabeça.',
        '— Dois — diz Sor Calcedon. — A lei de Qal-Vitra. Nunca um, que seria covardia minha. Nunca três, que seria covardia de vocês. Venham.'
      ],
      fx: [{ missao: 's_ponte_vidro', etapa: 1 }],
      op: [{ t: 'Atravessar a ponte', teste: { per: 'acrobacia', cd: 15, quem: 'todos' }, falhaFx: [{ dano: '3d6', t: 'fogo' }], ok: 'outro_lado', falha: 'outro_lado' },
        { t: 'Saudar o campeão do lado de cá antes de pisar no vidro', ir: 'outro_lado' }]
    },
    outro_lado: {
      txt: 'A ponte termina. O vidro debaixo das botas está quente como pedra de forno. Calcedon ergue o montante em saudação.',
      op: [
        { t: 'Aceitar o duelo', luta: { inim: [['s_calcedon', 1]], ok: 'vencido', semEscala: true, titulo: 'Duelo na Ponte de Vidro' } },
        { t: 'Perguntar ao campeão o que ele guarda', teste: { per: 'historia', cd: 16 }, ok: 'conversa', falha: 'duelo' },
        { t: '[Erudito dos Espelhos] Saudar Calcedon com o rito dos nomes de Qal-Vitra', se: { antecedente: 'erudito' }, ir: 'conversa' }
      ]
    },
    duelo: {
      txt: 'Calcedon balança a cabeça. — Vivo que pergunta é vivo que quer passar sem pagar. A lei é duelo.',
      op: [{ t: 'Duelar', luta: { inim: [['s_calcedon', 1]], ok: 'vencido', semEscala: true, titulo: 'Duelo na Ponte de Vidro' } },
        { t: 'Pedir um instante para respirar e aceitar', ir: 'outro_lado' }]
    },
    conversa: {
      txt: [
        'Calcedon abaixa o montante. — Ouro? A torre está cheia de ouro derretido, mas não é isso que eu guardo. Eu guardo o Livro dos Nomes. O censo da cidade no ano do fogo. Todos que queimaram.',
        '— Os quatro impérios queimaram Qal-Vitra juntos, e depois Sahrim apagou a cidade da memória do mundo. O Arquivo manda gente atrás do livro todo século. Quem lembra de Qal-Vitra, fora de Qal-Vitra?',
        '— Se o livro sair daqui e os nomes forem lidos onde alguém possa ouvir, eu largo a espada.'
      ],
      op: [
        { t: 'Prometer levar o livro e ler os nomes em voz alta', fx: [{ flag: 's_ponte_promessa' }], ir: 'cede' },
        { t: 'Duelar mesmo assim', luta: { inim: [['s_calcedon', 1]], ok: 'vencido', semEscala: true, titulo: 'Duelo na Ponte de Vidro' } }
      ]
    },
    cede: {
      txt: [
        'Calcedon finca o montante no vidro e se ajoelha. O fogo dentro da armadura fica baixo, como brasa de fim de noite.',
        '— Leve o escudo também — ele diz. — Eu não tenho mais nada para defender. — E fica ali, ajoelhado na ponta da ponte, vendo a dupla entrar na torre.'
      ],
      fx: [{ item: 's_escudo_calcedon' }, { rep: 'povo', v: 1 }, { missao: 's_ponte_vidro', etapa: 2 }],
      op: [{ t: 'Entrar na Torre do Tesouro', cena: 's_ponte_tesouro' },
        { t: 'Agradecer a Calcedon pelo escudo', cena: 's_ponte_tesouro' },
        { t: 'Passar por ele sem dizer nada', cena: 's_ponte_tesouro' }]
    },
    vencido: {
      txt: 'Calcedon cai de joelhos no vidro, e a armadura racha de cima a baixo. O fogo de dentro escorre para o rio de bronze como água de bacia. Do escudo dele sobra a única coisa inteira na ponta da ponte.',
      fx: [{ item: 's_escudo_calcedon' }, { flag: 's_ponte_campeao_caido' }, { missao: 's_ponte_vidro', etapa: 2 }],
      op: [{ t: 'Entrar na Torre do Tesouro', cena: 's_ponte_tesouro' },
        { t: 'Ajoelhar ao lado dele por um instante', cena: 's_ponte_tesouro' },
        { t: 'Pegar o escudo e seguir', cena: 's_ponte_tesouro' }]
    }
  }
});

C.cena('s_ponte_tesouro', {
  t: 'A Torre do Tesouro',
  nos: {
    ini: {
      txt: [
        'O chão da torre é de ouro. Não moedas: ouro derretido, escorrido em rios até endurecer, com moedas, coroas e cálices afundados dentro como peixes no gelo. Os irmãos Fundo vão precisar de cinzéis e de muitos braços.',
        'No centro, sobre um atril de pedra que o fogo não tocou, há um livro grosso de capa de couro. O Livro dos Nomes.'
      ],
      op: [
        { t: 'Pegar o Livro dos Nomes', se: { semFlag: 's_ponte_livro' }, fx: [{ flag: 's_ponte_livro' }, { item: 's_livro_nomes' }], ir: 'livro' },
        { t: 'Voltar e abrir o caminho para os irmãos Fundo', fx: [{ ouro: 500 }, { rep: 'povo', v: -1 }], ir: 'fundos' },
        { t: 'Atravessar de volta e quebrar a ponte', ir: 'quebra' }
      ]
    },
    livro: {
      txt: 'O livro é pesado e frio, a única coisa fria em Qal-Vitra. Na primeira página, em letra de escrivão: "Censo da cidade, ano do fogo." Depois, nomes. Centenas de páginas de nomes.',
      op: [
        { t: 'Ler alguns nomes em voz baixa', ir: 'ini' },
        { t: 'Fechar o livro e guardar', ir: 'ini' }
      ]
    },
    fundos: {
      txt: [
        'Os irmãos Fundo pagam as quinhentas peças na beira do rio de bronze, contadas por Bruno. Na mesma semana, começam a mandar turmas de expulsos para a torre com cinzéis, porque expulso queima de qualquer jeito.',
        'A ponte aguenta dois de cada vez. As turmas atravessam de dois em dois, dia e noite.'
      ],
      fx: [{ flag: 's_ponte_fundos' }],
      op: [
        { t: 'Contar as quinhentas peças', ir: 'saida' },
        { t: 'Olhar a primeira dupla de expulsos atravessar', ir: 'saida' }
      ]
    },
    quebra: {
      txt: 'Do lado de cá, um golpe no pé do arco basta. A ponte de vidro canta uma nota longa, alta, e se desfaz em mil pedaços que somem no rio de bronze. A Torre do Tesouro fica do outro lado, para sempre.',
      op: [{ t: 'Encarar os irmãos Fundo', ir: 'fundos_bravos' },
        { t: 'Ficar olhando o rio levar os pedaços', ir: 'fundos_bravos' }]
    },
    fundos_bravos: {
      txt: 'Os irmãos Fundo esperavam na Praça dos Sinos Derretidos com seis catadores. Viram a ponte cair. Não estão com cara de quem vai pagar.',
      op: [{ t: 'Lutar contra os Fundo', luta: { inim: [['s_catador', 5], ['capitao_bandido', 1]], ok: 'fundos_caidos' } },
        { t: 'Lembrar a eles que dois já atravessaram aquela ponte', fx: [{ dano: '2d8', t: 'cort', em: 'aleatorio' }], ir: 'fundos_caidos' }]
    },
    fundos_caidos: {
      txt: 'Os irmãos Fundo ficam na praça, entre os sinos derretidos. O Posto da Brasa vai ter dois catadores gordos a menos.',
      fx: [{ rep: 'povo', v: 1 }, { flag: 's_ponte_quebrada' }],
      op: [
        { t: 'Revistar os bolsos dos irmãos', fx: [{ ouro: 60 }], ir: 'saida' },
        { t: 'Deixar os irmãos entre os sinos', ir: 'saida' }
      ]
    },
    saida: {
      txt: 'Qal-Vitra continua queimando atrás da dupla.',
      op: [
        { t: 'Levar o Livro dos Nomes ao Posto da Brasa', se: { item: 's_livro_nomes' }, fx: [{ missao: 's_ponte_vidro', etapa: 3 }, { xp: 400 }], fim: true },
        { t: 'Ir embora e deixar Qal-Vitra para trás, com tudo o que ela guarda', fx: [{ tira: 's_livro_nomes' }, { missao: 's_ponte_vidro', fim: 'concluida' }, { xp: 700 }], fim: true },
        { t: 'Descansar à sombra de um muro de vidro antes da estrada', descanso: 'curto' }
      ]
    }
  }
});

C.cena('s_ponte_nomes', {
  t: 'O Livro dos Nomes',
  nos: {
    ini: {
      txt: [
        'No Posto da Brasa, a notícia do livro corre mais rápido que fogo. Ao anoitecer, um gnomo de manto cinza aparece na porta da taverna, com um estojo de couro e uma bolsa pesada. Diz que é do Arquivo de Areia.',
        '— Trezentas peças. A cidade foi apagada por bons motivos. Lembrar dela só machuca: os vivos, os queimados, os impérios. — Ele sorri. — Ninguém aqui precisa saber o nome de quem está queimando.'
      ],
      extra: [{ se: { flag: 's_ponte_promessa' }, txt: 'Lá longe, na ponta de uma ponte, um campeão de vidro espera ajoelhado que a promessa seja cumprida.' }],
      op: [
        { t: 'Ler os nomes em voz alta na praça do Posto', fx: [{ rep: 'memoria', v: -2 }, { rep: 'povo', v: 1 }, { flag: 's_nomes_lidos' }], ir: 'lidos' },
        { t: 'Vender o livro ao gnomo do Arquivo', fx: [{ tira: 's_livro_nomes' }, { ouro: 300 }, { rep: 'memoria', v: 2 }, { trevas: 1, em: 'escolher' }], ir: 'vendido' },
        { t: 'Queimar o livro na fogueira do Posto', fx: [{ tira: 's_livro_nomes' }, { trevas: 1, em: 'escolher' }], ir: 'queimado' }
      ]
    },
    lidos: {
      txt: [
        'A leitura começa ao anoitecer e não termina antes do sol. Os catadores se revezam quando a voz de quem lê acaba. Alguns param no meio de uma página e choram sem saber por quê.',
        'Na borda da paliçada, do lado de fora, os queimados que rondam o Posto param de andar. Ficam escutando, em pé na cinza, ardendo. Quando um nome é lido, às vezes um deles levanta a cabeça.'
      ],
      fx: [{ missao: 's_ponte_vidro', fim: 'concluida' }, { xp: 300 }],
      op: [
        { t: 'Ler o último nome em voz alta, devagar', fim: true },
        { t: 'Deixar o livro na praça do Posto, aberto, para quem quiser continuar', fim: true }
      ]
    },
    vendido: {
      txt: 'O gnomo guarda o livro no estojo com cuidado de quem guarda um bebê, e paga sem contar. Na manhã seguinte, já partiu. Em algum frasco do Arquivo, Qal-Vitra vai ser preservada, catalogada e esquecida.',
      fx: [{ missao: 's_ponte_vidro', fim: 'concluida' }, { xp: 300 }],
      op: [
        { t: 'Contar as trezentas peças', fim: true },
        { t: 'Não olhar para os queimados na borda da paliçada', fim: true }
      ]
    },
    queimado: {
      txt: 'O Livro dos Nomes não queima depressa. Trezentos anos dentro de uma cidade em chamas, e o papel resiste à fogueira do Posto por uma hora inteira. Quando acaba, o gnomo do Arquivo vai embora sem dizer nada. Não foi preciso pagar.',
      fx: [{ missao: 's_ponte_vidro', fim: 'concluida' }, { xp: 300 }],
      op: [
        { t: 'Espalhar as cinzas do livro na duna', fim: true },
        { t: 'Ir embora antes que alguém pergunte', fim: true }
      ]
    }
  }
});

C.acao('posto_brasa', { t: 'Ouvir a oferta dos irmãos Fundo', cena: 's_ponte_ini', missao: 's_ponte_vidro', se: { missao: 's_ponte_vidro', estado: 'nova' }, dupla: true, ico: 'fala' });
C.acao('qal_vitra', { t: 'Procurar a Ponte de Vidro sobre o rio de bronze', cena: 's_ponte_travessia', missao: 's_ponte_vidro', se: { missao: 's_ponte_vidro', etapa: 0 }, dupla: true, ico: 'luta' });
C.acao('qal_vitra', { t: 'Voltar à ponta da Ponte de Vidro', cena: 's_ponte_travessia', missao: 's_ponte_vidro', se: { missao: 's_ponte_vidro', etapa: 1 }, dupla: true, ico: 'luta' });
C.acao('posto_brasa', { t: 'Abrir o Livro dos Nomes na taverna', cena: 's_ponte_nomes', missao: 's_ponte_vidro', se: [{ missao: 's_ponte_vidro', etapa: 3 }, { item: 's_livro_nomes' }], ico: 'olho' });
C.rumor({ reg: 'cinzal', txt: 'Há uma ponte de vidro em Qal-Vitra que aguenta dois e racha com três. Do outro lado, um campeão de vidro espera um duelo de dois. Os irmãos Fundo pagam bem a quem atravessar.', se: { missao: 's_ponte_vidro', estado: 'nova' } });

/* ---------- O Cerco do Posto da Brasa — cerco (nível 8) ---------- */
C.missao('s_cerco_brasa', {
  n: 'O Cerco do Posto da Brasa', tipo: 'secundaria', reg: 'cinzal', nv: 8, grupo: 'qualquer',
  desc: 'Os queimados de Qal-Vitra marcham sobre o Posto da Brasa. Vêm buscar o ouro que é deles.',
  etapas: ['Preparar as defesas do Posto da Brasa.', 'Segurar a primeira onda de queimados.', 'Encontrar quem está chamando os queimados.', 'Acabar com o cerco.']
});

C.cena('s_cerco_ini', {
  t: 'A Fila nas Dunas',
  nos: {
    ini: {
      txt: [
        'Do alto da paliçada do Posto da Brasa dá para ver: uma fila de luzes laranja descendo as dunas negras, devagar, sem pressa. Centenas de queimados de Qal-Vitra, andando juntos pela primeira vez em trezentos anos.',
        'Os catadores correm para os cofres, não para as armas. Uma velha catadora ri sem dentes. — Eles vêm buscar o ouro. É deles. Está na nossa boca, no nosso pescoço, nos nossos cofres.'
      ],
      extra: [
        { se: { flag: 's_brasa_colheita' }, txt: 'Na frente da fila vem Ismar, sem dedos e sem coroa, e atrás dele os da Casa dos Ourives, arrastando correntes partidas.' },
        { se: { flag: 's_brasa_pacto' }, txt: 'Pio, agora chefe do Posto, recebeu recado da Rua dos Ourives: Ismar e os seus não estão na fila. Alguém está chamando os outros.' },
        { se: { flag: 's_brasa_morto' }, txt: 'Na entrada do Posto, a cabeça de Ismar no pote de água abre os olhos e sorri.' },
        { se: { flag: 's_nomes_lidos' }, txt: 'Alguns catadores ainda repetem, baixinho, nomes do Livro, como quem reza.' },
        { se: { sino: 4 }, txt: 'No meio da fila, sinetas pequenas tilintam. A Ordem do Último Sino anda com os queimados, e canta que o fogo vai limpar o mundo antes do fim.' },
        { se: { aspecto: 'cinza', v: 'destruido' }, txt: S_CINZA_DESTRUIDA }
      ],
      fx: [{ missao: 's_cerco_brasa', etapa: 0 }],
      op: [
        { t: 'Gritar para os catadores largarem os cofres', ir: 'hub' },
        { t: 'Procurar quem manda no Posto', ir: 'hub' }
      ]
    },
    hub: {
      txt: 'Falta uma noite para a fila chegar.',
      op: [
        { t: 'Cavar uma vala de cinza fria em volta da paliçada', se: { semFlag: 's_cerco_t1' }, fx: [{ flag: 's_cerco_t1' }], teste: { per: 'sobrevivencia', cd: 15, quem: 'grupo' }, ok: 'vala', falha: 'vala_mal' },
        { t: 'Convencer os catadores a lutar juntos, e não cada um pelo seu cofre', se: { semFlag: 's_cerco_t2' }, fx: [{ flag: 's_cerco_t2' }], teste: { per: 'persuasao', cd: 15 }, ok: 'unidos', falha: 'unidos_mal' },
        { t: 'Deixar Dulcina pôr os expulsos na frente da paliçada como escudo', se: [{ semFlag: 's_brasa_pacto' }, { semFlag: 's_cerco_escudo' }], fx: [{ trevas: 1, em: 'escolher' }, { flag: 's_cerco_escudo' }], ir: 'escudo' },
        { t: 'Esperar a fila no alto da paliçada', fx: [{ missao: 's_cerco_brasa', etapa: 1 }], cena: 's_cerco_onda' },
        { t: 'Subir na paliçada e olhar a fila de perto', ir: 'olhar' }
      ]
    },
    vala: {
      txt: 'A vala fica pronta antes da meia-noite: funda, cheia de cinza fria das fornalhas apagadas. Fogo não atravessa cinza fria com facilidade. Nem gente em fogo.',
      fx: [{ flag: 's_cerco_vala' }],
      op: [
        { t: 'Dividir a água com quem cavou', ir: 'hub' },
        { t: 'Voltar ao trabalho', ir: 'hub' }
      ]
    },
    vala_mal: {
      txt: 'A cinza das dunas é quente demais e escorrega de volta para dentro da vala. De manhã, há só um rego raso que um queimado atravessa de um passo.',
      op: [
        { t: 'Xingar a duna e procurar outra coisa', ir: 'hub' },
        { t: 'Deixar o rego como está', ir: 'hub' }
      ]
    },
    unidos: {
      txt: 'Os catadores discutem, gritam, ameaçam ir embora com os cofres. No fim, os cofres vão todos para o meio do Posto, juntos, e os ganchos vão todos para a paliçada. Ninguém confia em ninguém, mas todo mundo está no mesmo lugar.',
      fx: [{ flag: 's_cerco_unidos' }],
      op: [
        { t: 'Pôr um catador de cada tenda em cada estaca', ir: 'hub' },
        { t: 'Deixar que eles se organizem', ir: 'hub' }
      ]
    },
    unidos_mal: {
      txt: 'Cada catador volta para a própria tenda e senta em cima do próprio cofre, com o gancho no colo.',
      op: [
        { t: 'Desistir deles', ir: 'hub' },
        { t: 'Tirar o gancho do colo de um e levar para a paliçada', ir: 'hub' }
      ]
    },
    escudo: {
      txt: 'Os expulsos do Posto, os que já queimam demais e esperavam a morte na beira da duna, são amarrados em estacas do lado de fora da paliçada. Dulcina explica: queimado que encontra queimado para e reconhece. Ganha tempo. Os expulsos não discutem. Já não têm voz para isso.',
      op: [
        { t: 'Olhar cada expulso nas estacas', ir: 'hub' },
        { t: 'Não olhar', ir: 'hub' }
      ]
    },
    olhar: {
      txt: [
        'De perto, a fila tem rostos. Uma mulher com um anel de vidro no dedo. Um velho de avental de ferreiro. Uma menina de tranças em brasa, de mão dada com alguém. Eles não olham para os catadores. Olham para os cofres.'
      ],
      op: [
        { t: 'Descer da paliçada', ir: 'hub' },
        { t: 'Gritar para a fila que o ouro vai ser devolvido', fx: [{ flag: 's_cerco_prometeu' }], ir: 'hub' }
      ]
    }
  }
});

C.cena('s_cerco_onda', {
  t: 'A Primeira Onda',
  nos: {
    ini: {
      txt: [
        'A fila chega à paliçada no escuro e não para. Os queimados não atacam as pessoas primeiro: agarram as estacas, os ganchos, as fivelas, tudo que brilha. Onde passam, a madeira pega fogo.',
        'Atrás deles, mais luzes descem as dunas.'
      ],
      extra: [{ se: { flag: 's_cerco_escudo' }, txt: 'Os expulsos amarrados nas estacas ganham alguns minutos para o Posto. Os queimados param diante de cada um, reconhecem, e depois passam por cima.' }],
      op: [
        { t: 'Segurar a paliçada', se: { flag: 's_cerco_vala' }, luta: { inim: [['inquieto_chamas', 3], ['brasa_viva', 2]], ok: 'segurou', derrota: 'rompida' } },
        { t: 'Segurar a paliçada', se: { semFlag: 's_cerco_vala' }, luta: { inim: [['inquieto_chamas', 4], ['brasa_viva', 3]], ok: 'segurou', derrota: 'rompida' } },
        { t: 'Lutar na brecha mais quente, sem esperar ordem', luta: { inim: [['inquieto_chamas', 4], ['brasa_viva', 2]], ok: 'segurou', derrota: 'rompida' } },
        { t: 'Abandonar a paliçada leste e recuar para o centro do Posto', ir: 'rompida' }
      ]
    },
    segurou: {
      txt: 'Ao amanhecer, a fila recua para as dunas e fica parada, a meia légua, olhando o Posto. A paliçada está de pé, preta de fogo. Os catadores contam os mortos. São poucos.',
      extra: [{ se: { flag: 's_cerco_unidos' }, txt: 'Lutando juntos, os catadores perderam menos gente do que esperavam. Um deles chega a dividir a água com outro.' }],
      fx: [{ missao: 's_cerco_brasa', etapa: 2 }],
      op: [{ t: 'Procurar quem guia a fila', cena: 's_cerco_sineiros' },
        { t: 'Descansar uma hora antes de sair', cena: 's_cerco_sineiros' }]
    },
    rompida: {
      txt: 'O mundo volta aos pedaços, com cheiro de cabelo queimado. A paliçada foi rompida em dois pontos, vinte catadores morreram e as tendas do lado leste viraram cinza. Mas ao amanhecer a fila recuou. Parece que vai voltar quando quiser.',
      fx: [{ flag: 's_cerco_perdas' }, { missao: 's_cerco_brasa', etapa: 2 }],
      op: [{ t: 'Procurar quem guia a fila', cena: 's_cerco_sineiros' },
        { t: 'Enterrar os mortos antes de sair', fx: [{ dias: 1 }], cena: 's_cerco_sineiros' }]
    }
  }
});

C.cena('s_cerco_sineiros', {
  t: 'As Sinetas na Duna',
  nos: {
    ini: {
      txt: [
        'Na noite seguinte, uma saída pela duna leva até o alto de uma crista. De lá se vê o que guia a fila: três figuras de capuz, com sinetas de bronze nas mãos, tocando um ritmo lento. Os queimados se movem no compasso.',
        'Sineiros da Ordem do Último Sino. Estão conduzindo a fila como pastores.'
      ],
      op: [
        { t: 'Atacar os sineiros', luta: { inim: [['sineiro', 2], ['cultista', 4]], ok: 'calados' } },
        { t: 'Chegar perto sem ser visto e arrancar as sinetas', teste: { per: 'furtividade', cd: 16, quem: 'grupo' }, ok: 'roubadas', falha: 'vistos' }
      ]
    },
    vistos: {
      txt: 'As sinetas param. Os capuzes se viram. — Vivos — diz um deles, com alegria sincera. — Que bom. {Voces} pode{m} ver o começo do fim.',
      op: [{ t: 'Lutar', luta: { inim: [['sineiro', 2], ['cultista', 4]], ok: 'calados' } },
        { t: 'Recuar pela crista da duna', fx: [{ dano: '3d6', t: 'fogo', em: 'aleatorio' }], ir: 'roubadas' }]
    },
    calados: {
      txt: [
        'O último sineiro morre rindo, com a sineta ainda na mão. — {Voces} acha{m} que somos nós? — ele diz. — Eles vieram pelo ouro. A gente só mostrou o caminho. O Último Sino vai tocar, e antes dele, tudo que está queimando vai terminar de queimar.',
        'Sem as sinetas, a fila na duna para de andar. Mas não volta.'
      ],
      fx: [{ missao: 's_cerco_brasa', etapa: 3 }],
      op: [{ t: 'Voltar ao Posto', cena: 's_cerco_fim' },
        { t: 'Levar uma sineta como prova', cena: 's_cerco_fim' }]
    },
    roubadas: {
      txt: 'As três sinetas saem das mãos dos sineiros num movimento só. Eles gritam, mas sem as sinetas são só homens de capuz no meio de centenas de queimados que já não os escutam. A fila se fecha sobre eles. Não sobra nada para interrogar.',
      fx: [{ missao: 's_cerco_brasa', etapa: 3 }],
      op: [{ t: 'Voltar ao Posto', cena: 's_cerco_fim' },
        { t: 'Jogar as sinetas na duna', cena: 's_cerco_fim' }]
    }
  }
});

C.cena('s_cerco_fim', {
  t: 'O Ouro dos Queimados',
  nos: {
    ini: {
      txt: [
        'Ao amanhecer, a fila está em volta do Posto da Brasa, imóvel, ardendo. Sem sineta nenhuma, os queimados de Qal-Vitra continuam ali. Não atacam. Esperam.',
        'O que eles querem está nos cofres do Posto: anéis, dentes, fivelas, coroas derretidas. Ouro que um dia esteve neles.'
      ],
      extra: [{ se: { flag: 's_cerco_perdas' }, txt: 'O Posto que sobrou da primeira noite não aguenta outra.' },
        { se: { flag: 's_cerco_prometeu' }, txt: 'Na véspera, alguém gritou do alto da paliçada que o ouro seria devolvido. A fila lembra. Os rostos estão virados para quem gritou.' }],
      op: [
        { t: 'Devolver o ouro: todo o ouro do Posto, jogado por cima da paliçada', fx: [{ trevas: -1, em: 'escolher' }, { rep: 'povo', v: -1 }], ir: 'devolvido' },
        { t: 'Ler os nomes de Qal-Vitra para a fila', se: { ou: [{ flag: 's_nomes_lidos' }, { item: 's_livro_nomes' }] }, ir: 'nomes' },
        { t: 'Mandar recado a Ismar e pedir que leve os queimados de volta', se: { flag: 's_brasa_pacto' }, ir: 'ismar' },
        { t: 'Apagar os queimados com água e cinza fria', se: { aspecto: 'cinza', v: 'destruido' }, ir: 'apagados' },
        { t: 'Lutar até o último queimado', luta: { inim: [['inquieto_chamas', 4], ['gargula', 1], ['brasa_viva', 2]], ok: 'vencidos' } }
      ]
    },
    devolvido: {
      txt: [
        'Os cofres do Posto da Brasa sobem a paliçada e são virados do lado de fora, um por um. O ouro cai na cinza como chuva. Os catadores choram, xingam, alguns tentam segurar os cofres e são segurados por outros.',
        'Os queimados se abaixam, pegam o que é deles, pela forma, pelo peso, pelo que lembram. Depois viram as costas e voltam para Qal-Vitra em fila, devagar, carregando o próprio ouro.',
        'O Posto da Brasa amanhece pobre como nunca. Mas amanhece.'
      ],
      fx: [{ flag: 's_cerco_ouro_devolvido' }, { missao: 's_cerco_brasa', fim: 'concluida' }, { xp: 800 }],
      op: [
        { t: 'Olhar a fila voltar para a cidade', fim: true },
        { t: 'Ajudar a reerguer as tendas do Posto pobre', fim: true }
      ]
    },
    nomes: {
      txt: [
        'Os nomes do Livro são lidos do alto da paliçada, um por um, por quem tem voz. Na fila, os queimados escutam. Quando um nome é lido, às vezes um deles levanta a cabeça, e depois de um tempo, vira as costas.',
        'Não levam ouro nenhum. Vão embora porque alguém lembrou. Quando o sol está alto, a duna está vazia.'
      ],
      fx: [{ rep: 'povo', v: 1 }, { ouro: 300 }, { missao: 's_cerco_brasa', fim: 'concluida' }, { xp: 800 }],
      op: [
        { t: 'Ler o último nome antes de descer', fim: true },
        { t: 'Ficar na paliçada até a duna esvaziar', fim: true }
      ]
    },
    ismar: {
      txt: [
        'Pio vai pessoalmente, de mãos enfaixadas, até a Rua dos Ourives. Volta ao entardecer com Ismar ao lado, ardendo, e o Posto inteiro se cala.',
        'Ismar caminha até a fila e fala com eles na língua velha de Qal-Vitra. Fala por muito tempo. Depois volta para a cidade, e a fila vai atrás dele, sem ouro e sem pressa.',
        'Ao passar pela paliçada, Ismar olha para quem fez a promessa. Faz um aceno curto com a cabeça. Promessa cumprida.'
      ],
      fx: [{ rep: 'povo', v: 2 }, { ouro: 300 }, { missao: 's_cerco_brasa', fim: 'concluida' }, { xp: 800 }],
      op: [
        { t: 'Responder ao aceno de Ismar', fim: true },
        { t: 'Ficar ao lado de Pio até a fila sumir', fim: true }
      ]
    },
    apagados: {
      txt: [
        'Baldes de água, sacos de cinza fria das fornalhas apagadas. O primeiro queimado em que a água cai chia, fumega e, pela primeira vez em trezentos anos, para de arder.',
        'Fica no chão, preto, quieto. Não levanta. Os outros da fila olham e, um por um, se ajoelham na cinza esperando a sua vez. Leva o dia inteiro.'
      ],
      fx: [{ rep: 'povo', v: 2 }, { ouro: 300 }, { missao: 's_cerco_brasa', fim: 'concluida' }, { xp: 800 }],
      op: [
        { t: 'Apagar o último com as próprias mãos', fim: true },
        { t: 'Enterrar os apagados na cinza fria', fim: true }
      ]
    },
    vencidos: {
      txt: [
        'A luta dura até o entardecer. Os queimados não fogem: caem, levantam, caem de novo, até não sobrar inteiro para levantar. A duna em volta do Posto fica coberta de brasa que demora dias para apagar.',
        'Os catadores guardam o ouro. Dois dias depois, as turmas voltam para Qal-Vitra para colher os caídos.'
      ],
      fx: [{ ouro: 300 }, { missao: 's_cerco_brasa', fim: 'concluida' }, { xp: 800 }],
      op: [
        { t: 'Contar os próprios ferimentos', fim: true },
        { t: 'Avisar os catadores para não colherem os caídos', fx: [{ rep: 'povo', v: 1 }], fim: true }
      ]
    }
  }
});

C.cena('s_cerco_aviso', {
  t: 'Luzes nas Dunas',
  nos: {
    ini: {
      txt: [
        'Da crista de uma duna negra, ao longe, uma fila de luzes laranja se move devagar na direção do Posto da Brasa. Centenas. No meio delas, quase inaudível, tilintam sinetas.',
        'Se ninguém avisar, o Posto vai descobrir tarde.'
      ],
      op: [
        { t: 'Correr para o Posto da Brasa', fx: [{ viajar: 'posto_brasa' }], cena: 's_cerco_ini' },
        { t: 'Deixar o Posto com o seu ouro', fim: true }
      ]
    }
  }
});

C.acao('posto_brasa', { t: 'Ajudar a erguer a paliçada contra os queimados', cena: 's_cerco_ini', missao: 's_cerco_brasa', se: [{ missao: 's_cerco_brasa', estado: 'nova' }, { ou: [{ missao: 's_brasa_fala', estado: 'concluida' }, { nivel: 7 }] }], ico: 'luta' });
C.acao('posto_brasa', { t: 'Subir na paliçada e enfrentar o cerco', cena: 's_cerco_onda', missao: 's_cerco_brasa', se: { missao: 's_cerco_brasa', etapa: 1 }, ico: 'luta' });
C.evento({ id: 's_ev_queimados', reg: 'cinzal', p: 2, se: [{ missao: 's_cerco_brasa', estado: 'nova' }, { nivel: 7 }], cena: 's_cerco_aviso', uma: true });
C.rumor({ reg: 'cinzal', txt: 'Os queimados de Qal-Vitra estão se juntando nas dunas negras. No meio deles tocam sinetas pequenas, e eles andam no compasso.', se: [{ missao: 's_cerco_brasa', estado: 'nova' }, { nivel: 6 }] });
