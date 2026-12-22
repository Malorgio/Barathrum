# Hrafnvik, a dos Corvos: fase 1, concept e planta

Proposta para aprovação, 22-12-2026. Nada daqui está no jogo. A cena, os desenhos e os dados ficam em `previas/hrafnvik/`; as medidas saem de `concept/planta.js`, que lê o terreno atual da ilha.

Alturas são sobre a água do mar (no código, a água está em y = −6). Personagem: 2,1 m.

## Decisão que falta: onde fica

![Mapa](../previas/hrafnvik/imagens/mapa.jpg)

| | A. Corte no planalto, norte de Aurelia | B. Pé da cordilheira norte | C. Ria do sudoeste |
|---|---|---|---|
| Centro (x, z) | 1640, −3100 | −1400, −5400 | −3260, 3700 |
| Altura do terreno a 150 / 300 / 600 m | 231 / 239 / 332 m | 138 / 178 / 337 m | 0 / 11 / 73 m |
| Até Aurelia (Sete Selos) | **2,6 km** | 9,5 km | 8,6 km |
| Até Ferrugal | 6,4 km | 7,9 km | 8,2 km |
| Até Salmoura | 7,3 km | 11,5 km | **3,5 km** |
| Obra no terreno | cortar | cortar menos | erguer montanhas |

**Recomendo A.** É o único com paredes altas perto do comércio, e fica ao norte, onde o mapa novo da província já desenha a cidade. O custo é a distância a Salmoura, que B piora e C resolve sem ter fiorde. As distâncias de A já incluem os 576 m de zigue-zague que descem até a cidade; as de B e C são até a borda do lugar.

O mapa da província é esquemático (Aurelia também está deslocada nele), então ele confirma a direção, não a posição exata.

## Vistas

![Chegada de barco](../previas/hrafnvik/imagens/chegada.jpg)

Todas em `previas/hrafnvik/imagens/`: da água (`chegada`, `agua`, `noite`, `boca`), a pé (`cais`, `terraco`, `queda`, `estaleiro`, `stave`, `entrada`) e do alto (`aerea`).

## O que muda no terreno

![Cortes](../previas/hrafnvik/imagens/cortes.jpg)

- Cortar 18,4 milhões de m³ em 24,5 hectares (até 224 m de fundo) para abrir o canal e a bancada da cidade.
- Erguer 5,3 milhões de m³ em 8,5 hectares (até 221 m) para a serra atrás da cidade. Sem isso o sol entra cedo e a cachoeira fica baixa.
- Resultado: serra de 260 a 297 m, parede da frente de 74 a 131 m junto à cidade e até 219 m na cabeceira.
- Estrada nova do planalto até a entrada, com 24% de rampa máxima.

Esse terreno pertence à sessão da ilha. O pedido a ela é: canal, bancada, serra e estrada conforme `planta.js`, malha mais fina nas paredes (a de hoje não segura rocha vertical) e vegetação que respeite o corte. Os limites de posição do save também precisam cobrir (1640, −3100).

## Planta

![Planta](../previas/hrafnvik/imagens/planta.jpg)

| Nível | Altura | O que há |
|---|---|---|
| Degrau baixo | 0,75 m | barcos pequenos |
| Cais de madeira sobre estacas | 2,1 m | 8 m de largura, quatro píeres de 23 × 3,6 m |
| Rua de pedra | 2,6 m | cerca de 10 m de largura; 11 armazéns e oficinas |
| Primeiro terraço | 8,6 m | longhouses; passarelas saem do sótão dos armazéns |
| Segundo terraço | 15,4 m | longhouses e chegada da estrada (entrada a 15 m) |
| Terceiro terraço | 22,4 m | longhouses e salão do jarl |
| Rochedo da stave | 34 m | igreja, barcos virados como lápides |
| Vigia | 181 m | sino de madeira, vista até a Boca |

- **Água:** 113 m de margem a margem na cidade, 80 m navegáveis, 38 m de fundo. Na Boca, o corte dá 75 m (cerca de 50 m medidos de través).
- **Circulação:** escadas de 2,1 a 2,6 m de largura entre terraços e uma rampa de carga do cais ao primeiro. Entre o primeiro e o segundo só há escadas; carroça chega pela estrada. Se quiser carroça do cais à estrada, a fase 2 precisa de outra rampa.
- **Cachoeira:** cerca de 190 m de queda, depois um canal de pedra que move a roda da serraria (5,3 m) e a da mó (4,5 m) antes de sair no cais.

## Tamanho das coisas

| | Medida | Em pessoas de altura |
|---|---|---|
| Stave | 18 × 13,6 m, agulha a uns 33 m do piso | 16 |
| Salão do jarl | 33 × 11 m, 12,2 m de alto, porta de 2,4 × 3,3 m | 6 |
| Longhouses (14) | 14 a 24 × 6,6 a 8,4 m, 7 a 8 m de alto, porta de 1,5 × 2,55 m | 3 a 4 |
| Armazéns | 8 a 9,6 × 12,4 m, beiral a 6,6 m | 3 no beiral |
| Casco no estaleiro | 23 × 5,2 m | |
| Navios no cais | 21 a 24 m | |

