/* Crônicas de Vaelmor — os Mártires da Alva (prefixo mr_). Parte 4: Hua-Lin, a Escrivã do Selo (Jade), a Carta
   com os nomes dos mortos (os da Alva crescem) e a volta dos mártires antes da luta final (mr_voltam marca
   ser_misericordia, que traz o aliado ser_martir de js/chefes.js). O comum está em martires.js. */
'use strict';
C.arquivo('martires');

/* =====================================================================
   HUA-LIN, A ESCRIVÃ DO SELO (Jade): a Abadia, o Abrigo do Passo, o Sono Frio, o Tribunal dos Dez
   ===================================================================== */
const MR_HUA_VIVO = [{ semFlag: 'mr_hualin_morto' }, { semFlag: 'mr_hualin_salvo' }, { semFlag: 'mr_hualin_preso' }];
const MR_HUA_LACO = [{ flag: 'mr_hualin_conhecido' }, { semFlag: 'mr_hualin_sinal' }].concat(MR_HUA_VIVO);
const MR_HUA_MORRE = [{ flag: 'mr_hualin_morto' }, { flag: 'mr_hualin_testemunha' }, { soma: 'mr_mortos', v: 1 }, { soma: 'mr_testemunhos', v: 1 }, { missao: 'mr_hualin', etapa: 4 }];

/* --- conhecer: a escrivã que veio registrar os mortos de Brumafunda --- */
C.acao('abadia_ilvane', { t: 'Ver o que a mulher de óculos de cristal anota no pátio dos que levantaram', cena: 'mr_hualin_abadia', se: [{ flag: 'prologo_fim' }, { semFlag: 'mr_hualin_abadia' }, { semFlag: 'mr_hualin_sinal' }].concat(MR_HUA_VIVO), uma: true, ico: 'olho' });
C.cena('mr_hualin_abadia', {
  t: 'Tributários de Jade',
  nos: {
    ini: {
      txt: [
        'No pátio dos fundos da Abadia da Morte Una, as irmãs guardam os que levantaram depois de enterrados, amarrados com cuidado a estacas, para não machucarem ninguém nem a si mesmos, até alguém saber o que fazer com eles. Hoje há sete. E há uma mulher de manto de mandarim, com uma garça bordada no peito e óculos de cristal grossos, sentada num banquinho diante deles, com um rolo de papel no colo.',
        'Ela lê em voz alta, para cada morto, um processo: nome, aldeia, jeito de morrer, data. — Consta como tributário do Céu de Jade desde antes do fogo — diz a um morto que geme. — Ninguém atualizou o cadastro. Isso é uma vergonha administrativa. — O morto geme de novo. — Gemido não é resposta. E a sua concordância verbal, senhor, está errada desde a morte.',
        'Uma irmã da Abadia passa com uma bandeja de pão. A mulher de óculos tira um carimbo da manga e carimba o pão, por hábito.'
      ],
      extra: [{ se: { flag: 'mr_madrugada' }, txt: 'É a mulher de óculos da madrugada da Turfeira, a que leu a Carta corrigindo as vírgulas. Ela os vê, ajeita os óculos e faz uma reverência de exatamente o ângulo certo.' }],
      fx: [{ flag: 'mr_hualin_abadia' }],
      op: [
        { t: 'Perguntar por que ela carimbou o pão', ir: 'pao' },
        { t: 'Segurar a lamparina para ela ler', fx: [{ soma: 'mr_hualin_laco', v: 1 }], ir: 'encerra' },
        { t: 'Perguntar o que ela vai fazer com os sete', ir: 'encerra' }
      ]
    },
    pao: {
      txt: '— Para constar — diz ela, sem levantar os olhos. — Pão sem registro é pão que ninguém pode provar que comeu. — Depois, um pouco mais baixo: — E eu gosto do barulho. — Carimba o próprio papel, só para ouvir.',
      op: [
        { t: 'Rir', ir: 'encerra' },
        { t: 'Perguntar o que ela vai fazer com os sete', ir: 'encerra' }
      ]
    },
    encerra: {
      txt: [
        'A mulher de óculos levanta, vai até a estaca de uma velha morta que levantou na semana passada e lê o nome inteiro, devagar, com a pronúncia certa. Depois diz, só para a velha: — Vai em paz. — E assina o processo. Sem carimbo nenhum.',
        'A velha para de puxar a corda. Fecha a boca. Os joelhos dobram, devagar, e ela deita na terra do pátio, de costas, como quem chega em casa. Não levanta mais. A irmã da bandeja de pão deixa a bandeja cair.',
        '— Processo encerrado — diz a mulher, guardando a pena. — Sem o selo do trono, a sentença não vale. Mas o selo do trono não é a única coisa que vale, eu descobri. — Ela não explica o que mais vale.'
      ],
      op: [
        { t: 'Perguntar o que mais vale', ir: 'nome' },
        { t: 'Ajudar a deitar a velha direito, de mãos cruzadas', fx: [{ soma: 'mr_hualin_laco', v: 1 }], ir: 'nome' }
      ]
    },
    nome: {
      txt: [
        '— Uma Carta que eu li — diz ela, e mais nada sobre isso. Depois se apresenta, com a reverência certa: — Hua-Lin. Escrivã do selo, sexto grau, da Câmara dos que Esperam, no Ermo Branco. Lá os mortos ficam de pé esperando o tribunal que nunca vem, porque o trono está vazio e ninguém sela as sentenças.',
        '— Quero esvaziar a Câmara — diz, como quem fala de arrumar uma gaveta. — Um morto por dia. Até o último. Faltam onze mil e quatrocentos. — Pausa. — Vocês pronunciam "Brumafunda" com o acento errado.'
      ],
      fx: [{ flag: 'mr_hualin_conhecido' }, { descobre: 'm2_abrigo_passo' }, { xp: 30 }, { log: 'Hua-Lin, escrivã do selo da Câmara dos que Esperam, encerra os processos dos mortos de pé sem o selo do trono, e os mortos deitam.' }],
      op: [
        { t: 'Perguntar se ela não tem medo', ir: 'medo' },
        { t: 'Prometer visitá-la no Ermo', fim: true },
        { t: 'Corrigir a gramática dela, de brincadeira', ir: 'medo' }
      ]
    },
    medo: {
      txt: '— Tenho medo de decidir quando a regra falta — diz Hua-Lin, muito séria. — Nisso eu sou péssima. Por isso li a Carta tantas vezes: queria ver se era regra. — Ela enrola o papel. — Não é. É pior. É outra coisa. No Abrigo do Passo, subindo para o Ermo, eu copio os nomes da parede no caminho. Se passarem por lá, eu os registro com cargos que não existem. Abre porta.',
      op: [
        { t: 'Aceitar, rindo', fim: true },
        { t: 'Agradecer com uma reverência, quase no ângulo certo', fim: true }
      ]
    }
  }
});

