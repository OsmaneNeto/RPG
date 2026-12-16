"""Captura a tela de título e as páginas da abertura. Uso: py -3 tools/olhar_titulo.py"""
import pathlib
from playwright.sync_api import sync_playwright

raiz = pathlib.Path(__file__).resolve().parent.parent
saida = raiz / "tmp_olhar" / "titulo"
saida.mkdir(parents=True, exist_ok=True)
url = (raiz / "index.html").as_uri()
erros = []

with sync_playwright() as p:
    nav = p.chromium.launch()
    for nome, vp in (("desk", {"width": 1366, "height": 900}), ("cel", {"width": 400, "height": 860})):
        pg = nav.new_page(viewport=vp)
        pg.on("console", lambda m: erros.append(f"{m.type}: {m.text}") if m.type in ("error",) else None)
        pg.on("pageerror", lambda e: erros.append(f"pageerror: {e}"))
        pg.goto(url)
        pg.wait_for_timeout(1500)
        pg.screenshot(path=str(saida / f"{nome}_0_titulo.png"))
        pg.locator("canvas#arte_titulo").screenshot(path=str(saida / f"{nome}_0_arte.png"))
        pg.click("text=Nova crônica")
        for i in range(4):
            pg.wait_for_timeout(500)
            pg.screenshot(path=str(saida / f"{nome}_{i + 1}_prologo.png"), full_page=True)
            if i < 3:
                pg.click("button:has-text('Continuar')")
        pg.click("button:has-text('Reunir o grupo')")
        pg.wait_for_timeout(300)
        pg.screenshot(path=str(saida / f"{nome}_5_grupo.png"))
        pg.close()
    nav.close()
print("\n".join(erros) or "sem erros no console")
