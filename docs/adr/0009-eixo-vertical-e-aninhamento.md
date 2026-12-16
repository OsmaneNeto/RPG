# ADR 0009 — O eixo vertical é explícito: `eixo` e `dentro` na estratégia de estrato

- Status: aceito, em 15/12/2026.
- Contexto: o ADR 0002 deu a cada estrato uma `ordem` e pediu que o validador recusasse ordens repetidas no mesmo eixo. Mas o próprio MUNDO.md dava `ordem 0` à superfície e ao interior, e punha o abismo dentro do subsolo (`lug:x/subsolo/abismo`). Com só a `ordem`, o núcleo teria de adivinhar que o interior não é vertical e que o abismo não nasce na superfície, ou seja, um `if (nome === 'interior')` no resolvedor.

## Decisão
A estratégia ganha dois campos declarativos:
- `eixo: 'v' | 'h'` (padrão `'v'`). Os estratos `'h'` ("Entrar") ficam fora da coluna vertical, não contam na regra da ordem repetida e saem pelo pai ("Sair para").
- `dentro: null | '<estrato>'`. O estrato nasce debaixo de outro (o abismo dentro do subsolo), e o id fica aninhado.

O núcleo calcula a coluna de um lugar ou bairro (superfície mais os estratos verticais, aninhados ou não), ordena pela `ordem` e dá a cada ambiente o vizinho de cima e o de baixo. O verbo do botão sai da estratégia quando o movimento é o natural dela (subir ao alto), e é "Subir para" ou "Descer para" quando não é (descer do céu ao alto).

## Alternativas
1. **Ordem fracionária para o interior** (0,5). Evita o campo novo, mas põe o interior no meio da coluna, entre a superfície e o alto, o que é falso.
2. **Hierarquia fixa no id** (`subsolo` sempre filho de superfície, `abismo` sempre de `subsolo`), escrita no núcleo. Funciona hoje, mas fecha o núcleo para um estrato novo aninhado (um `poco` dentro da `cisterna`, um `sonho` acima do céu).

## Consequências
- Boas:
  - estrato novo, vertical ou não, aninhado ou não, entra sem tocar o núcleo (o teste registra um `sonho` acima do céu e confere a coluna);
  - a navegação é uma regra só, para lugar e para bairro.
- Ruins:
  - uma `ordem` mal escolhida ainda embaralha a coluna, mas agora o validador acusa a repetição.
