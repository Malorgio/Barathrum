# Chefes de Barathrum

**Fichas: 23/12/2026.** Gundar foi aprovado por Felipe em 23/12 e está no jogo, na `main`, ainda sem a aprovação dele jogando; o que falta nele está em `previas/chefes/LEIA.md`. Os outros doze são só ficha. Cada um depende de prévia própria e do sim de Felipe, um por vez.

Este arquivo é gerado: os dados estão em `previas/chefes/ferramentas/fichas_a.py` e `fichas_b.py`, o texto de abertura em `abre.md`, e `python3 previas/chefes/ferramentas/gerar.py` refaz tudo. Desenho de escala: `previas/chefes/0-escala-todos.jpg`.

Todos os números são **alvo de projeto**. Nenhum foi jogado nem medido.

## O que o jogo tem hoje, com franqueza

**Serve e fica**

| O quê | Onde |
|---|---|
| Barra de chefe aprovada, nome sem caixa, rastro do último golpe | `83-contido.js`, `89j-hud.js` |
| Chefe vencido no save, missão, fala e boato depois | `defeatedBosses`, `V8.saveExtra`, `V8.espalha` |
| Zona própria de cada arena, colisão e câmera que não entra na rocha | `88i`, `88l`, `88o`, `88r` |
| `V8.fere`, com direção, empurrão, queda e som gravado | `61-vida.js` |
| Marca no chão e dano por ângulo dos bichos | `58-marcas.js`, `61-vida.js` |
| Perna com IK para corpo de gente | `50-andar.js` |
| Carcaça que fica no mundo e se examina | `62-ecologia.js` |

**Precisa ser refeito**

| Defeito | Onde se vê |
|---|---|
| Os chefes de cidade são o corpo humano comum em escala 1,3 a 1,45, com tinta e adereço. O maior passa pouco de 2,5 m: todos reprovam na regra de escala | `makeEnemy`, `88f`, `88i`, `88l`, `88o`, `88r` |
| Viram para o jogador no mesmo quadro: giro no eixo, durante o golpe também | laço de inimigos em `game-source.html` |
| Dois golpes. Um dá dano por distância, sem olhar direção; o outro é um círculo vermelho que cresce no chão | `updateBosses` |
| Fase é mais velocidade e mais dano, nada além | `updateBossPhases`, `bossPhaseTick` |
| As duas rotinas de fase rodam juntas e somam os aumentos | as mesmas |
| O golpe do inimigo é sorteado no dado e pode "errar" encostado em você | `damagePlayer` |
| O parry apara qualquer coisa, até uma pancada no chão | `parryT` |
| Som de luta de chefe feito por código (`bellTone`, `noiseBurst`); não há trilha de chefe | todos |
| Sem agarrão, ponto fraco, dano por região, queda, levantar nem morte com peso | todos |
| Falas longas no meio da luta | `showDialogue` nos cinco |

Conclusão: arena, missão, save e barra se aproveitam. Corpo, animação, golpes, cérebro, som e fase são novos, em arquivos próprios (`src/v8/9xa-chefe-*.js`), sem mexer no laço dos inimigos comuns.

## Decisões desta fase

- **Os chefes que já existem não somem.** Gundar e Ambrósio dão corpo novo a encontros que estão no jogo. Damião sai da lista de condenados e vira chefe. O Sétimo Selo, o rosto sem dono, a que chamam de Acidente, o Guardião e o Bispo Oco ficam nos lugares deles e também precisam de corpo novo; é trabalho à parte.
- **O além não é explicado.** Só dois dos treze são coisa do além, os mesmos dois das masmorras aprovadas. Nos outros, ninguém no jogo sabe por que são tão grandes, e as falas não respondem. Sino e névoa aparecem como objeto e tempo, nunca como causa.
- **Seis chefes do interior,** um por bioma, em masmorras já aprovadas. Onde a ficha aprovada põe uma pessoa no comando (contador, herdeiro, sacerdote, sargento, mestra, capitão), ela continua, do tamanho de gente: é a luta do lugar, não chefe colossal.
- **Apertado de verdade,** pela exceção da regra: Fumeiro, Barco sob o Monte e a primeira fase de Damião e Ambrósio.
- **Primeiro da fila: Gundar, em Ferrugal.** A luta é numa câmara nova, abaixo do salão do veio, que já está no jogo. As outras sessões ativas não mexem na mina. Depois: Ambrósio, Urgal, Dona Funda, Cássio, Hallvard e Damião, conforme cada arena fica pronta.

## Regras que valem para os treze

**Como ler as tabelas.** Quadros a 30 por segundo. "q 40 a 44" é o intervalo em que a arma fere, e só onde ela passa. Dano e fôlego são em % da barra cheia, no nível do lugar e com armadura média. Punição é quantos golpes de espada (0,46 s) cabem na recuperação. A esquiva do jogo dura 0,52 s.

**Máquina de estados**

| Estado | Entra quando | Sai para |
|---|---|---|
| Patrulha | ninguém no território | Alerta |
| Alerta | ouve ou vê; para e procura, 2 a 4 s | Apresentação, ou Patrulha |
| Apresentação | o jogador passa a entrada; só na primeira vez, depois versão de 2 s | Escolha |
| Escolha | fim de recuperação; 0,3 a 0,9 s andando | golpe da faixa em que o jogador está |
| Antecipação | gira no máximo 60° por segundo na primeira metade; na segunda, trava a mira | Acerto, sempre |
| Acerto | dano só pela arma ou membro, no quadro da tabela | Recuperação |
| Recuperação | não gira, não cancela | Escolha |
| Agarrão | a mão tocou o jogador no quadro ativo; se errou, Recuperação | Recuperação |
| Postura quebrada | dano sustentado; a barra de postura não aparece, o corpo mostra | Crítico, ou Levantar |
| Troca de fase | limiar de vida, ao fim do golpe em curso | Escolha, com repertório novo |
| Morte e carcaça | vida zerada | fica no mundo e no save |

**Escolha por distância.** Colado: área ao redor ou agarrão. Perto: rápido e varredura. Meio: frontal. Longe: avanço e à distância. Atrás há mais de 0,8 s: golpe de trás. Nunca o mesmo golpe três vezes seguidas; o mais pesado espera 8 s.

**Peso.** O corpo anda pela animação: o deslocamento sai do pé plantado, não o contrário. Giro parado custa passos. IK de pés pela altura do chão e de mãos no cabo da arma e na parede. Física secundária com limite de ângulo e amortecimento, sem tremor.

**Interrupção.** Só quebra de postura, crítico e o ponto fraco indicado na ficha param um golpe. Dano comum reage na região, por cima da animação.

**Jogador.** Bloquear golpe frontal pesado empurra 1,5 m e treme o escudo; sem fôlego, cai de costas. Parry só em golpe rápido e onde a ficha diz. Dois erros seguidos matam; por isso nenhum golpe seguido prende quem está no chão.

**Câmera.** Alvo a 60% da altura do chefe, distância de 6 a 9 m conforme o tamanho, e abre mais 1,5 m em golpe de área. Chefe entre câmera e jogador fica translúcido. A trava pode ir ao ponto fraco com o direcional.

**Trilha.** Cinco camadas da mesma música: quase silêncio, tensão, tema, fase final, corte na morte. A música desce 6 dB quando o chefe antecipa. Só gravação ou músico; nada sintetizado. Não há nenhuma gravação escolhida ainda: cada som será pedido a Felipe com nome, origem e tamanho.

**Desempenho, metas não medidas.** Até 90 mil triângulos no chefe de perto, até 12 desenhos, 60 ossos, 3 luzes sem sombra e uma com sombra, 400 partículas. Alvo: 30 FPS no MacBook Air M1 com música e arena quebrando.

**Reprova sozinho:** golpe sem antecipação, dano por encostar, giro no eixo, pé que escorrega, fase que só muda número, três golpes repetidos, recompensa mágica.

## Os treze

| | Chefe | Lugar | Altura de luta | Altura máxima | Vezes o jogador | Arena hoje |
|---|---|---|---|---|---|---|
| 1 | Gundar, o Capataz | Ferrugal, a da Forja | 5,6 m | 6,7 m | 3,8 | nova, no jogo |
| 2 | Damião, o Sineiro Antes do Sineiro | Aldermere, A Vila do Nevoeiro | 4,3 m | 6,1 m | 3,4 | em obra (mosteiro) |
| 3 | Cássio Varro, a Porta de Aurelia | Aurelia, a Imperial | 4,2 m | 4,4 m | 2,5 | arredores em prévia |
| 4 | Urgal, o que Desce | Ukhumar, a do Zigurate | 5,2 m | 5,4 m | 3,0 | no jogo |
| 5 | Ambrósio, o Sineiro que Voltou Duas Vezes | Derradeira, a da Fronteira | 3,3 m | 6,4 m | 3,6 | cripta no jogo; pátio no jogo |
| 6 | Dona Funda, a que Leva os Barcos | Salmoura, a do Sal | 3,1 m | 4,9 m | 2,8 | no jogo; falta maré |
| 7 | Hallvard Meio-Barco, o Jarl que Não Queimou | Hrafnvik, a dos Corvos | 4,4 m | 4,6 m | 2,6 | cidade em prévia |
| 8 | Viúva, a do Fumeiro | Floresta, Mata do Meio | 2,2 m | 3,6 m | 2,0 | só ficha |
| 9 | O Padroeiro, o que Ficou no Altar | Pântano, Vale Afogado | 3,8 m | 5,6 m | 3,1 | só ficha |
| 10 | Rufo, o que Saiu do Fogo | Cinza, Planície da Cinza | 2,6 m | 5,1 m | 2,9 | só ficha |
| 11 | Galhada, o Dono do Passo | Neve, Norte gelado | 3,2 m | 5,5 m | 3,1 | ruína no jogo |
| 12 | Quilha, a que Veste o Barco | Costa, Baía de Seixo | 4,3 m | 5,0 m | 2,8 | só ficha |
| 13 | O Segundo Remador, o que Ninguém Enterrou | Fundo, costa gelada | 2,9 m | 4,1 m | 2,3 | só ficha |

# As fichas

## 1. Gundar, o Capataz

**Ferrugal, a da Forja** · câmara esquecida, abaixo do salão do veio da mina de Ferrugal (lugar novo, zona `camaragundar`)

