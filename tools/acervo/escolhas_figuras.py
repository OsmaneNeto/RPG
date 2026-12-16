# -*- coding: utf-8 -*-
"""Figuras de corpo inteiro para o palco de combate (PNG transparente, ~520 px de altura).

Estilo único do acervo: gravura com o papel removido, traço claro cor de osso sobre a sombra escura
da silhueta. Fontes com figura isolada no papel (Callot, De Gheyn, Beham, Rembrandt, Topsell,
Gessner, Aldrovandi, Dictionnaire infernal, Flaxman...).

Cada item: dict(tipo='figura', arq='figuras/x.png', ref=..., crop=..., fig={opções de processar.figura},
                m=[ids de BEST com esta figura própria], fam=[famílias], p=[pnjs], g=[chaves de pessoa],
                h=['classe|g|raça' de herói], alt=altura relativa (1 = humano)).
Todo id de BEST sem figura própria cai na família de `familia()` e, se ela estiver vazia, na do tipo (TIPO).
"""
import re

ITENS = []


def F(arq, ref, fam=(), m=(), h=(), g=(), p=(), alt=1.0, crop=None, t=None, olha=None, **fig):
    d = dict(tipo='figura', arq='figuras/' + arq + '.png', ref=ref, fam=list(fam), m=list(m), h=list(h), g=list(g), p=list(p), alt=alt, crop=crop, fig=fig or None,
             olha=olha)
    if t:
        d['t'] = t
    ITENS.append(d)


# --- Callot, Les Gueux (1622): mendigos, peregrinos, gente da estrada
for i, ref in enumerate(['met:418990', 'met:418940', 'met:418950', 'met:419012', 'met:418949', 'met:418974', 'met:419015',
                         'met:418709', 'met:418771', 'met:418938', 'met:418943', 'met:418994']):
    if i in (1, 2, 5, 6, 11):
        continue  # resto de moldura ou de chão solto no recorte; a 1 traz rosário com cruz
    F('callot_gueux_%02d' % i, ref, fam=['campones', 'morto'] if 2 <= i <= 7 else ['campones'], g=['*|m|*|*', 'mendigo|m|*|*', 'refugiado|m|*|*', 'doente|m|*|*', 'vazio|m|*|*'])
# --- Jacques de Gheyn II, Wapenhandelinghe (1607): soldados
for i, ref in enumerate(['met:433029', 'met:432838', 'met:433030', 'met:433037', 'met:397374', 'met:433031', 'met:433028', 'met:397372']):
    F('gheyn_soldado_%d' % i, ref, fam=['soldado'], crop=(0.0, 0.0, 1.0, 0.935), g=['guarda|m|*|*', 'desertor|m|*|*', 'mercenario|m|*|*', 'coletor|m|*|*', 'vigia_fogo|m|*|*', 'pedageiro|m|*|*'],
      h=['guerreiro|m|*'] if i < 4 else ['patrulheiro|m|*'] if i == 5 else [])
# --- Beham e outros: lansquenetes
# --- Hollar, trajes de mulheres (anos 1640): gente comum e nobres
for i, ref in enumerate(['met:842140', 'met:361506', 'met:361505', 'met:361502']):
    F('hollar_mulher_%d' % i, ref, g=['*|f|*|*', 'comerciante|f|*|*' if i == 1 else 'taverneiro|f|*|*'],
      h=['*|f|*'] if i in (0, 2, 3) else [], crop=(0.0, 0.14, 1.0, 0.845) if i in (2, 3) else (0.0, 0.11, 1.0, 0.86))
