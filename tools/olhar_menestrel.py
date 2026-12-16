"""Prévia do Menestrel (mini player oficial do YouTube, 200x200 no canto): na cena, recolhido no combate, de volta depois.
Uso: py -3 tools/olhar_menestrel.py"""
import pathlib, subprocess, sys, time
from playwright.sync_api import sync_playwright

raiz = pathlib.Path(__file__).resolve().parent.parent
saida = raiz / "tmp_olhar" / "menestrel"
saida.mkdir(parents=True, exist_ok=True)
PORTA = 8647
srv = subprocess.Popen([sys.executable, "-m", "http.server", str(PORTA), "--bind", "127.0.0.1"], cwd=str(raiz), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1.2)
erros = []
ESTADO = "() => Object.assign(MENESTREL.estado(), { caixa: (() => { const c = document.querySelector('.menestrel .mn-vista'); if (!c) return null; const r = c.getBoundingClientRect(); return [Math.round(r.width), Math.round(r.height), Math.round(innerWidth - r.right), Math.round(innerHeight - r.bottom)]; })(), cedido: TRILHA.cedido })"
try:
    with sync_playwright() as p:
        nav = p.chromium.launch(args=["--autoplay-policy=no-user-gesture-required"])
        pg = nav.new_page(viewport={"width": 1560, "height": 900})
        pg.on("console", lambda m: erros.append(f"{m.type}: {m.text}") if m.type == "error" else None)
        pg.on("pageerror", lambda e: erros.append(f"pageerror: {e}"))
        pg.goto(f"http://127.0.0.1:{PORTA}/index.html")
        pg.wait_for_timeout(1500)
        pg.mouse.click(5, 5)
        pg.evaluate("""() => {
          const hs = [CRI.aleatorio(), CRI.aleatorio(), CRI.aleatorio()];
          hs.forEach((h, i) => { h.nome = ['Brenna Olho-Torto', 'Vasco Corvo-Branco', 'Fiora das Marés'][i]; });
          novoJogo(hs, { nome: 'Prévia do Menestrel' }); UI.tela = 'jogo'; G.cena = null; UI.render();
          const a = UI.acoesLocal().find(x => !x.bloq && !x.pessoal);
          if (a) ACOES.acao_local(a.chave);
        }""")
        for _ in range(30):
            pg.wait_for_timeout(1000)
            if pg.evaluate("() => MENESTREL.estado().tocando"): break
        pg.wait_for_timeout(2500)
        print("cena:", pg.evaluate(ESTADO))
        for f in pg.frames:
            if "youtube" in f.url:
                try:
                    print("  frame:", f.url[:90], f.evaluate("() => { const v = document.querySelector('video'); return { texto: document.body ? document.body.innerText.replace(/\\s+/g, ' ').slice(0, 80) : '', video: v ? { t: v.currentTime, pausado: v.paused, pronto: v.readyState } : null }; }"))
                except Exception as e:
                    print("  frame erro:", e)
        pg.screenshot(path=str(saida / "01_cena_menestrel.png"), full_page=False)
        pg.evaluate("() => { G.cena = null; UI.render(); BATALHA.iniciar({ inim: [['lobo', 2]], titulo: 'Prévia', fuga: true }); }")
        pg.wait_for_timeout(4000)
        print("combate:", pg.evaluate(ESTADO))
        pg.screenshot(path=str(saida / "02_combate_recolhido.png"), full_page=False)
        pg.evaluate("() => { G.combate = null; UI.render(); }")
        for _ in range(30):
            pg.wait_for_timeout(1000)
            if pg.evaluate("() => MENESTREL.estado().tocando"): break
        pg.wait_for_timeout(2500)
        print("depois:", pg.evaluate(ESTADO))
        pg.screenshot(path=str(saida / "03_depois_do_combate.png"), full_page=False)
        pg.close()
        nav.close()
finally:
    srv.terminate()
print("\n".join(erros) or "sem erros no console")
