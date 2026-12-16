# -*- coding: utf-8 -*-
"""Resumo do manifesto: arquivos e ids por fonte, licencas, total em MB, validacao basica."""
import json
import os
import sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib_cc0 as L

man = L.ler_manifesto()
A = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'alvos.json'), encoding='utf-8'))
validos = {a['id'] for a in A['alvos']}
por_fonte, ids_fonte, lic = {}, {}, {}
problemas = []
for m in man:
    f = m['acervo']
    por_fonte[f] = por_fonte.get(f, 0) + 1
    ids_fonte.setdefault(f, set()).update(m['ids_sugeridos'])
    lic[m['licenca']] = lic.get(m['licenca'], 0) + 1
    arq = os.path.join(L.RAIZ, *m['arquivo'].split('/'))
    if not os.path.exists(arq):
        problemas.append('falta arquivo ' + m['arquivo'])
    else:
        with open(arq, 'rb') as h:
            if not L.tipo_imagem(h.read(16)):
                problemas.append('nao e imagem ' + m['arquivo'])
    for k in ('arquivo', 'ids_sugeridos', 'titulo', 'autor', 'ano', 'licenca', 'fonte', 'prova', 'observacao'):
        if k not in m or m[k] in (None, '', []):
            if k != 'ano':
                problemas.append('campo vazio %s em %s' % (k, m['arquivo']))
    for i in m['ids_sugeridos']:
        if i not in validos:
            problemas.append('id inexistente %s em %s' % (i, m['arquivo']))
    if not m['arquivo'].isascii() or ' ' in m['arquivo']:
        problemas.append('nome nao ASCII/espaco ' + m['arquivo'])
print('arquivos:', len(man))
for f in sorted(por_fonte, key=lambda x: -por_fonte[x]):
    print('  %-48s %3d arquivos, %3d ids' % (f, por_fonte[f], len(ids_fonte[f])))
print('licencas:', lic)
todos = set().union(*ids_fonte.values()) if ids_fonte else set()
print('ids distintos cobertos:', len(todos))
print('problemas:', problemas or 'nenhum')
