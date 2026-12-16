# -*- coding: utf-8 -*-
"""Pools de retratos de gente (curadoria por folha de contato).

  py -3 -I tools/acervo/pool.py add <pool> <lote> "<idx>:<código> <idx>:<código> ..." [modo=objeto|painel|rosto]
     código: gênero (m/f) + idade (c criança, j jovem, a adulto, v velho), e etiquetas opcionais depois de '+':
             sold (soldado/guarda), rel (religioso), nob (nobre/rico), pob (pobre/mendigo), rur (camponês),
             mar (gente do mar), art (artesão), eru (letrado), cri (criminoso), mag (mago/estranho)
             ex.: 12:mv+sold   43:fa+rel   7:mj
  py -3 -I tools/acervo/pool.py tira <pool> <idx do lote> ...
  py -3 -I tools/acervo/pool.py lista <pool>
Os pools ficam em tools/acervo/pools/<pool>.json; o nome do pool começa pelo reino (ferro_, memoria_, vida_,
veu_, jade_, marca_) ou pela região (durnhal_...)."""
import json
import os
import sys

AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, AQUI)
import lib_acervo as L  # noqa: E402

POOLS = os.path.join(AQUI, 'pools')
os.makedirs(POOLS, exist_ok=True)


def carregar(nome):
    arq = os.path.join(POOLS, nome + '.json')
    if os.path.exists(arq):
        with open(arq, encoding='utf-8') as f:
            return json.load(f)
    return []


def salvar(nome, itens):
    with open(os.path.join(POOLS, nome + '.json'), 'w', encoding='utf-8', newline='\n') as f:
        json.dump(itens, f, ensure_ascii=False, indent=0)


def main():
    sys.stdout.reconfigure(encoding='utf-8')
    a = sys.argv[1:]
    if a[0] == 'add':
        pool, lote, codigos = a[1], a[2], a[3]
        extra = dict(x.split('=', 1) for x in a[4:])
        with open(os.path.join(L.DL, 'lotes', lote + '.json'), encoding='utf-8') as f:
            itens = json.load(f)
        p = carregar(pool)
        tem = {x['ref'] + '#' + str(x.get('face', '')) for x in p}
        n = 0
        for tok in codigos.split():
            idx, cod = tok.split(':', 1)
            face = None
            if '@' in idx:  # 1@3 = rosto 3 do retrato de grupo 1
                idx, face = idx.split('@')
            base, _, tags = cod.partition('+')
            g, idade = base[0], base[1]
            assert g in 'mf' and idade in 'cjav', tok
            ref = itens[int(idx)]['ref']
            ent = {'ref': ref, 'g': g, 'idade': {'c': 'crianca', 'j': 'jovem', 'a': 'adulto', 'v': 'velho'}[idade],
                   'tags': [t for t in tags.split('+') if t], 'lote': lote, 'idx': int(idx)}
            ent.update(extra)
            if face is not None:
                ent['face'] = int(face)
            if 'face' in ent:
                ent['face'] = int(ent['face'])
            chave = ref + '#' + str(ent.get('face', ''))
            if chave in tem:
                p = [x for x in p if x['ref'] + '#' + str(x.get('face', '')) != chave]
            p.append(ent)
            tem.add(chave)
            n += 1
        salvar(pool, p)
        print('%s: +%d (total %d)' % (pool, n, len(p)))
    elif a[0] == 'tira':
        pool = a[1]
        idxs = set(int(x) for x in a[2:])
        p = [x for x in carregar(pool) if x.get('idx') not in idxs]
        salvar(pool, p)
        print(pool, len(p))
    elif a[0] == 'lista':
        from collections import Counter
        for f in sorted(os.listdir(POOLS)):
            if a[1:] and not f.startswith(a[1]):
                continue
            p = carregar(f[:-5])
            c = Counter(x['g'] + '-' + x['idade'] for x in p)
            print(f[:-5], len(p), dict(sorted(c.items())))


if __name__ == '__main__':
    main()
