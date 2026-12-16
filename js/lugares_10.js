/* Crônicas de Vaelmor — lugares do mundo aberto, parte 10: Brumafunda, segunda metade (a primeira está em lugares.js).
   Baixo Lodo (Ponte das Redes, Convento das Carpideiras), Outeiros da Forca (Nó-Cego, Pousada da Corda),
   Turfal do Vau (Cartório das Promessas) e Várzea dos Noivos (Casal dos Noivos, Velário).
   Missão: l_m_cartorio (nv 2). Prefixo l_. */
'use strict';
C.arquivo('lugares');

/* ======================================================================
   PONTE DAS REDES (Baixo Lodo)
   ====================================================================== */
C.pnj('l_redes_placido', { n: 'Mestre Plácido', desc: 'Mestre das redes da Ponte das Redes. Diz que o que a rede pega é da rede, e o que é da rede é do convento.' });
C.pnj('l_redes_jacinta', { n: 'Jacinta Salgueiro', desc: 'Redeira moça do Baixo Lodo, de faca de cortar rede sempre no cinto. Quer deixar o rio levar os mortos da febre para o mar.' });
C.pnj('l_redes_doralice', { n: 'Doralice Junqueira', desc: 'Moça da Várzea que fugiu pelo rio do porão do Sanatório das Sangrias, de braços cortados.' });

C.cena('l_ponte_redes', {
  t: 'O que a Rede Pega',
  nos: {
    ini: {
      txt: [
        'A Ponte das Redes é uma ponte de tábuas sobre o Rio Lodo, verde-escuro, lento e gordo, que desce do Vale Pútrido com uma espuma amarela nas margens. De margem a margem, debaixo dela, os redeiros esticam redes de malha grossa. O que o rio traz fica preso: botas, anéis, dentes de ouro, e as visitas, que é como chamam os mortos da peste.',
        'Amarrado ao parapeito, de cara para a correnteza, um rapaz chamado Fortunato espera a próxima visita passar. Riu num enterro. É a lei do Baixo Lodo. Ele não ri mais.',
        'Hoje a rede trouxe uma coisa diferente. Presa na malha, entre duas visitas de unhas pretas, uma moça de cabelo colado no rosto respira, fraca, agarrada às cordas. Os dois braços dela estão cobertos de cortes finos e iguais, em fila, como as marcas de um livro de contas. — O porão... — ela diz. — O doutor do porão...',
        'O velho Mestre Plácido já está descendo com o gancho. — O que a rede pega é da rede. Viva, vai para o convento, a Madre decide. — Do outro lado da ponte, os redeiros moços, com Jacinta Salgueiro na frente, gritam que o rio anda trazendo febre demais e que é hora de cortar as redes e deixar os mortos irem para o mar.'
      ],
      fx: [{ flag: 'l_c_ponte_redes' }, { descobre: 'm2_carpideiras' }, { descobre: 'm2_sangrias' }],
      op: [
        { t: 'Descer na rede, tirar a moça e cuidar dos cortes', teste: { per: 'medicina', cd: 12 }, ok: 'moca', falha: 'moca_fraca' },
        { t: 'Exigir que a moça fique com {voces}, e não com o convento', teste: { per: 'intimidacao', cd: 12 }, ok: 'moca', falha: 'convento' },
        { t: 'Deixar que Plácido a leve para a Madre', ir: 'convento' }
      ]
    },
    moca: {
      txt: [
        'A moça se chama Doralice Junqueira e é da Várzea. Bebe água fervida em goles pequenos, enrolada num pano de rede, e conta tudo de uma vez, como quem esvazia um balde. Um homem de luvas a contratou para trabalhar num casarão branco, rio acima, com jardim e chafariz. O trabalho era deitar numa cama de ferro no porão, de braço estendido, enquanto o doutor tirava o sangue.',
        '— Para os ricos do Lazareto. Eles bebem. Saem corados. — Ela fecha os olhos. — Tinha mais gente lá embaixo. Na cama do lado tinha um menino. Eu pulei no rio porque o rio era a única porta que não tinha chave.',
        'O nome do casarão, ela diz, é Sanatório das Sangrias.'
      ],
      fx: [{ flag: 'l_redes_doralice' }, { xp: 50 }],
      op: [
        { t: 'Levar Doralice ao Convento das Carpideiras, rio abaixo, para ela se recuperar', fx: [{ rep: 'povo', v: 1 }], ir: 'redes' },
        { t: 'Deixá-la com os redeiros moços e perguntar o caminho do Sanatório', ir: 'redes' },
        { t: 'Dar a ela uma poção e dinheiro para voltar à Várzea (2 po)', se: { ouro: 2 }, mostrar: 'Faltam 2 po', fx: [{ ouro: -2 }, { rep: 'povo', v: 1 }], ir: 'redes' }
      ]
    },
    moca_fraca: {
      txt: [
        'Os cortes abrem de novo quando ela é puxada, e o rio leva um fio vermelho para baixo da ponte. A moça desmaia antes de dizer o nome. Só repete, de olhos fechados, uma palavra: sangrias, sangrias, como quem conta.',
        'Plácido coça a cabeça. — Sangrias. Só pode ser o casarão branco do fundo do vale, o Sanatório. Os ricos sobem lá doentes e descem corados. — Ele baixa a voz. — E a rede, de vez em quando, pega gente de braço cortado.'
      ],
      fx: [{ flag: 'l_redes_moca_fraca' }],
      op: [
        { t: 'Levar a moça desmaiada ao convento', ir: 'redes' },
        { t: 'Deixá-la com Plácido e olhar para os redeiros moços', ir: 'redes' }
      ]
    },
    convento: {
      txt: [
        'Plácido e dois ajudantes içam a moça com o gancho e a deitam numa padiola para o convento, com o respeito com que se carrega um peixe grande. Ela passa por {voces} de olhos abertos e diz, muito baixo, uma palavra só: sangrias.',
        'Ninguém na ponte precisa perguntar. Rio acima, no fundo do vale, há um casarão branco que os ricos do Lazareto chamam de Sanatório das Sangrias. A rede, de vez em quando, pega gente de braço cortado.'
      ],
      op: [
        { t: 'Ir até os redeiros moços, do outro lado da ponte', ir: 'redes' },
        { t: 'Seguir viagem', fim: true }
      ]
    },
    redes: {
      txt: [
        'Do lado da ponte onde ficam os moços, Jacinta Salgueiro tem a faca de cortar rede na mão. Duas aldeias de redeiros já têm gente de unhas pretas desde o outono. — A Madre manda chorar mais e não deixa cortar, porque o convento vive do que a rede pega. Eu digo: corta tudo, e o rio leva a febre para o mar. O mar que se arranje.',
        'Mestre Plácido grita do outro lado que rede cortada é rede de todos, e que quem cortar fica amarrado no parapeito ao lado do Fortunato.'
      ],
      op: [
        { t: 'Ajudar Jacinta a cortar as redes', ir: 'cortadas' },
        { t: 'Ficar do lado de Plácido: sem as redes, o Baixo Lodo passa fome', fx: [{ flag: 'l_redes_mantidas' }], fim: true },
        { t: 'Dizer que a briga é deles e seguir caminho', fim: true }
      ]
    },
    cortadas: {
      txt: [
        'As cordas cedem uma a uma com um estalo seco. A malha afunda, e o que estava preso nela, as visitas, as botas, os anéis, sai deslizando rio abaixo, devagar, rumo ao delta e ao mar. Os redeiros velhos olham sem dizer nada. Plácido tira o chapéu, por costume, para cada visita que passa.',
        'Jacinta solta o Fortunato do parapeito com a mesma faca. — Pronto. Agora a Madre que chore por nós. — No convento, à noite, dizem que o choro foi mais alto do que nunca.'
      ],
      fx: [{ rep: 'povo', v: 1 }, { flag: 'l_redes_cortadas' }, { xp: 50 }],
      op: [
        { t: 'Olhar as visitas descerem até sumirem', fim: true },
        { t: 'Ir embora antes que a Madre mande alguém', fim: true }
      ]
    }
  }
});
C.chegada('m2_ponte_redes', { cena: 'l_ponte_redes', uma: 1 });

/* ======================================================================
   CONVENTO DAS CARPIDEIRAS (Baixo Lodo)
   ====================================================================== */
C.pnj('l_carpideiras_prudencia', { n: 'Madre Prudência', desc: 'Abadessa das carpideiras do Baixo Lodo. Governa com um livro de turnos onde está escrito quem chora, quando e por quanto tempo.' });
C.pnj('l_carpideiras_umbelina', { n: 'Umbelina', desc: 'Menina de nove anos do turno da madrugada. Chorou tanto pela mãe que ficou seca.' });
C.pnj('l_carpideiras_vicencia', { n: 'Irmã Vicência', desc: 'Noviça do convento. Toda madrugada, quando ninguém olha, molha o lenço da Santa Lágrima.' });

