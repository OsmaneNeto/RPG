'use strict';
C.arquivo('historia');

/* Crônicas de Vaelmor: trama principal, parte 5.
   Ato III: o Limiar se abre, a Cratera, a Torre do Último Sino, Corvin, o Sem-Nome e os finais. */

const H5_ILVANE = { semFlag: 'h_ilvane_fora' };
const H5_TOCAR = [{ aspecto: 'esquecimento', v: 'poupado' }, { missao: 'h_limiar', fim: 'concluida' }, { final: 'h_final_renascer' }];
const H5_QUEBRAR = [{ aspecto: 'esquecimento', v: 'destruido' }, { missao: 'h_limiar', fim: 'concluida' }, { final: 'h_final_remendado' }];
const H5_ADAGA = [{ aspecto: 'esquecimento', v: 'poupado' }, { missao: 'h_limiar', fim: 'concluida' }, { final: 'h_final_morte_una' }];
const H5_TRONO = [{ aspecto: 'esquecimento', v: 'acolhido', em: 'escolher' }, { missao: 'h_limiar', fim: 'concluida' }, { final: 'h_final_trono' }];

/* =====================================================================
   O LIMIAR SE ABRE
   ===================================================================== */
C.gatilho({ id: 'h_g_limiar', se: [{ flag: 'ato2' }, { semFlag: 'ato3' }, { ou: [{ nivel: 8 }, { sino: 6 }] }], cena: 'h_limiar_abre', uma: true });

C.cena('h_limiar_abre', {
  t: 'A Névoa sem Cor',
  nos: {
    ini: {
      txt: [
        'Naquela noite, em toda Vaelmor, os sinos tocam sozinhos. Uma batida só, ao mesmo tempo, em todas as torres de todas as cidades: nas capelas de Brumafunda, nas forjas de Ferrumgard, nos templos de vidro de Sahrim. Depois, silêncio.',
        'No centro do mundo, entre a Ponte Partida e a Estalagem do Meio-Caminho, a névoa sem cor se abre como uma cortina. Do alto de qualquer colina dá para ver: uma luz cinzenta, redonda, onde antes não havia nada.',
        'Um corvo pousa diante de vocês. É magro, sozinho, com uma pena branca na asa. Traz um bilhete na perna.'
      ],
      fx: [{ descobre: 'cratera' }, { descobre: 'torre_sino' }, { flag: 'limiar_aberto' }, { flag: 'ato3' }, { missao: 'h_sino_roubado', fim: 'concluida' }, { missao: 'h_limiar', etapa: 0 }, { log: 'O Limiar se abriu no centro do mundo, entre a Ponte Partida e a Estalagem do Meio-Caminho.' }],
      op: [
        { t: 'Ler o bilhete', ir: 'bilhete' },
        { t: 'Espantar o corvo sem ler', ir: 'espanta' }
      ]
    },
    espanta: {
      txt: ['O corvo não vai embora. Pula de um galho a outro, esperando, com uma paciência que não é de pássaro. Alguém acaba pegando o bilhete.'],
      op: [
        { t: 'Ler o bilhete', ir: 'bilhete' },
        { t: 'Ler o bilhete em voz alta, para todos', ir: 'bilhete' }
      ]
    },
    bilhete: {
      txt: [
        '"O Sino está inteiro. O badalo está no lugar. Falta pouco, e eu queria que vocês estivessem aqui.',
        'Não para me impedir. Para ver. Ninguém deveria assistir ao fim do mundo sozinho, e vocês são o mais perto de família que eu tive em oito anos.',
        'Guardei lugar para vocês. Venham inteiros. C."'
      ],
      extra: [
        { se: { aliado: 'teodric' }, txt: 'Teodric lê por cima do ombro de alguém e amassa a ponta do papel. "Ele avisa", diz. "Igual à Lei. Eu odeio que ele avise."' },
        { se: { aliado: 'mara' }, txt: 'Mara segura o bilhete com as duas mãos e reconhece a letra. "Ele escrevia assim nos recados do farol", diz. "Para a filha."' },
        { se: { item: 'perola_lira' }, txt: 'Na bolsa de {lider}, a pérola de Lira está quente.' }
      ],
      op: [
        { t: 'Guardar o bilhete e preparar a viagem', fim: true },
        { t: 'Responder no verso e mandar o corvo de volta', fim: true },
        { t: 'Queimar o bilhete', fim: true }
      ]
    }
  }
});

C.acao('abadia_ilvane', { t: 'Contar a Ilvane que o Limiar se abriu', cena: 'h_ilvane_limiar', se: [{ flag: 'ato3' }, H5_ILVANE, { semFlag: 'h_ilvane_limiar' }], ico: 'fala' });

C.cena('h_ilvane_limiar', {
  t: 'A Última Conversa na Abadia',
  nos: {
    ini: {
      txt: [
        'Ilvane já sabe. Viu a luz cinzenta do alto do campanário. Está sentada na cozinha com as contas de osso nas mãos, contando sem rezar.',
        '"Eu passei a vida rezando para que a Morte voltasse a ser uma", diz. "E agora tem um sino lá no centro do mundo que talvez faça isso, ou talvez acabe com tudo, e o homem que vai tocar comia sopa nesta mesa." Ela olha para vocês. "Eu quero ir."'
      ],
      op: [
        { t: 'Aceitar que Ilvane venha junto', ir: 'vem' },
        { t: 'Pedir que ela fique e cuide da abadia', ir: 'fica' }
      ]
    },
    vem: {
      txt: ['Ilvane se levanta, amarra o hábito e pega uma sacola de remédios que já estava pronta atrás da porta. "Nádia, a casa é sua", diz. A noviça chora e não discute.', 'Na estrada, Ilvane anda ao lado de vocês como quem anda para a própria festa de casamento ou para a própria forca. Ainda não sabe qual.'],
      fx: [{ flag: 'h_ilvane_limiar' }, { aliado: 'ilvane' }, { flag: 'h_ilvane_veio' }],
      op: [
        { t: 'Partir com ela', fim: true },
        { t: 'Perguntar se ela tem medo', ir: 'medo' }
      ]
    },
    medo: {
      txt: ['"Tenho", diz Ilvane. "De não reconhecer ele quando chegar lá em cima. E de reconhecer."'],
      op: [
        { t: 'Partir', fim: true },
        { t: 'Segurar a mão dela por um instante', fim: true }
      ]
    },
    fica: {
      txt: ['Ilvane assente, devagar. Depois tira as contas de osso do pescoço e as põe na mão de {lider}. "Então levem isto", diz. "Rezei com elas a vida inteira. Que alguém reze lá em cima por mim."'],
      fx: [{ flag: 'h_ilvane_limiar' }, { item: 'h_contas_ilvane' }],
      op: [
        { t: 'Prometer voltar', fim: true },
        { t: 'Prometer rezar por ela', fim: true }
      ]
    }
  }
});

C.acao('porto_ossos', { t: 'Chamar a Capitã Mara para o fim', cena: 'h_mara_limiar', se: [{ flag: 'ato3' }, { flag: 'h_mara_barco' }, { semFlag: 'h_mara_aliada' }], ico: 'fala' });

C.cena('h_mara_limiar', {
  t: 'A Viúva Salgada Fica no Cais',
  nos: {
    ini: {
      txt: ['Mara escuta de braços cruzados no convés. Na proa da Viúva Salgada há agora uma lanterna acesa dia e noite, mesmo contra a ordem do Coral.', '"Vinte e oito peças", diz ela. "Eu devo isso a ele há oito anos. Se ele vai tocar o fim do mundo, eu quero estar lá para pagar."'],
      op: [
        { t: 'Aceitar Mara no grupo', fx: [{ aliado: 'mara' }, { flag: 'h_mara_aliada' }], fim: true },
        { t: 'Dizer que as crianças das ilhas precisam mais dela', fim: true }
      ]
    }
  }
});

/* =====================================================================
   A CRATERA DO PRIMEIRO CORTE
   ===================================================================== */
C.chegada('cratera', { cena: 'h_cratera', se: { flag: 'ato3' }, uma: true });

