# -*- coding: utf-8 -*-
"""Cobertura do acervo planejado (escolhas.py): faixas por contexto e, nos contextos regionais, por reino.
Marca com * as que ainda não foram processadas (sem medidas). Sem rede.
Uso: py -3 -I tools/musica/cobertura.py"""
import json
import os
import sys

sys.stdout.reconfigure(encoding='utf-8')
AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, AQUI)
import escolhas as E

M = json.load(open(os.path.join(AQUI, 'medidas.json'), encoding='utf-8'))
CTX = ['explorar', 'cidade', 'taverna', 'conversa', 'viagem', 'masmorra', 'descanso', 'combate', 'combate_duro', 'combate_perdendo', 'vitoria', 'derrota',
       'menu', 'luto', 'pilares', 'epilogo', 'epilogo_retorno', 'epilogo_trombeta', 'epilogo_leao', 'epilogo_juizo', 'epilogo_mundo_novo']
REINOS = ['bruma', 'ferro', 'memoria', 'vida', 'jade', 'veu', 'limiar']
feita = lambda f: (f.get('arquivo_de') or f['id']) in M
for c in CTX:
    fs = [f for f in E.FAIXAS if c in f['contextos']]
    pr = sum(1 for f in fs if feita(f))
    linha = '%-20s %3d (%d prontas)' % (c, len(fs), pr)
    if c in ('explorar', 'cidade', 'taverna', 'viagem', 'combate', 'conversa', 'masmorra', 'descanso', 'luto'):
        linha += '  | ' + ' '.join('%s %d' % (r, sum(1 for f in fs if r in (f.get('reinos') or []))) for r in REINOS) + ' univ %d' % sum(1 for f in fs if not f.get('reinos'))
    print(linha)
ids = [f['id'] for f in E.FAIXAS]
dup = sorted({i for i in ids if ids.count(i) > 1})
print('faixas', len(ids), 'duplicadas', dup)
