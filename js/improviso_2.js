/* Crônicas de Vaelmor — IMPROVISO no combate: "Improvisar…" no turno do herói.
   Manobras do SRD 5.1 (empurrar e derrubar, agarrar, arma improvisada, esconder-se, estabilizar com Medicina),
   truques de mesa (distrair, intimidar, provocar, fingir-se de morto, negociar, oferecer comida a uma fera),
   o que o lugar oferece (três elementos por luta, cada um usado uma vez) e o texto livre, lido pelo mesmo
   leitor de tom das cenas. Gasta a ação. Nunca encerra luta de chefe nem luta sem fuga. */
'use strict';

const IMPCB = {
  /* ---------- o lugar da luta ---------- */
  TERRENO: { brumafunda: 'pantano', vale_putrido: 'pantano', mares_cinzentas: 'pantano', aelvarin: 'floresta', sahrim: 'deserto', terra_magra: 'deserto', cinzal: 'cinzal', durnhal: 'montanha', ermo_branco: 'neve', planicie_rubra: 'planicie', limiar: 'masmorra' },
  terreno(st) {
    if (G.masmorra || (st.origem && st.origem.tipo === 'masmorra')) return 'masmorra';
    const L = LOCAIS[G.local] || {};
    if ((L.serv || []).length && !G.viagem) return 'povoado';
    return IMPCB.TERRENO[L.reg] || 'ermo';
  },
  /* ef: area (dano em até 2, salvaguarda para metade), dano (1 alvo, + condição opcional), cond (até N alvos,
     salvaguarda ou condição), heroi (condição boa no herói), arma (ataque improvisado melhor) */
  ELEM: {
    teto: { n: 'Pedras soltas no teto', d: 'Derrubar em cima deles', te: { per: 'atletismo', cd: 13 }, ef: 'area', t: 'cont', sv: 'des' },
    braseiro: { n: 'Um braseiro aceso', d: 'Chutar as brasas na cara de um', te: { per: 'atletismo', cd: 12 }, ef: 'dano', t: 'fogo', cond: 'queimando', sv: 'des' },
    ossos: { n: 'Pilha de ossos e entulho', d: 'Fazer dois tropeçarem', te: { per: 'atletismo', cd: 12 }, ef: 'cond', cond: 'caido', alvos: 2, sv: 'des' },
    poeira: { n: 'Poeira e cinza velha', d: 'Levantar uma nuvem nos olhos de um', te: { per: 'acrobacia', cd: 11 }, ef: 'cond', cond: 'cego', alvos: 1, sv: 'con' },
    corrente: { n: 'Uma corrente pendurada', d: 'Balançar e cair sobre um deles', te: { per: 'acrobacia', cd: 13 }, ef: 'cond', cond: 'caido', alvos: 1, sv: 'for', heroi: 'escondido' },
    lama: { n: 'Lama funda', d: 'Empurrar um deles para o atoleiro', te: { per: 'atletismo', cd: 12 }, ef: 'cond', cond: 'contido', alvos: 1, sv: 'for' },
    agua: { n: 'Água parada e escura', d: 'Sumir dentro dela por um instante', te: { per: 'furtividade', cd: 12 }, ef: 'heroi', cond: 'escondido' },
    galhos: { n: 'Galhos podres por cima', d: 'Fazer o galho cair', te: { per: 'atletismo', cd: 13 }, ef: 'area', t: 'cont', sv: 'des' },
    nevoa: { n: 'Névoa baixa', d: 'Desaparecer nela e surgir de outro lado', te: { per: 'furtividade', cd: 11 }, ef: 'heroi', cond: 'escondido', esq: true },
    galho: { n: 'Um galho grosso, pesado', d: 'Usar como clava ou como alavanca', te: { per: 'atletismo', cd: 12 }, ef: 'dano', t: 'cont', cond: 'caido', sv: 'for' },
    colmeia: { n: 'Uma colmeia num tronco oco', d: 'Acertar a colmeia e deixar as vespas trabalharem', te: { atr: 'des', cd: 13 }, ef: 'area', t: 'perf', cond: 'envenenado', sv: 'con', menor: true },
    raizes: { n: 'Raízes à mostra', d: 'Uma rasteira que a floresta ajuda', te: { per: 'acrobacia', cd: 12 }, ef: 'cond', cond: 'caido', alvos: 1, sv: 'des' },
    folhagem: { n: 'Folhagem fechada', d: 'Sumir entre as folhas', te: { per: 'furtividade', cd: 11 }, ef: 'heroi', cond: 'escondido' },
    areia: { n: 'Areia solta', d: 'Jogar um punhado nos olhos', te: { atr: 'des', cd: 11 }, ef: 'cond', cond: 'cego', alvos: 1, sv: 'con' },
    barranco: { n: 'Um barranco instável', d: 'Fazer a terra descer sobre eles', te: { per: 'atletismo', cd: 13 }, ef: 'area', t: 'cont', sv: 'des' },
    sol: { n: 'O sol nas costas', d: 'Pôr o sol nos olhos de um deles', te: { per: 'percepcao', cd: 11 }, ef: 'cond', cond: 'zombado', alvos: 1, sv: 'sab' },
    brasas: { n: 'Cinza quente e brasa viva', d: 'Varrer a brasa contra eles', te: { per: 'atletismo', cd: 12 }, ef: 'area', t: 'fogo', cond: 'queimando', sv: 'des' },
    pedras: { n: 'Pedras soltas no alto', d: 'Começar uma pequena avalanche', te: { per: 'atletismo', cd: 13 }, ef: 'area', t: 'cont', sv: 'des' },
    gelo: { n: 'Gelo liso no chão', d: 'Fazer dois escorregarem', te: { per: 'acrobacia', cd: 12 }, ef: 'cond', cond: 'caido', alvos: 2, sv: 'des' },
    neve: { n: 'Neve funda', d: 'Atolar um deles até a cintura', te: { per: 'atletismo', cd: 12 }, ef: 'cond', cond: 'contido', alvos: 1, sv: 'for' },
    vento: { n: 'Vento cortante', d: 'Ficar contra o vento e deixar que ele atrapalhe os golpes', te: { per: 'sobrevivencia', cd: 11 }, ef: 'heroi', cond: 'esquivando' },
    carroca: { n: 'Uma carroça virada', d: 'Usar como escudo', te: { per: 'atletismo', cd: 11 }, ef: 'heroi', cond: 'esquivando', esc: true },
    lancas: { n: 'Lanças velhas fincadas no chão', d: 'Arrancar uma e golpear', te: null, ef: 'arma', dado: '1d8', t: 'perf' },
    estandarte: { n: 'Um estandarte caído', d: 'Erguer o estandarte e berrar', te: { per: 'intimidacao', cd: 12 }, ef: 'cond', cond: 'amedrontado', alvos: 2, sv: 'sab', mente: true },
    barris: { n: 'Barris empilhados', d: 'Fazer rolar sobre eles', te: { per: 'atletismo', cd: 12 }, ef: 'area', t: 'cont', sv: 'des' },
    lampiao: { n: 'Um lampião de óleo', d: 'Quebrar o lampião em cima de um', te: { atr: 'des', cd: 12 }, ef: 'dano', t: 'fogo', cond: 'queimando', sv: 'des' },
    mesa: { n: 'Uma mesa pesada', d: 'Virar a mesa e se proteger atrás', te: { per: 'atletismo', cd: 11 }, ef: 'heroi', cond: 'esquivando' },
    gente: { n: 'Gente olhando', d: 'Fazer o povo vaiar o inimigo', te: { per: 'atuacao', cd: 12 }, ef: 'cond', cond: 'zombado', alvos: 2, sv: 'sab', mente: true }
  },
  POR_TERRENO: {
    masmorra: ['teto', 'braseiro', 'ossos', 'poeira', 'corrente'],
    pantano: ['lama', 'agua', 'galhos', 'nevoa', 'raizes'],
    floresta: ['galho', 'colmeia', 'raizes', 'folhagem', 'galhos'],
    deserto: ['areia', 'barranco', 'sol', 'pedras'],
    cinzal: ['brasas', 'areia', 'barranco', 'pedras'],
    montanha: ['pedras', 'gelo', 'vento', 'barranco'],
    neve: ['neve', 'gelo', 'pedras', 'vento'],
    planicie: ['carroca', 'lancas', 'estandarte', 'areia'],
    povoado: ['barris', 'lampiao', 'mesa', 'gente', 'carroca'],
    ermo: ['pedras', 'galho', 'barranco', 'raizes', 'areia']
  },
  /* estado desta luta (vai junto com G.combate) */
  est(st) {
    if (!st.improv) {
      const lista = IMPCB.POR_TERRENO[IMPCB.terreno(st)] || IMPCB.POR_TERRENO.ermo;
      st.improv = { els: U.embaralha(lista.slice()).slice(0, 3), usados: {}, finge: {}, fingiu: {} };
    }
    return st.improv;
  },
  dados(h, extra = 0) { const nv = h.nivel || 1; return `${(nv >= 9 ? 4 : nv >= 5 ? 3 : 2) + extra}d6`; },
  profND(m) { const nd = U.ndNum(m.nd); return nd >= 17 ? 6 : nd >= 13 ? 5 : nd >= 9 ? 4 : nd >= 5 ? 3 : 2; },
  cdHeroi(h, atr) { return 8 + H.prof(h) + H.mod(h, atr); },
  /* criaturas que não entendem truque, medo nem conversa */
  semMente(m) { return ['constructo', 'gosma', 'planta'].includes(m.tipo) || (m.tipo === 'morto-vivo' && (m.m || [])[3] <= -3); },
  falante(m) { return !IMPCB.semMente(m) && (m.m || [])[3] >= -1 && m.tipo !== 'fera'; },
  grandeDemais(m) { return m.chefe || ['gigante', 'dragao', 'imperador', 'aspecto'].includes(m.tipo) || CB.pvMax(m) > 90; },
  /* teste da criatura numa disputa: d20 + atributo (+ proficiência para as mais fortes) */
  rolarMonstro(m, idx, rot) {
    const mod = Array.isArray(idx) ? Math.max(...idx.map(i => (m.m || [])[i] || 0)) : ((m.m || [])[idx] || 0);
    const bonus = mod + (U.ndNum(m.nd) >= 3 || m.chefe ? IMPCB.profND(m) : 0);
    const d = U.r(20);
    return { total: d + bonus, d, bonus, texto: `${m.n}: ${d} ${U.sinal(bonus)} = ${d + bonus}${rot ? ' (' + rot + ')' : ''}` };
  },

  /* ---------- menu ---------- */
  MANOBRAS: [
    { id: 'empurrar', n: 'Empurrar e derrubar', d: 'Atletismo contra Atletismo ou Acrobacia: o alvo cai', alvo: 'inimigo' },
    { id: 'agarrar', n: 'Agarrar e segurar', d: 'Atletismo contra Atletismo ou Acrobacia: o alvo fica contido', alvo: 'inimigo' },
    { id: 'arremessar', n: 'Arremessar o que estiver à mão', d: 'Arma improvisada: 1d4 de contusão, sem proficiência', alvo: 'inimigo' },
    { id: 'distrair', n: 'Distrair', d: 'Enganação contra Intuição: o próximo ataque contra o alvo tem vantagem', alvo: 'inimigo' },
    { id: 'intimidar', n: 'Intimidar', d: 'Intimidação contra Sabedoria: o alvo fica amedrontado', alvo: 'inimigo' },
    { id: 'provocar', n: 'Provocar, zombar', d: 'Atuação contra Sabedoria: desvantagem no próximo ataque do alvo', alvo: 'inimigo' },
    { id: 'esconder', n: 'Esconder-se', d: 'Furtividade: o próximo ataque tem vantagem' },
    { id: 'fingir', n: 'Fingir-se de morto', d: 'Enganação contra a atenção deles: param de mirar você por uma rodada' },
    { id: 'estabilizar', n: 'Estabilizar um caído', d: 'Medicina CD 10: o aliado para de morrer', alvo: 'caido' },
    { id: 'negociar', n: 'Negociar uma trégua', d: 'Persuasão: eles baixam as armas (não serve para chefes)' },
    { id: 'oferecer', n: 'Oferecer comida a uma fera', d: 'Adestrar, gasta uma ração: a fera vai embora', alvo: 'inimigo' }
  ],
  disponiveis(h) {
    const st = CB.st, e = IMPCB.est(st);
    const inim = CB.inimAtivos();
    const caidos = CB.heroisCB().filter(x => x.pv <= 0 && !x.caiuMorto && !x.estabilizado);
    const out = [];
    for (const mb of IMPCB.MANOBRAS) {
      let motivo = '';
      if (mb.id === 'estabilizar' && !caidos.length) motivo = 'ninguém caído';
      if (mb.id === 'fingir' && e.fingiu[h.id]) motivo = 'já usou nesta luta';
      if (mb.id === 'negociar' && (!st.fuga || inim.some(m => m.chefe) || !inim.some(IMPCB.falante))) motivo = !st.fuga ? 'esta luta não tem saída' : inim.some(m => m.chefe) ? 'chefes não negociam' : 'ninguém aqui fala';
      if (mb.id === 'oferecer' && (!inim.some(m => m.tipo === 'fera') || !qtdItem(h, 'racao'))) motivo = !inim.some(m => m.tipo === 'fera') ? 'nenhuma fera' : 'sem ração na mochila';
      out.push(Object.assign({ motivo }, mb));
    }
    return out;
  },
  menu(h) {
    IMPROVISO._estilo();
    const st = CB.st, e = IMPCB.est(st);
    UI.modal({ t: `Improvisar · ${h.nome}`, k: 'largo', html: () => {
      const els = e.els.map(id => { const el = IMPCB.ELEM[id]; if (!el) return ''; const usado = e.usados[id]; return usado ? `<button class="sec" disabled><b>${U.esc(el.n)}</b><span>já usado nesta luta</span></button>` : `<button class="sec" data-a="impcb" data-v="el:${id}"><b>${U.esc(el.n)}</b><span>${U.esc(el.d)}${el.te ? ` · ${U.esc(el.te.per ? SRD.pericias[el.te.per].n : SRD.atr[el.te.atr])} CD ${el.te.cd}` : ''}</span></button>`; }).join('');
      const mbs = IMPCB.disponiveis(h).map(m => m.motivo ? `<button class="sec" disabled><b>${U.esc(m.n)}</b><span>${U.esc(m.motivo)}</span></button>` : `<button class="sec" data-a="impcb" data-v="${m.id}"><b>${U.esc(m.n)}</b><span>${U.esc(m.d)}</span></button>`).join('');
      return `<div class="cb-improviso"><h4>O que o lugar oferece</h4><div class="lista">${els}</div>
        <h4>Manobras e truques</h4><div class="lista">${mbs}</div>
        <h4>Ou descreva</h4><label><textarea id="impcb_txt" rows="2" maxlength="200" placeholder="Ex.: jogo a ração no meio dos lobos e corro para o outro lado"></textarea></label>
        <p class="mini">Ideia boa ganha vantagem; absurdo é mais difícil, mas d20 alto passa; aposta ousada dói se der errado. Tudo gasta a ação.</p>
        <div class="botoes"><button data-a="impcb_txt">Tentar isso</button><button class="sec" data-a="fechar_modal">Voltar às ações</button></div></div>`;
    } });
  },
  /* escolheu no menu: pede alvo quando precisa */
  escolher(v, texto) {
    const h = H.porId(G.combate && G.combate.aguardando);
    if (!h) return;
    UI.fecharModal();
    let tipo = v, el = null;
    if (String(v).startsWith('el:')) { tipo = 'elemento'; el = v.slice(3); }
    const precisa = tipo === 'elemento' ? (['heroi', 'area'].includes((IMPCB.ELEM[el] || {}).ef) ? null : 'inimigo') : ((IMPCB.MANOBRAS.find(m => m.id === tipo) || {}).alvo || null);
    const acao = { id: 'improvisar', opc: { tipo, el, texto: texto || '' } };
    if (precisa === 'inimigo') {
      const vivos = CB.inimAtivos();
      if (vivos.length === 1) return BATALHA.executar(Object.assign(acao, { alvo: vivos[0].uid }));
      UI.cbSel = { acao, precisa: 'inimigo', escolhidos: [], rotulo: texto ? 'Improvisar' : (tipo === 'elemento' ? IMPCB.ELEM[el].n : IMPCB.MANOBRAS.find(m => m.id === tipo).n) };
      return UI.render();
    }
    if (precisa === 'caido') {
      const cs = CB.heroisCB().filter(x => x.pv <= 0 && !x.caiuMorto && !x.estabilizado);
      if (cs.length === 1) return BATALHA.executar(Object.assign(acao, { alvo: cs[0].id }));
      UI.cbSel = { acao, precisa: 'caido', escolhidos: [], rotulo: 'Estabilizar' };
      return UI.render();
    }
    BATALHA.executar(acao);
  },
  /* texto livre: lê o tom e a intenção, escolhe a manobra mais próxima */
  doTexto() {
    const el = typeof document !== 'undefined' && document.getElementById ? document.getElementById('impcb_txt') : null;
    const texto = String((el && el.value) || '').trim();
    if (!texto) { UI.toast('Escrevam o que o herói tenta.', 'mau'); return; }
    const h0 = H.porId(G.combate && G.combate.aguardando);
    const mt = h0 ? IMPROVISO.meta(h0, texto) : null;
    if (mt) { UI.fecharModal(); CB.log(mt.t, 'n'); CB.log(mt.explica, 'sis'); UI.render(); return; }
    const tipo = IMPCB.intencao(texto);
    if (tipo === '_bloq') { UI.toast('A crônica não segue por esse caminho. Escolham outra coisa.', 'mau'); return; }
    IMPCB.escolher(tipo, texto);
  },
  intencao(texto) {
    const cls = IMPROVISO.classificar(texto);
    if (cls.bloqueio) return '_bloq';
    const n = ' ' + (cls.norm || IMPROVISO.norm(texto)) + ' ';
    const st = CB.st, e = IMPCB.est(st);
    for (const id of e.els) {
      if (e.usados[id]) continue;
      const chave = IMPROVISO.norm(IMPCB.ELEM[id].n).split(' ').filter(w => w.length >= 4);
      if (chave.some(w => n.includes(' ' + w))) return 'el:' + id;
    }
    if (IMPROVISO.RX.paz.test(n)) return /\b(racao|comida|carne|pao)\b/.test(n) && CB.inimAtivos().some(m => m.tipo === 'fera') ? 'oferecer' : 'negociar';
    if (/\b(fin[gj](ir|o|e)? (de |estar |que (estou|esta) )?mort|me fin[gj])/.test(n)) return 'fingir';
    if (/\b(estabiliz|estanc|enfaix|socorr|primeiros socorros)/.test(n)) return 'estabilizar';
    if (/\b(agarr|segur|imobiliz|abrac|prend|estrangul|chave de braco|mata leao)/.test(n)) return 'agarrar';
    if (/\b(empurr|derrub|rasteira|chut|tranc|ombrada|investida)/.test(n)) return 'empurrar';
    if (/\b(arremess|jog(ar|o)|atir(ar|o)|lanc(ar|o)) .{0,20}(cadeira|pedra|caneca|garrafa|banco|bota|galinha|queijo|panela|tijolo|osso|cranio|balde|tocha|elmo|escudo|areia|terra)/.test(n)) return 'arremessar';
    if (/\b(escond|esgueir|sumir|furtiv)/.test(n)) return 'esconder';
    if (cls.per === 'intimidacao' || /\b(rugi|berr|ameac|assust)/.test(n)) return 'intimidar';
    if (cls.per === 'atuacao' || IMPROVISO.ABSURDO.some(([re]) => re.test(n))) return 'provocar';
    if (cls.per === 'enganacao' || /\b(distra|finta|enganar)/.test(n)) return 'distrair';
    if (cls.per === 'medicina') return 'estabilizar';
    if (cls.per === 'adestrar') return 'oferecer';
    if (cls.per === 'atletismo') return 'empurrar';
    return 'distrair';
  },

  /* ---------- execução (dentro do CB.executar) ---------- */
  executar(h, a) {
    const st = CB.st, t = st.turno;
    const o = a.opc || {};
    let tipo = o.tipo || 'distrair';
    const alvo = a.alvo ? CB.acharAlvo(a.alvo) : (['empurrar', 'agarrar', 'arremessar', 'distrair', 'intimidar', 'provocar', 'oferecer'].includes(tipo) || (tipo === 'elemento' && !['heroi', 'area'].includes((IMPCB.ELEM[o.el] || {}).ef)) ? CB.inimAtivos()[0] : null);
    const e = IMPCB.est(st);
    /* o tom de quem escreveu */
    const cls = o.texto ? IMPROVISO.classificar(o.texto) : { texto: '', norm: '' };
    const imp = o.texto ? IMPROVISO.ler(h, cls, 'combate') : { tom: 'direto', motivos: [], cdMod: 0, vant: false, legal: 0, g: 0, a: 0, o: 0 };
    if (imp.tom === 'trivial') { imp.tom = 'direto'; imp.auto = false; }
    if (tipo === 'oferecer' && alvo && alvo.tipo !== 'fera') tipo = IMPCB.falante(alvo) ? 'negociar' : 'distrair';
    if (tipo === 'negociar' && (!st.fuga || CB.inimAtivos().some(m => m.chefe))) { CB.log(`${h.nome} tenta conversar, mas aqui ninguém vai baixar as armas.`, 'mau'); tipo = 'provocar'; }
    if ((tipo === 'empurrar' || tipo === 'agarrar') && alvo && IMPCB.grandeDemais(alvo)) { CB.log(`${h.nome} faz força contra ${alvo.n}. É como empurrar um muro que respira. Não sai do lugar.`, 'mau'); t.acao = false; return; }
    t.acao = false;
    delete e.finge[h.id];
    if (o.texto) CB.log(`${h.nome}: «${o.texto.slice(0, 140)}»`, 'n');
    const tent = o.texto ? IMPROVISO.tentativa(h, imp) : '';
    if (tent) CB.log(tent, 'n');
    const out = [];
    /* teste do herói contra CD (ou contra a disputa) com o tom aplicado */
    const testar = (te, cd, rot) => {
      const cdF = U.clamp(cd + (imp.cdMod || 0), 5, 30);
      const r = testeHeroi(h, Object.assign({}, te, { cd: cdF, vant: !!imp.vant || !!te.vant }));
      if (!r.ok && imp.legal && r.d20 >= imp.legal) { r.ok = true; r.legal = true; }
      if (!r.ok && ['genial', 'mestre', 'doido'].includes(imp.tom) && cdF - r.total <= 2) { r.ok = true; r.simMas = true; }
      r.crit = r.d20 === 20; r.desastre = r.d20 === 1 && !r.ok;
      CB.log(`${h.nome}${rot ? ' (' + rot + ')' : ''}: ${r.texto}${IMPROVISO.rotuloTom(imp)}${r.legal ? ' · regra do legal' : r.simMas ? ' · sim, mas' : ''}.`, r.ok ? 'bom' : 'mau');
      return r;
    };
    const disputa = (per, m, idx, rot) => { const rm = IMPCB.rolarMonstro(m, idx, rot); CB.log(rm.texto + '.', 'n'); return testar({ per }, rm.total + 1, SRD.pericias[per].n); };
    let r = { ok: false };
    switch (tipo) {
      case 'empurrar': {
        r = disputa('atletismo', alvo, [0, 1], 'Atletismo ou Acrobacia');
        if (r.ok) { CB.addCond(alvo, 'caido', 1); CB.log(`${alvo.n} vai ao chão.`, 'bom'); }
        break;
      }
      case 'agarrar': {
        r = disputa('atletismo', alvo, [0, 1], 'Atletismo ou Acrobacia');
        if (r.ok) { CB.addCond(alvo, 'contido', 2, 'for', IMPCB.cdHeroi(h, 'for')); CB.log(`${h.nome} segura ${alvo.n} e não larga.`, 'bom'); }
        break;
      }
      case 'arremessar': {
        const bonus = Math.max(H.mod(h, 'for'), H.mod(h, 'des'));
        if (imp.vant) CB.addCond(h, 'escondido', 1);
        const at = CB.rolarAtaque(h, alvo, bonus, { dist: 1 });
        CB.log(`${h.nome} arremessa: ${at.dados.join('/')} ${U.sinal(bonus)} = ${at.total} contra CA ${at.ca}.`, 'n');
        r = { ok: !!at.acerto, crit: !!at.crit };
        const coisa = IMPCB.coisa(o.texto);
        if (at.acerto) { const v = U.rolar('1d4', { crit: at.crit }).total + bonus; CB.dano(alvo, Math.max(1, v), 'cont', { fonte: h }); CB.log(`${IMPROVISO.cap(coisa)} acerta ${alvo.n}: ${Math.max(1, v)} de contusão.`, 'bom'); }
        else CB.log(`${IMPROVISO.cap(coisa)} passa longe de ${alvo.n}.`, 'mau');
        if (imp.tom === 'absurdo' && at.acerto && Math.random() < 0.5) { CB.addCond(alvo, 'zombado', 1); CB.log(`${alvo.n} fica tão ofendid${'o'} com a escolha da arma que erra o próximo golpe de raiva.`, 'n'); }
        break;
      }
      case 'distrair': {
        if (IMPCB.semMente(alvo)) { CB.log(`${alvo.n} não tem cabeça para truques. Literalmente.`, 'mau'); break; }
        r = disputa('enganacao', alvo, 4, 'Intuição');
        if (r.ok) { CB.addCond(alvo, 'iluminado', 1); CB.log(`${alvo.n} olha para o lado errado: o próximo ataque contra ele tem vantagem.`, 'bom'); }
        break;
      }
      case 'intimidar': {
        if (IMPCB.semMente(alvo)) { CB.log(`${alvo.n} não sabe o que é medo.`, 'mau'); break; }
        r = disputa('intimidacao', alvo, 4, 'Sabedoria');
        if (r.ok) { if (CB.addCond(alvo, 'amedrontado', 1, 'sab', IMPCB.cdHeroi(h, 'car'))) CB.log(`${alvo.n} recua um passo. O medo chegou.`, 'bom'); }
        break;
      }
      case 'provocar': {
        if (IMPCB.semMente(alvo)) { CB.log(`${alvo.n} não entende o insulto. Nem percebe que foi insultado.`, 'mau'); break; }
        r = disputa('atuacao', alvo, 4, 'Sabedoria');
        if (r.ok) { CB.addCond(alvo, 'zombado', 1); CB.log(`${alvo.n} perde a calma: desvantagem no próximo ataque.`, 'bom'); }
        break;
      }
      case 'esconder': {
        const cd = 10 + Math.max(0, ...CB.inimAtivos().map(m => (m.m || [])[4] || 0));
        r = testar({ per: 'furtividade' }, cd, 'Furtividade');
        if (r.ok) CB.addCond(h, 'escondido', 2);
        break;
      }
      case 'fingir': {
        e.fingiu[h.id] = 1;
        const cd = 10 + Math.max(0, ...CB.inimAtivos().map(m => (m.m || [])[4] || 0));
        r = testar({ per: 'enganacao' }, cd, 'Enganação');
        CB.addCond(h, 'caido', 1);
        if (r.ok) { e.finge[h.id] = st.rodada + 1; CB.log(`${h.nome} cai, revira os olhos e para de respirar. É convincente demais: ninguém mira mais ${IMPROVISO.gen(h, 'ele')} por enquanto.`, 'bom'); }
        else CB.log(`Ninguém acredita. Pior: agora ${h.nome} está deitad${IMPROVISO.gen(h, 'o')} no chão.`, 'mau');
        break;
      }
      case 'estabilizar': {
        const ali = alvo && CB.eHeroi(alvo) && alvo.pv <= 0 && !alvo.caiuMorto ? alvo : CB.heroisCB().find(x => x.pv <= 0 && !x.caiuMorto && !x.estabilizado);
        if (!ali) { CB.log('Não há ninguém para estabilizar.', 'n'); break; }
        r = testar({ per: 'medicina' }, 10, 'Medicina');
        if (r.ok) { ali.estabilizado = true; ali.morte = { s: 0, f: 0 }; CB.log(`${h.nome} estanca o sangue de ${ali.nome}: estável, inconsciente, mas vivo.`, 'bom'); }
        break;
      }
      case 'negociar': {
        const inim = CB.inimAtivos();
        const fortes = inim.filter(m => m.pv >= CB.pvMax(m) * 0.75).length;
        const perdendo = inim.reduce((s, m) => s + m.pv, 0) < inim.reduce((s, m) => s + CB.pvMax(m), 0) * 0.5;
        const cd = 12 + 2 * inim.length + (fortes ? 2 : 0) - (perdendo ? 4 : 0);
        const per = perdendo && H.periciaBonus(h, 'intimidacao') > H.periciaBonus(h, 'persuasao') ? 'intimidacao' : 'persuasao';
        r = testar({ per }, cd, SRD.pericias[per].n);
        if (r.ok) {
          const pedagio = inim.some(m => /bandid|capanga|bruto/.test(m.id)) ? BOLSO.pc(2 * inim.length) : 0;
          let txt = 'Os inimigos se entreolham, baixam as armas e recuam devagar, sem dar as costas.';
          if (pedagio) { const rr = BOLSO.cobrar(pedagio, [h]); txt = `Combinam um preço: ${BOLSO.texto(pedagio - rr.falta)} e cada um segue o seu caminho, de olho no outro.`; }
          st.tregua = txt;
          CB.log(txt, 'sis');
          IMPROVISO.depois(h, cls, imp, r, out, 'combate');
          IMPCB.despejar(out);
          return CB.encerrar('fuga');
        }
        for (const m of inim.slice(0, 2)) CB.addCond(m, 'escondido', 1);
        CB.log('A resposta vem em aço: eles atacam com mais vontade (vantagem no próximo ataque de dois deles).', 'mau');
        break;
      }
      case 'oferecer': {
        if (!tirarItem('racao', 1, h)) { CB.log(`${h.nome} procura uma ração na mochila. Não tem.`, 'mau'); break; }
        const cd = 10 + Math.round(U.ndNum(alvo.nd) * 2);
        r = testar({ per: 'adestrar' }, cd, 'Adestrar Animais');
        if (r.ok) { CB.addCond(alvo, 'expulso', 99); CB.log(`${alvo.n} abocanha a ração, encara ${h.nome} por um instante e some no mato com o jantar.`, 'bom'); }
        else CB.log(`${alvo.n} come a ração e continua com fome. De ${h.nome}.`, 'mau');
        break;
      }
      case 'elemento': {
        const el = IMPCB.ELEM[o.el];
        if (!el || e.usados[o.el]) { CB.log('Isso já não está mais ali.', 'n'); t.acao = true; return; }
        e.usados[o.el] = 1;
        CB.log(`${h.nome} vai para ${el.n.toLowerCase()}.`, 'n');
        if (el.ef === 'arma') {
          const bonus = H.mod(h, 'for') + H.prof(h);
          if (imp.vant) CB.addCond(h, 'escondido', 1);
          const at = CB.rolarAtaque(h, alvo, bonus, {});
          CB.log(`${h.nome} golpeia: ${at.dados.join('/')} ${U.sinal(bonus)} = ${at.total} contra CA ${at.ca}.`, 'n');
          r = { ok: !!at.acerto, crit: !!at.crit };
          if (at.acerto) { const v = U.rolar(el.dado, { crit: at.crit }).total + H.mod(h, 'for'); CB.dano(alvo, Math.max(1, v), el.t, { fonte: h }); CB.log(`A lança velha entra em ${alvo.n}: ${Math.max(1, v)}.`, 'bom'); }
          else CB.log('A lança velha quebra no meio do golpe.', 'mau');
          break;
        }
        r = testar(el.te, el.te.cd, el.te.per ? SRD.pericias[el.te.per].n : SRD.atr[el.te.atr]);
        if (!r.ok) { CB.log(`Não sai como planejado: ${el.n.toLowerCase()} não ajuda desta vez.`, 'mau'); break; }
        const cd = IMPCB.cdHeroi(h, el.te.atr || SRD.pericias[el.te.per].a);
        const vivos = CB.inimAtivos();
        if (el.ef === 'heroi') { CB.addCond(h, el.cond, el.cond === 'escondido' ? 2 : 1); if (el.esq) CB.addCond(h, 'esquivando', 1); CB.log(`${h.nome} usa ${el.n.toLowerCase()} a seu favor.`, 'bom'); break; }
        if (el.ef === 'area') {
          const alvos = U.embaralha(vivos.slice()).slice(0, 2);
          const dados = el.menor ? `${Math.max(1, Math.ceil((h.nivel || 1) / 4))}d6` : IMPCB.dados(h);
          for (const m of alvos) {
            const s = CB.salvaguarda(m, el.sv, cd, {});
            let v = U.rolar(dados).total; if (s.ok) v = Math.floor(v / 2);
            if (v > 0) CB.dano(m, v, el.t, { fonte: h });
            CB.log(`${m.n}: ${v}${s.ok ? ' (metade)' : ''}.`, 'bom');
            if (el.cond && !s.ok) CB.addCond(m, el.cond, 2, el.sv, cd);
          }
          break;
        }
        if (el.ef === 'dano') {
          const s = CB.salvaguarda(alvo, el.sv, cd, {});
          let v = U.rolar(IMPCB.dados(h)).total; if (s.ok) v = Math.floor(v / 2);
          CB.dano(alvo, v, el.t, { fonte: h });
          CB.log(`${alvo.n}: ${v}${s.ok ? ' (metade)' : ''}.`, 'bom');
          if (el.cond && !s.ok) CB.addCond(alvo, el.cond, 2, el.sv, cd);
          break;
        }
        if (el.ef === 'cond') {
          const pool = el.mente ? vivos.filter(m => !IMPCB.semMente(m)) : vivos;
          const alvos = (el.alvos || 1) > 1 ? U.embaralha(pool.slice()).slice(0, el.alvos) : [alvo && pool.includes(alvo) ? alvo : pool[0]].filter(Boolean);
          if (!alvos.length) { CB.log('Não há em quem isso funcione.', 'mau'); break; }
          for (const m of alvos) {
            const s = CB.salvaguarda(m, el.sv, cd, {});
            if (!s.ok && CB.addCond(m, el.cond, el.cond === 'contido' ? 2 : 1, el.sv, cd)) CB.log(`${m.n}: ${SRD.cond[el.cond].n.toLowerCase()}.`, 'bom');
            else if (s.ok) CB.log(`${m.n} resiste.`, 'n');
          }
          if (el.heroi) CB.addCond(h, el.heroi, 1);
        }
        break;
      }
      default: break;
    }
    /* desfecho com tom: frase, consequência da aposta, recompensa e memória */
    const frase = o.texto ? IMPROVISO.resultado(h, imp, r, 'combate') : '';
    if (frase) CB.log(frase, 'n');
    if (o.texto || r.crit || r.desastre) IMPROVISO.depois(h, cls, imp, r, out, 'combate');
    IMPCB.despejar(out);
  },
  despejar(out) { for (const m of out) CB.log(m.t, m.k === 'bom' ? 'bom' : m.k === 'mau' ? 'mau' : 'n'); },
  coisa(texto) {
    const n = IMPROVISO.norm(texto || '');
    const m = n.match(/\b(cadeira|pedra|caneca|garrafa|banco|bota|galinha|queijo|panela|tijolo|osso|cranio|balde|tocha|elmo|escudo|repolho|abobora|sapato|livro)\b/);
    if (m) return IMPROVISO.artigo(m[1]).replace('cranio', 'crânio').replace('abobora', 'abóbora');
    const ter = { masmorra: 'um pedaço de osso', povoado: 'uma caneca de estanho', pantano: 'um torrão de lama', floresta: 'uma pinha dura', deserto: 'uma pedra', cinzal: 'um pedaço de carvão', montanha: 'uma pedra', neve: 'uma bola de gelo', planicie: 'um elmo velho', ermo: 'uma pedra' };
    return ter[IMPCB.terreno(CB.st)] || 'uma pedra';
  }
};

