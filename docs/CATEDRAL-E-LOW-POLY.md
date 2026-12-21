# Low poly restante e a catedral da vila — fase 1: auditoria

20/12/2026. Base: `v8/corpo-luz-territorio` (c793610), branch local `visual/catedral`. Nada do jogo foi alterado nesta fase; só fotos, contagens e leitura do código.

Fotos (mesma janela de teste, 1280 × 765, câmera fixa, sem luz extra):
- `previas/60-auditoria-rua-e-igreja.jpg`: a vila na ordem do olho do jogador.
- `previas/61-auditoria-catedral.jpg` e `previas/62-auditoria-catedral-angulos.jpg`: a catedral por fora, por dentro, de dia e de noite.
- `previas/63-auditoria-familias-low-poly.jpg`: um exemplar de cada família de primitiva crua.

## Estado

| Fase | Estado |
|---|---:|
| 1. Inventário e ficha do low poly restante | 100% (este documento) |
| 2. Primeiro plano e rua da vila, antes e depois | 0% |
| 3. Escala e textura por família de material | 0% |
| 4. St. Cuthbert: massa e silhueta | 100%, aprovada com a torre de ~36 m |
| 5. St. Cuthbert: pedra, janela, vitral, portal, torre | 100%, aprovada ("Aprovo, interior") |
| 6. Catedral por dentro | 100%, aprovada ("Aprovo, fase 7") |
| 7. Luz, som sagrado, noite e névoa | 100%, aprovada ("Aprovo, fase 8") |
| 8. Reauditoria e desempenho no M1 | 100%, aprovada |

## Como foi medido

- Na cena da vila, com o jogo rodando, foram listadas todas as malhas visíveis feitas de primitiva crua do three.js (caixa, cilindro, cone, esfera, anel, disco, placa), até 320 m do centro: **364 peças**.
- No código, `game-source.html` (o jogo original, anterior à V8) cria **259 primitivas** à mão. O que a V8 fez (`src/v8/`) usa peça chanfrada (`V8.oficina.peca`) e quase não aparece na lista.
- A cena inteira tem cerca de 3 milhões de triângulos; o low poly que sobra não pesa no custo, pesa no olho.

## Ficha por família, da mais destoante para a menos

Severidade: **A** quebra a cena de qualquer ângulo; **B** quebra de perto; **C** quebra só procurando.

| # | O quê | Onde (código) | Como é hoje | Sev. | Custo hoje |
|---|---|---|---|:-:|---|
| 1 | **Catedral Sitiada, fachada** | `game-source.html` ~2755–2790 | Caixa de 20 × 13 × 3 m. Duas torres em caixa de 4,2 m com agulha de cone de 4 lados. Rosácea = anel + disco vermelho + disco preto. Janelas = placas laranja chapadas. Porta = caixa. Não tem nave: é uma parede. | A | ~20 peças |
| 2 | **Capela pequena** na frente dela | ~1277–1340 | Caixa de 9 × 14 m, telhado de duas placas, torre em caixa, agulha de cone de 4 lados, sino em cilindro, contrafortes em caixa inclinada. Fica a 3 m da porta da catedral: a fachada não pode ser vista de frente de lugar nenhum (fotos 61, 1, 3 e 8). | A | ~45 peças |
| 3 | **Vigias da névoa**, anel de ~22 a 180 m | — | Cone preto de 4,6 m + dois cilindros + esfera de cabeça. "NPC de boneco" no horizonte de toda a vila. | A | 88 peças |
| 4 | **Entidades do cerco** da catedral | ~2780 | Cone preto de 4,6 m + esfera. Ao lado da porta. | A | 6 peças |
| 5 | **Castelo** a leste (≈170–280, 140–230) | — | Torres de caixa de 30–36 m sem textura (cinza liso `#898c8c`) e arcos de anel. | A de longe | ~12 peças |
| 6 | **Bocas pretas**: cripta, porta (−36, 12), portas antigas | ~2803 e outras | Placa ou caixa preta chapada fingindo vão. | A de perto | 4+ |
| 7 | **Chamas das fogueiras** (praça e refúgios) | fogueiras secundárias | Cone laranja de 8–9 lados, sem forma de fogo. A fogueira da praça já tem chama de verdade; as outras não. | B | 6 |
| 8 | **Velas votivas** | ~1391 | Cilindro azulado + esfera amarela de chama. Ficam no adro, onde o olho desce. | B | 175 esferas |
| 9 | **Lago e rio** | — | Disco de 26 m e faixa de 300 × 15 m em cor lisa `#0f1a1e`, sem reflexo nem margem. | B | 2 |
| 10 | **Utensílios junto às casas** | várias | Cilindro com textura + caixinha cinza sem textura (`#93949e`), repetidos casa a casa. | B | ~120 |
| 11 | **Barricadas do cerco** | ~2775 | Caixa de tábua com dois paus. | B | 15 |
| 12 | **Interiores antigos em outra zona** | `ibox`, `wallSeg` | Catedral, cripta, mina, masmorra, taverna, cabana e prisão feitos de caixa: coluna em cilindro, degrau em caixa, estandarte em placa vermelha. | B | ~70 |
| 13 | **Pedras soltas** (72,−24), (−108,48), (72,60) | — | Caixinhas coloridas no chão. | C | ~12 |

