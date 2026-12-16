#!/usr/bin/env node
/* Teste do Juízo (js/juizo.js, js/juizo_2.js e as saídas da luta em js/chefes.js).
   Percorre todos os caminhos do fim: venceu, caiu, ajoelhou → Retorno → Trombeta → Leão → Juízo → mundo novo →
   final ser_final_triunfo, com grupos de fichas diferentes (fiel, ferido, caído e arrependido, caído sem volta,
   morto na estrada, ajoelhado) e confere:
     - nenhum beco sem saída e pelo menos 2 opções visíveis em cada nó do caminho;
     - o juízo por herói coerente com a regra (JUIZO.veredito) e com o texto de cada um;
     - nenhuma criança à esquerda;
     - nenhum nome PROIBIDO (a lista de tools/validar.js) nos fontes do fim nem no texto mostrado;
     - as pinturas e os sons existem, são mídia de verdade (bytes do cabeçalho) e têm crédito em docs/CREDITOS_FIM.md;
     - a música do momento (TRILHA.momento) e os sons de uma vez só;
     - o "recua" da luta continua como estava.
   Uso: node tools/teste_juizo.js [-v] */
'use strict';
const fs = require('fs');
const path = require('path');
const { carregarJogo } = require('./sonda');

const RAIZ = path.resolve(__dirname, '..');
const args = process.argv.slice(2);
let falhas = 0, oks = 0;
const ok = (c, msg) => { if (c) { oks++; if (args.includes('-v')) console.log('ok   ' + msg); } else { falhas++; console.log('FALHA: ' + msg); } };

const J = carregarJogo({ mudo: true });
const ev = J.ev;
if (J.avisos.length) console.log('AVISOS DE CARGA:\n  ' + J.avisos.join('\n  '));
/* som e música: registram o que o fim pede */
const tocados = [], momentos = [];
J.ctx.Audio = function (src) { this.src = src; this.volume = 1; this.play = () => { tocados.push(src); return { catch() {} }; }; };
J.ctx.__momentos = momentos;
ev('if (typeof TRILHA !== "undefined") { TRILHA.momento = c => { __momentos.push(c); }; TRILHA.mudo = false; }');
const R = ev('({ C, H, G0: null, CENA, UI, FINAL, JUIZO, JUIZO_FIM, CRI, BEST, novoJogo, autoNivel, cond, SRD, get G() { return G; } })');

/* ---------- 1. o que existe ---------- */
const CENAS = ['jz_retorno', 'jz_trombeta', 'jz_leao', 'jz_juizo', 'ser_epilogo'];
for (const c of CENAS) ok(R.C.cenas[c], `a cena ${c} existe`);
ok(R.C.finais.ser_final_triunfo, 'o final ser_final_triunfo existe (o id não mudou)');
const SER_FIM = ev('SER_FIM');
ok(SER_FIM.some(f => f.final === 'ser_final_triunfo') && SER_FIM.some(f => f.flag === 'serafim_vencido') && SER_FIM.some(f => f.flag === 'ser_triunfo'), 'SER_FIM ainda abre o final e marca serafim_vencido e ser_triunfo');
const trono = R.C.cenas.ser_trono.nos;
const destinos = no => (no.op || []).map(o => o.cena || (o.ir ? 'ser_trono.' + o.ir : null));
ok(destinos(trono.vencido).every(d => d === 'jz_retorno'), 'vencido leva ao Retorno');
ok(destinos(trono.caidos).every(d => d === 'ser_trono.foge_caidos') && destinos(trono.foge_caidos).every(d => d === 'jz_retorno'), 'caidos → foge_caidos → Retorno');
ok(destinos(trono.foge_joelhos).every(d => d === 'jz_retorno') && (trono.foge_joelhos.fx || []).some(f => f.dom === 'jz_dobrado'), 'foge_joelhos leva ao Retorno e marca quem se ajoelhou (jz_dobrado)');
ok(ev('SER_LUTA.fuga') === 'recua' && trono.recua.op.length >= 2 && trono.recua.op.every(o => o.fim), 'o recua (descer o Púlpito e voltar depois) continua como estava');
/* o Seraphim nunca é desenhado: nas cenas do fim, só a capa do vídeo (ou nenhum retrato) */
for (const c of CENAS) for (const [nid, no] of Object.entries(R.C.cenas[c].nos)) for (const r of no.retratos || []) ok(!r.pnj && !r.pessoa && ['serafim', 'ser_canta'].includes(r.monstro), `${c}.${nid}: nenhum retrato desenhado (${JSON.stringify(r)})`);

