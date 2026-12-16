/* Crônicas de Vaelmor — missões secundárias do norte, parte 3: Planície Rubra. Prefixo n_. */
'use strict';
C.arquivo('secundarias_norte');

/* ---------- PNJs ---------- */
C.pnj('n_teda', { n: 'Teda', desc: 'Lavadeira do Acampamento Rubro. Lava o sangue dos dois exércitos pelo mesmo preço.' });
C.pnj('n_orsolo', { n: 'Orsolo Brack, o Alicate', desc: 'Dono da Companhia do Alicate, que recolhe os dentes dos mortos da Planície e vende aos dois lados como prova de baixas.' });
C.pnj('n_cass', { n: 'Cass Brack', desc: 'Sobrinho do Alicate. Tem mãos de barbeiro e paciência de açougueiro.' });
C.pnj('n_gaspard', { n: 'Tenente Gaspard Rhee', desc: 'Pagador de Ferro na Planície. Paga por dente inimigo e fica com um terço.' });
C.pnj('n_olvo', { n: 'Senhor Olvo', desc: 'Mordomo humano que compra provas de baixas para a Seiva. Usa luvas para não tocar nos dentes.' });
C.pnj('n_vera', { n: 'Vera Cardo', desc: 'Capitã da Companhia dos Cardos. Vende os dois lados, inclusive o dela.' });
C.pnj('n_hask', { n: 'Hask Lona', desc: 'Campeão da Companhia da Lona Preta. Luta no Círculo há dez anos e nunca se rendeu.' });
C.pnj('n_wil', { n: 'Wil Lona', desc: 'Irmão de Hask, quinze anos. Se não lutar ao lado do irmão, a companhia o vende para carregar lanças.' });
C.pnj('n_tadeu', { n: 'Tadeu Meia-Ponte', desc: 'O homem da mesa na Ponte Partida. Cobra para contar o que viu do outro lado, e cobra mais para levar alguém até lá.' });
C.pnj('n_vey', { n: 'Capitão Lessandro Vey', desc: 'Oficial de Ferro ferido do outro lado do rio, com uma Carta de Clemência no peito.' });
C.pnj('n_nilo', { n: 'Nilo', desc: 'Desertor de dezesseis anos da companhia de Vey. Se Vey viver, Nilo sobe à forca.' });
C.pnj('n_odilia', { n: 'Odília', desc: 'Parteira velha que ficou para cuidar dos dois feridos, inimigos entre si.' });
C.pnj('n_dovel', { n: 'Capelão-Engenheiro Maurits Dovel', desc: 'Oficial de Ferro que costura mortos para economizar vivos. Acha que isso é piedade.' });

/* ---------- Monstros, itens ---------- */
C.monstro('n_hask', { n: 'Hask Lona', tipo: 'humanoide', nd: '2', ca: 16, pv: 52, m: [3, 2, 2, 0, 1, 0], chefe: 1, multi: ['Machado de Batalha', 'Machado de Batalha'],
  ac: [{ n: 'Machado de Batalha', a: 5, d: '1d8+3', t: 'cort' }, { n: 'Golpe de Escudo', a: 5, d: '1d6+3', t: 'cont', c: ['caido', 1, 'for', 13] }], ouro: '3d10' });
C.monstro('n_wil', { n: 'Wil Lona', tipo: 'humanoide', nd: '1/2', ca: 13, pv: 20, m: [1, 2, 1, 0, 0, 0],
  ac: [{ n: 'Lança', a: 3, d: '1d6+1', t: 'perf' }], ouro: '1d6' });
C.monstro('n_pelotao', { n: 'O Pelotão Costurado', tipo: 'morto-vivo', nd: '6', ca: 14, pv: 120, m: [5, -1, 4, -3, 0, -3], chefe: 1, imu: ['ven'], res: ['necro'], cimu: ['envenenado', 'amedrontado', 'caido'],
  multi: ['Vinte Mãos', 'Vinte Mãos'],
  ac: [{ n: 'Vinte Mãos', a: 7, d: '2d8+5', t: 'cont' }, { n: 'Marcha', sv: 'for', cd: 14, d: '3d8', t: 'cont', meia: 1, alvos: 99, rec: 5, c: ['caido', 1] }],
  fases: [{ em: 0.5, txt: 'As bocas costuradas do Pelotão se abrem ao mesmo tempo e gritam números de matrícula. Dois soldados se soltam das costuras e avançam sozinhos.', inv: [['esqueleto', 2]] }],
  ouro: '2d10', desc: 'Vinte e três juramentados mortos costurados num corpo só. Obedece à última ordem que ouviu.' });

C.item('n_lamina_circulo', { n: 'Lâmina do Círculo', k: 'arma', base: 'espada_curta', bonus: 1, magico: 1, $: 500, desc: 'Espada curta +1 dos campeões da Companhia dos Cardos. Na lâmina, os nomes de todos os pares que ela já serviu.' });
C.item('n_carta_clemencia', { n: 'Carta de Clemência', k: 'chave', $: 0, desc: 'Perdão selado para quarenta presos da Paliçada de Vigia. Pela Lei de Ferro, só vale na mão de quem a jurou.' });
C.item('n_escudo_costurado', { n: 'Escudo Costurado', k: 'escudo', ca: 3, magico: 1, $: 600, desc: 'Escudo +1 feito de vinte e três placas de peito de juramentados, costuradas com arame.' });

/* ---------- Missões ---------- */
C.missao('n_dentes', {
  n: 'O Preço dos Dentes', tipo: 'secundaria', reg: 'planicie_rubra', nv: 5, grupo: 'qualquer',
  desc: 'No Acampamento Rubro, alguém arranca os dentes dos pobres que morrem à noite. Dentes valem dinheiro na Planície.',
  etapas: ['Ouvir a lavadeira Teda no Acampamento Rubro.', 'Descobrir quem mata e arranca dentes no acampamento.', 'Seguir os dentes até a mesa da Ponte Partida.', 'Decidir o que fazer com a Companhia do Alicate.']
});
C.missao('n_duelo', {
  n: 'O Duelo de Pares', tipo: 'secundaria', reg: 'planicie_rubra', nv: 4, grupo: 'dupla',
  desc: 'Duas companhias disputam um direito de saque no Círculo do Acampamento Rubro. A Lei do Par exige dois campeões, nem um a mais.',
  etapas: ['Ouvir a capitã Vera Cardo na Tenda do Corte.', 'Preparar-se para o Círculo e descobrir quem envenenou os campeões dos Cardos.', 'Entrar no Círculo em dupla.', 'Cobrar o que foi prometido.']
});
C.missao('n_ponte', {
  n: 'A Corda Aguenta Dois', tipo: 'secundaria', reg: 'planicie_rubra', nv: 5, grupo: 'max2',
  desc: 'Do outro lado da Ponte Partida há três vivos cercados pelos mortos do rio vermelho. A corda que leva até lá aguenta dois.',
  etapas: ['Ouvir o contador da Ponte Partida.', 'Atravessar a corda até a outra margem, no máximo em dois.', 'Escolher quem volta pela corda.', 'Levar a Carta de Clemência à Paliçada de Vigia.']
});
C.missao('n_pelotao', {
  n: 'O Pelotão Costurado', tipo: 'secundaria', reg: 'planicie_rubra', nv: 6, grupo: 'qualquer',
  desc: 'Uma coisa feita de vinte e três soldados mortos anda em linha reta pelo Campo das Mil Espadas, matando os dois lados.',
  etapas: ['Ler os avisos de recompensa no Acampamento Rubro.', 'Rastrear a coisa no Campo das Mil Espadas.', 'Descobrir o que a move.', 'Destruir, deter ou entregar o Pelotão.']
});

/* ---------- Ganchos ---------- */
C.acao('acampamento_rubro', { t: 'Falar com a lavadeira que pergunta por um assassino', cena: 'n_dentes_lavadeira', missao: 'n_dentes', ico: 'fala',
  se: { ou: [{ missao: 'n_dentes', estado: 'nova' }, { missao: 'n_dentes', etapa: 0 }] } });
C.acao('acampamento_rubro', { t: 'Investigar as mortes da boca vazia', cena: 'n_dentes_noite', missao: 'n_dentes', ico: 'olho',
  se: [{ missao: 'n_dentes', estado: 'ativa' }, { missao: 'n_dentes', etapa: 1 }] });
C.acao('ponte_partida', { t: 'Esperar os compradores de dentes na mesa da ponte', cena: 'n_dentes_ponte', missao: 'n_dentes', ico: 'olho',
  se: [{ missao: 'n_dentes', estado: 'ativa' }, { missao: 'n_dentes', etapa: 2 }] });
C.acao('acampamento_rubro', { t: 'Acertar as contas com o Alicate', cena: 'n_dentes_fim', missao: 'n_dentes', ico: 'luta',
  se: [{ missao: 'n_dentes', estado: 'ativa' }, { missao: 'n_dentes', etapa: 3 }] });

C.acao('acampamento_rubro', { t: 'Ouvir a capitã da Companhia dos Cardos', cena: 'n_duelo_cardos', ico: 'fala',
  se: { ou: [{ missao: 'n_duelo', estado: 'nova' }, { missao: 'n_duelo', etapa: 0 }] } });
C.acao('acampamento_rubro', { t: 'Preparar-se para o Círculo', cena: 'n_duelo_vespera', ico: 'olho',
  se: [{ missao: 'n_duelo', estado: 'ativa' }, { missao: 'n_duelo', etapa: 1 }] });
C.acao('acampamento_rubro', { t: 'Entrar no Círculo como o Par dos Cardos', cena: 'n_duelo_circulo', missao: 'n_duelo', ico: 'luta', dupla: true,
  se: [{ missao: 'n_duelo', estado: 'ativa' }, { missao: 'n_duelo', etapa: 2 }] });
C.acao('acampamento_rubro', { t: 'Cobrar a capitã Vera Cardo', cena: 'n_duelo_pagamento', ico: 'mao',
  se: [{ missao: 'n_duelo', estado: 'ativa' }, { missao: 'n_duelo', etapa: 3 }] });

C.acao('ponte_partida', { t: 'Pagar para ouvir o homem da mesa', cena: 'n_ponte_contador', ico: 'fala',
  se: { ou: [{ missao: 'n_ponte', estado: 'nova' }, { missao: 'n_ponte', etapa: 0 }] } });
C.acao('ponte_partida', { t: 'Atravessar a corda até a outra margem', cena: 'n_ponte_travessia', missao: 'n_ponte', ico: 'porta',
  se: [{ missao: 'n_ponte', estado: 'ativa' }, { missao: 'n_ponte', etapa: 1 }] });
C.acao('ponte_partida', { t: 'Voltar à casa de pedágio da outra margem', cena: 'n_ponte_volta', missao: 'n_ponte', ico: 'porta',
  se: [{ missao: 'n_ponte', estado: 'ativa' }, { missao: 'n_ponte', etapa: 2 }] });
C.acao('palicada', { t: 'Apresentar a Carta de Clemência ao comandante', cena: 'n_ponte_palicada', ico: 'coroa',
  se: [{ missao: 'n_ponte', estado: 'ativa' }, { missao: 'n_ponte', etapa: 3 }] });

C.acao('acampamento_rubro', { t: 'Ler os dois avisos de recompensa no quadro', cena: 'n_pelotao_quadro', missao: 'n_pelotao', ico: 'caveira',
  se: [{ ou: [{ missao: 'n_pelotao', estado: 'nova' }, { missao: 'n_pelotao', etapa: 0 }] }, { nivel: 5 }] });
C.acao('campo_espadas', { t: 'Seguir a trilha reta de destruição', cena: 'n_pelotao_rastro', missao: 'n_pelotao', ico: 'olho',
  se: [{ missao: 'n_pelotao', estado: 'ativa' }, { missao: 'n_pelotao', etapa: 1 }] });
C.acao('campo_espadas', { t: 'Descer à trincheira onde o Pelotão descansa', cena: 'n_pelotao_trincheira', missao: 'n_pelotao', ico: 'porta',
  se: [{ missao: 'n_pelotao', estado: 'ativa' }, { missao: 'n_pelotao', etapa: 2 }] });
C.acao('campo_espadas', { t: 'Esperar o Pelotão na linha de marcha', cena: 'n_pelotao_fim', missao: 'n_pelotao', ico: 'luta',
  se: [{ missao: 'n_pelotao', estado: 'ativa' }, { missao: 'n_pelotao', etapa: 3 }] });

