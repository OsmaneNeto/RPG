#!/usr/bin/env node
/* Valida arquivos de conteúdo de Crônicas de Vaelmor.
   Uso: node tools/validar.js [js/arquivo.js ...]   (sem argumentos valida todos os arquivos de conteúdo) */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const RAIZ = path.resolve(__dirname, '..');
/* a ordem de carga mora em tools/ordem.js: dados (srd, bestiário, mundo e as partes _2, culturas, conteudo) */
const ORDEM = require('./ordem');
const BASE = ORDEM.base().map(n => 'js/' + n + '.js');
/* conteúdo de cenas, e os módulos que também registram cenas (ORDEM.CONTEUDO_MODULOS: o Juízo) */
const CONTEUDO = ORDEM.CONTEUDO.concat(ORDEM.CONTEUDO_MODULOS || []);
const PREFIXO = { historia: 'h_', imperios: 'i_', aspectos: 'a_', secundarias_sul: 's_', secundarias_norte: 'n_', pessoais: 'p_', eventos: 'e_', lugares: 'l_', martires: 'mr_' };
const FLAGS_DONO = { prologo_fim: 'historia', ato2: 'historia', ato3: 'historia', traicao_corvin: 'historia', limiar_aberto: 'historia', adaga_obtida: 'imperios' };
/* flags sem o prefixo que um arquivo pode escrever: a ligação dos mártires com a luta final (ver tools/teste_martires.js) */
const FLAGS_FORA = { martires: ['ser_misericordia'] };
const PROIBIDOS = ['Guts', 'Griffith', 'Casca', 'Zodd', 'God Hand', 'Godhand', 'Mão de Deus', 'Behelit', 'Bando do Falcão', 'Apóstolo', 'Marca do Sacrifício', 'Matadragões', 'Mata-Dragões', 'Cavaleiro da Caveira', 'Femto', 'Forgotten Realms', 'Waterdeep', 'Drizzt', 'Beholder', 'Mind Flayer', 'Devorador de Mentes', 'Vecna', 'Faerûn', 'Baldur',
  /* o juízo do fim (js/juizo*.js) toma só a ideia do juízo por um olhar; nada da obra de onde ela vem */
  'Aslam', 'Aslan', 'Nárnia', 'Narnia', 'Tash', 'Calormen', 'Terra das Sombras'];

const erros = [];
const avisos = [];
const erro = (onde, msg) => erros.push(`ERRO  ${onde}: ${msg}`);
const aviso = (onde, msg) => avisos.push(`AVISO ${onde}: ${msg}`);

const ctx = vm.createContext({ console });
function rodar(arq) {
  const cod = fs.readFileSync(arq, 'utf8');
  vm.runInContext(cod, ctx, { filename: arq });
  return cod;
}
for (const b of BASE) rodar(path.join(RAIZ, b));

let alvos = process.argv.slice(2).map(a => path.resolve(a));
const base = f => path.basename(f, '.js').replace(/_\d+$/, '');
if (!alvos.length) alvos = fs.readdirSync(path.join(RAIZ, 'js')).filter(f => CONTEUDO.includes(base(f))).sort().map(f => path.join(RAIZ, 'js', f));
const fontes = {};
for (const a of alvos) {
  const nome = base(a);
  try { fontes[nome] = (fontes[nome] || '') + rodar(a); } catch (e) { erro(nome, 'falha ao carregar: ' + (e.stack || e.message).split('\n').slice(0, 4).join(' | ')); }
}

const { SRD, BEST, REGIOES, LOCAIS, LOJAS, C } = vm.runInContext('({ SRD, BEST, REGIOES, LOCAIS, LOJAS, C })', ctx);
C.erros.forEach(e => erro('registro', e));

const ARQ = new Set(Object.keys(fontes));
const doArquivo = o => ARQ.has(o && o.origem);
const DADO = /^(\d+d\d+([+-]\d+)?|\d+)$/;
const EM = ['ator', 'dono', 'lider', 'todos', 'escolher', 'aleatorio'];
const MARCADOR = /^(lider|ator|dono|grupo|n|voces|Voces|m|s|estao|sao|tem|dia|ouro)$|^(ator|dono|lider)\.(o|ele|dele|classe|raca)$/;
const ICO = ['fala', 'luta', 'porta', 'coroa', 'caveira', 'olho', 'mao'];

