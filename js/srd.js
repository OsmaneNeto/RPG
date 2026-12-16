/* Crônicas de Vaelmor — regras e dados mecânicos.
   Mecânica baseada no System Reference Document 5.1 (SRD 5.1), de Wizards of the Coast LLC,
   licenciado sob Creative Commons Attribution 4.0 (CC BY 4.0). Mundo, nomes e história são originais. */
'use strict';

const SRD = {};

SRD.ATR = ['for', 'des', 'con', 'int', 'sab', 'car'];
SRD.atr = { for: 'Força', des: 'Destreza', con: 'Constituição', int: 'Inteligência', sab: 'Sabedoria', car: 'Carisma' };
SRD.ab = { for: 'FOR', des: 'DES', con: 'CON', int: 'INT', sab: 'SAB', car: 'CAR' };

SRD.pericias = {
  acrobacia: { n: 'Acrobacia', a: 'des' }, adestrar: { n: 'Adestrar Animais', a: 'sab' },
  arcanismo: { n: 'Arcanismo', a: 'int' }, atletismo: { n: 'Atletismo', a: 'for' },
  atuacao: { n: 'Atuação', a: 'car' }, enganacao: { n: 'Enganação', a: 'car' },
  furtividade: { n: 'Furtividade', a: 'des' }, historia: { n: 'História', a: 'int' },
  intimidacao: { n: 'Intimidação', a: 'car' }, intuicao: { n: 'Intuição', a: 'sab' },
  investigacao: { n: 'Investigação', a: 'int' }, medicina: { n: 'Medicina', a: 'sab' },
  natureza: { n: 'Natureza', a: 'int' }, percepcao: { n: 'Percepção', a: 'sab' },
  persuasao: { n: 'Persuasão', a: 'car' }, prestidigitacao: { n: 'Prestidigitação', a: 'des' },
  religiao: { n: 'Religião', a: 'int' }, sobrevivencia: { n: 'Sobrevivência', a: 'sab' }
};

SRD.custoPontos = { 8: 0, 9: 1, 10: 2, 11: 3, 12: 4, 13: 5, 14: 7, 15: 9 };
SRD.PONTOS = 27;
SRD.arranjo = [15, 14, 13, 12, 10, 8];
SRD.XP = [0, 300, 900, 2700, 6500, 14000, 23000, 34000, 48000, 64000];
SRD.NIVEL_MAX = 10;
SRD.xpND = { '0': 10, '1/8': 25, '1/4': 50, '1/2': 100, '1': 200, '2': 450, '3': 700, '4': 1100, '5': 1800, '6': 2300, '7': 2900, '8': 3900, '9': 5000, '10': 5900, '11': 7200, '12': 8400, '13': 10000, '14': 11500, '15': 13000, '16': 15000, '18': 20000 };

SRD.dano = { cort: 'cortante', perf: 'perfurante', cont: 'contundente', fogo: 'fogo', frio: 'frio', raio: 'elétrico', trov: 'trovejante', acido: 'ácido', ven: 'veneno', necro: 'necrótico', rad: 'radiante', psi: 'psíquico', ener: 'energia' };

SRD.cond = {
  envenenado: { n: 'Envenenado', d: 'Desvantagem em ataques e testes de atributo.' },
  amedrontado: { n: 'Amedrontado', d: 'Desvantagem em ataques e testes de atributo.' },
  atordoado: { n: 'Atordoado', d: 'Perde o turno; falha em salvaguardas de FOR e DES; ataques contra ele têm vantagem.' },
  paralisado: { n: 'Paralisado', d: 'Perde o turno; falha em FOR e DES; ataques têm vantagem e acertos corpo a corpo são críticos.' },
  incapacitado: { n: 'Incapacitado', d: 'Perde o turno.' },
  adormecido: { n: 'Adormecido', d: 'Perde o turno até sofrer dano; ataques contra ele têm vantagem.' },
  caido: { n: 'Caído', d: 'Desvantagem em ataques; ataques contra ele têm vantagem. Levanta no próprio turno.' },
  contido: { n: 'Contido', d: 'Desvantagem em ataques e em salvaguardas de DES; ataques contra ele têm vantagem.' },
  cego: { n: 'Cego', d: 'Desvantagem em ataques; ataques contra ele têm vantagem.' },
  dominado: { n: 'Dominado', d: 'Ataca um aliado no próprio turno. Salvaguarda de SAB no fim do turno.' },
  zombado: { n: 'Zombado', d: 'Desvantagem no próximo ataque.' },
  iluminado: { n: 'Iluminado', d: 'Ataques contra ele têm vantagem.' },
  banido: { n: 'Banido', d: 'Fora do combate enquanto a magia durar.' },
  expulso: { n: 'Expulso', d: 'Foge do poder divino e não age até sofrer dano.' },
  queimando: { n: 'Queimando', d: 'Sofre 1d6 de fogo no início do turno.' },
  afogando: { n: 'Afogando', d: 'Contido; sofre 2d6 contundente no início do turno.' },
  faminto: { n: 'Faminto', d: 'Não recupera pontos de vida.' },
  envelhecido: { n: 'Envelhecido', d: '−2 em ataques e na CA.' },
  esquecido: { n: 'Esquecido', d: 'Não pode conjurar magias nem usar habilidades de classe.' },
  abencoado: { n: 'Abençoado', d: '+1d4 em ataques e salvaguardas.', bom: 1 },
  inspirado: { n: 'Inspirado', d: 'Soma o dado de inspiração quando falharia por pouco.', bom: 1 },
  esquivando: { n: 'Esquivando', d: 'Ataques contra você têm desvantagem; vantagem em salvaguardas de DES.', bom: 1 },
  descuidado: { n: 'Descuidado', d: 'Ataques contra você têm vantagem até seu próximo turno.' },
  escondido: { n: 'Escondido', d: 'Seu próximo ataque tem vantagem.', bom: 1 },
  invisivel: { n: 'Invisível', d: 'Ataques contra você têm desvantagem; seus ataques têm vantagem.', bom: 1 },
  furia: { n: 'Fúria', d: 'Dano extra com Força e resistência a dano físico.', bom: 1 },
  escudo: { n: 'Escudo Arcano', d: '+5 na CA até o próximo turno.', bom: 1 },
  escudo_fe: { n: 'Escudo da Fé', d: '+2 na CA.', bom: 1 },
  pele_arvore: { n: 'Pele de Árvore', d: 'CA mínima 16.', bom: 1 },
  pele_pedra: { n: 'Pele de Pedra', d: 'Resistência a dano cortante, perfurante e contundente.', bom: 1 },
  arma_sagrada: { n: 'Arma Sagrada', d: '+CAR nas jogadas de ataque com arma.', bom: 1 },
  arma_magica: { n: 'Arma Mágica', d: '+1 em ataque e dano com arma.', bom: 1 },
  bordao: { n: 'Bordão Místico', d: 'Bordão ou maça usa SAB e causa 1d8.', bom: 1 },
  trovao: { n: 'Destruição Trovejante', d: 'O próximo acerto corpo a corpo causa +2d6 trovejante e derruba.', bom: 1 },
  protecao_morte: { n: 'Proteção contra a Morte', d: 'Na próxima vez que cair a 0 PV, fica com 1 PV.', bom: 1 },
  marcado: { n: 'Marcado', d: 'Recebe dano extra de quem o marcou.' }
};

/* ---------- Raças ---------- */
SRD.racas = {
  humano: { n: 'Humano', bonus: { for: 1, des: 1, con: 1, int: 1, sab: 1, car: 1 }, desl: 9,
    tracos: [['Versátil', '+1 em todos os valores de atributo.']], desc: 'Curtos de vida e longos de ambição. Os humanos ergueram os quatro impérios de Vaelmor.' },
  anao: { n: 'Anão da Colina', bonus: { con: 2, sab: 1 }, desl: 7.5, visao: 1, res: ['ven'], pvNivel: 1,
    armas: ['machado_batalha', 'machadinha', 'martelo_guerra'],
    tracos: [['Visão no Escuro', 'Enxerga na penumbra a 18 m.'], ['Resiliência Anã', 'Vantagem em salvaguardas contra veneno e resistência a dano de veneno.'], ['Robustez Anã', '+1 PV máximo por nível.'], ['Treinamento Anão', 'Proficiência com machados e martelos de guerra.']],
    desc: 'Teimosos como as minas de Durnhal. Dizem que os anões cavaram os alicerces das quatro capitais, e que cobraram caro.' },
  elfo: { n: 'Alto Elfo', bonus: { des: 2, int: 1 }, desl: 9, visao: 1, pericias: ['percepcao'], vantCond: ['dominado'], truqueMago: 1,
    armas: ['espada_longa', 'espada_curta', 'arco_curto', 'arco_longo'],
    tracos: [['Visão no Escuro', 'Enxerga na penumbra a 18 m.'], ['Sentidos Aguçados', 'Proficiência em Percepção.'], ['Ancestralidade Feérica', 'Vantagem contra ser dominado; magia não o faz dormir.'], ['Transe', 'Medita 4 horas em vez de dormir.'], ['Truque', 'Conhece um truque de mago (usa Inteligência).']],
    desc: 'Lembram de coisas que ninguém mais lembra, como quem lembra de um sonho. Vivem séculos e choram devagar.' },
  halfling: { n: 'Halfling Pés-Leves', bonus: { des: 2, car: 1 }, desl: 7.5, sortudo: 1, vantCond: ['amedrontado'],
    tracos: [['Sortudo', 'Ao tirar 1 natural no d20, rola de novo.'], ['Bravura', 'Vantagem contra ser amedrontado.'], ['Agilidade Halfling', 'Passa pelo espaço de criaturas maiores.'], ['Furtividade Natural', 'Esconde-se atrás de criaturas maiores.']],
    desc: 'Pequenos, risonhos e difíceis de matar. Brumafunda está cheia deles.' },
  draconato: { n: 'Draconato', bonus: { for: 2, car: 1 }, desl: 9, sopro: 1,
    tracos: [['Ancestral Dracônico', 'Define o tipo do sopro e da resistência.'], ['Arma de Sopro', 'Ação: até 3 inimigos fazem salvaguarda (CD 8 + CON + proficiência) contra 2d6 (3d6 no 6º nível). Recarrega no descanso curto.'], ['Resistência a Dano', 'Resistência ao tipo do seu ancestral.']],
    desc: 'Filhos de dragões que ninguém vê há mil anos. Carregam brasas no peito.' },
  gnomo: { n: 'Gnomo das Rochas', bonus: { int: 2, con: 1 }, desl: 7.5, visao: 1, esperteza: 1,
    tracos: [['Visão no Escuro', 'Enxerga na penumbra a 18 m.'], ['Esperteza Gnômica', 'Vantagem em salvaguardas de INT, SAB e CAR contra magia.'], ['Conhecimento de Artífice', 'Entende de engenhocas e objetos mágicos.']],
    desc: 'Curiosos incuráveis. Os gnomos de Sahrim catalogam memórias como quem cataloga besouros.' },
  meioelfo: { n: 'Meio-Elfo', bonus: { car: 2 }, livres: 2, periciasLivres: 2, desl: 9, visao: 1, vantCond: ['dominado'],
    tracos: [['Visão no Escuro', 'Enxerga na penumbra a 18 m.'], ['Ancestralidade Feérica', 'Vantagem contra ser dominado.'], ['Versatilidade em Perícias', 'Proficiência em duas perícias à escolha.'], ['Versátil', '+1 em dois atributos à escolha.']],
    desc: 'Nunca inteiramente de um lugar, sempre bem-vindos em dois.' },
  meioorc: { n: 'Meio-Orc', bonus: { for: 2, con: 1 }, desl: 9, visao: 1, pericias: ['intimidacao'], implacavel: 1, selvagem: 1,
    tracos: [['Visão no Escuro', 'Enxerga na penumbra a 18 m.'], ['Ameaçador', 'Proficiência em Intimidação.'], ['Resistência Implacável', 'Ao cair a 0 PV, fica com 1 PV (1 vez por descanso longo).'], ['Ataques Selvagens', 'Um dado extra de dano em críticos corpo a corpo.']],
    desc: 'Os orcs de Vaelmor foram soldados de todos os impérios. Seus filhos herdaram as cicatrizes.' },
  tiefling: { n: 'Tiefling', bonus: { car: 2, int: 1 }, desl: 9, visao: 1, res: ['fogo'],
    tracos: [['Visão no Escuro', 'Enxerga na penumbra a 18 m.'], ['Resistência Infernal', 'Resistência a dano de fogo.'], ['Legado Infernal', 'Conhece o truque Taumaturgia.']],
    desc: 'Um antepassado fez um pacto. Os chifres são o recibo.' }
};

