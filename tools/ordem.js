/* Ordem de carga dos scripts do jogo, num lugar só (montar.js, smoke.js e validar.js usam).
   Arquivos opcionais entram só se existirem. Partes grandes (_2, _3...) vêm logo depois da primeira. */
'use strict';
const fs = require('fs');
const path = require('path');

const RAIZ = path.resolve(__dirname, '..');
const JS = path.join(RAIZ, 'js');
const existe = n => fs.existsSync(path.join(JS, n + '.js'));
const base = f => path.basename(f, '.js').replace(/_\d+$/, '');
const num = f => { const m = path.basename(f, '.js').match(/_(\d+)$/); return m ? +m[1] : 1; };
/* um nome e as suas partes numeradas, em ordem */
function partes(nome) {
  return fs.readdirSync(JS).filter(f => f.endsWith('.js') && base(f) === nome).sort((a, b) => num(a) - num(b)).map(f => path.basename(f, '.js'));
}

/* guia_arco (o arco da Guia) vem por último: as chegadas e ações dele entram no fim das listas de cada lugar (os
   índices dos outros arquivos, guardados nos saves, não mudam) e o gatilho da revelação vem depois do de ser_queda */
const CONTEUDO = ['historia', 'imperios', 'aspectos', 'secundarias_sul', 'secundarias_norte', 'pessoais', 'eventos', 'lugares', 'chefes', 'guia_arco', 'martires'];
/* martires (os Mártires da Alva) também vem depois, pelo mesmo motivo; quem usar MARTIRES na carga vem depois dele */
/* dados que o conteúdo usa */
const DADOS = ['srd', 'bestiario', 'mundo', 'culturas', 'comarcas', 'conteudo'];
const MOTOR = ['motor', 'combate', 'gerador', 'criacao', 'ui', 'ui2'];
/* módulos de interface e sistemas, depois do motor */
/* acervo_itens (js/acervo_itens.js, gerado por tools/itens/montar.py): as imagens dos itens e ITENS_IMG, logo depois do
   acervo; mestre (js/mestre.js): o Modo do mestre, que a Biblioteca consulta; biblioteca (js/biblioteca.js, os itens, e
   js/biblioteca_2.js, o Bestiário): depois do bolso (embrulha LOJA.abrir e darItem) */
const MODULOS = ['acervo', 'acervo_itens', 'mapa','dados3d', 'fundos', 'paisagens', 'ambiente', 'gravura', 'retratos', 'ermos', 'dialogo', 'mesa', 'bolso', 'mestre', 'biblioteca', 'prologo','dados_jogo', 'arte_titulo', 'missoes_ui', 'improviso', 'necromante', 'aprimoramentos', 'imagens', 'recorte', 'palco', 'musica_acervo', 'trilha', 'menestrel', 'arrastar', 'guia', 'serafim', 'juizo', 'mascate', 'materiais', 'acervo_materiais', 'forja', 'guarda', 'desfazer', 'rede', 'rede_mesa'];
/* materiais, acervo_materiais e forja (js/materiais.js, js/acervo_materiais.js, js/forja.js e js/forja_2.js): os
   materiais de forja, as imagens deles e a Forja; depois do mascate (embrulham SAQUE, MASCATE.gerarEstoque, a
   Biblioteca, UI.htmlLocal, Salvar.abrir e o combate) e antes da guarda. */
/* aprimoramentos (js/aprimoramentos.js): o que faltava do SRD até o 10º nível e os aprimoramentos dos níveis 3, 6 e 9;
   logo depois da necromante (lê NEC) e antes da guarda (que embrulha a subida de nível). */
/* guarda (js/guarda.js): os saves no IndexedDB, os pontos de restauração e o save automático; embrulha o fim da
   luta, da cena, da viagem, o nível, o descanso e a compra, então vem depois deles (o mascate embrulha VIAGEM.chegar
   antes). desfazer (js/desfazer.js): o "↶ desfazer" do clique sem querer. rede e rede_mesa (js/rede*.js e
   js/rede_mesa*.js): a mesa online; os embrulhos dela só entram quando a mesa abre. */
/* módulos que também registram cenas (C.cena): carregam com os módulos, depois do motor, da Guia, dos Mártires e do
   Seraphim, mas o validador os lê como conteúdo. juizo (js/juizo*.js): o fim pelo caminho do Seraphim.
   mascate (js/mascate*.js): Fardel, o mascate da estrada; fica por último porque embrulha VIAGEM.parada,
   VIAGEM.chegar, ESTRADA.acampar e FLUXO.depoisDeCena, e registra a loja LOJAS.mc_fardo (não acrescenta ação nem
   chegada a lugar nenhum, então não mexe nos índices guardados nos saves) */
const CONTEUDO_MODULOS = ['juizo', 'mascate'];

/* as partes extras do bestiário (bestiario_2...) acrescentam encontros às tabelas de REGIOES,
   então entram logo depois do mundo e das partes dele */
function base_() {
  const out = [];
  for (const n of DADOS) {
    const ps = partes(n);
    if (n === 'bestiario') { out.push(...ps.slice(0, 1)); continue; }
    out.push(...ps);
    if (n === 'mundo') out.push(...partes('bestiario').slice(1));
  }
  return out;
}
function conteudo() { return CONTEUDO.flatMap(partes); }
function motor() { return MOTOR.filter(existe); }
/* o mapa novo (js/mapa.js) só entra depois que o antigo sair do ui2.js (os dois declaram const MAPA) */
const mapaAntigo = () => existe('ui2') && fs.readFileSync(path.join(JS, 'ui2.js'), 'utf8').includes('const MAPA = {');
function modulos() { return MODULOS.filter(n => !(n === 'mapa' && mapaAntigo())).flatMap(partes); }

/* motor de ambientes (docs/MUNDO.md): o núcleo logo depois dos dados base, e o conteúdo autoral
   (js/amb_<reino>*.js, só chamadas a AMB.registrar) logo depois dele, antes de todo o conteúdo de cenas */
const AMB_NUCLEO = 'mundo_nucleo';
function ambientes() {
  if (!existe(AMB_NUCLEO)) return [];
  const amb = fs.readdirSync(JS).filter(f => /^amb_[a-z0-9_]+\.js$/.test(f)).map(f => path.basename(f, '.js'))
    .sort((a, b) => (base(a) < base(b) ? -1 : base(a) > base(b) ? 1 : num(a) - num(b)));
  return [AMB_NUCLEO, ...amb];
}
/* fontes e políticas, adaptadores e a raiz de composição: depois dos módulos de UI, nesta ordem */
const AMB_COMPOSICAO = ['mundo_fontes', 'mundo_adapt', 'mundo_raiz'];
function composicao() { return existe(AMB_NUCLEO) ? AMB_COMPOSICAO.filter(existe) : []; }

function todos() { return [...base_(), ...ambientes(), ...conteudo(), ...motor(), ...modulos(), ...composicao()]; }

module.exports = { RAIZ, JS, CONTEUDO, CONTEUDO_MODULOS, base: base_, ambientes, conteudo, motor, modulos, composicao, todos, partes, nomeBase: base, AMB_NUCLEO, AMB_COMPOSICAO };
