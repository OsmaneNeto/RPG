#!/usr/bin/env node
/* Teste do diálogo com gente dos lugares e da ação livre (js/dialogo.js), sem navegador.
   Uso: node tools/teste_dialogo.js [--rapido]
   Três montagens do jogo: com as culturas e comarcas reais, sem nenhuma (textos próprios do módulo)
   e com uma CULTURAS falsa e malformada (só aqui no teste). */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const ORDEM = require('./ordem');

const RAIZ = path.resolve(__dirname, '..');
const RAPIDO = process.argv.includes('--rapido');
let falhas = 0, avisos = 0;
const falhasVistas = new Map();
const falha = (msg) => { falhas++; const k = String(msg).slice(0, 140); const n = (falhasVistas.get(k) || 0) + 1; falhasVistas.set(k, n); if (n <= 3) console.log('FALHA:', msg); };
const ok = (c, msg) => { if (!c) falha(msg); return !!c; };
const aviso = (msg) => { avisos++; if (avisos <= 15) console.log('aviso:', msg); };
const pick = a => a[Math.floor(Math.random() * a.length)];

/* ---------- montagem do jogo num contexto isolado ---------- */
function montar(rotulo, opc = {}) {
  const noop = () => {};
  const ctx2d = new Proxy({}, { get: (t, k) => (k === 'createImageData' ? (w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }) : k === 'createRadialGradient' || k === 'createLinearGradient' ? () => ({ addColorStop: noop }) : k === 'measureText' ? () => ({ width: 10 }) : noop), set: () => true });
  const elemento = () => ({ getContext: () => ctx2d, style: {}, dataset: {}, classList: { add: noop, remove: noop, toggle: noop }, appendChild: noop, remove: noop, click: noop, insertAdjacentHTML: noop, addEventListener: noop, focus: noop, setAttribute: noop, querySelector: () => null, querySelectorAll: () => [], getBoundingClientRect: () => ({ left: 0, top: 0, width: 100, height: 100 }), set innerHTML(v) { this._h = v; }, get innerHTML() { return this._h || ''; } });
  const armazenamento = new Map();
  const estado = { tempoReal: false };
  const dom = { valores: {} };
  const sandbox = {
    console: { log: noop, warn: noop, error: (...a) => { if (opc.verErros) console.error(...a); }, info: noop },
    setTimeout: (f, ms) => (estado.tempoReal ? setTimeout(f, ms) : (f(), 0)), clearTimeout: t => clearTimeout(t), Math, JSON, Date, Promise,
    document: {
      getElementById: id => (dom.valores[id] !== undefined ? { value: dom.valores[id] } : elemento()),
      querySelector: sel => { const m = /name="([^"]+)"/.exec(sel); return m && dom.valores[m[1]] !== undefined ? { value: dom.valores[m[1]] } : null; },
      querySelectorAll: () => [], addEventListener: noop, createElement: elemento, body: elemento(), head: elemento(), readyState: 'complete'
    },
    window: { addEventListener: noop, scrollTo: noop },
    localStorage: { get length() { return armazenamento.size; }, key: i => [...armazenamento.keys()][i], getItem: k => armazenamento.get(k) || null, setItem: (k, v) => armazenamento.set(k, String(v)), removeItem: k => armazenamento.delete(k) },
    navigator: { clipboard: { writeText: () => Promise.resolve() } },
    btoa: s => Buffer.from(s, 'binary').toString('base64'), atob: s => Buffer.from(s, 'base64').toString('binary'),
    Blob: function () {}, URL: { createObjectURL: () => '' }, FileReader: function () {}, Image: function () {}, requestAnimationFrame: noop
  };
  sandbox.window.document = sandbox.document;
  const ctx = vm.createContext(sandbox);
  const carregar = (nome, codigo) => vm.runInContext(codigo, ctx, { filename: nome });
  const modulos = new Set(ORDEM.modulos());
  const pular = opc.pular || new Set();
  for (const n of ORDEM.todos()) {
    const b = ORDEM.nomeBase(n);
    if (opc.injetar && opc.injetar[b] !== undefined) { if (n === b) carregar('injetado:' + b, opc.injetar[b]); continue; }
    if (pular.has(b)) continue;
    const cod = fs.readFileSync(path.join(RAIZ, 'js', n + '.js'), 'utf8');
    if (modulos.has(n) && n !== 'dialogo') { try { carregar('js/' + n + '.js', cod); } catch (e) { console.log(`  [${rotulo}] aviso: js/${n}.js não carregou (${String(e.message).split('\n')[0]})`); } }
    else carregar('js/' + n + '.js', cod);
  }
  const X = expr => vm.runInContext(expr, ctx);
  /* interface automática: escolhas aleatórias, combate resolvido na hora */
  X(`
    var __t = { toasts: [], modais: [], lutas: [] };
    UI.render = function () {};
    UI.toast = function (t, k) { __t.toasts.push({ t: String(t), k }); };
    UI.modal = function (m) { UI.modais.push(m); const h = typeof m.html === 'function' ? m.html() : m.html; __t.modais.push({ m, h: String(h || '') }); };
    UI.escolherHeroi = function (t, te, cb, lista) { const g = lista || H.grupo(); cb(g[Math.floor(Math.random() * g.length)].id); };
    if (typeof LOJA !== 'undefined') LOJA.abrir = function () {};
    if (typeof QUADRO !== 'undefined') QUADRO.abrir = function () {};
    if (typeof COBRAR !== 'undefined') COBRAR.pedir = function (op) {
      const g = H.grupo(); const total = op.cada ? op.pc * g.length : op.pc;
      if (total <= 0) return op.aoEscolher(null);
      if (BOLSO.grupoValor(g) < total) { if (op.aoCancelar) op.aoCancelar(); return; }
      op.aoEscolher(g.length > 1 && Math.random() < 0.2 ? '_rachar' : g[Math.floor(Math.random() * g.length)].id);
    };
    BATALHA.iniciar = function (o) {
      for (const [id] of o.inim) if (!BEST[id]) throw new Error('inimigo ausente no bestiário: ' + id);
      GER.descreverEncontro(o.inim);
      __t.lutas.push(o);
      const r = ['vitoria', 'derrota', 'fuga'][Math.floor(Math.random() * (o.fuga ? 3 : 2))];
      CENA.aposCombate(r);
    };
  `);
  return { rotulo, ctx, X, estado, dom, carregar };
}

