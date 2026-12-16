# -*- coding: utf-8 -*-
"""Mostra a referência de uma candidata numerada de uma folha: py -3 -I tools/materiais/ref.py <folha> <n> [<folha> <n> ...]"""
import json
import os
import sys

AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, AQUI)
import lib_mat as M  # noqa: E402

sys.stdout.reconfigure(encoding='utf-8', errors='replace')
a = sys.argv[1:]
for k in range(0, len(a) - 1, 2):
    with open(os.path.join(M.L.FOLHAS, a[k] + '.json'), encoding='utf-8') as f:
        i = json.load(f).get(a[k + 1]) or {}
    print("%-20s %3s  '%s'  | %s | %s" % (a[k], a[k + 1], i.get('ref'), (i.get('titulo') or '')[:70], i.get('licenca')))
