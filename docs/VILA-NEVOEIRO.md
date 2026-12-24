# Aldermere, A Vila do Nevoeiro · fase 1 (concept e planta)

> 23/12/2026: por decisão de Felipe, a Vila do Nevoeiro é um lugar à parte, no cruzamento das estradas, e Aldermere passa a ser "a das Torres". A planta de Aldermere continua como está neste documento; onde ele diz "Vila do Nevoeiro", leia Aldermere. Ver [VILA-MOSTEIRO.md](VILA-MOSTEIRO.md).

Proposta para aprovação. **Nada daqui está no jogo.** A prévia fica em `previas/vila-nevoeiro/`: `index.html` (cena), `planta.html` (planta e cortes) e `planta.js` (todas as medidas; cena, desenho e contas leem daqui).

Nome oficial, por ordem do Felipe em 22/12/2026: **Aldermere, A Vila do Nevoeiro**. Aldermere vai no mapa e no letreiro; "Vila do Nevoeiro" e "a vila" são o nome popular. Barathrum é a província, e a igreja é a **Igreja de St. Cuthbert** ("catedral", neste documento, descreve o porte do prédio, não o nome). A troca no jogo está na branch local `nomes/cidades-e-som` (`docs/NOMES.md`), não nesta.

![Planta](../previas/vila-nevoeiro/planta.jpg)
![Cortes](../previas/vila-nevoeiro/cortes.jpg)

## Situação em 22/12/2026

Tudo aqui é prévia, em `previas/vila-nevoeiro/`. **Nada está no jogo.**

| fase | estado |
|---|---|
| 1. Concept e planta | pronta e aprovada pelo Felipe |
| 2. Trecho da Rua do Sal com materiais em foto | pronta na prévia; liberada pela aprovação automática de 22/12 |
| 3. Praça e catedral | não começou; depende da aprovação da fase 2 |
| 4. Interior, gente, sino e noite | não começou |
| 5. Auditoria | não começou |

**Falta na fase 2:** medir o FPS com a placa de vídeo livre (não confirmado); baixar de 776 mil para 700 mil triângulos olhando para a igreja; corrigir a emenda de um muro perto do portal e a foto esticada no topo da lenha.

**Falta antes de entrar no jogo:** mover ou refazer os 6 moradores e as 68 interações que caem dentro de volumes novos, e a aprovação do Felipe para implementar.

## Hoje e proposta

Números de hoje lidos do jogo em execução (main `9efb07b`); os da proposta, de `planta.js`.

| | hoje | proposta |
|---|---|---|
| casas | 31, de 1 andar, paredes de 2,9 a 4,2 m | 59, de 2 e 3 andares (31 com 3), cumeeira de 7,7 a 13,3 m |
| ruas | 2,2 a 4,2 m | ruas de 2,6 a 4,8 m; becos de 1,8 a 3,0 m; Rua do Sino de 5 a 9 m |
| praça | elipse quase plana (−0,22 a +0,35 m) | 667 m², declive de 4,8% (−0,65 a +0,94 m) |
| igreja | 27 × 51,6 m, topo a 37,2 m do piso | 39 × 69 m, torres 46 m, pináculos 52,5 m, abóbada 21 m |
| saídas | 6 | as mesmas 6, no mesmo lugar |

A catedral tem de 3,5 a 6 vezes a altura das casas. O relevo do anel (−4,25 a +3,05 m) é o do jogo; só a praça e o adro mudam de cota.

## Ruas

"Vê a catedral" é a parte do percurso com alguma torre à vista, calculada contra a altura das casas. "Trecho cego" é o maior pedaço seguido sem vê-la.

