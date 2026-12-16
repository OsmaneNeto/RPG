/* Crônicas de Vaelmor — a mesa: a conversa entre os jogadores, como num RPG de mesa.
   Falas em personagem, comentários fora do personagem, ações (/me), cochichos cobertos, rolagens (/r 2d6+1),
   zoeira pronta com o nome dos heróis e a inspiração da mesa (um herói inspira outro por uma boa cena).

   O painel mora fora do #app (o UI.render troca o innerHTML de lá), num <div id="mesa_raiz"> no fim do <body>:
   gaveta lateral no desktop, folha inferior no celular. Abre com o botão flutuante, com a tecla T ou com Enter
   fora de campos de texto. O módulo se instala sozinho ao carregar (depois do js/ui2.js):
     - registra as ações mesa_* em ACOES2 (a delegação de clique do ui.js chama);
     - entra em UI.posRender para se atualizar e devolver o foco ao campo depois de cada redesenho
       (sem UI.posRender, envolve o UI.render);
     - envolve descansoLongo para devolver a inspiração a quem já deu (G.mesaInsp);
     - o motor gasta h.inspMesa sozinho no teste; a mesa percebe no redesenho seguinte e registra na conversa.

   API (global MESA):
     MESA.abrir(foco) · MESA.fechar() · MESA.alternar()
     MESA.dizer(quemId, modo, txt, { para, dados })   modo: ic | ooc | acao | cochicho | rolar | zoeira | insp | sis
     MESA.interpretar(texto, quemId, modo, paraId)    o que o campo faz ao enviar (comandos /me, /r, /c, /ooc, /insp, /z)
     MESA.rolar(expr, quemId)                         "2d6+1", "1d20", "4d6k3", "2d20kl1", "vantagem"; anima com DADOS3D se houver
     MESA.parseDados(expr) · MESA.lancarDados(p)      só a matemática, sem postar
     MESA.zoeira(tipo, quemId, alvoId)                posta uma linha pronta; MESA.frase(tipo, h, alvo) só gera
     MESA.reagir(msgId, tipo, quemId)                 tipo: rir | vaiar | palmas | baixo
     MESA.podeDar(doadorId, alvoId) · MESA.darInspiracao(doadorId, alvoId, motivo)
     MESA.inspGasta(heroiOuId, rotulo)                o motor chama quando gasta h.inspMesa
     MESA.descansou(ids)                              devolve a inspiração a quem descansou (já chamado pelo envoltório)
     MESA.aposRender()                                gancho do UI.render (já instalado)

   Grava em G (só JSON): G.mesa (até 400 mensagens), G.mesaInsp ({ [doadorId]: { para, d } }), G.mesaQuem (último que falou)
   e h.inspMesa = true no herói inspirado. Sem DOM (tools/smoke.js), a parte de tela não faz nada e nada lança exceção. */
'use strict';