C.cena('h_cratera', {
  t: 'A Cratera do Primeiro Corte',
  nos: {
    ini: {
      txt: [
        'A borda da Cratera do Primeiro Corte é perfeita, como se alguém tivesse tirado a terra com uma colher do tamanho do mundo. Nada cresce. As pedras da beirada estão úmidas de uma seiva escura que escorre devagar, como sangue de uma ferida que não fecha.',
        'Lá no fundo, no centro, sobe a Torre do Último Sino: ossos sobre ossos, até as nuvens. E em volta dela, espalhados pela planície cinzenta, pontos de luz. Fogueiras. Centenas.',
        'No primeiro passo para baixo, as cores começam a sumir. Do casaco de {lider}, das folhas, do céu. No segundo passo, alguém esquece por um instante o nome de quem está ao lado.'
      ],
      fx: [{ missao: 'h_limiar', etapa: 0 }],
      op: [
        { t: 'Descer a borda, firme', teste: { sv: 'sab', cd: 15, quem: 'todos' }, falhaFx: [{ dano: '2d8', t: 'psi' }], ok: 'descida', falha: 'descida_mal' },
        { t: 'Descer dizendo em voz alta os nomes uns dos outros, sem parar', teste: { sv: 'int', cd: 14, quem: 'todos' }, falhaFx: [{ dano: '2d6', t: 'psi' }], ok: 'descida', falha: 'descida_mal' }
      ]
    },
    descida_mal: {
      txt: ['Na metade da descida, alguém para e olha em volta sem saber onde está, nem quem são aquelas pessoas que chamam por um nome estranho. Leva um tempo longo para voltar. Quando volta, falta alguma coisa: uma lembrança pequena, um rosto, um cheiro.'],
      fx: [{ dom: 'marca_limiar', em: 'aleatorio' }],
      op: [
        { t: 'Seguir descendo, de mãos dadas', ir: 'descida' },
        { t: 'Parar e repetir os nomes até ter certeza', ir: 'descida' }
      ]
    },
    descida: {
      txt: [
        'No fundo da cratera, as fogueiras são acampamentos de peregrinos. Centenas de homens e mulheres de túnica cinzenta, sentados em silêncio em volta do fogo, de olhos abertos e vazios. Já não cantam. Esqueceram a canção. Esqueceram por que vieram. Alguns esqueceram de comer, e estão magros como galhos.',
        'Entre as fogueiras anda um sineiro com um sino de latão, tocando de vez em quando. A cada batida, uma fila de peregrinos se levanta e caminha, mansa, para a base da torre. Lá, encostam nos ossos. E viram parte da parede.'
      ],
      extra: [{ se: { flag: 'h_ev_peregrinos_viu' }, txt: 'Vocês reconhecem a velha da estrada, sentada numa fogueira, com o mesmo saco nas mãos.' }],
      op: [
        { t: 'Acordar os peregrinos', teste: { per: 'persuasao', cd: 16, quem: 'melhor' }, ok: 'acordam', falha: 'nao_acordam' },
        { t: 'Matar o sineiro que conduz as filas', luta: { inim: [['sineiro', 2], ['sepulcral', 2]], ok: 'guia_morto', fuga: 'recuo', titulo: 'O condutor das filas' } },
        { t: 'Passar pelos peregrinos sem parar', ir: 'campo' }
      ]
    },
    acordam: {
      txt: [
        'Vocês andam de fogueira em fogueira, segurando rostos, dizendo nomes, perguntando de filhos e de casas. É lento. Mas em alguns olhos a coisa volta: um piscar, uma lágrima, uma pergunta. "Onde eu estou?"',
        'Os que acordam ajudam a acordar os outros. Quando o sineiro percebe, já são dezenas subindo a borda da cratera, para fora, de volta para o mundo. Ele toca o sino com raiva, e os mortos do campo se levantam.'
      ],
      fx: [{ rep: 'povo', v: 2 }, { flag: 'h_peregrinos_salvos' }, { xp: 500 }],
      op: [
        { t: 'Cobrir a fuga dos peregrinos', luta: { inim: [['sineiro', 1], ['sepulcral', 3]], ok: 'campo_ok', fuga: 'recuo', titulo: 'A fuga dos peregrinos' } },
        { t: 'Ir direto para a torre e deixar que eles se virem', ir: 'campo' }
      ]
    },
    nao_acordam: {
      txt: ['Os peregrinos olham para vocês como vacas olham para quem passa na estrada. Um deles sorri. "Já vai tocar", diz. "Já vai parar de doer." E volta a olhar o fogo.'],
      op: [
        { t: 'Matar o sineiro que conduz as filas', luta: { inim: [['sineiro', 2], ['sepulcral', 2]], ok: 'guia_morto', fuga: 'recuo', titulo: 'O condutor das filas' } },
        { t: 'Seguir para a torre', ir: 'campo' }
      ]
    },
    guia_morto: {
      txt: ['O sineiro cai, e o sino de latão rola entre as fogueiras sem tocar. As filas param no meio do caminho. Os peregrinos ficam de pé, parados, sem saber para onde ir agora que ninguém manda. Alguns sentam de novo. Outros, devagar, começam a subir a borda.'],
      fx: [{ rep: 'povo', v: 1 }, { xp: 300 }],
      op: [
        { t: 'Seguir para a torre', ir: 'campo' },
        { t: 'Apontar a borda aos peregrinos e gritar que subam', ir: 'campo' }
      ]
    },
    campo: {
      txt: [
        'Entre as fogueiras e a torre, o chão é coberto de armas, armaduras e ossos de todos os séculos. São os que tentaram subir antes. Quando vocês pisam no campo, eles se levantam: soldados de juramento velho, de armadura apodrecida, e uma coisa mais alta, feita de sombra e frio, que um dia foi um rei.',
        'Eles não falam. Só barram o caminho, como barraram todos os outros.'
      ],
      op: [
        { t: 'Abrir caminho até a torre', luta: { inim: [['sepulcral', 3], ['aparicao', 1]], ok: 'campo_ok', fuga: 'recuo', titulo: 'Os que tentaram antes' } },
        { t: 'Lutar em círculo, costas com costas', luta: { inim: [['sepulcral', 3], ['aparicao', 1]], ok: 'campo_ok', fuga: 'recuo', titulo: 'Os que tentaram antes' } }
      ]
    },
    campo_ok: {
      txt: [
        'O caminho até a torre está aberto. A base é uma porta de ossos de mãos, entrelaçados como um cesto, e as mãos se mexem devagar, abrindo e fechando. Nos ossos das paredes há nomes riscados: de gente, de cidades, de coisas que ninguém lembra mais.',
        'Lá no alto, muito longe, uma luz pequena. E um som de corvos.'
      ],
      extra: [
        { se: { item: 'perola_lira' }, txt: 'A pérola de Lira, na bolsa, está tão quente que dá para sentir através do couro.' },
        { se: { semFlag: 'h_molde_quebrado' }, txt: 'Na luz do alto, algo brilha como bronze novo: o remendo que a Ordem fundiu em Qal-Vitra fechou a rachadura do Sino.' }
      ],
      fx: [{ missao: 'h_limiar', etapa: 1 }],
      op: [
        { t: 'Montar acampamento ao pé da torre', descanso: 'longo' },
        { t: 'Ir até a porta de ossos', fim: true },
        { t: 'Olhar para trás, para os peregrinos', fim: true }
      ]
    },
    recuo: {
      txt: ['Vocês recuam até a borda da cratera, feridos. Lá embaixo, as filas de peregrinos continuam andando para a torre. O caminho vai estar lá quando voltarem.'],
      op: [
        { t: 'Descansar e tentar de novo depois', fim: true },
        { t: 'Contar os feridos', fim: true }
      ]
    }
  }
});

/* =====================================================================
   A TORRE DO ÚLTIMO SINO
   ===================================================================== */
C.acao('torre_sino', { t: 'Subir a Torre do Último Sino', cena: 'h_torre', se: [{ flag: 'ato3' }, { semFlag: 'h_torre_topo' }], ico: 'porta' });

