# -*- coding: utf-8 -*-
"""Retratos próprios dos personagens principais (o mesmo rosto no PNJ e na versão de combate).
PNJ_MANUAL lista os PNJs que não entram na distribuição automática (atribuir.py)."""
ITENS = []
PNJ_MANUAL = []


def R(arq, ref, p=(), m=(), crop=None, t=None, **k):
    d = dict(tipo='retrato', arq='retratos/p_' + arq + '.jpg', ref=ref, p=list(p), m=list(m), crop=crop)
    if t:
        d['t'] = t
    d.update(k)
    ITENS.append(d)
    PNJ_MANUAL.extend(p)


R('teodric', 'c:File:Antonello da Messina - Portrait of a Man (Il Condottiere) cleaned version.jpg',
  p=['h_teodric'], m=['teodric', 'teodric_inimigo', 'h_teodric_prologo'], modo='rosto', zoom=2.4, t='Retrato de homem (Il Condottiero)')
R('corvin', 'met:436490', p=['h_corvin'], m=['corvin', 'corvin_inimigo'], modo='rosto')
R('ilvane', 'met:436986', p=['h_ilvane'], m=['ilvane'], modo='rosto')
R('mara', 'met:547860', p=['h_mara'], m=['mara'], modo='painel')
R('aurelian', 'met:253592', p=['i_aurelian'], m=['imp_ferro'], modo='objeto')
R('sylwen', 'met:72752', p=['i_sylwen'], m=['imp_vida'], crop=(0.18, 0.08, 0.88, 0.7))
R('oth_ammon', 'met:547818', p=['i_oth'], m=['imp_memoria'], modo='objeto')
R('morwenna', 'c:File:John Everett Millais - Ophelia - Google Art Project.jpg', p=['i_morwenna'], m=['imp_veu', 'i_morwenna_sem_adaga'],
  crop=(0.58, 0.18, 0.78, 0.58), t='Ofélia (detalhe)')
# Fardel, o mascate da estrada (js/mascate*.js): o próprio mascate de Bosch, só ele e o cesto (o fundo da estalagem fica de fora)
R('fardel', 'c:File:Jheronimus Bosch - The Pedlar - Google Art Project.jpg', p=['mc_fardel'],
  crop=(0.37, 0.22, 0.76, 0.70), t='O Andarilho (detalhe)')
# Os especialistas da Forja (js/forja.js): uma obra própria para cada um (todas Met Open Access, CC0)
R('fj_orlo', 'met:364567', p=['fj_orlo'], crop=(0.45, 0.07, 0.83, 0.58), t='Um ferreiro (detalhe)')
R('fj_aulo', 'met:460302', p=['fj_aulo'], modo='rosto', zoom=2.4, t='Velho à maneira de Rembrandt')
R('fj_sefet', 'met:341263', p=['fj_sefet'], modo='rosto', zoom=2.2, t='Cabeça de uma velha')
R('fj_tamis', 'met:942144', p=['fj_tamis'], crop=(0.12, 0.04, 0.86, 0.76), t='O trapeiro exausto (detalhe)')
R('fj_ilvara', 'met:436153', p=['fj_ilvara'], modo='rosto', zoom=2.4, t='Retrato de uma jovem')
R('fj_bertolda', 'met:435960', p=['fj_bertolda'], modo='rosto', zoom=2.4, t='Retrato de uma viúva')
