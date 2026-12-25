# Fotógrafo do jogo

Abre o jogo num Electron separado, com perfil próprio, roda um roteiro e tira as fotos. Não toca no app instalado nem nos saves.

```bash
TAM=1920x1080x1 ROTEIRO=$PWD/ferramentas/foto/roteiro-exemplo.json DEST=/tmp/fotos PERFIL=a BUSCA="cena=4500,-2700&hora=11" PAGINA=$PWD/mac/app/index.html npx electron ferramentas/foto
```

- `TAM`: largura, altura e densidade (`1440x900x2` dá 2880×1800).
- `BUSCA`: `cena=x,z` entra direto no jogo sem gravar save; `hora`, `clima`, `foto=x,y,z,ax,ay,az` param a câmera.
- **Nunca nascer em `cena=0,9`:** ali está a vila antiga de Aldermere, ainda não trocada. Entradas das cidades novas: Aurelia `4500,-2700`, Ukhumar `4600,2650`, Ferrugal `-4250,-2700`.
- `cidades/visita.json` visita cinco cidades e prova que o personagem chegou (`chegou`, `a` em metros). Viagem pedida com a passagem anterior aberta é ignorada pelo jogo: sempre conferir a posição.
- Cada passo do roteiro tem `js` (o que rodar), `t` (espera em ms), `n` (nome da foto) e `v` (o que imprimir).

## Medir quadro: primeiro o Mac, depois o jogo

- `vez.sh` espera a carga do Mac baixar e chama a `fila.sh`. Precisa de uma cópia do app (`Teste.app`, com `main.js` daqui como entrada) na pasta de onde roda.
- `derradeira/referencia-fps.json` mede três pontos de Derradeira que davam 18 a 20 ms em 22/12. **Se eles saírem lentos, o Mac está ocupado e nenhuma outra medida daquela hora vale.** Em 25/12, depois de um reinício, deram 75 a 103 ms, e a versão de 23/12 deu 82 a 205 no mesmo ponto: era o Mac.

## Fila e roteiros de Hrafnvik

- `fila.sh` roda um teste por vez no Mac, para as medidas não se atrapalharem. É a versão do repositório da fila usada em 23/12: só a sintaxe foi conferida, ainda não rodou.
- Cada teste para sozinho aos 5 minutos. Com `cena=`, o jogo nunca salva: teste de salvar e Continuar roda sem ele.
- `hrafnvik/`: `hc1` visita com fotos; `hc3` varredura a pé (portas, pieres, saída); `hmc` quadro com e sem o recorte do chão; `hmd` quadro com cada parte desligada, no terraço; `hs1` salva no píer e `hs2` continua (mesmo perfil nos dois).
