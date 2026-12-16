/* Crônicas de Vaelmor — missões secundárias do norte, parte 4: Ermo Branco. Prefixo n_. */
'use strict';
C.arquivo('secundarias_norte');

/* ---------- PNJs ---------- */
C.pnj('n_hulda', { n: 'Anciã Hulda Brasa', desc: 'Cabeça do Conselho da Brasa de Último Fogo. Lê a Lei da Lenha em voz alta todo inverno, sem gaguejar.' });
C.pnj('n_caleb', { n: 'Caleb Funil', desc: 'Mascate de agulhas e fitas. Manda dinheiro para a filha, Maia, em Vau-das-Lápides.' });
C.pnj('n_berenice', { n: 'Irmã Berenice', desc: 'Freira velha da Morte Una. Viaja pelo norte para dar aos moribundos uma morte de verdade.' });
C.pnj('n_gorm', { n: 'Gorm Lenhador', desc: 'Dono dos trenós de lenha de Último Fogo. A família dele nunca passa frio.' });
C.pnj('n_ossen', { n: 'Sargento Halvard Ossen', desc: 'Comandante congelado da Torre de Vigia do Norte. Escreve o diário de guarda há onze anos, sem olhos.' });
C.pnj('n_sigrun', { n: 'Velha Sigrun', desc: 'A única pessoa de Último Fogo que ainda dá sopa aos viajantes. Guarda uma lembrança que se recusa a entregar.' });

/* ---------- Monstros, itens e dons ---------- */
C.monstro('n_corvos', { n: 'Revoada de Olheiros', tipo: 'fera', nd: '1', ca: 12, pv: 24, m: [-2, 3, 0, -3, 2, -2], res: ['cort', 'perf', 'cont'],
  ac: [{ n: 'Bicadas', a: 5, d: '2d6', t: 'perf', c: ['cego', 1, 'des', 12] }], ouro: '0',
  desc: 'Corvos do Ermo com um olho de gente no lugar de um dos seus.' });
C.monstro('n_comensal', { n: 'O Comensal da Neve', tipo: 'morto-vivo', nd: '5', ca: 13, pv: 105, m: [4, 0, 4, -2, 1, -1], chefe: 1, imu: ['frio', 'ven'], vul: ['fogo'], cimu: ['envenenado', 'amedrontado', 'caido'],
  aura: { n: 'Frio dos Dados', d: '1d6', t: 'frio' }, multi: ['Abraço Gelado', 'Abraço Gelado'],
  ac: [{ n: 'Abraço Gelado', a: 6, d: '2d8+4', t: 'frio', c: ['contido', 1, 'for', 14] }, { n: 'Bocas que Pedem', sv: 'sab', cd: 13, d: '3d6', t: 'psi', meia: 1, alvos: 3, rec: 5, c: ['amedrontado', 1] }],
  fases: [{ em: 0.5, txt: 'Os rostos do Comensal se viram todos para o mesmo lado, na direção do fogo mais próximo, e gritam juntos.', dano: 2 }],
  ouro: '2d10', desc: 'Os viajantes dados ao frio por Último Fogo, abraçados uns aos outros até virarem uma coisa só.' });
C.monstro('n_aldra', { n: 'Aldra, a Que Aquece', tipo: 'elemental', nd: '7', ca: 15, pv: 130, m: [3, 3, 4, 2, 3, 4], chefe: 1, imu: ['fogo'], vul: ['frio'], cimu: ['amedrontado', 'envenenado', 'caido'],
  multi: ['Abraço de Brasa', 'Abraço de Brasa'],
  ac: [{ n: 'Abraço de Brasa', a: 7, d: '2d8+4', t: 'fogo', c: ['queimando', 2, 'des', 14] }, { n: 'Labareda', sv: 'des', cd: 15, d: '6d6', t: 'fogo', meia: 1, alvos: 99, rec: 5 }],
  fases: [{ em: 0.5, txt: 'A fogueira de Último Fogo se levanta inteira, alta como as casas, com um rosto de mulher velha no meio das chamas.', inv: [['brasa_viva', 2]] }],
  ouro: '0', desc: 'Uma coisa muito velha, sem templo nem nome escrito, que aquece Último Fogo em troca do calor de dentro das pessoas.' });

C.item('n_pagina_aldra', { n: 'Página do Capelão', k: 'chave', $: 0, desc: 'Anotações do capelão da Torre de Vigia do Norte sobre a fogueira de Último Fogo. Dão um nome: Aldra.' });
C.item('n_luneta_vigia', { n: 'Luneta da Vigia', k: 'acessorio', vantPer: ['percepcao'], magico: 1, $: 500, desc: 'Luneta de latão da Torre de Vigia do Norte. Vantagem em Percepção. Às vezes mostra o que está para chegar.' });
C.item('n_manto_dados', { n: 'Manto dos Dados', k: 'acessorio', res: ['frio'], magico: 1, $: 450, desc: 'Costurado com os casacos de quem foi dado ao frio. Resistência a frio. Quem veste nunca se sente sozinho.' });
C.item('n_carvao_aldra', { n: 'Carvão de Aldra', k: 'acessorio', res: ['frio', 'fogo'], magico: 1, $: 900, desc: 'Uma brasa da Que Aquece que não queima o bolso. Resistência a frio e a fogo.' });
C.efeito('n_brasa_dentro', { n: 'Brasa por Dentro', d: 'Você deu à Brasa-Mãe a sua lembrança mais quente. Resistência a frio.', res: ['frio'] });

/* ---------- Missões ---------- */
C.missao('n_frio', {
  n: 'Dado ao Frio', tipo: 'secundaria', reg: 'ermo_branco', nv: 4, grupo: 'qualquer',
  desc: 'Em Último Fogo, quando a lenha não chega, o Conselho da Brasa escolhe um viajante para dar ao frio.',
  etapas: ['Pedir lugar perto do fogo comum de Último Fogo.', 'Assistir ao Conselho da Brasa escolher quem vai para o frio.', 'Passar a noite do Poste do Frio.', 'Ver o que o amanhecer trouxe.']
});
C.missao('n_torre', {
  n: 'A Guarnição sem Olhos', tipo: 'secundaria', reg: 'ermo_branco', nv: 6, grupo: 'qualquer',
  desc: 'Na Torre de Vigia do Norte, a guarnição congelada continua escrevendo o diário de guarda. A última entrada tem a data de amanhã.',
  etapas: ['Subir à Torre de Vigia do Norte.', 'Ler o diário de guarda do sargento Ossen.', 'Subir ao ninho dos corvos, no alto da torre.', 'Render a guarda, comandá-la ou deixá-la de sentido para sempre.']
});
C.missao('n_comensal', {
  n: 'O Comensal da Neve', tipo: 'secundaria', reg: 'ermo_branco', nv: 5, grupo: 'qualquer',
  desc: 'Algo caça os lenhadores de Último Fogo. Os rastros são de muitos pés diferentes, mas andam como um só.',
  etapas: ['Ouvir a anciã Hulda sobre os lenhadores mortos.', 'Seguir os rastros na neve a partir de Último Fogo.', 'Encontrar o ninho do Comensal, abaixo da Torre de Vigia do Norte.', 'Acabar com o Comensal, ou deixá-lo chegar ao fogo.']
});
C.missao('n_brasa', {
  n: 'A Brasa-Mãe', tipo: 'secundaria', reg: 'ermo_branco', nv: 7, grupo: 'qualquer',
  desc: 'A fogueira de Último Fogo é mais velha que a aldeia e que qualquer lei do norte. Ela quer um preço novo.',
  etapas: ['Vigiar o fogo de Último Fogo por uma noite.', 'Ouvir o que a fogueira pede.', 'Descobrir o que a aldeia já pagou.', 'Fechar, mudar ou quebrar o pacto.']
});

/* ---------- Ganchos ---------- */
C.acao('ultimo_fogo', { t: 'Pedir lugar perto do fogo comum', cena: 'n_frio_chegada', missao: 'n_frio', ico: 'fala',
  se: { ou: [{ missao: 'n_frio', estado: 'nova' }, { missao: 'n_frio', etapa: 0 }] } });
C.acao('ultimo_fogo', { t: 'Voltar ao Conselho da Brasa', cena: 'n_frio_conselho', missao: 'n_frio', ico: 'coroa',
  se: [{ missao: 'n_frio', estado: 'ativa' }, { missao: 'n_frio', etapa: 1 }] });
C.acao('ultimo_fogo', { t: 'Sair na noite do Poste do Frio', cena: 'n_frio_noite', missao: 'n_frio', ico: 'olho',
  se: [{ missao: 'n_frio', estado: 'ativa' }, { missao: 'n_frio', etapa: 2 }] });
C.acao('ultimo_fogo', { t: 'Ir ao Poste do Frio ao amanhecer', cena: 'n_frio_manha', missao: 'n_frio', ico: 'caveira',
  se: [{ missao: 'n_frio', estado: 'ativa' }, { missao: 'n_frio', etapa: 3 }] });

C.acao('torre_norte', { t: 'Entrar na sala da guarda da torre', cena: 'n_torre_porta', missao: 'n_torre', ico: 'porta',
  se: [{ ou: [{ missao: 'n_torre', estado: 'nova' }, { missao: 'n_torre', etapa: 0 }] }, { nivel: 5 }] });
C.acao('torre_norte', { t: 'Ler o diário de guarda', cena: 'n_torre_diario', missao: 'n_torre', ico: 'olho',
  se: [{ missao: 'n_torre', estado: 'ativa' }, { missao: 'n_torre', etapa: 1 }] });
C.acao('torre_norte', { t: 'Subir ao ninho dos corvos', cena: 'n_torre_corvos', missao: 'n_torre', ico: 'luta',
  se: [{ missao: 'n_torre', estado: 'ativa' }, { missao: 'n_torre', etapa: 2 }] });
C.acao('torre_norte', { t: 'Encarar a guarnição no pátio', cena: 'n_torre_rendicao', missao: 'n_torre', ico: 'coroa',
  se: [{ missao: 'n_torre', estado: 'ativa' }, { missao: 'n_torre', etapa: 3 }] });

C.acao('ultimo_fogo', { t: 'Ver os lenhadores congelados na casa do Conselho', cena: 'n_comensal_lenhadores', missao: 'n_comensal', ico: 'caveira',
  se: [{ ou: [{ missao: 'n_comensal', estado: 'nova' }, { missao: 'n_comensal', etapa: 0 }] }, { nivel: 4 }] });
C.acao('ultimo_fogo', { t: 'Seguir os rastros na neve', cena: 'n_comensal_rastro', missao: 'n_comensal', ico: 'olho',
  se: [{ missao: 'n_comensal', estado: 'ativa' }, { missao: 'n_comensal', etapa: 1 }] });
C.acao('torre_norte', { t: 'Descer à cachoeira congelada abaixo da torre', cena: 'n_comensal_ninho', missao: 'n_comensal', ico: 'luta',
  se: [{ missao: 'n_comensal', estado: 'ativa' }, { missao: 'n_comensal', etapa: 2 }] });
C.acao('ultimo_fogo', { t: 'Esperar o Comensal junto ao fogo', cena: 'n_comensal_aldeia', missao: 'n_comensal', ico: 'luta',
  se: [{ missao: 'n_comensal', estado: 'ativa' }, { missao: 'n_comensal', etapa: 3 }] });

C.acao('ultimo_fogo', { t: 'Aceitar vigiar o fogo no lugar de uma família doente', cena: 'n_brasa_vigia', missao: 'n_brasa', ico: 'olho',
  se: [{ ou: [{ missao: 'n_brasa', estado: 'nova' }, { missao: 'n_brasa', etapa: 0 }] }, { nivel: 6 }] });
C.acao('ultimo_fogo', { t: 'Voltar a falar com o fogo', cena: 'n_brasa_voz', missao: 'n_brasa', ico: 'fala',
  se: [{ missao: 'n_brasa', estado: 'ativa' }, { missao: 'n_brasa', etapa: 1 }] });
C.acao('ultimo_fogo', { t: 'Perguntar à aldeia o que ela já pagou', cena: 'n_brasa_aldeia', missao: 'n_brasa', ico: 'fala',
  se: [{ missao: 'n_brasa', estado: 'ativa' }, { missao: 'n_brasa', etapa: 2 }] });
C.acao('ultimo_fogo', { t: 'Dar uma resposta à Brasa-Mãe', cena: 'n_brasa_pacto', missao: 'n_brasa', ico: 'mao',
  se: [{ missao: 'n_brasa', estado: 'ativa' }, { missao: 'n_brasa', etapa: 3 }] });

