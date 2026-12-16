# Crônicas de Vaelmor

RPG de fantasia sombria para 1 a 6 jogadores na mesma tela, com as regras do SRD 5.1 (D&D 5ª edição). Mundo aberto, história principal com quatro atos, as linhas dos Quatro Imperadores, nove Aspectos da Morte, dezenas de missões secundárias, missões pessoais ligadas ao vínculo de cada herói, eventos de estrada e conteúdo procedural (contratos e masmorras que se renovam).

## Como jogar

Abra `index.html` num navegador (Chrome, Edge ou Firefox). Não precisa instalar nada nem de internet, exceto para as fontes, que têm reserva se faltarem.

1. **Nova crônica** → crie de 1 a 6 heróis (ou use "Herói aleatório").
2. Cada herói tem ficha completa: raça, classe, atributos (compra de 27 pontos, arranjo padrão ou 4d6), antecedente, perícias, magias, equipamento, e a lore: aparência, traço, ideal, vínculo, defeito e história. O **vínculo** abre a missão pessoal daquele herói.
3. Escolha a dificuldade: Narrativa, Padrão (SRD) ou Implacável (morte permanente).

Durante o jogo:
- **Local**: o que fazer onde vocês estão (histórias, serviços, contratos, masmorra, explorar, descansar).
- **Mapa**: toque num lugar conhecido para ver a rota e viajar. Cada trecho de estrada pode trazer um encontro. Linhas pontilhadas são rotas de barco.
- **Diário**: missões ativas, estado do mundo (Pilares, Aspectos, o Último Sino, reputação) e a crônica.
- **Grupo**: divida o grupo. Quem fica para trás espera no lugar; dá para jogar com outro grupo e reunir depois. Algumas missões são só para um herói ou para dupla.
- Toque num herói na lateral para abrir a ficha: subir de nível, preparar magias, equipar itens, conjurar fora de combate, editar a história.

O jogo salva sozinho no navegador. Use **Menu → Exportar save** para guardar uma cópia (arquivo `.vaelmor` ou código de texto) e **Importar** para continuar em outro aparelho.

## Regras em uma página

- Teste: d20 + modificador (+ proficiência) contra CD. Vantagem rola 2d20 e fica com o maior.
- Combate por turnos com iniciativa. Duas linhas: frente e retaguarda. Inimigos corpo a corpo preferem quem está na frente.
- A 0 PV o herói cai e faz salvaguardas contra a morte. A primeira morte de cada herói pode ser desfeita pelo **Limiar** (volta marcado e com mais trevas); a segunda é definitiva, salvo magia ou templo.
- **Trevas** (0 a 10) sobem com escolhas cruéis e mudam o desfecho.
- Chefes e encontros se ajustam ao tamanho do grupo; grupos de 1 ou 2 ganham 25% a mais de XP.
- Níveis 1 a 10. Depois do final, dá para começar um **novo ciclo** com os mesmos heróis e inimigos mais fortes.

## Estrutura

| Arquivo | Conteúdo |
|---|---|
| `js/srd.js` | Regras: raças, classes, antecedentes, itens, magias, condições |
| `js/bestiario.js` | Monstros, Aspectos, Imperadores e aliados |
| `js/mundo.js` | Regiões, locais, estradas, lojas, encontros |
| `js/conteudo.js` | Registro de conteúdo (`C.cena`, `C.acao`, `C.missao`...) |
| `js/historia*.js`, `imperios*.js`, `aspectos*.js`, `secundarias_*.js`, `pessoais*.js`, `eventos*.js` | A história |
| `js/motor.js`, `combate.js`, `gerador.js` | Motor, combate e conteúdo procedural |
| `js/criacao.js`, `ui.js`, `ui2.js` | Interface |
| `docs/CONTEUDO.md` | Como escrever conteúdo novo |
| `tools/validar.js` | Valida os arquivos de história: `node tools/validar.js` |
| `tools/smoke.js` | Testa o motor e percorre as cenas: `node tools/smoke.js --cenas` |
| `tools/montar.js` | Recoloca os arquivos de história no `index.html`: `node tools/montar.js` |

## Expandir a campanha

Crie um arquivo novo em `js/` seguindo `docs/CONTEUDO.md`, rode `node tools/validar.js js/seu_arquivo.js` e depois `node tools/montar.js`. Se o nome não estiver na lista do validador, acrescente-o em `CONTEUDO` dentro de `tools/validar.js`, `tools/smoke.js` e `tools/montar.js`.

## Licença das regras

As regras de jogo são baseadas no System Reference Document 5.1 da Wizards of the Coast LLC, disponível em https://dnd.wizards.com/resources/systems-reference-document, sob a licença Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/legalcode). O mundo de Vaelmor, sua história, personagens e textos são originais.
