# Derradeira, a da Fronteira: igreja fortificada, proposta da fase 1

Prévia fora do jogo, em `previas/derradeira/` (`index.html` monta a cena, `planta.html` desenha planta e cortes). **Nada disto está na cidade.** As medidas saem de `relevo.js`, aplicado sobre `planta-atual.json`, que é o chão e a cidade lidos do código de hoje. `u` cresce no sentido de quem chega; `v` cresce para a esquerda (norte).

A ideia: o portão da névoa fica embaixo, onde a estrada já chega pela baixada de 50 m. A rua sobe até a igreja, que continua onde está. A névoa se junta na baixada, entra pelo portão e sobe a rua.

## O que existe hoje e o que acontece com cada coisa

| Hoje | Proposta |
|---|---|
| Platô plano de 95 m de raio, a 64,0 m | **Sai.** Vira rua em ladeira, largo e outeiro da igreja |
| 17 casas de casca de pedra; 5 abrem, com miolo de 5–8 × 5–9 m | **Saem.** 17 casas novas, mais a estalagem e a Casa de Receber |
| Nave 56 × 24 m, porta em u 16 | **Fica** no lugar; piso sobe de 64,0 para 66,5 m |
| Torre em u 11,5, v −4 | **Fica** no lugar; mais fina, agulha a 61 m do pátio (hoje cerca de 52 m) |
| Cripta e missão de Ambrósio | **Ficam.** A descida continua no pé da torre |
| Altar, bênção, missa das 6h54, sino às 6, 12, 18 e meia-noite | **Ficam**, com a nova altura do piso |
| Cruzeiro no adro | **Muda** para o largo, diante da porta fortificada |
| Cemitério, u −70 a 78, v −108 a −34 | **Muda pouco:** 150 × 68 m, v −114 a −46; portão de u 4 para u −30 |
| 8 moradores com agenda | **Ficam.** Casas, rotas e horários precisam ser refeitos |
| 133 caixas de colisão e 1 círculo | **Saem** e são refeitas junto com cada peça |
| Estrada até a cidade | **Muda** só no trecho final (ver abaixo) |

## Níveis e larguras

| Lugar | Altura | Medida |
|---|---|---|
| Estrada na baixada | 50,4 m | — |
| Portão da névoa | 51,0 m | vão de 5,1 m; postigo de 1,15 m ao lado |
| Poço, estalagem e quadro | cerca de 57,5 m | rua abre no meio da ladeira |
| Largo do cruzeiro | 63,7 a 64,7 m | rua abre para cerca de 20 m |
| Caminho entre os muros | 65,2 m | fortaleza de 112 × 82 m |
| Pátio e nave | 66,5 m | rampa mansa na frente da igreja |
| Caminho de ronda | 72,2 m | 7 m acima do caminho entre os muros |

- **Rua:** 160 m, com 9,4 m de fachada a fachada. Valeta de 1,24 m, com 0,55 m de fundo.
- **Subida:** 13,7 m do portão ao largo, média de 8,6%. O ponto mais forte tem 17%, na soleira da fortaleza. Pela conta atual do jogo, a ladeira média tira cerca de 3% da velocidade. São uns 40 s andando ou 25 s correndo.
- **Encosta:** no chão mexido, a maior tem 43%, do lado de fora da paliçada. O chão novo morre no terreno natural em até 64 m.
- **Terra:** 125 mil m³ de corte e 87 mil m³ de aterro. O corte mais fundo tem 6,6 m.
- **Casas:** frente de 7,4 a 8,8 m, fundo de 13 a 16,5 m, cumeeira de 8 a 12 m. A estalagem tem 13,6 m de frente.
- **Paliçada:** cerca de 310 m, com falhas remendadas por porta velha e carroça virada.

## O que se vê

- **Do portão:** o topo da torre sineira aparece a 20,6° acima do horizonte e a torre da porta da igreja a 12,1°. Cabem no campo de visão de 60° do jogo.
- **Do poço:** a torre está a 32° e fecha a rua torta.
- **Tamanho:** a torre tem 61 m, de 5 a 7,5 vezes a altura de uma casa. A cumeeira da nave tem 30,5 m.

## Piso de uma altura por ponto

O jogo guarda uma só altura de piso por ponto, então nada andável pode ficar por cima de outro andável.

- **Ronda:** corre sobre a muralha de fora, que é maciça. O piso é o topo do muro. Ela se interrompe na torre da porta, porque ali se passa por baixo. As escadas são maciças, encostadas por dentro. **As escadas ainda não estão na cena.**
- **Celeiros:** ficam no térreo, encostados no muro de dentro, com pegada própria. O segundo andar é só visual.
- **Torre de vigia:** base fechada; anda-se só no topo, por escada externa.
- **Tábuas sobre a valeta:** levantam o piso; ninguém passa por baixo.
- **Entrada na igreja:** largo, arco com grade, adro aberto em rampa e a porta da nave. Tudo contínuo, sem troca de mapa. Até 1/1/2027 o muro de dentro fechava a frente, com a porta a 38° ao norte; a torre dela encostava na igreja, e da rua à nave sobrava uma volta de 253 m por trás. Felipe pediu para tirar esse muro. Ficou só o trecho que segura os celeiros (`FRENTE` em `relevo.js`).
- **Câmera:** debaixo do telhado da ronda, a câmera a 5,6 m não cabe. Precisa de solução na fase 4.

## Custo da prévia, medido

Cena sozinha, 1600 × 900, sombra de 4096, Apple M1, contexto gráfico válido, outros programas abertos. Mediana de 7 quadros por vista. **Não é o FPS do jogo.**