/* --- o laço: o Abrigo do Passo e os cargos que não existem --- */
C.acao('m2_abrigo_passo', { t: 'Procurar a escrivã que copia os nomes da parede', cena: 'mr_hualin_abrigo', se: MR_HUA_LACO.concat([{ semFlag: 'mr_hualin_abrigo' }, { nivel: 4 }]), ico: 'fala' });
C.cena('mr_hualin_abrigo', {
  t: 'Os Nomes da Parede do Passo',
  trilha: 'conversa',
  nos: {
    ini: {
      txt: [
        'O Abrigo do Passo é uma casa de pedra encravada na montanha, onde quem sobe para o Ermo para se a tempestade pegar. Nas paredes de dentro, de cima a baixo, há nomes riscados com faca, com prego, com unha: os de quem parou ali e não chegou ao outro lado.',
        'Hua-Lin está de pé num banquinho, de luvas e óculos embaçados, copiando a parede num rolo comprido, nome por nome, com a caligrafia mais bonita que vocês já viram. — Faltam os da viga de cima — diz, sem cumprimentar. — Alguém segura a lamparina. Mais alto. Mais. Isso. E não respirem no meu papel.'
      ],
      fx: [{ flag: 'mr_hualin_abrigo' }, { flag: 'mr_hualin_vinculo' }, { soma: 'mr_hualin_laco', v: 1 }, { missao: 'mr_hualin', etapa: 0 }],
      op: [
        { t: 'Segurar a lamparina, sem respirar no papel', teste: { atr: 'con', cd: 11 }, ok: 'copia', falha: 'copia_mal' },
        { t: 'Perguntar por que copiar nomes de quem morreu no passo', ir: 'porque' }
      ]
    },
    copia: {
      txt: 'A lamparina fica firme. Hua-Lin copia a viga inteira, cento e quatro nomes, e no fim desce do banquinho, enrola o papel e faz uma coisa que vocês não esperavam: sorri. Depois corrige o próprio sorriso, como quem corrige uma vírgula.',
      op: [
        { t: 'Perguntar por que copiar nomes de quem morreu no passo', ir: 'porque' },
        { t: 'Fingir que não viu o sorriso', ir: 'porque' }
      ]
    },
    copia_mal: {
      txt: 'Alguém espirra. Uma gota de tinta cai no meio de um nome. Hua-Lin olha para a gota por um tempo enorme, de pena parada no ar. Depois faz da gota o ponto de um caractere que não estava lá, e o caractere fica melhor do que o resto. — Isso — diz, sem olhar para ninguém — não aconteceu.',
      op: [
        { t: 'Prometer que não aconteceu', ir: 'porque' },
        { t: 'Perguntar por que copiar nomes de quem morreu no passo', ir: 'porque' }
      ]
    },
    porque: {
      txt: [
        '— Porque morto sem registro é espírito sem dono — diz Hua-Lin. — Pela lei do registro, o Secretariado pode recolher espírito sem dono. Ninguém sabe para onde vão os recolhidos. Eu fiz a pergunta, por escrito, em três petições. Nenhuma resposta. — Ela guarda o rolo. — Então eu registro. E depois encerro. E eles deitam onde estiverem.',
        'Ela tira de dentro do manto um livro de capa vermelha, o Livro dos Selos, abre numa página nova e escreve os nomes de vocês, cada um com um cargo, em caracteres perfeitos, sem o último traço onde deve. Carimba duas vezes. — Inspetor de Pontes de Nove Voltas. Escrivão Auxiliar de Lanternas. Fiscal de Neve Caída. — Não existem. — Agora existem. Nos mosteiros, isso abre porta. Não agradeçam: é contra o regulamento.'
      ],
      fx: [{ flag: 'mr_hualin_cargos' }, { descobre: 'm2_sono_frio' }, { log: 'Hua-Lin registrou vocês no Livro dos Selos com cargos que não existem. Nos mosteiros do Ermo, isso abre porta.' }],
      op: [
        { t: 'Perguntar sobre o tabu do nome, o do último traço', ir: 'tabu' },
        { t: 'Dormir no Abrigo enquanto a tempestade passa', descanso: 'longo' },
        { t: 'Agradecer assim mesmo', ir: 'tabu' }
      ]
    },
    tabu: {
      txt: '— Os caracteres do nome do Imperador e de mais alguém não se escrevem inteiros — diz Hua-Lin. — Falta sempre o último traço. Ninguém sabe de quem é o outro nome. — Ela escreve um caractere na geada da janela, sem o último traço, e apaga com a luva. — Eu acho que é porque, enquanto falta um traço, o nome continua esperando alguém voltar para terminar. Como a Câmara. Como o trono. — Ela ajeita os óculos. — Isso não é regulamento. Esqueçam.',
      op: [
        { t: 'Prometer esquecer, e não esquecer', fim: true },
        { t: 'Escrever o próprio nome na geada, inteiro', fim: true }
      ]
    }
  }
});

/* --- o vínculo do mestre: o processo em espera de selo --- */
C.acao('m2_abrigo_passo', { t: 'Pedir a Hua-Lin que procure no Registro o processo do seu velho mestre', cena: 'mr_hualin_processo', vinculo: 'mestre', se: [{ flag: 'mr_hualin_abrigo' }, { semFlag: 'mr_hualin_processo' }].concat(MR_HUA_VIVO), ico: 'olho' });
C.acao('m2_sono_frio', { t: 'Pedir a Hua-Lin que procure no Registro o processo do seu velho mestre', cena: 'mr_hualin_processo', vinculo: 'mestre', se: [{ flag: 'mr_hualin_abrigo' }, { semFlag: 'mr_hualin_processo' }].concat(MR_HUA_VIVO), ico: 'olho' });
C.cena('mr_hualin_processo', {
  t: 'Em Espera de Selo',
  nos: {
    ini: {
      txt: [
        '{dono} diz o nome do velho mestre, e Hua-Lin não pergunta mais nada. Anota, com a pronúncia certa, e some por três dias nos arquivos dos mosteiros. Volta com um rolo amarrado de fita vermelha, de geada nas bordas.',
        '— Consta — diz. — Morreu sem morrer, no Ermo. Processo aberto, corte não definida, taxas pagas, "em espera de selo". Como todos. — Ela desamarra a fita. — Eu posso encerrar. Posso dizer as palavras e assinar.'
      ],
      fx: [{ flag: 'mr_hualin_processo' }, { soma: 'mr_hualin_laco', v: 1 }],
      op: [
        { t: 'Pedir que ela encerre', ir: 'encerrar' },
        { t: 'Pedir que ela espere', ir: 'esperar' }
      ]
    },
    encerrar: {
      txt: [
        'Hua-Lin molha a pena, escreve o encerramento inteiro, caractere por caractere, e para antes da última linha. Deixa em branco o lugar das palavras. Depois vira o rolo para {dono}.',
        '— A assinatura é minha — diz. — As palavras, não. "Vai em paz" quem diz é quem o mestre espera. Eu só sou a escrivã. — Ela amarra o rolo com fita branca, em vez de vermelha, e põe na mão de {dono}. — Quando chegar até ele, diga. Eu assino depois, de onde estiver.'
      ],
      op: [
        { t: 'Guardar o rolo de fita branca', fim: true },
        { t: 'Perguntar se ela vai estar lá', ir: 'esperar' }
      ]
    },
    esperar: {
      txt: '— Esperar eu sei — diz Hua-Lin, com uma ponta de riso. — É o que o Céu de Jade faz melhor há mil anos. — Ela entrega o rolo amarrado, sem encerrar. — Fica com você, então. Processo de mestre se encerra quando o discípulo está pronto. Isso também não é regulamento.',
      op: [
        { t: 'Agradecer com a reverência certa', fim: true },
        { t: 'Guardar o rolo junto ao peito', fim: true }
      ]
    }
  }
});

/* --- o Sono Frio: quando a regra falta --- */
C.acao('m2_sono_frio', { t: 'Procurar a escrivã nas celas de gelo do mosteiro', cena: 'mr_hualin_sono', se: MR_HUA_LACO.concat([{ flag: 'mr_hualin_vinculo' }, { semFlag: 'mr_hualin_sono' }, { nivel: 5 }]), ico: 'fala' });
C.cena('mr_hualin_sono', {
  t: 'Quando a Regra Falta',
  nos: {
    ini: {
      txt: [
        'No Mosteiro do Sono Frio, os monges dormem em celas de gelo do tamanho de um armário, para dormir mais devagar e viver mais. Hua-Lin está numa cela que não é de monge, parada diante de um morto sentado no chão, encostado na parede, de olhos abertos e geada nos cílios.',
        'Não está escrevendo. Está parada há horas, dizem os monges. — Não consta — diz ela, quando vocês chegam, sem se virar. — Não tem processo. Não tem nome em registro nenhum. Não tem aldeia, nem cargo, nem corte. Pela lei, é espírito sem dono, e o Secretariado recolhe. Para onde, eu não sei. — A voz dela treme. — E eu não sei o que fazer. Não há regra para isto. Eu não sei decidir quando a regra falta.'
      ],
      fx: [{ flag: 'mr_hualin_sono' }, { soma: 'mr_hualin_laco', v: 1 }, { missao: 'mr_hualin', etapa: 1 }],
      op: [
        { t: 'Dizer a ela que a regra dela não é o regulamento', teste: { per: 'persuasao', cd: 13 }, ok: 'decide', falha: 'trava' },
        { t: 'Perguntar o que a Carta diria', ir: 'decide' },
        { t: 'Esperar com ela, sem dizer nada', ir: 'trava' }
      ]
    },
    trava: {
      txt: 'Hua-Lin fica parada mais uma hora, de pena na mão. Os óculos embaçam e desembaçam. Depois, devagar, ela tira os óculos, limpa na manga, põe de novo e diz, como quem confessa um crime: — Vou abrir um processo. Sem número. Sem selo. Em nome de ninguém. — E abre.',
      op: [
        { t: 'Segurar a lamparina', ir: 'decide' },
        { t: 'Dizer que isso é decidir', ir: 'decide' }
      ]
    },
    decide: {
      txt: [
        'Hua-Lin escreve, num rolo novo: "Morto sem nome, encontrado sentado no Sono Frio. Consta." Pensa. Acrescenta: "Alguém esperava por ele." Depois olha para o morto, um tempo, e diz o que diz para todos: — Vai em paz. — E assina.',
        'O morto fecha os olhos. A geada dos cílios cai. Ele escorrega devagar pela parede de gelo e deita, de lado, como quem dorme. Os monges que olhavam da porta fazem uma reverência que não está em regulamento nenhum.',
        'Hua-Lin fica olhando para as próprias mãos. — Decidi — diz, espantada. — Sem regra. — E depois, muito mais baixo: — Isso vai me custar caro.'
      ],
      fx: [{ xp: 120 }],
      op: [
        { t: 'Perguntar por que vai custar caro', ir: 'peticao' },
        { t: 'Dizer que valeu', ir: 'peticao' }
      ]
    },
    peticao: {
      txt: [
        '— Porque eu encerrei trezentos e doze processos sem o selo do trono — diz Hua-Lin. — Alguém vai contar os mortos deitados na Câmara. Alguém sempre conta. E quando contarem, o Tribunal dos Dez vai se sentar. — Ela não chora. Ajeita os óculos. — Eu sei o que eles dão por abrir processo sem selo. A pena maior. Esperar.',
        'Ela tira um papel em branco e escreve, depressa, com a caligrafia perfeita: uma petição à Grande Secretária Lo-Ren, que nunca saiu do Paço. Pede, com todas as fórmulas certas, uma coisa que o regulamento não prevê. Dobra em nove. — Os monges levam ao Paço. Lo-Ren lê tudo, dizem. Responde quase nada. — Ela entrega o papel a um monge. — Mas é uma velha que lê tudo.'
      ],
      fx: [{ flag: 'mr_hualin_lo_ren' }, { log: 'Hua-Lin escreveu uma petição à Grande Secretária Lo-Ren, no Paço do Trono Vazio. Ela sabe que o Tribunal dos Dez vai se sentar por causa dos processos encerrados sem selo.' }],
      op: [
        { t: 'Perguntar o que ela pediu', ir: 'pediu' },
        { t: 'Ficar para a sopa fria dos monges', fx: [{ cura: '1d6', em: 'todos' }], fim: true }
      ]
    },
    pediu: {
      txt: '— Isso não se pergunta a uma escrivã — diz Hua-Lin. — Mas é um pedido de anulação. Em meu nome. Antes da sentença. — Ela quase ri. — Pedi antes porque, depois, a gramática do pedido ia ficar triste.',
      op: [
        { t: 'Rir com ela', fim: true },
        { t: 'Prometer estar lá quando o Tribunal se sentar', fim: true }
      ]
    }
  }
});

