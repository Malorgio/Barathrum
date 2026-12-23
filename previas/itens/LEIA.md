# Itens: pranchas de concept

30 pranchas em `folhas/`, com 283 objetos: armas (01 a 08), escudos (09), roupas e armaduras (10 a 14), consumíveis (15 a 19), miscelânea (20 a 28), itens únicos (29) e os quatro estados de desgaste de espada, machado e adaga (30). A decisão sobre cada item que já existe está em `docs/AUDITORIA-ITENS.md`.

Nada daqui está no jogo.

- `motor.js`: matérias, peças básicas e retrato. `armas.js`, `outras.js`, `vestes.js`, `consumo.js` e `coisas.js`: os objetos, em centímetros. `folhas.js`: o que vai em cada prancha.
- `tex/`: detalhe de matéria tirado de fotos CC0 que já estavam no repositório (madeira, basalto e pedra de Ukhumar, ferro de Ferrugal, `rough_wood` da Poly Haven em Salmoura e `Fabric087` do ambientCG). A cor de base ainda é escolhida à mão.
- Cada foto soma muitas amostras de luz com sombra: `N=8` para rascunho, 28 para a versão final (cerca de um minuto por prancha, sem placa de vídeo).
- Ver uma prancha: servidor na raiz do repositório e `/previas/itens/index.html?f=01`.
- Refazer as fotos: `python3 -m http.server 8777` na raiz e `python3 previas/itens/fotografa.py 01 02`.
