/* Crônicas de Vaelmor — os Mártires da Alva (prefixo mr_). Parte 1: o que é comum aos seis, a madrugada da
   Turfeira, a morte fora de cena (mrFora) e o arco de Tito Juncal (a Marca).
   Fonte canônica: docs/REINOS.md, seção 12, e REINOS_MARTIRES em js/culturas_4.js.
   Partes: martires.js (comum, madrugada, Tito), martires_2.js (Anselmo, Jamila), martires_3.js (Avelã, Estêvão),
   martires_4.js (Hua-Lin, a Carta com os nomes dos mortos e a volta dos mártires na luta final).

   Flags de cada mártir (id: tito, anselmo, jamila, avela, estevao, hualin):
     mr_<id>_conhecido  o grupo sabe quem é e onde mora      mr_<id>_vinculo   o laço foi feito (primeiro favor)
     mr_<id>_sinal      o reino começou a fechar o cerco     mr_<id>_preso     o martírio está marcado
     mr_<id>_morto      morreu (em cena ou fora dela)        mr_<id>_salvo     a salvação rara deu certo (vive)
     mr_<id>_testemunha o grupo viu morrer                   mr_<id>_paz / mr_<id>_furia  como morreu
     mr_<id>_resgatado  tirado à força: morre depois         mr_<id>_luto      o grupo fez o luto (enterro, relíquia)
     mr_<id>_negado / mr_<id>_pintado  a Igreja da Luz Tripla tentou tomar o morto: o grupo negou, ou deixou
   Contadores: mr_mortos, mr_testemunhos, mr_alva (o quanto os da Alva confiam no grupo).
   Ligação com o fim: martires_4.js (mr_voltam) marca ser_misericordia quando os mortos voltam para a luta no
   Púlpito (o aliado ser_martir de js/chefes.js); MARTIRES (abaixo) dá ao fim da campanha o estado de cada um e
   as frases do mundo novo (MARTIRES.juizo, MARTIRES.vivos, MARTIRES.extras). Nada daqui edita js/chefes.js.
   Regras deste módulo: só adultos no martírio; criança nunca é vítima; sem violência sexual; a cena para antes do
   golpe e mostra o rosto de quem assiste; nada cristão explícito em texto de jogo (o fim é de outro arquivo). */
'use strict';
C.arquivo('martires');

/* ---------- os seis: o mapa do arco de cada um (lido pelos testes, tools/teste_martires.js) ---------- */
const MR_ARCOS = {
  tito: { n: 'Tito Juncal', reino: null, idade: 41, vinculo: 'familia', missao: 'mr_tito', reliquia: 'mr_dom_riso', local: 'encruzilhada',
    conhecer: ['mr_tito_charco', 'mr_madrugada'], laco: ['mr_tito_palafita', 'mr_tito_feira', 'mr_tito_porto'], pessoal: 'mr_tito_familia',
    sinal: ['mr_tito_sinal', 'mr_tito_preco', 'mr_tito_cordoeiros', 'mr_tito_pousada', 'mr_tito_preso'], martirio: 'mr_tito_forca',
    depois: ['mr_tito_tumulo'], resgate: 'mr_tito_cama', salvo: 'mr_tito_livre', fora: ['mr_tito_noticia', 'mr_tito_longe'] },
  anselmo: { n: 'Anselmo Tenaz', reino: 'ferro', idade: 58, vinculo: 'vinganca', missao: 'mr_anselmo', reliquia: 'mr_dom_barra', local: 'ferrumgard',
    conhecer: ['mr_anselmo_noite', 'mr_madrugada'], laco: ['mr_anselmo_oficina', 'mr_anselmo_sexta_alta'], pessoal: 'mr_anselmo_alavanca',
    sinal: ['mr_anselmo_sinal', 'mr_anselmo_preso'], martirio: 'mr_anselmo_arena',
    depois: ['mr_anselmo_nichos'], resgate: 'mr_anselmo_degredo', salvo: 'mr_anselmo_degredado', fora: ['mr_anselmo_noticia', 'mr_anselmo_longe'] },
  jamila: { n: 'Jamila das Mangas', reino: 'memoria', idade: 27, vinculo: 'vila', missao: 'mr_jamila', reliquia: 'mr_dom_nome', local: 'mil_espelhos',
    conhecer: ['mr_jamila_abadia', 'mr_madrugada'], laco: ['mr_jamila_caravana', 'mr_jamila_oasis'], pessoal: 'mr_jamila_manga',
    sinal: ['mr_jamila_sinal', 'mr_jamila_preso'], martirio: 'mr_jamila_pesagem',
    depois: ['mr_jamila_paredes'], resgate: 'mr_jamila_beco', salvo: 'mr_jamila_do_zero', fora: ['mr_jamila_noticia', 'mr_jamila_longe'] },
  avela: { n: 'Avelã Bétula', reino: 'vida', idade: 24, vinculo: 'cinzas', missao: 'mr_avela', reliquia: 'mr_dom_cantiga', local: 'clareira_dizimo',
    conhecer: ['mr_avela_parto', 'mr_madrugada'], laco: ['mr_avela_feira', 'mr_avela_asilo'], pessoal: 'mr_avela_rito',
    sinal: ['mr_avela_sinal', 'mr_avela_alambique', 'mr_avela_preso'], martirio: 'mr_avela_fogueira',
    depois: ['mr_avela_rio'], resgate: 'mr_avela_escadaria', salvo: 'mr_avela_outra_aldeia', fora: ['mr_avela_noticia', 'mr_avela_longe'] },
  estevao: { n: 'Estêvão Pedreiro', reino: 'veu', idade: 49, vinculo: 'nome', missao: 'mr_estevao', reliquia: 'mr_dom_cinzel', local: 'ilha_farol',
    conhecer: ['mr_estevao_porto', 'mr_madrugada'], laco: ['mr_estevao_sinos', 'mr_estevao_pedreira'], pessoal: 'mr_estevao_pedra',
    sinal: ['mr_estevao_sinal', 'mr_estevao_preso'], martirio: 'mr_estevao_mar',
    depois: ['mr_estevao_praia'], resgate: 'mr_estevao_mar', salvo: 'mr_estevao_farol', fora: ['mr_estevao_noticia', 'mr_estevao_longe'] },
  hualin: { n: 'Hua-Lin', reino: 'jade', idade: 36, vinculo: 'mestre', missao: 'mr_hualin', reliquia: 'mr_dom_selo', local: 'm2_camara_espera',
    conhecer: ['mr_hualin_abadia', 'mr_madrugada'], laco: ['mr_hualin_abrigo', 'mr_hualin_sono'], pessoal: 'mr_hualin_processo',
    sinal: ['mr_hualin_sinal', 'mr_hualin_preso'], martirio: 'mr_hualin_tribunal',
    depois: ['mr_hualin_tabuleta'], resgate: 'mr_hualin_estrada', salvo: 'mr_hualin_sem_cargo', fora: ['mr_hualin_noticia', 'mr_hualin_longe'] }
};

/* ---------- API para o fim da campanha (o Juízo e a luta final; quem usa testa typeof MARTIRES) ----------
   MARTIRES.estado(id): 'desconhecido' | 'conhecido' | 'vinculo' | 'cerco' | 'preso' | 'resgatado' | 'salvo' | 'morto'
   MARTIRES.juizo[id] / MARTIRES.vivos[id]: a frase de cada um no mundo novo (morto que levanta / salvo que vive)
   MARTIRES.extras: lista de { se, txt } pronta para o extra de uma cena do fim (os nomeados, os sem nome, os vivos) */
const MARTIRES = {
  ids: ['tito', 'anselmo', 'jamila', 'avela', 'estevao', 'hualin'],
  nome(id) { return (MR_ARCOS[id] || {}).n || ''; },
  _f(id, s) { try { return typeof G !== 'undefined' && !!G && !!G.flags && !!G.flags['mr_' + id + '_' + s]; } catch (e) { return false; } },
  estado(id) {
    const f = s => MARTIRES._f(id, s);
    if (f('morto')) return 'morto';
    if (f('salvo')) return 'salvo';
    if (f('resgatado')) return 'resgatado';
    if (f('preso')) return 'preso';
    if (f('sinal')) return 'cerco';
    if (f('vinculo')) return 'vinculo';
    if (f('conhecido')) return 'conhecido';
    return 'desconhecido';
  },
  mortos() { return MARTIRES.ids.filter(id => MARTIRES.estado(id) === 'morto'); },
  testemunhados() { return MARTIRES.ids.filter(id => MARTIRES._f(id, 'morto') && MARTIRES._f(id, 'testemunha')); },
  juizo: {
    tito: 'Do juncal seco do Charco, Tito Juncal levanta de costas, do jeito que foi deitado, sem prego nenhum que o segure, e tira o chapéu de palha. É o primeiro a rir. Depois todo mundo ri junto, no mesmo dia, uma vez só, de propósito, e não há forca em lugar nenhum.',
    anselmo: 'Da rua dos nichos, debaixo de Ferrumgard, Anselmo Tenaz levanta com o nome verdadeiro na pedra, sem marca no peito e sem barra. Atrás dele levantam os onze mil do Campo das Placas, cada um com o seu nome e nenhuma placa de crime, e ele os conta, um por um, sem pressa.',
    jamila: 'Da beira do vidro, no Oásis, Jamila das Mangas levanta de mangas inteiras, os nomes todos de volta, em linha nova. Passa lendo em voz alta, para cada Vazio que vem atrás, o próprio nome, e ninguém mais precisa carregar o nome de ninguém.',
    avela: 'Das águas do rio, Avelã Bétula sobe de cabelo branco e mãos quentes, sem fumaça nenhuma na roupa. As crianças da Clareira correm para ela de cabelo escuro, e nenhuma vai ficar de cabelo branco antes da hora, nunca mais.',
    estevao: 'Do fundo do mar, Estêvão Pedreiro sobe sem pedra amarrada, com o cinzel no cinto, e as pedras furadas da praia sobem com ele, leves. O farol da Ilha do Farol acende sozinho, para os barcos e para os outros.',
    hualin: 'Da última fila da Câmara dos que Esperam, Hua-Lin levanta, tira do pescoço a tabuleta do próprio nome e diz a cada morto de pé que passa: vai em paz. Eles vão. Ela ajeita os óculos e, pela primeira vez, não corrige ninguém.'
  },
  vivos: {
    tito: 'Tito Juncal, vivo, que um juiz da passagem perdoou na Encruzilhada, passa de chapéu na mão, e pela primeira vez não precisa contar piada nenhuma para alguém rir.',
    anselmo: 'Anselmo Tenaz, vivo, que voltou do Degredo Branco, passa de mãos abertas e diz sim, sem jurar nada a ninguém.',
    jamila: 'Jamila das Mangas, viva, que o espelho tinha esvaziado, para no meio do caminho e lembra de tudo de uma vez, e o nome de cada um que pagou por ela.',
    avela: 'Avelã Bétula, viva, passa de mãos dadas com uma mulher da outra aldeia, a que pagou os anos dela, e as duas choram e se perdoam.',
    estevao: 'Estêvão Pedreiro, vivo, desce do farol onde passou a vida com uma pedra sem furo na mão, entrega a pedra e não deve mais nada a ninguém.',
    hualin: 'Hua-Lin, viva, sem cargo e sem selo, encerra o último processo que restava: o dela mesma.'
  },
  semNome: 'E levantam também os que vocês não conheceram: gente da madrugada que os reinos mataram longe de vocês, sem nome que alguém soubesse. Alguém diz o nome de cada um, e é o nome certo.'
};
MARTIRES.extras = MARTIRES.ids.map(id => ({ se: [{ flag: 'mr_' + id + '_morto' }, { flag: 'mr_' + id + '_conhecido' }], txt: MARTIRES.juizo[id] }))
  .concat([{ se: { ou: MARTIRES.ids.map(id => [{ flag: 'mr_' + id + '_morto' }, { semFlag: 'mr_' + id + '_conhecido' }]) }, txt: MARTIRES.semNome }])
  .concat(MARTIRES.ids.map(id => ({ se: { flag: 'mr_' + id + '_salvo' }, txt: MARTIRES.vivos[id] })));

/* ---------- gente ---------- */
C.pnj('mr_tito', { n: 'Tito Juncal', desc: 'Pequeno do Charco dos Juncos, ex-pescador de mortos. Enterra os que pesca de costas, de mãos cruzadas e sem prego, e conta uma piada por arpoada.' });
C.pnj('mr_anselmo', { n: 'Anselmo Tenaz', desc: 'Carrasco aposentado da Vila Carrasca, de doze gerações de carrascos. Faz berços e caixões sem pregos e fala em artigos do Código.' });
C.pnj('mr_jamila', { n: 'Jamila das Mangas', desc: 'Copista da Torre dos Copistas, de mangas bordadas até o cotovelo com nomes de quem esqueceu.' });
C.pnj('mr_avela', { n: 'Avelã Bétula', desc: 'Parteira da Clareira do Dízimo, de vinte e quatro anos e cabelo branco. Acende uma vela em cada madrugada, onde fogo é o pior crime.' });
C.pnj('mr_estevao', { n: 'Estêvão Pedreiro', desc: 'Canteiro da Ilhota das Pedras Furadas, que talhou mil pedras do Tributo e um dia parou. Conversa com as pedras.' });
C.pnj('mr_hualin', { n: 'Hua-Lin', desc: 'Escrivã do selo, mandarim de sexto grau, da Câmara dos que Esperam. Míope, formal, corrige a gramática de todos e carimba tudo.' });
C.pnj('mr_olga', { n: 'Irmã Olga Azevinho', desc: 'Do Asilo da Raiz. Não é da Alva, e brinca que Avelã ainda vai fazê-la ser queimada.' });
C.pnj('mr_graciana', { n: 'Graciana Cordoeira', desc: 'Cordoeira de Nó-Cego, que trança as cordas da Encruzilhada e conhece o peso de cada uma.' });

/* ---------- coisas ---------- */
C.item('mr_madeiro', { n: 'Dois Gravetos Amarrados', k: 'chave', $: 0, desc: 'Dois gravetos amarrados com linha crua, do jeito dos da Alva. Quem vê, entende. Quem carrega, em quatro impérios, sobe à forca.' });
C.item('mr_corda_palmo', { n: 'Corda de um Palmo', k: 'chave', $: 0, desc: 'O pedaço de corda que a Pousada da Corda dá na porta. Pela lei da passagem, quem tem corda pode ser chamado a julgar.' });
C.item('mr_seiva_dez', { n: 'Seiva de Dez Anos', k: 'chave', $: 0, desc: 'Uma garrafa de casca lacrada da adega do Alambique: dez anos de vida destilados, escuros como mel queimado. Roubada.' });
C.item('mr_pedra_sem_furo', { n: 'Pedra sem Furo', k: 'chave', $: 0, desc: 'Uma pedra da praia, lisa e cinzenta, sem furo nenhum. Estêvão diz que ela não leva ninguém.' });

