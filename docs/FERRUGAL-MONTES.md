# Ferrugal dos Montes Metalíferos: proposta da fase 1

## Para continuar daqui (22/12/2026)

| Situação | O quê |
|---|---|
| Pronto e aprovado | Fase 1: planta, alturas e volumes |
| Pronto e aprovado | Fase 2: trecho dos Ferreiros, portal e boca da mina |
| Pronto e aprovado | Fase 3: cidade completa, em `trecho/?cena=cidade` |
| **Aprovado por Felipe em 23/12/2026** | Fase 4, interiores: `trecho/?cena=fundo` (mina) e `trecho/?cena=salas`. No jogo desde 22/12 |
| No jogo desde 23/12 | Fase 4, gente nas salas e três turnos (ver "Gente e turnos") |
| Feito em 23/12 | Fase 5, auditoria (ver "Fase 5") |
| Feito em 23/12 | Sons gravados (ver "Sons"); falta o Felipe ouvir |
| Falta | Chuva e neve forte sem quadro medido |
| Decidido | Ferrugal é cidade humana de mineiros e ferreiros, sem anões (`docs/RECRIACAO.md`, 22/12/2026). Onde as fases 1 e 2 dizem anão, vale esta decisão |

A cidade, a mina e as quatro salas estão no jogo desde 22/12. O estado vivo está em [CONTINUAR.md](CONTINUAR.md).

**Mudança de lugar:** outra sessão avisou que, na ilha nova (plano B, 15 × 10 km), a praça de baixo passa de (-1885, -1595) para cerca de (-4250, -2700). A prévia usa só coordenadas da cidade (`u`, `v`), mas `atual.json` e `longe.json` guardam o relevo do lugar antigo. Quando o chão novo existir, é preciso medir os dois de novo e repetir os testes; paredões, cortes e volumes podem mudar.

Segundo a sessão da ilha, em 22/12/2026 (ainda não medido aqui):

- `UX` e `UZ` continuam iguais; `H0` passa de 52 para cerca de 80 m. A encosta e a chegada da estrada vão junto com a cidade.
- A partir de uns 430 m da praça o relevo é o do mapa novo. Por isso `longe.js` agora mede com `groundH`, e não com `V8.noroeste.altura`. A troca ainda não foi executada.
- Para gerar o jogo com a ilha: branch `ambiente/edificios` (de76c37), `previas/ilha-fase2/remenda.py` e depois `monta.py` com uma pasta vazia só para isso, porque ele apaga a pasta indicada.
- O lugar foi aprovado; o relevo em 3D ainda não. Vale medir de novo só depois dessa aprovação.
- Esporões, fim da estrada em `u` = -34 e `V8.ferrugalPlano` entram quando a planta nova de Ferrugal for para o jogo.

**Ferramentas:** ficam em `previas/ferrugal/ferramentas/`.

- `terreno.js`, `longe.js` e `gente.js` medem o jogo e gravam os três arquivos `.json`. O servidor precisa abrir a página do jogo.
- `alcance.js` e `conflitos.js` conferem a planta. `colisao.js` roda em `trecho/#foto`, e `robo-e-detalhe.js` em `trecho/#teste`.
- `main.js` executa qualquer um deles em janela oculta, com perfil isolado. Rode um por vez. Esta cópia ainda não foi executada: a que eu usei tinha caminhos desta máquina.
- `python3 -I baixa.py PASTA` baixa de novo as 13 texturas. As versões em uso já estão em `trecho/tex/`.
- Imagens: na página da prévia, `await foto('nome')` no console grava `t-nome.jpg` em `previas/ferrugal/`.


Prévia fora do jogo, em `previas/ferrugal/`. Nada disto está na cidade. `relevo.js` guarda todas as medidas; `planta.html` desenha planta e cortes a partir dele, e `index.html` monta a cena. Para abrir: `python3 previas/ferrugal/servidor.py . 8861` e `http://127.0.0.1:8861/previas/ferrugal/`.

Medidas em metros. `u` sobe a encosta, `v` vai para a direita de quem sobe. Altura 0 é a praça de hoje (52 m no mundo).

## O que existe hoje e o que acontece com cada coisa

