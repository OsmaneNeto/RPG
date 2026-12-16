const vm = require('vm'), fs = require('fs');
const c = vm.createContext({ console });
vm.runInContext(fs.readFileSync('js/mundo.js', 'utf8'), c);
vm.runInContext(`
  var R = ESTRADAS.filter(e => !(e[3] && e[3].mar)).map(([a, b, d]) => d / Math.hypot(LOCAIS[a].x - LOCAIS[b].x, LOCAIS[a].y - LOCAIS[b].y)).sort((a, b) => a - b);
  console.log('estradas', R.length, 'min', R[0].toFixed(1), 'mediana', R[Math.floor(R.length / 2)].toFixed(1), 'max', R[R.length - 1].toFixed(1));
`, c);
