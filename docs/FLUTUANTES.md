# Objetos flutuantes: auditoria

Branch `auditoria/flutuantes`, saída de `origin/v8/corpo-luz-territorio` (c793610). A fase 1 só mede e não muda o jogo. Nenhuma linha de `game-source.html` ou de `src/v8/` foi alterada.

Critério: o jogador anda pela vila olhando para o chão, e tudo encosta, pesa e pertence ao lugar. Em Barathrum não existe magia comum, então objeto flutuando é defeito, nunca efeito. Pela mesma regra, objeto atravessando o chão também é defeito.

A área da igreja da vila, (−15..15, −80..−25), ficou de fora: ela está sendo refeita como Igreja de St. Cuthbert.

## Status das fases

| Fase | O que é | % |
|---|---|---|
| 1 | Varredura do mundo inteiro, fichas, fotos de antes | **100%** |
| 2 | Correções na vila e no mercado: F1, F2, F3 e F8 (item de coleta), com a prova de antes e depois | **100%** |
| 3 | Correções no lago, na estrada, em Salmoura e na capela: F5, F7, F10 e F12 | **100%** |
| 4 | Correções nas ruínas, no castelo e na montanha, e no chão desenhado: F4, F6, F9 e F11 | **100%** |
| 5 | Corpos e bichos (F13), nova varredura do mundo inteiro com o mesmo medidor, prova final | **100%** |

Cada fase só começa depois da aprovação do Felipe com prévia.

## Como foi medido

O medidor fica em `ferramentas/flutuantes/medidor.js` e roda dentro do jogo, numa cópia isolada do app com perfil próprio.

1. **Toda peça desenhada vira uma folha.** Isso inclui malhas soltas, cada instância de rocha, árvore, trigo e marco, e as peças originais que o jogo funde em lotes de 40 m (`30-lotes.js`). As malhas que já nascem fundidas (`#casas`, `#vila`, `#salmoura`, `#capela`, `#sul`) são quebradas em peças soltas: os vértices que coincidem são soldados, e cada peça ganha uma caixa girada no eixo y.
2. **Contato.** Duas folhas se tocam quando as caixas giradas de uma e de outra se cruzam, com folga de 3 cm. Folhas que se tocam formam um grupo, como a mesa com as pernas ou a casa com a varanda.
3. **Chão.** Sob cada folha o medidor tira cinco amostras: o centro e quatro cantos. Cada amostra lê dois chãos:
   - o **chão desenhado**: um raio contra a malha de terreno que o jogador vê, ou seja, os 64 pedaços `chao` e o terreno longe;
   - o **chão lógico**: `pisoH`, ou `floorYAt` fora da vila. Ele já inclui o píer, as tábuas de Salmoura e o piso das casas.
4. **Três tipos de achado.**
   - **Solto**: nenhuma peça do grupo encosta no chão. O vão é a distância do ponto mais baixo do grupo até o chão.
   - **Pé no ar**: o grupo está apoiado, mas uma peça que deveria ser pé fica acima do chão.
   - **Canto no ar**: a base é larga e está apoiada num ponto só, com o outro lado suspenso numa encosta.
5. **Triagem.** Cada candidato foi fotografado de perto (`ferramentas/flutuantes/foto-perto.js`) e separado em defeito ou falso positivo. Exemplos de falso positivo: lampião pendurado, pano no varal, janela, chaminé.
6. **Origem.** Só na cópia de teste, `Object3D.add` grava a pilha de chamadas. `linha-de-origem.py` traduz essa pilha para `arquivo:linha` do código-fonte. O índice do repositório não tem essa instrumentação.
7. **Pés.** Para cada aldeão, morador, inimigo e bicho, o medidor acha o ponto mais baixo da pele animada (só os vértices da faixa dos pés). Ele mede 14 vezes ao longo de 3 s e compara com o chão logo abaixo. Para rigs rígidos, que não têm pele, usa a caixa.
8. **Itens.** O teste larga 12 drops pelo caminho real (`dropLoot`), espera a queda assentar e mede. Mede também todos os pontos de coleta fixos.
9. **Hora e clima.** As varreduras rodaram ao meio-dia e às 23 h. As fotos foram feitas ao meio-dia, às 22h30 e às 9 h com névoa. Nenhum objeto muda de altura com a hora ou o clima. À noite entram de 20 a 185 peças de luz e vela, e nenhuma delas flutua. A névoa só muda o que se vê.

Os números por região estão em `ferramentas/flutuantes/medidas/*.json`. Os ângulos das fotos, que servirão para o depois, estão em `ferramentas/flutuantes/angulos-*.json`.

### Medição por região

"Soltos" conta grupos inteiros sem contato, antes da triagem. "Pés no ar" inclui muitas janelas e postigos de `88b-casas`, que encostam na parede pelo lado. "Chão desenh. − lógico" é `pisoH` menos o chão desenhado: o maior valor para cima e o maior para baixo.