C.rumor({ reg: 'planicie_rubra', txt: 'No Acampamento Rubro acham gente pobre morta de manhã com a boca vazia. Nenhum dente. A lavadeira Teda pergunta a todo mundo, e ninguém responde, porque dente é dinheiro.', missao: 'n_dentes', se: { missao: 'n_dentes', estado: 'nova' } });
C.rumor({ reg: 'planicie_rubra', txt: 'A Companhia dos Cardos perdeu os dois campeões envenenados na véspera do Círculo. A capitã procura um par de estrangeiros. Precisa ser um par: nem um a mais.', missao: 'n_duelo', se: { missao: 'n_duelo', estado: 'nova' } });
C.rumor({ reg: ['planicie_rubra', 'durnhal'], txt: 'O contador da Ponte Partida diz que tem gente viva na outra margem, cercada pelos mortos do rio. Ele cobra para contar. Para atravessar, cobra mais. A corda dele aguenta dois.', missao: 'n_ponte', se: { missao: 'n_ponte', estado: 'nova' } });
C.rumor({ reg: ['planicie_rubra', 'aelvarin'], txt: 'Uma coisa feita de muitos soldados costurados anda em linha reta pelo Campo das Mil Espadas. Ferro e Seiva puseram preço nela. Preços diferentes, porque querem coisas diferentes.', missao: 'n_pelotao', se: { missao: 'n_pelotao', estado: 'nova' } });
C.rumor({ reg: 'planicie_rubra', txt: 'Os mortos da Planície pararam de levantar. Os mercenários estão sem serviço e com fome. Gente com fome e espada é pior que guerra.', se: { aspecto: 'guerra', v: 'destruido' } });
C.rumor({ reg: ['planicie_rubra', 'durnhal'], txt: 'O capelão Dovel voltou para Ferrumgard com uma carroça coberta de lona. Dizem que as forjas do Império já estão costurando o segundo.', se: { flag: 'n_pelotao_dovel' } });
C.rumor({ reg: 'planicie_rubra', txt: 'Descobriram na Ponte Partida que Ferro e Seiva compravam os mesmos dentes. No Acampamento, um soldado perguntou quantas das baixas da guerra existiram de verdade. Enforcaram ele antes da resposta.', se: { flag: 'n_dentes_exposto' } });

/* =====================================================================
   O PREÇO DOS DENTES (n_dentes) — investigação e intriga, Acampamento Rubro
   ===================================================================== */
C.cena('n_dentes_lavadeira', {
  t: 'A Boca Vazia',
  nos: {
    ini: {
      txt: [
        'Atrás da Tenda do Corte, onde os mercenários bebem entre uma batalha e outra, uma mulher de braços vermelhos de lixívia lava camisas em duas tinas: uma para a lona de Ferro, outra para a de Seiva. A água das duas tem a mesma cor.',
        '— Teda — diz ela, sem parar de esfregar. — Meu marido era coveiro do acampamento. Acharam ele ontem atrás das latrinas, com a garganta aberta e a boca vazia. Nenhum dente. É o quarto neste mês. Todos gente que ninguém sente falta: coveiro, carregador, lavadeira.',
        '— Ninguém investiga. Morto pobre não rende. Eu tenho vinte peças guardadas. É tudo.'
      ],
      extra: [
        { se: { aspecto: 'guerra', v: 'destruido' }, txt: '— Desde que os mortos pararam de levantar, as batalhas rarearam — diz Teda. — Pouca batalha, pouco morto. Pouco morto, pouco dente. Entende?' },
        { se: { flag: 'n_minas_leste' }, txt: '— E semana passada chegaram condenados fugidos de Durnhal, magros que dava dó. A Companhia do Alicate comprou todos por uma ninharia. Ninguém viu nenhum deles desde então.' }
      ],
      op: [
        { t: 'Aceitar as vinte peças e o serviço', fx: [{ ouro: 20 }, { missao: 'n_dentes', etapa: 0 }, { missao: 'n_dentes', etapa: 1 }], ir: 'aceito' },
        { t: 'Aceitar o serviço, mas não o dinheiro', fx: [{ rep: 'povo', v: 1 }, { missao: 'n_dentes', etapa: 0 }, { missao: 'n_dentes', etapa: 1 }], ir: 'aceito' },
        { t: 'Perguntar por que alguém quer dentes', ir: 'dentes' },
        { t: 'Ir embora', fim: true }
      ]
    },
    dentes: {
      txt: [
        'Teda ri sem achar graça. — Aqui na Planície, dente é prova. Ferro paga uma prata por dente de soldado da Seiva. A Seiva paga uma prata por dente de soldado de Ferro. Quem leva os dentes é a Companhia do Alicate: recolhe a boca dos mortos depois de cada batalha.',
        '— E ninguém sabe dizer de que lado um dente lutou.'
      ],
      op: [
        { t: 'Aceitar o serviço', fx: [{ missao: 'n_dentes', etapa: 0 }, { missao: 'n_dentes', etapa: 1 }], ir: 'aceito' },
        { t: 'Ir embora', fim: true }
      ]
    },
    aceito: {
      txt: 'Teda volta para as tinas. — O corpo do Brás ainda está na tenda dos mortos, para quem quiser olhar. Os barbeiros-cirurgiões ficam na rua das lonas brancas. E os pobres dormem nas tendas do barranco, onde ninguém patrulha.',
      op: [
        { t: 'Começar pela tenda dos mortos', fim: true },
        { t: 'Ajudar Teda a torcer a última camisa', fim: true }
      ]
    }
  }
});

C.cena('n_dentes_noite', {
  t: 'A Rua das Lonas Brancas',
  nos: {
    ini: {
      txt: 'O Acampamento Rubro à noite é feito de fogueiras, bêbados e gente que não dorme. Em algum lugar entre as lonas, alguém com ferramentas de barbeiro está esperando o próximo pobre.',
      op: [
        { t: 'Andar entre as lonas de mão na arma', ir: 'meio' },
        { t: 'Comprar um caneco e escutar as conversas (1 po)', fx: [{ ouro: -1 }], ir: 'meio' }
      ]
    },
    meio: {
      txt: 'Cada pista custa uma noite, e cada noite pode custar um morto.',
      op: [
        { t: 'Examinar o corpo do coveiro na tenda dos mortos', se: { semFlag: 'n_dentes_p_corpo' }, fx: [{ flag: 'n_dentes_p_corpo' }], teste: { per: 'medicina', cd: 13 }, ok: 'corpo_ok', falha: 'corpo_falha' },
        { t: 'Perguntar aos barbeiros-cirurgiões quem tem um boticão daquele tamanho', se: { semFlag: 'n_dentes_p_barb' }, fx: [{ flag: 'n_dentes_p_barb' }], teste: { per: 'investigacao', cd: 13 }, ok: 'barb_ok', falha: 'barb_falha' },
        { t: 'Vigiar as tendas do barranco durante a noite', se: { semFlag: 'n_dentes_p_vigia' }, fx: [{ flag: 'n_dentes_p_vigia' }], teste: { per: 'percepcao', cd: 14, quem: 'grupo' }, ok: 'vigia_ok', falha: 'vigia_falha' },
        { t: 'Visitar o curral da Companhia do Alicate, onde estão os condenados de Durnhal', se: [{ flag: 'n_minas_leste' }, { semFlag: 'n_dentes_curral' }], ir: 'curral' },
        { t: 'Confrontar o culpado', se: { cont: ['n_dentes_pistas', '>=', 2] }, mostrar: 'Ainda não há provas suficientes. Sigam pelo menos duas pistas.', ir: 'cass' },
        { t: 'Voltar depois', fim: true },
        { t: 'Dormir uma noite na Tenda do Corte (5 po)', descanso: 'longo', custo: 5 }
      ]
    },
    corpo_ok: {
      txt: [
        'Os dentes foram tirados depois da morte, um por um, com um boticão grande, sem quebrar nenhuma raiz. Trabalho limpo, de quem faz isso todo dia. A garganta foi cortada da esquerda para a direita por alguém canhoto, com navalha de barbeiro.',
        'Na gengiva do morto, presa entre dois buracos, uma lasca de couro tingido de vermelho: o mesmo couro das luvas da Companhia do Alicate.'
      ],
      fx: [{ soma: 'n_dentes_pistas', v: 1 }],
      op: [
        { t: 'Guardar a lasca de couro', ir: 'meio' },
        { t: 'Cobrir o rosto do morto', ir: 'meio' }
      ]
    },
    corpo_falha: {
      txt: 'O corpo já passou dois dias no calor da Planície. O que {ator} consegue ver é o que qualquer um veria: uma boca que virou um buraco. O cheiro fica nas roupas até o dia seguinte.',
      op: [
        { t: 'Sair para respirar', ir: 'meio' },
        { t: 'Cobrir o rosto do morto', ir: 'meio' }
      ]
    },
    barb_ok: {
      txt: 'Os barbeiros-cirurgiões riem da pergunta. Boticão daquele tamanho é para dente de morto, que endurece: ninguém usa em vivo. Só a Companhia do Alicate tem. Um deles baixa a voz. — O sobrinho do Alicate, Cass, era aprendiz aqui na rua. Canhoto. Foi mandado embora porque gostava demais do serviço.',
      fx: [{ soma: 'n_dentes_pistas', v: 1 }, { flag: 'n_dentes_nome' }],
      op: [
        { t: 'Agradecer ao barbeiro', ir: 'meio' },
        { t: 'Perguntar onde Cass dorme', ir: 'meio' }
      ]
    },
    barb_falha: {
      txt: 'Os barbeiros-cirurgiões fecham as lonas na cara de {voces}. Na Planície, quem pergunta demais sobre os dentes vira dente.',
      op: [
        { t: 'Ir embora da rua das lonas brancas', ir: 'meio' },
        { t: 'Bater na lona mais uma vez, só para incomodar', ir: 'meio' }
      ]
    },
    vigia_ok: {
      txt: [
        'Perto da meia-noite, três vultos de luvas vermelhas entram nas tendas do barranco. Saem arrastando um carregador velho pelo pé, com um pano enfiado na boca. Um deles, magro e canhoto, carrega uma bolsa de couro com ferramentas que tilintam.',
        '{Voces} chega{m} antes da navalha.'
      ],
      op: [{ t: 'Atacar', luta: { inim: [['bandido', 3], ['capitao_bandido', 1]], ok: 'vigia_luta', fuga: 'meio' } }, { t: 'Seguir os homens de longe até onde eles levam o velho', fx: [{ trevas: 1, em: 'lider' }], teste: { per: 'furtividade', cd: 14 }, ok: 'cass', falha: 'vigia_falha' }]
    },
    vigia_luta: {
      txt: 'Os homens do Alicate ficam no barro. O carregador velho cospe o pano e chora, agarrado à perna de {ator}. O canhoto da bolsa de ferramentas fugiu antes do fim, mas deixou cair a bolsa. Dentro, um boticão grande, uma navalha e trinta e dois dentes frescos embrulhados num lenço.',
      fx: [{ soma: 'n_dentes_pistas', v: 2 }, { flag: 'n_dentes_bolsa' }, { rep: 'povo', v: 1 }],
      op: [
        { t: 'Levar o velho de volta para a tenda', ir: 'meio' },
        { t: 'Guardar a bolsa de ferramentas como prova', ir: 'meio' }
      ]
    },
    vigia_falha: {
      txt: 'A noite passa sem nada. De manhã, acham uma lavadeira morta no outro lado do acampamento, com a boca vazia. Eles mudaram de lugar.',
      fx: [{ dias: 1 }],
      op: [
        { t: 'Ir ver o corpo da lavadeira', ir: 'meio' },
        { t: 'Voltar a vigiar, mais atento', ir: 'meio' }
      ]
    },
    curral: {
      txt: [
        'O curral do Alicate é uma cerca de estacas atrás das tendas da Companhia. Dentro, os condenados fugidos das Minas de Durn estão amarrados pelo pescoço numa corda comprida, como mulas. Faltam alguns. Os que sobram têm os dentes contados a carvão na testa.',
        'Uma mulher reconhece {voces}. Tem PÃO SEM SELO marcado no rosto.'
      ],
      fx: [{ flag: 'n_dentes_curral' }, { soma: 'n_dentes_pistas', v: 1 }],
      op: [
        { t: 'Cortar a corda e soltar todos', luta: { inim: [['bandido', 4]], ok: 'curral_livre', fuga: 'meio' } },
        { t: 'Comprar os condenados do guarda do curral (80 po)', se: { ouro: 80 }, fx: [{ ouro: -80 }], ir: 'curral_livre' },
        { t: 'Deixar para depois', ir: 'meio' }
      ]
    },
    curral_livre: {
      txt: 'Os condenados de Durn somem entre as tendas antes do amanhecer, de novo fugitivos, de novo sem nada. Edda Corrente, ou o que sobrou dela, aperta a mão de {lider} uma vez, com força, e vai embora sem dizer nada. Já disse tudo nas minas.',
      fx: [{ flag: 'n_dentes_condenados_livres' }, { rep: 'povo', v: 1 }],
      op: [
        { t: 'Deixar Edda ir', ir: 'meio' },
        { t: 'Apagar os números de carvão da testa de um deles', ir: 'meio' }
      ]
    },
    cass: {
      txt: [
        'Cass Brack é encontrado na tenda do tio, limpando um boticão com um pano. Não tenta fugir. Olha para {voces} como um açougueiro olha para um freguês que reclama do preço.',
        '— Semana quieta, sem batalha, e o tio tem cota para entregar na Ponte Partida. O que eu devia fazer? Esperar a guerra? — Ele dá de ombros. — Meu tio sabe. Os compradores da Ponte também sabem. Dente é dente. Ninguém pergunta de quem.'
      ],
      fx: [{ flag: 'n_dentes_cass' }, { missao: 'n_dentes', etapa: 2 }],
      op: [
        { t: 'Amarrar Cass e levá-lo junto', fx: [{ flag: 'n_dentes_cass_preso' }], ir: 'fim' },
        { t: 'Matar Cass ali mesmo', fx: [{ flag: 'n_dentes_cass_morto' }, { trevas: 1, em: 'escolher' }], ir: 'morto' }
      ]
    },
    morto: {
      txt: 'Cass morre surpreso, como se tivesse sido cobrado duas vezes pelo mesmo serviço. O boticão cai no chão de terra. Lá fora, ninguém se vira para olhar.',
      op: [
        { t: 'Limpar o boticão no avental dele', ir: 'fim' },
        { t: 'Sair sem olhar para o corpo', ir: 'fim' }
      ]
    },
    fim: {
      txt: 'A troca da Companhia do Alicate acontece na Ponte Partida: Ferro compra de madrugada, Seiva compra ao entardecer. Na mesma mesa.',
      op: [
        { t: 'Ir até a Ponte Partida', fim: true },
        { t: 'Contar a Teda o que descobriram', fim: true }
      ]
    }
  }
});

