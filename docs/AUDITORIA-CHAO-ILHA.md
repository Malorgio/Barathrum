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

## Achados e o que foi feito (31/12, segunda passada)

1. **Borda da neve em linha seca** (perto de 460, −3680). Separando termo a termo no shader (89x), o corte vinha de `smoothstep(118,190,hn)`: uma faixa de 72 m de altura efetiva. Agora `smoothstep(84,224,hn)`, mesmo centro, e um ruído `n3` a mais na borda. A neve passa a sumir numa faixa rala.
2. **Cacos nos picos** (perto de −4040, −3140). Arredondar a crista de 89x mudou pouco. A causa era o estrato em degrau das serras novas (16j, `(ss(.5,.85,fr)-.5)*6`) e das paredes dos vales (16b, 16d, 16f, 16h, `*5.5`): um dente de serra que fazia o chão cair 5,5 a 6 m num passo. Agora `(ss-fr)`, escada contínua com o mesmo degrau médio. Chão com vinco forte no pico de 50% para 30%; saltos de mais de 2,5 m por metro de 37 para 18 no eixo x. A crista de 89x também ficou arredondada (pedido de Felipe).
3. **Paredões com listras** (perto de 2800, −3590). A malha de longe (84f, foto deitada) ficava 1,5 m abaixo do chão, o que no paredão é um palmo atrás da face, e furava a malha de perto. Agora afunda 1,5 m mais 5 m por unidade de inclinação, até 20 m. Ali ela passa de coincidente para 6 a 7 m atrás da face, e as listras somem.
4. **Faixa clara na serra** (perto de 3070, −2690). Era uma fresta na divisa x = 3136 dos quadros de longe de 448 m (84f): quadro fino, de 7 m, ao lado de um de 28 m não fecha a emenda. Cada quadro ganhou uma saia de 30 m na borda; a fresta some.

## Flutuantes, low poly e faces abertas

Medidor novo (fora do repositório): caixa e raio para baixo em cada peça até 4 m, low poly abaixo de 40 triângulos acima de 2 m, faces abertas acima de 25% de borda. Rodado em Ukhumar e Aurelia, com a cidade montada. Nas obras assadas as peças vêm fundidas por material: copa de laranjeira e laje de varanda aparecem soltas porque o tronco e a parede estão noutro lote. Deu só falso positivo; a triagem precisa de foto de perto, lugar por lugar, e fica para a próxima passada. Tentado de novo em 31/12 (terceira passada) com as sete cidades fora Aldermere e Anathelion: no teste sem tela, com SwiftShader em 4 núcleos, nenhuma cidade terminou de montar em 7 minutos e a placa não entregou um quadro em 15 s. A triagem das cidades fica para o Mac.

### Natureza fora das cidades (31/12)

Varredura das peças em instância (árvore, pedra, miúdo) num raio de 150 m de 10 pontos da serra fria, da cinza e da costa, com raio para baixo até a malha de perto. O que sai acima de 0,45 m é quase todo copa de pinheiro (a geometria começa a 9 m da raiz) e pedra em encosta íngreme, onde o lado de baixo fica no ar por menos de 2 m. Fotografado de perto em (2925, −3501): pinhal no chão, nada solto. Nenhuma peça da natureza solta de verdade nos pontos medidos.

## Terceira passada (31/12): Aldermere e paleta

**Aldermere, chão plano.** Antes, o miolo dentro dos muros tinha 50 a 68% de chão plano exato (fogueira 51%, poço 54%, capela 62%, catedral 68%, castelo 16%), quase todo terra batida. Depois da onda baixa em 89zh3 (a mesma de Ukhumar, que some perto de casa, calçamento, muro, água e igreja): fogueira 9%, poço 8%, capela 13%, catedral 15%, castelo 3%. O que sobra é calçamento.

**Aldermere, degraus.** As quebras de mais de 0,9 m no chão dentro dos muros ficam todas na beira do rio, onde o patamar desce ao leito; ali o muro do cais cobre o degrau. Nenhum degrau solto na terra batida.

