# Esqueleto, proporção e postura

Branch `teste/esqueleto`, 01/01/2027. Módulos: `39c-proporcao`, `39d-esqueleto`, `51-postura`; mexidos: `39-humano`, `40-corpo`, `50-andar`.

## Esqueleto: 17 ossos de comando, 72 de pele

Os 17 que o jogo já movia não mudaram de nome nem de lugar: passada, clipes, golpes, gestos e IK continuam iguais. Antes de desenhar, 55 ossos são deduzidos deles. Eixos em repouso: +z frente, +y cima.

```
bacia (hips)
├─ lombar* ─ cintura (waist) ─ dorsal* ─ tronco (torso)
│   ├─ nuca* ─ pescoço (neck) ─ cabeça (head)
│   └─ clavícula* ─ escápula*, ombro*
│       └─ braço (arm) ─ torção do braço* ─ cotovelo* (meia dobra) ─ antebraço (elbow)
│           └─ torção do antebraço* ─ punho* ─ mão (wrist)
│               └─ cinco dedos de três ossos*
└─ virilha* ─ coxa (leg) ─ joelho* ─ canela (knee) ─ tornozelo* ─ pé (ankle) ─ artelhos*
                                                     (* deduzido; braços e pernas têm os dois lados)
```

| Osso | De onde sai | Limite |
|---|---|---|
| clavícula | sobe e avança com o braço; `k.ombroAlto` encolhe o ombro | subir 23°, recuar 11°, avançar 19° |
| braço e antebraço de pele | dois ossos refeitos do ombro novo até o mesmo pulso | o pulso não sai do lugar |
| escápula | acompanha o braço alto | 9° além da clavícula |
| torção do antebraço | 72% do giro da mão | giro do pulso |
| lombar, dorsal, nuca, ombro, cotovelo, punho, virilha, joelho, tornozelo | metade da dobra da junta | o da junta |
| dedos | `uPu` (0 solto, 1 no cabo), ângulos lidos do molde de punho antigo | cada falange até 96° |
| artelhos | desfazem a subida do calcanhar perto do chão | 57° |

**IK.** Pés e joelhos: `V8.perna` na passada, sobre o terreno e a escada. Mãos: `V8.alcanca` e `V8.pega` nas armas. O ombro é refeito por IK a cada quadro. **FK:** coluna, cabeça, dedos e clipes.

**Casas de equipamento.** `V8.esq72.casa(corpo, 'anel1')` devolve a matriz no mundo de cada casa: maoD, maoE, costas, cabeca, diadema, armadura, luvas, botas, capa, cinto, periapto, anel1, anel2.

## Medidas

Modelo de medida: aparência adulta, porte normal. Entre parênteses, a fração da altura.

| Alder, em metros | homem antes | homem depois | mulher antes | mulher depois | gente |
|---|---|---|---|---|---|
| altura | 2,083 | 2,051 | 1,913 | 1,901 | — |
| cabeça | 0,282 (0,136) | 0,282 (0,138) | 0,242 (0,127) | 0,242 (0,127) | 0,130 |
| ombro, de junta a junta | 0,489 (0,235) | 0,481 (0,235) | 0,376 (0,197) | 0,396 (0,208) | 0,259 |
| ombro, por fora | 0,649 (0,311) | 0,639 (0,312) | 0,517 (0,270) | 0,536 (0,282) | — |
| peito | 0,537 (0,258) | 0,469 (0,229) | 0,419 (0,219) | 0,413 (0,217) | — |
| cintura | 0,292 (0,140) | 0,316 (0,154) | 0,240 (0,125) | 0,252 (0,133) | — |
| quadril | 0,394 (0,189) | 0,392 (0,191) | 0,416 (0,217) | 0,426 (0,224) | 0,191 |
| braço | 0,323 (0,155) | 0,349 (0,170) | 0,296 (0,155) | 0,319 (0,168) | 0,186 (do alto do ombro) |
| antebraço | 0,328 (0,157) | 0,296 (0,144) | 0,269 (0,141) | 0,267 (0,141) | 0,146 |
| mão | 0,225 (0,108) | 0,221 (0,108) | 0,181 (0,095) | 0,200 (0,105) | 0,108 |
| coxa | 0,510 (0,245) | 0,497 (0,242) | 0,437 (0,229) | 0,443 (0,233) | 0,245 |
| canela | 0,525 (0,252) | 0,512 (0,249) | 0,470 (0,246) | 0,459 (0,241) | 0,246 |
| pé | 0,312 (0,150) | 0,308 (0,150) | 0,249 (0,130) | 0,274 (0,144) | 0,152 |

