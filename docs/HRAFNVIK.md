# Hrafnvik, a dos Corvos: concept, planta, trecho do cais e cidade

**No jogo e na `main` desde 23/12/2026;** o que segue é a proposta de 22/12, com o registro do que foi feito no fim. A cena, os desenhos e os dados ficam em `previas/hrafnvik/`; as medidas saem de `concept/planta.js`, que lê o terreno atual da ilha.

Alturas são sobre a água do mar (no código, a água está em y = −6). Personagem: 2,1 m.

## Decisão que falta: onde fica

![Mapa](../previas/hrafnvik/imagens/mapa.jpg)

| | A. Corte no planalto, norte de Aurelia | B. Pé da cordilheira norte | C. Ria do sudoeste |
|---|---|---|---|
| Centro (x, z) | 1640, −3100 | −1400, −5400 | −3260, 3700 |
| Altura do terreno a 150 / 300 / 600 m | 231 / 239 / 332 m | 138 / 178 / 337 m | 0 / 11 / 73 m |
| Até Aurelia (Sete Selos) | **2,6 km** | 9,5 km | 8,6 km |
| Até Ferrugal | 6,4 km | 7,9 km | 8,2 km |
| Até Salmoura | 7,3 km | 11,5 km | **3,5 km** |
| Obra no terreno | cortar | cortar menos | erguer montanhas |

**Recomendo A.** É o único com paredes altas perto do comércio, e fica ao norte, onde o mapa novo da província já desenha a cidade. O custo é a distância a Salmoura, que B piora e C resolve sem ter fiorde. As distâncias de A já incluem os 576 m de zigue-zague que descem até a cidade; as de B e C são até a borda do lugar.

O mapa da província é esquemático (Aurelia também está deslocada nele), então ele confirma a direção, não a posição exata.

## Vistas

![Chegada de barco](../previas/hrafnvik/imagens/chegada.jpg)

Todas em `previas/hrafnvik/imagens/`: da água (`chegada`, `agua`, `noite`, `boca`), a pé (`cais`, `terraco`, `queda`, `estaleiro`, `stave`, `entrada`) e do alto (`aerea`).

## O que muda no terreno

![Cortes](../previas/hrafnvik/imagens/cortes.jpg)

- Cortar 18,4 milhões de m³ em 24,5 hectares (até 224 m de fundo) para abrir o canal e a bancada da cidade.
- Erguer 5,3 milhões de m³ em 8,5 hectares (até 221 m) para a serra atrás da cidade. Sem isso o sol entra cedo e a cachoeira fica baixa.
- Resultado: serra de 260 a 297 m, parede da frente de 74 a 131 m junto à cidade e até 219 m na cabeceira.
- Estrada nova do planalto até a entrada, com 24% de rampa máxima.

Esse terreno pertence à sessão da ilha. O pedido a ela é: canal, bancada, serra e estrada conforme `planta.js`, malha mais fina nas paredes (a de hoje não segura rocha vertical) e vegetação que respeite o corte. Os limites de posição do save também precisam cobrir (1640, −3100).

## Planta

![Planta](../previas/hrafnvik/imagens/planta.jpg)

| Nível | Altura | O que há |
|---|---|---|
| Degrau baixo | 0,75 m | barcos pequenos |
| Cais de madeira sobre estacas | 2,1 m | 8 m de largura, quatro píeres de 23 × 3,6 m |
| Rua de pedra | 2,6 m | cerca de 10 m de largura; 11 armazéns e oficinas |
| Primeiro terraço | 8,6 m | longhouses; passarelas saem do sótão dos armazéns |
| Segundo terraço | 15,4 m | longhouses e chegada da estrada (entrada a 15 m) |
| Terceiro terraço | 22,4 m | longhouses e salão do jarl |
| Rochedo da stave | 34 m | igreja, barcos virados como lápides |
| Vigia | 181 m | sino de madeira, vista até a Boca |

