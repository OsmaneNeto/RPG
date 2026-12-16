# -*- coding: utf-8 -*-
"""Teste em lote de recorte de figura a partir dos índices de um lote:
  py -3 -I tools/acervo/testar_lote.py <lote> <idx,idx,...> [k=v ...]
Grava em vaelmor_dl/teste_fig/<lote>_<idx>.png (substitui) e faz a folha de conferência."""
import json
import os
import subprocess
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib_acervo as L  # noqa: E402
import montar as M  # noqa: E402
import processar as P  # noqa: E402

sys.stdout.reconfigure(encoding='utf-8')
OUT = os.path.join(L.DL, 'teste_fig')
os.makedirs(OUT, exist_ok=True)
a = sys.argv[1:]
lote, idxs = a[0], [int(x) for x in a[1].split(',')]
op = {}
for x in a[2:]:
    k, v = x.split('=', 1)
    try:
        v = json.loads(v)
    except Exception:
        pass
    op[k] = v
with open(os.path.join(L.DL, 'lotes', lote + '.json'), encoding='utf-8') as f:
    itens = json.load(f)
for f in os.listdir(OUT):
    os.remove(os.path.join(OUT, f))
for i in idxs:
    ref = itens[i]['ref']
    try:
        inf = M.info_de(ref)
        it = {'tipo': 'figura', 'ref': ref, 'crop': None, 'arq': 'x.png'}
        src = M.baixar_fonte(it, inf)
        r = P.figura(src, None, os.path.join(OUT, '%s_%03d.png' % (lote, i)), **op)
        print(i, r)
    except Exception as e:
        print(i, 'ERRO', e)
subprocess.run([sys.executable, '-I', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'ver.py'), os.path.join(OUT, '*.png'), '6', '360', 'escuro'])
