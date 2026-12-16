# -*- coding: utf-8 -*-
"""Plano 1: monstros dos niveis iniciais (Brumafunda e Vale Putrido)."""
GRUPOS = [
    {'g': 'p1_esqueleto', 'ids': ['esqueleto', 'inquieto'], 'buscas': [
        ('commons', 'Vesalius Fabrica skeleton woodcut', 10), ('commons', 'Albinus Tabulae sceleti Wandelaar skeleton', 8),
        ('met', 'Vesalius skeleton', 6), ('met', 'Holbein Dance of Death', 8)]},
    {'g': 'p1_carnical', 'ids': ['carnical', 'srd_livido'], 'buscas': [
        ('commons', 'Goya cannibals contemplating human remains', 6), ('commons', 'ghoul engraving', 8),
        ('met', 'Goya Caprichos witches', 8), ('aic', 'ghoul', 6)]},
    {'g': 'p1_sombra', 'ids': ['sombra'], 'buscas': [
        ('commons', 'Odilon Redon lithograph Dans le Reve', 10), ('met', 'Odilon Redon lithograph', 10), ('aic', 'Odilon Redon Night', 8)]},
    {'g': 'p1_peste', 'ids': ['zumbi_peste'], 'buscas': [
        ('commons', 'Rethel Tod als Erwuerger', 6), ('commons', 'Pest Totentanz Holzschnitt', 8), ('met', 'plague engraving death', 8)]},
    {'g': 'p1_ratos', 'ids': ['rato_peste', 'srd_rato_gigante'], 'buscas': [
        ('commons', 'Bewick rat wood engraving', 6), ('commons', 'rats engraving 17th century', 8), ('met', 'rats etching', 8),
        ('commons', 'Rattenkoenig', 6)]},
    {'g': 'p1_estirge', 'ids': ['srd_estirge'], 'buscas': [
        ('commons', 'Hooke Micrographia flea', 6), ('commons', 'Hooke Micrographia gnat', 6), ('met', 'mosquito engraving', 6)]},
    {'g': 'p1_morcegos', 'ids': ['srd_enxame_morcegos'], 'buscas': [
        ('commons', 'Haeckel Kunstformen Chiroptera', 6), ('met', 'Goya sleep of reason produces monsters', 6), ('met', 'bats etching', 8)]},
    {'g': 'p1_crocodilo', 'ids': ['srd_crocodilo'], 'buscas': [
        ('commons', 'Seba Thesaurus crocodile', 8), ('met', 'crocodile engraving', 8), ('commons', 'crocodile engraving 17th century', 6)]},
    {'g': 'p1_gosmas', 'ids': ['srd_gosma_cinzenta', 'srd_geleia_ocre', 'srd_lodo_negro', 'srd_cubo_gelatinoso'], 'buscas': [
        ('commons', 'Haeckel Kunstformen der Natur Mycetozoa', 6), ('commons', 'Haeckel Kunstformen der Natur Discomedusae', 6),
        ('commons', 'Haeckel Kunstformen Siphonophorae', 4), ('met', 'Redon Marsh Flower', 4), ('commons', 'Redon marsh flower sad human head', 4)]},
    {'g': 'p1_lagarto', 'ids': ['srd_homem_lagarto'], 'buscas': [
        ('commons', 'lizard man engraving monster', 8), ('met', 'lizard demon', 6), ('commons', 'Seba Thesaurus lizard plate', 6)]},
    {'g': 'p1_sapo', 'ids': ['srd_sapo_gigante'], 'buscas': [
        ('commons', 'Roesel von Rosenhof Historia naturalis ranarum toad', 8), ('met', 'toad', 8), ('commons', 'Figuier Labyrinthodon Riou', 4)]},
    {'g': 'p1_fogofatuo', 'ids': ['srd_fogo_fatuo'], 'buscas': [
        ('commons', 'Irrlichter Gemaelde', 6), ('commons', 'will-o-the-wisp painting', 8), ('commons', 'ignis fatuus engraving', 6)]},
    {'g': 'p1_bruxa_noite', 'ids': ['srd_bruxa_noite'], 'buscas': [
        ('commons', 'Fuseli The Nightmare', 8), ('met', 'Fuseli Nightmare', 6), ('commons', 'incubus nightmare engraving', 6)]},
    {'g': 'p1_trolls', 'ids': ['troll', 'srd_monte_rastejante', 'arvore_desperta'], 'buscas': [
        ('commons', 'Kittelsen Skogtroll', 8), ('commons', 'John Bauer troll', 10), ('commons', 'Kittelsen troll', 10)]},
    {'g': 'p1_dragao_negro', 'ids': ['srd_dragao_negro_jovem'], 'buscas': [
        ('commons', 'Goltzius dragon devouring companions of Cadmus', 6), ('met', 'Goltzius Cadmus dragon', 6),
        ('commons', 'Cornelis van Haarlem dragon Cadmus', 4), ('met', 'dragon engraving', 8)]},
    {'g': 'p1_aranha', 'ids': ['aranha_gigante'], 'buscas': [
        ('commons', 'Odilon Redon spider', 6), ('met', 'Redon spider', 6), ('aic', 'Odilon Redon spider', 6), ('commons', 'Merian spider bird Surinam', 4)]},
    {'g': 'p1_dretch', 'ids': ['srd_dretch'], 'buscas': [
        ('met', 'Callot Temptation of Saint Anthony', 6), ('commons', 'Teniers temptation of Saint Anthony demons', 6), ('met', 'demon etching', 8),
        ('commons', 'Goya Duendecitos Capricho', 4)]},
    {'g': 'p1_fungo', 'ids': ['srd_fungo_violeta'], 'buscas': [
        ('commons', 'Sowerby coloured figures English fungi', 8), ('commons', 'Bulliard Herbier de la France champignons', 8),
        ('commons', 'Cortinarius violaceus illustration', 6)]},
    {'g': 'p1_insetos', 'ids': ['srd_enxame_insetos', 'larva_fome'], 'buscas': [
        ('commons', 'Hooke Micrographia fly', 6), ('met', 'flies insects engraving', 8), ('commons', 'Roesel Insecten-Belustigung', 8)]},
    {'g': 'p1_ogro_inquieto', 'ids': ['srd_ogro_inquieto'], 'buscas': [
        ('commons', 'Kuniyoshi Takiyasha skeleton spectre', 6), ('met', 'Kuniyoshi skeleton', 6), ('aic', 'Kuniyoshi skeleton', 6)]},
    {'g': 'p1_homem_rato', 'ids': ['srd_homem_rato'], 'buscas': [
        ('commons', 'rat headed man engraving', 8), ('met', 'rat catcher etching', 6), ('commons', 'Grandville rat', 6)]},
    {'g': 'p1_aberracoes', 'ids': ['srd_boca_gorgolejante', 'srd_otyugh'], 'buscas': [
        ('commons', 'Redon Les Origines polype difforme cyclope', 6), ('met', 'Redon Origins', 8), ('aic', 'Redon Origins', 6), ('commons', 'Odilon Redon cyclops', 4)]},
    {'g': 'p1_golem', 'ids': ['srd_golem_carne'], 'buscas': [
        ('commons', 'Frankenstein 1831 frontispiece', 6), ('commons', 'Theodor von Holst Frankenstein', 6)]},
    {'g': 'p1_sineiro', 'ids': ['sineiro', 'corvin_inimigo', 'corvin'], 'buscas': [
        ('commons', 'Rethel Der Tod als Freund', 6), ('met', 'Rethel Death as a Friend', 6), ('met', 'bell ringer etching', 6)]},
]
