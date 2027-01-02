# Golpes do jogador: três animações por golpe

Pedido de Felipe em 31/12/2026: três animações diferentes para cada golpe, em ordem sorteada, para o combate não cansar. Código: `src/v8/89zzzz-golpes-sorteados.js`. Quem desenha a pose continua sendo `89ra-empunha.js` (corpo inteiro) e `89zzq-corpo-vivo.js` (primeira pessoa).

## O que não muda

- **A sequência de três golpes leves** (abre, volta, fecha por cima): o lugar decide o dano (1; 1,14; 1,28) e o tempo. O sorteio troca o desenho dentro do lugar, nunca o lugar.
- **Tempo, dano, alcance, fôlego e som.** O dano sai aos 38% do golpe, por distância e ângulo, sem ler a animação. Toda variação chega à frente entre 40% e 43%, como a original, e volta à mesma guarda.

## Os trios

A primeira de cada trio é a que já existia.

| Golpe | Armas | 1 | 2 | 3 |
|---|---|---|---|---|
| Leve, abre | espada; bordão | diagonal que desce | sobe da direita | reto da direita |
| Leve, volta | espada; adaga (2º golpe) | volta reta | desce da esquerda | sobe da esquerda |
| Leve, de cima | fecho da espada; machado, maça e mangual (todos) | de cima | por cima, vindo da esquerda | moinho, a arma dá a volta por baixo |
| Pesado | todas, menos adaga | de cima | giro sobre a cabeça | varrida larga |
| Estocada | lança (leve); adaga (1º, 3º e pesado) | reta | alta | baixa |

Uma mão e duas mãos têm desenho próprio nos dois primeiros. A lança com tocha na outra mão estoca também no pesado. Garrafa, pedra, tocha e corrente usam as mesmas novas.

## O sorteio

Um saco por golpe: as três saem em ordem sorteada antes de qualquer uma voltar. Não repete a última daquele golpe nem a que acabou de passar na tela. O desenho é escolhido quando o golpe começa, e apertar de novo no meio dele não troca mais a pose, como acontecia.

## Consertado no caminho

- Sacar tocha, garrafa, pedra ou funda do cinto derrubava o desenho do quadro por um instante (`89zz4-gestos.js`): elas não têm ficha na armaria.
- No pesado da lança a mão esquerda soltava o cabo e ficava no ar (`89ra-empunha.js`, `89zzq-corpo-vivo.js`).

## Fora

Arco, besta e funda (atiram), golpe em cima do cavalo e inimigos seguem com a animação que tinham.

## Provar

- Console: `golpe 1`, `golpe 2` e `golpe 3` prendem numa das três; `golpe sorteio` volta ao normal.
- Fotos: `ferramentas/foto/gestos/golpes.py` gera os roteiros `golpes-3p` e `golpes-1p` (fotos), `golpes-jogo` (golpes jogados, com dano) e `golpes-filme` (quadro a quadro) em `ferramentas/foto/nuvem/`. O relógio é de mentira, então a pose sai certa mesmo em máquina lenta.

## Armas de duas mãos (02/01/2027, em teste)

Pedido de Felipe: peso visual, animação própria e tamanho de arma pesada. Código: `src/v8/89zzzz-golpes-zpesadas.js`, 20 desenhos novos, sorteados pelo mesmo saco.

| Família | Armas | Leve | Pesado |
|---|---|---|---|
| Montante | montante | talho largo; volta larga; fecho | racha de cima, roda sobre a cabeça, estocada com o corpo |
| Marreta | machado, machado de duas mãos, machado dinamarquês, maça, martelo de guerra, picareta, bico de corvo | cai do ombro direito, golpe de lenhador, cai do ombro esquerdo | marretada, roda e despenca, arranca de baixo |
| Lâmina de haste | alabarda, glaive, voulge, foice de guerra, partasana | talho ou varrida; estocada; talho ou varrida | racha de cima, roda sobre a cabeça, engancha e sobe |

A arma sobe devagar até 28% do golpe, chega à frente entre 41% e 43%, passa do alvo e fica embaixo até 80%. Duração, dano, alcance e fôlego são os de antes. Com a tocha na outra mão valem os golpes antigos. Fotos: `pesadas-3p` e `pesadas-1p`.
