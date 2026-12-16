# -*- coding: utf-8 -*-
"""Confere uma lista de títulos do Kevin MacLeod no catálogo do incompetech (existe? duração, ano, instrumentos).
Uso: py -3 -I tools/musica/km_ver.py "<título>" ["<título>"...]   ou   --escolhas (as faixas km= do escolhas.py)"""
import os
import sys

sys.stdout.reconfigure(encoding='utf-8')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import incompetech as KM

ts = sys.argv[1:]
if ts == ['--escolhas']:
    import escolhas as E
    ts = [f['km'] for f in E.FAIXAS if f.get('km')]
for t in ts:
    p = KM.acha(t)
    if not p:
        print('NAO ACHOU  %s' % t)
        continue
    print('%-38s %s %s %-12s | %s | %s' % (p['title'][:38], p.get('length', '')[3:], (p.get('uploaded') or '')[:4], p.get('isrc'), (p.get('instruments') or '')[:60], (p.get('feel') or '')[:40]))
