/* Planejamento do mundo aberto: imprime um mapa ASCII de terra e regiões (passo 0,01) e,
   com --livres REG, lista pontos de terra da região longe (>= 0,03) de qualquer lugar.
   Uso: node tools/m2_plano.js [--livres reg] [--passo 0.01] */
'use strict';
const { criar } = require('./m2_ambiente');
const A = criar({ conteudo: false });
const { R } = A;
R.G = { flags: { limiar_aberto: true } };
const args = process.argv.slice(2);
const passo = +(args[args.indexOf('--passo') + 1] || 0.01) || 0.01;
const LET = { brumafunda: 'b', vale_putrido: 'v', terra_magra: 't', cinzal: 'c', sahrim: 's', durnhal: 'd', aelvarin: 'a', planicie_rubra: 'p', ermo_branco: 'e', limiar: 'L', mares_cinzentas: 'm' };
const locs = Object.entries(R.LOCAIS);
const perto = (x, y, d) => locs.some(([, L]) => Math.hypot(L.x - x, L.y - y) < d);
if (args.includes('--livres')) {
  const reg = args[args.indexOf('--livres') + 1];
  const out = [];
  for (let y = 0.02; y < 0.99; y += 0.01) for (let x = 0.02; x < 0.99; x += 0.01) {
    const t = R.MAPA.terra(x, y);
    if (t <= 0.08) continue;
    if (R.MAPA.regiao(x, y) !== reg) continue;
    if (perto(x, y, 0.03)) continue;
    out.push(`${x.toFixed(2)},${y.toFixed(2)}(${t.toFixed(2)})`);
  }
  console.log(out.join(' '));
} else {
  const linhas = [];
  for (let y = 0; y < 1; y += passo) {
    let l = '';
    for (let x = 0; x < 1; x += passo) {
      const aqui = locs.find(([, L]) => Math.abs(L.x - x) < passo / 2 && Math.abs(L.y - y) < passo / 2);
      if (aqui) { l += '#'; continue; }
      const t = R.MAPA.terra(x, y);
      l += t > 0 ? LET[R.MAPA.regiao(x, y)] || '?' : '.';
    }
    linhas.push(String(Math.round(y * 100)).padStart(2, '0') + ' ' + l);
  }
  console.log('   ' + Array.from({ length: Math.ceil(1 / passo) }, (_, i) => (i % 10 === 0 ? String(i / 10) : ' ')).join(''));
  console.log(linhas.join('\n'));
}