C.cena('h_torre', {
  t: 'A Torre do Último Sino',
  nos: {
    ini: {
      txt: ['A porta de mãos de osso se abre para vocês, devagar, como se reconhecesse alguém. Lá dentro, uma escada em caracol sobe pelo meio da torre, feita de vértebras do tamanho de pratos. O ar é frio e cheira a bronze.'],
      op: [
        { t: 'Subir desde a base', ir: 'a1' },
        { t: 'Retomar a subida do Andar de Vidro', se: { flag: 'h_torre_a1' }, ir: 'a2' },
        { t: 'Retomar a subida da Escada dos que Tentaram', se: { flag: 'h_torre_a2' }, ir: 'a3' },
        { t: 'Retomar a subida do Coro', se: { flag: 'h_torre_a3' }, ir: 'a4' },
        { t: 'Descansar um pouco antes de subir', descanso: 'curto' }
      ]
    },
    a1: {
      txt: [
        'O primeiro andar é uma sala redonda cujas paredes são espelhos: lâminas de vidro preso entre ossos, do chão ao teto. Em cada uma, vocês. Mas não exatamente vocês. Os reflexos têm os rostos de quem vocês seriam se tivessem feito as outras escolhas: mais cruéis, mais covardes, mais felizes.',
        'Um deles sorri com a boca de {lider}. E dá um passo para fora do vidro.'
      ],
      op: [
        { t: 'Lutar contra os reflexos', luta: { inim: [['reflexo', 3]], ok: 'a1_ok', titulo: 'O Andar dos Nomes' } },
        { t: 'Dizer em voz alta quem cada um de vocês é de verdade', teste: { sv: 'sab', cd: 16, quem: 'todos' }, falhaFx: [{ dano: '3d8', t: 'psi' }], ok: 'a1_poucos', falha: 'a1_muitos' }
      ]
    },
    a1_poucos: {
      txt: ['A maioria dos reflexos racha e cai em pedaços quando ouve os nomes verdadeiros. Dois não racham. Esses dois são os mais parecidos com vocês.'],
      op: [
        { t: 'Lutar contra os dois', luta: { inim: [['reflexo', 2]], ok: 'a1_ok', titulo: 'O Andar dos Nomes' } },
        { t: 'Encarar o próprio reflexo e lutar', luta: { inim: [['reflexo', 2]], ok: 'a1_ok', titulo: 'O Andar dos Nomes' } }
      ]
    },
    a1_muitos: {
      txt: ['Os nomes saem tortos da boca. Os reflexos riem, e mais deles saem do vidro, com as vozes de vocês, repetindo os nomes do jeito errado.'],
      op: [
        { t: 'Lutar', luta: { inim: [['reflexo', 4]], ok: 'a1_ok', titulo: 'O Andar dos Nomes' } },
        { t: 'Quebrar os espelhos enquanto luta', luta: { inim: [['reflexo', 4]], ok: 'a1_ok', titulo: 'O Andar dos Nomes' } }
      ]
    },
    a1_ok: {
      txt: ['O chão está coberto de cacos. Em cada um, um pedaço de rosto. Vocês evitam olhar para baixo enquanto sobem.'],
      fx: [{ flag: 'h_torre_a1' }],
      op: [
        { t: 'Subir', ir: 'a2' },
        { t: 'Recolher um caco com o próprio rosto e levar', ir: 'a2' }
      ]
    },
    a2: {
      txt: ['O segundo andar é todo de vidro: chão, teto, colunas. Lá embaixo, através do piso, dá para ver a cratera inteira, minúscula. No centro da sala, duas estátuas de vidro grosso, do tamanho de um ogro, com punhos como bigornas. Viram a cabeça ao mesmo tempo.'],
      op: [
        { t: 'Lutar contra as sentinelas', luta: { inim: [['sentinela_vidro', 2]], ok: 'a2_ok', titulo: 'O Andar de Vidro' } },
        { t: 'Achar a nota que faz o vidro vibrar e rachar', teste: { per: 'arcanismo', cd: 16, quem: 'melhor' }, ok: 'a2_nota', falha: 'a2_luta' },
        { t: '[Bardo] Cantar a nota que racha o vidro', se: { classe: 'bardo' }, teste: { per: 'atuacao', cd: 14 }, ok: 'a2_nota', falha: 'a2_luta' }
      ]
    },
    a2_nota: {
      txt: ['{ator} acha o som: uma nota alta e fina, a mesma de um copo molhado quando alguém passa o dedo na borda. Uma das sentinelas treme inteira, racha do peito à cabeça e desaba numa chuva de cacos. A outra continua de pé, e agora está com raiva.'],
      op: [
        { t: 'Lutar contra a que sobrou', luta: { inim: [['sentinela_vidro', 1]], ok: 'a2_ok', titulo: 'O Andar de Vidro' } },
        { t: 'Tentar a nota de novo enquanto os outros seguram', luta: { inim: [['sentinela_vidro', 1]], ok: 'a2_ok', titulo: 'O Andar de Vidro' } }
      ]
    },
    a2_luta: {
      txt: ['A nota sai errada. O vidro do chão vibra debaixo dos pés de vocês e abre uma rachadura comprida. As sentinelas avançam.'],
      fx: [{ dano: '2d6', t: 'trov', em: 'todos' }],
      op: [
        { t: 'Lutar', luta: { inim: [['sentinela_vidro', 2]], ok: 'a2_ok', titulo: 'O Andar de Vidro' } },
        { t: 'Lutar longe da rachadura', luta: { inim: [['sentinela_vidro', 2]], ok: 'a2_ok', titulo: 'O Andar de Vidro' } }
      ]
    },
    a2_ok: {
      txt: ['As sentinelas são pó brilhante no chão de vidro. Lá embaixo, a cratera parece ainda menor. Lá em cima, o som dos corvos está mais perto.'],
      fx: [{ flag: 'h_torre_a2' }],
      op: [
        { t: 'Subir', ir: 'a3' },
        { t: 'Tomar fôlego e subir', ir: 'a3' }
      ]
    },
    a3: {
      txt: [
        'A escada seguinte é longa e estreita, e não está vazia. Nos degraus, sentados, encostados, deitados, estão os que tentaram subir antes: guerreiros de armaduras de séculos diferentes, magos de mantos podres, um rei com coroa de ferro torta. Todos mortos. Todos acordados.',
        'Eles se levantam quando vocês passam, e erguem as armas sem raiva. Fazem isso há muito tempo. Talvez nem lembrem por quê.'
      ],
      op: [
        { t: 'Lutar escada acima', luta: { inim: [['aparicao', 2], ['sepulcral', 2]], ok: 'a3_ok', titulo: 'A Escada dos que Tentaram' } },
        { t: '[Conhece o rito da morte inteira] Dizer os dez nomes para eles', se: { flag: 'h_viu_morte_inteira' }, teste: { per: 'religiao', cd: 16 }, ok: 'a3_nomes', falha: 'a3_falha' },
        { t: 'Correr escada acima, passando por eles', teste: { per: 'atletismo', cd: 16, quem: 'grupo' }, ok: 'a3_corrida', falha: 'a3_falha' }
      ]
    },
    a3_nomes: {
      txt: ['Os dez nomes ecoam pela escada. Um por um, os mortos param, baixam as armas, e se sentam de novo nos degraus, quietos de verdade, como Ilvane disse que se fica quando a Morte vem inteira. Quase todos. A coisa alta de sombra que um dia foi um rei não para. Ela nunca teve nome para ser chamada.'],
      fx: [{ rep: 'igreja', v: 1 }],
      op: [
        { t: 'Enfrentar o rei de sombra', luta: { inim: [['aparicao', 1]], ok: 'a3_ok', titulo: 'O rei sem nome' } },
        { t: 'Enfrentá-lo dizendo os nomes de novo', luta: { inim: [['aparicao', 1]], ok: 'a3_ok', titulo: 'O rei sem nome' } }
      ]
    },
    a3_corrida: {
      txt: ['Vocês correm, empurrando, escorregando, com mãos mortas agarrando as capas. Algumas lâminas acertam. Mas vocês chegam ao patamar seguinte antes que a escada inteira se levante.'],
      fx: [{ dano: '3d6', t: 'cort', em: 'todos' }],
      op: [
        { t: 'Fechar a grade do patamar atrás de vocês', ir: 'a3_ok' },
        { t: 'Olhar para baixo e ver os mortos sentando de novo', ir: 'a3_ok' }
      ]
    },
    a3_falha: {
      txt: ['Não funciona. A escada inteira se levanta de uma vez, num estalar de ossos e metal.'],
      op: [
        { t: 'Lutar', luta: { inim: [['aparicao', 2], ['sepulcral', 3]], ok: 'a3_ok', titulo: 'A Escada dos que Tentaram' } },
        { t: 'Lutar recuando degrau por degrau', luta: { inim: [['aparicao', 2], ['sepulcral', 3]], ok: 'a3_ok', titulo: 'A Escada dos que Tentaram' } }
      ]
    },
    a3_ok: {
      txt: ['O silêncio volta à escada. Lá em cima, agora bem perto, vozes cantando uma canção sem letra.'],
      fx: [{ flag: 'h_torre_a3' }],
      op: [
        { t: 'Subir', ir: 'a4' },
        { t: 'Subir devagar, escutando a canção', ir: 'a4' }
      ]
    },
    a4: {
      txt: [
        'O último andar antes do topo é uma capela redonda, sem teto, aberta para o céu cinzento. Em volta, sentados em bancos de osso, os últimos fiéis da Ordem do Último Sino: sineiros de túnica rasgada, com sinos de latão nas mãos, e um mago velho de manto bordado, de olhos fechados. Cantam.',
        'Quando veem vocês, param. O mais velho dos sineiros se levanta. "Ele disse que vocês viriam", diz. "Disse para deixar vocês passarem, se quisessem passar em paz. E para não deixar, se não quisessem."'
      ],
      extra: [{ se: { flag: 'h_corvin_hesitou' }, txt: '"Ele disse também que vocês quase o fizeram parar, na abadia", continua o sineiro. "Ninguém nunca tinha feito isso."' }],
      op: [
        { t: 'Pedir passagem em paz e convencê-los a ir embora', teste: { per: 'persuasao', cd: 16, quem: 'melhor' }, ok: 'a4_paz', falha: 'a4_luta' },
        { t: 'Atacar o coro', luta: { inim: [['sineiro', 3], ['mago_inimigo', 1]], ok: 'a4_ok', titulo: 'O Coro do Último Sino' } }
      ]
    },
    a4_paz: {
      txt: ['Vocês falam do mundo que eles vão deixar para trás: os nomes, as casas, os filhos que talvez ainda estejam vivos lá fora. Metade do coro abaixa os sinos e sai pela escada, chorando. O mago velho abre os olhos. "Covardes", diz, e ergue as mãos acesas. Dois sineiros ficam com ele.'],
      fx: [{ rep: 'sino', v: -1 }],
      op: [
        { t: 'Lutar contra os que ficaram', luta: { inim: [['sineiro', 2], ['mago_inimigo', 1]], ok: 'a4_ok', titulo: 'O Coro do Último Sino' } },
        { t: 'Dar a eles uma última chance de ir', luta: { inim: [['sineiro', 2], ['mago_inimigo', 1]], ok: 'a4_ok', titulo: 'O Coro do Último Sino' } }
      ]
    },
    a4_luta: {
      txt: ['"Então não", diz o sineiro velho. E o coro inteiro toca ao mesmo tempo.'],
      fx: [{ dano: '2d6', t: 'trov', em: 'todos' }],
      op: [
        { t: 'Lutar', luta: { inim: [['sineiro', 3], ['mago_inimigo', 1]], ok: 'a4_ok', titulo: 'O Coro do Último Sino' } },
        { t: 'Ir primeiro no mago', luta: { inim: [['sineiro', 3], ['mago_inimigo', 1]], ok: 'a4_ok', titulo: 'O Coro do Último Sino' } }
      ]
    },
    a4_ok: {
      txt: ['A capela sem teto está quieta. Acima dela, uma última escada curta, de costelas, sobe para o topo da torre. De lá vem o som dos corvos e uma luz cinzenta. E uma voz de menina, cantando baixinho.'],
      fx: [{ flag: 'h_torre_a4' }],
      op: [
        { t: 'Descansar antes do topo', descanso: 'curto' },
        { t: 'Subir ao topo', fx: [{ flag: 'h_torre_topo' }, { missao: 'h_limiar', etapa: 2 }], cena: 'h_corvin_final' },
        { t: 'Conferir as armas e subir', fx: [{ flag: 'h_torre_topo' }, { missao: 'h_limiar', etapa: 2 }], cena: 'h_corvin_final' }
      ]
    }
  }
});

