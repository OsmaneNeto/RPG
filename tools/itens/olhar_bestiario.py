"""Prévia do Bestiário, do Modo do mestre e da regra das duas visões: o Bestiário do jogador (três criaturas vencidas),
a visão do mestre, a ficha do combate dos dois lados, o menu com o Modo do mestre e o selo na barra, e a aba de itens.
Uso: py -3 tools/itens/olhar_bestiario.py   (grava em tmp_olhar/bestiario/)"""
import pathlib, subprocess, sys, time
from playwright.sync_api import sync_playwright

raiz = pathlib.Path(__file__).resolve().parent.parent.parent
saida = raiz / "tmp_olhar" / "bestiario"
saida.mkdir(parents=True, exist_ok=True)
PORTA = 8664
srv = subprocess.Popen([sys.executable, "-m", "http.server", str(PORTA), "--bind", "127.0.0.1"], cwd=str(raiz), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1.2)
erros = []
PREPARA = """() => {
  const hs = [CRI.aleatorio(), CRI.aleatorio(), CRI.aleatorio()];
  hs.forEach((h, i) => { h.nome = ['Brenna Olho-Torto', 'Vasco Corvo-Branco', 'Fiora das Marés'][i]; });
  novoJogo(hs, { nome: 'Prévia do Bestiário' }); UI.tela = 'jogo'; G.cena = null; UI.modais = []; G.dia = 12;
  /* três criaturas vencidas: o lobo cinco vezes (sabe tudo), o esqueleto três (defesas), o inquieto uma */
  G.vencidos = { lobo: { n: 5, primeiro: 3, onde: 'Vau-das-Lápides' }, esqueleto: { n: 3, primeiro: 5, onde: 'Campo dos Sem-Lápide' }, inquieto: { n: 1, primeiro: 2, onde: 'Vau-das-Lápides' } };
  BIBLIOTECA.obter(['badalo', 'pocao', 'agua_benta']);
  UI.render();
}"""


def espera(pg, ms=2200):
    pg.wait_for_timeout(300)
    pg.evaluate("() => document.querySelectorAll('.modal img').forEach(i => i.loading = 'eager')")
    pg.wait_for_timeout(ms)


def foto(pg, nome):
    pg.screenshot(path=str(saida / nome))


try:
    with sync_playwright() as p:
        nav = p.chromium.launch()
        pg = nav.new_page(viewport={"width": 1560, "height": 900})
        pg.on("console", lambda m: erros.append(f"{m.type}: {m.text}") if m.type == "error" else None)
        pg.on("pageerror", lambda e: erros.append(f"pageerror: {e}"))
        pg.goto(f"http://127.0.0.1:{PORTA}/index.html")
        pg.wait_for_timeout(1500)
        pg.evaluate(PREPARA)
        pg.wait_for_timeout(1200)
        # 1. jogador: Bestiário com três vencidas
        pg.evaluate("() => ACOES.bestiario('lobo')")
        espera(pg)
        foto(pg, "01_jogador_bestiario_lobo.png")
        pg.click('.bib-card[data-v="esqueleto"]')
        espera(pg, 1500)
        foto(pg, "02_jogador_esqueleto_tres_vitorias.png")
        pg.click('.bib-card[data-v="inquieto"]')
        espera(pg, 1500)
        foto(pg, "03_jogador_inquieto_uma_vitoria.png")
        # 2. itens na visão de jogador
        pg.click('[data-a="bib_aba"][data-v="itens"]')
        pg.evaluate("() => ACOES.biblioteca_item('agua_benta')")
        espera(pg)
        foto(pg, "04_jogador_itens.png")
        pg.evaluate("() => { UI.modais = []; UI.render(); }")
        # 3. combate, visão de jogador
        pg.evaluate("() => BATALHA.iniciar({ inim: [['lobo', 2], ['ogro', 1]], semEscala: true, titulo: 'Prévia' })")
        pg.wait_for_timeout(1500)
        pg.evaluate("() => { if (typeof DADOS3D !== 'undefined' && DADOS3D.parar) try { DADOS3D.parar(); } catch (e) {} }")
        pg.click('.mon-info[data-v="ogro"]')
        espera(pg, 1500)
        foto(pg, "05_luta_jogador_ogro_desconhecido.png")
        pg.evaluate("() => { UI.modais.pop(); UI.render(); }")
        pg.click('.mon-info[data-v="lobo"] >> nth=0')
        espera(pg, 1500)
        foto(pg, "06_luta_jogador_lobo_vencido.png")
        pg.evaluate("() => { UI.modais.pop(); UI.render(); }")
        # 4. o menu: Modo do mestre, a senha e o selo
        pg.click('[data-a="menu"]')
        pg.wait_for_timeout(600)
        foto(pg, "07_menu_modo_do_mestre.png")
        pg.click('[data-a="mestre_abrir"]')
        pg.wait_for_timeout(500)
        pg.fill('#mestre_s1', 'previa-mestre')
        pg.fill('#mestre_s2', 'previa-mestre')
        foto(pg, "08_criar_senha.png")
        pg.click('[data-a="mestre_criar"]')
        pg.wait_for_timeout(900)
        pg.screenshot(path=str(saida / "09_selo_mestre_na_barra.png"), clip={"x": 0, "y": 0, "width": 1560, "height": 130})
        # 5. combate, visão do mestre
        pg.click('.mon-info[data-v="ogro"]')
        espera(pg, 1500)
        foto(pg, "10_luta_mestre_ogro.png")
        pg.evaluate("() => { UI.modais = []; G.combate = null; CB.st = null; UI.render(); }")
        # 6. mestre: Bestiário inteiro e uma ficha de chefe
        pg.evaluate("() => ACOES.bestiario('troll')")
        espera(pg)
        foto(pg, "11_mestre_bestiario_troll.png")
        pg.evaluate("() => { const id = Object.keys(BEST).find(k => (BEST[k].fases || []).length && !IMAGEM.semDesenho(k)); ACOES2.bst_sel(id); }")
        espera(pg, 1500)
        foto(pg, "12_mestre_chefe.png")
        pg.click('[data-a="bib_aba"][data-v="itens"]')
        pg.evaluate("() => ACOES.biblioteca_item('badalo')")
        espera(pg)
        foto(pg, "13_mestre_itens_badalo.png")
        print(pg.evaluate("() => ({ mestre: MESTRE.ativo(), vencidos: Object.keys(G.vencidos), faltamCriaturas: BESTIARIO.faltam(), faltamItens: BIBLIOTECA.faltam() })"))
        pg.close()
        # celular: o Bestiário do jogador
        cel = nav.new_page(viewport={"width": 390, "height": 844}, device_scale_factor=2)
        cel.on("pageerror", lambda e: erros.append(f"pageerror (celular): {e}"))
        cel.goto(f"http://127.0.0.1:{PORTA}/index.html")
        cel.wait_for_timeout(1500)
        cel.evaluate(PREPARA)
        cel.wait_for_timeout(800)
        cel.evaluate("() => ACOES.bestiario('lobo')")
        espera(cel)
        cel.screenshot(path=str(saida / "14_celular_ficha_lobo.png"))
        cel.close()
        nav.close()
finally:
    srv.terminate()
print("\n".join(erros) or "sem erros no console")