C.cena('l_carpideiras', {
  t: 'O Pior Som que Existe',
  nos: {
    ini: {
      txt: [
        'O Convento das Carpideiras se ouve de longe: um choro que não para, dia e noite, em turnos, saindo da capela de pedra junto à foz do Rio Lodo. As irmãs dizem que o choro mantém deitados os mortos do Baixo Lodo. A hospedaria fica do lado de fora do muro, e os viajantes dormem nela com algodão nos ouvidos.',
        'É de madrugada quando {voces} chega{m}, e por isso se nota na hora: o choro parou. O silêncio cai em cima do convento como um pano molhado. Na hospedaria, alguém derruba uma caneca. No cemitério das irmãs, atrás da capela, uma unha começa a raspar madeira.',
        'Na capela, sozinha diante do relicário de vidro onde fica o lenço da Santa Lágrima, uma menina de nove anos está sentada com os olhos secos. É Umbelina, do turno da madrugada. A mãe dela morreu na semana passada. Ela chorou tanto que acabou. Madre Prudência entra correndo, de livro de turnos na mão. — A casa da menina perde a horta. É a regra. Quem não chora, não come.'
      ],
      fx: [{ flag: 'l_c_carpideiras' }],
      op: [
        { t: 'Sentar ao lado da menina e chorar no lugar dela', teste: { per: 'atuacao', cd: 12 }, ok: 'choro', falha: 'seco' },
        { t: 'Pedir à Madre que perdoe a menina', teste: { per: 'persuasao', cd: 13 }, ok: 'perdao', falha: 'castigo' },
        { t: 'Ficar de olho no relicário enquanto todos olham para a menina', teste: { per: 'percepcao', cd: 13 }, ok: 'lenco', falha: 'castigo' },
        { t: 'Correr para o cemitério, de onde vem o raspar', luta: { inim: [['inquieto', 2]], ok: 'cemiterio' } }
      ]
    },
    choro: {
      txt: [
        '{ator} senta no banco ao lado de Umbelina e pensa na coisa mais triste que conhece. Não demora. As lágrimas vêm quentes e de verdade, e o choro sobe pela capela e sai pela porta, e no cemitério a unha que raspava para.',
        'Madre Prudência escuta com a cabeça inclinada, como quem prova uma sopa. — Choro bom — diz, e anota o nome de {ator} no livro de turnos. — Fica devendo a horta da menina só a metade. A outra metade você pagou.'
      ],
      fx: [{ xp: 25 }, { flag: 'l_carpideiras_chorou' }],
      op: [
        { t: 'Pagar a outra metade da horta (2 po)', se: { ouro: 2 }, mostrar: 'Faltam 2 po', fx: [{ ouro: -2 }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Ficar chorando com Umbelina até o fim do turno', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Enxugar o rosto e voltar para a hospedaria', fim: true }
      ]
    },
    seco: {
      txt: [
        '{ator} tenta. Pensa em coisas tristes, aperta os olhos, mas as lágrimas não vêm quando são chamadas: precisam de seis anos de treino no Baixo Lodo. O silêncio continua. No cemitério, a unha raspa mais depressa, e outra se junta a ela.',
        'Uma das irmãs grita da porta dos fundos: — Está saindo! Está saindo um!'
      ],
      op: [
        { t: 'Correr para o cemitério', luta: { inim: [['inquieto', 2]], ok: 'cemiterio' } },
        { t: 'Ficar com a menina e deixar as irmãs cuidarem do morto', ir: 'castigo' }
      ]
    },
    perdao: {
      txt: [
        'Madre Prudência ouve, fecha o livro de turnos com um dedo dentro, para não perder a página, e olha para Umbelina por um tempo longo. — Na minha idade também acabaram as minhas — diz, por fim, e ninguém no convento sabia que ela tinha tido alguma. — Uma semana sem turno. Depois, madrugada dobrada.',
        'E ela mesma, a abadessa, senta no banco da menina e chora o resto da noite, alto e rouco, até a unha do cemitério parar.'
      ],
      fx: [{ rep: 'povo', v: 1 }, { xp: 50 }, { flag: 'l_carpideiras_perdao' }],
      op: [
        { t: 'Levar Umbelina para dormir na hospedaria', fim: true },
        { t: 'Ficar ouvindo a Madre chorar', fim: true }
      ]
    },
    lenco: {
      txt: [
        'Enquanto todos olham para Umbelina, uma noviça de mãos finas, Irmã Vicência, abre o relicário de vidro por trás com uma chavezinha e pinga, com um frasco, umas gotas de água salgada no lenço da Santa Lágrima. Fecha. Guarda o frasco na manga. O lenço ainda úmido, sete anos de choro de uma santa, é o milagre de que o Baixo Lodo inteiro vive.',
        'Vicência percebe que foi vista. Fica branca como cal.'
      ],
      op: [
        { t: 'Contar à Madre e às irmãs o que viu', ir: 'revelado' },
        { t: 'Usar o segredo: a Madre perdoa a horta da menina, ou o Baixo Lodo fica sabendo', fx: [{ trevas: 1, em: 'lider' }, { flag: 'l_carpideiras_chantagem' }, { xp: 25 }, { log: 'No Convento das Carpideiras, a horta da família de Umbelina foi perdoada "por bondade do convento". A Madre Prudência não olhou para quem pediu.' }], fim: true },
        { t: 'Guardar o segredo e não dizer nada a ninguém', fx: [{ flag: 'l_carpideiras_segredo' }], ir: 'castigo' }
      ]
    },
    revelado: {
      txt: [
        'A capela fica quieta de um jeito diferente do silêncio de antes. Madre Prudência olha o frasco, olha Vicência, olha o lenço. Não grita. — Há quanto tempo? — Desde antes de mim, Madre. A irmã que me ensinou aprendeu com outra.',
        'No dia seguinte, metade dos redeiros do Baixo Lodo para de mandar os filhos ao turno. A outra metade diz que a santa chorou de verdade um dia, e que a água salgada é só para ajudar. O choro do convento continua, mas mais baixo.'
      ],
      fx: [{ flag: 'l_carpideiras_revelado' }, { xp: 50 }, { rep: 'povo', v: -1 }],
      op: [
        { t: 'Sair do convento sem olhar para trás', fim: true },
        { t: 'Dizer a Vicência que não foi pessoal', fim: true }
      ]
    },
    castigo: {
      txt: [
        'Madre Prudência risca a horta da família de Umbelina no livro de turnos, com uma linha reta, e manda chamar a irmã da madrugada seguinte para tomar o lugar. O choro volta à capela. No cemitério, a unha para.',
        'Umbelina vai embora de mãos dadas com a avó, sem chorar, porque não tem mais. A avó olha para {voces} de lado, como se olha para gente que estava ali e não fez nada.'
      ],
      op: [
        { t: 'Dar à avó dinheiro para o inverno (3 po)', se: { ouro: 3 }, mostrar: 'Faltam 3 po', fx: [{ ouro: -3 }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Baixar os olhos e ir para a hospedaria', fim: true },
        { t: 'Ir embora do convento antes do amanhecer', fim: true }
      ]
    },
    cemiterio: {
      txt: [
        'O morto saiu até a cintura antes de ser posto de volta, de bruços, com pá e pregos que as irmãs trazem num balde. Quando {voces} volta{m} à capela, o choro já recomeçou: Madre Prudência mandou acordar as noviças, todas, e o turno da madrugada nunca foi tão alto.',
        'Umbelina está sentada num canto, esquecida. Ainda seca.'
      ],
      fx: [{ xp: 50 }],
      op: [
        { t: 'Sentar com Umbelina até amanhecer', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Perguntar à Madre o que vai ser da menina', ir: 'castigo' }
      ]
    }
  }
});
C.chegada('m2_carpideiras', { cena: 'l_carpideiras', uma: 1 });

/* ======================================================================
   NÓ-CEGO (Outeiros da Forca)
   ====================================================================== */
C.pnj('l_no_cego_rosalina', { n: 'Rosalina Campa', desc: 'Cordoeira de Nó-Cego. Trança a corda em que o pai vai subir amanhã na Encruzilhada.' });
C.pnj('l_no_cego_honorio', { n: 'Honório Cordoeiro', desc: 'Sobrinho do carrasco-mor dos Outeiros. Confere cada fio das cordas da forca e fala mais do que deve.' });

C.cena('l_no_cego', {
  t: 'Corda que Arrebenta',
  nos: {
    ini: {
      txt: [
        'Nó-Cego fica em cima dos Outeiros, acima da névoa, e de lá se vê Brumafunda inteira lá embaixo, branca como um lago de leite. Em cada porta da aldeia pende uma corda de cânhamo trançado, e cada uma já serviu na forca da Encruzilhada antes de voltar para casa. As crianças sentam nos degraus dando nós, e quem acerta o primeiro nó ganha sidra e um cobre furado no pescoço.',
        'Num galpão aberto, uma mulher trança uma corda nova com os dedos vermelhos, e as lágrimas caem no cânhamo. É Rosalina Campa. A corda é para amanhã. Para o pai dela, Evaristo, que um juiz de passagem condenou por tirar as botas de um pendente antes que a corda podre o soltasse. Pelo costume, as botas são de quem acha o enforcado no chão. Evaristo foi apressado.',
        '— Corda que arrebenta é sentença desfeita — ela diz, sem parar de trançar. — É lei mais velha que a forca. Mas o Honório confere fio por fio.',
        'Honório Cordoeiro, sobrinho do carrasco-mor, um rapaz de dentes bons e fala solta, conta os fios encostado na porta. Mais cedo, um cavaleiro com o selo de Ferro saiu da casa grande do tio dele levando uma bolsa vazia.'
      ],
      fx: [{ flag: 'l_c_no_cego' }],
      op: [
        { t: 'Distrair Honório enquanto Rosalina afrouxa a trança', teste: { per: 'enganacao', cd: 12 }, ok: 'tranca', falha: 'descoberto' },
        { t: 'Pagar quatro dias de espera para Evaristo, pela lei da passagem (1 po)', se: { ouro: 1 }, mostrar: 'A espera custa 1 po', fx: [{ ouro: -1 }], ir: 'espera' },
        { t: 'Puxar conversa com Honório sobre o cavaleiro de Ferro', teste: { per: 'intuicao', cd: 12 }, ok: 'segredo', falha: 'calado' },
        { t: 'Não se meter no ofício dos outros', ir: 'nada' }
      ]
    },
    tranca: {
      txt: [
        '{ator} pergunta a Honório sobre o tio, sobre a forca, sobre as cordas famosas que ele já conferiu, e Honório, que gosta de falar, fala. Enquanto isso, os dedos de Rosalina deixam três fios de cada dez sem torcer, por dentro, onde ninguém vê.',
        'No dia seguinte chega a notícia pela estrada: na Encruzilhada, a corda de Evaristo Campa arrebentou na primeira queda. Sentença desfeita. Ele voltou para casa de pescoço roxo e descalço, porque as botas ficaram com o juiz.'
      ],
      fx: [{ rep: 'povo', v: 1 }, { xp: 50 }, { flag: 'l_no_cego_corda_fraca' }],
      op: [
        { t: 'Aceitar a caneca de sidra que Rosalina oferece', fim: true },
        { t: 'Ir embora antes que Honório faça as contas', fim: true }
      ]
    },
    descoberto: {
      txt: [
        'Honório para de falar no meio da frase, passa a mão na corda e acha os fios soltos. Não grita. Sorri, com os dentes bons. — Isso é trabalho para o meu tio ver. — E corta a corda em três pedaços com a faca, para Rosalina começar de novo.',
        'Rosalina recomeça. Desta vez, com Honório sentado ao lado dela.'
      ],
      fx: [{ flag: 'l_no_cego_inimigo' }],
      op: [
        { t: 'Pagar a espera de Evaristo, já que a corda não deu (1 po)', se: { ouro: 1 }, mostrar: 'A espera custa 1 po', fx: [{ ouro: -1 }], ir: 'espera' },
        { t: 'Ir embora sem olhar para Rosalina', fim: true },
        { t: 'Dizer a Honório que um dia a corda dele também vai ser trançada', fim: true }
      ]
    },
    espera: {
      txt: [
        'Na Pousada da Corda, quem tem um cobre por hora de estrada pode esperar o juiz seguinte. Uma peça de ouro são cem horas: quatro dias. Honório conta as moedas e anota. — Se não passar juiz com pena até a quinta, sobe na quinta.',
        'Rosalina para de trançar pela primeira vez. Olha para {voces} como quem olha para alguém que chegou pela estrada. — Vocês têm cara de juiz — diz. — Todo juiz que passa tem.'
      ],
      fx: [{ rep: 'povo', v: 1 }, { flag: 'l_no_cego_espera' }, { xp: 25 }],
      op: [
        { t: 'Dizer que talvez voltem pela Pousada antes da quinta', fim: true },
        { t: 'Desejar sorte e seguir viagem', fim: true }
      ]
    },
    segredo: {
      txt: [
        'Honório baixa a voz, o que nele quer dizer falar quase normal. — O soldo do Império. O meu tio aceitou. Daqui a um ano vem um juiz de toga, fixo, para a Encruzilhada, e acabou a farra dos juízes de passagem. Ninguém mais paga para esperar, ninguém mais pousa, ninguém mais para nos Outeiros. — Ele ri. — E a forca vai trabalhar todo dia.',
        'Rosalina ouviu. Os dedos dela param por um instante na corda, depois voltam.'
      ],
      fx: [{ flag: 'l_no_cego_segredo' }, { xp: 25 }],
      op: [
        { t: 'Aproveitar a conversa e distrair Honório para Rosalina afrouxar a trança', ir: 'tranca' },
        { t: 'Guardar o segredo e ir embora', fim: true }
      ]
    },
    calado: {
      txt: [
        'Honório olha {voces} de cima a baixo e decide que forasteiro com corda pergunta demais. — Cavaleiro? Que cavaleiro? — E volta a contar os fios, em voz alta, para ninguém mais falar.'
      ],
      op: [
        { t: 'Pagar a espera de Evaristo e deixar a corda em paz (1 po)', se: { ouro: 1 }, mostrar: 'A espera custa 1 po', fx: [{ ouro: -1 }], ir: 'espera' },
        { t: 'Ir embora', fim: true },
        { t: 'Ficar olhando Rosalina trançar até ela terminar', fim: true }
      ]
    },
    nada: {
      txt: [
        'Rosalina não pede nada. Continua trançando, fio por fio, a corda do pai, porque em Nó-Cego ninguém mais trança tão bem quanto ela, e o pai mesmo a ensinou. Quando termina, dá o nó de forca com perfeição, e beija o nó.'
      ],
      op: [
        { t: 'Ir embora sem dizer nada', fim: true },
        { t: 'Tirar o chapéu para ela, como se faz para um morto', fim: true }
      ]
    }
  }
});
C.chegada('m2_no_cego', { cena: 'l_no_cego', uma: 1 });

/* ======================================================================
   POUSADA DA CORDA (Outeiros da Forca)
   ====================================================================== */
C.pnj('l_pousada_rufino', { n: 'Rufino Lameiro', desc: 'Lavrador da Várzea condenado à forca por matar um carroceiro de Ferro na estrada do norte. Paga um cobre por hora para esperar um juiz com pena.' });
C.pnj('l_pousada_holm', { n: 'Cabo Edric Holm', desc: 'Cabo de Ferro, parceiro do carroceiro morto. Quer a sentença hoje.' });
C.pnj('l_pousada_venancio', { n: 'Venâncio Lousada', desc: 'Dono da Pousada da Corda. Entrega o pedaço de corda na porta e cobra a pousada de quem julga.' });

C.cena('l_pousada_corda', {
  t: 'A Corda na Porta',
  nos: {
    ini: {
      txt: [
        'A Pousada da Corda é uma casa de pedra na lombada da Serra da Corda, onde os Cordoeiros secam as cordas novas esticadas entre estacas, e o vento faz as cordas cantarem. Na porta, o dono, Venâncio Lousada, entrega a cada um de {voces} um pedaço de corda de um palmo. — Lei da passagem. Quem pousa nos Outeiros pode ser chamado a julgar. E não pode recusar.',
        'No pátio, num banco de pedra, um homem magro de mãos amarradas empilha moedas de cobre ao lado do corpo, uma por hora. A pilha está acabando. É Rufino Lameiro, lavrador da Várzea. Matou com uma pá um carroceiro de Ferro na estrada do norte. Ao lado dele, de braços cruzados, o parceiro do morto, o Cabo Edric Holm, conta as moedas com ele.',
        'O cabo fala como se lesse um relatório. — O carroceiro Tobin Arch levava grão do Rei. Esse aí pulou na estrada de pá na mão e o matou por causa do grão. Testemunha, eu. Lei de Ferro: morte por morte.',
        '— Chegaram juízes — diz Venâncio, com o tom de quem anuncia o jantar. — É a vez de vocês.'
      ],
      fx: [{ flag: 'l_c_pousada_corda' }],
      op: [
        { t: 'Ouvir Rufino antes de qualquer sentença', ir: 'ouvir' },
        { t: 'Revistar a carroça do morto, que está no pátio', teste: { per: 'investigacao', cd: 12 }, ok: 'carroca', falha: 'sentenca' },
        { t: 'Recusar o julgamento', ir: 'recusa' }
      ]
    },
    ouvir: {
      txt: [
        'Rufino fala de olhos baixos, como todo brumeiro. — Não tinha grão nenhum. Ele levava a minha filha. Doze anos. Comprou da minha mulher, que estava com fome, para vender como criada aos coletores do Dízimo, lá em cima, na floresta dos elfos. Eu corri atrás da carroça. A pá era o que eu tinha na mão.',
        'O cabo dá de ombros. — Mentira de condenado. — A pilha de cobres ao lado de Rufino tem mais três horas.'
      ],
      op: [
        { t: 'Revistar a carroça do morto, que está no pátio', teste: { per: 'investigacao', cd: 12 }, ok: 'carroca', falha: 'sentenca' },
        { t: 'Dar a sentença agora', ir: 'sentenca' }
      ]
    },
    carroca: {
      txt: [
        'Na carroça não há grão. Há palha, uma argola de ferro presa no estrado, um sapato pequeno de criança e, debaixo do banco, um caderno de contas com nomes de meninas e de meninos, idades, preços e uma coluna à direita: Clareira do Dízimo, entregue.',
        'O cabo vê o caderno na mão de {ator} e fica muito quieto. A filha de Rufino, dizem no pátio, foi achada correndo pela estrada e está com a avó, na Várzea.'
      ],
      fx: [{ flag: 'l_pousada_prova' }, { xp: 25 }],
      op: [
        { t: 'Mostrar o caderno a todos no pátio', ir: 'sentenca' },
        { t: 'Guardar o caderno e dar a sentença', ir: 'sentenca' }
      ]
    },
    sentenca: {
      txt: [
        'O pátio inteiro espera. Venâncio, os hóspedes, os dois Cordoeiros que vieram da Encruzilhada com a corda, o cabo, Rufino com a última moeda de cobre na mão. Nos Outeiros, a sentença de quem passa é cumprida no mesmo dia.',
        '{lider} levanta o pedaço de corda que recebeu na porta. É assim que se começa.'
      ],
      extra: [{ se: { flag: 'l_pousada_prova' }, txt: 'O caderno de contas passa de mão em mão pelo pátio. Os hóspedes leem os nomes e cospem no chão perto das botas do cabo.' }],
      op: [
        { t: 'Absolver Rufino', ir: 'absolvido' },
        { t: 'Condenar Rufino à forca, pela lei', ir: 'condenado' },
        { t: 'Sentenciar Rufino a um ano servindo a viúva do carroceiro, cortando lenha para a família do homem que matou', fx: [{ xp: 50 }, { flag: 'l_pousada_meio' }, { log: 'Na Pousada da Corda, Rufino Lameiro foi sentenciado a servir um ano a viúva do carroceiro de Ferro. O cabo aceitou, porque sem forca não há relatório.' }], fim: true },
        { t: 'Condenar o cabo, pelo que estava na carroça', se: { flag: 'l_pousada_prova' }, ir: 'cabo_condenado' }
      ]
    },
    absolvido: {
      txt: [
        'Os Cordoeiros enrolam a corda sem pressa. Rufino não acredita, depois acredita, e sai do pátio correndo pela estrada da Várzea, descalço, sem levar as moedas. O cabo cospe aos pés de {lider}. — A lei de Ferro tem memória. A de vocês, não.',
        'Venâncio Lousada serve a sidra fria da estrada a quem julgou, de graça, como manda o costume. Os hóspedes brindam ao Juiz Que Passa.'
      ],
      fx: [{ rep: 'povo', v: 1 }, { rep: 'ferro', v: -1 }, { xp: 50 }, { flag: 'l_pousada_absolvido' }],
      op: [
        { t: 'Beber a sidra gelada', fim: true },
        { t: 'Guardar o pedaço de corda: pode ser chamado de novo', fim: true }
      ]
    },
    condenado: {
      txt: [
        'Os Cordoeiros levam Rufino até a Encruzilhada antes do anoitecer. Ele não resiste. Na beira da estrada, pede só que não contem para a filha. O cabo assiste até o fim, de braços cruzados, e depois paga uma rodada para os juízes.',
        'Ninguém no pátio bebe.'
      ],
      extra: [{ se: { flag: 'l_pousada_prova' }, txt: 'O caderno de contas fica no bolso de {lider}, pesado como uma pedra. Quem condenou sabendo, condenou duas vezes.' }],
      fx: [{ rep: 'ferro', v: 1 }, { rep: 'povo', v: -1 }, { trevas: 1, em: 'lider' }, { flag: 'l_pousada_condenado' }],
      op: [
        { t: 'Recusar a rodada do cabo', fim: true },
        { t: 'Dormir na pousada como se nada tivesse acontecido', fim: true }
      ]
    },
    cabo_condenado: {
      txt: [
        'O pátio leva um instante para entender. Depois entende. O cabo puxa a espada, mas os hóspedes já estão de pé, e os dois Cordoeiros, que recebem dos quatro impérios cada um pelo seu morto, decidem depressa que um cabo de Ferro rende o mesmo que um lavrador da Várzea.',
        'Edric Holm sobe na forca da Encruzilhada ao anoitecer, xingando em três línguas. Rufino volta para a Várzea com o caderno de contas embaixo do braço, para mostrar a quem quiser ver. Durnhal, um dia, vai querer saber quem julgou.'
      ],
      fx: [{ rep: 'povo', v: 2 }, { rep: 'ferro', v: -2 }, { xp: 75 }, { flag: 'l_pousada_cabo_enforcado' }],
      op: [
        { t: 'Ficar para ver a corda esticar', fim: true },
        { t: 'Partir antes que chegue alguém de Durnhal', fim: true }
      ]
    },
    recusa: {
      txt: [
        'Venâncio pega de volta os pedaços de corda, um por um, com cara de quem recolhe uma ofensa. — Quem recusa a corda perde a pousada. — Os hóspedes viram as costas. No pátio, o cabo sorri: o próximo juiz que passar pela estrada é ele mesmo, que tem corda de outro dia no bolso.',
        'Rufino olha {voces} sair. A pilha de cobres está no fim.'
      ],
      fx: [{ rep: 'povo', v: -1 }, { flag: 'l_pousada_recusou' }],
      op: [
        { t: 'Ir embora sem olhar para o banco', fim: true },
        { t: 'Deixar algumas moedas de cobre na pilha de Rufino (1 po)', se: { ouro: 1 }, mostrar: 'Falta 1 po', fx: [{ ouro: -1 }], fim: true },
        { t: 'Voltar e pedir a corda de volta', ir: 'sentenca' }
      ]
    }
  }
});
C.chegada('m2_pousada_corda', { cena: 'l_pousada_corda', uma: 1 });

/* ======================================================================
   CARTÓRIO DAS PROMESSAS (Turfal do Vau) — missão A Promessa de Quirino
   ====================================================================== */
C.pnj('l_cartorio_leocadia', { n: 'Leocádia Bastião', desc: 'Tabeliã das covas do Turfal. Guarda o Livro das Promessas e quase todas as covas secas entre o vau e a Feira. Não pergunta: registra.' });
C.pnj('l_cartorio_clementina', { n: 'Clementina Covelo', desc: 'Mãe do Turfal que vendeu o corpo do filho doente para passar o inverno. O filho sarou.' });
C.pnj('l_cartorio_silverio', { n: 'Mestre Silvério Nevoeiro', desc: 'Alquimista do Porto dos Ossos que compra adiantado o corpo de crianças, porque osso pequeno vale mais.' });

C.missao('l_m_cartorio', {
  n: 'A Promessa de Quirino', tipo: 'secundaria', reg: 'brumafunda', nv: 2, grupo: 'qualquer',
  desc: 'No Cartório das Promessas, uma mãe quer desfazer a promessa do corpo do filho, que sarou. Promessa não se desfaz: se troca.',
  etapas: ['Ouvir da tabeliã Leocádia Bastião as condições para riscar a promessa de Quirino.', 'Achar no Porto dos Ossos o alquimista que comprou a promessa.', 'Voltar ao Cartório com a quitação, com outro corpo no lugar ou com fogo.']
});

C.cena('l_cartorio', {
  t: 'O Livro das Promessas',
  nos: {
    ini: {
      txt: [
        'O Cartório das Promessas é um casarão de tijolo de turfa, de janelas gradeadas e cheiro de cera, perto do Vau. Na porta, uma fila de gente pobre espera desde a véspera: velhos, mulheres, alguns com o defunto no carrinho de mão, à espera de uma cova seca que vague. Na fila há também mães com crianças pela mão. Isso é novo, e ninguém fala disso.',
        'Lá dentro, atrás de uma mesa de pinho, a tabeliã Leocádia Bastião tem as mãos cruzadas sobre o Livro das Promessas, grosso como um tronco. Cada página é um corpo vendido em vida. Diante dela, uma mulher de xale molhado, Clementina Covelo, aperta o ombro de um menino de sete anos, magro mas corado.',
        '— No outono ele estava morrendo de febre, e eu vendi o corpo dele ao alquimista do Porto para passarmos o inverno. Ele sarou. Ele sarou! Eu quero ele de volta no livro.',
        'Leocádia não levanta a voz. — Promessa não se desfaz, senhora. Promessa se troca. Ou se paga.'
      ],
      fx: [{ flag: 'l_c_cartorio' }],
      op: [
        { t: 'Perguntar à tabeliã o que seria preciso para riscar o nome do menino', ir: 'condicoes' },
        { t: 'Dar a Clementina dinheiro para o inverno, para ela não vender mais nada (5 po)', se: { ouro: 5 }, mostrar: 'Faltam 5 po', fx: [{ ouro: -5 }, { rep: 'povo', v: 1 }], ir: 'inverno' },
        { t: 'Ler por cima do ombro do escrivão os nomes da página aberta', teste: { per: 'investigacao', cd: 12 }, ok: 'pagina', falha: 'expulsos' },
        { t: 'Ir embora: o Turfal tem as suas leis', fim: true }
      ]
    },
    condicoes: {
      txt: [
        'Leocádia responde como quem recita. — Três caminhos. O comprador assina a quitação, e eu risco. Ou alguém põe no livro um corpo de igual peso no lugar do menino, e eu troco. Ou o menino morre, e o comprador recebe. — Faz uma pausa. — Há um quarto, que os moços do Turfal andam gritando na estrada: queimar o livro. Mas aí ninguém mais tem cova seca, porque as covas também estão escritas nele.',
        '— O comprador é Mestre Silvério Nevoeiro, alquimista, no Porto dos Ossos. Osso pequeno vale mais. Ele não vende barato o que comprou barato.'
      ],
      op: [
        { t: 'Prometer a Clementina ir ao Porto dos Ossos falar com o alquimista', fx: [{ missao: 'l_m_cartorio', etapa: 1 }, { xp: 25 }], fim: true },
        { t: 'Dizer a Clementina que não há o que fazer', fim: true },
        { t: 'Perguntar à tabeliã por que ela registra promessas de crianças', ir: 'porque' }
      ]
    },
    porque: {
      txt: [
        'Leocádia olha para a fila pela janela gradeada. — Porque, se eu não registrar, eles vendem do mesmo jeito, sem papel, no brejo, e lá ninguém garante nada a ninguém. No meu livro ao menos o preço é escrito. — E, depois de um tempo: — E porque o livro é a única coisa que eu sei fazer. Faz trinta anos que eu não sei fazer outra.'
      ],
      op: [
        { t: 'Prometer a Clementina ir ao Porto dos Ossos', fx: [{ missao: 'l_m_cartorio', etapa: 1 }, { xp: 25 }], fim: true },
        { t: 'Sair do cartório sem prometer nada', fim: true }
      ]
    },
    inverno: {
      txt: [
        'Clementina olha as moedas, olha o filho e chora em silêncio, de rosto virado, à moda de Brumafunda. — Com isso a gente passa sem vender mais nada. Mas o Quirino continua no livro. Continua prometido.',
        'O menino puxa a manga de {lider}. Tem uma fita parda amarrada no tornozelo, desbotada de tanto lavar.'
      ],
      op: [
        { t: 'Perguntar à tabeliã como se tira a fita', ir: 'condicoes' },
        { t: 'Dizer que já fizeram o que podiam', fim: true }
      ]
    },
    pagina: {
      txt: [
        'A página aberta é da letra N. Nevoeiro, Silvério, alquimista, Porto dos Ossos. Abaixo do nome, uma coluna de nomes pequenos, com idades: sete, nove, cinco, onze, seis. Ao lado de cada um, o preço, e em alguns, uma data de entrega. Quirino Covelo, sete anos, é a última linha.',
        'O escrivão percebe e fecha o livro. Leocádia não se zanga. — O livro é público para quem tem promessa nele. Vocês agora têm uma: a de não contar o que leram.'
      ],
      fx: [{ flag: 'l_cartorio_leu' }, { xp: 25 }],
      op: [
        { t: 'Perguntar à tabeliã como se risca um nome', ir: 'condicoes' },
        { t: 'Ir direto ao Porto dos Ossos procurar esse alquimista', fx: [{ missao: 'l_m_cartorio', etapa: 1 }], fim: true }
      ]
    },
    expulsos: {
      txt: [
        'O escrivão fecha o livro com estrondo, e dois turfeiros grandes da fila acompanham {voces} até a porta, educadamente, segurando pelos cotovelos. Do lado de fora, Clementina sai também, com o menino, e para ao lado de {voces} sem saber por quê.',
        '— O comprador é o alquimista do Porto, Mestre Silvério Nevoeiro — diz ela. — Ele não devolve nada a ninguém.'
      ],
      op: [
        { t: 'Prometer a ela ir ao Porto dos Ossos', fx: [{ missao: 'l_m_cartorio', etapa: 1 }], fim: true },
        { t: 'Desejar sorte e partir', fim: true }
      ]
    }
  }
});
C.chegada('m2_cartorio', { cena: 'l_cartorio', uma: 1 });

C.cena('l_cartorio_aceitar', {
  t: 'A Fita Desbotada',
  nos: {
    ini: {
      txt: [
        'Clementina Covelo continua na fila do Cartório, todo dia, sem nada para entregar. Quirino brinca de nó na escada, com a fita parda no tornozelo. Ela reconhece {voces} e se levanta.',
        '— A tabeliã diz que promessa se troca ou se paga. Eu não tenho com que pagar, e não tenho o que trocar. Mas vocês têm cara de quem vai ao Porto dos Ossos.'
      ],
      op: [
        { t: 'Prometer ir ao Porto dos Ossos falar com o alquimista', fx: [{ missao: 'l_m_cartorio', etapa: 1 }], fim: true },
        { t: 'Dizer que não podem agora', fim: true }
      ]
    }
  }
});
C.acao('m2_cartorio', { t: 'Falar com Clementina Covelo, na fila do Cartório', cena: 'l_cartorio_aceitar', se: [{ flag: 'l_c_cartorio' }, { missao: 'l_m_cartorio', estado: 'nova' }], missao: 'l_m_cartorio', ico: 'fala' });

C.cena('l_cartorio_porto', {
  t: 'Osso Pequeno Vale Mais',
  nos: {
    ini: {
      txt: [
        'A oficina de Mestre Silvério Nevoeiro fica no fim do cais do Porto dos Ossos, entre um armazém de costelas de baleia e uma taverna de marinheiros. Lá dentro há alambiques, frascos e prateleiras de ossos limpos e etiquetados por tamanho, do maior para o menor. As prateleiras de baixo são as mais cheias.',
        'O alquimista é um homem gentil, de óculos redondos, que oferece chá. Ouve sobre Quirino e sorri com pena. — Paguei três peças por aquele menino quando ninguém mais pagava nada. A mãe agradeceu. Agora o menino sarou, e o meu dinheiro? Osso de criança vale o triplo em qualquer bancada de Sahrim. Eu não sou monstro. Sou comerciante.'
      ],
      op: [
        { t: 'Comprar de volta a promessa (15 po)', se: { ouro: 15 }, mostrar: 'Ele quer 15 po pela quitação', fx: [{ ouro: -15 }], ir: 'quitacao' },
        { t: 'Ameaçá-lo até ele assinar a quitação', teste: { per: 'intimidacao', cd: 13 }, ok: 'quitacao_medo', falha: 'expulso' },
        { t: 'Convencê-lo de que a febre estragou o osso do menino', teste: { per: 'enganacao', cd: 13 }, ok: 'quitacao_engano', falha: 'expulso' },
        { t: 'Oferecer um corpo adulto no lugar: o de um de {voces}, prometido para quando morrer', ir: 'troca' }
      ]
    },
    quitacao: {
      txt: [
        'Silvério conta as moedas com cuidado, escreve a quitação com letra caprichada, sopra a tinta e entrega. — Negócio é negócio. Digam à mãe que eu desejo saúde ao menino. Sinceramente.',
        'Ele parece sincero. É o pior.'
      ],
      fx: [{ flag: 'l_cartorio_quitacao' }, { missao: 'l_m_cartorio', etapa: 2 }, { xp: 50 }],
      op: [
        { t: 'Guardar a quitação e voltar ao Cartório', fim: true },
        { t: 'Olhar as prateleiras de baixo antes de sair', fim: true }
      ]
    },
    quitacao_medo: {
      txt: [
        'Os óculos de Silvério escorregam pelo nariz. Ele assina a quitação com a mão tremendo e a empurra pela mesa sem tocar em {voces}. — Saiam. Saiam. — Quando a porta fecha, ele já está escrevendo uma carta, e não é para a mãe do menino.'
      ],
      fx: [{ flag: 'l_cartorio_quitacao' }, { flag: 'l_cartorio_silverio_inimigo' }, { missao: 'l_m_cartorio', etapa: 2 }, { xp: 50 }],
      op: [
        { t: 'Voltar ao Cartório com a quitação', fim: true },
        { t: 'Quebrar um frasco na saída, de propósito', fim: true }
      ]
    },
    quitacao_engano: {
      txt: [
        '{ator} fala de febre que entra no tutano, de osso que fica mole e amarelo, de alquimistas de Sahrim que devolvem mercadoria estragada e não compram mais do mesmo fornecedor. Silvério escuta, primeiro com um sorriso, depois sem ele. Faz contas.',
        '— Três peças e um nome bom no mercado — resmunga, e assina a quitação por três peças, que {voces} paga{m} na hora. — Osso doente, era só o que me faltava.'
      ],
      fx: [{ ouro: -3 }, { flag: 'l_cartorio_quitacao' }, { missao: 'l_m_cartorio', etapa: 2 }, { xp: 75 }],
      op: [
        { t: 'Sair antes que ele pense melhor', fim: true },
        { t: 'Agradecer com a cara séria', fim: true }
      ]
    },
    troca: {
      txt: [
        'Silvério tira os óculos e limpa as lentes, devagar. — Um corpo adulto, de gente de estrada, forte, com cicatrizes, morto longe ou perto, ninguém sabe quando. É uma aposta. — Ele sorri. — Eu gosto de apostas. Aceito, se a tabeliã escrever.',
        'Ele escreve um bilhete para Leocádia Bastião, com a troca: o menino sai do livro, e um de {voces} entra.'
      ],
      fx: [{ flag: 'l_cartorio_troca' }, { missao: 'l_m_cartorio', etapa: 2 }, { xp: 50 }],
      op: [
        { t: 'Levar o bilhete ao Cartório', fim: true },
        { t: 'Perguntar o que ele faz com os ossos grandes', fim: true }
      ]
    },
    expulso: {
      txt: [
        'Silvério toca uma sineta, e dois estivadores do cais, de braços do tamanho de costelas de baleia, aparecem na porta. — Os senhores já terminaram o chá. — Não terminou bem. Mas a promessa continua no livro, e a tabeliã falou de outros caminhos.'
      ],
      fx: [{ missao: 'l_m_cartorio', etapa: 2 }],
      op: [
        { t: 'Voltar ao Cartório e pensar em outro caminho', fim: true },
        { t: 'Esperar o alquimista sair da oficina, à noite', fim: true }
      ]
    }
  }
});
C.acao('porto_ossos', { t: 'Procurar a oficina de Mestre Silvério Nevoeiro, o alquimista', cena: 'l_cartorio_porto', se: { missao: 'l_m_cartorio', etapa: 1 }, missao: 'l_m_cartorio', ico: 'fala' });

C.cena('l_cartorio_fim', {
  t: 'Riscar, Trocar ou Queimar',
  nos: {
    ini: {
      txt: [
        'Leocádia Bastião recebe {voces} com o Livro das Promessas aberto na letra N, como se soubesse. Clementina está na fila, com Quirino no colo. A fila inteira olha.'
      ],
      extra: [
        { se: { flag: 'l_cartorio_quitacao' }, txt: 'A quitação de Mestre Silvério está na mão de {lider}, com a tinta ainda brilhando.' },
        { se: { flag: 'l_cartorio_troca' }, txt: 'O bilhete do alquimista, com a troca escrita, está na mão de {lider}.' }
      ],
      op: [
        { t: 'Entregar a quitação do alquimista', se: { flag: 'l_cartorio_quitacao' }, ir: 'riscado' },
        { t: 'Entregar o bilhete da troca e pôr um nome de {voces} no livro', se: { flag: 'l_cartorio_troca' }, ir: 'trocado' },
        { t: 'Arrancar o Livro das Promessas da mesa e jogá-lo no fogo da lareira', ir: 'fogo' },
        { t: 'Dizer a Clementina que não conseguiram', ir: 'falhou' }
      ]
    },
    riscado: {
      txt: [
        'Leocádia lê a quitação duas vezes, confere a assinatura e passa uma linha reta, de régua, sobre o nome de Quirino Covelo. Cobra um cobre pelo risco, porque risco também é registro. Depois chama o menino e, com uma tesoura de linha, corta ela mesma a fita parda do tornozelo dele.',
        'Clementina não chora. Em Brumafunda, quem ganha não chora. Ela só aperta a mão de {lider} entre as duas mãos e diz, baixinho, a coisa que se diz aos que voltam: — Volta contado uma vez só.'
      ],
      fx: [{ xp: 200 }, { ouro: 10 }, { rep: 'povo', v: 2 }, { flag: 'l_cartorio_riscado' }, { missao: 'l_m_cartorio', fim: 'concluida' }],
      op: [
        { t: 'Responder que a terra segure o menino por muito tempo', fim: true },
        { t: 'Olhar a fila de mães que ainda espera na porta', fim: true }
      ]
    },
    trocado: {
      txt: [
        'Leocádia lê o bilhete, levanta os olhos e pergunta qual de {voces} entra no livro. Molha a pena. Escreve com a letra miúda de sempre, e risca o nome do menino na linha de cima. Depois amarra uma fita parda no tornozelo de quem se ofereceu, com três voltas e uma laçada.',
        'Quirino olha a fita no tornozelo de um estranho e não entende. Clementina entende e não consegue dizer nada. A fila inteira, na porta, tira o chapéu, como se tira para um morto.'
      ],
      fx: [{ cond: 'abencoado', em: 'escolher' }, { xp: 250 }, { rep: 'povo', v: 3 }, { flag: 'l_cartorio_heroi_prometido' }, { missao: 'l_m_cartorio', fim: 'concluida' }],
      op: [
        { t: 'Sair do cartório com a fita no tornozelo', fim: true },
        { t: 'Dizer à tabeliã que o alquimista vai esperar muito', fim: true }
      ]
    },
    fogo: {
      txt: [
        'O livro é pesado como um tronco e queima mal, como turfa molhada, soltando uma fumaça doce que enche o cartório. Leocádia não tenta salvá-lo. Fica de pé atrás da mesa, olhando trinta anos de letra miúda virarem cinza, com as mãos cruzadas.',
        'Na fila, metade grita de alegria e a outra metade grita de pavor: as covas secas também estavam no livro, e agora ninguém sabe de quem é o quê. A fita de Quirino continua no tornozelo dele, mas não vale mais nada. Nem a de ninguém. Nem as covas pagas.',
        '— Agora o Turfal vai enterrar no brejo, como antigamente — diz Leocádia, por fim. — E os mortos de lá voltam. Vocês sabiam disso quando acenderam.'
      ],
      fx: [{ trevas: 1, em: 'lider' }, { xp: 150 }, { rep: 'povo', v: 1 }, { flag: 'l_cartorio_queimado' }, { missao: 'l_m_cartorio', fim: 'concluida' }],
      op: [
        { t: 'Sair pela fumaça sem responder', fim: true },
        { t: 'Dizer que antes no brejo do que numa bancada de alquimista', fim: true }
      ]
    },
    falhou: {
      txt: [
        'Clementina já sabia. Agradece mesmo assim, à moda de Brumafunda, com uma frase curta e um suspiro. — Pois. — E volta para a fila, onde o lugar dela continua guardado, porque no Turfal ninguém toma o lugar de quem espera.',
        'Quirino continua prometido. Com sorte, vai viver muito. O alquimista também.'
      ],
      fx: [{ xp: 50 }, { missao: 'l_m_cartorio', fim: 'falhou' }],
      op: [
        { t: 'Ir embora do Cartório', fim: true },
        { t: 'Deixar uma moeda na mão do menino (1 po)', se: { ouro: 1 }, mostrar: 'Falta 1 po', fx: [{ ouro: -1 }], fim: true },
        { t: 'Prometer voltar se encontrarem outro caminho', fim: true }
      ]
    }
  }
});
C.acao('m2_cartorio', { t: 'Voltar à tabeliã com o destino de Quirino', cena: 'l_cartorio_fim', se: { missao: 'l_m_cartorio', etapa: 2 }, missao: 'l_m_cartorio', ico: 'mao' });

/* ======================================================================
   CASAL DOS NOIVOS (Várzea dos Noivos)
   ====================================================================== */
C.pnj('l_noivos_teodora', { n: 'Teodora Urzal', desc: 'Viúva da Várzea. Quer casar o filho morto com a vizinha, para que ele fique deitado por amor.' });
C.pnj('l_noivos_idalina', { n: 'Idalina Salgueiro', desc: 'Moça de dezesseis anos escolhida para casar com o morto da casa vizinha. Gosta de um rapaz vivo.' });
C.pnj('l_noivos_bartolomeu', { n: 'Bartolomeu Sapal', desc: 'Meirinho do barão Aldemar Lousão. Vai a todo casamento com morto para anotar a terra que o barão ganha.' });

C.cena('l_casal_noivos', {
  t: 'O Casamento do Oitavo Dia',
  nos: {
    ini: {
      txt: [
        'O Casal dos Noivos é uma aldeia de casas baixas no meio da Várzea, cercada de cemitérios pequenos, um para cada família, de cerca branca. Em todas as mesas há um prato a mais, virado para baixo. Na porta das casas, pintada a cal, a Noiva da Cheia caminha para dentro da água.',
        'Hoje é o oitavo dia de Genésio Urzal, dezenove anos, morto solteiro de febre de pântano. Na Várzea, morto solteiro casa no oitavo dia, ao lado da cova, para ter por que ficar deitado. A mãe dele, Teodora, escolheu a vizinha: Idalina Salgueiro, dezesseis anos, de anel de junco trançado na mão e cara de quem vai ao próprio enterro. Na cerca, um rapaz vivo chamado Cosme olha sem poder entrar.',
        'A terra da cova já se mexe um pouco, por baixo. Numa ponta do cemitério, de chapéu e livro, está Bartolomeu Sapal, o meirinho do barão: quem casa com morto não pode herdar nem vender terra, e a família de Idalina tem um bom pedaço de várzea. Na outra ponta, uma irmã da Abadia da Morte Una, Irmã Brígida, oferece em voz baixa levar o rapaz para uma morte de verdade, sem noiva nem prego.'
      ],
      fx: [{ flag: 'l_c_casal_noivos' }, { descobre: 'm2_velario' }],
      op: [
        { t: 'Deixar o casamento acontecer: é o costume da Várzea', ir: 'casamento' },
        { t: 'Oferecer-se para casar com o morto no lugar de Idalina', ir: 'heroi' },
        { t: 'Convencer Teodora a entregar o filho às irmãs da Abadia', teste: { per: 'persuasao', cd: 13 }, ok: 'abadia', falha: 'meirinho' },
        { t: 'Perguntar ao meirinho o que o barão faz num casamento de pobre', ir: 'meirinho' }
      ]
    },
    casamento: {
      txt: [
        'Idalina se ajoelha ao lado da cova, e Teodora amarra a mão dela num cordão de junco que desce até a terra. Diz-se o sim pelo morto e pela viva. Depois parte-se o bolo de noivado em duas metades: uma Idalina come, a outra é enterrada no leito. A terra para de se mexer. Genésio ficou.',
        'Bartolomeu anota no livro, com letra cuidadosa, a terra da família Salgueiro. Cosme vai embora da cerca sem dizer nada. Idalina usa o anel de junco até o fim da vida.'
      ],
      fx: [{ xp: 25 }, { flag: 'l_noivos_casou' }],
      op: [
        { t: 'Aceitar um pedaço do bolo de viúva que oferecem', fim: true },
        { t: 'Ir embora antes do licor de urze', fim: true },
        { t: 'Dizer a Idalina que sente muito', fim: true }
      ]
    },
    heroi: {
      txt: [
        'O cemitério inteiro se vira. Teodora olha {voces} de cima a baixo, como quem escolhe um genro. — Forasteiro não tem terra para o barão tomar — diz o meirinho, fechando o livro, decepcionado. — Faça como quiser.',
        '{ator} se ajoelha ao lado da cova. Teodora amarra o cordão de junco, diz o sim pelo filho, e o sim de {ator} sai mais firme do que se esperava. Meio bolo para a boca, meio bolo para a terra. A terra para de se mexer.',
        'Idalina tira o anel de junco do próprio dedo e o põe no dedo de {ator}. Do lado de fora da cerca, Cosme tira o chapéu.'
      ],
      fx: [{ cond: 'abencoado', em: 'escolher' }, { rep: 'povo', v: 2 }, { xp: 75 }, { flag: 'l_noivos_heroi_casado' }],
      op: [
        { t: 'Prometer a Teodora uma noite por ano ao lado da cova', fim: true },
        { t: 'Beber o licor de urze do noivo, como manda o costume', fim: true }
      ]
    },
    abadia: {
      txt: [
        'Teodora chora sem barulho, abraçada à cruz da cova. — Ele vai descansar? De verdade? — Irmã Brígida diz que sim. É a primeira vez que alguém diz isso a uma mãe da Várzea em muitos anos.',
        'Desenterram Genésio antes do pôr do sol e o deitam numa carroça, de frente para o céu, sem pregos. O meirinho fecha o livro com força. — O barão vai saber. E Ferro vai saber. Já pedimos soldados para cuidar da Abadia.'
      ],
      fx: [{ rep: 'igreja', v: 1 }, { xp: 50 }, { flag: 'l_noivos_abadia' }],
      op: [
        { t: 'Escoltar a carroça até a Abadia, por via das dúvidas', luta: { inim: [['bandido', 3]], ok: 'escolta' } },
        { t: 'Deixar a irmã seguir sozinha e ficar com Idalina', fim: true },
        { t: 'Dizer ao meirinho que conte ao barão também o nome de {voces}', fim: true }
      ]
    },
    escolta: {
      txt: [
        'No Ribeiro da Abadia, três homens do barão de porrete na mão esperavam a carroça, para devolver o morto à cova e a terra ao livro. Não esperavam espadas. A carroça chega à Abadia ao anoitecer, e as irmãs dizem o nome de Genésio três vezes, de frente para o céu.',
        'Ele não volta. Teodora, quando souber, vai sentar ao lado de uma cova vazia uma noite por mês, contando as novidades a ninguém, e vai dizer que é melhor assim.'
      ],
      fx: [{ rep: 'igreja', v: 1 }, { rep: 'povo', v: 1 }, { xp: 50 }],
      op: [
        { t: 'Ficar para o sino da Abadia', fim: true },
        { t: 'Voltar à Várzea antes que o barão mande mais gente', fim: true }
      ]
    },
    meirinho: {
      txt: [
        'Bartolomeu Sapal responde sem vergonha, porque está tudo na lei. — Casada com morto, a menina não herda. O pai dela morre um dia, a terra fica sem herdeiro, e o que fica sem herdeiro na Várzea é do barão. É assim que a Várzea inteira vai sendo dele, um casamento de cada vez. — Ele sorri. — É lei. Lei triste, mas lei.',
        'Teodora ouve. Idalina ouve. O pai de Idalina, que estava calado no canto do cemitério, ouve também.'
      ],
      op: [
        { t: 'Dizer em voz alta, para todo o cemitério, o que o barão ganha com esses casamentos', ir: 'todos' },
        { t: 'Oferecer-se para casar com o morto, e o barão que fique sem a terra', ir: 'heroi' },
        { t: 'Voltar ao casamento sem dizer nada', ir: 'casamento' }
      ]
    },
    todos: {
      txt: [
        'Na Várzea todo mundo sabia, mas ninguém tinha dito em voz alta num cemitério. O pai de Idalina tira a filha da beira da cova pelo braço. Teodora grita que o filho dela vai raspar, e tem razão: a terra se mexe mais.',
        'Quem se adianta é uma velha de anel de junco no dedo, a viúva Agripina, que já é casada com um morto há trinta anos e não tem terra nenhuma para perder. — Eu caso. Morto a mais, morto a menos. — E casa. Meio bolo para a boca, meio para a terra. Genésio fica. O meirinho vai embora com o livro em branco.'
      ],
      fx: [{ rep: 'povo', v: 2 }, { xp: 75 }, { flag: 'l_noivos_agripina' }],
      op: [
        { t: 'Beijar a mão de Agripina', fim: true },
        { t: 'Seguir o meirinho com os olhos até ele sumir na várzea', fim: true }
      ]
    }
  }
});
C.chegada('m2_casal_noivos', { cena: 'l_casal_noivos', uma: 1 });

/* ======================================================================
   VELÁRIO (Várzea dos Noivos)
   ====================================================================== */
C.pnj('l_velario_olegario', { n: 'Mestre Olegário Corvelo', desc: 'Mestre dos barqueiros do Velário. Vende velas que não apagam, por cinco peças.' });
C.pnj('l_velario_severina', { n: 'Severina Ribanceira', desc: 'Viúva da Várzea. A vela do barquinho do marido apagou antes do meio do lago.' });

C.cena('l_velario', {
  t: 'A Vela que Apagou',
  nos: {
    ini: {
      txt: [
        'O Velário é uma aldeia de barqueiros na beira do Lago das Velas, um lago raso e redondo onde as cheias se demoram. Cada morto da Várzea ganha um barquinho de casca com uma vela acesa, solto no lago na oitava noite. Se a vela chega ao meio do lago acesa, o morto fica. Se apaga antes, ele vai raspar. De noite o lago inteiro brilha, como um céu deitado.',
        'Na barraca do mestre dos barqueiros, Olegário Corvelo, vendem-se duas velas: a de sebo, por um cobre, e a de cera branca, que não apaga, por cinco peças de ouro. Os pobres compram a de sebo.',
        'Na beira da água, uma viúva de xale preto, Severina Ribanceira, olha o barquinho do marido parado na metade do caminho, com a vela apagada. Ela não chora com barulho. Mas treme. Na lama, junto aos pés dela, há marcas molhadas de pés descalços saindo da água, que ninguém mais parece notar.'
      ],
      fx: [{ flag: 'l_c_velario' }],
      op: [
        { t: 'Comprar uma vela que não apaga para Severina (5 po)', se: { ouro: 5 }, mostrar: 'A vela de cera custa 5 po', fx: [{ ouro: -5 }], ir: 'vela' },
        { t: 'Seguir as pegadas molhadas e vigiar o lago à noite', teste: { per: 'furtividade', cd: 12 }, ok: 'flagra', falha: 'foge' },
        { t: 'Ajudar Severina a velar a cova do marido nesta oitava noite', ir: 'velada' },
        { t: 'Deixar a viúva com a vela dela e seguir', fim: true }
      ]
    },
    vela: {
      txt: [
        'Olegário embrulha a vela de cera num pano limpo e a entrega com uma reverência. Severina rema até o barquinho do marido, troca a vela e a acende com as mãos em concha. A chama vai até o meio do lago e passa. Ela volta remando devagar, sem chorar, e só aperta o pulso de {lider} com os dedos frios.',
        'Mas as pegadas molhadas continuam na lama, e outras velas de sebo, de outros pobres, vão se apagando uma a uma, longe da margem, sem vento.'
      ],
      fx: [{ rep: 'povo', v: 1 }, { xp: 25 }],
      op: [
        { t: 'Vigiar o lago mesmo assim', teste: { per: 'furtividade', cd: 12 }, ok: 'flagra', falha: 'foge' },
        { t: 'Ir dormir: já fizeram a parte de vocês', fim: true }
      ]
    },
    flagra: {
      txt: [
        'Perto da meia-noite, uma cabeça aparece na água entre os barquinhos dos pobres, sem fazer barulho. É um rapaz com um caniço oco na boca. Ele nada até uma vela de sebo, sopra pelo caniço, e a vela apaga. Depois a seguinte. Depois a seguinte. Nas velas de cera, não toca.',
        'Quando sai da água, {voces} {estao} esperando. É Zebedeu Corvelo, o filho do mestre dos barqueiros. — Meu pai me mata — diz ele, tremendo de frio. — Vela que apaga vende vela que não apaga.'
      ],
      fx: [{ xp: 50 }, { flag: 'l_velario_flagra' }],
      op: [
        { t: 'Levar Zebedeu à beira do lago e contar a todos', ir: 'exposto' },
        { t: 'Cobrar do mestre o preço do silêncio', ir: 'silencio' },
        { t: 'Soltar o rapaz com um aviso e uma promessa: nunca mais', fx: [{ rep: 'povo', v: 1 }, { xp: 25 }, { flag: 'l_velario_aviso' }, { log: 'No Velário, Zebedeu Corvelo jurou pelo avô que nunca mais apagaria vela de pobre. Nas noites seguintes, só o vento apagou alguma.' }], fim: true }
      ]
    },
    exposto: {
      txt: [
        'De manhã a Várzea inteira está na beira do Lago das Velas. Os viúvos que compraram vela de sebo fazem as contas em silêncio: quantos dos seus rasparam por causa de um caniço. Olegário Corvelo não nega. Diz que o lago é dele e que o comércio é dele.',
        'O barão Aldemar Lousão, que cobra imposto de tudo o que flutua na Várzea, manda dizer que o assunto é do barão. Mas naquela noite as famílias pobres velam os próprios barcos na beira da água, com tocha, e nenhuma vela de sebo se apaga.'
      ],
      fx: [{ rep: 'povo', v: 2 }, { xp: 50 }, { flag: 'l_velario_exposto' }],
      op: [
        { t: 'Ficar para a noite das tochas', fim: true },
        { t: 'Ir embora antes que o barão mande perguntar quem contou', fim: true }
      ]
    },
    silencio: {
      txt: [
        'Olegário recebe {voces} na barraca, com o filho molhado tremendo atrás. Paga dez peças sem discutir e acrescenta duas velas de cera de presente. — Ninguém fica pobre vendendo luz — diz. — Vocês acabam de aprender isso.',
        'Na noite seguinte, as velas de sebo voltam a se apagar no meio do lago, uma a uma, sem vento.'
      ],
      fx: [{ ouro: 10 }, { trevas: 1, em: 'lider' }, { rep: 'povo', v: -1 }, { flag: 'l_velario_silencio' }],
      op: [
        { t: 'Contar as moedas longe da água', fim: true },
        { t: 'Dar uma das velas de cera a Severina', fx: [{ rep: 'povo', v: 1 }], fim: true }
      ]
    },
    foge: {
      txt: [
        'Um pé escorrega na lama, a água faz barulho, e uma cabeça entre os barquinhos mergulha e some. Do outro lado do lago, alguém sai correndo para o mato, pingando. As velas de sebo, pelo menos naquela noite, param de se apagar.',
        'Severina olha o barquinho do marido, ainda parado e escuro na metade do caminho. Esta é a oitava noite dele.'
      ],
      op: [
        { t: 'Velar a cova com ela, até o amanhecer', ir: 'velada' },
        { t: 'Ir dormir e torcer pelo melhor', fim: true }
      ]
    },
    velada: {
      txt: [
        'O cemitério da família Ribanceira é cercado de branco e alaga até a canela. Severina senta ao lado da cova do marido, debaixo de um cobertor, e conta a ele as novidades da casa, baixinho. Perto da madrugada a terra começa a se mexer, e uma mão inchada sai da lama.',
        'Severina não grita. Pega a pá que trouxe e olha para {voces}.'
      ],
      op: [
        { t: 'Segurar o morto enquanto ela prega', luta: { inim: [['inquieto', 1]], ok: 'pregado' } },
        { t: 'Deixar que ela faça sozinha, como manda o costume da família', ir: 'pregado' }
      ]
    },
    pregado: {
      txt: [
        'O marido de Severina volta para baixo da terra de bruços, com pregos novos nos tornozelos e o cordão de junco ainda no pulso. A viúva alisa a lama com a mão e diz "fica", e depois diz o nome dele, contra todos os costumes, uma vez só.',
        'De manhã, ela leva {voces} até a barraca de Olegário e compra, com o dinheiro da horta, a vela de cera que não apaga. Para o próximo ano.'
      ],
      fx: [{ xp: 50 }, { rep: 'povo', v: 1 }],
      op: [
        { t: 'Dizer a Severina "que a terra te segure"', fim: true },
        { t: 'Partir antes que o lago acenda de novo', fim: true }
      ]
    }
  }
});
C.chegada('m2_velario', { cena: 'l_velario', uma: 1 });

/* ======================================================================
   Rumores desta parte
   ====================================================================== */
C.rumor({ reg: ['brumafunda', 'vale_putrido'], txt: 'Rio abaixo da Abadia, os redeiros da Ponte das Redes pescam os mortos da peste com rede de margem a margem. Dizem que este outono a rede anda pegando gente que ainda respira, de braço cortado.', descobre: 'm2_ponte_redes' });
C.rumor({ reg: 'brumafunda', txt: 'Perto da foz do Rio Lodo fica o Convento das Carpideiras, onde se chora dia e noite, em turnos, para os mortos ficarem deitados. Quem dorme na hospedaria do muro dorme com algodão nos ouvidos. Dizem que o pior é quando o choro para.', descobre: 'm2_carpideiras', se: { flag: 'l_c_ponte_redes' } });
C.rumor({ reg: ['brumafunda', 'durnhal'], txt: 'Lá em cima dos Outeiros, acima da névoa, os cordoeiros de Nó-Cego trançam as cordas da forca da Encruzilhada. Dizem que corda que arrebenta é sentença desfeita, e que por isso os Cordoeiros conferem fio por fio.', descobre: 'm2_no_cego' });
C.rumor({ reg: ['brumafunda', 'durnhal', 'vale_putrido'], txt: 'Quem pousa na Pousada da Corda, na Serra da Corda, ganha um pedaço de corda na porta e pode ser chamado a julgar. Não pode recusar. E o condenado paga um cobre por hora para esperar um juiz com mais pena.', descobre: 'm2_pousada_corda' });
C.rumor({ reg: 'brumafunda', txt: 'A tabeliã das covas, Leocádia Bastião, guarda no Cartório das Promessas, perto do Vau, o livro onde está escrito para quem vai o corpo de cada pobre do Turfal. Ultimamente há mães na fila com crianças pela mão.', descobre: 'm2_cartorio' });
C.rumor({ reg: 'brumafunda', txt: 'Na Várzea dos Noivos, quem morre solteiro casa no oitavo dia, ao lado da cova, para ter por que ficar deitado. No Casal dos Noivos o barão manda um meirinho a cada casamento, e o meirinho vai com um livro.', descobre: 'm2_casal_noivos' });
C.rumor({ reg: 'brumafunda', txt: 'No Velário, à beira do Lago das Velas, vendem duas velas para os barquinhos dos mortos: a de sebo, que apaga, e a de cera, que não apaga e custa cinco peças. Os pobres dizem que as de sebo apagam sem vento.', descobre: 'm2_velario', se: { flag: 'l_c_casal_noivos' } });
C.rumor({ reg: ['brumafunda', 'durnhal'], txt: 'Dizem nos Outeiros que o carrasco-mor aceitou soldo do Império, e que daqui a um ano vem um juiz de toga fixo para a Encruzilhada. Acabou a lei da passagem. A forca vai trabalhar todo dia.', se: { flag: 'l_no_cego_segredo' } });
C.rumor({ reg: 'brumafunda', txt: 'O Livro das Promessas virou cinza, e o Turfal voltou a enterrar no brejo. Há quem agradeça e há quem jure que vai pôr fogo em outra coisa: em quem acendeu.', se: { flag: 'l_cartorio_queimado' } });
C.rumor({ reg: ['brumafunda', 'vale_putrido'], txt: 'Os redeiros moços do Baixo Lodo cortaram as redes da Ponte, e o Rio Lodo leva agora os mortos da febre direto para o mar. A Madre das carpideiras manda chorar o dobro.', se: { flag: 'l_redes_cortadas' } });