Bruto de mina, mais fera que homem: pele escura e dura, testa baixa, queixo que engole o rosto, presas, garras nos pés e nas mãos. A armadura é uma fornalha: couraça de chapa de caldeira com boca gradeada no peito, brasa de verdade dentro e duas chaminés nas costas. Coleira de cravos, mordaça rebentada, algemas nos quatro membros e correntes partidas pendendo de todas. Nos ombros ainda leva a viga a que o prenderam.

| Medida | Valor |
|---|---|
| Altura em postura de luta | 5,6 m, 3,1 vezes o jogador |
| Altura máxima | 6,7 m, 3,8 vezes o jogador e 3,5 vezes o morador mais alto |
| Envergadura | 8,4 m de braço a braço; a canga dos ombros tem 5,1 m |
| Massa aparente | cerca de 4,5 t, 1,2 t em ferro e carvalho |

**Com o que já existe.** O **Turno Perdido** (`turnoPerdido`) deixa de ser o chefe final da mina e vira o que se encontra antes dele. A missão, o quadro, o giz, a grade e o save ficam. Gundar já existe no roteiro como mestre do turno que não subiu; agora é o capataz.

**História.** Era o capataz: maior que três homens e mais forte que a máquina. Quando a galeria cedeu, segurou o teto com uma viga nas costas e ficou embaixo. Quando o acharam, não reconhecia mais ninguém. Tentaram contê-lo: coleira, mordaça, quatro argolas na rocha. Não bastou. Lacraram a câmara com porta de ferro e a riscaram do mapa. Ele continua lá.

**Território.** Só a câmara. Não sai: a porta foi fechada por fora. **Sinais antes da luta:** galeria que falta no mapa da Casa do Turno, raspada à faca; porta de ferro amassada de dentro para fora; riscos de garra em quatro e uma conta de dias que para no meio; água morna escorrendo por baixo da porta; a batida de três, pausa, três, que a cidade ouve.

**O que o povo faz.** Agostinho muda de assunto. Brígida diz que a mina nova só fica em pé porque alguém trabalha de noite. Ninguém da cidade encosta nas escoras grossas.

**Arena.** Câmara natural alagada, 27 m de vão e 13 m de altura: cinco colunas de rocha, estalactites pingando, espelho de água rasa, quatro argolas com corrente na parede, porta lacrada e uma fenda no teto, única luz de fora. **Entrada:** O jogador desce pela galeria riscada do mapa. A laje da entrada cede atrás dele; a porta de ferro do outro lado continua trancada. **Apresentação:** Só goteira. Uma brasa acende no escuro. Ele está ajoelhado no meio da câmara, preso por quatro correntes. Ergue a cabeça, puxa, e as argolas cedem uma de cada vez. 7 s; dá para andar desde o começo.

| Golpe | Tipo | Distância | Antecipação | Acerto | Recuperação | Total | Alcance | Dano | Fôlego ao bloquear | Punição | Resposta |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Martelo de turno | frontal pesado | meio | 1,30 s (39 q) | q 40 a 44 | 1,60 s (48 q) | 3,07 s | 5,5 m | 52% | 60% | 3 golpes | esquiva para o lado do braço livre |
| Rasteira do martelo | varredura | perto | 0,90 s (27 q) | q 28 a 35 | 1,10 s (33 q) | 2,27 s | 5,6 m | 36% | 45% | 2 golpes | recuo, ou esquiva para dentro |
| Cunha | rápido | perto | 0,50 s (15 q) | q 16 a 18 | 0,60 s (18 q) | 1,20 s | 2,9 m | 22% | 25% | 1 golpe | bloqueio |
| Três, pausa, três | sequência | perto | 0,80 s (24 q) | q 25 a 87 | 1,70 s (51 q) | 4,60 s | 3,8 m | 24% | 28% | 3 golpes | três batidas, pausa de 0,7 s e três; a pausa engana quem corre cedo |
| Assentar a trave | área ao redor | colado | 1,10 s (33 q) | q 34 a 39 | 1,40 s (42 q) | 2,70 s | 3,6 m | 40% | 50% | 3 golpes | sair de baixo; ele dobra os joelhos antes |
| Carga da escora | avanço | longe | 1,00 s (30 q) | q 31 a 54 | 1,90 s (57 q) | 3,70 s | 11,0 m | 48% | 70% | 4 golpes | esquiva lateral; se bater numa coluna, ele cai |
| Corrente da parede | à distância | longe | 1,40 s (42 q) | q 43 a 60 | 1,20 s (36 q) | 3,20 s | 10,0 m | 42% | 60% | 2 golpes | ele puxa a corrente antes; por baixo dela, ou atrás de uma coluna |
| Pá de brasa | à distância | meio | 1,00 s (30 q) | q 31 a 40 | 1,10 s (33 q) | 2,45 s | 7,0 m | 28% | 20% | 2 golpes | arco no chão que queima 4 s |
| Cotovelo de trave | atrás | atrás | 0,60 s (18 q) | q 19 a 23 | 0,90 s (27 q) | 1,67 s | 3,4 m | 30% | 40% | 1 golpe | agachar atrás dele não basta: afastar |
| Contra a grelha | agarrão | perto | 1,10 s (33 q) | q 34 a 39 | 2,20 s (66 q) | 3,50 s | 3,2 m | 68% | não bloqueia | 4 golpes | mão esquerda aberta e baixa; só esquiva. Uma tocha ou lâmina na mão dele solta antes da brasa |

**Reações:** dano leve 0,4 s, só na região, sem parar o golpe · dano pesado 1,0 s · quebra de postura 1,5 s de queda e 4,5 s no chão · levantar 2,2 s, com empurrão no fim · troca de fase 4,4 s, perigosa e vulnerável · morte 5,0 s.

| Vida | Fase | O que muda |
|---|---|---|
| 100 a 65% | Preso ao próprio peso | Luta curvado sob a canga e com pedaços de corrente que limitam o giro do braço esquerdo. O martelo esfria a cada golpe na água. |
| 65 a 30% | A canga parte | A postura quebra a viga (transição de 4 s em que o pedaço que cai machuca). Endireita: de 5,6 para 6,7 m, usa as duas mãos e esquenta o martelo na própria fornalha; golpe quente na água levanta vapor e tapa a vista. |
| 30 a 0% | Fornalha aberta | A grelha se abre. Ele acerta as colunas; pedra cai onde a goteira engrossa antes. Manca da perna direita. |

**Pontos fracos.** **Cintas da canga** (fase 1, por trás), **joelho direito** e **boca da fornalha** depois de aberta. A água apaga: atraí-lo para o fundo alagado esfria a brasa e encurta os golpes de fogo. O braço esquerdo cobre a cabeça. **Dano por região.** Perna: manca e a carga encurta de 11 para 7 m. Braço do martelo: a rasteira perde alcance. Costas: as chaminés entortam e a fumaça passa a sair pela frente.

**Golpe crítico.** De joelhos, apoia o martelo no chão. O jogador sobe pelo cabo e enfia uma escora entre as barras da grelha.

**Arena depois.** Duas colunas caem, a água sobe um palmo onde o chão racha, as quatro argolas saem da rocha. Continua assim depois.

**Corpo no mundo.** Passo de 2,2 m. Pé plantado com IK; mão esquerda no chão ao levantar. Água rasa: anel, respingo e 4 cm de afundamento. **Física secundária:** Correntes partidas nos quatro membros, na coleira e na canga; tiras de couro; cabelo.

**Som de leitura.** Goteira e respiração de fole. Corrente arrastando antes de tudo que usa o braço esquerdo; ferro quente chiando na água depois do golpe. Silêncio de 0,6 s antes da carga. **Trilha.** Tambor de mina e golpe de ferro em três, pausa, três; cordas graves presas; coro de homens sem letra só na fase 3. O motivo é a batida que o jogador ouve desde a primeira visita à cidade.

**Morte e carcaça.** Vai até a porta lacrada, encosta a testa nela e senta. A brasa escurece em 20 s. O corpo fica, contra a porta. **Recompensa.** A porta abre por fora depois disso; o nome dele volta ao quadro; aço de carvão antigo para Brígida; respeito do turno da noite.

## 2. Damião, o Sineiro Antes do Sineiro

**Aldermere, A Vila do Nevoeiro** · nave e cemitério da igreja da vila; **depende do mosteiro novo**, em obra na branch `cidades/nevoeiro-mosteiro`

Alto e curvo como gancho. Hábito de três tecidos costurados, encharcado de névoa. A corda do sino dá voltas no tronco e some por baixo da pele das costas; na ponta, um sino do tamanho de um barril, que ele arrasta.

| Medida | Valor |
|---|---|
| Altura em postura de luta | 4,3 m, 2,4 vezes o jogador |
| Altura máxima | 6,1 m, 3,4 vezes o jogador e 3,2 vezes o morador mais alto |
| Envergadura | 5,8 m |
| Massa aparente | cerca de 900 kg, com o sino |

**Com o que já existe.** Damião já é nome do jogo, entre os condenados: "Tocava o sino grande. Um dia o sino tocou ele." O condenado comum com esse nome sai da lista. O **Guardião da Cripta** e o **Bispo Oco** ficam na cripta, como a fase 1 das masmorras decidiu.

**História.** Tocava antes de Elias. Numa noite de temporal amarrou a corda na cintura para não ser arrancado da torre. Acharam a corda cortada e nada mais. Ninguém contou a Elias.

**Território.** Torre, nave e cemitério, só com névoa fechada ou depois da última badalada. **Sinais antes da luta:** corda molhada enrolada em cruz de túmulo; lajes riscadas por algo de bronze, em arco; badalada que não é do sino da torre; bancos da nave com o encosto gasto na altura errada; corvos fora do campanário.

**O que o povo faz.** Elias jura que o badalo pesa mais em noite de névoa. O padre tranca a nave às seis e não diz por quê.

**Arena.** Nave apertada na fase 1, porta e adro na 2, cemitério na 3. Medidas só depois do mosteiro pronto. **Entrada:** A porta oeste bate e a barra cai. A névoa enche o vão. **Apresentação:** Um banco range. Ele já estava ajoelhado no último banco, de costas, do tamanho de um homem. Então se levanta, e continua se levantando.