SRD.ancestrais = {
  vermelho: { n: 'Vermelho', t: 'fogo', sv: 'des' }, dourado: { n: 'Dourado', t: 'fogo', sv: 'des' },
  latao: { n: 'Latão', t: 'fogo', sv: 'des' }, azul: { n: 'Azul', t: 'raio', sv: 'des' },
  bronze: { n: 'Bronze', t: 'raio', sv: 'des' }, negro: { n: 'Negro', t: 'acido', sv: 'des' },
  cobre: { n: 'Cobre', t: 'acido', sv: 'des' }, branco: { n: 'Branco', t: 'frio', sv: 'con' },
  prata: { n: 'Prata', t: 'frio', sv: 'con' }, verde: { n: 'Verde', t: 'ven', sv: 'con' }
};

/* ---------- Classes ---------- */
const _ARMAS_LADINO = ['simples', 'besta_mao', 'espada_longa', 'rapieira', 'espada_curta'];
SRD.classes = {
  barbaro: { n: 'Bárbaro', dv: 12, prim: 'for', sv: ['for', 'con'], arm: ['leve', 'media', 'escudo'], armas: ['simples', 'marciais'],
    nPer: 2, per: ['adestrar', 'atletismo', 'intimidacao', 'natureza', 'percepcao', 'sobrevivencia'],
    kit: { arma: 'machado_grande', arma2: 'azagaia' }, bolsa: [['azagaia', 1]], ataqueExtra: 5, sub: 'Caminho do Furioso',
    desc: 'Fúria primal, couro grosso e um machado grande. Aguenta golpes que derrubariam um cavalo.',
    carac: { 1: [['Fúria', 'Ação bônus. +2 de dano com ataques de Força (+3 no 9º), vantagem em Força e resistência a dano cortante, perfurante e contundente. 2 usos (3 no 3º, 4 no 6º) por descanso longo.'], ['Defesa sem Armadura', 'Sem armadura, CA = 10 + DES + CON.']],
      2: [['Ataque Descuidado', 'Vantagem nos ataques de Força neste turno; ataques contra você têm vantagem até seu próximo turno.'], ['Sentido de Perigo', 'Vantagem em salvaguardas de Destreza.']],
      3: [['Frenesi', 'Em fúria, faz um ataque corpo a corpo extra como ação bônus.']], 4: [['Incremento no Valor de Atributo', '+2 em um atributo ou +1 em dois.']],
      5: [['Ataque Extra', 'Dois ataques por ação Atacar.'], ['Movimento Rápido', '+3 m de deslocamento.']], 6: [['Fúria Irracional', 'Em fúria, não pode ser amedrontado nem dominado.']],
      7: [['Instinto Selvagem', 'Vantagem na iniciativa.']], 8: [['Incremento no Valor de Atributo', '+2 em um atributo ou +1 em dois.']],
      9: [['Crítico Brutal', '+1 dado de dano em críticos corpo a corpo.']], 10: [['Presença Intimidante', 'Sua fúria assusta até os mortos.']] } },
  bardo: { n: 'Bardo', dv: 8, prim: 'car', sv: ['des', 'car'], arm: ['leve'], armas: _ARMAS_LADINO, nPer: 3, per: 'todas',
    kit: { arma: 'rapieira', armadura: 'couro' }, bolsa: [['adaga', 1]], conj: 'car', tipoConj: 'conhecidas', slots: 'completo', sub: 'Colégio do Conhecimento',
    desc: 'Canções que curam, palavras que ferem. O bardo lembra o que o mundo esqueceu.',
    carac: { 1: [['Conjuração', 'Magias de bardo com Carisma.'], ['Inspiração de Bardo', 'Ação bônus: um aliado recebe um dado (d6; d8 no 5º) que soma quando falharia por pouco. Usos = CAR por descanso longo.']],
      2: [['Pau pra Toda Obra', '+metade da proficiência em testes sem proficiência.'], ['Canção de Descanso', 'Aliados recuperam +1d6 PV no descanso curto.']],
      3: [['Colégio do Conhecimento', 'Proficiência em mais três perícias.'], ['Aptidão', 'Dobra a proficiência em duas perícias.']], 4: [['Incremento no Valor de Atributo', '+2 em um atributo ou +1 em dois.']],
      5: [['Fonte de Inspiração', 'Inspiração volta no descanso curto. O dado vira d8.']], 6: [['Contraencanto', 'Aliados têm vantagem contra ser amedrontados ou dominados.']],
      7: [['Magias de 4º círculo', 'Novos espaços de magia.']], 8: [['Incremento no Valor de Atributo', '+2 em um atributo ou +1 em dois.']],
      9: [['Canção de Descanso (d8)', 'A cura do descanso curto melhora.']], 10: [['Aptidão', 'Mais duas perícias com proficiência dobrada.'], ['Inspiração (d10)', 'O dado vira d10.']] } },
  clerigo: { n: 'Clérigo', dv: 8, prim: 'sab', sv: ['sab', 'car'], arm: ['leve', 'media', 'pesada', 'escudo'], armas: ['simples'],
    nPer: 2, per: ['historia', 'intuicao', 'medicina', 'persuasao', 'religiao'],
    kit: { arma: 'maca', armadura: 'cota_escamas', escudo: 'escudo' }, conj: 'sab', tipoConj: 'preparadas', slots: 'completo', sub: 'Domínio da Vida',
    dominio: { 1: ['bencao', 'curar_ferimentos'], 3: ['restauracao_menor', 'arma_espiritual'], 5: ['revivificar', 'cura_massa_palavra'], 7: ['protecao_morte'], 9: ['cura_massa'] },
    desc: 'Servo de uma fé antiga. Em Vaelmor, curar é um ato de rebeldia: aqui, nem a morte funciona direito.',
    carac: { 1: [['Conjuração', 'Magias de clérigo com Sabedoria (preparadas = SAB + nível).'], ['Discípulo da Vida', 'Magias de cura restauram +2 + o círculo da magia.'], ['Magias de Domínio', 'Sempre preparadas, não contam no limite.']],
      2: [['Canalizar Divindade', '1 uso por descanso curto (2 no 6º): Expulsar Mortos-Vivos ou Preservar Vida (cura 5 × nível dividida entre aliados).']],
      4: [['Incremento no Valor de Atributo', '+2 em um atributo ou +1 em dois.']], 5: [['Destruir Mortos-Vivos', 'Expulsar destrói mortos-vivos de ND 1/2 ou menor.']],
      6: [['Curandeiro Abençoado', 'Ao curar outra pessoa, você recupera 2 + o círculo da magia.']], 8: [['Incremento no Valor de Atributo', '+2 em um atributo ou +1 em dois.'], ['Golpe Divino', '+1d8 radiante uma vez por turno com arma.'], ['Destruir Mortos-Vivos (ND 1)', 'Destrói mortos-vivos mais fortes.']],
      10: [['Intervenção Divina', 'Uma vez por descanso longo: chance igual ao nível (em d100) de curar todo o grupo.']] } },
  druida: { n: 'Druida', dv: 8, prim: 'sab', sv: ['int', 'sab'], arm: ['leve', 'media', 'escudo'], armas: ['bordao', 'adaga', 'azagaia', 'maca', 'cimitarra', 'lanca'],
    nPer: 2, per: ['arcanismo', 'adestrar', 'intuicao', 'medicina', 'natureza', 'percepcao', 'religiao', 'sobrevivencia'],
    kit: { arma: 'cimitarra', armadura: 'couro', escudo: 'escudo' }, conj: 'sab', tipoConj: 'preparadas', slots: 'completo', sub: 'Círculo da Terra',
    desc: 'Guardião do ciclo. Sabe que tudo que vive deve apodrecer para que algo brote.',
    carac: { 1: [['Conjuração', 'Magias de druida com Sabedoria (preparadas = SAB + nível).'], ['Druídico', 'A língua secreta dos druidas.']],
      2: [['Forma Selvagem', 'Ação: vira uma fera com PV próprios (lobo; urso negro no 4º; urso pardo no 8º). 2 usos por descanso curto.'], ['Recuperação Natural', 'Uma vez por descanso longo, no descanso curto, recupera espaços de magia (total = metade do nível).']],
      4: [['Incremento no Valor de Atributo', '+2 em um atributo ou +1 em dois.']], 6: [['Passo da Terra', 'Terreno difícil não o atrasa.']],
      8: [['Incremento no Valor de Atributo', '+2 em um atributo ou +1 em dois.']], 10: [['Proteção Natural', 'Imune a veneno e doença.']] } },
  guerreiro: { n: 'Guerreiro', dv: 10, prim: 'for', sv: ['for', 'con'], arm: ['leve', 'media', 'pesada', 'escudo'], armas: ['simples', 'marciais'],
    nPer: 2, per: ['acrobacia', 'adestrar', 'atletismo', 'historia', 'intuicao', 'intimidacao', 'percepcao', 'sobrevivencia'],
    kit: { arma: 'espada_longa', arma2: 'besta_leve', armadura: 'cota_malha', escudo: 'escudo' }, ataqueExtra: 5, estilo: 1, sub: 'Campeão',
    desc: 'Disciplina, aço e teimosia. Ninguém fica de pé por mais tempo.',
    carac: { 1: [['Estilo de Luta', 'Uma técnica de combate à escolha.'], ['Retomar o Fôlego', 'Ação bônus: recupera 1d10 + nível PV (1 por descanso curto).']],
      2: [['Surto de Ação', 'Uma ação adicional no turno (1 por descanso curto).']], 3: [['Crítico Aprimorado', 'Crítico com 19 ou 20.']],
      4: [['Incremento no Valor de Atributo', '+2 em um atributo ou +1 em dois.']], 5: [['Ataque Extra', 'Dois ataques por ação Atacar.']],
      6: [['Incremento no Valor de Atributo', '+2 em um atributo ou +1 em dois.']], 7: [['Atleta Notável', '+metade da proficiência em testes de FOR, DES e CON sem proficiência.']],
      8: [['Incremento no Valor de Atributo', '+2 em um atributo ou +1 em dois.']], 9: [['Indomável', 'Rerrola uma salvaguarda falha (1 por descanso longo).']], 10: [['Estilo de Luta Adicional', 'Ganha um segundo estilo.']] } },
  monge: { n: 'Monge', dv: 8, prim: 'des', sv: ['for', 'des'], arm: [], armas: ['simples', 'espada_curta'],
    nPer: 2, per: ['acrobacia', 'atletismo', 'historia', 'intuicao', 'religiao', 'furtividade'],
    kit: { arma: 'espada_curta' }, ataqueExtra: 5, sub: 'Caminho da Mão Aberta',
    desc: 'Corpo como arma, respiração como escudo. Os mosteiros de Sahrim treinam para lutar contra o esquecimento.',
    carac: { 1: [['Defesa sem Armadura', 'Sem armadura e sem escudo, CA = 10 + DES + SAB.'], ['Artes Marciais', 'Golpes desarmados e armas de monge usam DES; dano 1d4 (1d6 no 5º); um golpe desarmado como ação bônus após atacar.']],
      2: [['Ki', 'Pontos = nível, voltam no descanso curto. Rajada de Golpes (1 ki: dois golpes bônus) e Defesa Paciente (1 ki: Esquivar como bônus).'], ['Movimento sem Armadura', '+3 m de deslocamento.']],
      3: [['Técnica da Mão Aberta', 'Golpes da Rajada podem derrubar o alvo (salvaguarda de DES).']], 4: [['Incremento no Valor de Atributo', '+2 em um atributo ou +1 em dois.'], ['Queda Lenta', 'Reduz dano de queda.']],
      5: [['Ataque Extra', 'Dois ataques por ação Atacar.'], ['Golpe Atordoante', '1 ki ao acertar: o alvo faz salvaguarda de CON ou fica atordoado.']],
      6: [['Golpes de Ki', 'Golpes desarmados contam como mágicos.'], ['Integridade Corporal', 'Ação: recupera 3 × nível PV (1 por descanso longo).']],
      7: [['Evasão', 'Em salvaguardas de DES para metade do dano: sucesso = 0, falha = metade.'], ['Mente Tranquila', 'Ação: encerra amedrontado ou dominado em si.']],
      8: [['Incremento no Valor de Atributo', '+2 em um atributo ou +1 em dois.']], 9: [['Movimento Aprimorado', 'Corre por paredes e água.']], 10: [['Pureza Corporal', 'Imune a veneno e doença.']] } },
  paladino: { n: 'Paladino', dv: 10, prim: 'for', sv: ['sab', 'car'], arm: ['leve', 'media', 'pesada', 'escudo'], armas: ['simples', 'marciais'],
    nPer: 2, per: ['atletismo', 'intuicao', 'intimidacao', 'medicina', 'persuasao', 'religiao'],
    kit: { arma: 'espada_longa', armadura: 'cota_malha', escudo: 'escudo' }, bolsa: [['azagaia', 2]], ataqueExtra: 5, estilo: 2, conj: 'car', tipoConj: 'preparadas', slots: 'meio', sub: 'Juramento de Devoção',
    desc: 'Um juramento vivo. A luz que carrega queima o que não deveria andar.',
    carac: { 1: [['Sentido Divino', 'Percebe mortos-vivos, ínferos e celestiais por perto.'], ['Cura pelas Mãos', 'Reserva de 5 × nível PV por descanso longo. Ação: cura um aliado ou gasta 5 para remover veneno.']],
      2: [['Estilo de Luta', 'Uma técnica de combate à escolha.'], ['Conjuração', 'Magias de paladino com Carisma (preparadas = CAR + metade do nível).'], ['Destruição Divina', 'Ao acertar corpo a corpo, gasta um espaço: +2d8 radiante (+1d8 por círculo acima do 1º, +1d8 contra mortos-vivos).']],
      3: [['Saúde Divina', 'Imune a doenças.'], ['Arma Sagrada', 'Canalizar Divindade: +CAR nos ataques com arma por 1 minuto.']], 4: [['Incremento no Valor de Atributo', '+2 em um atributo ou +1 em dois.']],
      5: [['Ataque Extra', 'Dois ataques por ação Atacar.']], 6: [['Aura de Proteção', 'Você e aliados somam seu CAR (mínimo 1) nas salvaguardas.']],
      7: [['Aura de Devoção', 'Você e aliados não podem ser dominados.']], 8: [['Incremento no Valor de Atributo', '+2 em um atributo ou +1 em dois.']], 10: [['Aura de Coragem', 'Você e aliados não podem ser amedrontados.']] } },
  patrulheiro: { n: 'Patrulheiro', dv: 10, prim: 'des', sv: ['for', 'des'], arm: ['leve', 'media', 'escudo'], armas: ['simples', 'marciais'],
    nPer: 3, per: ['adestrar', 'atletismo', 'intuicao', 'investigacao', 'natureza', 'percepcao', 'furtividade', 'sobrevivencia'],
    kit: { arma: 'espada_curta', arma2: 'arco_longo', armadura: 'cota_escamas' }, ataqueExtra: 5, estilo: 2, conj: 'sab', tipoConj: 'conhecidas', slots: 'meio', sub: 'Caçador', inimigoFav: 1,
    desc: 'Rastreador das fronteiras. Conhece cada trilha e cada coisa que não deveria estar nelas.',
    carac: { 1: [['Inimigo Favorito', 'Vantagem em Sobrevivência e em testes de conhecimento sobre um tipo de criatura.'], ['Explorador Natural', 'Não se perde em terreno selvagem.']],
      2: [['Estilo de Luta', 'Uma técnica de combate à escolha.'], ['Conjuração', 'Magias de patrulheiro com Sabedoria.']],
      3: [['Matador de Colossos', '+1d8 uma vez por turno contra alvo já ferido.'], ['Consciência Primitiva', 'Sente aberrações e mortos-vivos.']],
      4: [['Incremento no Valor de Atributo', '+2 em um atributo ou +1 em dois.']], 5: [['Ataque Extra', 'Dois ataques por ação Atacar.']],
      7: [['Vontade de Aço', 'Vantagem contra ser amedrontado.']], 8: [['Incremento no Valor de Atributo', '+2 em um atributo ou +1 em dois.'], ['Pés Ligeiros', 'Terreno difícil não o atrasa.']], 10: [['Camuflagem Natural', 'Some na paisagem.']] } },
  ladino: { n: 'Ladino', dv: 8, prim: 'des', sv: ['des', 'int'], arm: ['leve'], armas: _ARMAS_LADINO,
    nPer: 4, per: ['acrobacia', 'atletismo', 'atuacao', 'enganacao', 'furtividade', 'intimidacao', 'intuicao', 'investigacao', 'percepcao', 'persuasao', 'prestidigitacao'],
    kit: { arma: 'rapieira', arma2: 'arco_curto', armadura: 'couro' }, bolsa: [['adaga', 1]], sub: 'Ladrão',
    desc: 'Golpe certo, no lugar certo. O ladino vive das sombras que o Esquecimento ainda não comeu.',
    carac: { 1: [['Aptidão', 'Dobra a proficiência em duas perícias.'], ['Ataque Furtivo', '+1d6 por 2 níveis, uma vez por turno, com vantagem ou com um aliado consciente lutando (arma de acuidade ou à distância).'], ['Gíria de Ladrão', 'Códigos secretos.']],
      2: [['Ação Ardilosa', 'Ação bônus: Esconder-se (próximo ataque com vantagem).']], 3: [['Mãos Rápidas', 'Usa poções como ação bônus.']],
      4: [['Incremento no Valor de Atributo', '+2 em um atributo ou +1 em dois.']], 5: [['Esquiva Sobrenatural', 'Reduz à metade o dano de um ataque por rodada.']],
      6: [['Aptidão', 'Mais duas perícias com proficiência dobrada.']], 7: [['Evasão', 'Em salvaguardas de DES para metade do dano: sucesso = 0, falha = metade.']],
      8: [['Incremento no Valor de Atributo', '+2 em um atributo ou +1 em dois.']], 9: [['Furtividade Suprema', 'Vantagem em Furtividade.']], 10: [['Incremento no Valor de Atributo', '+2 em um atributo ou +1 em dois.']] } },
  feiticeiro: { n: 'Feiticeiro', dv: 6, prim: 'car', sv: ['con', 'car'], arm: [], armas: ['adaga', 'dardo', 'funda', 'bordao', 'besta_leve'],
    nPer: 2, per: ['arcanismo', 'enganacao', 'intuicao', 'intimidacao', 'persuasao', 'religiao'],
    kit: { arma: 'adaga', arma2: 'besta_leve' }, conj: 'car', tipoConj: 'conhecidas', slots: 'completo', sub: 'Linhagem Dracônica', ancestral: 1,
    desc: 'A magia está no sangue, não nos livros. E sangue de dragão não esfria.',
    carac: { 1: [['Conjuração', 'Magias de feiticeiro com Carisma.'], ['Resiliência Dracônica', '+1 PV por nível; sem armadura, CA = 13 + DES.']],
      2: [['Fonte de Magia', 'Pontos de feitiçaria = nível (voltam no descanso longo). Ação bônus: converte pontos em espaços (2→1º, 3→2º, 5→3º, 6→4º, 7→5º).']],
      3: [['Metamagia', 'Magia Acelerada (2 pontos: conjura como ação bônus) e Magia Potencializada (1 ponto: rerrola os dados baixos).']],
      4: [['Incremento no Valor de Atributo', '+2 em um atributo ou +1 em dois.']], 6: [['Afinidade Elemental', '+CAR no dano de magias do tipo do seu ancestral.']],
      8: [['Incremento no Valor de Atributo', '+2 em um atributo ou +1 em dois.']], 10: [['Metamagia Adicional', 'Suas magias ficam mais difíceis de resistir (+1 na CD).']] } },
  bruxo: { n: 'Bruxo', dv: 8, prim: 'car', sv: ['sab', 'car'], arm: ['leve'], armas: ['simples'],
    nPer: 2, per: ['arcanismo', 'enganacao', 'historia', 'intimidacao', 'investigacao', 'natureza', 'religiao'],
    kit: { arma: 'adaga', arma2: 'besta_leve', armadura: 'couro' }, conj: 'car', tipoConj: 'conhecidas', slots: 'pacto', sub: 'O Corruptor',
    desc: 'Alguém do outro lado respondeu ao seu chamado. O preço ainda não foi cobrado.',
    carac: { 1: [['Magia de Pacto', 'Magias com Carisma; poucos espaços, sempre do maior círculo, que voltam no descanso curto.'], ['Bênção do Obscuro', 'Ao reduzir um inimigo a 0 PV, ganha PV temporários = CAR + nível.']],
      2: [['Invocações Místicas', 'Explosão Agonizante (+CAR no dano da Rajada Mística) e Armadura das Sombras (CA 13 + DES sem armadura).']],
      3: [['Dádiva do Pacto', 'Lâmina (arma de pacto mágica) ou Tomo (três truques extras).']], 4: [['Incremento no Valor de Atributo', '+2 em um atributo ou +1 em dois.']],
      5: [['Lâmina Sedenta', 'Com o Pacto da Lâmina, ataca duas vezes.']], 6: [['Sorte do Próprio Obscuro', 'Ao falhar uma salvaguarda, soma 1d10 (1 por descanso curto).']],
      8: [['Incremento no Valor de Atributo', '+2 em um atributo ou +1 em dois.']], 10: [['Resistência Ínfera', 'Resistência a dano necrótico.']] } },
  mago: { n: 'Mago', dv: 6, prim: 'int', sv: ['int', 'sab'], arm: [], armas: ['adaga', 'dardo', 'funda', 'bordao', 'besta_leve'],
    nPer: 2, per: ['arcanismo', 'historia', 'intuicao', 'investigacao', 'medicina', 'religiao'],
    kit: { arma: 'bordao' }, bolsa: [['adaga', 1]], conj: 'int', tipoConj: 'preparadas', slots: 'completo', sub: 'Escola de Evocação',
    desc: 'Estudioso de leis antigas, as que estão nos livros e as que não estão. Tem medo de parte do que leu.',
    carac: { 1: [['Conjuração', 'Magias de mago com Inteligência (preparadas = INT + nível).'], ['Recuperação Arcana', 'Uma vez por descanso longo, no descanso curto, recupera espaços (total = metade do nível).']],
      2: [['Esculpir Magias', 'Suas áreas de efeito não atingem aliados.']], 4: [['Incremento no Valor de Atributo', '+2 em um atributo ou +1 em dois.']],
      6: [['Truque Potente', 'Truques de salvaguarda causam metade do dano em sucesso.']], 8: [['Incremento no Valor de Atributo', '+2 em um atributo ou +1 em dois.']],
      10: [['Evocação Potencializada', '+INT no dano de magias de evocação.']] } }
};

