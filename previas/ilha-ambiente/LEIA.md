# Ambiente da ilha

Aprovado por Felipe em 22/12 e **dentro do jogo**. As fotos desta pasta são da prévia; depois delas os rochedos da orla foram assentados mais fundo e três pedras saíram das trilhas.

Código em `src/v8/89x-ilha-chao.js`, `89y-ilha-mata.js` e `89z-ilha-ruinas.js`; texturas em `assets/ilha/`, malhas em `assets/ilha.bin` (feitas por `ferramentas/ilha_modelos.py`).

## O que tem

- **Chão** (`89x`): oito fotos (urze com pedra, relva, capim seco, chão de bosque, rocha, falésia com musgo, neve, cascalho), com relevo. Perto e longe usam a mesma conta de cor. Só pesa nas terras novas; perto das cidades some.
- **Cordilheira**: aresta e canaleta nos picos, só acima de 112 m e longe das trilhas.
- **Mata** (`89y`): três abetos com ramo e casca de fotografia, em três níveis de detalhe; o mais leve chega a 1 km. Rochedo, pedra com musgo, tronco, toco e samambaia escaneados. Madeira trazida pelo mar na praia.
- **Ruínas** (`89z`), com nomes provisórios, só para saber qual é qual:

| Ruína | Onde | x, z |
|---|---|---|
| Farol | cauda do sudeste | 6865, 4315 |
| Capela sem teto e cemitério | baía de seixo, ao sul | 259, 4143 |
| Aldeia vazia, sete casas e cercados | oeste | −5397, 2134 |
| Torre e muralha | pé da cordilheira | −4287, −4663 |
| Antas e fileira de pedras | perna do sudoeste | −3402, 5562 |
| Aqueduto quebrado | terra seca do sudeste | 5246, 2979 |

## Checado na cópia de teste

- Porta da capela, do farol, da torre e de uma casa da aldeia, arco do aqueduto: passa. Paredes e pilar: seguram.
- Nenhuma pedra ou árvore nova em cima das cinco trilhas, percorridas de ponta a ponta. Orla de 80 km sem degrau nem empurrão.
- O chão das cidades é o mesmo do commit da ilha (ee216fa). Nenhum erro registrado.
- FPS não medido, por ordem de Felipe. O arquivo passa de 21 para 30 MB.

## Proposta para o mapa da Província (desenho de Felipe; nada foi trocado)

Manter o desenho e a letra, e só somar em volta a linha da costa de `previas/85-ilha-mapa.png`: braço de montanhas ao norte, mar de dentro, baía ao sul, três ilhas de fora. As ruínas entrariam como marca pequena, só depois de visitadas.

## Créditos

Tudo do [Poly Haven](https://polyhaven.com), CC0 (`https://polyhaven.com/a/NOME`).

- Chão e parede: coast_sand_rocks_02, leafy_grass, withered_grass, forest_leaves_02, rock_face_03, aerial_rocks_02, snow_02, forest_ground_04, old_stone_wall, castle_wall_slates.
- Ramo e casca: fir_tree_01 (só as fotos; a árvore é modelada aqui).
- Escaneados: namaqualand_cliff_01, namaqualand_boulder_02, boulder_01, rock_face_01, rock_moss_set_01, dead_tree_trunk_02, tree_stump_01, fern_02. Malha reduzida por `ferramentas/ilha_modelos.py`.