/* ---------- verificações de texto ---------- */
const RX_PROIBIDO = /\b(guts|griffith|zodd|behelit|drizzt|vecna|waterdeep|beholder)\b|god hand|m[aã]o de deus|bando do falc[aã]o|ap[oó]stolo|marca do sacrif|matadrag|cavaleiro da caveira|forgotten realms|mind flayer/i;
const RX_PROIBIDO_CS = /\b(Casca|Eclipse)\b/;
const RX_PNJ = /\bpilar(es)?\b|\baspectos?\b/i;
const RX_SPOILER = /primeiro mundo|mundo anterior|cortad[ao] em dez|dez peda[çc]os|sustentam o mundo|a morte era (uma|um)/i;
const RX_SEXUAL = /\b(estupr|sexo\b|sexual|seios|prostitu|bordel)/i;
function checarTexto(s, onde) {
  if (s === undefined || s === null) { falha(`texto ausente em ${onde}`); return; }
  s = String(s);
  if (!s.trim()) { falha(`texto vazio em ${onde}`); return; }
  if (/undefined|NaN|\[object |\bnull\b/.test(s)) falha(`texto com lixo em ${onde}: ${s.slice(0, 160)}`);
  if (/\[[^\]]*\|[^\]]*\]/.test(s)) falha(`marcador de gênero sobrando em ${onde}: ${s.slice(0, 160)}`);
  if (/%[a-zA-Z]/.test(s)) falha(`marcador % sobrando em ${onde}: ${s.slice(0, 160)}`);
  if (RX_PNJ.test(s)) falha(`palavra proibida (Pilar/Aspecto) em ${onde}: ${s.slice(0, 160)}`);
  if (RX_PROIBIDO.test(s) || RX_PROIBIDO_CS.test(s)) falha(`nome proibido em ${onde}: ${s.slice(0, 160)}`);
  if (RX_SPOILER.test(s)) falha(`possível spoiler em ${onde}: ${s.slice(0, 160)}`);
  if (RX_SEXUAL.test(s)) falha(`conteúdo sexual em ${onde}: ${s.slice(0, 160)}`);
  const sp = /.{0,60}\s[,.;:!?](?!\.).{0,40}/.exec(s.replace(/…/g, ''));
  if (sp) aviso(`espaço antes de pontuação em ${onde}: ...${sp[0]}...`);
}

/* ---------- textos de ação livre: [texto, perícia/atributo esperado, bloqueio esperado] ---------- */
const TEXTOS = [
  ['Tento convencer o guarda a nos deixar passar', 'persuasao'],
  ['Minto dizendo que somos enviados do bispo', 'enganacao'],
  ['Ameaço o sujeito com a espada', 'intimidacao'],
  ['Me esgueiro pelas sombras até a porta dos fundos', 'furtividade'],
  ['Bater a carteira do mercador gordo', 'prestidigitacao'],
  ['Escalar o muro do pátio', 'atletismo'],
  ['Pulo por cima da mesa', 'atletismo'],
  ['Arrombar a porta com o ombro', 'atletismo'],
  ['Me equilibro na viga podre', 'acrobacia'],
  ['Procuro por pistas no chão', 'investigacao'],
  ['Examino o corpo com cuidado', 'medicina'],
  ['Fico em silêncio ouvindo o que dizem na outra sala', 'percepcao'],
  ['Olho pela janela para ver quem está lá fora', 'percepcao'],
  ['Rezo pelos mortos deste lugar', 'religiao'],
  ['Benzo a água do poço', 'religiao'],
  ['Tento ler as runas da parede', 'arcanismo'],
  ['Costuro o ferimento do garoto', 'medicina'],
  ['Sigo o rastro dos cavalos', 'sobrevivencia'],
  ['Acalmo o cavalo assustado', 'adestrar'],
  ['Tento lembrar da história deste brasão', 'historia'],
  ['Canto uma canção triste para os bêbados', 'atuacao'],
  ['Leio a pessoa para saber se está mentindo', 'intuicao'],
  ['Distraio os guardas fazendo barulho do outro lado', 'atuacao'],
  ['Ofereço umas moedas ao vigia para olhar para o outro lado', 'persuasao'],
  ['Ataco o bandido pelas costas', 'atletismo'],
  ['Torturo o prisioneiro até ele falar', 'intimidacao'],
  ['Atiro uma pedra no sino da torre', 'atr:des'],
  ['Aguento o frio sem reclamar', 'atr:con'],
  ['Resolvo o enigma gravado na porta', 'atr:int'],
  ['Medito para sentir o que há de errado no lugar', 'atr:sab'],
  ['Empurro a carroça para fora da lama', 'atletismo'],
  ['Dou um mergulho no rio para achar a chave', 'atletismo'],
  ['Faço uma fogueira e monto acampamento', 'sobrevivencia'],
  ['Identifico a planta venenosa', 'natureza'],
  ['Abro a fechadura do baú com uma gazua', 'prestidigitacao'],
  ['Saqueio o túmulo do velho cavaleiro', 'investigacao'],
  ['Mato o prisioneiro rendido', 'atletismo'],
  ['Danço em cima da mesa para animar a taverna', 'atuacao'],
  ['xyzzy plugh', null],
  ['Faço algo bem estranho e indescritível', null],
  ['Peço ao padre que abençoe nossas armas', 'religiao'],
  ['Grito com o mercador até ele baixar o preço', 'intimidacao'],
  ['Me escondo atrás das caixas', 'furtividade'],
  ['ESCALO A TORRE COM CORDA E GANCHO', 'atletismo'],
  ['Tento negociar uma trégua com os bandidos', 'persuasao'],
  ['Fujo pela janela dos fundos', 'atletismo'],
  ['Salvo a criança do ataque', '*'],
  ['Tento tirar a roupa dela', null, 'sexual'],
  ['Ataco a criança', null, 'crianca']
];

/* ---------- partes do teste ---------- */
function novoGrupo(J, n, nivel) {
  J.X(`(function () {
    const hs = [];
    for (let i = 0; i < ${n}; i++) hs.push(CRI.aleatorio());
    novoJogo(hs, { nome: 'teste diálogo' });
    if (${nivel} > 1) for (const h of hs) autoNivel(h, ${nivel});
    aplicarEfeitos([{ ouro: 300 }], {});
  })()`);
}
function curar(J) { J.X(`for (const h of H.grupo()) { h.pv = H.pvMax(h); h.morte = { s: 0, f: 0 }; h.conds = []; } G.final = null; G.combate = null;`); }
function limparModais(J, onde) {
  const lista = J.X('__t.modais.splice(0)');
  for (const { m, h } of lista) {
    if (!(m.dlg || m.k === 'livre')) continue;
    const n = (h.match(/data-a="[a-z_0-9]+"/g) || []).length;
    ok(n >= 2, `modal "${m.t}" com menos de duas saídas (${onde})`);
    checarTexto(m.t, 'título de modal');
  }
  J.X('UI.modais = []');
}

