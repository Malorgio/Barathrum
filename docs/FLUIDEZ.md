# Fluidez: teto de 30, sessão longa e o tranco ao chegar

Frente "Gráfico e fluidez", escolhida por Felipe em 31/12/2026. Ponto de partida: `FASES.md` ("Próxima frente") e `CONTINUAR.md`, lista A.

Tudo aqui foi medido na nuvem, com o Mac desconectado. A nuvem desenha sem placa (SwiftShader, cerca de 1 quadro por segundo), então **tempo de quadro da nuvem não vale para o M1**. O que vale são contagens: bytes que sobem à placa, triângulos, chamadas, luzes. O que só o M1 confirma está marcado.

## 1. Teto de 30 quadros (`src/v8/00d-teto.js`)

**Por quê.** O M1 do Felipe não tem ventoinha. Onde a placa dava 35 a 43 FPS, ela desenhava tudo isso, esquentava e, depois de horas, caía para 21 a 26 (medido em 29/12). Com teto de 30, quadro pronto antes da hora espera a volta seguinte da tela: a placa descansa a sobra e esquenta menos. O ritmo também fica igual quadro a quadro (duas voltas da tela de 60 Hz para cada quadro), em vez de alternar 16 e 33 ms.

**Como.** O teto vale para tudo que pede `requestAnimationFrame`: o jogo, o HUD e o minimapa.

**Resolução com o teto.** A regra antiga do preset M1 só subia a imagem com a média abaixo de 27 ms, o que com teto nunca acontece. Com o teto ligado, quem decide é a conta de quadros atrasados (acima de 40 ms):
- desce um degrau (×0,88, até 0,72) quando mais de 10% dos quadros de 3 s atrasam;
- sobe um degrau (×1,07, até 1) depois de 15 s com menos de 2% atrasados; se a subida fizer atrasar, a espera dobra, até 2 minutos.

**Provado na nuvem, numa página de teste com a mesma peça** (tela de 60 Hz):

| Caso | FPS | Mediana |
|---|---|---|
| Sem teto, sem carga | 60 | 16,7 ms |
| Com teto, sem carga | 29,7 | 33,3 ms |
| Sem teto, 20 ms de trabalho por quadro | 49,3 | 20,2 ms |
| Com teto, 20 ms de trabalho por quadro | 30,0 | 33,2 ms |

Regra da resolução, com 40 ms de trabalho por 38 s e depois 6 ms: desceu 1 → 0,88 → 0,77 → 0,72 em 9 s e subiu 0,72 → 0,77 → 0,82 → 0,88 de 15 em 15 s. `cancelAnimationFrame` continua funcionando.

**Desligar:** `V8.teto.liga=false` no console (vale na hora) ou `localStorage['barathrum-teto']='livre'` (vale ao abrir). Números da partida: `V8.teto.conta()`.

**Falta (só no M1):** provar que segura 30 numa sessão longa. Roteiro: `ferramentas/foto/fps/sessao-longa.json` (abaixo).

## 2. O tranco ao chegar no gelo

A medida de 26/12 no M1 (`fps/gelo-placa.json`) viu 220 MB de malha subirem ao chegar. Refeita na nuvem com `fps/gelo-dono.json` alterado para contar até assentar (140 quadros, ou dez seguidos sem nada a subir):

| Saída | Total que subiu | Maior quadro | Dono do maior pedaço |
|---|---|---|---|
| Aurelia, entrando por `?cena=` (como o roteiro do M1) | 280 MB | 42,7 MB | Aurelia ainda montando: pedra 20,9, telha 15,7, mármore 11,3 MB |
| Campo (-1343, -1002) | 138 MB | 37,2 MB, na própria chegada | o que está em volta (círculo, chão, fogo) |

**Metade do peso medido era o teste, não o gelo:** entrando direto em Aurelia, a cidade ainda está subindo à placa quando o roteiro viaja, e continua subindo no gelo. Saindo do campo, sobra:
- o quadro da chegada (37 MB), que no jogo fica atrás da tela de passagem;
- Aldermere, que começa a aparecer quando se chega ao gelo: 17,2 e 14,8 MB em dois quadros seguidos, quase tudo do material `lisa` (13,7 MB num quadro);
- as pedras da serra fria (`89ye`), em pedaços de 6 a 7 MB, quando cada quadrante aparece.

