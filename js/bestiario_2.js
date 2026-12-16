/* Crônicas de Vaelmor — bestiário, parte 2: criaturas do SRD 5.1.
   As estatísticas destas criaturas vêm do System Reference Document 5.1 (SRD 5.1), da Wizards of the Coast LLC,
   licenciado sob Creative Commons Attribution 4.0 (CC BY 4.0), e foram adaptadas ao motor de Vaelmor.
   Nomes em português, descrições e o mundo são originais.
   Mesmo formato de js/bestiario.js. m: modificadores [FOR, DES, CON, INT, SAB, CAR]; ac: ações; multi: ataque múltiplo;
   rec: recarga (d6 ≥ valor; rec 7 nunca recarrega, ou seja, uma vez por combate, para os poderes "1/dia" do SRD).
   Adaptações gerais ao motor:
   - "resistência ou imunidade a dano físico não mágico" vira res: ['cort', 'perf', 'cont'] (o motor ignora a resistência
     física contra ataque mágico; imu barraria até arma mágica).
   - veneno com salvaguarda para metade vira dano extra (x) com o valor esperado, pois o motor não rola essa salvaguarda.
   - agarrar vira a condição contido (com salvaguarda a cada turno); engolir ou afogar vira afogando.
   - petrificação vira contido (o olhar) ou paralisado (o sopro); doenças viram envenenado; "não recupera PV" vira faminto.
   - recargas que no SRD são ações à vontade alternativas (pedra do gigante, mordida do mímico) ficam como rec só para o
     motor alternar entre elas; o motor sempre usa o multi ou a primeira ação sem recarga.
   - proficiência em salvaguardas, resistência mágica, resistência lendária (só chefes têm) e reações não são modeladas.
   Os encontros novos nas regiões ficam no fim do arquivo (ENC_SRD). */
'use strict';

/* ---------- ND 1/8 a 1/2 ---------- */
Object.assign(BEST, {
  srd_guarda: { n: 'Guarda de Portão', tipo: 'humanoide', nd: '1/8', ca: 16, pv: 11, m: [1, 1, 1, 0, 0, 0],
    ac: [{ n: 'Lança', a: 3, d: '1d6+1', t: 'perf' }], ouro: '1d10',
    desc: 'Paga-se pouco para ficar de pé num portão. O resto ele cobra de quem passa.' },
  srd_nobre: { n: 'Nobre', tipo: 'humanoide', nd: '1/8', ca: 15, pv: 9, m: [0, 1, 0, 1, 2, 3],
    ac: [{ n: 'Rapieira', a: 3, d: '1d8+1', t: 'perf' }], ouro: '5d10',
    desc: 'Nunca precisou da espada que carrega. Precisa agora, porque os criados fugiram com a prata.' },
  srd_rato_gigante: { n: 'Rato Gigante', tipo: 'fera', nd: '1/8', ca: 12, pv: 7, m: [-2, 2, 0, -4, 0, -3], matilha: 1,
    ac: [{ n: 'Mordida', a: 4, d: '1d4+2', t: 'perf' }], ouro: '0',
    desc: 'Do tamanho de um cão e gordo do que encontra nas valas. Anda em bando e não tem pressa de terminar.' },
  srd_estirge: { n: 'Estirge', tipo: 'fera', nd: '1/8', ca: 14, pv: 2, m: [-3, 3, 0, -4, -1, -2],
    ac: [{ n: 'Sugar Sangue', a: 5, d: '1d4+3', t: 'perf' }], ouro: '0',
    desc: 'Asas de couro e uma tromba que fura até achar veia. No brejo dizem que elas preferem o sangue de quem mente.' },
  srd_mastim: { n: 'Mastim', tipo: 'fera', nd: '1/8', ca: 12, pv: 5, m: [1, 2, 1, -4, 1, -2],
    ac: [{ n: 'Mordida', a: 3, d: '1d6+1', t: 'perf', c: ['caido', 1, 'for', 11] }], ouro: '0',
    desc: 'Os cães de Ferro são criados com restos de condenado. Conhecem o cheiro de quem foge.' },

  srd_acolito: { n: 'Acólito', tipo: 'humanoide', nd: '1/4', ca: 10, pv: 9, m: [0, 0, 0, 0, 2, 0],
    ac: [{ n: 'Chama Sagrada', sv: 'des', cd: 12, d: '1d8', t: 'rad', alvos: 1, magia: 1 }, { n: 'Curar Ferimentos', cura: '1d8+2', alvo: 'aliado', rec: 5 }], ouro: '1d10',
    desc: 'Reza com convicção para um deus que não responde desde o Corte. Cura de graça só quem pode pagar.' },
  srd_enxame_morcegos: { n: 'Enxame de Morcegos', tipo: 'fera', nd: '1/4', ca: 12, pv: 22, m: [-3, 2, 0, -4, 1, -3], res: ['cort', 'perf', 'cont'],
    cimu: ['dominado', 'amedrontado', 'contido', 'afogando', 'paralisado', 'caido', 'atordoado'],
    ac: [{ n: 'Mordidas', a: 4, d: '2d4', t: 'perf' }], ouro: '0',
    desc: 'Uma nuvem de asas que sai das criptas ao entardecer, quente de sangue alheio.' },
  srd_serpente_venenosa: { n: 'Serpente Venenosa Gigante', tipo: 'fera', nd: '1/4', ca: 14, pv: 11, m: [0, 4, 1, -4, 0, -4],
    ac: [{ n: 'Mordida', a: 6, d: '1d4+4', t: 'perf', x: [{ d: '2d6', t: 'ven' }] }], ouro: '0',
    desc: 'Grossa como a coxa de um homem. O veneno não mata depressa: deixa tempo para a vítima se arrepender.' },
  srd_espada_voadora: { n: 'Espada Voadora', tipo: 'constructo', nd: '1/4', ca: 17, pv: 17, m: [1, 2, 0, -5, -3, -5], imu: ['ven', 'psi'],
    cimu: ['cego', 'dominado', 'amedrontado', 'paralisado', 'envenenado'],
    ac: [{ n: 'Espada Longa', a: 3, d: '1d8+1', t: 'cort' }], ouro: '0',
    desc: 'Uma das mil espadas fincadas na Planície Rubra, cansada de esperar uma mão. Agora corta por conta própria.' },
  srd_dretch: { n: 'Dretch', tipo: 'corruptor', nd: '1/4', ca: 11, pv: 18, m: [0, 0, 1, -3, -1, -4], res: ['frio', 'fogo', 'raio'], imu: ['ven'], cimu: ['envenenado'],
    multi: ['Mordida', 'Garras'],
    ac: [{ n: 'Mordida', a: 2, d: '1d6', t: 'perf' }, { n: 'Garras', a: 2, d: '2d4', t: 'cort' },
      { n: 'Nuvem Fétida', sv: 'con', cd: 11, alvos: 3, c: ['envenenado', 2], rec: 7 }], ouro: '0',
    desc: 'Do tamanho de uma criança e com a raiva de um exército. Brota onde muita gente morreu odiando.' },
  srd_fungo_violeta: { n: 'Fungo Violeta', tipo: 'planta', nd: '1/4', ca: 5, pv: 18, m: [-4, -5, 0, -5, -4, -5], cimu: ['cego', 'amedrontado'],
    multi: ['Toque Apodrecedor', 'Toque Apodrecedor'],
    ac: [{ n: 'Toque Apodrecedor', a: 2, d: '1d8', t: 'necro' }], ouro: '0',
    desc: 'Cresce nas valas, sobre os corpos que ninguém queimou. Os filamentos apodrecem a carne de quem se abaixa para rezar.' },

  srd_bruto: { n: 'Bruto', tipo: 'humanoide', nd: '1/2', ca: 11, pv: 32, m: [2, 0, 2, 0, 0, 0], matilha: 1, multi: ['Maça', 'Maça'],
    ac: [{ n: 'Maça', a: 4, d: '1d6+2', t: 'cont' }], ouro: '2d10',
    desc: 'Quebra dedos por encomenda e dorme bem. Em Vaelmor nunca falta encomenda.' },
  srd_batedor: { n: 'Batedor', tipo: 'humanoide', nd: '1/2', ca: 13, pv: 16, m: [0, 2, 1, 0, 1, 0], multi: ['Arco Longo', 'Arco Longo'],
    ac: [{ n: 'Arco Longo', a: 4, d: '1d8+2', t: 'perf', dist: 1 }], ouro: '2d8',
    desc: 'Conhece cada trilha e cada esconderijo da região. Vende os dois para quem pagar primeiro.' },
  srd_gnoll: { n: 'Gnoll', tipo: 'humanoide', nd: '1/2', ca: 15, pv: 22, m: [2, 1, 0, -2, 0, -2],
    ac: [{ n: 'Lança', a: 4, d: '1d6+2', t: 'perf' }], ouro: '1d10',
    desc: 'Na Terra Magra dizem que os gnolls nasceram da primeira fome. Eles riem quando comem, e comem de tudo.' },
  srd_esqueleto_cavalo: { n: 'Esqueleto de Cavalo de Guerra', tipo: 'morto-vivo', nd: '1/2', ca: 13, pv: 22, m: [4, 1, 2, -4, -1, -3], vul: ['cont'], imu: ['ven'], cimu: ['envenenado'],
    ac: [{ n: 'Cascos', a: 6, d: '2d6+4', t: 'cont' }], ouro: '0',
    desc: 'A cavalaria da Planície Rubra morreu numa carga. Os cavalos ainda não entenderam que podiam parar.' },
  srd_enxame_insetos: { n: 'Enxame de Insetos', tipo: 'fera', nd: '1/2', ca: 12, pv: 22, m: [-4, 1, 0, -5, -2, -5], res: ['cort', 'perf', 'cont'],
    cimu: ['dominado', 'amedrontado', 'contido', 'afogando', 'paralisado', 'caido', 'atordoado'],
    ac: [{ n: 'Picadas', a: 3, d: '4d4', t: 'perf' }], ouro: '0',
    desc: 'Moscas gordas, varejeiras e besouros de vala. Quando o enxame passa, sobra o osso limpo.' },
  srd_crocodilo: { n: 'Crocodilo', tipo: 'fera', nd: '1/2', ca: 12, pv: 19, m: [2, 0, 1, -4, 0, -3],
    ac: [{ n: 'Mordida', a: 4, d: '1d10+2', t: 'perf', c: ['contido', 2, 'for', 12] }], ouro: '0',
    desc: 'Espera no barro com a paciência de quem sabe que todo mundo precisa atravessar o rio um dia.' },
  srd_gosma_cinzenta: { n: 'Gosma Cinzenta', tipo: 'gosma', nd: '1/2', ca: 8, pv: 22, m: [1, -2, 3, -5, -2, -4], res: ['acido', 'frio', 'fogo'],
    cimu: ['cego', 'dominado', 'amedrontado', 'caido'],
    ac: [{ n: 'Pseudópode', a: 3, d: '1d6+1', t: 'cont', x: [{ d: '2d6', t: 'acido' }] }], ouro: '0',
    desc: 'Parece uma poça de água suja até se mexer. Come o ferro das armaduras e depois o que estiver dentro.' },
  srd_homem_lagarto: { n: 'Homem-Lagarto', tipo: 'humanoide', nd: '1/2', ca: 15, pv: 22, m: [2, 0, 1, -2, 1, -2], multi: ['Mordida', 'Clava Pesada'],
    ac: [{ n: 'Mordida', a: 4, d: '1d6+2', t: 'perf' }, { n: 'Clava Pesada', a: 4, d: '1d6+2', t: 'cont' }], ouro: '1d6',
    desc: 'O povo-lagarto do brejo come os mortos antes que eles levantem. Os vivos de Brumafunda fingem não saber, e agradecem.' },
  srd_mefite_gelo: { n: 'Mefite do Gelo', tipo: 'elemental', nd: '1/2', ca: 11, pv: 21, m: [-2, 1, 0, -1, 0, 1], vul: ['cont', 'fogo'], imu: ['frio', 'ven'], cimu: ['envenenado'],
    ac: [{ n: 'Garras', a: 3, d: '1d4+1', t: 'cort', x: [{ d: '2d4', t: 'frio' }] }, { n: 'Sopro Gélido', sv: 'des', cd: 10, d: '2d6', t: 'frio', meia: 1, alvos: 2, rec: 6 }], ouro: '0',
    desc: 'Um diabinho de geada que ri como vidro trincando. Gosta de sentar perto dos viajantes e assistir enquanto eles congelam.' },
  srd_mefite_magma: { n: 'Mefite de Magma', tipo: 'elemental', nd: '1/2', ca: 11, pv: 22, m: [-1, 1, 1, -2, 0, 0], vul: ['frio'], imu: ['fogo', 'ven'], cimu: ['envenenado'],
    ac: [{ n: 'Garras', a: 3, d: '1d4+1', t: 'cort', x: [{ d: '2d6', t: 'fogo' }] }, { n: 'Sopro de Fogo', sv: 'des', cd: 11, d: '2d6', t: 'fogo', meia: 1, alvos: 2, rec: 6 }], ouro: '0',
    desc: 'Pinga lava e preguiça pelas ruas de Qal-Vitra. Os catadores dizem que é a brasa que fala besteira, e que mente sobre onde está o ouro.' }
});

