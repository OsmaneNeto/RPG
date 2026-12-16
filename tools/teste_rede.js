#!/usr/bin/env node
/* Teste da mesa online sem navegador (ADRs 0012 a 0017).
   Três instâncias do jogo carregadas pela tools/sonda.js (um anfitrião e dois espelhos), ligadas pela central em
   memória do REDE (REDE.criarCentral), com um relógio falso compartilhado (o tempo anda quando o teste manda) e
   atraso e perda simulados. Confere: convergência do espelho (cena, voto, combate, compra), que a ação de jogo do
   espelho nunca roda no espelho, recusa de ação proibida ou sem permissão, votação por maioria, a cifra AES-GCM,
   a reconexão no mesmo assento, ping e RTT, aviso de perda, desfazer só do autor e "Assumir a mesa".
   Uso: node tools/teste_rede.js */
'use strict';
const { carregarJogo } = require('./sonda');

let falhas = 0, oks = 0;
const ok = (c, msg) => { if (c) oks++; else { falhas++; console.log('FALHA:', msg); } };
const secao = t => console.log('\n— ' + t);

/* ---------- relógio falso: os timers da rede só andam quando o teste avança o tempo ---------- */
function criarRelogio() {
  let t = 1700000000000, seq = 0; const fila = [];
  const r = {
    agora: () => t,
    depois(f, ms) { const id = ++seq; fila.push({ id, quando: t + Math.max(0, +ms || 0), f }); return id; },
    cancelar(id) { const i = fila.findIndex(x => x.id === id); if (i >= 0) fila.splice(i, 1); },
    cada(f, ms) { const id = ++seq; const x = { id, quando: t + ms, f: null }; x.f = () => { x.quando = t + ms; fila.push(x); f(); }; fila.push(x); return id; },
    parar(id) { r.cancelar(id); },
    async avancar(ms) {
      const fim = t + ms;
      for (let guarda = 0; guarda < 200000; guarda++) {
        await esvaziar();
        fila.sort((a, b) => a.quando - b.quando || a.id - b.id);
        const p = fila[0];
        if (!p || p.quando > fim) break;
        fila.shift(); t = Math.max(t, p.quando);
        try { p.f(); } catch (e) { console.log('erro num timer:', e && e.stack ? e.stack.split('\n').slice(0, 3).join(' | ') : e); }
      }
      t = fim; await esvaziar();
    }
  };
  return r;
}
async function esvaziar() { for (let i = 0; i < 6; i++) await new Promise(res => setImmediate(res)); await new Promise(res => setTimeout(res, 1)); for (let i = 0; i < 4; i++) await new Promise(res => setImmediate(res)); }

const relogio = criarRelogio();
const extras = () => ({ crypto: globalThis.crypto, TextEncoder, TextDecoder, CompressionStream, DecompressionStream, queueMicrotask, structuredClone });
function instancia(nome) {
  const J = carregarJogo({ mudo: true, extra: extras() });
  J.nome = nome;
  for (const [obj, campos] of [['REDE.relogio', ['agora', 'depois', 'cancelar', 'cada', 'parar']], ['DESFAZER.relogio', ['agora', 'depois', 'cancelar']], ['AUTOSAVE.relogio', ['agora', 'depois', 'cancelar', 'cada']]]) {
    const o = J.ev(obj); for (const c of campos) o[c] = relogio[c];
  }
  J.toasts = [];
  J.ctx.__toast = (t, k) => J.toasts.push(String(t));
  J.ev('UI.toast = function (t, k) { __toast(t, k); }');
  J.M = J.ev('REDE_MESA');
  J.S = J.M.S;
  return J;
}
const el = (v) => ({ dataset: { v }, closest: () => null, value: '', checked: false, type: '' });
const ev = () => ({ target: null, preventDefault() {}, stopPropagation() {} });
/* o espelho clica: o despachante do ui.js chama REDE_MESA.interceptar antes de qualquer data-a */
function clicar(J, a, v) {
  const e = el(v); const x = ev(); x.target = e;
  const tomou = J.M.interceptar(a, v == null ? '' : String(v), e, x);
  if (!tomou) { const fn = J.ev('ACOES')[a] || J.ev('ACOES2')[a]; if (fn) fn(v == null ? '' : String(v), e, x); }
  return tomou;
}
/* espelho manda uma intenção crua (como um espelho adulterado mandaria) */
const cru = (J, msg) => J.S.canal.enviar('anfitriao', msg);
const estadoAnf = A => A.M.serializarG();
/* quando duas fotos do estado não batem, diz quais chaves de G mudaram (para a mensagem de falha) */
const difChaves = (x, y) => { const a = JSON.parse(x), b = JSON.parse(y); return [...new Set([...Object.keys(a), ...Object.keys(b)])].filter(k => JSON.stringify(a[k]) !== JSON.stringify(b[k])).map(k => k + ': ' + String(JSON.stringify(a[k])).slice(-90) + ' -> ' + String(JSON.stringify(b[k])).slice(-90)).join(' | '); };
const mesmo = (x, y) => x === y ? '' : ' [' + difChaves(x, y) + ']';
const igualAoAnfitriao = (A, J) => J.S.baseJson === estadoAnf(A) && JSON.stringify(J.S.base) === estadoAnf(A);
const contar = (J, caminho) => { J.ev(`(function(){ const o = ${caminho.split('.').slice(0, -1).join('.')}; const k = '${caminho.split('.').pop()}'; const f = o[k]; globalThis.__conta = globalThis.__conta || {}; globalThis.__conta['${caminho}'] = 0; o[k] = function(){ globalThis.__conta['${caminho}']++; return f.apply(this, arguments); }; })()`); return () => J.ev(`globalThis.__conta['${caminho}']`); };

