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

- **Altura limite:** `V8.escala.max` (1,80 m), escolhida aqui e à espera da palavra de Felipe. Da água, `maxAgua` (1,60 m).
- A altura é lida na malha desenhada, num corte à frente do corpo, e só quando se aperta a tecla. Muralha, porta e casa passam do limite e seguem fechadas.
- Só começa com lugar firme, seco e livre do outro lado, e queda de no máximo 2 m. Sem isso, a tecla salta como sempre.
- Só do lado de fora. Dentro de casas e masmorras vale só a suavização da escada.
- Golpe antes de o corpo passar do topo derruba para o lado de onde veio; depois disso, termina a subida.
- Custa 7 de fôlego na mureta e 12 na parede. Acima de 130% da carga, só o que tem até 1 m. Quem carrega uma carcaça não escala.
- Enquanto sobe não há ataque, esquiva, cura nem uso de objeto.

## Como mexer

`V8.escala.FAZ` tem as quatro poses (`mureta`, `parede`, `sobe`, `agua`) em quadros-chave: bacia, tronco, mãos e pés em metros a partir de onde o corpo estava. `V8.escala.olha()` diz o que há à frente; `V8.escala.ult`, o que foi a última subida. `V8.degrau` é a escada: `w` (quanto há), `sobe` (1 ou -1).