| Golpe | Tipo | Distância | Antecipação | Acerto | Recuperação | Total | Alcance | Dano | Fôlego ao bloquear | Punição | Resposta |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Badalada | frontal pesado | meio | 1,40 s (42 q) | q 43 a 47 | 1,60 s (48 q) | 3,17 s | 5,6 m | 54% | 65% | 3 golpes | o sino sobe antes; o tinido diz quando cai |
| Roda de corda | varredura | meio | 1,10 s (33 q) | q 34 a 48 | 1,30 s (39 q) | 2,90 s | 6,2 m | 38% | 45% | 2 golpes | por baixo, colado na coluna |
| Bênção torta | rápido | perto | 0,47 s (14 q) | q 15 a 17 | 0,60 s (18 q) | 1,17 s | 2,8 m | 20% | 20% | 1 golpe | bloqueio |
| Toque fúnebre | área ao redor | colado | 1,20 s (36 q) | q 37 a 42 | 1,50 s (45 q) | 2,90 s | 4,2 m | 34% | 40% | 3 golpes | sair do raio do sino; atordoa 0,6 s |
| Procissão | avanço | longe | 0,95 s (28 q) | q 29 a 55 | 1,70 s (51 q) | 3,55 s | 10,0 m | 42% | 55% | 3 golpes | pôr um banco entre os dois |
| Lápide | à distância | longe | 1,30 s (39 q) | q 40 a 57 | 1,10 s (33 q) | 3,00 s | 16,0 m | 40% | 55% | 2 golpes | só no cemitério |
| Banco | à distância | longe | 1,10 s (33 q) | q 34 a 51 | 1,00 s (30 q) | 2,70 s | 12,0 m | 34% | 45% | 2 golpes | só na nave |
| Coice da corda | atrás | atrás | 0,60 s (18 q) | q 19 a 23 | 0,80 s (24 q) | 1,57 s | 4,4 m | 26% | 30% | 1 golpe | afastar |
| Laço | agarrão | meio | 1,20 s (36 q) | q 37 a 44 | 2,10 s (63 q) | 3,55 s | 6,0 m | 62% | não bloqueia | 4 golpes | cortar a corda em 1 s com lâmina ou esquivar |

**Reações:** dano leve 0,4 s, só na região, sem parar o golpe · dano pesado 0,9 s · quebra de postura 1,4 s de queda e 4,5 s no chão · levantar 2,1 s, com empurrão no fim · troca de fase 4,2 s, perigosa e vulnerável · morte 4,7 s.

| Vida | Fase | O que muda |
|---|---|---|
| 100 a 60% | Ajoelhado na própria casa | Curvado pelo teto do coro; usa bancos e colunas. |
| 60 a 30% | De pé | Sai para a nave alta e endireita até 6,1 m; quebra os lustres com o ombro e arromba a porta. |
| 30 a 0% | Sem corda | A corda arrebenta. Sem o contrapeso do sino fica torto, rápido e cai mais. O sino solto rola no declive do cemitério e machuca os dois. |

**Pontos fracos.** Nó da corda nas costas, a mão que segura o sino, a garganta quando ele olha para cima. **Dano por região.** Mão ferida: o sino é arrastado, a badalada sai baixa. Joelho: perde a Procissão.

**Golpe crítico.** Cai abraçado ao sino. O jogador puxa a corda pelo ombro dele e finca na nuca.

**Arena depois.** Bancos partidos, porta fora da dobradiça, lápides caídas, sino no fundo do cemitério.

**Corpo no mundo.** Degrau do altar, terra mole do cemitério, laje quebrada. **Física secundária:** Corda em 14 elos, sino em pêndulo, barra do hábito.

**Som de leitura.** O sino avisa: nota aberta é golpe alto, nota abafada é varredura. **Trilha.** Sino de igreja e cordas; violas em arco longo; o coro entra quando ele fica de pé.

**Morte e carcaça.** Dobra em volta do sino e não solta. O sino soa uma vez, sozinho, sem ninguém tocar. **Recompensa.** Corda que Elias reconhece, confiança do padre e a chave da torre.

## 3. Cássio Varro, a Porta de Aurelia

**Aurelia, a Imperial** · terraços de vinha e pé do aqueduto, fora do muro (arredores em prévia)

Homem-muralha em couraça de lâminas remendada com três séculos de peças. O escudo é uma folha do portão antigo da cidade, com as dobradiças. A lança foi eixo de carro de vinho.

| Medida | Valor |
|---|---|
| Altura em postura de luta | 4,2 m, 2,4 vezes o jogador |
| Altura máxima | 4,4 m, 2,5 vezes o jogador e 2,3 vezes o morador mais alto |
| Envergadura | 4,9 m; a lança tem 6,2 m |
| Massa aparente | cerca de 1,9 t, 600 kg em bronze e ferro |

**Com o que já existe.** O **Sétimo Selo** continua no porão, na missão dele. Cássio é o chefe do lado de fora e dá uso aos arredores.

**História.** Campeão de arena vendido duas vezes pela mesma cidade. No dia da libertação arrancou a porta por onde entravam os condenados e saiu com ela. Mora nos terraços e cobra pedágio de carroça de vinho. O Fórum paga para não ter de decidir.

**Território.** Os três terraços do vale e os arcos do aqueduto. **Sinais antes da luta:** mourões de vinha quebrados todos na mesma altura; carroça partida ao meio; pegada funda na borra de uva; pilha de elmos pequenos demais, limpos e em ordem; lagar vazio em plena colheita.

**O que o povo faz.** Os vinhateiros deixam uma ânfora no muro e trabalham olhando para trás. Os velhos do anfiteatro ainda sabem gritar o nome dele.

**Arena.** Três terraços de 14 × 40 m, com muro de arrimo de 2 m, e o canal do aqueduto por cima. **Entrada:** Ele finca a porta na passagem do muro, atrás de você. **Apresentação:** A "porta velha" encostada no arco se mexe. Ele estava sentado atrás dela, comendo.

| Golpe | Tipo | Distância | Antecipação | Acerto | Recuperação | Total | Alcance | Dano | Fôlego ao bloquear | Punição | Resposta |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Eixo | frontal pesado | longe | 1,20 s (36 q) | q 37 a 40 | 1,50 s (45 q) | 2,83 s | 6,4 m | 50% | 60% | 3 golpes | esquiva lateral; a lança crava e prende |
| Folha | varredura | perto | 0,95 s (28 q) | q 29 a 35 | 1,20 s (36 q) | 2,38 s | 3,8 m | 38% | 55% | 2 golpes | recuo |
| Estocada curta | rápido | meio | 0,47 s (14 q) | q 15 a 17 | 0,57 s (17 q) | 1,14 s | 4,6 m | 24% | 25% | 1 golpe | aparável só na ponta |
| Fechar a porta | área ao redor | colado | 1,05 s (32 q) | q 33 a 38 | 1,40 s (42 q) | 2,65 s | 3,4 m | 42% | 60% | 3 golpes | sair de baixo da sombra do escudo |
| Marcha | avanço | longe | 0,90 s (27 q) | q 28 a 63 | 1,60 s (48 q) | 3,70 s | 12,0 m | 44% | 70% | 3 golpes | contornar pelo lado da lança |
| Ânfora | à distância | longe | 1,10 s (33 q) | q 34 a 48 | 0,90 s (27 q) | 2,50 s | 18,0 m | 30% | 30% | 1 golpe | estilhaço e chão escorregadio 8 s |
| Mourão | à distância | longe | 1,30 s (39 q) | q 40 a 53 | 1,00 s (30 q) | 2,75 s | 20,0 m | 42% | 55% | 2 golpes | na vertical, dá para ver sair da mão |
| Dobradiça | atrás | atrás | 0,57 s (17 q) | q 18 a 22 | 0,80 s (24 q) | 1,54 s | 3,2 m | 28% | 35% | 1 golpe | afastar |
| Contra a porta | agarrão | perto | 1,15 s (34 q) | q 35 a 40 | 2,00 s (60 q) | 3,35 s | 3,0 m | 66% | não bloqueia | 4 golpes | só esquiva; prensa o jogador entre o escudo e o muro |

**Reações:** dano leve 0,3 s, só na região, sem parar o golpe · dano pesado 0,8 s · quebra de postura 1,2 s de queda e 4,5 s no chão · levantar 1,8 s, com empurrão no fim · troca de fase 3,5 s, perigosa e vulnerável · morte 4,0 s.

| Vida | Fase | O que muda |
|---|---|---|
| 100 a 60% | Guarda | Luta de arena: escudo na frente, anda em meia-lua, respeita distância. |
| 60 a 25% | Vindima | Derruba o muro do terraço e desce junto; poeira de uva e pedra tira a visão por segundos. |
| 25 a 0% | Sem porta | O escudo racha ao meio. Ele quebra o aqueduto com a lança; a água desce os terraços e ele luta com meia porta em cada braço. |

**Pontos fracos.** Tira de couro do ombro direito, calcanhar esquerdo (tendão antigo cortado), rosto quando ergue a porta. **Dano por região.** Ombro: perde o mourão. Calcanhar: a marcha acaba em queda.

**Golpe crítico.** Cai atrás do escudo. O jogador sobe pela porta caída e enfia a lâmina na junta do colarinho.

**Arena depois.** Muro caído, canal quebrado, a cidade com um chafariz a menos por uma estação.

**Corpo no mundo.** Terraço inclinado e muro de 2 m que ele desce de costas, com as mãos. **Física secundária:** Lâminas da couraça em seis fileiras, tira do escudo, manto curto.

**Som de leitura.** Bronze contra pedra; respira pelo nariz antes da marcha. **Trilha.** Metais contidos e coro imperial distante, como arquibancada; caixa de guerra só na fase 2.

**Morte e carcaça.** Senta, põe a porta de pé na frente e morre atrás dela. Fica parecendo muro. **Recompensa.** A folha do portão, que o Fórum compra ou os condenados pedem; vinho e passagem sem imposto.

## 4. Urgal, o que Desce

**Ukhumar, a do Zigurate** · praça processional, os três níveis do zigurate e a via

Guardião de escadaria: um corpo comprido fechado há séculos dentro de tijolo vitrificado e cintas de bronze. Pelas juntas sai areia. O rosto é liso; alguém tirou o nome.

| Medida | Valor |
|---|---|
| Altura em postura de luta | 5,2 m, 2,9 vezes o jogador |
| Altura máxima | 5,4 m, 3,0 vezes o jogador e 2,8 vezes o morador mais alto |
| Envergadura | 5,6 m |
| Massa aparente | cerca de 4,5 t em barro cozido, pedra e bronze |

