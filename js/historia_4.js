'use strict';
C.arquivo('historia');

/* Crônicas de Vaelmor: trama principal, parte 4.
   Ato II: a traição de Corvin na Abadia, os desfechos (escolhidos por gatilho conforme o estado de Ilvane) e a perseguição. */

const H4_ILVANE = { semFlag: 'h_ilvane_fora' };
const H4_PROTEGIDA = { ou: [{ flag: 'h_ilvane_avisada' }, { aspecto: 'traicao', v: 'destruido' }] };
const H4_CURA = { ou: [{ classe: 'clerigo' }, { classe: 'paladino' }, { classe: 'druida' }, { classe: 'bardo' }] };

/* =====================================================================
   A TRAIÇÃO
   ===================================================================== */
C.gatilho({ id: 'h_g_traicao', se: [{ flag: 'prologo_fim' }, { semFlag: 'ato2' }, { ou: [{ pilaresCaidos: 2 }, { aspectosResolvidos: 4 }, { nivel: 7 }] }], cena: 'h_traicao', uma: true });

C.cena('h_traicao', {
  t: 'A Sopa e a Verdade',
  nos: {
    ini: {
      txt: [
        'Um corvo despenca do céu cinzento e pousa no braço de {lider}, ofegante, como se tivesse voado dias sem parar. O bilhete é de Corvin, numa letra mais tremida do que de costume:',
        '"Descobri quem é o Sineiro-Mor. Preciso que vocês estejam na abadia quando eu contar. Hoje à noite. Por favor. Tem sopa. C."'
      ],
      extra: [{ se: H4_ILVANE, txt: 'Embaixo, numa letra apertada e firme: "Ele está estranho. Venham. I."' }],
      op: [
        { t: 'Partir imediatamente para a abadia', fx: [{ viajar: 'abadia_ilvane' }], ir: 'abadia' },
        { t: 'Partir com as armas à mão e os olhos abertos', fx: [{ viajar: 'abadia_ilvane' }, { flag: 'h_t_atento' }], ir: 'abadia' }
      ]
    },
    abadia: {
      txt: [
        'A Abadia da Morte Una está com todas as velas acesas, como numa festa. Na cozinha, Corvin mexe um caldeirão de sopa de cevada com cheiro de alho, de avental, com os corvos pousados nas vigas. Numa mesa comprida, os doentes que conseguem andar dobram passarinhos de papel que ele ensinou a fazer.',
        'Quando vê vocês, Corvin larga a colher e abraça cada um, demorado, com cheiro de farinha e fumaça. "Vivos", diz. "Todos. Eu contava os dias." Depois volta para a panela. "Primeiro a sopa. Depois a verdade. Nessa ordem, sempre."'
      ],
      extra: [
        { se: H4_ILVANE, txt: 'Ilvane está sentada na ponta da mesa, costurando um corte na mão de um doente. Ela cumprimenta vocês com os olhos, e os olhos dizem: cuidado.' },
        { se: { flag: 'h_ilvane_morta' }, txt: 'A cadeira de Ilvane continua na ponta da mesa. Nádia senta nela agora, pequena demais para o lugar.' },
        { se: { flag: 'h_ilvane_presa' }, txt: 'Nádia cuida da abadia sozinha. Ilvane ainda está na gaiola da Forca Alta.' }
      ],
      op: [
        { t: 'Sentar e comer a sopa', ir: 'jantar' },
        { t: 'Observar Corvin enquanto ele serve', teste: { per: 'intuicao', cd: 13, quem: 'melhor' }, ok: 'jantar_intu', falha: 'jantar' }
      ]
    },
    jantar_intu: {
      txt: ['{ator} vê. Corvin não serviu a própria tigela. Contou as outras, com o dedo, como contou as batidas do sino na Noite do Dobre: uma para cada um de vocês, uma para quem cuida da abadia, uma para cada doente. E olha para elas como quem se despede de um lugar onde foi feliz.'],
      fx: [{ soma: 'h_suspeita', v: 1 }, { flag: 'h_t_atento' }],
      op: [
        { t: 'Comer devagar, de olho nele', ir: 'jantar' },
        { t: 'Deixar a tigela na mesa e levar a mão à arma', ir: 'jantar' }
      ]
    },
    jantar: {
      txt: [
        'A sopa é boa. Corvin conta uma história de Lira e de um caranguejo que ela trouxe para casa no bolso do vestido e chamou de Senhor Teimoso. Os doentes riem. Por um momento a abadia parece uma casa.',
        'Então Corvin para de rir e olha para a janela, para o lado do brejo. Lá fora, longe, começa um sino. Depois outro. Depois dez. "Chegaram", diz ele, baixinho, e tira o avental.'
      ],
      op: [
        { t: 'Pegar as armas', ir: 'ataque' },
        { t: 'Perguntar quem chegou', ir: 'ataque' }
      ]
    },
    ataque: {
      txt: ['Pelas portas e pelas janelas quebradas entra a Ordem do Último Sino: cultistas de capuz, sineiros de túnica cinzenta com sinos de latão desamarrados, e atrás deles uma coisa alta de armadura velha, um morto que ainda cumpre algum juramento. Corvin fica ao lado de vocês, com o sino de mão erguido.', '"Fiquem perto de mim", diz. E soa sincero.'],
      op: [
        { t: 'Defender a enfermaria', luta: { inim: [['sineiro', 3], ['cultista', 4], ['sepulcral', 1]], aliados: ['corvin'], ok: 'revela', derrota: 'revela_derrota', titulo: 'A noite da abadia' } },
        { t: 'Defender o portão do claustro', luta: { inim: [['sineiro', 3], ['cultista', 4], ['sepulcral', 1]], aliados: ['corvin'], ok: 'revela', derrota: 'revela_derrota', titulo: 'O portão do claustro' } }
      ]
    },
    revela_derrota: {
      txt: ['O mundo fica escuro por um tempo. Quando volta, vocês estão no chão da cozinha, sangrando, vivos. Ninguém terminou o serviço. Ninguém tentou.'],
      fx: [{ cura: '2d8', em: 'todos' }],
      op: [
        { t: 'Levantar a cabeça', ir: 'revela' },
        { t: 'Procurar a arma no chão', ir: 'revela' }
      ]
    },
    revela: {
      txt: [
        'Os cultistas que sobraram não fogem. Ajoelham. Todos, ao mesmo tempo, virados para o mesmo lado: para Corvin, que está de pé no meio da cozinha, limpando as mãos no casaco.',
        'Ele toca o sino de mão uma vez. O sino da abadia, lá em cima, responde sozinho. "Sineiro-Mor", diz um dos sineiros ajoelhados, com a testa no chão.',
        'Corvin olha para vocês. Os olhos dele estão molhados. "Eu queria contar com sopa", diz. "Desculpem. Não deu tempo de esfriar."'
      ],
      extra: [
        { se: { cont: ['h_suspeita', '>=', 4] }, txt: 'Vocês já sabiam. Em algum lugar, desde as batidas contadas nos dedos na Noite do Dobre, vocês sabiam. Saber não ajuda em nada.' },
        { se: { cont: ['h_suspeita', '<', 2] }, txt: 'Vocês não sabiam. Nada, em todos esses meses, preparou vocês para isso. O homem que fazia mingau.' },
        { se: H4_ILVANE, txt: 'Ilvane se levanta devagar, com a agulha ainda na mão. "Corvin", diz, só isso, como quem chama uma criança que sumiu na feira.' }
      ],
      op: [
        { t: 'Perguntar por quê', ir: 'porque' },
        { t: 'Atacar Corvin', ir: 'ataca' },
        { t: 'Implorar que ele pare', teste: { per: 'persuasao', cd: 17 }, ok: 'implora_ok', falha: 'porque' }
      ]
    },
    porque: {
      txt: [
        '"Por quê?" Corvin repete a pergunta como quem prova uma palavra estrangeira. "Lira tinha sete anos. Saiu na sorte duas vezes, porque eu não paguei um homem gordo. Eu fui até o porto com doze peças, e a mulher do barco cobrava quarenta. Amarraram minha filha numa pedra. Tocaram o sino por mim, porque eu não quis tocar. E o mar a levou, para que a Imperatriz Afogada continuasse segurando o Véu."',
        '"Um mundo que precisa afogar meninas para ficar de pé não merece ficar de pé. Os quatro Pilares são forcas de coroa. Os Aspectos são a Morte em pedaços, comendo gente de dez jeitos. Eu vou tocar o Último Sino, no lugar onde a Morte foi cortada. Os dez vão escutar juntos. Vaelmor acaba. E o que nascer depois não vai saber o que é um Tributo."',
        'Ele sorri para vocês, e é o mesmo sorriso de sempre. "Eu gosto de vocês. Foi por isso que pedi que viessem. Não queria vocês longe quando acontecer."'
      ],
      extra: [
        { se: { semFlag: 'h_revelado' }, txt: 'Vocês ouvem tudo pela primeira vez, ali, no chão de uma cozinha cheia de mortos: a Morte partida em dez, os quatro Pilares que sustentam o mundo com atrocidades, o fim que vem se os quatro caírem. A verdade inteira, contada pelo homem que vai usá-la para acabar com tudo.' },
        { se: { flag: 'h_mara_contou' }, txt: '"Vocês conheceram a Mara", ele acrescenta. "Vinte e oito peças. Eu não a culpo. Ela também é uma peça disso aqui."' },
        { se: { pilaresCaidos: 2 }, txt: '"E vocês já derrubaram dois Pilares", diz, quase com ternura. "Vocês fizeram mais pelo fim do mundo do que a Ordem inteira em oito anos."' }
      ],
      op: [
        { t: 'Dizer que ele está errado', ir: 'dobre' },
        { t: 'Dizer que entendem, mas não vão deixar', fx: [{ rep: 'sino', v: 1 }], ir: 'dobre' },
        { t: 'Perguntar quem foi que o convenceu disso', ir: 'voz' }
      ]
    },
    voz: {
      txt: ['Corvin hesita. Pela primeira vez, parece não ter resposta pronta. "Ninguém me convenceu", diz. "Ela me visita. Lira. Toda noite, há oito anos, sentada no pé da cama, molhada. Ela pede que eu toque. Ela diz que lá do outro lado está frio e escuro e que o Sino é o único jeito de ela achar o caminho."', '"Uma menina de sete anos", alguém diz, "que fala de Sinos e de mundos?" Corvin não responde.'],
      fx: [{ flag: 'h_ouviu_voz' }],
      op: [
        { t: 'Dizer que aquilo não é Lira', ir: 'dobre' },
        { t: 'Ficar calado', ir: 'dobre' }
      ]
    },
    ataca: {
      txt: ['Vocês avançam. Corvin não ergue o sino para se defender. Os cultistas ajoelhados se atiram na frente dele, um depois do outro, e morrem nas lâminas de vocês sem um grito, sorrindo. "Não!", grita Corvin. "Parem, eles não..." E então ergue o sino.'],
      fx: [{ trevas: 1, em: 'lider' }],
      op: [
        { t: 'Continuar avançando', ir: 'dobre' },
        { t: 'Parar, com o sangue deles nas mãos', ir: 'dobre' }
      ]
    },
    implora_ok: {
      txt: ['As palavras acertam. Corvin abaixa o sino um palmo. "Se vocês tivessem chegado oito anos antes", diz, com a voz quebrada. "Se alguém tivesse chegado." Por um instante, um instante só, ele olha para a porta como quem pensa em ficar.', 'Depois o sino da abadia toca sozinho outra vez, e o rosto dele fecha.'],
      fx: [{ flag: 'h_corvin_hesitou' }],
      op: [
        { t: 'Chamar o nome dele', ir: 'dobre' },
        { t: 'Estender a mão para ele', ir: 'dobre' }
      ]
    },
    dobre: {
      txt: ['Corvin toca o sino de mão com o braço inteiro. O som não é som: é uma pancada no peito, uma onda que derruba as tigelas, apaga as velas e põe todo mundo de joelhos. Os ossos vibram. Os dentes doem.'],
      op: [
        { t: 'Aguentar de pé', teste: { sv: 'sab', cd: 15, quem: 'todos' }, falhaFx: [{ dano: '4d8', t: 'trov' }], ok: 'tomada', falha: 'tomada' },
        { t: 'Tapar os ouvidos e se jogar no chão', teste: { sv: 'con', cd: 14, quem: 'todos' }, falhaFx: [{ dano: '3d8', t: 'trov' }], ok: 'tomada', falha: 'tomada' }
      ]
    },
    tomada: {
      txt: [
        'Os corvos entram pelas janelas, todos de uma vez, uma nuvem preta de penas e bicos.'
      ],
      extra: [
        { se: { item: 'badalo' }, txt: 'Eles vão direto para o saco onde vocês guardavam o badalo, rasgam o pano e levantam o metal escuro entre dezenas de garras, até as mãos de Corvin.' },
        { se: { nao: { item: 'badalo' } }, txt: 'Corvin tira de dentro do casaco o badalo de ferro-morto, embrulhado no mesmo pano de prato de meses atrás. Ficou com ele desde o dia em que vocês entregaram.' },
        { se: H4_ILVANE, txt: 'Do outro lado da cozinha, um dos fanáticos ajoelhados, um rapaz chamado Gil, levanta com uma faca de cozinha na mão e corre para Ilvane. "Sem sangue!", grita Corvin. "Eu disse sem sangue!" O rapaz não ouve.' },
        { se: { flag: 'h_ilvane_fora' }, txt: 'Do outro lado da cozinha, um dos fanáticos, um rapaz chamado Gil, derruba uma vela acesa na palha da enfermaria. "Sem sangue!", grita Corvin. "Eu disse sem sangue!" O fogo sobe pelas cortinas.' },
        { txt: 'Corvin já está na porta, com o badalo contra o peito e os corvos girando em volta. Olha para trás uma vez. Depois some no escuro do brejo.', se: { flag: 'prologo_fim' } }
      ],
      fx: [{ tira: 'badalo' }, { flag: 'ato2' }, { flag: 'traicao_corvin' }, { flag: 'h_revelado' }, { sino: 2 }, { missao: 'h_pilares', fim: 'concluida' }, { missao: 'h_sino_roubado', etapa: 0 }, { log: 'Corvin Malachar é o Sineiro-Mor da Ordem do Último Sino. Ele levou o badalo de ferro-morto.' }],
      op: [
        { t: 'Correr', fim: true },
        { t: 'Gritar o nome de Corvin', fim: true }
      ]
    }
  }
});