A agulha da stave aparece desde a Boca até o fundo do fiorde (conferido em nove pontos da água). Antes da Boca, a rocha a esconde: ela surge quando o barco faz a curva. Do cais, a porta da igreja só se vê do lado leste.

## Sol e sombra

Calculado com o sol do jogo, sobre o terreno proposto. Parte da cidade sem sol direto:

| 9h | 10h | 10h30 | 11h | 11h30 | 12h | 13h às 14h30 | 17h30 | 18h |
|---|---|---|---|---|---|---|---|---|
| 100% | 93% | 65% | 38% | 15% | 1% | 0% | 10% | 83% |

**Não dá para manter metade na sombra até o meio-dia.** O sol do jogo chega a 73° e passa por cima de qualquer parede razoável. Com esta serra, metade fica na sombra até perto das 10h45. Para chegar às 12h seria preciso mudar o sol do jogo inteiro, o que não recomendo.

## Andar, nadar e barco

- O jogo guarda uma altura de piso por ponto: ninguém passa por cima e por baixo do mesmo lugar. A cidade foi desenhada para isso. Cais e píeres são o piso, e embaixo deles não se entra; as passarelas cruzam só o vão entre o armazém e o muro, que fica fechado por baixo.
- Quem cai do cais nada, com o que já existe. Faltam escadas de mão e o degrau baixo como saídas.
- Navio amarrado: convés como piso de altura fixa e prancha até o píer. Sem balanço para quem está em cima, só no mastro e nas cordas.
- **Não existe barco navegável no jogo.** Hoje o barco é uma viagem paga, com maré por horário, entre a vila e Salmoura. A proposta é usar esse sistema para Hrafnvik, com chegada na baía do sul. Chegar remando pelo fiorde depende da fase de barcos de `docs/AGUAS.md`.

## Como entra no jogo (proposta)

- **Comércio:** sobra barco e reparo; falta sal (Salmoura), ferro (Ferrugal) e grão (Aurelia).
- **Moeda:** ponta de arpão de ferro e osso, como mais uma moeda guardada no save. Save antigo começa com zero.
- **Viagem:** estrada até Aurelia, e o fiorde abre direto no mar ao norte, com pelo menos 14 m de fundo no caminho.
- **Salmoura não tem saída para o mar.** O lago dela fica a mais de 1 km de terra da baía do sul (medida da sessão de Salmoura, confirmada no relevo). Um barco de Hrafnvik não chega lá navegando. Proposta: ele dá a volta na ilha até a baía do sul e segue **arrastado sobre toras até o lago**, como os nórdicos faziam entre rios. Isso dá trabalho, estrada e história às duas cidades. A alternativa é abrir um canal.
- **A Boca:** usa a névoa fechada que o clima já calcula. Os corvos calam, o mar abafa, depois toca o sino de madeira com aviso escrito, como em `docs/MAPA-SONORO.md` (branch `nomes/cidades-e-som`). O barco não sai.
- **Missões:** nenhuma criada; ganchos na oferenda da entrada, na vigia e no casco inacabado.

## Orçamento de desenho

A cena de concept é pesada de propósito e não tem níveis de detalhe. O teto é **proposta, sem medição**. Nenhum desempenho foi medido, no M1 ou fora dele.

| Vista | Concept, triângulos / desenhos | Teto proposto para o jogo |
|---|---|---|
| Chegada de barco | 6,7 mi / 1.378 | 900 mil / 350 |
| Cais | 5,6 mi / 960 | 1,1 mi / 400 |
| Estaleiro | 2,0 mi / 367 | 700 mil / 250 |
| Stave | 2,5 mi / 358 | 700 mil / 250 |

Contagem sem sombra nem reflexo. Os maiores cortes virão das pedras dos muros, das escamas de telhado e do capim, que de longe viram textura.

## O que o jogo já tem e o que falta

- **Texturas que servem:** madeira, megalito, chão de floresta, lama, calçamento e duas cascas de árvore. **Faltam:** madeira alcatroada, telha de madeira gasta, turfa e rocha de fiorde fotografadas. No concept elas são variações das atuais.
- **Modelos baixados** (Sketchfab, CC BY 4.0, 35 MB no total): navio, corvo, abeto e pinheiro. Créditos em `docs/CREDITOS.md`. Casas, stave, armazéns, cais, muros, rodas e casco foram modelados aqui.
- **Sons que servem:** corvos, gaivota, mar na rocha, casco, tábua, metal, nado. **Faltam:** cachoeira, martelo e machado de estaleiro, corda e madeira rangendo, remo e sino de madeira.

## Limites desta fase

- As pessoas são figuras paradas, só para escala.
- Interiores, colisão e rotinas não existem.
- As paredes de rocha são folhas próprias da prévia, não o terreno do jogo.
- As imagens somam muitos quadros por foto. O jogo em tempo real não terá essa luz sem trabalho próprio.

## Próximo passo

A fase 2 é um trecho isolado do cais: dois armazéns, um píer, um navio, o primeiro muro e a passarela, com colisão. Ela só começa com a aprovação do Felipe e a escolha do lugar.
