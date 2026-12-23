# Prévia dos chefes

Fora do jogo. Nada aqui é carregado pelo `build.py`. Fichas dos treze: `docs/CHEFES.md`.

**Segunda versão, 23/12/2026, com as mudanças de Felipe:** capataz bruto e acorrentado no lugar do mineiro, martelo de guerra no lugar do malho de sino, fornalha como armadura, câmara esquecida com goteira no lugar do salão do veio, mais alto e mais escuro. A primeira está em `v1/`.

| Imagem | O que mostra |
|---|---|
| `0-escala-todos.jpg` | os treze na mesma escala, com jogador e morador mais alto (desenho de proporção) |
| `1-escala.jpg` | Gundar em guarda, 5,6 m, jogador de 1,78 m ao lado |
| `2-apresentacao.jpg` | de joelhos, ainda preso à parede por quatro correntes |
| `3-antecipacao.jpg` | Martelo de turno no alto do arco, 1,30 s |
| `4-impacto.jpg` | o martelo quente crava na água, 0,17 s depois |
| `5-fase-final.jpg` | fase 3: sem a canga, 6,7 m, fornalha aberta |

As cinco são render em tempo real a 2880×1800, sem retoque.

## Ver andando

```bash
python3 previas/chefes/ferramentas/servidor.py
```

Abra `http://localhost:8791/previas/chefes/index.html`; teclas 1 a 5 trocam a cena. `estudio.html` mostra o corpo em luz neutra.

## Arquivos

- `corpo.js`: escultura por campo de distância, esqueleto, IK e materiais. Serve para os próximos chefes.
- `gundar.js`, `heroi.js`: os corpos, feitos do zero. O jogador daqui é régua, não é o corpo do jogo.
- `camara.js`: a câmara: rocha, estalactite, porta, correntes, água com reflexo, goteiras.
- `poses.js`: poses-chave. `cena.js`: luz, fagulha, vapor, entulho e câmeras.

## O que está abaixo do padrão

- **São cinco poses, não animação.** Sem transição, passo, reação, queda ou morte. Correntes e couro não balançam.
- **Desempenho não atinge a meta.** M1, 1440×900, 14 quadros por cena, com outras sessões pesando (carga 21 a 23): 45 ms na antecipação, 48 no impacto, 51 na fase final, ou 20 a 22 FPS. Falta repetir com a máquina livre. A água desenha a cena duas vezes.
- **Gundar tem 212 mil triângulos; a meta é 90 mil.** Subiu com correntes, cravos e couraça.
- **De perto**, o rosto ainda é escultura por fórmula: pele lisa, presas em gomos, cabelo em tiras.
- **Couro da cintura** é liso e claro demais sob a luz fria; falta rasgo, costura e sujeira.
- **Fissuras do martelo** são desenho no material, não rachadura no ferro.
- **Impacto:** a água que sobe se confunde com a fagulha; o chão marca pouco.
- **Fase final:** há pedra caindo, mas as colunas seguem inteiras.
- **A câmara não existe no jogo.** Falta ligá-la à mina, com caminho, colisão e save.
- Sem barra de vida, nome na tela, som ou música nas imagens. Goteira precisa de gravação licenciada, ainda não pedida.

## Para decidir

Curvados, na postura de luta, Ambrósio fica em 1,9 vez o jogador, o Padroeiro em 2,1 e o Segundo Remador, sentado, em 1,6. Esticados, todos passam de 2,2.
