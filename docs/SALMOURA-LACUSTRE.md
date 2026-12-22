# Salmoura lacustre: proposta da fase 1

Prévia fora do jogo, em `previas/salmoura/`. Nada disto está na cidade.

- Desenhos: `planta.jpg`, `hoje-e-proposta.jpg`, `cortes.jpg`.
- Vistas: `previas/salmoura/imagens/`.
- Medidas: `concept/planta.js` é a fonte única; desenhos, cena e teste leem dela.
- Medidas de hoje: `ferramentas/salmoura/medir_hoje.mjs`. Teste da planta: `ferramentas/salmoura/conferir.mjs`, com o resultado em `dados/conferencia.txt`.

Coordenadas: u = x + 300 (leste), v = z − 2200 (sul). Alturas sobre a água do lago, que no jogo fica em y = −6.

## O que existe hoje e o que acontece com cada coisa

| Hoje, medido no código | Na proposta |
|---|---|
| 2.655 m² de tábua, 98% num único nível, a 1,28 m da água | 2.660 m² em níveis de 0,05 a 2,85 m; a faixa de 25 cm mais comum tem cerca de um terço da área |
| Praça plana de 23 × 19,5 m | Sai. Vira lota, mercado e balança, em três alturas |
| 16 casas, 5,9–9,4 × 5,1–7,0 m, pé-direito 2,9–3,5 m | Ficam as 16, com o mesmo dono, porta e quarto, maiores e em outro ponto (de 14 a 105 m). Entram 24 casas novas |
| 12 moradores adultos, crianças, horário por porta | Ficam. Rotas e pontos de parada são refeitos na fase 3 |
| Farol de 19 m em (10,6; 127) | Sai. Entra o farol de sino, 13,6 m, em (−43,6; 129,6) |
| Capela dos Afogados, com a missão da tábua e o chefe | **Fica no lugar.** A capela de pescador é outra, nova |
| Mastro das contas e fogo de descanso | Vão para a Balança do Sal |
| Quatro bancas; 14 cascos parados | 12 bancas; 43 barcos de quatro tipos |
| Píer do Otávio, barco do rio, ponto da caravana | Ficam os serviços. Otávio passa para a escada do farol; barco do rio, para a bacia da chegada |
| 17 barreiras de colisão de casas e farol | Refeitas: casa, margem, guarda-corpo, estaca, barraca |
| Estrada, 2.648 m, chega em (0; −4) | Não muda |

Os 16 interiores continuam, mas precisam ser esticados para as casas maiores.

## Níveis e larguras

| Lugar | Altura | Medida |
|---|---|---|
| Lota | +0,70 | beira do mercado, 145 m² |
| Cais do Sal | +1,05 | 5,2 m de largura |
| Ruas de tábua | +0,70 a +1,90 | 2,0 a 3,2 m |
| Mercado | +1,45 | 688 m² com a parte sob a balança |
| Balança do Sal | +2,15 | 250 m² |
| Ilhota da capela | +1,80 | 188 m², cantaria |
| Piso das casas | +1,95 a +2,20 | varanda de 1,15 m na frente |
| Piso dos armazéns | +2,35 | base de pedra de 2,2 m |
| Diques das salinas | cerca de +0,75 | 39 tanques, 1.891 m² |

| Canal | Água | Altura livre no meio da ponte | Quem passa |
|---|---|---|---|
| do Sino (principal, 167 m) | 7,4 m | 2,51 m | barqueiro em pé e balsa |
| do Sal (134 m) | 5,6 m | 2,48 m | barqueiro em pé e balsa |
| das Redes (100 m) | 4,8 m | 1,76 m | só sentado |
| Beco d'Água (56 m) e das Velas (94 m) | 3,4 m | 1,61 m | canoa, sentado |

Barco de mastro para na baía. São dez pontes, com rampa de até 25°.

## Barco sob a ponte: a decisão mais arriscada

**Hoje:** não há barco que se conduza. O barco é viagem paga, com corte de tempo; os cascos são cenário. O nado existe no jogo, mas não em Salmoura: o lago não conta como água e empurra o jogador para fora no fundo. E o piso guarda uma altura por ponto, a mais alta.

**Solução:** cada pessoa passa a ter uma camada.

- **Tábua:** a regra de hoje, igual. Moradores, portas e missões usam só esta.
- **Água:** barco e nado. Ignora toda tábua e lê três coisas: canal, distância da margem e teto da ponte.
- **Troca:** só nas seis escadas de água e nos embarques.
- **Regra de planta:** só ponte passa sobre água navegável, e nunca há uma passarela sobre outra.

**Testado em protótipo, fora do jogo** (`concept/camadas.js`, 35 linhas):

- No meio de cada uma das dez pontes, a pessoa fica no piso e o barco na água, no mesmo ponto.
- As 40 portas, as cinco plataformas e todas as ruas são alcançadas a pé.
- Canoa com remador sentado percorre os cinco canais inteiros. Pesca e balsa percorrem o do Sino e o do Sal.
- Cada consulta levou de 0,3 a 4 µs, conforme a carga da máquina.

