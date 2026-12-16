# -*- coding: utf-8 -*-
"""Limpa restos de marcacao do Commons (QS:..., 'title', 'label') em titulo, autor e ano do manifesto."""
import os
import re
import sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib_cc0 as L


def limpa(s):
    s = s or ''
    s = re.split(r'\s*\b(?:title|label|date)?\s*QS:', s)[0]
    s = re.sub(r'\s+(?:title|label)$', '', s)
    return re.sub(r'\s+', ' ', s).strip(' ;,')


man = L.ler_manifesto()
mud = 0
for m in man:
    for k in ('titulo', 'autor', 'ano'):
        v = limpa(m.get(k, ''))
        if v != m.get(k):
            m[k] = v
            mud += 1
    if not m['autor']:
        m['autor'] = 'Autor desconhecido'
L.gravar_manifesto(man)
print('campos limpos:', mud)