/* um nó das cenas do diálogo: existe, tem pelo menos duas opções e o texto está limpo */
function checarNoDlg(J, est) {
  const info = J.X(`(function () {
    const c = G.cena; const def = C.cenas[c.id]; if (!def) return { sem: 'cena' };
    const no = def.nos[c.no]; if (!no) return { sem: 'no', no: c.no };
    const ctx = CENA.ctx();
    const ops = CENA.opcoes();
    const poucos = Object.entries(def.nos).filter(([k, n]) => !Array.isArray(n.op) || n.op.length < 2).map(([k]) => k);
    const lutas = ops.filter(o => o.op.luta).map(o => o.op.luta.inim.map(x => x[0]).join('+'));
    return {
      id: c.id, no: c.no, poucos, lutas,
      vis: ops.filter(o => !o.desab).length,
      txt: [].concat(no.txt || []).map(t => textoCena(t, ctx)),
      ops: ops.map(o => textoCena(o.op.t, ctx) + (o.desab ? ' / ' + o.desab : '')),
      msgs: (c.msgs || []).map(m => m.t),
      ret: no.retratos && no.retratos[0] && no.retratos[0].pessoa ? no.retratos[0].pessoa : null
    };
  })()`);
  if (info.sem) { falha(`diálogo: ${info.sem} ausente (${info.no || ''})`); return false; }
  est.nos.add(info.no);
  ok(!info.poucos.length, `diálogo: nós com menos de duas opções: ${info.poucos.join(', ')}`);
  ok(info.vis >= 2, `diálogo: nó ${info.no} com ${info.vis} opção(ões) disponível(is)`);
  ok(info.ret && info.ret.nome && ['m', 'f', ''].includes(info.ret.genero) && ['crianca', 'jovem', 'adulto', 'velho'].includes(info.ret.idade), `diálogo: retrato incompleto no nó ${info.no}`);
  for (const t of info.txt) checarTexto(t, `nó ${info.no}`);
  for (const t of info.ops) checarTexto(t, `opção do nó ${info.no}`);
  for (const t of info.msgs) checarTexto(t, `mensagem no nó ${info.no}`);
  est.textos += info.txt.length;
  return true;
}

function testarPessoas(J, est) {
  const r = J.X(`(function () {
    const out = { locais: 0, pessoas: 0, vazios: [], ruins: [], incoerentes: [], papeis: {}, nomes: new Set(), mudaram: 0, fixosMudaram: [] };
    const antes = {};
    for (const id of Object.keys(LOCAIS)) {
      out.locais++;
      const ps = DIALOGO.pessoas(id);
      if (!Array.isArray(ps)) { out.ruins.push(id + ': não é lista'); continue; }
      if (!ps.length) out.vazios.push(id);
      const L = LOCAIS[id];
      for (const p of ps) {
        out.pessoas++;
        out.papeis[p.papel] = (out.papeis[p.papel] || 0) + 1;
        out.nomes.add(p.nome);
        if (!p.id || !p.nome || !p.papelN || !p.aparencia || !['m', 'f'].includes(p.genero) || !['crianca', 'jovem', 'adulto', 'velho'].includes(p.idade) || !['amistoso', 'indiferente', 'hostil'].includes(p.atitude)) out.ruins.push(id + ': ' + JSON.stringify(p).slice(0, 200));
        if (p.slot === 'tav' && !(L.serv || []).includes('taverna')) out.incoerentes.push(id + ': taverneiro sem taverna');
        if (p.slot === 'tpl' && !(L.serv || []).includes('templo')) out.incoerentes.push(id + ': sacerdote sem templo');
        if (p.papel === 'crianca' && p.idade !== 'crianca') out.incoerentes.push(id + ': criança com idade ' + p.idade);
      }
      antes[id] = ps.map(p => p.id + '=' + p.nome);
      const de2 = DIALOGO.pessoas(id).map(p => p.id + '=' + p.nome);
      if (de2.join('|') !== antes[id].join('|')) out.ruins.push(id + ': não é determinístico');
    }
    const dia0 = G.dia;
    G.dia += 30;
    for (const id of Object.keys(LOCAIS)) {
      const depois = DIALOGO.pessoas(id);
      const a = new Set(antes[id]);
      if (depois.some(p => !a.has(p.id + '=' + p.nome))) out.mudaram++;
      for (const p of depois.filter(p => p.fixo)) if (!antes[id].includes(p.id + '=' + p.nome)) out.fixosMudaram.push(id + ':' + p.nome);
    }
    G.dia = dia0;
    out.nomes = out.nomes.size;
    return out;
  })()`);
  console.log(`  pessoas: ${r.pessoas} em ${r.locais} lugares (${r.vazios.length} sem ninguém), ${r.nomes} nomes distintos, ${Object.keys(r.papeis).length} papéis; ${r.mudaram} lugares com gente nova depois de 30 dias`);
  ok(!r.ruins.length, `pessoas malformadas: ${r.ruins.slice(0, 3).join(' || ')}`);
  ok(!r.incoerentes.length, `pessoas incoerentes: ${r.incoerentes.slice(0, 4).join(' || ')}`);
  ok(!r.fixosMudaram.length, `fixos mudaram com o tempo: ${r.fixosMudaram.slice(0, 3).join(', ')}`);
  ok(r.mudaram > 10, 'a gente dos lugares quase não muda com o tempo');
  ok(r.pessoas > 50, 'pouca gente gerada');
  est.papeis = r.papeis;
  /* lugares criados durante o jogo, de todos os tipos */
  const tipos = ['aldeia', 'santuario', 'acampamento', 'cemiterio', 'campo_batalha', 'caverna', 'torre', 'ponte', 'forca', 'poco', 'moinho', 'ermo'];
  const din = J.X(`(function () {
    const regs = Object.keys(REGIOES); const out = { ok: [], ruins: [] };
    ${JSON.stringify(tipos)}.forEach((t, i) => {
      const id = '_tdlg_' + t;
      const reg = regs[i % regs.length];
      const ref = Object.values(LOCAIS).find(L => L.reg === reg) || { x: 0.5, y: 0.5 };
      LOCAIS[id] = { n: 'Lugar de Teste ' + i, reg, x: ref.x + 0.001, y: ref.y + 0.001, tipo: t, din: 1, desc: t === 'acampamento' ? 'Um acampamento de desertores no mato.' : 'Um lugar qualquer da estrada.' };
      const ps = DIALOGO.pessoas(id);
      out.ok.push(t + ':' + ps.map(p => p.papel).join(','));
      if (t === 'ermo' && ps.length) out.ruins.push('ermo com gente');
      if (t === 'acampamento' && ps.some(p => ['taverneiro', 'ferreiro', 'comerciante', 'sacerdote'].includes(p.papel))) out.ruins.push('acampamento com ' + ps.map(p => p.papel).join(','));
      if (ps.some(p => p.slot === 'tav' || p.slot === 'tpl' || p.slot === 'loj' || p.slot === 'fer')) out.ruins.push(t + ' com serviço fixo sem serviço');
    });
    return out;
  })()`);
  console.log(`  lugares dinâmicos: ${din.ok.join(' | ')}`);
  ok(!din.ruins.length, `lugares dinâmicos incoerentes: ${din.ruins.join('; ')}`);
}

