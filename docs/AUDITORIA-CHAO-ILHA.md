# Auditoria do chão e da natureza da ilha (31/12/2026)

Pedido de Felipe (31/12): cortes bruscos de textura, cores fora da paleta da região, materiais coerentes com o ambiente, chão sem régua (todo chão com alguma ondulação, cidades incluídas), modelagem incompleta, low poly e objetos flutuando. Aldermere fica de fora.

Medido sem tela, em Electron com SwiftShader, a partir da `main` (e0260962). As fotos estão fora do repositório.

## Chão plano

Medida: `groundH` a cada 2 m num raio de 140 m de cada lugar de `PLACES` (120 lugares). Célula de 8 m é plana quando o resíduo depois de tirar o plano inclinado fica abaixo de 3 mm. Água fica de fora.

| Lugar | Antes | Depois | O que era |
|---|---|---|---|
| Ukhumar | 37% | 11% | a terra da mesa fora da calçada era `H0` exato (`V8.cidadeU`, 16i). O que sobra é rente a muro, degrau e calçada, de propósito |
| Fogo do Poente (Charco) | 25% | 0% | a margem nivelada pela conta (`clamp(g, dn, up)` em 16zo) virava rampa lisa |
| Horta de Ukhumar | 15% | 7% | mesma mesa |
| Aurelia | 10% | 10% | é a calçada da própria cidade (`pe`, obra assada). Não mexido: mudar `groundH` ali descolaria o passo da calçada desenhada |
| Anathelion | 12% | 12% | praças em plano inclinado (`yPiso`). Outra frente: não mexido |
| Resto da ilha | 0 a 4% | | ok |

A onda nova é a mesma nos dois lugares: até 23 cm, só para cima, comprimento de 12 m com um miúdo de 3,5 m, e some a zero perto de muro, degrau, calçada e beira d'água, para nenhuma base ficar no ar e nenhuma poça nova aparecer.

## Achados que ficaram para o Mac

1. **Borda da neve em linha seca** (perto de 460, −3680): a neve acaba numa curva limpa sobre o capim, sem faixa de neve rala. Não é a máscara da serra fria (89xa): mexer nela não mudou a foto. Suspeita: o `nv` do chão da ilha (89x), no termo de `Q.a`.
2. **Cacos nos picos** (perto de −4040, −3140, a 469 m): lâminas e pontas de malha, e uma folha solta no céu na mesma vista. A crista dos picos (89x: `(a*a-.62)*78+(b-.5)*17` acima de 112 m) faz faces de 50 a 60 graus a cada 15 m. Picos com crista foram aprovados em 28/12: decidir junto antes de mudar.
3. **Paredões com foto esticada** em vários pontos da serra fria e dos Dentes: a textura escorre em listras nas faces verticais.
4. **Faixa clara na serra** vista da planície da Cinza (perto de 3070, −2690).

## Flutuantes, low poly e faces abertas

Medidor novo (fora do repositório): caixa e raio para baixo em cada peça até 4 m, low poly abaixo de 40 triângulos acima de 2 m, faces abertas acima de 25% de borda. Rodado em Ukhumar e Aurelia, com a cidade montada. Nas obras assadas as peças vêm fundidas por material: copa de laranjeira e laje de varanda aparecem soltas porque o tronco e a parede estão noutro lote. Deu só falso positivo; a triagem precisa de foto de perto, lugar por lugar, e fica para a próxima passada.
