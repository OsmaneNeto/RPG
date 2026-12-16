# -*- coding: utf-8 -*-
"""Perfil de nível de um arquivo de assets/musica (ou da pasta de brutos): RMS e planura por janela.
Uso: py -3 -I perfil.py <id|caminho> [janela_s=5] [ini] [fim]"""
import os
import sys

sys.stdout.reconfigure(encoding='utf-8')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib_musica as L

alvo = sys.argv[1]
jan = float(sys.argv[2]) if len(sys.argv) > 2 else 5.0
ini = float(sys.argv[3]) if len(sys.argv) > 3 else 0
fim = float(sys.argv[4]) if len(sys.argv) > 4 else 1e9
arq = alvo if os.path.exists(alvo) else os.path.join(L.RAIZ, 'assets', 'musica', alvo + '.ogg')
rms, flat = L.perfil(arq, janela=jan)
for i, (r, f) in enumerate(zip(rms, flat)):
    t = i * jan
    if ini <= t <= fim:
        print('%6.0fs %3d:%02d %6.1f dB  plano %.2f %s' % (t, int(t) // 60, int(t) % 60, r, f, '#' * max(0, int((r + 50) / 1.5))))
