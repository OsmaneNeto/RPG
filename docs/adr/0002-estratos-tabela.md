# ADR 0002 — Estratos verticais como tabela de estratégias

- Status: aceito, em 15/12/2026.
- Contexto: cada lugar pode ter céu, alto, interior, subsolo e abismo, mas nem todo tipo tem todos (uma vila não tem cidade secreta por padrão; uma masmorra já é um subsolo). A regra de "quem tem o quê" e a geração de cada estrato mudam por motivos diferentes.

## Decisão
`AMB.estrato(nome, { n, ordem, verbo, cabe(lugar, info), gerar(lugar, info, rng) })`. Cada estrato é uma estratégia registrada numa tabela de despacho. O resolvedor percorre a tabela e não conhece nomes de estrato. Os estratos iniciais são `ceu`, `alto`, `superficie`, `interior`, `subsolo` e `abismo`.

## Alternativas
1. Um `switch (tipo)` no resolvedor, com a lista fixa de estratos por tipo de lugar. Criar um estrato novo (por exemplo, `mar` para os portos, ou `sonho`) mexeria no resolvedor, o que fere o OCP.
2. Estratos só escritos à mão, sem geração. Mais de mil pontos do ermo ficariam sem céu e sem subsolo, e o usuário pediu "cada lugar um céu e um subsolo".

## Consequências
- Boas:
  - estrato novo entra sem mexer no núcleo;
  - `cabe` e `gerar` são testáveis isoladamente;
  - SRP: quem decide "tem ou não" está separado de quem decide "como é".
- Ruins:
  - a ordem vertical (`ordem`) é um número combinado entre estratos, e um estrato mal numerado embaralha a navegação, por isso o validador confere se há ordens repetidas no mesmo eixo;
  - a geração procedural pode soar repetitiva (mitigação no ADR 0003).