/* =====================================================================
   CORVIN NO ALTO DA TORRE
   ===================================================================== */
C.cena('h_corvin_final', {
  t: 'O Sineiro-Mor',
  nos: {
    ini: {
      txt: [
        'O topo da Torre do Último Sino é uma plataforma redonda de ossos, aberta para um céu sem cor. No centro, pendurado num arco de vértebras gigantes, o Último Sino: maior que uma casa, fundido com o bronze de todos os sinos de todas as cidades que morreram. Os nomes delas cobrem o metal, por dentro e por fora. E lá dentro, preso no lugar, o badalo de ferro-morto que vocês tiraram de uma réplica numa noite de Brumafunda.',
        'Corvin está sentado na beira da plataforma, de pernas para fora, com os corvos em volta. Tem um cajado com um sino na ponta. Parece mais velho. Parece em paz.',
        '"Vieram", diz, e sorri. "Inteiros. Que bom." Da boca do Sino, lá dentro, uma voz de menina canta baixinho uma canção de ninar.'
      ],
      extra: [
        { se: { aliado: 'teodric' }, txt: 'Teodric dá um passo à frente. "Corvin Malachar. Você está preso pela Lei." Corvin ri, com carinho. "Que Lei, Teodric?"' },
        { se: { aliado: 'mara' }, txt: 'Mara fica parada. Corvin a reconhece e o sorriso dele some. "Mara Cordasal", diz. "Vinte e oito peças." Ela não abaixa os olhos. "Vim pagar."' },
        { se: { aliado: 'ilvane' }, txt: 'Ilvane não diz nada. Só olha para ele, e Corvin é o primeiro a desviar os olhos.' },
        { se: { flag: 'h_ilvane_morta' }, txt: '"Ilvane", diz Corvin, de repente, como se respondesse a uma pergunta que ninguém fez. "Eu soube. Eu não queria. Eu disse sem sangue."' },
        { se: { flag: 'h_farol_aceso' }, txt: '"Vocês acenderam o farol da ilha", diz ele, olhando para o oeste. "Eu vi daqui. Uma luz no mar cinzento. Pensei que estava sonhando."' }
      ],
      op: [
        { t: '[Pérola de Lira] Mostrar a pérola a Corvin', se: { item: 'perola_lira' }, ir: 'perola' },
        { t: 'Escutar a voz que canta dentro do Sino', teste: { per: 'intuicao', cd: 16, quem: 'melhor' }, ok: 'voz', falha: 'voz_falha' },
        { t: 'Tentar convencê-lo a descer, sem provas', teste: { per: 'persuasao', cd: 20 }, ok: 'hesita', falha: 'luta' },
        { t: 'Desembainhar as armas', ir: 'luta' }
      ]
    },
    voz_falha: {
      txt: ['É uma voz de menina. Doce, cansada, um pouco rouca, como de quem chorou. Canta uma canção de ninar das Marés. Se não é Lira, {ator} não sabe dizer o que é.'],
      op: [
        { t: '[Pérola de Lira] Mostrar a pérola a Corvin', se: { item: 'perola_lira' }, ir: 'perola' },
        { t: 'Desembainhar as armas', ir: 'luta' },
        { t: 'Implorar uma última vez', teste: { per: 'persuasao', cd: 20 }, ok: 'hesita', falha: 'luta' }
      ]
    },
    voz: {
      txt: [
        '{ator} escuta, e escuta de verdade. A canção de ninar tem as palavras certas, mas na ordem errada, como alguém repetindo de ouvido o que ouviu outro cantar. E por baixo da voz de menina há outra coisa: um silêncio que engole as notas logo depois de cantadas. Quem escuta muito tempo esquece o começo da música.',
        'Não é Lira. É uma coisa que aprendeu a voz dela das lembranças de Corvin, noite após noite, durante oito anos. Uma coisa que não tem rosto, nem nome, e que quer que o Sino toque mais do que Corvin quer.'
      ],
      extra: [{ se: { flag: 'h_sabe_decimo' }, txt: 'O décimo pedaço. O que ninguém lembra. Ilvane tinha razão.' }],
      fx: [{ flag: 'h_desmascarou' }],
      op: [
        { t: 'Contar a Corvin o que a voz é', teste: { per: 'persuasao', cd: 17 }, ok: 'hesita', falha: 'luta' },
        { t: '[Pérola de Lira] Mostrar a pérola, para ele comparar as vozes', se: { item: 'perola_lira' }, ir: 'perola' },
        { t: 'Desembainhar as armas', ir: 'luta' }
      ]
    },
    hesita: {
      txt: [
        'Corvin para de sorrir. Olha para o Sino, depois para vocês, depois para as próprias mãos. "Se não é ela...", começa. E não termina.',
        'A voz dentro do Sino para de cantar. E então fala, com a voz de Lira, mas alta demais, grande demais, sem respirar: "Pai. Toca. Está frio aqui." Corvin aperta o cajado com as duas mãos. Os nós dos dedos ficam brancos. Ele tenta largar. A mão não abre.',
        '"Me desculpem", diz ele, com o rosto molhado. "Eu acho que não sou mais eu que seguro isso."'
      ],
      fx: [{ flag: 'h_corvin_tomado' }],
      op: [
        { t: 'Lutar contra o que segura Corvin', luta: { inim: [['corvin_inimigo', 1], ['sineiro', 1]], ok: 'vencido', derrota: 'derrota', titulo: 'Corvin, tomado' } },
        { t: 'Lutar chamando o nome dele', luta: { inim: [['corvin_inimigo', 1], ['sineiro', 1]], ok: 'vencido', derrota: 'derrota', titulo: 'Corvin, tomado' } }
      ]
    },
    perola: {
      txt: [
        'Vocês estendem a mão com a pérola. Corvin olha para ela e fica branco. Os corvos levantam voo todos ao mesmo tempo.',
        'A pérola fala, pequena, com um dente faltando, assustada e tentando não estar: "Pai, não fica bravo com eles. Acende o farol, que eu acho o caminho."',
        'Dentro do Sino, a outra voz de menina para no meio da canção. E as duas vozes ficam ali, uma ao lado da outra, no alto do mundo. Uma pede que ele toque. A outra pediu que ele não ficasse bravo.'
      ],
      extra: [
        { se: { flag: 'h_corvin_ouviu_perola' }, txt: '"Eu já ouvi", sussurra Corvin. "No moinho. Eu subi a escada para não ouvir de novo."' },
        { se: { flag: 'h_farol_aceso' }, txt: '"O farol", diz alguém. "A gente acendeu, Corvin. Como ela pediu. As crianças acharam o caminho. Elas deitaram na areia."' }
      ],
      op: [
        { t: 'Dizer a Corvin que essa é a voz da filha dele', teste: { per: 'persuasao', cd: 17 }, ok: 'redime', falha: 'quase' },
        { t: 'Ficar em silêncio e deixar que ele mesmo entenda', teste: { per: 'intuicao', cd: 17 }, ok: 'redime', falha: 'quase' },
        { t: '[O farol aceso ou a pérola já ouvida] Lembrá-lo do que Lira pediu e do que vocês fizeram', se: { ou: [{ flag: 'h_farol_aceso' }, { flag: 'h_corvin_ouviu_perola' }] }, teste: { per: 'persuasao', cd: 14 }, ok: 'redime', falha: 'quase' }
      ]
    },
    redime: {
      txt: [
        'Corvin cai de joelhos na plataforma de ossos. Não chora de imediato. Fica olhando a pérola, com a boca aberta, como um homem que acorda e descobre que dormiu oito anos.',
        '"Não fica bravo com eles", repete. "Ela disse para eu não ficar bravo com eles." E então chora, um choro feio, de criança, com o corpo inteiro. "E eu fiquei. Oito anos. Com todo mundo. Com o mundo."',
        'Ele se levanta, anda até o Sino e enfia o braço lá dentro, até o ombro. Puxa. O badalo de ferro-morto se solta do gancho com um gemido de metal. E o Sino grita, com uma voz que não é de menina nem de nada.'
      ],
      fx: [{ flag: 'h_corvin_redimido' }, { flag: 'h_corvin_resolvido' }, { xp: 1000 }],
      op: [
        { t: 'Ficar ao lado de Corvin', cena: 'h_sem_nome' },
        { t: 'Erguer as armas para o que está saindo do Sino', cena: 'h_sem_nome' }
      ]
    },
    quase: {
      txt: ['Corvin estende a mão para a pérola. Os dedos tremem a um palmo dela. Então a voz do Sino grita "Pai!", e ele recua como se tivesse levado um tapa. "Não", diz. "Não, ela está aqui, ela está me chamando, ela está com frio." Ele ergue o cajado, chorando. "Me desculpem."'],
      fx: [{ flag: 'h_corvin_tomado' }],
      op: [
        { t: 'Lutar, com o coração apertado', luta: { inim: [['corvin_inimigo', 1], ['sineiro', 1]], ok: 'vencido', derrota: 'derrota', titulo: 'O Sineiro-Mor' } },
        { t: 'Lutar segurando a pérola à vista dele', luta: { inim: [['corvin_inimigo', 1], ['sineiro', 1]], ok: 'vencido', derrota: 'derrota', titulo: 'O Sineiro-Mor' } }
      ]
    },
    luta: {
      txt: ['Corvin se levanta devagar, apoiado no cajado. "Eu esperava isso", diz. "De vocês, eu esperava isso." O sino da ponta do cajado começa a tocar sozinho. "Então venham. E venham inteiros."'],
      op: [
        { t: 'Lutar', luta: { inim: [['corvin_inimigo', 1], ['sineiro', 2]], ok: 'vencido', derrota: 'derrota', titulo: 'O Sineiro-Mor' } },
        { t: 'Lutar e tentar arrancar o badalo do Sino no meio da luta', luta: { inim: [['corvin_inimigo', 1], ['sineiro', 2]], ok: 'vencido', derrota: 'derrota', titulo: 'O Sineiro-Mor' } }
      ]
    },
    vencido: {
      txt: [
        'Corvin cai de costas na plataforma, com o cajado partido em dois e o sino da ponta rolando para a beira. Respira com dificuldade. Os corvos pousam em volta dele, quietos, sem bicar.',
        '"Vocês ganharam", diz, e quase ri. "Eu sempre soube que vocês eram melhores do que eu."'
      ],
      extra: [{ se: { flag: 'h_corvin_tomado' }, txt: 'A mão dele, finalmente, se abre sozinha. O que o segurava largou.' }],
      fx: [{ flag: 'h_corvin_resolvido' }],
      op: [
        { t: '[Pérola de Lira] Pôr a pérola na mão dele', se: { item: 'perola_lira' }, ir: 'tarde' },
        { t: 'Poupar Corvin', ir: 'poupado' },
        { t: 'Matar Corvin', ir: 'morto' }
      ]
    },
    tarde: {
      txt: ['Vocês fecham os dedos dele em volta da pérola. Corvin escuta a filha. Uma vez. Duas. Na terceira, ele sorri, e é um sorriso que vocês nunca viram nele: sem cansaço nenhum.', '"Não fica bravo com eles", repete, baixinho. "Tá bom, filha. Tá bom." Ele não se levanta. Mas, quando o Sino começa a gritar, Corvin vira a cabeça para ele com raiva pela primeira vez.'],
      fx: [{ flag: 'h_corvin_redimido_tarde' }, { xp: 500 }],
      op: [
        { t: 'Virar para o Sino', cena: 'h_sem_nome' },
        { t: 'Deixar a pérola com ele e virar para o Sino', fx: [{ tira: 'perola_lira' }, { flag: 'h_perola_com_corvin' }], cena: 'h_sem_nome' }
      ]
    },
    poupado: {
      txt: ['Vocês abaixam as armas. Corvin fecha os olhos. "Obrigado", diz. "Eu não teria poupado vocês. Acho." Ele se arrasta até a beira da plataforma e fica ali, sentado, de costas para o Sino, olhando o mundo lá embaixo como quem olha uma casa da qual vai se mudar.', 'Atrás de vocês, o Sino começa a gritar.'],
      fx: [{ flag: 'h_corvin_poupado' }],
      op: [
        { t: 'Virar para o Sino', cena: 'h_sem_nome' },
        { t: 'Dizer a Corvin que ele ainda pode olhar o mundo amanhã', cena: 'h_sem_nome' }
      ]
    },
    morto: {
      txt: ['{ator} dá o golpe. Corvin não se defende. Morre olhando para o céu cinzento, com um corvo pousado no peito. O corvo é magro, com uma pena branca na asa. Fica ali.', 'Atrás de vocês, o Sino começa a gritar.'],
      fx: [{ flag: 'h_corvin_morto' }, { trevas: 1, em: 'ator' }],
      op: [
        { t: 'Virar para o Sino', cena: 'h_sem_nome' },
        { t: 'Fechar os olhos de Corvin antes de virar', cena: 'h_sem_nome' }
      ]
    },
    derrota: {
      txt: [
        'Vocês caem na plataforma de ossos, um depois do outro, e não conseguem levantar. Corvin passa por cima de vocês com cuidado, sem pisar em ninguém. Para diante do Sino. Respira fundo.',
        '"Desculpem", diz. "Eu queria que vocês vissem." E puxa a corda.'
      ],
      op: [
        { t: 'Ouvir o Sino', fx: [{ missao: 'h_limiar', fim: 'falhou' }, { final: 'h_final_dobre' }], fim: true },
        { t: 'Fechar os olhos', fx: [{ missao: 'h_limiar', fim: 'falhou' }, { final: 'h_final_dobre' }], fim: true }
      ]
    }
  }
});

