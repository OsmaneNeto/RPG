# ADR 0004 — Identidade por caminho e estado em G.amb

- Status: aceito, em 15/12/2026.
- Contexto: o save atual guarda `G.local`. Os ambientes precisam de um id estável, legível e aninhável, que sobreviva a novas versões do conteúdo.

## Decisão
O id é um caminho: `mundo`, `reino:<id>`, `reg:<id>`, `com:<id>`, `lug:<id>`, `lug:<id>/b:<bairro>`, `lug:<id>/<estrato>` e `lug:<id>/<estrato>/<sub>`. O pai é sempre derivável do id (para um `lug:`, o pai é a comarca dele, ou a região quando não há comarca). O estado fica em `G.amb = { aqui, visitados, abertos }`. Se o save não tiver `G.amb`, usa-se `aqui = 'lug:' + G.local`. Ao viajar, `aqui` volta para a superfície do destino.

## Alternativas
1. **Ids numéricos ou aleatórios.** São estáveis, mas ilegíveis no conteúdo e no debug, e o pai teria de ser guardado à parte.
2. **Guardar o objeto do ambiente no save.** É mais robusto se o conteúdo for apagado, mas o save incha, e o conteúdo antigo ficaria congelado mesmo depois de corrigido.

## Consequências
- Boas:
  - os arquivos de conteúdo leem como um índice ("lug:ferrumgard/b:aqueduto/alto");
  - `pai()` sai de graça;
  - o save fica pequeno.
- Ruins:
  - renomear um id de lugar quebra os `visitados` daquele lugar, por isso os ids de LOCAIS ficam congelados a partir de agora;
  - um id que some do conteúdo e continua no save precisa de queda graciosa: `AMB.resolver` de um id desconhecido devolve o pai mais próximo que exista.
