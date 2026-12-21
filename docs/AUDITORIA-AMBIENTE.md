# Auditoria do ambiente: fora, dentro, luz, paleta, filtros e o MacBook Air M1

21 cenas fotografadas no app copiado em 21/12/2026, janela de 1440 × 765 pontos (a tela do M1, sem a barra de menus), escala de pixel 1,25. As fotos estão em `previas/ambiente/`.

## Como medi, e o que ainda falta medir

- **CPU**: tempo do quadro do jogo (simulação, IA, poses e chamadas de desenho), mediana de 3 s.
- **GPU**: um quadro desenhado com espera da placa (`gl.finish`), mediana de 7.
- **Ainda não medido**: FPS na tela.
  - Durante a auditoria, outra cópia do jogo, de outra sessão, estava aberta e dividia a GPU. Com as duas abertas, a janela recebia 2 a 4 quadros por segundo.
  - Os tempos de GPU acima de 100 ms vêm dessa disputa e não valem como medida.
  - Antes de mudar qualquer coisa, repito a medida com só uma cópia aberta e a janela na frente. Esse número passa a ser a régua de cada fase.

| Cena | CPU ms | GPU ms | Chamadas | Triângulos |
|---|---|---|---|---|
| 01 praça, dia | 14,1 | 38,6 | 438 | 1,19 M |
| 02 praça, noite | 9,1 | 15,2 | 407 | 1,13 M |
| 04 praça, chuva | 13,8 | 12,1 | 446 | 1,19 M |
| 05 adro da catedral | 11,2 | (disputa) | 604 | 1,58 M |
| 06 vila, leste | 12,3 | (disputa) | 651 | 1,71 M |
| 07 vila, oeste | 10,2 | 14,7 | 332 | 1,09 M |
| 08 vale norte | 7,9 | 11,2 | 137 | 0,58 M |
| 09 estrada | 9,4 | 9,1 | 108 | 0,56 M |
| 10 Salmoura | 13,0 | 10,2 | 167 | 0,79 M |
| 12 nave da catedral | 12,8 | (disputa) | 754 | 1,79 M |
| 14 cripta | 5,7 | 8,7 | 116 | 0,13 M |
| 15 padaria, por dentro | 9,5 | 11,9 | 224 | 0,88 M |
| 16 taverna | 4,8 | 7,5 | 30 | 0,07 M |
| 17 cabana | 5,2 | 6,8 | 19 | 0,04 M |
| 18 mina | 5,9 | 8,0 | 73 | 0,07 M |
| 20 casa de Salmoura | 10,3 | 11,4 | 163 | 0,74 M |
| 21 capela de Salmoura | 10,2 | 11,4 | 172 | 1,23 M |

Para 30 FPS, CPU e GPU juntos precisam caber em 33 ms por quadro.

- **Onde a conta aperta**: onde a catedral aparece, que passa de 600 chamadas e 1,6 M triângulos. A praça de dia também é pesada, com 38,6 ms de GPU.
- **Onde sobra folga**: nos interiores das zonas antigas (taverna, cabana, mina, cripta).
- **Desperdício**: dentro das casas novas da vila e de Salmoura, o mundo lá fora continua sendo desenhado (de 160 a 220 chamadas e até 1,2 M triângulos), mesmo sem aparecer.

## Defeitos, por gravidade

| # | Onde | O que se vê | Causa provável |
|---|---|---|---|
| 1 | Cripta, mina (14, 18) | Quase preto: não se lê a arquitetura nem o chão | Exposição e luz ambiente baixas demais; só a tocha ilumina, e com alcance curto |
| 2 | Estrada (09) | Uma mancha verde-oliva lisa, sem textura, no primeiro plano | Malha de chão sem material de terreno, ou com cor chapada |
| 3 | Montanhas (01, 03, 09) | Facetas grandes e cinza chapado; neve em polígonos recortados | Anel do horizonte com poucos vértices e sombreamento facetado; a neve não acompanha o relevo |
| 4 | Casas novas por dentro (06, 15) | Parede de madeira que parece casca cinza borrada, sem tábua nem junta; luz chapada | Textura pequena esticada na parede inteira; nenhuma luz quente da janela ou da vela |
| 5 | Taverna (16) | Parede com padrão miúdo repetido, como papel de parede; móveis de caixa; fogo plano | Zona antiga, que nunca passou pela reforma das casas novas |
| 6 | Névoa (03) | A cena "névoa" saiu limpa, com céu aberto | Falta conferir se a névoa demora a subir ou se só existe no vale |
| 7 | Céu (01, 03, 09) | Degradê liso, sem nuvem e sem camada de luz | Céu de cor única |
| 8 | Capim do vale (08) | Cartões repetidos, verde-amarelo saturado demais | Paleta do capim fora da faixa sóbria; pouca variação de altura e de cor |
| 9 | Nave (12) | Bancos de caixa; nave escura, sem feixe de luz das janelas | Faltam modelo nos bancos e luz direcional entrando pelos vitrais |
| 10 | Desempenho geral | Catedral e praça pesadas; interiores desenham o lado de fora; 8 luzes sempre ligadas | Nada é escondido por oclusão; as luzes não são cortadas por zona |
| 11 | Hardware | O preset "M1 OPTIMIZED MASTER" já existe e vem ligado: resolução interna até 1600 × 1000, escala que cai quando a média passa de 36 ms e profiler com média e 1% low (`__barathrum73.perf`). A escala reage ao que mede, então baixa a resolução até quando o gargalo é a CPU | Ajustar o preset para cortar chamadas e sombras, não só pixels |

