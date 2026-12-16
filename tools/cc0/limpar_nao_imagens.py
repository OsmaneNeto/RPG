# -*- coding: utf-8 -*-
"""Apaga da pasta de downloads (miniaturas) e da saida tudo o que nao tiver cabecalho de imagem JPEG/PNG/GIF/WebP."""
import os
import sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib_cc0 as L

ruins = 0
for pasta in (L.THUMB, L.RAW, L.SAIDA):
    if not os.path.isdir(pasta):
        continue
    for n in os.listdir(pasta):
        f = os.path.join(pasta, n)
        if not os.path.isfile(f):
            continue
        with open(f, 'rb') as h:
            cab = h.read(16)
        if not L.tipo_imagem(cab):
            print('apagado (nao e imagem):', f, cab[:8])
            os.remove(f)
            ruins += 1
print('conferidos; apagados:', ruins)
