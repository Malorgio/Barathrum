# As cidades da província e Aldermere

20/12/2026. As fases 1 e 2 e Salmoura estão no jogo; em Salmoura, a capela e as dezesseis casas têm interior. Planta: `previas/27-planta-vila-da-neblina.jpg`.

A arte conceitual e a planta baixa citadas no pedido não chegaram a esta conversa. A planta foi feita só com o texto do pedido, `MAPA-COLOSSAL.md` e o relevo do jogo. Se as imagens chegarem, elas mandam.

## Terreno e estradas

| Lugar | Estrada | Chão hoje |
|---|---|---|
| Salmoura, sul, 2,6 km | pronta; inclinação típica 1%, a pior 17% | pronto; margem rasa de uns 25 m de largura, depois cai a 11 m de fundo |
| Ferrugal, noroeste, 2,9 km | pronta | pronta: terraços, gente, interiores, galeria e chefe |
| Aurelia, nordeste, 3,0 km | pronta | pronta: cidade murada, gente, Basílica de Aurelia por dentro, porão e chefe |
| Derradeira, oeste, 3,3 km | pronta | Fenda, Charneca, a cidade no morro, a gente, a cripta e o Ambrósio |
| Ukhumar, sudeste, 3,2 km | pronta | Boca do Vento, Terra das Pedras em Pé, a mesa dos rostos, a gente, a quinta cabeça e o rosto sem dono |

| Vila | Medida |
|---|---|
| Inclinação até 42 m do centro (anel de hoje) | típica 5%, trechos de 26% |
| Inclinação até 60 m (anel novo) | típica 11%, trechos de 30% |
| Casas com mais de 0,5 m de desnível entre os cantos | 6 de 15; a pior, 1,96 m |

**O que isso decide**
- Antes de qualquer estrada nova, os interiores saem do plano do mundo, com conversão dos saves.
- Na borda da vila, casa em terreno inclinado precisa de base de pedra em degraus.
- As palafitas de Salmoura cabem na faixa rasa; o píer comprido precisa de estaca funda.

## A vila nova

- **Centro:** a praça do mercado recebe seis ruas: cinco estradas e a da igreja. O poço fica nela, sobre a câmara megalítica.
- **Três camadas:** arco enterrado, rosto gasto e pedras; muros e três torres quebradas; casas de enxaimel por cima.
- **30 construções:** 14 existentes, refeitas no padrão da casa da viúva, e 16 novas.
- **Medo e preço:** sobrado e sineiro perto do sino; casa de borda, curtume e coveiro longe.
- **Borda:** anel de sinos passa de 42 m para perto de 60 m, com portão em cada estrada.

Nomes e ofícios de moradores já existentes foram mantidos. Moradia de quem hoje não tem casa é proposta.

## Limites

| Item | Limite |
|---|---|
| FPS no M1 | 30 sustentados, em dia de mercado |
| Casas com interior carregado ao mesmo tempo | 1 |
| Moradores completos à vista | 12; o resto simplificado |
| Construção | peças repetidas; versão distante em um só objeto |

## Ordem e estado

| Fase | Estado |
|---|---:|
| 1. Terreno, estradas e planta | 100% |
| 2. Nova vila: praça, ruas, borda e casas | 100% por fora; 15 das 16 casas novas por dentro |
| 6. Salmoura | 98%: cidade, catorze moradores (duas crianças), bancas, barco, capela e as dezesseis casas por dentro; falta o farol forte de longe e a chefe da capela |
| 3. Ferrugal | estrada e exterior prontos |
| 4, 5 e 7. Aurelia, Derradeira, Ukhumar | prontas |
| 8. Interiores, gente, rotina, noite | casas de morador abertas nas quatro cidades (19), além dos prédios da história; noite e névoa por cidade |
| 9. Economia e caravana | caravana da estrada velha entre a vila e Salmoura no código (`85d-caravana.js`), sem teste no jogo |
| 10. Auditoria, travessia, desempenho | 0% |

## Resultado da fase 2

- 30 casas por ofício, com a da viúva, e 3 abandonadas fora do anel; 6 portões; anel de sinos perto de 60 m.
- Seis portões passáveis: dentro é seguro, fora não é. Nenhum inimigo nasceu dentro do anel.
- Caminhada real pelo teclado, da estrada sul até a rua da vila, sem travar no portão.
- Rotinas, em 2 observações: 27 e 42 rotas, 1 e 3 presos, 3 falhas em cada. Dois pontos apertados já existiam: (23,-2) e (3,34).
- Save: guarda, recarrega e mantém o lugar, sem erro.

FPS no MacBook Air M1, janela de 1280 × 765, última medição, com outro processo do sistema em uso:

| Lugar | FPS médio |
|---|---:|
| Praça, 11h | 28,2 |
| Mercado, 12h30 | 31,5 |
| Igreja, 11h | 40,1 |
| Portão sul | 34,9 |
| Praça, 21h | 34,8 |
| Tempestade, 20h | 34,0 |
| Mata | 33,0 |

A resolução se ajusta sozinha nesses números. **A meta de 30 sustentados ainda não foi provada na praça de dia.** Em teste alternado na mesma sessão, a praça fez 17 a 23 FPS na versão anterior e 29 a 30 nesta.

## A vila por dentro (20/12/2026)