/* ---------- as relíquias (dons pequenos) e os preços ---------- */
C.efeito('mr_dom_riso', { n: 'Riso de Juncal', d: 'O riso de Tito, que ninguém conseguiu enforcar. +1 nas salvaguardas de Sabedoria e vantagem em Atuação.', svAtr: { sab: 1 }, vantPer: ['atuacao'] });
C.efeito('mr_dom_barra', { n: 'Barra D', d: 'A barra com a letra D, de quem assume a dívida de outro. +1 na CA. A lei de Ferro não aceita mais a fiança de quem a carrega.', ca: 1 });
C.efeito('mr_dom_nome', { n: 'Nome Bordado', d: 'Um pedaço de manga com o seu nome bordado por Jamila. Imune a ficar esquecido.', imuCond: ['esquecido'] });
C.efeito('mr_dom_cantiga', { n: 'Cantiga com Buraco', d: 'A cantiga de ninar de Avelã, que tem um buraco no refrão para quem estiver perto cantar junto. Imune a ficar amedrontado.', imuCond: ['amedrontado'] });
C.efeito('mr_dom_cinzel', { n: 'O Cinzel', d: 'O cinzel de Estêvão, gasto de mil pedras e de mil nomes. Imune a afogar e vantagem em Atletismo: o mar não arrasta quem o carrega.', imuCond: ['afogando'], vantPer: ['atletismo'] });
C.efeito('mr_dom_selo', { n: 'Selo da Escrivã', d: 'O carimbo pessoal de Hua-Lin, sem o selo do trono. Os mortos respeitam o que ele encerra: resistência a dano necrótico.', res: ['necro'] });
C.efeito('mr_juiz_marcado', { n: 'Juiz de Heresia', d: 'Julgou e perdoou um herege na Encruzilhada, pela lei da passagem. Os inquisidores das quatro coroas conhecem o seu rosto.' });
C.efeito('mr_lembranca_paga', { n: 'Lembrança Paga', d: 'Pagou ao Grande Espelho o Tributo de outra pessoa, com lembranças próprias. Uma parte do que você era, e de quem você jurou procurar, ficou na prata. −1 em Inteligência.', at: { int: -1 } });
C.efeito('mr_frio_fila', { n: 'O Frio da Fila', d: 'Passou uma noite de pé na última fila da Câmara dos que Esperam, no lugar de uma viva. O frio não saiu dos ossos. −1 em Constituição.', at: { con: -1 } });

/* ---------- os que servem a lei ---------- */
C.monstro('mr_soldado_coroa', { n: 'Soldado das Quatro Coroas', tipo: 'humanoide', nd: '1/2', ca: 15, pv: 18, m: [1, 1, 1, 0, 0, 0],
  ac: [{ n: 'Lança', a: 3, d: '1d8+1', t: 'perf' }, { n: 'Besta Leve', a: 3, d: '1d8+1', t: 'perf', dist: 1 }], ouro: '1d6',
  desc: 'Um dos homens das patrulhas que os quatro impérios mandaram juntos à Marca. Cada um tem um brasão diferente no peito e a mesma cara cansada.' });
C.monstro('mr_guarda_espelho', { n: 'Guarda Polida do Espelho', tipo: 'humanoide', nd: '2', ca: 16, pv: 33, m: [2, 2, 1, 0, 1, 0], multi: ['Cimitarra', 'Cimitarra'],
  ac: [{ n: 'Cimitarra', a: 4, d: '1d6+2', t: 'cort' }], ouro: '2d6',
  desc: 'Guarda da avenida dos espelhos de Sahrim, de couraça polida como prata, para que quem a ataque veja o próprio rosto.' });
C.monstro('mr_guarda_clareira', { n: 'Guarda do Mordomo', tipo: 'humanoide', nd: '1', ca: 14, pv: 22, m: [1, 2, 1, 0, 1, 0],
  ac: [{ n: 'Arco de Teixo', a: 4, d: '1d8+2', t: 'perf', dist: 1 }, { n: 'Faca de Espinho', a: 4, d: '1d4+2', t: 'cort' }], ouro: '1d8',
  desc: 'Meio-elfo do Meio da Árvore, a serviço do Mordomo da Colheita. Não envelhece tão devagar quanto gostaria.' });
C.monstro('mr_coletor', { n: 'Coletor do Tributo', tipo: 'humanoide', nd: '2', ca: 14, pv: 34, m: [3, 1, 2, 0, 1, 0],
  ac: [{ n: 'Gancho de Coral', a: 5, d: '1d8+3', t: 'perf', c: ['contido', 1, 'for', 12] }], ouro: '2d6',
  desc: 'Coletor das Marés, de coral crescido na pele dos braços. Amarra as pedras da lua nova com nó de pescador.' });
C.monstro('mr_remador', { n: 'Remador da Barca Branca', tipo: 'humanoide', nd: '1/2', ca: 12, pv: 16, m: [2, 1, 1, -1, 0, -1],
  ac: [{ n: 'Remo', a: 4, d: '1d6+2', t: 'cont' }], ouro: '1d4',
  desc: 'Rema as barcas brancas do Cais do Coral em noite de Tributo, de olhos baixos, porque é proibido olhar para a carga.' });
C.monstro('mr_guarda_tribunal', { n: 'Guarda do Tribunal dos Dez', tipo: 'humanoide', nd: '2', ca: 16, pv: 30, m: [2, 1, 2, 0, 1, 0],
  ac: [{ n: 'Alabarda', a: 4, d: '1d10+2', t: 'cort' }], ouro: '2d6',
  desc: 'De armadura laqueada de vermelho e máscara de papel, guarda as dez cadeiras do Tribunal dos Dez onde ele se sentar.' });
C.monstro('mr_cacador_dizimo', { n: 'Caçador do Dízimo', tipo: 'humanoide', nd: '1', ca: 14, pv: 24, m: [1, 3, 1, 0, 2, -1],
  ac: [{ n: 'Laço de Cipó', a: 5, d: '1d4+3', t: 'cont', c: ['contido', 1, 'des', 12] }, { n: 'Arco Curto', a: 5, d: '1d6+3', t: 'perf', dist: 1 }], ouro: '1d10',
  desc: 'Caça quem foge da lista do Dízimo, e quem esconde quem foge.' });

/* ---------- as missões (as etapas só aparecem quando chegam: nenhuma diz o que vem) ---------- */
C.missao('mr_tito', { n: 'O Riso do Charco', tipo: 'secundaria', reg: 'brumafunda', nv: 2, grupo: 'qualquer',
  desc: 'Tito Juncal, o pequeno do Charco dos Juncos que enterra de costas os mortos que pesca, abriu a palafita e o barco para vocês.',
  etapas: ['Procurar Tito onde ele leva os recados da madrugada: a Feira das Mortalhas e o Porto dos Ossos.', 'Seguir viagem. No Charco, a cadeira com o nome de cada um continua no lugar.', 'Descobrir quem anda contando por aí onde é a madrugada da Turfeira.', 'Ir à Encruzilhada da Forca, para onde as quatro coroas levaram Tito.', 'Dar a Tito, no Charco, o enterro que ele dava aos outros.'] });
C.missao('mr_anselmo', { n: 'O Carpinteiro sem Pregos', tipo: 'secundaria', reg: 'durnhal', nv: 3, grupo: 'qualquer',
  desc: 'Anselmo Tenaz, de doze gerações de carrascos, largou o capuz e faz berços e caixões sem pregos. Não mente nem para salvar alguém.',
  etapas: ['Encontrar Anselmo numa sexta, na Vila da Forca Alta.', 'Seguir viagem. Anselmo disse que em Ferrumgard há sempre um teto sem registro para vocês.', 'Ir a Ferrumgard, onde Anselmo foi chamado a renovar o Juramento.', 'Ir ao Anfiteatro das Sextas, em Ferrumgard.', 'Dar a Anselmo um enterro com o nome verdadeiro.'] });
C.missao('mr_jamila', { n: 'As Mangas Bordadas', tipo: 'secundaria', reg: 'sahrim', nv: 3, grupo: 'qualquer',
  desc: 'Jamila das Mangas copia à mão, em segredo, o que as pessoas contam antes de pagar o Tributo, e borda nas mangas o nome de quem esqueceu.',
  etapas: ['Ir com Jamila e a caravana dos Vazios até o Oásis dos Vazios, em Sahrim.', 'Seguir viagem. Jamila borda um ponto por dia na manga, por quem a ajudou.', 'Procurar Jamila na Torre dos Copistas, em Sahrim, antes que os Medidores a achem.', 'Ir à Cidade dos Mil Espelhos, diante do Grande Espelho.', 'Dar a Jamila um enterro com nome.'] });
C.missao('mr_avela', { n: 'A Parteira de Cabelo Branco', tipo: 'secundaria', reg: 'aelvarin', nv: 3, grupo: 'qualquer',
  desc: 'Avelã Bétula é parteira na Clareira do Dízimo e acende uma vela em cada madrugada, onde fogo é o pior crime.',
  etapas: ['Ajudar Avelã e a irmã Olga Azevinho no Asilo da Raiz, em Aelvarin.', 'Seguir viagem. Avelã acende uma vela por vocês em cada madrugada.', 'Voltar à Clareira do Dízimo, onde o Mordomo escreveu o nome de Avelã numa lista.', 'Estar na Clareira do Dízimo antes da colheita.', 'Levar ao rio o que ficou de Avelã.'] });
C.missao('mr_estevao', { n: 'As Pedras que Falam', tipo: 'secundaria', reg: 'mares_cinzentas', nv: 3, grupo: 'qualquer',
  desc: 'Estêvão Pedreiro talhou mil pedras do Tributo e parou. Agora talha, nas costas das pedras da praia, os nomes que não se dizem.',
  etapas: ['Ir à Ilhota das Pedras Furadas, onde Estêvão talhou mil pedras.', 'Seguir viagem. Estêvão diz que fala de vocês com as pedras.', 'Ir à Ilha do Farol antes da lua nova.', 'Estar na praia da Ilha do Farol na noite da lua nova.', 'Talhar o nome de Estêvão numa pedra que o mar não leva.'] });
C.missao('mr_hualin', { n: 'A Escrivã do Selo', tipo: 'secundaria', reg: 'ermo_branco', nv: 3, grupo: 'qualquer',
  desc: 'Hua-Lin, escrivã de sexto grau, encerra os processos dos mortos de pé sem o selo do trono, e os mortos deitam.',
  etapas: ['Encontrar Hua-Lin no Mosteiro do Sono Frio, no Ermo Branco.', 'Seguir viagem. Hua-Lin registrou vocês no Livro dos Selos com cargos que não existem.', 'Ir à Câmara dos que Esperam, onde o Secretariado abriu um inquérito.', 'Estar na Câmara dos que Esperam quando o Tribunal dos Dez se sentar.', 'Encerrar o processo de Hua-Lin.'] });

/* =====================================================================
   A MORTE FORA DE CENA (as partes 2 a 4 usam também)
   longe: o grupo nunca conheceu o mártir; a morte chega como notícia, sem nome (e no epílogo ele vem sem nome).
   noticia: o grupo conhecia, o martírio foi marcado e o grupo não chegou até o prazo.
   d: { reg, longe: [condições], prazo: nível, longe_t, longe_txt, noticia_t, noticia_txt, noticia_extra?, rumor, lugar }
   ===================================================================== */
function mrFora(id, d) {
  const f = s => 'mr_' + id + '_' + s;
  const morre = log => [{ flag: f('morto') }, { soma: 'mr_mortos', v: 1 }, { log }];
  C.gatilho({ id: f('g_longe'), se: [{ semFlag: f('conhecido') }, { semFlag: f('morto') }, { semFlag: f('salvo') }].concat(d.longe), cena: f('longe') });
  C.cena(f('longe'), {
    t: d.longe_t, trilha: 'luto',
    nos: {
      ini: {
        txt: d.longe_txt,
        fx: morre(d.longe_log),
        op: [
          { t: 'Perguntar como era o nome', ir: 'nome' },
          { t: 'Perguntar por que morreu assim', ir: 'nome' },
          { t: 'Deixar a conversa morrer e seguir viagem', fim: true }
        ]
      },
      nome: {
        txt: 'Ninguém sabe o nome. — Era dos da madrugada — diz quem conta, baixando a voz. — Esses não dizem o nome a ninguém. Dizem que está escrito em outro livro.',
        op: [
          { t: 'Riscar dois traços na poeira com o dedo e apagar com o pé', fx: [{ soma: 'mr_alva', v: 1 }], fim: true },
          { t: 'Pagar uma bebida a quem contou, pelo morto', fx: [{ ouro: -1 }, { rep: 'povo', v: 1 }], fim: true },
          { t: 'Seguir viagem sem dizer nada', fim: true }
        ]
      }
    }
  });
  C.gatilho({ id: f('g_noticia'), se: [{ flag: f('preso') }, { semFlag: f('morto') }, { semFlag: f('salvo') }, { nivel: d.prazo }], cena: f('noticia') });
  C.cena(f('noticia'), {
    t: d.noticia_t, trilha: 'luto',
    nos: {
      ini: {
        txt: d.noticia_txt,
        extra: d.noticia_extra || [],
        fx: morre(d.noticia_log).concat([{ missao: 'mr_' + id, etapa: 4 }]),
        op: [
          { t: 'Ficar em silêncio até o fogo apagar', ir: 'depois' },
          { t: 'Perguntar quem estava lá com ' + d.pron, ir: 'depois' },
          { t: 'Bater com o punho na mesa até doer', fx: [{ dano: '1d4', t: 'cont', em: 'lider' }], ir: 'depois' }
        ]
      },
      depois: {
        txt: d.depois_txt,
        op: [
          { t: 'Ir até ' + d.lugar_n + ' assim que der', fim: true },
          { t: 'Escrever o nome num pedaço de papel e guardar', fx: [{ soma: 'mr_alva', v: 1 }], fim: true },
          { t: 'Seguir viagem: há outros vivos para alcançar', fim: true }
        ]
      }
    }
  });
  if (d.rumor) C.rumor({ reg: d.reg, txt: d.rumor, se: { flag: f('morto') } });
}

/* =====================================================================
   A MADRUGADA DA TURFEIRA (o primeiro encontro dos seis)
   ===================================================================== */
