"""Prévia do palco imersivo: lugar, luta comum (todos com figura) e a luta do Serafim.
Uso: py -3 tools/olhar_palco.py"""
import pathlib, subprocess, sys, time
from playwright.sync_api import sync_playwright

raiz = pathlib.Path(__file__).resolve().parent.parent
saida = raiz / "tmp_olhar" / "palco"
saida.mkdir(parents=True, exist_ok=True)
PORTA = 8644
srv = subprocess.Popen([sys.executable, "-m", "http.server", str(PORTA), "--bind", "127.0.0.1"], cwd=str(raiz), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1.2)
erros = []
try:
    with sync_playwright() as p:
        nav = p.chromium.launch(args=["--autoplay-policy=no-user-gesture-required"])
        pg = nav.new_page(viewport={"width": 1560, "height": 900})
        pg.on("console", lambda m: erros.append(f"{m.type}: {m.text}") if m.type == "error" else None)
        pg.on("pageerror", lambda e: erros.append(f"pageerror: {e}"))
        pg.goto(f"http://127.0.0.1:{PORTA}/index.html")
        pg.wait_for_timeout(1200)
        if not pg.evaluate("typeof SER !== 'undefined'"):
            pg.add_script_tag(path=str(raiz / "js" / "serafim.js"))
        pg.evaluate("""() => {
          const hs = [CRI.aleatorio(), CRI.aleatorio(), CRI.aleatorio(), CRI.aleatorio()];
          const cls = ['monge', 'patrulheiro', 'barbaro', 'guerreiro'];
          hs.forEach((h, i) => { h.nome = ['Brenna Olho-Torto', 'Vasco Corvo-Branco', 'Fiora das Marés', 'rt'][i]; });
          novoJogo(hs, { nome: 'Prévia do palco' }); UI.tela = 'jogo'; G.cena = null; UI.render();
        }""")
        pg.wait_for_timeout(2500)
        pg.screenshot(path=str(saida / "01_lugar.png"), full_page=False)
        # luta comum: o Juramentado do print do usuário
        pg.evaluate("() => { UI.modais = []; BATALHA.iniciar({ inim: [['juramentado', 1], ['bandido', 2]], titulo: 'Encontro na estrada' }); }")
        pg.wait_for_timeout(6000)
        pg.screenshot(path=str(saida / "02_luta.png"), full_page=False)
        info = pg.evaluate("""() => ({ figs: [...document.querySelectorAll('.fig')].map(f => (f.title || '').split(' · ')[0] + (f.querySelector('img') ? ' COM figura' : ' SEM figura')), fila: PALCO._fila.length })""")
        print(info)
        # um golpe para ver o número de dano
        pg.evaluate("() => { const m = G.combate.inim[0]; m.pv = Math.max(1, m.pv - 12); UI.render(); }")
        pg.wait_for_timeout(500)
        pg.screenshot(path=str(saida / "03_golpe.png"), full_page=False)
        pg.screenshot(path=str(saida / "04_luta_inteira.png"), full_page=True)
        # o Serafim
        pg.evaluate("() => { G.combate = null; CB.st = null; UI.render(); H.grupo().forEach(h => autoNivel(h, 10)); BATALHA.iniciar({ inim: [['serafim', 1]], titulo: 'O Seraphim', fuga: false }); }")
        pg.wait_for_timeout(10000)
        pg.screenshot(path=str(saida / "05_serafim.png"), full_page=False)
        info2 = pg.evaluate("""() => ({ figs: [...document.querySelectorAll('.fig')].map(f => (f.title || '').split(' · ')[0] + (f.querySelector('img') ? ' COM figura' : ' SEM figura')), video: !!document.querySelector('.palco-video iframe') })""")
        print(info2)
        pg.close()
        nav.close()
finally:
    srv.terminate()
print("\n".join(erros) or "sem erros no console")