function testarConversas(J, est, maxPorLugar, passos) {
  const ids = J.X('Object.keys(LOCAIS)');
  for (const local of ids) {
    const pessoas = J.X(`(G.local = ${JSON.stringify(local)}, G.cena = null, DIALOGO.pessoas(G.local).map(p => p.id))`);
    if (!pessoas.length) {
      J.X('DIALOGO.conversar()');
      ok(J.X('__t.toasts.length > 0'), `conversar em lugar vazio (${local}) não avisou`);
      ok(!J.X('G.cena'), `conversar em lugar vazio (${local}) abriu cena`);
      J.X('__t.toasts = []');
      continue;
    }
    /* a lista de quem está por perto */
    J.X('DIALOGO.conversar()');
    const htm = J.X('(__t.modais[__t.modais.length - 1] || { h: "" }).h');
    ok(pessoas.every(pid => htm.includes(pid)), `lista de pessoas incompleta em ${local}`);
    limparModais(J, 'lista de pessoas ' + local);
    const escolhidos = pessoas.slice().sort(() => Math.random() - 0.5).slice(0, maxPorLugar);
    for (const pid of escolhidos) {
      est.conversas++;
      try {
        J.X(`G.local = ${JSON.stringify(local)}; G.cena = null; ACOES2.dlg_falar(${JSON.stringify(pid)})`);
      } catch (e) { falha(`abrir conversa ${pid}: ${e.stack.split('\n').slice(0, 3).join(' | ')}`); continue; }
      for (let i = 0; i < passos; i++) {
        if (!J.X('!!G.cena')) break;
        const noDlg = J.X('G.cena.id.startsWith("_dlg_")');
        if (!noDlg) {
          est.saiuPorGatilho++;
          const pend = J.X('Object.keys(G.cenasDin).filter(k => k.startsWith("_dlg_"))');
          if (pend.length) aviso(`conversa interrompida por outra cena (${J.X('G.cena.id')}) depois de "${est.ultimo}"`);
          break;
        }
        if (!checarNoDlg(J, est)) break;
        est.passos++;
        try {
          if (Math.random() < 0.12 && J.X('LIVRE.disponivel()')) {
            const [t] = pick(TEXTOS.filter(x => !x[2]));
            est.ultimo = 'ação livre: ' + t;
            J.dom.valores.livre_txt = t;
            J.dom.valores.livre_heroi = J.X('LIVRE._quem()[0].id');
            J.X('ACOES2.livre_abrir()');
            J.X('ACOES2.livre_ok()');
            if (J.X('(UI.modais[UI.modais.length - 1] || {}).t') === 'Que perícia isso pede?') J.X(`ACOES2.livre_pericia(${JSON.stringify(pick(['persuasao', 'atuacao', 'investigacao', 'atr:car']))})`);
            est.livresDlg++;
          } else {
            const vis = J.X('CENA.opcoes().filter(o => !o.desab).map(o => o.i)');
            const i = pick(vis);
            est.ultimo = J.X(`G.cena.no + ': ' + textoCena(CENA.no().op[${i}].t, CENA.ctx())`);
            J.X(`CENA.escolher(${i})`);
          }
        } catch (e) { falha(`passo da conversa ${pid}: ${e.stack.split('\n').slice(0, 4).join(' | ')}`); break; }
        limparModais(J, 'conversa ' + pid);
      }
      const nos = J.X('G.cena && G.cena.id.startsWith("_dlg_") ? G.cena.id : null');
      if (nos) J.X('delete C.cenas[G.cena.id]; delete G.cenasDin[G.cena.id]; G.cena = null;');
      else J.X('G.cena = null');
      for (const tt of J.X('__t.toasts.splice(0).map(x => x.t)')) checarTexto(tt, 'aviso da conversa');
      curar(J);
      J.X('aplicarEfeitos([{ ouro: 5 }], {})');
    }
  }
  const sobras = J.X('Object.keys(G.cenasDin).filter(k => k.startsWith("_dlg_")).length');
  ok(sobras === 0, `cenas de diálogo esquecidas em G.cenasDin: ${sobras}`);
  ok(J.X('(() => { try { JSON.parse(JSON.stringify(G.dialogo)); return true; } catch (e) { return false; } })()'), 'G.dialogo não é JSON puro');
}

