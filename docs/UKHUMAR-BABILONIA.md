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
