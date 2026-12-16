/* Crônicas de Vaelmor — a partida: liga a interface, abre o banco de saves (IndexedDB, js/guarda.js) e desenha a
   primeira tela. Mora em arquivo, e não dentro do index.html, porque a Content-Security-Policy da página só deixa
   rodar script vindo de arquivo do próprio site (script-src 'self'). Não entra em tools/ordem.js: é o último
   script do index.html, e os testes no Node não o carregam. */
'use strict';
(function () {
  function start(data) {
    if (data && data.G && Salvar.abrir(data.G)) { UI.tela = data.tela || 'jogo'; if (G.combate) CB.st = G.combate; }
    UI.render();
    if (UI.tela === 'titulo') UI.arteTitulo();
  }
  function boot() {
    if (typeof C !== 'undefined' && C.erros.length) console.warn('Conteúdo com problemas:', C.erros);
    iniciarInterface();
    const hot = window.claude && window.claude.hot;
    if (hot && hot.snapshot) hot.snapshot(() => ({ G, tela: UI.tela }));
    const seguir = () => { if (hot && hot.ready) hot.ready(start); else start(hot && hot.data ? hot.data : {}); };
    if (typeof ARMAZEM === 'undefined') { seguir(); return; }
    /* o banco de saves abre antes da tela de título (para listar as crônicas); se demorar demais, a tela vem antes */
    let foi = false;
    const uma = () => { if (!foi) { foi = true; seguir(); } };
    setTimeout(uma, 2500);
    ARMAZEM.iniciar().then(uma, e => { console.error(e); uma(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
