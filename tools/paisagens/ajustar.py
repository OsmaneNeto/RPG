# -*- coding: utf-8 -*-
"""Ajustes depois da revisão a olho, direto nos arquivos escolhas_*.py (sem editar à mão):
  py -3 -I tools/paisagens/ajustar.py tirar <arquivo> [<arquivo> ...]
  py -3 -I tools/paisagens/ajustar.py recorte <arquivo> x0 y0 x1 y1
  py -3 -I tools/paisagens/ajustar.py foco <arquivo> fx fy
<arquivo> é o nome em assets/paisagens/ sem a extensão. A entrada é localizada pela primeira
linha de P(...), onde está o nome do arquivo."""
import glob
import os
import re
import sys

AQUI = os.path.dirname(os.path.abspath(__file__))
sys.stdout.reconfigure(encoding='utf-8')


def achar(arquivo):
    for f in sorted(glob.glob(os.path.join(AQUI, 'escolhas_*.py'))):
        s = open(f, encoding='utf-8').read()
        m = re.search(r"\n    P\([^\n]*, '%s',\n" % re.escape(arquivo), s)
        if not m:
            continue
        ini = m.start() + 1
        fim = len(s)
        for marca in ('\n    P(', '\n    #', '\n]'):
            k = s.find(marca, m.end() - 1)
            if 0 <= k < fim:
                fim = k
        return f, s, ini, fim + 1
    return None, None, None, None


def gravar(f, s):
    open(f, 'w', encoding='utf-8', newline='\n').write(s)


def main(a):
    op = a[0]
    if op == 'tirar':
        for arq in a[1:]:
            f, s, i, j = achar(arq)
            if not f:
                print('NAO ACHEI', arq)
                continue
            gravar(f, s[:i] + s[j:])
            print('tirada', arq, 'de', os.path.basename(f))
        return
    arq = a[1]
    f, s, i, j = achar(arq)
    if not f:
        print('NAO ACHEI', arq)
        return
    ent = s[i:j]
    if op == 'recorte':
        v = 'recorte=(%s, %s, %s, %s)' % tuple(a[2:6])
        if 'recorte=' in ent:
            ent = re.sub(r'recorte=\([^)]*\)', v, ent)
        else:
            ent = re.sub(r'\),\n$', ',\n      %s),\n' % v, ent)
    elif op == 'foco':
        ent = re.sub(r'foco=\([^)]*\)', 'foco=(%s, %s)' % (a[2], a[3]), ent)
    elif op == 'ano':
        ent = re.sub(r", '[^']*', foco=", ", '%s', foco=" % a[2].replace("'", ''), ent, count=1)
    else:
        print('operação desconhecida', op)
        return
    gravar(f, s[:i] + ent + s[j:])
    print(op, arq, 'ok')


if __name__ == '__main__':
    main(sys.argv[1:])
