# ADR 0014 — Mesa online: assentos por herói e votação nas escolhas da mesa

- Status: aceito, em 16/12/2026.
- Contexto: numa mesa, cada jogador tem o seu herói e decide por ele; as escolhas do grupo (cena, viagem, descanso) são de todos. O jogo solo foi feito para um só par de mãos: qualquer botão faz a ação na hora.

## Decisão
- **Assentos**: cada jogador aprovado ganha um assento (id, nome, token secreto guardado no navegador dele). Cada um cria o próprio herói no seu navegador (`criarNoEspelho`, a criação roda local) ou pede um aleatório; o rascunho vai para o anfitrião, que monta o herói de novo pelas regras (`CRI.novo` + `CRI.montar`, conferindo raça, classe, perícias, magias e atributos pelo conjunto do método) e o põe no grupo com o jogador como dono. A imagem vai em pedaços (ADR 0015). "Este é meu" pega um herói sem jogador; o anfitrião também pode dar um herói a alguém no painel. Heróis sem dono e os PNJ são do anfitrião.
- **Classes de ação** (`classificar`): `livre` (qualquer um, ex.: ver a ficha no anfitrião), `dono` (opção pessoal: teste de perícia do herói, compra com a bolsa dele, a vez dele no combate), `mesa` (escolha do grupo: vai à votação), `anfitriao` (só ele: salvar, sair, dar herói) e `proibida` vinda de espelho (saves, título, criação no anfitrião, ações do mestre, `rede_*`).
- **Combate**: na vez de um herói com dono, só o jogador dele age; nos outros turnos, o anfitrião. As sombras do necromante com dono (`NEC.donoDe`) seguem a mesma regra. O anfitrião pode forçar a vez de qualquer um (faixa "forçar" no painel de combate).
- **Votação** (padrão): cada clique numa opção da mesa é um voto; todos veem quem votou em quê (selo com os nomes no botão e uma barra de votação). Clicar em outra opção move o voto (cobre o clique errado). Passa com a **maioria de quem está conectado** (anfitrião + espelhos ligados; mais da metade) ou quando o anfitrião aperta "Confirmar". Alguém cair recalcula a maioria.
- **Modos** (painel do anfitrião): "Votação" (padrão), "Quem clicar primeiro" e "Só o anfitrião" (os outros sugerem com o voto; ele decide).
- Opções pessoais nunca vão a voto: são do dono do herói, sem esperar ninguém.

## Alternativas
1. **Turnos de controle (cada um "pega o controle" da tela).** Lento e trava a mesa quando alguém sai para buscar café.
2. **Unanimidade.** Uma pessoa ausente trava tudo.
3. **Só o anfitrião decide sempre.** Vira um jogo assistido; ficou como modo opcional.

## Consequências
- Boas:
  - ninguém mexe no herói do outro; quem decide o grupo é o grupo;
  - o clique errado na votação se corrige clicando na opção certa.
- Ruins:
  - com 2 pessoas, toda escolha da mesa pede as duas (ou o "Confirmar" do anfitrião);
  - o rascunho do herói passa pelas regras do anfitrião: o que não for válido é corrigido ou recusado com o motivo ("Distribua um valor para cada atributo.").