| Lugar | Centro e raio (m) | Peças | Grupos | Soltos | Pés no ar | Cantos no ar | Chão desenh. − lógico |
|---|---|---|---|---|---|---|---|
| Vila noroeste (casa da viúva, celeiro) | -25,-8 r22 | 1937 | 50 | 5 | 17 | 2 | +50 / -7 cm ¹ |
| Vila nordeste (ferreiro, curtume) | 25,-8 r22 | 3075 | 52 | 4 | 34 | 0 | +11 / -8 cm |
| Vila sudoeste | -22,22 r22 | 2377 | 63 | 6 | 12 | 4 | +6 / -7 cm |
| Vila sudeste | 22,22 r22 | 5094 | 53 | 13 | 18 | 4 | +5 / -7 cm |
| Vila sul (portão sul) | 0,42 r16 | 1292 | 30 | 5 | 12 | 2 | +6 / -7 cm |
| Mercado (praça) | 3,6 r14 | 588 | 27 | 3 | 3 | 0 | +2 / -2 cm |
| Lago (34,40) e cais | 34,40 r18 | 1528 | 30 | 11 | 1 | 7 | +4 / -5 cm |
| Lagoa da Revelação e píer | -62,134 r28 | 318 | 39 | 0 | 3 | 8 | +552 / -28 cm ² |
| Casas abandonadas | -34,70 r16 | 359 | 35 | 0 | 0 | 11 | +4 / -4 cm |
| Aldeia queimada | 38,84 r16 | 27 | 6 | 0 | 0 | 3 | +5 / -5 cm |
| Ponte partida | 8,104 r14 | 13 | 5 | 0 | 1 | 0 | +4 / -4 cm |
| Ruínas nordeste | 66,-64 r16 | 23 | 1 | 0 | 0 | 0 | +5 / -4 cm |
| Ruínas oeste | -72,-40 r16 | 32 | 12 | 0 | 0 | 1 | +4 / -4 cm |
| Ruínas sudeste | 74,52 r16 | 24 | 5 | 0 | 0 | 2 | +7 / -4 cm |
| Floresta densa | -118,62 r22 | 226 | 1 | 0 | 0 | 0 | +5 / -5 cm |
| Montanhas nevadas | -126,-104 r22 | 8 | 7 | 0 | 0 | 0 | **+53 / -44 cm** |
| Castelo em ruínas | 135,-100 r20 | 56 | 13 | 10 | 0 | 0 | +13 / -14 cm |
| Estrada: Abrigo da Garganta | -309,586 r18 | 116 | 3 | 0 | 0 | 0 | +22 / -2 cm ³ |
| Estrada: Abrigo do Lenhador | 49,1092 r18 | 113 | 2 | 0 | 0 | 0 | +22 / -2 cm ³ |
| Estrada: Abrigo das Redes | -340,1613 r18 | 115 | 4 | 0 | 4 | 0 | +22 / -2 cm ³ |
| Salmoura oeste | -322,2236 r30 | 4950 | 19 | 14 | 52 | 0 | — ⁴ |
| Salmoura leste | -262,2238 r30 | 7607 | 12 | 8 | 63 | 2 | — ⁴ |
| Capela dos afogados | -376,2275 r14 | 886 | 22 | 15 | 1 | 1 | — ⁴ |
| Interior: casa da viúva | -15,-13 r6 | 443 | 3 | 1 | 5 | 0 | +50 / -2 cm ¹ |
| Interiores: 7 casas de Salmoura | (cada uma r6) | 391–1642 | 2–4 | 1–2 | 6–12 | 0–1 | piso desenhado = `pisoH` (±0,5 cm) |
| Mercado, 23 h | 3,6 r14 | 607 | 32 | 3 | 3 | 0 | igual ao dia |
| Vila sudeste, 23 h | 22,22 r22 | 5143 | 64 | 13 | 18 | 9 | igual ao dia |
| Vila noroeste, 23 h | -25,-8 r22 | 2121 | 41 | 5 | 17 | 6 | igual ao dia |

¹ Piso da casa da viúva, onde `pisoH` é o assoalho, não a terra. ² O tabuado do píer, onde `pisoH` é a tábua. ³ O piso dos abrigos. ⁴ Em Salmoura o chão é o fundo do mar; vale a água (−6 m) e as tábuas (`pisoH`).

## Fichas por severidade

Severidade, onde o primeiro plano pesa mais:

- **A**: na vila ou no mercado, na altura do olhar de quem anda olhando o chão.
- **B**: em lugar de visita fora da vila, visível de perto.
- **C**: longe, alto, embaixo d'água, ou só um canto de poucos centímetros.

### F1 · Colmeia do quintal da viúva solta no ar: **A**, corrigida na fase 2

- **Lugar:** quintal da casa da viúva, (−18,3; −6,4). A colmeia fica ao lado do caminho do celeiro.
- **Objeto:** o banquinho e o cone de palha da colmeia.
- **Vão:** 64 cm no chão desenhado e 64 cm no lógico. A sombra cai longe, no chão. A foto está em `previas/70-flutuantes-vila.jpg`, quadros 1 (dia), 5 (noite) e 7 (névoa).
- **Causa:** `game-source.html:1118` põe o grupo da casa na altura do chão do centro (`gy=groundH(x,z)`). Todas as peças do quintal nascem filhas desse grupo, com altura local fixa. A colmeia está em `game-source.html:1266-1268`: o banquinho em y=0,72 e o cone em 1,42. O quintal fica de 5 a 6 m do centro, num declive de uns 60 cm, então a colmeia fica no ar.
- **Correção:** dentro de `house()`, criar um `noChao(lx,lz)` que devolva `groundH(mundo(lx,lz)) − gy`. Toda peça do quintal (banquinho, portão, canteiro, mourão, varal, pedras do caminho) passa a nascer em `noChao + h/2`. O banquinho ganha quatro pés que descem até o chão de cada canto. Assim a causa sai para o quintal inteiro, não só para a colmeia.

