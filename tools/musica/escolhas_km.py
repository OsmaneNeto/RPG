# -*- coding: utf-8 -*-
"""Lote 3 do acervo: Kevin MacLeod (incompetech.com), CC BY 4.0, para a cor de cada reino e o épico moderno.

Cada faixa tem a licença conferida na página dela no incompetech (index.html?isrc=<ISRC>: "Licensed under
Creative Commons: By Attribution 4.0 License"), pelo processar.py, antes de baixar. O crédito sai exatamente
no formato pedido pelo autor. Reinos: bruma, ferro, memoria, vida, jade, veu, limiar (sem reino = universal).
Importado pelo escolhas.py."""

KM_LIC = ('CC BY 4.0: "%s" Kevin MacLeod (incompetech.com). Licensed under Creative Commons: By Attribution 4.0 License. '
          'http://creativecommons.org/licenses/by/4.0/')
ANO = {}


def km(fid, titulo, contextos, energia, reinos=None, ano='', **extra):
    d = dict(id=fid, km=titulo, obra=titulo, movimento='', compositor='Kevin MacLeod', interprete='Kevin MacLeod (incompetech.com)',
             ano=ano, licenca='CC-BY', licenca_texto=KM_LIC % titulo, contextos=contextos, energia=energia)
    if reinos:
        d['reinos'] = reinos
    d.update(extra)
    return d