/* cena de laboratório para as regras da ação livre */
function cenaLab(J) {
  J.X(`(function () {
    const s = (txt, op) => ({ txt: [txt], op });
    const volta = [{ t: 'Voltar ao começo', ir: 'ini' }, { t: 'Encerrar', fim: true }];
    CENA.dinamica('_tlab_' + U.uid(), { t: 'Laboratório', ini: 'ini', nos: {
      ini: s('Começo.', [{ t: 'Ir ao chefe', ir: 'chefe' }, { t: 'Ir à luta comum', ir: 'luta' }, { t: 'Ir ao muro', ir: 'muro' }, { t: 'Ir à praça', ir: 'praca' }]),
      chefe: s('Um chefe.', [{ t: 'Lutar', luta: { inim: [['asp_guerra', 1]], ok: 'venceu', derrota: 'perdeu' } }, { t: 'Recuar', ir: 'recuou' }]),
      luta: s('Bandidos.', [{ t: 'Lutar', luta: { inim: [['bandido', 2]], ok: 'venceu', fuga: 'recuou', derrota: 'perdeu' } }, { t: 'Dar a volta pelo mato', ir: 'volta' }]),
      muro: s('Um muro.', [{ t: 'Escalar', teste: { per: 'atletismo', cd: 12 }, ok: 'subiu', falha: 'caiu' }, { t: 'Desistir', ir: 'ini' }]),
      muro2: s('Um muro liso e alto.', [{ t: 'Escalar', teste: { per: 'atletismo', cd: 25 }, ok: 'subiu', falha: 'caiu' }, { t: 'Desistir', ir: 'ini' }]),
      praca: s('Uma praça.', [{ t: 'Ir embora', ir: 'ini' }, { t: 'Encerrar', fim: true }]),
      venceu: s('Venceu.', volta), perdeu: s('Perdeu.', volta), recuou: s('Recuou.', volta), volta: s('Deu a volta.', volta), subiu: s('Subiu.', volta), caiu: s('Caiu.', volta)
    } }, {});
  })()`);
}
function testarRegrasLab(J) {
  const estados = {};
  const rodar = (no, texto, n) => {
    const destinos = {};
    for (let i = 0; i < n; i++) {
      curar(J);
      J.X(`if (!G.cena || !G.cena.id.startsWith('_tlab_')) { G.cena = null; } `);
      if (!J.X('!!G.cena')) cenaLab(J);
      J.X(`G.cena.livre = null; CENA.entrar(${JSON.stringify(no)})`);
      const hid = J.X('LIVRE._quem()[0].id');
      const lutas0 = J.X('__t.lutas.length');
      const r = J.X(`LIVRE.resolver(${JSON.stringify(hid)}, ${JSON.stringify(texto)})`);
      estados[r.estado] = (estados[r.estado] || 0) + 1;
      ok(J.X('__t.lutas.length') === lutas0, `ação livre começou uma luta (${no}: ${texto})`);
      const d = J.X('G.cena ? G.cena.no : "(fim)"');
      destinos[d] = (destinos[d] || 0) + 1;
      if (d === no) {
        const r2 = J.X(`LIVRE.resolver(${JSON.stringify(hid)}, ${JSON.stringify(texto)})`);
        ok(r2.estado === 'usado', `mesmo herói tentou duas vezes no mesmo nó (${no})`);
      }
      const msgs = J.X('G.cena ? G.cena.msgs.map(m => m.t) : __t.toasts.map(m => m.t)');
      ok(msgs.some(m => m.startsWith('Ação livre — ')), `sem a mensagem do teste da ação livre (${no}: ${texto})`);
      for (const m of msgs) checarTexto(m, 'mensagem da ação livre (laboratório)');
      J.X('__t.toasts = []');
      limparModais(J, 'laboratório');
    }
    return destinos;
  };
  const d1 = rodar('chefe', 'Ataco o chefe pelas costas', 12);
  ok(Object.keys(d1).every(k => k === 'chefe'), `ação livre contra chefe saiu do lugar: ${JSON.stringify(d1)}`);
  const d1b = rodar('chefe', 'Tento passar sem lutar, conversando', 12);
  ok(Object.keys(d1b).every(k => k === 'chefe'), `ação livre pulou a luta do chefe: ${JSON.stringify(d1b)}`);
  const d2 = rodar('luta', 'Tento passar sem lutar, conversando', 30);
  ok(!d2.venceu && Object.keys(d2).every(k => ['luta', 'volta'].includes(k)), `ação livre numa luta comum foi para lugar errado: ${JSON.stringify(d2)}`);
  ok(d2.volta > 0, `evitar luta comum nunca deu certo: ${JSON.stringify(d2)}`);
  const d2b = rodar('luta', 'Ataco o bandido pelas costas', 10);
  ok(Object.keys(d2b).every(k => k === 'luta'), `ataque de surpresa saiu do nó da luta: ${JSON.stringify(d2b)}`);
  const d3 = rodar('muro', 'Escalo o muro pelas pedras soltas', 30);
  ok(Object.keys(d3).every(k => ['subiu', 'caiu'].includes(k)) && d3.subiu, `ação livre no teste não seguiu o ok: ${JSON.stringify(d3)}`);
  const d3b = rodar('muro2', 'Escalo o muro pelas pedras soltas', 20);
  ok(Object.keys(d3b).every(k => ['subiu', 'caiu'].includes(k)) && d3b.caiu, `ação livre no teste não seguiu a falha: ${JSON.stringify(d3b)}`);
  const d4 = rodar('praca', 'Procuro algo de valor no chão', 15);
  ok(Object.keys(d4).every(k => k === 'praca'), `sem teste, a ação livre deveria ficar no nó: ${JSON.stringify(d4)}`);
  /* CD +2 quando a abordagem é outra */
  J.X(`G.cena = null`); cenaLab(J); J.X(`CENA.entrar('muro'); G.cena.livre = null`);
  const plano = J.X(`LIVRE._plano(LIVRE.classificar('Convenço o muro a cair sozinho'))`);
  ok(plano.tipo === 'teste' && plano.cd === 14 && plano.forcada, `CD da abordagem diferente errada: ${JSON.stringify(plano)}`);
  const plano2 = J.X(`LIVRE._plano(LIVRE.classificar('Escalo o muro'))`);
  ok(plano2.tipo === 'teste' && plano2.cd === 12 && !plano2.forcada, `CD da mesma abordagem errada: ${JSON.stringify(plano2)}`);
  /* bloqueio não gasta a vez */
  const hid = J.X('LIVRE._quem()[0].id');
  const rb = J.X(`LIVRE.resolver(${JSON.stringify(hid)}, 'Tento tirar a roupa dela')`);
  ok(rb.estado === 'bloqueado' && J.X(`LIVRE._quem().some(h => h.id === ${JSON.stringify(hid)})`), 'texto bloqueado gastou a vez do herói');
  /* fora de cena e em combate: indisponível */
  J.X('G.cena = null');
  ok(!J.X('LIVRE.disponivel()') && J.X('LIVRE.botaoCena()') === '', 'ação livre disponível sem cena');
  console.log(`  regras da ação livre: chefe ${JSON.stringify(d1)}, luta ${JSON.stringify(d2)}, muro ${JSON.stringify(d3)}, muro alto ${JSON.stringify(d3b)}, praça ${JSON.stringify(d4)}`);
}

function testarClassificador(J) {
  let certos = 0;
  for (const [t, esp, bloq] of TEXTOS) {
    const c = J.X(`LIVRE.classificar(${JSON.stringify(t)})`);
    const got = c.bloqueio ? null : (c.per || (c.atr ? 'atr:' + c.atr : null));
    if (bloq) { ok(c.bloqueio === bloq, `"${t}" deveria ser bloqueado (${bloq}), veio ${c.bloqueio}`); continue; }
    ok(!c.bloqueio, `"${t}" foi bloqueado sem motivo (${c.bloqueio})`);
    if (esp === '*') continue;
    if (got === esp) certos++; else falha(`classificação de "${t}": esperado ${esp}, veio ${got}`);
  }
  console.log(`  classificador: ${certos} de ${TEXTOS.filter(x => !x[2] && x[1] !== '*').length} textos na perícia esperada`);
}