### F2 · Portão encostado solto no ar: **A**, corrigida na fase 2

- **Lugar:** frente do quintal da viúva, (−13,2; −4,1), na beira da rua de pedra.
- **Objeto:** a folha do portão, 1,9 m × 0,75 m.
- **Vão:** 53 cm. Fotos em `70-flutuantes-vila.jpg`, quadros 2, 6 e 8.
- **Causa:** `game-source.html:1245`, `B(0.07,0.75,1.9,gateX-1.2,0.95,fz+1.0…)`. É a mesma altura local fixa da F1. O portão "encostado para fora" não encosta em nada.
- **Correção:** a mesma `noChao` da F1, com o pé do portão no chão e uma inclinação que o apoie no mourão (rotação em x), para ele de fato encostar.

### F3 · Mourões do fundo e canteiros da horta da viúva: **A**, corrigida na fase 2

- **Lugar:** fundo do quintal da viúva, de (−15,1; −7,7) a (−10,5; −10,2).
- **Objeto:** 5 mourões da cerca, os 2 canteiros e as 16 couves sobre eles.
- **Vão:** mourões de 37 a 45 cm. Canteiro de 34 cm. As couves acompanham o canteiro. Fotos em `70-flutuantes-vila.jpg`, quadros 3 e 4.
- **Causa:** os mourões estão em `game-source.html:1192`, com y local 0,95 e altura 1,05, ou seja, a base 42 cm acima do centro. Os canteiros estão em `game-source.html:1256`, com y local 0,62. As couves estão em `game-source.html:1258`: elas usam `groundH(wx,wz)+0.95`, que é altura absoluta, enquanto o canteiro é relativo ao centro. Por isso a couve só cai sobre o canteiro em terreno plano.
- **Correção:** `noChao` da F1 para mourões e canteiros. As couves passam a ler o topo do canteiro de que são filhas, não o chão mais 0,95.

### F4 · Ameias do castelo 40 cm acima do muro: **B**, corrigida na fase 4

- **Lugar:** muralhas norte e sul do castelo em ruínas, (127..142; −118) e (130..142; −82).
- **Objeto:** 20 ameias de 1,4 × 1,1 × 0,8 m.
- **Vão:** 40 cm acima do topo do muro, ou 9,1 m acima do chão. Foto em `70-flutuantes-mundo.jpg`, quadro 1.
- **Causa:** o muro está em `game-source.html:2133`, `box(w,9,d,…,cy)`. O `box()` de `game-source.html:1095` enterra toda peça 0,3 m, então o topo do muro fica em `cy+8,7`. As ameias estão em `game-source.html:2143-2145` e nascem em `cy+9,4−0,3 = cy+9,1`.
- **Correção:** a altura do muro vira constante (`ALT=9`) e a ameia nasce em `cy+ALT−0,3`, ou seja, no topo calculado do mesmo muro. A ameia não deve ter número próprio.

### F5 · Tábuas do cais do lago sem viga: **B**, corrigida na fase 3

- **Lugar:** cais do lago da vila, de (21; 40) a (38; 40). Fica perto do portão sul, visível de quem desce à margem.
- **Objeto:** 21 tábuas de 1,3 × 2,3 m e os postes.
- **Vão:** as tábuas não tocam nenhum poste. Ficam 32 cm acima da água e de 38 a 62 cm acima do fundo. Os postes atravessam a tábua e sobram como tocos em cima. Fotos em `70-flutuantes-mundo.jpg`, quadros 2 (dia) e 6 (névoa).
- **Causa:** as tábuas estão em `game-source.html:2878-2880`, em `wy+0.32`. Os postes estão em `game-source.html:2882`, `box(0.22,1.5,0.22,…,wy-0.5)`, que vão de `wy−0,8` a `wy+0,7`, e ficam ao lado das tábuas, não sob elas. Não há longarina.
- **Correção:**
  - duas longarinas contínuas sob as tábuas, apoiadas nos postes;
  - postes que descem até `groundH` do fundo e terminam rente à longarina;
  - tábuas pousadas na longarina, com a altura tirada do topo dela.

### F6 · Muros de ruína em encosta com uma ponta no ar: **B**, corrigida na fase 4

- **Lugar:**
  - aldeia queimada, (28; 92,5), (41; 92,5) e (44; 90);
  - ruína oeste, (−78; −40);
  - o mesmo padrão existe no mosteiro, na torre caída e nos muros do castelo.
- **Objeto:** muros de 5 a 8 m de comprimento.
- **Vão:** a ponta de baixo fica de 20 a 50 cm acima do chão. Fotos em `70-flutuantes-mundo.jpg`, quadros 3 e 4.
- **Causa:** a peça só lê o chão do centro.
  - `game-source.html:9663-9664`: aldeia queimada, com `groundH(x,z)`. O segundo muro, em (x−3; z+2,5), usa o chão do ponto do primeiro, não o seu.
  - `game-source.html:1095`: o `box()` lê `groundH(x,z)` só do centro, com 0,3 m de enterro fixo. Ele vale para ruína oeste (`:2945`), castelo e capela velha.
- **Correção:** criar um `baseNoChao(w,d,x,z,ry)`. Ele lê o chão nos 4 cantos e no centro e põe a base no **mais baixo**, aumentando a altura da peça pela diferença: o lado alto se enterra e nada fica no ar. Usar esse helper no `box()`, no `add()` das ruínas e nas paredes da aldeia queimada, cada uma com o seu próprio ponto.

