# -*- coding: utf-8 -*-
"""Confere no wikitexto a licença das candidatas do Commons de cada folha (só PD-* ou CC0 servem).

  py -3 -I tools/materiais/licencas.py [<folha> ...]
"""
import json
import os
import sys

AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, AQUI)
import lib_mat as M  # noqa: E402

L = M.L


def main():
    sys.stdout.reconfigure(encoding='utf-8', errors='replace')
    nomes = sys.argv[1:] or sorted(f[:-5] for f in os.listdir(L.FOLHAS) if f.endswith('.json'))
    for nome in nomes:
        arq = os.path.join(L.FOLHAS, nome + '.json')
        if not os.path.exists(arq):
            continue
        with open(arq, encoding='utf-8') as f:
            tab = json.load(f)
        for num, i in tab.items():
            ref = i.get('ref', '')
            if not ref.startswith('c:'):
                continue
            try:
                lic = L.c_licenca_ok(ref[2:])
            except Exception as e:  # rede instável
                lic = 'erro: %s' % str(e)[:40]
            print('%-20s %3s %-10s %s' % (nome, num, lic or '-', ref[2:80]), flush=True)


if __name__ == '__main__':
    main()