/* ---------- ganchos no combate ---------- */
(function () {
  if (typeof CB === 'undefined') return;
  const acoes0 = CB.acoes, exec0 = CB.executar, alvo0 = CB.escolherAlvo;
  CB.acoes = function (h) {
    const out = acoes0.call(CB, h);
    const t = CB.st && CB.st.turno;
    if (t && t.acao && CB.st.aguardando === h.id && !h.forma) {
      const i = out.findIndex(a => a.id === 'fim');
      out.splice(i < 0 ? out.length : i, 0, { id: 'improvisar', n: 'Improvisar…', custo: 'ação', grupo: 'imp', desc: 'Empurrar, agarrar, usar o lugar, enganar, negociar… ou descrever outra coisa.' });
    }
    return out;
  };
  CB.executar = function (h, a) {
    if (a && a.id === 'improvisar') {
      const st = CB.st;
      if (!st || !st.turno || st.aguardando !== h.id || !st.turno.acao) return;
      IMPCB.executar(h, a);
      if (st.fim) return;
      CB.verificarFim();
      return;
    }
    if (CB.st && CB.st.improv && a && a.id !== 'fim') delete CB.st.improv.finge[h.id];
    return exec0.call(CB, h, a);
  };
  /* quem finge de morto sai da mira enquanto durar (se sobrar alguém para mirar) */
  CB.escolherAlvo = function (m, atk) {
    const st = CB.st;
    const fing = st && st.improv && st.improv.finge;
    if (!fing || !Object.keys(fing).length) return alvo0.call(CB, m, atk);
    for (const [id, ate] of Object.entries(fing)) if (st.rodada > ate) delete fing[id];
    const ids = Object.keys(fing);
    if (!ids.length || m.lado !== 'inim') return alvo0.call(CB, m, atk);
    const outros = CB.inimigosDe(m).filter(x => CB.depe(x) && !ids.includes(x.id));
    if (!outros.length) return alvo0.call(CB, m, atk);
    const guard = ids.map(id => { const h = H.porId(id); const tinha = h && h.conds ? h.conds.slice() : null; if (h) h.conds = (h.conds || []).concat([{ id: 'banido', dur: 1, _imp: 1 }]); return [h, tinha]; });
    try { return alvo0.call(CB, m, atk); } finally { for (const [h, tinha] of guard) if (h) h.conds = tinha || (h.conds || []).filter(c => !c._imp); }
  };
})();
if (typeof CBUI !== 'undefined') {
  const acao0 = CBUI.acao;
  CBUI.acao = function (id) {
    if (id === 'improvisar') { const h = H.porId(G.combate && G.combate.aguardando); if (h) return IMPCB.menu(h); return; }
    return acao0.call(CBUI, id);
  };
}
if (typeof ACOES2 !== 'undefined') {
  Object.assign(ACOES2, {
    impcb(v) { IMPCB.escolher(v); },
    impcb_txt() { IMPCB.doTexto(); }
  });
}
