#!/usr/bin/env node
/* Teste da trilha sonora (js/trilha.js, trilha_2.js, trilha_3.js, trilha_4.js).
   1. Carga: o módulo sobe sem AudioContext (Node) e sem erro; tocar() sem áudio não quebra.
   2. Diretor: qual contexto sai para cada estado simulado — título, prólogo, cada região (vila, ruína,
      marco, de dia e de noite), luta comum, perdendo, luta dura, Aspecto, Pilar, Serafim, vitória e
      derrota, conversa (taverneiro, guarda, viúva), estalagem, templo, viagem (trecho, parada, chegada
      com etapa escolhida), masmorra, descanso, Limiar, cenas de luto e de corte, epílogo.
   3. Compositor: cada receita roda num AudioContext falso que acusa NaN, tempo negativo, rampa
      exponencial até zero e start duplo; conta os nós vivos ao longo de 5 minutos simulados e confere
      que, depois de parar, tudo se desliga (nós vivos voltam a zero).
   4. Acervo, momentos e ceder, com Audio e AudioContext falsos e relógio manual: gravação primeiro em todo
      contexto principal (sem cara-ou-coroa), o reino manda em explorar e cidade, nunca a mesma faixa duas
      vezes seguidas, ponto de entrada variado dentro do trecho (fixo nas vinhetas e no epílogo; a vitória
      entra no clímax), formato que não toca vai à música gerada, gravação que falha dá lugar a outra,
      TRILHA.momento (acima da luta, abaixo do Serafim; abertura do shofar na trombeta) e TRILHA.ceder
      (fade-out de 1,5 s e mudo; diretor decidindo; Serafim e momento tocam; volta com fade-in; volume e
      mudo salvos intactos).
   Uso: node tools/teste_trilha.js [--rapido] [-v] */
'use strict';
const { carregarJogo } = require('./sonda');

const args = process.argv.slice(2);
const RAPIDO = args.includes('--rapido'), VERBOSO = args.includes('-v');
let falhas = 0, oks = 0;
const ok = (c, msg) => { if (!c) { falhas++; console.log('FALHA: ' + msg); } else { oks++; if (VERBOSO) console.log('ok   ' + msg); } };

const J = carregarJogo({ mudo: true });
const ev = J.ev;

/* ---------- 1. carga ---------- */
const avisosTrilha = J.avisos.filter(a => /trilha/.test(a));
ok(!avisosTrilha.length, 'trilha carrega sem erro no Node: ' + avisosTrilha.join(' | '));
ok(ev('typeof TRILHA.SOM === "object" && typeof TRILHA.criarMotor === "function" && typeof TRILHA.diretor === "object" && typeof TRILHA.acervo === "object"'), 'as quatro partes estão ligadas');
ok(ev('TRILHA.tocar("explorar") === null && TRILHA.ctx === null'), 'tocar() sem AudioContext devolve null e não cria contexto');
ok(ev('(() => { TRILHA.destravar(); TRILHA.diretor.avaliar(true); TRILHA.intensidade(0.5); return TRILHA.ctx === null; })()'), 'destravar/avaliar sem áudio não quebram');
ok(ev('typeof ACOES2.som_alternar === "function" && typeof ACOES2.som_volume === "function"'), 'ações de som e volume existem');
ok(ev('(() => { const v = TRILHA.volume; TRILHA.definirVolume(37); const k = localStorage.getItem("vaelmor_volume"); TRILHA.definirVolume(v); return k === "37"; })()'), 'o volume fica salvo no localStorage');
ok(ev('(() => { const m = TRILHA.mudo; TRILHA.alternarMudo(); const k = localStorage.getItem("vaelmor_mudo"); TRILHA.alternarMudo(); return k === (m ? "0" : "1") && TRILHA.mudo === m; })()'), 'o mudo continua salvo em vaelmor_mudo');

/* ---------- 2. diretor ---------- */
const dec = () => JSON.parse(ev('JSON.stringify((d => ({ ctx: d.ctx, motor: d.motor, pal: d.pal, reg: d.reg, var: d.var, chave: d.chave }))(TRILHA.diretor.decidir()))'));
const espera = (rot, exp) => {
  const d = dec();
  const bate = Object.entries(exp).every(([k, v]) => (k === 'var' ? Object.entries(v).every(([a, b]) => !!d.var[a] === !!b) : d[k] === v));
  ok(bate, `${rot}: esperava ${JSON.stringify(exp)}, saiu ${JSON.stringify({ ctx: d.ctx, pal: d.pal, var: d.var })}`);
  return d;
};
ev(`UI.tela = 'titulo'; G = null;`);
espera('tela de título', { ctx: 'menu', pal: 'bruma' });
ev(`UI.tela = 'criacao';`); espera('criação de herói', { ctx: 'menu' });
ev(`UI.tela = 'prologo'; PROLOGO.pag = 1;`); espera('prólogo, página de Durnhal', { ctx: 'menu', pal: 'ferro', var: { fixa: 1 } });
ev(`(() => { const hs = [CRI.aleatorio(), CRI.aleatorio(), CRI.aleatorio(), CRI.aleatorio()]; novoJogo(hs, { nome: 'Teste da trilha' }); H.grupo().forEach(h => autoNivel(h, 5)); UI.tela = 'jogo'; UI.modais = []; G.cena = null; G.viagem = null; G.masmorra = null; G.combate = null; G.sino = 0; })()`);
const DIA = ev('(() => { for (let d = 10; d < 400; d++) if (FUNDOS.hora(d + 0.25) === "dia") return d + 0.25; return 10.25; })()');
const NOITE = ev('(() => { for (let d = 10; d < 400; d++) if (FUNDOS.hora(d + 0.6) === "noite") return d + 0.6; return 10.6; })()');
const PAL = { brumafunda: 'bruma', vale_putrido: 'ferro', terra_magra: 'ferro', durnhal: 'ferro', sahrim: 'memoria', cinzal: 'memoria', aelvarin: 'vida', planicie_rubra: 'vida', ermo_branco: 'jade', mares_cinzentas: 'veu', limiar: 'limiar' };
const AMEACADAS = ['vale_putrido', 'cinzal', 'limiar'];
const lugares = JSON.parse(ev('JSON.stringify(Object.entries(LOCAIS).filter(([id, L]) => !L.ermo && !id.startsWith("_")).map(([id, L]) => ({ id, reg: L.reg, tipo: L.tipo, capital: !!L.capital, tav: (L.serv || []).includes("taverna") })))'));
const ir = (id, dia) => ev(`G.local = ${JSON.stringify(id)}; G.grupo.forEach(i => { H.porId(i).local = G.local; }); G.dia = ${dia}; UI.modais = []; G.cena = null; G.viagem = null; G.masmorra = null; G.combate = null; TRILHA.diretor.descansoAte = 0; TRILHA.diretor.lutoAte = 0;`);
for (const reg of Object.keys(PAL)) {
  const daReg = lugares.filter(l => l.reg === reg);
  const vila = daReg.find(l => l.tipo === 'vila' && l.tav) || daReg.find(l => l.tipo === 'vila');
  const marco = daReg.find(l => l.tipo === 'marco' || l.tipo === 'fortaleza');
  const ruina = daReg.find(l => l.tipo === 'ruina' || l.tipo === 'masmorra');
  if (vila) { ir(vila.id, DIA); espera(`vila de ${reg} (${vila.id}) de dia`, { ctx: 'cidade', pal: PAL[reg], var: { festa: AMEACADAS.includes(reg) || reg === 'planicie_rubra' ? 0 : 1 } }); ir(vila.id, NOITE); espera(`vila de ${reg} de noite`, { ctx: 'cidade', pal: PAL[reg], var: { festa: 0, noite: 1 } }); }
  if (marco) { ir(marco.id, DIA); espera(`${marco.tipo} de ${reg} (${marco.id})`, { ctx: 'explorar', pal: PAL[reg], var: { noite: 0 } }); ir(marco.id, NOITE); espera(`${marco.tipo} de ${reg} à noite`, { ctx: 'explorar', pal: PAL[reg], var: { noite: 1 } }); }
  if (ruina) { ir(ruina.id, DIA); espera(`${ruina.tipo} de ${reg} (${ruina.id})`, { ctx: 'masmorra', pal: PAL[reg], var: { ruina: 1 } }); }
}
/* todo lugar dá um contexto válido, de dia e de noite */
const VALIDOS = new Set(['explorar', 'cidade', 'masmorra']);
let ruins = 0;
for (const l of lugares) for (const d of [DIA, NOITE]) { ir(l.id, d); const x = dec(); if (!VALIDOS.has(x.ctx) || x.pal !== PAL[l.reg]) { ruins++; if (ruins < 5) console.log('  lugar estranho:', l.id, l.reg, x.ctx, x.pal); } }
ok(!ruins, `todos os ${lugares.length} lugares dão explorar/cidade/masmorra com a paleta do reino (${ruins} fora)`);
ev(`G.sino = 8;`); ir('vau_lapides', DIA); espera('vila com o sino alto fica acuada (sem festa)', { ctx: 'cidade', var: { festa: 0 } }); ev(`G.sino = 0;`);
ir('ferrumgard', DIA); espera('capital ganha a versão grande', { ctx: 'cidade', pal: 'ferro', var: { grande: 1 } });
ir('abadia_ilvane', DIA); espera('templo', { ctx: 'explorar', var: { sagrado: 1 } });

