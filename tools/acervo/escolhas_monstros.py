# -*- coding: utf-8 -*-
"""Retratos dos monstros (cards): recortes 320x400 de obras em domínio público.
Chefes têm retrato próprio. Monstros comuns podem dividir por família."""
ITENS = []


def R(arq, ref, m, crop=None, t=None, **k):
    d = dict(tipo='retrato', arq='retratos/m_' + arq + '.jpg', ref=ref, m=list(m), crop=crop)
    if t:
        d['t'] = t
    d.update(k)
    ITENS.append(d)


BRUEGEL = 'c:File:The Triumph of Death by Pieter Bruegel the Elder.jpg'
R('bruegel_cavalo_morte', BRUEGEL, ['srd_esqueleto_cavalo'], (0.15, 0.55, 0.33, 0.865), t='O Triunfo da Morte (detalhe: a Morte no cavalo magro)')
R('bruegel_esqueleto', BRUEGEL, ['esqueleto'], (0.06, 0.52, 0.2, 0.765), t='O Triunfo da Morte (detalhe: esqueleto junto à carroça de crânios)')
R('bruegel_forca', BRUEGEL, ['a_delator'], (0.74, 0.08, 0.86, 0.29), t='O Triunfo da Morte (detalhe: os enforcados do morro)')

C = 'c:File:'
# --- chefes e aspectos: obras próprias
R('fuseli_pesadelo', C + 'John Henry Fuseli - The NightmareFXD.jpg', ['srd_bruxa_noite'], (0.35, 0.22, 0.62, 0.62), t='O Pesadelo (detalhe: o íncubo)')
R('goya_saturno', C + 'Francisco de Goya, Saturno devorando a su hijo (1819-1823).jpg', ['asp_fome'], (0.0, 0.0, 1.0, 0.68), t='Saturno devorando um filho')
R('bocklin_peste', C + 'Böcklin - Die Pest, GKS284, Kunstmuseum Basel.jpg', ['asp_peste'], (0.05, 0.0, 0.95, 0.78), t='A Peste')
R('arcimboldo_inverno', C + 'Arcimboldo Winter 1563FXD.jpg', ['asp_inverno'], (0.0, 0.0, 1.0, 0.947), t='O Inverno')
R('goya_parcas', C + 'Atropos o Las Parcas.jpg', ['asp_velhice'], (0.05, 0.0, 0.4, 1.0), t='Átropos, ou As Parcas (detalhe)')
R('rossetti_encontro', C + 'Dante Gabriel Rossetti - How They Met Themselves (1851-60).jpg', ['reflexo'], None, t='Como se encontraram a si mesmos')
R('goya_colosso', C + 'Coloso de Goya (estampa) cropped.jpg', ['srd_gigante_colina'], None, t='O Colosso (gravura)')
R('meryon_estrige', C + 'Charles Meryon - Le Stryge - Google Art Project.jpg', ['gargula'], (0.0, 0.05, 0.62, 0.65), t='O Estrige')
R('blake_pulga', C + 'William Blake - The Ghost of a Flea - Google Art Project.jpg', ['aparicao'], None, vy=0.1, t='O Fantasma de uma Pulga')
R('dore_ugolino', C + 'DVinfernoUgolinoGnawingHeadOfRuggieari m.jpg', ['carnical'], (0.25, 0.05, 0.75, 0.95), t='Inferno, canto XXXIII: Ugolino')
R('kittelsen_troll', C + 'Theodor Kittelsen - Forest Troll - NG.K&H.B.03222 - National Museum of Art, Architecture and Design.jpg', ['troll'], None, vy=0.08, t='Troll da floresta')
R('kittelsen_nokken', C + 'Theodor Kittelsen - Nøkken, 1887-92 (The Water Sprite).jpg', ['srd_monte_rastejante'], (0.2, 0.05, 0.7, 0.95), t='Nøkken, o espírito da água')
R('bauer_trolls', C + 'John Bauer - The Princess and the Trolls - Google Art Project.jpg', ['ogro'], (0.0, 0.0, 0.6, 0.95), t='A princesa e os trolls')
R('kuniyoshi_takiyasha', C + 'Mitsukuni defying the skeleton spectre invoked by princess Takiyasha.jpg', ['s_pastor_nevoa'], (0.0, 0.0, 0.5, 1.0), t='Takiyasha, a bruxa, e o espectro-esqueleto (detalhe)')
R('bosch_principe', C + 'Bosch the Prince of Hell with a cauldron on his head.JPG', ['srd_vrock'], None, t='O Jardim das Delícias, Inferno (detalhe: o príncipe do inferno)')
R('hokusai_koheiji', C + 'Kohada Koheiji LCCN2005678552.jpg', ['l_mudo_morto'], (0.3, 0.05, 0.7, 0.95), t='O fantasma de Kohada Koheiji')

