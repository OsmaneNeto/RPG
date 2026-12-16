"""Olha os fundos pintados (js/fundos.js) com Playwright: grade, imagens em tamanho real e tempo médio.

Uso:
  py -3 tools/olhar_fundos.py grade [tipos] [horas] [regs]   -> tmp_olhar/fundos/grade*.png
  py -3 tools/olhar_fundos.py salvar reg:tipo:hora[:semente[:bioma[:estrato[:variante]]]] ...  -> tmp_olhar/fundos/<reg>_<tipo>_<hora>.jpg
  py -3 tools/olhar_fundos.py estratos [estratos|v:<estrato>] [regs] [tipo] [hora] -> grade estrato x reino
  py -3 tools/olhar_fundos.py tempo [n]                       -> tempo médio por imagem (sem cache)
  py -3 tools/olhar_fundos.py banner reg:tipo:hora            -> como fica na cena, com texto por cima
"""
import base64, json, pathlib, sys
from playwright.sync_api import sync_playwright

raiz = pathlib.Path(__file__).resolve().parent.parent
saida = raiz / "tmp_olhar" / "fundos"
saida.mkdir(parents=True, exist_ok=True)
pagina = (raiz / "tools" / "teste_fundos.html").as_uri()
erros = []


def abrir(p, query="", largura=1500):
    nav = p.chromium.launch()
    pg = nav.new_page(viewport={"width": largura, "height": 1000})
    pg.on("console", lambda m: erros.append(f"{m.type}: {m.text}") if m.type in ("error", "warning") else None)
    pg.on("pageerror", lambda e: erros.append(f"pageerror: {e}"))
    pg.goto(pagina + query)
    return nav, pg


def grade(p, args):
    tipos = args[0] if len(args) > 0 else ""
    horas = args[1] if len(args) > 1 else ""
    regs = args[2] if len(args) > 2 else ""
    query = "?" + "&".join(f"{k}={v}" for k, v in (("tipos", tipos), ("horas", horas), ("regs", regs)) if v)
    nav, pg = abrir(p, query, 2600)
    pg.wait_for_function("window.FIM === true", timeout=180000)
    nome = "grade_" + (tipos.replace(",", "-") or "padrao") + ("_" + horas.replace(",", "-") if horas else "") + ".png"
    pg.screenshot(path=str(saida / nome), full_page=True)
    print(pg.inner_text("#resumo"))
    print("Grade em", saida / nome)
    nav.close()


def biomas(p, args):
    """grade região × bioma (tipos e horas opcionais): py -3 tools/olhar_fundos.py biomas estrada,campo noite,dia [regs]"""
    tipos = args[0] if len(args) > 0 else "estrada"
    horas = args[1] if len(args) > 1 else "dia,noite,crepusculo,amanhecer"
    regs = args[2] if len(args) > 2 else ""
    query = f"?biomas=1&tipos={tipos}&horas={horas}" + (f"&regs={regs}" if regs else "")
    nav, pg = abrir(p, query, 1700)
    pg.wait_for_function("window.FIM === true", timeout=400000)
    nome = "biomas_" + tipos.replace(",", "-") + ("_" + regs.replace(",", "-") if regs else "") + ".png"
    pg.screenshot(path=str(saida / nome), full_page=True)
    print(pg.inner_text("#resumo"))
    print("Grade em", saida / nome)
    nav.close()


def estratos(p, args):
    """grade estrato x reino: py -3 tools/olhar_fundos.py estratos [estratos] [regs] [tipo] [hora]
    (estratos separados por virgula; com 'v:<estrato>' a grade e de variantes daquele estrato)"""
    est = args[0] if len(args) > 0 and args[0] != "-" else ""
    regs = args[1] if len(args) > 1 and args[1] != "-" else "durnhal,terra_magra,sahrim,cinzal,aelvarin,planicie_rubra,mares_cinzentas,ermo_branco,brumafunda,limiar"
    tipo = args[2] if len(args) > 2 else "cidade"
    hora = args[3] if len(args) > 3 else ""
    if est.startswith("v:"):
        query = f"?variantes={est[2:]}&regs={regs}&tipo={tipo}" + (f"&hora={hora}" if hora else "")
        nome = f"variantes_{est[2:]}_{tipo}.png"
    else:
        query = f"?estratos=1&regs={regs}&tipo={tipo}" + (f"&estr={est}" if est else "") + (f"&hora={hora}" if hora else "")
        nome = f"estratos_{(est or 'todos').replace(',', '-')}_{tipo}.png"
    nav, pg = abrir(p, query, 2200)
    pg.wait_for_function("window.FIM === true", timeout=400000)
    pg.screenshot(path=str(saida / nome), full_page=True)
    print(pg.inner_text("#resumo"))
    print("Grade em", saida / nome)
    nav.close()


