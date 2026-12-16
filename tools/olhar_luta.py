"""Prévia de luta cheia (a da Galeria dos Ossos com 6 heróis + 1 aliado): confere que ninguém fica em cima de ninguém.
Uso: py -3 tools/olhar_luta.py"""
import json, pathlib, subprocess, sys, time
from playwright.sync_api import sync_playwright
sys.stdout.reconfigure(encoding='utf-8', errors='replace')

raiz = pathlib.Path(__file__).resolve().parent.parent
saida = raiz / "tmp_olhar" / "luta"
saida.mkdir(parents=True, exist_ok=True)
PORTA = 8653
srv = subprocess.Popen([sys.executable, "-m", "http.server", str(PORTA), "--bind", "127.0.0.1"], cwd=str(raiz), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1.2)
erros = []
FOTO = next((raiz / "assets" / "acervo" / "retratos").glob("*.jpg")).name
SOBRE = """() => {
  const figs = [...document.querySelectorAll('.palco-campo .fig')].filter(f => !f.classList.contains('caido'));
  const caixa = el => el.getBoundingClientRect();
  const corpo = f => { const i = f.querySelector('.fig-corpo img') || f.querySelector('.fig-corpo'); return caixa(i); };
  const nome = f => { const n = f.querySelector('.fig-nome'); return n ? caixa(n) : null; };
  const inter = (a, b) => Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left)) * Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
  const out = { nomes: [], corpos: [], n: figs.length };
  for (let i = 0; i < figs.length; i++) for (let j = i + 1; j < figs.length; j++) {
    const a = figs[i], b = figs[j];
    const na = nome(a), nb = nome(b);
    if (na && nb && inter(na, nb) > 4) out.nomes.push(a.title.split(' · ')[0] + ' x ' + b.title.split(' · ')[0]);
    /* nome de um tapado pelo corpo do outro que está na frente (z maior) */
    const z = (f, sel) => { const e = f.querySelector(sel); return e ? (+getComputedStyle(e).zIndex || 0) : 0; };
    if (na && z(b, '.fig-corpo') >= z(a, '.fig-hud') && inter(na, corpo(b)) > 30) out.nomes.push(a.title.split(' · ')[0] + ' tapado por ' + b.title.split(' · ')[0]);
    if (nb && z(a, '.fig-corpo') >= z(b, '.fig-hud') && inter(nb, corpo(a)) > 30) out.nomes.push(b.title.split(' · ')[0] + ' tapado por ' + a.title.split(' · ')[0]);
    out.srcs = out.srcs || {}; const s = (a.querySelector('.fig-corpo img') || {}).src || ''; out.srcs[s.split('/').pop()] = (out.srcs[s.split('/').pop()] || 0) + (i === 0 ? 0 : 0);
    const ca = corpo(a), cb = corpo(b), menor = Math.min(ca.width * ca.height, cb.width * cb.height) || 1;
    const mesmaFila = a.classList.contains('tras') === b.classList.contains('tras');
    const fr = inter(ca, cb) / menor;
    if ((mesmaFila && fr > 0.04) || fr > 0.5) out.corpos.push(a.title.split(' · ')[0] + ' x ' + b.title.split(' · ')[0] + ' ' + Math.round(fr * 100) + '%');
  }
  out.repetidas = Object.entries(figs.filter(f => f.classList.contains('inim') || !f.classList.contains('contraluz')).reduce((m, f) => { const s = ((f.querySelector('.fig-corpo img') || {}).src || '').split('/').pop(); if (s && !/^data:/.test(s)) m[s] = (m[s] || 0) + 1; return m; }, {})).filter(([, n]) => n > 1).map(([s, n]) => s.slice(0, 30) + ' x' + n);
  delete out.srcs;
  return out;
}"""
try:
    with sync_playwright() as p:
        nav = p.chromium.launch()
        LUTAS = {"ossos": "[['inquieto', 2], ['esqueleto', 2]]", "estrada": "[['bandido', 3], ['lobo', 2]]"}
        luta = sys.argv[1] if len(sys.argv) > 1 and sys.argv[1] in LUTAS else "ossos"
        for nome, vw, vh in (("1920", 1920, 1040), ("1366", 1366, 700)):
            nome = luta + "_" + nome
            pg = nav.new_page(viewport={"width": vw, "height": vh})
            pg.on("console", lambda m: erros.append(f"{m.type}: {m.text}") if m.type == "error" else None)
            pg.on("pageerror", lambda e: erros.append(f"pageerror: {e}"))
            pg.goto(f"http://127.0.0.1:{PORTA}/index.html")
            pg.wait_for_timeout(1200)
            pg.evaluate("""(foto) => {
              const nomes = ['Ulla Lâmina-Velha', 'Kael Cinzento', 'Kogos O Implacável', 'Joana Olho-Torto', 'Rurik Corvo-Branco', 'Capitão do Vau'];
              const hs = nomes.map(() => CRI.aleatorio());
              hs.forEach((h, i) => { h.nome = nomes[i]; });
              hs[2].imagem = 'assets/acervo/retratos/' + foto;
              novoJogo(hs, { nome: 'Prévia da luta' }); UI.tela = 'jogo'; G.cena = null; UI.render();
              const ali = Object.keys(BEST).find(k => BEST[k].tipo === 'humanoide' && !BEST[k].chefe && /guarda|soldado|bandido|mercen|acolito/.test(k)) || Object.keys(BEST).find(k => BEST[k].tipo === 'humanoide' && !BEST[k].chefe);
              BATALHA.iniciar({ inim: INIM, titulo: 'Prévia', fuga: true, aliados: [ali] });
            }""".replace("INIM", LUTAS[luta]), FOTO)
            pg.wait_for_timeout(9000)
            pg.screenshot(path=str(saida / f"luta_{nome}.png"), full_page=False)
            print(nome, json.dumps(pg.evaluate(SOBRE), ensure_ascii=False))
            pg.close()
        nav.close()
finally:
    srv.terminate()
print("\n".join(erros[:8]) or "sem erros no console")
