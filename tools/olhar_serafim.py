"""Prévia do Serafim: ficha, retrato e a luta final (servidor local, para o vídeo do YouTube tocar).
Uso: py -3 tools/olhar_serafim.py"""
import pathlib, subprocess, sys, time
from playwright.sync_api import sync_playwright

raiz = pathlib.Path(__file__).resolve().parent.parent
saida = raiz / "tmp_olhar" / "serafim"
saida.mkdir(parents=True, exist_ok=True)
PORTA = 8643
srv = subprocess.Popen([sys.executable, "-m", "http.server", str(PORTA), "--bind", "127.0.0.1"], cwd=str(raiz), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1.2)
erros = []
try:
    with sync_playwright() as p:
        nav = p.chromium.launch(args=["--autoplay-policy=no-user-gesture-required"])
        pg = nav.new_page(viewport={"width": 1440, "height": 900})
        pg.on("console", lambda m: erros.append(f"{m.type}: {m.text}") if m.type == "error" else None)
        pg.on("pageerror", lambda e: erros.append(f"pageerror: {e}"))
        pg.goto(f"http://127.0.0.1:{PORTA}/index.html")
        pg.wait_for_timeout(1200)
        if not pg.evaluate("typeof SER !== 'undefined'"):
            pg.add_script_tag(path=str(raiz / "js" / "serafim.js"))
        pg.evaluate("""() => {
          const hs = [CRI.aleatorio(), CRI.aleatorio(), CRI.aleatorio(), CRI.aleatorio()];
          hs.forEach((h, i) => { h.nome = ['Brenna Olho-Torto', 'Vasco Corvo-Branco', 'Fiora das Marés', 'Ilda Sem-Prego'][i]; });
          novoJogo(hs, { nome: 'Prévia do Serafim' }); H.grupo().forEach(h => autoNivel(h, 10)); UI.tela = 'jogo'; G.cena = null; UI.render();
        }""")
        # a ficha do monstro (bloco de estatísticas)
        pg.evaluate("() => { if (ACOES2.monstro_ficha) ACOES2.monstro_ficha('serafim'); }")
        pg.wait_for_timeout(1500)
        pg.screenshot(path=str(saida / "01_ficha.png"), full_page=False)
        pg.evaluate("() => { const c = document.querySelector('.modal-corpo'); if (c) c.scrollTop = 99999; }")
        pg.wait_for_timeout(400)
        pg.screenshot(path=str(saida / "02_ficha_fim.png"), full_page=False)
        # a luta
        pg.evaluate("() => { UI.modais = []; BATALHA.iniciar({ inim: [['serafim', 1]], titulo: 'O Seraphim', fuga: false }); }")
        pg.wait_for_timeout(9000)
        pg.screenshot(path=str(saida / "03_luta.png"), full_page=False)
        pg.screenshot(path=str(saida / "04_luta_inteira.png"), full_page=True)
        info = pg.evaluate("""() => ({ inim: G.combate ? G.combate.inim.map(m => m.n + ' ' + m.pv + '/' + CB.pvMax(m)) : [], video: !!document.querySelector('.palco-video iframe'), som: typeof TRILHA !== 'undefined' && !!TRILHA.atual })""")
        print(info)
        pg.close()
        nav.close()
finally:
    srv.terminate()
print("\n".join(erros) or "sem erros no console")
