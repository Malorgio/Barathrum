# Montanhas e horizonte: auditoria e proposta

20/12/2026. Base: `v8/corpo-luz-territorio` (c793610), branch local `montanhas/horizonte`. Fase 1 de 8. **Nada do jogo foi mudado.** Este documento pede aprovação do Felipe antes da fase 2.

## Estado das fases

| Fase | Estado |
|---|---:|
| 1. Auditoria do horizonte | 100%, aprovada pelo Felipe em 20/12 (falta só FPS com uma cópia do jogo) |
| 2. Geografia nomeada e silhueta | 100%: prévias 58 e 60 e nomes aprovados (21/12) |
| 3. Vale suíço de referência em prévia | 75%: malha própria com textura, mata, rio e cachoeira (prévias 62 a 64); falta aprovação e o mirante |
| 4. Rocha com estrato e PBR | 0% |
| 5. Neve por sombra, vento e inclinação | 0% |
| 6. Vegetação por altitude e água de degelo | 0% |
| 7. Luz, sombra de montanha, atmosfera e clima de pico | 0% |
| 8. LOD, auditorias e desempenho no M1 | 0% |

## 1. Como o horizonte é feito hoje

| Peça | Onde | Como |
|---|---|---|
| Anel da serra | `src/v8/20-territorio.js`, cordilheira contínua | Um anel de 300 × 30 vértices, de 196 m a 1.050 m da fogueira. Relevo por ruído (`fbm` em crista), igual em toda a volta, com uma garganta ao sul. Cor só por vértice, material Lambert, **sem textura e sem mapa de normal**. Névoa aérea própria (`V8.aerial`). |
| Malha de longe | `src/v8/84-estrada.js`, "de longe: uma malha só" | Grade de 108 × 120 vértices a cada 24 m, do lado da estrada até as serras além do lago. Mesma cor por vértice e mesma regra de neve. É o que se vê de Salmoura. |
| Chão da serra | `src/v8/15-longe.js` (`V8.serraH`, `bruto`) | A mesma conta do anel, usada como chão de verdade ao longo da estrada. |
| Maciço do covil (noroeste, perto) | `game-source.html`, `groundH` (maciço a −132, −112; ombro a −104, −82) | Morro de 26 m no chão da vila, com neve pintada no chão quando a altura passa de um limiar. |
| Rochedos | `src/v8/20-territorio.js`, `crag` | Cones antigos trocados por rochedos com textura de pedra; os de mais de 20 m ganham neve por faixa de altura (`ss(.50,.74,y)`). |

**Regra da neve hoje**, nas três malhas: `ss(118,196,h)`, ou seja, branco a partir de uma altura, com um pouco de ruído. É exatamente a faixa branca por altura que o pedido proíbe.

## 2. Provas

Grades com quatro direções (N, L, S, O), quatro horas (5 h, 12 h, 18 h 30, 23 h) e três estados do ar: névoa densa, céu limpo e "cru" (névoa do jogo e névoa aérea zeradas, para ver a geometria sem tempero).

| Lugar | Ponto | Arquivo |
|---|---|---|
| Vila, praça | 6, 8 | `previas/50-horizonte-auditoria-vila.jpg` |
| Estrada, saída da garganta | −70, 330 | `previas/51-horizonte-auditoria-estrada1.jpg` |
| Estrada, meio | −210, 460 | `previas/52-horizonte-auditoria-estrada2.jpg` |
| Estrada, alto | 10, 930 | `previas/53-horizonte-auditoria-estrada3.jpg` |
| Lagoa da abertura | −62, 112 | `previas/54-horizonte-auditoria-lagoa.jpg` |
| Salmoura | −300, 2200 | `previas/55-horizonte-auditoria-salmoura.jpg` |
| Teleobjetiva (30°), vila, N e L | 6, 8 | `previas/56-horizonte-prova-vila-tele.jpg` |
| Teleobjetiva (30°), Salmoura, N, NO e NE | −300, 2200 | `previas/57-horizonte-prova-salmoura-tele.jpg` |

Ferrugal, Aurelia, Derradeira e Ukhumar ainda não existem no chão; não há o que fotografar de lá.