/* ---------- Desfechos da noite, escolhidos conforme o estado de Ilvane ---------- */
C.gatilho({ id: 'h_g_t_salva', se: [{ flag: 'traicao_corvin' }, { semFlag: 'h_t_desfecho' }, H4_ILVANE, H4_PROTEGIDA], cena: 'h_t_ilvane_salva', uma: true });
C.gatilho({ id: 'h_g_t_faca', se: [{ flag: 'traicao_corvin' }, { semFlag: 'h_t_desfecho' }, H4_ILVANE, { nao: H4_PROTEGIDA }], cena: 'h_t_ilvane_faca', uma: true });
C.gatilho({ id: 'h_g_t_fogo', se: [{ flag: 'traicao_corvin' }, { semFlag: 'h_t_desfecho' }, { flag: 'h_ilvane_fora' }], cena: 'h_t_enfermaria', uma: true });

C.cena('h_t_ilvane_salva', {
  t: 'A Faca de Gil',
  nos: {
    ini: {
      txt: ['A faca de Gil acerta Ilvane no flanco, com toda a força de um fanático.'],
      extra: [
        { se: { flag: 'h_ilvane_avisada' }, txt: 'E bate em ferro. Por baixo do hábito, Ilvane vestia uma cota de malha velha, de algum soldado que morreu na enfermaria anos atrás. Vestia desde o dia em que vocês contaram o que desconfiavam. A faca escorrega, corta só a pele.' },
        { se: { aspecto: 'traicao', v: 'destruido' }, txt: 'A faca entra. E não mata. Ilvane olha para a lâmina enfiada no próprio corpo, sem entender, e então entende: não existe mais jeito de morrer traído no mundo. Vocês destruíram esse jeito.' },
        { txt: 'Ilvane agarra o pulso do rapaz e o torce até o osso estalar. Gil cai chorando. Da porta, Corvin viu tudo. O rosto dele, por um instante, é só alívio. Depois ele some no brejo.', se: { flag: 'traicao_corvin' } }
      ],
      fx: [{ flag: 'h_t_desfecho' }, { flag: 'h_ilvane_sobreviveu' }],
      op: [
        { t: 'Correr atrás de Corvin pelo brejo', cena: 'h_t_brejo' },
        { t: 'Ficar com Ilvane', ir: 'fica' }
      ]
    },
    fica: {
      txt: ['Ilvane senta no chão da cozinha, entre os mortos, com a mão no flanco. Não chora pelo corte. Chora por outra coisa, de um jeito que vocês nunca viram. "Ele ensinou a Nádia a ler", diz. "Trouxe sopa por oito anos. Eu teria morrido por ele."', 'Ela enxuga o rosto com a manga suja. "Vão atrás dele quando estiverem prontos. Não agora. Agora ele está forte e vocês estão sangrando."'],
      op: [
        { t: 'Ajudar a enterrar os mortos da noite', fx: [{ dias: 1 }, { rep: 'igreja', v: 1 }], fim: true },
        { t: 'Prometer a Ilvane que vão trazê-lo de volta, vivo ou não', fx: [{ flag: 'h_prometeu_trazer' }], fim: true }
      ]
    }
  }
});

