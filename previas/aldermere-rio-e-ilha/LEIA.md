# Aldermere do rio e da ilha

A cidade nova do centro da ilha. A planta cotada fica em `planta.js` e manda no desenho (`index.html`, `planta.jpg`) e no jogo.

- **Régua:** a igreja, com 83 m. As ruas seguem o corte da prancha: 14 m a principal, 9 e 6 m as comuns, 3 m os becos, 8 m os cais.
- **Tamanho:** 629 × 386 m de muro a muro. A escala gráfica da prancha daria mais de 2 km, que não cabem entre as serras.
- **Rio:** nasce na serra a leste, abre em dois na ilha de St. Cuthbert, sai a oeste e desce para Salmoura.
- **Cotas:** água 4,0 m; cais 7,4 m; ruas de 7,8 a 11,5 m, subindo da beira do rio até o muro.

No jogo normal desde 26/12, por ordem de Felipe. Para comparar: `?aldermere=torres` abre a cidade de antes e `?aldermere=antiga`, a vila velha.

| O quê | Onde |
|---|---|
| Planta e relevo | `ferramentas/aldermere-rio.py` + `aldermere-rio-relevo.js` geram `src/v8/16zf-aldermere-planta.js` |
| A cidade em pé | `src/v8/89zh3-aldermere-cidade.js` |
| Igreja e materiais | a obra de `src/v8/89zh-aldermere.js`, girada para a porta olhar a oeste |
| Moradores e casas que abrem | `V8.muda(x,z)`, em `aldermere-rio-relevo.js` |

## Conferido em 26/12, com a main do dia junta

- **Colisão:** 431 casas sólidas, 6 pontes nos dois sentidos, 106 trechos de cais, 285 de 287 trechos de rua. Os dois que faltam começam encostados no muro.
- **Estradas:** as cinco, 700 m cada, sem prender e sem água no caminho. **Câmera:** 236 posições de rua, nenhuma dentro de casa ou do chão.
- **Portas:** abrem as mesmas casas do jogo atual. A da caravana e as sem nome são fechadas também lá.
- **Relevo:** o rio nasce no vale do nordeste, longe da estrada de Ukhumar. `V8.rebaixo(x,z)` diz quanto o rio baixou o chão; a serra de longe e a borda de campo (`campo`, em 89zh3) usam isso para não ficarem soltas no ar.
- **Desenho:** as casas são escolhidas em `scene.onBeforeRender`, com a câmera final.

- **Save antigo:** quem salvou na Aldermere de antes acorda na rua mais próxima do mesmo lugar (`CR.rua`).
- **Bichos:** as tocas de `62-ecologia.js` saem para fora dos muros.
- **Poda:** `poda`, em 89zh3, tira da placa e da sombra o que não se vê. `V8.cidadeRio.semPoda=1` desliga, para comparar.

**FPS (M1, 1440×900, ms por quadro: típico / um em cada dez passa de).** Última medida na tomada, antes do corte das sombras: ilha 18/21, rua 23/35, Praça da Feira 28/36, vista do alto 29/32. A cidade de antes, no mesmo dia: 20/24, 27/32, 36/39, 38/41. Com o corte das sombras deu 17 nos quatro, mas o Mac estava na bateria e **não vale**. Felipe mandou pôr no jogo sem esperar a medida na tomada; ela continua devida.