# --- encapuzados, peregrinos, caçador, cavaleiro, sacerdotes
F('peregrino_vermelho', 'met:337918', fam=['cultista', 'espectro', 'vampiro'], g=['peregrino|m|*|*', 'sacerdote|m|*|*'], h=['clerigo|m|*'])
F('carrasco_polonia', 'met:725487', fam=['soldado'], g=['carrasco|m|*|*'], h=['barbaro|m|*'], crop=(0.08, 0.04, 0.92, 0.9))
F('cacador_cao', 'met:927056', fam=['bandido'], g=['cacador|m|*|*', 'guia|m|*|*'], h=['patrulheiro|m|*'])
# --- homem selvagem: bárbaros e gigantes
F('selvagens_par_homem', 'met:669277', fam=['gigante'], h=['barbaro|m|*', 'druida|m|*'], crop=(0.0, 0.0, 0.5, 1.0))
# --- dragões
F('dragao_ornamento', 'met:812244', fam=['dragao'], alt=2.3)
# --- fotos do Met (objeto sobre fundo de estúdio): recorte pelo fundo liso, tons de osso
F('armadura_met_1', 'met:35937', fam=['constructo'], h=['paladino|m|*', 'paladino|f|*'], m=['srd_armadura_animada', 'srd_guardiao_escudo', 's_calcedon'], alt=1.05, foto=True, cor=True)
F('armadura_met_3', 'met:23093', fam=['constructo'], m=['sentinela_vidro', 'srd_golem_carne'], alt=1.1, foto=True, cor=True)
F('espada_met', 'met:23367', fam=['constructo'], m=['srd_espada_voadora'], alt=0.9, foto=True, cor=True, liso_max=2.6)
F('mumia_met', 'met:561774', fam=['mumia'], m=['mumia', 'n_rei_sal'], alt=1.0, foto=True, cor=True)
F('caixao_dourado_met', 'met:544704', fam=['mumia'], m=['srd_senhor_mumias'], alt=1.2, foto=True, cor=True)
F('sapo_met', 'met:59816', fam=['serpente'], m=['srd_sapo_gigante'], alt=0.7, foto=True, cor=True)
# --- Victor Hugo, manchas de nanquim (c. 1850-1875): gosmas e coisas sem forma
HUGO = 'c:File:Tache dentelle, 2012.3.1.jpg'
F('hugo_mancha_a', HUGO, fam=['gosma', 'elemental', 'aberracao'], m=['srd_gosma_cinzenta', 'srd_lodo_negro', 'srd_geleia_ocre', 'srd_cubo_gelatinoso'], alt=0.9, crop=(0.05, 0.05, 0.7, 0.95), manter=1)
# (sem santos: símbolo cristão só no epílogo)
F('joana_desenho', 'met:362128', fam=['espectro'], m=['ilvane'], g=['sacerdote|f|*|*', 'peregrino|f|*|*', 'eremita|f|*|*', 'grupo:rel|f'], h=['clerigo|f|*', 'monge|f|*'], crop=(0.4, 0.12, 0.85, 0.92))
F('arvore_sanguinea', 'met:386334', fam=['arvore'], m=['arvore_desperta', 'guardiao_seiva', 'srd_arvore_ancia', 'a_tecelao'], alt=1.9, papel='local')
# --- feras (Ridinger e outros, gravuras de animais isolados)
F('lobo_ridinger_1', 'met:377372', fam=['lobo', 'fera'], m=['lobo', 'lobo_atroz'], alt=0.8, crop=(0.0, 0.17, 1.0, 0.95))
F('lobo_ridinger_2', 'met:377287', fam=['lobo', 'fera'], m=['lobo_inverno', 'srd_cao_morte'], alt=0.85, crop=(0.0, 0.15, 0.95, 0.95))
F('rato_desenho', 'met:338623', fam=['rato'], m=['rato_peste', 'srd_rato_gigante'], alt=0.45)
F('aranha_desenho', 'met:385468', fam=['inseto'], m=['aranha_gigante'], alt=0.8, papel='local')
F('ave_rapina', 'met:750817', fam=['ave'], m=['srd_abutre_gigante', 's_contador'], alt=0.9, crop=(0.05, 0.05, 0.95, 0.86))
F('javali_ridinger', 'met:377028', fam=['fera'], alt=0.9, crop=(0.0, 0.13, 1.0, 0.97), limite_kb=128)
F('veado', 'met:361540', fam=['fera'], alt=1.1)
F('centauro', 'met:415532', fam=['monstro'], alt=1.4)
# --- demônios e monstros de tratados antigos (Collin de Plancy, Aldrovandi, Topsell)
F('buer_demonio', 'c:File:Ill dict infernal p0139-123 buer.jpg', fam=['demonio'], m=['srd_dretch', 'srd_glabrezu'], alt=1.0, crop=(0.0, 0.0, 1.0, 0.93))
F('caim_ave', 'c:File:Caim in bird form (large, sepia).jpg', fam=['ave', 'demonio'], m=['srd_vrock', 'harpia'], alt=1.1)
F('dragao_alado', 'c:File:WingedDragon-bw.png', fam=['dragao'], m=['srd_serpe', 'srd_dragao_verde_jovem', 'srd_dragao_negro_jovem'], alt=2.2)
F('satiro_aldrovandi', 'c:File:Satyri-altera.png', fam=['demonio', 'homem_fera'], m=['srd_diabo_barbado', 'srd_homem_javali'], alt=1.0)
# --- esqueletos e a Morte (anatomia e escultura; nada de calavera cômica)
F('cheselden_esqueleto', 'c:File:Cheselden t33.jpg', fam=['esqueleto', 'morto'], m=['srd_esqueleto_minotauro'], crop=(0.15, 0.09, 0.8, 0.97))
F('esqueleto_desenho', 'met:384400', fam=['esqueleto', 'morto'], m=['inquieto', 'zumbi_peste'], crop=(0.6, 0.15, 0.92, 0.97))
F('morte_cavaleiro_bronze', 'met:193613', m=['asp_inverno', 'l_naufragio_rei_rei'], alt=1.7, foto=True, cor=True, limiar_foto=45, liso_max=5, tira_fundo=26)
# --- em cor: escultura pintada ou vidrada, fotografada no Met (recorte pelo fundo de estúdio, cores do original)
F('tang_guerreiro', 'met:42382', fam=['soldado'], alt=1.05, foto=True, cor=True, olha='f')
F('tang_guardiao_alado', 'met:49197', fam=['demonio', 'monstro'], alt=1.2, foto=True, cor=True, olha='f')
F('tang_guardiao_espinhos', 'met:51990', fam=['monstro', 'demonio'], alt=1.1, foto=True, cor=True, olha='f')
F('tang_guardiao_leao', 'met:44797', fam=['monstro', 'fera'], m=['srd_manticora', 'srd_quimera'], alt=1.1, foto=True, cor=True, olha='d')
F('tang_dama', 'met:48732', g=['comerciante|f|*|*', '*|f|adulto|jade', '*|f|jovem|jade'], alt=1.0, foto=True, cor=True, olha='f')
F('tang_oficial', 'met:62845', fam=['nobre', 'mago'], g=['comerciante|m|*|*', '*|m|adulto|jade'], alt=1.0, foto=True, cor=True, olha='f')
# --- em cor: figuras do presépio napolitano (séc. XVIII, terracota e tecido) e os enlutados de alabastro (séc. XV), Met
F('presepio_velha', 'met:675962', fam=['campones', 'bruxa', 'cultista'], g=['*|f|velho|*', 'benzedeira|f|*|*', 'viuva|f|*|*', 'mendigo|f|*|*'], h=['*|f|*'],
  alt=0.95, foto=True, cor=True, limiar_foto=45, liso_max=5, olha='f')