const MESA = {
  MAX: 400,
  LIM: 500,
  CORES: ['#d4aa60', '#8fbf76', '#9d95e0', '#c890dd', '#e0775f', '#d9a070'],
  TONS: ['latao', 'seiva', 'osso', 'cinza', 'sangue', 'latao'],
  FACES3D: [4, 6, 8, 10, 12, 20, 100],
  MODOS: [
    ['ic', 'Fala', 'Em personagem: a fala do herói, entre aspas'],
    ['ooc', 'Jogador', 'Fora do personagem: a fala do jogador, discreta'],
    ['acao', 'Ação', 'Narração em terceira pessoa, como /me'],
    ['cochicho', 'Cochicho', 'Só o destinatário lê; os outros desviam o olhar']
  ],
  REACOES: [
    { id: 'rir', n: 'Rir', rot: 'kkkk' },
    { id: 'vaiar', n: 'Vaiar', rot: 'buuu' },
    { id: 'palmas', n: 'Aplaudir', rot: 'palmas' },
    { id: 'baixo', n: 'Isso foi baixo', rot: 'baixo!' }
  ],
  REACAO_PROPRIA: {
    rir: 'Rir da própria piada não vale.',
    vaiar: 'Vaiar a si mesmo? Procure um clérigo.',
    palmas: 'Aplaudir a si mesmo é coisa de bardo.',
    baixo: 'Se até você achou baixo, melhor não repetir.'
  },

  /* estado de tela (não vai para o save) */
  _g: null, _raiz: null, _aberta: false, _novas: 0, _modo: 'ic', _para: '', _alvo: '', _bandeja: null,
  _reagindo: null, _abertos: new Set(), _rolando: new Set(), _recentes: [], _sig: '', _sujo: true,
  _tSalvar: 0, _tAviso: 0, _focoSaiu: null, _inspAntes: null,

  /* ---------- Utilidades ---------- */
  temDOM() {
    try {
      return typeof document !== 'undefined' && !!document.body && typeof document.body.querySelector === 'function'
        && typeof document.body.contains === 'function' && typeof window !== 'undefined';
    } catch (e) { return false; }
  },
  esc(s) {
    const t = s == null ? '' : String(s);
    if (typeof U !== 'undefined' && U.esc) return U.esc(t);
    return t.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  },
  pick(a) { return a && a.length ? a[Math.floor(Math.random() * a.length)] : ''; },
  r(f) { return typeof U !== 'undefined' && U.r ? U.r(f) : Math.floor(Math.random() * f) + 1; },
  uid() { return typeof U !== 'undefined' && U.uid ? U.uid() : Math.random().toString(36).slice(2, 9); },
  norm(s) { return String(s == null ? '' : s).normalize('NFD').replace(/[\u0300-\u036F]/g, '').toLowerCase(); },
  cap(s) { s = String(s || ''); return s ? s[0].toUpperCase() + s.slice(1) : s; },
  lista(nomes) { return typeof U !== 'undefined' && U.lista ? U.lista(nomes) : nomes.join(', '); },
  curto(h) { if (!h) return 'Alguém'; return String(h.nome || '').trim().split(/\s+/)[0] || 'Alguém'; },
  heroi(id) {
    try { return id && G && Array.isArray(G.herois) ? G.herois.find(h => h && h.id === id) || null : null; } catch (e) { return null; }
  },
  vivos() { try { return G && Array.isArray(G.herois) ? G.herois.filter(h => h && !h.morto) : []; } catch (e) { return []; } },
  gen(h, f) {
    try { return H.genero(h, f); } catch (e) { return { o: 'o', ele: 'ele', dele: 'dele' }[f] || ''; }
  },
  idx(h) { if (!h || !G) return 0; const i = G.herois.indexOf(h); return i < 0 ? 0 : i; },
  cor(h) { return MESA.CORES[MESA.idx(h) % MESA.CORES.length]; },
  /* "de" + "O Caixão Sorridente" = "do Caixão Sorridente" */
  contr(prep, s) {
    const m = String(s || '').match(/^(o|a|os|as)\s+([\s\S]*)$/i);
    const T = { de: { o: 'do', a: 'da', os: 'dos', as: 'das' }, em: { o: 'no', a: 'na', os: 'nos', as: 'nas' }, a: { o: 'ao', a: 'à', os: 'aos', as: 'às' }, por: { o: 'pelo', a: 'pela', os: 'pelos', as: 'pelas' } };
    if (!m || !T[prep]) return `${prep} ${s}`;
    return `${T[prep][m[1].toLowerCase()]} ${m[2]}`;
  },
  artigo(n) {
    const w = MESA.norm(String(n || '').split(/\s+/)[0]);
    if (/(ista|arca|eta|ita|ema)$/.test(w)) return 'o';
    if (/(a|cao|dade|gem|ice|ez|serpente|morte|ponte|noite|fome|peste)$/.test(w)) return 'a';
    return 'o';
  },
  limpar(txt) {
    let s = String(txt == null ? '' : txt).replace(/\r\n?/g, '\n')
      .replace(/[\u0000-\u0008\u000B-\u001F\u007F\u200B-\u200F\u2028\u2029\u202A-\u202E\u2066-\u2069\uFEFF]/g, '');
    s = s.replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
    if (s.length > MESA.LIM) { s = s.slice(0, MESA.LIM); if (/[\uD800-\uDBFF]$/.test(s)) s = s.slice(0, -1); }
    return s;
  },
  hora(t) { try { const d = new Date(+t); return isNaN(d) ? '' : d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }); } catch (e) { return ''; } },
  dataHora(t) { try { const d = new Date(+t); return isNaN(d) ? '' : d.toLocaleString('pt-BR'); } catch (e) { return ''; } },
  seguro(fn) { return function () { try { return fn.apply(this, arguments); } catch (e) { MESA._erro(e); return undefined; } }; },
  _erro(e) { try { if (typeof console !== 'undefined') console.warn('MESA:', e); } catch (x) { /* nada */ } },
  classeNome(h) {
    const F = { barbaro: 'bárbara', bardo: 'barda', clerigo: 'clériga', druida: 'druida', guerreiro: 'guerreira', monge: 'monja', paladino: 'paladina', patrulheiro: 'patrulheira', ladino: 'ladina', feiticeiro: 'feiticeira', bruxo: 'bruxa', mago: 'maga' };
    try { if (h.genero === 'f' && F[h.classe]) return F[h.classe]; return SRD.classes[h.classe].n.toLowerCase(); } catch (e) { return 'aventureiro'; }
  },
  jogadorDe(h) { if (!h) return 'Alguém'; const j = String(h.jogador || '').trim(); return j || `Quem joga com ${MESA.curto(h)}`; },
  rotuloHeroi(h) { return `${h.nome}${h.jogador && String(h.jogador).trim() ? ' (' + String(h.jogador).trim() + ')' : ''}${h.inspMesa ? ' ✦' : ''}`; },

  /* ---------- Estado no save ---------- */
  garantir() {
    if (typeof G === 'undefined' || !G) return false;
    if (!Array.isArray(G.mesa)) G.mesa = [];
    if (!G.mesaInsp || typeof G.mesaInsp !== 'object' || Array.isArray(G.mesaInsp)) G.mesaInsp = {};
    return true;
  },
  msgs() { return typeof G !== 'undefined' && G && Array.isArray(G.mesa) ? G.mesa.filter(m => m && typeof m === 'object') : []; },
  acharMsg(id) { return MESA.msgs().find(m => m.id === id) || null; },
  quemAtual() {
    /* mesa online (js/rede_mesa.js): no anfitrião, a fala de um espelho chega com quem fala; no espelho, só os
       heróis do próprio jogador */
    if (MESA._remoto) return MESA._remoto.quem || null;
    if (MESA.rede && MESA.rede.quem) { const q = MESA.rede.quem(); if (q !== undefined) return q; }
    const vivos = MESA.vivos();
    if (!vivos.length) return null;
    if (G.mesaQuem && vivos.some(h => h.id === G.mesaQuem)) return G.mesaQuem;
    const vez = G.combate && G.combate.aguardando;
    if (vez && vivos.some(h => h.id === vez)) return vez;
    let g = [];
    try { g = H.grupo(); } catch (e) { g = []; }
    return ((g && g[0]) || vivos[0]).id;
  },
  /* onde a mensagem foi dita */
  onde() {
    try {
      if (!G) return { k: 'local', n: '' };
      if (typeof UI !== 'undefined' && UI.tela === 'final') return { k: 'fim', n: '' };
      if (G.combate) return { k: 'combate', n: String(G.combate.titulo || 'Combate') };
      if (G.cena) {
        const def = C.cenas[G.cena.id];
        let t = def && def.t ? def.t : '';
        try { t = textoCena(t, { ator: G.cena.ator, dono: G.cena.dono }); } catch (e) { t = typeof t === 'string' ? t : ''; }
        return { k: 'cena', n: String(t || 'Cena') };
      }
      if (G.masmorra && !G.masmorra.pausa) return { k: 'masmorra', n: String(G.masmorra.n || '') };
      if (G.viagem && LOCAIS[G.viagem.destino]) return { k: 'viagem', n: LOCAIS[G.viagem.destino].n };
      return { k: 'local', n: LOCAIS[G.local] ? LOCAIS[G.local].n : '' };
    } catch (e) { return { k: 'local', n: '' }; }
  },
  rotuloOnde(o) {
    if (!o || typeof o !== 'object') return '';
    const n = String(o.n || '');
    switch (o.k) {
      case 'combate': return n ? `Em combate · ${n}` : 'Em combate';
      case 'cena': return n ? `Na cena · ${n}` : 'Numa cena';
      case 'masmorra': return n ? `Na masmorra · ${n}` : 'Na masmorra';
      case 'viagem': return n ? `Na estrada para ${n}` : 'Na estrada';
      case 'fim': return 'Depois do fim da crônica';
      default: return n ? `Em ${n}` : '';
    }
  },

  /* ---------- Mensagens ---------- */
  dizer(quem, modo, txt, extra) {
    if (!MESA.garantir()) return null;
    extra = extra || {};
    if (!MESA.MODOS.some(x => x[0] === modo) && !['rolar', 'zoeira', 'insp', 'sis'].includes(modo)) modo = 'ic';
    const h = quem ? MESA.heroi(quem) : null;
    /* na mesa online, quem não tem herói fala como jogador (fora do personagem) */
    const semHeroi = !h && modo === 'ooc' && !!MESA._jogAtual();
    if (modo !== 'sis' && !semHeroi && (!h || h.morto)) return null;
    const t = MESA.limpar(txt);
    if (!t && !['rolar', 'insp'].includes(modo)) return null;
    const m = { id: '', d: G.dia, t: Date.now(), quem: h ? h.id : null, modo, txt: t, onde: MESA.onde() };
    if (modo === 'cochicho') {
      const p = MESA.heroi(extra.para);
      if (!p || p.morto || p.id === h.id) return null;
    }
    if (extra.para && MESA.heroi(extra.para)) m.para = extra.para;
    if (extra.dados) m.dados = extra.dados;
    if (extra.z) m.z = extra.z;
    return MESA.adicionar(m);
  },
  /* o nome do jogador na mesa online (o que ele digitou), para a mensagem levar junto */
  _jogAtual() {
    try { if (MESA._remoto && MESA._remoto.jog) return String(MESA._remoto.jog).slice(0, 30); if (MESA.rede && MESA.rede.jogador) return String(MESA.rede.jogador() || '').slice(0, 30); } catch (e) { /* nada */ }
    return '';
  },
  adicionar(m) {
    if (!MESA.garantir()) return null;
    const jog = m.modo === 'sis' ? '' : MESA._jogAtual();
    if (jog) m.jog = jog;
    const lista = G.mesa;
    let id;
    do { id = MESA.uid(); } while (lista.some(x => x && x.id === id));
    m.id = id;
    lista.push(m);
    if (lista.length > MESA.MAX) lista.splice(0, lista.length - MESA.MAX);
    if (!MESA._aberta) MESA._novas++;
    MESA._mudou(true);
    return m;
  },
  sistema(txt, quem) { return MESA.dizer(quem || null, 'sis', txt); },
  _mudou(rolarFim) {
    MESA._agendarSalvar();
    if (!MESA._raiz) return;
    MESA.desenharBotao();
    if (MESA._aberta) MESA.desenharLista(rolarFim); else MESA._sujo = true;
  },
  _agendarSalvar() {
    if (typeof Salvar === 'undefined' || !Salvar || typeof Salvar.gravar !== 'function') return;
    try { clearTimeout(MESA._tSalvar); } catch (e) { /* nada */ }
    MESA._tSalvar = setTimeout(() => { try { if (G) Salvar.gravar(); } catch (e) { /* nada */ } }, 900);
  },

  /* ---------- O que o campo faz ---------- */
  interpretar(texto, quemId, modo, paraId) {
    const s = MESA.limpar(texto);
    if (!s) return { nada: true };
    const h = MESA.heroi(quemId);
    const ok = m => (m ? { ok: true, msg: m } : { erro: 'Não deu para mandar essa mensagem.' });
    if (!h || h.morto) {
      /* mesa online: o jogador sem herói ainda fala, fora do personagem */
      if (MESA._jogAtual() && !s.startsWith('/')) return ok(MESA.dizer(null, 'ooc', s.replace(/^\(\(([\s\S]+)\)\)$/, '$1')));
      return { erro: 'Escolha quem fala.' };
    }
    const cmd = s.match(/^\/(\S+)\s*([\s\S]*)$/);
    if (cmd) {
      const c = MESA.norm(cmd[1]);
      const resto = cmd[2].trim();
      if (['me', 'eu', 'acao'].includes(c)) return resto ? ok(MESA.dizer(h.id, 'acao', resto)) : { erro: 'Escreva a ação depois do /me. Exemplo: /me cospe no chão' };
      if (['r', 'rolar', 'roll', 'dado', 'dados'].includes(c)) return MESA.rolar(resto || '1d20', h.id);
      if (['ooc', 'off', 'j', 'jogador', 'fora'].includes(c)) return resto ? ok(MESA.dizer(h.id, 'ooc', resto)) : { erro: 'Escreva o comentário depois do /ooc.' };
      if (['c', 'w', 'cochicho', 'cochichar', 'sussurrar', 'sussurro'].includes(c)) {
        const a = MESA.acharHeroi(resto, h.id);
        if (!a) return { erro: 'Para quem? Exemplo: /c Vasco o baú tem fundo falso' };
        if (!a.resto) return { erro: `O que ${MESA.curto(h)} cochicha para ${MESA.curto(a.h)}?` };
        return ok(MESA.dizer(h.id, 'cochicho', a.resto, { para: a.h.id }));
      }
      if (['insp', 'inspirar', 'inspiracao'].includes(c)) {
        const a = MESA.acharHeroi(resto, h.id);
        if (!a) return { erro: 'Inspirar quem? Exemplo: /insp Vasco pela fala no portão' };
        const e = MESA.darInspiracao(h.id, a.h.id, a.resto);
        return e ? { erro: e } : { ok: true };
      }
      if (['z', 'zoeira', 'zoar'].includes(c)) {
        const [t0, ...rs] = resto.split(/\s+/);
        const tipo = MESA.acharZoeira(t0);
        if (!tipo) return { erro: `Zoeiras: ${Object.keys(MESA.ZOEIRA).join(', ')}.` };
        const a = rs.length ? MESA.acharHeroi(rs.join(' '), h.id) : null;
        return MESA.zoeira(tipo, h.id, a ? a.h.id : null);
      }
      if (['ajuda', '?', 'comandos', 'help'].includes(c)) { MESA.bandeja('ajuda', true); return { ok: true }; }
      return { erro: `Comando desconhecido: /${cmd[1]}. Os comandos estão no botão ?.` };
    }
    const ooc = s.match(/^\(\(([\s\S]+)\)\)$/);
    if (ooc) return ok(MESA.dizer(h.id, 'ooc', ooc[1]));
    if (modo === 'cochicho') {
      const p = MESA.heroi(paraId);
      if (!p || p.morto || p.id === h.id) return { erro: 'Escolha para quem é o cochicho.' };
      return ok(MESA.dizer(h.id, 'cochicho', s, { para: p.id }));
    }
    return ok(MESA.dizer(h.id, modo === 'ooc' || modo === 'acao' ? modo : 'ic', s));
  },
  /* "Vasco o baú tem fundo falso" -> { h: Vasco, resto: 'o baú tem fundo falso' } */
  acharHeroi(txt, exceto) {
    const toks = String(txt || '').trim().split(/\s+/).filter(Boolean);
    if (!toks.length) return null;
    const cands = MESA.vivos().filter(h => h.id !== exceto);
    const limpa = s => MESA.norm(s).replace(/[,:;.!?]+$/, '');
    let melhor = null;
    for (const h of cands) {
      const partes = String(h.nome || '').trim().split(/\s+/);
      if (partes.length > 1 && toks.length >= partes.length && limpa(toks.slice(0, partes.length).join(' ')) === MESA.norm(partes.join(' '))) {
        if (!melhor || partes.length > melhor.n) melhor = { h, n: partes.length };
      }
    }
    if (melhor) return { h: melhor.h, resto: toks.slice(melhor.n).join(' ') };
    const t0 = limpa(toks[0]);
    if (!t0) return null;
    const exatos = cands.filter(h => MESA.norm(MESA.curto(h)) === t0);
    const prefixo = cands.filter(h => MESA.norm(MESA.curto(h)).startsWith(t0) || MESA.norm(h.nome).startsWith(t0));
    const achado = exatos.length === 1 ? exatos[0] : prefixo.length === 1 && t0.length >= 2 ? prefixo[0] : null;
    return achado ? { h: achado, resto: toks.slice(1).join(' ') } : null;
  },
  acharZoeira(t) {
    const n = MESA.norm(t || '');
    if (!n) return null;
    if (MESA.ZOEIRA[n]) return n;
    return Object.keys(MESA.ZOEIRA).find(k => k.startsWith(n) || MESA.norm(MESA.ZOEIRA[k].n).startsWith(n)) || null;
  },

  /* ---------- Dados ---------- */
  parseDados(expr) {
    let s = String(expr == null ? '' : expr).trim();
    if (!s) s = '1d20';
    let atalho = '';
    s = s.replace(/^(vantagem|vant)(?![\p{L}\d])/iu, () => { atalho = 'vantagem'; return '2d20kh1'; })
      .replace(/^(desvantagem|desv)(?![\p{L}\d])/iu, () => { atalho = 'desvantagem'; return '2d20kl1'; });
    const re = /^\s*([+\-−])?\s*(?:(\d{0,3})[dD](\d{1,4}|%)(?:(kh|kl|k|KH|KL|K)(\d{1,3}))?(?![\p{L}\d])|(\d{1,4})(?![\p{L}\d]))/u;
    const termos = [];
    let mod = 0, i = 0, primeiro = true;
    while (i < s.length) {
      const m = re.exec(s.slice(i));
      if (!m) break;
      if (!primeiro && !m[1]) break;
      const sinal = m[1] === '-' || m[1] === '−' ? -1 : 1;
      if (m[3] !== undefined) {
        const n = m[2] ? +m[2] : 1;
        const f = m[3] === '%' ? 100 : +m[3];
        const k = m[4] ? (m[4].toLowerCase() === 'kl' ? 'kl' : 'kh') : null;
        termos.push({ n, f, s: sinal, k, kq: k ? +m[5] : 0 });
      } else mod += sinal * +m[6];
      i += m[0].length;
      primeiro = false;
    }
    const legenda = ((atalho ? atalho + ' ' : '') + s.slice(i).trim()).trim().slice(0, 80);
    const exemplos = 'Exemplos: /r 1d20+3 · /r 2d6 · /r 4d6k3 · /r vantagem';
    if (!termos.length) return { erro: `Não entendi a rolagem. ${exemplos}` };
    if (termos.length > 6) return { erro: 'Dados demais de uma vez: no máximo 6 grupos.' };
    let total = 0;
    for (const t of termos) {
      if (t.n < 1 || t.n > 50) return { erro: 'De 1 a 50 dados por grupo.' };
      if (t.f < 2 || t.f > 1000) return { erro: 'Dados de 2 a 1000 faces.' };
      if (t.k && (t.kq < 1 || t.kq > t.n)) return { erro: `Não dá para manter ${t.kq} de ${t.n} dados.` };
      total += t.n;
    }
    if (total > 60) return { erro: 'No máximo 60 dados por rolagem.' };
    if (Math.abs(mod) > 999) return { erro: 'Modificador grande demais.' };
    const txt = termos.map((t, j) => `${t.s < 0 ? '-' : j ? '+' : ''}${t.n}d${t.f}${t.k ? (t.k === 'kl' ? 'kl' : 'k') + t.kq : ''}`).join('') + (mod ? (mod > 0 ? '+' : '-') + Math.abs(mod) : '');
    return { termos, mod, expr: txt, legenda };
  },
  lancarDados(p) {
    const grupos = p.termos.map(t => {
      const v = [];
      for (let j = 0; j < t.n; j++) v.push(MESA.r(t.f));
      let fora = [];
      if (t.k) {
        const ord = v.map((x, j) => [x, j]).sort((a, b) => (t.k === 'kh' ? b[0] - a[0] : a[0] - b[0]) || a[1] - b[1]);
        fora = ord.slice(t.kq).map(x => x[1]).sort((a, b) => a - b);
      }
      const soma = v.reduce((acc, x, j) => acc + (fora.includes(j) ? 0 : x), 0);
      const g = { n: t.n, f: t.f, v };
      if (t.s < 0) g.s = -1;
      if (t.k) { g.k = t.k; g.kq = t.kq; }
      if (fora.length) g.fora = fora;
      return { g, soma: soma * t.s };
    });
    return { expr: p.expr, grupos: grupos.map(x => x.g), mod: p.mod, total: grupos.reduce((a, x) => a + x.soma, 0) + p.mod };
  },
  rolar(expr, quemId) {
    const h = MESA.heroi(quemId);
    if (!h || h.morto) return { erro: 'Escolha quem rola.' };
    const p = MESA.parseDados(expr);
    if (p.erro) return p;
    const m = MESA.dizer(h.id, 'rolar', p.legenda, { dados: MESA.lancarDados(p) });
    if (!m) return { erro: 'Não deu para rolar agora.' };
    MESA.animar(m, h);
    return { ok: true, msg: m };
  },
  /* d20 sozinho (ou 2d20 mantendo 1) que deu 20 ou 1 */
  natural(D) {
    const gs = (D && D.grupos) || [];
    if (gs.length !== 1 || +gs[0].f !== 20) return null;
    const g = gs[0];
    const mantidos = (g.v || []).filter((x, j) => !(g.fora || []).includes(j));
    if (mantidos.length !== 1) return null;
    return +mantidos[0] === 20 ? 'crit' : +mantidos[0] === 1 ? 'falha' : null;
  },
  animar(m, h) {
    if (typeof DADOS3D === 'undefined' || !DADOS3D || typeof DADOS3D.lancar !== 'function') return;
    const tom = MESA.TONS[MESA.idx(h) % MESA.TONS.length];
    const dados = [];
    for (const g of m.dados.grupos) {
      if (!MESA.FACES3D.includes(g.f)) continue;
      g.v.forEach((v, j) => dados.push({ f: g.f, v, tom, apagado: (g.fora || []).includes(j) }));
    }
    if (!dados.length || dados.length > 12) return;
    MESA._rolando.add(m.id);
    if (MESA._raiz && MESA._aberta) MESA.desenharLista(true);
    const fim = () => { if (MESA._rolando.delete(m.id) && MESA._raiz && MESA._aberta) MESA.desenharLista(true); };
    try { setTimeout(fim, 9000); } catch (e) { fim(); }
    try {
      DADOS3D.lancar({ dados, legenda: `${MESA.curto(h)}: ${m.dados.expr} = ${m.dados.total}`, destaque: MESA.natural(m.dados), quem: 'heroi', depois: fim });
    } catch (e) { fim(); }
  },

  /* ---------- Reações, cochichos ---------- */
  podeReagir(m) { return !!m && m.modo !== 'sis' && !(m.modo === 'cochicho' && !MESA._abertos.has(m.id)); },
  reagir(msgId, tipo, quemId) {
    const m = MESA.acharMsg(msgId);
    if (!m || !MESA.REACOES.some(r => r.id === tipo)) return { erro: 'Não deu para reagir.' };
    const eu = MESA.heroi(quemId);
    if (!eu || eu.morto) return { erro: 'Escolha quem reage.' };
    if (m.quem === eu.id) return { erro: MESA.REACAO_PROPRIA[tipo] };
    if (!m.reacoes || typeof m.reacoes !== 'object' || Array.isArray(m.reacoes)) m.reacoes = {};
    const arr = Array.isArray(m.reacoes[tipo]) ? m.reacoes[tipo] : (m.reacoes[tipo] = []);
    const i = arr.indexOf(eu.id);
    if (i >= 0) arr.splice(i, 1); else arr.push(eu.id);
    if (!arr.length) delete m.reacoes[tipo];
    if (!Object.keys(m.reacoes).length) delete m.reacoes;
    MESA._mudou(false);
    return { ok: true };
  },
  ler(id) {
    const m = MESA.acharMsg(id);
    if (!m || m.modo !== 'cochicho') return;
    MESA._abertos.add(id);
    if (!m.lido) { m.lido = 1; MESA._agendarSalvar(); }
    try { setTimeout(() => { if (MESA._abertos.has(id)) MESA.cobrir(id); }, 45000); } catch (e) { /* nada */ }
    if (MESA._raiz) MESA.desenharLista(false);
  },
  cobrir(id) {
    MESA._abertos.delete(id);
    if (MESA._reagindo === id) MESA._reagindo = null;
    if (MESA._raiz) MESA.desenharLista(false);
  },

  /* ---------- Inspiração da mesa ---------- */
  podeDar(doadorId, alvoId) {
    if (!G) return 'Sem crônica aberta.';
    const d = MESA.heroi(doadorId), a = MESA.heroi(alvoId);
    if (!d || d.morto) return 'Escolha quem dá a inspiração.';
    if (!a || a.morto) return 'Escolha quem recebe.';
    if (d.id === a.id) return 'A inspiração da mesa vai sempre para outro herói.';
    const jd = MESA.norm(String(d.jogador || '').trim()), ja = MESA.norm(String(a.jogador || '').trim());
    if (jd && jd === ja) return 'Não vale inspirar outro herói do mesmo jogador.';
    const deu = G.mesaInsp && G.mesaInsp[d.id];
    if (deu) {
      const p = MESA.heroi(deu.para);
      return `${MESA.curto(d)} já deu a sua${p ? ' para ' + MESA.curto(p) : ''}. Volta depois de um descanso longo.`;
    }
    if (a.inspMesa) return `${MESA.curto(a)} já tem inspiração da mesa.`;
    return null;
  },
  darInspiracao(doadorId, alvoId, motivo) {
    if (!MESA.garantir()) return 'Sem crônica aberta.';
    const erro = MESA.podeDar(doadorId, alvoId);
    if (erro) return erro;
    const d = MESA.heroi(doadorId), a = MESA.heroi(alvoId);
    a.inspMesa = true;
    if (MESA._inspAntes) MESA._inspAntes.add(a.id);
    G.mesaInsp[d.id] = { para: a.id, d: G.dia };
    MESA.dizer(d.id, 'insp', motivo || '', { para: a.id });
    MESA.avisar(`${a.nome} ganhou inspiração da mesa: vantagem no próximo teste.`, 'bom');
    MESA._sig = '';
    if (MESA._raiz) { MESA.desenhar(); MESA.decorar(); }
    return null;
  },
  /* o motor chama quando o herói gasta a inspiração num teste */
  inspGasta(h, rotulo) {
    if (typeof h === 'string') h = MESA.heroi(h);
    if (!h || !G) return;
    const tinha = !!h.inspMesa || !!(MESA._inspAntes && MESA._inspAntes.has(h.id));
    h.inspMesa = false;
    if (MESA._inspAntes) MESA._inspAntes.delete(h.id);
    if (tinha) MESA.sistema(`${h.nome} gasta a inspiração da mesa${rotulo ? ': vantagem em ' + rotulo : ''}.`, h.id);
    MESA._sig = '';
    if (MESA._raiz) MESA.decorar();
  },
  descansou(ids) {
    if (!G || !G.mesaInsp || typeof G.mesaInsp !== 'object') return;
    const voltam = [];
    for (const id of ids || []) {
      if (!G.mesaInsp[id]) continue;
      delete G.mesaInsp[id];
      const h = MESA.heroi(id);
      if (h && !h.morto) voltam.push(MESA.curto(h));
    }
    if (voltam.length) MESA.sistema(`Depois do descanso longo, ${MESA.lista(voltam)} ${voltam.length > 1 ? 'podem' : 'pode'} dar inspiração da mesa de novo.`);
  },

  /* ---------- Zoeira ---------- */
  alvoAleatorio(h) {
    const outros = MESA.vivos().filter(x => x.id !== h.id);
    const perto = outros.filter(x => x.local === h.local);
    return MESA.pick(perto.length ? perto : outros) || null;
  },
  zoeira(tipo, quemId, alvoId) {
    const z = MESA.ZOEIRA[tipo];
    if (!z) return { erro: 'Zoeira desconhecida.' };
    const h = MESA.heroi(quemId);
    if (!h || h.morto) return { erro: 'Escolha quem zoa.' };
    let a = alvoId ? MESA.heroi(alvoId) : null;
    if (!a || a.morto || a.id === h.id) a = MESA.alvoAleatorio(h);
    if (z.alvo && !a) return { erro: 'Precisa de outro herói na crônica para isso.' };
    const s = MESA.frase(tipo, h, a);
    if (!s) return { erro: 'A piada não saiu. Tente de novo.' };
    const m = MESA.dizer(h.id, 'zoeira', s, { para: a ? a.id : null, z: tipo });
    return m ? { ok: true, msg: m } : { erro: 'Não deu para mandar a zoeira.' };
  },
  frase(tipo, h, a) {
    const z = MESA.ZOEIRA[tipo];
    if (!z || !h) return null;
    if (typeof h === 'string') h = MESA.heroi(h);
    if (typeof a === 'string') a = MESA.heroi(a);
    if (!h) return null;
    if (a && a.id === h.id) a = null;
    let c;
    try { c = MESA._ctx(h, a); } catch (e) { MESA._erro(e); return null; }
    const cands = [];
    const add = (f, p) => {
      if (!f) return;
      if (Array.isArray(f)) { f.forEach(x => add(x, p)); return; }
      if (typeof f !== 'function') return;
      try { const s = f(c); if (typeof s === 'string' && s.trim()) cands.push({ s: s.trim(), p }); } catch (e) { /* frase que não se aplica */ }
    };
    add(z.l, 1);
    const tab = (t, k) => (t && k != null ? t[k] : null);
    if (a) {
      add(tab(z.porClasseAlvo, a.classe), 2.5); add(tab(z.porRacaAlvo, a.raca), 2.5);
      add(tab(z.porTracoAlvo, c.trE.traco), 3); add(tab(z.porDefeitoAlvo, c.trE.defeito), 3);
    }
    add(tab(z.porClasse, h.classe), 2.5); add(tab(z.porRaca, h.raca), 2.5);
    add(tab(z.porTraco, c.tr.traco), 3); add(tab(z.porDefeito, c.tr.defeito), 3); add(tab(z.porVinculo, c.tr.vinculo), 3);
    add(z.extra, 2.5);
    if (!cands.length) return null;
    let pool = cands.filter(x => !MESA._recentes.includes(x.s));
    if (!pool.length) pool = cands;
    const tot = pool.reduce((s, x) => s + x.p, 0);
    let r = Math.random() * tot, escolha = pool[pool.length - 1];
    for (const x of pool) { r -= x.p; if (r <= 0) { escolha = x; break; } }
    let s = escolha.s;
    MESA._recentes.push(s);
    if (MESA._recentes.length > 60) MESA._recentes.shift();
    if (z.tempero && c.expr && !s.includes(c.expr) && Math.random() < 0.3) {
      s += ' ' + MESA.pick([`E arremata: "${c.expr}"`, `"${c.expr}", resmunga ${c.eu}.`, `Depois, para a mesa inteira: "${c.expr}"`]);
    }
    return s.slice(0, MESA.LIM);
  },
  cultura(reg, chave) {
    try {
      if (typeof CULTURAS === 'undefined' || !CULTURAS || !CULTURAS[reg]) return null;
      const v = CULTURAS[reg][chave];
      const lista = Array.isArray(v) ? v : v && typeof v === 'object' ? Object.values(v) : typeof v === 'string' ? [v] : [];
      /* o js/culturas.js escreve '"Prego e martelo!" (espanto ou alívio)': fica só o que está entre aspas;
         frases sem aspas são descrição de costume, e só entram se forem curtas e sem glosa */
      const fala = s => {
        s = String(s).trim();
        const m = s.match(/^(?:(?:No|Na|Nos|Nas|Em)\s[^"“:]{1,24}:\s*)?(?:"([^"]{2,160})"|“([^”]{2,160})”)/);
        if (m) return (m[1] || m[2]).trim();
        return s.length <= 90 && !/[()"“]/.test(s) ? s : null;
      };
      const txts = lista.map(x => (typeof x === 'string' ? x : x && (x.t || x.txt || x.texto || x.n))).filter(s => typeof s === 'string' && s.trim())
        .map(fala).filter(Boolean);
      return txts.length ? MESA.pick(txts) : null;
    } catch (e) { return null; }
  },
  pontuar(s, fim) { s = String(s || '').trim(); return !s || /[.!?…]$/.test(s) ? s : s + fim; },
  apelido(h) {
    if (!h) return '';
    const d = MESA.DADOS_Z;
    const cands = d.apelidos.slice();
    if (d.apelidoClasse[h.classe]) cands.push(d.apelidoClasse[h.classe], d.apelidoClasse[h.classe]);
    if (d.apelidoRaca[h.raca]) cands.push(d.apelidoRaca[h.raca], d.apelidoRaca[h.raca]);
    const t = h.tracos || {};
    if (d.apelidoTraco[t.traco]) cands.push(d.apelidoTraco[t.traco], d.apelidoTraco[t.traco]);
    if (d.apelidoTraco[t.defeito]) cands.push(d.apelidoTraco[t.defeito], d.apelidoTraco[t.defeito]);
    return MESA.pick(cands);
  },
  _ctx(h, a) {
    const d = MESA.DADOS_Z;
    const L = (typeof LOCAIS !== 'undefined' && G && LOCAIS[G.local]) || {};
    const reg = L.reg || 'brumafunda';
    const R = (typeof REGIOES !== 'undefined' && REGIOES[reg]) || {};
    const porReg = (t) => (t[reg] || []).concat(t._ || []);
    const pnjs = porReg(d.pnj);
    const pnj = MESA.pick(pnjs);
    let pnj2 = MESA.pick(pnjs);
    for (let i = 0; i < 4 && pnj2 === pnj; i++) pnj2 = MESA.pick(pnjs);
    let inim = null;
    try {
      const vivos = G.combate && !G.combate.fim ? (G.combate.inim || []).filter(m => m && m.pv > 0) : [];
      if (vivos.length) inim = String(MESA.pick(vivos).n || '').replace(/\s+([A-Z]|\d+)$/, '') || null;
    } catch (e) { inim = null; }
    const artI = inim ? MESA.artigo(inim) : 'o';
    const exprRaw = MESA.cultura(reg, 'expressoes') || MESA.pick(porReg(d.expr));
    const provRaw = MESA.cultura(reg, 'proverbios') || MESA.pick((d.prov[reg] || []).concat(d.prov._, d.prov._));
    const juraRaw = MESA.cultura(reg, 'juramentos') || MESA.pick(porReg(d.jura));
    let grupoN = 1, mortos = [];
    try { grupoN = H.grupo().length || MESA.vivos().length; } catch (e) { grupoN = MESA.vivos().length; }
    try { mortos = (G.mortos || []).filter(m => m && m.nome); } catch (e) { mortos = []; }
    const comida = MESA.pick(porReg(d.comida).concat(d.comida._ ? [] : []));
    const c = {
      h, a, eu: MESA.curto(h), ele: a ? MESA.curto(a) : '',
      o: MESA.gen(h, 'o'), oE: a ? MESA.gen(a, 'o') : 'o',
      ela: MESA.gen(h, 'ele'), elaE: a ? MESA.gen(a, 'ele') : 'ele',
      dele: MESA.gen(h, 'dele'), deleE: a ? MESA.gen(a, 'dele') : 'dele',
      cls: MESA.classeNome(h), clsE: a ? MESA.classeNome(a) : '',
      heroi: h.genero === 'f' ? 'heroína' : 'herói',
      tr: h.tracos || {}, trE: (a && a.tracos) || {},
      local: L.n || 'beira de estrada', reg, regN: R.n || 'Vaelmor',
      casa: L.estalagem || null,
      daCasa: L.estalagem ? MESA.contr('de', L.estalagem) : `de ${L.n || 'beira de estrada'}`,
      naCasa: L.estalagem ? MESA.contr('em', L.estalagem) : `em ${L.n || 'lugar nenhum'}`,
      combate: !!(G && G.combate && !G.combate.fim),
      inim, artInim: artI, oInim: inim ? `${artI} ${inim}` : null,
      n: grupoN, nExt: ['nenhum', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis'][grupoN] || String(grupoN),
      morto: mortos.length ? String(MESA.pick(mortos).nome).split(/\s+/)[0] : null,
      nivel: h.nivel || 1, dia: Math.floor((G && G.dia) || 1),
      arma: h.eq && h.eq.arma && typeof SRD !== 'undefined' && SRD.itens[h.eq.arma] ? SRD.itens[h.eq.arma].n : null,
      comida, deComida: MESA.contr('de', comida),
      bebida: MESA.pick(porReg(d.bebida)),
      pnj, pnj2, valor: MESA.pick(d.valores), cancao: MESA.pick(d.cancoes),
      expr: MESA.pontuar(exprRaw, '!'), prov: MESA.pontuar(provRaw, '.'), provInv: MESA.pick(d.prov._), jura: MESA.pontuar(juraRaw, '.'),
      apelido: a ? MESA.apelido(a) : '', apelidoEu: MESA.apelido(h)
    };
    c.aoBebida = MESA.contr('a', c.bebida);
    c.golpe = c.oInim || 'o próximo inimigo';
    let disp = null;
    c.disputa = () => {
      if (disp) return disp;
      const b = x => { try { return SRD.pericias.atletismo ? H.periciaBonus(x, 'atletismo') : H.mod(x, 'for'); } catch (e) { return 0; } };
      const va = MESA.r(20) + b(h), vb = a ? MESA.r(20) + b(a) : MESA.r(20);
      const ganhaEu = va >= vb;
      disp = { a: va, b: vb, empate: va === vb, venc: ganhaEu ? c.eu : c.ele, perd: ganhaEu ? c.ele : c.eu, x: Math.max(va, vb), y: Math.min(va, vb), dif: Math.abs(va - vb) };
      return disp;
    };
    return c;
  },

  /* ---------- Painel: montagem ---------- */
  montar() {
    if (MESA._raiz || !MESA.temDOM()) return;
    MESA._css();
    const raiz = document.createElement('div');
    raiz.id = 'mesa_raiz';
    raiz.className = 'mesa-raiz';
    raiz.hidden = true;
    raiz.innerHTML = `<button type="button" class="mesa-botao" data-a="mesa_abrir" aria-expanded="false" aria-controls="mesa_painel" title="A mesa: conversa entre os jogadores (tecla T)">
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M3.2 4.5h10.6c.9 0 1.7.8 1.7 1.7v5.6c0 .9-.8 1.7-1.7 1.7H8.2l-3.4 2.9v-2.9H3.2c-.9 0-1.7-.8-1.7-1.7V6.2c0-.9.8-1.7 1.7-1.7z"/><path d="M18 8.2h2.8c.9 0 1.7.8 1.7 1.7v5.6c0 .9-.8 1.7-1.7 1.7h-1.6v2.9l-3.4-2.9h-4.6c-.9 0-1.7-.8-1.7-1.7v-.4"/></svg>
        <span class="mesa-rot">Mesa</span><span class="mesa-cont" hidden></span></button>
      <section class="mesa-painel" id="mesa_painel" role="dialog" aria-modal="false" aria-labelledby="mesa_tit">
        <div class="mesa-alca" aria-hidden="true"></div>
        <header class="mesa-cab"><div><h2 id="mesa_tit">A mesa</h2><span class="mesa-agora"></span></div>
          <button type="button" class="icone" data-a="mesa_fechar" aria-label="Fechar a mesa" title="Fechar (Esc)">×</button></header>
        <div class="mesa-lista" role="log" aria-live="polite" aria-relevant="additions" tabindex="0" aria-label="Conversa da mesa"></div>
        <div class="mesa-bandeja" hidden></div>
        <div class="mesa-comp">
          <div class="mesa-linha"></div>
          <div class="mesa-escrever"><textarea id="mesa_txt" rows="2" maxlength="${MESA.LIM}" aria-label="Mensagem para a mesa" autocomplete="off" spellcheck="true"></textarea>
            <button type="button" class="mesa-enviar" data-a="mesa_enviar">Enviar</button></div>
          <p class="mesa-aviso" role="status" aria-live="polite"></p>
          <div class="mesa-ferr">
            <button type="button" data-a="mesa_bandeja" data-v="zoeira" aria-pressed="false">Zoeira</button>
            <button type="button" data-a="mesa_bandeja" data-v="dados" aria-pressed="false">Dados</button>
            <button type="button" data-a="mesa_bandeja" data-v="insp" aria-pressed="false">Inspiração</button>
            <button type="button" data-a="mesa_bandeja" data-v="ajuda" aria-pressed="false" aria-label="Comandos e teclas" title="Comandos e teclas">?</button>
            <span class="mesa-conta" aria-hidden="true"></span>
          </div>
        </div>
      </section>`;
    document.body.appendChild(raiz);
    MESA._raiz = raiz;
    raiz.addEventListener('change', ev => { ev.stopPropagation(); MESA.seguro(MESA._aoTrocar)(ev.target); });
    raiz.addEventListener('input', ev => { if (ev.target && ev.target.id === 'mesa_txt') { MESA.contador(); MESA.autoAltura(); } });
    raiz.addEventListener('keydown', ev => MESA.seguro(MESA._teclaPainel)(ev));
    raiz.addEventListener('focusout', ev => {
      const t = ev.target;
      if (t && t.id === 'mesa_txt') MESA._focoSaiu = { t: Date.now(), rel: ev.relatedTarget || null, ini: t.selectionStart, fim: t.selectionEnd };
    });
    try {
      if (window.visualViewport) window.visualViewport.addEventListener('resize', MESA.seguro(MESA._teclado));
    } catch (e) { /* nada */ }
  },
  _el(sel) { return MESA._raiz ? MESA._raiz.querySelector(sel) : null; },
  _visivel() {
    try { return !!(G && Array.isArray(G.herois) && G.herois.length && typeof UI !== 'undefined' && UI.tela !== 'titulo' && UI.tela !== 'grupo_inicial'); } catch (e) { return false; }
  },
  _assinatura() {
    try { return JSON.stringify([G.herois.map(h => [h.id, h.nome, h.jogador || '', !!h.inspMesa, !!h.morto, h.local]), G.mesaInsp || {}, G.mesaQuem || '']); } catch (e) { return ''; }
  },
  _trocouG() {
    const antigo = MESA._g;
    MESA._g = G;
    MESA._novas = 0; MESA._abertos.clear(); MESA._rolando.clear(); MESA._reagindo = null; MESA._para = ''; MESA._alvo = ''; MESA._sig = ''; MESA._sujo = true;
    MESA._inspAntes = null;
    /* novo ciclo (FINAL.novoCiclo cria outro G com os mesmos heróis): a conversa da mesa continua */
    try {
      if (MESA.rede && MESA.rede.espelho && MESA.rede.espelho()) return;
      if (antigo && G && !Array.isArray(G.mesa) && Array.isArray(antigo.mesa) && antigo.mesa.length && (G.ciclo || 0) > (antigo.ciclo || 0)) {
        const ids = new Set((antigo.herois || []).map(h => h && h.id));
        if ((G.herois || []).length && G.herois.every(h => ids.has(h.id))) {
          G.mesa = antigo.mesa.slice(-MESA.MAX);
          G.mesaInsp = {};
          if (antigo.mesaQuem) G.mesaQuem = antigo.mesaQuem;
          MESA.sistema(`Começa o ciclo ${(G.ciclo || 0) + 1}. O mundo renasceu, mas a mesa é a mesma.`);
          MESA._novas = 0;
        }
      }
    } catch (e) { MESA._erro(e); }
  },
  /* gancho do UI.render: o painel não mora no #app, então só se atualiza aqui */
  aposRender() {
    if (!MESA.temDOM()) return;
    try {
      MESA.montar();
      if (!MESA._raiz) return;
      if (MESA._g !== G) MESA._trocouG();
      MESA._vigiarInsp();
      const vis = MESA._visivel();
      MESA._raiz.hidden = !vis;
      if (!vis) { if (MESA._aberta) MESA.fechar(true); return; }
      MESA._raiz.classList.toggle('alto', !!document.querySelector('#app .cri-rodape, #app .rodape-fixo'));
      const sig = MESA._assinatura();
      if (sig !== MESA._sig) { MESA._sig = sig; MESA.desenhar(); }
      else if (MESA._aberta) MESA.desenharCab();
      MESA.desenharBotao();
      MESA.decorar();
    } catch (e) { MESA._erro(e); }
  },
  /* entra em UI.posRender (referência fixa, para não entrar duas vezes) */
  _posRender() { MESA.aposRender(); if (MESA.temDOM()) MESA._devolverFoco(); },
  /* o UI.render põe o foco no [data-foco] do jogo; se isso tirou o foco de quem estava escrevendo na mesa, devolve */
  _devolverFoco() {
    const r = MESA._focoSaiu;
    MESA._focoSaiu = null;
    if (!r || !MESA._aberta || Date.now() - r.t > 2000) return;
    const a = document.activeElement;
    if (!a || a !== r.rel || !a.hasAttribute || !a.hasAttribute('data-foco')) return;
    const t = MESA._el('#mesa_txt');
    if (!t || t.disabled) return;
    try {
      t.focus({ preventScroll: true });
      if (typeof r.ini === 'number') t.setSelectionRange(r.ini, r.fim);
    } catch (e) { /* nada */ }
  },
  _envolverRender() {
    if (typeof UI === 'undefined' || !UI) return;
    if (Array.isArray(UI.posRender)) {
      if (!UI.posRender.includes(MESA._posRender)) UI.posRender.push(MESA._posRender);
      return;
    }
    if (typeof UI.render !== 'function' || UI.render._mesa) return;
    const original = UI.render;
    const envolto = function () {
      let foco = null;
      try {
        const el = MESA.temDOM() ? document.activeElement : null;
        if (el && MESA._raiz && MESA._raiz.contains(el)) foco = { el, ini: el.selectionStart, fim: el.selectionEnd };
      } catch (e) { foco = null; }
      const r = original.apply(this, arguments);
      MESA.aposRender();
      if (foco) {
        try {
          if (document.activeElement !== foco.el && document.body.contains(foco.el)) {
            foco.el.focus({ preventScroll: true });
            if (typeof foco.ini === 'number' && foco.el.setSelectionRange) foco.el.setSelectionRange(foco.ini, foco.fim);
          }
        } catch (e) { /* nada */ }
      }
      return r;
    };
    envolto._mesa = true;
    UI.render = envolto;
  },
  _envolverDescanso() {
    if (typeof descansoLongo !== 'function' || descansoLongo._mesa) return;
    const original = descansoLongo;
    const envolto = function () {
      let ids = [];
      try { ids = H.grupo().map(h => h.id); } catch (e) { ids = []; }
      const r = original.apply(this, arguments);
      try { MESA.descansou(ids); } catch (e) { MESA._erro(e); }
      return r;
    };
    envolto._mesa = true;
    descansoLongo = envolto; // eslint-disable-line no-global-assign
  },
  _ouvirTeclado() {
    if (typeof document === 'undefined' || !document || typeof document.addEventListener !== 'function') return;
    document.addEventListener('keydown', ev => MESA.seguro(MESA._teclaGlobal)(ev));
  },
  _editavel(el) { return !!(el && el.nodeType === 1 && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))); },
  _interativo(el) {
    return !!(el && el.nodeType === 1 && el !== document.body && el !== document.documentElement && el.closest
      && el.closest('button, a[href], input, select, textarea, summary, canvas, [role="button"], [tabindex]:not([tabindex="-1"])'));
  },
  _teclaGlobal(ev) {
    if (!MESA.temDOM() || ev.defaultPrevented || ev.ctrlKey || ev.metaKey || ev.altKey || ev.isComposing || ev.repeat) return;
    if (!MESA._visivel()) return;
    const el = ev.target;
    if (MESA._editavel(el)) return;
    if (ev.key === 't' || ev.key === 'T') { ev.preventDefault(); MESA.abrir(true); }
    else if (ev.key === 'Enter' && !MESA._interativo(el)) { ev.preventDefault(); MESA.abrir(true); }
  },
  _teclaPainel(ev) {
    if (ev.key === 'Escape') {
      ev.preventDefault(); ev.stopPropagation();
      if (MESA._reagindo) { MESA._reagindo = null; MESA.desenharLista(false); }
      else if (MESA._bandeja) MESA.bandeja(null);
      else MESA.fechar();
      return;
    }
    if (ev.target && ev.target.id === 'mesa_txt' && ev.key === 'Enter' && !ev.shiftKey && !ev.isComposing && !ev.altKey) {
      ev.preventDefault();
      MESA.enviar();
    }
  },
  _aoTrocar(el) {
    if (!el || !el.id) return;
    if (el.id === 'mesa_quem') {
      if (MESA.rede && MESA.rede.espelho && MESA.rede.espelho()) { MESA.rede.escolherQuem(el.value); MESA.desenharComp(); return; }
      if (MESA.heroi(el.value)) G.mesaQuem = el.value;
      if (MESA._para === el.value) MESA._para = '';
      if (MESA._alvo === el.value) MESA._alvo = '';
      MESA._sig = MESA._assinatura();
      MESA.desenharComp(); MESA.desenharBandeja(); MESA.desenharLista(false);
      MESA._agendarSalvar();
    } else if (el.id === 'mesa_para') { MESA._para = el.value; MESA.desenharComp(); }
    else if (el.id === 'mesa_alvo') { MESA._alvo = el.value; }
  },
  _teclado() {
    const p = MESA._el('.mesa-painel');
    const vv = window.visualViewport;
    if (!p || !vv) return;
    const off = Math.max(0, Math.round(window.innerHeight - vv.height - vv.offsetTop));
    p.style.setProperty('--mesa-teclado', off + 'px');
  },
  toque() { try { return !!(window.matchMedia && window.matchMedia('(hover: none) and (pointer: coarse)').matches); } catch (e) { return false; } },

  /* ---------- Painel: abrir e fechar ---------- */
  abrir(foco) {
    if (!MESA.temDOM()) return;
    MESA.montar();
    if (!MESA._raiz || !MESA._visivel()) return;
    if (MESA._g !== G) MESA._trocouG();
    MESA._raiz.hidden = false;
    const p = MESA._el('.mesa-painel');
    const ja = MESA._aberta;
    MESA._aberta = true;
    MESA._novas = 0;
    p.classList.add('aberta');
    document.body.classList.add('mesa-aberta');
    MESA._el('.mesa-botao').setAttribute('aria-expanded', 'true');
    if (!ja || MESA._sujo) { MESA._sig = MESA._assinatura(); MESA.desenhar(); MESA.desenharLista(true); }
    MESA.desenharBotao();
    if (foco === true || (foco !== false && !MESA.toque())) {
      const t = MESA._el('#mesa_txt');
      if (t && !t.disabled) { try { t.focus({ preventScroll: true }); } catch (e) { t.focus(); } }
    }
  },
  fechar(semFoco) {
    if (!MESA._raiz) { MESA._aberta = false; return; }
    const p = MESA._el('.mesa-painel');
    const dentro = p && p.contains(document.activeElement);
    MESA._aberta = false;
    MESA._abertos.clear();
    MESA._reagindo = null;
    p.classList.remove('aberta');
    document.body.classList.remove('mesa-aberta');
    const b = MESA._el('.mesa-botao');
    b.setAttribute('aria-expanded', 'false');
    MESA._sujo = true;
    if (dentro && !semFoco && !MESA._raiz.hidden) { try { b.focus({ preventScroll: true }); } catch (e) { /* nada */ } }
    MESA.desenharBotao();
  },
  alternar() { if (MESA._aberta) MESA.fechar(); else MESA.abrir(); },
  bandeja(qual, forcar) {
    MESA._bandeja = !forcar && MESA._bandeja === qual ? null : qual;
    MESA.desenharBandeja();
    MESA.desenharFerr();
  },
  enviar() {
    /* fala vinda de um espelho: o texto chega pela rede e o campo do anfitrião fica como está */
    if (MESA._remoto) { MESA.interpretar(MESA._remoto.texto, MESA.quemAtual(), MESA._modo, MESA._para); return; }
    const el = MESA._el('#mesa_txt');
    if (!el) return;
    const r = MESA.interpretar(el.value, MESA.quemAtual(), MESA._modo, MESA._para);
    if (r && r.erro) { MESA.aviso(r.erro); return; }
    if (r && r.nada) return;
    el.value = '';
    MESA.contador(); MESA.autoAltura(); MESA.aviso('');
    if (!MESA.toque()) { try { el.focus({ preventScroll: true }); } catch (e) { /* nada */ } }
  },
  /* o texto do campo, se não for comando, vira legenda ou motivo */
  tirarTexto() {
    if (MESA._remoto) { const s = MESA.limpar(MESA._remoto.texto); return s && !s.startsWith('/') ? s : ''; }
    const el = MESA._el('#mesa_txt');
    if (!el) return '';
    const s = MESA.limpar(el.value);
    if (!s || s.startsWith('/')) return '';
    el.value = '';
    MESA.contador(); MESA.autoAltura();
    return s;
  },
  aviso(t) {
    const el = MESA._el('.mesa-aviso');
    if (!el) { if (t) MESA.avisar(t, 'mau'); return; }
    el.textContent = t || '';
    el.classList.toggle('vis', !!t);
    try { clearTimeout(MESA._tAviso); } catch (e) { /* nada */ }
    if (t) MESA._tAviso = setTimeout(() => { el.textContent = ''; el.classList.remove('vis'); }, 5000);
  },
  avisar(t, k) { try { if (typeof UI !== 'undefined' && UI.toast) UI.toast(t, k); } catch (e) { /* nada */ } },
  contador() {
    const el = MESA._el('#mesa_txt'), c = MESA._el('.mesa-conta');
    if (!el || !c) return;
    const n = el.value.length;
    c.textContent = n > 350 ? `${n}/${MESA.LIM}` : '';
    c.classList.toggle('perto', n > 470);
  },
  autoAltura() {
    const el = MESA._el('#mesa_txt');
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight + 2, 168) + 'px';
  },

  /* ---------- Painel: desenho ---------- */
  desenhar() {
    if (!MESA._raiz) return;
    MESA.desenharCab(); MESA.desenharComp(); MESA.desenharFerr(); MESA.desenharBandeja(); MESA.desenharBotao();
    if (MESA._aberta) MESA.desenharLista(false); else MESA._sujo = true;
  },
  desenharBotao() {
    const b = MESA._el('.mesa-cont');
    if (!b) return;
    b.hidden = !MESA._novas;
    b.textContent = MESA._novas > 99 ? '99+' : String(MESA._novas || '');
    const bt = MESA._el('.mesa-botao');
    if (bt) bt.setAttribute('aria-label', MESA._novas ? `Abrir a mesa: ${MESA._novas} mensage${MESA._novas > 1 ? 'ns novas' : 'm nova'}` : 'Abrir a mesa');
  },
  desenharCab() {
    const el = MESA._el('.mesa-agora');
    if (el) el.textContent = G ? MESA.rotuloOnde(MESA.onde()) : '';
  },
  desenharLista(fim) {
    const el = MESA._el('.mesa-lista');
    if (!el || !G) return;
    const perto = el.scrollHeight - el.scrollTop - el.clientHeight < 80;
    const antes = el.scrollTop;
    el.innerHTML = MESA.htmlLista();
    el.scrollTop = fim || perto ? el.scrollHeight : antes;
    MESA._sujo = false;
  },
  desenharComp() {
    const linha = MESA._el('.mesa-linha'), t = MESA._el('#mesa_txt'), env = MESA._el('.mesa-enviar');
    if (!linha || !t || !G) return;
    const q = MESA.quemAtual();
    const h = MESA.heroi(q);
    linha.innerHTML = MESA.htmlLinha(q);
    const jog = h ? '' : MESA._jogAtual();
    t.disabled = !h && !jog; if (env) env.disabled = !h && !jog;
    if (!h) { t.placeholder = jog ? `Fale como ${jog}, fora do jogo` : 'Ninguém vivo à mesa.'; return; }
    const p = MESA.heroi(MESA._para);
    t.placeholder = {
      ic: `O que ${MESA.curto(h)} diz? (/r 1d20 rola)`,
      ooc: `Fale como ${MESA.jogadorDe(h) === MESA.curto(h) ? 'jogador' : String(h.jogador || '').trim() || 'jogador'}, fora do jogo`,
      acao: `O que ${MESA.curto(h)} faz? Ex.: cospe no chão`,
      cochicho: p ? `Cochicho de ${MESA.curto(h)} para ${MESA.curto(p)}` : 'Escolha para quem cochichar'
    }[MESA._modo] || '';
  },
  desenharFerr() {
    if (!MESA._raiz) return;
    MESA._raiz.querySelectorAll('.mesa-ferr [data-a="mesa_bandeja"]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === MESA._bandeja)));
  },
  desenharBandeja() {
    const el = MESA._el('.mesa-bandeja');
    if (!el || !G) return;
    const html = MESA._bandeja ? MESA.htmlBandeja() : '';
    el.hidden = !html;
    el.innerHTML = html;
  },
  /* ícone de inspiração ao lado do nome na lateral e no combate (o #app é redesenhado, então reaplica a cada render) */
  decorar() {
    if (!MESA.temDOM() || !G || !Array.isArray(G.herois)) return;
    const app = document.getElementById('app');
    if (!app || typeof app.querySelectorAll !== 'function') return;
    app.querySelectorAll('.mesa-insp-deco').forEach(e => e.remove());
    const com = G.herois.filter(h => h && h.inspMesa && !h.morto);
    if (!com.length) return;
    const ico = () => {
      const i = document.createElement('i');
      i.className = 'mesa-insp-ico mesa-insp-deco';
      i.textContent = '✦';
      i.title = 'Inspiração da mesa: vantagem no próximo teste';
      return i;
    };
    /* a faixa dos heróis (.hmini) já mostra "inspirado"; aqui só os cartões e a vez do combate */
    for (const h of com) app.querySelectorAll('.cbc.heroi > b, .cb-vez > b').forEach(b => { if (b.textContent === h.nome) b.appendChild(ico()); });
  },
  /* o motor gasta h.inspMesa sozinho no teste; a mesa só registra que foi gasta */
  _vigiarInsp() {
    if (!G || !Array.isArray(G.herois)) { MESA._inspAntes = null; return; }
    if (MESA.rede && MESA.rede.espelho && MESA.rede.espelho()) { MESA._inspAntes = null; return; }   // no espelho, quem registra é o anfitrião
    const agora = new Set(G.herois.filter(h => h && h.inspMesa && !h.morto).map(h => h.id));
    const antes = MESA._inspAntes;
    MESA._inspAntes = agora;
    if (!antes) return;
    for (const id of antes) {
      if (agora.has(id)) continue;
      const h = MESA.heroi(id);
      if (h && !h.morto) MESA.sistema(`${h.nome} gastou a inspiração da mesa num teste.`, h.id);
    }
  },

  /* ---------- HTML ---------- */
  htmlLinha(q) {
    const e = MESA.esc;
    const vivos = MESA.vivos();
    if (!vivos.length) return '<p class="mesa-dica">Ninguém vivo à mesa. Os mortos não conversam. Ainda.</p>';
    const op = (h, sel) => `<option value="${e(h.id)}"${h.id === sel ? ' selected' : ''}>${e(MESA.rotuloHeroi(h))}</option>`;
    /* no espelho da mesa online, só os heróis do próprio jogador falam por ele */
    const falam = MESA.rede && MESA.rede.espelho && MESA.rede.espelho() && MESA.rede.meus ? vivos.filter(h => MESA.rede.meus(h.id)) : vivos;
    if (!falam.length) return `<p class="mesa-dica">Você ainda não tem herói: fala como ${e(MESA._jogAtual() || 'jogador')}, fora do jogo.</p>`;
    let html = `<label class="mesa-lbl"><span>Quem fala</span><select id="mesa_quem">${falam.map(h => op(h, q)).join('')}</select></label>
      <div class="mesa-modos" role="group" aria-label="Tipo de mensagem">${MESA.MODOS.map(([id, n, d]) => `<button type="button" data-a="mesa_modo" data-v="${id}" aria-pressed="${MESA._modo === id}" title="${e(d)}">${n}</button>`).join('')}</div>`;
    if (MESA._modo === 'cochicho') {
      const outros = vivos.filter(h => h.id !== q);
      if (!MESA.heroi(MESA._para) && outros.length === 1) MESA._para = outros[0].id;
      html += outros.length
        ? `<label class="mesa-lbl"><span>Para</span><select id="mesa_para"><option value="">Para quem?</option>${outros.map(h => op(h, MESA._para)).join('')}</select></label>`
        : '<p class="mesa-dica">Cochichar precisa de outro herói na crônica.</p>';
    }
    return html;
  },
  nomeHtml(h, longo) {
    if (!h) return '<b class="mesa-quem">Alguém</b>';
    return `<b class="mesa-quem" style="color:${MESA.cor(h)}">${MESA.esc(longo ? h.nome : MESA.curto(h))}${h.inspMesa && !h.morto ? '<i class="mesa-insp-ico" title="Inspiração da mesa">✦</i>' : ''}</b>`;
  },
  aspas(s) { return /^["“«—–-]/.test(s) ? s : `“${s}”`; },
  htmlLista() {
    const lista = MESA.msgs();
    if (!lista.length) return '<p class="mesa-vazia">A mesa está em silêncio. Digam alguma coisa: uma fala do herói, uma provocação, uma piada ruim. Ou rolem um dado só para ouvir o barulho.</p>';
    let html = '', dia = null, onde = '';
    for (const m of lista) {
      const d = Math.max(1, Math.floor(+m.d) || 1);
      if (d !== dia) { html += `<div class="mesa-dia" role="separator"><span>Dia ${d}</span></div>`; dia = d; onde = ''; }
      const rot = MESA.rotuloOnde(m.onde);
      if (rot && rot !== onde) { html += `<div class="mesa-onde k-${MESA.esc(String((m.onde && m.onde.k) || 'local').replace(/[^a-z]/g, ''))}">${MESA.esc(rot)}</div>`; onde = rot; }
      try { html += MESA.htmlMsg(m); } catch (e) { MESA._erro(e); }
    }
    return html;
  },
  htmlMsg(m) {
    const e = MESA.esc;
    const h = MESA.heroi(m.quem);
    const id = e(m.id);
    const modo = String(m.modo || 'ic').replace(/[^a-z]/g, '');
    const reag = MESA.podeReagir(m);
    const z = modo === 'zoeira' && MESA.ZOEIRA[m.z] ? `<span class="mesa-tag">${e(MESA.ZOEIRA[m.z].tag)}</span>` : '';
    const meta = modo === 'sis' ? '' : `<span class="mesa-meta">${z}<time title="${e(MESA.dataHora(m.t))}">${e(MESA.hora(m.t))}</time>${reag ? `<button type="button" class="mesa-mais" data-a="mesa_reagir" data-v="${id}" aria-expanded="${MESA._reagindo === m.id}" aria-label="Reagir a esta mensagem">reagir</button>` : ''}</span>`;
    const txt = e(m.txt || '');
    let corpo = '';
    switch (modo) {
      case 'ic': {
        const jog = m.jog || (h && h.jogador);
        corpo = `<div class="mesa-nome">${MESA.nomeHtml(h, true)}${jog ? `<small class="mesa-jog">${e(jog)}</small>` : ''}</div><p class="mesa-txt mesa-fala">${MESA.aspas(txt)}</p>`;
        break;
      }
      case 'ooc':
        corpo = `<p class="mesa-txt"><b class="mesa-quem">${e(m.jog || MESA.jogadorDe(h))}</b> <span class="mesa-tag">fora do jogo</span> ${txt}</p>`;
        break;
      case 'acao': {
        let t = String(m.txt || '');
        const n = MESA.curto(h);
        if (h && MESA.norm(t).startsWith(MESA.norm(n) + ' ')) t = t.slice(n.length + 1);
        corpo = `<p class="mesa-txt">${MESA.nomeHtml(h, false)} ${e(t)}</p>`;
        break;
      }
      case 'cochicho': {
        const p = MESA.heroi(m.para);
        const pn = p ? MESA.nomeHtml(p, false) : '<b class="mesa-quem">alguém</b>';
        if (MESA._abertos.has(m.id)) {
          corpo = `<p class="mesa-txt">${MESA.nomeHtml(h, false)} cochicha, só para ${pn}:</p><p class="mesa-txt mesa-segredo">${MESA.aspas(txt)}</p>
            <button type="button" class="mesa-ler" data-a="mesa_cobrir" data-v="${id}">Cobrir de novo</button>`;
        } else {
          corpo = `<p class="mesa-txt">${MESA.nomeHtml(h, false)} cochichou algo para ${pn}.${m.lido && p ? ` <small class="mesa-dica">${e(MESA.curto(p))} já leu.</small>` : ''}</p>
            <div class="mesa-veu" aria-hidden="true"></div>
            <button type="button" class="mesa-ler" data-a="mesa_ler" data-v="${id}" title="Os outros desviam o olhar">Ler (só ${e(p ? MESA.curto(p) : 'o destinatário')} olha)</button>`;
        }
        break;
      }
      case 'rolar':
        corpo = MESA.htmlRolagem(m, h);
        break;
      case 'zoeira': {
        const n = h ? MESA.curto(h) : '';
        const s = String(m.txt || '');
        corpo = `<p class="mesa-txt">${n && s.startsWith(n) ? MESA.nomeHtml(h, false) + e(s.slice(n.length)) : txt}</p>`;
        break;
      }
      case 'insp': {
        const p = MESA.heroi(m.para);
        corpo = `<p class="mesa-txt"><i class="mesa-insp-ico" aria-hidden="true">✦</i> ${MESA.nomeHtml(h, false)} dá inspiração da mesa a ${p ? MESA.nomeHtml(p, false) : '<b class="mesa-quem">alguém</b>'}${txt ? ` <span class="mesa-motivo">${MESA.aspas(txt)}</span>` : '.'}</p>`;
        break;
      }
      default:
        corpo = `<p class="mesa-txt">${txt}</p>`;
    }
    return `<article class="mesa-msg m-${modo}" data-id="${id}">${meta}${corpo}${MESA.htmlReacoes(m)}</article>`;
  },
  htmlRolagem(m, h) {
    const e = MESA.esc;
    const D = m.dados && typeof m.dados === 'object' ? m.dados : {};
    const leg = m.txt ? ` <span class="mesa-leg">${e(m.txt)}</span>` : '';
    const cab = `<p class="mesa-txt">${MESA.nomeHtml(h, false)} rola <span class="mesa-expr">${e(D.expr || '')}</span>${leg}</p>`;
    if (MESA._rolando.has(m.id)) return cab + '<p class="mesa-rolagem"><span class="mesa-rolando">os dados ainda rolam…</span></p>';
    const nat = MESA.natural(D);
    const gs = Array.isArray(D.grupos) ? D.grupos : [];
    const dados = gs.map((g, gi) => {
      const fora = Array.isArray(g.fora) ? g.fora : [];
      const vs = (Array.isArray(g.v) ? g.v : []).map((v, j) => {
        const f = fora.includes(j);
        const k = nat && !f ? ' ' + nat : '';
        return `<span class="mesa-d${f ? ' fora' : ''}${k}" title="d${e(g.f)}${f ? ', descartado' : ''}">${e(v)}</span>`;
      }).join('');
      const sinal = +g.s < 0 ? '−' : gi > 0 ? '+' : '';
      return `${sinal ? `<span class="mesa-op">${sinal}</span>` : ''}<span class="mesa-dados">${vs}</span>`;
    }).join('');
    const mod = +D.mod ? `<span class="mesa-op">${+D.mod > 0 ? '+' : '−'}${e(Math.abs(+D.mod))}</span>` : '';
    return cab + `<p class="mesa-rolagem">${dados}${mod}<span class="mesa-op">=</span><b class="mesa-total${nat ? ' ' + nat : ''}">${e(D.total)}</b>${nat === 'crit' ? ' <span class="mesa-tag crit">20 natural</span>' : nat === 'falha' ? ' <span class="mesa-tag falha">1 natural</span>' : ''}</p>`;
  },
  htmlReacoes(m) {
    const e = MESA.esc;
    const r = m.reacoes && typeof m.reacoes === 'object' ? m.reacoes : {};
    const eu = MESA.quemAtual();
    const chips = MESA.REACOES.filter(x => Array.isArray(r[x.id]) && r[x.id].length).map(x => {
      const ids = r[x.id];
      const meu = ids.includes(eu);
      const nomes = ids.map(i => MESA.curto(MESA.heroi(i))).join(', ');
      return `<button type="button" class="mesa-chip${meu ? ' meu' : ''}" data-a="mesa_reacao" data-v="${e(m.id)}:${x.id}" title="${e(x.n)}: ${e(nomes)}" aria-pressed="${meu}">${x.rot} <b>${ids.length}</b></button>`;
    }).join('');
    let barra = '';
    if (MESA._reagindo === m.id && MESA.podeReagir(m)) {
      const autor = MESA.heroi(m.quem);
      const podeInsp = autor && !MESA.podeDar(eu, autor.id) && ['ic', 'acao', 'zoeira', 'ooc', 'rolar'].includes(m.modo);
      barra = `<div class="mesa-barra" role="group" aria-label="Reagir">${MESA.REACOES.map(x => `<button type="button" data-a="mesa_reacao" data-v="${e(m.id)}:${x.id}">${x.n}</button>`).join('')}${podeInsp ? `<button type="button" class="mesa-bt-insp" data-a="mesa_insp_msg" data-v="${e(m.id)}" title="${e(MESA.curto(MESA.heroi(eu)))} dá a sua inspiração por esta">✦ Inspirar ${e(MESA.curto(autor))}</button>` : ''}</div>`;
    }
    return chips || barra ? `${chips ? `<div class="mesa-reacoes">${chips}</div>` : ''}${barra}` : '';
  },
  htmlBandeja() {
    const e = MESA.esc;
    const q = MESA.heroi(MESA.quemAtual());
    if (!q) return '';
    const outros = MESA.vivos().filter(h => h.id !== q.id);
    const fechar = '<button type="button" class="icone mesa-band-x" data-a="mesa_bandeja" data-v="" aria-label="Fechar">×</button>';
    if (MESA._bandeja === 'zoeira') {
      if (MESA._alvo && !outros.some(h => h.id === MESA._alvo)) MESA._alvo = '';
      return `<div class="mesa-band-cab"><b>Zoeira de ${e(MESA.curto(q))}</b>
          ${outros.length ? `<label class="mesa-lbl"><span>com</span><select id="mesa_alvo"><option value="">alguém ao acaso</option>${outros.map(h => `<option value="${e(h.id)}"${h.id === MESA._alvo ? ' selected' : ''}>${e(h.nome)}</option>`).join('')}</select></label>` : ''}${fechar}</div>
        <div class="mesa-grade">${Object.entries(MESA.ZOEIRA).map(([id, z]) => `<button type="button" data-a="mesa_zoeira" data-v="${id}"${z.alvo && !outros.length ? ' disabled title="Precisa de outro herói na crônica"' : ` title="${e(z.d)}"`}>${e(z.n)}</button>`).join('')}</div>
        <p class="mesa-dica">Para reagir a uma fala, use o "reagir" ao lado dela.</p>`;
    }
    if (MESA._bandeja === 'dados') {
      const rap = [['1d20', 'd20'], ['vantagem', 'vantagem'], ['desvantagem', 'desvantagem'], ['1d4', 'd4'], ['1d6', 'd6'], ['1d8', 'd8'], ['1d10', 'd10'], ['1d12', 'd12'], ['1d100', 'd100'], ['2d6', '2d6'], ['4d6k3', '4d6, os 3 maiores']];
      return `<div class="mesa-band-cab"><b>Dados de ${e(MESA.curto(q))}</b>${fechar}</div>
        <div class="mesa-grade mesa-grade-dados">${rap.map(([x, n]) => `<button type="button" data-a="mesa_dado" data-v="${x}">${n}</button>`).join('')}</div>
        <p class="mesa-dica">O texto do campo, se houver, vira a legenda. Para somar, escreva no campo: /r 1d20+5 ou /r 2d6+1d4+2.</p>`;
    }
    if (MESA._bandeja === 'insp') {
      const deu = G.mesaInsp && G.mesaInsp[q.id];
      const com = MESA.vivos().filter(h => h.inspMesa);
      return `<div class="mesa-band-cab"><b>Inspiração da mesa</b>${fechar}</div>
        <p class="mesa-dica">Uma cena boa ou uma fala que fez a mesa calar merece inspiração. Cada herói dá uma por descanso longo, sempre para outro herói. Quem recebe tem vantagem no próximo teste.</p>
        ${deu ? `<p class="mesa-aviso-leve">${e(MESA.podeDar(q.id, (outros[0] || q).id) || '')}</p>` : ''}
        ${outros.length ? `<div class="mesa-grade">${outros.map(h => { const m = MESA.podeDar(q.id, h.id); return `<button type="button" data-a="mesa_insp" data-v="${e(h.id)}"${m ? ` disabled title="${e(m)}"` : ` title="${e(MESA.curto(q))} inspira ${e(h.nome)}"`}>✦ ${e(MESA.curto(h))}${h.inspMesa ? ' <small>(já tem)</small>' : ''}</button>`; }).join('')}</div>` : '<p class="mesa-dica">Precisa de outro herói na crônica.</p>'}
        <p class="mesa-dica">${com.length ? `Com inspiração agora: ${com.map(h => e(MESA.curto(h)) + ' ✦').join(', ')}.` : 'Ninguém está com inspiração agora.'} O texto do campo, se houver, vira o motivo.</p>`;
    }
    if (MESA._bandeja === 'ajuda') {
      const o = outros[0] ? e(MESA.curto(outros[0])) : 'Vasco';
      return `<div class="mesa-band-cab"><b>Comandos</b>${fechar}</div>
        <dl class="mesa-ajuda">
          <dt>texto</dt><dd>vai no tipo escolhido: Fala, Jogador, Ação ou Cochicho.</dd>
          <dt>/me cospe no chão</dt><dd>ação em terceira pessoa (também /eu).</dd>
          <dt>/r 1d20+3 furtividade</dt><dd>rolagem: 2d6+1, 4d6k3 (os 3 maiores), 2d20kl1 (o menor), vantagem, desvantagem.</dd>
          <dt>/ooc texto · ((texto))</dt><dd>fora do personagem.</dd>
          <dt>/c ${o} texto</dt><dd>cochicho, coberto até ${o} ler.</dd>
          <dt>/insp ${o} motivo</dt><dd>inspiração da mesa para ${o}.</dd>
          <dt>/z piada · /z provocar ${o}</dt><dd>zoeira pronta.</dd>
          <dt>teclas</dt><dd>T ou Enter abre a mesa · Enter envia · Shift+Enter quebra a linha · Esc fecha.</dd>
        </dl>`;
    }
    return '';
  },

  /* ---------- Ações (delegação de clique do ui.js) ---------- */
  acoes() {
    const A = {
      mesa_abrir() { MESA.alternar(); },
      mesa_fechar() { MESA.fechar(); },
      mesa_enviar() { MESA.enviar(); },
      mesa_modo(v) {
        if (!MESA.MODOS.some(x => x[0] === v)) return;
        MESA._modo = v;
        MESA.desenharComp();
        const t = MESA._el('#mesa_txt');
        if (t && !MESA.toque()) t.focus({ preventScroll: true });
      },
      mesa_bandeja(v) { MESA.bandeja(v || null); },
      mesa_zoeira(v) {
        const r = MESA.zoeira(v, MESA.quemAtual(), MESA._alvo || null);
        if (r && r.erro) MESA.aviso(r.erro);
      },
      mesa_dado(v) {
        const leg = MESA.tirarTexto();
        const r = MESA.rolar(v + (leg ? ' ' + leg : ''), MESA.quemAtual());
        if (r && r.erro) MESA.aviso(r.erro);
      },
      mesa_insp(v) {
        const e = MESA.darInspiracao(MESA.quemAtual(), v, MESA.tirarTexto());
        if (e) MESA.aviso(e);
      },
      mesa_insp_msg(v) {
        const m = MESA.acharMsg(v);
        if (!m) return;
        const autor = MESA.heroi(m.quem);
        let ex = String(m.txt || '').replace(/\s+/g, ' ').trim();
        if (ex.length > 110) ex = ex.slice(0, 107).trimEnd() + '…';
        const motivo = m.modo === 'rolar' ? `pela rolagem de ${(m.dados && m.dados.expr) || 'dados'}${m.dados ? ' (' + m.dados.total + ')' : ''}`
          : m.modo === 'acao' ? `por: ${MESA.curto(autor)} ${ex}` : m.modo === 'zoeira' ? `pela zoeira: ${ex}` : m.modo === 'ooc' ? `pelo comentário: ${ex}` : `pela fala: “${ex}”`;
        MESA._reagindo = null;
        const e = MESA.darInspiracao(MESA.quemAtual(), m.quem, motivo);
        if (e) { MESA.aviso(e); MESA.desenharLista(false); }
      },
      mesa_reagir(v) { MESA._reagindo = MESA._reagindo === v ? null : v; MESA.desenharLista(false); },
      mesa_reacao(v) {
        const [id, tipo] = String(v || '').split(':');
        const r = MESA.reagir(id, tipo, MESA.quemAtual());
        if (r && r.erro) MESA.aviso(r.erro);
        MESA._reagindo = null;
        MESA.desenharLista(false);
      },
      mesa_ler(v) { MESA.ler(v); },
      mesa_cobrir(v) { MESA.cobrir(v); }
    };
    for (const k of Object.keys(A)) A[k] = MESA.seguro(A[k]);
    return A;
  },

  /* ---------- CSS ---------- */
  _css() {
    if (!MESA.temDOM() || document.getElementById('mesa_css')) return;
    const st = document.createElement('style');
    st.id = 'mesa_css';
    st.textContent = `
.mesa-raiz[hidden], .mesa-cont[hidden], .mesa-bandeja[hidden] { display: none !important; }
.mesa-botao { position: fixed; left: max(12px, env(safe-area-inset-left, 0px)); bottom: calc(12px + env(safe-area-inset-bottom, 0px)); z-index: 24;
  display: inline-flex; align-items: center; gap: 0.45em; min-height: 44px; padding: 0.45em 0.9em 0.45em 0.75em; border-radius: 999px;
  background: var(--elevado, #25201c); border: 1px solid var(--linha, #3b322b); color: var(--osso, #e8ddc9); font-family: var(--f-sc, sans-serif);
  letter-spacing: 0.06em; box-shadow: 0 6px 22px rgba(0,0,0,0.55); }
.mesa-botao:hover:not(:disabled) { background: #2f2823; border-color: var(--osso3, #7f7464); }
.mesa-botao[aria-expanded="true"] { border-color: var(--latao, #c9a25f); color: var(--latao, #c9a25f); }
.mesa-botao svg { width: 21px; height: 21px; flex: none; }
.mesa-cont { min-width: 1.5em; height: 1.5em; padding: 0 0.4em; border-radius: 999px; background: var(--ferida, #c8432f); color: #fff; font-family: var(--f-ui, sans-serif);
  font-size: 0.76rem; font-weight: 700; line-height: 1.5em; text-align: center; letter-spacing: 0; font-variant-numeric: tabular-nums; }
.mesa-raiz.alto .mesa-botao { bottom: calc(74px + env(safe-area-inset-bottom, 0px)); }
.mesa-painel { position: fixed; top: 0; right: 0; bottom: 0; width: min(400px, 100vw); z-index: 26; display: flex; flex-direction: column;
  background: var(--painel, #1b1715); border-left: 1px solid var(--linha, #3b322b); box-shadow: -18px 0 50px rgba(0,0,0,0.55); color: var(--osso, #e8ddc9);
  padding: env(safe-area-inset-top, 0px) env(safe-area-inset-right, 0px) env(safe-area-inset-bottom, 0px) 0;
  transform: translateX(104%); visibility: hidden; transition: transform 0.22s ease-out, visibility 0s linear 0.22s; }
.mesa-painel.aberta { transform: none; visibility: visible; transition: transform 0.22s ease-out, visibility 0s; }
.mesa-alca { display: none; }
.mesa-cab { display: flex; align-items: center; gap: 0.6em; padding: 0.65em 0.85em 0.55em; border-bottom: 1px solid var(--linha, #3b322b); }
.mesa-cab > div { flex: 1; min-width: 0; display: grid; }
.mesa-cab h2 { font-size: 1.6rem; line-height: 1; }
.mesa-agora { font-family: var(--f-sc, sans-serif); font-size: 0.8rem; letter-spacing: 0.05em; color: var(--osso3, #7f7464); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.mesa-lista { flex: 1; min-height: 0; overflow-y: auto; overscroll-behavior: contain; padding: 0.35em 0.6em 0.9em; display: flex; flex-direction: column; gap: 0.1em; scrollbar-width: thin; }
.mesa-lista:focus-visible { outline-offset: -2px; }
.mesa-vazia { margin: auto 1.2em; text-align: center; color: var(--osso3, #7f7464); font-family: var(--f-texto, serif); font-style: italic; }
.mesa-dia { display: flex; align-items: center; gap: 0.6em; margin: 0.9em 0 0.25em; font-family: var(--f-sc, sans-serif); font-size: 0.82rem; letter-spacing: 0.12em; color: var(--latao, #c9a25f); }
.mesa-dia::before, .mesa-dia::after { content: ""; flex: 1; height: 1px; background: var(--linha, #3b322b); }
.mesa-onde { display: flex; align-items: center; gap: 0.45em; margin: 0.55em 0 0.1em; font-family: var(--f-sc, sans-serif); font-size: 0.76rem; letter-spacing: 0.05em; color: var(--osso3, #7f7464); }
.mesa-onde::before { content: ""; width: 7px; height: 7px; flex: none; border-radius: 1px; transform: rotate(45deg); background: var(--osso3, #7f7464); }
.mesa-onde.k-combate { color: var(--mau, #d0644f); } .mesa-onde.k-combate::before { background: var(--ferida, #c8432f); }
.mesa-onde.k-cena { color: #a9a2e0; } .mesa-onde.k-cena::before { background: var(--magia, #8e86d4); }
.mesa-onde.k-masmorra::before { background: #8a7462; }
.mesa-onde.k-viagem::before, .mesa-onde.k-local::before { background: var(--latao, #c9a25f); }
.mesa-msg { position: relative; padding: 0.3em 0.5em 0.32em 0.6em; border-left: 2px solid transparent; border-radius: 2px; }
.mesa-msg::after { content: ""; display: table; clear: both; }
.mesa-msg:hover, .mesa-msg:focus-within { background: rgba(255,255,255,0.028); }
.mesa-meta { float: right; display: inline-flex; align-items: center; gap: 0.35em; margin: 0.1em 0 0 0.6em; font-size: 0.72rem; color: var(--osso3, #7f7464); font-variant-numeric: tabular-nums; }
.mesa-mais { padding: 0.05em 0.45em; font-size: 0.72rem; line-height: 1.4; background: transparent; border: 1px solid var(--linha, #3b322b); border-radius: 999px; color: var(--osso3, #7f7464); opacity: 0; }
.mesa-msg:hover .mesa-mais, .mesa-msg:focus-within .mesa-mais, .mesa-mais[aria-expanded="true"] { opacity: 1; }
.mesa-mais:hover:not(:disabled) { background: var(--elevado, #25201c); color: var(--osso, #e8ddc9); }
@media (hover: none) { .mesa-mais { opacity: 0.8; } }
.mesa-nome { display: flex; align-items: baseline; gap: 0.45em; flex-wrap: wrap; }
.mesa-quem { font-weight: 700; }
.mesa-jog { font-size: 0.76rem; color: var(--osso3, #7f7464); }
.mesa-txt { margin: 0.05em 0 0; white-space: pre-wrap; overflow-wrap: anywhere; }
.mesa-fala { font-family: var(--f-texto, serif); font-size: 1.05rem; line-height: 1.4; color: var(--osso, #e8ddc9); }
.m-ooc { font-size: 0.86rem; color: var(--osso3, #7f7464); }
.m-ooc .mesa-quem { font-weight: 500; color: var(--osso2, #b5a892); }
.mesa-tag { font-family: var(--f-sc, sans-serif); font-size: 0.7rem; letter-spacing: 0.05em; padding: 0 0.4em; border: 1px solid var(--linha, #3b322b); border-radius: 2px; color: var(--osso3, #7f7464); white-space: nowrap; }
.mesa-tag.crit { border-color: var(--latao, #c9a25f); color: var(--latao, #c9a25f); }
.mesa-tag.falha { border-color: var(--sangue-borda, #a8432a); color: var(--mau, #d0644f); }
.m-acao .mesa-txt, .m-zoeira .mesa-txt { font-family: var(--f-texto, serif); font-style: italic; color: var(--osso2, #b5a892); font-size: 1rem; }
.m-acao .mesa-quem, .m-zoeira .mesa-quem { font-style: normal; }
.m-zoeira { border-left-color: rgba(201,162,95,0.6); background: rgba(201,162,95,0.045); }
.m-cochicho { border-left: 2px dashed var(--trevas, #9a5bb3); }
.m-cochicho .mesa-txt { color: var(--osso2, #b5a892); font-size: 0.92rem; }
.mesa-segredo { font-family: var(--f-texto, serif); font-style: italic; font-size: 1rem !important; color: #dccbe6 !important; }
.mesa-veu { height: 1.1em; margin: 0.3em 0; border-radius: 2px; background: repeating-linear-gradient(-45deg, #2a2030 0 6px, #221a27 6px 12px); opacity: 0.8; }
.mesa-ler { margin-top: 0.25em; padding: 0.25em 0.7em; font-size: 0.82rem; background: transparent; border-color: var(--trevas, #9a5bb3); color: #d6b3e6; }
.mesa-ler:hover:not(:disabled) { background: #2a1834; }
.m-insp { border-left-color: var(--latao, #c9a25f); }
.m-insp .mesa-txt { font-size: 0.94rem; color: var(--osso2, #b5a892); }
.mesa-motivo { font-family: var(--f-texto, serif); font-style: italic; }
.m-sis { text-align: center; padding: 0.35em 1em; }
.m-sis .mesa-txt { font-size: 0.8rem; color: var(--osso3, #7f7464); font-style: italic; }
.mesa-insp-ico { font-style: normal; color: var(--latao, #c9a25f); margin-left: 0.3em; text-shadow: 0 0 8px rgba(201,162,95,0.5); }
.mesa-expr { font-variant-numeric: tabular-nums; color: var(--osso, #e8ddc9); font-weight: 500; }
.mesa-leg { font-family: var(--f-texto, serif); font-style: italic; color: var(--osso3, #7f7464); }
.mesa-rolagem { display: flex; flex-wrap: wrap; align-items: center; gap: 0.3em; margin: 0.2em 0 0; }
.mesa-dados { display: inline-flex; flex-wrap: wrap; gap: 3px; }
.mesa-d { min-width: 1.75em; height: 1.75em; padding: 0 0.3em; display: inline-grid; place-items: center; border: 1px solid var(--linha, #3b322b); border-radius: 3px;
  background: #0e0c0b; font-size: 0.86rem; font-variant-numeric: tabular-nums; color: var(--osso, #e8ddc9); }
.mesa-d.fora { opacity: 0.38; text-decoration: line-through; }
.mesa-d.crit { border-color: var(--latao, #c9a25f); color: var(--latao, #c9a25f); }
.mesa-d.falha { border-color: var(--ferida, #c8432f); color: var(--mau, #d0644f); }
.mesa-op { color: var(--osso3, #7f7464); font-variant-numeric: tabular-nums; }
.mesa-total { font-size: 1.15rem; font-variant-numeric: tabular-nums; }
.mesa-total.crit { color: var(--latao, #c9a25f); } .mesa-total.falha { color: var(--mau, #d0644f); }
.mesa-rolando { font-style: italic; color: var(--osso3, #7f7464); font-size: 0.86rem; }
.mesa-reacoes { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 0.3em; clear: both; }
.mesa-chip { padding: 0.08em 0.55em; font-size: 0.75rem; line-height: 1.5; background: transparent; border: 1px solid var(--linha, #3b322b); border-radius: 999px; color: var(--osso2, #b5a892); }
.mesa-chip b { font-variant-numeric: tabular-nums; }
.mesa-chip.meu { border-color: var(--latao, #c9a25f); color: var(--latao, #c9a25f); }
.mesa-barra { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 0.35em; clear: both; }
.mesa-barra button { padding: 0.2em 0.6em; font-size: 0.78rem; background: var(--elevado, #25201c); border-color: var(--linha, #3b322b); }
.mesa-barra .mesa-bt-insp { border-color: var(--latao, #c9a25f); color: var(--latao, #c9a25f); }
.mesa-bandeja { border-top: 1px solid var(--linha, #3b322b); background: #1f1a17; padding: 0.5em 0.7em 0.6em; max-height: 40vh; overflow-y: auto; }
.mesa-band-cab { display: flex; align-items: center; gap: 0.6em; margin-bottom: 0.45em; }
.mesa-band-cab > b { font-family: var(--f-sc, sans-serif); letter-spacing: 0.05em; color: var(--latao, #c9a25f); }
.mesa-band-cab .mesa-lbl { flex: 1; }
.mesa-band-x { margin-left: auto; font-size: 1rem; }
.mesa-grade { display: grid; grid-template-columns: repeat(auto-fill, minmax(108px, 1fr)); gap: 4px; }
.mesa-grade button { text-align: left; padding: 0.38em 0.55em; font-size: 0.84rem; line-height: 1.2; background: var(--elevado, #25201c); border-color: var(--linha, #3b322b); }
.mesa-grade button:hover:not(:disabled) { border-color: var(--osso3, #7f7464); background: #2f2823; }
.mesa-grade-dados { grid-template-columns: repeat(auto-fill, minmax(72px, 1fr)); }
.mesa-grade-dados button { text-align: center; font-variant-numeric: tabular-nums; }
.mesa-dica { font-size: 0.8rem; color: var(--osso3, #7f7464); margin: 0.45em 0 0; }
.mesa-aviso-leve { font-size: 0.84rem; color: var(--osso2, #b5a892); border-left: 2px solid var(--latao, #c9a25f); padding-left: 0.6em; margin: 0.4em 0; }
.mesa-ajuda { display: grid; grid-template-columns: max-content 1fr; gap: 0.25em 0.8em; margin: 0; font-size: 0.82rem; }
.mesa-ajuda dt { font-variant-numeric: tabular-nums; color: var(--latao, #c9a25f); white-space: nowrap; }
.mesa-ajuda dd { margin: 0; color: var(--osso2, #b5a892); }
.mesa-comp { border-top: 1px solid var(--linha, #3b322b); background: #1f1a17; padding: 0.5em 0.7em 0.6em; display: grid; gap: 0.42em; }
.mesa-linha { display: grid; gap: 0.4em; }
.mesa-lbl { display: flex; align-items: center; gap: 0.5em; font-size: 0.8rem; color: var(--osso3, #7f7464); min-width: 0; }
.mesa-lbl > span { font-family: var(--f-sc, sans-serif); letter-spacing: 0.05em; white-space: nowrap; }
.mesa-lbl select { flex: 1; min-width: 0; width: auto; padding: 0.32em 0.45em; font-size: 0.9rem; }
.mesa-modos { display: grid; grid-template-columns: repeat(4, 1fr); gap: 3px; }
.mesa-modos button { padding: 0.32em 0.2em; font-size: 0.82rem; font-family: var(--f-sc, sans-serif); letter-spacing: 0.04em; background: transparent; border-color: var(--linha, #3b322b); }
.mesa-modos button[aria-pressed="true"] { background: var(--elevado, #25201c); border-color: var(--latao, #c9a25f); color: var(--latao, #c9a25f); }
.mesa-escrever { display: flex; gap: 0.4em; align-items: flex-end; }
#mesa_txt { flex: 1; resize: none; min-height: 2.75em; max-height: 168px; font-family: var(--f-texto, serif); font-size: 1rem; line-height: 1.35; }
.mesa-enviar { flex: none; min-height: 2.75em; }
.mesa-aviso { margin: 0; font-size: 0.82rem; color: var(--mau, #d0644f); min-height: 0; }
.mesa-aviso:empty { display: none; }
.mesa-ferr { display: flex; gap: 4px; align-items: center; flex-wrap: wrap; }
.mesa-ferr button { padding: 0.25em 0.65em; font-size: 0.82rem; background: transparent; border-color: var(--linha, #3b322b); font-family: var(--f-sc, sans-serif); letter-spacing: 0.04em; }
.mesa-ferr button[aria-pressed="true"] { border-color: var(--latao, #c9a25f); color: var(--latao, #c9a25f); background: var(--elevado, #25201c); }
.mesa-conta { margin-left: auto; font-size: 0.74rem; color: var(--osso3, #7f7464); font-variant-numeric: tabular-nums; }
.mesa-conta.perto { color: var(--mau, #d0644f); }
@media (max-width: 719px) {
  .mesa-painel { top: auto; left: 0; right: 0; width: auto; bottom: var(--mesa-teclado, 0px); height: min(76vh, 680px); height: min(76dvh, 680px);
    max-height: calc(100vh - var(--mesa-teclado, 0px) - 16px); border-left: 0; border-top: 1px solid var(--linha, #3b322b); border-radius: 12px 12px 0 0;
    padding: 0 env(safe-area-inset-right, 0px) env(safe-area-inset-bottom, 0px) env(safe-area-inset-left, 0px);
    box-shadow: 0 -18px 50px rgba(0,0,0,0.65); transform: translateY(104%); }
  .mesa-alca { display: block; width: 44px; height: 4px; margin: 7px auto 0; border-radius: 4px; background: var(--linha, #3b322b); }
  .mesa-cab { padding-top: 0.35em; }
  .mesa-cab h2 { font-size: 1.4rem; }
  body.mesa-aberta .mesa-botao { visibility: hidden; }
  body.mesa-aberta .toasts { top: calc(12px + env(safe-area-inset-top, 0px)); bottom: auto; }
  .mesa-rot { display: none; }
  .mesa-botao { padding: 0.45em 0.75em; }
}
@media (min-width: 720px) {
  body.mesa-aberta .toasts { right: calc(400px + 16px); }
  body.mesa-aberta .fundo-modal { right: 400px; }
  body.mesa-aberta .rodape-fixo, body.mesa-aberta .cri-rodape { right: 400px; }
}
@media (min-width: 1280px) {
  body.mesa-aberta { padding-right: calc(400px + 16px); }
}
`;
    (document.head || document.body).appendChild(st);
  }
};

/* ---------- Textos da zoeira ----------
   Cada linha é uma função do contexto c: c.eu e c.ele (primeiros nomes), c.o/c.oE (o, a, e), c.ela/c.elaE (ele, ela, elu),
   c.dele/c.deleE, c.cls/c.clsE (classe), c.local, c.regN, c.casa/c.daCasa/c.naCasa (estalagem), c.comida, c.bebida, c.pnj,
   c.valor, c.cancao, c.expr, c.prov, c.jura (CULTURAS da região, se houver), c.inim/c.oInim (inimigo vivo no combate),
   c.combate, c.morto, c.n/c.nExt (tamanho do grupo), c.apelido. Linhas que devolvem vazio não entram no sorteio.
   As tabelas por classe, raça e traço (h.tracos, os textos do SRD.lore) pesam mais que as genéricas. */
MESA.DADOS_Z = {
  comida: {
    _: ['o ensopado da casa', 'a ração de viagem', 'o pão de ontem', 'a sopa misteriosa'],
    brumafunda: ['o ensopado de enguia', 'a sopa de nabo e coisa nenhuma', 'o pão preto que range no dente'],
    vale_putrido: ['o caldo fervido três vezes "por garantia"', 'a papa de aveia de cor indefinida', 'o queijo que anda sozinho'],
    terra_magra: ['o pão de trigo cinzento', 'a sopa de palha com sal', 'o mingau ralo de três dias'],
    cinzal: ['a carne defumada até virar carvão', 'o pão com cinza no lugar do sal', 'a água com gosto de fumaça'],
    sahrim: ['as tâmaras com areia dentro', 'o pão chato que estala no dente', 'o cozido de lagarto com especiarias que ninguém lembra o nome'],
    durnhal: ['o mingau regulamentar do Império', 'a ração de ferro, pesada e cinza', 'a sopa servida em porções exatamente iguais'],
    aelvarin: ['a salada de folhas que parecem olhar de volta', 'o mel de seiva que gruda na alma', 'as frutas bonitas demais para serem confiáveis'],
    planicie_rubra: ['a ração de soldado de duas guerras atrás', 'o feijão de trincheira', 'o biscoito de quartel'],
    ermo_branco: ['a carne congelada desde o inverno passado', 'o caldo de neve derretida', 'o peixe seco duro como escudo'],
    mares_cinzentas: ['o peixe que ainda se mexe', 'a sopa de algas com casca de ostra', 'o pão encharcado de maresia'],
    limiar: ['a comida que não tem gosto de nada', 'o pão que esfria antes de chegar à boca']
  },
  bebida: {
    _: ['a cerveja da casa', 'o vinho azedo'],
    brumafunda: ['o vinho de brejo'], vale_putrido: ['a cerveja fervida'], terra_magra: ['a cerveja aguada'], cinzal: ['o destilado de cinza'],
    sahrim: ['o chá de areia'], durnhal: ['a cerveja negra de forja'], aelvarin: ['o vinho de seiva'], planicie_rubra: ['o grogue de quartel'],
    ermo_branco: ['o hidromel gelado'], mares_cinzentas: ['o rum salobro'], limiar: ['a água que lembra']
  },
  pnj: {
    _: ['um estalajadeiro desconfiado', 'um coveiro com dor nas costas', 'um sacerdote que cobra adiantado', 'um mercador que jura estar perdendo dinheiro',
      'um guarda que não viu nada', 'um sineiro da Ordem tocando fora de hora', 'um Inquieto procurando a própria casa', 'uma velha que lê a sorte em ossos de galinha',
      'um cobrador de pedágio numa ponte que já caiu'],
    brumafunda: ['um coveiro de Vau-das-Lápides', 'um pescador de enguias que já fisgou um defunto', 'um padre que acorrenta mortos na praça'],
    vale_putrido: ['um médico de máscara de bico', 'um guarda da cerca de estacas'],
    terra_magra: ['um coletor de grãos do Imperador', 'um espantalho, sem precisar de muito esforço'],
    cinzal: ['um mercador de cinzas', 'um guia que jura que o fogo está quase apagando'],
    sahrim: ['um escriba do Arquivo', 'um vendedor de espelhos'],
    durnhal: ['um juramentado recitando a Lei', 'um inquisidor de Ferro procurando culpados'],
    aelvarin: ['um elfo da corte provando seiva', 'um cobrador do Dízimo com pena de si mesmo'],
    planicie_rubra: ['um sargento morto que ainda cobra a ronda', 'um veterano que jura que a guerra acaba amanhã'],
    ermo_branco: ['um caçador de lobos que conversa com o frio'],
    mares_cinzentas: ['um contrabandista das Marés', 'um velho marujo contando a mesma tempestade pela décima vez'],
    limiar: ['uma voz do outro lado da porta']
  },
  expr: {
    _: ['Pelos dez pedaços!', 'Sino me livre!', 'Raios e lápides!', 'Por todos os mortos mal enterrados!'],
    brumafunda: ['Por todos os pregos!', 'Névoa nos olhos!'], vale_putrido: ['Ferve e reza!'], terra_magra: ['Pelo grão que não veio!'],
    cinzal: ['Cinza e brasa!'], sahrim: ['Pelos mil espelhos!'], durnhal: ['Ferro e corrente!'], aelvarin: ['Pela seiva!'],
    planicie_rubra: ['Raios e trincheiras!'], ermo_branco: ['Gelo nos ossos!'], mares_cinzentas: ['Sal e ossos!'], limiar: ['Pela porta que não fecha!']
  },
  prov: {
    _: ['Morto bem enterrado não paga dívida, mas também não cobra.', 'Quem enterra de pé acorda com visita.', 'Em terra de sino quebrado, quem tem ouvido é rei.',
      'Mais vale um corvo na mão do que dois no telhado.', 'Água mole em pedra dura, tanto bate até que o morto acorda.', 'De noite, todos os Inquietos são pardos.',
      'Cão que ladra não morde, mas avisa o carniçal.', 'Quem não tem cão caça com esqueleto.', 'Quem cedo madruga encontra os mortos ainda de pé.',
      'Quem conta os corvos acaba contado.'],
    brumafunda: ['Na névoa, quem anda devagar chega; quem corre afunda.', 'Prego no tornozelo, paz no travesseiro.'],
    vale_putrido: ['Ferve três vezes e reza na quarta.'], terra_magra: ['Celeiro cheio, aldeia vazia.'], cinzal: ['O que não queima hoje queima amanhã.'],
    sahrim: ['Quem esquece paga duas vezes.', 'Espelho limpo não mente; espelho sujo não cobra.'], durnhal: ['Em Durnhal, até o silêncio paga multa.'],
    aelvarin: ['Fruta bonita, desconfie da árvore.'], planicie_rubra: ['Guerra boa é a que acabou ontem.'], ermo_branco: ['O frio é paciente; seja mais.'],
    mares_cinzentas: ['O mar devolve tudo, menos o que você ama.'], limiar: ['Do outro lado, ninguém pergunta o seu nome.']
  },
  jura: {
    _: ['Juro pelos dez pedaços da Morte.', 'Juro pela minha bota esquerda, que é a de confiança.', 'Que um sino me cubra se eu estiver mentindo.', 'Juro pelos meus dentes, os que sobraram.'],
    brumafunda: ['Por todos os pregos do meu tornozelo.'], durnhal: ['Juro pelo ferro, e o ferro não esquece.'], sahrim: ['Que eu esqueça o meu nome se faltar com a palavra.'],
    aelvarin: ['Pela raiz e pela seiva.'], mares_cinzentas: ['Que o mar me leve se eu mentir, e que me devolva se eu ganhar.'], ermo_branco: ['Que o gelo me guarde se eu faltar.']
  },
  valores: ['uma moeda de cobre', 'cinco peças de prata', 'duas peças de ouro', 'um dente de carniçal', 'a última batata', 'a próxima rodada', 'o melhor lugar perto da fogueira',
    'o turno de vigia', 'a sobremesa de amanhã', 'um botão de prata que ninguém sabe de onde veio'],
  cancoes: ['A Viúva do Coveiro', 'Três Pregos no Tornozelo', 'Minha Bota Ficou no Brejo', 'O Carniçal Apaixonado', 'A Balada do Inquieto Atrasado',
    'Quem Bebeu o Meu Hidromel', 'Enterra de Bruços que Ele Não Volta', 'O Sineiro Bêbado', 'Sete Corvos e Uma Forca', 'Lá Vem a Ronda'],
  apelidos: ['Três-Botas', 'Pé-de-Brejo', 'Mão-Furada', 'Ronca-Tumba', 'Bota-Molhada', 'Fura-Fila', 'Caneca-Vazia', 'Erra-Alvo', 'Corre-Atrás', 'Sopa-Fria',
    'Vela-Curta', 'Pena-de-Corvo', 'Tropeça-Lápide', 'Meia-Furada', 'Sete-Desculpas', 'Lua-Torta', 'Cabeça-de-Nabo'],
  apelidoClasse: { barbaro: 'Grito-de-Panela', bardo: 'Alaúde-Desafinado', clerigo: 'Reza-Curta', druida: 'Cheiro-de-Musgo', guerreiro: 'Lâmina-Cega', monge: 'Pé-Descalço',
    paladino: 'Sermão-Longo', patrulheiro: 'Perde-Trilha', ladino: 'Dedo-Leve', feiticeiro: 'Faísca-Torta', bruxo: 'Pacto-Vencido', mago: 'Nota-de-Rodapé' },
  apelidoRaca: { humano: 'Pressa-Curta', anao: 'Bebe-Rocha', elfo: 'Século-e-Meio', halfling: 'Sorte-de-Sobra', draconato: 'Bafo-de-Brasa', gnomo: 'Engrenagem-Solta',
    meioelfo: 'Meia-Conta', meioorc: 'Sorriso-de-Ferro', tiefling: 'Chifre-Torto' },
  apelidoTraco: {
    'Rio alto nos momentos errados.': 'Gargalhada-Fora-de-Hora', 'Faço perguntas demais.': 'Porquê-de-Tudo', 'Dou nome a cada arma que carrego.': 'Batiza-Facas',
    'Durmo de botas, sempre pronto para fugir.': 'Bota-na-Cama', 'Conto histórias exageradas sobre meus feitos.': 'Cem-Inimigos', 'Falo pouco, mas lembro de tudo.': 'Boca-Fechada',
    'Cobiço tudo o que brilha.': 'Olho-de-Pega', 'Bebo para esquecer o que vi.': 'Caneca-Funda', 'Fujo quando alguém precisa que eu fique.': 'Pé-Ligeiro',
    'Minto quando estou com medo.': 'Língua-Trêmula', 'Confio rápido demais.': 'Coração-Aberto', 'Guardo rancor por anos.': 'Caderninho',
    'Acho que estou sempre certo.': 'Dono-da-Razão', 'Não consigo recusar um desafio.': 'Topa-Tudo'
  }
};

MESA.ZOEIRA = {
  provocar: {
    n: 'Provocar', tag: 'provocação', d: 'Implicar com um colega', alvo: true, tempero: true,
    l: [
      c => `${c.eu} olha ${c.ele} de cima a baixo e comenta que já viu Inquieto com mais disposição.`,
      c => `${c.eu} pergunta, bem alto, se ${c.ele} segura a arma desse jeito de propósito ou se é estilo.`,
      c => `${c.eu} conta para a mesa que ${c.ele} tropeçou numa lápide hoje cedo. Duas vezes. Na mesma lápide.`,
      c => `${c.eu} cutuca ${c.ele}: "Você ronca tão alto que os mortos do cemitério se levantaram para reclamar."`,
      c => `${c.eu} sugere que ${c.ele} vá na frente, "porque os monstros sempre comem primeiro quem faz barulho".`,
      c => `${c.eu} faz uma reverência exagerada: "Abram caminho para ${c.ele}, a lenda que perdeu a bota no brejo."`,
      c => `${c.eu} jura por tudo que já viu ${c.ele} pedir informação a um espantalho. E agradecer.`,
      c => `${c.eu} oferece a ${c.ele} um mapa "desenhado especialmente para quem se perde dentro da estalagem".`,
      c => `${c.eu} conta os dedos de ${c.ele} em voz alta, "só para conferir se ainda estão todos aí depois da última briga".`,
      c => `${c.eu} desafia ${c.ele} a passar um dia inteiro sem reclamar. ${c.ele} reclama do desafio.`,
      c => `${c.eu} revela que ${c.ele} ensaia frases de efeito antes de dormir e imita uma. A mesa demora a se recompor.`,
      c => `${c.eu} pergunta se ${c.ele} luta de olhos fechados por coragem ou por medo de ver o que vem.`,
      c => `${c.eu} pede a ${c.ele} que fique bem atrás na próxima luta, "onde os inimigos não alcançam e você não atrapalha".`,
      c => `${c.eu} jura que a sombra de ${c.ele} anda dois passos atrás, de vergonha.`,
      c => `${c.eu} pergunta a ${c.ele} se aquele grito na última luta foi tático ou de susto. ${c.ele} diz que foi tático. Ninguém acredita.`,
      c => c.combate && `${c.eu}, no meio da luta, grita para ${c.ele}: "Bate! Não, no outro! Não, no da frente! Esquece, eu resolvo."`,
      c => c.a.nivel < c.h.nivel && `${c.eu} lembra a ${c.ele} que está um nível na frente: "Quando você crescer, eu te ensino."`,
      c => c.a.limiar && `${c.eu} pergunta a ${c.ele} como é do outro lado do Limiar e se lá também tem fila.`,
      c => (c.a.trevas || 0) >= 4 && `${c.eu} pede a ${c.ele} que pare de sorrir desse jeito, "que até o corvo da janela foi embora".`,
      c => c.trE.defeito && !MESA.ZOEIRA.provocar.porDefeitoAlvo[c.trE.defeito] && c.trE.defeito.length <= 140 && `${c.eu} lê em voz alta, como quem lê uma sentença: "${MESA.pontuar(c.trE.defeito, '.')}" ${c.ele} chama de calúnia.`,
      c => c.trE.traco && !MESA.ZOEIRA.provocar.porTracoAlvo[c.trE.traco] && c.trE.traco.length <= 140 && `${c.eu} imita ${c.ele} dizendo "${MESA.pontuar(c.trE.traco, '.')}" e a imitação sai melhor que o original.`
    ],
    porClasseAlvo: {
      barbaro: [c => `${c.eu} pergunta a ${c.ele} se a fúria vem antes ou depois de esquecer o próprio nome.`, c => `${c.eu} oferece um travesseiro a ${c.ele}, "para quando a fúria passar e bater o sono no meio da luta".`],
      bardo: [c => `${c.eu} paga uma moeda para ${c.ele} não tocar nada esta noite. Os outros fazem uma vaquinha para dobrar a oferta.`, c => `${c.eu} pede a ${c.ele} uma canção sobre a última luta, "a versão em que você não se escondeu atrás da carroça".`],
      clerigo: [c => `${c.eu} pergunta a ${c.ele} se os deuses respondem mesmo ou se mandam sempre o sacristão dizer que estão ocupados.`, c => `${c.eu} pede a bênção de ${c.ele} para a sopa. A sopa continua ruim. ${c.eu} pede o dinheiro de volta.`],
      druida: [c => `${c.eu} pergunta a ${c.ele} se aquele corvo que segue o grupo é parente ou credor.`, c => `${c.eu} pergunta a ${c.ele} se, virando bicho, pelo menos o humor melhora.`],
      guerreiro: [c => `${c.eu} comenta que ${c.ele} só tem dois assuntos: a espada e a outra espada.`, c => `${c.eu} pergunta se a armadura de ${c.ele} tem nome, "porque você passa mais tempo com ela do que com qualquer pessoa".`],
      monge: [c => `${c.eu} come devagar, bem na frente de ${c.ele}, só para ver a cara de quem está jejuando "por disciplina".`, c => `${c.eu} pergunta a ${c.ele} se andar descalç${c.oE} é disciplina ou se perdeu as botas no jogo de dados.`],
      paladino: [c => `${c.eu} desafia ${c.ele} a resumir o próprio juramento em menos de meia hora. ${c.ele} não consegue.`, c => `${c.eu} confessa um pecado bem pequeno só para ver ${c.ele} fazer um sermão de uma hora.`],
      patrulheiro: [c => `${c.eu} comenta que ${c.ele} rastreia um cervo por três dias, mas não acha a própria bolsa embaixo da cama.`, c => `${c.eu} pergunta se ${c.ele} dorme no mato por gosto ou porque nenhuma estalagem aceita.`],
      ladino: [c => `${c.eu} confere a própria bolsa toda vez que ${c.ele} passa por perto. Em voz alta. Contando as moedas.`, c => `${c.eu} pede a ${c.ele} que devolva a colher. ${c.ele} devolve duas.`],
      feiticeiro: [c => `${c.eu} senta dois bancos longe de ${c.ele}: "Da última vez que você espirrou, a carroça pegou fogo."`, c => `${c.eu} pergunta a ${c.ele} se a magia vem do sangue ou do mau humor.`],
      bruxo: [c => `${c.eu} pergunta a ${c.ele} se o patrono cobra juros ou só a alma mesmo.`, c => `${c.eu} pergunta a ${c.ele} quem é que sussurra no seu ouvido à noite e se dá para pedir que fale mais baixo.`],
      mago: [c => `${c.eu} lembra que ${c.ele} já leu quarenta livros e até hoje não acende uma fogueira sem magia.`, c => `${c.eu} pergunta a ${c.ele} se o grimório tem um capítulo sobre como pagar a própria cerveja.`]
    },
    porRacaAlvo: {
      humano: [c => `${c.eu} lembra que ${c.ele} vai viver uns setenta anos, "então dá para se apressar com essa história?".`, c => `${c.eu} pergunta a ${c.ele} como é ser humano: "curto de vida e longo de ambição, ou só curto mesmo?".`],
      anao: [c => `${c.eu} jura que ${c.ele} conversa com pedras e que as pedras respondem com mais paciência.`, c => `${c.eu} pergunta a ${c.ele} se cerveja de anão é fermentada ou minerada.`],
      elfo: [c => `${c.eu} pergunta a ${c.ele} quantos séculos leva para escolher o que vai comer.`, c => `${c.eu} lembra que ${c.ele} tem duzentos anos e ainda não aprendeu a perder no dado.`],
      halfling: [c => `${c.eu} acusa ${c.ele} de roubar a sorte do grupo: "Ninguém tira um 1 e rola de novo por acaso."`, c => `${c.eu} pede a ${c.ele} que pare de sumir atrás dos outros na luta, "que você é pequen${c.oE}, não invisível".`],
      draconato: [c => `${c.eu} pede a ${c.ele} que não tussa perto da comida. "Da última vez, a sopa evaporou."`, c => `${c.eu} pergunta se as escamas de ${c.ele} caem na troca de estação e se dá para vender.`],
      gnomo: [c => `${c.eu} pergunta se a engenhoca de ${c.ele} faz alguma coisa além de barulho e fumaça.`, c => `${c.eu} pede a ${c.ele} que explique como funciona o relógio ${c.deleE}. Três horas depois, ninguém sabe que horas são.`],
      meioelfo: [c => `${c.eu} pergunta a ${c.ele} qual das duas metades vai pagar a conta.`, c => `${c.eu} sugere que ${c.ele} beba só meia caneca, "para combinar".`],
      meioorc: [c => `${c.eu} comenta que ${c.ele} intimida até a sopa: "Olha como ela parou de borbulhar."`, c => `${c.eu} pede a ${c.ele} que negocie o preço do quarto. O estalajadeiro baixa o preço antes de ${c.ele} abrir a boca.`],
      tiefling: [c => `${c.eu} pendura a capa no chifre de ${c.ele}, "já que está sobrando cabide".`, c => `${c.eu} pergunta a ${c.ele} se o rabo balança quando mente. ${c.ele} diz que não. O rabo balança.`]
    },
    porTracoAlvo: {
      'Falo pouco, mas lembro de tudo.': c => `${c.eu} pede a ${c.ele} que diga alguma coisa, qualquer coisa. ${c.ele} responde com um olhar de quem vai lembrar disso para sempre.`,
      'Rio alto nos momentos errados.': c => `${c.eu} conta a ${c.ele} a história mais triste que conhece, só para ver se ${c.elaE} ri. ${MESA.cap(c.elaE)} ri.`,
      'Coleciono pequenos objetos de cada lugar por onde passo.': c => `${c.eu} vira os bolsos de ${c.ele} e acha uma colher de cada estalagem de ${c.regN}.`,
      'Não confio em quem não come junto comigo.': c => `${c.eu} come do prato de ${c.ele} "para ganhar a confiança". Funciona pela metade: ${c.ele} agora confia, mas está com fome.`,
      'Conto histórias exageradas sobre meus feitos.': c => `${c.eu} pede a ${c.ele} que conte de novo a história do lobo. Na versão de hoje, o lobo já tem três cabeças.`,
      'Fico calmo quando todos entram em pânico.': c => `${c.eu} grita "fogo!" do nada. A mesa inteira pula. ${c.ele} continua tomando a sopa.`,
      'Rezo antes de cada luta, mesmo duvidando dos deuses.': c => `${c.eu} pergunta a ${c.ele} para quem é a reza antes da luta, "já que nem você acredita".`,
      'Trato desconhecidos com gentileza teimosa.': c => `${c.eu} conta que ${c.ele} pediu desculpas a um Inquieto antes de acertá-lo. E depois também.`,
      'Dou nome a cada arma que carrego.': c => `${c.eu} pergunta a ${c.ele} como vai a família: a espada, a adaga e aquele machado com nome de tia.`,
      'Durmo de botas, sempre pronto para fugir.': c => `${c.eu} comenta que o quarto de ${c.ele} cheira a quem dorme de botas desde a última lua.`,
      'Faço perguntas demais.': c => `${c.eu} responde a próxima pergunta de ${c.ele} antes de ${c.elaE} perguntar. ${c.ele} faz mais quatro.`,
      'Mantenho um diário que ninguém pode ler.': c => `${c.eu} jura que leu o diário de ${c.ele}. É mentira, mas ${c.ele} fica vermelh${c.oE} do mesmo jeito.`
    },
    porDefeitoAlvo: {
      'Não consigo recusar um desafio.': c => `${c.eu} desafia ${c.ele} a recusar este desafio. ${c.ele} aceita na hora. Perde.`,
      'Minto quando estou com medo.': c => `${c.eu} pergunta a ${c.ele} se está com medo. ${c.ele} jura que não. A mesa inteira entende que sim.`,
      'Guardo rancor por anos.': c => `${c.eu} lembra a ${c.ele} aquela história da estrada. ${c.ele} não diz nada, mas anota. Vai cobrar daqui a três anos.`,
      'Bebo para esquecer o que vi.': c => `${c.eu} oferece mais uma caneca a ${c.ele}, "para esquecer que ainda deve três rodadas".`,
      'Confio rápido demais.': c => `${c.eu} conta a ${c.ele} que o estalajadeiro é um príncipe disfarçado. ${c.ele} já está fazendo reverência.`,
      'Acho que estou sempre certo.': c => `${c.eu} aponta que ${c.ele} errou o caminho de novo. ${c.ele} explica, com calma, por que o caminho é que está errado.`,
      'Fujo quando alguém precisa que eu fique.': c => `${c.eu} amarra o cadarço de ${c.ele} no pé da mesa, "por precaução, caso a conta chegue".`,
      'Cobiço tudo o que brilha.': c => `${c.eu} deixa uma moeda cair no chão só para ver ${c.ele} mergulhar atrás dela.`,
      'Desprezo quem reza.': c => `${c.eu} junta as mãos e começa a rezar bem alto, só para ver ${c.ele} revirar os olhos.`,
      'Tenho mais medo de ser esquecido do que de morrer.': c => `${c.eu} chama ${c.ele} por três nomes errados seguidos, só para ver a cara de quem tem medo de ser esquecid${c.oE}.`
    }
  },
  piada: {
    n: 'Contar piada', tag: 'piada', d: 'Uma piada de taverna, boa ou ruim',
    l: [
      c => `${c.eu} conta a do coveiro que enterrou o cliente de bruços, e o cliente reclamou da vista.`,
      c => `${c.eu}: "Por que o esqueleto nunca briga? Porque não tem estômago para isso." Silêncio. Um corvo vai embora.`,
      c => `${c.eu} conta a do Inquieto que voltou para casa e descobriu que a família tinha alugado o quarto dele. Agora ele assombra o inquilino por questão de princípio.`,
      c => `${c.eu}: "Qual é a diferença entre um juramentado de Ferro e uma porta? A porta, às vezes, abre."`,
      c => `${c.eu} conta a do sineiro que tocou o sino errado, acordou o cemitério inteiro e ainda cobrou hora extra dos mortos.`,
      c => `${c.eu}: "Quantos magos são precisos para acender uma vela? Um para acender e três para escrever o tratado."`,
      c => `${c.eu}: "Em ${c.local}, até os mortos pagam imposto. Por isso eles voltam: para reclamar."`,
      c => `${c.eu} conta a do carniçal que virou vegetariano. É curta: ele morreu de fome. De novo.`,
      c => `${c.eu}: "Por que o elfo chegou atrasado ao próprio aniversário? Saiu de casa com só noventa anos de antecedência."`,
      c => `${c.eu}: "Um anão, um elfo e um halfling entram numa estalagem. Só o halfling sai com as três bolsas."`,
      c => `${c.eu} começa uma piada sobre o Esquecimento, mas esquece o final.`,
      c => `${c.eu} conta uma piada tão velha que, em Sahrim, já foi entregue duas vezes como tributo de lembrança. E voltou.`,
      c => `${c.eu}: "Qual é o cúmulo da paciência? Ser coveiro em Brumafunda e enterrar o mesmo cliente três vezes."`,
      c => `${c.eu} conta a do mercador que vendeu um amuleto contra mortos-vivos para um morto-vivo. "Funcionou", diz o mercador. "Ele nunca mais morreu."`,
      c => `${c.eu}: "O que o Inquieto pediu na estalagem? Uma mesa perto da janela e alguém para o jantar." Ninguém ri. Todo mundo confere a janela.`,
      c => `${c.eu}: "Sabe por que o Império de Ferro não tem bobo da corte? Porque rir não está na Lei."`,
      c => `${c.eu} erra o fim da piada, começa de novo, erra de novo, e a mesa ri justamente disso.`,
      c => c.a && `${c.eu} conta uma piada sobre ${c.ele} que é engraçada para todo mundo, menos para ${c.ele}.`
    ],
    porClasse: {
      bardo: c => `${c.eu} conta uma piada com rima, refrão e solo de alaúde. Dura onze minutos. A graça vem no nono.`,
      mago: c => `${c.eu} conta uma piada com nota de rodapé. A nota é mais engraçada que a piada.`,
      barbaro: c => `${c.eu} conta uma piada aos berros. Ninguém entende nada, mas todo mundo ri por segurança.`,
      ladino: c => `${c.eu} conta uma piada para distrair a mesa. Quando termina, a bolsa de alguém está mais leve.`,
      paladino: c => `${c.eu} conta uma piada e em seguida pede desculpas formais a quem possa ter se ofendido, inclusive aos mortos.`,
      monge: c => `${c.eu} conta uma piada sem palavras, só com um gesto. Leva meia hora para alguém entender, e então ninguém para de rir.`,
      druida: c => `${c.eu} conta uma piada que só os bichos entendem. O cachorro da estalagem rola no chão.`,
      guerreiro: c => `${c.eu} conta de novo a piada do sargento e da panela. É a quinta vez nesta semana. Funciona de novo.`,
      patrulheiro: c => `${c.eu} conta uma piada que ouviu de um lobo. Ninguém pergunta como.`,
      feiticeiro: c => `${c.eu} ri da própria piada antes do fim e solta uma faísca que chamusca o teto.`,
      bruxo: c => `${c.eu} conta uma piada que aprendeu com o patrono. Ninguém ri. Do teto, alguém ri.`,
      clerigo: c => `${c.eu} conta a do sacerdote que cobrou adiantado pela própria absolvição. A mesa ri. O sacerdote da vila, não.`
    },
    porRaca: {
      anao: c => `${c.eu} conta uma piada de mineiro. É sobre uma pedra. A pedra é a piada.`,
      elfo: c => `${c.eu} conta uma piada élfica antiquíssima. O final só faz sentido para quem tinha trezentos anos na época.`,
      gnomo: c => `${c.eu} conta uma piada com diagrama. A mesa pede uma cópia do diagrama.`,
      draconato: c => `${c.eu} ri tão forte da própria piada que solta fumaça pelas narinas.`,
      tiefling: c => `${c.eu} conta uma piada de família. A família de ${c.eu}, pelo jeito, é de um lugar bem quente.`,
      halfling: c => `${c.eu} conta a piada mais rápida de ${c.regN}: termina antes de alguém perceber que começou.`,
      meioorc: c => `${c.eu} conta uma piada e encara a mesa até todo mundo rir.`,
      meioelfo: c => `${c.eu} conta uma piada élfica com final humano. Metade da mesa ri na hora, a outra metade amanhã.`,
      humano: c => `${c.eu} conta uma piada da aldeia onde nasceu. Ninguém conhece a aldeia, mas todo mundo conhece aquele tipo de vizinho.`
    },
    porTraco: {
      'Rio alto nos momentos errados.': c => `${c.eu} conta uma piada e ri tão alto do próprio final que acorda o bêbado da mesa do canto.`,
      'Conto histórias exageradas sobre meus feitos.': c => `${c.eu} conta uma piada que, segundo ${c.ela}, já fez um dragão rir. Não faz ninguém rir aqui.`
    }
  },
  brindar: {
    n: 'Brindar', tag: 'brinde', d: 'Erguer a caneca',
    l: [
      c => `${c.eu} ergue a caneca: "Aos vivos, que pagam a conta, e aos mortos, que não reclamam dela!"`,
      c => `${c.eu} brinda "a mais um dia sem ser enterrad${c.o} de bruços".`,
      c => `${c.eu} sobe no banco para brindar ao grupo. O banco não aguenta. O brinde continua do chão, com mais entusiasmo.`,
      c => c.a && `${c.eu} brinda a ${c.ele}: "Que a sua lâmina seja afiada e a sua sorte, maior que a sua pontaria."`,
      c => `${c.eu} propõe um brinde aos que caíram pelo caminho. A mesa fica em silêncio por um instante. Depois alguém pede outra rodada, e está tudo bem.`,
      c => c.a && `${c.eu} bate a caneca na de ${c.ele} com tanta força que as duas racham. Brinde selado.`,
      c => `${c.eu} brinda ${c.aoBebida} ${c.daCasa}: "Tem gosto de vingança e cheiro de pântano. Saúde!"`,
      c => `${c.eu} brinda à Morte partida: "Em dez pedaços, e nenhum deles com pressa de nos levar."`,
      c => `${c.eu} ergue a caneca vazia, percebe que está vazia e brinda assim mesmo: "À esperança!"`,
      c => `${c.eu} brinda ao ${c.dia}º dia da crônica: "Que amanhã seja o ${c.dia + 1}º, e que a gente esteja aqui para ver."`,
      c => c.combate && `${c.eu} ergue o cantil no meio da luta: "Se eu cair, bebam a minha parte!"`,
      c => c.morto && `${c.eu} derrama um gole no chão por ${c.morto}. "Esse é seu. O resto é meu."`,
      c => `${c.eu} ergue a caneca e jura, como se jura em ${c.regN}: "${c.jura}"`,
      c => c.tr.ideal && c.tr.ideal.length <= 140 && `${c.eu} brinda ao que acredita: "${MESA.pontuar(c.tr.ideal, '.')}" Metade da mesa concorda. A outra metade bebe mesmo assim.`
    ],
    porVinculo: {
      'Este grupo é a única família que me restou.': c => `${c.eu} ergue a caneca, olha cada um da mesa e não diz nada. Não precisa. A mesa entende e bebe junto.`
    },
    porDefeito: {
      'Bebo para esquecer o que vi.': c => `${c.eu} brinda "ao esquecimento". Depois pede mais uma, porque ainda lembra.`
    },
    porRaca: {
      anao: c => `${c.eu} explica que, entre anões, brinde sem derramar cerveja é ofensa. A mesa derrama em respeito.`,
      elfo: c => `${c.eu} propõe um brinde élfico. Dura quarenta minutos e tem três partes. A cerveja esquenta.`
    },
    porClasse: {
      bardo: c => `${c.eu} transforma o brinde num verso. A mesa repete o refrão até o estalajadeiro implorar silêncio.`,
      paladino: c => `${c.eu} brinda "à justiça, à honra e ao dever", e depois, mais baixo, "e ao queijo".`,
      clerigo: c => `${c.eu} abençoa as canecas antes do brinde. A cerveja continua igual, mas agora com bênção.`
    }
  },
  comida: {
    n: 'Reclamar da comida', tag: 'reclamação', d: 'O de sempre', tempero: true,
    l: [
      c => `${c.eu} cutuca ${c.comida} com a faca. Alguma coisa cutuca de volta.`,
      c => `${c.eu} reclama que ${c.comida} ${c.daCasa} tem gosto de lápide molhada.`,
      c => `${c.eu} pergunta de que bicho é a carne. O cozinheiro responde "de um que não volta mais". ${c.eu} não sabe se isso é bom.`,
      c => `${c.eu} declara que já comeu melhor dentro de uma masmorra. E lembra que, na masmorra, quase foi o jantar.`,
      c => `${c.eu} acha um dente em ${c.comida}. Não é de nenhum bicho que conheça.`,
      c => c.a && `${c.eu} oferece a própria porção a ${c.ele}, "como prova de amizade". ${c.ele} entende o recado e recusa.`,
      c => `${c.eu} pede mais pão para cobrir o que tem no prato: "Não quero que a comida me veja comendo."`,
      c => `${c.eu} jura que ${c.comida} se mexeu. O cozinheiro jura que não. Os dois ficam olhando para a tigela.`,
      c => `${c.eu} faz uma oração breve pela alma ${c.deComida}.`,
      c => `${c.eu} reclama de cada colherada, raspa o prato e pede para repetir.`,
      c => `${c.eu} pergunta se ${c.comida} vem com garantia contra febre-negra. O cozinheiro ri. Não responde.`,
      c => `${c.eu} declara ${c.comida} oficialmente uma arma e guarda um pedaço para a próxima luta.`,
      c => `${c.eu} pede pimenta para disfarçar ${c.comida}. A pimenta também tem gosto de lápide.`,
      c => c.combate && `${c.eu}, no meio da luta, reclama que ainda está com o gosto ${c.deComida} na boca.`,
      c => !c.casa && `${c.eu} reclama da ração de viagem: "Pão duro, carne seca e esperança, nessa ordem."`,
      c => !c.casa && `${c.eu} tenta morder o biscoito de viagem e quase perde um dente. Guarda o biscoito como arma.`
    ],
    porRaca: {
      anao: c => `${c.eu}, com a autoridade de quem cresceu entre barris, declara que a cerveja daqui é água de bota.`,
      halfling: c => `${c.eu}, como halfling e portanto especialista, devolve o prato com uma lista de correções.`,
      elfo: c => `${c.eu} pergunta se tem alguma coisa aqui que não foi frita em gordura de três dias.`,
      meioorc: c => `${c.eu} come o prato, o osso e quase a colher, e reclama que veio pouco.`,
      tiefling: c => `${c.eu} pede pimenta. Mais. Mais. O cozinheiro sai da cozinha chorando.`,
      draconato: c => `${c.eu} esquenta ${c.comida} com um pigarro e declara que agora, sim, está comestível.`,
      gnomo: c => `${c.eu} desmonta ${c.comida} com uma pinça para descobrir do que é feito. Arrepende-se no segundo pedaço.`,
      humano: c => `${c.eu} come sem reclamar, o que assusta a mesa mais do que qualquer reclamação.`,
      meioelfo: c => `${c.eu} come metade e deixa a outra metade "para o lado élfico, que é mais exigente".`
    },
    porClasse: {
      monge: c => `${c.eu} anuncia que vai jejuar hoje. Olha para ${c.comida} e explica que o jejum é por motivo de força maior.`,
      druida: c => `${c.eu} pergunta se os legumes foram colhidos com respeito. Ninguém sabe responder. ${c.eu} come assim mesmo, magoad${c.o}.`,
      clerigo: c => `${c.eu} abençoa ${c.comida}. Continua ruim, mas agora é sagrado.`,
      patrulheiro: c => `${c.eu} diz que no mato comia melhor: "Pelo menos lá eu sabia o que tinha caçado."`,
      mago: c => `${c.eu} identifica nove ingredientes em ${c.comida}. Três não deveriam estar em comida nenhuma.`,
      paladino: c => `${c.eu} come tudo em silêncio, por disciplina, e depois jura nunca mais pisar ${c.naCasa}.`
    },
    porTraco: {
      'Não confio em quem não come junto comigo.': c => `${c.eu} se recusa a comer sozinh${c.o} e obriga a mesa inteira a provar ${c.comida}. Agora todos confiam uns nos outros, unidos pelo sofrimento.`
    }
  },
  apostar: {
    n: 'Apostar no golpe', tag: 'aposta', d: 'Apostar quem acerta o próximo golpe', alvo: true, tempero: true,
    l: [
      c => `${c.eu} aposta ${c.valor} que ${c.ele} erra o próximo golpe. ${c.ele} cobre a aposta e dobra.`,
      c => `${c.eu} aposta com ${c.ele} quem acerta primeiro ${c.golpe}. Quem perder paga a próxima rodada.`,
      c => `${c.eu} aposta a própria sobremesa que ${c.ele} vai tropeçar antes de acertar qualquer coisa.`,
      c => `${c.eu} cospe na mão e estende para ${c.ele}: ${c.valor} no próximo acerto. ${c.ele} aperta. Os dois se arrependem do cuspe.`,
      c => `${c.eu} aposta o turno de vigia: quem errar o próximo golpe passa a noite em claro com os corvos.`,
      c => `${c.eu} vira apregoador de feira: "Quem aposta em ${c.ele}? Ninguém? Nem a própria mãe?"`,
      c => `${c.eu} aposta que ${c.ele} acerta. É a primeira vez que alguém aposta em ${c.ele}, e a emoção é tanta que ${c.elaE} provavelmente vai errar.`,
      c => `${c.eu} e ${c.ele} apostam quem derruba mais inimigos até o anoitecer. Os inimigos não foram consultados.`,
      c => `${c.eu} aposta ${c.valor} contra ${c.ele}, perde a conta de quanto já apostou nesta semana e dobra para recuperar.`,
      c => `${c.eu} propõe: se ${c.ele} acertar o próximo golpe, ${c.eu} carrega a mochila ${c.deleE} até a próxima estalagem.`,
      c => c.combate && `${c.eu} grita no meio da luta: "Aposto ${c.valor} que ${c.ele} não acerta ${c.golpe}!" ${c.ele} ouve. Agora é pessoal.`,
      c => `${c.eu} sela a aposta com ${c.ele} do jeito de ${c.regN}: "${c.jura}"`
    ],
    porDefeito: {
      'Não consigo recusar um desafio.': c => `Antes que ${c.ele} termine de propor, ${c.eu} já aceitou a aposta, valendo ${c.valor}.`
    },
    porRaca: {
      halfling: c => `${c.eu} aposta ${c.valor} contra ${c.ele} e lembra, sorrindo, que sorte de halfling não falha duas vezes seguidas.`
    },
    porClasse: {
      ladino: c => `${c.eu} aposta com ${c.ele} e se oferece para guardar o dinheiro dos dois, "para ninguém fugir". Ninguém aceita.`
    }
  },
  imitar: {
    n: 'Imitar um PNJ', tag: 'imitação', d: 'Imitar alguém do caminho',
    l: [
      c => `${c.eu} imita ${c.pnj}: ombros caídos, voz arrastada e uma reclamação sobre o preço de tudo.`,
      c => c.a && `${c.eu} imita ${c.pnj} com tanta precisão que ${c.ele} olha em volta procurando o original.`,
      c => c.pnj2 !== c.pnj && `${c.eu} encena uma discussão entre ${c.pnj} e ${c.pnj2}. Os dois perdem.`,
      c => `${c.eu} imita ${c.pnj} e a mesa inteira reconhece na hora, até quem nunca viu um.`,
      c => `${c.eu} pega uma vassoura como cajado e vira ${c.pnj}: "No meu tempo, os mortos tinham respeito!"`,
      c => `${c.eu} faz a voz de ${c.pnj} e cobra, muito sério, o pagamento adiantado de todos à mesa.`,
      c => `${c.eu} imita ${c.pnj} tão mal que vira outra pessoa. A mesa decide que a outra pessoa é melhor.`,
      c => `${c.eu} representa ${c.pnj} em três atos. O terceiro ato é só um gemido, e é o melhor.`,
      c => `${c.eu} imita ${c.pnj} pedindo desculpas. Ninguém acredita, nem na imitação.`,
      c => c.a && `${c.eu} imita o jeito de andar de ${c.ele}. ${c.ele} jura que não anda assim. Anda.`,
      c => c.a && `${c.eu} imita ${c.ele} acordando de manhã. É a imitação mais assustadora da noite.`,
      c => c.a && `${c.eu} imita ${c.ele} na última luta, inclusive o grito. Principalmente o grito.`,
      c => c.inim && `${c.eu} imita ${c.oInim}, grunhido por grunhido, no meio da luta. ${MESA.cap(c.oInim)} parece ofendid${c.artInim}.`
    ],
    porClasse: {
      bardo: c => `${c.eu}, que é ${c.cls} e vive disso, faz ${c.pnj} com figurino, cenário e trilha sonora improvisada.`
    },
    porTraco: {
      'Falo pouco, mas lembro de tudo.': c => `${c.eu}, que quase não fala, imita ${c.pnj} sem dizer uma palavra. É assustadoramente fiel.`
    }
  },
  gabar: {
    n: 'Contar vantagem', tag: 'vantagem', d: 'Exagerar um feito',
    l: [
      c => `${c.eu} conta como derrubou três carniçais com uma colher. Ontem eram dois, e era um garfo.`,
      c => `${c.eu} jura que um dragão fugiu ${c.dele}. Ninguém nunca viu dragão em Vaelmor. "Exatamente", diz ${c.eu}.`,
      c => `${c.eu} mostra uma cicatriz e conta a história dela. A cicatriz é de uma porta de armário, mas a história é ótima.`,
      c => `${c.eu} afirma que nunca errou um golpe na vida. A mesa lembra de pelo menos sete, e começa a contar.`,
      c => `${c.eu} diz que em ${c.regN} já cantam canções sobre ${c.ela}. Alguém pede para ouvir uma. ${c.eu} cantarola qualquer coisa e muda de assunto.`,
      c => `${c.eu} anuncia que vai resolver a próxima luta sozinh${c.o}, e pede que alguém segure a caneca enquanto isso.`,
      c => `${c.eu} conta que já foi chamad${c.o} de ${c.heroi} por um prefeito. O prefeito estava bêbado, mas conta.`,
      c => `${c.eu} lembra que está no nível ${c.nivel}: "Quando vocês chegarem aqui, eu já vou estar contando outra história."`,
      c => c.arma && `${c.eu} exibe a própria arma (${c.arma}) como relíquia de templo e lista sete batalhas que ela "praticamente venceu sozinha".`,
      c => `${c.eu} diz que não sente medo de nada. Um gato pula da janela. ${c.eu} passa a sentir medo de uma coisa.`,
      c => `${c.eu} conta a história de como salvou o grupo. Cada um da mesa lembra de uma versão em que salvou ${c.eu}.`,
      c => `${c.eu} jura que já olhou um Aspecto da Morte nos olhos. "E ele piscou primeiro."`,
      c => `${c.eu} se gaba de ter dormido uma noite inteira em ${c.regN} sem acordar com unhas raspando a porta. Ninguém sabe se é coragem ou surdez.`,
      c => c.h.limiar && `${c.eu} lembra a todos que já morreu e voltou: "Alguém mais aqui tem esse currículo?"`,
      c => (c.h.trevas || 0) >= 3 && `${c.eu} diz, com orgulho duvidoso, que até as trevas têm medo ${c.dele}. As trevas, lá no fundo, acham graça.`
    ],
    porTraco: {
      'Conto histórias exageradas sobre meus feitos.': c => `${c.eu} começa: "Era eu, sozinh${c.o}, contra cem..." ${c.a ? c.ele : 'Alguém'} corrige: "Eram dois." "Dois muito grandes", completa ${c.eu}.`,
      'Fico calmo quando todos entram em pânico.': c => `${c.eu} diz que nunca perde a calma. Para provar, boceja no meio da própria história.`
    },
    porClasse: {
      barbaro: c => `${c.eu} conta que uma vez entrou em fúria contra uma tempestade. "E a tempestade foi embora", diz, muito sério.`,
      bardo: c => `${c.eu} conta que suas canções já fizeram um Inquieto chorar. Não diz se de emoção ou de dor.`,
      mago: c => `${c.eu} recita de memória um capítulo inteiro de grimório. Ninguém pediu. Ninguém consegue interromper.`,
      ladino: c => c.a ? `${c.eu} conta que já roubou a bolsa de um coletor de impostos sem ele perceber. "Inclusive esta", diz, devolvendo uma bolsa a ${c.ele}.` : `${c.eu} conta que já roubou a bolsa de um coletor de impostos sem ele perceber, e mostra a bolsa como troféu.`,
      paladino: c => `${c.eu} recita os próprios feitos em ordem cronológica. Leva o jantar inteiro e a sobremesa.`,
      patrulheiro: c => `${c.eu} diz que rastreou um lobo por três dias. No fim, o lobo se entregou de cansaço.`,
      guerreiro: c => `${c.eu} mostra as cicatrizes uma a uma. A plateia pede intervalo na sétima.`,
      monge: c => `${c.eu} diz que já quebrou uma tábua só com o olhar. A tábua estava podre, mas o olhar foi sincero.`,
      clerigo: c => `${c.eu} afirma que tem conversa direta com os deuses. Os deuses não confirmam nem negam.`,
      druida: c => `${c.eu} conta que já passou uma tarde inteira como urso e que, sinceramente, sente saudade.`,
      feiticeiro: c => `${c.eu} explica que a magia corre no sangue da família. A família, segundo consta, pegou fogo duas vezes.`,
      bruxo: c => `${c.eu} se gaba do patrono: "Tem gente que tem padrinho rico. Eu tenho isso."`
    },
    porRaca: {
      anao: c => `${c.eu} conta que o martelo da família já forjou portões de cidade. Hoje quebra nozes, mas com muita honra.`,
      elfo: c => `${c.eu} lembra que viu três reis nascerem e morrerem, "e nenhum deles contava piada tão mal quanto vocês".`,
      halfling: c => `${c.eu} diz que nunca tira 1 duas vezes seguidas. A sorte de halfling, explica, é coisa de família.`,
      draconato: c => `${c.eu} diz que o sopro da família já derreteu o portão de uma fortaleza. Hoje esquenta sopa, mas com tradição.`,
      gnomo: c => `${c.eu} anuncia que inventou uma engenhoca que acende sozinha. Ela acende. A toalha da mesa também.`,
      meioorc: c => `${c.eu} conta que já caiu numa luta e se levantou na hora, de pura teimosia. "Isso se chama talento", explica.`,
      tiefling: c => `${c.eu} diz que nunca se queimou na vida e encosta a mão na vela para provar. A mão aguenta. A manga, não.`,
      humano: c => `${c.eu} lembra que foram humanos que ergueram os quatro impérios. Alguém lembra o que os quatro impérios fazem. ${c.eu} muda de assunto.`,
      meioelfo: c => `${c.eu} diz que tem o melhor dos dois mundos. Alguém pergunta qual é o melhor do mundo humano. ${c.eu} aponta para a cerveja.`
    }
  },
  culpar: {
    n: 'Pôr a culpa', tag: 'culpa', d: 'A culpa é sempre de alguém', alvo: true, tempero: true,
    l: [
      c => `${c.eu} aponta para ${c.ele}: "A ideia de entrar na cripta foi ${c.deleE}." Não foi. Mas soa muito verdadeiro.`,
      c => `${c.eu} declara que o último fracasso do grupo foi, sem sombra de dúvida, culpa de ${c.ele}. ${c.ele} pede provas. ${c.eu} pede mais uma rodada.`,
      c => `${c.eu} culpa ${c.ele} pela chuva, pela fome e pela Morte ter sido partida. ${c.ele} nega pelo menos a terceira.`,
      c => `${c.eu} conta que foi ${c.ele} quem pisou no galho que acordou o acampamento. ${c.ele} jura que foi um esquilo. O esquilo não está aqui para se defender.`,
      c => `${c.eu} explica, com um mapa desenhado de cerveja na mesa, como tudo, absolutamente tudo, leva até ${c.ele}.`,
      c => `${c.eu} culpa ${c.ele} pela última rolagem ruim: "Você olhou para o dado."`,
      c => `${c.eu} cochicha para a mesa inteira, bem alto, que ${c.ele} sempre some quando a conta chega.`,
      c => `${c.eu} acusa ${c.ele} de ter comido a última ração. ${c.ele} nega com migalhas no queixo.`,
      c => c.combate && `${c.eu} grita no meio da luta: "Se eu cair, a culpa é de ${c.ele}!"`,
      c => `${c.eu} abre um processo informal contra ${c.ele} no tribunal da mesa. A sentença sai rápido: pagar a próxima rodada.`,
      c => `${c.eu} diz que, se um sino dobrar esta noite, já sabe de quem é a culpa. Olha para ${c.ele}. ${c.ele} olha para o teto.`
    ],
    porClasseAlvo: {
      ladino: c => `${c.eu} anuncia que sumiu uma colher. Todos olham para ${c.ele}. ${c.ele} devolve três.`,
      bardo: c => `${c.eu} culpa ${c.ele} pela canção que não sai da cabeça de ninguém há três dias.`,
      feiticeiro: c => `${c.eu} culpa ${c.ele} pelo cheiro de queimado. ${c.ele} diz que não foi. A capa ${c.deleE} ainda está fumegando.`,
      druida: c => `${c.eu} culpa o bicho de estimação de ${c.ele}. ${c.ele} não tem bicho de estimação. Ainda.`
    },
    porDefeitoAlvo: {
      'Minto quando estou com medo.': c => `${c.eu} pergunta a ${c.ele}, olhando nos olhos, se foi ${c.elaE}. ${c.ele} diz que não, rápido demais.`
    }
  },
  apelido: {
    n: 'Dar apelido', tag: 'apelido', d: 'Batizar um colega', alvo: true,
    l: [
      c => `${c.eu} batiza ${c.ele} de "${c.ele} ${c.apelido}". A mesa aprova por aclamação.`,
      c => `${c.eu} anuncia que, daqui em diante, ${c.ele} será conhecid${c.oE} como "${c.ele} ${c.apelido}". ${c.ele} protesta. Tarde demais.`,
      c => `${c.eu} grava "${c.apelido}" na bainha de ${c.ele} com a ponta da faca.`,
      c => `${c.eu} chama ${c.ele} de "${c.apelido}", e o estalajadeiro já anota assim na conta.`,
      c => c.apelidoEu !== c.apelido && `${c.eu} propõe "${c.apelido}" como novo sobrenome de ${c.ele}. ${c.ele} devolve com um para ${c.eu}: "${c.apelidoEu}". Empate técnico.`,
      c => `${c.eu} decide que ${c.ele} merece um nome de guerra: "${c.ele} ${c.apelido}". ${c.ele} finge que não gostou. Gostou.`,
      c => `${c.eu} escreve "${c.ele} ${c.apelido}" no quadro de avisos. No dia seguinte, chegam dois contratos com esse nome.`
    ]
  },
  cantar: {
    n: 'Puxar cantoria', tag: 'cantoria', d: 'Uma canção de taverna',
    l: [
      c => `${c.eu} puxa "${c.cancao}", e a mesa inteira erra a letra junto.`,
      c => `${c.eu} canta "Os Mortos de ${c.local} Não Pagam Aluguel". O refrão é só a palavra "aluguel", repetida com sentimento.`,
      c => c.a && `${c.eu} entoa uma balada sobre a vida de ${c.ele}. ${c.ele} é o vilão da balada.`,
      c => `${c.eu} canta tão desafinad${c.o} que um cão lá fora uiva em solidariedade.`,
      c => c.a && `${c.eu} puxa uma cantoria em roda. ${c.ele} entra no tom errado de propósito, e ninguém consegue terminar de tanto rir.`,
      c => `${c.eu} canta "O Sino que Ninguém Tocou", bem baixinho. Por um instante, ninguém ri. Depois alguém pede outra, mais alegre, por favor.`,
      c => c.a && `${c.eu} improvisa uma rima com o nome de ${c.ele}. A rima é péssima. A mesa pede bis.`,
      c => `${c.eu} começa "${c.cancao}" e esquece a segunda estrofe. Inventa uma. A inventada vira a oficial.`,
      c => `${c.eu} bate na mesa marcando o ritmo de "${c.cancao}". O estalajadeiro bate de volta, marcando a conta.`,
      c => c.combate && `${c.eu} canta um hino de batalha no meio da luta. Os inimigos hesitam, provavelmente de vergonha alheia.`,
      c => `${c.eu} puxa uma canção de ${c.regN} que termina com todo mundo gritando: "${c.expr}"`
    ],
    porClasse: {
      bardo: c => `${c.eu}, ${c.cls} de ofício, faz a mesa inteira cantar o refrão de "${c.cancao}". Até o estalajadeiro. Até o bêbado que dormia no canto.`
    },
    porTraco: {
      'Rio alto nos momentos errados.': c => `${c.eu} começa uma canção triste e cai na gargalhada no verso mais sério. A mesa inteira cai junto.`
    }
  },
  ditado: {
    n: 'Soltar ditado', tag: 'ditado', d: 'A sabedoria popular de onde vocês estão',
    l: [
      c => `${c.eu} solta um ditado de ${c.regN}: "${c.prov}" Ninguém entende, mas todo mundo concorda com a cabeça.`,
      c => `${c.eu} cita a avó: "${c.prov}" A avó, consta, foi enterrada de bruços, por garantia.`,
      c => `${c.eu} fica muito sério e diz: "${c.prov}" Depois espera os aplausos.`,
      c => `${c.eu} inventa um ditado na hora: "${c.provInv}" E jura que é antiquíssimo.`,
      c => c.a && `${c.eu} olha para ${c.ele} e diz: "${c.prov}" ${c.ele} não sabe se foi conselho ou ofensa.`,
      c => `${c.eu} repete o que se diz em ${c.local}: "${c.prov}" Ninguém lá sabe explicar também.`,
      c => c.tr.ideal && c.tr.ideal.length <= 140 && `${c.eu} transforma o próprio ideal em ditado: "${MESA.pontuar(c.tr.ideal, '.')}" Fica comprido demais para ditado, mas a mesa respeita.`
    ],
    porRaca: {
      elfo: c => `${c.eu} cita um provérbio élfico tão antigo que a língua em que foi dito já morreu. Traduz: "${c.prov}"`
    }
  },
  braco: {
    n: 'Queda de braço', tag: 'queda de braço', d: 'Atletismo contra Atletismo', alvo: true,
    l: [
      c => { const r = c.disputa(); return r.empate ? `${c.eu} e ${c.ele} travam numa queda de braço (${r.a} a ${r.b}). Ninguém cede, a mesa range e o estalajadeiro declara empate para salvar os móveis.` : ''; },
      c => { const r = c.disputa(); return r.empate ? '' : `${r.venc} vence ${r.perd} na queda de braço (Atletismo ${r.x} a ${r.y}) e comemora como se tivesse derrubado um ogro.`; },
      c => { const r = c.disputa(); return r.empate || r.dif < 8 ? '' : `${r.venc} vence ${r.perd} na queda de braço tão fácil (${r.x} a ${r.y}) que ${r.perd} jura que estava deixando.`; },
      c => { const r = c.disputa(); return r.empate || r.dif > 2 ? '' : `Queda de braço apertada: ${r.venc} vence ${r.perd} por um fio (${r.x} a ${r.y}). ${r.perd} exige revanche com a outra mão.`; },
      c => { const r = c.disputa(); return r.empate ? '' : `${c.eu} desafia ${c.ele} para uma queda de braço. ${r.venc} vence (${r.x} a ${r.y}), e ${r.perd} passa o resto da noite massageando o pulso e o orgulho.`; }
    ]
  },
  elogio: {
    n: 'Elogio torto', tag: 'elogio torto', d: 'Um elogio que não é bem um elogio', alvo: true,
    l: [
      c => `${c.eu} elogia ${c.ele}: "Você luta muito bem para quem estava de olhos fechados."`,
      c => `${c.eu} diz que ${c.ele} está ótim${c.oE} hoje, "quase não dá para ver que passou a noite no brejo".`,
      c => `${c.eu} elogia a coragem de ${c.ele}: "Pouca gente teria coragem de usar esse chapéu."`,
      c => `${c.eu} admira a pontaria de ${c.ele}: "Acertou em cheio o lugar onde o inimigo estava um segundo antes."`,
      c => `${c.eu} diz que ${c.ele} canta como os anjos. "Anjos resfriados, mas anjos."`,
      c => `${c.eu} elogia a paciência de ${c.ele}: "Ninguém mais aguentaria você por tanto tempo."`,
      c => c.n > 1 && `${c.eu} declara que ${c.ele} é a cabeça mais brilhante do grupo e acrescenta, baixinho: "Somos ${c.nExt}. Não é muita concorrência."`,
      c => `${c.eu} elogia o cheiro de ${c.ele}: "Bem melhor que ontem. Ontem os corvos desviavam."`,
      c => `${c.eu} diz que ${c.ele} tem um rosto marcante, "daqueles que a gente não esquece, por mais que tente".`,
      c => `${c.eu} diz que ${c.ele} é a pessoa mais corajosa que conhece. Depois lembra que conhece pouca gente.`,
      c => `${c.eu} agradece a ${c.ele} por ter salvado a sua vida na última luta. ${c.ele} não lembra disso. ${c.eu} também não, mas achou bonito dizer.`
    ],
    porClasseAlvo: {
      mago: c => `${c.eu} elogia a inteligência de ${c.ele}: "Você sabe três línguas mortas e nenhuma palavra gentil."`,
      clerigo: c => `${c.eu} elogia a fé de ${c.ele}: "É preciso muita fé para cozinhar desse jeito e continuar viv${c.oE}."`,
      guerreiro: c => `${c.eu} elogia os braços de ${c.ele}: "Imagino que tenham ocupado o lugar de outra coisa."`,
      paladino: c => `${c.eu} elogia a honra de ${c.ele}: "Você é tão honest${c.oE} que dá até preguiça."`,
      ladino: c => `${c.eu} elogia as mãos de ${c.ele}: "Leves, ágeis e sempre perto da minha bolsa."`,
      bardo: c => `${c.eu} elogia a voz de ${c.ele}: "Ela tem um poder raro. Esvazia uma estalagem em minutos."`,
      barbaro: c => `${c.eu} elogia a calma de ${c.ele}. É ironia, e ${c.ele} percebe com dois segundos de atraso.`,
      monge: c => `${c.eu} elogia a disciplina de ${c.ele}: "Ninguém mais conseguiria passar fome com tanta elegância."`,
      patrulheiro: c => `${c.eu} elogia o senso de direção de ${c.ele}: "Nunca vi ninguém se perder com tanta certeza."`,
      druida: c => `${c.eu} elogia ${c.ele}: "Você conversa muito bem com árvores. Pena que com gente não."`,
      feiticeiro: c => `${c.eu} elogia o talento natural de ${c.ele}: "Você nasceu com magia. Pena que não nasceu com mira."`,
      bruxo: c => `${c.eu} elogia os contatos de ${c.ele}: "Não é qualquer um que tem um patrono. Ou um credor tão poderoso."`
    }
  },
  superst: {
    n: 'Superstição', tag: 'superstição', d: 'Contra o azar e contra os mortos', tempero: true,
    l: [
      c => `${c.eu} bate três vezes na bainha antes de sentar, "para o morto da cadeira não querer o lugar de volta".`,
      c => `${c.eu} vira a caneca de boca para baixo. Em ${c.regN}, dizem que assim o azar não entra.`,
      c => c.a && `${c.eu} se recusa a sentar de costas para a porta, para a janela e para ${c.ele}.`,
      c => c.a && `${c.eu} joga sal por cima do ombro e acerta o olho de ${c.ele}. "Agora a sorte é sua também."`,
      c => c.a && `${c.eu} conta que dá azar dizer o nome de um morto três vezes. Diz o nome de ${c.ele} três vezes, só por garantia.`,
      c => c.a && `${c.eu} pendura um prego torto na porta do quarto: "Contra Inquieto. E contra ${c.ele}, que ronca."`,
      c => `${c.eu} cospe para o lado antes de falar do sino. A mesa inteira cospe junto, sem saber por quê.`,
      c => `${c.eu} não deixa ninguém contar os corvos do telhado: "Se contar, um deles conta a gente de volta."`,
      c => c.a && `${c.eu} amarra um fio vermelho no pulso de ${c.ele}, "contra mau-olhado e contra dívida de jogo".`,
      c => `${c.eu} enterra uma moeda no chão "para o morto que mora aqui embaixo deixar a gente dormir".`,
      c => `${c.eu} anuncia que sonhou com um sino. Todo mundo para de comer. ${c.eu} esclarece que era um sino de vaca. Todo mundo volta a comer.`,
      c => `${c.eu} dorme com um prego em cada bota, "para o caso de morrer durante a noite e querer passear".`
    ],
    porClasse: {
      clerigo: c => c.a && `${c.eu} benze a mesa, as canecas e, por precaução, ${c.ele}.`,
      paladino: c => c.a && `${c.eu} benze a mesa, as canecas e, por precaução, ${c.ele}.`
    },
    porRaca: {
      halfling: c => c.a && `${c.eu} oferece a ${c.ele} um pouco da sua sorte de halfling. Cobra juros.`
    },
    porTraco: {
      'Rezo antes de cada luta, mesmo duvidando dos deuses.': c => `${c.eu} reza antes de comer, antes de beber e antes de pagar a conta, "que é a luta mais perigosa do dia".`,
      'Durmo de botas, sempre pronto para fugir.': c => `${c.eu} explica que dormir de botas não é mania, é superstição: "Quem tira as botas, os mortos acham que ficou."`
    }
  }
};

/* ---------- Instalação ---------- */
(function instalarMesa() {
  try { if (typeof ACOES2 !== 'undefined' && ACOES2) Object.assign(ACOES2, MESA.acoes()); } catch (e) { MESA._erro(e); }
  try { MESA._envolverRender(); } catch (e) { MESA._erro(e); }
  try { MESA._envolverDescanso(); } catch (e) { MESA._erro(e); }
  try { MESA._ouvirTeclado(); } catch (e) { MESA._erro(e); }
})();
