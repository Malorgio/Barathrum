# Auditoria das vestes (02/01/2027)

Fotos de antes, no jogo, com frente, lado e costas: [armaduras, mulher](vestes/hoje-armaduras.jpg), [peças, folha 1](vestes/hoje-pecas-1.jpg), [peças, folha 2](vestes/hoje-pecas-2.jpg). São do corpo anterior à cabeça nova.
"Não aparece na foto" quer dizer só isso: pode ser a peça ou o roteiro. Falta conferir à mão. As fichas de ícone estão em [ITENS-ROUPAS](ITENS-ROUPAS.md).

## Estado final (02/01/2027)

Quadros de ícone e corpo, no jogo: [1](vestes/quadro-1.jpg), [2](vestes/quadro-2.jpg), [3](vestes/quadro-3.jpg), [4](vestes/quadro-4.jpg), [5](vestes/quadro-5.jpg), [6](vestes/quadro-6.jpg). Movimento das raras: [bispo e vigília](vestes/movimento-bispo-vigilia.jpg), [caçador e sineiro](vestes/movimento-cacador-sineiro.jpg).

- **Código:** `41e-vestes.js` (qual molde e qual cor cada peça usa), `41f-panos.js` (capa, capuz, gola, saia, cano de bota), `41g-avulsas.js` (ornamentos e peças soltas). Moldes reduzidos dos modelos de Felipe por `ferramentas/vestes`, um arquivo por molde, lido só quando a peça é vestida.
- **Fora do catálogo, sem peça nova:** couraça de ogro, gibão de peles e as avulsas retiradas em `89zz5-catalogo.js`.

| Armadura | triângulos da pessoa | desenhos |
|---|---:|---:|
| Trapos | 75.525 | 14 |
| Camisa de malha | 80.183 | 15 |
| Malha | 81.948 | 16 |
| Peitoral | 84.192 | 15 |
| Couro | 85.066 | 15 |
| Gibão acolchoado | 85.441 | 15 |
| Couraça do quinto | 87.632 | 16 |
| Cordame | 88.328 | 16 |
| Couro reforçado | 91.175 | 17 |
| Talas | 92.844 | 17 |
| Malha do sineiro | 95.789 | 17 |
| Meia armadura | 96.568 | 17 |
| Manto de neve | 101.753 | 17 |
| Couro batido | 99.013 | 18 |
| Caçador | 102.399 | 18 |
| Linotórax | 103.101 | 15 |
| Manto de pele | 103.149 | 15 |
| Placa enferrujada | 104.854 | 18 |
| Completa | 110.071 | 19 |
| Placa | 110.664 | 19 |
| Loriga da Coorte | 114.727 | 19 |
| Escamas | 117.944 | 18 |
| Hábito da vigília | 118.543 | 18 |
| Armadura do bispo | 118.458 | 20 |
| Lamelar | 133.262 | 18 |

Números tirados no homem, menos a malha, tirada na mulher, e os dois mantos.

**O que não está bom ou não foi medido**
- **FPS não foi medido.** Os testes neste Mac estão parados até a conversa principal avisar. A conta de triângulos subiu em todas as peças contra a versão antiga.
- Só o jogador veste as peças novas. Os outros personagens seguem com as antigas: 16 mil triângulos por pessoa pesam demais numa rua cheia.
- O retrato redondo da tela desenha só o corpo e a chapa antiga; não mostra molde, elmo nem capa novos. O arquivo é da interface (`89zzz04-retrato.js`).
- Lamelar, vigília e escamas ainda são as capas mais escuras, mesmo depois de clareadas.
- A mochila mostra só os ícones pintados, sem boneco: nada a trocar ali.
- **Longe do ícone:** os trapos são túnica remendada, não casaco longo; a capa de chuva não tem mangas; a capa de névoa não é translúcida; o peitoral não tem o lavrado; a placa enferrujada tem pouca ferrugem; nasal e celada usam o mesmo molde.
- A prova de movimento cobre placa, malha, couro reforçado, lamelar, bispo, vigília, caçador, sineiro e os três pilotos. As outras só foram vistas paradas.
- Correndo com a armadura do bispo, o joelho chega a furar um ponto da estola na passada mais aberta. O golpe do caçador ficou atrás de um poste na última prova; na anterior estava certo.
- A máscara da vigília tem bico, como manda a descrição; o ícone não mostra o bico.

## Pilotos

[Prancha: ícone, antes e depois](vestes/pilotos.jpg). Movimento: [malha](vestes/movimento-camisamalha.jpg), [quinto](vestes/movimento-quinto.jpg), [gibão](vestes/movimento-acolchoada.jpg).
**Felipe disse sim em 02/01/2027.** O resto foi feito depois, por grupo: ver o estado final acima.

| Peça | triângulos da pessoa, antes | depois | desenhos, antes | depois |
|---|---|---|---|---|
| Camisa de malha | 75.057 | 79.660 | 11 | 12 |
| Couraça do quinto | 85.681 | 91.366 | 12 | 13 |
| Gibão acolchoado | 68.369 | 82.668 | 13 | 14 |

FPS não foi medido. Cada peça é um arquivo à parte (2,7 a 3,1 MB no gibão e no quinto), lido só quando é vestida.

