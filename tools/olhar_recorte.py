"""Prévia e teste do recorte manual de fundo: cria um herói, envia uma foto, tira o fundo (varinha, laço, borracha,
desfazer), enquadra e guarda. Confere a saída (formato, transparência, tamanho) e tira capturas.
Uso: py -3 tools/olhar_recorte.py [imagem]"""
import pathlib, subprocess, sys, time
from playwright.sync_api import sync_playwright
sys.stdout.reconfigure(encoding='utf-8', errors='replace')
raiz = pathlib.Path(__file__).resolve().parent.parent
saida = raiz / "tmp_olhar" / "recorte"
saida.mkdir(parents=True, exist_ok=True)
foto = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else raiz / "assets" / "itens" / "n_calice_seiva.jpg"
PORTA = 8658
srv = subprocess.Popen([sys.executable, "-m", "http.server", str(PORTA), "--bind", "127.0.0.1"], cwd=str(raiz), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1.2)
erros, falhas = [], []
def ponto_img(pg, x, y):
    """coordenada da tela para o pixel (x, y) da imagem de trabalho"""
    return pg.evaluate("([x, y]) => { const s = RECORTE._estado(), r = s.cv.getBoundingClientRect(); return [r.left + x * r.width / s.W, r.top + y * r.height / s.H]; }", [x, y])
def transp(pg):
    return pg.evaluate("() => { const m = RECORTE._estado().mask; let n = 0; for (let i = 0; i < m.length; i++) if (m[i] < 128) n++; return Math.round(1000 * n / m.length) / 10; }")