/* --- o sinal: o inquérito do Censor --- */
C.gatilho({ id: 'mr_hualin_g_sinal', se: [{ flag: 'mr_hualin_conhecido' }, { nivel: 6 }, { semFlag: 'mr_hualin_sinal' }].concat(MR_HUA_VIVO), cena: 'mr_hualin_sinal' });
C.cena('mr_hualin_sinal', {
  t: 'Inquérito Aberto',
  nos: {
    ini: {
      txt: [
        'O rolo chega por um carregador do Ermo, amarrado com fita vermelha, e a caligrafia é perfeita. "Ao Inspetor de Pontes de Nove Voltas e demais cargos. Comunico: o Censor do Selo veio à Câmara dos que Esperam e contou os mortos deitados. Trezentos e doze. Inquérito aberto. Consta o meu nome."',
        '"A gramática do inquérito está errada em quatro lugares. Não pretendo corrigir. Não pretendo parar. Hoje encerrei mais um. Deitou. Respeitosamente, Hua-Lin, escrivã, sexto grau, por enquanto."'
      ],
      extra: [{ se: { flag: 'mr_hualin_lo_ren' }, txt: 'Nenhuma palavra sobre a petição a Lo-Ren. Ou ela não teve resposta, ou não quis escrever sobre isso num rolo que alguém pode ler.' }],
      fx: [{ flag: 'mr_hualin_sinal' }, { missao: 'mr_hualin', etapa: 2 }, { descobre: 'm2_camara_espera' }, { log: 'O Censor do Selo abriu inquérito contra Hua-Lin na Câmara dos que Esperam. Ela não pretende parar.' }],
      op: [
        { t: 'Partir para o Ermo, para a Câmara', ir: 'camara' },
        { t: 'Escrever de volta, pedindo que ela pare', ir: 'resposta' }
      ]
    },
    resposta: {
      txt: 'A resposta vem pelo mesmo carregador, curta: "Recebido. Indeferido. Parar agora seria deixar onze mil processos sem gramática nenhuma." Embaixo, um carimbo, só para fazer barulho no papel.',
      op: [
        { t: 'Partir para a Câmara', ir: 'camara' },
        { t: 'Guardar o rolo e partir', ir: 'camara' }
      ]
    },
    camara: {
      txt: 'Na Câmara dos que Esperam, contam os carregadores, Hua-Lin continua trabalhando no nicho dela, de luvas e óculos, corrigindo o que já está escrito. Cada fim de tarde, pega um rolo da última fila, lê o nome, diz as palavras e assina. Agora faz isso de porta aberta, para quem quiser ver.',
      op: [
        { t: 'Seguir viagem, depressa', fim: true },
        { t: 'Seguir calados', fim: true }
      ]
    }
  }
});

C.gatilho({ id: 'mr_hualin_g_preso', se: [{ flag: 'mr_hualin_sinal' }, { nivel: 7 }].concat(MR_HUA_VIVO), cena: 'mr_hualin_preso' });
C.cena('mr_hualin_preso', {
  t: 'O Tribunal dos Dez',
  nos: {
    ini: {
      txt: [
        'Os carregadores do Ermo contam baixo, nos pousos de neve, que o Tribunal dos Dez vai se sentar na Câmara dos que Esperam. Dez mandarins vivos, com as máscaras dos Dez Juízes dos mortos, para julgar uma escrivã de sexto grau por abrir processo sem selo.',
        'Ninguém lembra a última vez que o Tribunal se sentou por um vivo. Todo mundo sabe qual vai ser a pena. No Céu de Jade não há pena maior.'
      ],
      fx: [{ flag: 'mr_hualin_preso' }, { missao: 'mr_hualin', etapa: 3 }, { log: 'O Tribunal dos Dez vai se sentar na Câmara dos que Esperam para julgar Hua-Lin por abrir processo sem selo.' }],
      op: [
        { t: 'Partir para a Câmara dos que Esperam', fim: true },
        { t: 'Partir, de cargo falso no bolso', fim: true }
      ]
    }
  }
});

