# Visual sólido no mesmo custo: piscar, surgir do nada e pontos brancos

Pedido de Felipe em 31/12/2026, 15h46: paisagem, arquitetura e natureza mais sólidas, sem aumentar o processamento. Esta é a primeira etapa: o que ele mais nota em jogo (piscar, pontos brancos, coisa surgindo do nada). Engine: **Three.js r160** (WebGL 2), num app Electron no MacBook Air M1.

Medido na nuvem (SwiftShader, sem placa de vídeo), com dois medidores novos, `ferramentas/foto/visual/medidores.js`:
- **piscar:** dois quadros com o mundo parado e a câmera meio ponto ao lado; conta os pontos da tela que mudam mais de 18% de brilho, e desenha esses pontos em vermelho por cima da foto;
- **surgir:** anda 50 m em frente, de 2 em 2 m, e conta o que aparece no miolo da tela (o que não pode ter entrado pelo lado), com a distância. Troca de detalhe (a mesma árvore em versão mais leve, no mesmo lugar) não conta.

Pontos de câmera: campo da mata (-1343, -1002), gelo (-603, -1695), cais norte de Aldermere (83, -92), serra da Cinza (3070, -2690), 10h30, tempo calmo.

## A lista de Felipe contra o que o jogo já faz

| Item | O jogo já faz | Falta | Nesta etapa |
|---|---|---|---|
| Mipmap e anisotrópico | mipmap em todas as fotos; anisotrópico 8× nas texturas do chão e numa passada na carga (game-source, bloco 7) | as texturas criadas depois da carga ficam em 1× ou 4× | não mexido: custo de banda na placa, só se mede no M1 |
| LOD | serra fria com perto, longe e retrato (`89yd`); cidades em três níveis; malhas grandes em pedaços (`89zd-leve`) | troca sempre seca, sem transição | **miúdo cresce em vez de pipocar** (abaixo) |
| Z-fighting | perto 0,06 a 0,1 m, longe 1.900 m; `polygonOffset` em 63 lugares (marcas, placas, chão) | — | **nenhum z-fighting achado nos quatro pontos** |
| Brilho que pisca | o three r160 já soma à rugosidade a variação da normal na tela; folha com alpha-to-coverage (`00c-quadro`) | — | a causa do piscar era outra (abaixo) |
| Faces e normais | culling de trás ligado no padrão | — | nada achado |
| Névoa de altura | névoa própria com altura e ar de longe (`12-ar`, `V8.aerial`, `V8.arLonge`) | — | etapa 2 |
| Color grading | ACES, exposição e oito paletas pela hora (`10-luz`, `05b`) | — | etapa 2 (a paleta de `COR.md` espera o sim de Felipe) |
| Aterramento | auditado em 31/12 (PR #32 e Aldermere): nada solto de verdade | — | etapa 3 |
| Anti-tiling | mancha grande, triplanar e ruído sem repetição no chão (`21-vale`, `89x`) | — | etapa 3 |
| Instancing com variação | mata, miúdo e serra fria instanciados, com escala, giro e tom por instância | — | — |

## O que surgia do nada (antes e depois, 50 m andados em cada ponto)

| Ponto | O que surgia no miolo da tela, antes | Depois |
|---|---|---|
| Campo da mata | 675 peças do chão miúdo (pedra solta, graveto, urze), entre 47 e 62 m | 1 |
| Serra da Cinza | 303 peças do miúdo, a partir de 46 m; 110 pedras e árvores da serra a 77 a 262 m | miúdo 0; serra igual |
| Gelo | 29 árvores trocando de retrato para modelo de uma vez a 117 m; 12 plantas da serra a 196 a 260 m | a troca das árvores agora é em trama (abaixo); plantas iguais |
| Cais de Aldermere | 50 pedras e 20 troncos da mata a 200 a 290 m | igual (próxima etapa) |

**Mudado: o miúdo cresce em vez de pipocar** (`src/v8/89yb-miudo.js`). A janela do chão miúdo é feita de quadras de 10 m em volta do pé, e uma quadra nova pode entrar a 40 m de distância. Agora cada peça tem a escala multiplicada, no vértice, por um fator que vai de 1 a 30 m até 0 a 40 m (distância em quadrado, como a janela). A quadra nova entra com tudo em escala zero e cresce conforme o jogador se aproxima.

```glsl
// no vértice, só nas malhas instanciadas do miúdo (uMiC = posição do jogador)
#ifdef USE_INSTANCING
{ vec2 q = (modelMatrix * instanceMatrix * vec4(0.,0.,0.,1.)).xz - uMiC;
  transformed *= 1. - smoothstep(30., 40., max(abs(q.x), abs(q.y))); }
#endif
```

- **Ganho visual:** some o pipocar de pedrinha e graveto a uns 50 m, que é o que mais aparece andando no campo. Na foto parada não muda nada (a 35 m uma pedra de 20 cm tem 3 pontos de tela).
- **Custo:** três contas por vértice e nenhuma por pixel; as peças entre 30 e 40 m ficam menores, então a placa pinta até um pouco menos. Os materiais do miúdo viraram cópias próprias (a pedra, o galho e a samambaia originais servem também à mata, que não pode encolher), o que soma cerca de nove programas aos ~330 do jogo, montados uma vez.

**Mudado: a árvore da serra fria troca de modelo para retrato em trama** (`src/v8/00f-cruza.js`, `src/v8/89yd-frio.js`). Antes, aos 120 m a árvore passava de uma vez de modelo 3D a retrato (um cartão com a foto da árvore). Agora, de 104 a 120 m, ela existe nas duas formas, e cada ponto da tela mostra uma ou outra numa trama 4×4 que muda com a distância: o modelo vai rareando enquanto o retrato vai enchendo. As duas tramas são complementares, então a soma cobre a tela sem buraco e sem pintar duas vezes.

```glsl
// modelo (copa, casca, geada): some aos poucos de 104 a 120 m
float czF = smoothstep(104., 120., vCzH);      // vCzH: distância da árvore à câmera, no chão
if (czB4(gl_FragCoord.xy) < czF) discard;      // czB4: trama de Bayer 4×4, de 0 a 1
// retrato: o mesmo teste ao contrário, aparece aos poucos
if (czB4(gl_FragCoord.xy) >= czF) discard;
```

- **Ganho visual:** a árvore não estala mais ao passar dos 120 m; a troca se espalha por 16 m.
- **Custo:** o modelo continua só até 120 m (no gelo, 103 a 119 modelos de árvore antes e 104 a 117 depois, nas três direções medidas); a mais, só retratos de dois triângulos entre 104 e 120 m (de 188 para 572 retratos num ponto, menos de mil triângulos). A copa já recortava folha, então o descarte por pixel não muda nada para ela; o tronco passa a ter descarte.

## O que pisca

Com a cena assentada, a câmera meio ponto ao lado muda de 0,01 a 0,09% da tela: campo 0,092%, Aldermere 0,025%, poente em Aldermere 0,028%. Quase tudo é borda de folha recortada ao longe, que já tem alpha-to-coverage. **Nenhum z-fighting** e **nenhum ponto branco** nos pontos medidos, de dia, no poente e à noite.

Achado do caminho: os primeiros 40 s depois de chegar numa cidade mudam até 3,8% da tela de um quadro para o outro com tudo parado (a cidade ainda montando). Por isso o medidor agora espera dois quadros parados iguais antes de medir.

A sombra do sol é refeita em quadros alternados (`10-luz`), para pagar metade. Com a câmera andando, isso responde pela maior parte do que ainda pisca: no campo, 0,092% da tela com a sombra alternada contra 0,010% refazendo todo quadro; em Aldermere, 0,025% contra 0,000%. **Não mexido, porque refazer todo quadro dobra o custo da sombra** (53 a 110 chamadas a mais por quadro). Fica como escolha de Felipe depois do teste do teto de 30 no Mac: se sobrar folga, a sombra de todo quadro é o próximo passo contra o piscar.

## Não vale a pena aqui (por enquanto)

- **Anisotrópico 16× em tudo:** já está em 8× nas texturas grandes, e o custo é banda da placa, que só o M1 mede.
- **Profundidade logarítmica contra z-fighting:** escreve a profundidade no pixel e desliga o descarte antecipado da placa do M1; sem z-fighting medido, só custaria.
- **TAA/SMAA:** o jogo já usa MSAA de quatro amostras com alpha-to-coverage; um passe a mais na tela inteira teria de combinar com os efeitos de tela de sobrevivência, que estão em outra frente.

## Etapa 2: paisagem distante (31/12, nada mudado)

- **Montanhas flutuando (foto da Ilha dos Banidos, PR 34):** não se repetem. Na main em (-3056, 2105) e no PR 34 em (-3000, 2180), olhando a mesma serra a oeste, com calmaria, vento, chuva e névoa, os picos têm base; na névoa a base some aos poucos, sem corte. Na main, de 0 a 87 s depois de chegar, a base está lá. A foto deve ter pegado a malha de longe ainda carregando (as notas da Europa falam de "chão ainda carregando").
- **Névoa por altura e perspectiva aérea:** já existe em `12-ar.js` (distância, altura em relação ao olho, seis bolsões, luz do sol na névoa, poeira que tinge o longe) e, nas serras novas, um teto por altitude. Custo: uma conta por pixel dentro do shader que já roda.
- **Cor e luz:** ACES com exposição por bioma, luz do céu (HemisphereLight em 6 módulos). A paleta de `COR.md` espera a escolha de Felipe, por isso nada mudou aqui. Céu e névoa: nenhum arquivo nem valor alterado.

## Etapa 3: aterramento e repetição (01/01, nada mudado)

- **Aterramento, medido:** para 7.257 peças a menos de 150 m do jogador em Aldermere, na mata (-1343, -1002) e no gelo (-603, -1695), comparei a base de cada peça com a altura do chão. Troncos, pedras, gravetos, miúdo e casas assentam. O que fica acima de 25 cm são copas, vidros, telhados, pano e olhos de bicho, que são feitos para ficar acima. Medidor: `assenta(raio)` em `ferramentas/foto/visual/medidores.js`.
- **Repetição do chão:** o shader do chão (`20-territorio.js`) já mistura ruído em duas escalas (`col*=0.84+0.32*n1`) e uma segunda leitura girada da textura de seixo (`mat2(0.8,0.6,-0.6,0.8)`); nas fotos de campo, mata e gelo não aparece quadriculado.
- **Variação por instância:** o miúdo e a serra fria já sorteiam escala, giro e tom (`instanceColor`) por peça.
- **Pontinhos pretos na mata, já na main:** a urze rente (copa de abeto encolhida a 20–30 cm, cor `c4ab90`), vista de perto e de lado, aparece como grade de pontinhos escuros. Testei desligar a borda da folha, o alfa por cobertura e um alfa que cresce com o nível da textura: nenhum muda. É a forma da urze, não um erro de desenho; trocá-la é trabalho de arte, fica para Felipe decidir.

## Etapa 4: o que surgia ao longe (01/01)

Medido com `surge(25, 2)` (50 m andados, peças novas no meio da tela):

| Ponto | Antes | Depois |
|---|---|---|
| Aldermere, olhando a mata da estrada | 86 rochas, 43 troncos, 24 copas surgindo de 223 a 313 m | 0 (455 peças entraram ainda invisíveis e cresceram) |
| Gelo (-603, -1695) | 68 rochas de 29 a 190 m | 9 matacões a 196–219 m; troncos a 117 m já trocam em trama (etapa 1) |

- **Mata das cinco estradas (`84*-estrada*.js`):** chega por célula, inteira, a 220–320 m. Distância não serve (encolheria a mata que já estava lá), então cada célula nasce quase sem tamanho e cresce do chão em 1,4 s, a contar do primeiro quadro desenhado (`V8.cresceAoEntrar` em `00f-cruza.js`). Depois disso a matriz original volta inteira: a foto parada é a mesma de antes. Custo: uma composição de matriz por peça por quadro, só durante os 1,4 s da entrada.
- **Serra fria (`89yd-frio.js`):** rochas somem a 190 m, o matacão pequeno a 260 m, o seixo grande a 90 m e o galho a 60 m. Agora encolhem nos últimos 40, 40, 15 e 12 m (`V8.someLonge`). Custo: três contas por vértice, nenhuma por pixel, sem descarte.
- **O que sobra:** 9 matacões no gelo aparecem a 196–219 m, antes da faixa de corte; não é o corte, e não achei a causa ainda.

```js
/* 00f-cruza.js — cresce do chão ao entrar (resumo) */
V8.cresceAoEntrar=(o,ms=1400)=>{ /* guarda a matriz de cada peça, põe escala .001 */
  o.onBeforeRender=function(){ const u=min(1,(agora-t0)/ms);
    if(u>=1){ /* devolve as matrizes originais e some o gancho */ }
    else poe(.001+.999*u*u*(3-2*u)); /* cresce com suavidade, pelo pé da peça */ };
};
/* 00f-cruza.js — encolhe antes do corte, no vértice */
transformed*=1.-smoothstep(corte-faixa, corte, length(cameraPosition.xz-origemDaPeca.xz));
```

## Etapa 5: as técnicas dos vídeos (01/01)

| Técnica | No jogo | O que fiz |
|---|---|---|
| Recorte fora da tela (frustum culling) | já existia; na serra fria, peça por peça | nada |
| Recorte atrás de parede (occlusion culling) | não existia | **feito** (`00g-oclusao.js`) |
| Nível de detalhe (LOD) | já existia | trocas suaves (etapas 1 e 4) |
| Cor ACES | já existia | nada (paleta espera escolha) |
| Materiais PBR, sujeira e desgaste | já existia (musgo, líquen, molhado) | nada |
| Geometria procedural | já existia (pedras, abetos, chão) | nada |
| Luz atravessando a folha (subsurface) | não existia | **feito**, espera a escolha de Felipe |
| Partículas de poeira e lama | poeira no passo e na esquiva (`V8.poeira`) | nada |
| Reflexo plano na água | a água reflete o céu do ambiente | não vale: desenha a cena duas vezes |
| Pé que se ajusta ao chão (IK) | não existe | fica para a frente de animação (subir e escalar) |
| Luz volumétrica | a névoa já clareia na direção do sol (`12-ar.js`) | raios na tela inteira seriam um passe a mais; combinar com os efeitos de sobrevivência |

**Recorte atrás de parede.** Medido com perguntas à placa (`ANY_SAMPLES_PASSED`) em 5 ruas de Aldermere, 4 direções: de 35% a 70% das chamadas e de 21% a 63% dos triângulos eram de peças inteiras escondidas; as maiores eram o vale, o trigo e a mata das estradas fora dos muros (medidor: `ferramentas/foto/visual/oclusao-medidor.js`). Cada uma dessas peças pergunta à placa, ao ser desenhada, se algum ponto dela apareceu; duas respostas "nenhum" e no lugar dela vai só a caixa que a envolve, invisível, com a mesma pergunta. Quando a caixa aparece, a peça volta no quadro seguinte. A sombra não passa por aqui.

| Vista (Aldermere) | Triângulos desligado | Ligado |
|---|---|---|
| (149, -99) quatro direções | 1,526 / 1,050 / 1,127 / 1,502 M | 0,953 / 0,588 / 0,714 / 0,919 M |
| (56, -18) três direções | 1,570 / 1,537 / 1,791 M | 1,085 / 1,040 / 1,134 M |
| (118, 50) | 1,319 M | 0,892 M |

O número de chamadas fica igual (a caixa vai no lugar da peça). Nas fotos ligado e desligado nada some; o que muda é câmera e legenda. Risco: ao virar rápido, uma peça escondida pode aparecer um quadro atrasada (33 ms); só dá para ver no Mac. `?semoclusao` desliga.

**Luz atravessando a folha.** Folhas (material recortado, dos dois lados) ganham luz do sol na cor delas quando a câmera olha para o sol através da copa: `outgoingLight += diffuseColor.rgb * corDoSol * pow(max(dot(-V, L), 0), 8) * 0.55`. Cinco contas por ponto de folha; de costas para o sol nada muda. Como muda a imagem contra o sol (o poente aprovado pode mudar), fica ligada no rascunho e espera Felipe escolher. `?semcontraluz` desliga. Foto: `previas/visual-etapa5/contraluz-sem-com.jpg`.

## Próximas etapas

1. Os 9 matacões do gelo que ainda surgem a 196–219 m.
2. Urze da mata com outra forma, se Felipe quiser.
3. Sombra do sol refeita em todo quadro (piscar 0,092% → 0,010% no campo), depois do teste do teto de 30 no Mac.

Medidores: `ferramentas/foto/visual/medidores.js` (cole no passo inicial de um roteiro; `pisca(n, limite, passo)`, `mascara(true)`, `surge(passos, metros)`), roteiro `ferramentas/foto/visual/etapa1.json`.
