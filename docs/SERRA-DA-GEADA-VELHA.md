# Bioma frio: Serra da Geada Velha, Dentes Brancos e Altos de Hrafnvik

Pedido de Felipe (27/12/2026): refazer o frio como lugar de exploração, no nível da Mata sem Fundo, porque era "uma planicie branca monotona e picos impossiveis de explorar". Primeiro a serra acima de Aldermere; depois "esse novo tipo de design de ambiente no braco dos dentes brancos e nos arredores de hrafnvik".

**Estado: no jogo.** `?frio=antigo` abre com o frio de antes, para comparar. Fotos: [previas/bioma-frio](../previas/bioma-frio/LEIA.md).

## As três terras

| Terra | Onde (x; z) | Caráter | Trilhas |
|---|---|---|---|
| Serra da Geada Velha | -1900 a 1600; -3450 a -750 | vale fundo, rio e lago gelados, desfiladeiro, geleira, mata de altitude em faixas | 18, com 15,0 km |
| Dentes Brancos | -5600 a 2300; -5500 a -3600 | lâmina de pedra entre dois mares: passo curto, praia de gelo, pico em presa tombada para o mesmo lado, árvore morta | 14, com 11,3 km |
| Altos de Hrafnvik | 900 a 2800; -3500 a -2230 | pasto murado, enseada, turfa, bétula de geada; terra de quem vive ali | 11, com 6,3 km |

A cidade de Hrafnvik, o fiorde, o Anel Vazio, as estradas e os lugares que já existiam não mudaram de chão: o relevo novo perde a força perto deles.

## O que se acha

- **Serra:** seis abrigos de laje com fogo, a Torre da Geada, a Portagem do Gelo, a Garganta Azul (túnel na geleira, em que se entra) e cinco altos com rota de subida.
- **Dentes:** o Casco Virado e o Casco do Leste (barco emborcado que virou teto), a Praia dos Ossos (ossada de baleia), o Facho Apagado, três abrigos e dois altos.
- **Hrafnvik:** o Curral de Cima, os Varais da Enseada, o Abrigo do Turfeiro e quatro altos.
- Cada alto tem vista, uma obra pequena e um achado. São só itens que já existiam, acrescentados no fim de `V8.achados.L`: a lista é guardada por índice no save, e os 44 antigos conservam o índice (três andaram de 2 a 16 m, para o chão novo).

## Regras do lugar

- **Neve:** fica na face de cima e no fundo do vale, some no paredão, suja na trilha. Nada de branco liso.
- **Gelo:** azul só nele e na sombra. O gelo escuro e rachado é fino: estala, avisa, e cede a quem insiste. Molha e esfria; recongela depois.
- **Frio:** usa o que o jogo já tinha. Abrigo, arco de gelo, geleira e muro cortam o vento.
- **Trilha:** pegadas, monte de pedra e corda no trecho íngreme. Sem placa.

## Como é feito

| Arquivo | O que faz |
|---|---|
| `ferramentas/frio/desenho*.js`, `grava.js` | desenho das três terras e o escultor: vale, pico, erosão, água, busca do traçado das trilhas |
| `assets/frio/` | relevo e trilhas prontos, um par por terra |
| `src/v8/16zn-frio-chao.js` | `V8.frio`: chão, inclinação, trilha, gelo e peso de cada terra |
| `src/v8/89xa-frio-pele.js` | neve, rocha e margem no material do chão |
| `src/v8/89yd-frio.js` | pedra, gelo e árvores, em quadras de 64 m, e o retrato de longe |
| `src/v8/89ye-frio-lugares.js` | lugares, geleira, praias, muros, pegadas, abrigo e gelo que cede |
| `ferramentas/foto/frio/` | as provas |

Para reesculpir, da raiz do repositório: `jsc ferramentas/frio/desenho.js ferramentas/frio/grava.js -- base.bin saida/`. A base (chão, estrada, relevo do mapa e costa) se tira do jogo com `?frio=antigo` e `ferramentas/frio/tira-base.js`. Nada foi baixado: formas próprias e fotos que já estavam no jogo.

