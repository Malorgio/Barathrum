# Ukhumar babilônica: proposta da fase 1

Prévia fora do jogo, em `previas/ukhumar-babilonia/` (`index.html` monta a cena, `planta.html` desenha planta e cortes). Nada disto está na cidade. Na prévia, x = u + 10.

## Níveis

| Lugar | Altura | Medida |
|---|---|---|
| Via processional | −3,0 m | 56 × 12,8 m; canal de 3,6 m; três pontes baixas |
| Descidas | dois lances de 1,5 m com patamar | 11 m em cada ponta |
| Rua | 0 | 5,7 m de cada lado |
| Mercado | +0,9 m | 71 × 13,9 m |
| Escribas e selos | +1,5 m | 35,6 × 13,9 m |
| Oferendas | +2,4 m | 34,6 × 13,9 m |
| Jardins suspensos | cerca de 5,7, 10,3 e 14,5 m | duas fachadas de cerca de 73 m |
| Portão | 15,4 m | vão de 5,1 m, arco de volta inteira |
| Zigurate | 11 + 8,5 + 7 m, topo do santuário a 32,4 m | base 42 × 46 m |

As pontes cobrem só o canal, porque o piso do jogo guarda uma altura por ponto. Ninguém passa por baixo delas.

## O que muda na cidade de hoje

- 29 das 83 casas saem ou mudam de lugar, contadas pela posição atual.
- O oásis central dá lugar ao canal; a proposta é levá-lo para o jardim murado.
- O zigurate anda de u=58 para u=74.
- O anel interno de rua é cortado pela praça e precisa de novo traçado.
- Bazar, templo e muralha recebem os mesmos materiais na fase 4.

## Custo da prévia, medido

Cena sozinha, 1600 × 900, sombra de 4096, no navegador do aplicativo, com outros processos usando a máquina. Mediana de 9 quadros por vista. **Não é o FPS do jogo.**

| Vista | Triângulos | Desenhos (sem a sombra) | Tempo |
|---|---|---|---|
| Praça | 2,51 mi | 208 | 34,9 ms |
| Via | 2,51 mi | 202 | 32,9 ms |
| Portão | 2,47 mi | 170 | 27,3 ms |
| Mercado | 2,51 mi | 190 | 33,0 ms |
| Rua | 2,51 mi | 208 | 29,5 ms |

Está pesado demais para o jogo, e quase igual em toda vista porque ainda não há nível de detalhe nem oclusão. Metade são plantas: tamareiras 0,53 mi, pendentes 0,54 mi, juncos 0,19 mi. Os relevos somam 0,29 mi.

Teto proposto por vista, a confirmar no M1 na fase 2: 600 mil triângulos e 150 desenhos na praça; 400 mil e 110 no portão e na via; 250 mil e 90 na rua.

## Ainda provisório

- As pessoas são moradores atuais do jogo, em pose fixa, só para escala. Soldados e civis babilônicos vêm na fase 4.
- Relevos inteiros; decapitados ainda não. Há um painel com fuligem.
- Sem som, sem colisão, sem rotina e sem noite.

## Modelos usados na prévia (Sketchfab)