C.cena('n_dentes_ponte', {
  t: 'Uma Mesa, Dois Compradores',
  nos: {
    ini: {
      txt: [
        'Na metade da Ponte Partida que restou, sobre o rio de água vermelha, Tadeu Meia-Ponte aluga a mesa dele para negócios que não podem acontecer em nenhum dos dois acampamentos. Ao amanhecer, o Tenente Gaspard Rhee, pagador de Ferro, compra um saco de dentes da Companhia do Alicate. Conta um por um. Paga com prata de Ferro.',
        'Ao entardecer, na mesma mesa, o Senhor Olvo, Mordomo humano da Seiva, compra outro saco do mesmo homem. Conta com luvas. Paga com moedas de folha dourada.',
        'Os dentes são do mesmo barril.'
      ],
      op: [
        { t: 'Mostrar a Gaspard que a Seiva compra os mesmos dentes', ir: 'gaspard' },
        { t: 'Mostrar a Olvo que Ferro compra os mesmos dentes', ir: 'olvo' },
        { t: 'Juntar os dois compradores na mesma mesa, na mesma hora', se: { semFlag: 'n_dentes_t_juntos' }, fx: [{ flag: 'n_dentes_t_juntos' }], teste: { per: 'enganacao', cd: 15 }, ok: 'juntos', falha: 'juntos_falha' }
      ]
    },
    gaspard: {
      txt: [
        'Gaspard escuta tudo, sem pressa, e depois sorri como quem escuta uma criança contar que o céu é azul. — E daí? Ferrumgard me manda prata por cada baixa inimiga provada. Eu provo. Fico com um terço. Se a guerra ficar parecendo que está sendo vencida, mandam mais prata.',
        '— Quer uma parte? — Ele empurra cinquenta peças pela mesa. — Ou quer que o Alicate desapareça? Ele sabe demais. Pago duzentas por isso.'
      ],
      op: [
        { t: 'Aceitar as cinquenta peças pelo silêncio', fx: [{ ouro: 50 }, { flag: 'n_dentes_gaspard' }, { missao: 'n_dentes', etapa: 3 }], ir: 'fim' },
        { t: 'Aceitar o contrato para matar o Alicate', fx: [{ flag: 'n_dentes_contrato_alicate' }, { missao: 'n_dentes', etapa: 3 }], ir: 'fim' },
        { t: 'Recusar tudo', fx: [{ missao: 'n_dentes', etapa: 3 }], ir: 'fim' }
      ]
    },
    olvo: {
      txt: [
        'O Senhor Olvo tira as luvas, devagar, e examina um dente contra a luz. — Os elfos não sabem contar humanos — diz. — Contam folhas, estações, séculos. Gente, não. Se eu levar dentes, eles ficam contentes. Se eu levar menos, eles ficam curiosos. Curiosidade de elfo é perigosa.',
        'Ele põe uma moeda de folha dourada na mesa. — Por esquecer o que viu.'
      ],
      op: [
        { t: 'Aceitar a moeda', fx: [{ ouro: 40 }, { flag: 'n_dentes_olvo' }, { missao: 'n_dentes', etapa: 3 }], ir: 'fim' },
        { t: 'Recusar a moeda', fx: [{ missao: 'n_dentes', etapa: 3 }], ir: 'fim' }
      ]
    },
    juntos: {
      txt: [
        'Gaspard chega uma hora atrasado e Olvo uma hora adiantado, como foi arrumado. Por um instante, os dois homens ficam frente a frente diante do mesmo saco de dentes, cada um com sua bolsa na mão.',
        'Depois de um silêncio comprido, Gaspard ri. Olvo também. Nenhum dos dois parece surpreso. Os dois exércitos pagam pelos mesmos mortos, e os dois pagadores sabiam. A guerra na Planície rende relatório para os dois impérios, e relatório rende verba.',
        '— Isso nunca aconteceu — diz Gaspard. — Concordo — diz Olvo. Os dois olham para {voces}, esperando o preço.'
      ],
      op: [
        { t: 'Cobrar caro pelo silêncio dos dois (200 po)', fx: [{ ouro: 200 }, { trevas: 1, em: 'todos' }, { flag: 'n_dentes_chantagem' }, { missao: 'n_dentes', etapa: 3 }], ir: 'fim' },
        { t: 'Recusar e contar tudo no Acampamento', fx: [{ flag: 'n_dentes_exposto' }, { rep: 'ferro', v: -1 }, { rep: 'vida', v: -1 }, { missao: 'n_dentes', etapa: 3 }], ir: 'exposto' }
      ]
    },
    juntos_falha: {
      txt: 'Gaspard desconfia do recado e não aparece. Olvo aparece, compra o saco e vai embora sem ouvir ninguém. A mesa de Tadeu fica vazia, como a boca dos mortos.',
      op: [
        { t: 'Esperar o próximo comprador', ir: 'ini' },
        { t: 'Pagar a Tadeu pela mesa vazia (1 po)', fx: [{ ouro: -1 }], ir: 'ini' }
      ]
    },
    exposto: {
      txt: 'Gaspard e Olvo se despedem com uma reverência mínima, cada um para o seu lado da Planície. Nenhum dos dois parece preocupado. Eles sabem que um soldado que descobre que a própria morte vai ser vendida duas vezes não deixa de ser soldado. Só fica mais barato.',
      op: [
        { t: 'Voltar ao Acampamento e contar a todos', fim: true },
        { t: 'Cuspir no rio vermelho', fim: true }
      ]
    },
    fim: {
      txt: 'Tadeu Meia-Ponte cobra o aluguel da mesa de todo mundo, inclusive de {voces}. O rio vermelho corre embaixo, sem pressa. Resta o Alicate, no Acampamento.',
      op: [
        { t: 'Pagar a mesa e voltar ao Acampamento (1 po)', fx: [{ ouro: -1 }], fim: true },
        { t: 'Ir embora sem pagar', fim: true }
      ]
    }
  }
});

C.cena('n_dentes_fim', {
  t: 'O Alicate',
  nos: {
    ini: {
      txt: [
        'Orsolo Brack, o Alicate, é um homem grande e calmo, de luvas vermelhas e avental de couro. A tenda dele é cheia de barris pequenos, todos fechados, todos com o mesmo barulho quando alguém esbarra: um chacoalhar seco, como de cascalho.',
        '— Meu sobrinho exagerou — diz. — Mas o negócio é honesto: eu vendo prova. Os impérios compram. Se eles soubessem contar, eu não teria serviço.'
      ],
      extra: [
        { se: { flag: 'n_dentes_cass_preso' }, txt: 'Cass está amarrado na porta da tenda, olhando para o tio. O tio não olha para ele.' },
        { se: { flag: 'n_dentes_exposto' }, txt: 'Lá fora, uma multidão de mercenários se junta, sem pressa. Alguém contou o que acontece na mesa da Ponte Partida. Eles querem saber quantos dentes deles já foram vendidos de antemão.' }
      ],
      op: [
        { t: 'Levar Cass ao Conselho de Capitães do acampamento', se: { flag: 'n_dentes_cass_preso' }, ir: 'conselho' },
        { t: 'Entregar o Alicate à multidão lá fora', se: { flag: 'n_dentes_exposto' }, ir: 'multidao' },
        { t: 'Aceitar a parte que o Alicate oferece no negócio', ir: 'socio' },
        { t: 'Cumprir o contrato de Gaspard e matar o Alicate', se: { flag: 'n_dentes_contrato_alicate' }, ir: 'matar' },
        { t: 'Exigir que ele pague a Teda pelo marido', teste: { per: 'intimidacao', cd: 15 }, ok: 'paga', falha: 'luta' }
      ]
    },
    conselho: {
      txt: [
        'O Conselho de Capitães se reúne na Tenda do Corte, sete mercenários de sete companhias, cada um com uma caneca. A lei de lona é simples: quem mata no acampamento sem contrato paga com a vida.',
        'Cass é enforcado ao meio-dia no mastro da Tenda do Corte. Orsolo paga ao Conselho a multa pelo sobrinho, em prata de Ferro, e o negócio dos dentes continua na semana seguinte, com dentes de mortos de verdade, até a próxima semana quieta.'
      ],
      fx: [{ rep: 'povo', v: 1 }],
      op: [
        { t: 'Assistir ao enforcamento', ir: 'teda' },
        { t: 'Não ficar para ver', ir: 'teda' }
      ]
    },
    multidao: {
      txt: [
        'Os mercenários entram na tenda devagar, como quem entra numa igreja. Orsolo tenta falar. Não termina.',
        'Quando a multidão sai, os barris estão abertos e virados, e o chão da tenda é um tapete de dentes. Alguém pôs fogo na lona. Ninguém apaga. Naquela noite, nas duas linhas da Planície, soldados de Ferro e de Seiva contam os próprios dentes com a língua antes de dormir.'
      ],
      fx: [{ flag: 'n_dentes_motim' }, { rep: 'povo', v: 2 }, { trevas: 1, em: 'lider' }],
      op: [
        { t: 'Ajudar a apagar a lona', ir: 'teda' },
        { t: 'Deixar queimar', ir: 'teda' }
      ]
    },
    socio: {
      txt: [
        'Orsolo abre um barril e mostra o conteúdo, como quem mostra um cofre. — Uma parte em cada dez sacos. A gente não precisa matar mais ninguém. Só preciso de gente por perto quando a semana estiver quieta.',
        'É muito dinheiro. É dinheiro feito de boca.'
      ],
      op: [
        { t: 'Aceitar', fx: [{ ouro: 300 }, { trevas: 2, em: 'todos' }, { flag: 'n_dentes_socios' }, { xp: 400 }, { missao: 'n_dentes', fim: 'concluida' }], ir: 'socio_fim' },
        { t: 'Recusar', ir: 'ini' }
      ]
    },
    socio_fim: {
      txt: 'Teda nunca recebe resposta. Na semana seguinte, a lavadeira das tinas é outra mulher. Ninguém pergunta onde está a primeira, e {voces} não pergunta{m} também.',
      op: [
        { t: 'Contar o dinheiro', fim: true },
        { t: 'Beber até esquecer o rosto de Teda', fim: true }
      ]
    },
    matar: {
      txt: 'Orsolo entende a visita antes de qualquer palavra. Os homens dele já estão de pé.',
      op: [{ t: 'Lutar', luta: { inim: [['capitao_bandido', 1], ['bandido', 4]], ok: 'matar_fim', titulo: 'A Companhia do Alicate' } }, { t: 'Oferecer a Orsolo uma última chance de pagar', teste: { per: 'intimidacao', cd: 15 }, ok: 'paga', falha: 'luta' }]
    },
    matar_fim: {
      txt: 'O Alicate cai entre os próprios barris. Um deles racha e espalha dentes pelo chão. No dia seguinte, Gaspard paga as duzentas peças na mesa da Ponte e nomeia um novo recolhedor para a Planície. É um homem dele. O negócio continua, agora com um terço a mais para Ferro.',
      fx: [{ ouro: 200 }, { rep: 'ferro', v: 1 }],
      op: [
        { t: 'Pegar a bolsa do Alicate para Teda', ir: 'teda' },
        { t: 'Deixar tudo onde caiu', ir: 'teda' }
      ]
    },
    paga: {
      txt: 'Orsolo pesa {voces} com os olhos e decide que não vale a pena. Abre um barril pequeno, tira de baixo dos dentes uma bolsa de prata e joga na mesa. — Para a viúva. E para que ninguém mais da minha casa tire dente de vivo. Palavra de Alicate. — Ninguém sabe quanto vale a palavra de um Alicate.',
      fx: [{ flag: 'n_dentes_pagou' }],
      op: [
        { t: 'Pegar a bolsa e sair', ir: 'teda' },
        { t: 'Dizer a Orsolo que vão voltar para conferir', ir: 'teda' }
      ]
    },
    luta: {
      txt: 'Orsolo assobia. Os homens da Companhia saem de trás dos barris com porretes e boticões.',
      op: [{ t: 'Lutar', luta: { inim: [['capitao_bandido', 1], ['bandido', 4]], ok: 'luta_fim', titulo: 'A Companhia do Alicate' } }, { t: 'Recuar até a porta e negociar de novo', teste: { per: 'persuasao', cd: 16 }, ok: 'paga', falha: 'luta', falhaFx: [{ dano: '1d8', t: 'cont', em: 'ator' }] }]
    },
    luta_fim: {
      txt: 'Quando acaba, o Alicate está no chão e a tenda tem mais dentes espalhados do que antes. {Voces} leva{m} a bolsa de prata dele para Teda.',
      fx: [{ flag: 'n_dentes_pagou' }],
      op: [
        { t: 'Levar a prata a Teda', ir: 'teda' },
        { t: 'Contar os dentes espalhados, só para saber', ir: 'teda' }
      ]
    },
    teda: {
      txt: [
        'Teda recebe a notícia nas tinas, com os braços na água vermelha. Não comemora. Pergunta só se o Brás vai ser enterrado com os dentes. Não vai: os dentes do Brás já foram vendidos, na semana passada, para um dos dois lados.',
        'Ela enxuga as mãos e diz que vai usar o dinheiro para comprar um menino de doze anos que a Companhia da Lona Preta vende para carregar lanças. — Não é meu — diz. — Mas também não é de ninguém.'
      ],
      extra: [{ se: { flag: 'n_dentes_condenados_livres' }, txt: 'Na despedida, Teda conta que uma mulher com PÃO SEM SELO marcado no rosto passou nas tinas de madrugada, lavou o rosto e seguiu para o sul.' }],
      fx: [{ xp: 600 }, { missao: 'n_dentes', fim: 'concluida' }],
      op: [
        { t: 'Ajudar Teda a escolher o menino', fim: true },
        { t: 'Ir embora antes do fim da tarde', fim: true }
      ]
    }
  }
});