Já resolvido pela V8, e que não entra de novo: casas da vila, chão, estrada, árvores, rochas instanciadas, gente, casa da viúva, fogueira da praça.

### Visto e não explicado

Em duas sessões de foto, depois de muitos minutos, as rochas, as bases de pedra das casas e as pedras da fogueira ficaram vermelho-tijolo (foto 63). A textura carregada continuava cinza. Não se repetiu ao recarregar, andando, trocando de zona nem passando pela noite. Fica anotado para a fase 3, sem causa atribuída.

## A catedral: o que ela é hoje

- **Fora**: só a fachada (item 1), atrás da capela (item 2), cercada de barricadas e de duas entidades de cone.
- **Dentro**: uma **zona separada**, longe do mapa (240, 236), de 26 × 48 m e 9 m de pé-direito. Entra-se por teleporte. Bancos em caixa, colunas em cilindro, altar em caixa.
- **Masmorra**: três inimigos fixos, duas ondas, o chefe **Bispo Oco** (3.200 almas). Itens: besta pesada, placa, malha do sineiro, armadura e lâmina do Bispo. A porta só abre com a **chave do sacristão**, que cai de um inimigo da cripta. Tudo em `game-source.html` ~2700–2800, 3046, 3233–3260, 3528–3568 e 3960.

## Pedido do Felipe (20/12/2026)

A Catedral Sitiada muda de nome e deixa de ser masmorra. Por dentro, uma catedral medieval coerente.

## Proposta para aprovação

### Nome (escolher um)

1. **Sé do Sino Partido**: liga à taverna e ao sino que já existem na história.
2. **Igreja Matriz da Vigília**: a fé que vigia a névoa.
3. **Sé de Nossa Senhora da Névoa**.
4. **Catedral de São Brás das Pedras**: plantada sobre a ruína megalítica.

### O que sai, o que muda de lugar

- **Saem** da catedral: o cerco (barricadas, entidades de cone, condenados), as ondas e a zona separada.
- **O Bispo Oco e o seu espólio** precisam de outro lugar. Proposta: **a cripta**, embaixo da catedral, que já existe e já tem a "ligação antiga". A placa "O BISPO AINDA ESPERA A CONGREGAÇÃO" passa a fazer sentido lá embaixo. A chave do sacristão passa a abrir a cripta, não a igreja.
- **A capela pequena** some como prédio. O que ela faz (doação à igreja, perto da benzedeira, entrada da cripta) passa para a catedral. Abre-se o adro na frente da fachada, que hoje não existe.

### Massa e silhueta (fase 4, ainda sem modelar)

- Planta em cruz latina, voltada para o sul, como hoje: portal em z ≈ −46, nave de ~30 m para o norte, transepto, abside.
- **Torre sineira dominante** (~34–38 m) sobre a fachada, com o sino partido visível na sineira aberta. Hoje as torres chegam a ~24 m na ponta da agulha.
- Contrafortes nas laterais da nave. Arco botante só onde a altura da nave pedir.
- A abside chega perto do anel de sinos (~60 m). **Proposta:** a abside encosta no muro norte, e a igreja passa a ser parte da defesa: "a fé que segura a névoa do lado de fora", literal.
- A base mostra blocos megalíticos da mesma família da pedra antiga da praça (`89-vila.js`): a igreja foi plantada sobre a ruína.
- **Por dentro, no mesmo lugar**: sem teleporte, como a casa da viúva e as casas de Salmoura. O interior só é desenhado com o jogador perto ou dentro.
- Fase 6: nave com colunas e arcos, bancos gastos, altar, velas, confessionário, sacristia, escada da torre até o sino e descida para a cripta. O Padre Anselmo ganha rotina lá dentro.

