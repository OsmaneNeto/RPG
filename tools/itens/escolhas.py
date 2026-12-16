# -*- coding: utf-8 -*-
"""Escolha da imagem de cada item: id de SRD.itens -> (referência, opções).

Referências: met:<objectID> (Met Open Access, isPublicDomain), cma:<id> (Cleveland, CC0), c:File:<nome> (Commons,
licença PD ou CC0 conferida no wikitexto). Opções do cartão (tools/itens/processar.py): crop (x0, y0, x1, y1 em
frações), modo ('recorte' | 'vinheta'), rot (graus; arma comprida vai sozinha para a diagonal), ocupa (0-1), tol, liso,
pad (alarga a foto repetindo a borda, para objeto que enche o quadro), vazar (tira o fundo preso dentro do objeto);
orig (baixa a imagem original em vez da de ~600 px).

Regra do usuário: só arte real, nada de imagem genérica; nada de símbolo cristão (cruz, crucifixo, auréola, santo,
cálice com hóstia, rosário com cruz), nudez, criança, foto com gente, moldura, legenda ou régua. Os itens de missão
foram escolhidos lendo a descrição e o contexto de cada um nos arquivos de conteúdo (mr_madeiro, o "madeiro" dos
Mártires da Alva, é de propósito um par de varetas lado a lado, nunca cruzadas).
"""

PAPEL = {'modo': 'vinheta', 'ocupa': 0.96}   # documento claro sobre fundo claro: a folha inteira se funde no cartão

