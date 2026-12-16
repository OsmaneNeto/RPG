#!/usr/bin/env node
/* Teste da Biblioteca de itens (js/biblioteca.js) e das imagens dos itens (js/acervo_itens.js + assets/itens/).
   Confere: todo item de SRD.itens tem ficha e imagem (própria ou herdada de um parente); toda imagem existe, é JPEG
   ou PNG de verdade, tem tamanho e peso razoáveis, licença aceita (CC0 ou domínio público) e crédito; item de missão
   e item mágico fora de loja ficam ocultos até serem vistos (sem nome, descrição nem imagem no HTML); BIBLIOTECA.ver,
   ACOES.biblioteca_item, ITENS_IMG.de e ITENS_IMG.html funcionam, e não quebram sem DOM.
   Uso: node tools/teste_biblioteca.js [--detalhe] */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { carregarJogo } = require('./sonda');

const RAIZ = path.resolve(__dirname, '..');
const detalhe = process.argv.includes('--detalhe');
let erros = 0;
const falha = (m, l) => { erros++; console.log('FALHA ' + m + (l && l.length ? ` (${l.length}): ` + l.slice(0, detalhe ? 400 : 12).join(', ') + (l.length > (detalhe ? 400 : 12) ? ' ...' : '') : '')); };
const ok = m => console.log('ok    ' + m);
const conf = (c, m, l) => (c ? ok(m) : falha(m, l));

const J = carregarJogo({ mudo: true });
for (const n of ['acervo_itens', 'biblioteca']) if (J.ev(`typeof ${n === 'biblioteca' ? 'BIBLIOTECA' : 'ITENS_IMG'}`) === 'undefined') vm.runInContext(fs.readFileSync(path.join(RAIZ, 'js', n + '.js'), 'utf8'), J.ctx, { filename: `js/${n}.js` });
if (J.avisos.some(a => /acervo_itens|biblioteca/.test(a))) falha('carga dos módulos', J.avisos.filter(a => /acervo_itens|biblioteca/.test(a)));
const ev = s => J.ev(s);
const SRD = ev('SRD'), ids = Object.keys(SRD.itens);
const A = ev('ACERVO_ITENS');

