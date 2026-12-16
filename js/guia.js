/* Crônicas de Vaelmor — a Guia: a narradora que anda com o grupo, aconselha e nunca escolhe.
   Os momentos do arco (encontro, desconfianças, pedido, pista e revelação) são cenas em js/guia_arco.js; este módulo
   cuida das falas do dia a dia. O banco de falas mora em js/guia_2.js e js/guia_3.js (GUIA.falas(...)).

   Onde ela fala (só depois do encontro, flag guia_conhecida, e nunca depois de mandada embora, guia_partiu):
     - Cenas: nos nós de decisão importante (Pilar, Aspecto, crueldade, luta, sacrifício...), um botão discreto
       "Perguntar à Guia" abre um conselho que comenta as opções com sabedoria, dúvida ou ironia, sem escolher.
       Às vezes ela fala sem ser chamada (um aparte). Nunca num nó com menos de duas opções visíveis, nunca como
       opção, nunca muda nada no jogo. Às vezes o conselho puxa, de leve, para o que serve a ela.
     - Chegadas: ouve AMB ('entrou') e comenta reinos, estratos, cidades secretas e lugares (js/mundo_nucleo.js).
     - Combate: de vez em quando, uma frase curta no log (classe "guia"), nunca ajuda mecânica.
     - Mesa: responde quando a chamam pelo nome ("Guia", ou o nome que ela deu).
     - Final: um parágrafo sobre ela no epílogo dos finais fora do caminho do Seraphim.
   Ritmo: cooldown por nó de cena, por dia e por rodada; sorteio com semente (G.id) e sem repetir frase até a
   lista acabar. Antes da revelação (flag guia_revelada), nenhuma fala diz o segredo (tools/teste_guia.js confere).

   API para os outros módulos (o fim da campanha lê, sem editar este arquivo):
     GUIA.estado()      { conhecida, revelada, onde: 'pilares'|'limiar'|null, escolha, comGrupo, perdoada, pacto }
                        escolha: 'recusada' | 'junto' | 'pacto' | 'mao' | 'nomeada' | 'apagada' | null
     GUIA.queda()       um parágrafo: como ela cai com os deuses (ou '' se o grupo não a conheceu)
     GUIA.fraseJuizo()  a fala dela diante do Juízo (ou '')
   Estado em G.guia (só JSON): { v, n, tick, ditos, ult, no, aviso, reinos, reino, dia }.
   Carrega depois de js/ui2.js, js/mesa.js e js/combate.js (MODULOS em tools/ordem.js) e antes de js/serafim.js. */
'use strict';