# --- das mesmas gravuras das figuras de combate: o busto (gente) ou a criatura inteira (bichos)
def B(arq, ref, m, **k):
    R(arq, ref, m, modo='busto', **k)


def X(arq, ref, m, vx=0.5, **k):
    R(arq, ref, m, modo='caixa', vx=vx, **k)


GHEYN = ['met:433029', 'met:432838', 'met:433030', 'met:433037', 'met:397374', 'met:433031', 'met:433028', 'met:397372']
SOLD = [['juramentado', 'h_juramentado_escolta'], ['s_recruta', 'l_cordao_soldado'], ['s_sargento', 'dlg_sargento'], ['srd_guarda', 'dlg_guarda'],
        ['e_guarda_comboio', 'l_vigia_quatro'], ['s_coletor', 'l_coletor_grao'], ['e_desertor', 'srd_batedor'], ['l_restolho_meirinho', 'srd_furioso']]
for i, (ref, ids) in enumerate(zip(GHEYN, SOLD)):
    B('gheyn_%d' % i, ref, ids, t=None)
CALLOT = ['met:418990', 'met:418940', 'met:418950', 'met:419012', 'met:418949', 'met:418974', 'met:419015', 'met:418709', 'met:418771', 'met:418938', 'met:418943', 'met:418994']
GENTE = [['s_aldeao'], ['s_cavador'], ['s_catador'], ['l_mineiro_esquecido'], ['l_ilim_sar_raspador'], ['s_beato'], ['n_wil'],
         ['l_sangrias_enfermeiro'], ['l_caieiras_capataz'], ['s_pescador', 's_mergulhador'], ['srd_espiao'], ['srd_nobre']]
for i, (ref, ids) in enumerate(zip(CALLOT, GENTE)):
    if i == 1:
        continue  # rosário com cruz
    B('callot_%02d' % i, ref, ids)
B('cacador', 'met:927056', ['e_cacador', 'l_bodega_cacador', 'n_cacador_dizimo', 'l_cacador_dizimo'])
B('carrasco', 'met:725487', ['p_acougueiro', 'srd_gladiador'], crop=(0.08, 0.04, 0.92, 0.9))
B('rembrandt_velho', 'met:392077', ['p_mestre_inquieto'])
X('lobo_1', 'met:377372', ['lobo', 'lobo_atroz'], vx=0.75, crop=(0.0, 0.1, 1.0, 0.95))
X('lobo_2', 'met:377287', ['lobo_inverno', 'srd_cao_morte'], vx=0.75, crop=(0.0, 0.08, 0.95, 0.95))
X('rato', 'met:338623', ['rato_peste', 'srd_rato_gigante'], vx=0.85)
X('urso', 'met:377447', ['urso_pardo', 'srd_urso_branco', 'srd_urso_coruja'], vx=0.3, crop=(0.0, 0.05, 0.75, 0.85))
X('mariposa', 'met:343770', ['srd_enxame_insetos', 'srd_estirge', 'escaravelho'], crop=(0.3, 0.42, 0.68, 0.85))
X('corvo', 'met:336392', ['s_corvos', 'n_corvos'], vx=0.8)
X('corvo_cabeca', 'met:336397', ['s_contador'])
X('morcego', 'met:456949', ['srd_enxame_morcegos'], vx=0.55)
X('ave', 'met:750817', ['srd_abutre_gigante'])
X('javali', 'met:377028', ['srd_homem_javali'], vx=0.8)
X('hidra', 'met:374043', ['srd_hidra'])
X('elefante', 'met:352393', ['srd_mamute'], vx=0.85, crop=(0.0, 0.0, 1.0, 0.88))
R('bruegel_rei', BRUEGEL, ['l_naufragio_rei_rei'], (0.0, 0.76, 0.14, 1.0), t='O Triunfo da Morte (detalhe: o rei e a Morte)')
R('faium_menino_cinza', 'met:547951', ['asp_desalento'], modo='painel', ajuste={'cor': 0.0, 'contraste': 1.1}, t='Retrato do menino Eutiques (em cinza)')

