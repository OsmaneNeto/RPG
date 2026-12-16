#!/usr/bin/env node
/* Teste dos Mártires da Alva (js/martires*.js, prefixo mr_).
   1. Arco completo de cada mártir de REINOS_MARTIRES: conhecer, laço (2+), vínculo pessoal, sinal, martírio no
      lugar e no rito do reino, salvação rara, resgate, depois (luto, relíquia, a Luz Tripla), morte fora de cena,
      missão, rumor; o martírio escreve morto e salvo; o depois pede a trilha de luto.
   2. Flags: toda flag mr_* lida é escrita pelos mártires; as flags mr_* que os js/amb_*.js leem existem; nenhuma
      flag de outro arquivo é escrita, salvo ser_misericordia (a ligação com a luta final); as externas lidas existem.
   3. Nenhuma criança é vítima: idade dos mártires; frase que fala de criança junto de violência precisa dizer que
      ela vive ou vai para casa; a morte de cada martírio é só a do mártir; nada de violência sexual.
   4. Toda cena: todo nó com 2 ou mais opções, e 2 ou mais visíveis em qualquer combinação de condições.
   5. Sem spoiler na interface e nada cristão explícito; nada de "serafim"; a API MARTIRES funciona.
   Uso: node tools/teste_martires.js [-v] */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const RAIZ = path.resolve(__dirname, '..');
const JS = path.join(RAIZ, 'js');
const ORDEM = require('./ordem');
const args = process.argv.slice(2);
let falhas = 0, oks = 0;
const ok = (c, msg) => { if (!c) { falhas++; console.log('FALHA: ' + msg); } else { oks++; if (args.includes('-v')) console.log('ok    ' + msg); } };

/* ---------- carga: os dados base e todo o conteúdo, na ordem do jogo ---------- */
const ctx = vm.createContext({ console });
const rodar = n => vm.runInContext(fs.readFileSync(path.join(JS, n + '.js'), 'utf8'), ctx, { filename: n + '.js' });
for (const n of ORDEM.base()) rodar(n);
for (const n of ORDEM.conteudo()) rodar(n);
const R = vm.runInContext('({ C, SRD, BEST, LOCAIS, REINOS_MARTIRES, MR_ARCOS: typeof MR_ARCOS !== "undefined" ? MR_ARCOS : null, MARTIRES: typeof MARTIRES !== "undefined" ? MARTIRES : null })', ctx);
const { C, SRD, BEST, LOCAIS } = R;
ok(ORDEM.CONTEUDO.includes('martires'), 'martires está na lista CONTEUDO de tools/ordem.js');
ok(R.MR_ARCOS && R.MARTIRES, 'MR_ARCOS e MARTIRES carregados');
if (!R.MR_ARCOS) process.exit(1);
ok(C.erros.length === 0, 'nenhum erro de registro (' + C.erros.join('; ') + ')');

const DO = o => o && o.origem === 'martires';
const CENAS = Object.values(C.cenas).filter(DO);
const ARCOS = R.MR_ARCOS;
const IDS = Object.keys(ARCOS);

/* ---------- utilidades: percorrer efeitos, condições e textos ---------- */
function efeitosDe(cena) {
  const out = [];
  for (const [nid, no] of Object.entries(cena.nos || {})) {
    (no.fx || []).forEach(f => out.push({ f, nid }));
    for (const op of no.op || []) for (const k of ['fx', 'okFx', 'falhaFx']) (op[k] || []).forEach(f => out.push({ f, nid }));
  }
  return out;
}
function flagsDeCond(se, out) {
  if (se == null) return out;
  if (Array.isArray(se)) { se.forEach(s => flagsDeCond(s, out)); return out; }
  if (typeof se !== 'object') return out;
  if (se.flag) out.push(se.flag);
  if (se.semFlag) out.push(se.semFlag);
  if (se.cont) out.push(se.cont[0]);
  if (se.ou) se.ou.forEach(s => flagsDeCond(s, out));
  if (se.nao) flagsDeCond(se.nao, out);
  return out;
}
const lista = t => (Array.isArray(t) ? t : [t]).filter(x => typeof x === 'string');
function textosCena(cena) {
  const out = [];
  if (cena.t) out.push({ onde: cena.id + '.t', txt: cena.t, ui: true });
  for (const [nid, no] of Object.entries(cena.nos || {})) {
    lista(no.txt).forEach(t => out.push({ onde: `${cena.id}.${nid}`, txt: t, nid }));
    (no.extra || []).forEach(e => lista(e.txt).forEach(t => out.push({ onde: `${cena.id}.${nid}.extra`, txt: t, nid })));
    (no.op || []).forEach((op, i) => out.push({ onde: `${cena.id}.${nid}.op[${i}]`, txt: op.t, nid, ui: true }));
  }
  return out;
}

