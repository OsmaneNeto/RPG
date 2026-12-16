#!/usr/bin/env node
/* Mostra a comarca de cada lugar m2_ de uma ou mais regiões (a comarca de um ponto é a de centro mais perto,
   dentro da mesma região), com o que a chegada do lugar deve usar: senhor, povo, fala, costumes, prato, bebida,
   santo, lei e conflito. Sem COMARCAS para a região, avisa.
   Uso: node tools/m2_comarcas.js reg1[,reg2] [--curto] */
'use strict';
const { criar } = require('./m2_ambiente');
const A = criar({ conteudo: false, quieto: true });
const { LOCAIS } = A.R;
const COM = A.run('typeof COMARCAS !== "undefined" ? COMARCAS : {}');
const regs = (process.argv[2] || '').split(',').filter(Boolean);
const curto = process.argv.includes('--curto');
const txt = v => (v == null ? '' : typeof v === 'string' ? v : Array.isArray(v) ? v.map(txt).join(' / ') : v.n ? `${v.n}${v.titulo ? ' (' + v.titulo + ')' : ''}${v.desc && !curto ? ': ' + v.desc : ''}` : JSON.stringify(v));
for (const reg of regs) {
  const coms = Object.entries(COM).filter(([, c]) => c.reg === reg);
  console.log(`\n######## ${reg}: ${coms.length ? coms.length + ' comarcas' : 'SEM COMARCAS AINDA (use CULTURAS[reg])'}`);
  if (!coms.length) continue;
  const porCom = {};
  for (const [id, L] of Object.entries(LOCAIS)) {
    if (L.reg !== reg) continue;
    let melhor = null, d = 9;
    for (const [cid, c] of coms) { const dd = Math.hypot(c.centro[0] - L.x, c.centro[1] - L.y); if (dd < d) { d = dd; melhor = cid; } }
    (porCom[melhor] = porCom[melhor] || []).push(id);
  }
  for (const [cid, c] of coms) {
    console.log(`\n== ${cid} · ${c.n} · centro ${c.centro} · lugares: ${(porCom[cid] || []).join(', ') || '(nenhum)'}`);
    for (const k of ['senhor', 'povo', 'fala', 'costumes', 'prato', 'bebida', 'santo', 'lei', 'conflito']) if (c[k] !== undefined) console.log(`  ${k}: ${txt(c[k])}`);
    if (c.marcos) console.log(`  marcos: ${c.marcos.map(m => m.n).join(', ')}`);
    if (c.toponimos && c.toponimos.nomes) console.log(`  topônimos: ${c.toponimos.nomes.join(', ')}`);
  }
}