/* ---------- ND 1 e 2 ---------- */
Object.assign(BEST, {
  srd_espiao: { n: 'Espião', tipo: 'humanoide', nd: '1', ca: 12, pv: 27, m: [0, 2, 0, 1, 2, 3], multi: ['Golpe Furtivo', 'Espada Curta'],
    /* aprox.: o Ataque Furtivo (2d6, uma vez por turno) entra sempre no primeiro golpe */
    ac: [{ n: 'Golpe Furtivo', a: 4, d: '1d6+2', t: 'perf', x: [{ d: '2d6', t: 'perf' }] }, { n: 'Espada Curta', a: 4, d: '1d6+2', t: 'perf' }], ouro: '3d10',
    desc: 'Todo império paga alguém para ouvir atrás das portas. Este já vendeu vocês duas vezes, e ainda nem foi apresentado.' },
  srd_abutre_gigante: { n: 'Abutre Gigante', tipo: 'fera', nd: '1', ca: 10, pv: 22, m: [2, 0, 2, -2, 1, -2], matilha: 1, multi: ['Bico', 'Garras'],
    ac: [{ n: 'Bico', a: 4, d: '2d4+2', t: 'perf' }, { n: 'Garras', a: 4, d: '2d6+2', t: 'cort' }], ouro: '0',
    desc: 'Abutres grandes demais, que aprenderam com a guerra a não esperar a presa terminar de morrer.' },
  srd_hiena_gigante: { n: 'Hiena Gigante', tipo: 'fera', nd: '1', ca: 12, pv: 45, m: [3, 2, 2, -4, 1, -2],
    ac: [{ n: 'Mordida', a: 5, d: '2d6+3', t: 'perf' }], ouro: '0',
    desc: 'Segue as colunas de refugiados a uma distância educada. Ri a noite inteira, e de manhã sempre falta alguém.' },
  srd_cao_morte: { n: 'Cão da Morte', tipo: 'monstruosidade', nd: '1', ca: 12, pv: 39, m: [2, 2, 2, -4, 1, -2], multi: ['Mordida', 'Mordida'],
    ac: [{ n: 'Mordida', a: 4, d: '1d6+2', t: 'perf', c: ['envenenado', 3, 'con', 12] }], ouro: '0',
    desc: 'Duas cabeças. Uma late para os vivos, a outra para os mortos, e desde o Corte nenhuma das duas lembra a diferença.' },
  srd_sapo_gigante: { n: 'Sapo Gigante', tipo: 'fera', nd: '1', ca: 11, pv: 39, m: [2, 1, 1, -4, 0, -4],
    ac: [{ n: 'Mordida', a: 4, d: '1d10+2', t: 'perf', x: [{ d: '1d10', t: 'ven' }], c: ['contido', 2, 'for', 13] }], ouro: '0',
    desc: 'Engole um homem inteiro e fica parado no lodo, digerindo, com a bota ainda aparecendo no canto da boca.' },
  srd_armadura_animada: { n: 'Armadura Animada', tipo: 'constructo', nd: '1', ca: 18, pv: 33, m: [2, 0, 1, -5, -4, -5], imu: ['ven', 'psi'],
    cimu: ['cego', 'dominado', 'amedrontado', 'paralisado', 'envenenado'], multi: ['Pancada', 'Pancada'],
    ac: [{ n: 'Pancada', a: 4, d: '1d6+2', t: 'cont' }], ouro: '1d6',
    desc: 'O soldado apodreceu dentro dela e foi embora aos pedaços. A armadura continuou a ronda.' },

  srd_livido: { n: 'Lívido', tipo: 'morto-vivo', nd: '2', ca: 13, pv: 36, m: [3, 3, 0, 0, 0, -1], res: ['necro'], imu: ['ven'], cimu: ['dominado', 'envenenado'],
    aura: { n: 'Fedor', sv: 'con', cd: 10, c: ['envenenado', 1] },
    ac: [{ n: 'Garras', a: 5, d: '2d6+3', t: 'cort', c: ['paralisado', 2, 'con', 10] }, { n: 'Mordida', a: 3, d: '2d8+3', t: 'perf', rec: 4 }], ouro: '2d10',
    desc: 'Um carniçal que comeu demais e ficou esperto. O fedor chega antes dele e revira o estômago de quem ainda tem um.' },
  srd_ogro_inquieto: { n: 'Ogro Inquieto', tipo: 'morto-vivo', nd: '2', ca: 8, pv: 85, m: [4, -2, 4, -4, -2, -3], imu: ['ven'], cimu: ['envenenado'], fort: 1,
    ac: [{ n: 'Maça-Estrela', a: 6, d: '2d8+4', t: 'cont' }], ouro: '1d10',
    desc: 'Um ogro que a Morte também recusou. Sobrou só a fome, o peso e uma maça-estrela que a mão não solta.' },
  srd_esqueleto_minotauro: { n: 'Esqueleto de Minotauro', tipo: 'morto-vivo', nd: '2', ca: 12, pv: 67, m: [4, 0, 2, -2, -1, -3], vul: ['cont'], imu: ['ven'], cimu: ['envenenado'],
    /* aprox.: a Investida (chifrada depois de correr, +2d8 e derruba) vira ação de recarga */
    ac: [{ n: 'Machado Grande', a: 6, d: '2d12+4', t: 'cort' }, { n: 'Investida', a: 6, d: '4d8+4', t: 'perf', c: ['caido', 1, 'for', 14], rec: 5 }], ouro: '1d10',
    desc: 'Os chifres ainda conhecem o caminho do labirinto. O resto dele já esqueceu por que corria.' },
  srd_fogo_fatuo: { n: 'Fogo-Fátuo', tipo: 'morto-vivo', nd: '2', ca: 19, pv: 22, m: [-5, 9, 0, 1, 2, 0], res: ['acido', 'frio', 'fogo', 'necro', 'trov', 'cort', 'perf', 'cont'], imu: ['raio', 'ven'],
    cimu: ['envenenado', 'contido', 'afogando', 'paralisado', 'caido', 'adormecido'],
    ac: [{ n: 'Choque', a: 4, d: '2d8', t: 'raio' }], ouro: '0',
    desc: 'Uma luz no brejo que parece a lamparina na janela de casa. Quem a segue não volta, e a luz fica um pouco mais forte.' },
  srd_furioso: { n: 'Furioso', tipo: 'humanoide', nd: '2', ca: 13, pv: 67, m: [3, 1, 3, -1, 0, -1],
    ac: [{ n: 'Machado Grande', a: 5, d: '1d12+3', t: 'cort' }], ouro: '2d10',
    desc: 'Os clãs do norte bebem antes da luta e esquecem que têm medo. Às vezes esquecem também quem é amigo.' },
  srd_homem_rato: { n: 'Homem-Rato', tipo: 'humanoide', nd: '2', ca: 12, pv: 33, m: [0, 2, 1, 0, 0, -1], res: ['cort', 'perf', 'cont'], multi: ['Espada Curta', 'Mordida'],
    ac: [{ n: 'Espada Curta', a: 4, d: '1d6+2', t: 'perf' }, { n: 'Mordida', a: 4, d: '1d4+2', t: 'perf' }], ouro: '2d10',
    desc: 'Os ladrões do Lazareto juram que a febre não pega neles. Têm razão: pegou outra coisa.' },
  srd_urso_branco: { n: 'Urso Branco', tipo: 'fera', nd: '2', ca: 12, pv: 42, m: [5, 0, 3, -4, 1, -2], multi: ['Mordida', 'Garras'],
    ac: [{ n: 'Mordida', a: 7, d: '1d8+5', t: 'perf' }, { n: 'Garras', a: 7, d: '2d6+5', t: 'cort' }], ouro: '0',
    desc: 'Branco como a neve do Ermo e com o mesmo jeito de matar: devagar e sem rancor.' },
  srd_boca_gorgolejante: { n: 'Boca Gorgolejante', tipo: 'aberracao', nd: '2', ca: 9, pv: 67, m: [0, -1, 3, -4, 0, -2], cimu: ['caido'],
    aura: { n: 'Balbucio', sv: 'sab', cd: 10, c: ['incapacitado', 1] },
    ac: [{ n: 'Mordidas', a: 2, d: '5d6', t: 'perf', c: ['caido', 1, 'for', 10] }, { n: 'Cuspe Cegante', sv: 'des', cd: 13, alvos: 1, c: ['cego', 1], rec: 5 }], ouro: '0',
    desc: 'Uma massa de carne cheia de bocas e olhos, que balbucia com as vozes de todos que já engoliu.' },
  srd_geleia_ocre: { n: 'Geleia Ocre', tipo: 'gosma', nd: '2', ca: 8, pv: 45, m: [2, -2, 2, -4, -2, -5], res: ['acido'], imu: ['raio', 'cort'],
    cimu: ['cego', 'dominado', 'amedrontado', 'caido'],
    ac: [{ n: 'Pseudópode', a: 4, d: '2d6+2', t: 'cont', x: [{ d: '1d6', t: 'acido' }] }], ouro: '0',
    desc: 'Escorre pelas frestas das catacumbas, amarela como pus. Cortá-la só serve para fazer duas.' },
  srd_cubo_gelatinoso: { n: 'Cubo Gelatinoso', tipo: 'gosma', nd: '2', ca: 6, pv: 84, m: [2, -4, 5, -5, -2, -5], cimu: ['cego', 'dominado', 'amedrontado', 'caido'],
    /* aprox.: Engolfar vira afogando (contido e 2d6 por turno, no lugar de 6d6 de ácido) */
    ac: [{ n: 'Pseudópode', a: 4, d: '3d6', t: 'acido' }, { n: 'Engolfar', sv: 'des', cd: 12, d: '3d6', t: 'acido', alvos: 2, c: ['afogando', 2, 'for', 12], rec: 4 }], ouro: '2d10',
    desc: 'Limpa os corredores das masmorras melhor que qualquer coveiro. Dentro dele boiam moedas, dentes e uma bota.' },
  srd_mimico: { n: 'Mímico', tipo: 'monstruosidade', nd: '2', ca: 12, pv: 58, m: [3, 1, 2, -3, 1, -1], imu: ['acido'], cimu: ['caido'],
    ac: [{ n: 'Pseudópode', a: 5, d: '1d8+3', t: 'cont', c: ['contido', 2, 'for', 13] }, { n: 'Mordida', a: 5, d: '1d8+3', t: 'perf', x: [{ d: '1d8', t: 'acido' }], rec: 4 }], ouro: '3d10',
    desc: 'Um baú, uma porta, um caixão de tampa boa. Em Vaelmor, tudo o que parece valer a pena abrir pode estar com fome.' },
  srd_ankheg: { n: 'Ankheg', tipo: 'monstruosidade', nd: '2', ca: 14, pv: 39, m: [3, 0, 1, -5, 1, -2],
    ac: [{ n: 'Mordida', a: 5, d: '2d6+3', t: 'cort', x: [{ d: '1d6', t: 'acido' }], c: ['contido', 2, 'for', 13] }, { n: 'Jato Ácido', sv: 'des', cd: 13, d: '3d6', t: 'acido', meia: 1, alvos: 2, rec: 6 }], ouro: '0',
    desc: 'Os camponeses dizem que ele come o trigo por baixo da terra. Não é só o trigo que some das lavouras.' },
  srd_bruxa_mar: { n: 'Bruxa do Mar', tipo: 'fada', nd: '2', ca: 14, pv: 52, m: [3, 1, 3, 1, 1, 1],
    aura: { n: 'Aparência Horrenda', sv: 'sab', cd: 11, c: ['amedrontado', 1] },
    /* aprox.: o Olhar da Morte do SRD (quem está amedrontado e falha cai a 0 PV) vira 4d10 psíquico sem metade */
    ac: [{ n: 'Garras', a: 5, d: '2d6+3', t: 'cort' }, { n: 'Olhar da Morte', sv: 'sab', cd: 11, d: '4d10', t: 'psi', alvos: 1, rec: 6, magia: 1 }], ouro: '2d10',
    desc: 'Mora nas pedras furadas da praia e ensina às mães das ilhas que existem destinos piores que o mar.' },
  srd_merrow: { n: 'Merrow', tipo: 'monstruosidade', nd: '2', ca: 13, pv: 45, m: [4, 0, 2, -1, 0, -1], multi: ['Mordida', 'Garras'],
    ac: [{ n: 'Mordida', a: 6, d: '1d8+4', t: 'perf' }, { n: 'Garras', a: 6, d: '2d4+4', t: 'cort' }], ouro: '2d10',
    desc: 'Já foram gente das ilhas. Morwenna os deixou afundar devagar, e o fundo do mar os devolveu assim.' },
  srd_tubarao_cacador: { n: 'Tubarão-Caçador', tipo: 'fera', nd: '2', ca: 12, pv: 45, m: [4, 1, 2, -5, 0, -3],
    ac: [{ n: 'Mordida', a: 6, d: '2d8+4', t: 'perf' }], ouro: '0',
    desc: 'Segue os barcos de pesca pelo cheiro de sangue. No Mar Cinzento, nem um nem outro faltam.' }
});

