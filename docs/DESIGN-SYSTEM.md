# Design system do Barathrum

31/12/2026. Tirado das telas que Felipe aprovou (inventário de 31/12, HUD da barra inferior, título e pausa). Nada aqui é desenho novo: são os valores que já estavam espalhados pelos módulos, com nome. Tokens em `src/v8/00e-ui.js` (variáveis `--b-*`); componentes em `src/v8/89zzzy-sistema-interface.js`, que carrega depois de todos os `89zzz*`.

Regra: tela nova ou ajuste lê os tokens. Número solto numa tela (cor, espaço, tamanho) é defeito.

## Cor

| Token | Valor | Uso |
|---|---|---|
| `--b-fundo` | `#0a0806` | fundo atrás das telas, cor da janela do app |
| `--b-painel` | `rgba(10,9,8,.5)` | painel da ficha (inventário e loja) |
| `--b-painel-borda` | `rgba(205,191,159,.06)` | fio de dentro do painel |
| `--b-casa` | `rgba(7,7,6,.5)` | casa de item com coisa |
| `--b-casa-vazia` | `rgba(7,7,6,.22)` | casa de item vazia (inventário) |
| `--b-casa-hud-vazia` | `rgba(8,7,6,.34)` | casa vazia da barra da HUD |
| `--b-casa-borda` | `rgba(205,191,159,.10)` | contorno de 1 px da casa |
| `--b-casa-cheia-borda` | `rgba(201,163,106,.72)` | casa do cinto com coisa |
| `--b-casa-sel` | `#f4ecd9` | casa escolhida: contorno de 2 px e brilho |
| `--b-ouro` / `--b-ouro-fio` | `#c9a36a` / `rgba(201,163,106,.55)` | fio dourado, aba escolhida, barra de conserva |
| `--b-fio` | `rgba(226,208,172,.42)` | fio que morre nas pontas (título, foco do menu) |
| `--b-texto` | `#e6ddcb` | texto principal |
| `--b-texto-2` | `#cbc2b0` | texto de apoio, item do menu fora de foco |
| `--b-texto-3` | `#aea493` | legenda, rótulo, aviso em itálico |
| `--b-texto-off` | `#6f675b` | desligado (nunca some: só esmaece) |
| `--b-perigo` | `#b8433a` | perigo, vida baixa, quebrado |
| `--b-cura` | `#7fae74` | cura, ganho |
| `--b-frio` | `#8fb3c9` | frio, molhado |
| `--b-doenca` | `#a3a257` | doença, veneno |
| `--b-lume` | `#e8d6a6` | número de Lume |
| raridade | comum `#cbc2b0`, incomum `#5fae74`, raro `#6d9be8`, épico `#e08a34`, lendário `#d0263c` | só na linha da raridade, nunca no nome inteiro |

## Espaço

Escala de 4: `--b-e1` 4, `--b-e2` 8, `--b-e3` 12, `--b-e4` 16, `--b-e5` 24, `--b-e6` 32, `--b-e7` 48, `--b-e8` 64 (px na tela de 1440×900).

## Tamanhos oficiais

| Peça | Medida |
|---|---|
| Tela de página (inventário, personagem, loja) | 1440 × 900, encolhe ou cresce inteira com a janela (`--b-escala`) |
| Margem lateral da página | 131 px dos dois lados |
| Casa de item | 92 px, intervalo de 9 px, grade de 6 colunas: 597 px |
| Ficha | 526 × 722 px, alinhada em cima com a grade (125) e embaixo com o cinto (847) |
| Casa da HUD | 5 u (u = 1 % da altura da janela: 45 px em 900), intervalo de 0,5 u; 10 casas, de 1 a 0 |
| Título de página | Alegreya 38/44 em todas as telas (decisão de Felipe, 31/12); Cinzel só no logo, no nome do lugar do loading e nas cartas |
| Nome na ficha | Alegreya 42/48 (inventário), 38/44 (loja, que tem mais linhas) |
| Corpo | Alegreya 17 |
| Legenda | Alegreya 13 |
| Número em casa (quantidade, preço) | Alegreya Sans 600, 16 (14 no preço da loja) |

## Componentes