function prefixoOk(nome, id, tipo, onde) {
  const p = PREFIXO[nome];
  if (p && !String(id).startsWith(p)) erro(onde, `${tipo} "${id}" sem o prefixo ${p}`);
}

function textos(txt, onde) {
  const lista = Array.isArray(txt) ? txt : [txt];
  for (const t of lista) {
    if (typeof t === 'function') continue;
    if (typeof t !== 'string') { erro(onde, 'texto inválido'); continue; }
    for (const m of t.matchAll(/\{([^}]*)\}/g)) if (!MARCADOR.test(m[1])) erro(onde, `marcador desconhecido {${m[1]}}`);
  }
}

/* menor número de opções visíveis entre todas as combinações das condições do nó
   (flag/semFlag, cont >= e <, e nao se anulam; o resto vira um átomo verdadeiro ou falso) */
function compilarSe(se, ids) {
  if (se === undefined || se === null) return () => true;
  if (Array.isArray(se)) { const fs = se.map(x => compilarSe(x, ids)); return a => fs.every(f => f(a)); }
  if (typeof se !== 'object') return () => true;
  const partes = [];
  const atomo = (id, neg) => { ids.add(id); partes.push(neg ? a => !a(id) : a => a(id)); };
  let composto = false;
  for (const [k, v] of Object.entries(se)) {
    if (k === 'nao') { const f = compilarSe(v, ids); partes.push(a => !f(a)); }
    else if (k === 'flag') atomo('flag:' + v, false);
    else if (k === 'semFlag') atomo('flag:' + v, true);
    else if (k === 'cont' && Array.isArray(v) && (v[1] === '>=' || v[1] === '<')) atomo(`cont:${v[0]}>=${v[2]}`, v[1] === '<');
    else composto = true;
  }
  if (composto) { const resto = Object.fromEntries(Object.entries(se).filter(([k]) => !['nao', 'flag', 'semFlag'].includes(k) && !(k === 'cont' && Array.isArray(se.cont) && ['>=', '<'].includes(se.cont[1])))); atomo('x:' + JSON.stringify(resto), false); }
  return a => partes.every(f => f(a));
}
function minVisiveis(ops) {
  const ids = new Set();
  const fs = ops.map(op => compilarSe(op.se, ids));
  const lista = [...ids];
  if (lista.length > 12) return ops.filter(op => !op.se).length;
  const pos = Object.fromEntries(lista.map((id, i) => [id, i]));
  let min = Infinity;
  for (let m = 0; m < (1 << lista.length); m++) {
    const a = id => !!(m & (1 << pos[id]));
    const n = fs.filter(f => f(a)).length;
    if (n < min) min = n;
  }
  return min;
}

