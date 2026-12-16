/* Vigia da base do jogo enquanto os agentes trabalham: a cada N minutos confere a sintaxe de todo js/*.js
   e roda o smoke. Só avisa (uma linha no stdout) quando a falha se repete em duas rodadas seguidas
   (um agente no meio de uma gravação não conta) e quando volta ao normal.
   Uso: node tools/vigia.js [minutos=8] [rodadas=3] */
'use strict';
const { spawnSync } = require('child_process');
const fs = require('fs'), path = require('path');
const RAIZ = path.resolve(__dirname, '..');
const MIN = Number(process.argv[2]) || 8, RODADAS = Number(process.argv[3]) || 3;
let antes = null, avisado = false;
function rodada() {
  const ruins = [];
  for (const f of fs.readdirSync(path.join(RAIZ, 'js')).filter(n => n.endsWith('.js'))) {
    const r = spawnSync(process.execPath, ['--check', path.join(RAIZ, 'js', f)], { encoding: 'utf8' });
    if (r.status !== 0) ruins.push('sintaxe ' + f);
  }
  const s = spawnSync(process.execPath, [path.join(RAIZ, 'tools', 'smoke.js')], { encoding: 'utf8', cwd: RAIZ, timeout: 300000 });
  const saida = (s.stdout || '') + (s.stderr || '');
  if (!/OK — nenhuma falha/.test(saida)) {
    const linha = saida.split('\n').filter(l => /FALHA|Error|erro/i.test(l)).slice(0, 3).join(' | ').slice(0, 300);
    ruins.push('smoke: ' + (linha || 'saiu sem o OK (status ' + s.status + ')'));
  }
  const a = spawnSync(process.execPath, [path.join(RAIZ, 'tools', 'checar_assets.js')], { encoding: 'utf8', cwd: RAIZ, timeout: 120000 });
  if (a.status !== 0) ruins.push('mídia suspeita: ' + String(a.stdout || '').split('\n').slice(0, 4).join(' | ').slice(0, 300));
  return ruins;
}
function passo(i) {
  const r = rodada(), chave = r.join(' ; ');
  if (r.length && antes && antes.length) { if (!avisado) { console.log('VIGIA FALHA (2 rodadas): ' + chave); avisado = true; } }
  else if (!r.length && avisado) { console.log('VIGIA: base voltou ao normal'); avisado = false; }
  antes = r;
  if (i + 1 < RODADAS) setTimeout(() => passo(i + 1), MIN * 60000);
  else console.log('VIGIA: fim das ' + RODADAS + ' rodadas, ' + (r.length ? 'ainda com falha: ' + chave : 'base sã'));
}
passo(0);