SRD.asi = { padrao: [4, 8], guerreiro: [4, 6, 8], ladino: [4, 8, 10] };

SRD.estilos = {
  defesa: { n: 'Defesa', d: '+1 na CA usando armadura.' },
  duelo: { n: 'Duelo', d: '+2 de dano com arma de uma mão (escudo permitido).' },
  arquearia: { n: 'Arquearia', d: '+2 nas jogadas de ataque à distância.' },
  armas_grandes: { n: 'Armas Grandes', d: 'Rerrola 1 e 2 nos dados de dano de armas de duas mãos ou versáteis empunhadas com as duas mãos.' }
};
SRD.estilosClasse = { guerreiro: ['defesa', 'duelo', 'arquearia', 'armas_grandes'], paladino: ['defesa', 'duelo', 'armas_grandes'], patrulheiro: ['defesa', 'duelo', 'arquearia'] };

SRD.inimigosFav = { 'morto-vivo': 'Mortos-vivos', fera: 'Feras', humanoide: 'Humanoides', monstruosidade: 'Monstruosidades', planta: 'Plantas e fadas', elemental: 'Elementais' };

/* ---------- Antecedentes (estrutura do SRD; o Acólito é do SRD, os demais são deste mundo) ---------- */
SRD.antecedentes = {
  acolito: { n: 'Acólito', per: ['intuicao', 'religiao'], ouro: 15, car: ['Abrigo dos Fiéis', 'Templos da Morte Una o acolhem e cuidam do grupo.'] },
  coveiro: { n: 'Coveiro de Brumafunda', per: ['medicina', 'religiao'], ouro: 10, car: ['Conversa com Lápides', 'Você reconhece um Inquieto antes que ele se levante.'] },
  soldado: { n: 'Soldado de Durnhal', per: ['atletismo', 'intimidacao'], ouro: 10, car: ['Patente', 'Soldados de Durnhal respeitam sua insígnia.'] },
  erudito: { n: 'Erudito dos Espelhos', per: ['arcanismo', 'historia'], ouro: 10, car: ['Pesquisador', 'Você sabe em que biblioteca procurar.'] },
  contrabandista: { n: 'Contrabandista', per: ['enganacao', 'furtividade'], ouro: 15, car: ['Contato Criminoso', 'Alguém em cada porto lhe deve um favor.'] },
  nobre: { n: 'Herdeiro Nobre', per: ['historia', 'persuasao'], ouro: 25, car: ['Posição Privilegiada', 'Portas de castelos se abrem ao seu sobrenome.'] },
  andarilho: { n: 'Andarilho dos Ermos', per: ['atletismo', 'sobrevivencia'], ouro: 10, car: ['Andarilho', 'Você sempre encontra comida e caminho.'] },
  artista: { n: 'Artista de Estrada', per: ['acrobacia', 'atuacao'], ouro: 15, car: ['Clamor do Povo', 'Tavernas trocam cama por espetáculo.'] },
  marujo: { n: 'Marujo das Marés', per: ['atletismo', 'percepcao'], ouro: 10, car: ['Passagem de Navio', 'Capitães das Marés Cinzentas o levam a bordo.'] },
  orfao: { n: 'Órfão das Ruas', per: ['prestidigitacao', 'furtividade'], ouro: 10, car: ['Segredos da Cidade', 'Você conhece os becos de qualquer cidade.'] }
};