# --- Met: múmias, armaduras, espadas, bruxa, Fausto, Desastres da Guerra, São Jorge
R('met_mumia_retrato', 'met:561774', ['mumia'], modo='objeto', t=None)
R('met_caixao_dourado', 'met:544704', ['srd_senhor_mumias'], modo='objeto')
R('met_mascara_mumia', 'met:544709', ['n_rei_sal'], modo='objeto')
R('met_mascara_vermelha', 'met:550796', ['l_guarda_tributo'], modo='objeto')
R('met_armadura_1', 'met:35937', ['srd_armadura_animada'], modo='objeto')
R('met_armadura_2', 'met:22276', ['s_calcedon'], modo='objeto')
R('met_armadura_3', 'met:23093', ['srd_guardiao_escudo', 'l_medidores_guarda'], modo='objeto')
R('met_espada', 'met:23367', ['srd_espada_voadora'], (0.2, 0.0, 0.8, 0.6))
R('met_escudo', 'met:25415', ['sentinela_vidro'], modo='objeto')
R('durer_bruxa', 'met:391137', ['srd_bruxa_verde'], (0.1, 0.0, 0.9, 0.72), t='A bruxa montada ao contrário num bode')
R('rembrandt_fausto', 'met:359924', ['mago_inimigo'], (0.0, 0.2, 0.62, 0.95), t='O alquimista (Fausto)')
R('goya_esto_es_peor', 'met:334470', ['s_espantalho'], (0.2, 0.08, 0.8, 0.85), t='Os Desastres da Guerra, 37: Isto é pior')
R('cranach_lobisomem', 'met:383718', ['srd_lobisomem'], (0.0, 0.2, 0.7, 0.95), t='O lobisomem')
R('durer_sao_jorge', 'met:388149', ['srd_dragao_branco_jovem'], (0.0, 0.5, 1.0, 1.0), t='São Jorge a cavalo (detalhe: o dragão)')
R('crocodilo', 'met:786204', ['srd_crocodilo'], (0.25, 0.38, 0.55, 0.94))
R('retrato_padre', 'met:712539', ['l_intendente'], modo='rosto', t=None)
R('el_greco_cardeal', 'met:436573', ['inquisidor'], modo='rosto', t='Cardeal Fernando Niño de Guevara')
R('goya_desastres_a', 'met:381329', ['a_afilhado'], (0.41, 0.2, 0.71, 0.72))
R('goya_desastres_b', 'met:361851', ['l_membros'], (0.35, 0.23, 0.62, 0.7))
R('goya_desastres_c', 'met:371421', ['n_capataz_morto'], (0.42, 0.2, 0.7, 0.69))
R('goya_desastres_d', 'met:333971', ['inquieto'], (0.4, 0.4, 0.6, 0.75))
R('goya_desastres_e', 'met:333979', ['l_celeiro_queimado_coletor'], (0.3, 0.2, 0.66, 0.83))
R('goya_desastres_f', 'met:380644', ['p_sopro_cinza'], (0.33, 0.3, 0.58, 0.74))