### F7 · Barcos de Salmoura pousados em cima da água: **B**, corrigida na fase 3

- **Lugar:** água de Salmoura, entre os píeres. Exemplos em (−304,6; 2212), (−347; 2240) e (−294,8; 2230).
- **Objeto:** cerca de 12 cascos de 4,4 a 7,2 m.
- **Vão:** o calado é de 3 a 6 cm. O casco parece uma rolha sobre a água, quando um barco de pau com carga afunda de 15 a 25 cm. Foto em `70-flutuantes-mundo.jpg`, quadro 5.
- **Causa:** `src/v8/88c-salmoura.js:31`, `casco(…, y=AG+.08 …)`. A quilha fica só um palmo abaixo da linha d'água padrão.
- **Correção:** o calado vira proporcional ao casco. Hoje a quilha fica 14 cm abaixo do `y` do casco, então basta `y = AG + 0,14 − 0,3·H`, com `H = L·0,13`, o que dá um calado de 17 a 28 cm conforme o tamanho. Junto, um balanço lento na água. Os cascos virados na praia (`:39`) estão certos e não mudam.

### F8 · Itens de coleta em pé, atravessando o chão: **A**, corrigida na fase 2

- **Lugar:** pontos de coleta fixos da vila e do mundo, por exemplo:
  - arco de caça (18; −13);
  - foice (−23; 10);
  - corrente do poço (11; 10);
  - pá (−21; 24), forcado (−27; 24) e bordão (−12; 19).
- **Objeto:** o modelo do item que substituiu o octaedro antigo.
- **Vão:** **para dentro** do chão. O arco fica 95 cm enterrado, em pé. A foice 48 cm, a corrente 22 cm, e a pá, o forcado e o bordão 20 cm. Foto em `previas/70-flutuantes-itens.jpg`.
  - Os 12 drops de teste pousam de +2 a −13 cm. A exceção é a tocha largada, que afunda 17 cm.
  - Nenhum item flutua.
- **Causa:**
  - `src/v8/72-inventario.js:119` (`pousa`) põe a raiz do modelo no chão (`floorYAt`). Mas o modelo vem na pose da mão ou do ícone, em pé e centrado na origem, então metade fica abaixo do chão.
  - `src/v8/78-hud.js:34` crava `g.position.y = gy` e marca `q.ok=true`, sem nunca deitar o item.
  - O `updateLoot` (`72-inventario.js:121`) só inclina pelo declive depois da queda.
- **Correção:** o `pousa` passa a **deitar** o modelo e o apoia pela caixa:
  - o maior eixo vai para a horizontal;
  - `y = chão − caixa.min.y + 0,5 cm`;
  - a inclinação pelo declive é a mesma do `updateLoot`.

  Os pontos fixos e os drops passam a usar a mesma conta.

### F9 · Chão desenhado × chão lógico: **B** (C na vila), corrigida na fase 4

- **Lugar:** o mundo inteiro. A diferença é de ±5 a 11 cm na vila (média de 1 cm), **+53 / −44 cm na montanha nevada** e ±14 cm no castelo.
- **Objeto:** tudo que é posto com `groundH` sem malha própria embaixo, como rocha, arbusto, item ou pé.
- **Vão:** o que se põe em `groundH` fica de até 9 cm no ar ou enterrado na vila, e de até ~50 cm na montanha.
- **Causa:** o terreno visível (`src/v8/20-territorio.js:40-41` e `:152-166`) é uma grade de 1,49 m (`SEG=288` sobre `WORLD=430`), triangulada. Já `groundH` (`game-source.html:960`) é a função contínua, com ondulação fina em `sin(x·0,83)`, que a grade não acompanha.
- **Correção:**
  - criar uma função `chaoVisto(x,z)` que interpole o **mesmo triângulo** da malha a partir da grade `H`, que já está em memória;
  - usar essa função para pousar objetos, itens e pés;
  - na montanha, subir a resolução local da grade onde a encosta é forte.

  Não se troca `groundH` por `chaoVisto` na física inteira de uma vez: isso fica para a fase 4.

### F10 · Lenha e móveis das varandas e casas de Salmoura enterrados na tábua: **B**, corrigida na fase 3

- **Lugar:** as 7 casas de Salmoura que abrem, nas varandas e por dentro. Por exemplo, a lenha em (−318,3; 2220,3) e (−270,8; 2249,3).
- **Objeto:** pilhas de lenha, caixotes e os pés dos postes de canto de `88b-casas`.
- **Vão:** de 10 a 11 cm **para dentro** da tábua. A base está em −4,66/−4,68 e a tábua desenhada em −4,565, onde `pisoH` também está.
- **Causa:** `src/v8/88b-casas.js:6`, `h_=(x,z)=>YF??groundH`, com `YF=c0.y=−4,66`, que é o nível da estrutura e não o topo da tábua. O assoalho de `88e-salmoura-dentro.js` fica 9,5 cm acima.
- **Correção:** `YF` passa a ser o topo da tábua (`S.piso(x,z)`, ou `c.y + espessura`), num lugar só, e os dois arquivos leem dele. A casa nova da vila com terra acima do piso, já resolvida em outra branch, é o mesmo tipo de erro, um piso com duas alturas. Vale conferir as duas juntas.

### F11 · Arbustos, barris e pedras grandes com um canto no ar: **C**, corrigida na fase 4

