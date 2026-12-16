"""Lista as faixas de escolhas.py que ainda não têm medidas (ou estão fora do teto).

Uso: py -3 -I tools/musica/faltantes.py   -> imprime ids separados por espaço
"""
import json
import os
import sys

AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, AQUI)
import escolhas as E  # noqa: E402

RAIZ = os.path.dirname(os.path.dirname(AQUI))
MED = os.path.join(AQUI, 'medidas.json')
MUS = os.path.join(RAIZ, 'assets', 'musica')


def main():
    with open(MED, encoding='utf-8') as fh:
        med = json.load(fh)
    falta, tp, sem_arq = [], [], []
    for f in E.FAIXAS:
        if f.get('arquivo_de'):
            continue
        fid = f['id']
        m = med.get(fid)
        if not m:
            falta.append(fid)
            continue
        if m.get('TP', -9) > -0.8:
            tp.append(fid)
        if not os.path.exists(os.path.join(MUS, fid + '.ogg')):
            sem_arq.append(fid)
    sys.stderr.write('sem medidas: %d  tp alto: %s  sem arquivo: %s\n'
                     % (len(falta), tp, sem_arq))
    print(' '.join(falta + tp + sem_arq))


if __name__ == '__main__':
    main()