C.rumor({ reg: 'ermo_branco', txt: 'Em Último Fogo, quando a lenha não chega, a aldeia dá um viajante ao frio. Dizem que neste inverno a lenha está curta, e que a estalagem está cheia de viajantes.', missao: 'n_frio', se: { missao: 'n_frio', estado: 'nova' } });
C.rumor({ reg: ['ermo_branco', 'durnhal'], txt: 'Na Torre de Vigia do Norte, o diário da guarda continua sendo escrito, onze anos depois de a guarnição congelar. Um caçador jura que leu o próprio nome na página de amanhã.', missao: 'n_torre', se: { missao: 'n_torre', estado: 'nova' } });
C.rumor({ reg: 'ermo_branco', txt: 'Alguma coisa mata os lenhadores de Último Fogo. Só os das famílias do Conselho. Os rastros são de muitos pés diferentes, mas andam como um só.', missao: 'n_comensal', se: { missao: 'n_comensal', estado: 'nova' } });
C.rumor({ reg: 'ermo_branco', txt: 'O fogo de Último Fogo fala com quem vigia sozinho. Os velhos dizem que é melhor não responder. Os velhos de lá não lembram de quase nada, então talvez tenham respondido.', missao: 'n_brasa', se: { missao: 'n_brasa', estado: 'nova' } });
C.rumor({ reg: 'ermo_branco', txt: 'O Frio Paciente foi destruído, dizem. Em Último Fogo a neve derrete nas bordas, e a aldeia continua dando viajantes ao frio. Por costume.', se: { aspecto: 'inverno', v: 'destruido' } });
C.rumor({ reg: ['ermo_branco', 'planicie_rubra'], txt: 'Último Fogo apagou. A aldeia desceu para o sul em fila, com as crianças no colo e a anciã na frente. Ninguém sabe se chegaram a algum lugar.', se: { flag: 'n_brasa_apagada' } });
C.rumor({ reg: ['ermo_branco', 'durnhal'], txt: 'Na estrada da Torre de Vigia do Norte, soldados congelados pedem senha a quem passa. Dizem que respondem a um comandante novo, que não é de Ferro.', se: { flag: 'n_torre_comandada' } });

/* =====================================================================
   DADO AO FRIO (n_frio) — julgamento e resgate com dilema, Último Fogo
   ===================================================================== */
C.cena('n_frio_chegada', {
  t: 'A Brasa que Resta',
  nos: {
    ini: {
      txt: [
        'Último Fogo é um anel de casas de pedra em volta de uma fogueira do tamanho de uma casa. O fogo nunca apaga. Cada família vigia um dia por mês, com o rosto vermelho de um lado e branco de gelo do outro. Ninguém sorri. Ninguém parece ter esquecido como; parecem nunca ter aprendido.',
        'Na estalagem, A Brasa que Resta, o estalajadeiro mede a lenha da lareira com uma régua. — Hoje tem Conselho — diz, sem que ninguém pergunte. — A lenha não chega até o degelo.',
        'Há outros viajantes perto do fogo. Um mascate de bochechas vermelhas abre uma caixa de fitas coloridas. Uma freira velha, de hábito cinzento da Morte Una, reza baixinho com as mãos estendidas para as chamas.'
      ],
      extra: [
        { se: { flag: 'n_racao_brado_norte' }, txt: 'E, num canto, um homem de ombros largos e uma menina de mãos queimadas comem sopa da mesma tigela. Oswin e Ilsa Brado, de Forca Alta. Chegaram ao fogo que nunca apaga.' },
        { se: { aspecto: 'inverno', v: 'destruido' }, txt: 'O inverno está estranho: a neve derrete nas bordas dos telhados, coisa que ninguém ali tinha visto. O Frio Paciente foi destruído, dizem. A aldeia não parece aliviada. Parece desconfiada.' }
      ],
      op: [
        { t: 'Sentar perto do fogo comum', ir: 'meio' },
        { t: 'Ficar perto da porta, de olho em todos', ir: 'meio' }
      ]
    },
    meio: {
      txt: 'O Conselho da Brasa se reúne quando escurecer, na casa comprida.',
      op: [
        { t: 'Conversar com o mascate', se: { semFlag: 'n_frio_c_caleb' }, fx: [{ flag: 'n_frio_c_caleb' }], ir: 'caleb' },
        { t: 'Conversar com a freira', se: { semFlag: 'n_frio_c_berenice' }, fx: [{ flag: 'n_frio_c_berenice' }], ir: 'berenice' },
        { t: 'Falar com Oswin e Ilsa', se: [{ flag: 'n_racao_brado_norte' }, { semFlag: 'n_frio_c_oswin' }], fx: [{ flag: 'n_frio_c_oswin' }], ir: 'oswin' },
        { t: 'Ir ao Conselho da Brasa', fx: [{ missao: 'n_frio', etapa: 0 }, { missao: 'n_frio', etapa: 1 }], cena: 'n_frio_conselho' },
        { t: 'Dormir uma noite n’A Brasa que Resta (5 po)', descanso: 'longo', custo: 5 }
      ]
    },
    caleb: {
      txt: [
        'Caleb Funil vende agulhas, fitas e botões de osso. Ri de tudo, até do frio. Mostra uma fita amarela, separada das outras num papel. — Para a Maia, minha filha. Está em Vau-das-Lápides, com a avó. Mando dinheiro toda lua. Esse ano eu vou levar a fita pessoalmente.',
        '— Dizem que aqui dão viajante ao frio — diz ele, ainda sorrindo. — Bobagem de estalagem. Ninguém faz isso de verdade.'
      ],
      op: [
        { t: 'Comprar uma fita dele (1 po)', fx: [{ ouro: -1 }], ir: 'meio' },
        { t: 'Não dizer nada sobre o Poste', ir: 'meio' }
      ]
    },
    berenice: {
      txt: [
        'Irmã Berenice tem as mãos rachadas de frio e os olhos calmos. — Vim dar morte de verdade a quem está morrendo por aqui. Na Morte Una, a gente acredita que morrer direito é um direito. Ninguém mais acredita em nada disso.',
        '— Conheço a Lei da Lenha — diz ela, sem baixar a voz. — Vim assim mesmo. Alguém tem de vir.'
      ],
      op: [
        { t: 'Pedir que ela reze por todos', ir: 'meio' },
        { t: 'Dizer que ela é louca de ter vindo', ir: 'meio' }
      ]
    },
    oswin: {
      txt: [
        'Oswin trabalha na forja da aldeia em troca de sopa. Ilsa bate pregos ao lado dele. Quando vê {voces}, ela para o martelo no ar.',
        '— Aqui ninguém delata ninguém — diz Oswin, baixo. — Fazem pior. Fazem juntos, em voz alta, e chamam de lei. — Ele olha para a filha. — Eu achei que no norte não tinha lei de Ferro. Não tem. Tem outra.'
      ],
      op: [
        { t: 'Dizer a Ilsa que ela está segura aqui', ir: 'meio' },
        { t: 'Não prometer nada', ir: 'meio' }
      ]
    }
  }
});

C.cena('n_frio_conselho', {
  t: 'A Lei da Lenha',
  nos: {
    ini: {
      txt: [
        'A casa comprida do Conselho tem sete bancos, um para cada família, e uma lareira apagada no fundo: dentro dela não se acende fogo, por respeito ao fogo de fora. A anciã Hulda Brasa lê a Lei da Lenha de um couro gasto, sem gaguejar.',
        '"Quando a lenha não chega ao degelo, a aldeia conta as bocas. A boca que sobra vai para o frio, amarrada ao Poste, na noite mais escura. Quem não é daqui pesa menos."',
        '— Lenha para quarenta bocas até o degelo — diz Hulda. — Somos quarenta e um, com os viajantes. Viajante armado não conta: o frio também tem medo de espada. Os outros tiram a pedra.'
      ],
      extra: [{ se: { aspecto: 'inverno', v: 'destruido' }, txt: 'Hulda lê a Lei mesmo assim. O Frio Paciente foi destruído, dizem, e a neve derrete nas bordas. Mas a Lei da Lenha não fala do Frio Paciente. Fala de lenha.' }],
      op: [
        { t: 'Pedir a palavra', ir: 'meio' },
        { t: 'Ficar quieto e observar', ir: 'meio' }
      ]
    },
    meio: {
      txt: 'Numa panela de barro, em cima da mesa, há pedras brancas e uma preta.',
      op: [
        { t: 'Reparar em quem, no Conselho, está nervoso', se: { semFlag: 'n_frio_t_olhar' }, fx: [{ flag: 'n_frio_t_olhar' }], teste: { per: 'intuicao', cd: 13 }, ok: 'gorm', falha: 'nada_visto' },
        { t: 'Prometer achar lenha antes do amanhecer', se: { semFlag: 'n_frio_t_promessa' }, fx: [{ flag: 'n_frio_t_promessa' }], teste: { per: 'persuasao', cd: 13 }, ok: 'adiado', falha: 'recusa' },
        { t: 'Exigir que a Lei seja suspensa', se: { semFlag: 'n_frio_t_exigir' }, fx: [{ flag: 'n_frio_t_exigir' }], teste: { per: 'intimidacao', cd: 15 }, ok: 'adiado', falha: 'recusa' },
        { t: 'Lembrar ao Conselho que o Frio Paciente não existe mais', se: [{ aspecto: 'inverno', v: 'destruido' }, { semFlag: 'n_frio_t_degelo' }], fx: [{ flag: 'n_frio_t_degelo' }], teste: { per: 'persuasao', cd: 11 }, ok: 'adiado', falha: 'recusa' },
        { t: 'Deixar o sorteio acontecer', ir: 'sorteio' },
        { t: 'Esperar perto do fogo comum enquanto o Conselho discute', descanso: 'curto' }
      ]
    },
    gorm: {
      txt: 'Gorm Lenhador, dono dos trenós de lenha, é o único no Conselho que não olha para a panela das pedras. Tem as mãos limpas, sem resina, de quem não corta lenha há semanas. E a família dele, no banco ao lado, é a única que não está tremendo.',
      fx: [{ flag: 'n_frio_suspeita' }],
      op: [
        { t: 'Guardar a suspeita', ir: 'meio' },
        { t: 'Encarar Gorm até ele desviar os olhos', ir: 'meio' }
      ]
    },
    nada_visto: {
      txt: 'Todos parecem igualmente duros, igualmente frios. Se alguém ali tem culpa, ela está bem enrolada em lã.',
      op: [
        { t: 'Desistir de olhar', ir: 'meio' },
        { t: 'Contar quantos casacos cada família usa', ir: 'meio' }
      ]
    },
    recusa: {
      txt: 'Hulda espera o fim do discurso e responde com a mesma voz com que leu a Lei. — A Lei é mais velha do que todos nós. Ela manteve a aldeia viva. Viajante vai embora na primavera. Nós ficamos.',
      op: [
        { t: 'Calar-se', ir: 'meio' },
        { t: 'Dizer que a Lei também mata quem fica', ir: 'meio' }
      ]
    },
    adiado: {
      txt: [
        'O Conselho conversa baixo, banco com banco. Hulda bate o couro da Lei na mesa. — Até o amanhecer. Se ao amanhecer houver lenha, ninguém vai para o Poste. Se não houver, vão dois.',
        'Dois. Caleb para de sorrir. Irmã Berenice continua rezando.'
      ],
      fx: [{ flag: 'n_frio_adiado' }, { missao: 'n_frio', etapa: 2 }],
      op: [{ t: 'Sair para a noite', cena: 'n_frio_noite' }, { t: 'Pedir aos viajantes que ajudem a procurar', cena: 'n_frio_noite' }]
    },
    sorteio: {
      txt: 'Os viajantes desarmados tiram as pedras um por um, com a mão fechada. O estalajadeiro segura a vela para que todos vejam.',
      op: [
        { t: 'Ver quem tira a pedra preta', se: { flag: 'n_racao_brado_norte' }, ir: 'pedra_ilsa' },
        { t: 'Ver quem tira a pedra preta', se: { semFlag: 'n_racao_brado_norte' }, ir: 'pedra_caleb' },
        { t: 'Segurar a mão de Ilsa antes de ela abrir a dela', se: { flag: 'n_racao_brado_norte' }, ir: 'pedra_ilsa' },
        { t: 'Fechar os olhos durante o sorteio', se: { semFlag: 'n_racao_brado_norte' }, ir: 'pedra_caleb' }
      ]
    },
    pedra_caleb: {
      txt: [
        'Caleb abre a mão e ri, nervoso, como se fosse uma piada. Depois para de rir. A pedra é preta.',
        'Ninguém o segura. Ninguém precisa: ele não tem para onde ir. Ele guarda a fita amarela dentro da camisa, perto do peito, e pergunta, educado, a que horas.'
      ],
      fx: [{ flag: 'n_frio_escolhido_caleb' }],
      op: [
        { t: 'Oferecer-se para ir ao Poste no lugar dele', ir: 'voluntario' },
        { t: 'Esperar a noite', fx: [{ missao: 'n_frio', etapa: 2 }], cena: 'n_frio_noite' }
      ]
    },
    pedra_ilsa: {
      txt: [
        'Ilsa abre a mão e olha para a pedra preta como olhava para a gaiola da praça de Forca Alta: sem chorar, porque choro é anotado.',
        'Oswin se levanta antes de qualquer palavra. — Eu vou no lugar dela. — O Conselho nem discute: boca é boca, e boca de homem grande gasta mais lenha.'
      ],
      fx: [{ flag: 'n_frio_escolhido_oswin' }],
      op: [
        { t: 'Oferecer-se para ir ao Poste no lugar de Oswin', ir: 'voluntario' },
        { t: 'Esperar a noite', fx: [{ missao: 'n_frio', etapa: 2 }], cena: 'n_frio_noite' }
      ]
    },
    voluntario: {
      txt: 'Hulda olha para {ator} por muito tempo. — Viajante é viajante — diz por fim. — O frio não pergunta o nome. — {ator} tira as armas e entrega ao estalajadeiro, que as pesa nas mãos como lenha.',
      fx: [{ flag: 'n_frio_escolhido_heroi' }, { missao: 'n_frio', etapa: 2 }],
      op: [{ t: 'Ir ao Poste do Frio', cena: 'n_frio_noite' }, { t: 'Pedir a Berenice que reze por quem vai', cena: 'n_frio_noite' }]
    }
  }
});

