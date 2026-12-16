#!/usr/bin/env node
/* Amostras da galeria: pergunta ao DIRETOR de verdade (js/trilha_4.js, carregado com o jogo inteiro pela sonda)
   qual gravação ele toca em cada contexto e reino, e em que ponto ela entra. Escreve a lista em JSON na saída
   padrão; quem recorta o áudio é tools/musica/amostras.py.
   Para cada amostra vale a faixa que o diretor mais escolhe naquele contexto, reino e variação (300 sorteios
   do próprio A.escolher, com semente fixa), sem repetir a faixa da amostra anterior do mesmo contexto; o ponto
   de entrada é o do diretor (A.entrada), num começo de frase.
   Uso: node tools/musica/amostras_escolha.js [semente] */
'use strict';
const { carregarJogo } = require('../sonda');

let semente = (+process.argv[2] || 20261215) >>> 0;
Math.random = () => { semente = (Math.imul(semente, 1664525) + 1013904223) >>> 0; return semente / 4294967296; };

const J = carregarJogo({ mudo: true });
const ev = J.ev;
/* o diretor só oferece gravação se existir Audio: um de mentira, que diz tocar Ogg Vorbis */
J.ctx.Audio = class { canPlayType() { return 'probably'; } };
ev(`(() => { const hs = [CRI.aleatorio(), CRI.aleatorio(), CRI.aleatorio(), CRI.aleatorio()]; novoJogo(hs, { nome: 'Amostras da trilha' }); UI.tela = 'jogo'; UI.modais = []; G.cena = null; G.viagem = null; G.masmorra = null; G.combate = null; })()`);

const REG = { bruma: 'brumafunda', ferro: 'durnhal', memoria: 'sahrim', vida: 'aelvarin', jade: 'ermo_branco', veu: 'mares_cinzentas', limiar: 'limiar' };
const NOME = { bruma: 'Brumafunda', ferro: 'Ferro', memoria: 'Memória', vida: 'Vida', jade: 'Céu de Jade', veu: 'Véu', limiar: 'Limiar' };
const CTX = {
  menu: 'Menu', explorar: 'Explorar', cidade: 'Cidade', taverna: 'Taverna', conversa: 'Conversa', viagem: 'Viagem', masmorra: 'Masmorra',
  descanso: 'Descanso', luto: 'Luto', combate: 'Combate', combate_perdendo: 'Combate perdendo', combate_duro: 'Combate duro', pilares: 'Pilares',
  vitoria: 'Vitória', derrota: 'Derrota', epilogo: 'Epílogo', serafim: 'O Serafim', epilogo_retorno: 'Epílogo: o retorno', epilogo_trombeta: 'Epílogo: a trombeta',
  epilogo_leao: 'Epílogo: o Leão', epilogo_juizo: 'Epílogo: o juízo', epilogo_mundo_novo: 'Epílogo: o mundo novo'
};
const VAR = { festa: 'festa', grande: 'capital', noite: 'noite', sagrado: 'templo', triste: 'triste', ruina: 'ruína', fogueira: 'fogueira', aspecto: 'Aspecto' };

