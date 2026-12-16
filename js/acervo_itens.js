/* Crônicas de Vaelmor — imagens dos itens (objetos reais de museu, domínio público e CC0).
   Gerado por tools/itens/montar.py a partir de tools/itens/escolhas.py; não editar à mão.
   Imagens em assets/itens/<id>.jpg (cartão 720×720: o objeto sobre fundo escuro com vinheta, cor real);
   créditos completos em docs/CREDITOS_ITENS.md.

     ITENS_IMG.de(id)         -> { src, credito, fonte, licenca, de?, enviada? } | null   (de: parente que emprestou a imagem)
     ITENS_IMG.html(id, tam)  -> '<img class="item-img item-img-<tam>" ...>' | ''   (tam: 'p' 44 px, 'm' 120 px, 'g' ficha)
     ITENS_IMG.registrar(id, { src, credito, fonte?, licenca? }) -> true | false   (outro módulo registra em tempo de execução)
   Ordem: SRD.itens[id].img (dataURL enviada pelo jogador para o item que forjou; crédito "imagem enviada por <autor>"),
   a registrada, a do acervo abaixo. Item novo do conteúdo, sem nenhuma delas, herda em tempo de execução a de um
   parente (a base, a mesma família de nome, o mesmo tipo) até ganhar uma escolha em tools/itens/escolhas.py. */
'use strict';