# --- elementais, gosmas, águas e o resto do bestiário (Commons)
R('arcimboldo_fogo', C + 'Arcimboldo Fire.jpg', ['srd_elemental_fogo'], None, vy=0.1, t='O Fogo')
R('arcimboldo_agua', C + 'Giuseppe Arcimboldo - Water - WGA00826.jpg', ['srd_elemental_agua'], None, vy=0.1, t='A Água')
R('arcimboldo_agua_detalhe', C + 'Giuseppe Arcimboldo - Water (detail) - WGA0827.jpg', ['s_vigia_coral', 'l_cais_coral_vigia'], None, vy=0.2, t='A Água (detalhe)')
R('arcimboldo_terra', C + 'Arcimboldo Earth.jpg', ['srd_elemental_terra'], None, vy=0.1, t='A Terra')
R('de_morgan_driade', C + 'Evelyn De Morgan - The Dryad.jpg', ['driade'], (0.0, 0.08, 1.0, 0.59), t='A Dríade')
HUGO = C + 'Tache dentelle, 2012.3.1.jpg'
R('hugo_mancha_1', HUGO, ['srd_gosma_cinzenta'], (0.05, 0.05, 0.5, 0.9), t='Mancha-renda (detalhe)')
R('hugo_mancha_2', HUGO, ['srd_geleia_ocre'], (0.25, 0.2, 0.65, 0.95), t='Mancha-renda (detalhe)')
R('hugo_mancha_3', HUGO, ['srd_cubo_gelatinoso'], (0.0, 0.0, 0.4, 0.75), t='Mancha-renda (detalhe)')
R('hugo_mancha_4', HUGO, ['srd_lodo_negro'], (0.15, 0.15, 0.55, 0.9), t='Mancha-renda (detalhe)')
R('hugo_cogumelo', C + 'Victor Hugo, Mushroom (c. 1850), ink wash and mix media, 47.4 x 60.8 cm., Maisons de Victor Hugo, Paris.jpg', ['srd_fungo_violeta'], (0.2, 0.0, 0.8, 1.0), t='Cogumelo')
GER = C + 'JEAN LOUIS THÉODORE GÉRICAULT - La Balsa de la Medusa (Museo del Louvre, 1818-19).jpg'
R('gericault_jangada_pai', GER, ['afogado'], (0.0, 0.4, 0.33, 1.0), t='A Jangada da Medusa (detalhe)')
R('gericault_jangada_corpos', GER, ['a_guardado'], (0.15, 0.55, 0.42, 1.0), t='A Jangada da Medusa (detalhe)')
R('gericault_jangada_mar', GER, ['l_carcereiro_coral'], (0.55, 0.35, 0.85, 0.9), t='A Jangada da Medusa (detalhe)')
R('kittelsen_draugen', C + 'Draugen.jpg', ['afogado_real'], (0.25, 0.0, 0.55, 0.53), t='Draugen, o afogado do mar')
R('potter_touro', C + 'Paulus Potter - The Bull - 136 - Mauritshuis.jpg', ['srd_gorgona'], (0.4, 0.1, 0.75, 0.9), t='O Touro (detalhe)')
COPLEY = C + 'Watson and the Shark MET DP140862.jpg'
R('copley_tubarao', COPLEY, ['srd_tubarao_cacador'], (0.45, 0.325, 0.9, 1.0), t='Watson e o Tubarão (detalhe)')
R('copley_arpoador', COPLEY, ['l_coletor_mares'], (0.2, 0.0, 0.55, 0.6), t='Watson e o Tubarão (detalhe: o arpoador)')
R('copley_marujos', COPLEY, ['l_farol_brasa_marujo'], (0.0, 0.1, 0.35, 0.7), t='Watson e o Tubarão (detalhe: os marinheiros)')
R('kuniyoshi_sapo', C + 'Jiraiya - kuniyoshi - japanese heroes for the twelve signs.jpg', ['srd_sapo_gigante'], None, vy=0.3)
R('kuniyoshi_serpente', C + 'Ogata Shuma vs Python from Suikoden of Japanese Heroes by Utagawa Kuniyoshi.png', ['srd_remorhaz'], None, vy=0.3)
R('waterhouse_sereia', C + 'John William Waterhouse - The Siren, 1900.jpg', ['srd_bruxa_mar'], None, vy=0.1, t='A Sereia')
R('burne_jones_vampira', C + 'Burne-Jones-le-Vampire.jpg', ['srd_vampiro'], None, vy=0.15, t='A Vampira')
R('friedrich_carvalho', C + 'Alte Nationalgalerie-Friedrich-Eichbaum im Schnee DSC8227.jpg', ['srd_arvore_ancia'], (0.19, 0.15, 0.81, 0.85), vy=0.15, t='Carvalho na neve')
R('blake_dragao', C + 'Reddragon.jpg', ['srd_gigante_fogo'], (0.05, 0.0, 0.95, 0.9), t='O Grande Dragão Vermelho')
R('aldrovandi_basilisco', C + 'Basilisk (1640).png', ['srd_basilisco'], modo='caixa', vx=0.7)
R('topsell_lamia', C + 'Topsell-91.jpg', ['srd_lamia'], (0.4, 0.04, 0.95, 0.62))
R('uccello_dragao', C + 'Paolo Uccello - Saint George and the Dragon (National Gallery).jpg', ['srd_quimera'], (0.45, 0.3, 0.8, 0.95), t='São Jorge e o dragão (detalhe: o dragão)')
R('dore_suicidas_dir', C + 'DVinfernoForestOfSuicides m.jpg', ['a_tecelao'], (0.45, 0.0, 1.0, 0.55), t='Inferno, canto XIII: a floresta dos suicidas (detalhe)')
R('dore_chamas_dir', C + 'DVinfernoFlamingSpiritsOfEvilCounsellors m.jpg', ['srd_salamandra'], (0.4, 0.45, 0.95, 1.0), t='Inferno, canto XXVI: as chamas (detalhe)')
R('dore_glutoes', C + 'Inferno Canto 6 lines 49-52.jpg', ['a_conviva'], (0.0, 0.2, 0.5, 0.9), t='Inferno, canto VI: os gulosos sob a chuva')
R('dore_gelo_bocca', C + 'Inferno Canto 32 verses 97-98.jpg', ['l_degredado', 'l_baia_tripulante'], (0.2, 0.15, 0.8, 0.85), t='Inferno, canto XXXII: no gelo')
R('kuniyoshi_fantasma', 'met:45282', ['srd_fantasma'], (0.5, 0.0, 1.0, 1.0), t=None)
R('kuniyoshi_taira', 'met:893318', ['sombra'], (0.0, 0.0, 0.45, 1.0), t=None)
R('homem_caveira', 'met:437208', ['srd_arquimago'], modo='rosto', t=None)
R('escorpiao_moche', 'met:314463', ['srd_escorpiao_gigante'], modo='objeto', t=None)
R('cc0_albinus_esqueleto', 'arq:assets/acervo_cc0/' + 'albinus_esqueleto_rinoceronte_frente.jpg', ['srd_esqueleto_minotauro'], None, vy=0.1)

