# Golpe do inimigo: sem aviso na tela

Pedido de Felipe em 01/01/2027: o telegraph visual fica invisível, "nenhuma dica que facilite o combate", do mesmo jeito que a [furtividade](FURTIVIDADE.md): a mecânica continua por trás, sem indicador. **Não volte a desenhar sinal de golpe**, nem como opção.

O corpo do inimigo é o aviso de todo golpe (regra 1 de [INIMIGOS-COMBATE](INIMIGOS-COMBATE.md)), e o som do preparo continua.

## O que saiu

| Saiu | Onde morava |
|---|---|
| Lampejo na arma, brasa no gume e na fresta do elmo, cinza que enche o chão, arco na beira da tela; o comando `aviso` do console e o modo `b-aviso` | `89zzzz-aviso-de-golpe.js`, módulo apagado (entrou pelo PR #33, em 31/12) |
| Marca de terra no lugar do impacto: urso, criaturas da névoa, anéis de ogro, dragão e guardiões antigos | `V8.marca` e `V8.semAnel`, em `58-marcas.js` |
| Brilho claro na borda da tela, do lado de onde o golpe vem | `V8.ameacaDe`, em `60-som.js` |
| Tremor da câmera quando um bicho prepara o golpe fora da vista | `avisa`, em `61-vida.js` |
| Legenda de som do preparo ("o urso se ergue", "uma corda se estica", "a garganta enche") | `61-vida.js` e as lutas `88y…` e `88z…` |
| Resposta escrita ao poder ("Desvie o olhar", "Saia da linha") | `63-saber.js` |
| Frases que anunciam o golpe ("levanta o braço", "Orbelkampaxis inspira", "Suba no altar") | `game-source.html`, `88f`, `88y8`, `88zf`, `88zo` |

`V8.marca` e `V8.ameacaDe` ficaram como funções vazias: as lutas ainda dizem onde o golpe cai, e ninguém desenha.

## O que ficou

- O corpo: postura, arma erguida, olhos e garganta acesa de quem cospe fogo. São do bicho, não da interface.
- O som do preparo, com a direção.
- O que já aconteceu: brilho vermelho do lado de onde o golpe **feriu**, tremor do impacto, "Postura quebrada", "Aparou".
- As frases de quando algo já pegou o jogador (laço, rede, corda, fogo no corpo).
- As legendas do que não é golpe: uivo, passo, sino, voz. Desligam em Configurações, "Som por escrito".
- A ficha do bestiário, que conta como cada um ataca depois de enfrentado.

Tempo, alcance, dano, fôlego e aparo não mudaram: nenhuma tabela de golpes foi tocada.

## Prova

Jogado na nuvem em 01/01, na main (d23fc54) e sem os avisos, com o mesmo roteiro. Fotos em `previas/golpe-sem-aviso/` (as de `previas/aviso-de-golpe/` são do sistema antigo).

| Golpe | Dano antes e depois | Instante antes / depois |
|---|---|---|
| Cavaleiro: corte | 50 | 0,68 / 0,69 s |
| Cavaleiro: três tempos | 40, 40, 65 | 0,68 · 1,67 · 3,43 / 0,69 · 1,67 · 3,45 s |
| Cavaleiro: pesado | 85 | 1,55 / 1,53 s |
| Cavaleiro: investida | 35 | 1,03 / 1,04 s |
| Cavaleiro: chute | 15 | 0,50 / 0,51 s |
| Cavaleiro: corte aparado | 0, abre a resposta e tira 45 de postura | igual |
| Ogro: de cima, varrida | 90, 65 | 1,62 · 1,20 / 1,62 · 1,21 s |
| Urso: patada, peso do corpo | 64, 96 | no fim do preparo, igual |
| A Que Contou os Sinos: golpe; peso da névoa | 64; pega | igual |

A diferença de até 0,02 s é o tamanho do quadro. Nenhum erro nas duas versões. Não jogados: as outras lutas (só a legenda e o brilho saíram delas), nem FPS e sensação no Mac.
