/* Crônicas de Vaelmor — TRILHA, parte 4: o diretor, as gravações do acervo e os controles.

   O DIRETOR olha o estado depois de cada desenho da tela (e em alguns eventos: chegada de viagem,
   estalagem, descanso) e decide o contexto, nesta ordem de prioridade:
     Serafim > luta (Pilares, luta dura, perdendo, comum) > vitória/derrota (curtas) > tela (menu,
     prólogo, epílogo) > morte recente (luto) > cena (conversa, taverna, corte, viagem, masmorra, luto)
     > masmorra > chegada de viagem / estalagem / templo > viagem em curso > descanso > o lugar
     (cidade em festa ou acuada, templo, ruína, explorar de dia ou de noite).
   Troca com crossfade de 2 a 4 s; mudanças pequenas (abrir uma conversa e fechar) esperam 1,2 s
   para não ficar trocando de música à toa. Combate e Serafim entram na hora.

   O ACERVO (js/musica_acervo.js, de outro módulo): GRAVAÇÃO PRIMEIRO. Se o contexto tem gravação, toca
   uma gravação: do reino atual quando há (campo `reinos`; em explorar, cidade, viagem e taverna o reino
   manda), com a energia certa para a variação (festa, noite, sagrado...), nunca a mesma duas vezes
   seguidas no mesmo contexto, entrando num ponto variado do trecho (campo `entradas`). Acabou a faixa,
   vem outra; às vezes uma ponte curta da música gerada entre as duas. A música gerada (o sintetizador)
   só entra quando o contexto não tem gravação, quando a gravação falha (antes tenta outra) ou quando
   não há como tocar (sem Audio, formato que o navegador não toca). O Serafim é sempre o tema gerado.
   Por http (jogar.bat) a gravação passa pelo mestre (volume, limitador); por file:// o elemento toca
   direto, com o volume dele (lá o createMediaElementSource sairia mudo).

   MOMENTOS FORÇADOS: TRILHA.momento(ctx) força o contexto ctx até TRILHA.momento(null), com crossfade de 3 s,
   acima de tudo (luta, tela, cena), abaixo só do tema do Serafim. É o que o fim do jogo chama nos cinco
   momentos do epílogo: 'epilogo_retorno' (o Serafim volta mais forte), 'epilogo_trombeta' (a trombeta: a
   faixa marcada `abertura`, o shofar, toca primeiro), 'epilogo_leao' (o Leão destrói o dragão),
   'epilogo_juizo' (o juízo) e 'epilogo_mundo_novo' (o mundo novo). Nesses momentos a gravação entra sempre
   do começo, sem ponte gerada; sem gravação própria, valem as do 'epilogo' e, por fim, a receita gerada
   mais próxima. Qualquer outro nome de contexto também serve (devolve o momento em vigor).
       TRILHA.momento('epilogo_trombeta')   TRILHA.momento(null)

   CONTROLES: o botão ♪ no topo (liga e desliga), o volume no menu ☰, e na tela de título um ♪ com
   volume no canto. O crédito da gravação aparece numa linha pequena quando a faixa começa. */
'use strict';

