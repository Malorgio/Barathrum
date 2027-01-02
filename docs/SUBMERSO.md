# Fundo do Seixo: a água por dentro

Pedido de Felipe (27/12/2026): "revise a experiencia de exploração sub aquática, trate como um novo bioma e use as referencias visuais. crie baús ruínas etc. torne mergulhar uma experiencia de exploração dentro do jogo".

`?mergulho=velho` abre o jogo como era antes, para comparar. O nado de superfície, aprovado em 26/12, não mudou.

## Onde fica

Baía de Seixo, no sul, na ponta da trilha do sul (x −1180, z 3308). Entra-se pela praia. O **Rochedo Vivo** aflora a uns 110 m da areia e serve de marco para quem está em terra.

## Os lugares, na ordem de quem entra

| Lugar | Fundura | O que é |
|---|---|---|
| Campo de Fita | 3 a 7 m | relva marinha cortada por uma língua de areia limpa: é a rota |
| Rochedo Vivo | 10 m até a tona | duas agulhas de pedra com passagem entre elas |
| Gruta da Luz | 9 m | túnel em curva, câmara com claraboia e bolsa de ar, saída para o claro |
| Claustro Afogado | 14 m | muros com janela em fila, galeria de arcos, torre com ar preso no alto, cripta sob a laje |
| Nau do Seixo | 16 m | casco de 25 m tombado de leve, rombo a boreste, porão, câmara de popa com ar no canto |
| O Escuro | 18 a 30 m | a beirada, um arco de pedra e a ossada de uma baleia |

Cada lugar se vê do anterior, ou a areia limpa da rota leva até ele. São no mapa e na bússola: Fundo do Seixo, Claustro Afogado e Nau do Seixo.

## Regras do bioma

1. **Água fria.** Fita, alga alta, tufo pardo e vermelho, leque, esponja, anêmona, mexilhão, ouriço, estrela. Nada de recife tropical colorido.
2. **Cada planta tem motivo.** A fita pede areia rasa fora da rota. A alga alta pede pedra com luz. Leque e esponja pedem parede. Dentro da gruta quase nada nasce.
3. **O vermelho some primeiro.** A cor se perde com a fundura e com a distância; perto do olho a coisa volta a ter cor.
4. **A luz vem do sol do jogo**, dobrada pela água. Raio, rede de luz na areia, janela de céu a pino e espelho fora dela. Ao pôr do sol tudo aquece; com chuva perde o raio; à noite é escuro de verdade, e a braçada acende a água.
5. **O que se vê barra, o que barra se vê.** Pedra e ruína usam uma grade só para a malha, a colisão e a câmera. A nau usa a conta do próprio casco. Passa-se por planta, peixe e cabo solto.
6. **Nada de coisa moderna:** nem cilindro, nem máscara, nem lanterna, nem minimapa, nem texto de missão.

## Mergulho

- O olhar aponta o rumo; pulo sobe, agachar segurado desce, toque curto volta à tona, como antes. No fundo do Seixo o corpo anda um pouco mais (2,3 m/s, contra 1,95).
- **Fôlego:** 66 s nadando, 51 com pressa, 85 parado (era 44, 34 e 56). Vale em toda água. A barra continua sem número.
- **Sem golpe nem aparo** (Felipe, 02/01/2027): de cabeça debaixo d'água, e já na descida, nenhuma arma ataca nem apara, por tecla, mouse, controle ou toque, e nada se gasta. Golpe no meio, aparo aberto e carga segurada caem ao mergulhar; botão segurado no fundo não solta golpe na tona. Na superfície os dois seguem valendo. A guarda (bloquear) não mudou. Quem decide é `V8.mergulhando`, em `89zy-nado.js`.
- **Ar preso:** gruta, torre e câmara da nau. Ali a cabeça para na linha d'água e o fôlego volta.
- **Câmera:** desce com quem mergulha. No mar ela parava perto da tona. Em terceira pessoa agora também se olha para cima.

## Baús

Sete achados, só com itens e raridades que já existiam (`V8.achados.saque`) e Lume. Cada um abre uma vez; o save guarda quais em `submerso.aberto`.

| Achado | Onde |
|---|---|
| Baú | pé do Rochedo Vivo |
| Baú | câmara da Gruta da Luz |
| Afogado | saída da gruta |
| Cofre | cripta do claustro |
| Baú | porão da nau |
| Cofre | câmara de popa |
| Baú | dentro da ossada: o melhor |

## Arquivos