/* --- o martírio: o Tribunal dos Dez --- */
const MR_HUA_PEND = [{ flag: 'mr_hualin_preso' }, { semFlag: 'mr_hualin_morto' }, { semFlag: 'mr_hualin_salvo' }, { semFlag: 'mr_hualin_resgatado' }];
C.chegada('m2_camara_espera', { cena: 'mr_hualin_tribunal', se: MR_HUA_PEND, uma: true });
C.acao('m2_camara_espera', { t: 'Entrar no salão onde o Tribunal dos Dez se sentou', cena: 'mr_hualin_tribunal', se: MR_HUA_PEND, ico: 'caveira' });
C.cena('mr_hualin_tribunal', {
  t: 'O Tribunal dos Dez',
  trilha: 'luto',
  nos: {
    ini: {
      txt: [
        'A Câmara dos que Esperam é um salão de gelo azul, sem fim, onde os mortos estão de pé em fileiras perfeitas, como um exército, cada um com a tabuleta do próprio nome pendurada no pescoço, de olhos abertos e geada nos cílios. Em algumas fileiras há buracos: os que deitaram, nos últimos anos, por um "vai em paz" sem selo.',
        'Na frente das fileiras, em dez cadeiras laqueadas de vermelho, estão sentados dez mandarins vivos, com as dez máscaras dos Juízes dos mortos. Ao lado deles, o Censor do Selo, com uma caixa de laca no colo, fechada: dentro, o Selo Vermelho que sela as sentenças. Diante deles, de pé, de manto de mandarim e óculos de cristal, Hua-Lin escuta a acusação lida em voz alta: abrir processo sem selo, trezentas e treze vezes.',
        'Quando o Juiz da Primeira Corte lê a sentença, ela levanta a mão, educada. — Com licença. "Trezentas e treze" se escreve com o traço de cima mais curto. — Silêncio na Câmara. — Pode continuar. — Ele continua. A pena é esperar. De pé, viva, na última fila, com a tabuleta do próprio nome no pescoço. O frio do Ermo faz o resto numa noite.'
      ],
      extra: [
        { se: { flag: 'mr_hualin_lo_ren' }, txt: 'Atrás das cadeiras, entre os mandarins de fora, um velho de túnica cinzenta, de leitor, olha para vocês e toca o peito, de leve, onde guarda alguma coisa dobrada.' },
        { se: { flag: 'amb_jade_hualin' }, txt: 'No nicho dela, ao lado da porta, os rolos amarrados de fita branca continuam na prateleira separada, onde vocês a viram guardá-los.' }
      ],
      op: [
        { t: 'Ficar a noite inteira com ela, na última fila', ir: 'fila' },
        { t: '[A petição a Lo-Ren] Procurar o leitor de túnica cinzenta', se: { flag: 'mr_hualin_lo_ren' }, ir: 'edito' },
        { t: 'Esperar a noite e carregá-la para fora', ir: 'carrega' },
        { t: 'Ir embora antes da noite', ir: 'longe' }
      ]
    },
    fila: {
      txt: [
        'Os guardas do Tribunal a põem na última fila, entre um carregador morto e uma mandarim de quinto grau morta há oitenta anos. Penduram no pescoço dela a tabuleta: Hua-Lin, escrivã do selo, sexto grau. O caractere do grau está torto. Ela vê, e sofre mais com isso do que com o resto.',
        'Os dez mandarins se levantam e saem, de máscara, sem olhar para trás. Ninguém proíbe vocês de ficar: no Céu de Jade não há regulamento para quem espera com quem espera. A noite do Ermo começa a entrar pelas frestas do gelo.'
      ],
      op: [
        { t: 'Conversar com ela a noite inteira, para ela não dormir', ir: 'fala' },
        { t: 'Pedir que ela leia os nomes da fila dela', ir: 'nomes' },
        { t: 'Endireitar o caractere torto da tabuleta, com a faca', fx: [{ soma: 'mr_hualin_laco', v: 1 }], ir: 'fala' }
      ]
    },
    fala: {
      txt: [
        'Ela fala a noite inteira. Corrige a gramática de vocês, a do Tribunal, a do inquérito, a dela mesma em cartas de dez anos atrás. Ri, um riso pequeno, de canto, que ela não corrige. Tira o carimbo da manga e carimba as costas da mão de cada um de vocês, para fazer barulho. Conta do velho mestre de caligrafia dela, que morreu de pé, ali mesmo, três fileiras à frente, e que ela encerrou primeiro de todos, num fim de tarde, chorando escondida atrás de um rolo.',
        'Perto do amanhecer, a voz fica mais devagar. Ela está no meio de uma frase sobre a concordância do verbo esperar, que no Céu de Jade se conjuga num tempo que não existe em outro lugar. Para. Ajeita os óculos, que estão cobertos de geada. — A manhã vem — diz, e a frase fica com a gramática certa.',
        'Ela não termina a outra. Fica de pé, como todos ali, de olhos abertos. Vocês olham para as costas das mãos, para o carimbo dela, que a geada não apaga.'
      ],
      fx: MR_HUA_MORRE.concat([{ flag: 'mr_hualin_paz' }, { log: 'Hua-Lin morreu de frio na última fila da Câmara dos que Esperam, de pé, ao amanhecer, falando com vocês até o fim.' }]),
      op: [
        { t: 'Ficar ao lado dela até o sol', ir: 'mascara' },
        { t: 'Fechar os olhos dela, contra o regulamento', ir: 'mascara' }
      ]
    },
    nomes: {
      txt: [
        'Hua-Lin olha para a fila dela, à direita e à esquerda, cento e vinte mortos de pé. — Sei todos — diz. — Fui eu que registrei. — E começa a ler de cor, um por um, o nome, o cargo, a aldeia, a data, e no fim de cada um, as palavras: vai em paz. Não pode assinar: tiraram a pena dela. Assina com o dedo, no ar.',
        'A noite inteira, nome por nome. A voz vai ficando fraca com o frio e não para. Quando o céu começa a clarear do lado de fora do gelo, ela diz o último nome da fila, que é o dela. — Hua-Lin, escrivã do selo, sexto grau. Vai em paz.',
        'Ao amanhecer, a fila inteira deita. Cento e vinte mortos, de uma vez, devagar, de costas, como quem chega em casa. E ela com eles, a última, a única que estava viva quando a noite começou.'
      ],
      fx: MR_HUA_MORRE.concat([{ flag: 'mr_hualin_paz' }, { flag: 'mr_hualin_fila' }, { log: 'Hua-Lin morreu de frio na última fila da Câmara dos que Esperam, depois de ler a noite inteira os nomes da fila dela. Ao amanhecer, a fila inteira deitou com ela.' }]),
      op: [
        { t: 'Deitá-la direito, de mãos cruzadas', ir: 'mascara' },
        { t: 'Ficar de pé, entre os que deitaram', ir: 'mascara' }
      ]
    },
    mascara: {
      txt: [
        'De manhã, os dez mandarins voltam para conferir a sentença, de máscara. Param na frente da última fila. Os que deitaram estão deitados. Um dos dez, o da Quinta Corte, fica parado mais tempo do que os outros.',
        'Depois tira a máscara. Devagar, com as duas mãos, diante dos outros nove e do Censor do Selo. É um velho de rosto comum, cansado, de olhos vermelhos. Põe a máscara no chão de gelo, ao lado de Hua-Lin. E vai embora sem ela.'
      ],
      op: [
        { t: 'Apanhar a máscara do chão', cena: 'mr_hualin_tabuleta' },
        { t: 'Deixar a máscara onde está', cena: 'mr_hualin_tabuleta' }
      ]
    },
    edito: {
      txt: [
        'O velho de túnica cinzenta espera vocês num canto da Câmara, atrás de uma coluna de gelo. É um Leitor dos Guardiões do Edito, os que juraram que ninguém senta no trono. Tira do peito um papel dobrado em nove. — A Grande Secretária leu a petição — diz. — Lo-Ren lê tudo. Assinou. — Desdobra: um edito de anulação, na caligrafia lenta e firme de uma velha que nunca saiu do Paço.',
        '— Mas falta o selo — diz o Leitor. — Sem o Selo Vermelho, um edito de anulação não anula nada. O selo está na caixa do Censor, que dorme ao lado das cadeiras. — Ele aponta outra linha do edito. — A Grande Secretária achou outra porta. O regulamento da espera não diz quem espera: diz que a fila tem de estar completa quando a audiência abrir, ao amanhecer. Se outro esperar no lugar dela até lá, o edito vale sem selo.',
        'Ele dobra o papel de novo. — Uma das duas. Roubar o selo do céu, ou ficar no frio a noite inteira. Eu, que jurei o edito, não posso pedir nenhuma.'
      ],
      op: [
        { t: 'Roubar o Selo Vermelho da caixa do Censor', teste: { per: 'prestidigitacao', cd: 17, quem: 'melhor' }, ok: 'selo', falha: 'pego' },
        { t: 'Ficar de pé na fila, no lugar dela, até o amanhecer', teste: { sv: 'con', cd: 16, quem: 'escolher' }, ok: 'no_lugar', falha: 'no_lugar', okFx: [{ dano: '3d6', t: 'frio', em: 'ator' }], falhaFx: [{ dano: '4d6', t: 'frio', em: 'ator' }, { dom: 'mr_frio_fila', em: 'ator' }] },
        { t: 'Recusar as duas e ficar com ela na fila', ir: 'fila' }
      ]
    },
    selo: {
      txt: [
        'O Censor do Selo dorme sentado, de boca aberta, com a caixa de laca no colo. A tampa abre sem barulho. O Selo Vermelho é pesado, de jade vermelho, frio como o salão, e quando a mão de {ator} o segura, por um instante, tudo na Câmara fica muito quieto, como se alguém, muito longe, num trono vazio, tivesse virado a cabeça.',
        'O selo desce sobre o edito de Lo-Ren. Vermelho sobre branco. O Leitor de túnica cinzenta olha aquilo e fica branco como o gelo. — Vocês selaram com o selo do trono — sussurra. — Isso é quase sentar. — Ele não diz mais nada. Vai embora antes do amanhecer, depressa, sem olhar para trás.'
      ],
      fx: [{ flag: 'mr_selo_roubado' }],
      op: [
        { t: 'Esperar a audiência da manhã com o edito na mão', ir: 'salva' },
        { t: 'Devolver o selo à caixa, antes que o Censor acorde', ir: 'salva' }
      ]
    },
    pego: {
      txt: 'A tampa da caixa range. O Censor do Selo acorda de uma vez, de olhos arregalados, e grita, uma palavra só, que ecoa entre os mortos de pé. Os guardas do Tribunal vêm correndo pelas fileiras, de alabarda baixa.',
      op: [
        { t: 'Lutar entre os mortos de pé', luta: { inim: [['mr_guarda_tribunal', 3]], ok: 'livres', derrota: 'presos', titulo: 'Os Guardas do Tribunal' } },
        { t: 'Largar a caixa e correr para a fila, para ficar no lugar dela', teste: { sv: 'con', cd: 16, quem: 'escolher' }, ok: 'no_lugar', falha: 'no_lugar', okFx: [{ dano: '3d6', t: 'frio', em: 'ator' }], falhaFx: [{ dano: '4d6', t: 'frio', em: 'ator' }, { dom: 'mr_frio_fila', em: 'ator' }] }
      ]
    },
    livres: {
      txt: 'Os guardas caem no gelo, entre os mortos que não se mexem. O Censor fugiu pela porta grande, com a caixa. O selo foi com ele. Resta a outra porta da Grande Secretária, e o frio, e a noite inteira pela frente.',
      op: [
        { t: 'Ficar de pé na fila, no lugar dela, até o amanhecer', teste: { sv: 'con', cd: 16, quem: 'escolher' }, ok: 'no_lugar', falha: 'no_lugar', okFx: [{ dano: '3d6', t: 'frio', em: 'ator' }], falhaFx: [{ dano: '4d6', t: 'frio', em: 'ator' }, { dom: 'mr_frio_fila', em: 'ator' }] },
        { t: 'Ficar com ela na fila, e só', ir: 'fila' }
      ]
    },
    presos: {
      txt: 'Vocês caem no gelo, e os guardas os arrastam para fora da Câmara e os deixam na neve, sem armas, para o frio ensinar. Quando conseguem voltar, de madrugada, é tarde para qualquer coisa além de estar lá.',
      fx: [{ dano: '2d6', t: 'frio', em: 'todos' }],
      op: [
        { t: 'Ir até a última fila, com o que resta da noite', ir: 'fala' },
        { t: 'Pedir que ela leia os nomes da fila', ir: 'nomes' }
      ]
    },
    no_lugar: {
      txt: [
        '{ator} tira a tabuleta do pescoço de Hua-Lin e pendura no próprio. Ela protesta, com todos os artigos do regulamento que conhece, e depois, quando o Leitor mostra a linha de Lo-Ren, fica quieta, olhando a linha como quem olha uma vírgula perfeita.',
        'A noite do Ermo entra pelos ossos de {ator}. Uma hora. Outra. O frio não é só frio: é o cansaço de onze mil mortos esperando, que se encosta em quem está de pé entre eles. Hua-Lin não sai do lado de {ator}. Fala o tempo todo. Corrige. Carimba a mão de {ator} para fazer barulho, para {ator} não dormir.',
        'Quando o céu clareia do lado de fora do gelo, a fila está completa.'
      ],
      op: [
        { t: 'Esperar a audiência da manhã', ir: 'salva' },
        { t: 'Contar as respirações até o sol', ir: 'salva' }
      ]
    },
    salva: {
      txt: [
        'De manhã, os dez mandarins voltam de máscara para conferir a sentença, e o Leitor de túnica cinzenta, ou a lembrança dele num papel deixado no gelo, lê em voz alta o edito da Grande Secretária Lo-Ren. Os dez se olham por trás das máscaras. Ninguém, no Céu de Jade, contradiz em voz alta a caligrafia de Lo-Ren.',
        'Hua-Lin está viva. Tiram a tabuleta. Tiram também o manto de mandarim, a garça bordada no peito, o carimbo, o Livro dos Selos, o cargo e o nome dela do registro da Câmara. Pela sentença anulada, ela não espera. Pelo resto, ela nunca mais pode entrar ali.',
        'Na porta da Câmara, ela se vira e olha para as fileiras sem fim de mortos de pé, que agora vão esperar sem ninguém para encerrar os processos deles. — Onze mil e oitenta e sete — diz. E chora, pela primeira vez na frente de alguém, sem corrigir nada.'
      ],
      extra: [{ se: { flag: 'mr_selo_roubado' }, txt: 'O Censor do Selo acordou com a caixa leve. Não sabe ainda quem foi. Os Guardiões do Edito sabem.' }],
      fx: [{ flag: 'mr_hualin_salvo' }, { flag: 'mr_hualin_testemunha' }, { soma: 'mr_alva', v: 2 }, { missao: 'mr_hualin', fim: 'concluida' }, { xp: 400 }, { log: 'Pelo edito da Grande Secretária Lo-Ren, Hua-Lin vive. Perdeu o cargo, o manto e o nome no registro da Câmara, e nunca mais pode entrar lá.' }],
      op: [
        { t: 'Abraçá-la, mesmo que ela não saiba o que fazer com um abraço', fim: true },
        { t: 'Dizer que os mortos da Câmara vão esperar alguém novo', fim: true },
        { t: 'Levá-la para Último Fogo, onde há fogo', fim: true }
      ]
    },
    carrega: {
      txt: 'Depois que os dez mandarins saem, a Câmara fica guardada só por dois guardas sonolentos na porta grande e pelo frio. Hua-Lin está de pé na última fila, de tabuleta no pescoço. Quando vocês dizem o que vão fazer, ela arregala os olhos atrás dos óculos. — Isso é contra o regulamento — sussurra. E depois: — Façam depressa.',
      op: [
        { t: 'Levá-la pela porta de trás da última fila, sem barulho', teste: { per: 'furtividade', cd: 15, quem: 'grupo' }, ok: 'fora', falha: 'guardas' },
        { t: 'Passar pelos guardas da porta grande', ir: 'guardas' }
      ]
    },
    guardas: {
      txt: 'Os guardas do Tribunal acordam e baixam as alabardas.',
      op: [
        { t: 'Lutar até a porta', luta: { inim: [['mr_guarda_tribunal', 2]], ok: 'fora', fuga: 'fila', derrota: 'presos', titulo: 'A Porta da Câmara' } },
        { t: 'Recuar para a última fila', ir: 'fila' }
      ]
    },
    fora: {
      txt: [
        'Vocês saem da Câmara para a noite do Ermo carregando Hua-Lin, que não sente mais os pés. Ela tirou a tabuleta do pescoço e a segura no colo, sem conseguir largar. Andam até de manhã pela neve, até um abrigo de carregadores, e lá vocês esfregam os pés dela com neve até a cor voltar. A cor volta só até o meio. Os dedos dos pés, não.',
        'Ela vive. Sem dedos nos pés, sem cargo, sem nome no registro, e com o Secretariado inteiro atrás dela, porque espírito sem dono pode ser recolhido, e escrivã que foge da espera também. — Agora eu sou um processo em aberto — diz ela, de manhã, ajeitando os óculos. — Que vergonha administrativa.'
      ],
      fx: [{ flag: 'mr_hualin_resgatado' }, { flag: 'mr_hualin_testemunha' }, { log: 'Vocês tiraram Hua-Lin da Câmara dos que Esperam no meio da noite. Ela perdeu os dedos dos pés, e o Secretariado está atrás dela.' }],
      op: [
        { t: 'Levá-la até um esconderijo e seguir viagem', fim: true },
        { t: 'Prometer que vão encontrá-la de novo', fim: true }
      ]
    },
    longe: {
      txt: 'Vocês saem da Câmara antes da noite, pela porta grande, e ninguém impede. Lá dentro, entre onze mil mortos de pé, uma única voz viva corrige alguma coisa, educada, firme, até a porta de gelo fechar e não se ouvir mais nada.',
      fx: [{ flag: 'mr_hualin_morto' }, { soma: 'mr_mortos', v: 1 }, { missao: 'mr_hualin', etapa: 4 }, { log: 'Hua-Lin morreu de frio na última fila da Câmara dos que Esperam. Vocês não ficaram para ver.' }],
      op: [
        { t: 'Voltar de manhã', cena: 'mr_hualin_tabuleta' },
        { t: 'Seguir viagem pelo Ermo', fim: true }
      ]
    }
  }
});