const MR_MADRUGADA_SE = [{ flag: 'prologo_fim' }, { semFlag: 'mr_madrugada' }, { semFlag: 'mr_tito_preso' }, { semFlag: 'mr_tito_morto' }, { nao: { nivel: 5 } }];
C.acao('m2_turfeira', { t: 'Esperar a madrugada na capela de junco, como dizem os turfeiros', cena: 'mr_madrugada', se: MR_MADRUGADA_SE, ico: 'olho' });
C.acao('charco_juncos', { t: 'Ir com Tito à Turfeira antes do sol', cena: 'mr_madrugada', se: MR_MADRUGADA_SE.concat([{ flag: 'mr_tito_convite' }]), ico: 'fala' });
C.rumor({ reg: 'brumafunda', txt: 'Na Turfeira do Santo, antes do sol, gente que ninguém conhece reparte um pão ao lado do morto do brejo. Não dizem o nome. Na saída, cada um diz a mesma coisa: "A manhã vem."', se: MR_MADRUGADA_SE });

const MR_SEGUE = (id, txt) => ({
  txt,
  fx: [{ soma: 'mr_' + id + '_laco', v: 1 }],
  op: [
    { t: 'Voltar para a capela antes que o sol suba', ir: 'tito_conta' },
    { t: 'Ficar mais um pouco, sem dizer nada', ir: 'tito_conta' }
  ]
});

C.cena('mr_madrugada', {
  t: 'A Madrugada da Turfeira',
  nos: {
    ini: {
      txt: [
        'Ainda é noite quando a névoa da Turfeira começa a clarear por baixo, do jeito que só clareia ali, cinza sobre preto. Dentro da capela de junco trançado, deitado no estrado de tábuas, o homem tirado do brejo dorme o sono de três gerações, de rosto em paz e laço de corda no pescoço.',
        'Em volta dele, sentados no chão de turfa, seis desconhecidos repartem um pão. Um pequeno gordinho de chapéu de palha, que cantarola desafinado de propósito. Um homem enorme, de mãos de carpinteiro, com um caixão pequeno amarrado nas costas. Uma moça de mangas bordadas até o cotovelo com letras miúdas. Uma moça de cabelo branco, que não pode ter mais de vinte e cinco anos, com um pedaço de casca de árvore no colo. Um homem calado, de pó de pedra no cabelo. E uma mulher míope, de óculos de cristal e manto de mandarim com uma garça bordada no peito, que carimba alguma coisa num papel.',
        'Ninguém pergunta quem são vocês. A mulher de óculos levanta os olhos, ajeita os óculos e diz, como quem confere um documento: — A manhã vem.'
      ],
      extra: [
        { se: { flag: 'mr_tito_convite' }, txt: 'O pequeno de chapéu de palha é Tito Juncal, que trouxe vocês até aqui pelo caminho mais comprido, para não acordar os cachorros dos turfeiros. Ele pisca para vocês e faz cara de quem não conhece ninguém.' },
        { se: { flag: 'amb_turfa_senha' }, txt: 'Vocês já ouviram essa frase antes, dita por uma mulher de xale, debaixo desta mesma capela. Sabem a resposta.' }
      ],
      fx: [{ flag: 'mr_madrugada' }, { flag: 'mr_tito_convite' }],
      op: [
        { t: 'Responder "Já vem" e sentar no chão de turfa', fx: [{ soma: 'mr_alva', v: 1 }], ir: 'roda' },
        { t: 'Entrar em silêncio e sentar perto do santo', ir: 'roda' },
        { t: 'Ficar na porta de junco, só olhando', ir: 'porta' }
      ]
    },
    porta: {
      txt: '— Ou entra ou sai, mas fecha a porta — diz o homem enorme, sem levantar a voz. — O frio é de todo mundo. — O pequeno de chapéu de palha ri e abre espaço no chão, batendo na turfa com a mão, como quem chama gato.',
      op: [
        { t: 'Entrar e fechar a porta', ir: 'roda' },
        { t: 'Ir embora antes do sol, sem ver mais nada', fim: true }
      ]
    },
    roda: {
      txt: [
        'O pão chega a vocês de mão em mão. É de centeio, duro, e cada um tira um pedaço igual. Depois, um de cada vez, sem ordem e sem cerimônia, cada um diz uma frase. Ninguém diz o nome.',
        'O pequeno de chapéu: — Hoje eu pesquei um que estava rindo. Juro. Morto havia dez anos e com cara de quem ouviu uma boa. Contei outra para ele, pelo sim, pelo não.',
        'O homem enorme: — Procurei no Código inteiro. Não há artigo que proíba caixão sem prego. — E põe a mão em cima do caixão pequeno, devagar, como quem acalma um bicho.',
        'A moça das mangas, falando depressa: — Uma velha me ditou ontem o nome da mãe dela, antes do Tributo. Hoje ela não lembra. Eu lembro por ela. — Mostra um ponto novo na manga, ainda com a linha solta.',
        'A moça de cabelo branco: — Nasceu um menino na minha aldeia. De cabelo preto. Por enquanto. — Ela sorri. O homem calado não diz nada: estende a mão aberta, e nela há uma pedra da praia, lisa, sem furo nenhum. A mulher de óculos: — Encerrei três processos esta lua. Os três deitaram. Os três estavam com a gramática errada.'
      ],
      op: [
        { t: 'Comer o pão em silêncio, como eles', fx: [{ soma: 'mr_alva', v: 1 }], ir: 'carta' },
        { t: 'Perguntar o que é que eles esperam', ir: 'manha' },
        { t: 'Perguntar o nome de cada um', ir: 'nomes' }
      ]
    },
    manha: {
      txt: [
        'Quem responde é a moça de cabelo branco, baixinho, para o santo ouvir também. — Que a manhã vem. Que acima do céu dos deuses há uma luz que não cobra nada de ninguém. Que os deuses dos reinos vão cair um dia, como fruta madura. E que a morte não vai ser remendada: vai ser vencida.',
        '— Por isso enterramos de costas — diz o pequeno, com a boca cheia. — De mãos cruzadas e sem prego. Quando levantarem, todos juntos e para o bem, que não tropecem em nada.',
        'Em quatro impérios, isso que ela disse dá forca, fogueira, espelho ou mar. Os seis sabem. Comem o pão do mesmo jeito.'
      ],
      op: [
        { t: 'Ouvir o resto em silêncio', ir: 'carta' },
        { t: 'Dizer que é uma fé assustadora', ir: 'carta' }
      ]
    },
    nomes: {
      txt: 'Os seis sorriem ao mesmo tempo, o que é estranho de ver. — Aqui ninguém tem nome — diz o homem enorme. — Lá fora todo mundo tem demais. — O pequeno de chapéu tosse alto, olha para o teto e pisca para vocês, como quem diz: depois.',
      op: [
        { t: 'Aceitar e calar', ir: 'carta' },
        { t: 'Insistir, só com o olhar', ir: 'carta' }
      ]
    },
    carta: {
      txt: [
        'A mulher de óculos tira da manga uma folha dobrada em oito, copiada à mão, sem assinatura, e lê em voz baixa, corrigindo uma vírgula a lápis no meio da leitura: — "Aos que estão em todos os reinos e em nenhum."',
        'O resto da carta é curto. Fala de paciência, de pão repartido, de não matar ninguém nem para se defender. Fala de uma manhã. Quando ela termina, a névoa lá fora está branca. Os seis se levantam, sacodem a turfa da roupa, encostam a mão no peito do santo, um de cada vez, e vão saindo pela porta de junco, cada um por um caminho. Cada um, ao passar por vocês, diz a mesma coisa: — A manhã vem.'
      ],
      op: [
        { t: 'Seguir o pequeno de chapéu de palha, pelo caminho do Charco', ir: 's_tito' },
        { t: 'Seguir o homem enorme do caixão pequeno, pela estrada do norte', ir: 's_anselmo' },
        { t: 'Seguir a moça das mangas bordadas, pelo caminho da Abadia', ir: 's_jamila' },
        { t: 'Seguir a moça de cabelo branco, pela trilha do brejo', ir: 's_avela' },
        { t: 'Seguir o homem calado do pó de pedra, na direção do mar', ir: 's_estevao' },
        { t: 'Seguir a mulher de óculos, que anda olhando para o chão', ir: 's_hualin' },
        { t: 'Ficar com o santo até o sol subir', ir: 'tito_conta' }
      ]
    },
    s_tito: MR_SEGUE('tito', 'O pequeno de chapéu sabe que está sendo seguido desde o primeiro passo e canta mais alto, mais desafinado, de propósito. Na beira do brejo, para, tira o chapéu e faz uma mesura. — Tito Juncal, do Charco dos Juncos, arpoador aposentado, enterrador de costas. Se precisarem de barco, de teto ou de uma piada ruim, a palafita é a da cadeira na janela. — E volta correndo para a capela, porque esqueceu o pão.'),
    s_anselmo: MR_SEGUE('anselmo', 'O homem enorme anda devagar, e vocês o alcançam no primeiro marco da estrada. Ele não estranha. Desamarra o caixão pequeno das costas e mostra: tábuas encaixadas como mão em luva, sem um prego. — É para uma velha da Pregaria que morreu de febre, pequena como um passarinho. Lá eles pregam os tornozelos. Esta vai deitar inteira. — Pensa um pouco, e completa, porque não mente: — Antes eu fazia outra coisa. Agora faço isto. Anselmo Tenaz. Da Vila Carrasca, em Durnhal.'),
    s_jamila: MR_SEGUE('jamila', 'A moça das mangas anda depressa e fala sozinha, recitando versos. Quando percebe vocês, ri de nervoso, cobre a boca com a manga e depois mostra a manga: são nomes, centenas, bordados em letra de formiga, até o cotovelo. — São de quem esqueceu. Alguém tem de carregar. — E, porque é curiosa demais para não perguntar, pergunta de onde vocês vêm, e anota. — Jamila. Copista. Da Torre dos Copistas, em Sahrim, mas agora venho copiar os nomes dos moribundos na Abadia.'),
    s_avela: MR_SEGUE('avela', 'A moça de cabelo branco para na beira de um poço de turfa, ajoelha e enterra o pedaço de casca que trazia no colo, com as mãos, cantando baixinho uma cantiga de ninar que tem um buraco no meio do refrão, um pedaço que ela não canta. — É de uma velha da minha aldeia. Pediu para ser enterrada direito, longe dos moços. — Os moços? — Os elfos. Têm quinhentos anos e se comportam como se tivessem quinze. Avelã Bétula, parteira, da Clareira do Dízimo.'),
    s_estevao: MR_SEGUE('estevao', 'O homem calado anda até onde o brejo encontra a estrada do porto e senta numa pedra para esperar vocês, sem se virar. Põe na mão de quem chegar primeiro a pedra lisa, sem furo. — Essa aqui não leva ninguém — diz. É a frase mais comprida que ele diz. Depois, sorrindo com os olhos: — Estêvão. Pedreiro. Das Pedras Furadas, lá no mar.'),
    s_hualin: MR_SEGUE('hualin', 'A mulher de óculos anda olhando para o chão porque está lendo, e não por modéstia. Quando vocês a alcançam, ela termina a linha, dobra o papel, ajeita os óculos e faz uma reverência de exatamente o ângulo certo. — Hua-Lin. Escrivã do selo, sexto grau, da Câmara dos que Esperam, no Ermo Branco. Vim registrar os mortos que levantam em Brumafunda: constam como tributários de Jade desde antes do fogo, e ninguém atualizou o cadastro. — Pausa. — Vocês pronunciam "turfeira" errado.'),
    tito_conta: {
      txt: [
        'Na volta, quem os alcança é o pequeno de chapéu, sem fôlego, rindo, com o pão debaixo do braço. E, como se ninguém tivesse dito nada sobre nomes na capela, conta tudo.',
        '— O grandão é o Anselmo, da Vila Carrasca, carrasco de doze gerações, aposentado; hoje faz berço. A das mangas é a Jamila, copista da Torre dos Copistas, em Sahrim. A do cabelo branco é a Avelã, parteira da Clareira do Dízimo, em Aelvarin. O calado é o Estêvão, das Pedras Furadas, nas Marés. A de óculos é a Hua-Lin, escrivã da Câmara dos que Esperam, lá no Ermo. E eu sou o Tito, do Charco.',
        'Alguém de vocês diz que ele não devia contar isso a estranhos. Tito para, coça a cabeça. — Eu sei. Eu conto tudo. É meu defeito. O outro é cantar. — E canta, desafinado, até a estrada fazer a curva.'
      ],
      fx: ['tito', 'anselmo', 'jamila', 'avela', 'estevao', 'hualin'].map(i => ({ flag: 'mr_' + i + '_conhecido' }))
        .concat([{ descobre: 'm2_vila_carrasca' }, { descobre: 'm2_copistas' }, { descobre: 'm2_feira_estacoes' }, { descobre: 'ilha_sinos' }, { descobre: 'm2_abrigo_passo' }, { xp: 40 },
          { log: 'A madrugada da Turfeira: Tito Juncal (Charco dos Juncos), Anselmo Tenaz (Vila Carrasca, Durnhal), Jamila das Mangas (Torre dos Copistas, Sahrim; agora na Abadia), Avelã Bétula (Clareira do Dízimo, Aelvarin), Estêvão Pedreiro (Pedras Furadas, Marés Cinzentas) e Hua-Lin (Câmara dos que Esperam, Ermo Branco). Os da Alva. Tito contou tudo.' }]),
      op: [
        { t: 'Pedir a Tito que nunca mais conte a ninguém', fx: [{ flag: 'mr_tito_avisado' }], fim: true },
        { t: 'Rir com ele e cantar junto, desafinado', fx: [{ soma: 'mr_tito_laco', v: 1 }], fim: true },
        { t: 'Guardar os nomes e não dizer nada', fim: true }
      ]
    }
  }
});

/* =====================================================================
   TITO JUNCAL (a Marca): o Charco, a palafita das cadeiras, a Feira, o Porto, a forca de quatro braços
   ===================================================================== */
const MR_TITO_VIVO = [{ semFlag: 'mr_tito_morto' }, { semFlag: 'mr_tito_salvo' }, { semFlag: 'mr_tito_preso' }];
const MR_TITO_LACO = [{ flag: 'mr_tito_conhecido' }, { semFlag: 'mr_tito_sinal' }].concat(MR_TITO_VIVO);