### Referência

Estrutura, nunca cópia: a igreja de cidade de Oblivion (Chorrol, Cheydinhal) pela **massa** (torre que orienta a cidade, nave alta, adro aberto, portal fundo). Nada de modelo, textura ou planta de outro jogo. Para pedra e detalhe: catedrais românico-góticas reais (Tournai, Durham, Santiago antiga), em fotos de licença livre, registradas na fase 5.

## Desempenho de partida (não vale como medição final)

Na janela de teste, com **três cópias do jogo abertas ao mesmo tempo** neste Mac (vila, montanhas e esta):

| Lugar | FPS | Chamadas | Triângulos |
|---|---:|---:|---:|
| Mercado, olhando a catedral | 22,4 | 369 | 1,11 mi |
| Adro, 11h | 23,9 | 607 | 1,40 mi |
| Adro, 23h | 25,2 | 404 | 0,91 mi |

A medição que vale é no M1 físico, só com o jogo aberto, antes e depois de cada fase.

## Decisões do Felipe (20/12/2026)

- **Nome: Igreja de St. Cuthbert.** Substitui "Catedral Sitiada" em todo o jogo: nome do lugar, mapa e diálogos.
- **O Bispo Oco e o espólio dele vão para a cripta.** A chave do sacristão passa a abrir a cripta, não a igreja.
- **A capela pequena sai e o adro se abre.** Doação, benzedeira e entrada da cripta passam para St. Cuthbert.
- **A abside encosta no muro norte**, e a igreja passa a ser parte da defesa contra a névoa.

## Fase 4: massa de St. Cuthbert (preview, aguardando aprovação)

Código: `src/v8/89d-st-cuthbert.js`. Roda depois da vila (`89-*`) e tira da cena a capela de caixa, a fachada antiga, as torres, as barricadas, o cerco e as velas que ficavam no lugar. Mantém só a boca da cripta em (7, −34), que muda de lugar na fase 6.

Foto: `previas/64-st-cuthbert-massa.jpg`, tirada da rua norte, do mercado, do adro, da estrada, de fora do anel, de oeste, à noite, com névoa da manhã e de cima.

| Parte | Medida |
|---|---|
| Eixo | Portal ao sul em z = −28,5; a igreja corre para o norte até z ≈ −80 e atravessa o anel. |
| Torre sineira sobre o portal | 8 × 8 m. Fuste até 17 m, sineira aberta até 23,4 m com o sino partido, parapeito, quatro pináculos e agulha octogonal de 11,5 m: ~36 m até a cruz (baixada a pedido do Felipe; a versão de ~43 m está em `previas/64-st-cuthbert-massa-torre-alta.jpg`). |
| Nave | 10 m de largura, paredes de 15,5 m, telhado de 7,4 m. Naves laterais de 3,4 m e 7,2 m de altura. Cinco tramos com contraforte, pináculo e arcobotante de cada lado. |
| Transepto | 27 m de ponta a ponta, rosácea e duas lancetas em cada ponta, lanterna sobre o cruzeiro. |
| Coro e abside | Coro de 8 m; abside em meia volta de sete faces com contrafortes e janelas altas. |
| Fundação | Plataforma de pedra mais larga que as paredes, que aparece onde o chão cai (lado leste). |
| Custo | 4 malhas, uma por material (pedra, ardósia, vidro, bronze); ~11 mil triângulos. |

Medição de FPS **não conclusiva**: havia outras cópias do jogo abertas. Mesmos pontos de antes: mercado 22,4 → 21,3 FPS (+11 chamadas), adro 23,9 → 17,1 (+16 chamadas, +35 mil triângulos). Repetir no M1 só com o jogo aberto.