/* --- a tirada à força: a estrada --- */
C.evento({ id: 'mr_hualin_ev_estrada', reg: ['ermo_branco', 'durnhal', 'brumafunda', 'terra_magra'], p: 4, se: [{ flag: 'mr_hualin_resgatado' }, { semFlag: 'mr_hualin_morto' }], cena: 'mr_hualin_estrada', uma: true });
C.cena('mr_hualin_estrada', {
  t: 'O Processo em Aberto',
  trilha: 'luto',
  nos: {
    ini: {
      txt: [
        'Na estrada, encolhida debaixo de uma pedra contra o vento, de óculos de cristal rachados e pés enrolados em pano, está Hua-Lin. Magra. Fugindo há luas. Quando os vê, ajeita os óculos e faz a reverência certa, sentada, que é a única que ela consegue agora.',
        '— Eles me acharam três vezes — diz. — Escapei três vezes. Na quarta, imagino, a gramática fica do lado deles. — Pela estrada de cima, devagar, sem pressa nenhuma, descem três figuras de armadura laqueada de vermelho e máscara de papel.'
      ],
      op: [
        { t: 'Enfrentar os enviados do Secretariado', luta: { inim: [['mr_guarda_tribunal', 2], ['srd_espiao', 1]], ok: 'depois', derrota: 'depois', titulo: 'Os Enviados do Secretariado' } },
        { t: 'Carregá-la e correr', teste: { per: 'atletismo', cd: 14, quem: 'melhor' }, ok: 'depois', falha: 'depois' }
      ]
    },
    depois: {
      txt: [
        'Quando a estrada fica quieta de novo, Hua-Lin está deitada na neve, de olhos abertos atrás dos óculos rachados. Não foi ferida. Foi o resto: o frio que ficou nela desde a Câmara, as luas de fuga, os pés. Ela sabe. Pede papel.',
        'Vocês dão. Ela escreve, com a mão tremendo e a caligrafia ainda perfeita: "Processo de Hua-Lin, escrivã, sem grau. Consta. Encerrado." Pensa. Acrescenta: "Gramática conferida." Depois diz, para si mesma, baixinho, com a pronúncia certa: — Vai em paz. — E assina. Sem selo.'
      ],
      fx: MR_HUA_MORRE.concat([{ flag: 'mr_hualin_paz' }, { log: 'Hua-Lin morreu na estrada, fugindo do Secretariado, depois de encerrar o próprio processo com as próprias palavras.' }]),
      op: [
        { t: 'Ficar com o papel dela', cena: 'mr_hualin_tabuleta' },
        { t: 'Fechar os olhos dela e ajeitar os óculos', cena: 'mr_hualin_tabuleta' }
      ]
    }
  }
});

