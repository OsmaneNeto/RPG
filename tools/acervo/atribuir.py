# -*- coding: utf-8 -*-
"""Distribui os retratos dos pools (tools/acervo/pools/*.json) entre os PNJs nomeados e a gente comum
do diálogo, e grava tools/acervo/escolhas_gente.py (gerado; não editar à mão).

  py -3 -I tools/acervo/atribuir.py

Regras: o gênero tem de bater; o reino (estilo de arte) da região vem primeiro; depois a idade e o papel.
Cada PNJ recebe, enquanto der, um retrato que ninguém mais usa. A gente comum recebe por reino, gênero e
idade os retratos que sobraram (e, se a célula ficar rala, também os dos PNJs).
PNJs com retrato próprio ficam em escolhas_pnjs.py (PNJ_MANUAL) e não entram aqui."""
import hashlib
import importlib.util
import json
import os
import subprocess
import sys

AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, AQUI)
import lib_acervo as L  # noqa: E402

REINO = {'brumafunda': 'marca', 'limiar': 'marca', 'vale_putrido': 'ferro', 'terra_magra': 'ferro', 'durnhal': 'ferro',
         'sahrim': 'memoria', 'cinzal': 'memoria', 'aelvarin': 'vida', 'planicie_rubra': 'vida', 'mares_cinzentas': 'veu',
         'ermo_branco': 'jade'}
REINOS = ['marca', 'ferro', 'memoria', 'vida', 'veu', 'jade']
IDADES = ['crianca', 'jovem', 'adulto', 'velho']
TAG_PAPEIS = {
    'sold': ['guarda', 'desertor', 'mercenario', 'coletor', 'carrasco', 'vigia_fogo', 'pedageiro'],
    'rel': ['sacerdote', 'peregrino', 'eremita', 'benzedeira', 'curandeiro', 'enfermeiro'],
    'nob': ['comerciante'],
    'pob': ['mendigo', 'refugiado', 'doente', 'vazio', 'condenado', 'bebado', 'viuva'],
    'rur': ['lavrador', 'moleiro', 'carroceiro', 'catador', 'coveiro', 'taverneiro'],
    'mar': ['pescador', 'barqueiro', 'contrabandista'],
    'art': ['ferreiro', 'artesao', 'mineiro'],
    'eru': ['copista', 'menestrel', 'curandeiro', 'guia'],
    'cri': ['salteador', 'contrabandista', 'condenado'],
}
PNJ_TAG = {'soldado': 'sold', 'inquisidor': 'sold', 'sacerdote': 'rel', 'freira': 'rel', 'nobre': 'nob', 'notavel': 'nob',
           'mendigo': 'pob', 'campones': 'rur', 'marujo': 'mar', 'ferreiro': 'art', 'artesao': 'art', 'mineiro': 'art',
           'erudito': 'eru', 'criminoso': 'cri', 'mercenario': 'sold', 'curandeiro': 'rel', 'coveiro': 'rur', 'catador': 'pob',
           'taverneiro': 'rur', 'mercador': 'nob', 'cacador': 'rur', 'peregrino': 'rel', 'sectario': 'rel'}


def reino_do_pool(nome):
    pre = nome.split('_')[0]
    if pre in REINOS:
        return pre, None
    if pre in REINO or nome.startswith(tuple(REINO)):
        reg = next(r for r in REINO if nome.startswith(r))
        return REINO[reg], reg
    return None, None


def tracos_pnjs():
    expr = ("JSON.stringify(Object.keys(C.pnjs).map(k => { const d = C.pnjs[k]; const t = RETRATOS._tracos({ nome: d.n, desc: d.desc });"
            " return [k, t.reg, t.gen, t.idade, t.papel, t.raca]; }))")
    r = subprocess.run(['node', os.path.join(L.RAIZ, 'tools', 'sonda.js'), expr], capture_output=True, cwd=L.RAIZ)
    return json.loads(r.stdout.decode('utf-8', 'replace').strip().splitlines()[-1])


def h(s):
    return int(hashlib.md5(s.encode('utf-8')).hexdigest(), 16)


