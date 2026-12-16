# ADR 0001 — Todo lugar visitável é um Ambiente (Composite)

- Status: aceito, em 15/12/2026.
- Contexto: o usuário quer que cada ponto do mapa, cada região e cada parte de um lugar (céu, torre, subsolo, bairro) seja um ambiente próprio, e que o reino seja um macroambiente. Hoje existem três telas planas distintas (lugar, cena e masmorra), e o reino não aparece como lugar.

## Decisão
Um único tipo, Ambiente, com a mesma interface (`n`, `txt`, `fundo`, `musica`, `pontos`, `encontros`, `acesso`, `pai`, `filhos`) para os níveis mundo, reino, região, comarca, lugar, bairro e estrato. A árvore é identificada por caminho (ADR 0004). A UI, o fundo, a música e o save trabalham com Ambiente e não com o nível.

## Alternativas
1. **Um modelo por nível**, com `Reino`, `Cidade`, `Torre` e `Esgoto` como estruturas diferentes. É mais explícito, mas cada nível novo exige tela, save e fundo novos, e a navegação vira `if (nivel === ...)` em todo lugar.
2. **Ampliar LOCAIS** com campos `subsolo`, `torre` e assim por diante. É barato no começo, mas não aninha (um bairro com torre, ou um subsolo com abismo) e mistura dado escrito com dado gerado.

## Consequências
- Boas:
  - um nível novo não pede código novo de tela;
  - a navegação (pai, filhos, vizinhos) é uma regra só;
  - o teste de arquitetura cobre tudo.
- Ruins:
  - o Ambiente tem campos que não servem a todos os níveis (`historia` só existe em cidade e vila), e o validador precisa saber disso;
  - a tela de masmorra continua separada por enquanto: o estrato `subsolo` de um lugar com `mas` aponta para ela em vez de absorvê-la. A unificação fica para depois.
