# -*- coding: utf-8 -*-
"""Lista os ids de BEST ainda sem retrato nas escolhas (antes de montar): py -3 -I tools/acervo/faltam.py"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import montar as M  # noqa: E402

sys.stdout.reconfigure(encoding='utf-8')
itens = M.carregar_escolhas()
tem_r = set()
tem_f = set()
for it in itens:
    if it['tipo'] == 'retrato':
        tem_r.update(it.get('m', []))
    if it['tipo'] == 'figura':
        tem_f.update(it.get('m', []))
best = M.bestiario()
sem = ('serafim', 'ser_canta', 'ser_ve', 'ser_devora')
fr = [(k, n, t, c) for k, n, t, c in best if k not in tem_r and k not in sem]
print('sem retrato: %d' % len(fr))
for k, n, t, c in fr:
    print('  %s%s | %s | %s' % ('*' if c else ' ', k, n, t))