- **Água:** 113 m de margem a margem na cidade, 80 m navegáveis, 38 m de fundo. Na Boca, o corte dá 75 m (cerca de 50 m medidos de través).
- **Circulação:** escadas de 2,1 a 2,6 m de largura entre terraços e uma rampa de carga do cais ao primeiro. Entre o primeiro e o segundo só há escadas; carroça chega pela estrada. Se quiser carroça do cais à estrada, a fase 2 precisa de outra rampa.
- **Cachoeira:** cerca de 190 m de queda, depois um canal de pedra que move a roda da serraria (5,3 m) e a da mó (4,5 m) antes de sair no cais.

## Tamanho das coisas

| | Medida | Em pessoas de altura |
|---|---|---|
| Stave | 18 × 13,6 m, agulha a uns 33 m do piso | 16 |
| Salão do jarl | 33 × 11 m, 12,2 m de alto, porta de 2,4 × 3,3 m | 6 |
| Longhouses (14) | 14 a 24 × 6,6 a 8,4 m, 7 a 8 m de alto, porta de 1,5 × 2,55 m | 3 a 4 |
| Armazéns | 8 a 9,6 × 12,4 m, beiral a 6,6 m | 3 no beiral |
| Casco no estaleiro | 23 × 5,2 m | |
| Navios no cais | 21 a 24 m | |

A agulha da stave aparece desde a Boca até o fundo do fiorde (conferido em nove pontos da água). Antes da Boca, a rocha a esconde: ela surge quando o barco faz a curva. Do cais, a porta da igreja só se vê do lado leste.

## Sol e sombra

Calculado com o sol do jogo, sobre o terreno proposto. Parte da cidade sem sol direto:

| 9h | 10h | 10h30 | 11h | 11h30 | 12h | 13h às 14h30 | 17h30 | 18h |
|---|---|---|---|---|---|---|---|---|
| 100% | 93% | 65% | 38% | 15% | 1% | 0% | 10% | 83% |

**Não dá para manter metade na sombra até o meio-dia.** O sol do jogo chega a 73° e passa por cima de qualquer parede razoável. Com esta serra, metade fica na sombra até perto das 10h45. Para chegar às 12h seria preciso mudar o sol do jogo inteiro, o que não recomendo.

## Andar, nadar e barco

- O jogo guarda uma altura de piso por ponto: ninguém passa por cima e por baixo do mesmo lugar. A cidade foi desenhada para isso. Cais e píeres são o piso, e embaixo deles não se entra; as passarelas cruzam só o vão entre o armazém e o muro, que fica fechado por baixo.
- Quem cai do cais nada, com o que já existe. Faltam escadas de mão e o degrau baixo como saídas.
- Navio amarrado: convés como piso de altura fixa e prancha até o píer. Sem balanço para quem está em cima, só no mastro e nas cordas.
- **Não existe barco navegável no jogo.** Hoje o barco é uma viagem paga, com maré por horário, entre a vila e Salmoura. A proposta é usar esse sistema para Hrafnvik, com chegada na baía do sul. Chegar remando pelo fiorde depende da fase de barcos de `docs/AGUAS.md`.

## Como entra no jogo (proposta)

- **Comércio:** sobra barco e reparo; falta sal (Salmoura), ferro (Ferrugal) e grão (Aurelia).
- **Moeda:** ponta de arpão de ferro e osso, como mais uma moeda guardada no save. Save antigo começa com zero.
- **Viagem:** estrada até Aurelia, e o fiorde abre direto no mar ao norte, com pelo menos 14 m de fundo no caminho.
- **Salmoura não tem saída para o mar.** O lago dela fica a mais de 1 km de terra da baía do sul (medida da sessão de Salmoura, confirmada no relevo). Um barco de Hrafnvik não chega lá navegando. Proposta: ele dá a volta na ilha até a baía do sul e segue **arrastado sobre toras até o lago**, como os nórdicos faziam entre rios. Isso dá trabalho, estrada e história às duas cidades. A alternativa é abrir um canal.
- **A Boca:** usa a névoa fechada que o clima já calcula. Os corvos calam, o mar abafa, depois toca o sino de madeira com aviso escrito, como em `docs/MAPA-SONORO.md` (branch `nomes/cidades-e-som`). O barco não sai.
- **Missões:** nenhuma criada; ganchos na oferenda da entrada, na vigia e no casco inacabado.