- **Lugar:** casas abandonadas, margem do lago, ruína sudeste e vila sudeste (barril deitado em (35; 20,4)).
- **Objeto:** arbustos instanciados (`crops2`), barris de `88b` e rochas.
- **Vão:** de 10 a 22 cm de um lado, na encosta.
- **Causa:** `game-source.html:2936`, `setPosition(x, groundH(x,z)+0.5, z)`. É o centro de novo, como na F6.
- **Correção:** o `baseNoChao` da F6 também serve para instâncias: base no menor dos 5 pontos e escala vertical compensando. É barato e roda uma vez só.

### F12 · Estacas de Salmoura e da capela que não chegam ao fundo: **C**, corrigida na fase 3

- **Lugar:** sob os píeres de Salmoura e da capela dos afogados, por exemplo em (−373,4; 2278,8).
- **Objeto:** estacas de cerca de 4 m.
- **Vão:** de 8 a 11 m entre a ponta da estaca e o fundo do mar. Isso só se vê embaixo d'água turva.
- **Causa:** `src/v8/88c-salmoura.js:94` (lote das estacas) usa um comprimento fixo a partir das tábuas.
- **Correção:** a estaca desce até `groundH−0,3` do fundo, ou some na turbidez com o mesmo material da água. A prioridade é baixa.

### F13 · Corpos e bichos: **C**, conferida na fase 5

- **Aldeões:** 31 medidos na vila e 4 nas ruínas, a pé e parados. A mediana do pé fica entre −3 e +3 cm do chão. O pior momento é de −7,6 cm, um pé que afunda no declive durante o passo. Está dentro do aceitável e não vira ficha própria; melhora com a F9.
- **Veado caído na floresta**, (−98,2; 52,9): o ponto mais baixo fica fixo em +22 cm, deitado. Isso pede verificação na fase 5, com foto rente.
- **Ogros da montanha:** os pés tocam a neve. As peças rígidas do rig (dodecaedro e cones) ficam até 1,7 m abaixo do chão, invisíveis. É só um registro.
- **Tentaculares da floresta:** ficam de 24 a 90 cm abaixo do chão, por desenho (saem da terra), e não estavam à vista.
- **Salmoura:** não havia gente à vista na hora medida (12 h). O caso do **corpo 67 cm acima das tábuas** já foi resolvido em outra branch e fica só registrado aqui.

## Fase 2: o que mudou e a prova

**Quintal da `house()` antiga (F1, F2, F3)**, `game-source.html`, logo depois de `B(...)`:
- `chaoL(lx,lz)` devolve a terra no ponto da peça, em altura local do grupo. `baseL`/`topoL` pegam a mais baixa e a mais alta sob a peça (centro e 4 cantos).
- **Colmeia:** o banquinho assenta na terra mais baixa sob ele, 3 cm para dentro; a palha assenta no banquinho.
- **Portão:** o pé fica 2 cm dentro da terra.
- **Cerca do fundo:** cada mourão vai até 10 cm abaixo da terra dele; a travessa corre na média, a 85 cm, apoiada nas cabeças.
- **Mourões tortos do quintal abandonado, vara caída e pedras do caminho:** cada um no próprio chão.
- **Canteiros:** nascem 4 cm abaixo da terra mais baixa sob eles e sobem até 28 cm acima da mais alta, então nunca ficam no ar, nem na encosta. As couves leem o topo do canteiro (a geometria da couve de `20-territorio.js` fica 16–24 cm abaixo da origem; a base cai 3 cm dentro da terra do canteiro).
- **Varal:** ganha o segundo mourão que faltava na ponta da corda; os dois fincados no chão de cada um, a corda e os panos medidos do topo deles.
- O mesmo código serve as 7 casas antigas da vila, não só a da viúva. Na da viúva, o que fica dentro do assoalho novo continua removido por `88-casa.js:15`.

**Itens no chão (F8)**, `src/v8/72-inventario.js`, função `deita` chamada por `pousa`:
- se o modelo é mais alto que a menor medida horizontal, gira 90° para a menor medida virar a altura;
- centra o meio da caixa na raiz e apoia a base 4 mm acima do chão. Serve aos pontos fixos e aos drops, e a queda e a inclinação do `updateLoot` não mudam.

**Medido depois (mesmo medidor, mesmas regiões):**

| Caso | Antes | Depois |
|---|---|---|
| Colmeia | +64 cm | apoiada (−3 cm) |
| Portão | +53 cm | apoiado (−2 cm) |
| Mourões do fundo | +37 a +45 cm | fincados 10 cm |
| Canteiro | +34 cm | base 4 cm dentro da terra |
| Couves | sobre o canteiro só no plano | base 3 cm dentro da terra do canteiro |
| Vila noroeste: peças no ar / pés soltos | 5 / 17 | 4 / 12 (o que sobra é F9/F11 e coisas na mão de aldeão andando) |
| Interior da viúva: pés soltos | 5 | 1 (a chaminé, por desenho) |
| Arco de caça | 95 cm enterrado, em pé | deitado, vão −9 cm (curvatura do arco), altura 21 cm |
| Foice | 48 cm enterrada | deitada no cabo, vão −3 cm |
| Corrente do poço | 22 cm | apoiada, +0,4 cm |
| Pá, forcado, martelo | 20 cm | +0,4 cm |
| Drops de teste (12) | +2 a −13 cm; tocha −17 cm | −7 a +1 cm; tocha +0,5 cm |