C.cena('h_t_ilvane_faca', {
  t: 'A Faca de Gil',
  nos: {
    ini: {
      txt: [
        'A faca de cozinha entra no flanco de Ilvane até o cabo. Ela cai sentada contra o armário, com uma expressão quase de surpresa, e o sangue sai escuro e rápido, encharcando o hábito cinzento.',
        'Da porta, Corvin vê. Dá um passo para dentro, na direção dela. Um só. Depois os corvos o cobrem, e quando se abrem, ele não está mais lá.'
      ],
      op: [
        { t: 'Ficar com Ilvane e estancar o sangue', teste: { per: 'medicina', cd: 15, quem: 'melhor' }, ok: 'vive', falha: 'morre' },
        { t: '[Magia de cura] Pôr as mãos na ferida e rezar', se: H4_CURA, ir: 'vive' },
        { t: 'Correr atrás de Corvin e deixar Ilvane com Nádia', fx: [{ flag: 'h_ilvane_morta' }, { flag: 'h_ilvane_fora' }, { flag: 'h_t_desfecho' }, { flag: 'h_ilvane_morreu_so' }, { rep: 'igreja', v: -1 }], cena: 'h_t_brejo' }
      ]
    },
    vive: {
      txt: ['As mãos de {ator} ficam vermelhas até os pulsos. É um trabalho sujo e lento, de pano e pressão e linha, com Nádia segurando a lamparina e chorando sem barulho. No fim, o sangue para. Ilvane abre os olhos.', '"Ainda não", diz ela, com um fio de voz. "Que pena. Eu estava quase inteira."'],
      fx: [{ flag: 'h_t_desfecho' }, { flag: 'h_ilvane_sobreviveu' }, { rep: 'igreja', v: 1 }],
      op: [
        { t: 'Ficar ao lado dela até o amanhecer', fx: [{ dias: 1 }], fim: true },
        { t: 'Deixá-la com Nádia e correr atrás de Corvin', cena: 'h_t_brejo' }
      ]
    },
    morre: {
      txt: [
        'O sangue não para. Escapa entre os dedos de {ator}, quente, sem pressa. Ilvane segura o pulso de quem está mais perto. "Os nomes", sussurra. "Digam comigo. Eu não quero levantar."',
        'Ela começa a dizer, um por um, com a voz cada vez mais baixa. Guerra. Inverno. Traição. Fome...'
      ],
      fx: [{ flag: 'h_ilvane_morta' }, { flag: 'h_ilvane_fora' }, { flag: 'h_t_desfecho' }, { rep: 'igreja', v: -1 }],
      op: [
        { t: 'Dizer os nomes junto com ela', teste: { per: 'religiao', cd: 13 }, ok: 'inteira', falha: 'pregos' },
        { t: 'Segurar a mão dela, sem conseguir dizer nada', ir: 'pregos' }
      ]
    },
    inteira: {
      txt: ['Peste. Velhice. Cinza. Desalento. Maré. No nono nome, a voz de Ilvane some, e é {ator} quem diz o décimo, sem saber como sabe: a palavra para aquilo que ninguém lembra.', 'Alguma coisa fecha, muito longe. Ilvane fica quieta de um jeito que nenhum morto de Vaelmor fica. Foi inteira.'],
      fx: [{ flag: 'h_ilvane_inteira' }, { log: 'A Irmã Ilvane morreu na noite da traição. Foi inteira.' }],
      op: [
        { t: 'Fechar os olhos dela', fim: true },
        { t: 'Sair para o brejo, atrás de Corvin, com o rosto molhado', cena: 'h_t_brejo' }
      ]
    },
    pregos: {
      txt: ['Os nomes não chegam ao fim. A mão de Ilvane afrouxa no nono. E então, depois de um tempo longo demais, os dedos dela se fecham de novo, sozinhos, devagar.', 'Nádia pega o martelo e os pregos da caixa da cozinha. Ninguém pede que ela faça isso. Ninguém consegue impedir. Ela crava os dois pregos nos tornozelos de Ilvane chorando alto, e depois vira o corpo de bruços com cuidado, como se ainda pudesse machucar.'],
      fx: [{ log: 'A Irmã Ilvane morreu na noite da traição. Não foi inteira.' }],
      op: [
        { t: 'Ajudar Nádia a cavar a cova', fx: [{ dias: 1 }], fim: true },
        { t: 'Sair para o brejo, atrás de Corvin', cena: 'h_t_brejo' }
      ]
    }
  }
});