# --- vilões humanos (chefes): retratos europeus e uma máscara
R('vilao_sangrador', 'met:437843', ['l_sangrias_sangrador'], modo='rosto')
R('vilao_varo', 'met:437158', ['n_varo'], modo='rosto')
R('vilao_barao', 'met:436623', ['p_barao'], modo='rosto', zoom=3.2)
R('vilao_severo', 'met:437822', ['p_severo'], modo='rosto')
R('vilao_hask', 'met:437890', ['n_hask'], modo='rosto', zoom=3.2)
R('vila_zaida', 'met:643540', ['n_zaida'], modo='rosto')
R('mascara_iskar', 'met:547820', ['n_iskar'], modo='objeto')
R('mascara_vigia', 'met:547823', ['n_vigia_estante', 's_estatua_sal'], modo='objeto')

# --- Doré, Inferno (1857-1866)
R('dore_gelo_esq', C + 'Inferno Canto 32 verses 20-22.jpg', ['n_comensal'], (0.0, 0.32, 0.35, 0.84), t='Inferno, canto XXXII: os traidores no gelo (detalhe)')
R('dore_gelo_dir', C + 'Inferno Canto 32 verses 20-22.jpg', ['a_rosto'], (0.6, 0.32, 0.95, 0.84), t='Inferno, canto XXXII: os traidores no gelo (detalhe)')
R('dore_lama', C + 'Inferno Canto 7 lines 118-119.jpg', ['a_cansado'], (0.02, 0.36, 0.38, 0.87), t='Inferno, canto VII: os rancorosos na lama (detalhe)')
R('dore_minotauro', C + 'DVinfernoMinotaurOnCliff m.jpg', ['srd_minotauro'], (0.2, 0.04, 0.85, 0.70), t='Inferno, canto XII: o Minotauro')
R('dore_cerbero', C + 'Inferno Canto 6 - Cerberus (148618330) (cropped).jpg', ['srd_cao_infernal'], (0.0, 0.0, 0.5, 1.0), t='Inferno, canto VI: Cérbero')
R('dore_tumba', C + 'DVinfernoUbertiAddressesDante m.jpg', ['s_brasa_fala'], (0.1, 0.41, 0.7, 1.0), t='Inferno, canto X: Farinata na tumba de fogo')
R('dore_suicidas', C + 'DVinfernoForestOfSuicides m.jpg', ['n_enforcada'], (0.05, 0.03, 0.6, 0.58), t='Inferno, canto XIII: a floresta dos suicidas (detalhe)')
R('dore_furias', C + 'DVinfernoMegaeraTisifphoneAlecto m.jpg', ['srd_medusa'], (0.05, 0.02, 0.75, 0.68), t='Inferno, canto IX: as Fúrias')
R('dore_chuva_fogo', C + 'DVinfernoViolentInRainOfFire m.jpg', ['inquieto_chamas'], (0.15, 0.3, 0.5, 0.86), t='Inferno, canto XIV: a chuva de fogo (detalhe)')
R('dore_gerion', C + 'Inferno Canto 17 (148618706).jpg', ['srd_manticora'], (0.05, 0.05, 0.85, 0.84), t='Inferno, canto XVII: Gerião')
R('dore_serpente_homem', C + 'DVinfernoAgnelloChangingIntoSerpent m.jpg', ['srd_homem_lagarto'], (0.2, 0.2, 0.8, 0.8), t='Inferno, canto XXV: Agnello virando serpente')
R('dore_serpentes', C + 'DVinfernoAgnelloChangingIntoSerpent m.jpg', ['srd_serpente_venenosa'], (0.25, 0.48, 0.75, 0.98), t='Inferno, canto XXV: as serpentes (detalhe)')
R('dore_chamas', C + 'DVinfernoFlamingSpiritsOfEvilCounsellors m.jpg', ['brasa_viva'], (0.05, 0.45, 0.6, 1.0), t='Inferno, canto XXVI: as chamas dos conselheiros (detalhe)')
R('dore_anteu', C + 'DVinfernoGiantAntaeusLoweringDanteAndVirgil m.jpg', ['srd_gigante_gelo'], (0.1, 0.15, 0.95, 0.98), t='Inferno, canto XXXI: o gigante Anteu')