Os vãos negativos que restam nos itens são a terra mais alta sob uma ponta do item (o medidor lê o ponto mais baixo da caixa contra o chão sob o centro), não item atravessado.

Fotos com os mesmos ângulos: `previas/70-flutuantes-vila-depois.jpg` (dia, noite e névoa) e `previas/70-flutuantes-itens-depois.jpg`, para comparar com `70-flutuantes-vila.jpg` e `70-flutuantes-itens.jpg`. Os rótulos das fotos são os do "antes", para casar os quadros.

**Custo:** as contas rodam uma vez na montagem (35 leituras de `groundH` por casa e uma caixa por item pousado). Nada por quadro; os 30 FPS no M1 não mudam.

**Observação da cópia de teste:** com a abertura desligada, o filtro de `89b-leve.js` zera trigo e couve na contagem (`V8.pecas` mostra 0 de 120), então as couves não aparecem nas fotos, nem no antes nem no depois. A altura delas foi medida direto nas matrizes. Vale confirmar no jogo normal na prévia.

## Fase 3: o que mudou e a prova

**F5 cais da lagoa** (`game-source.html`, bloco `POND`): duas longarinas de 28,6 m sob as tábuas (base delas em `wy+0,24`) e um par de postes a cada 4 m, do fundo (`groundH−0,3`) até a longarina. Onde a terra da margem já alcança a viga, o poste não nasce. Medido: 12 postes, topo em −3,10 = base da viga; viga de −3,10 a −2,90 = base das tábuas. Os tocos que atravessavam a tábua saíram.

**F7 barcos** (`src/v8/88c-salmoura.js`, `casco`): o código já estava em `AG+0,10+0,028·L`, não em `AG+0,08` como dizia a ficha; o calado continuava de 3 a 6 cm. Agora `y = AG + 0,0185·L`, a quilha fica `0,04·L` abaixo d'água: 18 cm no barco de 4,4 m e 29 cm no de 7,2 m, com borda livre de 40 a 65 cm. Com o calado real, a água passaria do fundo de dentro do casco aberto; por isso cada barco ganha um paneiro (tábuas de fundo) 3,5 cm acima da linha d'água, com a largura tirada do perfil do casco naquela altura. Os cascos virados na praia não mudam. Balanço na água ficou de fora: os barcos são fundidos em lote estático, e balançar exigiria tirá-los do lote.

**F10 lenha e peças de fora das casas de Salmoura** (`src/v8/88b-casas.js:6` e `:22`). **Correção da ficha:** a lenha não estava dentro da tábua, estava **8,5 cm acima** dela. A fase 1 comparou com −4,565, que é o assoalho de dentro (88e), mas a lenha fica na varanda, sobre o tabuado de fora, cujo topo desenhado é −4,73. Correção: fora da casa, o chão das peças é o topo da tábua (`S.piso − 2,5 cm`, a espessura do desenho em `88c-salmoura.js:13`); a casa em si continua no nível dela (`FL = c.y`), então paredes e o interior da 88e não mudam. Medido: base da lenha em −4,73 contra tábua em −4,731.

**F12 estacas** (`88c-salmoura.js:10` e `:85`): a estaca descia até `max(chão−0,5; −15)`, e o fundo perto da capela está em −17,3; as estacas soltas da capela começavam em −9 fixo. Agora as duas descem até `groundH−0,4`.

Fotos: `previas/70-flutuantes-fase3-antes.jpg` e `previas/70-flutuantes-fase3-depois.jpg`, com os ângulos de `ferramentas/flutuantes/angulos-fase3.json` (cais de dia e de noite, barco de lado, de cima e na névoa, lenha das duas casas). O quadro "cais, de lado" caiu em cima do cais e não serve de prova; o "cais do lago" mostra a viga.

Custo: só montagem. O paneiro acrescenta cerca de 14 tábuas por barco, fundidas no mesmo lote dos cascos; as estacas mais longas não mudam a quantidade de triângulos.

## Fase 4: o que mudou e a prova

Feita sobre a `main` que já tinha as montanhas (fases 1 a 3), para o merge não voltar atrás em nada delas.

**F9 chão desenhado** (`src/v8/20-territorio.js`, logo depois da grade `H`): `V8.chaoVisto(x,z)` interpola o mesmo triângulo da malha do chão (quadrado da grade de 1,49 m, diagonal do canto 00 ao 11). Logo em seguida, `groundH` passa a responder por ele dentro da grade (±215 m); fora dela continua a função de antes (a de `15-longe.js` ao sul). A função lisa fica em `V8.groundLiso`. Com isso, tudo que é posto ou anda depois dos módulos de território (pés de gente e bicho, itens, drops, casas da V8, vila, Salmoura fica fora da grade) pisa o desenho. Medido (`pisoH` − chão desenhado, maior para cima / para baixo):

| Região | Antes | Depois |
|---|---|---|
| Montanha nevada | +53 / −44 cm | 0 / 0 |
| Castelo | +13 / −14 cm | 0 / 0 |
| Ruínas oeste e sudeste | até +7 / −4 cm | 0 / −1 cm |
| Aldeia queimada | ±5 cm | ±0,4 cm |
| Vila sudeste | +5 / −7 cm | ±0,9 cm (o resto é o piso da rua e das casas, que `pisoH` soma) |

