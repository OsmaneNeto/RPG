"""Captura telas do jogo com Playwright para revisão visual. Uso: py -3 tools/olhar.py"""
import pathlib, sys
from playwright.sync_api import sync_playwright

raiz = pathlib.Path(__file__).resolve().parent.parent
saida = raiz / "tmp_olhar"
saida.mkdir(exist_ok=True)
url = (raiz / "index.html").as_uri()
erros = []

with sync_playwright() as p:
    nav = p.chromium.launch()
    pg = nav.new_page(viewport={"width": 1366, "height": 900})
    pg.on("console", lambda m: erros.append(f"{m.type}: {m.text}") if m.type in ("error", "warning") else None)
    pg.on("pageerror", lambda e: erros.append(f"pageerror: {e}"))
    pg.goto(url)
    pg.wait_for_timeout(1200)
    pg.screenshot(path=str(saida / "1_titulo.png"))
    pg.click("text=Nova crônica")
    for _ in range(3):
        pg.click("text=Herói aleatório")
    pg.screenshot(path=str(saida / "2_grupo.png"))
    pg.click("text=Criar herói")
    pg.fill("#cri_nome", "Ilda Sem-Túmulo")
    pg.click("text=Continuar")
    pg.wait_for_timeout(200)
    pg.screenshot(path=str(saida / "3_criacao_raca.png"))
    pg.click("text=Cancelar")
    pg.click("text=Começar a crônica")
    pg.wait_for_timeout(500)
    pg.evaluate("() => { if (G.cena) { G.cena = null; UI.render(); } }")
    pg.screenshot(path=str(saida / "4_local.png"), full_page=True)
    pg.click("button.aba:has-text('Mapa')")
    pg.wait_for_timeout(1500)
    pg.evaluate("() => { for (const id of Object.keys(LOCAIS)) if (!LOCAIS[id].reg.includes('limiar')) G.descobertos[id] = 1; UI.selMapa = 'ferrumgard'; UI.render(); }")
    pg.wait_for_timeout(800)
    pg.screenshot(path=str(saida / "5_mapa.png"))
    pg.evaluate("() => { UI.aba = 'local'; BATALHA.iniciar({ inim: [['inquieto', 3], ['carnical', 1]], titulo: 'Teste de combate' }); }")
    pg.wait_for_timeout(400)
    pg.screenshot(path=str(saida / "6_combate.png"), full_page=True)
    pg.evaluate("() => { FICHA.abrir(H.grupo()[0]); }")
    pg.wait_for_timeout(300)
    pg.screenshot(path=str(saida / "7_ficha.png"))
    pg.evaluate("() => { UI.modais = []; UI.render(); }")
    pg.set_viewport_size({"width": 400, "height": 860})
    pg.wait_for_timeout(300)
    pg.screenshot(path=str(saida / "8_celular_combate.png"), full_page=True)
    largura = pg.evaluate("() => document.documentElement.scrollWidth")
    nav.close()

print("Capturas em", saida)
print("Largura no celular:", largura)
print("\n".join(erros) if erros else "Sem erros no console.")
