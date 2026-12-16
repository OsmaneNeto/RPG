# -*- coding: utf-8 -*-
"""Baixa a imagem escolhida de cada item (tools/itens/escolhas.py) para DL/raw/<id>.<ext> e guarda os metadados
em DL/raw/<id>.json. Só grava mídia com cabeçalho conferido (JPEG, PNG, GIF, WebP). Commons: licença conferida no
wikitexto (só PD ou CC0).

  py -3 -I tools/itens/baixar.py [id ...]      (sem argumento: todos os que ainda não foram baixados)
"""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib_itens as L  # noqa: E402
from escolhas import ESCOLHAS  # noqa: E402


def feito(id_):
    a = os.path.join(L.RAW, id_ + '.json')
    if not os.path.exists(a):
        return None
    with open(a, encoding='utf-8') as f:
        return json.load(f).get('ref')


def url_de(i, orig):
    if i['ref'].startswith('met:'):
        return i['url'] if orig and i.get('url') else i['thumb']
    if i['ref'].startswith('c:'):
        return i['thumb'] or i['url']
    return i['url'] or i['thumb']


def baixar_um(id_, esc):
    ref, op = esc[0], (esc[1] if len(esc) > 1 else {})
    i = L.info(ref)
    if not i:
        raise RuntimeError('sem informação (ou sem domínio público) para ' + ref)
    if ref.startswith('c:'):
        lic = L.c_licenca_ok(ref[2:])
        if not lic:
            raise RuntimeError('licença do Commons não conferida: ' + ref)
        i['licenca'] = lic
    if L.suspeito(i) and not op.get('ok_texto'):
        raise RuntimeError('registro com termo proibido (%s): %s' % (L.suspeito(i), ref))
    nome = id_ + ('_orig' if op.get('orig') else '')
    if feito(id_) != ref:  # escolha trocada: apaga o que foi baixado antes
        for ext in ('.jpg', '.png', '.gif', '.webp'):
            for n in (id_, id_ + '_orig'):
                if os.path.exists(os.path.join(L.RAW, n + ext)):
                    os.remove(os.path.join(L.RAW, n + ext))
    arq = L.baixar(url_de(i, op.get('orig')), L.RAW, nome)
    with open(os.path.join(L.RAW, id_ + '.json'), 'w', encoding='utf-8') as f:
        json.dump(dict(i, arquivo=os.path.basename(arq)), f, ensure_ascii=False, indent=1)
    return arq


def main():
    sys.stdout.reconfigure(encoding='utf-8', errors='replace')
    ids = sys.argv[1:] or [k for k in ESCOLHAS if feito(k) != ESCOLHAS[k][0]]
    falhas = []
    for k in ids:
        try:
            a = baixar_um(k, ESCOLHAS[k])
            print('ok   ', k, os.path.basename(a), flush=True)
        except Exception as e:
            falhas.append(k)
            print('FALHA', k, str(e)[:160], flush=True)
    print('%d baixados, %d falhas %s' % (len(ids) - len(falhas), len(falhas), ' '.join(falhas)))


if __name__ == '__main__':
    main()
