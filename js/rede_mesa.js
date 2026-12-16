/* Crônicas de Vaelmor — REDE_MESA: a mesa online (docs/MESA_ONLINE.md; ADRs 0012 a 0015).
   Um navegador ABRE a mesa (o anfitrião): roda o jogo inteiro, é o dono do G e dos saves. Os outros ENTRAM
   (os espelhos): recebem o G pelo formato do Salvar (cheio na primeira vez, depois só as diferenças, com um
   hash para conferir) e desenham a tela sozinhos. O espelho nunca roda ação de jogo: manda a intenção
   { a, v, ctx } e o anfitrião confere tudo antes de executar:
     1. forma: nome de ação conhecido, tamanhos, tipos (nada de eval, nada de HTML vindo do espelho);
     2. presença: o botão (data-a, data-v) tem de existir na tela que o anfitrião desenha para aquele jogador
        (a janela que ele está vendo, ou a tela principal com a aba e o mapa dele);
     3. permissão: livre, do dono do herói, da mesa (votação) ou só do anfitrião;
     4. execução no contexto do jogador: as chaves de interface dele (a aba da loja, a seleção do mapa...) e a
        PILHA de janelas onde a ação nasceu (a da mesa, compartilhada, ou a pessoal dele).
   Janelas: cada modal do anfitrião tem uma pilha ('mesa' = todos veem; um id de assento = só aquele jogador;
   'anfitriao' = só o anfitrião). O anfitrião desenha a janela do topo para cada jogador e manda o HTML; o
   espelho limpa esse HTML (lista de tags e atributos permitidos) antes de mostrar.
   Eventos visuais (toasts, dados rolando) viram eventos replicados; o dano flutuante e as cenas saem do estado.
   O módulo instala os embrulhos só quando a mesa abre; fora dela, o jogo segue como sempre. */
'use strict';

