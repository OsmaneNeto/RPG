# -*- coding: utf-8 -*-
"""Plano 6: inimigos humanos sem figura propria (so museus: gravuras do Met e AIC)."""
GRUPOS = [
    {'g': 'p6_bandidos', 'ids': ['bandido', 'capitao_bandido', 'srd_bruto', 'srd_batedor', 'srd_espiao', 'srd_assassino', 'e_cacador', 'e_desertor', 's_capanga', 's_catador', 'dlg_capanga'], 'buscas': [
        ('met9', 'Salvator Rosa Figurine', 24), ('met9', 'bandit', 10)]},
    {'g': 'p6_soldados', 'ids': ['srd_guarda', 'dlg_guarda', 'dlg_sargento', 's_recruta', 's_coletor', 'l_guarda_tributo', 'e_guarda_comboio', 'srd_cavaleiro', 'srd_gladiador'], 'buscas': [
        ('met9', 'Urs Graf soldier', 8), ('met9', 'Landsknecht', 16), ('met9', 'halberdier', 8)]},
    {'g': 'p6_cultistas', 'ids': ['cultista', 's_beato', 'srd_acolito', 'sacerdote_seiva', 'inquisidor', 'ilvane'], 'buscas': [
        ('met9', 'flagellants', 8), ('met9', 'penitent hooded', 8), ('met9', 'monk standing', 8), ('met9', 'nun standing', 6)]},
    {'g': 'p6_magos', 'ids': ['mago_inimigo', 'srd_arquimago', 'n_iskar', 'p_severo'], 'buscas': [
        ('met9', 'Rembrandt Faust', 4), ('met9', 'astrologer', 8), ('met9', 'plague doctor', 4), ('met9', 'wizard', 6)]},
    {'g': 'p6_mar', 'ids': ['mara', 's_pescador', 's_mergulhador', 'l_farol_brasa_marujo', 'l_carcereiro_coral', 'l_coletor_mares', 's_vigia_coral', 'l_cais_coral_vigia'], 'buscas': [
        ('met9', 'fisherman', 10), ('met9', 'sailor', 10), ('met9', 'pirate', 6)]},
    {'g': 'p6_camponeses', 'ids': ['s_aldeao', 'n_wil', 'n_varo', 'n_hask', 'l_mineiro_esquecido', 'l_caieiras_capataz', 'l_restolho_meirinho', 'l_ilim_sar_raspador', 'l_sangrias_enfermeiro', 'l_sangrias_sangrador', 'p_acougueiro', 'n_zaida', 'l_intendente', 'l_coletor_grao', 'l_cacador_dizimo', 'n_cacador_dizimo', 'l_bodega_cacador', 'srd_nobre', 'p_barao', 'srd_homem_javali'], 'buscas': [
        ('met9', 'Ostade peasant', 12), ('met9', 'executioner', 6), ('met9', 'butcher', 6), ('met9', 'surgeon barber', 6), ('met9', 'nobleman portrait armor', 8), ('met9', 'woman with sword', 6), ('met9', 'hunter', 8)]},
]
