#!/usr/bin/env node
/* Teste da Biblioteca de itens (js/biblioteca.js) e das imagens dos itens (js/acervo_itens.js + assets/itens/).
   Confere: TODO item de SRD.itens tem imagem (própria, registrada por outro módulo, enviada pelo jogador ou herdada de
   um parente; qualquer item sem nenhuma faz o teste falhar, com o id); toda imagem do acervo existe, é JPEG ou PNG de
   verdade, tem tamanho e peso razoáveis, licença aceita (CC0 ou domínio público) e crédito; ITENS_IMG.registrar e a
   prioridade da imagem enviada; a regra das duas visões: o jogador vê só o que o grupo já TEVE (mochila, equipamento
   ou forja), sem preço, fontes nem números, e ver numa loja não conta; o mestre vê tudo, com números, preço e de onde
   cada item vem (lojas, mascate, cenas e missões). E que nada quebra sem DOM.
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
if (J.avisos.some(a => /acervo_itens|biblioteca|mestre/.test(a))) falha('carga dos módulos', J.avisos.filter(a => /acervo_itens|biblioteca|mestre/.test(a)));
const ev = s => J.ev(s);
const q = s => JSON.stringify(s);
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

/* TODO item tem imagem: própria (acervo), registrada, enviada pelo jogador ou herdada. Sem nenhuma, o teste FALHA com o id. */
const semImagem = () => ev('Object.keys(SRD.itens).filter(id => { const d = ITENS_IMG.de(id); return !d || !d.src; })');
const semImg = semImagem();
const proprios = ids.filter(id => A[id]), registrados = ids.filter(id => !A[id] && ev(`!!ITENS_IMG._reg[${q(id)}]`)), enviados = ids.filter(id => ev(`!!ITENS_IMG.enviada(${q(id)})`));
const herdados = ids.filter(id => !A[id] && !registrados.includes(id) && !enviados.includes(id));
if (semImg.length) { erros++; console.log(`FALHA item sem imagem (nem própria, nem registrada, nem enviada, nem herdada): ${semImg.join(', ')}`); }
else ok(`todo item tem imagem: ${proprios.length} própria(s), ${registrados.length} registrada(s), ${enviados.length} enviada(s), ${herdados.length} herdada(s) de um parente`);
if (herdados.length) console.log('      herdam: ' + herdados.map(id => `${id} <- ${ev(`(ITENS_IMG.de(${q(id)}) || {}).de`)}`).join(', '));
ev("SRD.itens.teste_sem_par = { n: 'Coisa Sem Par', k: 'tipo_que_nao_existe' };");
conf(semImagem().includes('teste_sem_par'), 'a conferência acusa (com o id) um item sem imagem nenhuma');
ev('delete SRD.itens.teste_sem_par; ITENS_IMG._par = {};');
const htmlG = ev(`ITENS_IMG.html(${q(ids[0])}, 'g')`), htmlP = ev(`ITENS_IMG.html(${q(ids[0])}, 'p')`);
conf(/^<img class="item-img item-img-g" src="assets\/itens\/[a-z0-9_]+\.jpg"/.test(htmlG) && /item-img-p/.test(htmlP), 'ITENS_IMG.html devolve <img class="item-img item-img-<tam>">');
conf(ev("ITENS_IMG.html('nao_existe', 'm')") === '' && ev("ITENS_IMG.de('nao_existe')") === null, 'ITENS_IMG.html/de de item inexistente: vazio e null');
/* item novo do conteúdo herda de um parente: a base, a família de nome, o tipo */
ev("SRD.itens.teste_frasco = { n: 'Frasco de Teste', k: 'chave', desc: 'x' }; SRD.itens.teste_espada = { n: 'Espada de Teste', k: 'arma', base: 'espada_longa', bonus: 1, magico: 1 };");
const pf = ev("(ITENS_IMG.de('teste_frasco') || {}).de"), pe = ev("(ITENS_IMG.de('teste_espada') || {}).de");
conf(pf && /frasco|garrafa/i.test(ev(`SRD.itens[${q(pf)}].n`)), `item novo herda de um parente da mesma família (Frasco de Teste <- ${pf})`);
conf(pe === 'espada_longa' || (!A.espada_longa && pe), `arma nova herda a imagem da base (Espada de Teste <- ${pe})`);
/* registro em tempo de execução (a forja, js/acervo_materiais.js) e a imagem enviada pelo jogador vêm antes */
ev("SRD.itens.teste_mat = { n: 'Lingote de Teste', k: 'componente' };");
const reg = ev("[ITENS_IMG.registrar('teste_mat', { src: 'assets/materiais/lingote.jpg', credito: 'Lingote · The Met, CC0' }), ITENS_IMG.registrar('teste_mat2', { src: 'javascript:alert(1)' }), ITENS_IMG.registrar('teste_mat3', { src: 'https://exemplo.com/x.jpg' }), ITENS_IMG.registrar('teste_mat4', { src: 'data:image/svg+xml;base64,PHN2Zz4=' }), (ITENS_IMG.de('teste_mat') || {}).src]");
conf(reg[0] === true && reg[1] === false && reg[2] === false && reg[3] === false && reg[4] === 'assets/materiais/lingote.jpg', 'ITENS_IMG.registrar(id, { src, credito }) vale na hora e recusa javascript:, http e svg');
ev("SRD.itens.teste_forjado = { n: 'Lâmina Forjada', k: 'arma', base: 'espada_longa', img: 'data:image/png;base64,iVBORw0KGgo=', imgAutor: 'Ana' }; ITENS_IMG.registrar('teste_forjado', { src: 'assets/materiais/outra.jpg', credito: 'x' });");
const fj = ev("ITENS_IMG.de('teste_forjado')");
conf(fj && fj.src.startsWith('data:image/png;base64,') && fj.credito === 'imagem enviada por Ana' && /data:image\/png/.test(ev("ITENS_IMG.html('teste_forjado', 'g')")), 'SRD.itens[id].img (enviada pelo jogador) vem antes de tudo, com o crédito "imagem enviada por <autor>"');
ev("SRD.itens.teste_forjado.img = 'data:text/html;base64,PGI+'; ");
conf(ev("(ITENS_IMG.de('teste_forjado') || {}).src") === 'assets/materiais/outra.jpg', 'imagem enviada que não é imagem é ignorada');
/* tira só os registros do teste: os dos módulos (js/acervo_materiais.js, a forja) continuam valendo */
ev("delete SRD.itens.teste_frasco; delete SRD.itens.teste_espada; delete SRD.itens.teste_mat; delete SRD.itens.teste_forjado; for (const k of ['teste_mat', 'teste_mat2', 'teste_mat3', 'teste_mat4', 'teste_forjado']) delete ITENS_IMG._reg[k]; ITENS_IMG._par = {};");