**Tentado e desfeito:** um teto de 6 MB por quadro em `V8.sobeMalhas` (`87-fotos.js`). Não mudou nada: Aldermere seguiu subindo 19,2 MB num quadro e Aurelia 17 a 18 MB em seis quadros seguidos. Ou seja, essas peças não passam pelo aquecimento: sobem no primeiro desenho, quando a cidade fica visível. **Próximo passo:** descobrir por que `V8.aquece` não leva essas malhas (suspeita: são o detalhe de perto, `lod 0`, que o aquecimento deixa de fora de propósito) e subi-las aos poucos antes de a cidade aparecer.

## 3. Noite e Dragão Negro

Contadas as luzes no lodaçal do Negro (`?negro&dragoes`), às 22h e ao meio-dia: as seis vagas de luz (`10-luz.js`) estão apagadas e longe (3,7 km), os materiais estão na versão sem chama (`V8.semChama.com=false`), 1.200 chamadas e 4 milhões de triângulos nas duas horas. **As luzes de ponto não são o que pesa à noite ali.**

Na luta, o ácido tem 1.500 pontos, cada um com até 380 px de lado; quando o jato cai perto da câmera, cobre a tela várias vezes. É o suspeito mais forte da queda para 15 a 24 FPS atacando, mas diminuir muda a imagem aprovada, então não foi mexido: precisa de medida no M1 (roteiro abaixo) e do sim de Felipe.

## 4. Sombra

Contadas as chamadas de desenho de um quadro, na passagem da sombra do sol e na tela, ao meio-dia: campo da mata 110 na sombra contra 296 na tela; gelo 53 contra 179 a 853, conforme o lado para onde se olha; Vila do Nevoeiro 87 contra 351. A sombra já usa só o que está perto; as pedras e folhas da serra fria entram nela sem corte (`frustumCulled=false`), mas são poucas chamadas. **Nada mudado:** sem a placa do M1 não dá para dizer se ela pesa.

## 4. Hrafnvik

Não mexido. A rocha dos paredões (`V8.paredaoGL`, em `89x-ilha-chao.js`, arquivo que o PR #32 também altera) e o ar de longe (`V8.arLonge`, `88v`) já cortam detalhe pela distância. O que sobra é custo de pintura por pixel, que a nuvem não mede.

## Roteiros para o Mac

Ambos em `ferramentas/foto/fps/`, pela `fila.sh` (uma cópia do jogo por vez, Mac na tomada, Barathrum de Felipe fechado).

- **`sessao-longa.json`**: 20 minutos parado no campo da mata, câmera girando, hora fixa; um bloco a cada 2 minutos com FPS, mediana, pior, % acima de 40 ms, escala e triângulos. `BUSCA="cena=-1343,-1002&hora=11&teto=30&min=20"` e, noutra hora com a máquina fria, `teto=livre`. Precisa de `LIMITE=1500000`.
- **`noite-luta-lumia.json`**: 20 s em cada um: campo de dia e de noite, Salmoura e Hrafnvik de noite, Ogro, Mãe do Charco, Dragão Negro (com `negro&dragoes` na BUSCA) e Lumia. Precisa de `LIMITE=1200000`.

Exemplo:

```bash
LIMITE=1500000 APP=/caminho/Teste.app/Contents/MacOS/Barathrum zsh ferramentas/foto/fila.sh sl mac/app/index.html ferramentas/foto/fps/sessao-longa.json /tmp/sl "cena=-1343,-1002&hora=11&teto=30&min=20"
```

## Quadro demorado não vira câmera lenta (31/12)

O laço do jogo prendia cada quadro em 0,05 s. Abaixo de 20 quadros o resto do tempo se perdia, e tudo andava devagar: a 15 quadros, 75% da velocidade; a 12, 60%. Agora `frame()` divide o quadro demorado em até três passos de 0,05 s (`passoDoJogo`) e desenha uma vez só. O tempo do jogo segue o real até perto de 7 quadros por segundo. Medido na nuvem, sem desenhar: o passo a mais custa cerca de 2 ms num quadro de 67. A conta de quadros atrasados do teto ignora os passos do meio (`V8.meioPasso`).