/* combate */
const fraco = ev('Object.keys(BEST).find(id => !BEST[id].chefe && U.ndNum(BEST[id].nd) <= 1 && BEST[id].tipo !== "aspecto" && BEST[id].tipo !== "imperador" && !/^ser/.test(id))');
const forte = ev('Object.keys(BEST).find(id => !BEST[id].chefe && U.ndNum(BEST[id].nd) >= 10 && BEST[id].tipo !== "aspecto" && BEST[id].tipo !== "imperador" && !/^ser/.test(id))');
const luta = (inim) => ev(`UI.modais = []; G.cena = null; BATALHA.iniciar({ inim: ${JSON.stringify(inim)}, titulo: 'Teste' }); H.grupo().forEach(h => { h.pv = H.pvMax(h); });`);
ir('encruzilhada', DIA);
luta([[fraco, 2]]); espera(`luta comum (${fraco}) em Brumafunda`, { ctx: 'combate', motor: 'combate', pal: 'bruma' });
ev(`H.grupo().forEach(h => { h.pv = Math.max(1, Math.floor(H.pvMax(h) * 0.15)); });`); espera('heróis com pouco PV: perdendo', { ctx: 'combate_perdendo', motor: 'combate', var: { perdendo: 1 } });
ev(`H.grupo().forEach(h => { h.pv = Math.floor(H.pvMax(h) * 0.4); });`); espera('histerese: 40% ainda é perdendo', { ctx: 'combate_perdendo' });
ev(`H.grupo().forEach(h => { h.pv = H.pvMax(h); });`); espera('curados: volta à luta comum', { ctx: 'combate' });
const c1 = dec().chave; ev(`H.grupo().forEach(h => { h.pv = 1; });`); ok(dec().chave === c1, 'comum e perdendo têm a mesma chave (o motor só ajusta, não troca)');
if (forte) { luta([[forte, 1]]); espera(`luta dura por ND alto (${forte})`, { ctx: 'combate_duro' }); }
luta([['asp_guerra', 1]]); espera('Aspecto da Morte', { ctx: 'combate_duro', var: { aspecto: 1 } });
luta([['corvin_inimigo', 1]]); espera('chefe comum', { ctx: 'combate_duro', var: { aspecto: 0 } });
for (const [imp, p] of [['imp_ferro', 'ferro'], ['imp_vida', 'vida'], ['imp_memoria', 'memoria'], ['imp_veu', 'veu']]) { luta([[imp, 1]]); espera(`Pilar ${imp}`, { ctx: 'pilares', pal: p }); }
/* o Serafim: o estado da luta montado à mão (a luta de verdade precisa do preparo da história, em js/serafim.js) */
ev(`G.combate = { titulo: 'O Serafim', rodada: 1, fim: null, herois: G.grupo.slice(), npc: [], inim: [{ id: 'serafim', uid: 's0', n: 'O Serafim', pv: 900, pvMax: 900, chefe: true, tipo: 'celestial', nd: 16 }, { id: 'ser_canta', uid: 's1', n: 'A Que Canta', pv: 120, pvMax: 120, chefe: true, tipo: 'celestial', nd: 9 }] };`);
espera('o Serafim tem prioridade', { ctx: 'serafim' });
ok(ev('TRILHA.diretor.decidir().intens') >= 0.15 && ev('TRILHA.diretor.decidir().intens') < 0.3, 'Serafim inteiro: intensidade baixa');
ev(`G.combate.inim.forEach(m => { m.pv = Math.floor(m.pvMax * 0.2); });`); ok(ev('TRILHA.diretor.decidir().intens') > 0.7, 'Serafim ferido: intensidade alta');
ev(`G.combate.rodada = 5;`); ok(ev('TRILHA.diretor.decidir().intens') > 0.85, 'Serafim ferido e luta longa: mais alta ainda');
ev(`G.combate = null; CB.st = null;`);
luta([[fraco, 1]]); ev(`G.combate.fim = 'vitoria';`); espera('vitória (vinheta)', { ctx: 'vitoria' });
ev(`TRILHA.diretor.tocados.add(G.combate);`); espera('depois da vinheta: volta ao lugar', { ctx: 'explorar', pal: 'bruma' });
luta([[fraco, 1]]); ev(`G.combate.fim = 'derrota';`); espera('derrota (vinheta)', { ctx: 'derrota' });
ev(`G.combate.fim = 'fuga';`); espera('fuga: volta ao lugar', { ctx: 'explorar' });
ev(`G.combate = null; CB.st = null;`);
ev(`UI.modais = [{ t: 'O Limiar', k: 'limiar', travado: 1, html: '' }];`); espera('a janela do Limiar', { ctx: 'luto' }); ev(`UI.modais = [];`);
ev(`TRILHA.diretor.mortos = G.mortos.length; G.mortos.push({ id: 'x', nome: 'Fulano', dia: G.dia }); TRILHA.diretor.observar();`); espera('morte recente: luto por um tempo', { ctx: 'luto' }); ev(`G.mortos.pop(); TRILHA.diretor.lutoAte = 0;`);

