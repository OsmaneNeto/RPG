#!/usr/bin/env node
/* Lista os alvos do acervo CC0: ids de BEST, nome, tipo, chefe, regiões onde aparecem,
   e se já têm figura própria no js/acervo.js (só leitura). Grava tools/cc0/alvos.json. */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { carregarJogo } = require('../sonda');
const RAIZ = path.resolve(__dirname, '..', '..');
const J = carregarJogo({ mudo: true });
if (J.ev('typeof ACERVO') === 'undefined') vm.runInContext(fs.readFileSync(path.join(RAIZ, 'js', 'acervo.js'), 'utf8'), J.ctx, { filename: 'js/acervo.js' });
const dados = J.ev(`(() => {
  const regEnc = {};
  for (const r of Object.keys(REGIOES)) {
    const e = REGIOES[r].enc;
    const ids = [];
    const junta = v => { if (!v) return; if (typeof v === 'string') ids.push(v); else if (Array.isArray(v)) v.forEach(junta); else if (typeof v === 'object') Object.values(v).forEach(junta); };
    junta(e);
    for (const id of ids) if (BEST[id]) (regEnc[id] = regEnc[id] || []).push(r);
  }
  return Object.keys(BEST).map(id => ({
    id, n: BEST[id].n, tipo: BEST[id].tipo || '', chefe: !!BEST[id].chefe, nd: BEST[id].nd != null ? BEST[id].nd : (BEST[id].cr != null ? BEST[id].cr : null),
    regs: [...new Set(regEnc[id] || [])],
    retrato: !!ACERVO.monstros[id], figura: !!ACERVO.figuras.monstros[id], familia: (ACERVO.figuras.familia_de || {})[id] || ''
  }));
})()`);
const ordemReg = J.ev('Object.keys(REGIOES)');
fs.writeFileSync(path.join(__dirname, 'alvos.json'), JSON.stringify({ regioes: ordemReg, alvos: dados }, null, 1));
console.log('regioes:', ordemReg.join(', '));
console.log('total', dados.length);
const campos = process.argv.includes('--tudo');
for (const d of dados) console.log([d.id, d.n, d.tipo, d.chefe ? 'CHEFE' : '', d.nd, d.regs.join('/'), d.figura ? 'fig' : '-', d.familia].join(' | '));