O que está bom e fica:

- A praça de dia, com o calçamento, as casas da praça e a fogueira.
- Salmoura na neblina: as palafitas, a cor da água e as lanternas funcionam.
- A pedra da catedral.

## Proposta de trabalho, em fases (cada uma com prévia para aprovação)

1. **Régua de desempenho e qualidade para o seu hardware.**
   - Medir o FPS de verdade, com uma cópia só do jogo aberta.
   - Usar o preset M1 que já existe e o profiler dele como régua, com média, 1% low e 0,1% low por cena.
   - Quando o gargalo for de CPU (chamadas), o preset passa a cortar detalhe e sombra em vez de só baixar a resolução.
   - Entram também:
     - interiores sem o mundo de fora;
     - catedral com versões simplificadas para a distância;
     - luzes cortadas por zona.
   - Meta: 30 FPS estáveis no MacBook Air M1 em todas as 21 cenas.
2. **Luz e filtros.**
   - Exposição por lugar: subterrâneo, interior, rua de dia e rua de noite.
   - Correção de cor com paleta sóbria e névoa de altura nos vales.
   - Céu com nuvens em camadas e a luz do sol atravessando os vitrais da nave.
   - Cripta e mina legíveis, sem perder o escuro.
3. **Paleta.**
   - Uma tabela de cores para terra, capim, pedra, madeira, palha, neve e água.
   - Aplicada a todos os materiais de fora, com o capim e o verde do vale trazidos para tons mais terrosos.
4. **Fora.**
   - Montanhas com mais relevo e neve que acompanha a encosta, sem os polígonos recortados.
   - O chão chapado da estrada corrigido.
   - O poço e a forja refeitos, sem low poly (pendência antiga).
   - Os mapas da vila e do vale no estilo gravado da província.
5. **Dentro.**
   - Paredes de tábua com junta e textura no tamanho certo.
   - Luz de janela de dia e de vela à noite.
   - Taverna, cabana e casas antigas refeitas no padrão das casas novas.
   - Bancos e móveis da nave modelados.
   - Texturas apenas fotográficas CC0 ou pintadas, com a licença registrada em `docs/CREDITOS.md`.

A fase 1 vem primeiro porque as outras acrescentam peso: sem a régua, não dá para provar que cada uma cabe nos 33 ms.

## Fase 1 aplicada: medida de verdade no M1

Medido no app copiado com só uma cópia do jogo aberta, a janela na frente, 1440 × 765 pontos e escala de pixel 1,25 (qualidade "média" do perfil de teste). Cada cena ficou 5 s parada.

**O gargalo era a tela de título.** Depois do esmaecer, ela continuava por cima do jogo com `opacity:0`, e o logo de cinco sombras com névoas animadas era repintado a cada quadro. A conta era essa:

- o código de um quadro levava 7 ms e o desenho do 3D, 8 ms;
- mesmo assim, saíam 5 a 6 quadros por segundo em qualquer cena;
- escondendo só o título, o jogo subia para 37,7 FPS.

O defeito entrou com o redesenho do título (`cb82bce`) e só existe nesta branch: a main e o app instalado não têm.

| Cena | Antes (FPS) | Depois, 1ª rodada | Depois, rodada final | Quadro p99 final |
|---|---|---|---|---|
| praça, dia | 5,3 | 21,3 | 37,6 | 33 ms |
| praça, noite | 4,5 | 23,4 | 38,5 | 29 ms |
| adro da catedral | 6,0 | 19,2 | 34,8 | 37 ms |
| nave | 5,8 | 20,7 | 42,9 | 41 ms |
| vila, leste | 6,0 | 19,0 | 59,9 | 22 ms |
| padaria, por dentro | 5,9 | 27,8 | 60,1 | 19 ms |
| estrada | 6,8 | — | 59,5 | 20 ms |
| Salmoura | 6,7 | 27,9 | 55,5 | 34 ms |