function valSe(se, onde) {
  if (se == null) return;
  if (Array.isArray(se)) { se.forEach((s, i) => valSe(s, `${onde}[${i}]`)); return; }
  if (typeof se !== 'object') { erro(onde, 'condição deve ser objeto ou lista'); return; }
  const ok = ['flag', 'semFlag', 'cont', 'missao', 'estado', 'etapa', 'nivel', 'ouro', 'item', 'classe', 'raca', 'antecedente', 'grupo', 'sino', 'aspecto', 'v', 'imp', 'rep', 'trevas', 'aliado', 'pessoal', 'dia', 'pilaresCaidos', 'aspectosResolvidos', 'ou', 'nao'];
  for (const k of Object.keys(se)) if (!ok.includes(k)) erro(onde, `condição desconhecida "${k}"`);
  if (se.item && !SRD.itens[se.item]) erro(onde, `item inexistente "${se.item}"`);
  if (se.classe && !SRD.classes[se.classe]) erro(onde, `classe inexistente "${se.classe}"`);
  if (se.raca && !SRD.racas[se.raca]) erro(onde, `raça inexistente "${se.raca}"`);
  if (se.antecedente && !SRD.antecedentes[se.antecedente]) erro(onde, `antecedente inexistente "${se.antecedente}"`);
  if (se.aspecto && !C.ASPECTOS[se.aspecto]) erro(onde, `aspecto inexistente "${se.aspecto}"`);
  if (se.aspecto && se.v && !C.ESTADOS_ASP.includes(se.v)) erro(onde, `estado de aspecto inválido "${se.v}"`);
  if (se.imp && !C.IMPERIOS[se.imp]) erro(onde, `império inexistente "${se.imp}"`);
  if (se.imp && se.v && !C.ESTADOS_IMP.includes(se.v)) erro(onde, `estado de império inválido "${se.v}"`);
  if (se.rep && (!Array.isArray(se.rep) || !C.FACCOES[se.rep[0]])) erro(onde, 'rep deve ser [facção, operador, valor]');
  if (se.cont && (!Array.isArray(se.cont) || se.cont.length !== 3)) erro(onde, 'cont deve ser [nome, operador, valor]');
  if (se.missao && !C.missoes[se.missao]) erro(onde, `missão inexistente "${se.missao}"`);
  if (se.estado && !['nova', 'ativa', 'concluida', 'falhou'].includes(se.estado)) erro(onde, `estado de missão inválido "${se.estado}"`);
  if (se.aliado && !(BEST[se.aliado] && BEST[se.aliado].aliado)) erro(onde, `aliado inexistente "${se.aliado}"`);
  if (se.grupo && (!Array.isArray(se.grupo) || se.grupo.length !== 2)) erro(onde, 'grupo deve ser [mín, máx]');
  if (se.ou) { if (!Array.isArray(se.ou)) erro(onde, 'ou deve ser lista'); else se.ou.forEach((s, i) => valSe(s, `${onde}.ou[${i}]`)); }
  if (se.nao) valSe(se.nao, onde + '.nao');
}