F('presepio_mulher', 'met:675963', g=['*|f|adulto|*', '*|f|jovem|*', 'taverneiro|f|*|*', 'lavrador|f|*|*'], alt=1.0, foto=True, cor=True,
  limiar_foto=45, liso_max=5, olha='d')
F('presepio_colete', 'met:675967', fam=['campones'], g=['*|m|*|*', 'lavrador|m|*|*', 'moleiro|m|*|*'], alt=1.0, foto=True, cor=True,
  limiar_foto=45, liso_max=5, olha='f')
F('presepio_velho_pele', 'met:675969', fam=['campones'], g=['*|m|velho|*', 'mendigo|m|*|*', 'coveiro|m|*|*'], alt=0.95, foto=True, cor=True,
  limiar_foto=45, liso_max=5, olha='f')
F('presepio_chapeu', 'met:675970', fam=['campones', 'bandido'], g=['cacador|m|*|*', 'carroceiro|m|*|*', 'guia|m|*|*'], alt=1.0, foto=True, cor=True,
  limiar_foto=45, liso_max=5, olha='f')
F('presepio_tunica', 'met:675971', fam=['cultista'], g=['peregrino|m|*|*', 'eremita|m|*|*'], alt=1.0, foto=True, cor=True,
  limiar_foto=45, liso_max=5, olha='f')
F('presepio_amarelo', 'met:675973', fam=['campones'], g=['*|m|adulto|*', 'artesao|m|*|*', 'ferreiro|m|*|*'], alt=1.0, foto=True, cor=True,
  limiar_foto=45, liso_max=5, olha='f')
F('presepio_casaco', 'met:676444', fam=['bandido'], g=['contrabandista|m|*|*', 'salteador|m|*|*', 'comerciante|m|*|*'], alt=1.0, foto=True, cor=True,
  limiar_foto=45, liso_max=5, olha='f')