| rua | comprimento | largura | maior linha de vista | declive máx. | vê a catedral | trecho cego |
|---|---|---|---|---|---|---|
| Sino | 17 m | 5,0–9,0 | 16 m | 3% | 100% | 0 |
| Vela | 62 m | 2,6–4,6 | 16 m | 10% | 67% | 6 m |
| Carvão | 64 m | 2,6–4,4 | 29 m | 14% | 66% | 9 m |
| Água | 56 m | 2,8–4,4 | 26 m | 9% | 58% | 15 m |
| Sal | 52 m | 2,8–4,8 | 19 m | 10% | 47% | 23 m |
| Rostos | 43 m | 2,6–4,2 | 12 m | 10% | 76% | 5 m |
| beco do Lago | 26 m | 1,8–3,0 | 10 m | 12% | 42% | 12 m |
| beco da Encosta | 23 m | 1,8–3,0 | 11 m | 22% (escadaria) | 100% | 0 |
| beco da Parteira | 23 m | 1,8–3,0 | 9 m | 12% | 100% | 0 |
| beco do Coveiro | 63 m | 1,8–3,0 | 20 m | 9% | 49% | 17 m |
| Estrada da Ruína | 36 m | 2,8–3,0 | 34 m | 22% | 100% | 0 |

**Ainda não cumpre "vista de qualquer rua":** ela aparece em todas, mas não o tempo todo. O pior caso é a Rua do Sal, com 23 m cegos. Corrigir custa baixar casas para 2 andares ou abrir um largo ali.

## O que fica, muda e sai

- **Fica no lugar:** poço, forja, fogueira, viúva, celeiro, caravana, as 2 guaritas, as 6 saídas e o curral.
- **Muda de lugar com o interior:** taverna do Sino Partido (vai para a praça, 11 × 8 m), sobrado, padaria, sineiro, coveiro, moleiro, ferreiro, casa vazia, cabana, ervas, lavadeira, curtume, as 2 da borda, lenhador, aprendizes, cervejaria e pescador.
- **Sai:** 6 casas sem interior, a igreja atual e a plantação aberta, que vira horta murada.
- **Entra:** cruz do mercado, barracas, adro, cemitério de 204 m², muros de quintal (458 m) e torrezinhas de sino.

## O que quebra se só trocarmos o desenho

- **Moradores:** 36 têm posto dentro do anel; 6 ficariam dentro de parede.
- **Interações:** das 188 dentro do anel ou da catedral, 64 caem dentro de casas novas e 4 dentro da catedral (cripta e 3 velas). Parte delas acompanha a casa quando ela muda; o resto tem coordenada fixa.
- **Missões:** alvos fixos em `questTarget()` (`game-source.html`, linhas 4203–4212): benzedeira e erva amarga (cai na Rua da Água), sineiro e cripta, comida para a casa vazia, velas.
- **Colisão:** 135 dos 1.075 obstáculos do mundo estão no anel e precisam ser refeitos.

## Interiores

- **Casas:** os móveis de `88f`, `88fa` e `88fb` são montados em relação à casa e a acompanham. O térreo proposto tem 3,02 m de pé-direito médio. O andar de cima **não será visitável**: o piso do jogo guarda uma só altura por ponto.
- **Catedral:** entra-se andando pelo portal central, sem tela preta, como hoje: 6 degraus até o adro (+1,5 m) e 5 até o piso (+2,4 m). A escada da cripta fica no transepto leste e muda de coordenada.
- **Conflito a combinar:** os interiores da vila já estão no main (PRs 18, 19, 24 e 25). O PR 29, citado no pedido como sendo dos interiores, é o das nuvens e não toca na vila. A fase 2 mexe nas posições que `88f`, `88fa` e `88fb` usam; as duas frentes não podem correr juntas.

## Decisões antigas que esta proposta reverte

- Torre baixada de ~43 para ~36 m: volta a subir, para 46 m.
- Casas afastadas da igreja: voltam a encostar no adro.
- Igreja de massa e alvenaria: vira gótica, com arcobotantes e vãos abertos.

Mantidos da crítica anterior: casa em que o personagem cabe (porta de 2,2 m) e ninguém flutuando. A fase 2 tem de conferir o chão desenhado contra o chão andável, que no jogo é uma grade de 1,49 m.

## Custo