SRD.alinhamentos = ['Leal e Bom', 'Neutro e Bom', 'Caótico e Bom', 'Leal e Neutro', 'Neutro', 'Caótico e Neutro', 'Leal e Mau', 'Neutro e Mau', 'Caótico e Mau'];

SRD.lore = {
  tracos: ['Falo pouco, mas lembro de tudo.', 'Rio alto nos momentos errados.', 'Coleciono pequenos objetos de cada lugar por onde passo.', 'Não confio em quem não come junto comigo.', 'Conto histórias exageradas sobre meus feitos.', 'Fico calmo quando todos entram em pânico.', 'Rezo antes de cada luta, mesmo duvidando dos deuses.', 'Trato desconhecidos com gentileza teimosa.', 'Dou nome a cada arma que carrego.', 'Durmo de botas, sempre pronto para fugir.', 'Faço perguntas demais.', 'Mantenho um diário que ninguém pode ler.'],
  ideais: ['Misericórdia. Todo ser merece uma segunda chance.', 'Ordem. Sem leis, o mundo se desfaz.', 'Liberdade. Correntes, mesmo de juramento, devem ser quebradas.', 'Memória. Quem esquece os mortos os mata outra vez.', 'Renovação. O que é velho deve dar lugar ao novo.', 'Lealdade. Não abandono quem caminha comigo.', 'Verdade. Uma mentira gentil ainda é mentira.', 'Poder. Só os fortes decidem o destino do mundo.', 'Equilíbrio. Vida e morte são duas metades da mesma coisa.', 'Esperança. Mesmo no fim, algo continua.'],
  vinculos: ['Carrego as cinzas de alguém que prometi enterrar direito.', 'Devo minha vida a uma desconhecida que nunca mais vi.', 'Minha vila foi apagada dos mapas; eu sou a última lembrança dela.', 'Protejo um irmão mais novo que não sabe o perigo que corre.', 'Jurei encontrar quem traiu minha família.', 'Meu velho mestre morreu sem morrer, e ainda me espera.', 'Guardo uma carta que não tenho coragem de abrir.', 'Quero que meu nome seja lembrado depois que eu partir.', 'Amo alguém do outro lado da guerra.', 'Este grupo é a única família que me restou.'],
  defeitos: ['Não consigo recusar um desafio.', 'Minto quando estou com medo.', 'Guardo rancor por anos.', 'Bebo para esquecer o que vi.', 'Confio rápido demais.', 'Acho que estou sempre certo.', 'Fujo quando alguém precisa que eu fique.', 'Cobiço tudo o que brilha.', 'Desprezo quem reza.', 'Tenho mais medo de ser esquecido do que de morrer.']
};

