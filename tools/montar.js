#!/usr/bin/env node
/* Monta o jogo: escreve no index.html todas as tags de script, na ordem de tools/ordem.js,
   e gera dist/vaelmor.html (versão para publicar como página).
   Uso: node tools/montar.js */
'use strict';
const fs = require('fs');
const path = require('path');
const ORDEM = require('./ordem');

const RAIZ = ORDEM.RAIZ;
const todos = ORDEM.todos();
const tags = todos.map(n => `<script src="js/${n}.js"></script>`).join('\n');
const idx = path.join(RAIZ, 'index.html');
let html = fs.readFileSync(idx, 'utf8');
const bloco = `<!--SCRIPTS-->\n${tags}\n<!--/SCRIPTS-->`;
if (html.includes('<!--/SCRIPTS-->')) html = html.replace(/<!--SCRIPTS-->[\s\S]*?<!--\/SCRIPTS-->/, bloco);
else {
  /* primeira vez: troca as tags soltas (do srd.js ao ui2.js, com o bloco antigo de conteúdo no meio) pelo bloco único */
  const ini = html.indexOf('<script src="js/srd.js"></script>');
  const fimTag = '<script src="js/ui2.js"></script>';
  const fim = html.indexOf(fimTag);
  if (ini < 0 || fim < 0) { console.error('não achei as tags de script no index.html'); process.exit(1); }
  html = html.slice(0, ini) + bloco + html.slice(fim + fimTag.length);
}
fs.writeFileSync(idx, html);

/* versão para a página publicada: sem doctype, html, head e body (o publicador cria o esqueleto) */
const frag = html
  .replace(/<!doctype html>\s*/i, '')
  .replace(/<html[^>]*>\s*/i, '').replace(/<\/html>\s*/i, '')
  .replace(/<head>\s*/i, '').replace(/<\/head>\s*/i, '')
  .replace(/<body>\s*/i, '').replace(/<\/body>\s*/i, '')
  .replace(/<meta charset="utf-8">\s*/i, '')
  .replace(/<meta name="viewport"[^>]*>\s*/i, '');
fs.mkdirSync(path.join(RAIZ, 'dist'), { recursive: true });
fs.writeFileSync(path.join(RAIZ, 'dist', 'vaelmor.html'), frag);

const tam = todos.reduce((s, n) => s + fs.statSync(path.join(RAIZ, 'js', n + '.js')).size, 0);
console.log(`Conteúdo: ${ORDEM.conteudo().join(', ') || '(nenhum)'}`);
console.log(`Módulos: ${ORDEM.modulos().join(', ') || '(nenhum)'}`);
console.log(`Scripts: ${todos.length} · ${(tam / 1024).toFixed(0)} KB · página: dist/vaelmor.html`);
console.log(JSON.stringify(Object.fromEntries(todos.map(n => [`js/${n}.js`, `js/${n}.js`]))));
