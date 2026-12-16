# -*- coding: utf-8 -*-
"""Cobertura do manifesto CC0 contra os alvos (tools/cc0/alvos.json, gerado por alvos.js).
Mostra: ids cobertos, chefes com menos de 2 candidatas, ids sem nada (por prioridade) e o total em MB."""
import json
import os
import sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib_cc0 as L

A = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'alvos.json'), encoding='utf-8'))
man = L.ler_manifesto()
conta = {}
for m in man:
    for i in m['ids_sugeridos']:
        conta[i] = conta.get(i, 0) + 1
excl = lambda a: a['id'] == 'serafim' or a['id'].startswith('ser_')
iniciais = {'brumafunda', 'vale_putrido'}
alvos = [a for a in A['alvos'] if not excl(a)]
desconhecidos = sorted(set(conta) - {a['id'] for a in A['alvos']})
p1 = [a for a in alvos if set(a['regs']) & iniciais]
p2 = [a for a in alvos if a['chefe'] and a not in p1]
p3 = [a for a in alvos if a not in p1 and a not in p2]
humanos = lambda a: a['tipo'] == 'humanoide'
print('candidatas no manifesto: %d arquivos' % len(man))
for nome, grupo, meta in (('P1 iniciais', p1, 1), ('P2 chefes', p2, 2), ('P3 resto', p3, 1)):
    cob = [a for a in grupo if conta.get(a['id'], 0) >= meta]
    falta = [a for a in grupo if conta.get(a['id'], 0) < meta]
    print('%s: %d/%d com meta (%d+)' % (nome, len(cob), len(grupo), meta))
    nh = [a['id'] + ('(%d)' % conta.get(a['id'], 0) if meta > 1 else '') for a in falta if not humanos(a)]
    hu = [a['id'] + ('(%d)' % conta.get(a['id'], 0) if meta > 1 else '') for a in falta if humanos(a)]
    print('   faltam (monstros): ' + ', '.join(nh))
    print('   faltam (humanos):  ' + ', '.join(hu))
print('ids com alguma candidata: %d de %d' % (len([a for a in alvos if conta.get(a['id'])]), len(alvos)))
if desconhecidos:
    print('ATENCAO ids que nao existem em BEST:', desconhecidos)
tot = sum(os.path.getsize(os.path.join(L.SAIDA, f)) for f in os.listdir(L.SAIDA)) if os.path.isdir(L.SAIDA) else 0
print('pasta assets/acervo_cc0: %d arquivos, %.1f MB' % (len(os.listdir(L.SAIDA)), tot / 1048576))
orf = set(os.listdir(L.SAIDA)) - {m['arquivo'].split('/')[-1] for m in man}
if orf:
    print('ATENCAO arquivos fora do manifesto:', sorted(orf))