/* ---------- ND 3 e 4 ---------- */
Object.assign(BEST, {
  srd_lobisomem: { n: 'Lobisomem', tipo: 'humanoide', nd: '3', ca: 12, pv: 58, m: [2, 1, 2, 0, 0, 0], res: ['cort', 'perf', 'cont'], multi: ['Mordida', 'Garras'],
    ac: [{ n: 'Mordida', a: 4, d: '1d8+2', t: 'perf' }, { n: 'Garras', a: 4, d: '2d4+2', t: 'cort' }], ouro: '2d10',
    desc: 'Na lua cheia, o lenhador esquece o próprio nome. No resto do mês lembra o que fez, e volta para a floresta mesmo assim.' },
  srd_cavaleiro: { n: 'Cavaleiro', tipo: 'humanoide', nd: '3', ca: 18, pv: 52, m: [3, 0, 2, 0, 0, 2], multi: ['Espada Grande', 'Espada Grande'],
    ac: [{ n: 'Espada Grande', a: 5, d: '2d6+3', t: 'cort' }], ouro: '4d10',
    desc: 'Jurou proteger os fracos. O senhor dele decide quem é fraco.' },
  srd_bruxa_verde: { n: 'Bruxa Verde', tipo: 'fada', nd: '3', ca: 17, pv: 82, m: [4, 1, 3, 1, 2, 2],
    ac: [{ n: 'Garras', a: 6, d: '2d8+4', t: 'cort' }, { n: 'Zombaria Cruel', sv: 'sab', cd: 12, d: '1d4', t: 'psi', alvos: 1, c: ['zombado', 1], rec: 4, magia: 1 }], ouro: '3d10',
    desc: 'Faz acordos com mães desesperadas e lavradores endividados. Sempre cobra na pior hora, e sempre cobra a mais.' },
  srd_basilisco: { n: 'Basilisco', tipo: 'monstruosidade', nd: '3', ca: 15, pv: 52, m: [3, -1, 2, -4, -1, -2],
    aura: { n: 'Olhar Petrificante', sv: 'con', cd: 12, c: ['contido', 1] },
    ac: [{ n: 'Mordida', a: 5, d: '2d6+3', t: 'perf', x: [{ d: '2d6', t: 'ven' }] }], ouro: '0',
    desc: 'O olhar endurece a carne em pedra. Em volta do ninho há estátuas de caçadores com a mão ainda no arco.' },
  srd_manticora: { n: 'Mantícora', tipo: 'monstruosidade', nd: '3', ca: 14, pv: 68, m: [3, 3, 3, -2, 1, -1], multi: ['Mordida', 'Garra', 'Garra'],
    /* aprox.: os três Espinhos da Cauda viram uma rolagem só, como ação de recarga */
    ac: [{ n: 'Mordida', a: 5, d: '1d8+3', t: 'perf' }, { n: 'Garra', a: 5, d: '1d6+3', t: 'cort' }, { n: 'Espinhos da Cauda', a: 5, d: '3d8+9', t: 'perf', dist: 1, rec: 4 }], ouro: '2d10',
    desc: 'Rosto de homem, corpo de leão e uma cauda que dispara espinhos. Só conversa para negociar qual pedaço come primeiro.' },
  srd_urso_coruja: { n: 'Urso-Coruja', tipo: 'monstruosidade', nd: '3', ca: 13, pv: 59, m: [5, 1, 3, -4, 1, -2], multi: ['Bico', 'Garras'],
    ac: [{ n: 'Bico', a: 7, d: '1d10+5', t: 'perf' }, { n: 'Garras', a: 7, d: '2d8+5', t: 'cort' }], ouro: '0',
    desc: 'Os elfos o criaram por capricho, num jardim, há mil anos. Ele nunca os perdoou, e não diferencia elfo de humano.' },
  srd_minotauro: { n: 'Minotauro', tipo: 'monstruosidade', nd: '3', ca: 14, pv: 76, m: [4, 0, 3, -2, 3, -1],
    ac: [{ n: 'Machado Grande', a: 6, d: '2d12+4', t: 'cort' }, { n: 'Investida', a: 6, d: '4d8+4', t: 'perf', c: ['caido', 1, 'for', 14], rec: 5 }], ouro: '2d10',
    desc: 'Conhece cada galeria das minas de condenados. Corre para matar como os outros correm para casa.' },
  srd_escorpiao_gigante: { n: 'Escorpião Gigante', tipo: 'fera', nd: '3', ca: 15, pv: 52, m: [2, 1, 2, -5, -1, -4], multi: ['Pinça', 'Pinça', 'Ferrão'],
    ac: [{ n: 'Pinça', a: 4, d: '1d8+2', t: 'cont', c: ['contido', 2, 'for', 12] }, { n: 'Ferrão', a: 4, d: '1d10+2', t: 'perf', x: [{ d: '3d10', t: 'ven' }] }], ouro: '0',
    desc: 'Dorme sob a areia vitrificada de Sahrim. Quando acorda, o ferrão chega antes do barulho.' },
  srd_cao_infernal: { n: 'Cão Infernal', tipo: 'corruptor', nd: '3', ca: 15, pv: 45, m: [3, 1, 2, -2, 1, -2], imu: ['fogo'], matilha: 1,
    ac: [{ n: 'Mordida', a: 5, d: '1d8+3', t: 'perf', x: [{ d: '2d6', t: 'fogo' }] }, { n: 'Sopro de Fogo', sv: 'des', cd: 12, d: '6d6', t: 'fogo', meia: 1, alvos: 2, rec: 5 }], ouro: '0',
    desc: 'Os cães de caça de Qal-Vitra queimaram junto com os donos. Ficaram as brasas no lugar dos olhos e a fumaça na garganta.' },
  srd_diabo_barbado: { n: 'Diabo Barbado', tipo: 'corruptor', nd: '3', ca: 13, pv: 52, m: [3, 2, 2, -1, 0, 0], res: ['frio', 'cort', 'perf', 'cont'], imu: ['fogo', 'ven'], cimu: ['envenenado'],
    multi: ['Barba', 'Glaive'],
    ac: [{ n: 'Barba', a: 5, d: '1d8+2', t: 'perf', c: ['envenenado', 3, 'con', 12] }, { n: 'Glaive', a: 5, d: '1d10+3', t: 'cort' }], ouro: '2d10',
    desc: 'Onde se jura em vão, ele aparece para cobrar. Em Durnhal nunca falta serviço.' },

  srd_fantasma: { n: 'Fantasma', tipo: 'morto-vivo', nd: '4', ca: 11, pv: 45, m: [-2, 1, 0, 0, 1, 3], res: ['acido', 'fogo', 'raio', 'trov', 'cort', 'perf', 'cont'], imu: ['frio', 'necro', 'ven'],
    cimu: ['dominado', 'amedrontado', 'contido', 'afogando', 'paralisado', 'envenenado', 'caido'],
    ac: [{ n: 'Toque Definhante', a: 5, d: '4d6+3', t: 'necro' }, { n: 'Semblante Horrendo', sv: 'sab', cd: 13, alvos: 99, c: ['amedrontado', 2], rec: 6 },
      { n: 'Possessão', sv: 'car', cd: 13, alvos: 1, c: ['dominado', 3, 'car', 13], rec: 6 }], ouro: '2d10',
    desc: 'Alguém que morreu com uma coisa por fazer e ainda não aceitou que a coisa já não importa a mais ninguém.' },
  srd_homem_javali: { n: 'Homem-Javali', tipo: 'humanoide', nd: '4', ca: 11, pv: 78, m: [3, 0, 2, 0, 0, -1], res: ['cort', 'perf', 'cont'], fort: 1, multi: ['Malho', 'Presas'],
    /* aprox.: Implacável (fica com 1 PV uma vez) vira a fortitude do motor */
    ac: [{ n: 'Malho', a: 5, d: '2d6+3', t: 'cont' }, { n: 'Presas', a: 5, d: '2d6+3', t: 'cort' }], ouro: '3d10',
    desc: 'Um porqueiro da Terra Magra que provou carne de gente num inverno ruim. A maldição só deu forma ao que ele já era.' },
  srd_ettin: { n: 'Ettin', tipo: 'gigante', nd: '4', ca: 12, pv: 85, m: [5, -1, 3, -2, 0, -1], multi: ['Machado de Batalha', 'Maça-Estrela'],
    ac: [{ n: 'Machado de Batalha', a: 7, d: '2d8+5', t: 'cort' }, { n: 'Maça-Estrela', a: 7, d: '2d8+5', t: 'perf' }], ouro: '3d10',
    desc: 'Duas cabeças que se odeiam e um corpo que obedece às duas. Só concordam numa coisa: vocês.' },
  srd_chuul: { n: 'Chuul', tipo: 'aberracao', nd: '4', ca: 16, pv: 93, m: [4, 0, 3, -3, 0, -3], imu: ['ven'], cimu: ['envenenado'], multi: ['Pinça', 'Pinça'],
    ac: [{ n: 'Pinça', a: 6, d: '2d6+4', t: 'cont', c: ['contido', 2, 'for', 14] }, { n: 'Tentáculos', sv: 'con', cd: 13, alvos: 1, c: ['paralisado', 2, 'con', 13], rec: 4 }], ouro: '2d10',
    desc: 'Pinças de caranguejo e tentáculos que paralisam. Guarda o fundo do mar como um cão guarda um túmulo.' },
  srd_lodo_negro: { n: 'Lodo Negro', tipo: 'gosma', nd: '4', ca: 7, pv: 85, m: [3, -3, 3, -5, -2, -5], imu: ['acido', 'frio', 'raio', 'cort'],
    cimu: ['cego', 'dominado', 'amedrontado', 'caido'],
    ac: [{ n: 'Pseudópode', a: 5, d: '1d6+3', t: 'cont', x: [{ d: '4d8', t: 'acido' }] }], ouro: '0',
    desc: 'No fundo das Fossas, a cal e os mortos viraram uma coisa só. Dissolve carne, couro e madeira, e não tem pressa nenhuma.' },
  srd_lamia: { n: 'Lâmia', tipo: 'monstruosidade', nd: '4', ca: 13, pv: 97, m: [3, 1, 2, 2, 2, 3], multi: ['Garras', 'Adaga'],
    ac: [{ n: 'Garras', a: 5, d: '2d10+3', t: 'cort' }, { n: 'Adaga', a: 5, d: '1d4+3', t: 'perf' }, { n: 'Encanto', sv: 'sab', cd: 13, alvos: 1, c: ['dominado', 2, 'sab', 13], rec: 5, magia: 1 }], ouro: '4d10',
    desc: 'Metade mulher, metade leoa, rainha de oásis que não existem. Os que pagaram tributo demais a seguem sorrindo até o fim.' }
});