## Orçamento de desenho

A cena de concept é pesada de propósito e não tem níveis de detalhe. O teto é **proposta, sem medição**. Nenhum desempenho foi medido, no M1 ou fora dele.

| Vista | Concept, triângulos / desenhos | Teto proposto para o jogo |
|---|---|---|
| Chegada de barco | 6,7 mi / 1.378 | 900 mil / 350 |
| Cais | 5,6 mi / 960 | 1,1 mi / 400 |
| Estaleiro | 2,0 mi / 367 | 700 mil / 250 |
| Stave | 2,5 mi / 358 | 700 mil / 250 |

Contagem sem sombra nem reflexo. Os maiores cortes virão das pedras dos muros, das escamas de telhado e do capim, que de longe viram textura.

## O que o jogo já tem e o que falta

- **Texturas que servem:** madeira, megalito, chão de floresta, lama, calçamento e duas cascas de árvore. **Faltam:** madeira alcatroada, telha de madeira gasta, turfa e rocha de fiorde fotografadas. No concept elas são variações das atuais.
- **Modelos baixados** (Sketchfab, CC BY 4.0, 35 MB no total): navio, corvo, abeto e pinheiro. Créditos em `docs/CREDITOS.md`. Casas, stave, armazéns, cais, muros, rodas e casco foram modelados aqui.
- **Sons que servem:** corvos, gaivota, mar na rocha, casco, tábua, metal, nado. **Faltam:** cachoeira, martelo e machado de estaleiro, corda e madeira rangendo, remo e sino de madeira.

## Limites desta fase

- As pessoas são figuras paradas, só para escala.
- Interiores, colisão e rotinas não existiam na fase 1 (ver a fase 2).
- As paredes de rocha são folhas próprias da prévia, não o terreno do jogo.
- As imagens somam muitos quadros por foto. O jogo em tempo real não terá essa luz sem trabalho próprio.

## Fase 2: trecho do cais (22/12/2026)

O Felipe aprovou o lugar A e o início da fase 2. O trecho está em `previas/hrafnvik/trecho/`, **fora do jogo**: dois armazéns, um píer, um navio, o primeiro muro de arrimo com escada e duas passarelas. A casa comprida do terraço é só volume.

**Abrir:** `python3 -m http.server 8080` na raiz do repositório e depois `http://localhost:8080/previas/hrafnvik/trecho/`. W A S D anda, Shift corre, E sobe pela escada do píer, H troca dia, tarde e noite, F mostra os números.

- **Armazéns:** 8,2 e 9,6 m de frente por 12,4 m de fundo, porta de 3 m, pé-direito aberto até o telhado na frente. Escada interna até o sótão, que sai pela passarela direto no terraço.
- **Terreno:** na beira, a planta da fase 1 tinha um lombo de terra e a rua ficava até 0,8 m acima do cais. Corrigido só no trecho (`alt` em `medidas.js`); a fase 3 precisa levar isso para a planta.

### Colisão

`colisao.js` não depende de gráficos. O jogo usa uma altura de piso por ponto e, na zona `vila`, só obstáculos redondos. Para ligar: embrulhar `pisoH` com `piso` e `collide` com `mover`, só dentro do trecho. Isso não foi feito nem testado no jogo.

| Teste | Resultado |
|---|---|
| Alcance (`teste.mjs mapa`) | Passou: chega a todos os lugares previstos; da água só se sai pelo degrau baixo ou pela escada do píer |
| Passeio ao acaso, 4 × 21.600 passos | Passou: 0 presos, 0 dentro de obstáculo |
| Raios contra o desenho, 1.092 pontos | 0 flutuando, 0 atravessando, 2 com a canela 0,3 m dentro de um banco do navio |

Os raios acharam erros que os outros testes não viam: o corpo entrava nos escudos do navio e nos corrimãos. Corrigido.

### Custo por quadro

Contagem com reflexo e com o passe de profundidade, que desenha tudo duas vezes.