**Custo estimado no jogo:** um arquivo novo de 150 a 250 linhas e quatro pontos de contato (altura do piso, colisão, tipo de terreno e câmera). Sob ponte baixa, a câmera de 8,2 m tem de descer para o olho; isso ainda não foi testado. É o primeiro item da fase 2.

## Lago, margem, estrada e mar

- **Exigência de terreno:** o fundo cai a 11,35 m sob a cidade de hoje, fundo demais para estaca crível. A proposta pede um **baixio de lodo** só ali (u −128 a 104, v −4 a 150): −2 m sob a cidade, −2 a −3 m nos canais, bancos de junco à flor d'água. Fora disso, o terreno fica como está.
- **Bacia da chegada:** o canal entra 3,6 m terra adentro, a leste da estrada.
- **Ilha:** a maior diferença que a sessão da ilha fez no chão perto daqui é de 2,69 m, em (−408; 2060), fora da cidade. Não há conflito no traçado.
- **Mar:** tem a mesma altura do lago, mas há de 1.050 a 1.115 m de terra entre os dois, sem ligação. A maré da fase 4 (±0,25 m) seria do próprio lago; ligar ao mar é outra obra.

## Alturas e o que se vê

Casa térrea cerca de 10,3 m; casa de dois pisos 12,7; armazém 14; agulha da capela 17,7 com a cruz; farol 13,6 com a cruz, luz a 10,5.

| De onde | Farol | Capela | Guindaste do cais |
|---|---|---|---|
| Fim da estrada, a pé | não | não | não |
| Ponte da Chegada e barco na bacia | sim | sim | não |
| Barco no meio do canal e na lota | sim | sim | sim |
| Barco na saída | sim | sim | não |
| Mercado e balança | não | sim | sim |

Conta de raio contra casas e armazéns, sem barco nem junco.

**O farol é baixo de propósito.** O texto e a imagem de dia pedem farol baixo de sino. A imagem de noite mostra uma torre alta. Segui o texto; por isso a agulha da capela é o ponto mais alto.

## Desempenho: proposta, ainda sem medição

A cena do concept tem cerca de 8,3 milhões de triângulos e 150 a 250 desenhos por vista, sem contar sombra nem reflexo (nas salinas, 4,5 milhões e 82). Não serve para o jogo: cada telha e cada tábua é peça solta, sem nível de detalhe. As fotos somam 48 quadros cada, com luz de estúdio.

| Vista | Teto proposto de triângulos | Teto proposto de desenhos |
|---|---|---|
| Canal principal | 450 mil | 140 |
| Mercado | 500 mil | 150 |
| Salinas | 250 mil | 70 |
| Farol | 300 mil | 90 |

Mais o reflexo da água, que redesenha parte da cena: propor meia resolução e só o que está perto. Tudo a medir no M1 na fase 2. A Salmoura atual já registrou 37,5 FPS de média na estrada e 24,3 no pior trecho.

## O que serve e o que falta

| | Já temos | Falta |
|---|---|---|
| Modelos | barril, cesto, balde, pote, jarra, lampião; junco, saco, caixote e banca do pacote de Ukhumar | barco trincado, rede, peixe, âncora, gaivota, gato, roldana e roda de guindaste |
| Texturas | madeira, casca, lama, rocha e pedra de calçamento (Poly Haven); fotos da fase 2 de Ukhumar (ambientCG) | tábua alcatroada, junco de telhado, telha gasta, sal, rede |
| Sons | passos na tábua, respingo, nado, margem, casco, corrente, sinos de igreja, gato, vento; gaivota e praia na sessão da ilha, sem commit | água batendo em estaca, barco rangendo, remo, corda, guindaste, vozes de mercado de peixe, sino de névoa |

Nenhum modelo foi baixado nesta fase.

## Provisório na prévia

- Materiais calculados, não as texturas finais.
- Gente do jogo em pose fixa, só para escala.
- Sem som, colisão, maré ou interior. A capela só tem o fundo e as velas.
- As 24 casas novas não têm morador nem interior.
- Cascos e cargas dos barcos são volumes: na canoa do beco, o cesto ainda passa um pouco da borda.

## Decisões do Felipe

1. Aprovar esta planta e o clima para abrir a fase 2.
2. Farol baixo, como no texto, ou alto, como na imagem de noite.
3. Duas capelas (a nova e a dos Afogados, que guarda a missão) ou uma só.

A fase 2 seria um trecho isolado do Canal do Sino: passarela, Ponte da Chegada, uma casa e um barco que passa por baixo, com texturas finais e FPS medido.

## Origem do que foi usado

- Estúdio de fotos e parte do kit de peças: concept de Sete Selos (commit `f5f08c9`), com água espelhada e materiais novos.
- Barril, cesto, balde, banco, jarra, pote e castiçal: Poly Haven, CC0, já creditados em `CREDITOS.md`.
- Casas, pontes, barcos, guindastes, farol, capela, peixes, redes e junco: feitos para esta prévia.
