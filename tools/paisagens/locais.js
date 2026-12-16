// Lista os ids de LOCAIS (com região e tipo) que contêm algum dos termos dados. Uso: node tools/paisagens/locais.js termo1 termo2 ...
const { carregarJogo } = require('../sonda');
const J = carregarJogo({ mudo: true });
const termos = process.argv.slice(2);
const todos = J.ev('Object.entries(LOCAIS).map(([id, l]) => [id, l.reg || l.regiao || "", l.tipo || "", l.nome || ""])');
for (const [id, reg, tipo, nome] of todos) {
  const txt = (id + ' ' + nome).toLowerCase();
  if (!termos.length || termos.some(t => txt.includes(t.toLowerCase()))) console.log(id.padEnd(28), String(reg).padEnd(16), String(tipo).padEnd(12), nome);
}