const ACERVO_ITENS = {
  a_anel_selo: {"src": "assets/itens/a_anel_selo.jpg", "credito": "Signet Ring (Ball, Black & Co., 1864) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/16801", "licenca": "CC0 (Met Open Access)"},
  a_carta_vidreiros: {"src": "assets/itens/a_carta_vidreiros.jpg", "credito": "Glass plaque with foliage (Roman, 1st century CE) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/249604", "licenca": "CC0 (Met Open Access)"},
  a_escudo_vidro: {"src": "assets/itens/a_escudo_vidro.jpg", "credito": "Shield (Italian, ca. 1585–90) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/27237", "licenca": "CC0 (Met Open Access)"},
  a_espada_fila: {"src": "assets/itens/a_espada_fila.jpg", "credito": "Sword (Western European, possibly 12th–early 13th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/25601", "licenca": "CC0 (Met Open Access)"},
  a_fuso: {"src": "assets/itens/a_fuso.jpg", "credito": "Spindle (Nasca, 2nd–7th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/315778", "licenca": "CC0 (Met Open Access)"},
  a_lenco_cinza: {"src": "assets/itens/a_lenco_cinza.jpg", "credito": "Handkerchief (American, ca. 1760) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/121843", "licenca": "CC0 (Met Open Access)"},
  a_luvas_renda: {"src": "assets/itens/a_luvas_renda.jpg", "credito": "Gloves (probably American, last quarter 19th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/102557", "licenca": "CC0 (Met Open Access)"},
  adaga: {"src": "assets/itens/adaga.jpg", "credito": "Dagger (British, 1380–1400) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/32786", "licenca": "CC0 (Met Open Access)"},
  adaga_corte: {"src": "assets/itens/adaga_corte.jpg", "credito": "Eared Dagger (Iranian, Lorestan, ca. 1100 BCE) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/27623", "licenca": "CC0 (Met Open Access)"},
  agua_benta: {"src": "assets/itens/agua_benta.jpg", "credito": "Flask (Kuttrolf) (Germany, 1400s) · Cleveland Museum of Art, CC0", "fonte": "https://clevelandart.org/art/1991.12", "licenca": "CC0 (Cleveland Museum of Art Open Access)"},
  alabarda: {"src": "assets/itens/alabarda.jpg", "credito": "Halberd (German, 16th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/25625", "licenca": "CC0 (Met Open Access)"},
  amuleto_ecos: {"src": "assets/itens/amuleto_ecos.jpg", "credito": "Pendant (19th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/192905", "licenca": "CC0 (Met Open Access)"},
  anel_protecao: {"src": "assets/itens/anel_protecao.jpg", "credito": "Signet ring (ca. 1347–1330 BCE) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/549201", "licenca": "CC0 (Met Open Access)"},
  antidoto: {"src": "assets/itens/antidoto.jpg", "credito": "Bottle (American, 1815–45) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/1099", "licenca": "CC0 (Met Open Access)"},
  arco_curto: {"src": "assets/itens/arco_curto.jpg", "credito": "Composite Bow with Forty Arrows (Turkish, A.H. 1132/ 1719–20 CE) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/32139", "licenca": "CC0 (Met Open Access)"},
  arco_longo: {"src": "assets/itens/arco_longo.jpg", "credito": "Bow (Philippines, before 1922) · Cleveland Museum of Art, CC0", "fonte": "https://clevelandart.org/art/1922.32", "licenca": "CC0 (Cleveland Museum of Art Open Access)"},
  arco_seiva: {"src": "assets/itens/arco_seiva.jpg", "credito": "Bow (Italian or Indo-Persian, ca. 1500) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/25830", "licenca": "CC0 (Met Open Access)"},
  azagaia: {"src": "assets/itens/azagaia.jpg", "credito": "Javelin or Spear (Indian, 18th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/25661", "licenca": "CC0 (Met Open Access)"},
  badalo: {"src": "assets/itens/badalo.jpg", "credito": "Bell with Diamond-Shaped Insignia (China, along the southern borders, Eastern Zhou dynasty (770–256 BCE) to Han dynasty (202 BCE–220 CE), 300s–100s BCE) · Cleveland Museum of Art, CC0", "fonte": "https://clevelandart.org/art/1998.77.2", "licenca": "CC0 (Cleveland Museum of Art Open Access)"},
  besta_leve: {"src": "assets/itens/besta_leve.jpg", "credito": "Crossbow (Central European, possibly Austria, ca. 1425–75) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/23336", "licenca": "CC0 (Met Open Access)"},
  besta_mao: {"src": "assets/itens/besta_mao.jpg", "credito": "Small Crossbow (Balestrino) (Probably Italian, probably 17th or 18th century, with later modifications) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/27510", "licenca": "CC0 (Met Open Access)"},
  bordao: {"src": "assets/itens/bordao.jpg", "credito": "Walking stick (ca. 2124–1504 B.C.) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/550419", "licenca": "CC0 (Met Open Access)"},
  cajado_raizes: {"src": "assets/itens/cajado_raizes.jpg", "credito": "Wooden Staff with Birds (North or central coast (?), 11th–mid-16th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/309281", "licenca": "CC0 (Met Open Access)"},
  camisao_malha: {"src": "assets/itens/camisao_malha.jpg", "credito": "Mail Shirt (Syrian or Turkish, probably early 16th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/22415", "licenca": "CC0 (Met Open Access)"},
  cimitarra: {"src": "assets/itens/cimitarra.jpg", "credito": "Sword (Shamshir) (Persian, 19th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/30903", "licenca": "CC0 (Met Open Access)"},
  cimitarra_brasa: {"src": "assets/itens/cimitarra_brasa.jpg", "credito": "Saber (Turkish, probably Istanbul, 1522–66) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/24320", "licenca": "CC0 (Met Open Access)"},
  cinto_banquete: {"src": "assets/itens/cinto_banquete.jpg", "credito": "Buckle (German, ca. 1500) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/32855", "licenca": "CC0 (Met Open Access)"},
  cota_escamas: {"src": "assets/itens/cota_escamas.jpg", "credito": "Lamellar Armor (<i>byang bu'i khrab</i>) (Tibetan, 16th–17th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/26614", "licenca": "CC0 (Met Open Access)"},
  cota_malha: {"src": "assets/itens/cota_malha.jpg", "credito": "Shirt of Mail (German, Nuremberg, 15th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/34324", "licenca": "CC0 (Met Open Access)"},
  cota_talas: {"src": "assets/itens/cota_talas.jpg", "credito": "Shirt of Mail and Plate (Turkish, possibly Istanbul, late 15th–16th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/24193", "licenca": "CC0 (Met Open Access)"},
  couro: {"src": "assets/itens/couro.jpg", "credito": "Leather Lamellar Armor (Eastern Tibetan, probably Kham, 15th–17th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/26612", "licenca": "CC0 (Met Open Access)"},
  couro_batido: {"src": "assets/itens/couro_batido.jpg", "credito": "Brigandine Armor (Italian, ca. 1400 and later) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/23080", "licenca": "CC0 (Met Open Access)"},
  dardo: {"src": "assets/itens/dardo.jpg", "credito": "Javelin (Uchi-Ne) (Japanese, ca. 1615–1868) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/24451", "licenca": "CC0 (Met Open Access)"},
  diamante: {"src": "assets/itens/diamante.jpg", "credito": "File:Colorado Diamond Crystal, Freedom Diamond, Uncle Sam Diamond, Canary Diamond.jpg (Smithsonian Institution, 2020-03-12 13:55:40) · Wikimedia Commons, domínio público", "fonte": "https://commons.wikimedia.org/wiki/File:Colorado_Diamond_Crystal,_Freedom_Diamond,_Uncle_Sam_Diamond,_Canary_Diamond.jpg", "licenca": "PD-USGov"},
  e_concha_ouvido: {"src": "assets/itens/e_concha_ouvido.jpg", "credito": "Shell · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/244130", "licenca": "CC0 (Met Open Access)"},
  e_faca_desertor: {"src": "assets/itens/e_faca_desertor.jpg", "credito": "Dagger (French, late 15th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/32684", "licenca": "CC0 (Met Open Access)"},
  e_lente_duna: {"src": "assets/itens/e_lente_duna.jpg", "credito": "Reading glass with two lenses (loupe) (ca. 1780) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/825829", "licenca": "CC0 (Met Open Access)"},
  e_prego_bento: {"src": "assets/itens/e_prego_bento.jpg", "credito": "Nail · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/244247", "licenca": "CC0 (Met Open Access)"},
  e_unguento_cinza: {"src": "assets/itens/e_unguento_cinza.jpg", "credito": "Ointment jar (ca. 1802–1640 B.C.) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/543977", "licenca": "CC0 (Met Open Access)"},
  escudo: {"src": "assets/itens/escudo.jpg", "credito": "Buckler (British, Wrexham, Wales, ca. 1500) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/27942", "licenca": "CC0 (Met Open Access)"},
  escudo_ferro: {"src": "assets/itens/escudo_ferro.jpg", "credito": "Shield (Italian, ca. 1580) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/27250", "licenca": "CC0 (Met Open Access)"},
  espada_curta: {"src": "assets/itens/espada_curta.jpg", "credito": "Sword (Western European, 1375–1450) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/32238", "licenca": "CC0 (Met Open Access)"},
  espada_grande: {"src": "assets/itens/espada_grande.jpg", "credito": "Two-Handed Sword (British or Western European, ca. 1400–1450) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/35388", "licenca": "CC0 (Met Open Access)"},
  espada_juramento: {"src": "assets/itens/espada_juramento.jpg", "credito": "Sword (blade, possibly Italian; hilt, German, early 16th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/662445", "licenca": "CC0 (Met Open Access)"},
  espada_longa: {"src": "assets/itens/espada_longa.jpg", "credito": "Sword (German, 15th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/25628", "licenca": "CC0 (Met Open Access)"},
  espelho_bolso: {"src": "assets/itens/espelho_bolso.jpg", "credito": "Mirror (17th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/196733", "licenca": "CC0 (Met Open Access)"},
  fogo_alquimico: {"src": "assets/itens/fogo_alquimico.jpg", "credito": "Flask (Islamic, probably from Syria/Palestine, 800s–900s or later) · Cleveland Museum of Art, CC0", "fonte": "https://clevelandart.org/art/1915.552", "licenca": "CC0 (Cleveland Museum of Art Open Access)"},
  funda: {"src": "assets/itens/funda.jpg", "credito": "Sling (Inca (?), 1450–1532 CE) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/316928", "licenca": "CC0 (Met Open Access)"},
  gibao_peles: {"src": "assets/itens/gibao_peles.jpg", "credito": "Cuirass (Sudanese, dated 1744) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/27722", "licenca": "CC0 (Met Open Access)"},
  h_contas_ilvane: {"src": "assets/itens/h_contas_ilvane.jpg", "credito": "Beads (Iran, ca. 9th century BCE) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/325027", "licenca": "CC0 (Met Open Access)"},
  i_espinho_verde: {"src": "assets/itens/i_espinho_verde.jpg", "credito": "Short Sword (Duan Jian) (Eastern Central Asian, ca. 4th–1st century BCE) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/26566", "licenca": "CC0 (Met Open Access)"},
  i_martelo_lei: {"src": "assets/itens/i_martelo_lei.jpg", "credito": "Armorer's Hammer (German or French, 18th–19th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/35892", "licenca": "CC0 (Met Open Access)"},
  l_baia_diario: {"src": "assets/itens/l_baia_diario.jpg", "credito": "Bookbinding (17th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/452677", "licenca": "CC0 (Met Open Access)"},
  l_barbante_zubaida: {"src": "assets/itens/l_barbante_zubaida.jpg", "credito": "Rope (30 BCE–364 CE) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/551077", "licenca": "CC0 (Met Open Access)"},
  l_bicos_atestados: {"src": "assets/itens/l_bicos_atestados.jpg", "credito": "Certificate (Japan, early 17th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/62882", "licenca": "CC0 (Met Open Access)"},
  l_bicos_carimbo: {"src": "assets/itens/l_bicos_carimbo.jpg", "credito": "Printing Block (?) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/448512", "licenca": "CC0 (Met Open Access)"},
  l_cais_coral_breu: {"src": "assets/itens/l_cais_coral_breu.jpg", "credito": "Gourd (3rd–7th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/448337", "licenca": "CC0 (Met Open Access)"},
  l_corda_sal: {"src": "assets/itens/l_corda_sal.jpg", "credito": "Rope (ca. 1550–1300 BCE) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/554338", "licenca": "CC0 (Met Open Access)"},
  l_ilim_sar_frasco: {"src": "assets/itens/l_ilim_sar_frasco.jpg", "credito": "Glass flask (Roman, 2nd–3rd century CE) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/239633", "licenca": "CC0 (Met Open Access)"},
  l_jarro_folhavelha: {"src": "assets/itens/l_jarro_folhavelha.jpg", "credito": "Storage jar (Japan, 19th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/44572", "licenca": "CC0 (Met Open Access)"},
  l_lasca_veio: {"src": "assets/itens/l_lasca_veio.jpg", "credito": "Silver ore lump (ca. late 3rd millennium BCE) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/326066", "licenca": "CC0 (Met Open Access)"},
  l_mortalhas_copo: {"src": "assets/itens/l_mortalhas_copo.jpg", "credito": "Tea bowl (China, 13th–14th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/39564", "licenca": "CC0 (Met Open Access)"},
  l_ordem_vigilia: {"src": "assets/itens/l_ordem_vigilia.jpg", "credito": "Firman (Official Decree) With Illuminated Heading (dated 957 AH/1550 CE) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/453564", "licenca": "CC0 (Met Open Access)"},
  l_pedra_rachada: {"src": "assets/itens/l_pedra_rachada.jpg", "credito": "Pendant (Chinese, 2000–1500 BCE) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/141706", "licenca": "CC0 (Met Open Access)"},
  l_portao_selos_urna: {"src": "assets/itens/l_portao_selos_urna.jpg", "credito": "Storage jar (Sasanian, ca. 3rd–7th century CE) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/322676", "licenca": "CC0 (Met Open Access)"},
  l_pote_brasa: {"src": "assets/itens/l_pote_brasa.jpg", "credito": "Storage jar (Paracas, 3rd–2nd century BCE (?)) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/308350", "licenca": "CC0 (Met Open Access)"},
  l_pregaria_prego: {"src": "assets/itens/l_pregaria_prego.jpg", "credito": "Nail · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/244248", "licenca": "CC0 (Met Open Access)"},
  l_sangrias_livro: {"src": "assets/itens/l_sangrias_livro.jpg", "credito": "Bookbinding (14th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/447909", "licenca": "CC0 (Met Open Access)"},
  l_vila_corrente_nota: {"src": "assets/itens/l_vila_corrente_nota.jpg", "credito": "Cuneiform tablet: promissory note for silver (Achaemenid, ca. 498 BCE) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/321725", "licenca": "CC0 (Met Open Access)"},
  lanca: {"src": "assets/itens/lanca.jpg", "credito": "Spear (Western European, 15th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/26796", "licenca": "CC0 (Met Open Access)"},
  lanterna_almas: {"src": "assets/itens/lanterna_almas.jpg", "credito": "Lantern (9th–10th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/449735", "licenca": "CC0 (Met Open Access)"},
  maca: {"src": "assets/itens/maca.jpg", "credito": "Mace (Italian, ca. 1550–1600) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/29020", "licenca": "CC0 (Met Open Access)"},
  machadinha: {"src": "assets/itens/machadinha.jpg", "credito": "Saddle Axe (Iranian, ca. 1725–50) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/30897", "licenca": "CC0 (Met Open Access)"},
  machado_batalha: {"src": "assets/itens/machado_batalha.jpg", "credito": "Pollaxe (French, Burgundy, ca. 1470) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/26713", "licenca": "CC0 (Met Open Access)"},
  machado_degelo: {"src": "assets/itens/machado_degelo.jpg", "credito": "Axe (Berdiche) (Turkish, A.H. 1197/ 1782–83 CE) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/30812", "licenca": "CC0 (Met Open Access)"},
  machado_grande: {"src": "assets/itens/machado_grande.jpg", "credito": "Axe (Indian, Orissa, 18th–19th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/30803", "licenca": "CC0 (Met Open Access)"},
  mangual: {"src": "assets/itens/mangual.jpg", "credito": "Military Flail (possibly German, possibly 16th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/25072", "licenca": "CC0 (Met Open Access)"},
  manto_degelo: {"src": "assets/itens/manto_degelo.jpg", "credito": "Opera cloak (American, ca. 1880) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/84236", "licenca": "CC0 (Met Open Access)"},
  manto_elfico: {"src": "assets/itens/manto_elfico.jpg", "credito": "Cloak (American, mid-19th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/91031", "licenca": "CC0 (Met Open Access)"},
  martelo_guerra: {"src": "assets/itens/martelo_guerra.jpg", "credito": "War Hammer (French, ca. 1450) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/25073", "licenca": "CC0 (Met Open Access)"},
  mc_cera_negra: {"src": "assets/itens/mc_cera_negra.jpg", "credito": "Sealing wax case (17th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/665780", "licenca": "CC0 (Met Open Access)"},
  mc_luva_coveiro: {"src": "assets/itens/mc_luva_coveiro.jpg", "credito": "Gloves (French, 1878) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/104189", "licenca": "CC0 (Met Open Access)"},
  mc_olho_vidro: {"src": "assets/itens/mc_olho_vidro.jpg", "credito": "Eye inlay from coffin (664–525 BCE or later) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/552484", "licenca": "CC0 (Met Open Access)"},
  mc_plaquinha: {"src": "assets/itens/mc_plaquinha.jpg", "credito": "Token (9th–10th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/454682", "licenca": "CC0 (Met Open Access)"},
  mc_prumo: {"src": "assets/itens/mc_prumo.jpg", "credito": "Stone Plummet (?) (Bahia, 5th century BCE–4th century CE) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/314192", "licenca": "CC0 (Met Open Access)"},
  mc_sal_vigilia: {"src": "assets/itens/mc_sal_vigilia.jpg", "credito": "Salt Cellar (late 19th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/446097", "licenca": "CC0 (Met Open Access)"},
  mc_vela_velorio: {"src": "assets/itens/mc_vela_velorio.jpg", "credito": "Candle Holder (Joseph Lownes, 1790–1810) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/1153", "licenca": "CC0 (Met Open Access)"},
  meia_armadura: {"src": "assets/itens/meia_armadura.jpg", "credito": "Half Armor (Martin Schneider the Younger, 1610–20) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/22251", "licenca": "CC0 (Met Open Access)"},
  mr_corda_palmo: {"src": "assets/itens/mr_corda_palmo.jpg", "credito": "Rope Fragment (Coptic, 580–640) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/475030", "licenca": "CC0 (Met Open Access)"},
  mr_madeiro: {"src": "assets/itens/mr_madeiro.jpg", "credito": "Sharpened Sticks from Tutankhamun's Embalming Cache (ca. 1328–1318 BCE) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/549571", "licenca": "CC0 (Met Open Access)"},
  mr_pedra_sem_furo: {"src": "assets/itens/mr_pedra_sem_furo.jpg", "credito": "Weight (Sasanian, ca. 3rd–7th century CE) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/323194", "licenca": "CC0 (Met Open Access)"},
  mr_seiva_dez: {"src": "assets/itens/mr_seiva_dez.jpg", "credito": "Bottle (American, 1815–45) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/1100", "licenca": "CC0 (Met Open Access)"},
  n_broche_raiz: {"src": "assets/itens/n_broche_raiz.jpg", "credito": "Brooch (early 18th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/193181", "licenca": "CC0 (Met Open Access)"},
  n_calice_seiva: {"src": "assets/itens/n_calice_seiva.jpg", "credito": "Goblet (Berkemeyer) (Germany, c. 1525–50) · Cleveland Museum of Art, CC0", "fonte": "https://clevelandart.org/art/1991.16", "licenca": "CC0 (Cleveland Museum of Art Open Access)"},
  n_carta_clemencia: {"src": "assets/itens/n_carta_clemencia.jpg", "credito": "Firman of Dara Shikoh (dated 1059 AH/1649–50 CE) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/453387", "licenca": "CC0 (Met Open Access)"},
  n_carvao_aldra: {"src": "assets/itens/n_carvao_aldra.jpg", "credito": "Hand warmer (Zhang Mingqi, 17th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/827418", "licenca": "CC0 (Met Open Access)"},
  n_coroa_sal: {"src": "assets/itens/n_coroa_sal.jpg", "credito": "Diadem (E.A., ca. 1795–97) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/207827", "licenca": "CC0 (Met Open Access)"},
  n_escudo_costurado: {"src": "assets/itens/n_escudo_costurado.jpg", "credito": "Shield (Dhàl) (Indian, Balochistan (modern-day Pakistan), 19th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/31780", "licenca": "CC0 (Met Open Access)"},
  n_frasco_hesma: {"src": "assets/itens/n_frasco_hesma.jpg", "credito": "Glass flask (Roman, 2nd–3rd century CE) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/239620", "licenca": "CC0 (Met Open Access)"},
  n_frasco_nadia: {"src": "assets/itens/n_frasco_nadia.jpg", "credito": "Bottle (probably 18th–19th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/443119", "licenca": "CC0 (Met Open Access)"},
  n_frasco_yasmin: {"src": "assets/itens/n_frasco_yasmin.jpg", "credito": "Glass flask (Roman, mid-3rd–4th century CE) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/239616", "licenca": "CC0 (Met Open Access)"},
  n_frascos_polidoras: {"src": "assets/itens/n_frascos_polidoras.jpg", "credito": "Canteen with twelve bottles, six glasses and one dish (late 18th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/191710", "licenca": "CC0 (Met Open Access)"},
  n_frascos_seis: {"src": "assets/itens/n_frascos_seis.jpg", "credito": "Canteen (1750–1800) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/210892", "licenca": "CC0 (Met Open Access)"},
  n_insignia_ulric: {"src": "assets/itens/n_insignia_ulric.jpg", "credito": "Painted Gorget (Western Europe, probably British or Dutch, ca. 1625–50) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/24949", "licenca": "CC0 (Met Open Access)"},
  n_laco_florido: {"src": "assets/itens/n_laco_florido.jpg", "credito": "Wreath (Greek) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/249216", "licenca": "CC0 (Met Open Access)"},
  n_lamina_circulo: {"src": "assets/itens/n_lamina_circulo.jpg", "credito": "Sword (Italian, ca. 14th–15th century; grip, later) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/32239", "licenca": "CC0 (Met Open Access)"},
  n_lampada_leitor: {"src": "assets/itens/n_lampada_leitor.jpg", "credito": "Lamp (Syrian, 13th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/26459", "licenca": "CC0 (Met Open Access)"},
  n_luneta_vigia: {"src": "assets/itens/n_luneta_vigia.jpg", "credito": "Spyglass (James Cox (British), c. 1750–60) · Cleveland Museum of Art, CC0", "fonte": "https://clevelandart.org/art/2009.24", "licenca": "CC0 (Cleveland Museum of Art Open Access)"},
  n_manto_dados: {"src": "assets/itens/n_manto_dados.jpg", "credito": "Cloak (American, 1885–89) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/155800", "licenca": "CC0 (Met Open Access)"},
  n_martelo_turno: {"src": "assets/itens/n_martelo_turno.jpg", "credito": "War Hammer (Italian, 15th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/27066", "licenca": "CC0 (Met Open Access)"},
  n_pagina_aldra: {"src": "assets/itens/n_pagina_aldra.jpg", "credito": "Letter (Sir Edwin Henry Landseer, 1837) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/367441", "licenca": "CC0 (Met Open Access)"},
  n_passaro_tobias: {"src": "assets/itens/n_passaro_tobias.jpg", "credito": "Bird (Coptic, 4th–7th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/478468", "licenca": "CC0 (Met Open Access)"},
  p_anzol_tres: {"src": "assets/itens/p_anzol_tres.jpg", "credito": "Barbed fishhook (30 BCE–364 CE) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/558426", "licenca": "CC0 (Met Open Access)"},
  p_bastao_mestre: {"src": "assets/itens/p_bastao_mestre.jpg", "credito": "Forked Wooden Staff (Peruvian, before 16th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/309280", "licenca": "CC0 (Met Open Access)"},
  p_caco_nome: {"src": "assets/itens/p_caco_nome.jpg", "credito": "Glass bowl fragment (Greek, Syro-Palestinian, mid-2nd–early 1st century BCE) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/244777", "licenca": "CC0 (Met Open Access)"},
  p_caderno_original: {"src": "assets/itens/p_caderno_original.jpg", "credito": "Notebook with Views of the Excavations at Herculaneum and of Other Italian Cities (Jérôme Charles Bellicard, 1750–51) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/343408", "licenca": "CC0 (Met Open Access)"},
  p_confissao: {"src": "assets/itens/p_confissao.jpg", "credito": "Letter (James Oldham, December 26, 1786) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/363088", "licenca": "CC0 (Met Open Access)"},
  p_cordao_nos: {"src": "assets/itens/p_cordao_nos.jpg", "credito": "Rope (ca. 2030–1640 B.C.) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/572195", "licenca": "CC0 (Met Open Access)"},
  p_cordao_vivo: {"src": "assets/itens/p_cordao_vivo.jpg", "credito": "Rope (ca. 2030–1640 B.C.) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/585315", "licenca": "CC0 (Met Open Access)"},
  p_folha_rubra: {"src": "assets/itens/p_folha_rubra.jpg", "credito": "Dish with Maple Leaves in Waves (Japan, Edo period (1615–1868), late 1600s–early 1700s) · Cleveland Museum of Art, CC0", "fonte": "https://clevelandart.org/art/2017.62", "licenca": "CC0 (Cleveland Museum of Art Open Access)"},
  p_frasco_coleta: {"src": "assets/itens/p_frasco_coleta.jpg", "credito": "Glass flask (Roman, 3rd–4th century CE) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/239615", "licenca": "CC0 (Met Open Access)"},
  p_frasco_manha: {"src": "assets/itens/p_frasco_manha.jpg", "credito": "Glass flask (Roman, 2nd–3rd century CE) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/239609", "licenca": "CC0 (Met Open Access)"},
  p_lembranca_mestre: {"src": "assets/itens/p_lembranca_mestre.jpg", "credito": "Bottle (probably 18th–19th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/443122", "licenca": "CC0 (Met Open Access)"},
  perola_lira: {"src": "assets/itens/perola_lira.jpg", "credito": "Rock Crystal Amuletic Sphere Pendant (Hunnic or Frankish, 4th–5th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/466360", "licenca": "CC0 (Met Open Access)"},
  placas: {"src": "assets/itens/placas.jpg", "credito": "Armor (German, possibly Brunswick, ca. 1535) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/22905", "licenca": "CC0 (Met Open Access)"},
  placas_afogadas: {"src": "assets/itens/placas_afogadas.jpg", "credito": "Armor (Hans Michel, 16th century and later) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/22263", "licenca": "CC0 (Met Open Access)"},
  pocao: {"src": "assets/itens/pocao.jpg", "credito": "Bottle (17th–18th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/443125", "licenca": "CC0 (Met Open Access)"},
  pocao_maior: {"src": "assets/itens/pocao_maior.jpg", "credito": "Flask (17th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/186380", "licenca": "CC0 (Met Open Access)"},
  pocao_superior: {"src": "assets/itens/pocao_superior.jpg", "credito": "Bottle (probably 18th–19th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/443123", "licenca": "CC0 (Met Open Access)"},
  racao: {"src": "assets/itens/racao.jpg", "credito": "Still Life with Ham (Philippe Rousseau, 1870s) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/437513", "licenca": "CC0 (Met Open Access)"},
  rapieira: {"src": "assets/itens/rapieira.jpg", "credito": "Rapier (German, ca. 1600–20) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/23042", "licenca": "CC0 (Met Open Access)"},
  rapieira_coral: {"src": "assets/itens/rapieira_coral.jpg", "credito": "Rapier (possibly Italian, ca. 1575–80) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/22367", "licenca": "CC0 (Met Open Access)"},
  s_anel_ourives: {"src": "assets/itens/s_anel_ourives.jpg", "credito": "Gimmel ring (Twin ring) (second half 16th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/206153", "licenca": "CC0 (Met Open Access)"},
  s_badalo_afogado: {"src": "assets/itens/s_badalo_afogado.jpg", "credito": "Bell (Lai Zhong) (China, Shaanxi province, Meixian, Western Zhou dynasty (c. 1046–771 BCE), c. 800–700 BCE) · Cleveland Museum of Art, CC0", "fonte": "https://clevelandart.org/art/1989.3", "licenca": "CC0 (Cleveland Museum of Art Open Access)"},
  s_chave_farol: {"src": "assets/itens/s_chave_farol.jpg", "credito": "Key (Italy, Roman, 1–100 CE) · Cleveland Museum of Art, CC0", "fonte": "https://clevelandart.org/art/1952.586", "licenca": "CC0 (Cleveland Museum of Art Open Access)"},
  s_contas_gervasio: {"src": "assets/itens/s_contas_gervasio.jpg", "credito": "Bookbinding (17th–18th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/455077", "licenca": "CC0 (Met Open Access)"},
  s_elixir_calvo: {"src": "assets/itens/s_elixir_calvo.jpg", "credito": "Glass bottle (Roman, 2nd–3rd century CE) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/239668", "licenca": "CC0 (Met Open Access)"},
  s_escudo_calcedon: {"src": "assets/itens/s_escudo_calcedon.jpg", "credito": "Shield (Indian, 18th–19th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/26813", "licenca": "CC0 (Met Open Access)"},
  s_livro_bras: {"src": "assets/itens/s_livro_bras.jpg", "credito": "Account Book Ledger (John Carlin, 1835–56) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/20365", "licenca": "CC0 (Met Open Access)"},
  s_livro_nomes: {"src": "assets/itens/s_livro_nomes.jpg", "credito": "Bookbinding (13th–14th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/447938", "licenca": "CC0 (Met Open Access)"},
  s_notas_orsino: {"src": "assets/itens/s_notas_orsino.jpg", "credito": "Interior Decorator’s Account Book of Hours Spent (Jules-Edmond-Charles Lachaise, 1846) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/432618", "licenca": "CC0 (Met Open Access)"},
  s_perola_velho: {"src": "assets/itens/s_perola_velho.jpg", "credito": "Shell (Sasanian or Islamic, ca. 6th–8th century CE) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/322951", "licenca": "CC0 (Met Open Access)"},
  s_seixo_preto: {"src": "assets/itens/s_seixo_preto.jpg", "credito": "Weight (?) (3rd–1st millennium BCE) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/321520", "licenca": "CC0 (Met Open Access)"},
  s_uniformes: {"src": "assets/itens/s_uniformes.jpg", "credito": "Coat (European, ca. 1820) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/103921", "licenca": "CC0 (Met Open Access)"},
  ser_pena: {"src": "assets/itens/ser_pena.jpg", "credito": "Peacock feather brooch (last quarter 19th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/719116", "licenca": "CC0 (Met Open Access)"},
  ser_piche: {"src": "assets/itens/ser_piche.jpg", "credito": "Sphere (Mexican, before 16th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/317639", "licenca": "CC0 (Met Open Access)"},
  tridente: {"src": "assets/itens/tridente.jpg", "credito": "Military Fork (French, ca. 1560) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/25903", "licenca": "CC0 (Met Open Access)"},
  tridente_mares: {"src": "assets/itens/tridente_mares.jpg", "credito": "Trident Head (Korean, 16th–19th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/30701", "licenca": "CC0 (Met Open Access)"}
};