/* =====================================================================
   O SEM-NOME
   ===================================================================== */
C.cena('h_sem_nome', {
  t: 'O Sem-Nome',
  nos: {
    ini: {
      txt: [
        'Da boca do Último Sino sai uma coisa. Não sai como fumaça nem como bicho: sai como uma mancha que cresce, como o lugar de um quadro arrancado de uma parede. Tem a forma de alguém. Não tem rosto. Onde deveria haver um rosto, há só a sensação de ter esquecido um rosto.',
        'O céu perde o resto da cor. Os nomes gravados no Sino começam a sumir do bronze, um por um, como letras na chuva. {Voces} sente{m} as próprias lembranças escorrendo: o nome de uma rua, o gosto de uma fruta, o rosto de uma mãe.',
        'O Sem-Nome. O décimo pedaço da Morte. O que ninguém lembra, porque quem lembra deixa de lembrar. Ele queria o Sino tocado mais do que Corvin. Ele vai tocá-lo, ou vai apagar quem estiver no caminho.'
      ],
      extra: [
        { se: { flag: 'h_corvin_redimido' }, txt: 'Corvin fica ao lado de vocês, com o badalo de ferro-morto nas mãos e o sino de mão no cinto. "Ele usou a voz dela", diz, com uma raiva limpa, nova. "Oito anos."' },
        { se: { flag: 'h_corvin_redimido_tarde' }, txt: 'Atrás de vocês, Corvin, caído, toca o sino de mão uma vez, fraco, na direção do Sem-Nome. É pouco. É tudo o que ele tem.' },
        { se: { aliado: 'ilvane' }, txt: 'Ilvane começa a dizer os nomes. Guerra. Inverno. Traição. No décimo, a boca dela fica aberta, sem som. Ela não consegue lembrar.' },
        { se: { aliado: 'teodric' }, txt: 'Teodric ergue a espada e diz o próprio nome em voz alta, como um juramento. "Teodric Hale." E de novo. "Teodric Hale." Para não esquecer.' },
        { se: { aliado: 'mara' }, txt: 'Mara aperta no punho a caixinha de lata com as doze peças. "Lira", diz, baixo. "Lira. Lira." Para que pelo menos esse nome fique.' }
      ],
      fx: [{ missao: 'h_limiar', etapa: 3 }],
      op: [
        { t: '[Corvin ao lado] Lutar com Corvin contra o Sem-Nome', se: { flag: 'h_corvin_redimido' }, luta: { inim: [['asp_esquecimento', 1]], aliados: ['corvin'], ok: 'vitoria', derrota: 'esquecido', titulo: 'O Sem-Nome' } },
        { t: 'Lutar contra o Sem-Nome', luta: { inim: [['asp_esquecimento', 1]], ok: 'vitoria', derrota: 'esquecido', titulo: 'O Sem-Nome' } },
        { t: 'Gritar os próprios nomes e atacar', luta: { inim: [['asp_esquecimento', 1]], ok: 'vitoria', derrota: 'esquecido', titulo: 'O Sem-Nome' } }
      ]
    },
    esquecido: {
      txt: [
        'Vocês caem. E, caindo, esquecem por que caíram. Depois esquecem que estavam lutando. Depois os próprios nomes, um por um, como moedas que escorregam de um bolso furado.',
        'O Sem-Nome se abaixa sobre o Último Sino e o toca, não com o badalo, mas com a ausência da mão. O Sino não faz som nenhum. E o mundo começa a esquecer.'
      ],
      op: [
        { t: 'Esquecer', fx: [{ missao: 'h_limiar', fim: 'falhou' }, { final: 'h_final_esquecimento' }], fim: true },
        { t: 'Dizer o próprio nome uma última vez', fx: [{ missao: 'h_limiar', fim: 'falhou' }, { final: 'h_final_esquecimento' }], fim: true }
      ]
    },
    vitoria: {
      txt: [
        'O Sem-Nome encolhe. A mancha que crescia volta para dentro de si mesma até ficar do tamanho de uma pessoa, depois de uma criança, ajoelhada na plataforma de ossos, sem rosto. A cor volta ao céu, pálida. Os nomes voltam ao bronze do Sino, devagar, como se alguém os escrevesse de novo.',
        'A figura sem rosto ergue a cabeça para vocês. Não ataca mais. Espera. Ao lado dela, o Último Sino, inteiro, com o badalo de ferro-morto ao alcance da mão.',
        'O mundo inteiro está pendurado ali, no alto de uma torre de ossos, esperando o que vocês vão fazer.'
      ],
      extra: [
        { se: { nao: { pilaresCaidos: 1 } }, txt: 'Lá embaixo, os quatro Pilares ainda estão de pé. O mundo que existe é inteiro, e cruel, e funciona.' },
        { se: { pilaresCaidos: 1, nao: { pilaresCaidos: 3 } }, txt: 'Lá embaixo, o mundo range. Pilares caíram por causa de vocês, e as leis que eles seguravam estão fracas. O telhado ainda está de pé. Por pouco.' },
        { se: { pilaresCaidos: 3 }, txt: 'Lá embaixo, quase nada segura o mundo. Os Pilares caíram, um depois do outro, pelas mãos de vocês ou pelas escolhas de vocês. Se o Sino tocar agora, não vai ter muito para acabar.' },
        { se: { item: 'adaga_corte' }, txt: 'Na cintura de alguém, a Adaga do Primeiro Corte está fria como gelo, e aponta, sozinha, para a figura sem rosto. Ela lembra do que cortou.' },
        { se: { trevas: 8 }, txt: 'E um de vocês sente uma coisa terrível: que caberia ali. No lugar da figura sem rosto. Que talvez já seja mais sombra do que gente.' }
      ],
      fx: [{ xp: 2000 }],
      op: [
        { t: 'Tocar o Último Sino', ir: 'tocar' },
        { t: 'Quebrar o Último Sino', ir: 'quebrar' },
        { t: 'Usar a Adaga do Primeiro Corte para devolver a Morte à unidade', se: { item: 'adaga_corte' }, mostrar: 'Exige a Adaga do Primeiro Corte', ir: 'adaga' },
        { t: 'Tomar o lugar do Sem-Nome', se: { trevas: 8 }, mostrar: 'Exige um herói com trevas 8 ou mais', ir: 'trono' }
      ]
    },
    tocar: {
      txt: [
        'Tocar o Sino é deixar o mundo acabar. Os dez pedaços da Morte vão escutar juntos, e Vaelmor vai deitar, como Corvin queria. E do que sobrar, de tudo o que vocês fizeram, derrubaram, salvaram e destruíram, vai nascer outra coisa.',
        'Ninguém sabe o quê. Nem Corvin sabia.'
      ],
      extra: [{ se: { flag: 'h_corvin_redimido' }, txt: 'Corvin olha para o badalo nas mãos dele, e depois para vocês. "Se for para tocar", diz, "deixem que seja eu. Eu passei oito anos querendo. Agora eu sei por que não devia. É justo que seja eu a saber."' }],
      op: [
        { t: 'Puxar a corda', fx: H5_TOCAR, fim: true },
        { t: '[Corvin redimido] Deixar que Corvin toque', se: { flag: 'h_corvin_redimido' }, fx: [{ flag: 'h_corvin_tocou' }].concat(H5_TOCAR), fim: true },
        { t: 'Pensar de novo', ir: 'vitoria' }
      ]
    },
    quebrar: {
      txt: [
        'Quebrar o Sino é dizer não ao fim. O mundo remendado continua: os Pilares que ficaram, as leis tortas, os mortos que levantam, os Aspectos que sobraram. Tudo o que vocês consertaram fica consertado. Tudo o que vocês quebraram fica quebrado.',
        'O Sino é bronze de mil cidades mortas. Vai precisar de todos vocês, e de muito tempo, para rachar.'
      ],
      op: [
        { t: 'Bater no Sino até ele quebrar', fx: H5_QUEBRAR, fim: true },
        { t: 'Arrancar o badalo e jogar da torre, e depois quebrar o Sino', fx: H5_QUEBRAR, fim: true },
        { t: 'Pensar de novo', ir: 'vitoria' }
      ]
    },
    adaga: {
      txt: [
        'A Adaga do Primeiro Corte foi feita para separar. Mas uma lâmina que corta também pode costurar, se for passada ao contrário pela ferida. A figura sem rosto olha para a adaga e, pela primeira vez, parece lembrar de alguma coisa.',
        'Se a Adaga passar pelo décimo pedaço, os outros nove vão escutar, onde quer que estejam. E a Morte vai voltar a ser uma. Todo mundo que devia ter morrido nesses séculos todos vai morrer. Inteiro.'
      ],
      extra: [{ se: { aliado: 'ilvane' }, txt: 'Ilvane fica de joelhos. Está chorando e rindo. "É isso", diz. "É isso que a gente rezava."' }],
      op: [
        { t: 'Passar a Adaga pelo Sem-Nome, ao contrário', fx: H5_ADAGA, fim: true },
        { t: 'Pensar de novo', ir: 'vitoria' }
      ]
    },
    trono: {
      txt: [
        'Um de vocês dá um passo à frente. Aquele que já tem mais sombra do que gente por dentro. A figura sem rosto vira para essa pessoa e, sem palavra nenhuma, oferece o lugar.',
        'Tomar o lugar do Sem-Nome é virar o Esquecimento. Decidir, para sempre, o que o mundo lembra e o que o mundo perde. Nunca mais ter um nome. Nunca mais ser lembrado por ninguém, nem pelos amigos que estão ali.'
      ],
      op: [
        { t: 'Sentar no trono de cinzas', fx: H5_TRONO, fim: true },
        { t: 'Recuar e pensar de novo', ir: 'vitoria' }
      ]
    }
  }
});