(() => {
  const T = TRILHA, SOM = T.SOM;
  const agoraMs = () => T._agora();
  const temG = () => typeof G !== 'undefined' && G;
  /* a trilha cedeu a saída (TRILHA.ceder) e esta decisão não é das que tocam sempre (Serafim, momento forçado) */
  const prioritaria = d => !!(d && (d.ctx === 'serafim' || d.momento));
  const cala = d => !!T.cedido && !prioritaria(d);

  /* ======================================================================
     DIRETOR
     ====================================================================== */
  const REINO_INTERNO = { vale_putrido: 'ferro', terra_magra: 'ferro', durnhal: 'ferro', sahrim: 'memoria', cinzal: 'memoria', aelvarin: 'vida', planicie_rubra: 'vida', ermo_branco: 'jade', mares_cinzentas: 'veu', brumafunda: 'bruma', limiar: 'limiar' };
  const PALS = ['ferro', 'memoria', 'vida', 'veu', 'jade'];
  /* o que cada receita guarda na chave (variação que pede outra composição; o resto só ajusta) */
  const ESTRUTURA = { explorar: ['noite', 'sagrado', 'alto'], cidade: ['festa', 'grande', 'noite'], masmorra: ['ruina'], descanso: ['fogueira'], conversa: ['triste', 'interior'], combate_duro: ['aspecto'], menu: ['fixa'] };
  /* estratos do núcleo de ambientes (AMB.contexto): descer, subir, entrar. Nome desconhecido cai por semelhança. */
  const ESTRATOS = { subsolo: { motor: 'masmorra' }, abismo: { motor: 'abismo' }, ceu: { motor: 'ceu' }, alto: { motor: 'explorar', var: { alto: 1 } }, interior: { motor: 'conversa', var: { interior: 1 } } };
  const ESTRATO_RE = [[/subsolo|cripta|caverna|por[aã]o|esgoto|mina|t[uú]nel|catacumba/, 'subsolo'], [/abismo|profund|fundo/, 'abismo'], [/c[eé]u|nuvem|celest/, 'ceu'], [/alto|pico|cume|torre|telhado|ameia/, 'alto'], [/interior|casa|sal[aã]o|sala|quarto|dentro/, 'interior']];
  const LUTO_RE = /enterr|velori|funer|luto|m[aá]rtir|covas?\b|t[uú]mul|cemit|sepult|morte d/i;
  const PAPEL_CORTE = ['coletor', 'carrasco', 'pedageiro', 'guarda'];
  const PAPEL_TAVERNA = ['taverneiro', 'bebado', 'menestrel'];
  const PAPEL_TRISTE = ['coveiro', 'viuva', 'doente', 'vazio', 'refugiado', 'condenado', 'enfermeiro'];
  const CIDADE = ['vila', 'cidade', 'porto', 'aldeia', 'palacio'];
  /* os momentos que o fim do jogo força (TRILHA.momento): a receita gerada que serve de reserva, se faltar gravação */
  const MOMENTOS = {
    epilogo_retorno: { motor: 'combate_duro', pal: 'limiar', var: { aspecto: 1 }, intens: 0.95 },
    epilogo_trombeta: { motor: 'epilogo', intens: 0.7 },
    epilogo_leao: { motor: 'epilogo', intens: 0.9 },
    epilogo_juizo: { motor: 'pilares', pal: 'limiar', intens: 0.7 },
    epilogo_mundo_novo: { motor: 'epilogo', intens: 0.35 }
  };

  const D = T.diretor = {
    atual: null, pend: null, pendDesde: 0, timer: 0, contador: 0, stinger: null,
    tocados: typeof WeakSet !== 'undefined' ? new WeakSet() : null, perdendo: false,
    descansoAte: 0, descansoLocal: null, descansoFogo: false, lutoAte: 0, mortos: -1, historico: [], momentoAtual: null,

    palDe(reg) {
      if (!reg) return 'bruma';
      if (reg === 'brumafunda') return 'bruma';
      if (reg === 'limiar') return 'limiar';
      let r = null;
      try { r = typeof FUNDOS !== 'undefined' && FUNDOS.reinoDe ? FUNDOS.reinoDe(reg) : null; } catch (e) { r = null; }
      if (r && PALS.includes(r.id)) return r.id;
      return REINO_INTERNO[reg] || 'bruma';
    },
    /* o estrato onde o grupo está (AMB.contexto, js/mundo_nucleo.js). Os padrões 'explorar'/'viagem' do núcleo
       ficam com o diretor (que sabe de noite, festa, ruína); só vale se o AMB estiver no lugar do grupo. */
    estrato() {
      if (typeof AMB === 'undefined' || !AMB || typeof AMB.contexto !== 'function' || !temG()) return null;
      let nome = null, sub = false;
      try {
        const aqui = typeof AMB.aqui === 'function' ? AMB.aqui() : null, lug = 'lug:' + G.local;
        if (aqui && aqui !== lug && String(aqui).indexOf(lug + '/') !== 0) return null;
        sub = !!aqui && aqui !== lug;
        const c = AMB.contexto();
        nome = typeof c === 'string' ? c : c && (c.contexto || c.musica || c.estrato || c.id);
      } catch (e) { return null; }
      nome = String(nome || '').toLowerCase();
      if (!nome || nome === 'explorar' || nome === 'viagem') return null;
      if (!ESTRATOS[nome] && !T.RECEITAS[nome]) { const r = ESTRATO_RE.find(([re]) => re.test(nome)); nome = r ? r[1] : ''; }
      if (ESTRATOS[nome]) { const e = ESTRATOS[nome]; return D._d(nome, { motor: e.motor, var: Object.assign({}, e.var || {}) }); }
      /* no próprio lugar, cidade e masmorra são o que o diretor já calcula (com festa, noite, ruína) */
      if (!sub && (nome === 'cidade' || nome === 'masmorra')) return null;
      if (nome === 'cidade') { const d = D._lugar(LOCAIS[G.local]); return d.ctx === 'cidade' ? d : D._d('cidade'); }
      if (T.RECEITAS[nome] && !['serafim', 'vitoria', 'derrota'].includes(nome)) return D._d(nome);
      return null;
    },
    hora() { try { return typeof FUNDOS !== 'undefined' && FUNDOS.hora && temG() ? FUNDOS.hora(G.dia) : 'dia'; } catch (e) { return 'dia'; } },
    /* vila "ameaçada": região podre, em ruína ou em guerra, o sino alto, ou o lugar marcado */
    ameacada(L) {
      if (!L) return true;
      if (['vale_putrido', 'cinzal', 'limiar'].includes(L.reg)) return true;
      if ((G.sino || 0) >= 7) return true;
      if (L.reg === 'planicie_rubra' && !L.capital && L.tipo !== 'cidade') return true;
      if (L.ameacada || L.sitiada || L.queimada) return true;
      return false;
    },
    /* a região de onde o grupo está agora (no caminho: o último trecho; na masmorra: o lugar dela) */
    regAgora() {
      if (!temG()) return null;
      if (G.masmorra && G.masmorra.local && LOCAIS[G.masmorra.local]) return LOCAIS[G.masmorra.local].reg;
      if (G.viagem && Array.isArray(G.viagem.diario)) { const u = G.viagem.diario.slice().reverse().find(e => e.tipo === 'trecho' || e.tipo === 'campo'); if (u && u.reg) return u.reg; }
      const L = LOCAIS[G.local];
      return L ? L.reg : null;
    },
    ndNum(nd) { try { return typeof U !== 'undefined' && U.ndNum ? U.ndNum(nd) : +nd || 0; } catch (e) { return 0; } },
    pvMax(e) { try { return typeof CB !== 'undefined' && CB.pvMax ? CB.pvMax(e) : e.pvMax || 1; } catch (e2) { return 1; } },

    /* monta a decisão: d = { ctx, motor, pal, reg, var, intens, prioridade, imediato } (a chave é calculada) */
    _d(ctx, extra = {}) {
      const reg = extra.reg !== undefined ? extra.reg : D.regAgora();
      const d = Object.assign({ ctx, motor: ctx, reg, pal: extra.pal || D.palDe(reg), var: {}, intens: 0.3, prioridade: 1 }, extra);
      const est = (ESTRUTURA[d.motor] || []).filter(k => d.var[k]).sort().join(',');
      d.chave = [d.motor, d.pal, est].join('|');
      return d;
    },
    decidir() {
      /* o momento forçado (TRILHA.momento) vale sobre tudo, menos a luta com o Serafim */
      if (D.momentoAtual) {
        const ser = temG() && G.combate ? D._serafim(G.combate) : null;
        return ser || D._momento(D.momentoAtual);
      }
      const tela = typeof UI !== 'undefined' ? UI.tela : 'titulo';
      /* o prólogo vem antes da crônica existir (G nulo): a página diz a região */
      if (tela === 'prologo') {
        let reg = 'brumafunda';
        try { const p = PROLOGO.PAGINAS[PROLOGO.pag]; if (p && p.fundo && p.fundo.reg) reg = p.fundo.reg; } catch (e) { /* nada */ }
        return D._d('menu', { reg, var: { fixa: 1 }, prioridade: 2, tela: 1 });
      }
      if (!temG() || ['titulo', 'criacao', 'grupo_inicial'].includes(tela)) return D._d('menu', { pal: 'bruma', reg: 'brumafunda', prioridade: 2, tela: 1 });
      if (tela === 'final') return G.final === '_todos_mortos' ? D._d('luto', { prioridade: 2, tela: 1 }) : D._d('epilogo', { prioridade: 2, tela: 1 });
      const st = G.combate;
      if (st) {
        const r = D._combate(st);
        if (r) return r;
      }
      return D._semCombate();
    },
    /* a luta com o Serafim (e as cabeças dele): o tema gerado, com a intensidade pelo PV que falta */
    _serafim(st) {
      const inim = st && Array.isArray(st.inim) ? st.inim : [];
      const ser = st && !st.fim ? inim.find(m => m && (m.id === 'serafim' || /^ser_/.test(m.id || ''))) : null;
      if (!ser) return null;
      const vivos = inim.filter(m => m && (m.id === 'serafim' || /^ser_/.test(m.id || '')));
      const pv = vivos.reduce((s, m) => s + Math.max(0, m.pv), 0), max = vivos.reduce((s, m) => s + D.pvMax(m), 0) || 1;
      return D._d('serafim', { pal: 'limiar', intens: Math.max(0.15, Math.min(1, 1 - pv / max + 0.1 * (st.rodada > 3 ? 1 : 0))), prioridade: 5, imediato: true });
    },
    /* um momento forçado: o contexto pedido, com a receita gerada mais próxima como reserva */
    _momento(ctx) {
      const m = MOMENTOS[ctx] || {}, motor = m.motor || (T.RECEITAS && T.RECEITAS[ctx] ? ctx : 'epilogo');
      const extra = { motor, var: Object.assign({}, m.var || {}), intens: m.intens !== undefined ? m.intens : 0.6, prioridade: 4.5, imediato: true, fade: 3, momento: true };
      if (m.pal) extra.pal = m.pal;
      return D._d(ctx, extra);
    },
    _combate(st) {
      const inim = Array.isArray(st.inim) ? st.inim : [];
      const ser = D._serafim(st);
      if (ser) return ser;
      if (st.fim === 'vitoria' || st.fim === 'derrota') {
        if (D.tocados && !D.tocados.has(st)) return D._d(st.fim, { prioridade: 3, imediato: true, marcar: st, chaveUnica: ++D.contador });
        return null;
      }
      if (st.fim) return null;
      if (D._st !== st) { D._st = st; D.perdendo = false; }
      const vivos = inim.filter(m => m && m.pv > 0 && !m.invocado && m.lado !== 'alia');
      const herois = (st.herois || []).map(id => (typeof H !== 'undefined' ? H.porId(id) : null)).filter(Boolean);
      let pv = 0, pvm = 0, caidos = 0;
      for (const h of herois) { const mx = (typeof H !== 'undefined' && H.pvMax ? H.pvMax(h) : h.pvMax) || 1; pv += Math.max(0, h.pv); pvm += mx; if (h.pv <= 0) caidos++; }
      const frac = pvm ? pv / pvm : 1;
      const metade = herois.length > 1 && caidos * 2 >= herois.length;
      if (!D.perdendo && (frac < 0.33 || metade)) D.perdendo = true;
      else if (D.perdendo && frac > 0.45 && !metade) D.perdendo = false;
      const nivel = herois.length ? herois.reduce((s, h) => s + (h.nivel || 1), 0) / herois.length : 1;
      const nd = vivos.reduce((s, m) => Math.max(s, D.ndNum(m.nd)), 0);
      const imp = vivos.find(m => m.tipo === 'imperador');
      const asp = vivos.some(m => m.tipo === 'aspecto');
      const chefe = vivos.some(m => m.chefe);
      const alvo = vivos.filter(m => m.chefe || m.tipo === 'aspecto' || m.tipo === 'imperador');
      const base = alvo.length ? alvo : inim.filter(m => m && !m.invocado && m.lado !== 'alia');
      const ePv = base.reduce((s, m) => s + Math.max(0, m.pv), 0), ePvm = base.reduce((s, m) => s + D.pvMax(m), 0) || 1;
      const perdeu = 1 - ePv / ePvm;
      if (imp) {
        const id = String(imp.id || ''), pal = PALS.find(p => id.includes(p)) || (/morwenna|veu/.test(id) ? 'veu' : D.palDe(D.regAgora()));
        return D._d('pilares', { pal, intens: Math.min(1, 0.3 + perdeu * 0.6 + (D.perdendo ? 0.2 : 0)), prioridade: 4, imediato: true });
      }
      if (chefe || asp || nd >= Math.max(5, nivel + 2)) return D._d('combate_duro', { var: { aspecto: asp ? 1 : 0 }, intens: Math.min(1, 0.25 + perdeu * 0.6 + (D.perdendo ? 0.2 : 0) + (st.rodada > 4 ? 0.1 : 0)), prioridade: 4, imediato: true });
      return D._d(D.perdendo ? 'combate_perdendo' : 'combate', { motor: 'combate', var: { perdendo: D.perdendo ? 1 : 0 }, intens: Math.min(1, 0.3 + (1 - frac) * 0.5 + perdeu * 0.2), prioridade: 4, imediato: true });
    },
    _semCombate() {
      const L = LOCAIS[G.local], agora = agoraMs();
      const topo = typeof UI !== 'undefined' && UI.modais && UI.modais.length ? UI.modais[UI.modais.length - 1] : null;
      if (topo && (topo.k === 'limiar' || topo.t === 'Morto' || topo.t === 'O Limiar')) return D._d('luto', { var: { triste: 1 } });
      if (G.cena) { const c = D._cena(G.cena, L); if (c) return c; }
      if (D.lutoAte > agora) return D._d('luto');
      if (G.masmorra && !G.masmorra.pausa) { const ML = LOCAIS[G.masmorra.local] || L; return D._d('masmorra', { var: { ruina: ML && ML.tipo === 'ruina' ? 1 : 0 } }); }
      if (topo && topo._trilha === 'chegada' && topo._viagem) return D._chegada(topo._viagem);
      if (topo && (topo._trilha === 'taverna' || topo.dlg)) {
        const tav = L && (L.serv || []).includes('taverna') && !D.ameacada(L);
        if (topo._trilha === 'taverna' || tav) return tav ? D._d('taverna') : D._d('conversa');
        return D._d('conversa');
      }
      if (topo && topo._trilha === 'templo') return D._d('explorar', { var: { sagrado: 1, noite: D.hora() === 'noite' ? 1 : 0 } });
      if (G.viagem) return D._d('viagem');
      if (D.descansoAte > agora && D.descansoLocal === G.local) return D._d('descanso', { var: { fogueira: D.descansoFogo ? 1 : 0 } });
      const es = D.estrato();
      if (es) return es;
      return D._lugar(L);
    },
    _cena(cn, L) {
      const id = String(cn.id || ''), def = (typeof C !== 'undefined' && C.cenas && C.cenas[id]) || {};
      const pedido = def.trilha || def.musica;
      if (pedido && T.RECEITAS[pedido === 'combate_perdendo' ? 'combate' : pedido]) return D._d(pedido, pedido === 'combate_perdendo' ? { motor: 'combate', var: { perdendo: 1 } } : {});
      if (/^_dlg_/.test(id)) {
        const papel = def.dlg && def.dlg.p ? def.dlg.p.papel : '';
        if (PAPEL_TAVERNA.includes(papel) && L && (L.serv || []).includes('taverna') && !D.ameacada(L)) return D._d('taverna');
        if (PAPEL_CORTE.includes(papel)) return D._d('corte');
        return D._d('conversa', { var: { triste: PAPEL_TRISTE.includes(papel) ? 1 : 0 } });
      }
      if (cn.origem === 'masmorra' || /^_sala_|^_chefe_/.test(id)) return D._d('masmorra', { var: { ruina: L && L.tipo === 'ruina' ? 1 : 0 } });
      if (/^_enc_|^_acamp_/.test(id)) return D._d('corte');
      if ((cn.origem === 'viagem' || cn.origem === 'parada' || /^_par_/.test(id)) && G.viagem) return D._d('viagem');
      if (/^ser_(epilogo|queda)/.test(id)) return D._d('epilogo');
      if (/^ser_/.test(id)) return D._d('luto', { var: { triste: 1 } });
      if (LUTO_RE.test(id) || LUTO_RE.test(String(def.t || '')) || (def.fundo && def.fundo.tipo === 'cemiterio')) return D._d('luto');
      if (/^(i|a)_/.test(id)) return D._d('corte');
      return D._d('conversa');
    },
    /* a chegada: a etapa escolhida na faixa (UI.viaSel) dá a região da música */
    _chegada(v) {
      const ps = (v.diario || []).filter(e => ['trecho', 'parada', 'campo'].includes(e.tipo));
      const todos = ps.concat([{ tipo: 'chegada', local: G.local }]);
      let i = typeof UI !== 'undefined' ? UI.viaSel : null; if (typeof i !== 'number' || !(i >= 0 && i < todos.length)) i = todos.length - 1;
      const e = todos[i] || {};
      const reg = e.reg || (e.local && LOCAIS[e.local] ? LOCAIS[e.local].reg : D.regAgora());
      return D._d('viagem', { reg });
    },
    _lugar(L) {
      if (!L) return D._d('explorar');
      const noite = D.hora() === 'noite' ? 1 : 0, tipo = L.tipo;
      if (tipo === 'ruina' || tipo === 'masmorra') return D._d('masmorra', { reg: L.reg, var: { ruina: 1 } });
      if (CIDADE.includes(tipo) || L.capital) { const ameaca = D.ameacada(L); return D._d('cidade', { reg: L.reg, var: { festa: !ameaca && !noite ? 1 : 0, grande: L.capital || tipo === 'palacio' || tipo === 'cidade' ? 1 : 0, noite } }); }
      if (tipo === 'templo' || tipo === 'santuario') return D._d('explorar', { reg: L.reg, var: { sagrado: 1, noite } });
      return D._d('explorar', { reg: L.reg, var: { noite } });
    },

    /* ---------- decidir e tocar ---------- */
    aposRender() {
      if (T.ui) T.ui.aposRender();
      D.observar();
      if (T.S) D.avaliar();
    },
    observar() {
      if (!temG()) { D.mortos = -1; return; }
      const n = (G.mortos || []).length;
      if (D.mortos >= 0 && n > D.mortos) D.lutoAte = agoraMs() + 75000;
      D.mortos = n;
      if (D.descansoLocal && G.local !== D.descansoLocal) D.descansoAte = 0;
    },
    avaliar(forcar) {
      if (!T.S || !T.ctx) return;
      let d;
      try { d = D.decidir(); } catch (e) { T._erro(e); return; }
      if (!d) return;
      if (d.chaveUnica) d.chave += '#' + d.chaveUnica;
      /* a vinheta curta (vitória, derrota) termina antes de qualquer coisa que não seja luta */
      if (D.stinger && !D.stinger.morto && !D.stinger.avisou && d.prioridade < 4 && d.chave !== (D.atual && D.atual.chave)) return;
      const a = D.atual;
      if (a && a.chave === d.chave) {
        D.pend = null; D.atual = Object.assign(d, { desde: a.desde });
        if (T.acervo && T.acervo.tocando()) T.acervo.contexto(d);
        else if (T.atual && !T.atual.parando) T.atual.ajustar({ var: d.var, intens: d.intens });
        else if (!T.atual && !cala(d)) D.trocar(d, 2);
        return;
      }
      const agora = agoraMs();
      const imediato = forcar || d.imediato || !a || (a.prioridade >= 3 && d.prioridade < 3) || d.tela !== a.tela;
      if (!imediato) {
        if (!D.pend || D.pend.chave !== d.chave) { D.pend = d; D.pendDesde = agora; D._depois(1300); return; }
        if (agora - D.pendDesde < 1150) { D._depois(1300 - (agora - D.pendDesde)); return; }
      }
      D.trocar(d);
    },
    _depois(ms) { if (D.timer) clearTimeout(D.timer); D.timer = setTimeout(() => { D.timer = 0; try { D.avaliar(); } catch (e) { T._erro(e); } }, Math.max(50, ms)); },
    semente(d) { return SOM.hash([temG() ? G.id || G.nome : 'menu', d.chave, ++D.contador, Math.floor(Date.now() / 60000)].join('|')); },
    trocar(d, fadeForcado) {
      D.pend = null;
      const ant = D.atual;
      D.atual = Object.assign(d, { desde: agoraMs() });
      if (d.marcar && D.tocados) D.tocados.add(d.marcar);
      D.historico.push(d.ctx + '·' + d.pal); if (D.historico.length > 40) D.historico.shift();
      const fade = fadeForcado || d.fade || (d.prioridade >= 4 || (ant && ant.prioridade >= 4) ? 2 : d.ctx === 'vitoria' || d.ctx === 'derrota' ? 1.5 : d.motor === 'viagem' && ant && ant.motor === 'viagem' ? 4 : 3);
      D.stinger = null;
      /* cedido: o diretor guarda a decisão, mas não toca nada (e cala o que vinha de um momento prioritário) */
      if (cala(d)) { if (T.acervo) { T.acervo.trocaEm = 0; T.acervo.soltar(1.5); } T.parar(1.5); return; }
      if (T.acervo && T.acervo.assumir(d, fade)) return;
      D.procedural(d, fade);
    },
    procedural(d, fade = 3) {
      if (cala(d)) return null;
      const m = T.tocar(d.motor, { chave: d.chave, pal: d.pal, reg: d.reg, var: d.var, intens: d.intens, fade, semente: D.semente(d) });
      if (m && (d.ctx === 'vitoria' || d.ctx === 'derrota')) { D.stinger = m; m.aoFim = () => { if (D.stinger === m) D.stinger = null; if (D.atual === d) D.atual = null; D.avaliar(true); }; }
      return m;
    },
    /* eventos que a tela não mostra no estado: descanso */
    descansar(seg, fogo) { if (!temG()) return; D.descansoAte = agoraMs() + seg * 1000; D.descansoLocal = G.local; D.descansoFogo = !!fogo; D.avaliar(); }
  };

  /* TRILHA.ceder(on): com on = true a trilha cede a saída (ao Menestrel, o player do YouTube): o diretor segue
     decidindo (TRILHA.diretor.atual em dia), mas o som faz fade-out em 1,5 s e fica mudo: a gravação pausa e
     nenhum motor gerado começa. Com on = false volta o contexto atual, com fade-in (a mesma gravação, do ponto
     onde parou, se ela ainda serve; senão outra). O Serafim e os momentos forçados ignoram o ceder e tocam
     sempre: TRILHA.prioritario() diz quando é o caso (o Menestrel se recolhe). Volume e mudo salvos não mudam.
     O estado fica em TRILHA.cedido. */
  T.cedido = false;
  T.prioritario = () => prioritaria(D.atual);
  T.ceder = on => {
    const v = !!on;
    if (v === T.cedido) return T.cedido;
    T.cedido = v;
    D.pend = null;
    if (v) {
      if (!cala(D.atual)) return true;  /* Serafim ou momento: segue tocando */
      A.trocaEm = 0;
      A.ceder(1.5);
      T.parar(1.5);
      if (D.stinger && D.stinger.parar) D.stinger = null;
      return true;
    }
    if (A.voltar(2)) return false;
    /* não havia gravação pausada que sirva: o contexto atual começa de novo, com fade-in */
    if (D.atual && !prioritaria(D.atual) && !(T.atual && !T.atual.parando)) { D.atual = null; }
    try { D.avaliar(true); } catch (e) { T._erro(e); }
    return false;
  };

  /* TRILHA.momento(ctx): força o contexto ctx (por exemplo 'epilogo_trombeta') até TRILHA.momento(null).
     Troca com crossfade; só a luta com o Serafim passa por cima. Devolve o momento em vigor (ou null). */
  T.momento = ctx => {
    const novo = ctx ? String(ctx) : null;
    if (novo === D.momentoAtual) return D.momentoAtual;
    D.momentoAtual = novo; D.pend = null;
    if (D.stinger) D.stinger = null;
    try { D.avaliar(true); } catch (e) { T._erro(e); }
    return D.momentoAtual;
  };

  /* ---------- ganchos nos eventos (sem mexer nos arquivos da interface) ---------- */
  const envolver = (obj, nome, depois) => {
    if (!obj || typeof obj[nome] !== 'function' || obj[nome]._trilha) return;
    const f = obj[nome];
    const w = function () {
      const n0 = typeof UI !== 'undefined' && UI.modais ? UI.modais.length : 0;
      const r = f.apply(this, arguments);
      try { depois.call(this, n0, arguments, r); } catch (e) { T._erro(e); }
      return r;
    };
    w._trilha = true; obj[nome] = w;
  };
  const etiquetar = (n0, et, extra, filtro) => { if (typeof UI === 'undefined' || !UI.modais) return; for (const m of UI.modais.slice(n0)) if (m && typeof m === 'object' && (!filtro || filtro(m))) Object.assign(m, { _trilha: et }, extra || {}); D.avaliar(); };
  const ligarGanchos = () => {
    /* a janela da chegada é a larga e travada que a VIAGEM.chegar abre (as cenas da chegada não entram) */
    if (typeof VIAGEM !== 'undefined') envolver(VIAGEM, 'chegar', function (n0) { const v = typeof VIAGEM !== 'undefined' ? VIAGEM._ultima : null; if (v && temG() && !G.viagem) etiquetar(n0, 'chegada', { _viagem: v }, m => m.k === 'largo' && m.travado && typeof m.html === 'function'); });
    if (typeof SERV !== 'undefined') {
      envolver(SERV, 'estalagem', n0 => etiquetar(n0, 'taverna'));
      envolver(SERV, 'rumores', n0 => etiquetar(n0, 'taverna'));
      envolver(SERV, 'templo', n0 => etiquetar(n0, 'templo'));
      envolver(SERV, 'pousar', () => { if (temG() && !G.cena && !G.combate) D.descansar(70, false); });
    }
    if (typeof ACOES !== 'undefined') {
      envolver(ACOES, 'descanso_curto', () => { if (temG() && !G.cena && !G.combate) { const L = LOCAIS[G.local]; D.descansar(50, !(L && (L.serv || []).includes('taverna'))); } });
      envolver(ACOES, 'acampar', () => { if (temG() && !G.cena && !G.combate) D.descansar(80, true); });
      envolver(ACOES, 'viagem_entrar', (n0, args) => { if (args && args[0] === 'curto' && temG() && !G.cena && !G.combate) D.descansar(40, false); });
    }
    if (typeof UI !== 'undefined' && typeof UI.menu === 'function' && !UI.menu._trilha) {
      /* o menu ☰ ganha o bloco da música (o html vira função para o rótulo acompanhar o estado) */
      const menu = UI.menu;
      UI.menu = function () {
        const modal = UI.modal;
        UI.modal = function (m) { UI.modal = modal; if (m && typeof m.html === 'string' && T.ui) { const base = m.html; m.html = () => T.ui.injetarMenu(base); } return modal.apply(UI, arguments); };
        try { return menu.apply(UI, arguments); } finally { UI.modal = modal; }
      };
      UI.menu._trilha = true;
    }
  };
  ligarGanchos();

  /* ======================================================================
     ACERVO: gravações reais (domínio público, CC0 e CC BY), sempre primeiro
     ====================================================================== */
  const ALVO_ENERGIA = { subsolo: 0.3, abismo: 0.35, ceu: 0.2, alto: 0.3, interior: 0.25, explorar: 0.3, cidade: 0.55, taverna: 0.55, conversa: 0.25, corte: 0.35, viagem: 0.45, masmorra: 0.35, descanso: 0.15, luto: 0.2, combate: 0.75, combate_perdendo: 0.85, combate_duro: 0.9, pilares: 0.95, vitoria: 0.7, derrota: 0.3, menu: 0.4, epilogo: 0.5, epilogo_retorno: 0.95, epilogo_trombeta: 0.7, epilogo_leao: 0.9, epilogo_juizo: 0.75, epilogo_mundo_novo: 0.3 };
  const PARENTES = { corte: ['conversa'], combate_perdendo: ['combate'], descanso: ['luto'], subsolo: ['masmorra'], abismo: ['masmorra'], ceu: ['explorar'], alto: ['explorar'], interior: ['conversa'], epilogo_retorno: ['epilogo'], epilogo_trombeta: ['epilogo'], epilogo_leao: ['epilogo'], epilogo_juizo: ['epilogo'], epilogo_mundo_novo: ['epilogo'] };
  /* contextos que entram sempre do começo do trecho e sem ponte gerada: as vinhetas e os momentos do epílogo */
  const solene = ctx => /^epilogo/.test(ctx || '');
  const fixa = ctx => ctx === 'vitoria' || ctx === 'derrota' || solene(ctx);
  /* contextos em que o reino manda: faixa de outro reino só toca se não houver do reino nem universal */
  const REGIONAIS = ['explorar', 'cidade', 'viagem', 'taverna', 'alto', 'ceu'];
  const MIME = { ogg: 'audio/ogg; codecs="vorbis"', oga: 'audio/ogg', opus: 'audio/ogg; codecs="opus"', mp3: 'audio/mpeg', wav: 'audio/wav', flac: 'audio/flac', m4a: 'audio/mp4' };
  const idDe = it => (it && (it.id || it.arquivo)) || '';
  const reinosDe = it => (it && Array.isArray(it.reinos) && it.reinos.length ? it.reinos : null);
  const A = T.acervo = {
    /* as faixas chegam niveladas a -23 LUFS; a música gerada soa uns 4 dB acima, então a gravação sobe um pouco */
    NIVEL: 1.5, faixa: null, saindo: [], ruins: new Set(), recentes: [], ultimo: {}, trocaEm: 0, existentes: null, verificando: false, credAtual: '', falhas: 0,
    /* ponte: depois de uma faixa, às vezes a música gerada toca um pouco antes da próxima gravação */
    PONTE: { chance: 0.25, min: 15, max: 30 },
    /* ponto de entrada: sobra pelo menos isto do trecho (s); e uma parte das vezes entra do começo */
    SOBRA_MIN: 90, DO_INICIO: 0.3,
    _formatos: {},
    lista() {
      try {
        if (typeof MUSICA_ACERVO === 'undefined' || !Array.isArray(MUSICA_ACERVO) || !MUSICA_ACERVO.length) return [];
        return MUSICA_ACERVO;
      } catch (e) { return []; }
    },
    /* desligado: só a música gerada (testes, ou quem preferir) */
    desligado: false,
    disponivel() { return !A.desligado && A.lista().length > 0 && typeof Audio !== 'undefined'; },
    arquivo(it) { const a = String(it.arquivo || ''); return /[\\/]/.test(a) ? a : 'assets/musica/' + a; },
    /* o navegador toca este formato? (Ogg Vorbis não toca em todo lugar; sem como tocar, vai a música gerada) */
    formatoOk(it) {
      const m = String(it.arquivo || '').match(/\.([a-z0-9]+)(?:[?#].*)?$/i), tipo = m ? MIME[m[1].toLowerCase()] : null;
      if (!tipo) return true;
      if (!(tipo in A._formatos)) {
        let r = 'maybe';
        try { const a = new Audio(); if (a && typeof a.canPlayType === 'function') r = a.canPlayType(tipo); } catch (e) { r = ''; }
        A._formatos[tipo] = r !== '' && r !== 'no';
      }
      return A._formatos[tipo];
    },
    porContexto(ctx) {
      let l = [];
      try { l = typeof MUSICA_ACERVO_util !== 'undefined' && MUSICA_ACERVO_util && typeof MUSICA_ACERVO_util.porContexto === 'function' ? MUSICA_ACERVO_util.porContexto(ctx) || [] : A.lista().filter(it => Array.isArray(it.contextos) && it.contextos.includes(ctx)); } catch (e) { l = []; }
      const naPasta = it => /^assets\/musica\//.test(A.arquivo(it));
      return (Array.isArray(l) ? l : []).filter(it => it && it.arquivo && !A.ruins.has(idDe(it)) && it.ok !== false && it.ausente !== true && A.formatoOk(it) && (!A.existentes || !naPasta(it) || A.existentes.has(decodeURIComponent(String(it.arquivo).split(/[\\/]/).pop()))));
    },
    faixasDe(ctx) { let l = A.porContexto(ctx); if (!l.length) for (const p of PARENTES[ctx] || []) { l = A.porContexto(p); if (l.length) break; } return l; },
    /* por http, a listagem da pasta diz quais arquivos existem (evita pedir o que não está lá) */
    verificar() {
      if (A.existentes || A.verificando || !A.disponivel()) return;
      if (typeof location === 'undefined' || !/^https?:$/.test(location.protocol) || typeof fetch !== 'function') return;
      /* só pede a listagem se alguma faixa mora em assets/musica/ (a pasta do acervo) */
      if (!A.lista().some(it => it && it.arquivo && /^assets\/musica\//.test(A.arquivo(it)))) return;
      A.verificando = true;
      fetch('assets/musica/', { cache: 'no-store' }).then(r => (r.ok ? r.text() : '')).then(txt => {
        const s = new Set();
        for (const m of String(txt).matchAll(/href="([^"?#]+)"/gi)) { try { s.add(decodeURIComponent(m[1].split('/').filter(Boolean).pop() || '')); } catch (e) { /* nada */ } }
        if (s.size) A.existentes = s;
      }).catch(() => { /* sem listagem: confia na lista */ });
    },
    http() { return typeof location !== 'undefined' && /^https?:$/.test(location.protocol); },
    tocando() { return !!(A.faixa && A.faixa.estado !== 'saindo'); },
    ativo() { return !!A.faixa || A.saindo.length > 0; },
    /* a energia que o momento pede: a base do contexto, ajustada pela variação e pela intensidade da luta */
    alvoEnergia(ctx, d) {
      let a = ALVO_ENERGIA[ctx] !== undefined ? ALVO_ENERGIA[ctx] : 0.5;
      const v = (d && d.var) || {};
      if (ctx === 'cidade') a = v.festa ? (v.grande ? 0.7 : 0.62) : v.noite ? 0.25 : 0.4;
      else if (ctx === 'explorar') a = v.noite ? 0.18 : v.sagrado ? 0.2 : v.alto ? 0.4 : 0.32;
      else if (ctx === 'conversa' && v.triste) a = 0.15;
      else if (ctx === 'descanso' && v.fogueira) a = 0.2;
      if ((/^combate/.test(ctx) || ctx === 'pilares') && d && typeof d.intens === 'number') a = Math.max(0, Math.min(1, a + (d.intens - 0.5) * 0.2));
      return a;
    },
    /* quanto a faixa combina com o reino do momento (1 = do reino; universal e de outro reino valem menos) */
    pesoReino(it, pal, ctx, temReino, temUniv) {
      const rs = reinosDe(it), regional = REGIONAIS.includes(ctx);
      if (!pal) return 1;
      if (!rs) return temReino ? (regional ? 0.15 : 0.3) : 1;
      if (rs.includes(pal)) return 1;
      return temReino || temUniv ? (regional ? 0 : 0.06) : 1;
    },
    /* escolhe a gravação: reino, energia, sem repetir a última do contexto nem a que está tocando, e longe das recentes */
    escolher(ctx, d, primeira) {
      let l = A.faixasDe(ctx); if (!l.length) return null;
      const ab = l.filter(it => it.abertura);
      if (ab.length) { if (primeira) return ab[Math.floor(Math.random() * ab.length)]; if (ab.length < l.length) l = l.filter(it => !it.abertura); }
      const pal = d && d.pal, alvo = A.alvoEnergia(ctx, d);
      const ult = A.ultimo[ctx] || null, agora = A.faixa && A.faixa.it;
      const repete = it => it === agora || (ult && (idDe(it) === ult.id || (it.arquivo && it.arquivo === ult.arquivo && l.some(x => x.arquivo !== it.arquivo))));
      let cand = l.filter(it => !repete(it));
      if (!cand.length) cand = l.filter(it => it !== agora);
      if (!cand.length) cand = l;
      const temReino = !!pal && cand.some(it => reinosDe(it) && reinosDe(it).includes(pal)), temUniv = cand.some(it => !reinosDe(it));
      const pesos = cand.map(it => A.pesoReino(it, pal, ctx, temReino, temUniv) * (A.recentes.includes(idDe(it)) ? 0.2 : 1) / (0.15 + Math.abs((+it.energia || 0.5) - alvo)));
      const soma = pesos.reduce((a, b) => a + b, 0);
      if (!(soma > 0)) return cand[Math.floor(Math.random() * cand.length)];
      let x = Math.random() * soma;
      for (let i = 0; i < cand.length; i++) { x -= pesos[i]; if (x <= 0 && pesos[i] > 0) return cand[i]; }
      for (let i = cand.length - 1; i >= 0; i--) if (pesos[i] > 0) return cand[i];
      return cand[cand.length - 1];
    },
    /* onde a faixa começa: dentro de [inicio, fim], de preferência num dos pontos de entrada (começo de frase) */
    entrada(it, d) {
      const ini = Math.max(0, +it.inicio || 0), dur = +it.duracao || 0, fim = +it.fim > ini ? +it.fim : dur;
      /* a vinheta de vitória entra no clímax da faixa (calculado pelo pipeline), se houver */
      if (d && d.ctx === 'vitoria' && typeof it.climax === 'number' && it.climax >= ini && it.climax < fim - 8) return it.climax;
      if (!(fim > ini) || (d && fixa(d.ctx))) return ini;
      const max = fim - Math.min(fim - ini, Math.max(A.SOBRA_MIN, (fim - ini) * 0.35));
      if (max <= ini + 5 || Math.random() < A.DO_INICIO) return ini;
      const es = (Array.isArray(it.entradas) ? it.entradas : []).filter(x => typeof x === 'number' && x > ini + 5 && x <= max);
      if (es.length) return es[Math.floor(Math.random() * es.length)];
      return Math.round((ini + Math.random() * (max - ini)) * 10) / 10;
    },
    /* a faixa que está tocando ainda serve para a decisão nova? (mesmo contexto e reino compatível) */
    serve(f, d) {
      if (!f || !d || f.estado === 'saindo') return false;
      const l = A.faixasDe(d.ctx);
      if (!l.includes(f.it)) return false;
      const rs = reinosDe(f.it);
      if (rs && rs.includes(d.pal)) return true;
      const doReino = l.some(x => reinosDe(x) && reinosDe(x).includes(d.pal));
      if (!rs) return !doReino || !REGIONAIS.includes(d.ctx) || f.pal === d.pal;
      return !doReino && !l.some(x => !reinosDe(x));
    },
    /* o diretor pergunta: esta decisão vai para uma gravação? (true = sim, e a música gerada sai) */
    assumir(d, fade) {
      if (d.ctx === 'serafim' || !A.disponivel()) { A.soltar(fade); A.trocaEm = 0; return false; }
      A.verificar();
      if (!A.faixasDe(d.ctx).length) { A.soltar(fade); A.trocaEm = 0; return false; }
      /* a vinheta e o momento do epílogo começam sempre do começo, mesmo que a faixa atual também sirva */
      if (A.tocando() && !fixa(d.ctx) && A.serve(A.faixa, d)) { A.faixa.d = d; return true; }
      const it = A.escolher(d.ctx, d, true); if (!it) { A.soltar(fade); return false; }
      A.trocaEm = 0;
      T.parar(fade);
      A.comecar(it, d, fade);
      return true;
    },
    /* mesma chave, contexto talvez outro (luta comum ↔ perdendo): troca a faixa se ela não serve mais */
    contexto(d) {
      const f = A.faixa; if (!f) return;
      f.d = d;
      if (cala(d)) return;
      if (A.serve(f, d) || agoraMs() - f.pediu < 12000) return;
      const it = A.faixasDe(d.ctx).length ? A.escolher(d.ctx, d) : null;
      if (it) A.comecar(it, d, 3); else { A.soltar(3); D.procedural(d, 3); }
    },
    _el() {
      const el = new Audio(); el.preload = 'auto'; el.loop = false;
      if (A.http() && T.S) { try { el._src = T.S.ctx.createMediaElementSource(el); el._g = T.S.ctx.createGain(); el._g.gain.value = 0; el._src.connect(el._g); el._g.connect(T.S.gravacao); } catch (e) { el._src = null; } }
      return el;
    },
    comecar(it, d, fade = 3, ini) {
      if (cala(d)) return;
      A.soltar(fade);
      const el = A._el(), lin = Math.pow(10, (+it.ganho || 0) / 20) * A.NIVEL;
      const curta = d.ctx === 'vitoria' || d.ctx === 'derrota';
      const f = { el, it, d, lin, pal: d.pal, estado: 'carregando', pediu: agoraMs(), fade: { de: 0, para: 1, t0: agoraMs(), dur: fade * 1000 }, ctxs: Array.isArray(it.contextos) ? it.contextos : [d.ctx], ini: typeof ini === 'number' ? ini : A.entrada(it, d), fim: +it.fim || 0, curta };
      A.faixa = f;
      /* a vinheta gravada (vitória, derrota) segura a troca até acabar, como a gerada */
      if (curta) D.stinger = f;
      el.addEventListener('error', () => A.falhou(f));
      el.addEventListener('playing', () => { if (f.estado === 'carregando') { f.estado = 'tocando'; A.falhas = 0; A.mostrarCredito(it); } f.parado = 0; });
      el.addEventListener('waiting', () => { f.parado = agoraMs(); });
      el.addEventListener('ended', () => { if (A.faixa === f) A.fimDaFaixa(f); });
      el.addEventListener('loadedmetadata', () => { if (f.ini > 0 && f.ini < (el.duration || 1e9)) { try { el.currentTime = f.ini; } catch (e) { /* nada */ } } });
      try { el.src = A.arquivo(it); } catch (e) { A.falhou(f); return; }
      A.aplicar(f);
      if (!T.oculto) { const p = el.play(); if (p && p.catch) p.catch(e => { if (e && e.name === 'NotSupportedError') A.falhou(f); else f.semPlay = true; /* sem gesto ainda: tenta de novo no próximo passo */ }); }
      A.ultimo[d.ctx] = { id: idDe(it), arquivo: it.arquivo };
      A.recentes.push(idDe(it)); if (A.recentes.length > 6) A.recentes.shift();
      T._acordar();
    },
    /* a gravação falhou: marca, tenta outra do mesmo contexto (até duas seguidas) e, sem outra, a música gerada */
    falhou(f) {
      if (f.morta) return; f.morta = true; f.morto = true;
      A.ruins.add(idDe(f.it));
      A.desligar(f);
      if (D.stinger === f) D.stinger = null;
      if (A.faixa !== f) return;
      A.faixa = null;
      const d = f.d;
      if (!D.atual || !d || D.atual.chave !== d.chave) return;
      A.falhas++;
      const outra = A.falhas <= 2 && A.disponivel() ? A.escolher(d.ctx, d) : null;
      if (cala(d)) return;
      if (outra) { A.comecar(outra, d, 1.5); return; }
      D.procedural(d, 2);
    },
    fimDaFaixa(f) {
      if (A.faixa !== f) return;
      const ab = !!f.it.abertura;
      A.soltar(f.curta ? 1.5 : ab ? 1.2 : 4);
      const d = f.d;
      if (f.curta) { f.morto = true; if (D.stinger === f) D.stinger = null; if (D.atual === d) D.atual = null; D.avaliar(true); return; }
      if (D.atual && d && D.atual.chave === d.chave) A.seguinte(d, ab ? 0.6 : 4);
    },
    /* a faixa acabou e o contexto continua: outra gravação (nunca a mesma em seguida) ou, às vezes, uma ponte curta gerada */
    seguinte(d, fade = 4) {
      if (cala(d)) return;
      const it = A.escolher(d.ctx, d);
      if (!it) { D.procedural(d, 4); return; }
      if (!solene(d.ctx) && !d.momento && Math.random() < A.PONTE.chance) { D.procedural(d, 4); A.trocaEm = agoraMs() + (A.PONTE.min + Math.random() * (A.PONTE.max - A.PONTE.min)) * 1000; return; }
      A.comecar(it, d, fade);
    },
    soltar(fade = 3) {
      const f = A.faixa; if (!f) return;
      A.faixa = null; f.estado = 'saindo';
      if (f.curta) { f.morto = true; if (D.stinger === f) D.stinger = null; }
      const v = A.nivelFade(f);
      f.fade = { de: v, para: 0, t0: agoraMs(), dur: Math.max(200, fade * 1000) };
      A.saindo.push(f); T._acordar();
    },
    nivelFade(f) { const x = f.fade; if (!x) return 1; const k = Math.min(1, (agoraMs() - x.t0) / x.dur); return x.de + (x.para - x.de) * k; },
    nivelCede(f) { const x = f.cede; if (!x) return 1; const k = Math.min(1, (agoraMs() - x.t0) / x.dur); return x.de + (x.para - x.de) * k; },
    /* ceder: a faixa atual desce a zero em `seg` e pausa (fica guardada para voltar); as que saíam acabam no mesmo prazo */
    ceder(seg = 1.5) {
      const agora = agoraMs(), f = A.faixa;
      if (f) { f.cede = { de: A.nivelCede(f), para: 0, t0: agora, dur: seg * 1000 }; f.cedida = true; }
      for (const s of A.saindo) { const v = A.nivelFade(s); s.fade = { de: v, para: 0, t0: agora, dur: Math.min(seg * 1000, Math.max(200, s.fade.dur - (agora - s.fade.t0))) }; }
      T._acordar();
    },
    /* volta do ceder: a faixa guardada sobe de novo se ainda serve ao contexto atual (true); senão é solta (false) */
    voltar(seg = 2) {
      const f = A.faixa;
      if (!f || !f.cedida) return false;
      if (!D.atual || prioritaria(D.atual) || !A.serve(f, D.atual)) { A.soltar(0.3); return false; }
      f.cedida = false; f.pausada = false; f.parado = 0;
      if (f.estado === 'carregando') f.pediu = agoraMs();
      f.cede = { de: A.nivelCede(f), para: 1, t0: agoraMs(), dur: seg * 1000 };
      A.aplicar(f);
      if (!T.oculto) { const p = f.el.play(); if (p && p.catch) p.catch(() => { f.semPlay = true; }); }
      T._acordar();
      return true;
    },
    desligar(f) { try { f.el.pause(); } catch (e) { /* nada */ } try { f.el.removeAttribute('src'); f.el.load(); } catch (e) { /* nada */ } if (f.el._src) { try { f.el._src.disconnect(); f.el._g.disconnect(); } catch (e) { /* nada */ } } },
    aplicar(f) {
      const v = A.nivelFade(f) * A.nivelCede(f);
      if (f.el._g && T.S) { f.el._g.gain.setTargetAtTime(Math.max(0, f.lin * v), T.S.ctx.currentTime, 0.05); f.el.volume = 1; }
      else { const u = T.mudo || T.oculto ? 0 : T.ganhoVolume(); f.el.volume = Math.max(0, Math.min(1, f.lin * v * u)); }
    },
    volume() { if (A.faixa) A.aplicar(A.faixa); for (const f of A.saindo) A.aplicar(f); },
    pausar() { for (const f of [A.faixa].concat(A.saindo)) if (f) { try { f.el.pause(); } catch (e) { /* nada */ } } },
    retomar() {
      const f = A.faixa; if (!f || T.oculto || f.cedida) return;
      if (f.estado === 'carregando') f.pediu = agoraMs();  /* a aba esteve escondida: o prazo de carga recomeça */
      f.parado = 0;
      const p = f.el.play(); if (p && p.catch) p.catch(() => { f.semPlay = true; });
    },
    /* a cada passo do relógio: fades, fim de trecho, travamento e o fim da ponte gerada */
    passo() {
      const agora = agoraMs();
      A.saindo = A.saindo.filter(f => { A.aplicar(f); if (agora - f.fade.t0 >= f.fade.dur) { A.desligar(f); return false; } return true; });
      const f = A.faixa;
      if (f && f.cedida) {
        /* cedida: depois do fade, pausa e espera a volta (sem prazo de carga nem de travamento) */
        A.aplicar(f);
        if (!f.pausada && A.nivelCede(f) <= 0.001) { f.pausada = true; try { f.el.pause(); } catch (e) { /* nada */ } }
      } else if (f) {
        A.aplicar(f);
        if (f.semPlay && !T.oculto) { f.semPlay = false; const p = f.el.play(); if (p && p.catch) p.catch(() => { f.semPlay = true; }); }
        if (f.estado === 'carregando' && agora - f.pediu > 9000) A.falhou(f);
        else if (f.parado && agora - f.parado > 9000) A.falhou(f);
        else if (f.estado === 'tocando') {
          const ct = f.el.currentTime || 0, dur = f.el.duration || 0, fim = f.fim > f.ini ? f.fim : dur;
          const limite = f.curta ? Math.min(fim || 1e9, f.ini + 14) : fim;
          if (limite && ct >= limite - (f.curta ? 1.5 : f.it.abertura ? 0.8 : 4)) A.fimDaFaixa(f);
        }
      } else if (A.trocaEm && agora > A.trocaEm && D.atual && A.disponivel() && !D.stinger && !cala(D.atual)) {
        A.trocaEm = 0;
        const d = D.atual, it = d.ctx !== 'serafim' ? A.escolher(d.ctx, d) : null;
        if (it) { T.parar(4); A.comecar(it, d, 4); }
      }
    },
    credito(it) {
      if (!it) return '';
      const obra = [it.obra, it.movimento].filter(Boolean).join(', '), lic = { PD: 'domínio público', CC0: 'CC0', 'CC-BY': 'CC BY' }[it.licenca] || it.licenca_texto || it.licenca || '';
      return `${[it.compositor, obra].filter(Boolean).join(' — ')}${it.interprete ? ' · ' + it.interprete : ''}${lic ? ' · ' + lic : ''}`;
    },
    mostrarCredito(it) { A.credAtual = A.credito(it); if (T.ui) T.ui.credito(A.credAtual); }
  };

  /* ======================================================================
     CONTROLES NA TELA
     ====================================================================== */
  const UIx = T.ui = {
    _css: false,
    css() {
      if (UIx._css || typeof document === 'undefined' || !document.createElement || !document.head) return;
      UIx._css = true;
      const s = document.createElement('style'); s.id = 'trilha_css';
      s.textContent = `
.trilha-btn { font-size: 1rem !important; min-width: 2.1em; }
.trilha-btn.mudo { opacity: 0.45; text-decoration: line-through; }
#trilha_flut { position: fixed; right: 12px; bottom: 12px; z-index: 40; display: none; gap: 8px; align-items: center; background: rgba(18,16,16,0.78); border: 1px solid var(--linha, #3b322b); border-radius: 6px; padding: 4px 10px; font-size: 12px; color: var(--osso2, #b5a892); }
#trilha_flut.on { display: flex; }
#trilha_flut button { min-height: 0; padding: 2px 8px; font-size: 14px; }
#trilha_flut button.mudo { opacity: 0.5; text-decoration: line-through; }
#trilha_flut input[type=range] { width: 92px; accent-color: var(--latao, #c9a25f); }
#trilha_cred { position: fixed; left: 12px; bottom: 62px; z-index: 40; font-size: 11px; color: var(--osso2, #b5a892); background: rgba(18,16,16,0.7); padding: 3px 9px; border-radius: 4px; opacity: 0; transition: opacity 0.9s; pointer-events: none; max-width: 62vw; }
#trilha_cred.on { opacity: 0.92; }
.trilha-menu { display: grid; gap: 0.35em; padding: 0.55em 0.7em; border: 1px solid var(--linha, #3b322b); border-radius: 6px; background: rgba(255,255,255,0.02); }
.trilha-menu .linha { display: flex; align-items: center; gap: 0.7em; }
.trilha-menu label { display: flex; align-items: center; gap: 0.6em; font-size: 0.9rem; flex: 1; }
.trilha-menu input[type=range] { flex: 1; accent-color: var(--latao, #c9a25f); }
.trilha-menu .mini { margin: 0; }`;
      document.head.appendChild(s);
    },
    rotulo() { return T.mudo ? 'Música desligada' : `Música ligada · volume ${T.volume}%`; },
    titulo() { const c = A.tocando() ? A.credAtual : ''; return `${UIx.rotulo()}${c ? ' · tocando: ' + c : ''}. Clique para ${T.mudo ? 'ligar' : 'desligar'}; o volume fica no menu ☰.`; },
    htmlMenu() {
      const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
      const c = A.tocando() ? A.credAtual : '';
      return `<div class="trilha-menu"><div class="linha"><button class="sec" data-a="som_alternar">${T.mudo ? '♪ Ligar a música' : '♪ Desligar a música'}</button>
        <label title="${esc(c ? 'Tocando: ' + c : 'Música gerada no navegador (ponte ou reserva)')}">Volume <input type="range" min="0" max="100" step="1" value="${T.volume}" data-trilha="volume" aria-label="Volume da música"><b data-trilha="rotulo">${T.volume}%</b></label></div>
        <p class="mini">${c ? 'Tocando: ' + esc(c) : 'Gravações reais (domínio público, CC0 e CC BY) para cada lugar, reino, conversa, viagem e luta; a música gerada no navegador cobre o que falta.'}</p></div>`;
    },
    injetarMenu(base) {
      const bloco = UIx.htmlMenu(), ancora = '<button class="sec" data-a="sair_titulo">';
      if (base.includes(ancora)) return base.replace(ancora, bloco + ancora);
      return base.replace('<div class="menu-lista">', '<div class="menu-lista">' + bloco);
    },
    aposRender() {
      if (typeof document === 'undefined' || !document.querySelector) return;
      UIx.css();
      const jogo = typeof UI !== 'undefined' && UI.tela === 'jogo';
      const menuBtn = jogo ? document.querySelector('.topo .estado [data-a="menu"]') : null;
      if (menuBtn && !document.querySelector('.topo .trilha-btn')) menuBtn.insertAdjacentHTML('beforebegin', `<button class="icone trilha-btn${T.mudo ? ' mudo' : ''}" data-a="som_alternar" aria-label="Música" title="${UIx.titulo().replace(/"/g, '&quot;')}">♪</button>`);
      UIx.flutuante(!jogo);
      UIx.atualizar();
    },
    flutuante(mostrar) {
      if (!document.body) return;
      let el = document.getElementById('trilha_flut');
      if (!el && mostrar) {
        el = document.createElement('div'); el.id = 'trilha_flut';
        el.innerHTML = `<button class="sec" data-a="som_alternar" aria-label="Ligar ou desligar a música">♪</button><input type="range" min="0" max="100" step="1" data-trilha="volume" aria-label="Volume da música">`;
        document.body.appendChild(el);
      }
      if (el) el.classList.toggle('on', !!mostrar);
    },
    atualizar() {
      if (typeof document === 'undefined' || !document.querySelectorAll) return;
      for (const b of document.querySelectorAll('.trilha-btn, #trilha_flut button')) { b.classList.toggle('mudo', !!T.mudo); b.title = UIx.titulo(); }
      for (const r of document.querySelectorAll('input[data-trilha="volume"]')) { if (document.activeElement !== r) r.value = String(T.volume); r.title = UIx.titulo(); }
      for (const r of document.querySelectorAll('[data-trilha="rotulo"]')) r.textContent = T.volume + '%';
    },
    credito(txt) {
      if (typeof document === 'undefined' || !document.body || !txt) return;
      let el = document.getElementById('trilha_cred');
      if (!el) { el = document.createElement('div'); el.id = 'trilha_cred'; el.setAttribute('aria-live', 'polite'); document.body.appendChild(el); }
      el.textContent = '♪ ' + txt;
      el.classList.add('on');
      clearTimeout(UIx._tc); UIx._tc = setTimeout(() => el.classList.remove('on'), 7000);
      UIx.atualizar();
    }
  };
  if (typeof document !== 'undefined' && document.addEventListener) {
    const mexeu = ev => { const el = ev.target; if (!el || !el.dataset || el.dataset.trilha !== 'volume') return; T.destravar(); T.definirVolume(el.value); UIx.atualizar(); };
    document.addEventListener('input', mexeu);
    document.addEventListener('change', mexeu);
  }
})();