- **Escala**: as 16 casas novas cresceram 20% na planta e no pé-direito (teto de 2,9 a 3,7 m). Nenhuma encosta em outra casa nem em rua. A do sineiro andou 1 m para longe da cerca do moleiro, que já raspava nela.
- **Quinze casas abrem** (`88f-vila-dentro.js`): padaria, sobrado, sineiro, lavadeira, curtume, as duas casas de borda, coveiro, pescador, as duas guaritas, lenhador, aprendizes, cervejaria e ervas. O armazém da caravana fica fechado: é portão de carroça. Cada uma tem os móveis do ofício e uma coisa para olhar ligada a quem mora ali: o pão a mais do Bento, os riscos do sineiro por Beatriz, a camisa do marido da Inês, a pele do urso com o nome do irmão do Nuno, a lista de 309 nomes do Lázaro, o cinto de cortiça do Dinis, o berço na guarita do Mateus, o manto do capitão Heitor, a tábua das cento e quatro marcas do Rui, a tina virada da Aldonça, o caderno da parteira, o sal na soleira e os pregos sobre a cama nas casas de borda, o livro de contas do sobrado e o cordão sem sino dos aprendizes.
- **Porta**: dobradiça que abre de dia e tranca às 21h, como em Salmoura; de dentro, "Destrancar e sair". De longe, sem o interior carregado, a porta aparece fechada. A parede de cal e de pedra agora deixa o vão da porta (vale também para as casas de cal de Salmoura).
- **Chão**: o terreno sob cada casa que abre desce até um palmo abaixo da soleira e volta ao nível em 2,5 m (`16-terreiro.js`). A terra só desce. Assim terra, capim e trigo não atravessam o piso. Um recorte no material do chão foi tentado antes e derrubava o FPS (o `discard` no terreno pesa na GPU do M1); foi descartado.
- **Colisão**: casa que abre vira quatro paredes com o vão da porta; móveis seguram o passo sem empurrar ninguém parede afora; a câmera não sai pelas paredes nem pelo teto.
- **Morador em casa**: quem a rotina recolheu naquela casa aparece no banco quando você entra.
- **Medido no app de teste**: nas 15 casas, entrar pela porta, bater nas paredes, chegar aos cantos e sair; à noite as 15 trancam. Pés a 3 cm do piso dentro das casas. Save dentro de casa volta dentro. O FPS não ficou abaixo da versão anterior em medições alternadas nos mesmos pontos, mas o Mac estava dividido com outras duas cópias do jogo: os números absolutos não valem como medição do M1.
- Prévia: `previas/42-vila-por-dentro.jpg`.

## As casas antigas por dentro (21/12/2026)

- **No lugar, sem tela preta:** as casas do moleiro, do ferreiro e a casa vazia abriam numa sala de 11 × 9 m em outra zona, maior que a casa por fora. Agora abrem como as casas novas: porta com dobradiça que tranca às 21h, parede de dentro, piso de tábua e colisão nos móveis. São marcadas em `15b-casas-antigas.js`, antes do `16-terreiro.js` baixar o chão debaixo delas. Os móveis ficam em `88f-vila-dentro.js` e quem mora nelas em `88fa-casas-antigas-dentro.js`.
- **Casa do moleiro:** sacos de farinha, a mó de mão gasta de um lado só e dois pratos na mesa, o dele frio.
- **Casa do ferreiro:** ferraduras na parede (uma pregada de boca para baixo), pregos, e o catre da filha com os riscos de três em três.
- **Casa vazia:** a mesa posta com migalha de hoje, a cadeira virada para a porta, e um catre morno no meio.
- **Quem mora:** a mulher do moleiro e a filha do ferreiro, que viviam na sala da outra zona, ficam à mesa da própria casa e só aparecem com o interior por perto. O baú de antes virou um achado na prateleira, que só se pega uma vez e fica no save.
- **Testado no app copiado:** nas três casas, entrar pela porta, os pés no piso, parar nas paredes e nos móveis, falar com quem mora, o achado uma vez só, a tranca à noite e o console sem erros. A entrada antiga por tela preta não existe mais para essas três.
- **Taverna e cabana** (`88fb-taverna-cabana.js`): também abrem no lugar e não trancam no sino, porque a taverna recebe quem chega tarde e a cabana é sua.
  - **Taverna:** lareira com panela, balcão com prateleira, três barris, duas mesas com bancos e a cama do canto.
  - **Cabana:** cama, fogãozinho, baú e uma mesa com o risco dos dias.
  - **Ações:** o que se fazia na sala de outra zona (sopa, cama, ouvir os fregueses, fogãozinho e baú) foi levado para o lugar certo de cada casa, com o mesmo efeito.
  - **Gente:** o taverneiro e os três fregueses ficam dentro da casa da vila.
  - **`naZona()`:** o murmúrio, o bardo, as escolhas de conversa e o preparo "na cozinha da taverna" perguntavam se o jogador estava na zona da taverna. Agora perguntam por `naZona()` (no `game-source.html`), que também vale dentro da casa (`V8.dentroDe`).
  - **Testado no app copiado:** nas duas casas, entrar pela porta à noite, pés no piso, as ações dentro, sopa, cama, baú, fogãozinho, o preparo na cozinha só dentro, e console sem erros.
  - **Pendência antiga:** a fala "Falar com o taverneiro" já não aparecia antes desta mudança. O taverneiro Tobias é morador da rotina.
- Prévias: `previas/76-casa-do-ferreiro-por-dentro.jpg`, `previas/77-casa-do-moleiro-por-dentro.jpg`, `previas/78-taverna-por-dentro.jpg` e `previas/79-cabana-por-dentro.jpg`.

## Rotina