**Com o que já existe.** O **rosto sem dono** continua na sala sob os jardins. Urgal é o lado de fora do mesmo costume: vestir de pedra quem guarda.

**História.** Quando morria um rei, o guarda da escada era emparedado de pé no degrau, com água e bronze, para continuar o serviço. Emparedaram um grande demais. A cada dinastia ele amanhece um degrau abaixo. Falta um.

**Território.** O zigurate, do topo à praça. **Sinais antes da luta:** nicho vazio no terceiro nível, com a forma de um corpo; tijolo azul esmagado em pó numa trilha reta; degraus trocados que não casam na cor; ibis que não pousam mais ali; sacerdotes que varrem areia toda manhã.

**O que o povo faz.** Os escribas anotam o degrau dele como anotam cheia de rio. As crianças pulam o segundo nível.

**Arena.** Escadaria e três plataformas; a luta desce. Embaixo, a praça com canal e braseiros. **Entrada:** O portão da via desce. Os guardas o trancam por fora: é a lei. **Apresentação:** A parede do nível de cima abre em forma de gente. Ele não pula. Desce um degrau, e o degrau quebra.

| Golpe | Tipo | Distância | Antecipação | Acerto | Recuperação | Total | Alcance | Dano | Fôlego ao bloquear | Punição | Resposta |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Pilão | frontal pesado | meio | 1,45 s (44 q) | q 45 a 49 | 1,70 s (51 q) | 3,32 s | 4,6 m | 56% | 70% | 3 golpes | racha o piso; esquiva cedo |
| Régua | varredura | meio | 1,10 s (33 q) | q 34 a 42 | 1,40 s (42 q) | 2,80 s | 5,0 m | 40% | 55% | 3 golpes | por dentro, junto à perna |
| Palma | rápido | perto | 0,60 s (18 q) | q 19 a 21 | 0,70 s (21 q) | 1,40 s | 3,0 m | 24% | 30% | 1 golpe | bloqueio |
| Areia presa | área ao redor | colado | 1,25 s (38 q) | q 39 a 56 | 1,30 s (39 q) | 3,15 s | 4,4 m | 30% | 30% | 2 golpes | jato das juntas; cega 1,5 s |
| Descida | avanço | longe | 1,20 s (36 q) | q 37 a 54 | 2,10 s (63 q) | 3,90 s | 9,0 m | 55% | 80% | 4 golpes | cai um nível inteiro; a poeira sai antes |
| Ladrilho | à distância | longe | 1,00 s (30 q) | q 31 a 42 | 0,90 s (27 q) | 2,30 s | 17,0 m | 30% | 35% | 1 golpe | três peças, uma por vez |
| Braseiro | à distância | longe | 1,35 s (40 q) | q 41 a 58 | 1,20 s (36 q) | 3,15 s | 14,0 m | 38% | 40% | 2 golpes | óleo que queima 6 s |
| Contrapeso | atrás | atrás | 0,70 s (21 q) | q 22 a 27 | 0,95 s (28 q) | 1,85 s | 3,6 m | 32% | 45% | 2 golpes | tronco gira antes do braço |
| Emparedar | agarrão | perto | 1,25 s (38 q) | q 39 a 44 | 2,30 s (69 q) | 3,75 s | 3,2 m | 70% | não bloqueia | 4 golpes | ele empurra contra a parede; só esquiva |

**Reações:** dano leve 0,4 s, só na região, sem parar o golpe · dano pesado 0,9 s · quebra de postura 1,4 s de queda e 4,5 s no chão · levantar 2,0 s, com empurrão no fim · troca de fase 3,9 s, perigosa e vulnerável · morte 4,4 s.

| Vida | Fase | O que muda |
|---|---|---|
| 100 a 66% | Terceiro nível | Lento, blindado. Golpe na cerâmica só tira casca; o som diz onde está oco. |
| 66 a 33% | Segundo nível | Sem metade da casca, corre. Derruba os jardins, e terra molhada cobre a escada. |
| 33 a 0% | Praça | Quebra as próprias pernas de tijolo: fica 1 m mais baixo e duas vezes mais rápido, arrastando bronze. |

**Pontos fracos.** Juntas de joelho e cotovelo; o oco do peito, depois da casca; a chave de bronze na nuca. **Dano por região.** Cada placa quebrada fica no chão e vira obstáculo.

**Golpe crítico.** Tomba de frente na escada. O jogador sobe pelas costas e tira a cinta de bronze com a arma de alavanca.

**Arena depois.** Dois lances de escada, os jardins e a balaustrada. A cidade reconstrói em azul mais claro.

**Corpo no mundo.** Escada: um pé por degrau, sempre plantado. É o teste mais difícil de IK dos treze. **Física secundária:** Areia em fio, quatro cintas soltas, cacos que caem.

**Som de leitura.** Areia escorrendo sempre; quando para, vem golpe. **Trilha.** Pedra batida e água, flauta grave, trompa de bronze.

**Morte e carcaça.** Desce o último degrau e para de pé. Areia sai por 40 s. Fica uma estátua vazia na praça. **Recompensa.** A chave de bronze, o nome dele para os escribas e a água dos jardins para o bairro pobre.

## 5. Ambrósio, o Sineiro que Voltou Duas Vezes

**Derradeira, a da Fronteira** · Cripta dos Sineiros (zona `criptaSino`), cemitério e pátio murado

Comprido demais. A segunda volta o esticou onde não devia: antebraços de dois metros, pescoço que dobra duas vezes, costelas contadas. Roupa de enterro que parou nos cotovelos.

| Medida | Valor |
|---|---|
| Altura em postura de luta | 3,3 m, 1,9 vezes o jogador |
| Altura máxima | 6,4 m, 3,6 vezes o jogador e 3,4 vezes o morador mais alto |
| Envergadura | 7,2 m; os braços chegam ao chão |
| Massa aparente | cerca de 700 kg |

**Com o que já existe.** É o chefe que já existe (`ambrosio`), com a mesma escolha: recebê-lo ou deitá-lo. Muda o corpo, que hoje é o humano comum em escala 1,3, e a luta passa a sair da cripta. O sino rachado fica no lugar, não no corpo: assim não repete Damião.

**História.** A de sempre: saiu, voltou, saiu de novo. Da segunda vez não entrou na cidade; subiu direto para o campanário. A cidade jurou abrir a porta a todo devolvido e por isso não consegue decidir por ele.

**Território.** Cripta de dia; cemitério e torre de noite. **Sinais antes da luta:** marcas de dedo no alto da porta da igreja, por fora; cova aberta mais comprida que as outras, sempre limpa; corda do sino puxada de cima, não de baixo; um prato servido no muro, vazio de manhã.

**O que o povo faz.** A viúva dele deixa o prato. O padre pede que ninguém conte quantos palmos tem a cova.

**Arena.** Cripta de 12 × 30 m e 7 m de altura, com catorze nichos; depois as lápides e o pátio murado, de pé. **Entrada:** Ele puxa a laje da escada por cima da cabeça do jogador. **Apresentação:** O último nicho parece cheio de panos. Uma mão sai, depois outra, muito mais adiante.

| Golpe | Tipo | Distância | Antecipação | Acerto | Recuperação | Total | Alcance | Dano | Fôlego ao bloquear | Punição | Resposta |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Duas mãos | frontal pesado | meio | 1,25 s (38 q) | q 39 a 43 | 1,50 s (45 q) | 2,92 s | 5,0 m | 48% | 50% | 3 golpes | esquiva para trás; dedos cravam no chão |
| Braço no corredor | varredura | longe | 1,05 s (32 q) | q 33 a 44 | 1,30 s (39 q) | 2,75 s | 6,6 m | 34% | 40% | 2 golpes | entrar num nicho |
| Unha | rápido | perto | 0,43 s (13 q) | q 14 a 16 | 0,53 s (16 q) | 1,06 s | 3,2 m | 20% | 20% | 1 golpe | bloqueio |
| Encolher e abrir | área ao redor | colado | 1,10 s (33 q) | q 34 a 39 | 1,40 s (42 q) | 2,70 s | 4,0 m | 36% | 45% | 3 golpes | ele se fecha como aranha antes |
| Corrida de quatro | avanço | longe | 0,80 s (24 q) | q 25 a 54 | 1,60 s (48 q) | 3,40 s | 13,0 m | 42% | 55% | 3 golpes | lápide alta no caminho |
| Tampa de cova | à distância | longe | 1,30 s (39 q) | q 40 a 57 | 1,10 s (33 q) | 3,00 s | 15,0 m | 42% | 60% | 2 golpes | só no cemitério |
| Osso | à distância | meio | 0,90 s (27 q) | q 28 a 39 | 0,80 s (24 q) | 2,10 s | 10,0 m | 22% | 20% | 1 golpe | só na cripta |
| Mão por cima | atrás | atrás | 0,60 s (18 q) | q 19 a 23 | 0,80 s (24 q) | 1,57 s | 4,8 m | 26% | 30% | 1 golpe | ele não vira: o ombro vira |
| Recolher | agarrão | longe | 1,20 s (36 q) | q 37 a 44 | 2,10 s (63 q) | 3,55 s | 6,4 m | 60% | não bloqueia | 4 golpes | braço rente ao chão; pular para o nicho |

**Reações:** dano leve 0,4 s, só na região, sem parar o golpe · dano pesado 0,9 s · quebra de postura 1,5 s de queda e 4,5 s no chão · levantar 2,2 s, com empurrão no fim · troca de fase 4,3 s, perigosa e vulnerável · morte 4,9 s.

| Vida | Fase | O que muda |
|---|---|---|
| 100 a 60% | Curvado | Preenche a cripta. Ataca através dos nichos, braço de um lado e cabeça do outro. |
| 60 a 30% | Entre lápides | Rompe o teto e sai. O jogador sobe pelo entulho que ele deixou. |
| 30 a 0% | De pé no pátio | Endireita até 6,4 m pela primeira vez, e dói nele: respira alto, erra mais, bate muito mais forte. |

**Pontos fracos.** Cotovelos, a corda de sineiro embutida no pulso, a nuca quando abaixa a cabeça para olhar. **Dano por região.** Cotovelo quebrado: aquele braço passa a servir de apoio e perde golpes.

**Golpe crítico.** Cai dobrado. O jogador pisa no cotovelo e corta a corda do pulso.

**Arena depois.** Teto da cripta aberto para o céu, duas alas de lápides, o portão do pátio.