Medido na prévia a 1600 × 900. Triângulos e desenhos contam o quadro, sem a passada de sombra. O tempo é a mediana de 9 quadros, na menor e na maior de até 4 rodadas.

| vista | triângulos | desenhos | tempo por quadro |
|---|---|---|---|
| praça | 2,14 mi | 554 | 31–72 ms |
| rua sinuosa (Vela) | 1,25 mi | 307 | 19–43 ms |
| rua sinuosa (Carvão) | 2,29 mi | 779 | 30–68 ms |
| fachada | 1,30 mi | 292 | 37–77 ms |
| nave | 0,79 mi | 144 | 16–43 ms |

**Isto não é o FPS do jogo.** O tempo varia mais de duas vezes porque outras cópias do jogo usavam a placa durante a medida. O que dá para afirmar: a prévia, como está, é pesada demais para entrar. 30 FPS pede 33 ms com o jogo inteiro rodando.

**Teto PROPOSTO, a confirmar por medição no M1 na fase 2:**

| vista | triângulos | desenhos |
|---|---|---|
| praça | 900 mil | 350 |
| rua sinuosa | 700 mil | 300 |
| fachada | 800 mil | 350 |
| nave | 500 mil | 250 |

Referência: a praça de hoje fez 57 FPS com 348 desenhos, em máquina fria. O corte vem de não desenhar o que a rua esconde e de trocar telha e pedra soltas por versões simples à distância.

## O que serve e o que falta

- **Serve do jogo:** a malha do poço (8.752 triângulos) e da forja (30.896), usadas na prévia com o desenho original; moradores; texturas CC0 `cobblestone_floor_04`, `rock_wall_08`, `bark_brown_02`, `brown_mud_leaves_01`, `aerial_grass_rock`, `forrest_ground_01`.
- **Falta (foto CC0 ou pintura):** reboco manchado, enxaimel, telha, ardósia, chumbo, cantaria calcária e vitral.
- **Falta (modelo):** estátuas dos portais, gárgulas, teixo, barracas, carroça e lápides com acabamento.
- **Kit:** a fase 6 de `docs/KIT-MODULAR.md` (vila com o kit) disputa o mesmo lugar. Proponho que esta a substitua.

Nada foi baixado nesta fase; não há crédito novo.

## Provisório na prévia

Texturas pintadas por código, com repetição visível nos muros; materiais do poço e da forja trocados pelos da prévia; estátuas, gárgulas, teixo e vitral sem acabamento; moradores em pose fixa, só para escala; sem colisão. As imagens foram geradas num visor WebKit próprio, porque o WebGL do navegador do aplicativo estava desligado.

# Fase 2: trecho da Rua do Sal

Prévia isolada em `previas/vila-nevoeiro/rua/index.html`, fora do jogo. Vai da boca da praça até 46 m rua adentro, com a boca do Beco do Coveiro. A rua varia de 4,6 a 2,8 m de largura. Anda-se com W A S D.

![Igreja ao fundo](../previas/vila-nevoeiro/rua/igreja.jpg)

## O que há nela

- **Materiais em foto CC0** (Poly Haven), sem download novo: cópias das que o projeto já tinha, listadas em `docs/CREDITOS.md`. São 7 materiais e 6,5 MB. Sujeira com causa: respingo no pé da parede, escorrido, musgo do lado sem sol, reboco caído que mostra o tijolo.
- **Madeira lavrada:** cada viga treme, tem quina quebrada e pega outra tábua da foto.
- **Calçada pedra a pedra**, valeta de água, poças; vidro de losango com cada pedaço inclinado de um jeito.
- **Portal antigo:** dois esteios e uma verga de antes da vila, com as casas encostadas neles.
- **Luz do céu e dos lampiões calculada uma vez**, na montagem. Por quadro, só o sol.

## Mudou na planta

As casas em (3,3; 41,2) e (8,2; 30,5) caem de 3 para 2 andares. Com isso, o maior trecho da Rua do Sal sem ver a igreja cai de 23 para 12 m, e ela aparece em 57% da rua (antes, 47%).

## Colisão