/* conversas */
const pessoa = (local, papeis) => ev(`(() => { for (const p of DIALOGO.pessoas(${JSON.stringify(local)})) if (${JSON.stringify(papeis)}.includes(p.papel)) return p.id; return null; })()`);
const falar = pid => ev(`UI.modais = []; G.cena = null; DIALOGO.falarCom(${JSON.stringify(pid)}); !!(G.cena && /^_dlg_/.test(G.cena.id))`);
let achou = { taverna: 0, corte: 0, conversa: 0 };
for (const l of lugares.filter(x => x.tav)) {
  for (const d of [DIA, DIA + 3, DIA + 11, DIA + 23]) {
    ir(l.id, d);
    if (!achou.taverna && !AMEACADAS.includes(l.reg) && l.reg !== 'planicie_rubra') { const p = pessoa(l.id, ['taverneiro']); if (p && falar(p)) { espera(`taverneiro em ${l.id}`, { ctx: 'taverna', pal: PAL[l.reg] }); achou.taverna++; } }
    ir(l.id, d);
    if (!achou.corte) { const p = pessoa(l.id, ['guarda', 'coletor', 'carrasco']); if (p && falar(p)) { espera(`guarda/coletor em ${l.id}`, { ctx: 'corte' }); achou.corte++; } }
    ir(l.id, d);
    if (!achou.conversa) { const p = pessoa(l.id, ['viuva', 'coveiro', 'doente']); if (p && falar(p)) { espera(`viúva/coveiro em ${l.id}`, { ctx: 'conversa', var: { triste: 1 } }); achou.conversa++; } }
  }
  if (achou.taverna && achou.corte && achou.conversa) break;
}
ok(achou.taverna && achou.corte && achou.conversa, `achou as três conversas (${JSON.stringify(achou)})`);
ir('vau_lapides', DIA); ev(`UI.modais = []; DIALOGO.conversar();`); espera('a lista de quem está no lugar (vila com taverna)', { ctx: 'taverna' });
ir('vau_lapides', DIA); ev(`SERV.rumores();`); ok(ev('UI.modais.length && UI.modais[UI.modais.length - 1]._trilha === "taverna"'), 'rumores ganham a etiqueta da taverna'); espera('rumores na estalagem', { ctx: 'taverna' });
ir('abadia_ilvane', DIA); ev(`SERV.templo();`); espera('a janela do templo', { ctx: 'explorar', var: { sagrado: 1 } });
ir('encruzilhada', DIA); ev(`G.cena = { id: 'h_vau_enterro', no: 'ini' };`); espera('cena de enterro', { ctx: 'luto' });
const iCena = ev('Object.keys(C.cenas).find(id => /^i_/.test(id) && !/t[uú]mul|enterr|cova/i.test(id + (C.cenas[id].t || "")))');
ev(`G.cena = { id: ${JSON.stringify(iCena)}, no: 'ini' };`); espera(`cena de império (${iCena})`, { ctx: 'corte' });
const lCena = ev('Object.keys(C.cenas).find(id => /^l_/.test(id) && !/t[uú]mul|enterr|cova|cemit|sepult|m[aá]rtir|luto|morte d/i.test(id + (C.cenas[id].t || "")))');
ev(`G.cena = { id: ${JSON.stringify(lCena)}, no: 'ini' };`); espera(`cena de lugar (${lCena})`, { ctx: 'conversa' });
ev(`G.cena = { id: 'ser_epilogo', no: 'ini' };`); espera('o triunfo depois do Serafim', { ctx: 'epilogo' });
ev(`G.cena = { id: 'qualquer', no: 'ini' }; C.cenas.qualquer = { t: 'x', trilha: 'pilares', nos: {} };`); espera('cena que pede a música', { ctx: 'pilares' }); ev(`delete C.cenas.qualquer; G.cena = null;`);

/* viagem */
ir('vau_lapides', DIA);
ev(`G.viagem = { passos: [], i: 0, destino: 'ultimo_fogo', origem: 'vau_lapides', inicio: G.dia, diario: [{ tipo: 'trecho', de: 'vau_lapides', para: 'x', reg: 'ermo_branco', dias: 2 }] };`);
espera('viagem: a região do trecho', { ctx: 'viagem', pal: 'jade' });
ev(`G.cena = { id: '_par_teste', origem: 'parada', no: 'ini' };`); espera('parada no caminho', { ctx: 'viagem', pal: 'jade' });
ev(`G.cena = { id: '_enc_teste', origem: 'viagem', no: 'ini' };`); espera('encontro na estrada: tensão', { ctx: 'corte' });
ev(`G.cena = null; G.viagem.diario.push({ tipo: 'trecho', reg: 'mares_cinzentas', dias: 1, mar: true });`); espera('a etapa troca de região: troca a cor', { ctx: 'viagem', pal: 'veu' });
/* a chegada: G.viagem ainda ligado (é a VIAGEM.chegar que desliga e abre a janela com o diário) */
const chegada = ev(`(() => { const v = G.viagem; v.diario.push({ tipo: 'parada', local: 'ilha_sinos' }); G.local = 'ilha_farol'; UI.modais = []; const n = UI.modais.length; VIAGEM.chegar(); return UI.modais.length > n && !G.viagem; })()`);
if (chegada) {
  ok(ev('UI.modais[UI.modais.length - 1]._trilha === "chegada"'), 'a janela da chegada ganha a etiqueta');
  espera('chegada (última etapa = o lugar)', { ctx: 'viagem', pal: 'veu' });
  ev(`UI.viaSel = 0;`); espera('chegada com a primeira etapa escolhida', { ctx: 'viagem', pal: 'jade' });
  ev(`UI.viaSel = null; UI.modais = [];`);
} else ok(false, 'VIAGEM.chegar abriu a janela da chegada');
/* viagem de verdade: o que sair (parada, evento, luta, chegada) tem de ser um contexto conhecido */
const CTX_OK = new Set(['viagem', 'corte', 'combate', 'combate_perdendo', 'combate_duro', 'conversa', 'luto', 'masmorra', 'explorar', 'cidade', 'taverna', 'pilares', 'serafim']);
let viagensRuins = 0;
for (let i = 0; i < (RAPIDO ? 6 : 20); i++) {
  ir('vau_lapides', DIA);
  const dest = ev(`(() => { const ks = Object.keys(LOCAIS).filter(k => k !== G.local && !LOCAIS[k].ermo && rota(G.local, k)); return ks[${i} * 7 % ks.length]; })()`);
  ev(`try { VIAGEM.partir(${JSON.stringify(dest)}); } catch (e) { TRILHA._erro(e); }`);
  const x = dec(); if (!CTX_OK.has(x.ctx)) { viagensRuins++; console.log('  viagem estranha:', dest, x.ctx); }
}
ok(!viagensRuins, 'viagens reais dão contextos conhecidos');