F('enlutado_capuz', 'met:464366', fam=['cultista', 'espectro'], g=['grupo:rel|m', 'eremita|m|*|*'], h=['monge|m|*'], alt=1.0, foto=True, cor=True, limiar_foto=45, liso_max=5, olha='f')
F('enlutado_chorando', 'met:468637', fam=['espectro', 'bruxa'], g=['viuva|f|*|*', 'benzedeira|f|*|*'], alt=1.0, foto=True, cor=True, limiar_foto=45, liso_max=5, olha='f')
F('enlutado_livro', 'met:464369', fam=['cultista', 'espectro', 'mago'], g=['sacerdote|m|*|*', 'copista|m|*|*'], h=['clerigo|m|*'], alt=1.0, foto=True, cor=True, limiar_foto=45, liso_max=5, olha='f')
# --- em cor: Christoph Weiditz, Trachtenbuch (c. 1530-40), aquarela sobre papel
F('weiditz_nobre_capa', 'c:File:Weiditz Trachtenbuch 090.jpg', fam=['nobre'], g=['comerciante|m|*|*'], crop=(0.08, 0.15, 0.8, 0.97), cor=True, limiar=0.45, olha='e')
F('weiditz_encapuzado', 'c:File:Weiditz Trachtenbuch 026-027.jpg', fam=['cultista', 'espectro', 'mago'], g=['eremita|m|*|*', 'peregrino|m|*|*', 'sacerdote|m|*|*'], h=['monge|m|*', 'mago|m|*'], crop=(0.03, 0.15, 0.43, 0.97), cor=True, limiar=0.45, olha='e')
F('weiditz_alabardeiro', 'c:File:Weiditz Trachtenbuch 031-032.jpg', fam=['soldado', 'nobre'], g=['guarda|m|*|*', 'mercenario|m|*|*'], h=['guerreiro|m|*'],
  crop=(0.0, 0.08, 0.47, 0.97), cor=True, limiar=0.45, olha='e')
F('weiditz_tunica', 'c:File:Weiditz Trachtenbuch 143-144.jpg', fam=['nobre', 'cultista', 'mago'], h=['mago|m|*', 'feiticeiro|m|*'], g=['copista|m|*|*', 'sacerdote|m|*|*'],
  crop=(0.55, 0.1, 0.95, 0.97), foto=True, cor=True, olha='e')
F('weiditz_espadachim', 'c:File:Weiditz Trachtenbuch 051-052.jpg', fam=['bandido', 'soldado'], g=['salteador|m|*|*', 'desertor|m|*|*'], h=['ladino|m|*'],
  crop=(0.02, 0.12, 0.42, 0.97), foto=True, cor=True, olha='e')
F('weiditz_pelica', 'c:File:Weiditz Trachtenbuch 085-086.jpg', fam=['nobre'], g=['comerciante|m|*|*'], crop=(0.55, 0.15, 0.95, 0.97), foto=True, cor=True, olha='e')
F('vitoria_alada', 'met:12019', fam=['celestial'], m=['ser_roda'], alt=1.5, foto=True, cor=True, olha='e',
  t='Vitória (Augustus Saint-Gaudens)')
# --- Salvator Rosa, Figurine (c. 1656-57): soldados e salteadores; Rembrandt: mendigos
F('rosa_soldado', 'met:397923', fam=['bandido', 'soldado'], g=['mercenario|m|*|*', 'desertor|m|*|*', 'salteador|m|*|*'], h=['guerreiro|m|*'])
F('rosa_apontando', 'met:397928', fam=['bandido'], m=['capitao_bandido'], g=['salteador|m|*|*', 'contrabandista|m|*|*'], h=['ladino|m|*'])
F('rembrandt_mendigo', 'met:359507', fam=['campones', 'morto'], g=['mendigo|m|*|*', 'vazio|m|*|*', 'doente|m|*|*'])
# --- acervo CC0/PD separado pelo agente auxiliar (assets/acervo_cc0/)
F('vesalius_esqueleto', 'arq:assets/acervo_cc0/vesalius_esqueleto_na_pa_1543.jpg', fam=['esqueleto', 'morto'], m=['esqueleto', 'sepulcral', 'carnical'], alt=1.0, crop=(0.0, 0.06, 1.0, 1.0))
F('mosquito_hooke', 'arq:assets/acervo_cc0/hooke_mosquito_micrographia.jpg', fam=['inseto'], m=['srd_estirge'], alt=0.45)
F('besouro_holsteyn', 'arq:assets/acervo_cc0/holsteyn_besouro_azul.jpg', fam=['inseto'], m=['escaravelho'], alt=0.5, cor=True)
F('cavalo_stubbs', 'arq:assets/acervo_cc0/stubbs_anatomia_do_cavalo.jpg', m=['srd_esqueleto_cavalo'], alt=1.6,
  t='A Anatomia do Cavalo (prancha)')
