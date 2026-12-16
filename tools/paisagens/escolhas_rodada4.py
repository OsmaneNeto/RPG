# -*- coding: utf-8 -*-
"""Quarta rodada: as combinações mais fracas (masmorra de Brumafunda, fortaleza e estrada do Ermo, cidade e vila
do Limiar, ruína de Aelvarin e da Planície, o acampamento da Planície), com o Cleveland Museum of Art e o Art
Institute of Chicago (CC0). Ano '?' = a data vem do registro do museu (montar.py traduz)."""
from escolha import P

E = [
    # ---------------- Limiar: a Paris de Meryon, a cidade morta de John Martin, o vale fechado de Seghers
    P('cma:120481', 'meryon_gargula', 'gen:alto:telhado limiar:alto brumafunda:alto',
      'Charles Meryon', 'Águas-Fortes de Paris: a Gárgula', '?', foco=(0.45, 0.4), part='nada', nevoa=0.3, tom='neutro',
      recorte=(0.15, 0.16, 0.85, 0.78)),
    P('cma:128385', 'seghers_vale_fechado', 'limiar:estrada limiar:bioma:vazio limiar:bioma',
      'Hercules Seghers', 'Vale Fechado', '?', foco=(0.5, 0.5), part='motes', nevoa=0.35, tom='frio',
      recorte=(0.1, 0.14, 0.9, 0.86)),
    P('aic:16376', 'guardi_arco_arruinado', 'limiar:vila mares_cinzentas:ruina',
      'Francesco Guardi', 'Arco em Ruínas', '?', foco=(0.4, 0.5), part='motes', nevoa=0.3, tom='neutro'),
    P('aic:12909', 'rembrandt_kostverloren', 'brumafunda:fortaleza limiar:fortaleza brumafunda:ruina',
      'Rembrandt van Rijn', 'O Castelo de Kostverloren em Ruína', '?', foco=(0.6, 0.45), part='chuva', nevoa=0.35, tom='neutro',
      recorte=(0.02, 0.03, 0.94, 0.9)),
    # ---------------- Brumafunda e Cinzal: as grutas
    P('aic:106671', 'breenbergh_gruta', 'brumafunda:masmorra brumafunda:subsolo:gruta',
      'Bartholomeus Breenbergh', 'Gruta com Frades (As Ruínas de Roma)', '?', foco=(0.5, 0.55), part='gotas', nevoa=0.35, tom='neutro'),
    # ---------------- Vida: a gruta da fada, as ruínas na mata, o acampamento ao anoitecer
    P('aic:136393', 'blakelock_acampamento', 'planicie_rubra:acampamento local:acampamento_rubro planicie_rubra:vila',
      'Ralph Albert Blakelock', 'Acampamento ao Anoitecer', '?', foco=(0.4, 0.55), part='brasas', nevoa=0.4, tom='quente'),
    # ---------------- Jade: a neve de Hiroshige e de Goya, a cascata norueguesa de Dahl
    P('aic:93450', 'goya_nevasca', 'ermo_branco:estrada ermo_branco:vila',
      'Francisco de Goya', 'Cena de Inverno (A Nevasca)', '?', foco=(0.5, 0.5), part='neve', nevoa=0.4, tom='frio'),
    P('cma:359246', 'dahl_cascata_feigefossen', 'ermo_branco:estrada ermo_branco:bioma',
      'Johan Christian Dahl', 'A Cascata de Feigefossen, no Lysterfjord', '?', foco=(0.4, 0.45), part='nada', nevoa=0.35, tom='frio'),
    # ---------------- epílogo (pintura sacra: fica fora das regiões)
    P('aic:5848', 'poussin_patmos', '',
      'Nicolas Poussin', 'Paisagem com São João em Patmos', '?', foco=(0.5, 0.5), part='nada', nevoa=0.2, tom='quente', tags=('epilogo',)),
]
