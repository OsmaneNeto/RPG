/* Crônicas de Vaelmor — imagens dos materiais de forja e das bases novas da Forja (objetos reais de museu e
   espécimes, domínio público e CC0). Gerado por tools/materiais/montar.py a partir de tools/materiais/escolhas.py; não
   editar à mão. Imagens em assets/materiais/<id>.jpg (cartão 720x720, como os itens); créditos completos em
   docs/CREDITOS_MATERIAIS.md. Cada imagem entra por ITENS_IMG.registrar(id, { src, credito, fonte, licenca })
   (js/acervo_itens.js); sem a função, por ITENS_IMG._reg, com guarda. */
'use strict';

const ACERVO_MATERIAIS = {
  acolchoada: {"src": "assets/materiais/acolchoada.jpg", "credito": "Quilted Coat with Long Sleeves (late 19th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/81729", "licenca": "CC0 (Met Open Access)"},
  besta_pesada: {"src": "assets/materiais/besta_pesada.jpg", "credito": "Crossbow, Cranequin and Six Crossbow Bolts (southern German or Tyrolese; cranequin probably German or Swiss, crossbow ca. 1600–1650; cranequin dated 1556) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/25600", "licenca": "CC0 (Met Open Access)"},
  chicote: {"src": "assets/materiais/chicote.jpg", "credito": "Riding Whip (Caucasian, 18th–19th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/31899", "licenca": "CC0 (Met Open Access)"},
  clava: {"src": "assets/materiais/clava.jpg", "credito": "Ball-Headed War Club (Native North America, Northeastern Woodlands, Great Lakes, Anishinaabe, late 1700s–early 1800s) · Cleveland Museum of Art, CC0", "fonte": "https://clevelandart.org/art/1991.21", "licenca": "CC0 (Cleveland Museum of Art Open Access)"},
  clava_grande: {"src": "assets/materiais/clava_grande.jpg", "credito": "Club (Fijian, 19th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/313583", "licenca": "CC0 (Met Open Access)"},
  cota_aneis: {"src": "assets/materiais/cota_aneis.jpg", "credito": "Mail Shirt (possibly Iranian, 16th century or later) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/27635", "licenca": "CC0 (Met Open Access)"},
  ferramentas_ferreiro: {"src": "assets/materiais/ferramentas_ferreiro.jpg", "credito": "Tongs (18th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/3656", "licenca": "CC0 (Met Open Access)"},
  foice_curta: {"src": "assets/materiais/foice_curta.jpg", "credito": "Sickle (Islamic, ca. 9th–10th century CE) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/323255", "licenca": "CC0 (Met Open Access)"},
  foice_guerra: {"src": "assets/materiais/foice_guerra.jpg", "credito": "Bill (British, ca. 1450) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/26186", "licenca": "CC0 (Met Open Access)"},
  gancho: {"src": "assets/materiais/gancho.jpg", "credito": "Hook (9th–10th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/449962", "licenca": "CC0 (Met Open Access)"},
  glaive: {"src": "assets/materiais/glaive.jpg", "credito": "Glaive (Italian, Venice, mid–late 15th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/26689", "licenca": "CC0 (Met Open Access)"},
  lanca_montaria: {"src": "assets/materiais/lanca_montaria.jpg", "credito": "Lance (Italian, 15th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/27068", "licenca": "CC0 (Met Open Access)"},
  lanterna: {"src": "assets/materiais/lanterna.jpg", "credito": "Lantern (American, ca. 1825) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/4741", "licenca": "CC0 (Met Open Access)"},
  maca_estrela: {"src": "assets/materiais/maca_estrela.jpg", "credito": "Mace (Persian, 18th–19th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/30718", "licenca": "CC0 (Met Open Access)"},
  malho: {"src": "assets/materiais/malho.jpg", "credito": "Lucerne Hammer (Swiss, ca. 1520) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/25918", "licenca": "CC0 (Met Open Access)"},
  martelo_leve: {"src": "assets/materiais/martelo_leve.jpg", "credito": "Armorer's Hammer (German or French, 18th–19th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/35892", "licenca": "CC0 (Met Open Access)"},
  mat_aco: {"src": "assets/materiais/mat_aco.jpg", "credito": "Blade for a Dagger (Tantō) (Rai Kunitoshi, ca. 1315–16) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/24948", "licenca": "CC0 (Met Open Access)"},
  mat_ambar: {"src": "assets/materiais/mat_ambar.jpg", "credito": "Amber from bow of a fibula (safety pin) (Etruscan, 7th–6th century BCE) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/246443", "licenca": "CC0 (Met Open Access)"},
  mat_cinza_aspecto: {"src": "assets/materiais/mat_cinza_aspecto.jpg", "credito": "Glass cinerary urn (Roman, mid-1st–2nd century CE) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/245624", "licenca": "CC0 (Met Open Access)"},
  mat_coracao_estrela: {"src": "assets/materiais/mat_coracao_estrela.jpg", "credito": "Widmanstätten pattern Staunton meteorite (Jstuby, 2012-03-30) · Wikimedia Commons, CC0", "fonte": "https://commons.wikimedia.org/wiki/File:Widmanst%C3%A4tten_pattern_Staunton_meteorite.jpg", "licenca": "Cc-zero"},
  mat_coral_negro: {"src": "assets/materiais/mat_coral_negro.jpg", "credito": "Crab on black coral Puerto Rico April 2015 (NOAA Office of Ocean Exploration and Research, Sometime between 9 and 29 April 2015) · Wikimedia Commons, domínio público", "fonte": "https://commons.wikimedia.org/wiki/File:Crab_on_black_coral_Puerto_Rico_April_2015.png", "licenca": "PD-NOAA"},
  mat_ferro: {"src": "assets/materiais/mat_ferro.jpg", "credito": "Iron bar (Greek, Laconian, 7th–5th century BCE ?) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/251750", "licenca": "CC0 (Met Open Access)"},
  mat_ferro_ceu: {"src": "assets/materiais/mat_ferro_ceu.jpg", "credito": "Meteorite: Iron Octahedrite (NMNH - Education & Outreach) · Smithsonian, CC0", "fonte": "http://n2t.net/ark:/65665/3543177a4-e151-4b88-8536-9f6d73b0c645", "licenca": "CC0 (Smithsonian Open Access)"},
  mat_ferro_morto: {"src": "assets/materiais/mat_ferro_morto.jpg", "credito": "Ingot with Hittite hieroglyphs (Hittite, ca. 14th–13th century BCE) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/327405", "licenca": "CC0 (Met Open Access)"},
  mat_granada: {"src": "assets/materiais/mat_granada.jpg", "credito": "Garnet (Parthian Empire (247 BCE–224 CE), 1–200 CE) · Cleveland Museum of Art, CC0", "fonte": "https://clevelandart.org/art/1933.192", "licenca": "CC0 (Cleveland Museum of Art Open Access)"},
  mat_hematita: {"src": "assets/materiais/mat_hematita.jpg", "credito": "Weight in the Form of a Hippopotamus Head (Egypt, New Kingdom (1540–1069 BCE), Dynasty 18, c. 1540–1296 BCE) · Cleveland Museum of Art, CC0", "fonte": "https://clevelandart.org/art/1992.114", "licenca": "CC0 (Cleveland Museum of Art Open Access)"},
  mat_jade: {"src": "assets/materiais/mat_jade.jpg", "credito": "Ceremonial Disc (Bi) (East China, Neolithic period, Liangzhu culture (3300–2200 BCE), 3300–2200 BCE) · Cleveland Museum of Art, CC0", "fonte": "https://clevelandart.org/art/1917.974", "licenca": "CC0 (Cleveland Museum of Art Open Access)"},
  mat_lagrima: {"src": "assets/materiais/mat_lagrima.jpg", "credito": "Glass bottle (Roman, 1st–early 2nd century CE) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/239656", "licenca": "CC0 (Met Open Access)"},
  mat_lapis: {"src": "assets/materiais/mat_lapis.jpg", "credito": "Fragment of an Inlay Headdress (Egypt, New Kingdom (1540–1069 BCE), Dynasty 18, c. 1353–1295 BCE) · Cleveland Museum of Art, CC0", "fonte": "https://clevelandart.org/art/1920.1976", "licenca": "CC0 (Cleveland Museum of Art Open Access)"},
  mat_mithral: {"src": "assets/materiais/mat_mithral.jpg", "credito": "Native Element Silver (NMNH - Education & Outreach) · Smithsonian, CC0", "fonte": "http://n2t.net/ark:/65665/304529246-d6bd-4678-b14a-524bafb8cfbf", "licenca": "CC0 (Smithsonian Open Access)"},
  mat_obsidiana: {"src": "assets/materiais/mat_obsidiana.jpg", "credito": "Group of 3 worked obsidian fragments and a raw obsidian lump (Cycladic, 5th millennium or later) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/632292", "licenca": "CC0 (Met Open Access)"},
  mat_osso_sombra: {"src": "assets/materiais/mat_osso_sombra.jpg", "credito": "Oracle bone (China) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/42045", "licenca": "CC0 (Met Open Access)"},
  mat_perola_negra: {"src": "assets/materiais/mat_perola_negra.jpg", "credito": "Pendant with pearl · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/243412", "licenca": "CC0 (Met Open Access)"},
  mat_prata: {"src": "assets/materiais/mat_prata.jpg", "credito": "Ingot (Iran, ca. 7th–6th century BCE) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/325968", "licenca": "CC0 (Met Open Access)"},
  mat_runa_brasa: {"src": "assets/materiais/mat_runa_brasa.jpg", "credito": "Carnelian stamp seal (Minoan, ca. 1900–1600 BCE) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/252118", "licenca": "CC0 (Met Open Access)"},
  mat_runa_cal: {"src": "assets/materiais/mat_runa_cal.jpg", "credito": "Limestone inscribed block (Cypriot, 5th century BCE) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/241875", "licenca": "CC0 (Met Open Access)"},
  mat_runa_febre: {"src": "assets/materiais/mat_runa_febre.jpg", "credito": "Seal-shaped inscribed amulet (Kassite, ca. 16th–12th century BC) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/324239", "licenca": "CC0 (Met Open Access)"},
  mat_runa_geada: {"src": "assets/materiais/mat_runa_geada.jpg", "credito": "Rock crystal lentoid (Minoan, ca. 1700–1600 BCE) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/252306", "licenca": "CC0 (Met Open Access)"},
  mat_runa_relampago: {"src": "assets/materiais/mat_runa_relampago.jpg", "credito": "Cylinder Seal (Atlantic Watershed, 5th–6th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/313063", "licenca": "CC0 (Met Open Access)"},
  mat_runa_trovao: {"src": "assets/materiais/mat_runa_trovao.jpg", "credito": "Cylinder seal (Cypriot, ca. 14th–12th century BCE) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/321392", "licenca": "CC0 (Met Open Access)"},
  mat_seiva: {"src": "assets/materiais/mat_seiva.jpg", "credito": "Partially-ribbed, amber-toned cruet bottle (ca. 1860–70) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/186046", "licenca": "CC0 (Met Open Access)"},
  mat_vidro_memoria: {"src": "assets/materiais/mat_vidro_memoria.jpg", "credito": "Mirror disk (30 BCE–364 CE) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/572308", "licenca": "CC0 (Met Open Access)"},
  mat_vidro_morno: {"src": "assets/materiais/mat_vidro_morno.jpg", "credito": "Lump of glass slag (ca. 1st century BCE–1st century CE) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/570517", "licenca": "CC0 (Met Open Access)"},
  orbe: {"src": "assets/materiais/orbe.jpg", "credito": "Crystal Ball on Stand (China, 20th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/62026", "licenca": "CC0 (Met Open Access)"},
  picareta: {"src": "assets/materiais/picareta.jpg", "credito": "Pickaxe (ca. mid- to late 3rd millennium BCE) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/322851", "licenca": "CC0 (Met Open Access)"},
  picareta_guerra: {"src": "assets/materiais/picareta_guerra.jpg", "credito": "War Hammer (German, mid-16th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/33853", "licenca": "CC0 (Met Open Access)"},
  pique: {"src": "assets/materiais/pique.jpg", "credito": "Pike (Spanish, 17th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/25847", "licenca": "CC0 (Met Open Access)"},
  totem: {"src": "assets/materiais/totem.jpg", "credito": "Staff finial with ram's head (Lower Niger Valley caster, 15th–19th century) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/310770", "licenca": "CC0 (Met Open Access)"},
  varinha: {"src": "assets/materiais/varinha.jpg", "credito": "Magic wand (ca. 1981–1802 B.C.) · The Met, CC0", "fonte": "https://www.metmuseum.org/art/collection/search/544149", "licenca": "CC0 (Met Open Access)"},
  zarabatana: {"src": "assets/materiais/zarabatana.jpg", "credito": "Cerbatana Tlacalhuazcuahuitl Bodley p38 (Unknown author Unknown author, 2015-04-18 14:42:14) · Wikimedia Commons, domínio público", "fonte": "https://commons.wikimedia.org/wiki/File:Cerbatana_Tlacalhuazcuahuitl_Bodley_p38.jpg", "licenca": "PD-Art"}
};

(function () {
  if (typeof ITENS_IMG === 'undefined' || !ITENS_IMG) return;
  for (const [id, d] of Object.entries(ACERVO_MATERIAIS)) {
    if (typeof ITENS_IMG.registrar === 'function') ITENS_IMG.registrar(id, d);
    else if (ITENS_IMG._reg) ITENS_IMG._reg[id] = d;
  }
  if (ITENS_IMG._par) ITENS_IMG._par = {};
})();
