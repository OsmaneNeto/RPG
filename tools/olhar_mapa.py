"""Prévia do mapa: afastado (macromapa dos reinos), clique num reino, ficha do reino, médio e perto.
Uso: py -3 tools/olhar_mapa.py"""
import pathlib, subprocess, sys, time
from playwright.sync_api import sync_playwright

raiz = pathlib.Path(__file__).resolve().parent.parent
saida = raiz / "tmp_olhar" / "mapa"
saida.mkdir(parents=True, exist_ok=True)
PORTA = 8647
srv = subprocess.Popen([sys.executable, "-m", "http.server", str(PORTA), "--bind", "127.0.0.1"], cwd=str(raiz), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1.2)
erros = []
try:
    with sync_playwright() as p:
        nav = p.chromium.launch()
        pg = nav.new_page(viewport={"width": 1560, "height": 900})
        pg.on("console", lambda m: erros.append(f"{m.type}: {m.text}") if m.type == "error" else None)
        pg.on("pageerror", lambda e: erros.append(f"pageerror: {e}"))
        pg.goto(f"http://127.0.0.1:{PORTA}/index.html")
        pg.wait_for_timeout(1200)
        pg.evaluate("""() => {
          const hs = [CRI.aleatorio(), CRI.aleatorio()];
          novoJogo(hs, { nome: 'Prévia do mapa' }); UI.tela = 'jogo'; G.cena = null;
          for (const id of Object.keys(LOCAIS)) if (!LOCAIS[id].ermo) G.descobertos[id] = 1;   /* para a foto: mundo todo visível */
          UI.aba = 'mapa'; UI.render();
        }""")
        pg.wait_for_timeout(5000)
        pg.screenshot(path=str(saida / "01_reinos.png"), full_page=False)
        # clique num ponto do Ferro (Durnhal) no zoom afastado
        pg.evaluate("() => { const L = LOCAIS.ferrumgard; UI.selPonto = { x: L.x + 0.03, y: L.y + 0.04 }; UI.render(); }")
        pg.wait_for_timeout(2500)
        pg.screenshot(path=str(saida / "02_clique_reino.png"), full_page=False)
        pg.evaluate("() => ACOES.mapa_reino('ferro')")
        pg.wait_for_timeout(3500)
        pg.screenshot(path=str(saida / "03_ficha_reino.png"), full_page=False)
        pg.evaluate("() => { UI.modais = []; UI.selPonto = null; UI.render(); }")
        for nome, z in (("04_medio", 3.2), ("05_perto", 8)):
            pg.evaluate(f"() => {{ MAPA.vista.z = {z}; const L = LOCAIS[G.local]; MAPA.vista.cx = L.x; MAPA.vista.cy = L.y; MAPA.desenhar(); }}")
            pg.wait_for_timeout(4500)
            pg.screenshot(path=str(saida / f"{nome}.png"), full_page=False)
        print(pg.evaluate("() => ({ reinoEmFerrumgard: MAPA.reinoEm(LOCAIS.ferrumgard.x, LOCAIS.ferrumgard.y), reinoEmVau: MAPA.reinoEm(LOCAIS[G.local].x, LOCAIS[G.local].y) })"))
        nav.close()
finally:
    srv.terminate()
print("\n".join(erros) or "sem erros no console")