/* =====================================================================
   O LIMIAR: ECOS NA ESTRADA
   ===================================================================== */
C.evento({ id: 'h_ev_eco', reg: 'limiar', p: 3, se: { flag: 'ato3' }, cena: 'h_ev_eco', uma: true });

C.cena('h_ev_eco', {
  t: 'O Eco do Sino',
  nos: {
    ini: {
      txt: ['No meio do caminho, o mundo fica mudo. Vocês continuam andando, mas os passos não fazem barulho, e quando alguém fala, a voz sai sem som. Depois de um tempo, um sino que ainda não tocou ecoa de algum lugar, uma vez, longe.', 'Por um instante, cada um de vocês esquece por que veio.'],
      op: [
        { t: 'Lembrar em voz alta, um por um, por que vieram', teste: { sv: 'sab', cd: 15, quem: 'todos' }, falhaFx: [{ dano: '2d8', t: 'psi' }], ok: 'lembra', falha: 'lembra' },
        { t: 'Segurar a mão de quem está ao lado e seguir', ir: 'lembra' }
      ]
    },
    lembra: {
      txt: ['O som volta, aos poucos. Primeiro o vento, depois os passos, depois as vozes. Vocês se olham como quem se reencontra depois de muito tempo.'],
      extra: [{ se: { item: 'perola_lira' }, txt: 'Na bolsa, a pérola de Lira fala sozinha, sem ninguém tocar: "Acende o farol." E o mundo volta inteiro.' }],
      op: [
        { t: 'Seguir', fim: true },
        { t: 'Repetir os nomes de todos mais uma vez, por garantia', fim: true }
      ]
    }
  }
});

C.rumor({ reg: '*', txt: 'Todos os sinos do mundo tocaram uma vez sozinhos, na mesma noite. Dizem que no centro do mundo, entre a Ponte Partida e a Estalagem do Meio-Caminho, abriu-se uma ferida de luz cinzenta.', se: { flag: 'ato3' } });
C.rumor({ reg: '*', txt: 'Quem volta do centro do mundo não lembra o próprio nome por dias. Dizem que lá há uma torre de ossos, e um homem com corvos esperando no alto.', se: { flag: 'ato3' } });

/* =====================================================================
   OS FINAIS
   ===================================================================== */
