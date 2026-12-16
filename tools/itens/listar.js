#!/usr/bin/env node
/* Lista todos os itens do jogo (SRD.itens já com os de C.item), com origem, para escolher as imagens.
   Uso: node tools/itens/listar.js [--json arquivo] */
'use strict';
const fs = require('fs');
const path = require('path');
const { carregarJogo } = require('../sonda');

const J = carregarJogo({ mudo: true });
const itens = J.ev('SRD.itens');
const novos = J.ev('C.itensNovos');
const origem = {};
for (const id of Object.keys(novos)) origem[id] = '(C.item)';
const lojas = J.ev('typeof LOJAS !== "undefined" ? LOJAS : {}');
const venda = {};
for (const [lid, L] of Object.entries(lojas)) for (const i of (L.itens || L.estoque || [])) (venda[i] = venda[i] || []).push(lid);
const linhas = Object.entries(itens).map(([id, it]) => ({ id, n: it.n, k: it.k, cat: it.cat || it.tipo || '', base: it.base || '', magico: it.magico ? 1 : 0, $: it.$, venda: venda[id] || [], novo: !!novos[id], desc: it.desc || '' }));
const a = process.argv.indexOf('--json');
if (a > 0) fs.writeFileSync(process.argv[a + 1], JSON.stringify(linhas, null, 1));
else for (const l of linhas) console.log([l.id, l.k, l.cat, l.base, l.magico ? 'M' : '', l.venda.join('/'), l.n, '|', l.desc].join('\t'));