const GUIA = {
  V: 1,
  F: {},
  /* palavras que não podem aparecer numa opção citada por ela antes da revelação (a lista completa está no teste) */
  PROIBIDAS: /deusa|\bfilha|\bpai\b|seraph|serafim|grande rei|anjo de luz|irmã|\birm[ãa]os|primeira a cair|primog[êe]nit|apagad|esquecid|\bnicho|cartela|remendadora|redeira|\ba quarta\b|dias que faltam|tesoura de temna|segundo trono|trono arrancado|trisagio|triságio|primeiro mundo|mundo anterior|mundo de antes|cortad[ao]s? em dez|dez peda[çc]os|dez partes|dez fragmentos|sustent\w* o mundo|segura\w* o mundo|adaga do primeiro corte|morte una foi|quatro de n[óo]s/i,
  /* tags que servem aos fins dela: o conselho puxa um pouco para (ou contra) elas */
  INTERESSE: { imp_morto: 'imp_morto', imp_coroado: 'imp_outro', imp_reformado: 'imp_outro', imp_aliado: 'imp_outro', asp_acolhido: 'asp_acolhido', cruel: 'cruel', fogo: 'fogo', rezar: 'rezar' },
  PRIORIDADE: ['imp_morto', 'imp_coroado', 'imp_reformado', 'imp_aliado', 'asp_destruido', 'asp_acolhido', 'asp_poupado', 'sacrificio', 'final', 'sino', 'cruel', 'matar', 'luta', 'piedade', 'poupar', 'entregar', 'fogo', 'mentir', 'rezar', 'pagar', 'labia', 'furtivo', 'forca', 'olhar', 'resistir', 'saber', 'teste', 'falar', 'esperar', 'descanso', 'loja', 'sair', 'seguir'],
  PESO: { imp_morto: 5, imp_coroado: 5, imp_reformado: 5, imp_aliado: 5, asp_destruido: 4, asp_acolhido: 4, asp_poupado: 4, sacrificio: 5, final: 5, sino: 2, cruel: 2, matar: 2, luta: 2, piedade: 1, poupar: 1, entregar: 1, fogo: 1, mentir: 1, pagar: 1, teste: 1, labia: 1, furtivo: 1, forca: 1, olhar: 1, resistir: 1, saber: 1 },
  /* pontos de importância a partir dos quais o nó é uma decisão importante (uns 15% dos nós do jogo) */
  LIMIAR: 4,
  _estilo: false,

  /* ---------- banco ---------- */
  /* junta um mapa de falas ao banco (as listas se somam; os objetos se fundem) */
  falas(mapa) {
    const fundir = (dst, src) => {
      for (const [k, v] of Object.entries(src || {})) {
        if (Array.isArray(v)) dst[k] = (Array.isArray(dst[k]) ? dst[k] : []).concat(v);
        else if (v && typeof v === 'object') { if (!dst[k] || typeof dst[k] !== 'object' || Array.isArray(dst[k])) dst[k] = {}; fundir(dst[k], v); }
        else dst[k] = v;
      }
    };
    fundir(GUIA.F, mapa);
    return GUIA.F;
  },
  linhas(caminho) {
    let o = GUIA.F;
    for (const p of String(caminho).split('.')) { if (!o || typeof o !== 'object') return []; o = o[p]; }
    return Array.isArray(o) ? o : [];
  },
  /* todas as listas do banco, como [caminho, lista] (o teste usa) */
  listas(raiz, pre) {
    const out = [];
    const andar = (o, cam) => {
      if (Array.isArray(o)) { out.push([cam, o]); return; }
      if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) andar(v, cam ? cam + '.' + k : k);
    };
    andar(raiz || GUIA.F, pre || '');
    return out;
  },
  texto: e => (typeof e === 'string' ? e : e && e.t) || '',

  /* ---------- estado ---------- */
  temJogo: () => typeof G !== 'undefined' && !!G,
  st() {
    if (!GUIA.temJogo()) return null;
    if (!G.guia || typeof G.guia !== 'object' || Array.isArray(G.guia)) G.guia = { v: GUIA.V, n: 0, tick: 0, ditos: {}, ult: {}, no: null, aviso: null, reinos: {}, reino: null, dia: -9 };
    const s = G.guia;
    if (!s.ditos || typeof s.ditos !== 'object') s.ditos = {};
    if (!s.ult || typeof s.ult !== 'object') s.ult = {};
    if (!s.reinos || typeof s.reinos !== 'object') s.reinos = {};
    return s;
  },
  flag: f => GUIA.temJogo() && !!(G.flags && G.flags[f]),
  conhecida: () => GUIA.flag('guia_conhecida'),
  presente: () => GUIA.conhecida() && !GUIA.flag('guia_partiu'),
  revelada: () => GUIA.flag('guia_revelada'),
  atras: () => GUIA.flag('guia_atras'),
  escolha() {
    if (!GUIA.temJogo()) return null;
    if (GUIA.flag('guia_lanterna_apagada')) return 'apagada';
    for (const k of ['nomeada', 'mao', 'pacto', 'recusada', 'junto']) if (GUIA.flag('guia_' + k)) return k;
    return null;
  },
  estado() {
    const e = GUIA.escolha();
    return {
      conhecida: GUIA.conhecida(), revelada: GUIA.revelada(),
      onde: GUIA.revelada() ? (GUIA.flag('guia_limiar') ? 'limiar' : 'pilares') : null,
      escolha: e, comGrupo: GUIA.presente(), perdoada: e === 'mao' || e === 'nomeada', pacto: e === 'pacto'
    };
  },

  /* ---------- sorteio com semente, sem repetir ---------- */
  hash(s) { let h = 2166136261; s = String(s); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0) / 4294967296; },
  rnd(chave) { const s = GUIA.st(); return GUIA.hash(`${GUIA.temJogo() ? G.id : '-'}|${chave}|${s ? s.n : 0}`); },
  /* condição de uma fala: e.se (DSL do motor) e e.x (as daqui) */
  cabe(e, ctx) {
    if (!e || typeof e === 'string') return true;
    try { if (e.se && typeof cond === 'function' && !cond(e.se, ctx || {})) return false; } catch (x) { return false; }
    if (e.x && !GUIA.condX(e.x)) return false;
    if (e.onde && GUIA._onde && !e.onde.includes(GUIA._onde)) return false;
    return true;
  },
  condX(x) {
    if (!GUIA.temJogo()) return false;
    const lista = Array.isArray(x) ? x : [x];
    return lista.every(k => {
      if (k === 'morto') return (G.mortos || []).length > 0;
      if (k === 'semMorto') return !(G.mortos || []).length;
      if (k === 'sombra') return GUIA.flag('guia_sombra');
      if (k === 'semSombra') return !GUIA.flag('guia_sombra');
      if (k === 'trevas') { try { return H.grupo().some(h => (h.trevas || 0) >= 5); } catch (e) { return false; } }
      if (k === 'sozinho') { try { return H.grupo().length === 1; } catch (e) { return false; } }
      if (k === 'grupo') { try { return H.grupo().length > 1; } catch (e) { return false; } }
      if (k === 'sabe') return GUIA.flag('h_revelado') || GUIA.flag('ato2');
      return true;
    });
  },
  /* uma fala de uma lista: { id, t } ou null. filtro(e) opcional. Marca como dita só em GUIA.marcar. */
  pegar(caminho, chave, filtro, ctx) {
    const lista = GUIA.linhas(caminho);
    if (!lista.length) return null;
    const s = GUIA.st();
    const cands = [];
    lista.forEach((e, i) => { if (GUIA.cabe(e, ctx) && (!filtro || filtro(e))) cands.push(i); });
    if (!cands.length) return null;
    const k = i => `${caminho}#${i}`;
    let livres = s ? cands.filter(i => !s.ditos[k(i)]) : cands;
    if (!livres.length) {
      /* a lista acabou: recomeça, menos a última dita */
      for (const i of cands) delete s.ditos[k(i)];
      livres = cands.length > 1 ? cands.filter(i => s.ult[caminho] !== i) : cands;
    }
    const i = livres[Math.floor(GUIA.rnd(`${chave}|${caminho}`) * livres.length) % livres.length];
    return { id: k(i), cam: caminho, i, t: GUIA.texto(lista[i]) };
  },
  marcar(...fs) {
    const s = GUIA.st();
    if (!s) return;
    for (const f of fs) if (f && f.id) { s.ditos[f.id] = 1; s.ult[f.cam] = f.i; }
    s.n = (s.n || 0) + 1;
  },
  /* uma fala de progresso (memória do que o grupo fez) que caiba agora */
  memoria(onde, chave) {
    GUIA._onde = onde;
    try { return GUIA.pegar(GUIA.revelada() ? 'pos.memoria' : 'memoria', chave) || (GUIA.revelada() ? GUIA.pegar('memoria', chave) : null); } finally { GUIA._onde = null; }
  },

  /* ---------- texto ---------- */
  norm: s => String(s == null ? '' : s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(),
  esc: s => (typeof U !== 'undefined' && U.esc ? U.esc(String(s == null ? '' : s)) : String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))),
  vivos() {
    try { const g = H.grupo(); if (g.length === 1) return String(g[0].nome || '').split(/\s+/)[0]; } catch (e) { /* nada */ }
    return 'meus vivos';
  },
  /* troca os marcadores daqui ({op}, {vivos}, {lugar}, {reino}, {regiao}) e depois os do motor */
  fmt(t, extra, ctx) {
    extra = extra || {};
    let s = String(t || '');
    s = s.replace(/\{op\}/g, extra.op || '').replace(/\{vivos\}/g, GUIA.vivos()).replace(/\{lugar\}/g, extra.lugar || 'aqui')
      .replace(/\{reino\}/g, extra.reino || 'este reino').replace(/\{regiao\}/g, extra.regiao || 'esta terra');
    try { if (typeof textoCena === 'function') s = textoCena(s, ctx || {}); } catch (e) { /* nada */ }
    return s.replace(/\s{2,}/g, ' ').trim();
  },
  /* o texto de uma opção, pronto para ser citado (ou null, se não der) */
  citavel(op, ctx) {
    let t = '';
    try { t = typeof textoCena === 'function' ? textoCena(op.t, ctx || {}) : String(op.t); } catch (e) { t = String(op.t || ''); }
    t = t.replace(/^\[[^\]]*\]\s*/, '').replace(/[.:;,]+$/, '').trim();
    if (!t || t.length > 64 || GUIA.PROIBIDAS.test(t) || /[«»"]/.test(t)) return null;
    return t.charAt(0).toLowerCase() + t.slice(1);
  },

  /* ---------- as opções de um nó ---------- */
  classificar(op, def) {
    const t = new Set();
    const fx = [...(op.fx || []), ...(op.okFx || [])];
    const dest = op.ir || op.ok || (op.luta && op.luta.ok);
    if (dest && def && def.nos && def.nos[dest] && Array.isArray(def.nos[dest].fx)) fx.push(...def.nos[dest].fx);
    for (const f of fx) {
      if (!f || typeof f !== 'object') continue;
      if (f.imp && f.v) t.add('imp_' + f.v);
      if (f.aspecto && f.v) t.add('asp_' + f.v);
      if (f.mata) t.add('sacrificio');
      if (f.final) t.add('final');
      if (typeof f.trevas === 'number' && f.trevas) t.add(f.trevas > 0 ? 'cruel' : 'piedade');
      if (typeof f.ouro === 'number' && f.ouro < 0) t.add('pagar');
      if (f.sino) t.add('sino');
    }
    if (op.luta) t.add('luta');
    if (op.teste) {
      const te = op.teste, p = te.per || '';
      if (['persuasao', 'enganacao', 'intimidacao', 'atuacao'].includes(p)) t.add('labia');
      else if (['furtividade', 'prestidigitacao'].includes(p)) t.add('furtivo');
      else if (p === 'atletismo' || p === 'acrobacia' || te.atr === 'for') t.add('forca');
      else if (['intuicao', 'percepcao', 'investigacao'].includes(p)) t.add('olhar');
      else if (te.sv) t.add('resistir');
      else if (['religiao', 'arcanismo', 'historia', 'natureza', 'medicina'].includes(p)) t.add('saber');
      else t.add('teste');
    }
    const n = GUIA.norm(op.t);
    if (/\b(matar|executar|degolar|enforcar|terminar o servico|acabar com)\b/.test(n)) t.add('matar');
    if (/\b(poupar|deixar (ir|viver)|soltar|libertar|perdoar)\b/.test(n)) t.add('poupar');
    if (/\b(entregar|denunciar|delatar|vender)\b/.test(n)) t.add('entregar');
    if (/\b(queimar|incendiar|fogo|tocha)\b/.test(n)) t.add('fogo');
    if (/\b(mentir|enganar|fingir)\b/.test(n)) t.add('mentir');
    if (/\b(rezar|orar|ajoelhar|prece|benzer)\b/.test(n)) t.add('rezar');
    if (/\b(pagar|comprar|subornar)\b/.test(n)) t.add('pagar');
    if (/\b(perguntar|conversar|dizer|contar|falar|explicar)\b/.test(n)) t.add('falar');
    if (/\b(esperar|observar|olhar|ouvir|vigiar)\b/.test(n)) t.add('esperar');
    if (/\b(fugir|recuar|ir embora|sair|partir|voltar)\b/.test(n) || op.fim) t.add('sair');
    if (op.descanso) t.add('descanso');
    if (op.loja) t.add('loja');
    if (!t.size) t.add('seguir');
    return GUIA.PRIORIDADE.filter(x => t.has(x));
  },
  /* opções visíveis do nó atual (as desabilitadas não contam) */
  visiveis() { try { return typeof CENA !== 'undefined' && G && G.cena ? CENA.opcoes().filter(o => !o.desab) : []; } catch (e) { return []; } },
  importancia(def, vis, cid) {
    let p = 0;
    for (const o of vis) for (const tg of GUIA.classificar(o.op, def)) p += GUIA.PESO[tg] || 0;
    if (vis.length >= 3) p += 1;
    if (vis.length >= 4) p += 1;
    if (/^(h|i|a|ser)_/.test(cid || '')) p += 1;
    return p;
  },
  /* ela pode falar nesta tela de cena? (presente, cena autoral, duas ou mais opções visíveis) */
  podeFalarNaCena() {
    if (!GUIA.presente() || !G.cena || G.combate || G.final) return false;
    const cid = String(G.cena.id || '');
    if (!cid || cid.startsWith('_') || cid.startsWith('guia_') || cid === 'ser_epilogo') return false;
    const def = typeof C !== 'undefined' && C.cenas ? C.cenas[cid] : null;
    if (!def || !def.nos || !def.nos[G.cena.no]) return false;
    return GUIA.visiveis().length >= 2;
  },
  importante() {
    const def = C.cenas[G.cena.id];
    return GUIA.importancia(def, GUIA.visiveis(), G.cena.id) >= GUIA.LIMIAR;
  },

  /* ---------- conselho e aparte ---------- */
  _gesto(chave) { return GUIA.pegar(GUIA.revelada() ? 'pos.gesto' : 'gesto', chave) || GUIA.pegar('gesto', chave); },
  /* o conselho para o nó atual: { gesto, fala, ids } (não marca nada) */
  conselho() {
    const cn = G.cena, def = C.cenas[cn.id];
    const ctx = typeof CENA !== 'undefined' ? CENA.ctx() : {};
    const vis = GUIA.visiveis();
    const chave = `c|${cn.id}.${cn.no}`;
    const itens = vis.map(o => ({ o, tags: GUIA.classificar(o.op, def) }));
    const pr = x => GUIA.PRIORIDADE.indexOf(x.tags[0]);
    itens.sort((a, b) => pr(a) - pr(b));
    const usados = [];
    const comenta = (it, k) => {
      if (!it) return null;
      const cit = GUIA.citavel(it.o.op, ctx);
      const querCitar = !!cit && GUIA.rnd(chave + k + 'cit') < 0.55;
      for (const tg of it.tags.concat(['seguir'])) {
        const f = GUIA.pegar('op.' + tg, chave + k, e => (querCitar ? GUIA.texto(e).includes('{op}') : !GUIA.texto(e).includes('{op}')), ctx)
          || GUIA.pegar('op.' + tg, chave + k, e => !GUIA.texto(e).includes('{op}'), ctx);
        if (f) { usados.push(f); return GUIA.fmt(f.t, { op: cit ? `«${cit}»` : '' }, ctx); }
      }
      return null;
    };
    const partes = [];
    const a = itens[0];
    const b = itens.find(x => x !== a && x.tags[0] !== (a && a.tags[0]));
    const ca = comenta(a, 'a'); if (ca) partes.push(ca);
    const cb = comenta(b, 'b'); if (cb && cb !== ca) partes.push(cb);
    /* o puxão: o que serve a ela */
    const alvo = itens.find(x => x.tags.some(t => GUIA.INTERESSE[t]));
    if (alvo && GUIA.rnd(chave + 'puxa') < 0.6) {
      const tg = alvo.tags.find(t => GUIA.INTERESSE[t]);
      const f = GUIA.pegar((GUIA.revelada() ? 'pos.puxa.' : 'puxa.') + GUIA.INTERESSE[tg], chave, null, ctx) || GUIA.pegar('puxa.' + GUIA.INTERESSE[tg], chave, null, ctx);
      if (f) { usados.push(f); partes.push(GUIA.fmt(f.t, {}, ctx)); }
    }
    if (GUIA.rnd(chave + 'mem') < 0.3) { const f = GUIA.memoria('conselho', chave); if (f) { usados.push(f); partes.push(GUIA.fmt(f.t, {}, ctx)); } }
    const tons = ['sabedoria', 'duvida', 'ironia'];
    const tom = tons[Math.floor(GUIA.rnd(chave + 'tom') * 3) % 3];
    const fe = GUIA.pegar((GUIA.revelada() ? 'pos.fecho' : 'fecho.' + tom), chave, null, ctx) || GUIA.pegar('fecho.' + tom, chave, null, ctx);
    if (fe) { usados.push(fe); partes.push(GUIA.fmt(fe.t, {}, ctx)); }
    const g = GUIA._gesto(chave);
    if (g) usados.push(g);
    return { gesto: g ? GUIA.fmt(g.t, {}, ctx) : '', fala: '— ' + partes.join(' '), ids: usados };
  },
  /* uma fala sem ser chamada, no nó atual (ou null) */
  aparte() {
    const cn = G.cena, def = C.cenas[cn.id];
    const ctx = typeof CENA !== 'undefined' ? CENA.ctx() : {};
    const chave = `a|${cn.id}.${cn.no}|${G.guia.tick}`;
    const vis = GUIA.visiveis();
    const usados = [];
    let fala = null;
    const pos = GUIA.revelada();
    const interesse = vis.some(o => GUIA.classificar(o.op, def).some(t => GUIA.INTERESSE[t]));
    const r = GUIA.rnd(chave);
    if (interesse && r < 0.35) fala = GUIA.pegar(pos ? 'pos.aparte' : 'aparte.puxa', chave, null, ctx);
    if (!fala && GUIA.rnd(chave + 'm') < 0.3) fala = GUIA.memoria('aparte', chave);
    if (!fala) {
      const pref = (cn.id.match(/^([a-z]+)_/) || [])[1] || '';
      const tipo = pos ? null : ({ h: 'trama', i: 'trono', a: 'morte', p: 'pessoal', ser: 'luz' })[pref] || 'estrada';
      const L = typeof LOCAIS !== 'undefined' && LOCAIS[G.local];
      const rid = L ? GUIA.reinoChave(L.reg) : null;
      if (pos) fala = GUIA.pegar('pos.aparte', chave, null, ctx);
      else if (rid && GUIA.rnd(chave + 'r') < 0.45) fala = GUIA.pegar('aparte.reino.' + rid, chave, null, ctx);
      if (!fala && tipo) fala = GUIA.pegar('aparte.' + tipo, chave, null, ctx);
    }
    if (!fala) return null;
    usados.push(fala);
    const g = GUIA._gesto(chave);
    if (g) usados.push(g);
    return { gesto: g ? GUIA.fmt(g.t, {}, ctx) : '', fala: '— ' + GUIA.fmt(fala.t, {}, ctx), ids: usados };
  },
  /* decide, uma vez por nó visitado, se há aparte; devolve o que mostrar */
  doNo() {
    const s = GUIA.st(), cn = G.cena;
    const k = `${cn.id}.${cn.no}#${s.tick || 0}`;
    if (s.no && s.no.k === k) return s.no;
    const imp = GUIA.importante();
    let no = { k, tipo: 'nada', imp };
    const desde = (s.tick || 0) - (s.ult.fala || -99);
    const chance = GUIA.atras() ? 0.12 : 0.24;
    if (imp && desde >= 4 && GUIA.rnd('ap|' + k) < chance) {
      const a = GUIA.aparte();
      if (a) { no = { k, tipo: 'aparte', imp, gesto: a.gesto, fala: a.fala }; GUIA.marcar(...a.ids); s.ult.fala = s.tick || 0; }
    }
    s.no = no;
    return no;
  },
  perguntar() {
    if (!GUIA.podeFalarNaCena()) return null;
    const s = GUIA.st();
    const no = GUIA.doNo();
    if (no.tipo === 'conselho') return no;
    const c = GUIA.conselho();
    GUIA.marcar(...c.ids);
    s.no = { k: no.k, tipo: 'conselho', imp: no.imp, gesto: c.gesto, fala: c.fala };
    s.ult.fala = s.tick || 0;
    return s.no;
  },
  htmlFala(o, k, x) {
    const e = GUIA.esc;
    return `<aside class="guia-aparte g-${k}" aria-live="polite"><span class="guia-luz" aria-hidden="true"></span>${x ? '<button type="button" class="guia-x" data-a="guia_calar" aria-label="Dispensar a fala da Guia">×</button>' : ''}<p><b class="guia-quem">A Guia</b> ${o.gesto ? `<span class="guia-gesto">${e(o.gesto)}</span> ` : ''}${e(o.fala)}</p></aside>`;
  },
  htmlBotao() { return '<div class="guia-pergunta"><button type="button" class="guia-btn" data-a="guia_perguntar" title="Ela comenta as opções. Quem escolhe são vocês."><span class="guia-luz" aria-hidden="true"></span>Perguntar à Guia</button></div>'; },
  /* o bloco da Guia na tela de cena (entra antes das opções) */
  blocoCena() {
    if (!GUIA.podeFalarNaCena()) return '';
    GUIA.estilo();
    const no = GUIA.doNo();
    if (no.tipo === 'conselho') return GUIA.htmlFala(no, 'conselho', false);
    if (no.tipo === 'aparte') return GUIA.htmlFala(no, 'aparte', false) + (no.imp ? GUIA.htmlBotao() : '');
    return no.imp ? GUIA.htmlBotao() : '';
  },
  injetarCena(html) {
    const b = GUIA.blocoCena();
    if (!b) return html;
    const i = html.lastIndexOf('<div class="opcoes">');
    return i < 0 ? html : html.slice(0, i) + b + html.slice(i);
  },

  /* ---------- chegadas ---------- */
  reinoChave(reg) {
    const r = typeof REINOS_util !== 'undefined' ? REINOS_util.reinoDe(reg) : null;
    if (r) return r;
    return reg === 'brumafunda' ? 'marca' : reg === 'limiar' ? 'limiar' : null;
  },
  aoEntrar(ev) {
    if (!GUIA.presente() || !ev || !ev.para || typeof AMB === 'undefined') return;
    const s = GUIA.st();
    const p = AMB.ids.ler(ev.para);
    if (!p) return;
    const L = p.lugarId && typeof LOCAIS !== 'undefined' ? LOCAIS[p.lugarId] : null;
    if (!L) return;
    const rk = GUIA.reinoChave(L.reg);
    const dia = Math.floor(G.dia || 0);
    const chave = `e|${ev.para}|${dia}`;
    const pos = GUIA.revelada();
    const extra = { lugar: L.n, regiao: typeof REGIOES !== 'undefined' && REGIOES[L.reg] ? REGIOES[L.reg].n : '', reino: rk && typeof REINOS !== 'undefined' && REINOS[rk] ? REINOS[rk].n : '' };
    const partes = [];
    const usados = [];
    const poe = f => { if (f) { usados.push(f); partes.push(GUIA.fmt(f.t, extra)); } return !!f; };
    const trocou = rk && rk !== s.reino;
    if (p.tipo === 'lug' && trocou) {
      /* reino novo: sai de um, entra no outro */
      if (s.reino && GUIA.rnd(chave + 'sai') < 0.45) poe(GUIA.pegar('chegada.sai.' + s.reino, chave));
      const caiu = typeof REINOS_util !== 'undefined' && REINOS[rk] && REINOS_util.caiu(rk);
      if (!(caiu && poe(GUIA.pegar((pos ? 'pos.' : '') + 'chegada.caiu.' + rk, chave) || GUIA.pegar('chegada.caiu.' + rk, chave))))
        poe(GUIA.pegar(`chegada.reino.${rk}.${s.reinos[rk] ? 'volta' : 'entra'}`, chave));
      s.reinos[rk] = 1;
    } else if (p.tipo === 'estrato') {
      const cid = p.estrato === 'abismo' && typeof REINOS_util !== 'undefined' ? REINOS_util.cidadeDe(p.lugarId) : null;
      if (cid) poe(GUIA.pegar('chegada.cidade.' + cid.id, chave) || GUIA.pegar('chegada.estrato.abismo', chave));
      else if (GUIA.rnd(chave + 'est') < 0.55) poe(GUIA.pegar('chegada.estrato.' + p.estrato, chave));
    } else if (p.tipo === 'lug') {
      const novo = !s.ult['lug:' + p.lugarId];
      const especial = novo && GUIA.linhas('chegada.lugar.' + p.lugarId).length;
      if (especial) poe(GUIA.pegar((pos ? 'pos.' : '') + 'chegada.lugar.' + p.lugarId, chave) || GUIA.pegar('chegada.lugar.' + p.lugarId, chave));
      else if (dia - (s.dia || -9) >= 1 && GUIA.rnd(chave + 'lug') < (GUIA.atras() ? 0.18 : 0.35)) {
        const tipo = L.capital ? 'capital' : L.tipo || 'vila';
        poe(pos && GUIA.rnd(chave + 'pos') < 0.5 ? GUIA.pegar('pos.chegada', chave) : GUIA.pegar('chegada.tipo.' + tipo, chave));
      }
      s.ult['lug:' + p.lugarId] = 1;
    }
    if (trocou && p.tipo === 'lug') s.reino = rk;
    else if (rk && !s.reino) s.reino = rk;
    if (!partes.length) return;
    if (GUIA.rnd(chave + 'mem') < 0.25) poe(GUIA.memoria('chegada', chave));
    const g = GUIA._gesto(chave);
    if (g) usados.push(g);
    GUIA.marcar(...usados);
    s.dia = dia;
    s.aviso = { id: ev.para, gesto: g ? GUIA.fmt(g.t, extra) : '', fala: '— ' + partes.join(' '), d: dia };
  },
  blocoLocal() {
    if (!GUIA.presente() || !GUIA.temJogo() || G.cena || G.combate) return '';
    const s = GUIA.st();
    if (!s.aviso) return '';
    const aqui = typeof AMB !== 'undefined' ? AMB.aqui() : `lug:${G.local}`;
    if (s.aviso.id !== aqui) { s.aviso = null; return ''; }
    GUIA.estilo();
    return GUIA.htmlFala(s.aviso, 'chegada', true);
  },
  injetarLocal(html) {
    const b = GUIA.blocoLocal();
    if (!b) return html;
    const i = html.indexOf('<p class="desc">');
    if (i < 0) return html;
    const f = html.indexOf('</p>', i);
    return f < 0 ? html : html.slice(0, f + 4) + b + html.slice(f + 4);
  },

  /* ---------- combate ---------- */
  tipoLuta(st) {
    const ms = (st && st.inim) || [];
    if (ms.some(m => m.id === 'serafim')) return 'serafim';
    const tipo = m => (typeof BEST !== 'undefined' && BEST[m.id] ? BEST[m.id].tipo : m.tipo);
    if (ms.some(m => tipo(m) === 'imperador')) return 'imperador';
    if (ms.some(m => tipo(m) === 'aspecto')) return 'aspecto';
    if (ms.some(m => m.chefe)) return 'chefe';
    const n = k => ms.filter(m => tipo(m) === k).length;
    if (n('morto-vivo') * 2 >= ms.length && ms.length) return 'mortos';
    if (n('humanoide') * 2 >= ms.length && ms.length) return 'gente';
    if (n('fera') * 2 >= ms.length && ms.length) return 'fera';
    return 'inicio';
  },
  falaLuta(st, momento) {
    if (!GUIA.presente() || !st || st.fim) return false;
    st.guia = st.guia && typeof st.guia === 'object' ? st.guia : { n: 0, r: 0 };
    const tipo = GUIA.tipoLuta(st);
    const pos = GUIA.revelada();
    const chave = `cb|${st.titulo}|${st.rodada}|${momento}`;
    let f = null;
    if (momento === 'inicio') {
      const forte = ['serafim', 'imperador', 'aspecto', 'chefe'].includes(tipo);
      if (GUIA.rnd(chave) >= (forte ? 0.8 : 0.35) * (GUIA.atras() ? 0.6 : 1)) return false;
      if (tipo === 'serafim') f = pos ? GUIA.pegar('pos.serafim', chave) : null;
      else f = (pos && GUIA.rnd(chave + 'p') < 0.4 ? GUIA.pegar('pos.combate', chave) : null) || GUIA.pegar('combate.' + tipo, chave) || GUIA.pegar('combate.inicio', chave);
    } else {
      if (st.guia.n >= 3 || st.rodada - (st.guia.r || 0) < 2 || GUIA.rnd(chave) >= 0.3) return false;
      let caido = false;
      try { caido = CB.heroisCB().some(h => h.pv <= 0 && !h.caiuMorto); } catch (e) { caido = false; }
      if (tipo === 'serafim') f = pos ? GUIA.pegar('pos.serafim', chave) : null;
      else if (caido) f = GUIA.pegar('combate.ferido', chave);
      else f = (GUIA.rnd(chave + 't') < 0.45 ? GUIA.pegar('combate.' + tipo, chave) : null) || (pos && GUIA.rnd(chave + 'p') < 0.4 ? GUIA.pegar('pos.combate', chave) : null) || GUIA.pegar('combate.rodada', chave);
    }
    if (!f) return false;
    const q = GUIA.pegar('combate.quem', chave);
    GUIA.marcar(f, q);
    st.guia.n++; st.guia.r = st.rodada;
    CB.log(`A Guia, ${q ? q.t : 'de longe'}: “${GUIA.fmt(f.t)}”`, 'guia');
    return true;
  },

  /* ---------- mesa ---------- */
  CHAMA: /\bguia\b|\birma\b|senhora da lanterna|moca da lanterna|mulher da lanterna/,
  chamada(texto, modo) {
    if (!GUIA.presente() || modo === 'cochicho') return false;
    const s = String(texto || '').trim();
    if (/^\/(c|w|cochicho|cochichar|sussurrar|sussurro|r|rolar|roll|dado|dados|insp|inspirar|inspiracao|z|zoeira|zoar|ajuda|comandos|help)\b/i.test(s)) return false;
    return GUIA.CHAMA.test(GUIA.norm(s));
  },
  ASSUNTOS: [
    ['insulto', /bruxa|mentiros|cala a boca|\bcale\b|\bsome\b|vai embora|sai daqui|maldit|odeio|chata|demonio|monstro/],
    ['obrigado', /obrigad|valeu|agradec/],
    ['divino', /\bdeus|deusa|divin|sagrad|templo|\breza|\bfe\b|ceu\b|ceus\b/],
    ['quem', /quem (e|eh|es) (voce|vc|tu|a senhora)|quem (voce|vc) e|de onde (voce|vc|a senhora)|o que (voce|vc) e\b|voce e (uma )?(morta|fantasma|alma)|quem e (a )?guia/],
    ['nome', /\bnome\b|como (te|se|voce se|vc se) cham|\birma\b/],
    ['conselho', /o que (acha|voce acha|vc acha|faz|fazemos|devemos|eu faco|a gente faz)|conselho|aconselh|que fazer|ajuda|\bdevo\b|devemos|qual (escolh|caminho|opcao|lado)|decid/],
    ['caminho', /para onde|pra onde|caminho|estrada|\brumo\b|direcao|onde (fica|vamos|ir|e)|perdid|longe/],
    ['lanterna', /lanterna|\bluz\b|chama|pavio|vidro/],
    ['sombra', /sombra/],
    ['pes', /descalc|sapato|\bpes\b|\bpe\b/],
    ['morte', /morte|morr|morto|\bcova|enterr|defunt|finad/],
    ['medo', /medo|assust|apavor|terror|tremendo/],
    ['idade', /quantos anos|idade|velha|antiga/],
    ['riso', /kkk|haha|hehe|rsrs|piada|engracad/],
    ['saudacao', /\b(oi|ola|bom dia|boa tarde|boa noite|salve|e ai)\b/]
  ],
  assunto(texto) {
    const n = GUIA.norm(texto).replace(GUIA.CHAMA, ' ');
    for (const [k, rx] of GUIA.ASSUNTOS) if (rx.test(n)) return k;
    return 'chamada';
  },
  /* a resposta dela na mesa (texto, sem marcar) */
  respostaMesa(texto) {
    const k = GUIA.assunto(texto);
    const chave = `m|${k}|${GUIA.norm(texto).slice(0, 40)}`;
    const pos = GUIA.revelada();
    if (k === 'conselho' && G.cena && GUIA.podeFalarNaCena()) {
      const c = GUIA.conselho();
      return { t: c.fala.replace(/^—\s*/, ''), ids: c.ids };
    }
    let f = null;
    if (pos) f = GUIA.pegar('pos.mesa.' + k, chave) || (GUIA.rnd(chave) < 0.5 ? GUIA.pegar('pos.mesa.chamada', chave) : null);
    if (!f && G.combate) f = GUIA.pegar('mesa.combate', chave);
    if (!f) f = GUIA.pegar('mesa.' + k, chave) || GUIA.pegar('mesa.chamada', chave);
    if (!f) return null;
    const extra = {};
    try { const L = LOCAIS[G.local]; extra.lugar = L.n; extra.regiao = REGIOES[L.reg].n; } catch (e) { /* nada */ }
    return { t: GUIA.fmt(f.t, extra), ids: [f] };
  },
  responderMesa(texto) {
    if (typeof MESA === 'undefined') return null;
    const r = GUIA.respostaMesa(texto);
    if (!r || !r.t) return null;
    GUIA.marcar(...r.ids);
    const posta = () => { try { if (MESA.garantir()) MESA.adicionar({ d: G.dia, t: Date.now(), quem: null, modo: 'guia', txt: r.t, onde: MESA.onde() }); } catch (e) { /* nada */ } };
    if (typeof setTimeout === 'function') setTimeout(posta, 700); else posta();
    return r.t;
  },
  htmlMesa(m) {
    const e = GUIA.esc;
    const hora = typeof MESA !== 'undefined' && MESA.hora ? MESA.hora(m.t) : '';
    const reac = typeof MESA !== 'undefined' && MESA.htmlReacoes ? MESA.htmlReacoes(m) : '';
    const reag = typeof MESA !== 'undefined' && MESA.podeReagir && MESA.podeReagir(m) ? `<button type="button" class="mesa-mais" data-a="mesa_reagir" data-v="${e(m.id)}" aria-label="Reagir a esta mensagem">reagir</button>` : '';
    return `<article class="mesa-msg m-guia" data-id="${e(m.id)}"><span class="mesa-meta"><time>${e(hora)}</time>${reag}</span><div class="mesa-nome"><b class="mesa-quem guia-nome">A Guia</b><small class="mesa-jog">a da lanterna</small></div><p class="mesa-txt mesa-fala">“${e(m.txt || '')}”</p>${reac}</article>`;
  },

  /* ---------- fim ---------- */
  queda() {
    if (!GUIA.conhecida()) return '';
    const e = GUIA.escolha() || (GUIA.revelada() ? 'junto' : 'nunca');
    const f = GUIA.linhas('queda.' + e)[0];
    return f ? GUIA.fmt(GUIA.texto(f)) : '';
  },
  fraseJuizo() {
    if (!GUIA.conhecida()) return '';
    const e = GUIA.escolha() || 'nunca';
    const f = GUIA.linhas('juizo.' + e)[0] || GUIA.linhas('juizo.junto')[0];
    return f ? GUIA.fmt(GUIA.texto(f)) : '';
  },
  /* o parágrafo dela no epílogo dos finais fora do caminho do Seraphim (esse tem o seu próprio fim) */
  epilogo() {
    if (!GUIA.conhecida() || GUIA.flag('ser_desceu') || GUIA.flag('serafim_vencido')) return '';
    const e = GUIA.revelada() ? GUIA.escolha() || 'junto' : 'nunca';
    const f = GUIA.linhas('fim.' + e)[0];
    return f ? GUIA.fmt(GUIA.texto(f)) : '';
  },

  /* ---------- estilo ---------- */
  CSS: `
.guia-aparte{position:relative;max-width:min(100%,86ch);margin:.3em 0 1em;padding:.7em 2.2em .75em 2.7em;border-left:2px solid #6f8f7c;background:linear-gradient(90deg,rgba(143,179,160,.12),rgba(143,179,160,0) 75%);border-radius:2px;font-family:var(--f-texto,Georgia,serif);color:var(--osso2,#b5a892);font-size:clamp(1rem,1.05vw,1.12rem);line-height:1.58}
.guia-aparte p{margin:0}
.guia-aparte .guia-quem{font-family:var(--f-sc,sans-serif);letter-spacing:.07em;color:#a7c9b6;font-weight:600;margin-right:.3em;font-size:.86em}
.guia-aparte .guia-gesto{font-style:italic;color:var(--osso3,#7f7464)}
.guia-aparte.g-chegada{margin:.4em 0 1.1em}
.guia-luz{position:absolute;left:.95em;top:.95em;width:.72em;height:1em;border-radius:.2em .2em .32em .32em;border:1px solid #8a6a3c;background:radial-gradient(circle at 50% 62%,#f6e8b0 0,#d8b46a 30%,rgba(111,143,124,.75) 62%,rgba(40,52,45,.9) 100%);box-shadow:0 0 12px rgba(246,232,176,.28)}
.guia-pergunta{margin:.1em 0 .9em}
.guia-btn{position:relative;display:inline-flex;align-items:center;gap:.55em;background:transparent;border:1px dashed #4f665a;color:#a7c9b6;font-family:var(--f-sc,sans-serif);letter-spacing:.06em;font-size:.86rem;padding:.38em .9em .38em .7em;border-radius:3px;min-height:0;cursor:pointer;width:auto}
.guia-btn:hover,.guia-btn:focus-visible{border-style:solid;background:rgba(143,179,160,.09);color:#cfe3d6}
.guia-btn .guia-luz{position:static;flex:none;width:.6em;height:.85em}
.guia-x{position:absolute;right:.3em;top:.2em;background:transparent;border:0;color:var(--osso3,#7f7464);font-size:1.15rem;line-height:1;min-height:0;padding:.15em .4em;cursor:pointer;width:auto}
.guia-x:hover{color:var(--osso,#e8ddc9)}
.cb-log .guia{color:#a7c9b6;font-style:italic}
.mesa-msg.m-guia{border-left:2px solid #6f8f7c;padding-left:.55em}
.mesa-msg.m-guia .guia-nome{color:#a7c9b6}
`,
  estilo() {
    if (GUIA._estilo || typeof document === 'undefined' || !document.createElement || !document.head) return;
    GUIA._estilo = true;
    try { const st = document.createElement('style'); st.textContent = GUIA.CSS; document.head.appendChild(st); } catch (e) { /* nada */ }
  },

  /* ---------- ganchos (cada um chama a versão anterior) ---------- */
  instalar() {
    if (GUIA._instalado) return;
    GUIA._instalado = true;
    const seguro = (fn, padrao) => function () { try { return fn.apply(this, arguments); } catch (e) { if (typeof console !== 'undefined') console.error(e); return padrao; } };
    if (typeof CENA !== 'undefined' && CENA.entrar) {
      const entrar0 = CENA.entrar;
      CENA.entrar = function () { try { const s = GUIA.st(); if (s) s.tick = (s.tick || 0) + 1; } catch (e) { /* nada */ } return entrar0.apply(this, arguments); };
    }
    if (typeof UI !== 'undefined') {
      if (UI.htmlCena) { const cena0 = UI.htmlCena; UI.htmlCena = function () { const h = cena0.apply(this, arguments); try { return GUIA.injetarCena(h); } catch (e) { console.error(e); return h; } }; }
      if (UI.htmlLocal) { const local0 = UI.htmlLocal; UI.htmlLocal = function () { const h = local0.apply(this, arguments); try { return GUIA.injetarLocal(h); } catch (e) { console.error(e); return h; } }; }
    }
    if (typeof AMB !== 'undefined' && AMB.ouvir) AMB.ouvir('entrou', seguro(ev => GUIA.aoEntrar(ev)));
    if (typeof CB !== 'undefined') {
      if (CB.iniciar) { const ini0 = CB.iniciar; CB.iniciar = function () { const r = ini0.apply(this, arguments); try { GUIA.falaLuta(CB.st, 'inicio'); } catch (e) { console.error(e); } return r; }; }
      if (CB.proximo) {
        const prox0 = CB.proximo;
        CB.proximo = function () {
          const st = CB.st, antes = st ? st.rodada : 0;
          const r = prox0.apply(this, arguments);
          try { if (st && !st.fim && st.rodada > antes) GUIA.falaLuta(st, 'rodada'); } catch (e) { console.error(e); }
          return r;
        };
      }
    }
    if (typeof MESA !== 'undefined') {
      if (MESA.interpretar) {
        const interp0 = MESA.interpretar;
        MESA.interpretar = function (texto, quemId, modo) { const r = interp0.apply(this, arguments); try { if (r && r.ok && GUIA.chamada(texto, modo)) GUIA.responderMesa(texto); } catch (e) { console.error(e); } return r; };
      }
      if (MESA.htmlMsg) { const msg0 = MESA.htmlMsg; MESA.htmlMsg = function (m) { if (m && m.modo === 'guia') { try { return GUIA.htmlMesa(m); } catch (e) { console.error(e); } } return msg0.apply(this, arguments); }; }
    }
    if (typeof FINAL !== 'undefined' && FINAL.epilogos) {
      const epi0 = FINAL.epilogos;
      FINAL.epilogos = function () { const h = epi0.apply(this, arguments); try { const t = GUIA.epilogo(); return t ? `${h}<h3>A Guia</h3><p>${GUIA.esc(t)}</p>` : h; } catch (e) { console.error(e); return h; } };
    }
    if (typeof ACOES2 !== 'undefined') {
      Object.assign(ACOES2, {
        guia_perguntar() { GUIA.perguntar(); UI.render(); },
        guia_calar() { const s = GUIA.st(); if (s) s.aviso = null; UI.render(); }
      });
    }
    if (typeof UI !== 'undefined' && Array.isArray(UI.posRender)) UI.posRender.push(() => GUIA.estilo());
  }
};

GUIA.instalar();