try:
    with sync_playwright() as p:
        nav = p.chromium.launch()
        pg = nav.new_page(viewport={"width": 1440, "height": 900})
        pg.on("pageerror", lambda e: erros.append(str(e)[:200]))
        pg.on("console", lambda m: erros.append(m.text[:200] + " @ " + str(m.location)) if m.type == "error" else None)
        pg.goto(f"http://127.0.0.1:{PORTA}/index.html"); pg.wait_for_timeout(1500)
        pg.evaluate("() => { UI.criandoPara = 'grupo_inicial'; CRI.novo('grupo_inicial'); UI.tela = 'criacao'; UI.render(); }")
        pg.wait_for_timeout(400)
        pg.set_input_files('input[data-img-heroi="novo"]', str(foto))
        pg.wait_for_selector(".rc-fundo", timeout=8000); pg.wait_for_timeout(500)
        pg.screenshot(path=str(saida / "01_aberto.png"))
        W, H = pg.evaluate("() => [RECORTE._estado().W, RECORTE._estado().H]")
        print("área de trabalho:", W, "x", H)
        # varinha no canto: o fundo sai
        x, y = ponto_img(pg, 3, 3); pg.mouse.click(x, y); pg.wait_for_timeout(300)
        t1 = transp(pg); print("depois da varinha:", t1, "% saiu")
        if t1 < 5: falhas.append("a varinha no canto não tirou fundo")
        pg.screenshot(path=str(saida / "02_varinha.png"))
        # borracha num canto, depois desfazer
        pg.keyboard.press("e")
        a = ponto_img(pg, W * 0.45, H * 0.3); b = ponto_img(pg, W * 0.6, H * 0.45)
        pg.mouse.move(*a); pg.mouse.down(); pg.mouse.move(*b, steps=8); pg.mouse.up(); pg.wait_for_timeout(150)
        t2 = transp(pg); pg.keyboard.press("Control+z"); pg.wait_for_timeout(150); t3 = transp(pg)
        print("borracha:", t2, "% · depois do Ctrl+Z:", t3, "%")
        if not (t2 > t1 and abs(t3 - t1) < 0.05): falhas.append("borracha/desfazer não bateram")
        # laço tirando um pedaço do alto à direita
        pg.keyboard.press("l")
        pts = [ponto_img(pg, *q) for q in [(W * .55, H * .55), (W * .75, H * .55), (W * .75, H * .7), (W * .55, H * .7)]]
        pg.mouse.move(*pts[0]); pg.mouse.down()
        for q in pts[1:] + [pts[0]]: pg.mouse.move(*q, steps=6)
        pg.mouse.up(); pg.wait_for_timeout(200)
        t4 = transp(pg); print("depois do laço:", t4, "%")
        if t4 <= t1: falhas.append("o laço não tirou nada")
        # fantasma e vista escura, para a captura
        pg.click('input[data-rc-c="fantasma"]'); pg.click('[data-rc-v="escuro"] >> nth=0'); pg.wait_for_timeout(200)
        pg.screenshot(path=str(saida / "03_laco_fantasma.png"))
        pg.click('input[data-rc-c="fantasma"]')
        # enquadrar
        pg.click('button[data-rc="seguir"]'); pg.wait_for_timeout(400)
        pg.screenshot(path=str(saida / "04_enquadrar.png"))
        q = pg.evaluate("() => { const r = RECORTE._estado().qcv.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }")
        e0 = pg.evaluate("() => Object.assign({}, RECORTE._estado().enq)")
        pg.mouse.move(*q); pg.mouse.down(); pg.mouse.move(q[0] + 40, q[1] - 30, steps=6); pg.mouse.up()
        e1 = pg.evaluate("() => Object.assign({}, RECORTE._estado().enq)")
        if not (e1["ox"] > e0["ox"] and e1["oy"] < e0["oy"]): falhas.append("arrastar no enquadramento não moveu")
        pg.click('button[data-rc="ajustar"]')
        pg.click('button[data-rc="guardar"]'); pg.wait_for_timeout(500)
        if pg.evaluate("() => !!document.querySelector('.rc-fundo')"): falhas.append("o editor não fechou ao guardar")
        info = pg.evaluate("""() => new Promise(ok => { const u = CRI.st.h.imagem || ''; const img = new Image(); img.onload = () => {
            const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const x = c.getContext('2d'); x.drawImage(img, 0, 0);
            const d = x.getImageData(0, 0, c.width, c.height).data; let t = 0; for (let i = 3; i < d.length; i += 4) if (d[i] < 128) t++;
            ok({ tipo: u.slice(5, u.indexOf(';')), bytes: Math.floor((u.length - u.indexOf(',') - 1) * 3 / 4), w: img.width, h: img.height, transp: Math.round(1000 * t / (d.length / 4)) / 10,
                 save: IMAGEM_OK.test(u), botao: !!document.querySelector('[data-rc-recortar="novo"]') }); }; img.onerror = () => ok({ erro: 'não abriu', tipo: u.slice(0, 30) }); img.src = u; })""")
        print("guardada:", info)
        if info.get("tipo") not in ("image/webp", "image/png"): falhas.append("a imagem recortada não saiu com transparência")
        if not info.get("save"): falhas.append("a imagem não passa na validação do save")
        if (info.get("bytes") or 1e9) > 450000: falhas.append("a imagem passou de 450 KB")
        if not info.get("transp"): falhas.append("a imagem guardada não tem pixels transparentes")
        if not info.get("botao"): falhas.append("o botão Retocar o recorte não apareceu")
        pg.screenshot(path=str(saida / "05_criacao_com_imagem.png"))
        # retocar: reabre com a foto inteira desta aba, a máscara de antes e o mesmo enquadramento
        pg.click('[data-rc-recortar="novo"]'); pg.wait_for_selector(".rc-fundo", timeout=5000); pg.wait_for_timeout(300)
        t5 = transp(pg); W2 = pg.evaluate("() => RECORTE._estado().W")
        print("retocar: área", W2, "· saiu", t5, "%")
        if W2 != W or abs(t5 - t4) > 0.05: falhas.append("retocar não voltou à foto inteira com a máscara de antes")
        # Esc duas vezes fecha sem guardar (o primeiro só avisa, se mexeu)
        x, y = ponto_img(pg, W * .5, H * .5); pg.keyboard.press("v"); pg.keyboard.down("Alt"); pg.mouse.click(x, y); pg.keyboard.up("Alt"); pg.wait_for_timeout(150)
        pg.keyboard.press("Escape"); aberto1 = pg.evaluate("() => !!document.querySelector('.rc-fundo')")
        pg.keyboard.press("Escape"); aberto2 = pg.evaluate("() => !!document.querySelector('.rc-fundo')")
        print("Esc: depois do 1.º", aberto1, "· depois do 2.º", aberto2)
        if not (aberto1 and not aberto2): falhas.append("Esc não seguiu a regra avisa-e-fecha")
        # tela estreita (celular): o painel vai para baixo e nada some
        pg.set_viewport_size({"width": 420, "height": 860})
        pg.set_input_files('input[data-img-heroi="novo"]', str(foto)); pg.wait_for_selector(".rc-fundo", timeout=8000); pg.wait_for_timeout(500)
        pg.screenshot(path=str(saida / "06_estreito.png"))
        vis = pg.evaluate("""() => { const j = document.querySelector('.rc-janela').getBoundingClientRect(), b = document.querySelector('.rc-fundo button[data-rc="seguir"]').getBoundingClientRect(),
            m = document.querySelector('.menestrel'), mr = m && m.offsetParent ? m.getBoundingClientRect() : null, a = document.querySelector('.rc-area').getBoundingClientRect();
            return { cabe: b.bottom <= innerHeight && b.right <= innerWidth, area: Math.round(a.height), sobre: !!(mr && mr.top < j.bottom - 1 && mr.left < j.right && mr.right > j.left) }; }""")
        print("tela estreita:", vis)
        if not vis["cabe"]: falhas.append("na tela estreita o botão Enquadrar sai da tela")
        if vis["sobre"]: falhas.append("na tela estreita o Menestrel cobre o editor")
        if vis["area"] < 150: falhas.append("na tela estreita a área da imagem ficou pequena demais")
        pg.click('.rc-pe button[data-rc="cancelar"]'); pg.wait_for_timeout(200)
        nav.close()
finally:
    srv.terminate()
if erros: print("erros no console:", erros[:6])
print("FALHAS:" if falhas else "OK — recorte conferido", falhas if falhas else "")
sys.exit(1 if falhas or erros else 0)