C.cena('h_t_enfermaria', {
  t: 'A Enfermaria em Chamas',
  nos: {
    ini: {
      txt: [
        'A palha da enfermaria pega fogo como papel. Os doentes que não andam gritam nos catres. Nádia arrasta um velho pelos braços, sozinha, com o hábito fumegando.',
        'Na porta, Corvin para, com o badalo contra o peito, e olha o fogo. "Sem sangue", repete, baixinho, para ninguém. Depois os corvos o cobrem e ele some no brejo.'
      ],
      op: [
        { t: 'Tirar os doentes do fogo', teste: { per: 'atletismo', cd: 14, quem: 'grupo' }, ok: 'salvos', falha: 'meio' },
        { t: 'Correr atrás de Corvin e deixar o fogo para Nádia', fx: [{ flag: 'h_t_desfecho' }, { flag: 'h_enfermaria_queimou' }, { rep: 'igreja', v: -2 }], cena: 'h_t_brejo' }
      ]
    },
    salvos: {
      txt: ['Vocês entram e saem da fumaça muitas vezes, com gente nos braços e nas costas, até não haver mais ninguém lá dentro. A enfermaria queima até o chão. Os doentes estão todos na horta, tossindo, vivos. Nádia senta no meio deles e ri e chora ao mesmo tempo.'],
      fx: [{ flag: 'h_t_desfecho' }, { dano: '2d6', t: 'fogo', em: 'todos' }, { rep: 'igreja', v: 2 }, { xp: 300 }],
      op: [
        { t: 'Sentar com Nádia na horta', fim: true },
        { t: 'Olhar para o brejo, onde Corvin sumiu', fim: true }
      ]
    },
    meio: {
      txt: ['A fumaça vence. Vocês tiram oito do fogo. Os outros ficam. Nádia conta os que saíram em voz alta, várias vezes, como se a conta pudesse mudar.'],
      fx: [{ flag: 'h_t_desfecho' }, { dano: '2d6', t: 'fogo', em: 'todos' }, { rep: 'igreja', v: 1 }],
      op: [
        { t: 'Ficar com os sobreviventes', fim: true },
        { t: 'Ir atrás de Corvin, com o cheiro de fumaça na roupa', cena: 'h_t_brejo' }
      ]
    }
  }
});

C.cena('h_t_brejo', {
  t: 'O Brejo à Noite',
  nos: {
    ini: {
      txt: ['O caminho do brejo atrás da abadia está cheio de lanternas apagadas. Pegadas de muitos pés na lama, todas indo para a água. Na margem, entre os juncos, a retaguarda da Ordem espera: sineiros com sinos desamarrados e cultistas de capuz, de costas para os barcos que se afastam na névoa.'],
      op: [
        { t: 'Atravessar a retaguarda', luta: { inim: [['sineiro', 2], ['cultista', 3]], ok: 'margem', fuga: 'perdido', titulo: 'A margem do brejo' } },
        { t: 'Contornar pelos juncos, em silêncio', teste: { per: 'furtividade', cd: 15, quem: 'grupo' }, ok: 'margem', falha: 'cercados' }
      ]
    },
    cercados: {
      txt: ['Um junco estala. Os sineiros se viram ao mesmo tempo, como uma só cabeça.'],
      op: [
        { t: 'Lutar', luta: { inim: [['sineiro', 2], ['cultista', 3]], ok: 'margem', fuga: 'perdido', titulo: 'A margem do brejo' } },
        { t: 'Recuar para a abadia', ir: 'perdido' }
      ]
    },
    margem: {
      txt: [
        'Na beira da água, o último barco já está longe, uma sombra na névoa. Corvin está de pé na popa, com os corvos em volta. Ele vê vocês na margem e levanta a mão, como quem se despede de amigos num cais.',
        '"Não venham atrás de mim", diz, e a voz chega clara pela água. "Se vierem, venham fortes. E venham inteiros." O barco some.'
      ],
      extra: [
        { se: { flag: 'h_ilvane_morreu_so' }, txt: 'Quando vocês voltam à abadia, já de madrugada, Nádia está sentada no chão da cozinha ao lado de Ilvane, com o martelo no colo. Ninguém estava lá quando ela morreu. Só a noviça.' },
        { se: { flag: 'h_ilvane_morta' }, txt: 'Na água preta do brejo, por um instante, vocês veem refletido o rosto de Corvin chorando. Depois a névoa fecha.' }
      ],
      fx: [{ xp: 200 }],
      op: [
        { t: 'Procurar rastros na margem', teste: { per: 'sobrevivencia', cd: 14 }, ok: 'rastro', falha: 'sem_rastro' },
        { t: 'Gritar de volta para a névoa', fim: true },
        { t: 'Voltar para a abadia em silêncio', fim: true }
      ]
    },
    rastro: {
      txt: ['Na lama da margem, um cultista morto tem um papel no punho fechado: uma lista de compras da Ordem, em letra pequena e redonda. "Bronze: Posto da Brasa. Corda nova: Encruzilhada. Travessia: perguntar na Ponte Partida."'],
      fx: [{ flag: 'h_lista_ordem' }, { missao: 'h_sino_roubado', etapa: 0 }],
      op: [
        { t: 'Guardar a lista', fim: true },
        { t: 'Ler a lista mais uma vez, reconhecendo a letra', fim: true }
      ]
    },
    sem_rastro: {
      txt: ['A lama da margem não diz nada. A névoa engoliu tudo.'],
      op: [
        { t: 'Voltar para a abadia', fim: true },
        { t: 'Ficar olhando a água até o amanhecer', fx: [{ dias: 1 }], fim: true }
      ]
    },
    perdido: {
      txt: ['Vocês recuam. Quando a retaguarda se retira, os barcos já sumiram na névoa, e o brejo volta a ser só brejo.'],
      op: [
        { t: 'Voltar para a abadia', fim: true },
        { t: 'Jurar em voz alta que vão encontrá-lo', fim: true }
      ]
    }
  }
});

/* =====================================================================
   DEPOIS DA TRAIÇÃO: A ABADIA E O MOINHO
   ===================================================================== */
C.acao('moinho_corvos', { t: 'Entrar no moinho vazio', cena: 'h_moinho_vazio', se: { flag: 'ato2' }, uma: true, ico: 'porta' });

C.cena('h_moinho_vazio', {
  t: 'O Moinho sem Corvos',
  nos: {
    ini: {
      txt: [
        'O Moinho dos Corvos parou de girar. Pela primeira vez desde que alguém lembra, as pás estão quietas. Lá dentro, a mó, o fogão frio, uma panela com mingau seco. Os corvos sumiram todos. Quase todos: numa viga baixa, um corvo magro e sozinho olha para vocês.',
        'Na mesa, presa debaixo de uma tigela, uma carta com o nome de vocês.'
      ],
      op: [
        { t: 'Ler a carta', ir: 'carta' },
        { t: 'Revirar o moinho atrás de pistas', teste: { per: 'investigacao', cd: 14 }, ok: 'pistas', falha: 'pistas_falha' }
      ]
    },
    carta: {
      txt: [
        '"Vocês vão entrar aqui, porque são vocês. Comam o que tiver na despensa: o mel é bom, o queijo eu não garanto.',
        'Não tenho como pedir desculpa por uma coisa que eu faria de novo. Então peço outra coisa: não se odeiem por não terem visto. Eu tive oito anos para aprender a esconder, e vocês só tiveram uns meses para aprender a me conhecer.',
        'Cuidem de quem ficou na abadia. Eu queria que ninguém sangrasse. Mas eu queria tanta coisa.',
        'Se vierem, venham fortes. C."'
      ],
      extra: [{ se: { flag: 'h_ilvane_morta' }, txt: 'Embaixo, com tinta mais fresca e letra torta, uma linha a mais: "Soube de Ilvane. Diga a ela que eu..." E nada depois. Só uma mancha onde a pena parou.' }],
      op: [
        { t: 'Rasgar a carta', fim: true },
        { t: 'Guardar a carta', fx: [{ flag: 'h_carta_corvin' }], fim: true },
        { t: 'Revirar o moinho atrás de pistas', teste: { per: 'investigacao', cd: 14 }, ok: 'pistas', falha: 'pistas_falha' }
      ]
    },
    pistas: {
      txt: [
        'No andar de cima, onde os corvos dormiam, vocês acham uma caixa de lata. Dentro, desenhos de criança: um farol aceso, um caranguejo de chapéu, um homem magro com um sino na mão, de mãos dadas com uma menina de cabelo de palha. No verso de cada um, na letra de Corvin, a data de uma lua nova.',
        'Embaixo dos desenhos, um mapa rasgado. Do centro do mundo, entre a Ponte Partida e a Estalagem do Meio-Caminho, sai um círculo marcado a carvão, com uma palavra: "Limiar".'
      ],
      fx: [{ flag: 'h_mapa_limiar' }, { soma: 'h_pistas', v: 1 }, { missao: 'h_sino_roubado', etapa: 1 }],
      op: [
        { t: 'Levar o mapa', fim: true },
        { t: 'Levar os desenhos também', fx: [{ flag: 'h_desenhos_lira' }], fim: true },
        { t: 'Deixar os desenhos onde estão e levar só o mapa', fim: true }
      ]
    },
    pistas_falha: {
      txt: ['Farinha, penas, panelas. Corvin não deixou nada para trás que não quisesse deixar.'],
      op: [
        { t: 'Ler a carta', ir: 'carta' },
        { t: 'Ir embora', fim: true }
      ]
    }
  }
});