/* ---------- 2. mídia e créditos ---------- */
const P = ev('JZ_PINTURAS'), S = ev('JZ_SONS'), PASTA = path.join(RAIZ, ev('JZ_PASTA'));
const CRED = fs.existsSync(path.join(RAIZ, 'docs', 'CREDITOS_FIM.md')) ? fs.readFileSync(path.join(RAIZ, 'docs', 'CREDITOS_FIM.md'), 'utf8') : '';
ok(CRED.length > 0, 'docs/CREDITOS_FIM.md existe');
const magico = { jpg: b => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff, png: b => b.slice(0, 4).toString('latin1') === '\x89PNG', ogg: b => b.slice(0, 4).toString('latin1') === 'OggS', mp3: b => b.slice(0, 3).toString('latin1') === 'ID3' || (b[0] === 0xff && (b[1] & 0xe0) === 0xe0), flac: b => b.slice(0, 4).toString('latin1') === 'fLaC', wav: b => b.slice(0, 4).toString('latin1') === 'RIFF' && b.slice(8, 12).toString('latin1') === 'WAVE' };
function confereArq(arq, rotulo, dados) {
  const p = path.join(PASTA, arq), ext = path.extname(arq).slice(1).toLowerCase();
  ok(fs.existsSync(p), `${rotulo}: ${arq} existe em assets/fim`);
  if (!fs.existsSync(p)) return;
  const b = Buffer.alloc(16); const fd = fs.openSync(p, 'r'); fs.readSync(fd, b, 0, 16, 0); fs.closeSync(fd);
  ok(magico[ext] && magico[ext](b), `${rotulo}: ${arq} é mídia de verdade (cabeçalho .${ext})`);
  ok(fs.statSync(p).size < 4 * 1024 * 1024, `${rotulo}: ${arq} tem menos de 4 MB`);
  ok(CRED.includes(arq), `${rotulo}: ${arq} tem crédito em docs/CREDITOS_FIM.md`);
  ok(dados.pagina && CRED.includes(dados.pagina.split('/File:')[1] ? dados.pagina : dados.pagina) && /Domínio público|CC0/.test(dados.licenca), `${rotulo}: página do Commons e licença PD ou CC0 (${dados.licenca})`);
}
for (const [id, d] of Object.entries(P)) { confereArq(d.arq, 'pintura ' + id, d); ok(d.autor && d.obra && d.ano && d.acervo, `pintura ${id}: obra, artista, ano e acervo`); }
for (const [id, d] of Object.entries(S)) if (d.arq) confereArq(d.arq, 'som ' + id, d);
const pinturasUsadas = new Set();
for (const c of CENAS) for (const no of Object.values(R.C.cenas[c].nos)) if (no.pintura) pinturasUsadas.add(no.pintura);
for (const id of pinturasUsadas) ok(id === 'capa' || P[id], `a pintura ${id} usada nas cenas está em JZ_PINTURAS`);
for (const id of ['grande_dia', 'angelico', 'majestades', 'trombetas', 'reino_pacifico']) ok(P[id], `a pintura pedida ${id} está no acervo do fim`);