Sai da própria malha: grade de 10 cm com tudo o que está entre 0,36 e 1,78 m do chão, engordada em 30 cm.

- 173 de 173 pontos do eixo passam.
- 200 caminhantes ao acaso, 120 mil passos, nenhum dentro de parede.
- A prova achou dois vãos por onde se saía da rua. Os dois ganharam portão de quintal.
- A borda do trecho é um limite invisível; no jogo a rua continua ali.

## Desempenho: FPS não confirmado

MacBook Air M1, 1600×900, com 2 ou 3 cópias do jogo de outras sessões usando a placa. Passeio de ida e volta, contexto conferido:

| medida | FPS médio | quadro mediano |
|---|---|---|
| antes de aliviar (2 passeios) | 12 e 14 | 62 e 54 ms |
| depois (3 passeios, mesma versão) | 32, 10 e 10 | 23, 82 e 78 ms |

A mesma versão variou três vezes conforme os outros programas: **estes números não provam nem 30 FPS nem a falta deles, e não provam o ganho.** Falta medir com a placa livre.

- Triângulos: 451 a 765 mil por vista, máximo de 776 mil no passeio. **Passa do teto proposto de 700 mil** quando se olha para a igreja. Desenhos: 46 a 226, dentro de 300.
- O peso está em pintar pixel, não em triângulo: com um quarto dos pixels, o quadro mais rápido caiu de 122 para 35 ms.
- Passada prévia de profundidade: testada, sem ganho claro, não adotada.

## Provisório

Igreja, praça e casas distantes são fundo simplificado (fase 3). Sem gente nem som. Topo da lenha com foto esticada; emenda visível na quina de um muro, perto do portal. Os interiores não abrem.

# Fase 3: a cidade inteira no acabamento final (23/12)

Prévia: `previas/vila-nevoeiro/cidade/`. Abrir com `python3 ferramentas/servidor.py 8791` e ir a `/previas/vila-nevoeiro/cidade/`. Monta em 26 a 31 s neste Mac.

![Praça](vila-nevoeiro-cidade/praca.jpg)
![Rua da Vela](vila-nevoeiro-cidade/vela.jpg)
![Rua do Carvão](vila-nevoeiro-cidade/carvao.jpg)
![Rua da Água](vila-nevoeiro-cidade/agua.jpg)
![Nave](vila-nevoeiro-cidade/nave.jpg)

`cidade/cena.js` é a cena da fase 1 com as casas (`rua/casa.js`), os materiais em foto e a luz por vértice (`rua/foto.js`) da Rua do Sal. As 59 casas, os muros, a praça e St. Cuthbert usam o mesmo material. Fotos: `ferramentas/foto/aldermere/cidade.json`.

## Assada (23/12, 23h33)

![Assada, reaberta do pacote](vila-nevoeiro-cidade/assada.jpg)

`cidade/assar.html` separa a cidade em quadras de 16 m, reduz em três níveis (perto, meio, longe) e grava `ferramentas/assados/aldermere.bin` (25,7 MB, só no branch `cidades/aldermere-no-jogo`, porque será refeito quando as portas abrirem). Rodar de novo leva 50 s: servidor na 8791 e `/previas/vila-nevoeiro/cidade/assar.html`.

| Vista | Triângulos antes | Assada | Desenhos | Teto proposto |
|---|---|---|---|---|
| Praça | 2,51 milhões | 961 mil | 819 | 900 mil / 350 |
| Rua da Vela | 1,43 milhão | 530 mil | 522 | 700 mil / 300 |
| Fachada | 1,42 milhão | 604 mil | 586 | 800 mil / 350 |
| Rua da Água | 2,77 milhões | 987 mil | 968 | 700 mil / 300 |
| Nave | 784 mil | 380 mil | 395 | 500 mil / 250 |

O assado sai do mesmo leitor que o jogo usa. Canais por vértice: `aA` = luz do céu, lampião, altura sobre o chão, vermelho; `aL` = verde e azul. **FPS não medido.** Desenhos acima do teto: juntar materiais e quadras.