| Arquivo | O que faz |
|---|---|
| `src/v8/12z-submerso-agua.js` | cor da água, raio e rede de luz, no mesmo pedaço de shader da névoa |
| `src/v8/16zq-submerso-chao.js` | relevo do leito, rota, distância até a pedra, bolsas de ar |
| `src/v8/89zzq-submerso-obra.js` | rochedo, gruta, claustro, nau, ossada e o chão de perto |
| `src/v8/89zzr-submerso-vida.js` | plantas, cardumes, águas-vivas |
| `src/v8/89zzr2-submerso-ceu.js` | superfície vista de baixo e poeira viva |
| `src/v8/89zzs-submerso-mergulho.js` | hora e tempo, colisão do corpo e da câmera, ar preso, baús, save |
| `src/v8/89zzt-submerso-aguas.js` | a mesma linguagem nas outras águas |
| `src/v8/89zzu-submerso-barcos.js` | os dois barcos afundados pequenos, com um achado cada |

Em arquivos antigos só entraram ganchos: `89zy-nado.js`, `70-comandos.js`, `84f-costa.js`, `89zs-achados.js`, `89zzj-canal.js` (só dá nome à folha d'água) e `build.py`.

**Custo da cor da água.** O pedaço de `12z` vai em todos os materiais do jogo, então ali só mora a perda de cor. Raio, rede de luz e ruído ficam atrás de `AG_FOTO`, que só os materiais do fundo ligam. Não ponha conta nova fora desse `#ifdef`: ela pesa também em terra.

**Vista curta.** Embaixo a câmera desenha só até 220 m. A serra e o retrato da mata devolvem a própria cor além de 230 m, e apareciam como cacos claros na água.

A obra só começa a ser feita a 600 m da baía, aos poucos, e debaixo d'água a ilha não se desenha.

## As outras águas

Mesma luz e mesmo mergulho, caráter próprio. As plantas nascem em volta de quem mergulha, sempre no mesmo lugar, e nada delas barra.

| Água | Cor e alcance da vista | O que vive e o que há |
|---|---|---|
| Lagoa da Revelação | turfa: verde pardo, vista curta | planta de água doce, lodo, galho afundado, perca e um lúcio sozinho |
| Lago de Salmoura | leite esverdeado, parado | cubos de sal, galho branco, nuvem de camarão miúdo; quase nenhuma planta |
| Fiorde de Hrafnvik | azul fundo, a vista mais longa | alga alta, pedra escura, ouriço, bacalhau em cardume |
| Mar do norte | azul frio | pedra, tufo vermelho, ouriço, estrela |
| Resto da costa | verde do Seixo | relva marinha, pedra, prata em cardume |

A lagoa chega a 30 m de fundo (medido em −3600, 670). Dois barcos pequenos afundados, um no fiorde e um no lago de Salmoura, guardam um achado cada.

## Provas na bancada (27/12/2026)

A bancada carrega os mesmos arquivos do jogo, com luz e chão simples.

- **Nada atravessável:** 63 mil passos de nado empurrando contra rochedo, gruta, claustro, nau e beirada. Nenhum entrou na pedra; o centro do corpo nunca chegou a menos de 35 cm.
- **Nada invisível barrando:** na nau, 5 de 2.789 pontos de colisão longe da madeira visível; no rochedo, na gruta e na beirada, nenhum em 1.067; no claustro, 5 de 774, dois deles nas colunas da cripta, que a conta não incluía.
- **Câmera:** 10.871 posições em volta do corpo, nenhuma dentro da pedra.
- **Caminho:** o corpo nadou da tona até os sete achados e as três bolsas de ar, ida e volta. A cripta não deixava passar; o vão da laje foi alargado de 2,4 para 3,5 m.
- **Obra:** em passos pequenos, soma de 2 a 3 s; o passo mais longo medido foi de 78 ms.

## Provas no jogo (27/12/2026)

- Os sete achados abriram debaixo d'água, com aviso, demora e Lume; o save guardou e devolveu os sete.
- O fôlego voltou no ar preso da gruta. Poente, noite e volta à praia sem resto de cor da água em terra.
- Do lado da praia, a obra ficou pronta em 5 a 13 s, conforme a carga do Mac.
- **Barcos pequenos:** o do fiorde está em (1554, −3623), a 19 m de fundo; o de Salmoura em (−597, 2268), a 5 m. Os dois achados abriram.
- **Capela da Espera:** a arca afogada continua ao alcance de quem mergulha.
- Nenhum erro de JavaScript nas rodadas.

**Custo no M1, em pares contra `?mergulho=velho`.** Tempo de desenho, em ms, na resolução que o jogo escolheu:

| Lugar | Antes | Agora |
|---|---|---|
| Na tona | 21,3 | 21,3 |
| Campo de Fita | 18,5 | 13,7 |
| Rochedo Vivo | 13,9 | 16,6 |
| Claustro Afogado | 7,1 | 17,3 |
| Nau do Seixo | 15,3 | 14,6 |
| O Escuro | 7,4 | 13,0 |

O quadro mediano ficou em 16,7 ms em todos. Numa segunda rodada, com o Mac ocupado por outros programas, ficou em 33 ms; à resolução cheia de 1080p, que o jogo não usa sozinho nesta máquina, o desenho foi de 28 a 71 ms, com a tona igual à de antes (67 e 71). Onde pesa mais que antes, antes não havia nada para desenhar.
