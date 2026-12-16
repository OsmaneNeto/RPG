#!/usr/bin/env node
/* Teste de fumaça do motor de Crônicas de Vaelmor (sem navegador).
   Uso: node tools/smoke.js [--cenas] [--balanco] */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const RAIZ = path.resolve(__dirname, '..');
const args = process.argv.slice(2);
const CONTEUDO = ['historia', 'imperios', 'aspectos', 'secundarias_sul', 'secundarias_norte', 'pessoais', 'eventos'];
const base = f => path.basename(f, '.js').replace(/_\d+$/, '');

/* ---- ambiente falso ---- */
const noop = () => {};
const ctx2d = new Proxy({}, { get: (t, k) => (k === 'createImageData' ? (w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }) : k === 'createRadialGradient' ? () => ({ addColorStop: noop }) : noop), set: () => true });
const elemento = () => ({ getContext: () => ctx2d, style: {}, appendChild: noop, remove: noop, click: noop, insertAdjacentHTML: noop, addEventListener: noop, focus: noop, getBoundingClientRect: () => ({ left: 0, top: 0, width: 100, height: 100 }), set innerHTML(v) { this._h = v; }, get innerHTML() { return this._h || ''; } });
const armazenamento = new Map();
const sandbox = {
  console, setTimeout: (f) => { f(); return 0; }, clearTimeout: noop, Math, JSON, Date,
  document: { getElementById: () => elemento(), querySelector: () => null, querySelectorAll: () => [], addEventListener: noop, createElement: elemento, body: elemento(), readyState: 'complete' },
  window: { addEventListener: noop, scrollTo: noop },
  localStorage: { get length() { return armazenamento.size; }, key: i => [...armazenamento.keys()][i], getItem: k => armazenamento.get(k) || null, setItem: (k, v) => armazenamento.set(k, String(v)), removeItem: k => armazenamento.delete(k) },
  navigator: { clipboard: { writeText: () => Promise.resolve() } },
  btoa: s => Buffer.from(s, 'binary').toString('base64'), atob: s => Buffer.from(s, 'base64').toString('binary'),
  Blob: function () {}, URL: { createObjectURL: () => '' }, FileReader: function () {}
};
sandbox.window.document = sandbox.document;
const ctx = vm.createContext(sandbox);
const carregar = f => vm.runInContext(fs.readFileSync(path.join(RAIZ, f), 'utf8'), ctx, { filename: f });

/* mesma ordem do jogo (tools/ordem.js) */
const ORDEM = require('./ordem');
const modulosOpc = new Set(ORDEM.modulos());
for (const n of ORDEM.todos()) {
  /* módulos opcionais em escrita não derrubam o teste: viram aviso */
  if (modulosOpc.has(n)) { try { carregar('js/' + n + '.js'); } catch (e) { console.log(`AVISO: módulo js/${n}.js não carregou (${String(e.message).split('\n')[0]})`); } }
  else carregar('js/' + n + '.js');
}
const conteudo = ORDEM.conteudo().map(n => n + '.js');

const R = vm.runInContext('({ SRD, BEST, LOCAIS, ESTRADAS, REGIOES, C, CRI, CB, GER, H, U, UI, CENA, FICHA, CBUI, MAPA, FINAL, MAS, QUADRO, ESTRADA, VIAGEM, FLUXO, Salvar, novoJogo, autoNivel, prepararHeroi, aplicarEfeitos, rota, cond, textoCena, get G() { return G; }, set G(v) { G = v; } })', ctx);
let falhas = 0;
const ok = (c, msg) => { if (!c) { falhas++; console.log('FALHA:', msg); } };
const tenta = (rot, fn) => { try { return fn(); } catch (e) { falhas++; console.log(`EXCEÇÃO em ${rot}: ${e.stack.split('\n').slice(0, 5).join(' | ')}`); return undefined; } };

/* ---- stubs de interface: escolhas automáticas ---- */
vm.runInContext(`
  UI.render = function () {};
  UI.toast = function () {};
  UI.modal = function (m) { UI.modais.push(m); if (typeof m.html === 'function') m.html(); };
  UI.escolherHeroi = function (t, te, cb, lista) { const g = lista || H.grupo(); cb(g[Math.floor(Math.random() * g.length)].id); };
  LOJA.abrir = function () {};
`, ctx);