/* ---------- ND 5 e 6 ---------- */
Object.assign(BEST, {
  srd_cria_vampirica: { n: 'Cria Vampírica', tipo: 'morto-vivo', nd: '5', ca: 15, pv: 82, m: [3, 3, 3, 0, 0, 1], res: ['necro', 'cort', 'perf', 'cont'], regen: 10, drena: 0.3,
    /* aprox.: a mordida que devolve PV vira drena 0,3; a regeneração para com fogo ou ácido (no SRD, com radiante) */
    multi: ['Garras', 'Mordida'],
    ac: [{ n: 'Garras', a: 6, d: '2d4+3', t: 'cort', c: ['contido', 1, 'for', 13] }, { n: 'Mordida', a: 6, d: '1d6+3', t: 'perf', x: [{ d: '2d6', t: 'necro' }] }], ouro: '3d10',
    desc: 'Um servo que o vampiro bebeu e não deixou morrer. Obedece com fome e sem nenhuma esperança.' },
  srd_gladiador: { n: 'Gladiador', tipo: 'humanoide', nd: '5', ca: 16, pv: 112, m: [4, 2, 3, 0, 1, 2], multi: ['Lança', 'Lança', 'Golpe de Escudo'],
    ac: [{ n: 'Lança', a: 7, d: '2d6+4', t: 'perf' }, { n: 'Golpe de Escudo', a: 7, d: '2d4+4', t: 'cont', c: ['caido', 1, 'for', 15] }], ouro: '4d10',
    desc: 'O povo do Acampamento Rubro paga para ver gente morrer devagar. Ele é muito bom em fazer devagar.' },
  srd_gigante_colina: { n: 'Gigante da Colina', tipo: 'gigante', nd: '5', ca: 13, pv: 105, m: [5, -1, 4, -3, -1, -2], multi: ['Clava Grande', 'Clava Grande'],
    ac: [{ n: 'Clava Grande', a: 8, d: '3d8+5', t: 'cont' }, { n: 'Pedra', a: 8, d: '3d10+5', t: 'cont', dist: 1, rec: 5 }], ouro: '4d10',
    desc: 'Burro, enorme e sempre com fome. As aldeias da fronteira pagam tributo a ele em bois e, quando faltam bois, em gente.' },
  srd_elemental_fogo: { n: 'Elemental do Fogo', tipo: 'elemental', nd: '5', ca: 13, pv: 102, m: [0, 3, 3, -2, 0, -2], res: ['cort', 'perf', 'cont'], imu: ['fogo', 'ven'],
    cimu: ['envenenado', 'contido', 'afogando', 'paralisado', 'caido', 'adormecido'], multi: ['Toque', 'Toque'],
    ac: [{ n: 'Toque', a: 6, d: '2d6+3', t: 'fogo', c: ['queimando', 2] }], ouro: '0',
    desc: 'O fogo de Qal-Vitra queima há trezentos anos. Às vezes ele se levanta e sai andando.' },
  srd_elemental_terra: { n: 'Elemental da Terra', tipo: 'elemental', nd: '5', ca: 17, pv: 126, m: [5, -1, 5, -3, 0, -3], vul: ['trov'], res: ['cort', 'perf', 'cont'], imu: ['ven'],
    cimu: ['envenenado', 'paralisado', 'adormecido'], multi: ['Pancada', 'Pancada'],
    ac: [{ n: 'Pancada', a: 8, d: '2d8+5', t: 'cont' }], ouro: '0',
    desc: 'A montanha acordou com raiva de tanto ser cavada. Ainda leva pedaços de mineiro presos na pedra do corpo.' },
  srd_elemental_agua: { n: 'Elemental da Água', tipo: 'elemental', nd: '5', ca: 14, pv: 114, m: [4, 2, 4, -3, 0, -1], res: ['acido', 'cort', 'perf', 'cont'], imu: ['ven'],
    cimu: ['envenenado', 'contido', 'afogando', 'paralisado', 'caido', 'adormecido'], multi: ['Pancada', 'Pancada'],
    ac: [{ n: 'Pancada', a: 7, d: '2d8+4', t: 'cont' }, { n: 'Engolfar', sv: 'for', cd: 15, d: '2d8+4', t: 'cont', alvos: 2, c: ['afogando', 2, 'for', 14], rec: 4 }], ouro: '0',
    desc: 'Uma onda que não voltou para o mar. Leva quem pega e só devolve o que boia.' },
  srd_salamandra: { n: 'Salamandra', tipo: 'elemental', nd: '5', ca: 15, pv: 90, m: [4, 2, 2, 0, 0, 1], vul: ['frio'], res: ['cort', 'perf', 'cont'], imu: ['fogo'], multi: ['Lança', 'Cauda'],
    ac: [{ n: 'Lança', a: 7, d: '2d6+4', t: 'perf', x: [{ d: '1d6', t: 'fogo' }] }, { n: 'Cauda', a: 7, d: '2d6+4', t: 'cont', x: [{ d: '2d6', t: 'fogo' }], c: ['contido', 2, 'for', 14] }], ouro: '2d10',
    desc: 'Serpente de fogo com braços de homem e uma lança em brasa. Nada nas ruas derretidas de Qal-Vitra como peixe em rio.' },
  srd_bruxa_noite: { n: 'Bruxa da Noite', tipo: 'corruptor', nd: '5', ca: 17, pv: 112, m: [4, 2, 3, 3, 2, 3], res: ['frio', 'fogo', 'cort', 'perf', 'cont'], cimu: ['dominado'],
    /* aprox.: Sono sem salvaguarda no SRD; aqui com salvaguarda de SAB */
    ac: [{ n: 'Garras', a: 7, d: '2d8+4', t: 'cort' }, { n: 'Mísseis Mágicos', auto: 1, d: '3d4+3', t: 'ener', rec: 4, magia: 1 },
      { n: 'Sono', sv: 'sab', cd: 14, alvos: 2, c: ['adormecido', 2], rec: 6, magia: 1 }], ouro: '4d10',
    desc: 'Senta no peito de quem dorme e bebe os sonhos até sobrar só o medo. Em Brumafunda, ninguém dorme sozinho.' },
  srd_otyugh: { n: 'Otyugh', tipo: 'aberracao', nd: '5', ca: 14, pv: 114, m: [3, 0, 4, -2, 1, -2], multi: ['Mordida', 'Tentáculo', 'Tentáculo'],
    ac: [{ n: 'Mordida', a: 6, d: '2d8+3', t: 'perf', c: ['envenenado', 3, 'con', 15] }, { n: 'Tentáculo', a: 6, d: '1d8+3', t: 'cont', x: [{ d: '1d8', t: 'perf' }], c: ['contido', 2, 'for', 13] },
      { n: 'Golpe de Tentáculos', sv: 'con', cd: 14, d: '2d6+3', t: 'cont', meia: 1, alvos: 2, c: ['atordoado', 1], rec: 5 }], ouro: '2d10',
    desc: 'Vive no fundo das valas comuns do Vale e come o que o Império joga lá dentro. Nunca passou fome.' },
  srd_golem_carne: { n: 'Golem de Carne', tipo: 'constructo', nd: '5', ca: 9, pv: 93, m: [4, -1, 4, -2, 0, -3], res: ['cort', 'perf', 'cont'], imu: ['raio', 'ven'],
    cimu: ['dominado', 'amedrontado', 'paralisado', 'envenenado'], multi: ['Pancada', 'Pancada'],
    ac: [{ n: 'Pancada', a: 7, d: '2d8+4', t: 'cont' }], ouro: '0',
    desc: 'Costurado com pedaços de cinco ou seis mortos por um médico do Lazareto que queria provar uma teoria. Provou.' },
  srd_monte_rastejante: { n: 'Monte Rastejante', tipo: 'planta', nd: '5', ca: 15, pv: 136, m: [4, -1, 3, -3, 0, -3], res: ['frio', 'fogo'], imu: ['raio'], cimu: ['cego'],
    /* aprox.: Engolfar (quando os dois golpes acertam) vira afogando no segundo golpe */
    multi: ['Pancada', 'Pancada Envolvente'],
    ac: [{ n: 'Pancada', a: 7, d: '2d8+4', t: 'cont' }, { n: 'Pancada Envolvente', a: 7, d: '2d8+4', t: 'cont', c: ['afogando', 2, 'for', 14] }], ouro: '1d10',
    desc: 'Um monte de lodo, raízes e restos que se arrasta pelo brejo e abraça o que encontra até a coisa parar de se mexer.' },
  srd_gorgona: { n: 'Górgona', tipo: 'monstruosidade', nd: '5', ca: 19, pv: 114, m: [5, 0, 4, -4, 1, -2],
    /* aprox.: a Investida Pisoteante entra como chance de derrubar na chifrada */
    ac: [{ n: 'Chifrada', a: 8, d: '2d12+5', t: 'perf', c: ['caido', 1, 'for', 16] }, { n: 'Sopro Petrificante', sv: 'con', cd: 13, alvos: 3, c: ['paralisado', 2, 'con', 13], rec: 5 }], ouro: '0',
    desc: 'Um touro de placas de ferro que bufa uma névoa que endurece a carne. Os ferreiros de Durnhal juram que ele foi forjado, não nascido.' },

  srd_mamute: { n: 'Mamute', tipo: 'fera', nd: '6', ca: 13, pv: 126, m: [7, -1, 5, -4, 0, -2],
    ac: [{ n: 'Presas', a: 10, d: '4d8+7', t: 'perf' }, { n: 'Investida Esmagadora', a: 10, d: '4d8+7', t: 'perf', c: ['caido', 1, 'for', 18], rec: 5 }], ouro: '0',
    desc: 'Uma montanha de pelo e presas que atravessa o Ermo Branco sem olhar para baixo. O que fica embaixo não importa.' },
  srd_quimera: { n: 'Quimera', tipo: 'monstruosidade', nd: '6', ca: 14, pv: 114, m: [4, 0, 4, -4, 2, 0], multi: ['Mordida', 'Chifres', 'Garras'],
    ac: [{ n: 'Mordida', a: 7, d: '2d6+4', t: 'perf' }, { n: 'Chifres', a: 7, d: '1d12+4', t: 'cont' }, { n: 'Garras', a: 7, d: '2d6+4', t: 'cort' },
      { n: 'Sopro de Fogo', sv: 'des', cd: 15, d: '7d8', t: 'fogo', meia: 1, alvos: 3, rec: 5 }], ouro: '3d10',
    desc: 'Leão, bode e dragão costurados por uma vontade que ninguém quer conhecer. As três cabeças brigam por cada pedaço.' },
  srd_medusa: { n: 'Medusa', tipo: 'monstruosidade', nd: '6', ca: 15, pv: 127, m: [0, 2, 3, 1, 1, 2], multi: ['Cabelo de Serpentes', 'Espada Curta', 'Espada Curta'],
    aura: { n: 'Olhar Petrificante', sv: 'con', cd: 14, c: ['contido', 1] },
    ac: [{ n: 'Cabelo de Serpentes', a: 5, d: '1d4+2', t: 'perf', x: [{ d: '4d6', t: 'ven' }] }, { n: 'Espada Curta', a: 5, d: '1d6+2', t: 'perf' }], ouro: '5d10',
    desc: 'Quem a encara vira estátua para o jardim dela. Em Sahrim há quem jure que os espelhos foram inventados por sua causa.' },
  srd_serpe: { n: 'Serpe', tipo: 'dragao', nd: '6', ca: 13, pv: 110, m: [4, 0, 3, -3, 1, -2], multi: ['Mordida', 'Ferrão'],
    ac: [{ n: 'Mordida', a: 7, d: '2d6+4', t: 'perf' }, { n: 'Ferrão', a: 7, d: '2d6+4', t: 'perf', x: [{ d: '5d6', t: 'ven' }] }], ouro: '3d10',
    desc: 'Parente pobre dos dragões: só dentes, asas e um ferrão que mata devagar e com muita dor.' },
  srd_vrock: { n: 'Vrock', tipo: 'corruptor', nd: '6', ca: 15, pv: 104, m: [3, 2, 4, -1, 1, -1], res: ['frio', 'fogo', 'raio', 'cort', 'perf', 'cont'], imu: ['ven'], cimu: ['envenenado'],
    multi: ['Bico', 'Garras'],
    ac: [{ n: 'Bico', a: 6, d: '2d6+3', t: 'perf' }, { n: 'Garras', a: 6, d: '2d10+3', t: 'cort' },
      { n: 'Esporos', sv: 'con', cd: 14, d: '1d10', t: 'ven', alvos: 3, c: ['envenenado', 2, 'con', 14], rec: 6 },
      { n: 'Guincho Atordoante', sv: 'con', cd: 14, alvos: 99, c: ['atordoado', 1], rec: 7 }], ouro: '3d10',
    desc: 'Abutre do tamanho de um homem, que dança sobre os mortos da Planície Rubra e grita para que nenhum deles descanse.' },
  srd_dragao_branco_jovem: { n: 'Dragão Branco Jovem', tipo: 'dragao', nd: '6', ca: 17, pv: 133, m: [4, 0, 4, -2, 0, 1], imu: ['frio'], multi: ['Mordida', 'Garra', 'Garra'],
    ac: [{ n: 'Mordida', a: 7, d: '2d10+4', t: 'perf', x: [{ d: '1d8', t: 'frio' }] }, { n: 'Garra', a: 7, d: '2d6+4', t: 'cort' },
      { n: 'Sopro Gélido', sv: 'con', cd: 15, d: '10d8', t: 'frio', meia: 1, alvos: 3, rec: 5 }], ouro: '8d10',
    desc: 'Ainda jovem e já cruel. Guarda os mortos congelados do Ermo como troféus e conversa com eles à noite.' }
});