/* ---------- 1. o arco completo de cada mártir ---------- */
const escritas = new Set(), lidas = new Set(), escritasFora = new Set();
for (const cena of CENAS) for (const { f } of efeitosDe(cena)) for (const k of ['flag', 'soma', 'limpa']) if (f[k]) { escritas.add(f[k]); if (!String(f[k]).startsWith('mr_')) escritasFora.add(f[k]); }
const ganchos = [];
for (const [loc, l] of Object.entries(C.acoes)) l.filter(DO).forEach(a => ganchos.push({ tipo: 'acao', loc, a }));
for (const [loc, l] of Object.entries(C.chegadas)) l.filter(DO).forEach(a => ganchos.push({ tipo: 'chegada', loc, a }));
C.gatilhos.filter(DO).forEach(a => ganchos.push({ tipo: 'gatilho', a }));
C.eventos.filter(DO).forEach(a => ganchos.push({ tipo: 'evento', a }));
C.rumores.filter(DO).forEach(a => ganchos.push({ tipo: 'rumor', a }));
for (const g of ganchos) flagsDeCond(g.a.se, []).forEach(x => lidas.add(x));
for (const cena of CENAS) for (const no of Object.values(cena.nos || {})) {
  (no.extra || []).forEach(e => flagsDeCond(e.se, []).forEach(x => lidas.add(x)));
  (no.op || []).forEach(op => flagsDeCond(op.se, []).forEach(x => lidas.add(x)));
}
(R.MARTIRES.extras || []).forEach(e => flagsDeCond(e.se, []).forEach(x => lidas.add(x)));
const cenasQueLevam = id => ganchos.filter(g => g.a.cena === id || String(g.a.cena).split('.')[0] === id);
const saltosPara = id => CENAS.some(c => Object.values(c.nos).some(no => (no.op || []).some(op => op.cena && String(op.cena).split('.')[0] === id)));
const alcancavel = id => cenasQueLevam(id).length > 0 || saltosPara(id);