C.acao('abadia_ilvane', { t: 'Velar o túmulo da Irmã Ilvane', cena: 'h_abadia_tumulo', se: [{ flag: 'ato2' }, { flag: 'h_ilvane_morta' }, { semFlag: 'h_vigilia' }], ico: 'caveira' });

C.cena('h_abadia_tumulo', {
  t: 'A Vigília',
  nos: {
    ini: {
      txt: [
        'Ilvane está enterrada atrás da horta, entre as ervas amargas que ela plantou. Nádia pôs uma pedra sem nome e, em cima, as contas de osso que a irmã usava, porque ninguém teve coragem de guardá-las.',
        'As irmãs velhas dizem que quem passa uma noite inteira velando um túmulo da Morte Una, sem dormir e sem falar, recebe um pouco da paz que o morto encontrou. Se o morto encontrou alguma.'
      ],
      extra: [
        { se: { flag: 'h_ilvane_inteira' }, txt: 'Ela foi inteira. Os tornozelos dela não têm prego.' },
        { se: { nao: { flag: 'h_ilvane_inteira' } }, txt: 'Debaixo da terra, de bruços, os tornozelos dela têm dois pregos. Nádia não dorme desde aquela noite.' }
      ],
      op: [
        { t: 'Velar a noite inteira, sem dormir e sem falar', teste: { sv: 'con', cd: 13 }, ok: 'paz', falha: 'sono' },
        { t: 'Deixar uma flor de brejo e ir embora', fx: [{ rep: 'igreja', v: 1 }], fim: true }
      ]
    },
    paz: {
      txt: ['A noite é comprida e fria. Pela madrugada, {ator} sente uma coisa estranha: um peso que sai do peito, como uma mão que se abre. De manhã, Nádia encontra {ator} ajoelhado, com o rosto em paz.', 'Ela entrega as contas de osso. "Ela ia querer que ficassem com quem ficou acordado."'],
      fx: [{ flag: 'h_vigilia' }, { dom: 'paz_tumulo', em: 'ator' }, { item: 'h_contas_ilvane' }],
      op: [
        { t: 'Aceitar as contas', fim: true },
        { t: 'Rezar uma última vez antes de partir', fim: true }
      ]
    },
    sono: {
      txt: ['O sono vence antes do amanhecer. {ator} acorda com o sol no rosto e Nádia jogando uma manta por cima. "Ela também dormia nas vigílias", diz a noviça. "Sempre." Ela entrega as contas de osso assim mesmo.'],
      fx: [{ flag: 'h_vigilia' }, { item: 'h_contas_ilvane' }],
      op: [
        { t: 'Agradecer', fim: true },
        { t: 'Prometer voltar para tentar de novo', fim: true }
      ]
    }
  }
});

C.acao('abadia_ilvane', { t: 'Conversar com Ilvane sobre Corvin', cena: 'h_ilvane_depois', se: [{ flag: 'ato2' }, H4_ILVANE, { semFlag: 'h_ilvane_depois' }], ico: 'fala' });

C.cena('h_ilvane_depois', {
  t: 'O Que Sobrou',
  nos: {
    ini: {
      txt: [
        'Ilvane trabalha como sempre, só que mais devagar, com a mão no flanco de vez em quando. A cozinha foi lavada. A cadeira de Corvin continua na mesa. Ninguém tirou.',
        '"Eu sei o que vocês vão perguntar", diz ela. "Se eu sabia. Não. Se eu desconfiava. Às vezes. Se eu ainda gosto dele." Ela torce o pano. "Sim. É isso que mais me dá raiva."'
      ],
      op: [
        { t: 'Perguntar se ainda dá para salvá-lo', ir: 'salvar' },
        { t: 'Perguntar o que ela acha que acontece se o Sino tocar', ir: 'sino' }
      ]
    },
    salvar: {
      txt: ['"Salvar?" Ilvane pensa. "Corvin não está perdido. Está decidido. É diferente." Ela olha pela janela, para o lado do mar. "Ele faz tudo isso por uma menina que morreu. Só uma menina poderia fazer ele parar. E ela não está aqui."'],
      extra: [{ se: { item: 'perola_lira' }, txt: 'Vocês mostram a pérola. Ilvane escuta a frase de Lira duas vezes. Depois fecha a mão de vocês em volta dela, com força. "Então ela está aqui", diz. "Não percam isso. Por nada."' }],
      op: [
        { t: 'Perguntar sobre o Sino', ir: 'sino' },
        { t: 'Agradecer e partir', fx: [{ flag: 'h_ilvane_depois' }], fim: true }
      ]
    },
    sino: {
      txt: ['"Minha fé diz que um sino que os dez pedaços escutem juntos pode juntar a Morte de novo", diz Ilvane. "A Ordem diz que pode acabar com tudo. Talvez as duas coisas sejam a mesma coisa vista de lados diferentes." Ela aperta o pano. "Ou talvez tenha uma terceira coisa lá no alto, que ninguém nunca viu, esperando alguém tocar."'],
      fx: [{ soma: 'h_saber', v: 1 }],
      op: [
        { t: 'Perguntar que terceira coisa', ir: 'terceira' },
        { t: 'Agradecer e partir', fx: [{ flag: 'h_ilvane_depois' }], fim: true }
      ]
    },
    terceira: {
      txt: ['"O décimo pedaço", diz Ilvane, baixo. "O que ninguém lembra. As dez mãos da porta das catacumbas: a décima está vazia. Eu sempre achei que era porque ninguém sabia o que desenhar. Agora acho que é porque ele apaga o que encostam nele." Ela estremece. "Se ele estiver no alto daquela torre, Corvin não está falando com a filha."'],
      fx: [{ flag: 'h_sabe_decimo' }, { flag: 'h_ilvane_depois' }],
      op: [
        { t: 'Guardar o aviso', fim: true },
        { t: 'Pedir que ela reze por vocês', fim: true }
      ]
    }
  }
});

/* =====================================================================
   A PERSEGUIÇÃO: TRÊS PISTAS
   ===================================================================== */
C.acao('encruzilhada', { t: 'Examinar os quatro enforcados de túnica cinzenta', cena: 'h_pista_forca', se: [{ flag: 'ato2' }, { semFlag: 'h_pista1' }], ico: 'caveira' });