**Aldermere, peças.** O medidor sem desenhar a tela (a cidade monta em 4 minutos) acusou painéis de 0,8 × 1,3 m a 33 cm do chão perto do cemitério. Na foto de perto, ficam dentro de casa, sobre o assoalho, que é mais alto que a terra: falso positivo. O fogo a 6 m (-104, -82) é braseiro alto. Os "low poly" são lotes fundidos (telhado, breu, praça) que têm poucos triângulos por serem planos: falso positivo.

**Paleta.** Medido em OKLab no chão das 14 passagens de bioma e em 3 vistas de rua de Aldermere, contra a bíblia de `docs/COR.md`:

| Região | Croma médio | Croma alto (p98) | Pixels acima de 0,12 |
|---|---|---|---|
| Gelo (10 pontos) | 0,004 a 0,018 | 0,009 a 0,053 | 0% |
| Cinza (3 pontos) | 0,013 a 0,028 | 0,024 a 0,038 | 0% |
| Aldermere (3 vistas) | 0,027 a 0,049 | 0,044 a 0,074 | 0% |

Nenhuma cor forte fora da bíblia. O único desvio é para menos: a neve fica entre 0,004 e 0,018, abaixo dos 0,015 a 0,04 que a bíblia pede para os frios, a mesma "neve sem cor" que `COR.md` já apontava na montanha. Não mexido, porque a bíblia ainda aguarda aprovação.

**As outras cidades, sem desenhar a tela.** Com a tela desligada, as cidades montam (Aldermere em 4 minutos, Aurelia em 5). O medidor rodou em Ukhumar, Aurelia, Hrafnvik, Salmoura, Ferrugal, Derradeira e Nevoeiro. O que sai alto do chão é ave (corvos em Hrafnvik, gaivotas em Salmoura), copa de árvore (Derradeira), sino e andaime em torre (Ferrugal), telhado e cumeeira (Nevoeiro, Aurelia) e coluna em patamar de zigurate (Ukhumar). Fotografado de perto em Aurelia (laje de mármore a 8,6 m: é a cobertura de um prédio) e em Ukhumar (colunas a 10 m: estão no patamar de cima). Nenhuma peça solta confirmada. O medidor não separa peça fundida por material, então um olhar no Mac ainda vale, mas não há caso apontado.

**Aldermere, manchas de borda seca.** Nas primeiras vistas de rua apareciam manchas claras de borda seca sobre capim avermelhado e uma calçada redonda. Não é capim, lama nem o chão da cidade do rio: é o chão da vila velha, que continua desenhado por baixo. Com a cidade do rio montada (3 minutos sem tela), o chão dela cobre tudo e as manchas somem; escondendo o `chaoRio`, elas voltam. Só aparecem enquanto a cidade ainda não montou. Não mexido; vale ver no Mac se aparecem ao chegar em Aldermere.

## Aldermere do rio instalada (31/12)

Desde o commit 6702c3a1 na `main`, a Aldermere do rio é a única: as chaves da antiga saíram, a vila velha é limpa já na carga, a foto da passagem é St. Cuthbert na ilha e o índice de prévias aponta para ela.

Revisão com ela instalada, em 8 pontos (cais, Praça da Fonte, adro da ilha, rua do norte, porto, muralha sul, fora do muro, rio a leste):

- **Relevo:** a terra batida ondula (8 a 15% plano no miolo, o resto é calçamento). Os trechos de "terra batida" abaixo da água ficam debaixo das pontes, onde se anda no tabuleiro, ou na beira de até 20 cm: não é chão afogado.
- **Paleta:** chão com croma de 0,023 a 0,040 e fachada de 0,013 a 0,025, matiz quente de 70 a 88°, nada acima de 0,12. Dentro da bíblia de `COR.md`.
- **Materiais e texturas:** pedra de rua, cais, muralha e torres coerentes entre si. O reboco das casas da ilha e da muralha sul tem mancha escura forte e repetida; é o que mais chama atenção, mas é escolha de material, não corte.
- **Bioma em volta:** fora do muro o campo é relva lisa, sem corte com o chão da cidade.