C.cena('n_frio_noite', {
  t: 'O Poste do Frio',
  nos: {
    ini: {
      txt: [
        'O Poste do Frio fica além da última casa, onde a luz da fogueira acaba. É um tronco preto de gelo, com cordas novas amarradas sobre cordas velhas. A noite é a mais escura do mês. O vento não faz barulho; o frio entra pelos dentes.',
        'Lá longe, na borda da floresta, alguma coisa se mexe. Muitas formas, que andam juntas.'
      ],
      extra: [
        { se: { flag: 'n_frio_escolhido_caleb' }, txt: 'Caleb está amarrado ao Poste. Fala sem parar, para não dormir: da filha, da fita, do preço das agulhas em Ferrumgard.' },
        { se: { flag: 'n_frio_escolhido_oswin' }, txt: 'Oswin está amarrado ao Poste, de pé, com o queixo erguido. Ilsa foi trancada na estalagem para não ir atrás. Dá para ouvi-la batendo na porta.' },
        { se: { flag: 'n_frio_escolhido_heroi' }, txt: '{ator} está amarrad{ator.o} ao Poste, sem armas. A corda é apertada por mãos que já fizeram isso muitas vezes.' },
        { se: { flag: 'n_frio_adiado' }, txt: 'O Poste está vazio nesta noite. Ao amanhecer, ele espera dois.' }
      ],
      op: [
        { t: 'Procurar a lenha que alguém esconde', se: { flag: 'n_frio_suspeita' }, teste: { per: 'investigacao', cd: 11 }, ok: 'lenha', falha: 'sem_lenha' },
        { t: 'Procurar lenha escondida em algum lugar da aldeia', se: { semFlag: 'n_frio_suspeita' }, teste: { per: 'investigacao', cd: 15 }, ok: 'lenha', falha: 'sem_lenha' },
        { t: 'Desamarrar o escolhido e mandá-lo para o sul no escuro', se: [{ semFlag: 'n_frio_adiado' }, { semFlag: 'n_frio_escolhido_heroi' }], teste: { per: 'furtividade', cd: 13 }, ok: 'fuga', falha: 'pegos' },
        { t: 'Passar a noite ao lado do Poste', se: { semFlag: 'n_frio_adiado' }, ir: 'vigilia' },
        { t: 'Voltar para perto do fogo', se: [{ semFlag: 'n_frio_adiado' }, { semFlag: 'n_frio_escolhido_heroi' }], ir: 'nada' },
        { t: 'Esperar o amanhecer', se: { flag: 'n_frio_adiado' }, ir: 'amanhece' }
      ]
    },
    lenha: {
      txt: [
        'Atrás da casa de Gorm Lenhador, a neve tem um formato errado: liso demais, alto demais. Por baixo, coberto de palha e couro, há um galpão inteiro de lenha seca. Dá para o inverno todo. Dá para dois invernos.',
        'Gorm vende lenha ao Conselho, pelo preço que quer, uma carga por vez. Quanto mais curta a lenha, mais alto o preço. Quanto mais alto o preço, mais viajantes no Poste.'
      ],
      fx: [{ flag: 'n_frio_lenha' }],
      op: [{ t: 'Acordar a aldeia', fx: [{ missao: 'n_frio', etapa: 3 }], cena: 'n_frio_manha' }, { t: 'Chamar só Hulda, em segredo', cena: 'n_frio_manha' }]
    },
    sem_lenha: {
      txt: 'A aldeia é pequena e a noite é grande. Galpões de pedra, cercados de cabra, a forja fria. Nada. Se há lenha escondida, está muito bem escondida.',
      op: [
        { t: 'Passar a noite ao lado do Poste', se: { semFlag: 'n_frio_adiado' }, ir: 'vigilia' },
        { t: 'Voltar para perto do fogo', se: [{ semFlag: 'n_frio_adiado' }, { semFlag: 'n_frio_escolhido_heroi' }], ir: 'nada' },
        { t: 'Esperar o amanhecer', se: { flag: 'n_frio_adiado' }, ir: 'amanhece' },
        { t: 'Procurar mais uma vez, nos galpões do outro lado', teste: { per: 'investigacao', cd: 17 }, ok: 'lenha', falha: 'sem_lenha', falhaFx: [{ dano: '1d6', t: 'frio', em: 'ator' }] }
      ]
    },
    fuga: {
      txt: 'A corda cede. O escolhido tropeça na neve, olha para trás uma vez e corre para o sul, para o escuro, sem casaco suficiente e sem garantia nenhuma. Pode ser que chegue. Pode ser que o frio o encontre no caminho. Mas não foi amarrado.',
      fx: [{ flag: 'n_frio_fugiu' }, { missao: 'n_frio', etapa: 3 }],
      op: [{ t: 'Voltar à aldeia antes que percebam', cena: 'n_frio_manha' }, { t: 'Apagar as pegadas na neve antes de voltar', cena: 'n_frio_manha' }]
    },
    pegos: {
      txt: 'Um vigia do fogo vê a sombra perto do Poste e grita. Em pouco tempo, metade da aldeia está ali com tochas, e o escolhido está amarrado de novo, mais apertado. Ninguém ataca ninguém. Só ficam olhando, esperando para ver quem fica.',
      op: [
        { t: 'Ficar, então', ir: 'vigilia' },
        { t: 'Encarar o vigia que gritou', ir: 'vigilia' }
      ]
    },
    vigilia: {
      txt: [
        '{Voces} fica{m}. Encostado{s} no Poste, ombro com ombro com quem está amarrado, sem fogo, porque fogo no Poste é proibido. Os velhos de Último Fogo dizem que o frio só leva quem está sozinho.',
        'No meio da noite, as formas da borda da floresta chegam mais perto. É uma coisa só, feita de muitos: gente abraçada, congelada junta, rostos virados para fora. Os rostos olham para a luz distante da fogueira da aldeia. Depois olham para {voces}. Ficam assim até quase o amanhecer, e então voltam para a floresta.'
      ],
      op: [{ t: 'Aguentar o frio até o fim', teste: { sv: 'con', cd: 14, quem: 'todos' }, ok: 'vigilia_fim', falha: 'vigilia_fim', falhaFx: [{ dano: '2d8', t: 'frio', em: 'ator' }] }, { t: 'Acender um fogo escondido, contra a lei do Poste', fx: [{ rep: 'povo', v: -1 }], ir: 'vigilia_fim' }]
    },
    vigilia_fim: {
      txt: 'Quando o céu clareia, ninguém no Poste está morto. Há gelo nas sobrancelhas, nos cílios, dentro das orelhas. Mas o coração de todo mundo ainda bate.',
      fx: [{ flag: 'n_frio_viu_comensal' }, { missao: 'n_frio', etapa: 3 }],
      op: [{ t: 'Esperar o Conselho', cena: 'n_frio_manha' }, { t: 'Esfregar as mãos de quem esteve amarrado', cena: 'n_frio_manha' }]
    },
    nada: {
      txt: 'Perto do fogo, ninguém comenta nada. Os vigias da noite trocam de turno. Lá fora, o vento muda de direção duas vezes. Uma delas parece um grito, mas pode ser só o vento.',
      fx: [{ flag: 'n_frio_levado' }, { missao: 'n_frio', etapa: 3 }],
      op: [{ t: 'Esperar o amanhecer', cena: 'n_frio_manha' }, { t: 'Tentar dormir', cena: 'n_frio_manha' }]
    },
    amanhece: {
      txt: 'A noite passa sem lenha. Ao amanhecer, o Conselho vai querer dois.',
      fx: [{ missao: 'n_frio', etapa: 3 }],
      op: [{ t: 'Ir ao Conselho', cena: 'n_frio_manha' }, { t: 'Buscar os viajantes na estalagem antes', cena: 'n_frio_manha' }]
    }
  }
});

