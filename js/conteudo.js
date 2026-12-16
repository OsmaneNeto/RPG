/* Crônicas de Vaelmor — registro de conteúdo narrativo.
   Todos os arquivos de história usam estas funções. O formato está documentado em docs/CONTEUDO.md. */
'use strict';

const C = {
  cenas: {}, acoes: {}, chegadas: {}, missoes: {}, eventos: [], pnjs: {}, rumores: [], gatilhos: [], finais: {},
  monstrosNovos: {}, itensNovos: {}, efeitosNovos: {}, erros: [], origem: '',

  VINCULOS: ['cinzas', 'divida', 'vila', 'irmao', 'vinganca', 'mestre', 'carta', 'nome', 'amor', 'familia'],
  FACCOES: { ferro: 'Império de Ferro', vida: 'Império Verdejante', memoria: 'Império da Memória', veu: 'Império do Véu', sino: 'Ordem do Último Sino', povo: 'O povo comum', igreja: 'Fé da Morte Una' },
  ASPECTOS: { guerra: 'Guerra', inverno: 'Inverno', traicao: 'Traição', fome: 'Fome', peste: 'Peste', velhice: 'Velhice', cinza: 'Cinza', desalento: 'Desalento', mare: 'Maré', esquecimento: 'Esquecimento' },
  ESTADOS_ASP: ['vivo', 'destruido', 'acolhido', 'poupado'],
  IMPERIOS: { ferro: 'Ferro (a Lei)', vida: 'Seiva (a Vida)', memoria: 'Espelhos (a Memória)', veu: 'Coral (o Véu)' },
  ESTADOS_IMP: ['reina', 'morto', 'coroado', 'reformado', 'aliado'],

  _dup(mapa, id, tipo) {
    if (mapa[id]) this.erros.push(`${tipo} duplicado: ${id} (${this.origem})`);
  },
  cena(id, def) { this._dup(this.cenas, id, 'cena'); def.id = id; def.origem = this.origem; this.cenas[id] = def; return id; },
  acao(loc, def) { (this.acoes[loc] = this.acoes[loc] || []).push(Object.assign({ origem: this.origem }, def)); },
  chegada(loc, def) { (this.chegadas[loc] = this.chegadas[loc] || []).push(Object.assign({ origem: this.origem }, def)); },
  missao(id, def) { this._dup(this.missoes, id, 'missão'); def.id = id; def.origem = this.origem; this.missoes[id] = def; },
  evento(def) { def.origem = this.origem; this.eventos.push(def); },
  pnj(id, def) { this._dup(this.pnjs, id, 'pnj'); def.id = id; this.pnjs[id] = def; },
  rumor(def) { def.origem = this.origem; this.rumores.push(def); },
  gatilho(def) { def.origem = this.origem; this.gatilhos.push(def); },
  final(id, def) { this._dup(this.finais, id, 'final'); def.id = id; this.finais[id] = def; },
  monstro(id, def) { this._dup(this.monstrosNovos, id, 'monstro'); if (typeof BEST !== 'undefined') { if (BEST[id]) this.erros.push(`monstro já existe no bestiário: ${id}`); BEST[id] = def; } this.monstrosNovos[id] = def; },
  item(id, def) { this._dup(this.itensNovos, id, 'item'); if (typeof SRD !== 'undefined') { if (SRD.itens[id]) this.erros.push(`item já existe: ${id}`); SRD.itens[id] = def; } this.itensNovos[id] = def; },
  efeito(id, def) { this._dup(this.efeitosNovos, id, 'efeito'); if (typeof SRD !== 'undefined') { if (SRD.efeitos[id]) this.erros.push(`efeito já existe: ${id}`); SRD.efeitos[id] = def; } this.efeitosNovos[id] = def; },
  arquivo(nome) { this.origem = nome; }
};
