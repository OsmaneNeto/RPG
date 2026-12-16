"""Prévia da tela de história (cena) e da ficha e luta do Serafim só em vídeo.
Uso: py -3 tools/olhar_cena.py"""
import pathlib, subprocess, sys, time
from playwright.sync_api import sync_playwright

raiz = pathlib.Path(__file__).resolve().parent.parent
saida = raiz / "tmp_olhar" / "cena"
saida.mkdir(parents=True, exist_ok=True)
PORTA = 8646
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
        pg.evaluate("""() => {
          const hs = [CRI.aleatorio(), CRI.aleatorio(), CRI.aleatorio()];
          hs.forEach((h, i) => { h.nome = ['Brenna Olho-Torto', 'Vasco Corvo-Branco', 'Fiora das Marés'][i]; });
          novoJogo(hs, { nome: 'Prévia da cena' }); UI.tela = 'jogo'; G.cena = null; UI.render();
          const a = UI.acoesLocal().find(x => !x.bloq && !x.pessoal);
          if (a) ACOES.acao_local(a.chave);
        }""")
        pg.wait_for_timeout(3000)
        pg.screenshot(path=str(saida / "01_cena.png"), full_page=False)
        pg.screenshot(path=str(saida / "02_cena_inteira.png"), full_page=True)
        print(pg.evaluate("() => ({ cena: G.cena && G.cena.id, retratosNaFaixa: !!document.querySelector('.amb-faixa .cena-retratos.sobre-faixa'), largura: document.querySelector('section.cena') && document.querySelector('section.cena').getBoundingClientRect().width })"))
        # o Serafim: ficha e luta
        pg.evaluate("() => { G.cena = null; H.grupo().forEach(h => autoNivel(h, 10)); UI.render(); ACOES2.monstro_ficha('serafim'); }")
        pg.wait_for_timeout(5000)
        pg.screenshot(path=str(saida / "03_ficha_serafim.png"), full_page=False)
        pg.evaluate("() => { UI.modais = []; BATALHA.iniciar({ inim: [['serafim', 1]], titulo: 'O Seraphim', fuga: false }); }")
        pg.wait_for_timeout(9000)
        pg.screenshot(path=str(saida / "04_luta_serafim.png"), full_page=False)
        print(pg.evaluate("() => ({ figs: [...document.querySelectorAll('.fig')].map(f => (f.title || '').split(' · ')[0]), hud: !!document.querySelector('.ser-hud'), cabecas: document.querySelectorAll('.ser-cab').length })"))
        pg.close()
        nav.close()
finally:
    srv.terminate()
print("\n".join(erros) or "sem erros no console")