- Medido em janelas de 35 s às 7h30 e às 17h30. Versão anterior: 1 preso às 7h30 (Abel) e 5 às 17h30 (Aldonça na fogueira). Com as casas maiores e ainda sem a correção: 1 preso e 4 rotas falhas às 7h30 e 6 presos às 17h30 (a Zulmira entrou na lista, presa na ponta de uma cerca). Depois da correção: 0 presos e 0 falhas nas duas janelas.
- Causa principal, antiga: um ponto exatamente em cima da linha de uma cerca não era empurrado para lado nenhum. Como a grade do mapa de passagem cai sobre cercas em coordenada inteira, o mapa via um corredor livre em cima da cerca. Agora quem está sobre a linha sai para um dos lados.
- Posto que caiu dentro de uma casa aumentada (o do Brás, dentro da padaria) vai para fora da parede mais próxima.
- **Observação de um dia inteiro (21/12/2026):** uma janela de 25 s por hora, das 5h às 23h, com o jogador na vila.
  - **Antes da correção:** 49 rotas falhas. Quase todas vinham de apelidos repetidos entre as cidades.
  - **Apelidos repetidos:** a vila e as cidades gravam no mesmo `V8.GENTE` e no mesmo `V8.corpoDe`. Por isso, Inês, Cosme e Berta de Derradeira, e Vasco e Tobias de Aurelia, sobrescreviam os homônimos da vila, e Lino de Derradeira sobrescrevia o de Salmoura. O morador da vila ganhava a agenda e a descrição do outro: a Inês da vila tentava andar até Derradeira, e o taverneiro aparecia como "o homem que dorme do lado de fora".
    - Os moradores das cidades ganharam apelidos únicos: `inespe`, `cosmepa`, `bertalinha`, `linocruz`, `vascocapa` e `tobiasselo`.
    - Cada cidade avisa no console se um apelido repetir no futuro.
  - **Portão do curral:** o mapa de passagem contava o portão fechado como parede, então Jeremias, dentro do curral, não achava rota para fora.
    - O mapa agora conta o portão como passagem.
    - Quem anda pela vila abre o portão ao chegar, e ele fecha sozinho 1,2 s depois que a pessoa passa.
    - Se foi o jogador quem abriu, vale a regra de antes: o portão fecha quando ele se afasta.
  - **Depois:** 0 rotas falhas no dia inteiro e 10 presos momentâneos, de 0 a 2 por hora (alguém parado 1,5 s num posto, na fogueira ou numa ronda), que se soltam sozinhos. Console sem erros.

- **Noite e névoa por cidade (`89h-sistemas.js`, 21/12/2026):** cada cidade tem sua hora de medo, e a névoa fechada adianta essa hora. Depois dela, cada morador segue a agenda da noite: quem tem casa recolhe, e quem é da ronda ou da taverna vai para o posto da noite.
  - **Dois defeitos corrigidos:**
    - A cidade era decidida pela praça onde o jogador estava, que só distinguia Salmoura e vila. Agora é a cidade do próprio morador.
    - A regra trocava o destino a cada 2 s e a rotina desfazia a troca 1 s depois. Agora a regra fica dentro da agenda, que a rotina relê.
  - **Testado no app copiado:**
    - Depois da hora de medo, recolhidos: vila 29 de 39 (o resto tem papel de noite), Ferrugal 10 de 10, Derradeira 8 de 8, Ukhumar 8 de 8, Aurelia 8 de 10 (fica a guarda da noite). Em Salmoura quase todos já recolhem antes, pela própria agenda.
    - Com névoa fechada, Derradeira e Ukhumar recolhem 8 de 8 na hora da névoa, contra 0 com céu limpo.
    - Ao vivo na vila, às 18h36: 2 adultos em casa com céu limpo; 25 em casa e 7 a caminho com névoa. Console sem erros.

## As casas de quem mora, nas cidades (21/12/2026)

- **19 casas abrem** (`88s-cidades-dentro.js`): 6 em Ferrugal, 6 em Aurelia, 3 em Derradeira e 4 em Ukhumar. São as casas dos moradores, além dos prédios da história que já abriam (Casa do Turno, cantina, câmbio, Basílica de Aurelia, Casa de Receber, sineiro, oficina e casa dos presentes).
  - **Marcação:** cada casa é marcada em `16c`, `16e`, `16g` e `16i`. A parede com vão e a luz de dentro vêm do construtor de cada cidade.
  - **Ukhumar:** as quatro casas ganharam o id que o morador procura (`c1` a `c4`), porque antes ele achava a casa pela lista das fechadas.
- **Dentro:** cama no canto do fundo, mesa com banco, baú e prateleira com potes. Os móveis seguram o passo, e a câmera não sai pelas paredes nem pelo teto.
- **Quem mora:** quem a rotina recolheu aparece em casa quando você entra (na cama ou à mesa) e some de novo quando você sai.
- **Quatro defeitos achados no caminho:**
  - **Cortina de Salmoura:** a cortina preta da estrada de Salmoura (`84`) esperava por células que ela nunca constrói, as de Ukhumar e as de fora da faixa dela. Por isso, quem chegasse a Ukhumar ficava com a tela preta para sempre. Agora ela espera só pelas próprias células.
  - **Soco de Ferrugal:** nas casas abertas de Ferrugal, o soco de pedra era um bloco maciço que enchia o chão por dentro até 65 cm, inclusive na Casa do Turno e na cantina. Agora é uma faixa em volta.
  - **Janela da malha de longe:** as cinco estradas dividem a mesma janela que esconde a malha de longe perto do jogador, e a estrada que ficava sem células zerava a janela das outras. Agora só zera a janela quem a definiu por último.
  - **Células falsas:** com o jogador fora da área dela, cada estrada ainda planejava células em volta de (10⁶, 10⁶) e a de Ukhumar as construía, levando a janela para lá. Com isso, a malha de longe atravessava Ferrugal, inclusive as casas. Agora a estrada não planeja nada fora da própria área.
- **Testado no app copiado:**
  - nas 19 casas: entrar pela porta, pé no piso, a cama segura o passo, o morador recolhido aparece às 23h;
  - rotas da porta de cada morador até a praça e de volta: 72 de 72;
  - nas cinco estradas, nas quatro cidades, em Salmoura e na vila: a cortina abre e a janela é da estrada certa;
  - console sem erros.
- **Porta e conversa (21/12/2026):** cada uma das 19 casas ganhou porta de tábua com dobradiça.
  - **Porta:** abre de dia e fecha e tranca no sino da noite, como na vila. Fechada, segura o passo dos dois lados. De dentro, "Destrancar e sair".
  - **Conversa:** o morador em casa usa o mesmo mecanismo da vila (`emCasa`), então dá para falar com ele lá dentro.
  - **Testado no app copiado,** numa casa de cada cidade: de dia entra; à noite a porta segura quem está fora; dentro, a conversa acha o morador e "Destrancar e sair" leva para fora. Console sem erros. Prévia: `previas/84-sete-selos-porta-de-dia.jpg`.
