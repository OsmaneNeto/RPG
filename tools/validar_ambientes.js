#!/usr/bin/env node
/* Valida os ambientes (docs/MUNDO.md §4): esquema, mais política.
   Uso:
     node tools/validar_ambientes.js                    todo o conteúdo autoral (js/amb_*.js) e o mundo gerado inteiro
     node tools/validar_ambientes.js js/amb_ferro.js    só os ambientes registrados por estes arquivos
     node tools/validar_ambientes.js --so-autoral       todo o autoral, sem percorrer o gerado
   Recusa (erro): id fora do formato, estrato inexistente, pai inexistente, texto vazio, história faltando em cidade,
   vila ou capital autoral, ponto sem t, encontro com monstro fora de BEST, nome de obra existente (a lista PROIBIDOS
   do tools/validar.js), símbolo cristão fora do epílogo, criança como alvo, flag sem prefixo amb_, item, cena,
   loja, perícia ou ação inexistentes, e ambiente com menos de 2 opções de ação. */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { carregarJogo } = require('./sonda');

const RAIZ = path.resolve(__dirname, '..');
const args = process.argv.slice(2);
const alvos = args.filter(a => !a.startsWith('--')).map(a => path.resolve(a));
const soAutoral = args.includes('--so-autoral') || alvos.length > 0;

const erros = [], avisos = [];
const erro = (onde, m) => erros.push(`ERRO  ${onde}: ${m}`);
const aviso = (onde, m) => avisos.push(`AVISO ${onde}: ${m}`);

/* ---------- a lista-mestra de obras proibidas mora no tools/validar.js ---------- */
const fonteValidar = fs.readFileSync(path.join(__dirname, 'validar.js'), 'utf8');
const mP = /const PROIBIDOS = (\[[^\]]*\]);/.exec(fonteValidar);
const PROIBIDOS = mP ? vm.runInNewContext(mP[1]) : [];
if (!PROIBIDOS.length) erro('tools/validar.js', 'não achei a lista PROIBIDOS');

/* ---------- quem registrou o quê: cada amb_*.js roda num contexto com um AMB que só anota ---------- */
const arquivosAmb = fs.readdirSync(path.join(RAIZ, 'js')).filter(f => /^amb_[a-z0-9_]+\.js$/.test(f)).map(f => path.join(RAIZ, 'js', f));
const deArquivo = new Map();
for (const arq of arquivosAmb) {
  const ids = [];
  const anota = { registrar: id => { ids.push(id); return true; }, registrarMuitos: m => { const ps = Array.isArray(m) ? m : Object.entries(m || {}); ps.forEach(p => ids.push(p[0])); return ps.length; } };
  const nome = path.relative(RAIZ, arq).replace(/\\/g, '/');
  try { vm.runInNewContext(fs.readFileSync(arq, 'utf8'), { AMB: anota }, { filename: nome }); }
  catch (e) { erro(nome, `não carrega sozinho (o conteúdo autoral só pode usar AMB.registrar e AMB.registrarMuitos): ${String(e.message).split('\n')[0]}`); }
  for (const id of ids) { if (deArquivo.has(id)) aviso(nome, `${id} também registrado em ${deArquivo.get(id)} (vale o último)`); deArquivo.set(id, nome); }
}
const alvoNomes = new Set(alvos.map(a => path.relative(RAIZ, a).replace(/\\/g, '/')));
const doAlvo = id => !alvos.length || alvoNomes.has(deArquivo.get(id));
const onde = id => `${deArquivo.get(id) || 'autoral'} ${id}`;

/* ---------- o jogo inteiro, com uma crônica nova (os ermos nascem aqui) ---------- */
const J = carregarJogo({ mudo: true });
for (const a of J.avisos) erro('carga', a);
const W = J.ev('({ AMB, SRD, C, LOJAS, BEST, AMB_FONTES: typeof AMB_FONTES !== "undefined" ? AMB_FONTES : null, AMB_ADAPT: typeof AMB_ADAPT !== "undefined" ? AMB_ADAPT : null, CRI, novoJogo })');
const { AMB, SRD, C, LOJAS } = W;
try { J.ev('novoJogo([CRI.aleatorio(), CRI.aleatorio()], { nome: "Validação" })'); } catch (e) { aviso('novoJogo', e.message); }
J.ev('AMB.renovar()');

