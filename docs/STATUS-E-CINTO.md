# Status, tecla E e espera entre usos (27/12)

O que o corpo sofre, o que cura, e quanto se espera entre um uso e outro. Código: `89zzm-oficio.js` (itens, receitas, venenos, sujeira, galhos, lojas, saque), `89zzn-espera.js` (fórmula), `89zzo-urgencia.js` (tecla E), `89zzp-tabela.js` (conferência).

## Uma erva, um mal

| Erva | Serve para | Preparo |
|---|---|---|
| Fecha-cedo | tosse; ajuda a ferida a fechar | chá |
| Branca-de-cova | febre da névoa; cansaço | infusão |
| Pano-verde | infecção; estanca | curativo (com 1 retalho) |
| Salsa-d'água | mal do pântano; sede | caldo |
| Amarga | veneno, e só veneno | infusão: tira metade; base de todo antídoto |
| Mel-de-sino | frio | tônico, com aguardente |
| Raiz-de-ferro | fôlego | moída, ou elixir com mel e água |

Saíram: o remédio de duas ervas que curava tudo; o antídoto que curava qualquer doença; a aguardente como cura de infecção (lava a ferida e evita que ela apodreça por um dia); o "veneno de água", que já é o mal do pântano; o mel como conservante.

## Venenos

| Tipo | De onde vem | O que corta |
|---|---|---|
| comum | erva de mão nua | antídoto amargo (infusão de amarga + carvão) |
| lâmina | assassino, bandido, mercenário | infusão + orelha-de-viúva |
| cova | esqueleto, enforcado, morto | infusão + branca-de-cova |
| fera | lobo, urso, javali, cão, Mãe do Charco | infusão + raiz-de-ferro |

Cada golpe que fere tem 10% de chance de envenenar. O antídoto amargo, em veneno que não é o dele, tira metade. Um antídoto de tipo errado não faz nada.

## Tecla E

Uma ação na tela. Tocar faz; segurar 0,38 s abre as outras (setas ou roda escolhem, E confirma, andar fecha). Só aparece o que a mochila e o lugar permitem.

Ordem: sangue, veneno, frio grave, doença, sujeira, sede, fome, molhado e frio leve, cansaço, equipamento, luz. Os quatro primeiros passam na frente de porta e conversa; os outros esperam. Assar, ferver e ver receitas aparecem só ao segurar, junto do fogo.

Some em luta e volta depois de dez segundos sem ninguém atrás; qualquer dano zera a conta. Some em conversa e loja, e volta quando você se afasta três metros. Portas e objetos continuam na tecla E durante a luta. Quando falta o item, o jogo diz uma vez o que falta.

## Espera entre usos

`espera = base × (1 − ganho)`, `ganho = p × ef(principal) + s × ef(secundário)`, até 55%. `ef()` é o rendimento do resto do jogo: inteiro até 30, metade até 60, um quarto daí em diante.

| Grupo | Base | Principal | Secundário | 10 em tudo | 30 em tudo | Int 60, Agi 45 | 99 em tudo |
|---|---|---|---|---|---|---|---|
| Curativo | 20 s | Inteligência | Agilidade | 17,8 s | 13,4 s | 10,7 s | 9,0 s |
| Comida | 12 s | Agilidade | Inteligência | 10,9 s | 8,8 s | 7,8 s | 6,1 s |
| Bebida | 8 s | Agilidade | Inteligência | 7,3 s | 5,8 s | 5,2 s | 4,1 s |
| Tônico e elixir | 45 s | Inteligência | Agilidade | 40,5 s | 31,5 s | 25,8 s | 20,4 s |
| Antídoto | 30 s | Inteligência | Agilidade | 27,0 s | 21,0 s | 17,2 s | 13,6 s |
| Óleo | 60 s | Inteligência | Agilidade | 54,0 s | 42,0 s | 35,2 s | 27,2 s |

As mãos também aprendem: colher, curar, comer, costurar e consertar levam até 40% menos tempo (Agilidade 0,4% e Inteligência 0,3% por ponto que rende). Vigor alonga o tônico até 60% e o reforça até 30%. A espera só começa quando o item foi mesmo gasto. No cinto e no losango, o quadro fica escuro e clareia de baixo para cima; a tela de personagem mostra o ganho antes de confirmar os pontos.

## Sujeira

De 0 a 100. Passa do limite em 60 (até 85 com Carisma) e o preço sobe até 15%, menos com Carisma. Suja: sangrar, charco, esfolar, dias na estrada. Lava-se em rio, lago ou fonte; com sabão sai tudo, sem ele quase tudo. Lavar molha.

## Conferir

No console do jogo: `tabela` acusa todo item sem função, ícone, raridade, preço ou lugar, ícone repetido, e todo mal sem cura à venda em Aldermere. `tabela <nome>` mostra a ficha. `veneno fera` e `sujar` servem de teste.