/* =====================================================================
   O DUELO DE PARES (n_duelo) — dupla, Acampamento Rubro
   ===================================================================== */
C.cena('n_duelo_cardos', {
  t: 'A Lei do Par',
  nos: {
    ini: {
      txt: [
        'Vera Cardo tem uma cicatriz que atravessa os dois lábios e o hábito de sorrir com ela. A Companhia dos Cardos luta pela Seiva nesta temporada. Na anterior, lutou por Ferro.',
        '— Amanhã ao meio-dia, no Círculo, os Cardos disputam com a Lona Preta o direito de colher o Campo das Mil Espadas neste mês: as armas, as botas, os anéis dos mortos. É o que paga o inverno.',
        '— A lei do acampamento é a Lei do Par: briga entre companhias se resolve no Círculo, com dois campeões de cada lado. Um para lutar, outro para levantar quem cair. Nem um a mais, nem um a menos. Meus dois campeões morreram ontem, envenenados no vinho. Preciso de um par. Pago duzentas.'
      ],
      op: [
        { t: 'Aceitar ser o par dos Cardos', fx: [{ missao: 'n_duelo', etapa: 0 }, { missao: 'n_duelo', etapa: 1 }], ir: 'aceito' },
        { t: 'Perguntar quem envenenou os campeões', ir: 'veneno' },
        { t: 'Recusar', fim: true }
      ]
    },
    veneno: {
      txt: '— A Lona Preta, claro — diz Vera, rápido demais. — Quem mais ganharia? — Ela não espera resposta.',
      op: [
        { t: 'Aceitar ser o par dos Cardos', fx: [{ missao: 'n_duelo', etapa: 0 }, { missao: 'n_duelo', etapa: 1 }], ir: 'aceito' },
        { t: 'Recusar', fim: true }
      ]
    },
    aceito: {
      txt: [
        'Vera aperta a mão de {lider}. A mão dela é seca e fria. — Amanhã, ao meio-dia. Decidam quem são os dois. Quem não entrar no Círculo assiste de fora, e se puser um pé na areia, os Cardos perdem.',
        'No Círculo só entram dois. A lei não tem exceção.'
      ],
      op: [
        { t: 'Decidir quem entra no Círculo', fim: true },
        { t: 'Perguntar o nome dos campeões mortos', fim: true }
      ]
    }
  }
});

C.cena('n_duelo_vespera', {
  t: 'A Véspera do Círculo',
  nos: {
    ini: {
      txt: 'A véspera de um duelo no Acampamento Rubro é um feriado. Os agenciadores de aposta montam bancas, os bêbados escolhem lados e os campeões dormem cedo, ou fingem.',
      op: [
        { t: 'Andar pelo acampamento', ir: 'meio' },
        { t: 'Apostar um pouco em si mesmo (5 po)', fx: [{ ouro: -5 }], ir: 'meio' }
      ]
    },
    meio: {
      txt: 'O Círculo é amanhã ao meio-dia.',
      op: [
        { t: 'Examinar o vinho que matou os campeões dos Cardos', se: { semFlag: 'n_duelo_t_vinho' }, fx: [{ flag: 'n_duelo_t_vinho' }], teste: { per: 'medicina', cd: 13 }, ok: 'vinho_ok', falha: 'vinho_falha' },
        { t: 'Conversar com o agenciador das apostas', se: { semFlag: 'n_duelo_t_banca' }, fx: [{ flag: 'n_duelo_t_banca' }], teste: { per: 'persuasao', cd: 14 }, ok: 'banca_ok', falha: 'banca_falha' },
        { t: 'Visitar a fogueira dos campeões da Lona Preta', se: { semFlag: 'n_duelo_t_lona' }, fx: [{ flag: 'n_duelo_t_lona' }], ir: 'lona' },
        { t: 'Descansar para o Círculo', fx: [{ missao: 'n_duelo', etapa: 2 }], ir: 'descanso' },
        { t: 'Afiar as armas e descansar um pouco', descanso: 'curto' }
      ]
    },
    vinho_ok: {
      txt: [
        'O vinho tem cheiro de amêndoa amarga: raiz-de-viúva, vendida no próprio acampamento. Mas a garrafa tem o lacre da adega dos Cardos, intacto por fora e cortado por dentro, com uma lâmina fina. Quem envenenou tinha a chave da adega.',
        'A chave da adega fica no cinto da capitã.'
      ],
      fx: [{ flag: 'n_duelo_veneno' }],
      op: [
        { t: 'Guardar a garrafa', ir: 'meio' },
        { t: 'Quebrar a garrafa no chão', ir: 'meio' }
      ]
    },
    vinho_falha: {
      txt: 'A garrafa foi lavada. Alguém foi cuidadoso. Isso, por si só, já diz alguma coisa.',
      op: [
        { t: 'Desistir do vinho', ir: 'meio' },
        { t: 'Cheirar a garrafa mais uma vez', ir: 'meio' }
      ]
    },
    banca_ok: {
      txt: [
        'O agenciador conta tudo depois de uma bebida e uma ameaça educada. A maior aposta da semana é de Vera Cardo, feita por um intermediário: quinhentas peças contra o próprio par. Contra os Cardos.',
        '— Os campeões antigos sabiam — diz ele. — Ela pediu que eles perdessem. Eles disseram que não. Agora estão mortos, e quem vai entrar no Círculo são estrangeiros que ninguém conhece. A capitã acha que estrangeiro perde.'
      ],
      fx: [{ flag: 'n_duelo_aposta' }],
      op: [
        { t: 'Guardar a informação', ir: 'meio' },
        { t: 'Apostar nos Cardos, contra a capitã (10 po)', fx: [{ ouro: -10 }, { flag: 'n_duelo_aposta_propria' }], ir: 'meio' }
      ]
    },
    banca_falha: {
      txt: 'O agenciador só fala de números, e os números que ele fala são as chances de o par dos Cardos morrer amanhã. São boas. Para quem aposta contra.',
      op: [
        { t: 'Rir das chances', ir: 'meio' },
        { t: 'Ir embora sem apostar', ir: 'meio' }
      ]
    },
    lona: {
      txt: [
        'Na fogueira da Lona Preta, Hask Lona afia um machado de batalha em silêncio. Tem uns trinta anos e cicatrizes de dez anos de Círculo. Ao lado dele, um rapaz de quinze anos segura uma lança grande demais e treme tanto que a ponta balança.',
        '— Meu irmão, Wil — diz Hask, sem levantar os olhos. — Meu par morreu de febre. A Companhia disse: ou ele luta comigo, ou vai carregar lança na linha de frente. Na linha de frente ele morre em uma semana. Ao meu lado, talvez não.',
        '— Amanhã, não me façam escolher entre ele e a vitória. Eu escolho a vitória. É a única coisa que mantém ele vivo.'
      ],
      op: [
        { t: 'Dizer a Wil que fique atrás do irmão', ir: 'meio' },
        { t: 'Ir embora sem responder', ir: 'meio' }
      ]
    },
    descanso: {
      txt: 'A noite passa com o barulho das bancas de aposta. De manhã, o acampamento inteiro está em volta do Círculo, uma roda de areia cercada de lanças fincadas no chão. Só dois podem entrar.',
      op: [
        { t: 'Entrar no Círculo de cabeça erguida', fim: true },
        { t: 'Olhar a multidão uma última vez', fim: true }
      ]
    }
  }
});