O que o jogo antigo monta antes da V8 (árvores, rochas e casas de `game-source.html`) foi posto com a função lisa e continua com a diferença antiga, de até ~9 cm na vila. Subir a resolução da grade na montanha não foi feito: com `groundH` igual ao desenho, o que restava era o formato, não objeto no ar, e mais triângulos custariam quadros no M1.

**F4 ameias** (`game-source.html`, castelo): a altura do muro virou `ALT=9`, e a ameia nasce em `cy+ALT−0,05`. Como o `box()` enterra 0,3 m, a base dela fica 5 cm dentro do topo do muro. Medido: as 10 ameias passaram de 9,10 m sobre o chão (40 cm acima do muro) para 8,65 m (5 cm dentro do muro de 8,70 m).

**F6 muros em encosta:**
- `chaoMin(w,d,x,z,ry)` lê o chão no centro e nos 4 cantos da peça girada;
- o `box()` antigo, quando a peça é pousada (sem altura, ou com altura a menos de 60 cm do chão), desce a base até o canto mais baixo e mantém o topo: serve à ruína oeste, às ruínas afastadas, ao salão e aos muros do castelo, à capela velha;
- nas ruínas com lore, um `poe(...)` faz o mesmo para os muros do mosteiro, os pilares do aqueduto, os blocos da torre caída e os muros da aldeia queimada, cada um no chão do próprio ponto (o segundo muro da aldeia lia o chão do primeiro).

**F11 cantos no ar:** os cones dos campos (`crops2`) pousam no chão mais baixo sob eles; os objetos de `88b-casas` (barril, caixote, cesto) pousam no lado baixo de uma cruz de 35 cm. Cantos no ar nas regiões varridas: castelo 0 → 0, ruína oeste 1 → 0, ruína sudeste 10 → 2, aldeia queimada 6 → 0, vila sudeste 8 → 1.

**Peças no ar (varredura):** as mesmas antes e depois, todas já triadas: as ameias (vão medido contra o chão, não contra o muro), janelas e postigos que encostam pelo lado, e a parede de cal da casa em (2; 30), que subiu de 6 para 21 cm sobre o chão porque o piso dela foi recalculado sobre o chão desenhado; ela está sobre a fundação de pedra, que desce até a terra (foto conferida).

Fotos: `previas/70-flutuantes-fase4-antes.jpg` e `-depois.jpg` (`angulos-fase4.json`). Os quadros da montanha ficaram com a câmera dentro do relevo e não servem; a prova da F9 é a tabela.

Custo: `chaoVisto` é mais barato que a função lisa (4 leituras e uma conta), e `chaoMin` roda só na montagem.

## Fase 5: corpos, bichos, varredura final e prova

**F13 corpos e bichos** (versão final, `medidas-final/pVila|pFlor|pMont.json`, 12 leituras por figura):
- **Aldeões:** 32 medidos na vila. A mediana do pé fica a **0,9 cm** do chão (antes ±3 cm), e o pior momento fica abaixo de 6 cm. O "viajante de mochila" aparece a +1,6 m no medidor, mas a raiz dele está no chão (−0,65 = `groundH`) e a foto mostra os pés no chão: o ponto mais baixo achado é a mochila. Falso positivo.
- **Veado caído** (−98,2; 53,1): **−0,2 cm** (antes +22 cm). Resolvido pela F9.
- **Lobos do vale na floresta:** mediana de −0,4 a −2,5 cm. A pata afunda de 10 a 15 cm **no meio do passo**. Testei o corpo rolando com a encosta de lado (`ferramentas/flutuantes/teste-rolamento-bichos.js`, com o rolamento desligado, ligado e invertido): os números ficaram iguais (pior pata −10,4 / −9,5 / −9,8 cm na floresta; −15,4 / −14,1 / −16 cm perto da vila). Por isso a mudança foi **desfeita**. O afundamento vem do balanço da pata no passo, e não da encosta; corrigir isso exigiria IK nas patas, o que fica fora desta auditoria.
- **Ogros:** as peças rígidas seguem 1,72 m abaixo da neve, invisíveis (registro). **Tentaculares e agarrador:** de −30 a +21 cm, saindo da terra por desenho.

**Varredura final do mundo inteiro**, com o mesmo medidor e as mesmas 23 regiões da fase 1 (`ferramentas/flutuantes/varre-mundo.sh`, resultados em `medidas-final/`). A colunas são: peças no ar / pés soltos / cantos no ar / chão desenhado − lógico. A igreja da vila continua fora.

