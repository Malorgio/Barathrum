# Cinco cidades e nova vila

20/12/2026. As fases 1 e 2 e Salmoura estão no jogo; em Salmoura, a capela e seis das dezesseis casas têm interior. Planta: `previas/27-planta-vila-da-neblina.jpg`.

A arte conceitual e a planta baixa citadas no pedido não chegaram a esta conversa. A planta foi feita só com o texto do pedido, `MAPA-COLOSSAL.md` e o relevo do jogo. Se as imagens chegarem, elas mandam.

## Terreno e estradas

| Lugar | Estrada | Chão hoje |
|---|---|---|
| Salmoura, sul, 2,6 km | pronta; inclinação típica 1%, a pior 17% | pronto; margem rasa de uns 25 m de largura, depois cai a 11 m de fundo |
| Ferrugal, noroeste, 2,6 km | falta | serra só de horizonte, sem chão para pisar |
| Sete Selos, nordeste, 3,3 km | falta | idem; a estrada passaria por cima dos interiores, guardados entre x 240 e 1140 |
| Derradeira, oeste, 4 km | falta | idem |
| Ukhumar, sudeste, 4,2 km | falta | idem |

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
| 2. Nova vila: praça, ruas, borda e casas | 100% por fora; interiores na fase 8 |
| 6. Salmoura | 94%: cidade, doze moradores, bancas, barco, capela e seis casas por dentro; faltam dez casas por dentro |
| 3, 4, 5 e 7. Ferrugal, Sete Selos, Derradeira, Ukhumar | 0% |
| 8. Interiores, gente, rotina, noite | 0% nas cidades; regras prontas na vila |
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

Falta: interiores das casas novas e a mancha de terra arada com borda reta a sudoeste, visível só de cima.

## Salmoura: o que já existe

Prévias: `previas/34-salmoura.jpg` e `previas/35-gente-de-salmoura.jpg`. Código: `src/v8/85-salmoura.js` (planta) e `88c-salmoura.js` (obra).

- 16 casas sobre estacas, praça do mercado sobre a água, farol amarelo que acende e apaga, capela dos afogados, 14 barcos, redes e varais de peixe.
- Doze moradores com nome, segredo, relações e horário (`35b-salmoura-elenco.js` e `85b-salmoura-gente.js`). Andam só sobre as tábuas e se trancam às 21h; o barqueiro continua no píer.
- Quatro bancas. Peixe e sal custam metade; lenha, ferro, comida e erva valem mais que na vila. O diário guarda o preço visto e há quantos dias.
- O barco de Otávio liga o píer à lagoa da vila pelo canal velho: 30 cobres, 5 horas, nunca com névoa fechada ou tempestade. Na lagoa, é preciso já ter conversado com ele.
- **Capela dos afogados, por dentro** (`88d-capela.js`, prévia `previas/36-capela-por-dentro.jpg`): o arco cedeu e a tábua que afunda leva até ele. Dentro há passarela sobre a água, bancos boiando, altar com sete velas, nomes riscados nas paredes e pegadas pequenas que só aparecem à noite. A tábua sem nome pede uma escolha: escrever o seu nome, escrever “ninguém” ou quebrá-la. A escolha fica salva, muda o que a Perpétua e o Belmiro pensam de você e vira boato.
- **A que chamam de Acidente, chefe da capela** (`88f-acidente.js`): a primeira do acordo, dada ao lago no ano em que a estrada sumiu, com as 46 tábuas dos afogados nas costas. Sobe da água à noite depois que a tábua sem nome foi decidida, e a abertura muda com o que se escreveu. Três fases: apaga as velas e corre mais (a tocha acende de novo); ler um nome riscado em voz alta tira uma tábua e a faz parar; sem tábuas, a água sobe e só o altar fica seco. Quem sai da capela a deixa afundar. Vencida, dá a tábua do primeiro nome, e o peixe fica caro por 28 dias.
- **Duas casas por dentro** (`88e-salmoura-dentro.js`, prévia `previas/37-casas-de-salmoura.jpg`): a do Belmiro, com a mesa dos catorze barcos e o pote de palitos, e a da Leocádia, com o caderno, a balança, o cofre e a cama atrás da cortina. Têm porta de dobradiça, que abre de dia e tranca às 21h; quem ficar dentro sai pela tranca. A Leocádia passa o dia na mesa e atende ali. Uma luz de vela só, que vai para a casa onde você está. Medido: 60 FPS nas duas, entrando andando pela porta; save dentro volta dentro.
- **Casas de ofício por dentro** (prévia `previas/38-casas-de-oficio.jpg`): o fumeiro do Severo, com a brasa que não apaga e o varal de peixe; a casa do sal da Benedita, com o tacho, os sacos e a raspadeira; a casa no prumo do Celestino, com a bancada e o prumo que cai reto; a casa das velas da Ifigênia, com o varal de sebo e a vela sem nome. Cada uma tem algo para examinar. O interior só é desenhado a menos de 14 m, para não pesar na praça (127 draw calls, contra 163 antes). Medido: 60 FPS no fumeiro às 19h e 58 na casa das velas; entrada a pé testada nas seis casas.
- **As outras dez casas por dentro** (código pronto, ainda sem teste no jogo): a da Rosalva e do Zeferino, com o tear, as boias, a rede dobrada que ninguém lançou e a linha de fundo com cera no anzol; a da Perpétua, com as tábuas em branco; a da Domitila, com o fogão, a panela e dez tigelas para nove lugares (antes essa casa repetia o fumeiro do Severo); o estaleiro, com o casco sem nome; e seis casas fechadas, cada uma com uma coisa para ver (o lugar posto, o baú de roupa úmida, os tamancos, a tábua devolvida, a rede pela metade, as boias marcadas). Rosalva, Perpétua e Domitila ganham lugar na própria casa. O interior agora só é desenhado a menos de 10 m (antes 14): andando pelas ruas, a média de casas com interior desenhado passa de 0,95 para 1,41, e o máximo continua 3. FPS no M1 por medir.
- **Ainda falta:** crianças. As portas só respondem por voz.
- **Crianças** (código pronto, ainda sem teste no jogo): Dico, sobrinho do Severo; Tilde, afilhada da Domitila; e Ivo, sobrinho do Celestino e da Ifigênia. Corpo de criança, como as da vila. De dia trocam de lugar a cada 40 minutos entre sete pontos da praça e do píer, sempre por cima das tábuas; às 18h, com tempestade ou com névoa fechada fora do meio do dia, vão para a porta de casa e entram. Quem bate à porta de noite pode ouvir a criança responder.
- **Ainda falta:** as outras dez casas por dentro. As portas só respondem por voz.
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

De muito longe, o farol ainda brilha pouco à noite; depende da etapa de cor.