/* --- conhecer: o enterro de costas --- */
C.acao('charco_juncos', { t: 'Ver o que o pequeno de chapéu de palha faz com o morto que pescou', cena: 'mr_tito_charco', se: [{ flag: 'prologo_fim' }, { semFlag: 'mr_tito_charco' }, { semFlag: 'mr_tito_sinal' }].concat(MR_TITO_VIVO), uma: true, ico: 'olho' });
C.cena('mr_tito_charco', {
  t: 'O Enterro de Costas',
  nos: {
    ini: {
      txt: [
        'No Canal Grande, um morto vem boiando de bruços, devagar, como quem procura alguma coisa no fundo. Um pequeno de chapéu de palha espera na ponta de uma palafita, com um arpão de osso na mão e uma corda no pulso. Arremessa. Acerta. E, como manda o costume do Charco, grita uma piada para o morto antes de puxá-lo: — Sabe por que o afogado não paga a conta? Porque já bebeu demais!',
        'Até aí, nada de estranho. O estranho vem depois. Em vez de levar o morto à oficina dos ossos, onde se limpa e se separa o que vai para os alquimistas do Porto, o pequeno o arrasta até um juncal seco, vira-o de costas, lava os tornozelos dele com água do canal, cruza-lhe as mãos sobre o peito e não crava prego nenhum.',
        'Das janelas das palafitas, o Charco inteiro olha calado. É o lugar mais alegre de Brumafunda, e ninguém está rindo. Uma velha diz, alto: — De novo, Tito? — E o pequeno, sem se virar: — De novo, Dona Remelga. Quatro impérios e nenhum sabe rir. Alguém tem de fazer o serviço.'
      ],
      extra: [{ se: { flag: 'mr_madrugada' }, txt: 'É o pequeno da madrugada da Turfeira. Ele os vê na ponte e acena com o arpão, encantado, como quem encontra parente.' }],
      fx: [{ flag: 'mr_tito_charco' }],
      op: [
        { t: 'Ajudar a carregar o morto até o juncal seco', fx: [{ soma: 'mr_tito_laco', v: 1 }], ir: 'ajuda' },
        { t: 'Perguntar por que ele não vende o osso, como todo mundo', ir: 'osso' },
        { t: 'Rir da piada, mesmo sem graça', ir: 'riso' }
      ]
    },
    ajuda: {
      txt: 'O morto pesa como pesam os afogados. Tito segura os pés, que é a parte que ele diz que ninguém gosta, e vai falando o caminho todo: do tempo, do preço do osso, de uma rã que ri, de um primo que caiu no canal três vezes no mesmo dia. No juncal, ele cava raso, com as mãos, e deita o morto de costas, devagar, como quem põe criança na cama.',
      op: [
        { t: 'Perguntar por que de costas', ir: 'costas' },
        { t: 'Ajudar a cobrir o morto com turfa, em silêncio', ir: 'costas' }
      ]
    },
    osso: {
      txt: '— Vendia — diz Tito. — Trinta anos. Pescava, limpava, vendia. Um dia pesquei uma moça com um anel no dedo e um nome escrito no braço, e pensei: alguém escreveu isso para alguém ler. Li. Depois não consegui mais vender. — Ele dá de ombros. — O mestre do cais diz que eu estou louco. Pode ser. Mas sou louco que dorme bem.',
      op: [
        { t: 'Perguntar por que de costas, e sem prego', ir: 'costas' },
        { t: 'Dizer que o Charco tem medo do que ele faz', ir: 'costas' }
      ]
    },
    riso: {
      txt: 'Tito gira nos calcanhares e aponta o arpão para vocês, radiante. — Viu? Alguém riu! Dona Remelga, alguém riu! — Das janelas, alguém ri também, sem querer, e cobre a boca. — É assim que começa — diz ele, baixinho, para vocês. — Um ri, depois outro. Um dia, todo mundo ao mesmo tempo, de propósito. Eu quero ver isso antes de morrer.',
      op: [
        { t: 'Perguntar por que ele enterra o morto de costas', ir: 'costas' },
        { t: 'Contar outra piada, pior', fx: [{ soma: 'mr_tito_laco', v: 1 }], ir: 'costas' }
      ]
    },
    costas: {
      txt: [
        '— Porque um dia eles levantam — diz Tito, como quem fala de chuva. — Não do jeito que levantam aqui, de noite, com fome. De outro jeito. Todos juntos, e para o bem. De costas é para não tropeçar quando for a hora. E sem prego, porque prego segura, e quem vai levantar não pode ficar preso.',
        'Ele limpa as mãos na calça e estende uma para vocês. — Tito Juncal. Se precisarem de barco, de teto ou de piada ruim, a minha palafita é a da cadeira na janela. E, se quiserem ver uma coisa bonita, amanhã antes do sol tem pão na Turfeira do Santo. Não contem para ninguém. — Pausa. — Eu conto para todo mundo, mas vocês não contem.'
      ],
      fx: [{ flag: 'mr_tito_conhecido' }, { flag: 'mr_tito_convite' }, { xp: 25 }],
      op: [
        { t: 'Prometer que vão à Turfeira', fim: true },
        { t: 'Perguntar se ele não tem medo do Charco', ir: 'medo' },
        { t: 'Agradecer e seguir viagem', fim: true }
      ]
    },
    medo: {
      txt: '— Do Charco? — Tito ri tanto que perde o chapéu, e um menino o devolve pela janela. — O Charco tem medo de mim, que é diferente. Eles riem de tudo, menos do que dá medo de verdade. Eu estou ensinando. Devagar. Um morto por semana.',
      op: [
        { t: 'Rir com ele', fim: true },
        { t: 'Dizer a ele que tome cuidado', fx: [{ flag: 'mr_tito_avisado' }], fim: true }
      ]
    }
  }
});

/* --- o laço: a palafita das cadeiras --- */
C.acao('charco_juncos', { t: 'Visitar a palafita da cadeira na janela', cena: 'mr_tito_palafita', se: MR_TITO_LACO.concat([{ semFlag: 'mr_tito_cadeiras' }]), ico: 'fala' });
C.cena('mr_tito_palafita', {
  t: 'A Palafita das Cadeiras',
  trilha: 'taverna',
  nos: {
    ini: {
      txt: [
        'A palafita de Tito é a menor do Charco e a mais cheia: redes, arpões aposentados, potes de enguia, um fogareiro de barro e cadeiras. Muitas cadeiras, de todos os tamanhos, catadas de naufrágio, de despejo, de enchente, encostadas nas paredes como gente esperando a vez.',
        'Tito os recebe de avental, com uma faca de escamar na mão e enguia no fogo. — Entrem, entrem, pisem onde quiserem, o chão é torto de nascença. — Depois aponta as cadeiras, uma por uma, e vocês percebem: em algumas há um nome riscado a ponta de faca no encosto. — Esta é da minha mãe. Esta do meu irmão, que a enchente levou. Esta de uma moça que eu pesquei e não sei o nome, então escrevi "moça". E estas…',
        'Estas são novas. Tábua clara, ainda cheirando a junco cortado. Uma para cada um de vocês. E em cada uma, riscado com capricho de quem não sabe escrever bem, o nome de vocês.'
      ],
      fx: [{ flag: 'mr_tito_cadeiras' }, { flag: 'mr_tito_vinculo' }, { soma: 'mr_tito_laco', v: 1 }, { missao: 'mr_tito', etapa: 0 }],
      op: [
        { t: 'Sentar na cadeira com o próprio nome', ir: 'sentar' },
        { t: 'Perguntar por que fez as cadeiras', ir: 'porque' },
        { t: 'Dizer que não merecem uma cadeira na casa dele', ir: 'porque' }
      ]
    },
    porque: {
      txt: '— Porque quem anda pela estrada precisa de um lugar para voltar — diz Tito, mexendo a enguia. — E vocês não têm cara de quem tem. Agora têm. Não é grande coisa: é uma cadeira torta num chão torto, num charco que tem medo de mim. Mas é de vocês. Se eu não estiver, senta assim mesmo. A enguia fica no pote da esquerda.',
      op: [
        { t: 'Sentar', ir: 'sentar' },
        { t: 'Abraçar Tito, que é baixo e fica sem graça', fx: [{ soma: 'mr_tito_laco', v: 1 }], ir: 'sentar' }
      ]
    },
    sentar: {
      txt: [
        'A cadeira range, mas aguenta. Tito serve a enguia em três dobras, como se faz no Charco, e espera que vocês riam antes de comer, porque quem come sem rir paga a próxima rodada. Ele conta a pior piada que vocês já ouviram, sobre um alquimista, um osso de joelho e uma viúva, e a palafita treme.',
        'Lá pelas tantas, mais sério, ele diz: — O barco é de vocês também. Está amarrado embaixo, o de remo azul. Vai até o Porto dos Ossos sem molhar ninguém, se ninguém se mexer. — E ri de novo. — Ninguém nunca consegue não se mexer.'
      ],
      op: [
        { t: 'Dormir ali mesmo, nas cadeiras', descanso: 'longo' },
        { t: 'Perguntar o que ele faz na Feira e no Porto', ir: 'recados' },
        { t: 'Agradecer e ir antes que a enguia acabe', fim: true }
      ]
    },
    recados: {
      txt: '— Recados. — Tito baixa a voz, o que nele é raro. — Na Feira das Mortalhas eu compro mortalha para quem não pode pagar. No Porto dos Ossos eu embarco umas folhas que não são minhas, dentro de peixe, para os outros reinos. Os da madrugada precisam que alguém leve as coisas de um lado para o outro, e eu tenho barco e boca grande. — Ele pensa. — A boca grande atrapalha um pouco.',
      fx: [{ log: 'Tito Juncal fez uma cadeira com o nome de cada um na palafita dele, no Charco dos Juncos. Ele leva os recados da madrugada à Feira das Mortalhas e ao Porto dos Ossos.' }],
      op: [
        { t: 'Prometer que vão ajudar com os recados', fim: true },
        { t: 'Pedir a ele que fale menos', fx: [{ flag: 'mr_tito_avisado' }], fim: true },
        { t: 'Ficar para mais uma rodada', fx: [{ dias: 1 }], fim: true }
      ]
    }
  }
});

/* --- o vínculo de família (só aparece se alguém do grupo tiver esse vínculo) --- */
C.acao('charco_juncos', { t: 'Ficar sozinho com Tito, na cadeira com o seu nome', cena: 'mr_tito_familia', vinculo: 'familia', se: [{ flag: 'mr_tito_cadeiras' }, { semFlag: 'mr_tito_familia' }].concat(MR_TITO_VIVO), ico: 'fala' });
C.cena('mr_tito_familia', {
  t: 'A Cadeira de {dono}',
  trilha: 'conversa',
  nos: {
    ini: {
      txt: [
        'Os outros saíram para ver um morto que boiava rindo, e {dono} ficou na palafita. Tito está consertando um arpão que não vai mais usar, por costume. Sem levantar os olhos, diz: — Você tem cara de quem perdeu gente. Muita.',
        '{dono} conta, ou não conta. Tito escuta do jeito que ninguém escuta no Charco: calado. No fim, ele larga o arpão, pega a faca de escamar e vai até a cadeira com o nome de {dono}. Risca o nome de novo, mais fundo, até a tábua chiar.'
      ],
      fx: [{ flag: 'mr_tito_familia' }, { soma: 'mr_tito_laco', v: 1 }],
      op: [
        { t: 'Dizer a ele: "Este grupo é a única família que me restou."', ir: 'familia' },
        { t: 'Perguntar por que ele risca mais fundo', ir: 'familia' }
      ]
    },
    familia: {
      txt: [
        '— Então agora são duas — diz Tito. — A de vocês e a do Charco, que é torta e medrosa, mas é família. Família é quem põe cadeira para você sem perguntar se você vai sentar. — Ele sopra o pó da tábua. — Risquei fundo para a enchente não levar. Leva tudo, a enchente. Isso, não.',
        'Depois volta ao arpão, como se não tivesse dito nada importante.'
      ],
      op: [
        { t: 'Sentar na cadeira e ficar ali até os outros voltarem', fim: true },
        { t: 'Riscar, com a faca dele, o nome de Tito numa cadeira também', fx: [{ soma: 'mr_alva', v: 1 }], fim: true }
      ]
    }
  }
});

