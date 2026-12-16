/* Teste do Menestrel (js/menestrel.js): o mapa de capítulos e as regras que dá para conferir sem navegador.
   Uso: node tools/teste_menestrel.js */
'use strict';
const path = require('path');
const { carregarJogo } = require('./sonda.js');

let ok = 0, falhas = 0;
const certo = (c, msg) => { if (c) ok++; else { falhas++; console.log('FALHA: ' + msg); } };

const { ev } = carregarJogo();
const M = ev('typeof MENESTREL === "undefined" ? null : MENESTREL');
certo(M && typeof M === 'object', 'MENESTREL existe no jogo carregado');
if (!M) { console.log(`${ok} ok, ${falhas} falhas`); process.exit(1); }

/* capítulos: dentro do vídeo; nas duas suítes, sem buraco nem sobreposição, do fim do "Intro" (4 s) ao fim do vídeo */
const caps = Object.entries(M.CAPITULOS);
for (const [id, c] of caps) {
  certo([M.SU, M.SR, M.V2].includes(c.v), `${id}: vídeo conhecido`);
  certo(c.ini >= 0 && c.fim > c.ini && c.fim <= M.DUR[c.v], `${id}: trecho dentro do vídeo (${c.ini}-${c.fim})`);
  certo(typeof c.n === 'string' && c.n.length > 2, `${id}: tem nome`);
}
certo(!caps.some(([, c]) => c.v === 'q7nclADU6tU'), 'o vídeo bloqueado para embed (q7nclADU6tU) não é usado');
for (const [nome, vid, n] of [['SU', M.SU, 12], ['SR', M.SR, 12]]) {
  const l = caps.filter(([, c]) => c.v === vid).map(([, c]) => c).sort((a, b) => a.ini - b.ini);
  certo(l.length === n, `${nome} tem ${n} capítulos (tem ${l.length})`);
  certo(l[0].ini === 4 && l[l.length - 1].fim === M.DUR[vid], `${nome} coberto do fim do Intro ao fim do vídeo`);
  for (let i = 1; i < l.length; i++) certo(l[i].ini === l[i - 1].fim, `${nome} sem buraco nem sobreposição entre ${l[i - 1].n} e ${l[i].n}`);
}

/* contextos: todo contexto que o diretor usa fora do epílogo e do Serafim tem capítulo (ou cai em explorar) */
const util = ev('typeof MUSICA_ACERVO_util === "undefined" ? null : MUSICA_ACERVO_util');
const ctxs = util && Array.isArray(util.CONTEXTOS) ? util.CONTEXTOS : [];
for (const c of ctxs) {
  if (/^epilogo/.test(c)) { certo(M.escolher(c) === null, `${c}: epílogo fica com a trilha local`); continue; }
  const l = M.escolher(c);
  certo(Array.isArray(l) && l.length && l.every(id => M.CAPITULOS[id]), `${c}: tem capítulos válidos`);
}
certo(M.escolher('serafim') === null, 'serafim fica com o tema local');
for (const c of ['combate_duro', 'combate_perdendo']) certo(M.escolher(c).every(id => M.CAPITULOS[id].v === M.V2), `${c}: toca o épico (V2)`);
certo(M.escolher('combate').includes('epico'), 'combate comum chega ao épico (V2)');
for (const c of ['explorar', 'conversa', 'descanso', 'cidade', 'viagem']) certo(M.escolher(c).every(id => [M.SU, M.SR].includes(M.CAPITULOS[id].v)), `${c}: toca o Príncipe do Egito (suítes)`);

/* no Node não há DOM: o módulo não pode montar nada nem quebrar */
const e = M.estado();
certo(e && e.aberto === false && e.video === null, 'sem DOM o Menestrel não abre nem carrega vídeo');

/* o código respeita as regras do YouTube: viewport 200x200, acima do véu dos modais, sem baixar nada */
const fonte = require('fs').readFileSync(path.join(__dirname, '..', 'js', 'menestrel.js'), 'utf8');
certo(/\.mn-vista iframe \{[^}]*width: 200px; height: 200px/.test(fonte), 'viewport do player com 200x200 px');
certo(/z-index: 30/.test(fonte), 'player acima do véu dos modais (z-index 20)');
certo(/youtube\.com\/embed\//.test(fonte) && !/googlevideo|videoplayback|\.m4a|\.webm/.test(fonte), 'só o embed oficial, nada de stream direto');
certo(/document\.hidden/.test(fonte), 'pausa com a aba escondida');

console.log(`${ok} ok, ${falhas} falhas`);
process.exit(falhas ? 1 : 0);