**Corpo no mundo.** Quatro apoios na cripta, com mão em parede. Terra de cova cede 10 cm. **Física secundária:** Trapos nos braços, corda do pulso, cabelo ralo.

**Som de leitura.** Junta que estala avisa o lado. Silêncio completo antes de Recolher. **Trilha.** Sino rachado, uma nota só, sempre atrasada; violoncelo em corda solta.

**Morte e carcaça.** Volta engatinhando para a cova comprida e deita. Cabe. Se foi recebido, toca uma vez antes. **Recompensa.** O que já existe na missão; e o voto da igreja na noite de portão fechado.

## 6. Dona Funda, a que Leva os Barcos

**Salmoura, a do Sal** · canal largo e lagoa, entre o mercado e o farol

Peixe de fundo velho como a cidade: cabeça chata de bagre, corpo de enguia, quatro membros curtos de quem um dia andou. Crosta de sal nas costas com estacas, redes e metade de um bote incrustados.

| Medida | Valor |
|---|---|
| Altura em postura de luta | 3,1 m, 1,7 vezes o jogador |
| Altura máxima | 4,9 m, 2,8 vezes o jogador e 2,6 vezes o morador mais alto |
| Envergadura | 14 m de comprimento; 5 m de barba a barba |
| Massa aparente | cerca de 6 t |

**Com o que já existe.** A **que chamam de Acidente** continua na capela, com a escolha dela. Dona Funda é bicho, não acordo: explica por que alguns barcos somem e por que nem todo acidente é acidente.

**História.** Os primeiros salineiros jogavam nela o primeiro saco do ano, e ela limpava os canais. O imposto acabou com o costume. Ela veio buscar.

**Território.** Fundo do lago e canais largos, na maré cheia e na névoa. **Sinais antes da luta:** estacas raspadas até a madeira clara; barco encontrado cheio de sal e sem remador; patos que saem da água todos juntos; rede devolvida, dobrada; a água do canal que baixa um palmo e volta.

**O que o povo faz.** Leocádia tem o saco anual lançado como despesa, sem nome. Os barqueiros batem três vezes no casco antes do canal largo.

**Arena.** Plataforma do mercado, passarelas e três canais. A maré sobe 1,1 m durante a luta e muda o que é chão. **Entrada:** A passarela de trás é arrancada. **Apresentação:** O barco amarrado ao lado começa a andar contra a corrente, com a corda esticada, e então afunda de uma vez.

| Golpe | Tipo | Distância | Antecipação | Acerto | Recuperação | Total | Alcance | Dano | Fôlego ao bloquear | Punição | Resposta |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Queixada | frontal pesado | meio | 1,25 s (38 q) | q 39 a 44 | 1,60 s (48 q) | 3,05 s | 4,4 m | 55% | 65% | 3 golpes | a água recua antes |
| Barba | varredura | meio | 0,95 s (28 q) | q 29 a 38 | 1,20 s (36 q) | 2,48 s | 5,0 m | 34% | 40% | 2 golpes | recuo de um vão |
| Focinhada | rápido | perto | 0,50 s (15 q) | q 16 a 18 | 0,63 s (19 q) | 1,23 s | 2,8 m | 22% | 30% | 1 golpe | bloqueio |
| Rolar | área ao redor | colado | 1,20 s (36 q) | q 37 a 60 | 1,50 s (45 q) | 3,50 s | 5,5 m | 40% | 60% | 3 golpes | fugir para tábua alta |
| Subida | avanço | longe | 1,10 s (33 q) | q 34 a 48 | 2,00 s (60 q) | 3,60 s | 8,0 m | 52% | 75% | 4 golpes | sombra e bolha embaixo da tábua |
| Bote | à distância | longe | 1,40 s (42 q) | q 43 a 60 | 1,10 s (33 q) | 3,10 s | 16,0 m | 44% | 60% | 2 golpes | o rabo aparece do lado que joga |
| Salmoura | à distância | meio | 1,00 s (30 q) | q 31 a 45 | 1,00 s (30 q) | 2,50 s | 9,0 m | 26% | 20% | 2 golpes | arde: visão turva 2 s |
| Cauda | atrás | atrás | 0,70 s (21 q) | q 22 a 28 | 0,95 s (28 q) | 1,88 s | 6,5 m | 34% | 50% | 2 golpes | pular o vão |
| Levar | agarrão | perto | 1,15 s (34 q) | q 35 a 40 | 2,40 s (72 q) | 3,75 s | 3,4 m | 70% | não bloqueia | 5 golpes | morde e puxa para baixo; três golpes na barba soltam |

**Reações:** dano leve 0,4 s, só na região, sem parar o golpe · dano pesado 0,8 s · quebra de postura 1,3 s de queda e 4,5 s no chão · levantar 1,9 s, com empurrão no fim · troca de fase 3,7 s, perigosa e vulnerável · morte 4,2 s.

| Vida | Fase | O que muda |
|---|---|---|
| 100 a 65% | Entre estacas | Só cabeça e costas. Quebra passarela por passarela. |
| 65 a 30% | Maré | A água sobe. Ela passa por cima do mercado. |
| 30 a 0% | No seco | A maré volta de repente. Encalhada, anda nas quatro patas curtas: lenta, pesada, desesperada. |

**Pontos fracos.** Barbas (ela enxerga por elas), guelra quando respira, a ferida em volta da estaca. **Dano por região.** Sem barba de um lado, erra desse lado.

**Golpe crítico.** Boca aberta em cima da plataforma. O jogador escora a boca com um remo e finca no céu dela.

**Arena depois.** Dois vãos de passarela, um guindaste, um barco no telhado da banca.

**Corpo no mundo.** Nado em S; no seco, barriga apoiada e patas que empurram. Água de nível próprio: hoje falta (a maré de 25 cm já está no jogo; a de 1,1 m da luta não). **Física secundária:** Barbas de oito elos, redes, crosta que cai em placas.

**Som de leitura.** Bolha, madeira que estala, silêncio dos patos. **Trilha.** Canto de trabalho dos salineiros, lento e em tom errado; casco batido, corda que range.

**Morte e carcaça.** Encalha na salina. O corpo fica semanas; a cidade corta, salga e discute. **Recompensa.** Carne e couro para a cidade, o saco de volta no caderno de Leocádia, canal largo seguro.

## 7. Hallvard Meio-Barco, o Jarl que Não Queimou

**Hrafnvik, a dos Corvos** · cais de baixo e Boca do fiorde (**cidade ainda fora do jogo**)

Morto de funeral mal feito: metade carvão, metade gelo. Do lado esquerdo o casco do barco grudou nele e virou couraça de tábua trincada. O machado é a lâmina de desbastar quilha, com cabo de mastro.

| Medida | Valor |
|---|---|
| Altura em postura de luta | 4,4 m, 2,5 vezes o jogador |
| Altura máxima | 4,6 m, 2,6 vezes o jogador e 2,4 vezes o morador mais alto |
| Envergadura | 5,4 m; o machado tem 3,8 m |
| Massa aparente | cerca de 1,6 t, com madeira e gelo |

**Com o que já existe.** Não há chefe hoje em Hrafnvik.

**História.** Puseram o jarl no barco, acenderam e empurraram. A Boca fechou, a névoa molhou o fogo e o barco voltou com a maré, meio queimado. O filho mandou empurrar de novo. Voltou três vezes. Na quarta o barco voltou vazio.

**Território.** Cais de baixo, praia de seixo e gelo da Boca, com a Boca fechada. **Sinais antes da luta:** corvos calados, virados todos para o mesmo lado; tábuas queimadas encalhadas em fila; gelo com pegada de um pé descalço e outro calçado; barcos puxados para o segundo terraço sem que ninguém explique.

**O que o povo faz.** O filho dele governa e nunca desce ao cais de baixo. Dizem que o jarl só quer o barco.

**Arena.** Cais, praia e placa de gelo de 40 m; a névoa da Boca fecha a volta. **Entrada:** A névoa fecha e os corvos param. Quem entra nela sai do mesmo lado. **Apresentação:** A proa surge vazia na névoa. O que parecia o resto do barco se levanta da água.

| Golpe | Tipo | Distância | Antecipação | Acerto | Recuperação | Total | Alcance | Dano | Fôlego ao bloquear | Punição | Resposta |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Quilha | frontal pesado | meio | 1,35 s (40 q) | q 41 a 45 | 1,70 s (51 q) | 3,22 s | 5,4 m | 56% | 70% | 3 golpes | o machado crava 1 s no gelo |
| Desbaste | varredura | meio | 1,05 s (32 q) | q 33 a 40 | 1,30 s (39 q) | 2,62 s | 5,6 m | 42% | 55% | 2 golpes | por baixo, no lado queimado |
| Costado | rápido | perto | 0,53 s (16 q) | q 17 a 20 | 0,67 s (20 q) | 1,33 s | 2,8 m | 24% | 35% | 1 golpe | bloqueio |
| Quebrar o gelo | área ao redor | colado | 1,20 s (36 q) | q 37 a 42 | 1,60 s (48 q) | 3,00 s | 4,5 m | 36% | 45% | 3 golpes | o buraco fica |
| Remada | avanço | longe | 1,00 s (30 q) | q 31 a 57 | 1,70 s (51 q) | 3,60 s | 11,0 m | 44% | 60% | 3 golpes | ele desliza no gelo e freia mal |
| Âncora | à distância | longe | 1,35 s (40 q) | q 41 a 55 | 1,40 s (42 q) | 3,25 s | 13,0 m | 46% | 60% | 3 golpes | volta pela corrente: cuidado com a volta |
| Tábua acesa | à distância | meio | 0,95 s (28 q) | q 29 a 40 | 0,90 s (27 q) | 2,25 s | 9,0 m | 28% | 25% | 1 golpe | só na fase 3 |
| Cabo | atrás | atrás | 0,60 s (18 q) | q 19 a 23 | 0,80 s (24 q) | 1,57 s | 3,6 m | 28% | 35% | 1 golpe | afastar |
| Embarcar | agarrão | perto | 1,15 s (34 q) | q 35 a 40 | 2,20 s (66 q) | 3,55 s | 3,2 m | 66% | não bloqueia | 4 golpes | aperta contra as costelas do barco; só esquiva |

**Reações:** dano leve 0,3 s, só na região, sem parar o golpe · dano pesado 0,8 s · quebra de postura 1,2 s de queda e 4,5 s no chão · levantar 1,8 s, com empurrão no fim · troca de fase 3,6 s, perigosa e vulnerável · morte 4,1 s.