| Depois, por povo | altura H / M | ombro H / M | braço H / M | antebraço H / M | coxa + canela H / M |
|---|---|---|---|---|---|
| Alder | 2,05 / 1,90 | 0,48 / 0,40 | 0,35 / 0,32 | 0,30 / 0,27 | 1,01 / 0,90 |
| Aûre | 2,09 / 1,94 | 0,48 / 0,39 | 0,35 / 0,32 | 0,30 / 0,27 | 1,04 / 0,93 |
| Hrafir | 2,13 / 1,97 | 0,52 / 0,42 | 0,36 / 0,33 | 0,31 / 0,28 | 1,06 / 0,95 |
| Rugl | 1,99 / 1,85 | 0,48 / 0,40 | 0,34 / 0,31 | 0,29 / 0,26 | 0,97 / 0,87 |
| Ukhùr | 2,11 / 1,95 | 0,49 / 0,40 | 0,35 / 0,32 | 0,31 / 0,28 | 1,06 / 0,95 |

A coluna "gente" traz frações clássicas da altura (Drillis e Contini, 1966, tabela repetida no livro de Winter). **Foram postas de memória**: a busca achou o estudo, não a tabela. Conferir antes de citar.
A largura do peito do jogo inclui o começo do braço; por isso passa da de gente.
Antes, os cinco povos tinham exatamente o mesmo corpo. Agora cada um tem porte próprio, todos humanos (`PORTE`, em `39c`). A altura geral do jogo não foi mexida: o homem continua com cerca de 2 m.

## Posturas

`51-postura` soma sobre a passada comum; não troca a passada.

- **Povo:** Alder curva de leve; Aûre abre o peito; Hrafir abre os pés; Rugl é baixo e firme; Ukhùr é ereto, de passo longo.
- **Sexo e idade:** mulher com mais bacia e pés mais juntos; velhice curva, encurta o passo e dobra o joelho.
- **Ofício (jogador):** nove posturas de descanso: mão no punho da espada (cavaleiro), mãos no cinto (guerreiro), um pé adiante (caçador e ladrão), mãos juntas à frente (penitente), ombros pesados (coveiro), peso numa perna (druida e bardo), mãos junto do peito (bruxo). Com arma na mão vale a guarda. **Até 01/01 quase não apareciam:** em descanso, o clipe gravado de `89r-anima.js` cobria a postura. Agora ele só empresta respiração e olhar.
- **Estado:** carga, doença, chuva no corpo e quase morte entram em 1,1 s e saem em 2,2 s. Ferida, frio, fome e cansaço já existiam; agora o ombro sobe no frio e cai no cansaço.
- **Arma:** sacada é guarda (entra em 0,34 s); guardada volta ao repouso em 1,15 s. Cada família tem a sua, em `V8.guardas` (`89ra-empunha.js`): adaga, espada, machado e maça de uma mão, espada de duas mãos, montante, machado grande e lança. Armadura média e pesada abrem os braços. Em primeira pessoa o enquadramento não mudou.
- **Mão no cabo:** o fecho dos dedos segue a grossura do cabo (`V8.fecho`). Usa `V8.armaCabo` quando ela existe; até `teste/itens-raros` entrar, vale uma medida por família. Inimigos ainda fecham a mão toda.

## Cabeça e pescoço

`89mc-cabeca` prende ao corpo as cabeças de `V8.rostos` (`docs/ROSTOS.md`). Vale para quem joga; moradores e inimigos ficam com a cabeça de antes.

