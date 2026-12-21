# Kit modular de arquitetura

Kit de peças para montar as casas da vila e das cinco cidades: fundação, paredes, portas, janelas, telhados, trims e decoração. Mesmo kit, identidade própria por lugar: muda material, proporção, telhado, decoração e riqueza, nunca um filtro de cor sobre a mesma casa.

Cada fase termina numa prévia em tamanho real, aprovada antes da fase seguinte.

## Fases

| Fase | Estado |
|---|---|
| 1. Estudo das referências | feito: ficha com o padrão herdado e o que fica de fora |
| 2. Biblioteca de texturas PBR | parede de prova feita com materiais procedurais provisórios; fotos CC0 por baixar |
| 3. Peças do kit com relevo, encaixe e colisão | por fazer |
| 4. Lineup pobre, média e rica, comparado com o concept | por fazer |
| 5. Rua e praça enlameadas com mercado, carroça, poça e lampião | por fazer |
| 6. Vila da neblina montada com o kit | por fazer |
| 7. Cinco cidades com identidade própria | por fazer |
| 8. Indoor, rotina e noite trancada | por fazer |
| 9. Auditorias de bugs, polígonos, cor, licença e desempenho no M1 | por fazer |

## Referências

Estudadas como padrão, nunca baixadas nem copiadas: o post "Chronicles: Medieval Architecture early WIP", de Luke Adwick, no ArtStation; o concept aprovado do Barathrum; a janela da catedral com o lampião forjado. Demon's Souls (2020) decide os conflitos de tratamento.

**O kit herda:** casa enxaimel de dois a três andares sobre base de pedra, andar de cima avançando sobre a rua, telhado ocupando quase metade da altura, viga escura saliente com braço curvo e diagonal, reboco recuado entre as vigas, palha grossa em camadas com musgo onde a água fica, lama com volume, poça com reflexo, pedra de passagem afundada, mercado debaixo do andar em balanço, luz nublada e névoa de profundidade. O kit exposto da referência confirma a abordagem: poucas peças por tipo de parede, trims de viga e placas de telhado separadas.

**Fica de fora:** qualquer asset do Chronicles; geometria no nível de Nanite e Lumen, que o M1 não sustenta; lona vermelha saturada (o carmesim é do pacto); rua limpa e lama sem causa; uma paleta só para todas as cidades.

## Medidas iniciais, por confirmar

- Grade de 1 m; módulo de parede de 2 m de largura por 3 m de andar.
- Porta de 1,1 x 2,1 m, para um personagem de 1,80 m (altura ainda não confirmada).
- Andar em balanço de 0,4 a 0,6 m; fundação de pedra de 0,6 a 1,2 m.
- Palha a 50-60 graus; ardósia e telha de madeira a 40-45 graus.
- Textura: 512 px por metro no primeiro plano, 256 no fundo.

## Fase 2: parede de prova

Script: `ferramentas/kit_parede_de_prova.py` (Blender 5.3, Cycles). Prévias: `previas/41` a `44`.

- Parede enxaimel de 2 x 3 m sobre fundação de pedra de 1 m, com vigas de 20 x 22 cm saindo 3 cm do reboco.
- 21 pedras com volume e canto chanfrado, argamassa recuada.
- Janela de losango com chumbo, 0,58 x 0,62 m, acesa ao entardecer.
- Palha em 11 cursos a 50 graus, beiral de 0,45 m.
- Lama com sulco, linha de goteira sob o beiral e poça.
- Desgaste com causa: musgo no topo das pedras e na fiada de baixo, umidade subindo, escorrido sob o frechal e o peitoril, respingo de lama no reboco, falhas mostrando o pau-a-pique.

**Materiais provisórios.** Todos os materiais são procedurais, feitos pelo próprio script: pedra, argamassa, carvalho, cal, palha, vidro, ferro, lama e água. Nenhuma textura de terceiros. O brief pede foto CC0 como textura principal, então esta prévia vale para geometria, medida e lógica do desgaste, não para o acabamento final. A troca pelas fotos da Poly Haven e do ambientCG (cor, normal, roughness e AO, com crédito em `CREDITOS.md`) espera o download, que a rede do ambiente de nuvem recusou.

**Polígonos, medidos na cena do Blender:**

| Parte | Triângulos |
|---|---:|
| Reboco | 153 mil |
| Pedras | 151 mil |
| Vigas, caibros, verga e peitoril | 90 mil |
| Argamassa | 31 mil |
| Palha | 35.200 fios (partículas) |
| Lama do chão | 653 mil |

A peça é de render, não de jogo: só a parede passa de 400 mil triângulos, e a palha é feita de fios. Para entrar no jogo, o relevo precisa ser assado em mapas de normal e AO sobre uma malha leve, e a palha virar cards com alpha. FPS no M1 não foi medido.

**Limites vistos na prévia:** pedra com cara de almofada e veio desenhado, madeira com cara de pintura, reboco limpo demais e palha que lê como pelo de perto. São os pontos que a foto CC0 resolve.