F('escorpiao_urania', 'arq:assets/acervo_cc0/hall_espelho_de_urania_escorpiao.jpg', fam=['inseto'], m=['srd_ankheg', 'srd_escorpiao_gigante'], alt=0.9, cor=True,
  t='O Espelho de Urânia: Escorpião')

# ------------------------------------------------------------------ famílias
# tipo de BEST -> família de reserva
TIPO = {
    'morto-vivo': 'morto', 'humanoide': 'soldado', 'fera': 'fera', 'monstruosidade': 'monstro', 'planta': 'arvore',
    'constructo': 'constructo', 'elemental': 'elemental', 'gigante': 'gigante', 'corruptor': 'demonio', 'dragao': 'dragao',
    'aberracao': 'aberracao', 'gosma': 'gosma', 'fada': 'bruxa', 'aspecto': 'morto', 'imperador': 'nobre', 'celestial': 'celestial',
}

# família sem figura própria -> família de reserva (antes da do tipo)
RESERVA = {
    'afogado': 'morto', 'chamas': 'elemental', 'vampiro': 'nobre', 'homem_fera': 'demonio', 'marujo': 'campones',
    'bruxa': 'cultista', 'demonio': 'monstro', 'urso': 'fera', 'nobre': 'soldado', 'celestial': 'cultista', 'aberracao': 'gosma', 'serpente': 'dragao', 'marinho': 'monstro', 'mumia': 'morto',
}

# palavra no id ou no nome -> família (a primeira que casar vence)
REGRAS = [
    (r'esqueleto|ossos', 'esqueleto'), (r'mumia|múmia|sal\b|rei_sal|estatua_sal', 'mumia'),
    (r'afogad|naufragio|baia_tripulante|rosto|guardado|recife', 'afogado'),
    (r'chamas|brasa|cinza|queimad|calcedon|sopro', 'chamas'),
    (r'sombra|espectro|aparicao|fantasma|fogo_fatuo|livido|mudo_morto|pastor_nevoa', 'espectro'),
    (r'vampir', 'vampiro'),
    (r'dragao|serpe|hidra|wyrm', 'dragao'), (r'serafim|^ser_', 'celestial'),
    (r'lobisomem|homem_rato|homem_javali|gnoll|homem_lagarto', 'homem_fera'),
    (r'lobo|mastim|cao|hiena|sabujo', 'lobo'), (r'urso', 'urso'), (r'aranha|escorpiao|ankheg|escaravelho|insetos|larva', 'inseto'),
    (r'rato', 'rato'), (r'corvo|abutre|estirge|morcego|harpia|vrock|contador', 'ave'),
    (r'serpente|crocodilo|basilisco|sapo', 'serpente'), (r'tubarao|merrow|sahuagin|chuul|aboleth|bruxa_mar', 'marinho'),
    (r'mamute|quimera|manticora|gorgona|minotauro|lamia|medusa|remorhaz|mimico|cubo|urso_coruja', 'monstro'),
    (r'arvore|driade|seiva|enforcada|fungo|monte_rastejante|tecelao', 'arvore'),
    (r'gosma|geleia|lodo', 'gosma'), (r'elemental|mefite|salamandra|aldra', 'elemental'),
    (r'ogro|troll|ettin|gigante|oni|comedor_cal', 'gigante'),
    (r'diabo|dretch|glabrezu|cao_infernal|bruxa_noite|demon', 'demonio'), (r'bruxa', 'bruxa'),
    (r'gargula|armadura|golem|guardiao_escudo|espada_voadora|sentinela|reflexo|vigia_estante', 'constructo'),
    (r'cultista|sineiro|beato|acolito|sacerdote|mudo|martir|corvin', 'cultista'),
    (r'mago|arquimago|iskar', 'mago'),
    (r'bandido|salteador|capanga|bruto|assassino|espiao|desertor|cacador|catador|batedor|acougueiro', 'bandido'),
    (r'nobre|barao|imp_|intendente|severo|morwenna|rei_rei', 'nobre'),
    (r'pescador|mergulhador|marujo|vigia_coral|cais_coral|carcereiro|coletor_mares', 'marujo'),
    (r'aldeao|cavador|mineiro|raspador|enfermeiro|sangrador|capataz|meirinho|wil|hask|varo|zaida', 'campones'),
    (r'juramentado|recruta|sargento|guarda|cavaleiro|gladiador|furioso|coletor|cordao|soldado|vigia|inquisidor|teodric|pelotao|alferes|mara', 'soldado'),
    (r'inquieto|zumbi|peste|carnical|cansado|afilhado|conviva|delator|membros|degredado|comensal|espantalho|mestre_inquieto|asp_', 'morto'),
]