/* masmorra e descanso */
const comMas = lugares.find(l => ev(`!!LOCAIS[${JSON.stringify(l.id)}].mas`));
if (comMas) { ir(comMas.id, DIA); ev(`MAS.entrar();`); espera(`dentro da masmorra (${comMas.id})`, { ctx: 'masmorra' }); ev(`G.masmorra = null; G.cena = null; UI.modais = [];`); }
ir('encruzilhada', DIA); ev(`TRILHA.diretor.descansar(60, true);`); espera('acampamento', { ctx: 'descanso', var: { fogueira: 1 } });
ev(`G.local = 'vau_lapides'; TRILHA.diretor.observar();`); ok(dec().ctx !== 'descanso', 'sair do lugar encerra o descanso');
ir('vau_lapides', DIA); ev(`SERV.pousar('modesto');`); ok(['descanso', 'cidade', 'taverna'].includes(dec().ctx), 'dormir na estalagem: descanso (ou a vila, se houver fila de cenas)');

/* estratos do núcleo de ambientes (AMB.contexto): o diretor lê subsolo, abismo, céu, alto e interior */
const temAMB = ev('typeof AMB !== "undefined" && typeof AMB.contexto === "function"');
ok(temAMB, 'o núcleo de ambientes (AMB.contexto) está carregado');
if (temAMB) {
  ev(`TRILHA._ambOrig = { c: AMB.contexto, a: AMB.aqui };`);
  const estrato = (nome, aqui) => ev(`(() => { try { AMB.contexto = () => ${JSON.stringify(nome)}; AMB.aqui = () => ${JSON.stringify(aqui)}; return true; } catch (e) { return false; } })()`);
  if (estrato('explorar', 'lug:vau_lapides')) {
    ir('vau_lapides', DIA);
    espera('AMB no padrão (explorar): o diretor decide (vila)', { ctx: 'cidade' });
    for (const [nome, ctx, motor, vr] of [['subsolo', 'subsolo', 'masmorra'], ['abismo', 'abismo', 'abismo'], ['ceu', 'ceu', 'ceu'], ['alto', 'alto', 'explorar', { alto: 1 }], ['interior', 'interior', 'conversa', { interior: 1 }], ['cripta_velha', 'subsolo', 'masmorra'], ['torre_do_sino', 'alto', 'explorar'], ['taverna', 'taverna', 'taverna']]) {
      estrato(nome, 'lug:vau_lapides/' + nome); ir('vau_lapides', DIA);
      espera(`estrato ${nome}`, Object.assign({ ctx, motor, pal: 'bruma' }, vr ? { var: vr } : {}));
    }
    estrato('subsolo', 'lug:ferrumgard/subsolo'); ir('vau_lapides', DIA); espera('AMB noutro lugar (desatualizado): ignora', { ctx: 'cidade' });
    estrato('cidade', 'lug:vau_lapides'); ir('vau_lapides', DIA); espera('AMB diz cidade no próprio lugar: o diretor põe a festa', { ctx: 'cidade', var: { festa: 1 } });
    ir('vau_lapides', NOITE); espera('AMB diz cidade, mas é noite', { ctx: 'cidade', var: { festa: 0, noite: 1 } });
    ir('vau_lapides', DIA); ev(`G.viagem = { passos: [], i: 0, destino: null, origem: G.local, inicio: G.dia, diario: [{ tipo: 'trecho', reg: 'ermo_branco', dias: 1 }] };`); espera('AMB diz cidade, mas o grupo está na estrada', { ctx: 'viagem', pal: 'jade' }); ev(`G.viagem = null;`);
    estrato('masmorra', 'lug:vau_lapides/cripta'); ir('vau_lapides', DIA); espera('AMB diz masmorra num estrato da vila', { ctx: 'masmorra' });
    estrato('abismo', 'lug:vau_lapides/abismo'); ir('vau_lapides', DIA); ev(`G.cena = { id: '_dlg_x', no: 'hub' };`); espera('cena por cima do estrato', { ctx: 'conversa' }); ev(`G.cena = null;`);
    ev(`(() => { AMB.contexto = () => { throw new Error('quebrou'); }; })()`); ir('vau_lapides', DIA); espera('AMB que quebra não derruba o diretor', { ctx: 'cidade' });
  } else ok(false, 'dá para simular o AMB.contexto');
  ev(`(() => { try { AMB.contexto = TRILHA._ambOrig.c; AMB.aqui = TRILHA._ambOrig.a; } catch (e) { /* nada */ } })()`);
}

/* telas do fim */
ev(`UI.tela = 'final'; G.final = 'algum';`); espera('epílogo', { ctx: 'epilogo' });
ev(`G.final = '_todos_mortos';`); espera('todos mortos: luto', { ctx: 'luto' });
ev(`UI.tela = 'jogo'; G.final = null;`);
/* o menu ☰ ganha o volume */
ev(`UI.modais = []; UI.menu();`);
ok(ev('(() => { const m = UI.modais[UI.modais.length - 1]; const h = typeof m.html === "function" ? m.html() : m.html; return /data-trilha="volume"/.test(h) && /data-a="som_alternar"/.test(h) && /sair_titulo/.test(h); })()'), 'o menu tem o controle de volume e o liga/desliga');
ev(`UI.modais = [];`);