/* --- a Feira das Mortalhas: mortalha para quem não pode pagar --- */
C.acao('m2_feira_mortalhas', { t: 'Procurar Tito entre as barracas de mortalha', cena: 'mr_tito_feira', se: MR_TITO_LACO.concat([{ flag: 'mr_tito_cadeiras' }, { semFlag: 'mr_tito_feira' }, { nivel: 2 }]), ico: 'fala' });
C.cena('mr_tito_feira', {
  t: 'Mortalha para Quem Não Pode',
  nos: {
    ini: {
      txt: [
        'Na Feira das Mortalhas, entre panos brancos pendurados como roupa lavada de defunto, Tito discute com uma vendedora de dentes de ouro o preço de sete mortalhas. Quer as sete pelo preço de quatro. Ela quer o preço de nove. Os dois estão se divertindo enormemente.',
        '— São para os sete da Pregaria que morreram da febre — explica Tito a vocês, sem parar de pechinchar. — As famílias iam enterrar enrolados em saco de farinha. Farinha não! Ninguém levanta direito de farinha. — A vendedora diz que ninguém levanta direito de jeito nenhum. Tito diz que ela vai ver.'
      ],
      fx: [{ flag: 'mr_tito_feira' }, { soma: 'mr_tito_laco', v: 1 }, { missao: 'mr_tito', etapa: 1 }],
      op: [
        { t: 'Ajudar a pechinchar', teste: { per: 'persuasao', cd: 12 }, ok: 'barato', falha: 'caro' },
        { t: 'Pagar a diferença do próprio bolso', se: { ouro: 6 }, mostrar: 'custa 6 peças de ouro', fx: [{ ouro: -6 }, { rep: 'povo', v: 1 }], ir: 'barato' },
        { t: 'Ficar de lado, olhando a feira', ir: 'cinzento' }
      ]
    },
    barato: {
      txt: 'As sete mortalhas saem pelo preço de cinco e uma piada. A vendedora ri contra a vontade e acrescenta, de graça, sete fitas pretas para os pulsos. Tito dobra tudo com cuidado de costureira e empilha nos braços de quem estiver mais perto. — Agora vocês carregam até o barco. Quem ajuda a pagar, ajuda a carregar. É lei do Charco. Acabei de inventar.',
      op: [
        { t: 'Carregar as mortalhas até o barco', ir: 'cinzento' },
        { t: 'Perguntar quem vai enterrar os sete', ir: 'cinzento' }
      ]
    },
    caro: {
      txt: 'A vendedora não cede, e Tito paga o preço de nove com uma careta que faz a barraca vizinha rir. — Mortalha cara é a única coisa que eu compro sem chorar — diz ele. — Choro depois, em casa, na cadeira.',
      op: [
        { t: 'Carregar as mortalhas até o barco', ir: 'cinzento' },
        { t: 'Dizer que da próxima vez vocês pechincham melhor', ir: 'cinzento' }
      ]
    },
    cinzento: {
      txt: [
        'No caminho do barco, um homem de capa cinzenta e unhas pretas de terra para Tito para perguntar das mortalhas. Tito, que não sabe ficar calado, conta: dos sete, da febre, da Pregaria, do enterro de costas. E de mais coisa. Conta da madrugada. Fala baixo, mas fala. O homem de cinza sorri, agradece e some entre os panos brancos.',
        'Tito continua andando, satisfeito, como quem fez amizade.'
      ],
      op: [
        { t: 'Reparar bem na cara do homem de cinza', teste: { per: 'intuicao', cd: 13 }, ok: 'viu', falha: 'nao_viu' },
        { t: 'Dar uma bronca em Tito por falar demais', fx: [{ flag: 'mr_tito_avisado' }], ir: 'bronca' }
      ]
    },
    viu: {
      txt: 'As unhas pretas não são de terra de lavoura: são de turfa de cova. A capa cinzenta tem, no forro, uma fileira de pregos de tornozelo costurados como botões. Vocês já ouviram falar de gente assim, que arranca prego de morto e vende o que sobra. Gente que vende qualquer coisa.',
      fx: [{ flag: 'mr_tito_viu_cinzento' }, { log: 'Na Feira das Mortalhas, Tito contou da madrugada a um homem de capa cinzenta com pregos de tornozelo costurados no forro.' }],
      op: [
        { t: 'Contar a Tito o que viram', ir: 'bronca' },
        { t: 'Guardar para vocês, por enquanto', fim: true }
      ]
    },
    nao_viu: {
      txt: 'Era só um homem de cinza, como tantos na feira dos mortos. Vocês esquecem dele antes de chegar ao barco.',
      op: [
        { t: 'Ajudar Tito a amarrar as mortalhas no barco', fim: true },
        { t: 'Voltar para a feira', fim: true }
      ]
    },
    bronca: {
      txt: '— Eu sei, eu sei — diz Tito, de mãos para cima. — Eu falo demais. Mas, gente, se ninguém falar, como é que alguém vai saber que a manhã vem? — E dá um tapinha no braço de quem deu a bronca, que é a altura que ele alcança.',
      op: [
        { t: 'Desistir e rir', fim: true },
        { t: 'Insistir: há gente que vende qualquer coisa', fx: [{ flag: 'mr_tito_avisado' }], fim: true }
      ]
    }
  }
});

/* --- o Porto dos Ossos: as Cartas dentro do peixe --- */
C.acao('porto_ossos', { t: 'Ajudar Tito a embarcar o peixe que não é só peixe', cena: 'mr_tito_porto', se: MR_TITO_LACO.concat([{ semFlag: 'mr_tito_porto' }, { flag: 'mr_tito_cadeiras' }, { nivel: 3 }]), ico: 'mao' });
C.cena('mr_tito_porto', {
  t: 'O Peixe que Leva Cartas',
  nos: {
    ini: {
      txt: [
        'No Porto dos Ossos, o cais cheira a osso fervido e a sal. Tito encosta o barco de remo azul num navio de carga das Marés e passa para cima, cesto por cesto, peixe salgado. Dentro da barriga de um em cada dez, costurada com linha crua, vai uma folha dobrada em oito.',
        '— As Cartas — diz ele, baixinho, para vocês. — Copiadas à mão no Charco, para a Torre dos Copistas, para a Clareira, para o Ermo. O fiscal do cais conta os cestos. Não conta os peixes. Até hoje. — Hoje o fiscal está contando os peixes.'
      ],
      extra: [{ se: { flag: 'mr_estevao_conhecido' }, txt: 'No convés do navio, recebendo os cestos de mãos enormes e calado como sempre, está Estêvão Pedreiro. Ele sorri com os olhos para vocês e continua empilhando.' }],
      fx: [{ flag: 'mr_tito_porto' }, { soma: 'mr_tito_laco', v: 1 }, { missao: 'mr_tito', etapa: 1 }],
      op: [
        { t: 'Distrair o fiscal com conversa', teste: { per: 'enganacao', cd: 13 }, ok: 'passa', falha: 'aperto' },
        { t: 'Trocar os cestos de lugar enquanto ele conta', teste: { per: 'prestidigitacao', cd: 13 }, ok: 'passa', falha: 'aperto' },
        { t: 'Molhar a mão do fiscal', se: { ouro: 5 }, mostrar: 'custa 5 peças de ouro', fx: [{ ouro: -5 }], ir: 'passa' }
      ]
    },
    aperto: {
      txt: 'O fiscal abre um peixe. Dentro, só tripa. Abre outro. Tripa. No terceiro, Tito começa a contar uma piada tão alta e tão ruim sobre o fiscal, a mãe do fiscal e um bacalhau, que o cais inteiro para para ouvir, e o fiscal, vermelho, esquece o quarto peixe para mandar Tito calar a boca. Ele não cala. O navio solta as amarras.',
      op: [
        { t: 'Rir, porque não tem outro jeito', ir: 'passa' },
        { t: 'Puxar Tito para longe antes que o fiscal lembre do quarto peixe', ir: 'passa' }
      ]
    },
    passa: {
      txt: [
        'O navio vai, com as Cartas na barriga dos peixes. Tito senta na borda do cais, de pernas balançando, e fica olhando a vela sumir. — Sabe o que eu queria? — diz, do nada. — Ver todo mundo rindo junto. No mesmo dia. Uma vez só. De propósito. Não de nervoso, não de bêbado: de propósito. Os quatro impérios juntos, rindo da mesma coisa.',
        '— Ia ser a coisa mais bonita do mundo — diz ele. — E ninguém ia ser enforcado naquele dia, porque ninguém consegue enforcar ninguém rindo. Já tentaram. Eu vi.'
      ],
      fx: [{ xp: 60 }],
      op: [
        { t: 'Dizer que vão estar lá quando acontecer', fim: true },
        { t: 'Perguntar o que fazem os quatro impérios com quem leva Cartas', ir: 'perigo' },
        { t: 'Sentar ao lado dele até a vela sumir', fim: true }
      ]
    },
    perigo: {
      txt: '— Ferro enforca, Memória apaga, Vida queima, Véu afoga. — Tito conta nos dedos, rindo. — Eu sou da Marca. Aqui são os quatro de uma vez. Imagina a fila. — E ri tanto que quase cai no mar, e vocês o seguram pela gola.',
      op: [
        { t: 'Não rir', fx: [{ flag: 'mr_tito_avisado' }], fim: true },
        { t: 'Rir, porque ele quer', fim: true }
      ]
    }
  }
});

/* --- o sinal: alguém vendeu a madrugada --- */
C.gatilho({ id: 'mr_tito_g_sinal', se: [{ flag: 'mr_tito_conhecido' }, { nivel: 3 }, { semFlag: 'mr_tito_sinal' }].concat(MR_TITO_VIVO), cena: 'mr_tito_sinal' });
C.cena('mr_tito_sinal', {
  t: 'Quatro Braços',
  nos: {
    ini: {
      txt: [
        'Um menino juncal descalço os acha na estrada, coberto de lama até o pescoço, sem fôlego, e entrega um recado decorado: — O Tito mandou dizer que está tudo bem. — Pausa. — E disse que, se ele mandar dizer que está tudo bem, é porque não está.',
        'O resto, o menino conta do jeito dele. Patrulhas passaram pela Marca. Não uma: quatro, juntas. Juramentados de Ferro, guardas polidos da Memória, caçadores do Dízimo e coletores das Marés, cavalgando lado a lado, coisa que ninguém vê desde que queimaram Qal-Vitra. Perguntaram pelo Charco. Perguntaram pela Turfeira. Sabiam o dia da madrugada.',
        'E em Nó-Cego, a vila dos cordoeiros, chegou uma encomenda com quatro selos: uma corda nova para a Encruzilhada da Forca. Para os quatro braços ao mesmo tempo.'
      ],
      extra: [{ se: { flag: 'mr_tito_viu_cinzento' }, txt: 'Vocês lembram do homem de capa cinzenta na Feira das Mortalhas, com pregos de tornozelo costurados no forro. Tito contou a ele da madrugada.' }],
      fx: [{ flag: 'mr_tito_sinal' }, { missao: 'mr_tito', etapa: 2 }, { descobre: 'm2_no_cego' }, { log: 'As quatro coroas mandaram patrulhas juntas à Marca. Sabiam o dia da madrugada da Turfeira. Em Nó-Cego, encomendaram uma corda para os quatro braços da forca.' }],
      op: [
        { t: 'Correr ao Charco para avisar Tito', ir: 'charco' },
        { t: 'Perguntar ao menino quem anda vendendo a madrugada', ir: 'quem' },
        { t: 'Mandar o menino de volta com um recado para Tito se esconder', fx: [{ ouro: -1 }], ir: 'recado' }
      ]
    },
    charco: {
      txt: [
        'Tito está na palafita, de avental, fritando enguia, como se o mundo fosse o mesmo. Ouve tudo. Depois ri. — Quatro impérios? Juntos? Por mim? Que honra. Nem no meu casamento veio tanta gente, e eu nem casei.',
        'Quando vocês insistem, ele larga a frigideira. — Fugir para onde, gente? Os quatro impérios são o mundo inteiro, e a Marca é o lugar onde eles se encostam. Aqui eu tenho barco, cadeira e morto para enterrar. Se eu fugir, quem enterra o próximo de costas? — E vira a enguia. — Fico. E vocês comem, que está quente.'
      ],
      op: [
        { t: 'Comer com ele, calados', fx: [{ soma: 'mr_tito_laco', v: 1 }], ir: 'saida' },
        { t: 'Tentar convencê-lo a fugir', teste: { per: 'persuasao', cd: 20 }, ok: 'quase', falha: 'saida' }
      ]
    },
    quase: {
      txt: 'Por um momento, Tito olha para as cadeiras com os nomes de vocês e quase diz sim. Depois olha para a janela, para o juncal seco onde estão os mortos que ele enterrou de costas. — Se eu for, eles ficam sozinhos. Não. Mas obrigado por quase me convencer. É a coisa mais bonita que me fizeram esta semana.',
      op: [
        { t: 'Aceitar, com raiva', ir: 'saida' },
        { t: 'Aceitar, com pena', ir: 'saida' }
      ]
    },
    quem: {
      txt: 'O menino coça a cabeça. — Dizem que na Feira das Mortalhas tem um que vende tudo: mortalha, prego, sombra de defunto e notícia. Um de capa cinzenta. Dizem também que na Pousada da Corda, lá na Serra, quem tem corda pode julgar. Mas isso é coisa de outeireiro. Não serve para nada contra quatro impérios. Acho.',
      fx: [{ descobre: 'm2_pousada_corda' }],
      op: [
        { t: 'Correr ao Charco para avisar Tito', ir: 'charco' },
        { t: 'Ir atrás do homem de cinza na Feira', ir: 'saida' }
      ]
    },
    recado: {
      txt: 'O menino decora o recado, repete duas vezes errado e uma certo, e sai correndo pelo brejo. Na manhã seguinte, volta com a resposta, também decorada: — O Tito disse que esconder ele não se esconde, porque é baixinho e já vive escondido, mas que agradece, e que tem enguia.',
      op: [
        { t: 'Ir mesmo assim ao Charco', ir: 'charco' },
        { t: 'Perguntar ao menino quem vende a madrugada', ir: 'quem' }
      ]
    },
    saida: {
      txt: 'Há três fios para puxar antes que a corda fique pronta: quem vendeu a madrugada, na Feira das Mortalhas; a corda encomendada, com os cordoeiros de Nó-Cego; e a lei velha da Pousada da Corda, onde quem tem corda pode julgar. Nenhum deles parece forte o bastante contra quatro impérios. Juntos, talvez não sejam também.',
      fx: [{ descobre: 'm2_pousada_corda' }],
      op: [
        { t: 'Partir', fim: true },
        { t: 'Dizer a Tito que voltam', fim: true }
      ]
    }
  }
});