/* ---------- 2. jogo novo: o jogador vê só o que o grupo tem ---------- */
ev("CRI.aleatorio && (function () { const hs = [CRI.aleatorio(), CRI.aleatorio(), CRI.aleatorio()]; novoJogo(hs, { nome: 'Teste da Biblioteca' }); })(); MESTRE.sair();");
const bagagem = new Set(ev('BIBLIOTECA.naBagagem()'));
const visIni = ids.filter(id => ev(`BIBLIOTECA.visivel(${q(id)})`));
const foraDaBagagem = visIni.filter(id => !bagagem.has(id));
conf(visIni.length && !foraDaBagagem.length && [...bagagem].filter(id => SRD.itens[id]).every(id => visIni.includes(id)), `num jogo novo o jogador vê só o que está na bagagem (${visIni.length} itens)`, foraDaBagagem);
ev("UI.modais = []; BIBLIOTECA.st = { aba: 'itens', tipo: 'todos', magico: 0, venda: 0, busca: '', sel: null, previa: null };");
let html = ev('BIBLIOTECA.html()');
const ocultos = ids.filter(id => !ev(`BIBLIOTECA.visivel(${q(id)})`));
const nomeVazado = ocultos.filter(id => { const it = SRD.itens[id]; return html.includes(`data-a="bib_sel" data-v="${id}"`) || html.includes(`>${it.n}<`) || html.includes(`alt="${it.n}"`) || (it.desc && html.includes(it.desc.slice(0, 40))) || (A[id] && html.includes(A[id].src)); });
conf(ocultos.length && !nomeVazado.length, `a lista não mostra nome, descrição nem imagem dos ${ocultos.length} que o grupo não teve`, nomeVazado);
const nVazios = (html.match(/Ainda não encontrado/g) || []).length;
conf(nVazios === ocultos.length && html.includes(`faltam ${ocultos.length} itens`) && ev('BIBLIOTECA.faltam()') === ocultos.length, `cada um aparece como "Ainda não encontrado" e o contador diz "faltam ${ocultos.length} itens"`);
conf(!/data-a="bib_venda"/.test(html), 'o jogador não tem o filtro "só à venda" (é fonte)');
/* a ficha de jogador: o essencial, em palavras */
const armaVista = visIni.find(id => SRD.itens[id].k === 'arma') || visIni[0];
const fj1 = ev(`BIBLIOTECA.ficha(${q(armaVista)})`);
conf(fj1 && fj1.nome && fj1.tipo && fj1.forcas.length && !('preco' in fj1) && !('onde' in fj1) && !('numeros' in fj1), `ficha de jogador (${armaVista}): nome, tipo e o que faz, sem preço, fontes nem números`);
ev(`BIBLIOTECA.st.sel = ${q(armaVista)};`);
html = ev('BIBLIOTECA.html()');
const fichaHtml = html.slice(html.indexOf('bib-ficha-in'));
const numerosNoHtml = [/\b\d+d\d+/, /\bCA\b/, /\bPV\b/, /\d+\s*(po|pp|pc)\b/, /Preço/, /Onde se encontra/, /À venda/, /\+\d/].filter(re => re.test(html));
conf(fichaHtml.length > 100 && !numerosNoHtml.length, 'o HTML do jogador não tem dado, CA, PV, preço nem fonte', numerosNoHtml.map(String));
conf(ev("BIBLIOTECA.ficha('perola_lira')") === null, 'ficha de item que o grupo não teve é null');
const semForca = ids.filter(id => !ev(`BIBLIOTECA.forcas(${q(id)}).length`));
conf(!semForca.length, 'todo item diz em palavras o que faz', semForca);
const forcaComNumero = ids.filter(id => ev(`BIBLIOTECA.forcas(${q(id)})`).some(t => /\d/.test(t)));
conf(!forcaComNumero.length, 'o que o item faz vem sem número nenhum', forcaComNumero);
/* a ficha de jogador de TODO item (como se o grupo já tivesse tido tudo): nenhum dígito, dado, CA, PV, preço ou fonte */
ev('globalThis.__ob = G.obtidos; G.obtidos = Object.fromEntries(Object.keys(SRD.itens).map(id => [id, 1]));');
const fichaComNumero = [];
for (const id of ids) {
  const h = ev(`BIBLIOTECA.htmlFicha(${q(id)})`);
  const texto = h.replace(/<p class="bib-cred">[^<]*<\/p>/g, '').replace(/<[^>]+>/g, ' ');
  const ruim = [/\d/, /\bCA\b/, /\bPV\b/, /Preço/, /Onde se encontra/, /À venda/].filter(re => re.test(texto));
  if (ruim.length) fichaComNumero.push(`${id} (${ruim.map(String).join(' ')}: ${(texto.match(/[^.]*\d[^.]*/) || [''])[0].trim().slice(0, 50)})`);
}
const semDescNenhuma = ids.filter(id => !ev(`BIBLIOTECA.descJogador(${q(id)})`) && !ev(`BIBLIOTECA.forcas(${q(id)}).length`));
ev('G.obtidos = globalThis.__ob; delete globalThis.__ob;');
conf(!fichaComNumero.length, `a ficha de jogador de todo item (${ids.length}) vem sem número, preço nem fonte`, fichaComNumero);
conf(!semDescNenhuma.length, 'e nenhuma fica vazia', semDescNenhuma);
conf(ev("BIBLIOTECA.descJogador('espada_juramento')") === 'Espada longa forjada em Ferrumgard. Esquenta perto de mentiras.' && /lâmina enorme/.test(ev("BIBLIOTECA.descJogador('machado_degelo')")), 'a descrição de jogador tira o bônus e a frase que era só número (cai na do item base)');