/* ---------- 1. imagens ---------- */
function dims(b) {
  if (b[0] === 0x89 && b[1] === 0x50) return { tipo: 'png', w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) {
    let i = 2;
    while (i < b.length) {
      if (b[i] !== 0xff) { i++; continue; }
      const m = b[i + 1];
      if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) return { tipo: 'jpg', h: b.readUInt16BE(i + 5), w: b.readUInt16BE(i + 7) };
      i += 2 + b.readUInt16BE(i + 2);
    }
  }
  return null;
}
const LIC = /^(CC0|Domínio público|PD|Public domain)/i;
const semArq = [], ruins = [], semCred = [], licRuim = [];
let kbTotal = 0;
for (const [id, a] of Object.entries(A)) {
  const f = path.join(RAIZ, a.src || '');
  if (!a.src || !a.src.startsWith('assets/itens/') || !fs.existsSync(f)) { semArq.push(id); continue; }
  const b = fs.readFileSync(f), d = dims(b), kb = b.length / 1024;
  kbTotal += kb;
  if (!d) { ruins.push(id + ' (não é JPEG nem PNG)'); continue; }
  if (kb < 8 || kb > 250) ruins.push(`${id} (${kb.toFixed(0)} KB)`);
  if (Math.min(d.w, d.h) < 600 || Math.max(d.w, d.h) > 900) ruins.push(`${id} (${d.w}x${d.h})`);
  if (!a.credito || a.credito.length < 8 || !/^https?:\/\//.test(a.fonte || '')) semCred.push(id);
  if (!LIC.test(a.licenca || '')) licRuim.push(`${id} (${a.licenca})`);
}
conf(!semArq.length, `toda imagem do acervo de itens existe em assets/itens (${Object.keys(A).length})`, semArq);
conf(!ruins.length, `imagens com formato, tamanho (600-900 px) e peso (até 250 KB) bons · total ${(kbTotal / 1024).toFixed(1)} MB`, ruins);
conf(!semCred.length, 'toda imagem tem crédito e link da fonte', semCred);
conf(!licRuim.length, 'toda imagem tem licença aceita (CC0 ou domínio público)', licRuim);
const doc = fs.existsSync(path.join(RAIZ, 'docs', 'CREDITOS_ITENS.md')) ? fs.readFileSync(path.join(RAIZ, 'docs', 'CREDITOS_ITENS.md'), 'utf8') : '';
const foraDoc = Object.keys(A).filter(id => !doc.includes(`assets/itens/${id}.jpg`));
conf(doc && !foraDoc.length, 'docs/CREDITOS_ITENS.md lista toda imagem', foraDoc);
const soltos = fs.readdirSync(path.join(RAIZ, 'assets', 'itens')).filter(n => !Object.values(A).some(a => a.src === 'assets/itens/' + n));
conf(!soltos.length, 'nenhum arquivo solto em assets/itens', soltos);

const proprios = ids.filter(id => A[id]), herdados = ids.filter(id => !A[id]);
const semImg = ids.filter(id => !ev(`ITENS_IMG.de(${JSON.stringify(id)})`));
conf(!semImg.length, `todo item tem imagem: ${proprios.length} própria(s), ${herdados.length} herdada(s) de um parente`, semImg);
if (herdados.length) console.log('      herdam: ' + herdados.map(id => `${id} <- ${ev(`ITENS_IMG.de(${JSON.stringify(id)}).de`)}`).join(', '));
const htmlG = ev(`ITENS_IMG.html(${JSON.stringify(ids[0])}, 'g')`), htmlP = ev(`ITENS_IMG.html(${JSON.stringify(ids[0])}, 'p')`);
conf(/^<img class="item-img item-img-g" src="assets\/itens\/[a-z0-9_]+\.jpg"/.test(htmlG) && /item-img-p/.test(htmlP), 'ITENS_IMG.html devolve <img class="item-img item-img-<tam>">');
conf(ev("ITENS_IMG.html('nao_existe', 'm')") === '' && ev("ITENS_IMG.de('nao_existe')") === null, 'ITENS_IMG.html/de de item inexistente: vazio e null');
/* item novo do conteúdo herda de um parente: a base, a família de nome, o tipo */
ev("SRD.itens.teste_frasco = { n: 'Frasco de Teste', k: 'chave', desc: 'x' }; SRD.itens.teste_espada = { n: 'Espada de Teste', k: 'arma', base: 'espada_longa', bonus: 1, magico: 1 };");
const pf = ev("(ITENS_IMG.de('teste_frasco') || {}).de"), pe = ev("(ITENS_IMG.de('teste_espada') || {}).de");
conf(pf && /frasco|garrafa/i.test(SRD.itens[pf] ? SRD.itens[pf].n : ev(`SRD.itens[${JSON.stringify(pf)}].n`)), `item novo herda de um parente da mesma família (Frasco de Teste <- ${pf})`);
conf(pe === 'espada_longa' || (!A.espada_longa && pe), `arma nova herda a imagem da base (Espada de Teste <- ${pe})`);
ev('delete SRD.itens.teste_frasco; delete SRD.itens.teste_espada;');

/* ---------- 2. fichas ---------- */
ev("CRI.aleatorio && (function () { const hs = [CRI.aleatorio(), CRI.aleatorio(), CRI.aleatorio()]; novoJogo(hs, { nome: 'Teste da Biblioteca' }); })();");
const todosVistos = ev('(function () { const v = {}; for (const id of Object.keys(SRD.itens)) v[id] = BIBLIOTECA.visivel(id); return v; })()');
const ocultosIni = ids.filter(id => !todosVistos[id]);
/* ficha de todo item (marcando tudo como visto numa cópia do estado) */
const semFicha = [];
ev('G.vistos = { itens: {} }; BIBLIOTECA.ver(Object.keys(SRD.itens));');
for (const id of ids) {
  const f = ev(`BIBLIOTECA.ficha(${JSON.stringify(id)})`);
  if (!f || !f.nome || !f.tipo || !f.preco || !f.onde || !f.onde.length || !f.img) { semFicha.push(id); continue; }
  const it = SRD.itens[id];
  if (it.k === 'arma' && !f.numeros.some(([r]) => r === 'Dano')) semFicha.push(id + ' (sem dano)');
  if ((it.k === 'armadura' || it.k === 'escudo') && !f.numeros.some(([r]) => r === 'Classe de Armadura')) semFicha.push(id + ' (sem CA)');
  if (it.cura && !f.numeros.some(([r]) => r === 'Cura')) semFicha.push(id + ' (sem cura)');
  if (!f.desc) semFicha.push(id + ' (sem descrição)');
}
conf(!semFicha.length, `todo item de SRD.itens tem ficha completa (${ids.length})`, semFicha);
const fa = ev("BIBLIOTECA.ficha('espada_longa')"), fp = ev("BIBLIOTECA.ficha('pocao')");
conf(fa && fa.numeros.some(([r, v]) => r === 'Dano' && /1d8/.test(v) && /cortante/.test(v) && /1d10/.test(v)) && /15 po/.test(fa.preco) && fa.onde.join(' ').includes('Forja Imperial'), 'ficha da espada longa: dano 1d8 cortante (1d10 com as duas mãos), 15 po, lojas que vendem');
conf(fp && fp.numeros.some(([r, v]) => r === 'Cura' && v.startsWith('2d4+2')), 'ficha da poção: cura 2d4+2');

/* ---------- 3. sem spoiler ---------- */
ev('G.vistos = { itens: {} };');
const chaves = ids.filter(id => SRD.itens[id].k === 'chave' || SRD.itens[id].chave);
const magicosFora = ids.filter(id => SRD.itens[id].magico && !ev(`BIBLIOTECA.aVenda(${JSON.stringify(id)})`));
const naMochila = new Set(ev('(function () { const s = []; for (const h of G.herois) { s.push(...Object.keys(h.mochila || {})); s.push(...Object.values(h.eq || {}).flat().filter(Boolean)); } return s; })()'));
const vazados = chaves.concat(magicosFora).filter(id => !naMochila.has(id) && ev(`BIBLIOTECA.visivel(${JSON.stringify(id)})`));
conf(!vazados.length, `item de missão (${chaves.length}) e mágico fora de loja (${magicosFora.length}) ficam ocultos até serem vistos`, vazados);
const comuns = ids.filter(id => !SRD.itens[id].magico && !SRD.itens[id].chave && SRD.itens[id].k !== 'chave' && !ev(`C.itensNovos[${JSON.stringify(id)}]`));
const aVenda = ids.filter(id => ev(`BIBLIOTECA.aVenda(${JSON.stringify(id)})`));
const escondidos = comuns.concat(aVenda).filter(id => !ev(`BIBLIOTECA.visivel(${JSON.stringify(id)})`));
conf(!escondidos.length, `item comum do SRD (${comuns.length}) e item à venda (${aVenda.length}) aparecem sempre`, escondidos);
ev("UI.modais = []; BIBLIOTECA.st = { tipo: 'todos', magico: 0, venda: 0, busca: '', sel: null };");
let html = ev('BIBLIOTECA.html()');
const ocultos = ids.filter(id => !ev(`BIBLIOTECA.visivel(${JSON.stringify(id)})`));
const nomeVazado = ocultos.filter(id => { const it = SRD.itens[id]; return html.includes(`data-v="${id}"`) || html.includes(it.n) || (it.desc && html.includes(it.desc.slice(0, 40))) || (A[id] && html.includes(A[id].src)); });
conf(ocultos.length && !nomeVazado.length, `a lista não mostra nome, descrição nem imagem dos ${ocultos.length} ocultos`, nomeVazado);
const nVazios = (html.match(/Ainda não encontrado/g) || []).length;
conf(nVazios === ocultos.length && html.includes(`faltam ${ocultos.length} itens`) && ev('BIBLIOTECA.faltam()') === ocultos.length, `cada oculto aparece como "Ainda não encontrado" e o contador diz "faltam ${ocultos.length} itens"`);
conf(ev("BIBLIOTECA.ficha('perola_lira')") === null || naMochila.has('perola_lira'), 'ficha de item oculto é null');

/* ---------- 4. ver, aba, ação da loja e da mochila ---------- */
const novos = ev("BIBLIOTECA.ver(['perola_lira', 'adaga_corte', 'perola_lira', 'nao_existe'])");
conf(novos === 2 && ev("G.vistos.itens.perola_lira === 1 && BIBLIOTECA.visivel('perola_lira')"), 'BIBLIOTECA.ver marca em G.vistos.itens (e ignora repetido e inexistente)');
ev("UI.modais = []; ACOES.biblioteca_item('badalo');");
conf(ev("UI.modais.length === 1 && UI.modais[0].bib && BIBLIOTECA.st.sel === 'badalo' && G.vistos.itens.badalo === 1"), 'ACOES.biblioteca_item(id) abre a Biblioteca já na ficha e marca o item como visto');
html = ev('UI.modais[0].html()');
conf(html.includes(SRD.itens.badalo.n) && html.includes('item-img-g') && html.includes('Onde se encontra'), 'a ficha aberta mostra nome, imagem grande e onde se encontra');
ev("ACOES.biblioteca_item('cota_malha');");
conf(ev("UI.modais.length === 1 && BIBLIOTECA.st.sel === 'cota_malha'"), 'com a Biblioteca aberta, biblioteca_item troca a ficha sem empilhar outro modal');
ev("UI.modais = [{ t: 'Loja' }]; ACOES.biblioteca_item('adaga');");
conf(ev('UI.modais.length === 2 && UI.modais[1].bib'), 'aberta de dentro da loja, a Biblioteca vem por cima (fechar volta à loja)');
ev("UI.modais = []; G.vistos = { itens: {} }; const h0 = H.grupo()[0]; darItem('s_seixo_preto', 1, h0); BIBLIOTECA.aposRender();");
conf(ev("BIBLIOTECA.visivel('s_seixo_preto')"), 'item que entra na mochila de alguém conta como visto');
ev("if (!document.head) document.head = document.createElement('head'); G.vistos = { itens: {} }; LOJAS.teste_bib ={ n: 'Loja de Teste', itens: ['lanterna_almas', 'machado_degelo'] }; LOJA.abrir('teste_bib'); delete LOJAS.teste_bib;");
conf(ev("!!G.vistos.itens.machado_degelo"), 'item que aparece numa loja aberta conta como visto');
ev("BIBLIOTECA.st.busca = 'lâmina'; BIBLIOTECA.st.sel = null;");
html = ev('BIBLIOTECA.html()');
conf(html.includes('Lâmina do Juramento') && !html.includes('>Adaga<'), 'busca pelo nome (sem acento e sem caixa)');
ev("BIBLIOTECA.st = { tipo: 'armadura', magico: 0, venda: 1, busca: '', sel: null };");
html = ev('BIBLIOTECA.html()');
conf(html.includes('Cota de Malha') && !html.includes('Espada Longa') && !html.includes('Ainda não encontrado'), 'filtros por tipo e "à venda"');
ev("BIBLIOTECA.st = { tipo: 'todos', magico: 1, venda: 0, busca: '', sel: null };");
html = ev('BIBLIOTECA.html()');
conf(html.includes('Lâmina do Juramento') && !html.includes('>Espada Longa<'), 'filtro "só mágicos"');
const tela = ev("UI.tela = 'jogo'; G.cena = null; G.combate = null; UI.telaJogo()");
conf(/data-a="biblioteca">Biblioteca</.test(tela), 'a barra de abas tem a aba "Biblioteca"');
if (ev("typeof MASCATE !== 'undefined'")) {
  conf(ev("BIBLIOTECA.mascate('pocao') && BIBLIOTECA.ficha('pocao').onde.join(' ').includes('mascate')") && !ev("BIBLIOTECA.mascate('perola_lira')"), 'onde se encontra: "às vezes com um mascate da estrada" quando o MASCATE pode vender');
}
conf(ev("BIBLIOTECA.ver('adaga_corte'), BIBLIOTECA.ficha('adaga_corte').onde.join(' ')") ==='Achado pelo caminho.', 'onde se encontra: "achado pelo caminho" para o que não se vende');

/* ---------- 5. sem DOM ---------- */
const nu = vm.createContext({ console, Math, JSON, Date });
let semDom = true;
try {
  vm.runInContext(`const SRD = { itens: { adaga: { n: 'Adaga', k: 'arma', d: '1d4', t: 'perf', p: [], $: 2 } }, dano: { perf: 'perfurante' }, pericias: {}, cond: {}, atr: {} }; const UI = { modais: [], posRender: [], modal(m) { this.modais.push(m); m.html(); }, render() {} }; const ACOES = {}; let G = { herois: [], vistos: {} };`, nu);
  vm.runInContext(fs.readFileSync(path.join(RAIZ, 'js', 'acervo_itens.js'), 'utf8'), nu, { filename: 'js/acervo_itens.js' });
  vm.runInContext(fs.readFileSync(path.join(RAIZ, 'js', 'biblioteca.js'), 'utf8'), nu, { filename: 'js/biblioteca.js' });
  const r = vm.runInContext("[ITENS_IMG.html('adaga', 'p'), ITENS_IMG.de('adaga') && ITENS_IMG.de('adaga').src, BIBLIOTECA.ver('adaga'), (ACOES.biblioteca_item('adaga'), UI.modais.length), BIBLIOTECA.html().length > 100, (BIBLIOTECA.aposRender(), BIBLIOTECA.buscar('ad'), 1)]", nu);
  semDom = typeof r[0] === 'string' && r[0].includes('item-img-p') && !!r[1] && r[2] === 1 && r[3] === 1 && r[4];
} catch (e) { semDom = false; console.log('      ' + String(e.stack).split('\n').slice(0, 3).join(' | ')); }
conf(semDom, 'ITENS_IMG e BIBLIOTECA funcionam sem DOM (sem document nem window)');

console.log(erros ? `\n${erros} falha(s).` : `\nOK — biblioteca com ${ids.length} itens, ${proprios.length} com imagem própria e ${herdados.length} herdando; ${ocultosIni.length} ocultos num jogo novo.`);
process.exit(erros ? 1 : 0);