| Hoje, medido no código | Na proposta |
|---|---|
| Praça e cinco terraços iguais de 7 m, um eixo reto | Sai. Entram três terraços desiguais: 0, +13 e +28 |
| Escada central, 28 degraus por lance, 58% | Sai. Entra a Rua dos Ferreiros, com curva, a 26% |
| 21 casas (`CIDADES.md` diz 25), de 6,5 a 8 × 6,5 m nas moradas | Saem os modelos. Entram 16 casas de 7,4 a 14 m de fachada e 4 obras grandes |
| Forja, 13 × 10 | Vira a fundição, 25 × 16, com três chaminés |
| Casa do Turno, com sino e quadro | Muda para o mercado, junto da escada da mina. O quadro vai junto; o sino do turno passa para a torre e há outro na boca da mina |
| Cantina, armazém e guincho | Ficam na função, mudam de lugar |
| Seis moradas abertas e dez moradores | Todos têm endereço novo na planta; as rotinas precisam de novos pontos |
| Trilho reto na encosta | Sai. O novo vai da mina ao pátio, com ramal para a fundição |
| Elevador de 16 m até a laje (+51) | Sai. O guincho passa a servir a carga entre mercado e guilda |
| Galeria velha e câmara do Turno Perdido (+51) | Descem para dentro da mina, como ramal trancado. Mesmas medidas, chefe, grade e dados salvos |
| 7 interações, 6 portas, 51 obstáculos, 10 trechos de muro | Refeitos nos lugares novos. As falas que citam a laje (`88h`, linhas 22 e 25) mudam |
| Estrada, chega em u ≈ 0, v ≈ 0 | Fica. Só o fim muda, ver abaixo |

## Alturas e subidas

| Nível | Altura |
|---|---|
| Pátio de minério | 0 |
| Fundição / oficinas da rua / casa do martelo | +0,9 / +2,4 e +6,6 / +3 |
| Plataforma da mina | +4,5 |
| Mercado / mercado alto | +13 / +14,2 |
| Guilda / soleira do portal / adro | +28 / +29,6 / +30,4 |

| Subida | De → até | Comprimento | Degraus | Inclinação |
|---|---|---|---|---|
| Rua dos Ferreiros | 0 → 13 | 49,8 | 81 de 16 cm | 26% |
| Escada da Levada | 0 → 13 | 27,0 | 72 de 18 cm | 48% |
| Rampa do trilho | 0 → 4,5 | 41,7 | liso | 11% |
| Escada do Turno | 4,5 → 13 | 17,0 | 48 de 18 cm | 50% |
| Escadaria da Muralha | 14,2 → 28 | 37,5 | 81 de 17 cm | 37% |
| Escada do Adro | 13 → 28 | 30,0 | 83 de 18 cm | 50% |

A pior subida é mais suave que a de hoje (58%). O jogo não limita a altura do degrau: ele reduz o passo na ladeira. O teste usou regra mais dura que a dos moradores: células de 0,4 m, desnível máximo de 0,3 m. Os 14 pontos testados foram alcançados a pé a partir da estrada, incluindo mina, portal, adro e salão. São cerca de 11.700 m² andáveis. Nenhum prédio encosta em outro, em escada ou no canal (`conflitos()` devolve lista vazia).

## Água

A água nasce na rocha atrás da igreja e desce 35 m em cerca de 205 m de percurso. Vazão adotada: 0,22 m³/s. A potência é calculada, não simulada.

| Roda | Diâmetro | Queda | Potência | Move |
|---|---|---|---|---|
| Fole, no mercado | 9,0 | 10,0 | 14,0 kW | dois foles, por hastes de madeira de cerca de 83 m sobre o muro |
| Martelo, na rua | 7,6 | 8,5 | 11,9 kW | martelo de forja |
| Pilão, no pátio | 5,0 | 3,1 | 3,3 kW | pilão de minério |

As hastes existiram de verdade nas minas do Harz e dos Montes Metalíferos. A cidade fica no ponto mais baixo do vale, então a água não tem para onde correr: ela sai por uma galeria de esgotamento em (−33, 48), a −3,8 m.

## Tamanhos e vistas

| Peça | Medida | Contra uma casa (cerca de 12 m até a cumeeira) |
|---|---|---|
| Porta de casa / térreo | 1,4 × 2,6 / pé-direito 3,9 | morador de hoje mede até 2,13 m, com chapéu |
| Boca da mina | vão 5,4 × 6,2, frente de 15,5 | 1,3 vez |
| Chaminés | topo entre +30 e +34 | cerca de 2,7 vezes |
| Portal dos anões | vão 6,8 × 10,5, frente de 27 | 2,2 vezes |
| Igreja / torre | cumeeira a 19 / ponta a 45 acima do adro | 1,6 / 3,7 vezes |