/* --- o salvo: sem cargo, em Último Fogo --- */
C.acao('ultimo_fogo', { t: 'Procurar a mulher de óculos que copia nomes ao pé do fogo', cena: 'mr_hualin_sem_cargo', se: [{ flag: 'mr_hualin_salvo' }, { semFlag: 'mr_hualin_visitada' }], ico: 'fala' });
C.cena('mr_hualin_sem_cargo', {
  t: 'Sem Cargo',
  nos: {
    ini: {
      txt: [
        'Em Último Fogo, onde a gente do fogo não tem rei e o Secretariado finge que não existe, Hua-Lin mora num quarto em cima da casa do ferreiro, porque é o mais quente. Não tem manto de mandarim, nem garça no peito, nem carimbo. Fez um carimbo novo, de nabo, que não vale nada e faz barulho.',
        'Passa os dias copiando os nomes da gente do fogo, que nunca constou em registro nenhum, em rolos de papel ruim. E ensinou a três carregadores de liteira, que passam pela Câmara toda semana, a dizer as palavras. — Eles dizem com a gramática errada — conta ela, com uma careta. — E os mortos deitam do mesmo jeito. Estou revendo as minhas convicções.'
      ],
      extra: [{ se: { flag: 'mr_selo_roubado' }, txt: 'Ela baixa a voz. — Os Guardiões do Edito passaram por aqui. Perguntaram quem tocou no selo do trono. Eu disse a verdade: que não fui eu. Eles não perguntaram mais nada. Tomem cuidado nos mosteiros.' }],
      fx: [{ flag: 'mr_hualin_visitada' }, { xp: 150 }],
      op: [
        { t: 'Deixar que ela registre vocês de novo, no rolo de papel ruim', fx: [{ soma: 'mr_alva', v: 1 }], ir: 'registro' },
        { t: 'Perguntar se ela sente falta da Câmara', ir: 'falta' }
      ]
    },
    registro: {
      txt: 'Ela registra. Os cargos são novos: Guardião de Cadeira Vazia, Ajudante de Ferreiro Honorário, Leitor de Neve. Carimba com o nabo. Faz um barulho ridículo. Ela ri, um riso pequeno, de canto, e desta vez não corrige.',
      op: [
        { t: 'Despedir-se', fim: true },
        { t: 'Ficar para jantar com a gente do fogo', fx: [{ cura: '1d8', em: 'todos' }], fim: true }
      ]
    },
    falta: {
      txt: '— Todo dia — diz Hua-Lin. — Onze mil e oitenta e sete. Eu sei os nomes. — Ela ajeita os óculos. — Mas os carregadores estão aprendendo. Devagar. Com erros. — Pausa. — Eu também aprendi devagar. Com erros. Vocês viram.',
      op: [
        { t: 'Despedir-se', fim: true },
        { t: 'Dizer que viram, sim', fim: true }
      ]
    }
  }
});
C.evento({ id: 'mr_hualin_ev_edito', reg: 'ermo_branco', p: 3, se: [{ flag: 'mr_selo_roubado' }, { semFlag: 'mr_hualin_edito_cacou' }], cena: 'mr_hualin_guardioes', uma: true });
C.cena('mr_hualin_guardioes', {
  t: 'Os que Juraram o Edito',
  nos: {
    ini: {
      txt: 'Na trilha da neve, três figuras de túnica cinzenta esperam de pé, em fila, sem armas à vista. O do meio tem na mão um papel com um caractere escrito sem o último traço. — Ninguém senta até ele voltar — diz. — E ninguém usa o selo dele. Vocês usaram. — Por baixo das túnicas, as espadas aparecem.',
      fx: [{ flag: 'mr_hualin_edito_cacou' }],
      op: [
        { t: 'Lutar', luta: { inim: [['mr_guarda_tribunal', 3]], ok: 'livres', fuga: 'fuga', titulo: 'Os Guardiões do Edito' } },
        { t: 'Dizer que foi para salvar uma vida, não para sentar', teste: { per: 'persuasao', cd: 17 }, ok: 'ouvem', falha: 'luta' }
      ]
    },
    luta: {
      txt: 'O do meio balança a cabeça. — Todos dizem isso. O primeiro que sentou disse a mesma coisa.',
      op: [
        { t: 'Lutar', luta: { inim: [['mr_guarda_tribunal', 3]], ok: 'livres', titulo: 'Os Guardiões do Edito' } },
        { t: 'Lutar de costas para o rochedo', luta: { inim: [['mr_guarda_tribunal', 3]], ok: 'livres', titulo: 'Os Guardiões do Edito' } }
      ]
    },
    ouvem: {
      txt: 'Os três se olham. O do meio guarda o papel. — Lo-Ren assinou o edito — diz, por fim. — Lo-Ren lê tudo. — Eles se afastam pela neve sem dizer mais nada, mas o do meio, ao passar, risca na neve, com a ponta da espada, um caractere sem o último traço. Um aviso.',
      op: [
        { t: 'Apagar o caractere com o pé', fim: true },
        { t: 'Seguir viagem', fim: true }
      ]
    },
    livres: {
      txt: 'Os Guardiões caem na neve. Não gritam. O último, antes de fechar os olhos, diz: — Ninguém senta. — E vocês percebem que ele acreditava nisso mais do que em qualquer coisa.',
      op: [
        { t: 'Deixá-los deitados de costas, de mãos cruzadas', fim: true },
        { t: 'Seguir viagem sem olhar', fim: true }
      ]
    },
    fuga: {
      txt: 'Vocês somem na neve. Os Guardiões não correm atrás. Ficam de pé, em fila, esperando. Esperar, no Céu de Jade, é o que se faz melhor.',
      op: [
        { t: 'Seguir por outro caminho', fim: true },
        { t: 'Esperar a nevasca cobrir o rastro', fim: true }
      ]
    }
  }
});

/* --- depois: o processo encerrado, o Selo da Escrivã, os do Sol Errado --- */
C.acao('m2_camara_espera', { t: 'Encerrar o processo da escrivã', cena: 'mr_hualin_tabuleta', se: [{ flag: 'mr_hualin_morto' }, { flag: 'mr_hualin_conhecido' }, { semFlag: 'mr_hualin_luto' }], ico: 'caveira' });
C.cena('mr_hualin_tabuleta', {
  t: 'O Processo Encerrado',
  trilha: 'luto',
  nos: {
    ini: {
      txt: [
        'Hua-Lin está na Câmara dos que Esperam, na última fila, onde a lei manda deixar quem espera. Os carregadores do Ermo a trouxeram e a puseram de pé, com a tabuleta do nome no pescoço, de óculos de cristal cobertos de geada. Ninguém do Secretariado veio encerrar o processo dela. Ninguém vai.',
        'No nicho dela, ao lado da porta, os rolos de fita branca continuam na prateleira separada. A pena dela também. Alguém deixou, em cima da mesa de pedra, um rolo novo, em branco.'
      ],
      extra: [
        { se: { flag: 'mr_hualin_fila' }, txt: 'A fila dela está deitada inteira, cento e vinte mortos de costas no gelo, e ela no meio, deitada também. É a única fila vazia da Câmara.' },
        { se: { semFlag: 'mr_hualin_testemunha' }, txt: 'Um carregador conta, sem que perguntem, que ela procurou vocês na Câmara antes de a noite cair. Depois corrigiu a gramática da própria sentença, em voz alta, e ficou de pé esperando.' }
      ],
      fx: [{ flag: 'mr_hualin_luto' }, { missao: 'mr_hualin', fim: 'concluida' }, { xp: 300 }],
      op: [
        { t: 'Escrever o processo dela no rolo em branco, com a pena dela', teste: { per: 'historia', cd: 12 }, ok: 'encerra', falha: 'encerra_torto' },
        { t: 'Pedir a um carregador que escreva, e ditar', ir: 'encerra' }
      ]
    },
    encerra: {
      txt: [
        'Vocês escrevem, devagar, tentando fazer bonito: "Hua-Lin, escrivã do selo, sexto grau. Consta." E, porque ela ia querer, a data, o motivo, a corte. Depois ficam de pé diante dela, na última fila, e dizem as palavras, com a pronúncia mais certa que conseguem: — Vai em paz.',
        'Se ainda estava de pé, ela deita. Devagar, de costas, como quem chega em casa. A geada cai dos óculos. Vocês assinam. Sem selo.'
      ],
      op: [
        { t: 'Amarrar o rolo com fita branca e pôr na prateleira separada', ir: 'reliquia' },
        { t: 'Ler o processo em voz alta para a Câmara inteira', ir: 'reliquia' }
      ]
    },
    encerra_torto: {
      txt: 'A caligrafia sai torta, um caractere com o traço de cima comprido demais, a concordância do verbo esperar errada. Vocês quase riem, chorando, porque ela ia odiar. Dizem as palavras assim mesmo: — Vai em paz. — Se ainda estava de pé, ela deita, devagar, como quem chega em casa, mesmo com a gramática errada.',
      op: [
        { t: 'Corrigir o traço com a pena, por ela', ir: 'reliquia' },
        { t: 'Deixar como está, que ela entenderia', ir: 'reliquia' }
      ]
    },
    reliquia: {
      txt: [
        'Um carregador traz o carimbo dela, o pessoal, de pedra-sabão, sem o selo do trono, que alguém salvou da mesa antes de o Secretariado recolher as coisas. Está gasto de tanto carimbar pão. — Ela carimbava os mortos que deitavam, no rolo — diz ele. — Para constar.',
        'Os carregadores contam o que fizeram: na estrada do Paço, largaram na neve as liteiras dos mortos ilustres que levavam para os mosteiros, e enterraram os mortos ali mesmo, no gelo, deitados, sem registro. Todos. Dizem que vão fazer de novo.'
      ],
      op: [
        { t: 'Aceitar o carimbo da escrivã', fx: [{ dom: 'mr_dom_selo', em: 'escolher' }], ir: 'sol' },
        { t: 'Pôr o carimbo na mão dela', fx: [{ soma: 'mr_alva', v: 1 }], ir: 'sol' }
      ]
    },
    sol: {
      txt: [
        'Na saída da Câmara, na neve, esperam duas pessoas de casaco de pele com olhos de ouro pintados sobre as pálpebras. Carregam uma lanterna de papel dourado, apagada, com um nome escrito do lado, em caracteres perfeitos: o dela. — Vamos acendê-la na Noite das Lanternas, lá embaixo, no lugar da que fica sempre apagada — diz uma delas, com amor. — Ela esperou de pé pelo Sol Errado. O sangue dela não correu, mas o frio é uma oferta também.',
        'Os carregadores olham para a lanterna. Depois olham para vocês.'
      ],
      op: [
        { t: 'Dizer que ela não esperou por sol nenhum, e rasgar o nome da lanterna', teste: { per: 'religiao', cd: 14 }, ok: 'negado', falha: 'rasga' },
        { t: 'Dizer que o processo dela está encerrado, e que ninguém reabre', ir: 'negado' },
        { t: 'Deixá-los ir com a lanterna', fx: [{ flag: 'mr_hualin_pintado' }], ir: 'lanterna' }
      ]
    },
    negado: {
      txt: '— O processo dela está encerrado — diz {ator}. — Ela não esperou por sol nenhum. Esperou porque se recusou a parar de dizer "vai em paz". — As duas pessoas de olhos dourados olham para a lanterna apagada como quem olha um erro de escrita. Uma delas apaga o nome com a manga. Vão embora pela neve, sem cantar.',
      fx: [{ flag: 'mr_hualin_negado' }, { rep: 'povo', v: 1 }],
      op: [
        { t: 'Ficar na porta da Câmara até elas sumirem', ir: 'fim' },
        { t: 'Voltar para dentro, para perto dela', ir: 'fim' }
      ]
    },
    rasga: {
      txt: 'Vocês rasgam o papel da lanterna. As duas não brigam: juntam os pedaços da neve, com cuidado, chorando, e vão embora cantando três notas iguais, baixinho. Um carregador cospe na neve. Outro, mais velho, recolhe um pedaço que ficou, com o nome dela, e guarda no peito, longe das outras mãos.',
      fx: [{ flag: 'mr_hualin_negado' }, { trevas: 1, em: 'lider' }],
      op: [
        { t: 'Pedir desculpa aos carregadores pela raiva', fx: [{ trevas: -1, em: 'lider' }], ir: 'fim' },
        { t: 'Seguir sem dizer nada', ir: 'fim' }
      ]
    },
    lanterna: {
      txt: 'Elas vão, felizes, com a lanterna dourada e o nome dela do lado, pela trilha que desce para Lanterna Funda. Na Noite das Lanternas, dizem depois os carregadores, a lanterna acendeu lá embaixo, dourada, bonita demais. E um carregador velho jura que a viu apagar sozinha no meio da noite, como quem corrige um erro.',
      op: [
        { t: 'Rir, sem querer', fx: [{ limpa: 'mr_hualin_pintado' }, { flag: 'mr_hualin_negado' }], ir: 'fim' },
        { t: 'Não dizer nada', ir: 'fim' }
      ]
    },
    fim: {
      txt: 'Ao sair da Câmara, vocês olham uma vez as fileiras sem fim de mortos de pé, onze mil, esperando. Num canto da última fila, onde ela estava, o gelo guardou a marca de dois pés pequenos, juntos, de quem esperou de pé. E, ao lado, riscado na geada da parede com a unha, um caractere perfeito, inteiro, sem faltar o último traço.',
      op: [
        { t: 'Dizer "vai em paz" ao morto mais perto, por ela', fx: [{ soma: 'mr_alva', v: 1 }], fim: true },
        { t: 'Sair sem olhar para trás', fim: true },
        { t: 'Ficar um pouco mais, de pé, na última fila', fim: true }
      ]
    }
  }
});

