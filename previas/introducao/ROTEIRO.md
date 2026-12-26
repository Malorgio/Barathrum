# Introdução: roteiro e quadros

Prévia, fase 1. **Nada disto está no jogo.** Espera o sim de Felipe. Quadros em 2560×1600, a tela do MacBook Air M1, em `imagens/`; os `r9-*` e `r10-*` saem do filme, em 1920×1200.

**Segunda rodada, 24/12/2026.** Felipe pediu: estúdio do zero; lamparina com o olho do dragão entalhada no material do logo, em fundo preto com névoa; nome queimando em brasa; câmera, nome e menu novos; ouvir som. Quadros novos com `r2-`. Os `3a`, `3b`, `4a`, `4b` e `5` são da primeira rodada e não valem mais.

**Terceira rodada, 24/12/2026.** Escolhidos por Felipe: marca de ferreiro, abertura da praia e um desenho novo de heráldica, enviado por Felipe (`heraldica-aprovada.jpg`), com o pedido de fazê-lo na linguagem do logo. O resultado é `r3-heraldica` e espera o sim.

**Quarta rodada, 24/12/2026.** Felipe pediu a heráldica na mesma cor e material do logo, e a marca de ferreiro também entrou no ajuste. As cores do ferro e da brasa foram medidas em `original-brasa.jpg` e aplicadas às duas peças: `r4-heraldica` e `r4-estudio-marca`. O vídeo passou a ter o índice no começo e arquivo menor, porque não tocou direito para Felipe.

**Quinta rodada, 24/12/2026.** Felipe ainda não aprovou a `r4-heraldica`. A `r5-heraldica` segue regras lidas no logo: ferro cinza de grão miúdo, quina fina clara, vãos pretos, poucas rachas retas e brasa só nelas e na borda de baixo. `r5-comparacao-logo` mostra as duas peças juntas. O vídeo 4 ainda usa a `r4`.

**Aprovada por Felipe em 24/12/2026: `r5-heraldica`.** O mesmo ferro passa à marca de ferreiro, em `r6-estudio-marca`, que espera o sim.

**Sétima rodada, 24/12/2026.** O estúdio passa a se chamar **Malorgio Games**, com o logo enviado por Felipe (`malorgio-games.webp`). A heráldica aprovada é o próprio arquivo enviado (`heraldica-aprovada.jpg`), em ferro frio e olho claro. Os dois entram sem mudança de cor, forma ou proporção, sobre preto puro com fagulhas de forja atrás, sem névoa. Quadros: `r7-malorgio-games` e `r7-heraldica`; página: `cartela.html?peca=games` ou `heraldica`. As versões em ferro e brasa (`r3` a `r6`) saem.

**Oitava rodada, 24/12/2026.** Felipe pediu música marcial de orquestra e autorizou baixar 18 gravações da Universidade de Iowa, só para a prévia. A imagem segue os compassos: 100 batidas por minuto, compasso de 2,4 s. Quadros `r8-*`.

**Nona rodada, 24/12/2026.** Felipe achou a música "procedural" e os instrumentos "lo-fi", e a pediu mais pesada. Pediu também fagulhas novas em Malorgio Games, o logo Barathrum no lugar da heráldica, o metal esquentando até ficar incandescente na última tela e as luzes do lago agindo no logo. Autorizou baixar 189 gravações da VSCO 2 Community Edition. Quadros `r9-*`.

**Décima rodada, 24/12/2026.** Felipe aprovou a marcha e gostou da imagem ("ficou muito bom"). Pediu três coisas: o logo esfriar por completo e repousar frio com as cores do lago; a música acabar num laço ambiente, para contemplar o lago; e tirar a pedra da frente do lago. Quadros `r10-*`.

**Prévia completa, 24/12/2026. Vale esta.** Felipe aprovou a introdução da décima rodada ("Aprovada"). Agora ela roda como no jogo, num aplicativo à parte. Nada entrou no jogo: falta o sim de Felipe para isso. Quadros `r11-*`.

## Prévia completa

`filme/Introducao Barathrum.app` (fora do commit; `app/monta.sh` monta) abre `index.html` em tela cheia. A primeira tela só existe na prévia e oferece: primeira vez, já vista, só tambor e sem música. Esc volta para ela.

