# Europa esquecida: lugares entre as cidades

**Ponto de retomada (23/12/2026).** Mapa, 43 fichas e prévias em 3D da primeira leva estão prontos na branch `lugares/europa-esquecida`. **Felipe aprovou os dez lugares da primeira leva em 25/12/2026;** e os dez estão no jogo em versão leve desde o mesmo dia ([No jogo](#no-jogo)). **Segunda e terceira levas (31/12):** os 33 lugares que faltavam têm prévia em 3D, fora do jogo, esperando o sim dele ([Segunda leva](#segunda-leva), [Terceira leva](#terceira-leva)).

São lugares pequenos, inspirados na Europa medieval pouco conhecida, que dão dono, trabalho e perigo ao caminho entre as sete cidades. Não há oitava cidade.

## No jogo

Os dez lugares da primeira leva, com chão, esbarrão, nome no mapa e textos de leitura. Fotos em [`no-jogo/`](../previas/europa-esquecida/no-jogo/).

As prévias usaram o mapa da ilha; o relevo do jogo é outro em vários pontos. Forma e desenho são os aprovados; a posição mudou onde o terreno não servia:

| Lugar (id) | Posição no jogo | Distância da aprovada | Motivo |
|---|---|---|---|
| Torre (`torre`) | −2050, 360 | 0 | |
| Celeiros (`horreos`) | −1152, 117 | 45 m | a estrada cortava a borda |
| Oratório (`oratorio`) | 410, 3010 | 0 | |
| Povoado da Estaca Baixa (`lacustre`) | −1150, 2880 | 412 m | a passarela não chegava à margem |
| Estrada de Tábua (`turfa`) | −3958, 848 | 59 m | misturava-se com o Charco dos Vazios |
| Casa de turfa (`casaturfa`) | 810, −2380 | 330 m | desnível de mais de 80 m em volta |
| Anel (`anel`) | 2080, −2860 | 402 m | encosta |
| Igreja (`igreja`) | −4570, −1590 | 0 | |
| Kulla (`kulla`) | −1860, −2960 | 54 m | encosta |
| Campo dos Sem-Povo (`stecci`) | 2050, −280 | 81 m | encosta; fica na neve, a prévia era de capim seco |

**Como refazer:** servir a pasta, abrir `ferramentas/europa/assar.html` e chamar `await assa('torre')` (o anel com `{raio:92,G:88,CEL:.5}`, o lacustre com `{raio:68,G:64}`); depois `python3 ferramentas/europa.py` e `python3 build.py`. O chão medido no jogo está em `ferramentas/europa/relevo.json`; a medição, em `ferramentas/foto/ilha/europa-chao.json`. Contas em `16v`, ligação em `89xb`, obra em `89b-europa.js`. Prova: `ferramentas/foto/ilha/europa.py`; bichos, escolhas e som em `europa-bichos.json`, `europa-achados.json` e `europa-som.json`, na mesma pasta.

**Bichos e fogo (25/12):** ovelhas que pastam e fogem, corvos que levantam voo e voltam, lareira na casa de turfa, velas e fumaça nas chaminés (`89c-europa-bichos.js`).

**Cavalo do Anel (31/12):** sem dono, pasta dentro do anel, levanta a cabeça quando alguém chega, se afasta a passo se a pessoa chega perto demais ou corre, e nunca sai do anel. Ninguém consegue pegar. Perto dele, "Olhar o cavalo" (`89lq-europa-cavalo.js`, usa o corpo e os gestos da montaria).

**Falta:** gente (a ordem de 27/12 tirou todos os moradores do jogo; volta quando eles voltarem); Felipe ouvir os volumes do som (`89lp-som-lugares.js`, só gravações que o jogo já tinha); as recompensas que pedem gente (cama, sopa, trabalho, encaixe); FPS na tomada.

**Escolhas (25/12):** uma vez só, guardadas no save: o âmbar do morto na Estrada de Tábua, o barquinho da Capela, o saco de grão dos Celeiros e os pregos do Anel (`89lo-europa-achados.js`).

## Segunda leva

Prévias de 31/12/2026. Abrir: `index.html?l=<id>` (como em [`LEIA.md`](../previas/europa-esquecida/LEIA.md)). Fotos em [`fotos/`](../previas/europa-esquecida/fotos/), com o id na frente do nome.

| Nº | Lugar | id |
|---|---|---|
| 1b | Torre Partida | `torrep` |
| 4a | Anel dos Garran | `garran` |
| 4b | Ilha dos Banidos | `banidos` |
| 5 | A Laje | `laje` |
| 11 | Pátio dos Mortos | `patio` |
| 14 | Parede do Juízo | `juizo` |
| 16 | Salina do Fundo | `salina` |
| 18 | Degraus do Desertor | `desertor` |
| 21 | Celas do Vale da Sede | `sede` |
| 22 | O Cavaleiro | `cavaleiro` |
| 25 | Mosteiro da Horta Fria | `hortafria` |
| 26 | Cidade Cavada | `cavada` |
| 27 | As Cinco Torres | `cincotorres` |
| 29 | Aldeia da Tora | `tora` |
| 36 | Igreja do Gado Fora | `gadofora` |
| 37 | Praça do Imposto | `imposto` |
| 38 | Aldeia que Cai | `cai` |
| 39 | Fazenda dos Cones | `cones` |

Peças novas em [`kit2.js`](../previas/europa-esquecida/kit2.js): luz e chão por bioma, casa redonda de colmo, paredão de rocha contínuo com vãos cavados, paredes em fiadas, torres de pedra bruta, pintura de parede gasta pela chuva.

**No jogo (31/12/2026):** Felipe aprovou todos menos a Fazenda dos Cones, a Aldeia que Cai e a Horta Fria, que voltam para ajuste. Os 15 entraram como homenagem própria do Barathrum, sem copiar o lugar real. Mudanças de forma: o Cavaleiro ergue um galho de três pontas, com o cão na frente e um corvo em cima (sem lança e sem leão); a Parede do Juízo é pintada sobre ocre vermelho, com a árvore que julga no alto; as Cinco Torres têm um andar de vigia de tábua em balanço. Os outros só perderam a linha de referência a um lugar real. No jogo o chão de cada lugar volta ao chão da ilha antes da beira; os cinco de paredão ficam onde o chão da ilha já sobe atrás e a frente é plana. O poço da Ilha dos Banidos tem água (disco até a margem, como o brejo da Estrada de Tábua). As pinturas da prévia (a fachada e as faces da Parede do Juízo, o teto da sala caída do Vale da Sede) passam para o jogo como foto própria: `pintMat` em `kit2.js` dá nome ao material, `assar.html` grava a tela em `ferramentas/assados/pint-<nome>.jpg` e `ferramentas/europa.py` a leva para as fotos, com relevo liso.

| Lugar (id) | Posição no jogo |
|---|---|
| Torre Partida (`torrep`) | −5800, 170 |
| Anel dos Garran (`garran`) | −3584, 22 |
| Ilha dos Banidos (`banidos`) | −3056, 2180 |
| A Laje (`laje`) | −3014, 406 |
| Pátio dos Mortos (`patio`) | −322, 1420 |
| Parede do Juízo (`juizo`) | 3432, −1482 |
| Salina do Fundo (`salina`) | 570, 2318 |
| Degraus do Desertor (`desertor`) | −2622, −1120 |
| Celas do Vale da Sede (`sede`) | 2074, 2918 |
| O Cavaleiro (`cavaleiro`) | 1456, 726 |
| Cidade Cavada (`cavada`) | 4182, 2152 |
| As Cinco Torres (`cincotorres`) | 1514, −1816 |
| Aldeia da Tora (`tora`) | −1436, −1026 |
| Igreja do Gado Fora (`gadofora`) | 1948, −1076 |
| Praça do Imposto (`imposto`) | 3392, −2094 |

Assar (`G`/`raio`): 40/60 na Torre Partida; 44/60 no Pátio, Juízo e Tora; 48/64 nas Cinco Torres; 52/66 no Anel, Banidos, Laje e Gado Fora; 56/72 na Praça do Imposto e na Cisterna; 64/80 nos cinco de paredão.

## Terceira leva

Prévias de 31/12/2026, fora do jogo, como as da segunda leva. Abrir com `index.html?l=<id>`.

| Nº | Lugar | id |
|---|---|---|
| 1c | Torre dos Corvos | `torrec` |
| 2 | Celas da Ilhota | `celas` |
| 7 | Cruz das Três Estradas | `cruz` |
| 8 | Torre Sem Porta | `broch` |
| 10 | Pedra do Espelho | `espelho` |
| 12 | As Filas e o Corredor | `filas` |
| 15 | Igreja das Colunas Emprestadas | `colunas` |
| 17 | Aldeia dos Treze Ferrolhos | `ferrolhos` |
| 23 | Aldeia da Cisterna | `cisterna` |
| 24 | Encosta das Janelas | `janelas` |
| 28 | Morro da Estaca | `estaca` |
| 32 | Pavilhão do Rei Nenhum | `pavilhao` |
| 34 | Aldeia Debaixo da Pedra | `debaixo` |
| 35 | Ermida dos Dois Lados | `ermida` |
| 40 | A Rocha do Império | `rocha` |

Nos lugares de costa (1c, 2, 8, 10, 40) e no 24, o mar ou o lago foram desenhados à mão para a prévia; a costa do jogo é outra e precisa ser conferida quando o lugar entrar.

**No jogo (31/12/2026):** Felipe aprovou todos menos 17, 24 e 40, que voltam para ajuste. Os 12 entraram no jogo como homenagem própria do Barathrum, sem copiar o lugar real (Felipe, 31/12: "Tome a liberdade para reinterpretar essas construções"). Mudanças de forma: a cruz virou pedra alta de três braços, um por povo, com a quarta face lisa; o cone de pedra da Torre dos Corvos virou uma coroa de postes e poleiros; as espirais do corredor viraram a árvore deitada e riscos de conta; a porta da ermida é metade em ferradura, metade em ogiva; a Pedra do Espelho tem a árvore de raiz para cima; as Celas ganharam a parede dos nomes; a torre da igreja das colunas fica ao lado; o pavilhão termina num arco só com varandas de tábua; a cisterna ganhou a tábua da água. O mar e o lago desenhados para a prévia saíram: no jogo o chão do lugar volta ao chão da ilha na beira.

| Lugar (id) | Posição no jogo | Motivo da mudança |
|---|---|---|
| Torre dos Corvos (`torrec`) | −682, −5380 | encosta de mais de 100 m na aprovada |
| Celas da Ilhota (`celas`) | 700, −4000 | |
| Cruz das Três Estradas (`cruz`) | −4406, 402 | caía dentro de outro lugar com nome |
| Torre Sem Porta (`broch`) | 2356, −4000 | |
| Pedra do Espelho (`espelho`) | −1472, −3544 | |
| As Filas e o Corredor (`filas`) | 1890, −1708 | |
| Igreja das Colunas Emprestadas (`colunas`) | 3594, 66 | |
| Aldeia da Cisterna (`cisterna`) | 2264, 1928 | desnível de 22 m |
| Morro da Estaca (`estaca`) | −2080, 1518 | encosta |
| Pavilhão do Rei Nenhum (`pavilhao`) | 948, −948 | encosta |
| Aldeia Debaixo da Pedra (`debaixo`) | 2140, 572 | desnível de 43 m |
| Ermida dos Dois Lados (`ermida`) | 2974, 2938 | desnível de 36 m |

## Ver

- Mapa de trabalho: [`1-mapa.jpg`](../previas/europa-esquecida/1-mapa.jpg). Por região, bioma e estrada: [`2-regioes.jpg`](../previas/europa-esquecida/2-regioes.jpg). O mapa do jogador não muda e não ganha legenda.
- Fotos das prévias, em 1920 por 1080, com uma pessoa de 1,80 m em cada uma: [`previas/europa-esquecida/fotos/`](../previas/europa-esquecida/fotos/).
- Como abrir e refazer: [`previas/europa-esquecida/LEIA.md`](../previas/europa-esquecida/LEIA.md).

## Onde fica cada lugar

| Nº | Lugar | Região | Bioma | Leva |
|---|---|---|---|---|
| 1a | Torre do Sino Torto | Centro | mata | 1 |
| 1b | Torre Partida | Oeste | capim | 2 |
| 1c | Torre dos Corvos | Norte | gelo | 3 |
| 2 | Celas da Ilhota | Norte | pinho | 3 |
| 3 | Capela do Barco Virado | Sul | capim | 1 |
| 4a | Anel dos Garran | Oeste | capim | 2 |
| 4b | Ilha dos Banidos | Oeste | brejo | 2 |
| 5 | A Laje | Oeste | capim e mata | 2 |
| 6 | Estrada de Tábua | Oeste | brejo e capim | 1 |
| 7 | Cruz das Três Estradas | Oeste | capim | 3 |
| 8 | Torre Sem Porta | Norte | pinho | 3 |
| 9 | Casa da Fumaça Baixa | Norte | gelo | 1 |
| 10 | Pedra do Espelho | Norte | pinho e capim | 3 |
| 11 | Pátio dos Mortos | Sul | capim e mata | 2 |
| 12 | As Filas e o Corredor | Interior | seco e pinho | 3 |
| 13 | Igreja do Machado | Noroeste | pinho | 1 |
| 14 | Parede do Juízo | Nordeste | cinza | 2 |
| 15 | Igreja das Colunas Emprestadas | Nordeste | seco | 3 |
| 16 | Salina do Fundo | Sul | mata e capim | 2 |
| 17 | Aldeia dos Treze Ferrolhos | Oeste | capim | 3 |
| 18 | Degraus do Desertor | Noroeste | pinho | 2 |
| 19 | Campo dos Sem-Povo | Nordeste | seco e cinza | 1 |
| 20 | Kulla dos Dremi | Noroeste | pinho | 1 |
| 21 | Celas do Vale da Sede | Sudeste | areia e seco | 2 |
| 22 | O Cavaleiro | Interior | mata | 2 |
| 23 | Aldeia da Cisterna | Sul | seco | 3 |
| 24 | Encosta das Janelas | Sul | capim | 3 |
| 25 | Mosteiro da Horta Fria | Interior | gelo | 2 |
| 26 | Cidade Cavada | Sudeste | areia | 2 |
| 27 | As Cinco Torres | Norte | gelo e pinho | 2 |
| 28 | Morro da Estaca | Sul | capim | 3 |
| 29 | Aldeia da Tora | Centro | pinho | 2 |
| 30 | Povoado da Estaca Baixa | Sul | capim | 1 |
| 31 | O Anel Vazio | Norte | gelo e pinho | 1 |
| 32 | Pavilhão do Rei Nenhum | Centro | pinho e seco | 3 |
| 33 | Aldeia dos Celeiros Altos | Centro | capim | 1 |
| 34 | Aldeia Debaixo da Pedra | Nordeste | seco | 3 |
| 35 | Ermida dos Dois Lados | Sudeste | areia | 3 |
| 36 | Igreja do Gado Fora | Nordeste | seco e cinza | 2 |
| 37 | Praça do Imposto | Nordeste | cinza | 2 |
| 38 | Aldeia que Cai | Sudeste | seco | 2 |
| 39 | Fazenda dos Cones | Sudeste | areia | 2 |
| 40 | A Rocha do Império | Sudeste | areia | 3 |

Os pontos foram conferidos contra o relevo, a costa e as estradas que o jogo lê hoje. Os lugares novos ficam a pelo menos 560 m uns dos outros, 330 m de masmorras e marcos, e 740 m das cidades.

Na margem do lago de Salmoura (3 e 30) o jogo não usa o relevo gravado, e sim a fórmula de `15-longe.js`, com água a -6 m. As prévias seguem essa fórmula para a margem; a serra em volta é aproximada e precisa ser conferida no jogo.

## Avaliação da primeira leva

Contra os sete critérios de reprovação: 1 cartão-postal; 2 aldeia genérica; 3 ruína sem camada; 4 igreja, torre ou cemitério sem povo; 5 paisagem sem sobrevivência; 6 parque temático; 7 entrar no jogo sem prévia aprovada. O julgamento é de quem fez; o de Felipe é o que vale. O critério 6 passa para todos por distância: cada lugar está num vale próprio. O 7 passa porque nada foi implementado.

| Lugar | Passa | Não passa ou fica devendo |
|---|---|---|
| Torre do Sino Torto (1a) | 1, 2, 3, 4 (muro, nave caída, covas, escada) e 5 (abrigo na estrada). Comparada com a foto de Kilmacduagh: fiada, porta alta e inclinação conferem | O sino mal se vê |
| Campo dos Sem-Povo (19) | 1, 2, 3 (figura cortada para vender, lasca nova), 4 e 5 (rebanho). Comparada com a foto de Radimlja | De longe, duas lajes de base aparecem sobre o chão em vez de enterradas |
| Igreja do Machado (13) | 1, 2, 4 (cruzes com nome, oficina) e 5 | O vão entre os dois telhados está preto demais. 3 não se aplica: é igreja em uso |
| Estrada de Tábua (6) | 1, 2, 3, 4 e 5 (água, corte, perigo). Comparada com a foto de Corlea | A borda da vala parece tábua, e não turfa; o corpo está escuro |
| Kulla dos Dremi (20) | 1, 2 (horta, pilão, varanda) e 5 | 3 não se aplica: é casa habitada |
| Aldeia dos Celeiros Altos (33) | 1, 2 (celeiros variados; casa de cal gasta, de pedra nua e de pedra amarelada), 3 (nome riscado), 4 e 5 (comida guardada, eira, medas) | Os telhados das quatro casas ainda são iguais |
| Capela do Barco Virado (3) | 1, 2, 3 (a pedra que falta no alto), 4 (remos no lugar de lápide, rodízio de vela) e 5. Comparada com a foto de Gallarus | A pedra que falta quase não se nota; as fiadas são mais regulares que as de Gallarus |
| Povoado da Estaca Baixa (30) | 1, 2 (nove casas com tamanho, telhado, parede e porta diferentes; uma abandonada), 3, 4 e 5 (peixe, rede, canoa) | A marca do dono ao lado da porta está escura e mal se lê |
| Casa da Fumaça Baixa (9) | 1, 2, 4 e 5 (ovelha, turfa seca, peixe, roupa) | 3 não se aplica: é casa habitada. A fumaça quase não se vê, e é ela que dá nome ao lugar |
| O Anel Vazio (31) | 1, 3 (marca das casas, porta queimada) e 5 (abrigo de vento) | As casas marcadas no chão têm cerca de 20 m; em Trelleborg tinham 29,4 m. De dentro, lê-se mais como campo do que como fortaleza |

As fotos reais de Kilmacduagh, Radimlja, Corlea e Gallarus foram vistas e comparadas. **As de Maramureș, kulla, hórreo, casa de turfa, crannog e Trelleborg não carregaram**: esses seis seguiram só o texto e as medidas das páginas lidas. Falta comparar material e luz deles com foto.


**Os seis ajustados (01/01/2027):** Felipe pediu para ajustar os seis fracos antes do merge ("Ajustar os seis antes"). Todos entram como forma própria do Barathrum.
- Encosta das Janelas: quatro feitios de casa (cal com fileira de janelas, pedra nua com andar de tábua em balanço, alta de três andares, baixa com alpendre), cal em três tons, portadas, chaminés. Cada casa tem uma janela fechada com cal virada para o lago, a dos afogados. O lago fica numa bacia fechada (água do jogo por disco, E.POCA janelas -14, raio 55).
- Rocha do Império: a rampa virou escada de 74 degraus com parapeito; o corte tem paredes de rocha em camadas dos dois lados (sem chão esticado). O rochedo fica numa baía fechada (E.POCA rocha 0, raio 66), com a passagem mais curta.
- Treze Ferrolhos: o reboco do muro ganhou coordenadas de textura (antes saía chapado e escuro) e a pedra ficou mais clara.
- Fazenda dos Cones: folha de oliveira pontuda nas duas pontas, com foto (antes a folha não ia para o jogo), e menos oliveiras para caber no peso.
- Aldeia que Cai: barrancos irregulares no pé do paredão, praça de lajes, a fenda do próximo inverno marcada com estacas e corda, telhas de dois tons; paredão mais curto, que volta nas pontas.
- Horta Fria: a trilha virou lajes meio enterradas na neve, sem a mancha escura.

| Lugar (id) | Posição no jogo | G / raio |
|---|---|---|
| Encosta das Janelas (janelas) | -1788, 2430 | 72 / 88 |
| Rocha do Império (rocha) | 6590, 3624 | 84 / 100 |
| Treze Ferrolhos (ferrolhos) | -4716, 480 | 60 / 76 |
| Fazenda dos Cones (cones) | 5684, 3358 | 56 / 72 |
| Aldeia que Cai (cai) | 4572, 1412 | 72 / 90 |
| Mosteiro da Horta Fria (hortafria) | -1222, -2008 | 56 / 72 |

### O que não foi testado, em nenhum lugar

- **FPS.** Não foi medido. As prévias desenham de 4 a 13 milhões de triângulos por quadro, sombra incluída, porque cada pedra é uma peça. Isso é demais para o alvo de 30 FPS no MacBook Air M1: para o jogo, cada lugar precisa de versão leve e medição.
- Andar, colisão, noite, chuva, som, diálogo e missão.
- Interiores: nenhum foi modelado.
- As pessoas são os moradores de malha simples de outra prévia, só para dar escala.

## O que foi cortado ou fundido

- Forno de carvão e cabana de caçador: já existem nos arredores de Ferrugal e Aldermere e no marco Forno Velho.
- Poço sagrado do interior: virou parte de A Laje (5).
- Segunda kulla isolada e segundo campo de pedras tumulares: fica um de cada.
- Segunda salina, em Ferrugal: batia com a Mina do Degelo.
- Ruína bizantina fora de Aurelia: batia com a catacumba, o anfiteatro e os arredores. Fica só a rocha (40), que absorveu também as torres de Mani.
- Celas em colmeia na costa oeste: fica só a ilhota (2).
- Três aldeias saxãs viraram uma.

## Conflitos com outras frentes

- O texto original escreve "Taurelia"; o jogo usa **Aurelia**, e foi o nome seguido.
- **Fiorde de Hrafnvik:** ainda não está no relevo do jogo. No mapa desenhado, 2 e 8 aparecem na água; no relevo de hoje são terra. Os pontos 2, 8, 9, 27 e 31 devem ser conferidos de novo quando o fiorde entrar.
- **Estradas propostas** em `ESTRADAS-E-RELEVO.md` divergem das do jogo, sobretudo a de Aurelia (até 1,1 km). Podem mudar a distância de 14, 36 e 37.
- **Relevo proposto** (Bacia dos Juncos e Lomba dos Enterrados) cobre 4a, 6, 7 e 17.
- Perto de marcos: 5 a 428 m do Carvalho dos Enforcados, 13 a 366 m da Torre dos Lenhadores, 18 a 384 m da Torre da Sentinela, 38 a 440 m d'A Mesa, 2 a 386 m do Barco sob o Monte.
- O corte de turfa (6) repete o ofício do que já existe nos arredores de Derradeira. Aqui o centro é a estrada e o corpo.
- A Capela do Barco Virado (3) não é a Capela dos Afogados, que é de Salmoura.
- 36 pede planície e ficou em ladeira leve; perto de x 2950, z -1000 pode servir melhor.

## Levas

1. **Primeira:** 1a, 3, 6, 9, 13, 19, 20, 30, 31, 33. É a que tem prévia.
2. **Segunda:** prévias prontas em 31/12/2026 ([Segunda leva](#segunda-leva)), esperando aprovação.
3. **Terceira:** prévias prontas em 31/12/2026 ([Terceira leva](#terceira-leva)), esperando aprovação.

## Fichas

As referências são páginas lidas para este trabalho. Donos, histórias e nomes são invenção para Barathrum.

### 1a. Torre do Sino Torto

Centro, primeira leva. Ponto x -2050, z 360; mata; 104 m de altura; 140 m da estrada de Aldermere a Derradeira.

- **Referência:** [Irish round tower](https://en.wikipedia.org/wiki/Irish_round_tower), [Kilmacduagh monastery](https://en.wikipedia.org/wiki/Kilmacduagh_monastery), [Muiredach's High Cross](https://en.wikipedia.org/wiki/Muiredach%27s_High_Cross).
- **Material:** Pedra cinza em fiadas, cal gasta, cruz talhada em peça única.
- **Dono:** Uma sineira velha e o sobrinho coveiro.
- **Uso:** Sino de aviso, refúgio de porta alta, enterro de quem morre na estrada.
- **Perigo:** Quem sobe a escada primeiro pode recolhê-la; saqueador sabe disso.
- **História:** A torre inclina desde o ano da febre: cavaram covas demais de um lado só. A cruz conta quem trouxe o sino, a febre, o juramento e a partida.
- **Recompensa:** Noite segura no alto, vista da estrada, trabalho de cova pago em pão.
- **Cidade mais próxima:** Aldermere: o toque daqui é o primeiro que a vila ouve quando algo vem do oeste (2081 m).

### 1b. Torre Partida

Oeste, segunda leva. Ponto x -5660, z 240; capim; 13 m de altura; 419 m da estrada de Aldermere a Derradeira.

- **Referência:** [Irish round tower](https://en.wikipedia.org/wiki/Irish_round_tower).
- **Material:** A mesma pedra, quebrada a um terço, hera e ninho.
- **Dono:** Ninguém; um foragido dorme no toco.
- **Uso:** Marco de estrada e abrigo ruim.
- **Perigo:** Pedra solta por dentro, e o foragido.
- **História:** Derrubaram a torre para calar o sino, e o sino ficou debaixo dela.
- **Recompensa:** Bronze do sino, se cavar; o nome do foragido vale dinheiro.
- **Cidade mais próxima:** Derradeira: levou daqui pedra para remendar a paliçada (1302 m).

### 1c. Torre dos Corvos

Norte, terceira leva. Ponto x -780, z -4960; gelo; 235 m de altura; 192 m da trilha do gelo.

- **Referência:** [Irish round tower](https://en.wikipedia.org/wiki/Irish_round_tower).
- **Material:** Pedra escura, gelo na junta, dejeto branco de ave.
- **Dono:** Os corvos; um vigia de Hrafnvik sobe uma vez por mês.
- **Uso:** Marco para o barco que perdeu a Boca.
- **Perigo:** Escada de gelo e vento; corvo que ataca quem mexe em ninho.
- **História:** Foi erguida por gente que tinha sino e medo do mar. Só o medo ficou.
- **Recompensa:** Objetos que os corvos juntam: anel, chave, moeda.
- **Cidade mais próxima:** Hrafnvik: conta os corvos daqui para saber do inverno (2971 m).

### 2. Celas da Ilhota

Norte, terceira leva. Ponto x 700, z -4000; pinho; 6 m de altura; 700 m da trilha do gelo.

- **Referência:** [Skellig Michael](https://en.wikipedia.org/wiki/Skellig_Michael), [Clochán](https://en.wikipedia.org/wiki/Cloch%C3%A1n).
- **Material:** Pedra seca em colmeia, sem argamassa, cisterna de chuva.
- **Dono:** Três eremitas exilados; eram sete.
- **Uso:** Voto de silêncio, copiar nomes de afogados.
- **Perigo:** Sem fogo fácil, sal na água, degrau que o mar lambe; doença.
- **História:** Cada cela vazia tem a porta murada por fora, com o dono dentro, a pedido dele.
- **Recompensa:** A lista dos afogados, que muda uma história em Salmoura e em Hrafnvik.
- **Cidade mais próxima:** Hrafnvik: um barco leva pão a cada lua, quando a Boca deixa (1223 m).

### 3. Capela do Barco Virado

Sul, primeira leva. Ponto x 410, z 3010; capim; -2 m de altura; 739 m da Salmoura a Ukhumar.

- **Referência:** [Gallarus Oratory](https://en.wikipedia.org/wiki/Gallarus_Oratory).
- **Material:** Pedra parda cortada, sem telha: a parede fecha em cima como casco.
- **Dono:** Famílias de pescador, em rodízio de vela.
- **Uso:** Enterrar e rezar por quem o lago não devolveu, sem padre.
- **Perigo:** Teto baixo, uma saída só; quem chora ali é vigiado por ladrão de barco.
- **História:** Cada pedra foi trazida por um barco. A de cima falta: é do barco que não voltou.
- **Recompensa:** Ex-voto de madeira, abrigo seco, o nome de quem paga para esquecer.
- **Cidade mais próxima:** Salmoura: é a capela dos pobres da cidade, longe da Capela dos Afogados (1018 m).

### 4a. Anel dos Garran

Oeste, segunda leva. Ponto x -3500, z -370; capim; 187 m de altura; 320 m da Ferrugal a Derradeira.

- **Referência:** [Ringfort](https://en.wikipedia.org/wiki/Ringfort).
- **Material:** Barranco de terra, muro de pedra seca, estaca, casa de barro e palha.
- **Dono:** A família Garran, onze pessoas armadas.
- **Uso:** Criar gado; à noite tudo entra no anel.
- **Perigo:** Cachorro, lança e desconfiança; lobo do lado de fora.
- **História:** O avô fechou o portão a um vizinho na noite da febre. O vizinho está enterrado na soleira.
- **Recompensa:** Leite, couro, cama no curral se trabalhar um dia.
- **Cidade mais próxima:** Ferrugal: compra ali ferradura e faca, e paga em couro. Derradeira fica com a carne, mas eles não dormem lá (2448 m).

### 4b. Ilha dos Banidos

Oeste, segunda leva. Ponto x -3000, z 2250; brejo; 41 m de altura; 523 m da Derradeira a Salmoura, pelo brejo.

- **Referência:** [Crannog](https://en.wikipedia.org/wiki/Crannog).
- **Material:** Ilha de pedra, turfa e estaca; passarela com vão de propósito.
- **Dono:** Uma família marcada por doença.
- **Uso:** Esconder quem a cidade não quer; guardar saco de contrabandista.
- **Perigo:** Tábua falsa na passarela, febre, água funda.
- **História:** A doença passou há dez anos. Eles não contaram a ninguém, porque sozinhos vivem melhor.
- **Recompensa:** Remédio de verdade, guarda de objeto, rota do brejo.
- **Cidade mais próxima:** Salmoura: o sal roubado passa uma noite aqui (2700 m).

### 5. A Laje

Oeste, segunda leva. Ponto x -3000, z 420; capim e mata; 82 m de altura; 260 m da estrada de Aldermere a Derradeira.

- **Referência:** [The Burren](https://en.wikipedia.org/wiki/The_Burren), [Poulnabrone dolmen](https://en.wikipedia.org/wiki/Poulnabrone_dolmen), [Holy well](https://en.wikipedia.org/wiki/Holy_well), [Clootie well](https://en.wikipedia.org/wiki/Clootie_well).
- **Material:** Calcário rachado, erva na fenda, pano amarrado em espinheiro.
- **Dono:** Uma ervateira que cobra em prata.
- **Uso:** Colher erva rara, água de poço escondido, promessa.
- **Perigo:** Tornozelo na fenda, nenhum lugar para se esconder, sede.
- **História:** O túmulo de portal é mais velho que a estrada. O poço enche na seca e esvazia na chuva.
- **Recompensa:** Erva que só nasce aqui, água limpa, moeda deixada, se tiver coragem.
- **Cidade mais próxima:** Aldermere: a gente da vila traz pão no primeiro dia frio. De Derradeira vêm os coveiros lavar as mãos (3029 m).

### 6. Estrada de Tábua

Oeste, primeira leva. Ponto x -4000, z 890; brejo e capim; 42 m de altura; 22 m da Derradeira a Salmoura, pelo brejo.

- **Referência:** [Corlea Trackway](https://en.wikipedia.org/wiki/Corlea_Trackway), [Bog body](https://en.wikipedia.org/wiki/Bog_body).
- **Material:** Prancha de carvalho rachado sobre trilho de bétula, turfa, água preta.
- **Dono:** Dois cortadores de turfa que trocam tábua por passagem.
- **Uso:** Única travessia seca do brejo; corte de turfa.
- **Perigo:** Tábua podre; fora dela se afunda; em cima dela se é visto.
- **História:** A turfa abriu e mostrou um homem com corda no pescoço e roupa inteira. É gente antiga, e a corda é nova demais.
- **Recompensa:** Turfa, broche do morto, ou a paz de tornar a cobri-lo.
- **Cidade mais próxima:** Derradeira: a turfa vai para lá; o corpo, se alguém pagar a cova (2987 m).

### 7. Cruz das Três Estradas

Oeste, terceira leva. Ponto x -4280, z 360; capim; 63 m de altura; 12 m da Derradeira a Salmoura, pelo brejo.

- **Referência:** [High cross](https://en.wikipedia.org/wiki/High_cross), [Muiredach's High Cross](https://en.wikipedia.org/wiki/Muiredach%27s_High_Cross).
- **Material:** Pedra talhada, gasta do lado do vento.
- **Dono:** A província, no papel; na prática, quem jura.
- **Uso:** Juramento, troca de refém, duelo.
- **Perigo:** Emboscada: é o único ponto por onde todos passam.
- **História:** Três faces contam três povos fazendo as pazes. A quarta está lisa.
- **Recompensa:** Ouvir um juramento e poder vendê-lo; salvo-conduto.
- **Cidade mais próxima:** Derradeira: condenado que chega à cruz tem um dia de vantagem (2671 m).

### 8. Torre Sem Porta

Norte, terceira leva. Ponto x 2370, z -4000; pinho; 6 m de altura; 999 m da trilha do gelo.

- **Referência:** [Broch](https://en.wikipedia.org/wiki/Broch), [Broch of Mousa](https://en.wikipedia.org/wiki/Broch_of_Mousa).
- **Material:** Pedra seca em parede dupla, escada dentro da parede.
- **Dono:** Uma loba, ou uma família de Hrafnvik, conforme o inverno.
- **Uso:** Abrigo de costa, defumar peixe.
- **Perigo:** Entrada de meio metro de altura; escada no escuro.
- **História:** É mais velha que Hrafnvik. Quem fez sabia de quem fugia, e não deixou escrito.
- **Recompensa:** Topo com vista da Boca, agulha de osso, peixe seco.
- **Cidade mais próxima:** Hrafnvik: dizem que as primeiras pedras do cais saíram daqui (1189 m).

### 9. Casa da Fumaça Baixa

Norte, primeira leva. Ponto x 480, z -2380; gelo; 285 m de altura; 1380 m da estrada de Aldermere a Aurelia.

- **Referência:** [Icelandic turf house](https://en.wikipedia.org/wiki/Icelandic_turf_house), [Blackhouse](https://en.wikipedia.org/wiki/Blackhouse).
- **Material:** Pedra embaixo, turfa em fiada, madeira de naufrágio, capim no telhado.
- **Dono:** Uma viúva hrafir, dois filhos e quatro ovelhas.
- **Uso:** Dormir, secar roupa, comer; ovelha na outra metade.
- **Perigo:** Fumaça que dá sono, neve que tranca a porta, comida contada.
- **História:** O marido saiu para contar as ovelhas. Eram cinco.
- **Recompensa:** Calor, sopa, roupa seca; cobra-se comida, trabalho ou favor.
- **Cidade mais próxima:** Hrafnvik: última casa antes do gelo; manda lã, recebe peixe (1315 m).

### 10. Pedra do Espelho

Norte, terceira leva. Ponto x -1500, z -3460; pinho e capim; 13 m de altura; 1060 m da trilha do gelo.

- **Referência:** [Pictish stone](https://en.wikipedia.org/wiki/Pictish_stone).
- **Material:** Laje de arenito gravada: bicho, espelho, meia-lua.
- **Dono:** Ninguém. Os pastores não encostam.
- **Uso:** Marco de caminho que ninguém mais faz.
- **Perigo:** Nevasca; gente que raspa pedra para vender.
- **História:** O bicho gravado não existe na ilha. O espelho está virado para o mar.
- **Recompensa:** Desenho para o caderno, que combina com outros dois.
- **Cidade mais próxima:** Ferrugal: um mestre de guilda paga pelo decalque, e não diz por quê (2853 m).

### 11. Pátio dos Mortos

Sul, segunda leva. Ponto x -350, z 1350; capim e mata; 12 m de altura; 79 m da estrada de Aldermere a Salmoura.

- **Referência:** [Parish close](https://en.wikipedia.org/wiki/Parish_close).
- **Material:** Granito escuro, ossuário de nichos, calvário de muitas figuras.
- **Dono:** O pároco e a irmandade do enterro.
- **Uso:** Enterrar, desenterrar depois de sete anos, guardar o crânio com nome.
- **Perigo:** Medo de peste: em ano ruim fecham o arco com você dentro.
- **História:** Faltou lugar para os mortos antes de faltar para os vivos. A vila mudou as casas, não as covas.
- **Recompensa:** Trabalho para coveiro; um crânio com nome errado, a corrigir.
- **Cidade mais próxima:** Salmoura: cede a cal que cobre os corpos e cobra por saco. De Aldermere vêm os mortos sem família (931 m).

### 12. As Filas e o Corredor

Interior, terceira leva. Ponto x 1750, z -1750; seco e pinho; 91 m de altura; 680 m da estrada de Aldermere a Aurelia.

- **Referência:** [Carnac stones](https://en.wikipedia.org/wiki/Carnac_stones), [Newgrange](https://en.wikipedia.org/wiki/Newgrange).
- **Material:** Pedra bruta em fila; câmara de laje sob monte de terra.
- **Dono:** Ninguém. Um pastor conta as pedras uma vez por ano.
- **Uso:** Calendário: num amanhecer do inverno a luz chega ao fundo.
- **Perigo:** Noite de gelo; ninguém dorme ali, e quem dormiu não explica.
- **História:** A conta do pastor sobe uma pedra a cada geração.
- **Recompensa:** Saber o dia certo; pigmento antigo na câmara.
- **Cidade mais próxima:** Hrafnvik: os velhos marcam o ano por aqui, e não admitem (1393 m).

### 13. Igreja do Machado

Noroeste, primeira leva. Ponto x -4570, z -1590; pinho; 57 m de altura; 349 m da Ferrugal a Derradeira.

- **Referência:** [Wooden churches of Maramureș](https://en.wikipedia.org/wiki/Wooden_churches_of_Maramure%C8%99), [Merry Cemetery](https://en.wikipedia.org/wiki/Merry_Cemetery).
- **Material:** Tora de carvalho escura, telha de madeira rachada, torre em agulha, cruz pintada.
- **Dono:** Carpinteiros rugais, uma irmandade de sete.
- **Uso:** Missa, sino pequeno, escola de encaixe sem prego.
- **Perigo:** Fogo: uma vela esquecida acaba com ela. Lobo no cemitério.
- **História:** Proibiram pedra ao povo da mata. Fizeram em madeira a torre mais alta do vale.
- **Recompensa:** Aprender encaixe, conserto de cabo e escudo, abrigo.
- **Cidade mais próxima:** Ferrugal: não usa um prego de lá, e a guilda tomou como ofensa (1155 m).

### 14. Parede do Juízo

Nordeste, segunda leva. Ponto x 3250, z -1300; cinza; 12 m de altura; 54 m da estrada de Aldermere a Aurelia.

- **Referência:** [Voroneț Monastery](https://en.wikipedia.org/wiki/Vorone%C8%9B_Monastery), [Churches of Moldavia](https://en.wikipedia.org/wiki/Churches_of_Moldavia).
- **Material:** Cal com pintura por fora: azul que resta, ocre, lado da chuva apagado.
- **Dono:** Duas irmãs pintoras e o que resta de um mosteiro.
- **Uso:** Ensinar quem não lê; parada de peregrino.
- **Perigo:** Andaime podre; cobrador que quer raspar um rosto.
- **História:** Uma família de Aurelia aparece entre os condenados. Já pagaram três vezes para cobrir.
- **Recompensa:** Azul, retrato, o nome por baixo da cal.
- **Cidade mais próxima:** Aurelia: a cidade paga a cal e reclama da pintura (1877 m).

### 15. Igreja das Colunas Emprestadas

Nordeste, terceira leva. Ponto x 3650, z 150; seco; 10 m de altura; 58 m da Aurelia a Ukhumar.

- **Referência:** [Densuș Church](https://en.wikipedia.org/wiki/Densu%C8%99_Church).
- **Material:** Coluna, lápide e degrau imperiais, empilhados sem ordem; torre grande demais.
- **Dono:** Uma aldeia de quarenta pessoas.
- **Uso:** Missa, abrigo de estrada, pedreira disfarçada.
- **Perigo:** Parede que se move; ladrão de mármore.
- **História:** Há um nome imperial de cabeça para baixo na porta. Ninguém sabe ler, e todos sabem que está errado.
- **Recompensa:** Inscrição que prova uma posse de terra em Aurelia.
- **Cidade mais próxima:** Ukhumar e Aurelia: as duas dizem que a pedra é delas (2674 m).

### 16. Salina do Fundo

Sul, segunda leva. Ponto x 920, z 2150; mata e capim; 241 m de altura; 231 m da Salmoura a Ukhumar.

- **Referência:** [Salina Turda](https://en.wikipedia.org/wiki/Salina_Turda), [Wieliczka Salt Mine](https://en.wikipedia.org/wiki/Wieliczka_Salt_Mine).
- **Material:** Galeria de sal cinza, escada de tora, capela cavada, lago parado.
- **Dono:** A Balança do Sal arrenda; um capataz manda.
- **Uso:** Sal de pedra, quando a salina de fora falha na chuva.
- **Perigo:** Tosse, vista queimada, teto que estala; contrabando armado.
- **História:** O sal conserva: o turno de sessenta anos atrás ainda está sentado na galeria de baixo.
- **Recompensa:** Sal, pagamento por turno, saída secreta para o lago.
- **Cidade mais próxima:** Salmoura: concorre com as famílias dos tanques, que gostariam de vê-la inundada (1227 m).

### 17. Aldeia dos Treze Ferrolhos

Oeste, terceira leva. Ponto x -4940, z 60; capim; 122 m de altura; 493 m da estrada de Aldermere a Derradeira.

- **Referência:** [Villages with fortified churches in Transylvania](https://en.wikipedia.org/wiki/Villages_with_fortified_churches_in_Transylvania), [Biertan fortified church](https://en.wikipedia.org/wiki/Biertan_fortified_church), [Viscri fortified church](https://en.wikipedia.org/wiki/Viscri_fortified_church), [Prejmer fortified church](https://en.wikipedia.org/wiki/Prejmer_fortified_church).
- **Material:** Reboco gasto sobre pedra, muro em anel, porta de carvalho com treze línguas de ferro.
- **Dono:** Vinte e duas famílias, uma chave por família.
- **Uso:** Guardar grão e toucinho numerado; fechar todos dentro.
- **Perigo:** Precisa de treze pessoas para abrir. Já faltou uma.
- **História:** A décima terceira chave é de uma família que foi embora, e a porta continua a pedir por ela.
- **Recompensa:** Toucinho, quarto de cerco para uma noite, a chave perdida como tarefa.
- **Cidade mais próxima:** Derradeira: é o que ela era antes de ser cidade; não gosta da comparação (2042 m).

### 18. Degraus do Desertor

Noroeste, segunda leva. Ponto x -2860, z -1470; pinho; 212 m de altura; 131 m da estrada de Aldermere a Ferrugal.

- **Referência:** [Poenari Castle](https://en.wikipedia.org/wiki/Poenari_Castle), [Rupea Citadel](https://en.wikipedia.org/wiki/Rupea_Citadel).
- **Material:** Pedra e tijolo quebrados em crista, escada longa.
- **Dono:** Cinco desertores e um que ainda monta guarda.
- **Uso:** Vigiar a estrada de Ferrugal, cobrar passagem.
- **Perigo:** A subida cansa e expõe; pedra rolada de cima.
- **História:** Os cinco esperam perdão. O sexto espera ordem.
- **Recompensa:** Vista do vale inteiro, soldo velho, carta de perdão a entregar.
- **Cidade mais próxima:** Ferrugal: sabe que estão lá e prefere não gastar gente (1856 m).

### 19. Campo dos Sem-Povo

Nordeste, primeira leva. Ponto x 2130, z -290; seco e cinza; 313 m de altura; 793 m da estrada de Aldermere a Aurelia.

- **Referência:** [Stećak](https://en.wikipedia.org/wiki/Ste%C4%87ak), [Radimlja](https://en.wikipedia.org/wiki/Radimlja).
- **Material:** Bloco de calcário de até dez toneladas, talhado: mão erguida, roda de dança, cervo, sol.
- **Dono:** Ninguém. Um pastor deixa as ovelhas aparar o capim.
- **Uso:** Pasto, promessa, parada de quem atravessa a serra.
- **Perigo:** Céu aberto, raio, e lobo que usa as pedras como você usaria.
- **História:** Um povo inteiro enterrado, e nenhuma casa dele em toda a ilha.
- **Recompensa:** Moldes das figuras; uma pedra está virada para o lado errado.
- **Cidade mais próxima:** Aldermere: o pastor é de lá e vende a lã na vila. Em Aurelia alguém paga por figura cortada, e cortar tem consequência (2150 m).

### 20. Kulla dos Dremi

Noroeste, primeira leva. Ponto x -1840, z -2910; pinho; 98 m de altura; 1460 m da trilha do gelo.

- **Referência:** [Tower houses in the Balkans](https://en.wikipedia.org/wiki/Tower_houses_in_the_Balkans).
- **Material:** Pedra cinza, janela de palmo, varanda de madeira só no alto, telhado de laje.
- **Dono:** A família Dremi, em dívida de sangue há três gerações.
- **Uso:** Morar, criar cabra, receber hóspede: o hóspede é sagrado.
- **Perigo:** Sair antes da hora quebra a proteção. O outro lado espera na curva.
- **História:** Os homens da casa não saem de dia há dois anos. As mulheres lavram e carregam a água.
- **Recompensa:** Cama, comida, apadrinhar a trégua, ou vender a hora em que alguém sai.
- **Cidade mais próxima:** Ferrugal: a guilda compra a lã dos dois lados e não se mete (2419 m).

### 21. Celas do Vale da Sede

Sudeste, segunda leva. Ponto x 2410, z 2890; areia e seco; 112 m de altura; 46 m da Salmoura a Ukhumar.

- **Referência:** [Rock-hewn Churches of Ivanovo](https://en.wikipedia.org/wiki/Rock-hewn_Churches_of_Ivanovo).
- **Material:** Arenito cavado, afresco no teto, escada de mão.
- **Dono:** Dois eremitas e um ladrão que virou eremita.
- **Uso:** Rezar, guardar água que pinga, esconder viajante.
- **Perigo:** Queda; a escada é recolhida ao anoitecer.
- **História:** A pintura do teto continua numa sala que desabou para fora.
- **Recompensa:** Água, silêncio, um rosto pintado que alguém procura.
- **Cidade mais próxima:** Ukhumar: o zigurate quer saber quem pintou aquele azul (2203 m).

### 22. O Cavaleiro

Interior, segunda leva. Ponto x 1120, z 1230; mata; 173 m de altura; 326 m da estrada de Aldermere a Ukhumar.

- **Referência:** [Madara Rider](https://en.wikipedia.org/wiki/Madara_Rider).
- **Material:** Relevo talhado no paredão, gasto de chuva.
- **Dono:** Ninguém.
- **Uso:** Marco visível da estrada; ninguém acampa embaixo.
- **Perigo:** Pedra que cai; bando que usa a trilha de cima.
- **História:** Cavalo, leão e um homem sem rosto. O rosto não gastou: foi tirado.
- **Recompensa:** Trilha de cima, com vista; inscrição que não se lê.
- **Cidade mais próxima:** Aldermere: criança é levada para vê-lo uma vez, e volta calada (1664 m).

### 23. Aldeia da Cisterna

Sul, terceira leva. Ponto x 1970, z 2110; seco; 159 m de altura; 498 m da Salmoura a Ukhumar.

- **Referência:** [Hum, Croatia](https://en.wikipedia.org/wiki/Hum,_Croatia), [Motovun](https://en.wikipedia.org/wiki/Motovun).
- **Material:** Pedra clara, rua de pedra, torre de sino e uma cisterna.
- **Dono:** Dezessete pessoas e um conselho.
- **Uso:** Azeite, vinho pouco, pousada.
- **Perigo:** Água contada por balde; rixa que a visita desperta.
- **História:** Cabe toda dentro do muro. Ninguém nasceu ali em onze anos.
- **Recompensa:** Azeite, voto no conselho, sino para tocar.
- **Cidade mais próxima:** Salmoura: troca azeite por sal e discute o peso (2276 m).

### 24. Encosta das Janelas

Sul, terceira leva. Ponto x -1100, z 1950; capim; 296 m de altura; 227 m da Derradeira a Salmoura, pelo brejo.

- **Referência:** [Berat](https://en.wikipedia.org/wiki/Berat), [Gjirokastër](https://en.wikipedia.org/wiki/Gjirokast%C3%ABr).
- **Material:** Cal, madeira escura, laje no telhado, janela sobre janela.
- **Dono:** Pescadores que subiram quando a água levou a rua de baixo.
- **Uso:** Morar, vigiar o lago, carregar água com burro.
- **Perigo:** Rua em escada, vizinho que ouve tudo; quem deve é visto.
- **História:** Contam as luzes da frente toda noite. Uma janela acende numa casa vazia.
- **Recompensa:** Rumor certo, quarto com vista do lago.
- **Cidade mais próxima:** Salmoura: ver a encosta acesa é como o barco acha o canal (865 m).

### 25. Mosteiro da Horta Fria

Interior, segunda leva. Ponto x -1350, z -1800; gelo; 238 m de altura; 759 m da estrada de Aldermere a Ferrugal.

- **Referência:** [Studenica Monastery](https://en.wikipedia.org/wiki/Studenica_Monastery), [Dečani Monastery](https://en.wikipedia.org/wiki/De%C4%8Dani_Monastery).
- **Material:** Pedra e tijolo em faixa, muro baixo, refeitório, horta.
- **Dono:** Um abade e catorze irmãos.
- **Uso:** Remédio, cópia de livro, cama; cobra silêncio, trabalho e confissão.
- **Perigo:** A confissão é anotada. Neve fecha a porta.
- **História:** Um dos livros copiados é a lista de quem já confessou, e o quê.
- **Recompensa:** Cura, livro, comida de inverno.
- **Cidade mais próxima:** Aldermere: manda doente; recebe remédio e segredo (2250 m).

### 26. Cidade Cavada

Sudeste, segunda leva. Ponto x 3300, z 1900; areia; 207 m de altura; 292 m da estrada de Aldermere a Ukhumar.

- **Referência:** [Vardzia](https://en.wikipedia.org/wiki/Vardzia).
- **Material:** Arenito aberto em andares, túnel, adega, igreja no fundo.
- **Dono:** Fugidos de Ukhumar, monges e um bando, em andares diferentes.
- **Uso:** Refúgio, adega fria, passagem.
- **Perigo:** Queda de vinte metros; túnel que muda de dono à noite.
- **História:** Metade da frente caiu num tremor. Hoje se vê o quarto de todos.
- **Recompensa:** Água funda, saída secreta, aliança com um dos três.
- **Cidade mais próxima:** Ukhumar: metade dos que moram aqui fugiu de lá (1501 m).

### 27. As Cinco Torres

Norte, segunda leva. Ponto x 1220, z -2180; gelo e pinho; 226 m de altura; 1045 m da estrada de Aldermere a Aurelia.

- **Referência:** [Svan towers](https://en.wikipedia.org/wiki/Svan_towers).
- **Material:** Pedra escura, torre por família, neve no beiral.
- **Dono:** Cinco famílias; uma torre está fechada.
- **Uso:** Guardar grão, arma e morto até o degelo.
- **Perigo:** Avalanche; inverno que prende quem chegou tarde.
- **História:** Quem morre no inverno espera no alto da torre. A quinta família nunca desceu os seus.
- **Recompensa:** Grão, corda, caminho do passo.
- **Cidade mais próxima:** Hrafnvik: aldeia de cima e cidade de baixo trocam peixe por queijo (1009 m).

### 28. Morro da Estaca

Sul, terceira leva. Ponto x -1800, z 1700; capim; 97 m de altura; 625 m da Derradeira a Salmoura, pelo brejo.

- **Referência:** [Kernavė](https://en.wikipedia.org/wiki/Kernav%C4%97), [Hillfort](https://en.wikipedia.org/wiki/Hillfort).
- **Material:** Terra batida, rampa, estaca podre.
- **Dono:** Caçadores, na estação; saqueadores, no resto.
- **Uso:** Acampar alto, vigiar o brejo.
- **Perigo:** Terra que escorrega, estaca que cede.
- **História:** Há uma estrada debaixo d’água até o brejo. Só o morro sabe onde ela começa.
- **Recompensa:** A estrada de baixo d’água; vista longa.
- **Cidade mais próxima:** Salmoura: caçadores vendem lá, saqueadores também (1608 m).

### 29. Aldeia da Tora

Centro, segunda leva. Ponto x -1800, z -760; pinho; 324 m de altura; 352 m da estrada de Aldermere a Ferrugal.

- **Referência:** [Vlkolínec](https://en.wikipedia.org/wiki/Vlkol%C3%ADnec), [Wooden churches of Southern Lesser Poland](https://en.wikipedia.org/wiki/Wooden_churches_of_Southern_Lesser_Poland).
- **Material:** Tora com barro na junta, telha de madeira, sino de incêndio.
- **Dono:** Lenhadores com concessão.
- **Uso:** Tora, tábua, resina.
- **Perigo:** Fogo: o sino toca para ele antes de tocar para ataque.
- **História:** A casa do meio nunca foi refeita. Ali começou, e ali mora quem começou.
- **Recompensa:** Madeira, cabo, trabalho de serra.
- **Cidade mais próxima:** Aldermere: vende tábua para a vila e pega trigo (1954 m).

### 30. Povoado da Estaca Baixa

Sul, primeira leva. Ponto x -1410, z 2560; capim; -6 m de altura; 254 m da Derradeira a Salmoura, pelo brejo.

- **Referência:** [Biskupin](https://en.wikipedia.org/wiki/Biskupin).
- **Material:** Tora e junco sobre a lama, rua de tronco, casa em fileira.
- **Dono:** Nove famílias de pesca.
- **Uso:** Peixe, junco, reparo de rede.
- **Perigo:** Madeira que apodrece em doze anos; lama; ladrão de canoa.
- **História:** São os que não couberam em Salmoura. A rua dá a volta e termina onde começa, para ninguém ser o último.
- **Recompensa:** Peixe, canoa emprestada, cama úmida.
- **Cidade mais próxima:** Salmoura: come o peixe daqui e chama o povo de lama (1145 m).

### 31. O Anel Vazio

Norte, primeira leva. Ponto x 2440, z -3040; gelo e pinho; 256 m de altura; 1284 m da estrada de Aldermere a Aurelia.

- **Referência:** [Viking ring fortress](https://en.wikipedia.org/wiki/Viking_ring_fortress), [Trelleborg (Slagelse)](https://en.wikipedia.org/wiki/Trelleborg_(Slagelse)).
- **Material:** Barranco de terra em círculo perfeito, quatro portas, marca de casas no chão.
- **Dono:** Ninguém. Um cavalo sem dono pasta dentro.
- **Uso:** Abrigo de vento; ler as marcas.
- **Perigo:** Névoa: as quatro portas são iguais, e sai-se pela errada.
- **História:** Coube um exército. Não há osso, nem cinza, nem ferro: foram embora em ordem.
- **Recompensa:** Pregos de barco, caminho para a costa.
- **Cidade mais próxima:** Hrafnvik: ninguém de lá diz que foram os seus (885 m).

### 32. Pavilhão do Rei Nenhum

Centro, terceira leva. Ponto x 1340, z -570; pinho e seco; 343 m de altura; 500 m da estrada de Aldermere a Aurelia.

- **Referência:** [Santa María del Naranco](https://en.wikipedia.org/wiki/Santa_Mar%C3%ADa_del_Naranco), [San Miguel de Lillo](https://en.wikipedia.org/wiki/San_Miguel_de_Lillo).
- **Material:** Arenito dourado, arco alto, sala de cima aberta nas duas pontas.
- **Dono:** Ninguém; um pastor guarda feno embaixo.
- **Uso:** Mirante e abrigo de vento.
- **Perigo:** Piso de cima cansado; quem acampa é visto de longe.
- **História:** Tem trono de pedra e não tem porta de palácio. Fizeram para olhar, e não se sabe o quê.
- **Recompensa:** Vista das duas estradas, medalhão talhado.
- **Cidade mais próxima:** Aldermere: a vila diz que é de Aurelia, e Aurelia diz que é da vila (1456 m).

### 33. Aldeia dos Celeiros Altos

Centro, primeira leva. Ponto x -1110, z 100; capim; 83 m de altura; 21 m da estrada de Aldermere a Derradeira.

- **Referência:** [Hórreo](https://en.wikipedia.org/wiki/H%C3%B3rreo), [Calvary (monument)](https://en.wikipedia.org/wiki/Calvary_(monument)).
- **Material:** Granito, pilar com roda de pedra contra rato, ripa, telha; cruz de encruzilhada.
- **Dono:** Seis famílias de lavoura.
- **Uso:** Guardar milho-miúdo e centeio fora da umidade.
- **Perigo:** Roubar celeiro é crime de fome: não se julga, resolve-se.
- **História:** Cada celeiro tem uma cruz na ponta. Numa delas riscaram o nome do dono, e o grão continua lá.
- **Recompensa:** Pão, semente, trabalho de debulha.
- **Cidade mais próxima:** Aldermere: guarda aqui o que não cabe no celeiro da vila (1114 m).

### 34. Aldeia Debaixo da Pedra

Nordeste, terceira leva. Ponto x 2350, z 600; seco; 205 m de altura; 709 m da estrada de Aldermere a Ukhumar.

- **Referência:** [Monsanto (Idanha-a-Nova)](https://en.wikipedia.org/wiki/Monsanto_(Idanha-a-Nova)).
- **Material:** Bloco de granito maior que a casa, parede só onde falta pedra.
- **Dono:** Oito famílias de cabreiro.
- **Uso:** Queijo, sombra, passagem de serra.
- **Perigo:** Sede; pedra que se move um dedo por ano.
- **História:** A pedra da casa do meio desceu numa noite. Medem com um palito, e o palito está partido.
- **Recompensa:** Sombra, queijo, atalho entre blocos.
- **Cidade mais próxima:** Aldermere: desce uma vez por mês com queijo (2425 m).

### 35. Ermida dos Dois Lados

Sudeste, terceira leva. Ponto x 2960, z 2770; areia; 124 m de altura; 137 m da Salmoura a Ukhumar.

- **Referência:** [San Baudelio de Berlanga](https://en.wikipedia.org/wiki/San_Baudelio_de_Berlanga).
- **Material:** Arenito, arco em ferradura, uma coluna que abre como palmeira.
- **Dono:** Um casal de povos diferentes.
- **Uso:** Rezar nas duas línguas, dar água.
- **Perigo:** Os dois lados desconfiam; já puseram fogo na porta.
- **História:** A porta tem duas fechaduras. Cada povo guardou uma chave, e o casal guarda as duas.
- **Recompensa:** Água, tradução, salvo-conduto entre Aurelia e Ukhumar.
- **Cidade mais próxima:** Ukhumar: peregrino passa sem dizer o nome (1644 m).

### 36. Igreja do Gado Fora

Nordeste, segunda leva. Ponto x 2060, z -1230; seco e cinza; 104 m de altura; 144 m da estrada de Aldermere a Aurelia.

- **Referência:** [Thiérache](https://en.wikipedia.org/wiki/Thi%C3%A9rache).
- **Material:** Tijolo e pedra, torre redonda no canto, fresta.
- **Dono:** A aldeia, quando corre para dentro.
- **Uso:** Missa e cerco; no andar de cima, forno e cama.
- **Perigo:** Planície sem esconderijo; o gado fica fora, e o ladrão sabe.
- **História:** Na última vez deixaram um homem com o gado. Ele bateu até de manhã.
- **Recompensa:** Abrigo de cerco, pão, a tarefa de achar o nome dele.
- **Cidade mais próxima:** Hrafnvik: a gente de lá desce para trocar peixe seco por boi no dia da missa. Aurelia cobra o imposto e não defende (1965 m).

### 37. Praça do Imposto

Nordeste, segunda leva. Ponto x 3280, z -2220; cinza; 8 m de altura; 137 m da estrada de Aldermere a Aurelia.

- **Referência:** [Bastide](https://en.wikipedia.org/wiki/Bastide).
- **Material:** Pedra clara, rua em grade, praça com arcada.
- **Dono:** Um cobrador de Aurelia e duas famílias inimigas.
- **Uso:** Feira de oito em oito dias: vinho, mula, ferro.
- **Perigo:** Peso falso, faca entre bancas.
- **História:** A grade tem quarenta lotes e vinte casas. A cidade grande cobra pelos quarenta.
- **Recompensa:** Troca justa em dia certo, contrato, rumor.
- **Cidade mais próxima:** Aurelia: parada obrigatória; o imposto daqui paga o azeite de lá (1311 m).

### 38. Aldeia que Cai

Sudeste, segunda leva. Ponto x 3900, z 900; seco; 45 m de altura; 62 m da Aurelia a Ukhumar.

- **Referência:** [Civita di Bagnoregio](https://en.wikipedia.org/wiki/Civita_di_Bagnoregio), [Pitigliano](https://en.wikipedia.org/wiki/Pitigliano).
- **Material:** Tufo cortado, casa meio cavada, adega em baixo.
- **Dono:** Trinta pessoas, os que não saíram.
- **Uso:** Vinho de adega fria, cisterna funda.
- **Perigo:** A borda perde uma casa por inverno.
- **História:** Sorteiam quem muda para dentro. Há um que pede para ficar na borda.
- **Recompensa:** Adega, água, objeto que a queda descobre.
- **Cidade mais próxima:** Ukhumar: compra o vinho e não manda pedreiro (1885 m).

### 39. Fazenda dos Cones

Sudeste, segunda leva. Ponto x 5600, z 3120; areia; 34 m de altura; 283 m da trilha do farol.

- **Referência:** [Trullo](https://en.wikipedia.org/wiki/Trullo).
- **Material:** Pedra seca em cone, cal, muro de oliveira.
- **Dono:** Uma família arrendatária.
- **Uso:** Azeite, amêndoa, sombra, água de cisterna.
- **Perigo:** Sede, víbora no muro, fiscal.
- **História:** Sem argamassa de propósito: tira-se uma pedra e a casa deixa de existir antes do fiscal chegar.
- **Recompensa:** Azeite, água, esconderijo.
- **Cidade mais próxima:** Ukhumar: cobra por casa em pé (1105 m).

### 40. A Rocha do Império

Sudeste, terceira leva. Ponto x 6870, z 3400; areia; 41 m de altura; 177 m da trilha do farol.

- **Referência:** [Monemvasia](https://en.wikipedia.org/wiki/Monemvasia), [Mani Peninsula](https://en.wikipedia.org/wiki/Mani_Peninsula).
- **Material:** Pedra parda, muro sobre a rocha, uma passagem só, torre de rixa.
- **Dono:** Um comandante sem império e doze famílias.
- **Uso:** Vigiar a costa, cobrar barco.
- **Perigo:** Passagem estreita sobre o mar; vento; as torres atiram entre si.
- **História:** Nunca souberam oficialmente que o império acabou. Alguém sabe, e não disse.
- **Recompensa:** Selo imperial que ainda vale em Aurelia, passagem de barco.
- **Cidade mais próxima:** Ukhumar: vende água a ela por ouro velho (2391 m).