ok(R.REINOS_MARTIRES.length === 6, 'REINOS_MARTIRES tem os seis');
for (const m of R.REINOS_MARTIRES) {
  const id = m.id.replace(/^mr_/, '');
  const a = ARCOS[id];
  ok(!!a, `${m.id}: tem arco em MR_ARCOS`);
  if (!a) continue;
  const f = s => 'mr_' + id + '_' + s;
  ok(a.vinculo === m.vinculo && C.VINCULOS.includes(a.vinculo), `${id}: vínculo ${a.vinculo} igual ao do Compêndio (${m.vinculo})`);
  ok(a.idade >= 18, `${id}: adulto (${a.idade} anos)`);
  ok(a.local === m.martirio.onde && !!LOCAIS[a.local], `${id}: martírio em ${a.local}, como no Compêndio (${m.martirio.onde})`);
  const todas = [].concat(a.conhecer, a.laco, [a.pessoal], a.sinal, [a.martirio], a.depois, [a.resgate, a.salvo], a.fora);
  for (const c of todas) ok(!!C.cenas[c], `${id}: a cena ${c} existe`);
  for (const c of todas) if (C.cenas[c]) ok(alcancavel(c), `${id}: alguma ação, chegada, gatilho, evento ou salto leva a ${c}`);
  ok(a.laco.length >= 2, `${id}: 2 ou mais encontros de laço (${a.laco.length})`);
  /* conhecer e laço no lugar do Compêndio */
  const lugaresLaco = ganchos.filter(g => g.tipo === 'acao' && [].concat(a.conhecer, a.laco).includes(g.a.cena)).map(g => g.loc);
  ok(lugaresLaco.filter(l => m.aparece.includes(l)).length >= 2, `${id}: os encontros acontecem nos lugares do Compêndio (${[...new Set(lugaresLaco)].join(', ')})`);
  /* o vínculo de criação */
  ok(ganchos.some(g => g.tipo === 'acao' && g.a.cena === a.pessoal && g.a.vinculo === a.vinculo), `${id}: a cena pessoal ${a.pessoal} sai de uma ação com vinculo: '${a.vinculo}'`);
  /* as flags do arco */
  for (const s of ['conhecido', 'vinculo', 'sinal', 'preso', 'morto', 'salvo', 'testemunha', 'paz', 'resgatado', 'luto', 'negado', 'pintado'])
    ok(escritas.has(f(s)), `${id}: a flag ${f(s)} é escrita`);
  ok(lidas.has(f('morto')) && lidas.has(f('salvo')) && lidas.has(f('conhecido')), `${id}: morto, salvo e conhecido são lidas (ligam o arco)`);
  /* o martírio: no lugar, no rito, com morte e salvação */
  const mt = C.cenas[a.martirio];
  if (mt) {
    ok(mt.trilha === 'luto', `${id}: o martírio pede a trilha de luto`);
    ok(ganchos.some(g => g.tipo === 'chegada' && g.loc === a.local && g.a.cena === a.martirio) && ganchos.some(g => g.tipo === 'acao' && g.loc === a.local && g.a.cena === a.martirio), `${id}: chegada e ação do martírio em ${a.local}`);
    const fx = efeitosDe(mt).map(x => x.f);
    ok(fx.some(x => x.flag === f('morto')) && fx.some(x => x.flag === f('testemunha')), `${id}: o martírio pode matar, diante do grupo`);
    ok(fx.some(x => x.flag === f('salvo')), `${id}: o martírio tem a salvação rara`);
    const nosSalva = Object.entries(mt.nos).filter(([, no]) => (no.op || []).some(op => op.se && Object.values(mt.nos).length));
    ok(nosSalva.length > 0, `${id}: há opção condicionada (o caminho raro pede preparo)`);
    /* a salvação custa: reputação, trevas, dom de preço, item gasto ou flag de caça */
    const custo = fx.some(x => (x.rep && x.v < 0) || (x.trevas > 0) || ['mr_juiz_marcado', 'mr_dom_barra', 'mr_lembranca_paga', 'mr_frio_fila'].includes(x.dom) || x.tira || ['mr_tributo_dobro', 'mr_selo_roubado', 'mr_avela_musgo'].includes(x.flag));
    ok(custo, `${id}: a salvação tem preço`);
    /* a única morte do martírio é a do mártir */
    const mortesOutras = fx.filter(x => x.flag && /_morto$/.test(x.flag) && x.flag !== f('morto'));
    ok(mortesOutras.length === 0 && !fx.some(x => x.mata), `${id}: ninguém mais morre no martírio (nem herói)`);
  }
  /* o depois: luto, relíquia, a Luz Tripla, a missão concluída */
  const dp = C.cenas[a.depois[0]];
  if (dp) {
    ok(dp.trilha === 'luto', `${id}: o depois pede a trilha de luto`);
    const fx = efeitosDe(dp).map(x => x.f);
    ok(fx.some(x => x.dom === a.reliquia) && !!SRD.efeitos[a.reliquia], `${id}: o depois dá a relíquia ${a.reliquia}`);
    ok(fx.some(x => x.flag === f('luto')) && fx.some(x => x.missao === a.missao && x.fim === 'concluida'), `${id}: o depois marca o luto e conclui a missão`);
    ok(fx.some(x => x.flag === f('negado')) && fx.some(x => x.flag === f('pintado')), `${id}: a Igreja da Luz Tripla tenta tomar o morto (negado ou pintado)`);
    ok(ganchos.some(g => g.tipo === 'acao' && g.a.cena === a.depois[0]), `${id}: o depois também tem ação no lugar do túmulo (para quem não viu morrer)`);
  }
  /* missão, rumores, morte fora de cena */
  const mi = C.missoes[a.missao];
  ok(mi && mi.etapas.length === 5 && mi.origem === 'martires', `${id}: missão ${a.missao} com 5 etapas`);
  ok(C.rumores.some(r => DO(r) && flagsDeCond(r.se, []).includes(f('morto'))), `${id}: um rumor conta a morte pelo mundo`);
  ok(ganchos.some(g => g.tipo === 'gatilho' && g.a.cena === f('longe')) && ganchos.some(g => g.tipo === 'gatilho' && g.a.cena === f('noticia')), `${id}: a morte fora de cena (longe e noticia) tem gatilho`);
  ok(escritas.has(f('laco')), `${id}: o contador de laço mr_${id}_laco é usado`);
}
/* as ligações do vínculo com as missões pessoais dos outros arquivos: só leitura, nunca escrita */
for (const cena of CENAS) for (const { f } of efeitosDe(cena)) ok(f.pessoal === undefined, `${cena.id}: não mexe na missão pessoal de ninguém`);

