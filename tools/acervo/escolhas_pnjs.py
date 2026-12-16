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