/* ---- 1. criação ---- */
const herois = [];
for (let i = 0; i < 24; i++) { const h = tenta('CRI.aleatorio', () => R.CRI.aleatorio()); if (h) herois.push(h); }
ok(herois.length === 24, 'criou 24 heróis');
const porClasse = {};
for (const h of herois) porClasse[h.classe] = (porClasse[h.classe] || 0) + 1;
console.log('Heróis por classe:', JSON.stringify(porClasse));
for (const h of herois) tenta('FICHA.html ' + h.classe, () => R.FICHA.html(h, { previa: true }));

/* ---- 2. locais em terra ---- */
for (const [id, L] of Object.entries(R.LOCAIS)) { const t = R.MAPA.terra(L.x, L.y); ok(t > 0, `local ${id} cai no mar (${t.toFixed(2)})`); }

/* ---- 3. combate com autoplay ---- */
function autoTurno() {
  const st = R.G.combate;
  const h = R.H.porId(st.aguardando);
  const acoes = R.CB.acoes(h);
  const ids = acoes.map(a => a.id);
  const inim = R.CB.inimAtivos();
  const alvo = inim[Math.floor(Math.random() * inim.length)];
  if (!alvo) return R.CB.executar(h, { id: 'fim' });
  if (ids.includes('ataque_extra')) return R.CB.executar(h, { id: 'ataque_extra', alvo: alvo.uid });
  if (ids.includes('furia')) return R.CB.executar(h, { id: 'furia' });
  const ferido = R.CB.heroisCB().filter(x => !x.caiuMorto && x.pv < R.H.pvMax(x) * 0.4).sort((a, b) => a.pv - b.pv)[0];
  const curas = R.H.magiasDisponiveis(h).filter(m => R.SRD.magias[m].tipo === 'cura' && R.CB.podeConjurar(h, m, !!R.SRD.magias[m].bonus).ok);
  if (ferido && curas.length) {
    const m = curas[0]; const sp = R.SRD.magias[m];
    return R.CB.executar(h, { id: sp.bonus ? 'magia_bonus' : 'magia', magia: m, nivel: sp.nv, alvos: [ferido.id], alvo: ferido.id });
  }
  if (ferido && ids.includes('maos')) return R.CB.executar(h, { id: 'maos', alvo: ferido.id });
  if (ids.includes('magia') && Math.random() < 0.8) {
    const dano = ['ataque', 'save', 'auto', 'dot', 'marca', 'invocar', 'sono', 'aura'];
    const ms = R.H.magiasDisponiveis(h).filter(m => dano.includes(R.SRD.magias[m].tipo) && R.CB.podeConjurar(h, m, false).ok);
    const lv = ms.filter(m => R.SRD.magias[m].nv > 0);
    const pool = lv.length && Math.random() < 0.6 ? lv : ms;
    if (pool.length) {
      const m = pool[Math.floor(Math.random() * pool.length)];
      const sp = R.SRD.magias[m];
      const nivel = sp.nv ? Math.max(sp.nv, ...R.CB.slotsLivres(h).map(s => s.nv)) : 0;
      return R.CB.executar(h, { id: 'magia', magia: m, nivel, alvos: [alvo.uid], alvo: alvo.uid });
    }
  }
  if (ids.includes('atacar')) return R.CB.executar(h, { id: 'atacar', alvo: alvo.uid, opc: { descuidado: h.classe === 'barbaro', destruicao: h.classe === 'paladino' && h.espacos && h.espacos[0] ? 1 : 0, atordoante: h.classe === 'monge' } });
  if (ids.includes('rajada')) return R.CB.executar(h, { id: 'rajada', alvo: alvo.uid });
  if (ids.includes('golpe_bonus')) return R.CB.executar(h, { id: 'golpe_bonus', alvo: alvo.uid });
  if (ids.includes('folego') && h.pv < R.H.pvMax(h) / 2) return R.CB.executar(h, { id: 'folego' });
  if (ids.includes('inspirar')) return R.CB.executar(h, { id: 'inspirar', alvo: R.H.grupo()[0].id });
  return R.CB.executar(h, { id: 'fim' });
}
function lutar(inim, opts = {}) {
  R.CB.iniciar(Object.assign({ inim, titulo: 'teste' }, opts));
  let n = 0;
  while (!R.G.combate.fim && n++ < 3000) {
    if (!R.G.combate.aguardando) { falhas++; console.log('combate travado sem herói aguardando'); break; }
    tenta('turno', autoTurno);
    tenta('CBUI.html', () => R.CBUI.html());
  }
  ok(R.G.combate.fim, 'combate terminou');
  return { fim: R.G.combate.fim, rodadas: R.G.combate.rodada, log: R.G.combate.log };
}
function novoGrupo(n, nivel) {
  const hs = [];
  for (let i = 0; i < n; i++) { const h = R.CRI.aleatorio(); if (nivel > 1) R.autoNivel(h, nivel); hs.push(h); }
  R.novoJogo(hs, { nome: 'teste' });
  return hs;
}
const resultados = {};
const casos = [
  [4, 1, [['inquieto', 3], ['esqueleto', 2]]], [1, 1, [['inquieto', 3]]], [2, 2, [['carnical', 1], ['inquieto', 2]]],
  [4, 3, [['sineiro', 1], ['cultista', 4]]], [4, 5, [['asp_guerra', 1]]], [1, 5, [['asp_desalento', 1]]], [2, 6, [['asp_fome', 1]]],
  [6, 7, [['imp_ferro', 1]]], [3, 8, [['imp_veu', 1]]], [4, 10, [['asp_esquecimento', 1]]], [1, 10, [['corvin_inimigo', 1]]],
  [4, 6, [['troll', 1], ['lobo_inverno', 2]]], [5, 4, [['juramentado', 3], ['inquisidor', 1]]], [4, 9, [['imp_memoria', 1]]], [4, 8, [['imp_vida', 1]]]
];
const repet = args.includes('--balanco') ? 12 : 3;
for (const [n, nv, inim] of casos) {
  const k = `${n}x nv${nv} vs ${inim.map(i => i[0]).join('+')}`;
  resultados[k] = { vitoria: 0, derrota: 0, fuga: 0, rodadas: 0 };
  for (let r = 0; r < repet; r++) {
    tenta('grupo ' + k, () => novoGrupo(n, nv));
    const res = tenta('luta ' + k, () => lutar(inim));
    if (res) { resultados[k][res.fim]++; resultados[k].rodadas += res.rodadas; }
  }
  resultados[k].rodadas = +(resultados[k].rodadas / repet).toFixed(1);
}
console.log('Combates (autoplay simples):');
for (const [k, v] of Object.entries(resultados)) console.log(`  ${k.padEnd(48)} vitórias ${v.vitoria}/${repet}, rodadas ≈ ${v.rodadas}`);

