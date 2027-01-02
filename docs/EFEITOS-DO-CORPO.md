# Efeitos do corpo: na tela, no som e na ficha

**Mudou em 01/01/2027, no branch `interface/redesenho`:** na interface nova aprovada por Felipe, os estados voltam à HUD como círculos pequenos em cima da vida, e a armadura como terceira barra. O que segue descreve a `main`.

Pedido de Felipe, 31/12/2026, com uma prancha de conceito: congelamento, água e sujeira, fome, sede e doença, cada um em três fases, sentidos na imagem e no som. **A HUD não tem ícone de estado**: severidade e efeito ficam na ficha do personagem (C).

No mesmo dia a barra de integridade da armadura saiu da HUD e o desgaste virou o sexto estado, com som de item quebrando e linha na ficha. A primeira imagem dela, uma moldura de ferrugem, foi recusada por Felipe em 31/12: forte demais, quebrava a imersão e a paleta. Os outros cinco estão aprovados. A segunda, trinca fina, também foi recusada. A que ficou, escolhida por ele entre três: ferrugem apagada, só nos cantos, na luz da cena.

| Parte | Arquivo |
|---|---|
| Fase de cada estado, texto da ficha | `src/v8/89zzz-estados.js` (`V8.estados.corpo()` e `.agora()`) |
| Imagem e som | `src/v8/89zzzz-corpo-na-tela.js` |
| Folhas de gelo, gota, lama, veia, rachadura e ferrugem | `assets/corpo-tela/`, desenhadas por `ferramentas/efeitos/assa.py` |
| Cortes de som | `ferramentas/som/corpo.py` |

O bloco de estados da ficha é separado do resto: `V8.estados.bloco(topo, altura)` devolve o título e a lista prontos. Quem mudar a ficha só muda onde ele é chamado (`ficha()`, no mesmo arquivo).

## Onde começa cada fase

Nenhuma regra mudou. As fases 2 e 3 são os limites em que o jogo já cobrava alguma coisa; a fase 1 é aviso novo, sem custo no corpo.

| Estado | 1, inicial | 2, moderada | 3, crítica |
|---|---|---|---|
| Frio (0 a 100) | acima de 45 | acima de 62 | acima de 82 |
| Fome e sede (100 é cheio) | abaixo de 32 | abaixo de 20 | abaixo de 6 |
| Água e sujeira | roupa úmida (15) ou sujeira 25 | molhado (40) **ou** imundo | molhado **e** imundo |
| Doença | até 4 min sem tratar | de 4 a 9 min | depois de 9 min; duas doenças sobem uma fase |
| Armadura do corpo (100 é nova) | abaixo de 50 | abaixo de 25: segura 40% menos | em 0: segura 30% do que devia |

A água e a lama são duas camadas: chuva sem lama dá só gota, lama seca dá só mancha. Por isso atravessar um rio limpo nunca chega à fase 3.

## O que se vê e se ouve

| Estado | 1 | 2 | 3 |
|---|---|---|---|
| Frio | azul pálido, gelo nos cantos; um fôlego gelado, vento na roupa | penas de gelo pela beira, beira turva; dente batendo | moldura grossa de gelo, meio mais escuro; fôlego fraco, coração lento |
| Água e sujeira | gotas finas e pó; pingo | fios que escorrem, respingo de lama embaixo; pingo, passo em poça ou na lama | lama esfregada nos cantos, beira borrada; passo pesado na lama |
| Fome | cor desbota, beira escurece; ronco leve | quase sem cor, canto fechado; ronco | visão de túnel, meio lavado; coração surdo, zumbido baixo |
| Sede | âmbar, tremor de calor leve; fôlego seco | onda de calor, contraste queimado; fôlego seco e forte | claro que estoura, visão dupla, barro rachado na beira; coração acelerado |
| Doença | verde de bile na beira; uma tosse | mancha escura que pulsa, veias nos cantos, beira tonta; duas tosses | visão ondulada, cores separadas; duas tosses, sussurro, mundo abafado |
| Armadura de metal | ferrugem apagada na ponta dos cantos; chapa que estala | ela avança um pouco; chapa e corrente que soltam, chacoalho quando leva golpe | cantos tomados, centro e lados livres; a peça parte e cai, malha solta no passo |
| Couro e pano | a mesma mancha; costura que range | a mesma mancha; rasgo | a mesma mancha; rasgo fundo e fivela que cai |

A imagem cresce sem degrau (0 a 3) e segue o corpo com atraso de uns segundos. Sozinho, cada estado aparece inteiro, como foi aprovado em 31/12.

### Regra da imagem com mais de um estado (Felipe, 01/01/2027): não quebrar a imersão

Até 31/12 os estados somavam inteiros, e três moderados já cobriam a beira e tiravam a cor do meio. Agora vale na tela a mesma ideia do som, um dono só (`V8.corpoTela.reparte`):