C.final('h_final_renascer', {
  t: 'O Sino que Tocou',
  txt: [
    'O Último Sino toca uma vez. O som não vai para fora: vai para dentro de tudo. Os dez pedaços da Morte escutam ao mesmo tempo, onde quer que estejam, e por um instante, só um, voltam a ser uma coisa só, que olha para Vaelmor inteiro com uma pena antiga.',
    'Então o mundo deita. Não com fogo nem com grito. Deita como um velho que finalmente pode dormir. As montanhas de Durnhal, a árvore de Aelvarin, o deserto de vidro de Sahrim, o mar cinzento: tudo se apaga devagar, como uma lamparina sem óleo.',
    'E do escuro nasce outra coisa. Feita do que sobrou. Feita do que vocês deixaram de pé, do que vocês destruíram, do que vocês carregaram até o fim. Ninguém lá vai lembrar de Vaelmor. Mas Vaelmor vai estar em tudo, como os ossos estão num corpo.'
  ],
  extra: [
    { se: { nao: { pilaresCaidos: 1 } }, txt: 'Os quatro Pilares ainda estavam de pé quando o Sino tocou, e o mundo novo nasce com eles dentro, como pedras num pão. Há uma lei, uma vida, uma memória e um véu no mundo novo, inteiros e duros. Ninguém lembra do preço. Talvez o preço não precise mais ser pago. Talvez precise.' },
    { se: { pilaresCaidos: 1, nao: { pilaresCaidos: 3 } }, txt: 'Alguns Pilares tinham caído antes do Sino, outros não. O mundo novo nasce torto, com algumas leis firmes e outras ausentes, como uma casa construída com metade das vigas. É estranho viver nele. Mas é possível.' },
    { se: { pilaresCaidos: 3, nao: { pilaresCaidos: 4 } }, txt: 'Quase todos os Pilares tinham caído. O mundo novo nasce quase sem regras: as promessas valem quando se quer, as feridas fecham quando querem, as lembranças vêm e vão. É um mundo livre e assustador, e as pessoas nele aprendem cedo a cuidar umas das outras porque nada mais cuida.' },
    { se: { pilaresCaidos: 4 }, txt: 'Os quatro Pilares tinham caído. Não sobrou nenhuma coluna velha para o mundo novo se apoiar, e por isso ele cresce do nada, sem lei, sem vida emprestada, sem lembrança roubada, sem véu. A primeira coisa que as pessoas desse mundo fazem é inventar, entre elas, uma promessa. A segunda é cumpri-la.' },
    { se: { aspecto: 'guerra', v: 'destruido' }, txt: 'No mundo novo, ninguém morre de guerra. Os homens brigam, se ferem, se odeiam, mas nenhuma batalha mata ninguém. Com o tempo, as guerras ficam chatas demais para valer a pena.' },
    { se: { aspecto: 'inverno', v: 'destruido' }, txt: 'No mundo novo, o frio não mata. Os invernos são longos e brancos e ninguém morre neles, e as crianças brincam na neve até tarde.' },
    { se: { aspecto: 'mare', v: 'destruido' }, txt: 'No mundo novo, ninguém se afoga. O mar é cinzento e calmo e devolve tudo o que leva. Nenhuma criança vai para pedra nenhuma.' },
    { se: { aspecto: 'fome', v: 'destruido' }, txt: 'No mundo novo, ninguém morre de fome. As barrigas ainda roncam. As pessoas ainda dividem o pão, porque aprenderam que é o certo, e não porque precisam.' },
    { se: { aspecto: 'peste', v: 'destruido' }, txt: 'No mundo novo, nenhuma febre mata. Os doentes ficam doentes, e os sãos cuidam deles, por muito tempo.' },
    { se: { aspecto: 'traicao', v: 'destruido' }, txt: 'No mundo novo, ninguém morre traído. As facas nas costas não entram. As pessoas confiam um pouco mais, e às vezes se arrependem, e continuam vivas para se arrepender.' },
    { se: { flag: 'h_corvin_tocou' }, txt: 'Foi Corvin quem puxou a corda. No último instante, com a pérola de Lira na outra mão, ele não estava bravo com ninguém. Dizem, no mundo novo, numa história sem nome que as mães contam, que um homem com corvos acendeu uma luz no fim de tudo para que uma menina achasse o caminho.' },
    { se: { flag: 'h_corvin_redimido' }, txt: 'Corvin estava ao lado de vocês quando tudo apagou. Ele não sorria. Segurava a pérola contra o peito, ouvindo a filha pedir que ele não ficasse bravo, e pela primeira vez em oito anos não estava.' },
    { se: { flag: 'h_corvin_morto' }, txt: 'O corpo de Corvin ficou no alto da torre, com um corvo de pena branca pousado no peito. O corvo foi a última coisa de Vaelmor a apagar.' },
    { se: { flag: 'h_farol_aceso' }, txt: 'No mundo novo, numa ilha de pedra cinzenta, há uma torre branca com uma luz que nunca apaga. Ninguém sabe quem a acendeu. Todos os barcos acham o caminho de volta.' },
    { se: { flag: 'h_ilvane_morta' }, txt: 'Ilvane não viu o fim. Mas a fé dela, a de que a Morte devia voltar a ser uma, durou um instante no alto da torre, quando os dez pedaços escutaram juntos. Um instante. Foi o suficiente para ela estar certa.' },
    { se: [{ semFlag: 'h_ilvane_morta' }, { semFlag: 'h_ilvane_fora' }], txt: 'Ilvane estava viva quando o Sino tocou. Rezava. Ninguém sabe se a reza dela atravessou para o outro lado. Mas no mundo novo, os moribundos morrem segurando a mão de alguém, e isso nunca falha.' }
  ]
});

C.final('h_final_remendado', {
  t: 'O Mundo Remendado',
  txt: [
    'O Último Sino racha com um som que dura três dias. Na primeira manhã, a rachadura vai do topo até a boca. Na segunda, o bronze das mil cidades mortas se solta em placas e cai da torre como folhas de outono. Na terceira, não há mais Sino. Só um arco de vértebras vazio no alto de uma torre de ossos, e o vento passando.',
    'O mundo continua. Remendado, torto, cruel, vivo. Os mortos ainda levantam em Brumafunda, e os vivos ainda pregam tornozelos. Os Pilares que vocês deixaram de pé continuam cobrando seu preço, e os que vocês derrubaram continuam fazendo falta. Nada foi resolvido de vez. Nada acabou.',
    'Mas agora ninguém pode acabar com tudo. O fim do mundo foi quebrado com as mãos, e o que sobra é o trabalho: consertar, aos poucos, o que dá para consertar, com quem estiver por perto.'
  ],
  extra: [
    { se: { nao: { pilaresCaidos: 1 } }, txt: 'Os quatro Pilares ainda estão de pé. O mundo continua seguro e terrível, exatamente como era. Em Ferrumgard, alguém é enforcado na sexta-feira seguinte. Em Aelvarin, uma criança acorda de cabelo branco. Vocês salvaram o mundo inteiro, com tudo o que ele tem de pior dentro.' },
    { se: { pilaresCaidos: 1, nao: { pilaresCaidos: 3 } }, txt: 'Alguns Pilares caíram, e as leis que eles seguravam ficaram fracas no mundo inteiro. As pessoas aprendem a viver com isso, como se aprende a andar com uma perna manca. Não é bonito. Funciona.' },
    { se: { pilaresCaidos: 3 }, txt: 'Quase nada segura o mundo agora. Ele range à noite. Mas continua, por teimosia, como as pessoas que vivem nele.' },
    { se: { ou: [{ imp: 'ferro', v: 'reformado' }, { imp: 'vida', v: 'reformado' }, { imp: 'memoria', v: 'reformado' }, { imp: 'veu', v: 'reformado' }] }, txt: 'Onde um Pilar foi reformado, a atrocidade parou e a lei continuou. Prova pequena e teimosa de que o mundo não precisava ser como era para ficar de pé.' },
    { se: { flag: 'h_corvin_redimido' }, txt: 'Corvin desce da torre com vocês. Não volta para Brumafunda. Pega um barco para a Ilha do Farol, sobe os cento e doze degraus e passa o resto da vida cuidando da luz, todas as noites, para que os barcos achem o caminho.' },
    { se: { flag: 'h_corvin_poupado' }, txt: 'Corvin fica no alto da torre, sentado na beira, olhando o mundo que ele quis acabar e não acabou. Ninguém sabe quanto tempo ele fica ali. Os corvos levam comida para ele.' },
    { se: { flag: 'h_corvin_morto' }, txt: 'Vocês enterram Corvin ao pé da torre, de bruços, com dois pregos nos tornozelos, como se faz em Brumafunda. O corvo de pena branca fica pousado na cova até o fim do inverno.' },
    { se: [{ semFlag: 'h_ilvane_morta' }, { semFlag: 'h_ilvane_fora' }], txt: 'Ilvane volta para a abadia e continua fazendo o que sempre fez: segurar mãos, dizer dez nomes, uma em três vezes. A fé dela continua proibida. Ela continua rezando, agora com menos medo de ser ouvida.' },
    { se: { flag: 'h_ilvane_morta' }, txt: 'Na abadia, Nádia toca a casa. Ensina as noviças a dizer os dez nomes. Diz que aprendeu com uma irmã que morreu numa noite de sopa.' },
    { se: { aliado: 'teodric' }, txt: 'Teodric Hale volta para Durnhal sem insígnia e sem posto. Monta uma mesa na praça da Forca Alta e julga, de graça, as brigas de quem não tem dinheiro para juiz. Nunca enforca ninguém.' },
    { se: { flag: 'h_mara_aliada' }, txt: 'A Viúva Salgada continua navegando as Marés Cinzentas. Agora leva crianças de graça. A Capitã Mara diz a quem pergunta que é por causa de uma dívida de vinte e oito peças, e ninguém entende.' },
    { se: { flag: 'h_nilo_salvo' }, txt: 'Nilo, filho de Rosa, cresce longe da Ilha do Farol. Nunca soube o nome de quem o tirou de lá.' },
    { se: { flag: 'h_farol_aceso' }, txt: 'O farol da ilha continua aceso. A Imperatriz manda apagar, e alguém sempre acende de novo.' }
  ]
});