- O FPS não foi medido.
- **Prévias:** `previas/80-ferrugal-casa-por-dentro.jpg`, `81-sete-selos-casa-por-dentro.jpg`, `82-derradeira-casa-por-dentro.jpg` e `83-ukhumar-casa-por-dentro.jpg`.

## Terra arada

- Mancha de 36 por 19 m de sulcos retos, fora do anel, a sudoeste (perto de -58, 69), no lugar mais livre de rua, casa e árvore num leque a sudoeste (`89e-terra-arada.js`). De cima se lê inteira; do chão, como faixa de sulcos entre as árvores. Capim e trigo não nascem nela. "Olhar a terra virada" conta o que ninguém na vila sabe explicar. Prévia: `previas/43-terra-arada.jpg`.

## Salmoura: o que já existe

Prévias: `previas/34-salmoura.jpg` e `previas/35-gente-de-salmoura.jpg`. Código: `src/v8/85-salmoura.js` (planta) e `88c-salmoura.js` (obra).

- 16 casas sobre estacas, praça do mercado sobre a água, farol amarelo que acende e apaga, capela dos afogados, 14 barcos, redes e varais de peixe.
- Doze moradores com nome, segredo, relações e horário (`35b-salmoura-elenco.js` e `85b-salmoura-gente.js`). Andam só sobre as tábuas e se trancam às 21h; o barqueiro continua no píer.
- Quatro bancas. Peixe e sal custam metade; lenha, ferro, comida e erva valem mais que na vila. O diário guarda o preço visto e há quantos dias.
- O barco de Otávio liga o píer ao rio de Aldermere pelo canal velho: 30 cobres, 5 horas, nunca com névoa fechada ou tempestade. No rio, é preciso já ter conversado com ele.
- **Capela dos afogados, por dentro** (`88d-capela.js`, prévia `previas/36-capela-por-dentro.jpg`): o arco cedeu e a tábua que afunda leva até ele. Dentro há passarela sobre a água, bancos boiando, altar com sete velas, nomes riscados nas paredes e pegadas pequenas que só aparecem à noite. A tábua sem nome pede uma escolha: escrever o seu nome, escrever “ninguém” ou quebrá-la. A escolha fica salva, muda o que a Perpétua e o Belmiro pensam de você e vira boato.
- **A que chamam de Acidente, chefe da capela** (`88f-acidente.js`): a primeira do acordo, dada ao lago no ano em que a estrada sumiu, com as 46 tábuas dos afogados nas costas. Sobe da água à noite depois que a tábua sem nome foi decidida, e a abertura muda com o que se escreveu. Três fases: apaga as velas e corre mais (a tocha acende de novo); ler um nome riscado em voz alta tira uma tábua e a faz parar; sem tábuas, a água sobe e só o altar fica seco. Quem sai da capela a deixa afundar. Vencida, dá a tábua do primeiro nome, e o peixe fica caro por 28 dias.
- **Duas casas por dentro** (`88e-salmoura-dentro.js`, prévia `previas/37-casas-de-salmoura.jpg`): a do Belmiro, com a mesa dos catorze barcos e o pote de palitos, e a da Leocádia, com o caderno, a balança, o cofre e a cama atrás da cortina. Têm porta de dobradiça, que abre de dia e tranca às 21h; quem ficar dentro sai pela tranca. A Leocádia passa o dia na mesa e atende ali. Uma luz de vela só, que vai para a casa onde você está. Medido: 60 FPS nas duas, entrando andando pela porta; save dentro volta dentro.
- **Casas de ofício por dentro** (prévia `previas/38-casas-de-oficio.jpg`): o fumeiro do Severo, com a brasa que não apaga e o varal de peixe; a casa do sal da Benedita, com o tacho, os sacos e a raspadeira; a casa no prumo do Celestino, com a bancada e o prumo que cai reto; a casa das velas da Ifigênia, com o varal de sebo e a vela sem nome. Cada uma tem algo para examinar. O interior só é desenhado a menos de 14 m, para não pesar na praça (127 draw calls, contra 163 antes). Medido: 60 FPS no fumeiro às 19h e 58 na casa das velas; entrada a pé testada nas seis casas.
- **As outras dez casas por dentro** (`88e-salmoura-dentro.js`): a da Rosalva e do Zeferino, com a rede que muda de nó no meio; a da Domitila, com dez tigelas, uma pequena, e o caldo que se pode tomar uma vez por dia; a da Perpétua, com as tábuas esperando nome; o estaleiro com o décimo quinto casco; a casa alagada; a das botas na porta; a da mesa posta debaixo de pó; a casa dos devolvidos, com roupa seca em pregos; a das crianças, com os riscos no batente; e a do baú com alga e tranca por dentro. Cada uma tem algo para olhar. O que cada casa é fica em `c.tipo`, em `85-salmoura.js`.
- **Crianças**: Lino Escama, 9 anos, conta os barcos no píer, e Marisa, 7, lê os nomes do mastro com a Perpétua. Moram juntos na casa dos riscos, andam só pelas tábuas, recolhem às 17h30 e ficam em casa com tempestade ou névoa fechada. Têm fala, segredo e laços com a Domitila, a Perpétua e o Otávio. Prévia: `previas/41-criancas-de-salmoura.jpg`.
- **Escala**: as casas cresceram 35% na planta e 25% no pé-direito (de 4,4–7 m para 5,9–9,5 m de largura, e de 2,3–2,8 m para 2,9–3,5 m de altura), porque o corpo mal cabia nos cômodos. Os móveis das seis casas antigas mantêm o tamanho; o que estava a menos de 1 m da parede continua encostado nela e o miolo se espalha. Conferido: nenhuma casa encosta em outra, todas as portas dão para as tábuas e nenhum ponto de rotina caiu dentro de parede.
- **Pés no chão**: em Salmoura o corpo andava 67 cm acima das tábuas. A regra que segura o corpo na água da lagoa da abertura valia para todo o sudoeste do mapa; agora vale só a até 8 m da lagoa. Medido depois: os pés ficam a 3 cm do piso na rua, na praça e dentro das casas, igual à vila.
- **Desempenho** na janela de teste (1280x765): 60 FPS na praça às 10h e dentro da casa do caldo, da casa dos barcos e da casa das crianças, com o 1% mais lento entre 53 e 55. Save dentro da casa volta dentro.
- As portas ainda só respondem por voz.
- **Crianças** (vindas de outra branch): Dico, sobrinho do Severo; Tilde, afilhada da Domitila; e Ivo, sobrinho do Celestino e da Ifigênia. Corpo de criança, como as da vila. De dia trocam de lugar a cada 40 minutos entre sete pontos da praça e do píer, sempre por cima das tábuas; às 18h, com tempestade ou com névoa fechada fora do meio do dia, vão para a porta de casa e entram. Quem bate à porta de noite pode ouvir a criança responder.
- Andado por teclado: rua, píer do farol, ramo da capela e ramo leste. A beira segura o passo, e o farol barra. Os dois ramos de baixo não foram percorridos.
- Save no píer e depois da travessia: volta ao mesmo lugar, com os cobres e os preços anotados.
- Dia inteiro observado em seis horários: às 21h48 todos recolhidos, ninguém na água, 2 reposicionamentos fora da vista.