/* ---------- 3. o que conta como "teve" ---------- */
ev("LOJAS.teste_bib = { n: 'Loja de Teste', itens: ['lanterna_almas', 'machado_degelo'] }; if (!document.head) document.head = document.createElement('head'); UI.modais = []; LOJA.abrir('teste_bib'); delete LOJAS.teste_bib; UI.modais = [];");
conf(ev("!!G.vistos.itens.machado_degelo && !BIBLIOTECA.visivel('machado_degelo')"), 'ver o item numa loja marca como visto, mas não conta como tido');
const novos = ev("BIBLIOTECA.ver(['perola_lira', 'nao_existe'])");
conf(novos === 1 && !ev("BIBLIOTECA.visivel('perola_lira')"), 'BIBLIOTECA.ver (o mascate usa) não revela a ficha');
ev("darItem('s_seixo_preto', 1, H.grupo()[0]);");
conf(ev("G.obtidos.s_seixo_preto === 1 && BIBLIOTECA.visivel('s_seixo_preto')"), 'item que entra na mochila de alguém conta como tido na hora (darItem)');
ev("tirarItem('s_seixo_preto', 1, H.grupo()[0]);");
conf(ev("BIBLIOTECA.visivel('s_seixo_preto')"), 'o que o grupo teve continua conhecido depois de sair da mochila');
ev("H.grupo()[1].mochila.badalo = 1; BIBLIOTECA.aposRender();");
conf(ev("BIBLIOTECA.visivel('badalo')"), 'depois de cada desenho, o que está na bagagem conta como tido');
ev("G.itensCriados = ['espada_juramento']; G.itensCriados2 = 1;");
conf(ev("BIBLIOTECA.visivel('espada_juramento')"), 'item criado pelo grupo (G.itensCriados) conta como tido');
ev("G.itensCriados = { cajado_raizes: { n: 'x' } };");
conf(ev("BIBLIOTECA.visivel('cajado_raizes') && !BIBLIOTECA.visivel('espada_juramento')"), 'G.itensCriados também vale como mapa { id: ... }');
ev('delete G.itensCriados; delete G.itensCriados2;');
/* save de antes da regra: G.obtidos nasce da bagagem */
ev("delete G.obtidos; H.grupo()[0].mochila.amuleto_ecos = 1;");
conf(ev("BIBLIOTECA.visivel('amuleto_ecos') && G.obtidos.amuleto_ecos === 1 && !G.obtidos.perola_lira"), 'save antigo: G.obtidos nasce com o que já está na bagagem');