/* --- os três fios: quem vendeu, a corda fraca, a lei da passagem --- */
C.acao('m2_feira_mortalhas', { t: 'Procurar o homem de capa cinzenta que vende notícia', cena: 'mr_tito_preco', se: [{ flag: 'mr_tito_sinal' }, { semFlag: 'mr_tito_preco' }].concat([{ semFlag: 'mr_tito_morto' }, { semFlag: 'mr_tito_salvo' }]), uma: true, ico: 'olho' });
C.cena('mr_tito_preco', {
  t: 'O Preço da Madrugada',
  nos: {
    ini: {
      txt: [
        'Ele não é difícil de achar: está atrás de uma barraca de mortalhas, sentado num caixote, contando moedas de quatro cunhagens diferentes, cada pilha de um império. A capa cinzenta tem os pregos de tornozelo costurados no forro, e as unhas, a terra preta da turfa de cova. É um Despregador, dos que vivem embaixo de Brumafunda, na cidade dos pregos.',
        'Ele não nega nada. Para que negar? — Vendi — diz, com a calma de quem fala de enguia. — Vendi aos quatro, e os quatro pagaram, e pagaram bem, porque cada um achou que estava pagando sozinho. E vendi a outros também, mais embaixo. Gente de olho pintado de ouro, que paga melhor ainda. Eles não querem o pequeno vivo. Querem o sangue dele, depois. Dizem que sangue de quem morre assim é o mais forte de todos.'
      ],
      fx: [{ flag: 'mr_tito_preco' }],
      op: [
        { t: 'Ameaçá-lo até ele desfazer o negócio', teste: { per: 'intimidacao', cd: 14 }, ok: 'medo', falha: 'ri' },
        { t: 'Perguntar quanto ele quer para não vender o sangue depois', ir: 'sangue' },
        { t: 'Bater nele', luta: { inim: [['bandido', 3], ['capitao_bandido', 1]], ok: 'surrado', fuga: 'ri' } }
      ]
    },
    medo: {
      txt: 'Ele empalidece, mas não pelo que vocês dizem. — Desfazer? Não tem como desfazer. Os quatro já sabem, e o que quatro impérios sabem não desaprendem. — Ele guarda as moedas. — Mas o sangue eu não vendo. Isso eu prometo, porque vocês me assustam mais que os de olho pintado. Por pouco.',
      fx: [{ flag: 'mr_tito_sangue_salvo' }],
      op: [
        { t: 'Deixá-lo ir', fim: true },
        { t: 'Cuspir no caixote dele e ir embora', fim: true }
      ]
    },
    ri: {
      txt: 'O Despregador ri, recolhe as moedas e some entre os panos brancos, por uma porta que não estava ali. Lá embaixo, na cidade dos pregos, tudo se vende, e quem vende não precisa voltar à superfície tão cedo.',
      op: [
        { t: 'Desistir dele e pensar em Tito', fim: true },
        { t: 'Procurar a porta escondida, em vão', fim: true }
      ]
    },
    sangue: {
      txt: '— Vinte peças — diz ele, rápido demais, o que quer dizer que ele aceitaria dez. — E eu digo aos de olho pintado que o sangue azedou. Eles acreditam em tudo, desde que dito com reverência.',
      op: [
        { t: 'Pagar as vinte peças', se: { ouro: 20 }, mostrar: 'custa 20 peças de ouro', fx: [{ ouro: -20 }, { flag: 'mr_tito_sangue_salvo' }], fim: true },
        { t: 'Pechinchar até dez', teste: { per: 'persuasao', cd: 13 }, ok: 'dez', falha: 'ri' },
        { t: 'Recusar: não se paga a quem vende gente', fim: true }
      ]
    },
    dez: {
      txt: 'Dez peças. Ele as conta duas vezes, guarda numa pilha separada das outras quatro e faz uma reverência que é quase sincera. — O sangue azedou — repete, treinando. — Que pena. Era bom sangue.',
      op: [
        { t: 'Pagar e ir embora sem olhar para ele', se: { ouro: 10 }, mostrar: 'custa 10 peças de ouro', fx: [{ ouro: -10 }, { flag: 'mr_tito_sangue_salvo' }], fim: true },
        { t: 'Oferecer a palavra de vocês no lugar do dinheiro', ir: 'ri' },
        { t: 'Desistir do trato', fim: true }
      ]
    },
    surrado: {
      txt: 'Os capangas fogem; o Despregador fica no chão, sangrando pelo nariz, rindo por entre os dentes. — Bater em mim não desfaz nada — diz. — Mas o sangue do pequeno, está bem, não vendo. Vocês batem forte demais para quem diz que é da manhã.',
      fx: [{ flag: 'mr_tito_sangue_salvo' }, { trevas: 1, em: 'lider' }],
      op: [
        { t: 'Deixá-lo no chão', fim: true },
        { t: 'Ajudá-lo a levantar, contra a vontade', fx: [{ trevas: -1, em: 'lider' }], fim: true }
      ]
    }
  }
});

C.acao('m2_no_cego', { t: 'Perguntar aos cordoeiros pela corda dos quatro selos', cena: 'mr_tito_cordoeiros', se: [{ flag: 'mr_tito_sinal' }, { semFlag: 'mr_tito_cordoeiros' }, { semFlag: 'mr_tito_morto' }, { semFlag: 'mr_tito_salvo' }], ico: 'fala' });
C.cena('mr_tito_cordoeiros', {
  t: 'A Corda dos Quatro Selos',
  nos: {
    ini: {
      txt: [
        'Em Nó-Cego, as cordas secam penduradas entre as casas como roupa de gigante. Graciana Cordoeira, de mãos rachadas e olhos claros, está trançando a corda dos quatro selos numa roda de madeira, sozinha, devagar. É uma corda bonita. Grossa como um pulso.',
        '— Sei para quem é — diz ela, antes que vocês perguntem. — Todo mundo em Nó-Cego sabe. O pequeno do Charco enterrou meu pai de costas, quando a enchente o levou. Sem prego. Foi o único enterro da família em que alguém riu.'
      ],
      fx: [{ flag: 'mr_tito_cordoeiros' }],
      op: [
        { t: 'Pedir que ela faça a corda fraca', ir: 'fraca' },
        { t: 'Perguntar se há algum jeito de a corda não ser usada', ir: 'lei' }
      ]
    },
    fraca: {
      txt: [
        'Graciana não para de trançar. — Já estou fazendo — diz. — Olhem aqui. — Mostra, no meio da trança, um trecho de fio podre, de corda velha de poço, escondido entre os bons. — Arrebenta no primeiro peso. Em Durnhal, quando a corda arrebenta, é sinal; na Memória, é registro; na Vida, é o rio; nas Marés, é o mar. Os quatro vão brigar entre si para saber o que fazer.',
        'Ela levanta os olhos. — Não vai salvá-lo. Vão buscar outra corda. Mas vai dar a ele um pouco mais de tempo no chão. E, conhecendo o pequeno, ele sabe o que fazer com um pouco mais de tempo.'
      ],
      fx: [{ flag: 'mr_tito_corda_fraca' }],
      op: [
        { t: 'Agradecer e deixar uma moeda na roda', fx: [{ ouro: -2 }, { rep: 'povo', v: 1 }], ir: 'lei' },
        { t: 'Perguntar se ela não tem medo', ir: 'lei' }
      ]
    },
    lei: {
      txt: '— Tem a lei da passagem — diz Graciana. — Lá em cima, na Pousada da Corda, o dono dá um pedaço de corda a quem passa. Quem tem corda pode ser chamado a julgar na Encruzilhada, e quem julga pode perdoar. É lei de outeireiro, mais velha que os impérios. Eles fingem que não existe. Mas, se alguém de corda na mão gritar o direito diante de gente bastante, eles têm de ouvir. Ou de enforcar o juiz também. — Ela sorri, pela primeira vez. — Eu não aconselho.',
      fx: [{ descobre: 'm2_pousada_corda' }],
      op: [
        { t: 'Ir à Pousada da Corda', fim: true },
        { t: 'Voltar para o Charco, para perto de Tito', fim: true }
      ]
    }
  }
});

C.acao('m2_pousada_corda', { t: 'Pedir a corda de um palmo, pela lei da passagem', cena: 'mr_tito_pousada', se: [{ flag: 'mr_tito_sinal' }, { semFlag: 'mr_tito_pousada' }, { semFlag: 'mr_tito_morto' }, { semFlag: 'mr_tito_salvo' }], ico: 'mao' });
C.cena('mr_tito_pousada', {
  t: 'A Lei da Passagem',
  nos: {
    ini: {
      txt: [
        'Na porta da Pousada da Corda, o velho Venâncio Lousada corta um pedaço de corda de um palmo para cada viajante, como sempre, e põe na mão de vocês. Quando vocês dizem para que querem, ele para de cortar.',
        '— Na Encruzilhada? Com as quatro coroas lá? — Ele olha a corda na mão de vocês como quem olha uma espada de madeira. — A lei vale. Quem tem corda pode ser chamado a julgar, e quem é chamado pode chamar a si mesmo, se ninguém mais quiser. É assim desde antes dos impérios. Mas eles vão odiar o juiz até o fim da vida dele. E a vida dele, depois disso, pode ser curta.'
      ],
      fx: [{ flag: 'mr_tito_pousada' }, { item: 'mr_corda_palmo' }],
      op: [
        { t: 'Perguntar como se reclama o direito', ir: 'como' },
        { t: 'Guardar a corda e ir', fim: true }
      ]
    },
    como: {
      txt: '— Ergue a corda, diz em voz alta: "Pela lei da passagem, eu julgo." E depois tem de convencer a multidão de que a lei é a lei. Os de cima vão rir. Os de baixo, os outeireiros, os cordoeiros, os pequenos do Charco, esses sabem. Se eles gritarem com você, os de cima ficam sem jeito. — Venâncio volta a cortar corda. — Ou não ficam. Já vi das duas coisas.',
      op: [
        { t: 'Agradecer', fim: true },
        { t: 'Pagar a pousada e dormir antes de seguir', descanso: 'longo', custo: 3 }
      ]
    }
  }
});

/* --- a prisão --- */
C.gatilho({ id: 'mr_tito_g_preso', se: [{ flag: 'mr_tito_sinal' }, { ou: [{ flag: 'ato2' }, { nivel: 4 }] }].concat(MR_TITO_VIVO), cena: 'mr_tito_preso' });
C.cena('mr_tito_preso', {
  t: 'A Notícia do Charco',
  nos: {
    ini: {
      txt: [
        'A notícia chega do jeito que as notícias chegam na Marca: por um mascate, por um corvo, por um pequeno do Charco que corre a noite inteira. Levaram Tito.',
        'Foi de madrugada, na Turfeira, ao lado do santo. Os outros da madrugada fugiram pelo buraco do estrado; Tito ficou na porta de junco, contando piada para os soldados, até o último passar. Quando o amarraram, ele pediu para levar o chapéu. Deixaram.',
        'Vão enforcá-lo na Encruzilhada da Forca, nos quatro braços ao mesmo tempo, um império em cada um. Não vai ser logo: os quatro querem que muita gente veja, e vão esperar a estrada encher.'
      ],
      extra: [{ se: { flag: 'mr_tito_avisado' }, txt: 'Vocês pediram a ele, mais de uma vez, que falasse menos. Ele riu todas as vezes. Ninguém ri agora.' }],
      fx: [{ flag: 'mr_tito_preso' }, { missao: 'mr_tito', etapa: 3 }, { log: 'Levaram Tito Juncal da Turfeira. Vão enforcá-lo na Encruzilhada da Forca, nos quatro braços ao mesmo tempo.' }],
      op: [
        { t: 'Partir para a Encruzilhada da Forca', fim: true },
        { t: 'Ir primeiro à Pousada da Corda', se: { semFlag: 'mr_tito_pousada' }, fim: true },
        { t: 'Ficar quieto um momento, e depois partir', fim: true }
      ]
    }
  }
});

