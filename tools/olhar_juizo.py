"""Prévia do fim (o Juízo): o Retorno, a Trombeta, o Leão, o Juízo, o mundo novo e a tela do final, com as pinturas
grandes no fundo da cena. Servidor local (para a capa e o vídeo do Seraphim). Fotos em tmp_olhar/juizo/.
Uso: py -3 -I tools/olhar_juizo.py"""
import pathlib, subprocess, sys, time
from playwright.sync_api import sync_playwright

raiz = pathlib.Path(__file__).resolve().parent.parent
saida = raiz / "tmp_olhar" / "juizo"
saida.mkdir(parents=True, exist_ok=True)
PORTA = 8651
srv = subprocess.Popen([sys.executable, "-m", "http.server", str(PORTA), "--bind", "127.0.0.1"], cwd=str(raiz), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1.2)
erros = []
PREPARO = """() => {
  const hs = [CRI.aleatorio(), CRI.aleatorio(), CRI.aleatorio(), CRI.aleatorio()];
  hs.forEach((h, i) => { h.nome = ['Brenna Olho-Torto', 'Vasco Corvo-Branco', 'Fiora das Marés', 'Ilda Sem-Prego'][i]; });
  novoJogo(hs, { nome: 'Prévia do Juízo' }); H.grupo().forEach(h => autoNivel(h, 10));
  hs[0].trevas = 0; hs[1].trevas = 4; hs[2].trevas = 7; hs[2].jzPico = 9; hs[3].trevas = 8;
  for (const k of Object.keys(G.imperadores)) G.imperadores[k] = 'morto';
  Object.assign(G.flags, { ser_desceu: true, ser_fim: true, ser_venceu: true, guia_conhecida: true, guia_revelada: true, guia_mao: true, mr_tito_conhecido: true, mr_tito_morto: true, ser_regra: true, ser_hadrim_livre: true, ser_misericordia: true, ser_quebrada_antro: true });
  G.visitados = { vau_lapides: 9, oasis_vazios: 5, cemiterio_velho: 4, minas_durn: 3 };
  G.local = 'ser_pulpito'; UI.tela = 'jogo'; UI.aba = 'local';
}"""
FOTOS = [
    ("01_retorno", "jz_retorno.ini", 6000),
    ("02_trombeta", "jz_trombeta.ini", 3500),
    ("03_leao", "jz_leao.luta", 3500),
    ("04_juizo", "jz_juizo.herois", 3500),
    ("05_mundo_novo", "ser_epilogo.luz", 3500),
]
try:
    with sync_playwright() as p:
        nav = p.chromium.launch(args=["--autoplay-policy=no-user-gesture-required"])
        pg = nav.new_page(viewport={"width": 1440, "height": 900})
        pg.on("console", lambda m: erros.append(f"{m.type}: {m.text}") if m.type == "error" else None)
        pg.on("pageerror", lambda e: erros.append(f"pageerror: {e}"))
        pg.goto(f"http://127.0.0.1:{PORTA}/index.html")
        pg.wait_for_timeout(1500)
        pg.evaluate(PREPARO)
        for nome, ref, espera in FOTOS:
            pg.evaluate("ref => { UI.modais = []; CENA.abrir(ref); UI.render(); window.scrollTo(0, 0); }", ref)
            pg.wait_for_timeout(espera)
            pg.screenshot(path=str(saida / (nome + ".png")), full_page=False)
            info = pg.evaluate("""() => { const a = document.querySelector('section.cena .amb.amb-faixa'); const pl = a && a.querySelector('.amb-pintura');
              return { cena: G.cena && (G.cena.id + '.' + G.cena.no), montado: a && a.dataset.montado, pintura: pl ? (pl.style.backgroundImage || '').slice(0, 70) : null,
                credito: a && a.querySelector('.amb-cred') ? a.querySelector('.amb-cred').textContent : null, altura: a ? Math.round(a.getBoundingClientRect().height) : 0,
                video: !!document.querySelector('.palco-video iframe') && document.querySelector('.palco-video').style.display !== 'none', ops: CENA.opcoes().length }; }""")
            print(nome, info)
        # a tela do final
        pg.evaluate("() => { const no = C.cenas.ser_epilogo.nos.luz; const i = no.op.findIndex(o => o.t === 'Entrar no mundo novo'); CENA.escolher(i); }")
        pg.wait_for_timeout(3500)
        pg.screenshot(path=str(saida / "06_final.png"), full_page=False)
        print("06_final", pg.evaluate("() => ({ tela: UI.tela, final: G.final, arte: !!document.querySelector('.jz-final-arte .amb-pintura'), juizo: /diante do le/i.test(document.body.innerText) })"))
        pg.close()
        nav.close()
finally:
    srv.terminate()
print("\n".join(erros) or "sem erros no console")
