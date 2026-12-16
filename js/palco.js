/* Crônicas de Vaelmor — PALCO: o campo de batalha com os personagens de corpo inteiro, fora de molduras.
   O card continua com o rostinho; acima dele, sobre a paisagem da luta, cada criatura aparece inteira,
   de pé, no tamanho dela (um rato é pequeno, um gigante enche o céu). Animação limitada: respiram, oscilam
   um pouco, piscam quando levam golpe, tombam quando caem. Clicar na figura escolhe o alvo, como no card.

   De onde vem a figura: ACERVO.figura(id) (arte real em domínio público, recortada do fundo; js/acervo.js).
   Herói: a imagem que o jogador enviou, inteira (sem corte). Sem nenhuma das duas, a figura não aparece:
   fica só uma marca no chão com o nome (nada de desenho genérico). */
'use strict';

const PALCO = {
  _pv: {},
  /* tamanho relativo quando o acervo não diz */
  ALTURA_TIPO: { gigante: 2.1, dragao: 2.3, imperador: 1.8, aspecto: 1.9, elemental: 1.5, monstruosidade: 1.3, aberracao: 1.3, corruptor: 1.2, constructo: 1.25, planta: 1.1, gosma: 0.8, fera: 0.9, fada: 0.7, humanoide: 1, 'morto-vivo': 1 },
  altura(m, fig) {
    let a = fig && fig.altura ? fig.altura : (PALCO.ALTURA_TIPO[m.tipo] || 1);
    if (m.chefe) a = Math.max(a, 1.5);
    return Math.max(0.35, Math.min(2.6, a));
  },
  altDe(m, h, f) { return h ? (h.imagem ? 1 : PALCO.ALTURA_RACA[h.raca] || 1) : PALCO.altura(m, f); },
  aspDe(m, h, f) {
    if (h) return h.imagem ? 0.75 : 0.42;
    if (!f) return 0.3;
    if (f.asp > 0) return f.asp;
    if (f.w > 0 && f.h > 0) return f.w / f.h;
    return PALCO.ASP_TIPO[m.tipo] || 0.55;
  },
  /* proporção (largura/altura) estimada antes de a imagem carregar; depois vale a medida real (PALCO.arrumar) */
  ASP_TIPO: { fera: 1.1, dragao: 1.3, gosma: 1.2, monstruosidade: 0.9, aberracao: 0.9, elemental: 0.8, planta: 0.8, constructo: 0.6, gigante: 0.6, humanoide: 0.45, 'morto-vivo': 0.45, corruptor: 0.6, fada: 0.5 },
  /* faixas do campo (centro das figuras, em % da largura): aliados à esquerda, inimigos à direita */
  FAIXA: { heroi: [2, 45], inim: [53, 98] },
  /* DISPOSIÇÃO: ninguém em cima de ninguém.
     itens: [{ asp (largura/altura da imagem), alt (altura relativa), rot (largura do nome, px) }]; a..b: faixa (% da
     largura); W, H: tamanho do campo (px). Uma fileira só, encolhendo até 62% se precisar; não coube, duas fileiras em
     zigue-zague (a de trás mais alta e 84% do tamanho), com vizinhos de fileiras diferentes e os da mesma fileira sem
     se tocar. Devolve [{ x (centro, %), esc (escala), fila (0 frente, 1 atrás) }]. */
  dispor(itens, a, b, W, H) {
    const n = itens.length; if (!n) return [];
    const span = b - a, g = 1.1, TRAS = 0.84;
    const larg = (it, e) => Math.min(0.96, 0.34 * it.alt * e) * H * it.asp / W * 100;
    const ocupa = (it, e) => Math.max(larg(it, e), (it.rot || 0) / W * 100);
    const centros = (e, duas) => {
      const es = itens.map((it, i) => duas && i % 2 ? e * TRAS : e);
      const c = [];
      for (let i = 0; i < n; i++) {
        const oi = ocupa(itens[i], es[i]);
        if (!i) { c.push(oi / 2); continue; }
        let x = c[i - 1] + (duas ? (larg(itens[i - 1], es[i - 1]) + larg(itens[i], es[i])) * 0.3 : (ocupa(itens[i - 1], es[i - 1]) + oi) / 2 + g);
        if (duas && i >= 2) x = Math.max(x, c[i - 2] + (ocupa(itens[i - 2], es[i - 2]) + oi) / 2 + g);
        c.push(x);
      }
      return { c, es, ext: c[n - 1] + ocupa(itens[n - 1], es[n - 1]) / 2 };
    };
    const melhor = duas => {
      if (centros(1, duas).ext <= span) return 1;
      let lo = duas ? 0.5 : 0.62, hi = 1;
      if (centros(lo, duas).ext > span) return duas ? lo : 0;
      for (let k = 0; k < 16; k++) { const m = (lo + hi) / 2; if (centros(m, duas).ext <= span) lo = m; else hi = m; }
      return lo;
    };
    let duas = false, e = melhor(false);
    if (!e) { duas = true; e = melhor(true); }
    const r = centros(e, duas);
    /* sobra espaço: espalha por igual; ainda falta (muita gente): comprime por igual */
    const k = r.ext > span ? span / r.ext : 1, folga = r.ext < span ? (span - r.ext) / (n + 1) : 0;
    return r.c.map((x, i) => ({ x: a + x * k + folga * (i + 1), esc: r.es[i], fila: duas && i % 2 ? 1 : 0 }));
  },
  /* depois do desenho (e de cada imagem que termina de carregar): mede o campo e as imagens e refaz a disposição */
  arrumar() {
    if (typeof document === 'undefined' || !document.querySelector) return;
    const campo = document.querySelector('.palco-campo'); if (!campo) return;
    const r = campo.getBoundingClientRect(); if (!r.width || !r.height) return;
    for (const lado of ['heroi', 'inim']) {
      const els = Array.from(campo.querySelectorAll('.fig.' + lado)).sort((p, q) => (+p.dataset.ord || 0) - (+q.dataset.ord || 0));
      if (!els.length) continue;
      const itens = els.map(el => {
        const img = el.querySelector('.fig-corpo img');
        const asp = img && img.complete && img.naturalWidth ? img.naturalWidth / img.naturalHeight : (+el.dataset.asp || 0.5);
        const nome = el.querySelector('.fig-nome');
        return { asp, alt: +el.dataset.alt || 1, rot: nome ? nome.offsetWidth + 12 : 50 };
      });
      const pos = PALCO.dispor(itens, PALCO.FAIXA[lado][0], PALCO.FAIXA[lado][1], r.width, r.height);
      els.forEach((el, i) => {
        const p = pos[i];
        el.style.setProperty('--x', p.x.toFixed(2) + '%'); el.style.setProperty('--esc', p.esc.toFixed(3));
        el.style.setProperty('--fundo', p.fila); el.style.setProperty('--z', p.fila ? 1 : 2); el.classList.toggle('tras', !!p.fila);
        const img = el.querySelector('.fig-corpo img');
        if (img && !img.complete && !img._arrumar) { img._arrumar = 1; img.addEventListener('load', PALCO._arrumarDepois, { once: true }); }
      });
    }
  },
  _arrumarDepois() { if (PALCO._arrT) clearTimeout(PALCO._arrT); PALCO._arrT = setTimeout(() => { PALCO._arrT = 0; try { PALCO.arrumar(); } catch (e) { /* nada */ } }, 50); },
  /* De onde vem a figura, nesta ordem (ninguém fica sem corpo):
     1. herói com imagem enviada: a imagem dele, inteira;
     2. ACERVO (arte real em domínio público, recortada): figura(id) / figuraHeroi(h);
     3. reserva desenhada pelo RETRATOS, recortada, gerada em segundo plano (herói sai em contraluz,
        sem inventar rosto); some sozinha quando o acervo tiver a figura.
     Só sem canvas nenhum fica a marca no chão. */
  real(fn) { try { const v = fn(); return v && (typeof v === 'string' ? { src: v } : v.src ? v : null); } catch (e) { return null; } },
  figuraMonstro(m) { return typeof ACERVO !== 'undefined' && ACERVO.figura ? PALCO.real(() => ACERVO.figura(m.id)) : null; },
  figuraHeroiReal(h) { return typeof ACERVO !== 'undefined' && ACERVO.figuraHeroi ? PALCO.real(() => ACERVO.figuraHeroi(h)) : null; },
  /* alias: nomes novos que reaproveitam desenhos com outro id no RETRATOS */
  idDesenho(id) { return typeof IMAGEM !== 'undefined' && IMAGEM.alias ? IMAGEM.alias(id) : id; },
  ALTURA_RACA: { anao: 0.82, halfling: 0.66, gnomo: 0.64, meioorc: 1.07, draconato: 1.1, elfo: 1.02, meioelfo: 1, tiefling: 1, humano: 1 },
  /* ficha falsa só para o desenho: papel da classe, raça e armas equipadas (nunca o nome do herói,
     que pode ter palavra de bicho: "Corvo-Branco" viraria ave) */
  dadosHeroi(h) {
    const itens = typeof H !== 'undefined' && H.equipados ? (H.equipados(h) || []) : [];
    const ac = itens.filter(i => i && i.k === 'arma').map(i => ({ n: i.n, dist: (i.p || []).includes('distancia') }));
    const conj = { mago: 'fogo', feiticeiro: 'fogo', bruxo: 'necro', necromante: 'necro', clerigo: 'radiante', druida: 'radiante', bardo: 'psi' }[h.classe];
    if (!ac.length && conj) ac.push({ n: 'conjuração', magia: 1, t: conj });
    const fem = h.genero === 'f';
    const papel = { mago: 'mago erudito', feiticeiro: 'feiticeiro', bruxo: 'bruxo', necromante: 'cultista', clerigo: 'sacerdote clerigo', druida: 'xama', monge: 'monge', ladino: 'ladrao', patrulheiro: 'cacador', guerreiro: 'soldado armadura', paladino: 'cavaleiro armadura', barbaro: 'guerreiro tribal', bardo: 'viajante' }[h.classe] || '';
    const raca = { elfo: 'elfo', meioelfo: 'elfico', anao: '', halfling: '', gnomo: '', meioorc: '', draconato: '', tiefling: '', humano: '' }[h.raca] || '';
    let ca = 12; try { ca = CB.caDe(h); } catch (e) { /* */ }
    /* 'Aventureiro' não serve: contém 'ave' e vira pássaro no classificador */
    return { n: fem ? 'Peregrina' : 'Peregrino', tipo: 'humanoide', ca, ac, desc: [fem ? 'ela, mulher' : '', raca, papel].filter(Boolean).join(' ') };
  },
  /* rostinho do card do herói sem imagem: a mesma silhueta em contraluz, se já foi desenhada */
  miniHeroi(h) { const k = PALCO.chaveCss('h_' + PALCO.chaveHeroi(h)), v = PALCO._gen.get(k); return v && v.src ? `<img class="hm-img contraluz" src="${v.src}" alt="" style="object-fit:cover;object-position:50% 0">` : ''; },
  chaveHeroi(h) { const eq = h.eq ? Object.values(h.eq).flat().filter(Boolean).join('.') : ''; return [h.classe, h.raca, h.genero, eq].join('_'); },
  /* fila de geração em segundo plano: um desenho por vez, e a figura entra no lugar da marca quando fica pronta */
  _gen: new Map(), _fila: [], _passoT: 0,
  gerada(k, gerar) {
    if (PALCO._gen.has(k)) return PALCO._gen.get(k);
    if (typeof setTimeout === 'undefined') { let v = null; try { v = gerar(); } catch (e) { v = null; } PALCO._gen.set(k, v); return v; }
    if (!PALCO._fila.some(x => x.k === k)) PALCO._fila.push({ k, gerar });
    if (!PALCO._passoT) PALCO._passoT = setTimeout(PALCO._passo, 20);
    return undefined;
  },
  _passo() {
    PALCO._passoT = 0;
    const x = PALCO._fila.shift();
    if (!x) return;
    let v = null;
    try { v = x.gerar(); } catch (e) { v = null; }
    PALCO._gen.set(x.k, v);
    if (typeof document !== 'undefined' && document.querySelectorAll) document.querySelectorAll('.fig[data-fk="' + x.k + '"]').forEach(el => {
      el.classList.remove('gerando');
      if (!v || !v.src) return;
      const c = el.querySelector('.fig-corpo');
      if (c) { c.innerHTML = `<img src="${v.src}" alt="" draggable="false">`; el.classList.remove('sem'); el.classList.add('surgiu'); PALCO._arrumarDepois(); }
    });
    if (PALCO._fila.length) PALCO._passoT = setTimeout(PALCO._passo, 16);
  },
  chaveCss: s => String(s).replace(/[^a-zA-Z0-9_-]/g, '_'),
  reserva(m, h) {
    if (typeof RETRATOS === 'undefined' || !RETRATOS.figura) return { v: null };
    if (h) {
      const k = PALCO.chaveCss('h_' + PALCO.chaveHeroi(h));
      return { k, v: PALCO.gerada(k, () => RETRATOS.figura('heroi_' + h.classe, { dados: PALCO.dadosHeroi(h), contraluz: 1, chave: PALCO.chaveHeroi(h) })) };
    }
    const id = PALCO.idDesenho(m.id), grande = m.chefe || (PALCO.ALTURA_TIPO[m.tipo] || 1) >= 1.8;
    const k = PALCO.chaveCss('m_' + id + (grande ? '_2' : ''));
    return { k, v: PALCO.gerada(k, () => RETRATOS.figura(id, { escala: grande ? 2 : 1 })) };
  },
  figuraDe(m, h) {
    if (h) {
      if (h.imagem) return { f: { src: h.imagem, altura: 1 } };
    } else {
      const r = PALCO.figuraMonstro(m);
      if (r) return { f: r };
    }
    const res = PALCO.reserva(m, h);
    return { f: res.v && res.v.src ? res.v : null, k: res.k, pendente: res.v === undefined };
  },
  clicavel(m, lado) {
    const sel = UI.cbSel;
    if (!sel || !sel.precisa) return false;
    if (lado === 'inim') return ['inimigo', 'varios_inim'].includes(sel.precisa) && m.pv > 0;
    if (sel.precisa === 'caido') return m.pv <= 0 && !m.caiuMorto;
    return ['aliado', 'varios_ali'].includes(sel.precisa) && m.pv > 0;
  },
  html(st, cab) {
    if (!st) return '';
    PALCO._estilo();
    const atual = CB.atual && CB.atual();
    const inim = st.inim.filter(m => !m.invocado || m.pv > 0);
    const herois = CB.heroisCB();
    const fig = (m, lado, i, p, res) => {
      const h = lado === 'heroi' && !m.uid ? m : null;
      const f = res.f;
      const uid = h ? h.id : m.uid;
      const nome = h ? h.nome : m.n;
      const pv = h ? h.pv : m.pv;
      const max = h ? (typeof H !== 'undefined' && H.pvMax ? H.pvMax(h) : h.pvMax || 1) : m.pvMax || 1;
      const antes = PALCO._pv[uid];
      PALCO._pv[uid] = pv;
      const golpe = antes !== undefined && pv < antes;
      const cura = antes !== undefined && pv > antes;
      const caido = pv <= 0;
      const clic = PALCO.clicavel(m, lado === 'heroi' ? 'heroi' : 'inim');
      const alt = PALCO.altDe(m, h, f);
      /* x é o centro da figura (translate -50%), vindo da disposição (PALCO.dispor); fila 1 = atrás, mais alta e menor */
      const fundo = p.fila;
      /* vira para o outro lado: inimigo olhando para a direita, herói do acervo olhando para a esquerda (foto nunca) */
      const vira = f && f.olha && !(h && h.imagem) && (lado === 'inim' ? f.olha === 'd' : f.olha === 'e');
      const classes = ['fig', lado, h && !h.imagem ? 'contraluz' : '', caido ? 'caido' : '', golpe ? 'golpe' : '', atual === m ? 'agora' : '', clic ? 'alvo' : '', m.chefe ? 'chefe' : '', f ? '' : 'sem', res.pendente ? 'gerando' : '', fundo ? 'tras' : '', vira ? 'vira' : '', f && f.cor ? 'cor' : ''].filter(Boolean).join(' ');
      const estilo = `--alt:${alt.toFixed(2)};--esc:${p.esc.toFixed(3)};--x:${p.x.toFixed(1)}%;--z:${fundo ? 1 : 2};--fundo:${fundo};--atraso:${(i * 0.37) % 2}s`;
      const corpo = f ? `<img src="${U.esc(f.src)}" alt="${U.esc(nome)}" draggable="false">` : '<i class="marca"></i>';
      const attrs = clic ? `data-a="cb_alvo" data-v="${U.esc(uid)}" role="button" tabindex="0"` : '';
      const pct = U.clamp(pv / max * 100, 0, 100);
      const dano = golpe ? `<b class="fig-dano">−${antes - pv}</b>` : cura ? `<b class="fig-dano cura">+${pv - antes}</b>` : '';
      const hud = caido ? '' : `<span class="fig-hud"><span class="fig-nome">${U.esc(nome)}</span><span class="fig-pv ${lado}"><i style="width:${pct.toFixed(0)}%"></i></span></span>`;
      return `<div class="${classes}" style="${estilo}" data-ord="${i}" data-alt="${alt.toFixed(2)}" data-asp="${PALCO.aspDe(m, h, f).toFixed(2)}" ${attrs} ${res.k ? `data-fk="${res.k}"` : ''} title="${U.esc(nome)} · ${Math.max(0, pv)}/${max}">${dano}<span class="fig-corpo">${corpo}</span>${hud}</div>`;
    };
    const vid0 = PALCO.videoDe(st);
    const doVideo = m => vid0 && PALCO.ehDoVideo(m);
    const inimF = inim.filter(m => !doVideo(m));
    const chefeHud = vid0 ? PALCO.hudChefe(st) : '';
    /* heróis e aliados (PNJ) dividem a mesma faixa e a mesma conta; os inimigos, a outra */
    const lados = [
      { lado: 'inim', lista: inimF.map(m => ({ m, h: null })) },
      { lado: 'heroi', lista: [...herois.map(h => ({ m: h, h })), ...st.npc.filter(m => m.pv > 0).map(m => ({ m, h: null }))] }
    ];
    /* a cena inteira sem repetir figura: cópias do mesmo inimigo alternam dentro da família, e o aliado não repete o inimigo */
    const naoHerois = lados.flatMap(l => l.lista.filter(it => !it.h));
    if (typeof ACERVO !== 'undefined' && typeof ACERVO.figurasDistintas === 'function' && naoHerois.length > 1) {
      try {
        const fs = ACERVO.figurasDistintas(naoHerois.map(it => ({ monstro: it.m.id })));
        naoHerois.forEach((it, i) => { const f = fs && PALCO.real(() => fs[i]); if (f) it.fixa = f; });
      } catch (e) { /* cada um pede a sua */ }
    }
    const figs = lados.map(({ lado, lista }) => {
      const comFig = lista.map(it => Object.assign(it, { res: it.fixa ? { f: it.fixa } : PALCO.figuraDe(it.m, it.h) }));
      const pos = PALCO.dispor(comFig.map(it => {
        const f = it.res.f, nome = it.h ? it.h.nome : it.m.n;
        /* o nome quebra em duas linhas a partir de ~8,5em (uns 110 px) */
        return { asp: PALCO.aspDe(it.m, it.h, f), alt: PALCO.altDe(it.m, it.h, f), rot: Math.min(String(nome || '').length * 7.6, 110) + 14 };
      }), PALCO.FAIXA[lado][0], PALCO.FAIXA[lado][1], 1500, 620);
      return comFig.map((it, i) => fig(it.m, lado, i, pos[i], it.res)).join('');
    }).join('');
    const vid = PALCO.videoDe(st);
    /* com o vídeo tocando, ele é o cenário: a paisagem sai e o vídeo fica atrás das figuras */
    const p = typeof AMBIENTE !== 'undefined' && !(vid && PALCO.podeVideo()) ? AMBIENTE.doCombate() : null;
    const som = typeof TRILHA !== 'undefined' ? `<button class="palco-som sec" data-a="som_alternar" title="Ligar ou desligar a música">${TRILHA.mudo ? '♪ sem som' : '♪ som'}</button>` : '';
    const cred = vid ? `<span class="palco-cred">${U.esc(vid.credito)}${PALCO.podeVideo() ? '' : ' · abra o jogo pelo jogar.bat para ver o vídeo'}</span>` : '';
    const campo = `${cab ? `<div class="palco-cab">${cab}</div>` : ''}<div class="palco-campo${vid ? ' com-video' : ''}">${figs}</div>${chefeHud}${som}${cred}`;
    const palco = typeof AMBIENTE !== 'undefined' && p ? AMBIENTE.html(p, 'faixa campo-luta', campo) : `<div class="amb amb-faixa amb-campo-luta">${campo}</div>`;
    return vid ? `<div class="palco-host" data-video="${U.esc(vid.id)}">${palco}</div>` : palco;
  },
  /* partes do chefe do vídeo: o corpo e as cabeças (enquanto forem inimigos separados no combate) */
  ehDoVideo: m => m && (m.id === 'serafim' || /^ser_(canta|ve|devora)$/.test(m.id)),
  NOMES_CAB: { canta: 'A Que Canta', ve: 'A Que Vê', devora: 'A Que Devora' },
  /* lê as cabeças do jeito novo (m.cabecas / SER.alvos) ou do antigo (inimigos ser_*) */
  cabecasDe(st, m) {
    const boa = c => c && isFinite(c.pv) && isFinite(c.pvMax) && (c.n || PALCO.NOMES_CAB[c.id]);
    try { if (typeof SER !== 'undefined' && SER.alvos) { const xs = (SER.alvos(m) || []).filter(c => c && c.id !== 'corpo'); if (xs.length && xs.every(boa)) return xs.map(c => Object.assign({ alvo: c.alvo || null }, c)); } } catch (e) { /* */ }
    if (m && Array.isArray(m.cabecas) && m.cabecas.length && m.cabecas.every(boa)) return m.cabecas.map(c => Object.assign({ n: PALCO.NOMES_CAB[c.id] || c.n }, c));
    return ['canta', 've', 'devora'].map(k => { const p = st.inim.find(x => x.id === 'ser_' + k); return p ? { id: k, n: p.n, pv: p.pv, pvMax: p.pvMax || 1, caida: p.pv <= 0, cega: CB.conds(p).some(c => c.id === 'cego'), alvo: { uid: p.uid, m: p } } : null; }).filter(Boolean);
  },
  hudChefe(st) {
    const m = st.inim.find(x => x.id === 'serafim');
    if (!m) return '';
    const sel = UI.cbSel, mirando = sel && ['inimigo', 'varios_inim'].includes(sel.precisa);
    /* com o Seraphim sozinho, o ataque sai direto (sem escolher alvo): a cabeça se mira antes, na vez do herói */
    const vezHeroi = !st.fim && !!(G.combate && G.combate.aguardando);
    const pct = U.clamp(m.pv / (m.pvMax || 1) * 100, 0, 100);
    const antes = PALCO._pv[m.uid]; PALCO._pv[m.uid] = m.pv;
    const dano = antes !== undefined && m.pv < antes ? `<b class="fig-dano">−${antes - m.pv}</b>` : '';
    const clicCorpo = mirando && m.pv > 0;
    const corpoAttrs = clicCorpo ? `data-a="cb_alvo" data-v="${U.esc(m.uid)}" role="button" tabindex="0"` : '';
    const cabs = PALCO.cabecasDe(st, m).map(c => {
      const a = c.alvo || {};
      /* o toco de uma cabeça caída ainda pode ser cegado antes do fim da rodada; só a morta (caiu cega) sai do jogo */
      const clic = (mirando || vezHeroi) && !c.morta && !!(a.uid || a.acao);
      const attrs = !clic ? '' : a.acao ? `data-a="${U.esc(a.acao)}" data-v="${U.esc(a.v || '')}" role="button" tabindex="0"` : `data-a="cb_alvo" data-v="${U.esc(a.uid)}" role="button" tabindex="0"`;
      const p = U.clamp(c.pv / (c.pvMax || 1) * 100, 0, 100);
      const k = 'cab_' + c.id; const ant = PALCO._pv[k]; PALCO._pv[k] = c.pv;
      const golpe = ant !== undefined && c.pv < ant;
      const estado = c.morta || (c.caida && c.cega) ? 'caída e cega: não volta' : c.caida || c.volta ? 'caída: volta no fim da rodada' : c.cega ? 'cega' : `${Math.max(0, c.pv)}/${c.pvMax}`;
      return `<${clic ? 'button' : 'div'} class="ser-cab${c.caida || c.volta ? ' caida' : ''}${c.morta ? ' morta' : ''}${c.cega ? ' cega' : ''}${c.mirada ? ' mirada' : ''}${clic ? ' alvo' : ''}${golpe ? ' golpe' : ''}" ${attrs}><b>${U.esc(c.n || PALCO.NOMES_CAB[c.id] || c.id)}</b>${c.epiteto ? `<i class="ser-cab-ep">${U.esc(c.epiteto)}</i>` : ''}<span class="ser-cab-pv"><i style="width:${p.toFixed(0)}%"></i></span><small>${c.mirada ? 'mirada · ' : ''}${estado}</small></${clic ? 'button' : 'div'}>`;
    }).join('');
    const agora = CB.atual && CB.atual() === m;
    return `<div class="ser-hud${agora ? ' agora' : ''}">${dano}
      <div class="ser-zona${clicCorpo ? ' alvo' : ''}" ${corpoAttrs} title="${U.esc(m.n)}"></div>
      <div class="ser-barra"><div class="ser-nome"><b>${U.esc(m.n)}</b>${clicCorpo ? '<small>toque no corpo ou numa cabeça</small>' : vezHeroi ? '<small>toque numa cabeça para mirar nela; sem isso, o golpe vai no corpo</small>' : ''}</div>
        <${clicCorpo ? 'button' : 'div'} class="ser-pv${clicCorpo ? ' alvo' : ''}" ${corpoAttrs}><i style="width:${pct.toFixed(1)}%"></i><b>${Math.max(0, m.pv)} / ${m.pvMax}</b></${clicCorpo ? 'button' : 'div'}>
        <div class="ser-cabs">${cabs}</div></div></div>`;
  },
  /* loop sem playlist: o player avisa por postMessage quando acaba (playerState 0) e volta ao começo */
  _ouvirPlayer(ifr) {
    if (!ifr || typeof window === 'undefined' || !window.addEventListener) return;
    const manda = (func, args) => { try { ifr.contentWindow && ifr.contentWindow.postMessage(JSON.stringify({ event: 'command', func, args: args || [] }), '*'); } catch (e) { /* nada */ } };
    ifr.addEventListener('load', () => { try { ifr.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 'vaelmor' }), '*'); } catch (e) { /* nada */ } manda('mute'); manda('playVideo'); });
    if (PALCO._ouvindo) return;
    PALCO._ouvindo = true;
    window.addEventListener('message', ev => {
      if (!/^https:\/\/(www\.)?youtube(-nocookie)?\.com$/.test(String(ev.origin || ''))) return;
      let d = ev.data; if (typeof d === 'string') { try { d = JSON.parse(d); } catch (e) { return; } }
      const est = d && d.info && typeof d.info === 'object' ? d.info.playerState : d && d.event === 'onStateChange' ? d.info : undefined;
      const atual = PALCO._caixa && PALCO._caixa.firstElementChild;
      if (est === 0 && atual) { const m = (func, args) => { try { atual.contentWindow.postMessage(JSON.stringify({ event: 'command', func, args: args || [] }), '*'); } catch (e) { /* nada */ } }; m('seekTo', [0, true]); m('playVideo'); }
    });
  },
  /* vídeo de fundo dos chefes que pedem (player oficial do YouTube, sem som, em loop) */
  VIDEOS: { serafim: { id: 'serafim', yt: 'aigV-61JpLM', credito: 'Vídeo de fundo: Toolzilla (YouTube)' } },
  videoDe(st) { return st && !st.fim && st.inim.some(m => (m.id === 'serafim' || /^ser_/.test(m.id)) && m.pv > 0) ? PALCO.VIDEOS.serafim : null; },
  podeVideo() { try { return typeof location !== 'undefined' && /^https?:$/.test(location.protocol) && navigator.onLine !== false; } catch (e) { return false; } },
  _caixa: null, _tirar: 0,
  portal() {
    if (typeof document === 'undefined' || !document.querySelector) return;
    const host = document.querySelector('.palco-host[data-video]');
    const alvo = host && host.querySelector('.amb-campo-luta');
    if (!alvo || !PALCO.podeVideo()) { if (PALCO._caixa) { PALCO._caixa.style.display = 'none'; clearTimeout(PALCO._tirar); PALCO._tirar = setTimeout(() => { if (PALCO._caixa && PALCO._caixa.style.display === 'none') { PALCO._caixa.remove(); PALCO._caixa = null; } }, 15000); } return; }
    const v = PALCO.VIDEOS[host.getAttribute('data-video')]; if (!v) return;
    if (!PALCO._caixa || PALCO._caixa.dataset.yt !== v.yt) {
      if (PALCO._caixa) PALCO._caixa.remove();
      const cx = document.createElement('div'); cx.className = 'palco-video'; cx.dataset.yt = v.yt;
      const origem = typeof location !== 'undefined' && location.origin && location.origin !== 'null' ? '&origin=' + encodeURIComponent(location.origin) : '';
      const src = `https://www.youtube-nocookie.com/embed/${v.yt}?autoplay=1&mute=1&controls=0&disablekb=1&fs=0&modestbranding=1&playsinline=1&rel=0&iv_load_policy=3&enablejsapi=1${origem}`;
      cx.innerHTML = `<iframe src="${src}" title="${v.credito.replace(/"/g, '&quot;')}" allow="autoplay; encrypted-media" referrerpolicy="strict-origin-when-cross-origin" tabindex="-1"></iframe>`;
      document.body.appendChild(cx); PALCO._caixa = cx;
      PALCO._ouvirPlayer(cx.firstElementChild);
    }
    if (!PALCO._seguir) PALCO._seguir = setInterval(() => { if (!PALCO._caixa || PALCO._caixa.style.display === 'none') { clearInterval(PALCO._seguir); PALCO._seguir = 0; return; } try { PALCO.portal(); } catch (e) { /* nada */ } }, 400);
    const r = alvo.getBoundingClientRect(), cx = PALCO._caixa, ifr = cx.firstElementChild;
    cx.style.display = 'block';
    cx.style.left = (r.left + window.scrollX) + 'px'; cx.style.top = (r.top + window.scrollY) + 'px'; cx.style.width = r.width + 'px'; cx.style.height = r.height + 'px';
    const h = r.width * 16 / 9;
    ifr.style.width = r.width + 'px'; ifr.style.height = h + 'px'; ifr.style.top = ((r.height - h) / 2) + 'px';
  },
  css: `
.palco-video { position: absolute; z-index: 1; overflow: hidden; pointer-events: none; border-radius: 6px; background: #0a0807; }
.combate.amb-host > .palco-host { z-index: 2; }
.palco-host[data-video] .amb.amb-campo-luta { background: transparent; }
.palco-host[data-video] .amb.amb-campo-luta::after { background: radial-gradient(ellipse at 50% 50%, rgba(10,8,7,0) 45%, rgba(10,8,7,0.7) 100%), linear-gradient(180deg, rgba(10,8,7,0.6) 0%, rgba(10,8,7,0) 25%, rgba(10,8,7,0) 62%, rgba(10,8,7,0.75) 100%); }
.palco-video iframe { position: absolute; left: 0; border: 0; pointer-events: none; }
.palco-som { position: absolute; top: 8px; right: 8px; z-index: 3; min-height: 0; padding: 2px 10px; font-size: 12px; opacity: 0.8; }
.palco-cred { position: absolute; bottom: 4px; right: 8px; z-index: 3; font-size: 10px; color: var(--osso3); text-shadow: 0 1px 2px #000; }
/* palco grande e imersivo: ocupa a largura toda (a lateral some na luta) e a maior parte da altura da tela */
.amb.amb-campo-luta { height: clamp(380px, 68vh, 860px); margin: 0 0 0.8rem; border-radius: 6px; box-shadow: 0 18px 40px rgba(0,0,0,0.6), inset 0 0 120px rgba(0,0,0,0.55); }
.amb.amb-campo-luta::after { background: radial-gradient(ellipse at 50% 55%, rgba(10,8,7,0) 55%, rgba(10,8,7,0.55) 100%), linear-gradient(180deg, rgba(10,8,7,0.55) 0%, rgba(10,8,7,0) 22%, rgba(10,8,7,0) 70%, rgba(10,8,7,0.6) 100%); }
.palco-cab { position: absolute; top: 0; left: 0; right: 0; z-index: 5; padding: 10px 14px 0; pointer-events: none; }
.palco-cab .cb-cab { margin: 0; display: flex; flex-wrap: wrap; align-items: center; gap: 0.3em 0.8em; text-shadow: 0 2px 6px #000; }
.palco-cab .cb-cab h2 { margin: 0; font-size: clamp(1.2rem, 2.2vw, 2rem); }
.palco-cab .cb-cab .ordem, .palco-cab .cb-cab button, .palco-cab .cb-cab [data-a] { pointer-events: auto; }
.palco-cab .cb-cab .ordem li { background: rgba(14,11,9,0.72); backdrop-filter: blur(2px); }
.palco-cab .cb-chefe-retrato { position: absolute; top: 54px; left: 14px; }
.palco-cab .cb-chefe-retrato .retrato { width: 74px; height: 92px; }
.jogo.v-combate { grid-template-columns: minmax(0, 1fr); }
.jogo.v-combate .lateral { display: none; }
.fig-corpo { display: flex; align-items: flex-end; justify-content: center; flex: 1 1 auto; min-height: 0; position: relative; z-index: var(--z); }
.fig-hud { position: relative; z-index: 6; }
.fig.sem .fig-corpo { flex: 0 0 auto; }
.fig-hud { display: flex; flex-direction: column; align-items: center; gap: 2px; margin-top: 3px; pointer-events: none; }
.fig-pv { display: block; width: clamp(46px, 6vw, 90px); height: 5px; background: rgba(0,0,0,0.65); border: 1px solid rgba(0,0,0,0.8); border-radius: 2px; overflow: hidden; box-shadow: 0 1px 3px #000; }
.fig-pv i { display: block; height: 100%; background: linear-gradient(90deg, #7d1c12, #c4402a); transition: width 0.5s ease; }
.fig-pv.heroi i { background: linear-gradient(90deg, #6b5a2a, #c9a24a); }
.fig.chefe .fig-pv { width: clamp(90px, 14vw, 220px); height: 7px; }
.fig-dano { position: absolute; top: 10%; left: 50%; transform: translateX(-50%); z-index: 4; font-family: var(--f-titulo); font-size: clamp(18px, 2.6vw, 34px); color: #e8553a; text-shadow: 0 2px 4px #000, 0 0 10px rgba(0,0,0,0.9); animation: fig-dano 1.6s ease-out forwards; pointer-events: none; }
.fig-dano.cura { color: #9fd27a; }
@keyframes fig-dano { 0% { opacity: 0; transform: translate(-50%, 12px) scale(0.7); } 15% { opacity: 1; transform: translate(-50%, 0) scale(1.15); } 70% { opacity: 1; } 100% { opacity: 0; transform: translate(-50%, -38px) scale(1); } }
.fig.gerando .marca { animation: fig-gerando 1.2s ease-in-out infinite; }
@keyframes fig-gerando { 50% { opacity: 0.35; } }
.fig.surgiu img { animation: fig-surge 0.8s ease-out 1, fig-respira 3.6s ease-in-out 0.8s infinite; }
@keyframes fig-surge { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
.ser-hud { position: absolute; inset: 0; z-index: 4; pointer-events: none; }
.ser-zona { position: absolute; right: 2%; top: 14%; width: 56%; height: 62%; border-radius: 40%; pointer-events: none; }
.ser-zona.alvo { pointer-events: auto; cursor: crosshair; }
.ser-zona.alvo:hover { box-shadow: inset 0 0 80px rgba(220,60,40,0.45); }
.ser-barra { position: absolute; left: 69%; bottom: 14px; translate: -50% 0; width: min(640px, 56%); pointer-events: auto; display: grid; gap: 6px; text-shadow: 0 2px 4px #000; }
.ser-nome { display: flex; align-items: baseline; justify-content: center; gap: 0.8em; }
.ser-nome b { font-family: var(--f-titulo); font-weight: 400; font-size: clamp(1.3rem, 2.4vw, 2.1rem); letter-spacing: 0.06em; color: #f0d9a8; }
.ser-nome small { font-size: 12px; color: var(--osso2); }
.ser-pv { position: relative; display: block; width: 100%; height: 16px; padding: 0; background: rgba(0,0,0,0.7); border: 1px solid #7a5a2a; border-radius: 3px; overflow: hidden; box-shadow: 0 0 18px rgba(212,170,96,0.25), 0 2px 6px #000; }
.ser-pv i { display: block; height: 100%; background: linear-gradient(90deg, #5e120b, #b3341f 60%, #e08a3a); transition: width 0.6s ease; }
.ser-pv b { position: absolute; inset: 0; display: grid; place-items: center; font-size: 11px; color: #f4e6c8; font-variant-numeric: tabular-nums; }
.ser-pv.alvo { cursor: crosshair; } .ser-pv.alvo:hover { box-shadow: 0 0 22px rgba(255,80,50,0.9); }
.ser-cabs { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
.ser-cab { display: grid; gap: 3px; padding: 5px 8px; background: rgba(12,9,7,0.72); border: 1px solid rgba(160,120,60,0.55); border-radius: 3px; text-align: center; color: var(--osso); font: inherit; min-height: 0; backdrop-filter: blur(2px); }
.ser-cab b { font-family: var(--f-sc); font-size: 12px; letter-spacing: 0.04em; font-weight: 600; }
.ser-cab small { font-size: 10.5px; color: var(--osso2); }
.ser-cab-pv { display: block; height: 6px; background: rgba(0,0,0,0.7); border-radius: 2px; overflow: hidden; }
.ser-cab-pv i { display: block; height: 100%; background: linear-gradient(90deg, #6b1a10, #c4542e); transition: width 0.5s ease; }
.ser-cab.caida { opacity: 0.55; border-style: dashed; } .ser-cab.caida b { text-decoration: line-through; }
.ser-cab.cega { border-color: #8aa0b4; box-shadow: inset 0 0 10px rgba(140,170,200,0.35); }
.ser-cab.alvo { cursor: crosshair; border-color: #c4402a; } .ser-cab.alvo:hover { background: rgba(80,18,10,0.8); }
.ser-cab.golpe { animation: fig-golpe 0.45s ease-out 1; }
.ser-cab.mirada { border-color: #e0b050; box-shadow: 0 0 16px rgba(224,176,80,0.6), inset 0 0 10px rgba(224,176,80,0.25); }
.ser-cab.morta { opacity: 0.35; }
.ser-cab .ser-cab-ep { font-size: 10.5px; color: var(--osso2); font-style: italic; }
.ser-hud.agora .ser-nome b { color: #ffe2a0; text-shadow: 0 0 14px rgba(255,190,90,0.8), 0 2px 4px #000; }
.ser-hud .fig-dano { top: 30%; left: 70%; font-size: clamp(26px, 4vw, 54px); }
.palco-campo.com-video .fig.heroi { bottom: calc(22% + var(--fundo) * 6%); }
.fig.contraluz img { filter: drop-shadow(0 0 6px rgba(240,190,120,0.25)) drop-shadow(0 10px 8px rgba(0,0,0,0.8)); }
.amb.amb-campo-luta .amb-conteudo { position: absolute; inset: 0; }
.palco-campo { position: absolute; inset: 0; }
/* a .fig tem largura 0 e centra os filhos no próprio x (sem translate nem z-index), para não criar uma camada por figura:
   assim o corpo fica na camada da fileira (--z) e o nome e a vida ficam acima de todos os corpos */
.fig { position: absolute; bottom: calc(6% + var(--fundo) * 11%); left: var(--x); width: 0; height: calc(34% * var(--alt) * var(--esc, 1)); max-height: 96%; transform-origin: 50% 100%; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; transition: filter 0.3s, opacity 0.6s, transform 0.6s; }
.fig img { height: 100%; width: auto; max-width: 34vw; object-fit: contain; filter: drop-shadow(0 10px 8px rgba(0,0,0,0.75)) sepia(0.18); animation: fig-respira 3.6s ease-in-out infinite; animation-delay: var(--atraso); transform-origin: 50% 100%; user-select: none; }
.fig.heroi img { max-width: 20vw; }
/* figura colorida do acervo (pintura, iluminura, ukiyo-e): sem o tom sépia das gravuras */
.fig.cor img { filter: drop-shadow(0 10px 8px rgba(0,0,0,0.75)); }
.fig.chefe img { max-width: 60vw; }
.fig.inim img { transform: scaleX(1); }
@keyframes fig-respira { 0%, 100% { transform: scaleY(1) rotate(0deg); } 50% { transform: scaleY(1.018) rotate(0.4deg); } }
.fig.chefe img { filter: drop-shadow(0 0 18px rgba(212,170,96,0.35)) drop-shadow(0 12px 10px rgba(0,0,0,0.8)); }
.fig.agora img { filter: drop-shadow(0 0 10px rgba(240,210,140,0.75)) drop-shadow(0 10px 8px rgba(0,0,0,0.75)); }
.fig.alvo { cursor: crosshair; }
.fig.alvo img { filter: drop-shadow(0 0 12px rgba(200,60,40,0.9)) drop-shadow(0 10px 8px rgba(0,0,0,0.75)); }
.fig.alvo:hover img { filter: drop-shadow(0 0 16px rgba(255,80,50,1)) brightness(1.1); }
.fig.golpe img { animation: fig-golpe 0.45s ease-out 1, fig-respira 3.6s ease-in-out 0.45s infinite; }
@keyframes fig-golpe { 0% { transform: translateX(0); filter: brightness(2.2) saturate(0.2) drop-shadow(0 0 14px rgba(255,60,40,0.9)); } 30% { transform: translateX(-6px); } 60% { transform: translateX(4px); } 100% { transform: translateX(0); } }
/* caído: afunda no próprio lugar, apagado (girar deitava a figura por cima dos vizinhos) */
.fig.caido { opacity: 0.26; transform: translateY(7%) rotate(-7deg) scale(0.9); filter: grayscale(0.9) brightness(0.7); z-index: 0; }
/* fileira de trás: um tom mais escura, como quem está mais longe da luz */
.fig.tras .fig-corpo { filter: brightness(0.86) saturate(0.9); }
/* espelhada para olhar para o outro lado do campo */
.fig.vira .fig-corpo { transform: scaleX(-1); }
.fig.caido img { animation: none; }
.fig .marca { display: block; width: 34px; height: 8px; border-radius: 50%; background: rgba(0,0,0,0.55); box-shadow: 0 0 12px rgba(0,0,0,0.6); }
.fig.sem { height: auto; }
.fig-nome { font-family: var(--f-sc); font-size: clamp(11px, 1vw, 14px); letter-spacing: 0.04em; color: var(--osso); text-shadow: 0 1px 3px #000, 0 0 6px #000; white-space: normal; max-width: 8.5em; text-align: center; line-height: 1.05; text-wrap: balance; opacity: 0.9; }
/* fileira de trás: nome e vida acima da cabeça, onde não há ninguém na frente */
.fig.tras .fig-hud { order: -1; margin: 0 0 4px; }
.fig.agora .fig-nome { color: var(--latao); opacity: 1; }
@media (prefers-reduced-motion: reduce) { .fig img { animation: none !important; } .fig { transition: none; } }
@media (max-width: 700px) { .fig-nome { font-size: 9px; } }
`,
  _estilo() {
    if (PALCO._temEstilo || typeof document === 'undefined' || !document.head) return;
    PALCO._temEstilo = true;
    const s = document.createElement('style'); s.textContent = PALCO.css; document.head.appendChild(s);
  }
};
/* o card do herói e do inimigo continua; a figura inteira entra acima do campo dos cards */
if (typeof ACOES2 !== 'undefined') {
  /* teclado: Enter na figura clicável escolhe o alvo */
  if (typeof document !== 'undefined' && document.addEventListener) document.addEventListener('keydown', e => { const el = e.target; if (e.key === 'Enter' && el && el.classList && el.classList.contains('fig') && el.dataset.a) el.click(); });
}

/* o vídeo acompanha o palco a cada desenho, rolagem e mudança de tamanho */
if (typeof UI !== 'undefined' && Array.isArray(UI.posRender)) UI.posRender.push(() => { try { PALCO.arrumar(); } catch (e) { /* nada */ } try { PALCO.portal(); } catch (e) { /* nada */ } });
if (typeof window !== 'undefined' && window.addEventListener) { window.addEventListener('resize', () => { try { PALCO.arrumar(); PALCO.portal(); } catch (e) { /* nada */ } }); window.addEventListener('scroll', () => { try { if (PALCO._caixa) PALCO.portal(); } catch (e) { /* nada */ } }, { passive: true }); }