C.final('h_final_morte_una', {
  t: 'A Morte Inteira',
  txt: [
    'A Adaga do Primeiro Corte entra na figura sem rosto ao contrário, e o que era corte vira costura. O Sem-Nome lembra. Lembra do que era antes de ser décimo: uma parte de outra coisa, maior, mais antiga, que vinha, pegava a mão e levava.',
    'Em toda Vaelmor, os nove pedaços que sobraram escutam. A Guerra larga a lâmina, o Inverno para de esperar, a Maré para de puxar. Um por um, eles vêm, de todos os cantos do mundo, até o alto da torre. E a Morte volta a ser uma.',
    'Naquela noite, todo mundo que devia ter morrido em Vaelmor desde o Corte morre. Os Inquietos de Brumafunda deitam nas covas de bruços e param de raspar. Os queimados de Qal-Vitra apagam. Os enforcados da Avenida das Cem Forcas param de mexer as mãos. É a noite mais triste e mais calma da história do mundo. Ninguém levanta de manhã.',
    'Depois disso, as pessoas voltam a morrer direito. Dói. Mas acaba.'
  ],
  extra: [
    { se: { ou: [{ aspecto: 'guerra', v: 'destruido' }, { aspecto: 'inverno', v: 'destruido' }, { aspecto: 'traicao', v: 'destruido' }, { aspecto: 'fome', v: 'destruido' }, { aspecto: 'peste', v: 'destruido' }, { aspecto: 'velhice', v: 'destruido' }, { aspecto: 'cinza', v: 'destruido' }, { aspecto: 'desalento', v: 'destruido' }, { aspecto: 'mare', v: 'destruido' }] }, txt: 'Mas nem todos os pedaços voltaram. Os que vocês destruíram estão perdidos para sempre, e a Morte que se refaz tem buracos. Há jeitos de morrer que não existem mais, e quem estava esperando morrer de um deles fica esperando, sem fim. A Morte Una é uma, mas é uma com cicatrizes.' },
    { se: { ou: [{ aspecto: 'guerra', v: 'acolhido' }, { aspecto: 'inverno', v: 'acolhido' }, { aspecto: 'traicao', v: 'acolhido' }, { aspecto: 'fome', v: 'acolhido' }, { aspecto: 'peste', v: 'acolhido' }, { aspecto: 'velhice', v: 'acolhido' }, { aspecto: 'cinza', v: 'acolhido' }, { aspecto: 'desalento', v: 'acolhido' }, { aspecto: 'mare', v: 'acolhido' }] }, txt: 'Quem de vocês carregava um pedaço da Morte por dentro sente quando ele sai, de madrugada, puxado para o alto da torre como um fio que se enrola. Dói como arrancar um dente. Depois, fica um espaço vazio e leve, como a mochila depois de uma longa viagem.' },
    { se: { pilaresCaidos: 1 }, txt: 'Os Pilares que vocês derrubaram não fazem mais falta: com a Morte inteira, ninguém precisa segurar o que ela devia levar. Os que ficaram de pé, de repente, também não. Em cada capital, um Imperador acorda sabendo que o pacto que o mantinha vivo perdeu o sentido.' },
    { se: { nao: { pilaresCaidos: 1 } }, txt: 'Os quatro Imperadores sentem a Morte voltar inteira na mesma noite. O pacto que os fazia Pilares não segura mais nada. Eles envelhecem de uma vez todos os séculos que deviam, e o mundo não cai: fica de pé sozinho, como sempre deveria ter ficado.' },
    { se: [{ semFlag: 'h_ilvane_morta' }, { semFlag: 'h_ilvane_fora' }], txt: 'Ilvane estava viva para ver. Ela ri e chora no alto da torre, de joelhos. Depois vive muitos anos, e quando morre, velha, numa cama da abadia, segurando a mão de Nádia, morre inteira na primeira vez. Ninguém precisa dizer nome nenhum.' },
    { se: { flag: 'h_ilvane_morta' }, txt: 'Na abadia, a cova de Ilvane fica quieta de verdade. Nádia arranca os pregos dos tornozelos dela, com cuidado, de madrugada, e a vira de costas, com as mãos cruzadas no peito.' },
    { se: { flag: 'h_corvin_redimido' }, txt: 'Corvin morre naquela noite também, no alto da torre, porque devia ter morrido há muito tempo de tristeza. Morre sorrindo, com a pérola de Lira na mão. A pérola, depois, não fala mais. A frase foi entregue.' },
    { se: { imp: 'veu', v: 'reina' }, txt: 'No Palácio Afogado, Morwenna sente a adaga que ela usou, há tanto tempo, costurar o que ela cortou. Dizem que ela sai do trono pela primeira vez em séculos e anda até o fundo do mar, procurando um menino. Ninguém sabe se o encontra.' },
    { se: { flag: 'h_farol_aceso' }, txt: 'Na Ilha do Farol, as pedras furadas da praia são retiradas, uma por uma, e jogadas no mar. Ninguém mais precisa delas.' }
  ]
});

C.final('h_final_trono', {
  t: 'O Trono de Cinzas',
  txt: [
    'Um de vocês senta no lugar do Sem-Nome. Não há trono de verdade: há só o espaço que ele deixava, frio, no alto da torre. Mas quem senta ali sente as cinzas de tudo o que o mundo já esqueceu subirem pelas pernas, pelo peito, até a boca, e entende que agora é dono delas.',
    'O mundo continua. Só que agora alguém decide o que ele lembra. Uma guerra pode ser apagada da história numa noite. Um nome pode sumir de todas as bocas. Uma dor pode ser esquecida por um povo inteiro, ou lembrada para sempre, conforme a vontade de quem senta no trono de cinzas.',
    'Os companheiros dessa pessoa descem a torre sem ela. No meio da escada, já não lembram o nome de quem ficou. No pé da torre, já não lembram que alguém ficou. Voltam para casa com a sensação de ter perdido alguma coisa importante, e passam o resto da vida procurando sem saber o quê.'
  ],
  extra: [
    { se: { pilaresCaidos: 2 }, txt: 'Com os Pilares caídos, o novo Esquecimento descobre que pode apagar até as atrocidades que eles cometeram. Os povos acordam sem lembrar de Tributos, Dízimos, marcas a brasa. Não sabem mais o que sofreram. Não sabem mais por que deveriam ter raiva.' },
    { se: { nao: { pilaresCaidos: 2 } }, txt: 'Os Pilares continuam de pé, e o novo Esquecimento decide o que eles podem esquecer e o que não podem. Pela primeira vez, alguém lembra dos Imperadores, todas as noites, de tudo o que eles fizeram.' },
    { se: { flag: 'h_corvin_redimido' }, txt: 'Corvin desce a torre chorando sem saber por quê. Diz que alguém muito gentil ficou lá em cima no lugar dele. Não lembra quem.' },
    { se: { flag: 'h_corvin_morto' }, txt: 'O nome de Corvin Malachar é a primeira coisa que o novo Esquecimento apaga do mundo. Ninguém nunca mais lembra do Sineiro-Mor. Ninguém lembra de Lira. Talvez tenha sido misericórdia. Talvez vingança.' },
    { se: { item: 'perola_lira' }, txt: 'A pérola de Lira fica no alto da torre, ao lado do trono de cinzas. É a única coisa que o novo Esquecimento nunca apaga. Toda noite, sozinho, ele a segura e escuta a frase de uma menina, e lembra que um dia teve um nome.' },
    { se: { aliado: 'teodric' }, txt: 'Teodric Hale passa o resto da vida com a sensação de ter quebrado um juramento que não lembra de ter feito.' },
    { se: [{ semFlag: 'h_ilvane_morta' }, { semFlag: 'h_ilvane_fora' }], txt: 'Ilvane, na abadia, reza toda noite por alguém sem nome. Não sabe quem é. Sabe só que essa pessoa precisa.' }
  ]
});

C.final('h_final_esquecimento', {
  t: 'O Esquecimento',
  txt: [
    'O Sem-Nome toca o Último Sino sem badalo e sem mão, e o Sino não faz som nenhum. O silêncio se espalha pelo mundo como água num pano.',
    'Ninguém morre. É pior. As pessoas acordam na manhã seguinte e não sabem os próprios nomes. Não sabem quem são as pessoas que dormem ao lado. Os ferreiros olham para as forjas sem saber o que é aquele fogo. As mães olham para os filhos com uma curiosidade educada. Os mortos de Brumafunda param de levantar, porque esqueceram que estavam mortos, e os vivos param de pregar tornozelos, porque esqueceram por quê.',
    'Vaelmor continua existindo, com suas montanhas, florestas e mares. Mas não há mais ninguém que lembre de Vaelmor. Os Imperadores esquecem os pactos, os Aspectos esquecem a fome, o mundo esquece a própria história. E, sem memória, nada dói, nada importa, nada muda. Para sempre.'
  ],
  extra: [
    { se: { item: 'perola_lira' }, txt: 'A última coisa que sobra no mundo é uma pérola pequena, caída no alto de uma torre de ossos, repetindo para ninguém, com voz de menina: "Acende o farol, que eu acho o caminho." Ninguém acende. Ninguém lembra como.' },
    { se: { flag: 'h_corvin_redimido' }, txt: 'Corvin foi o último a esquecer. Sentado na beira da torre, repetia o nome da filha, Lira, Lira, Lira, até o nome não querer dizer mais nada.' },
    { se: { pilaresCaidos: 4 }, txt: 'Sem Pilares e sem memória, o mundo não tem mais nada que o segure. Ele vai desmoronando devagar, ao longo de séculos, e ninguém percebe, porque ninguém lembra de como era antes.' },
    { se: { flag: 'h_farol_aceso' }, txt: 'Na Ilha do Farol, a luz continua acesa por um tempo, porque ninguém lembra de apagar. Depois o óleo acaba, e ninguém lembra de pôr mais.' }
  ]
});

C.final('h_final_dobre', {
  t: 'O Dobre de Corvin',
  txt: [
    'Corvin puxa a corda, e o Último Sino toca. Os dez pedaços da Morte escutam ao mesmo tempo, e o mundo começa a deitar, como ele queria.',
    'Mas antes que o escuro chegue, da boca do Sino sai a coisa sem rosto que falava com a voz de Lira. Ela não leva o mundo para um começo novo. Ela come. Come o fim e o começo, come os nomes, come o que sobraria. E Corvin, no alto da torre, olha para ela e entende, tarde demais, que nunca foi a filha.',
    'Ele grita o nome de Lira uma vez. Depois não lembra mais o nome. Depois não lembra mais por que estava gritando. O mundo não renasce. Simplesmente para, no meio de uma batida de sino, como uma frase que alguém esqueceu de terminar.'
  ],
  extra: [
    { se: { item: 'perola_lira' }, txt: 'A pérola de Lira estava com vocês o tempo todo, na bolsa, a dois passos de Corvin. Ninguém a mostrou a tempo. É a última coisa que vocês pensam, antes de não pensarem mais nada.' },
    { se: { flag: 'h_corvin_hesitou' }, txt: 'Na abadia, numa noite de sopa, ele quase parou. Quase.' },
    { se: { pilaresCaidos: 2 }, txt: 'Os Pilares que vocês derrubaram tinham deixado o mundo fraco o bastante para o Sino. Vocês fizeram metade do trabalho de Corvin sem saber.' },
    { se: { flag: 'h_ilvane_morta' }, txt: 'Lá embaixo, na abadia de Brumafunda, debaixo da terra, de bruços, os tornozelos de Ilvane param de raspar. Foi a única coisa que o fim fez de bom.' }
  ]
});