C.cena('h_pista_forca', {
  t: 'A Forca de Quatro Braços',
  nos: {
    ini: {
      txt: [
        'Na forca de quatro braços da Encruzilhada, pendem quatro homens de túnica cinzenta, um em cada braço. Cada um tem um sino de latão enfiado na boca, como uma mordaça. Estão mortos há dias e ainda se mexem, porque nada morre direito.',
        'Uma placa de madeira, pregada no poste: "Quiseram tocar antes da hora. A hora é minha."'
      ],
      op: [
        { t: 'Tirar o sino da boca de um deles e fazê-lo falar', teste: { per: 'intimidacao', cd: 14 }, ok: 'fala', falha: 'nao_fala' },
        { t: '[Conhece os dez nomes] Dar a um deles a morte inteira', se: [{ flag: 'h_viu_morte_inteira' }, { flag: 'h_ilvane_dez' }], teste: { per: 'religiao', cd: 15 }, ok: 'inteiro', falha: 'nao_fala' },
        { t: 'Procurar rastros em volta da forca', teste: { per: 'sobrevivencia', cd: 14 }, ok: 'rastros', falha: 'emboscada' }
      ]
    },
    fala: {
      txt: ['O enforcado cospe o sino e sangue velho. "Ele foi para o fogo", diz, com a garganta quebrada. "Buscar bronze. O Sino lá em cima está rachado. Precisa de bronze de cidade morta para fechar a rachadura. Qal-Vitra." Ele ri. "A gente queria tocar agora. Ele disse que ainda faltava. Faltava o quê? Ele não disse."'],
      fx: [{ flag: 'h_pista1' }, { soma: 'h_pistas', v: 1 }, { missao: 'h_sino_roubado', etapa: 1 }, { xp: 300 }],
      op: [
        { t: 'Recolocar o sino na boca dele', ir: 'emboscada' },
        { t: 'Cortar a corda e deixá-lo cair', ir: 'emboscada' }
      ]
    },
    nao_fala: {
      txt: ['O enforcado só geme e morde o sino de latão até os dentes quebrarem. Atrás de vocês, a estrada fica cheia de capuzes.'],
      op: [
        { t: 'Virar e lutar', luta: { inim: [['sineiro', 2], ['sepulcral', 2]], ok: 'emboscada_ok', fuga: 'fuga', titulo: 'A Encruzilhada da Forca' } },
        { t: 'Correr para a estrada do leste', ir: 'fuga' }
      ]
    },
    inteiro: {
      txt: ['{ator} segura a mão gelada do enforcado e diz os dez nomes, como Ilvane dizia, um por um. No décimo, o homem para. De verdade. Os outros três enforcados param de se mexer também, como se tivessem ouvido.', 'No bolso do morto, um bilhete de Corvin: "Bronze em Qal-Vitra. Travessia na Ponte Partida. Paciência."'],
      fx: [{ flag: 'h_pista1' }, { soma: 'h_pistas', v: 1 }, { missao: 'h_sino_roubado', etapa: 1 }, { rep: 'igreja', v: 1 }, { xp: 400 }],
      op: [
        { t: 'Guardar o bilhete', ir: 'emboscada' },
        { t: 'Rezar pelos outros três', ir: 'emboscada' }
      ]
    },
    rastros: {
      txt: ['As pegadas na lama da Encruzilhada são muitas e vão para o leste e para o sul: carroças pesadas, com rodas fundas. Carregam metal. E, no meio delas, as marcas de um par de botas de sola remendada que vocês conhecem bem.'],
      fx: [{ flag: 'h_pista1' }, { soma: 'h_pistas', v: 1 }, { missao: 'h_sino_roubado', etapa: 1 }, { xp: 300 }],
      op: [
        { t: 'Seguir o rastro por um tempo', ir: 'emboscada' },
        { t: 'Anotar a direção e voltar', ir: 'emboscada' }
      ]
    },
    emboscada: {
      txt: ['Da vala ao lado da estrada levantam-se dois sineiros e dois mortos de armadura enferrujada, soldados que juraram alguma coisa e continuam cumprindo. A Ordem deixou guardas para os seus enforcados.'],
      op: [
        { t: 'Lutar', luta: { inim: [['sineiro', 2], ['sepulcral', 2]], ok: 'emboscada_ok', fuga: 'fuga', titulo: 'A Encruzilhada da Forca' } },
        { t: 'Lutar de costas para a forca', luta: { inim: [['sineiro', 2], ['sepulcral', 2]], ok: 'emboscada_ok', fuga: 'fuga', titulo: 'A Encruzilhada da Forca' } }
      ]
    },
    emboscada_ok: {
      txt: ['Os guardas caem na lama da Encruzilhada, debaixo dos quatro enforcados. Um dos sineiros, morrendo, aponta para o sul. "Fogo", diz. E ri até parar.'],
      fx: [{ flag: 'h_pista1' }, { soma: 'h_pistas', v: 1 }, { missao: 'h_sino_roubado', etapa: 1 }],
      op: [
        { t: 'Seguir para o sul', fim: true },
        { t: 'Cortar as cordas dos quatro enforcados antes de ir', fx: [{ rep: 'povo', v: 1 }], fim: true }
      ]
    },
    fuga: {
      txt: ['Vocês fogem pela estrada do leste. Atrás, os sinos de latão tocam, e os quatro enforcados balançam no ritmo.'],
      op: [
        { t: 'Voltar outro dia', fim: true },
        { t: 'Seguir viagem', fim: true }
      ]
    }
  }
});

C.acao('posto_brasa', { t: 'Perguntar aos catadores quem compra bronze derretido', cena: 'h_pista_fundicao', se: [{ flag: 'ato2' }, { semFlag: 'h_pista2' }], ico: 'luta' });