/* --- o martírio: a forca de quatro braços --- */
const MR_TITO_MORRE = [{ flag: 'mr_tito_morto' }, { flag: 'mr_tito_testemunha' }, { soma: 'mr_mortos', v: 1 }, { soma: 'mr_testemunhos', v: 1 }, { missao: 'mr_tito', etapa: 4 }];
const MR_TITO_PEND = [{ flag: 'mr_tito_preso' }, { semFlag: 'mr_tito_morto' }, { semFlag: 'mr_tito_salvo' }, { semFlag: 'mr_tito_resgatado' }];
C.chegada('encruzilhada', { cena: 'mr_tito_forca', se: MR_TITO_PEND, uma: true });
C.acao('encruzilhada', { t: 'Abrir caminho na multidão até a forca de quatro braços', cena: 'mr_tito_forca', se: MR_TITO_PEND, ico: 'caveira' });
C.cena('mr_tito_forca', {
  t: 'Quatro Braços e Nenhum Abraço',
  trilha: 'luto',
  nos: {
    ini: {
      txt: [
        'Ao meio-dia, a Encruzilhada da Forca está cheia como em dia de feira, e silenciosa como em dia nenhum. Os outeireiros vieram dos outeiros, os cordoeiros de Nó-Cego, os mascates das quatro estradas, e, num canto, de chapéu na mão, os pequenos do Charco dos Juncos, todos, até os que têm medo dele.',
        'Em volta da forca de quatro braços, pela primeira vez desde Qal-Vitra, estão as quatro coroas juntas: juramentados de Ferro de marca à mostra, guardas polidos da Memória, caçadores do Dízimo com laços de casca, coletores das Marés de coral nos braços. Em cada braço da forca, um carrasco. Na carroça, de mãos amarradas e chapéu de palha na cabeça, Tito Juncal acena para a multidão como quem chega a uma festa.',
        'Um escrivão lê as quatro acusações, uma por braço. Ferro: perjúrio, porque nunca jurou pela marca. Memória: lembrar o que não devia, os nomes dos mortos que enterrou. Vida: acender vela de madrugada. Véu: dizer em voz alta os nomes que as Marés mandam calar. A multidão escuta calada. Tito escuta balançando a cabeça, como quem confere uma conta. No fim, olha para os quatro braços, um por um, e diz, alto, para todos ouvirem: — Quatro braços e nenhum abraço.'
      ],
      extra: [
        { se: { flag: 'mr_tito_cordoeiros' }, txt: 'Ao pé do cadafalso, Graciana Cordoeira entrega a corda dos quatro selos ao carrasco de Ferro. Quando passa por vocês, não olha. Mas aperta o próprio pulso, de leve.' },
        { se: { flag: 'mr_tito_sangue_salvo' }, txt: 'Na beira da multidão, uma mulher de pálpebras pintadas de ouro procura alguém com os olhos, impaciente, e não acha. O homem de capa cinzenta não veio.' },
        { se: { ou: [{ imp: 'ferro', v: 'morto' }, { imp: 'memoria', v: 'morto' }, { imp: 'vida', v: 'morto' }, { imp: 'veu', v: 'morto' }] }, txt: 'Há coroa que já não tem imperador, e os soldados dela vieram assim mesmo, de luto e com mais raiva. Dizem que a culpa da Queda é dos da madrugada.' }
      ],
      op: [
        { t: 'Abrir caminho até a frente, onde ele possa ver vocês', ir: 'frente' },
        { t: '[Corda da Pousada] Erguer a corda de um palmo e reclamar o direito de julgar', se: { item: 'mr_corda_palmo' }, ir: 'julgar' },
        { t: 'Tirá-lo da carroça à força', ir: 'forca_bruta' },
        { t: 'Não ficar para ver', ir: 'longe' }
      ]
    },
    frente: {
      txt: [
        'Tito os vê quando sobe os degraus. Abre um sorriso do tamanho do Charco. — Vieram! — grita, por cima dos soldados. — E eu sem cadeira para oferecer!',
        'Os quatro carrascos ajeitam os quatro laços num nó só, no meio, onde os braços se encontram. Tito é tão baixo que precisam de um caixote. Ele sobe no caixote sozinho, recusando ajuda, e ajeita o chapéu.'
      ],
      op: [
        { t: 'Rir com ele, alto, para a multidão ouvir', ir: 'riso' },
        { t: 'Ficar em silêncio, olhando para ele, para ele não olhar para mais nada', ir: 'silencio' },
        { t: '[Corda fraca] Olhar para Graciana Cordoeira', se: { flag: 'mr_tito_corda_fraca' }, ir: 'arrebenta' },
        { t: '[O madeiro] Erguer os dois gravetos amarrados, onde ele veja', se: { item: 'mr_madeiro' }, ir: 'madeiro' }
      ]
    },
    madeiro: {
      txt: 'Os dois gravetos amarrados sobem acima das cabeças, por um instante só. Um soldado da Memória vê e anota alguma coisa. Tito vê também. Para de sorrir, pela primeira vez no dia, e fecha os olhos, e quando abre está sorrindo de novo, mas de outro jeito, mais quieto. Atrás de vocês, alguém da multidão, que vocês nunca viram, sussurra: — Já vem.',
      fx: [{ soma: 'mr_alva', v: 1 }],
      op: [
        { t: 'Rir com ele, alto', ir: 'riso' },
        { t: 'Ficar em silêncio até o fim', ir: 'silencio' }
      ]
    },
    riso: {
      txt: [
        'Vocês riem. Alto, sem graça nenhuma, de propósito. Tito ouve e começa a contar, do caixote, a piada do alquimista, do osso de joelho e da viúva. É a pior piada do mundo. Os pequenos do Charco riem primeiro, no canto, de chapéu na mão. Depois os cordoeiros. Depois os outeireiros. Depois, sem querer, um soldado da Vida, e outro de Ferro, e um coletor das Marés, que tapa a boca com a mão de coral.',
        'Por um momento a Encruzilhada inteira ri junto, no mesmo dia, uma vez só, de propósito. Tito olha para tudo aquilo do alto do caixote, de olhos molhados, e diz baixinho, só para quem está na frente: — Olha só. Eu vi.',
        'O riso ainda está no ar quando o carrasco de Ferro chuta o caixote. Vocês não olham para a corda. Olham para o rosto dos pequenos do Charco, que continuam rindo, chorando, as duas coisas, sem conseguir parar.'
      ],
      fx: MR_TITO_MORRE.concat([{ flag: 'mr_tito_paz' }, { flag: 'mr_tito_riso' }, { log: 'Tito Juncal morreu na forca de quatro braços, na Encruzilhada, com a multidão inteira rindo junto. Era o que ele queria ver.' }]),
      op: [
        { t: 'Continuar rindo até a voz acabar', ir: 'coletor' },
        { t: 'Parar de rir e chorar', ir: 'coletor' }
      ]
    },
    silencio: {
      txt: [
        'Vocês não riem nem choram: só olham para ele, firme, para que ele tenha onde pôr os olhos. Tito entende. Para de acenar. Olha para vocês do caixote, sério, de um jeito que ninguém do Charco jamais o viu, e acena com a cabeça uma vez, como quem agradece a cadeira.',
        'Não diz mais nada. É a única vez na vida que Tito Juncal fica calado tanto tempo. Quando o caixote cai, a Encruzilhada inteira prende a respiração, e vocês olham para o chapéu de palha, que rola do cadafalso e para na lama, virado para cima.'
      ],
      fx: MR_TITO_MORRE.concat([{ flag: 'mr_tito_paz' }, { log: 'Tito Juncal morreu na forca de quatro braços, na Encruzilhada, em silêncio, olhando para vocês.' }]),
      op: [
        { t: 'Ir buscar o chapéu na lama', ir: 'coletor' },
        { t: 'Ficar onde estão até a multidão ir embora', ir: 'coletor' }
      ]
    },
    arrebenta: {
      txt: [
        'Graciana olha de volta e não faz nada, porque já fez. O caixote cai. A corda dos quatro selos estica, geme e arrebenta no meio, no trecho de fio podre, e Tito cai sentado no tablado, de chapéu torto, vivo, tossindo.',
        'Os quatro impérios começam a brigar na mesma hora. O oficial de Ferro diz que é falha de material, nova corda. O da Memória diz que tem de ser registrado antes. O da Vida diz que corda que arrebenta é coisa para o rio decidir. O do Véu diz que só o mar decide qualquer coisa. Enquanto eles gritam, Tito, sentado no chão, esfrega o pescoço, olha para a multidão e conta a piada do alquimista, do osso de joelho e da viúva.',
        'A Encruzilhada inteira ri. Os pequenos do Charco, os cordoeiros, os outeireiros, os soldados que não estão brigando. Todo mundo junto, no mesmo dia, de propósito. Tito ri também. Quando os quatro oficiais param de brigar, já trouxeram outra corda. Ele sobe de novo, sozinho, ainda rindo, e diz: — Agora sim. Agora eu vi.'
      ],
      fx: MR_TITO_MORRE.concat([{ flag: 'mr_tito_paz' }, { flag: 'mr_tito_riso' }, { log: 'A corda de Tito arrebentou na Encruzilhada, e ele fez a multidão inteira rir junto antes de subir de novo. Morreu rindo.' }]),
      op: [
        { t: 'Olhar para Graciana', ir: 'coletor' },
        { t: 'Olhar para os pequenos do Charco', ir: 'coletor' }
      ]
    },
    coletor: {
      txt: [
        'Quando acaba, quem desce primeiro do cadafalso é o carrasco do braço do Véu, um coletor das Marés de coral nos braços. Ele larga a corda no tablado, devagar, como se ela pesasse mais do que pesa. Tira a escama de prata que trazia debaixo da língua, para o Barqueiro, e põe no chão ao lado do chapéu de Tito. Depois vai embora a pé, pela estrada do mar, sem olhar para trás, e ninguém o segura.',
        'Os pequenos do Charco pedem o corpo. Os quatro impérios, cansados de brigar entre si, dão.'
      ],
      op: [
        { t: 'Ajudar a levar Tito para o Charco', cena: 'mr_tito_tumulo' },
        { t: 'Ir na frente, levando o chapéu', cena: 'mr_tito_tumulo' }
      ]
    },
    julgar: {
      txt: [
        '{ator} ergue a corda de um palmo acima da cabeça e grita, mais alto do que achava que conseguia: — Pela lei da passagem, eu julgo!',
        'A Encruzilhada para. Os oficiais das quatro coroas se viram, primeiro com espanto, depois com riso. — Lei de outeireiro — diz o de Ferro. — Esta forca é das quatro coroas. — Mas, no meio da multidão, um outeireiro velho grita: — A lei é a lei! — E outro. E os cordoeiros de Nó-Cego. E os pequenos do Charco, que não sabem bem que lei é essa, mas sabem gritar.'
      ],
      op: [
        { t: 'Falar à multidão, pela lei mais velha que os impérios', teste: { per: 'persuasao', cd: 15, quem: 'escolher' }, ok: 'perdao', falha: 'recusa' },
        { t: 'Falar aos oficiais, pelo medo que eles têm da multidão', teste: { per: 'intimidacao', cd: 16, quem: 'escolher' }, ok: 'perdao', falha: 'recusa' }
      ]
    },
    perdao: {
      txt: [
        'A multidão grita junto, e os quatro oficiais se olham. Nenhum quer ser o primeiro a enforcar um juiz da passagem diante de mil outeireiros. O de Ferro cospe no chão. — Que julgue, então. E que viva com isso.',
        '{ator} sobe ao cadafalso. Tito olha, sem entender, com a corda já no pescoço. {ator} diz, alto, o que todo mundo precisa ouvir: — Não acho crime nenhum. — Graciana Cordoeira corta a corda com a faca do avental. Tito cai sentado, de chapéu torto. Pela primeira vez na vida, não tem piada nenhuma.',
        'Os quatro escrivães, um de cada império, escrevem o nome de {ator} em quatro livros diferentes.'
      ],
      fx: [{ flag: 'mr_tito_salvo' }, { flag: 'mr_tito_testemunha' }, { dom: 'mr_juiz_marcado', em: 'ator' }, { rep: 'ferro', v: -2 }, { rep: 'memoria', v: -2 }, { rep: 'vida', v: -2 }, { rep: 'veu', v: -2 }, { rep: 'povo', v: 2 }, { soma: 'mr_alva', v: 2 }, { log: '{ator} reclamou a lei da passagem na Encruzilhada e perdoou Tito Juncal. Os quatro impérios escreveram o nome do juiz.' }],
      op: [
        { t: 'Ajudar Tito a descer do cadafalso', cena: 'mr_tito_livre' },
        { t: 'Sair da Encruzilhada antes que os oficiais mudem de ideia', cena: 'mr_tito_livre' }
      ]
    },
    recusa: {
      txt: 'Os gritos não bastam. O oficial de Ferro manda os juramentados empurrarem a multidão, e a lei da passagem fica no chão, pisada, junto com a corda de um palmo. — Mais uma palavra — diz ele a {ator} — e o caixote é para dois.',
      op: [
        { t: 'Abrir caminho até a frente, onde ele possa ver vocês', ir: 'frente' },
        { t: 'Tirá-lo da carroça à força', ir: 'forca_bruta' }
      ]
    },
    forca_bruta: {
      txt: 'Vocês avançam sobre o cadafalso. Os soldados das quatro coroas fecham fileira, lanças de quatro brasões apontadas para o mesmo lado, pela primeira vez em mil anos. Um inquisidor de Ferro desce da carroça com a mão no punho da espada, quase satisfeito.',
      op: [
        { t: 'Lutar até Tito', luta: { inim: [['mr_soldado_coroa', 4], ['inquisidor', 1]], ok: 'tirado', fuga: 'frente', derrota: 'derrubados', titulo: 'As Quatro Coroas' } },
        { t: 'Recuar para a multidão antes do primeiro golpe', ir: 'frente' }
      ]
    },
    tirado: {
      txt: [
        'Vocês cortam as cordas das mãos dele e o arrancam do tablado. A multidão abre caminho e fecha atrás, e os cordoeiros derrubam um varal de cordas na frente dos cavalos. No caminho, uma lança de Ferro entra no flanco de Tito, fundo, e sai.',
        'Ele não grita. Diz, pálido, enquanto vocês correm com ele nos braços: — Sabem que eu sempre quis ser carregado assim? Igual a um rei. — E desmaia sorrindo.'
      ],
      fx: [{ flag: 'mr_tito_resgatado' }, { flag: 'mr_tito_testemunha' }, { rep: 'ferro', v: -1 }, { rep: 'memoria', v: -1 }, { rep: 'vida', v: -1 }, { rep: 'veu', v: -1 }, { log: 'Vocês arrancaram Tito Juncal da forca de quatro braços. Uma lança de Ferro entrou fundo no flanco dele.' }],
      op: [
        { t: 'Levá-lo para o Charco no barco de remo azul', cena: 'mr_tito_cama' },
        { t: 'Correr pelo brejo, carregando-o', cena: 'mr_tito_cama' }
      ]
    },
    derrubados: {
      txt: [
        'Vocês acordam no chão da Encruzilhada, seguros por soldados de quatro brasões, com a lama na boca. Ninguém os mata. O inquisidor quer que vejam.',
        'Tito vê vocês ali, presos, e ri, para vocês não chorarem. Conta a piada do alquimista para os soldados que os seguram, que não riem. Quando o caixote cai, quem chora são os soldados da Vida, que são moços.'
      ],
      fx: MR_TITO_MORRE.concat([{ flag: 'mr_tito_paz' }, { log: 'Tito Juncal morreu na forca de quatro braços, na Encruzilhada, rindo para vocês, que estavam presos no chão.' }]),
      op: [
        { t: 'Levantar quando os soltarem e pedir o corpo', ir: 'coletor' },
        { t: 'Ficar no chão até a multidão ir embora', ir: 'coletor' }
      ]
    },
    longe: {
      txt: 'Vocês dão as costas para a forca e vão pela estrada. A meio caminho do primeiro outeiro, a Encruzilhada inteira, lá atrás, fica em silêncio, um silêncio tão grande que se ouve de longe. Depois, sem razão nenhuma, alguém ri. E outro. Vocês não voltam para ver.',
      fx: [{ flag: 'mr_tito_morto' }, { soma: 'mr_mortos', v: 1 }, { missao: 'mr_tito', etapa: 4 }, { log: 'Tito Juncal morreu na forca de quatro braços, na Encruzilhada. Vocês não ficaram para ver.' }],
      op: [
        { t: 'Voltar à noite para buscar o corpo', cena: 'mr_tito_tumulo' },
        { t: 'Seguir pela estrada sem olhar para trás', fim: true }
      ]
    }
  }
});

/* --- o resgatado: a cama na palafita --- */
C.cena('mr_tito_cama', {
  t: 'A Última Piada',
  trilha: 'luto',
  nos: {
    ini: {
      txt: [
        'Três semanas depois, a ferida no flanco de Tito continua aberta. As curandeiras do Charco tentaram de tudo, e a irmã que veio da Abadia também. Não fecha. Ele está deitado num catre na palafita, no meio das cadeiras, e as cadeiras com os nomes de vocês estão puxadas para perto da cama.',
        'Os quatro impérios ainda procuram por ele na Marca. Não sabem que não precisam.',
        'Tito está magro e amarelo, e ainda acha graça. — Gente, eu estou morrendo devagar, igual a enguia na brasa. Me façam um favor. — Ele tosse. — Uma piada. A última. E que seja ruim, que boa eu já contei todas.'
      ],
      fx: [{ dias: 21 }],
      op: [
        { t: 'Contar a piada mais ruim que conhecerem', teste: { per: 'atuacao', cd: 12 }, ok: 'ri', falha: 'pior' },
        { t: 'Contar a ele uma das dele, a do alquimista', ir: 'ri' },
        { t: '[Bardo] Cantar a piada, desafinado de propósito', se: { classe: 'bardo' }, ir: 'ri' }
      ]
    },
    ri: {
      txt: [
        'Tito ri. Ri de doer a ferida, de chorar, de bater com a mão fraca no catre. — Ruim! — diz. — Muito ruim! Perfeita!',
        'Depois fica olhando para as cadeiras, uma por uma, os nomes riscados, o da mãe, o do irmão, o da moça sem nome, os de vocês. — Ficam com vocês — diz. — As cadeiras. Ninguém mais vai sentar nelas mesmo. — E fecha os olhos ainda sorrindo, e o sorriso fica, e ele não.'
      ],
      fx: MR_TITO_MORRE.concat([{ flag: 'mr_tito_paz' }, { log: 'Tito Juncal morreu na palafita das cadeiras, três semanas depois do resgate, rindo da última piada.' }]),
      op: [
        { t: 'Ficar sentado na cadeira com o próprio nome até de manhã', cena: 'mr_tito_tumulo' },
        { t: 'Abrir a janela para o Charco ouvir', cena: 'mr_tito_tumulo' }
      ]
    },
    pior: {
      txt: 'A piada sai torta, sem fim, sem graça, com o nome do bicho trocado no meio. Silêncio na palafita. E então Tito ri mais do que riu na vida inteira. — Essa é a pior que eu já ouvi! — diz, sem ar. — A pior! Vou contar lá onde eu vou! — Ri até cansar, e depois fecha os olhos, e ninguém tem coragem de dizer nada por muito tempo, porque o rosto dele ficou rindo.',
      fx: MR_TITO_MORRE.concat([{ flag: 'mr_tito_paz' }, { log: 'Tito Juncal morreu na palafita das cadeiras, três semanas depois do resgate, rindo da pior piada do mundo.' }]),
      op: [
        { t: 'Contar a piada de novo, para o Charco inteiro', cena: 'mr_tito_tumulo' },
        { t: 'Ficar calado ao lado dele', cena: 'mr_tito_tumulo' }
      ]
    }
  }
});