FAIXAS_KM = [
    # ------------------------------------------------------------------ Memória: o deserto e o Oriente
    km('km_tabuk', 'Tabuk', ['explorar', 'viagem'], 0.42, ['memoria'], 2011),
    km('km_ibn_al_noor', 'Ibn Al-Noor', ['explorar', 'viagem', 'masmorra'], 0.5, ['memoria'], 2010),
    km('km_old_road', 'Old Road', ['cidade', 'viagem'], 0.55, ['memoria'], 2010),
    km('km_desert_city', 'Desert City', ['cidade', 'taverna'], 0.42, ['memoria'], 2009),
    km('km_hidden_wonders', 'Hidden Wonders', ['taverna', 'cidade', 'conversa'], 0.4, ['memoria'], 2017),
    km('km_mystery_bazaar', 'Mystery Bazaar', ['conversa', 'cidade'], 0.28, ['memoria'], 2017),
    km('km_east_tunesia', 'East of Tunesia', ['masmorra', 'explorar'], 0.3, ['memoria'], 2007),
    km('km_scarab', 'Curse of the Scarab', ['combate', 'combate_duro'], 0.85, ['memoria'], 2016),
    km('km_mummy', 'Return of the Mummy', ['masmorra', 'explorar'], 0.42, ['memoria'], 2017),
    km('km_snake_lady', 'Tenebrous Brothers Carnival - Snake Lady', ['conversa', 'masmorra'], 0.35, ['memoria'], 2010),
    km('km_manes', 'Temple of the Manes', ['explorar', 'descanso'], 0.2, ['memoria', 'veu'], 2007),
    # ------------------------------------------------------------------ Vida: a Índia, a floresta, a planície rubra
    km('km_dhaka', 'Dhaka', ['explorar', 'descanso', 'conversa'], 0.25, ['vida'], 2014),
    km('km_opium', 'Opium', ['descanso', 'explorar'], 0.15, ['vida'], 2007),
    km('km_jalandhar', 'Jalandhar', ['cidade', 'taverna'], 0.55, ['vida'], 2014),
    km('km_exotic_battle', 'Exotic Battle', ['combate', 'combate_perdendo'], 0.85, ['vida'], 2008),
    km('km_ascending_vale', 'Ascending the Vale', ['explorar', 'viagem'], 0.3, ['vida'], 2016),
    # ------------------------------------------------------------------ Céu de Jade: o Extremo Oriente e a neve
    km('km_ishikari', 'Ishikari Lore', ['explorar', 'viagem', 'cidade'], 0.3, ['jade'], 2007),
    km('km_ripples', 'Ripples', ['descanso', 'explorar'], 0.15, ['jade'], 2010),
    km('km_senbazuru', 'Senbazuru', ['conversa', 'luto'], 0.2, ['jade'], 2011),
    km('km_eastern_thought', 'Eastern Thought', ['cidade', 'explorar', 'taverna'], 0.4, ['jade'], 2010),
    km('km_mountain_emperor', 'Mountain Emperor', ['combate', 'combate_duro'], 0.85, ['jade'], 2017),
    km('km_himalayan', 'Himalayan Atmosphere', ['masmorra', 'explorar'], 0.25, ['jade', 'limiar'], 2007),
    km('km_finding_movement', 'Finding Movement', ['cidade', 'conversa'], 0.35, ['jade'], 2010),
    # ------------------------------------------------------------------ Brumafunda: o medieval celta
    km('km_moorland', 'Moorland', ['explorar', 'luto'], 0.25, ['bruma'], 2012),
    km('km_hidden_past', 'Hidden Past', ['explorar', 'masmorra'], 0.3, ['bruma'], 2016),
    km('km_achaidh_cheide', 'Achaidh Cheide', ['viagem', 'taverna'], 0.6, ['bruma'], 2007),
    km('km_celtic_impulse', 'Celtic Impulse', ['viagem', 'explorar'], 0.5, ['bruma'], 2007),
    km('km_errigal', 'Errigal', ['cidade', 'descanso'], 0.35, ['bruma'], 2007),
    km('km_master_feast', 'Master of the Feast', ['taverna', 'cidade'], 0.65, ['bruma', 'ferro'], 2014),
    km('km_minstrel_guild', 'Minstrel Guild', ['taverna', 'cidade'], 0.6, ['bruma'], 2012),
    km('km_village_consort', 'Village Consort', ['cidade', 'taverna'], 0.5, ['bruma'], 2017),
    km('km_thatched', 'Thatched Villagers', ['cidade', 'viagem'], 0.55, ['bruma'], 2010),
    km('km_teller_tales', 'Teller of the Tales', ['conversa', 'descanso'], 0.2, ['bruma'], 2014),
    km('km_liuto', 'Suonatore di Liuto', ['conversa', 'taverna'], 0.25, ['bruma', 'veu'], 2014),
    km('km_lord_land', 'Lord of the Land', ['viagem', 'explorar'], 0.4, ['bruma', 'ferro'], 2014),
    km('km_folk_round', 'Folk Round', ['descanso'], 0.2, ['bruma'], 2007),
    km('km_fiddles', 'Fiddles McGinty', ['taverna'], 0.7, ['bruma'], 2014),
    km('km_pyre', 'The Pyre', ['luto', 'derrota'], 0.35, ['bruma'], 2011),
    km('km_myst_moor', 'Myst on the Moor', ['explorar', 'masmorra'], 0.3, ['bruma', 'limiar'], 2016),
    km('km_angevin', 'Angevin', ['conversa', 'luto'], 0.2, ['bruma'], 2012),
    km('km_pippin', 'Pippin the Hunchback', ['taverna', 'cidade'], 0.45, ['bruma'], 2014),
    # ------------------------------------------------------------------ Ferro: marcial, metais
    km('km_crusade', 'Crusade', ['viagem', 'explorar'], 0.6, ['ferro'], 2011),
    km('km_heavy_industry', 'Crusade - Heavy Industry', ['cidade', 'explorar'], 0.55, ['ferro'], 2019),
    km('km_five_armies', 'Five Armies', ['combate', 'combate_duro'], 0.9, ['ferro'], 2011),
    km('km_death_kings', 'Death of Kings', ['luto', 'derrota'], 0.4, ['ferro'], 2011),
    km('km_majestic_hills', 'Majestic Hills', ['explorar', 'viagem'], 0.5, ['ferro'], 2008),
    km('km_volatile', 'Volatile Reaction', ['combate_duro', 'combate'], 0.9, ['ferro'], 2014),
    km('km_clash_defiant', 'Clash Defiant', ['combate_duro', 'pilares'], 0.9, ['ferro'], 2016),
    # ------------------------------------------------------------------ épico universal
    km('km_heroic_age', 'Heroic Age', ['vitoria'], 0.8, None, 2011),
    km('km_noble_race', 'Noble Race', ['combate', 'viagem'], 0.75, None, 2006),
    km('km_rynos', 'Rynos Theme', ['combate'], 0.8, None, 2016),
    km('km_gloom', 'Oppressive Gloom', ['masmorra', 'derrota'], 0.35, None, 2011),
    km('km_hero_down', 'Hero Down', ['derrota', 'combate_perdendo'], 0.55, None, 2011),
    km('km_long_road', 'Long Road Ahead', ['luto', 'descanso'], 0.3, None, 2009),
    km('km_colossus', 'Colossus', ['combate_duro', 'pilares'], 0.85, None, 2007),
    km('km_interloper', 'Interloper', ['combate_perdendo'], 0.8, None, 2008),
    km('km_dark_times', 'Dark Times', ['luto', 'derrota'], 0.3, None, 2010),
    km('km_tempting', 'Tempting Secrets', ['conversa', 'menu'], 0.35, None, 2013),
    km('km_lamentation', 'Lamentation', ['luto'], 0.15, ['veu'], 2009),
    # ------------------------------------------------------------------ Limiar: o estranho, o vazio
    km('km_halls_undead', 'Halls of the Undead', ['masmorra', 'pilares'], 0.5, ['limiar'], 2007),
    km('km_unlight', 'Unlight', ['combate_duro', 'epilogo_retorno'], 0.92, ['limiar'], 2011),
    km('km_dark_wizards', 'Final Battle of the Dark Wizards', ['pilares', 'epilogo_retorno'], 0.9, ['limiar'], 2015),
    km('km_darkest_child', 'Darkest Child', ['cidade', 'masmorra'], 0.25, ['limiar'], 2011),
    km('km_echoes_time', 'Echoes of Time', ['explorar', 'cidade'], 0.3, ['limiar'], 2013),
    km('km_ossuary', 'Ossuary 1 - A Beginning', ['explorar', 'descanso'], 0.2, ['limiar'], 2015),
    km('km_dragon_toast', 'Dragon and Toast', ['explorar', 'masmorra'], 0.35, ['limiar'], 2007),
]
