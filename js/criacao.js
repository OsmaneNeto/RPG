/* Crônicas de Vaelmor — criação de personagens (SRD 5.1). */
'use strict';

const CRI = {
  passos: ['Quem é', 'Raça', 'Classe', 'Atributos', 'Antecedente', 'Perícias', 'Magias', 'Lore', 'Revisão'],
  st: null,

  novo(destino) {
    CRI.st = {
      passo: 0, destino: destino || 'grupo', metodo: 'pontos', rolados: null, arranjo: {},
      h: { id: 'h' + U.uid(), nome: '', jogador: '', genero: 'n', idade: '', aparencia: '', historia: '', raca: 'humano', classe: 'guerreiro', antecedente: 'soldado', alinhamento: 'Neutro',
        base: { for: 8, des: 8, con: 8, int: 8, sab: 8, car: 8 }, livres: [], pericias: [], perClasse: [], perRaca: [], aptidao: [], estilos: [], ancestral: 'vermelho', inimigoFav: 'morto-vivo', truqueRaca: null,
        truques: [], magias: [], grimorio: [], tracos: { traco: '', ideal: '', vinculo: '', defeito: '' }, vinculo: 'cinzas', nivel: 1, xp: 0, trevas: 0, dons: [], conds: [], pessoalEtapa: 0 }
    };
    CRI.aplicarArranjoPadrao();
  },
  editar(h) {
    CRI.novo('grupo');
    CRI.st.h = JSON.parse(JSON.stringify(h));
    CRI.st.editando = h.id;
    CRI.st.metodo = 'livre';
  },
  aplicarArranjoPadrao() {
    const cls = SRD.classes[CRI.st.h.classe];
    const ordem = CRI.ordemAtributos(cls);
    const vals = SRD.arranjo.slice();
    CRI.st.arranjo = {};
    ordem.forEach((a, i) => { CRI.st.arranjo[a] = vals[i]; });
    if (CRI.st.metodo === 'padrao') CRI.st.h.base = Object.assign({}, CRI.st.arranjo);
  },
  ordemAtributos(cls) {
    const pri = cls.prim;
    const sec = { for: 'con', des: 'con', con: 'for', int: 'des', sab: 'con', car: 'des' }[pri];
    const resto = SRD.ATR.filter(a => a !== pri && a !== sec);
    const extra = cls.conj && cls.conj !== pri ? [cls.conj] : [];
    return [pri, sec, ...extra, ...resto.filter(a => !extra.includes(a))];
  },
  bonusRaca(h, a) {
    const r = SRD.racas[h.raca];
    let b = (r.bonus && r.bonus[a]) || 0;
    if (r.livres && h.livres.includes(a)) b += 1;
    return b;
  },
  valorFinal: (h, a) => h.base[a] + CRI.bonusRaca(h, a),
  custoPontos: h => SRD.ATR.reduce((s, a) => s + (SRD.custoPontos[h.base[a]] || 0), 0),
  periciasFixas(h) {
    const ant = SRD.antecedentes[h.antecedente].per;
    const raca = SRD.racas[h.raca].pericias || [];
    return [...new Set([...ant, ...raca])];
  },
  listaPericiasClasse(h) { const c = SRD.classes[h.classe]; return c.per === 'todas' ? Object.keys(SRD.pericias) : c.per; },
  nTruquesIni(h) { const t = SRD.truques[h.classe]; return t ? t[0] : 0; },
  nMagiasIni(h) {
    const c = SRD.classes[h.classe];
    if (!c.conj || c.slots === 'meio') return 0;
    if (h.classe === 'mago') return 6;
    if (c.tipoConj === 'conhecidas') return SRD.conhecidas[h.classe][0];
    return Math.max(1, U.mod(CRI.valorFinal(h, c.conj)) + 1);
  },
  temPassoMagias(h) { return CRI.nTruquesIni(h) > 0 || CRI.nMagiasIni(h) > 0 || SRD.racas[h.raca].truqueMago; },

  /* validação de cada passo: devolve texto do problema ou null */
  problema(p) {
    const h = CRI.st.h;
    switch (p) {
      case 0: return h.nome.trim() ? null : 'Dê um nome ao herói.';
      case 1: if (SRD.racas[h.raca].livres && h.livres.length !== 2) return 'Escolha os dois atributos que recebem +1.'; return null;
      case 3: {
        if (CRI.st.metodo === 'pontos') { const c = CRI.custoPontos(h); if (c > SRD.PONTOS) return `Você gastou ${c} de ${SRD.PONTOS} pontos.`; }
        if (CRI.st.metodo === 'rolar' && !CRI.st.rolados) return 'Role os dados primeiro.';
        if (CRI.st.metodo === 'rolar' || CRI.st.metodo === 'padrao') {
          const usados = SRD.ATR.map(a => CRI.st.atrib && CRI.st.atrib[a]);
          if (usados.some(v => v === undefined || v === null || v === '')) return 'Distribua um valor para cada atributo.';
          if (new Set(usados).size !== 6) return 'Cada valor só pode ser usado uma vez.';
        }
        return null;
      }
      case 5: {
        const c = SRD.classes[h.classe];
        if (h.perClasse.length !== c.nPer) return `Escolha ${c.nPer} perícias da classe.`;
        const nr = SRD.racas[h.raca].periciasLivres || 0;
        if (h.perRaca.length !== nr) return `Escolha ${nr} perícias da raça.`;
        if (h.classe === 'ladino' && h.aptidao.length !== 2) return 'Escolha duas perícias para Aptidão.';
        if (SRD.classes[h.classe].estilo === 1 && !h.estilos.length) return 'Escolha um estilo de luta.';
        return null;
      }
      case 6: {
        if (!CRI.temPassoMagias(h)) return null;
        if (h.truques.length !== CRI.nTruquesIni(h)) return `Escolha ${CRI.nTruquesIni(h)} truques.`;
        if (SRD.racas[h.raca].truqueMago && !h.truqueRaca) return 'Escolha o truque élfico.';
        const nm = CRI.nMagiasIni(h);
        if (nm && h.magias.length !== nm) return `Escolha ${nm} magias.`;
        return null;
      }
      default: return null;
    }
  },
  pular(p) { return p === 6 && !CRI.temPassoMagias(CRI.st.h); },

  /* finaliza o herói em objeto jogável */
  montar() {
    const s = CRI.st, rascunho = s.h;
    const h = JSON.parse(JSON.stringify(rascunho));
    if (s.metodo === 'rolar' || s.metodo === 'padrao') h.base = Object.assign({}, s.atrib);
    h.at = {};
    for (const a of SRD.ATR) h.at[a] = Math.min(20, CRI.valorFinal(h, a));
    h.pericias = [...new Set([...CRI.periciasFixas(h), ...h.perClasse, ...h.perRaca])];
    const cls = SRD.classes[h.classe];
    h.pvBase = cls.dv;
    if (h.classe === 'mago') { h.grimorio = h.magias.slice(); h.magias = h.grimorio.slice(0, Math.max(1, U.mod(h.at.int) + 1)); }
    if (cls.kit) h.eq = { arma: cls.kit.arma || null, arma2: cls.kit.arma2 || null, armadura: cls.kit.armadura || null, escudo: cls.kit.escudo || null, acess: [] };
    if (h.raca === 'anao' && h.classe === 'clerigo') { /* anão clérigo: martelo é mais a cara */ }
    if (h.armadura === undefined && h.eq.armadura && !H.proficienteArmadura(h, h.eq.armadura)) h.eq.armadura = null;
    h.bolsa = (cls.bolsa || []).concat([['pocao', 1]]);
    h.ouroInicial = SRD.antecedentes[h.antecedente].ouro;
    h.tracos = h.tracos || {};
    if (!h.tracos.vinculo) h.tracos.vinculo = SRD.lore.vinculos[C.VINCULOS.indexOf(h.vinculo)];
    delete h.base; delete h.livres; delete h.perClasse; delete h.perRaca;
    h.xp = h.xp || 0; h.nivel = 1; h.trevas = 0; h.dons = h.dons || []; h.conds = [];
    h.at0 = Object.assign({}, h.at);
    prepararHeroi(h);
    return h;
  },

  /* herói aleatório completo */
  aleatorio() {
    CRI.novo('grupo');
    const h = CRI.st.h;
    const classes = Object.keys(SRD.classes);
    h.classe = U.pick(classes);
    h.raca = U.pick(Object.keys(SRD.racas));
    h.genero = U.pick(['m', 'f', 'n']);
    h.nome = U.pick(['Aldric', 'Brenna', 'Caio', 'Dara', 'Edvin', 'Fiora', 'Garran', 'Hilde', 'Ivar', 'Joana', 'Kael', 'Lisandra', 'Matias', 'Nara', 'Osric', 'Petra', 'Rurik', 'Sabine', 'Tobias', 'Ulla', 'Vasco', 'Wren', 'Yara', 'Zoran']) + ' ' + U.pick(['do Vau', 'Cinzento', 'Mão-de-Ferro', 'das Marés', 'Sem-Túmulo', 'Lâmina-Velha', 'de Brumafunda', 'Corvo-Branco', 'Filho de Ninguém', 'Olho-Torto']);
    h.idade = String(18 + U.r(30));
    h.antecedente = U.pick(Object.keys(SRD.antecedentes));
    h.alinhamento = U.pick(SRD.alinhamentos);
    if (SRD.racas[h.raca].livres) h.livres = U.embaralha(SRD.ATR.filter(a => a !== 'car')).slice(0, 2);
    CRI.st.metodo = 'padrao';
    const ordem = CRI.ordemAtributos(SRD.classes[h.classe]);
    CRI.st.atrib = {};
    ordem.forEach((a, i) => { CRI.st.atrib[a] = SRD.arranjo[i]; });
    h.base = Object.assign({}, CRI.st.atrib);
    const fixas = CRI.periciasFixas(h);
    const cls = SRD.classes[h.classe];
    h.perClasse = U.embaralha(CRI.listaPericiasClasse(h).filter(p => !fixas.includes(p))).slice(0, cls.nPer);
    if (SRD.racas[h.raca].periciasLivres) h.perRaca = U.embaralha(Object.keys(SRD.pericias).filter(p => !fixas.includes(p) && !h.perClasse.includes(p))).slice(0, 2);
    if (h.classe === 'ladino') h.aptidao = U.embaralha([...fixas, ...h.perClasse]).slice(0, 2);
    if (cls.estilo === 1) h.estilos = [U.pick(SRD.estilosClasse.guerreiro)];
    if (h.raca === 'draconato' || h.classe === 'feiticeiro') h.ancestral = U.pick(Object.keys(SRD.ancestrais));
    const truques = Object.entries(SRD.magias).filter(([, m]) => m.nv === 0 && m.cls.includes(h.classe)).map(([id]) => id);
    h.truques = U.embaralha(truques).slice(0, CRI.nTruquesIni(h));
    if (SRD.racas[h.raca].truqueMago) h.truqueRaca = U.pick(Object.entries(SRD.magias).filter(([, m]) => m.nv === 0 && m.cls.includes('mago') && m.tipo !== 'util').map(([id]) => id));
    const nv1 = Object.entries(SRD.magias).filter(([, m]) => m.nv === 1 && m.cls.includes(h.classe)).map(([id]) => id);
    h.magias = U.embaralha(nv1).slice(0, CRI.nMagiasIni(h));
    h.vinculo = U.pick(C.VINCULOS);
    h.tracos = { traco: U.pick(SRD.lore.tracos), ideal: U.pick(SRD.lore.ideais), vinculo: SRD.lore.vinculos[C.VINCULOS.indexOf(h.vinculo)], defeito: U.pick(SRD.lore.defeitos) };
    h.historia = `${h.nome.split(' ')[0]} veio de longe e não fala muito sobre isso.`;
    return CRI.montar();
  },

  /* ---------- Interface ---------- */
  render() {
    const s = CRI.st, h = s.h;
    const p = s.passo;
    const cab = CRI.passos.map((n, i) => `<button class="passo${i === p ? ' ativo' : ''}${i < p ? ' feito' : ''}${CRI.pular(i) ? ' pulado' : ''}" data-a="cri_passo" data-v="${i}" ${i > p && CRI.primeiroProblema(i) !== null ? 'disabled' : ''}>${n}</button>`).join('');
    let corpo = '';
    switch (p) {
      case 0: corpo = CRI.pQuem(h); break;
      case 1: corpo = CRI.pRaca(h); break;
      case 2: corpo = CRI.pClasse(h); break;
      case 3: corpo = CRI.pAtributos(h); break;
      case 4: corpo = CRI.pAntecedente(h); break;
      case 5: corpo = CRI.pPericias(h); break;
      case 6: corpo = CRI.pMagias(h); break;
      case 7: corpo = CRI.pLore(h); break;
      case 8: corpo = CRI.pRevisao(h); break;
    }
    const prob = CRI.problema(p);
    return `<section class="criacao">
      <header class="cri-topo"><h2>${s.editando ? 'Editar herói' : 'Novo herói'}</h2><nav class="passos">${cab}</nav></header>
      <div class="cri-corpo">${corpo}</div>
      <footer class="cri-rodape">
        <button class="sec" data-a="cri_cancelar">Cancelar</button>
        <span class="aviso">${prob ? U.esc(prob) : ''}</span>
        ${p > 0 ? '<button class="sec" data-a="cri_voltar">Voltar</button>' : ''}
        ${p < 8 ? `<button data-a="cri_avancar" ${prob ? 'disabled' : ''}>Continuar</button>` : '<button data-a="cri_confirmar">Confirmar herói</button>'}
      </footer>
    </section>`;
  },
  primeiroProblema(ate) { for (let i = 0; i < ate; i++) if (!CRI.pular(i) && CRI.problema(i)) return i; return null; },

  pQuem(h) {
    return `<div class="form-grade">
      <label>Nome do herói<input id="cri_nome" data-campo="nome" value="${U.esc(h.nome)}" maxlength="40" placeholder="Ex.: Ilda Sem-Túmulo"></label>
      <label>Quem joga com este herói<input id="cri_jogador" data-campo="jogador" value="${U.esc(h.jogador)}" maxlength="30" placeholder="Seu nome (opcional)"></label>
      <label>Pronomes<select id="cri_genero" data-campo="genero">${[['m', 'ele / o'], ['f', 'ela / a'], ['n', 'elu / e']].map(([v, n]) => `<option value="${v}"${h.genero === v ? ' selected' : ''}>${n}</option>`).join('')}</select></label>
      <label>Idade<input id="cri_idade" data-campo="idade" value="${U.esc(h.idade)}" maxlength="12" placeholder="Ex.: 34"></label>
      <label class="largo">Aparência<textarea id="cri_aparencia" data-campo="aparencia" rows="3" placeholder="Cicatrizes, roupas, o que as pessoas notam primeiro.">${U.esc(h.aparencia)}</textarea></label>
    </div>
    <p class="dica">Cada jogador cria o próprio herói. Se uma pessoa vai jogar sozinha com vários heróis, basta repetir o nome dela.</p>`;
  },
  cartao(id, nome, desc, sel, extra = '') {
    return `<button class="cartao-esc${sel ? ' sel' : ''}" data-a="cri_set" data-campo="${extra}" data-v="${id}"><b>${nome}</b><span>${desc}</span></button>`;
  },
  pRaca(h) {
    const r = SRD.racas[h.raca];
    const lista = Object.entries(SRD.racas).map(([id, x]) => CRI.cartao(id, x.n, Object.entries(x.bonus).map(([a, v]) => `${SRD.ab[a]} +${v}`).join(', ') + (x.livres ? ', +1 em dois' : ''), h.raca === id, 'raca')).join('');
    let sub = '';
    if (r.livres) sub += `<div class="sub"><h4>Dois atributos que recebem +1</h4><div class="chips">${SRD.ATR.filter(a => a !== 'car').map(a => `<button class="chip${h.livres.includes(a) ? ' sel' : ''}" data-a="cri_livre" data-v="${a}">${SRD.atr[a]}</button>`).join('')}</div></div>`;
    if (h.raca === 'draconato') sub += `<div class="sub"><h4>Ancestral dracônico</h4><div class="chips">${Object.entries(SRD.ancestrais).map(([id, a]) => `<button class="chip${h.ancestral === id ? ' sel' : ''}" data-a="cri_set" data-campo="ancestral" data-v="${id}">${a.n} (${SRD.dano[a.t]})</button>`).join('')}</div></div>`;
    return `<div class="duas"><div class="grade-cartoes">${lista}</div>
      <aside class="detalhe"><h3>${r.n}</h3><p>${r.desc}</p><p class="mini">Deslocamento ${String(r.desl).replace('.', ',')} m</p><ul>${r.tracos.map(([n, d]) => `<li><b>${n}.</b> ${d}</li>`).join('')}</ul>${sub}</aside></div>`;
  },
  pClasse(h) {
    const c = SRD.classes[h.classe];
    const lista = Object.entries(SRD.classes).map(([id, x]) => CRI.cartao(id, x.n, `d${x.dv} · ${SRD.ab[x.prim]}${x.conj ? ' · magia' : ''}`, h.classe === id, 'classe')).join('');
    let sub = '';
    if (h.classe === 'feiticeiro') sub += `<div class="sub"><h4>Ancestral da Linhagem Dracônica</h4><div class="chips">${Object.entries(SRD.ancestrais).map(([id, a]) => `<button class="chip${h.ancestral === id ? ' sel' : ''}" data-a="cri_set" data-campo="ancestral" data-v="${id}">${a.n}</button>`).join('')}</div></div>`;
    if (h.classe === 'patrulheiro') sub += `<div class="sub"><h4>Inimigo favorito</h4><div class="chips">${Object.entries(SRD.inimigosFav).map(([id, n]) => `<button class="chip${h.inimigoFav === id ? ' sel' : ''}" data-a="cri_set" data-campo="inimigoFav" data-v="${id}">${n}</button>`).join('')}</div></div>`;
    const kit = c.kit ? Object.values(c.kit).filter(Boolean).map(id => SRD.itens[id].n).join(', ') : '';
    return `<div class="duas"><div class="grade-cartoes">${lista}</div>
      <aside class="detalhe"><h3>${c.n}</h3><p>${c.desc}</p>
      <dl class="dl"><dt>Dado de vida</dt><dd>d${c.dv}</dd><dt>Salvaguardas</dt><dd>${c.sv.map(a => SRD.atr[a]).join(', ')}</dd><dt>Armaduras</dt><dd>${c.arm.length ? c.arm.map(a => ({ leve: 'leves', media: 'médias', pesada: 'pesadas', escudo: 'escudos' }[a])).join(', ') : 'nenhuma'}</dd><dt>Subclasse</dt><dd>${c.sub} (3º nível, ou 1º/2º conforme a classe)</dd><dt>Equipamento</dt><dd>${kit}</dd></dl>
      <h4>No 1º nível</h4><ul>${(c.carac[1] || []).map(([n, d]) => `<li><b>${n}.</b> ${d}</li>`).join('')}</ul>${sub}</aside></div>`;
  },
  pAtributos(h) {
    const s = CRI.st;
    const met = [['pontos', 'Compra de pontos (27)'], ['padrao', 'Arranjo padrão'], ['rolar', 'Rolar 4d6']];
    const tabs = `<div class="chips">${met.map(([v, n]) => `<button class="chip${s.metodo === v ? ' sel' : ''}" data-a="cri_metodo" data-v="${v}">${n}</button>`).join('')}</div>`;
    let corpo = '';
    if (s.metodo === 'pontos' || s.metodo === 'livre') {
      const gasto = CRI.custoPontos(h);
      corpo = `<p class="mini">${s.metodo === 'livre' ? 'Edição livre.' : `Pontos gastos: <b>${gasto}</b> de ${SRD.PONTOS}. Cada atributo vai de 8 a 15 antes do bônus racial.`}</p>
      <table class="tab-atr"><thead><tr><th>Atributo</th><th>Base</th><th></th><th>Raça</th><th>Final</th><th>Mod.</th></tr></thead><tbody>
      ${SRD.ATR.map(a => { const f = CRI.valorFinal(h, a); return `<tr><td>${SRD.atr[a]}</td><td class="num">${h.base[a]}</td><td><button class="mini-btn" data-a="cri_atr" data-v="${a}:-1" ${h.base[a] <= 8 ? 'disabled' : ''} aria-label="Diminuir ${SRD.atr[a]}">−</button><button class="mini-btn" data-a="cri_atr" data-v="${a}:1" ${h.base[a] >= 15 && s.metodo === 'pontos' ? 'disabled' : ''} aria-label="Aumentar ${SRD.atr[a]}">+</button></td><td class="num">${CRI.bonusRaca(h, a) ? '+' + CRI.bonusRaca(h, a) : ''}</td><td class="num"><b>${f}</b></td><td class="num">${U.sinal(U.mod(f))}</td></tr>`; }).join('')}
      </tbody></table>`;
    } else {
      const vals = s.metodo === 'padrao' ? SRD.arranjo : (s.rolados || []);
      s.atrib = s.atrib || {};
      corpo = (s.metodo === 'rolar' ? `<p><button data-a="cri_rolar">${s.rolados ? 'Rolar de novo' : 'Rolar 4d6 seis vezes'}</button> ${s.rolados ? `<span class="mini">Resultados: ${s.rolados.join(', ')} (o menor dado de cada rolagem foi descartado)</span>` : ''}</p>` : `<p class="mini">Distribua 15, 14, 13, 12, 10 e 8.</p>`) +
      (vals.length ? `<table class="tab-atr"><thead><tr><th>Atributo</th><th>Valor</th><th>Raça</th><th>Final</th><th>Mod.</th></tr></thead><tbody>
      ${SRD.ATR.map(a => { const base = s.atrib[a]; const f = base ? base + CRI.bonusRaca(h, a) : null; return `<tr><td>${SRD.atr[a]}</td><td><select id="cri_val_${a}" data-a2="cri_atrib" data-v="${a}"><option value="">—</option>${vals.map((v, i) => `<option value="${i}:${v}"${s.atribIdx && s.atribIdx[a] === i ? ' selected' : ''}>${v}</option>`).join('')}</select></td><td class="num">${CRI.bonusRaca(h, a) ? '+' + CRI.bonusRaca(h, a) : ''}</td><td class="num"><b>${f || '—'}</b></td><td class="num">${f ? U.sinal(U.mod(f)) : ''}</td></tr>`; }).join('')}
      </tbody></table><p><button class="sec" data-a="cri_sugerir">Sugerir distribuição para ${SRD.classes[h.classe].n}</button></p>` : '');
    }
    return `<div class="estreito">${tabs}${corpo}<p class="dica">${SRD.classes[h.classe].n}: o atributo principal é ${SRD.atr[SRD.classes[h.classe].prim]}${SRD.classes[h.classe].conj ? `, e a magia usa ${SRD.atr[SRD.classes[h.classe].conj]}` : ''}. Constituição aumenta os pontos de vida.</p></div>`;
  },
  pAntecedente(h) {
    const a = SRD.antecedentes[h.antecedente];
    const lista = Object.entries(SRD.antecedentes).map(([id, x]) => CRI.cartao(id, x.n, x.per.map(p => SRD.pericias[p].n).join(', '), h.antecedente === id, 'antecedente')).join('');
    return `<div class="duas"><div class="grade-cartoes">${lista}</div>
      <aside class="detalhe"><h3>${a.n}</h3><dl class="dl"><dt>Perícias</dt><dd>${a.per.map(p => SRD.pericias[p].n).join(', ')}</dd><dt>Ouro inicial</dt><dd>${a.ouro} po</dd><dt>${a.car[0]}</dt><dd>${a.car[1]}</dd></dl>
      <label>Alinhamento<select id="cri_alinh" data-campo="alinhamento">${SRD.alinhamentos.map(x => `<option${h.alinhamento === x ? ' selected' : ''}>${x}</option>`).join('')}</select></label></aside></div>`;
  },
  pPericias(h) {
    const c = SRD.classes[h.classe];
    const fixas = CRI.periciasFixas(h);
    const lista = CRI.listaPericiasClasse(h);
    const linha = (p, grupo, sel, bloqueada) => `<button class="chip${sel ? ' sel' : ''}${bloqueada ? ' fixa' : ''}" data-a="cri_per" data-v="${grupo}:${p}" ${bloqueada ? 'disabled' : ''}>${SRD.pericias[p].n} <small>${SRD.ab[SRD.pericias[p].a]}</small></button>`;
    let html = `<div class="estreito"><h4>Já vêm do antecedente e da raça</h4><div class="chips">${fixas.map(p => linha(p, '', true, true)).join('')}</div>
      <h4>Escolha ${c.nPer} da classe (${h.perClasse.length}/${c.nPer})</h4><div class="chips">${lista.map(p => linha(p, 'cls', h.perClasse.includes(p), fixas.includes(p) || h.perRaca.includes(p))).join('')}</div>`;
    const nr = SRD.racas[h.raca].periciasLivres;
    if (nr) html += `<h4>Escolha ${nr} da raça (${h.perRaca.length}/${nr})</h4><div class="chips">${Object.keys(SRD.pericias).map(p => linha(p, 'raca', h.perRaca.includes(p), fixas.includes(p) || h.perClasse.includes(p))).join('')}</div>`;
    if (h.classe === 'ladino') { const todas = [...fixas, ...h.perClasse, ...h.perRaca]; html += `<h4>Aptidão: duas perícias com proficiência dobrada (${h.aptidao.length}/2)</h4><div class="chips">${todas.map(p => `<button class="chip${h.aptidao.includes(p) ? ' sel' : ''}" data-a="cri_apt" data-v="${p}">${SRD.pericias[p].n}</button>`).join('')}</div>`; }
    if (c.estilo === 1) html += `<h4>Estilo de luta</h4><div class="chips">${SRD.estilosClasse[h.classe].map(e => `<button class="chip${h.estilos.includes(e) ? ' sel' : ''}" data-a="cri_estilo" data-v="${e}" title="${SRD.estilos[e].d}">${SRD.estilos[e].n}</button>`).join('')}</div><p class="mini">${h.estilos[0] ? SRD.estilos[h.estilos[0]].d : ''}</p>`;
    return html + '</div>';
  },
  pMagias(h) {
    if (!CRI.temPassoMagias(h)) return '<p class="estreito">Esta classe não conjura magias no 1º nível.</p>';
    const nt = CRI.nTruquesIni(h), nm = CRI.nMagiasIni(h);
    const card = (id, sel, campo) => { const m = SRD.magias[id]; return `<button class="cartao-esc pequeno${sel ? ' sel' : ''}" data-a="cri_magia" data-v="${campo}:${id}"><b>${m.n}</b><span>${m.desc}</span></button>`; };
    const truques = Object.entries(SRD.magias).filter(([, m]) => m.nv === 0 && m.cls.includes(h.classe)).map(([id]) => id);
    const nv1 = Object.entries(SRD.magias).filter(([, m]) => m.nv === 1 && m.cls.includes(h.classe)).map(([id]) => id);
    let html = '<div>';
    if (nt) html += `<h4>Truques (${h.truques.length}/${nt}) — usam ${SRD.atr[SRD.classes[h.classe].conj]}, sem limite de uso</h4><div class="grade-cartoes">${truques.map(id => card(id, h.truques.includes(id), 'truques')).join('')}</div>`;
    if (SRD.racas[h.raca].truqueMago) html += `<h4>Truque élfico (usa Inteligência)</h4><div class="grade-cartoes">${Object.entries(SRD.magias).filter(([, m]) => m.nv === 0 && m.cls.includes('mago')).map(([id]) => card(id, h.truqueRaca === id, 'raca')).join('')}</div>`;
    if (nm) {
      const tipo = h.classe === 'mago' ? 'Magias do grimório' : SRD.classes[h.classe].tipoConj === 'conhecidas' ? 'Magias conhecidas' : 'Magias preparadas (pode trocar após cada descanso longo)';
      html += `<h4>${tipo} de 1º círculo (${h.magias.length}/${nm})</h4><div class="grade-cartoes">${nv1.map(id => card(id, h.magias.includes(id), 'magias')).join('')}</div>`;
    }
    if (h.classe === 'clerigo') html += `<p class="dica">Domínio da Vida: Bênção e Curar Ferimentos ficam sempre preparadas, além das escolhidas.</p>`;
    return html + '</div>';
  },
  pLore(h) {
    const sel = (campo, lista, id) => `<select id="${id}" data-a2="cri_lore" data-v="${campo}"><option value="">Escolher da lista…</option>${lista.map((x, i) => `<option value="${i}"${h.tracos[campo] === x ? ' selected' : ''}>${U.esc(x)}</option>`).join('')}</select>`;
    return `<div class="form-grade">
      <label class="largo">Traço de personalidade${sel('traco', SRD.lore.tracos, 'cri_l_traco')}<input id="cri_t_traco" data-trc="traco" value="${U.esc(h.tracos.traco)}" placeholder="Ou escreva o seu"></label>
      <label class="largo">Ideal${sel('ideal', SRD.lore.ideais, 'cri_l_ideal')}<input id="cri_t_ideal" data-trc="ideal" value="${U.esc(h.tracos.ideal)}" placeholder="Ou escreva o seu"></label>
      <label class="largo">Vínculo — define a missão pessoal deste herói
        <select id="cri_vinc" data-a2="cri_vinculo">${C.VINCULOS.map((k, i) => `<option value="${k}"${h.vinculo === k ? ' selected' : ''}>${U.esc(SRD.lore.vinculos[i])}</option>`).join('')}</select>
        <input id="cri_t_vinculo" data-trc="vinculo" value="${U.esc(h.tracos.vinculo)}" placeholder="Detalhe com suas palavras (opcional)"></label>
      <label class="largo">Defeito${sel('defeito', SRD.lore.defeitos, 'cri_l_defeito')}<input id="cri_t_defeito" data-trc="defeito" value="${U.esc(h.tracos.defeito)}" placeholder="Ou escreva o seu"></label>
      <label class="largo">História<textarea id="cri_hist" data-campo="historia" rows="6" placeholder="De onde vem, o que perdeu, por que está na estrada. Em Vaelmor ninguém chega inteiro.">${U.esc(h.historia)}</textarea></label>
    </div>`;
  },
  pRevisao(h) {
    const prev = CRI.montar();
    return `<div class="revisao">${FICHA.html(prev, { previa: true })}</div>`;
  },

  /* eventos */
  acao(a, v, el) {
    const s = CRI.st, h = s.h;
    switch (a) {
      case 'cri_passo': s.passo = +v; break;
      case 'cri_avancar': do { s.passo++; } while (CRI.pular(s.passo)); break;
      case 'cri_voltar': do { s.passo--; } while (s.passo > 0 && CRI.pular(s.passo)); break;
      case 'cri_set': {
        const campo = el.dataset.campo;
        h[campo] = v;
        if (campo === 'classe') { h.perClasse = []; h.aptidao = []; h.estilos = []; h.truques = []; h.magias = []; if (s.metodo !== 'pontos') CRI.sugerir(); }
        if (campo === 'raca') { h.livres = []; h.perRaca = []; h.truqueRaca = null; }
        if (campo === 'antecedente') { const f = CRI.periciasFixas(h); h.perClasse = h.perClasse.filter(p => !f.includes(p)); h.perRaca = h.perRaca.filter(p => !f.includes(p)); }
        break;
      }
      case 'cri_livre': { const i = h.livres.indexOf(v); if (i >= 0) h.livres.splice(i, 1); else if (h.livres.length < 2) h.livres.push(v); break; }
      case 'cri_metodo': s.metodo = v; s.atrib = {}; s.atribIdx = {}; if (v === 'padrao') CRI.sugerir(); if (v === 'pontos') h.base = { for: 8, des: 8, con: 8, int: 8, sab: 8, car: 8 }; break;
      case 'cri_atr': { const [at, d] = v.split(':'); const nv = h.base[at] + +d; if (nv >= 8 && (nv <= 15 || s.metodo === 'livre') && nv <= 20) h.base[at] = nv; break; }
      case 'cri_rolar': s.rolados = Array.from({ length: 6 }, () => { const d = [U.r(6), U.r(6), U.r(6), U.r(6)].sort((x, y) => y - x); return d[0] + d[1] + d[2]; }).sort((x, y) => y - x); s.atrib = {}; s.atribIdx = {}; break;
      case 'cri_sugerir': CRI.sugerir(); break;
      case 'cri_per': {
        const [g, p] = v.split(':');
        const lista = g === 'cls' ? h.perClasse : h.perRaca;
        const max = g === 'cls' ? SRD.classes[h.classe].nPer : SRD.racas[h.raca].periciasLivres || 0;
        const i = lista.indexOf(p);
        if (i >= 0) lista.splice(i, 1); else if (lista.length < max) lista.push(p);
        h.aptidao = h.aptidao.filter(x => [...CRI.periciasFixas(h), ...h.perClasse, ...h.perRaca].includes(x));
        break;
      }
      case 'cri_apt': { const i = h.aptidao.indexOf(v); if (i >= 0) h.aptidao.splice(i, 1); else if (h.aptidao.length < 2) h.aptidao.push(v); break; }
      case 'cri_estilo': h.estilos = [v]; break;
      case 'cri_magia': {
        const [campo, id] = v.split(':');
        if (campo === 'raca') { h.truqueRaca = id; break; }
        const lista = h[campo];
        const max = campo === 'truques' ? CRI.nTruquesIni(h) : CRI.nMagiasIni(h);
        const i = lista.indexOf(id);
        if (i >= 0) lista.splice(i, 1); else if (lista.length < max) lista.push(id);
        break;
      }
      case 'cri_cancelar': UI.fecharCriacao(); return;
      case 'cri_confirmar': UI.confirmarHeroi(CRI.montar()); return;
      default: return;
    }
    UI.render();
  },
  sugerir() {
    const s = CRI.st;
    const vals = s.metodo === 'rolar' && s.rolados ? s.rolados : SRD.arranjo;
    const ordem = CRI.ordemAtributos(SRD.classes[s.h.classe]);
    s.atrib = {}; s.atribIdx = {};
    ordem.forEach((a, i) => { s.atrib[a] = vals[i]; s.atribIdx[a] = i; });
  },
  campo(el) {
    const s = CRI.st, h = s.h;
    if (el.dataset.campo) { h[el.dataset.campo] = el.value; return true; }
    if (el.dataset.trc) { h.tracos[el.dataset.trc] = el.value; return true; }
    const a2 = el.dataset.a2;
    if (a2 === 'cri_atrib') {
      s.atrib = s.atrib || {}; s.atribIdx = s.atribIdx || {};
      const at = el.dataset.v;
      if (!el.value) { delete s.atrib[at]; delete s.atribIdx[at]; return 'render'; }
      const [idx, val] = el.value.split(':').map(Number);
      for (const [k, i] of Object.entries(s.atribIdx)) if (i === idx && k !== at) { delete s.atribIdx[k]; delete s.atrib[k]; }
      s.atrib[at] = val; s.atribIdx[at] = idx;
      return 'render';
    }
    if (a2 === 'cri_lore') { const lista = { traco: SRD.lore.tracos, ideal: SRD.lore.ideais, defeito: SRD.lore.defeitos }[el.dataset.v]; if (el.value !== '') h.tracos[el.dataset.v] = lista[+el.value]; return 'render'; }
    if (a2 === 'cri_vinculo') { h.vinculo = el.value; h.tracos.vinculo = SRD.lore.vinculos[C.VINCULOS.indexOf(el.value)]; return 'render'; }
    return false;
  }
};