if (W.AMB_FONTES) for (const p of PROIBIDOS) if (!W.AMB_FONTES.politica.PROIBIDOS.includes(p)) erro('js/mundo_fontes.js', `a política não tem o termo proibido "${p}" do tools/validar.js`);
const politicaTexto = s => { const p = PROIBIDOS.find(x => s.includes(x)); if (p) return `nome de obra existente "${p}"`; return W.AMB_FONTES ? W.AMB_FONTES.politica.motivo(s) : ''; };

/* ---------- 1. esquema e regras do núcleo (AMB.validar roda as regras registradas pela raiz) ---------- */
const r = AMB.validar();
for (const e0 of r.erros) {
  const e = String(e0).replace(/^registro: /, '');
  const i = e.indexOf(': ');
  const rid = i > 0 && AMB.ids.valido(e.slice(0, i)) ? e.slice(0, i) : null;
  if (rid && !doAlvo(rid)) continue;
  erro(rid ? onde(rid) : 'núcleo', rid ? e.slice(i + 2) : e);
}
for (const a of r.avisos) aviso('núcleo', a);

/* ---------- 2. o DSL dos pontos contra o jogo real ---------- */
const ACOES = W.AMB_ADAPT && W.AMB_ADAPT.ACOES ? Object.keys(W.AMB_ADAPT.ACOES) : ['masmorra', 'estalagem', 'rumores', 'templo', 'quadro', 'explorar', 'acampar', 'descanso_curto'];
const FX = ['flag', 'limpa', 'soma', 'ouro', 'xp', 'item', 'tira', 'dano', 'cura', 'cond', 'trevas', 'rep', 'sino', 'descobre', 'dias', 'log', 'descanso'];
function valFx(fx, o) {
  for (const [i, f] of (fx || []).entries()) {
    if (!f || typeof f !== 'object') { erro(o, `fx[${i}] inválido`); continue; }
    const ks = Object.keys(f).filter(k => FX.includes(k));
    if (ks.length !== 1) erro(o, `fx[${i}]: um efeito por objeto, entre ${FX.join(', ')} (achei ${Object.keys(f).join(', ')})`);
    if ((f.item && !SRD.itens[f.item]) || (f.tira && !SRD.itens[f.tira])) erro(o, `fx[${i}]: item inexistente "${f.item || f.tira}"`);
    if (f.cond && !SRD.cond[f.cond]) erro(o, `fx[${i}]: condição inexistente "${f.cond}"`);
    if (f.rep && !String(f.rep).startsWith('soc_') && !C.FACCOES[f.rep]) erro(o, `fx[${i}]: facção inexistente "${f.rep}"`);
    if (f.dano !== undefined && (!f.t || !SRD.dano[f.t])) erro(o, `fx[${i}]: dano sem tipo válido (t)`);
    for (const k of ['ouro', 'xp', 'trevas', 'sino', 'dias']) if (f[k] !== undefined && typeof f[k] !== 'number') erro(o, `fx[${i}]: ${k} deve ser número`);
  }
}
function valTeste(te, o) {
  if (!te) return;
  if (te.per && !SRD.pericias[te.per]) erro(o, `perícia inexistente "${te.per}"`);
  if (te.atr && !SRD.ATR.includes(te.atr)) erro(o, `atributo inexistente "${te.atr}"`);
  if (te.sv && !SRD.ATR.includes(te.sv)) erro(o, `salvaguarda inexistente "${te.sv}"`);
}
function valPontos(id, def, o) {
  for (const [i, pt] of (def.pontos || []).entries()) {
    const oo = `${o} pontos[${i}] "${pt && pt.t}"`;
    if (!pt) continue;
    valFx(pt.fx, oo); if (pt.ok) valFx(pt.ok.fx, oo + '.ok'); if (pt.falha) valFx(pt.falha.fx, oo + '.falha');
    valTeste(pt.teste, oo);
    if (pt.cena && !C.cenas[String(pt.cena).split('.')[0]]) erro(oo, `cena inexistente "${pt.cena}"`);
    if (pt.loja && !LOJAS[pt.loja]) erro(oo, `loja inexistente "${pt.loja}"`);
    if (pt.acao && !ACOES.includes(pt.acao)) erro(oo, `acao inexistente "${pt.acao}" (use ${ACOES.join(', ')})`);
    if (pt.ir && !AMB.existe(pt.ir)) erro(oo, `ir para ambiente inexistente "${pt.ir}"`);
  }
  if (def.acesso) { valTeste(def.acesso.teste, o + ' acesso'); if (def.acesso.chave && !SRD.itens[def.acesso.chave]) erro(o + ' acesso', `chave "${def.acesso.chave}" não é item de SRD.itens`); }
}
/* só o que o jogador lê: nome, chamada, textos, história, pontos e o texto de fechado (ids e specs ficam de fora) */
const textosDeJogador = a => (W.AMB_FONTES ? W.AMB_FONTES.politica.textos({ n: a.n, chamada: a.chamada, txt: a.txt, historia: a.historia, pontos: (a.pontos || []).map(p => ({ t: p.t, txt: p.txt, desc: p.desc, mostrar: p.mostrar, ok: p.ok && p.ok.txt, falha: p.falha && p.falha.txt })), fechado: a.acesso && a.acesso.fechado }) : []);
let nAut = 0;
for (const id of AMB.autorais()) {
  if (!doAlvo(id)) continue;
  nAut++;
  const def = J.ev(`AMB.resolver(${JSON.stringify(id)})`);
  const o = onde(id);
  if (def.queda) { erro(o, `não resolve (cai em ${def.id})`); continue; }
  valPontos(id, def, o);
  /* a política do texto já roda como regra do núcleo ([texto]); aqui só sem as fontes ligadas */
  if (!W.AMB_FONTES) for (const [cam, s] of textosDeJogador(def)) { const m = politicaTexto(s); if (m && !(def.tags || []).includes('epilogo')) erro(o, `${cam}: ${m}`); }
  if (def.pontos.length < 2) erro(o, `só ${def.pontos.length} opção(ões) de ação depois do merge (nunca uma opção só)`);
}

