# Anathelion

Cidade bizantina ao pé de um vulcão ativo, na Ilha da Caldeira. **No jogo desde 28/12, ligada por ordem de Felipe**, que viu as fotos e aprovou as cores. `?morviel=0` desliga, para comparar. Faltam gente, sons, interiores e ponto de descanso.

Desenho em [`previas/morviel/planta.jpg`](../previas/morviel/planta.jpg). A planta (`previas/morviel/planta.js`) manda na obra. Os nomes de ruas e prédios são provisórios; só "Anathelion" é definitivo.

## O lugar

- **Onde:** o fundo da caldeira, x 5880 a 6404, z −386 a 90. Hoje é mata sobre cinza, sem construção.
- **O Braço:** uma fenda natural que o mar invadiu, não uma vala. Entra por uma garganta de 42 m entre paredões de basalto em colunas, com a corrente e o farol, e abre numa bacia de até 150 m diante do arsenal. A margem norte é torta: pontas de pedra, uma enseada de areia preta e a frente da lava dentro d'água. A margem sul é o cais, reto, feito por gente. O fundo é raso.
- **O vulcão:** o pico que já existe em (5500, −10) sobe para 346 m no ombro de trás e abre uma brecha do lado da cidade. Atrás fica o arco de um vulcão mais velho e mais largo. Tem ravinas, camadas de escória, enxofre na borda e um cone filho na encosta dos banhos. A cratera fica a 380 m do muro.
- **A lava fria:** o rio de pedra da última erupção sai da brecha, desce por fora do muro e termina dentro do Braço. É a cicatriz que explica por que a cidade teme a montanha.
- **Um arquivo só para a forma:** montanha, lava e água estão em `previas/morviel/terra.js`, usado pela planta e pelo jogo (`ferramentas/morviel.py` gera `16zh`).
- **Chegada:** pela ponte da Caldeira e pela subida que já existe, mais 1.643 m de estrada nova. Desce pela serra norte e entra pela Ponte das Sete Luzes, vendo a cidade inteira do outro lado da água.

## Matéria e cor (Felipe, 27/12)

- **Mundo ancestral, tom medieval pastel.** Nada de coluna romana, telhado de período moderno nem alvenaria moderna. Sem cruz, sem obelisco, sem fiada de tijolo.
- **Uma rocha só.** O avermelhado da montanha vale para a região inteira: paredão, cascalho, muralha, ponte e pedra solta saem dele, com basalto escuro no meio. A muralha e a ponte nascem de rocha viva; a pedra lavrada começa onde ela acaba.
- **Casas:** basalto bruto com reboco de tufo gasto (cal suja, rosa, ocre pálido, lilás cinza, musgo), parede que engorda para o pé, laje fina de basalto ou terra em cima.
- **Pilares:** basalto de seis lados, como nasce. A Coluna da praça é um feixe natural.
- **Chão que se funde:** a terra sobe na parede em língua torta (o material lê a altura do terreno), saia de terra no pé, pedra caída, beira de rua que some.
- **Estrada:** terra pisada com sulco de roda, mato no meio, pedra velha que aflora mais perto da ponte, marcos em pé e resto de muro.
- **Vegetação própria:** pinheiro largo de copa oliva-ocre, cipreste fino cor de bronze e uma árvore baixa de folha ruiva; no campo, almofada ferrugem, sálvia cinza e arbusto seco. A relva é palha, oliva e ferrugem, nunca o verde da ilha. O tom some aos poucos entre 800 e 1.180 m da cidade.
- **Água do Braço:** ardósia com ferro, barrenta no raso, reflexo menos azul. Volta à cor do mar comum lá fora.
- **Vulcão adormecido:** brasa, fumaça e vapor desligados. A forma e o rio de pedra fria ficam.

## Medidas

| O quê | Medida |
|---|---|
| Muro | 1.663 m, 28 torres, 524 × 476 m, 18,6 ha |
| Casas | 346, de um a três andares |
| Rua Coberta | 12 m de pista e 4 m de pórtico de cada lado, 521 m |
| Rua da Ponte | 10 m |
| Ruas comuns / travessas | 5 a 7 m / 4 m |
| Cais | 12 m de largura, cota −3,8 m |
| Ladeira dos Carros | 7 m, 568 m, pior rampa 17%: carroça e cavalo chegam ao alto sem degrau |
| Estrada nova | 5,5 m, pior rampa 16,1%, corte e aterro de até 5 m |
| Basílica | 64 × 34 m, piso a 73,5 m, topo a 119 m |

## O que faz dela Anathelion