## 3. Defeitos com prova

Severidade: **alta** quebra a imersão em qualquer hora; **média** aparece em certas horas ou ângulos.

| # | Defeito | Onde se vê | Causa no código | Severidade |
|---|---|---|---|---|
| D1 | **Neve em faixa de altura.** Todo pico fica branco do mesmo jeito, acima da mesma cota, em parede íngreme e em face de sol. | Todas as grades; mais claro em 56 e 57 "cru". | `ss(118,196,h)` no anel e na malha de longe; `ss(.50,.74,y)` nos rochedos. | Alta |
| D2 | **Face lisa sem textura.** Encosta é um degradê de cor de vértice, sem estrato, fenda, talude nem pedra solta. De perto parece papel dobrado. | 56 e 57 "cru", 12 h. | Material Lambert com cor por vértice, sem mapa. | Alta |
| D3 | **Triângulo visível.** Quinas retas de 20 a 50 m nas cristas e nas encostas. | 56 "cru" (L), 57 (NE), 53 (L, morro perto). | Anel com 300 divisões na volta (22 m entre vértices a 1 km) e 30 anéis (até ~50 m na direção do raio); malha de longe a cada 24 m. | Alta |
| D4 | **Mesma crista em toda a volta.** Serrote de dentes pequenos e parecidos, sem pico dominante, sem ombro, colo, circo ou parede. Nenhuma montanha tem forma que se reconheça e se nomeie. | Todas; 50 (N, O) e 55 (N). | Um só ruído para o anel inteiro; nenhuma silhueta desenhada. | Alta |
| D5 | **Ao meio-dia a cadeia vira uma placa branca.** Com névoa ou céu limpo, a serra perde todo o relevo e fica um recorte claro chapado. | 52 e 55, linhas de 12 h "névoa" e "limpo"; 57 "limpo". | Névoa aérea forte demais sobre uma malha sem sombra própria; a cor de neve é quase a cor do céu. | Alta |
| D6 | **Sem camadas de distância.** Perto, meio e longe têm o mesmo tom; não há cadeia próxima escura, média azulada e distante quase desenho. | Todas. | Uma só malha por direção, com névoa uniforme por distância. | Alta |
| D7 | **Dentes pretos contra o céu.** Com o ar zerado, as costas de faces aparecem como serrilha preta recortada. | 52 e 53, "cru". | Material de dois lados (`DoubleSide`) e normal de grade, sem luz de céu no verso. | Média |
| D8 | **Montanha sem vegetação, rocha nua nem água.** Da mata do vale ao pico não há transição: não há conífera subindo, pasto alto, rocha nua, geleira, riacho nem cachoeira. | Todas. | Nada disso existe nas malhas de longe. | Alta |
| D9 | **Sem sombra de montanha.** A serra não faz sombra no vale nem em si mesma; o sol não acende a crista antes do fundo. | 50, 5 h e 18 h 30. | Iluminação só por normal; sem mapa de horizonte. | Média |
| D10 | **Noite boa de silhueta, mas sem lua na aresta.** À noite o recorte azul funciona; é o momento mais bonito hoje. Falta a lua recortar aresta e a neve devolver luz. | 23 h em todas. | Mesmo material de dia. | Média |

O que já funciona e deve ser mantido: a garganta ao sul que abre a estrada, a escala geral (anel de 196 m a 1 km, picos de 150 a 400 m) e a leitura de silhueta à noite e de madrugada.

Descartado depois de conferir: a cunha escura vista de Salmoura para noroeste é a vela do barco, não corte de malha.

## 4. Fichas