C.cena('n_duelo_circulo', {
  t: 'O Círculo',
  nos: {
    ini: {
      txt: [
        'A areia do Círculo é vermelha como o resto da Planície, mas mais funda: dizem que é a areia mais regada do mundo. O Mestre do Círculo, um velho de um braço só, lê a Lei do Par em voz alta. Dois contra dois. A luta termina quando um par está morto ou se rende. Quem entra e sai sem lutar perde.',
        'Do outro lado, Hask Lona levanta o machado. Wil levanta a lança. A ponta treme.'
      ],
      extra: [{ se: { flag: 'n_duelo_aposta' }, txt: 'Na beira do Círculo, Vera Cardo faz um sinal mínimo com a cabeça para {lider}, e mostra três dedos: trezentas peças, se o par dos Cardos cair cedo.' }],
      op: [
        { t: 'Pedir a Wil que se renda antes do primeiro golpe', teste: { per: 'persuasao', cd: 14 }, ok: 'wil_rende', falha: 'luta_dois' },
        { t: 'Assustar Wil para fora do Círculo', teste: { per: 'intimidacao', cd: 14 }, ok: 'wil_rende', falha: 'luta_dois' },
        { t: 'Lutar contra os dois', ir: 'luta_dois' },
        { t: 'Perder de propósito, como Vera quer', se: { flag: 'n_duelo_aposta' }, ir: 'perder' }
      ]
    },
    wil_rende: {
      txt: [
        'Wil olha para o irmão. Hask não olha de volta. O rapaz larga a lança na areia e sai do Círculo de cabeça baixa, entre vaias. Pela lei, a Lona Preta agora pode vendê-lo, e vai.',
        'Hask fica sozinho, dois contra um. Não se rende. Nunca se rendeu.'
      ],
      fx: [{ flag: 'n_duelo_wil_rendido' }],
      op: [{ t: 'Lutar contra Hask', luta: { inim: [['n_hask', 1]], ok: 'hask_caido', derrota: 'derrota', semEscala: true, titulo: 'A Lei do Par' } }, { t: 'Pedir a Hask que se renda também', teste: { per: 'persuasao', cd: 18 }, ok: 'vitoria', falha: 'wil_rende', falhaFx: [{ dano: '1d8', t: 'cort', em: 'ator' }] }]
    },
    luta_dois: {
      txt: 'Hask avança primeiro, rápido demais para o tamanho que tem. Wil vem atrás, gritando para ter coragem.',
      op: [{ t: 'Lutar', luta: { inim: [['n_hask', 1], ['n_wil', 1]], ok: 'dois_caidos', derrota: 'derrota', semEscala: true, titulo: 'A Lei do Par' } }, { t: 'Gritar para Wil largar a lança', teste: { per: 'intimidacao', cd: 16 }, ok: 'wil_rende', falha: 'luta_dois', falhaFx: [{ dano: '1d8', t: 'cort', em: 'ator' }] }]
    },
    hask_caido: {
      txt: 'Hask Lona cai de joelhos na areia, com o machado ainda na mão, e depois de lado. A multidão urra. Do lado de fora do Círculo, Wil assiste com as mãos amarradas, porque a Companhia já o vendeu.',
      op: [
        { t: 'Fechar os olhos de Hask', ir: 'vitoria' },
        { t: 'Olhar para Wil do outro lado da cerca', ir: 'vitoria' }
      ]
    },
    dois_caidos: {
      txt: [
        'Hask está morto na areia, de olhos abertos. Wil está caído ao lado dele, vivo, com a perna aberta por um golpe e as mãos tentando segurar o sangue. Desacordado, ele não pode se render.',
        'A multidão começa a bater as lanças no chão. Sangue. O Par não terminou. O Mestre do Círculo olha para {voces} e espera.'
      ],
      op: [
        { t: 'Declarar que Wil se rendeu antes de cair', teste: { per: 'persuasao', cd: 13 }, ok: 'wil_salvo', falha: 'lei' },
        { t: 'Sair do Círculo e entregar a vitória para salvar o rapaz', fx: [{ flag: 'n_duelo_desistiu' }], ir: 'desistir' },
        { t: 'Virar as costas e deixar que o Mestre cumpra a lei', fx: [{ trevas: 2, em: 'todos' }, { flag: 'n_duelo_wil_morto' }], ir: 'costas' }
      ]
    },
    wil_salvo: {
      txt: 'O Mestre do Círculo coça o coto do braço, olha para o rapaz caído e para a multidão, e decide que já houve sangue que chegue. — O rapaz se rendeu. Eu vi. — Ninguém viu. Todo mundo aceita.',
      fx: [{ flag: 'n_duelo_wil_rendido' }],
      op: [
        { t: 'Carregar Wil para fora da areia', ir: 'vitoria' },
        { t: 'Deixar a Lona Preta recolher o rapaz', ir: 'vitoria' }
      ]
    },
    lei: {
      txt: '— A lei é a lei — diz o Mestre do Círculo. — Ou ele morre, ou os Cardos perdem.',
      op: [
        { t: 'Sair do Círculo e entregar a vitória', fx: [{ flag: 'n_duelo_desistiu' }], ir: 'desistir' },
        { t: 'Virar as costas', fx: [{ trevas: 2, em: 'todos' }, { flag: 'n_duelo_wil_morto' }], ir: 'costas' }
      ]
    },
    desistir: {
      txt: [
        'O par dos Cardos sai do Círculo andando, com o rapaz da Lona Preta vivo na areia atrás. A multidão vaia como nunca. Pela lei, a vitória é da Lona Preta, que agora não tem campeão nenhum e um rapaz de perna aberta para vender.',
        'Vera Cardo, na beira do Círculo, está sorrindo com a cicatriz. Ela acaba de ganhar a aposta.'
      ],
      fx: [{ flag: 'n_duelo_perdeu' }, { missao: 'n_duelo', etapa: 3 }],
      op: [
        { t: 'Sair do Círculo sem olhar para Vera', fim: true },
        { t: 'Ajudar a enfaixar a perna de Wil', fim: true }
      ]
    },
    costas: {
      txt: 'O par dos Cardos vira as costas para a areia. Atrás, o barulho da multidão sobe, e para, e volta mais alto. Quando o Mestre do Círculo anuncia a vitória dos Cardos, ninguém olha para o chão. Ninguém precisa.',
      fx: [{ flag: 'n_duelo_venceu' }, { missao: 'n_duelo', etapa: 3 }],
      op: [
        { t: 'Sair do Círculo', fim: true },
        { t: 'Não olhar para a areia nunca mais', fim: true }
      ]
    },
    vitoria: {
      txt: 'O Mestre do Círculo levanta o braço que tem. Os Cardos ganham o direito de colher o Campo das Mil Espadas neste mês. Na beira do Círculo, Vera Cardo aplaude como todos, com as mãos frias, e não sorri.',
      fx: [{ flag: 'n_duelo_venceu' }, { missao: 'n_duelo', etapa: 3 }],
      op: [
        { t: 'Erguer as armas para a multidão', fim: true },
        { t: 'Sair do Círculo em silêncio', fim: true }
      ]
    },
    perder: {
      txt: [
        'É fácil perder. Um passo em falso, uma guarda baixa, um joelho na areia na hora certa. Hask percebe na segunda troca de golpes e olha para {voces} com um desprezo que dói mais que o machado.',
        'O par dos Cardos se rende antes do sangue de verdade. A Lona Preta vence. Wil não precisa matar ninguém. Vera Cardo ganha a aposta.'
      ],
      fx: [{ flag: 'n_duelo_perdeu' }, { flag: 'n_duelo_vendido' }, { trevas: 1, em: 'todos' }, { dano: '2d6', t: 'cort', em: 'todos' }, { missao: 'n_duelo', etapa: 3 }],
      op: [
        { t: 'Sair do Círculo de cabeça baixa', fim: true },
        { t: 'Encarar Hask de volta', fim: true }
      ]
    },
    derrota: {
      txt: 'A areia sobe até o rosto. Quando a visão volta, o Mestre do Círculo está anunciando a vitória da Lona Preta. {Voces} {estao} vivo{s} porque Hask parou o machado antes de terminar. Ele não precisa de mais mortos.',
      fx: [{ flag: 'n_duelo_perdeu' }, { missao: 'n_duelo', etapa: 3 }],
      op: [
        { t: 'Levantar com a ajuda de Hask', fim: true },
        { t: 'Recusar a mão dele', fim: true }
      ]
    }
  }
});

C.cena('n_duelo_pagamento', {
  t: 'O Que Foi Prometido',
  nos: {
    ini: {
      txt: 'A tenda da Companhia dos Cardos cheira a couro novo e a vinho barato. Vera Cardo recebe {voces} sentada, com uma bolsa na mesa e dois homens de besta atrás dela.',
      extra: [
        { se: { flag: 'n_duelo_venceu' }, txt: '— O par ganhou — diz ela, como quem conta uma desgraça. — E eu perdi quinhentas peças numa aposta que ninguém sabe que eu fiz.' },
        { se: { flag: 'n_duelo_perdeu' }, txt: '— Que pena — diz ela, sorrindo com a cicatriz. — Os Cardos vão passar fome neste inverno. Eu não.' }
      ],
      op: [
        { t: 'Cobrar as duzentas peças', se: { flag: 'n_duelo_venceu' }, teste: { per: 'intimidacao', cd: 14 }, ok: 'paga', falha: 'calote' },
        { t: 'Mostrar aos Cardos a aposta e o lacre cortado do vinho', se: [{ flag: 'n_duelo_aposta' }, { flag: 'n_duelo_veneno' }], ir: 'denuncia' },
        { t: 'Receber as trezentas peças de Vera pela derrota', se: [{ flag: 'n_duelo_vendido' }], ir: 'vendido' },
        { t: 'Ir embora sem nada', ir: 'nada' },
        { t: 'Cobrar antes a aposta no agenciador', se: [{ flag: 'n_duelo_aposta_propria' }, { flag: 'n_duelo_venceu' }, { semFlag: 'n_duelo_cobrou' }], fx: [{ ouro: 30 }, { flag: 'n_duelo_cobrou' }], ir: 'ini' },
        { t: 'Esperar em silêncio que ela fale primeiro', ir: 'ini' }
      ]
    },
    paga: {
      txt: 'Vera conta as duzentas peças devagar, como se cada uma doesse. Doem. — Saiam do meu acampamento antes do anoitecer — diz. — A Lei do Par protege no Círculo. Fora dele, não.',
      fx: [{ ouro: 200 }, { xp: 400 }, { missao: 'n_duelo', fim: 'concluida' }],
      op: [
        { t: 'Sair antes do anoitecer', fim: true },
        { t: 'Ficar só para mostrar que não tem medo', fim: true }
      ]
    },
    calote: {
      txt: 'Vera faz um gesto. Os homens de besta levantam as armas. Do lado de fora, mais quatro Cardos entram na tenda. — A vida é o pagamento — diz ela.',
      op: [{ t: 'Lutar', luta: { inim: [['capitao_bandido', 1], ['bandido', 3]], ok: 'calote_fim', titulo: 'Os Cardos de Vera' } }, { t: 'Recuar de mãos erguidas e deixar o ouro para trás', ir: 'nada' }]
    },
    calote_fim: {
      txt: 'Vera Cardo fica no chão da própria tenda. Os Cardos que sobram olham para o corpo da capitã e para {voces}, e um deles, o mais velho, empurra a bolsa da mesa na direção de {lider}. — Era seu. Ela nunca pagou ninguém mesmo.',
      fx: [{ ouro: 200 }, { xp: 400 }, { flag: 'n_duelo_vera_morta' }, { missao: 'n_duelo', fim: 'concluida' }],
      op: [
        { t: 'Pegar a bolsa', fim: true },
        { t: 'Deixar a bolsa para os Cardos', fx: [{ ouro: -200 }, { rep: 'povo', v: 1 }], fim: true }
      ]
    },
    denuncia: {
      txt: [
        'Os Cardos se juntam na tenda para ouvir. O lacre cortado por dentro. A chave da adega no cinto da capitã. A aposta de quinhentas peças contra o próprio par. Os dois campeões mortos que se recusaram a perder.',
        'Vera não tenta negar. Tenta correr. Os Cardos não deixam.',
        'Mais tarde, o novo capitão, um homem de barba grisalha chamado Ruy, entrega a {lider} uma espada curta de lâmina gravada com dezenas de nomes. — A Lâmina do Círculo. Dos nossos campeões. Os dois últimos nomes ainda não foram gravados. Quem quiser, grava.'
      ],
      fx: [{ flag: 'n_duelo_vera_morta' }, { item: 'n_lamina_circulo' }, { ouro: 200 }, { xp: 500 }, { rep: 'povo', v: 1 }, { missao: 'n_duelo', fim: 'concluida' }],
      op: [
        { t: 'Gravar os nomes dos campeões mortos na lâmina', fim: true },
        { t: 'Deixar a lâmina como está', fim: true }
      ]
    },
    vendido: {
      txt: 'Vera paga as trezentas peças sem contar. Na saída, {voces} passa{m} pela fogueira da Lona Preta. Hask está lá, vivo, e não olha. Wil olha. Ele não sabe exatamente o que aconteceu, mas sabe que está vivo por causa de uma mentira, e isso é uma coisa difícil de agradecer.',
      fx: [{ ouro: 300 }, { xp: 300 }, { missao: 'n_duelo', fim: 'concluida' }],
      op: [
        { t: 'Ir embora', fim: true },
        { t: 'Deixar uma moeda na fogueira da Lona Preta (1 po)', fx: [{ ouro: -1 }], fim: true }
      ]
    },
    nada: {
      txt: 'Ninguém paga nada. Na Companhia dos Cardos, dívida com quem não tem besta não é dívida. Os Cardos olham para {voces} na saída como quem olha para o inverno.',
      extra: [{ se: { flag: 'n_duelo_desistiu' }, txt: 'Mas, perto da Tenda do Corte, um rapaz de perna enfaixada, apoiado numa lança, espera na beira do caminho. Wil Lona não diz nada. Só levanta a mão. A Lona Preta o vendeu para carregar lanças, mas ele está vivo para carregar.' }],
      fx: [{ xp: 300 }, { missao: 'n_duelo', fim: 'concluida' }],
      op: [
        { t: 'Ir embora', fim: true },
        { t: 'Dizer aos Cardos que a capitã é quem devia sentir vergonha', fim: true }
      ]
    }
  }
});

/* =====================================================================
   A CORDA AGUENTA DOIS (n_ponte) — resgate com dilema, no máximo dois, Ponte Partida
   ===================================================================== */
C.cena('n_ponte_contador', {
  t: 'A Mesa na Metade da Ponte',
  nos: {
    ini: {
      txt: [
        'Na metade que restou da Ponte Partida, Tadeu Meia-Ponte espera atrás da mesa, com uma luneta de latão e um caderno. O rio embaixo é vermelho e grosso. De vez em quando, uma mão aparece na superfície e afunda de novo.',
        '— Uma peça para ouvir — diz Tadeu. — Hoje eu tenho coisa boa.'
      ],
      extra: [{ se: { sino: 4 }, txt: '— Ultimamente vejo gente de capuz na outra margem, tocando sininhos. Atravessam o rio a pé, por dentro da água, e os mortos não mexem com eles. Ninguém volta com eles.' }],
      op: [
        { t: 'Pagar para ouvir (1 po)', se: { ouro: 1 }, fx: [{ ouro: -1 }], ir: 'conta' },
        { t: 'Convencer Tadeu a contar de graça', teste: { per: 'persuasao', cd: 13 }, ok: 'conta', falha: 'paga_mais' },
        { t: 'Ir embora', fim: true }
      ]
    },
    paga_mais: {
      txt: 'Tadeu ri. — De graça, só o rio. — E aponta para baixo.',
      op: [
        { t: 'Pagar (1 po)', se: { ouro: 1 }, fx: [{ ouro: -1 }], ir: 'conta' },
        { t: 'Ir embora', fim: true },
        { t: 'Olhar sozinho, pela beira da ponte', teste: { per: 'percepcao', cd: 14 }, ok: 'conta', falha: 'paga_mais' }
      ]
    },
    conta: {
      txt: [
        'Tadeu passa a luneta. Do outro lado do vão, na margem oposta, uma casa de pedágio em ruínas. Na janela, três pessoas. Um oficial de Ferro deitado, com o peito enfaixado. Um rapaz magro com farda de Ferro rasgada. Uma velha de avental, que acena devagar, como quem já acenou muitas vezes.',
        'Em volta da casa, a margem está cheia de mortos saindo do rio vermelho, de joelhos na lama, tentando subir.',
        '— O oficial é o capitão Vey — diz Tadeu. — Carrega uma Carta de Clemência para quarenta presos da Paliçada. Se ele morrer, a carta não vale: pela lei de Ferro, só vale na mão de quem jurou. O rapaz é desertor da companhia dele. A velha é parteira. Ficou para cuidar dos dois.'
      ],
      op: [{ t: 'Perguntar como se chega lá', ir: 'corda' }, { t: 'Perguntar quanto ele cobra pela corda', ir: 'corda' }]
    },
    corda: {
      txt: [
        'Tadeu mostra uma corda grossa amarrada num gancho de ferro na beira da ponte, esticada sobre o vão até o pilar da outra margem. — Eu atravesso mercadoria. A corda aguenta dois de cada vez. Três, ela arrebenta, e o rio fica com todo mundo.',
        '— Lá do outro lado, o pilar está cedendo. Aguenta pouca viagem. Então: no máximo dois vão. O resto fica aqui na mesa, comigo, olhando pela luneta. — Ele sorri. — Eu cobro a luneta.'
      ],
      op: [
        { t: 'Aceitar o resgate', fx: [{ missao: 'n_ponte', etapa: 0 }, { missao: 'n_ponte', etapa: 1 }], ir: 'aceito' },
        { t: 'Não arriscar', fim: true }
      ]
    },
    aceito: {
      txt: 'Tadeu verifica o nó do gancho e bate nele duas vezes, para dar sorte. — Dois, no máximo. Quem for, vai agora: na margem de lá, a lama está subindo.',
      op: [
        { t: 'Decidir quem atravessa', fim: true },
        { t: 'Testar o nó do gancho com as próprias mãos', fim: true }
      ]
    }
  }
});