def familia(k, n, tipo):
    t = (k + ' ' + (n or '')).lower()
    for rx, fam in REGRAS:
        if re.search(rx, t):
            return fam
    return TIPO.get(tipo)


# alturas por id (1 = humano), quando a da figura da família não serve
ALTURA = {
    'rato_peste': 0.45, 'srd_rato_gigante': 0.5, 'srd_enxame_morcegos': 0.6, 'srd_estirge': 0.4, 's_corvos': 0.6, 'n_corvos': 0.6,
    'srd_enxame_insetos': 0.5, 'escaravelho': 0.5, 'srd_sapo_gigante': 0.7, 'lobo': 0.75, 'srd_mastim': 0.7, 'lobo_atroz': 0.95,
    'lobo_inverno': 1.0, 'srd_hiena_gigante': 0.9, 'urso_pardo': 1.3, 'srd_urso_branco': 1.4, 'srd_crocodilo': 0.7,
    'srd_mamute': 2.2, 'troll': 1.8, 'ogro': 1.6, 'srd_ettin': 2.0, 'srd_gigante_colina': 2.2, 'srd_gigante_pedra': 2.3,
    'srd_gigante_gelo': 2.4, 'srd_gigante_fogo': 2.4, 'srd_oni': 1.9, 'srd_hidra': 2.2, 'srd_aboleth': 1.8,
    'srd_dragao_branco_jovem': 2.2, 'srd_dragao_negro_jovem': 2.2, 'srd_dragao_verde_jovem': 2.3, 'srd_dragao_azul_jovem': 2.4,
    'srd_dragao_vermelho_jovem': 2.5, 'srd_serpe': 2.1, 'serafim': 2.6, 'ser_canta': 1.6, 'ser_ve': 1.6, 'ser_devora': 1.6,
    'ser_roda': 1.5, 's_velho_recife': 2.4, 's_contador': 1.1, 'srd_espada_voadora': 0.6, 'srd_fungo_violeta': 0.6,
    'srd_cubo_gelatinoso': 1.2, 'srd_gosma_cinzenta': 0.5, 'srd_geleia_ocre': 0.6, 'srd_lodo_negro': 0.7, 'brasa_viva': 0.6,
    'srd_mefite_gelo': 0.6, 'srd_mefite_magma': 0.6, 'srd_dretch': 0.7, 'srd_serpente_venenosa': 0.6, 'aranha_gigante': 0.8,
    'srd_escorpiao_gigante': 1.0, 'srd_arvore_ancia': 2.3, 'arvore_desperta': 1.8, 'srd_monte_rastejante': 1.3,
    'srd_golem_carne': 1.5, 'srd_guardiao_escudo': 1.6, 'gargula': 1.0, 'srd_remorhaz': 2.0, 'srd_quimera': 1.6,
    'srd_manticora': 1.5, 'srd_tubarao_cacador': 1.2, 'n_pelotao': 1.8, 'n_comensal': 1.7, 's_comedor_cal': 1.7,
}

