#!/usr/bin/env node
/* Monta o jogo: escreve no index.html todas as tags de script, na ordem de tools/ordem.js, a política de segurança
   (Content-Security-Policy, ADR 0015) e a partida (js/inicio.js), e gera dist/vaelmor.html (versão para publicar).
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

/* a partida mora em js/inicio.js (script dentro do HTML não roda com a CSP): o script solto vira a tag */
const PARTIDA = '<script src="js/inicio.js"></script>';
html = html.replace(/(<!--\/SCRIPTS-->\s*)<script>\s*\(function \(\) \{[\s\S]*?<\/script>/, `$1${PARTIDA}`);
if (!html.includes(PARTIDA)) html = html.replace('<!--/SCRIPTS-->', `<!--/SCRIPTS-->\n${PARTIDA}`);

/* Content-Security-Policy (ADR 0015): só script do próprio site, nada de eval, vídeo só do YouTube,
   imagem do site, data: e das capas do YouTube, conexão só com o próprio site e com o ntfy.sh (a sinalização da
   mesa online; o WebRTC em si não passa pela CSP). Sem default-src: estilos, fontes e áudio seguem livres. */
const CSP = [
  "script-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  'frame-src https://www.youtube.com https://youtube.com https://www.youtube-nocookie.com https://youtube-nocookie.com',
  "img-src 'self' data: https://i.ytimg.com",
  "connect-src 'self' https://ntfy.sh"
].join('; ');
const meta = `<!--CSP--><meta http-equiv="Content-Security-Policy" content="${CSP}"><!--/CSP-->`;
if (html.includes('<!--/CSP-->')) html = html.replace(/<!--CSP-->[\s\S]*?<!--\/CSP-->/, meta);
else html = html.replace(/(<meta name="viewport"[^>]*>)/i, `$1\n${meta}`);

/* nenhum script escrito dentro do HTML nem atributo on…= (a CSP barraria) */
const soltos = (html.match(/<script(?![^>]*\bsrc=)[^>]*>/gi) || []).length;
const handlers = (html.match(/\son[a-z]+\s*=\s*["']/gi) || []).length;
if (soltos || handlers) console.warn(`AVISO: index.html tem ${soltos} script(s) inline e ${handlers} atributo(s) on…=; a CSP vai barrar.`);
fs.writeFileSync(idx, html);

/* versão para a página publicada: sem doctype, html, head e body (o publicador cria o esqueleto) */
const frag = html
  .replace(/<!doctype html>\s*/i, '')
  .replace(/<html[^>]*>\s*/i, '').replace(/<\/html>\s*/i, '')
  .replace(/<head>\s*/i, '').replace(/<\/head>\s*/i, '')
  .replace(/<body>\s*/i, '').replace(/<\/body>\s*/i, '')
  .replace(/<meta charset="utf-8">\s*/i, '')
  .replace(/<meta name="viewport"[^>]*>\s*/i, '')
  .replace(/<!--CSP-->[\s\S]*?<!--\/CSP-->\s*/, '');
fs.mkdirSync(path.join(RAIZ, 'dist'), { recursive: true });
fs.writeFileSync(path.join(RAIZ, 'dist', 'vaelmor.html'), frag);

const tam = todos.reduce((s, n) => s + fs.statSync(path.join(RAIZ, 'js', n + '.js')).size, 0);
console.log(`Conteúdo: ${ORDEM.conteudo().join(', ') || '(nenhum)'}`);
console.log(`Módulos: ${ORDEM.modulos().join(', ') || '(nenhum)'}`);
console.log(`Scripts: ${todos.length} · ${(tam / 1024).toFixed(0)} KB · página: dist/vaelmor.html · CSP: ${CSP.split('; ').length} diretivas`);
console.log(JSON.stringify(Object.fromEntries(todos.map(n => [`js/${n}.js`, `js/${n}.js`]))));