/* ---------- Equipamento ---------- */
SRD.itens = {
  adaga: { n: 'Adaga', k: 'arma', cat: 'simples', d: '1d4', t: 'perf', p: ['acuidade', 'leve', 'arremesso'], $: 2 },
  bordao: { n: 'Bordão', k: 'arma', cat: 'simples', d: '1d6', dv: '1d8', t: 'cont', p: ['versatil'], $: 0.2 },
  maca: { n: 'Maça', k: 'arma', cat: 'simples', d: '1d6', t: 'cont', p: [], $: 5 },
  lanca: { n: 'Lança', k: 'arma', cat: 'simples', d: '1d6', dv: '1d8', t: 'perf', p: ['arremesso', 'versatil'], $: 1 },
  azagaia: { n: 'Azagaia', k: 'arma', cat: 'simples', d: '1d6', t: 'perf', p: ['arremesso'], $: 0.5 },
  machadinha: { n: 'Machadinha', k: 'arma', cat: 'simples', d: '1d6', t: 'cort', p: ['leve', 'arremesso'], $: 5 },
  dardo: { n: 'Dardos', k: 'arma', cat: 'simples', d: '1d4', t: 'perf', p: ['acuidade', 'distancia'], $: 0.05 },
  funda: { n: 'Funda', k: 'arma', cat: 'simples', d: '1d4', t: 'cont', p: ['distancia'], $: 0.1 },
  besta_leve: { n: 'Besta Leve', k: 'arma', cat: 'simples', d: '1d8', t: 'perf', p: ['distancia', 'duas_maos'], $: 25 },
  arco_curto: { n: 'Arco Curto', k: 'arma', cat: 'simples', d: '1d6', t: 'perf', p: ['distancia', 'duas_maos'], $: 25 },
  cimitarra: { n: 'Cimitarra', k: 'arma', cat: 'marciais', d: '1d6', t: 'cort', p: ['acuidade', 'leve'], $: 25 },
  espada_curta: { n: 'Espada Curta', k: 'arma', cat: 'marciais', d: '1d6', t: 'perf', p: ['acuidade', 'leve'], $: 10 },
  espada_longa: { n: 'Espada Longa', k: 'arma', cat: 'marciais', d: '1d8', dv: '1d10', t: 'cort', p: ['versatil'], $: 15 },
  rapieira: { n: 'Rapieira', k: 'arma', cat: 'marciais', d: '1d8', t: 'perf', p: ['acuidade'], $: 25 },
  machado_batalha: { n: 'Machado de Batalha', k: 'arma', cat: 'marciais', d: '1d8', dv: '1d10', t: 'cort', p: ['versatil'], $: 10 },
  martelo_guerra: { n: 'Martelo de Guerra', k: 'arma', cat: 'marciais', d: '1d8', dv: '1d10', t: 'cont', p: ['versatil'], $: 15 },
  mangual: { n: 'Mangual', k: 'arma', cat: 'marciais', d: '1d8', t: 'cont', p: [], $: 10 },
  tridente: { n: 'Tridente', k: 'arma', cat: 'marciais', d: '1d6', dv: '1d8', t: 'perf', p: ['arremesso', 'versatil'], $: 5 },
  machado_grande: { n: 'Machado Grande', k: 'arma', cat: 'marciais', d: '1d12', t: 'cort', p: ['pesada', 'duas_maos'], $: 30 },
  espada_grande: { n: 'Espada Grande', k: 'arma', cat: 'marciais', d: '2d6', t: 'cort', p: ['pesada', 'duas_maos'], $: 50 },
  alabarda: { n: 'Alabarda', k: 'arma', cat: 'marciais', d: '1d10', t: 'cort', p: ['pesada', 'duas_maos'], $: 20 },
  arco_longo: { n: 'Arco Longo', k: 'arma', cat: 'marciais', d: '1d8', t: 'perf', p: ['distancia', 'duas_maos', 'pesada'], $: 50 },
  besta_mao: { n: 'Besta de Mão', k: 'arma', cat: 'marciais', d: '1d6', t: 'perf', p: ['distancia', 'leve'], $: 75 },

  couro: { n: 'Armadura de Couro', k: 'armadura', tipo: 'leve', ca: 11, $: 10 },
  couro_batido: { n: 'Couro Batido', k: 'armadura', tipo: 'leve', ca: 12, $: 45 },
  gibao_peles: { n: 'Gibão de Peles', k: 'armadura', tipo: 'media', ca: 12, $: 10 },
  camisao_malha: { n: 'Camisão de Malha', k: 'armadura', tipo: 'media', ca: 13, $: 50 },
  cota_escamas: { n: 'Cota de Escamas', k: 'armadura', tipo: 'media', ca: 14, furt: 1, $: 50 },
  meia_armadura: { n: 'Meia-Armadura', k: 'armadura', tipo: 'media', ca: 15, furt: 1, $: 750 },
  cota_malha: { n: 'Cota de Malha', k: 'armadura', tipo: 'pesada', ca: 16, forMin: 13, furt: 1, $: 75 },
  cota_talas: { n: 'Cota de Talas', k: 'armadura', tipo: 'pesada', ca: 17, forMin: 15, furt: 1, $: 200 },
  placas: { n: 'Armadura de Placas', k: 'armadura', tipo: 'pesada', ca: 18, forMin: 15, furt: 1, $: 1500 },
  escudo: { n: 'Escudo', k: 'escudo', ca: 2, $: 10 },

  racao: { n: 'Ração de viagem', k: 'comida', $: 0.5, desc: 'Comida para um dia: carne salgada, biscoito duro, um punhado de frutas secas e água no odre. Sem comer, a fome vira exaustão.' },
  pocao: { n: 'Poção de Cura', k: 'consumivel', cura: '2d4+2', $: 50, desc: 'Recupera 2d4 + 2 PV.' },
  pocao_maior: { n: 'Poção de Cura Maior', k: 'consumivel', cura: '4d4+4', $: 150, desc: 'Recupera 4d4 + 4 PV.' },
  pocao_superior: { n: 'Poção de Cura Superior', k: 'consumivel', cura: '8d4+8', $: 450, desc: 'Recupera 8d4 + 8 PV.' },
  antidoto: { n: 'Antídoto', k: 'consumivel', remove: ['envenenado'], $: 50, desc: 'Encerra a condição envenenado.' },
  agua_benta: { n: 'Água Benta', k: 'consumivel', arremesso: { d: '2d6', t: 'rad', vs: 'morto-vivo' }, $: 25, desc: 'Arremessada: 2d6 radiante em um morto-vivo.' },
  fogo_alquimico: { n: 'Fogo Alquímico', k: 'consumivel', arremesso: { d: '1d4', t: 'fogo', cond: 'queimando' }, $: 50, desc: 'Arremessado: 1d4 de fogo e deixa o alvo queimando.' },
  diamante: { n: 'Diamante (300 po)', k: 'componente', $: 300, desc: 'Componente material de Revivificar.' },

  /* Itens mágicos e de história */
  espada_juramento: { n: 'Lâmina do Juramento', k: 'arma', base: 'espada_longa', bonus: 1, magico: 1, $: 500, desc: 'Espada longa +1 forjada em Ferrumgard. Esquenta perto de mentiras.' },
  machado_degelo: { n: 'Machado do Degelo', k: 'arma', base: 'machado_grande', bonus: 1, x: { d: '1d6', t: 'frio' }, magico: 1, $: 800, desc: 'Machado grande +1; +1d6 de frio.' },
  escudo_ferro: { n: 'Escudo de Ferrumgard', k: 'escudo', ca: 3, magico: 1, $: 500, desc: 'Escudo +1.' },
  manto_degelo: { n: 'Manto do Degelo', k: 'acessorio', res: ['frio'], magico: 1, $: 400, desc: 'Resistência a dano de frio.' },
  anel_protecao: { n: 'Anel de Proteção', k: 'acessorio', ca: 1, sv: 1, magico: 1, $: 1000, desc: '+1 na CA e nas salvaguardas.' },
  manto_elfico: { n: 'Manto de Aelvarin', k: 'acessorio', vantPer: ['furtividade'], magico: 1, $: 400, desc: 'Vantagem em Furtividade.' },
  arco_seiva: { n: 'Arco da Seiva', k: 'arma', base: 'arco_longo', bonus: 1, magico: 1, $: 600, desc: 'Arco longo +1 de madeira viva.' },
  cajado_raizes: { n: 'Cajado das Raízes', k: 'arma', base: 'bordao', bonus: 1, magico: 1, cdMagia: 1, $: 700, desc: 'Bordão +1; +1 na CD das suas magias.' },
  cinto_banquete: { n: 'Cinto do Banquete', k: 'acessorio', at: { con: 2 }, magico: 1, $: 900, desc: '+2 em Constituição (máximo 20).' },
  cimitarra_brasa: { n: 'Cimitarra de Brasa', k: 'arma', base: 'cimitarra', bonus: 1, x: { d: '1d6', t: 'fogo' }, magico: 1, $: 900, desc: 'Cimitarra +1; +1d6 de fogo.' },
  espelho_bolso: { n: 'Espelho de Bolso', k: 'acessorio', vantPer: ['intuicao', 'investigacao'], atk: 0, magico: 1, $: 500, desc: 'Vantagem em Intuição e Investigação.' },
  amuleto_ecos: { n: 'Amuleto dos Ecos', k: 'acessorio', cdMagia: 1, atkMagia: 1, magico: 1, $: 1200, desc: '+1 na CD e no ataque de magia.' },
  tridente_mares: { n: 'Tridente das Marés', k: 'arma', base: 'tridente', bonus: 2, magico: 1, $: 1500, desc: 'Tridente +2.' },
  rapieira_coral: { n: 'Rapieira de Coral Negro', k: 'arma', base: 'rapieira', bonus: 1, x: { d: '1d6', t: 'necro' }, magico: 1, $: 1000, desc: 'Rapieira +1; +1d6 necrótico.' },
  placas_afogadas: { n: 'Placas do Cavaleiro Afogado', k: 'armadura', tipo: 'pesada', ca: 19, forMin: 15, furt: 1, magico: 1, $: 3000, desc: 'Armadura de placas +1.' },
  lanterna_almas: { n: 'Lanterna de Almas', k: 'acessorio', xVs: { tipo: 'morto-vivo', d: '1d6', t: 'rad' }, magico: 1, $: 800, desc: 'Seus ataques com arma causam +1d6 radiante em mortos-vivos.' },
  adaga_corte: { n: 'Adaga do Primeiro Corte', k: 'arma', base: 'adaga', bonus: 2, x: { d: '1d8', t: 'necro' }, magico: 1, chave: 1, $: 0, desc: 'Adaga +2; +1d8 necrótico. A lâmina é fria de um jeito que nenhum ferro é. Dizem que já cortou algo que não podia ser cortado.' },
  perola_lira: { n: 'Pérola de Lira', k: 'chave', $: 0, desc: 'Guarda a última frase de uma menina afogada.' },
  badalo: { n: 'Badalo de Ferro-Morto', k: 'chave', $: 0, desc: 'Peça roubada de uma réplica do Último Sino.' }
};