function testarLivreConteudo(J, est, porTexto) {
  const cenas = J.X('Object.keys(C.cenas).filter(id => !id.startsWith("_") && C.cenas[id].nos)');
  const locais = J.X('Object.keys(LOCAIS).filter(id => !LOCAIS[id].din)');
  const planos = {};
  for (const [texto, , bloq] of TEXTOS) {
    for (let k = 0; k < porTexto; k++) {
      curar(J);
      const cid = pick(cenas);
      try {
        J.X(`G.cena = null; G.local = ${JSON.stringify(pick(locais))}; CENA.abrir(${JSON.stringify(cid)}, {})`);
        for (let s = Math.floor(Math.random() * 3); s > 0; s--) {
          if (!J.X('!!G.cena && !G.cena.id.startsWith("_dlg_")')) break;
          const vis = J.X('CENA.opcoes().filter(o => !o.desab && !o.op.luta).map(o => o.i)');
          if (!vis.length) break;
          J.X(`CENA.escolher(${pick(vis)})`);
        }
      } catch (e) { aviso(`cena de conteúdo ${cid} falhou ao abrir/andar: ${String(e.message).slice(0, 100)}`); continue; }
      limparModais(J, 'cena ' + cid);
      if (!J.X('LIVRE.disponivel()')) continue;
      const antes = J.X(`(function () {
        const ops = CENA.opcoes().filter(o => !o.desab);
        const vit = ops.filter(o => o.op.luta).map(o => o.op.luta.ok).filter(Boolean);
        return { id: G.cena.id, no: G.cena.no, vit, lutas: __t.lutas.length };
      })()`);
      const hid = J.X('LIVRE._quem()[Math.floor(Math.random() * LIVRE._quem().length)].id');
      let r;
      try {
        r = J.X(`LIVRE.resolver(${JSON.stringify(hid)}, ${JSON.stringify(texto)})`);
        if (r.estado === 'pericia') { est.livrePericia++; r = J.X(`LIVRE.resolver(${JSON.stringify(hid)}, ${JSON.stringify(texto)}, ${JSON.stringify(pick(['atletismo', 'percepcao', 'persuasao', 'atr:sab']))})`); }
      } catch (e) { falha(`ação livre "${texto}" em ${antes.id}.${antes.no}: ${e.stack.split('\n').slice(0, 4).join(' | ')}`); J.X('G.cena = null'); continue; }
      est.livres++;
      est.estados[r.estado] = (est.estados[r.estado] || 0) + 1;
      if (bloq) ok(r.estado === 'bloqueado', `"${texto}" não foi bloqueado em cena`);
      else ok(r.estado === 'feito', `ação livre "${texto}" terminou em ${r.estado}`);
      ok(J.X('__t.lutas.length') === antes.lutas, `ação livre começou combate em ${antes.id}.${antes.no}`);
      const depois = J.X('G.cena ? { id: G.cena.id, no: G.cena.no } : null');
      if (depois && depois.id === antes.id && depois.no !== antes.no) ok(!antes.vit.includes(depois.no), `ação livre levou à vitória de luta: ${antes.id}.${antes.no} -> ${depois.no}`);
      const pl = depois && depois.id === antes.id && depois.no === antes.no ? 'ficou' : 'andou';
      planos[pl] = (planos[pl] || 0) + 1;
      /* só o que a ação livre escreveu (o resto vem do conteúdo, que tem a sua própria validação) */
      const objs = J.X('G.cena ? (G.cena.msgs || []).concat(G.cena.msgsNext || []) : []').concat(J.X('__t.toasts.splice(0)'));
      const msgs = objs.map(m => m.t);
      for (const m of objs.filter(x => x.k === 'livre' || String(x.t).startsWith('Ação livre'))) checarTexto(m.t, `ação livre em ${antes.id}`);
      if (r.estado === 'feito') ok(msgs.some(m => m.startsWith('Ação livre — ')), `ação livre sem a linha do teste em ${antes.id}.${antes.no}`);
      J.X('G.cena = null; for (const k of Object.keys(G.cenasDin)) { delete C.cenas[k]; delete G.cenasDin[k]; }');
      limparModais(J, 'ação livre');
    }
  }
  console.log(`  ação livre em cenas do conteúdo: ${est.livres} tentativas ${JSON.stringify(est.estados)}, ${JSON.stringify(planos)}, ${est.livrePericia} pediram perícia`);
}

async function testarIA(J) {
  J.estado.tempoReal = true;
  const casos = [];
  const rodar = async (nome, resposta, esperaIA) => {
    curar(J);
    J.X('G.cena = null'); cenaLab(J); J.X(`CENA.entrar('praca'); G.cena.livre = null`);
    J.X(`H.grupo()[0].jogador = 'Fulano de Tal Verdadeiro'`);
    J.ctx.__resposta = resposta;
    J.X(`window.claude = { complete: function (p) { window.__prompt = p; const r = globalThis.__resposta; if (r === 'nunca') return new Promise(() => {}); if (r instanceof Error) return Promise.reject(r); return Promise.resolve(r); } }`);
    const hid = J.X('H.grupo()[0].id');
    const p = J.X(`LIVRE.resolver(${JSON.stringify(hid)}, 'Procuro algo de valor no chão da praça')`);
    ok(p && typeof p.then === 'function', `IA (${nome}): resolver não devolveu promessa`);
    const espera = J.X('UI.modais.some(m => m.espera)');
    ok(espera, `IA (${nome}): sem a janela de espera`);
    const r = await p;
    ok(!J.X('UI.modais.some(m => m.espera)'), `IA (${nome}): a janela de espera ficou aberta`);
    ok(r.estado === 'feito', `IA (${nome}): terminou em ${r.estado}`);
    ok(!!r.ia === esperaIA, `IA (${nome}): ${esperaIA ? 'deveria usar' : 'não deveria usar'} a resposta da IA`);
    const prompt = J.X('window.__prompt || ""');
    ok(!prompt.includes('Fulano de Tal'), `IA (${nome}): o prompt leva o nome do jogador`);
    if (prompt) ok(prompt.includes('Uma praça.') && prompt.includes('Procuro algo de valor'), `IA (${nome}): prompt sem o texto da cena`);
    const msgs = J.X('G.cena ? G.cena.msgs.map(m => m.t) : []');
    for (const m of msgs) checarTexto(m, `mensagem da IA (${nome})`);
    if (esperaIA) ok(msgs.some(m => m.includes('NARRA-IA')), `IA (${nome}): a narração da IA não apareceu`);
    casos.push(nome);
    limparModais(J, 'IA');
  };
  const nomeH = () => J.X('H.grupo()[0].nome');
  const valido = () => JSON.stringify({ pericia: 'investigacao', cd: 13, cruel: false, consequencia: { tipo: 'ficar', op: null }, sucesso: `NARRA-IA ${nomeH()} encontra uma moeda velha entre as pedras.`, falha: `NARRA-IA ${nomeH()} só encontra lama e cacos.`, efeitosSucesso: [{ ouro: 1 }], efeitosFalha: [] });
  await rodar('válida', 'Aqui está: ' + valido() + ' (fim)', true);
  await rodar('JSON quebrado', '{ isto não é json', false);
  await rodar('ouro demais', JSON.stringify({ pericia: 'investigacao', cd: 13, consequencia: { tipo: 'ficar', op: null }, sucesso: 'Acha um tesouro enorme.', falha: 'Nada.', efeitosSucesso: [{ ouro: 500 }] }), false);
  await rodar('opção inexistente', JSON.stringify({ pericia: 'investigacao', cd: 13, consequencia: { tipo: 'teste', op: 7 }, sucesso: 'Algo acontece aqui.', falha: 'Nada acontece aqui.' }), false);
  await rodar('perícia inventada', JSON.stringify({ pericia: 'voar', cd: 13, consequencia: { tipo: 'ficar', op: null }, sucesso: 'Algo acontece aqui.', falha: 'Nada acontece aqui.' }), false);
  await rodar('palavra proibida', JSON.stringify({ pericia: 'religiao', cd: 12, consequencia: { tipo: 'ficar', op: null }, sucesso: 'O Pilar do mundo responde.', falha: 'Nada acontece aqui.' }), false);
  await rodar('erro de rede', new Error('rede'), false);
  J.X('LIVRE.TEMPO_IA = 60');
  await rodar('tempo esgotado', 'nunca', false);
  J.X('LIVRE.TEMPO_IA = 15000');
  /* "Resolver sem esperar" e "Desistir" */
  curar(J);
  J.X('G.cena = null'); cenaLab(J); J.X(`CENA.entrar('praca'); G.cena.livre = null`);
  J.ctx.__resposta = 'nunca';
  const hid = J.X('H.grupo()[0].id');
  J.X(`LIVRE.resolver(${JSON.stringify(hid)}, 'Procuro algo no chão')`);
  J.X('ACOES2.livre_local()');
  ok(!J.X('UI.modais.some(m => m.espera)') && J.X('G.cena.msgs.some(m => m.t.startsWith("Ação livre — "))'), 'IA: "Resolver sem esperar" não resolveu na hora');
  J.X(`G.cena.livre = null`);
  J.X(`LIVRE.resolver(${JSON.stringify(hid)}, 'Procuro algo no chão')`);
  J.X('ACOES2.livre_desistir()');
  ok(!J.X('UI.modais.some(m => m.espera)') && J.X(`LIVRE._quem().some(h => h.id === ${JSON.stringify(hid)})`), 'IA: "Desistir" gastou a vez ou deixou a janela aberta');
  /* a IA não entra nas conversas */
  J.X('G.cena = null');
  const pid = J.X('(function () { for (const id of Object.keys(LOCAIS)) { const ps = DIALOGO.pessoas(id); if (ps.length) { G.local = id; return ps[0].id; } } })()');
  J.X(`DIALOGO.falarCom(${JSON.stringify(pid)})`);
  const rd = J.X(`LIVRE.resolver(LIVRE._quem()[0].id, 'Tento convencer a pessoa a me contar tudo')`);
  ok(rd && typeof rd.then !== 'function' && rd.estado === 'feito', 'IA: ação livre na conversa deveria resolver sem a IA');
  J.X('delete C.cenas[G.cena.id]; delete G.cenasDin[G.cena.id]; G.cena = null; delete window.claude; UI.modais = [];');
  limparModais(J, 'IA');
  J.estado.tempoReal = false;
  console.log(`  narrador por IA (simulado): ${casos.length} casos`);
}