const flagsEscritas = [];
function valFx(fx, onde, nome) {
  if (fx == null) return;
  if (!Array.isArray(fx)) { erro(onde, 'fx deve ser lista'); return; }
  const prim = ['flag', 'limpa', 'soma', 'missao', 'ouro', 'xp', 'item', 'tira', 'dano', 'cura', 'cond', 'trevas', 'rep', 'sino', 'descobre', 'viajar', 'dias', 'dom', 'aspecto', 'imp', 'aliado', 'semAliado', 'pessoal', 'log', 'mata', 'descanso', 'final'];
  const sec = ['v', 'q', 't', 'em', 'etapa', 'fim'];
  fx.forEach((f, i) => {
    const o = `${onde}.fx[${i}]`;
    if (!f || typeof f !== 'object') { erro(o, 'efeito inválido'); return; }
    const ks = Object.keys(f);
    const ps = ks.filter(k => prim.includes(k));
    if (ps.length !== 1) erro(o, `um efeito por objeto (achei: ${ks.join(', ')})`);
    for (const k of ks) if (!prim.includes(k) && !sec.includes(k)) erro(o, `campo desconhecido "${k}"`);
    if (f.em && !EM.includes(f.em)) erro(o, `em inválido "${f.em}"`);
    for (const k of ['flag', 'limpa', 'soma']) if (f[k] !== undefined) {
      flagsEscritas.push(f[k]);
      const dono = FLAGS_DONO[f[k]];
      if (dono && dono !== nome) erro(o, `a flag "${f[k]}" só pode ser escrita por ${dono}.js`);
      if (!dono && PREFIXO[nome] && !String(f[k]).startsWith(PREFIXO[nome]) && !(FLAGS_FORA[nome] || []).includes(f[k])) erro(o, `flag "${f[k]}" sem o prefixo ${PREFIXO[nome]}`);
    }
    if ((f.item && !SRD.itens[f.item]) || (f.tira && !SRD.itens[f.tira])) erro(o, `item inexistente "${f.item || f.tira}"`);
    if (f.dano !== undefined && !DADO.test(String(f.dano))) erro(o, `dado inválido "${f.dano}"`);
    if (f.dano !== undefined && (!f.t || !SRD.dano[f.t])) erro(o, `tipo de dano inválido "${f.t}"`);
    if (f.cura !== undefined && f.cura !== 'tudo' && !DADO.test(String(f.cura))) erro(o, `cura inválida "${f.cura}"`);
    if (f.cond && !SRD.cond[f.cond]) erro(o, `condição inexistente "${f.cond}"`);
    if (f.rep && !C.FACCOES[f.rep]) erro(o, `facção inexistente "${f.rep}"`);
    if (f.rep && typeof f.v !== 'number') erro(o, 'rep precisa de v numérico');
    if ((f.descobre && !LOCAIS[f.descobre]) || (f.viajar && !LOCAIS[f.viajar])) erro(o, `local inexistente "${f.descobre || f.viajar}"`);
    if (f.dom && !SRD.efeitos[f.dom]) erro(o, `dom inexistente "${f.dom}"`);
    if (f.aspecto && !C.ASPECTOS[f.aspecto]) erro(o, `aspecto inexistente "${f.aspecto}"`);
    if (f.aspecto && !['destruido', 'acolhido', 'poupado'].includes(f.v)) erro(o, `estado de aspecto inválido "${f.v}"`);
    if (f.aspecto && f.v === 'acolhido' && f.em !== 'escolher' && f.em !== 'ator' && f.em !== 'dono') aviso(o, 'acolhido sem em: "escolher"');
    if (f.imp && !C.IMPERIOS[f.imp]) erro(o, `império inexistente "${f.imp}"`);
    if (f.imp && !['morto', 'coroado', 'reformado', 'aliado'].includes(f.v)) erro(o, `estado de império inválido "${f.v}"`);
    for (const k of ['aliado', 'semAliado']) if (f[k]) {
      if (!(BEST[f[k]] && BEST[f[k]].aliado)) erro(o, `aliado inexistente "${f[k]}"`);
      if (nome !== 'historia') erro(o, 'aliados são exclusivos de historia.js');
    }
    if (f.missao) {
      if (!C.missoes[f.missao]) erro(o, `missão inexistente "${f.missao}"`);
      if (f.etapa === undefined && !f.fim) erro(o, 'missão precisa de etapa ou fim');
      if (f.fim && !['concluida', 'falhou'].includes(f.fim)) erro(o, `fim inválido "${f.fim}"`);
      const m = C.missoes[f.missao];
      if (m && f.etapa !== undefined && m.etapas && f.etapa >= m.etapas.length) erro(o, `etapa ${f.etapa} além das ${m.etapas.length} etapas de "${f.missao}"`);
    }
    if (f.pessoal !== undefined && typeof f.pessoal !== 'number' && f.pessoal !== 'fim') erro(o, 'pessoal deve ser número ou "fim"');
    if (f.final) { if (nome !== 'historia' && nome !== 'chefes') erro(o, 'finais são exclusivos de historia.js e chefes.js'); else if (!C.finais[f.final]) erro(o, `final inexistente "${f.final}"`); }
    if (f.descanso && !['curto', 'longo'].includes(f.descanso)) erro(o, 'descanso deve ser curto ou longo');
    for (const k of ['ouro', 'xp', 'trevas', 'sino', 'dias']) if (f[k] !== undefined && typeof f[k] !== 'number') erro(o, `${k} deve ser número`);
    if (f.log) textos(f.log, o);
  });
}

function destinoNo(cena, alvo, o) {
  if (alvo === undefined) return;
  if (!cena.nos[alvo]) erro(o, `nó inexistente "${alvo}"`);
}
function destinoCena(alvo, o) {
  const [c, n] = String(alvo).split('.');
  if (!C.cenas[c]) erro(o, `cena inexistente "${c}"`);
  else if (n && !C.cenas[c].nos[n]) erro(o, `nó inexistente "${alvo}"`);
}