- **Imagem:** dois vídeos de 2560×1600. A introdução tem 37,25 s (36 MB) e o lago, em laço, 40 s (24 MB). O logo está gravado neles; o menu é texto vivo.
- **Música:** um arquivo de 2,5 MB, com o laço de 57,6 s dentro. Só tambor: 1,3 MB. Água e vento do lago ficam por baixo.
- **Menu:** setas, Enter, mouse, toque e controle. Mouse parado não rouba o foco. Foco soa como pedra curta; confirmar, como tambor abafado.
- **Continuar, Novo jogo e Sair:** a imagem se desfaz em pedra, com um tambor final. Os dois primeiros abrem a prévia do lago; Sair volta à primeira tela.
- **Comandos, Configurações e Quem fez:** aqui só soam. No jogo, abrem as telas que já existem.

Medido no Mac M1 de Felipe, sem captura de tela junto:

| Trecho | Resultado |
|---|---|
| 0 a 14 s, tela cheia | 717 quadros, nenhum acima de 25 ms, vídeo sem perda |
| 12,5 a 37 s e entrada do lago, janela de 960×600 | 1.607 quadros, nenhum acima de 25 ms, vídeo sem perda |
| Menu e volta do laço do lago, tela cheia | 359 quadros, pior 17,6 ms, vídeo sem perda |
| Pular até o lago cheio | 0,53 s |
| Som em relação à imagem | até 5 ms |

Uma passada anterior, inteira e em tela cheia, perdeu 9 de 894 quadros do vídeo e teve uma pausa de 482 ms. Eu capturava a tela durante ela; é a causa provável, mas a passada inteira em tela cheia não foi repetida sem captura.

Não medido: celular de verdade (só a disposição em 844×390), controle na mão, e o tempo de abertura dentro do jogo. A prévia do lago levou 12,5 s para carregar depois da pedra; é o peso dela, não o do jogo.

## No jogo

Ligada ao jogo e enviada à `main` em 24/12/2026, com a ordem de Felipe. O aplicativo instalado não mudou.

- **Código:** `src/telas/intro.js`, incluído pelo `build.py` em `src/telas/carga.html`. O menu está em `src/v8/89k-titulo.js`.
- **Ordem:** a introdução nasce primeiro; os dados e o código do jogo entram enquanto ela toca. A música manda no tempo e o vídeo a acompanha.
- **Quando passa:** inteira na primeira abertura; depois, qualquer tecla, clique ou botão pula. Voltar ao título, recarregar ou pedir menos movimento ao Mac leva direto ao lago.
- **Se o jogo ainda não montou ao pular:** o lago e o nome ficam na tela e o menu entra quando puder responder.
- **Comandos, Configurações, Quem fez e criação:** o logo sai de trás do texto; ali entra uma foto do mesmo céu.
- **Continuar, Novo jogo (depois da criação) e Sair:** passagem de pedra. Sair só existe no aplicativo.
- **Volume:** segue o das Configurações.
- **Som de foco:** na prévia era o granito de Iowa, autorizado só para ela. No jogo é um golpe de picareta na rocha, CC0, que o jogo já tinha.

Medido em 24/12 no M1, em cópia separada, com outra conversa usando o Mac. São tempos para comparar entre si, não os de um Mac livre:

| Montagem do jogo | Segundos, em rodízio |
|---|---|
| Versão de antes | 25,7 · 39,0 · 24,8 |
| Com a introdução, primeira vez | 30,1 · 22,2 |
| Com a introdução, pulando | 25,1 · 20,2 |

A variação de uma passada para outra é maior que a diferença entre as versões: não há piora que se consiga medir. A introdução começa entre 0,7 e 1,6 s, e o som ficou a no máximo 4 ms da imagem. Falta medir com o Mac livre, conferir controle e mouse na mão, e ouvir no jogo.

Conferido: primeira vez, pular, menu, Comandos, Configurações, Quem fez, criação, Novo jogo, salvar, voltar ao título, Continuar e Sair.

## Rodada 15, em prévia (24/12/2026): logo vivo na sequência inteira

**Logo frio nítido aprovado por Felipe em 24/12.** Felipe viu a prévia em movimento e escolheu **sem a heráldica**. No jogo desde 24/12, na `main` por ordem dele: `src/telas/logo.js`.