C.rumor({ reg: ['ermo_branco', 'durnhal'], txt: 'Na Câmara dos que Esperam, o Tribunal dos Dez condenou uma escrivã viva a esperar de pé entre os mortos. Um dos dez juízes tirou a máscara de manhã, diante dos outros, e foi embora sem ela.', se: { flag: 'mr_hualin_morto' } });
C.rumor({ reg: 'ermo_branco', txt: 'Os carregadores do Ermo largaram na neve as liteiras dos mortos ilustres e enterraram os mortos ali mesmo, deitados, sem registro. O Secretariado mandou contar. Os contadores também largaram as tabuletas.', se: [{ flag: 'mr_hualin_morto' }, { flag: 'mr_hualin_luto' }] });

mrFora('hualin', {
  reg: 'ermo_branco', prazo: 9, pron: 'ela', lugar_n: 'a Câmara dos que Esperam',
  longe: [{ nivel: 8 }],
  longe_t: 'A Escrivã que Corrigiu a Sentença',
  longe_txt: [
    'Num pouso de neve, perto do fogo, um carregador de liteira conta, rindo e chorando ao mesmo tempo: o Tribunal dos Dez se sentou na Câmara dos que Esperam para julgar uma escrivã viva, por abrir processo sem selo.',
    '— E ela corrigiu a gramática da sentença — diz o carregador. — No meio da leitura. Levantou a mão e corrigiu. Depois a puseram de pé na última fila, com a tabuleta, e o frio a levou numa noite. De manhã a fila dela estava deitada.'
  ],
  longe_log: 'Contaram que o Tribunal dos Dez condenou uma escrivã a esperar de pé entre os mortos, e que ela corrigiu a gramática da sentença.',
  noticia_t: 'O Rolo de Fita Branca',
  noticia_txt: [
    'O rolo chega por um carregador do Ermo, amarrado com fita branca, e a caligrafia não é perfeita. É de carregador, grande e torta.',
    '"Ao Inspetor de Pontes de Nove Voltas e demais cargos. A escrivã morreu de pé na última fila da Câmara. Antes, corrigiu a sentença em voz alta. Procurou vocês entre os mandarins de fora, antes de a noite cair. Pediu que eu escrevesse com a gramática certa. Desculpem."'
  ],
  noticia_extra: [{ se: { flag: 'mr_hualin_resgatado' }, txt: 'Embaixo, outra linha: "Não foi na Câmara. Foi na estrada, fugindo. Encerrou o próprio processo antes. Nós a trouxemos de volta para a última fila, que é onde ela ia querer constar."' }],
  noticia_log: 'Hua-Lin morreu de frio. Vocês não chegaram a tempo.',
  depois_txt: 'No fim: "Ninguém encerrou o processo dela. Está na última fila, de pé. Esperando quem saiba as palavras."',
  rumor: 'No Ermo Branco, os carregadores dizem a cada morto de pé que passam duas palavras que uma escrivã ensinou. Dizem com a gramática errada. Os mortos deitam assim mesmo.'
});

/* =====================================================================
   OS DA ALVA CRESCEM: a Carta nova, com os nomes dos que os reinos mataram
   ===================================================================== */