| Trecho | Silhueta e crista | Encosta e rocha | Neve | Vegetação e água | Luz e sombra | Textura | LOD | Malha medida |
|---|---|---|---|---|---|---|---|---|
| Anel norte (os futuros Dentes Brancos) | serrote uniforme, sem pico dominante | degradê liso | faixa por altura | nenhuma | só pela normal | nenhuma | um nível só | anel inteiro: 2 malhas da serra somam 43.920 triângulos (anel + malha de longe) |
| Anel leste e oeste | igual ao norte | igual | igual | nenhuma | igual | nenhuma | um nível | incluído acima |
| Garganta sul (estrada) | abre bem o vale | morro perto com faces retas (53, L) | pouca | capim e pinheiro no pé, nada acima | ok de dia | chão do jogo perto; nada no alto | chão perto + anel | chão: 64 pedaços, 165.888 triângulos |
| Serras além do lago (Salmoura) | dentes repetidos, cume com quina de 24 m | lisa | faixa por altura | nenhuma; o lago não reflete a serra | some ao meio-dia (D5) | nenhuma | um nível | chão de longe: 25 pedaços, 48.256 triângulos |
| Maciço do covil (noroeste, perto) | morro baixo de 26 m, não lê como montanha de dragão | chão do jogo | pintada por altura no chão | mata em volta | normal | textura do chão | chão | dentro do chão |
| Rochedos | bons de perto | textura de pedra real | faixa por altura nos grandes | — | normal | pedra com mapa de normal | um nível | 32 malhas, 42.320 triângulos |

Chamadas de desenho por quadro, ao meio-dia de céu limpo: vila 417, estrada 734, Salmoura 139.

**FPS: não medido de forma válida.** Esta máquina é o próprio MacBook Air M1 de 16 GB, mas durante a auditoria havia três cópias do jogo abertas ao mesmo tempo (outras sessões testando a vila e a catedral). Os números saíram de 12 a 34 FPS e não servem. Antes da fase 2, medir de novo com uma cópia só, nos mesmos três pontos, com e sem a serra.

## 5. Proposta: geografia nomeada

No jogo, norte é −z (Salmoura fica em +z). O mapa-mestre (`previas/10-mapa-mestre.jpg`) põe os Dentes Brancos fechando todo o norte, de Ferrugal até a Planície da Cinza, e uma serra descendo pelo leste. A proposta segue o mapa.

| Nome | Onde, a partir da vila | Forma | Quem conta |
|---|---|---|---|
| **Os Dentes Brancos** | toda a cadeia norte, de 700 m a 1 km | crista longa e quebrada, com três picos que se reconhecem | — |
| **O Covil**, montanha de Orbelkampaxis | noroeste, o maciço que já existe perto da vila, crescido e ligado à cadeia | ombro largo e escuro, sem neve no flanco do covil: a pedra é morna ali. Fumaça rala em dia frio | Tomé, vigia do poço: "Neve não para naquele ombro. Ou o chão é quente, ou alguém respira embaixo." |
| **O Dente do Ferreiro** | noroeste, acima de Ferrugal | espigão de rocha avermelhada, estratos inclinados, quase sem neve | Martim Brasa: "A pedra lá em cima tem a cor do ferro que esfria. Meu avô dizia que Ferrugal nasceu de um pedaço que caiu." |
| **O Colo da Forja** | entre o Covil e o Dente do Ferreiro | sela baixa onde passará a estrada de Ferrugal, em zigue-zague, com abrigo e marco | Quim Meio-Copo: "Subi até o abrigo uma vez. O fôlego acaba antes da estrada." |
| **A Viúva** | norte, em frente à rua da igreja | o pico mais alto: uma aresta afiada de um lado e parede do outro, assimétrica. É o pico que orienta quem se perde | Elias, o sineiro: "Quando a Viúva some na nuvem, o sino tem que tocar mais alto." |
| **Circo do Sino e Geleira do Sino** | nordeste, aos pés da Viúva | circo glacial em concha, geleira pequena, cachoeira de degelo e um lago verde-acinzentado | Dália, que acende as velas: "No verão a geleira canta. Parece sino debaixo d'água." |
| **Rio Frio** | nasce na Geleira do Sino, desce pelo leste até o Vale Afogado e o lago de Salmoura | riacho branco no alto, rio verde contido no vale, ponte de pedra na estrada leste | Dinis Anzol: "A água do Rio Frio chega ao lago ainda com gosto de neve." |
| **Os Sete Irmãos** | nordeste | sete torres de pedra numa crista só, cada uma com o seu chapéu de neve só onde a sombra deixa | Jeremias, o pastor: "Leva as ovelhas até o terceiro irmão. Depois do quarto, nem o lobo sobe." |
| **Serra da Cinza** | leste, descendo para a Planície da Cinza | mais baixa, seca, sem neve no lado do sol, pedra clara | Ymra: "A serra do leste segura a chuva. Do outro lado, só cinza." |
| **A Garganta** | sul, a que já existe | mantida | — |

