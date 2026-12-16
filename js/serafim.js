/* Crônicas de Vaelmor — Seraphim: as regras de chefe que o motor de combate não tem.
   Os dados (ficha) ficam em js/bestiario_3.js; a história, em js/chefes.js. Este módulo só ENVOLVE funções do CB
   (cada gancho chama a versão anterior, porque outros módulos envolvem as mesmas), o BATALHA.executar, o ACOES2 e o
   IMAGEM.bloco da ficha. Carrega depois de js/imagens.js (fim de MODULOS em tools/ordem.js).

   1. Um inimigo só, com três cabeças (`cabecas: [{ id, n, epiteto, pv, ca, drena?, voltaTxt? }]` na ficha)
      - Na luta há UM combatente, com um corpo e uma barra de PV. As cabeças são PARTES dele. O estado fica no próprio
        monstro: m.cabecas = [{ id: 'canta'|'ve'|'devora', n, pv, pvMax, caida, cega, volta, morta, ca }]
        (volta: caída e vai crescer de novo no fim da rodada; morta: caída de vez). Os PV da cabeça seguem a mesma
        escala de grupo do corpo.
      - Três movimentos: no turno dele, o corpo faz uma ação (as que não têm `cabeca`) e cada cabeça de pé faz a sua
        (as ações com `cabeca: id`; a de recarga quando pronta, senão a comum). O log narra cada cabeça pelo nome.
      - Mirar: o alvo "uid:canta" (ou :ve, :devora, :corpo) faz a ação ir na cabeça: CA da cabeça, vantagem se ela
        estiver cega, o dano sai dos PV dela (com as resistências do corpo). Cabeça a 0 PV cai e o movimento dela some.
        Golpe num toco (cabeça caída) acha o corpo. SER.alvos(m) lista as partes para a interface.
      - Fim da rodada: cada cabeça caída volta com metade dos PV, que saem do corpo (sem corpo para dar, ele morre),
        a menos que esteja cega; cega, morre de vez. Fogo e ácido não adiantam (de propósito, ao contrário da hidra).
      - As três caídas ao mesmo tempo matam Seraphim. Morto o corpo, as cabeças caem com ele.
      - Cegar Seraphim é cegar uma cabeça: a mirada (pode ser o toco de uma caída, antes do fim da rodada) ou, sem
        mira, a cabeça aberta mais ferida. Desvantagem na salvaguarda contra cegueira; nenhuma salvaguarda para sair;
        a cegueira acaba no fim do próximo turno dele. Cega, a cabeça não usa olhar (`olhar: 1`) e ataca com
        desvantagem.
      - `coro: N`: o hino perde força com cada cabeça caída.
      - `revelacao: 1`: salvaguarda de SAB; quem falha se ajoelha (perde o turno) ou luta do lado dele por 1 rodada.
      - `fe: { flags, regen }`: fé e sangue. Cada flag de congregação que NÃO está marcada conta como uma congregação
        ativa: no início do turno ele recupera `regen` PV por congregação, e tem uma resistência lendária por
        congregação, que também desfaz uma cegueira de cabeça (de qualquer fonte). Sem nenhuma, é mortal de verdade.
      - `improv: [...]`: elementos do lugar no "Improvisar…" desta luta (js/improviso_2.js).
      - `prep: [{ flag, cegas, semRec, txt }]`: com a flag da história, a luta começa com essas cabeças cegas e essas
        ações sem recarga.
   2. Outros inimigos com `semPalpebras: 1` (a Roda de Olhos): cegueira sem salvaguarda, só até o fim do próximo turno,
      e desvantagem para não ficar cego. `regenOlhos: N`: regenera N no início do turno, a menos que esteja cego.
      Aliado com `miraOlhos: 1` vai em quem ainda enxerga; o golpe dele que cega, em Seraphim, cega uma cabeça.
   3. Asas: ações lendárias próprias (`lendAc`, com `custo` 1 ou 2): ataque (`a`), salvaguarda (`sv`), `puxa`
      (a retaguarda vai para a linha de frente) e `revela` (tira escondido e invisibilidade).
   4. Interface (ver o fim do arquivo): BATALHA.executar pergunta "o corpo ou qual cabeça" quando a ação de alvo único
      vai em Seraphim sem parte escolhida; ACOES2.ser_parte('uid:parte') responde; ACOES2.ser_mira('uid:parte') escolhe
      de antemão a parte da próxima ação do herói da vez; na seleção de alvo, data-a="cb_alvo" data-v="uid:parte".
   5. Ficha: o bloco de estatísticas agrupa as ações por corpo e cabeça e mostra as ações lendárias com custo. */
'use strict';