/* ---------- 3. o mundo gerado inteiro (a política vale para o texto gerado também) ---------- */
let nGer = 0, nMenos2 = 0, nVazio = 0;
if (!soAutoral) {
  const ruins = new Map();
  AMB.percorrer(id => {
    const a = AMB.resolver(id);
    nGer++;
    if (!a.txt || !a.txt.desc) { nVazio++; if (nVazio <= 5) erro(id, 'ambiente sem txt.desc'); }
    if (a.nivel === 'lug' && a.pontos.length < 2) { nMenos2++; if (nMenos2 <= 10) erro(id, `ambiente gerado com ${a.pontos.length} opção(ões) de ação`); }
    /* nomes e descrições herdados do mapa (LOCAIS) não são texto do motor: saem da conta */
    const L = a.lugar ? J.ev(`LOCAIS[${JSON.stringify(a.lugar)}] || null`) : null;
    const herdado = L ? [L.desc, L.n, L.estalagem].filter(Boolean).sort((x, y) => y.length - x.length) : [];
    const tira = t => (W.AMB_FONTES ? W.AMB_FONTES.politica.semHerdados(t, herdado) : t);
    if (a.autoral) { valPontos(id, a, id); return; } /* o autoral já foi conferido acima, com o arquivo */
    for (const [cam, s] of textosDeJogador(a)) {
      const m = politicaTexto(tira(s));
      if (m) { const k = m; ruins.set(k, (ruins.get(k) || 0) + 1); if (ruins.get(k) <= 3) erro(id, `${cam}: ${m}`); }
    }
    valPontos(id, a, id);
  });
  for (const [m, n] of ruins) if (n > 3) erro('gerado', `${m}: mais ${n - 3} ocorrência(s)`);
}

/* ---------- relatório ---------- */
const cob = AMB.cobertura();
console.log(`Ambientes autorais validados: ${nAut} (arquivos: ${arquivosAmb.map(a => path.basename(a)).join(', ') || 'nenhum'})`);
if (!soAutoral) console.log(`Mundo percorrido: ${nGer} ambientes · sem desc ${nVazio} · lugares com menos de 2 opções ${nMenos2}`);
console.log(`Cobertura: ${cob.total} ambientes, ${cob.autorais} com texto autoral`);
avisos.forEach(a => console.log(a));
erros.forEach(e => console.log(e));
console.log(erros.length ? `\n${erros.length} erro(s), ${avisos.length} aviso(s).` : `\nOK: 0 erros, ${avisos.length} aviso(s).`);
process.exit(erros.length ? 1 : 0);
