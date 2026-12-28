# Salmoura, a do Sal: cidade lacustre

Fase 1 (planta e clima) aprovada pelo Felipe em 22/12/2026. Fase 2 (trecho do Canal do Sino) aprovada em 22/12/2026. Fase 3 (a cidade inteira) aprovada em 22/12/2026; fase 4 (interiores, maré, noite e som) pronta, espera aprovação. Ver [Fase 3](#fase-3-a-cidade-inteira).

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
| 12 moradores adultos, crianças, horário por porta | Ficam. Rotas e pontos de parada são refeitos depois das cidades prontas |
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

**Custo estimado no jogo:** um arquivo novo de 150 a 250 linhas e quatro pontos de contato (altura do piso, colisão, tipo de terreno e câmera). Sob ponte baixa, a câmera de 8,2 m tem de descer para o olho; isso foi testado na fase 2, fora do jogo.

## Lago, margem, estrada e mar

- **Exigência de terreno:** o fundo cai a 11,35 m sob a cidade de hoje, fundo demais para estaca crível. A proposta pede um **baixio de lodo** só ali (u −128 a 104, v −4 a 150): −2 m sob a cidade, −2 a −3 m nos canais, bancos de junco à flor d'água. Fora disso, o terreno fica como está.
- **Bacia da chegada:** o canal entra 3,6 m terra adentro, a leste da estrada.
- **Ilha:** medido de novo sobre o terreno já em commit (`ee216fa`). Entre x −440 e −190 e z 2150 e 2480, onde fica a cidade, nenhum ponto mudou mais de 5 cm. Estrada, margem, fundo, casas, farol e capela deram os mesmos números. A maior diferença no entorno segue sendo 2,69 m, em (−408; 2060), no ramal da trilha nova para a orla.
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

Mais o reflexo da água, que redesenha parte da cena: propor meia resolução e só o que está perto. A medição de FPS fica para depois da modelagem, por ordem do Felipe; até lá estes tetos guiam os níveis de detalhe e não valem como desempenho declarado.

## O que serve e o que falta

| | Já temos | Falta |
|---|---|---|
| Modelos | barril, cesto, balde, pote, jarra, lampião; junco, saco, caixote e banca do pacote de Ukhumar | barco trincado, rede, peixe, âncora, gaivota, gato, roldana e roda de guindaste |
| Texturas | madeira, casca, lama, rocha e pedra de calçamento (Poly Haven); fotos do teste de Ukhumar (ambientCG); chão, rocha com musgo e muro antigo da prévia da ilha (Poly Haven) | tábua alcatroada, junco de telhado, telha gasta, sal, rede |
| Sons | passos na tábua, respingo, nado, margem, casco, corrente, sinos de igreja, gato, vento; gaivota, praia, rochedo e mar aberto, da ilha | água batendo em estaca, barco rangendo, remo, corda, guindaste, vozes de mercado de peixe, sino de névoa |

Nenhum modelo foi baixado na fase 1. As texturas de tábua alcatroada, junco, telha e pedra entraram na fase 2.

## Provisório na prévia da fase 1

- Materiais calculados, não as texturas finais.
- Gente do jogo em pose fixa, só para escala.
- Sem som, colisão, maré ou interior. A capela só tem o fundo e as velas.
- As 24 casas novas não têm morador nem interior.
- Cascos e cargas dos barcos são volumes: na canoa do beco, o cesto ainda passa um pouco da borda.

## Decisões do Felipe

1. Fase 3 aprovada em 22/12/2026; fase 4 aberta.
2. Farol baixo, como no texto, ou alto, como na imagem de noite.
3. Duas capelas (a nova e a dos Afogados, que guarda a missão) ou uma só.

## Fase 2: o trecho do Canal do Sino

Em `previas/salmoura/trecho/`, ainda fora do jogo. Mesma planta e mesmas formas da fase 1. Vistas em `trecho/imagens/`.

**Texturas.** Nove fotos do Poly Haven, CC0, creditadas em `CREDITOS.md`: palha velha e nova, telha, parede alcatroada, tábua de piso, viga, alga, cantaria e lodo. Foram 60,0 MB baixados e 8 MB depois de reduzidos. Cada tábua, telha e pedra pega um pedaço diferente da foto, para não repetir. Alga, sal, limo e desgaste entram por cima, conforme a altura da água e a face que toma chuva.

**Luz.** As vistas usam luz de estúdio: sombra suave, luz que rebate e reflexo da água, somados em 40 quadros. O jogo não faz isso em tempo real. `ponte-luz-direta.jpg` e `passarela-luz-direta.jpg` usam um sol e um céu simples, mais perto do que o jogo mostraria.

**Níveis de detalhe.** Peça a peça até 16 m, peças simples até 55 m, volume depois disso; o junco troca antes. Comparação em `niveis.jpg`; o par de baixo está ampliado para mostrar a troca a 55 m.

| Vista | Triângulos | Desenhos | Teto proposto |
|---|---|---|---|
| Canal | 492 mil | 120 | 450 mil / 140 |
| Passarela | 474 mil | 123 | |
| Ponte, do barco | 470 mil | 123 | 450 mil / 140 |
| Alto da ponte | 409 mil | 116 | |
| Sob a ponte | 404 mil | 115 | |
| Chegada | 380 mil | 104 | |

Contagem só do que a câmera vê, sem sombra nem reflexo. Não é medição de desempenho: o FPS fica para depois, por ordem do Felipe. O canal passa 9% do teto de triângulos; os desenhos cabem.

**Colisão, testada em protótipo fora do jogo** (`colide.js`, `testa_colisao.mjs`, resultado em `dados/colisao.txt`):

- **Tábua:** as 25 portas do trecho são alcançadas a pé desde a estrada, com o corpo inteiro. Em 5.000 corridas contra parede, guarda-corpo, estaca e carga, ninguém atravessou.
- **Pé no chão:** em 1.500 pontos sorteados, 1.498 ficam a menos de 9 cm da tábua desenhada. Os outros dois são tábuas que faltam de propósito.
- **Sob a ponte:** canoa e barco de pesca percorrem o canal inteiro com 14 barcos amarrados, sem encostar, e passam sob a Ponte da Chegada com gente em cima.
- **Margem:** barco solto 250 vezes contra margem, casco e ponte, sem furar. As duas escadas de água do trecho descem até a água.
- **Câmera do barco:** em 1.820 posições, nunca entra no tabuado. Sob a ponte o braço encurta de 8,2 m para até 0,9 m. O maior salto é de 4,4 m, e o jogo terá de suavizar.

**Defeitos que o teste achou, corrigidos:** guarda-corpo que atravessava a rua e isolava a margem leste; piso invisível na ponta das ruas; degraus enterrados sob a rua, agora num recorte de 55 cm na tábua. Os barcos também foram abaixados, porque a quilha aparecia fora da água.

**Fica para depois:** as casas são só fachada, sem interior; a Capela dos Afogados aparece ao fundo como volume; mercado, armazéns, salinas e farol não estão no trecho; não há gente nem som. A colisão ainda precisa ser ligada ao código do jogo.

## Fase 3: a cidade inteira

Página em `previas/salmoura/cidade/`, fotos em `previas/salmoura/cidade/imagens/`. Usa a planta aprovada na fase 1 e as peças aprovadas na fase 2; nada foi posto no jogo.

**O que entrou**

- **Mercado e lota:** plataformas de tábua em três alturas, doze bancas (peixe no gelo, caranguejo, sal, rede e louça de barro), varais, peixe em caixas e guindaste.
- **Balança do Sal:** a balança pública, sacas, montes de sal, braseiro e o mastro das contas.
- **Cais do Sal:** três armazéns de 11 por 13 a 16 m, com base de cantaria, porta alta, viga de içar, rampa, trilho e vagonete; dois guindastes de roda.
- **Salinas:** 39 tanques com dique de lodo, prancha, crosta de sal, salmoura em três tons, montes, canaleta e ferramentas.
- **Capela e ilhota:** laje e muro de pedra, capela de madeira alcatroada com agulha e sino, quadro dos afogados, velas e âncoras.
- **Farol de sino, baixo:** 13,6 m, base de pedra em talude, galeria, sino de névoa e lanterna.
- **Capela dos Afogados:** no lugar de hoje, inclinada e com água na porta.
- **Resto:** as 40 casas, os cinco canais, as dez pontes, 40 barcos, terreno com lodo e junco, redes sobre os becos.

**Mudou em relação à planta e ao trecho**

- Três ligações de tábua novas, porque o teste a pé achou vãos: fim da Rua do Sal até a salina, boca do Cais do Sal e topo da escada do cais. Medidas em `cidade/ligas.js`.
- Três barcos amarrados do trecho foram deslocados: um tapava a boca do Beco d’Água e outro a do Canal das Redes.
- Degrau fundo agora leva quantas tábuas couberem; saca de sal redesenhada; telha com menos faces.

**Colisão, em protótipo fora do jogo** (`cidade/testa_cidade.mjs`, resultado em `cidade/dados/colisao.txt`)

- **A pé, desde a estrada:** 40 de 40 portas e varandas, 12 de 12 bancas, os três armazéns, a capela e o farol, 39 de 39 tanques, seis de seis escadas de água e as dez pontes.
- **Corrida contra tudo:** 6.000 corridas, sem furo.
- **De barco:** há passagem contínua, sem encostar, pelos cinco canais com os 40 barcos no lugar (canoa nos três estreitos, barco de pesca no Sino e no do Sal). Barco solto 525 vezes, sem furo.
- **Pé contra o que se vê:** 1.987 de 2.000 pontos a menos de 9 cm da peça desenhada. Nos 13 restantes: sete caem em emenda ou tábua que falta, sem peça logo abaixo do ponto, e seis são beira de laje com cerca de 10 cm de desnível.

**Contagem por vista** (só o que a câmera vê, sem sombra nem reflexo; não é FPS)

| Vista | Triângulos | Desenhos | Teto proposto |
|---|---|---|---|
| Mercado | 484 mil | 150 | 500 mil / 150 |
| Lota | 481 mil | 171 | 500 mil / 150, passou nos desenhos |
| Cais do Sal | 507 mil | 135 | 450 mil / 140, passou |
| Beco das Velas | 550 mil | 144 | 450 mil / 140, passou |
| Rua do Sal | 548 mil | 136 | 450 mil / 140, passou |
| Canal das Redes | 404 mil | 114 | 450 mil / 140 |
| Salinas | 196 mil | 74 | 250 mil / 70, passou nos desenhos |
| Farol | 221 mil | 103 | 300 mil / 90, passou nos desenhos |

O que mais pesa onde passou é telhado e parede das casas vistas de perto; o corte fica para a fase de FPS, com medição no M1.

**Fica para depois:** portas fechadas (interiores são da fase 4); sem gente e sem som; o junco some a 110 m, o que aparece nas vistas altas; colisão e baixio ainda não ligados ao jogo.

## Fase 4: interiores, maré, noite e som

Montada e testada em 22/12/2026, à espera do Felipe. Nada foi posto no jogo. Fotos em `previas/salmoura/cidade/imagens/`; som em `previas/salmoura/cidade/som.html` (abrir por servidor local).

- **Interiores (`cidade/dentro.js`):** 20 lugares com porta aberta: 16 casas, Armazém B, capela, farol e Capela Afogada. As outras 24 casas e os armazéns A e C seguem fechados. O interior só é montado a menos de 16 m.
- **Maré:** sobe e desce 25 cm; água, espelho e barcos acompanham. Só há degrau, beira de terra e a Tábua que Afunda debaixo d’água na cheia.
- **Noite:** casas acesas e apagadas, luz da sala saindo pela porta aberta.
- **Som (`cidade/som.js`):** seis lugares, com pontos de som em posição real, só com gravações do repositório. Nível medido; ainda não ouvido por ninguém.
- **Colisão (`cidade/dados/colisao.txt`):** entra-se nos 20 lugares e alcança-se o chão livre (536 m²); 19 de 19 portas passadas correndo (a Capela Afogada ficou fora desse teste); 1.200 posições de câmera, nenhuma dentro de parede; os cinco canais navegáveis na cheia e na vazante. Fase 3 e trecho repetidos, sem regressão.

**Problemas conhecidos**

- Peso acima do teto proposto (500 mil triângulos, 150 desenhos): as vistas de dentro contam de 494 mil a 1,18 milhão de triângulos e de 185 a 266 desenhos, sem descartar o que a câmera não vê. FPS não medido.
- A câmera encosta no personagem quando ele está de costas para a parede (braço de 0 m).
- Chamas ainda claras demais; ruído no céu das fotos noturnas com névoa.
- O teste de pé contra tábua desenhada (`flutua`) não foi repetido com os interiores.

**Gravações novas** (todas CC0 no Freesound; Felipe liberou em 23/12; veio a versão MP3 pública de 128 kbps, 6 MB no total, porque o original exige conta; recorte em `ferramentas/sons_salmoura.py`, no jogo por `src/v8/88c2-salmoura-som.js`): [WavesOnTheShore, água no píer](https://freesound.org/people/richardemoore/sounds/260263/) 7,6 MB; [Mooring Rope](https://freesound.org/people/Rmutt/sounds/145721/) 11,7 MB; [Oars Rowing](https://freesound.org/people/craigsmith/sounds/438846/) 8,2 MB; [Bell buoy](https://freesound.org/people/craigsmith/sounds/675693/) 12,4 MB. Total: 39,9 MB. O original exige conta. Continuam sem candidato escolhido: fogo de lareira, roda de guindaste, vozes de mercado e de mesa.

## Próximas fases, na ordem nova

Ordem do Felipe em 22/12: primeiro modelagem, texturas e ambiente; FPS, pessoas e rotinas depois.

| Fase | Entra | Fica para depois |
|---|---|---|
| 2 (aprovada) | Trecho isolado do Canal do Sino: passarela, Ponte da Chegada, uma casa e um barco. Texturas fotográficas finais (tábua alcatroada, junco, telha, pedra com alga e sal), água do canal, névoa e luz; níveis de detalhe; colisão testada na tábua, sob a ponte e na margem | FPS |
| 3 (aprovada) | Cidade inteira em arquitetura e materiais: canais, mercado, armazéns, salinas, capela e farol, sobre o baixio | moradores e rotinas |
| 4 (espera aprovação) | Interiores, maré, noite e som do lugar | gente |
| 5 | Auditoria de imagem e colisão | |

Depois disso: FPS no M1, moradores, horários e missões nos endereços novos. A Salmoura do jogo só é trocada quando isso estiver pronto, para nenhuma missão ficar sem dono.

## Origem do que foi usado

- Estúdio de fotos e parte do kit de peças: concept de Sete Selos, hoje Aurelia, a Imperial (commit `f5f08c9`), com água espelhada e materiais novos.
- Barril, cesto, balde, banco, jarra, pote e castiçal: Poly Haven, CC0, já creditados em `CREDITOS.md`.
- Casas, pontes, barcos, guindastes, farol, capela, peixes, redes e junco: feitos para esta prévia.

## Para continuar em outra conta

- **Pronto:** fase 1, aprovada pelo Felipe; fase 2, trecho do Canal do Sino, aprovada; fase 3, cidade inteira, aprovada; fase 4, interiores, maré, noite e som, em prévia.
- **Espera o Felipe:** farol baixo ou alto; duas capelas ou uma.
- **Falta:** fase 5; ligar a colisão ao jogo; baixio de lodo no terreno; depois FPS no M1, moradores, rotinas e missões.
- **Ferramentas:** `ferramentas/salmoura/estudio/LEIA.md`.
- **Regras dele:** prévia aprovada antes de implementar; modelagem e ambiente antes de FPS e gente; nada de desempenho declarado sem medição; não abrir o jogo instalado nem os saves.

## Portas fechadas, com carregamento (27/12/2026)

Vale sobre o que está acima: os 20 lugares com interior têm a folha fechada. `E` entra com a tela de carregamento e "Sair" devolve à mesma soleira. Armazém B, capela, farol e Capela Afogada ganharam folha de tábua. De fora, nenhum interior vai para a placa; dentro, só o da casa. A passarela da Capela Afogada é rua e fica sempre à vista.

Medido no M1, 1440 × 900 a 0,67, em pares, com o Mac na bateria e outras conversas trabalhando:

| Lugar | Antes | Porta fechada | Diferença no quadro |
|---|---|---|---|
| Chegada | cerca de 40 ms; 1,40 M triângulos, 473 desenhos | 1,27 M, 410 | de −1,8 a +2,6 ms, dentro da oscilação |
| Porta das velas | cerca de 34 ms | | de −0,3 a +1,8 ms |
| Armazém B | 38,5 ms; 1,57 M, 548 | 1,42 M, 554 | cerca de 2 ms |

O peso da chegada está na cidade por fora: cerca de 25 dos 38 ms, a maior parte em geometria.