/* ---------- 4. abrir pela loja, pela mochila, aba ---------- */
ev("UI.modais = []; ACOES.biblioteca_item('badalo');");
conf(ev("UI.modais.length === 1 && UI.modais[0].bib && BIBLIOTECA.st.sel === 'badalo'"), 'ACOES.biblioteca_item(id) abre a Biblioteca já na ficha');
html = ev('UI.modais[0].html()');
conf(html.includes(SRD.itens.badalo.n) && html.includes('item-img-g') && html.includes('O que faz') && !html.includes('Onde se encontra'), 'a ficha aberta (jogador) mostra nome, imagem grande e o que faz, sem "onde se encontra"');
ev("ACOES.biblioteca_item('lanterna_almas');");
html = ev('UI.modais[0].html()');
const fichaPrevia = html.slice(html.indexOf('bib-ficha"'));
conf(ev("UI.modais.length === 1 && BIBLIOTECA.st.sel === 'lanterna_almas'") && fichaPrevia.includes(SRD.itens.lanterna_almas.n) && /ainda não tiveram/.test(fichaPrevia) && !/O que faz|Preço|Onde se encontra/.test(fichaPrevia) && !(SRD.itens.lanterna_almas.desc && fichaPrevia.includes(SRD.itens.lanterna_almas.desc.slice(0, 30))),
  'item que o grupo não teve, aberto pela loja: só imagem, nome e tipo (o que a loja já mostra), sem trocar de modal');
