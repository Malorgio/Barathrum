# Deserto de areia e deserto rochoso

Pedido de Felipe em 27/12/2026: auditar as duas terras secas como foi feito com o lago, na cor e no material da região. Direção aprovada por ele, em fotos de antes e depois, no mesmo dia.

## O que estava errado

- O deserto rochoso (bioma `seco`) era um pinheiral de chão esverdeado, sem nenhuma formação de pedra.
- A areia era amarela demais, de um tom só; o paredão tinha limo; o alto dos morros tinha neve; pedras pretas sem fundo flutuavam na encosta.
- Uma regra feita para a mata antiga fecha `I.livre` em toda a terra nova depois que `89y` carrega. Quem planta na terra nova usa `A.livre` (`V8.ambiente.livre`), que guarda a regra de antes. **Os recantos de `89y` (menires, muros, árvores mortas) ainda perguntam a `I.livre` e por isso não nascem na terra nova da ilha inteira. Não foi mexido: ligar isso muda todos os biomas.**

## Onde está cada coisa

| O quê | Arquivo |
|---|---|
| Pedra, planta, bosque dourado, onde nasce cada um | `89yd-deserto.js` (`V8.deserto`) |
| Cor do chão, onda do vento, paredão, sem neve | `89x-ilha-chao.js`, dentro de `ilhaCor`: `se` rochoso, `ds` areia, `de` os dois |
| Quem chama `A.areia` e `A.seco`; pedra antiga na cor da terra | `89y-ilha-mata.js` |
| Sem mata no bioma `seco`, menos em volta de Anathelion | `16j-ilha.js` |

- **Formações:** espigão, domo, pilha e degrau, nove no total, feitas de blocos fechados. A colisão sai dos mesmos blocos. Três níveis de detalhe: até 128 m, até 380 m e até 1 km.
- **Bosque dourado:** só em baixa de duna, onde o chão sobe em volta. `V8.deserto.bosque(a,b)` diz onde.
- **Para conferir:** `V8.deserto.postas` lista as formações plantadas; `V8.deserto.cta` conta por que uma quadra ficou vazia.
- Leonathar não entra: está na terra de cinza.

## Falta

- FPS no M1, com os outros testes.
- Fresta clara entre o chão de perto e o de longe no alto de algumas dunas; já existia.
