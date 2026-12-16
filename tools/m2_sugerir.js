/* Sugere coordenadas para lugares novos: pontos de terra da regiao, longe de todos os lugares,
   escolhidos um a um pelo mais afastado (amostragem do ponto mais distante).
   Uso: node tools/m2_sugerir.js reg quantidade [distMin] [terraMin] */
'use strict';
const { criar } = require('./m2_ambiente');
const A = criar({ conteudo: false, quieto: true });
const { R } = A;
R.G = { flags: { limiar_aberto: true } };
const [reg, qtd, dmin = '0.035', tmin = '0.12'] = process.argv.slice(2);
const pts = Object.values(R.LOCAIS).map(L => [L.x, L.y]);
const cand = [];
for (let y = 0.02; y < 0.99; y += 0.005) for (let x = 0.02; x < 0.99; x += 0.005) {
  if (R.MAPA.terra(x, y) <= +tmin) continue;
  if (reg === 'mares_cinzentas') { if (!R.TERRENO.ilhas.some(([ix, iy, r]) => Math.hypot(x - ix, y - iy) < r * 0.8)) continue; }
  else if (R.MAPA.regiao(x, y) !== reg) continue;
  /* margem: os vizinhos a 0.012 tambem sao da regiao */
  if (reg !== 'mares_cinzentas' && [[0.012, 0], [-0.012, 0], [0, 0.012], [0, -0.012]].some(([dx, dy]) => R.MAPA.regiao(x + dx, y + dy) !== reg)) continue;
  cand.push([x, y]);
}
const out = [];
for (let k = 0; k < +qtd; k++) {
  let melhor = null, md = -1;
  for (const c of cand) {
    const d = Math.min(...pts.map(p => Math.hypot(p[0] - c[0], p[1] - c[1])));
    if (d > md) { md = d; melhor = c; }
  }
  if (!melhor || md < +dmin) break;
  pts.push(melhor);
  out.push(`[${melhor[0].toFixed(3)}, ${melhor[1].toFixed(3)}] d=${md.toFixed(3)} t=${R.MAPA.terra(melhor[0], melhor[1]).toFixed(2)}`);
}
console.log(reg + ': ' + out.join(' | '));