- **Cinza.** Os pórticos da Rua Coberta existem para andar sem cinza na cabeça. Cinza acumulada em beiral, degrau e canto; gente varrendo telhado.
- **Cúpulas e mosaico.** Tijolo em fiadas, pedra clara, cúpula de chumbo gasto, ouro só por dentro e pouco. Os mosaicos contam a história da cidade sem texto.
- **Vidro e pedra-pomes.** O ofício é o vidro, com a areia e o calor da ilha. Fornos na Rua do Vidro.
- **Água.** Não há rio. O aqueduto traz a nascente da encosta à Cisterna, com colunas dentro d'água, onde se entra.
- **Praça que não é plana.** A Praça da Coluna tem 6 m de desnível no chão natural: resolve-se em dois patamares, com degraus e rampa.
- **O vulcão acorda.** De tempos em tempos: tremor, sino, cinza caindo, gente correndo para os pórticos, luz vermelha na cratera à noite. É do mundo, sem missão nem aviso na tela.

Inspiração, não cópia: nenhum prédio repete monumento real.

## Fases

1. Planta cotada — feita.
2. Prévia: relevo, Braço, vulcão, ponte e volumes da cidade.
3. Materiais e prédios: casas, Rua Coberta, Basílica, Palácio, Hipódromo.
4. Gente, barcos, fornos, cinza e o vulcão acordando.
5. Interiores: Basílica, Cisterna, banhos, uma oficina de vidro, uma taverna.
6. Sons, colisão, câmera e desempenho.

## Conferido na planta, e o que falta

`ANATHELION.confere()`, sem erro: ruas ligadas entre si, rampas, cortes, prédios que não se tocam nem invadem rua e que dão para uma rua. O relevo é o do jogo, medido em 27/12 a cada 10 m. O peso no jogo está abaixo.

## Chão aprovado e peso (28/12)

- **Referência de cor:** as fotos de 27/12, 13h58. Às 17h23 daquele dia o ruído do chão mudou na ilha inteira e tirou do lugar as manchas de ferrugem e oliva; à noite o deserto rochoso entrou por cima. Num raio de 800 m da cidade, sumindo até 1.180 m, vale o ruído de antes e o deserto não entra (`RUIDO` e `mvL` em `89x-ilha-chao.js`; pedras e moitas em `89y` e `89yb`). Água e copas não mudaram.
- **Moitas do campo:** mais baixas que nas fotos aprovadas, pelo ajuste de 27/12, 14h06.
- **Ao chegar de repente** aparece por segundos um corte reto no chão: é o quadro de perto ainda carregando. Com tudo montado não há corte.

Peso no MacBook Air M1, 1920 × 1080, mediana por quadro, uma rodada de cada (a máquina varia uns 3 ms, e a vista do alto variou mais). Meta: 33 ms.

| Lugar | Anathelion ligada | desligada |
|---|---|---|
| Ponte | 29,9 ms (47 qps) | 29,4 ms |
| Rua Coberta | 34,4 ms (37 qps) | 35,4 ms |
| Praça | 21,2 ms (58 qps) | 28,2 ms |
| Cais | 23,7 ms (57 qps) | 16,3 ms |
| Do alto, a 95 m do chão | 34 a 41 ms (35 qps) | 18,9 ms |

A Rua Coberta passa um pouco da meta com ou sem a cidade.

**O que pesava ali era a pintura do corpo do jogador**, não a cidade nem a sombra do sol (uma versão anterior deste texto culpava a sombra: errado). Em ordem sorteada, 36 repetições, com controles que batem: 42,7 ms com o corpo e 25,6 sem ele. Trocar o material por um simples dava quase o mesmo ganho de esconder o corpo, então são os pontos pintados. Ele pintava também o que ele mesmo esconde: o avesso da roupa e as camadas de baixo.

**Aliviado em 28/12** (`V8.corpoPre`, em `40-corpo.js`): o corpo do jogador é desenhado primeiro só em profundidade, e a pintura cara cai só no que se vê. Na Rua Coberta, 40 repetições em ordem sorteada, com o Mac ocupado: antes 89,2 e 86,1 ms; agora 64,9 e 66,7; sem corpo nenhum 45,8. São uns 20 ms a menos nessa rodada; com o Mac livre o ganho é menor e ainda não foi medido. A imagem é a mesma, ponto a ponto, nas roupas testadas. `V8.semPre=true` no console desliga, para comparar. Só vale para o jogador; os moradores não têm a passada.

**Criaturas fora da vista (28/12).** O corpo de longe das criaturas que usam `Corpo` (`88i3-gundar-corpo.js`, `detalhe`) não se desenha quando está fora da câmera; de perto, nada mudou. O jogo abriu sem erro com isso. Perto da cidade, 2.771 pontos dos corpos conferidos, nenhum fora da bola, folga mínima de 71%; 37 desenhos a menos, e o tempo quase não mudou (0,2 ms). Se uma criatura distante sumir na beira da tela, a causa a procurar é `bola`.

Ao construir:

- O chão novo muda `groundH`: conferir mar, mata, bichos e mapa na caldeira.
- A subida atual vai até (5665, −639) e a estrada nova sai dali. A placa e "Os Plantados" ficam onde estão.
- A frente das estradas (`teste/estradas`) precisa saber desta estrada antes de assentar o leito na ilha.