/* ---------- ND 7 a 15 ---------- */
Object.assign(BEST, {
  srd_gigante_pedra: { n: 'Gigante de Pedra', tipo: 'gigante', nd: '7', ca: 17, pv: 126, m: [6, 2, 5, 0, 1, -1], multi: ['Clava Grande', 'Clava Grande'],
    ac: [{ n: 'Clava Grande', a: 9, d: '3d8+6', t: 'cont' }, { n: 'Pedra', a: 9, d: '4d10+6', t: 'cont', dist: 1, c: ['caido', 1, 'for', 17], rec: 5 }], ouro: '5d10',
    desc: 'Calado como as montanhas de Durnhal. Atira rochas com a calma de quem semeia.' },
  srd_oni: { n: 'Oni', tipo: 'gigante', nd: '7', ca: 16, pv: 110, m: [4, 0, 3, 2, 1, 2], regen: 10, multi: ['Glaive', 'Glaive'],
    /* aprox.: a regeneração do oni não para com nada no SRD; no motor para com fogo ou ácido */
    ac: [{ n: 'Glaive', a: 7, d: '2d10+4', t: 'cort' }, { n: 'Cone de Frio', sv: 'con', cd: 13, d: '8d8', t: 'frio', meia: 1, alvos: 3, rec: 7, magia: 1 },
      { n: 'Enfeitiçar Pessoa', sv: 'sab', cd: 13, alvos: 1, c: ['dominado', 2, 'sab', 13], rec: 7, magia: 1 }], ouro: '6d10',
    desc: 'Um ogro que aprendeu magia e boas maneiras. Pede abrigo com voz de viajante e come a família que o abrigou.' },
  srd_guardiao_escudo: { n: 'Guardião-Escudo', tipo: 'constructo', nd: '7', ca: 17, pv: 142, m: [4, -1, 4, -2, 0, -4], imu: ['ven'], regen: 10,
    cimu: ['dominado', 'amedrontado', 'paralisado', 'envenenado'], multi: ['Punho', 'Punho'],
    ac: [{ n: 'Punho', a: 7, d: '2d6+4', t: 'cont' }], ouro: '0',
    desc: 'Um constructo feito para proteger um único dono. O dono morreu há cem anos; ele continua protegendo o corpo.' },
  srd_dragao_negro_jovem: { n: 'Dragão Negro Jovem', tipo: 'dragao', nd: '7', ca: 18, pv: 127, m: [4, 2, 3, 1, 0, 2], imu: ['acido'], multi: ['Mordida', 'Garra', 'Garra'],
    ac: [{ n: 'Mordida', a: 7, d: '2d10+4', t: 'perf', x: [{ d: '1d8', t: 'acido' }] }, { n: 'Garra', a: 7, d: '2d6+4', t: 'cort' },
      { n: 'Sopro Ácido', sv: 'des', cd: 14, d: '11d8', t: 'acido', meia: 1, alvos: 2, rec: 5 }], ouro: '8d10',
    desc: 'Cospe ácido e mora no brejo mais fundo, entre ossos derretidos. Gosta do cheiro de quem tenta fugir.' },

  srd_gigante_gelo: { n: 'Gigante do Gelo', tipo: 'gigante', nd: '8', ca: 15, pv: 138, m: [6, -1, 5, -1, 0, 1], imu: ['frio'], multi: ['Machado Grande', 'Machado Grande'],
    ac: [{ n: 'Machado Grande', a: 9, d: '3d12+6', t: 'cort' }, { n: 'Pedra', a: 9, d: '4d10+6', t: 'cont', dist: 1, rec: 5 }], ouro: '6d10',
    desc: 'Desce do norte quando o inverno descansa. Sorri ao ver as aldeias pequenas, como quem vê uma despensa cheia.' },
  srd_assassino: { n: 'Assassino', tipo: 'humanoide', nd: '8', ca: 15, pv: 78, m: [0, 3, 2, 1, 0, 0], res: ['ven'], multi: ['Golpe Furtivo', 'Espada Curta'],
    /* aprox.: 7d6 de veneno com metade na salvaguarda viram 5d6; o Ataque Furtivo (4d6) entra no primeiro golpe */
    ac: [{ n: 'Golpe Furtivo', a: 6, d: '1d6+3', t: 'perf', x: [{ d: '5d6', t: 'ven' }, { d: '4d6', t: 'perf' }] }, { n: 'Espada Curta', a: 6, d: '1d6+3', t: 'perf', x: [{ d: '5d6', t: 'ven' }] }], ouro: '6d10',
    desc: 'Os impérios negam que o contratam. Os mortos não negam nada.' },
  srd_hidra: { n: 'Hidra', tipo: 'monstruosidade', nd: '8', ca: 15, pv: 172, m: [5, 1, 5, -4, 0, -2], multi: ['Mordida', 'Mordida', 'Mordida', 'Mordida', 'Mordida'],
    ac: [{ n: 'Mordida', a: 8, d: '1d10+5', t: 'perf' }], ouro: '5d10',
    desc: 'Cinco cabeças e fome para dez. Nos recifes, os pescadores contam as cabeças de longe para saber se ainda dá tempo de fugir.' },
  srd_diabo_correntes: { n: 'Diabo das Correntes', tipo: 'corruptor', nd: '8', ca: 16, pv: 85, m: [4, 2, 4, 0, 1, 2], res: ['frio', 'cort', 'perf', 'cont'], imu: ['fogo', 'ven'], cimu: ['envenenado'],
    multi: ['Corrente', 'Corrente'],
    ac: [{ n: 'Corrente', a: 8, d: '2d6+4', t: 'cort', c: ['contido', 2, 'for', 14] }, { n: 'Máscara Perturbadora', sv: 'sab', cd: 14, alvos: 1, c: ['amedrontado', 2], rec: 5 }], ouro: '4d10',
    desc: 'O barulho de correntes que o vento traz pelas estradas de Durnhal nem sempre vem das gaiolas dos postes.' },
  srd_dragao_verde_jovem: { n: 'Dragão Verde Jovem', tipo: 'dragao', nd: '8', ca: 18, pv: 136, m: [4, 1, 3, 3, 1, 2], imu: ['ven'], cimu: ['envenenado'], multi: ['Mordida', 'Garra', 'Garra'],
    ac: [{ n: 'Mordida', a: 7, d: '2d10+4', t: 'perf', x: [{ d: '2d6', t: 'ven' }] }, { n: 'Garra', a: 7, d: '2d6+4', t: 'cort' },
      { n: 'Sopro Venenoso', sv: 'con', cd: 14, d: '12d6', t: 'ven', meia: 1, alvos: 3, rec: 5 }], ouro: '10d10',
    desc: 'Mentiroso, paciente e venenoso. Faz amizade com as aldeias de Aelvarin só para escolher melhor quem come primeiro.' },

  srd_gigante_fogo: { n: 'Gigante do Fogo', tipo: 'gigante', nd: '9', ca: 18, pv: 162, m: [7, -1, 6, 0, 2, 1], imu: ['fogo'], multi: ['Espada Grande', 'Espada Grande'],
    ac: [{ n: 'Espada Grande', a: 11, d: '6d6+7', t: 'cort' }, { n: 'Pedra', a: 11, d: '4d10+7', t: 'cont', dist: 1, rec: 5 }], ouro: '8d10',
    desc: 'Forjador de armas e de guerras. Desce às ruas de Qal-Vitra para buscar o ferro que o incêndio derreteu.' },
  srd_glabrezu: { n: 'Glabrezu', tipo: 'corruptor', nd: '9', ca: 17, pv: 157, m: [5, 2, 5, 4, 3, 3], res: ['frio', 'fogo', 'raio', 'cort', 'perf', 'cont'], imu: ['ven'], cimu: ['envenenado'],
    multi: ['Pinça', 'Pinça', 'Punho', 'Punho'],
    /* aprox.: Confusão vira incapacitado por uma rodada */
    ac: [{ n: 'Pinça', a: 9, d: '2d10+5', t: 'cont', c: ['contido', 2, 'for', 15] }, { n: 'Punho', a: 9, d: '2d4+2', t: 'cont' },
      { n: 'Confusão', sv: 'sab', cd: 16, alvos: 3, c: ['incapacitado', 1], rec: 7, magia: 1 },
      { n: 'Palavra de Poder Atordoar', sv: 'con', cd: 16, alvos: 1, c: ['atordoado', 2, 'con', 16], rec: 7, magia: 1 }], ouro: '8d10',
    desc: 'Oferece aos desesperados exatamente o que eles pedem. Os Pilares de Vaelmor conhecem bem esse tipo de oferta.' },
  srd_dragao_azul_jovem: { n: 'Dragão Azul Jovem', tipo: 'dragao', nd: '9', ca: 18, pv: 152, m: [5, 0, 4, 2, 1, 3], imu: ['raio'], multi: ['Mordida', 'Garra', 'Garra'],
    ac: [{ n: 'Mordida', a: 9, d: '2d10+5', t: 'perf', x: [{ d: '1d10', t: 'raio' }] }, { n: 'Garra', a: 9, d: '2d6+5', t: 'cort' },
      { n: 'Sopro Relampejante', sv: 'des', cd: 16, d: '10d10', t: 'raio', meia: 1, alvos: 2, rec: 5 }], ouro: '10d10',
    desc: 'Faz a areia cantar na tempestade e o raio cair duas vezes no mesmo lugar. Cobra pedágio das caravanas em água.' },
  srd_arvore_ancia: { n: 'Árvore Anciã', tipo: 'planta', nd: '9', ca: 16, pv: 138, m: [6, -1, 5, 1, 3, 1], vul: ['fogo'], res: ['cont', 'perf'], multi: ['Pancada', 'Pancada'],
    ac: [{ n: 'Pancada', a: 10, d: '3d6+6', t: 'cont' }, { n: 'Rocha', a: 10, d: '4d10+6', t: 'cont', dist: 1, rec: 5 },
      { n: 'Despertar Árvores', inv: [['arvore_desperta', 2]], rec: 7 }], ouro: '2d10',
    desc: 'Viu Aelvarin nascer e ajudou a erguer o Bosque dos Enforcados. Fala devagar e não esquece nenhum machado.' },

  srd_aboleth: { n: 'Aboleth', tipo: 'aberracao', nd: '10', ca: 17, pv: 135, m: [5, -1, 2, 4, 2, 4], lend: 3, multi: ['Tentáculo', 'Tentáculo', 'Tentáculo'],
    /* aprox.: a doença da pele vira envenenado; as ações lendárias usam o tentáculo */
    ac: [{ n: 'Tentáculo', a: 9, d: '2d6+5', t: 'cont', c: ['envenenado', 3, 'con', 14] }, { n: 'Cauda', a: 9, d: '3d6+5', t: 'cont', rec: 4 },
      { n: 'Escravizar', sv: 'sab', cd: 14, alvos: 1, c: ['dominado', 3, 'sab', 14], rec: 5, magia: 1 }], ouro: '10d10',
    desc: 'Habita o fundo do Mar Cinzento e lembra do Primeiro Mundo, de antes do Corte. Escraviza quem chega perto para ter quem o escute.' },
  srd_dragao_vermelho_jovem: { n: 'Dragão Vermelho Jovem', tipo: 'dragao', nd: '10', ca: 18, pv: 178, m: [6, 0, 5, 2, 0, 4], imu: ['fogo'], multi: ['Mordida', 'Garra', 'Garra'],
    ac: [{ n: 'Mordida', a: 10, d: '2d10+6', t: 'perf', x: [{ d: '1d6', t: 'fogo' }] }, { n: 'Garra', a: 10, d: '2d6+6', t: 'cort' },
      { n: 'Sopro de Fogo', sv: 'des', cd: 17, d: '16d6', t: 'fogo', meia: 1, alvos: 3, rec: 5 }], ouro: '12d10',
    desc: 'Atraído pelo fogo que nunca apaga, fez ninho nas ruínas de Qal-Vitra. Conta o ouro derretido como quem conta ovelhas.' },
  srd_remorhaz: { n: 'Remorhaz', tipo: 'monstruosidade', nd: '11', ca: 17, pv: 195, m: [7, 1, 5, -3, 0, -3], imu: ['frio', 'fogo'],
    /* aprox.: o corpo em brasa (3d10 em quem o toca) e o engolir não são modelados */
    ac: [{ n: 'Mordida', a: 11, d: '6d10+7', t: 'perf', x: [{ d: '3d6', t: 'fogo' }], c: ['contido', 2, 'for', 17] }], ouro: '0',
    desc: 'Um verme de gelo com as costas em brasa. Derrete o lago congelado por baixo e sobe para comer quem estava de pé em cima.' },
  srd_arquimago: { n: 'Arquimago', tipo: 'humanoide', nd: '12', ca: 15, pv: 99, m: [0, 2, 1, 5, 2, 3], res: ['cort', 'perf', 'cont'], imu: ['psi'], cimu: ['dominado'],
    /* CA 15 e resistências da Armadura Arcana, Pele de Pedra e Mente Vazia, que ele conjura antes da luta */
    ac: [{ n: 'Raio de Fogo', a: 9, d: '4d10', t: 'fogo', dist: 1, magia: 1 }, { n: 'Cone de Frio', sv: 'con', cd: 17, d: '8d8', t: 'frio', meia: 1, alvos: 3, rec: 5, magia: 1 },
      { n: 'Relâmpago', sv: 'des', cd: 17, d: '8d6', t: 'raio', meia: 1, alvos: 2, rec: 4, magia: 1 }, { n: 'Banimento', sv: 'car', cd: 17, alvos: 1, c: ['banido', 2], rec: 6, magia: 1 }], ouro: '10d10',
    desc: 'Estudou a vida inteira para entender a Morte partida. Entendeu, e concluiu que os outros são ingredientes.' },
  srd_vampiro: { n: 'Vampiro', tipo: 'morto-vivo', nd: '13', ca: 16, pv: 144, m: [4, 4, 4, 3, 2, 4], res: ['necro', 'cort', 'perf', 'cont'], regen: 20, drena: 0.2, lend: 3,
    /* aprox.: a mordida que devolve PV vira drena 0,2 (o motor drena de todo golpe, até dos lendários, e no SRD só a mordida cura);
       a regeneração para com fogo ou ácido (no SRD, com radiante ou água corrente) */
    multi: ['Golpe Desarmado', 'Mordida'],
    ac: [{ n: 'Golpe Desarmado', a: 9, d: '1d8+4', t: 'cont' }, { n: 'Mordida', a: 9, d: '1d6+4', t: 'perf', x: [{ d: '3d6', t: 'necro' }] },
      { n: 'Encanto', sv: 'sab', cd: 17, alvos: 1, c: ['dominado', 2, 'sab', 17], rec: 5, magia: 1 }, { n: 'Filhos da Noite', inv: [['lobo', 3]], rec: 7 }], ouro: '12d10',
    desc: 'Um nobre que fez o próprio pacto com a Morte quebrada. Não envelhece, não perdoa e não tem pressa.' },
  srd_senhor_mumias: { n: 'Senhor das Múmias', tipo: 'morto-vivo', nd: '15', ca: 17, pv: 97, m: [4, 0, 3, 0, 4, 3], vul: ['fogo'], res: ['cort', 'perf', 'cont'], imu: ['necro', 'ven'],
    cimu: ['dominado', 'amedrontado', 'paralisado', 'envenenado'], lend: 3, multi: ['Punho Podre', 'Olhar Terrível'],
    /* aprox.: a podridão de múmia vira faminto; Palavra Blasfema (ação lendária) vira ação de recarga */
    ac: [{ n: 'Punho Podre', a: 9, d: '3d6+4', t: 'cont', x: [{ d: '6d6', t: 'necro' }], c: ['faminto', 10, 'con', 16] }, { n: 'Olhar Terrível', sv: 'sab', cd: 16, alvos: 1, c: ['amedrontado', 1] },
      { n: 'Palavra Blasfema', sv: 'con', cd: 16, alvos: 99, c: ['atordoado', 1], rec: 5 }, { n: 'Ferir', sv: 'con', cd: 17, d: '14d6', t: 'necro', meia: 1, alvos: 1, rec: 6, magia: 1 },
      { n: 'Praga de Insetos', sv: 'con', cd: 17, d: '4d10', t: 'perf', meia: 1, alvos: 3, rec: 5, magia: 1 }], ouro: '15d10',
    desc: 'Um rei apagado da história por Oth-Ammon, que se recusa a ser esquecido. Cada palavra que diz é uma maldição mais velha que os impérios.' }
});

