# Elysum: a obra

Fase 2, começada em 27/12/2026: morro, muro, vila, castelo e liça. A planta que manda é a cotada em [`previas/cidades-novas/`](../cidades-novas/LEIA.md).

Esta página usa **o mesmo código do jogo** (`16zh2`, `16zk`, `16zl`, `89zzj9`, `89zzl`) sobre o relevo medido da ilha: `python3 ferramentas/servidor.py 8806` e `http://localhost:8806/previas/elysum/`. Arraste para olhar, WASD para andar. Céu, luz e árvores da prévia são simples; os do jogo são outros.

## O que existe

- **Vila murada:** muro de pedra de 8 m com ameias, cubelos nos cantos e quatro portas entre torres (Brejo, Lago, Torneio, Castelo). **293 casas** de dois andares, de cal, pedra e telha: tabique avançado sobre a rua, solana corrida ou testada lisa com balcão. São fechadas.
- **Praça Maior:** seixo rolado, arcadas onde não há rua nem casa da planta, a picota no centro, e o lado da igreja aberto.
- **Entra-se em:** igreja de tijolo (nave com arcos, altar sem imagem), claustro, mercado coberto, cisterna de doze colunas, Sala da Mesa e capela do castelo.
- **Fechados:** torre da igreja, torre de menagem, moinhos, casas.
- **Castelo no morro:** recinto de 128 × 88 m, seis cubelos, porta de cotovelo com dois arcos, torre de menagem de 31 m, cavalariças. A **Sala da Mesa** é redonda, com 24 cadeiras; uma fica sempre vazia.
- **Subida do Castelo:** em ziguezague, cortada na encosta. 12 a 13% medidos na rampa e 5% na chegada; a planta antiga dava 31%.
- **Fora do muro:** praça de torneio com a tela de 90 m, arquibancada, seis tendas, bonecos de treino; três moinhos de torre (11 m de diâmetro, 16,6 m até a ponta do telhado, pás de 9,35 m) com pás que giram; olival, quadras muradas, fogueira de descanso na Porta do Brejo.
- **Usar:** descansar; olhar a cadeira, a água e a picota.

## Colisão

`audita()` no console varre a geometria entre 0,35 e 1,5 m do piso contra os círculos, em células de 20 cm. Na última varredura, 559 de 153 mil deixavam passar: 457 são cordas de tenda, de propósito; o resto é beira de pedra e pano. As 293 portas de casa e todos os lugares de entrar são alcançáveis a pé. A câmera para no muro e no cone da Sala.

## Mexer

A planta muda em `previas/cidades-novas/planta.py`; depois, `python3 ferramentas/elysum.py` grava `16zk`. Paredes, telhados, colisão, matérias e chegada na ilha são do **ofício comum** (`16zh2` para o chão, `89zzj9` para a obra), o mesmo de Teropolitata: mexer lá mexe nas duas. O seixo é `multicolored_pebble_floor`, Poly Haven, CC0; o tijolo é o do calçamento.

## Falta

Gente e rotina, sons, interior das casas e da torre de menagem, FPS medido.

## Muralha: como é feita (27/12)

- **Não usar `muro` de foto repetida em muralha.** O pano é uma malha (`casca`, em `89zzl`): alarga no pé, faz barriga, muda de altura por lanço; cubos a distância desigual, contrafortes, ameias diferentes ou caídas, rocha aflorando no pé.
- **Material `muralha`** (`89zzj9`): três alvenarias na mesma parede (bruta, remendo de lasca, fiadas grandes embaixo), escolhidas por ruído e casadas pela junta, mais furo de andaime, escorrido de chuva, líquen no alto, terra e musgo no pé. O atributo `alto` leva a altura do chão e a distância do topo.
- **Cor do lugar:** `tom`, na chamada da oficina, puxa pedra, cal, tijolo e barro para o chão de cada região. Teropolitata usa a mesma regra, mais fraca.
- **Referência:** muralha de Ávila (3 m de largura e 12 m de altura em média, cubos semicirculares; assenta na rocha, face de pedra bruta). Dos moinhos da Mancha só achamos a altura (10 a 12 m) e a forma; diâmetro e pás são proporção nossa, e o corpo passa do real de propósito para não sumir contra o muro.