| Modelo | Autor | Licença |
|---|---|---|
| [Panel from King Nebuchadnezzar II's throne room](https://sketchfab.com/3d-models/285f51dcd12341fb85bdd97fe4185d97) | Thomas Flynn (nebulousflynn) | CC BY 4.0 |
| [Ishtar gate of Babylon, detail, auroch](https://sketchfab.com/3d-models/be411632d8af440b8a16c0804b36b4fe) | Thomas Flynn (nebulousflynn) | CC BY 4.0 |
| [Ishtar Gate of Babylon, detail, Mušḫuššu](https://sketchfab.com/3d-models/689199c40bb44602b8c44ac9a059f613) | Thomas Flynn (nebulousflynn) | CC BY 4.0 |
| [Persian Lamassu Gates of All Nations Persepolis](https://sketchfab.com/3d-models/ffc567af93da4c208664194f50b3e71a) | Shahriar Shahrabi | CC BY 4.0 |
| [Ancient Roman Bronze Brazier](https://sketchfab.com/3d-models/fa194c993d99411d8b211b0df5a4bf8c) | ARTcheo3D (notmybest3d) | CC BY 4.0 |
| [Hanging Plants Pack](https://sketchfab.com/3d-models/4adf9301069143ba8a855a451dc5b476) | LOLIPOP (lolipop_1707) | CC BY 4.0 |
| [Ivy pack](https://sketchfab.com/3d-models/0c80d67aa8fb4688bd1187518e4cc686) | LOLIPOP (lolipop_1707) | CC BY 4.0 |

Tamareira e junco são os que já estão no jogo, com crédito em `CREDITOS.md`. Todos foram reduzidos e recoloridos. Alvenaria, colunas, arcos, escadas, mobiliário e as demais texturas foram feitos para esta prévia.

# Fase 2: teste do portão e da via

Prévia fora do jogo, em `previas/ukhumar-portao/`. `index.html` abre a cena em que se anda (WASD, arrastar, Shift); `index.html?foto` serve para fotografar; `materiais.html` refaz as texturas; `medir.js` repete a medição.

## O que há no trecho

- Portão com torres, dois guardiões alados sobre plinto escrito, folhas de porta com ferragem, passagem e pé da escada do zigurate.
- 30 m da via rebaixada: oito painéis por lado, canal, duas pontes, guarda-corpo, muro com pendentes.
- Dois relevos quebrados, sem cabeça, com o entulho embaixo; painéis com fuligem e painéis sem esmalte.

## O que mudou em relação à planta da fase 1

O plinto dos guardiões fechava a passagem entre a rua e a escada. O portão foi de u=36 para **u=39,4** e o centro do zigurate de u=74 para **u=77,4**. A fase 3 parte destes valores.

## Materiais

Sete atlas próprios (barro, esmalte, silhar, pedra, basalto, madeira, escrita), 9,6 MB em disco. Junta, lasca e desgaste são desenhados em `materiais.html`; a matéria vem de fotos do [ambientCG](https://ambientcg.com), CC0: Rock054, Rock061, Ground102, Wood062, Concrete012 e Tiles143. Cada tijolo usa um recorte diferente da foto.

## Colisão, testada

Busca em grade de 0,2 m a partir da via (22 mil pontos): alcança os dois lados do canal, a ponte, as duas ruas, o portão e o pátio. Não alcança a água, o guarda-corpo nem o lado de fora dos muros. Testado também com as teclas, contra a parede e subindo a escada.

## Custo, medido

Cena sozinha no M1, 1600 × 900, com outra cópia do jogo aberta ao mesmo tempo (carga 8). Mediana de 11 quadros por vista, esperando a GPU terminar. **Não é o FPS do jogo.**

| Vista | Triângulos | Desenhos (sem a sombra) | Tempo |
|---|---|---|---|
| Portão | 338 mil | 86 | 16,9 ms |
| Via | 434 mil | 113 | 18,2 ms |
| Rua | 424 mil | 113 | 17,6 ms |
| Guardião | 282 mil | 78 | 15,3 ms |
| Água | 275 mil | 59 | 14,5 ms |

O teto da fase 1 era 400 mil triângulos e 110 desenhos no portão e na via, e 250 mil e 90 na rua. O portão cabe. A via passa pouco (434 mil, 113). A rua passa bastante em triângulos (424 mil) e em desenhos (113), porque daqui se vê o portão inteiro.

Memória estimada: 271 MB de texturas, mais a sombra de 4096 e a captura da água; 12 MB de geometria.

**Sessão longa: ainda sem número válido.** No passeio de 4 minutos, o processo gráfico do aplicativo que hospeda o navegador caiu; a causa não foi identificada. Na cópia isolada do executável do jogo, a cena rodou 30 s sem queda, mas com a máquina em carga 40 a 78, o que invalida o tempo medido (133 ms).

## Ainda provisório

- As pessoas são moradores atuais do jogo, em pose fixa, só para escala.
- Guardião em alto-relevo sobre bloco: o modelo tem um lado só, e o verso é pedra lisa.
- Sem som, sem noite e sem rotina. A água reflete uma captura fixa da cena.

# Fase 3: a praça completa (prévia, fora do jogo)

Abre em `previas/ukhumar-praca/index.html` (usa as texturas e os modelos de `previas/ukhumar-portao/` e o pacote `assets/ukhumar.bin`; precisa ser servida a partir da raiz do projeto).

## O que há

- Via rebaixada inteira, de x −26 a 30, com três pontes, descida nas duas pontas e bocas do canal.
- Mercado no terraço norte (+0,9 m): 15 bancas de seis tipos em duas filas, com panos de sombra no corredor.
- Escribas (+1,5 m): pergolado, mesas e estantes de tabuletas cuneiformes. Oferendas (+2,4 m): altar em degraus coberto e braseiros.
- Quatro fachadas de jardim suspenso, em três alturas; portão da fase 2 com muralha até |z| 38; duas ruas laterais que terminam em porta fechada; casario a poente.
- Zigurate com três lances de escada, dois terraços e o topo, todos alcançáveis a pé.

## O que mudou em relação à planta

- Escadas dos terraços de 1,5 e 2,4 m: degrau de 20 × 28 cm. Com o degrau da planta, a escada das oferendas terminava contra o guarda-corpo e ninguém subia.
- Lances 2 e 3 do zigurate mais curtos, para abrir patamar em cada terraço.
- As colunas de papiro pintadas saíram: liam como Egito e eram vivas demais.

## Texturas

Nenhum download novo. Temperos, sacaria e lona que vinham só com cor lisa receberam textura fotográfica com relevo. O material do limo deixou de parecer camuflagem.

## Colisão, testada

Busca em grade de 0,25 m a partir da entrada poente (68 mil pontos): alcança mercado, escribas, oferendas, os dois lados da via, as três pontes, as ruas laterais, os terraços e o topo do zigurate. Não alcança água, guarda-corpo, muros, fachadas nem o lado de fora. Em 705 pontos sorteados, o piso calculado foi comparado com a geometria: 12 diferem mais de 16 cm. Oito são o arredondamento dos degraus do zigurate (até 34 cm), duas são pessoas, que ainda não têm colisão, e dois são pano ou base de tenda.

## Custo

Triângulos e desenhos contados; **tempo de quadro e FPS não medidos**, por ordem do Felipe em 22/12/2026 (ambiente primeiro).

| Vista | Triângulos | Desenhos |
|---|---|---|
| Praça | 769 mil | 255 |
| Praça, do mercado | 772 mil | 260 |
| Terraço do zigurate | 800 mil | 218 |
| Via | 696 mil | 242 |
| Mercado | 702 mil | 252 |
| Escribas | 637 mil | 225 |
| Oferendas | 388 mil | 197 |
| Portão | 250 mil | 125 |

Antes dos três níveis de detalhe por peça, a pior vista tinha 1,2 milhão. O teto proposto para a praça, 600 mil e 150 desenhos, **ainda não foi atingido**.

## Ainda provisório

- Pessoas em pose fixa, só para escala. Sem som, noite nem rotina.
- As lojas em arco sob os jardins têm fundo escuro, sem interior.
- Em volta da cidade há só chão liso: falta encostar no terreno da ilha.

# No jogo (22/12/2026)

A praça foi portada para o terreno da ilha. Estado, medidas e pendências em `CONTINUAR.md`, item das cidades. Fotos em `previas/ukhumar-no-jogo/`.