def salvar(p, args):
    nav, pg = abrir(p, "?tipos=estrada&horas=dia&regs=limiar")
    for a in args:
        partes = a.split(":")
        reg, tipo, hora = partes[0], partes[1], partes[2]
        sem = partes[3] if len(partes) > 3 else "teste"
        bioma = partes[4] if len(partes) > 4 else None
        estrato = partes[5] if len(partes) > 5 else None
        variante = partes[6] if len(partes) > 6 else None
        o = {"reg": reg, "tipo": tipo, "hora": hora, "semente": sem}
        if bioma:
            o["bioma"] = bioma
        if estrato:
            o["estrato"] = estrato
        if variante:
            o["variante"] = variante
        url = pg.evaluate("o => FUNDOS.url(o)", o)
        if not url:
            print("vazio:", a)
            continue
        dados = base64.b64decode(url.split(",", 1)[1])
        extra = "".join("_" + x for x in (bioma, estrato, variante) if x)
        arq = saida / f"{reg}_{tipo}_{hora}{'_' + sem if sem != 'teste' else ''}{extra}.jpg"
        arq.write_bytes(dados)
        print(arq, f"{len(dados) // 1024} KB")
    nav.close()


def tempo(p, args):
    n = int(args[0]) if args else 60
    nav, pg = abrir(p, "?tipos=estrada&horas=dia&regs=limiar")
    pg.wait_for_function("window.FIM === true", timeout=60000)
    r = pg.evaluate("""n => {
      const regs = Object.keys(REGIOES), t = [];
      for (let i = 0; i < n; i++) {
        FUNDOS.limpar();
        const o = { reg: regs[i % regs.length], tipo: FUNDOS.tipos[i % FUNDOS.tipos.length], hora: FUNDOS.horas[i % 4], semente: 'tempo' + i };
        const t0 = performance.now(); const u = FUNDOS.url(o); t.push([performance.now() - t0, o.reg, o.tipo, o.hora, u.length]);
      }
      const ms = t.map(x => x[0]); ms.sort((a, b) => a - b);
      /* cache: segunda chamada com a mesma chave */
      const o = { reg: 'brumafunda', tipo: 'estrada', hora: 'noite', semente: 'cache' };
      FUNDOS.url(o); const t1 = performance.now(); const a = FUNDOS.url(o); const tc = performance.now() - t1;
      const b = (FUNDOS.limpar(), FUNDOS.url(o));
      return { media: ms.reduce((s, x) => s + x, 0) / ms.length, mediana: ms[ms.length >> 1], p90: ms[Math.floor(ms.length * 0.9)], max: ms[ms.length - 1],
               piores: t.sort((x, y) => y[0] - x[0]).slice(0, 6), kb: t.reduce((s, x) => s + x[4], 0) / t.length / 1024, cache: tc, deterministico: a === b };
    }""", n)
    print(json.dumps(r, ensure_ascii=False, indent=1))
    nav.close()


def perfil(p, args):
    """tempo inclusivo por função de FUNDOS (embrulha cada método)"""
    n = int(args[0]) if args else 48
    nav, pg = abrir(p, "?tipos=estrada&horas=dia&regs=limiar")
    pg.wait_for_function("window.FIM === true", timeout=60000)
    r = pg.evaluate("""n => {
      const acc = {};
      for (const k of Object.keys(FUNDOS)) {
        const f = FUNDOS[k];
        if (typeof f !== 'function' || ['url', 'pintar', 'tela', 'css', 'mix', 'mul', 'rgb', 'lim', 'linha'].includes(k)) continue;
        FUNDOS[k] = function () { const t0 = performance.now(); try { return f.apply(this, arguments); } finally { acc[k] = (acc[k] || 0) + performance.now() - t0; } };
      }
      const proto = HTMLCanvasElement.prototype, td = proto.toDataURL;
      proto.toDataURL = function () { const t0 = performance.now(); try { return td.apply(this, arguments); } finally { acc.toDataURL = (acc.toDataURL || 0) + performance.now() - t0; } };
      const regs = Object.keys(REGIOES); const t0 = performance.now();
      for (let i = 0; i < n; i++) { FUNDOS.limpar(); FUNDOS.url({ reg: regs[i % regs.length], tipo: FUNDOS.tipos[i % FUNDOS.tipos.length], hora: FUNDOS.horas[i % 4], semente: 'p' + i }); }
      const tot = performance.now() - t0;
      return { media: tot / n, por: Object.entries(acc).map(([k, v]) => [k, +(v / n).toFixed(2)]).sort((a, b) => b[1] - a[1]).slice(0, 22) };
    }""", n)
    print(json.dumps(r, ensure_ascii=False))
    nav.close()