/* ---------- Magias ---------- */
SRD.magias = {
  /* Truques */
  rajada_fogo: { n: 'Rajada de Fogo', nv: 0, cls: ['feiticeiro', 'mago'], tipo: 'ataque', d: [1, 10], t: 'fogo', trq: 1, ev: 1, desc: 'Ataque mágico à distância: 1d10 de fogo (2d10 no 5º nível).' },
  raio_gelo: { n: 'Raio de Gelo', nv: 0, cls: ['feiticeiro', 'mago'], tipo: 'ataque', d: [1, 8], t: 'frio', trq: 1, ev: 1, desc: 'Ataque mágico à distância: 1d8 de frio.' },
  choque: { n: 'Toque Chocante', nv: 0, cls: ['feiticeiro', 'mago'], tipo: 'ataque', d: [1, 8], t: 'raio', trq: 1, corpo: 1, ev: 1, desc: 'Ataque corpo a corpo: 1d8 elétrico, com vantagem contra quem usa armadura de metal.' },
  toque_arrepiante: { n: 'Toque Arrepiante', nv: 0, cls: ['bruxo', 'feiticeiro', 'mago'], tipo: 'ataque', d: [1, 8], t: 'necro', trq: 1, cond: ['faminto', 1], desc: '1d8 necrótico; o alvo não recupera PV até seu próximo turno.' },
  espirro_acido: { n: 'Espirro Ácido', nv: 0, cls: ['feiticeiro', 'mago'], tipo: 'save', sv: 'des', d: [1, 6], t: 'acido', alvos: 2, trq: 1, desc: 'Até 2 alvos: salvaguarda de DES ou 1d6 de ácido.' },
  chama_sagrada: { n: 'Chama Sagrada', nv: 0, cls: ['clerigo'], tipo: 'save', sv: 'des', d: [1, 8], t: 'rad', trq: 1, ev: 1, desc: 'Salvaguarda de DES ou 1d8 radiante.' },
  rajada_mistica: { n: 'Rajada Mística', nv: 0, cls: ['bruxo'], tipo: 'ataque', d: [1, 10], t: 'ener', feixes: 1, ev: 1, desc: 'Feixe de 1d10 de energia (2 feixes no 5º nível).' },
  zombaria: { n: 'Zombaria Viciosa', nv: 0, cls: ['bardo'], tipo: 'save', sv: 'sab', d: [1, 4], t: 'psi', trq: 1, cond: ['zombado', 1], desc: 'Salvaguarda de SAB ou 1d4 psíquico e desvantagem no próximo ataque.' },
  produzir_chama: { n: 'Produzir Chama', nv: 0, cls: ['druida'], tipo: 'ataque', d: [1, 8], t: 'fogo', trq: 1, desc: 'Ataque à distância: 1d8 de fogo.' },
  chicote_espinhos: { n: 'Chicote de Espinhos', nv: 0, cls: ['druida'], tipo: 'ataque', d: [1, 6], t: 'perf', trq: 1, corpo: 1, desc: 'Ataque corpo a corpo: 1d6 perfurante.' },
  bordao_mistico: { n: 'Bordão Místico', nv: 0, cls: ['druida'], tipo: 'buff', efeito: 'bordao', bonus: 1, alvo: 'si', desc: 'Ação bônus: seu bordão ou maça usa Sabedoria e causa 1d8.' },
  poupar: { n: 'Poupar os Moribundos', nv: 0, cls: ['clerigo'], tipo: 'estabilizar', alvo: 'caido', desc: 'Estabiliza um aliado a 0 PV.' },
  orientacao: { n: 'Orientação', nv: 0, cls: ['clerigo', 'druida'], tipo: 'util', efeito: 'orientacao', fora: 1, desc: 'Fora de combate: +1d4 no próximo teste do grupo.' },
  amizade: { n: 'Amizade', nv: 0, cls: ['bardo', 'bruxo', 'feiticeiro', 'mago'], tipo: 'util', efeito: 'amizade', fora: 1, desc: 'Fora de combate: vantagem no próximo teste de Carisma do grupo.' },
  luz: { n: 'Luz', nv: 0, cls: ['bardo', 'clerigo', 'feiticeiro', 'mago'], tipo: 'util', efeito: 'luz', fora: 1, desc: 'Um objeto brilha como uma tocha.' },
  maos_magicas: { n: 'Mãos Mágicas', nv: 0, cls: ['bardo', 'bruxo', 'feiticeiro', 'mago'], tipo: 'util', efeito: 'luz', fora: 1, desc: 'Uma mão espectral move objetos leves.' },
  taumaturgia: { n: 'Taumaturgia', nv: 0, cls: ['clerigo'], tipo: 'util', efeito: 'luz', fora: 1, desc: 'Pequenas maravilhas divinas: voz trovejante, chamas que tremem.' },

  /* 1º círculo */
  misseis: { n: 'Mísseis Mágicos', nv: 1, cls: ['feiticeiro', 'mago'], tipo: 'auto', d: [1, 4], b: 1, qtd: 3, t: 'ener', up: { qtd: 1 }, ev: 1, desc: 'Três dardos que nunca erram: 1d4 + 1 de energia cada (+1 dardo por círculo acima).' },
  maos_flamejantes: { n: 'Mãos Flamejantes', nv: 1, cls: ['feiticeiro', 'mago'], tipo: 'save', sv: 'des', d: [3, 6], t: 'fogo', meia: 1, alvos: 3, up: { d: 1 }, ev: 1, desc: 'Até 3 alvos: DES ou 3d6 de fogo (metade em sucesso).' },
  onda_trovejante: { n: 'Onda Trovejante', nv: 1, cls: ['bardo', 'druida', 'feiticeiro', 'mago'], tipo: 'save', sv: 'con', d: [2, 8], t: 'trov', meia: 1, alvos: 3, up: { d: 1 }, ev: 1, desc: 'Até 3 alvos: CON ou 2d8 trovejante (metade em sucesso).' },
  orbe_cromatico: { n: 'Orbe Cromático', nv: 1, cls: ['feiticeiro', 'mago'], tipo: 'ataque', d: [3, 8], t: 'fogo', up: { d: 1 }, desc: 'Ataque à distância: 3d8 de fogo.' },
  raio_nauseante: { n: 'Raio Nauseante', nv: 1, cls: ['feiticeiro', 'mago'], tipo: 'ataque', d: [2, 8], t: 'ven', cond: ['envenenado', 1], up: { d: 1 }, desc: 'Ataque à distância: 2d8 de veneno e envenenado.' },
  sono: { n: 'Sono', nv: 1, cls: ['bardo', 'feiticeiro', 'mago'], tipo: 'sono', d: [5, 8], up: { d: 2 }, desc: 'Põe para dormir inimigos cujos PV somem até 5d8 (não afeta mortos-vivos).' },
  riso: { n: 'Riso Histérico', nv: 1, cls: ['bardo', 'mago'], tipo: 'save', sv: 'sab', conc: 1, alvos: 1, cond: ['incapacitado', 10, 'sab'], desc: 'SAB ou cai na gargalhada, incapacitado (repete a salvaguarda a cada turno).' },
  escudo_arcano: { n: 'Escudo Arcano', nv: 1, cls: ['feiticeiro', 'mago'], tipo: 'buff', efeito: 'escudo', alvo: 'si', bonus: 1, desc: 'Ação bônus: +5 na CA até seu próximo turno.' },
  armadura_arcana: { n: 'Armadura Arcana', nv: 1, cls: ['feiticeiro', 'mago'], tipo: 'buff', efeito: 'armadura_arcana', alvo: 'aliado', fora: 1, desc: 'Um aliado sem armadura fica com CA 13 + DES até o descanso longo.' },
  curar_ferimentos: { n: 'Curar Ferimentos', nv: 1, cls: ['bardo', 'clerigo', 'druida', 'paladino', 'patrulheiro'], tipo: 'cura', d: [1, 8], alvo: 'aliado', up: { d: 1 }, fora: 1, desc: 'Toque: recupera 1d8 + modificador.' },
  palavra_curativa: { n: 'Palavra Curativa', nv: 1, cls: ['bardo', 'clerigo', 'druida'], tipo: 'cura', d: [1, 4], alvo: 'aliado', bonus: 1, up: { d: 1 }, fora: 1, desc: 'Ação bônus, à distância: recupera 1d4 + modificador.' },
  bom_fruto: { n: 'Bom-Fruto', nv: 1, cls: ['druida', 'patrulheiro'], tipo: 'cura_fora', fixo: 10, fora: 1, combate: 0, desc: 'Fora de combate: frutinhas que curam 10 PV divididos entre o grupo.' },
  bencao: { n: 'Bênção', nv: 1, cls: ['clerigo', 'paladino'], tipo: 'buff', efeito: 'abencoado', conc: 1, alvo: 'aliados', alvos: 3, up: { alvos: 1 }, desc: 'Até 3 aliados somam 1d4 em ataques e salvaguardas (concentração).' },
  escudo_fe: { n: 'Escudo da Fé', nv: 1, cls: ['clerigo', 'paladino'], tipo: 'buff', efeito: 'escudo_fe', conc: 1, alvo: 'aliado', bonus: 1, desc: 'Ação bônus: um aliado ganha +2 na CA (concentração).' },
  raio_guia: { n: 'Raio Guia', nv: 1, cls: ['clerigo'], tipo: 'ataque', d: [4, 6], t: 'rad', cond: ['iluminado', 1], up: { d: 1 }, desc: 'Ataque à distância: 4d6 radiante; o próximo ataque contra o alvo tem vantagem.' },
  infligir: { n: 'Infligir Ferimentos', nv: 1, cls: ['clerigo'], tipo: 'ataque', d: [3, 10], t: 'necro', corpo: 1, up: { d: 1 }, desc: 'Ataque corpo a corpo: 3d10 necrótico.' },
  marca_cacador: { n: 'Marca do Caçador', nv: 1, cls: ['patrulheiro'], tipo: 'marca', conc: 1, bonus: 1, d: [1, 6], t: 'perf', desc: 'Ação bônus: seus ataques causam +1d6 ao alvo marcado (concentração).' },
  bruxaria: { n: 'Bruxaria', nv: 1, cls: ['bruxo'], tipo: 'marca', conc: 1, bonus: 1, d: [1, 6], t: 'necro', desc: 'Ação bônus: seus ataques causam +1d6 necrótico ao alvo amaldiçoado (concentração).' },
  bracos_hadar: { n: 'Braços do Vazio', nv: 1, cls: ['bruxo'], tipo: 'save', sv: 'for', d: [2, 6], t: 'necro', meia: 1, alvos: 3, up: { d: 1 }, desc: 'Tentáculos sombrios: até 3 alvos fazem FOR ou sofrem 2d6 necrótico.' },
  enredar: { n: 'Constrição', nv: 1, cls: ['druida'], tipo: 'save', sv: 'for', conc: 1, alvos: 3, cond: ['contido', 10, 'for'], desc: 'Raízes prendem até 3 alvos: FOR ou contidos (concentração).' },
  fogo_fadas: { n: 'Fogo das Fadas', nv: 1, cls: ['bardo', 'druida'], tipo: 'save', sv: 'des', conc: 1, alvos: 3, cond: ['iluminado', 10], desc: 'Até 3 alvos: DES ou ficam iluminados; ataques contra eles têm vantagem (concentração).' },
  destruicao_trovejante: { n: 'Destruição Trovejante', nv: 1, cls: ['paladino'], tipo: 'buff', efeito: 'trovao', alvo: 'si', bonus: 1, desc: 'Ação bônus: o próximo acerto corpo a corpo causa +2d6 trovejante e derruba.' },

  /* 2º círculo */
  raio_ardente: { n: 'Raio Ardente', nv: 2, cls: ['feiticeiro', 'mago'], tipo: 'ataque', d: [2, 6], t: 'fogo', qtd: 3, up: { qtd: 1 }, ev: 1, desc: 'Três raios, cada um com ataque próprio: 2d6 de fogo.' },
  despedacar: { n: 'Despedaçar', nv: 2, cls: ['bardo', 'bruxo', 'feiticeiro', 'mago'], tipo: 'save', sv: 'con', d: [3, 8], t: 'trov', meia: 1, alvos: 3, up: { d: 1 }, ev: 1, desc: 'Até 3 alvos: CON ou 3d8 trovejante (metade em sucesso).' },
  imobilizar: { n: 'Imobilizar Pessoa', nv: 2, cls: ['bardo', 'bruxo', 'clerigo', 'druida', 'feiticeiro', 'mago'], tipo: 'save', sv: 'sab', conc: 1, alvos: 1, so: 'humanoide', cond: ['paralisado', 10, 'sab'], up: { alvos: 1 }, desc: 'Um humanoide: SAB ou paralisado (repete a salvaguarda a cada turno).' },
  arma_espiritual: { n: 'Arma Espiritual', nv: 2, cls: ['clerigo'], tipo: 'invocar', bonus: 1, d: [1, 8], t: 'ener', up: { d2: 1 }, desc: 'Ação bônus: uma arma flutuante ataca (1d8 + SAB) e depois ataca como ação bônus a cada turno.' },
  restauracao_menor: { n: 'Restauração Menor', nv: 2, cls: ['bardo', 'clerigo', 'druida', 'paladino', 'patrulheiro'], tipo: 'restaurar', alvo: 'aliado', fora: 1, desc: 'Encerra envenenado, amedrontado, cego, faminto ou envelhecido.' },
  oracao_cura: { n: 'Oração de Cura', nv: 2, cls: ['clerigo'], tipo: 'cura_fora', d: [2, 8], fora: 1, combate: 0, up: { d: 1 }, desc: 'Fora de combate: até 6 aliados recuperam 2d8 + modificador.' },
  raio_lunar: { n: 'Raio Lunar', nv: 2, cls: ['druida'], tipo: 'dot', conc: 1, sv: 'con', d: [2, 10], t: 'rad', meia: 1, up: { d: 1 }, desc: 'Luz prateada: no início de cada turno seu, o alvo faz CON ou sofre 2d10 radiante.' },
  esfera_flamejante: { n: 'Esfera Flamejante', nv: 2, cls: ['druida', 'mago'], tipo: 'dot', conc: 1, sv: 'des', d: [2, 6], t: 'fogo', meia: 1, up: { d: 1 }, desc: 'Uma esfera rola até o inimigo: DES ou 2d6 de fogo a cada turno seu.' },
  pele_arvore: { n: 'Pele de Árvore', nv: 2, cls: ['druida', 'patrulheiro'], tipo: 'buff', efeito: 'pele_arvore', conc: 1, alvo: 'aliado', desc: 'A CA do aliado não fica abaixo de 16 (concentração).' },
  invisibilidade: { n: 'Invisibilidade', nv: 2, cls: ['bardo', 'bruxo', 'feiticeiro', 'mago'], tipo: 'buff', efeito: 'invisivel', conc: 1, alvo: 'aliado', desc: 'Um aliado fica invisível até atacar ou conjurar.' },
  arma_magica: { n: 'Arma Mágica', nv: 2, cls: ['paladino', 'mago'], tipo: 'buff', efeito: 'arma_magica', conc: 1, alvo: 'aliado', bonus: 1, desc: 'Ação bônus: a arma de um aliado fica +1 (concentração).' },

  /* 3º círculo */
  bola_fogo: { n: 'Bola de Fogo', nv: 3, cls: ['feiticeiro', 'mago'], tipo: 'save', sv: 'des', d: [8, 6], t: 'fogo', meia: 1, alvos: 99, up: { d: 1 }, ev: 1, desc: 'Todos os inimigos: DES ou 8d6 de fogo (metade em sucesso).' },
  relampago: { n: 'Relâmpago', nv: 3, cls: ['feiticeiro', 'mago'], tipo: 'save', sv: 'des', d: [8, 6], t: 'raio', meia: 1, alvos: 3, up: { d: 1 }, ev: 1, desc: 'Uma linha de até 3 inimigos: DES ou 8d6 elétrico.' },
  toque_vampirico: { n: 'Toque Vampírico', nv: 3, cls: ['bruxo', 'mago'], tipo: 'ataque', d: [3, 6], t: 'necro', corpo: 1, drena: 1, up: { d: 1 }, desc: 'Ataque corpo a corpo: 3d6 necrótico; você recupera metade do dano.' },
  espiritos_guardioes: { n: 'Espíritos Guardiões', nv: 3, cls: ['clerigo'], tipo: 'aura', conc: 1, sv: 'sab', d: [3, 8], t: 'rad', meia: 1, up: { d: 1 }, desc: 'Espíritos o cercam: cada inimigo faz SAB no início do próprio turno ou sofre 3d8 radiante.' },
  cura_massa_palavra: { n: 'Palavra Curativa em Massa', nv: 3, cls: ['clerigo'], tipo: 'cura', d: [1, 4], alvo: 'aliados', bonus: 1, up: { d: 1 }, fora: 1, desc: 'Ação bônus: até 6 aliados recuperam 1d4 + modificador.' },
  revivificar: { n: 'Revivificar', nv: 3, cls: ['clerigo', 'paladino'], tipo: 'reviver', comp: 'diamante', fora: 1, desc: 'Traz de volta um aliado morto há pouco (gasta um diamante de 300 po).' },
  convocar_relampagos: { n: 'Convocar Relâmpagos', nv: 3, cls: ['druida'], tipo: 'dot', conc: 1, sv: 'des', d: [3, 10], t: 'raio', meia: 1, up: { d: 1 }, desc: 'Uma nuvem de tempestade: a cada turno seu, um inimigo faz DES ou sofre 3d10 elétrico.' },
  padrao_hipnotico: { n: 'Padrão Hipnótico', nv: 3, cls: ['bardo', 'bruxo', 'feiticeiro', 'mago'], tipo: 'save', sv: 'sab', conc: 1, alvos: 3, cond: ['incapacitado', 10], desc: 'Até 3 alvos: SAB ou ficam incapacitados até sofrer dano (concentração).' },
  medo: { n: 'Medo', nv: 3, cls: ['bardo', 'bruxo', 'feiticeiro', 'mago'], tipo: 'save', sv: 'sab', conc: 1, alvos: 3, cond: ['amedrontado', 10, 'sab'], desc: 'Até 3 alvos: SAB ou amedrontados (concentração).' },
  conjurar_rajada: { n: 'Conjurar Rajada', nv: 3, cls: ['patrulheiro'], tipo: 'save', sv: 'des', d: [3, 8], t: 'perf', meia: 1, alvos: 99, desc: 'Uma chuva de flechas: todos os inimigos fazem DES ou sofrem 3d8 perfurante.' },

  /* 4º círculo */
  tempestade_gelo: { n: 'Tempestade de Gelo', nv: 4, cls: ['druida', 'feiticeiro', 'mago'], tipo: 'save', sv: 'des', d: [2, 8], t: 'cont', d2: [4, 6], t2: 'frio', meia: 1, alvos: 99, up: { d: 1 }, ev: 1, desc: 'Todos os inimigos: DES ou 2d8 contundente + 4d6 de frio.' },
  malogro: { n: 'Malogro', nv: 4, cls: ['bruxo', 'druida', 'feiticeiro', 'mago'], tipo: 'save', sv: 'con', d: [8, 8], t: 'necro', meia: 1, alvos: 1, up: { d: 1 }, desc: 'Um alvo: CON ou 8d8 necrótico (metade em sucesso).' },
  banimento: { n: 'Banimento', nv: 4, cls: ['bruxo', 'clerigo', 'feiticeiro', 'mago', 'paladino'], tipo: 'save', sv: 'car', conc: 1, alvos: 1, cond: ['banido', 10], up: { alvos: 1 }, desc: 'Um alvo: CAR ou é enviado para outro plano (concentração). Chefes resistem.' },
  invisibilidade_maior: { n: 'Invisibilidade Maior', nv: 4, cls: ['bardo', 'feiticeiro', 'mago'], tipo: 'buff', efeito: 'invisivel_maior', conc: 1, alvo: 'aliado', desc: 'Um aliado fica invisível mesmo atacando (concentração).' },
  protecao_morte: { n: 'Proteção contra a Morte', nv: 4, cls: ['clerigo', 'paladino'], tipo: 'buff', efeito: 'protecao_morte', alvo: 'aliado', fora: 1, desc: 'Na próxima vez que o aliado cair a 0 PV, fica com 1 PV.' },
  pele_pedra: { n: 'Pele de Pedra', nv: 4, cls: ['druida', 'feiticeiro', 'mago', 'patrulheiro'], tipo: 'buff', efeito: 'pele_pedra', conc: 1, alvo: 'aliado', desc: 'Resistência a dano cortante, perfurante e contundente (concentração).' },

  /* 5º círculo */
  cone_frio: { n: 'Cone de Frio', nv: 5, cls: ['feiticeiro', 'mago'], tipo: 'save', sv: 'con', d: [8, 8], t: 'frio', meia: 1, alvos: 99, up: { d: 1 }, ev: 1, desc: 'Todos os inimigos: CON ou 8d8 de frio.' },
  coluna_chamas: { n: 'Coluna de Chamas', nv: 5, cls: ['clerigo'], tipo: 'save', sv: 'des', d: [4, 6], t: 'fogo', d2: [4, 6], t2: 'rad', meia: 1, alvos: 2, up: { d: 1 }, ev: 1, desc: 'Até 2 alvos: DES ou 4d6 de fogo + 4d6 radiante.' },
  cura_massa: { n: 'Curar Ferimentos em Massa', nv: 5, cls: ['bardo', 'clerigo', 'druida'], tipo: 'cura', d: [3, 8], alvo: 'aliados', up: { d: 1 }, fora: 1, desc: 'Até 6 aliados recuperam 3d8 + modificador.' },
  imobilizar_monstro: { n: 'Imobilizar Monstro', nv: 5, cls: ['bardo', 'bruxo', 'feiticeiro', 'mago'], tipo: 'save', sv: 'sab', conc: 1, alvos: 1, cond: ['paralisado', 10, 'sab'], desc: 'Qualquer criatura: SAB ou paralisada (concentração).' },
  praga_insetos: { n: 'Praga de Insetos', nv: 5, cls: ['clerigo', 'druida', 'feiticeiro'], tipo: 'dot', conc: 1, sv: 'con', d: [4, 10], t: 'perf', meia: 1, aoe: 1, up: { d: 1 }, desc: 'Gafanhotos famintos: a cada turno seu, todos os inimigos fazem CON ou sofrem 4d10 perfurante.' }
};

