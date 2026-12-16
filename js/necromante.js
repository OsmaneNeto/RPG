/* Crônicas de Vaelmor — classe homebrew: Necromante (parte 1: regras, dados e ganchos do motor).
   Base de regras: System Reference Document 5.1 (SRD 5.1), de Wizards of the Coast LLC, sob Creative Commons Attribution 4.0
   (CC BY 4.0): conjuração, testes, espaços de magia e magias seguem o motor do jogo. A classe, a Procissão, os nomes e os textos
   são originais deste mundo.
   Módulo autocontido: ao carregar, registra a classe em SRD.classes e envolve funções do motor, sempre chamando a versão
   anterior (outros módulos envolvem as mesmas funções). A interface fica em js/necromante_2.js.

   Resumo das regras
   - Colher a Sombra: só depois de uma vitória, sobre inimigos derrotados naquela luta. Teste: d20 + INT + proficiência
     (H.atkMagia) contra CD 10 + 1,5 × ND, com vantagem se a necromante ou uma sombra dela derrubou o inimigo.
     Uma tentativa por corpo; falhou, o corpo vira cinza.
   - Nunca: chefes, Aspectos, Imperadores, invocados, aliados, crianças, e o que nunca foi carne
     (constructos, gosmas, elementais e plantas: não deixam sombra).
   - Teto de ND por nível (TETO), orçamento de ND guardado (ORCAMENTO), sombras em campo (CAMPO) e, em campo, ND somado até o teto.
   - A sombra: metade dos PV, dano × 3/4 (acima do ND 4, −3% de PV e −6% de dano por ponto de ND), morta-viva, vulnerável a radiante, sem regeneração, cura, invocação ou dreno;
     poderes de recarga (sopros etc.) entram na luta gastos; curas comuns fecham só metade nela.
     Caída, volta no descanso longo; morta por radiante, se desfaz de vez (no 7º nível, salvaguarda de INT CD 12 para só cair).
     Se a necromante cair, as sombras dela saem do campo (a Procissão se recolhe).
   - Custo: cada colheita põe cinza na alma (3 de cinza = +1 de trevas); gente (humanoides e corruptores) custa 3, o resto 1.
     Colher humanoide também custa 1 de reputação com a Fé da Morte Una.
   - Escalonamento: a Procissão pesa como heróis a mais, pelo peso (ND em campo ÷ teto × 0,1 de herói por nível: 0,1 no 1º, 1 no 10º):
     entra no CB.iniciar como marcadores de meio aliado (o mesmo 0,5 dos aliados de história), no CB.escalar (chefes e grupos
     pequenos) e no GER.orcar (encontros orçados). Só o 0,5 por sombra do motor não segurava: some no arredondamento das
     quantidades e não chega nos chefes nem nos encontros orçados. */
'use strict';

