# -*- coding: utf-8 -*-
"""Acrescenta ids sugeridos a itens ja gravados no manifesto (sem baixar nada de novo)."""
import os
import sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib_cc0 as L

EXTRA = {
    'kircher_moloch_1652': ['s_brasa_fala'],
    'arcimboldo_fogo_1566': ['n_aldra'],
    'rembrandt_velho_de_barba_e_gorro': ['corvin_inimigo'],
    'haghe_estatuas_de_memnon': ['n_rei_sal'],
    'tempesta_cila_transformada_em_monstro': ['i_morwenna_sem_adaga', 'imp_veu'],
    'ostade_campones_com_cachimbo': ['n_hask'],
    'ostade_campones_com_bastao': ['n_varo'],
}
man = L.ler_manifesto()
for m in man:
    nome = m['arquivo'].rsplit('/', 1)[-1][:-4]
    for i in EXTRA.get(nome, []):
        if i not in m['ids_sugeridos']:
            m['ids_sugeridos'].append(i)
L.gravar_manifesto(man)
print('ok', len(man))