SRD.slots = {
  completo: [[2], [3], [4, 2], [4, 3], [4, 3, 2], [4, 3, 3], [4, 3, 3, 1], [4, 3, 3, 2], [4, 3, 3, 3, 1], [4, 3, 3, 3, 2]],
  meio: [[], [2], [3], [3], [4, 2], [4, 2], [4, 3], [4, 3], [4, 3, 2], [4, 3, 2]],
  pacto: [[1, 1], [2, 1], [2, 2], [2, 2], [2, 3], [2, 3], [2, 4], [2, 4], [2, 5], [2, 5]]
};
SRD.truques = { bardo: [2, 2, 2, 3, 3, 3, 3, 3, 3, 4], clerigo: [3, 3, 3, 4, 4, 4, 4, 4, 4, 5], druida: [2, 2, 2, 3, 3, 3, 3, 3, 3, 4], feiticeiro: [4, 4, 4, 5, 5, 5, 5, 5, 5, 6], bruxo: [2, 2, 2, 3, 3, 3, 3, 3, 3, 4], mago: [3, 3, 3, 4, 4, 4, 4, 4, 4, 5] };
SRD.conhecidas = { bardo: [4, 5, 6, 7, 8, 9, 10, 11, 12, 14], feiticeiro: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11], bruxo: [2, 3, 4, 5, 6, 7, 8, 9, 10, 10], patrulheiro: [0, 2, 3, 3, 4, 4, 5, 5, 6, 6] };

