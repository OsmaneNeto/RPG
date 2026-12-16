/* Crônicas de Vaelmor — bestiário, parte 3: o Seraphim e a corte dele (ids com prefixo ser_; o id do chefe é serafim).
   Mesmo formato de js/bestiario.js. m: modificadores [FOR, DES, CON, INT, SAB, CAR]; ac: ações; rec: recarga (d6 ≥ valor).
   Campos de exibição na ficha: tamanho, tend, desl, sentidos, idiomas, sv, per, tracos.
   Inspiração de regra no SRD 5.1 (CC BY 4.0): Dragão Dourado Ancião (asas e ações lendárias) e Hidra (Múltiplas
   Cabeças), adaptados ao motor de Vaelmor. Nomes, fatos (alinhados a docs/REINOS.md e js/culturas_4.js) e textos são
   originais.
   As regras que o motor não tem ficam em js/serafim.js:
   - cabecas: UM inimigo, com um corpo e três cabeças que são partes dele (CA e PV próprios). No turno, o corpo faz uma
     ação (as ações sem `cabeca`) e cada cabeça de pé faz a sua (as ações com `cabeca: id`). Cabeça a 0 PV cai; no fim
     da rodada volta com metade dos PV, tirados do corpo, a menos que esteja cega. As três caídas juntas matam o corpo.
   - fe: as congregações da Igreja da Luz Tripla (REINOS_BAIXO.sociedades.luz_tripla) que ainda rezam: cada flag de
     congregação quebrada que falta dá `regen` PV por turno; cada `resistPor` delas, uma resistência lendária (que vale
     também contra a cegueira das cabeças, de qualquer fonte).
   - revelacao: salvaguarda de SAB; quem falha se ajoelha (perde o turno) ou luta do lado dele por 1 rodada.
   - olhar: não funciona se a cabeça estiver cega. coro: o hino perde força com cada cabeça caída.
   - lendAc: ações lendárias das asas (custo 1 ou 2). semPalpebras / regenOlhos: as Rodas de Olhos.
   - improv: elementos do lugar no "Improvisar…". miraOlhos: aliado que mira quem ainda enxerga.
   Equilíbrio: chefe final para 4 heróis de nível 10 (semEscala: só o tamanho do grupo ajusta PV e dano). Conferido
   com tools/teste_serafim.js, 40 lutas por linha, nível 10: sem congregação rezando, o autoplay do smoke (só o corpo)
   vence 1 em 4 e o que usa a regra das cabeças (derruba, cega o toco) vence entre 1 em 3 e 1 em 2, e pouco mais de
   1 em 2 com os dois Mártires; com 3 congregações, entre 1 em 7 e 1 em 5; com as 7, 1 em 20 (1 em 6 com os Mártires).
   A luta da missão (2 Rodas) fica em 39 ou 40 de 40 no nível 7. */
'use strict';

/* as flags que as cenas de js/chefes.js marcam quando uma congregação é quebrada (uma por cidade secreta) */
const SER_CONGREGACOES = ['antro', 'natrao', 'kundavar', 'catabase', 'lanterna', 'cova', 'semdata'];
const SER_FE_FLAGS = SER_CONGREGACOES.map(c => 'ser_quebrada_' + c);
const SER_PALPEBRAS = ['Olhos Sem Pálpebras', 'Tem desvantagem nas salvaguardas contra ficar cega e não se livra da cegueira por salvaguarda; em compensação, a cegueira dura só até o fim do próximo turno (os olhos lacrimejam e abrem).'];