# figura própria escolhida a dedo para chefes e monstros de nome marcado (gênero e papel do personagem)
PROPRIA = {
    'imp_veu': 'hollar_mulher_2', 'i_morwenna_sem_adaga': 'hollar_mulher_2', 'imp_memoria': 'caixao_dourado_met', 'imp_vida': 'tang_dama',
    'imp_ferro': 'armadura_met_1', 'asp_velhice': 'presepio_velha', 'asp_peste': 'enlutado_chorando', 'asp_mare': 'hollar_mulher_3',
    'asp_guerra': 'tang_guerreiro', 'asp_esquecimento': 'weiditz_encapuzado', 'asp_cinza': 'tang_guardiao_alado', 'asp_fome': 'tang_guardiao_leao',
    'asp_traicao': 'presepio_casaco', 'n_zaida': 'presepio_mulher', 'n_varo': 'presepio_colete', 'n_hask': 'presepio_chapeu', 'n_wil': 'presepio_amarelo',
    'n_iskar': 'enlutado_livro', 'n_comensal': 'tang_guardiao_espinhos', 'p_barao': 'weiditz_pelica', 'p_severo': 'tang_oficial',
    'corvin_inimigo': 'weiditz_tunica', 'teodric_inimigo': 'carrasco_polonia', 'h_teodric_prologo': 'weiditz_alabardeiro',
    'capitao_bandido': 'weiditz_espadachim', 'ser_martir': 'enlutado_capuz', 'srd_mamute': 'javali_ridinger', 'mara': 'hollar_mulher_0',
    's_velho_recife': 'selvagens_par_homem', 's_espantalho': 'callot_gueux_09',
    'srd_bruxa_noite': 'presepio_velha', 'srd_bruxa_verde': 'presepio_velha', 'srd_bruxa_mar': 'weiditz_nobre_capa',
}
for _it in ITENS:
    _nome = _it['arq'][len('figuras/'):-len('.png')]
    _it['m'] = list(_it['m']) + [k for k, v in PROPRIA.items() if v == _nome and k not in _it['m']]

# para onde cada figura olha na obra ('e' esquerda, 'd' direita, 'f' de frente), conferido na folha de revisão
OLHA = {
    'aranha_desenho': 'f', 'armadura_met_1': 'f', 'armadura_met_3': 'f', 'arvore_sanguinea': 'f', 'ave_rapina': 'f',
    'besouro_holsteyn': 'f', 'buer_demonio': 'f', 'cacador_cao': 'd', 'caim_ave': 'd', 'caixao_dourado_met': 'f',
    'callot_gueux_00': 'd', 'callot_gueux_01': 'f', 'callot_gueux_03': 'd', 'callot_gueux_04': 'd', 'callot_gueux_07': 'f',
    'callot_gueux_08': 'e', 'callot_gueux_09': 'f', 'callot_gueux_10': 'd', 'callot_gueux_velha': 'e', 'carrasco_polonia': 'f',
    'cavalo_stubbs': 'd', 'centauro': 'e', 'cheselden_esqueleto': 'f', 'dragao_alado': 'd', 'dragao_ornamento': 'd',
    'escorpiao_met': 'f', 'escorpiao_urania': 'f', 'espada_met': 'f', 'esqueleto_desenho': 'd',
    'gheyn_soldado_0': 'd', 'gheyn_soldado_1': 'd', 'gheyn_soldado_2': 'f', 'gheyn_soldado_3': 'd', 'gheyn_soldado_4': 'e',
    'gheyn_soldado_5': 'e', 'gheyn_soldado_6': 'd', 'gheyn_soldado_7': 'e',
    'hollar_mulher_0': 'f', 'hollar_mulher_1': 'f', 'hollar_mulher_2': 'f', 'hollar_mulher_3': 'f', 'hugo_mancha_a': 'f',
    'javali_ridinger': 'd', 'joana_desenho': 'd', 'lobo_ridinger_1': 'e', 'lobo_ridinger_2': 'd', 'morte_cavaleiro_bronze': 'e',
    'mosquito_hooke': 'f', 'mumia_met': 'f', 'peregrino_vermelho': 'd', 'rato_desenho': 'd', 'rembrandt_mendigo': 'd',
    'rosa_apontando': 'e', 'rosa_soldado': 'e', 'sapo_met': 'd', 'satiro_aldrovandi': 'd', 'schongauer_arcanjo': 'e',
    'schongauer_bispo': 'f', 'schongauer_diacono': 'f', 'schongauer_eremita': 'f', 'schongauer_martir': 'f',
    'selvagens_par_homem': 'f', 'veado': 'e', 'vesalius_esqueleto': 'f',
}
for _it in ITENS:
    _n = _it['arq'][len('figuras/'):-len('.png')]
    if not _it.get('olha'):
        _it['olha'] = OLHA.get(_n)
