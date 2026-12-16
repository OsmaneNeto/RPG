#!/usr/bin/env node
/* Teste do save automático e dos pontos de restauração (ADR 0016), sem navegador.
   O jogo carrega pela tools/sonda.js; o IndexedDB é trocado pelo backend em memória do ARMAZEM (mesma interface
   assíncrona), e o relógio do AUTOSAVE é falso (o tempo anda quando o teste manda). Confere: migração dos saves
   antigos do localStorage, marcos com espera curta, o relógio de 2 minutos, rodízio dos 8 pontos e das 4 cópias
   da mesa, carregar um ponto, exportar e importar, save adulterado recusado e falha de gravação que vira aviso.
   Uso: node tools/teste_save.js */
'use strict';
const { carregarJogo } = require('./sonda');

let falhas = 0, oks = 0;
const ok = (c, msg) => { if (c) oks++; else { falhas++; console.log('FALHA:', msg); } };
const secao = t => console.log('\n— ' + t);
const esvaziar = async () => { for (let i = 0; i < 8; i++) await new Promise(r => setImmediate(r)); };

/* relógio falso do AUTOSAVE */
function criarRelogio() {
  let t = 1700000000000, seq = 0; const fila = [];
  const r = {
    agora: () => t,
    depois(f, ms) { const id = ++seq; fila.push({ id, quando: t + Math.max(0, +ms || 0), f }); return id; },
    cancelar(id) { const i = fila.findIndex(x => x.id === id); if (i >= 0) fila.splice(i, 1); },
    cada(f, ms) { const id = ++seq; const x = { id, quando: t + ms, f: null }; x.f = () => { x.quando = t + ms; fila.push(x); f(); }; fila.push(x); return id; },
    async avancar(ms) {
      const fim = t + ms;
      for (let g = 0; g < 100000; g++) {
        await esvaziar();
        fila.sort((a, b) => a.quando - b.quando || a.id - b.id);
        const p = fila[0];
        if (!p || p.quando > fim) break;
        fila.shift(); t = Math.max(t, p.quando); p.f();
      }
      t = fim; await esvaziar();
    }
  };
  return r;
}