As duas rodadas de "depois" têm o mesmo código. A primeira veio logo depois de meia hora de medidas seguidas, com o M1 (sem ventoinha) quente. A rodada final veio depois de um minuto de descanso.

**O que mais entrou nesta fase:**

- **Dentro de casa, só a casa:** o que fica a mais de 24 m sai do desenho enquanto quem joga está lá dentro. A padaria caiu de 296 para 86 chamadas.
- **Peças do mesmo material viram uma malha só:** portas, vultos da névoa e itens no chão. A nave caiu de 759 para 674 chamadas, e a praça de 464 para 418.

**O que foi testado e não pesa:** a sombra do fogo. Em quatro medidas alternadas, com e sem ela, deu 30,2 contra 31,5 FPS.

**O que fica para medir na próxima rodada:**

- O adro e a nave são as cenas mais apertadas: entre 35 e 43 FPS, com quadros p99 de até 41 ms.
- A medida foi feita na qualidade "média". No seu perfil, o preset M1 deve estar ativo.

## Fase 2 aplicada: luz e filtros, medida no M1

**Condições da medida.** App copiado com perfil novo, só uma cópia do jogo aberta, janela na frente, 1440 × 765 pontos. Cada cena ficou 5 s parada. O perfil novo já começa com o preset **M1**, que é o padrão do jogo; a fase 1 tinha sido medida na qualidade "média" de um perfil antigo, então as duas tabelas não se comparam número a número.

| Cena | FPS | Quadro mediano | Quadro p99 |
|---|---|---|---|
| praça, dia | 60,1 | 16,5 ms | 20 ms |
| praça, noite | 60,0 | 16,6 ms | 19 ms |
| adro da catedral | 59,4 | 16,8 ms | 21 ms |
| nave | 55,0 | 17,4 ms | 35 ms |
| vila, leste | 60,0 | 16,7 ms | 20 ms |
| padaria, por dentro | 60,0 | 16,6 ms | 21 ms |
| estrada | 60,1 | 16,7 ms | 18 ms |
| Salmoura | 60,1 | 16,7 ms | 19 ms |

**O que entrou na fase 2:**

- **Céu (`89v-ceu.js`):** nuvens baixas, claras do lado do sol e com base escura, e cirros altos. A cobertura de nuvens vem do tempo que já existia.
- **Névoa do tempo:**
  - "Névoa densa" agora engrossa o ar também na vila.
  - A serra, o chão do vale, os recortes de montanha ao longe e o céu se velam juntos.
  - Com névoa ou chuva, o sol amolece e o céu devolve parte da luz.
- **Subterrâneo:** cripta, mina e masmorra têm o ambiente mais alto. O escuro fica na distância e na névoa, não no chão sob os pés.
- **Nave:** os feixes dos vitrais passam a aparecer, e do lado da sombra sobra um claro de céu.
- **Filtro de cor depois do ACES:** 12% menos saturação, sombra fria e luz morna.

**O que ficou para as próximas fases:**

- **Fase 3:** o capim verde demais do vale.
- **Fase 4:** os lençóis da serra de perto, com buracos, que a névoa deixa mais visíveis.
- **Fase 5:** a mina e a cripta, que ainda são salas de caixa.

## Fase 4 aplicada (lado de fora)

- **Serra:** a rocha usa três projeções em duas escalas (130 m e 31 m), normalizada pela média da textura, com estratos. A normal tomba pelo declive de dois ruídos, então o relevo aparece na luz. A neve é calculada por pixel: pega só onde a encosta deita e tem a borda de ruído, não a do polígono. O detalhe some entre 520 e 1500 m.
- **Poço e forja:** refeitos peça por peça em `src/v8/89w-poco-forja.js`, com as peças antigas retiradas por área. O poço ganhou anel em fiadas, capa de lajes, sarilho, corda, balde de aduelas e telhadinho de tabuinha. A forja ganhou telheiro com mão-francesa, lareira de pedra com brasa que pulsa, coifa e chaminé, fole de couro, bigorna com chifre, tina, rebolo e parede de ferramentas. Tudo é juntado por material com `V8.fundir`.
- **Estrada:** a mancha lisa era a malha de longe, visível entre o fim do fade da viagem (760 ms) e a primeira célula de chão (cerca de 930 ms). Agora a cortina só abre quando o chão está debaixo do jogador.
- **Mapas:** os três níveis gravados (c5e157c) estão de pé. Ficam duas pendências no arquivo do Felipe: no da Vila, o rótulo "poço" se sobrepõe a "praça do mercado"; no do Vale, as montanhas são um emaranhado de traços.
- **FPS:** em 21/12 a máquina estava em estado térmico "fair", reiniciada havia 47 min e com o Spotlight reindexando. Nessas condições, o build da fase 2 (antes 55–60) caiu para 13–22 FPS. Medidos lado a lado nas mesmas condições, fase 2, fase 3 e HEAD dão o mesmo número (praça 13,4 / 12,5 / 12,8; padaria 22,5 / 18,2 / 22,0), então as fases 3 e 4 não custam nada a mais. O número absoluto precisa ser medido de novo com a máquina fria.