| Lugar | FPS médio | 1% mais lento |
|---|---:|---:|
| Rua, 11h | 46,8 | 41,7 |
| Praça com as bancas abertas, 10h | 38,9 | 35,0 |
| Fogo da praça, 18h30 | 38,8 | 34,1 |
| Praça, 21h | 52,6 | 46,1 |
| Vista do farol, 15h | 42,1 | 38,0 |
| Praça em tempestade | 48,4 | 41,2 |

Medido com os moradores presentes. Dentro da capela: 35,6 de média às 11h e 33,0 às 22h. Na praça, medições repetidas variaram de 28,8 a 38,9 com o mesmo número de chamadas de desenho; a variação é da máquina, não da capela. Houve um engasgo isolado de cerca de 0,1 s na praça.

De muito longe, o farol ainda brilha pouco à noite; depende da etapa de cor. Ainda falta a chefe da capela.


## Ferrugal

Arquivos: `16b-noroeste.js` (estrada e vale), `16c-ferrugal.js` (planta, colisão, elevador), `84b-estrada-ferrugal.js` (chão em células), `88g-ferrugal.js` (obra).

A estrada sai do portão noroeste, sobe o Colo da Forja em zigue-zague (cinco lances), passa a sela a 119 m e desce 2,9 km pelo Vale da Fuligem. Tem marcos, três sinos de curva, dois abrigos e o Marco da Forja.

A cidade sobe a encosta da Bigorna:

- A praça e cinco terraços de 7 m, cada um seguro por um muro de cantaria com contrafortes.
- Uma escada de 28 degraus por lance sobe pelo meio, entre muretas.
- 25 casas de pedra com telhado de ardósia, chaminé com fumaça e janelas que acendem à noite.
- Na praça ficam a forja (alpendre, fornalha acesa, bigorna, carvão), a Casa do Turno (torre, sino e quadro dos turnos), a cantina e o armazém.
- Um trilho inclinado sobe da praça ao guincho, com um vagonete que vai e volta.
- No terraço de cima, o paredão segura a montanha. A gaiola do elevador sobe 16 m até a laje da galeria velha, onde uma grade fechada leva à próxima fase.

O chão que se vê fica 30 cm abaixo do que se pisa, e o pé de cada muro recua 2,6 m (`V8.ferrugalVis`). Assim, o piso e o muro cobrem o degrau que a malha de 1,7 m não desenha. A névoa profunda recua perto da cidade (`V8.nevoaLonge`, gancho em 12-ar).

Medido no app de teste às 10h30:

| Lugar | FPS | Chamadas de desenho |
|---|---|---|
| Praça | 60 | 75 |
| Terraço 3 | 60 | 67 |
| Laje | 60 | 57 |

Na estrada, um robô a 6,5 m/s fez média de 33 FPS (Salmoura: 37,5).

Testes:

- Muro e mureta seguram.
- O elevador sobe e desce com o jogador.
- Da laje não se cai.
- O pé fica a 3 cm do chão na praça e a 10–22 cm dentro dos degraus.

Gente (`88h-ferrugal-gente.js`): dez moradores com rotina por turno.

- O Mestre do Turno, a Mestra da Forja, o fundidor, o carvoeiro, a cantineira, o do armazém, o do guincho, a afiadora, a viúva do turno vazio e um aprendiz.
- O sino da Casa do Turno bate três vezes às 6h, às 14h e às 22h.
- O fundidor faz o turno da noite e não obedece ao toque de recolher.
- Para andar, usam uma grade de 0,8 m sobre os terraços que só passa onde o degrau tem menos de 60 cm. Assim sobem pela escada e nunca pelo muro.
- Testado: às 7h30 todos estavam no posto. Às 15h24 os que voltam para casa entraram depois de subir a escada.
- Os segredos de todos apontam para a galeria e para os cinco do Turno Perdido.

Por dentro: a Casa do Turno e a cantina abrem. Têm parede de 30 cm com vão de porta e uma lamparina que acende quando você entra.
- Casa do Turno: o quadro dos turnos, onde a sétima fila tem quatro riscos e nenhum corte. A torre do sino ficou atrás da casa, porque o trilho passa na frente.
- Cantina: a mesa comprida e as cinco tigelas à parte, sempre mornas.
- As outras casas ficam fechadas, como em Salmoura.

A galeria que respondeu (`88i-ferrugal-galeria.js`):