/* ---------- 2. flags coerentes, inclusive com os ambientes ---------- */
for (const fl of lidas) if (String(fl).startsWith('mr_')) ok(escritas.has(fl), `a flag lida ${fl} é escrita pelos mártires`);
ok([...escritasFora].every(x => x === 'ser_misericordia'), `os mártires só escrevem uma flag de fora, ser_misericordia (${[...escritasFora].join(', ')})`);
const fonteTudo = fs.readdirSync(JS).filter(n => n.endsWith('.js')).map(n => fs.readFileSync(path.join(JS, n), 'utf8')).join('\n');
const escritaEmAlgumLugar = fl => new RegExp(`(flag|soma)\\s*:\\s*'${fl}'`).test(fonteTudo) || /^(imp|asp)_/.test(fl);
for (const fl of lidas) if (!String(fl).startsWith('mr_')) ok(escritaEmAlgumLugar(fl), `a flag de fora ${fl} existe em algum arquivo`);
const amb = fs.readdirSync(JS).filter(n => /^amb_.*\.js$/.test(n));
let nAmb = 0;
for (const n of amb) {
  const src = fs.readFileSync(path.join(JS, n), 'utf8');
  for (const m of src.matchAll(/(?:semFlag|flag|limpa)\s*:\s*'(mr_[a-z0-9_]+)'/g)) { nAmb++; ok(escritas.has(m[1]), `${n} lê ${m[1]}, e os mártires escrevem`); }
  for (const m of src.matchAll(/(?:semFlag|flag)\s*:\s*'(mr_[a-z0-9]+)_([a-z]+)'/g)) ok(IDS.includes(m[1].replace(/^mr_/, '')), `${n}: ${m[1]} é um dos seis`);
}
ok(nAmb > 0, `os ambientes leem flags dos mártires (${nAmb})`);
/* a ligação com a luta final */
const voltam = C.cenas.mr_voltam;
ok(voltam && efeitosDe(voltam).some(x => x.f.flag === 'ser_misericordia'), 'mr_voltam marca ser_misericordia (a volta dos mártires na luta final)');
ok(C.gatilhos.some(g => DO(g) && g.cena === 'mr_voltam' && flagsDeCond(g.se, []).includes('ser_desceu')), 'mr_voltam dispara quando o céu desce (ser_desceu)');
ok(BEST.ser_martir && BEST.ser_martir.aliado, 'o aliado ser_martir existe');
const chefes = fs.readFileSync(path.join(JS, 'chefes.js'), 'utf8');
ok(/flag: 'ser_misericordia'/.test(chefes) && /'ser_martir'/.test(chefes), 'a luta final de js/chefes.js traz ser_martir com ser_misericordia');

