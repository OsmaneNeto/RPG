# -*- coding: utf-8 -*-
"""Plano 4: lacunas, so em museus (Met gravuras, AIC, Cleveland) - sem o motor de busca do Commons."""
GRUPOS = [
    {'g': 'p4_crocodilo', 'ids': ['srd_crocodilo', 'srd_homem_lagarto'], 'buscas': [
        ('cma', 'crocodile', 10), ('aic', 'crocodile etching', 8), ('met9', 'Hollar crocodile', 6), ('met9', 'lizard etching', 6)]},
    {'g': 'p4_sapo_serpente', 'ids': ['srd_sapo_gigante', 'srd_serpente_venenosa'], 'buscas': [
        ('cma', 'toad', 8), ('aic', 'toad', 6), ('met9', 'serpent', 10), ('cma', 'serpent snake print', 8)]},
    {'g': 'p4_escorpiao', 'ids': ['srd_escorpiao_gigante', 'srd_ankheg', 'srd_chuul'], 'buscas': [
        ('cma', 'scorpion', 8), ('aic', 'scorpion', 6), ('met9', 'crab', 8), ('met9', 'lobster', 6)]},
    {'g': 'p4_espectros', 'ids': ['espectro', 'aparicao', 'srd_fantasma', 'reflexo'], 'buscas': [
        ('aic', 'ghost', 10), ('aic', 'specter phantom', 8), ('cma', 'ghost', 8), ('met9', 'specter', 8), ('met9', 'phantom', 8)]},
    {'g': 'p4_mumias', 'ids': ['mumia', 'srd_senhor_mumias', 'n_rei_sal'], 'buscas': [
        ('met9', 'mummy', 10), ('cma', 'mummy', 6), ('aic', 'mummy', 6)]},
    {'g': 'p4_mar', 'ids': ['srd_tubarao_cacador', 'srd_aboleth', 'srd_remorhaz', 'asp_mare'], 'buscas': [
        ('met9', 'Watson and the Shark', 6), ('met9', 'sea monster', 10), ('met9', 'whale monster', 6), ('met9', 'Scylla', 8), ('met9', 'Andromeda monster', 8)]},
    {'g': 'p4_ursos', 'ids': ['srd_urso_branco', 'srd_hiena_gigante', 'srd_mamute'], 'buscas': [
        ('met9', 'polar bear', 6), ('aic', 'polar bear', 6), ('cma', 'bear', 8), ('aic', 'hyena', 6), ('met9', 'elephant etching', 6)]},
    {'g': 'p4_bestas', 'ids': ['srd_basilisco', 'srd_manticora', 'srd_gorgona', 'srd_urso_coruja'], 'buscas': [
        ('met9', 'basilisk', 6), ('met9', 'cockatrice', 4), ('met9', 'monster etching', 10), ('met9', 'bull etching', 8), ('met9', 'owl etching', 8)]},
    {'g': 'p4_fogo', 'ids': ['srd_salamandra', 'brasa_viva', 'srd_elemental_fogo', 'srd_mefite_magma', 'n_aldra'], 'buscas': [
        ('met9', 'salamander', 8), ('met9', 'fire spirit', 6), ('met9', 'Vulcan forge', 6), ('aic', 'fire demon', 6)]},
    {'g': 'p4_vampiros', 'ids': ['srd_vampiro', 'srd_cria_vampirica'], 'buscas': [
        ('met9', 'vampire', 8), ('aic', 'vampire', 8), ('cma', 'vampire', 6), ('met9', 'Munch', 8)]},
    {'g': 'p4_imperadores', 'ids': ['imp_ferro', 'imp_vida', 'imp_memoria', 'imp_veu', 'i_morwenna_sem_adaga'], 'buscas': [
        ('met9', 'emperor armor', 8), ('met9', 'Vertumnus', 6), ('met9', 'Flora goddess', 8), ('met9', 'Memnon', 6), ('met9', 'siren', 8), ('met9', 'drowned', 8)]},
    {'g': 'p4_corvos', 'ids': ['s_contador', 's_corvos', 'n_corvos'], 'buscas': [
        ('met9', 'raven', 10), ('met9', 'crows', 8), ('aic', 'raven', 6), ('aic', 'crow', 6)]},
    {'g': 'p4_gelo', 'ids': ['l_degredado', 'l_baia_tripulante', 'p_mestre_inquieto', 'n_comensal', 'srd_mefite_gelo'], 'buscas': [
        ('met9', 'frozen', 8), ('met9', 'winter old man', 8), ('aic', 'winter death', 6), ('met9', 'Death winter', 6)]},
    {'g': 'p4_alquimia', 'ids': ['n_vigia_estante', 'p_sopro_cinza', 'srd_golem_carne', 'mago_inimigo', 'srd_arquimago'], 'buscas': [
        ('met9', 'homunculus', 6), ('met9', 'alchemist', 10), ('met9', 'genie', 6), ('met9', 'sorcerer', 8), ('met9', 'magician', 8)]},
    {'g': 'p4_mortos', 'ids': ['a_cansado', 'a_afilhado', 'l_membros', 'inquieto_chamas', 'l_celeiro_queimado_coletor', 'srd_lodo_negro'], 'buscas': [
        ('met9', 'resurrection of the dead', 8), ('met9', 'damned souls', 8), ('met9', 'Signorelli', 6), ('met9', 'corpse', 8), ('met9', 'plague victims', 6)]},
    {'g': 'p4_mina', 'ids': ['n_capataz_morto', 'l_mineiro_esquecido', 'srd_elemental_terra'], 'buscas': [
        ('met9', 'miners mine', 8), ('met9', 'gnome dwarf mine', 6), ('met9', 'Agricola', 4)]},
    {'g': 'p4_arvores', 'ids': ['driade', 'guardiao_seiva', 'n_enforcada', 'a_cansado', 'arvore_desperta'], 'buscas': [
        ('met9', 'Daphne', 8), ('met9', 'dryad', 6), ('met9', 'tree spirit', 6), ('aic', 'Daphne laurel', 6), ('met9', 'wild man', 8)]},
    {'g': 'p4_armas', 'ids': ['srd_espada_voadora', 'srd_armadura_animada', 's_calcedon', 'afogado_real', 'srd_mimico'], 'buscas': [
        ('met9', 'sword hilt design', 8), ('met9', 'armour design', 8), ('met9', 'trophy of arms', 8), ('met9', 'chest coffer', 6), ('met9', 'ghost knight', 6)]},
]