- A corrente da grade da laje se quebra e a grade abre.
- Um túnel escorado de 30 m, com os trilhos do vagonete, leva à câmara do quinto turno: cinco bigornas e o quadro com a sétima fila aberta.
- A batida (três, pausa, três) se ouve da cidade e fica mais forte perto da laje.
- A montanha fica inteira por fora; o chão da galeria é só o que se pisa.

O Turno Perdido:

- Ao entrar na câmara, o capataz (820 de vida) e dois mineiros acordam.
- Com metade da vida dele, chegam os outros dois do turno pelo túnel.
- Se você sai da galeria ou morre, eles voltam para as bigornas.
- Vencido o turno, "Riscar o quinto" no quadro da câmara fecha a fila, rende o Giz de osso e muda o que Celina, Agostinho e Brígida lembram.
- O estado fica no save: chefe vencido, quadro riscado e grade aberta.

## Aurelia

### Estrada e chão (fase 1, `16d-nordeste.js` e `84c-estrada-aurelia.js`)

O mesmo molde de Ferrugal, espelhado para o nordeste.

- A rua sai do portão nordeste e sobe em zigue-zague a Garganta, de 12 a 150 m.
- Corta a crista no Passo do Selo, onde fica o marco dos sete círculos, um deles liso.
- Desce o Vale do Pasto, que se abre de 90 m a quase 1,2 km de largura e chega à planície da cidade a 80 m de altura.
- No total são 2,97 km.
- O zigue-zague só se abre para o lado de lá da faixa dos interiores (x 240 a 1140, z −256). A estrada passa a 62 m dela, então os interiores não precisaram mudar de lugar.
- O setor do nordeste vai de 6° a 98°. O Vale do Rio Frio continua por baixo: a malha dele lê o mesmo relevo, e a mata dele sai do leito da estrada.
- Dois abrigos com fogo (do Passo e do Pasto), três sinos de curva e três perigos: a Garganta, o Pasto Sem Dono e os Postos Para Fora.
- Na metade de baixo o pasto tira a mata.

Medido no Mac, com o robô a 6,5 m/s:

| Estrada | Média | Pior 10 s | Mediana |
|---|---|---|---|
| Aurelia | 37,1 | 26,5 | 35,6 |
| Ferrugal | 33 | 23,1 | 31,9 |
| Salmoura | 37,5 | 24,3 | — |

O pé fica a 3 cm da fita da estrada em seis pontos, do m300 ao m2900. O único degrau, de 33% logo depois do Passo, foi alisado em 120 m.

### A cidade (fase 2, `16e-aurelia.js` e `88j-aurelia.js`)

Cidade de planície, murada, num chão plano a 80 m.

- **Muralha:** 150 × 130 m, com ameias e um portão só, o dos Credores, de frente para a estrada.
- **Portão à noite:** fecha das 22h30 às 5h30. Quem bate é anotado no livro da guarda e entra; a dívida fica no save.
- **Banco dos devedores:** fica do lado de fora, com lampião e a tábua dos nomes.
- **Rua dos Credores:** casas de comércio dos dois lados e a canaleta seca no meio, que vai até o chafariz.
- **Praça dos Selos:**
  - O chafariz seco, com sete canaletas e sete bicas de bronze.
  - Seis bancas.
  - Arcadas dos dois lados, com lojas no fundo.
- **Basílica de Aurelia:** três andares e seis discos de bronze sobre a porta. O sétimo é de pedra lisa.
- **Torres de ardósia:**
  - Torre do Sino (30 m): o relógio só tem ponteiro de hora, e o sino bate as horas cheias, ouvido até 900 m.
  - Torre do Cofre (27 m): janelas gradeadas.
- **Armazéns:** três, atrás da Basílica de Aurelia.
- **Casas que abrem:** a Basílica de Aurelia e a casa de câmbio da rua, onde se compram e vendem créditos de Aurelia (89h).
- **Ao todo:** cerca de 60 casas.
- **Estrada:** a fita acaba na porta; dentro, o chão é o lajeado.

Testes no app copiado:

- Muro, casas da rua e casas que abrem seguram o passo.
- O portão barra às 23h e abre depois de bater.
- O piso da praça fica na mesma altura do pé.

FPS medido na mesma sessão, com o Mac mais ocupado que nas medições de antes: Aurelia 30 a 34 (portão, rua, praça, arcada) e Ferrugal 31 a 37. Esconder a cidade inteira não muda o número: o peso é a vila e a mata vistas de longe.

### A gente (fase 3, `88k-aurelia-gente.js`)

Dez moradores, no mesmo formato do elenco da vila.

| Morador | Papel e lugar |
|---|---|
| Eufêmia | a Primeira Cadeira, na Basílica de Aurelia |
| Vasco | o Capitão da Guarda, no portão |
| Bartolomeu | o Sineiro, na Torre do Sino |
| Honório | o Guardião do Cofre, na Torre do Cofre |
| Genoveva | a Cambista, dentro do câmbio |
| Rufino | o Tecelão, numa banca da praça |
| Clarisse | a Vidreira, numa banca da praça |
| Anselmo | o Segurador, na arcada |
| Tobias | o Devedor, varre a canaleta |
| Íris | a Mensageira, a menina dos bilhetes |

- O caminho é uma grade de 0,8 m sobre a cidade, com o portão aberto e um pedaço do lado de fora.
- Quem fica a mais de 140 m dorme parado.
- À noite, o capitão monta guarda do lado de fora do portão e o Tobias dorme no banco dos devedores. Os dois estão em modo de trabalho, que o toque de recolher (77) deixa passar.
- Os segredos de cada um levam ao porão: a cadeira reservada, a cera quente, os nomes que aparecem sozinhos no livro, o relógio que conta para trás e o contrato com o espaço da assinatura em branco.

Teste no app copiado: às 9h36 os dez estão nos postos. Às 23h12 oito estão em casa e os dois da noite estão do lado de fora.