C.cena('n_frio_manha', {
  t: 'O que o Frio Levou',
  nos: {
    ini: {
      txt: 'Ao amanhecer, o Conselho da Brasa sai da casa comprida em fila, com a anciã Hulda na frente, e vai até o Poste do Frio. É assim todo inverno.',
      op: [
        { t: 'Mostrar o galpão de Gorm ao Conselho', se: { flag: 'n_frio_lenha' }, ir: 'lenha' },
        { t: 'Mostrar que ninguém morreu no Poste', se: [{ semFlag: 'n_frio_lenha' }, { flag: 'n_frio_viu_comensal' }], ir: 'vivo' },
        { t: 'Ver o Conselho descobrir o Poste vazio', se: [{ semFlag: 'n_frio_lenha' }, { flag: 'n_frio_fugiu' }], ir: 'fugiu' },
        { t: 'Olhar as cordas', se: [{ semFlag: 'n_frio_lenha' }, { flag: 'n_frio_levado' }, { flag: 'n_frio_escolhido_caleb' }], ir: 'levado_caleb' },
        { t: 'Olhar as cordas', se: [{ semFlag: 'n_frio_lenha' }, { flag: 'n_frio_levado' }, { flag: 'n_frio_escolhido_oswin' }], ir: 'levado_oswin' },
        { t: 'Ver quem o Conselho escolhe', se: [{ semFlag: 'n_frio_lenha' }, { flag: 'n_frio_adiado' }], ir: 'adiado' },
        { t: 'Deixar que o Conselho descubra o galpão sozinho', se: { flag: 'n_frio_lenha' }, ir: 'lenha' },
        { t: 'Deixar Hulda ler o que quiser no couro', se: [{ semFlag: 'n_frio_lenha' }, { flag: 'n_frio_viu_comensal' }], ir: 'vivo' },
        { t: 'Negar tudo', se: [{ semFlag: 'n_frio_lenha' }, { flag: 'n_frio_fugiu' }], ir: 'fugiu' },
        { t: 'Não olhar', se: [{ semFlag: 'n_frio_lenha' }, { flag: 'n_frio_levado' }, { flag: 'n_frio_escolhido_caleb' }], ir: 'levado_caleb' },
        { t: 'Procurar Ilsa antes de olhar', se: [{ semFlag: 'n_frio_lenha' }, { flag: 'n_frio_levado' }, { flag: 'n_frio_escolhido_oswin' }], ir: 'levado_oswin' },
        { t: 'Pedir mais um dia ao Conselho', se: [{ semFlag: 'n_frio_lenha' }, { flag: 'n_frio_adiado' }], ir: 'adiado' }
      ]
    },
    lenha: {
      txt: [
        'O Conselho para diante do galpão descoberto e fica em silêncio. Gorm Lenhador não tenta explicar. A família dele está atrás, bem agasalhada.',
        'Hulda desenrola o couro da Lei. — "Quem esconde lenha esconde vida." — Ela olha para Gorm. — A Lei também fala disso. Fala pouco, porque nunca precisou.'
      ],
      op: [
        { t: 'Pedir clemência para Gorm: que vá embora para o sul, sem nada', teste: { per: 'persuasao', cd: 14 }, ok: 'gorm_exilado', falha: 'gorm_poste' },
        { t: 'Deixar a Lei correr', ir: 'gorm_poste' },
        { t: 'Exigir que Gorm pague como manda a Lei', fx: [{ trevas: 1, em: 'lider' }], ir: 'gorm_poste' }
      ]
    },
    gorm_exilado: {
      txt: 'Hulda pesa as palavras de {ator} como pesaria lenha. — Que vá. Sem trenó, sem casaco de reserva. Se o frio quiser, o frio pega na estrada. — Gorm vai. A família dele fica, e na noite seguinte vigia o fogo sem reclamar. A lenha do galpão é dividida por todas as casas, contada com régua.',
      fx: [{ flag: 'n_frio_gorm_exilado' }, { rep: 'povo', v: 2 }],
      op: [
        { t: 'Ver Gorm partir', ir: 'fim_lenha' },
        { t: 'Dar a Gorm um casaco velho', fx: [{ rep: 'povo', v: 1 }], ir: 'fim_lenha' }
      ]
    },
    gorm_poste: {
      txt: 'Gorm Lenhador é amarrado ao Poste do Frio ao anoitecer, pelas mãos dos mesmos homens que compravam lenha dele. Não chora. Não pede. A família dele assiste da porta, embrulhada nos casacos que ele pagou. De manhã, as cordas estão vazias.',
      fx: [{ flag: 'n_frio_gorm_dado' }, { rep: 'povo', v: 1 }],
      op: [
        { t: 'Desviar os olhos do Poste', ir: 'fim_lenha' },
        { t: 'Ficar com ele até a noite cair', ir: 'fim_lenha' }
      ]
    },
    fim_lenha: {
      txt: [
        'Neste inverno, nenhum viajante vai para o Poste. Caleb Funil vai embora na primeira manhã de céu limpo, com a fita amarela no bolso, e deixa a {lider} uma caixa de agulhas boas, sem cobrar.',
        'A Lei da Lenha continua escrita no couro. Ninguém fala em mudar. Mas, quando Hulda guarda o couro, guarda mais fundo na arca.'
      ],
      extra: [{ se: { flag: 'n_racao_brado_norte' }, txt: 'Oswin e Ilsa ficam em Último Fogo. A forja da aldeia passa a ter fogo próprio.' }],
      fx: [{ xp: 450 }, { ouro: 60 }, { missao: 'n_frio', fim: 'concluida' }],
      op: [
        { t: 'Ir embora de Último Fogo', fim: true },
        { t: 'Ficar mais uma noite perto do fogo', fim: true }
      ]
    },
    vivo: {
      txt: [
        'O Conselho encontra o Poste cercado de gente viva coberta de gelo. Hulda chega perto, olha para o rosto de cada um, e depois para o couro da Lei.',
        '— "Dado ao frio" — lê, devagar. — Foi dado. O frio não quis. — Ela enrola o couro. — A Lei não fala do que fazer quando o frio não quer.',
        'Alguns na aldeia olham para {voces} com uma coisa que pode ser raiva ou pode ser inveja. Ninguém ali tinha pensado em ficar.'
      ],
      extra: [
        { se: { flag: 'n_frio_escolhido_caleb' }, txt: 'Caleb chora pela primeira vez, sem barulho, com a fita amarela na mão.' },
        { se: { flag: 'n_frio_escolhido_oswin' }, txt: 'Ilsa sai correndo da estalagem quando abrem a porta e não solta o pai por muito tempo.' },
        { se: { flag: 'n_frio_escolhido_heroi' }, txt: 'O estalajadeiro devolve as armas de {ator} sem conseguir olhar nos olhos.' }
      ],
      fx: [{ flag: 'n_frio_ninguem_dado' }, { rep: 'povo', v: 2 }, { xp: 450 }, { missao: 'n_frio', fim: 'concluida' }],
      op: [
        { t: 'Ir embora de cabeça erguida', fim: true },
        { t: 'Ficar mais um dia, para garantir', fim: true }
      ]
    },
    fugiu: {
      txt: [
        'O Conselho encontra as cordas cortadas. Hulda não pergunta quem foi: sabe. Desenrola o couro da Lei. — A boca que sobra vai para o frio. A boca fugiu. A conta não fecha.',
        'Irmã Berenice se levanta do banco da estalagem antes que alguém aponte para alguém. — Eu vim para isso — diz, calma. — Alguém tem de morrer direito por aqui.'
      ],
      op: [
        { t: 'Deixar Berenice ir ao Poste', fx: [{ flag: 'n_frio_berenice_dado' }], ir: 'berenice_vai' },
        { t: 'Impedir, de espada na mão', teste: { per: 'intimidacao', cd: 15 }, ok: 'impedido', falha: 'berenice_vai', falhaFx: [{ flag: 'n_frio_berenice_dado' }] }
      ]
    },
    berenice_vai: {
      txt: 'Irmã Berenice é amarrada ao Poste ao anoitecer, rezando. Não reza por ela. De manhã, as cordas estão vazias, e na neve em volta do Poste há pegadas de muitos pés diferentes, que andam como um só.',
      fx: [{ xp: 350 }, { missao: 'n_frio', fim: 'concluida' }],
      op: [
        { t: 'Rezar por Berenice', fim: true },
        { t: 'Ir embora sem olhar o Poste', fim: true }
      ]
    },
    impedido: {
      txt: 'A aldeia recua diante das armas. Ninguém vai para o Poste neste inverno, e a lenha não chega ao degelo: a última semana é passada com as famílias dormindo amontoadas em volta da fogueira grande, queimando os bancos do Conselho. Na partida, ninguém se despede. Último Fogo vai lembrar de {voces} por muito tempo, e não com carinho.',
      fx: [{ flag: 'n_frio_odio' }, { rep: 'povo', v: -1 }, { xp: 350 }, { missao: 'n_frio', fim: 'concluida' }],
      op: [
        { t: 'Ir embora', fim: true },
        { t: 'Deixar lenha comprada na porta do Conselho (20 po)', fx: [{ ouro: -20 }, { rep: 'povo', v: 1 }], fim: true }
      ]
    },
    levado_caleb: {
      txt: [
        'As cordas estão vazias e duras de gelo. Em volta do Poste, pegadas de muitos pés diferentes, que andam como um só, seguem para a floresta.',
        'Na neve, presa num nó da corda, uma fita amarela. Hulda a solta com cuidado e a joga na fogueira. Ninguém em Vau-das-Lápides vai saber o que aconteceu com o pai de Maia.'
      ],
      fx: [{ flag: 'n_frio_caleb_dado' }, { xp: 250 }, { missao: 'n_frio', fim: 'concluida' }],
      op: [
        { t: 'Guardar o nome Maia', fim: true },
        { t: 'Ir embora sem olhar para trás', fim: true }
      ]
    },
    levado_oswin: {
      txt: [
        'As cordas estão vazias. As pegadas de muitos pés diferentes seguem para a floresta. Ilsa sai da estalagem quando destrancam a porta, anda até o Poste e fica lá até a noite seguinte. Depois volta para a forja e bate pregos sem parar.',
        'Ela não chora. Nunca aprendeu a chorar em público. Em Durnhal, choro é anotado. Aqui, choro é lenha desperdiçada.'
      ],
      fx: [{ flag: 'n_frio_oswin_dado' }, { xp: 250 }, { missao: 'n_frio', fim: 'concluida' }],
      op: [
        { t: 'Sentar ao lado de Ilsa no Poste', fim: true },
        { t: 'Deixar Ilsa sozinha, como ela quer', fim: true }
      ]
    },
    adiado: {
      txt: [
        'Sem lenha ao amanhecer, o Conselho cumpre o que disse: dois. Hulda leva a mão à panela das pedras.',
        'Irmã Berenice se levanta antes do sorteio. — Uma basta, se for de boa vontade — diz. — A Lei fala de bocas. Não fala de quantas, se uma vai sorrindo. — Ela sorri, de fato. O Conselho aceita, porque é mais barato.'
      ],
      fx: [{ flag: 'n_frio_berenice_dado' }],
      op: [
        { t: 'Deixar Berenice ir', ir: 'berenice_vai' },
        { t: 'Segurar o braço dela, sem palavras', ir: 'berenice_vai' }
      ]
    }
  }
});

/* =====================================================================
   A GUARNIÇÃO SEM OLHOS (n_torre) — mistério sobrenatural, Torre de Vigia do Norte
   ===================================================================== */
C.cena('n_torre_porta', {
  t: 'Posição de Sentido',
  nos: {
    ini: {
      txt: [
        'No pátio da Torre de Vigia do Norte, a guarnição de Ferro está em posição de sentido: vinte homens enfileirados, lanças em pé, cobertos de gelo até as sobrancelhas. Os olhos foram arrancados. As órbitas são buracos escuros cheios de neve. Corvos pousam nos elmos e não fazem barulho.',
        'A porta da sala da guarda está aberta. Lá dentro, numa mesa, um livro grande de capa de couro, aberto. A tinta da última página ainda está molhada. Na cadeira, um sargento congelado segura a pena.',
        'A última entrada tem a data de amanhã. Diz, em letra firme: "Visita pela estrada do sul: {grupo}. Não vai mais embora."'
      ],
      extra: [{ se: { imp: 'ferro', v: 'morto' }, txt: 'O Juramento no peito dos soldados, visível pelas fardas rasgadas, não brilha mais. Ainda assim, nenhum deles se mexe da fileira.' }],
      op: [
        { t: 'Ler o diário desde o começo', fx: [{ missao: 'n_torre', etapa: 0 }, { missao: 'n_torre', etapa: 1 }], cena: 'n_torre_diario' },
        { t: 'Sair da torre agora', fim: true }
      ]
    }
  }
});

