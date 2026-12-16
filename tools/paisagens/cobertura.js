#!/usr/bin/env node
/* Tabela de cobertura do acervo de paisagens: região x tipo principal e estratos (contagem de imagens
   próprias da região; entre parênteses, o que o reino acrescenta). Uso: node tools/paisagens/cobertura.js */
'use strict';
const path = require('path');
const P = require(path.join(__dirname, '..', '..', 'js', 'paisagens.js'));
const c = P.cobertura();
const cols = P.PRINCIPAIS.concat(['ceu', 'alto', 'interior', 'subsolo', 'abismo']);
const conta = (obj, k) => Object.entries(obj || {}).filter(([ch]) => ch === k || ch.startsWith(k + ':')).reduce((s, [, n]) => s + n, 0);
console.log('regiao'.padEnd(16) + cols.map(k => k.slice(0, 8).padStart(9)).join(''));
for (const r of P.REGIOES) {
  const rn = P.REINO_DE[r];
  console.log(r.padEnd(16) + cols.map(k => { const a = conta(c.regioes[r], k); const b = rn ? conta(c.reinos[rn], k) - a : 0; return (String(a) + (b > 0 ? '+' + b : '')).padStart(9); }).join(''));
}
console.log('_generico'.padEnd(16) + cols.map(k => String(conta(c.regioes._generico, k)).padStart(9)).join(''));
console.log(`\ntotal ${c.total} imagens (${c.usadas} nas regiões, ${c.epilogo} de epílogo); locais com imagem própria: ${Object.keys(c.locais).length}`);
console.log('estratos:', JSON.stringify(c.estratos));