| Componente | Como é |
|---|---|
| Casa de item | `--b-casa`, contorno 1 px `--b-casa-borda`; ícone em 86 % (7 % de respiro); vazia em `--b-casa-vazia`; escolhida com contorno 2 px `--b-casa-sel` e brilho de 22 px |
| Casa reservada (montaria, Lume) | a casa do cinto, com o mesmo contorno dourado; não arrasta, não recebe, não esvazia |
| Vida e fôlego | canto de baixo à esquerda, com o topo da vida no topo das casas: vida de 23 × 1,4 u, fôlego de 18,4 × 0,8 u, 0,55 u entre elas. Cor lisa, fio de 1 px, sem ícone, textura ou sombra. Crescem com nível e item até 1,9 vez e param antes das casas. Armadura e estados ficam na ficha (C) |
| Casa da HUD | a mesma casa em 5 u; ícone em 82 %; quantidade no canto de baixo à direita; número da tecla embaixo, fora da casa e nunca cortado |
| Ficha | painel `--b-painel`; arte em cima, nome, linha de raridade e jeito, números ou linhas, fio, texto de história; ação presa embaixo |
| Modal de compra e venda | caixa pequena no centro, sem véu e sem losango; Sim e Não, o botão em foco com fio dourado; Esc, Não e clique fora cancelam sem mexer em nada |
| Aba | texto com fio dourado embaixo da escolhida |
| Botão de texto (`.v8b`) | texto, fio embaixo no foco; destrutivo só com confirmação |
| Legenda e fala | sem caixa; o texto fica acima da barra da HUD e o escurecido nasce na base da tela, por trás de toda a interface |
| Prompt de interação | tecla mais verbo, centro de baixo, acima da barra |

## Ícones

Mesmo peso, mesma luz (de cima à esquerda), mesmo enquadramento (o objeto ocupa 82 a 86 % da casa), sem emoji, sem pictograma chapado. Casa vazia não mostra glifo (o × da munição e a cruzinha da segunda mão saíram da barra).

### Figuras do minimapa (aprovadas por Felipe em 01/01/2027)

Desenho em `src/v8/89zzv-icones-mapa.js`; quem cola é `src/v8/89zzv-minimapa.js`. Folha: `previas/minimapa-icones/4-folha-entalhe.jpg`.

- Peça entalhada em osso, sem placa e sem vermelho: cheia, luz de cima à esquerda, detalhes em sulcos escuros, contorno escuro de 2,6 em 24.
- Oito figuras: banca, masmorra, fogueira, cidade, estalagem, poço, coletável e ameaça.
- Coletável é uma figura só, em cinza, para planta, lenha, minério e peixe.
- Inimigo não aparece um a um: os que andam a menos de 18 m uns dos outros são um grupo, marcado no meio por uma ameaça. Longe demais, a ameaça encosta na borda.
- Gente, montaria, porta comum e chefe não aparecem no minimapa.
- Tamanho em u (1 u = 1 px na janela de 900): coletável 19, banca, fogueira e poço 20, masmorra, estalagem e ameaça 21, cidade 24.
- Cada figura é pintada uma vez por tamanho e guardada; no quadro, só `drawImage`.
- O mapa do M é outra mão: tinta em pergaminho (`89zb-carta.js`). Não usa estas figuras.

## Texto

Português direto. Número com vírgula (`1,6 kg`), sem decimal quando é inteiro. Peso sempre como "8,5 de 43 kg". Um preço só por lugar: na loja vale o que está no botão.

## Movimento e som

Durações `--b-d-rapido` 120 ms, `--b-d-abre` 220 ms, `--b-d-fecha` 160 ms, `--b-ease` sem quique. Som: madeira, couro, metal, papel; inventário abre com o baú de madeira.

## Folhas de estilo

Uma folha que precisa ficar por último chama `V8ui.porUltimo(folha)`. Proibido reenviar folha num relógio: cada reenvio refaz o estilo da página inteira.

## Listas de comandos e placas de escolha

- **Linha de comando**: grade `1fr 58px 84px`, altura mínima 31 px, fio de 1 px entre linhas; tecla como chip de 24 px de altura em Alegreya Sans 13 px. Rótulo de grupo em Cinzel 13 px dourado, caixa alta.
- **Abas**: Alegreya 19 px, ativa em claro com fio dourado de 2 px embaixo; Q/E alternam.
- **Placa de escolha** (fogueira): painel escuro em gradiente, borda 1 px rgba(205,191,159,.16), título 23 px, texto 14,5 px; foco com borda dourada e faixa de brasa de 3 px à esquerda; pressionado desce 1 px.