- **Vídeos sem logo:** `filme/r15/` (fora do commit), mesmos tempos e câmera. O logo é desenhado por cima (`logo-vivo.js` + `metal-r14.js`), do tamanho do vídeo na tela, com o mesmo corte.
- **Luz do lago:** `luz-do-lago.jpg`, 62 miniaturas, uma por segundo. Serve ao jogo, que não pode ler o vídeo.
- **Pular:** o logo quente se apaga onde está e volta frio no lugar do menu.
- **Heráldica, opcional** (`cartela-dupla.html`): entra na segunda martelada, aos 3,6 s. Duração e música não mudam; Malorgio Games fica 2,4 s em vez de 4,8 s. **Recusada por Felipe em 24/12; fica só na prévia.**
- **Custo do logo:** 5,8 ms quente e 4,0 ms frio por quadro, em 2560×1600.

## Rodada 14, em prévia (24/12/2026): logo frio nítido e heráldica nova

**Logo aprovado; heráldica fora da introdução (rodada 15).**

- **Logo frio** (`metal-r14.js`, `barathrum.html?cam=hoje&menu=linha&nitido`): desenhado na hora, na resolução da tela, com o ferro de 23/12 (`89ka-brasa.js`, antes de `1f50806`). A brasa é a aprovada. Causas da perda: vídeo comprimido, arte de cerca de 1.010 px mostrada em 1.843, e ferro mais escuro que o antigo. Comparação: `imagens/r14-logo-antes-depois.jpg`.
- **Heráldica** (`heraldica-nova.html`, `heraldica-nova.webp`): arquivo de Felipe sem alteração, 100% dos pontos iguais na conferência. Falta decidir o lugar.
- **Falta, se aprovado:** vídeo do lago e da introdução sem logo, emenda sem pulo, luz do lago por tabela (a página aberta do disco não lê o vídeo) e medida de fluidez.

## Segundo a segundo

| Tempo | Imagem | Música |
|---|---|---|
| 0,0 a 1,2 s | Preto absoluto | Silêncio |
| 1,2 s | Primeira martelada: leque de fagulhas, Malorgio Games surge | Bumbo, tambores, tímpano, gongo e trombones |
| 3,6 s | Segunda martelada, do outro lado | Golpe e mi bemol nos trombones |
| 6,2 s | Barathrum surge, ferro frio no preto | Nasce a marcha das cordas |
| 8,4 s | Martelada: as rachas começam a acender | Trompas dizem o tema |
| 10,8 s | Martelada: vermelho nas rachas e na base das letras | A marcha cresce |
| 13,2 a 15,6 s | O lago abre, o logo sobe e passa a laranja | Virada: rufo de tímpano, caixa, prato, metais crescendo |
| 15,6 s | Última martelada: o metal fica incandescente | Tema inteiro, orquestra cheia, oito compassos |
| 17,2 a 18,2 s | O menu entra | O tema segue |
| 19,2 a 34,8 s | O metal esfria: laranja, vermelho, e por último só as rachas de baixo | O tema chega ao fim |
| 34,8 s | O último vermelho já se foi; o logo está frio | Última batida |
| 37,2 s em diante | Repouso: ferro frio com a luz do lago, menu parado | Música ambiente, em laço de 57,6 s |

## O metal e a luz

`metal.js` desenha o logo com os arquivos do jogo (`brasa.png` e `branco.svg`): forma e proporção não mudam, só o calor e a luz.

- **Calor:** começa nas rachas e embaixo, sobe pelas letras e mancha, do vermelho ao laranja e ao amarelo. Cada martelada sobe um degrau.
- **Lago no logo:** o quadro do lago, desfocado, é o que o ferro reflete. O céu esfria os chanfros de cima e a fogueira da ruína tremula nas letras do lado dela.
- **Repouso:** o céu clareia as quinas de cima, a água treme nas faces de baixo e a fogueira aquece as letras da direita. As cores do lago se separam de leve no metal, como numa refração.
- **Logo no lago:** o brilho tinge a névoa em volta e deixa um reflexo na água.
- **Fagulhas (`fagulhas.js`):** saem de um ponto, em riscos curvos que pesam, esfriam e às vezes estouram. Passam por trás do Malorgio Games.