/* ---------- Encontros novos nas regiões ----------
   Mesmo formato de REGIOES[reg].enc em js/mundo.js: { p: peso, g: [[monstro, qtd]], nv?: [mín, máx], se? }.
   As quantidades valem para 4 heróis no nível mínimo da entrada (cerca de "difícil"); o motor reorça cada encontro.
   Entradas de monstros baratos (abutres, hienas, insetos, dretches, armaduras, batedores, bruxa do mar) têm teto de nível: acima dele o
   orçamento empilharia sete ou oito deles, e o número de ataques pesa mais que o ND.
   O Vampiro (ND 13) e o Senhor das Múmias (ND 15) ficam fora das tabelas, para cenas escritas: o Senhor das Múmias passa
   do orçamento de qualquer grupo até o nível 10, e o Vampiro, mesmo cabendo no "mortal" de 4 heróis de nível 10,
   derruba o grupo em quase metade dos combates de teste, o que é demais para um encontro de estrada.
   Hoje o jogo carrega este arquivo logo depois de js/mundo.js e das partes dele (tools/ordem.js), com REGIOES pronto.
   Por isso aplicarEncSRD() acrescenta as entradas ao fim de cada tabela na hora; se um dia a ordem mudar e REGIOES
   ainda não existir, no navegador ela espera o DOMContentLoaded, quando todos os scripts já rodaram e antes de qualquer encontro. Só acrescenta,
   nunca apaga nem reordena, e não duplica se for chamada de novo. */
