# -*- coding: utf-8 -*-
"""Mostra metadados e o veredito de licença de arquivos (para depurar o filtro).
Uso: py -3 -I tools/paisagens/ver_meta.py "q:<busca>" "File:<titulo>" ..."""
import os
import sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib_paisagens as L  # noqa: E402
sys.stdout.reconfigure(encoding='utf-8')
ts = []
for a in sys.argv[1:]:
    if a.startswith('q:'):
        ts += L.busca(a[2:], limite=20)
    elif a.startswith('c:'):
        ts += L.categoria(a[2:])
    else:
        ts.append(a if a.startswith('File:') else 'File:' + a)
m = L.info(ts)
for t in ts:
    v = m.get(t)
    if not v:
        print('SEM', t)
        continue
    print(L.licenca(v), v['w'], v['h'], v['mime'], '|', v['licenca'], '|', v['predef'], '|', t[5:80])
