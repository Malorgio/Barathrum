# Subir escada, escalar e sair da água

Pedido de Felipe em 31/12/2026. Código em `src/v8/89zzp1-subir.js`; ligações em `50-andar.js` (o pé), `70-comandos.js` (a tecla), `89zy-nado.js`, `89zz4-gestos.js`, `89zzg-salto.js` e `88u-hrafnvik.js`.

## O que muda ao jogar

| Situação | Antes | Agora |
|---|---|---|
| Escada | corpo e câmera pulavam de degrau em degrau | altura contínua, cada pé pousa no próprio degrau; a escada tira velocidade conforme a inclinação, até 40% subindo e 36% descendo |
| Píer e cais baixo | só por um ponto na ponta do píer da Lagoa | qualquer lado, nadando contra a beira, com a tecla de saltar ou com "Subir no píer" |
| Píer de Hrafnvik (2 m) | aparecia em cima | sobe a escada de mão, uma mão e um pé por vez |
| Mureta até 1,15 m | não se passava | tecla de saltar, de frente: mão esquerda no topo, a arma continua na direita |
| Parede fina até 1,80 m | não se passava | as duas mãos, joelho em cima, desce do outro lado; arma e escudo vão às costas |
| Terraço ou degrau alto até 1,80 m | não se subia | sobe e fica em cima |

## Regras

- **Altura limite:** `V8.escala.max` (1,80 m), confirmada por Felipe em 31/12/2026. Da água, `maxAgua` (1,60 m).
- A altura é lida na malha desenhada, num corte à frente do corpo, e só quando se aperta a tecla. Muralha, porta e casa passam do limite e seguem fechadas.
- Só começa com lugar firme, seco e livre do outro lado, e queda de no máximo 2 m. Sem isso, a tecla salta como sempre.
- Só do lado de fora. Dentro de casas e masmorras vale só a suavização da escada.
- Golpe antes de o corpo passar do topo derruba para o lado de onde veio; depois disso, termina a subida.
- Custa 7 de fôlego na mureta e 12 na parede. Acima de 130% da carga, só o que tem até 1 m. Quem carrega uma carcaça não escala.
- Enquanto sobe não há ataque, esquiva, cura nem uso de objeto.

## Suavidade (pedido de Felipe em 31/12: "mais suaves")

- Os quadros-chave viram uma curva alisada (`curva`): nenhum canal para e recomeça no meio do gesto, e os últimos 8% são só acomodar.
- Ao entrar e ao sair, a diferença entre a pose de antes e a nova se apaga como mola, com a velocidade que o corpo trazia (`inercia`, chamada por 89zzq em `V8.escala.fim`). Quem chega andando entra e sai andando.
- A câmera vai do começo ao fim numa curva só; na escada, segue o corpo por uma mola.
- Medido a 60 quadros: maior aceleração da bacia, antes e depois, em m/s²: píer 3147 e 71 · parede chegando andando 339 e 65 · parede parado 92 e 29. Andar no plano dá perto de 100.
- Os gestos ficaram cerca de 20% mais longos: parede 2,1 s, mureta 1,1 s, píer 1,9 s.

## Como mexer

`V8.escala.FAZ` tem as quatro poses (`mureta`, `parede`, `sobe`, `agua`) em quadros-chave: bacia, tronco, mãos e pés em metros a partir de onde o corpo estava. `V8.escala.olha()` diz o que há à frente; `V8.escala.ult`, o que foi a última subida. `V8.degrau` é a escada: `w` (quanto há), `sobe` (1 ou -1).