| | Triângulos | Desenhos |
|---|---|---|
| Vista mais pesada, quadro comum | 1,05 mi | 731 |
| Quadro em que a sombra é refeita (a cada 8 m) | 1,49 mi | 1.254 |
| Teto proposto na fase 1, sem sombra nem reflexo | 1,1 mi | 400 |

**Os desenhos passam do teto proposto.** Sem o passe de profundidade seriam no máximo 316 na vista, sem contar o reflexo.

**Medição limpa (22/12/2026, 19:16):** M1, 1600×900, 130 de 130 rodadas com a placa livre. Mediana por quadro: rua 18,9 ms, navio 20,4, saída do armazém 15,7, terraço 19,5, noite 19,2. Isso dá de 49 a 64 quadros por segundo na prévia, sem o resto do jogo.

### Limites

- Pessoas paradas, só para escala. Sem som.
- Paredões ao fundo são folhas da prévia, lisas de perto. A madeira alcatroada, a telha e a turfa são variações das texturas do jogo, não fotos próprias.
- Lampiões não fazem sombra, e a luz vaza um pouco pelas frestas das tábuas.

## Fase 3: a cidade inteira (22/12/2026)

O Felipe aprovou a fase 3. A cidade está em `previas/hrafnvik/cidade/`, **fora do jogo**: 11 armazéns com térreo e sótão, 4 píeres, 4 navios, 14 casas e o salão do jarl nos três terraços, 9 escadas, a rampa de carga, a stave no rochedo, o estaleiro, a cachoeira com moinho e pontes, a entrada com as pedras de runa.

**Abrir:** o mesmo servidor da fase 2 e `http://localhost:8080/previas/hrafnvik/cidade/`. Os comandos são os mesmos.

**Ainda não existe:** interior das casas, do salão e da stave (as portas não abrem), gente que se mexe, som e a noite de Boca. É a fase 4.

### Erros da planta corrigidos

- A rua ficava acima do cais; agora corre rente ao tabuado.
- As escadas dos terraços estavam enterradas em até 1,1 m, e a da stave em até 7 m de rocha.
- Dava para escalar o rochedo da stave pela pedra. Agora só pela escada.

### Colisão

`colisao.js` lê a mesma lista de medidas do desenho e o próprio chão desenhado (`chao.bin`).

| Teste | Resultado |
|---|---|
| Alcance, com a escada da stave e sem ela | Passou: chega a tudo; sem a escada, a stave fica fora de alcance |
| Trajetos em linha reta (escadas, armazéns da porta ao terraço, portas das casas, rampa, stave) | Passou: 37 de 37 |
| Passeio ao acaso, 6 partes | Passou: ninguém preso, ninguém dentro de obstáculo |
| Raios contra o desenho, 3.184 pontos | 3.160 certos, 0 flutuando, 0 atravessando, 24 com o pé dentro de pedra ou barranco |

Os 24 têm de 20 a 80 cm (um chega a 1,06 m). Quase todos ficam na borda da rampa e da subida da stave, onde a rocha avança sobre a madeira.

Em rodadas anteriores os raios acharam pontos sem piso onde falta uma tábua, no cais e num píer: vãos de 31 cm, propositais, sobre os quais se passa.

### Custo por quadro

| 1600×900, M1, só a prévia | ms por quadro | quadros por segundo |
|---|---|---|
| Da água, a cidade toda | 28,7 | 35 |
| Rua do cais | 25,7 | 39 |
| Primeiro terraço | 25,7 | 39 |

**Provisório.** São medianas de 6 quadros por vista, às 19:33 de 22/12, com carga de processador entre 3 e 4 e sem verificar se a placa estava livre. Depois disso o capim aumentou. A repetição, às 19:42, pegou o processador disputado por outras sessões (carga 8): 38 a 41 ms nas mesmas vistas e na noite, 21 na stave, 27 dentro do armazém. Quando a sombra é refeita, a cada 8 m andados, o quadro desenha até 50% mais triângulos, e esse tranco não foi medido.

Contagem na vista mais pesada: 1,44 milhão de triângulos e 1.291 desenhos (2,16 milhões e 1.994 com a sombra). **Os desenhos passam muito do teto de 400 proposto na fase 1**, e falta somar o resto do jogo.

