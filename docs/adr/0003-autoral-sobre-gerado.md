# ADR 0003 — O que foi escrito vence o gerado, e o gerado garante que nada falte

- Status: aceito, em 15/12/2026.
- Contexto: são 181 lugares escritos e cerca de 1.060 pontos do ermo. Escrever à mão o céu, o alto, o subsolo e os bairros de todos levaria meses de conteúdo, e o usuário quer tudo ("sem limites"). Ao mesmo tempo, a qualidade do texto escrito é o coração do jogo.

## Decisão
Fontes com prioridade (`AMB.fonte`): a autoral (prioridade 100), alimentada por `AMB.registrar` nos arquivos `js/amb_*.js`, e a gerada (prioridade 10), que monta todo ambiente a partir de LOCAIS, COMARCAS, REGIOES, CULTURAS e REINOS com semente pelo id. O resolvedor junta as duas campo a campo, sempre com a autoral por cima. As cidades e vilas escritas recebem conteúdo autoral em ondas, por reino.

## Alternativas
1. Só conteúdo autoral. Qualidade máxima, mas haveria buracos visíveis até tudo estar escrito, o que vai contra "não pode faltar ninguém".
2. Só conteúdo gerado. Escala infinita, mas o texto fica genérico, e o usuário já recusou coisa genérica ("proibido imagens genéricas").

## Consequências
- Boas:
  - nada fica vazio no dia 1;
  - o conteúdo escrito entra sem tocar no motor;
  - dá para medir a cobertura autoral por reino (`AMB.cobertura()`).
- Ruins:
  - convivem dois níveis de qualidade no mesmo mundo;
  - o merge raso pode juntar um `txt` escrito com `pontos` gerados que não combinam. Mitigação: o conteúdo autoral pode declarar `substitui: ['pontos']` para descartar o gerado daquele campo.