# --- candidatas do agente auxiliar (assets/acervo_cc0/, licença conferida no manifesto)
A = 'arq:assets/acervo_cc0/'
R('cc0_goya_desastres72', A + 'goya_desastres72_las_resultas_morcegos.jpg', ['srd_cria_vampirica'], (0.2, 0.15, 0.8, 0.8))
R('cc0_goya_sono_razao', A + 'goya_capricho43_sono_da_razao.jpg', ['asp_esquecimento'], (0.15, 0.1, 0.85, 0.85))
R('cc0_goya_duendes', A + 'goya_capricho49_duendecitos.jpg', ['srd_mefite_gelo', 'srd_mefite_magma'], (0.15, 0.1, 0.85, 0.85))
R('cc0_hendrich_fogo_fatuo', A + 'hendrich_fogo_fatuo_e_serpente.jpg', ['srd_fogo_fatuo'], (0.35, 0.05, 0.85, 0.95))
R('cc0_goya_canibais', A + 'goya_canibais_restos_humanos.jpg', ['srd_livido'], (0.25, 0.0, 0.65, 1.0))
R('cc0_kittelsen_skogtroll', A + 'kittelsen_skogtroll_1906.jpg', ['srd_gigante_pedra'], None, vy=0.1)
R('cc0_redon_flor_pantano', A + 'redon_flor_do_pantano_cabeca.jpg', ['guardiao_seiva', 'arvore_desperta'], (0.16, 0.12, 0.84, 0.8))
R('cc0_kittelsen_cinzeiro', A + 'kittelsen_cinzeiro_e_troll.jpg', ['srd_ettin'], (0.18, 0.12, 0.5, 0.75))
R('cc0_kittelsen_princesa', A + 'kittelsen_princesa_e_troll.jpg', ['n_aldra'], (0.4, 0.0, 0.95, 1.0))
R('cc0_goltzius_dragao', A + 'goltzius_dragao_devora_cadmo.jpg', ['srd_dragao_negro_jovem'], (0.4, 0.0, 0.9, 0.9))
R('cc0_cornelis_dragao', A + 'cornelis_haarlem_dragao_cadmo.jpg', ['srd_dragao_verde_jovem'], (0.15, 0.0, 0.6, 0.8))
R('cc0_redon_aranha', A + 'redon_aranha_sorridente_lito.jpg', ['aranha_gigante'], (0.2, 0.15, 0.8, 0.75))
R('cc0_callot_tentacao', A + 'callot_tentacao_santo_antao_1635.jpg', ['srd_diabo_correntes'], (0.35, 0.0, 0.65, 0.6))
R('cc0_hooke_mosca', A + 'hooke_cabeca_mosca_micrographia.jpg', ['srd_enxame_insetos'], (0.1, 0.0, 0.9, 1.0))
R('cc0_kuniyoshi_esqueleto', A + 'kuniyoshi_esqueleto_gigante_painel.jpg', ['srd_ogro_inquieto'], None, vy=0.0)
R('cc0_bosse_rateiro', A + 'bosse_cacador_de_ratos.jpg', ['srd_homem_rato'], None, vy=0.1)
R('cc0_redon_polipo', A + 'redon_polipo_disforme_ciclope.jpg', ['srd_aboleth'], None, vy=0.3)
R('mascara_oni', 'met:59425', ['srd_oni'], modo='objeto')
R('cc0_von_holst_frankenstein', A + 'von_holst_frankenstein_1831.jpg', ['srd_golem_carne'], None, vy=0.15)
R('cc0_rethel_amiga', A + 'rethel_morte_como_amiga_sino.jpg', ['sineiro'], (0.1, 0.05, 0.9, 0.8))
R('cc0_rethel_colera', A + 'rethel_morte_estranguladora_colera.jpg', ['zumbi_peste'], (0.1, 0.05, 0.9, 0.8))

