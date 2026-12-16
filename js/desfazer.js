/* Crônicas de Vaelmor — DESFAZER: o clique sem querer (ADR 0017).
   Sem diálogo de confirmação: a ação roda na hora, como sempre, e logo depois aparece um botão pequeno
   "↶ desfazer" no canto de baixo, à esquerda, que some sozinho em 6 s ou na próxima ação.
   Antes de despachar uma ação de jogo, uma foto do G (JSON) e da interface que importa (tela, aba, janelas
   abertas, seleção do combate) vai para uma fila curta (as 3 últimas). Desfazer volta à foto.
   Contra trapaça: se durante a ação o jogo sorteou alguma coisa (Math.random fora do desenho e dos ids, os dados,
   a rolagem do chat) ou revelou o que estava escondido (lugar, rumor, missão, evento), o desfazer não vale: o
   botão aparece apagado ("já rolou") e some logo. Na mesa online, o anfitrião guarda as fotos; só quem fez a ação
   desfaz, dentro da janela e se ninguém agiu depois (REDE_MESA manda o pedido como intenção). */
'use strict';

const DESFAZER = (function () {
  const D = {
    JANELA: 6000, MAX: 3, FOLGA: 3000,
    fila: [], sorteios: 0, medindo: 0, renderizando: 0, dentroUid: 0, seq: 0,
    relogio: { agora: () => Date.now(), depois: (f, ms) => setTimeout(f, ms), cancelar: id => clearTimeout(id) },
    oferta: null, tOferta: 0, instalado: false
  };
  /* ações que não se desfazem: as locais, as da própria rede, o chat, saves e as grandes viradas */
  const NUNCA = /^(cri_|mesa_|rede_|sv_|mestre|bib_|prol_|desfazer)/;
  const FORA = new Set(['aba', 'aba_diario', 'mapa_limpar', 'mapa_reino', 'mapa_ver_lugar', 'zoom', 'ajuda', 'biblioteca', 'biblioteca_item', 'monstro_ficha', 'mundo_vaelmor', 'menu', 'dados_modo', 'som_alternar', 'som_volume',
    'missao_mapa', 'missao_diario', 'amb_atlas', 'exportar', 'copiar_save', 'baixar_save', 'importar', 'importar_ok', 'salvar', 'carregar', 'apagar_save', 'apagar_ok', 'nova', 'voltar_titulo', 'comecar', 'sair_titulo', 'novo_ciclo',
    'criar_heroi', 'heroi_rapido', 'ver_novo', 'tirar_novo', 'novo_heroi_jogo', 'fechar_modal', 'fechar_modal_fundo', 'ficha', 'mochila', 'gerir_grupo', 'missao_ver', 'loja', 'estalagem', 'templo', 'quadro',
    'cb_acao', 'cb_alvo', 'cb_cancelar', 'cb_magia', 'cb_item', 'cb_opc', 'cb_meta', 'subir', 'preparar', 'editar_lore', 'bol_aba', 'bol_loja_heroi', 'via_sel', 'nv_pv', 'nv_asi', 'nv_magia', 'nv_lista', 'nv_estilo', 'nv_pacto', 'prep_t',
    'bol_form', 'bol_form_alvo', 'bol_furto_vit', 'livre_abrir', 'imp_abrir', 'dlg_abrir', 'dlg_fechar', 'livre_cancelar']);
  const vale = a => typeof a === 'string' && !NUNCA.test(a) && !FORA.has(a);
  /* o que conta como "revelou": lugar descoberto, rumor ouvido, missão nova, evento visto */
  function revelados() {
    try { const g = G; return [Object.keys(g.descobertos || {}).length, Object.keys(g.rumoresOuvidos || {}).length, Object.keys(g.missoes || {}).length, Object.keys(g.eventosVistos || {}).length].join('|'); } catch (e) { return ''; }
  }
  function instalar() {
    if (D.instalado) return;
    D.instalado = true;
    /* um embrulho só por reino (o Math é compartilhado entre instâncias nos testes): cada DESFAZER conta o seu */
    if (!Math.random._desfazer) {
      const r0 = Math.random, lista = [];
      const f = function () { for (const d of lista) if (d.medindo > 0 && d.renderizando === 0 && d.dentroUid === 0) d.sorteios++; return r0.call(Math); };
      f._desfazer = lista; Math.random = f;
    }
    Math.random._desfazer.push(D);
    if (typeof U !== 'undefined' && U.uid) { const u0 = U.uid; U.uid = function () { D.dentroUid++; try { return u0.apply(this, arguments); } finally { D.dentroUid--; } }; }
    if (typeof UI !== 'undefined' && UI.render) { const r0 = UI.render; UI.render = function () { D.renderizando++; try { return r0.apply(this, arguments); } finally { D.renderizando--; } }; }
    if (typeof DADOS3D !== 'undefined' && DADOS3D.lancar) { const l0 = DADOS3D.lancar; DADOS3D.lancar = function () { if (D.medindo > 0) D.sorteios++; return l0.apply(this, arguments); }; }
    if (typeof MESA !== 'undefined' && MESA.lancarDados) { const m0 = MESA.lancarDados; MESA.lancarDados = function () { if (D.medindo > 0) D.sorteios++; return m0.apply(this, arguments); }; }
    if (typeof document !== 'undefined' && document.addEventListener) {
      document.addEventListener('keydown', ev => {
        /* Esc também cancela a escolha de alvo do combate (a etapa do meio de "Atacar → escolher o alvo") */
        if (ev.key === 'Escape' && typeof UI !== 'undefined' && !UI.modais.length && UI.cbSel && typeof ACOES2 !== 'undefined' && ACOES2.cb_cancelar) { ev.preventDefault(); ACOES2.cb_cancelar(); }
      });
    }
  }
  const fotoUI = () => ({ tela: UI.tela, aba: UI.aba, modais: UI.modais.slice(), cbSel: UI.cbSel ? JSON.parse(JSON.stringify(UI.cbSel)) : null, selMapa: UI.selMapa, selPonto: UI.selPonto, lojaHeroi: UI.lojaHeroi, bolsoSel: UI.bolsoSel });
  /* antes de despachar: a foto e os contadores */
  function antes(a, autor) {
    if (!vale(a) || typeof G === 'undefined' || !G) return null;
    instalar();
    D.medindo++;
    return { a, autor: autor || 'eu', g: JSON.stringify(G), gid: G.id, ui: fotoUI(), s0: D.sorteios, r0: revelados(), t: D.relogio.agora() };
  }
  /* depois: mudou alguma coisa? sorteou? revelou? Entra na fila (as 3 últimas); qualquer ação nova encerra as anteriores */
  function depois(tok) {
    if (!tok) return null;
    D.medindo = Math.max(0, D.medindo - 1);
    if (typeof G === 'undefined' || !G || G.id !== tok.gid) { D.fila = []; return null; }
    const mudou = JSON.stringify(G) !== tok.g;
    if (!mudou) return null;
    const rolou = D.sorteios !== tok.s0, revelou = revelados() !== tok.r0;
    const e = { id: 'd' + (++D.seq), a: tok.a, autor: tok.autor, quando: tok.t, g: tok.g, ui: tok.ui, pode: !rolou && !revelou, motivo: rolou ? 'já rolou' : revelou ? 'já viu' : '' };
    D.fila.push(e);
    if (D.fila.length > D.MAX) D.fila.shift();
    return e;
  }
  /* roda uma ação com a foto em volta (jogo solo e o anfitrião, para as próprias ações) */
  function rodar(a, fn, autor) {
    const tok = antes(a, autor);
    let r;
    try { r = fn(); } finally { const e = depois(tok); if (e && (autor || 'eu') === 'eu') ofertar(e); else if (tok && !e) { /* nada mudou */ } }
    return r;
  }
  const topo = () => D.fila[D.fila.length - 1] || null;
  /* pode desfazer? (só a última ação, do mesmo autor, dentro da janela, sem sorteio) */
  function podeDesfazer(id, autor, folga) {
    const e = topo();
    if (!e || e.id !== id) return 'Outra ação veio depois.';
    if (e.autor !== (autor || 'eu')) return 'Só quem fez a ação pode desfazê-la.';
    if (!e.pode) return e.motivo === 'já viu' ? 'Já apareceu o que estava escondido: não dá para desfazer.' : 'Os dados já rolaram: não dá para desfazer.';
    if (D.relogio.agora() - e.quando > D.JANELA + (folga || 0)) return 'Passou o tempo de desfazer.';
    return null;
  }
  function desfazer(id, autor, folga) {
    const erro = podeDesfazer(id, autor, folga);
    if (erro) return erro;
    const e = D.fila.pop();
    let s; try { s = JSON.parse(e.g); } catch (x) { return 'A foto não abriu.'; }
    if (!Salvar.abrir(s)) return 'A foto não abriu.';
    if (G.combate && typeof CB !== 'undefined') CB.st = G.combate;
    const u = e.ui;
    UI.tela = u.tela; UI.aba = u.aba; UI.modais = u.modais; UI.cbSel = u.cbSel; UI.selMapa = u.selMapa; UI.selPonto = u.selPonto; UI.lojaHeroi = u.lojaHeroi; UI.bolsoSel = u.bolsoSel;
    /* a loja aberta aponta para o estoque do G velho: pega o do G restaurado */
    try { if (typeof LOJA !== 'undefined' && LOJA.est && LOJA.id && LOJAS[LOJA.id] && typeof LOJAS[LOJA.id].estoque === 'function') { const est = LOJAS[LOJA.id].estoque(); if (est) LOJA.est = Object.assign({ id: LOJA.id }, est); } } catch (x) { /* nada */ }
    D.fila = [];
    esconder();
    try { Salvar.gravar(); } catch (x) { /* nada */ }
    return null;
  }

  /* ---------- o botão ---------- */
  function css() {
    if (typeof document === 'undefined' || !document.head || document.getElementById('desfazer_css')) return;
    const s = document.createElement('style'); s.id = 'desfazer_css';
    s.textContent = `.desfazer-bt{position:fixed;left:max(14px,env(safe-area-inset-left,0px));bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:26;display:inline-flex;flex-direction:column;align-items:stretch;gap:3px;
  background:rgba(27,23,21,.94);border:1px solid var(--linha,#3b322b);color:var(--osso2,#b5a892);font-family:var(--f-sc,sans-serif);font-size:.8rem;letter-spacing:.04em;padding:.32em .8em .28em;border-radius:999px;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.55);animation:desfazer-entra .18s ease-out}
.desfazer-bt:hover{color:var(--osso,#e8ddc9);border-color:var(--latao,#c9a25f)}
.desfazer-bt i{display:block;height:2px;background:var(--latao,#c9a25f);border-radius:2px;transform-origin:left;animation:desfazer-tempo linear forwards}
.desfazer-bt.apagado{opacity:.55;cursor:default;pointer-events:none}
.desfazer-bt.apagado i{display:none}
@keyframes desfazer-tempo{to{transform:scaleX(0)}}
@keyframes desfazer-entra{from{opacity:0;transform:translateY(6px)}}
@media (prefers-reduced-motion:reduce){.desfazer-bt{animation:none}}`;
    document.head.appendChild(s);
  }
  /* mostra o botão (id da foto, se vale, e quanto tempo resta) */
  function mostrar(id, pode, ms, motivo) {
    D.oferta = { id, pode, ate: D.relogio.agora() + (ms || D.JANELA) };
    if (D.tOferta) D.relogio.cancelar(D.tOferta);
    D.tOferta = D.relogio.depois(esconder, pode ? (ms || D.JANELA) : 2200);
    if (typeof document === 'undefined' || !document.body || !document.createElement) return;
    css();
    let el = document.getElementById('desfazer_bt');
    if (!el) { el = document.createElement('button'); el.id = 'desfazer_bt'; el.type = 'button'; document.body.appendChild(el); }
    el.className = 'desfazer-bt' + (pode ? '' : ' apagado');
    el.dataset.a = pode ? 'desfazer' : '';
    el.dataset.v = id;
    el.title = pode ? 'Desfazer a última ação (some em alguns segundos)' : 'A ação sorteou ou revelou algo: não dá para desfazer';
    el.innerHTML = `<span>↶ ${pode ? 'desfazer' : (motivo || 'já rolou')}</span><i style="animation-duration:${Math.round((ms || D.JANELA) / 100) / 10}s"></i>`;
  }
  function esconder() {
    D.oferta = null;
    if (D.tOferta) { D.relogio.cancelar(D.tOferta); D.tOferta = 0; }
    if (typeof document !== 'undefined' && document.getElementById) { const el = document.getElementById('desfazer_bt'); if (el && el.remove) el.remove(); }
  }
  /* depois de um golpe no combate o "já rolou" seria ruído: só aparece apagado fora da luta */
  const COMBATE = /^(cb_|impcb|nec_cb|ser_)/;
  const visivel = e => !!e && (e.pode || !COMBATE.test(e.a));
  const ofertar = e => { if (!visivel(e)) { esconder(); return; } mostrar(e.id, e.pode, D.JANELA, e.motivo); };

  if (typeof ACOES2 !== 'undefined') ACOES2.desfazer = function (v) {
    if (typeof REDE_MESA !== 'undefined' && REDE_MESA.papel() === 'espelho') { REDE_MESA.enviar('rede_desfazer', v); esconder(); return; }
    const erro = desfazer(v, typeof REDE_MESA !== 'undefined' && REDE_MESA.papel() === 'anfitriao' ? 'anf' : 'eu');
    if (erro) { UI.toast(erro, 'mau'); esconder(); return; }
    UI.render();
    if (typeof REDE_MESA !== 'undefined' && REDE_MESA.papel() === 'anfitriao') REDE_MESA.agendarSync();
    UI.toast('Desfeito.');
  };

  return Object.assign(D, { vale, antes, depois, rodar, desfazer, podeDesfazer, mostrar, esconder, ofertar, visivel, topo, instalar });
})();