**Falta na prévia:** pedras da nave grandes, juntas do piso da nave claras demais; folhagem do cemitério clara; gente é só escala.

## Dentro do jogo, em montagem (23/12, 23h45)

![Aldermere nova dentro do jogo](vila-nevoeiro-cidade/no-jogo.jpg)

No branch `cidades/aldermere-no-jogo`, o jogo abre a cidade nova com `?aldermere=nova` (prova: `cena=13.9,13.2&hora=11&aldermere=nova`). Sem o parâmetro nada carrega e abre a vila antiga; conferido nos dois casos. **Não está na `main`.**

Para refazer: assar (acima), `python3 ferramentas/aldermere.py` (gera `src/v8/89zh-aldermere.js` e `assets/aldermere-nova/`, que fica fora do git), `python3 build.py`. Num clone novo desse branch, rodar os dois últimos antes de abrir com o parâmetro.

| Feito | Como |
|---|---|
| Desenho em três níveis | `ferramentas/aldermere-obra.js`, pelo leitor de Ferrugal |
| Vila antiga some do desenho | por etiqueta: casas, vilaDentro, vila, stCuthbert, trigo, couve, arada, lama |
| Chão, degrau e parede | grade de 20 cm e alturas de 1 m, do mesmo assado |

### A praça da catedral (24/12)

Pedido de Felipe: **a catedral fica de frente para uma praça majestosa, sem obstáculo visual diante dela.** Vale sobre o que este documento diz antes.

![A praça no jogo](vila-nevoeiro-cidade/praca-no-jogo.jpg)
![Na prévia](vila-nevoeiro-cidade/praca-da-catedral.jpg)

- A praça vai do poço ao adro, com cerca de 35 m de largura diante da fachada. A Rua do Sino saiu; o que havia entre as duas mudou de lugar (o sobrado está no lado leste, a padaria na Rua da Vela).
- Diante da igreja o chão é plano (cota 0,55). A cruz do mercado, as barracas e os lampiões foram para as bordas; no meio só ficam a fogueira e o poço, que não saem do lugar.
- Beco da Encosta, Beco da Parteira e Estrada da Ruína agora saem da praça.

### Conferido no jogo

- **Caminhos (com a praça nova):** da praça se chega, com a largura do corpo, às seis saídas, à forja, ao cemitério, ao adro, ao altar e ao transepto.
- **Casas:** as 20 abrem, com interior e morador (`src/v8/15c-aldermere-casas.js`, gerado). As cinco sem nome da vila antiga, que seguiam invisíveis e tapavam duas portas, viraram casas fechadas da cidade nova.
- **Pedra escura, achada a causa:** `leve/pacote.js` arredondava a normal 127 para 128, que em 8 bits é -128; toda face reta para cima, leste ou sul ficava virada ao contrário. Corrigido e assado de novo. **O mosteiro da Vila do Nevoeiro usa a mesma receita: precisa ser assado de novo** (`previas/nevoeiro-mosteiro/leve/assar.html` e `salas/assar.html`) e ter a luz revista.
- **Boca da mina:** o muro do Beco do Coveiro abre cerca de 4 m, com um lampião; da praça são 70 m andando ([foto](vila-nevoeiro-cidade/boca-da-mina.jpg)). A entrada voltou para a própria boca.
- **Pontos fixos:** o que era da porta de uma casa foi com ela; o que caiu dentro de parede foi para o chão livre mais próximo (`AL.pontos` em `ferramentas/aldermere-obra.js`). `questTarget()` segue a casa vazia.
- Praça: 1,7 a 2,0 milhões de triângulos, 720 a 830 desenhos. **FPS não medido.**

**Falta, nesta ordem:**

1. Ver de perto plantas e objetos que mudaram de lugar, a folha das portas e o capim que nasce na praça e no pátio da mina.
2. Cripta e velas da igreja nova; casa da viúva no estilo da cidade; avisos de lugar.
3. Percurso com o controle, saves, FPS; tirar o parâmetro e juntar na `main`.