O que baixou o custo: a rocha só calcula o ruído que aparece, a sombra usa 5 leituras e só vai a 17 na borda, cada ponto olha 2 armazéns e não 11, e talha, gente e cordame têm versão leve a 24 e a 55 m.

### Limites

- Paredões lisos de perto; árvores da margem oeste são folhas recortadas.
- Quem atravessa os terraços ainda vê o capim ralear perto dos 40 m.
- Lampiões não fazem sombra.

### O que Hrafnvik exige do terreno

Canal, bancada, serra e estrada de `concept/planta.js`, agora com o corte das escadas (`ESC`) e o recorte em volta da subida da stave.

## Fase 4: interiores, gente e a noite de Boca (22/12/2026, em prévia)

Aprovada por Felipe em 22/12/2026. Continua fora do jogo. Página: `previas/hrafnvik/cidade/index.html`, com servidor na raiz do repositório. H troca a hora (dia, tarde, noite, Boca), E abre e fecha porta.

- **Casas (14) e salão:** o lado de dentro ocupa o próprio volume da casa, sem corte nem carga. Estrado dos dois lados, lareira comprida, esteios, camas, baú, prateleira. Cinco ofícios se revezam: pescador, tecelã, carpinteiro, cozinheira, escudeiro. As plantas repetem a mesma ordem e mudam no ofício e nas medidas.
- **Stave:** nave alta sobre colunas, bancos, altar de pedra, ave de madeira, velas.
- **Colisão:** paredes, vão da porta, esteios, móveis e o degrau do estrado. Porta fechada barra. A mesma lista (`moveis` em `medidas.js`) desenha e colide.
- **Gente (29):** cada pessoa tem casa e lugares por hora; anda, trabalha e senta. `ferramentas/rotas.sh` calcula os 202 caminhos com a colisão do jogador. Refazer sempre que casas, móveis ou obstáculos mudarem.
- **Passo:** calculado no desenho, porque as figuras do jogo não têm esqueleto. São 10 figuras repetidas entre 29 pessoas.
- **Boca:** os corvos calam em 6 s, o mar perde o agudo e quem está na rua para. Aos 26 s vem o aviso escrito, todos correm para casa e as portas fecham. A névoa se fecha em 60 s.

### Conferido
- Testes `anda`, `mapa`, `trava`, `passeio0` a `passeio5`: passaram, já com paredes, móveis e portas.
- 202 caminhos, 17 km: nenhum bate em obstáculo.
- Rotina corrida pelas quatro horas (`ferramentas/vive.js`): ninguém fora do lugar, nenhuma porta fechada atravessada, ninguém anda antes do aviso. Na Boca o último entra em casa aos 161 s.

### Não conferido ou em falta
- **Desempenho não medido.** Em duas tentativas nenhuma rodada pegou a placa de vídeo livre (outra sessão a usava); os números foram descartados. Os da fase 3 não valem para esta. O passo "reduzir desenhos" só teve um corte: dentro de casa o reflexo da água não é desenhado. A cidade segue acima do teto de 400 desenhos.
- **Sons:** não ouvidos por ninguém ainda. Faltam gravações do sino de madeira, martelo, machado e fogo; estão mudos. Candidato ao sino: "Semantron at Mount Athos" (vas_mous, CC0, Freesound 669805), a baixar só com autorização.
- Gente não projeta a sombra do sol, só uma mancha no chão. O que cada um diz ainda não existe.

## Entrada no jogo (23/12/2026, branch `cidades/hrafnvik-na-ilha`)

Fotos em `previas/hrafnvik-no-jogo/`.