const NEC = {
  ID: 'necromante',
  VERSAO: 1,
  /* índice = nível (1 a 10). O jogo vai até o nível 10 (SRD.NIVEL_MAX); acima disso valem os números do 10º. */
  TETO: [0, 0.25, 0.5, 1, 2, 3, 4, 5, 6, 7, 8],
  ORCAMENTO: [0, 0.5, 1, 2, 3, 5, 6, 8, 10, 12, 14],
  CAMPO: [0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3],
  PV_F: 0.5,
  DANO_F: 0.75,
  ESCALA: true,
  SEM_SOMBRA: ['constructo', 'gosma', 'elemental', 'planta'],
  NUNCA: ['aspecto', 'imperador'],
  /* crianças e quase-crianças nunca viram sombra (não aparecem nem como opção) */
  PROIBIDOS: ['s_recruta'],
  GENTE: ['humanoide', 'corruptor'],
  /* a fórmula dos Despregadores de Brumafunda, dita baixo sobre o corpo */
  FORMULA: 'Tiro o prego do teu tornozelo. Teu passo agora é meu.',
  MAGIAS: ['toque_arrepiante', 'raio_gelo', 'poupar', 'maos_magicas', 'infligir', 'raio_nauseante', 'bracos_hadar', 'bruxaria', 'armadura_arcana', 'imobilizar', 'invisibilidade', 'toque_vampirico', 'medo'],
  NOMES: {
    gente: ['Ossian', 'Breda', 'Tomé', 'Ilma', 'Garro', 'Nuno', 'Selma', 'Vardo', 'Odila', 'Brás', 'Celina', 'Doroteu', 'Ema', 'Fausto', 'Gilda', 'Horácio', 'Leda', 'Mauro', 'Noémia', 'Quitéria'],
    alcunha: ['Sem-Prego', 'da Vala', 'Pé-Frio', 'do Brejo', 'de Cinza', 'Meia-Sombra', 'Passo-Mudo', 'Boca-Fechada', 'Tornozelo-Livre', 'da Última Cova'],
    bicho: ['Fuligem', 'Breu', 'Lama', 'Sarça', 'Vala', 'Musgo', 'Turfa', 'Névoa', 'Cinza', 'Carvão', 'Lodo', 'Tisna', 'Borra', 'Sereno', 'Brasa-Morta']
  },
  _plano: null,
  _mort: null,

  /* ---------- tabelas ---------- */
  eNec: h => !!(h && h.classe === NEC.ID && !h.morto),
  nv: h => U.clamp((h && h.nivel) || 1, 1, 10),
  teto: h => NEC.TETO[NEC.nv(h)],
  orcamento: h => NEC.ORCAMENTO[NEC.nv(h)],
  campoMax: h => NEC.CAMPO[NEC.nv(h)],
  guardaMax: h => NEC.campoMax(h) + 2,
  ndNum: nd => U.ndNum(String(nd)),
  ndTxt(v) { const s = { 0.125: '1/8', 0.25: '1/4', 0.5: '1/2' }[v]; return s || String(Math.round(v * 100) / 100).replace('.', ','); },
  cd: nd => 10 + Math.ceil(1.5 * NEC.ndNum(nd)),
  /* quanto maior o morto, mais a sombra perde do que era: acima do ND 4, −6% de força e −3% de PV por ponto de ND
     (ND 8: 38% dos PV e 51% da força) */
  fatores(nd) {
    const perda = U.clamp((NEC.ndNum(nd) - 4) * 0.06, 0, 0.24);
    return { pv: NEC.PV_F - perda / 2, dano: NEC.DANO_F - perda };
  },
  pvSombra: (b) => Math.max(1, Math.floor(b.pv * NEC.fatores(b.nd).pv)),
  bonus: h => H.atkMagia(h),
  lista(h) { if (!Array.isArray(h.procissao)) h.procissao = []; return h.procissao; },
  sombra: (h, sid) => (h ? NEC.lista(h).find(s => s.id === sid) : null) || null,
  usado: h => NEC.lista(h).reduce((t, s) => t + NEC.ndNum(s.nd), 0),
  necros: () => (typeof G !== 'undefined' && G ? H.grupo().filter(NEC.eNec) : []),

  /* ---------- elegibilidade de um corpo (monstro do combate) ---------- */
  motivo(h, m) {
    const b = m && BEST[m.id];
    if (!b || m.lado !== 'inim' || m.necSombra || b.aliado || m.aliado) return { oculto: 1 };
    if (NEC.PROIBIDOS.includes(m.id) || b.crianca || m.crianca) return { oculto: 1 };
    if (m.pv > 0) return { oculto: 1 };
    if (m.necColheita) return { feito: m.necColheita, motivo: m.necColheita === 'cinza' ? 'Virou cinza.' : 'Já anda na Procissão.' };
    if (m.invocado) return { motivo: 'Veio chamado de outro lugar e para lá voltou: não ficou corpo.' };
    if (m.chefe || b.chefe) return { motivo: 'A sombra de quem manda não cabe em procissão nenhuma.' };
    if (NEC.NUNCA.includes(b.tipo)) return { motivo: 'Não tem sombra: ela mesma é a sombra.' };
    if (NEC.SEM_SOMBRA.includes(b.tipo)) return { motivo: 'Nunca foi carne nem sangue: não deixa sombra para colher.' };
    const nd = NEC.ndNum(b.nd);
    if (nd > NEC.teto(h)) return { motivo: `Pesada demais para ${h.nome}: ND ${b.nd}, e o teto é ${NEC.ndTxt(NEC.teto(h))}.` };
    const cabe = NEC.usado(h) + nd <= NEC.orcamento(h) + 1e-9 && NEC.lista(h).length < NEC.guardaMax(h);
    return { ok: 1, nd: b.nd, cd: NEC.cd(b.nd), bonus: NEC.bonus(h), vant: m._necAbate === h.id, cabe, gente: NEC.GENTE.includes(b.tipo) };
  },
  /* corpos da última luta que a necromante pode ver (com o motivo de cada um) */
  candidatos(h) {
    const st = G && G.combate;
    if (!st || st.fim !== 'vitoria' || !NEC.eNec(h) || h.caiuMorto || !(st.herois || []).includes(h.id)) return [];
    return st.inim.map(m => Object.assign({ m }, NEC.motivo(h, m))).filter(x => !x.oculto);
  },
  podeColherAlgum: h => NEC.candidatos(h).some(x => x.ok),

  /* ---------- a colheita ---------- */
  colher(h, uid) {
    const st = G && G.combate;
    const m = st && st.inim.find(x => x.uid === uid);
    if (!m || st.fim !== 'vitoria') return { ok: false, texto: 'Não há corpo para colher.' };
    CB.st = st;
    const e = NEC.motivo(h, m);
    if (!e.ok) return { ok: false, texto: e.motivo || 'Não dá.' };
    const r = rolarD20(e.vant, false, SRD.racas[h.raca] && SRD.racas[h.raca].sortudo);
    const total = r.v + e.bonus;
    const ok = total >= e.cd;
    m.necColheita = ok ? 'colhida' : 'cinza';
    const rol = `${r.dados.join('/')}${r.modo === 'vant' ? ' (vantagem)' : ''} ${U.sinal(e.bonus)} = ${total} contra CD ${e.cd}`;
    const texto = `${h.nome} se ajoelha sobre ${m.n} e diz baixo: "${NEC.FORMULA}" (${rol})`;
    CB.log(texto + '.', 'magia');
    if (!ok) {
      CB.log(`A sombra escapa. O corpo de ${m.n} vira cinza entre os dedos de ${h.nome}.`, 'mau');
      registrar(`${h.nome} tentou colher a sombra de ${BEST[m.id].n.toLowerCase()} e só ficou com cinza.`, 'trevas');
      return { ok: false, texto: `${texto}. A sombra escapa e o corpo vira cinza.`, rol };
    }
    const s = NEC.novaSombra(h, m.id);
    const msgs = NEC.custo(h, BEST[m.id]);
    CB.log(`A sombra de ${m.n} se descola do chão e vai atrás de ${h.nome}.`, 'bom');
    registrar(`${h.nome} colheu a sombra de ${BEST[m.id].n.toLowerCase()}.`, 'trevas');
    return { ok: true, s, cabe: NEC.cabeGuardar(h, s), texto: `${texto}. A sombra se descola do chão e vai atrás de ${h.nome}.`, msgs, rol };
  },
  /* o preço: cinza na alma (3 de cinza = 1 de trevas) e, para gente, a Fé da Morte Una */
  custo(h, b) {
    const gente = NEC.GENTE.includes(b.tipo);
    h.necCinza = (h.necCinza || 0) + (gente ? 3 : 1);
    const fx = [];
    while (h.necCinza >= 3) { h.necCinza -= 3; fx.push({ trevas: 1 }); }
    if (b.tipo === 'humanoide') fx.push({ rep: 'igreja', v: -1 });
    return fx.length ? aplicarEfeitos(fx, { ator: h.id }) : [];
  },
  novaSombra(h, baseId, nome) {
    const b = BEST[baseId];
    const pvMax = NEC.pvSombra(b);
    return { id: 's' + U.uid(), base: baseId, nome: nome || NEC.sugerirNome(b, h), nd: String(b.nd), tipo: b.tipo, pv: pvMax, pvMax, estado: 'pronta', escolta: false, campo: false, dia: Math.floor((G && G.dia) || 1), onde: (G && G.local) || null, abates: 0 };
  },
  sugerirNome(b, h) {
    const usados = new Set(h ? NEC.lista(h).map(s => s.nome) : []);
    for (let i = 0; i < 20; i++) {
      const n = b && b.tipo === 'humanoide' ? `${U.pick(NEC.NOMES.gente)} ${U.pick(NEC.NOMES.alcunha)}` : U.pick(NEC.NOMES.bicho);
      if (!usados.has(n)) return n;
    }
    return `${U.pick(NEC.NOMES.bicho)} ${NEC.lista(h || { procissao: [] }).length + 1}`;
  },
  cabeGuardar: (h, s, livres) => {
    const fora = new Set(livres || []);
    const resto = NEC.lista(h).filter(x => !fora.has(x.id));
    return resto.reduce((t, x) => t + NEC.ndNum(x.nd), 0) + NEC.ndNum(s.nd) <= NEC.orcamento(h) + 1e-9 && resto.length < NEC.guardaMax(h);
  },
  /* guarda a sombra (se couber); entra na escolta se couber em campo */
  guardar(h, s, livres) {
    if (livres && livres.length) for (const sid of livres) NEC.dispensar(h, sid, 'para abrir lugar');
    if (!NEC.cabeGuardar(h, s)) return false;
    NEC.lista(h).push(s);
    s.escolta = NEC.cabeEscolta(h, s);
    return true;
  },
  dispensar(h, sid, porque) {
    const s = NEC.sombra(h, sid);
    if (!s || s.campo) return false;
    h.procissao = NEC.lista(h).filter(x => x.id !== sid);
    registrar(`${h.nome} dispensou ${s.nome}${porque ? ' ' + porque : ''}: a sombra deitou e não anda mais.`, 'n');
    return s;
  },
  renomear(h, sid, nome) {
    const s = NEC.sombra(h, sid);
    const n = String(nome || '').replace(/[<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 30);
    if (!s || !n) return false;
    s.nome = n;
    return true;
  },
  /* sombra pronta para a próxima luta: cabe na escolta (contagem e ND somado até o teto) */
  escolta: h => NEC.lista(h).filter(s => s.escolta),
  cabeEscolta(h, s) {
    const outras = NEC.lista(h).filter(x => x.escolta && x.id !== s.id);
    return outras.length < NEC.campoMax(h) && outras.reduce((t, x) => t + NEC.ndNum(x.nd), 0) + NEC.ndNum(s.nd) <= NEC.teto(h) + 1e-9;
  },
  alternarEscolta(h, sid, quer) {
    const s = NEC.sombra(h, sid);
    if (!s) return false;
    if (!quer) { s.escolta = false; return true; }
    if (!NEC.cabeEscolta(h, s)) return false;
    s.escolta = true;
    return true;
  },
  /* para conteúdo de história: dá uma sombra pronta (respeita o orçamento) */
  darSombra(h, baseId, nome) {
    if (!NEC.eNec(h) || !BEST[baseId]) return null;
    const s = NEC.novaSombra(h, baseId, nome);
    return NEC.guardar(h, s) ? s : null;
  },

  /* ---------- a sombra em combate ---------- */
  fichaCombate(h, s) {
    const b = BEST[s.base];
    const m = JSON.parse(JSON.stringify(b));
    for (const k of ['chefe', 'lend', 'fases', 'aura', 'regen', 'drena', 'turnos', 'fort', 'aliado', 'semEscala', 'asp', 'imp', 'matilhaChefe']) delete m[k];
    m.ac = (m.ac || []).filter(a => !a.cura && !a.inv);
    if (!m.ac.length) m.ac = [{ n: 'Toque da Cova', a: 2 + H.prof(h), d: '1d6+1', t: 'necro' }];
    const nomes = new Set(m.ac.map(a => a.n));
    if (m.multi) { m.multi = m.multi.filter(n => nomes.has(n)); if (!m.multi.length) delete m.multi; }
    const imu = new Set([...(m.imu || []).filter(t => t !== 'rad'), 'ven']);
    m.imu = [...imu];
    m.res = [...new Set([...(m.res || []).filter(t => t !== 'rad'), 'necro'])].filter(t => !imu.has(t));
    m.vul = [...new Set([...(m.vul || []).filter(t => !imu.has(t)), 'rad'])];
    m.cimu = [...new Set([...(m.cimu || []), 'envenenado'])];
    Object.assign(m, {
      uid: 'ns' + s.id, id: 'nec:' + s.base, n: s.nome, tipo: 'morto-vivo', lado: 'alia', pvMax: s.pvMax, pv: U.clamp(s.pv, 1, s.pvMax),
      conds: [], rec: {}, fasesFeitas: [], dmgB: 0, caB: 0, atkB: 0, cdB: 0, svB: 0, dmgF: NEC.fatores(b.nd).dano, fogo: false, lendRest: 0, resistLend: 0,
      ouro: '0', necSombra: { dono: h.id, sid: s.id }, sombraDe: b.n
    });
    /* poderes de recarga (sopros, gritos, feitiços) começam gastos: a sombra precisa de fôlego para lembrar deles */
    for (const a of m.ac) if (a.rec) m.rec[a.n] = false;
    return m;
  },
  emCampo: h => (CB.st ? CB.st.npc.filter(m => m.necSombra && m.necSombra.dono === h.id && m.pv > 0) : []),
  ndEmCampo: h => NEC.emCampo(h).reduce((t, m) => { const b = BEST[NEC.baseDe(m)]; return t + (b ? NEC.ndNum(b.nd) : 0); }, 0),
  baseDe: m => String(m.id || '').replace(/^nec:/, ''),
  cabeEmCampo(h, s) {
    const em = NEC.emCampo(h);
    return em.length < NEC.campoMax(h) && NEC.ndEmCampo(h) + NEC.ndNum(s.nd) <= NEC.teto(h) + 1e-9;
  },
  chamaveis: h => NEC.lista(h).filter(s => s.estado === 'pronta' && s.pv > 0 && !s.campo && BEST[s.base] && NEC.cabeEmCampo(h, s)),
  /* peso da Procissão, em heróis: cada necromante soma (ND em campo ÷ teto) × (um décimo de herói por nível: 0,1 no 1º, 1 no 10º) */
  pesoNivel: h => 0.1 * NEC.nv(h),
  pesoPlano(plano) {
    const por = {};
    for (const p of plano || []) por[p.h.id] = (por[p.h.id] || 0) + NEC.ndNum(p.s.nd);
    let t = 0;
    for (const [id, nd] of Object.entries(por)) { const h = H.porId(id); if (h) t += Math.min(1, nd / Math.max(0.125, NEC.teto(h))) * NEC.pesoNivel(h); }
    return t;
  },
  /* arredonda sorteando a fração (na média, soma o peso certo) */
  sorteio: x => Math.floor(x) + (Math.random() < x - Math.floor(x) ? 1 : 0),
  /* quem entra sozinho no começo da luta: a escolta pronta de cada necromante de pé */
  planoCombate() {
    const plano = [];
    for (const h of H.ativos().filter(NEC.eNec)) {
      if (CB.tem(h, 'esquecido')) continue;
      let n = 0, nd = 0;
      for (const s of NEC.lista(h)) {
        if (!s.escolta || s.estado !== 'pronta' || s.pv <= 0 || !BEST[s.base]) continue;
        const v = NEC.ndNum(s.nd);
        if (n >= NEC.campoMax(h) || nd + v > NEC.teto(h) + 1e-9) continue;
        n++; nd += v;
        plano.push({ h, s });
      }
    }
    return plano;
  },
  /* põe a sombra na ordem de iniciativa: no começo, pela rolagem; no meio da luta, logo depois de quem chamou */
  porEmCampo(st, h, s, logo) {
    const m = NEC.fichaCombate(h, s);
    st.npc.push(m);
    s.campo = true;
    const v = U.d20() + (m.m ? m.m[1] : 0);
    const ref = { k: 'm', uid: m.uid };
    if (logo) {
      st.ordem.splice(st.idx + 1, 0, ref);
      if (Array.isArray(st.iniciativa)) st.iniciativa.splice(st.idx + 1, 0, { nome: m.n, v });
    } else {
      const ini = Array.isArray(st.iniciativa) && st.iniciativa.length === st.ordem.length ? st.iniciativa : null;
      let i = ini ? ini.findIndex(x => x.v < v) : st.ordem.length;
      if (i < 0) i = st.ordem.length;
      st.ordem.splice(i, 0, ref);
      if (ini) ini.splice(i, 0, { nome: m.n, v });
    }
    return { m, v };
  },
  injetar(st, plano) {
    const porDono = {};
    for (const { h, s } of plano) {
      const { m, v } = NEC.porEmCampo(st, h, s, false);
      (porDono[h.id] = porDono[h.id] || []).push(`${m.n} (${m.sombraDe.toLowerCase()}, iniciativa ${v})`);
    }
    for (const [id, l] of Object.entries(porDono)) CB.log(`A Procissão de ${H.porId(id).nome} entra na luta: ${U.lista(l)}.`, 'sis');
  },
  tirarDeCampo(st, m) {
    const i = st.npc.indexOf(m);
    if (i >= 0) st.npc.splice(i, 1);
    const j = st.ordem.findIndex(r => r.k === 'm' && r.uid === m.uid);
    if (j >= 0) {
      st.ordem.splice(j, 1);
      if (Array.isArray(st.iniciativa) && st.iniciativa.length > j) st.iniciativa.splice(j, 1);
      if (j <= st.idx) st.idx--;
    }
  },
  /* a necromante caiu: as sombras dela saem do campo, inteiras, e podem ser chamadas de novo */
  recolher(h) {
    const st = CB.st;
    if (!st) return;
    const lista = st.npc.filter(m => m.necSombra && m.necSombra.dono === h.id && m.pv > 0);
    if (!lista.length) return;
    for (const m of lista) {
      const s = NEC.sombra(h, m.necSombra.sid);
      if (s) { s.pv = m.pv; s.campo = false; }
      NEC.tirarDeCampo(st, m);
    }
    if (st.necMarca) delete st.necMarca[h.id];
    CB.log(`Sem ${h.nome} de pé, a Procissão se recolhe para dentro da sombra ${H.genero(h, 'dele')}.`, 'mau');
  },
  /* uma sombra caiu na luta */
  sombraCaiu(m, tipo) {
    const h = H.porId(m.necSombra.dono);
    const s = h && NEC.sombra(h, m.necSombra.sid);
    if (!s) return;
    s.campo = false; s.pv = 0;
    if (tipo === 'rad') {
      let salva = false;
      if (h.nivel >= 7 && !h.morto) {
        const d = U.d20(), tot = d + H.mod(h, 'int');
        salva = tot >= 12;
        CB.log(`Vigília dos Cravos: ${h.nome} segura ${m.n} contra a luz (${d} ${U.sinal(H.mod(h, 'int'))} = ${tot} contra CD 12) — ${salva ? 'segura' : 'não segura'}.`, salva ? 'bom' : 'mau');
      }
      if (!salva) {
        h.procissao = NEC.lista(h).filter(x => x.id !== s.id);
        m.necDesfeita = true;
        CB.log(`A luz atravessa ${m.n}. A sombra se desfaz de vez e não volta mais.`, 'morte');
        registrar(`A luz desfez ${s.nome}, sombra da Procissão de ${h.nome}.`, 'morte');
        return;
      }
    }
    s.estado = 'caida';
    CB.log(`${m.n} se desmancha no chão. Volta depois de um descanso longo.`, 'mau');
  },
  /* fim da luta: o que sobrou de pé guarda os PV para a próxima */
  sincronizar(st) {
    if (!st) return;
    for (const m of st.npc) {
      if (!m.necSombra) continue;
      const h = H.porId(m.necSombra.dono);
      const s = h && NEC.sombra(h, m.necSombra.sid);
      if (!s) continue;
      if (m.pv > 0) s.pv = Math.min(s.pvMax, m.pv);
      s.campo = false;
    }
    if (st.necMarca) for (const id of Object.keys(st.necMarca)) NEC.limparMarca(st, id);
  },
  limparMarca(st, hid) {
    const mk = st.necMarca && st.necMarca[hid];
    if (!mk) return;
    delete st.necMarca[hid];
    const al = st.inim.find(x => x.uid === mk.alvo);
    if (al && !Object.values(st.necMarca).some(o => o.alvo === al.uid)) CB.tira(al, 'apontado');
  },

  /* ---------- ações de combate da necromante ---------- */
  executar(h, a, t) {
    const st = CB.st;
    const op = a.opc || {};
    if (CB.tem(h, 'esquecido')) { CB.log(`${h.nome} não lembra das palavras.`, 'mau'); return; }
    switch (a.id) {
      case 'nec_chamar': {
        if (!t.acao) return;
        const lista = NEC.chamaveis(h);
        const s = lista.find(x => x.id === op.sid) || lista[0];
        if (!s) return;
        t.acao = false;
        const { m } = NEC.porEmCampo(st, h, s, true);
        CB.log(`${h.nome} chama ${m.n} pelo nome, e a sombra sai de trás dos calcanhares ${H.genero(h, 'dele')}.`, 'bom');
        break;
      }
      case 'nec_apontar': {
        if (!t.bonus || h.nivel < 2) return;
        const al = CB.acharAlvo(a.alvo) || CB.inimAtivos()[0];
        if (!al || al.lado !== 'inim') return;
        t.bonus = false;
        st.necMarca = st.necMarca || {};
        if (st.necMarca[h.id]) NEC.limparMarca(st, h.id);
        st.necMarca[h.id] = { alvo: al.uid };
        CB.addCond(al, 'apontado', 99);
        CB.log(`${h.nome} aponta ${al.n} para os mortos. A Procissão vira a cabeça ao mesmo tempo.`, 'bom');
        break;
      }
      case 'nec_passo': {
        if (!t.bonus || h.nivel < 6 || !h.rec.passo) return;
        const em = NEC.emCampo(h);
        const m = em.find(x => x.uid === op.uid) || em[0];
        if (!m) return;
        t.bonus = false; h.rec.passo = 0;
        h.pos = 'tras';
        for (const c of ['contido', 'caido', 'afogando']) CB.tira(h, c);
        CB.addCond(m, 'escondido', 2);
        CB.log(`${h.nome} e ${m.n} trocam de lugar num piscar de sombra. ${h.nome} reaparece na retaguarda, livre.`, 'bom');
        break;
      }
      case 'nec_cortejo': {
        if (!t.acao || h.nivel < 10 || !h.rec.cortejo) return;
        const em = NEC.emCampo(h).filter(m => !CB.incap(m));
        if (!em.length) return;
        t.acao = false; h.rec.cortejo = 0;
        CB.log(`${h.nome} bate o pé três vezes no chão. A Procissão marcha fora da vez.`, 'magia');
        for (const m of em) {
          if (st.fim || !CB.inimAtivos().length) break;
          if (m.pv > 0) CB.turnoIA(m);
        }
        break;
      }
      default: break;
    }
  },

  /* ---------- descanso ---------- */
  descansoLongo(ids) {
    const msgs = [];
    for (const id of ids) {
      const h = H.porId(id);
      if (!NEC.eNec(h)) continue;
      let voltaram = 0;
      for (const s of NEC.lista(h)) { if (s.estado === 'caida') voltaram++; s.estado = 'pronta'; s.pv = s.pvMax; s.campo = false; }
      if (voltaram) msgs.push({ k: 'bom', t: `A Procissão de ${h.nome} se recompõe: ${voltaram} sombra${voltaram > 1 ? 's andam' : ' anda'} de novo.` });
    }
    return msgs;
  },
  descansoCurto(ids) {
    const msgs = [];
    for (const id of ids) {
      const h = H.porId(id);
      if (!NEC.eNec(h) || h.nivel < 7) continue;
      let n = 0;
      for (const s of NEC.lista(h)) if (s.estado === 'pronta' && s.pv < s.pvMax) { s.pv = Math.min(s.pvMax, s.pv + Math.ceil(s.pvMax / 2)); n++; }
      if (n) msgs.push({ k: 'bom', t: `Vigília dos Cravos: as sombras de ${h.nome} se refazem um pouco.` });
    }
    return msgs;
  },

  /* ---------- saves ---------- */
  migrar() {
    if (!G || !Array.isArray(G.herois)) return;
    const st = G.combate;
    for (const h of G.herois) {
      if (h.classe !== NEC.ID) continue;
      h.necCinza = +h.necCinza || 0;
      const vistos = new Set();
      h.procissao = NEC.lista(h).filter(s => s && typeof s === 'object' && s.base && BEST[s.base] && !vistos.has(s.id) && vistos.add(s.id)).map(s => {
        const pvMax = Math.max(1, +s.pvMax || NEC.pvSombra(BEST[s.base]));
        const emLuta = !!(st && !st.fim && (st.npc || []).some(m => m.necSombra && m.necSombra.sid === s.id && m.pv > 0));
        const pv = s.pv === undefined || s.pv === null ? pvMax : U.clamp(+s.pv || 0, 0, pvMax);
        return Object.assign({ abates: 0, dia: 1, onde: null }, s, {
          id: String(s.id || 's' + U.uid()), nome: String(s.nome || BEST[s.base].n).slice(0, 30), nd: String(s.nd || BEST[s.base].nd), tipo: s.tipo || BEST[s.base].tipo,
          pvMax, pv, estado: s.estado === 'caida' || pv <= 0 ? 'caida' : 'pronta', escolta: !!s.escolta, campo: emLuta
        });
      });
      if (h.rec) { const rm = recursosMax(h); for (const k of ['passo', 'cortejo']) if (rm[k] !== undefined && h.rec[k] === undefined) h.rec[k] = rm[k]; }
    }
  }
};

/* ---------- a classe ---------- */
SRD.cond.apontado = { n: 'Apontado', d: 'Uma necromante apontou este alvo: as sombras dela atacam só ele, com vantagem.' };
SRD.classes[NEC.ID] = {
  n: 'Necromante', dv: 8, prim: 'int', sv: ['con', 'int'], arm: ['leve'], armas: ['simples'],
  nPer: 2, per: ['arcanismo', 'furtividade', 'historia', 'intimidacao', 'intuicao', 'investigacao', 'medicina', 'religiao'],
  kit: { arma: 'adaga', arma2: 'besta_leve', armadura: 'couro' }, bolsa: [['adaga', 1]],
  conj: 'int', tipoConj: 'conhecidas', slots: 'meio', sub: 'Senda dos Despregadores',
  desc: 'Em Vaelmor os mortos não ficam deitados. Em Brumafunda os coveiros pregam o tornozelo de cada defunto para que ele não ande; a necromante arranca o prego e leva a sombra junto. Não comanda exércitos: guia uma procissão curta, que cobra caro de quem vai na frente.',
  carac: {
    1: [['Conjuração', 'Magias de necromante com Inteligência: truques desde o 1º nível, magias conhecidas e espaços de meia conjuração a partir do 2º.'],
      ['Colher a Sombra', 'Depois de vencer uma luta, tenta prender a sombra de um inimigo derrotado: d20 + INT + proficiência contra CD 10 + 1,5 × ND, com vantagem se você ou uma sombra sua o derrubou. Uma tentativa por corpo; se falhar, o corpo vira cinza. O ND máximo sobe com o nível (1/4 no 1º, 8 no 10º). Chefes, Aspectos, Imperadores, invocados e o que nunca foi carne (constructos, gosmas, elementais e plantas) não deixam sombra. Cada colheita custa trevas, e colher gente custa mais.'],
      ['A Procissão', 'Você guarda sombras até um orçamento de ND (1/2 no 1º, 14 no 10º) e leva para a luta uma delas (duas no 5º, três no 9º), com o ND somado até o seu teto. A sombra tem metade dos PV de quem foi e bate com três quartos da força (as maiores perdem mais: de ND 5 para cima, um pouco a cada ponto; uma de ND 8 fica com 38% dos PV e 51% da força), entra na luta sem fôlego para os poderes de recarga (sopros e afins), é morta-viva e vulnerável a radiante, e curas comuns fecham só metade nela. A Procissão também atrai mais inimigos, como qualquer aliado. Caída, volta no descanso longo; morta por luz radiante, se desfaz de vez. Se você cair, a Procissão se recolhe.'],
      ['Chamar a Sombra', 'Ação: traz para a luta uma sombra pronta que caiba em campo.']],
    2: [['Apontar o Morto', 'Ação bônus: escolha um inimigo. Até o seu próximo turno, suas sombras atacam só ele, e com vantagem.']],
    3: [['Mortalha', 'Uma vez por rodada, quando um inimigo fere você, uma sombra em campo se põe na frente e recebe o golpe no seu lugar (o golpe inteiro daquele inimigo nesta vez, com os efeitos). O que passar dos PV dela chega em você. Dá para desligar na ficha.']],
    4: [['Incremento no Valor de Atributo', '+2 em um atributo ou +1 em dois.']],
    5: [['Procissão Maior', 'Duas sombras em campo.'], ['Magias de 2º círculo', 'Novos espaços de magia.']],
    6: [['Passo da Sombra', 'Ação bônus, uma vez por descanso curto: você troca de lugar com uma sombra em campo. Vai para a retaguarda e se livra de contido, caído e afogando; a sombra ataca com vantagem na próxima vez.']],
    7: [['Vigília dos Cravos', 'No descanso curto, suas sombras recuperam metade dos PV. Quando uma sombra seria desfeita por dano radiante, você rola d20 + INT contra CD 12: se passar, ela só cai.']],
    8: [['Incremento no Valor de Atributo', '+2 em um atributo ou +1 em dois.']],
    9: [['Procissão Plena', 'Três sombras em campo.'], ['Magias de 3º círculo', 'Novos espaços de magia.']],
    10: [['Cortejo', 'Ação, uma vez por descanso longo: todas as suas sombras em campo agem agora, fora da vez.']]
  }
};
SRD.truques[NEC.ID] = [2, 2, 2, 3, 3, 3, 3, 3, 3, 3];
SRD.conhecidas[NEC.ID] = [0, 2, 3, 3, 4, 4, 5, 5, 6, 6];
for (const id of NEC.MAGIAS) { const m = SRD.magias[id]; if (m && !m.cls.includes(NEC.ID)) m.cls.push(NEC.ID); }
if (typeof RECARGA_CURTA !== 'undefined' && !RECARGA_CURTA.includes('passo')) RECARGA_CURTA.push('passo');

/* ---------- ganchos no motor (cada um chama a versão anterior) ---------- */
(function () {
  /* recursos de classe: Passo da Sombra (descanso curto) e Cortejo (descanso longo) */
  const recMax = recursosMax;
  recursosMax = function (h) { // eslint-disable-line no-global-assign
    const r = recMax.apply(this, arguments);
    if (h && h.classe === NEC.ID) { if (h.nivel >= 6) r.passo = 1; if (h.nivel >= 10) r.cortejo = 1; }
    return r;
  };

  /* criação: Inteligência, depois Constituição e Destreza */
  if (typeof CRI !== 'undefined' && CRI.ordemAtributos) {
    const ordem = CRI.ordemAtributos;
    CRI.ordemAtributos = function (cls) {
      if (cls && cls === SRD.classes[NEC.ID]) return ['int', 'con', 'des', 'sab', 'for', 'car'];
      return ordem.apply(this, arguments);
    };
  }

  /* a necromante começa atrás da Procissão */
  const pref = CB.preferePosicao;
  CB.preferePosicao = function (h) { if (h && h.classe === NEC.ID) return 'tras'; return pref.apply(this, arguments); };

  /* a escolta entra na luta e pesa no escalonamento: o CB.iniciar conta 0,5 por aliado, então a Procissão entra como
     marcadores de meio aliado (pelo peso, não pela contagem: uma sombra pequena no 1º pesa meio herói, um dragão no 10º, um);
     chefes e grupos pequenos (CB.escalar) e os encontros orçados (GER.orcar) também enxergam esse peso. */
  const iniciar = CB.iniciar;
  CB.iniciar = function (def) {
    if (typeof NEC_UI !== 'undefined' && NEC_UI.tardio) NEC_UI.tardio();
    try { for (const h of H.todos()) if (h.classe === NEC.ID) for (const s of NEC.lista(h)) s.campo = false; } catch (e) { console.error(e); }
    let plano = [];
    try { plano = NEC.planoCombate(); } catch (e) { console.error(e); plano = []; }
    let d = def;
    const peso = plano.length && NEC.ESCALA ? NEC.pesoPlano(plano) : 0;
    const k = peso ? NEC.sorteio(peso * 2) : 0;
    if (k) d = Object.assign({}, def, { aliados: [...((def && def.aliados) || []), ...Array.from({ length: k }, (_, i) => '_nec_sombra_' + i)] });
    NEC._plano = plano.length ? plano : null;
    NEC._extra = peso ? NEC.sorteio(peso) : 0;
    try { return iniciar.call(this, d); } finally { NEC._plano = null; NEC._extra = 0; }
  };
  const escalar = CB.escalar;
  CB.escalar = function (m, n) {
    if (NEC._plano && NEC._extra && m && m.lado !== 'alia') { const a = [...arguments]; a[1] = Math.min(6, (n || 1) + NEC._extra); return escalar.apply(this, a); }
    return escalar.apply(this, arguments);
  };
  if (typeof GER !== 'undefined' && GER.orcar) {
    const orcar = GER.orcar;
    GER.orcar = function () {
      let k = 0;
      try { k = NEC.ESCALA && G ? NEC.sorteio(NEC.pesoPlano(NEC.planoCombate())) : 0; } catch (e) { k = 0; }
      const ativos = H.ativos;
      const reais = k ? ativos.call(H) : [];
      if (!k || !reais.length) return orcar.apply(this, arguments);
      H.ativos = () => reais.concat(Array.from({ length: k }, () => reais[0]));
      try { return orcar.apply(this, arguments); } finally { H.ativos = ativos; }
    };
  }

  const iniciarTurno = CB.iniciarTurno;
  CB.iniciarTurno = function () {
    const st = CB.st;
    NEC._mort = null;
    try {
      if (st && NEC._plano && !st.necInj) { st.necInj = 1; NEC.injetar(st, NEC._plano); }
      if (st && st.necMarca && !st.fim) { const ref = st.ordem[st.idx]; if (ref && ref.k === 'h' && st.necMarca[ref.id]) NEC.limparMarca(st, ref.id); }
    } catch (e) { console.error(e); }
    return iniciarTurno.apply(this, arguments);
  };

  /* sem a dona de pé, a sombra não age (e sai de campo) */
  const turnoIA = CB.turnoIA;
  CB.turnoIA = function (m) {
    if (m && m.necSombra) {
      const h = H.porId(m.necSombra.dono);
      if (!h || h.morto || h.caiuMorto || h.pv <= 0) { if (h) NEC.recolher(h); else NEC.tirarDeCampo(CB.st, m); return; }
    }
    return turnoIA.apply(this, arguments);
  };

  /* Apontar o Morto: as sombras vão no alvo apontado, com vantagem */
  const escolherAlvo = CB.escolherAlvo;
  CB.escolherAlvo = function (m) {
    if (m && m.necSombra && CB.st && CB.st.necMarca) {
      const mk = CB.st.necMarca[m.necSombra.dono];
      const al = mk && CB.st.inim.find(x => x.uid === mk.alvo);
      if (al && CB.depe(al) && !CB.tem(al, 'banido')) return al;
    }
    return escolherAlvo.apply(this, arguments);
  };
  const vantAtaque = CB.vantAtaque;
  CB.vantAtaque = function (at, alvo) {
    const r = vantAtaque.apply(this, arguments);
    if (r && at && at.necSombra && alvo && CB.st && CB.st.necMarca) { const mk = CB.st.necMarca[at.necSombra.dono]; if (mk && mk.alvo === alvo.uid) r.vant = true; }
    return r;
  };

  /* dano: Mortalha, quem derrubou quem, sombras que caem, a necromante que cai */
  const dano = CB.dano;
  CB.dano = function (alvo, valor, tipo, op) {
    op = op || {};
    const st = CB.st;
    if (st && alvo && valor > 0 && CB.eHeroi(alvo) && alvo.classe === NEC.ID && alvo.nivel >= 3 && alvo.pv > 0 && alvo.necMortalha !== false
      && !op._necMortalha && op.fonte && !CB.eHeroi(op.fonte) && op.fonte.lado === 'inim') {
      st.necMort = st.necMort || {};
      const marca = st.necMort[alvo.id];
      const mesma = marca && marca.r === st.rodada && NEC._mort && NEC._mort.alvo === alvo.id && NEC._mort.fonte === op.fonte.uid;
      let guarda = null;
      if (mesma) guarda = NEC.emCampo(alvo).find(m => m.uid === NEC._mort.guarda) || null;
      else if (!marca || marca.r !== st.rodada) guarda = NEC.emCampo(alvo).filter(m => !CB.incap(m)).sort((a, b) => b.pv - a.pv)[0] || null;
      if (guarda) {
        st.necMort[alvo.id] = { r: st.rodada, f: op.fonte.uid };
        NEC._mort = { alvo: alvo.id, fonte: op.fonte.uid, guarda: guarda.uid };
        if (!mesma) CB.log(`${guarda.n} se põe na frente de ${alvo.nome} (Mortalha).`, 'bom');
        const pvAntes = guarda.pv;
        const ap = CB.dano(guarda, valor, tipo, Object.assign({}, op, { _necMortalha: 1 }));
        let resto = 0;
        if (guarda.pv <= 0 && ap > pvAntes) resto = Math.round((ap - pvAntes) * valor / ap);
        return resto > 0 ? CB.dano(alvo, resto, tipo, Object.assign({}, op, { _necMortalha: 1 })) : 0;
      }
    }
    const antes = alvo ? alvo.pv : 0;
    const r = dano.call(this, alvo, valor, tipo, op);
    try {
      if (alvo && antes > 0 && alvo.pv <= 0) {
        if (!CB.eHeroi(alvo)) {
          const f = op.fonte;
          if (alvo.lado === 'inim' && !alvo._necAbate && f) {
            alvo._necAbate = CB.eHeroi(f) ? f.id : (f.necSombra ? f.necSombra.dono : null);
            if (f.necSombra) { const h = H.porId(f.necSombra.dono); const s = h && NEC.sombra(h, f.necSombra.sid); if (s) s.abates = (s.abates || 0) + 1; }
          }
          if (alvo.necSombra) NEC.sombraCaiu(alvo, tipo);
        } else if (alvo.classe === NEC.ID) NEC.recolher(alvo);
      }
    } catch (e) { console.error(e); }
    return r;
  };

  /* a Mortalha leva junto os efeitos do golpe que ela segurou */
  const addCond = CB.addCond;
  CB.addCond = function (e, id) {
    const mk = NEC._mort;
    if (mk && e && CB.eHeroi(e) && mk.alvo === e.id && SRD.cond[id] && !SRD.cond[id].bom && CB.st) {
      const a = CB.atual();
      if (a && a.uid === mk.fonte) { CB.log(`A Mortalha segura também o efeito: ${e.nome} não fica ${SRD.cond[id].n.toLowerCase()}.`); return false; }
    }
    return addCond.apply(this, arguments);
  };

  /* carne morta fecha devagar: curas comuns restauram metade numa sombra */
  const curar = CB.curar;
  CB.curar = function (alvo, valor) {
    if (alvo && alvo.necSombra && valor > 0) { const a = [...arguments]; a[1] = Math.ceil(valor / 2); return curar.apply(this, a); }
    return curar.apply(this, arguments);
  };

  /* fim da luta: guarda os PV de quem ficou de pé */
  const encerrar = CB.encerrar;
  CB.encerrar = function () {
    const r = encerrar.apply(this, arguments);
    try { NEC.sincronizar(CB.st); } catch (e) { console.error(e); }
    return r;
  };

  /* ações da necromante no painel de combate */
  const acoes = CB.acoes;
  CB.acoes = function (h) {
    const out = acoes.apply(this, arguments);
    try {
      const st = CB.st, t = st && st.turno;
      if (!NEC.eNec(h) || !t || st.aguardando !== h.id || CB.tem(h, 'esquecido')) return out;
      const extra = [];
      const em = NEC.emCampo(h);
      if (t.acao) {
        const ch = NEC.chamaveis(h);
        if (ch.length) extra.push({ id: 'nec_chamar', n: 'Chamar a Sombra', custo: 'ação', grupo: 'hab', desc: `Traz para a luta ${ch.length > 1 ? 'uma de ' + ch.length + ' sombras prontas' : ch[0].nome}.` });
        if (h.nivel >= 10 && h.rec.cortejo && em.some(m => !CB.incap(m))) extra.push({ id: 'nec_cortejo', n: 'Cortejo', custo: 'ação', grupo: 'hab', desc: 'Todas as suas sombras em campo agem agora (1 por descanso longo).' });
      }
      if (t.bonus && em.length && CB.inimAtivos().length) {
        if (h.nivel >= 2) extra.push({ id: 'nec_apontar', n: 'Apontar o Morto', custo: 'bônus', alvo: 'inimigo', grupo: 'hab', desc: 'Até o seu próximo turno, suas sombras atacam só este alvo, com vantagem.' });
        if (h.nivel >= 6 && h.rec.passo) extra.push({ id: 'nec_passo', n: 'Passo da Sombra', custo: 'bônus', grupo: 'hab', desc: 'Troca de lugar com uma sombra: você vai para trás e se solta; ela ataca com vantagem.' });
      }
      if (extra.length) { const i = out.findIndex(a => a.id === 'fim'); out.splice(i >= 0 ? i : out.length, 0, ...extra); }
    } catch (e) { console.error(e); }
    return out;
  };
  const executar = CB.executar;
  CB.executar = function (h, a) {
    if (a && typeof a.id === 'string' && a.id.startsWith('nec_')) {
      const st = CB.st, t = st && st.turno;
      if (!t || st.aguardando !== (h && h.id) || st.fim) return undefined;
      NEC.executar(h, a, t);
      if (st.fim) return undefined;
      CB.verificarFim();
      return undefined;
    }
    return executar.apply(this, arguments);
  };

  /* descansos */
  const dLongo = descansoLongo;
  descansoLongo = function () { // eslint-disable-line no-global-assign
    let ids = [];
    try { ids = H.grupo().map(h => h.id); } catch (e) { ids = []; }
    const r = dLongo.apply(this, arguments);
    try { const msgs = NEC.descansoLongo(ids); if (Array.isArray(r)) r.push(...msgs); } catch (e) { console.error(e); }
    return r;
  };
  const dCurto = descansoCurto;
  descansoCurto = function () { // eslint-disable-line no-global-assign
    let ids = [];
    try { ids = H.grupo().filter(h => h.pv > 0).map(h => h.id); } catch (e) { ids = []; }
    const r = dCurto.apply(this, arguments);
    try { const msgs = NEC.descansoCurto(ids); if (Array.isArray(r)) r.push(...msgs); } catch (e) { console.error(e); }
    return r;
  };

  /* saves antigos e novos */
  const abrir = Salvar.abrir;
  Salvar.abrir = function () {
    const ok = abrir.apply(this, arguments);
    if (ok) { try { NEC.migrar(); } catch (e) { console.error(e); } }
    return ok;
  };

  /* efeito interno para conteúdo: { _int: 'nec_sombra', base: 'srd_cavaleiro', nome: 'Sor Aldren', em: 'escolher' } */
  if (typeof INTERNOS !== 'undefined') {
    INTERNOS.nec_sombra = (f, ctx) => {
      const alvo = (alvosEfeito(f.em || 'todos', ctx || {}) || []).find(NEC.eNec) || NEC.necros()[0];
      if (!alvo) return [];
      const s = NEC.darSombra(alvo, f.base, f.nome);
      return s ? [{ k: 'trevas', t: `${s.nome} passa a andar na Procissão de ${alvo.nome}.` }] : [{ k: 'mau', t: `A Procissão de ${alvo.nome} não tem lugar para mais ninguém.` }];
    };
  }

  /* a mesa ganha um apelido para a classe */
  try { if (typeof MESA !== 'undefined' && MESA.DADOS_Z && MESA.DADOS_Z.apelidoClasse) MESA.DADOS_Z.apelidoClasse[NEC.ID] = 'Tira-Prego'; } catch (e) { /* nada */ }
})();