/* ---------- 3. compositor num AudioContext falso ---------- */
class Param {
  constructor(v) { this._v = v; }
  get value() { return this._v; }
  set value(x) { num(x, 'value'); this._v = x; }
  setValueAtTime(v, t) { num(v, 'setValue'); tempo(t); this._v = v; return this; }
  linearRampToValueAtTime(v, t) { num(v, 'linearRamp'); tempo(t); return this; }
  exponentialRampToValueAtTime(v, t) { num(v, 'expRamp'); tempo(t); if (!(Math.abs(v) > 0)) throw new RangeError('rampa exponencial até zero'); return this; }
  setTargetAtTime(v, t, tau) { num(v, 'setTarget'); tempo(t); if (!(tau > 0)) throw new RangeError('constante de tempo inválida: ' + tau); return this; }
  cancelScheduledValues(t) { tempo(t); return this; }
  cancelAndHoldAtTime(t) { tempo(t); return this; }
}
function num(x, onde) { if (typeof x !== 'number' || !isFinite(x)) throw new TypeError(`valor não finito em ${onde}: ${x}`); }
function tempo(t) { if (typeof t !== 'number' || !isFinite(t) || t < 0) throw new RangeError('tempo inválido: ' + t); }
class FakeCtx {
  constructor() { this.currentTime = 0; this.sampleRate = 44100; this.state = 'running'; this.fontes = new Set(); this.criados = 0; this.destination = this._no('destino'); }
  _no(tipo, params = {}) {
    const ctx = this; ctx.criados++;
    const n = { tipo, connect(d) { if (!d) throw new TypeError('connect sem destino'); return d; }, disconnect() {} };
    for (const [k, v] of Object.entries(params)) n[k] = new Param(v);
    return n;
  }
  _fonte(tipo, params) {
    const n = this._no(tipo, params), ctx = this;
    n.start = function (t = 0, off, dur) { if (this._ini !== undefined) throw new Error('start duas vezes'); tempo(t); if (off !== undefined) num(off, 'offset'); if (dur !== undefined) num(dur, 'dur'); this._ini = t; ctx.fontes.add(this); };
    n.stop = function (t = 0) { if (this._ini === undefined) throw new Error('stop antes de start'); tempo(t); this._fim = t; };
    return n;
  }
  createGain() { return this._no('gain', { gain: 1 }); }
  createOscillator() { const o = this._fonte('osc', { frequency: 440, detune: 0 }); o.type = 'sine'; o.setPeriodicWave = w => { if (!w) throw new TypeError('onda nula'); }; return o; }
  createBufferSource() { const s = this._fonte('buf', { playbackRate: 1, detune: 0 }); s.buffer = null; s.loop = false; return s; }
  createBiquadFilter() { const f = this._no('biquad', { frequency: 350, Q: 1, gain: 0, detune: 0 }); f.type = 'lowpass'; return f; }
  createStereoPanner() { return this._no('pan', { pan: 0 }); }
  createConvolver() { const c = this._no('conv'); c.buffer = null; c.normalize = true; return c; }
  createDynamicsCompressor() { return this._no('comp', { threshold: -24, knee: 30, ratio: 12, attack: 0.003, release: 0.25 }); }
  createBuffer(ch, n, sr) { const dados = Array.from({ length: ch }, () => new Float32Array(n)); return { numberOfChannels: ch, length: n, sampleRate: sr, duration: n / sr, getChannelData: c => dados[c] }; }
  createPeriodicWave() { return { onda: 1 }; }
  /* avança o relógio: fontes que pararam disparam onended */
  avancar(t) { this.currentTime = t; for (const s of Array.from(this.fontes)) if (s._fim !== undefined && s._fim <= t) { this.fontes.delete(s); if (s.onended) s.onended(); } }
}
const TR = ev('TRILHA');
const rodar = (nome, opc, seg) => {
  const ctx = new FakeCtx(), S = TR.grafo(ctx);
  const errosAntes = TR.erros.length;
  const m = TR.criarMotor(S, nome, Object.assign({ semente: 12345, entrada: 1 }, opc));
  let max = 0, soma = 0, n = 0, eventos = 0, amostras = [];
  for (let t = 0; t <= seg; t += 0.25) {
    ctx.avancar(t);
    S.passo(t + 1.4);
    max = Math.max(max, S.vivos); soma += S.vivos; n++;
    if (Math.round(t * 4) % 120 === 0) amostras.push(S.vivos);
    eventos = Math.max(eventos, m.ev.length);
    if (opc.ajustarEm && Math.abs(t - opc.ajustarEm) < 0.01) m.ajustar(opc.ajuste);
  }
  m.parar(3);
  for (let t = seg + 0.25; t <= seg + 25; t += 0.25) { ctx.avancar(t); S.passo(t + 1.4); }
  const erros = TR.erros.slice(errosAntes);
  return { max, medio: Math.round(soma / n), final: S.vivos, motores: S.motores.size, erros, eventos, amostras, criados: ctx.criados, morto: m.morto };
};
const CENARIOS = [];
const PALS = ['bruma', 'ferro', 'memoria', 'vida', 'jade', 'veu', 'limiar'];
const RECS = ['explorar', 'cidade', 'taverna', 'conversa', 'corte', 'luto', 'descanso', 'viagem', 'masmorra', 'abismo', 'ceu', 'combate', 'combate_duro', 'pilares', 'vitoria', 'derrota', 'menu', 'epilogo', 'serafim'];
ok(RECS.every(r => ev(`!!TRILHA.RECEITAS[${JSON.stringify(r)}]`)), 'todas as receitas existem');
CENARIOS.push(['explorar', { pal: 'ferro', var: { alto: 1 } }], ['conversa', { pal: 'memoria', var: { interior: 1 } }]);
for (const r of RECS) for (const p of r === 'serafim' ? ['limiar'] : PALS) CENARIOS.push([r, { pal: p }]);
CENARIOS.push(['explorar', { pal: 'vida', var: { noite: 1 } }], ['explorar', { pal: 'memoria', var: { sagrado: 1 } }], ['cidade', { pal: 'memoria', var: { festa: 1 } }], ['cidade', { pal: 'veu', var: { festa: 1 } }], ['cidade', { pal: 'bruma', var: { festa: 1 } }], ['cidade', { pal: 'ferro', var: { festa: 1, grande: 1 } }],
  ['cidade', { pal: 'jade', var: { festa: 1 } }], ['cidade', { pal: 'vida', var: { festa: 1 } }], ['combate', { pal: 'memoria', var: { perdendo: 1 }, intens: 0.9 }], ['combate_duro', { pal: 'limiar', var: { aspecto: 1 }, intens: 0.9 }], ['masmorra', { pal: 'jade', var: { ruina: 1 } }], ['descanso', { pal: 'ferro', var: { fogueira: 1 } }],
  ['combate', { pal: 'ferro', ajustarEm: 60, ajuste: { var: { perdendo: 1 }, intens: 0.8 } }], ['serafim', { pal: 'limiar', intens: 1 }], ['serafim', { pal: 'limiar', intens: 0.5 }], ['explorar', { pal: 'memoria', reg: 'cinzal' }], ['explorar', { pal: 'ferro', reg: 'vale_putrido' }], ['combate', { pal: 'vida', reg: 'planicie_rubra' }]);
