# -*- coding: utf-8 -*-
"""Mostra, sem rede, o que já está no cache das buscas de um lote do buscas.py (as que a API respondeu).
Uso: py -3 -I tools/musica/buscas_cache.py <lote> [regex de licença a esconder]"""
import hashlib
import json
import os
import re
import sys

sys.stdout.reconfigure(encoding='utf-8')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib_musica as L
import buscas

LOTES = buscas.LOTES
esconde = re.compile(sys.argv[2] if len(sys.argv) > 2 else r'BY-SA|GFDL|FAL|^\?$', re.I)


def arq_cache(nome):
    h = re.sub(r'[^A-Za-z0-9_.-]+', '_', nome)[:80] + '_' + hashlib.md5(nome.encode('utf-8')).hexdigest()[:8]
    return os.path.join(L.META, h + '.json')


def info_cache(t):
    h = 'info_' + t
    a = os.path.join(L.META, re.sub(r'[^A-Za-z0-9_.-]+', '_', h)[:80] + '_' + hashlib.md5(h.encode('utf-8')).hexdigest()[:8] + '.json')
    if os.path.exists(a):
        with open(a, encoding='utf-8') as f:
            return json.load(f)
    return None


for q in LOTES[sys.argv[1]]:
    a = arq_cache('busca_' + q + ' filetype:audio')
    if not os.path.exists(a):
        print('==== %s (sem cache)' % q)
        continue
    with open(a, encoding='utf-8') as f:
        ts = json.load(f)
    print('==== %s (%d)' % (q, len(ts)))
    for t in ts:
        if t.startswith('File:LL-'):
            continue
        v = info_cache(t) or {}
        lic = v.get('LicenseShortName') or '?'
        d = v.get('duracao')
        if esconde.search(lic) or (d is not None and d < 40):
            continue
        print('%-14s %6s %6.1fMB  %s | %s' % (lic[:14], ('%d:%02d' % (d // 60, d % 60)) if d else '?', (v.get('bytes') or 0) / 1048576, t[5:][:120], (v.get('Artist') or '')[:50]))
