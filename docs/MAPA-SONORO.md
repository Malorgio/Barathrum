# Mapa sonoro de Barathrum, fase 1

22/12/2026. Só plano: nada foi produzido, baixado ou posto no jogo. Aprovado este mapa, a fase 2 é a travessia de prova (mata, planície, Aldermere, lago, Salmoura), em vídeo com áudio.

## 1. O que se ouve hoje

| O que existe | Defeito |
|---|---|
| Vento, chuva, grilo, água, fogo, murmúrio e passo: sete laços de 8 a 16 s para a ilha inteira | repetem depressa e não mudam de lugar para lugar |
| Um ruído gerado por código toca antes de as gravações carregarem, e continua por baixo | procedural disfarçado: sai |
| Grilo, cão, voz e gota gerados por código | hoje só servem de reserva quando a gravação falha; saem |
| Murmúrio do mercado e da taverna | é um bar francês de hoje; sai |
| 94 gravações da pasta `assets/sons`, com 707 s ao todo | ficam inteiras na memória: 119 MB |
| `V8.som`: direção, distância, abafamento, eco e até 14 vozes | bom, fica: é a base dos eventos |
| Ukhumar, a costa e a igreja têm som próprio | bom, fica e entra na mesa nova |
| O sino das horas | bom, fica; cada cidade ganha o seu |

## 2. As quatro camadas

| Camada | Quantas ao mesmo tempo | Quem manda |
|---|---|---|
| 1. Lugar (bioma) | 2, a que sai e a que entra | posição do jogador, pelos pesos que já misturam a cor do ar |
| 2. Hora | 2 | relógio do jogo |
| 3. Cidade e estrutura | 3 pontos mais próximos | distância e parede |
| 4. Evento | até 14, o limite de hoje | o mundo: bicho, sino, gente, tempo |

- **Troca:** 8 a 20 s, em curva de potência constante, para o volume não afundar no meio. Correndo na borda do bioma, a troca segue a posição e nunca volta ao zero.
- **Sem emenda:** cada base tem de 45 a 180 s e duas leituras em pontos diferentes, com durações que não se dividem. A repetição exata fica a horas de distância.
- **Distância:** o agudo morre primeiro. Névoa fechada encurta o alcance pela metade.
- **Dentro de casa:** o lado de fora perde volume e tudo acima de 700 Hz; porta aberta devolve metade.
- **Ordem de volume:** golpe e ameaça, fala, sino, estrutura, lugar. A ameaça já faz o resto recuar, e isso fica.
- **Silêncio:** depois de cada evento, um intervalo sorteado. Nenhum evento repete a mesma gravação duas vezes seguidas.

## 3. A hora

| Faixa | Horas | O que muda |
|---|---|---|
| Amanhecer | 5h às 8h | entra em degraus: primeiro ave só, depois galo, depois gente |
| Dia | 8h às 17h | lugar inteiro; ofício e mercado |
| Lusco-fusco | 17h às 20h | ave cala, grilo entra, portas fecham, sino |
| Noite | 20h à 1h | alcance menor; bicho e ameaça ficam mais nítidos |
| Madrugada | 1h às 5h | o mais fundo: só vento baixo e um evento a cada dois ou três minutos |

O recolher é o que o jogo já usa, e cada cidade cala na sua hora. Com névoa fechada, cala antes.

| Cidade | Recolhe | Com névoa |
|---|---|---|
| Aldermere | 20h30 | 18h30 |
| Aurelia | 22h30 | 20h30 |
| Ferrugal | 21h30 | 19h30 |
| Ukhumar | 21h | 18h |
| Derradeira | 19h | 17h |
| Salmoura | 21h | 19h |
| Hrafnvik | a definir com a cidade; proposta 20h | quando os corvos calam |

## 4. Os biomas