const LONGOS = new Set(['explorar|vida', 'viagem|jade', 'combate_duro|memoria', 'cidade|memoria', 'serafim|limiar', 'taverna|veu', 'pilares|ferro', 'masmorra|bruma']);
const t0 = Date.now();
let maxGeral = 0, piorFinal = 0, totalErros = 0;
const tabela = [];
for (const [r, o] of CENARIOS) {
  const longo = !RAPIDO && LONGOS.has(r + '|' + o.pal) && !o.var && !o.reg && o.intens === undefined;
  const seg = longo ? 300 : RAPIDO ? 30 : 75;
  const x = rodar(r, o, seg);
  maxGeral = Math.max(maxGeral, x.max); piorFinal = Math.max(piorFinal, Math.abs(x.final)); totalErros += x.erros.length;
  const rot = `${r}/${o.pal}${o.reg ? '/' + o.reg : ''}${o.var ? ' ' + JSON.stringify(o.var) : ''}${o.intens !== undefined ? ' i=' + o.intens : ''}`;
  ok(!x.erros.length, `${rot}: sem erro (${x.erros.slice(0, 2).join(' || ')})`);
  ok(x.final === 0 && x.motores === 0 && x.morto, `${rot}: depois de parar, tudo desligado (vivos ${x.final}, motores ${x.motores})`);
  ok(x.max < 900, `${rot}: nós vivos limitados (máx ${x.max})`);
  if (longo) {
    const a = x.amostras.slice(2), m1 = a.slice(0, Math.floor(a.length / 2)), m2 = a.slice(Math.floor(a.length / 2));
    const med = l => l.reduce((s, v) => s + v, 0) / Math.max(1, l.length);
    ok(med(m2) < med(m1) * 1.6 + 40, `${rot}: 5 min sem crescer (1ª metade ${med(m1).toFixed(0)}, 2ª ${med(m2).toFixed(0)})`);
    tabela.push(`  ${rot.padEnd(26)} 300 s  nós vivos: médio ${x.medio}, máximo ${x.max}, amostras ${x.amostras.join(' ')}`);
  } else if (VERBOSO) tabela.push(`  ${rot.padEnd(26)} ${seg} s  médio ${x.medio}, máximo ${x.max}`);
}
console.log(`Compositor: ${CENARIOS.length} cenários em ${((Date.now() - t0) / 1000).toFixed(1)} s · nós vivos no pior momento: ${maxGeral} · resto depois de parar: ${piorFinal} · erros: ${totalErros}`);
if (tabela.length) console.log(tabela.join('\n'));
/* teoria: motivos e frases sempre dentro do pedido */
const teoria = ev(`(() => { const S = TRILHA.SOM, R = S.rng(7); let ruim = 0; for (let i = 0; i < 400; i++) { const m = S.motivo(R, { carater: R.pick(['lento', 'medio', 'danca', 'marcha', 'livre']), batidas: R.pick([2, 3, 4]) }); const d = m.reduce((s, n) => s + n.d, 0); if (!m.length || d > 4.01 || m.some(n => !isFinite(n.g) || !(n.d > 0))) ruim++; const f = S.frase(R, [m, S.motivo(R, {})], { batidas: 8 }); if (f.some(n => n.b + n.d > 8.01 || !isFinite(n.g))) ruim++; } return ruim; })()`);
ok(teoria === 0, `motivos e frases bem formados (${teoria} ruins em 800)`);
const ks = ev(`(() => { const S = TRILHA.SOM; let ruim = 0; for (const k of Object.keys(S.KS)) for (const m of [36, 50, 62, 74, 86]) { const d = S.gerarKS(32000, S.mtof(m), S.KS[k]); let pk = 0, nan = 0; for (const x of d) { if (!isFinite(x)) nan++; pk = Math.max(pk, Math.abs(x)); } if (nan || pk > 0.95 || pk < 0.1) ruim++; } return ruim; })()`);
ok(ks === 0, `Karplus-Strong: todas as cordas finitas e normalizadas (${ks} ruins)`);