- **Escala:** a cabeça foi medida para 1,85 m e cresce com a altura: ×1,11 no homem, ×1,03 na mulher.
- **Emenda:** a barra da malha pousa na superfície do pescoço do corpo e herda os pesos dela. As duas dobram juntas. O pescoço de baixo entra um pouco por dentro.
- **Cor:** rosto, pescoço, mãos e pés usam a mesma conta de `V8.rostos.tinge`.
- **Barba e trança:** pousam por cima da roupa. Só a ponta comprida vai com o peito.
- **Elmo, coifa, capuz e gorro:** o cabelo assenta no volume do crânio antigo; sob elmo de chapa, recolhe mais. A passagem fina é da frente das armaduras.
- **Troca:** a cabeça antiga só sai quando a nova já carregou.
- **Custo:** 24 mil triângulos e uma chamada de desenho a mais. O encaixe leva 80 a 250 ms na bancada, só ao trocar de roupa ou de rosto.
- **Limite:** o rosto ainda é uma máscara. Piscar e mover os olhos é da frente do rosto.

## Corpo e pano em tempos diferentes

- **Arrancada e freada:** a bacia sente primeiro, o tronco uns 0,11 s depois e o braço por último.
- **Curva:** a cabeça olha antes, o tronco segue e a bacia chega no fim.
- **Saia, túnica e capa:** três molas (lado, giro e frente) atrasam, passam um pouco do ponto e assentam em menos de um segundo.

## Animações

| Movimento | Tipo | Duração | IK |
|---|---|---|---|
| andar, correr, agachar, parar | passada calculada, em laço | segue a velocidade real | pés e joelhos |
| virar parado | troca de pés, nova | segue o giro | pés |
| saltar, cair, pousar | calculado | segue o voo | pés |
| golpes (6 de base e variações) | uma vez | a da arma (`WEAPONS.dur`), pesado ×1,5 | mãos |
| defesa | enquanto segura | — | mão do escudo |
| rolamento | uma vez | 0,70 a 1,12 s, conforme a carga | apoio no ponto mais baixo |
| passo atrás | uma vez | 74% do rolamento | idem |
| sentar / sentado / levantar | uma vez / laço / uma vez | 2,53 / 1,33 / 2,20 s | — |
| parado, conversa, olhar em volta, cansado, tocha | laço | 2,53 / 2,93 / 4,60 / 2,33 / 1,27 s | — |
| consertar, beber, usar, apanhar | uma vez | 5,20 / 3,00 / 2,00 / 1,93 s | — |
| agachado parado | laço | 2,93 s | — |

Os clipes são de Quaternius (CC0), já creditados. Nada foi baixado neste trabalho. Som e instante do impacto não mudaram.

## Defeitos

