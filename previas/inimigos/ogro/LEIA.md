# Ogro: prévia

Um homem que não parou de crescer. O rosto ficou do tamanho de homem, no fundo de um crânio que cresceu em volta. Um braço é mais comprido que o outro. A cinta e o anel de quando era gente sumiram na carne. 3,6 m, curvado. Arma: um mourão de porteira, com a dobradiça e um pedaço de tábua.

Prévia aprovada por Felipe em 26/12.

- **Ver:** servidor da pasta `previas/inimigos`, página `ogro/index.html`.
- **Refazer o corpo:** `ogro/montar.html` grava `pronto/ogro.bin`; `ogro/olha.html?p=1` fotografa o resultado.
- **Origem:** corpo, roupa, mourão e cenário feitos no projeto, por campo de distância. O rosto vem de `mercenarios/pronto/corpo-0.bin`, com o crédito que já está em `docs/CREDITOS.md`.

| Golpe | Aviso | Como escapar |
|---|---|---|
| Mourão de cima | 1,2 s | sair para o lado: ele não corrige a queda |
| Varre rente | 0,9 s | recuar; passa a dois palmos do chão |
| Agarra e joga | 0,8 s | a mão comprida abre antes de descer |

**Fraqueza:** o osso não aguenta o peso. Joelho ferido o põe de quatro, com o rosto ao alcance da espada.

**No jogo:** `ogro/assar.html` e `ogro/assar.html?so=pedreira` simplificam o corpo e as peças; depois `python3 ferramentas/ogro.py` e `python3 build.py`. O lugar está em `src/v8/16ze` e `88ze`; a luta, em `88zf`.

**Falta:** som próprio.