| Bioma | Assinatura em uma frase | Dia | Noite | Madrugada | Nunca |
|---|---|---|---|---|---|
| Mata | a copa respira alto e o chão estala perto | vento em pinheiro, ave espaçada, galho | coruja, grilo ralo, galho sem dono | tronco que range | coro de pássaros contínuo |
| Planície | o vento passa e não encontra nada | capim, ave alta e rara | grilo que cala quando algo chega perto | só o capim | grilo por cima de ameaça |
| Montanha, Dentes Brancos | o vento canta na pedra e a pedra responde | rajada longa, pedra que rola ao longe | uivo distante, vento mais grave | quase nada, com eco | ave de mata |
| Brejo dos Devolvidos | o único lugar mais alto de noite do que de dia, e errado | água parada, inseto, bolha | sapos em coro que param todos juntos | um sapo só, fora do tempo | silêncio limpo |
| Lago e margem | água curta batendo em madeira | margem, corda, ave de água | água mais perto, um mergulho | a água quase para | onda de mar |
| Litoral e fiorde | cada onda tem força e intervalo próprios | seixo, rochedo, gaivota | mar mais grave, sem gaivota | uma onda grande por minuto | laço curto de onda |
| Deserto rochoso e sal | o mais calado: ouve-se o próprio passo | vento seco, areia na pedra | estalo da pedra esfriando | nada por até quarenta segundos | bicho sem motivo |
| Névoa fechada | tudo se ouve antes de se ver, e de lugar incerto | agudos somem, bicho some | um som por vez, perto demais | respiração e passo | qualquer som alegre |

Bosque morto, cemitério, Vale do Rei Afogado, castelo, Círculo Ancestral e covil usam a base do bioma vizinho e um detalhe próprio: ausência de ave, vento na lápide, água funda, pedra que cai, zumbido de vento entre menires e ar quente.

## 5. As cidades

| Cidade | Assinatura | Dia | Noite | De longe, o que se ouve primeiro |
|---|---|---|---|---|
| **Aldermere, A Vila do Nevoeiro** | o sino de St. Cuthbert marca a hora, e a última badalada é a hora de medo | mercado de manhã, água na calha, corvo, passo em degrau molhado | trancas descendo uma a uma, lampião, rua vazia | o sino |
| **Aurelia, a Imperial** | água em toda parte e bronze que nunca atrasa | fórum em terraços, fonte, canal, cinzel de ateliê, caravana na pedra | fonte sozinha, ronda, lampião | o bronze da basílica |
| **Ferrugal, a da Forja** | o martelo tem ritmo de turno, e a cidade respira pelo fole | bigorna, vagonete, roda d'água, fundição | uma forja só, vigia, eco nos salões dos anões | o martelo, pela pedra |
| **Ukhumar, a do Zigurate** | água lenta e vento em tijolo vitrificado | canal, fonte, jardim com aves, mercado de pigmento, bronze do templo | canal e vento quente | o bronze, seco e curto |
| **Derradeira, a da Fronteira** | um sino rachado e muito espaço entre os sons | lama, carroça rara, pá do coveiro, corvo | portão que range na névoa, ronda da torre | o sino rachado |
| **Salmoura, a do Sal** | a maré muda a cidade: cheia bate no casco, vazia pinga na estaca | gaivota, rede, corda, mercado na plataforma, pá na salina | água, casco, sino de névoa do farol | o sino de névoa |
| **Hrafnvik, a dos Corvos** | os corvos são o relógio; quando calam, a Boca fechou | mar na rocha, machado e martelo do estaleiro, cachoeira | casa comunal abafada, casco, sino de madeira | os corvos, ou a falta deles |

**Corvos de Hrafnvik.** É o evento mais importante do mapa. A revoada cala em 6 s, o mar perde o agudo e nada mais entra por 20 s. Só depois toca o sino de madeira. O aviso por escrito acompanha, para quem joga sem som.

Todas as cidades já têm plano, mas nem todas estão no mundo novo. Os pontos exatos de som entram quando a planta de cada uma for aprovada.

## 6. Estruturas

| Estrutura | Alcance | Regra |
|---|---|---|
| Sino de igreja ou templo | 600 m | hora cheia; atravessa parede, perde o agudo |
| Sino de névoa, farol | 400 m | só com névoa |
| Forja, fole e bigorna | 90 m | com ferreiro trabalhando |
| Mercado | 60 m | cresce com a gente que está lá |
| Taverna | 25 m fora | abafada; abre com a porta |
| Estaleiro | 80 m | golpe solto, nunca em compasso |
| Mina e vagonete | 50 m | eco da galeria |
| Salina | 40 m | pá, só de dia |
| Roda d'água, fonte e canal | 35 m | contínuo |
| Cemitério | 30 m | vento na pedra; ave se afasta |
| Ponte e passarela | sob o pé | passo e rangido |
| Porta pesada e portão | 30 m | uma vez, no recolher |

## 7. O tempo