**Vale suíço de referência (fase 3):** o vale norte, olhando da saída norte da vila para a Viúva. Fundo verde contido com o Rio Frio sinuoso, ponte de pedra, campo cercado e uma aldeia pequena encaixada na curva (só vista de longe, sem gente nem interior), floresta de conífera subindo e espaçando, pasto alto com a cabana do pastor, cachoeira do Circo do Sino, ruína antiga na encosta e a Viúva fechando o fundo. Alma Barathrum: sino ao longe, névoa no fundo do vale de manhã.

## 6. Referências

Estrutura vem de pintura e foto de vale alpino; **cor nunca vem de cartão-postal**. Cada imagem escolhida entra em `docs/CREDITOS.md` com autor, fonte e licença antes de ser usada.

| Referência | Licença | Copiar | Nunca copiar |
|---|---|---|---|
| Caspar Wolf (1735–1783), pinturas de geleiras e gargantas do Oberland | domínio público (autor morto há mais de 200 anos) | rocha com estrato, escala do homem contra a parede, luz baixa | — |
| Joseph Anton Koch, *Der Schmadribachfall* (1821–22) | domínio público | vale em camadas: campo, mata, cachoeira, pico; composição vertical | verde saturado do primeiro plano |
| Alexandre Calame (1810–1864), lagos e tempestades alpinas | domínio público | nuvem agarrada no pico, sombra de montanha sobre o vale, céu pesado | contraste teatral demais |
| Fotos do vale de Lauterbrunnen e de Grindelwald no Wikimedia Commons | conferir e registrar a licença de cada arquivo (CC0, CC BY ou CC BY-SA) | forma real de circo, cachoeira de degelo, limite da floresta, neve em colo e sombra | céu azul de cartão-postal e verde de propaganda |
| Texturas de rocha, cascalho e neve do Poly Haven e do ambientCG | CC0 | cor, normal, rugosidade e AO para rocha estratificada, talude e neve | — |

Paleta-alvo: verdes de oliva escura e musgo, pedra cinza-castanha, neve que fica azulada na sombra e nunca branco puro, céu que pende para o cinza-pérola. Nada perto do caso ruim de Neverwinter Nights 2.

## 7. Caminho técnico proposto (para aprovar, não implementado)

1. **Silhueta desenhada:** cada pico nomeado vira um perfil de crista feito à mão (pontos de controle), com ruído de erosão só por cima. Some o serrote uniforme.
2. **Três faixas de distância:** cadeia próxima (até ~600 m) com malha fina e textura; média com malha mais leve e tom azulado; distante como silhueta pintada em camadas (impostor), sem triângulo visível.
3. **Rocha:** textura PBR projetada nos três eixos (triplanar), para não esticar em parede; estrato inclinado e fenda por cima.
4. **Neve:** decidida por inclinação, sombra (face norte), concavidade (colo, circo) e vento, com borda irregular e cornija; brilho contido no fim da tarde.
5. **Vegetação e água:** faixas que se misturam por altitude e exposição; conífera em impostor; geleira, riacho e cachoeira com névoa e som próprios.
6. **Luz:** mapa de horizonte pré-calculado para a sombra da montanha andar pelo vale e o sol acender a crista primeiro.
7. **Orçamento:** a serra hoje custa cerca de 44 mil triângulos. A meta é ficar perto disso na média, gastando mais na cadeia próxima e menos no longe, sempre medido no M1 com uma cópia só do jogo.

## 8. Para aprovar antes da fase 2

1. Os nomes, lugares e falas da seção 5.
2. O vale norte como vale de referência.
3. As referências e a paleta da seção 6.
4. O caminho técnico da seção 7, em especial trocar o anel por perfis desenhados e impostores no longe.