/* ---------- Cenas ---------- */
let nNos = 0, nOps = 0, nPalavras = 0;
for (const [id, cena] of Object.entries(C.cenas)) {
  if (!doArquivo(cena)) continue;
  const nome = cena.origem;
  const on = `cena ${id}`;
  prefixoOk(nome, id, 'cena', on);
  if (!cena.t) aviso(on, 'sem título (t)');
  if (!cena.nos || typeof cena.nos !== 'object') { erro(on, 'sem nos'); continue; }
  const ini = cena.ini || 'ini';
  if (!cena.nos[ini]) erro(on, `nó inicial "${ini}" não existe`);
  const alcancados = new Set([ini]);
  const fila = [ini];
  const ligacoes = {};
  for (const [nid, no] of Object.entries(cena.nos)) {
    nNos++;
    const o = `${on}.${nid}`;
    const lig = ligacoes[nid] = [];
    if (no.txt === undefined) erro(o, 'nó sem txt');
    else { textos(no.txt, o); (Array.isArray(no.txt) ? no.txt : [no.txt]).forEach(t => { if (typeof t === 'string') nPalavras += t.split(/\s+/).length; }); }
    if (no.extra) { if (!Array.isArray(no.extra)) erro(o, 'extra deve ser lista'); else no.extra.forEach((e, i) => { valSe(e.se, `${o}.extra[${i}]`); textos(e.txt, `${o}.extra[${i}]`); }); }
    valFx(no.fx, o, nome);
    if (no.ir) { destinoNo(cena, no.ir, o); lig.push(no.ir); }
    if (no.op && no.ir) aviso(o, 'nó com op e ir: ir será ignorado');
    /* regra do usuário: nunca uma opção só, em nenhuma ocasião (nó sem op mostra só "Continuar") */
    if (!Array.isArray(no.op) || no.op.length < 2) erro(o, `nó com ${Array.isArray(no.op) ? no.op.length : 0} opção(ões): todo nó precisa de pelo menos 2 opções de verdade (sem "Continuar" solitário)`);
    else if (no.op.filter(op => !op.se).length < 2 && minVisiveis(no.op) < 2) aviso(o, 'em alguma combinação de condições o jogador veria uma opção só (o motor completa com uma pausa, mas vale escrever a segunda)');
    if (no.op !== undefined) {
      if (!Array.isArray(no.op) || !no.op.length) { erro(o, 'op deve ser lista não vazia'); continue; }
      no.op.forEach((op, i) => {
        nOps++;
        const oo = `${o}.op[${i}]`;
        if (!op.t) erro(oo, 'opção sem texto');
        else textos(op.t, oo);
        valSe(op.se, oo);
        valFx(op.fx, oo, nome);
        const destinos = ['ir', 'fim', 'cena', 'teste', 'luta', 'loja', 'descanso'].filter(k => op[k] !== undefined);
        if (destinos.length !== 1) erro(oo, `a opção precisa de exatamente um destino (ir, fim, cena, teste, luta, loja, descanso); achei: ${destinos.join(', ') || 'nenhum'}`);
        if (op.ir) { destinoNo(cena, op.ir, oo); lig.push(op.ir); }
        if (op.cena) destinoCena(op.cena, oo);
        if (op.loja && !LOJAS[op.loja]) erro(oo, `loja inexistente "${op.loja}"`);
        if (op.descanso && !['curto', 'longo'].includes(op.descanso)) erro(oo, 'descanso deve ser curto ou longo');
        if (op.teste) {
          const te = op.teste;
          const qual = ['per', 'atr', 'sv'].filter(k => te[k]);
          if (qual.length !== 1) erro(oo, 'teste precisa de exatamente um entre per, atr, sv');
          if (te.per && !SRD.pericias[te.per]) erro(oo, `perícia inexistente "${te.per}"`);
          if (te.atr && !SRD.ATR.includes(te.atr)) erro(oo, `atributo inexistente "${te.atr}"`);
          if (te.sv && !SRD.ATR.includes(te.sv)) erro(oo, `salvaguarda inexistente "${te.sv}"`);
          if (typeof te.cd !== 'number' || te.cd < 5 || te.cd > 30) erro(oo, 'cd deve ser número entre 5 e 30');
          if (te.quem && !['escolher', 'melhor', 'grupo', 'todos'].includes(te.quem)) erro(oo, `quem inválido "${te.quem}"`);
          if (!op.ok) erro(oo, 'teste sem ok');
          if (!op.falha && te.quem !== 'todos') erro(oo, 'teste sem falha');
          destinoNo(cena, op.ok, oo); destinoNo(cena, op.falha, oo);
          if (op.ok) lig.push(op.ok);
          if (op.falha) lig.push(op.falha);
          valFx(op.okFx, oo + '.okFx', nome); valFx(op.falhaFx, oo + '.falhaFx', nome);
        } else if (op.ok || op.falha || op.okFx || op.falhaFx) {
          if (!op.luta) erro(oo, 'ok/falha só valem com teste');
        }
        if (op.luta) {
          const l = op.luta;
          if (!Array.isArray(l.inim) || !l.inim.length) erro(oo, 'luta sem inim');
          else l.inim.forEach(e => { if (!Array.isArray(e) || !BEST[e[0]] || typeof e[1] !== 'number') erro(oo, `inimigo inválido ${JSON.stringify(e)}`); });
          (l.aliados || []).forEach(a => { if (!(BEST[a] && BEST[a].aliado)) erro(oo, `aliado inexistente "${a}"`); });
          if (!l.ok) erro(oo, 'luta sem ok');
          for (const k of ['ok', 'fuga', 'derrota']) if (l[k]) { destinoNo(cena, l[k], oo); lig.push(l[k]); }
        }
        if (op.mostrar !== undefined && typeof op.mostrar !== 'string') erro(oo, 'mostrar deve ser texto');
      });
    }
  }
  while (fila.length) { const n = fila.shift(); for (const p of ligacoes[n] || []) if (!alcancados.has(p) && cena.nos[p]) { alcancados.add(p); fila.push(p); } }
  for (const nid of Object.keys(cena.nos)) if (!alcancados.has(nid)) aviso(`${on}.${nid}`, 'nó inalcançável');
}