- **Manchas no céu:** eram três coisas. Árvore e pedra apareciam antes de a serra distante carregar; a malha distante de 28 m deixava buraco no paredão (agora é quatro vezes mais fina em volta do fiorde); e mato era plantado em parede a pique.
- **Manchas brancas no chão:** o passo de profundidade desenhava o chão distante e o de perto juntos. O chão saiu desse passo.
- **Câmera:** fica dentro da casa quando se entra e não atravessa telhado.
- **Conferido:** varredura a pé por 118.944 pontos, sem porta, interior, armazém, pier ou saída fora de alcance; abertura sem erro.
- **Salvar no pier e Continuar:** a passagem abria aos 40 s com a cidade pela metade, e a personagem acordava na água. O teto passou a 2 minutos (`89k-titulo.js`); refeito, acorda em pé no pier.
- **Peso, o que se sabe:** o custo é de pintura por pixel. Com metade da resolução o quadro cai a menos da metade; tirar a sombra não ajuda; descartar o que está fora da vista tirou só 6% dos triângulos e dava tranco de 18 ms ao girar, por isso foi desfeito. Sem o chão, o quadro fica 20 a 37% mais rápido: o material `chao` calculava grama, terra, calçada e rocha em todo pixel. Agora calcula só o que aparece (`concept/kit.js`). A imagem ficou igual, mas **o ganho não ficou provado**: refeita a medida, o chão ainda responde por parte grande do quadro (no terraço, sem ele o tempo cai a cerca de metade). Próximo passo: assar a cor do chão em textura, em vez de calcular por pixel. Medidas feitas com outras cópias do jogo abertas: valem para comparar, não como FPS.
- **Chão sem recorte no miolo:** o `discard` do material do chão obrigava a placa a pintar também o que estava escondido. Ficou só na borda; o miolo é separado ao assar. Medido na mesma rodada, uma cópia do jogo aberta, mediana de cinco voltas: rua do cais de 126 para 92 ms, segundo terraço de 115 para 77 ms. Sem chão nenhum: 74 e 72 ms. **Ainda longe dos 33 ms.**
- **O que pesa depois do chão** (segundo terraço, 14h20 de 23/12, Mac ocupado, média de quatro voltas; vale para comparar): cena inteira 170 ms; sem a cidade 117; sem o material `longe` (formas distantes) 131; sem `capim` 138; sem véus 148; sem pedra 150; sem turfa 154; sem madeira, sombra ou paisagem em volta, 153 a 162, dentro da oscilação; metade da resolução 112. O passo de profundidade ajuda: sem ele, 175. A resolução interna já estava no piso (0,6). **Próximo:** `longe` fica fora do passo de profundidade e tem 300 mil triângulos, e o capim é pintado em camadas; começar por esses dois.
- **Medido com o Mac livre, 23/12 às 15h45** (janela de 1920×1080, resolução interna no piso de 0,6, ou 1152×648; personagem parada, sem gente na cidade, média de quadros em 2 s, versões alternadas): rua do cais, de 37 para 34 ms; segundo terraço, de 38 para 33 ms; segundo terraço, outro lado, de 39 para 31 ms; olhando para o muro, de 37 para 33 ms. Com a cidade ainda vazia, está no limite dos 33 ms; gente, noite e luta vão pesar por cima.
- **O que mudou:** capim em blocos de 8 m (antes 16), com três níveis e sumiço aos 42 m; tronco dos abetos com versão leve (de 344 mil para 97 mil triângulos ao longe); materiais sem relevo não pagam mais a conta do relevo. Fotos lado a lado em `previas/hrafnvik-no-jogo/capim-antes-depois.jpg`.
- **O que não compensa, já medido em pares:** assar o chão em textura (no máximo 5%), sombra com menos leituras ao longe (nada), tirar o material `longe` (2%), pôr `longe` no passo de profundidade (nada), tirar os abetos (2%). O passo de profundidade fica: sem ele o quadro piora mais de 20%. A cidade inteira é cerca de 46% do desenho; o resto do jogo, 54%.
- **Como medir sem se enganar:** os números de 92, 77 e 170 ms acima foram feitos com outra cópia do jogo aberta e não valem como tempo. A placa baixa o ritmo nas pausas, e a mesma cena medida logo depois de outra sai até 30% mais rápida. Usar `ferramentas/foto/hrafnvik/pares.json` (razão em pares, com controle `nada`, que deve dar perto de 1) e `quadro.json` (média do quadro inteiro), sempre com uma cópia do jogo por vez (`fila.sh`).
- **Rocha dentro da cidade:** resolvida. A pedra da costa (`84f`) e a da mata (`89y`) agora perguntam `I.cidade` antes de cair.
- **Não conferido:** quadro à noite e com gente, noite completa, emenda da cidade com a ilha em toda a volta.