const SER = {
  FRACAO: 0.5, /* PV com que a cabeça volta */
  PARTES: ['canta', 've', 'devora'],
  _mira: null, _cegando: false, _cabAtual: null, _pend: null, _pre: null, _ult: null,
  eHeroi: e => typeof CB !== 'undefined' && CB.eHeroi(e),
  eSerafim: m => !!(m && !SER.eHeroi(m) && Array.isArray(m.cabecas)),
  /* o nome com artigo (`nArt` na ficha, ex.: 'o Seraphim'), para as frases deste módulo */
  o: m => (m && m.nArt) || (m && m.n) || '',
  O: m => { const s = SER.o(m); return s.charAt(0).toUpperCase() + s.slice(1); },
  de: m => (m && m.nArt ? m.nArt.replace(/^o /, 'do ').replace(/^a /, 'da ') : `de ${m && m.n}`),
  em: m => (m && m.nArt ? m.nArt.replace(/^o /, 'no ').replace(/^a /, 'na ') : `em ${m && m.n}`),

  /* estado das cabeças, criado na primeira consulta da luta (depois da escala do grupo) */
  cabs(m) {
    if (!SER.eSerafim(m)) return [];
    if (!m.serIni) {
      const b = typeof BEST !== 'undefined' && BEST[m.id];
      const f = b && b.pv ? (m.pvMax || b.pv) / b.pv : 1;
      for (const c of m.cabecas) {
        const base = c.pvBase || c.pv || 30;
        c.pvBase = base; c.pvMax = Math.max(1, Math.round(base * f)); c.pv = c.pvMax;
        c.caida = false; c.cega = false; c.volta = false; c.morta = false; c.ca = c.ca || 17;
      }
      m.serIni = 1;
    }
    return m.cabecas;
  },
  cab: (m, id) => SER.cabs(m).find(c => c.id === id) || null,
  vivas: m => SER.cabs(m).filter(c => !c.caida),
  sync(m) { for (const c of SER.cabs(m)) { c.volta = !!(c.caida && !c.morta && !c.cega); if (c.morta) c.volta = false; } },
  /* as cabeças para a interface (barra do chefe no palco). alvo.acao / alvo.v são o data-a e o data-v que escolhem a
     cabeça: na seleção de alvo vira o alvo da ação; fora dela, fica escolhida para a próxima ação do herói da vez. */
  alvos(m) {
    if (!SER.eSerafim(m)) return [];
    SER.sync(m);
    const pre = SER.mira();
    return SER.cabs(m).map(c => ({ id: c.id, n: c.n, epiteto: c.epiteto || '', pv: Math.max(0, c.pv), pvMax: c.pvMax, caida: !!c.caida, cega: !!c.cega, volta: !!c.volta, morta: !!c.morta, ca: c.ca + (m.caB || 0),
      mirada: !!(pre && pre.uid === m.uid && pre.parte === c.id), alvo: { acao: 'ser_mira', v: `${m.uid}:${c.id}` } }));
  },
  /* o corpo e as cabeças, para a pergunta "onde mirar?" */
  partes(m) {
    if (!SER.eSerafim(m)) return [];
    return [{ id: 'corpo', n: 'o corpo', v: `${m.uid}:corpo`, pv: Math.max(0, m.pv), pvMax: m.pvMax, caida: m.pv <= 0, cega: false, morta: m.pv <= 0, ca: m.ca + (m.caB || 0) }]
      .concat(SER.alvos(m).map(c => Object.assign({}, c, { v: c.alvo.v })));
  },
  /* congregações que ainda rezam */
  fe(m) {
    const cfg = m && m.fe;
    if (!cfg || !Array.isArray(cfg.flags)) return 0;
    const fl = (typeof G !== 'undefined' && G && G.flags) || {};
    return cfg.flags.filter(f => !fl[f]).length;
  },
  ref(r) {
    const s = String(r == null ? '' : r);
    const i = s.indexOf(':');
    return i > 0 ? { uid: s.slice(0, i), parte: s.slice(i + 1) } : null;
  },
  /* a cabeça mirada agora neste monstro (ou null) */
  mirada(m) { const mi = SER._mira; return mi && m && mi.uid === m.uid ? SER.cab(m, mi.parte) : null; },

  /* ---------- o corpo morre ---------- */
  morteDoCorpo(m, txt) {
    const st = CB.st;
    if (txt) CB.log(txt, 'chefe');
    const agora = m.pv > 0;
    if (agora) {
      m.pv = 0;
      if (m.lado === 'inim' && typeof G !== 'undefined' && G.estat) G.estat.monstros++;
      for (const mk of Object.values((st && st.marcas) || {})) if (mk.alvo === m.uid) mk.alvo = null;
    }
    m.serFim = 1;
    for (const c of SER.cabs(m)) { c.caida = true; c.volta = false; }
    if (st) for (const x of st.inim) if (x.invocado && x.lado === m.lado && (m.servos || []).includes(x.id) && x.pv > 0) x.pv = 0;
    if (agora) CB.log(m.morteTxt || `${m.n} cai.`, 'bom');
    else if (m.morteTxt) CB.log(m.morteTxt, 'bom');
  },
  /* dano numa cabeça, com as resistências do corpo */
  danoCabeca(m, c, valor, tipo, op) {
    let v = Math.max(0, Math.round(valor));
    if ((m.imu || []).includes(tipo)) { CB.log(`${c.n} é imune a ${SRD.dano[tipo]}.`); return 0; }
    if ((m.res || []).includes(tipo) && !(['cort', 'perf', 'cont'].includes(tipo) && op.magico)) v = Math.floor(v / 2);
    if ((m.vul || []).includes(tipo)) v *= 2;
    c.pv -= v;
    if (c.pv <= 0) {
      c.pv = 0; c.caida = true;
      if (c.cega) CB.log(`${c.n} cai com os olhos fechados. A carne não lembra o caminho de volta. O Seraphim perde esse movimento.`, 'bom');
      else CB.log(`${c.n} cai, e os olhos do pescoço continuam abertos, olhando. O Seraphim perde esse movimento; no fim da rodada a cabeça volta a crescer, a menos que esteja cega.`, 'chefe');
      if (SER.cabs(m).every(x => x.caida) && m.pv > 0) SER.morteDoCorpo(m, m.semCabecasTxt || `Sem nenhuma cabeça de pé, ${m.n} perde a voz, o olhar e a boca ao mesmo tempo.`);
    }
    SER.sync(m);
    return v;
  },
  /* fim da rodada: as cabeças caídas voltam, menos as cegas */
  fimDaRodada(st) {
    for (const m of st.inim) {
      if (!SER.eSerafim(m) || m.pv <= 0) continue;
      for (const c of SER.cabs(m)) {
        if (!c.caida || c.morta) continue;
        if (c.cega) {
          c.morta = true;
          CB.log(`O pescoço de ${c.n} se contorce no fim da rodada e não acha a forma: os olhos estão fechados. Essa cabeça não volta mais.`, 'bom');
          continue;
        }
        const pv = Math.max(1, Math.round(c.pvMax * SER.FRACAO));
        if (m.pv - pv <= 0) { SER.morteDoCorpo(m, `O pescoço de ${c.n} puxa carne do corpo para crescer de novo, e não sobra corpo para dar.`); break; }
        m.pv -= pv;
        c.pv = pv; c.caida = false; c.cega = false;
        CB.log(`${c.voltaTxt || `Do toco de ${c.n} brotam olhos primeiro, abertos, molhados, e depois a cabeça inteira, nova.`} (${c.pv} PV; o corpo perde ${pv}.)`, 'chefe');
        CB.checarFases(m);
      }
      SER.sync(m);
    }
  },
  /* desvantagem: duas salvaguardas quietas, fica a pior */
  svDesvantagem(sv0, ctx, e, atr, cd, op) {
    const o2 = Object.assign({}, op, { quieto: 1, _ser: 1 });
    const a = sv0.call(ctx, e, atr, cd, o2), b = sv0.call(ctx, e, atr, cd, o2);
    const r = a.total <= b.total ? a : b;
    if (!op.quieto) CB.log(`${e.n}: salvaguarda de ${SRD.ab[atr]} com desvantagem (olhos sem pálpebras): ${a.total} e ${b.total} (CD ${cd}) — ${r.ok ? 'sucesso' : 'falha'}.`);
    return r;
  },

  /* ---------- o turno: o corpo e cada cabeça de pé ---------- */
  turno(m) {
    const st = CB.st;
    if (!CB.inimigosDe(m).length) return;
    const corpo = m.ac.filter(a => !a.cabeca && !a.cura);
    const prontas = corpo.filter(a => a.rec && m.rec[a.n]);
    const a = prontas.length && Math.random() < 0.6 ? U.pick(prontas) : corpo.find(x => !x.rec);
    if (a) { if (a.rec) m.rec[a.n] = false; CB.usarAtaqueMonstro(m, a); }
    for (const c of SER.cabs(m)) {
      if (st.fim || m.pv <= 0 || !CB.inimigosDe(m).length) break;
      if (c.caida) continue;
      const acs = m.ac.filter(x => x.cabeca === c.id);
      const pr = acs.filter(x => x.rec && m.rec[x.n]);
      const b = pr.length && Math.random() < 0.6 ? U.pick(pr) : acs.find(x => !x.rec);
      if (!b) continue;
      if (b.rec) m.rec[b.n] = false;
      SER.acaoDaCabeca(m, c, b);
    }
    CB.recarregar(m);
  },
  acaoDaCabeca(m, c, a) {
    const n0 = m.n, dr0 = m.drena;
    m.n = c.n;
    if (c.drena) m.drena = c.drena; else delete m.drena;
    if (c.cega) m.conds = CB.conds(m).concat([{ id: 'cego', dur: 1, _ser: 1 }]);
    SER._cabAtual = c;
    try { CB.usarAtaqueMonstro(m, a); }
    finally {
      m.n = n0;
      if (dr0 === undefined) delete m.drena; else m.drena = dr0;
      m.conds = CB.conds(m).filter(x => !x._ser);
      SER._cabAtual = null;
    }
  },
  revelacao(m, a) {
    const n = a.alvos >= 99 ? 99 : (a.alvos || 1);
    const lista = U.embaralha(CB.inimigosDe(m).filter(x => CB.depe(x))).slice(0, n);
    CB.log(`${m.n} usa ${a.n}!`, 'chefe');
    if (a.txt) CB.log(a.txt, 'chefe');
    for (const x of lista) {
      const s = CB.salvaguarda(x, a.sv || 'sab', (a.cd || 15) + (m.cdB || 0), { magia: 1, cond: 'dominado' });
      if (s.ok) { CB.log(`${CB.nome(x)} vê a luz e vê também o que há por trás dela.`, 'bom'); continue; }
      if (SER.eHeroi(x) && Math.random() < 0.5 && CB.addCond(x, 'dominado', 1)) CB.log(`${x.nome} vê o Anjo de Luz, acredita, e luta do lado dele por uma rodada.`, 'mau');
      else if (CB.addCond(x, 'incapacitado', 1)) CB.log(`${CB.nome(x)} se ajoelha diante da luz e perde o turno.`, 'mau');
    }
  },

  /* ---------- asas: ações lendárias próprias ---------- */
  lendaria(m) {
    if (!m.lendAc || !m.lend || m.lendRest <= 0 || CB.incap(m) || m.pv <= 0) return;
    if (Math.random() >= 0.6) return;
    const alvos = CB.inimigosDe(m).filter(x => CB.depe(x));
    if (!alvos.length) return;
    const cabe = m.lendAc.filter(a => (a.custo || 1) <= m.lendRest);
    const ocultos = alvos.filter(x => ['escondido', 'invisivel', 'invisivel_maior'].some(c => CB.tem(x, c)));
    const tras = alvos.filter(x => SER.eHeroi(x) && x.pos === 'tras');
    let a = null;
    if (ocultos.length) a = cabe.find(x => x.revela);
    if (!a && Math.random() < 0.45) {
      const caras = cabe.filter(x => (x.custo || 1) >= 2 && (!x.puxa || tras.length));
      if (caras.length) a = U.pick(caras);
    }
    if (!a) { const um = cabe.filter(x => (x.custo || 1) === 1 && !x.revela); if (um.length) a = U.pick(um); }
    if (!a) return;
    m.lendRest -= (a.custo || 1);
    CB.log(`Ação lendária ${SER.de(m)}: ${a.n}.`, 'chefe');
    if (a.revela) {
      let n = 0;
      for (const x of alvos) for (const c of ['escondido', 'invisivel', 'invisivel_maior']) if (CB.tem(x, c)) { CB.tira(x, c); n++; }
      CB.log(n ? (a.txt || 'Os olhos todos se abrem ao mesmo tempo. Nada fica escondido.') : 'Os olhos todos se abrem. Não havia ninguém escondido.', 'mau');
      return;
    }
    if (a.puxa) {
      const lista = tras.length ? tras : alvos;
      if (a.txt) CB.log(a.txt, 'mau');
      const escala = v => Math.max(1, Math.round((v + (m.dmgB || 0)) * (m.dmgF || 1)));
      for (const x of lista) {
        if (SER.eHeroi(x)) x.pos = 'frente';
        const s = CB.salvaguarda(x, a.sv || 'des', (a.cd || 15) + (m.cdB || 0), { tipo: a.t });
        let v = escala(U.rolar(a.d).total);
        if (s.ok) v = a.meia ? Math.floor(v / 2) : 0;
        if (v) { const ap = CB.dano(x, v, a.t, { fonte: m }); CB.log(`${CB.nome(x)} vai parar na linha de frente e sofre ${ap}.`, 'mau'); }
        else CB.log(`${CB.nome(x)} vai parar na linha de frente.`, 'mau');
        if (CB.st.fim) return;
      }
      return;
    }
    if (a.txt) CB.log(a.txt, 'chefe');
    CB.usarAtaqueMonstro(m, a);
  },

  /* ---------- ficha ---------- */
  descAcao(a) {
    const esc = s => (typeof U !== 'undefined' ? U.esc(s) : String(s));
    const medio = d => { const k = String(d || '').match(/^(\d+)d(\d+)([+-]\d+)?$/); if (!k) return esc(d); const n = +k[1], f = +k[2], b = +(k[3] || 0); return `${Math.max(1, Math.floor(n * (f + 1) / 2) + b)} (${n}d${f}${b ? (b > 0 ? ' + ' + b : ' − ' + Math.abs(b)) : ''})`; };
    const dano = t => (SRD.dano[t] ? (['fogo', 'frio', 'acido', 'ven', 'ener'].includes(t) ? `dano de ${SRD.dano[t]}` : `dano ${SRD.dano[t]}`) : '');
    const cond = c => (c && SRD.cond[c[0]] ? SRD.cond[c[0]].n.toLowerCase() : '');
    const atr = s => (SRD.atr && SRD.atr[s]) || s;
    const rec = a.rec ? ` (Recarga ${a.rec >= 6 ? '6' : a.rec + '–6'})` : '';
    const custo = (a.custo || 1) > 1 ? ` (custa ${a.custo} ações)` : '';
    const pre = a.desc ? esc(a.desc) + ' ' : '';
    let s = '';
    if (a.revela) s = esc(a.desc || 'Todos os inimigos escondidos ou invisíveis perdem essa condição.');
    else if (a.revelacao) s = `${pre}${a.alvos >= 99 ? 'Cada inimigo' : `Até ${a.alvos || 1} inimigos`} faz uma salvaguarda de ${atr(a.sv || 'sab')} CD ${a.cd}. Falha: ajoelha e perde o turno, ou luta do lado dele por 1 rodada.`;
    else if (a.puxa) s = `${pre}Cada inimigo na retaguarda vai para a linha de frente e faz uma salvaguarda de ${atr(a.sv)} CD ${a.cd}: ${medio(a.d)} de ${dano(a.t)}${a.meia ? '; sucesso: metade' : ''}.`;
    else if (a.sv) s = `${pre}${a.alvos >= 99 ? 'Cada inimigo' : (a.alvos || 1) > 1 ? `Até ${a.alvos} inimigos` : 'Um alvo'} faz uma salvaguarda de ${atr(a.sv)} CD ${a.cd}. Falha: ${a.d ? `${medio(a.d)} de ${dano(a.t)}` : ''}${a.c ? `${a.d ? ' e fica ' : 'fica '}${cond(a.c)}${a.c[1] ? ` por ${a.c[1]} rodada${a.c[1] > 1 ? 's' : ''}` : ''}` : ''}${a.d ? (a.meia ? '; sucesso: metade do dano' : '; sucesso: nenhum efeito') : ''}.`;
    else if (a.a !== undefined) s = `${pre}<i>Ataque Corpo a Corpo com Arma:</i> ${a.a >= 0 ? '+' : '−'}${Math.abs(a.a)} para acertar, um alvo. <i>Acerto:</i> ${medio(a.d)} de ${dano(a.t)}${(a.x || []).map(x => `, mais ${medio(x.d)} de ${dano(x.t)}`).join('')}.${a.c ? (a.c[2] ? ` O alvo deve passar numa salvaguarda de ${atr(a.c[2])} CD ${a.c[3]} ou fica ${cond(a.c)}.` : ` O alvo fica ${cond(a.c)}${a.c[1] ? ` por ${a.c[1]} rodada${a.c[1] > 1 ? 's' : ''}` : ''}.`) : ''}`;
    return `<p><b><i>${esc(a.n)}${rec}${custo}.</i></b> ${s}</p>`;
  },
  htmlAcoes(m) {
    const esc = s => (typeof U !== 'undefined' ? U.esc(s) : String(s));
    const corpo = m.ac.filter(a => !a.cabeca).map(SER.descAcao).join('');
    const cabs = (m.cabecas || []).map(c => `<p><b>${esc(c.n)}</b>${c.epiteto ? `, ${esc(c.epiteto)}` : ''} <i>(CA ${c.ca || 17}, ${c.pvBase || c.pv} PV)</i></p>${m.ac.filter(a => a.cabeca === c.id).map(SER.descAcao).join('')}`).join('');
    return `<h4 class="be-h">Ações</h4><p><b><i>Três Movimentos.</i></b> No turno dele, o corpo faz uma das ações abaixo e cada cabeça de pé faz uma das suas.</p><p><b>O corpo</b></p>${corpo}${cabs}`;
  },
  htmlLendarias(m) {
    const esc = s => (typeof U !== 'undefined' ? U.esc(s) : String(s));
    return `<h4 class="be-h">Ações Lendárias</h4><p>${esc(SER.O(m))} pode realizar ${m.lend} ações lendárias por rodada${m.lendNome ? ` (${esc(m.lendNome)})` : ''}, uma de cada vez, ao fim do turno de um inimigo. Recupera as ações gastas no início do próprio turno.</p>${m.lendAc.map(SER.descAcao).join('')}`;
  },
  bloco(html, id) {
    const m = typeof BEST !== 'undefined' && BEST[id];
    if (!m || typeof html !== 'string') return html;
    const H_AC = '<h4 class="be-h">Ações</h4>', H_LE = '<h4 class="be-h">Ações Lendárias</h4>';
    const fim = html.lastIndexOf('</div>');
    if (fim < 0) return html;
    const ia = html.indexOf(H_AC), il = html.indexOf(H_LE);
    if (Array.isArray(m.cabecas) && ia >= 0) return html.slice(0, ia) + SER.htmlAcoes(m) + (m.lendAc ? SER.htmlLendarias(m) : '') + html.slice(fim);
    if (m.lendAc) return il >= 0 ? html.slice(0, il) + SER.htmlLendarias(m) + html.slice(fim) : html.slice(0, fim) + SER.htmlLendarias(m) + html.slice(fim);
    return html;
  },

  /* ---------- interface: qual parte ---------- */
  UNICO: ['atacar', 'atacar2', 'ataque_extra', 'frenesi', 'golpe_bonus', 'outra_mao', 'rajada', 'item', 'improvisar', 'magia', 'magia_bonus', 'arma_espiritual'],
  acaoDeAlvoUnico(acao) {
    if (!acao || !SER.UNICO.includes(acao.id)) return false;
    if (acao.id === 'magia' || acao.id === 'magia_bonus') {
      const sp = SRD.magias[acao.magia];
      if (!sp) return false;
      if (sp.tipo === 'save') return (sp.alvos || 1) === 1;
      return ['ataque', 'auto', 'marca', 'invocar'].includes(sp.tipo) || (sp.tipo === 'dot' && !sp.aoe);
    }
    if (acao.id === 'item') { const it = SRD.itens[acao.item]; return !!(it && it.arremesso); }
    if (acao.id === 'improvisar') {
      const el = acao.opc && acao.opc.tipo === 'elemento' && typeof IMPCB !== 'undefined' ? IMPCB.ELEM[acao.opc.el] : null;
      return !!(el && ['cond', 'dano'].includes(el.ef) && (el.alvos || 1) === 1);
    }
    return true;
  },
  /* devolve o Seraphim que precisa de parte escolhida, ou null (e aplica a parte escolhida de antemão) */
  precisaParte(acao) {
    const st = typeof G !== 'undefined' && G && G.combate;
    if (!st || st.fim || !acao || acao._serParte || !SER.acaoDeAlvoUnico(acao)) return null;
    const ref = acao.alvo || (Array.isArray(acao.alvos) && acao.alvos.length === 1 ? acao.alvos[0] : null);
    if (!ref || SER.ref(ref)) return null;
    const m = st.inim.find(x => x.uid === ref && SER.eSerafim(x) && x.pv > 0);
    if (!m) return null;
    const usar = p => { const r = p === 'corpo' ? m.uid : `${m.uid}:${p}`; acao.alvo = r; if (acao.alvos) acao.alvos = [r]; acao._serParte = 1; return null; };
    const pre = SER._pre;
    if (pre && pre.uid === m.uid && pre.heroi === st.aguardando && pre.rodada === st.rodada) return usar(pre.parte);
    const ult = SER._ult;
    if (acao.id === 'ataque_extra' && ult && ult.uid === m.uid && ult.heroi === st.aguardando && ult.rodada === st.rodada) return usar(ult.parte);
    if (!SER.cabs(m).some(c => !c.morta)) return null;
    return m;
  },
  perguntarParte(acao, m) {
    const esc = s => U.esc(s);
    SER._pend = acao;
    const cegar = (acao.id === 'item' && SRD.itens[acao.item] && SRD.itens[acao.item].arremesso && SRD.itens[acao.item].arremesso.cond === 'cego')
      || (acao.id === 'improvisar' && acao.opc && acao.opc.tipo === 'elemento' && typeof IMPCB !== 'undefined' && IMPCB.ELEM[acao.opc.el] && IMPCB.ELEM[acao.opc.el].cond === 'cego');
    UI.modal({ t: 'Onde mirar?', html: () => {
      const bts = SER.partes(m).map(p => {
        if (p.id !== 'corpo' && p.morta) return `<button class="sec" disabled><b>${esc(p.n)}</b><span>morta de vez</span></button>`;
        const info = p.id === 'corpo' ? `${p.pv}/${p.pvMax} PV · CA ${p.ca}` : p.caida ? (cegar ? 'caída: dá para cegar o toco antes que ela volte' : 'caída: o golpe passa pelo toco e acha o corpo') : `${p.pv}/${p.pvMax} PV · CA ${p.ca}${p.cega ? ' · cega' : ''}`;
        return `<button class="sec" data-a="ser_parte" data-v="${esc(p.v)}"><b>${esc(p.id === 'corpo' ? 'O corpo' : p.n)}</b><span>${esc(info)}</span></button>`;
      }).join('');
      return `<p class="mini">O Seraphim é um só, com três cabeças. Uma cabeça caída volta no fim da rodada, a menos que esteja cega.</p><div class="lista">${bts}</div><div class="botoes"><button class="sec" data-a="ser_cancelar">Voltar</button></div>`;
    } });
  }
};