C.cena('h_pista_fundicao', {
  t: 'A Fundição de Qal-Vitra',
  nos: {
    ini: {
      txt: [
        'No Posto da Brasa, todo catador tem uma história de bronze. Há semanas, gente de túnica cinzenta paga o dobro por qualquer pedaço de sino derretido das ruínas de Qal-Vitra. Carregam em carroças para dentro da cidade queimada, e não voltam com as carroças.',
        'Um catador sem as duas orelhas, que o fogo comeu, aceita guiar vocês por umas moedas. "Montaram uma fundição na praça do mercado velho", diz. "Lá o fogo nunca apaga. Bom para derreter. Ruim para quem respira."'
      ],
      op: [
        { t: 'Pagar o guia e entrar nas ruínas', se: { ouro: 5 }, fx: [{ ouro: -5 }], ir: 'ruinas' },
        { t: 'Entrar nas ruínas sozinhos', teste: { per: 'sobrevivencia', cd: 15, quem: 'melhor' }, ok: 'ruinas', falha: 'ruinas_mal' },
        { t: 'Ameaçar o catador para que guie de graça', teste: { per: 'intimidacao', cd: 12 }, ok: 'ruinas', falha: 'ruinas_mal' }
      ]
    },
    ruinas_mal: {
      txt: ['Qal-Vitra é um labirinto de vidro derretido e brasa. Vocês se perdem duas vezes, e o chão estala e cede debaixo de alguém, que cai até o joelho num poço de cinza viva.'],
      fx: [{ dano: '3d6', t: 'fogo', em: 'aleatorio' }],
      op: [
        { t: 'Continuar seguindo o cheiro de metal', ir: 'ruinas' },
        { t: 'Seguir os gritos dos queimados até a praça', ir: 'ruinas' }
      ]
    },
    ruinas: {
      txt: [
        'Na praça do mercado velho de Qal-Vitra, um forno de pedra construído às pressas ruge, alimentado pelo próprio fogo da cidade. Em volta, sineiros e um homem de manto bordado, com as mãos acesas de magia, despejam bronze derretido num molde de barro do tamanho de uma carroça. Mortos em chamas, cidadãos que queimam há trezentos anos, carregam os baldes, mansos como bois.',
        'O molde tem a forma de uma placa curva. Um remendo. Para fechar a rachadura de um sino muito grande.'
      ],
      op: [
        { t: 'Atacar a fundição', luta: { inim: [['sineiro', 2], ['inquieto_chamas', 2], ['mago_inimigo', 1]], ok: 'vitoria', fuga: 'perdeu', titulo: 'A fundição de Qal-Vitra' } },
        { t: 'Quebrar o molde antes que o bronze esfrie', teste: { per: 'atletismo', cd: 16 }, ok: 'molde', falha: 'molde_falha' },
        { t: 'Esperar escondido e seguir a carroça quando sair', teste: { per: 'furtividade', cd: 15, quem: 'grupo' }, ok: 'seguir', falha: 'perdeu_luta' }
      ]
    },
    molde: {
      txt: ['{ator} corre pelo meio dos baldes e dá com o corpo inteiro no molde de barro. Ele racha, tomba, e o bronze derretido escorre pelo chão da praça num rio laranja. Os sineiros gritam como se tivessem perdido um filho.'],
      fx: [{ dano: '2d6', t: 'fogo', em: 'ator' }, { flag: 'h_molde_quebrado' }],
      op: [
        { t: 'Lutar contra os que sobraram', luta: { inim: [['sineiro', 1], ['inquieto_chamas', 2], ['mago_inimigo', 1]], ok: 'vitoria', fuga: 'perdeu', titulo: 'A fundição de Qal-Vitra' } },
        { t: 'Fugir antes que o fogo pegue em vocês', ir: 'fugiram_molde' }
      ]
    },
    molde_falha: {
      txt: ['O molde é mais pesado do que parece. {ator} bate nele e quica para trás, com a manga em chamas. Todos os rostos da praça se viram.'],
      fx: [{ dano: '2d6', t: 'fogo', em: 'ator' }],
      op: [
        { t: 'Lutar', luta: { inim: [['sineiro', 2], ['inquieto_chamas', 2], ['mago_inimigo', 1]], ok: 'vitoria', fuga: 'perdeu', titulo: 'A fundição de Qal-Vitra' } },
        { t: 'Fugir pelas ruas em brasa', ir: 'perdeu' }
      ]
    },
    fugiram_molde: {
      txt: ['Vocês fogem pelas ruas de vidro, com os sineiros gritando atrás. Atrás de vocês, o bronze derramado endurece no chão da praça, inútil. A Ordem vai ter que começar de novo.'],
      fx: [{ flag: 'h_pista2' }, { soma: 'h_pistas', v: 1 }, { missao: 'h_sino_roubado', etapa: 1 }, { xp: 400 }],
      op: [
        { t: 'Voltar ao Posto da Brasa', fim: true },
        { t: 'Olhar para trás uma última vez', fim: true }
      ]
    },
    vitoria: {
      txt: ['A fundição está calada. O mago de manto bordado está caído com as mãos ainda soltando faíscas. Na mesa de trabalho, vocês acham ordens de compra, um mapa do caminho para o centro do mundo e uma carta, dobrada, com o nome de vocês.', '"Se chegaram aqui, são fortes", diz a carta, na letra de Corvin. "Ótimo. Vão precisar ser. Não destruam tudo: os catadores daqui ganharam mais com a Ordem neste mês do que em dez anos. C."'],
      fx: [{ flag: 'h_pista2' }, { flag: 'h_molde_quebrado' }, { soma: 'h_pistas', v: 1 }, { missao: 'h_sino_roubado', etapa: 1 }, { xp: 600 }],
      op: [
        { t: 'Destruir o forno assim mesmo', fx: [{ rep: 'povo', v: -1 }], fim: true },
        { t: 'Deixar o forno para os catadores', fx: [{ rep: 'povo', v: 1 }], fim: true }
      ]
    },
    seguir: {
      txt: ['Quando o remendo esfria, quatro mortos em chamas o carregam numa carroça para fora de Qal-Vitra, pela estrada do norte. Vocês seguem de longe por meio dia, até a carroça entrar numa névoa estranha, sem cor, entre a Ponte Partida e a Estalagem do Meio-Caminho, e simplesmente sumir.', 'O remendo chegou ao destino. Mas agora vocês sabem onde fica o destino.'],
      fx: [{ flag: 'h_pista2' }, { soma: 'h_pistas', v: 1 }, { missao: 'h_sino_roubado', etapa: 1 }, { sino: 1 }, { xp: 400 }],
      op: [
        { t: 'Marcar o lugar no mapa', fim: true },
        { t: 'Tentar entrar na névoa', ir: 'nevoa' }
      ]
    },
    nevoa: {
      txt: ['Dentro da névoa, por um instante, {ator} esquece o próprio nome. Depois o nome volta, e {ator} está de novo do lado de fora, sem saber como. O caminho ainda não está aberto para vocês.'],
      op: [
        { t: 'Recuar', fim: true },
        { t: 'Repetir o próprio nome em voz alta até ter certeza', fim: true }
      ]
    },
    perdeu_luta: {
      txt: ['Um morto em chamas tropeça em vocês no esconderijo e grita. A fundição inteira se vira.'],
      op: [
        { t: 'Lutar', luta: { inim: [['sineiro', 2], ['inquieto_chamas', 2], ['mago_inimigo', 1]], ok: 'vitoria', fuga: 'perdeu', titulo: 'A fundição de Qal-Vitra' } },
        { t: 'Fugir', ir: 'perdeu' }
      ]
    },
    perdeu: {
      txt: ['Vocês saem de Qal-Vitra sangrando e chamuscados. Atrás, o remendo esfria inteiro, e no dia seguinte uma carroça o leva para o norte. Em algum lugar no centro do mundo, um sino muito grande deixa de estar rachado.'],
      fx: [{ flag: 'h_pista2' }, { soma: 'h_pistas', v: 1 }, { missao: 'h_sino_roubado', etapa: 1 }, { sino: 1 }],
      op: [
        { t: 'Voltar ao Posto da Brasa e tratar as queimaduras', fim: true },
        { t: 'Praguejar contra Corvin e contra o fogo', fim: true }
      ]
    }
  }
});

C.acao('ponte_partida', { t: 'Pagar para ouvir o que o homem da mesa viu do outro lado', cena: 'h_pista_ponte', se: [{ flag: 'ato2' }, { semFlag: 'h_pista3' }], ico: 'olho' });