1. **O dono é o mais forte**; no empate, doença, frio, sede, fome, água e sujeira, armadura. Acompanhado, ele cede até 22%. Só perde a vez para quem passar dele com folga, e a troca leva alguns segundos.
2. **O segundo fica com 45%**, e nunca passa do desenho da fase 1. O terceiro com 28% e os outros com 18%: resto de cor, sem desenho.
3. **Cada marca no seu lugar:** onde há gelo não entra gota, lama, rachadura, veia nem ferrugem; onde há lama não entram as três últimas.
4. **O meio da tela volta a ser o mundo**, com cor e sem gota na frente do personagem. A beira não fecha em preto: guarda ao menos 42% da luz da cena.
5. **Gelo mais transparente** quando divide a tela.
6. **Dor, veneno e calor contam** na divisão, porque pintam a mesma beira. Veneno e calor recuam até um terço quando o corpo já está na tela. A dor do golpe não muda.

Água e lama contam como um estado só. Nada disto mexe em regra, ficha ou som: a severidade certa de cada um está na ficha (C).

### Regra do som (Felipe, 31/12): ilustra e não cansa

1. **Um sinal quando a fase piora.** Na fase 1 é o único.
2. **Depois, só o dono fala.** Dono é o estado de fase mais alta; no empate, doença, frio, sede, fome, água e sujeira. Os outros dão um sinal baixo ao piorar e calam; com o dono na fase 3, nem isso.
3. **Volta cada vez mais rara.** De 55 a 110 s na primeira vez, até o triplo disso enquanto nada muda. Nunca dois sinais em menos de 22 s.
4. **Nada fica tocando.** O coração dá umas nove batidas ao entrar na fase 3 e cinco quando o sinal volta; vento, zumbido e sussurro baixam para um quinto em meio minuto; o abafado da febre dura 40 s.
5. **No pé, um som só**, o mais forte entre lama, poça e malha solta: dez passos para dar a notícia, depois um em sete (um em dezesseis na malha).
6. **No perigo, silêncio**, para a criatura ser ouvida.

A gravação de mãos se esfregando saiu do frio, inclusive do calafrio antigo. Em simulação de 10 minutos parado, doença 3 foi de 156 sinais para 10, e frio, fome e sede juntos de 81 para 5 (`X.log` em `V8.corpoTela.som` mostra o que tocou).

## Custo

Com o corpo inteiro, nada. Com qualquer estado, uma cópia do quadro e um desenho de tela cheia, um só para todos; estado ausente não é calculado. **Não medido no M1**: o jogo é limitado pela placa, ponto a ponto da tela, então é a primeira coisa a medir. `V8.corpoTela.liga=false` desliga na hora, para comparar.

"Reduzir movimento", nos ajustes, para a onda de calor, a pulsação, o balanço da febre, a água que escorre e a visão dupla.

## Testar

Console do jogo (com o modo deus desligado, que cura o corpo a cada quadro):

- `corpo fome 2`, `corpo frio 3`, `corpo agua 1`, `corpo sede 3`, `corpo doenca 2`
- `corpo armadura 3` quebra a armadura que está no corpo (trapo não protege nada e não conta como estado)
- `corpo tudo 1` põe todos; `corpo limpo` tira tudo; `corpo` diz em que fase cada um está

## O que saiu da HUD

Todos os ícones de estado, não só os cinco: sangrando, envenenado, osso quebrado, calor, exausto e furtivo também foram para a ficha. O que ainda avisa cada um na hora: sangue e dor escurecem a beira em vermelho; veneno, em verde; calor, em âmbar; osso quebrado diz uma frase e trava o passo. **Exausto não tem sinal nenhum fora da ficha.** A barra de integridade da armadura também saiu: o número exato continua no inventário. A barra de vida e fôlego também deixou de ficar presa na tela só porque há um estado ligado.

Vida e fôlego, que sobraram, foram para o canto de baixo à esquerda (versão 1 de três, escolhida por Felipe em 31/12): cor lisa e fio fino, sem ícone, textura nem sombra. O desenho está em `src/v8/89j-hud.js`.

## Textos da ficha corrigidos

Os números agora seguem a conta do jogo: a fome moderada tira 20% da força (dizia 10%) e a extrema 30% (dizia 20%); frio, sede e doença também tiram força, e não diziam; a febre da névoa se cura com infusão de branca-de-cova (dizia chá de amarga).

## A decidir

A prancha dá a cada estado um efeito que o jogo não tem. Nada disto foi posto:

- **Doença:** perda contínua de vida. Hoje só a ferida infeccionada tira vida.
- **Fome:** sem regeneração de vigor. Hoje a fome não mexe na volta do fôlego.
- **Sede:** fadiga extrema. Hoje a sede atrasa o fôlego, mas não cansa.
- **Sujeira:** risco de infecção. Hoje a sujeira só muda preço e cheiro.

O desgaste em si não mudou: um ponto por golpe levado e 15% ao morrer. Trocar de armadura ou consertar não faz som de quebra.

Som sem gravação própria: queixo batendo (feito de estalos de pedra) e estômago (feito do gargarejo). Se não convencerem, o melhor é gravar no celular.
