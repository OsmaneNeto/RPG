"""Mesa online de verdade: WebRTC com sinalização pelo ntfy.sh, entre dois navegadores separados (dois perfis, como
duas casas). Precisa de internet. Abre a mesa, entra com o código, aprova, espera o canal abrir e mede a ligação
(RTT do ping, getStats: direta ou por TURN, tipo dos candidatos). Diz onde parou se a rede bloquear.
Uso: py -3 tools/teste_mesa_webrtc.py"""
import pathlib, subprocess, sys, time
from playwright.sync_api import sync_playwright

sys.stdout.reconfigure(encoding="utf-8", errors="replace")
raiz = pathlib.Path(__file__).resolve().parent.parent
saida = raiz / "tmp_olhar" / "mesa_online"
saida.mkdir(parents=True, exist_ok=True)
PORTA = 8664
URL = f"http://127.0.0.1:{PORTA}/index.html"
falhas = []
srv = subprocess.Popen([sys.executable, "-m", "http.server", str(PORTA), "--bind", "127.0.0.1"], cwd=str(raiz), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1.2)
ESTADO = "() => ({ papel: REDE_MESA.papel(), conectado: REDE_MESA.S.conectado, estado: REDE_MESA.S.estado, avisos: REDE_MESA.S.avisos.slice(-4), pendentes: REDE_MESA.S.pendentes ? REDE_MESA.S.pendentes.size : 0 })"


def esperar(pg, cond, s):
    fim = time.time() + s
    while time.time() < fim:
        if pg.evaluate(cond):
            return True
        pg.wait_for_timeout(500)
    return False


try:
    with sync_playwright() as p:
        nav = p.chromium.launch()
        A = nav.new_context(viewport={"width": 1100, "height": 760}).new_page()
        B = nav.new_context(viewport={"width": 1100, "height": 760}).new_page()
        erros = {"A": [], "B": []}
        for n, pg in (("A", A), ("B", B)):
            pg.on("console", lambda m, n=n: erros[n].append(m.text[:200]) if m.type == "error" else None)
            pg.on("pageerror", lambda e, n=n: erros[n].append("pageerror: " + str(e)[:200]))
        t0 = time.time()
        A.goto(URL)
        A.wait_for_timeout(1500)
        A.click("button[data-a=rede_painel]")
        A.fill("#rede_nome", "Ana")
        A.select_option("#rede_tipo", "webrtc")
        A.click("button[data-a=rede_abrir]")
        A.wait_for_selector(".rede-codigo", timeout=30000)
        codigo = A.inner_text(".rede-codigo").strip()
        print(f"mesa aberta em {time.time() - t0:.1f} s; código com {len(codigo.split('-'))} partes")
        B.goto(URL + "#mesa=" + codigo)
        B.wait_for_timeout(1500)
        B.fill("#rede_nome", "Bia")
        B.select_option("#rede_tipo", "webrtc")
        t1 = time.time()
        B.click("button[data-a=rede_entrar]")
        if not esperar(A, "() => REDE_MESA.S.pendentes.size > 0", 100):
            falhas.append("o pedido de entrada não chegou pelo WebRTC")
            print("A:", A.evaluate(ESTADO))
            print("B:", B.evaluate(ESTADO))
        else:
            print(f"canal WebRTC aberto e pedido de entrada recebido em {time.time() - t1:.1f} s (sinalização pelo ntfy.sh, cifrada)")
            A.click("button[data-a=rede_aprovar]")
            if not esperar(B, "() => REDE_MESA.S.conectado", 30):
                falhas.append("aprovada, mas o espelho não ficou conectado")
            else:
                A.wait_for_timeout(9000)
                med = A.evaluate("() => { const a = [...REDE_MESA.S.assentos.values()].find(x => !x.anfitriao); return { medidas: a.medidas, stats: a.stats, sinal: a.sinal }; }")
                print("medidas no anfitrião:", med)
                print("medidas no espelho:", B.evaluate("() => ({ medidas: REDE_MESA.S.medidas, stats: REDE_MESA.S.stats })"))
                if not (med.get("medidas") and med["medidas"].get("rtt") is not None):
                    falhas.append("sem RTT medido")
                st = med.get("stats") or {}
                if st:
                    print(f"ligação: {st.get('via')} · candidatos {st.get('local')} → {st.get('remoto')} · protocolo {st.get('protocolo')}")
                A.screenshot(path=str(saida / "webrtc_anfitria.png"))
                B.screenshot(path=str(saida / "webrtc_espelho.png"))
        for n in ("A", "B"):
            if erros[n]:
                print(n, "erros de console:", erros[n][:4])
        nav.close()
finally:
    srv.terminate()
print("FALHOU: " + "; ".join(falhas) if falhas else "OK — mesa online por WebRTC + ntfy.sh funcionou nesta rede")
sys.exit(1 if falhas else 0)