C.cena('n_torre_diario', {
  t: 'O Diário de Guarda',
  nos: {
    ini: {
      txt: [
        'A primeira página tem onze anos. "Ordem de Ferrumgard: manter a Torre de Vigia do Norte até ser rendida." Assinado, selado. Depois, as entradas diárias, em letras diferentes. O capitão morreu no primeiro inverno. O sargento Halvard Ossen assumiu o diário.',
        'Os trenós de suprimento pararam no segundo inverno. Queimaram os móveis, depois as portas, depois a madeira da escada. Ninguém desceu para o sul. "Juramos manter. Mantemos." No quinto inverno, a letra treme muito. No sexto, para de tremer.',
        'No sétimo: "Os corvos vieram buscar os olhos. Não doeu. Agora vemos de cima."'
      ],
      extra: [
        { se: { flag: 'n_frio_caleb_dado' }, txt: 'Entre as entradas recentes: "Poste do Frio, Último Fogo: um mascate, Caleb Funil. A coisa da neve o levou antes do amanhecer. Chamava uma tal de Maia."' },
        { se: { flag: 'n_frio_oswin_dado' }, txt: 'Entre as entradas recentes: "Poste do Frio: um ferreiro de Durnhal. Ficou de pé até o fim. Levado."' },
        { se: { flag: 'n_frio_berenice_dado' }, txt: 'Entre as entradas recentes: "Poste do Frio: uma freira. Rezou pela coisa da neve enquanto ela chegava. Levada."' },
        { se: { sino: 4 }, txt: 'As últimas linhas falam de um sino que tocou no sul. A guarnição não sabe que sino é esse. Escreveram assim mesmo, em letras grandes: DOBRE.' },
        { se: { imp: 'ferro', v: 'morto' }, txt: 'Uma entrada recente, em letra torta: "Os corvos viram a forja do Monte Juramento apagada. Não acreditamos. Continuamos."' }
      ],
      op: [
        { t: 'Continuar lendo', ir: 'meio' },
        { t: 'Olhar o sargento congelado na cadeira', ir: 'meio' }
      ]
    },
    meio: {
      txt: 'Lá fora, um corvo grasna uma vez. A pena na mão do sargento se mexe um pouco, sozinha.',
      op: [
        { t: 'Procurar as anotações do capelão da guarnição', se: { semFlag: 'n_torre_t_capelao' }, fx: [{ flag: 'n_torre_t_capelao' }], teste: { per: 'investigacao', cd: 14 }, ok: 'capelao', falha: 'capelao_falha' },
        { t: 'Entender o que prende a guarnição na fileira', se: { semFlag: 'n_torre_t_jura' }, fx: [{ flag: 'n_torre_t_jura' }], teste: { per: 'religiao', cd: 13 }, ok: 'jura', falha: 'jura_falha' },
        { t: 'Subir ao alto da torre, onde moram os corvos', fx: [{ missao: 'n_torre', etapa: 2 }], cena: 'n_torre_corvos' },
        { t: 'Descansar na sala da guarda, ao lado do sargento', descanso: 'curto' }
      ]
    },
    capelao: {
      txt: [
        'Numa gaveta, debaixo de um breviário de Ferro, uma página solta, na letra do capelão Aldren, que foi a Último Fogo pedir lenha no terceiro inverno e voltou sem nada.',
        '"A brasa de Último Fogo não é fogo. É alguém. Os antigos a chamavam Aldra, a Que Aquece. Os velhos daqui juram que ela já ardia quando os mortos ainda ficavam deitados; os mais velhos dizem que isso nunca existiu. Aquece a aldeia por fora e cobra o calor de dentro: uma lembrança quente por família, a cada lua. Por isso a aldeia é fria por dentro. Quem a chamar pelo nome pode pedir outro preço. Eu não tive coragem."'
      ],
      fx: [{ item: 'n_pagina_aldra' }, { flag: 'n_torre_nome_aldra' }],
      op: [
        { t: 'Guardar a página', ir: 'meio' },
        { t: 'Ler a página mais uma vez, em voz alta', ir: 'meio' }
      ]
    },
    capelao_falha: {
      txt: 'Gavetas cheias de gelo, papéis colados uns nos outros. Se o capelão deixou alguma coisa, deixou para alguém com mais paciência ou mais sorte.',
      op: [
        { t: 'Desistir das gavetas', ir: 'meio' },
        { t: 'Quebrar o gelo de mais uma', ir: 'meio' }
      ]
    },
    jura: {
      txt: 'Em Durnhal, o Juramento de Ferro prende de verdade. Ninguém sabe dizer por quê: os sacerdotes de Ferro falam da forja do Monte Juramento, as avós falam de sangue, e os soldados não falam. Estes juraram manter a torre até a rendição. Morreram, e a jura não morreu. Só uma rendição os solta: uma ordem de Ferro, um oficial com insígnia, ou alguém que os convença de que não há mais a quem obedecer.',
      fx: [{ flag: 'n_torre_entende' }],
      op: [
        { t: 'Pensar em quem poderia render a guarda', ir: 'meio' },
        { t: 'Olhar a fileira pela janela', ir: 'meio' }
      ]
    },
    jura_falha: {
      txt: 'Fé, frio ou teimosia. Qualquer uma das três poderia segurar um homem de pé por onze anos. Em Durnhal, talvez as três juntas.',
      op: [
        { t: 'Fechar o diário', ir: 'meio' },
        { t: 'Continuar folheando', ir: 'meio' }
      ]
    }
  }
});

C.cena('n_torre_corvos', {
  t: 'O Ninho dos Olheiros',
  nos: {
    ini: {
      txt: [
        'O alto da torre é uma plataforma de pedra coberta de gelo e penas. Centenas de corvos estão pousados nas ameias, imóveis, virados para todos os lados ao mesmo tempo. Cada corvo tem um olho de corvo e, no lugar do outro, um olho de gente: azul, castanho, cinzento.',
        'No centro da plataforma, um elmo de Ferro virado para cima, cheio até a borda de olhos congelados. Todos olham para {voces}.'
      ],
      op: [
        { t: 'Acalmar os corvos devagar', teste: { per: 'adestrar', cd: 15 }, ok: 'calmos', falha: 'ataque' },
        { t: '[Druida] Falar com os corvos na língua deles', se: { classe: 'druida' }, ir: 'calmos' },
        { t: 'Pegar o elmo e correr para a escada', teste: { per: 'acrobacia', cd: 14 }, ok: 'olhos', falha: 'ataque' },
        { t: 'Espantar os corvos à força', ir: 'ataque' }
      ]
    },
    ataque: {
      txt: 'A revoada levanta de uma vez, um barulho de mil capas sendo sacudidas. Os corvos vêm direto para os olhos de {voces}.',
      op: [{ t: 'Defender-se', luta: { inim: [['n_corvos', 3], ['espectro', 1]], ok: 'olhos', titulo: 'Os Olheiros' } }, { t: 'Cobrir os olhos e avançar até o elmo às cegas', teste: { per: 'atletismo', cd: 15 }, ok: 'olhos', falha: 'olhos', falhaFx: [{ dano: '2d6', t: 'perf', em: 'ator' }] }]
    },
    calmos: {
      txt: 'Os corvos inclinam a cabeça, todos para o mesmo lado. Um deles desce e pousa no ombro de {ator}, pesado, e fica ali. Os outros abrem caminho até o elmo.',
      op: [
        { t: 'Deixar o corvo no ombro', ir: 'olhos' },
        { t: 'Espantar o corvo com cuidado', ir: 'olhos' }
      ]
    },
    olhos: {
      txt: 'O elmo é pesado e frio. Os olhos dentro dele batem uns nos outros como bolinhas de gude. Lá embaixo, no pátio, a guarnição inteira vira a cabeça para cima, ao mesmo tempo, na direção do som.',
      fx: [{ flag: 'n_torre_olhos' }, { missao: 'n_torre', etapa: 3 }],
      op: [{ t: 'Descer ao pátio', cena: 'n_torre_rendicao' }, { t: 'Fechar o elmo com a mão, para os olhos não verem', cena: 'n_torre_rendicao' }]
    }
  }
});

C.cena('n_torre_rendicao', {
  t: 'A Rendição da Guarda',
  nos: {
    ini: {
      txt: [
        'No pátio, o sargento Halvard Ossen está de pé na porta da sala da guarda. Ele se levantou da cadeira. O gelo das juntas estala a cada movimento.',
        '— Sargento Ossen, Torre de Vigia do Norte — diz, com uma voz de onze anos sem uso. — A guarda está mantida. Apresentem a ordem de rendição.'
      ],
      op: [
        { t: 'Bater continência de volta', ir: 'meio' },
        { t: 'Dizer que não há ordem nenhuma', ir: 'meio' }
      ]
    },
    meio: {
      txt: 'A fileira de soldados espera, de lanças em pé.',
      op: [
        { t: 'Devolver os olhos à guarnição', se: [{ flag: 'n_torre_olhos' }, { semFlag: 'n_torre_viram' }], ir: 'olhos' },
        { t: '[Soldado de Durnhal] Render a guarda pelo protocolo de Ferro', se: { antecedente: 'soldado' }, ir: 'rendida' },
        { t: '[Insígnia de Ulric] Apresentar a placa de sargento como autoridade de rendição', se: { item: 'n_insignia_ulric' }, ir: 'rendida' },
        { t: 'Redigir uma ordem de rendição falsa no papel do diário', se: { semFlag: 'n_torre_t_falsa' }, fx: [{ flag: 'n_torre_t_falsa' }], teste: { per: 'enganacao', cd: 15 }, ok: 'rendida', falha: 'recusa' },
        { t: 'Dizer que o Império de Ferro caiu e que não há mais a quem obedecer', se: [{ imp: 'ferro', v: 'morto' }, { semFlag: 'n_torre_t_caiu' }], fx: [{ flag: 'n_torre_t_caiu' }], teste: { per: 'persuasao', cd: 12 }, ok: 'rendida', falha: 'recusa' },
        { t: 'Assumir o comando da guarnição', ir: 'comando' },
        { t: 'Deixá-los de sentido e ir embora', ir: 'deixar' }
      ]
    },
    olhos: {
      txt: [
        'Um por um, os olhos congelados são postos de volta nas órbitas, sem saber se é o olho certo no rosto certo. Os soldados piscam. Gelo cai dos cílios.',
        'E então eles olham. Para a estrada do sul, vazia até onde a vista alcança. Para os trenós que nunca chegaram. Para os próprios corpos.',
        '— Ninguém vem — diz o sargento Ossen. Não é uma pergunta.'
      ],
      fx: [{ flag: 'n_torre_viram' }],
      op: [
        { t: 'Dizer a eles que ninguém nunca vai vir', teste: { per: 'persuasao', cd: 11 }, ok: 'rendida', falha: 'recusa' },
        { t: 'Pensar em outra forma de render a guarda', ir: 'meio' }
      ]
    },
    recusa: {
      txt: '— Sem ordem, sem rendição — diz o sargento. A fileira bate as lanças no chão uma vez, todos juntos. O som ecoa na neve.',
      op: [
        { t: 'Pensar em outra forma', ir: 'meio' },
        { t: 'Bater a lança no chão junto com eles', ir: 'meio' }
      ]
    },
    rendida: {
      txt: [
        'O sargento Ossen fica parado por muito tempo. Depois ergue a mão até a testa, numa continência lenta, e grita a ordem que ninguém ali ouvia havia onze anos: — Guarda rendida!',
        'As lanças caem na neve. Os soldados se sentam onde estão, devagar, como homens cansados no fim de um turno. O gelo racha. Em pouco tempo, são só corpos sentados no pátio de uma torre, e a neve começa a cobri-los, como deveria ter coberto desde o começo.',
        'Na sala da guarda, a pena cai da mão do sargento. Ao lado do diário, uma arca de soldo nunca recolhido: onze anos de pagamento de vinte homens, e uma luneta de latão que ninguém mais vai usar.'
      ],
      fx: [{ flag: 'n_torre_rendida' }, { item: 'n_luneta_vigia' }, { ouro: 250 }, { xp: 600 }, { missao: 'n_torre', fim: 'concluida' }],
      op: [
        { t: 'Cobrir os soldados com neve', fim: true },
        { t: 'Levar o diário de guarda', fim: true }
      ]
    },
    comando: {
      txt: [
        '{lider} dá um passo à frente e diz, com a voz mais firme que tem, que a partir de agora quem comanda a Torre de Vigia do Norte é {lider.ele}.',
        'O sargento Ossen hesita. Depois bate continência. A fileira inteira bate junto. — Ordens, comandante?',
        'Eles vão obedecer. Para sempre, talvez. Vão guardar a estrada do norte em nome de {lider}, pedir senha a quem passar e escrever no diário cada coisa que os corvos virem. Isso não é rendição. É só trocar de dono.'
      ],
      fx: [{ flag: 'n_torre_comandada' }, { trevas: 1, em: 'lider' }, { item: 'n_luneta_vigia' }, { ouro: 250 }, { xp: 500 }, { missao: 'n_torre', fim: 'concluida' }],
      op: [
        { t: 'Dar a primeira ordem: vigiar a estrada', fim: true },
        { t: 'Sair sem olhar para a fileira', fim: true }
      ]
    },
    deixar: {
      txt: 'Quando {voces} atravessa{m} o portão, a fileira continua de pé, de lanças erguidas. Na sala da guarda, a pena volta a se mexer. Mais tarde, quem ler o diário vai encontrar: "A visita partiu. Vai voltar."',
      fx: [{ flag: 'n_torre_deixada' }, { xp: 300 }, { missao: 'n_torre', fim: 'concluida' }],
      op: [
        { t: 'Atravessar o portão', fim: true },
        { t: 'Bater continência para a fileira', fim: true }
      ]
    }
  }
});

/* =====================================================================
   O COMENSAL DA NEVE (n_comensal) — caçada a monstro, Último Fogo e Torre de Vigia
   ===================================================================== */