def camadas(p, args):
    """planos separados: tempo, tamanho, e se empilhados (deslocados de -margem) batem com o url"""
    nav, pg = abrir(p, "?tipos=estrada&horas=dia&regs=limiar")
    pg.wait_for_function("window.FIM === true", timeout=60000)
    casos = args or ["durnhal:estrada:noite", "brumafunda:cidade:dia", "aelvarin:acampamento:noite", "limiar:templo:crepusculo"]
    for a in casos:
        reg, tipo, hora = a.split(":")[:3]; ex = a.split(":")[3:5]
        r = pg.evaluate("""async o => {
          FUNDOS.limpar();
          const t0 = performance.now(); const k = FUNDOS.camadas(o); const tc = performance.now() - t0;
          const t1 = performance.now(); const u = FUNDOS.url(o); const tu = performance.now() - t1;
          const t2 = performance.now(); FUNDOS.camadas(o); const tcache = performance.now() - t2;
          const carregar = src => new Promise(ok => { const i = new Image(); i.onload = () => ok(i); i.src = src; });
          const W = 1280, H = 560, a = document.createElement('canvas'); a.width = W; a.height = H; const ca = a.getContext('2d');
          for (const n of ['ceu', 'longe', 'meio', 'frente']) ca.drawImage(await carregar(k[n]), -k.margem, 0);
          const b = document.createElement('canvas'); b.width = W; b.height = H; const cb = b.getContext('2d'); cb.drawImage(await carregar(u), 0, 0);
          const da = ca.getImageData(0, 0, W, H).data, db = cb.getImageData(0, 0, W, H).data;
          let soma = 0, max = 0; for (let i = 0; i < da.length; i += 4) { const d = (Math.abs(da[i] - db[i]) + Math.abs(da[i + 1] - db[i + 1]) + Math.abs(da[i + 2] - db[i + 2])) / 3; soma += d; if (d > max) max = d; }
          const kb = n => Math.round(k[n].length * 0.75 / 1024);
          return { tempoCamadas: Math.round(tc), tempoUrl: Math.round(tu), tempoCache: +tcache.toFixed(2), kb: { ceu: kb('ceu'), longe: kb('longe'), meio: kb('meio'), frente: kb('frente') },
                   particulas: k.particulas, nevoa: k.nevoa, largura: k.largura, margem: k.margem, difMedia: +(soma / (W * H)).toFixed(2), difMax: max, planos: k };
        }""", dict({"reg": reg, "tipo": tipo, "hora": hora, "semente": "teste"}, **({"estrato": ex[0]} if len(ex) > 0 else {}), **({"variante": ex[1]} if len(ex) > 1 else {})))
        planos = r.pop("planos")
        for n in ("ceu", "longe", "meio", "frente"):
            dados = base64.b64decode(planos[n].split(",", 1)[1])
            (saida / f"camada_{reg}_{tipo}_{hora}_{n}.{'jpg' if n == 'ceu' else 'png'}").write_bytes(dados)
        print(a, json.dumps(r, ensure_ascii=False))
    nav.close()


def banner(p, args):
    nav, pg = abrir(p, "?tipos=estrada&horas=dia&regs=limiar", 900)
    pg.wait_for_function("window.FIM === true", timeout=60000)
    for a in args:
        reg, tipo, hora = a.split(":")[:3]
        pg.evaluate("o => banner(o)", {"reg": reg, "tipo": tipo, "hora": hora, "semente": "teste"})
        pg.wait_for_timeout(200)
        el = pg.query_selector(".banner")
        arq = saida / f"banner_{reg}_{tipo}_{hora}.png"
        el.screenshot(path=str(arq))
        print(arq)
    nav.close()


if __name__ == "__main__":
    modo = sys.argv[1] if len(sys.argv) > 1 else "grade"
    with sync_playwright() as p:
        {"grade": grade, "salvar": salvar, "tempo": tempo, "banner": banner, "perfil": perfil, "camadas": camadas, "biomas": biomas, "estratos": estratos}[modo](p, sys.argv[2:])
    print("\n".join(erros) if erros else "Sem erros no console.")