## 9. Fase 2: o que já entrou (aguardando aprovação)

**Crista desenhada** (`src/v8/16-dentes.js`, ligada no anel em `20-territorio.js`):
- Cada pico da seção 5 tem rumo, raio, altura e forma próprios. A Viúva tem parede de um lado e aresta do outro. Os Sete Irmãos têm espaçamento e porte desiguais. O Covil é largo e sem neve.
- Altura máxima, a partir do chão: Viúva 470 m, Dente do Ferreiro 360 m, Circo do Sino 330 m, Sete Irmãos até 334 m, Covil 250 m (mais perto, a 440 m), Serra da Cinza e colinas do oeste de 150 a 180 m.
- Entre os picos, a crista fica mais baixa, com dentes onde a pedra é dura e quase lisa onde é gasta. Nervuras e ravinas descem da crista.
- O sul (garganta e estrada) continua igual. A malha de longe vista de Salmoura não mudou nesta etapa.
- O anel ficou mais fino: 720 × 44 vértices em vez de 300 × 30, e não monta mais os triângulos ao sul que o material já escondia.

**Falas:** Tomé, Martim, Quim, Elias, Dália, Dinis, Jeremias e Ymra ganharam uma fala de dia cada, com a frase da seção 5.

**Prévia:**
- `previas/58-dentes-antes-depois-torre.jpg`: antes e depois da torre do sino, às 7 h (ar zerado), 18 h 30 e 23 h.
- `previas/59-dentes-nomes-torre.jpg`: o depois em quatro horas, com e sem ar, com os nomes dos picos.

**Custo:** a serra passou de 43.920 para 70.412 triângulos (o anel sozinho, de cerca de 18 mil para cerca de 44,5 mil). A cena inteira tem de 1,2 a 1,8 milhão, então são 2% a mais. Medindo antes e depois alternados, duas vezes, na mesma máquina e com a mesma carga:

| Ponto | Antes | Depois |
|---|---|---|
| Vila, olhando o norte | 13,3 e 14,6 | 15,0 e 14,7 |
| Estrada | 18,9 e 19,1 | 20,9 e 19,6 |
| Torre do sino | 15,1 e 15,6 | 15,7 e 16,1 |

A diferença fica dentro do ruído. Os números absolutos **não valem para a meta de 30 FPS**: havia mais duas cópias do jogo abertas por outras sessões.

**O que a prévia ainda não resolve (fica para as próximas fases):**
- Neve ainda por faixa de altura, exceto no Covil (fase 5).
- Face ainda lisa, sem textura nem estrato (fase 4).
- Ao meio-dia de céu limpo a névoa aérea ainda lava a cadeia (fase 7).
- Sem vegetação, geleira, rio nem cachoeira (fase 6).
- Visto da torre, há umas placas claras flutuando a leste às 7 h sem névoa. Já estavam no antes; não são da serra.

## 10. Fase 2: as paredes do vale da estrada

O Felipe aprovou a prévia 58 em 21/12.

Ao sul o chão é de verdade: dá para andar até lá, e a malha de longe só repete o chão. Por isso a forma entrou na altura do chão (`bruto` em `src/v8/15-longe.js`), não só na malha de longe. Quem anda até a encosta pisa no mesmo morro que viu de Salmoura.

- Dez maciços desenhados em `V8.macicosSul` (`src/v8/16-dentes.js`), cinco de cada lado da estrada, de 270 a 570 m de altura.
- Cada maciço tem a parede íngreme virada para a estrada e o lado manso para fora. Juntos fazem a crista.
- O destaque é um chifre estreito a noroeste de Salmoura, a cerca de 830 m da estrada.
- O ruído antigo sobra mais baixo, como pé de morro entre os maciços. O granulado de 70 m cede onde há maciço.
- Nada muda a menos de ~500 m da estrada, nem no lago, nem em Salmoura.

**Prévia:** `previas/60-macicos-antes-depois-salmoura.jpg`, antes e depois de Salmoura às 7 h e 23 h sem ar e às 18 h 30 com céu limpo.