# --- gravura de Bruegel, A Tentação de Santo Antão (1556, Met)
ANTAO = 'met:383057'
R('bruegel_antao_cabeca', ANTAO, ['s_velho_recife'], (0.38, 0.22, 0.66, 0.66), t='A Tentação de Santo Antão (detalhe: a cabeça gigante)')
R('bruegel_antao_jarro', ANTAO, ['srd_mimico'], (0.42, 0.65, 0.57, 0.89), t='A Tentação de Santo Antão (detalhe: o jarro que anda)')
R('bruegel_antao_bola', ANTAO, ['srd_boca_gorgolejante'], (0.56, 0.66, 0.71, 0.9), t='A Tentação de Santo Antão (detalhe)')
R('bruegel_antao_barril', ANTAO, ['larva_fome'], (0.26, 0.68, 0.41, 0.92), t='A Tentação de Santo Antão (detalhe)')
R('bruegel_antao_peixe', ANTAO, ['srd_merrow'], (0.28, 0.2, 0.48, 0.52), t='A Tentação de Santo Antão (detalhe: o peixe)')
# --- Schongauer, Santo Antão atormentado pelos demônios (c. 1470, Met)
SCH = 'met:336142'
R('schongauer_clava', SCH, ['srd_gnoll'], (0.25, 0.1, 0.5, 0.338), t='Santo Antão atormentado pelos demônios (detalhe)')
R('schongauer_barbado', SCH, ['srd_diabo_barbado'], (0.48, 0.13, 0.74, 0.378), t='Santo Antão atormentado pelos demônios (detalhe)')
R('schongauer_bico', SCH, ['harpia'], (0.68, 0.3, 0.96, 0.567), t='Santo Antão atormentado pelos demônios (detalhe)')
R('schongauer_boca', SCH, ['srd_glabrezu'], (0.1, 0.62, 0.42, 0.925), t='Santo Antão atormentado pelos demônios (detalhe)')
R('schongauer_escamas', SCH, ['srd_chuul'], (0.6, 0.62, 0.92, 0.925), t='Santo Antão atormentado pelos demônios (detalhe)')
R('schongauer_espinhos', SCH, ['srd_ankheg'], (0.04, 0.25, 0.34, 0.536), t='Santo Antão atormentado pelos demônios (detalhe)')
# --- gravura de Bruegel, A Paciência (1557, Met)
PAC = 'met:360001'
R('bruegel_paciencia_ovo', PAC, ['srd_otyugh'], (0.76, 0.66, 0.95, 0.97), t='A Paciência (detalhe)')
R('bruegel_paciencia_encapuzado', PAC, ['sahuagin'], (0.25, 0.62, 0.42, 0.895), t='A Paciência (detalhe)')