C.cena('n_ponte_travessia', {
  t: 'Sobre o Rio Vermelho',
  nos: {
    ini: {
      txt: [
        'A corda balança sobre o vão. Embaixo, o rio vermelho borbulha devagar, e cada bolha que estoura solta um cheiro de ferro velho. A travessia é feita de cabeça para baixo, pendurado pelas mãos e pelos joelhos.',
        'No meio do caminho, uma mão pálida sai da água e se estica, alta demais para um braço normal, e não alcança. Por pouco.'
      ],
      op: [
        { t: 'Atravessar com firmeza', teste: { per: 'atletismo', cd: 13, quem: 'todos' }, ok: 'margem', falhaFx: [{ dano: '2d6', t: 'cont', em: 'ator' }] },
        { t: 'Atravessar com equilíbrio, sem pressa', teste: { per: 'acrobacia', cd: 13, quem: 'todos' }, ok: 'margem', falhaFx: [{ dano: '2d6', t: 'cont', em: 'ator' }] }
      ]
    },
    margem: {
      txt: [
        'A outra margem é lama vermelha até o tornozelo. Os mortos do rio já estão na porta da casa de pedágio, uns vinte, arranhando a madeira com unhas compridas e moles de tanto tempo na água.',
        'Lá dentro, alguém grita para correr.'
      ],
      op: [{ t: 'Abrir caminho até a casa', luta: { inim: [['afogado', 2], ['esqueleto', 3]], ok: 'casa', titulo: 'A Margem Vermelha' } }, { t: 'Correr pela lama até a porta, sem lutar', teste: { per: 'atletismo', cd: 15, quem: 'grupo' }, ok: 'casa', falha: 'casa', falhaFx: [{ dano: '2d8', t: 'cont', em: 'ator' }] }]
    },
    casa: {
      txt: [
        'Dentro da casa de pedágio, o capitão Lessandro Vey está deitado numa mesa, branco de perder sangue, com uma carta selada presa no peito por dentro da camisa. O rapaz, Nilo, segura uma espada de lado errado e tenta parecer soldado. A parteira Odília troca o curativo do capitão com as mãos firmes.',
        '— Quem vem pela corda já sabe — diz Odília. — Ela aguenta dois.',
        'O capitão Vey abre os olhos. — O desertor é meu. Se ele atravessar, eu o enforco na Paliçada. A lei é essa. — Nilo não diz nada. Tem dezesseis anos e a cara de quem tem doze.'
      ],
      fx: [{ missao: 'n_ponte', etapa: 2 }],
      op: [{ t: 'Pensar em quem leva primeiro', cena: 'n_ponte_volta' }, { t: 'Perguntar a Odília o que ela faria', cena: 'n_ponte_volta' }]
    }
  }
});

C.cena('n_ponte_volta', {
  t: 'Quem Volta pela Corda',
  nos: {
    ini: {
      txt: [
        'Os mortos estão subindo pela parede dos fundos da casa de pedágio. O pilar da corda range a cada puxão. Há tempo para duas viagens, talvez. Vey não consegue segurar a corda sozinho: precisa ser carregado. Odília é velha demais para atravessar sem alguém ao lado. Nilo atravessaria sozinho, se deixassem.',
        'Odília é quem diz em voz alta o que todo mundo está pensando. — Não cabe todo mundo.'
      ],
      extra: [
        { se: { imp: 'ferro', v: 'morto' }, txt: 'Vey toca a carta no peito e ri, um riso ruim. — Dizem que o Imperador caiu. Se caiu, essa carta não vale nada. Nem a minha jura. Quarenta presos, e eu aqui segurando papel.' },
        { se: { flag: 'n_gota_queimou' }, txt: 'Nilo conta que os quarenta presos da carta são de Forca Alta, presos depois que alguém queimou o Registro de Sangue da Paliçada. Reféns, até alguém confessar.' }
      ],
      op: [
        { t: 'Levar o capitão Vey e a parteira Odília', fx: [{ flag: 'n_ponte_vey' }, { flag: 'n_ponte_odilia' }, { flag: 'n_ponte_nilo_ficou' }], ir: 'sem_nilo' },
        { t: 'Levar o capitão Vey e o rapaz Nilo', fx: [{ flag: 'n_ponte_vey' }, { flag: 'n_ponte_nilo' }, { flag: 'n_ponte_odilia_ficou' }], ir: 'sem_odilia' },
        { t: 'Levar Nilo e Odília, e deixar o capitão', fx: [{ flag: 'n_ponte_nilo' }, { flag: 'n_ponte_odilia' }, { flag: 'n_ponte_vey_ficou' }], ir: 'sem_vey' },
        { t: 'Ficar para trás segurando a porta, para que os três atravessem', se: { grupo: [2, 2] }, mostrar: 'Só dá para um ficar para trás se houver outro para guiar a corda.', ir: 'ficar' }
      ]
    },
    sem_nilo: {
      txt: [
        'Nilo entende antes de todo mundo. Não pede. Pega a espada do lado errado e vai para a porta dos fundos, onde os mortos estão entrando. — Vão — diz, com a voz de doze anos. — Eu era soldado. Pelo menos uma vez.',
        'Na segunda viagem, já na corda, ninguém olha para trás. Do outro lado da ponte, Tadeu abaixa a luneta antes do fim e não cobra de ninguém.'
      ],
      fx: [{ trevas: 1, em: 'lider' }, { item: 'n_carta_clemencia' }],
      op: [
        { t: 'Não olhar para trás', ir: 'chegada' },
        { t: 'Gritar o nome dele do meio da corda', ir: 'chegada' }
      ]
    },
    sem_odilia: {
      txt: [
        'Odília dá de ombros. — Já fiz nascer gente demais para ter medo de morrer. — Ela tira o avental, dobra e entrega a {lider}. — Para a próxima que precisar.',
        'Ela fica na casa de pedágio com uma tocha na mão. Do meio da corda, dá para ouvi-la cantando alguma coisa para os mortos, como se canta para um bebê que não dorme.'
      ],
      fx: [{ trevas: 1, em: 'lider' }, { item: 'n_carta_clemencia' }],
      op: [
        { t: 'Guardar o avental', ir: 'chegada' },
        { t: 'Cantar junto, baixinho', ir: 'chegada' }
      ]
    },
    sem_vey: {
      txt: [
        'Vey não discute. Arranca a carta do peito e estende para {lider}. — Leve. Diga na Paliçada que eu jurei antes de morrer. Talvez acreditem. A lei de Ferro não acredita em ninguém, mas talvez.',
        'Ele pede a espada de Nilo e se apoia na mesa, de pé, de frente para a porta. Na segunda viagem, a parteira chora na corda pela primeira vez, e não é por ela.'
      ],
      extra: [{ se: { imp: 'ferro', v: 'morto' }, txt: 'A carta não vale mais nada, com o Imperador morto. Vey sabe, e dá assim mesmo. Às vezes as pessoas dão o que têm, mesmo quando não vale nada.' }],
      fx: [{ item: 'n_carta_clemencia' }],
      op: [
        { t: 'Guardar a carta no peito', ir: 'chegada' },
        { t: 'Bater continência para Vey', ir: 'chegada' }
      ]
    },
    ficar: {
      txt: [
        'Um dos dois fica. O outro leva Vey na primeira viagem e Odília na segunda, com Nilo atravessando sozinho entre elas, ágil como um macaco. Na casa de pedágio, quem ficou segura a porta dos fundos com o ombro e a arma, sozinh{ator.o}, contra a lama inteira de um rio.',
        'Na última viagem, o pilar começa a cair. Quem ficou corre pela corda já solta, se joga no vão e agarra a beira da Ponte Partida com uma mão.'
      ],
      op: [{ t: 'Aguentar', teste: { sv: 'con', cd: 15, quem: 'escolher' }, ok: 'ficar_ok', falha: 'ficar_falha' }, { t: 'Soltar a corda e nadar até a ponte', teste: { per: 'atletismo', cd: 17 }, ok: 'ficar_ok', falha: 'ficar_falha' }]
    },
    ficar_ok: {
      txt: 'Tadeu Meia-Ponte larga a luneta pela primeira vez na vida e puxa {ator} pelo pulso. Os dois caem sentados na pedra da ponte, rindo de nervoso. Do outro lado, o pilar desaba no rio vermelho com tudo que estava nele.',
      fx: [{ dano: '2d8', t: 'cont', em: 'ator' }, { flag: 'n_ponte_vey' }, { flag: 'n_ponte_nilo' }, { flag: 'n_ponte_odilia' }, { item: 'n_carta_clemencia' }],
      op: [
        { t: 'Rir até doer', ir: 'chegada' },
        { t: 'Pagar a Tadeu pela luneta (1 po)', fx: [{ ouro: -1 }], ir: 'chegada' }
      ]
    },
    ficar_falha: {
      txt: 'A mão escorrega. {ator} cai no rio vermelho, e o rio puxa. São mãos, muitas, segurando os tornozelos. Tadeu joga a corda de mercadoria e, de algum jeito, {ator.ele} agarra. Sai da água sem as botas, sem uma parte da pele das pernas e com um frio dentro que demora dias para passar.',
      fx: [{ dano: '4d8', t: 'necro', em: 'ator' }, { cond: 'envenenado', em: 'ator' }, { flag: 'n_ponte_vey' }, { flag: 'n_ponte_nilo' }, { flag: 'n_ponte_odilia' }, { item: 'n_carta_clemencia' }],
      op: [
        { t: 'Enrolar as pernas em pano e seguir', ir: 'chegada' },
        { t: 'Ficar deitado na pedra até o tremor passar', ir: 'chegada' }
      ]
    },
    chegada: {
      txt: 'Na Ponte Partida, os que atravessaram sentam no chão e respiram. O pilar da outra margem já não existe. A Carta de Clemência está na mão de alguém.',
      op: [
        { t: 'Ver o que acontece entre o capitão e o desertor', se: [{ flag: 'n_ponte_vey' }, { flag: 'n_ponte_nilo' }], ir: 'vey_nilo' },
        { t: 'Seguir para a Paliçada com a carta', se: { nao: { flag: 'n_ponte_nilo' } }, ir: 'segue' },
        { t: 'Seguir para a Paliçada com a carta', se: [{ flag: 'n_ponte_nilo' }, { nao: { flag: 'n_ponte_vey' } }], ir: 'segue_nilo' },
        { t: 'Deixar que o capitão decida o que fazer com o rapaz', se: [{ flag: 'n_ponte_vey' }, { flag: 'n_ponte_nilo' }], ir: 'segue' },
        { t: 'Descansar na pedra antes de seguir', se: { nao: { flag: 'n_ponte_nilo' } }, ir: 'segue' },
        { t: 'Despedir-se de Nilo e Odília', se: [{ flag: 'n_ponte_nilo' }, { nao: { flag: 'n_ponte_vey' } }], ir: 'segue_nilo' }
      ]
    },
    vey_nilo: {
      txt: [
        'Vey, deitado na pedra, olha para Nilo. Nilo olha para o rio. — Na Paliçada, ele sobe — diz o capitão, sem raiva. — Desertor sobe. É a lei. Eu jurei cumprir.',
        'Vey jurou. Em Durnhal, jura é jura.'
      ],
      op: [
        { t: 'Mandar Nilo fugir agora, antes da Paliçada', fx: [{ flag: 'n_ponte_nilo_fugiu' }, { rep: 'ferro', v: -1 }], ir: 'nilo_foge' },
        { t: 'Convencer Vey a dar Nilo como morto no rio', teste: { per: 'persuasao', cd: 15 }, ok: 'vey_mente', falha: 'vey_firme' },
        { t: 'Deixar a lei seguir', ir: 'segue' }
      ]
    },
    nilo_foge: {
      txt: 'Nilo corre pela ponte sem olhar para trás, na direção do Acampamento Rubro, onde ninguém pergunta de que exército alguém fugiu. Vey fecha os olhos. — Eu não vi — diz. — Estava desmaiado. — Talvez estivesse.',
      op: [
        { t: 'Ver o rapaz sumir na estrada', ir: 'segue' },
        { t: 'Agradecer a Vey', ir: 'segue' }
      ]
    },
    vey_mente: {
      txt: 'Vey pensa muito tempo, com a mão na carta. — Nilo morreu na margem — diz por fim, devagar, testando as palavras. — Eu vi. — Ele vai ter de jurar isso na Paliçada. Vai jurar. Nilo chora como a criança que ainda é.',
      fx: [{ flag: 'n_ponte_vey_mentiu' }],
      op: [
        { t: 'Apertar a mão de Vey', ir: 'segue' },
        { t: 'Deixar Nilo chorar', ir: 'segue' }
      ]
    },
    vey_firme: {
      txt: '— Não — diz Vey. — Eu carrego quarenta perdões porque jurei. Se eu mentir sobre um, os quarenta valem menos. — Nilo não corre. Talvez porque não tenha para onde.',
      fx: [{ flag: 'n_ponte_nilo_preso' }],
      op: [
        { t: 'Ficar ao lado de Nilo', ir: 'segue' },
        { t: 'Desviar os olhos do rapaz', ir: 'segue' }
      ]
    },
    segue_nilo: {
      txt: 'Nilo e Odília vão para o Acampamento Rubro, onde a parteira tem trabalho e o rapaz pode sumir. Antes de ir, Nilo aperta a mão de {lider} com as duas mãos. A Carta de Clemência ficou com {voces}, sem quem a jurou.',
      op: [
        { t: 'Ver os dois partirem', ir: 'segue' },
        { t: 'Dar a Odília algumas moedas (5 po)', fx: [{ ouro: -5 }, { rep: 'povo', v: 1 }], ir: 'segue' }
      ]
    },
    segue: {
      txt: 'A Paliçada de Vigia fica a um dia de estrada. Quarenta presos esperam lá, sem saber que alguém atravessou um rio de mortos por eles.',
      fx: [{ missao: 'n_ponte', etapa: 3 }],
      op: [
        { t: 'Seguir para a Paliçada', fim: true },
        { t: 'Descansar antes da estrada', fim: true }
      ]
    }
  }
});