| Defeito | Causa | Conserto | Tipo |
|---|---|---|---|
| ombro bola | um osso só para ombro e braço | clavícula, escápula, meia dobra, torção | rig |
| mão de luva | punho era troca de forma da mão inteira | cinco dedos com três ossos | rig |
| luva só no punho | a casa Luvas só vestia o punho | a mão toda recebe a luva | malha |
| pé duro na ponta | pé de um osso | artelhos ficam no chão | rig |
| cotovelo alto, antebraço longo | medida do modelo de base | juntas no lugar humano | proporção |
| mão, pé e coxa curtos na mulher | idem | +12%, +12%, +4% | proporção |
| peito de barril, cintura de vespa | largura do peito media o braço | limite pela junta do ombro | proporção |
| túnica e couraça infladas | folga igual em todo o tronco | sobra de um dedo acima do cinto | malha |
| greva em sino, calça furando a greva | calça larga por dentro | calça entra no cano | malha |
| girar como pião | pés presos ao corpo | pé de apoio fica, o outro troca | movimento |
| todos parados iguais | uma postura só, e o clipe de descanso por cima | `51-postura`; o clipe só dá respiração e olhar | postura |
| calça em farpas na coxa | pernas coladas por dentro, como membrana | cada perna com a sua face de dentro | malha |
| mesma pose com qualquer arma | uma guarda só | guarda por família de arma | postura |
| mão fecha igual em todo cabo | fecho sem medida | fecho pela grossura do cabo | movimento |
| sapato ao lado da barra da calça | bota 4 a 5 cm para fora do tornozelo, barra 1,4 cm para dentro | as duas no eixo da canela | malha |
| braço esquerdo por dentro do peito no golpe de duas mãos | cotovelo sempre para baixo e para trás | vem para a frente quando a mão cruza | movimento |
| mangual e corrente: os dois braços para trás das costas depois do impacto | a conta antiga do golpe passava do ponto | o giro fica; a queda e a volta são as do golpe de cima | movimento |
| arco guardado continuava na mão | guardar só aceitava a mão direita, e o arco vive na esquerda | vai às costas, rente à roupa ou à chapa; a esquerda o saca por cima do ombro | movimento |
| parado, a mão ficava por dentro da túnica | o braço caía rente e a aba da túnica abre para o lado: 55% da mão dentro no homem, 79% na mulher | o braço abre um pouco mais em quem veste túnica (o arco em guarda acompanha); sobra cerca de 1% | postura |
| mão direita esticada no vazio, em guarda com arco | a guarda era a da espada | descansa ao lado do corpo | postura |
| calça furando a saia sob couraça, no homem | a chapa aperta a saia mais do que a coxa | a coxa recolhe debaixo da saia | malha |
| pescoço do corpo furando a pele da cabeça, e degrau na nuca | o de baixo não recolhia; o encaixe ignorava a nuca, a 2,5 cm do eixo | recolhe por dentro; a cor passa aos poucos para a do corpo | malha |
| pontos claros nas costuras de bota, calça e túnica (já existiam no jogo antigo) | o corpo é desenhado em duas passadas, que não cobrem os mesmos pontos do pixel na aresta; o fundo aparecia | a primeira passada deixa a cor da peça, com sol e céu | desenho |
| cabelo e crânio furando o elmo | elmo mais justo que a cabeça nova | recolhem por dentro do elmo de chapa | malha |
| barba esticada | conta de mistura trocada pelo volume do som | conta própria; a original voltou pelo `main` | código |

## Os doze modelos fornecidos

São arquivos GLB de 40 a 46 MB, cerca de 1 milhão de triângulos cada, três imagens, **nenhum osso e nenhum peso**. Os dois corpos vêm de braços abertos, com roupa e pele numa malha só. Serviram de referência de proporção; não entram no jogo como estão.

O caminho mais curto para usá-los: (1) retopologia para 25 a 35 mil triângulos, com anéis nas juntas; (2) separar corpo, cabeça, roupa, luvas e botas; (3) UV nova e textura assada do original; (4) os pesos saem de graça, porque `reparte` distribui qualquer malha presa aos 17 ossos pelos 72. Cabeças e rosto são da outra frente.

## Provas

Tudo abaixo foi visto em foto do jogo, na nuvem ou neste Mac, em 01 e 02/01/2027. O que só passou na bancada está dito.

- **Corpo:** cinco povos nos dois sexos; sapato dentro da calça com bota, bota de pele e calça bufante; cinco armaduras de frente e de costas; dobras de ombro, cotovelo, joelho, quadril, tronco e pescoço.
- **Movimento:** andar, correr, parar e virar, homem e mulher; golpes de espada, machado, lança e mangual; guarda e golpe com escudo; rolamento.
- **Postura:** guarda por família de arma; nove ofícios parados; carga, doença, fome, frio, chuva, exaustão, ferida e quase morte.
- **Cabeça:** oito cabeças em cinco ângulos; nasal, bacinete e elmo fechado sem cabelo furando; primeira pessoa com pano e com armadura completa. Trocar de rosto nove vezes não aumentou a memória.
- **Filmes de antes e depois:** passada do homem, passada da mulher e luta, gravados neste Mac pelo mesmo roteiro. À esquerda o jogo antigo, à direita o novo. Não estão no repositório, pelo peso.
- **Emenda do pescoço:** oito cabeças, sem furo nem corte de cor de frente e de lado. De costas o escudo tapa a nuca; ali vale a bancada.
- **Pontos claros:** mulher Aûre e homem Alder, antes, agora e com uma passada só, lado a lado (lote 53271630145).
- **Arco:** guardar e sacar quadro a quadro; troca com a espada nos dois sentidos; arco longo às costas sobre as cinco armaduras (lotes 53294097590 e 53294878822).
- **Só na bancada:** corrente, inimigo com mangual e a nuca vista de costas.

