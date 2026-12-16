# -*- coding: utf-8 -*-
"""Plano 3: o resto do bestiario (sem equivalente nos bestiarios antigos do agente do acervo)."""
GRUPOS = [
    {'g': 'p3_espectro', 'ids': ['espectro', 'aparicao', 'srd_fantasma'], 'buscas': [
        ('commons', 'ghost apparition engraving 18th century', 8), ('met9', 'ghost apparition etching', 8), ('commons', 'Fuseli ghost', 6)]},
    {'g': 'p3_sepulcral', 'ids': ['sepulcral', 'a_alferes'], 'buscas': [
        ('met9', 'Death standard bearer', 6), ('commons', 'Totentanz Fahnentraeger Tod', 6), ('met9', 'Death soldier woodcut', 6), ('met9', 'Urs Graf death', 4)]},
    {'g': 'p3_afogado', 'ids': ['afogado', 'a_guardado', 'a_rosto'], 'buscas': [
        ('commons', 'Kittelsen Draugen', 6), ('commons', 'Kittelsen Nøkken', 6), ('commons', 'drowned man engraving', 6)]},
    {'g': 'p3_reflexo', 'ids': ['reflexo'], 'buscas': [
        ('commons', 'Rossetti How They Met Themselves', 4), ('met9', 'death mirror vanitas engraving', 8), ('met9', 'Baldung death woman', 6)]},
    {'g': 'p3_vidro', 'ids': ['sentinela_vidro', 'n_vigia_estante', 'srd_guardiao_escudo'], 'buscas': [
        ('commons', 'Homunculus Faust engraving', 6), ('commons', 'Heemskerck Colossus of Rhodes', 4), ('met9', 'Colossus of Rhodes', 6), ('met9', 'automaton engraving', 4)]},
    {'g': 'p3_lobos', 'ids': ['lobo', 'lobo_atroz', 'lobo_inverno'], 'buscas': [
        ('met9', 'Ridinger wolf', 8), ('commons', 'Ridinger Wolf Kupferstich', 6), ('met9', 'wolf etching', 8), ('commons', 'Bewick wolf', 4)]},
    {'g': 'p3_ursos', 'ids': ['urso_pardo', 'srd_urso_branco', 'srd_urso_coruja'], 'buscas': [
        ('met9', 'Ridinger bear', 8), ('met9', 'bear etching', 8), ('commons', 'polar bear engraving 18th century', 6), ('commons', 'eagle owl engraving', 4)]},
    {'g': 'p3_caes', 'ids': ['srd_mastim', 'srd_hiena_gigante', 'n_sabujo_sangue'], 'buscas': [
        ('met9', 'Ridinger dog', 8), ('met9', 'hyena', 6), ('commons', 'hyena engraving', 6), ('met9', 'mastiff', 4)]},
    {'g': 'p3_cerbero', 'ids': ['srd_cao_morte', 'srd_cao_infernal'], 'buscas': [
        ('met9', 'Hercules Cerberus engraving', 8), ('commons', 'Blake Cerberus Dante', 4), ('met9', 'Cerberus', 6)]},
    {'g': 'p3_abutre', 'ids': ['srd_abutre_gigante', 'srd_vrock'], 'buscas': [
        ('met9', 'vulture', 8), ('commons', 'vulture engraving', 8), ('met9', 'Temptation of Saint Anthony', 8)]},
    {'g': 'p3_arvores', 'ids': ['arvore_desperta', 'guardiao_seiva', 'srd_arvore_ancia'], 'buscas': [
        ('commons', 'Arthur Rackham tree', 10), ('commons', 'Rackham trees faces', 6), ('commons', 'Kittelsen tree', 6)]},
    {'g': 'p3_insetos2', 'ids': ['escaravelho', 'srd_ankheg', 'srd_escorpiao_gigante'], 'buscas': [
        ('commons', 'Rösel Maulwurfsgrille', 6), ('commons', 'Seba Thesaurus scorpion', 6), ('met9', 'scorpion', 6), ('met9', 'beetle engraving', 6)]},
    {'g': 'p3_elementais', 'ids': ['srd_elemental_fogo', 'srd_elemental_terra', 'srd_elemental_agua'], 'buscas': [
        ('commons', 'Arcimboldo Earth Four Elements', 6), ('commons', 'Arcimboldo Water 1566', 4), ('commons', 'Arcimboldo Fire 1566', 4), ('met9', 'Four Elements engraving', 8)]},
    {'g': 'p3_mefites', 'ids': ['srd_mefite_gelo', 'srd_mefite_magma'], 'buscas': [
        ('met9', 'Goya Duendecitos', 4), ('met9', 'imp devil small etching', 8), ('commons', 'imp demon engraving', 6)]},
    {'g': 'p3_harpia', 'ids': ['harpia'], 'buscas': [
        ('met9', 'harpy', 8), ('commons', 'harpy engraving', 8), ('commons', 'harpies painting', 4)]},
    {'g': 'p3_gargula', 'ids': ['gargula'], 'buscas': [
        ('met9', 'Meryon Le Stryge', 4), ('aic', 'Meryon Stryge', 4), ('commons', 'Meryon Le Stryge', 4), ('met9', 'gargoyle', 6)]},
    {'g': 'p3_espada', 'ids': ['srd_espada_voadora'], 'buscas': [
        ('commons', 'emblem hand from clouds sword', 8), ('met9', 'sword emblem', 6), ('met9', 'flying sword', 4)]},
    {'g': 'p3_mimico', 'ids': ['srd_mimico'], 'buscas': [
        ('met9', 'Pandora box', 8), ('commons', 'Pandora box engraving', 6)]},
    {'g': 'p3_bruxas', 'ids': ['srd_bruxa_mar', 'srd_bruxa_verde'], 'buscas': [
        ('met9', 'Lo Stregozzo witch procession', 4), ('met9', 'witches sabbath Baldung', 4), ('met9', 'Gheyn witches', 6), ('met9', 'Goya Linda maestra', 4), ('met9', 'witch', 8)]},
    {'g': 'p3_mar', 'ids': ['srd_merrow', 'sahuagin', 'srd_tubarao_cacador'], 'buscas': [
        ('met9', 'triton engraving', 8), ('commons', 'Dagon idol engraving', 6), ('commons', 'Watson and the Shark Copley', 4), ('met9', 'shark', 4)]},
    {'g': 'p3_licantropos', 'ids': ['srd_lobisomem', 'srd_homem_javali', 'srd_gnoll'], 'buscas': [
        ('commons', 'Cranach werewolf woodcut', 4), ('met9', 'Cranach werewolf', 4), ('met9', 'Circe Ulysses companions swine', 6), ('commons', 'Circe companions of Ulysses transformed engraving', 6)]},
    {'g': 'p3_minotauro', 'ids': ['srd_minotauro', 'srd_esqueleto_minotauro'], 'buscas': [
        ('commons', 'Watts The Minotaur', 4), ('met9', 'Minotaur', 8), ('commons', 'bull skeleton engraving', 4)]},
    {'g': 'p3_cavalo', 'ids': ['srd_esqueleto_cavalo'], 'buscas': [
        ('commons', 'Stubbs Anatomy of the Horse skeleton', 6), ('met9', 'Stubbs anatomy horse', 6), ('met9', 'Death on a pale horse', 6)]},
    {'g': 'p3_diabos', 'ids': ['srd_diabo_barbado', 'srd_diabo_correntes', 'srd_glabrezu'], 'buscas': [
        ('commons', 'Codex Gigas devil', 4), ('commons', 'Pacher Saint Wolfgang devil', 4), ('met9', 'devil engraving', 8), ('met9', 'demon chains', 4)]},
    {'g': 'p3_aboleth', 'ids': ['srd_aboleth', 'srd_chuul'], 'buscas': [
        ('commons', 'Denys de Montfort colossal octopus', 4), ('commons', 'Herbst Krabben Kupferstich', 6), ('commons', 'Haeckel Kunstformen Decapoda', 4), ('commons', 'kraken engraving', 6)]},
    {'g': 'p3_lamia', 'ids': ['srd_lamia', 'srd_medusa'], 'buscas': [
        ('commons', 'Khnopff Caresses sphinx', 4), ('commons', 'Caravaggio Medusa', 4), ('commons', 'Rubens Head of Medusa', 4), ('met9', 'Medusa', 8), ('met9', 'sphinx engraving', 6)]},
    {'g': 'p3_vampiro', 'ids': ['srd_vampiro', 'srd_cria_vampirica'], 'buscas': [
        ('commons', 'Le Vampire 1864 lithograph de Moraine', 4), ('commons', 'Philip Burne-Jones The Vampire', 4), ('commons', 'Varney the Vampire', 4), ('commons', 'vampire engraving', 6)]},
    {'g': 'p3_gigantes', 'ids': ['srd_gigante_colina', 'srd_gigante_pedra', 'srd_gigante_gelo', 'srd_gigante_fogo', 'srd_ettin', 'srd_oni', 'ogro'], 'buscas': [
        ('met9', 'Fall of the Giants', 8), ('met9', 'Polyphemus', 8), ('commons', 'Polyphemus painting', 6), ('met9', 'giant engraving', 6), ('commons', 'Gog Magog giants', 4)]},
    {'g': 'p3_gorgona', 'ids': ['srd_gorgona'], 'buscas': [
        ('met9', 'Jason bulls', 6), ('commons', 'Jason taming the fire-breathing bulls', 4), ('commons', 'brazen bull Phalaris engraving', 4)]},
    {'g': 'p3_mamute', 'ids': ['srd_mamute'], 'buscas': [
        ('commons', 'Figuier La Terre avant le deluge mammouth', 6), ('commons', 'Riou mammoth', 4), ('commons', 'mammoth engraving 19th century', 6)]},
    {'g': 'p3_quimera', 'ids': ['srd_quimera', 'srd_manticora'], 'buscas': [
        ('met9', 'Bellerophon Chimera', 8), ('commons', 'Bellerophon Chimera engraving', 6), ('met9', 'chimera', 4)]},
    {'g': 'p3_hidra', 'ids': ['srd_hidra', 'srd_serpe'], 'buscas': [
        ('aic', 'Moreau Hercules Lernaean Hydra', 4), ('met9', 'Hercules Hydra', 8), ('commons', 'Riou pterodactyl', 4), ('commons', 'Figuier pterodactyle', 4)]},
    {'g': 'p3_remorhaz', 'ids': ['srd_remorhaz'], 'buscas': [
        ('commons', 'Egede sea serpent 1734', 4), ('commons', 'sea serpent engraving', 6), ('commons', 'Lindwurm Holzschnitt', 4)]},
    {'g': 'p3_dragoes', 'ids': ['srd_dragao_branco_jovem', 'srd_dragao_verde_jovem', 'srd_dragao_azul_jovem', 'srd_dragao_vermelho_jovem'], 'buscas': [
        ('commons', 'Uccello Saint George dragon', 4), ('commons', 'Moreau Saint George dragon', 4), ('met9', 'Saint George dragon engraving', 8), ('commons', 'Raphael Saint George dragon', 4)]},
    {'g': 'p3_serpente', 'ids': ['srd_serpente_venenosa'], 'buscas': [
        ('commons', 'Seba Thesaurus serpent', 8), ('met9', 'snake engraving', 6)]},
    {'g': 'p3_mortos_misc', 'ids': ['a_conviva', 'a_cansado', 'a_afilhado', 'p_sopro_cinza', 'l_mudo_morto'], 'buscas': [
        ('met9', 'Gula Gluttony Matham', 6), ('commons', 'fisherman and the jinni engraving', 4), ('met9', 'genie smoke vessel', 4), ('met9', 'Death and the monk', 6)]},
]