C.cena('n_comensal_lenhadores', {
  t: 'Lenhadores Congelados',
  nos: {
    ini: {
      txt: [
        'Na casa comprida do Conselho, quatro lenhadores estão deitados perto da lareira apagada, encolhidos como quem abraça a si mesmo. A pele é azul. Os corações, diz o curandeiro da aldeia, viraram pedra de gelo dentro do peito. Não foi frio de inverno: foi frio arrancado de dentro.',
        'A anciã Hulda Brasa fala baixo. — Seis em vinte dias. Todos de famílias do Conselho. Os rastros são de muitos pés diferentes: botas, pés descalços, sapatos de mascate. Andam como um só. Trezentas peças e um casaco bom para quem acabar com isso.'
      ],
      extra: [
        { se: { flag: 'n_frio_viu_comensal' }, txt: 'Na noite do Poste do Frio, alguma coisa de muitos rostos parou na borda da luz. Hulda escuta a descrição e fica muito quieta, com as mãos no colo.' },
        { se: { aspecto: 'inverno', v: 'destruido' }, txt: 'Os corpos estão moles, apesar de tudo. O inverno não segura mais o gelo como antes. Mas a coisa que mata lenhadores não precisou do Frio Paciente para existir.' }
      ],
      op: [
        { t: 'Perguntar por que só famílias do Conselho', teste: { per: 'intuicao', cd: 13 }, ok: 'hulda_sabe', falha: 'hulda_cala' },
        { t: 'Aceitar a caçada', fx: [{ missao: 'n_comensal', etapa: 0 }, { missao: 'n_comensal', etapa: 1 }], ir: 'aceito' },
        { t: 'Recusar', fim: true }
      ]
    },
    hulda_sabe: {
      txt: [
        'Hulda não responde com palavras. Responde com os olhos, que vão até a janela, na direção do Poste do Frio. Depois diz, quase sem voz: — As famílias do Conselho são as que tiram as pedras. As que amarram as cordas.',
        '— Na Lei da Lenha não tem nada dizendo o que fazer quando os dados voltam.'
      ],
      fx: [{ flag: 'n_comensal_suspeita' }],
      op: [{ t: 'Aceitar a caçada', fx: [{ missao: 'n_comensal', etapa: 0 }, { missao: 'n_comensal', etapa: 1 }], ir: 'aceito' }, { t: 'Recusar a caçada', fim: true }]
    },
    hulda_cala: {
      txt: '— Porque eles saem para cortar lenha — diz Hulda. — Quem sai, morre. — É verdade, mas não é a verdade.',
      op: [{ t: 'Aceitar a caçada', fx: [{ missao: 'n_comensal', etapa: 0 }, { missao: 'n_comensal', etapa: 1 }], ir: 'aceito' }, { t: 'Recusar a caçada', fim: true }]
    },
    aceito: {
      txt: 'O último lenhador foi achado ontem, na trilha da floresta, perto do Campo dos Dados. Os rastros ainda devem estar lá, se a neve não cobriu.',
      op: [
        { t: 'Ir até o Campo dos Dados', fim: true },
        { t: 'Cobrir os lenhadores antes de sair', fim: true }
      ]
    }
  }
});

C.cena('n_comensal_rastro', {
  t: 'O Campo dos Dados',
  nos: {
    ini: {
      txt: [
        'A trilha dos lenhadores leva à floresta de pinheiros pretos. Perto da borda, um descampado com uma dúzia de postes iguais ao Poste do Frio da aldeia, só que mais velhos, com cordas podres. É o Campo dos Dados: onde a aldeia amarrava viajantes antes de o Poste novo ser fincado.',
        'As cordas não foram cortadas. Foram desamarradas. Por dentro.'
      ],
      op: [
        { t: 'Seguir os rastros pela floresta', teste: { per: 'sobrevivencia', cd: 14 }, ok: 'cachoeira', falha: 'lobos' },
        { t: 'Examinar os postes e as cordas', teste: { per: 'investigacao', cd: 13 }, ok: 'postes', falha: 'lobos' }
      ]
    },
    postes: {
      txt: [
        'Cada poste tem marcas a faca: uma para cada viajante amarrado ali. Há postes com dez marcas, quinze. Os nós desfeitos têm fiapos de roupa presos: lã de pastor, seda de mercador, burel de freira.',
        'Os dados ao frio não ficaram onde foram deixados. Levantaram, como tudo que morre mal acaba levantando por aqui. E, sozinhos no gelo, fizeram o que gente com frio faz: se abraçaram.'
      ],
      fx: [{ flag: 'n_comensal_entende' }],
      op: [
        { t: 'Seguir os rastros', ir: 'cachoeira' },
        { t: 'Contar as marcas do poste mais velho', ir: 'cachoeira' }
      ]
    },
    lobos: {
      txt: 'A neve começa a cair, e os rastros somem. No lugar deles aparecem outros, maiores, de quatro patas.',
      op: [{ t: 'Lutar', luta: { inim: [['lobo_atroz', 3], ['lobo_inverno', 1]], ok: 'lobos_fim' } }, { t: 'Acender tochas e fazer os lobos recuarem', teste: { per: 'sobrevivencia', cd: 14 }, ok: 'lobos_fim', falha: 'lobos_fim', falhaFx: [{ dano: '2d6', t: 'perf', em: 'ator' }] }]
    },
    lobos_fim: {
      txt: 'Depois da luta, na neve revirada, os rastros de muitos pés reaparecem, fundos e frescos, passando bem perto de onde os lobos estavam. Os lobos fugiam deles.',
      op: [
        { t: 'Seguir os rastros', ir: 'cachoeira' },
        { t: 'Respirar e limpar o sangue da lâmina', ir: 'cachoeira' }
      ]
    },
    cachoeira: {
      txt: 'Os rastros seguem para o norte, sempre juntos, até a estrada da Torre de Vigia. Lá, descem para o barranco onde uma cachoeira congelou inteira, há muitos invernos, numa cortina de gelo azul.',
      fx: [{ missao: 'n_comensal', etapa: 2 }],
      op: [
        { t: 'Descer ao barranco', fim: true },
        { t: 'Voltar com mais tochas', fim: true }
      ]
    }
  }
});

C.cena('n_comensal_ninho', {
  t: 'Embaixo da Cachoeira',
  nos: {
    ini: {
      txt: [
        'Atrás da cortina de gelo da cachoeira, há uma gruta azul. No chão, um círculo de pedras em volta de um buraco vazio, como uma fogueira que nunca foi acesa. Em volta dela, sentados, os lenhadores que sumiram, congelados, com as mãos estendidas para o nada.',
        'No fundo da gruta, encolhido, o Comensal dorme. É um monte de gente abraçada, fundida pelo gelo: braços em volta de ombros, testas encostadas em nucas, uma dúzia de rostos virados para fora, todos de olhos fechados. As bocas se mexem no sono. Algumas dizem nomes.'
      ],
      extra: [
        { se: { flag: 'n_frio_caleb_dado' }, txt: 'Um dos rostos, perto do alto, tem bochechas que já foram vermelhas. A boca dele diz, devagar: — Maia.' },
        { se: { flag: 'n_frio_oswin_dado' }, txt: 'Um dos rostos tem ombros de ferreiro e o queixo erguido. A boca dele diz: — Ilsa.' },
        { se: { flag: 'n_frio_berenice_dado' }, txt: 'Um dos rostos é de uma velha de olhos calmos. A boca dela reza, mesmo dormindo.' },
        { se: { flag: 'n_frio_gorm_dado' }, txt: 'Um dos rostos é novo, ainda com a barba de Gorm Lenhador. Ele é o único que parece com medo.' },
        { se: { aspecto: 'inverno', v: 'destruido' }, txt: 'O gelo da gruta pinga. O Comensal também: está derretendo devagar, e onde derrete aparecem costas, mãos, nucas, separadas de novo.' }
      ],
      op: [
        { t: 'Atacar enquanto ele dorme', luta: { inim: [['n_comensal', 1], ['espectro', 1]], ok: 'morto', titulo: 'O Comensal da Neve' } },
        { t: 'Chamar pelo nome um dos rostos', se: { ou: [{ flag: 'n_frio_caleb_dado' }, { flag: 'n_frio_oswin_dado' }, { flag: 'n_frio_berenice_dado' }, { flag: 'n_frio_gorm_dado' }] }, teste: { per: 'persuasao', cd: 12 }, ok: 'acalma', falha: 'acorda' },
        { t: 'Rezar pelos que foram dados ao frio', teste: { per: 'religiao', cd: 15 }, ok: 'acalma', falha: 'acorda' },
        { t: 'Deixar que o derretimento termine o serviço', se: { aspecto: 'inverno', v: 'destruido' }, ir: 'degelo' },
        { t: 'Recuar e esperar a coisa em Último Fogo', fx: [{ missao: 'n_comensal', etapa: 3 }], ir: 'recua' }
      ]
    },
    acorda: {
      txt: 'Os olhos se abrem, todos ao mesmo tempo. As bocas gritam juntas, e o grito é feito de frio: corta a pele por dentro. O Comensal se levanta, alto como dois homens, e vem.',
      op: [{ t: 'Lutar', luta: { inim: [['n_comensal', 1], ['espectro', 1]], ok: 'morto', fuga: 'fugiu', titulo: 'O Comensal da Neve' } }, { t: 'Erguer as tochas e recuar devagar', teste: { per: 'sobrevivencia', cd: 15 }, ok: 'acalma', falha: 'acorda', falhaFx: [{ dano: '2d6', t: 'frio', em: 'ator' }] }]
    },
    acalma: {
      txt: [
        'Os rostos param de dizer nomes. Abrem os olhos devagar, e não há raiva neles. Só frio. Muito frio.',
        '— Frio — dizem as bocas, quase juntas. — Queremos o fogo. Só um pouco de fogo. Disseram que não cabia a gente. Disseram que não era para a gente.'
      ],
      op: [
        { t: 'Acender uma fogueira para eles, ali mesmo', teste: { per: 'sobrevivencia', cd: 14 }, ok: 'fogueira', falha: 'sem_lenha' },
        { t: '[Fogo Alquímico] Acender uma fogueira com o fogo alquímico', se: { item: 'fogo_alquimico' }, fx: [{ tira: 'fogo_alquimico' }], ir: 'fogueira' },
        { t: 'Levá-los até a Brasa-Mãe, que aceitou repartir o calor', se: { flag: 'n_brasa_renegociada' }, ir: 'ao_fogo' },
        { t: 'Aproveitar a calma e atacar', fx: [{ trevas: 1, em: 'lider' }], luta: { inim: [['n_comensal', 1]], ok: 'morto', titulo: 'O Comensal da Neve' } }
      ]
    },
    sem_lenha: {
      txt: 'A lenha dentro da gruta está congelada há décadas. A fagulha não pega. As bocas param de esperar e começam a tremer.',
      op: [
        { t: '[Fogo Alquímico] Usar o fogo alquímico', se: { item: 'fogo_alquimico' }, fx: [{ tira: 'fogo_alquimico' }], ir: 'fogueira' },
        { t: 'Lutar antes que o frio volte a mandar', luta: { inim: [['n_comensal', 1], ['espectro', 1]], ok: 'morto', titulo: 'O Comensal da Neve' } },
        { t: 'Esquentar as mãos dos rostos com as próprias mãos', fx: [{ dano: '2d6', t: 'frio', em: 'escolher' }, { rep: 'povo', v: 1 }], ir: 'fogueira' }
      ]
    },
    fogueira: {
      txt: [
        'O fogo pega, pequeno. O Comensal se arrasta até ele e se encolhe em volta, como gente se encolhe em volta de fogo. O gelo das juntas derrete. Os abraços se soltam. Um por um, os rostos se separam e viram corpos de novo, cada um no seu tamanho, deitados em círculo com os pés para o fogo.',
        'Quando a fogueira apaga, ninguém se mexe mais. Parecem dormir. Dos casacos que ficaram para trás, de todas as cores e todos os lugares, dá para fazer um manto inteiro.'
      ],
      fx: [{ flag: 'n_comensal_aquecido' }, { item: 'n_manto_dados' }, { rep: 'povo', v: 1 }, { missao: 'n_comensal', etapa: 3 }],
      op: [
        { t: 'Fechar os olhos dos que ficaram abertos', ir: 'pagamento' },
        { t: 'Recolher os casacos', ir: 'pagamento' }
      ]
    },
    ao_fogo: {
      txt: [
        'O Comensal segue {voces} pela neve até Último Fogo, devagar, como um rebanho cansado. A aldeia inteira sai das casas e não diz nada. As famílias do Conselho recuam até as portas.',
        'Na beira da grande fogueira, as chamas se abrem como braços. O Comensal entra nelas sem queimar. Por um instante, dá para ver cada rosto, um por um, quente pela primeira vez. Depois são só brasas, e a fogueira de Último Fogo arde mais alta do que nunca.',
        'Hulda Brasa chora. Ninguém na aldeia sabia que ela ainda sabia.'
      ],
      fx: [{ flag: 'n_comensal_acolhido' }, { rep: 'povo', v: 2 }, { missao: 'n_comensal', etapa: 3 }],
      op: [
        { t: 'Ficar ao lado de Hulda', ir: 'pagamento' },
        { t: 'Olhar as brasas até o fim', ir: 'pagamento' }
      ]
    },
    degelo: {
      txt: 'Ninguém faz nada. Lá fora, o sol bate na cortina da cachoeira e a gruta pinga mais rápido. O Comensal acorda, tenta se levantar e se desmancha no meio do movimento: braços que soltam ombros, costas que se descolam. Em uma tarde, é só uma pilha de gente morta, separada, no chão molhado de uma gruta. Ninguém precisou acender nada.',
      fx: [{ flag: 'n_comensal_derretido' }, { missao: 'n_comensal', etapa: 3 }],
      op: [
        { t: 'Separar os corpos com cuidado', ir: 'pagamento' },
        { t: 'Sair da gruta', ir: 'pagamento' }
      ]
    },
    morto: {
      txt: [
        'O Comensal cai e se parte como gelo de rio na primavera, em blocos, com estalos que ecoam na gruta. Cada bloco tem um pedaço de alguém: uma mão com anel, um rosto de olhos abertos, uma fita presa num botão.',
        'Dos casacos que ficaram, de todas as cores e todos os lugares, dá para fazer um manto inteiro.'
      ],
      fx: [{ flag: 'n_comensal_morto' }, { item: 'n_manto_dados' }, { missao: 'n_comensal', etapa: 3 }],
      op: [
        { t: 'Recolher os casacos', ir: 'pagamento' },
        { t: 'Juntar os pedaços num só lugar', ir: 'pagamento' }
      ]
    },
    fugiu: {
      txt: 'O Comensal não persegue {voces}. Sai da gruta pela outra ponta e segue para o sul, na direção da única luz que existe no Ermo: a fogueira de Último Fogo.',
      fx: [{ missao: 'n_comensal', etapa: 3 }],
      op: [
        { t: 'Correr para Último Fogo antes dele', fim: true },
        { t: 'Seguir a coisa de longe', fim: true }
      ]
    },
    recua: {
      txt: 'O Comensal vai acordar ao anoitecer. Vai para onde sempre vai: para o fogo que não deixaram que tocasse.',
      op: [
        { t: 'Voltar a Último Fogo', fim: true },
        { t: 'Avisar Hulda antes do anoitecer', fim: true }
      ]
    },
    pagamento: {
      txt: 'Em Último Fogo, Hulda Brasa paga as trezentas peças de uma arca de ferro do Conselho, moeda por moeda, e não pergunta como foi. Ela já sabe como foi. Sempre soube.',
      fx: [{ ouro: 300 }, { xp: 500 }, { missao: 'n_comensal', fim: 'concluida' }],
      op: [
        { t: 'Pegar o ouro', fim: true },
        { t: 'Dizer a Hulda o nome de um dos rostos', fim: true }
      ]
    }
  }
});