/* ---- 3b. encontros orçados por região ---- */
console.log('Encontros aleatórios orçados (dificuldade difícil):');
for (const [reg, Rg] of Object.entries(R.REGIOES)) {
  const linha = [];
  for (const n of [1, 2, 4]) {
    let v = 0; const rep2 = args.includes('--balanco') ? 10 : 4;
    for (let r = 0; r < rep2; r++) {
      tenta('grupo enc', () => novoGrupo(n, Rg.nv[0]));
      if (reg === 'limiar') R.G.flags.limiar_aberto = true;
      R.G.flags.prologo_fim = true;
      const inim = tenta('orcar ' + reg, () => R.GER.encontroOrcado(reg));
      if (!inim || !inim.length) continue;
      const res = tenta('luta enc ' + reg, () => lutar(inim, { orcado: true }));
      if (res && res.fim === 'vitoria') v++;
    }
    linha.push(`${n} herói${n > 1 ? 's' : ''} ${v}/${rep2}`);
  }
  console.log(`  ${Rg.n.padEnd(16)} nv${Rg.nv[0]}: ${linha.join(' · ')}`);
}

/* ---- 4. masmorra, contratos, efeitos ---- */
tenta('masmorra', () => { novoGrupo(4, 2); for (const id of Object.keys(R.LOCAIS)) if (R.LOCAIS[id].mas) { R.G.local = id; const m = R.GER.novaMasmorra(id); ok(m.salas.length === R.LOCAIS[id].mas.salas, 'salas ' + id); } });
tenta('contratos', () => { for (const id of ['vau_lapides', 'ferrumgard', 'mil_espelhos', 'porto_ossos']) { R.G.descobertos[id] = 1; const cs = R.GER.contratos(id); ok(cs.length >= 2, 'contratos ' + id); } });
tenta('efeitos', () => {
  const m = R.aplicarEfeitos([{ ouro: 50 }, { xp: 100 }, { item: 'pocao', q: 2 }, { trevas: 2, em: 'todos' }, { rep: 'povo', v: 1 }, { sino: 1 }, { descobre: 'ilha_farol' }, { aspecto: 'guerra', v: 'acolhido', em: 'lider' }, { imp: 'ferro', v: 'morto' }, { dom: 'teimosia', em: 'lider' }, { cond: 'envenenado', em: 'lider' }, { flag: 'teste' }, { dias: 2 }], {});
  ok(m.length > 5, 'efeitos geraram mensagens');
  ok(R.G.flags.imp_ferro_morto && R.G.flags.asp_guerra_acolhido, 'flags automáticas');
  ok(R.cond({ pilaresCaidos: 1 }) && R.cond({ aspectosResolvidos: 1 }), 'condições de contagem');
});
tenta('rotas', () => { R.G.descobertos = {}; for (const [id, L] of Object.entries(R.LOCAIS)) R.G.descobertos[id] = 1; const r = R.rota('vau_lapides', 'coracao_seiva'); ok(r && r.dias > 0, 'rota até Coração-de-Seiva'); const r2 = R.rota('vau_lapides', 'palacio_afogado'); ok(r2 && r2.mar, 'rota por mar'); });
tenta('telas', () => { R.UI.tela = 'jogo'; R.UI.aba = 'local'; R.UI.telaJogo(); R.UI.aba = 'diario'; for (const a of ['missoes', 'mundo', 'cronica']) { R.UI.abaDiario = a; R.UI.telaJogo(); } R.UI.aba = 'mapa'; R.UI.telaJogo(); R.UI.telaTitulo(); });
tenta('save', () => { R.Salvar.gravar(); const cod = R.Salvar.exportar(); ok(R.Salvar.importar(cod), 'importar save'); });
tenta('final', () => { R.G.final = Object.keys(R.C.finais)[0] || '_todos_mortos'; R.FINAL.html(); });