O que ainda é provisório nesta fase, e é de propósito: pedra lisa sem junta, janelas como vidro escuro, portal sem entalhe, sino sem detalhe. Isso tudo é a fase 5.

Pontos para o Felipe decidir:
1. ~~Altura da torre~~: decidido, baixada para ~36 m (20/12/2026).
2. Agulha de ardósia escura ou de pedra.
3. A boca preta da cripta, ao lado do adro: vai para dentro da igreja (fase 6) ou fica fora, como entrada própria.

## Recuo em volta de St. Cuthbert (pedido do Felipe, 20/12/2026)

A igreja encostava em casas. Agora tem espaço livre em volta, para ficar em destaque. Foto: `previas/65-st-cuthbert-recuo.jpg` (antes: `previas/64-st-cuthbert-massa.jpg`, foto 9).

| Casa | Antes | Agora | Distância livre até a igreja |
|---|---|---|---|
| Sobrado | (−12,5; −36), sobreposto à nave lateral | (−21,5; −37,5), na bolsa a oeste, entre a estrada da encosta e o muro | 7,4 m |
| Padaria | (−8,2; −22,6), a 2,8 m da torre | (−30,5; −35,5), ao lado do sobrado | 17,8 m |
| Casa do sineiro | (10,7; −23,4), a 4,1 m | (21; −30,5), a leste, perto da estrada da igreja | 9,9 m |

- Árvores, rochas, marcos e trigo saem de uma faixa de 3 m em volta das paredes e do chão das três casas que mudaram.
- **Quem tinha posto dentro da igreja foi para o adro**: o padre Anselmo (degraus do portal), a benzedeira, Elias o sineiro, o Irmão Calisto e o guarda do portão norte (agora junto ao portão, em (16; −41)). Brás e a benzedeira se recolhem ao lado da torre. A porta da rotina passou para a frente do portal.
- **Conferido** às 6h30, 12h, 17h30 e 20h: nenhum dos 55 moradores fica dentro do contorno da igreja, e nenhum fica parado perto dela.
- **Atenção no merge:** a branch `cidades/vila-neblina` também aumentou essas três casas em 20% e mudou a do sineiro de lugar. As duas mudanças vão se encontrar em `CASAS_NOVAS` (`game-source.html`) e precisam ser juntadas à mão.

## Fase 5, primeira etapa: alvenaria, vitral e portal (preview)

Foto: `previas/66-st-cuthbert-alvenaria-vitral.jpg`: portal, parede da nave lateral de perto, cunhal da torre, abside ao norte, transepto, rua, estrada e duas de noite.

**Alvenaria** (no shader da pedra, sem triângulo a mais):
- Fiadas de 46 cm, pedras de 0,9 a 1,45 m em junta desencontrada, com junta de argamassa recuada e aresta da pedra chanfrada na luz.
- Pedra de três eras por manchas: a mais velha acinzentada, a de reparo mais quente, e uma ou outra pedra trocada, mais escura.
- Fuligem no pé da parede e escorrido de chuva abaixo dos beirais.
- Musgo nas faces viradas ao norte e nas faces de cima, mais forte junto ao chão.

**Peça nova:**
- Cunhais de pedra lavrada mais clara nos cantos da torre, do transepto e das naves laterais, alternando comprido e curto.
- Blocos megalíticos ao pé das paredes, onde o chão cai: a igreja plantada sobre a pedra antiga.

**Janelas:**
- Ogiva corrigida: o arco estava mal desenhado e nenhuma janela aparecia.
- Moldura vazada, mainel e óculo no rendilhado das janelas largas.

**Vitral:**
- Losangos de chumbo e vidro claro na maioria, com azul, rubi, âmbar e verde esparsos.
- Gasto em manchas, com um ou outro vidro quebrado.
- Escuro e sóbrio por fora durante o dia. Aceso em âmbar de dentro entre 19h e 6h: o farol da vila.

**Portal:** três arquivoltas vazadas para fora da parede, porta de madeira com seis braços de ferragem forjada.

**Limpeza:** saiu uma laje da ruína antiga que ficava a 3 m da ponta do transepto e cobria as janelas. Agora nada solto fica a menos de 4 m das paredes.

**Custo:** a igreja tem ~23 mil triângulos em 7 malhas (eram ~11 mil). Mesmos pontos de antes, com outras cópias do jogo abertas, então só serve como comparação: mercado 24,5 FPS, adro 18,1.

