# Masmorras, fase 1

Aprovada por Felipe em 23/12/2026; a fase 2 constrói a cripta, ainda em prévia. Nada daqui está no jogo. Texto e regras em `docs/MASMORRAS.md`.

- `masmorras.json`: as quinze fichas e os lugares que já existem. É a fonte; depois de mudar, rode `python3 previas/masmorras/ferramentas/documento.py`.
- `cripta.js`: todas as medidas da cripta. Planta e corte leem daqui; `mede()` dá caminho, desnível e degraus.
- `python3 previas/masmorras/ferramentas/servidor.py` abre a porta 8931.
- `index.html` desenha tudo; `?so=mapa|quadro|planta|corte` desenha uma prancha; `?grava` salva os JPG.
- Concept: calculado fora do navegador, em Metal (`ferramentas/concept.swift` e `ferramentas/concept.metal`), porque a conta derruba o WebGL. Na raiz do repositório:
  `swiftc -O previas/masmorras/ferramentas/concept.swift -o /tmp/concept`
  `/tmp/concept previas/masmorras/5-cripta-concept.jpg 1920 1080 200 cam=-9.9,2.25,.25,6,1.75,-.1 exp=1.8 fov=.76 liso=4`
  As medidas do `.metal` foram copiadas de `cripta.js`: se mudar uma, mude a outra.

Texturas do concept: as fotos CC0 que já estão em `assets/`. Nenhum download novo.
