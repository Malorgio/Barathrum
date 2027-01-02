# Direção de áudio

Ordem de Felipe, 28/12/2026: som gravado, nunca de robô nem de sintetizador. Referência de clima: Wardruna. Ritual, respiração, madeira, pele, osso, corda grave e voz humana crua. Sem trilha de orquestra e sem coro épico. **Volta parcial na noite de 28/12, por pedido de Felipe:** a música calma do mundo, que entra devagar e some sem ser notada.

## Regras

1. **Só gravação licenciada.** Quem não tem gravação fica mudo; nunca um substituto feito por código.
2. **Ordem de volume:** perigo e diálogo, corpo do protagonista, efeito, ambiente, música. Perigo faz ambiente e música recuarem.
3. **O ambiente manda.** A música fica por baixo dele, e entre uma e outra sempre há silêncio. As cenas de presságio, luto e lugar antigo seguem raras. Desde 31/12, a pedido de Felipe, há mais trilhas de lugar: "discretas mas presentes".
4. **Uma boca só.** Respiração, esforço, dor, tosse e frio disputam a mesma boca, e a dor passa na frente. Nem todo golpe tem voz.
5. **Nada se repete em seguida.** Cada família de gravações roda inteira, em ordem sorteada, antes de alguém voltar.
6. **Sem voz de gente em cidade vazia:** feira e taverna só soam quando houver moradores.
7. **Baixar som só com o sim de Felipe**, com nome, autor, licença e tamanho.

## Como está montado

| Parte | Arquivo |
|---|---|
| Seis canais, freio e recuo, abafado debaixo d'água e dentro de casa | `src/v8/60b-mesa.js` |
| Som com direção, parede no meio, volume igualado, trechos longos cruzados (`V8.fio`) | `src/v8/60-som.js` |
| Volume medido de cada gravação (gerado) | `src/v8/59-som-medidas.js` |
| Passos e chuva, fogo, grilo e água | `src/v8/89zz3-som-vivo.js` |
| Música rara: cinco cenas tocadas nota por nota, só em calma | `src/v8/89zz3c-musica-rara.js` |
| Material das armas, corpo que cai, fôlego de porco e urso, menus | `src/v8/89zz3d-materiais.js` |
| Vento por terreno, silêncio, respiração e voz do corpo | `src/v8/89zz3b-direcao-de-audio.js` |
| Música da luta: quatro degraus e tema de chefe | `src/v8/89zz3e-musica-da-luta.js` |
| Música calma do mundo (`trilha-e1` a `e5`) | `src/v8/89zz2-trilha.js`, modo `soMundo` |
| Vento em sopros soltos | `src/v8/89zz3d-vento.js` |
| Trilhas do lugar: vinte lugares, quatro horas do dia | `src/v8/89zz3e-trilhas-do-lugar.js` |
| Sons soltos por terra e hora; fundo de Leonathar, Morkberath e Anathelion | `src/v8/89zz3f-fundo-do-lugar.js` |

- **Gravação nova:** pôr em `assets/sons/` com o nome da família e um número (`vozDor1`, `vozDor2`), medir com `ferramentas/som/mede.js`, gerar a tabela com `ferramentas/som/ganhos.py`, creditar em `CREDITOS.md` e montar. O motor acha pelo nome.
- **Famílias da voz:** `respCurta`, `respGasta`, `respExausta` (um fôlego inteiro por arquivo), `vozLeve`, `vozPesado`, `vozDor`, `vozDorForte`, `vozDorContinua`, `vozArFora`, `vozTosse`, `vozFrio`, `vozSuspiro`, `vozQueda`. Sem gravação própria, `vozEsquiva`, `vozPulo` e `vozPouso` usam `vozLeve`.
- **Famílias do passo:** `passoNeve`, `correNeve`, `passoMata`, `correMata`, `passoLama`, `passoTabua`, `passoCapim` (relva na chuva), `passoPoca` (por cima de pedra e terra na chuva), `carga` (bolsa pesada) e `couro`.
- **Famílias do golpe:** `golpeAr`, `golpeArPeso`, `corteCarne`, `quedaCorpo`, `quebraOsso`, `armaMadeira`, `armaPedra`, `armaMetal`, `armaMetalGrave`, `galhoParte`, `sacaLamina`, `pedra`. **Bicho:** `folegoPorco`, `bufoPorco`, `folegoVaca`, `gemidoVaca`. **Menu:** `pagina`, `papel`, `gaveta`, `moeda`. **Leito:** `ventoNeve`, `nevasca`, `chuvaGelo`, `ventoFresta`, `ventoLargo`.
- **Comparar:** `?som=antigo` devolve o som de antes, no mesmo lugar.
- **Console de testes:** `som` diz o que está soando e o que falta gravar; `som <nome>` toca uma gravação.