C.cena('h_pista_ponte', {
  t: 'O Homem da Ponte Partida',
  nos: {
    ini: {
      txt: [
        'Na metade que restou da Ponte Partida, sobre o rio vermelho, um homem magro sentado a uma mesa de cozinha cobra para contar o que viu do outro lado. Tem os olhos claros demais e um sorriso que não muda nunca.',
        '"Eu vi o outro lado", diz. "O lado que não aparece no mapa. Uma ferida redonda na terra. Uma torre de ossos. E gente de cinza subindo, cantando." Ele estende a mão. "O preço é uma moeda de ouro. Ou uma lembrança, se preferirem. Eu aceito lembrança. Coleciono."'
      ],
      op: [
        { t: 'Pagar com ouro', se: { ouro: 10 }, fx: [{ ouro: -10 }], ir: 'conta' },
        { t: 'Pagar com uma lembrança', ir: 'lembranca' },
        { t: 'Observar o homem com atenção', teste: { per: 'intuicao', cd: 14, quem: 'melhor' }, ok: 'vazio', falha: 'lembranca' }
      ]
    },
    vazio: {
      txt: ['{ator} percebe o que ele é. Um Vazio de Sahrim: alguém que pagou tributo de memória demais e ficou oco. Ele não lembra o próprio nome, nem a cidade onde nasceu. Mas lembra do outro lado, porque é a única coisa que ninguém tirou dele, porque ninguém mais quis.', 'Ele não coleciona lembranças por cobiça. Coleciona para ter alguma.'],
      fx: [{ flag: 'h_vazio_ponte' }],
      op: [
        { t: 'Dar a ele uma lembrança por piedade', ir: 'lembranca' },
        { t: 'Pagar com ouro', se: { ouro: 10 }, fx: [{ ouro: -10 }], ir: 'conta' },
        { t: 'Contar a ele uma história em troca, em vez de dar uma lembrança', teste: { per: 'atuacao', cd: 13 }, ok: 'conta', falha: 'lembranca' }
      ]
    },
    lembranca: {
      txt: ['O homem segura as mãos de {ator} por cima da mesa. Não dói. É como acordar de um sonho bom e não conseguir lembrar do que era. Uma tarde de infância, um rosto, o gosto de alguma comida: some. No lugar, fica uma coisa leve e estranha, como espaço numa mochila.', 'O homem sorri, e por um instante o sorriso muda. "Que bonito", diz. "Obrigado."'],
      fx: [{ dom: 'memoria_doada', em: 'ator' }],
      op: [
        { t: 'Ouvir o que ele tem a contar', ir: 'conta' },
        { t: 'Tentar lembrar o que foi que deu', ir: 'conta' }
      ]
    },
    conta: {
      txt: [
        '"Entre a ponte e a Estalagem do Meio-Caminho há uma névoa sem cor", diz o homem. "Ninguém entra. Ninguém vê. Ela só abre quando o mundo está fraco o bastante, ou quando quem atravessa já esqueceu coisa suficiente para não ser barrado."',
        '"Lá dentro é a ferida onde a Morte foi cortada. No meio, a torre. No alto, o Sino. E no Sino, um homem com corvos, esperando." Ele inclina a cabeça. "E mais alguém. Alguém que eu não consigo lembrar, por mais que tente. Toda vez que penso nele, esqueço onde estava pensando."'
      ],
      fx: [{ flag: 'h_pista3' }, { soma: 'h_pistas', v: 1 }, { missao: 'h_sino_roubado', etapa: 1 }, { xp: 400 }],
      op: [
        { t: 'Perguntar quando a névoa vai abrir', ir: 'quando' },
        { t: 'Agradecer e partir', fim: true }
      ]
    },
    quando: {
      txt: ['"Quando o Sino estiver pronto, e vocês também", diz o homem. "A névoa sabe esperar. Eu sei esperar. Tudo que não lembra sabe esperar." Ele volta a sorrir o sorriso que não muda. "Fiquem fortes. Ou esqueçam bastante."'],
      op: [
        { t: 'Partir', fim: true },
        { t: 'Deixar uma moeda na mesa dele, sem pedir nada', se: { ouro: 1 }, fx: [{ ouro: -1 }], fim: true },
        { t: 'Olhar para o outro lado do rio, onde a ponte acaba', fim: true }
      ]
    }
  }
});

C.evento({ id: 'h_ev_peregrinos', reg: '*', p: 2, se: [{ flag: 'ato2' }, { semFlag: 'ato3' }, { nivel: 6 }], cena: 'h_ev_peregrinos', uma: true });

C.cena('h_ev_peregrinos', {
  t: 'Os Peregrinos do Sino',
  nos: {
    ini: {
      txt: [
        'Pela estrada vem uma procissão: uns cinquenta homens e mulheres de túnica cinzenta, descalços, tocando sinos pequenos. Velhos, mães com os ossos dos filhos em sacos, soldados sem braço. Cantam uma canção sem letra e caminham para o centro do mundo.',
        'Dois sineiros armados guiam a fila. Uma velha sai da procissão e segura a mão de {lider}. "Vem com a gente, filho", diz. "Lá no fim não dói mais."'
      ],
      fx: [{ flag: 'h_ev_peregrinos_viu' }],
      op: [
        { t: 'Atacar os sineiros e dispersar a procissão', luta: { inim: [['sineiro', 2], ['cultista', 4]], ok: 'dispersa', fuga: 'passam', titulo: 'A procissão' } },
        { t: 'Tentar convencer alguns a voltar para casa', teste: { per: 'persuasao', cd: 15 }, ok: 'convence', falha: 'passam' },
        { t: 'Deixar a procissão passar', ir: 'passam' }
      ]
    },
    dispersa: {
      txt: ['Os sineiros caem. A procissão para, confusa. Alguns peregrinos fogem para o mato. Outros sentam na estrada e choram. A velha volta a segurar a mão de {lider}. "Por que vocês fizeram isso?", pergunta, sem raiva. "A gente só queria parar de doer."'],
      fx: [{ rep: 'sino', v: -1 }, { xp: 200 }],
      op: [
        { t: 'Dizer que a dor passa', fim: true },
        { t: 'Não ter resposta', fim: true }
      ]
    },
    convence: {
      txt: ['As palavras de {ator} pegam em alguns. Uma mãe larga o saco de ossos na beira da estrada e volta pelo caminho de onde veio, devagar. Depois um soldado sem braço. Depois mais três. O resto segue cantando.'],
      fx: [{ rep: 'povo', v: 1 }, { xp: 200 }],
      op: [
        { t: 'Ficar olhando os que voltaram', fim: true },
        { t: 'Seguir viagem', fim: true }
      ]
    },
    passam: {
      txt: ['A procissão passa por vocês como um rio passa por uma pedra. A canção sem letra fica no ar muito tempo depois que o último peregrino some na curva.'],
      op: [
        { t: 'Seguir viagem', fim: true },
        { t: 'Cantarolar a canção sem perceber', fim: true }
      ]
    }
  }
});

/* ---------- Rumores do Ato II ---------- */
C.rumor({ reg: ['brumafunda', 'vale_putrido', 'terra_magra'], txt: 'A Abadia da Morte Una foi atacada pela Ordem do Último Sino. Dizem que o sineiro do Moinho dos Corvos estava lá. Dizem que era ele quem mandava.', se: { flag: 'ato2' } });
C.rumor({ reg: '*', txt: 'Na Encruzilhada da Forca, penduraram quatro homens da própria Ordem do Último Sino, com sinos enfiados na boca. Ninguém da Lei de Ferro assinou a sentença.', se: [{ flag: 'ato2' }, { semFlag: 'h_pista1' }] });
C.rumor({ reg: ['cinzal', 'terra_magra', 'sahrim'], txt: 'Os catadores do Posto da Brasa estão ricos: gente de túnica cinzenta paga o dobro por bronze de sino derretido de Qal-Vitra.', se: [{ flag: 'ato2' }, { semFlag: 'h_pista2' }] });
C.rumor({ reg: ['planicie_rubra', 'terra_magra', 'brumafunda'], txt: 'O homem da mesa na Ponte Partida diz que agora vê o outro lado todas as noites. Cobra uma moeda ou uma lembrança para contar.', se: [{ flag: 'ato2' }, { semFlag: 'h_pista3' }] });
C.rumor({ reg: '*', txt: 'Procissões de túnica cinzenta andam pelas estradas, descalças, cantando para o centro do mundo. Quem entra na fila não volta.', se: [{ flag: 'ato2' }, { semFlag: 'ato3' }] });
