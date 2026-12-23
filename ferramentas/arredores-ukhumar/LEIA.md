# Arredores de Ukhumar: como são assados

    python3 ferramentas/arredores-ukhumar.py
    python3 build.py

- `kit.js`: as peças da cidade (tijolo, arco, toldo, vaso), tiradas da prévia de Ukhumar, sem tela.
- `obra.js`: os quinze lugares, da prévia aprovada em 22/12, nas posições novas.
- `lugar.js`: lê a planta do próprio jogo (`src/v8/16m-ukhumar-arredores.js`). Mudou a planta, asse de novo.
- `assar.js`: guarda cada forma uma vez e, por lugar e material, a lista de cópias. Roda no `jsc` do sistema, sem servidor.
- `relevo.bin`: o chão do jogo antes destas obras, de x 3840 e z 1990, passo 2,5 m, 648 × 568, em centímetros (Int16).
  Se a ilha mudar em volta de Ukhumar, grave de novo com `V8.arredU.antes(x, z)` no jogo.
- `conferir.js`: `jsc -m ferramentas/arredores-ukhumar/conferir.js`. Percorre as trilhas com a colisão de verdade e
  acusa rampa forte, caixa no caminho e morador preso. Leva menos de um segundo.
- **Salas:** `AR.SALAS` (em `16m`) é a única planta da casa do poço e do mausoléu; a obra, a colisão e a câmera leem dela.
- **`so` e `par`** (fim de `obra.js`): `so: 0` só existe de perto, `so: 1` só de longe; `par` é o de perto que o substitui.
- **Sorteio:** `R()` é um só para todos. Peça trocada no meio tem de gastar o mesmo número de sorteios; peça nova entra no fim.
- `conferir.js` também entra nas duas salas e empurra todas as paredes.
