"""Confere se um vídeo do YouTube toca no player embutido (o Menestrel), a partir de uma origem http local.
Uso: py -3 tools/olhar_embed.py <id_do_video> [segundo_inicial]"""
import pathlib, subprocess, sys, time
from playwright.sync_api import sync_playwright
sys.stdout.reconfigure(encoding='utf-8', errors='replace')
raiz = pathlib.Path(__file__).resolve().parent.parent
vid = sys.argv[1]
ini = int(sys.argv[2]) if len(sys.argv) > 2 else 0
pasta = raiz / "tmp_olhar" / "embed"
pasta.mkdir(parents=True, exist_ok=True)
(pasta / "embed.html").write_text(f"""<!doctype html><meta charset="utf-8"><body style="margin:0;background:#111">
<iframe id="f" width="200" height="200" allow="autoplay; encrypted-media" src="https://www.youtube.com/embed/{vid}?autoplay=1&mute=1&controls=0&playsinline=1&start={ini}&origin=http://127.0.0.1:8657"></iframe>""", encoding="utf-8")
PORTA = 8657
srv = subprocess.Popen([sys.executable, "-m", "http.server", str(PORTA), "--bind", "127.0.0.1"], cwd=str(pasta), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1.0)
try:
    with sync_playwright() as p:
        nav = p.chromium.launch(args=["--autoplay-policy=no-user-gesture-required"])
        pg = nav.new_page(viewport={"width": 400, "height": 300})
        pg.goto(f"http://127.0.0.1:{PORTA}/embed.html")
        estado = None
        for _ in range(25):
            pg.wait_for_timeout(1000)
            fr = next((f for f in pg.frames if "/embed/" in f.url), None)
            if not fr:
                continue
            try:
                estado = fr.evaluate("""() => { const v = document.querySelector('video'); const t = document.body.innerText || '';
                  return { bloqueado: /não está disponível|unavailable|indisponível|não pode ser reproduzido/i.test(t), texto: t.slice(0, 160),
                           tempo: v ? Math.round(v.currentTime * 10) / 10 : null, pronto: v ? v.readyState : null, parado: v ? v.paused : null }; }""")
            except Exception as e:
                estado = {"erro": str(e)[:120]}
                continue
            if estado.get("bloqueado") or (estado.get("tempo") or 0) > ini + 2:
                break
        pg.screenshot(path=str(pasta / f"{vid}.png"))
        print("estado:", estado)
        if estado and estado.get("bloqueado"):
            print("BLOQUEADO para embed")
        elif estado and (estado.get("tempo") or 0) > ini + 1:
            print("TOCA no embed (avançou de", ini, "para", estado.get("tempo"), "s)")
        else:
            print("INCERTO (não avançou no headless)")
        nav.close()
finally:
    srv.terminate()