Dois achados sem causa conhecida: uma malha com medida inválida, avisada uma vez na base antiga e nunca mais; e o primeiro golpe de machado, que em dois lotes não saiu, com o corpo avermelhado. Essa parece ser a cor de quem leva dano; o que fere ali não foi achado.

| Prova | Resultado | Onde |
|---|---|---|
| repouso | a pele sai no máximo 1,5 mm do lugar, fora dos dedos | bancada |
| pulso | 1.000 poses sorteadas, separação zero | bancada |
| pé de apoio, quase morte e guarda | 0 a 2 cm/s durante o apoio | bancada |
| cabeça nova no corpo: 4 cabeças, cabeça virada, elmo e capuz | sem vão no pescoço; conferido a olho | bancada |
| montar o corpo | 41 a 115 ms; repartir os pesos, 2 a 14 ms | bancada |
| corpo novo, sem a cabeça nova: povos, guarda, armaduras e juntas | seis folhas conferidas a olho, sem erro no console; os ofícios saíam quase iguais, corrigido depois | jogo, nuvem |
| quadro inteiro, mesma nuvem, antes → depois | de pano: 192 → 194 chamadas de desenho, 883 → 827 mil triângulos; armadura completa: 192 → 188 chamadas, 861 → 839 mil triângulos | jogo, lote 53238099568 |
| corpo sem a cabeça nova, antes → depois | 50 → 14 mil triângulos de pano; a cabeça nova soma 24 mil | jogo, idem |
| conta do esqueleto por quadro, antes → depois | 0,02 → 0,11 ms de pano; 0,04 → 0,08 ms com armadura completa | jogo, idem |
| mão parada e andando, túnica, homem e mulher | fora do pano nas doze fotos | jogo, lote 53310229991 |
| periapto e diadema vestidos: homem, mulher, seis roupas e armaduras | no lugar; o diadema some sob elmo; 6 a 18 ms a cada troca, na máquina da nuvem | jogo, lote 53314216608 |
| quadros por segundo | não medido | pendente |

Repetir: `python3 ferramentas/foto/esqueleto/gera.py saida.json grupos` e a fila de fotos; `monta.swift` faz o filme.

## Pendências

- **Textura do pano:** estica na axila, no ombro e na costura da manga. A trama é da frente das armaduras, com pilotos à espera do sim de Felipe.
- **Pescoço com gola de malha:** a gola nova é da frente das armaduras; falta ver as duas juntas.
- **Mão no cabo:** trocar a medida por família pela de `V8.armaCabo` quando `teste/itens-raros` entrar no conjunto.
- **Cabeça nova:** capuzes só na bancada, onde sobram pontos pequenos de cabelo atrás do bacinete da mulher.
- **Quadros por segundo não medidos:** falta uma hora com o Mac na tomada, livre e sem o jogo de Felipe aberto. Não dá para dizer que atinge 30. A cor na primeira passada do corpo (02/01) também entra nessa medida: a conta é curta, mas o custo não foi medido.
- A capa ganhou mola, mas a forma ainda é dura. O desenho novo está sendo combinado com a frente das armaduras e pede prévia. Bainha e cabelo não têm movimento próprio.
- **Joias:** periapto e diadema aparecem no corpo de quem joga (`89zt3-joias-corpo.js`), com a forma da prévia aprovada por Felipe em 02/01/2027. Anéis não aparecem na mão, também por decisão de Felipe; o item e o efeito continuam. Periaptos e diademas com modelo próprio nos itens raros ou nas armaduras usam o deles quando os ramos se juntarem. A cor bate com a da prévia (ouro do diadema, mediana 157,106,51 na prévia e 163,106,43 no jogo).
- **Armas compridas guardadas:** as medidas novas de `teste/itens-raros` levam a espada longa e a bastarda às costas, onde ainda não há bainha. Fica para a junção.
- Arte das armaduras: as chapas acompanham o corpo novo, mas a forma delas é a mesma; coxotes e elmos pedem remodelagem.
- Ofício só muda a postura do jogador; os moradores estão fora do jogo.
- A postura dos inimigos herda sexo, idade e povo quando a ficha deles diz; o resto não mudou.