**A pedra de nome** (`pedraNome`, em `previas/lago-da-revelacao/cena.js`) está escondida só na introdução. A prévia do lago continua com ela, porque pertence a outra frente. Ao gravar de novo o vídeo do lago para o jogo, ela não deve aparecer.

A heráldica saiu da sequência; `heraldica-aprovada.jpg` continua guardada.

## Música da prévia

`musica.html` monta a marcha com 189 gravações da [VSCO 2 Community Edition](https://github.com/sgossner/VSCO-2-CE), CC0: naipes de violinos, violas e violoncelos, contrabaixo, trompa, trombone, trompete, tuba, tímpano, bumbo, tambores, caixa, pratos e gongo. Nenhum timbre é sintetizado.

- **Laço do lago:** doze acordes longos, sem batida. A trompa lembra o tema mais lento e as violas respondem. O começo de cada volta já traz a cauda da anterior; na medida, as duas voltas são iguais no ponto de emenda.
- **O tambor agora é tambor:** bumbo, tambores e tímpano gravados, os tambores em rotação um pouco mais baixa.
- **Menos máquina:** arcos curtos de verdade, gravações alternadas nas repetições, entrada e força variando a cada nota. Quase toda nota sai de uma gravação a no máximo três semitons.
- **Ainda é montagem:** os músicos não tocaram esta peça. Não há coro.
- As gravações ficam em `filme/vsco/`, fora do commit. CC0 permite uso no jogo; o crédito entra em `docs/CREDITOS.md` se ela for aprovada.
- Afinação e volume foram medidos; quem fez não pode escutar.

## Pular

- Na primeira vez, a sequência passa inteira. Depois, qualquer tecla, clique ou botão do controle pula tudo.
- A imagem vai ao lago em 0,53 s, medido na prévia. A música não corta: cruza para o trecho do lago com um tambor.
- Se o jogo ainda estiver montando, aparecem o lago e o nome, e o menu entra quando puder responder, como hoje.

## Tempo de abertura

O menu espera a música chegar a ele (17,2 s) e o jogo montar, o que vier por último. Com o Mac livre o jogo monta em 11 a 12 s (medida de 22/12), então na primeira vez o menu deve vir perto dos 18 s, uns 6 s depois de antes. Pulando, vem quando o jogo monta, como antes.

## O tema

Três notas: **ré, mi bemol, lá grave**. Sobe meio tom e afunda. Ritmo do tambor: longa, curta, longa, e uma pausa maior que as três juntas.

| Forma | Como soa |
|---|---|
| Só tambor (logo) | O ritmo, sem nota |
| Completa (Barathrum e abertura) | Corda e metal grave nas três notas, coro baixo sustentando o ré |
| Quebrada (morte) | As duas primeiras notas, lentas; a terceira não vem |

## Imagens da segunda rodada

- **Estúdio, `r2-estudio-marca` (escolhido por Felipe em 24/12/2026):** marca de ferreiro. O nome nasce de duas marteladas numa barra de ferro, em brasa, e esfria. Letra própria, só de golpes retos.
- **Estúdio, `r2-estudio-porta` (não escolhido):** porta de fortaleza. O nome é vazado na cinta de ferro e a luz do fogo de dentro passa por ele. Mesma letra.
- **Heráldica, `r3-heraldica`:** o desenho aprovado, com forma e proporção tiradas do próprio arquivo. Muda só o material: ferro do logo, rachas retas, brasa embaixo e olho em fogo. O arquivo enviado fica intacto.
- **Lamparina anterior, `r2-heraldica-lamparina` (substituída):** redesenho em ferro rachado do símbolo do ícone aprovado, a pedido de Felipe. O arquivo do ícone não mudou. A referência de abertura serve só de estrutura: símbolo sobre preto e névoa.
- **Nome Barathrum:** mesmos arquivos e mesma letra. A animação do jogo já era a versão mais nova; a cor e a força da brasa subiram só na prévia, para chegar ao arquivo original (`original-brasa.jpg`). No jogo, isso muda números em `src/v8/89ka-brasa.js`.
- **Abertura A, `r2-abertura-praia` (escolhida):** a vista de hoje, virada um pouco à esquerda para a torre sair de trás do nome; menu em linha, embaixo.
- **Abertura B, `r2-abertura-pier` (não escolhida):** da ponta do píer; menu em coluna sobre a água. O foco volta a ser a faixa de luz aprovada.
- As duas pedem gravar de novo o vídeo do lago.

## Filme de prova

`filme/introducao-prova-9.mp4`, 110 s em 1920×1200, 24 quadros por segundo, montado quadro a quadro: mostra tempo e movimento, não mede fluidez. O laço recomeça aos 94,8 s, para se ouvir a emenda. O laço sozinho está em `filme/musica-lago-laco.m4a`. A pasta `filme/` não entra no commit.

## Som: o que há e o que falta

Quem fez esta prévia não grava instrumento. Som calculado não será apresentado como gravação.

**Coleção da Universidade de Iowa** ([página](https://theremin.music.uiowa.edu/MIS.html)): notas soltas tocadas por músicos, em câmara sem eco. O site diz que podem ser usadas em qualquer projeto, sem restrição; não é uma licença CC0 nem CC BY. Usada só na oitava rodada; 18 arquivos, 36,8 MB:

| Som | Notas | Tamanho |
|---|---|---|
| Violoncelo, arco | ré2, mi♭2, lá2 | 4,5 MB |
| Contrabaixo, arco | ré1, mi♭1, lá1 | 3,4 MB |
| Trombone baixo | lá1, ré2, mi♭2 | 2,0 MB |
| Trompa | lá2, ré3, mi♭3 | 2,3 MB |
| Tuba | ré1, lá1 | 1,0 MB |
| Tantã de 40 polegadas, batido e com arco | | 23,3 MB |
| Blocos de granito (foco do menu) | dois | 0,3 MB |

**Coro:** [ensaio de coro masculino na catedral de Vannes](https://freesound.org/s/657761/), de kevp888, CC BY 4.0, 46 s, 12,8 MB. Serve de referência; para o jogo, falta saber que obra cantam e se o coro autorizou.

**Tambor de guerra:** a prévia usa bumbo, tambores e tímpano da VSCO 2 CE. O pacote "Big drums" do Freesound (608674) foi recusado: é feito de ruído branco.

**Recomendado:** um percussionista e um coro pequeno de vozes graves gravam as partes principais, com partitura e guia feitas aqui; a montagem da VSCO serve de guia. É o caminho que atende ao tambor de sala real e ao coro de vozes reais.

## Desempenho

Há quadros parados e um filme montado quadro a quadro. Fluidez **não medida**. Um quadro do relevo em 2560×1600 levou cerca de 0,28 s para desenhar: mais um motivo para ir como vídeo.

## Refazer

`python3 previas/lago-da-revelacao/servidor.py 8797`, na raiz, e abrir `previas/introducao/cartela.html?peca=games` (ou `heraldica`; desenha por `window.instante(segundos)`) e `abertura.html?cam=hoje&menu=linha` num navegador com WebGL.

## Menu principal novo (26/12/2026): à espera do sim de Felipe

Já é o menu da branch `introducao/previa`; fora da main. Folha de fotos: `imagens/menu-principal.jpg`.

- **Árvore:** Continuar, Novo Jogo, Carregar, Opções, Sair. Sem save, só Novo Jogo, Opções e Sair. Carregar só com mais de um personagem.
- **Continuar:** nome, lugar, dia e tempo jogado em linha pequena. Em save antigo o tempo conta daqui em diante.
- **Novo Jogo com save:** pergunta em texto; a vida anterior fica guardada em Carregar. Desistir da criação devolve a vida de antes.
- **Opções:** Vídeo, Áudio, Controles, Acessibilidade. No pé, em letra pequena: Quem fez (as licenças exigem) e copiar ou trazer o save.
- **Transição:** a névoa do lago fecha, entra a tela de carga com lugar e texto curto, e o mundo abre. Substitui a passagem de pedra descrita acima.
- **Sons:** foco em pedra, confirmação em ferro de bigorna. Gravações que o jogo já tinha.
- **Personagens guardados:** `src/v8/89ja-personagens.js`. O save em uso continua em `barathrum-save-v1`, no mesmo formato.

Conferido em cópia, com perfil separado: save antigo, dois personagens, troca, criação completa, desistência e save trazido de fora. Falta: controle, ouvir os sons, morte e volta. Novo Jogo abre em Aldermere até existir a cena nova do Afogado.
