// Conta nos de cena por numero de opcoes, por arquivo de conteudo.
const fs = require('fs'), vm = require('vm'), path = require('path');
const raiz = path.join(__dirname, '..');
const ctx = { console, Math, JSON, Object, Array, String, Number, Set, Map };
vm.createContext(ctx);
const base = ['srd', 'bestiario', 'mundo', 'conteudo'];
for (const b of base) vm.runInContext(fs.readFileSync(path.join(raiz, 'js', b + '.js'), 'utf8').replace(/^const /gm, 'var '), ctx, { filename: b });
const arqs = fs.readdirSync(path.join(raiz, 'js')).filter(f => /^(historia|imperios|aspectos|secundarias_sul|secundarias_norte|pessoais|eventos)(_\d+)?\.js$/.test(f));
const tot = {};
for (const f of arqs) {
  const antes = new Set(Object.keys(ctx.C.cenas));
  try { vm.runInContext(fs.readFileSync(path.join(raiz, 'js', f), 'utf8'), ctx, { filename: f }); } catch (e) { console.log('ERRO', f, e.message); continue; }
  const r = { zero: 0, um: 0, mais: 0 };
  for (const id of Object.keys(ctx.C.cenas)) if (!antes.has(id)) for (const no of Object.values(ctx.C.cenas[id].nos || {})) { const n = (no.op || []).length; if (n === 0) r.zero++; else if (n === 1) r.um++; else r.mais++; }
  console.log(f.padEnd(28), 'sem opcao', String(r.zero).padStart(4), ' uma', String(r.um).padStart(4), ' duas+', String(r.mais).padStart(4));
}