/* --- o salvo: o juiz e o pequeno --- */
C.cena('mr_tito_livre', {
  t: 'O Juiz e o Pequeno',
  nos: {
    ini: {
      txt: [
        'Na beira da estrada, longe da forca, Tito senta numa pedra e tira o chapéu. Fica um tempo sem dizer nada, o que nele é assustador. Depois olha para {ator}. — Você sabe o que fez? Os quatro impérios escreveram seu nome. Agora você é herege também. É juiz de herege, que é pior.',
        '— E eu não posso mais voltar para o Charco — diz, sem drama nenhum, como quem conta o preço da enguia. — Eles vão voltar lá, e vão perguntar, e o Charco vai ter de responder alguma coisa. Melhor que eu não esteja. Vou para baixo, para a cidade dos pregos, para a gruta debaixo do santo. Lá ninguém crava prego, e os da madrugada precisam de alguém que faça rir.'
      ],
      fx: [{ missao: 'mr_tito', fim: 'concluida' }, { xp: 300 }],
      op: [
        { t: 'Dizer que valeu a pena', ir: 'cadeiras' },
        { t: 'Pedir que ele tome cuidado lá embaixo', ir: 'cadeiras' }
      ]
    },
    cadeiras: {
      txt: [
        '— As cadeiras ficam — diz Tito. — Na palafita. A da janela também. Um dia alguém senta. — Ele põe o chapéu de volta e aperta a mão de {ator} com as duas mãos, que é o máximo de cerimônia que um pequeno do Charco conhece. — Obrigado, juiz. Agora eu tenho uma dívida, e eu odeio dívida. Vou pagar rindo.',
        'Ele vai embora pelo brejo, cantando desafinado de propósito. Vocês ouvem o canto por muito tempo depois que ele some.'
      ],
      op: [
        { t: 'Cantar junto, de longe', fim: true },
        { t: 'Ficar calado ouvindo', fim: true }
      ]
    }
  }
});
/* o preço do juiz: os inquisidores atrás de quem perdoou na Encruzilhada */
C.evento({ id: 'mr_tito_ev_juiz', reg: ['brumafunda', 'durnhal', 'vale_putrido', 'terra_magra'], p: 2, se: [{ flag: 'mr_tito_salvo' }, { semFlag: 'mr_tito_juiz_cacado' }], cena: 'mr_tito_juiz', uma: true });
C.cena('mr_tito_juiz', {
  t: 'Os que Leram o Nome',
  nos: {
    ini: {
      txt: 'Dois inquisidores de Ferro esperam na curva da estrada, a cavalo, com um papel na mão. No papel está o nome de quem julgou na Encruzilhada, e, ao lado, desenhado a carvão por alguém que viu de perto, o rosto. — Juiz da passagem — diz o mais velho, sem pressa. — A lei de outeireiro não vale nada aqui. Vale aqui o Código.',
      fx: [{ flag: 'mr_tito_juiz_cacado' }],
      op: [
        { t: 'Lutar', luta: { inim: [['inquisidor', 2]], ok: 'livres', fuga: 'fuga', titulo: 'Os Inquisidores' } },
        { t: 'Fugir pelo mato', teste: { per: 'furtividade', cd: 14, quem: 'grupo' }, ok: 'fuga', falha: 'luta' }
      ]
    },
    luta: {
      txt: 'O mato é ralo e os cavalos são rápidos. Os inquisidores alcançam vocês na beira de um riacho.',
      op: [
        { t: 'Lutar', luta: { inim: [['inquisidor', 2]], ok: 'livres', titulo: 'Os Inquisidores' } },
        { t: 'Atravessar o riacho e lutar do outro lado', luta: { inim: [['inquisidor', 2]], ok: 'livres', titulo: 'Os Inquisidores' } }
      ]
    },
    livres: {
      txt: 'Os inquisidores caem. No bolso do mais velho há mais três papéis com o mesmo rosto, para outros caçadores. A Encruzilhada não esquece um juiz.',
      op: [
        { t: 'Queimar os papéis', fim: true },
        { t: 'Guardar um, para lembrar', fim: true }
      ]
    },
    fuga: {
      txt: 'Vocês somem no mato antes que os cavalos virem. Atrás, a voz do inquisidor velho: — O Código tem paciência, juiz. Mais do que você.',
      op: [
        { t: 'Seguir por outro caminho', fim: true },
        { t: 'Esperar a noite para voltar à estrada', fim: true }
      ]
    }
  }
});

/* --- depois: o túmulo de costas, a relíquia, os de olhos pintados --- */
C.acao('charco_juncos', { t: 'Ir ao juncal seco onde os mortos deitam de costas', cena: 'mr_tito_tumulo', se: [{ flag: 'mr_tito_morto' }, { flag: 'mr_tito_conhecido' }, { semFlag: 'mr_tito_luto' }], ico: 'caveira' });
C.cena('mr_tito_tumulo', {
  t: 'O Túmulo de Costas',
  trilha: 'luto',
  nos: {
    ini: {
      txt: [
        'Os pequenos do Charco enterram Tito no juncal seco, ao lado dos mortos que ele mesmo enterrou: de costas, de mãos cruzadas sobre o peito, de tornozelos lavados com água do canal, sem prego nenhum. É a primeira vez que o Charco inteiro faz isso. Ninguém pergunta se pode. Põem o chapéu de palha em cima da cova, com uma pedra para o vento não levar.',
        'No Charco, o costume é contar uma piada para cada morto. Ninguém consegue. Até que a velha Remelga, a que gritava "De novo, Tito?", conta uma, aos berros, péssima. E o Charco ri, chorando.'
      ],
      extra: [
        { se: { flag: 'mr_tito_riso' }, txt: 'Os pequenos contam, uns aos outros, que no dia da forca a Encruzilhada inteira riu junto. Contam como quem conta milagre. Ninguém do Charco vai esquecer o dia em que o mundo riu de propósito.' },
        { se: { semFlag: 'mr_tito_testemunha' }, txt: 'Vocês não estavam lá quando ele morreu. Os pequenos não perguntam por quê. Abrem espaço na beira da cova, como se vocês fossem do Charco.' },
        { se: { flag: 'mr_tito_familia' }, txt: 'Na palafita, a cadeira com o nome riscado fundo, o que a enchente não leva, está virada para a janela, para o juncal.' }
      ],
      fx: [{ flag: 'mr_tito_luto' }, { missao: 'mr_tito', fim: 'concluida' }, { xp: 200 }],
      op: [
        { t: 'Contar uma piada para ele também', ir: 'reliquia' },
        { t: 'Ajudar a lavar os tornozelos dele, em silêncio', fx: [{ soma: 'mr_alva', v: 1 }], ir: 'reliquia' }
      ]
    },
    reliquia: {
      txt: [
        'Quando a turfa cobre a cova, Fubi Juncal, um arpoador moço, traz da palafita o arpão de osso que Tito não usava mais e o põe nas mãos de vocês. — Ele disse que, se acontecesse, era para ficar com quem riu primeiro. — No cabo do arpão, Tito riscou uma carinha rindo, torta, como tudo o que ele riscava. Quem segura sente vontade de rir, e consegue, mesmo agora.',
        'Os pequenos do Charco tomaram uma decisão, contam: não vendem mais osso aos alquimistas do Porto. Nenhum. Os mortos que pescarem vão deitar de costas, no juncal. A Feira das Mortalhas vai ficar sem mercadoria, e o mestre do cais vai ter de engolir o preço.'
      ],
      op: [
        { t: 'Aceitar o arpão do riso', fx: [{ dom: 'mr_dom_riso', em: 'escolher' }], ir: 'pintados' },
        { t: 'Deixar o arpão na cova, com o chapéu', fx: [{ soma: 'mr_alva', v: 1 }], ir: 'pintados' }
      ]
    },
    pintados: {
      txt: [
        'Ao anoitecer, chegam pelo brejo três pessoas de túnica clara, com olhos de ouro pintados sobre as pálpebras. Trazem velas douradas e um frasco de vidro vazio. Ajoelham na beira da cova e começam a cantar baixinho, três notas iguais. A mais velha explica, com doçura: — Ele morreu pelo Grande Rei, sem saber. Todo sangue dado assim sobe até Ele. Viemos buscar um pouco da terra da cova, para a Vigília.',
        'Os pequenos do Charco olham para vocês, sem saber o que fazer. Não é gente da madrugada. É outra coisa, que fala parecido.'
      ],
      extra: [{ se: { flag: 'mr_tito_sangue_salvo' }, txt: 'A mais velha olha em volta, desconfiada: — O homem de cinza disse que o sangue azedou. Mas a terra não azeda.' }],
      op: [
        { t: 'Dizer que ele não morreu por rei nenhum, e mandar embora', teste: { per: 'religiao', cd: 13 }, ok: 'negado', falha: 'teimam' },
        { t: 'Ficar na frente da cova, de braços cruzados, até eles irem', ir: 'negado' },
        { t: 'Deixar que cantem: não faz mal a ninguém', fx: [{ flag: 'mr_tito_pintado' }], ir: 'cantam' }
      ]
    },
    negado: {
      txt: '— Ele morreu porque não jurou, porque lembrou, porque acendeu vela, porque disse nomes — diz {ator}. — Morreu rindo de vocês também, se quiserem saber. — Os três se levantam, sem raiva, com pena, e vão embora pelo brejo, levando o frasco vazio. A velha Remelga cospe na pegada deles.',
      fx: [{ flag: 'mr_tito_negado' }, { rep: 'povo', v: 1 }],
      op: [
        { t: 'Voltar para a beira da cova', ir: 'fim' },
        { t: 'Seguir os três até o brejo engolir as velas', ir: 'fim' }
      ]
    },
    teimam: {
      txt: 'Eles escutam com paciência, sorrindo, e continuam cantando. Não brigam. Não precisam. Só quando os pequenos do Charco, um por um, ficam de pé na frente da cova, de mãos dadas, os de olhos pintados se levantam e vão embora, agradecendo.',
      fx: [{ flag: 'mr_tito_negado' }],
      op: [
        { t: 'Ficar de mãos dadas com os pequenos', ir: 'fim' },
        { t: 'Pisar nas velas douradas que eles deixaram', ir: 'fim' }
      ]
    },
    cantam: {
      txt: 'Eles cantam até a lua subir. Antes de ir, a mais velha passa o dedo dourado nas pálpebras do chapéu de palha, como se o chapéu tivesse olhos, e enche o frasco com um punhado de turfa da cova. — Ele vê agora — diz, feliz. Os pequenos do Charco não dormem direito aquela noite.',
      op: [
        { t: 'Limpar o ouro do chapéu', fx: [{ limpa: 'mr_tito_pintado' }, { flag: 'mr_tito_negado' }], ir: 'fim' },
        { t: 'Deixar como está', ir: 'fim' }
      ]
    },
    fim: {
      txt: 'Na palafita, as cadeiras continuam encostadas nas paredes, esperando a vez. Uma delas, a da janela, está vazia agora de um jeito diferente. Alguém, de madrugada, riscou no encosto, com letra de quem não sabe escrever bem: Tito. E, embaixo, menor: já vem.',
      op: [
        { t: 'Sentar um pouco na cadeira com o próprio nome', fim: true },
        { t: 'Ir embora pelo canal, de barco', fim: true },
        { t: 'Contar uma piada ruim para o Charco, da ponte, antes de ir', fx: [{ rep: 'povo', v: 1 }], fim: true }
      ]
    }
  }
});

C.rumor({ reg: ['brumafunda', 'durnhal', 'mares_cinzentas'], txt: 'Dizem que na Encruzilhada da Forca, no dia em que enforcaram um pequeno do Charco nos quatro braços, a multidão inteira riu junto, e que um coletor das Marés largou a corda e foi embora a pé para o mar.', se: { flag: 'mr_tito_riso' } });
C.rumor({ reg: ['brumafunda', 'mares_cinzentas'], txt: 'No Porto dos Ossos, o osso acabou. Os pequenos do Charco não vendem mais: deitam os mortos que pescam de costas, no juncal, sem prego. O mestre do cais ameaça, e eles riem dele.', se: { flag: 'mr_tito_morto' } });

mrFora('tito', {
  reg: 'brumafunda', prazo: 6, pron: 'ele', lugar_n: 'o Charco dos Juncos',
  longe: [{ ou: [{ flag: 'ato2' }, { nivel: 5 }] }],
  longe_t: 'A Forca de Quatro Braços',
  longe_txt: [
    'Numa estalagem de beira de estrada, um mascate da Marca conta, para quem quiser ouvir, que na Encruzilhada da Forca enforcaram um pequeno nos quatro braços ao mesmo tempo, um império em cada um. As quatro coroas juntas, pela primeira vez desde Qal-Vitra.',
    '— E sabem o que ele fez? — diz o mascate, ainda espantado. — Contou piada. Do caixote. E a gente riu. Eu ri. Não queria, e ri. A Encruzilhada inteira riu junto. Depois chutaram o caixote.'
  ],
  longe_log: 'Contaram numa estalagem que um pequeno da Marca foi enforcado nos quatro braços da Encruzilhada, contando piada, e que a multidão riu junto.',
  noticia_t: 'O Chapéu de Palha',
  noticia_txt: [
    'Um pequeno do Charco os encontra na estrada, muito longe da Marca, de olhos inchados. Traz um chapéu de palha amassado debaixo do braço.',
    'Enforcaram Tito na Encruzilhada, nos quatro braços. Esperaram a estrada encher, e a estrada encheu, e vocês não estavam. Ele procurou vocês na multidão até o fim. Depois contou uma piada, e todo mundo riu.'
  ],
  noticia_log: 'Tito Juncal foi enforcado nos quatro braços da Encruzilhada da Forca. Vocês não chegaram a tempo.',
  depois_txt: 'O pequeno põe o chapéu nas mãos de vocês. — Ele mandou dizer que as cadeiras ficam. E que vocês não fiquem tristes, que ele odeia gente triste. — E vai embora correndo, para não chorar na frente de gente grande.',
  rumor: 'Na Marca, contam de um pequeno do Charco que enforcaram nos quatro braços da Encruzilhada da Forca. Dizem que ele contou piada do caixote, e que a multidão riu.'
});
