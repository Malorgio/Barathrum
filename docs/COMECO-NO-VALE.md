# O começo do jogo: a Lagoa da Revelação no Vale Afogado

> ## ⚠️ EXIGE READEQUAÇÃO ANTES DE VOLTAR AO JOGO
>
> **Ordem de Felipe, 24/12/2026.** A lagoa simples ao sul de Aldermere e a abertura do afogado **saíram do jogo**: estavam ultrapassadas. A ideia fica guardada aqui. Não reponha a cena antiga: ela só volta refeita, com a geografia **e** os textos readequados.
>
> **Geografia da cena**
> - O lago é o que foi modelado para a tela de abertura (`previas/lago-da-revelacao/`). Ele fica **aos pés da Vila do Nevoeiro nova**, **às margens da região do charco**. O lago recriado e suas prévias não foram tocados.
> - A trilha sai da praia e chega à Vila do Nevoeiro, nunca à vila antiga.
> - Conferir o ponto proposto abaixo (x −3690, z 660) contra essa exigência: ele está abaixo do mosteiro, mas a uns 400 m do Charco dos Vazios, que entrou no jogo em 24/12 (x −3980, z 930, `16p-charco.js`). Lago, brejo e charco precisam ler como um lugar só.
>
> - **Lugar aprovado por Felipe em 24/12, em prévia:** `previas/vale-da-lagoa/`. O lago fica no ponto abaixo e o charco escorre até ele por uma vala natural, em riacho e poças. A estrada do sal passa entre os dois.
>
> - **A lagoa está no jogo normal desde 25/12, com o sim de Felipe:** lago, charco, píer, barco e ruína, para visitar. Novo jogo ainda não começa nela.
>
> **Textos da missão a reescrever**
>
> | Onde | O que diz hoje | Por que não serve |
> |---|---|---|
> | Seu Tomé, na margem (fora do jogo) | "A estrada sobe até Aldermere, a vila dos sinos"; "Tomo conta do poço, lá em cima" | a estrada leva à Vila do Nevoeiro |
> | Trouxa, tábua riscada e nomes da pedra (fora do jogo) | o nó, o nome riscado, "faltam dois para acabar a laje" | rever com o lugar novo |
> | Benzedeira (no jogo, em Aldermere) | "Saíste daquela água amarrado e vivo", na conversa e no pedido de erva | ela fala como quem viu a cena ali perto |
> | Boatos do povo (no jogo) | "Você é o que a benzedeira foi ver na lagoa?"; "O que veio da lagoa passou pela névoa…"; "O da lagoa anda com dois corpos" | a lagoa deixa de ser vizinha de Aldermere |
> | Otávio, de Salmoura (no jogo) | "O canal velho sai na sua lagoa" | o barco agora para no rio da vila |
> | `ROTEIRO.md` | Prólogo, "Este ano", "A lagoa da abertura", a estrada do sul | mesma mudança de lugar |
>
> **Falas novas, aprovadas por Felipe em 25/12 e postas no jogo.** Duas mudaram na entrada, por erro de lugar: a vila não tem rio, e o cocheiro de lá já diz que Aldermere fica a um dia
>
> | Quem | Proposta |
> |---|---|
> | Benzedeira, conversa e pedido de erva | "Vieste do vale, da água do Nevoeiro. Amarrado e vivo. Isso não acontece." |
> | Boato do povo de Aldermere | "Você é o que a lagoa do Nevoeiro devolveu? A benzedeira desceu lá para ver. Voltou calada." |
> | Conversa do povo | "O que saiu da água lá no vale passou pela névoa e voltou com a roupa. Ninguém volta com a roupa." |
> | Boato de quem fez coisa feia | "O da lagoa anda com dois corpos. O dele e o outro." (fica: não diz onde a lagoa está) |
> | Otávio, de Salmoura | "O canal velho sai no rio de Aldermere. A sua lagoa é outra água. Já sabia, não sabia?" |
> | Seu Tomé, no largo: chegada | "Subiu, então. Deixei o lume aceso lá embaixo e vim na frente. Eu sempre chego antes." |
> | Seu Tomé: onde estou? | "Vila do Nevoeiro. Lá embaixo é a Lagoa da Revelação; o nome quem deu foi o padre. Do outro lado da estrada do sal é o charco. Lá você não entra sozinho." |
> | Seu Tomé: quem é você? | "Tomé. Tomo conta de um poço em Aldermere, longe daqui. Todo ano eu desço nesta noite. Alguém tem de acender o fogo." |
> | Seu Tomé: e agora? | "Aldermere é a vila dos sinos. É um dia de estrada. Se quiser, eu levo. Se não quiser, a estrada é a mesma." |
>
> **Como está o jogo até lá:** Novo jogo passa pela criação e começa na praça de Aldermere, ao amanhecer, com o que a classe traz. É provisório: a Vila do Nevoeiro ainda não tem gente nem missão. Não há cena, narração nem dicas automáticas; as dicas de comando voltam a pedido, em Configurações.
>
> **Onde está a cena antiga, para consulta:** `git show 98a3c42:src/v8/79-lagoa.js` (lugar), `79z-ferros.js` (correntes), `80-abertura.js` (roteiro) e `89mb-tome-lagoa.js` (Seu Tomé). As gravações dela seguem em `assets/sons/`.

Pedido de Felipe, 23/12/2026: a Lagoa da Revelação não leva mais a Aldermere. Ela fica na região do Vale Afogado, é o começo do jogo e leva à Vila do Nevoeiro, com a modelagem refeita da tela de abertura (lago, píer, ruína).

**Nada disto está no jogo.** Prévia em `previas/lagoa-no-vale/`. A antiga, ao sul de Aldermere, saiu do jogo em 24/12.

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
| `game-source.html` | terreno, piso e nado do lago novo; `beginGame` leva à cena no lugar da praça |
| `src/v8/80-comeco.js` | recebe a cena nova. Guarda as vagas de objeto dos saves antigos: não apagar |
| `69-console.js`, `89zb-mapa-gravado.js`, `PLACES` | teleporte, desenho e nome no mapa |
| Relevo e mata da ilha | cavar a baixada; plantar abeto na margem norte, que hoje é capim |

**Saves:** jogo já começado abre onde estava. Quem salvou no meio da abertura antiga recebe o que estava na trouxa e segue da praça (feito em 24/12). Só Novo jogo usará o lago novo.

**Ordem:** a Vila do Nevoeiro precisa entrar antes ou junto; sem ela a trilha não leva a lugar nenhum.

## Decidido

**Seu Tomé espera no largo da Vila do Nevoeiro** (Felipe, 23/12/2026). **No jogo desde 25/12** (`src/v8/89zi-tome-largo.js`): aparece junto ao poço do largo depois que alguém passa pela praia, onde o lume fica aceso; leva a Aldermere em dez horas, ou some quando a pessoa segue a pé. Ele continua morando em Aldermere, a uns 4 km. O lume, o caldo e a trouxa na praia continuam sendo dele. Do largo, leva a Aldermere quem quiser; quem não quiser vai a pé. No encaixe, a conversa dele é reescrita por isso.

## Decisões abertas

| Ponto | Recomendado |
|---|---|
| As primeiras missões estão em Aldermere | Ficam lá. A vila dá cama, comida, trabalho pequeno e o motivo de seguir a estrada |
| A abertura do jogo (correntes, subida) e o tutorial sem texto se encontram na praia | Usar os dois: as correntes até emergir, o tutorial dali em diante |