/* ---------- 4. acervo, momentos e ceder, com um áudio falso (AudioContext e Audio de mentira, relógio manual) ---------- */
{
  let relogio = 1000;
  const fila = [], AUDIOS = [];
  J.ctx.setTimeout = (f, ms) => { fila.push({ f, t: relogio + (+ms || 0) }); return fila.length; };
  J.ctx.clearTimeout = () => {};
  J.ctx.performance = { now: () => relogio };
  const andar = ms => {
    const fim = relogio + ms;
    while (relogio < fim) {
      relogio = Math.min(fim, relogio + 110);
      if (TR.ctx && TR.ctx.avancar) TR.ctx.avancar((relogio - 1000) / 1000);
      const prontos = fila.filter(x => x.t <= relogio);
      for (const x of prontos) fila.splice(fila.indexOf(x), 1);
      for (const x of prontos) { try { x.f(); } catch (e) { TR._erro(e); } }
    }
  };
  class FakeVivo extends FakeCtx { resume() { this.state = 'running'; return Promise.resolve(); } suspend() { this.state = 'suspended'; return Promise.resolve(); } }
  J.ctx.window.AudioContext = FakeVivo;
  J.ctx.Audio = class {
    constructor() { this.ouv = {}; this.paused = true; this.currentTime = 0; this.duration = 0; this.volume = 1; this.src = ''; AUDIOS.push(this); }
    addEventListener(k, f) { (this.ouv[k] = this.ouv[k] || []).push(f); }
    _d(k) { for (const f of this.ouv[k] || []) f(); }
    play() { this.paused = false; if (!this._ok && this.src) { this._ok = 1; this.duration = 5000; this._d('loadedmetadata'); this._d('playing'); } return Promise.resolve(); }
    pause() { this.paused = true; }
    load() {}
    removeAttribute() { this.src = ''; }
    canPlayType() { return 'probably'; }
  };
  const tocando = () => AUDIOS.filter(a => !a.paused && a.src);
  const A = TR.acervo, D = TR.diretor;
  const errosAntes = TR.erros.length;
  const vol0 = ev('localStorage.getItem("vaelmor_volume")'), mudo0 = ev('localStorage.getItem("vaelmor_mudo")');
  ok(ev('TRILHA.acervo.disponivel()') && ev('MUSICA_ACERVO.length') > 0, 'com Audio, o acervo fica disponível');

  /* gravação primeiro: sem cara-ou-coroa, todo contexto com gravação vai para a gravação */
  const CTXS = ['explorar', 'cidade', 'taverna', 'conversa', 'viagem', 'masmorra', 'descanso', 'combate', 'combate_duro', 'combate_perdendo', 'vitoria', 'derrota', 'menu', 'luto', 'pilares', 'epilogo'];
  const REG = { bruma: 'brumafunda', ferro: 'durnhal', memoria: 'sahrim', vida: 'aelvarin', jade: 'ermo_branco', veu: 'mares_cinzentas', limiar: 'limiar' };
  let semGrav = [];
  for (const c of CTXS) for (let i = 0; i < 6; i++) { const r = ev(`(() => { const d = TRILHA.diretor._d(${JSON.stringify(c)}, { reg: ${JSON.stringify(Object.values(REG)[i % 7])} }); const x = TRILHA.acervo.assumir(d, 1); const id = TRILHA.acervo.faixa && TRILHA.acervo.faixa.it.id; TRILHA.acervo.soltar(0.1); return x && id; })()`); if (!r) semGrav.push(c); }
  ok(!semGrav.length, `gravação primeiro em todos os contextos principais (sem gravação: ${[...new Set(semGrav)].join(', ')})`);
  ok(!ev('TRILHA.acervo.assumir(TRILHA.diretor._d("serafim", { pal: "limiar" }), 1)') && !ev('TRILHA.acervo.tocando()'), 'o Serafim nunca vai para a gravação');

  /* reino: explorar e cidade escolhem a faixa do reino */
  const reinoRuim = [];
  for (const c of ['explorar', 'cidade']) for (const [pal, reg] of Object.entries(REG)) {
    const r = JSON.parse(ev(`(() => { const d = TRILHA.diretor._d(${JSON.stringify(c)}, { reg: ${JSON.stringify(reg)} }); const l = TRILHA.acervo.faixasDe(${JSON.stringify(c)}); const tem = l.some(it => (it.reinos || []).includes(d.pal)); let n = 0; for (let i = 0; i < 40; i++) { const it = TRILHA.acervo.escolher(${JSON.stringify(c)}, d); if ((it.reinos || []).includes(d.pal)) n++; } return JSON.stringify({ tem, n, pal: d.pal }); })()`));
    if (r.pal !== pal) reinoRuim.push(`${c}/${reg}: paleta ${r.pal}`);
    else if (r.tem && r.n < 36) reinoRuim.push(`${c}/${pal}: ${r.n}/40 do reino`);
    else if (!r.tem) reinoRuim.push(`${c}/${pal}: nenhuma faixa do reino`);
  }
  ok(!reinoRuim.length, `explorar e cidade preferem as faixas do reino (${reinoRuim.join('; ')})`);

  /* nunca a mesma faixa duas vezes seguidas no mesmo contexto, e o ponto de entrada varia dentro do trecho */
  const seq = JSON.parse(ev(`(() => { const A = TRILHA.acervo, ps = A.PONTE.chance; A.PONTE.chance = 0; const out = {}; for (const c of ${JSON.stringify(CTXS.filter(c => c !== 'vitoria' && c !== 'derrota'))}) { const d = TRILHA.diretor._d(c, { reg: 'sahrim' }); TRILHA.diretor.atual = d; A.soltar(0.1); A.ultimo = {}; A.comecar(A.escolher(c, d, true), d, 0.1); const ids = []; for (let i = 0; i < 14; i++) { const f = A.faixa; if (!f) break; ids.push(f.it.id); A.fimDaFaixa(f); } out[c] = { ids, n: A.faixasDe(c).length }; } A.PONTE.chance = ps; A.soltar(0.1); TRILHA.diretor.atual = null; return JSON.stringify(out); })()`));
  const repetidas = Object.entries(seq).filter(([c, x]) => x.n > 1 && x.ids.some((id, i) => i && id === x.ids[i - 1])).map(([c]) => c);
  const curtas = Object.entries(seq).filter(([c, x]) => x.ids.length < 14).map(([c, x]) => `${c} (${x.ids.length})`);
  ok(!repetidas.length && !curtas.length, `faixa nova a cada fim, sem repetir a anterior no contexto (repetiu: ${repetidas.join(', ')}; parou: ${curtas.join(', ')})`);
  const ent = JSON.parse(ev(`(() => { const A = TRILHA.acervo, ruins = [], fixas = []; let variam = 0, longas = 0; for (const it of MUSICA_ACERVO) { const d = TRILHA.diretor._d(it.contextos[0], {}); const ini = it.inicio || 0, fim = it.fim || it.duracao; const vs = new Set(); for (let i = 0; i < 40; i++) { const x = A.entrada(it, d); vs.add(x); if (!(x >= ini && x < fim)) ruins.push(it.id + ':' + x); } if (/^epilogo|vitoria|derrota/.test(it.contextos[0])) { const certo = it.contextos[0] === 'vitoria' && typeof it.climax === 'number' ? it.climax : ini; if (vs.size !== 1 || !vs.has(certo)) fixas.push(it.id); } else if (fim - ini > 240) { longas++; if (vs.size >= 2) variam++; } } return JSON.stringify({ ruins: ruins.slice(0, 5), fixas, variam, longas }); })()`));
  ok(!ent.ruins.length, `o ponto de entrada fica dentro de [inicio, fim) (${ent.ruins.join(', ')})`);
  ok(!ent.fixas.length, `vinhetas e epílogo entram do começo do trecho (${ent.fixas.join(', ')})`);
  ok(ent.longas > 0 && ent.variam === ent.longas, `faixas longas entram em pontos variados (${ent.variam} de ${ent.longas})`);

  /* formato que o navegador não toca: vai a música gerada */
  ok(ev(`(() => { const A = TRILHA.acervo, f0 = A._formatos; A._formatos = { 'audio/ogg; codecs="vorbis"': false }; const x = A.assumir(TRILHA.diretor._d('cidade', { reg: 'sahrim' }), 1); A._formatos = f0; return x === false; })()`), 'sem suporte a Ogg Vorbis, a decisão vai para a música gerada');

  /* ao vivo no relógio falso: o jogo numa vila, o primeiro gesto liga a gravação */
  ir('vau_lapides', DIA);
  ev('TRILHA.destravar()');
  andar(5000);  /* as faixas soltas nos testes de cima terminam o fade (até 4 s) */
  ok(ev('!!TRILHA.ctx && TRILHA.acervo.tocando() && !TRILHA.atual') && tocando().length === 1, `na vila toca uma gravação, sem música gerada (${ev('TRILHA.diretor.atual && TRILHA.diretor.atual.ctx')}, ${tocando().length} tocando)`);
  /* falha: tenta outra gravação do mesmo contexto antes da música gerada */
  const idFalha = ev('TRILHA.acervo.faixa.it.id');
  ev('TRILHA.acervo.falhou(TRILHA.acervo.faixa)');
  ok(ev('TRILHA.acervo.tocando()') && ev('TRILHA.acervo.faixa.it.id') !== idFalha && !ev('TRILHA.atual'), 'gravação que falha: entra outra gravação do contexto');
  ev(`TRILHA.acervo.ruins.delete(${JSON.stringify(idFalha)})`);
  andar(1000);

  /* TRILHA.momento: força o contexto até momento(null), acima da luta, abaixo do Serafim */
  ev('TRILHA.momento("epilogo_trombeta")'); andar(800);
  const ab = ev('(() => { const l = TRILHA.acervo.faixasDe("epilogo_trombeta"); return l.some(it => it.abertura); })()');
  ok(ev('TRILHA.diretor.atual.ctx') === 'epilogo_trombeta' && ev('TRILHA.acervo.tocando()'), 'momento epilogo_trombeta: toca a gravação do momento');
  if (ab) ok(ev('TRILHA.acervo.faixa.it.abertura === true'), 'a abertura (shofar) toca primeiro na trombeta');
  luta([[fraco, 2]]); ev('TRILHA.diretor.avaliar()'); andar(300);
  ok(ev('TRILHA.diretor.atual.ctx') === 'epilogo_trombeta', 'momento forçado fica acima da luta comum');
  ev(`G.combate = { titulo: 'O Serafim', rodada: 1, fim: null, herois: G.grupo.slice(), npc: [], inim: [{ id: 'serafim', uid: 's0', n: 'O Serafim', pv: 900, pvMax: 900, chefe: true, tipo: 'celestial', nd: 16 }] }; TRILHA.diretor.avaliar();`); andar(300);
  ok(ev('TRILHA.diretor.atual.ctx') === 'serafim' && ev('TRILHA.atual && TRILHA.atual.tema') === 'serafim' && !ev('TRILHA.acervo.tocando()'), 'o Serafim passa por cima do momento forçado (tema gerado)');
  ev('G.combate = null; CB.st = null; TRILHA.diretor.avaliar();'); andar(300);
  ok(ev('TRILHA.diretor.atual.ctx') === 'epilogo_trombeta', 'acabou o Serafim: volta o momento');
  for (const m of ['epilogo_retorno', 'epilogo_leao', 'epilogo_juizo', 'epilogo_mundo_novo']) { ev(`TRILHA.momento(${JSON.stringify(m)})`); andar(400); ok(ev('TRILHA.diretor.atual.ctx') === m && (ev('TRILHA.acervo.tocando()') || ev('!!TRILHA.atual')), `momento ${m}: troca e toca`); }
  ok(ev('TRILHA.momento(null)') === null, 'momento(null) solta o momento');
  andar(400);
  ok(ev('TRILHA.diretor.atual.ctx') === 'cidade', `depois do momento, volta o contexto do lugar (${ev('TRILHA.diretor.atual.ctx')})`);
  andar(4000);

  /* TRILHA.ceder: fade-out em 1,5 s e mudo; o diretor segue decidindo; Serafim e momento ignoram */
  ok(ev('TRILHA.ceder(true)') === true && ev('TRILHA.cedido') === true, 'ceder(true) liga TRILHA.cedido');
  andar(700);
  ok(tocando().length >= 1, 'no meio do fade a gravação ainda toca');
  andar(1300);
  ok(!tocando().length && !ev('TRILHA.atual'), `cedido: depois de 1,5 s, gravação pausada e nenhum motor gerado (${tocando().length} tocando)`);
  ir('ferrumgard', DIA); ev('TRILHA.diretor.avaliar(true)'); andar(500);
  ok(ev('TRILHA.diretor.atual.ctx') === 'cidade' && ev('TRILHA.diretor.atual.pal') === 'ferro' && !tocando().length && !ev('TRILHA.atual'), 'cedido: o diretor segue decidindo (Ferro) sem tocar');
  luta([[fraco, 1]]); ev('TRILHA.diretor.avaliar(true)'); andar(500);
  ok(ev('TRILHA.diretor.atual.ctx') === 'combate' && !tocando().length && !ev('TRILHA.atual'), 'cedido: luta comum decidida, mas muda');
  ev('G.combate = null; CB.st = null;');
  ev('TRILHA.momento("epilogo_leao")'); andar(600);
  ok(tocando().length >= 1 && ev('TRILHA.prioritario()') === true, 'cedido: o momento forçado toca mesmo assim (e prioritario() avisa)');
  ev('TRILHA.momento(null)'); andar(2200);
  ok(!tocando().length && ev('TRILHA.prioritario()') === false, 'cedido: soltou o momento, volta o silêncio');
  ev(`G.combate = { titulo: 'O Serafim', rodada: 1, fim: null, herois: G.grupo.slice(), npc: [], inim: [{ id: 'serafim', uid: 's0', n: 'O Serafim', pv: 900, pvMax: 900, chefe: true, tipo: 'celestial', nd: 16 }] }; TRILHA.diretor.avaliar();`); andar(300);
  ok(ev('TRILHA.atual && TRILHA.atual.tema') === 'serafim', 'cedido: o tema do Serafim toca mesmo assim');
  ev('G.combate = null; CB.st = null; TRILHA.diretor.avaliar();'); andar(2000);
  ok(!ev('TRILHA.atual') && !tocando().length, 'cedido: acabou o Serafim, silêncio de novo');
  ok(ev('TRILHA.ceder(false)') === false && ev('TRILHA.cedido') === false, 'ceder(false) desliga TRILHA.cedido');
  andar(3500);
  ok(tocando().length === 1 && tocando()[0].volume > 0 && ev('TRILHA.diretor.atual.ctx') === 'cidade', `ceder(false): volta a gravação do contexto atual, com fade-in (${tocando().length} tocando, volume ${tocando()[0] && tocando()[0].volume.toFixed(3)})`);
  /* pausa e volta da mesma faixa, se ela ainda serve */
  const antes = ev('TRILHA.acervo.faixa.it.id');
  ev('TRILHA.ceder(true)'); andar(2000); ev('TRILHA.ceder(false)'); andar(2500);
  ok(ev('TRILHA.acervo.faixa && TRILHA.acervo.faixa.it.id') === antes && tocando().length === 1, 'ceder e voltar no mesmo contexto: a mesma gravação continua de onde parou');
  ok(ev('localStorage.getItem("vaelmor_volume")') === vol0 && ev('localStorage.getItem("vaelmor_mudo")') === mudo0, 'ceder não mexe no volume nem no mudo salvos');
  const errosAudio = TR.erros.slice(errosAntes);
  ok(!errosAudio.length, `acervo, momento e ceder sem erro (${errosAudio.slice(0, 2).join(' || ')})`);
  ev('TRILHA.momento(null); TRILHA.ceder(false); TRILHA.acervo.soltar(0.1); TRILHA.parar(0.1);'); andar(500);
}

console.log(falhas ? `\n${falhas} FALHA(S), ${oks} ok.` : `\nOK — nenhuma falha (${oks} verificações).`);
process.exit(falhas ? 1 : 0);
