# Fauna esculpida

- `escultura.js`: a mesa de escultura (campo de distância, pelo, cor, ossos, três níveis de malha).
- `bichos.js`: os doze de quatro patas. `aves.js`: galinha e corvo, pena por pena.
- `index.html`: o estúdio, para ver cada bicho parado e em movimento.

Para refazer um: `node ferramentas/fauna.mjs lobo` (uns 10 s), grava `assets/fauna/lobo.bin`; depois `python3 build.py`.
No jogo: `src/v8/44-fauna.js` (corpo e passada), `44b` e `44c` (posturas), `62c-fauna-costumes.js` (costumes).

Tudo desenhado em código para este jogo, sem modelo baixado.
