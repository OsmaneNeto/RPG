/* Crônicas de Vaelmor — o mundo, parte 3: o covil de Seraphim (prefixo ser_).
   Carrega depois de js/mundo.js e das outras partes. Escondido: só aparece no mapa quando uma cena de js/chefes.js
   o descobre (o Contador de Olhos, as espirais queimadas na estrada ou a noite em que os quatro Pilares caem).
   Só acrescenta: nada das outras partes é alterado. */
'use strict';

Object.assign(LOCAIS, {
  ser_pulpito: { n: 'O Púlpito de Vidro', reg: 'sahrim', x: 0.93, y: 0.58, tipo: 'ruina',
    desc: 'Uma mesa de vidro negro e dourado que sobe do deserto como um púlpito diante de uma igreja que não existe. É alta o bastante para ter geada no topo nas noites frias. A areia em volta foi derretida em espirais largas, como se alguma coisa enorme tivesse girado ali muitas vezes antes de pousar. As caravanas dão a volta de um dia inteiro para não passar perto. Quem sobe desce cantando, ou não desce.' }
});

/* uma estrada só, de dois dias, até a Cidade dos Mil Espelhos (o lugar conhecido mais perto) */
ESTRADAS.push(['ser_pulpito', 'mil_espelhos', 2]);
