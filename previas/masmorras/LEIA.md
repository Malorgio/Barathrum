# Masmorras, fase 1

Proposta. Nada daqui entra no jogo antes do sim de Felipe. Texto e regras em `docs/MASMORRAS.md`.

- `masmorras.json`: as quinze fichas e os lugares que já existem. É a fonte; depois de mudar, rode `python3 previas/masmorras/ferramentas/documento.py`.
- `cripta.js`: todas as medidas da cripta. Planta, corte e concept leem daqui; `mede()` dá caminho, desnível e degraus.
- `python3 previas/masmorras/ferramentas/servidor.py` abre a porta 8931.
- `index.html` desenha tudo; `?so=mapa|quadro|planta|corte` desenha uma prancha; `?grava` salva os JPG.
- `concept.html?w=1920&h=1080&n=300&grava=5-cripta-concept` calcula o concept. Usa a placa de vídeo por minutos: não abra com outra página 3D aberta.

Texturas do concept: as fotos CC0 que já estão em `assets/`. Nenhum download novo.
