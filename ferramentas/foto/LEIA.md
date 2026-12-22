# Fotógrafo do jogo

Abre o jogo num Electron separado, com perfil próprio, roda um roteiro e tira as fotos. Não toca no app instalado nem nos saves.

```bash
TAM=1920x1080x1 ROTEIRO=$PWD/ferramentas/foto/roteiro-exemplo.json DEST=/tmp/fotos PERFIL=a BUSCA="cena=0,9&hora=11" PAGINA=$PWD/mac/app/index.html npx electron ferramentas/foto
```

- `TAM`: largura, altura e densidade (`1440x900x2` dá 2880×1800).
- `BUSCA`: `cena=x,z` entra direto no jogo sem gravar save; `hora`, `clima`, `foto=x,y,z,ax,ay,az` param a câmera.
- Cada passo do roteiro tem `js` (o que rodar), `t` (espera em ms), `n` (nome da foto) e `v` (o que imprimir).
