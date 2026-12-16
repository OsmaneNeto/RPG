# -*- coding: utf-8 -*-
"""Escolhas do Limiar (terra sem reino: a cratera do Primeiro Corte, o vazio, a Torre do Último Sino)
e do abismo genérico (o Mundo de Baixo).
Friedrich (o Monge à Beira-Mar), John Martin (Pandemônio, o Grande Dia da Sua Ira, Sadak), François
de Nomé (os Infernos) e as gravuras de Doré para o Inferno."""
from escolha import P

E = [
    P('Le Pandemonium - John Martin - Musée du Louvre Peintures RF 2006 21 - sans cadre.jpg', 'martin_pandemonio',
      'limiar:cidade limiar:abismo:cidade gen:abismo:cidade gen:abismo',
      'John Martin', 'Pandemônio', '1841', foco=(0.5, 0.5), part='brasas', nevoa=0.3, tom='quente'),
    P('John Martin - Pandemonium - B1977.14.11944 - Yale Center for British Art.jpg', 'martin_pandemonio_gravura',
      'gen:abismo:cidade gen:abismo:templo limiar:abismo:templo',
      'John Martin', 'Pandemônio (meia-tinta para o Paraíso Perdido)', 'c. 1825', foco=(0.5, 0.5), part='faiscas', nevoa=0.3, tom='neutro',
      recorte=(0.06, 0.06, 0.94, 0.9)),
    P('John Martin - The Great Day of His Wrath - Google Art Project.jpg', 'martin_grande_dia_ira',
      'limiar:bioma limiar:marco local:cratera gen:abismo limiar:abismo',
      'John Martin', 'O Grande Dia da Sua Ira', '1851-1853', foco=(0.5, 0.45), part='brasas', nevoa=0.3, tom='quente'),
    P('John Martin - Sadak in Search of the Waters of Oblivion - 1566-1983 - Saint Louis Art Museum.jpg', 'martin_sadak',
      'limiar:masmorra limiar:abismo:escadaria gen:abismo:escadaria local:torre_sino',
      'John Martin', 'Sadak em Busca das Águas do Esquecimento', '1812', foco=(0.5, 0.62), part='faiscas', nevoa=0.3, tom='quente'),
    P('Gustave Doré - Dante Alighieri - Inferno - Plate 8 (Canto III - Abandon all hope ye who enter here).jpg', 'dore_inferno_portao',
      'gen:abismo:escadaria limiar:abismo gen:abismo',
      'Gustave Doré', 'Inferno, Canto III: a Porta', '1857', foco=(0.5, 0.45), part='motes', nevoa=0.3, tom='neutro',
      recorte=(0.03, 0.03, 0.97, 0.97)),
    P('Nome, Francois - Les Enfers - 1622.jpg', 'nome_infernos',
      'limiar:abismo:cidade gen:abismo:cidade gen:abismo:templo cinzal:abismo',
      'François de Nomé (Monsù Desiderio)', 'Os Infernos', '1622', foco=(0.5, 0.45), part='brasas', nevoa=0.3, tom='quente'),
]