# --- substitutos sem símbolo cristão (o mesmo objeto da figura de combate, quando há): Met e Weiditz
O = dict(modo='objeto')
R('presepio_casaco', 'met:676444', ['asp_traicao'], (0.2, 0.06, 0.8, 0.5))
R('tang_guardiao_espinhos', 'met:51990', ['ser_pintado'], **O)
R('tang_guardiao_leao', 'met:44797', ['ser_pesador'], **O)
R('tang_guardiao_alado', 'met:49197', ['asp_cinza'], **O)
R('tang_guerreiro', 'met:42382', ['asp_guerra'], (0.2, 0.03, 0.8, 0.48))
R('enlutado_capuz', 'met:464366', ['ser_martir'], (0.22, 0.03, 0.78, 0.5))
R('enlutado_livro', 'met:464369', ['sacerdote_seiva'], (0.22, 0.03, 0.78, 0.5))
R('enlutado_chorando', 'met:468637', ['espectro'], (0.2, 0.03, 0.8, 0.5))
R('vitoria_alada', 'met:12019', ['ser_roda'], (0.1, 0.05, 0.9, 0.55))
R('presepio_velho_pele', 'met:675969', ['s_cavador'], (0.25, 0.08, 0.75, 0.5))
R('presepio_chapeu', 'met:675970', ['dlg_capanga', 's_capanga'], (0.25, 0.1, 0.75, 0.5))
R('presepio_amarelo', 'met:675973', ['srd_bruto'], (0.22, 0.08, 0.78, 0.52))
R('rosa_soldado', 'met:397923', ['bandido'], (0.15, 0.05, 0.85, 0.45))
R('rosa_apontando', 'met:397928', ['srd_assassino'], (0.3, 0.05, 0.9, 0.45))
R('selvagem', 'met:669277', ['s_comedor_cal'], (0.02, 0.04, 0.5, 0.55))
R('hollar_mulher_3', 'met:361502', ['asp_mare'], (0.0, 0.14, 1.0, 0.6))
R('weiditz_espadachim', 'c:File:Weiditz Trachtenbuch 051-052.jpg', ['capitao_bandido'], (0.02, 0.1, 0.42, 0.6))
R('weiditz_encapuzado', 'c:File:Weiditz Trachtenbuch 026-027.jpg', ['cultista', 'srd_acolito'], (0.03, 0.17, 0.45, 0.65))
R('weiditz_alabardeiro', 'c:File:Weiditz Trachtenbuch 031-032.jpg', ['srd_cavaleiro', 'mr_soldado_coroa'], (0.0, 0.14, 0.47, 0.62))
R('dragao_alado', 'c:File:WingedDragon-bw.png', ['srd_dragao_azul_jovem', 'srd_serpe'], modo='caixa', vx=0.85)
R('dragao_ornamento', 'met:812244', ['srd_dragao_vermelho_jovem'], **O)
R('cc0_rethel_morte_barricada', A + 'rethel_totentanz5_morte_na_barricada.jpg', ['a_alferes'], (0.6, 0.06, 0.98, 0.62))
R('cc0_rethel_barricada', A + 'rethel_totentanz5_morte_na_barricada.jpg', ['n_pelotao'], (0.0, 0.04, 0.52, 0.62))
R('cheselden_esqueleto', 'c:File:Cheselden t33.jpg', ['sepulcral'], (0.15, 0.09, 0.8, 0.6))