ev("UI.modais = [{ t: 'Loja' }]; ACOES.biblioteca_item('adaga');");
conf(ev('UI.modais.length === 2 && UI.modais[1].bib'), 'aberta de dentro da loja, a Biblioteca vem por cima (fechar volta à loja)');
const tela = ev("UI.modais = []; UI.tela = 'jogo'; G.cena = null; G.combate = null; UI.telaJogo()");
conf(/data-a="biblioteca">Biblioteca</.test(tela), 'a barra de abas tem a aba "Biblioteca"');
ev("UI.modais = []; BIBLIOTECA.abrir();");
html = ev('UI.modais[0].html()');
conf(/data-a="bib_aba" data-v="itens"/.test(html) && /data-a="bib_aba" data-v="bestiario"/.test(html), 'a janela tem as abas Itens e Bestiário');

/* ---------- 5. mestre: tudo, com números, preço e fontes ---------- */
conf(ev("MESTRE.criar('teste-mestre') && MESTRE.ativo()"), 'o Modo do mestre liga com a senha nova');
const semFicha = [];
for (const id of ids) {
  const f = ev(`BIBLIOTECA.ficha(${q(id)})`);
  if (!f || !f.mestre || !f.nome || !f.tipo || !f.preco || !f.onde || !f.onde.length || !f.img || !f.forcas.length) { semFicha.push(id); continue; }
  const it = SRD.itens[id];
  if (it.k === 'arma' && !f.numeros.some(([r]) => r === 'Dano')) semFicha.push(id + ' (sem dano)');
  if ((it.k === 'armadura' || it.k === 'escudo') && !f.numeros.some(([r]) => r === 'Classe de Armadura')) semFicha.push(id + ' (sem CA)');
  if (it.cura && !f.numeros.some(([r]) => r === 'Cura')) semFicha.push(id + ' (sem cura)');
  if (!f.desc) semFicha.push(id + ' (sem descrição)');
}
conf(!semFicha.length, `o mestre vê a ficha completa de todo item (${ids.length})`, semFicha);
const fa = ev("BIBLIOTECA.ficha('espada_longa')"), fp = ev("BIBLIOTECA.ficha('pocao')"), fb = ev("BIBLIOTECA.ficha('badalo')");
conf(fa && fa.numeros.some(([r, v]) => r === 'Dano' && /1d8/.test(v) && /cortante/.test(v) && /1d10/.test(v)) && /15 po/.test(fa.preco) && fa.onde.join(' ').includes('Forja Imperial') && /Equipamento inicial: .*Guerreiro/.test(fa.onde.join(' ')), 'mestre, espada longa: dano 1d8 cortante (1d10 com as duas mãos), 15 po, lojas e equipamento inicial');
conf(fp && fp.numeros.some(([r, v]) => r === 'Cura' && v.startsWith('2d4+2')) && /corpos/.test(fp.onde.join(' ')), 'mestre, poção: cura 2d4+2 e "às vezes nos corpos"');
conf(fb && /Cena «[^»]+»/.test(fb.onde.join(' ')) && /missão/.test(fb.onde.join(' ')), 'mestre, badalo: as cenas e a missão que o dão (varredura do fx do conteúdo)');
const semFonte = ids.filter(id => (ev(`BIBLIOTECA.ficha(${q(id)})`).onde || []).join(' ') === 'Achado pelo caminho.');
console.log(`      sem fonte conhecida ("achado pelo caminho"): ${semFonte.length ? semFonte.join(', ') : 'nenhum'}`);
ev("UI.modais = []; BIBLIOTECA.st = { aba: 'itens', tipo: 'todos', magico: 0, venda: 0, busca: '', sel: null, previa: null };");
html = ev('BIBLIOTECA.html()');
conf(!html.includes('Ainda não encontrado') && html.includes(`<b>${ids.length}</b> itens`) && /bib-selo/.test(html), 'na lista do mestre não há item oculto, e o selo "Mestre" aparece na janela');
ev("BIBLIOTECA.st.busca = 'lâmina';");
html = ev('BIBLIOTECA.html()');
conf(html.includes('Lâmina do Juramento') && !html.includes('>Adaga<'), 'busca pelo nome (sem acento e sem caixa)');
ev("BIBLIOTECA.st = { aba: 'itens', tipo: 'armadura', magico: 0, venda: 1, busca: '', sel: null, previa: null };");
html = ev('BIBLIOTECA.html()');
conf(html.includes('Cota de Malha') && !html.includes('Espada Longa') && /data-a="bib_venda"/.test(html), 'mestre: filtros por tipo e "só à venda"');
ev("BIBLIOTECA.st = { aba: 'itens', tipo: 'todos', magico: 1, venda: 0, busca: '', sel: null, previa: null };");
html = ev('BIBLIOTECA.html()');
conf(html.includes('Lâmina do Juramento') && !html.includes('>Espada Longa<'), 'filtro "só mágicos"');
if (ev("typeof MASCATE !== 'undefined'")) {
  conf(ev("BIBLIOTECA.mascate('pocao') && BIBLIOTECA.ficha('pocao').onde.join(' ').includes('mascate')") && !ev("BIBLIOTECA.mascate('perola_lira')"), 'mestre, onde se encontra: "às vezes com um mascate da estrada" quando o MASCATE pode vender');
}
ev('MESTRE.sair();');
conf(!ev("BIBLIOTECA.visivel('perola_lira')") && ev("BIBLIOTECA.ficha('badalo')").forcas && !('preco' in ev("BIBLIOTECA.ficha('badalo')")), 'desligado o modo, volta a visão de jogador');