/* ---------- ganchos no combate (cada um chama a versão anterior) ---------- */
(function () {
  if (typeof CB === 'undefined') return;

  /* começo de turno: preparo da luta (uma vez), fé e sangue, e a regeneração pelos olhos */
  const iniTurno0 = CB.iniciarTurno;
  CB.iniciarTurno = function () {
    const st = CB.st;
    try {
      if (st && !st.serPronto) {
        st.serPronto = 1;
        for (const m of st.inim) {
          if (!SER.eSerafim(m)) continue;
          SER.cabs(m);
          if (m.improv && !st.improv && typeof IMPCB !== 'undefined') st.improv = { els: m.improv.filter(x => IMPCB.ELEM[x]).slice(0, 3), usados: {}, finge: {}, fingiu: {} };
          for (const p of m.prep || []) {
            if (!p.flag || typeof G === 'undefined' || !G.flags || !G.flags[p.flag]) continue;
            for (const id of p.cegas || []) { const c = SER.cab(m, id); if (c) c.cega = true; }
            for (const n of p.semRec || []) if (m.rec[n] !== undefined) m.rec[n] = false;
            if (p.txt) CB.log(p.txt, 'bom');
          }
          if (m.fe) {
            const fe = SER.fe(m);
            const rl = Math.ceil(fe / (m.fe.resistPor || 1));
            m.resistLend = rl;
            CB.log(fe ? `${fe === 1 ? 'Uma congregação ainda reza' : `${fe} congregações ainda rezam`} para o Grande Rei, e o sangue delas sobe como névoa: ${SER.o(m)} se refaz ${fe * (m.fe.regen || 3)} PV por turno e tem ${rl} resistência${rl === 1 ? '' : 's'} lendária${rl === 1 ? '' : 's'}, que seguram também os olhos dele abertos.` : `Nenhuma congregação reza mais para o Grande Rei. Não há fé nem sangue que o segurem: ${SER.o(m)} está mortal de verdade.`, fe ? 'chefe' : 'bom');
          }
          SER.sync(m);
        }
      }
      if (st && !st.fim) {
        const ref = st.ordem[st.idx];
        const e = ref && !ref.extra && CB.porRef(ref);
        if (e && !SER.eHeroi(e) && e.pv > 0 && e.pv < e.pvMax) {
          if (e.regenOlhos) {
            if (CB.tem(e, 'cego')) CB.log(`${e.n} está cega e não se refaz.`, 'bom');
            else { const v = Math.min(e.regenOlhos, e.pvMax - e.pv); e.pv += v; CB.log(`Os olhos de ${e.n} piscam todos juntos, e a carne se refaz (+${v} PV).`, 'mau'); }
          }
          if (SER.eSerafim(e) && e.fe) {
            const fe = SER.fe(e);
            const v = Math.min(fe * (e.fe.regen || 3), e.pvMax - e.pv);
            if (v > 0) { e.pv += v; CB.log(`A névoa de sangue das congregações entra ${SER.em(e)} (+${v} PV).`, 'mau'); }
          }
        }
      }
    } catch (err) { console.error(err); }
    return iniTurno0.apply(this, arguments);
  };

  /* o turno de Seraphim: três movimentos */
  const turno0 = CB.turnoIA;
  CB.turnoIA = function (m) {
    if (SER.eSerafim(m) && m.lado === 'inim') { try { return SER.turno(m); } catch (e) { console.error(e); } return undefined; }
    return turno0.apply(this, arguments);
  };

  /* fim do turno dele: a cegueira das cabeças de pé acaba */
  const fimTurno0 = CB.fimDeTurnoEfeitos;
  CB.fimDeTurnoEfeitos = function (e) {
    const r = fimTurno0.apply(this, arguments);
    try { if (SER.eSerafim(e)) { for (const c of SER.cabs(e)) if (!c.caida && c.cega) { c.cega = false; CB.log(`Os olhos de ${c.n} lacrimejam e abrem de novo.`); } SER.sync(e); } } catch (err) { console.error(err); }
    return r;
  };

  /* fim da rodada: antes de virar, as cabeças caídas voltam */
  const proximo0 = CB.proximo;
  CB.proximo = function () {
    const st = CB.st;
    try { if (st && !st.fim && st.idx + 1 >= st.ordem.length) SER.fimDaRodada(st); } catch (e) { console.error(e); }
    return proximo0.apply(this, arguments);
  };

  /* mira numa cabeça: CA, vantagem e dano dela */
  const caDe0 = CB.caDe;
  CB.caDe = function (e) {
    try { const c = SER.mirada(e); if (c) return c.ca + (e.caB || 0) - (CB.tem(e, 'envelhecido') ? 2 : 0); } catch (err) { console.error(err); }
    return caDe0.apply(this, arguments);
  };
  const vant0 = CB.vantAtaque;
  CB.vantAtaque = function (at, alvo) {
    const r = vant0.apply(this, arguments);
    try { const c = SER.mirada(alvo); if (r && c && !c.caida && c.cega) r.vant = true; } catch (err) { console.error(err); }
    return r;
  };
  const dano0 = CB.dano;
  CB.dano = function (alvo, valor, tipo, op) {
    try {
      const c = SER.mirada(alvo);
      if (c && valor > 0 && CB.st && !CB.st.fim) {
        if (!c.caida) return SER.danoCabeca(alvo, c, valor, tipo, op || {});
        if (!SER._tocoAvisado) { SER._tocoAvisado = 1; CB.log(`O golpe passa pelo toco de ${c.n} e acha o corpo.`); }
      }
    } catch (err) { console.error(err); }
    const r = dano0.apply(this, arguments);
    try { if (SER.eSerafim(alvo) && alvo.pv <= 0 && !alvo.serFim && CB.st && !CB.st.fim) SER.morteDoCorpo(alvo, ''); } catch (err) { console.error(err); }
    return r;
  };

  /* cegueira: em Seraphim, vai numa cabeça; nos sem pálpebras, sem salvaguarda e só até o fim do próximo turno */
  const addCond0 = CB.addCond;
  CB.addCond = function (e, id, dur, sv, cd, extra) {
    try {
      if (id === 'cego' && e && CB.st && SER.eSerafim(e)) {
        let c = SER.mirada(e);
        if (c && c.morta) c = null;
        if (!c) c = SER.vivas(e).filter(x => !x.cega).sort((a, b) => a.pv - b.pv)[0] || null;
        if (!c) return false;
        /* a fé de quem ainda reza segura os olhos abertos: cada resistência lendária (uma por congregação) desfaz uma cegueira */
        if (e.fe && e.resistLend > 0) {
          e.resistLend--;
          CB.log(`A fé de quem ainda reza segura abertos os olhos de ${c.n}: resistência lendária (${e.resistLend === 1 ? 'resta uma' : `restam ${e.resistLend}`}).`, 'chefe');
          return false;
        }
        c.cega = true;
        SER.sync(e);
        CB.log(c.caida ? `Os olhos do toco de ${c.n} ficam cegos. Ele não vai lembrar a forma.` : `Os mil olhos de ${c.n} ficam cegos.`, 'bom');
        return true;
      }
      if (id === 'cego' && e && CB.st && !SER.eHeroi(e) && e.semPalpebras) {
        const ok = addCond0.call(this, e, 'cego', 1, undefined, undefined, extra);
        if (ok) { const k = CB.conds(e).find(x => x.id === 'cego'); if (k) { k.dur = 1; delete k.sv; delete k.cd; } }
        return ok;
      }
    } catch (err) { console.error(err); }
    return addCond0.apply(this, arguments);
  };
  const sv0 = CB.salvaguarda;
  CB.salvaguarda = function (e, atr, cd, op) {
    op = op || {};
    try {
      if (!op._ser && e && CB.st && !SER.eHeroi(e) && (SER.eSerafim(e) || e.semPalpebras) && (op.cond === 'cego' || SER._cegando)) {
        return SER.svDesvantagem(sv0, this, e, atr, cd, op);
      }
    } catch (err) { console.error(err); }
    return sv0.apply(this, arguments);
  };

  /* a ação do herói: lê a parte mirada ("uid:parte"), e marca quando a areia ou a poeira vai nos olhos */
  const exec0 = CB.executar;
  CB.executar = function (h, a) {
    const antes = { mira: SER._mira, cegando: SER._cegando };
    let alvoM = null, n0 = null;
    try {
      const el = a && a.id === 'improvisar' && a.opc && a.opc.tipo === 'elemento' && typeof IMPCB !== 'undefined' ? IMPCB.ELEM[a.opc.el] : null;
      SER._cegando = !!(el && el.cond === 'cego');
      SER._mira = null; SER._tocoAvisado = 0;
      if (a && CB.st) {
        const r = SER.ref(a.alvo) || (Array.isArray(a.alvos) && a.alvos.length === 1 ? SER.ref(a.alvos[0]) : null);
        if (r) {
          a = Object.assign({}, a, { alvo: r.uid, alvos: Array.isArray(a.alvos) ? a.alvos.map(x => (SER.ref(x) ? SER.ref(x).uid : x)) : a.alvos });
          alvoM = CB.st.inim.find(x => x.uid === r.uid);
          if (alvoM && SER.eSerafim(alvoM) && SER.PARTES.includes(r.parte)) {
            SER._mira = { uid: r.uid, parte: r.parte };
            SER._ult = { uid: r.uid, parte: r.parte, heroi: h && h.id, rodada: CB.st.rodada };
            const c = SER.cab(alvoM, r.parte);
            if (c) { n0 = alvoM.n; alvoM.n = c.n; }
          } else if (alvoM && SER.eSerafim(alvoM)) SER._ult = { uid: r.uid, parte: 'corpo', heroi: h && h.id, rodada: CB.st.rodada };
        } else if (Array.isArray(a.alvos) && a.alvos.some(x => SER.ref(x))) a = Object.assign({}, a, { alvos: a.alvos.map(x => (SER.ref(x) ? SER.ref(x).uid : x)) });
      }
    } catch (e) { console.error(e); SER._mira = null; }
    try { return exec0.call(this, h, a); }
    finally {
      if (alvoM && n0 !== null) alvoM.n = n0;
      SER._mira = antes.mira; SER._cegando = antes.cegando;
      if (CB.st && SER._pre && SER._pre.heroi !== CB.st.aguardando) SER._pre = null;
    }
  };

  /* olhar de cabeça cega não acha ninguém; o hino perde as vozes caídas; a Revelação de Luz */
  const usar0 = CB.usarAtaqueMonstro;
  CB.usarAtaqueMonstro = function (m, a) {
    try {
      if (m && a && a.olhar && ((SER._cabAtual && SER._cabAtual.cega) || CB.tem(m, 'cego'))) { CB.log(`${m.n} abre os olhos para ${a.n}, mas eles estão cheios de cegueira: o olhar não acha ninguém.`, 'bom'); return; }
      if (m && a && a.revelacao) return SER.revelacao(m, a);
      if (m && a && a.coro && SER.eSerafim(m)) {
        const n = SER.vivas(m).length;
        if (n < a.coro) {
          if (n <= 0) { CB.log(`${m.n} abre a boca para ${a.n}, e nenhuma voz sai.`, 'bom'); return; }
          const k = String(a.d).match(/^(\d+)d(\d+)(.*)$/);
          const b = Object.assign({}, a, { d: k ? `${Math.max(1, Math.round(+k[1] * n / a.coro))}d${k[2]}${k[3] || ''}` : a.d });
          CB.log(`${a.n} sai com ${n === 1 ? 'uma voz só' : n + ' vozes'} de ${a.coro}: mais fraco, mais feio.`, 'bom');
          return usar0.call(this, m, b);
        }
      }
    } catch (e) { console.error(e); }
    return usar0.apply(this, arguments);
  };

  /* aliado com miraOlhos vai em quem ainda enxerga */
  const alvo0 = CB.escolherAlvo;
  CB.escolherAlvo = function (m) {
    try {
      if (m && m.miraOlhos && CB.st) {
        const abertas = CB.inimigosDe(m).filter(x => !SER.eHeroi(x) && x.pv > 0 && (x.semPalpebras || (SER.eSerafim(x) && SER.vivas(x).some(c => !c.cega))) && !CB.tem(x, 'cego'));
        if (abertas.length) return abertas.sort((a, b) => a.pv - b.pv)[0];
      }
    } catch (e) { console.error(e); }
    return alvo0.apply(this, arguments);
  };

  /* asas: o corpo usa as próprias ações lendárias; os outros chefes seguem a regra comum */
  const lend0 = CB.acoesLendarias;
  CB.acoesLendarias = function () {
    const st = CB.st;
    const meus = st ? CB.inimAtivos().filter(m => m.lendAc && m.lend) : [];
    const guarda = meus.map(m => [m, m.lendRest]);
    meus.forEach(m => { m.lendRest = 0; });
    try { lend0.apply(this, arguments); } finally { guarda.forEach(([m, v]) => { m.lendRest = v; }); }
    if (!st || st.fim) return;
    for (const m of meus) { try { SER.lendaria(m); } catch (e) { console.error(e); } if (st.fim) return; }
  };
})();