/* ---------- 3. nenhuma criança é vítima; sem violência sexual ---------- */
const CRIANCA = /\b(criança|crianças|menino|menina|meninos|meninas|filho|filha|filhos|filhas|bebê|bebês)\b/i;
const DANO = /amarr|afog|queim|enforc|morre|morri|morta|morto|sangr|lança|lobo|fogueira|forca|corda|pedra|fogo|espelho lev|esperar de pé|tribunal/i;
const SALVO = /no lugar|para casa|vai crescer|\bvive\b|\bviva\b|\bvivo\b|nasce|nasceu|nascer|cabelo|esconder|esconderam|barco|fugi/i;
const MARTIRIOS = IDS.flatMap(id => [ARCOS[id].martirio, ARCOS[id].resgate, ARCOS[id].fora[1]].filter(Boolean));
for (const cid of new Set(MARTIRIOS)) {
  const cena = C.cenas[cid]; if (!cena) continue;
  for (const t of textosCena(cena)) for (const frase of t.txt.split(/(?<=[.!?])\s+/)) {
    if (CRIANCA.test(frase) && DANO.test(frase)) ok(SALVO.test(frase), `${t.onde}: criança na mesma frase que violência só quando ela vive ou está a salvo: "${frase.slice(0, 120)}"`);
  }
}
const est = C.cenas[ARCOS.estevao.martirio];
ok(est && /no lugar/.test(JSON.stringify(est.nos)) && /criança vive/i.test(JSON.stringify(est.nos)) && /para casa/.test(JSON.stringify(est.nos)), 'Estêvão vai no lugar da criança, e a criança vive e vai para casa');
const todoTexto = CENAS.flatMap(textosCena).map(t => t.txt).join('\n') + '\n' + JSON.stringify(R.MARTIRES.juizo) + JSON.stringify(R.MARTIRES.vivos);
ok(!/estupr|violentad|abuso sexual|sexual|\bnua\b|\bnu\b|despid/i.test(todoTexto), 'nada de violência sexual nem nudez');

/* ---------- 4. toda cena tem 2 ou mais opções, em qualquer combinação ---------- */
function compilar(se, ids) {
  if (se == null) return () => true;
  if (Array.isArray(se)) { const fs2 = se.map(x => compilar(x, ids)); return a => fs2.every(g => g(a)); }
  const partes = [];
  const at = (k, neg) => { ids.add(k); partes.push(neg ? a => !a(k) : a => a(k)); };
  let resto = false;
  for (const [k, v] of Object.entries(se)) {
    if (k === 'nao') { const g = compilar(v, ids); partes.push(a => !g(a)); }
    else if (k === 'flag') at('f:' + v, false);
    else if (k === 'semFlag') at('f:' + v, true);
    else if (k === 'ou') { const gs = v.map(x => compilar(x, ids)); partes.push(a => gs.some(g => g(a))); }
    else resto = true;
  }
  if (resto) at('x:' + JSON.stringify(se), false);
  return a => partes.every(g => g(a));
}
function minimo(ops) {
  const ids = new Set();
  const gs = ops.map(op => compilar(op.se, ids));
  const l = [...ids];
  if (l.length > 14) return ops.filter(op => !op.se).length;
  let min = Infinity;
  for (let m = 0; m < (1 << l.length); m++) { const a = k => !!(m & (1 << l.indexOf(k))); min = Math.min(min, gs.filter(g => g(a)).length); }
  return min;
}
let nNos = 0;
for (const cena of CENAS) for (const [nid, no] of Object.entries(cena.nos)) {
  nNos++;
  const ops = no.op || [];
  ok(ops.length >= 2, `${cena.id}.${nid}: 2 ou mais opções (${ops.length})`);
  ok(minimo(ops) >= 2, `${cena.id}.${nid}: 2 ou mais opções visíveis em qualquer combinação`);
}
ok(nNos > 300, `nós percorridos: ${nNos}`);