### Por dentro, o porão e o Sétimo Selo (fase 4, `88l-aurelia-porao.js`)

**A Basílica de Aurelia por dentro.** A mesa dos sete tem seis cadeiras e a do sétimo, na cabeceira, coberta de pano cinza. No fundo fica a porta com a sétima fechadura, que tem cera no lugar da chave.

**O porão.** É uma zona própria, como a cripta e a masmorra: 16 m abaixo do chão, em x 1210, z −256, ao lado dos outros interiores. Tem:

- estantes de contratos nas duas paredes compridas;
- a mesa de baixo;
- o relógio que conta para trás;
- o selo de cera na parede do fundo;
- a escada e a placa da pedra.

`floorYAt` conhece a zona nova.

**As duas saídas:**

- **Assinar no lugar do sétimo:** não há luta. Você ganha 40 créditos e perde carma, o chafariz continua seco e a Eufêmia e o Tobias lembram.
- **Quebrar o sétimo selo:** acordam o Sétimo Selo (900 de vida) e dois devedores de capa cinza. Na metade da vida dele chegam mais dois. Se você sobe a escada ou morre, a cera fecha de novo.
  - Vencida a luta, a água volta ao chafariz e às sete canaletas.
  - Muda o que Eufêmia, Tobias e Íris lembram, e a notícia corre.

O estado fica no save: se desceu, se venceu e se assinou.

Teste no app copiado, todo o caminho:

1. Entrar na Basílica de Aurelia e descer.
2. No porão, a parede segura.
3. Quebrar o selo: três inimigos.
4. Na metade da vida do chefe, cinco inimigos.
5. Vencido o chefe, nenhum inimigo.
6. Subir de volta para dentro da Basílica de Aurelia.

## Derradeira

Derradeira é a última parada dos que tentaram sair juntos. Fica num morro baixo na beira da névoa da fronteira e não tem muralha. Mantém o mesmo molde de Aurelia: as contas da estrada ficam em `16f-oeste.js` e o que se vê em `84d-estrada-derradeira.js`; a planta da cidade fica em `16g-derradeira.js` e a obra em `88m-derradeira.js`.

### Onde fica

O oeste já era de Ferrugal (de 262° a 356°), e a estrada de Salmoura passa ao sul de z 150. Por isso:

- Ferrugal passou a começar em 275°.
- Derradeira ocupa a cunha de 232° a 283°. Ela passa 8° de 275° para que as duas não deixem uma fresta.
- A malha de longe de Ferrugal não desenha mais a cunha.

Conferido no app: o chão sobe contínuo de 25 m para 49 m entre 262° e 286°, a 400 m da vila.

### A estrada (fase 1)

A estrada tem 3,3 km e vai pelos trechos abaixo:

1. Sai da rua de Derradeira da vila.
2. Sobe em reta, com uma curva mansa, até a **Fenda**, uma sela larga a 104 m. A crista em volta passa de 170 m.
   - Primeiro tentei um corte estreito, mas o anel da serra de longe é grosso demais para desenhar garganta e ficava flutuando sobre ela.
3. Desce pela **Charneca**, pelada, com urze e árvore morta, até o pé do morro da cidade.

Ao longo do caminho há:

- dois abrigos: o da Fenda e o da Charneca;
- três sinos;
- o **Marco da Fenda**, coberto de nomes riscados;
- três zonas hostis, a última delas «Os Que Voltaram Errados».

Além da cidade, o chão cai para a névoa e não deixa passar.

### A cidade (fase 2)

- **As casas** são cascas de pedra sem teto. Dentro de cada uma alguém ergueu uma casa de madeira, e entre as duas fica um quintal por onde se anda.
- **A igreja** é a única coisa inteira e é maior que a cidade:
  - nave de 56 m com contrafortes, janelas altas, rosácea, bancos e o altar com sete velas;
  - na quina, a torre do sino rachado, com 44 m.
- **O sino** bate o ângelus às 6h, 12h e 18h, com duas notas que não combinam. À meia-noite bate duas vezes sozinho, até alguém resolver o Ambrósio.
- **O adro** tem o cruzeiro.
- **O cemitério** fica ao sul, é maior que a praça e tem 984 covas: pedra para quem ficou, cruz de pau para quem voltou e cruz dupla para quem voltou duas vezes.
- **A Casa de Receber** dá curativo uma vez por dia e troca almas. No altar pede-se a bênção, uma por dia.

### A gente (fase 3, `88n-derradeira-gente.js`)

Oito moradores:

| Morador | Papel |
|---|---|
| Custódia | a porteira |
| Dimas | o sineiro |
| Inês | a que fica de pé |
| Cosme | o coveiro |
| Berta | a costureira |
| Joaquim | voltou duas vezes |
| Matilde | lembra o pacto |
| Lino | conta as cruzes |

Às 6h54 todos vão à missa e ficam de pé na nave, porque governa quem está de pé. Recolhem entre 18h e 19h. Os segredos de cada um levam à cripta.

### A cripta e o Ambrósio (fase 4, `88o-derradeira-cripta.js`)

A cripta dos sineiros fica embaixo da torre. É uma zona própria, em x 1280, z −256. Tem nichos com as cordas e o sino velho caído, e o Ambrósio fica de costas no nicho vazio.

A cidade jurou não decidir por ele; quem vem de fora decide:

- **Recebê-lo:** ele canta a nota certa de pé na missa e senta para sempre. Você ganha carma, e a névoa chega mais perto da cidade.
- **Deitá-lo de vez:** luta. Ele tem 1000 de vida e, na metade, chama dois devolvidos errados. Se você sobe a escada ou morre, ele volta ao nicho.

Nos dois casos o sino para de bater à meia-noite, os moradores lembram e a notícia corre. O resultado fica no save.

### Testes no app copiado