| Vida | Fase | O que muda |
|---|---|---|
| 100 a 60% | Cais | Pesado, usa âncora e borda. |
| 60 a 30% | Gelo | Arrasta a luta para a placa. Cada pancada abre um buraco que não fecha. |
| 30 a 0% | O fogo pega | A lanterna do cais cai no breu das tábuas dele. Queima de verdade: corre, incendeia o cais e se apaga um pouco a cada mergulho. |

**Pontos fracos.** O lado queimado, a junta entre tábua e carne, o joelho de gelo. **Dano por região.** Gelo quebrado do joelho: manca. Tábuas arrancadas: perde defesa e fica mais rápido.

**Golpe crítico.** O gelo prende a perna. O jogador sobe pelas cavernas do casco e finca na clavícula.

**Arena depois.** Placa de gelo furada, um píer queimado, um navio a menos.

**Corpo no mundo.** Gelo escorrega para os dois; seixo afunda 5 cm; água até o joelho. **Física secundária:** Corrente da âncora, pele de urso, pingentes de gelo que caem.

**Som de leitura.** Corvo volta a gritar quando ele vai recuar. Gelo estala no lado do golpe. **Trilha.** Vento e corvo, tambor de pele, lira de arco grave, vozes de remo sem letra.

**Morte e carcaça.** Deita no que sobrou do barco. Se o jogador acender, queima, e desta vez não volta. **Recompensa.** Direito a barco em Hrafnvik; o filho deve ao jogador uma resposta, não ouro.

## 8. Viúva, a do Fumeiro

**Floresta, Mata do Meio** · masmorra 2, Fumeiro dos Três

Loba velha do tamanho de um boi. Pelo ralo de fumaça, um olho branco, laço de ferro cicatrizado no pescoço com o resto da corrente.

| Medida | Valor |
|---|---|
| Altura no dorso ou na postura de luta | 2,2 m, 1,2 vezes o jogador |
| Altura máxima | 3,6 m, 2,0 vezes o jogador e 1,9 vezes o morador mais alto |
| Comprimento | 4,6 m |
| Envergadura | 4,6 m do focinho à anca |
| Massa aparente | cerca de 650 kg |

**Com o que já existe.** É a "loba velha e a matilha dela" da ficha aprovada, em tamanho de chefe.

**História.** Criou ninhada no fumeiro depois que os três sócios morreram. Os caçadores mataram o macho e venderam a pele. Ela aprendeu a armar o laço ao contrário.

**Território.** Quatrocentos metros de mata em volta do fumeiro. **Sinais antes da luta:** ossos em fila; corvo calado; laço armado do lado de dentro da trilha; árvore marcada de garra a três metros.

**O que o povo faz.** Rui não corta lenha a oeste. Os caçadores dizem "a senhora".

**Arena.** Salão dos varais, 16 × 12 m e 6 m: apertado de propósito. Varais caem, fumaça cega. **Entrada:** A matilha senta na fenda de entrada. Não ataca, só não deixa sair. **Apresentação:** Dois olhos altos demais na fumaça. Um apaga: é o cego.

| Golpe | Tipo | Distância | Antecipação | Acerto | Recuperação | Total | Alcance | Dano | Fôlego ao bloquear | Punição | Resposta |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Abate | frontal pesado | meio | 1,00 s (30 q) | q 31 a 35 | 1,30 s (39 q) | 2,47 s | 4,2 m | 48% | 55% | 2 golpes | esquiva para o lado cego |
| Ancada | varredura | perto | 0,80 s (24 q) | q 25 a 31 | 1,00 s (30 q) | 2,03 s | 3,2 m | 32% | 45% | 2 golpes | recuo |
| Dentada | rápido | perto | 0,43 s (13 q) | q 14 a 16 | 0,50 s (15 q) | 1,03 s | 2,4 m | 22% | 25% | 1 golpe | bloqueio |
| Sacudir | área ao redor | colado | 0,90 s (27 q) | q 28 a 36 | 1,10 s (33 q) | 2,30 s | 3,0 m | 28% | 35% | 2 golpes | a corrente do pescoço roda |
| Bote pela fumaça | avanço | longe | 0,90 s (27 q) | q 28 a 41 | 1,50 s (45 q) | 2,85 s | 9,0 m | 46% | 60% | 3 golpes | a fumaça abre antes |
| Varal | à distância | longe | 1,10 s (33 q) | q 34 a 51 | 0,90 s (27 q) | 2,60 s | 8,0 m | 34% | 45% | 1 golpe | ela puxa a corda com os dentes |
| Coice | atrás | atrás | 0,50 s (15 q) | q 16 a 19 | 0,70 s (21 q) | 1,33 s | 2,6 m | 24% | 30% | 1 golpe | afastar |
| Levar pelo ombro | agarrão | perto | 1,05 s (32 q) | q 33 a 38 | 1,90 s (57 q) | 3,15 s | 2,8 m | 60% | não bloqueia | 4 golpes | tocha na cara solta |

**Reações:** dano leve 0,3 s, só na região, sem parar o golpe · dano pesado 0,7 s · quebra de postura 1,1 s de queda e 4,5 s no chão · levantar 1,6 s, com empurrão no fim · troca de fase 3,2 s, perigosa e vulnerável · morte 3,6 s.

| Vida | Fase | O que muda |
|---|---|---|
| 100 a 60% | Sozinha | Usa varais e as duas saídas. |
| 60 a 30% | A matilha | Uiva 2 s, exposta. Entram três lobos, um por vez. |
| 30 a 0% | Fumaça | Derruba o braseiro. O salão enche e a luta vira de ouvido. |

**Pontos fracos.** Olho cego, pata do laço, barriga no bote. **Dano por região.** Pata dianteira: o bote encurta.

**Golpe crítico.** Presa num varal. O jogador passa a corrente pelo pescoço dela.

**Arena depois.** Varais no chão, chaminé aberta, que é o atalho.

**Corpo no mundo.** Quatro patas com IK, trave e cinza. **Física secundária:** Corrente do pescoço, orelhas, cauda.

**Som de leitura.** Unha na madeira; o silêncio vem antes do bote. **Trilha.** Rabeca grave, tambor de pele e respiração.

**Morte e carcaça.** Arrasta-se até a ninhada. O corpo fica entre a porta e os filhotes. **Recompensa.** Couro, a faca do terceiro sócio, e o que fazer com três filhotes.

## 9. O Padroeiro, o que Ficou no Altar

**Pântano, Vale Afogado** · masmorra 8, Igreja de Baixo

Uma das duas coisas do além das masmorras. Anda como garça em pernas finas que descem na água; por cima, um manto de altar com dobras demais. Onde haveria rosto há o vão de um nicho.

| Medida | Valor |
|---|---|
| Altura em postura de luta | 3,8 m, 2,1 vezes o jogador |
| Altura máxima | 5,6 m, 3,1 vezes o jogador e 2,9 vezes o morador mais alto |
| Envergadura | 6,8 m de braço a braço |
| Massa aparente | desconhecida; os bancos afundam sob ele |

**Com o que já existe.** É a "coisa do altar" da ficha aprovada. O jogo não explica o que é.

**História.** O povo do vale tinha um santo sem nome no nicho. Depois da enchente o nicho amanheceu vazio e a igreja, ocupada.

**Território.** A nave alagada. **Sinais antes da luta:** sapos que calam; chama do gás inclinada para o altar; velas acesas embaixo d’água por reflexo, sem vela em cima; bancos virados para a porta.

**O que o povo faz.** Os febris rezam de costas para ele. Quem olhou não descreve, repete a palavra "alto".

**Arena.** Nave de 24 × 9 m com água na cintura; o caminho é por cima dos bancos. **Entrada:** As cordas do sino sobem sozinhas pelo rombo. **Apresentação:** O altar levanta. O que parecia pano de altar tem pernas.

| Golpe | Tipo | Distância | Antecipação | Acerto | Recuperação | Total | Alcance | Dano | Fôlego ao bloquear | Punição | Resposta |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Ajoelhar | frontal pesado | meio | 1,40 s (42 q) | q 43 a 48 | 1,60 s (48 q) | 3,20 s | 4,8 m | 54% | 60% | 3 golpes | a água abre onde ele vai cair |
| Estola | varredura | meio | 1,10 s (33 q) | q 34 a 45 | 1,30 s (39 q) | 2,80 s | 6,0 m | 36% | 40% | 2 golpes | agachar no vão do banco |
| Bicada | rápido | perto | 0,50 s (15 q) | q 16 a 18 | 0,60 s (18 q) | 1,20 s | 3,6 m | 22% | 20% | 1 golpe | bloqueio |
| Genuflexão | área ao redor | colado | 1,20 s (36 q) | q 37 a 45 | 1,50 s (45 q) | 3,00 s | 4,6 m | 38% | 50% | 3 golpes | onda na água: subir no banco |
| Travessia | avanço | longe | 1,10 s (33 q) | q 34 a 63 | 1,60 s (48 q) | 3,70 s | 12,0 m | 40% | 45% | 3 golpes | cada perna pisa num banco: ver qual |
| Banco | à distância | longe | 1,20 s (36 q) | q 37 a 54 | 1,00 s (30 q) | 2,80 s | 14,0 m | 36% | 50% | 2 golpes | boia depois e vira caminho |
| Perna de trás | atrás | atrás | 0,60 s (18 q) | q 19 a 23 | 0,80 s (24 q) | 1,57 s | 4,0 m | 28% | 35% | 1 golpe | afastar |
| Acolher | agarrão | perto | 1,30 s (39 q) | q 40 a 45 | 2,20 s (66 q) | 3,70 s | 3,4 m | 66% | não bloqueia | 4 golpes | o manto abre e escurece; só esquiva |

**Reações:** dano leve 0,4 s, só na região, sem parar o golpe · dano pesado 0,9 s · quebra de postura 1,4 s de queda e 4,5 s no chão · levantar 2,0 s, com empurrão no fim · troca de fase 4,0 s, perigosa e vulnerável · morte 4,5 s.

| Vida | Fase | O que muda |
|---|---|---|
| 100 a 60% | Missa | Lento, um golpe de cada vez, sempre de frente. |
| 60 a 30% | Gás | Rasga o piso e o gás do lodo sobe. Fogo passa a ser arma dos dois. |
| 30 a 0% | Sem manto | O manto cai. As pernas são onze. A água desce pelo buraco e a nave vira lama. |