/* Sobe um herói recém-criado até o nível alvo com escolhas automáticas (para quem entra no meio da campanha). */
function autoNivel(h, alvo) {
  while (h.nivel < alvo) {
    const op = opcoesNivel(h);
    const esc = { pv: 'media' };
    const cls = SRD.classes[h.classe];
    if (op.asi) {
      const ordem = CRI.ordemAtributos(cls);
      const a = ordem.find(x => h.at[x] < 20) || 'con';
      esc.asi = h.at[a] <= 18 ? { [a]: 2 } : { [a]: 1, con: 1 };
    }
    if (op.truques) esc.truques = U.embaralha(Object.entries(SRD.magias).filter(([id, m]) => m.nv === 0 && m.cls.includes(h.classe) && !(h.truques || []).includes(id)).map(([id]) => id)).slice(0, op.truques);
    if (op.magias) esc.magias = U.embaralha(H.listaMagiasClasse(h, op.circulo).filter(id => !(h.magias || []).includes(id) && !(h.grimorio || []).includes(id))).slice(0, op.magias);
    if (op.aptidao) esc.aptidao = U.embaralha((h.pericias || []).filter(p => !(h.aptidao || []).includes(p))).slice(0, op.aptidao);
    if (op.periciasExtras) esc.pericias = U.embaralha(Object.keys(SRD.pericias).filter(p => !(h.pericias || []).includes(p))).slice(0, op.periciasExtras);
    if (op.estilo) esc.estilo = U.pick(SRD.estilosClasse[h.classe].filter(e => !(h.estilos || []).includes(e)));
    if (op.pacto) esc.pacto = 'lamina';
    h.xp = Math.max(h.xp, SRD.XP[h.nivel]);
    subirNivel(h, esc);
  }
  if (SRD.classes[h.classe].tipoConj === 'preparadas' && h.classe !== 'mago') prepararMagias(h, U.embaralha(H.listaMagiasClasse(h, H.maxCirculo(h))));
  if (h.classe === 'mago') prepararMagias(h, U.embaralha(h.grimorio || []));
  prepararHeroi(h);
}