- **Do pátio:** fundição e chaminés na frente, a rua subindo, a torre como ponto mais alto. A mina fica à esquerda, na plataforma. O portal não aparece inteiro; é a surpresa do alto.
- **Do mercado:** oficinas de um lado, muralha de 14 m do outro. A torre some atrás do muro perto dele.
- **Da guilda:** portal e igreja de um lado; do outro, telhados, chaminés e o vale.

## Mina e salão

O piso do jogo guarda uma altura por ponto. Por isso só a boca fica no mapa: 12 m de túnel na mina (piso +4,5) e 14 m no portal (piso +29,6). O fundo vira zona própria, como o porão dos selos e a cripta. O salão tem reserva de 48 × 36 × 17 m. Sua planta passa por baixo da galeria atual. A rocha acima das duas bocas precisa ficar bloqueada ao passo. As pontes cobrem só o canal; ninguém passa por baixo.

## O que o relevo exige de fora

- **Terreno:** dois esporões de rocha, em v ≈ ±60 a ±150, e afloramentos na encosta. Hoje a rampa é lisa demais para fechar uma cidade de montanha.
- **Escavação:** cerca de 176 mil m³ de corte, contra 89 mil hoje. É conta de volume, não de custo no jogo.
- **Estrada:** os últimos 35 m, de u = −34 a 0, passam a ser o pátio. A estrada termina em u ≈ −34, na altura 0; hoje ela chega ali a cerca de 0,9 m, então precisa de rebaixo suave.
- **Colisão:** a exceção `V8.ferrugalPlano` (`16b`) tem de cobrir a planta nova. Esse arquivo está em edição em outra sessão.

## Custo da prévia, medido

Cena sozinha, 1600 × 900, Apple M1, mediana de 9 quadros, contexto íntegro. A máquina estava muito carregada (carga entre 22 e 32), então os tempos variaram e servem só de ordem de grandeza. **Não é o FPS do jogo.**

| Vista | Triângulos sem / com sombra | Desenhos sem / com sombra | Tempo com sombra |
|---|---|---|---|
| Chegada | 2,88 / 5,45 mi | 631 / 1082 | 171 ms |
| Pátio | 2,77 / 5,23 mi | 537 / 952 | 136 ms |
| Boca da mina | 2,03 / 4,06 mi | 296 / 544 | 53 ms |
| Mercado | 2,12 / 4,64 mi | 378 / 778 | 66 ms |
| Guilda | 1,51 / 3,82 mi | 214 / 515 | 56 ms |
| Portal | 1,44 / 3,36 mi | 187 / 396 | 47 ms |

É pesada demais para o jogo: cada bloco de pedra é uma peça solta. A malha da cidade de hoje tem cerca de 129 mil triângulos no total.

**Tetos propostos, sem a sombra, a confirmar no M1 quando o Felipe liberar a medição de FPS:**

| Vista | Triângulos | Desenhos |
|---|---|---|
| Pátio de minério | 600 mil | 150 |
| Mercado | 450 mil | 120 |
| Terraço da guilda | 450 mil | 110 |
| Boca da mina | 300 mil | 90 |
| Salão dos anões | 400 mil | 100 |

## Modelos e texturas

