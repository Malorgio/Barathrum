# Vista de longe: defeitos, consertos e sobras

Pedido de Felipe de 27/12/2026: texturas ruins de longe, ruas em ziguezague e buracos de modelagem.
Estado em 28/12/2026: tudo abaixo está no ramo `cidades/portas-e-paredoes`. Só entra na `main` com o sim de Felipe.
Roteiros de foto em `ferramentas/foto/portas/`.

## Consertado

| Lugar | O que se via | O que foi feito | Arquivo |
|---|---|---|---|
| Estradas de Ukhumar, Ferrugal, oeste e Caldeira, de longe | faixa escura em dente de serra dos dois lados | o chão em volta usa a mesma cor da ilha | `89xc-estradas-longe.js` |
| Hrafnvik, de longe | remendos cinza e pretos sobre o paredão, cidade apagada | cidade e terreno com a mesma névoa, a mesma luz e a mesma cor de pedra | `88v`, `89x`, `89yg` |
| Hrafnvik, de perto | pontilhado e ondas na pedra ("texturas magnéticas") | rocha com fendas, prateleiras de neve e gelo escorrido | `89x`, `89yg` |
| Bacia do Anel, a leste de Hrafnvik | quadrado de borda reta e fundo chato | encosta redonda até o fosso; o forte não mudou | `16v-europa.js` |
| Vale de Aldermere | discos no chão: 3.398 árvores achatadas | a limpeza da cidade não alcança mais a mata do vale | `89zh3`, `21-vale.js` |
| Picos em volta de Aldermere | cones lisos | costelas, cristas e neve | `16-dentes.js`, `89zl-serras.js` |
| Rio, cachoeira e parede do cânion | tijolo no rio, parede lisa | pedra e água próprias | ver histórico do ramo |
| Oeste de Aldermere | capim esticado na parede | o corte virou pedra | `20-territorio.js` |

## Não é defeito

- O bloco escuro a leste de Aldermere é a ruína do castelo.
- O arco ao sul é o portal dos nomes.

## Sobrou

- Ao sul de Aldermere, chão claro com borda em degraus.
- No vale, linha branca no fim do campo e casas da aldeia do cânion ainda cinza.
- Faixas amareladas à direita da parede oeste de Aldermere, mais visíveis do que antes.
- A leste de Hrafnvik, faixa cinza lisa.
- Na praia de Hrafnvik, faixa branca de neve na beira d'água.
- Emenda reta entre dois tons de chão perto de Aurelia e da Caldeira.
- Perto de Ferrugal, árvores distantes viram lâminas cinza e a costa ao fundo tem borda em degraus.
- No paredão de Hrafnvik, algumas placas de gelo têm borda reta.

## Peso medido

Mediana em milissegundos, câmera parada, duas rodadas da versão nova (`bc8dd047`) e uma da `main` de 28/12 no mesmo período.

| Ponto | `main` | Nova |
|---|---|---|
| Paredão | 33,7 | 38,0 |
| Vista da cidade | 43,3 | 48,9 |
| Rua de Hrafnvik | 40,0 | 42,1 |
| Rua de Salmoura | 35,1 | 35,5 |
| Vale de Aldermere | 10,2 | 11,5 |

A rocha nova custa cerca de 2,3 ms, espalhados entre ruído, fotos e gelo. O resto é a névoa de longe da cidade.
Tentado sem ganho claro: ruído em tabela, sorteio reorganizado, névoa só além de 150 m, rocha desenhada depois das casas, soma única dos bolsões de névoa.
Névoa calculada no vértice quebra os materiais: o jogo usa uma névoa própria (`12-ar.js`).
