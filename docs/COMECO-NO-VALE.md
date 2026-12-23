# O começo do jogo: a Lagoa da Revelação no Vale Afogado

Pedido de Felipe, 23/12/2026: a Lagoa da Revelação não leva mais a Aldermere. Ela fica na região do Vale Afogado, é o começo do jogo e leva à Vila do Nevoeiro, com a modelagem refeita da tela de abertura (lago, píer, ruína).

**Nada disto está no jogo.** Prévia em `previas/lagoa-no-vale/`, branch `cidades/nevoeiro-mosteiro`. No jogo, a lagoa ainda é a antiga, ao sul de Aldermere.

## O lugar

Praia em x −3690, z 660, com a água a 21 m de altura. É uma baixada fechada do relevo do jogo, no alto do Vale Afogado, logo abaixo do morro do mosteiro. Tem uns 600 m por 200 m, corre para o leste e não tem estrada nem localidade dentro. Falta conferir árvores, pedras e bichos espalhados do jogo ali.

![planta e perfil](../previas/lagoa-no-vale/caminho.jpg)

**Por que ali.** A baixada já tem o tamanho e o desenho do lago refeito. Entre a praia e a vila há uma subida só, com o mosteiro no alto. A estrada do sal passa a uns 400 m: quem foi afundado por Salmoura pode ter vindo por ela.

## A cena é a mesma da abertura

![abertura](../previas/lagoa-no-vale/fotos/1-abertura.jpg)

Praia de cascalho negro, píer podre com o corvo e a lamparina, barco virado, pedra de nome na água, ilhota, torre partida e empena da capela com a luz acesa, fogueira do pátio. Tudo vem de `previas/lago-da-revelacao/` sem cópia. Aqui muda só a geografia (`mundo.js`):

- o contorno segue a baixada, e o lago passa de 1,5 km para cerca de 600 m; a névoa esconde o fim, como na abertura;
- passada a margem, o chão é o relevo do jogo. As encostas ficam mais baixas do que na primeira imagem;
- a trilha que subia "para o lado de Aldermere" agora sobe para o mosteiro e a vila.

## Da praia ao largo

| Trecho | O que se vê | O que ensina |
|---|---|---|
| Praia e píer | o afogado acorda; fogo, água, comida e noite, como no tutorial sem texto | o corpo |
| De costas para o lago | a mata se abre e, no alto, a Torre dos Livros está acesa | para onde ir |
| Primeira curva | o lago inteiro, com a ruína, pela última vez | de onde se veio |
| Mata fechada | trilha com poste e pedra de marco | seguir caminho marcado |
| Muro do mosteiro | janelas acesas, sino | há gente |
| Portaria, a 385 m | a primeira porta | bater, entrar ou passar |
| Ladeira e largo, a 524 m | estalagem, mercado, balança | onde comer, dormir e vender |

Sobe 42 m, com rampa máxima de 18%. A pé, da praia à portaria: 2 min 46 s.

| | |
|---|---|
| ![luz](../previas/lagoa-no-vale/fotos/2-luz-do-mosteiro.jpg) | ![curva](../previas/lagoa-no-vale/fotos/3-primeira-curva.jpg) |
| ![mata](../previas/lagoa-no-vale/fotos/4-trilha-na-mata.jpg) | ![portaria](../previas/lagoa-no-vale/fotos/5-portaria-noite.jpg) |

**A luz não é mistério:** é a biblioteca, onde os escribas copiam de noite. O sino que chama ao amanhecer é o do mosteiro.

## Conferido em 23/12

- Trilha da vila ida e volta, trilha da ruína e píer percorridos até o fim, com a colisão da prévia.
- O tutorial jogado por comando, do acordar à portaria, sem erro: lenha, fogo, água da chuva, peixe, noite, sonho e estrada. O teste levou o corpo até cada objeto; só a subida final foi andada.
- A prévia original do lago continua abrindo sem erro.
- **FPS não medido** aqui. A vista da praia tem 3,2 milhões de triângulos por quadro com o mosteiro ao fundo: é demais para somar ao mundo do jogo.

**Falta na prévia:** a vila não aparece no fim da ladeira (está em `previas/nevoeiro-mosteiro/`); o mosteiro é a versão de longe; o gramado da portaria está pelado.

## O que muda no código, no encaixe

| Onde | Mudança |
|---|---|
| `game-source.html`, `LAGOA`, `lagoaRaio`, `noPier`, `pisoH`, terreno e nado | lugar, altura da água (hoje −2,4; passa a 21) e contorno novos |
| `src/v8/20-territorio.js` | sai a clareira antiga; entram a baixada, a trilha e a mata em volta |
| `src/v8/79-lagoa.js`, `79z-ferros.js` | cena nova; o lugar em `PLACES` |
| `src/v8/80-abertura.js` | a estrada e a chegada: vila nova no lugar do portão sul de Aldermere; limites escritos em número (`x<-30`, `z>100`) |
| `69-console.js`, `89mb-tome-lagoa.js`, `89zb-mapa-gravado.js` | teleporte, posição de Tomé e desenho no mapa |
| Relevo e mata da ilha | cavar a baixada; plantar abeto na margem norte, que hoje é capim |

**Saves:** jogo já começado abre onde estava. Quem salvou no meio da abertura antiga continua nela até a vila; só Novo jogo usa a lagoa nova. O lugar antigo fica como laguinho sem nome.

**Ordem:** a Vila do Nevoeiro precisa entrar antes ou junto; sem ela a trilha não leva a lugar nenhum.

## Decidido

**Seu Tomé espera no largo da Vila do Nevoeiro** (Felipe, 23/12/2026). Ele continua morando em Aldermere, a uns 4 km. O lume, o caldo e a trouxa na praia continuam sendo dele. Do largo, leva a Aldermere quem quiser; quem não quiser vai a pé. No encaixe, `89mb-tome-lagoa.js` e o fim de `80-abertura.js` mudam por isso.

## Decisões abertas

| Ponto | Recomendado |
|---|---|
| As primeiras missões estão em Aldermere | Ficam lá. A vila dá cama, comida, trabalho pequeno e o motivo de seguir a estrada |
| A abertura do jogo (correntes, subida) e o tutorial sem texto se encontram na praia | Usar os dois: as correntes até emergir, o tutorial dali em diante |