/* ---------- API (vem de tools/itens/api_itens_img.js) ---------- */
const ITENS_IMG = {
  dados: ACERVO_ITENS,
  _par: {},
  /* imagens registradas em tempo de execução por outros módulos (a forja, js/acervo_materiais.js...) */
  _reg: {},
  /* só caminho de asset do jogo ou imagem embutida (data:image/...;base64); nada de javascript:, http nem svg */
  SRC_OK: /^(assets\/[A-Za-z0-9_\/.\-]+\.(jpe?g|png|webp|gif)|data:image\/(jpeg|png|webp|gif);base64,[A-Za-z0-9+\/=]+)$/i,
  /* famílias por nome, para um item novo sem imagem própria herdar a de um parente parecido */
  FAMILIAS: [
    ['frasco', /frasco|garrafa|po[cç][aã]o|elixir|ampola|seiva|tributo/i], ['livro', /livro|caderno|di[aá]rio|registro|anota/i],
    ['carta', /carta|nota |p[aá]gina|ordem|confiss|atestado|perd[aã]o|clem[eê]ncia/i], ['anel', /\banel/i], ['manto', /manto|capa\b|farda/i],
    ['chave', /\bchave/i], ['pedra', /pedra|seixo|caco|lasca/i], ['corda', /corda|cord[aã]o|barbante|la[cç]o|n[oó]s\b/i],
    ['pote', /pote|jarro|urna|c[aá]lice|copo|cabaça|unguento/i], ['prego', /prego/i], ['sino', /badalo|sino/i],
    ['joia', /amuleto|broche|colar|diadema|coroa|p[eé]rola|ins[ií]gnia/i], ['luz', /lanterna|l[aâ]mpada|lume|vela/i]
  ],
  familia(n) { const f = ITENS_IMG.FAMILIAS.find(([, re]) => re.test(n || '')); return f ? f[0] : null; },
  _h(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; },
  /* registra (ou troca) a imagem de um item: ITENS_IMG.registrar(id, { src, credito, fonte?, licenca? }) -> true | false */
  registrar(id, d) {
    if (!id || !d || typeof d.src !== 'string' || !ITENS_IMG.SRC_OK.test(d.src)) return false;
    ITENS_IMG._reg[id] = { src: d.src, credito: String(d.credito || ''), fonte: d.fonte || '', licenca: d.licenca || '' };
    ITENS_IMG._par = {};
    return true;
  },
  /* imagem enviada pelo jogador para o item que ele forjou: SRD.itens[id].img (dataURL, ou { src, autor }) */
  enviada(id) {
    const S = (typeof SRD !== 'undefined' && SRD.itens) || {}, it = S[id];
    if (!it || !it.img) return null;
    const src = typeof it.img === 'string' ? it.img : it.img.src;
    if (typeof src !== 'string' || !ITENS_IMG.SRC_OK.test(src)) return null;
    const autor = (typeof it.img === 'object' && it.img.autor) || it.imgAutor || it.autor || 'um jogador';
    return { src, credito: 'imagem enviada por ' + autor, fonte: '', licenca: '', enviada: 1 };
  },
  /* imagem própria (sem herdar): a enviada pelo jogador, a registrada, a do acervo */
  propria(id) { return ITENS_IMG.enviada(id) || ITENS_IMG._reg[id] || ACERVO_ITENS[id] || null; },
  comImagem: o => !!(ITENS_IMG._reg[o] || ACERVO_ITENS[o]),
  /* parente com imagem própria: a base (arma mágica -> arma comum), depois a mesma família de nome e tipo,
     depois o mesmo tipo e categoria, depois o mesmo tipo */
  parente(id) {
    if (id in ITENS_IMG._par) return ITENS_IMG._par[id];
    const S = (typeof SRD !== 'undefined' && SRD.itens) || {}, it = S[id];
    let p = null;
    if (it) {
      if (it.base && ITENS_IMG.comImagem(it.base)) p = it.base;
      else {
        const com = Object.keys(ACERVO_ITENS).concat(Object.keys(ITENS_IMG._reg).filter(o => !ACERVO_ITENS[o])).filter(o => o !== id && S[o]);
        const fam = ITENS_IMG.familia(it.n);
        const mesmoK = com.filter(o => S[o].k === it.k);
        const porFam = fam ? mesmoK.filter(o => ITENS_IMG.familia(S[o].n) === fam) : [];
        const porFamQualquer = fam ? com.filter(o => ITENS_IMG.familia(S[o].n) === fam) : [];
        const fino = mesmoK.filter(o => (S[o].tipo || S[o].cat || '') === (it.tipo || it.cat || '') && !!S[o].magico === !!it.magico);
        const lista = [porFam, porFamQualquer, fino, mesmoK].find(l => l.length) || [];
        if (lista.length) p = lista.sort()[ITENS_IMG._h(id) % lista.length];
      }
    }
    ITENS_IMG._par[id] = p;
    return p;
  },
  /* { src, credito, fonte, licenca, de?, enviada? } | null  (de: id do parente, quando a imagem é emprestada) */
  de(id) {
    if (!id) return null;
    const a = ITENS_IMG.propria(id);
    if (a) return a;
    const p = ITENS_IMG.parente(id);
    return p ? Object.assign({ de: p }, ITENS_IMG._reg[p] || ACERVO_ITENS[p]) : null;
  },
  _esc: s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])),
  /* <img class="item-img item-img-<tam>"> (tam: 'p' miniatura de lista, 'm' cartão, 'g' ficha) ou '' */
  html(id, tam) {
    const d = ITENS_IMG.de(id);
    if (!d) return '';
    ITENS_IMG.css();
    const t = ['p', 'm', 'g'].includes(tam) ? tam : 'm';
    const S = (typeof SRD !== 'undefined' && SRD.itens) || {};
    const lado = { p: 44, m: 120, g: 560 }[t];
    return `<img class="item-img item-img-${t}" src="${ITENS_IMG._esc(d.src)}" alt="${ITENS_IMG._esc((S[id] && S[id].n) || '')}" width="${lado}" height="${lado}" loading="lazy" decoding="async" draggable="false">`;
  },
  css() {
    if (ITENS_IMG._css || typeof document === 'undefined' || !document.createElement || !document.head) return;
    ITENS_IMG._css = 1;
    const s = document.createElement('style');
    s.textContent = '.item-img{display:block;object-fit:cover;border-radius:3px;background:#0f0d0c;max-width:100%}' +
      '.item-img-p{width:44px;height:44px;flex:none}' +
      '.item-img-m{width:120px;height:120px}' +
      '.item-img-g{width:100%;max-width:560px;height:auto;aspect-ratio:1;box-shadow:0 14px 44px rgba(0,0,0,.6);border-radius:4px}';
    document.head.appendChild(s);
  }
};