O que não estava bom nos pilotos, naquele dia:
- só o jogador veste as peças novas; outras pessoas, a figura do inventário e o retrato seguem com as antigas ou não foram vistos;
- agachar e montar não foram provados: o roteiro não conseguiu abaixar a pessoa;
- mulher na prancha só de frente; movimento na mulher só com a malha; os cinco povos não foram vistos;
- a malha tem pregas pequenas no quadril e a coifa cobre pouco a garganta;
- o quinto é mais escuro e tem mais couro e pano que o ícone; mantém chapéu e braçal antigos;
- chuva, tocha e 3 m de distância não foram fotografados.

## Armaduras

| Peça | Nome | Defeito de hoje | Decisão |
|---|---|---|---|
| `trapos` | Trapos | pano cor de barro liso, sem rasgo nem dobra | refazer com os panos de m11/m12 |
| `acolchoada` | Gibão acolchoado | tubo listrado, sem acolchoado, sem gola | **piloto feito** |
| `couro` | Couro | ombreira em bola, laranja mais vivo que o rosto | refazer (m4) |
| `couroBatido` | Couro batido | vermelho vivo, rebites iguais em grade | refazer (m10) |
| `couroRef` | Couro reforçado | peito de placas claras como azulejo, borda em degrau | refazer |
| `camisaMalha` | Camisa de malha | pontos brancos, colada, gola fechada, capuz em bico | **piloto feito** |
| `malha` | Malha | mesma malha de pontos; braçal laranja em balde | refazer sobre o piloto da malha |
| `malhaSineiro` | Malha do sineiro | igual ao gibão de peles na silhueta | refazer sobre o piloto, com a cor do ícone |
| `gibaoPeles` | Gibão de peles | pele lida como malha marrom | refazer com fio de pele |
| `mantoPele` | Manto de pele | gola sai reta como prato; capa dura | refazer |
| `mantoNeve` | Manto de neve | gola de papel recortado, capa de flocos iguais | refazer |
| `cacador` | Caçador | verde mais vivo que o rosto; capuz em bico | refazer |
| `escamas` | Escamas | corpo aceitável; ombreira em bola | trocar ombro e braçal, manter escama |
| `peitoral` | Peitoral | peito bom, barra da túnica estufada | refazer sobre o piloto do quinto |
| `talas` | Talas | ombreira em bola, tala igual em toda parte | refazer |
| `bandas` | Bandas | ombreira em bola, vermelho vivo | refazer |
| `placaEnferrujada` | Placa enferrujada | ferrugem boa; coxote estufado, pescoço vazio | trocar forma, manter a ferrugem |
| `meiaArmadura` | Meia armadura | avental e ombro inchados | refazer (m7) |
| `placa` | Placa | coxote estufado, quadril largo demais | refazer (m5) |
| `armaduraBispo` | Armadura do bispo | capa reta como tábua, mesma placa inchada | refazer placa e capa |
| `completa` | Completa | cintura e coxa em balão | refazer (m9) |
| `lamelar` | Lamelar | gola de pele reta como prato | manter lâminas, refazer gola e ombro |
| `linotorax` | Linotórax | pano amarelo borrado, sem camadas de linho | refazer |
| `quinto` | Couraça do quinto | avental inchado, placa lisa | **piloto feito** |
| `cordame` | Cordame | cordas boiando no peito e no ombro | refazer (m8) |
| `vigilia` | Vigília | silhueta boa; capa dura | manter corpo, refazer capa |

## Peças avulsas

| Peças | Defeito de hoje | Decisão |
|---|---|---|
| capuz, véu, máscara, coifa | o mesmo capuz em bico nas quatro; véu e máscara não se distinguem | refazer as quatro |
| gorro | calota lisa | refazer |
| palha | aceitável | manter, gastar a aba |
| nasal | aceitável; malha da nuca muito regular | ajustar |
| celada | boa forma, lisa demais | ajustar o aço |
| elmoF | balde sem espessura na borda | refazer |
| diLuto, diRainha, coifaA | **não aparecem no corpo na foto** | conferir se vestem; fazer a peça |
| cachecol, golaPele | colados, sem volta de pano nem fio de pele | refazer |
| gorjal | quase invisível | refazer |
| ombCouro, ombFerro | ombro em bola | refazer |
| cotovel | anel solto | refazer |
| bracCouro, bracFerro | balde | refazer |
| luvasLa, luvasCouro, luvasArq, manopMalha, manopPlaca | mal se distinguem da mão nua | refazer |
| cintoB, coldre, bolsaErvas, bolsaMoedas | **não aparecem no corpo na foto** | conferir se vestem; fazer com peso |
| calcas, calcasLa | iguais entre si | dar trama e caimento |
| joelheiras, grevasPlaca | joelheira boia fora da perna; as duas iguais | refazer |
| grevasCouro | **não aparece na foto** | conferir e fazer |
| botasPele, botasMato, botasViagem, botasPesc | mesmo pé de tamanco com canos diferentes | refazer as quatro |
| sandalias | **não aparece na foto** | conferir e fazer |
| capaLa, capaPele, capaChuva, capaNevoa | pano reto e preto, quatro iguais | refazer forma, borda e material; o movimento é do esqueleto |
| mochila | mal aparece | conferir e refazer |
| camisa, tunica | iguais aos trapos na foto | conferir e fazer |
| armar | sem foto: o roteiro parou antes | fotografar |

m4 a m12 são os modelos de Felipe, na ordem alfabética do nome do arquivo.