**Ainda falta na fase 5:**
- Entalhe das arquivoltas (folhagem e figuras gastas).
- Lâmpada e ex-votos no portal, e degraus gastos.
- Sino partido e sineira de perto.
- Pináculos com crochê.
- A cruz contida, revista de perto.

## Fase 5, segunda etapa: portal, lâmpada, ex-votos, sino e pináculos (preview)

Foto: `previas/67-st-cuthbert-portal-sino.jpg`: portal de frente, arquivoltas, lâmpada de dia e de noite, ex-votos, degraus, sino, pináculos e portal à noite.

- **Arquivoltas entalhadas:** folhagem na de fora, figuras gastas na do meio, dentes na de dentro. Colunelos com base e capitel de folha dos dois lados, e tímpano liso com a cruz contida em relevo.
- **Degraus gastos:** o meio de cada degrau é 4,5 cm mais baixo e mais escuro (o passo de séculos), e as quinas estão comidas.
- **Lâmpada forjada** no contraforte direito: braço em voluta, gaiola de quatro barras, vidro âmbar. A chama é uma lente âmbar com uma fenda escura em pé no meio, o olho do dragão da montanha, e tremula. À noite acende, com halo; a luz de verdade fica para a fase 7.
- **Ex-votos** no contraforte esquerdo: tábua pregada com mão, perna, coração e criança de cera, tocos de vela e tabuinhas pintadas. Dá para examinar ("Examinar os ex-votos"), e a tabuinha mais nova é de Beatriz, a filha do sineiro.
- **Sino partido:**
  - bronze velho com pátina em manchas, lasca faltando na boca e rachadura subindo;
  - cepo de carvalho com cintas de ferro sobre mancais de pedra, badalo pendurado;
  - a lasca caída de borco no piso da sineira, e a corda descendo pela torre.
- **Pináculos:** crochê de folha enrolada nas quatro arestas, em três alturas, e florão no topo, nos 18 pináculos.
- **Custo:** ~37 mil triângulos em 11 malhas, contando o sino e a lâmpada.

Ainda falta na fase 5: a lasca do sino não aparece de frente (a boca partida fica virada para o norte), e as tabuinhas pintadas quase não se leem no escuro do portal.

## Fase 6: St. Cuthbert por dentro (preview, aguardando aprovação)

Prévia: `previas/68-st-cuthbert-interior.jpg` (nove quadros: nave da porta, padre diante do altar, nave de volta à porta, transepto com a escada da cripta, abóbada, nave lateral, altar à noite, portal aberto, cruzeiro de fora).

**Entra-se andando, sem tela preta.** A antiga zona `catedral` (teleporte para outro lugar do mapa) não é mais alcançável da vila: as interações "Porta principal", "Brecha no vitral" e afins foram retiradas. O código da zona continua em `game-source.html` e pode ser apagado na fase 8.

O que foi feito, todo em `src/v8/89d-st-cuthbert.js`:

- **Paredes ocas.** As caixas maciças viraram paredes com espessura de 0,8–0,9 m. Os vãos de janela e de porta são recortados na pedra, e o vitral fica dentro do vão. A base da torre é oca, com forro de tábua a 6 m e um arco que dá para a nave.
- **Nave.** Arcadas em ogiva entre os pilares, cada pilar com meia coluna, capitel de folha e fuste que sobe até a abóbada. Claraboia acima das arcadas. Abóbada de berço quebrado com nervuras e cumeeira. As naves laterais têm forro de tábua.
- **Cruzeiro.** A abóbada e o telhado da nave atravessam o cruzeiro até o coro. Os braços do transepto abrem por arcos diafragma com tímpano. Um recorte no shader esconde a água do telhado do transepto que entrava na abóbada.
- **Abside.** Meia cúpula com janelas recortadas nas sete faces.
- **Lajeado.** O piso fica a 0,25 m acima do adro, com o caminho do meio da nave mais gasto e lápides no transepto. O terreno subia até 1,5 m sob o coro e furava o piso: a malha do chão é rebaixada só dentro das paredes, e o capim é zerado na planta da igreja.
- **Mobiliário.**
  - bancos gastos, com falhas e um torto;
  - presbitério em dois degraus, altar de pedra com toalha, castiçais e uma cruz de madeira;
  - púlpito com escadinha;
  - pia batismal com tampa;
  - caixa das esmolas (a interação de doar foi para ela);
  - archote no suporte (a "Pegar tocha" antiga foi para ele);
  - três bandejas de velas votivas diante dos degraus (a missão das velas da Benzedeira continua valendo).