**Servem do jogo:** os moradores, `cobblestone_floor_04` e `rock_wall_08` (Poly Haven, CC0), `madeira_diff` e `megalito_diff` (origem em `CREDITOS.md`). Da prévia de Ukhumar vieram `pedra-c` e `basalto-c`, feitas de fotos CC0 do [ambientCG](https://ambientcg.com). Nada foi baixado nesta fase.

**Faltam:** ardósia, reboco com fuligem, ferro e bronze em foto; roda, vagonete, foles, martelo e pilão com acabamento; sino; ferramentas de ofício; sons gravados de roda, martelo, fole e sino.

## Ainda provisório

- As pessoas são moradores atuais em pose fixa, só para escala. Alguns aparecem com espada na mão.
- As estátuas e o relevo do portal são esboço de volume. O rosto precisa de escultura melhor.
- Os paredões perto da mina estão escuros e com textura esticada em alguns pontos.
- Interiores, colisão, som, rotina e animação não existem na prévia. A névoa e a fumaça são simples.

## Fase 2: trecho de prova, portal e boca da mina

Nome oficial, por ordem do Felipe em 22/12/2026: **Ferrugal, a da Forja**. A prévia fica em `previas/ferrugal/trecho/` e continua fora do jogo. A gente, as rotinas e a medição de FPS ficam para depois; nenhum desempenho é declarado aqui.

Para abrir, com o servidor da fase 1 no ar:

- `http://127.0.0.1:8861/previas/ferrugal/trecho/`: trecho dos Ferreiros, para caminhar. WASD anda, arrastar olha, Shift corre, N troca dia e noite, V passa pelas vistas.
- `…/trecho/?cena=portal` e `…/trecho/?cena=mina`: portal dos anões e boca da mina, em vista parada.

| Parte | O que foi modelado |
|---|---|
| Rua dos Ferreiros | Degraus em pedras separadas, com pisada gasta e dobra fechada; guardas em ressaltos; neve só nas beiras |
| Cascata e levada | Seis poços com vertedouro, lençol de queda, espuma e vapor; canal de pedra no pátio e no mercado; calha de madeira com comporta, vazamento e gelo |
| Roda do martelo | Ø 7,6 m, 36 cubos, coroas de cambas em duas camadas, eixo com cintas; move engrenagem, eixo de cames e martelo |
| Casa do martelo | Galpão aberto de 12 × 12 m com tesouras, forja, bigorna e trabalho à vista |
| Oficinas | Arco de aduelas, enxaimel lavrado, telhado de ardósia peça a peça, forja ou rebolo dentro |
| Muralha do mercado | Fiadas irregulares, contrafortes, drenos com gelo |
| Portal | Pórtico talhado com runas, medalhão, quatro arquivoltas e folhas de carvalho ferrado; dois guardas de 17 m esculpidos de novo |
| Boca da mina | Três ordens de aduelas, frontão, contrafortes, grade, cambotas, trilho e sino do turno |
| Paredões | Rocha em volume, com estratos inclinados e juntas; saiu a textura esticada |

Cada peça de detalhe tem versão de perto e de longe, trocada por quadra de 16 m.

### Materiais

Treze conjuntos do [Poly Haven](https://polyhaven.com), todos CC0, com cor, relevo e rugosidade. O download somou 26 MB, mais 5,7 MB de miniaturas para a escolha; no repositório ficaram 15 MB em 1024 px.

| Uso | Conjunto |
|---|---|
| Pedra lavrada e esculturas | `rock_boulder_dry` |
| Paredão | `dark_rock_02` |
| Alvenaria | `castle_wall_varriation` |
| Reboco | `worn_mossy_plasterwall` |
| Vigas e tábuas | `old_planks_02`, `weathered_brown_planks` |
| Ardósia de perto e de longe | `rock_surface`, `roof_slates_03` |
| Calçamento e lama | `cobblestone_floor_08`, `brown_mud_rocks_01` |
| Neve | `snow_02` |
| Ferro e tijolo | `rust_coarse_01`, `medieval_red_brick` |

Fuligem, musgo, umidade, poça e neve entram por cima, conforme o lugar. O bronze usa a foto do ferro com outra cor. Quando o material entrar no jogo, os créditos vão para `CREDITOS.md` e `REFERENCIAS-EDIFICIOS.md`.

### Colisão do trecho

A colisão é lida da própria geometria: cubos de 25 cm, entre 50 cm e 1,75 m acima do piso, mais as peças baixas e o martelo em movimento. Resultado em 22/12/2026, com passo de 30 cm:

- **Alcança** 2.066 m²: rua inteira, as duas oficinas por dentro, casa do martelo até o fundo, calçada da roda, escada do moinho, ponte, outro lado da levada e mercado.
- **Não atravessa** cascata, levada, poço da roda, muros nem bigorna.
- **Robô de teclas:** 367 m em rumos sorteados, nenhuma parada dentro de obstáculo e nenhum salto de altura.
- **Piso desenhado contra piso da colisão:** 39 de 22.958 pontos diferem mais de 15 cm. Pelas posições, são juntas entre pedras e tábuas e as bordas da ponte.
- **Níveis de detalhe:** em três vistas, nenhuma quadra mostra as duas versões ao mesmo tempo.

Obstáculos com menos de 50 cm de altura que não estão na lista de peças ainda deixam o pé passar.

### Ainda provisório na fase 2

- As pessoas são moradores atuais, parados, só para escala.
- Igreja, guilda e fundição aparecem no fundo como volume; a arquitetura delas é da fase 3.
- Portal e mina ainda não têm modo de caminhar nem teste de colisão.
- Salões, galeria da mina e andares de cima são da fase 4.
- Não há som.

## Fase 3: a cidade completa

**Para ver:** `python3 previas/ferrugal/servidor.py . 8861` e `http://127.0.0.1:8861/previas/ferrugal/trecho/?cena=cidade`. WASD anda, arrastar olha, Shift corre, N troca dia e noite, V passa pelas vistas. Imagens em `previas/ferrugal/f3/`.

**De onde veio:** a sessão principal montou a primeira versão da cidade (`c138dec` e o que veio logo depois: `trecho/obras.js` e os guardas). O Felipe decidiu que a fase continuava na sessão de Ferrugal, que partiu dessa base.

| Parte | O que há |
|---|---|
| Fundição | três vãos em arco, três fornos de cuba (dois acesos), canais de corrida, foles, grua com cadinho, lanternim e três chaminés cintadas |
| Mercado | 14 bancas de seis ofícios, chafariz, dois níveis, casamatas em arco sob a Escadaria da Muralha, roda alta, tanque e hastes que levam a força aos foles |
| Guilda | casa em dois andares sobre arcada, torrinha, Bloco do Primeiro Veio, mural, pátio de trabalho |
| Igreja | nave com ameias e contrafortes, torre com sinos e relógio, cemitério, adro murado |
| Mina velha | portal da fase 2, agora com **um mineiro e uma ferreira humanos** no lugar dos anões, com rosto esculpido em malha mais fina, e cinco lâmpadas na soleira |
| Pátio | trilhos com a rampa da mina, guindaste de roda, pilão e lavagem de minério, balança, carroças, trenós, lingotes, escoras |

**Sombra, fumaça e noite:** cada chaminé solta uma pluma contínua, mais escura nas da fundição, e a fuligem marca telhados e chão a sotavento. A luz das lanternas, fogos e janelas é calculada uma vez por superfície, com sombra, e aparece a qualquer distância; perto da câmera, sete luzes vivas completam.

### Mudanças na planta

- O terraço da guilda avança até o topo da Escada do Adro, que terminava na rocha.
- A Escada do Turno ganhou patamar no pé.
- O adro começa em `u` = 66,2, e não 68: sem isso a torre fechava o caminho para o cemitério.
- O canto do pátio vai até `v` = 51, com muro em volta da boca do esgoto.

### Testes

`ferramentas/colisao-cidade.js`, em `trecho/?cena=cidade#teste`: inunda a cidade a partir da estrada em células de 30 cm, confere 34 lugares que devem ser alcançados e 16 que não devem, compara o piso da colisão com o desenhado, verifica a troca de detalhe em cinco vistas e solta um robô em 15 pontos. Resultado em 22/12/2026, no código final: 111.293 células (10.016 m²), nenhum lugar inacessível, nenhum invadido; 642 m de robô sem célula ocupada nem salto; nenhuma quadra com duas versões ou vazia. Em 191 células (0,2%), quase todas em beiras, o piso desenhado não coincide com o da colisão: 154 sem piso no ponto exato e as outras com até 1,1 m de diferença. Fica para a auditoria da fase 5.

O primeiro teste achou a mina, a Escada da Levada e o mercado sul inacessíveis, e trechos em que se andaria sobre a água. Tudo isso foi corrigido.

Da lista de defeitos que a sessão principal deixou em `cidades/ferrugal-fase3`, foram corrigidos os rostos, a fresta na entrada do pátio, a banca sobre o canal, o pé da Escada do Turno, a neve no alto da Escadaria da Muralha, o relógio e as câmeras. As cenas `trecho`, `portal` e `mina` foram abertas de novo depois das mudanças, sem erro.

### Ainda provisório na fase 3

- **Desempenho não medido.** A vista geral desenha cerca de 4,3 milhões de triângulos, contando a sombra. Isso é informação, não aprovação: reduzir fica para a fase 5.
- O relevo em volta ainda é o do lugar antigo da ilha.
- As portas não abrem. Só se entra na fundição e nas oficinas abertas.
- As pessoas são modelos antigos, postas só para dar escala.
- Faltam os sons.

## Fase 4: interiores

**Para ver:** o mesmo servidor da fase 3, com `trecho/?cena=fundo` e `trecho/?cena=salas`. As teclas são as mesmas. Imagens em `previas/ferrugal/f4/`.

Cada interior é zona própria, com origem na porta. No mapa fica só a boca ou a fachada.

| Lugar | O que há | Código |
|---|---|---|
| Galeria | porta de ar, escoras, pranchas, trilho e esgoto coberto | `fundo.js` |
| Sala do turno | mesa, fogão, quadro e cabides de lâmpadas com **cinco ganchos vazios** | `fundo.js` |
| Câmara da roda | roda de 9,4 m movida pela levada, varas de bomba e passadiço sobre o poço | `fundo.js` |
| Salão do veio | 38 × 31 m, três pilares deixados na rocha, andaimes de três níveis, veio de quartzo e minério, poço com tonel, nicho com duas lamparinas | `fundo.js` |
| Galeria do Turno Perdido | grade com corrente, ramal de 30 m e câmara de 22 × 22 m com cinco bigornas, cinco lâmpadas apagadas e o quadro com a sétima fila aberta | `fundo.js` |
| Igreja | abóbada de nervuras em rede, coro com órgão, retábulo do ofício, cinco lápides (uma lisa) | `salas.js` |
| Casa da guilda | mesa do conselho, lareira, maquete da serra, balança, estandartes e livros | `salas.js` |
| Cantina | fogão, mesa comprida e a mesa posta com cinco tigelas | `salas.js` |
| Casa do Turno | quadro, livro de ponto, corda do sino, estufa e capas | `salas.js` |

A ferraria, a oficina da afiadora, a casa do martelo e a fundição já eram abertas desde as fases 2 e 3.

### Testes (22/12/2026)

- `ferramentas/colisao-mina.js`: 1.010 m² andáveis até a grade e 472 m² depois dela. Nenhum lugar inacessível; poço, rocha e ramal trancado não são invadidos; 1.376 m de robô sem entrar na rocha.
- `ferramentas/colisao-salas.js`: igreja 98 m², guilda 140, cantina 41, Casa do Turno 55. Nada inacessível nem invadido.
- Mina: 711 mil triângulos no total, sem níveis de detalhe. As quatro salas juntas: 152 mil. **Desempenho não medido.**

### Gente e turnos (23/12/2026)

Código: `src/v8/88h-ferrugal-gente.js` (quem é, horário) e `src/v8/89zg-ferrugal-dentro.js` (o que se vê dentro das salas). O horário diz `S(hora,'sala')`: a pessoa entra pela porta da rua, some dali e está lá dentro, com a mesma conversa e a mesma memória. Não há figurante.

| Turno | Quem | Onde trabalha |
|---|---|---|
| Seis às duas | Firmo Candeia, Justa Meia-Pedra | boca da mina, lavagem |
| Duas às dez | Valdo Escora, Crispim Três-Ossos | boca da mina, plataforma |
| Dez às seis | Isaura Brasa-Mansa, Bastião Surdo | fundição, boca da mina |

Antes e depois do turno os dois riscam o quadro e sentam na Casa do Turno, e depois comem na cantina. Os dez moradores antigos também passam pelas salas: Dulce na cantina o dia todo, Celina e Saturnino na igreja, Brígida, Agostinho e Nicolau na guilda.

**Conferido em cópia isolada (23/12):** 88 trajetos de rua entre postos, todos com caminho; ocupação das quatro salas em 19 horas do dia; a troca das duas da tarde vista por dentro; volta para a rua; conversa com quem está sentado; nenhum erro. Cantina com seis pessoas, 1920×1080, M1 com outras sessões abertas: 26 ms por quadro, contra 20 ms sem gente. Fotos `gente-*.jpg` em `previas/ferrugal-no-jogo/`.

**Não conferido:** um dia inteiro sem pular horas.

### Ainda provisório na fase 4

- Não se sobe nos andaimes nem no coro.
- A grade não abre na prévia, e o chefe e os dados salvos continuam no código atual do jogo.
- Os andares de cima das casas e as outras casas ficam fechados.
- Faltam os sons.

## Fase 5: auditoria (23/12/2026)

Roteiros em `ferramentas/foto/ferrugal/`. `auditoria.json` põe a cidade inteira numa grade de 15 cm e procura o que não encosta em nada, o que o corpo atravessa e onde o piso desenhado não bate com o piso do passo.

| O que se procurou | Achado | Situação |
|---|---|---|
| Objeto flutuando | 23 suspeitas. Reais: oito lanternas sem corrente, as vigas dos foles fora do eixo das hastes, cadinho solto da grua | Corrigidos na prévia e assados de novo. Sobram 13 avisos: vistos de perto o sino, o estandarte, três braseiros e a lanterna da galeria, que encostam (folga de centímetros); não vistos dois lampiões atrás do portal fechado, peças do martelo e um lampião da lavagem |
| Corpo atravessa | 6 m²: escoras e tapume da galeria da plataforma, escoras da casa do martelo | De 158 células sobram 7, seis delas em u 108,7, atrás do portal fechado (`ferramentas/assados/ferrugal-escoras.json`, somado à grade por `ferrugal.py`). Os 88 trajetos dos moradores e os 24 lugares continuam alcançáveis |
| Parede invisível | 2.500 células sem parede: poço da roda, canais, calha da lavagem e grade da mina | São guardas de propósito |
| Pé sem chão | nenhum lugar | |
| Chão quase preto | calçamento, poça e fuligem escuros demais no céu do jogo | Clareados em `ferrugal.py`; a prévia não mudou |
| Muro com topo de terra | limo forte demais | Reduzido à metade |
| Fogo apagado | lareira da guilda e fogão da cantina só com brasa | Chama acesa, só com você na sala |

**Quadro no M1, na tomada, uma cópia do jogo por vez, 1920×1080 (médio / pior 5%):** pátio 34 / 44 ms, mercado 28 / 33, guilda (terraço) 30 / 33, adro 25 / 29, rua 26 / 30, plataforma 24 / 30, quadro 22 / 26, mina (boca) 21 / 23; de noite, pátio 27 / 30 e mercado 25 / 28. Salas com gente: 16,6 ms, no teto da tela. O pátio repetido depois de juntar a main deu 28 / 31, e a cantina 19 / 33: o pátio, logo ao chegar, fica no limite dos 30 FPS.

**Salvar na cantina com seis pessoas e continuar:** funciona; todos voltam aos lugares.

**Continua simples ou por fazer:** não se sobe nos andaimes nem no coro; casas particulares fechadas.

## Sons (23/12/2026)

`src/v8/88i8-ferrugal-som.js`; gravações e autores em [CREDITOS.md](CREDITOS.md). Nada é sintetizado.

| Som | Quando e onde |
|---|---|
| Martelo d'água | no quadro em que a cabeça cai, a cada 2,7 s |
| Foles da fundição | sempre: quem os toca é a roda |
| Roda, levada, lavagem, fornos, braseiros | laço que cresce ao chegar perto |
| Bigorna, pá, pedra de amolar, picareta, vagonete, corrente do guincho | só enquanto a pessoa daquele ofício está no posto, trabalhando |
| Sino da troca | três batidas às 6h, 14h e 22h; nas salas chega abafado. Substitui o tom sintetizado que havia em `88h` |
| Sineta da Casa do Turno | um quarto de hora antes de cada troca |
| Conversa da cantina | conforme quantos estão lá dentro; vaza pela porta |
| Gotas | dentro da mina |

Em noite de névoa ou temporal a cidade se tranca, e os ofícios calam com ela (regra geral do jogo). No portal da mina velha não há som, de propósito: a história diz isso. Volumes acertados por conta, não de ouvido. Quadro no mercado, a versão com sons contra a anterior, uma logo após a outra: 27 a 31 ms contra 28 a 33.
Conferência: `ferramentas/foto/ferrugal/sons.json`.

## Ordem das próximas fases

Pedido do Felipe em 22/12/2026: primeiro modelagem, texturas e ambiente; depois FPS, pessoas e rotinas.

- **Fase 2, depois de aprovada:** arquitetura, materiais em foto (ardósia, reboco com fuligem, ferro, bronze, pedra) e ambiente (rocha, neve, água, fumaça, luz), ainda em prévia. Entram também as estátuas do portal e os paredões da mina.
- **Continuam valendo:** níveis de detalhe e teste de colisão.
- **Ficam para depois:** medição de FPS, moradores e rotinas. Até lá, nenhum desempenho é declarado.

## Decisões do Felipe

1. **Aprovar a planta e os volumes** para a fase 2.
2. **Sem anões em Ferrugal** (22/12/2026): a cidade é humana, de mineiros e ferreiros. Borin, Dwalin e Thrain não vêm para cá.
3. **Galeria do Turno Perdido** desce da laje para dentro da mina.