/* [contexto, reino, variação] na ordem da galeria */
const LISTA = [['menu', 'bruma']];
for (const p of Object.keys(REG)) LISTA.push(['explorar', p]);
LISTA.push(['explorar', 'memoria', { noite: 1 }], ['explorar', 'memoria', { sagrado: 1 }]);
for (const p of Object.keys(REG)) LISTA.push(['cidade', p, p === 'limiar' ? {} : { festa: 1 }]);
LISTA.push(['cidade', 'ferro', { festa: 1, grande: 1 }], ['cidade', 'bruma', { noite: 1 }]);
LISTA.push(['taverna', 'bruma'], ['taverna', 'memoria'], ['taverna', 'vida'], ['conversa', 'bruma'], ['conversa', 'jade'], ['conversa', 'memoria', { triste: 1 }]);
LISTA.push(['viagem', 'bruma'], ['viagem', 'ferro'], ['viagem', 'memoria'], ['viagem', 'jade'], ['viagem', 'veu']);
LISTA.push(['masmorra', 'bruma'], ['masmorra', 'memoria', { ruina: 1 }], ['descanso', 'bruma', { fogueira: 1 }], ['descanso', 'vida'], ['luto', 'ferro'], ['luto', 'jade']);
LISTA.push(['combate', 'ferro'], ['combate', 'memoria'], ['combate', 'jade'], ['combate', 'bruma'], ['combate_perdendo', 'vida'], ['combate_duro', 'ferro'], ['combate_duro', 'limiar', { aspecto: 1 }]);
LISTA.push(['pilares', 'ferro'], ['pilares', 'veu'], ['vitoria', 'ferro'], ['vitoria', 'memoria'], ['derrota', 'bruma'], ['epilogo', 'bruma']);
for (const m of ['epilogo_retorno', 'epilogo_trombeta', 'epilogo_leao', 'epilogo_juizo', 'epilogo_mundo_novo']) LISTA.push([m, null]);
LISTA.push(['serafim', 'limiar']);

const campos = it => it && { id: it.id, arquivo: it.arquivo, obra: it.obra, movimento: it.movimento || '', compositor: it.compositor, interprete: it.interprete, licenca: it.licenca, licenca_texto: it.licenca_texto, ganho: it.ganho || 0, inicio: it.inicio || 0, fim: it.fim || it.duracao, duracao: it.duracao, abertura: !!it.abertura };
const out = [];
for (const [ctx, pal, vr] of LISTA) {
  const extra = pal ? { reg: REG[pal], var: vr || {} } : null;
  const r = JSON.parse(ev(`(() => {
    const D = TRILHA.diretor, A = TRILHA.acervo;
    A.DO_INICIO = 0;  /* amostra: entra num ponto de entrada do diretor (começo de frase), não sempre do zero */
    const ctx = ${JSON.stringify(ctx)};
    const d = ${extra ? `D._d(ctx, ${JSON.stringify(extra)})` : 'D._momento(ctx)'};
    if (ctx === 'serafim' || !A.faixasDe(ctx).length) return JSON.stringify({ pal: d.pal, sintetizador: true });
    /* a faixa que o diretor mais escolhe ali (300 sorteios do próprio diretor), sem repetir a da amostra anterior do contexto */
    const conta = new Map();
    for (let i = 0; i < 300; i++) { const x = A.escolher(ctx, d, true); conta.set(x, (conta.get(x) || 0) + 1); }
    const usadas = (globalThis.__usadas = globalThis.__usadas || {})[ctx] = globalThis.__usadas[ctx] || [];
    const ordem = [...conta.entries()].sort((a, b) => b[1] - a[1]).map(e => e[0]);
    const it = ordem.find(x => !usadas.includes(x.id)) || ordem[0], ini = A.entrada(it, d);
    usadas.push(it.id);
    A.ultimo[ctx] = { id: it.id, arquivo: it.arquivo }; A.recentes.push(it.id); if (A.recentes.length > 6) A.recentes.shift();
    let seg = null, iniSeg = 0;
    if (it.abertura) { seg = A.escolher(ctx, d, false); iniSeg = A.entrada(seg, d); }
    const c = ${campos.toString()};
    return JSON.stringify({ pal: d.pal, faixa: c(it), ini, seguinte: c(seg), iniSeguinte: iniSeg, doReino: (it.reinos || []).includes(d.pal), reinos: it.reinos || [] });
  })()`));
  const vtxt = Object.keys(vr || {}).filter(k => vr[k]).map(k => VAR[k] || k);
  r.ctx = ctx; r.var = vr || {};
  r.nome = [ctx, pal || '', ...Object.keys(vr || {}).filter(k => vr[k])].filter(Boolean).join('_');
  r.rotulo = CTX[ctx] + (pal && ctx !== 'serafim' ? ' · ' + NOME[r.pal || pal] : '') + (vtxt.length ? ' (' + vtxt.join(', ') + ')' : '');
  out.push(r);
}
process.stdout.write(JSON.stringify(out, null, 1));
