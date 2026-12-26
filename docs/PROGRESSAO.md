# Progressão do personagem e desafio dos inimigos

Sistema aprovado por Felipe em 26/12/2026. **Ainda não está no jogo, menos o peso vestido, já no código.** Os números são ponto de partida e se ajustam em luta.

## O ciclo

Lutar, ganhar Lume, achar uma fogueira azul, subir um nível, usar um item que antes não dava e ir mais longe. Morrer deixa o Lume no chão.

## Nível

- **Só em fogueira azul.** Fogueira comum descansa, aquece, cozinha e repara. A ficha é de leitura: sem botão de subir de nível.
- Um nível dá **até 3 pontos**, escolhidos ali mesmo; dá para voltar atrás antes de entregar o Lume.
- Custo do nível n para o seguinte: `150 × n^1,35`. Do 1: 150. Do 7: 2.075. Do 12: 4.295. Do 20: 8.565.
- No perigo certo, isso é uns 15 inimigos comuns por nível no começo e uns 26 depois; chefe encurta.
- Um lugar proposto por região para a fogueira azul: Nevoeiro, Aldermere, Salmoura, Derradeira, Ferrugal, Aurelia, Hrafnvik e Ukhumar. Fora das casas, sem marcador; a cor se vê de longe à noite.
- Saem a experiência e as três melhorias avulsas da fogueira (vida, fôlego e dano).
- Quem já tem save recebe em pontos e Lume o que tinha comprado; nada se perde.
- Aos 30 níveis são 132 pontos de 320: dá para dois atributos altos e um médio, não para tudo.

## Oito atributos, de 1 a 40

Todos começam em 5, mais 5 pontos da origem. Valor efetivo `ef`: cada ponto até 20 vale 1; de 21 a 30 vale 0,5; de 31 a 40 vale 0,25.

| Atributo | O que faz | Conta de partida |
|---|---|---|
| Vigor | vida, frio e doença | vida `60 + 8 × ef` |
| Fôlego | golpes, esquivas e carga | fôlego `70 + 4 × ef`; peso vestido `30 + 2,5 × ef` kg |
| Força | arma pesada, firmeza do escudo | pela nota da arma |
| Agilidade | lâmina leve, qualidade da esquiva | pela nota da arma |
| Percepção | arco, besta e ponto fraco | pela nota da arma |
| Inteligência | remédios, óleos e reparo; sem magia | a definir com os itens |
| Carisma | preços e conversas | como hoje |
| Sorte | achados e golpe crítico | como hoje |

## Armas

- Cada arma pede atributo e cresce com ele. Notas, por ponto efetivo: A 4,5%; B 3,4%; C 2,4%; D 1,4%.
- Dano: `base × (1 + soma das notas × ef) × (1 + 8% por reforço)`.
- Abaixo do pedido: dano × 0,6 e mais fôlego por golpe.
- Reforço de +1 a +5 na forja, com metal achado no mundo e Lume.
- O golpe que encosta, fere. Não há sorteio de acerto, nem para o jogador nem para o inimigo.
- Arma pesada quebra postura; lâmina leve vence pela abertura.

## Peso vestido

Regra em `src/v8/89zz8-peso.js`, pedida por Felipe em 26/12. Conta só o que está no corpo: armadura, peças, armas nas mãos e escudo. O limite é `30 + 2,5 × Fôlego` kg; até o Fôlego existir, vale a Resistência.

| Passo | Até | Corrida | Natação | Ritmo do golpe | Gasto de fôlego | Volta do fôlego |
|---|---|---|---|---|---|---|
| leve | 40% | 6,5 m/s | 2,5 m/s | 100% | 1 | 100% |
| média | 70% | 6,2 m/s | 2,2 m/s | 97% | 1,10 | 94% |
| pesada | acima | 5,9 m/s | 1,8 m/s | 92% | 1,25 | 84% |

- A mochila tem limite próprio, `60 + 6 × Força` kg, e só freia quando passa dele: 10% a menos; acima de 130%, 22% a menos.
- Só a pesada afunda, e só quando o fôlego acaba.
- O escudo vale pelo que é: some a passagem fixa de 12% das criaturas novas (ainda por fazer).

## O que não existe

Caminhos e Fama, por decisão de Felipe em 26/12. A vila ainda lembra do que o jogador fez, sem número nem título na tela.

## Inimigos

- Dano em número fixo. Hoje as criaturas novas tiram porcentagem da vida cheia, e ter mais vida não protege.
- Perigo fixo por região; o inimigo não cresce com o jogador.

| Região | Nível | Vida do comum | Dano do comum | Lume do comum |
|---|---|---|---|---|
| Vila do Nevoeiro e Lagoa | 1 a 6 | 110 | 28 | 45 |
| Aldermere, Salmoura e estradas | 6 a 12 | 220 | 45 | 110 |
| Charco, Derradeira, Ferrugal e Aurelia | 12 a 20 | 330 | 70 | 240 |
| Hrafnvik e Ukhumar | 20 a 30 | 460 | 95 | 420 |

- No nível certo, o comum cai em 3 ou 4 golpes e derruba em uns 5; com a melhor armadura da região, mais.
- O corpo avisa: armadura, arma e postura mudam com o perigo. Sem número na tela.
- Inimigo mais forte luta melhor, não só aguenta mais. O Lume acompanha o perigo.

## Ficha

Mostra o que falta para usar cada item que o jogador já tem. O objetivo nasce do item: sem missão e sem marcador.
