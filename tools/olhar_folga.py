"""Confere que o que flutua no rodapé (Menestrel, controle de som, botão Mesa) não cobre botão:
a barra fixa de baixo abre folga e o fim da página deixa rolar a última linha para cima do botão Mesa.
Uso: py -3 tools/olhar_folga.py"""
import pathlib, subprocess, sys, time
from playwright.sync_api import sync_playwright
sys.stdout.reconfigure(encoding='utf-8', errors='replace')
raiz = pathlib.Path(__file__).resolve().parent.parent
saida = raiz / "tmp_olhar" / "folga"
saida.mkdir(parents=True, exist_ok=True)
PORTA = 8661
srv = subprocess.Popen([sys.executable, "-m", "http.server", str(PORTA), "--bind", "127.0.0.1"], cwd=str(raiz), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1.2)
falhas, erros = [], []
COBRE = """(selBotoes) => {
  const flut = ['.menestrel', '#trilha_flut', '.mesa-botao'].map(s => document.querySelector(s)).filter(e => e && getComputedStyle(e).display !== 'none' && getComputedStyle(e).visibility !== 'hidden');
  const rs = flut.map(e => [e.className || e.id, e.getBoundingClientRect()]);
  const out = [];
  for (const b of document.querySelectorAll(selBotoes)) {
    const r = b.getBoundingClientRect(); if (!r.width) continue;
    for (const [n, f] of rs) if (r.left < f.right && r.right > f.left && r.top < f.bottom && r.bottom > f.top) out.push((b.textContent || '').trim().slice(0, 30) + ' sob ' + String(n).slice(0, 20));
  }
  return out;
}"""
try:
    with sync_playwright() as p:
        nav = p.chromium.launch()
        for w, h in [(1440, 860), (1024, 700)]:
            pg = nav.new_page(viewport={"width": w, "height": h})
            pg.on("pageerror", lambda e: erros.append(str(e)[:160]))
            pg.goto(f"http://127.0.0.1:{PORTA}/index.html"); pg.wait_for_timeout(1400)
            pg.mouse.click(w // 2, 40); pg.wait_for_timeout(500)
            # tela do grupo, com o Menestrel aberto
            pg.evaluate("() => { UI.novosHerois = [CRI.aleatorio(), CRI.aleatorio()]; UI.tela = 'grupo_inicial'; UI.render(); }")
            pg.wait_for_timeout(2500)
            tem_mn = pg.evaluate("() => { const m = document.querySelector('.menestrel'); return !!(m && m.getBoundingClientRect().width > 150); }")
            cob = pg.evaluate(COBRE, ".rodape-fixo button, .cri-rodape button")
            print(f"{w}x{h} grupo: Menestrel aberto={tem_mn} · cobertos:", cob)
            if cob: falhas.append(f"{w}x{h} grupo: {cob}")
            sobre = pg.evaluate("""() => { const a = document.querySelector('#trilha_flut'), b = document.querySelector('.menestrel'); if (!a || !b) return null;
                if (getComputedStyle(a).display === 'none' || getComputedStyle(a).visibility === 'hidden') return false;
                const r = a.getBoundingClientRect(), s = b.getBoundingClientRect(); return r.left < s.right && r.right > s.left && r.top < s.bottom && r.bottom > s.top; }""")
            print(f"{w}x{h} grupo: controle de som em cima do player =", sobre)
            if sobre: falhas.append(f"{w}x{h}: o controle de som cobre o player do YouTube")
            pg.screenshot(path=str(saida / f"grupo_{w}.png"))
            # luta: a última ação pode rolar para cima do botão Mesa
            pg.evaluate("() => { const hs = [CRI.aleatorio(), CRI.aleatorio()]; novoJogo(hs, { nome: 'Prévia' }); UI.tela = 'jogo'; G.cena = null; UI.render(); BATALHA.iniciar({ inim: [['inquieto', 3], ['carnical', 2]], titulo: 'Teste' }); }")
            pg.wait_for_timeout(1500)
            pg.evaluate("() => window.scrollTo(0, document.documentElement.scrollHeight)"); pg.wait_for_timeout(400)
            cob2 = pg.evaluate(COBRE, ".cb-acoes button, .cb-painel button, section button")
            folga = pg.evaluate("() => getComputedStyle(document.body).getPropertyValue('--folga-fim')")
            print(f"{w}x{h} luta (rolada até o fim): folga-fim={folga} · cobertos:", cob2)
            if cob2: falhas.append(f"{w}x{h} luta: {cob2}")
            pg.screenshot(path=str(saida / f"luta_{w}.png"))
            pg.close()
        nav.close()
finally:
    srv.terminate()
if erros: print("erros:", erros[:5])
print("FALHAS:" if falhas else "OK — nada flutuante cobre botão", falhas if falhas else "")
sys.exit(1 if falhas else 0)