Na primeira tentativa as paredes ficaram baixas demais e o vale perdeu imponência. Subi os maciços em 45% e o pé de morro, e é essa a versão da prévia.

**Custo:** o chão não ganhou triângulos; só mudou a altura. Medi antes e depois alternados, duas vezes. Em Salmoura deu antes 24,1 e 32,8 e depois 29,9 e 38,9 FPS. O mesmo build variou até 9 FPS entre rodadas, porque outra cópia do jogo estava aberta. Não há sinal de custo novo, mas a medição limpa no M1 continua pendente.

**Nomes:** estes maciços ainda não têm nome no jogo. Para aprovar, proponho dois:
- o chifre a noroeste de Salmoura se chamaria **o Espeto do Sal**;
- o maciço mais alto do leste se chamaria **o Ombro do Rio Frio**, por onde o rio desce até o lago.

## 11. Fase 3: o vale do Rio Frio (prévia de composição)

O Felipe aprovou a prévia 60 e os nomes Espeto do Sal e Ombro do Rio Frio em 21/12. Benedita (a salineira) e Onofre (o faroleiro) falam deles em Salmoura.

**O que entrou** (`src/v8/16-dentes.js`, ligado no anel em `20-territorio.js`):
- **Vale glacial em U** no rumo 8°, da borda norte da vila até o pé da Viúva. A vila fica num terraço, uns 25 m acima do fundo. O fundo, de 60 a 110 m de largura, sobe devagar. As paredes sobem de 85 a 225 m, com nervura e ravina.
- **Cores por faixa:** pasto no fundo, dividido em parcelas com tons de pasto e feno e sebes. Mata escura de conífera nas paredes até ~150 m acima do fundo, depois rocha. Sem neve no fundo.
- **Rio Frio** em curvas, nascendo no pé da cachoeira e sumindo atrás do terraço da vila.
- **Degrau do Circo do Sino** em rocha nua, com a cachoeira e a bacia de espuma.
- **A aldeia na curva do rio:** oito casas de pedra e madeira com telhado de lousa e uma capela com torre.
- **Construções soltas:** dois celeiros, a cabana do pastor no pasto alto, uma ruína de torre na encosta leste e a ponte de pedra.
- **Névoa da serra:** passa a começar a 150 m, com 35% da névoa do bioma. O tempo fechado ainda sobe a névoa sozinho. Com isso o perto lê o relevo e o longe continua velado, que é a correção do defeito D6 (camadas de distância). Isso adianta um pedaço da fase 7 e vale para a serra inteira.

**Ponto de vista:** a vila não deixa sair para o norte, e do chão a borda do terraço esconde o vale. Da torre do sino, a catedral tapa. Por isso a prévia é tirada de um **mirante proposto na muralha norte**, a 16 m de altura, em (20, −188). Ele ainda não existe no jogo. Construí-lo é proposta para aprovar.

**Prévia:** `previas/61-vale-rio-frio-mirante.jpg`, rumos 352°, 8° e 24°, quatro horas, névoa, céu limpo e ar zerado. No build antigo esse ponto ficava dentro do morro; não havia vale.

**Custo:** o vale soma 746 triângulos, e o anel continua com os mesmos 70.412 da serra. Medi antes e depois alternados. Do mirante deu antes 19,3 e 20,8 e depois 21,4 e 20,0 FPS: diferença dentro do ruído, ainda com outra cópia do jogo aberta.

**Avaliação honesta:** a composição está certa; o rio leva o olho até a aldeia, a cachoeira e a Viúva. O acabamento **não chega a "deslumbrante"**:
- o rio parece uma faixa escura e não reflete o céu;
- a cachoeira sai como uma haste fina e marrom;
- o paredão do circo mostra listras verticais (as colunas do anel);
- as paredes são lisas, sem textura, estrato nem árvore;
- com névoa e céu limpo o fundo do vale ainda fica velado.

A causa é a mesma: o vale está desenhado no anel do horizonte, que tem um vértice a cada 15 a 20 m na direção do raio, sem textura e com uma cor por vértice. Serve para longe, não para um vale que é o quadro principal da vila.

