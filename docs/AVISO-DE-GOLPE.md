# Golpe do inimigo: só o chão escuro, sem luz

Pedido de Felipe em 01/01/2027: o telegraph visual fica invisível, "nenhuma dica que facilite o combate", do mesmo jeito que a [furtividade](FURTIVIDADE.md): a mecânica continua por trás, sem indicador.

No mesmo dia, depois de ver as fotos, ele mudou um ponto: "Mantenha o aviso que nao tem luzes", "O chao escuro esta aprovado". A marca escura no chão ficou, só onde já existia. **Não volte a desenhar sinal com luz ou cor**, nem como opção, e não leve o chão escuro a outras lutas sem ele pedir.

O corpo do inimigo é o aviso de todo golpe (regra 1 de [INIMIGOS-COMBATE](INIMIGOS-COMBATE.md)), e o som do preparo continua.

## O que saiu

| Saiu | Onde morava |
|---|---|
| Lampejo na arma, brasa no gume e na fresta do elmo, cinza que enche o chão, arco na beira da tela; o comando `aviso` do console e o modo `b-aviso` | `89zzzz-aviso-de-golpe.js`, módulo apagado (entrou pelo PR #33, em 31/12) |
| Brilho claro na borda da tela, do lado de onde o golpe vem | `V8.ameacaDe`, em `60-som.js` |
| Tremor da câmera quando um bicho prepara o golpe fora da vista | `avisa`, em `61-vida.js` |
| Legenda de som do preparo ("o urso se ergue", "uma corda se estica", "a garganta enche") | `61-vida.js` e as lutas `88y…` e `88z…` |
| Resposta escrita ao poder ("Desvie o olhar", "Saia da linha") | `63-saber.js` |
| Frases que anunciam o golpe ("levanta o braço", "Orbelkampaxis inspira", "Suba no altar") | `game-source.html`, `88f`, `88y8`, `88zf`, `88zo` |

`V8.ameacaDe` ficou como função vazia, porque as lutas ainda a chamam.

## O que ficou

- **O chão escuro** (`V8.marca`, em `58-marcas.js`), terra que escurece no lugar do impacto:
  - Urso pardo, quando se ergue para cair com o peso.
  - Criaturas da névoa (`nevoa`, em `61-vida.js`): golpe em volta, os golpes de chefe de A Que Contou os Sinos, o braço que laça, o falso chamado e o peso da névoa, que continua marcado enquanto dura.
  - Chefes antigos, que usavam o anel: Guardião da Cripta, Capataz Cego, Carcereiro-Mor, Bispo Oco, Ogro da Passagem, Rei Afogado e Orbelkampaxis.
- As lutas que só tinham a marca de brasa ficam sem marca nenhuma: Cavaleiro Errante, Vazios, emboscada, Mercenários, cães, mortos, Ogro da pedreira, Mãe do Charco, Carmesim, Dragão Negro, Gundar, Remorso, o Preso e Tormento.
- O corpo: postura, arma erguida, olhos e garganta acesa de quem cospe fogo. São do bicho, não da interface.
- O som do preparo, com a direção.
- O que já aconteceu: brilho vermelho do lado de onde o golpe **feriu**, tremor do impacto, "Postura quebrada", "Aparou".
- As frases de quando algo já pegou o jogador (laço, rede, corda, fogo no corpo).
- As legendas do que não é golpe: uivo, passo, sino, voz. Desligam em Configurações, "Som por escrito".
- A ficha do bestiário, que conta como cada um ataca depois de enfrentado.

Tempo, alcance, dano, fôlego e aparo não mudaram: nenhuma tabela de golpes foi tocada.

## Prova

Jogado na nuvem em 01/01, na main (d23fc54) e nesta versão, com o mesmo roteiro, e de novo com o chão escuro de volta. Fotos em `previas/golpe-sem-aviso/` (as de `previas/aviso-de-golpe/` são do sistema antigo).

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
| Guardião da Cripta: esmaga o chão | 84, só medido nesta versão | no fim do preparo |

A diferença de até 0,02 s é o tamanho do quadro. Nenhum erro nas duas versões. Não jogados: as outras lutas (delas saíram só os sinais, as legendas e o brilho), nem FPS e sensação no Mac.