C.cena('n_comensal_aldeia', {
  t: 'A Noite em que os Dados Voltaram',
  nos: {
    ini: {
      txt: [
        'Ao anoitecer, as pegadas de muitos pés chegam a Último Fogo. O Comensal sai da floresta alto como dois homens, com uma dúzia de rostos virados para a fogueira. Não ataca ninguém na estrada. Vai direto para as casas das famílias do Conselho, uma por uma, e abraça cada porta.',
        'As famílias gritam lá dentro. O resto da aldeia assiste das janelas e não sai.'
      ],
      op: [
        { t: 'Enfrentar o Comensal na praça do fogo', luta: { inim: [['n_comensal', 1], ['espectro', 1]], ok: 'salva', titulo: 'O Comensal da Neve' } },
        { t: 'Deixar que ele cobre o que é dele', ir: 'cobra' }
      ]
    },
    salva: {
      txt: 'O Comensal cai na beira da fogueira, a um passo das chamas. O gelo dele derrete com o calor, e por um instante os rostos parecem aliviados. Depois, nada. Hulda Brasa paga as trezentas peças na mesma noite, sem dizer uma palavra.',
      fx: [{ flag: 'n_comensal_morto' }, { item: 'n_manto_dados' }, { ouro: 300 }, { xp: 500 }, { missao: 'n_comensal', fim: 'concluida' }],
      op: [
        { t: 'Pegar o ouro', fim: true },
        { t: 'Recolher os casacos que sobraram', fim: true }
      ]
    },
    cobra: {
      txt: [
        '{Voces} fica{m} na porta da estalagem, de braços cruzados. O Comensal entra nas casas do Conselho, uma por uma. Os gritos param depressa: o frio de dentro não demora.',
        'No fim da noite, a coisa vai até a grande fogueira e a abraça inteira. As chamas sobem, o gelo chia, e quando o vapor assenta, não há mais Comensal: só cinza molhada e uma dúzia de botões de casaco espalhados na pedra. A fogueira continua acesa.',
        'Metade do Conselho da Brasa está morta. Ninguém vai ler a Lei da Lenha neste inverno. Ninguém paga {voces} também.'
      ],
      fx: [{ flag: 'n_comensal_aldeia' }, { trevas: 2, em: 'todos' }, { xp: 400 }, { missao: 'n_comensal', fim: 'concluida' }],
      op: [
        { t: 'Ir embora de Último Fogo', fim: true },
        { t: 'Ficar para ajudar a enterrar os mortos', fim: true }
      ]
    }
  }
});

/* =====================================================================
   A BRASA-MÃE (n_brasa) — pacto com algo antigo, Último Fogo
   ===================================================================== */
C.cena('n_brasa_vigia', {
  t: 'A Noite da Vigia',
  nos: {
    ini: {
      txt: [
        'A família da Velha Sigrun está de cama, com febre. Esta é a noite deles de vigiar o fogo, e a Lei de Último Fogo não aceita fogo sem vigia. A anciã Hulda pede aos viajantes que fiquem no lugar.',
        '— Vigiar é simples — diz Hulda. — Não deixar apagar. E não responder, se ela falar.',
        'Ela não explica quem é ela.'
      ],
      op: [
        { t: 'Aceitar a vigia', fx: [{ missao: 'n_brasa', etapa: 0 }], ir: 'noite' },
        { t: 'Recusar', fim: true }
      ]
    },
    noite: {
      txt: [
        'De perto, a fogueira de Último Fogo é maior do que parece de longe. As toras não queimam: ficam vermelhas e inteiras, como se o fogo não precisasse delas. O calor é bom. Bom demais, como um colo.',
        'Pouco antes da meia-noite, o fogo fala. Fala com a voz de alguém que {ator} amou, alguém que já não existe. — Estou com frio — diz. — Me dá um pouco do seu calor. Só uma lembrança. Como eles me dão.'
      ],
      op: [
        { t: 'Responder', fx: [{ missao: 'n_brasa', etapa: 1 }], cena: 'n_brasa_voz' },
        { t: 'Não responder, como Hulda mandou', ir: 'silencio' }
      ]
    },
    silencio: {
      txt: 'O fogo baixa. Baixa mais. As toras escurecem. Em volta da praça, as janelas das casas começam a embaçar de gelo por dentro. Se o fogo apagar, a aldeia inteira morre antes do amanhecer. A voz espera, paciente, sem pressa nenhuma.',
      op: [{ t: 'Responder', fx: [{ missao: 'n_brasa', etapa: 1 }], cena: 'n_brasa_voz' }, { t: 'Jogar lenha no fogo, em vez de responder', fx: [{ missao: 'n_brasa', etapa: 1 }], cena: 'n_brasa_voz' }]
    }
  }
});

C.cena('n_brasa_voz', {
  t: 'A Que Aquece',
  nos: {
    ini: {
      txt: [
        '— Eu era antes — diz o fogo, agora com uma voz só dele, velha, de mulher. — Antes desta gente, antes dos avós dela, antes de os mortos aprenderem a voltar. Quando o frio era só frio. Esta gente me encontrou há novecentos invernos, perdida na neve, e fez comigo um trato: calor por calor. Eu os aqueço por fora. Eles me dão o calor de dentro.',
        '— Uma lembrança quente por família, a cada lua. A primeira vez que o filho riu. A mão da mãe na testa. O cheiro de pão. Eles me dão, e eu os mantenho vivos.',
        '— Mas o frio cresceu. Preciso de mais. Quero tudo de uma vez: a lembrança mais quente de cada um deles. Ou apago.'
      ],
      extra: [{ se: { aspecto: 'inverno', v: 'destruido' }, txt: '— Destruíram o Frio Paciente, eu sei — diz o fogo. — Mas o frio daqui é mais velho do que ele. E a minha fome também.' }],
      op: [
        { t: 'Ouvir até o fim', ir: 'meio' },
        { t: 'Perguntar se ela tem fome de verdade', ir: 'meio' }
      ]
    },
    meio: {
      txt: 'As chamas se inclinam na direção de {voces}, como uma cabeça que escuta.',
      op: [
        { t: 'Perguntar o que acontece com quem dá', se: { semFlag: 'n_brasa_t_preco' }, fx: [{ flag: 'n_brasa_t_preco' }], ir: 'preco' },
        { t: 'Perguntar o que ela é', se: { semFlag: 'n_brasa_t_quem' }, fx: [{ flag: 'n_brasa_t_quem' }], teste: { per: 'arcanismo', cd: 15 }, ok: 'quem', falha: 'quem_falha' },
        { t: 'Pedir três dias para trazer uma resposta', fx: [{ missao: 'n_brasa', etapa: 2 }], ir: 'prazo' },
        { t: 'Ir embora sem responder, por ora', fim: true }
      ]
    },
    preco: {
      txt: [
        '— Esquecem — diz o fogo, simples. — O que me dão, não têm mais. Há novecentos invernos eles me dão o que têm de mais quente, e cada geração nasce de gente que lembra menos.',
        '— Por isso são assim. Por isso conseguem amarrar um viajante no Poste e voltar para jantar. Não é maldade. É falta. Eu fiquei com tudo.'
      ],
      op: [
        { t: 'Ficar em silêncio', ir: 'meio' },
        { t: 'Dizer que ela é cruel', ir: 'meio' }
      ]
    },
    quem: {
      txt: 'Não é espírito de fogo comum, nem morto inquieto, nem deus de templo nenhum. É uma coisa velha demais para ter história, que sobreviveu a tudo como sobrevive uma brasa embaixo da cinza. Coisas assim têm nome, e nome é a única coisa que as obriga. Alguém, em algum lugar, deve ter escrito o nome dela.',
      fx: [{ flag: 'n_brasa_sabe_nome' }],
      op: [
        { t: 'Guardar a ideia do nome', ir: 'meio' },
        { t: 'Perguntar o nome dela', ir: 'meio' }
      ]
    },
    quem_falha: {
      txt: 'O fogo ri. É um riso quente e cansado. — Eu sou o que esquenta. Isso basta.',
      op: [
        { t: 'Não insistir', ir: 'meio' },
        { t: 'Rir de volta', ir: 'meio' }
      ]
    },
    prazo: {
      txt: '— Três dias — concorda o fogo, e volta a arder alto. As janelas da aldeia desembaçam. Ninguém em Último Fogo acordou. Ninguém nunca acorda.',
      op: [
        { t: 'Ir dormir', fim: true },
        { t: 'Ficar acordado até o amanhecer, olhando o fogo', fim: true }
      ]
    }
  }
});

