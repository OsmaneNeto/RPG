"""Prévia da Guia: o conselho numa cena de decisão, a revelação (quem ela é e as escolhas), uma chegada e a mesa.
Uso: py -3 tools/olhar_guia.py   (as fotos vão para tmp_olhar/guia/)"""
import pathlib, subprocess, sys, time
from playwright.sync_api import sync_playwright

raiz = pathlib.Path(__file__).resolve().parent.parent
saida = raiz / "tmp_olhar" / "guia"
saida.mkdir(parents=True, exist_ok=True)
PORTA = 8647
srv = subprocess.Popen([sys.executable, "-m", "http.server", str(PORTA), "--bind", "127.0.0.1"], cwd=str(raiz), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1.2)
erros = []
try:
    with sync_playwright() as p:
        nav = p.chromium.launch(args=["--autoplay-policy=no-user-gesture-required"])
        pg = nav.new_page(viewport={"width": 1440, "height": 1000})
        pg.on("console", lambda m: erros.append(f"{m.type}: {m.text}") if m.type == "error" else None)
        pg.on("pageerror", lambda e: erros.append(f"pageerror: {e}"))
        pg.goto(f"http://127.0.0.1:{PORTA}/index.html")
        pg.wait_for_timeout(1500)
        # um grupo, a Guia já conhecida, e uma cena de decisão importante
        pg.evaluate("""() => {
          const hs = [CRI.aleatorio(), CRI.aleatorio(), CRI.aleatorio()];
          hs.forEach((h, i) => { h.nome = ['Brenna Olho-Torto', 'Vasco Corvo-Branco', 'Fiora das Marés'][i]; });
          novoJogo(hs, { nome: 'Prévia da Guia' }); hs.forEach(h => autoNivel(h, 6));
          G.flags.prologo_fim = true; G.flags.guia_conhecida = true;
          UI.tela = 'jogo'; G.cena = null; G.local = 'porto_ossos'; UI.render();
          CENA.abrir('h_farol_ilha.abran');
        }""")
        pg.wait_for_timeout(2500)
        pg.screenshot(path=str(saida / "01_cena_botao.png"), full_page=False)
        pg.click('[data-a="guia_perguntar"]')
        pg.wait_for_timeout(1200)
        el = pg.query_selector('.guia-aparte')
        if el:
            el.scroll_into_view_if_needed()
            pg.wait_for_timeout(400)
        pg.screenshot(path=str(saida / "02_cena_conselho.png"), full_page=False)
        print(pg.evaluate("() => ({ cena: G.cena && G.cena.id + '.' + G.cena.no, conselho: (document.querySelector('.guia-aparte') || {}).innerText, opcoes: document.querySelectorAll('.opcoes .op').length })"))
        # a revelação: quem ela é, e as escolhas sobre ela
        pg.evaluate("""() => { G.cena = null; Object.keys(G.imperadores).forEach(k => G.imperadores[k] = 'morto'); G.flags.ser_desceu = true; G.flags.guia_sombra = true; G.local = 'mil_espelhos'; CENA.abrir('guia_revelacao'); }""")
        pg.wait_for_timeout(2500)
        pg.screenshot(path=str(saida / "03_revelacao.png"), full_page=False)
        pg.evaluate("() => { CENA.entrar('quem'); }")
        pg.wait_for_timeout(1500)
        pg.screenshot(path=str(saida / "04_revelacao_quem.png"), full_page=True)
        pg.evaluate("() => { CENA.entrar('quer'); }")
        pg.wait_for_timeout(1500)
        pg.screenshot(path=str(saida / "05_revelacao_escolhas.png"), full_page=True)
        print(pg.evaluate("() => ({ escolhas: [...document.querySelectorAll('.opcoes .op')].map(b => b.innerText.split('\\n')[0]) })"))
        # uma chegada, com o comentário dela na tela do lugar
        pg.evaluate("""() => {
          G.cena = null; for (const f of ['guia_revelada', 'ser_desceu']) delete G.flags[f]; Object.keys(G.imperadores).forEach(k => G.imperadores[k] = 'reina');
          const r = GUIA.rnd; GUIA.rnd = () => 0.1; const s = GUIA.st(); s.reino = 'marca'; s.dia = -9;
          G.local = 'ferrumgard'; AMB.mover('lug:ferrumgard'); GUIA.rnd = r; UI.aba = 'local'; UI.modais = []; G.amb && (G.amb.chegada = null); UI.render();
        }""")
        pg.wait_for_timeout(2500)
        el = pg.query_selector('.guia-aparte')
        if el:
            el.scroll_into_view_if_needed()
            pg.wait_for_timeout(400)
        pg.screenshot(path=str(saida / "06_chegada.png"), full_page=False)
        # a mesa: chamam a Guia pelo nome
        pg.evaluate("""() => { MESA.abrir(); const h = H.grupo()[0]; MESA.interpretar('Guia, quem é você?', h.id, 'ic'); MESA.interpretar('Guia, para onde vamos agora?', h.id, 'ic'); }""")
        pg.wait_for_timeout(2500)
        pg.screenshot(path=str(saida / "07_mesa.png"), full_page=False)
        print(pg.evaluate("() => ({ mesa: (G.mesa || []).filter(m => m.modo === 'guia').map(m => m.txt) })"))
        pg.close()
        nav.close()
finally:
    srv.terminate()
print("\n".join(erros) or "sem erros no console")