/* ---- 5. passeio aleatório pelas cenas ---- */
if (args.includes('--cenas')) {
  const ids = Object.keys(R.C.cenas).filter(id => !id.startsWith('_'));
  let passos = 0, erros = 0, combates = 0;
  for (const id of ids) {
    for (let rep = 0; rep < 2; rep++) {
      tenta('preparar ' + id, () => { novoGrupo(1 + Math.floor(Math.random() * 4), 1 + Math.floor(Math.random() * 9)); R.G.herois.forEach((h, i) => { h.vinculo = R.C.VINCULOS[i % 10]; }); R.G.ouro = 2000; });
      const dono = R.H.grupo()[0].id;
      const antes = falhas;
      tenta('abrir ' + id, () => R.CENA.abrir(id, { dono }));
      let guarda = 0;
      while (R.G.cena && guarda++ < 40) {
        passos++;
        if (R.G.combate) {
          combates++;
          let n = 0;
          while (!R.G.combate.fim && n++ < 2000) tenta('turno em ' + id, autoTurno);
          tenta('sair do combate ' + id, () => vm.runInContext('BATALHA.sair()', ctx));
          vm.runInContext('UI.modais = []', ctx);
          continue;
        }
        tenta('html cena ' + id, () => R.UI.htmlCena());
        const ops = tenta('opcoes ' + id, () => R.CENA.opcoes()) || [];
        const livres = ops.filter(o => !o.desab);
        const no = R.C.cenas[R.G.cena.id] && R.C.cenas[R.G.cena.id].nos[R.G.cena.no];
        if (!no) { console.log(`nó perdido em ${R.G.cena.id}: ${R.G.cena.no}`); falhas++; R.G.cena = null; break; }
        if (!livres.length) { tenta('continuar ' + id, () => (no.ir ? R.CENA.entrar(no.ir) : R.CENA.fim())); continue; }
        const o = livres[Math.floor(Math.random() * livres.length)];
        tenta(`opção ${R.G.cena.id}.${R.G.cena.no}[${o.i}]`, () => R.CENA.escolher(o.i));
        vm.runInContext('UI.modais = []', ctx);
        if (R.UI.tela === 'final') { R.UI.tela = 'jogo'; break; }
      }
      if (falhas > antes) erros++;
      R.G.cena = null;
    }
  }
  console.log(`Passeio pelas cenas: ${ids.length} cenas, ${passos} passos, ${combates} combates, ${erros} cenas com erro.`);
}

console.log(falhas ? `\n${falhas} falha(s).` : '\nOK — nenhuma falha.');
process.exit(falhas ? 1 : 0);