const ENC_SRD = {
  brumafunda: [
    { p: 1, g: [['srd_rato_gigante', 4]] }, { p: 1, g: [['srd_enxame_morcegos', 2], ['srd_estirge', 2]] },
    { p: 1, g: [['srd_gosma_cinzenta', 3]], nv: [2, 10] }, { p: 1, g: [['srd_crocodilo', 3]], nv: [2, 10] },
    { p: 1, g: [['srd_homem_lagarto', 3]], nv: [2, 10] }, { p: 1, g: [['srd_fogo_fatuo', 1]], nv: [2, 10] },
    { p: 1, g: [['srd_sapo_gigante', 2]], nv: [2, 10] }, { p: 1, g: [['srd_livido', 1], ['carnical', 1]], nv: [3, 10] },
    { p: 1, g: [['srd_bruxa_noite', 1]], nv: [5, 10] }, { p: 1, g: [['srd_monte_rastejante', 1]], nv: [5, 10] },
    { p: 1, g: [['troll', 1], ['srd_gosma_cinzenta', 2]], nv: [6, 10] }, { p: 1, g: [['srd_dragao_negro_jovem', 1]], nv: [8, 10] }
  ],
  vale_putrido: [
    { p: 1, g: [['srd_enxame_insetos', 3]], nv: [2, 4] }, { p: 1, g: [['srd_fungo_violeta', 2], ['zumbi_peste', 2]] }, { p: 1, g: [['srd_dretch', 4]], nv: [2, 3] },
    { p: 1, g: [['srd_homem_rato', 1], ['srd_rato_gigante', 4]], nv: [3, 10] }, { p: 1, g: [['srd_boca_gorgolejante', 1], ['zumbi_peste', 2]], nv: [3, 10] },
    { p: 1, g: [['srd_ogro_inquieto', 1], ['zumbi_peste', 2]], nv: [4, 10] }, { p: 1, g: [['srd_geleia_ocre', 2]], nv: [4, 10] },
    { p: 1, g: [['srd_otyugh', 1]], nv: [5, 10] }, { p: 1, g: [['srd_lodo_negro', 1], ['srd_gosma_cinzenta', 2]], nv: [5, 10] },
    { p: 1, g: [['srd_golem_carne', 1]], nv: [5, 10] }, { p: 1, g: [['troll', 1]], nv: [5, 10] }, { p: 1, g: [['srd_dragao_negro_jovem', 1]], nv: [7, 10] }
  ],
  terra_magra: [
    { p: 2, g: [['srd_gnoll', 5]] }, { p: 1, g: [['srd_hiena_gigante', 2], ['srd_gnoll', 2]] }, { p: 1, g: [['srd_abutre_gigante', 3]], nv: [3, 4] },
    { p: 1, g: [['srd_ankheg', 2]] }, { p: 1, g: [['srd_cao_morte', 3]] }, { p: 1, g: [['srd_batedor', 2], ['srd_bruto', 2]] }, { p: 1, g: [['srd_mimico', 2]] },
    { p: 1, g: [['srd_ettin', 1]], nv: [4, 10] }, { p: 1, g: [['srd_homem_javali', 1], ['srd_gnoll', 2]], nv: [5, 10] },
    { p: 1, g: [['srd_gigante_colina', 1]], nv: [5, 10] }, { p: 1, g: [['srd_oni', 1]], nv: [7, 10] }
  ],
  cinzal: [
    { p: 2, g: [['srd_mefite_magma', 4], ['brasa_viva', 3]] }, { p: 1, g: [['srd_cao_infernal', 2], ['brasa_viva', 2]] },
    { p: 1, g: [['srd_salamandra', 1], ['srd_mefite_magma', 2]] }, { p: 1, g: [['srd_elemental_fogo', 1], ['inquieto_chamas', 1]] },
    { p: 1, g: [['srd_quimera', 1]], nv: [6, 10] }, { p: 1, g: [['srd_gigante_fogo', 1]], nv: [8, 10] }, { p: 1, g: [['srd_dragao_vermelho_jovem', 1]], nv: [9, 10] }
  ],
  sahrim: [
    { p: 2, g: [['srd_escorpiao_gigante', 1], ['escaravelho', 2]] }, { p: 1, g: [['srd_espiao', 2], ['srd_batedor', 2]], nv: [4, 7] },
    { p: 1, g: [['srd_basilisco', 2]], nv: [5, 10] }, { p: 1, g: [['srd_manticora', 2]], nv: [5, 10] }, { p: 1, g: [['srd_lamia', 1], ['bandido', 3]], nv: [5, 10] },
    { p: 1, g: [['srd_elemental_terra', 1]], nv: [5, 10] }, { p: 1, g: [['srd_medusa', 1]], nv: [6, 10] },
    { p: 1, g: [['srd_guardiao_escudo', 1]], nv: [7, 10] }, { p: 1, g: [['srd_dragao_azul_jovem', 1]], nv: [9, 10] }
  ],
  durnhal: [
    { p: 2, g: [['srd_guarda', 3], ['srd_mastim', 3]], se: { semFlag: 'imp_ferro_morto' } },
    { p: 1, g: [['srd_cavaleiro', 1], ['srd_guarda', 3]], nv: [4, 10], se: { semFlag: 'imp_ferro_morto' } },
    { p: 1, g: [['srd_nobre', 1], ['srd_guarda', 2], ['srd_mastim', 2]] }, { p: 1, g: [['srd_armadura_animada', 3]], nv: [3, 6] }, { p: 1, g: [['srd_cubo_gelatinoso', 2]] },
    { p: 1, g: [['srd_minotauro', 1], ['srd_esqueleto_minotauro', 1]], nv: [4, 10] }, { p: 1, g: [['srd_diabo_barbado', 2]], nv: [5, 10] },
    { p: 1, g: [['srd_gorgona', 1]], nv: [5, 10] }, { p: 1, g: [['srd_serpe', 1]], nv: [6, 10] }, { p: 1, g: [['srd_gigante_pedra', 1]], nv: [6, 10] },
    { p: 1, g: [['srd_diabo_correntes', 1]], nv: [7, 10] }
  ],
  aelvarin: [
    { p: 1, g: [['srd_urso_coruja', 1]] }, { p: 1, g: [['srd_serpente_venenosa', 3], ['aranha_gigante', 1]], nv: [3, 5] }, { p: 1, g: [['srd_bruxa_verde', 1], ['driade', 1]] },
    { p: 1, g: [['srd_acolito', 2], ['sacerdote_seiva', 1]], se: { semFlag: 'imp_vida_morto' } }, { p: 1, g: [['srd_lobisomem', 1], ['lobo', 3]], nv: [4, 10] },
    { p: 1, g: [['srd_urso_coruja', 2]], nv: [5, 10] }, { p: 1, g: [['srd_dragao_verde_jovem', 1]], nv: [8, 10] },
    { p: 1, g: [['srd_arvore_ancia', 1]], nv: [8, 10], se: { semFlag: 'imp_vida_morto' } }
  ],
  planicie_rubra: [
    { p: 1, g: [['srd_espada_voadora', 6]], nv: [3, 6] }, { p: 1, g: [['srd_esqueleto_cavalo', 2], ['esqueleto', 3]] }, { p: 1, g: [['srd_abutre_gigante', 3]], nv: [3, 4] },
    { p: 1, g: [['srd_hiena_gigante', 2]], nv: [3, 4] }, { p: 1, g: [['srd_furioso', 1], ['srd_batedor', 2]] }, { p: 1, g: [['srd_fantasma', 1]], nv: [4, 10] },
    { p: 1, g: [['srd_cavaleiro', 2]], nv: [5, 10] }, { p: 1, g: [['srd_gladiador', 1], ['srd_bruto', 1]], nv: [5, 10] }, { p: 1, g: [['srd_vrock', 1]], nv: [6, 10] }
  ],
  ermo_branco: [
    { p: 2, g: [['srd_urso_branco', 2]] }, { p: 1, g: [['srd_mefite_gelo', 4], ['lobo', 2]] }, { p: 1, g: [['srd_furioso', 2], ['lobo_atroz', 1]], nv: [5, 10] },
    { p: 1, g: [['srd_mamute', 1]], nv: [5, 10] }, { p: 1, g: [['srd_dragao_branco_jovem', 1]], nv: [6, 10] },
    { p: 1, g: [['srd_gigante_gelo', 1]], nv: [7, 10] }, { p: 1, g: [['srd_remorhaz', 1]], nv: [9, 10] }
  ],
  mares_cinzentas: [
    { p: 2, g: [['sahuagin', 3], ['srd_tubarao_cacador', 2]] }, { p: 1, g: [['srd_merrow', 3]] }, { p: 1, g: [['srd_bruxa_mar', 1], ['afogado', 2]], nv: [5, 7] },
    { p: 1, g: [['srd_elemental_agua', 1], ['afogado', 1]] }, { p: 1, g: [['srd_chuul', 2]], nv: [6, 10] },
    { p: 1, g: [['srd_hidra', 1]], nv: [7, 10] }, { p: 1, g: [['srd_aboleth', 1]], nv: [8, 10] }
  ],
  limiar: [
    { p: 1, g: [['srd_fantasma', 3]] }, { p: 1, g: [['srd_cria_vampirica', 1], ['sepulcral', 2]] }, { p: 1, g: [['srd_glabrezu', 1]] },
    { p: 1, g: [['srd_assassino', 1], ['cultista', 3]] }, { p: 1, g: [['srd_diabo_correntes', 1], ['srd_dretch', 3]] },
    { p: 1, g: [['srd_arquimago', 1]], nv: [9, 10] }
  ]
};
function aplicarEncSRD() {
  if (typeof REGIOES === 'undefined') return false;
  if (aplicarEncSRD.feito) return true;
  for (const [reg, lista] of Object.entries(ENC_SRD)) if (REGIOES[reg] && Array.isArray(REGIOES[reg].enc)) REGIOES[reg].enc.push(...lista);
  aplicarEncSRD.feito = true;
  return true;
}
if (!aplicarEncSRD() && typeof document !== 'undefined' && document.readyState === 'loading' && document.addEventListener) document.addEventListener('DOMContentLoaded', aplicarEncSRD);