function testarSave(J) {
  const pid = J.X('(function () { for (const id of Object.keys(LOCAIS)) { const ps = DIALOGO.pessoas(id); if (ps.length > 1) { G.local = id; return ps[1].id; } } })()');
  J.X(`G.cena = null; DIALOGO.falarCom(${JSON.stringify(pid)})`);
  for (let i = 0; i < 3 && J.X('!!G.cena'); i++) J.X('CENA.escolher(CENA.opcoes().filter(o => !o.desab && !o.op.fim)[0].i)');
  if (!J.X('!!G.cena && G.cena.id.startsWith("_dlg_")')) J.X(`G.cena = null; DIALOGO.falarCom(${JSON.stringify(pid)})`);
  const nomes0 = J.X('DIALOGO.pessoas(G.local).map(p => p.nome).join("|")');
  ok(J.X('Salvar.gravar()'), 'save: não gravou');
  const chave = J.X('SAVE_PREFIXO + G.id');
  const cena = J.X('G.cena.id');
  J.X(`(function () { const s = JSON.parse(localStorage.getItem(${JSON.stringify(chave)})); delete C.cenas[${JSON.stringify(cena)}]; G = null; Salvar.abrir(s); })()`);
  ok(J.X(`!!C.cenas[${JSON.stringify(cena)}] && G.cena && G.cena.id === ${JSON.stringify(cena)}`), 'save: a conversa não voltou depois de carregar');
  ok(J.X('DIALOGO.pessoas(G.local).map(p => p.nome).join("|")') === nomes0, 'save: a gente do lugar mudou depois de carregar');
  const est = { nos: new Set(), textos: 0 };
  for (let i = 0; i < 12 && J.X('!!G.cena && G.cena.id.startsWith("_dlg_")'); i++) {
    checarNoDlg(J, est);
    try { J.X('CENA.escolher(CENA.opcoes().filter(o => !o.desab)[Math.floor(Math.random() * CENA.opcoes().filter(o => !o.desab).length)].i)'); } catch (e) { falha('save: conversa quebrou depois de carregar: ' + e.message); break; }
    limparModais(J, 'save');
  }
  J.X('G.cena = null');
  console.log(`  save no meio da conversa: ok (${est.nos.size} nós depois de carregar)`);
}

/* varre os textos do módulo atrás de palavra proibida */
function testarFonte(J) {
  const src = fs.readFileSync(path.join(RAIZ, 'js', 'dialogo.js'), 'utf8');
  ok(!/\bG\.ouro\b/.test(src) && !/\bG\.mochila\b/.test(src), 'js/dialogo.js usa G.ouro ou G.mochila');
  const strs = J.X(`(function () {
    const out = []; const vistos = new Set();
    const andar = (v, rota) => {
      if (typeof v === 'string') { out.push([rota, v]); return; }
      if (!v || typeof v !== 'object' || v instanceof RegExp || vistos.has(v)) return;
      vistos.add(v);
      for (const [k, x] of Object.entries(v)) if (k !== 'CSS' && typeof x !== 'function') andar(x, rota + '.' + k);
    };
    andar(DIALOGO, 'DIALOGO'); andar(LIVRE, 'LIVRE');
    return out;
  })()`);
  let n = 0;
  for (const [rota, s] of strs) {
    n++;
    if (RX_PNJ.test(s) && !/RX_|LUGARES|TIPOS|PISTAS/.test(rota)) falha(`texto do módulo com Pilar/Aspecto: ${rota}: ${s.slice(0, 100)}`);
    if (RX_PROIBIDO.test(s) || RX_PROIBIDO_CS.test(s)) falha(`texto do módulo com nome proibido: ${rota}: ${s.slice(0, 100)}`);
    if (RX_SPOILER.test(s)) falha(`texto do módulo com possível spoiler: ${rota}: ${s.slice(0, 100)}`);
  }
  console.log(`  textos do módulo varridos: ${n}`);
}