- **Colisões:** a parede da igreja segura, e a porta dela passa. Na casca, o jogador para no quintal, entre a pedra e a madeira.
- **Casa de Receber:** o curativo cura.
- **Moradores:** às 9h30 os oito estão nos postos; às 22h os oito estão recolhidos.
- **Cripta:** testados os dois caminhos.
  - Na luta, o chefe acorda sozinho, chega a três inimigos na metade da vida e a zero quando morre; depois dá para subir de volta.
  - Ao recebê-lo, a outra escolha some.
- **Console:** limpo.

FPS medido no Mac:

| Lugar | FPS |
|---|---|
| Fenda, olhando para a frente | 30 a 40 |
| Fenda, olhando de volta para a vila | 25,6 |
| Cidade | 46 a 60 |

## Ukhumar

O povo que chegou antes da névoa, seguindo as pedras. A cidade fica numa mesa baixa de pedra vermelha, no meio da Terra das Pedras em Pé. Mesmo molde das outras:

- `16h-sudeste.js`: as contas da estrada.
- `84e-estrada-ukhumar.js`: o que se vê da estrada.
- `16i-ukhumar.js`: a planta.
- `88p-ukhumar.js`: a obra.
- `88q-ukhumar-gente.js`: a gente.
- `88r-ukhumar-cabeca.js`: a quinta cabeça.

### Onde fica

A cunha vai de 86° a 160°.

- **Lado do nordeste:** o setor de Aurelia (16d) acaba na linha z 40, que corta entre 91° e 96°, e não em 98°. Por isso Ukhumar começa em 86°, sem fresta.
- **Lado de Salmoura:** ao sul de z 186 a base é o chão de Salmoura (15).
- **Chão perto da estrada:** no chão de Salmoura (z > 215, x < 1075), cada célula fica com a estrada que tem o centro dela (84 e 84e). Antes, as duas desenhavam e o calçamento da Boca aparecia em três faixas.
- **Chão de longe:** a malha de longe de Ukhumar não desenha onde a de Salmoura já desenha.

### A estrada (fase 1)

São 3,2 km:

1. Sai da rua de Ukhumar da vila e sobe em reta até a **Boca do Vento**, uma sela larga a 100 m.
2. Desce para a **Terra das Pedras em Pé**: chão vermelho de trilha, quase sem capim, entre quatro mesas de pedra de topo chato.

No caminho:

- **dois abrigos:** o da Boca e o das Pedras;
- **três sinos:** são da vila, porque a cidade não tem sino;
- **o Primeiro Rosto:** uma laje talhada com as duas mãos do gesto;
- **três zonas hostis:** a última é «Os Sem Rosto».

Atrás da cidade, paredões que não deixam passar. O ar é seco: a névoa perto da mesa é fina, e as cabeças se veem de longe.

### A cidade (fase 2)

No meio da praça fica **o lago dos retratos**: quem tem o rosto talhado não se olha nele.

Em volta há dois anéis com 44 casas. Cada casa é um rosto voltado para o lago:

- a laje de cima é a testa;
- as janelas são os olhos, pintados de cal;
- a porta é a boca.

**As quatro cabeças** das quinas têm 36 m. Olham para fora e têm braseiro no pé.

**A quinta cabeça**, no fundo, é bloco bruto com um olho só e andaime. A entrada é pela boca.

Duas casas abrem:

- **a oficina da escultora;**
- **a casa dos presentes:** primeiro o gesto, depois o presente, depois o preço.

Não há sino: de tempos em tempos o vento assobia nas bocas. A colisão das casas usa caixas giradas, porque elas seguem o anel e não a rua.

### A gente (fase 3)

São oito:

| Nome | Quem é |
|---|---|
| Ixa | a escultora, que governa |
| Tumaq | guarda as cabeças |
| Nayra | mói o pigmento |
| Achu | cuida dos presentes |
| Wila | a retratada, de venda nos olhos |
| Sumi | fala com os rostos |
| Kenu | o aprendiz |
| Yaru | o menino que risca rostos no chão |

Ao nascer do sol ficam em volta do lago, de costas para ele. Recolhem às 21h.

### Dentro da quinta cabeça (fase 4)

Uma sala oca que ninguém cavou. As paredes são rostos começados, de olhos fechados, e no chão está deitado o rosto sem dono. Há duas escolhas:

- **Dar o seu rosto:** a cabeça fica pronta, você ganha três presentes e carma, e o lago não mostra mais você.
- **Quebrar o rosto:** luta contra um chefe de 1050 de vida. Na metade da vida ele chama dois Sem Rosto. Se você sai ou morre, ele deita de novo.

O resultado fica no save.

### Câmbio

O câmbio de Aurelia, de Derradeira e de Ukhumar agora pega o sistema de moedas (89h) na hora do uso. Antes, as cidades carregavam antes do 89h, e o botão de trocar não aparecia.

### Testes no app copiado

- **Estrada e cidade:** carregam com 3.188 m de estrada, 44 casas e 8 moradores. A rampa máxima é 0,285, e o chão encontra a mesa sem degrau.
- **Colisões:** a casa fechada segura o jogador a 5,05 m do centro (a meia profundidade dela é 4,5 m), e o lago também segura.
- **Casa dos presentes:** o gesto libera a compra, que dá 1 presente por 25 cobres.
- **O câmbio** aparece em Aurelia e em Derradeira.
- **Moradores:** às 9h30 os oito estão no posto; às 22h30 os oito estão recolhidos.
- **Quinta cabeça:**
  - entrar funciona;
  - na luta, o chefe acorda e, na metade da vida, a sala chega a 3 inimigos;
  - quando ele morre, sobra 0, e a saída funciona;
  - dar o rosto também funciona, e o save registra.
- **Console:** sem erros.
- **FPS:** a medida comparou as cidades entre si, com o app atrás de outras janelas. Ukhumar mediu de 12,5 a 14,7, Aurelia 12,5, Derradeira 11,8 e a vila 8,6. Falta medir com a janela na frente.

Prévias: 73 (Boca do Vento), 74 (Terra das Pedras em Pé), 75 (praça e lago).