/* ---------- 5. sem spoiler, nada cristão explícito, nada de serafim, a API ---------- */
const SPOILER = /morre|morte|mártir|martír|fogueira|enforc|queimad|afoga|pesagem|tribunal dos dez|sexta das feras|forca de quatro/i;
const ESTADO_FLAG = /^mr_[a-z]+_(sinal|preso|morto|salvo|resgatado)$|^(ser_desceu|mr_[a-z]+_divida)$/;
for (const g of ganchos.filter(x => x.tipo === 'acao')) {
  const condEstado = flagsDeCond(g.a.se, []).some(x => ESTADO_FLAG.test(x) && JSON.stringify(g.a.se).includes(`flag":"${x}`));
  if (!condEstado) ok(!SPOILER.test(g.a.t), `ação "${g.a.t}" (${g.loc}) não entrega o que vem`);
}
for (const id of IDS) {
  const mi = C.missoes[ARCOS[id].missao]; if (!mi) continue;
  ok(!SPOILER.test(mi.n) && !SPOILER.test(mi.desc) && !SPOILER.test(mi.etapas[0]) && !SPOILER.test(mi.etapas[1]), `missão ${mi.id}: nome, descrição e primeiras etapas sem spoiler`);
}
const CRISTAO = /\b(cruz|cruzes|crucific\w*|cristo|cristã|cristão|jesus|Deus|anjo|anjos|bíblia|evangelho|messias|ressurrei\w*|apóstolo|trindade|santíssim\w*|leão)\b/i;
for (const cena of CENAS) for (const t of textosCena(cena)) ok(!CRISTAO.test(t.txt), `${t.onde}: nada cristão explícito`);
const fontesMr = fs.readdirSync(JS).filter(n => /^martires(_\d+)?\.js$/.test(n));
ok(fontesMr.length >= 2, `arquivos dos mártires: ${fontesMr.join(', ')}`);
for (const n of fontesMr) {
  const src = fs.readFileSync(path.join(JS, n), 'utf8');
  ok(!/serafim|seraphim/i.test(src), `${n}: não usa "serafim"`);
  const serIds = [...src.matchAll(/'(ser_[a-z_]+)'/g)].map(m => m[1]);
  ok(serIds.every(x => ['ser_misericordia', 'ser_desceu', 'ser_fim', 'ser_martir'].includes(x)), `${n}: só usa as flags e o aliado ser_* que já existem (${[...new Set(serIds)].join(', ') || 'nenhum'})`);
}
for (const id of Object.keys(C.cenas).filter(k => DO(C.cenas[k]))) ok(id.startsWith('mr_'), `cena ${id} com prefixo mr_`);
/* a API MARTIRES */
const M = R.MARTIRES;
ok(M.ids.length === 6 && M.ids.every(i => ARCOS[i]), 'MARTIRES.ids são os seis');
vm.runInContext('var G = { flags: { mr_tito_conhecido: 1, mr_tito_vinculo: 1, mr_anselmo_preso: 1, mr_jamila_morto: 1, mr_jamila_testemunha: 1, mr_hualin_salvo: 1, mr_avela_resgatado: 1, mr_estevao_sinal: 1 } };', ctx);
ok(M.estado('tito') === 'vinculo' && M.estado('anselmo') === 'preso' && M.estado('jamila') === 'morto' && M.estado('hualin') === 'salvo' && M.estado('avela') === 'resgatado' && M.estado('estevao') === 'cerco', 'MARTIRES.estado lê as flags');
ok(M.mortos().join() === 'jamila' && M.testemunhados().join() === 'jamila', 'MARTIRES.mortos e testemunhados');
ok(M.ids.every(i => typeof M.juizo[i] === 'string' && typeof M.vivos[i] === 'string') && M.nome('hualin') === 'Hua-Lin', 'MARTIRES.juizo, vivos e nome para os seis');
ok(Array.isArray(M.extras) && M.extras.length === 13 && M.extras.every(e => e.se && typeof e.txt === 'string'), 'MARTIRES.extras: 13 parágrafos com condição');

console.log(falhas ? `\n${falhas} falha(s), ${oks} ok.` : `\nOK — ${oks} verificações, nenhuma falha.`);
process.exit(falhas ? 1 : 0);