/* ---------- interface ---------- */
if (typeof BATALHA !== 'undefined' && BATALHA.executar) {
  const bexec0 = BATALHA.executar;
  BATALHA.executar = function (acao) {
    try { const m = SER.precisaParte(acao); if (m) return SER.perguntarParte(acao, m); } catch (e) { console.error(e); }
    return bexec0.apply(this, arguments);
  };
  SER._executar = acao => bexec0.call(BATALHA, acao);
}
if (typeof ACOES2 !== 'undefined') {
  Object.assign(ACOES2, {
    /* resposta da pergunta "onde mirar?": v = 'uid:corpo' | 'uid:canta' | 'uid:ve' | 'uid:devora' */
    ser_parte(v) {
      if (UI.modais && UI.modais.length) UI.modais.pop();
      const acao = SER._pend; SER._pend = null;
      const r = SER.ref(v);
      if (!acao || !r) return UI.render();
      const ref = r.parte === 'corpo' ? r.uid : v;
      acao.alvo = ref; if (acao.alvos) acao.alvos = [ref]; acao._serParte = 1;
      return SER._executar ? SER._executar(acao) : BATALHA.executar(acao);
    },
    ser_cancelar() { SER._pend = null; if (UI.modais && UI.modais.length) UI.modais.pop(); UI.render(); },
    /* clique numa cabeça na barra do chefe: na seleção de alvo, é o alvo; fora dela, escolhe de antemão a parte da
       próxima ação do herói da vez (clicar de novo desfaz) */
    ser_mira(v) {
      const r = SER.ref(v), st = G && G.combate;
      if (!r || !st) return;
      if (UI.cbSel && ['inimigo', 'varios_inim'].includes(UI.cbSel.precisa) && typeof CBUI !== 'undefined') return CBUI.alvo(r.parte === 'corpo' ? r.uid : v);
      SER._pre = SER._pre && SER._pre.uid === r.uid && SER._pre.parte === r.parte ? null : { uid: r.uid, parte: r.parte, heroi: st.aguardando, rodada: st.rodada };
      UI.render();
    }
  });
}
/* a parte escolhida de antemão (para a interface destacar), ou null */
SER.mira = () => { const st = typeof G !== 'undefined' && G && G.combate; const p = SER._pre; return p && st && p.heroi === st.aguardando && p.rodada === st.rodada ? p : null; };

/* ---------- ficha no padrão do livro ---------- */
if (typeof IMAGEM !== 'undefined' && IMAGEM.bloco) {
  const bloco0 = IMAGEM.bloco;
  IMAGEM.bloco = function (id) { return SER.bloco(bloco0.apply(this, arguments), id); };
}
