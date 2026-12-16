# -*- coding: utf-8 -*-
"""Prova variações do cartão de um item já baixado, lado a lado (DL/folhas/prova.jpg).

  py -3 -I tools/itens/provar.py <id> '<json opções 1>' ['<json opções 2>' ...]
  ex.: py -3 -I tools/itens/provar.py pocao_maior '{}' '{"tol": 18, "modo": "recorte"}'
"""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib_itens as L  # noqa: E402
import processar as P  # noqa: E402
from PIL import Image  # noqa: E402


def main():
    sys.stdout.reconfigure(encoding='utf-8', errors='replace')
    id_ = sys.argv[1]
    with open(os.path.join(L.RAW, id_ + '.json'), encoding='utf-8') as f:
        src = os.path.join(L.RAW, json.load(f)['arquivo'])
    arqs = []
    for k, js in enumerate(sys.argv[2:] or ['{}']):
        op = json.loads(js)
        if 'crop' in op:
            op['crop'] = tuple(op['crop'])
        a = os.path.join(L.DL, 'teste', '%s_%d.jpg' % (id_, k))
        os.makedirs(os.path.dirname(a), exist_ok=True)
        print(k, op, P.cartao(src, a, **op))
        arqs.append(a)
    orig = Image.open(src).convert('RGB')
    orig.thumbnail((300, 300))
    folha = Image.new('RGB', (300 * (len(arqs) + 1), 300), (0, 0, 0))
    folha.paste(orig, (0, 0))
    for j, a in enumerate(arqs):
        t = Image.open(a)
        t.thumbnail((296, 296))
        folha.paste(t, (300 * (j + 1) + 2, 2))
    folha.save(os.path.join(L.FOLHAS, 'prova.jpg'), quality=85)


if __name__ == '__main__':
    main()
