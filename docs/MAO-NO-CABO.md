# A mão no cabo

Pedido de Felipe em 01/01/2027, com uma foto da Sala dos bustos: segurar um item entortava o braço. Código: `src/v8/89zzzz-pulso.js`, a última camada da pose.

## O que era

O pulso girava até 69 graus só para alinhar o túnel dos dedos com o cabo, e a arma parecia sair de trás do punho da manga. Nos corpos esculpidos (Cavaleiro, guardas, emboscada, mercenários, esqueletos) a mão inteira ficava na linha da lâmina: 90 graus com o Cavaleiro parado.

## O que é

- **O antebraço gira no próprio eixo**, metade no cotovelo e metade no pulso, como num braço de verdade.
- **O pulso desvia pouco**: 17 graus em guarda e 25 no golpe, para os lados.
- **O cabo atravessa a palma de viés**, e a arma acompanha o que faltar. No golpe a lâmina quase não sai da linha que já tinha.
- **Duas mãos**: a esquerda volta ao cabo depois que o pulso se acerta. Em guarda, as duas ficam à frente do corpo; antes a esquerda ficava a meio metro do cabo.
- **Golpe de duas mãos** (lança, alabarda, bordão e mangual): quando o cabo passa do alcance da esquerda, a direita recua o que faltar e a esquerda corre pelo cabo até onde alcança. Assim as duas ficam nele o golpe inteiro, e a arma mantém a direção. Na estocada o cotovelo fica atrás da haste.
- **Defesa**: o cabo fica reto na mão e a ponta da arma cai um pouco para a frente, para o pomo sair de cima do pulso.
- **Escudo**: o punho da tábua fica dentro dos dedos, e não no pulso.
- **Primeira pessoa**: as mesmas contas. No golpe em que o cabo passa do alcance da esquerda, ela sai da vista em vez de ficar no ar.
- **Corpos esculpidos**: a palma e a arma ficam onde a pose mandou, o pulso para no limite e o braço se refaz até ela. Deitado, agachado ou de mãos no chão, nada muda.

Dano, alcance, tempo e som não mudam: nenhum deles lê a animação.

## Medido

| | Antes | Depois |
|---|---|---|
| Espada parada | 51 | 17 |
| Aparando | 29 | 17 |
| Golpe, o pior instante dos 61 itens | 69 | 25 |
| Mão esquerda na lança, parada | 55 | 9 |
| Cavaleiro parado | 90 | 26 |

Em graus, da mão sobre o antebraço.

Distância da mão esquerda ao cabo, no pior instante do golpe, em centímetros:

| | Antes | Depois |
|---|---|---|
| Lança | 44 | 5 |
| Mangual | 101 | 4 |
| Alabarda | 60 | 5 |
| Bordão | 64 | 4 |

## Fora

Andar a cavalo, nadar, rolar e as cenas seguem como eram. Os moradores com ferramenta também: neles o pulso já era reto.

## Provar

`ferramentas/foto/gestos/pega.py` gera `pega-3p`, `pega-1p`, `pega-gente`, `pega-busto` e `pega-jogo` em `ferramentas/foto/nuvem/`. O relógio é de mentira, então dá para rodar as mesmas poses em duas versões e comparar.