C.gatilho({ id: 'mr_g_carta', se: [{ cont: ['mr_mortos', '>=', 2] }, { semFlag: 'mr_carta_vista' }], cena: 'mr_carta' });
C.cena('mr_carta', {
  t: 'A Carta Nova',
  nos: {
    ini: {
      txt: [
        'Numa estalagem de estrada, uma mulher de xale senta à mesa de vocês sem pedir licença, de madrugada, com um pão de centeio debaixo do braço. Vocês já a viram antes, ou alguém como ela: guarda a escada debaixo do santo da Turfeira. Ela reparte o pão sem dizer nada. Depois põe na mesa uma folha dobrada em oito, copiada à mão, sem assinatura.',
        '— A Carta nova — diz. — Está passando por todos os reinos. Cada copista acrescenta um nome no começo, quando sabe de um. — Ela desdobra. A primeira linha é a de sempre: "Aos que estão em todos os reinos e em nenhum." Logo embaixo, em letras de muitas mãos, vêm os nomes.'
      ],
      extra: [
        { se: { flag: 'mr_tito_morto' }, txt: '"E a Tito Juncal, do Charco, que riu na forca de quatro braços."' },
        { se: { flag: 'mr_anselmo_morto' }, txt: '"E a Anselmo Tenaz, carpinteiro, que disse sim ou não, e os lobos deitaram."' },
        { se: { flag: 'mr_jamila_morto' }, txt: '"E a Jamila das Mangas, que carregou os nomes de quem esqueceu, e o espelho não levou a palavra dela."' },
        { se: { flag: 'mr_avela_morto' }, txt: '"E a Avelã Bétula, parteira, que acendeu vela para ver o rosto de quem chegava."' },
        { se: { flag: 'mr_estevao_morto' }, txt: '"E a Estêvão Pedreiro, que foi ao mar no lugar de outro."' },
        { se: { flag: 'mr_hualin_morto' }, txt: '"E a Hua-Lin, escrivã, que disse vai em paz sem o selo do trono."' }
      ],
      fx: [{ flag: 'mr_carta_vista' }, { log: 'Uma Carta nova da Alva passa por todos os reinos, com os nomes dos mortos no começo.' }],
      op: [
        { t: 'Perguntar quantos são agora, os da madrugada', ir: 'quantos' },
        { t: 'Perguntar dos de olhos pintados', ir: 'pintados' }
      ]
    },
    quantos: {
      txt: '— Mais — diz a mulher de xale. — A cada morte, mais. Na Clareira, a fila ficou vazia. Na Vila Carrasca, os carrascos sentaram. Nas Marés, as mães acendem lampião na praia. Os impérios matam um e aparecem dez de madrugada, de pão debaixo do braço. — Ela não sorri. — Não é vitória. Cada um desses nomes era alguém. Mas é a manhã vindo, e ninguém segura manhã.',
      op: [
        { t: 'Aceitar levar a Carta para outro reino', fx: [{ soma: 'mr_alva', v: 2 }, { rep: 'povo', v: 1 }], ir: 'fim' },
        { t: 'Perguntar dos de olhos pintados', ir: 'pintados' }
      ]
    },
    pintados: {
      txt: '— Os do Grande Rei — diz ela, e é a primeira vez que vocês ouvem desprezo na voz de alguém da madrugada. — Eles chegam depois de cada morte, cantando, de olho pintado, e dizem que o nosso morreu pelo rei deles. Compram dos Despregadores a terra da cova, o sangue, a cinza. Nós não vendemos nada. Nós não brigamos. Mas também não deixamos que levem o nome. O nome é nosso.',
      op: [
        { t: 'Aceitar levar a Carta para outro reino', fx: [{ soma: 'mr_alva', v: 2 }, { rep: 'povo', v: 1 }], ir: 'fim' },
        { t: 'Recusar, com respeito', ir: 'fim' }
      ]
    },
    fim: {
      txt: 'A mulher de xale dobra a Carta em oito, costura no forro de alguma coisa com linha crua, encosta os dedos na costura e vai embora antes de o sol nascer. Na porta, diz o que todos eles dizem. — A manhã vem.',
      op: [
        { t: 'Responder: "Já vem."', fx: [{ soma: 'mr_alva', v: 1 }], fim: true },
        { t: 'Ficar calado, olhando a porta', fim: true }
      ]
    }
  }
});
C.rumor({ reg: '*', txt: 'Dizem que os da madrugada, os que dizem "a manhã vem", estão em toda parte agora, em todos os reinos, e que a cada um que os impérios matam aparecem dez de pão debaixo do braço. Os de olhos pintados de ouro vão aos enterros deles e cantam três notas iguais, e eles não deixam.', se: { cont: ['mr_mortos', '>=', 3] } });

/* =====================================================================
   OS QUE VOLTAM: antes da luta final, os mártires mortos vêm até o grupo.
   Se o grupo pede, eles sobem ao Púlpito: ser_misericordia traz o aliado ser_martir (js/chefes.js).
   ===================================================================== */
const MR_VOLTA = {
  tito: 'Tito Juncal vem na frente, de chapéu de palha, rindo baixinho de alguma coisa que só ele sabe. — Gente — diz, de olhos fechados. — Eu sei onde estão os olhos dele. Todos. Contei.',
  anselmo: 'Anselmo Tenaz vem devagar, enorme, sem pressa nenhuma. — Artigo único — diz. — Ninguém paga por vocês. Hoje, eu desço junto.',
  jamila: 'Jamila das Mangas vem lendo as mangas de olhos fechados, com os dedos, e as mangas estão inteiras de novo. — Eu lembro de vocês — diz, e ri de nervoso. — Lembro de tudo. Do lado de lá não tem espelho.',
  avela: 'Avelã Bétula vem de mãos quentes e cabelo branco, cantarolando a cantiga até o buraco do refrão, e para, e espera vocês cantarem o buraco. Vocês cantam.',
  estevao: 'Estêvão Pedreiro vem com o cabelo cheio de pó de pedra, sem pedra nenhuma amarrada. Não diz nada. Sorri com os olhos fechados, do jeito dele, e põe a mão enorme no ombro de quem estiver mais perto.',
  hualin: 'Hua-Lin vem de óculos de cristal, sem tabuleta no pescoço, e faz a reverência exata. — Constam — diz, de olhos fechados. — Todos os olhos dele. Registrei. Faltam ser encerrados.'
};
C.gatilho({ id: 'mr_g_voltam', se: [{ flag: 'ser_desceu' }, { semFlag: 'ser_fim' }, { cont: ['mr_mortos', '>=', 1] }, { semFlag: 'mr_voltam_visto' }], cena: 'mr_voltam' });
C.cena('mr_voltam', {
  t: 'Os que Voltam',
  trilha: 'luto',
  nos: {
    ini: {
      txt: [
        'Na noite em que o céu desceu sobre o deserto de vidro, vocês acampam sem fogo, porque nenhum fogo parece certo. Lá longe, para o leste, o hino de três vozes não para. E então, antes do amanhecer, alguém se senta perto de vocês no escuro, no chão, sem fazer barulho, como numa madrugada de turfa.',
        'São eles. Os que os reinos mataram. Vêm de olhos fechados, todos, e não tropeçam em nada, como quem conhece o caminho de cor. Sentam em roda. Alguém, que vocês não veem quem, reparte um pão de centeio duro, e cada um tira um pedaço igual.'
      ],
      extra: Object.keys(MR_VOLTA).map(id => ({ se: [{ flag: 'mr_' + id + '_morto' }, { flag: 'mr_' + id + '_conhecido' }], txt: MR_VOLTA[id] }))
        .concat([
          { se: { ou: ['tito', 'anselmo', 'jamila', 'avela', 'estevao', 'hualin'].map(id => [{ flag: 'mr_' + id + '_morto' }, { semFlag: 'mr_' + id + '_conhecido' }]) }, txt: 'Há outros na roda, que vocês não conhecem: gente da madrugada que os reinos mataram longe de vocês. Não dizem o nome. Sentam como se fossem de casa.' },
          { se: { ou: ['tito', 'anselmo', 'jamila', 'avela', 'estevao', 'hualin'].map(id => ({ flag: 'mr_' + id + '_pintado' })) }, txt: 'Nas pálpebras fechadas de alguns, ainda brilha o ouro que os de olhos pintados passaram neles nos enterros, para dizer que eram do Grande Rei. Não eram. O ouro está rachado, como tinta velha.' }
        ]),
      fx: [{ flag: 'mr_voltam_visto' }],
      op: [
        { t: 'Comer o pão com eles, em silêncio', ir: 'pedido' },
        { t: 'Perguntar por que vieram', ir: 'porque' }
      ]
    },
    porque: {
      txt: '— Porque o nosso sangue não foi dado a ele — diz alguém da roda, e não importa quem. — Os de olhos pintados acharam que era. Não era. Ele bebe tudo o que é dado a ele, e o nosso, não. Foi tirado. Por isso ele não consegue beber, e por isso nós conseguimos voltar. Uma noite. Para quem nos tratou como gente.',
      op: [
        { t: 'Comer o pão com eles', ir: 'pedido' },
        { t: 'Ficar calado, olhando para cada um', ir: 'pedido' }
      ]
    },
    pedido: {
      txt: [
        'Quando o pão acaba, a roda se vira para vocês, de olhos fechados, esperando. Ninguém pede nada. Os da madrugada nunca pediram que ninguém matasse por eles, e não vão começar agora.',
        'Mas vocês sabem o que eles sabem: onde estão os olhos do que está sentado no Púlpito. Todos. E que de olhos fechados não há luz dourada que os leve.'
      ],
      op: [
        { t: 'Pedir que subam o Púlpito com vocês', fx: [{ flag: 'ser_misericordia' }, { flag: 'mr_voltam' }, { soma: 'mr_alva', v: 1 }, { log: 'Os mártires mortos voltaram de olhos fechados, na noite em que o céu desceu, e vão subir o Púlpito com vocês.' }], ir: 'vem' },
        { t: 'Pedir que descansem: já pagaram o bastante', fx: [{ flag: 'mr_descansam' }, { cura: 'tudo', em: 'todos' }, { trevas: -1, em: 'todos' }, { log: 'Os mártires mortos voltaram de olhos fechados, na noite em que o céu desceu. Vocês pediram que descansassem.' }], ir: 'descansa' }
      ]
    },
    vem: {
      txt: 'Eles se levantam, todos ao mesmo tempo, sem fazer barulho, e ficam de pé atrás de vocês, de olhos fechados, virados para o leste, para o hino. Alguém da roda diz, baixinho, o que todos eles dizem. — A manhã vem. — E desta vez é uma promessa de batalha.',
      op: [
        { t: 'Responder: "Já vem."', fim: true },
        { t: 'Partir com eles para o Púlpito', fim: true }
      ]
    },
    descansa: {
      txt: 'Eles sorriem, de olhos fechados, e deitam no chão de areia, de costas, de mãos cruzadas, sem prego, um ao lado do outro, como quem chega em casa. Antes do sol, não estão mais lá. No lugar onde deitaram, a areia ficou fria e lisa, e vocês acordam sem nenhuma dor, como depois de uma noite inteira de sono num lugar seguro.',
      op: [
        { t: 'Dizer os nomes deles em voz alta, um por um', fim: true },
        { t: 'Partir para o Púlpito, sozinhos', fim: true }
      ]
    }
  }
});
