#!/usr/bin/env node
/* Mostra a descrição de cada id de BEST (para escolher a arte). Uso: node tools/cc0/descr.js [id ...] */
'use strict';
const { carregarJogo } = require('../sonda');
const J = carregarJogo({ mudo: true });
const ids = process.argv.slice(2);
const out = J.ev(`(() => { const ids = ${JSON.stringify(ids)}; const l = ids.length ? ids : Object.keys(BEST);
  return l.filter(id => BEST[id]).map(id => { const b = BEST[id]; const d = b.desc || b.d || b.descricao || b.lore || ''; return id + ' :: ' + b.n + ' :: ' + (b.tipo||'') + ' :: ' + String(d).slice(0, 260); }); })()`);
console.log(out.join('\n'));