| Região | No ar | Pés soltos | Cantos no ar | Chão desenh. − lógico |
|---|---|---|---|---|
| Vila noroeste | 5 → 4 | 17 → 13 | 2 → 2 | +50 / −7 → +51 / −0,3 cm ¹ |
| Vila nordeste | 4 → 3 | 34 → 36 | 0 → 0 | ±11 → ±0,5 cm |
| Vila sudoeste | 6 → 8 | 12 → 18 | 4 → 0 | ±6 → ±0,6 cm |
| Vila sudeste | 13 → 7 | 18 → 21 | 4 → 1 | +5 / −7 → ±0,9 cm |
| Vila sul | 5 → 5 | 12 → 11 | 2 → 5 | ±6 → ±0,7 cm |
| Mercado | 3 → 4 | 3 → 3 | 0 → 0 | ±2 → ±0,2 cm |
| Lago (cais) | 11 → 1 | 1 → 1 | 7 → 0 | ±5 → ±0,9 cm |
| Lagoa | 0 → 0 | 3 → 3 | 8 → 7 | +5,5 m ² / −29 → −0,3 cm |
| Casas abandonadas | 0 → 0 | 0 → 0 | 11 → 1 | ±4 → ±0,3 cm |
| Aldeia queimada | 0 → 0 | 0 → 0 | 3 → 0 | ±5 → 0 |
| Ponte partida | 0 → 2 ³ | 1 → 1 | 0 → 1 | ±4 → 0 |
| Ruínas NE / O / SE | 0 → 0 | 0 → 0 | 3 → 2 | até ±7 → até −0,8 cm |
| Floresta | 0 → 0 | 0 → 0 | 0 → 0 | ±5 → ±0,5 cm |
| Montanha | 0 → 0 | 0 → 0 | 0 → 0 | +53 / −44 → 0 |
| Castelo | 10 → 10 ⁴ | 0 → 0 | 0 → 0 | ±14 → 0 |
| Abrigos da estrada (3) | 0 → 0 | 4 → 4 | 0 → 0 | igual (fora da grade) |
| Salmoura oeste / leste | 22 → 16 ⁵ | 115 → 63 | 2 → 0 | — |
| Capela dos afogados | 15 → 6 | 1 → 0 | 1 → 1 | — |

¹ +51 cm é o assoalho da casa da viúva, que `pisoH` soma; não é chão.
² Idem: a plataforma da lagoa.
³ Os dois são os tabuleiros da ponte partida, que ficam no alto por desenho, sobre os pilares (foto conferida).
⁴ São as ameias, medidas contra o chão e não contra o muro: hoje ficam 5 cm dentro do topo do muro.
⁵ Lampiões pendurados (falso positivo da fase 1). "Pés soltos" inclui janelas e postigos que encostam pelo lado.

**O que apareceu de novo na varredura e foi triado:**
- ruína oeste: o arco da trilha da montanha (`frameArch`, `game-source.html:10453`) tinha um pilar 28 cm no ar, porque o grupo só lia o chão do centro do arco; com o chão novo, a diferença apareceu. **Corrigido**: cada pilar desce até o canto mais baixo do próprio ponto (`chaoMin`). A nova varredura da ruína oeste deu 0 no ar e 0 cantos;
- vila: uma ferramenta na mão de aldeão andando, uma janela a 2,5 m e uma lança caída a 8 cm, com uma ponta na calçada e outra na terra (apoiada). Falsos positivos;
- vila sudoeste e mercado: uma peça de 3 cm da vila (`89-vila.js`). Fica como registro.

**Prova:** `previas/70-flutuantes-final.jpg` (`angulos-final.json`) junta, na versão final, a colmeia, o portão, o arco e a foice deitados, o cais com viga, o barco com paneiro, a lenha na tábua e as ameias no muro. No quadro do arco, a câmera fica atrás da fundação da casa vizinha, mas o arco aparece deitado no chão (medido +0,4 cm).

**Cuidados com o medidor:** em lote, o leitor às vezes devolve a resposta da chamada anterior. Por isso a varredura final foi reorganizada pelo nome que cada resposta traz dentro, e as 2 regiões sem resposta própria (vila sul e capela) foram refeitas uma a uma. Isso também explica por que a nova varredura de Salmoura da fase 3 saiu igual para as duas regiões. Os números da tabela acima já são os reorganizados.

## Registro: já resolvidos em outras branches

- Corpo 67 cm acima das tábuas em Salmoura.
- Casas novas da vila com terra acima do piso.

## Falsos positivos descartados na triagem, com foto

Estes encostam de verdade, só que pelo lado ou pendurados:

- Lampiões de Salmoura pendurados no gancho do poste.
- Peixes e panos nos varais.
- Itens da banca do mercado sobre a mesa.
- Chaminés e cruzes no telhado.
- Janelas e postigos de `88b-casas`, que encostam pelo lado.
- Braseiro de pés finos no píer da lagoa.
- Espantalho.
- Brasas da forja.
- Bancos da capela dos afogados, que boiam por desenho conforme `88d-capela.js`.
- O píer da lagoa, cujos postes entram na água.

Dois casos de estética ficam para olhar na fase 2: a fresta entre a capa e o corpo da chaminé da viúva, e o sino de Salmoura em (−295; 2249), que não tem argola visível.

## Ferramentas (para o antes e depois)

Tudo fica em `ferramentas/flutuantes/`. Nada disso entra no `index.html`.

- `medidor.js`: a varredura (`__F.mede(x,z,R,zona)`), a diferença de chão (`__F.difChao`) e o ponto do pé (`__F.pePonto`).
- `varre-regiao.js`, `mede-pes.js`, `mede-drops.js`, `mede-coleta.js` e `foto-perto.js`: comandos para a cópia de teste.
- `angulos-vila.json`, `angulos-mundo.json` e `angulos-itens.json`: os mesmos quadros, ângulos, horas e clima das fotos de antes.
- `linha-de-origem.py`: traduz a pilha gravada na cópia de teste para `arquivo:linha`.
- Instrumentação, só no `index.html` da **cópia** de teste:
  - `built=true;window.__REC=rec;` dentro de `30-lotes`, para listar os originais fundidos;
  - um invólucro de `T3.Object3D.prototype.add` logo após `const T3={…};`, que grava a origem.

Previsões de custo das correções da fase 2: todas rodam uma vez, na montagem. Não há custo por quadro e o alvo de 30 FPS no M1 não muda.
