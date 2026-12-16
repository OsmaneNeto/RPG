# -*- coding: utf-8 -*-
"""Escolha da imagem de cada material de forja e de cada base nova da Forja: id -> (referência, opções).

Referências e opções como em tools/itens/escolhas.py (met:, cma:, c:File:, e também si: do Smithsonian Open Access).
Regra do usuário: só arte real, objeto de museu (ou espécime) em PD ou CC0 conferido; nada de símbolo cristão,
nudez, criança, foto com gente, moldura, legenda ou régua (a régua das fotos de museu sai no crop).
As runas são pedras gravadas de culturas sem símbolo cristão (selos minoicos, cipriotas, cassitas, da Costa Rica),
porque a escrita de Vaelmor é original e nenhuma pedra rúnica nórdica sem cruz tinha licença livre conferida.
"""

ESCOLHAS = {
    # ---------------- metais
    'mat_ferro': ('met:251750', {}),                                  # barra de ferro da Lacônia, séc. VII-V a.C. (o dinheiro de ferro de Esparta)
    'mat_aco': ('met:24948', {}),                                     # lâmina de tantō japonesa sem montagem, ca. 1315
    'mat_prata': ('met:325968', {}),                                  # lingote de prata, Irã, séc. VII-VI a.C.
    'mat_ferro_morto': ('met:327405', {}),                            # lingote escuro com hieróglifos hititas
    'mat_mithral': ('si:ld1-1643406112513-1643406114088-0', {'crop': (0, 0, 0.78, 1)}),   # prata nativa em fios (Smithsonian), a régua sai
    'mat_ferro_ceu': ('si:ld1-1643406112513-1643406115188-0', {'crop': (0.02, 0.04, 0.74, 0.96), 'modo': 'recorte'}),  # meteorito de ferro (Smithsonian), a régua sai
    'mat_coracao_estrela': ('c:File:Widmanstätten pattern Staunton meteorite.jpg', {'modo': 'vinheta'}),  # fatia polida com o desenho de Widmanstätten (CC0)
    # ---------------- pedras
    'mat_vidro_morno': ('met:570517', {}),                            # caroço de escória de vidro, Egito ptolomaico ou romano
    'mat_granada': ('cma:113909', {}),                                # granada em engaste de ouro
    'mat_hematita': ('cma:156277', {}),                               # peso de hematita em forma de cabeca de hipopotamo, Egito
    'mat_ambar': ('met:246443', {}),                                  # âmbar do arco de uma fíbula
    'mat_lapis': ('cma:101363', {}),                                  # fragmento de lápis-lazúli de um toucado egípcio
    'mat_obsidiana': ('met:632292', {}),                              # três lascas e um caroço de obsidiana
    'mat_jade': ('cma:98298', {}),                                    # disco cerimonial bi de jade
    'mat_perola_negra': ('met:243412', {}),                           # pingente com perola, grego-romano
    # ---------------- runas
    'mat_runa_brasa': ('met:252118', {'crop': (0, 0, 1, 0.76)}),      # selo de cornalina minoico, a régua sai
    'mat_runa_geada': ('met:252306', {}),                             # lentoide de cristal de rocha minoico
    'mat_runa_trovao': ('met:321392', {}),                            # selo de rolar de hematita, cipriota
    'mat_runa_relampago': ('met:313063', {}),                         # selo de rolar de barro com zigue-zagues, Costa Rica
    'mat_runa_cal': ('met:241875', {}),                               # bloco de calcário gravado, Chipre, séc. V a.C.
    'mat_runa_febre': ('met:324239', {}),                             # amuleto de pedra gravado, cassita
    # ---------------- místicos
    'mat_cinza_aspecto': ('met:245624', {}),                          # urna cinerária de vidro, romana
    'mat_osso_sombra': ('met:42045', {}),                             # osso oracular gravado, dinastia Shang
    'mat_lagrima': ('met:239656', {}),                                # frasquinho romano de vidro
    'mat_seiva': ('met:186046', {}),                                  # galheteiro de vidro cor de âmbar
    'mat_coral_negro': ('c:File:Crab on black coral Puerto Rico April 2015.png', {'crop': (0.52, 0, 1, 1), 'modo': 'vinheta'}),  # NOAA, dominio publico
    'mat_vidro_memoria': ('met:572308', {}),                          # disco de espelho de bronze, Egito romano
    # ---------------- bases novas: armas
    'clava': ('cma:155915', {}),                                      # clava de bola
    'clava_grande': ('met:313583', {}),                               # clava de Fiji
    'martelo_leve': ('met:35892', {}),                                # martelo de armeiro
    'foice_curta': ('met:323255', {}),                                # foice de ferro
    'glaive': ('met:26689', {}),                                      # glaive veneziana, séc. XV
    'lanca_montaria': ('met:27068', {}),                              # lança italiana, séc. XV
    'pique': ('met:25847', {}),                                       # pique espanhol, séc. XVII
    'malho': ('met:25918', {}),                                       # martelo de Lucerna, de duas mãos
    'maca_estrela': ('met:30718', {}),                                # maça persa de cabeça pontuda
    'picareta_guerra': ('met:33853', {}),                             # martelo de guerra de bico, alemão
    'chicote': ('met:31899', {}),                                     # chicote de montaria do Cáucaso
    'zarabatana': ('c:File:Cerbatana Tlacalhuazcuahuitl Bodley p38.jpg', {'rot': 0}),  # Codice Bodley, PD-Art
    'besta_pesada': ('met:25600', {}),                                # besta com manivela e virotes
    'foice_guerra': ('met:26186', {}),                                # bill ingles, ca. 1450
    # ---------------- bases novas: armaduras
    'acolchoada': ('met:81729', {}),                                  # casaco acolchoado de mangas compridas
    'cota_aneis': ('met:27635', {}),                                  # camisa de malha de ferro
    # ---------------- focos e ferramentas
    'varinha': ('met:544149', {}),                                    # varinha mágica egípcia de marfim
    'orbe': ('met:62026', {}),                                        # bola de cristal no suporte
    'totem': ('met:310770', {}),                                      # remate de cajado com cabeça de carneiro, Baixo Níger
    'picareta': ('met:322851', {}),                                   # picareta de liga de cobre
    'lanterna': ('met:4741', {}),                                     # lanterna de lata com lente e portinhola, ca. 1825
    'gancho': ('met:449962', {}),                                     # gancho de bronze fundido
    'ferramentas_ferreiro': ('met:3656', {}),                         # tenaz de ferro, séc. XVIII
}