Object.assign(BEST, {
  serafim: {
    n: 'Seraphim', nArt: 'o Seraphim', tipo: 'celestial', tend: 'leal e mau', tamanho: 'imenso', nd: '16', ca: 19, pv: 150, m: [7, 2, 6, 5, 5, 6],
    sv: ['des', 'con', 'sab', 'car'], per: { percepcao: 17, intuicao: 11, religiao: 11, enganacao: 14 },
    desl: '12 m, voo 24 m', sentidos: 'visão verdadeira 36 m, visão no escuro 36 m, Percepção passiva 27',
    idiomas: 'todas as línguas em que alguém já rezou; canta em três vozes',
    titulos: ['o Grande Rei', 'o Anjo de Luz', 'o Falso Profeta'],
    res: ['fogo', 'frio', 'trov'], imu: ['ven'], cimu: ['amedrontado', 'dominado', 'adormecido', 'envenenado'],
    chefe: 1, semEscala: 1, lend: 2, lendNome: 'as seis asas', improv: ['areia', 'poeira', 'sol'],
    fe: { flags: SER_FE_FLAGS, regen: 2, resistPor: 2 },
    cabecas: [
      { id: 'canta', n: 'A Que Canta', epiteto: 'a Voz que Anuncia', pv: 30, ca: 17,
        voltaTxt: 'Do toco de A Que Canta brotam olhos primeiro, abertos e molhados, e depois a boca, já cantando a nota onde tinha parado.' },
      { id: 've', n: 'A Que Vê', epiteto: 'o Olho que Pesa', pv: 30, ca: 17,
        voltaTxt: 'Do toco de A Que Vê brotam olhos, dezenas, centenas, abertos antes de existir cabeça para eles. Depois a cabeça, já olhando para vocês.' },
      { id: 'devora', n: 'A Que Devora', epiteto: 'a Boca que Cura', pv: 30, ca: 17, drena: 0.5,
        voltaTxt: 'Do toco de A Que Devora brotam olhos, e depois os dentes, e só depois a cabeça em volta deles, com fome de novo.' }
    ],
    prep: [
      { flag: 'ser_olhos_fechados', cegas: ['ve'], txt: 'Vocês entraram na luta de olhos fechados, e os mil olhos de A Que Vê ainda procuram por onde entrar: ela começa cega.' },
      { flag: 'ser_cabeca_velha', semRec: ['Triságio'], txt: 'Falta uma voz antiga no hino: a cabeça velha do ninho não canta mais. O Triságio demora a sair.' }
    ],
    ac: [
      /* o corpo */
      { n: 'Garras', a: 11, d: '2d8+6', t: 'cort' },
      { n: 'Cauda de Gavinhas', a: 11, d: '2d8+6', t: 'cont', c: ['contido', 1, 'for', 18], rec: 5 },
      { n: 'Revelação de Luz', revelacao: 1, sv: 'sab', cd: 17, alvos: 2, rec: 6,
        desc: 'Mostra a dois inimigos o que eles mais querem ver: um anjo de luz, benevolente, que perdoa tudo.',
        txt: 'As seis asas se abrem, e por um instante ele é lindo. Não parece dragão nenhum: parece um anjo de luz, enorme e manso, de braços abertos, e a voz dele diz o nome de cada um com carinho.' },
      /* A Que Canta, a Voz que Anuncia */
      { n: 'Nota Sustentada', cabeca: 'canta', sv: 'con', cd: 17, alvos: 1, d: '2d8', t: 'trov', meia: 1,
        desc: 'Uma nota só, que não acaba, e entra pelos ouvidos como agulha.' },
      { n: 'Triságio', cabeca: 'canta', sv: 'con', cd: 18, d: '5d8', t: 'trov', meia: 1, alvos: 99, rec: 6, coro: 3,
        desc: 'O hino de três vezes santo, cantado para ele mesmo. Perde um terço da força para cada cabeça caída.' },
      /* A Que Vê, o Olho que Pesa */
      { n: 'Olhar que Pesa', cabeca: 've', sv: 'sab', cd: 17, alvos: 1, d: '2d8', t: 'psi', meia: 1, c: ['amedrontado', 1], olhar: 1,
        desc: 'Pesa a alma de um inimigo, e ela sempre sai leve demais.' },
      { n: 'Ver Até o Osso', cabeca: 've', sv: 'sab', cd: 16, alvos: 1, c: ['paralisado', 1, 'sab', 16], rec: 6, olhar: 1,
        desc: 'Os mil olhos olham para um só. Quem é olhado assim esquece como se mexe.' },
      /* A Que Devora, a Boca que Cura */
      { n: 'Mordida que Cura', cabeca: 'devora', a: 10, d: '2d6+5', t: 'perf', x: [{ d: '1d6', t: 'necro' }], c: ['faminto', 2],
        desc: 'O que ela come vira carne dele: o Seraphim recupera metade do dano causado.' },
      { n: 'Engolir Inteiro', cabeca: 'devora', a: 10, d: '3d6+5', t: 'perf', c: ['afogando', 2, 'for', 17], rec: 6 }
    ],
    lendAc: [
      { n: 'Golpe de Asa', custo: 1, a: 11, d: '2d6+5', t: 'cont', c: ['caido', 1, 'for', 18] },
      { n: 'Mil Olhos Abertos', custo: 1, revela: 1, desc: 'Os olhos dos pescoços se abrem ao mesmo tempo. Todo inimigo escondido ou invisível perde essa condição.', txt: 'Os olhos dos três pescoços se abrem ao mesmo tempo, mil, molhados. Nada fica escondido.' },
      { n: 'Falsa Aurora', custo: 2, sv: 'con', cd: 15, alvos: 99, c: ['cego', 1], desc: 'Amanhece do lado errado do céu, de repente.', txt: 'Amanhece do lado errado do céu, de repente, branco e dourado, e a manhã não é manhã: é ele, aceso.' },
      { n: 'O Sol que Engole', custo: 2, puxa: 1, sv: 'des', cd: 18, d: '2d8+5', t: 'rad', meia: 1, desc: 'Um sol pequeno abre no meio da luta e puxa para dentro quem estava longe.', txt: 'No meio do vidro abre um sol pequeno, que não ilumina: engole. Quem estava longe é puxado para perto dele, para perto das bocas.' },
      { n: 'Selo de Luz', custo: 2, sv: 'car', cd: 17, alvos: 1, c: ['banido', 1], desc: 'Fecha um inimigo dentro de uma luz sem porta. Falha: fica fora da luta até o fim do próprio turno seguinte.', txt: 'Uma luz se fecha em volta de alguém como uma redoma, sem porta e sem som.' }
    ],
    tracos: [
      ['Três Cabeças, Três Movimentos', 'Um corpo só, uma barra de pontos de vida, e três cabeças que são partes dele, cada uma com CA 17 e 30 pontos de vida: A Que Canta, A Que Vê e A Que Devora. No turno dele, o corpo faz uma ação e cada cabeça de pé faz a sua. Quem ataca escolhe o corpo ou uma cabeça. A cabeça a 0 pontos de vida cai, e o movimento dela some; no fim da rodada ela volta com metade dos pontos de vida, que o Seraphim tira do corpo, a menos que esteja cega: cega, não volta mais. Fogo e ácido não fecham o toco. Com as três caídas ao mesmo tempo, o Seraphim morre.'],
      SER_PALPEBRAS,
      ['Fé e Sangue', 'Cada congregação da Igreja da Luz Tripla que ainda reza dá a ele 2 pontos de vida no início de cada turno; e cada duas congregações (arredondando para cima) dão uma resistência lendária, que também desfaz uma cegueira das cabeças, venha de onde vier. Sem nenhuma congregação, não tem resistência nenhuma: é mortal de verdade.'],
      ['Uma Projeção', 'O que pousa no Púlpito não é ele inteiro: o corpo verdadeiro está além do mundo. É o tanto dele que o sangue dos sacrifícios conseguiu ancorar aqui, e por isso pode cair.'],
      ['Seis Asas', 'Duas cobrem o rosto, duas cobrem os pés, duas voam. As ações lendárias dele são das asas.']
    ],
    fases: [
      { em: 0.5, txt: 'A coroa do pescoço do meio, que de perto não parece ouro, racha de ponta a ponta. O Seraphim canta mais alto, como quem canta para não ouvir outra coisa.', dano: 2 }
    ],
    ouro: '0',
    semCabecasTxt: 'As três cabeças estão no chão ao mesmo tempo, e pela primeira vez o Seraphim não tem com que anunciar, com que pesar nem com que comer.',
    desc: 'Os fiéis da Igreja da Luz Tripla o chamam de Grande Rei e de Anjo de Luz, e ele se apresenta assim: um serafim benevolente, a união de três mensageiros da luz, a Voz que Anuncia, o Olho que Pesa e a Boca que Cura. Quem acordou do engano o chama de Falso Profeta. Antes da queda era mesmo um serafim, com seis asas para ficar perto da Luz sem se queimar. Caiu cantando, muito antes deste mundo, e quando este mundo nasceu sem chão, enrolou-se debaixo dele e cobrou o preço. Os deuses dos reinos são filhos dele, e quase nenhum sabe. Ainda canta o Triságio, o hino das três vezes santo, mas com três bocas, e nenhuma delas reza.'
  },

  ser_roda: {
    n: 'Roda de Olhos', tipo: 'celestial', tend: 'leal e mau', tamanho: 'grande', nd: '5', ca: 16, pv: 51, m: [2, 3, 3, -1, 3, 1],
    desl: '0 m, voo 15 m (pairar)', sentidos: 'visão verdadeira 18 m, Percepção passiva 13', idiomas: 'nenhum',
    imu: ['fogo'], res: ['rad'], cimu: ['caido', 'contido', 'amedrontado', 'adormecido', 'afogando'], semPalpebras: 1, regenOlhos: 8,
    ac: [
      { n: 'Aro em Brasa', a: 7, d: '2d8+3', t: 'fogo' },
      { n: 'Olhar da Roda', sv: 'sab', cd: 14, alvos: 1, c: ['amedrontado', 1], rec: 5, olhar: 1 }
    ],
    tracos: [['Regeneração dos Olhos', 'Recupera 8 pontos de vida no início do turno, a menos que esteja cega.'], SER_PALPEBRAS,
      ['Nascida do Sangue', 'Onde a Igreja da Luz Tripla derrama sangue demais, a névoa vermelha que sobe engrossa e gira, e às vezes gira até virar roda.']],
    ouro: '1d10', desc: 'Duas rodas de bronze em brasa, uma dentro da outra, girando ao contrário, com olhos em toda a volta do aro. Nascem da névoa de sangue dos sacrifícios, e giram em volta do que o sangue alimenta.'
  },

  /* os fiéis da Igreja da Luz Tripla (as congregações de js/chefes.js) */
  ser_pintado: {
    n: 'Pintado da Luz Tripla', tipo: 'humanoide', tend: 'leal e mau', nd: '2', ca: 13, pv: 33, m: [1, 2, 1, 0, 1, 2],
    sentidos: 'Percepção passiva 11', idiomas: 'a língua da região; canta três notas iguais',
    cimu: ['amedrontado'],
    ac: [
      { n: 'Faca do Rito', a: 4, d: '1d6+2', t: 'perf' },
      { n: 'Luz nas Pálpebras', sv: 'sab', cd: 12, alvos: 1, c: ['zombado', 1], rec: 5, desc: 'Abre os olhos de verdade, por baixo dos pintados, e a luz que sai deles ofusca.' }
    ],
    tracos: [['Devoção', 'Não tem medo: a luz já o viu. Imune a ficar amedrontado.']],
    ouro: '1d6', desc: 'Um fiel da Igreja da Luz Tripla, de olhos abertos pintados de ouro sobre as pálpebras. Acredita de coração que serve a um anjo bom, e que o sangue dado é amor.'
  },
  ser_pesador: {
    n: 'Pesador da Luz Tripla', tipo: 'humanoide', tend: 'leal e mau', nd: '5', ca: 15, pv: 78, m: [1, 2, 2, 1, 3, 3],
    sentidos: 'Percepção passiva 15', idiomas: 'a língua da região e a das três notas',
    cimu: ['amedrontado', 'dominado'],
    ac: [
      { n: 'Balança de Bronze', a: 6, d: '2d6+2', t: 'cont' },
      { n: 'A Alma na Balança', sv: 'sab', cd: 14, alvos: 1, d: '3d8', t: 'psi', meia: 1, rec: 5, desc: 'Põe a alma de alguém num prato da balança, e o outro prato é sempre mais pesado.' },
      { n: 'Bênção do Sangue', cura: '2d8+3', rec: 6 }
    ],
    multi: ['Balança de Bronze', 'Balança de Bronze'],
    tracos: [['Devoção', 'Imune a ficar amedrontado ou dominado: só obedece a um.']],
    ouro: '3d10', desc: 'Um dos que pesam as almas na Igreja da Luz Tripla, com uma balança de bronze pendurada no pescoço e o rosto calmo de quem já decidiu quem vale. Sangra os outros com cuidado de enfermeiro.'
  },

  /* aliado da luta final: os mártires que voltam de olhos fechados (quem teve misericórdia com os pintados) */
  ser_martir: {
    n: 'Mártir que Volta', tipo: 'humanoide', tend: 'neutro e bom', nd: '3', ca: 13, pv: 39, m: [2, 2, 2, 0, 3, 1],
    aliado: 1, miraOlhos: 1, cimu: ['amedrontado', 'cego'], sentidos: 'cego por vontade própria; percebe pelo hino num raio de 18 m',
    ac: [{ n: 'Mãos sobre os Olhos', a: 6, d: '1d6+2', t: 'cont', c: ['cego', 1] }],
    tracos: [['De Olhos Fechados', 'Imune a ficar amedrontado ou cego: já não olha. Quando acerta o Seraphim, cega uma das cabeças.']],
    desc: 'Gente que a luz de três vozes levou: os que acordaram de olhos pintados de ouro, os que foram sangrados diante da luz dourada, os que os impérios queimaram por dizer que a manhã vem. Voltou. Anda de olhos fechados, com as pálpebras ainda douradas, e sabe exatamente onde estão os olhos do que a levou.'
  }
});