C.cena('n_brasa_aldeia', {
  t: 'O Que Já Foi Pago',
  nos: {
    ini: {
      txt: 'Durante o dia, Último Fogo trabalha em silêncio: cortar gelo, tirar leite das cabras magras, consertar telhado. Ninguém conversa enquanto trabalha. Ninguém conversa muito em hora nenhuma.',
      op: [
        { t: 'Andar pela aldeia', ir: 'meio' },
        { t: 'Ajudar a consertar um telhado', ir: 'meio' }
      ]
    },
    meio: {
      txt: 'Faltam dias para a resposta ao fogo.',
      op: [
        { t: 'Perguntar aos moradores do que eles se lembram', se: { semFlag: 'n_brasa_t_povo' }, fx: [{ flag: 'n_brasa_t_povo' }], ir: 'povo' },
        { t: 'Visitar a Velha Sigrun, que se recusa a dar sua lembrança', se: { semFlag: 'n_brasa_t_sigrun' }, fx: [{ flag: 'n_brasa_t_sigrun' }], ir: 'sigrun' },
        { t: 'Confrontar Hulda sobre o pacto', se: { semFlag: 'n_brasa_t_hulda' }, fx: [{ flag: 'n_brasa_t_hulda' }], ir: 'hulda' },
        { t: 'Procurar o nome antigo do fogo nas casas mais velhas', se: [{ semFlag: 'n_brasa_nome' }, { semFlag: 'n_brasa_t_nome' }], fx: [{ flag: 'n_brasa_t_nome' }], teste: { per: 'historia', cd: 16 }, ok: 'nome', falha: 'sem_nome' },
        { t: 'Voltar ao fogo com uma resposta', fx: [{ missao: 'n_brasa', etapa: 3 }], cena: 'n_brasa_pacto' },
        { t: 'Descansar n’A Brasa que Resta (5 po)', descanso: 'longo', custo: 5 }
      ]
    },
    povo: {
      txt: [
        'Um pastor de cabras não lembra o rosto do pai. Diz isso sem tristeza nenhuma, como quem diz que não sabe o nome de um rio. Uma mulher grávida não sabe dizer como é ser abraçada. Um homem de trinta anos lembra o dia do próprio casamento como uma lista: frio, carne de cabra, a lei lida em voz alta.',
        'Ninguém ali sente falta do que não lembra. É isso que dá mais medo.'
      ],
      op: [
        { t: 'Agradecer e seguir', ir: 'meio' },
        { t: 'Contar ao pastor como era o rosto de um pai', ir: 'meio' }
      ]
    },
    sigrun: {
      txt: [
        'A Velha Sigrun, de febre, recebe {voces} sentada na cama, com uma tigela de sopa que ela mesma mandou esquentar para os viajantes. Ela é a única pessoa em Último Fogo que dá sopa a quem chega.',
        '— A risada da minha filha — diz, quando perguntam. — Ela morreu pequena, faz quarenta anos. Quando foi minha vez de vigiar, eu dei outras coisas: o rosto do meu pai, o dia da colheita boa, a minha primeira neve. Isso eu não dei. Guardei.',
        '— Acho que é por isso que eu ainda dou sopa. O fogo vai querer essa. É a mais quente que sobrou aqui. — Ela fica um tempo calada. — Se for para a aldeia viver, eu dou. Mas aí ninguém aqui vai lembrar como é rir.'
      ],
      fx: [{ flag: 'n_brasa_sigrun' }],
      op: [
        { t: 'Tomar a sopa', ir: 'meio' },
        { t: 'Pedir que ela conte como era a risada', ir: 'meio' }
      ]
    },
    hulda: {
      txt: [
        'Hulda não nega nada. — Eu dei o rosto do meu filho quando chegou a minha lua — diz. — Ele está vivo, mora três casas adiante. Eu sei que ele é meu filho porque está escrito no couro do Conselho. Quando passo por ele, não sinto nada.',
        '— A pergunta é se vale a pena. Estamos vivos. Novecentos invernos. Nenhuma outra aldeia do norte pode dizer isso.'
      ],
      op: [
        { t: 'Deixar Hulda em paz', ir: 'meio' },
        { t: 'Perguntar o nome do filho dela', ir: 'meio' }
      ]
    },
    nome: {
      txt: 'Debaixo da pedra da lareira da casa mais velha da aldeia, onde ninguém acende fogo, há uma inscrição numa língua que ninguém mais fala, ao lado de um desenho de chamas com rosto. Uma palavra só: ALDRA.',
      fx: [{ flag: 'n_brasa_nome' }],
      op: [
        { t: 'Repetir o nome baixinho', ir: 'meio' },
        { t: 'Copiar a inscrição', ir: 'meio' }
      ]
    },
    sem_nome: {
      txt: 'As casas velhas guardam lã, ossos de cabra e couro da Lei. Se o nome do fogo foi escrito em algum lugar, não foi aqui. Talvez em algum lugar onde alguém de fora tenha tido tempo de pensar.',
      op: [
        { t: 'Desistir de procurar', ir: 'meio' },
        { t: 'Perguntar a Sigrun se ela lembra de algum nome', ir: 'meio' }
      ]
    }
  }
});

C.cena('n_brasa_pacto', {
  t: 'Calor por Calor',
  nos: {
    ini: {
      txt: [
        'Na noite da resposta, a aldeia inteira está na praça, a distância, enrolada em lã. Hulda está na frente. A Velha Sigrun veio carregada numa cadeira. O fogo arde baixo, esperando.',
        '— Então? — diz a voz velha de dentro das chamas.'
      ],
      op: [
        { t: 'Chamar o fogo pelo nome e pedir outro preço', se: [{ ou: [{ item: 'n_pagina_aldra' }, { flag: 'n_brasa_nome' }] }, { semFlag: 'n_brasa_t_zanga' }], mostrar: 'Coisas antigas só aceitam outro preço de quem sabe o nome delas.', teste: { per: 'persuasao', cd: 14 }, ok: 'renegocia', falha: 'zanga' },
        { t: 'Dar a própria lembrança mais quente', ir: 'heroi' },
        { t: 'Aceitar a lembrança de Sigrun, como ela oferece', se: { flag: 'n_brasa_sigrun' }, ir: 'sigrun' },
        { t: 'Aceitar o novo preço em nome da aldeia', ir: 'aceita' },
        { t: 'Apagar a Brasa-Mãe e libertar a aldeia do pacto', ir: 'apagar' }
      ]
    },
    zanga: {
      txt: 'O nome sai errado da boca de {ator}, ou no tom errado. O fogo sobe de uma vez, alto como as casas, e o calor queima o rosto de todo mundo na praça. — Não me chame do que você não entende — diz a voz.',
      fx: [{ flag: 'n_brasa_t_zanga' }, { dano: '3d6', t: 'fogo', em: 'todos' }],
      op: [
        { t: 'Pedir desculpas ao fogo', ir: 'ini' },
        { t: 'Respirar e pensar em outra resposta', ir: 'ini' }
      ]
    },
    renegocia: {
      txt: [
        '— Aldra — diz {ator}. O fogo para. Não baixa nem sobe: para, como gente para quando ouve o próprio nome depois de muito tempo.',
        '{ator} propõe outro trato. Não lembranças: trabalho. A aldeia vai buscar lenha longe, com as mãos, todo dia, e vai cantar e contar histórias em volta do fogo toda noite, para que o calor de dentro seja repartido em vez de arrancado. É menos calor, e é calor que volta.',
        'O fogo pensa por muito tempo. — Faz novecentos invernos que ninguém conversa comigo — diz por fim. — Eles só me pagam. — As chamas se abaixam até a altura de uma pessoa sentada. — Aceito.'
      ],
      fx: [{ flag: 'n_brasa_renegociada' }, { item: 'n_carvao_aldra' }, { rep: 'povo', v: 2 }],
      op: [
        { t: 'Agradecer a Aldra', ir: 'renegocia_fim' },
        { t: 'Chamar a aldeia para perto do fogo', ir: 'renegocia_fim' }
      ]
    },
    renegocia_fim: {
      txt: [
        'Na primeira noite do trato novo, ninguém em Último Fogo sabe que história contar. Hulda tenta. Gagueja. A Velha Sigrun, da cadeira, conta a risada da filha, em voz alta, para todo mundo. É a primeira vez em quarenta anos.',
        'Algumas pessoas na praça choram sem saber por quê. Vai levar gerações. Mas lembrança, quando não é arrancada, cresce de novo.',
        'Da fogueira, rola uma brasa pequena até os pés de {ator}. Não queima a mão. É um presente.'
      ],
      fx: [{ xp: 800 }, { missao: 'n_brasa', fim: 'concluida' }],
      op: [
        { t: 'Guardar a brasa', fim: true },
        { t: 'Contar uma história também, antes de ir', fim: true }
      ]
    },
    heroi: {
      txt: [
        '{ator} chega perto do fogo e escolhe. Não precisa dizer qual lembrança: o fogo sabe. Por um instante, ela está ali inteira, quente, nítida como nunca. Depois não está mais. Fica um lugar vazio, do tamanho exato dela, onde antes havia alguma coisa.',
        '— Isso basta para uma geração — diz o fogo, satisfeito. — Lembrança de fora é forte. Ninguém aqui precisa pagar nada até as crianças de hoje ficarem velhas.',
        'A Velha Sigrun, da cadeira, pega a mão de {ator} e não solta.'
      ],
      fx: [{ dom: 'n_brasa_dentro', em: 'escolher' }, { log: '{ator} deu à Brasa-Mãe a sua lembrança mais quente e não sabe mais qual era.' }, { flag: 'n_brasa_heroi' }, { rep: 'povo', v: 2 }, { xp: 700 }, { missao: 'n_brasa', fim: 'concluida' }],
      op: [
        { t: 'Ficar com Sigrun um pouco', fim: true },
        { t: 'Tentar lembrar o que foi dado', fim: true }
      ]
    },
    sigrun: {
      txt: [
        'A Velha Sigrun é levada na cadeira até a beira do fogo. Ela fecha os olhos e sorri uma última vez daquele jeito. Depois abre os olhos, e o sorriso é educado, igual ao de todo mundo em Último Fogo.',
        '— Isso basta para uma geração — diz o fogo.',
        'Na manhã seguinte, Sigrun não esquenta sopa para os viajantes. Não por maldade. Só não lembra por que faria isso.'
      ],
      fx: [{ flag: 'n_brasa_sigrun_deu' }, { trevas: 1, em: 'lider' }, { xp: 600 }, { missao: 'n_brasa', fim: 'concluida' }],
      op: [
        { t: 'Ir embora', fim: true },
        { t: 'Esquentar a sopa para os viajantes no lugar dela', fim: true }
      ]
    },
    aceita: {
      txt: [
        'A aldeia faz fila. Um por um, os moradores de Último Fogo chegam perto do fogo e entregam a lembrança mais quente que ainda têm. Não demoram. Não choram. Hulda é a última e entrega alguma coisa que ninguém sabe o que era.',
        'O fogo sobe alto e fica assim. Vai durar um século. Último Fogo vai durar um século. E, daqui a um século, não vai haver ninguém ali que saiba o que é sentir falta de alguém.'
      ],
      fx: [{ flag: 'n_brasa_tudo' }, { trevas: 1, em: 'lider' }, { xp: 600 }, { missao: 'n_brasa', fim: 'concluida' }],
      op: [
        { t: 'Ir embora', fim: true },
        { t: 'Olhar para a fila até o último', fim: true }
      ]
    },
    apagar: {
      txt: [
        '— Apagar? — O fogo ri. — Eles morrem antes do amanhecer. Ou descem para o sul, sem casa, sem lei, sem nada, e morrem no caminho. Você está escolhendo isso por eles?',
        'Hulda dá um passo à frente, pálida. Ninguém da aldeia diz nada. Ninguém pediu para ser salvo.'
      ],
      op: [
        { t: 'Lutar contra a Brasa-Mãe', luta: { inim: [['n_aldra', 1]], ok: 'apagada', titulo: 'Aldra, a Que Aquece' } },
        { t: '[Clérigo] Rezar pela morte certa do fogo, como manda a Morte Una', se: { classe: 'clerigo' }, teste: { per: 'religiao', cd: 17 }, ok: 'apagada', falha: 'reza_falha' },
        { t: 'Desistir de apagar', ir: 'ini' }
      ]
    },
    reza_falha: {
      txt: 'A reza não alcança uma coisa tão velha. O fogo se levanta da fogueira inteira, com um rosto de mulher velha no meio das chamas.',
      op: [{ t: 'Lutar', luta: { inim: [['n_aldra', 1]], ok: 'apagada', titulo: 'Aldra, a Que Aquece' } }, { t: 'Recuar até a neve, onde o fogo não alcança', teste: { per: 'atletismo', cd: 15 }, ok: 'ini', falha: 'reza_falha', falhaFx: [{ dano: '3d6', t: 'fogo', em: 'ator' }] }]
    },
    apagada: {
      txt: [
        'A Brasa-Mãe se apaga como se apaga uma vela velha: primeiro a chama, depois a brasa, depois o calor, por último o cheiro. Na praça de Último Fogo, pela primeira vez em novecentos invernos, está escuro.',
        'O frio entra nas casas em minutos. Ao amanhecer, Hulda Brasa reúne a aldeia e manda arrumar as trouxas. Descem para o sul em fila, com as crianças no colo, a lei enrolada no couro, as cabras atrás.',
        'Ninguém agradece. Mas, na estrada, uma mulher que nunca tinha chorado começa a chorar e não sabe por quê: alguma coisa, muito pequena, está voltando. Na cinza fria da fogueira, sobra um carvão que ainda está morno.'
      ],
      fx: [{ flag: 'n_brasa_apagada' }, { item: 'n_carvao_aldra' }, { rep: 'povo', v: -1 }, { xp: 800 }, { missao: 'n_brasa', fim: 'concluida' }],
      op: [
        { t: 'Guardar o carvão morno', fim: true },
        { t: 'Seguir a fila da aldeia até a estrada', fim: true }
      ]
    }
  }
});