## O que saiu em 28/12

- A voz do sistema do Mac, que lia a narração.
- O tinido de espada em todo golpe, até em carne.
- Uma segunda leva de passos, por cima da primeira.
- O sino e o trovão em câmera lenta com os chefes.
- As camadas de luta da trilha de orquestra (os arquivos ficam para `?som=antigo`). As passagens calmas voltaram, ver abaixo.
- A gravação de feira em Aurelia e Ukhumar e a de taverna na Vila do Nevoeiro, enquanto não há moradores.

## Gravações que faltam

As 17 do Freesound pedidas antes deixaram de ser precisas: as sessenta do FSD50K (28/12) cobrem quase tudo, sem conta.

| Para | Situação |
|---|---|
| Tremor de frio | duas gravações de mãos esfregando, com voz trêmula por baixo; falta queixo batendo. Melhor saída: gravar no celular |
| Mata que range | sem gravação boa |

### Leva 1: FSD50K (sem conta). **No jogo desde 28/12, com o sim de Felipe**

[FSD50K](https://zenodo.org/records/4060432) é um acervo de pesquisa com 51 mil gravações do Freesound, cada uma com autor e licença; [aqui](https://huggingface.co/datasets/Fhrozen/FSD50k) sai arquivo por arquivo. Só CC0 foi usada: 60 baixadas, 37 MB, e 117 cortes feitos por `ferramentas/som/fsd.py`. Quem é quem está em [CREDITOS.md](CREDITOS.md).

### Leva 4: armas, criaturas, menus e vento (FSD50K, sem conta). **No jogo desde 28/12, com o sim de Felipe**

65 gravações baixadas, 22,5 MB, todas CC0 na lista do acervo; 60 usadas, em 97 cortes. Escolhidas pelo texto e cortadas pela energia; ninguém ouviu antes de Felipe. Fora: 390858, 378402 (baixas demais), 393003, 135780 e 182897 (curtas ou repetidas).

| Para | Gravações |
|---|---|
| Corpo que cai | [346692](https://freesound.org/s/346692/) (Adam_N), [346693](https://freesound.org/s/346693/) (Adam_N), [346694](https://freesound.org/s/346694/) (Adam_N), [346695](https://freesound.org/s/346695/) (Adam_N), [187136](https://freesound.org/s/187136/) (000600) |
| Carne e osso | [35213](https://freesound.org/s/35213/) (Abyssmal), [234235](https://freesound.org/s/234235/) (ProductionNow), [257926](https://freesound.org/s/257926/) (Kane53126), [144159](https://freesound.org/s/144159/) (cinevid) |
| Arma em madeira | [349263](https://freesound.org/s/349263/) (Adam_N), [349265](https://freesound.org/s/349265/) (Adam_N), [349267](https://freesound.org/s/349267/) (Adam_N), [144945](https://freesound.org/s/144945/) (Adam_N), [164587](https://freesound.org/s/164587/) (Adam_N), [378292](https://freesound.org/s/378292/) (13GPanska_Langerova_Lucie), [320733](https://freesound.org/s/320733/) (PapercutterJohn) |
| Arma em pedra | [389692](https://freesound.org/s/389692/) (meggiepie), [390858](https://freesound.org/s/390858/) (nickyg11p), [369981](https://freesound.org/s/369981/) (northern87) |
| Metal pesado e lâmina | [96134](https://freesound.org/s/96134/) (BMacZero), [96137](https://freesound.org/s/96137/) (BMacZero), [96138](https://freesound.org/s/96138/) (BMacZero), [245204](https://freesound.org/s/245204/) (Mafon2), [394338](https://freesound.org/s/394338/) (Denys), [326782](https://freesound.org/s/326782/) (JohnBuhr), [326795](https://freesound.org/s/326795/) (JohnBuhr), [326800](https://freesound.org/s/326800/) (JohnBuhr), [326838](https://freesound.org/s/326838/) (JohnBuhr), [326848](https://freesound.org/s/326848/) (JohnBuhr) |
| Golpe no ar | [352719](https://freesound.org/s/352719/) (Dalesome), [181263](https://freesound.org/s/181263/) (CapsLok), [427823](https://freesound.org/s/427823/) (Kinoton), [421094](https://freesound.org/s/421094/) (Deathscyp) |
| Fôlego de criatura | [233111](https://freesound.org/s/233111/) (JarredGibb), [233114](https://freesound.org/s/233114/) (JarredGibb), [233115](https://freesound.org/s/233115/) (JarredGibb), [233116](https://freesound.org/s/233116/) (JarredGibb), [233117](https://freesound.org/s/233117/) (JarredGibb), [233118](https://freesound.org/s/233118/) (JarredGibb), [233119](https://freesound.org/s/233119/) (JarredGibb), [233137](https://freesound.org/s/233137/) (JarredGibb) |
| Gemido e bufo | [233141](https://freesound.org/s/233141/) (JarredGibb), [233146](https://freesound.org/s/233146/) (JarredGibb), [233147](https://freesound.org/s/233147/) (JarredGibb), [233148](https://freesound.org/s/233148/) (JarredGibb), [233156](https://freesound.org/s/233156/) (JarredGibb), [233157](https://freesound.org/s/233157/) (JarredGibb), [233158](https://freesound.org/s/233158/) (JarredGibb) |
| Menus | [112579](https://freesound.org/s/112579/) (Dredile), [398897](https://freesound.org/s/398897/) (Anthousai), [398898](https://freesound.org/s/398898/) (Anthousai), [378402](https://freesound.org/s/378402/) (13FPanska_Stranska_Michaela), [165110](https://freesound.org/s/165110/) (Alvinwhatup2), [349274](https://freesound.org/s/349274/) (Adam_N), [349275](https://freesound.org/s/349275/) (Adam_N), [349276](https://freesound.org/s/349276/) (Adam_N), [349279](https://freesound.org/s/349279/) (Adam_N) |
| Nevasca e vento | [393003](https://freesound.org/s/393003/) (josecruz98), [135780](https://freesound.org/s/135780/) (echobones), [29530](https://freesound.org/s/29530/) (eliasheuninck), [45642](https://freesound.org/s/45642/) (stomachache), [182897](https://freesound.org/s/182897/) (toiletrolltube), [182904](https://freesound.org/s/182904/) (toiletrolltube), [352421](https://freesound.org/s/352421/) (joseph.larralde), [413854](https://freesound.org/s/413854/) (jaegrover) |

### Leva 5: voz própria das criaturas (FSD50K, sem conta). **Baixada em 02/01/2027, com o sim de Felipe; vozes aprovadas por Felipe no mesmo dia, pelos trechos**

Hoje quase toda criatura usa o mesmo urso, cachorro ou fôlego em outra altura. São 37 gravações, 26,3 MB em WAV, todas CC0 na lista do acervo. Escolhidas pelo texto e cortadas pela energia em 65 trechos, 1,3 MB; aprovadas de ouvido por Felipe pelos trechos, fora do jogo. O 266394 ficou de fora: só tinha um quarto de segundo de voz. Motor em `src/v8/60d-vozes.js`; trechos para ouvir em [`previas/som`](../previas/som) (`voz-*`). O que Anda na Névoa fica como está.

| Para | Gravações | O que é |
|---|---|---|
| Ogro, líder e Rei Afogado | [202066](https://freesound.org/s/202066/) (harleto), [202072](https://freesound.org/s/202072/) (harleto), [410343](https://freesound.org/s/410343/) (waxsocks), [389615](https://freesound.org/s/389615/) (_stubb), [389617](https://freesound.org/s/389617/) (_stubb) | voz de gente fazendo de touro e de fera |
| Urso Faminto e urso | [341178](https://freesound.org/s/341178/) (pnthr), [223978](https://freesound.org/s/223978/) (roman_cgr) | cão montanhês enorme e leão |
| Javali atroz | [233177](https://freesound.org/s/233177/) (JarredGibb), [352698](https://freesound.org/s/352698/) (josepharaoh99), [233169](https://freesound.org/s/233169/) (JarredGibb) | porco gritando e grunhindo |
| Matilha e Bocas de fogo | [332173](https://freesound.org/s/332173/) (ivolipa), [332176](https://freesound.org/s/332176/) (ivolipa), [434049](https://freesound.org/s/434049/) (klangfabrik), [266394](https://freesound.org/s/266394/) (ThaisMontanariCabral), [382736](https://freesound.org/s/382736/) (schots) | cães bravos e um uivo |
| Mãe do Charco | [359154](https://freesound.org/s/359154/) (DissingCreeps), [31676](https://freesound.org/s/31676/) (cognito perceptu), [146964](https://freesound.org/s/146964/) (Zabuhailo) | choro abafado e lamento de gato |
| Vazios, esqueletos, Afogado e Enforcado | [396048](https://freesound.org/s/396048/) (rezidentevil), [426229](https://freesound.org/s/426229/) (derjuli), [333623](https://freesound.org/s/333623/) (seventhredstring), [157835](https://freesound.org/s/157835/) (Tonsofpaperbrokenpen) | respiração doente e engasgo com água |
| Memória, Eco e Remorso | [144904](https://freesound.org/s/144904/) (sketchygio), [363646](https://freesound.org/s/363646/) (nitsuga94), [429331](https://freesound.org/s/429331/) (Tomycatts) | murmúrio e suspiro |
| Cavaleiro, guardas, Caçador, Assassinos e Mercenários | [396799](https://freesound.org/s/396799/) (scorpion67890), [345450](https://freesound.org/s/345450/) (Artmasterrich), [249791](https://freesound.org/s/249791/) (FngerSounds), [243376](https://freesound.org/s/243376/) (JohnsonBrandEditing), [243380](https://freesound.org/s/243380/) (JohnsonBrandEditing), [178313](https://freesound.org/s/178313/) (EagleClaw), [131709](https://freesound.org/s/131709/) (oldedgar) | esforço, dor e morte de homem |
| Cavalo e Tormento | [385947](https://freesound.org/s/385947/) (felix.blume), [275388](https://freesound.org/s/275388/) (metaepitome), [400702](https://freesound.org/s/400702/) (ohmypro) | relincho, fôlego e bufo |
| O de Fora, Conta-Olhos e O Que Puxa | [276577](https://freesound.org/s/276577/) (MickBoere), [340940](https://freesound.org/s/340940/) (Chesshunter) | último fôlego e guincho de garganta |

### Leva 2: instrumentos (GitHub, sem conta). **No jogo desde 28/12, com o sim de Felipe**

[VCSL](https://github.com/sgossner/VCSL), CC0, notas soltas gravadas de instrumentos de verdade; 77 MB em WAV, poucos MB depois do corte.

| Para | Pasta | Tamanho |
|---|---|---|
| Didgeridoo | Didgeridoo, 12 arquivos | 27,3 MB |
| Tambor de pele | Frame Drum, 18 | 6,4 MB |
| Corda friccionada, no lugar da tagelharpa | Psaltery LongBow, 11 | 19,2 MB |
| Flauta de madeira grave | Baroque Tenor Recorder Sustain, 13 | 20,7 MB |
| Chocalho de sementes | Shaker Large e Small, 22 | 3,2 MB |

Canto de garganta (Freesound, CC0): [220058](https://freesound.org/people/Hjaarlmarch/sounds/220058/), 12 s, e [732443](https://freesound.org/people/Hjaarlmarch/sounds/732443/), 23 s, de Hjaarlmarch.

### Leva 3: os outros lugares

Brejo à noite ([321608](https://freesound.org/people/institutodosom/sounds/321608/), 7:38; [328309](https://freesound.org/people/felix.blume/sounds/328309/), 5:00), cavernas ([636110](https://freesound.org/people/fonografico/sounds/636110/), 5:00) e as quarenta do [mapa sonoro](MAPA-SONORO.md#9-gravações-encontradas).

## Medido em 28/12, sem ninguém ouvir

- **Aurelia, andando, antes e depois:** [antes](../previas/som/aurelia-antes.m4a), [depois](../previas/som/aurelia-depois.m4a). Seis segundos parado e seis andando, mesma câmera.
- **Volume:** parado, o jogo antigo saía a −20 dB em Aurelia, perto do volume de um golpe. No novo, o ambiente fica entre −25 e −35 dB depois de entrar, e entra devagar.
- **Passo contra ambiente:** em areia, neve e pedra o passo passa do ambiente por 1 a 4 dB; os maiores, por mais. Na mata não deu para medir (o corpo andou um passo só). O cais de Salmoura desceu de −22 para −27 dB.
- **Custo:** som por quadro, 0,36 ms no novo e 0,40 no antigo; procurar parede, 0,15 ms por som. Um par de medidas, com o Mac em uso.
- **Memória:** eram 211 MB de gravações abertas o tempo todo. Desde 28/12, as de cinco segundos ou mais abrem quando vão tocar e fecham um minuto depois: 44 MB ao entrar, até 90 MB viajando entre cidades, 53 MB depois de parar. A meta do mapa sonoro é 60 MB. O pontual que ainda não abriu toca um instante depois.
- **Respiração:** fôlego cheio, muda; daí curta, gasta e exausta, e a volta na mesma ordem. Correndo no vazio, um fôlego a cada 1,2 s. Anda pelo relógio do áudio: com poucos quadros o jogo atrasa, e antes o fôlego atrasava junto.

## Música rara e primeira voz (28/12)

- **Música aprovada por Felipe em 28/12**, pelos trechos.
- **Cenas:** `antigo` (Círculo Ancestral, castelo, catedral, Vale do Rei Afogado), `luto` (cemitério, bosque morto, Mata Afogada, Derradeira), `fiorde` (Hrafnvik e terra do gelo), `deserto` (terra seca e Ukhumar) e `pressagio` (mata, brejo e Vila do Nevoeiro, só no escuro ou na névoa). Fora daí não há música.
- **Quando:** primeira vez depois de dois a quatro minutos de calma; depois, de sete a catorze minutos. O perigo apaga em um segundo e meio.
- **Instrumentos:** 28 notas em `assets/instrumentos/`, num pacote à parte que só abre na hora de tocar (cerca de 60 ms). Cortadas por `ferramentas/som/instrumentos.py`. O saltério de arco, tocado mais lento e grave, faz o papel da tagelharpa.
- **Voz (aprovada por Felipe em 28/12):** doze gravações (`vozLeve`, `vozPesado`, `vozDor`, `vozDorForte`, `vozQueda`), cortadas por `ferramentas/som/voz.py`, divididas por medida e não de ouvido. Três ficaram de fora por serem agudas ou longas. Esquiva, pulo e pouso pegam emprestado o esforço leve.
- **Medido em Hrafnvik:** ambiente -24,8 dB, música -31,8 dB. Som por quadro em Aurelia: 0,09 ms, com o Mac mais livre que na medida anterior.
- **Trechos em [`previas/som`](../previas/som):** `aurelia-golpes-e-dor`, `hrafnvik-musica-no-jogo` e quatro cenas soltas (`musica-*`), estas até 10 dB acima do jogo para dar para ouvir.
- **Console:** `musica <cena>` toca na hora; `musica` diz o que cabe ali.

## Respiração, passos e corpo (28/12)

- **Respiração, passos, frio e dor aprovados por Felipe em 28/12**, pelos trechos.
- **Quem respira:** ofego, tosse, suspiro e gemido contínuo são quase todos do mesmo homem (Drkvixn91). A respiração curta e a gasta são de outros dois; os gritos de esforço e dor, de qubodup.
- **Escolha e corte:** pelo espectro e pela energia, não de ouvido. Três ventos ficaram de fora: um com pássaro que se repetiria, um quase só chiado, um curto demais.
- **Passo por chão, andando:** neve, mata, lama, tábua, relva na chuva e pedra na chuva tocaram a família certa, 11 a 19 passos cada, de 1 a 4 dB acima do ambiente (relva na chuva fica 3 dB abaixo). Tábua e pedra foram medidas com o chão forçado no teste.
- **Tosse:** depois de voltar à tona quase sem ar, e de longe em longe para quem se cansa na cinza. **Frio:** só com o corpo quase parado.
- **Trechos em [`previas/som`](../previas/som):** `corpo-corrida-e-descanso`, `corpo-frio-e-dor`, `passos-seis-chaos` (neve, mata, lama, tábua, relva na chuva, pedra na chuva).
- **Memória e custo, dois pares em Aurelia andando, com outros testes no Mac:** gravações abertas, 62 a 64 MB no novo e 224 no antigo. Som por quadro, depois do primeiro trecho: 0,12 a 0,17 ms no novo e 0,04 a 0,08 no antigo. Isto substitui a medida anterior, de um par só.
- **Tranco sem explicação:** em uma de três aberturas do som novo, um quadro gastou 43 ms no som; nas outras, o pior foi 1,8 e 3,2 ms. Converter as gravações longas no meio do jogo custava até 2,7 ms e passou para o carregamento (0,5 ms agora), mas não explica os 43. Medir de novo com o Mac livre.

## Armas, criaturas, menus e neve (28/12)

- **Golpes, criaturas, menus e nevasca aprovados por Felipe em 28/12**, pelos trechos `golpes-depois`, `criaturas`, `menus` e `nevasca`.
- **Golpe:** a arma (lâmina, ferro, pau, pedra) e o peso dela cruzam com quem leva (carne, osso, ferro, madeira). Os doze cruzamentos de espada, maça e bordão tocaram a família certa. Lâmina leve corta fino; quanto mais pesada, mais grave.
- **Parede:** errar o corpo e bater na parede soa. O jogo não diz de que é a parede; o chão em volta escolhe entre madeira e pedra, então pode errar.
- **Corpo que cai:** só ganha som quem morre sem um. Testado nos dois casos: quem já tinha não dobrou, e o javali que caía mudo ganhou o seu.
- **Criaturas:** javali e urso respiram a menos de 16 m, mais rápido na briga, e bufam na virada para ela. Vem de porco e de vaca gravados de perto. Os sons da luta da névoa não foram tocados.
- **Menus:** mapa e bestiário em pergaminho, diário em papel, mochila em couro, baú em gaveta, loja em moeda. `pagina`, `moeda` e `pedra` eram pedidos pelo jogo e saíam mudos.
- **Neve:** assobio, nevasca, chuva que gela e fresta de casa. Medida com o tempo forçado: na chuva que gela, ambiente a −24 dB (baixada um terço e medida de novo: −27,5 dB); dentro de casa, −26 dB, com o vento da fresta por cima e o de fora abafado.
- **Medido:** golpes com pico de 0,69, sem estourar; o trecho antigo, 0,75. Som por quadro, 0,12 a 0,16 ms, pior quadro 1,3 ms.
- **Trechos em [`previas/som`](../previas/som):** `golpes-antes`, `golpes-depois` (espada, maça e bordão contra carne, osso e ferro; depois escudo, aparo, golpe sofrido e arma quebrada), `criaturas` (javali, urso), `menus`, `nevasca`.

## Memória e lugares (28/12)

- **Abrir só na hora:** vale agora para toda gravação de 1,5 s ou mais, e ela fecha 25 s depois do último uso. Ficam sempre abertos fôlego, voz, rosnado, urso e guincho, porque abrir na hora atrasou de 40 a 190 ms no teste.
- **Medido:** perto de 60 MB num lugar só (eram 78; o som antigo, 256). Pulando por teletransporte entre quatro biomas em sequência chega a 106 e volta a 63 depois de 20 s parado. A meta é 60.
- **Oito lugares aprovados por Felipe em 28/12.** Antes e depois em [`previas/som`](../previas/som): `lugar-aurelia`, `lugar-nevoeiro`, `lugar-salmoura`, `lugar-ferrugal`, `lugar-deserto`, `lugar-neve`, `lugar-mata`, `lugar-brejo`. Mesmo ponto, mesma câmera e mesmo vento; metade parado, metade andando. Primeiro o antigo, um segundo de silêncio, depois o novo. Ambiente novo entre −25 e −30 dB, sem erro em nenhum.

## Música calma e vento novo (28/12, noite)

Felipe: "sumiu a música ambiente que iniciava calma e sumia sem ser notada? o som do vento está cansativo, repetitivo e previsível".

- **Música.** Tinha sido desligada no mesmo dia, em `da2f2f5d`, quando entrou a música rara. Voltou só a parte calma: uma peça por vez, 11 s para entrar e quase 15 s para sair, com 150 a 330 s de intervalo. Perigo por perto a cala em 2,5 s. Nunca toca junto com a música rara. No console: `musica mundo` começa já, `musica para` cala.
- **Vento.** No campo e na neve era uma gravação só, de 16 s, em volta contínua. Agora são sopros separados: sete gravações que já estavam no jogo, escolhidas pelo terreno, sem repetir as três últimas, com trecho, altura, brilho, lado, força e duração próprios. O tempo alterna ao acaso entre parado, brisa e vento. Por baixo fica um fio de ar muito baixo, para a pausa não virar silêncio de máquina. Nada foi baixado.
- **Medido no jogo (70 s):** ambiente entre −55 dB, parado, e −26 dB, nos sopros fortes; música perto de −32 dB, depois baixada em cerca de 2 dB. **Falta Felipe ouvir.**

## Música da luta (31/12)

Pedido de Felipe: "Uma mais dramática para combate". Desde 28/12 a luta não tinha música: as camadas de orquestra saíram e nada entrou no lugar. **Na `main` por ordem de Felipe em 31/12.**

- **Material:** o tambor de pele, o didgeridoo, o saltério de arco e os chocalhos da VCSL (CC0) que já estão em `assets/instrumentos/`, e dois golpes de ferro que já estão em `assets/sons/` (`armaMetalGrave`). Nenhum arquivo novo, nada sintetizado, sem orquestra e sem coro. É montada nota por nota na hora, como a música rara: nunca toca duas vezes igual.
- **Degraus:** todos no dó sustenido grave do didgeridoo, em pulso de três.

| Degrau | Quando | O que se ouve |
|---|---|---|
| 1 cerco | alguém viu você e ainda está longe | sopro grave e um coração de tambor |
| 2 luta | houve golpe, ou o inimigo está a menos de 7 m | tambor a galope, chocalho, sopro que pulsa |
| 3 aperto | três ou mais, um inimigo grande, menos de 35% de vida no meio da briga, ou briga de mais de 28 s | tambores dobrados, viradas e corda de arco |
| 4 chefe | chefe em luta (e dragão, só depois que a luta começa) | três golpes, pausa, três; ferro grave por baixo; corda em quinta. Abaixo de metade da vida do chefe o pulso aperta |

- **Entrada e saída:** entra com uma pancada, cerca de meio segundo depois de o inimigo partir para cima. Sobe em até dois segundos e só desce depois de quatro. Vitória: um golpe no tempo e a corda que some em seis segundos. Fuga: o tambor se afasta em cinco. Morte: corta, e fica só o som da névoa da tela de morte.
- **Fôlego:** uma frase de corda em quatro é só tambor, para luta longa não cansar.
- **Perigo primeiro:** a cada ameaça ela cede 6 dB, como pede a ficha de chefes. Vai pelo canal `tela` da mesa porque o canal `musica` recua 16 dB e ela sumiria a cada golpe.
- **Ambiente:** a música do mundo e a rara continuam se calando sozinhas pela regra de antes (`V8.trilha.luta()`).
- **Volume:** obedece à barra Música das configurações. Console: `combate 1`, `2`, `3`, `chefe`, `raiva`, `venceu`, `fugiu`; `combate nao` desliga e `combate sim` religa.
- **Bancada:** `ferramentas/som/luta/toca.js` roda o módulo fora do jogo e anota cada toque; `mistura.py` transforma em som. Roteiro no jogo: `ferramentas/foto/nuvem/musica-luta.json`.
- **Provado no jogo (nuvem, macOS, 4 a 20 quadros por segundo, campo aberto):** condenado visto de longe (degrau 1), golpes (2), mais três inimigos (3), todos mortos (vitória); chefe de prova até a raiva e a morte; fuga; morte do jogador. Nenhum erro. Com quadro travado por mais de 0,6 s a música pula para o tempo seguinte: aconteceu duas ou três vezes em cada passada, nesse computador lento.
- **Equalizada em 31/12, a pedido de Felipe, por medida e não de ouvido:** cinco filtros na saída (corte abaixo de 46 Hz, menos 7 dB no subgrave, menos 2 dB no meio, mais 4 dB acima de 3,2 kHz), corda mais escura e grave fora do eco. As faixas de 30 a 1.250 Hz ficam a cerca de 5 dB umas das outras. Entre o degrau 1 e o chefe a diferença caiu de 12 para 6 dB.
- **Medido no jogo, na saída, com os golpes e as vozes por cima:** ambiente −40 dB; degrau 1, −26; 2, −23; 3, −20; chefe, −17. A música de chefe sozinha fica perto de −20, pela conta.
- **Trechos gravados no jogo, com os golpes:** [`luta-comum`](../previas/som/luta-comum.m4a) (sobe do degrau 1 ao 3 e vence) e [`luta-de-chefe`](../previas/som/luta-de-chefe.m4a) (a raiva entra perto dos 14 s). Os inimigos morrem por comando, por isso quatro caem quase juntos no fim.
- **Falta:** ouvir no Mac dele; custo por quadro no M1; as lutas com corpo próprio (Cavaleiro, Gundar, Ogro, Mãe do Charco e as outras) foram ligadas pelo estado que cada uma já informa e não foram jogadas com a música.

## Trilhas do lugar (31/12)

Felipe: "sinto falta de mais trilhas de ambiente, discretas mas presentes".

**O que havia.** Uma peça calma de 50 s, a mesma escolha em toda a ilha, e depois 2,5 a 5,5 minutos sem música. As cinco cenas raras cabem só em alguns lugares, com 7 a 14 minutos entre elas; mata, brejo e Vila do Nevoeiro só as têm no escuro ou na névoa. Campo, costa, lago, Aldermere, Aurelia, Ferrugal, Salmoura, Leonathar, Morkberath, Anathelion e Lumia não tinham nada próprio. Leonathar, Morkberath e Anathelion não tinham nem som de fundo.

**O que entrou.** Nada foi baixado nem sintetizado.

| Parte | Como é | Origem |
|---|---|---|
| Trilhas do lugar | uma frase para cada um de vinte lugares, tocada nota por nota | os 28 toques de `assets/instrumentos/` (VCSL, CC0, aprovados em 28/12) |
| Hora do dia | manhã: flauta sozinha; dia: corda pergunta, flauta responde; tarde: a frase ao contrário, mais lenta; noite: grave e espaçada | a mesma |
| Sons soltos | um por vez, a cada 25 a 70 s, conforme a terra e a hora: coruja, tronco que range, bolha, pedra, areia, margem | gravações CC0 que já estavam em `assets/sons/`. A coruja nunca tinha sido tocada |
| Três cidades | Leonathar: água dos banhos, madeira. Morkberath: moinhos que rangem, gota na cisterna, sino às 6, 12 e 18. Anathelion: corrente do porto, cisterna, banhos, pedra rolando do vulcão. Vento de fresta nas três | a mesma |
| Grilo | cala em neve, areia e cinza | a mesma |

- **Lugares:** campo, mata, brejo, gelo, areia, cinza, costa, lago, Aldermere, Vila do Nevoeiro, Aurelia, Ferrugal, Ukhumar, Derradeira, Salmoura, Hrafnvik, Leonathar, Morkberath, Anathelion e Lumia.
- **Quando:** 75 a 150 s depois da música anterior, 100 a 190 à noite. Chegar a uma cidade ou virar a hora adianta a trilha, nunca a menos de um minuto da anterior. Uma música por vez; o perigo cala em um segundo e meio.
- **Quanto:** numa hora simulada de calma com os três relógios do jogo, a música sobe de 18% para perto de 45% do tempo, e o maior silêncio desce de uns 5 minutos para uns 2,5 (`node ferramentas/som/horas.js campo`).
- **Volume:** cada par de lugar e hora foi medido e igualado 1,5 dB abaixo da média das cenas raras; à noite, mais 1 dB abaixo (`ferramentas/som/trilhas.js`).
- **Ciclo de 90 minutos (PR #37):** as horas são lidas do relógio do jogo, que os dois ciclos usam. Funciona antes e depois dele.
- **Comparar:** `?trilhas=antes` devolve o de antes. No console: `musica lugar`, `musica lugar aurelia noite`, `musica para`.
- **Trechos:** [`previas/som/trilhas`](../previas/som/trilhas), até 10 dB acima do jogo para dar para ouvir.
- **Falta Felipe ouvir.** Escolhido por nota e por medida, não de ouvido.