## Fase 5 aplicada (dentro)

- **Casas novas (vila e Salmoura):** cada parede era uma caixa só, com a textura esticada. Agora é tábua em pé de 18 a 28 cm sobre fundo escuro (a junta é o fundo), com travessa e rodapé. De dia, uma luz fria entra pela primeira janela e some no crepúsculo; à noite a vela vai de 1,4 a 4,2. As duas luzes são compartilhadas: uma de cada, na casa em que o jogador está.
- **Taverna, cabana e casas de entrar** (`src/v8/89x-dentro-antigo.js`, removido depois: ver abaixo): a parede de reboco com textura de pano virou tábua da oficina (foto de madeira com relevo), e o piso virou assoalho. Toda caixa passa a ter a textura no tamanho dela. Mesas e bancos ganharam pés, a cama ganhou postes e cabeceira, e o baú ganhou cintas de ferro. Nenhuma construção antiga foi editada: o módulo age por cima.
- **Nave:** os bancos têm cabeceira recortada (pé, braço e espaldar alto), espaldar de travessas e genuflexório.
- **Cripta e mina:** ficam como saíram da fase 2.
- **Console:** sem erros. **FPS:** não medido nesta fase, porque a máquina segue nas condições descritas na fase 4. A conta de desenho quase não muda: as peças novas são fundidas por material.
- As prévias estão em `previas/dentro-f5/`.

## FPS com a máquina fria (21/12, depois das fases 1–5)

Medido com o build 58e01e1 no preset M1, a 1440 × 765, com só uma cópia do jogo aberta e a janela na frente. Antes de medir, a máquina estava em estado térmico "nominal" e o jogo ficou 5 s parado em cada cena.

| Cena | FPS | Mediana do quadro | p99 | Chamadas |
|---|---|---|---|---|
| praça, dia | 57,3 | 17,7 ms | 25,5 ms | 348 |
| praça, noite | 58,4 | 19,1 ms | 26,4 ms | 328 |
| adro | 60,1 | 16,8 ms | 21,2 ms | 525 |
| nave | 50,7 | 19,0 ms | 27,5 ms | 635 |
| leste | 60,0 | 16,6 ms | 20,1 ms | 193 |
| padaria | 60,0 | 16,8 ms | 18,6 ms | 79 |
| estrada | 60,1 | 16,7 ms | 18,1 ms | 145 |
| Salmoura | 60,1 | 16,6 ms | 18,6 ms | 109 |

- Nenhuma cena fica abaixo de 50 FPS, e o pior p99 (27,5 ms, na nave) ainda cabe nos 33 ms da meta de 30 FPS.
- Na primeira passada, Salmoura deu 41 FPS: a máquina tinha voltado para o estado "fair" bem nessa última cena. Com a máquina fria de novo, o build da fase 4 e o da fase 5 deram os dois 60,1. A diferença era calor, não código.
- Os 13 a 22 FPS medidos mais cedo vieram de duas coisas juntas: a máquina estava quente e outra cópia do jogo estava aberta, renderizando ao mesmo tempo.

### Sobreposição com o PR #19

O PR #19 (na main desde 0af36cf) passou a abrir a taverna, a cabana e as casas do moleiro, do ferreiro e a vazia no próprio lugar, construídas pelo `88f-vila-dentro.js`. É o mesmo construtor que ganhou, na fase 5, a tábua em pé, a luz de janela e a vela da noite, então essas casas já recebem a melhoria. As salas antigas da zona subterrânea deixaram de ter entrada, e o `89x-dentro-antigo.js` só servia a elas. Por isso foi removido depois do merge da main na `interface/hud-aaa`. O merge não deu conflito, e o `index.html` gerado pelo build ficou idêntico ao que veio do merge.
