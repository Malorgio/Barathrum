# Aldermere do rio e da ilha

A cidade nova do centro da ilha. A planta cotada fica em `planta.js` e manda no desenho (`index.html`, `planta.jpg`) e no jogo.

- **Régua:** a igreja, com 83 m. As ruas seguem o corte da prancha: 14 m a principal, 9 e 6 m as comuns, 3 m os becos, 8 m os cais.
- **Tamanho:** 629 × 386 m de muro a muro. A escala gráfica da prancha daria mais de 2 km, que não cabem entre as serras.
- **Rio:** nasce na serra a leste, abre em dois na ilha de St. Cuthbert, sai a oeste e desce para Salmoura.
- **Cotas:** água 4,0 m; cais 7,4 m; ruas de 7,8 a 11,5 m, subindo da beira do rio até o muro.

No jogo, enquanto cresce, só abre com `?aldermere=rio`.

| O quê | Onde |
|---|---|
| Planta e relevo | `ferramentas/aldermere-rio.py` + `aldermere-rio-relevo.js` geram `src/v8/16zf-aldermere-planta.js` |
| A cidade em pé | `src/v8/89zh3-aldermere-cidade.js` |
| Igreja e materiais | a obra de `src/v8/89zh-aldermere.js`, girada para a porta olhar a oeste |
| Moradores e casas que abrem | `V8.muda(x,z)`, em `aldermere-rio-relevo.js` |
