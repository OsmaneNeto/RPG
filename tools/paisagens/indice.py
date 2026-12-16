# -*- coding: utf-8 -*-
"""Imprime o índice de um lote já explorado (DL/lotes/<lote>.json), com o título completo
(no Cleveland: cma:<id> e o título da obra).
Uso: py -3 -I tools/paisagens/indice.py <lote> [<lote> ...]"""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib_paisagens as L  # noqa: E402

sys.stdout.reconfigure(encoding='utf-8')
for lote in sys.argv[1:]:
    arq = os.path.join(L.LOTES, lote + '.json')
    if not os.path.exists(arq):
        print('(lote %s ainda não existe)' % lote)
        continue
    print('=== %s' % lote)
    for i in json.load(open(arq, encoding='utf-8')):
        t = i['titulo']
        if t.startswith(('cma:', 'aic:')):
            v = (L.cma_info(t) if t.startswith('cma:') else L.aic_info(t)) or {}
            nome = '%s  %s' % (t, (v.get('obra_original') or '')[:70])
        else:
            nome = t[5:]
        print('%3d %5dx%-5d %s | %s' % (i['i'], i['w'] or 0, i['h'] or 0, nome, (i['autor'] or '')[:28]))
