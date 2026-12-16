# -*- coding: utf-8 -*-
"""Plano 2: chefes, Aspectos e Imperadores (2 candidatas cada). Serafim e ser_* ficam de fora (so video)."""
GRUPOS = [
    {'g': 'p2_guerra', 'ids': ['asp_guerra'], 'buscas': [
        ('commons', 'Franz von Stuck Der Krieg 1894', 6), ('commons', 'Böcklin Der Krieg 1896', 6), ('met9', 'Rethel Auch ein Totentanz', 8)]},
    {'g': 'p2_inverno', 'ids': ['asp_inverno'], 'buscas': [
        ('commons', 'Arcimboldo Winter 1563', 6), ('met9', 'Hiems Winter old man engraving', 8), ('met9', 'Saenredam Winter', 4), ('commons', 'Boreas engraving old man winter', 6)]},
    {'g': 'p2_traicao', 'ids': ['asp_traicao', 'a_delator'], 'buscas': [
        ('met9', 'Judas kiss engraving', 8), ('commons', 'Judas hanging himself engraving', 8), ('met9', 'Fraud allegory', 6), ('commons', 'Ensor masks intrigue', 6)]},
    {'g': 'p2_fome', 'ids': ['asp_fome'], 'buscas': [
        ('commons', 'Goya Saturn Devouring His Son', 6), ('commons', 'Hours of Catherine of Cleves mouth of hell', 6), ('met9', 'mouth of hell', 6)]},
    {'g': 'p2_peste', 'ids': ['asp_peste'], 'buscas': [
        ('commons', 'Kittelsen Pesta', 10), ('commons', 'Böcklin Die Pest 1898', 6), ('commons', 'Kittelsen Svartedauden', 8)]},
    {'g': 'p2_velhice', 'ids': ['asp_velhice', 'a_tecelao'], 'buscas': [
        ('commons', 'Goya Atropos Las Parcas', 6), ('met9', 'Three Fates engraving', 8), ('commons', 'old woman spinning Rijksmuseum', 8), ('met9', 'old woman spinning', 6)]},
    {'g': 'p2_cinza', 'ids': ['asp_cinza', 's_brasa_fala'], 'buscas': [
        ('commons', 'Kircher Moloch Oedipus Aegyptiacus', 6), ('commons', 'John Martin Satan presiding at the Infernal Council', 6),
        ('met9', 'John Martin Paradise Lost mezzotint', 8), ('commons', 'Arcimboldo Fire 1566', 6)]},
    {'g': 'p2_desalento', 'ids': ['asp_desalento', 's_pastor_nevoa'], 'buscas': [
        ('commons', 'Schwind Erlkönig', 6), ('commons', 'Erlkönig Gemaelde', 8), ('commons', 'ghost child painting 19th century', 6), ('met9', 'Melancholia engraving', 6)]},
    {'g': 'p2_mare', 'ids': ['asp_mare', 'imp_veu', 'i_morwenna_sem_adaga'], 'buscas': [
        ('commons', 'Kittelsen Havfrue', 6), ('commons', 'Scylla engraving monster', 8), ('commons', 'Draper The Kelpie', 4),
        ('commons', 'Delaroche Young Martyr', 4), ('commons', 'Montfort poulpe colossal', 4)]},
    {'g': 'p2_esquecimento', 'ids': ['asp_esquecimento', 'aparicao'], 'buscas': [
        ('commons', 'Goya El Coloso', 6), ('commons', 'Goya Disparate de miedo', 6), ('met9', 'Goya Disparates', 8), ('commons', 'Redon eye like a strange balloon', 6)]},
    {'g': 'p2_ferro', 'ids': ['imp_ferro'], 'buscas': [
        ('met9', 'Burgkmair Maximilian on horseback', 6), ('met9', 'Goltzius Roman Heroes', 10), ('commons', 'Goltzius Roman heroes Torquatus', 4)]},
    {'g': 'p2_vida', 'ids': ['imp_vida', 'driade', 'n_enforcada'], 'buscas': [
        ('commons', 'Arcimboldo Flora', 6), ('commons', 'Arcimboldo Spring', 4), ('commons', 'Evelyn De Morgan The Dryad', 4),
        ('met9', 'Apollo and Daphne engraving', 8), ('commons', 'Daphne transformed into laurel engraving', 6)]},
    {'g': 'p2_memoria', 'ids': ['imp_memoria', 'srd_senhor_mumias'], 'buscas': [
        ('commons', 'David Roberts statues of Memnon Thebes lithograph', 6), ('commons', 'Description de l Egypte colosses Memnon', 6),
        ('commons', 'veiled prophet Khorassan engraving', 4), ('met9', 'veiled figure', 6)]},
    {'g': 'p2_teodric', 'ids': ['teodric_inimigo', 'h_teodric_prologo', 'teodric'], 'buscas': [
        ('met9', 'Goltzius standard bearer', 6), ('met9', 'Lucas van Leyden knight', 6), ('met9', 'armored knight engraving 16th century', 8)]},
    {'g': 'p2_contador', 'ids': ['s_contador', 's_corvos', 'n_corvos'], 'buscas': [
        ('met9', 'Manet The Raven Poe', 6), ('commons', 'Manet Le Corbeau Poe', 6), ('met9', 'Kyosai crow', 6), ('commons', 'ravens gallows engraving', 6)]},
    {'g': 'p2_comedor_cal', 'ids': ['s_comedor_cal'], 'buscas': [
        ('met9', 'Ribera Drunken Silenus', 6), ('commons', 'Ribera Silenus etching', 4), ('met9', 'giant glutton', 4)]},
    {'g': 'p2_espantalho', 'ids': ['s_espantalho', 'l_membros'], 'buscas': [
        ('met9', 'Goya Disasters of War', 12), ('commons', 'scarecrow engraving', 6)]},
    {'g': 'p2_calcedon', 'ids': ['s_calcedon', 'afogado_real', 'srd_armadura_animada'], 'buscas': [
        ('met9', 'Hamlet ghost Fuseli', 6), ('commons', 'Hamlet ghost armour engraving', 6), ('commons', 'Der feurige Reiter', 4), ('met9', 'armour etching Hollar', 6)]},
    {'g': 'p2_recife', 'ids': ['s_velho_recife'], 'buscas': [
        ('commons', 'Kittelsen Sjøtrollet', 8), ('commons', 'Kittelsen Havtroll', 6), ('commons', 'Arcimboldo Water 1566', 6)]},
    {'g': 'p2_capataz', 'ids': ['n_capataz_morto', 'l_mineiro_esquecido'], 'buscas': [
        ('commons', 'Agricola De re metallica daemon', 6), ('commons', 'Berggeist Holzschnitt', 6), ('commons', 'Rübezahl', 6)]},
    {'g': 'p2_pelotao', 'ids': ['n_pelotao', 'n_comensal'], 'buscas': [
        ('commons', 'Leviathan frontispiece Abraham Bosse', 6), ('commons', 'Blake whirlwind of lovers', 4), ('met9', 'Leviathan Hobbes', 4)]},
    {'g': 'p2_aldra', 'ids': ['n_aldra', 'brasa_viva', 'srd_salamandra'], 'buscas': [
        ('commons', 'Atalanta fugiens salamander emblem', 6), ('commons', 'Maier Atalanta fugiens emblem', 8), ('commons', 'Baldung witches sabbath 1510', 6)]},
    {'g': 'p2_rei_sal', 'ids': ['n_rei_sal', 's_estatua_sal', 'mumia', 'srd_senhor_mumias'], 'buscas': [
        ('met9', 'Lot wife pillar of salt', 6), ('commons', 'Lot wife pillar of salt engraving', 6), ('commons', 'Description de l Egypte momie', 8)]},
    {'g': 'p2_reis_mortos', 'ids': ['l_naufragio_rei_rei', 'n_rei_sal', 'srd_vampiro'], 'buscas': [
        ('commons', 'Three living and three dead', 8), ('met9', 'Holbein Dance of Death king', 6), ('met9', 'death and the king', 6)]},
    {'g': 'p2_queimado', 'ids': ['l_celeiro_queimado_coletor', 'inquieto_chamas', 's_brasa_fala'], 'buscas': [
        ('met9', 'souls in purgatory flames engraving', 6), ('met9', 'damned soul hell fire', 6), ('commons', 'damned soul flames engraving', 6)]},
    {'g': 'p2_mestre', 'ids': ['p_mestre_inquieto', 'l_degredado', 'l_baia_tripulante'], 'buscas': [
        ('met9', 'death and the old man', 6), ('commons', 'frozen man ice engraving', 6), ('met9', 'Rembrandt old man etching', 6)]},
    {'g': 'p2_humanos', 'ids': ['p_severo', 'p_barao', 'n_iskar', 'n_varo', 'n_hask', 'n_zaida'], 'buscas': [
        ('met9', 'plague doctor', 4), ('commons', 'Doctor Schnabel von Rom', 4), ('met9', 'lantern man etching night', 6), ('met9', 'Rembrandt man with hat etching', 6)]},
]
