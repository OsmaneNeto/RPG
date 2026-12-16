"""Prévia e teste do arrastar: o controle de som (título) e o Menestrel (jogo) mudam de lugar, ficam na tela e lembram a posição.
Uso: py -3 tools/olhar_arrastar.py"""
import json, pathlib, subprocess, sys, time
from playwright.sync_api import sync_playwright
sys.stdout.reconfigure(encoding='utf-8', errors='replace')
raiz = pathlib.Path(__file__).resolve().parent.parent
saida = raiz / "tmp_olhar" / "arrastar"
saida.mkdir(parents=True, exist_ok=True)
PORTA = 8656
srv = subprocess.Popen([sys.executable, "-m", "http.server", str(PORTA), "--bind", "127.0.0.1"], cwd=str(raiz), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1.2)
erros, falhas = [], []
def caixa(pg, sel):
    return pg.evaluate("(s) => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)]; }", sel)
def arrastar(pg, sel_alca, dx, dy):
    b = pg.evaluate("(s) => { const e = document.querySelector(s); const r = e.getBoundingClientRect(); return [r.left + 6, r.top + r.height / 2]; }", sel_alca)
    pg.mouse.move(b[0], b[1]); pg.mouse.down(); pg.mouse.move(b[0] + dx / 2, b[1] + dy / 2, steps=5); pg.mouse.move(b[0] + dx, b[1] + dy, steps=5); pg.mouse.up()
try:
    with sync_playwright() as p:
        nav = p.chromium.launch()
        pg = nav.new_page(viewport={"width": 1440, "height": 860})
        pg.on("pageerror", lambda e: erros.append(str(e)[:160]))
        pg.goto(f"http://127.0.0.1:{PORTA}/index.html"); pg.wait_for_timeout(1500)
        pg.mouse.click(700, 820); pg.wait_for_timeout(600)
        antes = caixa(pg, '#trilha_flut')
        arrastar(pg, '#trilha_flut .arr-pontos', -1100, -700)
        depois = caixa(pg, '#trilha_flut')
        print("som (título): antes", antes, "depois", depois)
        if not depois or depois[0] > 200 or depois[1] > 200: falhas.append("o controle de som não foi para o alto à esquerda")
        if depois and (depois[0] < 0 or depois[1] < 0): falhas.append("saiu da tela")
        pg.screenshot(path=str(saida / "01_som_movido.png"))
        pg.reload(); pg.wait_for_timeout(1500); pg.mouse.click(700, 820); pg.wait_for_timeout(600)
        lembrou = caixa(pg, '#trilha_flut')
        print("som depois de recarregar:", lembrou)
        if not lembrou or abs(lembrou[0] - depois[0]) > 3 or abs(lembrou[1] - depois[1]) > 3: falhas.append("não lembrou a posição")
        # o Menestrel no jogo
        pg.evaluate("""() => { const hs = [CRI.aleatorio(), CRI.aleatorio()]; novoJogo(hs, { nome: 'Prévia' }); UI.tela = 'jogo'; G.cena = null; UI.render(); }""")
        pg.wait_for_timeout(2500)
        m0 = caixa(pg, '.menestrel')
        arrastar(pg, '.menestrel .mn-barra', -1150, -560)
        m1 = caixa(pg, '.menestrel')
        print("Menestrel: antes", m0, "depois", m1, "| classes do corpo:", pg.evaluate("() => document.body.className"))
        if not m1 or m1[0] > 300: falhas.append("o Menestrel não foi para a esquerda")
        pg.evaluate("() => UI.modal({ t: 'Teste', html: () => '<p>janela de teste</p>' })"); pg.wait_for_timeout(500)
        pad = pg.evaluate("() => { const f = document.querySelector('.fundo-modal'); return f ? getComputedStyle(f).paddingLeft : null; }")
        print("janela com o player à esquerda, padding-left:", pad)
        if pad != "236px": falhas.append("a janela não abriu espaço à esquerda")
        pg.screenshot(path=str(saida / "02_menestrel_movido_janela.png"))
        pg.evaluate("() => { const e = document.querySelector('.menestrel .mn-barra'); e.dispatchEvent(new MouseEvent('dblclick', { bubbles: true })); }"); pg.wait_for_timeout(300)
        m2 = caixa(pg, '.menestrel')
        print("depois do duplo clique (volta ao canto):", m2)
        if not m2 or m2[0] < 1000: falhas.append("o duplo clique não devolveu ao canto")
        nav.close()
finally:
    srv.terminate()
print("erros de página:", erros[:5] or "nenhum")
print("FALHAS: " + "; ".join(falhas) if falhas else "OK — arrastar conferido")
