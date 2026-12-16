# ADR 0010 — O que não foi descoberto não aparece: revelação por flag e estratos ocultos

- Status: aceito, em 15/12/2026.
- Contexto: o Atlas e o "Para onde" listavam todos os filhos de um lugar, inclusive "A Fenda do Cônsul · o fundo · ainda não visto" debaixo de Ferrumgard, o que revela uma cidade secreta antes de o grupo a achar. O campo `acesso.revela` do esquema ("flag que mostra a entrada") existia no documento, mas nenhum adaptador o lia. O usuário proíbe spoiler.

## Decisão
- **Revelação.** `AMB.revelaDe(id)` devolve a flag que mostra um ambiente: a do `acesso.revela`, ou, num estrato marcado `oculto: true` na estratégia (o abismo), a flag de descoberta do motor, `amb_rev_<lugar>_<estrato>`. Sem flag, o ambiente não se esconde.
- **Visibilidade.** Um ambiente fica escondido (fora do "Para onde", do Atlas e de qualquer contagem) enquanto ele ou um ancestral dentro do lugar não foi visitado e a flag dele não existe. O estrato oculto também aparece quando a condição `acesso.se` já vale. Depois de revelado, `se`, `teste` e `chave` continuam valendo para entrar. É uma regra só (`AMB_ADAPT.VISTA`), usada pela tela e pelo Atlas.
- **Descoberta.** Na fonte gerada, o ponto `ar` do subsolo ("Seguir a corrente de ar") vira um teste de Percepção que acende a flag de descoberta quando há um fundo sem `revela` próprio. Com `revela` autoral, quem acende a flag é um ponto do próprio autor, e o `ar` fica só como pista.
- **O que se sabe.** No Atlas, o não visitado só aparece se o pai já foi visto (o céu, o alto, os bairros e o interior do lugar visitado). O subsolo não visitado aparece como "o que há embaixo", sem o nome.

## Alternativas
1. **Esconder só no Atlas.** O "Para onde" do subsolo continuaria mostrando "Descer mais, pela galeria velha dos trilhos", que é o mesmo spoiler, um passo antes.
2. **Uma lista de ids secretos na UI.** Funciona hoje, mas cada cidade secreta nova (escrita ou gerada) exigiria lembrar de pôr o id na lista, e o gerado não teria como entrar nela.

## Consequências
- Boas:
  - o segredo é dado do ambiente (`revela`) ou da estratégia (`oculto`), não de uma tela;
  - o teste percorre todos os lugares de uma partida nova e confere que nenhum abismo aparece no "Para onde" nem no Atlas.
- Ruins:
  - um fundo escrito à mão sem `revela` depende do ponto `ar` gerado para ser achado. Se o autor descartar os pontos do subsolo (`substitui: ['pontos']`), precisa de um ponto próprio que acenda a flag (`AMB.revelaDe`), ou de um `revela` com o seu próprio ponto, ou de um ponto com `ir:` para o fundo.