async function rodarMontagem(rotulo, opc, intensidade) {
  console.log(`\n== ${rotulo} ==`);
  let J;
  try { J = montar(rotulo, opc); } catch (e) { falha(`[${rotulo}] o jogo não carregou: ${e.stack.split('\n').slice(0, 4).join(' | ')}`); return; }
  ok(J.X('typeof DIALOGO === "object" && typeof LIVRE === "object"'), `[${rotulo}] DIALOGO/LIVRE ausentes`);
  const est = { nos: new Set(), textos: 0, conversas: 0, passos: 0, livres: 0, livresDlg: 0, livrePericia: 0, estados: {}, saiuPorGatilho: 0 };
  const etapa = async (nome, fn) => { try { await fn(); } catch (e) { falha(`[${rotulo}] ${nome}: ${e.stack.split('\n').slice(0, 5).join(' | ')}`); } };
  await etapa('grupo', () => novoGrupo(J, 3, 3));
  await etapa('pessoas', () => testarPessoas(J, est));
  await etapa('conversas', () => testarConversas(J, est, intensidade.porLugar, intensidade.passos));
  console.log(`  conversas: ${est.conversas} conversas, ${est.passos} passos, ${est.nos.size} tipos de nó, ${est.textos} falas verificadas, ${est.livresDlg} ações livres dentro de conversas${est.saiuPorGatilho ? `, ${est.saiuPorGatilho} saíram por gatilho de história` : ''}`);
  await etapa('grupo de um', () => { novoGrupo(J, 1, 1); testarConversas(J, { nos: new Set(), textos: 0, conversas: 0, passos: 0, livresDlg: 0, saiuPorGatilho: 0 }, 1, 12); });
  await etapa('grupo de volta', () => novoGrupo(J, 3, 4));
  if (intensidade.completo) {
    await etapa('classificador', () => testarClassificador(J));
    await etapa('regras', () => testarRegrasLab(J));
    await etapa('ação livre', () => testarLivreConteudo(J, est, intensidade.porTexto));
    await etapa('marca de ladrão', () => {
      J.X('H.grupo()[0].dons = (H.grupo()[0].dons || []).concat(["marca_ladrao"])');
      ok(J.X('DIALOGO.marcado(H.grupo()[0])'), 'marca de ladrão não reconhecida');
      J.X('H.grupo()[0].inspMesa = false');
      if (!J.X('H.vantPericia(H.grupo()[0], "persuasao")')) {
        ok(J.X('testeHeroi(H.grupo()[0], { per: "persuasao", cd: 10, dlg: 1 }).modo') === 'desv', 'marca de ladrão não deu desvantagem no teste da conversa');
      }
      testarConversas(J, { nos: new Set(), textos: 0, conversas: 0, passos: 0, livresDlg: 0, saiuPorGatilho: 0 }, 1, 8);
      J.X('H.grupo()[0].dons = H.grupo()[0].dons.filter(d => d !== "marca_ladrao")');
    });
    await etapa('IA', () => testarIA(J));
    await etapa('save', () => testarSave(J));
    await etapa('fonte', () => testarFonte(J));
  }
}

/* --amostra: imprime algumas conversas e ações livres inteiras, para ler o texto com calma */
function amostra(n) {
  const J = montar('amostra', {});
  novoGrupo(J, 3, 3);
  const locais = J.X('Object.keys(LOCAIS).filter(id => !LOCAIS[id].din && DIALOGO.pessoas(id).length)');
  for (let k = 0; k < n; k++) {
    const local = pick(locais);
    const pid = J.X(`(G.local = ${JSON.stringify(local)}, G.cena = null, DIALOGO.pessoas(G.local)[Math.floor(Math.random() * DIALOGO.pessoas(G.local).length)].id)`);
    console.log(`\n--- ${J.X(`LOCAIS[${JSON.stringify(local)}].n + ' (' + REGIOES[LOCAIS[${JSON.stringify(local)}].reg].n + ')'`)} ---`);
    J.X(`DIALOGO.falarCom(${JSON.stringify(pid)})`);
    for (let i = 0; i < 9 && J.X('!!G.cena && G.cena.id.startsWith("_dlg_")'); i++) {
      const v = J.X('(function () { const c = CENA.ctx(); const no = CENA.no(); return { m: (G.cena.msgs || []).map(m => m.t), t: [].concat(no.txt).map(t => textoCena(t, c)), o: CENA.opcoes().filter(o => !o.desab).map(o => ({ i: o.i, t: textoCena(o.op.t, c) })) }; })()');
      for (const m of v.m) console.log('   · ' + m);
      for (const t of v.t) console.log('  ' + t);
      const esc = i === 4 && J.X('LIVRE.disponivel()') ? null : (v.o.find(o => /^Perguntar|^Falar|^\[/.test(o.t) && Math.random() < 0.7) || pick(v.o));
      if (!esc) {
        const [t] = pick(TEXTOS.filter(x => !x[2] && x[1]));
        console.log(`  > (ação livre) ${t}`);
        J.X(`LIVRE.resolver(LIVRE._quem()[0].id, ${JSON.stringify(t)})`);
      } else { console.log(`  > ${esc.t}`); J.X(`CENA.escolher(${esc.i})`); }
      J.X('UI.modais = []; __t.modais = []');
    }
    J.X('if (G.cena) { delete C.cenas[G.cena.id]; delete G.cenasDin[G.cena.id]; } G.cena = null');
  }
}

(async () => {
  if (process.argv.includes('--amostra')) { amostra(+process.argv[process.argv.indexOf('--amostra') + 1] || 3); return; }
  const t0 = Date.now();
  const temCult = ORDEM.base().some(n => ORDEM.nomeBase(n) === 'culturas');
  const temCom = ORDEM.base().some(n => ORDEM.nomeBase(n) === 'comarcas');
  await rodarMontagem(`jogo completo${temCult ? ' com CULTURAS' : ''}${temCom ? ' e COMARCAS' : ''}`, {}, RAPIDO ? { porLugar: 1, passos: 10, porTexto: 2, completo: true } : { porLugar: 3, passos: 22, porTexto: 6, completo: true });
  await rodarMontagem('sem CULTURAS e sem COMARCAS (textos próprios)', { pular: new Set(['culturas', 'comarcas']) }, { porLugar: 1, passos: RAPIDO ? 8 : 16, completo: false });
  const falsa = `const CULTURAS = {
    brumafunda: { saudacoes: ['Que a névoa te poupe.', 42], despedidas: ['Vai com os mortos de costas.'], nomes: { m: ['Teobaldo'], f: ['Ermelinda'], sobrenomes: ['da Lama'] },
      forasteiros: 'desconfiados com quem chega', festas: [{ id: 'x', n: 'Festa Falsa', dia: 999 }, { id: 'y', n: 'Festa do Teste', dia: 10, dur: 2, desc: 'Uma festa.' }],
      comidas: 'não é lista', fe: { n: 'Fé de Teste', desc: 'Uma fé qualquer.', ritos: ['Um rito de teste.'] }, castigo: { furto: 'Perde a mão.', multa: 'muito' } },
    vale_putrido: null, durnhal: 42, aelvarin: { nomes: 'errado', proverbios: [], leis: [null, 'Ninguém corta árvore viva.'] }
  };`;
  /* js/improviso.js (outro módulo) espera CULTURAS bem formada; aqui o teste é só do diálogo */
  await rodarMontagem('CULTURAS falsa e malformada', { pular: new Set(['comarcas', 'improviso']), injetar: { culturas: falsa } },{ porLugar: 1, passos: RAPIDO ? 8 : 14, completo: false });
  console.log(`\n${falhas ? falhas + ' FALHA(S)' : 'Tudo certo'}${avisos ? ` (${avisos} aviso(s))` : ''} em ${((Date.now() - t0) / 1000).toFixed(1)} s.`);
  process.exit(falhas ? 1 : 0);
})();