const REDE_MESA = (function () {
  const VERSAO = 1;
  const S = {
    papel: null, canal: null, transporte: null, sala: null, tipo: null, turn: null, sinal: 'ntfy',
    modo: 'votacao', nomeAnf: 'Anfitrião',
    /* anfitrião */
    assentos: new Map(), porPar: new Map(), pendentes: new Map(), bloqueados: { tokens: new Set(), nomes: new Set() },
    donos: {}, votos: new Map(), sigDecisao: '', ctxPilha: new Map(), eventos: [], difusao: 0,
    ultimoG: null, ultimoGJson: '', hashG: '', seq: 0, ultSync: 0, tSync: 0, exec: null, modalSeq: 0,
    hostToken: '', reserva: '', avisos: [], copiaOferta: null,
    /* espelho */
    eu: null, token: '', base: null, seqG: 0, mesa: null, conectado: false, estado: '', vistos: new Set(),
    pedindoCheio: false, quem: null, tentativas: 0, tReconectar: 0, medidas: null, stats: null, criando: false,
    abaAntes: null, copiaT: 0, modalHostAtual: null, recusado: '', anfitriaoCaiu: false
  };
  const relogio = () => (typeof REDE !== 'undefined' ? REDE.relogio : { agora: () => Date.now(), depois: (f, ms) => setTimeout(f, ms), cancelar: id => clearTimeout(id), cada: (f, ms) => setInterval(f, ms), parar: id => clearInterval(id) });
  const agora = () => relogio().agora();
  const temDOM = () => { try { return typeof document !== 'undefined' && !!document.body && typeof document.createElement === 'function' && typeof document.body.querySelector === 'function'; } catch (e) { return false; } };
  const own = (o, k) => !!o && Object.prototype.hasOwnProperty.call(o, k);
  const esc = s => (typeof U !== 'undefined' ? U.esc(s) : String(s));
  const log = (...a) => { try { if (typeof console !== 'undefined') console.warn('MESA ONLINE:', ...a); } catch (e) { /* nada */ } };

  /* ---------- Textos e tipos vindos de fora ---------- */
  /* texto de espelho: sem caractere de controle nem de direção, aparado e cortado */
  function texto(s, max) {
    if (s == null) return '';
    return String(s).replace(/[\u0000-\u0008\u000B-\u001F\u007F-\u009F\u200B-\u200F\u2028\u2029\u202A-\u202E\u2066-\u2069\uFEFF]/g, '').replace(/\s+/g, ' ').trim().slice(0, max || 200);
  }
  const ident = (s, max) => typeof s === 'string' && s.length > 0 && s.length <= (max || 60) && /^[A-Za-z0-9_\-:.]+$/.test(s);
  const nome30 = s => texto(s, 30) || 'Jogador';
  /* JSON limitado: profundidade, número de chaves e tamanho dos textos (o resto é descartado) */
  function limpo(x, prof, lim) {
    lim = lim || { str: 2000, arr: 60, chaves: 80 };
    if (prof > 6) return undefined;
    if (x === null || typeof x === 'boolean') return x;
    if (typeof x === 'number') return Number.isFinite(x) ? x : 0;
    if (typeof x === 'string') return x.length > lim.str ? x.slice(0, lim.str) : x;
    if (Array.isArray(x)) return x.slice(0, lim.arr).map(y => limpo(y, prof + 1, lim)).filter(y => y !== undefined);
    if (typeof x === 'object') {
      const o = {}; let n = 0;
      for (const k of Object.keys(x)) { if (n++ >= lim.chaves || !/^[A-Za-z0-9_]{1,40}$/.test(k) || k === '__proto__' || k === 'constructor' || k === 'prototype') continue; const v = limpo(x[k], prof + 1, lim); if (v !== undefined) o[k] = v; }
      return o;
    }
    return undefined;
  }

  /* ---------- Contexto: o que é de cada jogador e o que é de cada pilha de janelas ---------- */
  const OBJ = { UI: () => (typeof UI !== 'undefined' ? UI : null), COBRAR: () => (typeof COBRAR !== 'undefined' ? COBRAR : null), LIMIAR: () => (typeof LIMIAR !== 'undefined' ? LIMIAR : null), SAQUE: () => (typeof SAQUE !== 'undefined' ? SAQUE : null), SER: () => (typeof SER !== 'undefined' ? SER : null), LOJA: () => (typeof LOJA !== 'undefined' ? LOJA : null), NEC_UI: () => (typeof NEC_UI !== 'undefined' ? NEC_UI : null), LIVRE: () => (typeof LIVRE !== 'undefined' ? LIVRE : null), MESA: () => (typeof MESA !== 'undefined' ? MESA : null) };
  /* por assento: o que cada um está olhando */
  const CH_ASSENTO = [['UI', 'aba', 'local'], ['UI', 'abaDiario', null], ['UI', 'selMapa', null], ['UI', 'selPonto', null], ['UI', 'viaSel', null], ['UI', 'cbSel', null], ['UI', 'cbOpc', null], ['UI', 'cbMeta', null], ['UI', 'lojaHeroi', null], ['UI', 'bolsoSel', null], ['UI', '_atlasAberto', null]];
  /* por pilha: o estado de cada fluxo aberto (quem paga, o Limiar, a loja aberta, o formulário de troca...) */
  const CH_PILHA = [['UI', 'bolsoForm', null], ['UI', 'furtoSel', null], ['UI', 'nv', null], ['UI', 'prep', null], ['UI', '_cbHeroi', null], ['COBRAR', '_op', null], ['LIMIAR', '_h', null], ['LIMIAR', '_prox', null], ['SAQUE', '_quem', null], ['SER', '_pend', null], ['LOJA', 'id', null], ['LOJA', 'est', null], ['NEC_UI', '_livres', () => []], ['NEC_UI', '_sug', null], ['LIVRE', '_pend', null], ['LIVRE', '_heroiSel', null], ['LIVRE', '_rascunho', null]];
  function capturar(lista) { return lista.map(([o, k]) => { const x = OBJ[o](); return x ? x[k] : undefined; }); }
  function aplicar(lista, vals) { lista.forEach(([o, k, d], i) => { const x = OBJ[o](); if (!x) return; let v = vals ? vals[i] : undefined; if (v === undefined) v = typeof d === 'function' ? d() : d; x[k] = v; }); }
  const bagPilha = p => { if (!S.ctxPilha.has(p)) S.ctxPilha.set(p, null); return S.ctxPilha.get(p); };

  /* ---------- Janelas e pilhas ---------- */
  const idModal = m => { if (!m._rid) m._rid = 'm' + (++S.modalSeq); return m._rid; };
  const pilhaDe = m => m._pilha || 'mesa';
  const acharModal = id => (typeof UI !== 'undefined' ? UI.modais.find(m => m._rid === id) : null) || null;
  function visivelPara(m, a) {
    const p = pilhaDe(m);
    if (p === 'mesa') return !(a.dispensados && a.dispensados.has(idModal(m)));
    /* a pilha pessoal do anfitrião se chama 'anfitriao' (o assento dele é 'anf') */
    return p === a.id || (p === 'anfitriao' && !!a.anfitriao);
  }
  const topoPara = a => { const l = UI.modais.filter(m => visivelPara(m, a)); return l[l.length - 1] || null; };

  /* ---------- Assentos ---------- */
  function novoAssento(dados) {
    const a = Object.assign({ id: 'j' + REDE.idAleatorio(5), token: '', hash: '', nome: 'Jogador', anfitriao: false, conectado: false, par: null, visto: 0, medidas: null, stats: null, sinal: 'bom', ruins: 0,
      vista: null, dispensados: new Set(), ultMesa: '', seqG: -1, precisaCheio: true, taxa: { t: agora(), acao: 12, msg: 40, chat: 6, img: 200 }, abusos: 0, imagens: new Map(), prontas: new Map(), vistaMudou: null }, dados || {});
    S.assentos.set(a.id, a);
    if (a.token && !a.hash) hashDe(a.token).then(h => { a.hash = h; guardarSala(); });
    return a;
  }
  const hashDe = async t => { const b = await REDE.sha256('vaelmor-assento|' + t); let s = ''; for (const x of b) s += x.toString(16).padStart(2, '0'); return s; };
  const anf = () => S.assentos.get('anf');
  const conectados = () => [...S.assentos.values()].filter(a => a.anfitriao || a.conectado);
  const espelhos = () => [...S.assentos.values()].filter(a => !a.anfitriao && a.conectado && a.par);
  const donoDe = hid => (hid && S.donos[hid]) || null;
  /* o herói é deste assento? (os sem dono são do anfitrião) */
  function eDono(a, hid) { if (!hid) return false; const d = donoDe(hid); return a.anfitriao ? (!d || d === 'anf') : d === a.id; }
  const heroisDe = id => Object.keys(S.donos).filter(h => S.donos[h] === id);
  const nomeHeroi = hid => { try { const h = (G && H.porId(hid)) || (UI.novosHerois || []).find(x => x.id === hid); return h ? h.nome : 'alguém'; } catch (e) { return 'alguém'; } };
  /* o herói que comanda o turno agora (o herói da vez, ou o dono da sombra do Necromante) */
  function heroiDaVez() {
    const st = typeof G !== 'undefined' && G && G.combate;
    if (!st || st.fim || !st.aguardando) return null;
    if (H.porId(st.aguardando)) return st.aguardando;
    try {
      const ator = typeof CB !== 'undefined' && CB.porRef ? CB.porRef(st.aguardando) : null;
      if (ator && typeof NEC !== 'undefined' && typeof NEC.donoDe === 'function') return NEC.donoDe(ator) || null;
    } catch (e) { /* nada */ }
    return null;
  }

  /* ---------- Classificação das ações ---------- */
  /* rodam só no próprio navegador (espelho e anfitrião), nunca vão pela rede */
  const LOCAIS = new Set(['desfazer', 'aba', 'aba_diario', 'mapa_limpar', 'mapa_reino', 'mapa_ver_lugar', 'zoom', 'ajuda', 'biblioteca', 'biblioteca_item', 'bib_sel', 'bib_tipo', 'bib_magico', 'bib_venda',
    'monstro_ficha', 'mundo_vaelmor', 'prol_ir', 'prol_sair', 'menu', 'dados_modo', 'som_alternar', 'som_volume', 'missao_mapa', 'missao_diario', 'amb_atlas',
    'mesa_abrir', 'mesa_fechar', 'mesa_modo', 'mesa_bandeja', 'mesa_reagir', 'mesa_ler', 'mesa_cobrir', 'exportar', 'copiar_save', 'baixar_save', 'sv_pontos', 'sv_carregar', 'sv_exportar', 'importar', 'importar_ok']);
  /* no espelho, o preparo do turno também é local (escolher a ação, o alvo, a magia): só a ação final vai, como cb_exec */
  const PREPARO = new Set(['cb_acao', 'cb_alvo', 'cb_confirmar', 'cb_cancelar', 'cb_magia', 'cb_item', 'cb_forma', 'cb_fonte', 'cb_opc', 'cb_meta', 'impcb', 'impcb_txt', 'nec_cb', 'ser_mira']);
  /* dentro de uma janela do anfitrião, estas ainda rodam no espelho */
  const SEMPRE_LOCAIS = new Set(['biblioteca', 'biblioteca_item', 'monstro_ficha', 'ajuda', 'mundo_vaelmor', 'mesa_abrir', 'mesa_fechar', 'dados_modo', 'som_alternar', 'som_volume', 'mapa_reino']);
  /* nunca aceitas de espelho (saves, títulos, o fluxo do anfitrião, o Modo do mestre) */
  const PROIBIDAS = new Set(['nova', 'voltar_titulo', 'criar_heroi', 'heroi_rapido', 'ver_novo', 'tirar_novo', 'comecar', 'carregar', 'apagar_save', 'apagar_ok', 'importar', 'importar_ok', 'salvar', 'exportar', 'copiar_save', 'baixar_save',
    'sair_titulo', 'novo_heroi_jogo', 'menu', 'novo_ciclo', 'sv_pontos', 'sv_carregar', 'sv_exportar', 'tpl_reviver_fim', 'mestre', 'mestre_abrir', 'mestre_senha', 'mestre_visao', 'mestre_trocar_senha']);
  const proibida = a => PROIBIDAS.has(a) || /^mestre/.test(a) || /^rede_/.test(a);
  const p1 = v => String(v == null ? '' : v).split(':')[0];
  const MESA_ACOES = ['viajar', 'continuar_viagem', 'viajar_campo', 'parar_viagem', 'missao_viajar', 'missao_campo', 'viagem_entrar', 'explorar', 'acampar', 'descanso_curto', 'masmorra', 'mas_porta', 'mas_seguir', 'mas_chefe', 'mas_sair',
    'rumores', 'rumor_rodada', 'pousar', 'tpl_curar', 'tpl_purificar', 'tpl_reviver', 'aceitar_ct', 'cumprir', 'assumir', 'heroi_escolhido', 'cb_sair', 'cb_fim_op', 'bol_saque', 'dlg_falar', 'guia_perguntar', 'amb_ir', 'amb_ponto', 'bol_acusar', 'bol_julgar'];
  const LIVRES_MESA = ['estalagem', 'templo', 'quadro', 'dlg_abrir'];
  const PESSOAIS = ['loja', 'ficha', 'mochila', 'gerir_grupo', 'missao_ver', 'preparar', 'editar_lore', 'livre_abrir', 'imp_abrir', 'nec_colheita', 'imp_briga'];
  const LIVRES = ['bol_loja_heroi', 'bol_aba', 'via_sel', 'bol_form_alvo', 'bol_furto_vit', 'nv_pv', 'nv_asi', 'nv_magia', 'nv_lista', 'nv_estilo', 'nv_pacto', 'prep_t', 'livre_cancelar', 'bol_furto_sair', 'nec_cap_t', 'nec_nome_outro',
    'dlg_fechar', 'nec_colheita_fim', 'limiar_seguir', 'guia_calar', 'missao_foco', 'bol_furto_devolver', 'fechar_modal', 'fechar_modal_fundo', 'imp_sug', 'livre_local', 'livre_desistir', 'imp_mesa'];
  const CHAT = new Set(['mesa_enviar', 'mesa_zoeira', 'mesa_dado', 'mesa_insp', 'mesa_insp_msg', 'mesa_reacao']);
  const campo = (ctx, nome) => { const l = (ctx && ctx._camposNomeados) || {}; return l[nome] || null; };
  /* o dono de cada ação pessoal: (v, ctx do jogador) -> id do herói. Lido dentro do contexto da pilha. */
  const DONO = {
    lojaHeroi: () => UI.lojaHeroi || ((H.grupo()[0] || {}).id),
    comprar: () => DONO.lojaHeroi(), vender: () => DONO.lojaHeroi(), bol_pechinchar: () => DONO.lojaHeroi(), loja_escuro: () => DONO.lojaHeroi(), loja_escuro_ok: () => DONO.lojaHeroi(),
    subir: v => v, lore_ok: v => v, grupo_toggle: v => v, rede_img_heroi: v => v,
    nv_ok: () => UI.nv && UI.nv.h, prep_ok: () => UI.prep && UI.prep.h, bol_form_ok: () => UI.bolsoForm && UI.bolsoForm.hid, bol_furto_ok: () => UI.furtoSel && UI.furtoSel.hid,
    equipar: p1, desequipar: p1, conjurar_fora: p1, usar_fora: p1, bol_comer: p1, bol_dar_item: p1, bol_cambio: p1, bol_cambio_ok: p1, bol_furtar: p1, img_remover: p1,
    bol_form: v => String(v || '').split(':')[1], bol_morto: v => String(v || '').split(':')[2],
    bol_ped_sim: v => { const p = (G.pedidos || []).find(x => x.id === v); return p && p.para; }, bol_ped_nao: v => DONO.bol_ped_sim(v),
    bol_ped_retirar: v => { const p = (G.pedidos || []).find(x => x.id === v); return p && p.de; },
    bol_confessar: v => { const f = (G.furtos || []).find(x => x.id === v); return f && f.ladrao; },
    bol_saque_decl: () => typeof SAQUE !== 'undefined' && SAQUE._quem, limiar_voltar: () => typeof LIMIAR !== 'undefined' && LIMIAR._h && LIMIAR._h.id, limiar_partir: () => DONO.limiar_voltar(),
    ser_parte: () => heroiDaVez(), ser_cancelar: () => heroiDaVez(),
    livre_ok: (v, ctx) => campo(ctx, 'livre_heroi'), livre_pericia: () => typeof LIVRE !== 'undefined' && LIVRE._pend && LIVRE._pend.hid,
    imp_ok: (v, ctx) => campo(ctx, 'imp_heroi'), imp_pericia: (v, ctx) => campo(ctx, 'imp_heroi')
  };
  /* { quem: 'livre' | 'mesa' | 'dono' | 'anfitriao', pilha: 'mesa' | 'pessoal', dono(v, ctx) } */
  function classificar(a, v, m, ctx) {
    const naJanela = !!m;
    if (a === 'opcao' || a === 'cena_ir' || a === 'cena_fim' || a === 'cena_pausa') return G && G.cena && G.cena.dono ? { quem: 'dono', pilha: 'mesa', dono: () => G.cena.dono } : { quem: 'mesa', pilha: 'mesa' };
    if (a === 'acao_local') { let x = null; try { x = UI.acoesLocal().find(y => y.chave === v); } catch (e) { x = null; } return x && x.pessoal ? { quem: 'dono', pilha: 'mesa', dono: () => x.dono } : { quem: 'mesa', pilha: 'mesa' }; }
    if (a === 'bol_pagador') return H.porId(v) ? { quem: 'dono', pilha: 'mesa', dono: () => v } : { quem: 'mesa', pilha: 'mesa' };
    if (a === 'novo_ciclo') return { quem: 'anfitriao', pilha: 'mesa' };
    if (CHAT.has(a)) return { quem: 'livre', pilha: 'mesa', chat: true };
    if (/^nec_/.test(a) && !own(DONO, a)) { const h = p1(v); return H.porId(h) ? { quem: 'dono', pilha: 'pessoal', dono: () => h } : { quem: 'livre', pilha: 'pessoal' }; }
    if (own(DONO, a)) return { quem: 'dono', pilha: 'pessoal', dono: DONO[a] };
    if (MESA_ACOES.includes(a)) return { quem: 'mesa', pilha: 'mesa' };
    if (LIVRES_MESA.includes(a)) return { quem: 'livre', pilha: 'mesa' };
    if (PESSOAIS.includes(a)) return { quem: 'livre', pilha: 'pessoal' };
    if (LIVRES.includes(a)) return { quem: 'livre', pilha: 'pessoal' };
    if (naJanela) return { quem: pilhaDe(m) === 'mesa' ? 'mesa' : 'livre', pilha: 'pessoal' };
    return { quem: 'mesa', pilha: 'mesa' };
  }

  /* ---------- Presença: os botões de uma tela, tirados do HTML que o anfitrião desenhou ---------- */
  const desesc = s => String(s).replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
  function atributo(at, n) { const m = new RegExp('\\s' + n + '="([^"]*)"').exec(at); return m ? desesc(m[1]) : null; }
  function botoes(html) {
    const set = new Set();
    const re = /<([a-zA-Z][a-zA-Z0-9]*)\b([^>]*)>/g; let m;
    while ((m = re.exec(String(html || '')))) {
      const at = ' ' + m[2];
      if (at.indexOf('data-a') < 0) continue;
      if (/\sdisabled(?=[\s=>\/]|$)/.test(at)) continue;
      const a = atributo(at, 'data-a'), a2 = atributo(at, 'data-a2'), v = atributo(at, 'data-v') || '';
      if (a) set.add(a + '\u0001' + v);
      if (a2) set.add('2:' + a2 + '\u0001' + v);
    }
    return set;
  }

  /* ---------- Execução no contexto de um jogador ---------- */
  /* aplica o contexto (vista do assento, pilha, janelas daquela pilha), roda fn e desfaz tudo */
  function comContexto(a, pilha, fn, opc) {
    opc = opc || {};
    const todas = UI.modais;
    const daPilha = todas.filter(m => pilhaDe(m) === pilha);
    const outras = todas.filter(m => pilhaDe(m) !== pilha);
    const mesaAntes = capturar(CH_PILHA), vistaAnf = capturar(CH_ASSENTO);
    const remoto = !a.anfitriao;
    if (pilha !== 'mesa') aplicar(CH_PILHA, bagPilha(pilha));
    if (remoto) {
      aplicar(CH_ASSENTO, a.vista);
      const meu = typeof G !== 'undefined' && G ? H.grupo().find(h => eDono(a, h.id)) : null;
      if (meu) { if (!UI.lojaHeroi || !H.porId(UI.lojaHeroi)) UI.lojaHeroi = meu.id; if (!UI.bolsoSel || !H.porId(UI.bolsoSel)) UI.bolsoSel = meu.id; }
    }
    UI.modais = daPilha.slice();
    const pv = typeof PALCO !== 'undefined' && PALCO._pv && opc.seco ? Object.assign({}, PALCO._pv) : null;
    let r, erro = null;
    try { r = fn(); } catch (e) { erro = e; }
    const res = Array.isArray(UI.modais) ? UI.modais : [];
    if (!opc.seco) {
      for (const m of res) if (!m._pilha) { m._pilha = pilha; idModal(m); }
      if (pilha !== 'mesa') S.ctxPilha.set(pilha, capturar(CH_PILHA));
      if (remoto) a.vista = capturar(CH_ASSENTO);
      UI.modais = outras.concat(res);
    } else UI.modais = todas;
    if (remoto) aplicar(CH_ASSENTO, vistaAnf);
    if (pilha !== 'mesa') aplicar(CH_PILHA, mesaAntes);
    if (pv) PALCO._pv = pv;
    if (erro) throw erro;
    return r;
  }
  /* executa de verdade: render suprimido até o fim, campos do formulário do jogador, aba que muda vira evento */
  function executarComo(a, pilha, fn, opc) {
    opc = opc || {};
    const antes = S.exec;
    const abaAnf = UI.aba;
    const vistaAntes = a.anfitriao ? null : JSON.stringify(a.vista || null);
    const abaVista = a.anfitriao ? UI.aba : (a.vista ? a.vista[0] : null);
    const novosAntes = new Set(UI.modais.map(idModal));
    /* a foto para o "↶ desfazer" (js/desfazer.js): ação de uma pessoa só, não a decidida por votos de vários */
    const foto = !opc.local && !S.votoMultiplo && typeof DESFAZER !== 'undefined' ? DESFAZER.antes(opc.acao || '', a.id) : null;
    S.votoMultiplo = false;
    S.exec = { a, pilha, local: !!opc.local, render: false };
    let erro = null;
    try { comContexto(a, pilha, () => comCampos(opc.virtual, fn)); } catch (e) { erro = e; }
    S.exec = antes;
    if (foto) {
      const e = DESFAZER.depois(foto);
      if (e && a.anfitriao) DESFAZER.ofertar(e);
      else if (e) DESFAZER.esconder();
    }
    /* janela nova na mesa: aparece para todos de novo (quem tinha fechado outra da mesa volta a ver) */
    const novas = UI.modais.filter(m => !novosAntes.has(idModal(m)));
    if (!opc.local && novas.some(m => pilhaDe(m) === 'mesa')) for (const x of S.assentos.values()) if (x.dispensados) x.dispensados.clear();
    /* a aba que a ação mudou (o fim de uma cena volta todos para "Local"): vale para todos */
    if (!opc.local) {
      const abaDepois = a.anfitriao ? UI.aba : (a.vista ? a.vista[0] : null);
      if (abaDepois && abaDepois !== abaVista) { UI.aba = abaDepois; if (abaDepois !== 'mapa') { UI.selMapa = null; UI.selPonto = null; } enfileirar({ tipo: 'aba', v: abaDepois }, 'todos'); }
      else if (a.anfitriao) UI.aba = abaDepois || abaAnf;
      if (typeof UI._ambRelato !== 'undefined' && UI._ambRelato && JSON.stringify(UI._ambRelato) !== S._relato) { S._relato = JSON.stringify(UI._ambRelato); enfileirar({ tipo: 'relato', v: limpo(UI._ambRelato, 0) }, 'todos'); }
    }
    if (!a.anfitriao && JSON.stringify(a.vista || null) !== vistaAntes) a.vistaMudou = vistaDoAssento(a);
    if (erro) { log(erro); if (!a.anfitriao) recusar(a, opc.acao || '', 'Deu um erro ao executar isso no anfitrião.'); }
    if (S.papel === 'anfitriao') { try { UI.render(); } catch (e) { log(e); } }
    agendarSync();
    return !erro;
  }
  const vistaDoAssento = a => { const v = a.vista || []; return { aba: v[0], abaDiario: v[1], selMapa: v[2], selPonto: v[3], viaSel: v[4], cbSel: v[5] }; };
  /* o formulário do jogador: o anfitrião parte do HTML que ele mesmo desenhou e só põe os valores que vieram */
  function comCampos(virtual, fn) {
    if (!virtual || !temDOM()) return fn();
    const d = document;
    const g = d.getElementById, q = d.querySelector, qa = d.querySelectorAll;
    const raiz = virtual;
    d.getElementById = function (id) { let r = null; try { r = raiz.querySelector('#' + (typeof CSS !== 'undefined' && CSS.escape ? CSS.escape(id) : id)); } catch (e) { r = null; } return r || g.call(d, id); };
    d.querySelector = function (s) { let r = null; try { r = raiz.querySelector(s); } catch (e) { r = null; } return r || q.call(d, s); };
    d.querySelectorAll = function (s) { let r = null; try { r = raiz.querySelectorAll(s); } catch (e) { r = null; } return r && r.length ? r : qa.call(d, s); };
    try { return fn(); } finally { delete d.getElementById; delete d.querySelector; delete d.querySelectorAll; }
  }
  function montarVirtual(html, campos) {
    if (!temDOM() || !Array.isArray(campos) || !campos.length) return null;
    const t = document.createElement('template');
    t.innerHTML = String(html || '');
    if (!t.content || typeof t.content.querySelectorAll !== 'function') return null;
    const els = t.content.querySelectorAll('input, select, textarea');
    for (const c of campos.slice(0, 150)) {
      if (!Array.isArray(c) || typeof c[0] !== 'number') continue;
      const el = els[c[0]]; if (!el || el.type === 'file') continue;
      const val = texto(c[1], 2000);
      if (el.type === 'checkbox' || el.type === 'radio') el.checked = !!c[2];
      else if (el.tagName === 'SELECT') { if ([...el.options].some(o => o.value === val)) el.value = val; }
      else el.value = val;
    }
    return t.content;
  }
  const nomeados = raiz => { const o = {}; if (!raiz) return o; raiz.querySelectorAll('input[name]').forEach(el => { if ((el.type === 'radio' && el.checked) || el.type === 'hidden') o[el.name] = el.value; }); raiz.querySelectorAll('input[type="radio"][name]').forEach(el => { if (!o[el.name]) o[el.name] = null; }); return o; };

  /* ---------- Votação ---------- */
  const chaveVoto = (a, v, modal) => [a, v || '', modal || ''].join('\u0001');
  function assinaturaDecisao() {
    try {
      const g = typeof G !== 'undefined' && G;
      return JSON.stringify([UI.tela, g ? [g.local, g.dia, g.cena && [g.cena.id, g.cena.no, (g.cena.msgs || []).length], g.combate && [g.combate.rodada, g.combate.idx, g.combate.fim, g.combate.aguardando], g.masmorra && [g.masmorra.passo, !!g.masmorra.resultado], g.viagem && g.viagem.i] : null,
        UI.modais.filter(m => pilhaDe(m) === 'mesa').map(idModal)]);
    } catch (e) { return ''; }
  }
  function votar(a, acao, v, m, executar) {
    const k = chaveVoto(acao, v, m ? idModal(m) : '');
    /* um voto por jogador: votar em outra opção move o voto */
    for (const [kk, x] of S.votos) if (x.por.has(a.id) && kk !== k) { x.por.delete(a.id); if (!x.por.size) S.votos.delete(kk); }
    let x = S.votos.get(k);
    if (!x) { x = { a: acao, v: v || '', modal: m ? idModal(m) : '', por: new Map(), executar: null }; S.votos.set(k, x); }
    x.por.set(a.id, true); x.executar = executar;
    if (S.modo === 'primeiro' || (S.modo === 'votacao' && x.por.size * 2 > conectados().length)) { S.votoMultiplo = S.modo === 'votacao' && x.por.size > 1; S.votos.clear(); executar(); return true; }
    if (S.modo === 'anfitriao' && a.anfitriao) { S.votos.clear(); executar(); return true; }
    if (S.modo === 'anfitriao' && !a.anfitriao) recusar(a, acao, 'Nesta mesa, quem decide é o anfitrião. O seu voto aparece para ele.', true);
    agendarSync(); render();
    return false;
  }
  function confirmarVoto(k) { const x = S.votos.get(k); if (!x || !x.executar) return; const f = x.executar; S.votos.clear(); f(); }
  /* alguém saiu: a maioria pode ter mudado */
  function reverVotos() { if (S.modo !== 'votacao') return; for (const [k, x] of S.votos) { for (const id of [...x.por.keys()]) { const a = S.assentos.get(id); if (!a || !(a.anfitriao || a.conectado)) x.por.delete(id); } if (!x.por.size) S.votos.delete(k); else if (x.por.size * 2 > conectados().length) { confirmarVoto(k); return; } } }

  /* ---------- Diferenças do G (JSON puro de um lado e do outro) ---------- */
  const tipo = x => (Array.isArray(x) ? 'a' : x && typeof x === 'object' ? 'o' : 'p');
  const igual = (a, b) => a === b || JSON.stringify(a) === JSON.stringify(b);
  function dif(a, b, p, ops) {
    p = p || []; ops = ops || [];
    if (a === b) return ops;
    const ta = tipo(a), tb = tipo(b);
    if (ta !== tb || ta === 'p') { ops.push({ p, v: b }); return ops; }
    if (ta === 'a') {
      let ini = 0;
      /* listas que perdem itens do começo (o registro, a conversa da mesa): um deslocamento só */
      if (a.length >= 20 && b.length && !igual(a[0], b[0])) for (let k = 1; k <= Math.min(64, a.length - 1); k++) if (igual(a[k], b[0])) { ops.push({ p, s: k }); a = a.slice(k); break; }
      if (b.length < a.length) ops.push({ p, n: b.length });
      for (let i = ini; i < b.length; i++) { if (i >= a.length) ops.push({ p: p.concat(i), v: b[i] }); else dif(a[i], b[i], p.concat(i), ops); }
      return ops;
    }
    for (const k of Object.keys(a)) if (!own(b, k)) ops.push({ p: p.concat(k), x: 1 });
    for (const k of Object.keys(b)) { if (!own(a, k)) ops.push({ p: p.concat(k), v: b[k] }); else dif(a[k], b[k], p.concat(k), ops); }
    return ops;
  }
  const cl = x => (x === undefined ? undefined : JSON.parse(JSON.stringify(x)));
  function aplicarOps(raiz, ops) {
    for (const op of ops) {
      const p = op.p || [];
      if (!p.length) return cl(op.v);
      let o = raiz;
      for (let i = 0; i < p.length - 1; i++) { if (o == null) throw new Error('caminho'); o = o[p[i]]; }
      const k = p[p.length - 1];
      if (o == null || typeof o !== 'object') throw new Error('caminho');
      if (typeof k === 'string' && (k === '__proto__' || k === 'constructor' || k === 'prototype')) throw new Error('chave');
      if (own(op, 's') || own(op, 'n')) {
        const arr = o[k]; if (!Array.isArray(arr)) throw new Error('lista');
        if (own(op, 's')) arr.splice(0, op.s); else arr.length = op.n;
      } else if (op.x) delete o[k];
      else o[k] = cl(op.v);
    }
    return raiz;
  }
  /* o G sem o que é só do anfitrião (o Modo do mestre guarda a senha em G.mestre) */
  const PRIVADAS = ['mestre'];
  function serializarG() {
    if (typeof G === 'undefined' || !G) return 'null';
    if (!PRIVADAS.some(k => own(G, k))) return JSON.stringify(G);
    const c = {}; for (const k of Object.keys(G)) if (!PRIVADAS.includes(k)) c[k] = G[k];
    return JSON.stringify(c);
  }

  /* ---------- Eventos replicados (toasts, dados, aba) ---------- */
  function alvoEvento() {
    if (S.difusao > 0 || !S.exec) return { anf: true, todos: true };
    const ex = S.exec;
    if (ex.local) return { anf: !!ex.a.anfitriao, para: ex.a.anfitriao ? null : ex.a.id };
    if (ex.pilha === 'mesa') return { anf: true, todos: true };
    if (ex.pilha === 'anfitriao') return { anf: true, todos: false };
    return { anf: false, para: ex.pilha };
  }
  function enfileirar(ev, alvo) {
    if (S.papel !== 'anfitriao') return;
    const al = alvo === 'todos' ? { todos: true } : alvo || alvoEvento();
    if (!al.todos && !al.para) return;
    S.eventos.push({ ev, todos: !!al.todos, para: al.para || null });
    if (S.eventos.length > 200) S.eventos.splice(0, S.eventos.length - 200);
    agendarSync();
  }

  /* ---------- Sincronização (anfitrião) ---------- */
  function agendarSync() {
    if (S.papel !== 'anfitriao' || S.tSync) return;
    const espera = Math.max(0, 110 - (agora() - S.ultSync));
    S.tSync = relogio().depois(() => { S.tSync = 0; sincronizar(); }, espera);
  }
  /* a janela do topo para um jogador, desenhada com o contexto dele */
  function renderModalPara(m, a) {
    let corpo = '';
    try { corpo = comContexto(a, pilhaDe(m), () => (typeof m.html === 'function' ? m.html() : m.html), { seco: true }); } catch (e) { log(e); corpo = '<p>Esta janela não abriu aqui.</p>'; }
    corpo = String(corpo == null ? '' : corpo);
    let so = m.so && !eDono(a, m.so) ? m.so : null;
    if (so) corpo = `<p>${esc(nomeHeroi(so))} está decidindo isso sozinh${'o'}. Só quem joga com ${esc(nomeHeroi(so))} vê esta janela.</p>`;
    return { id: idModal(m), t: String(m.t || '').slice(0, 200), k: String(m.k || '').replace(/[^a-z0-9 _-]/gi, '').slice(0, 60), travado: !!m.travado, html: corpo.length > 400000 ? corpo.slice(0, 400000) : corpo, pilha: pilhaDe(m) === 'mesa' ? 'mesa' : 'pessoal', so: !!so };
  }
  const TELAS = { titulo: 'O anfitrião está na tela de título.', grupo_inicial: 'O anfitrião está montando o grupo.', criacao: 'O anfitrião está criando um herói.', prologo: 'O anfitrião está lendo a abertura.' };
  function telaParaEspelhos() { if (typeof G !== 'undefined' && G && UI.tela !== 'titulo' && UI.tela !== 'grupo_inicial') return UI.tela === 'final' ? 'final' : 'jogo'; return 'espera'; }
  function estadoMesaPara(a) {
    const topo = topoPara(a);
    const debaixo = topo && pilhaDe(topo) !== 'mesa' ? UI.modais.filter(m => pilhaDe(m) === 'mesa' && visivelPara(m, a)).pop() : null;
    const votos = [...S.votos.values()].map(x => ({ a: x.a, v: x.v, modal: x.modal, nomes: [...x.por.keys()].map(id => (S.assentos.get(id) || {}).nome || '?'), meu: x.por.has(a.id), n: x.por.size }));
    return {
      tela: telaParaEspelhos(), fase: TELAS[UI.tela] || '', modo: S.modo, anfitriao: S.nomeAnf, total: conectados().length,
      assentos: [...S.assentos.values()].map(x => ({ id: x.id, nome: x.nome, anfitriao: x.anfitriao, conectado: x.anfitriao || x.conectado, sinal: x.anfitriao ? 'bom' : x.conectado ? x.sinal : 'fora', rtt: x.medidas ? x.medidas.rtt : null, hash: x.hash, herois: heroisDe(x.id) })),
      donos: S.donos, eu: a.id,
      modal: topo ? renderModalPara(topo, a) : null, mesaPendente: debaixo ? String(debaixo.t || 'uma decisão') : null,
      votos, novos: !G ? (UI.novosHerois || []).map(h => ({ id: h.id, nome: h.nome, raca: SRD.racas[h.raca] ? SRD.racas[h.raca].n : '', classe: SRD.classes[h.classe] ? SRD.classes[h.classe].n : '', dono: donoDe(h.id) })) : null,
      vez: heroiDaVez(), salvo: G ? G.salvo || 0 : 0,
      desfazer: (() => { const t = typeof DESFAZER !== 'undefined' ? DESFAZER.topo() : null; return t && t.autor === a.id && DESFAZER.visivel(t) && agora() - t.quando <= DESFAZER.JANELA ? { id: t.id, pode: t.pode, motivo: t.motivo } : null; })()
    };
  }
  function sincronizar() {
    if (S.papel !== 'anfitriao') return;
    S.ultSync = agora();
    const sig = assinaturaDecisao();
    if (sig !== S.sigDecisao) { S.sigDecisao = sig; if (S.votos.size) S.votos.clear(); }
    const gj = serializarG();
    let diff = null;
    if (gj !== S.ultimoGJson) {
      S.seq++;
      const novo = JSON.parse(gj);
      if (S.ultimoG && novo) { try { const ops = dif(S.ultimoG, novo); const oj = JSON.stringify(ops); if (oj.length < gj.length * 0.6) diff = { seq: S.seq, ops, h: REDE.fnv(gj) }; } catch (e) { diff = null; } }
      S.ultimoG = novo; S.ultimoGJson = gj; S.hashG = REDE.fnv(gj); S.diff = diff;
    }
    const evs = S.eventos; S.eventos = [];
    for (const a of espelhos()) {
      const p = { k: 'pacote' };
      if (a.precisaCheio || a.seqG < 0) { p.g = { seq: S.seq, cheio: S.ultimoGJson, h: S.hashG }; a.precisaCheio = false; }
      else if (a.seqG !== S.seq) p.g = S.diff && a.seqG === S.seq - 1 ? S.diff : { seq: S.seq, cheio: S.ultimoGJson, h: S.hashG };
      a.seqG = S.seq;
      let mj = '';
      try { const m = estadoMesaPara(a); mj = JSON.stringify(m); if (mj !== a.ultMesa) { p.m = m; a.ultMesa = mj; } } catch (e) { log(e); }
      const meus = evs.filter(x => x.todos || x.para === a.id).map(x => x.ev);
      if (meus.length) p.ev = meus;
      if (a.vistaMudou) { p.vista = a.vistaMudou; a.vistaMudou = null; }
      if (p.g || p.m || p.ev || p.vista) S.canal.enviar(a.par, p);
    }
  }

  /* ---------- Anfitrião: receber ---------- */
  function recusar(a, acao, motivo, leve) { if (a && a.par && S.canal) S.canal.enviar(a.par, { k: 'recusa', a: acao, motivo: texto(motivo, 200), leve: !!leve }); }
  /* limites de taxa por jogador (fichas que voltam com o tempo) */
  const TAXA = { msg: [40, 15], acao: [12, 4], chat: [6, 1], img: [220, 60] };
  function taxa(a, tipoT) {
    const t = a.taxa, dt = (agora() - t.t) / 1000; t.t = agora();
    for (const k of Object.keys(TAXA)) t[k] = Math.min(TAXA[k][0], t[k] + dt * TAXA[k][1]);
    if (t[tipoT] < 1) { a.abusos++; if (a.abusos > 120) expulsar(a.id, 'Mensagens demais. A mesa desconectou você.'); return false; }
    t[tipoT] -= 1; return true;
  }
  function aoMensagemAnf(par, msg) {
    const aid = S.porPar.get(par);
    const a = aid ? S.assentos.get(aid) : null;
    if (!a) {
      if (msg.k === 'ola') return pedirEntrada(par, msg);
      return;
    }
    if (!taxa(a, 'msg')) return;
    a.visto = agora();
    switch (msg.k) {
      case 'acao': if (taxa(a, CHAT.has(msg.a) ? 'chat' : 'acao')) receberIntencao(a, msg); return;
      case 'heroi': if (taxa(a, 'acao')) receberHeroi(a, msg).catch(e => recusar(a, 'heroi', String(e && e.message || e))); return;
      case 'img': if (taxa(a, 'img')) receberImg(a, msg); return;
      case 'ressinc': a.precisaCheio = true; agendarSync(); return;
      case 'copia': receberCopia(a, msg); return;
      default: return;
    }
  }
  /* "Fulano quer entrar": token de assento conhecido volta direto; o resto espera o anfitrião aprovar */
  async function pedirEntrada(par, msg) {
    const nome = nome30(msg.nome);
    const token = typeof msg.token === 'string' && /^[0-9a-f]{32}$/.test(msg.token) ? msg.token : '';
    if (token && S.bloqueados.tokens.has(token)) { S.canal.enviar(par, { k: 'recusado', motivo: 'O anfitrião bloqueou a sua entrada.' }); return; }
    if (S.bloqueados.nomes.has(nome.toLowerCase())) { S.canal.enviar(par, { k: 'recusado', motivo: 'O anfitrião bloqueou a sua entrada.' }); return; }
    if (token) {
      const h = await hashDe(token);
      const a = [...S.assentos.values()].find(x => !x.anfitriao && (x.token === token || (x.hash && x.hash === h)));
      if (a) { a.token = token; a.hash = h; return sentar(par, a, true); }
    }
    if (S.pendentes.size >= 8) { S.canal.enviar(par, { k: 'recusado', motivo: 'A mesa está cheia de pedidos. Tente daqui a pouco.' }); return; }
    S.pendentes.set(par, { par, nome, quando: agora(), copia: limpo(msg.copia, 0) });
    S.canal.enviar(par, { k: 'espera', motivo: 'O anfitrião precisa aceitar a sua entrada.' });
    render(); avisarUI();
  }
  function sentar(par, a, voltou) {
    S.pendentes.delete(par);
    if (a.par && a.par !== par) { S.porPar.delete(a.par); try { S.canal.desligar(a.par); } catch (e) { /* nada */ } }
    a.par = par; a.conectado = true; a.visto = agora(); a.precisaCheio = true; a.seqG = -1; a.ultMesa = ''; a.sinal = 'bom'; a.ruins = 0;
    S.porPar.set(par, a.id);
    S.canal.enviar(par, { k: 'boas', assento: { id: a.id, nome: a.nome }, token: a.token, anfitriao: S.nomeAnf, versao: VERSAO, modo: S.modo });
    if (typeof MESA !== 'undefined' && G) MESA.sistema(voltou ? `${a.nome} voltou para a mesa.` : `${a.nome} entrou na mesa.`);
    guardarSala(); agendarSync(); render();
  }
  function aprovar(par) {
    const p = S.pendentes.get(par); if (!p) return;
    const a = novoAssento({ nome: p.nome, token: REDE.idAleatorio(16) });
    sentar(par, a, false);
    /* a cópia do espelho é mais nova que o save do anfitrião? */
    oferecerCopia(a, p.copia);
  }
  function recusarEntrada(par, bloquear) {
    const p = S.pendentes.get(par); if (!p) return;
    S.pendentes.delete(par);
    if (bloquear) S.bloqueados.nomes.add(p.nome.toLowerCase());
    S.canal.enviar(par, { k: 'recusado', motivo: bloquear ? 'O anfitrião bloqueou a sua entrada.' : 'O anfitrião recusou a sua entrada.' });
    relogio().depois(() => { try { S.canal.desligar(par); } catch (e) { /* nada */ } }, 300);
    guardarSala(); render();
  }
  function expulsar(id, motivo, bloquear) {
    const a = S.assentos.get(id); if (!a || a.anfitriao) return;
    if (a.par) { S.canal.enviar(a.par, { k: 'expulso', motivo: motivo || 'O anfitrião tirou você da mesa.' }); const par = a.par; relogio().depois(() => { try { S.canal.desligar(par); } catch (e) { /* nada */ } }, 300); S.porPar.delete(a.par); }
    if (bloquear) { if (a.token) S.bloqueados.tokens.add(a.token); S.bloqueados.nomes.add(a.nome.toLowerCase()); }
    for (const h of heroisDe(id)) delete S.donos[h];
    S.assentos.delete(id);
    if (typeof MESA !== 'undefined' && G) MESA.sistema(`${a.nome} saiu da mesa.`);
    reverVotos(); guardarSala(); agendarSync(); render();
  }
  function aoCairAnf(par) {
    S.pendentes.delete(par);
    const id = S.porPar.get(par); S.porPar.delete(par);
    const a = id && S.assentos.get(id);
    if (!a) { render(); return; }
    a.conectado = false; a.par = null; a.sinal = 'fora';
    if (typeof MESA !== 'undefined' && G) MESA.sistema(`${a.nome} caiu da mesa. O assento fica guardado.`);
    reverVotos(); agendarSync(); render();
  }
  /* medidas de cada jogador; ficar ruim duas vezes seguidas vira aviso no chat da mesa */
  function aoMedir(par, m) {
    if (S.papel === 'espelho') { S.medidas = m; avisarUI(); return; }
    const a = S.assentos.get(S.porPar.get(par)); if (!a) return;
    a.medidas = m;
    const ruim = m.perda >= 0.3 || (m.rtt != null && m.rtt > 1000);
    const instavel = ruim || m.perda >= 0.1 || (m.rtt != null && m.rtt > 400) || m.jitter > 150;
    const sinal = ruim ? 'ruim' : instavel ? 'instavel' : 'bom';
    if (sinal !== 'bom') a.ruins++; else a.ruins = 0;
    if (sinal !== 'bom' && a.ruins === 2 && typeof MESA !== 'undefined' && G) MESA.sistema(`${a.nome} está com a conexão instável${m.rtt != null ? ' (' + m.rtt + ' ms' + (m.perda ? ', ' + Math.round(m.perda * 100) + '% perdido' : '') + ')' : ''}.`);
    if (a.sinal !== sinal) { a.sinal = sinal; agendarSync(); }
    avisarUI();
  }

  /* ---------- Intenções do espelho ---------- */
  function validarCtx(c) {
    const o = {};
    if (!c || typeof c !== 'object') return o;
    if (typeof c.modal === 'string' && /^m\d{1,9}$/.test(c.modal)) o.modal = c.modal;
    if (Array.isArray(c.campos)) o.campos = c.campos.slice(0, 150).filter(x => Array.isArray(x) && Number.isInteger(x[0]) && x[0] >= 0 && x[0] < 400).map(x => [x[0], texto(x[1], 2000), !!x[2]]);
    if (c.el && typeof c.el === 'object') o.el = { valor: texto(c.el.valor, 200), marcado: !!c.el.marcado, tipo: texto(c.el.tipo, 20) };
    if (c.troca) o.troca = true;
    if (c.vista && typeof c.vista === 'object') {
      const v = c.vista, L = typeof LOCAIS !== 'undefined' ? LOCAIS : {};
      o.vista = [['local', 'mapa', 'diario'].includes(v.aba) ? v.aba : 'local', ident(v.abaDiario, 20) ? v.abaDiario : null, ident(v.selMapa, 80) && own(L, v.selMapa) ? v.selMapa : null,
        v.selPonto && typeof v.selPonto.x === 'number' && typeof v.selPonto.y === 'number' && v.selPonto.x >= 0 && v.selPonto.x <= 1 && v.selPonto.y >= 0 && v.selPonto.y <= 1 ? { x: v.selPonto.x, y: v.selPonto.y } : null,
        Number.isInteger(v.viaSel) && v.viaSel >= 0 && v.viaSel < 400 ? v.viaSel : null, null, null, null];
    }
    if (c.mesa && typeof c.mesa === 'object') o.mesa = { texto: typeof c.mesa.texto === 'string' ? c.mesa.texto.slice(0, 600) : '', quem: ident(c.mesa.quem, 40) ? c.mesa.quem : null, modo: ['ic', 'ooc', 'acao', 'cochicho'].includes(c.mesa.modo) ? c.mesa.modo : 'ic', para: ident(c.mesa.para, 40) ? c.mesa.para : '', alvo: ident(c.mesa.alvo, 40) ? c.mesa.alvo : '' };
    if (typeof c.img === 'string' && /^[a-z0-9]{8,20}$/.test(c.img)) o.img = c.img;
    return o;
  }
  function receberIntencao(a, msg) {
    const acao = msg.a, v = msg.v == null ? '' : typeof msg.v === 'string' ? msg.v.slice(0, 400) : String(msg.v).slice(0, 400);
    if (typeof acao !== 'string' || !/^[a-z][a-z0-9_]{0,40}$/.test(acao)) return recusar(a, '', 'Ação inválida.');
    const ctx = validarCtx(msg.ctx);
    if (acao === 'cb_exec') return receberCombate(a, msg.acao);
    if (acao === 'rede_assumir' || acao === 'rede_soltar' || acao === 'rede_tirar') return assentoHeroi(a, acao, v);
    if (acao === 'rede_desfazer') return desfazerRemoto(a, v);
    if (acao === 'rede_img_heroi') return imagemHeroi(a, v, ctx.img);
    if (proibida(acao)) return recusar(a, acao, 'O anfitrião não aceita essa ação vinda de outro computador.');
    const fn = (own(ACOES, acao) && ACOES[acao]) || (typeof ACOES2 !== 'undefined' && own(ACOES2, acao) && ACOES2[acao]) || null;
    if (typeof fn !== 'function' && acao !== 'grupo_toggle') return recusar(a, acao, 'Essa ação não existe.');
    if (!G) return recusar(a, acao, 'A crônica ainda não começou.');
    if (ctx.vista) { const vv = a.vista ? a.vista.slice() : new Array(CH_ASSENTO.length).fill(undefined); for (let i = 0; i < 5; i++) vv[i] = ctx.vista[i]; a.vista = vv; }
    let m = null;
    if (ctx.modal) { m = acharModal(ctx.modal); if (!m || !visivelPara(m, a)) return recusar(a, acao, 'Essa janela já fechou.', true); }
    const cls = classificar(acao, v, m, ctx);
    const pilha = m ? pilhaDe(m) : cls.pilha === 'pessoal' ? a.id : 'mesa';
    /* fechar uma janela da mesa: só some para quem fechou (some de vez quando todos fecharem) */
    if ((acao === 'fechar_modal' || acao === 'fechar_modal_fundo') && m && pilhaDe(m) === 'mesa') { if (!m.travado) dispensar(a, m); return; }
    /* presença: o botão tem de estar na tela que o anfitrião desenha para este jogador */
    let html = '';
    if (!cls.chat) {
      try {
        html = m ? renderModalPara(m, a).html : comContexto(a, 'mesa', () => (UI.tela === 'final' ? FINAL.html() : UI.telaJogo()), { seco: true });
      } catch (e) { html = ''; }
      const chave = (ctx.troca ? '2:' : '') + acao + '\u0001' + v;
      if (!botoes(html).has(chave)) return recusar(a, acao, 'Esse botão não está mais na tela (a mesa andou). Tente de novo.', true);
    }
    const virtual = m && ctx.campos ? montarVirtual(html, ctx.campos) : null;
    ctx._camposNomeados = virtual ? nomeados(virtual) : {};
    const el = { dataset: { a: acao, v, a2: ctx.troca ? acao : undefined }, value: ctx.el ? ctx.el.valor : '', checked: ctx.el ? ctx.el.marcado : false, type: ctx.el ? ctx.el.tipo : '', tagName: 'BUTTON', disabled: false, closest: () => null, matches: () => false };
    const ev = { target: el, currentTarget: el, preventDefault() {}, stopPropagation() {} };
    const rodar = () => {
      if (cls.chat) return comChat(a, ctx.mesa, () => fn(v, el, ev));
      if (acao === 'grupo_toggle') return GRUPO.toggle(v, !!(ctx.el && ctx.el.marcado));
      return fn(v, el, ev);
    };
    const exec = () => executarComo(a, pilha, rodar, { virtual, acao });
    /* permissão */
    if (cls.quem === 'anfitriao') return recusar(a, acao, 'Só o anfitrião faz isso.');
    if (cls.quem === 'dono') {
      let hid = null;
      try { hid = comContexto(a, pilha, () => cls.dono(v, ctx), { seco: true }); } catch (e) { hid = null; }
      if (!hid || !eDono(a, hid)) return recusar(a, acao, hid ? `Isso é de quem joga com ${nomeHeroi(hid)}.` : 'Escolha um herói seu.');
      return exec();
    }
    if (cls.quem === 'mesa' && pilha === 'mesa') return votar(a, acao, v, m, exec);
    return exec();
  }
  function dispensar(a, m) {
    a.dispensados.add(idModal(m));
    const todos = conectados().every(x => x.dispensados && x.dispensados.has(idModal(m)));
    if (todos) { UI.modais = UI.modais.filter(x => x !== m); for (const x of S.assentos.values()) x.dispensados.delete(idModal(m)); }
    render(); agendarSync();
  }
  /* o chat: quem fala é um herói do jogador (ou o próprio jogador, fora do personagem, se não tem herói) */
  function comChat(a, c, fn) {
    if (typeof MESA === 'undefined') return;
    c = c || { texto: '', quem: null, modo: 'ic', para: '', alvo: '' };
    const meus = G.herois.filter(h => !h.morto && eDono(a, h.id));
    let quem = c.quem && meus.some(h => h.id === c.quem) ? c.quem : (meus[0] ? meus[0].id : null);
    const r = { texto: String(c.texto || '').slice(0, MESA.LIM || 500), quem, modo: quem ? c.modo : 'ooc', para: c.para, alvo: c.alvo, jog: a.nome };
    const guarda = { modo: MESA._modo, para: MESA._para, alvo: MESA._alvo };
    MESA._remoto = r; MESA._modo = r.modo; MESA._para = r.para; MESA._alvo = r.alvo;
    try { fn(); } finally { MESA._remoto = null; MESA._modo = guarda.modo; MESA._para = guarda.para; MESA._alvo = guarda.alvo; }
  }
  /* o turno de combate: a ação inteira vem do espelho e é conferida contra o que o herói pode fazer */
  const OPC = { descuidado: 'b', destruicao: 'n', atordoante: 'b', potencializada: 'b', acelerada: 'b', forma: 's', converter: 's', nivel: 'n', sid: 's', uid: 's', tipo: 's', el: 's', texto: 's' };
  function limparAcaoCombate(x, h) {
    if (!x || typeof x !== 'object') return null;
    const st = G.combate;
    const refOk = r => { if (typeof r !== 'string' || r.length > 60) return false; const b = r.split(':')[0]; return st.inim.some(m => m.uid === b) || st.npc.some(m => m.uid === b) || G.herois.some(y => y.id === b); };
    const a = {};
    if (typeof x.id !== 'string' || !/^[a-z_0-9]{1,30}$/.test(x.id)) return null;
    a.id = x.id;
    if (h && typeof CB !== 'undefined' && CB.acoes) {
      let ids = []; try { ids = CB.acoes(h).map(y => y.id); } catch (e) { ids = []; }
      if (ids.length && !ids.includes(a.id) && !(a.id === 'magia_bonus' && ids.includes('magia'))) return null;
    }
    if (x.alvo != null) { if (!refOk(x.alvo)) return null; a.alvo = x.alvo; }
    if (x.alvos != null) { if (!Array.isArray(x.alvos) || x.alvos.length > 12 || !x.alvos.every(refOk)) return null; a.alvos = x.alvos.slice(); }
    if (x.magia != null) {
      if (typeof x.magia !== 'string' || !SRD.magias[x.magia]) return null;
      if (h) { try { if (!H.magiasDisponiveis(h).includes(x.magia)) return null; } catch (e) { return null; } }
      a.magia = x.magia; a.nivel = Number.isInteger(x.nivel) && x.nivel >= 0 && x.nivel <= 9 ? x.nivel : SRD.magias[x.magia].nv;
    }
    if (x.item != null) { if (typeof x.item !== 'string' || !SRD.itens[x.item] || (h && !(qtdItem(h, x.item) > 0))) return null; a.item = x.item; }
    if (x.opc && typeof x.opc === 'object') { a.opc = {}; for (const [k, t] of Object.entries(OPC)) { const val = x.opc[k]; if (val == null) continue; if (t === 'b') a.opc[k] = !!val; else if (t === 'n') a.opc[k] = Number.isFinite(+val) ? Math.max(0, Math.min(20, Math.floor(+val))) : 0; else if (typeof val === 'string') a.opc[k] = texto(val, k === 'texto' ? 240 : 60); } }
    if (x._serParte) a._serParte = 1;
    return a;
  }
  function receberCombate(a, acaoBruta) {
    const st = G && G.combate;
    if (!st || st.fim || !st.aguardando) return recusar(a, 'cb_exec', 'Não é a vez de nenhum herói agora.', true);
    const hid = heroiDaVez();
    if (!a.anfitriao && (!hid || donoDe(hid) !== a.id)) return recusar(a, 'cb_exec', `É a vez de ${hid ? nomeHeroi(hid) : 'outro'}, de outro jogador.`);
    const h = H.porId(st.aguardando);
    const acao = limparAcaoCombate(acaoBruta, h);
    if (!acao) return recusar(a, 'cb_exec', 'Essa ação de combate não vale agora.');
    S.difusao++;
    try { executarComo(a, a.id, () => BATALHA.executar(acao), { acao: 'cb_exec' }); } finally { S.difusao--; }
  }
  /* "↶ desfazer" de um espelho: só o autor, a última ação, dentro da janela (com folga da rede), sem sorteio */
  function desfazerRemoto(a, id) {
    if (typeof DESFAZER === 'undefined' || !ident(id, 20)) return recusar(a, 'rede_desfazer', 'Não dá para desfazer.');
    const erro = DESFAZER.desfazer(id, a.id, DESFAZER.FOLGA);
    if (erro) return recusar(a, 'rede_desfazer', erro);
    for (const x of S.assentos.values()) if (x.dispensados) x.dispensados.clear();
    enfileirar({ tipo: 'toast', t: `${a.nome} desfez a última ação.`, k: 'n' }, 'todos');
    if (G && G.combate) CB.st = G.combate;
    render(); agendarSync();
  }
  /* assentos e heróis: pegar um herói livre, soltar o seu, tirar o seu do grupo que se forma */
  function assentoHeroi(a, acao, hid) {
    const existe = (G && H.porId(hid)) || (!G && (UI.novosHerois || []).some(h => h.id === hid));
    if (!ident(hid, 40) || !existe) return recusar(a, acao, 'Esse herói não existe.');
    if (acao === 'rede_assumir') {
      const d = donoDe(hid);
      if (d && d !== 'anf' && d !== a.id) return recusar(a, acao, `${nomeHeroi(hid)} já tem jogador.`);
      S.donos[hid] = a.id;
      const h = (G && H.porId(hid)) || UI.novosHerois.find(x => x.id === hid); if (h) h.jogador = a.nome;
      if (typeof MESA !== 'undefined' && G) MESA.sistema(`${a.nome} senta no lugar de ${nomeHeroi(hid)}.`);
    } else if (acao === 'rede_soltar') {
      if (donoDe(hid) !== a.id) return recusar(a, acao, 'Esse herói não é seu.');
      delete S.donos[hid];
    } else if (acao === 'rede_tirar') {
      if (G || donoDe(hid) !== a.id) return recusar(a, acao, 'Não dá para tirar esse herói.');
      UI.novosHerois = UI.novosHerois.filter(h => h.id !== hid); delete S.donos[hid];
    }
    guardarSala(); render(); agendarSync();
  }

  /* ---------- Herói criado no espelho ---------- */
  const CAMPOS_TXT = { nome: 40, idade: 12, aparencia: 600, historia: 2000, alinhamento: 30, ancestral: 20, inimigoFav: 30 };
  async function receberHeroi(a, msg) {
    const st = msg.st;
    if (!st || typeof st !== 'object' || !st.h || typeof st.h !== 'object') return recusar(a, 'heroi', 'Herói inválido.');
    const vivos = G ? G.herois.filter(h => !h.morto).length : (UI.novosHerois || []).length;
    if (vivos >= 6) return recusar(a, 'heroi', 'O grupo já tem 6 heróis.');
    const d = limpo(st, 0, { str: 2000, arr: 40, chaves: 80 });
    const salvar = typeof CRI !== 'undefined' ? CRI.st : null;
    let h;
    try {
      CRI.novo('rede');
      const s = CRI.st, r = s.h, x = d.h;
      for (const [k, max] of Object.entries(CAMPOS_TXT)) if (typeof x[k] === 'string') r[k] = texto(x[k], max);
      if (['m', 'f', 'n'].includes(x.genero)) r.genero = x.genero;
      for (const [k, tab] of [['raca', SRD.racas], ['classe', SRD.classes], ['antecedente', SRD.antecedentes]]) if (typeof x[k] === 'string' && own(tab, x[k])) r[k] = x[k];
      if (typeof x.vinculo === 'string' && C.VINCULOS.includes(x.vinculo)) r.vinculo = x.vinculo;
      const listaDe = (l, ok, n) => (Array.isArray(l) ? [...new Set(l.filter(y => typeof y === 'string' && ok(y)))].slice(0, n) : []);
      r.livres = listaDe(x.livres, y => SRD.ATR.includes(y), 2);
      r.perClasse = listaDe(x.perClasse, y => own(SRD.pericias, y), 8); r.perRaca = listaDe(x.perRaca, y => own(SRD.pericias, y), 4); r.aptidao = listaDe(x.aptidao, y => own(SRD.pericias, y), 2);
      r.estilos = listaDe(x.estilos, y => own(SRD.estilos || {}, y), 1);
      r.truques = listaDe(x.truques, y => own(SRD.magias, y) && SRD.magias[y].nv === 0, 6); r.magias = listaDe(x.magias, y => own(SRD.magias, y), 12);
      r.truqueRaca = typeof x.truqueRaca === 'string' && own(SRD.magias, x.truqueRaca) ? x.truqueRaca : null;
      if (x.tracos && typeof x.tracos === 'object') for (const k of ['traco', 'ideal', 'vinculo', 'defeito']) if (typeof x.tracos[k] === 'string') r.tracos[k] = texto(x.tracos[k], 300);
      s.metodo = ['pontos', 'padrao', 'rolar'].includes(d.metodo) ? d.metodo : 'pontos';
      if (x.base && typeof x.base === 'object') for (const at of SRD.ATR) { const n = x.base[at]; if (Number.isInteger(n)) r.base[at] = Math.max(3, Math.min(s.metodo === 'pontos' ? 15 : 18, n)); }
      if (s.metodo === 'rolar' && Array.isArray(d.rolados) && d.rolados.length === 6 && d.rolados.every(n => Number.isInteger(n) && n >= 3 && n <= 18)) s.rolados = d.rolados.slice();
      if (s.metodo !== 'pontos' && d.atrib && typeof d.atrib === 'object') {
        const pool = (s.metodo === 'rolar' ? s.rolados : SRD.arranjo) || [];
        s.atrib = {}; s.atribIdx = {};
        const usados = new Set();
        for (const at of SRD.ATR) { const i = d.atribIdx && d.atribIdx[at]; if (Number.isInteger(i) && i >= 0 && i < pool.length && !usados.has(i)) { usados.add(i); s.atribIdx[at] = i; s.atrib[at] = pool[i]; } }
        /* sem índices (o herói aleatório distribui só os valores): cada valor pega uma posição livre do conjunto */
        for (const at of SRD.ATR) {
          if (s.atrib[at] != null || !Number.isInteger(d.atrib[at])) continue;
          const i = pool.findIndex((n, k) => n === d.atrib[at] && !usados.has(k));
          if (i >= 0) { usados.add(i); s.atribIdx[at] = i; s.atrib[at] = pool[i]; }
        }
      }
      for (let i = 0; i < CRI.passos.length; i++) { if (CRI.pular(i)) continue; const p = CRI.problema(i); if (p) throw new Error(p); }
      h = CRI.montar();
    } finally { CRI.st = salvar; }
    for (const at of SRD.ATR) h.at[at] = Math.max(3, Math.min(20, h.at[at] || 10));
    h.id = 'h' + REDE.idAleatorio(6);
    h.jogador = a.nome;
    if (typeof msg.img === 'string') { const url = a.prontas.get(msg.img); if (url) { h.imagem = url; a.prontas.delete(msg.img); } }
    S.donos[h.id] = a.id;
    if (!G) { UI.novosHerois = UI.novosHerois || []; UI.novosHerois.push(h); }
    else {
      const alvo = Math.max(1, Math.round(H.todos().reduce((s, x) => s + x.nivel, 0) / Math.max(1, H.todos().length)) - 1);
      autoNivel(h, alvo); h.local = G.local; aprontarBagagem(h);
      G.herois.push(h); G.grupo.push(h.id);
      registrar(`${h.nome} se junta à crônica no nível ${h.nivel}.`);
      if (typeof MESA !== 'undefined') MESA.sistema(`${a.nome} trouxe ${h.nome} para a mesa.`);
      Salvar.gravar();
    }
    UI.toast(`${a.nome} trouxe ${h.nome} (${SRD.classes[h.classe].n}).`, 'bom');
    guardarSala(); render(); agendarSync();
  }
  /* a imagem vem em pedaços; só PNG, JPEG ou WEBP, conferidos pelos bytes mágicos, até 1,5 MB */
  const IMG_MAX = 1.5 * 1024 * 1024;
  function receberImg(a, msg) {
    if (typeof msg.id !== 'string' || !/^[a-z0-9]{8,20}$/.test(msg.id) || !Number.isInteger(msg.i) || !Number.isInteger(msg.n) || msg.n < 1 || msg.n > 160 || msg.i < 0 || msg.i >= msg.n || typeof msg.d !== 'string' || msg.d.length > 14000) return recusar(a, 'img', 'Pedaço de imagem inválido.');
    let p = a.imagens.get(msg.id);
    if (!p) { if (a.imagens.size >= 2) a.imagens.delete(a.imagens.keys().next().value); p = { n: msg.n, l: new Array(msg.n), k: 0, tam: 0 }; a.imagens.set(msg.id, p); }
    if (p.n !== msg.n || p.l[msg.i] !== undefined) return;
    p.l[msg.i] = msg.d; p.k++; p.tam += msg.d.length;
    if (p.tam > 2.1e6) { a.imagens.delete(msg.id); return recusar(a, 'img', 'Imagem grande demais (até 1,5 MB).'); }
    if (p.k < p.n) return;
    a.imagens.delete(msg.id);
    const url = p.l.join('');
    const erro = conferirImagem(url);
    if (erro) return recusar(a, 'img', erro);
    if (a.prontas.size >= 3) a.prontas.delete(a.prontas.keys().next().value);
    a.prontas.set(msg.id, url);
  }
  function conferirImagem(url) {
    const m = /^data:image\/(png|jpeg|webp);base64,([A-Za-z0-9+/]+={0,2})$/.exec(String(url || ''));
    if (!m) return 'A imagem precisa ser PNG, JPEG ou WEBP.';
    let bin;
    try { bin = atob(m[2]); } catch (e) { return 'A imagem veio quebrada.'; }
    if (bin.length > IMG_MAX) return 'Imagem grande demais (até 1,5 MB).';
    const b = i => bin.charCodeAt(i);
    const ok = m[1] === 'png' ? b(0) === 0x89 && bin.slice(1, 4) === 'PNG' && b(4) === 0x0d && b(5) === 0x0a && b(6) === 0x1a && b(7) === 0x0a
      : m[1] === 'jpeg' ? b(0) === 0xff && b(1) === 0xd8 && b(2) === 0xff
        : bin.slice(0, 4) === 'RIFF' && bin.slice(8, 12) === 'WEBP';
    return ok ? null : 'O arquivo não é a imagem que diz ser.';
  }
  function imagemHeroi(a, hid, img) {
    if (!G || !H.porId(hid) || !eDono(a, hid)) return recusar(a, 'rede_img_heroi', 'Esse herói não é seu.');
    const url = img && a.prontas.get(img);
    if (!url) return recusar(a, 'rede_img_heroi', 'A imagem não chegou inteira.');
    a.prontas.delete(img);
    H.porId(hid).imagem = url;
    Salvar.gravar(); render(); agendarSync();
  }

  /* ---------- A cópia mais nova de um espelho (o anfitrião voltou de um save mais velho) ---------- */
  function oferecerCopia(a, c) {
    if (!c || !G || c.gid !== G.id || typeof c.quando !== 'number') return;
    if (c.quando <= (G.salvo || 0) + 5000 || c.h === REDE.fnv(serializarG())) return;
    S.copiaOferta = { assento: a.id, quando: c.quando, dia: c.dia, nome: a.nome };
    render(); avisarUI();
  }
  function pedirCopia() { const o = S.copiaOferta; const a = o && S.assentos.get(o.assento); if (!a || !a.par) return; a.pedindoCopia = true; S.canal.enviar(a.par, { k: 'pedir_copia' }); }
  function receberCopia(a, msg) {
    if (!a.pedindoCopia) return;
    a.pedindoCopia = false; S.copiaOferta = null;
    let s = null; try { s = JSON.parse(String(msg.g || '')); } catch (e) { s = null; }
    if (!s || !G || s.id !== G.id || Salvar.validar(s)) { UI.toast('A cópia veio quebrada; fico com o meu save.', 'mau'); return; }
    const mestre = G.mestre;
    if (!Salvar.abrir(s)) { UI.toast('A cópia não abriu; fico com o meu save.', 'mau'); return; }
    if (mestre) G.mestre = mestre;
    if (G.combate) CB.st = G.combate;
    Salvar.gravar();
    for (const x of espelhos()) x.precisaCheio = true;
    UI.toast(`Usando a cópia de ${a.nome}.`, 'bom'); render(); agendarSync();
  }

  /* ---------- Guardar a sala (o anfitrião retoma depois de recarregar) ---------- */
  const CH_ANF = 'vaelmor.mesa.anfitriao', CH_ESP = 'vaelmor.mesa.espelho';
  function guardarSala() {
    if (S.papel !== 'anfitriao') return;
    try {
      localStorage.setItem(CH_ANF, JSON.stringify({ codigo: S.sala ? S.sala.codigo : '', tipo: S.tipo, sinal: S.sinal, modo: S.modo, nome: S.nomeAnf, hostToken: S.hostToken, gid: G ? G.id : null,
        assentos: [...S.assentos.values()].filter(a => !a.anfitriao).map(a => ({ id: a.id, nome: a.nome, token: a.token, hash: a.hash })), donos: S.donos, bloqueados: { tokens: [...S.bloqueados.tokens], nomes: [...S.bloqueados.nomes] } }));
    } catch (e) { /* sem armazenamento */ }
  }
  const lerJSON = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };

  /* ---------- Abrir a mesa (anfitrião) ---------- */
  /* opc: { tipo: 'webrtc' | 'local' | 'memoria', sinal: 'ntfy' | 'manual', codigo?, nome, central?, turn?, retomar?, herdar? } */
  async function abrirMesa(opc) {
    if (S.papel) await sair(true);
    opc = opc || {};
    const ant = opc.retomar ? lerJSON(CH_ANF) : null;
    const codigo = opc.codigo || (ant && ant.codigo) || REDE.gerarCodigo();
    S.sala = opc.tipo === 'memoria' ? { codigo, topico: 'memoria', chave: null } : await REDE.derivarSala(codigo);
    S.tipo = opc.tipo || 'webrtc'; S.sinal = opc.sinal || 'ntfy'; S.turn = opc.turn || null;
    S.nomeAnf = nome30(opc.nome || (ant && ant.nome) || 'Anfitrião');
    S.modo = (ant && ant.modo) || S.modo;
    S.assentos.clear(); S.porPar.clear(); S.pendentes.clear(); S.votos.clear(); S.ctxPilha.clear(); S.eventos = []; S.donos = {};
    S.bloqueados = { tokens: new Set(ant && ant.bloqueados ? ant.bloqueados.tokens : []), nomes: new Set(ant && ant.bloqueados ? ant.bloqueados.nomes : []) };
    S.hostToken = (ant && ant.hostToken) || REDE.idAleatorio(16);
    novoAssento({ id: 'anf', nome: S.nomeAnf, anfitriao: true, conectado: true, token: S.hostToken });
    if (ant) { for (const x of ant.assentos || []) novoAssento({ id: x.id, nome: nome30(x.nome), token: x.token, hash: x.hash }); S.donos = Object.assign({}, ant.donos || {}); }
    /* assumir a mesa a partir da cópia de um espelho: os assentos de antes, pelo id do jogador */
    if (opc.herdar) {
      const eu = opc.herdar.eu;
      for (const x of opc.herdar.assentos || []) {
        if (x.id === eu) continue;
        const id = x.id === 'anf' ? 'anf0' : x.id;
        if (ident(id, 20) && !S.assentos.has(id)) novoAssento({ id, nome: nome30(x.nome), hash: typeof x.hash === 'string' ? x.hash : '' });
      }
      for (const [h, d] of Object.entries(opc.herdar.donos || {})) S.donos[h] = d === eu ? 'anf' : d === 'anf' ? 'anf0' : d;
    }
    for (const a of S.assentos.values()) a.conectado = !!a.anfitriao;
    S.papel = 'anfitriao';
    instalar();
    for (const m of UI.modais) if (!m._pilha) { m._pilha = 'anfitriao'; idModal(m); }
    S.ultimoG = null; S.ultimoGJson = ''; S.seq = 0;
    const tr = REDE.transporte(S.tipo, 'anfitriao', { sala: S.sala, central: opc.central, sinal: S.sinal, turn: S.turn });
    S.transporte = tr;
    S.canal = REDE.canal(tr, { abriu: () => {}, mensagem: aoMensagemAnf, caiu: aoCairAnf, medida: aoMedir, aviso: t => avisar(t), abuso: (par, m) => { const a = S.assentos.get(S.porPar.get(par)); if (a) { a.abusos += 5; if (a.abusos > 120) expulsar(a.id, 'Mensagens inválidas demais.'); } else { try { S.canal.desligar(par); } catch (e) { /* nada */ } } } },
      { maxChars: 64 * 1024, maxQuadros: 6, aceitaZ: false, limitePar: par => { const a = S.assentos.get(S.porPar.get(par)); return a && a.pedindoCopia ? { maxChars: 32 * 1024 * 1024, maxQuadros: 2500 } : null; } });
    await S.canal.iniciar();
    S.tStats = relogio().cada(medirWebrtc, 5000);
    S.tTick = relogio().cada(() => { if (S.papel === 'anfitriao') agendarSync(); }, 1000);
    guardarSala(); render();
    return S.sala.codigo;
  }
  async function medirWebrtc() {
    if (!S.canal) return;
    if (S.papel === 'anfitriao') { for (const a of espelhos()) { try { a.stats = await S.canal.estatisticas(a.par); } catch (e) { a.stats = null; } } }
    else if (S.papel === 'espelho' && S.conectado) { try { S.stats = await S.canal.estatisticas('anfitriao'); } catch (e) { S.stats = null; } }
    avisarUI();
  }

  /* ---------- Entrar na mesa (espelho) ---------- */
  /* opc: { tipo, sinal, codigo, nome, central?, turn?, convite? } */
  async function entrar(opc) {
    if (S.papel) await sair(true);
    opc = opc || {};
    const ant = lerJSON(CH_ESP);
    const codigo = opc.tipo === 'memoria' || opc.sinal === 'manual' ? (opc.codigo || 'manual') : REDE.normalizarCodigo(opc.codigo);
    if (!codigo) throw new Error('Código de sala inválido. São 5 palavras e 2 números, separados por traço.');
    S.sala = opc.tipo === 'memoria' || opc.sinal === 'manual' ? { codigo, topico: 'manual', chave: null } : await REDE.derivarSala(codigo);
    S.tipo = opc.tipo || 'webrtc'; S.sinal = opc.sinal || 'ntfy'; S.turn = opc.turn || null; S.central = opc.central || null;
    S.nomeEu = nome30(opc.nome || (ant && ant.nome));
    S.token = opc.token || (ant && ant.codigo === codigo && ant.token) || '';
    S.eu = (ant && ant.codigo === codigo && ant.assento) || null;
    if (typeof G !== 'undefined' && G) { try { Salvar.gravar(); } catch (e) { /* nada */ } }
    S.papel = 'espelho'; S.base = null; S.seqG = 0; S.mesa = null; S.conectado = false; S.recusado = ''; S.anfitriaoCaiu = false; S.tentativas = 0;
    instalar();
    if (typeof G !== 'undefined' && G) { G = null; } // o jogo local fica para trás: o estado agora é o da mesa
    UI.modais = []; UI.tela = 'rede_espera'; S.estado = 'Procurando a mesa…';
    await ligarEspelho(opc.convite);
    render();
  }
  async function ligarEspelho(convite) {
    if (S.canal) { try { S.canal.fechar(); } catch (e) { /* nada */ } }
    const tr = REDE.transporte(S.tipo, 'espelho', { sala: S.sala, central: S.central, sinal: S.sinal, turn: S.turn });
    S.transporte = tr;
    S.canal = REDE.canal(tr, { abriu: () => aoAbrirEsp(), mensagem: aoMensagemEsp, caiu: () => aoCairEsp(), medida: aoMedir, aviso: t => { S.estado = t; avisarUI(); } },
      { maxChars: 48 * 1024 * 1024, maxQuadros: 4000, aceitaZ: true, maxBytesZ: 64 * 1024 * 1024, comprimir: false });
    await S.canal.iniciar();
    if (convite && tr.responderConvite) S.respostaManual = await tr.responderConvite(convite);
    if (!S.tStats) S.tStats = relogio().cada(medirWebrtc, 5000);
  }
  function aoAbrirEsp() {
    S.estado = 'Ligado. Esperando o anfitrião aceitar…';
    let copia = S.base ? { gid: S.base.id, quando: S.baseQuando || agora(), dia: Math.floor(S.base.dia || 1), h: REDE.fnv(S.baseJson || JSON.stringify(S.base)) } : null;
    if (!copia && typeof ARMAZEM !== 'undefined' && ARMAZEM.pronto) { const c = ARMAZEM.copias()[0]; if (c) copia = { gid: c.gid, quando: c.quando, dia: c.dia }; }
    S.canal.enviar('anfitriao', { k: 'ola', nome: S.nomeEu, token: S.token || undefined, assento: S.eu || undefined, versao: VERSAO, copia });
    avisarUI();
  }
  function aoCairEsp() {
    if (S.papel !== 'espelho') return;
    const estava = S.conectado;
    S.conectado = false; S.anfitriaoCaiu = estava || S.anfitriaoCaiu;
    S.estado = estava ? 'O anfitrião caiu (ou fechou a aba). Tentando voltar…' : S.estado;
    if (S.recusado) return render();
    render();
    if (S.tReconectar) return;
    const tenta = () => {
      S.tReconectar = 0;
      if (S.papel !== 'espelho' || S.conectado || S.recusado) return;
      S.tentativas++;
      if (S.tentativas > 40) { S.estado = 'O anfitrião não voltou. Você pode assumir a mesa com a sua cópia, ou entrar com um código novo.'; avisarUI(); return; }
      ligarEspelho().catch(e => { S.estado = String(e && e.message || e); avisarUI(); });
      S.tReconectar = relogio().depois(tenta, S.tipo === 'webrtc' ? 15000 : 4000);
    };
    S.tReconectar = relogio().depois(tenta, 1500);
  }
  function aoMensagemEsp(par, msg) {
    if (par !== 'anfitriao') return;
    switch (msg.k) {
      case 'boas':
        S.conectado = true; S.anfitriaoCaiu = false; S.tentativas = 0; S.recusado = '';
        if (msg.assento && ident(msg.assento.id, 20)) S.eu = msg.assento.id;
        if (typeof msg.token === 'string' && /^[0-9a-f]{32}$/.test(msg.token)) S.token = msg.token;
        S.nomeAnfRemoto = texto(msg.anfitriao, 30);
        S.estado = 'Na mesa de ' + S.nomeAnfRemoto + '.';
        try { localStorage.setItem(CH_ESP, JSON.stringify({ codigo: S.sala.codigo, nome: S.nomeEu, token: S.token, assento: S.eu, tipo: S.tipo, sinal: S.sinal })); } catch (e) { /* nada */ }
        avisarUI(); return;
      case 'espera': S.estado = 'Esperando o anfitrião aceitar a sua entrada…'; avisarUI(); return;
      case 'recusado': case 'expulso':
        S.recusado = texto(msg.motivo, 200) || 'A entrada foi recusada.'; S.estado = S.recusado; S.conectado = false;
        try { localStorage.removeItem(CH_ESP); } catch (e) { /* nada */ }
        UI.toast(S.recusado, 'mau'); render(); return;
      case 'recusa': if (msg.motivo) UI.toast(texto(msg.motivo, 200), msg.leve ? 'n' : 'mau'); return;
      case 'pacote': aplicarPacote(msg); return;
      case 'pedir_copia': copiaParaAnfitriao(); return;
      default: return;
    }
  }
  async function copiaParaAnfitriao() {
    let g = S.baseJson;
    if (!g && typeof ARMAZEM !== 'undefined' && ARMAZEM.pronto) { const c = ARMAZEM.copias()[0]; if (c) { try { g = JSON.parse(await ARMAZEM.ler(c.chave)).g; } catch (e) { g = null; } } }
    if (g) S.canal.enviar('anfitriao', { k: 'copia', g });
  }
  function pedirCheio() { if (S.pedindoCheio) return; S.pedindoCheio = true; S.canal.enviar('anfitriao', { k: 'ressinc' }); }
  function abrirG(obj) {
    const vivo = cl(obj);
    if (!vivo) { G = null; return; }
    if (!Salvar.abrir(vivo)) throw new Error('o estado da mesa não abriu');
    if (G.combate) CB.st = G.combate;
  }
  function registrosDinamicos() {
    if (!G) return;
    try { limparLocaisDin(); G.locaisDin = G.locaisDin || {}; for (const [id, def] of Object.entries(G.locaisDin)) LOCAIS[id] = def; } catch (e) { /* nada */ }
    try { for (const [id, def] of Object.entries(G.cenasDin || {})) C.cenas[id] = def; } catch (e) { /* nada */ }
    if (typeof CB !== 'undefined') CB.st = G.combate || null;
  }
  function aplicarG(g) {
    if (typeof g.seq !== 'number') return;
    if (typeof g.cheio === 'string') {
      if (REDE.fnv(g.cheio) !== g.h) return pedirCheio();
      const base = JSON.parse(g.cheio);
      S.base = base; S.baseJson = g.cheio; S.seqG = g.seq; S.pedindoCheio = false; S.baseQuando = agora();
      abrirG(base);
    } else if (Array.isArray(g.ops)) {
      if (g.seq !== S.seqG + 1 || !S.base) return pedirCheio();
      let nova;
      try { nova = aplicarOps(S.base, g.ops); } catch (e) { return pedirCheio(); }
      const j = JSON.stringify(nova);
      if (REDE.fnv(j) !== g.h) return pedirCheio();
      S.base = nova; S.baseJson = j; S.seqG = g.seq; S.baseQuando = agora();
      const topo = new Set(g.ops.map(op => (op.p || [])[0]));
      if (!G || !S.base || topo.has(undefined) || topo.has('id') || (G && G.id !== S.base.id)) abrirG(S.base);
      else { for (const k of topo) { if (own(S.base, k)) G[k] = cl(S.base[k]); else delete G[k]; } registrosDinamicos(); }
    }
    guardarCopia();
  }
  /* o espelho guarda o que recebeu (o JSON como veio, conferido pelo hash), nunca o que desenhou */
  function guardarCopia() {
    if (S.copiaT || typeof ARMAZEM === 'undefined' || !ARMAZEM.pronto) return;
    S.copiaT = relogio().depois(() => {
      S.copiaT = 0;
      if (!S.baseJson || S.papel !== 'espelho') return;
      ARMAZEM.copiaMesa(S.baseJson, mesaParaCopia()).catch(e => ARMAZEM.avisarFalha(e));
    }, 8000);
  }
  const mesaParaCopia = () => (S.mesa ? { assentos: S.mesa.assentos.map(x => ({ id: x.id, nome: x.nome, hash: x.hash, anfitriao: x.anfitriao })), donos: S.mesa.donos, modo: S.mesa.modo, anfitriao: S.mesa.anfitriao, eu: S.eu } : { eu: S.eu });
  function aplicarPacote(p) {
    try {
      if (p.g) aplicarG(p.g);
      if (p.vista && typeof p.vista === 'object') { const v = p.vista; if (['local', 'mapa', 'diario'].includes(v.aba)) UI.aba = v.aba; UI.selMapa = ident(v.selMapa, 80) ? v.selMapa : null; UI.selPonto = v.selPonto || null; if (v.viaSel == null) UI.viaSel = null; }
      if (p.m) aplicarMesa(p.m);
    } catch (e) { log(e); pedirCheio(); }
    render();
    if (Array.isArray(p.ev)) tocarEventos(p.ev);
  }
  function aplicarMesa(m) {
    const antes = S.mesa;
    S.mesa = m;
    if (m.modal && (!antes || !antes.modal || antes.modal.id !== m.modal.id)) UI.modais = [];   // a mesa abriu uma janela: as locais fecham
    /* o "↶ desfazer" da última ação deste jogador (a foto mora no anfitrião) */
    if (typeof DESFAZER !== 'undefined') {
      const d = m.desfazer, d0 = antes && antes.desfazer;
      if (d && (!d0 || d0.id !== d.id)) DESFAZER.mostrar(d.id, d.pode, DESFAZER.JANELA, d.motivo);
      else if (!d && d0) DESFAZER.esconder();
    }
    if (!S.criando) {
      if (m.tela === 'espera' || typeof G === 'undefined' || !G) { if (UI.tela !== 'prologo') UI.tela = 'rede_espera'; }
      else if (UI.tela !== 'prologo') UI.tela = m.tela === 'final' ? 'final' : 'jogo';
    }
  }
  function tocarEventos(lista) {
    let primeiroDado = true;
    for (const ev of lista.slice(0, 60)) {
      if (!ev || typeof ev !== 'object') continue;
      if (ev.tipo === 'toast') UI.toast(texto(ev.t, 300), ['bom', 'mau', 'trevas', 'n'].includes(ev.k) ? ev.k : 'n');
      else if (ev.tipo === 'aba' && ['local', 'mapa', 'diario'].includes(ev.v) && !S.criando) { UI.aba = ev.v; if (ev.v !== 'mapa') { UI.selMapa = null; UI.selPonto = null; } render(); }
      else if (ev.tipo === 'relato') { UI._ambRelato = ev.v && typeof ev.v === 'object' ? { id: texto(ev.v.id, 80), t: texto(ev.v.t, 200), txt: texto(ev.v.txt, 3000) } : null; render(); }
      else if (ev.tipo === 'dados' && typeof DADOS3D !== 'undefined') {
        const dados = Array.isArray(ev.dados) ? ev.dados.slice(0, 40).map(d => ({ f: [4, 6, 8, 10, 12, 20, 100].includes(+d.f) ? +d.f : 6, v: Math.max(0, Math.min(100, Math.floor(+d.v) || 0)), tom: texto(d.tom, 10), apagado: !!d.apagado })) : [];
        if (primeiroDado && G && G.combate && typeof LANCES !== 'undefined' && Number.isInteger(ev.logIni)) { LANCES.lim = ev.logIni; LANCES.revelar(ev.logIni); }
        primeiroDado = false;
        DADOS3D.lancar({ dados, legenda: texto(ev.legenda, 200), destaque: ev.destaque === 'crit' || ev.destaque === 'falha' ? ev.destaque : null, quem: ev.quem === 'inimigo' ? 'inimigo' : 'heroi' });
      }
    }
    if (!primeiroDado && typeof DADOS3D !== 'undefined' && typeof LANCES !== 'undefined') DADOS3D.aoEsvaziar(() => { LANCES.lim = null; if (G && G.combate) LANCES.revelar(null); });
  }

  /* ---------- Espelho: mandar ---------- */
  const meuHeroi = hid => !!(S.mesa && S.mesa.donos && S.mesa.donos[hid] === S.eu);
  const meusHerois = () => (typeof G !== 'undefined' && G ? G.herois.filter(h => !h.morto && meuHeroi(h.id)) : []);
  function vistaLocal() { return { aba: UI.aba, abaDiario: UI.abaDiario || null, selMapa: UI.selMapa || null, selPonto: UI.selPonto ? { x: UI.selPonto.x, y: UI.selPonto.y } : null, viaSel: Number.isInteger(UI.viaSel) ? UI.viaSel : null }; }
  function enviar(a, v, ctx) {
    if (S.papel !== 'espelho') return false;
    if (!S.conectado) { UI.toast(S.anfitriaoCaiu ? 'Sem ligação com o anfitrião agora.' : 'Ainda não entrou na mesa.', 'mau'); return false; }
    S.canal.enviar('anfitriao', { k: 'acao', a, v: v == null ? '' : String(v), ctx: Object.assign({ vista: vistaLocal() }, ctx || {}) });
    return true;
  }
  function camposDe(raiz) {
    if (!raiz || !raiz.querySelectorAll) return undefined;
    const l = [...raiz.querySelectorAll('input, select, textarea')];
    if (!l.length) return undefined;
    return l.slice(0, 150).map((el, i) => [i, el.type === 'file' ? '' : String(el.value || '').slice(0, 2000), !!el.checked]);
  }
  function ctxChat() {
    const t = typeof MESA !== 'undefined' && MESA._el ? MESA._el('#mesa_txt') : null;
    return { texto: t ? t.value : '', quem: quemEu(), modo: MESA._modo, para: MESA._para || '', alvo: MESA._alvo || '' };
  }
  const quemEu = () => { const meus = meusHerois(); if (S.quem && meus.some(h => h.id === S.quem)) return S.quem; return meus[0] ? meus[0].id : null; };
  function enviarChat(a, v) {
    if (!enviar(a, v, { mesa: ctxChat() })) return;
    if (['mesa_enviar', 'mesa_dado', 'mesa_insp'].includes(a)) { const t = MESA._el('#mesa_txt'); if (t) { t.value = ''; MESA.contador(); MESA.autoAltura(); } }
    if (a === 'mesa_reacao' || a === 'mesa_insp_msg') { MESA._reagindo = null; MESA.desenharLista(false); }
  }

  /* ---------- O despachante (ui.js chama antes de rodar qualquer data-a) ---------- */
  function interceptar(a, v, el, ev) {
    if (!S.papel || a.startsWith('cri_')) return false;
    if (a.startsWith('rede_')) return false;   // os botões da própria mesa online (ACOES2.rede_*) rodam aqui mesmo
    return S.papel === 'anfitriao' ? interceptarAnf(a, v, el, ev) : interceptarEsp(a, v, el, ev);
  }
  function interceptarTroca(el, ev) {
    if (!S.papel || !el || !el.dataset || !el.dataset.a2 || el.dataset.a2.startsWith('rede_')) return false;
    if (typeof UI !== 'undefined' && UI.tela === 'criacao') return false;
    const a = el.dataset.a2, v = el.dataset.v || '';
    if (S.papel === 'anfitriao') {
      const caixa = el.closest ? el.closest('[data-rede-mid]') : null;
      const m = caixa ? acharModal(caixa.dataset.redeMid) : null;
      const fn = a === 'grupo_toggle' ? () => GRUPO.toggle(v, el.checked) : typeof ACOES2 !== 'undefined' && own(ACOES2, a) ? () => ACOES2[a](v, el) : null;
      if (!fn) return false;
      executarComo(anf(), m ? pilhaDe(m) : 'anfitriao', fn, { local: PREPARO.has(a) || LOCAIS.has(a) });
      return true;
    }
    if (PREPARO.has(a) || LOCAIS.has(a)) return false;
    const caixa = el.closest ? el.closest('[data-rede-hm]') : null;
    enviar(a, v, { troca: 1, el: { valor: String(el.value || '').slice(0, 200), marcado: !!el.checked, tipo: el.type || '' }, modal: caixa ? caixa.dataset.redeHm : undefined, campos: caixa ? camposDe(caixa) : undefined });
    return true;
  }
  function interceptarAnf(a, v, el, ev) {
    if (a === 'desfazer') return false;   // restaura a foto inteira, fora de qualquer pilha
    const caixa = el.closest ? el.closest('[data-rede-mid]') : null;
    const m = caixa ? acharModal(caixa.dataset.redeMid) : null;
    const fn = (own(ACOES, a) && ACOES[a]) || (typeof ACOES2 !== 'undefined' && own(ACOES2, a) && ACOES2[a]) || null;
    if (!fn) return false;
    if (a === 'fechar_modal_fundo' && ev && ev.target !== el) return true;
    if ((a === 'fechar_modal' || a === 'fechar_modal_fundo') && m && pilhaDe(m) === 'mesa') { if (!m.travado) dispensar(anf(), m); return true; }
    if (ev && ev.preventDefault) ev.preventDefault();
    const local = LOCAIS.has(a) || PROIBIDAS.has(a);
    if (local || PREPARO.has(a)) { executarComo(anf(), m ? pilhaDe(m) : 'anfitriao', () => fn(v, el, ev), { local: LOCAIS.has(a) || PROIBIDAS.has(a) }); return true; }
    const cls = classificar(a, v, m, {});
    const pilha = m ? pilhaDe(m) : cls.pilha === 'pessoal' ? 'anfitriao' : 'mesa';
    const exec = () => executarComo(anf(), pilha, () => fn(v, el, ev), {});
    if (cls.quem === 'mesa' && pilha === 'mesa') { votar(anf(), a, v, m, exec); return true; }
    exec();
    return true;
  }
  function interceptarEsp(a, v, el, ev) {
    const caixa = el.closest ? el.closest('[data-rede-hm]') : null;
    if (caixa) {
      if (SEMPRE_LOCAIS.has(a)) return false;
      if (a === 'fechar_modal_fundo' && ev && ev.target !== el) return true;
      if (a === 'imp_mesa') { enviar('fechar_modal', '', { modal: caixa.dataset.redeHm }); if (typeof MESA !== 'undefined') MESA.abrir(true); return true; }
      if (ev && ev.preventDefault) ev.preventDefault();
      if (CHAT.has(a)) { enviarChat(a, v); return true; }
      enviar(a, v, { modal: caixa.dataset.redeHm, campos: camposDe(caixa) });
      return true;
    }
    if (a === 'menu' || a === 'novo_heroi_jogo' || a === 'heroi_rapido' || a === 'criar_heroi' || a === 'sair_titulo' || a === 'salvar') { if (ev && ev.preventDefault) ev.preventDefault(); return especiaisEsp(a, v); }
    if (a === 'img_remover' && v === 'novo') return false;
    if (LOCAIS.has(a) || PREPARO.has(a)) {
      if (a === 'mesa_ler' && typeof MESA !== 'undefined') { const msg = MESA.acharMsg(v); if (msg && msg.para && !meuHeroi(msg.para)) { MESA.aviso(`Só quem joga com ${MESA.curto(MESA.heroi(msg.para))} lê.`); return true; } }
      return false;
    }
    if (ev && ev.preventDefault) ev.preventDefault();
    if (CHAT.has(a)) { enviarChat(a, v); return true; }
    enviar(a, v, {});
    return true;
  }
  function especiaisEsp(a) {
    if (a === 'menu') { if (typeof REDE_MESA_UI !== 'undefined') REDE_MESA_UI.menuEspelho(); return true; }
    if (a === 'novo_heroi_jogo' || a === 'criar_heroi') { criarNoEspelho(); return true; }
    if (a === 'heroi_rapido') { aleatorioNoEspelho(); return true; }
    if (a === 'sair_titulo') { sair(); return true; }
    if (a === 'salvar') { UI.toast('Na mesa online, quem salva é o anfitrião. Este navegador guarda uma cópia do que recebe.'); return true; }
    return false;
  }
  function criarNoEspelho() {
    UI.modais = []; S.criando = true; S.telaAntes = UI.tela;
    UI.criandoPara = 'rede'; CRI.novo('rede'); UI.tela = 'criacao'; UI.render();
  }
  function aleatorioNoEspelho() { CRI.aleatorio(); mandarHeroi(CRI.st); }
  /* o herói vai como rascunho (o anfitrião monta de novo pelas regras); a imagem vai em pedaços */
  function mandarHeroi(st) {
    if (!S.conectado) { UI.toast('Sem ligação com o anfitrião.', 'mau'); return false; }
    const rasc = JSON.parse(JSON.stringify({ metodo: st.metodo, rolados: st.rolados, atrib: st.atrib, atribIdx: st.atribIdx, h: st.h }));
    const img = rasc.h.imagem; delete rasc.h.imagem;
    let imgId = null;
    if (img) imgId = mandarImagem(img);
    S.canal.enviar('anfitriao', { k: 'heroi', st: rasc, img: imgId || undefined });
    UI.toast('Herói enviado ao anfitrião.');
    return true;
  }
  function mandarImagem(url) {
    if (conferirImagem(url)) { UI.toast(conferirImagem(url), 'mau'); return null; }
    const id = REDE.idAleatorio(6);
    const P = 12000, n = Math.ceil(url.length / P);
    for (let i = 0; i < n; i++) S.canal.enviar('anfitriao', { k: 'img', id, i, n, d: url.slice(i * P, (i + 1) * P) });
    return id;
  }

  /* imagem nova de um herói já em jogo (espelho): pedaços + intenção; o anfitrião confere dono e bytes */
  function enviarImagemHeroi(hid, url) {
    if (S.papel !== 'espelho' || !S.conectado || typeof hid !== 'string' || typeof url !== 'string') return false;
    const id = mandarImagem(url);
    if (!id) return false;
    enviar('rede_img_heroi', hid, { img: id });
    return true;
  }

  /* ---------- Embrulhos (instalados uma vez, inertes fora da mesa) ---------- */
  let instalado = false;
  function render() { try { if (typeof UI !== 'undefined' && UI.render && temDOM()) UI.render(); } catch (e) { log(e); } avisarUI(); }
  const avisarUI = () => { try { if (typeof REDE_MESA_UI !== 'undefined') REDE_MESA_UI.atualizar(); } catch (e) { /* nada */ } };
  const avisar = t => { S.avisos.push(texto(t, 300)); if (S.avisos.length > 6) S.avisos.shift(); avisarUI(); };
  function instalar() {
    if (instalado) return;
    instalado = true;
    /* desenho */
    const render0 = UI.render;
    UI.render = function () {
      if (S.papel === 'anfitriao' && S.exec) { S.exec.render = true; return; }
      if (S.papel === 'espelho') {
        if (UI.tela === 'rede_espera' || ((UI.tela === 'jogo' || UI.tela === 'final') && (typeof G === 'undefined' || !G))) {
          UI.tela = 'rede_espera';
          const raiz = document.getElementById('app');
          raiz.innerHTML = (typeof REDE_MESA_UI !== 'undefined' ? REDE_MESA_UI.htmlEspera() : '') + UI.htmlModais() + UI.htmlToasts();
          for (const f of UI.posRender) { try { f(); } catch (e) { log(e); } }
          return;
        }
        const campos = guardarCampos();
        const r = render0.apply(this, arguments);
        devolverCampos(campos);
        return r;
      }
      return render0.apply(this, arguments);
    };
    const htmlModais0 = UI.htmlModais;
    UI.htmlModais = function () {
      if (S.papel === 'anfitriao') {
        for (const m of UI.modais) if (!m._pilha) { m._pilha = 'mesa'; idModal(m); }
        const m = topoPara(anf());
        if (!m) return '';
        const corpo = comContexto(anf(), pilhaDe(m), () => (typeof m.html === 'function' ? m.html() : m.html), { seco: true });
        return moldura(m.t, m.k, m.travado, corpo, `data-rede-mid="${idModal(m)}"`, pilhaDe(m) === 'mesa' && espelhos().length ? 'rede-mesa' : '');
      }
      if (S.papel === 'espelho') {
        if (UI.modais.length) return htmlModais0.apply(this, arguments);
        const hm = S.mesa && S.mesa.modal;
        if (!hm) return '';
        return moldura(hm.t, hm.k, hm.travado, sanitizar(hm.html), `data-rede-hm="${esc(hm.id)}"`, (hm.pilha === 'mesa' ? 'rede-mesa' : 'rede-pessoal') + (S.mesa.mesaPendente ? ' rede-pendente' : ''), S.mesa.mesaPendente);
      }
      return htmlModais0.apply(this, arguments);
    };
    const modal0 = UI.modal;
    UI.modal = function (m) { if (S.papel === 'anfitriao' && S.exec && m && typeof m === 'object' && !m._pilha) { m._pilha = S.exec.pilha; idModal(m); } return modal0.apply(this, arguments); };
    /* toasts e dados viram eventos para os outros */
    const toast0 = UI.toast;
    UI.toast = function (t, k) {
      if (S.papel === 'anfitriao') { const al = alvoEvento(); enfileirar({ tipo: 'toast', t: String(t == null ? '' : t).slice(0, 300), k: k || 'n' }, al); if (!al.anf) return; }
      return toast0.apply(this, arguments);
    };
    if (typeof DADOS3D !== 'undefined' && DADOS3D.lancar) {
      const lancar0 = DADOS3D.lancar;
      DADOS3D.lancar = function (o) {
        if (S.papel === 'anfitriao' && o && typeof o === 'object') {
          const al = alvoEvento();
          enfileirar({ tipo: 'dados', dados: (o.dados || []).slice(0, 40).map(d => ({ f: d.f, v: d.v, tom: d.tom, apagado: !!d.apagado })), legenda: String(o.legenda || '').slice(0, 200), destaque: o.destaque || null, quem: o.quem || 'heroi', logIni: S.logIni }, al);
          S.logIni = undefined;
          if (!al.anf) { if (typeof o.depois === 'function') { try { o.depois(); } catch (e) { /* nada */ } } return; }
        }
        return lancar0.apply(this, arguments);
      };
    }
    if (typeof LANCES !== 'undefined') {
      const ligado0 = LANCES.ligado, tocar0 = LANCES.tocar;
      LANCES.ligado = function () { return ligado0.apply(this, arguments) || (S.papel === 'anfitriao' && espelhos().length > 0); };
      LANCES.tocar = function () { if (S.papel === 'anfitriao') S.logIni = LANCES.fila.length && LANCES.fila[0].log != null ? LANCES.fila[0].log : undefined; return tocar0.apply(this, arguments); };
    }
    /* combate: no anfitrião, o que acontece no turno é de todos; no espelho, a ação vai para o anfitrião */
    if (typeof BATALHA !== 'undefined') {
      const exec0 = BATALHA.executar, ini0 = BATALHA.iniciar, sair0 = BATALHA.sair;
      BATALHA.executar = function (acao) {
        if (S.papel === 'espelho') { S.canal.enviar('anfitriao', { k: 'acao', a: 'cb_exec', acao: limpo(acao, 0), ctx: { vista: vistaLocal() } }); UI.cbSel = null; UI.cbMeta = null; UI.render(); return; }
        if (S.papel === 'anfitriao') { S.difusao++; try { return exec0.apply(this, arguments); } finally { S.difusao--; agendarSync(); } }
        return exec0.apply(this, arguments);
      };
      BATALHA.iniciar = function () { if (S.papel === 'anfitriao') { S.difusao++; try { return ini0.apply(this, arguments); } finally { S.difusao--; agendarSync(); } } return ini0.apply(this, arguments); };
      BATALHA.sair = function () { if (S.papel === 'espelho') { enviar('cb_sair', ''); return; } return sair0.apply(this, arguments); };
    }
    if (typeof CBUI !== 'undefined' && CBUI.painel) {
      const painel0 = CBUI.painel;
      CBUI.painel = function (h) {
        const hid = heroiDaVez();
        if (S.papel === 'espelho' && hid && !meuHeroi(hid)) { const d = S.mesa && S.mesa.donos[hid]; const dono = d && S.mesa.assentos.find(x => x.id === d); return `<div class="cb-painel"><p class="cb-vez">Vez de <b>${esc(nomeHeroi(hid))}</b>${dono ? ` <span class="mini">(${esc(dono.nome)})</span>` : ' <span class="mini">(o anfitrião joga)</span>'}. Esperando…</p></div>`; }
        const html = painel0.apply(this, arguments);
        if (S.papel === 'anfitriao' && hid && donoDe(hid) && donoDe(hid) !== 'anf') { const d = S.assentos.get(donoDe(hid)); return `<p class="rede-forcar mini">Vez de ${esc(nomeHeroi(hid))}, de ${esc(d ? d.nome : 'outro jogador')}${d && !d.conectado ? ' (fora da mesa agora)' : ''}. Você pode agir por ele se precisar.</p>` + html; }
        return html;
      };
    }
    /* espelho: não salva, não abre menu de anfitrião, cria herói para mandar */
    const gravar0 = Salvar.gravar;
    Salvar.gravar = function () { if (S.papel === 'espelho') return true; return gravar0.apply(this, arguments); };
    const conf0 = UI.confirmarHeroi, fechar0 = UI.fecharCriacao;
    UI.confirmarHeroi = function (h) { if (S.papel === 'espelho' && UI.criandoPara === 'rede') { const st = CRI.st; S.criando = false; UI.tela = S.telaAntes || 'rede_espera'; UI.criandoPara = null; mandarHeroi(st); UI.render(); return; } return conf0.apply(this, arguments); };
    UI.fecharCriacao = function () { if (S.papel === 'espelho' && UI.criandoPara === 'rede') { S.criando = false; UI.tela = S.telaAntes || 'rede_espera'; UI.criandoPara = null; UI.render(); return; } return fechar0.apply(this, arguments); };
    /* o chat da mesa */
    if (typeof MESA !== 'undefined') {
      const enviar0 = MESA.enviar;
      MESA.enviar = function () { if (S.papel === 'espelho') return enviarChat('mesa_enviar', ''); return enviar0.apply(this, arguments); };
      MESA.rede = {
        espelho: () => S.papel === 'espelho',
        quem: () => (S.papel === 'espelho' ? quemEu() : undefined),
        escolherQuem: id => { S.quem = id; },
        meus: id => meuHeroi(id),
        jogador: () => (S.papel === 'anfitriao' ? S.nomeAnf : S.papel === 'espelho' ? S.nomeEu : '')
      };
    }
    /* imagem de herói já em jogo, trocada no espelho: vai em pedaços para o anfitrião */
    if (typeof window !== 'undefined' && window.addEventListener) {
      window.addEventListener('change', ev => {
        const el = ev.target;
        if (S.papel !== 'espelho' || !el || !el.dataset || !el.dataset.imgHeroi || el.dataset.imgHeroi === 'novo') return;
        ev.stopImmediatePropagation();
        const hid = el.dataset.imgHeroi;
        IMAGEM.ler(el.files && el.files[0], url => { enviarImagemHeroi(hid, url); });
      }, true);
    }
    /* o CSS das janelas que o anfitrião desenha (no espelho, quem abriria a janela não roda) */
    if (typeof UI !== 'undefined' && Array.isArray(UI.posRender)) UI.posRender.push(() => { if (S.papel === 'espelho' && S.mesa && S.mesa.modal) estilosEspelho(); if (typeof REDE_MESA_UI !== 'undefined') REDE_MESA_UI.posRender(); if (S.papel === 'anfitriao') agendarSync(); });
  }
  let estilosFeitos = false;
  function estilosEspelho() {
    if (estilosFeitos) return; estilosFeitos = true;
    const f = [() => BOLSOUI.css(), () => ITENS_IMG.css(), () => AMBIENTE._estilo(), () => BIBLIOTECA.css(), () => DIALOGO._estilo(), () => GRAVURA._estilo(), () => GUIA.estilo(), () => IMPROVISO._estilo(), () => JUIZO._estilo(), () => NEC_UI.css(), () => PALCO._estilo(), () => PROLOGO.css()];
    for (const x of f) { try { x(); } catch (e) { /* módulo ausente */ } }
  }
  function moldura(t, k, travado, corpo, atrib, classe, pendente) {
    return `<div class="fundo-modal ${classe || ''}" data-a="${travado ? '' : 'fechar_modal_fundo'}"><div class="modal ${esc(k || '')}" role="dialog" aria-modal="true" aria-label="${esc(t || '')}" ${atrib}>
      <header><h2>${esc(t || '')}</h2>${travado ? '' : '<button class="icone" data-a="fechar_modal" aria-label="Fechar">×</button>'}</header>
      <div class="modal-corpo">${pendente ? `<p class="rede-aviso-mesa">A mesa espera uma decisão: <b>${esc(pendente)}</b>. Feche esta janela para ver.</p>` : ''}${corpo}</div></div></div>`;
  }
  /* o espelho preserva o que se digitava nas janelas quando a tela é redesenhada */
  function guardarCampos() {
    if (!temDOM()) return null;
    const app = document.getElementById('app'); if (!app) return null;
    const a = document.activeElement;
    const l = [...app.querySelectorAll('[data-rede-hm] input, [data-rede-hm] textarea, [data-rede-hm] select')].map((el, i) => ({ i, v: el.value, c: el.checked, foco: el === a, s: el.selectionStart, e: el.selectionEnd, sujo: el.dataset.sujo === '1' }));
    const hm = app.querySelector('[data-rede-hm]');
    return { id: hm ? hm.dataset.redeHm : null, l };
  }
  function devolverCampos(g) {
    if (!g || !g.id || !temDOM()) return;
    const hm = document.querySelector(`[data-rede-hm="${g.id}"]`); if (!hm) return;
    const els = [...hm.querySelectorAll('input, textarea, select')];
    for (const x of g.l) { const el = els[x.i]; if (!el || el.type === 'file') continue; if (x.sujo) { if (el.type === 'checkbox' || el.type === 'radio') el.checked = x.c; else el.value = x.v; el.dataset.sujo = '1'; } if (x.foco) { try { el.focus({ preventScroll: true }); if (typeof x.s === 'number' && el.setSelectionRange) el.setSelectionRange(x.s, x.e); } catch (e) { /* nada */ } } }
  }
  if (typeof document !== 'undefined' && document.addEventListener) document.addEventListener('input', ev => { const el = ev.target; if (el && el.closest && el.closest('[data-rede-hm]')) el.dataset.sujo = '1'; }, true);

  /* ---------- HTML do anfitrião: lista do que pode (o espelho limpa antes de mostrar) ---------- */
  const TAGS = new Set(['div', 'span', 'p', 'b', 'i', 'em', 'strong', 'small', 'br', 'hr', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'ul', 'ol', 'li', 'dl', 'dt', 'dd', 'button', 'label', 'input', 'select', 'option', 'optgroup', 'textarea', 'fieldset', 'legend',
    'details', 'summary', 'table', 'thead', 'tbody', 'tfoot', 'tr', 'td', 'th', 'caption', 'img', 'canvas', 'section', 'article', 'header', 'footer', 'nav', 'aside', 'figure', 'figcaption', 'q', 'blockquote', 'code', 'time', 'mark', 'sup', 'sub', 'abbr', 'cite',
    'svg', 'path', 'circle', 'g', 'rect', 'line', 'polyline', 'polygon', 'ellipse', 'iframe', 'a']);
  const FORA_COM_TUDO = new Set(['script', 'style', 'object', 'embed', 'link', 'meta', 'base', 'template', 'noscript', 'frame', 'frameset', 'math', 'audio', 'video', 'source', 'use', 'foreignobject', 'image', 'animate', 'set']);
  const ATRS = /^(class|id|title|role|tabindex|type|name|value|placeholder|min|max|step|maxlength|minlength|rows|cols|checked|selected|disabled|readonly|for|colspan|rowspan|width|height|alt|style|open|aria-[a-z-]+|data-[a-z0-9-]+|viewbox|d|cx|cy|r|rx|ry|x|y|x1|y1|x2|y2|points|fill|stroke|stroke-width|stroke-linecap|stroke-linejoin|stroke-dasharray|fill-rule|clip-rule|transform|opacity|src|href|allow|referrerpolicy|loading|draggable|xmlns|preserveaspectratio|autocomplete|spellcheck|lang|dir|accept)$/i;
  const SRC_IMG = /^(data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+|assets\/[A-Za-z0-9_\-./%]+|https:\/\/i\.ytimg\.com\/[A-Za-z0-9_\-./]+)$/;
  const SRC_IFRAME = /^https:\/\/www\.(youtube-nocookie|youtube)\.com\/embed\/[A-Za-z0-9_-]{6,20}(\?[A-Za-z0-9_\-=&%.]*)?$/;
  function atributoOk(tag, n, v) {
    n = n.toLowerCase();
    if (!ATRS.test(n) || /^on/.test(n)) return false;
    if (n === 'src') return tag === 'img' ? SRC_IMG.test(v) : tag === 'iframe' ? SRC_IFRAME.test(v) : false;
    if (n === 'href') return tag === 'a' && /^https:\/\/[^\s"'<>]+$/.test(v);
    if (n === 'style') return !/url\s*\(\s*['"]?(?!data:image\/|assets\/)|expression|javascript:|@import|behavior/i.test(v);
    if (n === 'allow') return tag === 'iframe';
    if (n === 'type' && tag === 'input') return /^(text|number|checkbox|radio|hidden|range|search|file)$/i.test(v);
    return true;
  }
  function limparNo(no) {
    for (const f of [...no.childNodes]) {
      if (f.nodeType === 3) continue;
      if (f.nodeType !== 1) { f.remove(); continue; }
      const tag = String(f.localName || '').toLowerCase();
      if (FORA_COM_TUDO.has(tag)) { f.remove(); continue; }
      if (!TAGS.has(tag)) { limparNo(f); while (f.firstChild) no.insertBefore(f.firstChild, f); f.remove(); continue; }
      for (const at of [...f.attributes]) if (!atributoOk(tag, at.name, at.value)) f.removeAttribute(at.name);
      if (tag === 'iframe' && !f.getAttribute('src')) { f.remove(); continue; }
      if (tag === 'a') { f.setAttribute('rel', 'noopener noreferrer'); f.setAttribute('target', '_blank'); }
      limparNo(f);
    }
  }
  const cacheLimpo = new Map();
  function sanitizar(html) {
    html = String(html || '');
    if (cacheLimpo.has(html)) return cacheLimpo.get(html);
    let out = '';
    const t = temDOM() ? document.createElement('template') : null;
    if (t) t.innerHTML = html;
    if (t && t.content && typeof t.content.cloneNode === 'function') {
      limparNo(t.content);
      const d = document.createElement('div'); d.appendChild(t.content.cloneNode(true)); out = d.innerHTML;
    } else out = esc(html);
    if (cacheLimpo.size > 30) cacheLimpo.delete(cacheLimpo.keys().next().value);
    cacheLimpo.set(html, out);
    return out;
  }

  /* ---------- Sair, assumir a mesa ---------- */
  async function sair(silencioso) {
    const era = S.papel;
    if (S.canal) { try { S.canal.fechar(); } catch (e) { /* nada */ } }
    S.canal = null; S.transporte = null;
    relogio().parar(S.tStats); relogio().parar(S.tTick); S.tStats = 0; S.tTick = 0;
    if (S.tReconectar) { relogio().cancelar(S.tReconectar); S.tReconectar = 0; }
    S.papel = null; S.exec = null;
    if (era === 'anfitriao') { UI.modais = UI.modais.filter(m => !m._pilha || m._pilha === 'mesa' || m._pilha === 'anfitriao'); for (const m of UI.modais) delete m._pilha; }
    if (era === 'espelho') {
      S.mesa = null; S.base = null; S.conectado = false;
      if (!silencioso) { G = null; UI.modais = []; UI.tela = 'titulo'; }
    }
    if (!silencioso) { try { localStorage.removeItem(era === 'anfitriao' ? CH_ANF : CH_ESP); } catch (e) { /* nada */ } render(); if (UI.tela === 'titulo') { try { UI.arteTitulo(); } catch (e) { /* nada */ } } }
  }
  /* o anfitrião caiu de vez: este espelho vira anfitrião com a cópia que tem, num código novo */
  async function assumir(opc) {
    if (S.papel !== 'espelho') throw new Error('Só quem está na mesa como jogador pode assumir.');
    let gJson = S.baseJson, mesa = mesaParaCopia();
    if (!gJson && typeof ARMAZEM !== 'undefined') { const c = ARMAZEM.copias()[0]; if (c) { const r = JSON.parse(await ARMAZEM.ler(c.chave)); gJson = r.g; mesa = r.mesa || mesa; } }
    if (!gJson) throw new Error('Este navegador não tem cópia da mesa.');
    const s = JSON.parse(gJson);
    if (Salvar.validar(s)) throw new Error('A cópia não passou na conferência do save.');
    const herdar = { eu: S.eu, assentos: (mesa && mesa.assentos) || [], donos: (mesa && mesa.donos) || {} };
    const nome = S.nomeEu, o = Object.assign({ tipo: S.tipo, sinal: S.sinal, turn: S.turn, central: S.central }, opc || {});
    await sair(true);
    if (!Salvar.abrir(s)) throw new Error('A cópia não abriu.');
    if (G.combate) CB.st = G.combate;
    UI.modais = []; UI.tela = G.final ? 'final' : 'jogo';
    Salvar.gravar();
    const codigo = await abrirMesa({ tipo: o.tipo, sinal: o.sinal, turn: o.turn, central: o.central, nome, herdar, codigo: o.codigo });
    if (typeof MESA !== 'undefined') MESA.sistema(`${nome} assumiu a mesa com a própria cópia. Código novo: ${codigo}.`);
    agendarSync(); render();
    return codigo;
  }

  /* ---------- API ---------- */
  return {
    VERSAO, S,
    papel: () => S.papel,
    ativo: () => !!S.papel,
    interceptar, interceptarTroca,
    abrirMesa, entrar, sair, assumir,
    aprovar, recusarEntrada, expulsar, confirmarVoto, pedirCopia,
    trocarModo(m) { if (S.papel === 'anfitriao' && ['votacao', 'primeiro', 'anfitriao'].includes(m)) { S.modo = m; S.votos.clear(); guardarSala(); agendarSync(); render(); } },
    darHeroi(hid, aid) { if (S.papel !== 'anfitriao') return; if (!aid || aid === 'anf') delete S.donos[hid]; else if (S.assentos.has(aid)) { S.donos[hid] = aid; const h = (G && H.porId(hid)) || (UI.novosHerois || []).find(x => x.id === hid); if (h) h.jogador = S.assentos.get(aid).nome; } guardarSala(); agendarSync(); render(); },
    assumirHeroi: hid => enviar('rede_assumir', hid), soltarHeroi: hid => enviar('rede_soltar', hid), tirarNovo: hid => enviar('rede_tirar', hid),
    criarNoEspelho, aleatorioNoEspelho, mandarHeroi, enviarImagemHeroi,
    meuHeroi, meusHerois, donoDe, heroiDaVez, eDono,
    sincronizar, agendarSync, executarComo, classificar, botoes, dif, aplicarOps, sanitizar, conferirImagem, serializarG, limparAcaoCombate,
    enviar, texto, render,
    /* toast só neste navegador (os avisos do próprio painel da mesa não vão para os outros) */
    toastLocal: (t, k) => { if (S.papel === 'anfitriao') { const antes = S.exec; S.exec = { a: anf(), pilha: 'anfitriao', local: true }; try { UI.toast(t, k); } finally { S.exec = antes; } } else UI.toast(t, k); },
    LOCAIS, PROIBIDAS, PREPARO
  };
})();