**Pontos fracos.** Joelhos, o vão do nicho quando ele se ajoelha. **Dano por região.** Perna quebrada boia. Menos pernas, mais queda.

**Golpe crítico.** Ajoelhado de vez. O jogador entra no manto até o ombro e puxa.

**Arena depois.** Piso aberto, bancos fora do lugar, a porta principal destravada pela lama.

**Corpo no mundo.** Água na cintura; pé busca banco ou fundo. **Física secundária:** Manto em seis panos molhados.

**Som de leitura.** Pingo que para. Madeira que range sob nada. **Trilha.** Órgão sem fole, só ar e tecla; coro muito longe, sem subir.

**Morte e carcaça.** Dobra-se dentro do nicho e cabe. O nicho fica cheio de barro. **Recompensa.** A prata, o livro da paróquia, a receita da febre.

## 10. Rufo, o que Saiu do Fogo

**Cinza, Planície da Cinza** · masmorra 7, Porão do Anfiteatro, e a areia em cima

Urso de arena. Metade do pelo queimou e não voltou. Três barras da jaula cicatrizaram atravessadas no ombro.

| Medida | Valor |
|---|---|
| Altura no dorso ou na postura de luta | 2,6 m, 1,5 vezes o jogador |
| Altura máxima | 5,1 m, 2,9 vezes o jogador e 2,7 vezes o morador mais alto |
| Comprimento | 4,4 m |
| Envergadura | 4,4 m de comprido; 5,1 m em pé |
| Massa aparente | cerca de 1,8 t |

**Com o que já existe.** É a "fera do tratador" da ficha aprovada.

**História.** Estava atrás da grade no incêndio que matou bicho e gente. Saiu com a grade. O tratador o criou de novo, com medo e mel.

**Território.** Porão e areia. **Sinais antes da luta:** arranhão na porta a três metros; barra torta para fora; mel em tigela funda; cinza com pegada redonda.

**O que o povo faz.** Na arquibancada ainda apostam em quanto tempo alguém dura.

**Arena.** Corredor das jaulas (apertado) e, pelo elevador, a areia aberta. **Entrada:** O tratador desce a grade, chorando. **Apresentação:** Ele fareja primeiro. Fica de pé devagar, até as barras do ombro riscarem o teto.

| Golpe | Tipo | Distância | Antecipação | Acerto | Recuperação | Total | Alcance | Dano | Fôlego ao bloquear | Punição | Resposta |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Queda de urso | frontal pesado | perto | 1,20 s (36 q) | q 37 a 42 | 1,50 s (45 q) | 2,90 s | 3,8 m | 55% | 70% | 3 golpes | em pé antes de cair |
| Patada larga | varredura | perto | 0,85 s (26 q) | q 27 a 32 | 1,00 s (30 q) | 2,05 s | 3,6 m | 36% | 50% | 2 golpes | recuo |
| Tapa | rápido | perto | 0,45 s (14 q) | q 15 a 17 | 0,53 s (16 q) | 1,08 s | 2,6 m | 24% | 30% | 1 golpe | bloqueio |
| Raspar as barras | área ao redor | colado | 1,00 s (30 q) | q 31 a 42 | 1,20 s (36 q) | 2,60 s | 3,2 m | 32% | 40% | 2 golpes | ele gira o ombro ferido na parede |
| Disparada | avanço | longe | 0,95 s (28 q) | q 29 a 58 | 1,80 s (54 q) | 3,75 s | 14,0 m | 46% | 70% | 3 golpes | fechar uma grade no caminho |
| Grade | à distância | longe | 1,30 s (39 q) | q 40 a 54 | 1,10 s (33 q) | 2,90 s | 10,0 m | 40% | 60% | 2 golpes | arranca e joga |
| Sentar | atrás | atrás | 0,65 s (20 q) | q 21 a 26 | 1,10 s (33 q) | 1,95 s | 2,4 m | 38% | 55% | 2 golpes | ele cai sentado em quem fica atrás |
| Abraço | agarrão | perto | 1,10 s (33 q) | q 34 a 39 | 2,00 s (60 q) | 3,30 s | 2,8 m | 68% | não bloqueia | 4 golpes | de pé, braços abertos; só esquiva |

**Reações:** dano leve 0,4 s, só na região, sem parar o golpe · dano pesado 0,8 s · quebra de postura 1,3 s de queda e 4,5 s no chão · levantar 1,9 s, com empurrão no fim · troca de fase 3,8 s, perigosa e vulnerável · morte 4,3 s.

| Vida | Fase | O que muda |
|---|---|---|
| 100 a 60% | Jaulas | Cada grade fechada muda o caminho dele. |
| 60 a 30% | Elevador | Quebra o contrapeso e os dois sobem para a areia. |
| 30 a 0% | Fumaça velha | Uma tocha cai na palha. Ele tem pavor de fogo: foge dele, por cima de você. |

**Pontos fracos.** Ombro das barras, focinho, planta do pé. **Dano por região.** Barra arrancada: sangra muito e fica mais rápido.

**Golpe crítico.** De costas na areia. O jogador empurra a barra do ombro para dentro.

**Arena depois.** Jaulas abertas, elevador quebrado, marcas de queimado na arquibancada.

**Corpo no mundo.** Areia: afunda e levanta; pedra: unha risca. **Física secundária:** Gordura e pelo solto, corrente curta.

**Som de leitura.** Bufo antes de levantar; dente batendo antes da disparada. **Trilha.** Trompa curva, tambor de arena e plateia em silêncio.

**Morte e carcaça.** Deita de lado, virado para a jaula dele. O tratador entra e senta junto. **Recompensa.** O livro dos condenados, o salvo-conduto e as chaves das outras jaulas.

## 11. Galhada, o Dono do Passo

**Neve, Norte gelado** · Forte do Passo Branco: pátio e lago gelado, do lado de fora da masmorra 5

Alce de cernelha acima da cabeça do jogador, com pontas de três invernos que não caíram. Nelas, pano de bandeira, corda, um elmo. Gelo até o joelho.

| Medida | Valor |
|---|---|
| Altura no dorso ou na postura de luta | 3,2 m, 1,8 vezes o jogador |
| Altura máxima | 5,5 m, 3,1 vezes o jogador e 2,9 vezes o morador mais alto |
| Comprimento | 4,8 m |
| Envergadura | 4,6 m de ponta a ponta da galhada |
| Massa aparente | cerca de 1,7 t |

**Com o que já existe.** O **último sargento** continua sendo a luta de dentro do forte. O cervo branco do Circo do Sino é outro bicho.

**História.** A guarda cobrava pedágio no passo. Ele passava sem pagar. Um tenente mandou atirar; no inverno seguinte não havia guarda para cobrar.

**Território.** O passo inteiro. **Sinais antes da luta:** troncos descascados a quatro metros; bandeira no galho; neve pisada em círculo; carroça virada sem saque.

**O que o povo faz.** Os desertores jogam feno pela muralha. Chamam de "o tenente".

**Arena.** Lago gelado de 45 m, sob a muralha, com neve funda em volta. **Entrada:** A ponte de tábua cai atrás; a neve da beira chega ao peito. **Apresentação:** O que parecia árvore morta na neve levanta a cabeça.

| Golpe | Tipo | Distância | Antecipação | Acerto | Recuperação | Total | Alcance | Dano | Fôlego ao bloquear | Punição | Resposta |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Descida da galhada | frontal pesado | meio | 1,15 s (34 q) | q 35 a 40 | 1,60 s (48 q) | 2,95 s | 4,8 m | 50% | 65% | 3 golpes | crava no gelo e prende 1 s |
| Ceifa | varredura | meio | 1,00 s (30 q) | q 31 a 39 | 1,20 s (36 q) | 2,50 s | 5,0 m | 38% | 50% | 2 golpes | agachar não basta: recuo |
| Pata | rápido | perto | 0,45 s (14 q) | q 15 a 17 | 0,57 s (17 q) | 1,12 s | 2,4 m | 24% | 30% | 1 golpe | bloqueio |
| Pisoteio | área ao redor | colado | 0,90 s (27 q) | q 28 a 54 | 1,30 s (39 q) | 3,10 s | 3,0 m | 34% | 45% | 2 golpes | três batidas; o gelo racha |
| Investida | avanço | longe | 1,10 s (33 q) | q 34 a 75 | 2,00 s (60 q) | 4,50 s | 20,0 m | 54% | 80% | 4 golpes | cavar com a pata antes; freia mal |
| Neve e gelo | à distância | meio | 0,90 s (27 q) | q 28 a 39 | 0,90 s (27 q) | 2,20 s | 9,0 m | 24% | 20% | 1 golpe | ergue placa com a galhada |
| Coice duplo | atrás | atrás | 0,55 s (16 q) | q 17 a 20 | 0,80 s (24 q) | 1,48 s | 3,6 m | 44% | 60% | 1 golpe | nunca ficar atrás |
| Erguer | agarrão | perto | 1,15 s (34 q) | q 35 a 40 | 1,90 s (57 q) | 3,25 s | 3,6 m | 58% | não bloqueia | 4 golpes | engancha e joga; escudo largado solta |

**Reações:** dano leve 0,4 s, só na região, sem parar o golpe · dano pesado 0,9 s · quebra de postura 1,4 s de queda e 4,5 s no chão · levantar 2,0 s, com empurrão no fim · troca de fase 4,0 s, perigosa e vulnerável · morte 4,5 s.

| Vida | Fase | O que muda |
|---|---|---|
| 100 a 60% | Mede | Gira em círculo, investe de longe. |
| 60 a 30% | Gelo fino | O lago abre em placas. Quem é pesado cai, e ele é pesado. |
| 30 a 0% | Uma ponta só | Metade da galhada parte. Sem equilíbrio, ataca em curva e usa mais as patas. |

**Pontos fracos.** Pescoço quando ergue, joelho com gelo, raiz da galhada. **Dano por região.** Joelho: a investida vira tropeço.

**Golpe crítico.** Galhada presa no gelo. O jogador sobe pelo pescoço e corta.

**Arena depois.** Lago aberto, metade da galhada cravada no meio, visível do alto.

**Corpo no mundo.** Neve funda 40 cm, gelo que escorrega. **Física secundária:** Panos e corda na galhada, barba, crina.

