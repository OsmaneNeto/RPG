# ADR 0011 — Os pontos gerados de interior e subsolo saem da variante efetiva, e a declarada vence

- Status: aceito, em 15/12/2026.
- Contexto: a fonte gerada escolhia os pontos de interior e de subsolo pelo tipo do lugar. Quando o autor escrevia um interior que não era salão de justiça (a Folha Eterna) ou um subsolo sem nichos (uma cova de elfo entre raízes), o merge somava "Ouvir as sentenças do dia" e "Revirar os nichos", que não combinavam com o lugar. O agente da Vida precisou usar `substitui: ['pontos']` em 21 ambientes.

## Decisão
- Uma tabela por variante (`PONTOS_INTERIOR`, `REVIRAR`, `TERCEIRO`, mais nome, chamada, sentidos e música). Interior: `salao`, `nave`, `taverna`, `mercado`, `biblioteca`, `oficina`, `porao`, `cripta`. Subsolo: `catacumba`, `ossuario`, `esgoto`, `mina`, `cisterna`, `camara`, `raizes`, `gruta`, `gelo`, `masmorra`, `porao`, `cripta`.
- A variante efetiva é a que o autoral declarou, quando a tabela a conhece. Senão, vale a do tipo do lugar, do bairro ou da região. O núcleo passa a definição autoral do nó, só para leitura, no contexto das fontes (`base.autoral`), e é por ele que a fonte gerada lê a variante declarada.
- Os ids dos pontos que o conteúdo já usa para trocar ficam: `revirar`, `ar`, `oferenda` (onde há mortos) ou `escutar` (onde não há), `comer`, `cancao`/`conversa`, `dados`, `rumores`, `dormir`, `rito`, `ouvir`, `heresia`, `templo`, `audiencia`, `corte`, `sentencas` (só em capital, palácio e fortaleza), `loja`, `prato`, `olhar`, `procurar`.

## Alternativas
1. **Deixar o autor descartar sempre** (`substitui`). Já funcionava, mas perde os pontos gerados que combinavam e obriga a reescrever tudo.
2. **Uma fonte de prioridade intermediária, que lê o merge e refaz os pontos.** Resolveria sem o `base.autoral`, mas uma fonte que depende do resultado das outras quebra a regra de merge da menor para a maior prioridade.

## Consequências
- Boas:
  - declarar `variante` basta para o gerado combinar com o texto escrito;
  - variante nova é uma linha em cada tabela.
- Ruins:
  - a fonte gerada lê um campo do autoral (`variante`). É uma dependência pequena e explícita, documentada no contexto das fontes (MUNDO.md §3.2), e vale só para campos estruturais.
