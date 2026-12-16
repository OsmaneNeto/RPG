# -*- coding: utf-8 -*-
"""Teste rápido de recorte de figura: py -3 -I tools/acervo/testar_figura.py <ref> [crop x0,y0,x1,y1] [opções k=v ...]
Grava em vaelmor_dl/teste_fig/ e uma folha de conferência sobre fundo escuro."""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib_acervo as L  # noqa: E402
import montar as M  # noqa: E402
import processar as P  # noqa: E402

sys.stdout.reconfigure(encoding='utf-8')
OUT = os.path.join(L.DL, 'teste_fig')
os.makedirs(OUT, exist_ok=True)


def um(ref, crop=None, **op):
    inf = M.info_de(ref)
    it = {'tipo': 'figura', 'ref': ref, 'crop': crop, 'arq': 'x.png'}
    src = M.baixar_fonte(it, inf)
    nome = L.chave_de(ref + json.dumps(crop) + json.dumps(op, sort_keys=True))
    arq = os.path.join(OUT, nome + '.png')
    r = P.figura(src, crop, arq, **op)
    return arq, r


if __name__ == '__main__':
    a = [x.encode('latin-1', 'backslashreplace').decode('unicode_escape') if '\\u' in x else x for x in sys.argv[1:]]
    crop = None
    op = {}
    for x in a[1:]:
        if '=' in x:
            k, v = x.split('=', 1)
            try:
                v = json.loads(v)
            except Exception:
                pass
            op[k] = v
        else:
            crop = tuple(float(t) for t in x.split(','))
    print(um(a[0], crop, **op))