/* ---------- 6. sem DOM ---------- */
const nu = vm.createContext({ console, Math, JSON, Date });
let semDom = true;
try {
  vm.runInContext(`const SRD = { itens: { adaga: { n: 'Adaga', k: 'arma', d: '1d4', t: 'perf', p: [], $: 2 } }, dano: { perf: 'perfurante' }, pericias: {}, cond: {}, atr: {} }; const UI = { modais: [], posRender: [], modal(m) { this.modais.push(m); m.html(); }, render() {} }; const ACOES = {}; let G = { herois: [{ mochila: { adaga: 1 } }], vistos: {} };`, nu);
  vm.runInContext(fs.readFileSync(path.join(RAIZ, 'js', 'acervo_itens.js'), 'utf8'), nu, { filename: 'js/acervo_itens.js' });
  vm.runInContext(fs.readFileSync(path.join(RAIZ, 'js', 'biblioteca.js'), 'utf8'), nu, { filename: 'js/biblioteca.js' });
  const r = vm.runInContext("[ITENS_IMG.html('adaga', 'p'), ITENS_IMG.de('adaga') && ITENS_IMG.de('adaga').src, BIBLIOTECA.ver('adaga'), (ACOES.biblioteca_item('adaga'), UI.modais.length), BIBLIOTECA.html().length > 100, (BIBLIOTECA.aposRender(), BIBLIOTECA.buscar('ad'), BIBLIOTECA.visivel('adaga'))]", nu);
  semDom = typeof r[0] === 'string' && r[0].includes('item-img-p') && !!r[1] && r[2] === 1 && r[3] === 1 && r[4] && r[5] === true;
} catch (e) { semDom = false; console.log('      ' + String(e.stack).split('\n').slice(0, 3).join(' | ')); }
conf(semDom, 'ITENS_IMG e BIBLIOTECA funcionam sem DOM, sem MESTRE e sem BESTIARIO');

console.log(erros ? `\n${erros} falha(s).` : `\nOK — biblioteca com ${ids.length} itens, ${proprios.length} com imagem própria e ${herdados.length} herdando; num jogo novo o jogador vê ${visIni.length} e o mestre todos.`);
process.exit(erros ? 1 : 0);