| Vista | Triângulos | Desenhos | Triângulos da sombra | Tempo |
|---|---|---|---|---|
| Chegada | 3,49 mi | 472 | 1,38 mi | 32,9 ms |
| Portão da névoa | 3,42 mi | 434 | 1,32 mi | 31,8 ms |
| Rua | 3,22 mi | 304 | 1,75 mi | 33,8 ms |
| Poço | 3,19 mi | 254 | 1,75 mi | 32,5 ms |
| Rua, descendo | 1,78 mi | 323 | 2,23 mi | 29,4 ms |
| Largo e igreja | 2,32 mi | 141 | 1,86 mi | 26,6 ms |
| Cemitério | 2,34 mi | 166 | 1,87 mi | 28,0 ms |
| Pátio | 3,22 mi | 461 | 2,00 mi | 32,1 ms |
| Ronda | 2,56 mi | 410 | 2,42 mi | 31,2 ms |
| Vista do alto | 3,39 mi | 398 | 3,01 mi | 47,0 ms |
| Noite no portão | 1,03 mi | 148 | 1,30 mi | 20,1 ms |

Está pesado demais para o jogo: cada telha é uma peça e não há nível de detalhe nem oclusão. Pedras e telhas somam cerca de 2 milhões de triângulos.

### Teto por vista: PROPOSTA, ainda não medida

| Vista | Triângulos | Desenhos |
|---|---|---|
| Portão da névoa | 500 mil | 130 |
| Rua | 500 mil | 140 |
| Igreja fortificada | 600 mil | 150 |
| Cemitério | 350 mil | 90 |

Medido na fase 2: ver [DERRADEIRA-FASE2.md](DERRADEIRA-FASE2.md).

## Modelos e texturas

- **Servem, já no jogo:** fotos `rock_wall_08`, `brown_mud_leaves_01`, `bark_brown_02`, `madeira`, `aerial_grass_rock`; barril, balde, lampião e castiçal de `objetos.bin`. A gente da cena são moradores atuais em pose fixa, só para escala.
- **Faltam texturas:** reboco de cal gasto, telha plana antiga, lama molhada com sulco, pedra de lápide com líquen.
- **Faltam modelos:** padre, sineiro velho, coveiro, estalajadeira, vigia, milícia, corvo, sino, lápides esculpidas, carroça.
- **Falta som gravado:** portão que range, sino rachado, corvos, água na valeta.
- Nada foi baixado nesta fase.

## O que a fase 3 vai exigir fora da cidade

- **Estrada:** terminar em u −176, no portão, com perfil novo desde u −262. Mexe em `W.fim` e `W.PH`.
- **Terreno:** o chão novo chega a 327 m do adro, e `cidadeW` só alcança 200 m. Precisa ir a cerca de 330 m.
- **Limites da cidade:** `derradeiraBate`, `emDerradeira` e `derradeiraPlano` precisam crescer (150 para cerca de 260 m).
- **Ilha:** nada a mudar. A trilha começa em u −421.
- **Achado no terreno atual:** a oeste da igreja o chão não cai para a névoa. O código de `vale()` em `16f-oeste.js` prevê a queda, mas o `Math.max` da última linha a anula, e o chão fica em 64 m por mais de 400 m. A proposta não depende disso.

## Decisões do Felipe

1. **Porta aberta ou portão?** Hoje a história diz que a cidade não tem muralha e recebe todo devolvido. Proposta: o portão existe, mas o postigo fica destrancado, com a lamparina de Custódia. A Casa de Receber passa para junto dele.
2. **Padre.** Hoje dizem "não temos padre; tivemos, voltou errado". O pedido traz um padre que comanda a defesa. Proposta: ele chegou depois, e a cidade ainda não confia nele.

## Estado para continuar (22/12/2026)

**Atualização:** a fase 3 está pronta no branch `cidades/derradeira-fortificada`. Ver [DERRADEIRA-FASE3.md](DERRADEIRA-FASE3.md). A lista abaixo é a de antes dela.

**Pronto, só em prévia; nada está no jogo**
- Fase 1: planta, cortes, volumes e medidas. `previas/derradeira/relevo.js` é a fonte das medidas.
- Fase 2: trecho do poço e da estalagem com material final, nível de detalhe e zonas, de dia e de noite. Código em `previas/derradeira/fase2/`, medidas em [DERRADEIRA-FASE2.md](DERRADEIRA-FASE2.md).

**Espera aprovação do Felipe**
- Começar a fase 3.
- As duas decisões acima: portão com postigo destrancado e o padre.

**Falta**
- Fase 3: cidade completa no jogo, com colisão total, estrada, terreno e limites. Usar a posição da ilha nova (`V8.oeste.F`, `UX`, `UZ`) e medir de novo corte, aterro, estrada e costa.
- Cortar desenhos por quadro: passam do teto no portão, na rua, no pátio e no cemitério.
- Achar a causa do contorno serrilhado intermitente e conferir a troca de detalhe andando.
- Reduzir as 7 fotos novas para 512 px antes de levá-las ao jogo.
- Modelos e sons listados em "Modelos e texturas".
- Fase 4: interior, rotina e noite. Fase 5: auditoria.

**Como abrir e medir**
- Prévia: `python3 -m http.server 8795 --bind 127.0.0.1` na raiz do repositório e abrir `/previas/derradeira/fase2/index.html`.
- `previas/derradeira/ferramentas/` guarda os roteiros de foto, medição e conferência do relevo. Os caminhos apontam para uma pasta temporária e precisam ser trocados. `roda.sh` depende de uma cópia isolada do executável do jogo, que não está no repositório.

## Ainda provisório

- Casas sem interior, fundos de casa simples, serras do vale só como fundo.
- Alguns encaixes de telhado deixam fresta. Lápides e corvos são formas simples.
- Colisão, rotas, rotina e som não existem na prévia.