C.cena('n_ponte_palicada', {
  t: 'A Carta de Clemência',
  nos: {
    ini: {
      txt: [
        'O comandante da Paliçada de Vigia lê a Carta de Clemência com uma lupa, em pé, à luz da janela. O selo é verdadeiro. A assinatura é verdadeira. Mas a Lei de Ferro exige que quem jurou a carta a entregue com a própria mão.',
        'No pátio, quarenta presos esperam amarrados em fila. Alguns já estão com a corda no pescoço, para ganhar tempo.'
      ],
      extra: [{ se: { imp: 'ferro', v: 'morto' }, txt: 'O comandante ri ao terminar de ler. — Clemência em nome de quem? O Imperador caiu. Aqui ninguém perdoa mais ninguém, porque ninguém mais tem o direito.' }],
      op: [
        { t: 'Ver o capitão Vey entregar a carta', se: [{ flag: 'n_ponte_vey' }, { nao: { imp: 'ferro', v: 'morto' } }], ir: 'vey' },
        { t: 'Jurar que Vey jurou a carta antes de morrer', se: [{ nao: { flag: 'n_ponte_vey' } }, { nao: { imp: 'ferro', v: 'morto' } }], teste: { per: 'enganacao', cd: 15 }, ok: 'jura_falsa', falha: 'rasgada' },
        { t: 'Exigir que o comandante solte os presos assim mesmo', se: { imp: 'ferro', v: 'morto' }, teste: { per: 'intimidacao', cd: 15 }, ok: 'soltos_sem_lei', falha: 'rasgada' },
        { t: 'Pedir a Vey que jure de novo, diante dos presos', se: [{ flag: 'n_ponte_vey' }, { nao: { imp: 'ferro', v: 'morto' } }], ir: 'vey' },
        { t: 'Admitir que Vey morreu sem jurar', se: [{ nao: { flag: 'n_ponte_vey' } }, { nao: { imp: 'ferro', v: 'morto' } }], ir: 'rasgada' },
        { t: 'Comprar a soltura dos presos (200 po)', se: [{ imp: 'ferro', v: 'morto' }, { ouro: 200 }], fx: [{ ouro: -200 }], ir: 'soltos_sem_lei' },
        { t: 'Voltar outra hora', fim: true }
      ]
    },
    vey: {
      txt: [
        'Vey entrega a carta com a mão que ainda treme e põe a outra no peito, sobre o Juramento. O comandante assente. Os quarenta presos são desamarrados um por um. Alguns choram. Um deles desmaia. Outro pergunta, confuso, se é sexta-feira.',
        'Vey se apoia no muro e fica olhando os presos saírem pelo portão.'
      ],
      extra: [
        { se: { flag: 'n_ponte_nilo_preso' }, txt: 'Antes do anoitecer, Nilo é enforcado no mastro do pátio, por deserção. Vey assiste até o fim, porque jurou. Depois vomita atrás do estábulo, onde acha que ninguém vê.' },
        { se: { flag: 'n_ponte_vey_mentiu' }, txt: 'Quando o comandante pergunta pelo desertor, Vey jura que morreu na margem. A marca no peito dele não arde. Talvez porque a mentira foi para salvar alguém. Talvez porque a Lei está cansada.' }
      ],
      fx: [{ tira: 'n_carta_clemencia' }, { flag: 'n_ponte_quarenta_livres' }, { rep: 'povo', v: 2 }, { xp: 600 }, { ouro: 100 }, { missao: 'n_ponte', fim: 'concluida' }],
      op: [
        { t: 'Ver os presos saírem', fim: true },
        { t: 'Ficar ao lado de Vey no muro', fim: true }
      ]
    },
    jura_falsa: {
      txt: [
        '{ator} põe a mão sobre o próprio peito e jura, diante do comandante e da Lei, que viu o capitão Vey jurar a carta antes de morrer. É mentira, e em Durnhal mentira jurada pesa.',
        'O comandante não tem como provar o contrário. Os quarenta presos são soltos ao entardecer. Um deles beija a mão de {ator}, que não consegue olhar de volta.'
      ],
      fx: [{ tira: 'n_carta_clemencia' }, { flag: 'n_ponte_quarenta_livres' }, { trevas: 1, em: 'ator' }, { rep: 'povo', v: 2 }, { xp: 600 }, { missao: 'n_ponte', fim: 'concluida' }],
      op: [
        { t: 'Sair da Paliçada sem olhar para trás', fim: true },
        { t: 'Olhar os presos nos olhos, um por um', fim: true }
      ]
    },
    soltos_sem_lei: {
      txt: 'O comandante olha para {voces}, para os próprios soldados, para a carta inútil, e faz a conta que todo oficial faz depois que o império acaba: quanto vale morrer por isso. Pouco. Os quarenta presos saem pelo portão, sem perdão nenhum, só soltos.',
      fx: [{ tira: 'n_carta_clemencia' }, { flag: 'n_ponte_quarenta_livres' }, { rep: 'povo', v: 2 }, { xp: 600 }, { missao: 'n_ponte', fim: 'concluida' }],
      op: [
        { t: 'Ver os presos partirem', fim: true },
        { t: 'Ir embora antes que o comandante mude de ideia', fim: true }
      ]
    },
    rasgada: {
      txt: [
        'O comandante rasga a carta em quatro, com cuidado, e joga os pedaços no braseiro. — Sem jura, não há clemência. A lei é clara.',
        'No pátio, os soldados começam pela ponta da fila.'
      ],
      fx: [{ tira: 'n_carta_clemencia' }, { flag: 'n_ponte_quarenta_mortos' }, { xp: 400 }, { missao: 'n_ponte', fim: 'falhou' }],
      op: [
        { t: 'Ir embora', fim: true },
        { t: 'Ficar e olhar até o fim', fx: [{ trevas: 1, em: 'lider' }], fim: true }
      ]
    }
  }
});

/* =====================================================================
   O PELOTÃO COSTURADO (n_pelotao) — caçada a monstro, Campo das Mil Espadas
   ===================================================================== */
C.cena('n_pelotao_quadro', {
  t: 'Dois Avisos, Um Monstro',
  nos: {
    ini: {
      txt: [
        'No quadro da Tenda do Corte, dois avisos lado a lado, pregados com a mesma faca. O primeiro tem o selo de Ferro: "RECOMPENSA de 400 po pela captura INTACTA de propriedade do Império, extraviada no Campo das Mil Espadas. Procurar o Capelão-Engenheiro Dovel." O segundo tem a folha da Seiva: "300 po pela cabeça da coisa costurada que matou a patrulha do Vau Seco."',
        'Um mercenário ri ao ler. — A cabeça é a parte difícil. Ela tem vinte e três.'
      ],
      extra: [{ se: { aspecto: 'guerra', v: 'destruido' }, txt: 'Desde que a Guerra foi destruída, os mortos da Planície não levantam mais. Mas a coisa costurada continua andando. Não foi a Guerra que a fez. Foi gente.' }],
      op: [
        { t: 'Aceitar a caçada', fx: [{ missao: 'n_pelotao', etapa: 0 }, { missao: 'n_pelotao', etapa: 1 }], ir: 'aceito' },
        { t: 'Perguntar ao mercenário o que ele viu', ir: 'visto' },
        { t: 'Deixar para outro', fim: true }
      ]
    },
    visto: {
      txt: '— Vi de longe. Grande como uma carroça, feita de soldados de Ferro, ainda de farda. Anda em linha reta. Não desvia de nada: tenda, árvore, gente. Passou por um acampamento da Seiva e saiu do outro lado. Os que deitaram no chão ficaram vivos. Os que ficaram de pé, não.',
      fx: [{ flag: 'n_pelotao_deitar' }],
      op: [
        { t: 'Aceitar a caçada', fx: [{ missao: 'n_pelotao', etapa: 0 }, { missao: 'n_pelotao', etapa: 1 }], ir: 'aceito' },
        { t: 'Deixar para outro', fim: true }
      ]
    },
    aceito: {
      txt: 'O rastro começa no Campo das Mil Espadas, onde as espadas fincadas estão tombadas numa linha reta, como trigo depois do vento.',
      op: [
        { t: 'Arrancar os dois avisos do quadro', fim: true },
        { t: 'Partir para o Campo das Mil Espadas', fim: true }
      ]
    }
  }
});

C.cena('n_pelotao_rastro', {
  t: 'A Linha Reta',
  nos: {
    ini: {
      txt: [
        'A trilha é impossível de perder: uma faixa de três passos de largura, reta como régua, atravessando o Campo das Mil Espadas. Espadas dobradas, mãos de esqueleto esmagadas no chão, um estandarte da Seiva pisado até virar lama.',
        'No fim da tarde, a faixa passa por um acampamento de patrulha da Seiva. O que sobrou dele são tendas rasgadas e carniçais se alimentando com calma.'
      ],
      op: [
        { t: 'Espantar os carniçais', luta: { inim: [['carnical', 4]], ok: 'sobrevivente' } },
        { t: 'Contornar o acampamento e seguir o rastro', teste: { per: 'sobrevivencia', cd: 14 }, ok: 'dovel', falha: 'carnicais' }
      ]
    },
    carnicais: {
      txt: 'O vento muda. Os carniçais levantam a cabeça ao mesmo tempo.',
      op: [{ t: 'Lutar', luta: { inim: [['carnical', 4]], ok: 'sobrevivente' } }, { t: 'Jogar carne podre longe e passar enquanto comem', teste: { per: 'sobrevivencia', cd: 14 }, ok: 'dovel', falha: 'carnicais', falhaFx: [{ dano: '1d8', t: 'cort', em: 'ator' }] }]
    },
    sobrevivente: {
      txt: [
        'Debaixo de uma carroça virada, uma batedora humana da Seiva, de cabelo branco de quem já pagou muito Dízimo, segura uma faca com as duas mãos. Chama-se Ilmar. Treme, mas fala.',
        '— Eu deitei — diz. — Ele passou por cima de mim. Ouvi as bocas. Elas contam. Um, dois, um, dois. Como na marcha. E uma voz grita "avançar", sempre, de dentro.'
      ],
      fx: [{ flag: 'n_pelotao_deitar' }, { flag: 'n_pelotao_ilmar' }],
      op: [
        { t: 'Dar água a Ilmar', ir: 'dovel' },
        { t: 'Seguir o rastro com ela', ir: 'dovel' }
      ]
    },
    dovel: {
      txt: [
        'Ao anoitecer, um esquadrão de Ferro alcança {voces} no rastro: seis juramentados e um homem baixo, de óculos e avental de couro manchado, com um livro de anotações embaixo do braço. O Capelão-Engenheiro Maurits Dovel.',
        '— Caçadores do meu Pelotão — diz ele, com um orgulho tímido. — Não o machuquem demais. É o único.'
      ],
      op: [
        { t: 'Perguntar o que é aquilo', ir: 'explica' },
        { t: '[Soldado de Durnhal] Perguntar quem eram os vinte e três', se: { antecedente: 'soldado' }, ir: 'nomes' },
        { t: 'Perguntar por que o Império quer a coisa inteira', ir: 'explica' }
      ]
    },
    explica: {
      txt: [
        '— Vinte e três juramentados que morreram na mesma carga, com o Juramento na boca — explica Dovel, animado. — Quem morre jurando continua cumprindo. Mas cada um sozinho é fraco, se desfaz. Eu costurei todos juntos, com arame e oração. O juramento de um segura o outro.',
        '— É piedade, não é? Cada Pelotão economiza vinte e três vivos. Imagine cem Pelotões. Ninguém mais precisaria morrer na Planície. Só os que já morreram.',
        'Ele limpa os óculos. — Na última prova, eu disse "avançar". Ele avançou. Não parou mais.'
      ],
      fx: [{ missao: 'n_pelotao', etapa: 2 }],
      op: [
        { t: 'Seguir o rastro até a trincheira', fim: true },
        { t: 'Dizer a Dovel que isso não é piedade', fim: true }
      ]
    },
    nomes: {
      txt: [
        'Dovel abre o livro e lê, como quem lê uma lista de compras. Sargento Brun. Cabo Elmer. Soldado Tavi, dezessete anos. Soldado Tavi, o irmão, dezesseis. A lista continua até vinte e três.',
        '{ator} reconhece dois nomes. Serviram juntos, há muito tempo, num inverno de Durnhal.'
      ],
      fx: [{ flag: 'n_pelotao_nomes' }],
      op: [
        { t: 'Dizer os dois nomes em voz alta', ir: 'explica' },
        { t: 'Engolir o nome e não dizer nada', ir: 'explica' }
      ]
    }
  }
});