**Proposta para chegar ao padrão:** uma malha própria para o vale, com 2 a 4 m entre vértices perto e mais aberta longe, com:
- rocha, pasto e neve em textura PBR CC0, projetada nos três eixos;
- conífera em impostor;
- rio com o material de água do lago, refletindo o céu;
- cachoeira com espuma e névoa.

Isso junta as fases 4, 5 e 6 neste vale. O vale vira a prova de qualidade, que depois se espalha para o resto da cadeia.

## 12. Fase 3: o vale do Rio Frio em malha própria

Aprovado em 21/12 fazer a malha própria (`src/v8/21-vale.js`).

**O que entrou:**
- **Chão próprio** num retângulo de 660 × 1.120 m ao longo do vale. Tem 3 m entre vértices ao longo do vale e de 4 a 9 m para o lado, mais fino no meio. São 79.800 triângulos. O anel deixa de desenhar esse retângulo. Nas bordas a malha repete a altura e a cor do anel, com uma saia de 14 m, para não ficar emenda nem fresta.
- **Relevo novo:**
  - estrato em degraus e crista quebrada nas encostas íngremes;
  - leito do rio cavado 1,5 m abaixo do pasto;
  - pequenas ondulações no fundo.
- **Textura** projetada nos três eixos, sem esticar em parede. As três são do Poly Haven, CC0, já creditadas em `docs/CREDITOS.md`:
  - `rock_wall_08`: rocha, com estrato inclinado e quebrado;
  - `aerial_grass_rock`: pasto em parcelas de pasto e feno;
  - `forrest_ground_01`: chão de mata.
  - Uma mancha grande por cima quebra a repetição.
- **Neve** decidida por inclinação, face norte e altura acima do fundo, e não mais por faixa só. É a primeira prova da fase 5.
- **3.472 coníferas** em três andares de cone, só onde a mata cabe. Ficam mais espaçadas no alto, com tons variados.
- **O Rio Frio:**
  - água de verdade, que devolve o céu e corre;
  - nível sempre descendo, 60 cm abaixo da margem.
- **A cachoeira do Circo do Sino:** lâmina com filetes que escorrem e um véu de água no pé.
- **Casas, capela, ponte, celeiros e ruína:** passaram para a altura nova do chão.

**Prévias:**
- `previas/62-vale-malha-propria-antes-depois.jpg`: o vale no anel (prévia 61) contra a malha própria. Mostra 12 h com céu limpo, 12 h com ar zerado e 18 h 30.
- `previas/63-vale-malha-propria-mirante.jpg`: a grade completa do mirante.
- `previas/64-vale-malha-propria-tele.jpg`: a teleobjetiva (28°).

**Custo:**
- O vale soma ~154 mil triângulos (79.800 do chão e ~73 mil das árvores), e a cena vai de 1,2–1,8 milhão para 1,4–1,9 milhão.
- Chão e árvores agora saem do quadro quando a câmera não olha para eles.
- O A/B com o build anterior não deu conclusão. Duas outras cópias do jogo estavam abertas, e o mesmo build variou de 12 a 33 FPS. Na primeira rodada o depois veio mais lento, na segunda não.
- **É o item mais urgente da fase 8: medir com uma cópia só no M1.** Se pesar, há duas saídas: árvores longe em impostor e chão mais aberto nas cristas.

**Falta, com honestidade:**
- Com névoa e céu limpo o fundo do vale ainda vela muito. O ar de dia claro de montanha é da fase 7.
- O paredão do circo é uma parede escura e contínua. Pede saliências, cornijas e escorrimento.
- A cachoeira é uma lâmina reta. Pede degraus e respingo.
- Visto da vila no chão, o vale não aparece; só do mirante proposto, que ainda não existe.

## 25/12: serras novas de Aldermere e vale do sul

Aprovadas por Felipe e ligadas no jogo (`?serra=velha` compara com as antigas). Corrige a montanha suspensa e os buracos, tira os marcos chapados da V7, e troca a encosta lisa por relevo esculpido fora do jogo, com neve e mata pela forma do terreno. O que faz, medidas e o que falta: `previas/serras/LEIA.md`.