/* ---------- Ganchos ---------- */
const cenasUsadas = new Set();
for (const [loc, lista] of Object.entries(C.acoes)) for (const [i, a] of lista.entries()) {
  if (!doArquivo(a)) continue;
  const o = `acao ${loc}[${i}] (${a.t})`;
  if (!LOCAIS[loc]) erro(o, `local inexistente "${loc}"`);
  if (!a.t) erro(o, 'ação sem texto');
  if (!C.cenas[a.cena]) erro(o, `cena inexistente "${a.cena}"`); else cenasUsadas.add(a.cena);
  valSe(a.se, o);
  if (a.missao && !C.missoes[a.missao]) erro(o, `missão inexistente "${a.missao}"`);
  if (a.vinculo && !C.VINCULOS.includes(a.vinculo)) erro(o, `vínculo inexistente "${a.vinculo}"`);
  if (a.ico && !ICO.includes(a.ico)) erro(o, `ícone inválido "${a.ico}"`);
}
for (const [loc, lista] of Object.entries(C.chegadas)) for (const [i, a] of lista.entries()) {
  if (!doArquivo(a)) continue;
  const o = `chegada ${loc}[${i}]`;
  if (!LOCAIS[loc]) erro(o, `local inexistente "${loc}"`);
  if (!C.cenas[a.cena]) erro(o, `cena inexistente "${a.cena}"`); else cenasUsadas.add(a.cena);
  valSe(a.se, o);
}
const regOk = r => r === '*' || (Array.isArray(r) ? r.every(x => REGIOES[x]) : !!REGIOES[r]);
for (const [i, e] of C.eventos.entries()) {
  if (!doArquivo(e)) continue;
  const o = `evento ${e.id || i}`;
  if (!e.id) erro(o, 'evento sem id'); else prefixoOk(e.origem, e.id, 'evento', o);
  if (!regOk(e.reg)) erro(o, `região inválida "${e.reg}"`);
  if (!C.cenas[e.cena]) erro(o, `cena inexistente "${e.cena}"`); else cenasUsadas.add(e.cena);
  if (e.p !== undefined && typeof e.p !== 'number') erro(o, 'p deve ser número');
  valSe(e.se, o);
}
for (const [i, r] of C.rumores.entries()) {
  if (!doArquivo(r)) continue;
  const o = `rumor ${i} (${(r.txt || '').slice(0, 30)})`;
  if (!regOk(r.reg)) erro(o, `região inválida "${r.reg}"`);
  if (!r.txt) erro(o, 'rumor sem txt'); else textos(r.txt, o);
  if (r.descobre && !LOCAIS[r.descobre]) erro(o, `local inexistente "${r.descobre}"`);
  if (r.missao && !C.missoes[r.missao]) erro(o, `missão inexistente "${r.missao}"`);
  valSe(r.se, o);
}
for (const [i, g] of C.gatilhos.entries()) {
  if (!doArquivo(g)) continue;
  const o = `gatilho ${g.id || i}`;
  if (!g.id) erro(o, 'gatilho sem id');
  if (!C.cenas[g.cena]) erro(o, `cena inexistente "${g.cena}"`); else cenasUsadas.add(g.cena);
  valSe(g.se, o);
}
/* cenas alcançadas por salto de outra cena */
for (const cena of Object.values(C.cenas)) for (const no of Object.values(cena.nos || {})) for (const op of no.op || []) if (op.cena) cenasUsadas.add(String(op.cena).split('.')[0]);
for (const [id, cena] of Object.entries(C.cenas)) if (doArquivo(cena) && !cenasUsadas.has(id)) aviso(`cena ${id}`, 'nenhuma ação, chegada, evento, gatilho ou salto leva a esta cena');