C.cena('n_pelotao_trincheira', {
  t: 'Sentido',
  nos: {
    ini: {
      txt: [
        'O rastro termina numa trincheira antiga, das primeiras gerações da guerra, onde as paredes de terra têm ossos encaixados como tijolos. No fundo dela, o Pelotão Costurado está de pé, imóvel, em posição de sentido.',
        'De perto, é pior. Vinte e três corpos com farda de Ferro, costurados uns aos outros com arame grosso: ombro com ombro, costas com peito, braços saindo de todos os lados. As cabeças estão viradas para a frente. Algumas bocas foram costuradas fechadas. Outras, não.',
        'À noite, ele descansa como um soldado descansa: de pé.'
      ],
      op: [
        { t: 'Examinar o Pelotão enquanto ele está parado', teste: { per: 'investigacao', cd: 14 }, ok: 'placa', falha: 'acorda' },
        { t: 'Escutar as bocas que não foram costuradas', teste: { per: 'religiao', cd: 13 }, ok: 'vozes', falha: 'acorda' },
        { t: 'Atacar enquanto ele dorme', luta: { inim: [['n_pelotao', 1], ['esqueleto', 2]], ok: 'morto_noite', titulo: 'O Pelotão Costurado' } }
      ]
    },
    placa: {
      txt: [
        'No peito do corpo do meio, preso com rebites, há uma placa de latão gravada: "ORDEM: AVANÇAR. AUTORIDADE: CAPELÃO DOVEL. REVOGÁVEL POR OFICIAL DE FERRO DE PATENTE IGUAL OU SUPERIOR, COM INSÍGNIA."',
        'Ao lado da placa, em letra pequena, à mão: "Não testado."'
      ],
      fx: [{ flag: 'n_pelotao_placa' }, { missao: 'n_pelotao', etapa: 3 }],
      op: [
        { t: 'Copiar a placa', fim: true },
        { t: 'Sair da trincheira antes do amanhecer', fim: true }
      ]
    },
    vozes: {
      txt: [
        'As bocas abertas não gritam. Sussurram, cada uma no seu tempo, como soldados em vigília que não deviam falar. — Frio. — Mãe. — Quando chega a rendição? — Dispensa, sargento. Pede dispensa por nós.',
        'Eles sabem onde estão. Sabem o que são. Só não podem parar, porque ninguém mandou.'
      ],
      fx: [{ flag: 'n_pelotao_vozes' }, { flag: 'n_pelotao_placa' }, { missao: 'n_pelotao', etapa: 3 }],
      op: [
        { t: 'Prometer a dispensa', fim: true },
        { t: 'Sair da trincheira em silêncio', fim: true }
      ]
    },
    acorda: {
      txt: 'Uma das cabeças vira para {ator}. Depois todas. Uma voz de dentro grita: — Pelotão! — E vinte e duas respondem.',
      op: [{ t: 'Lutar na trincheira', luta: { inim: [['n_pelotao', 1], ['esqueleto', 2]], ok: 'morto_noite', fuga: 'fuga', titulo: 'O Pelotão Costurado' } }, { t: 'Deitar no chão, como fez a batedora', teste: { per: 'furtividade', cd: 13, quem: 'grupo' }, ok: 'fuga', falha: 'acorda', falhaFx: [{ dano: '2d6', t: 'cont', em: 'ator' }] }]
    },
    fuga: {
      txt: 'O Pelotão não persegue: ainda não amanheceu, e a ordem é avançar só de dia. {Voces} sobe{m} da trincheira com o coração na boca.',
      fx: [{ missao: 'n_pelotao', etapa: 3 }],
      op: [
        { t: 'Esperar o amanhecer na beira da trincheira', fim: true },
        { t: 'Voltar ao Acampamento', fim: true }
      ]
    },
    morto_noite: {
      txt: [
        'O Pelotão desaba na trincheira em pedaços que ainda se mexem, cada um tentando ficar de pé sozinho, e não conseguindo. O arame estala. As bocas abertas suspiram, quase aliviadas.',
        'Dovel chega ao amanhecer e chora de verdade diante dos restos, com o livro de anotações apertado no peito. A batedora Ilmar, se viva, leva uma cabeça até o acampamento da Seiva para cobrar a recompensa.'
      ],
      fx: [{ flag: 'n_pelotao_destruido' }, { item: 'n_escudo_costurado' }, { ouro: 300 }, { rep: 'vida', v: 1 }, { rep: 'ferro', v: -1 }, { xp: 700 }, { missao: 'n_pelotao', fim: 'concluida' }],
      op: [
        { t: 'Pegar o escudo de placas', fim: true },
        { t: 'Deixar Dovel chorar sozinho', fim: true }
      ]
    }
  }
});

C.cena('n_pelotao_fim', {
  t: 'Avançar',
  nos: {
    ini: {
      txt: [
        'Ao amanhecer, o Pelotão Costurado sai da trincheira. Vinte e três bocas contam o passo. Uma voz grita de dentro: — Avançar! — A linha reta recomeça, na direção do Acampamento Rubro.',
        'Atrás de {voces}, o capelão Dovel espera com o esquadrão e uma carroça vazia, coberta de lona.'
      ],
      extra: [
        { se: { aspecto: 'guerra', v: 'destruido' }, txt: 'O Pelotão está se desfazendo. Sem a Guerra, os mortos da Planície perdem a força, e as costuras se abrem a cada passo. Ele anda mais devagar. As bocas, todas, pedem a mesma coisa: dispensa.' },
        { se: { flag: 'n_pelotao_vozes' }, txt: 'Desta vez, {voces} reconhece{m} as vozes no meio da contagem. — Dispensa, sargento. Dispensa.' }
      ],
      op: [
        { t: 'Lutar contra o Pelotão', luta: { inim: [['n_pelotao', 1], ['esqueleto', 2]], ok: 'destruido', titulo: 'O Pelotão Costurado' } },
        { t: '[Soldado de Durnhal] Dar a ordem: Pelotão, descansar!', se: [{ antecedente: 'soldado' }, { flag: 'n_pelotao_placa' }], teste: { per: 'intimidacao', cd: 14 }, ok: 'parou', falha: 'nao_parou' },
        { t: '[Insígnia de Ulric] Erguer a placa de sargento e dar a ordem', se: [{ item: 'n_insignia_ulric' }, { flag: 'n_pelotao_placa' }], ir: 'parou' },
        { t: 'Obrigar Dovel a revogar a ordem', se: { flag: 'n_pelotao_placa' }, teste: { per: 'intimidacao', cd: 15 }, ok: 'dovel_ordem', falha: 'nao_parou' },
        { t: 'Deixar que o Pelotão se desfaça sozinho', se: { aspecto: 'guerra', v: 'destruido' }, ir: 'desfeito' },
        { t: 'Sair da linha de marcha e esperar outro amanhecer', fim: true }
      ]
    },
    nao_parou: {
      txt: 'A voz de dentro responde mais alto: — Avançar! — A ordem não pegou. O Pelotão vem.',
      op: [{ t: 'Lutar', luta: { inim: [['n_pelotao', 1], ['esqueleto', 2]], ok: 'destruido', titulo: 'O Pelotão Costurado' } }, { t: 'Gritar a ordem mais uma vez, mais alto', teste: { per: 'intimidacao', cd: 17 }, ok: 'parou', falha: 'nao_parou', falhaFx: [{ dano: '2d8', t: 'cont', em: 'ator' }] }]
    },
    dovel_ordem: {
      txt: 'Dovel resiste até sentir a lâmina no pescoço. Depois, tremendo, dá um passo à frente e grita a ordem com uma voz fina que ninguém levaria a sério. O Pelotão leva. Para no meio do passo, com uma perna no ar, e baixa a perna devagar.',
      op: [
        { t: 'Soltar Dovel', ir: 'parou' },
        { t: 'Manter a lâmina no pescoço dele', ir: 'parou' }
      ]
    },
    parou: {
      txt: [
        'O Pelotão para. Vinte e três cabeças viram para quem deu a ordem. As bocas abertas ficam em silêncio por um instante.',
        'Então uma delas, a do sargento, fala devagar, como se tivesse esquecido como é: — Permissão para a dispensa, senhor?'
      ],
      op: [
        { t: 'Conceder a dispensa', ir: 'dispensa' },
        { t: 'Entregar o Pelotão parado a Dovel e ao Império', ir: 'entrega' }
      ]
    },
    dispensa: {
      txt: [
        'Quando a palavra é dita, o arame não aguenta mais. As costuras se soltam todas de uma vez, e vinte e três soldados caem na terra vermelha, separados, cada um no próprio corpo, como deviam ter ficado desde o começo.',
        'Não levantam mais. Dovel se ajoelha entre eles e não diz nada. Depois de muito tempo, fecha o livro. Das placas de peito, costuradas umas nas outras, sobra um escudo inteiro, que ninguém pediu.'
      ],
      fx: [{ flag: 'n_pelotao_dispensado' }, { item: 'n_escudo_costurado' }, { rep: 'povo', v: 2 }, { xp: 700 }, { missao: 'n_pelotao', fim: 'concluida' }],
      op: [
        { t: 'Pegar o escudo', fim: true },
        { t: 'Enterrar os vinte e três', fim: true }
      ]
    },
    entrega: {
      txt: [
        'Dovel cobre o Pelotão com a lona da carroça e prende com cordas, emocionado. Paga as quatrocentas peças de Ferro com as mãos tremendo de alegria. — Ninguém sabe ainda o que foi feito hoje pela Planície — diz. — Daqui a um ano, ninguém vivo vai precisar lutar aqui.',
        'Da carroça, quando ela começa a andar, vem uma voz abafada pela lona, uma só: — Dispensa, senhor.'
      ],
      fx: [{ flag: 'n_pelotao_dovel' }, { ouro: 400 }, { rep: 'ferro', v: 2 }, { trevas: 1, em: 'todos' }, { xp: 600 }, { missao: 'n_pelotao', fim: 'concluida' }],
      op: [
        { t: 'Contar o ouro', fim: true },
        { t: 'Não olhar a carroça partir', fim: true }
      ]
    },
    destruido: {
      txt: [
        'O Pelotão cai de joelhos, depois de lado, e se desmonta em soldados mortos e arame retorcido. Algumas bocas ainda contam o passo por um tempo, cada vez mais devagar. Um. Dois. Um.',
        'Dovel olha para os restos como um pai olha para um filho morto. A recompensa da Seiva é paga por uma cabeça qualquer: ninguém confere qual das vinte e três. Das placas de peito, sobra um escudo.'
      ],
      fx: [{ flag: 'n_pelotao_destruido' }, { item: 'n_escudo_costurado' }, { ouro: 300 }, { rep: 'vida', v: 1 }, { rep: 'ferro', v: -1 }, { xp: 700 }, { missao: 'n_pelotao', fim: 'concluida' }],
      op: [
        { t: 'Pegar o escudo', fim: true },
        { t: 'Queimar os restos', fim: true }
      ]
    },
    desfeito: {
      txt: [
        'Ninguém faz nada. O Pelotão anda mais um pouco, cada vez mais devagar, e as costuras abrem uma depois da outra. Um braço cai. Uma cabeça. Na metade do caminho até o Acampamento, o que sobrou para de andar e fica em pé, por um tempo, sem ordem nenhuma.',
        'Depois deita. Como quem foi dispensado.'
      ],
      fx: [{ flag: 'n_pelotao_dispensado' }, { rep: 'povo', v: 1 }, { xp: 500 }, { missao: 'n_pelotao', fim: 'concluida' }],
      op: [
        { t: 'Fechar os olhos dos mortos', fim: true },
        { t: 'Ir embora', fim: true }
      ]
    }
  }
});