ESCOLHAS = {
    # ---------------- armas comuns
    'adaga': ('met:32786', {}),                  # adaga britânica, 1380-1400
    'bordao': ('met:550419', {}),                # bastão de caminhada egípcio, tamargueira
    'maca': ('met:29020', {}),                   # maça de aletas italiana, 1550-1600
    'lanca': ('met:26796', {}),                  # lança da Europa ocidental, séc. XV
    'azagaia': ('met:25661', {}),                # dardo de arremesso indiano
    'machadinha': ('met:30897', {}),             # machado de sela iraniano
    'dardo': ('met:24451', {}),                  # uchi-ne, dardo de arremesso japonês
    'funda': ('met:316928', {'vazar': True}),                 # funda inca de pelo de camelídeo
    'besta_leve': ('met:23336', {}),             # besta centro-europeia, 1425-75
    'arco_curto': ('met:32139', {}),             # arco composto turco com flechas, 1719-20
    'cimitarra': ('met:30903', {}),              # shamshir persa
    'espada_curta': ('met:32238', {}),           # espada da Europa ocidental, 1375-1450
    'espada_longa': ('met:25628', {}),           # espada alemã, séc. XV
    'rapieira': ('met:23042', {'vazar': True}),               # rapieira alemã, 1600-20
    'machado_batalha': ('met:26713', {}),        # acha de armas da Borgonha, c. 1470
    'martelo_guerra': ('met:25073', {}),         # martelo de guerra francês, c. 1450
    'mangual': ('met:25072', {}),                # mangual militar alemão
    'tridente': ('met:25903', {}),               # forcado militar francês, c. 1560
    'machado_grande': ('met:30803', {}),         # machado largo de Orissa
    'espada_grande': ('met:35388', {}),          # montante britânico, 1400-50
    'alabarda': ('met:25625', {}),               # alabarda alemã, séc. XVI
    'arco_longo': ('cma:104162', {}),            # arco de madeira de 1,80 m, Filipinas
    'besta_mao': ('met:27510', {}),              # balestrino, besta pequena italiana
    # ---------------- armaduras e escudos comuns
    'couro': ('met:26612', {}),                  # armadura lamelar de couro, Tibete
    'couro_batido': ('met:23080', {}),           # brigantina italiana de rebites, c. 1400
    'gibao_peles': ('met:27722', {}),            # couraça sudanesa de couro, 1744
    'camisao_malha': ('met:22415', {}),          # camisa de malha sírio-turca
    'cota_escamas': ('met:26614', {}),           # armadura lamelar de ferro, Tibete
    'meia_armadura': ('met:22251', {}),          # meia-armadura de Nuremberg, 1610-20
    'cota_malha': ('met:34324', {}),             # camisa de malha de Nuremberg, séc. XV
    'cota_talas': ('met:24193', {}),  # camisa de malha e placas, Decão
    'placas': ('met:22905', {}),                 # armadura alemã, c. 1535
    'escudo': ('met:27942', {}),                 # broquel galês de Wrexham, c. 1500
    # ---------------- consumíveis e provisões
    'racao': ('met:437513', {'modo': 'vinheta', 'crop': (0.0, 0.25, 0.85, 0.95)}),  # natureza-morta com presunto, anos 1870
    'pocao': ('met:443125', {}),                 # garrafa de vidro marmorizado vermelho
    'pocao_maior': ('met:186380', {}),  # frasco de vidro rosado em barril, séc. XVII
    'pocao_superior': ('met:443123', {}),        # garrafa azul-cobalto pintada a ouro
    'antidoto': ('met:1099', {}),                # garrafa verde de vidro torcido
    'agua_benta': ('cma:155794', {}),            # garrafa quadrada de vidro água-marinha, sem nada gravado
    'fogo_alquimico': ('cma:95001', {}),         # frasco islâmico de barro grosso, séc. IX-X
    'diamante': ('c:File:Colorado Diamond Crystal, Freedom Diamond, Uncle Sam Diamond, Canary Diamond.jpg', {}),  # cristal de diamante bruto na rocha (USGS)
    # ---------------- mágicos do SRD
    'espada_juramento': ('met:662445', {}),      # espada de punho dourado, início do séc. XVI
    'machado_degelo': ('met:30812', {'rot': 0}),  # berdiche turco de lâmina clara
    'escudo_ferro': ('met:27250', {}),           # escudo italiano de ferro, c. 1580
    'manto_degelo': ('met:84236', {}),           # capa com pele branca, c. 1880
    'anel_protecao': ('met:549201', {}),         # anel-sinete de ouro egípcio
    'manto_elfico': ('met:91031', {}),           # capa de lã verde-escura
    'arco_seiva': ('met:25830', {'crop': (0.0, 0.0, 1.0, 0.8)}),            # arco de madeira de Luzon
    'cajado_raizes': ('met:309281', {}),         # bastão de madeira com aves, Peru
    'cinto_banquete': ('met:32855', {}),         # fivela e correia de cinto, c. 1500
    'cimitarra_brasa': ('met:24320', {}),        # sabre otomano dourado, 1522-66
    'espelho_bolso': ('met:196733', {'vazar': True}),         # espelho de filigrana de cobre dourado
    'amuleto_ecos': ('met:192905', {'vazar': True}),          # pingente de prata dourada com pedra vermelha
    'tridente_mares': ('met:30701', {}),         # cabeça de tridente coreana
    'rapieira_coral': ('met:22367', {'vazar': True}),         # rapieira escura, 1575-80
    'placas_afogadas': ('met:22263', {}),        # armadura alemã enegrecida
    'lanterna_almas': ('met:449735', {}),        # lanterna de barro vazada, séc. IX-X
    'adaga_corte': ('met:27623', {}),            # adaga de bronze do Luristão, c. 1100 a.C.
    'perola_lira': ('met:466360', {}),           # esfera de cristal de rocha em engaste de ouro
    'badalo': ('cma:160720', {}),                # sino de bronze escuro
    # ---------------- itens das histórias
    'h_contas_ilvane': ('met:325027', {'vazar': True}),       # contas de concha, Hasanlu (sem cruz)
    'i_martelo_lei': ('met:35892', {}),          # martelo de armeiro
    'i_espinho_verde': ('met:26566', {}),        # espada curta duan jian
    'a_lenco_cinza': ('met:121843', {}),         # lenço de algodão sem cor, c. 1760
    'a_luvas_renda': ('met:102557', {}),         # luvas brancas de punho rendado
    'a_escudo_vidro': ('met:27237', {}),         # escudo italiano gravado e dourado
    'a_carta_vidreiros': ('met:249604', {}),     # placa romana de vidro azul em relevo
    'a_espada_fila': ('met:25601', {}),          # espada de ferro, séc. XII-XIII
    'a_fuso': ('met:315778', {}),                # fusos nasca com fio
    'a_anel_selo': ('met:16801', {'vazar': True}),            # anel-sinete de ouro e heliotrópio
    's_livro_bras': ('met:20365', {}),           # livro-razão de contas, 1835-56
    's_contas_gervasio': ('met:455077', {'pad': 0.08}),  # encadernação de couro marrom
    's_elixir_calvo': ('met:239668', {}),        # garrafa romana de vidro irisado
    's_notas_orsino': ('met:432618', PAPEL),     # caderno de contas manuscrito, 1846
    's_uniformes': ('met:103921', {}),           # casaco de linho, c. 1820
    's_anel_ourives': ('met:206153', {'vazar': True}),        # anel gêmeo de noivado, séc. XVI
    's_escudo_calcedon': ('met:26813', {}),      # escudo de couro translúcido laqueado
    's_livro_nomes': ('met:447938', {}),         # encadernação de couro gasto, séc. XIII-XIV
    's_seixo_preto': ('met:321520', {}),         # peso de hematita preta
    's_badalo_afogado': ('cma:154710', {}),      # sino de bronze verde, China
    's_chave_farol': ('cma:130217', {'modo': 'vinheta', 'ocupa': 0.9}),  # chave romana de ferro e bronze
    's_perola_velho': ('met:322951', {}),        # concha de madrepérola, séc. VI-VIII
    'n_insignia_ulric': ('met:24949', {}),       # gorjal pintado, 1625-50
    'n_martelo_turno': ('met:27066', {}),        # martelo de guerra italiano, séc. XV
    'n_frascos_seis': ('met:210892', {}),        # estojo de garrafas de vidro, 1750-1800
    'n_passaro_tobias': ('met:478468', {}),      # passarinho de barro, séc. IV-VII
    'n_calice_seiva': ('cma:155856', {}),        # copo Berkemeyer de vidro verde, 1525-50
    'n_broche_raiz': ('met:193181', {'vazar': True}),         # broche de prata e diamantes, início do séc. XVIII
    'n_laco_florido': ('met:249216', {'vazar': True}),        # grinalda grega de ouro
    'n_lamina_circulo': ('met:32239', {}),       # espada italiana, séc. XIV-XV
    'n_carta_clemencia': ('met:453387', PAPEL),  # firmã de Dara Shikoh, 1649
    'n_escudo_costurado': ('met:31780', {}),     # escudo de couro remendado com metal
    'n_pagina_aldra': ('met:367441', PAPEL),     # carta manuscrita, 1837
    'n_luneta_vigia': ('cma:167412', {}),        # luneta de James Cox, c. 1750-60
    'n_manto_dados': ('met:155800', {}),         # capa de retalhos de xale, 1885-89
    'n_carvao_aldra': ('met:827418', {}),        # aquecedor de mão de cobre, séc. XVII
    'n_frasco_nadia': ('met:443119', {}),        # garrafa de vidro esverdeado
    'n_frascos_polidoras': ('met:191710', {}),   # estojo com doze garrafas, fim do séc. XVIII
    'n_frasco_hesma': ('met:239620', {}),        # frasco romano escuro
    'n_frasco_yasmin': ('met:239616', {}),       # frasco romano irisado escuro
    'n_coroa_sal': ('met:207827', {'vazar': True}),           # diadema de prata dourada e aljôfar
    'n_lampada_leitor': ('met:26459', {'crop': (0.15, 0.2, 0.85, 0.8), 'modo': 'recorte'}),       # lamparina síria de barro vidrado verde
    'p_frasco_coleta': ('met:239615', {}),       # frasco romano de vidro canelado
    'p_anzol_tres': ('met:558426', {}),          # anzol farpado, Egito romano
    'p_caco_nome': ('met:244777', {}),           # caco de tigela de vidro, séc. II-I a.C.
    'p_frasco_manha': ('met:239609', {}),        # frasco romano de vidro âmbar
    'p_lembranca_mestre': ('met:443122', {}),    # garrafa de vidro azulado com fio azul
    'p_bastao_mestre': ('met:309280', {}),       # bastão de madeira bifurcado, Peru
    'p_confissao': ('met:363088', PAPEL),        # carta manuscrita, 26 de dezembro de 1786
    'p_caderno_original': ('met:343408', dict(PAPEL, crop=(0.0, 0.0, 1.0, 0.72))),  # caderno manuscrito, 1750-51
    'p_folha_rubra': ('cma:299304', {}),         # folha de bronze dourado, séc. XVIII
    'p_cordao_nos': ('met:572195', {'vazar': True}),          # corda de fibra com nós, Reino Médio
    'p_cordao_vivo': ('met:585315', {'vazar': True}),         # corda de fibra, Reino Médio
    'e_prego_bento': ('met:244247', {}),         # prego de bronze torto
    'e_faca_desertor': ('met:32684', {}),        # adaga francesa, fim do séc. XV
    'e_unguento_cinza': ('met:543977', {'pad': 0.1}),      # pote de unguento de serpentinito negro
    'e_lente_duna': ('met:825829', {'vazar': True}),          # lupa de duas lentes, c. 1780
    'e_concha_ouvido': ('met:244130', {}),       # concha
    'l_pregaria_prego': ('met:244248', {}),      # prego de cabeça grossa
    'l_mortalhas_copo': ('met:39564', {}),       # tigela de chá de barro escuro, séc. XIII-XIV
    'l_lasca_veio': ('met:326066', {}),          # pedaço de minério de prata, Idade do Bronze
    'l_corda_sal': ('met:554338', {}),           # corda de fibra de palmeira, Reino Novo
    'l_barbante_zubaida': ('met:551077', {}),    # feixe de barbante, período romano
    'l_jarro_folhavelha': ('met:44572', {}),     # pote japonês de esmalte verde com tampa de madeira
    'l_pote_brasa': ('met:308350', {}),          # pote de barro, Paracas
    'l_ordem_vigilia': ('met:453564', PAPEL),    # firmã com cabeçalho iluminado, 1550
    'l_pedra_rachada': ('met:141706', {'vazar': True}),       # disco de pedra furado num cordão
    'l_bicos_atestados': ('met:62882', {}),      # certificado japonês em rolo, início do séc. XVII
    'l_bicos_carimbo': ('met:448512', {}),       # bloco de madeira entalhada para carimbar
    'l_sangrias_livro': ('met:447909', {'pad': 0.06}),  # encadernação de couro, séc. XIV
    'l_portao_selos_urna': ('met:322676', {}),   # pote grande de barro, sassânida
    'l_ilim_sar_frasco': ('met:239633', {}),     # frasco romano de vidro cinza irisado
    'l_cais_coral_breu': ('met:448337', {}),     # cabaça pintada de preto, séc. III-VII
    'l_vila_corrente_nota': ('met:321725', {}),  # tabuinha cuneiforme: nota promissória de prata
    'l_baia_diario': ('met:452677', {'pad': 0.06}),  # aba de encadernação de couro escuro
    'ser_piche': ('met:317639', {}),             # esfera de pedra preta
    'ser_pena': ('met:719116', {}),              # broche em forma de pena de pavão
    'mr_madeiro': ('met:549571', {}),            # duas varetas de madeira, lado a lado
    'mr_corda_palmo': ('met:475030', {'pad': 0.1}),        # pedaço de corda de capim, séc. VI-VII
    'mr_seiva_dez': ('met:1100', {}),            # garrafa de vidro âmbar canelado
    'mr_pedra_sem_furo': ('met:323194', {}),     # peso de pedra cinzenta lisa
    # ---------------- o mascate (js/mascate.js)
    'mc_cera_negra': ('met:665780', {}),         # estojo de ferro para cera de lacre, séc. XVII
    'mc_sal_vigilia': ('met:446097', {}),        # saleiro de cerâmica azul
    'mc_vela_velorio': ('met:1153', {'vazar': True}),         # castiçal de prata com apagador
    'mc_luva_coveiro': ('met:104189', {}),       # luvas de couro, c. 1880
    'mc_prumo': ('met:314192', {}),              # prumo de pedra, Bahia
    'mc_olho_vidro': ('met:552484', {}),         # olho embutido de caixão, faiança
    'mc_plaquinha': ('met:454682', {}),          # ficha de vidro, séc. IX-X
}