- **Descida à cripta.** Fica no braço leste do transepto: parapeito, nove degraus e grade de ferro no fundo. "Descer à cripta" leva à cripta antiga, e "Subir a St. Cuthbert" volta para a escada. A boca preta ao lado da capela velha saiu. A cripta passou a se chamar "Cripta de St. Cuthbert"; o mapa e o marcador da missão do badalo apontam para a escada.
- **Passo e câmera.**
  - `pisoH` devolve o lajeado, os degraus e a escada;
  - `terrainAt` devolve abrigo ("lajes de St. Cuthbert");
  - `collide` empurra o jogador para fora de pilares, bancos, altar, púlpito, pia, parapeito e abside;
  - o contorno de `V8.muro` tem a porta aberta;
  - `V8.casasBatem` prende a câmera dentro das paredes e abaixo da abóbada.
- **Luz.** Dentro da planta da igreja, a luz indireta do céu cai pela metade, no mesmo padrão das casas. O vitral, visto de dentro, deixa passar luz de dia e acende âmbar à noite. A luz de velas e a luz própria do interior ficam para a fase 7.
- **Gente.** O padre passa a tarde (13h–17h) diante do altar e dorme na sacristia, na base da torre. A rota dele entra pela porta e sobe a nave pelo corredor do meio (testado: chega ao posto). A Benzedeira atende no posto dela, no adro.

**Medições** (Mac de teste, com outra cópia do jogo aberta por outra sessão, então não valem como medição final):

- igreja: 54 mil triângulos, 13 malhas (antes eram 37 mil);
- FPS fora: mercado 23,7, adro 22,7;
- FPS dentro: nave 22,2 com 654 chamadas, cruzeiro olhando a porta 32,7.

Dentro, a vila inteira ainda é desenhada atrás das paredes. Esconder o que fica fora quando a câmera está dentro da igreja é a primeira tarefa da fase 8.

**Pendências.**

- O padre não sobe os degraus do presbitério, porque a altura dos moradores não segue o `pisoH`; o posto dele ficou diante dos degraus.
- A escada da cripta fica muito escura de dia: a fase 7 põe uma lamparina.

## Fase 7: luz, som sagrado, noite e névoa (preview, aguardando aprovação)

Prévia: `previas/69-st-cuthbert-luz-som.jpg` (sol da manhã pelo leste, sol da tarde pelo oeste, abóbada e coroa de luz, entardecer, nave e altar à noite, lamparina da cripta, portal à noite, nave de dia).

**Luz** (`src/v8/89d-st-cuthbert.js`, bloco "FASE 7"):

- **Coroa de luz:** aro de ferro com oito velas, pendurada no meio da nave por três correntes.
- **Velas:**
  - três velas em cada uma das três bandejas votivas;
  - os castiçais do altar;
  - uma lamparina de pé junto à boca da cripta.
- **Quatro luzes** (altar, coroa, velas votivas, lamparina). Elas entram no conjunto de seis luzes que o jogo já distribui pelas fontes mais próximas, então não recompilam shader. À noite ficam mais fortes, e a luz indireta do céu dentro da nave cai de 0,5 para 0,25: quem ilumina é a vela.
- **Halos:** um só desenho em pontos, aditivo, com tremor de chama.
- **Feixes de sol:** 24 feixes num único desenho instanciado. Saem das janelas do lado onde está o sol (`dayCycle.sunDir`) e descem inclinados até o lajeado. De manhã entram pelo leste, à tarde pelo oeste, e somem com o céu fechado e à noite.
- **Poeira:** 420 grãos no ar da nave, visíveis só de perto e mais fortes quando há feixe.
- **Noite vista de fora:** os vitrais acendem âmbar (fase 5), e pela porta aberta se vê o interior iluminado pelas velas.

**Som sagrado.** Três gravações CC0 do Freesound, baixadas com o OK do Felipe e registradas em `docs/CREDITOS.md` e `assets/sons/creditos.json`:

- **Sino da torre** (`sinoIgreja1` e `sinoIgreja2`): duas badaladas do sino fúnebre de uma igreja medieval em Coupiac, na França (aoristos). Tocam da torre, a 18 m. A amostra genérica `bell` continua nos sinos da estrada.
- **Canto do coro** (`canto1`): canto gregoriano gravado numa igreja na Espanha (Elmer_Tom). Vem do coro na primeira entrada do dia, nas Vésperas (18h) e nas Completas (21h).
- **Silêncio da nave** (`naveSilencio`): 30 s em laço sem emenda, tirados de uma gravação de igreja do século XIX (composingatnight). Entra baixo ao cruzar a porta.
- **Eco:** dentro da nave, todo som do mundo ganha eco de pedra (`V8.ecoNave`, lido em `60-som.js`).

**Medições** (Mac de teste, com outras duas cópias do jogo abertas por outras sessões, então não valem como medição final):

- FPS dentro: nave 20,5 de dia, 25,6 à noite;
- FPS fora: adro 22,7;
- o build cresceu 560 KB por causa dos sons.

**Não verificado:** ninguém ouviu os sons no jogo. A escolha seguiu o título, a descrição e o envelope de volume das gravações.

**Pendências:**

- visto de lado, um feixe vira um risco fino e claro (o plano fica de perfil);
- a névoa do vale continua igual dentro da nave.

## Fase 8: reauditoria e desempenho (aprovada: "Aprovo, pra main")

**Feito:**

- **Câmara do Bispo:** a antiga zona "catedral sitiada", sem entrada desde a fase 6, saiu da fonte. O que havia nela foi para uma câmara nova no fundo da cripta de St. Cuthbert (z −277 a −301): o Bispo Oco, os Condenados, o Guarda da Nave, a besta pesada, a malha do sineiro, a armadura e a lâmina do Bispo, os dois baús e a placa.
  - Fica atrás de uma grade de ferro que só a chave do sacristão (deixada pelo Guardião da Cripta) abre.
  - O altar da cripta foi para o fundo da câmara.
- **A vila não se desenha de dentro da igreja.** Com a câmera dentro e sem olhar para a porta, as peças que não têm nenhuma parte dentro da igreja deixam de ser desenhadas.
  - Valem só durante o desenho, e a visibilidade volta logo depois.
  - Gente e bichos são testados de novo pela posição a cada quadro.
  - Olhando para o altar, o desenho cai de ~590 mil para ~140 mil triângulos.
- **Som da vila** (commit à parte), corrigido porque prejudicava a imersão: o martelo da forja, que estalava dia e noite; a emenda dos laços; o passo do urso a 100 m; o gato.

**FPS no M1** (MacBook Air M1, janela 1280×765, só a cópia de teste aberta, build da main `dec6bbb`):

| Vista | Sem esconder a vila | Com |
|---|---|---|
| Nave para o altar | 40,8 | **60** |
| Coro | 38,6 | **45,7** |
| Nave de lado | 31,9 | **40,9** |

**Lado de fora:**

| Vista | Com a igreja | Sem a igreja |
|---|---|---|
| Adro para a igreja, dia | 42,6 | 35,8 |
| Adro para a igreja, noite | 31,5 | 33,9 |
| Praça para a igreja | 27,5 | 30,3 |
| Adro para a vila | 27,7 | 28,8 |

- Tirar a igreja muda o FPS de fora em 1 a 3 pontos, dentro do ruído. A igreja não é o gargalo.
- As vistas abaixo de 30 olham para a vila: casas e vila ~400 mil triângulos, gente e bichos 160 mil, trigo 160 mil, vale do Rio Frio ~150 mil, lagoa 77 mil. A igreja inteira são 55 mil. É trabalho da vila, fora desta fase.

**Prévia final:** `previas/72-st-cuthbert-final.jpg`. O quadro 3 saiu ruim porque a câmera caiu sob o telhado de uma banca do mercado; é ângulo, não defeito.

**Fica para depois:**

- As fases 2 e 3 do plano de low poly.
- Num ângulo de perfil, o feixe de sol vira um risco fino e claro.
- A altura das pessoas não segue os degraus do presbitério.
