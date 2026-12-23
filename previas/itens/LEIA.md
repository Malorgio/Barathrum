# Itens: pranchas de concept

29 pranchas em `folhas/`, com 283 objetos: armas (01 a 08), escudos (09), roupas e armaduras (10 a 14), consumíveis (15 a 19), miscelânea (20 a 28) e itens únicos (29). A decisão sobre cada item que já existe está em `docs/AUDITORIA-ITENS.md`.

Nada daqui está no jogo.

- `motor.js`: matérias, peças básicas e retrato. `armas.js`, `outras.js`, `vestes.js`, `consumo.js` e `coisas.js`: os objetos, em centímetros. `folhas.js`: o que vai em cada prancha.
- Ver uma prancha: servidor na raiz do repositório e `/previas/itens/index.html?f=01`.
- Refazer as fotos: `python3 -m http.server 8777` na raiz e `python3 previas/itens/fotografa.py 01 02`.