/* ---------- Missões, finais, novidades ---------- */
for (const [id, m] of Object.entries(C.missoes)) {
  if (!doArquivo(m)) continue;
  const o = `missão ${id}`;
  prefixoOk(m.origem, id, 'missão', o);
  if (!m.n) erro(o, 'sem nome');
  if (!['principal', 'imperio', 'aspecto', 'secundaria', 'pessoal'].includes(m.tipo)) erro(o, `tipo inválido "${m.tipo}"`);
  if (m.reg && !REGIOES[m.reg]) erro(o, `região inválida "${m.reg}"`);
  if (m.grupo && !['qualquer', 'solo', 'dupla', 'max2', 'max3'].includes(m.grupo)) erro(o, `grupo inválido "${m.grupo}"`);
  if (!Array.isArray(m.etapas) || !m.etapas.length) erro(o, 'sem etapas');
  if (m.vinculo && !C.VINCULOS.includes(m.vinculo)) erro(o, `vínculo inválido "${m.vinculo}"`);
}
for (const [id, f] of Object.entries(C.finais)) {
  if (!f.t || !f.txt) erro(`final ${id}`, 'final precisa de t e txt');
  else textos(f.txt, `final ${id}`);
  (f.extra || []).forEach((e, i) => { valSe(e.se, `final ${id}.extra[${i}]`); textos(e.txt, `final ${id}.extra[${i}]`); });
}
for (const [id, m] of Object.entries(C.monstrosNovos)) {
  const o = `monstro ${id}`;
  for (const k of ['n', 'tipo', 'nd', 'ca', 'pv', 'm', 'ac']) if (m[k] === undefined) erro(o, `falta ${k}`);
  if (m.nd !== undefined && SRD.xpND[m.nd] === undefined) erro(o, `nd inválido "${m.nd}"`);
  if (m.m && (!Array.isArray(m.m) || m.m.length !== 6)) erro(o, 'm deve ter 6 modificadores');
  (m.ac || []).forEach((a, i) => {
    const oa = `${o}.ac[${i}]`;
    if (!a.n) erro(oa, 'ataque sem nome');
    if (a.a === undefined && !a.sv && !a.cura && !a.auto && !a.inv) erro(oa, 'ataque precisa de a, sv, cura, auto ou inv');
    if (a.d && !DADO.test(String(a.d).replace(/\s/g, ''))) erro(oa, `dado inválido "${a.d}"`);
    if (a.t && !SRD.dano[a.t]) erro(oa, `tipo de dano inválido "${a.t}"`);
    if (a.c && !SRD.cond[a.c[0]]) erro(oa, `condição inexistente "${a.c[0]}"`);
    (a.x || []).forEach(x => { if (!SRD.dano[x.t]) erro(oa, `tipo de dano extra inválido "${x.t}"`); });
  });
  (m.multi || []).forEach(n => { if (!(m.ac || []).some(a => a.n === n)) erro(o, `multi cita ataque inexistente "${n}"`); });
  for (const k of ['res', 'imu', 'vul']) (m[k] || []).forEach(t => { if (!SRD.dano[t]) erro(o, `${k}: tipo inválido "${t}"`); });
  (m.cimu || []).forEach(c => { if (!SRD.cond[c]) erro(o, `cimu: condição inexistente "${c}"`); });
}
const CAMPOS_ITEM = ['n', 'k', 'base', 'bonus', 'x', 'ca', 'sv', 'res', 'vantPer', 'at', 'cdMagia', 'atkMagia', 'xVs', 'cura', 'remove', 'magico', '$', 'desc', 'tipo', 'forMin', 'furt', 'chave', 'arremesso'];
for (const [id, it] of Object.entries(C.itensNovos)) {
  const o = `item ${id}`;
  for (const k of Object.keys(it)) if (!CAMPOS_ITEM.includes(k)) erro(o, `campo desconhecido "${k}"`);
  if (!['arma', 'armadura', 'escudo', 'acessorio', 'consumivel', 'chave'].includes(it.k)) erro(o, `k inválido "${it.k}"`);
  if (it.k === 'arma' && !(it.base && SRD.itens[it.base] && SRD.itens[it.base].k === 'arma')) erro(o, 'arma precisa de base com id de arma comum');
  if (it.k === 'armadura' && (!it.tipo || !it.ca)) erro(o, 'armadura precisa de tipo e ca');
  if (!it.n || !it.desc) erro(o, 'item precisa de n e desc');
}
const CAMPOS_EF = ['n', 'd', 'atk', 'ca', 'sv', 'svAtr', 'res', 'imuDano', 'imuCond', 'vantPer', 'at', 'curaAoMatar', 'teimosia', 'vantMorte'];
for (const [id, ef] of Object.entries(C.efeitosNovos)) {
  for (const k of Object.keys(ef)) if (!CAMPOS_EF.includes(k)) erro(`efeito ${id}`, `campo desconhecido "${k}"`);
  if (!ef.n || !ef.d) erro(`efeito ${id}`, 'efeito precisa de n e d');
}
for (const nome of ARQ) {
  for (const tipo of ['monstrosNovos', 'itensNovos', 'efeitosNovos']) for (const id of Object.keys(C[tipo])) if (fontes[nome].includes(`'${id}'`) && !id.includes('_')) aviso(nome, `id sem prefixo ${id}`);
  for (const [id, p] of Object.entries(C.pnjs)) if (fontes[nome].includes(`C.pnj('${id}'`)) prefixoOk(nome, id, 'pnj', `pnj ${id}`);
  for (const id of Object.keys(C.monstrosNovos)) if (fontes[nome].includes(`C.monstro('${id}'`)) prefixoOk(nome, id, 'monstro', `monstro ${id}`);
  for (const id of Object.keys(C.itensNovos)) if (fontes[nome].includes(`C.item('${id}'`)) prefixoOk(nome, id, 'item', `item ${id}`);
  for (const id of Object.keys(C.efeitosNovos)) if (fontes[nome].includes(`C.efeito('${id}'`)) prefixoOk(nome, id, 'efeito', `efeito ${id}`);
  for (const p of PROIBIDOS) if (fontes[nome].includes(p)) erro(nome, `termo proibido "${p}"`);
  if (/\bEclipse\b/.test(fontes[nome])) aviso(nome, 'a palavra "Eclipse" lembra outra obra; prefira outro termo');
  if (/\b(nao|voce|voces|entao|tambem|ja|ate|sao|esta|estao)\b/.test(fontes[nome].replace(/\{[^}]*\}/g, '').replace(/'[a-z_]+'/g, ''))) aviso(nome, 'parece haver palavras sem acento (nao, voce, entao...)');
}

/* ---------- Relatório ---------- */
const nCenas = Object.values(C.cenas).filter(doArquivo).length;
const nMis = Object.values(C.missoes).filter(doArquivo).length;
console.log(`Arquivos: ${[...ARQ].join(', ') || '(nenhum)'}`);
console.log(`Cenas ${nCenas} · nós ${nNos} · opções ${nOps} · missões ${nMis} · eventos ${C.eventos.filter(doArquivo).length} · rumores ${C.rumores.filter(doArquivo).length} · palavras ≈ ${nPalavras}`);
avisos.forEach(a => console.log(a));
erros.forEach(e => console.log(e));
console.log(erros.length ? `\n${erros.length} erro(s), ${avisos.length} aviso(s).` : `\nOK — 0 erros, ${avisos.length} aviso(s).`);
process.exit(erros.length ? 1 : 0);