- **Chuva pela superfície mais próxima:** telha, ardósia, palha, madeira, pedra e água. No máximo duas ao mesmo tempo.
- **Trovão:** atrasa pela distância real do raio, a 340 m por segundo. Hoje o atraso é sorteado.
- **Vento de tempestade:** beiral na cidade, copa na mata, corda no porto.
- **Neve:** tira agudos e passos ficam curtos.

## 8. Limites para o MacBook Air M1

São metas; nenhuma foi medida ainda.

| Item | Hoje | Limite proposto |
|---|---|---|
| Bases tocando juntas | 7 | 8 |
| Eventos com direção | 14 | 14, sendo 4 com posicionamento fino |
| Som decodificado na memória | 119 MB | 60 MB |
| Tempo por quadro | não medido | 0,5 ms |
| Arquivo do jogo | 4,2 MB de gravações | mais 11 MB, mono, no mesmo peso por segundo de hoje |

As bases longas passam a tocar direto do arquivo comprimido, sem abrir na memória. Isso é o que permite ter mais som gastando menos memória.

## 9. Gravações encontradas

Páginas abertas e licenças lidas em 22/12/2026. **Nada foi baixado nem ouvido.** O original no Freesound exige conta; sem conta, o site oferece a versão de escuta.

| Para | Gravação | Autor | Licença | Duração | Atenção |
|---|---|---|---|---|---|
| Copa de pinheiro | [Rocky Mountain Outdoors](https://freesound.org/people/petebuchwald/sounds/288899/) | petebuchwald | CC0 | 1:29 | tem ave |
| Tronco que range | [The creaking of pine trees](https://freesound.org/people/Walking.With.Microphones/sounds/798280/) | Walking.With.Microphones | CC0 | 3:09 | — |
| Mata de dia | [Ambiance montagne printemps](https://freesound.org/people/indieground/sounds/223818/) | indieground | CC0 | 1:14 | conferir se a ave é espaçada |
| Coruja e grilo | [CricketsandTawnyOwl](https://freesound.org/people/raoul_slayer/sounds/203598/) | raoul_slayer | CC0 | 2:20 | — |
| Riacho | [stream2](https://freesound.org/people/gluckose/sounds/333987/) | gluckose | CC0 | 2:36 | — |
| Capim | [Tall Grass Prairie](https://freesound.org/people/felix.blume/sounds/215414/) | felix.blume | CC0 | 4:35 | — |
| Grilos ao entardecer | [Southern Summer Evening](https://freesound.org/people/RyanKingArt/sounds/746366/) | RyanKingArt | CC0 | 0:45 | tem cigarra |
| Vento de montanha | [Wind singing in the mountain](https://freesound.org/people/felix.blume/sounds/165526/) | felix.blume | CC0 | 3:50 | conferir voz ao fundo |
| Pedra rolando | [Rocks falling](https://freesound.org/people/gfrog/sounds/190505/) | gfrog | CC0 | 0:27 | — |
| Sapos | [Scary screaming frogs](https://freesound.org/people/dersinnsspace/sounds/426430/) | dersinnsspace | CC0 | 3:20 | ronco depois de 1 min |
| Água no píer | [WavesOnTheShore](https://freesound.org/people/richardemoore/sounds/260263/) | richardemoore | CC0 | 0:45 | — |
| Cachoeira | [Meltwater Distant](https://freesound.org/people/Benboncan/sounds/87954/) | Benboncan | CC BY 4.0 | 2:34 | crédito |
| Corda | [Mooring Rope](https://freesound.org/people/Rmutt/sounds/145721/) | Rmutt | CC0 | 1:09 | conferir motor |
| Mar no casco | [Ocean waves hitting bow](https://freesound.org/people/byjoshberry/sounds/435668/) | byjoshberry | CC BY 4.0 | 0:48 | crédito; conferir motor |
| Fole | [Fire intensified with bellows](https://freesound.org/people/lebosqui/sounds/157735/) | lebosqui | CC BY 4.0 | 0:55 | crédito; é de lareira |
| Bigorna e têmpera | [Blacksmith Workshop](https://freesound.org/people/thefilmbakery/sounds/137836/) | thefilmbakery | CC0 | 2:10 | cortar a fala |
| Fole e martelo | [Blacksmith](https://freesound.org/people/LarsErikErtzgaardRingen/sounds/609757/) | LarsErikErtzgaardRingen | CC0 | 0:27 | — |
| Vagonete | [minecart](https://freesound.org/people/wmquincy101/sounds/351382/) | wmquincy101 | CC0 | 0:16 | origem incerta: fraco |
| Roda d'água | [Old Water Wheel](https://freesound.org/people/tombinambur/sounds/344180/) | tombinambur | CC0 | 0:52 | — |
| Cinzel | [stone mason edit](https://freesound.org/people/Janaund/sounds/274760/) | Janaund | CC BY 3.0 | 0:26 | crédito |
| Mercado | [Medieval market](https://freesound.org/people/Metzik/sounds/371222/) | Metzik | CC BY 4.0 | 17:00 | crédito; escolher trechos |
| Taverna | [Small Crowd](https://freesound.org/people/JohnsonBrandEditing/sounds/243373/) | JohnsonBrandEditing | CC0 | 0:53 | conferir idioma |
| Carroça em pedra | [Horses Pavement Then Cobblestone](https://freesound.org/people/guynoland/sounds/549882/) | guynoland | CC0 | 1:07 | ruído de rua: fraco |
| Sino grave | [Creepy church bell](https://freesound.org/people/Aeonemi/sounds/180329/) | Aeonemi | CC0 | 1:03 | não é rachado |
| Sino de madeira | [Semantron at Mount Athos](https://freesound.org/people/vas_mous/sounds/669805/) | vas_mous | CC0 | 1:13 | — |
| Porta | [Creaking Door](https://freesound.org/people/Edo333/sounds/322353/) | Edo333 | CC0 | 2:13 | — |
| Portão de ferro | [Scary old rusty gate](https://freesound.org/people/ihitokage/sounds/394673/) | ihitokage | CC0 | 0:10 | — |
| Pá | [shoveling stones](https://freesound.org/people/monotraum/sounds/212039/) | monotraum | CC0 | 0:27 | texto da página diz "copyright"; confirmar |
| Machado | [Wood chopping](https://freesound.org/people/DDT197/sounds/445782/) | DDT197 | CC0 | 0:20 | — |
| Tambor | [Frame drum](https://freesound.org/people/cabled_mess/sounds/345634/) | cabled_mess | CC0 | 0:03 | — |
| Passarela | [Footsteps on a wooden bridge](https://freesound.org/people/felix.blume/sounds/397670/) | felix.blume | CC0 | 4:00 | — |
| Chuva em ardósia | [rain on a roof](https://freesound.org/people/bruno.auzet/sounds/537070/) | bruno.auzet | CC0 | 2:34 | zinco perto do microfone |
| Chuva em pedra | [Heavy rain, splatty on stone](https://freesound.org/people/SpliceSound/sounds/338109/) | SpliceSound | CC0 | 0:46 | — |
| Chuva na grama | [Raindrops hitting the ground](https://freesound.org/people/olsonbock623/sounds/442295/) | olsonbock623 | CC0 | 0:30 | trânsito ao longe: fraco |
| Chuva em madeira | [Rain falling on a wooden roof](https://freesound.org/people/GregorQuendel/sounds/578730/) | GregorQuendel | CC BY 4.0 | 0:24 | crédito |
| Chuva de dentro | [Rain in a barn](https://freesound.org/people/felix.blume/sounds/414162/) | felix.blume | CC0 | 2:57 | cortar o fim |
| Chuva no lago | [Rain, on water lake](https://freesound.org/people/TRP/sounds/572429/) | TRP | CC0 | 5:48 | — |
| Trovão longo | [THUNDER long rumbling](https://freesound.org/people/BlueDelta/sounds/367702/) | BlueDelta | CC0 | 1:00 | — |
| Vento em batente | [wind whistling](https://freesound.org/people/squashy555/sounds/331892/) | squashy555 | CC0 | 0:47 | conferir se foi processado |

**Ainda sem gravação:** chuva em telha e em palha, junco, casco de madeira rangendo, sino rachado, pá em sal e em terra. Procuro de novo na fase 3; o que não aparecer fica de fora, sem imitação por código.

## 10. Fase 2, a travessia de prova

Caminho: mata, planície, Aldermere, lago, Salmoura. Precisa de 14 gravações novas: copa, tronco, mata de dia, coruja e grilo, capim, grilos, riacho, água no píer, corda, mercado, taverna, porta, passarela e mar no casco. São cerca de 6 MB depois de comprimidas.

Entrego um vídeo com áudio de dia e outro de noite, e a medida de tempo por quadro com e sem som no seu Mac.