**Som de leitura.** Bufo curto; o gelo avisa onde vai abrir. **Trilha.** Trompa longa sem ataque, vento e tambor espaçado.

**Morte e carcaça.** Cai de frente, a galhada segura a cabeça de pé. **Recompensa.** Pele para três invernos, a ponte livre, a gratidão estranha dos desertores.

## 12. Quilha, a que Veste o Barco

**Costa, Baía de Seixo** · masmorra 12, Garganta do Seixo: praia do naufrágio, na maré baixa

Caranguejo que cresceu além de qualquer concha e vestiu o casco naufragado. Anda com a proa para cima. Craca, corda e uma figura de proa sem rosto.

| Medida | Valor |
|---|---|
| Altura no dorso ou na postura de luta | 4,3 m, 2,4 vezes o jogador |
| Altura máxima | 5,0 m, 2,8 vezes o jogador e 2,6 vezes o morador mais alto |
| Comprimento | 8,5 m |
| Envergadura | 7,8 m de pinça a pinça |
| Massa aparente | cerca de 7 t com o casco |

**Com o que já existe.** A **mestra do barco** continua sendo a luta da gruta. Quilha é o bicho do lado de fora; o casco dela é o do naufrágio da entrada.

**História.** O barco dos monges afundou carregado de peixe. Ela entrou para comer e, quando quis sair, já não cabia.

**Território.** Praia e boca da gruta, com maré baixa. **Sinais antes da luta:** casco que muda de lugar de um dia para o outro; sulco na areia largo como estrada; caranguejo pequeno subindo a pedra; gaivota que não pousa no mastro.

**O que o povo faz.** Os contrabandistas usam o casco como ponto de encontro e nunca o acham.

**Arena.** Praia de 50 × 25 m entre falésia e mar. A maré sobe a luta inteira: é o relógio. **Entrada:** A água fecha a passagem da pedra. **Apresentação:** O jogador passa pelo naufrágio. O naufrágio se levanta.

| Golpe | Tipo | Distância | Antecipação | Acerto | Recuperação | Total | Alcance | Dano | Fôlego ao bloquear | Punição | Resposta |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Tenaz | frontal pesado | meio | 1,25 s (38 q) | q 39 a 43 | 1,60 s (48 q) | 3,02 s | 5,0 m | 55% | 70% | 3 golpes | pinça cravada na areia 1 s |
| Varrer a praia | varredura | longe | 1,15 s (34 q) | q 35 a 46 | 1,40 s (42 q) | 2,95 s | 6,8 m | 40% | 60% | 3 golpes | por dentro, sob o casco |
| Beliscão | rápido | perto | 0,50 s (15 q) | q 16 a 18 | 0,60 s (18 q) | 1,20 s | 3,4 m | 24% | 30% | 1 golpe | bloqueio |
| Sentar o casco | área ao redor | colado | 1,20 s (36 q) | q 37 a 42 | 1,80 s (54 q) | 3,20 s | 4,4 m | 58% | 85% | 3 golpes | as pernas dobram antes; sair já |
| De lado | avanço | longe | 0,95 s (28 q) | q 29 a 67 | 1,70 s (51 q) | 3,95 s | 14,0 m | 46% | 70% | 3 golpes | ela só corre de lado: ficar na proa |
| Pedra de lastro | à distância | longe | 1,20 s (36 q) | q 37 a 54 | 1,00 s (30 q) | 2,80 s | 16,0 m | 38% | 50% | 2 golpes | cai do porão pelo rombo |
| Espuma | à distância | meio | 0,90 s (27 q) | q 28 a 45 | 0,80 s (24 q) | 2,30 s | 7,0 m | 18% | 15% | 1 golpe | escorrega 5 s |
| Popa | atrás | atrás | 0,75 s (22 q) | q 23 a 30 | 1,00 s (30 q) | 2,00 s | 5,0 m | 36% | 50% | 2 golpes | o leme varre |
| Cortar | agarrão | meio | 1,20 s (36 q) | q 37 a 42 | 2,10 s (63 q) | 3,50 s | 4,6 m | 70% | não bloqueia | 4 golpes | pinça menor abre duas vezes; só esquiva |

**Reações:** dano leve 0,4 s, só na região, sem parar o golpe · dano pesado 0,8 s · quebra de postura 1,3 s de queda e 4,5 s no chão · levantar 1,9 s, com empurrão no fim · troca de fase 3,8 s, perigosa e vulnerável · morte 4,2 s.

| Vida | Fase | O que muda |
|---|---|---|
| 100 a 60% | Casco fechado | Só pernas e pinças levam dano. |
| 60 a 30% | Rombo | O costado abre. Dá para acertar dentro; e o lastro cai. |
| 30 a 0% | Sem casco | Sai dele. Mole, branca, veloz e assustada, com água na cintura do jogador. |

**Pontos fracos.** Juntas, olhos na sombra da proa, o corpo mole pelo rombo. **Dano por região.** Pinça grande arrancada: fica no chão e a luta muda de lado.

**Golpe crítico.** Virada. O jogador sobe na quilha e desce pelo rombo.

**Arena depois.** O casco fica onde ela saiu, e vira abrigo e caminho para a gruta.

**Corpo no mundo.** Oito patas com IK em seixo e onda. Precisa de maré própria. **Física secundária:** Cordas, vela rasgada, craca que solta.

**Som de leitura.** Madeira que range como navio; seixo rolando. **Trilha.** Casco batido, corda, concha soprada; nada de melodia até ela sair.

**Morte e carcaça.** Anda para o mar e não chega. A próxima maré traz os pequenos. **Recompensa.** O casco, o que os monges carregavam e uma maré por dia segura.

## 13. O Segundo Remador, o que Ninguém Enterrou

**Fundo, costa gelada** · masmorra 13, Barco sob o Monte

A outra coisa do além. Sentado no segundo banco, com os braços de quem remou longe demais. Preenche o túmulo de lado a lado. Roupa de um povo que ninguém reconhece.

| Medida | Valor |
|---|---|
| Altura em postura de luta | 2,9 m, 1,6 vezes o jogador |
| Altura máxima | 4,1 m, 2,3 vezes o jogador e 2,2 vezes o morador mais alto |
| Envergadura | 7,6 m de mão a mão |
| Massa aparente | menor do que parece; o barco não range sob ele |

**Com o que já existe.** É a coisa rara da ficha aprovada e continua **opcional**: quem lê a pedra e sai não a encontra.

**História.** O navegador foi enterrado só. Quando os parentes abriram, havia dois. Fecharam.

**Território.** O barco. **Sinais antes da luta:** madeira que estala no ritmo de remo; corvos que vão embora; um remo gasto dos dois lados; poeira sem pegada, com a marca de alguém sentado.

**O que o povo faz.** A família não fala no plural.

**Arena.** Interior do barco e a câmara, 23 × 6 m: a exceção de lugar apertado. A altura cai para 2,9 m; a largura não. **Entrada:** A tampa da proa desce, sem barulho. **Apresentação:** Nada se move. O jogador conta os remos, e um está em uso.

| Golpe | Tipo | Distância | Antecipação | Acerto | Recuperação | Total | Alcance | Dano | Fôlego ao bloquear | Punição | Resposta |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Remada funda | frontal pesado | meio | 1,30 s (39 q) | q 40 a 45 | 1,50 s (45 q) | 3,00 s | 5,0 m | 52% | 60% | 3 golpes | entre dois bancos |
| Voga | varredura | longe | 1,20 s (36 q) | q 37 a 51 | 1,40 s (42 q) | 3,10 s | 7,0 m | 38% | 45% | 3 golpes | deitar-se no fundo: agachar vale aqui |
| Pá | rápido | perto | 0,50 s (15 q) | q 16 a 18 | 0,60 s (18 q) | 1,20 s | 3,0 m | 22% | 25% | 1 golpe | bloqueio |
| Balanço | área ao redor | colado | 1,10 s (33 q) | q 34 a 51 | 1,30 s (39 q) | 3,00 s | 4,0 m | 30% | 40% | 2 golpes | o barco inclina: segurar no banco |
| Troca de banco | avanço | meio | 1,00 s (30 q) | q 31 a 45 | 1,50 s (45 q) | 3,00 s | 6,0 m | 42% | 50% | 3 golpes | ele passa por cima de você, sentado |
| Lastro | à distância | longe | 1,20 s (36 q) | q 37 a 51 | 1,00 s (30 q) | 2,70 s | 10,0 m | 36% | 45% | 2 golpes | pedra do fundo do barco |
| Mão para trás | atrás | atrás | 0,60 s (18 q) | q 19 a 23 | 0,80 s (24 q) | 1,57 s | 4,5 m | 28% | 30% | 1 golpe | ele não olha |
| Dar o remo | agarrão | perto | 1,40 s (42 q) | q 43 a 48 | 2,40 s (72 q) | 4,00 s | 3,4 m | 64% | não bloqueia | 5 golpes | oferece; quem aceita senta. Quem recusa esquiva |

**Reações:** dano leve 0,3 s, só na região, sem parar o golpe · dano pesado 0,8 s · quebra de postura 1,2 s de queda e 4,5 s no chão · levantar 1,7 s, com empurrão no fim · troca de fase 3,4 s, perigosa e vulnerável · morte 3,9 s.

| Vida | Fase | O que muda |
|---|---|---|
| 100 a 60% | Um remo | No compasso. O ritmo é a leitura. |
| 60 a 30% | Dois remos | O compasso dobra e o túmulo entra em água. |
| 30 a 0% | Fora do compasso | Levanta. Não cabe; o teto cede. Terra, raiz e luz do dia. |

**Pontos fracos.** Pulsos, o banco onde ele está preso. **Dano por região.** Pulso: larga um remo, e o jogador pode usá-lo de escora.

**Golpe crítico.** Parado, de mãos abertas. O jogador põe o remo de volta no colo dele e empurra.

**Arena depois.** Teto aberto; o barco fica exposto e Hrafnvik precisa decidir de quem é.

**Corpo no mundo.** Fundo de barco inclinado; ele quase nunca põe o pé no chão. **Física secundária:** Manga larga, corda do remo.

**Som de leitura.** Remo na água, onde não há água. **Trilha.** Só remo, casco e uma nota de voz masculina; sem crescer.

**Morte e carcaça.** Volta ao banco. Há de novo um corpo só, e não é o dele. **Recompensa.** O broche, a pedra de rota e um nome para gravar.
