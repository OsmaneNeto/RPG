# -*- coding: utf-8 -*-
"""Reconfere a licenca de todos os itens do manifesto vindos do Commons (wikitexto da pagina do arquivo).
Itens com CC-BY/GFDL na pagina (ex.: Licensed-PD-Art com foto em CC-BY) ou sem template PD/CC0 saem do
manifesto, o arquivo e apagado e o motivo vai para DL/rejeitados.json.
Uso: py -3 -I tools/cc0/reconferir.py [--so-listar]"""
import json
import os
import sys
import urllib.parse

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib_cc0 as L
import finalizar as FZ

so_listar = '--so-listar' in sys.argv
man = L.ler_manifesto()
fica, sai = [], []
for m in man:
    if 'commons.wikimedia.org/wiki/' not in m['fonte']:
        fica.append(m)
        continue
    titulo = urllib.parse.unquote(m['fonte'].split('/wiki/', 1)[1]).replace('_', ' ')
    tpl, ruim = FZ.wikitext_licenca(titulo)
    if ruim or not tpl:
        motivo = ('licenca duvidosa: {{%s}}' % '}} {{'.join(ruim[:3])) if ruim else 'sem template PD/CC0 no wikitexto'
        print('SAI', m['arquivo'], '-', motivo)
        sai.append({'nome': m['arquivo'], 'pagina': m['fonte'], 'motivo': motivo})
        continue
    if 'wikitexto da pagina' not in m['prova']:
        m['prova'] = m['prova'].split(' | ')[0] + ' | wikitexto da pagina: {{' + '}} {{'.join(tpl[:4]) + '}}'
    fica.append(m)
print('ficam %d, saem %d' % (len(fica), len(sai)))
if not so_listar and sai:
    for s in sai:
        f = os.path.join(L.RAIZ, *s['nome'].split('/'))
        if os.path.exists(f):
            os.remove(f)
    L.gravar_manifesto(fica)
    rj = os.path.join(L.DL, 'rejeitados.json')
    ant = json.load(open(rj, encoding='utf-8')) if os.path.exists(rj) else []
    json.dump(ant + sai, open(rj, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
elif not so_listar:
    L.gravar_manifesto(fica)