/* ---------- 3. os nomes proibidos ---------- */
const val = fs.readFileSync(path.join(__dirname, 'validar.js'), 'utf8');
const PROIBIDOS = eval(val.match(/const PROIBIDOS = (\[[\s\S]*?\]);/)[1].replace(/\/\*[\s\S]*?\*\//g, '')); // eslint-disable-line no-eval
for (const n of ['Aslam', 'Aslan', 'Nárnia', 'Narnia', 'Tash', 'Calormen', 'Terra das Sombras']) ok(PROIBIDOS.includes(n), `PROIBIDOS de tools/validar.js tem "${n}"`);
const fontes = ['juizo.js', 'juizo_2.js', 'chefes.js'].map(f => fs.readFileSync(path.join(RAIZ, 'js', f), 'utf8')).join('\n');
for (const n of PROIBIDOS) ok(!fontes.includes(n), `nenhum "${n}" nos fontes do fim`);

/* ---------- 4. os caminhos ---------- */
function grupo(fichas) {
  if (!R.G) R.novoJogo([R.CRI.aleatorio()], { nome: 'teste' });
  const hs = fichas.map((f, i) => { const h = R.CRI.aleatorio(); R.autoNivel(h, 10); h.nome = f.nome || 'Herói ' + i; h.genero = f.genero || h.genero; return h; });
  R.novoJogo(hs, { nome: 'teste do juízo' });
  for (const k of Object.keys(R.G.imperadores)) R.G.imperadores[k] = 'morto';
  Object.assign(R.G.flags, { ser_desceu: true, ser_trono_visto: true });
  hs.forEach((h, i) => { const f = fichas[i]; h.trevas = f.trevas || 0; if (f.pico) h.jzPico = f.pico; if (f.morto) { h.morto = true; R.G.mortos.push({ id: h.id, dia: 40, causa: 'teste' }); R.G.grupo = R.G.grupo.filter(x => x !== h.id); } });
  R.G.local = 'ser_pulpito';
  return hs;
}
const textoTodo = [];
function passear(inicio, escolha, rotulo) {
  momentos.length = 0;
  if (inicio === 'ajoelhou') { R.CENA.abrir('ser_trono.ajoelha'); const ops = R.CENA.opcoes().filter(o => !o.desab); const o = ops.find(x => /Ficar de joelhos/.test(x.op.t)); R.CENA.escolher(o.i); }
  else R.CENA.abrir(inicio === 'venceu' ? 'ser_trono.vencido' : 'ser_trono.caidos');
  const caminho = [];
  let n = 0;
  while (R.G.cena && n++ < 60) {
    const cn = R.G.cena;
    caminho.push(cn.id + '.' + cn.no);
    let html = '';
    try { html = R.UI.htmlCena(); } catch (e) { ok(false, `${rotulo}: a cena ${cn.id}.${cn.no} desenha (${e.message})`); break; }
    ev('JUIZO.aposRender()');
    const def = R.C.cenas[cn.id], no = def.nos[cn.no];
    const paras = (Array.isArray(no.txt) ? no.txt : [no.txt]).map(t => ev('textoCena')(t, {}));
    for (const e of no.extra || []) if (R.cond(e.se)) paras.push(...(Array.isArray(e.txt) ? e.txt : [e.txt]));
    textoTodo.push(...paras);
    ok(paras.every(p => typeof p === 'string' && p.trim().length > 0), `${rotulo}: ${cn.id}.${cn.no} sem parágrafo vazio`);
    ok(!/undefined|null|NaN|\$\{/.test(paras.join(' ')), `${rotulo}: ${cn.id}.${cn.no} sem "undefined" no texto`);
    ok(html.includes(paras[0].slice(0, 20).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/'/g, '&#39;').replace(/</g, '&lt;')), `${rotulo}: ${cn.id}.${cn.no} mostra o texto montado`);
    const vis = R.CENA.opcoes().filter(o => !o.desab);
    ok(vis.length >= 2, `${rotulo}: ${cn.id}.${cn.no} tem ${vis.length} opções visíveis (pelo menos 2)`);
    if (!vis.length) break;
    const o = vis[escolha % vis.length];
    R.CENA.escolher(o.i);
    ev('UI.modais = []');
    if (R.G.final) break;
  }
  ev('JUIZO.aposRender()');
  return caminho;
}
const FICHAS = [
  { nome: 'Alda', genero: 'f', trevas: 0, esperado: 'direita', motivo: 'fiel' },
  { nome: 'Bento', genero: 'm', trevas: 4, esperado: 'direita', motivo: 'ferido' },
  { nome: 'Cássia', genero: 'f', trevas: 7, pico: 9, esperado: 'direita', motivo: 'arrependido' },
  { nome: 'Davi', genero: 'm', trevas: 8, pico: 8, esperado: 'esquerda', motivo: 'escuro' },
  { nome: 'Elói', genero: 'm', trevas: 1, morto: true, esperado: 'direita', motivo: 'fiel' }
];
const ORDEM_MOMENTOS = ['epilogo_retorno', 'epilogo_trombeta', 'epilogo_leao', 'epilogo_juizo', 'epilogo_mundo_novo'];
for (const inicio of ['venceu', 'caiu', 'ajoelhou']) {
  for (let escolha = 0; escolha < 4; escolha++) {
    const rot = `${inicio} (escolha ${escolha})`;
    const hs = grupo(FICHAS);
    if (escolha === 1) Object.assign(R.G.flags, { guia_conhecida: true, guia_revelada: true, guia_mao: true, mr_tito_conhecido: true, mr_tito_morto: true, ser_regra: true, ser_hadrim_livre: true, ser_misericordia: true });
    if (escolha === 2) Object.assign(R.G.flags, { guia_conhecida: true, guia_revelada: true, guia_pacto: true, ser_entregues: true, ser_quebrada_antro: true });
    if (escolha === 3) for (const f of ev('SER_CONG_FLAGS')) R.G.flags[f] = true;
    tocados.length = 0;
    const cam = passear(inicio, escolha, rot);
    ok(R.G.final === 'ser_final_triunfo', `${rot}: o caminho chega ao final ser_final_triunfo (${cam.length} passos: ${cam.join(' → ')})`);
    ok(R.G.flags.ser_triunfo && R.G.flags.serafim_vencido, `${rot}: marca ser_triunfo e serafim_vencido`);
    for (const c of ['jz_retorno.ini', 'jz_trombeta.ini', 'jz_trombeta.mortos', 'jz_leao.ini', 'jz_leao.cordeiro', 'jz_juizo.ini', 'jz_juizo.herois', 'ser_epilogo.ini', 'ser_epilogo.luz']) ok(cam.includes(c), `${rot}: passa por ${c}`);
    const iMom = ORDEM_MOMENTOS.map(m => momentos.indexOf(m));
    ok(iMom.every((x, i) => x >= 0 && (i === 0 || x > iMom[i - 1])), `${rot}: a música segue os cinco momentos do epílogo em ordem (${momentos.join(', ')})`);
    ok(tocados.some(s => /leao_rugido/.test(s)) && tocados.filter(s => /leao_rugido/.test(s)).length === 1, `${rot}: o rugido toca uma vez, ao entrar no Leão`);
    /* o juízo por herói */
    const vs = ev('JUIZO.julgados()');
    hs.forEach((h, i) => {
      const f = FICHAS[i], v = vs.find(x => x.id === h.id);
      const lado = inicio === 'ajoelhou' && !f.morto ? 'esquerda' : f.esperado;
      const motivo = inicio === 'ajoelhou' && !f.morto ? 'dobrou' : f.motivo;
      ok(v && v.lado === lado && v.motivo === motivo, `${rot}: ${f.nome} (trevas ${f.trevas}${f.pico ? `, pico ${f.pico}` : ''}${f.morto ? ', morto' : ''}) vai para a ${lado} (${motivo}); veio ${v && v.lado} (${v && v.motivo})`);
      ok(h.jz && h.jz.lado === v.lado, `${rot}: ${f.nome} guarda o juízo selado (h.jz)`);
    });
    const dir = vs.filter(v => v.lado === 'direita').length;
    ok(!!R.G.flags.jz_passou_algum === dir > 0 && !!R.G.flags.jz_passou_nenhum === (dir === 0) && !!R.G.flags.jz_desviou_algum === (dir < vs.length), `${rot}: as flags do grupo batem com o juízo`);
    /* o texto do juízo fala de cada herói, do lado certo */
    const herois = R.JUIZO_FIM.txt['juizo.herois']();
    for (const v of vs) { const t = herois.find(p => p.includes(v.nome)) || ''; ok(v.lado === 'direita' ? /direita/.test(t) : /esquerda/.test(t), `${rot}: o texto de ${v.nome} diz ${v.lado}`); }
    /* o final */
    let fin = '';
    try { R.UI.tela = 'final'; fin = R.FINAL.html(); } catch (e) { ok(false, `${rot}: o final desenha (${e.message})`); }
    ok(/Diante do Leão/.test(fin) && !/<h3>Os heróis<\/h3>/.test(fin) && !/<h3>Os Pilares<\/h3>/.test(fin), `${rot}: o final mostra o juízo no lugar dos epílogos do mundo velho`);
    ok((fin.match(/<h3>A Guia<\/h3>/g) || []).length <= 1, `${rot}: a Guia não sai duas vezes no final`);
    textoTodo.push(fin.replace(/<[^>]+>/g, ' '));
    if (escolha === 1) {
      ok(/Tito Juncal/.test(textoTodo.slice(-80).join(' ')), `${rot}: o mártir conhecido levanta com o nome`);
      ok(vs && R.JUIZO_FIM.guiaLado() === 'direita', `${rot}: a Guia de mão dada passa para a direita`);
      ok(R.JUIZO_FIM.txt['trombeta.mortos']().some(p => /Sefa/.test(p)), `${rot}: Sefa levanta no Púlpito`);
    }
    if (escolha === 2) {
      ok(R.JUIZO_FIM.guiaLado() === 'esquerda', `${rot}: a Guia do pacto desvia para a esquerda`);
      const fios = R.JUIZO_FIM.fios();
      ok(fios.some(f => /onze/.test(f)) && !fios.some(f => /Mesa do Velho/.test(f)) && fios.some(f => /Olho de Ouro/.test(f)), `${rot}: o Retorno mostra o mal que o grupo viu e não impediu (os onze, as congregações que ainda rezam)`);
    }
    if (escolha === 3) ok(!R.JUIZO_FIM.fios().some(f => /sangue/.test(f)), `${rot}: com as sete congregações quebradas, nenhum fio de sangue delas`);
    R.UI.tela = 'titulo';
    ev('JUIZO.aposRender()');
    ok(momentos[momentos.length - 1] === null, `${rot}: TRILHA.momento(null) quando o fim acaba`);
  }
}
/* um grupo de um só, que se ajoelhou: ninguém passa, e o fim continua sóbrio e sem beco */
grupo([{ nome: 'Fausta', genero: 'f', trevas: 2 }]);
passear('ajoelhou', 0, 'sozinha e ajoelhada');
ok(R.G.final === 'ser_final_triunfo' && R.G.flags.jz_passou_nenhum, 'sozinha e ajoelhada: chega ao final, e ninguém passa');

/* ---------- 5. a montagem da trombeta lê o mundo, sem inventar ---------- */
grupo(FICHAS.slice(0, 2));
R.G.visitados = { vau_lapides: 9, oasis_vazios: 5, mil_espelhos: 3, cemiterio_velho: 4 };
const mundo = R.JUIZO_FIM.txt['trombeta.mundo']();
for (const id of ['ferrumgard', 'mil_espelhos', 'coracao_seiva', 'palacio_afogado', 'ultimo_fogo', 'vau_lapides', 'oasis_vazios', 'cemiterio_velho']) ok(mundo.some(p => p.includes(ev(`LOCAIS.${id}.n`))), `a trombeta passa por ${ev(`LOCAIS.${id}.n`)}`);
for (const e of ['ceu', 'alto', 'subsolo', 'subsolo/abismo']) { const n = ev(`JUIZO.amb('lug:ferrumgard/${e}')`); ok(n && mundo.some(p => p.includes(n.replace(/^(O|A|Os|As) /, ''))), `a trombeta ouve ${n} (${e} de Ferrumgard, dos dados do mundo)`); }
for (const c of ev('Object.values(REINOS_BAIXO.cidades).map(c => c.n.split(",")[0].replace(/^(O|A) /, ""))')) ok(mundo.some(p => p.includes(c)), `as cidades secretas também ouvem: ${c}`);

/* ---------- 6. criança nunca à esquerda ---------- */
const frases = textoTodo.join(' ').split(/(?<=[.!?])\s+/);
const ruins = frases.filter(f => /crianç|menin[oa]|pequen[oa]s?\b|filh[oa]s? pequen/i.test(f) && /esquerda|sombra comprida|desvi/i.test(f) && !/Nenhuma/.test(f));
ok(!ruins.length, `nenhuma criança vai para a esquerda${ruins.length ? ': ' + ruins.slice(0, 2).join(' | ') : ''}`);
ok(frases.some(f => /crianças passam primeiro/.test(f) && /direita/.test(f)), 'as crianças passam primeiro, e todas para a direita');
for (const n of PROIBIDOS) ok(!textoTodo.join(' ').includes(n), `nenhum "${n}" no texto mostrado`);

console.log(`\n${oks} conferências, ${falhas} falha(s).`);
console.log(falhas ? `${falhas} falha(s).` : 'OK — o Juízo conferido.');
process.exit(falhas ? 1 : 0);