## Fase 5: auditoria, com a gente no jogo (23/12/2026)

Aprovada por Felipe em 23/12/2026. A cidade já estava no jogo vazia, então a auditoria começou por trazer quem mora nela. Fotos: `previas/hrafnvik-no-jogo/gente-dez.jpg`, `boca-aviso.jpg`.

### O que entrou
- **Dez moradores** (`src/v8/88v2-hrafnvik-gente.js`), com casa, ofício, horário, conversa e segredo. **Nomes e falas aprovados por Felipe em 23/12/2026.** A prévia tem 29 pessoas; no jogo são dez, no formato das outras cidades.
- **Rotina:** estaleiro, cais, varais, terraços e a casa do jarl à noite. Recolhem às 20h.
- **Corvos em voo:** 34, em um só desenho.
- **Boca:** com névoa fechada entre 17h30 e 6h30, os corvos descem para a igreja e calam em 6 s; aos 26 s vem o aviso escrito. O recolher é o do jogo (`MEDO`, `89h`).
- **Lugar:** marca no mapa e na bússola (`PLACES`), e nome na tela ao chegar (faltava na lista de `89k`).

### Defeitos achados e corrigidos
- Moradores presos em escadas: a malha de passagem agora é provada andando no passo do jogo, nos dois sentidos, e ninguém corta caminho encostado em parede.
- Ninguém via o nome da cidade ao chegar.
- Chapéu de palha e lenço, do sorteio geral da vila: cada um dos dez tem roupa própria.

### Conferido
- 53 caminhos andados até o fim (`ferramentas/hrafnvik-prova-gente.mjs`); no jogo, os mesmos 53 têm rota. Refazer a malha (`ferramentas/hrafnvik-passa.mjs`, comprimir em gzip) sempre que casas, móveis ou obstáculos mudarem.
- Os dez no posto, com fala disponível; Boca com os dez em casa; nome na chegada. Nenhum erro na abertura.

### Desempenho no M1
Janela de 1920×1080, resolução interna no piso de 0,6, personagem parada, uma cópia do jogo por vez, outras conversas abertas no Mac. Mediana de seis voltas, com gente:

| Vista | ms por quadro |
|---|---|
| Rua do cais, dia | 32,5 (controle 31,5) |
| Segundo terraço, dia | 29,9 (controle 31,6) |
| Rua do cais, noite | 31,5 (controle 31,5) |

**No limite dos 33 ms, sem folga.** Rodadas anteriores do mesmo dia, com o Mac mais ocupado, deram de 32 a 45 ms. Andando, em luta e em Boca: não medido.

- **Onde pesa, no cais:** a cidade custa 13 ms. Chão 4,8; madeira cinza 3,7; alcatroada 3; escama 2,8; pedra 1. Gente, menos de 1; corvos, quase nada; sombra da cidade, nada.
- **O passo de profundidade fica:** sem ele o quadro piora 14 ms.
- **Testado e descartado:** detalhe só até 24 m (cerca de 0,5 ms, dentro da oscilação); pintar a cidade antes do terreno (**piora** 2 a 6 ms); pintar só o chão antes (piora 1 a 3 ms).
- Os desenhos do quadro inteiro ficam entre 280 e 370, abaixo do teto de 400.

### Fica de fora
- Sino de madeira, martelo, machado e fogo seguem sem gravação. O aviso da Boca é só texto. Corvo usa o som que o jogo já tem; ninguém o ouviu aqui.
- Na casa do jarl eles ficam de pé, não sentam.
- Emenda da cidade com a ilha em toda a volta.

### Portas fechadas, com carregamento (27/12/2026)
Vale sobre a seção seguinte. As 15 casas e a igreja ficam fechadas de dia e de noite; `E` entra com a tela de carregamento e "Sair" devolve à soleira. Os armazéns do cais são passagem e seguem abertos.
Medido no M1, 1440 × 900 a 0,67, em pares, com o Mac na bateria e outras conversas trabalhando:

| Lugar | Antes | Porta fechada | Diferença no quadro |
|---|---|---|---|
| Cais | 42 a 45 ms | igual | nenhuma: os interiores já estavam fora da vista |
| Porta de uma casa | 2,46 M triângulos, 347 desenhos | 2,11 M, 269 | cerca de 0,7 ms |
| Salão do jarl | 28,6 ms; 1,92 M, 333 | 27,2 ms; 1,71 M, 263 | 1,4 ms |

O peso do cais está na cidade por fora: cerca de 25 dos 43 ms.

### Paredões refeitos (28/12/2026)
Pedido de Felipe de 27/12: estavam monótonos e com "texturas magnéticas". Aprovados por ele em 28/12, em fotos de antes e depois.
A rocha é uma função só (`V8.paredaoGL`), igual na cidade e na ilha em volta, para a pedra continuar quando uma fura a outra. A cidade lê o ruído de uma tabela de 4 KB; o chão da ilha faz a conta, porque não tem lugar para mais uma textura.
De longe, a cidade usa a mesma névoa do terreno (`V8.arLonge`, em `88v`). Medidas e o que sobrou: [VISTA-DE-LONGE.md](VISTA-DE-LONGE.md).

### Portas que abrem e fecham (23/12/2026)
- As 15 folhas giram na dobradiça, na mesma peça já assada: `S.folha` na obra (`ferramentas/hrafnvik-obra.js`), regras em `88v2-hrafnvik-gente.js`.
- De dia, abertas. Fecham uma a uma às 20h e abrem às 5h24; na Boca fecham depois do aviso. Nenhuma tranca.
- Morador que chega ou sai abre, passa pelo vão e ela fecha atrás; ele some já do lado de dentro. E abre e fecha. Gente no vão segura a folha.
- **Conferido no jogo:** E abre e fecha; fechada barra dos dois lados e aberta passa; as 15 fechadas de madrugada; uma moradora saindo às 5h36 e outra volta às 19h42, pela porta; Boca aos 36 s com 14 fechadas e uma aberta. Fora do jogo, 53 caminhos e as 15 portas (`hrafnvik-prova-gente.mjs`).
- **Custo:** nenhum mensurável (26,1 ms com portas em movimento, 26,2 paradas). Com o Mac mais livre, o cais de dia fez 25 ms; a medida de 32,5 acima foi com outras conversas trabalhando.
- **Limites:** quem estiver dentro da casa vê o morador sumir. O rangido usa o som de tábua que o jogo já tem, não ouvido.

## Próximo passo

Decisões de Felipe em 23/12/2026, repassadas pela conversa principal ("Baixe o sino, barcos por canal, rapa de carroça sim"):
- **Barcos até Salmoura:** por canal, não sobre toras. **Escrito em 27/12: o Canal do Sal** (`16zh`, `89zzj`). A terra entre o lago e o mar tem 200 m ali, e não mais de 1 km. Prévia antes do jogo. O corte passa por terreno da sessão da ilha e chega à água de Salmoura.
- **Rampa de carroça entre o primeiro e o segundo terraço:** entra. Prévia antes do jogo. **Traçado proposto, medido na planta, ainda sem desenho:** sai da ponta leste do primeiro terraço em (X 131, recuo 42), a 6,9 m; passa por (141, 40), (155, 36,5), (169, 37) e (176, 38), a 13,2 m; encontra a estrada perto de (184, 40), a cerca de 15 m, e ela já leva ao segundo terraço. Sobe uns 14%, segue a encosta acima do estaleiro e quase não corta o morro. Molde: `rampa` e `RAMPA` em `concept/planta.js`, `naRampa` em `colisao.js`. Falta conferir a serraria e o canal do moinho, que terminam em X 132.
- **Sino:** "Semantron at Mount Athos", de vas_mous, Freesound 669805, CC0 conferida na página em 23/12, mp3 de 1,1 MB e 73 s. Ainda não baixado. Os outros sons pedem novo sim.
