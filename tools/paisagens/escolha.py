# -*- coding: utf-8 -*-
"""P(): uma escolha do acervo de paisagens, usada pelos arquivos escolhas_*.py.

  titulo  título do arquivo no Commons ("File:...")
  arquivo nome ASCII em assets/paisagens/ (sem extensão)
  em      onde a imagem vale, separado por espaço: "<escopo>:<chave>"
          escopo = região (brumafunda...), reino (ferro, memoria, vida, veu, jade), gen (genérico)
                   ou local (id exato do lugar; "local:<id>/<estrato>" para um estrato do lugar)
          chave  = tipo (cidade, vila, estrada, templo, fortaleza, ruina, masmorra, porto, bioma,
                   cemiterio, torre, ponte, forca, moinho, mar, campo_batalha...), bioma:<id>,
                   <estrato> ou <estrato>:<variante> (ceu, alto, interior, subsolo, abismo, bairro)
  foco    ponto de interesse (fx, fy) em 0..1, centro do zoom lento
  part    partícula sugerida (chuva, neve, cinza, brasas, vagalumes, poeira, areia, moscas,
          faiscas, motes, gotas, esporos, fogofatuo, vento), 'nada' para nenhuma, None para a padrão da região ou do estrato
  nevoa   0..1; tom 'frio' | 'quente' | 'neutro'; noite: a pintura já é noturna (luar, incêndio na noite)
  recorte (x0, y0, x1, y1) em frações, para tirar um detalhe ou um símbolo da borda
  tags    ('epilogo',) para pintura sacra: fica fora das regiões
"""


def P(titulo, arquivo, em, autor, obra, ano, foco=(0.5, 0.45), part=None, nevoa=0.35, tom='neutro', noite=False,
      recorte=None, tags=(), **extra):
    e = {'titulo': titulo if titulo.startswith(('File:', 'cma:', 'aic:')) else 'File:' + titulo, 'arquivo': arquivo + '.jpg',
         'em': em.split(), 'autor': autor, 'obra': obra, 'ano': str(ano), 'foco': tuple(foco), 'part': part,
         'nevoa': nevoa, 'tom': tom, 'noite': noite, 'recorte': recorte, 'tags': tuple(tags)}
    e.update(extra)
    return e