/* Formas Selvagens (bestas do SRD) */
SRD.formas = [
  { nv: 2, n: 'Lobo', pv: 11, ca: 13, a: 4, d: '2d4+2', t: 'perf', derruba: 11 },
  { nv: 4, n: 'Urso Negro', pv: 19, ca: 11, a: 4, d: '2d4+2', t: 'cort', multi: 2 },
  { nv: 8, n: 'Urso Pardo', pv: 34, ca: 11, a: 6, d: '2d6+4', t: 'cort', multi: 2 }
];

/* Fragmentos da Morte (ganhos ao acolher um Aspecto) e dons de missões pessoais */
SRD.efeitos = {
  marca_ladrao: { n: 'Marca de ladrão', d: 'Marcado pela lei ou pelo grupo como ladrão. Quem vê desconfia: −2 em Persuasão, e os comerciantes cobram 10% a mais.', penaPer: { persuasao: -2 }, precos: 10 },
  frag_guerra: { n: 'Fragmento da Guerra', d: '+1 nas jogadas de ataque.', atk: 1 },
  frag_inverno: { n: 'Fragmento do Inverno', d: 'Resistência a frio; imune a ficar contido pelo gelo.', res: ['frio'] },
  frag_traicao: { n: 'Fragmento da Traição', d: 'Vantagem em Intuição; imune a ficar dominado.', vantPer: ['intuicao'], imuCond: ['dominado'] },
  frag_fome: { n: 'Fragmento da Fome', d: 'Ao derrubar um inimigo, recupera 1d8 PV.', curaAoMatar: '1d8', imuCond: ['faminto'] },
  frag_peste: { n: 'Fragmento da Peste', d: 'Imune a dano de veneno e a ficar envenenado.', imuDano: ['ven'], imuCond: ['envenenado'] },
  frag_velhice: { n: 'Fragmento da Velhice', d: '+1 em todas as salvaguardas; imune a envelhecer.', sv: 1, imuCond: ['envelhecido'] },
  frag_cinza: { n: 'Fragmento da Cinza', d: 'Resistência a fogo; imune a queimar.', res: ['fogo'], imuCond: ['queimando'] },
  frag_desalento: { n: 'Fragmento do Desalento', d: 'Imune a ficar amedrontado.', imuCond: ['amedrontado'] },
  frag_mare: { n: 'Fragmento da Maré', d: '+1 na CA; imune a afogar.', ca: 1, imuCond: ['afogando'] },
  frag_esquecimento: { n: 'Fragmento do Esquecimento', d: 'Você lembra pelo mundo inteiro.', sv: 1 },
  paz_tumulo: { n: 'Paz do Túmulo', d: 'Vantagem em salvaguardas contra a morte.', vantMorte: 1 },
  teimosia: { n: 'Teimosia do Retornado', d: 'Uma vez por descanso longo, ao cair a 0 PV, fica com 1 PV.', teimosia: 1 },
  sem_correntes: { n: 'Sem Correntes', d: 'Imune a ficar dominado ou paralisado por magia.', imuCond: ['dominado'] },
  escudo_juramento: { n: 'Escudo do Juramento', d: '+1 na CA.', ca: 1 },
  anos_pagos: { n: 'Anos Pagos', d: '+1 em Sabedoria.', at: { sab: 1 } },
  anos_livres: { n: 'Anos Retomados', d: '+1 em Destreza.', at: { des: 1 } },
  memoria_retomada: { n: 'Ano Retomado', d: '+1 em Inteligência e vantagem em História.', at: { int: 1 }, vantPer: ['historia'] },
  memoria_doada: { n: 'Lembrança Doada', d: '+1 em Carisma.', at: { car: 1 } },
  calma_profunda: { n: 'Calma das Profundezas', d: 'Resistência a dano psíquico.', res: ['psi'] },
  voz_mare: { n: 'A Voz que Ficou', d: '+1 em salvaguardas de Sabedoria e Carisma.', svAtr: { sab: 1, car: 1 } },
  badalo_mudo: { n: 'Ouvido do Sino', d: 'Vantagem em Percepção.', vantPer: ['percepcao'] },
  sangue_eixo: { n: 'Sangue do Eixo', d: '+1 em todas as salvaguardas.', sv: 1 },
  coroa_ferro: { n: 'Coroa de Ferro', d: 'Você será o novo Pilar da Lei. +2 em Força (máx. 22).', at: { for: 2 }, coroa: 'ferro' },
  coroa_vida: { n: 'Coroa de Seiva', d: 'Você será o novo Pilar da Vida. +2 em Sabedoria (máx. 22).', at: { sab: 2 }, coroa: 'vida' },
  coroa_memoria: { n: 'Coroa de Espelhos', d: 'Você será o novo Pilar da Memória. +2 em Inteligência (máx. 22).', at: { int: 2 }, coroa: 'memoria' },
  coroa_veu: { n: 'Coroa de Coral', d: 'Você será o novo Pilar do Véu. +2 em Carisma (máx. 22).', at: { car: 2 }, coroa: 'veu' },
  marca_limiar: { n: 'Marca do Limiar', d: 'Você foi recusado pela Morte. O Esquecimento sabe seu nome.' }
};