(async () => {
  const J = carregarJogo({ mudo: true });
  const ev = J.ev;
  const toasts = [];
  J.ctx.__toast = (t, k) => toasts.push({ t: String(t), k });
  ev('UI.toast = function (t, k) { __toast(t, k); }');
  const ARM = ev('ARMAZEM'), AUTO = ev('AUTOSAVE');

  /* ---------- 1. migração do localStorage para o "IndexedDB" ---------- */
  secao('migração dos saves antigos');
  ev("novoJogo([CRI.aleatorio(), CRI.aleatorio()], { nome: 'Crônica antiga' }); UI.tela = 'jogo';");
  const gid = ev('G.id');
  ok(!ARM.ativo(), 'antes de abrir o banco, o save segue no localStorage (formato de sempre)');
  ev('Salvar.gravar()');
  ok(!!ev(`localStorage.getItem('vaelmor.save.${gid}')`), 'save antigo no localStorage');
  ev("G.dia = 7; G.salvo = Date.now() + 5000; localStorage.setItem('vaelmor.emergencia', JSON.stringify(G))");
  ev("localStorage.setItem('vaelmor.save.quebrado', '{nao e json')");
  let falhar = false;
  const mem = ARM.memoria({ falhar: () => falhar });
  await ARM.iniciar(mem);
  ok(ARM.ativo() && ARM.backend.nome === 'memória', 'o banco abriu (backend em memória no lugar do IndexedDB)');
  ok(mem.dados.has('vaelmor.save.' + gid), 'o save antigo foi copiado para o banco');
  ok(!ev(`localStorage.getItem('vaelmor.save.${gid}')`) && !ev("localStorage.getItem('vaelmor.emergencia')"), 'e só então saiu do localStorage');
  ok(JSON.parse(mem.dados.get('vaelmor.save.' + gid)).dia === 7, 'entre o save e a cópia de emergência, fica a mais nova');
  ok(!!ev("localStorage.getItem('vaelmor.save.quebrado')"), 'save corrompido não é apagado nem migrado (fica onde estava)');
  const lista = ev('Salvar.lista()');
  ok(lista.length === 1 && lista[0].nome === 'Crônica antiga' && lista[0].dia === 7, 'a lista de crônicas vem do banco');
  ev('G = null');
  const abriu = await ev(`Salvar.carregar('vaelmor.save.${gid}')`);
  ok(abriu === true && ev('G.id') === gid && ev('G.dia') === 7, 'carregar do banco devolve a crônica (Promise)');
  ev("UI.tela = 'jogo'");

  /* ---------- 2. marcos e relógio ---------- */
  secao('save automático: marcos e relógio');
  const rel = criarRelogio();
  for (const c of ['agora', 'depois', 'cancelar', 'cada']) AUTO.relogio[c] = rel[c];
  AUTO.relogio.cada(AUTO.relogioTick, AUTO.INTERVALO);   // o ligar() já registrou o seu com o relógio de verdade
  ok(['BATALHA.sair', 'CENA.fim', 'VIAGEM.chegar', 'NIVEL.confirmar', 'LOJA.comprar', 'LOJA.comprarEstoque', 'descansoLongo', 'descansoCurto'].every(n => ev(`!!(${n} && ${n}._autosave)`)), 'os marcos estão embrulhados (luta, cena, viagem, nível, compra, descanso)');
  let g0 = AUTO.gravacoes;
  AUTO.marco('fim de cena'); await rel.avancar(500);
  AUTO.marco('compra'); await rel.avancar(500);
  AUTO.marco('compra');
  ok(AUTO.gravacoes === g0, 'durante a espera curta, nada grava ainda');
  await rel.avancar(1600);
  ok(AUTO.gravacoes === g0 + 1, 'três marcos seguidos viram uma gravação só');
  ok(JSON.parse(mem.dados.get('vaelmor.save.' + gid)).salvo === ev('G.salvo'), 'a gravação chegou ao banco');
  g0 = AUTO.gravacoes; const p0 = AUTO.pontos;
  ev("BATALHA.iniciar({ inim: [['inquieto', 1]], titulo: 'Teste do save' })");
  ev('BATALHA.sair()');
  await rel.avancar(1600);
  ok(AUTO.gravacoes === g0 + 1 && AUTO.pontos === p0 + 1, 'o fim da luta grava e cria ponto de restauração');
  await esvaziar();
  ok(ARM.pontos(gid).length === 1 && ARM.pontos(gid)[0].motivo === 'fim de luta', 'o ponto diz o motivo');
  g0 = AUTO.gravacoes;
  ev('descansoLongo(true)'); await rel.avancar(1600);
  ok(AUTO.gravacoes === g0 + 1 && AUTO.pontos === p0 + 1, 'descanso logo depois grava, mas não repete ponto (no máximo 1 por minuto)');
  g0 = AUTO.gravacoes;
  await rel.avancar(AUTO.INTERVALO);
  const g1 = AUTO.gravacoes;
  ev("G.dia += 1; registrar('o tempo passou')");
  await rel.avancar(AUTO.INTERVALO);
  ok(g1 === g0 && AUTO.gravacoes === g0 + 1, 'o relógio de 2 minutos só grava se algo mudou');
  await esvaziar();
  ok(ARM.pontos(gid).length === 2 && ARM.pontos(gid)[0].motivo === 'a cada 2 minutos', 'e o tique do relógio vira ponto');

  /* espelho da mesa online não grava */
  ev("globalThis.__papel = REDE_MESA.papel; REDE_MESA.papel = () => 'espelho'");
  g0 = AUTO.gravacoes;
  AUTO.marco('compra'); ev("G.dia += 1"); await rel.avancar(AUTO.INTERVALO + 2000);
  ok(AUTO.gravacoes === g0, 'no espelho da mesa online, o save automático não grava (é do anfitrião)');
  ev('REDE_MESA.papel = globalThis.__papel');

  /* ---------- 3. rodízio dos pontos e das cópias ---------- */
  secao('rodízio');
  for (let i = 1; i <= 11; i++) { ev(`G.dia = ${100 + i}`); await ARM.ponto(ev('G'), 'teste ' + i); }
  const pts = ARM.pontos(gid);
  ok(pts.length === 8, `ficam os 8 pontos mais novos (${pts.length})`);
  ok([...mem.dados.keys()].filter(k => k.startsWith('vaelmor.ponto.' + gid)).length === 8, 'os mais velhos saem também do banco');
  ok(pts[0].motivo === 'teste 11' && pts[7].motivo === 'teste 4', 'em ordem, do mais novo ao mais velho');
  ok(pts.every(p => p.dia >= 104 && p.local !== undefined && p.quando > 0), 'cada ponto guarda data e hora, dia de jogo e lugar');
  const recebido = ev('JSON.stringify(G)');
  for (let i = 0; i < 6; i++) await ARM.copiaMesa(recebido, { anfitriao: 'Ana', assentos: [], donos: {} });
  const cps = ARM.copias(gid);
  ok(cps.length === 4, `o espelho guarda as 4 últimas cópias da mesa (${cps.length})`);
  ok(JSON.parse(mem.dados.get(cps[0].chave)).g === recebido, 'a cópia é o JSON exatamente como veio do anfitrião');

  /* ---------- 4. carregar um ponto ---------- */
  secao('carregar um ponto de restauração');
  const alvo = pts.find(p => p.motivo === 'teste 6');
  ev('G.dia = 999');
  ev('UI.modais = []');
  await ev(`GUARDA_UI.carregar('${alvo.chave}')`);
  ok(ev('G.dia') === 106 && toasts.some(t => /Ponto de restauração carregado/.test(t.t)), 'o ponto volta a crônica para aquele momento');
  ok(ARM.pontos(gid).length === 8, 'carregar um ponto não apaga os outros');
  await ev(`GUARDA_UI.carregar('${cps[1].chave}')`);
  ok(ev('G.id') === gid, 'a cópia da mesa também abre (passa pelo Salvar.abrir)');

  /* ---------- 5. exportar e importar ---------- */
  secao('exportar e importar');
  ev("G.herois[0].nome = 'Ána Ção'");
  const antes = ev('JSON.stringify(G)');
  const txt = ev('Salvar.exportar()');
  ok(/^VAELMOR1:[A-Za-z0-9+/=]+$/.test(txt), 'o arquivo exportado é texto simples');
  ev('G = null');
  ok(ev(`Salvar.importar(${JSON.stringify(txt)})`) === true && ev('JSON.stringify(G)') === antes, 'importar devolve a mesma crônica (acentos inclusos)');
  const ruim = JSON.parse(antes);
  ruim.herois[0].imagem = 'javascript:alert(1)'; ruim.herois[1].imagem = 'data:image/svg+xml;base64,PHN2ZyBvbmxvYWQ9YWxlcnQoMSk+';
  ok(ev(`Salvar.importar(${JSON.stringify(JSON.stringify(ruim))})`) === true && !ev('G.herois[0].imagem') && !ev('G.herois[1].imagem'), 'imagem fora do formato seguro sai do save importado');
  for (const [s, n] of [[{ v: 1, herois: [] }, 'sem heróis'], [{ v: 1, herois: [{ id: 5, nome: 'x' }] }, 'herói sem id'], [{ v: 1, herois: [{ id: 'a', nome: 'x' }], dia: 'amanhã' }, 'dia que não é número'], [[1, 2], 'lista no lugar do save']]) {
    ok(ev(`Salvar.importar(${JSON.stringify(JSON.stringify(s))})`) === false, `save adulterado é recusado (${n})`);
  }
  ok(ev('G.id') === gid, 'o save recusado não troca a crônica aberta');

  /* ---------- 6. falha de gravação vira aviso ---------- */
  secao('falha de gravação');
  toasts.length = 0; falhar = true;
  ev('Salvar.gravar()');
  await esvaziar();
  ok(!!ARM.falha && toasts.some(t => t.k === 'mau' && /não conseguiu salvar/.test(t.t)), 'falha ao gravar mostra aviso claro (nunca silêncio)');
  ok(/Exporte/.test(ARM.falha), 'o aviso diz o que fazer (exportar o save)');
  falhar = false;
  ev('Salvar.gravar()');
  await esvaziar();
  ok(!ARM.falha, 'a próxima gravação boa limpa o aviso');

  /* ---------- 7. cópia de emergência ao fechar a aba ---------- */
  secao('cópia de emergência');
  ev("G.dia = 4242; ARMAZEM.emergencia(G)");
  ok(!!ev("localStorage.getItem('vaelmor.emergencia')"), 'ao esconder ou fechar a aba, sai uma cópia síncrona');
  ev('G.salvo = Date.now() + 99999; ARMAZEM.emergencia(G)');
  await ARM.iniciar(mem);
  ok(JSON.parse(mem.dados.get('vaelmor.save.' + gid)).dia === 4242 && !ev("localStorage.getItem('vaelmor.emergencia')"), 'na abertura seguinte, a cópia de emergência mais nova entra no banco');

  /* ---------- 8. apagar a crônica leva os pontos ---------- */
  secao('apagar');
  await ARM.apagarJogo('vaelmor.save.' + gid);
  ok(!ARM.listaSaves().length && !ARM.pontos(gid).length && !ARM.copias(gid).length, 'apagar a crônica apaga o principal, os pontos e as cópias');

  console.log(`\n${falhas ? 'FALHOU' : 'OK'} — ${oks} conferências, ${falhas} falha(s).`);
  process.exit(falhas ? 1 : 0);
})().catch(e => { console.log('EXCEÇÃO:', e && e.stack || e); process.exit(1); });