(async () => {
  /* ---------- 0. a cifra e o código da sala ---------- */
  secao('cifra AES-GCM e código da sala');
  const A = instancia('anfitrião');
  const R = A.ev('REDE');
  ok(R.PALAVRAS.length === 256 && new Set(R.PALAVRAS).size === 256 && R.PALAVRAS.every(w => /^[a-z]+$/.test(w)), 'lista de 256 palavras únicas e sem acento');
  ok(R.bitsDoCodigo() >= 60, `código com ${R.bitsDoCodigo().toFixed(1)} bits (pelo menos 60)`);
  const cod = R.gerarCodigo();
  ok(R.normalizarCodigo(cod.toUpperCase().replace(/-/g, '  ')) === cod, 'o código volta à forma canônica (maiúsculas e espaços)');
  ok(R.normalizarCodigo('corvo-sino-1') === null, 'código mal formado é recusado');
  const sala = await R.derivarSala(cod);
  ok(/^vaelmor-[0-9a-f]{32}$/.test(sala.topico) && !sala.topico.includes(cod.split('-')[0]), 'o tópico do ntfy é um hash, não o código');
  const cifrado = await R.cifrar(sala.chave, { k: 'oferta', sdp: 'v=0 '.repeat(400), t: 1 }, sala.topico);
  const volta = await R.decifrar(sala.chave, cifrado, sala.topico);
  ok(volta && volta.k === 'oferta' && volta.sdp.length === 1600, 'cifra AES-GCM vai e volta');
  ok(cifrado.length < 3500, `mensagem de sinalização pequena (${cifrado.length} caracteres, cabe no ntfy)`);
  const outra = await R.derivarSala(R.gerarCodigo());
  ok((await R.decifrar(outra.chave, cifrado, sala.topico)) === null, 'outra sala não abre a mensagem');
  ok((await R.decifrar(sala.chave, cifrado, 'outro-topico')) === null, 'AAD (o tópico) diferente não abre');
  const adulterado = cifrado.slice(0, -6) + (cifrado.slice(-6, -5) === 'A' ? 'B' : 'A') + cifrado.slice(-5);
  ok((await R.decifrar(sala.chave, adulterado, sala.topico)) === null, 'mensagem adulterada não abre');

  /* ---------- 1. abrir a mesa, entrar, aprovar ---------- */
  secao('abrir, entrar e aprovar');
  const central = R.criarCentral({ relogio });
  A.ev("novoJogo([CRI.aleatorio(), CRI.aleatorio(), CRI.aleatorio()], { nome: 'Mesa de teste' }); G.cena = null; UI.tela = 'jogo'; UI.aba = 'local';");
  const herois = A.ev('G.herois.map(h => h.id)');
  await A.M.abrirMesa({ tipo: 'memoria', central, nome: 'Anfi' });
  ok(A.M.papel() === 'anfitriao', 'o anfitrião abriu a mesa');
  const B = instancia('Bia');
  B.ev("UI.tela = 'titulo'");
  await B.M.entrar({ tipo: 'memoria', central, nome: 'Bia', codigo: 'x' });
  await relogio.avancar(300);
  ok(A.S.pendentes.size === 1, 'o pedido de entrada espera o anfitrião (ter o código não basta)');
  ok(!B.S.conectado && !B.S.base, 'antes de aprovar, o espelho não recebe nada');
  A.M.aprovar([...A.S.pendentes.keys()][0]);
  await relogio.avancar(600);
  ok(B.S.conectado && !!B.S.eu, 'aprovado: o espelho tem assento');
  ok(igualAoAnfitriao(A, B), 'o espelho recebeu o estado inteiro e ele confere com o anfitrião');
  ok(B.ev('UI.tela') === 'jogo' && B.ev('G && G.id') === A.ev('G.id'), 'o espelho desenha o jogo do anfitrião');
  const escolheuNoEspelho = contar(B, 'CENA.escolher'), executouNoEspelho = contar(B, 'CB.executar'), comprouNoEspelho = contar(B, 'LOJA.comprar');

  /* ---------- 2. assentos ---------- */
  secao('assentos');
  B.M.assumirHeroi(herois[1]);
  await relogio.avancar(400);
  ok(A.M.donoDe(herois[1]) === B.S.eu, 'Bia senta no lugar do segundo herói');
  ok(B.S.mesa && B.S.mesa.donos[herois[1]] === B.S.eu, 'o espelho sabe que o herói é dele');
  ok(A.ev(`H.porId('${herois[1]}').jogador`) === 'Bia', 'o nome do jogador vai para o herói');
  const C = instancia('Caio');
  await C.M.entrar({ tipo: 'memoria', central, nome: 'Caio', codigo: 'x' });
  await relogio.avancar(300);
  A.M.aprovar([...A.S.pendentes.keys()][0]);
  await relogio.avancar(600);
  C.M.assumirHeroi(herois[1]);
  await relogio.avancar(300);
  ok(A.M.donoDe(herois[1]) === B.S.eu && C.toasts.some(t => /já tem jogador/.test(t)), 'herói com jogador não troca de dono');
  C.M.assumirHeroi(herois[2]);
  await relogio.avancar(400);
  ok(A.M.donoDe(herois[2]) === C.S.eu, 'Caio senta no terceiro herói');

  /* ---------- 3. cena e votação ---------- */
  secao('cena e votação por maioria');
  A.ev("CENA.dinamica('_rede_teste', { t: 'Encruzilhada', nos: { ini: { txt: 'Duas trilhas.', op: [{ t: 'Pela esquerda', ir: 'esq' }, { t: 'Pela direita', ir: 'dir' }, { t: 'Escondida', se: { flag: 'nunca_existe' }, ir: 'dir' }] }, esq: { txt: 'Esquerda.', op: [{ t: 'Seguir', ir: 'fim' }] }, dir: { txt: 'Direita.' }, fim: { txt: 'Fim.' } } }, {})");
  A.M.agendarSync();
  await relogio.avancar(400);
  ok(B.ev('G.cena && G.cena.no') === 'ini' && C.ev('G.cena && G.cena.no') === 'ini', 'os espelhos veem a cena');
  clicar(B, 'opcao', '1');
  await relogio.avancar(300);
  ok(A.ev('G.cena.no') === 'ini' && A.S.votos.size === 1, 'um voto em três não decide');
  ok(B.S.mesa.votos.length === 1 && B.S.mesa.votos[0].nomes.includes('Bia'), 'todos veem quem votou em quê');
  clicar(B, 'opcao', '0');
  await relogio.avancar(300);
  ok(A.S.votos.size === 1 && [...A.S.votos.values()][0].v === '0', 'clicar em outra opção troca o voto');
  clicar(C, 'opcao', '0');
  await relogio.avancar(500);
  ok(A.ev('G.cena && G.cena.no') === 'esq', 'dois de três: a maioria decide e a opção roda no anfitrião');
  ok(B.ev('G.cena && G.cena.no') === 'esq' && C.ev('G.cena && G.cena.no') === 'esq', 'os espelhos convergem para a cena nova');
  ok(escolheuNoEspelho() === 0, 'a escolha de cena nunca rodou no espelho');
  cru(B, { k: 'acao', a: 'opcao', v: '2', ctx: {} });
  await relogio.avancar(300);
  ok(A.ev('G.cena.no') === 'esq' && B.toasts.some(t => /não está mais na tela/.test(t)), 'opção escondida (que não está na tela) é recusada');
  A.M.trocarModo('primeiro');
  clicar(C, 'opcao', '0');
  await relogio.avancar(500);
  ok(A.ev('G.cena && G.cena.no') === 'fim', 'no modo "quem clicar primeiro", um clique basta');
  A.M.trocarModo('votacao');
  A.ev('G.cena = null'); A.M.agendarSync(); await relogio.avancar(300);

  /* ---------- 4. ações proibidas e sem permissão ---------- */
  secao('ações proibidas e sem permissão');
  /* a primeira conferência desenha a tela do assento no anfitrião, e o desenho cria campos vazios de G (G.improviso);
     a foto de comparação vem depois disso */
  cru(B, { k: 'acao', a: 'opcao', v: '0', ctx: {} }); await relogio.avancar(150);
  const g0 = estadoAnf(A);
  for (const a of ['apagar_ok', 'importar_ok', 'sair_titulo', 'comecar', 'carregar', 'mestre_visao', 'mestre_trocar_senha']) { B.toasts.length = 0; cru(B, { k: 'acao', a, v: 'x', ctx: {} }); await relogio.avancar(120); ok(B.toasts.some(t => /não aceita/.test(t)), `"${a}" vinda do espelho é recusada`); }
  for (const a of ['__proto__', 'constructor', 'toString', 'Eval', 'a'.repeat(60)]) { B.toasts.length = 0; cru(B, { k: 'acao', a, v: '', ctx: {} }); await relogio.avancar(120); ok(B.toasts.some(t => /inválida|não existe/.test(t)), `nome de ação "${a.slice(0, 12)}" é recusado`); }
  cru(B, { k: 'acao', a: 'opcao', v: '0', ctx: { vista: { aba: '<img src=x onerror=alert(1)>' } } });
  await relogio.avancar(150);
  ok(estadoAnf(A) === g0, 'nada mudou no anfitrião com as ações recusadas' + mesmo(g0, estadoAnf(A)));
  cru(B, { k: 'estado', G: { herois: [] } });
  await relogio.avancar(150);
  ok(estadoAnf(A) === g0, 'o anfitrião ignora "estado" vindo de espelho (só aceita intenções)' + mesmo(g0, estadoAnf(A)));

  /* ---------- 5. loja: a bolsa é do dono ---------- */
  secao('compra na loja');
  const loja = A.ev('LOCAIS[G.local].loja');
  const racoes = () => A.ev(`qtdItem(H.porId('${herois[1]}'), 'racao')`);
  const r0 = racoes(), ouro0 = A.ev(`BOLSO.valor(H.porId('${herois[1]}'))`);
  clicar(B, 'loja', loja);
  await relogio.avancar(400);
  ok(B.S.mesa.modal && B.S.mesa.modal.pilha === 'pessoal' && /data-a="comprar"/.test(B.S.mesa.modal.html), 'a loja abriu na janela pessoal da Bia');
  ok(!C.S.mesa.modal, 'a loja da Bia não aparece para o Caio');
  const idLoja = B.S.mesa.modal.id;
  cru(B, { k: 'acao', a: 'comprar', v: 'racao:1', ctx: { modal: idLoja } });
  await relogio.avancar(400);
  ok(racoes() === r0 + 1 && A.ev(`BOLSO.valor(H.porId('${herois[1]}'))`) < ouro0, 'a compra sai da bolsa do herói da Bia');
  ok(B.ev(`qtdItem(H.porId('${herois[1]}'), 'racao')`) === r0 + 1, 'o espelho converge depois da compra');
  ok(comprouNoEspelho() === 0, 'a compra nunca rodou no espelho');
  C.toasts.length = 0;
  cru(C, { k: 'acao', a: 'comprar', v: 'racao:1', ctx: { modal: idLoja } });
  await relogio.avancar(300);
  ok(racoes() === r0 + 1 && C.toasts.some(t => /já fechou/.test(t)), 'o Caio não compra pela janela da Bia');
  B.toasts.length = 0;
  cru(B, { k: 'acao', a: 'comprar', v: 'espada_longa_mais3:1', ctx: { modal: idLoja } });
  await relogio.avancar(300);
  ok(B.toasts.some(t => /não está mais na tela/.test(t)), 'item que não está na loja é recusado');
  cru(B, { k: 'acao', a: 'fechar_modal', v: '', ctx: { modal: idLoja } });
  await relogio.avancar(300);
  ok(!B.S.mesa.modal, 'fechar a loja');

  /* ---------- 6. desfazer: só o autor ---------- */
  secao('desfazer na mesa online');
  const r1 = racoes();
  clicar(B, 'loja', loja); await relogio.avancar(300);
  cru(B, { k: 'acao', a: 'comprar', v: 'racao:1', ctx: { modal: B.S.mesa.modal.id } });
  await relogio.avancar(300);
  ok(racoes() === r1 + 1 && B.S.mesa.desfazer && B.S.mesa.desfazer.pode, 'a compra oferece "desfazer" à Bia');
  ok(!C.S.mesa.desfazer, 'o Caio não vê o desfazer da Bia');
  C.toasts.length = 0;
  cru(C, { k: 'acao', a: 'rede_desfazer', v: B.S.mesa.desfazer.id, ctx: {} });
  await relogio.avancar(300);
  ok(racoes() === r1 + 1 && C.toasts.some(t => /Só quem fez/.test(t)), 'só o autor desfaz');
  cru(B, { k: 'acao', a: 'rede_desfazer', v: B.S.mesa.desfazer.id, ctx: {} });
  await relogio.avancar(400);
  ok(racoes() === r1 && B.ev(`qtdItem(H.porId('${herois[1]}'), 'racao')`) === r1, 'a Bia desfaz a compra e todos voltam ao estado de antes');
  A.ev('UI.modais = []'); A.M.agendarSync(); await relogio.avancar(300);

  /* ---------- 7. combate: só o dono age no turno do herói ---------- */
  secao('combate');
  A.ev("BATALHA.iniciar({ inim: [['inquieto', 1]], titulo: 'Teste de rede' })");
  await relogio.avancar(400);
  ok(B.ev('!!G.combate') && C.ev('!!G.combate'), 'os espelhos veem o combate');
  let agiuB = false, agiuC = false, recusou = false;
  for (let n = 0; n < 40 && A.ev('!!(G.combate && !G.combate.fim)'); n++) {
    const vez = A.ev('G.combate.aguardando');
    const dono = A.M.donoDe(vez);
    if (dono === B.S.eu || dono === C.S.eu) {
      const J = dono === B.S.eu ? B : C, outro = dono === B.S.eu ? C : B;
      if (!recusou) {
        outro.toasts.length = 0;
        const antes = estadoAnf(A);
        cru(outro, { k: 'acao', a: 'cb_exec', acao: { id: 'fim' }, ctx: {} });
        await relogio.avancar(300);
        recusou = estadoAnf(A) === antes && outro.toasts.some(t => /vez de/.test(t));
      }
      clicar(J, 'cb_acao', 'atacar');
      if (J.ev('UI.cbSel')) clicar(J, 'cb_alvo', J.ev('CB.inimAtivos()[0].uid'));
      await relogio.avancar(500);
      if (A.ev('!!(G.combate && !G.combate.fim)') && A.ev('G.combate.aguardando') === vez) { clicar(J, 'cb_acao', 'fim'); await relogio.avancar(500); }
      if (J === B) agiuB = true; else agiuC = true;
    } else {
      clicar(A, 'cb_acao', 'atacar');
      if (A.ev('UI.cbSel')) clicar(A, 'cb_alvo', A.ev('CB.inimAtivos()[0].uid'));
      await relogio.avancar(400);
      if (A.ev('!!(G.combate && !G.combate.fim)') && A.ev('G.combate.aguardando') === vez) { clicar(A, 'cb_acao', 'fim'); await relogio.avancar(400); }
    }
  }
  ok(agiuB || agiuC, 'um jogador agiu no turno do próprio herói');
  ok(recusou, 'no turno de um herói, a ação do outro jogador é recusada');
  ok(executouNoEspelho() === 0, 'a ação de combate nunca rodou no espelho');
  await relogio.avancar(400);
  ok(igualAoAnfitriao(A, B) && igualAoAnfitriao(A, C), 'os espelhos convergem depois da luta');
  if (A.ev('!!G.combate')) { A.ev('BATALHA.sair()'); A.M.agendarSync(); await relogio.avancar(400); }
  ok(!B.ev('G.combate'), 'o fim da luta chega aos espelhos');

  /* ---------- 8. ping, RTT, perda ---------- */
  secao('medir a conexão');
  central.configurar({ latencia: 40 });
  await relogio.avancar(30000);   // a média móvel do RTT precisa de uns 10 pings para esquecer o atraso zero de antes
  const aB = A.S.assentos.get(B.S.eu);
  ok(aB.medidas && Math.abs(aB.medidas.rtt - 80) <= 12, `RTT do anfitrião até a Bia ≈ 80 ms com 40 ms de atraso (${aB.medidas && aB.medidas.rtt} ms)`);
  ok(B.S.medidas && Math.abs(B.S.medidas.rtt - 80) <= 12, `o espelho mede a própria ligação (${B.S.medidas && B.S.medidas.rtt} ms)`);
  ok(aB.medidas.perda === 0, 'sem perda simulada, nada perdido');
  const n0 = A.ev('(G.mesa || []).length');
  central.configurar({ latencia: 40, perda: 0.3 });
  await relogio.avancar(45000);
  ok(['instavel', 'ruim'].includes(A.S.assentos.get(B.S.eu).sinal), `com 30% de perda em cada sentido, o sinal da Bia fica instável (${A.S.assentos.get(B.S.eu).sinal}, ${Math.round(A.S.assentos.get(B.S.eu).medidas.perda * 100)}% dos pings)`);
  ok(A.ev(`(G.mesa || []).slice(${n0}).some(m => /conexão instável/.test(m.txt))`), 'o chat da mesa avisa que alguém está com a conexão instável');
  central.configurar({ latencia: 0, perda: 0 });
  await relogio.avancar(15000);
  ok(A.S.assentos.get(B.S.eu).conectado && C.S.conectado, 'todos seguem ligados');

  /* ---------- 9. chat da mesa em rede ---------- */
  secao('chat da mesa');
  B.ev("MESA._modo = 'ic'");
  B.ctx.__txt = 'Vamos pela ponte.';
  B.ev("MESA._el = sel => (sel === '#mesa_txt' ? { value: __txt } : null); MESA.contador = () => {}; MESA.autoAltura = () => {};");
  clicar(B, 'mesa_enviar', '');
  await relogio.avancar(400);
  const ult = A.ev('G.mesa[G.mesa.length - 1]');
  ok(ult && ult.txt === 'Vamos pela ponte.' && ult.jog === 'Bia' && ult.quem === herois[1], 'a fala chega ao anfitrião com o nome do jogador e o herói dele');
  ok(B.ev('G.mesa[G.mesa.length - 1].txt') === 'Vamos pela ponte.', 'e volta para todos');

  /* ---------- 10. reconexão no mesmo assento ---------- */
  secao('reconexão');
  const assentoB = B.S.eu, tokenB = B.S.token;
  const idB = [...central.pontos.keys()].find(k => k !== 'anfitriao' && A.S.porPar.get(k) === assentoB);
  central.desligar(idB);
  await relogio.avancar(300);
  ok(!A.S.assentos.get(assentoB).conectado && !B.S.conectado, 'a Bia caiu; o assento fica guardado');
  A.ev("G.dia += 1; registrar('o tempo passa sem a Bia')"); A.M.agendarSync();
  await relogio.avancar(8000);
  ok(B.S.conectado && B.S.eu === assentoB && B.S.token === tokenB, 'a Bia volta sozinha, no mesmo assento');
  ok(A.M.donoDe(herois[1]) === assentoB, 'com o mesmo herói');
  ok(igualAoAnfitriao(A, B), 'e recebe o que perdeu');

  /* ---------- 11. assumir a mesa com a cópia do espelho ---------- */
  secao('assumir a mesa');
  await relogio.avancar(500);
  const ultimoEstado = estadoAnf(A);
  const assentoC = C.S.eu;
  await A.M.sair(true);   // o anfitrião some (fecha a aba)
  await relogio.avancar(300);
  ok(B.S.anfitriaoCaiu && C.S.anfitriaoCaiu, 'os espelhos percebem que o anfitrião caiu');
  const novo = await B.M.assumir({ tipo: 'memoria', central });
  ok(B.M.papel() === 'anfitriao' && typeof novo === 'string', 'a Bia assumiu a mesa com a própria cópia');
  ok(B.ev('JSON.stringify(G.herois.map(h => h.id))') === JSON.stringify(herois), 'com os mesmos heróis');
  await relogio.avancar(9000);
  ok(C.S.conectado && C.S.eu === assentoC, 'o Caio volta no mesmo assento (pelo id do jogador, conferido pelo hash do token)');
  ok(B.M.donoDe(herois[2]) === assentoC && B.M.donoDe(herois[1]) === 'anf', 'os donos dos heróis continuam os mesmos');
  ok(igualAoAnfitriao(B, C), 'o Caio converge para o estado da nova anfitriã');
  const semMensagem = JSON.parse(ultimoEstado); const comMensagem = JSON.parse(B.M.serializarG());
  ok(comMensagem.id === semMensagem.id && comMensagem.dia === semMensagem.dia, 'o estado é o último que o anfitrião antigo mandou');

  /* ---------- 12. o que é só do anfitrião não vai para o espelho ---------- */
  secao('estado privado do anfitrião');
  B.ev("G.mestre = { hash: 'segredo-do-mestre' }"); B.M.agendarSync();
  await relogio.avancar(400);
  ok(!C.S.baseJson.includes('segredo-do-mestre') && !C.ev('G.mestre'), 'G.mestre não vai no snapshot');
  ok(B.ev('G.mestre && G.mestre.hash') === 'segredo-do-mestre', 'e continua no anfitrião');

  /* ---------- 13. imagem e textos ---------- */
  secao('imagem e textos vindos de espelho');
  const M = B.M;
  ok(M.conferirImagem('data:image/png;base64,' + Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 1, 2, 3]).toString('base64')) === null, 'PNG de verdade passa');
  ok(M.conferirImagem('data:image/png;base64,' + Buffer.from('<svg onload=alert(1)>').toString('base64')) !== null, 'PNG que não é PNG (bytes mágicos) é recusado');
  ok(M.conferirImagem('data:image/svg+xml;base64,PHN2Zz4=') !== null, 'SVG é recusado');
  ok(M.conferirImagem('data:image/jpeg;base64,' + Buffer.alloc(1.6 * 1024 * 1024, 0xff).toString('base64')) !== null, 'imagem acima de 1,5 MB é recusada');
  ok(M.texto('a\u0000b\u202Ec\nd', 30) === 'abc d', 'texto de espelho perde caractere de controle e de direção');
  ok(M.texto('x'.repeat(500), 30).length === 30, 'texto de espelho tem tamanho máximo');
  /* imagem nova de herói já em jogo, mandada pelo espelho (contrato com o recorte de fundo: REDE_MESA.enviarImagemHeroi) */
  const png = 'data:image/png;base64,' + Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), Buffer.alloc(30000, 7)]).toString('base64');
  ok(C.M.enviarImagemHeroi(herois[2], png) === true, 'o espelho manda a imagem nova do próprio herói');
  await relogio.avancar(600);
  ok(B.ev(`H.porId('${herois[2]}').imagem`) === png, 'a imagem chega em pedaços e vai para o herói no anfitrião');
  C.toasts.length = 0;
  ok(C.M.enviarImagemHeroi(herois[0], png) === true, 'a imagem de herói alheio sai do espelho');
  await relogio.avancar(600);
  ok(B.ev(`H.porId('${herois[0]}').imagem`) !== png && C.toasts.some(t => /não é seu/.test(t)), 'mas o anfitrião recusa imagem para herói que não é do jogador');
  ok(C.M.enviarImagemHeroi(herois[2], 'data:image/svg+xml;base64,PHN2Zz4=') === false, 'imagem inválida nem sai do espelho');

  console.log(`\n${falhas ? 'FALHOU' : 'OK'} — ${oks} conferências, ${falhas} falha(s).`);
  process.exit(falhas ? 1 : 0);
})().catch(e => { console.log('EXCEÇÃO:', e && e.stack || e); process.exit(1); });
