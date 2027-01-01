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