def main():
    sys.stdout.reconfigure(encoding='utf-8')
    pools = []
    for f in sorted(os.listdir(os.path.join(AQUI, 'pools'))):
        if not f.endswith('.json'):
            continue
        rn, reg = reino_do_pool(f[:-5])
        with open(os.path.join(AQUI, 'pools', f), encoding='utf-8') as fp:
            for e in json.load(fp):
                e = dict(e)
                e['reino'], e['reg'], e['pool'] = rn, reg, f[:-5]
                e['id'] = e['ref'] + '#' + str(e.get('face', ''))
                pools.append(e)
    manual = {}
    arq_m = os.path.join(AQUI, 'escolhas_pnjs.py')
    if os.path.exists(arq_m):
        spec = importlib.util.spec_from_file_location('escolhas_pnjs', arq_m)
        mod = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(mod)
        manual = set(getattr(mod, 'PNJ_MANUAL', ()))
    uso = {}
    usado_por = {}
    for k, reg, g, idade, papel, raca in tracos_pnjs():
        if k in manual:
            continue
        rn = REINO.get(reg, 'marca')
        tag = PNJ_TAG.get(papel)
        ii = IDADES.index(idade) if idade in IDADES else 2

        def nota(e, mesmo_reino):
            if e['g'] != g:
                return None
            s = 0.0
            if e.get('reg') == reg:
                s += 3
            if mesmo_reino:
                s += 20
            d = abs(IDADES.index(e['idade']) - ii)
            s += {0: 6, 1: 2, 2: -3, 3: -6}[d]
            if tag and tag in e.get('tags', []):
                s += 2.5
            s -= 7 * uso.get(e['id'], 0)
            return s + (h(k + e['ref']) % 1000) / 1e4
        cands = [(nota(e, e['reino'] == rn), e) for e in pools]
        cands = [c for c in cands if c[0] is not None]
        if not cands:
            print('sem retrato para', k, reg, g, idade)
            continue
        s, e = max(cands, key=lambda c: c[0])
        uso[e['id']] = uso.get(e['id'], 0) + 1
        usado_por.setdefault(e['id'], []).append(k)
    # gente comum: células reino|g|idade e papel|g|*|reino
    cel = {}
    for e in pools:
        cel.setdefault((e['reino'], e['g'], e['idade']), []).append(e)
    chaves = {}
    for (rn, g, idade), es in cel.items():
        livres = [e for e in es if e['id'] not in usado_por]
        usar = livres if len(livres) >= 4 else es
        for e in usar:
            chaves.setdefault(e['id'], []).append('*|%s|%s|%s' % (g, idade, rn))
            chaves[e['id']].append('*|%s|%s|*' % (g, idade))  # reserva para reinos ainda sem retrato dessa idade
            if e.get('reg'):
                chaves[e['id']].append('*|%s|%s|%s' % (g, idade, e['reg']))
            for t in e.get('tags', []):
                chaves[e['id']].append('grupo:%s|%s|*|%s' % (t, g, rn))
                for pa in TAG_PAPEIS.get(t, []):
                    chaves[e['id']].append('%s|%s|*|%s' % (pa, g, rn))
    # crianças do diálogo: o papel 'crianca' só tem idade criança
    linhas = ['# -*- coding: utf-8 -*-', '"""GERADO por tools/acervo/atribuir.py a partir de tools/acervo/pools/. Não editar à mão."""', 'ITENS = [']
    n = 0
    for e in pools:
        p = sorted(usado_por.get(e['id'], []))
        g = sorted(set(chaves.get(e['id'], [])))
        if not p and not g:
            continue
        d = dict(tipo='retrato', arq='retratos/g_%s.jpg' % L.chave_de(e['ref'] + str(e.get('face', '')))[:10], ref=e['ref'], p=p, g=g)
        for k in ('modo', 'crop', 'vy', 'vx', 'face', 'zoom'):
            if e.get(k) is not None:
                v = e[k]
                if k == 'crop':
                    v = tuple(float(x) for x in (json.loads(v) if isinstance(v, str) else v))
                elif k in ('vy', 'vx', 'zoom'):
                    v = float(v)
                elif k == 'face':
                    v = int(v)
                d[k] = v
        linhas.append('    %r,' % d)
        n += 1
    linhas.append(']')
    with open(os.path.join(AQUI, 'escolhas_gente.py'), 'w', encoding='utf-8', newline='\n') as f:
        f.write('\n'.join(linhas) + '\n')
    rep = sum(1 for v in usado_por.values() if len(v) > 1)
    print('PNJs atribuídos: %d; retratos usados: %d (%d repetidos); itens gerados: %d' % (sum(len(v) for v in usado_por.values()), len(usado_por), rep, n))


if __name__ == '__main__':
    main()
