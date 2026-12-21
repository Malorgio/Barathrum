# Barathrum: inventário do texto atual

Todo texto que o jogo mostra hoje, levantado no commit `f3717dd` da `main`, com arquivo, linha e destino no roteiro. Serve para que nada fique de fora quando o texto for trocado no código.

- **Parte 5, ficha …**: a fala foi revista na ficha da pessoa, com ID novo.
- **Parte 3 / Parte 7**: o texto tem substituto proposto.
- **Parte 9**: texto de sistema que muda.
- **revisto, mantido**: texto de sistema lido e mantido como está (menus, botões, nomes e descrições de item, placas, diário, bestiário, herbário).

A busca pega textos entre aspas com letras; alguns nomes internos podem ter entrado e algum texto montado por partes pode ter ficado de fora.

| Destino | Textos |
|---|---:|
| revisto, mantido | 3814 |
| Parte 5 | 1305 |
| Parte 7 | 76 |
| Parte 9 | 34 |
| Parte 3 e Parte 7 | 14 |

## `game-source.html`

| ID | Linha | Texto atual | Destino |
|---|---:|---|---|
| `game-source.9.1` | 9 | Times New Roman | revisto, mantido |
| `game-source.257.1` | 257 | Trajan Pro | revisto, mantido |
| `game-source.257.2` | 257 | Palatino Linotype | revisto, mantido |
| `game-source.257.3` | 257 | Book Antiqua | revisto, mantido |
| `game-source.258.1` | 258 | Alegreya Sans | revisto, mantido |
| `game-source.258.2` | 258 | Segoe UI | revisto, mantido |
| `game-source.421.1` | 421 | Cinzel | revisto, mantido |
| `game-source.422.1` | 422 | Alegreya | revisto, mantido |
| `game-source.423.1` | 423 | Alegreya | revisto, mantido |
| `game-source.424.1` | 424 | Alegreya Sans | revisto, mantido |
| `game-source.425.1` | 425 | Alegreya Sans | revisto, mantido |
| `game-source.430.1` | 430 | Times New Roman | revisto, mantido |
| `game-source.431.1` | 431 | Trajan Pro | revisto, mantido |
| `game-source.432.1` | 432 | Alegreya Sans | revisto, mantido |
| `game-source.658.1` | 658 | Menu principal | revisto, mantido |
| `game-source.679.1` | 679 | menuBtn panelBack | revisto, mantido |
| `game-source.689.1` | 689 | menuBtn panelBack | revisto, mantido |
| `game-source.697.1` | 697 | menuBtn panelBack | revisto, mantido |
| `game-source.716.1` | 716 | overlay hidden | revisto, mantido |
| `game-source.718.1` | 718 | overlay hidden | revisto, mantido |
| `game-source.722.1` | 722 | SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYyLjEyLjEwMgAAAAAAAAAAAAAA//sowAAAAAAAAAAAAAAAAAAAAAAASW5mbwAAAA8AAAG+AAE6TAAEBggKDhASFRgaHR8hJScpLC8xNDY5PD5AQ0ZIS01QU1VXW11fYWRnaWxucXR2eHx+gIOFiIuNj5OVl5qdn6KkpqqsrrC0tri7vsHDxcfLzc/S1dfa3N/i5Obp7O7x8/b5+/0AAAAATGF2YzYyLjI4AAAAAAAAIL4AAAAAJATAAAAAAAABOkwG+kWxA... | revisto, mantido |
| `game-source.722.2` | 722 | SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYyLjEyLjEwMgAAAAAAAAAAAAAA//sowAAAAAAAAAAAAAAAAAAAAAAASW5mbwAAAA8AAAG+AAE6TAAEBggKDhASFRgaHR8hJScpLC8xNDY5PD5AQ0ZIS01QU1VXW11fYWRnaWxucXR2eHx+gIOFiIuNj5OVl5qdn6KkpqqsrrC0tri7vsHDxcfLzc/S1dfa3N/i5Obp7O7x8/b5+/0AAAAATGF2YzYyLjI4AAAAAAAAIE8AAAAAJATAAAAAAAABOkz5RLMcA... | revisto, mantido |
| `game-source.722.3` | 722 | SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYyLjEyLjEwMgAAAAAAAAAAAAAA//sowAAAAAAAAAAAAAAAAAAAAAAASW5mbwAAAA8AAAG+AAE6TAAEBggKDhASFRgaHR8hJScpLC8xNDY5PD5AQ0ZIS01QU1VXW11fYWRnaWxucXR2eHx+gIOFiIuNj5OVl5qdn6KkpqqsrrC0tri7vsHDxcfLzc/S1dfa3N/i5Obp7O7x8/b5+/0AAAAATGF2YzYyLjI4AAAAAAAAIEoAAAAAJATAAAAAAAABOkw0uj3EA... | revisto, mantido |
| `game-source.722.4` | 722 | SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYyLjEyLjEwMgAAAAAAAAAAAAAA//sowAAAAAAAAAAAAAAAAAAAAAAASW5mbwAAAA8AAAG+AAE6TAAEBggKDhASFRgaHR8hJScpLC8xNDY5PD5AQ0ZIS01QU1VXW11fYWRnaWxucXR2eHx+gIOFiIuNj5OVl5qdn6KkpqqsrrC0tri7vsHDxcfLzc/S1dfa3N/i5Obp7O7x8/b5+/0AAAAATGF2YzYyLjI4AAAAAAAAILIAAAAAJATAAAAAAAABOkxPCoXCA... | revisto, mantido |
| `game-source.722.5` | 722 | SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYyLjEyLjEwMgAAAAAAAAAAAAAA//sowAAAAAAAAAAAAAAAAAAAAAAASW5mbwAAAA8AAADgAACeNAAEBgkLDhETFRkbHR8jJScqLS8yNDc6PD5BREZIS05QU1VYW11fYmVnaW1vcXR3eXx+gYOGiIqOkJKVmJqdn6Kkp6msr7Gzt7m7vsHDxcjKzdDS1Nja3N/i5Obp7O7x8/b5+/0AAAAATGF2YzYyLjI4AAAAAAAAIPAAAAAAJAXAAAAAAAAAnjTSsFA5A... | revisto, mantido |
| `game-source.722.6` | 722 | SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYyLjEyLjEwMgAAAAAAAAAAAAAA//sowAAAAAAAAAAAAAAAAAAAAAAASW5mbwAAAA8AAAGGAAES7AADBQgLDRASFRgaHB8iJCcpLC8xNDY4Oz5AQ0ZIS01PUlVXWlxfYmRnaWxucXN2eXt+gIKFiIqNkJKVl5qcn6GkpqmsrrG0tri7vcDDxcjKzc/S1Nfa3N/h5Ofp6+7w8/b4+/4AAAAATGF2YzYyLjI4AAAAAAAAAAAAAAAAJALAAAAAAAABEuy+gs/CA... | revisto, mantido |
| `game-source.722.7` | 722 | SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYyLjEyLjEwMgAAAAAAAAAAAAAA//sowAAAAAAAAAAAAAAAAAAAAAAASW5mbwAAAA8AAAFPAADsQAADBgkLDRATFRgaHCAiJCcpLC8xNDY5PD5AQ0ZIS01QU1VXWlxfYmRnaWxvcXN2eXt+gIOGiIqNkJKVl5qcn6KkpqmsrrGztrm7vcDDxcjKzdDS1dfZ3N/h5Obp7O7w8/b4+/0AAAAATGF2YzYyLjI4AAAAAAAAIPEAAAAAJAVAAAAAAAAA7EDWwFoAA... | revisto, mantido |
| `game-source.722.8` | 722 | SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYyLjEyLjEwMgAAAAAAAAAAAAAA//sowAAAAAAAAAAAAAAAAAAAAAAASW5mbwAAAA8AAAG+AAE6TAAEBggKDhASFRgaHR8hJScpLC8xNDY5PD5AQ0ZIS01QU1VXW11fYWRnaWxucXR2eHx+gIOFiIuNj5OVl5qdn6KkpqqsrrC0tri7vsHDxcfLzc/S1dfa3N/i5Obp7O7x8/b5+/0AAAAATGF2YzYyLjI4AAAAAAAAIAEAAAAAJATAAAAAAAABOkzc2ci2A... | revisto, mantido |
| `game-source.840.1` | 840 | manhã | revisto, mantido |
| `game-source.1533.1` | 1533 | Você acorda junto à fogueira. | revisto, mantido |
| `game-source.1692.1` | 1692 | A Vila | revisto, mantido |
| `game-source.1692.2` | 1692 | ninguém sai | revisto, mantido |
| `game-source.1693.1` | 1693 | Cripta de St. Cuthbert | revisto, mantido |
| `game-source.1693.2` | 1693 | os mortos não foram consultados | revisto, mantido |
| `game-source.1694.1` | 1694 | Mina Abandonada | revisto, mantido |
| `game-source.1694.2` | 1694 | o sino ainda toca lá embaixo | revisto, mantido |
| `game-source.1695.1` | 1695 | Catedral Sitiada | revisto, mantido |
| `game-source.1695.2` | 1695 | a fé virou barricada | revisto, mantido |
| `game-source.1696.1` | 1696 | Masmorra do Castelo | revisto, mantido |
| `game-source.1696.2` | 1696 | celas de quem tentou sair | revisto, mantido |
| `game-source.1697.1` | 1697 | Casa da Viúva | revisto, mantido |
| `game-source.1697.2` | 1697 | vela acesa, boca calada | revisto, mantido |
| `game-source.1698.1` | 1698 | Casa do Moleiro | revisto, mantido |
| `game-source.1698.2` | 1698 | ele nunca mais falou | revisto, mantido |
| `game-source.1699.1` | 1699 | Casa da Filha do Ferreiro | revisto, mantido |
| `game-source.1699.2` | 1699 | ela ri quando ouve sino | revisto, mantido |
| `game-source.1700.1` | 1700 | Casa Vazia | revisto, mantido |
| `game-source.1700.2` | 1700 | alguém come aqui | revisto, mantido |
| `game-source.1701.1` | 1701 | A Taverna do Sino Partido | revisto, mantido |
| `game-source.1701.2` | 1701 | calor, sopa e notícia | revisto, mantido |
| `game-source.1702.1` | 1702 | Sua Cabana | revisto, mantido |
| `game-source.1702.2` | 1702 | o único teto que é seu | revisto, mantido |
| `game-source.1703.1` | 1703 | Masmorra da Montanha | revisto, mantido |
| `game-source.1703.2` | 1703 | aqui esperam os servidos ao dragão | revisto, mantido |
| `game-source.1762.1` | 1762 | Ler o que foi gravado | revisto, mantido |
| `game-source.1762.2` | 1762 | Gravado na pedra | revisto, mantido |
| `game-source.1815.1` | 1815 | Eles não nos prendem. Eles nos devolvem. | revisto, mantido |
| `game-source.1816.1` | 1816 | Casa apagada é casa entregue. Acende a vela. | revisto, mantido |
| `game-source.1817.1` | 1817 | Se bater na pedra, não espera resposta. | revisto, mantido |
| `game-source.1818.1` | 1818 | O Bispo ainda espera a congregação. | revisto, mantido |
| `game-source.1819.1` | 1819 | Quem sai volta sem nada. Quem insiste, volta sem nome. | revisto, mantido |
| `game-source.1820.1` | 1820 | Sem badalo, sino é só ferro. E ferro não espanta nada. | revisto, mantido |
| `game-source.1821.1` | 1821 | Na floresta, luz acesa ou nem entra. | revisto, mantido |
| `game-source.1822.1` | 1822 | O dragão conta o ouro de noite. Dá pra ouvir da montanha. | revisto, mantido |
| `game-source.1827.1` | 1827 | Barathrum | revisto, mantido |
| `game-source.1843.1` | 1843 | médio | revisto, mantido |
| `game-source.1870.1` | 1870 | força | revisto, mantido |
| `game-source.1902.1` | 1902 |  — errou | revisto, mantido |
| `game-source.1906.1` | 1906 | quase caindo | revisto, mantido |
| `game-source.1920.1` | 1920 | Guarda quebrada! | Parte 9 |
| `game-source.1921.1` | 1921 | Bloqueou. | revisto, mantido |
| `game-source.1931.1` | 1931 | Aparou! Golpeie agora. | Parte 7 |
| `game-source.1936.1` | 1936 | Ele | revisto, mantido |
| `game-source.1936.2` | 1936 |  errou —  | revisto, mantido |
| `game-source.1938.1` | 1938 | CRÍTICO dele —  | Parte 9 |
| `game-source.1945.1` | 1945 | A cura foi interrompida. | revisto, mantido |
| `game-source.1992.1` | 1992 | O sino cala. Por enquanto. | revisto, mantido |
| `game-source.1995.1` | 1995 | A vila viu. A vila lembra. | Parte 7 |
| `game-source.2005.1` | 2005 | Trapos de aldeão | revisto, mantido |
| `game-source.2005.2` | 2005 | Sem proteção. Golpe rápido, corpo leve, frio entra fácil. | revisto, mantido |
| `game-source.2006.1` | 2006 | Couro curtido | revisto, mantido |
| `game-source.2006.2` | 2006 | Equilibrado. Protege um pouco e aquece. | revisto, mantido |
| `game-source.2007.1` | 2007 | Cota de malha | revisto, mantido |
| `game-source.2007.2` | 2007 | médio | revisto, mantido |
| `game-source.2007.3` | 2007 | Proteção média. Golpes e rolamento mais lentos, stamina pesa. | revisto, mantido |
| `game-source.2008.1` | 2008 | Placa de cavaleiro | revisto, mantido |
| `game-source.2008.2` | 2008 | Proteção alta. Golpe lento, rolamento pesado, corpo quente. | revisto, mantido |
| `game-source.2013.1` | 2013 | Adaga | revisto, mantido |
| `game-source.2013.2` | 2013 | Rápida, dano baixo. | revisto, mantido |
| `game-source.2014.1` | 2014 | Espada gasta | revisto, mantido |
| `game-source.2014.2` | 2014 | Equilibrada. | revisto, mantido |
| `game-source.2015.1` | 2015 | Machado de guerra | revisto, mantido |
| `game-source.2015.2` | 2015 | Lento, dano alto. | revisto, mantido |
| `game-source.2016.1` | 2016 | Maça de ferro | revisto, mantido |
| `game-source.2016.2` | 2016 | Lenta. Quebra postura: derruba e empurra. | revisto, mantido |
| `game-source.2017.1` | 2017 | Lança de milícia | revisto, mantido |
| `game-source.2017.2` | 2017 | Estocada de alcance médio. | revisto, mantido |
| `game-source.2018.1` | 2018 | Arco de caça | revisto, mantido |
| `game-source.2018.2` | 2018 | Flechas contadas. Tensão consome stamina. | revisto, mantido |
| `game-source.2019.1` | 2019 | Besta pesada | revisto, mantido |
| `game-source.2019.2` | 2019 | Tiro forte, recarga lenta. | revisto, mantido |
| `game-source.2020.1` | 2020 | Funda de pastor | revisto, mantido |
| `game-source.2020.2` | 2020 | Pedras. Simples e honesta. | revisto, mantido |
| `game-source.2021.1` | 2021 | Foice | revisto, mantido |
| `game-source.2021.2` | 2021 | Improvisada. Corta em arco largo. Quebra com o uso. | revisto, mantido |
| `game-source.2022.1` | 2022 | Forcado de feno | revisto, mantido |
| `game-source.2022.2` | 2022 | Improvisado. Espeta de longe. Quebra com o uso. | revisto, mantido |
| `game-source.2023.1` | 2023 | Machado de lenha | revisto, mantido |
| `game-source.2023.2` | 2023 | Improvisado. Pesado e curto. Quebra com o uso. | revisto, mantido |
| `game-source.2024.1` | 2024 | Martelo de ferreiro | revisto, mantido |
| `game-source.2024.2` | 2024 | Improvisado. Esmaga. Quebra com o uso. | revisto, mantido |
| `game-source.2025.1` | 2025 | Pá de coveiro | revisto, mantido |
| `game-source.2025.2` | 2025 | Improvisada. Quebra com o uso. | revisto, mantido |
| `game-source.2026.1` | 2026 | Enxada | revisto, mantido |
| `game-source.2026.2` | 2026 | Improvisada. Quebra com o uso. | revisto, mantido |
| `game-source.2027.1` | 2027 | Bordão | revisto, mantido |
| `game-source.2027.2` | 2027 | Improvisado. Rápido e longo. Quebra com o uso. | revisto, mantido |
| `game-source.2028.1` | 2028 | Garrafa quebrada | revisto, mantido |
| `game-source.2028.2` | 2028 | Improvisada. Vidro e desespero. Quebra rápido. | revisto, mantido |
| `game-source.2029.1` | 2029 | Pedra na mão | revisto, mantido |
| `game-source.2029.2` | 2029 | Improvisada. A primeira arma do homem. | revisto, mantido |
| `game-source.2030.1` | 2030 | Tocha | revisto, mantido |
| `game-source.2030.2` | 2030 | Queima e ilumina. Consome o tempo de tocha. | revisto, mantido |
| `game-source.2031.1` | 2031 | Corrente de poço | revisto, mantido |
| `game-source.2031.2` | 2031 | Improvisada. Arco enorme, lenta. Quebra com o uso. | revisto, mantido |
| `game-source.2038.1` | 2038 | Pegou:  | revisto, mantido |
| `game-source.2038.2` | 2038 |  troca de arma | revisto, mantido |
| `game-source.2039.1` | 2039 |  restaurada na mão. | revisto, mantido |
| `game-source.2043.1` | 2043 | Pegou:  | revisto, mantido |
| `game-source.2043.2` | 2043 |  veste | revisto, mantido |
| `game-source.2044.1` | 2044 |  restaurada. | revisto, mantido |
| `game-source.2087.1` | 2087 |  · durabilidade  | revisto, mantido |
| `game-source.2102.1` | 2102 |  · peso  | revisto, mantido |
| `game-source.2109.1` | 2109 |  quebrou na mão. | revisto, mantido |
| `game-source.2112.1` | 2112 |  está inutilizável. Repare na fogueira ou no ferreiro. | revisto, mantido |
| `game-source.2114.1` | 2114 |  está quase quebrando. | revisto, mantido |
| `game-source.2123.1` | 2123 | a fogueira da vila | revisto, mantido |
| `game-source.2138.1` | 2138 | Descansar —  | revisto, mantido |
| `game-source.2178.1` | 2178 | fogueira do pátio do castelo | revisto, mantido |
| `game-source.2186.1` | 2186 | fogueira do vale | revisto, mantido |
| `game-source.2207.1` | 2207 | fogueira da clareira | revisto, mantido |
| `game-source.2228.1` | 2228 | fogueira de refúgio da montanha | revisto, mantido |
| `game-source.2234.1` | 2234 | Comum | revisto, mantido |
| `game-source.2235.1` | 2235 | Incomum | revisto, mantido |
| `game-source.2236.1` | 2236 | Raro | revisto, mantido |
| `game-source.2237.1` | 2237 | Épico | revisto, mantido |
| `game-source.2238.1` | 2238 | Lendário | revisto, mantido |
| `game-source.2240.1` | 2240 | Manto de pele | revisto, mantido |
| `game-source.2240.2` | 2240 | Calor alto, corpo leve. Cheiro de caça e fumaça. | revisto, mantido |
| `game-source.2241.1` | 2241 | Couro reforçado | revisto, mantido |
| `game-source.2241.2` | 2241 | médio | revisto, mantido |
| `game-source.2241.3` | 2241 | Couro fervido com placas de osso. Trabalho de caçador. | revisto, mantido |
| `game-source.2242.1` | 2242 | Malha do sineiro | revisto, mantido |
| `game-source.2242.2` | 2242 | médio | revisto, mantido |
| `game-source.2242.3` | 2242 | Anéis fundidos de sinos quebrados. Tine baixinho ao andar. | revisto, mantido |
| `game-source.2243.1` | 2243 | Placa enferrujada | revisto, mantido |
| `game-source.2243.2` | 2243 | Do cofre do carcereiro. A ferrugem lembra cada cela. | revisto, mantido |
| `game-source.2244.1` | 2244 | Armadura do Bispo Oco | revisto, mantido |
| `game-source.2244.2` | 2244 | Lendária. Vestiu um homem que esperou cem anos por uma congregação. | revisto, mantido |
| `game-source.2245.1` | 2245 | Couraça do ogro | revisto, mantido |
| `game-source.2245.2` | 2245 | Couro de ogro curtido. Pesada como o dono era. | revisto, mantido |
| `game-source.2246.1` | 2246 | Traje do caçador da floresta | revisto, mantido |
| `game-source.2246.2` | 2246 | Verde de mata fechada. Some entre as árvores. | revisto, mantido |
| `game-source.2247.1` | 2247 | Manto de neve | revisto, mantido |
| `game-source.2247.2` | 2247 | Pele branca da montanha. O frio passa e não vê você. | revisto, mantido |
| `game-source.2251.1` | 2251 | Lâmina do Bispo Oco | revisto, mantido |
| `game-source.2251.2` | 2251 | Lendária. Cortou a última missa ao meio. | revisto, mantido |
| `game-source.2252.1` | 2252 | Machado do Carcereiro-Mor | revisto, mantido |
| `game-source.2252.2` | 2252 | Lendário. Abriu celas e fechou bocas. | revisto, mantido |
| `game-source.2253.1` | 2253 | Lança do Vento Nevado | revisto, mantido |
| `game-source.2253.2` | 2253 | Épica. A ponta nunca esquenta. | revisto, mantido |
| `game-source.2254.1` | 2254 | Garra de Orbelkampaxis | revisto, mantido |
| `game-source.2254.2` | 2254 | Lendária. Ainda conta ouro quando ninguém ouve. | revisto, mantido |
| `game-source.2271.1` | 2271 | Nada quebrado. Por enquanto. | revisto, mantido |
| `game-source.2272.1` | 2272 | Reparo custa  | revisto, mantido |
| `game-source.2272.2` | 2272 |  almas. Você tem  | revisto, mantido |
| `game-source.2276.1` | 2276 | Reparado por  | revisto, mantido |
| `game-source.2276.2` | 2276 |  almas. | revisto, mantido |
| `game-source.2284.1` | 2284 | Pegar:  | revisto, mantido |
| `game-source.2299.1` | 2299 | +500 almas do espólio | revisto, mantido |
| `game-source.2302.1` | 2302 | espólio raro | revisto, mantido |
| `game-source.2303.1` | 2303 | +1 curativo | revisto, mantido |
| `game-source.2304.1` | 2304 | +1 comida | revisto, mantido |
| `game-source.2305.1` | 2305 | munição | revisto, mantido |
| `game-source.2306.1` | 2306 | +munição | revisto, mantido |
| `game-source.2307.1` | 2307 | +1 erva | revisto, mantido |
| `game-source.2308.1` | 2308 | item raro | revisto, mantido |
| `game-source.2315.1` | 2315 | Custa  | revisto, mantido |
| `game-source.2315.2` | 2315 |  almas. | revisto, mantido |
| `game-source.2319.1` | 2319 | A fogueira aceita.  | revisto, mantido |
| `game-source.2319.2` | 2319 | Vida | revisto, mantido |
| `game-source.2319.3` | 2319 | Fôlego | revisto, mantido |
| `game-source.2319.4` | 2319 | Dano | revisto, mantido |
| `game-source.2319.5` | 2319 |  maior. | revisto, mantido |
| `game-source.2332.1` | 2332 | Descansou em  | revisto, mantido |
| `game-source.2332.2` | 2332 | . Agora é  | revisto, mantido |
| `game-source.2358.1` | 2358 | Mira solta. | revisto, mantido |
| `game-source.2362.1` | 2362 | Mirando:  | revisto, mantido |
| `game-source.2363.1` | 2363 | Nada para mirar. | revisto, mantido |
| `game-source.2367.1` | 2367 | Sem fôlego para aparar. | revisto, mantido |
| `game-source.2462.1` | 2462 | Ler a placa | revisto, mantido |
| `game-source.2463.1` | 2463 | Placa gravada a fogo | revisto, mantido |
| `game-source.2463.2` | 2463 | ORBELKAMPAXIS, O AVARENTO. Ele conta o ouro. Ele conta você. | revisto, mantido |
| `game-source.2464.1` | 2464 | Pegar do tesouro | revisto, mantido |
| `game-source.2469.1` | 2469 | Orbelkampaxis | Parte 7 |
| `game-source.2469.2` | 2469 | MEU. TUDO MEU. ATÉ VOCÊ, AGORA. | Parte 7 |
| `game-source.2471.1` | 2471 | Oferecer tributo (800 almas) | revisto, mantido |
| `game-source.2472.1` | 2472 | Orbelkampaxis | Parte 7 |
| `game-source.2472.2` | 2472 | Já pagou uma vez. Não abuso da sorte, homenzinho. | Parte 7 |
| `game-source.2473.1` | 2473 | Orbelkampaxis | Parte 7 |
| `game-source.2473.2` | 2473 | Oitocentas almas. Nem uma a menos. Ele conta. | Parte 7 |
| `game-source.2477.1` | 2477 | Orbelkampaxis | Parte 7 |
| `game-source.2477.2` | 2477 | Tributo aceito. Passe. E ouça: o bispo guarda a chave, eu guardo o resto. | Parte 7 |
| `game-source.2478.1` | 2478 | Rotas conhecidas: castelo e montanha. | revisto, mantido |
| `game-source.2482.1` | 2482 | Aço bom não mente. Gente mente. Prefiro aço. | revisto, mantido |
| `game-source.2483.1` | 2483 | Traz alma que eu trago fio. Simples assim. | revisto, mantido |
| `game-source.2484.1` | 2484 | Meu avô forjou sino pra essa vila. O dragão levou três. | revisto, mantido |
| `game-source.2485.1` | 2485 | Não cospe na forja. Cospe na névoa, se tiver coragem. | revisto, mantido |
| `game-source.2486.1` | 2486 | Armadura pesada, passo lento, vivo no fim. Escolhe. | revisto, mantido |
| `game-source.2487.1` | 2487 | O Bispo não pagou a última encomenda. Cem anos de juros. | Parte 9 |
| `game-source.2519.1` | 2519 | fogueira ritual do Círculo Ancestral | revisto, mantido |
| `game-source.2521.1` | 2521 | Colher erva rara | revisto, mantido |
| `game-source.2522.1` | 2522 | +2 ervas raras | revisto, mantido |
| `game-source.2523.1` | 2523 | Fazer oferenda (1 erva ou 1 comida) | revisto, mantido |
| `game-source.2525.1` | 2525 | Círculo Ancestral | revisto, mantido |
| `game-source.2525.2` | 2525 | A pedra não aceita mão vazia. | revisto, mantido |
| `game-source.2529.1` | 2529 | A Druida | Parte 7 |
| `game-source.2529.2` | 2529 | A pedra aceitou. O frio vai te poupar por um tempo. E escuta: a floresta tem saída pelo rio. | Parte 7 |
| `game-source.2530.1` | 2530 | Bênção do Círculo Ancestral · rotas conhecidas | revisto, mantido |
| `game-source.2537.1` | 2537 | Tu não és o primeiro que a lagoa devolve. Os outros tentaram sair. Tu vais perguntar o quê? | Parte 9 |
| `game-source.2538.1` | 2538 | O que é a névoa? | revisto, mantido |
| `game-source.2538.2` | 2538 | O tempo vai virar? | revisto, mantido |
| `game-source.2538.3` | 2538 | Quem é o Bispo? | revisto, mantido |
| `game-source.2538.4` | 2538 | E o dragão? | revisto, mantido |
| `game-source.2538.5` | 2538 | Nada. Obrigado. | revisto, mantido |
| `game-source.2539.1` | 2539 | A névoa desceu no inverno em que o poço amanheceu preto. Ela não prende, menino. Ela devolve. Quem sai, volta sem nada. Quem insiste, volta sem nome. | revisto, mantido |
| `game-source.2540.1` | 2540 | Como se atravessa? | revisto, mantido |
| `game-source.2540.2` | 2540 | Voltar | revisto, mantido |
| `game-source.2541.1` | 2541 | Ninguém atravessou. Mas o Bispo guardava uma chave, e Orbelkampaxis guarda o resto. Talvez a porta não seja sair. Talvez seja descer. | Parte 9 |
| `game-source.2542.1` | 2542 | Descer pra onde? | revisto, mantido |
| `game-source.2542.2` | 2542 | Voltar | revisto, mantido |
| `game-source.2543.1` | 2543 | Cripta, mina, masmorra do castelo. O que a névoa não quer que a gente veja, ela enterra. Traz erva quando voltar. Se voltar. | revisto, mantido |
| `game-source.2544.1` | 2544 | Vou voltar. | revisto, mantido |
| `game-source.2545.1` | 2545 | Voltar | revisto, mantido |
| `game-source.2546.1` | 2546 | Ele trancou a catedral por dentro numa noite de vento. Cem anos esperando a congregação. O sino toca sozinho porque ele ainda conta os fiéis. Falta um. Talvez sejas tu. | revisto, mantido |
| `game-source.2547.1` | 2547 | Não vou ser fiel dele. | revisto, mantido |
| `game-source.2547.2` | 2547 | Voltar | revisto, mantido |
| `game-source.2548.1` | 2548 | Orbelkampaxis. Roubou os sinos fundidos, o ouro da catedral e três gerações de teimosos. Ele aceita tributo uma vez. Uma. Depois, ele conta você no monte. | Parte 9 |
| `game-source.2549.1` | 2549 | Onde ele dorme? | revisto, mantido |
| `game-source.2549.2` | 2549 | Voltar | revisto, mantido |
| `game-source.2550.1` | 2550 | Na encosta da montanha, onde a névoa é fina de medo. Não pega do tesouro dele sem estar pronto pra ser contado. | revisto, mantido |
| `game-source.2551.1` | 2551 | Entendi. | revisto, mantido |
| `game-source.2552.1` | 2552 | Então vai. Vela acesa, boca calada. E volta pra fogueira antes do frio te pegar. | revisto, mantido |
| `game-source.2553.1` | 2553 | A benzedeira confia um pouco mais. | revisto, mantido |
| `game-source.2553.2` | 2553 | Até logo. | revisto, mantido |
| `game-source.2554.1` | 2554 | Vai com Deus. Ou com o que restou dele aqui. | revisto, mantido |
| `game-source.2556.1` | 2556 | Sem badalo, sino é só ferro. E ferro não espanta nada. Quer saber o que o sino espanta? | revisto, mantido |
| `game-source.2557.1` | 2557 | O que ele espanta? | revisto, mantido |
| `game-source.2557.2` | 2557 | Por que roubaram o badalo? | revisto, mantido |
| `game-source.2557.3` | 2557 | Nada agora. | revisto, mantido |
| `game-source.2558.1` | 2558 | Eles. Os de fora. Sino tocando, eles param na névoa e contam as badaladas. Quando param de contar, a gente corre pra dentro dos sinos. | revisto, mantido |
| `game-source.2559.1` | 2559 | E se o sino calar? | revisto, mantido |
| `game-source.2559.2` | 2559 | Voltar | revisto, mantido |
| `game-source.2560.1` | 2560 | Aí a vila é só casa e medo. Por isso eu não durmo. Alguém tem que ouvir o primeiro silêncio. | revisto, mantido |
| `game-source.2561.1` | 2561 | Você ouve bem. | revisto, mantido |
| `game-source.2562.1` | 2562 | Ninguém roubou. O badalo desceu sozinho pra cripta, dizem. Coisa que quer ser achada faz isso. Ou coisa que quer te atrair. | revisto, mantido |
| `game-source.2563.1` | 2563 | Vou buscar mesmo assim. | revisto, mantido |
| `game-source.2563.2` | 2563 | Voltar | revisto, mantido |
| `game-source.2564.1` | 2564 | Então leva flecha. E se ouvir sino lá embaixo, não responde. | revisto, mantido |
| `game-source.2565.1` | 2565 | +6 flechas do sineiro | revisto, mantido |
| `game-source.2565.2` | 2565 | Obrigado. | revisto, mantido |
| `game-source.2566.1` | 2566 | Escuta o sino. Ele sabe antes da gente. | revisto, mantido |
| `game-source.2568.1` | 2568 | A água já foi preta por três dias. Eu bebi no segundo. Não recomendo. Quer ouvir o resto? | revisto, mantido |
| `game-source.2569.1` | 2569 | Conta. | revisto, mantido |
| `game-source.2569.2` | 2569 | O que tem no poço? | revisto, mantido |
| `game-source.2569.3` | 2569 | Depois. | revisto, mantido |
| `game-source.2570.1` | 2570 | No terceiro dia, o moleiro tentou sair. Voltou sem roupa, sem ferramenta e sem palavra. A água clareou no quarto. A névoa, nunca. | revisto, mantido |
| `game-source.2571.1` | 2571 | E você? Tentou sair? | revisto, mantido |
| `game-source.2571.2` | 2571 | Voltar | revisto, mantido |
| `game-source.2572.1` | 2572 | Tentei. Acordei na lagoa com a boca cheia de lodo. Desde então conto os que saem de lá. Tu és o nono. Os outros oito... a casa vazia comeu. | Parte 9 |
| `game-source.2573.1` | 2573 | A casa vazia? | revisto, mantido |
| `game-source.2573.2` | 2573 | Voltar | revisto, mantido |
| `game-source.2574.1` | 2574 | Leva comida pra ela e não entra. Quem entra, a casa guarda. É o acordo mais antigo da vila. | Parte 9 |
| `game-source.2575.1` | 2575 | Entendi. | revisto, mantido |
| `game-source.2576.1` | 2576 | Água, sino afogado e o que a vila joga fora pra não olhar. Bebe de manhã. Depois do sino, não. | revisto, mantido |
| `game-source.2577.1` | 2577 | Voltar | revisto, mantido |
| `game-source.2578.1` | 2578 | Bebe água. Morre de outra coisa. | revisto, mantido |
| `game-source.2580.1` | 2580 | Aço bom não mente. Gente mente. Tu és qual dos dois, estranho? | revisto, mantido |
| `game-source.2581.1` | 2581 | Preciso de aço bom. | revisto, mantido |
| `game-source.2581.2` | 2581 | Fala do dragão. | revisto, mantido |
| `game-source.2581.3` | 2581 | E os anões daqui? | revisto, mantido |
| `game-source.2581.4` | 2581 | Nada. | revisto, mantido |
| `game-source.2582.1` | 2582 | Reparo, melhoro, vendo. Alma é a moeda porque ouro o dragão já levou. Traz alma que eu trago fio. | revisto, mantido |
| `game-source.2583.1` | 2583 | Fechado. | revisto, mantido |
| `game-source.2583.2` | 2583 | Voltar | revisto, mantido |
| `game-source.2584.1` | 2584 | Orbelkampaxis levou três sinos que meu avô fundiu. Um dia eu cobro. Com juros e com machado. Tu, se for lá, não pega do monte sem estar pronto. | revisto, mantido |
| `game-source.2585.1` | 2585 | Ele aceita tributo? | revisto, mantido |
| `game-source.2585.2` | 2585 | Voltar | revisto, mantido |
| `game-source.2586.1` | 2586 | Oitocentas almas, uma vez só. Ele conta. Se faltar uma, ele conta você junto. | revisto, mantido |
| `game-source.2587.1` | 2587 | Anotado. | revisto, mantido |
| `game-source.2588.1` | 2588 | Viemos pela mina, ficamos pela névoa. Anão não abandona forja acesa. E essa vila, coitada, precisa de quem conserte o que o medo quebra. | revisto, mantido |
| `game-source.2589.1` | 2589 | Voltar | revisto, mantido |
| `game-source.2590.1` | 2590 | Então trabalha. E não cospe na forja. | revisto, mantido |
| `game-source.2591.1` | 2591 | Até logo. | revisto, mantido |
| `game-source.2592.1` | 2592 | A forja não espera. Nem eu. | revisto, mantido |
| `game-source.2594.1` | 2594 | A pedra te ouviu chegar antes de mim. O Círculo Ancestral é mais velho que a vila, que a catedral, que o medo. O que procuras? | revisto, mantido |
| `game-source.2595.1` | 2595 | O que é este lugar? | revisto, mantido |
| `game-source.2595.2` | 2595 | O tempo vai virar? | revisto, mantido |
| `game-source.2595.3` | 2595 | A névoa tem fim? | revisto, mantido |
| `game-source.2595.4` | 2595 | Preciso de ajuda. | revisto, mantido |
| `game-source.2595.5` | 2595 | Nada. | revisto, mantido |
| `game-source.2596.1` | 2596 | Voltar | revisto, mantido |
| `game-source.2597.1` | 2597 | Um círculo de quem rezava pra terra antes de rezarem pro céu. As pedras contam as estações. A névoa conta a gente. Aqui, ela conta mais devagar. | revisto, mantido |
| `game-source.2598.1` | 2598 | E de noite? | revisto, mantido |
| `game-source.2598.2` | 2598 | Voltar | revisto, mantido |
| `game-source.2599.1` | 2599 | De noite o círculo é deles. Os de tentáculo vêm ouvir a pedra. Não fica. Ou fica com luz e coragem, que é quase a mesma coisa. | revisto, mantido |
| `game-source.2600.1` | 2600 | Entendi. | revisto, mantido |
| `game-source.2601.1` | 2601 | A névoa é uma respiração presa. Um dia o mundo solta o ar. Até lá, oferenda, vela e sino. E não pegar do monte do dragão. | revisto, mantido |
| `game-source.2602.1` | 2602 | Você conhece o dragão? | revisto, mantido |
| `game-source.2602.2` | 2602 | Voltar | revisto, mantido |
| `game-source.2603.1` | 2603 | Orbelkampaxis era velho quando as pedras eram jovens. A avareza dele é uma estação: não passa. Tributo uma vez. Tesouro, nunca sem guerra. | revisto, mantido |
| `game-source.2604.1` | 2604 | Voltar | revisto, mantido |
| `game-source.2605.1` | 2605 | Oferenda no altar: erva ou comida. A pedra devolve cura e um tempo sem frio. É o acordo mais velho que existe. | Parte 9 |
| `game-source.2606.1` | 2606 | Vou ofertar. | revisto, mantido |
| `game-source.2606.2` | 2606 | Voltar | revisto, mantido |
| `game-source.2607.1` | 2607 | A pedra fica. Tu passas. É assim com tudo. | revisto, mantido |
| `game-source.2609.1` | 2609 | Martelo, fogo e paciência. O resto é conversa. Precisa de quê? | revisto, mantido |
| `game-source.2610.1` | 2610 | Reparo e venda é com o Borin? | revisto, mantido |
| `game-source.2610.2` | 2610 | Nada. | revisto, mantido |
| `game-source.2611.1` | 2611 | É. Ele cobra alma e entrega fio. Eu só bato o ferro e ouço o sino. | revisto, mantido |
| `game-source.2612.1` | 2612 | Obrigado. | revisto, mantido |
| `game-source.2613.1` | 2613 | Não cospe na forja. | revisto, mantido |
| `game-source.2620.1` | 2620 | A Benzedeira | revisto, mantido |
| `game-source.2620.2` | 2620 | O Sineiro | revisto, mantido |
| `game-source.2620.3` | 2620 | O Velho do Poço | revisto, mantido |
| `game-source.2621.1` | 2621 | Borin, o Ferreiro | revisto, mantido |
| `game-source.2621.2` | 2621 | A Druida do Círculo Ancestral | revisto, mantido |
| `game-source.2621.3` | 2621 | Ferreiro anão | revisto, mantido |
| `game-source.2628.1` | 2628 | Ir embora | revisto, mantido |
| `game-source.2674.1` | 2674 | “CELAS DE QUEM TENTOU SAIR. A CHAVE ENFERRUJOU JUNTO.” | revisto, mantido |
| `game-source.2675.1` | 2675 | Abrir o cofre do carcereiro | revisto, mantido |
| `game-source.2677.1` | 2677 | +900 almas do cofre | revisto, mantido |
| `game-source.2678.1` | 2678 | Subir ao pátio do castelo | revisto, mantido |
| `game-source.2680.1` | 2680 | Descer à masmorra do castelo | revisto, mantido |
| `game-source.2691.1` | 2691 | “AQUI DORMEM OS QUE TENTARAM SAIR. NÃO ACORDA.” | revisto, mantido |
| `game-source.2692.1` | 2692 | “O sino toca. A gente desce. É o acordo.” | revisto, mantido |
| `game-source.2693.1` | 2693 | Abrir o baú do sacristão | revisto, mantido |
| `game-source.2694.1` | 2694 | Subir pela escada escondida (atalho à capela) | revisto, mantido |
| `game-source.2716.1` | 2716 | “SE BATER NA PEDRA, NÃO ESPERA RESPOSTA.” | revisto, mantido |
| `game-source.2717.1` | 2717 | Abrir o baú do capataz | revisto, mantido |
| `game-source.2717.2` | 2717 | +8 virotes | revisto, mantido |
| `game-source.2718.1` | 2718 | Subir pelo poço de ventilação (atalho ao poço da vila) | revisto, mantido |
| `game-source.2735.1` | 2735 | Abrir o baú do sineiro | revisto, mantido |
| `game-source.2736.1` | 2736 | +14 flechas · óleo de tocha | revisto, mantido |
| `game-source.2737.1` | 2737 | Abrir o armário da guarda | revisto, mantido |
| `game-source.2738.1` | 2738 | “O BISPO AINDA ESPERA A CONGREGAÇÃO.” | revisto, mantido |
| `game-source.2746.1` | 2746 | Abrir a grade do fundo | revisto, mantido |
| `game-source.2747.1` | 2747 | Grade trancada | revisto, mantido |
| `game-source.2747.2` | 2747 | Ferro novo numa cripta velha. Alguém quis o Bispo bem guardado. A fechadura pede a chave do sacristão. | revisto, mantido |
| `game-source.2748.1` | 2748 | A chave do sacristão gira. A grade sobe. | revisto, mantido |
| `game-source.2751.1` | 2751 | Subir a St. Cuthbert | revisto, mantido |
| `game-source.2752.1` | 2752 | Subir à boca da mina | revisto, mantido |
| `game-source.2802.1` | 2802 | Descer à cripta da capela | revisto, mantido |
| `game-source.2813.1` | 2813 | Entrar na mina abandonada | revisto, mantido |
| `game-source.3043.1` | 3043 | A Catedral Sitiada | revisto, mantido |
| `game-source.3043.2` | 3043 | a névoa fecha atrás de você | revisto, mantido |
| `game-source.3045.1` | 3045 | O Bosque Morto | revisto, mantido |
| `game-source.3045.2` | 3045 | a névoa fecha atrás de você | revisto, mantido |
| `game-source.3047.1` | 3047 | Os Campos do Sul | revisto, mantido |
| `game-source.3047.2` | 3047 | a névoa fecha atrás de você | revisto, mantido |
| `game-source.3049.1` | 3049 | Ruínas do Nordeste | revisto, mantido |
| `game-source.3049.2` | 3049 | a névoa fecha atrás de você | revisto, mantido |
| `game-source.3052.1` | 3052 | Ruínas do Oeste | revisto, mantido |
| `game-source.3052.2` | 3052 | a névoa fecha atrás de você | revisto, mantido |
| `game-source.3054.1` | 3054 | Ruínas do Sudeste | revisto, mantido |
| `game-source.3054.2` | 3054 | a névoa fecha atrás de você | revisto, mantido |
| `game-source.3056.1` | 3056 | Além da Mina | revisto, mantido |
| `game-source.3056.2` | 3056 | a névoa fecha atrás de você | revisto, mantido |
| `game-source.3058.1` | 3058 | O Castelo em Ruínas | revisto, mantido |
| `game-source.3058.2` | 3058 | a névoa fecha atrás de você | revisto, mantido |
| `game-source.3061.1` | 3061 | A Floresta Densa | revisto, mantido |
| `game-source.3061.2` | 3061 | a névoa fecha atrás de você | revisto, mantido |
| `game-source.3064.1` | 3064 | As Montanhas Nevadas | revisto, mantido |
| `game-source.3064.2` | 3064 | o vento apaga o que resta | revisto, mantido |
| `game-source.3067.1` | 3067 | O Vale do Rio | revisto, mantido |
| `game-source.3067.2` | 3067 | a névoa fecha atrás de você | revisto, mantido |
| `game-source.3069.1` | 3069 | Orbelkampaxis, o Avarento | revisto, mantido |
| `game-source.3069.2` | 3069 | ele conta o ouro. Ele conta você. | revisto, mantido |
| `game-source.3071.1` | 3071 | Círculo Ancestral | revisto, mantido |
| `game-source.3071.2` | 3071 | de noite, o círculo é deles | revisto, mantido |
| `game-source.3073.1` | 3073 | A Borda da Névoa | revisto, mantido |
| `game-source.3073.2` | 3073 | a névoa fecha atrás de você | revisto, mantido |
| `game-source.3081.1` | 3081 | Ogro | revisto, mantido |
| `game-source.3083.1` | 3083 | Ogro da Passagem | revisto, mantido |
| `game-source.3085.1` | 3085 | O de Fora | revisto, mantido |
| `game-source.3087.1` | 3087 | O que Puxa | revisto, mantido |
| `game-source.3089.1` | 3089 | O de Fora, Maior | revisto, mantido |
| `game-source.3091.1` | 3091 | O Rei Afogado | revisto, mantido |
| `game-source.3096.1` | 3096 | Orbelkampaxis, o Avarento | revisto, mantido |
| `game-source.3098.1` | 3098 | Orbelkampaxis | Parte 7 |
| `game-source.3098.2` | 3098 | Meu... tudo... meu... | Parte 7 |
| `game-source.3099.1` | 3099 | Condenado | revisto, mantido |
| `game-source.3111.1` | 3111 | Quem conta meu ouro sem permissão, vira parte do monte. | revisto, mantido |
| `game-source.3112.1` | 3112 | O castelo caiu. A guarda, não. | revisto, mantido |
| `game-source.3113.1` | 3113 | O vento aqui em cima tem dono. | revisto, mantido |
| `game-source.3114.1` | 3114 | A floresta ouviu você chegar. Ela sempre ouve. | revisto, mantido |
| `game-source.3115.1` | 3115 | De noite, o círculo é deles. | revisto, mantido |
| `game-source.3142.1` | 3142 | Tomás | Parte 5 (chefes e condenados) |
| `game-source.3142.2` | 3142 | o que tentou sair | Parte 5 (chefes e condenados) |
| `game-source.3142.3` | 3142 | Saiu pela estrada que não existe mais. Voltou contando os próprios passos, para sempre. | Parte 5 (chefes e condenados) |
| `game-source.3143.1` | 3143 | Marta | Parte 5 (chefes e condenados) |
| `game-source.3143.2` | 3143 | a que contou os sinos | Parte 5 (chefes e condenados) |
| `game-source.3143.3` | 3143 | Contava as badaladas para dormir. Um dia contou uma a mais. | Parte 5 (chefes e condenados) |
| `game-source.3144.1` | 3144 | Rui | Parte 5 (chefes e condenados) |
| `game-source.3144.2` | 3144 | o moleiro calado | Parte 5 (chefes e condenados) |
| `game-source.3144.3` | 3144 | Não é o moleiro. Mas calou igual, e a névoa não distingue. | Parte 5 (chefes e condenados) |
| `game-source.3145.1` | 3145 | Inês | Parte 5 (chefes e condenados) |
| `game-source.3145.2` | 3145 | a da vela apagada | Parte 5 (chefes e condenados) |
| `game-source.3145.3` | 3145 | Deixou a janela escura uma noite só. Uma. | Parte 5 (chefes e condenados) |
| `game-source.3146.1` | 3146 | Baltazar | Parte 5 (chefes e condenados) |
| `game-source.3146.2` | 3146 | o que bebeu do poço | Parte 5 (chefes e condenados) |
| `game-source.3146.3` | 3146 | Bebeu no terceiro dia, quando a água estava preta. | Parte 5 (chefes e condenados) |
| `game-source.3147.1` | 3147 | Cecília | Parte 5 (chefes e condenados) |
| `game-source.3147.2` | 3147 | a que riu do sino | Parte 5 (chefes e condenados) |
| `game-source.3147.3` | 3147 | Ria quando o sino tocava. Agora o sino ri dela. | Parte 5 (chefes e condenados) |
| `game-source.3148.1` | 3148 | Antão | Parte 5 (chefes e condenados) |
| `game-source.3148.2` | 3148 | o guarda da cerca | Parte 5 (chefes e condenados) |
| `game-source.3148.3` | 3148 | Guardava a cerca dos sinos. Ainda guarda, do lado de fora. | Parte 5 (chefes e condenados) |
| `game-source.3149.1` | 3149 | Luzia | Parte 5 (chefes e condenados) |
| `game-source.3149.2` | 3149 | a que seguiu os corvos | Parte 5 (chefes e condenados) |
| `game-source.3149.3` | 3149 | Os corvos sabiam o caminho. Sabiam demais. | Parte 5 (chefes e condenados) |
| `game-source.3150.1` | 3150 | Damião | Parte 5 (chefes e condenados) |
| `game-source.3150.2` | 3150 | o sineiro antes do sineiro | Parte 5 (chefes e condenados) |
| `game-source.3150.3` | 3150 | Tocava o sino grande. Um dia o sino tocou ele. | Parte 5 (chefes e condenados) |
| `game-source.3151.1` | 3151 | Rosa | Parte 5 (chefes e condenados) |
| `game-source.3151.2` | 3151 | a da plantação | Parte 5 (chefes e condenados) |
| `game-source.3151.3` | 3151 | Colhia erva amarga de noite, quando a benzedeira não via. | Parte 5 (chefes e condenados) |
| `game-source.3152.1` | 3152 | Vicente | Parte 5 (chefes e condenados) |
| `game-source.3152.2` | 3152 | o caçador | Parte 5 (chefes e condenados) |
| `game-source.3152.3` | 3152 | Entrou na floresta com arco e sem luz. A floresta ficou com os dois. | Parte 5 (chefes e condenados) |
| `game-source.3153.1` | 3153 | Eulália | Parte 5 (chefes e condenados) |
| `game-source.3153.2` | 3153 | a que ofertou no Círculo Ancestral | Parte 5 (chefes e condenados) |
| `game-source.3153.3` | 3153 | Ofertou o próprio nome à pedra. A pedra aceitou. | Parte 5 (chefes e condenados) |
| `game-source.3154.1` | 3154 | Gaspar | Parte 5 (chefes e condenados) |
| `game-source.3154.2` | 3154 | o do badalo | Parte 5 (chefes e condenados) |
| `game-source.3154.3` | 3154 | Jurava que ouvia o badalo chamando da cripta. Desceu para responder. | Parte 5 (chefes e condenados) |
| `game-source.3155.1` | 3155 | Madalena | Parte 5 (chefes e condenados) |
| `game-source.3155.2` | 3155 | a feirante antiga | Parte 5 (chefes e condenados) |
| `game-source.3155.3` | 3155 | Vendia na feira antes da névoa. Ainda espera freguês na estrada. | Parte 5 (chefes e condenados) |
| `game-source.3156.1` | 3156 | Onofre | Parte 5 (chefes e condenados) |
| `game-source.3156.2` | 3156 | o lenhador | Parte 5 (chefes e condenados) |
| `game-source.3156.3` | 3156 | Cortava lenha além dos sinos porque a vila tinha frio. | Parte 5 (chefes e condenados) |
| `game-source.3157.1` | 3157 | Beatriz | Parte 5 (chefes e condenados) |
| `game-source.3157.2` | 3157 | a que contou as estrelas | Parte 5 (chefes e condenados) |
| `game-source.3157.3` | 3157 | Numa noite limpa contou até mil. Na mil e uma, eles contaram ela. | Parte 5 (chefes e condenados) |
| `game-source.3158.1` | 3158 | Gorg | Parte 5 (chefes e condenados) |
| `game-source.3158.2` | 3158 | o da passagem | Parte 5 (chefes e condenados) |
| `game-source.3158.3` | 3158 | Desceu das colinas pelo cheiro de gente presa. Ficou pelo costume. | Parte 5 (chefes e condenados) |
| `game-source.3159.1` | 3159 | Bruna | Parte 5 (chefes e condenados) |
| `game-source.3159.2` | 3159 | a quebra-cerca | Parte 5 (chefes e condenados) |
| `game-source.3159.3` | 3159 | Quebrou a cerca dos sinos uma vez. O povo nunca consertou direito. | Parte 5 (chefes e condenados) |
| `game-source.3160.1` | 3160 | Torga | Parte 5 (chefes e condenados) |
| `game-source.3160.2` | 3160 | o do vale | Parte 5 (chefes e condenados) |
| `game-source.3160.3` | 3160 | Dorme no vale e acorda com fome de sino. | Parte 5 (chefes e condenados) |
| `game-source.3161.1` | 3161 | Gorgath | Parte 5 (chefes e condenados) |
| `game-source.3161.2` | 3161 | o Maior | Parte 5 (chefes e condenados) |
| `game-source.3161.3` | 3161 | O maior dos que desceram. A passagem é dele porque ninguém discorda. | Parte 5 (chefes e condenados) |
| `game-source.3162.1` | 3162 | O Conta-Olhos | Parte 5 (chefes e condenados) |
| `game-source.3162.2` | 3162 | nome do povo | Parte 5 (chefes e condenados) |
| `game-source.3162.3` | 3162 | O povo deu nome porque sem nome era pior de olhar. | Parte 5 (chefes e condenados) |
| `game-source.3163.1` | 3163 | A Mão de Fora | Parte 5 (chefes e condenados) |
| `game-source.3163.2` | 3163 | nome do povo | Parte 5 (chefes e condenados) |
| `game-source.3163.3` | 3163 | Não é mão. Mas pega como mão, e é isso que importa. | Parte 5 (chefes e condenados) |
| `game-source.3164.1` | 3164 | O Que Escuta a Pedra | Parte 5 (chefes e condenados) |
| `game-source.3164.2` | 3164 | nome do povo | Parte 5 (chefes e condenados) |
| `game-source.3164.3` | 3164 | Vem ao Círculo Ancestral de noite ouvir o que a pedra não diz. | Parte 5 (chefes e condenados) |
| `game-source.3165.1` | 3165 | O Que Puxa | Parte 5 (chefes e condenados) |
| `game-source.3165.2` | 3165 | nome do povo | Parte 5 (chefes e condenados) |
| `game-source.3165.3` | 3165 | Quem ele puxa, a névoa recebe. Quem volta, volta sem nome. | Parte 5 (chefes e condenados) |
| `game-source.3166.1` | 3166 | O Anzol | Parte 5 (chefes e condenados) |
| `game-source.3166.2` | 3166 | nome do povo | Parte 5 (chefes e condenados) |
| `game-source.3166.3` | 3166 | Fica na borda do escuro, pescando gente distraída. | Parte 5 (chefes e condenados) |
| `game-source.3167.1` | 3167 | O de Fora, Maior | Parte 5 (chefes e condenados) |
| `game-source.3167.2` | 3167 | nome do povo | Parte 5 (chefes e condenados) |
| `game-source.3167.3` | 3167 | O povo sussurra o nome. Alto, ele ouve. | Parte 5 (chefes e condenados) |
| `game-source.3168.1` | 3168 | Orbelkampaxis | Parte 5 (chefes e condenados) |
| `game-source.3168.2` | 3168 | o Avarento | Parte 5 (chefes e condenados) |
| `game-source.3168.3` | 3168 | Conta ouro, sinos fundidos e teimosos. Aceita tributo uma vez. | Parte 5 (chefes e condenados) |
| `game-source.3169.1` | 3169 | Guardião da Cripta | Parte 5 (chefes e condenados) |
| `game-source.3169.2` | 3169 | o que não dorme | Parte 5 (chefes e condenados) |
| `game-source.3169.3` | 3169 | Enterraram ele com a chave. Ele ainda acha que guarda alguma coisa. | Parte 5 (chefes e condenados) |
| `game-source.3170.1` | 3170 | Capataz Cego | Parte 5 (chefes e condenados) |
| `game-source.3170.2` | 3170 | o que conta os turnos | Parte 5 (chefes e condenados) |
| `game-source.3170.3` | 3170 | Cego de pedra e poeira, ainda marca o ponto dos mineiros mortos. | Parte 5 (chefes e condenados) |
| `game-source.3171.1` | 3171 | O Carcereiro-Mor | Parte 5 (chefes e condenados) |
| `game-source.3171.2` | 3171 | o que tranca celas vazias | Parte 5 (chefes e condenados) |
| `game-source.3171.3` | 3171 | O castelo caiu. A guarda, não. As celas, menos ainda. | Parte 5 (chefes e condenados) |
| `game-source.3172.1` | 3172 | O Bispo Oco | Parte 5 (chefes e condenados) |
| `game-source.3172.2` | 3172 | o que espera a congregação | Parte 5 (chefes e condenados) |
| `game-source.3172.3` | 3172 | Trancou a catedral por dentro numa noite de vento. Falta um fiel. | Parte 5 (chefes e condenados) |
| `game-source.3173.1` | 3173 | O Rei Afogado | revisto, mantido |
| `game-source.3173.2` | 3173 | o do rio | revisto, mantido |
| `game-source.3173.3` | 3173 | O vale tinha um rei. O rio tem o rei agora. | revisto, mantido |
| `game-source.3174.1` | 3174 | Gorgath | revisto, mantido |
| `game-source.3174.2` | 3174 | o Maior | revisto, mantido |
| `game-source.3174.3` | 3174 | O maior dos que desceram das colinas. | revisto, mantido |
| `game-source.3175.1` | 3175 | O de Fora, Maior | revisto, mantido |
| `game-source.3175.2` | 3175 | nome do povo | revisto, mantido |
| `game-source.3175.3` | 3175 | O povo sussurra o nome. Alto, ele ouve. | revisto, mantido |
| `game-source.3176.1` | 3176 | Orbelkampaxis | revisto, mantido |
| `game-source.3176.2` | 3176 | o Avarento | revisto, mantido |
| `game-source.3176.3` | 3176 | Conta ouro, sinos fundidos e teimosos. | revisto, mantido |
| `game-source.3177.1` | 3177 | Condenado | revisto, mantido |
| `game-source.3177.2` | 3177 | Morto da Cripta | revisto, mantido |
| `game-source.3177.3` | 3177 | Mineiro Cego | revisto, mantido |
| `game-source.3177.4` | 3177 | Mineiro do Sino | revisto, mantido |
| `game-source.3178.1` | 3178 | Sacristão Oco | revisto, mantido |
| `game-source.3178.2` | 3178 | Carcereiro Oco | revisto, mantido |
| `game-source.3178.3` | 3178 | Condenado do Cerco | revisto, mantido |
| `game-source.3178.4` | 3178 | Guarda da Nave | revisto, mantido |
| `game-source.3178.5` | 3178 | Ogro | revisto, mantido |
| `game-source.3178.6` | 3178 | O de Fora | revisto, mantido |
| `game-source.3179.1` | 3179 | O que Puxa | revisto, mantido |
| `game-source.3179.2` | 3179 | O de Fora, preso | revisto, mantido |
| `game-source.3209.1` | 3209 | Condenado | revisto, mantido |
| `game-source.3224.1` | 3224 | Morto da Cripta | revisto, mantido |
| `game-source.3225.1` | 3225 | Morto da Cripta | revisto, mantido |
| `game-source.3226.1` | 3226 | Sacristão Oco | revisto, mantido |
| `game-source.3229.1` | 3229 | Guardião da Cripta | revisto, mantido |
| `game-source.3230.1` | 3230 | Chave do sacristão. Abre a grade do fundo da cripta. | revisto, mantido |
| `game-source.3232.1` | 3232 | Mineiro Cego | revisto, mantido |
| `game-source.3233.1` | 3233 | Mineiro Cego | revisto, mantido |
| `game-source.3234.1` | 3234 | Mineiro do Sino | revisto, mantido |
| `game-source.3237.1` | 3237 | Capataz Cego | revisto, mantido |
| `game-source.3240.1` | 3240 | Carcereiro Oco | revisto, mantido |
| `game-source.3241.1` | 3241 | Carcereiro Oco | revisto, mantido |
| `game-source.3242.1` | 3242 | O de Fora, preso | revisto, mantido |
| `game-source.3245.1` | 3245 | O Carcereiro-Mor | revisto, mantido |
| `game-source.3248.1` | 3248 | Condenado do Cerco | revisto, mantido |
| `game-source.3249.1` | 3249 | Condenado do Cerco | revisto, mantido |
| `game-source.3250.1` | 3250 | Guarda da Nave | revisto, mantido |
| `game-source.3253.1` | 3253 | O Bispo Oco | revisto, mantido |
| `game-source.3255.1` | 3255 | Coração de sino: vida máxima +25. | revisto, mantido |
| `game-source.3259.1` | 3259 | Condenado do Cerco | revisto, mantido |
| `game-source.3260.1` | 3260 | O sino | revisto, mantido |
| `game-source.3265.1` | 3265 | Não olha pra névoa. Quem olha, ela olha de volta. | Parte 7 (moradores sem nome) |
| `game-source.3266.1` | 3266 | Estranho aqui ou é morto ou é culpado. Qual dos dois é tu? | Parte 7 (moradores sem nome) |
| `game-source.3267.1` | 3267 | A gente rezou. O céu fez que não ouviu. | Parte 7 (moradores sem nome) |
| `game-source.3268.1` | 3268 | Não toca no sino. O sino chama eles. | Parte 7 (moradores sem nome) |
| `game-source.3269.1` | 3269 | Minha mãe dizia: porta fechada, vela acesa, boca calada. | Parte 7 (moradores sem nome) |
| `game-source.3270.1` | 3270 | Tu veio de fora? Então tu já era. | Parte 7 (moradores sem nome) |
| `game-source.3271.1` | 3271 | Não bebe a água do poço depois do sino. Não pergunta. | Parte 7 (moradores sem nome) |
| `game-source.3272.1` | 3272 | O padre trancou a catedral. Deus ficou lá dentro com ele. | Parte 7 (moradores sem nome) |
| `game-source.3273.1` | 3273 | O frio aqui não é frio. É a névoa encostando. | Parte 7 (moradores sem nome) |
| `game-source.3274.1` | 3274 | Ouviu? O sino tocou sozinho de novo. Corre pra dentro dos sinos. | Parte 7 (moradores sem nome) |
| `game-source.3275.1` | 3275 | O dragão conta o ouro de noite. Dá pra ouvir da montanha. | Parte 7 (moradores sem nome) |
| `game-source.3276.1` | 3276 | Anão cobra alma, mas entrega fio. Justo é justo. | Parte 7 (moradores sem nome) |
| `game-source.3277.1` | 3277 | Círculo Ancestral de noite não é lugar de gente. De dia, quase. | Parte 7 (moradores sem nome) |
| `game-source.3278.1` | 3278 | A druida fala com pedra. A pedra responde mais que o padre. | Parte 7 (moradores sem nome) |
| `game-source.3279.1` | 3279 | Ogros desceram das colinas quando a estrada sumiu. | Parte 7 (moradores sem nome) |
| `game-source.3280.1` | 3280 | Se ver olho demais no escuro, não conta quantos. Corre. | Parte 7 (moradores sem nome) |
| `game-source.3281.1` | 3281 | Casa apagada é casa entregue. Acende a vela. | Parte 7 (moradores sem nome) |
| `game-source.3282.1` | 3282 | O castelo caiu, mas a guarda continua de pé. Morta, mas de pé. | Parte 7 (moradores sem nome) |
| `game-source.3283.1` | 3283 | Na floresta, luz acesa ou nem entra. | Parte 7 (moradores sem nome) |
| `game-source.3284.1` | 3284 | Quem sai volta sem nada. Quem insiste, volta sem nome. | Parte 7 (moradores sem nome) |
| `game-source.3286.1` | 3286 | Noite. Fica dentro dos sinos, estranho. | Parte 7 (moradores sem nome) |
| `game-source.3287.1` | 3287 | Trevas em pleno dia. Isso não é tempo, é aviso. | Parte 7 (moradores sem nome) |
| `game-source.3288.1` | 3288 | Esse vento apaga vela e coragem. Segura a tocha. | Parte 7 (moradores sem nome) |
| `game-source.3289.1` | 3289 | Chuva molha até o osso. Depois o frio cobra. | Parte 7 (moradores sem nome) |
| `game-source.3290.1` | 3290 | Tempestade! Pra dentro, estranho, antes que o raio te conte! | Parte 7 (moradores sem nome) |
| `game-source.3291.1` | 3291 | Neve de novo. O caminho some e a perna pesa. | Parte 7 (moradores sem nome) |
| `game-source.3293.1` | 3293 | Sol no vale! Hoje a vila respira. Fica um pouco, estranho. | Parte 7 (moradores sem nome) |
| `game-source.3294.1` | 3294 | Céu limpo! Hoje a vila respira. Fica um pouco, estranho. | Parte 7 (moradores sem nome) |
| `game-source.3295.1` | 3295 | Tu tá tremendo. Fogueira, já. Antes que a névoa te conte. | Parte 7 (moradores sem nome) |
| `game-source.3296.1` | 3296 | Tu já é quase da vila. Quase. Não estraga. | Parte 7 (moradores sem nome) |
| `game-source.3297.1` | 3297 | A vila viu o que tu fez. A vila lembra. | Parte 7 (moradores sem nome) |
| `game-source.3430.1` | 3430 | Aldeão | revisto, mantido |
| `game-source.3434.1` | 3434 | A Benzedeira | revisto, mantido |
| `game-source.3435.1` | 3435 | O Sineiro | revisto, mantido |
| `game-source.3436.1` | 3436 | O Velho do Poço | revisto, mantido |
| `game-source.3438.1` | 3438 | Borin, o Ferreiro | revisto, mantido |
| `game-source.3439.1` | 3439 | Dwalin, o Ajudante | revisto, mantido |
| `game-source.3440.1` | 3440 | Thrain, o Velho | revisto, mantido |
| `game-source.3441.1` | 3441 | A Druida do Círculo Ancestral | revisto, mantido |
| `game-source.3451.1` | 3451 | Leve a erva amarga à benzedeira. | revisto, mantido |
| `game-source.3451.2` | 3451 | Colha erva amarga na plantação a oeste. | revisto, mantido |
| `game-source.3452.1` | 3452 | Leve o badalo ao sineiro. | revisto, mantido |
| `game-source.3452.2` | 3452 | Desça à cripta e ache o badalo do sino. | revisto, mantido |
| `game-source.3453.1` | 3453 | Leve comida à casa vazia ao sul (E na porta). | revisto, mantido |
| `game-source.3454.1` | 3454 | Acenda as velas da capela ( | revisto, mantido |
| `game-source.3455.1` | 3455 | Fale com a benzedeira, junto à capela. | revisto, mantido |
| `game-source.3456.1` | 3456 | Fale com o sineiro, junto à capela. | revisto, mantido |
| `game-source.3457.1` | 3457 | Fale com o velho do poço. | revisto, mantido |
| `game-source.3458.1` | 3458 | Fale com a benzedeira de novo. | revisto, mantido |
| `game-source.3459.1` | 3459 | A vila tolera você. A névoa, não. | revisto, mantido |
| `game-source.3468.1` | 3468 | Tu não és o primeiro que a lagoa devolve. Os outros tentaram sair. Traz erva amarga da plantação — e não mastiga. | Parte 9 |
| `game-source.3471.1` | 3471 | Isso. Rezo baixo pra eles não ouvirem. Toma pano e erva. | revisto, mantido |
| `game-source.3471.2` | 3471 | +2 curativos · dor aliviada | revisto, mantido |
| `game-source.3473.1` | 3473 | Acende as três velas da capela. Se uma apagar sozinha, corre. | revisto, mantido |
| `game-source.3474.1` | 3474 | Vela acesa, boca calada. É assim que a gente dura. | revisto, mantido |
| `game-source.3477.1` | 3477 | Roubaram o badalo. Sem badalo, sino é só ferro. E ferro não espanta nada. Tá lá embaixo, na cripta. | Parte 9 |
| `game-source.3480.1` | 3480 | Ele voltou. Agora a gente ouve eles chegando. | revisto, mantido |
| `game-source.3480.2` | 3480 | +12 flechas · óleo de tocha | revisto, mantido |
| `game-source.3481.1` | 3481 | Eu toco e eles param na névoa. Por um tempo. | revisto, mantido |
| `game-source.3484.1` | 3484 | A casa ao sul tá vazia faz tempo. Mas alguém come lá. Leva comida. Não entra. | revisto, mantido |
| `game-source.3485.1` | 3485 | Comeu, né? Sempre come. Não pergunta o quê. | revisto, mantido |
| `game-source.3486.1` | 3486 | A água já foi preta por três dias. Eu bebi no segundo. Não recomendo. | revisto, mantido |
| `game-source.3491.1` | 3491 | O sino do castelo caiu no pátio. Traz ele. Sino caído atrai coisa ruim. | revisto, mantido |
| `game-source.3493.1` | 3493 | Ele ainda tem voz. Obrigado, estranho. | revisto, mantido |
| `game-source.3495.1` | 3495 | Preciso de minério da montanha, perto do refúgio. Traz que eu pago em fio. | revisto, mantido |
| `game-source.3497.1` | 3497 | Minério bom. Frio como deve ser. Toma, mereceu. | revisto, mantido |
| `game-source.3505.1` | 3505 | Pegar adaga | revisto, mantido |
| `game-source.3506.1` | 3506 | Pegar garrafa quebrada | revisto, mantido |
| `game-source.3507.1` | 3507 | Pegar foice | revisto, mantido |
| `game-source.3508.1` | 3508 | Pegar forcado | revisto, mantido |
| `game-source.3509.1` | 3509 | Pegar pá | revisto, mantido |
| `game-source.3510.1` | 3510 | Pegar enxada | revisto, mantido |
| `game-source.3511.1` | 3511 | Pegar machado de lenha | revisto, mantido |
| `game-source.3512.1` | 3512 | Pegar martelo de ferreiro | revisto, mantido |
| `game-source.3513.1` | 3513 | Pegar corrente do poço | revisto, mantido |
| `game-source.3514.1` | 3514 | Pegar bordão | revisto, mantido |
| `game-source.3515.1` | 3515 | Pegar pedra na mão | revisto, mantido |
| `game-source.3516.1` | 3516 | Pegar tocha | revisto, mantido |
| `game-source.3517.1` | 3517 | Pegar arco de caça | revisto, mantido |
| `game-source.3517.2` | 3517 | +10 flechas | revisto, mantido |
| `game-source.3518.1` | 3518 | Pegar lança de milícia | revisto, mantido |
| `game-source.3519.1` | 3519 | Vestir couro curtido (celeiro) | revisto, mantido |
| `game-source.3520.1` | 3520 | Pegar comida na casa | revisto, mantido |
| `game-source.3520.2` | 3520 | +2 comida | revisto, mantido |
| `game-source.3521.1` | 3521 | Pegar curativo | revisto, mantido |
| `game-source.3521.2` | 3521 | +1 curativo | revisto, mantido |
| `game-source.3522.1` | 3522 | Pegar flechas | revisto, mantido |
| `game-source.3522.2` | 3522 | +8 flechas | revisto, mantido |
| `game-source.3523.1` | 3523 | Pegar o badalo do sino | revisto, mantido |
| `game-source.3523.2` | 3523 | Badalo do sino | revisto, mantido |
| `game-source.3524.1` | 3524 | Pegar ervas e pano | revisto, mantido |
| `game-source.3524.2` | 3524 | +2 curativos · +1 erva | revisto, mantido |
| `game-source.3525.1` | 3525 | Pegar besta pesada | revisto, mantido |
| `game-source.3525.2` | 3525 | +6 virotes | revisto, mantido |
| `game-source.3529.1` | 3529 | Colher na plantação | revisto, mantido |
| `game-source.3530.1` | 3530 | +1 comida | revisto, mantido |
| `game-source.3532.1` | 3532 | Colher erva amarga | revisto, mantido |
| `game-source.3533.1` | 3533 | Erva amarga colhida | revisto, mantido |
| `game-source.3535.1` | 3535 | +1 erva (curativo) | revisto, mantido |
| `game-source.3536.1` | 3536 | Encher o cantil no poço | revisto, mantido |
| `game-source.3537.1` | 3537 | Água do poço. Fria demais. | revisto, mantido |
| `game-source.3538.1` | 3538 | Deixar comida na porta da casa vazia | revisto, mantido |
| `game-source.3541.1` | 3541 | A casa vazia | revisto, mantido |
| `game-source.3541.2` | 3541 | A porta range. A comida some. Ninguém agradece. | revisto, mantido |
| `game-source.3543.1` | 3543 | Você não tem comida. Colha na plantação. | revisto, mantido |
| `game-source.3544.1` | 3544 | A casa vazia | revisto, mantido |
| `game-source.3544.2` | 3544 | Lá dentro, algo para de mastigar. | revisto, mantido |
| `game-source.3547.1` | 3547 | Acender a vela | revisto, mantido |
| `game-source.3551.1` | 3551 | A Benzedeira | revisto, mantido |
| `game-source.3551.2` | 3551 | Três chamas. Hoje a noite passa por nós. | revisto, mantido |
| `game-source.3553.1` | 3553 | Vela acesa. | revisto, mantido |
| `game-source.3555.1` | 3555 | Ler a placa | revisto, mantido |
| `game-source.3556.1` | 3556 | Placa na saída | revisto, mantido |
| `game-source.3556.2` | 3556 | QUEM SAI, VOLTA SEM NADA. QUEM INSISTE, VOLTA SEM NOME. | revisto, mantido |
| `game-source.3557.1` | 3557 | Pegar manto de pele | revisto, mantido |
| `game-source.3558.1` | 3558 | Pegar couro reforçado | revisto, mantido |
| `game-source.3559.1` | 3559 | Pegar traje do caçador | revisto, mantido |
| `game-source.3560.1` | 3560 | Pegar manto de neve | revisto, mantido |
| `game-source.3561.1` | 3561 | Pegar couraça do ogro | revisto, mantido |
| `game-source.3562.1` | 3562 | Pegar lança do vento nevado | revisto, mantido |
| `game-source.3563.1` | 3563 | Pegar malha do sineiro | revisto, mantido |
| `game-source.3564.1` | 3564 | Pegar armadura do Bispo Oco | revisto, mantido |
| `game-source.3565.1` | 3565 | Pegar lâmina do Bispo Oco | revisto, mantido |
| `game-source.3568.1` | 3568 | Pegar o sino caído do castelo | revisto, mantido |
| `game-source.3570.1` | 3570 | Sino caído do castelo. Leve ao sineiro. | revisto, mantido |
| `game-source.3571.1` | 3571 | Um sino caído, cheio de terra. O sineiro saberia. | revisto, mantido |
| `game-source.3572.1` | 3572 | Colher minério da montanha | revisto, mantido |
| `game-source.3573.1` | 3573 | Minério frio da montanha. Leve a Borin. | revisto, mantido |
| `game-source.3574.1` | 3574 | +4 pedras de minério | revisto, mantido |
| `game-source.3575.1` | 3575 | Abrir o baú escondido do rio | revisto, mantido |
| `game-source.3577.1` | 3577 | Segredo do rio: +700 almas, +2 curativos | revisto, mantido |
| `game-source.3578.1` | 3578 | Abrir o baú da floresta funda | revisto, mantido |
| `game-source.3579.1` | 3579 | +3 ervas da floresta | revisto, mantido |
| `game-source.3580.1` | 3580 | Pedra da rota secreta | revisto, mantido |
| `game-source.3583.1` | 3583 | A pedra abre caminho para a clareira. | revisto, mantido |
| `game-source.3587.1` | 3587 | pedra da catedral | revisto, mantido |
| `game-source.3588.1` | 3588 | pedra da cripta | revisto, mantido |
| `game-source.3589.1` | 3589 | terra da mina | revisto, mantido |
| `game-source.3590.1` | 3590 | tábuas do píer | revisto, mantido |
| `game-source.3592.1` | 3592 | água rasa | revisto, mantido |
| `game-source.3593.1` | 3593 | água funda | revisto, mantido |
| `game-source.3595.1` | 3595 | ponte de madeira | revisto, mantido |
| `game-source.3596.1` | 3596 | água funda | revisto, mantido |
| `game-source.3596.2` | 3596 | água rasa | revisto, mantido |
| `game-source.3598.1` | 3598 | plantação alta | revisto, mantido |
| `game-source.3602.1` | 3602 | cinza acumulada | revisto, mantido |
| `game-source.3605.1` | 3605 | calçamento de pedra | revisto, mantido |
| `game-source.3607.1` | 3607 | neve da montanha | revisto, mantido |
| `game-source.3608.1` | 3608 | floresta densa | revisto, mantido |
| `game-source.3609.1` | 3609 | Círculo Ancestral | revisto, mantido |
| `game-source.3611.1` | 3611 | rio do vale | revisto, mantido |
| `game-source.3612.1` | 3612 | terra da vila | revisto, mantido |
| `game-source.3615.1` | 3615 | névoa densa | revisto, mantido |
| `game-source.3619.1` | 3619 | névoa densa | revisto, mantido |
| `game-source.3620.1` | 3620 | vento frio | revisto, mantido |
| `game-source.3623.1` | 3623 | neve caindo | revisto, mantido |
| `game-source.3624.1` | 3624 | noite fechada | revisto, mantido |
| `game-source.3625.1` | 3625 | céu limpo estrelado | revisto, mantido |
| `game-source.3648.1` | 3648 | O tempo vira:  | Parte 7 |
| `game-source.3649.1` | 3649 | A Vila | Parte 7 |
| `game-source.3649.2` | 3649 | Tempestade! Recolhe, recolhe! Vela acesa e porta fechada! | Parte 7 |
| `game-source.3650.1` | 3650 | A Vila | Parte 7 |
| `game-source.3651.1` | 3651 | Céu limpo… fazia tempo. Hoje a vila respira. | revisto, mantido |
| `game-source.3652.1` | 3652 | Céu limpo… fazia tempo. Hoje eles não contam a gente. | revisto, mantido |
| `game-source.3662.1` | 3662 | a névoa vai fechar de novo. Sino e vela, e nada de sair. | revisto, mantido |
| `game-source.3663.1` | 3663 | vem vento que apaga vela e entorta flecha. Segura a tocha com as duas mãos. | revisto, mantido |
| `game-source.3664.1` | 3664 | vem chuva. Tocha sofre, lama escorrega e o frio cobra depois. | revisto, mantido |
| `game-source.3665.1` | 3665 | vem tempestade, com raio. Recolhe o povo e os bichos. Nem o sino gosta. | revisto, mantido |
| `game-source.3666.1` | 3666 | vem neve. Acumula no caminho e cansa a perna. Manto quente, se tiver. | revisto, mantido |
| `game-source.3667.1` | 3667 | as trevas vão fechar, mesmo com sol. Dentro dos sinos, estranho. Fora é deles. | revisto, mantido |
| `game-source.3669.1` | 3669 | o céu vai limpar. Sol no vale — raro. O povo respira e eles recuam. | revisto, mantido |
| `game-source.3670.1` | 3670 | o céu vai limpar, cheio de estrela. Eles recuam e o povo respira. | revisto, mantido |
| `game-source.3671.1` | 3671 | vem calmaria. Aproveita: é o vale fingindo que é só um vale. | revisto, mantido |
| `game-source.3672.1` | 3672 | A pedra já sabe:  | revisto, mantido |
| `game-source.3672.2` | 3672 | Eu sinto no osso:  | revisto, mantido |
| `game-source.3673.1` | 3673 | daqui a um tempo,  | revisto, mantido |
| `game-source.3679.1` | 3679 | céu limpo | revisto, mantido |
| `game-source.3679.2` | 3679 | céu limpo estrelado | revisto, mantido |
| `game-source.3681.1` | 3681 | noite fechada | revisto, mantido |
| `game-source.3681.2` | 3681 | trevas fechadas | revisto, mantido |
| `game-source.3689.1` | 3689 |   ·  dentro | revisto, mantido |
| `game-source.3717.1` | 3717 | Trovão sobre o vale. | revisto, mantido |
| `game-source.3723.1` | 3723 | O sino toca. Sozinho. Eles ouviram. | Parte 7 |
| `game-source.3727.1` | 3727 | Corvos. Depois, nada. | Parte 7 |
| `game-source.3728.1` | 3728 | Um uivo longe. Ou perto. | Parte 7 |
| `game-source.3817.1` | 3817 | A tempestade apagou a tocha! | Parte 9 |
| `game-source.3818.1` | 3818 | A tocha morreu. | revisto, mantido |
| `game-source.3829.1` | 3829 | Fome extrema. Coma. | revisto, mantido |
| `game-source.3830.1` | 3830 | Sede extrema. Beba. | revisto, mantido |
| `game-source.3831.1` | 3831 | Gelando. Ache fogo. | revisto, mantido |
| `game-source.3838.1` | 3838 | Espinhos rasgam a pele. | revisto, mantido |
| `game-source.3843.1` | 3843 | Afogando. Saia da água. | revisto, mantido |
| `game-source.3866.1` | 3866 | Sem comida. Colha na plantação. | revisto, mantido |
| `game-source.3868.1` | 3868 | Comeu. Pão duro, vida dura. | revisto, mantido |
| `game-source.3870.1` | 3870 | Cantil vazio. Vá ao poço. | revisto, mantido |
| `game-source.3871.1` | 3871 | Bebeu. | revisto, mantido |
| `game-source.3874.1` | 3874 | Sem tocha. Pegue uma junto à capela. | revisto, mantido |
| `game-source.3875.1` | 3875 | Tocha acesa. | revisto, mantido |
| `game-source.3875.2` | 3875 | Tocha apagada. | revisto, mantido |
| `game-source.3881.1` | 3881 | Sem curativo. A benzedeira sabe. | revisto, mantido |
| `game-source.3882.1` | 3882 | Sem ferida que peça pano. | revisto, mantido |
| `game-source.3885.1` | 3885 | Pano e erva… | revisto, mantido |
| `game-source.3928.1` | 3928 | O tiro errou —  | revisto, mantido |
| `game-source.3931.1` | 3931 | CRÍTICO!  | Parte 7 |
| `game-source.3946.1` | 3946 | A lâmina da cripta. | revisto, mantido |
| `game-source.3951.1` | 3951 | Fosso de estacas. Você se arrasta para fora. | revisto, mantido |
| `game-source.3955.1` | 3955 | O sino da mina tocou. Eles ouviram. | revisto, mantido |
| `game-source.3959.1` | 3959 | Eles cercam por dentro também. | revisto, mantido |
| `game-source.3961.1` | 3961 | A guarda do altar acorda. | revisto, mantido |
| `game-source.3986.1` | 3986 |  esmaga o chão. | revisto, mantido |
| `game-source.3991.1` | 3991 |  levanta o braço — role! | Parte 9 |
| `game-source.4032.1` | 4032 | Sai daqui, estranho! | revisto, mantido |
| `game-source.4081.1` | 4081 | Falar com  | revisto, mantido |
| `game-source.4096.1` | 4096 |  · durabilidade  | revisto, mantido |
| `game-source.4100.1` | 4100 |  sel | revisto, mantido |
| `game-source.4102.1` | 4102 | longo alcance | revisto, mantido |
| `game-source.4102.2` | 4102 | alcance  | revisto, mantido |
| `game-source.4103.1` | 4103 |  · stamina  | revisto, mantido |
| `game-source.4106.1` | 4106 | médio | revisto, mantido |
| `game-source.4107.1` | 4107 |  sel | revisto, mantido |
| `game-source.4108.1` | 4108 |  · peso  | revisto, mantido |
| `game-source.4109.1` | 4109 | % · golpe × | revisto, mantido |
| `game-source.4110.1` | 4110 |  · rolamento × | revisto, mantido |
| `game-source.4110.2` | 4110 |  · calor  | revisto, mantido |
| `game-source.4113.1` | 4113 | Comida | revisto, mantido |
| `game-source.4113.2` | 4113 | 1 · fome e um pouco de vida | revisto, mantido |
| `game-source.4114.1` | 4114 | Água do cantil | revisto, mantido |
| `game-source.4114.2` | 4114 | 2 · sede | revisto, mantido |
| `game-source.4115.1` | 4115 | Curativo | revisto, mantido |
| `game-source.4115.2` | 4115 | Q/3 · pano e erva, gesto vulnerável | revisto, mantido |
| `game-source.4116.1` | 4116 | Tocha | revisto, mantido |
| `game-source.4116.2` | 4116 | 4 · luz que protege | revisto, mantido |
| `game-source.4120.1` | 4120 | flechas  | revisto, mantido |
| `game-source.4120.2` | 4120 |  · virotes  | revisto, mantido |
| `game-source.4120.3` | 4120 |  · pedras  | revisto, mantido |
| `game-source.4121.1` | 4121 | chave do sacristão ·  | revisto, mantido |
| `game-source.4122.1` | 4122 | erva amarga ·  | revisto, mantido |
| `game-source.4123.1` | 4123 | almas  | revisto, mantido |
| `game-source.4123.2` | 4123 |  · carga  | revisto, mantido |
| `game-source.4123.3` | 4123 |  (pesado: stamina sofre) | revisto, mantido |
| `game-source.4154.1` | 4154 | Borin: "Alma primeiro. Aço depois." | revisto, mantido |
| `game-source.4156.1` | 4156 | Borin: "Fechado. Não cospe na forja." | revisto, mantido |
| `game-source.4166.1` | 4166 | a fogueira | revisto, mantido |
| `game-source.4167.1` | 4167 | o poço | revisto, mantido |
| `game-source.4168.1` | 4168 | a capela | revisto, mantido |
| `game-source.4169.1` | 4169 | a cripta | revisto, mantido |
| `game-source.4170.1` | 4170 | a catedral sitiada | revisto, mantido |
| `game-source.4171.1` | 4171 | a boca da mina | revisto, mantido |
| `game-source.4172.1` | 4172 | a plantação | revisto, mantido |
| `game-source.4173.1` | 4173 | o lago | revisto, mantido |
| `game-source.4174.1` | 4174 | o celeiro | revisto, mantido |
| `game-source.4175.1` | 4175 | o ferreiro | revisto, mantido |
| `game-source.4176.1` | 4176 | o bosque morto | revisto, mantido |
| `game-source.4177.1` | 4177 | os campos do sul | revisto, mantido |
| `game-source.4178.1` | 4178 | ruínas do nordeste | revisto, mantido |
| `game-source.4179.1` | 4179 | ruínas do oeste | revisto, mantido |
| `game-source.4180.1` | 4180 | ruínas do sudeste | revisto, mantido |
| `game-source.4181.1` | 4181 | casas abandonadas | revisto, mantido |
| `game-source.4182.1` | 4182 | o castelo em ruínas | revisto, mantido |
| `game-source.4183.1` | 4183 | a floresta densa | revisto, mantido |
| `game-source.4184.1` | 4184 | as montanhas nevadas | revisto, mantido |
| `game-source.4185.1` | 4185 | o vale do rio | revisto, mantido |
| `game-source.4186.1` | 4186 | o covil de Orbelkampaxis | revisto, mantido |
| `game-source.4202.1` | 4202 | Lugar conhecido:  | revisto, mantido |
| `game-source.4205.1` | 4205 | a benzedeira | revisto, mantido |
| `game-source.4205.2` | 4205 | erva amarga | revisto, mantido |
| `game-source.4206.1` | 4206 | o sineiro | revisto, mantido |
| `game-source.4206.2` | 4206 | a cripta | revisto, mantido |
| `game-source.4207.1` | 4207 | a casa vazia | revisto, mantido |
| `game-source.4208.1` | 4208 | as velas da capela | revisto, mantido |
| `game-source.4209.1` | 4209 | a benzedeira | revisto, mantido |
| `game-source.4210.1` | 4210 | o sineiro | revisto, mantido |
| `game-source.4211.1` | 4211 | o velho do poço | revisto, mantido |
| `game-source.4212.1` | 4212 | a benzedeira | revisto, mantido |
| `game-source.4321.1` | 4321 | italic 600 19px Georgia,serif | revisto, mantido |
| `game-source.4322.1` | 4322 | a vila — dentro dos sinos, seguro | revisto, mantido |
| `game-source.4332.1` | 4332 | italic 600 21px Georgia,serif | revisto, mantido |
| `game-source.4337.1` | 4337 | italic 19px Georgia,serif | revisto, mantido |
| `game-source.4338.1` | 4338 | a névoa — ninguém sai | revisto, mantido |
| `game-source.4339.1` | 4339 | 400 34px Georgia,serif | revisto, mantido |
| `game-source.4341.1` | 4341 | italic 17px Georgia,serif | revisto, mantido |
| `game-source.4342.1` | 4342 | desenhado por quem nunca saiu | revisto, mantido |
| `game-source.4343.1` | 4343 | 600 20px Georgia,serif | revisto, mantido |
| `game-source.4357.1` | 4357 | italic 15px Georgia,serif | revisto, mantido |
| `game-source.4358.1` | 4358 | o sol conta as horas | revisto, mantido |
| `game-source.4358.2` | 4358 | a lua conta quem falta | revisto, mantido |
| `game-source.4363.1` | 4363 | 600 22px Georgia,serif | revisto, mantido |
| `game-source.4371.1` | 4371 | italic 600 19px Georgia,serif | revisto, mantido |
| `game-source.4373.1` | 4373 | você está sob St. Cuthbert | revisto, mantido |
| `game-source.4374.1` | 4374 | você está sob a terra | revisto, mantido |
| `game-source.4375.1` | 4375 | você está na catedral | revisto, mantido |
| `game-source.4384.1` | 4384 | italic 600 18px Georgia,serif | revisto, mantido |
| `game-source.4385.1` | 4385 | você | revisto, mantido |
| `game-source.4393.1` | 4393 | Sua arma está quase quebrando. Repare. | revisto, mantido |
| `game-source.4411.1` | 4411 | com sede | revisto, mantido |
| `game-source.4416.1` | 4416 | escondido na plantação | revisto, mantido |
| `game-source.4425.1` | 4425 | Space | revisto, mantido |
| `game-source.4426.1` | 4426 | KeyJ | revisto, mantido |
| `game-source.4427.1` | 4427 | KeyK | revisto, mantido |
| `game-source.4428.1` | 4428 | KeyB | revisto, mantido |
| `game-source.4429.1` | 4429 | KeyT | revisto, mantido |
| `game-source.4430.1` | 4430 | KeyE | revisto, mantido |
| `game-source.4431.1` | 4431 | KeyQ | revisto, mantido |
| `game-source.4432.1` | 4432 | KeyR | revisto, mantido |
| `game-source.4433.1` | 4433 | KeyM | revisto, mantido |
| `game-source.4434.1` | 4434 | KeyF | revisto, mantido |
| `game-source.4435.1` | 4435 | KeyG | revisto, mantido |
| `game-source.4436.1` | 4436 | Escape | revisto, mantido |
| `game-source.4437.1` | 4437 | Tab | revisto, mantido |
| `game-source.4437.2` | 4437 | KeyI | revisto, mantido |
| `game-source.4438.1` | 4438 | Digit1 | revisto, mantido |
| `game-source.4439.1` | 4439 | Digit2 | revisto, mantido |
| `game-source.4440.1` | 4440 | Digit3 | revisto, mantido |
| `game-source.4441.1` | 4441 | Digit4 | revisto, mantido |
| `game-source.4444.1` | 4444 | KeyJ | revisto, mantido |
| `game-source.4447.1` | 4447 | KeyB | revisto, mantido |
| `game-source.4496.1` | 4496 | Sem fôlego. | revisto, mantido |
| `game-source.4504.1` | 4504 | Terceiro golpe! | Parte 7 |
| `game-source.4513.1` | 4513 | Sem  | revisto, mantido |
| `game-source.4534.1` | 4534 | a fogueira da vila | revisto, mantido |
| `game-source.4732.1` | 4732 | A fogueira lembra de você. | revisto, mantido |
| `game-source.4736.1` | 4736 | A Benzedeira | Parte 7 |
| `game-source.4736.2` | 4736 | Tu não és o primeiro que a lagoa devolve. Os outros tentaram sair. | Parte 7 |
| `game-source.4738.1` | 4738 | Dentro dos sinos, seguro. Fora, a névoa. | revisto, mantido |
| `game-source.4747.1` | 4747 | Apagar o save e descer de novo? | revisto, mantido |
| `game-source.4765.1` | 4765 |  perdido na morte | revisto, mantido |
| `game-source.4766.1` | 4766 | Recuperou:  | revisto, mantido |
| `game-source.4767.1` | 4767 | Ficou  | revisto, mantido |
| `game-source.4767.2` | 4767 | um curativo | revisto, mantido |
| `game-source.4767.3` | 4767 |  onde você caiu. Dá para voltar e buscar. | revisto, mantido |
| `game-source.4771.1` | 4771 | Sua arma e sua roupa voltaram mais gastas. A fogueira conserta. | revisto, mantido |
| `game-source.4835.1` | 4835 | save inválido | revisto, mantido |
| `game-source.4968.1` | 4968 | Novo jogo | revisto, mantido |
| `game-source.4968.2` | 4968 | Descer | revisto, mantido |
| `game-source.4978.1` | 4978 | Importar save | revisto, mantido |
| `game-source.4982.1` | 4982 | Arquivo inválido: não é um save do Barathrum. Seu save atual não foi alterado. | revisto, mantido |
| `game-source.4986.1` | 4986 | Arquivo inválido: não é um save do Barathrum. Seu save atual não foi alterado. | revisto, mantido |
| `game-source.4988.1` | 4988 | Versão de save incompatível ( | revisto, mantido |
| `game-source.4988.2` | 4988 | ). Seu save atual não foi alterado. | revisto, mantido |
| `game-source.4992.1` | 4992 | Versão de save incompatível ( | revisto, mantido |
| `game-source.4992.2` | 4992 | ). Seu save atual não foi alterado. | revisto, mantido |
| `game-source.4995.1` | 4995 | Save corrompido: faltam dados do personagem. Seu save atual não foi alterado. | revisto, mantido |
| `game-source.5001.1` | 5001 | Nenhum save para exportar ainda. Desça uma vez e o progresso salva sozinho. | revisto, mantido |
| `game-source.5014.1` | 5014 | Save exportado: arquivo  | revisto, mantido |
| `game-source.5014.2` | 5014 |  baixado. Guarde esse arquivo. | revisto, mantido |
| `game-source.5018.1` | 5018 | Save exportado: arquivo  | revisto, mantido |
| `game-source.5018.2` | 5018 |  baixado e código copiado. Guarde um dos dois. | revisto, mantido |
| `game-source.5023.1` | 5023 | Não consegui gravar o save importado neste aparelho. Seu save atual não foi alterado. | revisto, mantido |
| `game-source.5026.1` | 5026 | Save importado | revisto, mantido |
| `game-source.5026.2` | 5026 | . Toque em Continuar. | revisto, mantido |
| `game-source.5033.1` | 5033 | Arquivo inválido: não consegui ler o conteúdo. Seu save atual não foi alterado. | revisto, mantido |
| `game-source.5038.1` | 5038 | Confirmar? | revisto, mantido |
| `game-source.5039.1` | 5039 | data desconhecida | revisto, mantido |
| `game-source.5040.1` | 5040 | Save válido ( | revisto, mantido |
| `game-source.5040.2` | 5040 | ). Importar apaga o save atual deste aparelho — toque em Confirmar? para substituir. | revisto, mantido |
| `game-source.5055.1` | 5055 | Arquivo grande demais para um save. Seu save atual não foi alterado. | revisto, mantido |
| `game-source.5059.1` | 5059 | Não consegui ler o arquivo. Seu save atual não foi alterado. | revisto, mantido |
| `game-source.5119.1` | 5119 | #menuNav .menuBtn:not([hidden]) | revisto, mantido |
| `game-source.5136.1` | 5136 | Tutorial armado: desça ou continue e as dicas voltam. | revisto, mantido |
| `game-source.5145.1` | 5145 | Escape | revisto, mantido |
| `game-source.5146.1` | 5146 | ArrowDown | revisto, mantido |
| `game-source.5146.2` | 5146 | ArrowUp | revisto, mantido |
| `game-source.5147.1` | 5147 | #title button:not([hidden]),#title input,#title select | revisto, mantido |
| `game-source.5151.1` | 5151 | ArrowDown | revisto, mantido |
| `game-source.5285.1` | 5285 | Arma de duas mãos: a tocha vai para o cinto, luz menor. | revisto, mantido |
| `game-source.5324.1` | 5324 | Comida | revisto, mantido |
| `game-source.5324.2` | 5324 | Água | revisto, mantido |
| `game-source.5325.1` | 5325 | Curativo | revisto, mantido |
| `game-source.5325.2` | 5325 | Erva | revisto, mantido |
| `game-source.5327.1` | 5327 | Flechas | revisto, mantido |
| `game-source.5327.2` | 5327 | Virotes | revisto, mantido |
| `game-source.5327.3` | 5327 | Pedras | revisto, mantido |
| `game-source.5329.1` | 5329 | Chave do sacristão | revisto, mantido |
| `game-source.5330.1` | 5330 | Erva amarga | revisto, mantido |
| `game-source.5331.1` | 5331 | Badalo do sino | revisto, mantido |
| `game-source.5358.1` | 5358 | Dano  | revisto, mantido |
| `game-source.5358.2` | 5358 |  (média  | revisto, mantido |
| `game-source.5358.3` | 5358 | longo alcance | revisto, mantido |
| `game-source.5358.4` | 5358 | alcance  | revisto, mantido |
| `game-source.5359.1` | 5359 | Stamina  | revisto, mantido |
| `game-source.5359.2` | 5359 |  · durabilidade  | revisto, mantido |
| `game-source.5360.1` | 5360 | Na mão | revisto, mantido |
| `game-source.5360.2` | 5360 | Equipar (clique duplo) | revisto, mantido |
| `game-source.5362.1` | 5362 | Proteção  | revisto, mantido |
| `game-source.5362.2` | 5362 | % · peso  | revisto, mantido |
| `game-source.5363.1` | 5363 | Golpe × | revisto, mantido |
| `game-source.5363.2` | 5363 |  · rolamento × | revisto, mantido |
| `game-source.5363.3` | 5363 |  · calor  | revisto, mantido |
| `game-source.5364.1` | 5364 | Durabilidade  | revisto, mantido |
| `game-source.5365.1` | 5365 | Vestida | revisto, mantido |
| `game-source.5365.2` | 5365 | Vestir (clique duplo) | revisto, mantido |
| `game-source.5366.1` | 5366 | Quantidade  | revisto, mantido |
| `game-source.5367.1` | 5367 | 1 · mata a fome e fecha um pouco a ferida | revisto, mantido |
| `game-source.5367.2` | 5367 | 2 · mata a sede | revisto, mantido |
| `game-source.5368.1` | 5368 | Q · pano no ferimento, gesto vulnerável | revisto, mantido |
| `game-source.5368.2` | 5368 | Q · erva da benzedeira | revisto, mantido |
| `game-source.5369.1` | 5369 | Usar (clique duplo) | revisto, mantido |
| `game-source.5370.1` | 5370 | Quantidade  | revisto, mantido |
| `game-source.5371.1` | 5371 | Item de missão. Não se vende, não se perde. | revisto, mantido |
| `game-source.5405.1` | 5405 | ÁGUA | revisto, mantido |
| `game-source.5410.1` | 5410 |  · peso  | revisto, mantido |
| `game-source.5411.1` | 5411 |  · carga  | revisto, mantido |
| `game-source.5411.2` | 5411 |  (pesado) | revisto, mantido |
| `game-source.5443.1` | 5443 | Borin: "Alma primeiro. Aço depois." | revisto, mantido |
| `game-source.5445.1` | 5445 | Borin: "Fechado. Não cospe na forja." | revisto, mantido |
| `game-source.5505.1` | 5505 | a fogueira da vila | revisto, mantido |
| `game-source.5511.1` | 5511 | Almas  | revisto, mantido |
| `game-source.5511.2` | 5511 |  · vida  | revisto, mantido |
| `game-source.5512.1` | 5512 |  · o fogo lembra de você | revisto, mantido |
| `game-source.5518.1` | 5518 | Descansar | revisto, mantido |
| `game-source.5518.2` | 5518 | Recupera vida e fôlego. O tempo passa — e eles voltam. | revisto, mantido |
| `game-source.5519.1` | 5519 | Melhorar | revisto, mantido |
| `game-source.5519.2` | 5519 | Vida, fôlego ou dano, pagos em almas. | revisto, mantido |
| `game-source.5520.1` | 5520 | Reparar | revisto, mantido |
| `game-source.5520.2` | 5520 | Armas e armaduras de volta ao fio. | revisto, mantido |
| `game-source.5521.1` | 5521 | Cozinhar e comer | revisto, mantido |
| `game-source.5521.2` | 5521 | Comida  | revisto, mantido |
| `game-source.5521.3` | 5521 |  · erva  | revisto, mantido |
| `game-source.5521.4` | 5521 | . Barriga cheia, dor menor. | revisto, mantido |
| `game-source.5522.1` | 5522 | Sair | revisto, mantido |
| `game-source.5522.2` | 5522 | De volta à névoa. | revisto, mantido |
| `game-source.5524.1` | 5524 | Descansar | revisto, mantido |
| `game-source.5526.1` | 5526 | Melhorar | revisto, mantido |
| `game-source.5528.1` | 5528 | Vida maior | revisto, mantido |
| `game-source.5528.2` | 5528 | +12 de vida máxima. Nível  | revisto, mantido |
| `game-source.5528.3` | 5528 |  almas | revisto, mantido |
| `game-source.5529.1` | 5529 | Fôlego maior | revisto, mantido |
| `game-source.5529.2` | 5529 | +12 de fôlego máximo. Nível  | revisto, mantido |
| `game-source.5529.3` | 5529 |  almas | revisto, mantido |
| `game-source.5530.1` | 5530 | Dano maior | revisto, mantido |
| `game-source.5530.2` | 5530 | Braço mais pesado. Nível  | revisto, mantido |
| `game-source.5530.3` | 5530 |  almas | revisto, mantido |
| `game-source.5531.1` | 5531 | Voltar | revisto, mantido |
| `game-source.5532.1` | 5532 | Vida maior | revisto, mantido |
| `game-source.5532.2` | 5532 | Fôlego maior | revisto, mantido |
| `game-source.5533.1` | 5533 | Dano maior | revisto, mantido |
| `game-source.5533.2` | 5533 | Voltar | revisto, mantido |
| `game-source.5535.1` | 5535 | Voltar | revisto, mantido |
| `game-source.5538.1` | 5538 | Reparar | revisto, mantido |
| `game-source.5539.1` | 5539 | Cozinhar e comer | revisto, mantido |
| `game-source.5542.1` | 5542 | Sopa de erva e pão. Quase vida. | revisto, mantido |
| `game-source.5543.1` | 5543 | Comeu junto ao fogo. | revisto, mantido |
| `game-source.5545.1` | 5545 | Sem comida. A plantação fica a oeste. | revisto, mantido |
| `game-source.5547.1` | 5547 | Sair | revisto, mantido |
| `game-source.5557.1` | 5557 | Escape | revisto, mantido |
| `game-source.5558.1` | 5558 | ArrowDown | revisto, mantido |
| `game-source.5558.2` | 5558 | ArrowUp | revisto, mantido |
| `game-source.5559.1` | 5559 | #bfList .bfBtn | revisto, mantido |
| `game-source.5561.1` | 5561 | ArrowDown | revisto, mantido |
| `game-source.5569.1` | 5569 | Arraste o joystick para andar até a fogueira. | revisto, mantido |
| `game-source.5569.2` | 5569 | Ande com WASD até a fogueira. | revisto, mantido |
| `game-source.5571.1` | 5571 | Arraste o dedo na tela para olhar em volta. | revisto, mantido |
| `game-source.5571.2` | 5571 | Arraste o mouse para girar a câmera. | revisto, mantido |
| `game-source.5573.1` | 5573 | Corra com o joystick até o fim até o poço, a leste. | revisto, mantido |
| `game-source.5573.2` | 5573 | Segure Shift e corra até o poço, a leste. | revisto, mantido |
| `game-source.5575.1` | 5575 | Toque em ROLAR uma vez. | revisto, mantido |
| `game-source.5575.2` | 5575 | Aperte Espaço para rolar uma vez. | revisto, mantido |
| `game-source.5577.1` | 5577 | Toque em TOCHA para acender a luz. | revisto, mantido |
| `game-source.5577.2` | 5577 | Aperte T para acender a tocha. | revisto, mantido |
| `game-source.5579.1` | 5579 | Toque em ATACAR. Segurar o golpe carrega o forte. | revisto, mantido |
| `game-source.5581.1` | 5581 | MAPA mostra a vila. MOCHILA guarda tudo em grade. | revisto, mantido |
| `game-source.5581.2` | 5581 | M abre o mapa. Tab abre a mochila em grade. | revisto, mantido |
| `game-source.5583.1` | 5583 | Q cura com pano e erva. Coma com 1 quando a fome apertar. | revisto, mantido |
| `game-source.5585.1` | 5585 | Agora fale com a benzedeira, junto à capela ao norte. Dentro dos sinos, seguro. | revisto, mantido |
| `game-source.5592.1` | 5592 | Fale com a benzedeira, junto à capela. | revisto, mantido |
| `game-source.5607.1` | 5607 | A vila é sua para sobreviver. A névoa espera. | Parte 7 |
| `game-source.5612.1` | 5612 | KeyH | revisto, mantido |
| `game-source.5641.1` | 5641 |  crit | revisto, mantido |
| `game-source.5666.1` | 5666 | Ele sangra — e fica mais rápido. | revisto, mantido |
| `game-source.5666.2` | 5666 | Ele não vai cair quieto. | revisto, mantido |
| `game-source.5706.1` | 5706 | O sino do amanhecer. A vila acorda desconfiada. | revisto, mantido |
| `game-source.5707.1` | 5707 | O sino do meio-dia. Nem a névoa dorme. | revisto, mantido |
| `game-source.5708.1` | 5708 | O sino do entardecer. Velas nas janelas, já. | revisto, mantido |
| `game-source.5709.1` | 5709 | Meia-noite. O sino conta quem falta. | revisto, mantido |
| `game-source.5711.1` | 5711 | noite fechada | revisto, mantido |
| `game-source.5719.1` | 5719 | Amanhece sobre o vale. As entidades recuam um passo. | Parte 7 |
| `game-source.5720.1` | 5720 | O sol desce. A vila acende as velas. | Parte 7 |
| `game-source.5721.1` | 5721 | Noite. Fora dos sinos, é deles. | Parte 7 |
| `game-source.5810.1` | 5810 | Criança da vila | revisto, mantido |
| `game-source.5849.1` | 5849 | A Feirante | revisto, mantido |
| `game-source.5851.1` | 5851 | Aldeã | revisto, mantido |
| `game-source.5852.1` | 5852 | Aldeão | revisto, mantido |
| `game-source.5877.1` | 5877 | O sino tocou e ninguém saiu. Bom sinal. | Parte 7 |
| `game-source.5878.1` | 5878 | A benzedeira disse pra não olhar a névoa. Eu olho. Não conta. | Parte 7 |
| `game-source.5879.1` | 5879 | O que veio da lagoa ainda tá vivo. Milagre ou aviso? | Parte 7 |
| `game-source.5880.1` | 5880 | Vela acesa, porta fechada. É o que temos. | Parte 7 |
| `game-source.6061.1` | 6061 | Ninguém lembra o ano em que a névoa desceu. Na quarta manhã, a estrada que ligava a vila ao mundo simplesmente não estava mais lá. | revisto, mantido |
| `game-source.6063.1` | 6063 | Os primeiros que tentaram sair voltaram. Acordaram junto à fogueira, sem nada — e sem uma palavra sobre o que viram. | revisto, mantido |
| `game-source.6065.1` | 6065 | O padre escreveu uma única frase no livro da capela: eles não nos prendem. Eles nos devolvem. | revisto, mantido |
| `game-source.6067.1` | 6067 | Então o povo fez o que povo sem instrução faz para sobreviver: acreditou. Sinos nas cercas, símbolo gravado na porta, vela acesa em toda janela. | revisto, mantido |
| `game-source.6069.1` | 6069 | Dentro do anel de sinos, as coisas da névoa não entram. Fora dele, o mundo apodreceu: a mina, o castelo, a catedral sitiada. | revisto, mantido |
| `game-source.6071.1` | 6071 | E há os outros. Ogros nas colinas. Formas de tentáculo e olho demais nas zonas fundas. E um dragão avarento contando ouro na montanha. | revisto, mantido |
| `game-source.6073.1` | 6073 | Você não é da vila. Você acordou no fundo da lagoa, com ferro nos pulsos, água no peito e nenhuma memória de ter chegado. | revisto, mantido |
| `game-source.6075.1` | 6075 | Barathrum, os antigos chamavam o abismo onde se jogavam os condenados. O abismo não é lá fora. O abismo é aqui dentro — e ele está esperando você tentar sair. | revisto, mantido |
| `game-source.6122.1` | 6122 | Escape | revisto, mantido |
| `game-source.6122.2` | 6122 | Enter | revisto, mantido |
| `game-source.6122.3` | 6122 | Space | revisto, mantido |
| `game-source.6148.1` | 6148 | Condenado | revisto, mantido |
| `game-source.6148.2` | 6148 | zonas hostis, cripta, catedral | revisto, mantido |
| `game-source.6148.3` | 6148 | luz, costas, sino | revisto, mantido |
| `game-source.6149.1` | 6149 | Gente da vila que a névoa devolveu mudada. Têm nome, epitáfio e um caminho que repetem para sempre. | revisto, mantido |
| `game-source.6150.1` | 6150 | Ogro | revisto, mantido |
| `game-source.6150.2` | 6150 | passagens, ruínas, montanha | revisto, mantido |
| `game-source.6150.3` | 6150 | arco, funda, costas | revisto, mantido |
| `game-source.6151.1` | 6151 | Desceram das colinas quando a estrada sumiu, atraídos pelo cheiro de gente presa. | revisto, mantido |
| `game-source.6152.1` | 6152 | Ogro Maior | revisto, mantido |
| `game-source.6152.2` | 6152 | passagem guardada, masmorra | revisto, mantido |
| `game-source.6152.3` | 6152 | arco, rolamento, paciência | revisto, mantido |
| `game-source.6153.1` | 6153 | O maior dos que desceram. Esmaga o chão onde você estava — role antes. | revisto, mantido |
| `game-source.6154.1` | 6154 | O de Fora | revisto, mantido |
| `game-source.6154.2` | 6154 | zonas fundas, o Círculo Ancestral à noite | revisto, mantido |
| `game-source.6154.3` | 6154 | luz, fogo, distância | revisto, mantido |
| `game-source.6155.1` | 6155 | Formas alienígenas de tentáculo e olho demais. O povo deu nome porque sem nome era pior. | revisto, mantido |
| `game-source.6156.1` | 6156 | O Que Puxa | revisto, mantido |
| `game-source.6156.2` | 6156 | bordas do escuro | revisto, mantido |
| `game-source.6156.3` | 6156 | rolar no telegrafo, luz | revisto, mantido |
| `game-source.6157.1` | 6157 | Agarra de longe e puxa para a névoa. O anel no chão avisa: role. | revisto, mantido |
| `game-source.6158.1` | 6158 | O de Fora, Maior | revisto, mantido |
| `game-source.6158.2` | 6158 | zona profunda | revisto, mantido |
| `game-source.6158.3` | 6158 | luz, fogo, postura | revisto, mantido |
| `game-source.6159.1` | 6159 | O povo sussurra o nome dele. Alto, ele ouve. | revisto, mantido |
| `game-source.6160.1` | 6160 | Orbelkampaxis | revisto, mantido |
| `game-source.6160.2` | 6160 | covil na montanha | revisto, mantido |
| `game-source.6160.3` | 6160 | tributo, costas, rolamento | revisto, mantido |
| `game-source.6161.1` | 6161 | Dragão avarento sobre ouro e sinos fundidos. Aceita tributo uma vez. Tocar no monte é guerra. | revisto, mantido |
| `game-source.6162.1` | 6162 | Guardião da Cripta | revisto, mantido |
| `game-source.6162.2` | 6162 | cripta da capela | revisto, mantido |
| `game-source.6162.3` | 6162 | postura, parry | revisto, mantido |
| `game-source.6163.1` | 6163 | Enterraram ele com a chave do sacristão. Ele ainda guarda. | revisto, mantido |
| `game-source.6164.1` | 6164 | Capataz Cego | revisto, mantido |
| `game-source.6164.2` | 6164 | mina abandonada | revisto, mantido |
| `game-source.6164.3` | 6164 | sino, costas | revisto, mantido |
| `game-source.6165.1` | 6165 | Conta os turnos dos mineiros mortos, batendo na pedra no mesmo ritmo. | revisto, mantido |
| `game-source.6166.1` | 6166 | O Carcereiro-Mor | revisto, mantido |
| `game-source.6166.2` | 6166 | masmorra do castelo | revisto, mantido |
| `game-source.6166.3` | 6166 | arco, postura | revisto, mantido |
| `game-source.6167.1` | 6167 | Tranca celas vazias há um século. A chave dele abre bocas. | revisto, mantido |
| `game-source.6168.1` | 6168 | O Bispo Oco | revisto, mantido |
| `game-source.6168.2` | 6168 | catedral sitiada | revisto, mantido |
| `game-source.6168.3` | 6168 | luz, sino, postura | revisto, mantido |
| `game-source.6169.1` | 6169 | Esperando a congregação há cem anos. Falta um fiel. Talvez sejas tu. | revisto, mantido |
| `game-source.6170.1` | 6170 | O Rei Afogado | revisto, mantido |
| `game-source.6170.2` | 6170 | vale do rio | revisto, mantido |
| `game-source.6170.3` | 6170 | arco, margem seca | revisto, mantido |
| `game-source.6171.1` | 6171 | O vale tinha um rei. O rio tem o rei agora. | revisto, mantido |
| `game-source.6177.1` | 6177 | Bestiário:  | revisto, mantido |
| `game-source.6177.2` | 6177 |  avistado — B ( | revisto, mantido |
| `game-source.6188.1` | 6188 |  unknown | revisto, mantido |
| `game-source.6191.1` | 6191 | Algo se move na névoa. Ainda sem nome no seu livro. | revisto, mantido |
| `game-source.6193.1` | 6193 |  · dano  | revisto, mantido |
| `game-source.6193.2` | 6193 |  · derrotado ✓ | revisto, mantido |
| `game-source.6199.1` | 6199 | KeyB | revisto, mantido |
| `game-source.6201.1` | 6201 | KeyB | revisto, mantido |
| `game-source.6206.1` | 6206 | A névoa que fechou o vale | revisto, mantido |
| `game-source.6206.2` | 6206 | Na quarta manhã a estrada não estava mais lá. Não havia muro nem desmoronamento — só névoa parada, como se respirasse, e vultos altos demais para serem homens. | revisto, mantido |
| `game-source.6207.1` | 6207 | Eles nos devolvem | revisto, mantido |
| `game-source.6207.2` | 6207 | Quem tenta sair acorda junto à fogueira, sem roupa de viagem, sem comida, sem ferramenta. E sem uma palavra sobre o que viu. | revisto, mantido |
| `game-source.6208.1` | 6208 | O pacto dos sinos | revisto, mantido |
| `game-source.6208.2` | 6208 | A primeira benzedeira mandou fundir sinos pequenos: nas cercas, nas portas, no pescoço das crianças. Dentro do anel, eles não entram. Ou parecem não entrar — para quem tem medo, é a mesma coisa. | revisto, mantido |
| `game-source.6209.1` | 6209 | Casa apagada é casa entregue | revisto, mantido |
| `game-source.6209.2` | 6209 | O que está fora conta as luzes. Por isso toda janela tem vela, toda noite, mesmo quando falta cera e sobra medo. | revisto, mantido |
| `game-source.6210.1` | 6210 | O Bispo Oco | revisto, mantido |
| `game-source.6210.2` | 6210 | A catedral foi sitiada numa noite de vento e nunca mais abriu por dentro. Dizem que o Bispo ainda está no altar, esperando uma congregação que fugiu há cem anos. | revisto, mantido |
| `game-source.6211.1` | 6211 | Orbelkampaxis, o Avarento | revisto, mantido |
| `game-source.6211.2` | 6211 | O dragão juntou ouro, sinos fundidos e o que a vila perdeu. Ele aceita tributo uma vez. Tocar no monte sem pagar é outra história. | revisto, mantido |
| `game-source.6212.1` | 6212 | Os anões da forja | revisto, mantido |
| `game-source.6212.2` | 6212 | Vieram pela mina, ficaram pela névoa. Anão não abandona forja acesa — e a vila, coitada, precisa de quem conserte o que o medo quebra. | revisto, mantido |
| `game-source.6213.1` | 6213 | Círculo Ancestral | revisto, mantido |
| `game-source.6213.2` | 6213 | O círculo de pedras é mais velho que a vila e que a névoa. A druida fala com a pedra. De dia, oferenda e rota. De noite, não é lugar de gente. | revisto, mantido |
| `game-source.6214.1` | 6214 | As batidas da mina | revisto, mantido |
| `game-source.6214.2` | 6214 | Os mineiros abandonaram a mina depois que algo bateu de volta, de dentro da pedra, no mesmo ritmo. O Capataz Cego ainda conta os turnos lá embaixo. | revisto, mantido |
| `game-source.6215.1` | 6215 | O moleiro que calou | revisto, mantido |
| `game-source.6215.2` | 6215 | Ele foi um dos primeiros a tentar sair. Voltou sem nada e nunca mais falou. A família põe um prato a mais na mesa, por costume ou por medo. | revisto, mantido |
| `game-source.6216.1` | 6216 | A filha do ferreiro | revisto, mantido |
| `game-source.6216.2` | 6216 | Ela também tentou sair. Voltou rindo. Ri até hoje quando ouve sino — um riso curto, errado, que faz a vila inteira calar. | revisto, mantido |
| `game-source.6217.1` | 6217 | A água preta | revisto, mantido |
| `game-source.6217.2` | 6217 | No inverno da névoa, a água do poço amanheceu preta por três dias. O velho bebeu no segundo. Não recomenda. | revisto, mantido |
| `game-source.6218.1` | 6218 | O castelo caiu, a guarda não | revisto, mantido |
| `game-source.6218.2` | 6218 | As muralhas ruíram, o sino caiu no pátio, mas a guarda continua de pé. Morta, mas de pé. E o Carcereiro-Mor ainda tranca celas vazias. | revisto, mantido |
| `game-source.6219.1` | 6219 | A casa onde alguém come | revisto, mantido |
| `game-source.6219.2` | 6219 | A casa ao sul está vazia faz tempo. Mas a comida some, a vela baixa e a cadeira amanhece fora do lugar. Não entra. Só deixa a comida. | revisto, mantido |
| `game-source.6225.1` | 6225 | Fragmento registrado no diário — L ( | revisto, mantido |
| `game-source.6244.1` | 6244 | KeyL | revisto, mantido |
| `game-source.6248.1` | 6248 | A Benzedeira | revisto, mantido |
| `game-source.6248.2` | 6248 | O Sineiro | revisto, mantido |
| `game-source.6248.3` | 6248 | O Velho do Poço | revisto, mantido |
| `game-source.6249.1` | 6249 | Borin, o Ferreiro | revisto, mantido |
| `game-source.6249.2` | 6249 | A Druida do Círculo Ancestral | revisto, mantido |
| `game-source.6255.1` | 6255 | A Viúva | revisto, mantido |
| `game-source.6256.1` | 6256 | Entra, estranho. Vela acesa, boca calada — mas tu pode sentar. | revisto, mantido |
| `game-source.6257.1` | 6257 | +1 curativo · +1 comida | revisto, mantido |
| `game-source.6258.1` | 6258 | Mulher do Moleiro | revisto, mantido |
| `game-source.6259.1` | 6259 | Ele não fala desde que voltou. Eu falo por dois. Senta, come alguma coisa. | revisto, mantido |
| `game-source.6260.1` | 6260 | +2 comida | revisto, mantido |
| `game-source.6261.1` | 6261 | A Filha do Ferreiro | revisto, mantido |
| `game-source.6262.1` | 6262 | Ouviu o sino? Eu ouço sempre. Hah. Desculpa. É que ele chama pelo meu nome. | revisto, mantido |
| `game-source.6263.1` | 6263 | +8 flechas | revisto, mantido |
| `game-source.6314.1` | 6314 | Abrir o baú da casa | revisto, mantido |
| `game-source.6316.1` | 6316 | Olhar a mesa posta | revisto, mantido |
| `game-source.6317.1` | 6317 | A mesa | revisto, mantido |
| `game-source.6318.1` | 6318 | Um prato a mais. A cadeira, fora do lugar. Alguém come aqui. | revisto, mantido |
| `game-source.6319.1` | 6319 | Um prato a mais, sempre. Por costume. Ou por medo. | revisto, mantido |
| `game-source.6321.1` | 6321 | Aquecer-se no fogão | revisto, mantido |
| `game-source.6323.1` | 6323 | O fogão estala. O frio recua. | revisto, mantido |
| `game-source.6324.1` | 6324 | Olhar o símbolo gravado | revisto, mantido |
| `game-source.6325.1` | 6325 | Gravado na parede | revisto, mantido |
| `game-source.6325.2` | 6325 | Um círculo e um risco. A benzedeira jura que eles contam as casas sem símbolo. | revisto, mantido |
| `game-source.6335.1` | 6335 | Falar com  | revisto, mantido |
| `game-source.6339.1` | 6339 | Escutar a casa vazia | revisto, mantido |
| `game-source.6340.1` | 6340 | A casa vazia | revisto, mantido |
| `game-source.6340.2` | 6340 | Nada. Depois, um estalo no assoalho — do outro lado do quarto. | revisto, mantido |
| `game-source.6345.1` | 6345 | Sair para a vila | revisto, mantido |
| `game-source.6355.1` | 6355 | Entrar —  | revisto, mantido |
| `game-source.6362.1` | 6362 | Ler o livro da capela | revisto, mantido |
| `game-source.6363.1` | 6363 | Ler o aviso da mina | revisto, mantido |
| `game-source.6364.1` | 6364 | Ouvir a forja | revisto, mantido |
| `game-source.6365.1` | 6365 | Tocar a pedra do Círculo Ancestral | revisto, mantido |
| `game-source.6366.1` | 6366 | Olhar para o covil | revisto, mantido |
| `game-source.6367.1` | 6367 | Ler a porta da catedral | revisto, mantido |
| `game-source.6368.1` | 6368 | Ler o brasão caído | revisto, mantido |
| `game-source.6369.1` | 6369 | Olhar o poço | revisto, mantido |
| `game-source.6371.1` | 6371 | Fragmento | revisto, mantido |
| `game-source.6415.1` | 6415 | A dor recua. | revisto, mantido |
| `game-source.6457.1` | 6457 | Errou feio —  | revisto, mantido |
| `game-source.6457.2` | 6457 | Errou —  | revisto, mantido |
| `game-source.6468.1` | 6468 | CRÍTICO!  | Parte 7 |
| `game-source.6469.1` | 6469 | A arma resvala.  | revisto, mantido |
| `game-source.6473.1` | 6473 | Pelas costas! | Parte 7 |
| `game-source.6475.1` | 6475 | FINALIZAÇÃO! | Parte 7 |
| `game-source.6480.1` | 6480 | Postura quebrada — finalize! | Parte 7 |
| `game-source.6482.1` | 6482 | Riposte! | Parte 7 |
| `game-source.6571.1` | 6571 | O sopro de Orbelkampaxis! | Parte 9 |
| `game-source.6580.1` | 6580 | Ninguém toca no meu monte! | Parte 9 |
| `game-source.6584.1` | 6584 | Orbelkampaxis inspira — saia da frente! | Parte 9 |
| `game-source.6640.1` | 6640 | Ele te puxa. | revisto, mantido |
| `game-source.6792.1` | 6792 | Força | revisto, mantido |
| `game-source.6792.2` | 6792 | dano corpo a corpo, carga | revisto, mantido |
| `game-source.6793.1` | 6793 | Percepção | revisto, mantido |
| `game-source.6793.2` | 6793 | tiro, perigo e achados | revisto, mantido |
| `game-source.6794.1` | 6794 | Resistência | revisto, mantido |
| `game-source.6794.2` | 6794 | frio, fome, sede e cansaço | revisto, mantido |
| `game-source.6795.1` | 6795 | Carisma | revisto, mantido |
| `game-source.6795.2` | 6795 | preços, confiança, diálogo | revisto, mantido |
| `game-source.6796.1` | 6796 | Inteligência | revisto, mantido |
| `game-source.6796.2` | 6796 | experiência, reparo, saber | revisto, mantido |
| `game-source.6797.1` | 6797 | Agilidade | revisto, mantido |
| `game-source.6797.2` | 6797 | defesa, rolamento, furtividade | revisto, mantido |
| `game-source.6798.1` | 6798 | Sorte | revisto, mantido |
| `game-source.6798.2` | 6798 | crítico e achados | revisto, mantido |
| `game-source.6804.1` | 6804 | Corpo a corpo | revisto, mantido |
| `game-source.6804.2` | 6804 | Tiro | revisto, mantido |
| `game-source.6804.3` | 6804 | Sobrevivência | revisto, mantido |
| `game-source.6805.1` | 6805 | Conversa | revisto, mantido |
| `game-source.6805.2` | 6805 | Ofício | revisto, mantido |
| `game-source.6805.3` | 6805 | Furtividade | revisto, mantido |
| `game-source.6806.1` | 6806 | Medicina | revisto, mantido |
| `game-source.6806.2` | 6806 | Sorteio | revisto, mantido |
| `game-source.6813.1` | 6813 | Nível  | Parte 9 |
| `game-source.6813.2` | 6813 | ! +2 pontos de atributo — tecla C. | Parte 9 |
| `game-source.6824.1` | 6824 | médio | revisto, mantido |
| `game-source.6842.1` | 6842 | percepção | revisto, mantido |
| `game-source.6842.2` | 6842 | força | revisto, mantido |
| `game-source.6844.1` | 6844 | cansaço | revisto, mantido |
| `game-source.6845.1` | 6845 | cansaço | revisto, mantido |
| `game-source.6865.1` | 6865 | achado da sorte | revisto, mantido |
| `game-source.6866.1` | 6866 | +1 comida · +1 curativo (sorte) | revisto, mantido |
| `game-source.6872.1` | 6872 | Peso  | revisto, mantido |
| `game-source.6894.1` | 6894 |  — pesado: movimento e golpe sofrem | revisto, mantido |
| `game-source.6896.1` | 6896 |  · sede  | revisto, mantido |
| `game-source.6896.2` | 6896 |  · frio  | revisto, mantido |
| `game-source.6897.1` | 6897 |  · dor  | revisto, mantido |
| `game-source.6909.1` | 6909 |  agora é  | revisto, mantido |
| `game-source.6919.1` | 6919 | KeyC | revisto, mantido |
| `game-source.6920.1` | 6920 | Escape | revisto, mantido |
| `game-source.6942.1` | 6942 | Exausto. Durma na taverna ou descanse na fogueira. | revisto, mantido |
| `game-source.6958.1` | 6958 | A névoa aperta, mas a luz segura. Continue preparado. | revisto, mantido |
| `game-source.6959.1` | 6959 | Sem luz, o frio e as coisas da névoa chegam perto. | revisto, mantido |
| `game-source.6967.1` | 6967 | Algo na névoa te alcançou. Luz, calor e descanso — ou volte. | Parte 7 |
| `game-source.6968.1` | 6968 | Vultos recuam da sua luz. Por enquanto. | revisto, mantido |
| `game-source.6983.1` | 6983 |  · carga  | revisto, mantido |
| `game-source.6984.1` | 6984 |  (pesado) | revisto, mantido |
| `game-source.7062.1` | 7062 | A Taverna do Sino Partido | revisto, mantido |
| `game-source.7062.2` | 7062 | calor, sopa e notícia | revisto, mantido |
| `game-source.7065.1` | 7065 | a praça do mercado | revisto, mantido |
| `game-source.7066.1` | 7066 | a taverna | revisto, mantido |
| `game-source.7067.1` | 7067 | a igreja | revisto, mantido |
| `game-source.7068.1` | 7068 | o cemitério do bosque | revisto, mantido |
| `game-source.7069.1` | 7069 | O Cemitério do Bosque | revisto, mantido |
| `game-source.7070.1` | 7070 | os mortos daqui tentaram sair | revisto, mantido |
| `game-source.7094.1` | 7094 | Ouvir a praça | revisto, mantido |
| `game-source.7095.1` | 7095 | A praça do mercado | revisto, mantido |
| `game-source.7096.1` | 7096 | Barracas fechadas, pano molhado, ninguém. Só o sino e os cães. | revisto, mantido |
| `game-source.7097.1` | 7097 | Preço do pão, preço da vela, quem sumiu, quem voltou. A vila inteira passa por aqui. | revisto, mantido |
| `game-source.7104.1` | 7104 | Entrar — A Taverna do Sino Partido | revisto, mantido |
| `game-source.7137.1` | 7137 | O Taverneiro | revisto, mantido |
| `game-source.7141.1` | 7141 | Caçador velho | revisto, mantido |
| `game-source.7141.2` | 7141 | A Viúva do Moleiro | revisto, mantido |
| `game-source.7142.1` | 7142 | Lenhador | revisto, mantido |
| `game-source.7147.1` | 7147 | Ouvir  | revisto, mantido |
| `game-source.7148.1` | 7148 | Na montanha, o frio mata antes do ogro. Roupa pesada ou nem vai. | revisto, mantido |
| `game-source.7149.1` | 7149 | Cemitério do bosque? Enterramos quem tentou sair. Alguns não ficaram enterrados. | revisto, mantido |
| `game-source.7150.1` | 7150 | Lago sinistro ao leste. Peixe não morde. Coisa morde. | Parte 9 |
| `game-source.7151.1` | 7151 | Sem luz na floresta, tu é comida. Com luz, tu é visita. | revisto, mantido |
| `game-source.7155.1` | 7155 | Falar com o taverneiro | revisto, mantido |
| `game-source.7156.1` | 7156 | O Taverneiro | Parte 7 |
| `game-source.7156.2` | 7156 | Sopa quente, cama no canto e notícia de graça.  | Parte 7 |
| `game-source.7157.1` | 7157 | Quem dorme aqui acorda inteiro. Quem só bebe, acorda devendo. | revisto, mantido |
| `game-source.7158.1` | 7158 | Comer sopa quente | revisto, mantido |
| `game-source.7160.1` | 7160 | Sopa custa  | revisto, mantido |
| `game-source.7160.2` | 7160 |  almas. Você tem  | revisto, mantido |
| `game-source.7165.1` | 7165 | Sopa, pão e calor. A vida volta um pouco. | revisto, mantido |
| `game-source.7166.1` | 7166 | Dormir na cama do canto | revisto, mantido |
| `game-source.7168.1` | 7168 | Cama custa  | revisto, mantido |
| `game-source.7168.2` | 7168 |  almas. Você tem  | revisto, mantido |
| `game-source.7173.1` | 7173 | Dormiu sem sonhar com a névoa. Raro. | revisto, mantido |
| `game-source.7174.1` | 7174 | Sair para a vila | revisto, mantido |
| `game-source.7198.1` | 7198 | Aqui dormem os que tentaram sair. Alguns, nem isso. | revisto, mantido |
| `game-source.7199.1` | 7199 | Rezar pelos que tentaram sair | revisto, mantido |
| `game-source.7201.1` | 7201 | O cemitério | revisto, mantido |
| `game-source.7201.2` | 7201 | Nomes gastos na pedra. Um deles, você quase reconhece. | revisto, mantido |
| `game-source.7213.1` | 7213 | Guerreiro | revisto, mantido |
| `game-source.7213.2` | 7213 | Força e Resistência. Bloqueio e postura de ferro. | revisto, mantido |
| `game-source.7215.1` | 7215 | Ladrão | revisto, mantido |
| `game-source.7215.2` | 7215 | Agilidade e Percepção. Gazua, costas e silêncio. | revisto, mantido |
| `game-source.7217.1` | 7217 | Bardo | revisto, mantido |
| `game-source.7217.2` | 7217 | Carisma. Alaúde, conversa e preço bom. | revisto, mantido |
| `game-source.7219.1` | 7219 | Bruxo | revisto, mantido |
| `game-source.7219.2` | 7219 | Inteligência. Lore, doenças e entidades sem ilusão. O povo desconfia. | revisto, mantido |
| `game-source.7221.1` | 7221 | Druida | revisto, mantido |
| `game-source.7221.2` | 7221 | Percepção e Resistência. Bosque, colheita e o Círculo Ancestral. | revisto, mantido |
| `game-source.7230.1` | 7230 | Classe:  | revisto, mantido |
| `game-source.7259.1` | 7259 |  Carma  | revisto, mantido |
| `game-source.7270.1` | 7270 | Febre da névoa | revisto, mantido |
| `game-source.7270.2` | 7270 | tremor, sede e cansaço | revisto, mantido |
| `game-source.7271.1` | 7271 | Infecção de ferimento | revisto, mantido |
| `game-source.7271.2` | 7271 | dor que não fecha, vida drenando | revisto, mantido |
| `game-source.7272.1` | 7272 | Mal do pântano | revisto, mantido |
| `game-source.7272.2` | 7272 | fome e fraqueza vindas da água parada | revisto, mantido |
| `game-source.7273.1` | 7273 | Tosse do cemitério | revisto, mantido |
| `game-source.7273.2` | 7273 | fôlego curto entre os mortos | revisto, mantido |
| `game-source.7279.1` | 7279 | Doença:  | revisto, mantido |
| `game-source.7279.2` | 7279 | . A benzedeira sabe curar. | revisto, mantido |
| `game-source.7289.1` | 7289 | Peixe do lago | revisto, mantido |
| `game-source.7290.1` | 7290 | Peixe sinistro | revisto, mantido |
| `game-source.7291.1` | 7291 | Minério de ferro | revisto, mantido |
| `game-source.7292.1` | 7292 | Gema bruta | revisto, mantido |
| `game-source.7293.1` | 7293 | Erva medicinal | revisto, mantido |
| `game-source.7294.1` | 7294 | Cogumelos | revisto, mantido |
| `game-source.7295.1` | 7295 | Frutos do bosque | revisto, mantido |
| `game-source.7296.1` | 7296 | Lenha | revisto, mantido |
| `game-source.7320.1` | 7320 | Vendeu  | revisto, mantido |
| `game-source.7320.2` | 7320 |  por  | revisto, mantido |
| `game-source.7320.3` | 7320 |  cobres. | revisto, mantido |
| `game-source.7325.1` | 7325 | Sem estoque de  | revisto, mantido |
| `game-source.7326.1` | 7326 | Custa  | revisto, mantido |
| `game-source.7326.2` | 7326 |  cobres. Você tem  | revisto, mantido |
| `game-source.7328.1` | 7328 | Comprou  | revisto, mantido |
| `game-source.7328.2` | 7328 |  por  | revisto, mantido |
| `game-source.7328.3` | 7328 |  cobres. | revisto, mantido |
| `game-source.7334.1` | 7334 |  cobres ·  | revisto, mantido |
| `game-source.7334.2` | 7334 |  almas · carga  | revisto, mantido |
| `game-source.7338.1` | 7338 | kg · você tem  | revisto, mantido |
| `game-source.7352.1` | 7352 | Sem almas para trocar. | revisto, mantido |
| `game-source.7355.1` | 7355 | Sem cobres para trocar. | revisto, mantido |
| `game-source.7364.1` | 7364 | Quadro de preços — comerciar na praça | revisto, mantido |
| `game-source.7375.1` | 7375 | Peixe sinistro! Olho demais, preço alto no mercado. | Parte 9 |
| `game-source.7376.1` | 7376 | Peixe do lago. Vende na praça ou come. | revisto, mantido |
| `game-source.7379.1` | 7379 | Escapou. O lago ri em silêncio. | revisto, mantido |
| `game-source.7383.1` | 7383 | Linha na água… espera a fisgada e aperta E de novo. | revisto, mantido |
| `game-source.7385.1` | 7385 | FISGOU! E agora! | Parte 9 |
| `game-source.7387.1` | 7387 | Demorou. O peixe levou a isca e a dignidade. | Parte 9 |
| `game-source.7390.1` | 7390 | Pescar no lago sinistro | revisto, mantido |
| `game-source.7391.1` | 7391 | Pescar no rio do vale | revisto, mantido |
| `game-source.7394.1` | 7394 | Respire. O corpo cobra. | revisto, mantido |
| `game-source.7399.1` | 7399 | Gema bruta na pedra! Vale cobres de verdade. | Parte 9 |
| `game-source.7400.1` | 7400 | +1 minério de ferro. Pesa. | revisto, mantido |
| `game-source.7410.1` | 7410 | +1 cogumelos do bosque. | revisto, mantido |
| `game-source.7411.1` | 7411 | +1 frutos do bosque. | revisto, mantido |
| `game-source.7414.1` | 7414 | +1 lenha. Pesada, mas o inverno paga. | revisto, mantido |
| `game-source.7416.1` | 7416 | Minerar na boca da mina | revisto, mantido |
| `game-source.7417.1` | 7417 | Minerar na montanha | revisto, mantido |
| `game-source.7418.1` | 7418 | Colher ervas na plantação | revisto, mantido |
| `game-source.7419.1` | 7419 | Colher no bosque morto | revisto, mantido |
| `game-source.7420.1` | 7420 | Colher na floresta densa | revisto, mantido |
| `game-source.7421.1` | 7421 | Cortar lenha | revisto, mantido |
| `game-source.7428.1` | 7428 | O Coveiro | revisto, mantido |
| `game-source.7429.1` | 7429 | O Pescador | revisto, mantido |
| `game-source.7430.1` | 7430 | Padre Anselmo | revisto, mantido |
| `game-source.7431.1` | 7431 | Falar com o coveiro | revisto, mantido |
| `game-source.7432.1` | 7432 | O Coveiro | revisto, mantido |
| `game-source.7433.1` | 7433 | Tu cheira a problema. Cova rasa pra gente assim, ouve bem. | Parte 9 |
| `game-source.7434.1` | 7434 | Enterro quem tentou sair. Cobro dos vivos, que os mortos já pagaram. | revisto, mantido |
| `game-source.7436.1` | 7436 | Falar com o pescador | revisto, mantido |
| `game-source.7437.1` | 7437 | O Pescador | revisto, mantido |
| `game-source.7437.2` | 7437 | Peixe sinistro paga bem na praça. Mas se ele olhar de volta, solta. | revisto, mantido |
| `game-source.7439.1` | 7439 | O pescador comprou seu peixe por 14 cobres. | revisto, mantido |
| `game-source.7441.1` | 7441 | Falar com o padre | revisto, mantido |
| `game-source.7442.1` | 7442 | Padre Anselmo | revisto, mantido |
| `game-source.7443.1` | 7443 | A vila fala bem de ti. Isso aqui é raro como sol. | revisto, mantido |
| `game-source.7444.1` | 7444 | Confessa, filho. A névoa escuta, mas eu escuto primeiro. | revisto, mantido |
| `game-source.7446.1` | 7446 | Doar 30 cobres à igreja | revisto, mantido |
| `game-source.7447.1` | 7447 | Sem 30 cobres para doar. | revisto, mantido |
| `game-source.7448.1` | 7448 | Doação feita. | revisto, mantido |
| `game-source.7451.1` | 7451 | Benzedeira: tratar doença / comprar curativo | revisto, mantido |
| `game-source.7455.1` | 7455 | Tratamento custa  | revisto, mantido |
| `game-source.7455.2` | 7455 |  cobres. Você tem  | revisto, mantido |
| `game-source.7460.1` | 7460 | A Benzedeira | revisto, mantido |
| `game-source.7460.2` | 7460 | Era  | revisto, mantido |
| `game-source.7460.3` | 7460 | . Chá amargo, reza curta, cama. Não volta pra água parada. | revisto, mantido |
| `game-source.7463.1` | 7463 | Comprou curativos da benzedeira: +2 curativo, +1 erva (25 cobres). | revisto, mantido |
| `game-source.7464.1` | 7464 | Curativo custa 25 cobres. Você tem  | revisto, mantido |
| `game-source.7480.1` | 7480 | Os anões forjaram coisa nova. Estoque renovado na forja. | revisto, mantido |
| `game-source.7483.1` | 7483 | Estoque dos anões ferreiros | revisto, mantido |
| `game-source.7489.1` | 7489 | Borin, o ferreiro | revisto, mantido |
| `game-source.7489.2` | 7489 | Estoque de hoje:  | revisto, mantido |
| `game-source.7490.1` | 7490 | . Amanhã a forja muda de ideia. (Compre pelo número no diálogo da forja.) | revisto, mantido |
| `game-source.7500.1` | 7500 | praça do mercado | revisto, mantido |
| `game-source.7500.2` | 7500 | poço | revisto, mantido |
| `game-source.7501.1` | 7501 | lago sinistro | revisto, mantido |
| `game-source.7501.2` | 7501 | Círculo Ancestral | revisto, mantido |
| `game-source.7501.3` | 7501 | campos do sul | revisto, mantido |
| `game-source.7511.1` | 7511 | O Comerciante da Névoa | revisto, mantido |
| `game-source.7516.1` | 7516 | EVENTO: o Comerciante da Névoa chegou —  | revisto, mantido |
| `game-source.7516.2` | 7516 | . Fica até amanhã. | revisto, mantido |
| `game-source.7517.1` | 7517 | A vila inteira | revisto, mantido |
| `game-source.7517.2` | 7517 | Ouviu o sino? Ele veio. O da névoa. Corre antes que suma. | revisto, mantido |
| `game-source.7523.1` | 7523 | O Comerciante da Névoa sumiu. A praça volta ao preço de sempre. | revisto, mantido |
| `game-source.7526.1` | 7526 | Comerciante da Névoa | revisto, mantido |
| `game-source.7529.1` | 7529 | O Comerciante da Névoa | revisto, mantido |
| `game-source.7529.2` | 7529 | Vendi tudo. A névoa me chama de volta. | revisto, mantido |
| `game-source.7530.1` | 7530 | O Comerciante da Névoa | revisto, mantido |
| `game-source.7530.2` | 7530 | Tenho  | revisto, mantido |
| `game-source.7530.3` | 7530 |  por  | revisto, mantido |
| `game-source.7531.1` | 7531 |  almas. Item que não devia existir aqui. Por isso vale. | revisto, mantido |
| `game-source.7534.1` | 7534 | Faltam almas. Ele sorri com dentes demais. | revisto, mantido |
| `game-source.7539.1` | 7539 | Sua Cabana | revisto, mantido |
| `game-source.7539.2` | 7539 | o único teto que é seu | revisto, mantido |
| `game-source.7541.1` | 7541 | sua cabana | revisto, mantido |
| `game-source.7544.1` | 7544 | Entrar — Sua Cabana | revisto, mantido |
| `game-source.7567.1` | 7567 | Dormir na sua cama | revisto, mantido |
| `game-source.7570.1` | 7570 | Sonho ruim: a vila inteira de costas, e o sino sem badalo. | revisto, mantido |
| `game-source.7571.1` | 7571 | Dormiu no seu teto. A névoa ficou lá fora. | revisto, mantido |
| `game-source.7573.1` | 7573 | Cozinhar no fogãozinho | revisto, mantido |
| `game-source.7576.1` | 7576 | Comida quente, casa sua. Quase paz. | revisto, mantido |
| `game-source.7577.1` | 7577 | Sem comida. Mercado, plantação ou lago. | revisto, mantido |
| `game-source.7578.1` | 7578 | Baú de itens (guardar / retirar) | revisto, mantido |
| `game-source.7579.1` | 7579 | Sair para a vila | revisto, mantido |
| `game-source.7586.1` | 7586 | Comida | revisto, mantido |
| `game-source.7586.2` | 7586 | Água | revisto, mantido |
| `game-source.7586.3` | 7586 | Curativo | revisto, mantido |
| `game-source.7586.4` | 7586 | Erva | revisto, mantido |
| `game-source.7586.5` | 7586 | Flechas | revisto, mantido |
| `game-source.7586.6` | 7586 | Virotes | revisto, mantido |
| `game-source.7586.7` | 7586 | Pedras | revisto, mantido |
| `game-source.7589.1` | 7589 |  · baú  | revisto, mantido |
| `game-source.7594.1` | 7594 |  · baú  | revisto, mantido |
| `game-source.7617.1` | 7617 | Gear guardado no baú. Ombros leves. | revisto, mantido |
| `game-source.7621.1` | 7621 | Gear retirado do baú. | revisto, mantido |
| `game-source.7635.1` | 7635 | Furtividade | revisto, mantido |
| `game-source.7644.1` | 7644 | Arrombar a porta (noite) | revisto, mantido |
| `game-source.7645.1` | 7645 | De dia, porta aberta e olho aberto. Arrombar é coisa da noite. | revisto, mantido |
| `game-source.7648.1` | 7648 | Gazua e silêncio ( | revisto, mantido |
| `game-source.7648.2` | 7648 | ). A porta cede sem acordar ninguém. | revisto, mantido |
| `game-source.7652.1` | 7652 | . A vila ainda não sabe. | revisto, mantido |
| `game-source.7655.1` | 7655 | Barulho! Vizinhos acordaram. | Parte 9 |
| `game-source.7657.1` | 7657 | A vila | revisto, mantido |
| `game-source.7657.2` | 7657 | LADRÃO! Pega o estranho! O sino! Toca o sino! | revisto, mantido |
| `game-source.7664.1` | 7664 | Milícia da Vila | revisto, mantido |
| `game-source.7670.1` | 7670 | Masmorra da Montanha | revisto, mantido |
| `game-source.7670.2` | 7670 | aqui esperam os servidos ao dragão | revisto, mantido |
| `game-source.7683.1` | 7683 | Nomes riscados na pedra. Todos servidos. Um riscou fundo demais: fugiu. | revisto, mantido |
| `game-source.7684.1` | 7684 | Procurar saída na pedra solta | revisto, mantido |
| `game-source.7687.1` | 7687 | A pedra cede | revisto, mantido |
| `game-source.7687.2` | 7687 | Um vão de esgoto, frio e escuro. Sobreviver é o preço da fuga. | revisto, mantido |
| `game-source.7692.1` | 7692 | Escapou pela montanha, sem equipamento e gelando. O baú ficou para trás. | revisto, mantido |
| `game-source.7693.1` | 7693 | Fugitivo do ritual. | revisto, mantido |
| `game-source.7694.1` | 7694 | A pedra não cede ( | revisto, mantido |
| `game-source.7694.2` | 7694 | ). Tente de novo — ou espere o ritual. | revisto, mantido |
| `game-source.7696.1` | 7696 | Baú do equipamento confiscado | revisto, mantido |
| `game-source.7697.1` | 7697 | Vazio. Seu equipamento já foi levado. | revisto, mantido |
| `game-source.7703.1` | 7703 | Equipamento recuperado. Agora saia daqui. | revisto, mantido |
| `game-source.7704.1` | 7704 | Subornar o guarda (200 cobres) | revisto, mantido |
| `game-source.7705.1` | 7705 | O guarda cospe. 200 cobres ou nada. | revisto, mantido |
| `game-source.7708.1` | 7708 | O guarda olhou para o outro lado. A montanha fez o resto. | revisto, mantido |
| `game-source.7719.1` | 7719 | Crime hediondo:  | revisto, mantido |
| `game-source.7719.2` | 7719 |  está morto. | revisto, mantido |
| `game-source.7721.1` | 7721 | O julgamento | revisto, mantido |
| `game-source.7721.2` | 7721 | "Matou um dos nossos. A montanha decide. O dragão recebe."  | revisto, mantido |
| `game-source.7722.1` | 7722 | Dois dias até o ritual. Sem equipamento. Sem apelo. | revisto, mantido |
| `game-source.7734.1` | 7734 | um aldeão | revisto, mantido |
| `game-source.7735.1` | 7735 | Ninguém viu. A névoa viu. | revisto, mantido |
| `game-source.7754.1` | 7754 |  passou. O corpo venceu desta vez. | revisto, mantido |
| `game-source.7758.1` | 7758 | O ritual | revisto, mantido |
| `game-source.7758.2` | 7758 | Correntes, sino e cheiro de ouro. Orbelkampaxis abre um olho. | revisto, mantido |
| `game-source.7760.1` | 7760 | Servido ao dragão, sem equipamento. Negocie, fuja ou lute em desvantagem. | revisto, mantido |
| `game-source.7761.1` | 7761 | O ritual aconteceu. | revisto, mantido |
| `game-source.7762.1` | 7762 | Ritual em  | revisto, mantido |
| `game-source.7762.2` | 7762 |  dia(s). Fuja ou apodreça. | revisto, mantido |
| `game-source.7790.1` | 7790 | A milícia da vila veio atrás de você. | revisto, mantido |
| `game-source.7794.1` | 7794 | Alaúde na taverna: +3 cobres e um olhar de respeito. | revisto, mantido |
| `game-source.7827.1` | 7827 | Carne crua | revisto, mantido |
| `game-source.7827.2` | 7827 | Carne assada | revisto, mantido |
| `game-source.7827.3` | 7827 | Sopa de peixe e cogumelo | revisto, mantido |
| `game-source.7828.1` | 7828 | Remédio da benzedeira | revisto, mantido |
| `game-source.7828.2` | 7828 | Armadilha de caça | revisto, mantido |
| `game-source.7828.3` | 7828 | Ração de viagem | revisto, mantido |
| `game-source.7828.4` | 7828 | Pelo de caça | revisto, mantido |
| `game-source.7836.1` | 7836 | frio que morde, lenha cara, colheita magra | revisto, mantido |
| `game-source.7838.1` | 7838 | lama, água alta, peixe subindo o rio | revisto, mantido |
| `game-source.7840.1` | 7840 | plantação cheia, preço baixo, povo menos hostil | revisto, mantido |
| `game-source.7842.1` | 7842 | estação das cinzas | revisto, mantido |
| `game-source.7842.2` | 7842 | névoa espessa, corvos, doença no ar | revisto, mantido |
| `game-source.7861.1` | 7861 | Estação de  | revisto, mantido |
| `game-source.7863.1` | 7863 | Inverno: a terra guarda o que tem. Colheita magra. | revisto, mantido |
| `game-source.7905.1` | 7905 | Trabalho feito | revisto, mantido |
| `game-source.7905.2` | 7905 |  cobres) | revisto, mantido |
| `game-source.7906.1` | 7906 |  (carma  | revisto, mantido |
| `game-source.7909.1` | 7909 | O Taverneiro | revisto, mantido |
| `game-source.7910.1` | 7910 | A lareira da taverna come lenha que nem o dragão come sino. Traz 3 lenhas e eu pago — ou ajuda de graça e a vila fica sabendo. | Parte 9 |
| `game-source.7912.1` | 7912 | Leve 3 lenhas ao taverneiro. | revisto, mantido |
| `game-source.7913.1` | 7913 | Cobrar 90 cobres | revisto, mantido |
| `game-source.7913.2` | 7913 | Lenha empilhada, lareira viva. O taverneiro paga sem sorrir. | revisto, mantido |
| `game-source.7914.1` | 7914 | Ajudar de graça | revisto, mantido |
| `game-source.7914.2` | 7914 | Sopa de graça por uma semana, e seu nome dito com respeito. +2 comida. | revisto, mantido |
| `game-source.7915.1` | 7915 | Lobo rondou a porta ontem. Matou o cão do lenhador. Mata 2 lobos nos campos e a taverna dorme. | Parte 9 |
| `game-source.7916.1` | 7916 | Mate 2 lobos ( | revisto, mantido |
| `game-source.7917.1` | 7917 | Cobrar 160 cobres | revisto, mantido |
| `game-source.7917.2` | 7917 | Pele de lobo na parede da taverna. O povo brinda ao seu nome. | revisto, mantido |
| `game-source.7918.1` | 7918 | Pedir a cama de graça | revisto, mantido |
| `game-source.7918.2` | 7918 | Cama do canto é sua quando quiser. E o povo lembra quem matou o lobo. | revisto, mantido |
| `game-source.7919.1` | 7919 | Padre Anselmo | revisto, mantido |
| `game-source.7922.1` | 7922 | Leve 2 ervas medicinais ao padre. | revisto, mantido |
| `game-source.7923.1` | 7923 | Entregar sem cobrar | revisto, mantido |
| `game-source.7923.2` | 7923 | O padre reza seu nome baixinho. A névoa ouve. Ela sempre ouve. | revisto, mantido |
| `game-source.7924.1` | 7924 | Cobrar 70 cobres | revisto, mantido |
| `game-source.7924.2` | 7924 | Ele paga com a caixinha da igreja. Sem olhar nos seus olhos. | revisto, mantido |
| `game-source.7925.1` | 7925 | Funeral sem cogumelo na sopa é funeral duas vezes. Traz 3 cogumelos pra família do moleiro. | Parte 9 |
| `game-source.7927.1` | 7927 | Leve 3 cogumelos ao padre. | revisto, mantido |
| `game-source.7928.1` | 7928 | Ficar pro funeral | revisto, mantido |
| `game-source.7928.2` | 7928 | Você ficou até a última pá de terra. A viúva apertou sua mão. | revisto, mantido |
| `game-source.7929.1` | 7929 | Só entregar e ir | revisto, mantido |
| `game-source.7929.2` | 7929 | Entregou e foi. Ninguém julgou. Quase ninguém. | revisto, mantido |
| `game-source.7930.1` | 7930 | O Coveiro | revisto, mantido |
| `game-source.7931.1` | 7931 | Condenado anda no bosque e eu enterro o que sobra. Mata 3 deles e minhas costas agradecem. | revisto, mantido |
| `game-source.7932.1` | 7932 | Mate 3 condenados. | revisto, mantido |
| `game-source.7933.1` | 7933 | Cobrar 140 cobres | revisto, mantido |
| `game-source.7933.2` | 7933 | O coveiro conta as covas que não precisou abrir. Paga contente. | revisto, mantido |
| `game-source.7934.1` | 7934 | Pedir uma cova reservada | revisto, mantido |
| `game-source.7934.2` | 7934 | \"A melhor, longe da névoa.\" Ele marca com uma pedra. Estranho conforto. | revisto, mantido |
| `game-source.7935.1` | 7935 | Pira dos sem-nome precisa de 2 lenhas. Queimar é o único enterro que eles não desenterram. | revisto, mantido |
| `game-source.7937.1` | 7937 | Leve 2 lenhas ao coveiro. | revisto, mantido |
| `game-source.7938.1` | 7938 | Ajudar a queimar | revisto, mantido |
| `game-source.7938.2` | 7938 | Fumaça subiu reta, sem vento. Bom sinal, diz ele. Quase nunca acontece. | revisto, mantido |
| `game-source.7939.1` | 7939 | Só entregar | revisto, mantido |
| `game-source.7939.2` | 7939 | Lenha entregue. Ele não pergunta de onde veio. Você não conta. | revisto, mantido |
| `game-source.7940.1` | 7940 | O Pescador | revisto, mantido |
| `game-source.7941.1` | 7941 | Minhas mãos tremem e a linha escapa. Pesca 3 peixes pra mim que eu pago melhor que a praça. | Parte 9 |
| `game-source.7943.1` | 7943 | Pesque 3 peixes e leve ao pescador. | revisto, mantido |
| `game-source.7944.1` | 7944 | Vender por 110 cobres | revisto, mantido |
| `game-source.7944.2` | 7944 | Ele pesa cada um com a mão e paga sem discutir. | revisto, mantido |
| `game-source.7945.1` | 7945 | Trocar por lição de pesca | revisto, mantido |
| `game-source.7945.2` | 7945 | Ele ensina o tempo da fisgada. Suas mãos aprendem o que as dele esqueceram. | revisto, mantido |
| `game-source.7946.1` | 7946 | Peixe sinistro. Um só. Quero olhar no olho dele antes de morrer — ou vender pra quem paga o dobro. | revisto, mantido |
| `game-source.7948.1` | 7948 | Pesque 1 peixe sinistro. | revisto, mantido |
| `game-source.7949.1` | 7949 | Vender por 220 cobres | revisto, mantido |
| `game-source.7949.2` | 7949 | Ele olha o peixe. O peixe olha de volta. Ele paga e cala. | revisto, mantido |
| `game-source.7950.1` | 7950 | Soltar no lago juntos | revisto, mantido |
| `game-source.7950.2` | 7950 | Vocês soltam o bicho. O lago fica quieto por um dia inteiro. A vila nota. | revisto, mantido |
| `game-source.7951.1` | 7951 | A Benzedeira | revisto, mantido |
| `game-source.7952.1` | 7952 | Doença não espera estação. Traz 3 ervas medicinais e eu faço remédio pra quem não tem cobre. | revisto, mantido |
| `game-source.7954.1` | 7954 | Leve 3 ervas medicinais à benzedeira. | revisto, mantido |
| `game-source.7955.1` | 7955 | Ajudar de graça | revisto, mantido |
| `game-source.7955.2` | 7955 | Ela guarda um frasco pra você. \"Pra quando a névoa te pegar.\" +1 remédio. | revisto, mantido |
| `game-source.7956.1` | 7956 | Cobrar 95 cobres | revisto, mantido |
| `game-source.7956.2` | 7956 | Ela paga. E anota seu nome num papel que ela não mostra pra ninguém. | revisto, mantido |
| `game-source.7957.1` | 7957 | Agora remédio pronto: faz 1 na receita (X) e traz. Quero ver se tua mão presta pra curar, não só pra bater. | revisto, mantido |
| `game-source.7959.1` | 7959 | Faça 1 remédio (tecla X) e leve à benzedeira. | revisto, mantido |
| `game-source.7960.1` | 7960 | Aprender com ela | revisto, mantido |
| `game-source.7960.2` | 7960 | Chá amargo, reza curta, mão firme. +3 curativos e um respeito novo. | revisto, mantido |
| `game-source.7961.1` | 7961 | Cobrar pelo frasco | revisto, mantido |
| `game-source.7961.2` | 7961 | Ela cheira, prova uma gota, aprova. Paga como quem compra silêncio. | revisto, mantido |
| `game-source.7962.1` | 7962 | A Druida do Círculo Ancestral | revisto, mantido |
| `game-source.7963.1` | 7963 | A pedra pede fruto, não ouro. Traz 3 frutos do bosque e o círculo te reconhece. | revisto, mantido |
| `game-source.7965.1` | 7965 | Leve 3 frutos do bosque à druida. | revisto, mantido |
| `game-source.7966.1` | 7966 | Ofertar ao círculo | revisto, mantido |
| `game-source.7966.2` | 7966 | A pedra aceita. O frio vai te poupar por um tempo. | revisto, mantido |
| `game-source.7967.1` | 7967 | Trocar por ervas | revisto, mantido |
| `game-source.7967.2` | 7967 | Ela troca sem pesar. A pedra não liga pra comércio. +4 ervas. | revisto, mantido |
| `game-source.7968.1` | 7968 | Um dos de tentáculo ronda o círculo de noite. Mata 1 e o Círculo Ancestral volta a ser só pedra e vento. | revisto, mantido |
| `game-source.7969.1` | 7969 | Mate 1 tentacular. | revisto, mantido |
| `game-source.7970.1` | 7970 | Pedir a bênção da pedra | revisto, mantido |
| `game-source.7970.2` | 7970 | Mão na pedra fria, corpo quente de novo. O círculo te guarda. | revisto, mantido |
| `game-source.7971.1` | 7971 | Cobrar em cobres | revisto, mantido |
| `game-source.7971.2` | 7971 | Ela paga com moedas velhas demais. Aceitáveis na praça. Estranhas na mão. | revisto, mantido |
| `game-source.7972.1` | 7972 | Borin, o Ferreiro | revisto, mantido |
| `game-source.7973.1` | 7973 | Forja com fome de minério. Traz 3 minérios de ferro e eu pago em cobre ou em fio, tu escolhe. | revisto, mantido |
| `game-source.7975.1` | 7975 | Leve 3 minérios a Borin. | revisto, mantido |
| `game-source.7976.1` | 7976 | Cobrar 150 cobres | revisto, mantido |
| `game-source.7976.2` | 7976 | Minério bom. Ele bate o martelo duas vezes: aprovado. | revisto, mantido |
| `game-source.7977.1` | 7977 | Reparo completo grátis | revisto, mantido |
| `game-source.7977.2` | 7977 | Aço de volta ao fio, sem cobrar alma. Anão lembra de quem ajuda. | revisto, mantido |
| `game-source.7978.1` | 7978 | Gema bruta. Uma. Minha sobrinha casa na estação que vem e eu não vou de mão vazia. | Parte 9 |
| `game-source.7980.1` | 7980 | Leve 1 gema bruta a Borin. | revisto, mantido |
| `game-source.7981.1` | 7981 | Vender por 260 cobres | revisto, mantido |
| `game-source.7981.2` | 7981 | Ele segura a gema contra a luz da forja. Sorri. Anão sorrindo é evento. | revisto, mantido |
| `game-source.7982.1` | 7982 | Dar de presente | revisto, mantido |
| `game-source.7982.2` | 7982 | \"Presente? De estranho?\" Ele aceita. A forja inteira fica sabendo. | revisto, mantido |
| `game-source.7987.1` | 7987 | Você já fez o que podia por mim. A vila lembra. Eu também. | revisto, mantido |
| `game-source.7990.1` | 7990 |   Objetivo:  | revisto, mantido |
| `game-source.7991.1` | 7991 | Aceitar o trabalho | revisto, mantido |
| `game-source.7991.2` | 7991 | Trabalho:  | revisto, mantido |
| `game-source.7992.1` | 7992 | Agora não | revisto, mantido |
| `game-source.7995.1` | 7995 |   Você trouxe o que ele pediu. Como quer fechar? | revisto, mantido |
| `game-source.8000.1` | 8000 | Trabalho —  | revisto, mantido |
| `game-source.8007.1` | 8007 |  · Trabalhos:  | revisto, mantido |
| `game-source.8045.1` | 8045 | Cervo do vale | revisto, mantido |
| `game-source.8046.1` | 8046 | Coelho da névoa | revisto, mantido |
| `game-source.8047.1` | 8047 | Javali do bosque | revisto, mantido |
| `game-source.8048.1` | 8048 | Lobo faminto | revisto, mantido |
| `game-source.8082.1` | 8082 | Afogado do Rio | revisto, mantido |
| `game-source.8084.1` | 8084 | Mineiro Oco | revisto, mantido |
| `game-source.8086.1` | 8086 | Cão da Névoa | revisto, mantido |
| `game-source.8089.1` | 8089 | Raiz Viva | revisto, mantido |
| `game-source.8095.1` | 8095 | Mangual de guerra | revisto, mantido |
| `game-source.8096.1` | 8096 | Corrente e bola de ferro: ignora escudo, morde em arco. | revisto, mantido |
| `game-source.8097.1` | 8097 | Alabarda da milícia | revisto, mantido |
| `game-source.8098.1` | 8098 | Lança e machado num cabo só. Alcance de respeito. | revisto, mantido |
| `game-source.8099.1` | 8099 | Facão do caçador | revisto, mantido |
| `game-source.8100.1` | 8100 | Feito pra mato e pra bicho. Rápido, honesto. | revisto, mantido |
| `game-source.8108.1` | 8108 | Estocada final! | Parte 9 |
| `game-source.8119.1` | 8119 | Carne assada | revisto, mantido |
| `game-source.8120.1` | 8120 | 1 carne crua + 1 lenha. Fome cheia, frio recua. | revisto, mantido |
| `game-source.8121.1` | 8121 | Sopa de peixe e cogumelo | revisto, mantido |
| `game-source.8122.1` | 8122 | 1 peixe + 1 cogumelos. Cura, aquece, hidrata. | revisto, mantido |
| `game-source.8123.1` | 8123 | Remédio da benzedeira | revisto, mantido |
| `game-source.8124.1` | 8124 | 2 ervas. Cura doença sem pagar a benzedeira. | revisto, mantido |
| `game-source.8125.1` | 8125 | Ração de viagem | revisto, mantido |
| `game-source.8126.1` | 8126 | 1 comida + 1 frutos. Leve, dura, mata a fome longe. | revisto, mantido |
| `game-source.8127.1` | 8127 | Armadilha de caça | revisto, mantido |
| `game-source.8128.1` | 8128 | 2 lenhas + 1 pedra. Arme com Z e espere o bicho. | revisto, mantido |
| `game-source.8139.1` | 8139 | Falta ingrediente pra  | revisto, mantido |
| `game-source.8146.1` | 8146 | Fez:  | revisto, mantido |
| `game-source.8146.2` | 8146 | . Sobrevivência é ofício. | revisto, mantido |
| `game-source.8152.1` | 8152 |  · carga  | revisto, mantido |
| `game-source.8155.1` | 8155 |  · você tem  | revisto, mantido |
| `game-source.8180.1` | 8180 | OFÍCIO | revisto, mantido |
| `game-source.8187.1` | 8187 | Sopa quente. O corpo lembra que está vivo. | revisto, mantido |
| `game-source.8191.1` | 8191 | Carne assada, gordura e sal. Caçador come assim. | revisto, mantido |
| `game-source.8194.1` | 8194 | Ração de viagem. Sem gosto, sem fome. | revisto, mantido |
| `game-source.8198.1` | 8198 | Carne crua. A barriga cobra depois. | revisto, mantido |
| `game-source.8199.1` | 8199 | Nada assado no kit. Receitas na tecla X. | revisto, mantido |
| `game-source.8202.1` | 8202 | Sem remédio. Faça com 2 ervas (X) ou pague a benzedeira. | revisto, mantido |
| `game-source.8206.1` | 8206 | Remédio amargo:  | revisto, mantido |
| `game-source.8206.2` | 8206 |  foi embora. | revisto, mantido |
| `game-source.8209.1` | 8209 | Remédio preventivo. Dor recua. | revisto, mantido |
| `game-source.8214.1` | 8214 | Armadilha só ao ar livre. | revisto, mantido |
| `game-source.8215.1` | 8215 | Sem armadilha. Faça uma com 2 lenhas e 1 pedra (X). | revisto, mantido |
| `game-source.8225.1` | 8225 | Armadilha armada. Agora some daqui — bicho sente gente. | revisto, mantido |
| `game-source.8229.1` | 8229 | Acampamento só ao ar livre. | revisto, mantido |
| `game-source.8231.1` | 8231 | Seu acampamento já está aqui. E na fogueira dele. | revisto, mantido |
| `game-source.8232.1` | 8232 | Acampamento pede 2 lenhas. Corte ou compre. | revisto, mantido |
| `game-source.8235.1` | 8235 | Acampamento montado: fogo, lona e um lugar pra cair. E descansa. | revisto, mantido |
| `game-source.8254.1` | 8254 | Descansar no acampamento | revisto, mantido |
| `game-source.8261.1` | 8261 | Você acorda com o fogo baixo — e olhos na névoa. Emboscada! | Parte 7 |
| `game-source.8264.1` | 8264 | Dormiu sob a lona, fogo aceso. A névoa respeitou, desta vez. | Parte 7 |
| `game-source.8269.1` | 8269 | KeyX | revisto, mantido |
| `game-source.8270.1` | 8270 | Escape | revisto, mantido |
| `game-source.8271.1` | 8271 | Digit5 | revisto, mantido |
| `game-source.8272.1` | 8272 | Digit6 | revisto, mantido |
| `game-source.8273.1` | 8273 | KeyZ | revisto, mantido |
| `game-source.8274.1` | 8274 | KeyV | revisto, mantido |
| `game-source.8284.1` | 8284 | A vila | Parte 3 e Parte 7 (eventos da vila) |
| `game-source.8284.2` | 8284 | O sino tocou. Sozinho. Todo mundo parou. Ninguém contou as badaladas em voz alta. | Parte 3 e Parte 7 (eventos da vila) |
| `game-source.8287.1` | 8287 | Neblina espessa desce sobre o vale. Luz vira lei. | Parte 3 e Parte 7 (eventos da vila) |
| `game-source.8291.1` | 8291 | A praça | Parte 3 e Parte 7 (eventos da vila) |
| `game-source.8291.2` | 8291 | Caravana de fora chegou pela estrada velha! Estoque cheio e preço caindo na praça — só até amanhã. | Parte 3 e Parte 7 (eventos da vila) |
| `game-source.8294.1` | 8294 | A vila | Parte 3 e Parte 7 (eventos da vila) |
| `game-source.8294.2` | 8294 | Funeral no cemitério do bosque. Quem aparece, a vila lembra. Quem não aparece, também. | Parte 3 e Parte 7 (eventos da vila) |
| `game-source.8299.1` | 8299 | Lobo faminto entrou na vila! O povo corre pras portas. | Parte 3 e Parte 7 (eventos da vila) |
| `game-source.8301.1` | 8301 | Corvos sobem do bosque de uma vez. Depois, nada. Pior que barulho. | Parte 3 e Parte 7 (eventos da vila) |
| `game-source.8305.1` | 8305 | Participar do funeral | Parte 3 e Parte 7 (eventos da vila) |
| `game-source.8307.1` | 8307 | Só lápides e vento. O funeral já foi. | Parte 3 e Parte 7 (eventos da vila) |
| `game-source.8308.1` | 8308 | Você ficou até a última pá de terra. | Parte 3 e Parte 7 (eventos da vila) |
| `game-source.8310.1` | 8310 | O Coveiro | Parte 3 e Parte 7 (eventos da vila) |
| `game-source.8310.2` | 8310 | Tu vieste. Poucos vêm. A vila anota isso num lugar que não é papel. | Parte 3 e Parte 7 (eventos da vila) |
| `game-source.8320.1` | 8320 |  respira fundo. O ritmo muda. | Parte 7 |
| `game-source.8322.1` | 8322 |  entra em fúria — fase final! | Parte 7 |
| `game-source.8327.1` | 8327 | Servo do chefe | revisto, mantido |
| `game-source.8329.1` | 8329 | Não caio sozinho. Nunca caí. | revisto, mantido |
| `game-source.8343.1` | 8343 | A estação virou | revisto, mantido |
| `game-source.8343.2` | 8343 | Começa a estação de  | revisto, mantido |
| `game-source.8368.1` | 8368 | A armadilha pegou:  | revisto, mantido |
| `game-source.8371.1` | 8371 | Armadilha recuperável. Pegou de volta. | revisto, mantido |
| `game-source.8421.1` | 8421 | A estação virou | revisto, mantido |
| `game-source.8421.2` | 8421 | Começa a estação de  | revisto, mantido |
| `game-source.8438.1` | 8438 | Fôlego | revisto, mantido |
| `game-source.8438.2` | 8438 | Frio | revisto, mantido |
| `game-source.8438.3` | 8438 | Fome | revisto, mantido |
| `game-source.8439.1` | 8439 | Sede | revisto, mantido |
| `game-source.8439.2` | 8439 | Cansaço | revisto, mantido |
| `game-source.8439.3` | 8439 | Tocha | revisto, mantido |
| `game-source.8454.1` | 8454 | #creditsPanel p:nth-of-type(2) | revisto, mantido |
| `game-source.8457.1` | 8457 | Som de gravações reais CC0 (Freesound, creditado no README).  | revisto, mantido |
| `game-source.8458.1` | 8458 | Fontes Cinzel e Alegreya (OFL). Nenhum feitiço foi usado — só crença, medo e superstição. | revisto, mantido |
| `game-source.8459.1` | 8459 | #howPanel ul | revisto, mantido |
| `game-source.8471.1` | 8471 | sair da taverna | revisto, mantido |
| `game-source.8478.1` | 8478 | a taverna | revisto, mantido |
| `game-source.8494.1` | 8494 |  major | revisto, mantido |
| `game-source.8518.1` | 8518 | translateX(-50%) scale( | revisto, mantido |
| `game-source.8530.1` | 8530 | dentro ·  | revisto, mantido |
| `game-source.8629.1` | 8629 |  — a sorte empurrou | revisto, mantido |
| `game-source.8633.1` | 8633 | )*0.07+ (hasSkill( | revisto, mantido |
| `game-source.8634.1` | 8634 | O corpo resistiu:  | revisto, mantido |
| `game-source.8634.2` | 8634 |  não pegou. | revisto, mantido |
| `game-source.8638.1` | 8638 | Combate | revisto, mantido |
| `game-source.8639.1` | 8639 | Fio Honesto | revisto, mantido |
| `game-source.8639.2` | 8639 | +1 para acertar corpo a corpo. | revisto, mantido |
| `game-source.8640.1` | 8640 | Postura de Ferro | revisto, mantido |
| `game-source.8640.2` | 8640 | Bloqueio gasta menos fôlego. | revisto, mantido |
| `game-source.8641.1` | 8641 | Sangue Frio | revisto, mantido |
| `game-source.8641.2` | 8641 | Crítico fere mais fundo. | revisto, mantido |
| `game-source.8642.1` | 8642 | Lenda da Vila | revisto, mantido |
| `game-source.8642.2` | 8642 | Dano corpo a corpo maior. | revisto, mantido |
| `game-source.8643.1` | 8643 | Sobrevivência | revisto, mantido |
| `game-source.8644.1` | 8644 | Pele Grossa | revisto, mantido |
| `game-source.8644.2` | 8644 | O frio morde menos. | revisto, mantido |
| `game-source.8645.1` | 8645 | Barriga de Pedra | revisto, mantido |
| `game-source.8645.2` | 8645 | Fome e sede descem devagar. | revisto, mantido |
| `game-source.8646.1` | 8646 | Corpo Fechado | revisto, mantido |
| `game-source.8646.2` | 8646 | Doença pega menos. | revisto, mantido |
| `game-source.8647.1` | 8647 | Sono de Lobo | revisto, mantido |
| `game-source.8647.2` | 8647 | Cansaço recupera andando. | revisto, mantido |
| `game-source.8648.1` | 8648 | Social | revisto, mantido |
| `game-source.8649.1` | 8649 | Língua Macia | revisto, mantido |
| `game-source.8649.2` | 8649 | Testes sociais mais fáceis. | revisto, mantido |
| `game-source.8650.1` | 8650 | Olho de Preço | revisto, mantido |
| `game-source.8650.2` | 8650 | Preços melhores na praça. | revisto, mantido |
| `game-source.8651.1` | 8651 | Nome Limpo | revisto, mantido |
| `game-source.8651.2` | 8651 | Carma positivo pesa mais. | revisto, mantido |
| `game-source.8652.1` | 8652 | Voz de Sino | revisto, mantido |
| `game-source.8652.2` | 8652 | Apaziguar quase sempre funciona. | revisto, mantido |
| `game-source.8653.1` | 8653 | Ofício | revisto, mantido |
| `game-source.8654.1` | 8654 | Mão Firme | revisto, mantido |
| `game-source.8654.2` | 8654 | Coleta rende mais. | revisto, mantido |
| `game-source.8655.1` | 8655 | Reparo Fino | revisto, mantido |
| `game-source.8655.2` | 8655 | Reparar custa menos almas. | revisto, mantido |
| `game-source.8656.1` | 8656 | Receita da Benzedeira | revisto, mantido |
| `game-source.8656.2` | 8656 | Remédio e sopa rendem dobro às vezes. | revisto, mantido |
| `game-source.8657.1` | 8657 | Mestre de Forja | revisto, mantido |
| `game-source.8657.2` | 8657 | Armas gastam menos durabilidade. | revisto, mantido |
| `game-source.8658.1` | 8658 | Furtividade | revisto, mantido |
| `game-source.8659.1` | 8659 | Passo Leve | revisto, mantido |
| `game-source.8659.2` | 8659 | Inimigos percebem mais tarde. | revisto, mantido |
| `game-source.8660.1` | 8660 | Sombra do Bosque | revisto, mantido |
| `game-source.8660.2` | 8660 | Escondido em mata e plantação. | revisto, mantido |
| `game-source.8661.1` | 8661 | Faca nas Costas | revisto, mantido |
| `game-source.8661.2` | 8661 | Ataque pelas costas fere mais. | revisto, mantido |
| `game-source.8662.1` | 8662 | Fantasma | revisto, mantido |
| `game-source.8662.2` | 8662 | Rolamento mais barato e longo. | revisto, mantido |
| `game-source.8674.1` | 8674 | Ponto de skill — tecla K. | revisto, mantido |
| `game-source.8684.1` | 8684 | nível  | revisto, mantido |
| `game-source.8684.2` | 8684 |  · pontos para gastar:  | revisto, mantido |
| `game-source.8689.1` | 8689 | custa  | revisto, mantido |
| `game-source.8694.1` | 8694 | Aprendeu:  | revisto, mantido |
| `game-source.8704.1` | 8704 | KeyK | revisto, mantido |
| `game-source.8705.1` | 8705 | Escape | revisto, mantido |
| `game-source.8733.1` | 8733 | [Carisma]  | revisto, mantido |
| `game-source.8737.1` | 8737 | Já conversamos disso hoje. Amanhã, quem sabe. | revisto, mantido |
| `game-source.8741.1` | 8741 |  — falhou. | revisto, mantido |
| `game-source.8744.1` | 8744 | “Tá bom. Por você, eu acredito. Não me faz arrepender.” | revisto, mantido |
| `game-source.8745.1` | 8745 | “Palavra bonita não enche panela, estranho.” | revisto, mantido |
| `game-source.8748.1` | 8748 | “Pra você, preço de gente da vila. Hoje e amanhã.” | revisto, mantido |
| `game-source.8749.1` | 8749 | “Preço é preço. A névoa não dá desconto.” | revisto, mantido |
| `game-source.8754.1` | 8754 | “Você já sabe tudo que eu sei. Toma uns cobres e cala.” (+15 cobres) | revisto, mantido |
| `game-source.8756.1` | 8756 | “Olha o respeito, que a taverna inteira tá vendo.” | revisto, mantido |
| `game-source.8757.1` | 8757 | “Quem pergunta demais some. Já vi acontecer.” | revisto, mantido |
| `game-source.8761.1` | 8761 | “Calma… calma. Ele não é dos de fora. Baixa a ferramenta.” | revisto, mantido |
| `game-source.8762.1` | 8762 | “Não chega perto! A gente sabe o que você fez!” | revisto, mantido |
| `game-source.8765.1` | 8765 | “Tá, tá! Pega os cobres e sai da minha frente.” (+25 cobres) | revisto, mantido |
| `game-source.8767.1` | 8767 | “Ameaça? Aqui todo mundo já tá condenado, estranho.” | revisto, mantido |
| `game-source.8771.1` | 8771 | [Carisma] Persuadir | revisto, mantido |
| `game-source.8771.2` | 8771 | [Carisma] Negociar preço | revisto, mantido |
| `game-source.8772.1` | 8772 | [Carisma] Pedir informação | revisto, mantido |
| `game-source.8772.2` | 8772 | [Carisma] Apaziguar | revisto, mantido |
| `game-source.8773.1` | 8773 | [Carisma] Intimidar | revisto, mantido |
| `game-source.8774.1` | 8774 | [Carisma] Seduzir informação | revisto, mantido |
| `game-source.8781.1` | 8781 | #dlgTreeChoices .dlgChoice | revisto, mantido |
| `game-source.8797.1` | 8797 | cansaço | revisto, mantido |
| `game-source.8822.1` | 8822 |  · estado  | revisto, mantido |
| `game-source.8831.1` | 8831 | Sem penalidade. O corpo ainda obedece. | revisto, mantido |
| `game-source.8832.1` | 8832 | sem nome | revisto, mantido |
| `game-source.8833.1` | 8833 |  · porte  | revisto, mantido |
| `game-source.8834.1` | 8834 |  · altura  | revisto, mantido |
| `game-source.8842.1` | 8842 | O que a benzedeira não conta | revisto, mantido |
| `game-source.8843.1` | 8843 | “Eu já benzi gente que voltou sem nome. O sino não espanta eles, menino. O sino lembra a gente de ficar. Quem esquece, sai.” | revisto, mantido |
| `game-source.8845.1` | 8845 | O badalo que falta | revisto, mantido |
| `game-source.8846.1` | 8846 | “Sem badalo, o sino é só ferro pendurado. Com badalo, é a vila dizendo: aqui dentro, não. Eu durmo mal desde que ele sumiu.” | revisto, mantido |
| `game-source.8848.1` | 8848 | A água preta, de novo | revisto, mantido |
| `game-source.8849.1` | 8849 | “Bebi no segundo dia. No terceiro, ouvi meu nome vindo do fundo. Não era eco. Eco não sabe nome.” | revisto, mantido |
| `game-source.8851.1` | 8851 | Respeito de anão | revisto, mantido |
| `game-source.8852.1` | 8852 | “Tu ajuda a vila sem cobrar tudo. Anão nota. Quando precisar de fio de verdade, vem. Eu faço preço de família.” | revisto, mantido |
| `game-source.8854.1` | 8854 | Língua da pedra | revisto, mantido |
| `game-source.8855.1` | 8855 | “Tu também ouve, não ouve? A pedra conta as estações. A névoa conta a gente. Fica do lado da pedra.” | revisto, mantido |
| `game-source.8857.1` | 8857 | O ferreiro que fala | revisto, mantido |
| `game-source.8858.1` | 8858 | “Eu bato ferro pra não pensar. Pensar aqui dentro é perigoso: a névoa escuta pensamento alto.” | revisto, mantido |
| `game-source.8872.1` | 8872 | [Carisma  | revisto, mantido |
| `game-source.8873.1` | 8873 | [Carma  | revisto, mantido |
| `game-source.8874.1` | 8874 | [Classe:  | revisto, mantido |
| `game-source.8876.1` | 8876 |  fail | revisto, mantido |
| `game-source.8878.1` | 8878 | Fechado | revisto, mantido |
| `game-source.8878.2` | 8878 | Falta  | revisto, mantido |
| `game-source.8879.1` | 8879 | nome limpo | revisto, mantido |
| `game-source.8879.2` | 8879 | ser  | revisto, mantido |
| `game-source.8880.1` | 8880 |  para abrir esta conversa. | revisto, mantido |
| `game-source.8883.1` | 8883 | Guardar isso. | revisto, mantido |
| `game-source.8899.1` | 8899 | Nome | revisto, mantido |
| `game-source.8900.1` | 8900 | Sexo | revisto, mantido |
| `game-source.8900.2` | 8900 | Masculino | revisto, mantido |
| `game-source.8900.3` | 8900 | Feminino | revisto, mantido |
| `game-source.8901.1` | 8901 | Altura | revisto, mantido |
| `game-source.8901.2` | 8901 | Baixo | revisto, mantido |
| `game-source.8901.3` | 8901 | Normal | revisto, mantido |
| `game-source.8901.4` | 8901 | Alto | revisto, mantido |
| `game-source.8901.5` | 8901 | Muito alto | revisto, mantido |
| `game-source.8902.1` | 8902 | Porte | revisto, mantido |
| `game-source.8902.2` | 8902 | Magro | revisto, mantido |
| `game-source.8902.3` | 8902 | Normal | revisto, mantido |
| `game-source.8902.4` | 8902 | Forte | revisto, mantido |
| `game-source.8902.5` | 8902 | Pesado | revisto, mantido |
| `game-source.8903.1` | 8903 | Rosto | revisto, mantido |
| `game-source.8903.2` | 8903 | Sereno | revisto, mantido |
| `game-source.8903.3` | 8903 | Marcado | revisto, mantido |
| `game-source.8903.4` | 8903 | Feroz | revisto, mantido |
| `game-source.8903.5` | 8903 | Cicatriz | revisto, mantido |
| `game-source.8904.1` | 8904 | Cabelo | revisto, mantido |
| `game-source.8904.2` | 8904 | Longo | revisto, mantido |
| `game-source.8904.3` | 8904 | Curto | revisto, mantido |
| `game-source.8904.4` | 8904 | Trança | revisto, mantido |
| `game-source.8904.5` | 8904 | Coque | revisto, mantido |
| `game-source.8904.6` | 8904 | Moicano | revisto, mantido |
| `game-source.8904.7` | 8904 | Careca | revisto, mantido |
| `game-source.8905.1` | 8905 | Barba | revisto, mantido |
| `game-source.8905.2` | 8905 | Nenhuma | revisto, mantido |
| `game-source.8905.3` | 8905 | Curta | revisto, mantido |
| `game-source.8905.4` | 8905 | Longa | revisto, mantido |
| `game-source.8906.1` | 8906 | Pele | revisto, mantido |
| `game-source.8907.1` | 8907 | Cor do cabelo | revisto, mantido |
| `game-source.8915.1` | 8915 |  sel | revisto, mantido |
| `game-source.8918.1` | 8918 |  sel | revisto, mantido |
| `game-source.8931.1` | 8931 | SPECIAL do corpo, antes da classe. Porte e altura mexem em Força,  | revisto, mantido |
| `game-source.8993.1` | 8993 | Mangual de guerra | revisto, mantido |
| `game-source.8994.1` | 8994 | Gira antes de cair. Ignora guarda preguiçosa. | revisto, mantido |
| `game-source.8995.1` | 8995 | Alabarda da guarda | revisto, mantido |
| `game-source.8996.1` | 8996 | Estoca de longe, corta de perto. | revisto, mantido |
| `game-source.8997.1` | 8997 | Facão do caçador | revisto, mantido |
| `game-source.8998.1` | 8998 | Rápido, baixo, feito para mato e garganta. | revisto, mantido |
| `game-source.9010.1` | 9010 | muito rápida | revisto, mantido |
| `game-source.9010.2` | 9010 | rápida | revisto, mantido |
| `game-source.9010.3` | 9010 | média | revisto, mantido |
| `game-source.9015.1` | 9015 | Dano  | revisto, mantido |
| `game-source.9015.2` | 9015 |  (média  | revisto, mantido |
| `game-source.9015.3` | 9015 | ) · velocidade  | revisto, mantido |
| `game-source.9017.1` | 9017 | Alcance  | revisto, mantido |
| `game-source.9018.1` | 9018 |  · stamina  | revisto, mantido |
| `game-source.9018.2` | 9018 |  · crítico  | revisto, mantido |
| `game-source.9018.3` | 9018 |  · DPS  | revisto, mantido |
| `game-source.9019.1` | 9019 | Família  | revisto, mantido |
| `game-source.9021.1` | 9021 |  · durabilidade  | revisto, mantido |
| `game-source.9097.1` | 9097 | incendiária | revisto, mantido |
| `game-source.9106.1` | 9106 | KeyY | revisto, mantido |
| `game-source.9113.1` | 9113 | Flecha  | revisto, mantido |
| `game-source.9113.2` | 9113 | Virote  | revisto, mantido |
| `game-source.9123.1` | 9123 | Sem munição. | revisto, mantido |
| `game-source.9167.1` | 9167 | flecha  | revisto, mantido |
| `game-source.9167.2` | 9167 | virote  | revisto, mantido |
| `game-source.9168.1` | 9168 | Recuperou a munição. | revisto, mantido |
| `game-source.9337.1` | 9337 | Ninguém lembra o ano em que a névoa desceu. Na quarta manhã, a estrada não estava mais lá. Só o silêncio, parado sobre o vale como uma tampa de pedra. | revisto, mantido |
| `game-source.9339.1` | 9339 | Os primeiros que tentaram sair… voltaram. Acordaram junto à fogueira, sem nada nas mãos. E sem uma palavra sobre o que viram lá fora. | revisto, mantido |
| `game-source.9341.1` | 9341 | O padre escreveu uma única frase no livro da capela. Uma só. Eles não nos prendem. Eles nos devolvem. | revisto, mantido |
| `game-source.9343.1` | 9343 | Então o povo fez o que o medo manda: acreditou. Sinos nas cercas. Símbolo gravado na porta. Vela acesa em toda janela, toda noite, sem exceção. | revisto, mantido |
| `game-source.9345.1` | 9345 | Dentro do anel de sinos, as coisas da névoa não entram. Fora dele, o mundo apodreceu: a mina, o castelo… e a catedral sitiada. | revisto, mantido |
| `game-source.9347.1` | 9347 | E há os outros. Ogros nas colinas. Formas de tentáculo e olho demais nas zonas fundas. E um dragão avarento, contando ouro e sinos fundidos na montanha. | revisto, mantido |
| `game-source.9349.1` | 9349 | Você não é da vila. Você acordou no fundo da lagoa, com ferro nos pulsos, água no peito… e nenhuma memória de ter chegado. | revisto, mantido |
| `game-source.9351.1` | 9351 | Barathrum, os antigos chamavam o abismo onde se jogavam os condenados. O abismo não é lá fora. O abismo é aqui dentro. E ele está esperando você tentar sair. | revisto, mantido |
| `game-source.9409.1` | 9409 | A Vila dos Sinos | revisto, mantido |
| `game-source.9410.1` | 9410 | Bosque Morto e Cemitério | revisto, mantido |
| `game-source.9411.1` | 9411 | O Lago Sinistro | revisto, mantido |
| `game-source.9412.1` | 9412 | Campos e Pradarias | revisto, mantido |
| `game-source.9413.1` | 9413 | Vale do Rei Afogado | revisto, mantido |
| `game-source.9414.1` | 9414 | Montanhas Nevadas | revisto, mantido |
| `game-source.9415.1` | 9415 | Ruínas do Vale | revisto, mantido |
| `game-source.9416.1` | 9416 | Castelo em Ruínas | revisto, mantido |
| `game-source.9417.1` | 9417 | Círculo Ancestral | revisto, mantido |
| `game-source.9418.1` | 9418 | Floresta Escura | revisto, mantido |
| `game-source.9419.1` | 9419 | Taverna do Sino Partido | revisto, mantido |
| `game-source.9419.2` | 9419 | Sua Cabana | revisto, mantido |
| `game-source.9420.1` | 9420 | Cripta da Capela | revisto, mantido |
| `game-source.9420.2` | 9420 | Mina Abandonada | revisto, mantido |
| `game-source.9420.3` | 9420 | A Catedral Sitiada | revisto, mantido |
| `game-source.9421.1` | 9421 | Masmorra do Castelo | revisto, mantido |
| `game-source.9421.2` | 9421 | Prisão da Montanha | revisto, mantido |
| `game-source.9421.3` | 9421 | Casa da Vila | revisto, mantido |
| `game-source.9428.1` | 9428 | O Vale de Barathrum | revisto, mantido |
| `game-source.9613.1` | 9613 | a torre caída | revisto, mantido |
| `game-source.9614.1` | 9614 | A torre que contava a estrada | revisto, mantido |
| `game-source.9614.2` | 9614 | Da torre se via a estrada inteira. O vigia escreveu no último dia: “a névoa parou de andar. Agora ela espera.” A torre caiu para dentro, como quem se ajoelha. | revisto, mantido |
| `game-source.9616.1` | 9616 | o aqueduto quebrado | revisto, mantido |
| `game-source.9617.1` | 9617 | Água que não chega | revisto, mantido |
| `game-source.9617.2` | 9617 | O aqueduto trazia água da montanha. Hoje os arcos seguram só vento e ninhos de corvo. O povo diz que à noite ainda se ouve a água — e que é melhor não responder. | revisto, mantido |
| `game-source.9619.1` | 9619 | o mosteiro arruinado | revisto, mantido |
| `game-source.9620.1` | 9620 | Os monges do sino menor | revisto, mantido |
| `game-source.9620.2` | 9620 | Os monges tocavam um sino menor a cada hora, para lembrar a névoa de que havia gente acordada. Pararam numa noite só, todos juntos. Os sinos pequenos continuam lá, mudos. | revisto, mantido |
| `game-source.9622.1` | 9622 | a aldeia queimada | revisto, mantido |
| `game-source.9623.1` | 9623 | Casas sem vela | revisto, mantido |
| `game-source.9623.2` | 9623 | A aldeia do sul apagou as velas uma noite, por cansaço ou por fé. De manhã as casas estavam de pé e vazias, com a sopa ainda na mesa. O fogo veio depois, e ninguém sabe quem acendeu. | revisto, mantido |
| `game-source.9625.1` | 9625 | o círculo de pedras menores | revisto, mantido |
| `game-source.9626.1` | 9626 | Pedras que ouvem | revisto, mantido |
| `game-source.9626.2` | 9626 | Antes da capela havia o círculo. As pedras menores não marcam estação nenhuma — marcam nomes. Quem encosta a orelha ouve o próprio nome, dito com a voz de quem já foi devolvido. | revisto, mantido |
| `game-source.9628.1` | 9628 | a ponte partida | revisto, mantido |
| `game-source.9629.1` | 9629 | A ponte do Rei Afogado | revisto, mantido |
| `game-source.9629.2` | 9629 | A ponte caiu no meio, e o rio ficou com a outra metade. Do lado de lá, dizem, ainda há estrada. Ninguém atravessou para confirmar — a água devolve quem tenta, como a névoa. | revisto, mantido |
| `game-source.9635.1` | 9635 | a névoa fecha atrás de você | revisto, mantido |
| `game-source.9675.1` | 9675 | Examinar:  | revisto, mantido |
| `game-source.9678.1` | 9678 | Munição pesada entre as pedras. | revisto, mantido |
| `game-source.9837.1` | 9837 | italic 600  | revisto, mantido |
| `game-source.9837.2` | 9837 | px Alegreya, Georgia, serif | revisto, mantido |
| `game-source.9850.1` | 9850 | italic 13px Alegreya, Georgia, serif | revisto, mantido |
| `game-source.9852.1` | 9852 | Borin, o ferreiro | revisto, mantido |
| `game-source.9852.2` | 9852 | Padre Anselmo | revisto, mantido |
| `game-source.9861.1` | 9861 | 600 13px Cinzel, serif | revisto, mantido |
| `game-source.9882.1` | 9882 | 700 17px Cinzel, serif | revisto, mantido |
| `game-source.9886.1` | 9886 | 700 24px Cinzel, serif | revisto, mantido |
| `game-source.9887.1` | 9887 | O VALE DE BARATHRUM | revisto, mantido |
| `game-source.9888.1` | 9888 | italic 14px Alegreya, Georgia, serif | revisto, mantido |
| `game-source.9889.1` | 9889 | mapa regional — M para o vale inteiro | revisto, mantido |
| `game-source.9889.2` | 9889 | mapa do vale — M para fechar | revisto, mantido |
| `game-source.9891.1` | 9891 | M — mapa do vale | revisto, mantido |
| `game-source.9891.2` | 9891 | M — fechar | revisto, mantido |
| `game-source.9894.1` | 9894 | Falar com o guarda do portão sul | revisto, mantido |
| `game-source.9895.1` | 9895 | Guarda do portão sul | revisto, mantido |
| `game-source.9896.1` | 9896 | “Estranho não sai sem sino, sem luz e sem juízo. Ordens da benzedeira.” | revisto, mantido |
| `game-source.9897.1` | 9897 | [Carisma] Persuadir o guarda | revisto, mantido |
| `game-source.9899.1` | 9899 | guarda persuadido | revisto, mantido |
| `game-source.9900.1` | 9900 | Guarda | revisto, mantido |
| `game-source.9900.2` | 9900 | “…leva o sino pequeno. E volta antes de escurecer, ouviu?”  | revisto, mantido |
| `game-source.9902.1` | 9902 | Guarda | revisto, mantido |
| `game-source.9902.2` | 9902 | “Não. E não insiste, que eu conto os sinos em voz alta.”  | revisto, mantido |
| `game-source.9903.1` | 9903 | Perguntar do caminho | revisto, mantido |
| `game-source.9903.2` | 9903 | Guarda | revisto, mantido |
| `game-source.9904.1` | 9904 | “Sul é campo e rio. Campo tem lobo, rio tem o Rei. Escolhe teu funeral.” | revisto, mantido |
| `game-source.9905.1` | 9905 | Ir embora | revisto, mantido |
| `game-source.9908.1` | 9908 | Milícia da Vila | revisto, mantido |
| `game-source.9908.2` | 9908 | “Parado! A vila já decidiu teu destino, estranho.” | revisto, mantido |
| `game-source.9909.1` | 9909 | [Carisma] Convencer a milícia | revisto, mantido |
| `game-source.9913.1` | 9913 | milícia convencida | revisto, mantido |
| `game-source.9914.1` | 9914 | Milícia | revisto, mantido |
| `game-source.9914.2` | 9914 | “…a benzedeira que decida. Some da nossa frente.”  | revisto, mantido |
| `game-source.9916.1` | 9916 | Milícia | revisto, mantido |
| `game-source.9916.2` | 9916 | “Palavra bonita não apaga o que tu fez!”  | revisto, mantido |
| `game-source.9917.1` | 9917 | Lutar | revisto, mantido |
| `game-source.9920.1` | 9920 | Comerciante da Névoa | revisto, mantido |
| `game-source.9920.2` | 9920 | “Preço é preço, viajante. A névoa não faz desconto.” | revisto, mantido |
| `game-source.9921.1` | 9921 | [Carisma] Negociar com o comerciante | revisto, mantido |
| `game-source.9925.1` | 9925 | Comerciante da Névoa | revisto, mantido |
| `game-source.9926.1` | 9926 | “Hm. Língua de sino. Toma: desconto até amanhã e três flechas de fogo, por conta da casa.”  | revisto, mantido |
| `game-source.9928.1` | 9928 | Comerciante da Névoa | revisto, mantido |
| `game-source.9929.1` | 9929 | “Tentou. A névoa ouviu. Preço sobe para ti hoje.”  | revisto, mantido |
| `game-source.9930.1` | 9930 | Ver as mercadorias | revisto, mantido |
| `game-source.9930.2` | 9930 | Ele abre o manto: itens raros, preço de névoa. | revisto, mantido |
| `game-source.9933.1` | 9933 | Acalmar a praça | revisto, mantido |
| `game-source.9934.1` | 9934 | A praça | revisto, mantido |
| `game-source.9934.2` | 9934 | O povo murmura, conta sinos, olha para você de lado. | revisto, mantido |
| `game-source.9935.1` | 9935 | [Carisma] Acalmar a multidão | revisto, mantido |
| `game-source.9937.1` | 9937 | praça acalmada | revisto, mantido |
| `game-source.9938.1` | 9938 | A praça | revisto, mantido |
| `game-source.9938.2` | 9938 | O murmúrio baixa. Uma criança volta a brincar.  | revisto, mantido |
| `game-source.9940.1` | 9940 | A praça | revisto, mantido |
| `game-source.9940.2` | 9940 | “Ele fala igual aos de fora…” As portas se fecham.  | revisto, mantido |
| `game-source.9941.1` | 9941 | Observar em silêncio | revisto, mantido |
| `game-source.9941.2` | 9941 | A praça | revisto, mantido |
| `game-source.9942.1` | 9942 | Mercado, sino, vela. A vila inteira é um ritual de não olhar para fora. | revisto, mantido |
| `game-source.10482.1` | 10482 | O claustro contava as horas em voz baixa, para a névoa não aprender os nomes. As colunas que restam ainda contam — só que mais devagar, e errando. | revisto, mantido |
| `game-source.10504.1` | 10504 | Daqui o vale inteiro cabe num olhar: a vila, a catedral, o castelo — e o Vigia, que olhava de volta muito antes de haver vila. | revisto, mantido |
| `game-source.10588.1` | 10588 | Armadura acolchoada | revisto, mantido |
| `game-source.10588.2` | 10588 | Camadas de linho costurado. Barata, quente, honesta. | revisto, mantido |
| `game-source.10589.1` | 10589 | Couro batido | revisto, mantido |
| `game-source.10589.2` | 10589 | Couro endurecido com rebites de ferro. Assinatura de mercenário. | revisto, mantido |
| `game-source.10590.1` | 10590 | Camisa de cota de malha | revisto, mantido |
| `game-source.10590.2` | 10590 | Anéis sobre couro. Tine baixinho a cada passo. | revisto, mantido |
| `game-source.10591.1` | 10591 | Gibão de peles | revisto, mantido |
| `game-source.10591.2` | 10591 | média | revisto, mantido |
| `game-source.10591.3` | 10591 | médio | revisto, mantido |
| `game-source.10591.4` | 10591 | Peles sobrepostas de caçador do norte. Cheira a fumaça. | revisto, mantido |
| `game-source.10592.1` | 10592 | Cota de escamas | revisto, mantido |
| `game-source.10592.2` | 10592 | média | revisto, mantido |
| `game-source.10592.3` | 10592 | médio | revisto, mantido |
| `game-source.10592.4` | 10592 | Placas sobrepostas como escama de peixe de rio morto. | revisto, mantido |
| `game-source.10593.1` | 10593 | Peitoral | revisto, mantido |
| `game-source.10593.2` | 10593 | média | revisto, mantido |
| `game-source.10593.3` | 10593 | médio | revisto, mantido |
| `game-source.10593.4` | 10593 | Placa única polida no peito. Reflete a fogueira de longe. | revisto, mantido |
| `game-source.10594.1` | 10594 | Armadura de talas | revisto, mantido |
| `game-source.10594.2` | 10594 | Tiras verticais de aço sobre couro. Range ao andar. | revisto, mantido |
| `game-source.10595.1` | 10595 | Armadura de bandas | revisto, mantido |
| `game-source.10595.2` | 10595 | Faixas horizontais articuladas. Cada passo é um anúncio. | revisto, mantido |
| `game-source.10596.1` | 10596 | Meia-armadura | revisto, mantido |
| `game-source.10596.2` | 10596 | Placa no tronco e nos braços, malha no resto. Quase cavaleiro. | revisto, mantido |
| `game-source.10597.1` | 10597 | Armadura completa | revisto, mantido |
| `game-source.10597.2` | 10597 | Aço da cabeça aos pés. Reconhecível a cem passos — e audível também. | revisto, mantido |
| `game-source.10599.1` | 10599 | média | revisto, mantido |
| `game-source.10718.1` | 10718 | Broquel | revisto, mantido |
| `game-source.10719.1` | 10719 | Escudo pequeno | revisto, mantido |
| `game-source.10720.1` | 10720 | Escudo grande | revisto, mantido |
| `game-source.10721.1` | 10721 | Escudo torre | revisto, mantido |
| `game-source.10742.1` | 10742 | KeyG | revisto, mantido |
| `game-source.10748.1` | 10748 |  no braço. | revisto, mantido |
| `game-source.10795.1` | 10795 | Guarda do Portão | revisto, mantido |
| `game-source.10796.1` | 10796 | Mercenário sem Senhor | revisto, mantido |
| `game-source.10797.1` | 10797 | Viajante da Estrada Morta | revisto, mantido |
| `game-source.10798.1` | 10798 | Marta, a Feirante | revisto, mantido |
| `game-source.10834.1` | 10834 | médio | revisto, mantido |
| `game-source.10865.1` | 10865 | opacity .9s ease | revisto, mantido |
| `game-source.10866.1` | 10866 | bottom left | revisto, mantido |
| `game-source.10909.1` | 10909 | KeyU | revisto, mantido |
| `game-source.10913.1` | 10913 | HUD:  | revisto, mantido |
| `game-source.10924.1` | 10924 |  (pior) | revisto, mantido |
| `game-source.10927.1` | 10927 | Contra a vestida:  | revisto, mantido |
| `game-source.10928.1` | 10928 | proteção | revisto, mantido |
| `game-source.10929.1` | 10929 | peso kg | revisto, mantido |
| `game-source.10932.1` | 10932 | Categoria D&D:  | revisto, mantido |
| `game-source.10936.1` | 10936 | Contra a da mão:  | revisto, mantido |
| `game-source.10937.1` | 10937 | dano médio | revisto, mantido |
| `game-source.10951.1` | 10951 | Marca posta no pergaminho. | revisto, mantido |
| `game-source.10958.1` | 10958 | sua marca | revisto, mantido |
| `game-source.10967.1` | 10967 | KeyA | revisto, mantido |
| `game-source.10967.2` | 10967 | KeyD | revisto, mantido |
| `game-source.10968.1` | 10968 | KeyW | revisto, mantido |
| `game-source.10968.2` | 10968 | KeyS | revisto, mantido |
| `game-source.10975.1` | 10975 | KeyE | revisto, mantido |
| `game-source.10988.1` | 10988 | água rasa | revisto, mantido |
| `game-source.11010.1` | 11010 | tensão | revisto, mantido |
| `game-source.11010.2` | 11010 | inquietação | revisto, mantido |
| `game-source.11011.1` | 11011 | consequência | revisto, mantido |
| `game-source.11041.1` | 11041 | médio | revisto, mantido |
| `game-source.11198.1` | 11198 | M1 OPTIMIZED MASTER | Parte 9 |
| `game-source.11362.1` | 11362 | Andar para frente | revisto, mantido |
| `game-source.11362.2` | 11362 | KeyW | revisto, mantido |
| `game-source.11362.3` | 11362 | Andar para trás | revisto, mantido |
| `game-source.11362.4` | 11362 | KeyS | revisto, mantido |
| `game-source.11363.1` | 11363 | Andar para esquerda | revisto, mantido |
| `game-source.11363.2` | 11363 | KeyA | revisto, mantido |
| `game-source.11363.3` | 11363 | Andar para direita | revisto, mantido |
| `game-source.11363.4` | 11363 | KeyD | revisto, mantido |
| `game-source.11364.1` | 11364 | Correr | revisto, mantido |
| `game-source.11364.2` | 11364 | ShiftLeft | revisto, mantido |
| `game-source.11364.3` | 11364 | Rolar | revisto, mantido |
| `game-source.11364.4` | 11364 | Space | revisto, mantido |
| `game-source.11365.1` | 11365 | Golpe leve (segurar: forte) | revisto, mantido |
| `game-source.11365.2` | 11365 | KeyJ | revisto, mantido |
| `game-source.11365.3` | 11365 | Golpe forte | revisto, mantido |
| `game-source.11365.4` | 11365 | KeyK | revisto, mantido |
| `game-source.11366.1` | 11366 | Bloquear | revisto, mantido |
| `game-source.11366.2` | 11366 | KeyB | revisto, mantido |
| `game-source.11366.3` | 11366 | Aparar / escudo | revisto, mantido |
| `game-source.11366.4` | 11366 | KeyG | revisto, mantido |
| `game-source.11367.1` | 11367 | Usar / falar / descansar | revisto, mantido |
| `game-source.11367.2` | 11367 | KeyE | revisto, mantido |
| `game-source.11367.3` | 11367 | Cura | revisto, mantido |
| `game-source.11367.4` | 11367 | KeyQ | revisto, mantido |
| `game-source.11368.1` | 11368 | Trocar de arma | revisto, mantido |
| `game-source.11368.2` | 11368 | KeyR | revisto, mantido |
| `game-source.11368.3` | 11368 | Mirar (lock-on) | revisto, mantido |
| `game-source.11368.4` | 11368 | KeyF | revisto, mantido |
| `game-source.11369.1` | 11369 | Mapa | revisto, mantido |
| `game-source.11369.2` | 11369 | KeyM | revisto, mantido |
| `game-source.11369.3` | 11369 | Mochila | revisto, mantido |
| `game-source.11369.4` | 11369 | KeyI | revisto, mantido |
| `game-source.11370.1` | 11370 | Tocha | revisto, mantido |
| `game-source.11370.2` | 11370 | KeyT | revisto, mantido |
| `game-source.11370.3` | 11370 | Modo de HUD | revisto, mantido |
| `game-source.11370.4` | 11370 | KeyU | revisto, mantido |
| `game-source.11374.1` | 11374 | ShiftLeft | revisto, mantido |
| `game-source.11374.2` | 11374 | Shift | revisto, mantido |
| `game-source.11374.3` | 11374 | ShiftRight | revisto, mantido |
| `game-source.11374.4` | 11374 | Shift dir. | revisto, mantido |
| `game-source.11375.1` | 11375 | Space | revisto, mantido |
| `game-source.11375.2` | 11375 | Espaço | revisto, mantido |
| `game-source.11375.3` | 11375 | ArrowUp | revisto, mantido |
| `game-source.11376.1` | 11376 | ArrowLeft | revisto, mantido |
| `game-source.11383.1` | 11383 | Escape | revisto, mantido |
| `game-source.11450.1` | 11450 | Arraste para girar | revisto, mantido |
| `game-source.11482.1` | 11482 | #equipList .invSide | revisto, mantido |
| `game-source.11490.1` | 11490 | grande elmo | revisto, mantido |
| `game-source.11490.2` | 11490 | cabeça descoberta | revisto, mantido |
| `game-source.11497.1` | 11497 | Cabeça | revisto, mantido |
| `game-source.11498.1` | 11498 | Tronco | revisto, mantido |
| `game-source.11499.1` | 11499 | Mão direita | revisto, mantido |
| `game-source.11500.1` | 11500 | Mão esquerda | revisto, mantido |
| `game-source.11500.2` | 11500 | escudo  | revisto, mantido |
| `game-source.11501.1` | 11501 | Costas | revisto, mantido |
| `game-source.11501.2` | 11501 | tocha acesa | revisto, mantido |
| `game-source.11660.1` | 11660 | BARATHRUM — profiler (F9)  | Parte 9 |
| `game-source.11661.1` | 11661 | fps médio  | revisto, mantido |
| `game-source.11661.2` | 11661 |  · 1% low  | revisto, mantido |
| `game-source.11661.3` | 11661 |  · 0,1% low  | revisto, mantido |
| `game-source.11662.1` | 11662 |  frame  | revisto, mantido |
| `game-source.11662.2` | 11662 |  ms · pior  | revisto, mantido |
| `game-source.11662.3` | 11662 |  ms · amostras  | revisto, mantido |
| `game-source.11663.1` | 11663 |  interno  | revisto, mantido |
| `game-source.11664.1` | 11664 |  draw calls  | revisto, mantido |
| `game-source.11664.2` | 11664 |  · triângulos  | revisto, mantido |
| `game-source.11666.1` | 11666 | sem amostras ainda — jogue alguns segundos | Parte 9 |

## `src/v8/10-luz.js`

| ID | Linha | Texto atual | Destino |
|---|---:|---|---|
| `10-luz.174.1` | 174 | ConeGeometry | revisto, mantido |

## `src/v8/12-ar.js`

| ID | Linha | Texto atual | Destino |
|---|---:|---|---|
| `12-ar.51.1` | 51 | O vale aberto | revisto, mantido |
| `12-ar.51.2` | 51 | O mundo que sobrou. | revisto, mantido |
| `12-ar.52.1` | 52 | Vila e anel de sinos | revisto, mantido |
| `12-ar.52.2` | 52 | Segurança emprestada. Calor humano cercado. | revisto, mantido |
| `12-ar.53.1` | 53 | Bosque antigo | revisto, mantido |
| `12-ar.53.2` | 53 | Território alheio. A natureza não negocia. | revisto, mantido |
| `12-ar.54.1` | 54 | Bosque morto | revisto, mantido |
| `12-ar.54.2` | 54 | Aqui parou de crescer. | revisto, mantido |
| `12-ar.55.1` | 55 | Lago sinistro | revisto, mantido |
| `12-ar.55.2` | 55 | O que foi jogado e não voltou. | revisto, mantido |
| `12-ar.56.1` | 56 | Cemitério | revisto, mantido |
| `12-ar.56.2` | 56 | O sol respeita o muro. Um nome riscado que alguém ainda lê. | revisto, mantido |
| `12-ar.57.1` | 57 | Planície de cinza | revisto, mantido |
| `12-ar.57.2` | 57 | O mundo que não se importa. | revisto, mantido |
| `12-ar.58.1` | 58 | Campos do sul | revisto, mantido |
| `12-ar.58.2` | 58 | Alguém semeou. Ninguém colheu. | revisto, mantido |
| `12-ar.59.1` | 59 | Montanha nevada | revisto, mantido |
| `12-ar.59.2` | 59 | Altura e julgamento. | revisto, mantido |
| `12-ar.60.1` | 60 | Vale do Rei Afogado | revisto, mantido |
| `12-ar.60.2` | 60 | O reino que afundou sem morrer. | revisto, mantido |
| `12-ar.61.1` | 61 | Castelo em ruínas | revisto, mantido |
| `12-ar.61.2` | 61 | Poder que caiu e ainda cobra. | revisto, mantido |
| `12-ar.62.1` | 62 | Adro da catedral | revisto, mantido |
| `12-ar.62.2` | 62 | Céu de chumbo. A fé virou barricada. | revisto, mantido |
| `12-ar.63.1` | 63 | Círculo Ancestral | revisto, mantido |
| `12-ar.63.2` | 63 | Preço mais velho que o pacto. | revisto, mantido |
| `12-ar.64.1` | 64 | Estrada morta | revisto, mantido |
| `12-ar.64.2` | 64 | Gente que escolheu o risco. | revisto, mantido |
| `12-ar.65.1` | 65 | Encosta do covil | revisto, mantido |
| `12-ar.65.2` | 65 | O ar já foi respirado por algo maior. | revisto, mantido |
| `12-ar.66.1` | 66 | Névoa profunda | revisto, mantido |
| `12-ar.66.2` | 66 | O acordo em pessoa. | revisto, mantido |
| `12-ar.79.1` | 79 | um sino,  | revisto, mantido |

## `src/v8/15-longe.js`

| ID | Linha | Texto atual | Destino |
|---|---:|---|---|
| `15-longe.65.1` | 65 | O Abrigo da Garganta | revisto, mantido |
| `15-longe.65.2` | 65 | O Abrigo do Lenhador | revisto, mantido |
| `15-longe.65.3` | 65 | O Abrigo das Redes | revisto, mantido |

## `src/v8/20-territorio.js`

| ID | Linha | Texto atual | Destino |
|---|---:|---|---|
| `20-territorio.31.1` | 31 | BoxGeometry | revisto, mantido |
| `20-territorio.34.1` | 34 | PlaneGeometry | revisto, mantido |
| `20-territorio.34.2` | 34 | CircleGeometry | revisto, mantido |
| `20-territorio.35.1` | 35 | CylinderGeometry | revisto, mantido |
| `20-territorio.302.1` | 302 | CylinderGeometry | revisto, mantido |
| `20-territorio.303.1` | 303 | CylinderGeometry | revisto, mantido |
| `20-territorio.307.1` | 307 | ConeGeometry | revisto, mantido |
| `20-territorio.311.1` | 311 | CylinderGeometry | revisto, mantido |
| `20-territorio.317.1` | 317 | CylinderGeometry | revisto, mantido |
| `20-territorio.319.1` | 319 | SphereGeometry | revisto, mantido |
| `20-territorio.319.2` | 319 | CylinderGeometry | revisto, mantido |
| `20-territorio.333.1` | 333 | ConeGeometry | revisto, mantido |
| `20-territorio.334.1` | 334 | ConeGeometry | revisto, mantido |
| `20-territorio.340.1` | 340 | ConeGeometry | revisto, mantido |
| `20-territorio.357.1` | 357 | ConeGeometry | revisto, mantido |
| `20-territorio.362.1` | 362 | ConeGeometry | revisto, mantido |
| `20-territorio.363.1` | 363 | ConeGeometry | revisto, mantido |
| `20-territorio.364.1` | 364 | ConeGeometry | revisto, mantido |
| `20-territorio.375.1` | 375 | DodecahedronGeometry | revisto, mantido |
| `20-territorio.385.1` | 385 | CircleGeometry | revisto, mantido |
| `20-territorio.386.1` | 386 | ConeGeometry | revisto, mantido |

## `src/v8/30-lotes.js`

| ID | Linha | Texto atual | Destino |
|---|---:|---|---|
| `30-lotes.91.1` | 91 | Group | revisto, mantido |
| `30-lotes.93.1` | 93 | Group | revisto, mantido |

## `src/v8/35-elenco.js`

| ID | Linha | Texto atual | Destino |
|---|---:|---|---|
| `35-elenco.9.1` | 9 | Dona Quitéria | Parte 5, ficha vila.quiteria |
| `35-elenco.9.2` | 9 | a Benzedeira | Parte 5, ficha vila.quiteria |
| `35-elenco.9.3` | 9 | a mulher do capuz, junto à capela | Parte 5, ficha vila.quiteria |
| `35-elenco.9.4` | 9 | casebre atrás da capela | Parte 5, ficha vila.quiteria |
| `35-elenco.9.5` | 9 | ensinou tudo o que podia e calou o resto | Parte 5, ficha vila.quiteria |
| `35-elenco.9.6` | 9 | neta de criação | Parte 5, ficha vila.quiteria |
| `35-elenco.9.7` | 9 | Fala baixo para que a outra coisa não ouça. Nunca diz o nome da névoa. | Parte 5, ficha vila.quiteria |
| `35-elenco.9.8` | 9 | Enterrou dois maridos e batizou meia vila. Foi ela quem deixou o lume aceso no píer. | Parte 5, ficha vila.quiteria |
| `35-elenco.10.1` | 10 | Acordou, então. Os outros não acordavam com essa cara. | Parte 5, ficha vila.quiteria |
| `35-elenco.10.2` | 10 | Vela acesa, boca calada. É assim que a gente dura. | Parte 5, ficha vila.quiteria |
| `35-elenco.10.3` | 10 | Conta os sinos. Se der um a mais, não é nosso. | Parte 5, ficha vila.quiteria |
| `35-elenco.10.4` | 10 | Erva amarga cura. Conselho amargo, às vezes. | Parte 5, ficha vila.quiteria |
| `35-elenco.10.5` | 10 | De noite eu só benzo quem já está dentro. | Parte 5, ficha vila.quiteria |
| `35-elenco.10.6` | 10 | Esse frio não é de tempo. É de gente faltando. | Parte 5, ficha vila.quiteria |
| `35-elenco.10.7` | 10 | Você não é o primeiro que saiu daquela água. É o sétimo. Os outros seis tinham a sua voz. | Parte 5, ficha vila.quiteria |
| `35-elenco.10.8` | 10 | Minha irmã tocava o sino antes do Elias. Um dia tocou pelo lado de fora. | Parte 5, ficha vila.quiteria |
| `35-elenco.10.9` | 10 | Ela voltou ontem, em sonho, e pediu desculpa. Leva isto. Era dela. | Parte 5, ficha vila.quiteria |
| `35-elenco.11.1` | 11 | Elias Badalo | Parte 5, ficha vila.elias |
| `35-elenco.11.2` | 11 | o Sineiro | Parte 5, ficha vila.elias |
| `35-elenco.11.3` | 11 | o homem de mãos grossas, ao pé do sino | Parte 5, ficha vila.elias |
| `35-elenco.11.4` | 11 | torre da capela | Parte 5, ficha vila.elias |
| `35-elenco.11.5` | 11 | ensina a contar os toques | Parte 5, ficha vila.elias |
| `35-elenco.11.6` | 11 | discutem quem manda na corda | Parte 5, ficha vila.elias |
| `35-elenco.11.7` | 11 | Um pouco surdo. Responde à pergunta anterior. | Parte 5, ficha vila.elias |
| `35-elenco.11.8` | 11 | Perdeu a filha, Beatriz, na noite em que o badalo sumiu. Toca por ela. | Parte 5, ficha vila.elias |
| `35-elenco.12.1` | 12 | Fala do lado de cá. O outro ouvido ficou na torre. | Parte 5, ficha vila.elias |
| `35-elenco.12.2` | 12 | Quando a Viúva some na nuvem, o sino tem que tocar mais alto. | Parte 5, ficha vila.elias |
| `35-elenco.12.3` | 12 | Eu toco e eles param na névoa. Por um tempo. | Parte 5, ficha vila.elias |
| `35-elenco.12.4` | 12 | Seis, doze, dezoito e o último. Se eu faltar um, corre. | Parte 5, ficha vila.elias |
| `35-elenco.12.5` | 12 | Corda nova. A velha tinha marca de mão que não era minha. | Parte 5, ficha vila.elias |
| `35-elenco.12.6` | 12 | O último é o que conta quem falta. Vai pra dentro. | Parte 5, ficha vila.elias |
| `35-elenco.12.7` | 12 | Sino frio tem voz feia. Trinca se eu bater com raiva. | Parte 5, ficha vila.elias |
| `35-elenco.12.8` | 12 | Na noite da Beatriz eu toquei treze. Contei depois. Ninguém mais contou. | Parte 5, ficha vila.elias |
| `35-elenco.12.9` | 12 | Beatriz tinha nove. Corria na frente do toque, pra chegar antes dele. | Parte 5, ficha vila.elias |
| `35-elenco.12.10` | 12 | Ouvi ela rir hoje, dentro do bronze. Não vou contar isso a ninguém. Contei a você. | Parte 5, ficha vila.elias |
| `35-elenco.13.1` | 13 | Seu Tomé | Parte 5, ficha vila.tome |
| `35-elenco.13.2` | 13 | o do Poço | Parte 5, ficha vila.tome |
| `35-elenco.13.3` | 13 | o velho de bengala, perto do poço | Parte 5, ficha vila.tome |
| `35-elenco.13.4` | 13 | quarto dos fundos da taverna | Parte 5, ficha vila.tome |
| `35-elenco.13.5` | 13 | vigia do poço | Parte 5, ficha vila.tome |
| `35-elenco.13.6` | 13 | manda nos recados dele | Parte 5, ficha vila.tome |
| `35-elenco.13.7` | 13 | Conta tudo pela metade e cobra a outra metade em companhia. | Parte 5, ficha vila.tome |
| `35-elenco.13.8` | 13 | Bebeu a água preta no segundo dia. Desde então sabe quando vai chover. | Parte 5, ficha vila.tome |
| `35-elenco.14.1` | 14 | Senta aí na pedra. Ela não morde. O poço eu não garanto. | Parte 5, ficha vila.tome |
| `35-elenco.14.2` | 14 | Neve não para no ombro do Covil. Ou a pedra é quente, ou alguém respira embaixo. | Parte 5, ficha vila.tome |
| `35-elenco.14.3` | 14 | A água já foi preta por três dias. Eu bebi no segundo. Não recomendo. | Parte 5, ficha vila.tome |
| `35-elenco.14.4` | 14 | Joguei uma moeda em 1300 e pouco. Ainda não ouvi bater. | Parte 5, ficha vila.tome |
| `35-elenco.14.5` | 14 | Gente nova anda depressa. Depois aprende. | Parte 5, ficha vila.tome |
| `35-elenco.14.6` | 14 | De noite o balde sobe sozinho. Não puxa. | Parte 5, ficha vila.tome |
| `35-elenco.14.7` | 14 | Meu joelho avisou ontem. Ninguém pergunta pro joelho. | Parte 5, ficha vila.tome |
| `35-elenco.14.8` | 14 | Tem um degrau dentro do poço. Onze palmos abaixo da água. Degrau é coisa de quem sobe. | Parte 5, ficha vila.tome |
| `35-elenco.14.9` | 14 | Meu irmão desceu atrás do balde. Eu segurei a corda até ela ficar leve. | Parte 5, ficha vila.tome |
| `35-elenco.14.10` | 14 | Larguei a corda hoje. Quarenta anos com ela na mão. Olha como treme sem peso. | Parte 5, ficha vila.tome |
| `35-elenco.15.1` | 15 | Borin | Parte 5, ficha vila.borin |
| `35-elenco.15.2` | 15 | o Ferreiro | Parte 5, ficha vila.borin |
| `35-elenco.15.3` | 15 | o anão de barba trançada, na forja | Parte 5, ficha vila.borin |
| `35-elenco.15.4` | 15 | sobrinho e mão esquerda | Parte 5, ficha vila.borin |
| `35-elenco.15.5` | 15 | Elogia reclamando. Cobra justo e faz cara de roubo. | Parte 5, ficha vila.borin |
| `35-elenco.15.6` | 15 | Veio da serra quando a mina fechou por dentro. Trouxe a bigorna nas costas. | Parte 5, ficha vila.borin |
| `35-elenco.16.1` | 16 | Mão de quem nunca segurou martelo. Tudo bem. Alguém tem que pagar. | Parte 5, ficha vila.borin |
| `35-elenco.16.2` | 16 | Ferro lembra quem bateu nele. Homem também. | Parte 5, ficha vila.borin |
| `35-elenco.16.3` | 16 | Lâmina cega mata o dono. Traz aqui antes. | Parte 5, ficha vila.borin |
| `35-elenco.16.4` | 16 | Minério da montanha canta diferente. Traz que eu te mostro. | Parte 5, ficha vila.borin |
| `35-elenco.16.5` | 16 | Fogo aceso não é convite. Fala logo. | Parte 5, ficha vila.borin |
| `35-elenco.16.6` | 16 | Na serra isso é primavera. | Parte 5, ficha vila.borin |
| `35-elenco.16.7` | 16 | A mina não fechou. Nós fechamos. Com gente dentro, dos dois lados. | Parte 5, ficha vila.borin |
| `35-elenco.16.8` | 16 | Thrain ainda conta os nomes. São quarenta e um. Eu conto com ele, baixo. | Parte 5, ficha vila.borin |
| `35-elenco.16.9` | 16 | Fiz quarenta e um pregos. Vou bater um por noite. Segura este até eu voltar. | Parte 5, ficha vila.borin |
| `35-elenco.17.1` | 17 | Dwalin | Parte 5, ficha vila.dwalin |
| `35-elenco.17.2` | 17 | o Ajudante | Parte 5, ficha vila.dwalin |
| `35-elenco.17.3` | 17 | o anão moço que carrega carvão | Parte 5, ficha vila.dwalin |
| `35-elenco.17.4` | 17 | ajudante da forja | Parte 5, ficha vila.dwalin |
| `35-elenco.17.5` | 17 | ensina escondido | Parte 5, ficha vila.dwalin |
| `35-elenco.17.6` | 17 | apostam tudo | Parte 5, ficha vila.dwalin |
| `35-elenco.17.7` | 17 | Ri antes da piada. Para de rir perto da mina. | Parte 5, ficha vila.dwalin |
| `35-elenco.17.8` | 17 | Nasceu do lado de cá. Nunca viu a serra por dentro e mente que viu. | Parte 5, ficha vila.dwalin |
| `35-elenco.18.1` | 18 | Opa! Cuidado com a brasa. E com o tio. A brasa é mais mansa. | Parte 5, ficha vila.dwalin |
| `35-elenco.18.2` | 18 | Carvão, água, carvão. Um dia eu bato. Hoje, carvão. | Parte 5, ficha vila.dwalin |
| `35-elenco.18.3` | 18 | Apostei com o Cosme que você não volta da floresta. Não leva a mal. | Parte 5, ficha vila.dwalin |
| `35-elenco.18.4` | 18 | Se o machado soltar do cabo, a culpa é do cabo. | Parte 5, ficha vila.dwalin |
| `35-elenco.18.5` | 18 | O tio ronca em anão. Dá pra aprender a língua. | Parte 5, ficha vila.dwalin |
| `35-elenco.18.6` | 18 | Fica perto da forja. É de graça até ele ver. | Parte 5, ficha vila.dwalin |
| `35-elenco.18.7` | 18 | Eu fiz uma espada sozinho. Entortou. Enterrei atrás da forja, com reza e tudo. | Parte 5, ficha vila.dwalin |
| `35-elenco.18.8` | 18 | Vou pedir pra bater hoje. Se eu não pedir, me lembra amanhã. | Parte 5, ficha vila.dwalin |
| `35-elenco.18.9` | 18 | Bati. Ficou torta. Ele olhou, pendurou na parede e não disse nada. Nada! | Parte 5, ficha vila.dwalin |
| `35-elenco.19.1` | 19 | Thrain | Parte 5, ficha vila.thrain |
| `35-elenco.19.2` | 19 | o Velho | Parte 5, ficha vila.thrain |
| `35-elenco.19.3` | 19 | o anão de barba branca, sentado | Parte 5, ficha vila.thrain |
| `35-elenco.19.4` | 19 | guarda os nomes | Parte 5, ficha vila.thrain |
| `35-elenco.19.5` | 19 | jogam dama sem tabuleiro | Parte 5, ficha vila.thrain |
| `35-elenco.19.6` | 19 | Responde em nomes de mortos quando está cansado. | Parte 5, ficha vila.thrain |
| `35-elenco.19.7` | 19 | Fechou a mina com as próprias mãos. Sabe de cor quem ficou. | Parte 5, ficha vila.thrain |
| `35-elenco.20.1` | 20 | Outro de pé. Bom. Poucos ficam. | Parte 5, ficha vila.thrain |
| `35-elenco.20.2` | 20 | Nome dito não apaga. Diz o teu de vez em quando. | Parte 5, ficha vila.thrain |
| `35-elenco.20.3` | 20 | Pedra espera. É o que ela faz melhor. | Parte 5, ficha vila.thrain |
| `35-elenco.20.4` | 20 | Meu filho bate forte demais. O ferro não fez nada. | Parte 5, ficha vila.thrain |
| `35-elenco.20.5` | 20 | Eles batem de noite. Do lado de lá. Devagar, agora. | Parte 5, ficha vila.thrain |
| `35-elenco.20.6` | 20 | Frio conserva. Pergunta pros da mina. | Parte 5, ficha vila.thrain |
| `35-elenco.20.7` | 20 | Do quarenta e dois eu não falo. Contei quarenta e um. Um saiu comigo. Não era dos nossos. | Parte 5, ficha vila.thrain |
| `35-elenco.20.8` | 20 | Balin, Dori, Nar. Três por noite, pra não gastar. | Parte 5, ficha vila.thrain |
| `35-elenco.20.9` | 20 | Hoje bateram três vezes e pararam. Bati de volta. Agora chega. | Parte 5, ficha vila.thrain |
| `35-elenco.21.1` | 21 | Ymra | Parte 5, ficha vila.ymra |
| `35-elenco.21.2` | 21 | a das Pedras | Parte 5, ficha vila.ymra |
| `35-elenco.21.3` | 21 | a mulher de manto verde, entre as pedras | Parte 5, ficha vila.ymra |
| `35-elenco.21.4` | 21 | Círculo Ancestral | Parte 5, ficha vila.ymra |
| `35-elenco.21.5` | 21 | trocam ervas sem se ver, na mesma pedra | Parte 5, ficha vila.ymra |
| `35-elenco.21.6` | 21 | sabe o que ele cobra | Parte 5, ficha vila.ymra |
| `35-elenco.21.7` | 21 | Espera o vento terminar antes de responder. | Parte 5, ficha vila.ymra |
| `35-elenco.21.8` | 21 | Nasceu na vila com outro nome. O nome está debaixo da terceira pedra. | Parte 5, ficha vila.ymra |
| `35-elenco.22.1` | 22 | O corvo disse que você vinha. Disse também outras coisas. | Parte 5, ficha vila.ymra |
| `35-elenco.22.2` | 22 | A Serra da Cinza segura a chuva. Do outro lado, só cinza. | Parte 5, ficha vila.ymra |
| `35-elenco.22.3` | 22 | As pedras contam diferente dos sinos. Uma das duas mente. | Parte 5, ficha vila.ymra |
| `35-elenco.22.4` | 22 | Colhe com a mão esquerda. A direita já fez muita coisa. | Parte 5, ficha vila.ymra |
| `35-elenco.22.5` | 22 | O lobo não é mau. É pontual. | Parte 5, ficha vila.ymra |
| `35-elenco.22.6` | 22 | Fica dentro do círculo. Fora dele, hoje, não há dentro. | Parte 5, ficha vila.ymra |
| `35-elenco.22.7` | 22 | Neve é a única honesta. Mostra por onde passaram. | Parte 5, ficha vila.ymra |
| `35-elenco.22.8` | 22 | A névoa não veio de fora. Saiu. Alguém abriu a boca no lugar errado. | Parte 5, ficha vila.ymra |
| `35-elenco.22.9` | 22 | Já fui filha do padeiro. Ele me dá bom-dia sem saber. | Parte 5, ficha vila.ymra |
| `35-elenco.22.10` | 22 | Ele soube hoje. Trouxe pão até aqui. Estava quente ainda. | Parte 5, ficha vila.ymra |
| `35-elenco.23.1` | 23 | Nuno Curtume | Parte 5, ficha vila.nuno |
| `35-elenco.23.2` | 23 | o Cheiroso | Parte 5, ficha vila.nuno |
| `35-elenco.23.3` | 23 | o homem que cheira a couro molhado | Parte 5, ficha vila.nuno |
| `35-elenco.23.4` | 23 | curtume, a oeste | Parte 5, ficha vila.nuno |
| `35-elenco.23.5` | 23 | curtidor e caçador | Parte 5, ficha vila.nuno |
| `35-elenco.23.6` | 23 | compra pele e acusa lobo de menos | Parte 5, ficha vila.nuno |
| `35-elenco.23.7` | 23 | aprendeu a atirar com ele | Parte 5, ficha vila.nuno |
| `35-elenco.23.8` | 23 | Seco. Elogia bicho, não gente. | Parte 5, ficha vila.nuno |
| `35-elenco.23.9` | 23 | Caçou com Firmino até o dia do urso. Voltou com o urso e sem o irmão. | Parte 5, ficha vila.nuno |
| `35-elenco.24.1` | 24 | Não respira fundo e a gente se entende. | Parte 5, ficha vila.nuno |
| `35-elenco.24.2` | 24 | Um golpe só, no pescoço. Pele furada é pano de chão. | Parte 5, ficha vila.nuno |
| `35-elenco.24.3` | 24 | Vento nas costas é bicho na frente rindo. | Parte 5, ficha vila.nuno |
| `35-elenco.24.4` | 24 | Urso ferido não foge. Lembra disso. | Parte 5, ficha vila.nuno |
| `35-elenco.24.5` | 24 | Guardei as peles. De noite vem coisa cheirar. | Parte 5, ficha vila.nuno |
| `35-elenco.24.6` | 24 | Tempo bom pra pele. Ruim pro resto. | Parte 5, ficha vila.nuno |
| `35-elenco.24.7` | 24 | Meu irmão não morreu do urso. Morreu do meu tiro. O urso só estava lá. | Parte 5, ficha vila.nuno |
| `35-elenco.24.8` | 24 | O Firmino sabe. Nunca disse. Também nunca mais caçou comigo. | Parte 5, ficha vila.nuno |
| `35-elenco.24.9` | 24 | Fui à taverna e falei em voz alta. Ele pagou a cerveja. Só isso. | Parte 5, ficha vila.nuno |
| `35-elenco.25.1` | 25 | Mestra Iria | Parte 5, ficha vila.iria |
| `35-elenco.25.2` | 25 | a Parteira | Parte 5, ficha vila.iria |
| `35-elenco.25.3` | 25 | a mulher de avental manchado | Parte 5, ficha vila.iria |
| `35-elenco.25.4` | 25 | casa do lado leste | Parte 5, ficha vila.iria |
| `35-elenco.25.5` | 25 | parteira e cirurgiã | Parte 5, ficha vila.iria |
| `35-elenco.25.6` | 25 | fez o parto de ninguém falar | Parte 5, ficha vila.iria |
| `35-elenco.25.7` | 25 | Olha a ferida antes do rosto. | Parte 5, ficha vila.iria |
| `35-elenco.25.8` | 25 | Trouxe ao mundo quase toda criança da vila. Uma nasceu sem sombra. Ela anotou. | Parte 5, ficha vila.iria |
| `35-elenco.26.1` | 26 | Está mancando da esquerda. Senta. | Parte 5, ficha vila.iria |
| `35-elenco.26.2` | 26 | Pano fervido. Duas vezes. Reza depois, se sobrar tempo. | Parte 5, ficha vila.iria |
| `35-elenco.26.3` | 26 | Água parada mata mais que espada. | Parte 5, ficha vila.iria |
| `35-elenco.26.4` | 26 | Dorme de lado se levou pancada na cabeça. | Parte 5, ficha vila.iria |
| `35-elenco.26.5` | 26 | Nascimento e morte não olham hora. Fala. | Parte 5, ficha vila.iria |
| `35-elenco.26.6` | 26 | Dedo branco, esfrega. Dedo preto, me chama. | Parte 5, ficha vila.iria |
| `35-elenco.26.7` | 26 | Há uma criança nesta vila que eu não ajudei a nascer. Ninguém lembra de mãe nenhuma. | Parte 5, ficha vila.iria |
| `35-elenco.26.8` | 26 | Tenho o caderno dos partos. Faltam duas folhas. A letra do corte é minha. | Parte 5, ficha vila.iria |
| `35-elenco.26.9` | 26 | Achei as folhas na caixa de Quitéria. Fizemos chá. Queimamos uma. A outra fica. | Parte 5, ficha vila.iria |
| `35-elenco.27.1` | 27 | Gaspar Mó | Parte 5, ficha vila.gaspar |
| `35-elenco.27.2` | 27 | o Calado | Parte 5, ficha vila.gaspar |
| `35-elenco.27.3` | 27 | o homem coberto de farinha que não responde | Parte 5, ficha vila.gaspar |
| `35-elenco.27.4` | 27 | casa do moleiro | Parte 5, ficha vila.gaspar |
| `35-elenco.27.5` | 27 | irmão morto, João da Mó | Parte 5, ficha vila.gaspar |
| `35-elenco.27.6` | 27 | vende a farinha, não cobra | Parte 5, ficha vila.gaspar |
| `35-elenco.27.7` | 27 | Não fala. Aponta, pesa, devolve o troco certo. | Parte 5, ficha vila.gaspar |
| `35-elenco.27.8` | 27 | Entrou na névoa atrás do irmão e voltou dez dias depois, seco, num dia de chuva. | Parte 5, ficha vila.gaspar |
| `35-elenco.28.1` | 28 | (Ele olha para a sua boca, depois para a sua. Balança a cabeça.) | Parte 5, ficha vila.gaspar |
| `35-elenco.28.2` | 28 | (Aponta a mó. Dá três voltas no ar com o dedo e para na metade da quarta.) | Parte 5, ficha vila.gaspar |
| `35-elenco.28.3` | 28 | (Pesa um punhado de farinha na mão e o devolve ao saco, grão por grão.) | Parte 5, ficha vila.gaspar |
| `35-elenco.28.4` | 28 | (Desenha um círculo no pó. Risca por cima, depressa.) | Parte 5, ficha vila.gaspar |
| `35-elenco.28.5` | 28 | (Está virado para a parede. Escuta alguma coisa dentro dela.) | Parte 5, ficha vila.gaspar |
| `35-elenco.28.6` | 28 | (Estende a mão para a chuva e conta os pingos.) | Parte 5, ficha vila.gaspar |
| `35-elenco.28.7` | 28 | Ele diz uma palavra só, com a voz de outro homem: “Desce.” Depois chora, sem som. | Parte 5, ficha vila.gaspar |
| `35-elenco.28.8` | 28 | (Escreve na farinha: J O Ã O. Sopra antes que você termine de ler.) | Parte 5, ficha vila.gaspar |
| `35-elenco.28.9` | 28 | (Pela primeira vez, abre a boca. “Pão”, ele diz. Berta deixa cair o prato.) | Parte 5, ficha vila.gaspar |
| `35-elenco.29.1` | 29 | Bento Forno-Frio | Parte 5, ficha vila.bento |
| `35-elenco.29.2` | 29 | o Padeiro | Parte 5, ficha vila.bento |
| `35-elenco.29.3` | 29 | o homem de braços queimados | Parte 5, ficha vila.bento |
| `35-elenco.29.4` | 29 | padaria, perto da praça | Parte 5, ficha vila.bento |
| `35-elenco.29.5` | 29 | filha que ele acha que morreu | Parte 5, ficha vila.bento |
| `35-elenco.29.6` | 29 | compra dele a farinha | Parte 5, ficha vila.bento |
| `35-elenco.29.7` | 29 | paga o recado em casca | Parte 5, ficha vila.bento |
| `35-elenco.29.8` | 29 | Generoso até pesar o pão. | Parte 5, ficha vila.bento |
| `35-elenco.29.9` | 29 | A filha saiu para as pedras há vinte anos. Ele ainda assa um a mais. | Parte 5, ficha vila.bento |
| `35-elenco.30.1` | 30 | Quente agora. Pedra amanhã. Escolhe. | Parte 5, ficha vila.bento |
| `35-elenco.30.2` | 30 | Acordo antes do sino. Alguém tem que acordar o sino. | Parte 5, ficha vila.bento |
| `35-elenco.30.3` | 30 | Esse a mais? É costume. Leva, se quiser. Não, deixa. | Parte 5, ficha vila.bento |
| `35-elenco.30.4` | 30 | Farinha vem curta. Dia vem comprido. | Parte 5, ficha vila.bento |
| `35-elenco.30.5` | 30 | Massa descansa de noite. Padeiro, não. | Parte 5, ficha vila.bento |
| `35-elenco.30.6` | 30 | Encosta no forno. Não fala nada e encosta. | Parte 5, ficha vila.bento |
| `35-elenco.30.7` | 30 | O pão a mais é da minha menina. Vinte anos. Os corvos engordaram. | Parte 5, ficha vila.bento |
| `35-elenco.30.8` | 30 | Sonhei que ela pedia sal. Sal! Eu disse que amanhã. | Parte 5, ficha vila.bento |
| `35-elenco.30.9` | 30 | Ela está viva. Está viva e colhe com a mão esquerda. Toma, toma dois. | Parte 5, ficha vila.bento |
| `35-elenco.31.1` | 31 | Aldonça do Malte | Parte 5, ficha vila.aldonca |
| `35-elenco.31.2` | 31 | a Cervejeira | Parte 5, ficha vila.aldonca |
| `35-elenco.31.3` | 31 | a mulher que canta baixo junto às tinas | Parte 5, ficha vila.aldonca |
| `35-elenco.31.4` | 31 | casa do sul | Parte 5, ficha vila.aldonca |
| `35-elenco.31.5` | 31 | fornece e cobra fiado | Parte 5, ficha vila.aldonca |
| `35-elenco.31.6` | 31 | namoram, dizem | Parte 5, ficha vila.aldonca |
| `35-elenco.31.7` | 31 | Canta quando mente. | Parte 5, ficha vila.aldonca |
| `35-elenco.31.8` | 31 | Herdou as tinas do pai, que se afogou numa delas. Lavou bem. | Parte 5, ficha vila.aldonca |
| `35-elenco.32.1` | 32 | Prova antes de perguntar. Pergunta antes de repetir. | Parte 5, ficha vila.aldonca |
| `35-elenco.32.2` | 32 | Cevada é gente: azeda se abafar. | Parte 5, ficha vila.aldonca |
| `35-elenco.32.3` | 32 | Meu pai dizia que cerveja não mata. Pois é. | Parte 5, ficha vila.aldonca |
| `35-elenco.32.4` | 32 | O Tobias põe água. Não fui eu que disse. | Parte 5, ficha vila.aldonca |
| `35-elenco.32.5` | 32 | Último gole é dos santos. Derrama e entra. | Parte 5, ficha vila.aldonca |
| `35-elenco.32.6` | 32 | Cerveja quente com gordura. Não faz cara, funciona. | Parte 5, ficha vila.aldonca |
| `35-elenco.32.7` | 32 | Eu tranquei a porta da adega naquela noite. Não ouvi ele chamar. Cantei por cima. | Parte 5, ficha vila.aldonca |
| `35-elenco.32.8` | 32 | Não canto mais aquela música. Reparou? | Parte 5, ficha vila.aldonca |
| `35-elenco.32.9` | 32 | Cantei inteira hoje, com a porta aberta. Ninguém chamou. | Parte 5, ficha vila.aldonca |
| `35-elenco.33.1` | 33 | Rui Lasca | Parte 5, ficha vila.rui |
| `35-elenco.33.2` | 33 | o Lenhador | Parte 5, ficha vila.rui |
| `35-elenco.33.3` | 33 | o homem de machado às costas | Parte 5, ficha vila.rui |
| `35-elenco.33.4` | 33 | cabana do sul | Parte 5, ficha vila.rui |
| `35-elenco.33.5` | 33 | Mede tudo em passos e em árvores. | Parte 5, ficha vila.rui |
| `35-elenco.33.6` | 33 | Marcou cem árvores na divisa da floresta. Na volta, havia cento e quatro marcas. | Parte 5, ficha vila.rui |
| `35-elenco.34.1` | 34 | Fala andando. Parado eu esfrio. | Parte 5, ficha vila.rui |
| `35-elenco.34.2` | 34 | Árvore velha avisa antes de cair. As da divisa, não. | Parte 5, ficha vila.rui |
| `35-elenco.34.3` | 34 | Nunca corta a que tem pano amarrado. | Parte 5, ficha vila.rui |
| `35-elenco.34.4` | 34 | Lenha verde fuma. Fumaça chama. | Parte 5, ficha vila.rui |
| `35-elenco.34.5` | 34 | De noite a floresta anda. Dois, três passos. Eu medi. | Parte 5, ficha vila.rui |
| `35-elenco.34.6` | 34 | Frio racha o tronco sozinho. Meio trabalho feito. | Parte 5, ficha vila.rui |
| `35-elenco.34.7` | 34 | As quatro marcas a mais estavam na altura de criança. | Parte 5, ficha vila.rui |
| `35-elenco.34.8` | 34 | Contei de novo. Cento e cinco. | Parte 5, ficha vila.rui |
| `35-elenco.34.9` | 34 | Apaguei todas. Queimei o machado velho. Hoje não contei, e foi bom. | Parte 5, ficha vila.rui |
| `35-elenco.35.1` | 35 | Jeremias Cajado | Parte 5, ficha vila.jeremias |
| `35-elenco.35.2` | 35 | o Pastor | Parte 5, ficha vila.jeremias |
| `35-elenco.35.3` | 35 | o homem que fala com as ovelhas | Parte 5, ficha vila.jeremias |
| `35-elenco.35.4` | 35 | curral, a oeste | Parte 5, ficha vila.jeremias |
| `35-elenco.35.5` | 35 | deixa contar as ovelhas | Parte 5, ficha vila.jeremias |
| `35-elenco.35.6` | 35 | desconfia dele | Parte 5, ficha vila.jeremias |
| `35-elenco.35.7` | 35 | Chama todo mundo por nome de ovelha, sem perceber. | Parte 5, ficha vila.jeremias |
| `35-elenco.35.8` | 35 | Perdeu onze ovelhas numa noite sem sangue. Acharam os sinos delas, em fila. | Parte 5, ficha vila.jeremias |
| `35-elenco.36.1` | 36 | Devagar, Mimosa. Você, não a outra. | Parte 5, ficha vila.jeremias |
| `35-elenco.36.2` | 36 | Leva as ovelhas até o terceiro dos Sete Irmãos. Depois do quarto, nem o lobo sobe. | Parte 5, ficha vila.jeremias |
| `35-elenco.36.3` | 36 | Ovelha olha pra onde vem. Gente olha pra onde quer. | Parte 5, ficha vila.jeremias |
| `35-elenco.36.4` | 36 | Se elas fazem roda, entra na roda. | Parte 5, ficha vila.jeremias |
| `35-elenco.36.5` | 36 | Doze. Doze. Treze. Doze. | Parte 5, ficha vila.jeremias |
| `35-elenco.36.6` | 36 | Recolhi cedo. Elas pediram. | Parte 5, ficha vila.jeremias |
| `35-elenco.36.7` | 36 | Lã molhada pesa o dobro. A minha também. | Parte 5, ficha vila.jeremias |
| `35-elenco.36.8` | 36 | Uma das ovelhas é a mais. Não sei qual. Todas me conhecem. | Parte 5, ficha vila.jeremias |
| `35-elenco.36.9` | 36 | Pus sino novo em todas. De noite, toca um que eu não pus. | Parte 5, ficha vila.jeremias |
| `35-elenco.36.10` | 36 | Tirei os sinos. Dormimos todos. Devia ter feito isso antes. | Parte 5, ficha vila.jeremias |
| `35-elenco.37.1` | 37 | Teresa do Arado | Parte 5, ficha vila.teresa |
| `35-elenco.37.2` | 37 | a Lavradora | Parte 5, ficha vila.teresa |
| `35-elenco.37.3` | 37 | a mulher de enxada, no campo leste | Parte 5, ficha vila.teresa |
| `35-elenco.37.4` | 37 | casa do nordeste | Parte 5, ficha vila.teresa |
| `35-elenco.37.5` | 37 | Prática. Reza com a mão ocupada. | Parte 5, ficha vila.teresa |
| `35-elenco.37.6` | 37 | Plantou o campo que ninguém queria. O trigo veio de costas para a estrada. | Parte 5, ficha vila.teresa |
| `35-elenco.38.1` | 38 | Se veio ajudar, ali. Se veio olhar, mais pra lá. | Parte 5, ficha vila.teresa |
| `35-elenco.38.2` | 38 | Terra boa aqui é a que ninguém cavou fundo. | Parte 5, ficha vila.teresa |
| `35-elenco.38.3` | 38 | Trigo virou pra oeste de novo. O vento não vem de lá. | Parte 5, ficha vila.teresa |
| `35-elenco.38.4` | 38 | Corvo parado eu respeito. Corvo andando, eu corro. | Parte 5, ficha vila.teresa |
| `35-elenco.38.5` | 38 | Campo de noite não é campo. | Parte 5, ficha vila.teresa |
| `35-elenco.38.6` | 38 | Geada boa mata praga. Geada ruim mata a gente. | Parte 5, ficha vila.teresa |
| `35-elenco.38.7` | 38 | Achei um sapato no sulco. Pequeno. Plantei em volta. Cresce melhor ali. | Parte 5, ficha vila.teresa |
| `35-elenco.38.8` | 38 | Amaro quer vender a terra. Ninguém compra terra que escuta. | Parte 5, ficha vila.teresa |
| `35-elenco.38.9` | 38 | Ficamos. Ele plantou a fileira dele do lado da minha. Virada pra cá. | Parte 5, ficha vila.teresa |
| `35-elenco.39.1` | 39 | Amaro do Arado | Parte 5, ficha vila.amaro |
| `35-elenco.39.2` | 39 | o Lavrador | Parte 5, ficha vila.amaro |
| `35-elenco.39.3` | 39 | o homem que não para de olhar o céu | Parte 5, ficha vila.amaro |
| `35-elenco.39.4` | 39 | cabana perto da plantação | Parte 5, ficha vila.amaro |
| `35-elenco.39.5` | 39 | irmã | Parte 5, ficha vila.amaro |
| `35-elenco.39.6` | 39 | leva o trigo a ele | Parte 5, ficha vila.amaro |
| `35-elenco.39.7` | 39 | Pessimista com método. | Parte 5, ficha vila.amaro |
| `35-elenco.39.8` | 39 | Previu três geadas e um enterro. | Parte 5, ficha vila.amaro |
| `35-elenco.40.1` | 40 | Vai chover. Se não chover, pior. | Parte 5, ficha vila.amaro |
| `35-elenco.40.2` | 40 | Três nuvens e nenhuma sombra. Já viu isso? | Parte 5, ficha vila.amaro |
| `35-elenco.40.3` | 40 | Boi não quis sair hoje. Ouço o boi. | Parte 5, ficha vila.amaro |
| `35-elenco.40.4` | 40 | Ano bom é o que acaba. | Parte 5, ficha vila.amaro |
| `35-elenco.40.5` | 40 | Sem lua não se planta nem se pergunta. | Parte 5, ficha vila.amaro |
| `35-elenco.40.6` | 40 | Eu disse. | Parte 5, ficha vila.amaro |
| `35-elenco.40.7` | 40 | Eu não adivinho nada. Escuto o Seu Tomé reclamar do joelho. | Parte 5, ficha vila.amaro |
| `35-elenco.40.8` | 40 | Queria ir embora. Todo ano eu quero, depois da colheita. | Parte 5, ficha vila.amaro |
| `35-elenco.40.9` | 40 | Fiz um banco. Quem vai embora não faz banco, né? | Parte 5, ficha vila.amaro |
| `35-elenco.41.1` | 41 | Martim Brasa | Parte 5, ficha vila.martim |
| `35-elenco.41.2` | 41 | o outro Ferreiro | Parte 5, ficha vila.martim |
| `35-elenco.41.3` | 41 | o homem de avental de couro | Parte 5, ficha vila.martim |
| `35-elenco.41.4` | 41 | casa do ferreiro | Parte 5, ficha vila.martim |
| `35-elenco.41.5` | 41 | ferreiro de ferraduras e pregos | Parte 5, ficha vila.martim |
| `35-elenco.41.6` | 41 | Orgulhoso. Aponta os defeitos do próprio trabalho antes que alguém aponte. | Parte 5, ficha vila.martim |
| `35-elenco.41.7` | 41 | Era o ferreiro da vila antes dos anões. Ainda faz os pregos dos caixões. | Parte 5, ficha vila.martim |
| `35-elenco.42.1` | 42 | Espada é com o anão. Comigo é o que segura a casa em pé. | Parte 5, ficha vila.martim |
| `35-elenco.42.2` | 42 | A pedra do Dente do Ferreiro tem a cor do ferro esfriando. Meu avô dizia que Ferrugal nasceu de um pedaço que caiu de lá. | Parte 5, ficha vila.martim |
| `35-elenco.42.3` | 42 | Ferradura, prego, dobradiça. Ninguém canta, todo mundo usa. | Parte 5, ficha vila.martim |
| `35-elenco.42.4` | 42 | Vi a emenda da sua lâmina. Foi pressa. | Parte 5, ficha vila.martim |
| `35-elenco.42.5` | 42 | Faço caixão bem pregado. Por dentro e por fora. | Parte 5, ficha vila.martim |
| `35-elenco.42.6` | 42 | Clara ainda não dormiu. Também não durmo. | Parte 5, ficha vila.martim |
| `35-elenco.42.7` | 42 | Ferro frio queima. Luva. | Parte 5, ficha vila.martim |
| `35-elenco.42.8` | 42 | Pediram pregos mais compridos esse mês. O padre pediu. Não perguntei. | Parte 5, ficha vila.martim |
| `35-elenco.42.9` | 42 | A Clara ouve o sino quando ele não toca. Eu tapo a janela. Ela ri. | Parte 5, ficha vila.martim |
| `35-elenco.42.10` | 42 | Deixei a janela aberta. Ouvi também. É bonito, se você não responde. | Parte 5, ficha vila.martim |
| `35-elenco.43.1` | 43 | Lia Fagulha | Parte 5, ficha vila.lia |
| `35-elenco.43.2` | 43 | a Aprendiz | Parte 5, ficha vila.lia |
| `35-elenco.43.3` | 43 | a moça de mãos pretas de carvão | Parte 5, ficha vila.lia |
| `35-elenco.43.4` | 43 | sótão do ferreiro | Parte 5, ficha vila.lia |
| `35-elenco.43.5` | 43 | aprendiz de ferreira | Parte 5, ficha vila.lia |
| `35-elenco.43.6` | 43 | ensina escondido | Parte 5, ficha vila.lia |
| `35-elenco.43.7` | 43 | irmão gêmeo | Parte 5, ficha vila.lia |
| `35-elenco.43.8` | 43 | Pergunta três coisas de cada vez e já sabe duas. | Parte 5, ficha vila.lia |
| `35-elenco.43.9` | 43 | Chegou com o irmão num cesto, com um sino pequeno dentro. O sino sumiu. | Parte 5, ficha vila.lia |
| `35-elenco.44.1` | 44 | Essa lâmina é sua? Quem temperou? Por que está torta? | Parte 5, ficha vila.lia |
| `35-elenco.44.2` | 44 | O Dwalin me deixou bater duas vezes. Não conta. | Parte 5, ficha vila.lia |
| `35-elenco.44.3` | 44 | Água, óleo ou neve. Cada um dá um ferro diferente. | Parte 5, ficha vila.lia |
| `35-elenco.44.4` | 44 | Vou fazer uma que não quebra. Vai demorar. | Parte 5, ficha vila.lia |
| `35-elenco.44.5` | 44 | Não estou acordada. Você não me viu. | Parte 5, ficha vila.lia |
| `35-elenco.44.6` | 44 | Neve limpa dá têmpera boa. Juntei num balde. | Parte 5, ficha vila.lia |
| `35-elenco.44.7` | 44 | O sino do cesto está comigo. Só toca perto do Cosme. | Parte 5, ficha vila.lia |
| `35-elenco.44.8` | 44 | Fiz uma faca. Martim achou que era do anão. Não desmenti. | Parte 5, ficha vila.lia |
| `35-elenco.44.9` | 44 | Contei. Ele ficou uma hora olhando a faca. Depois me deu o martelo dele. | Parte 5, ficha vila.lia |
| `35-elenco.45.1` | 45 | Cosme Fagulha | Parte 5, ficha vila.cosme |
| `35-elenco.45.2` | 45 | o Aprendiz | Parte 5, ficha vila.cosme |
| `35-elenco.45.3` | 45 | o rapaz que assobia | Parte 5, ficha vila.cosme |
| `35-elenco.45.4` | 45 | sótão do ferreiro | Parte 5, ficha vila.cosme |
| `35-elenco.45.5` | 45 | aprendiz de ferreiro | Parte 5, ficha vila.cosme |
| `35-elenco.45.6` | 45 | irmã gêmea | Parte 5, ficha vila.cosme |
| `35-elenco.45.7` | 45 | apostam tudo | Parte 5, ficha vila.cosme |
| `35-elenco.45.8` | 45 | deixa ganhar no jogo de pedras | Parte 5, ficha vila.cosme |
| `35-elenco.45.9` | 45 | Assobia. Para quando alguém assobia de volta de longe. | Parte 5, ficha vila.cosme |
| `35-elenco.45.10` | 45 | Aposta que sai do vale antes dos vinte. Já perdeu três vezes. | Parte 5, ficha vila.cosme |
| `35-elenco.46.1` | 46 | Apostei em você. Não morre até sexta. | Parte 5, ficha vila.cosme |
| `35-elenco.46.2` | 46 | Se assobiarem de volta, não é eco. | Parte 5, ficha vila.cosme |
| `35-elenco.46.3` | 46 | Um dia eu saio. Pela estrada, de dia, com mapa. | Parte 5, ficha vila.cosme |
| `35-elenco.46.4` | 46 | A Lia bate melhor que eu. Não conta. | Parte 5, ficha vila.cosme |
| `35-elenco.46.5` | 46 | Assobiaram três vezes hoje. Eu só assobiei duas. | Parte 5, ficha vila.cosme |
| `35-elenco.46.6` | 46 | Dia ótimo pra ficar perto do fole. | Parte 5, ficha vila.cosme |
| `35-elenco.46.7` | 46 | Cheguei até a curva da estrada. A curva deu na curva. Três vezes. | Parte 5, ficha vila.cosme |
| `35-elenco.46.8` | 46 | Vou tentar de novo no degelo. Com corda. | Parte 5, ficha vila.cosme |
| `35-elenco.46.9` | 46 | Fiquei. Alguém tem que ouvir a Lia bater ferro. | Parte 5, ficha vila.cosme |
| `35-elenco.47.1` | 47 | Pipo | Parte 5, ficha vila.pipo |
| `35-elenco.47.2` | 47 | Perna-Curta | Parte 5, ficha vila.pipo |
| `35-elenco.47.3` | 47 | o menino que corre com recados | Parte 5, ficha vila.pipo |
| `35-elenco.47.4` | 47 | leva recados | Parte 5, ficha vila.pipo |
| `35-elenco.47.5` | 47 | dorme no celeiro dele | Parte 5, ficha vila.pipo |
| `35-elenco.47.6` | 47 | quem mais manda recado | Parte 5, ficha vila.pipo |
| `35-elenco.47.7` | 47 | Entrega o recado e a opinião. | Parte 5, ficha vila.pipo |
| `35-elenco.47.8` | 47 | Nunca perdeu um recado. Perdeu quem mandou, duas vezes. | Parte 5, ficha vila.pipo |
| `35-elenco.47.9` | 47 | Tem recado? Cobro uma casca de pão. | Parte 5, ficha vila.pipo |
| `35-elenco.47.10` | 47 | O velho mandou dizer que não mandou dizer nada. | Parte 5, ficha vila.pipo |
| `35-elenco.47.11` | 47 | Corro mais que a sombra. Testei. | Parte 5, ficha vila.pipo |
| `35-elenco.47.12` | 47 | O Tobias disse dentro. Eu tô quase dentro. | Parte 5, ficha vila.pipo |
| `35-elenco.47.13` | 47 | Corro mais quando chove! | Parte 5, ficha vila.pipo |
| `35-elenco.47.14` | 47 | Tem um recado que ninguém me deu. Eu sei ele de cor. | Parte 5, ficha vila.pipo |
| `35-elenco.47.15` | 47 | Quer ouvir? “Diga a ele que a fogueira era minha.” | Parte 5, ficha vila.pipo |
| `35-elenco.47.16` | 47 | Entreguei o recado pro poço. Agora esqueci. Que bom. | Parte 5, ficha vila.pipo |
| `35-elenco.48.1` | 48 | Nina | Parte 5, ficha vila.nina |
| `35-elenco.48.2` | 48 | Conta-Sinos | Parte 5, ficha vila.nina |
| `35-elenco.48.3` | 48 | a menina que conta nos dedos | Parte 5, ficha vila.nina |
| `35-elenco.48.4` | 48 | casa da viúva | Parte 5, ficha vila.nina |
| `35-elenco.48.5` | 48 | ajuda o sineiro a contar | Parte 5, ficha vila.nina |
| `35-elenco.48.6` | 48 | conta os toques com ele | Parte 5, ficha vila.nina |
| `35-elenco.48.7` | 48 | mora com ela | Parte 5, ficha vila.nina |
| `35-elenco.48.8` | 48 | Séria. Corrige adultos. | Parte 5, ficha vila.nina |
| `35-elenco.48.9` | 48 | Sabe quantos passos há entre todas as portas. | Parte 5, ficha vila.nina |
| `35-elenco.48.10` | 48 | Você é o quarenta e três. | Parte 5, ficha vila.nina |
| `35-elenco.48.11` | 48 | Hoje tocou certo. | Parte 5, ficha vila.nina |
| `35-elenco.48.12` | 48 | Da porta da viúva até o poço: sessenta e dois. Ontem, sessenta e três. | Parte 5, ficha vila.nina |
| `35-elenco.48.13` | 48 | Não pode contar no escuro. Alguém conta junto. | Parte 5, ficha vila.nina |
| `35-elenco.48.14` | 48 | Não dá pra contar neve. | Parte 5, ficha vila.nina |
| `35-elenco.48.15` | 48 | Quando eu conto todo mundo na fogueira, dá um a mais. Eu não olho pra ele. | Parte 5, ficha vila.nina |
| `35-elenco.48.16` | 48 | Ele senta do seu lado, às vezes. | Parte 5, ficha vila.nina |
| `35-elenco.48.17` | 48 | Hoje deu certo. Contei três vezes. Ninguém a mais. | Parte 5, ficha vila.nina |
| `35-elenco.49.1` | 49 | Zeca | Parte 5, ficha vila.zeca |
| `35-elenco.49.2` | 49 | dos Bichos | Parte 5, ficha vila.zeca |
| `35-elenco.49.3` | 49 | o menino com uma galinha no colo | Parte 5, ficha vila.zeca |
| `35-elenco.49.4` | 49 | cuida de galinhas e gatos | Parte 5, ficha vila.zeca |
| `35-elenco.49.5` | 49 | ajuda no curral | Parte 5, ficha vila.zeca |
| `35-elenco.49.6` | 49 | irmã | Parte 5, ficha vila.zeca |
| `35-elenco.49.7` | 49 | Apresenta os bichos pelo nome. | Parte 5, ficha vila.zeca |
| `35-elenco.49.8` | 49 | Trouxe um filhote de lobo para casa. Levaram embora de noite. Ele deixa comida na cerca. | Parte 5, ficha vila.zeca |
| `35-elenco.49.9` | 49 | Essa é a Duquesa. Não pega nela. | Parte 5, ficha vila.zeca |
| `35-elenco.49.10` | 49 | Gato olha pro canto vazio? Sai do canto. | Parte 5, ficha vila.zeca |
| `35-elenco.49.11` | 49 | A Duquesa botou um ovo preto. Enterrei. | Parte 5, ficha vila.zeca |
| `35-elenco.49.12` | 49 | Os bichos já foram. Bicho sabe. | Parte 5, ficha vila.zeca |
| `35-elenco.49.13` | 49 | Galinha molhada é triste e engraçada. | Parte 5, ficha vila.zeca |
| `35-elenco.49.14` | 49 | O lobo volta. Come da minha mão. Agora ele é deste tamanho, ó. | Parte 5, ficha vila.zeca |
| `35-elenco.49.15` | 49 | Ele trouxe outro. Só olharam. | Parte 5, ficha vila.zeca |
| `35-elenco.49.16` | 49 | Um lobo ficou a noite toda na cerca. De costas pra vila. Guardando. | Parte 5, ficha vila.zeca |
| `35-elenco.50.1` | 50 | Dália | Parte 5, ficha vila.dalia |
| `35-elenco.50.2` | 50 | das Velas | Parte 5, ficha vila.dalia |
| `35-elenco.50.3` | 50 | a menina que acende velas | Parte 5, ficha vila.dalia |
| `35-elenco.50.4` | 50 | casebre da benzedeira | Parte 5, ficha vila.dalia |
| `35-elenco.50.5` | 50 | acende as velas das janelas | Parte 5, ficha vila.dalia |
| `35-elenco.50.6` | 50 | avó de criação | Parte 5, ficha vila.dalia |
| `35-elenco.50.7` | 50 | irmão | Parte 5, ficha vila.dalia |
| `35-elenco.50.8` | 50 | Fala sussurrando, mesmo de dia. | Parte 5, ficha vila.dalia |
| `35-elenco.50.9` | 50 | Iria não lembra do parto dela. Nem a mãe. Dália lembra. | Parte 5, ficha vila.dalia |
| `35-elenco.50.10` | 50 | Sua sombra chegou antes. | Parte 5, ficha vila.dalia |
| `35-elenco.50.11` | 50 | No verão a Geleira do Sino canta. Parece sino debaixo d\'água. | Parte 5, ficha vila.dalia |
| `35-elenco.50.12` | 50 | Uma em cada janela. Se apagar, eu sei qual. | Parte 5, ficha vila.dalia |
| `35-elenco.50.13` | 50 | Cera de abelha é melhor. Sebo chora. | Parte 5, ficha vila.dalia |
| `35-elenco.50.14` | 50 | Falta uma janela. Sempre falta uma. | Parte 5, ficha vila.dalia |
| `35-elenco.50.15` | 50 | O vento sopra as velas por nome. | Parte 5, ficha vila.dalia |
| `35-elenco.50.16` | 50 | Eu me lembro de antes. Era quente e tinha sino. Não posso contar. | Parte 5, ficha vila.dalia |
| `35-elenco.50.17` | 50 | Quitéria disse que eu vim da capela. Da parte de baixo. | Parte 5, ficha vila.dalia |
| `35-elenco.50.18` | 50 | Hoje todas ficaram acesas. Até a que falta. | Parte 5, ficha vila.dalia |
| `35-elenco.51.1` | 51 | Joana Cesta | Parte 5, ficha vila.joana |
| `35-elenco.51.2` | 51 | a das Cestas | Parte 5, ficha vila.joana |
| `35-elenco.51.3` | 51 | a mulher cercada de cestas | Parte 5, ficha vila.joana |
| `35-elenco.51.4` | 51 | casa do sudeste | Parte 5, ficha vila.joana |
| `35-elenco.51.5` | 51 | feirante de cestas e verduras | Parte 5, ficha vila.joana |
| `35-elenco.51.6` | 51 | irmã mais nova | Parte 5, ficha vila.joana |
| `35-elenco.51.7` | 51 | compra peixe e conversa | Parte 5, ficha vila.joana |
| `35-elenco.51.8` | 51 | Ri fácil. Conta troco devagar, de propósito. | Parte 5, ficha vila.joana |
| `35-elenco.51.9` | 51 | Trança o nome dos que partiram no fundo das cestas. | Parte 5, ficha vila.joana |
| `35-elenco.52.1` | 52 | Cesta boa segura até água, se você andar depressa. | Parte 5, ficha vila.joana |
| `35-elenco.52.2` | 52 | A Marta vende. Eu converso. Dá no mesmo, no fim. | Parte 5, ficha vila.joana |
| `35-elenco.52.3` | 52 | Couve, nabo, conversa. O nabo é o mais caro. | Parte 5, ficha vila.joana |
| `35-elenco.52.4` | 52 | Vira a cesta. Lê. Sabia ler? Então não lê. | Parte 5, ficha vila.joana |
| `35-elenco.52.5` | 52 | Desmontei a banca. Desmonta a cara também, vai dormir. | Parte 5, ficha vila.joana |
| `35-elenco.52.6` | 52 | Vime molhado dobra fácil. Eu também. | Parte 5, ficha vila.joana |
| `35-elenco.52.7` | 52 | Trancei o seu nome. Na semana passada. Você nem tinha acordado ainda. | Parte 5, ficha vila.joana |
| `35-elenco.52.8` | 52 | Desfiz. Não gosto de terminar cesta antes da hora. | Parte 5, ficha vila.joana |
| `35-elenco.52.9` | 52 | Fiz outra, sem nome nenhum. Essa é pra usar. | Parte 5, ficha vila.joana |
| `35-elenco.53.1` | 53 | Inês do Véu | Parte 5, ficha vila.ines |
| `35-elenco.53.2` | 53 | a Lavadeira | Parte 5, ficha vila.ines |
| `35-elenco.53.3` | 53 | a mulher de luto que torce panos | Parte 5, ficha vila.ines |
| `35-elenco.53.4` | 53 | casa do sudeste | Parte 5, ficha vila.ines |
| `35-elenco.53.5` | 53 | viúva do Capitão Heitor | Parte 5, ficha vila.ines |
| `35-elenco.53.6` | 53 | Doce e exata. Nunca pergunta de quem é o sangue. | Parte 5, ficha vila.ines |
| `35-elenco.53.7` | 53 | O marido saiu para fechar o portão norte. O portão estava fechado quando foram ver. Por fora. | Parte 5, ficha vila.ines |
| `35-elenco.54.1` | 54 | Dá cá. Essa mancha sai. A outra, não. | Parte 5, ficha vila.ines |
| `35-elenco.54.2` | 54 | Sangue, água fria. Sempre fria. | Parte 5, ficha vila.ines |
| `35-elenco.54.3` | 54 | Estendi doze panos. Recolhi treze. | Parte 5, ficha vila.ines |
| `35-elenco.54.4` | 54 | O Quim era homem bom. Ainda é, até o meio-dia. | Parte 5, ficha vila.ines |
| `35-elenco.54.5` | 54 | Ele batia três vezes na porta. Se baterem quatro, não abro. | Parte 5, ficha vila.ines |
| `35-elenco.54.6` | 54 | Pano gela no varal e fica de pé. Dá susto, parece ele. | Parte 5, ficha vila.ines |
| `35-elenco.54.7` | 54 | Bateram quatro, ontem. Com a mão dele. Conheço a mão. | Parte 5, ficha vila.ines |
| `35-elenco.54.8` | 54 | Hoje bateram três. | Parte 5, ficha vila.ines |
| `35-elenco.54.9` | 54 | Não abri. Disse o nome dele e disse adeus. Pararam. | Parte 5, ficha vila.ines |
| `35-elenco.55.1` | 55 | Quim Meio-Copo | Parte 5, ficha vila.quim |
| `35-elenco.55.2` | 55 | o Bêbado | Parte 5, ficha vila.quim |
| `35-elenco.55.3` | 55 | o homem que fala com o copo | Parte 5, ficha vila.quim |
| `35-elenco.55.4` | 55 | onde cair | Parte 5, ficha vila.quim |
| `35-elenco.55.5` | 55 | já foi da guarda | Parte 5, ficha vila.quim |
| `35-elenco.55.6` | 55 | irmão mais novo do Capitão | Parte 5, ficha vila.quim |
| `35-elenco.55.7` | 55 | Lúcido por acidente. | Parte 5, ficha vila.quim |
| `35-elenco.55.8` | 55 | Era ele quem devia fechar o portão naquela noite. | Parte 5, ficha vila.quim |
| `35-elenco.56.1` | 56 | Dois de você. O da esquerda é o educado? | Parte 5, ficha vila.quim |
| `35-elenco.56.2` | 56 | Subi até o abrigo do Colo da Forja uma vez. O fôlego acaba antes da estrada. | Parte 5, ficha vila.quim |
| `35-elenco.56.3` | 56 | O copo está meio cheio. Do quê, é outra conversa. | Parte 5, ficha vila.quim |
| `35-elenco.56.4` | 56 | Guardei o portão dez anos. Ele me guardou um. | Parte 5, ficha vila.quim |
| `35-elenco.56.5` | 56 | Não empresta dinheiro pra mim. Sério. Mas se quiser... | Parte 5, ficha vila.quim |
| `35-elenco.56.6` | 56 | Shh. O portão está ouvindo. | Parte 5, ficha vila.quim |
| `35-elenco.56.7` | 56 | Por dentro eu estou quente. | Parte 5, ficha vila.quim |
| `35-elenco.56.8` | 56 | Eu vi quem fechou. Tinha a farda do Heitor. Não tinha o Heitor. | Parte 5, ficha vila.quim |
| `35-elenco.56.9` | 56 | Pedi meu posto de volta. O Rodrigo não riu. Foi pior. | Parte 5, ficha vila.quim |
| `35-elenco.56.10` | 56 | Três dias sem. Olha a mão. Treme, mas fecha portão. | Parte 5, ficha vila.quim |
| `35-elenco.57.1` | 57 | Lázaro Pá-Curta | Parte 5, ficha vila.lazaro |
| `35-elenco.57.2` | 57 | o Coveiro | Parte 5, ficha vila.lazaro |
| `35-elenco.57.3` | 57 | o homem da pá, no cemitério | Parte 5, ficha vila.lazaro |
| `35-elenco.57.4` | 57 | casa do cemitério | Parte 5, ficha vila.lazaro |
| `35-elenco.57.5` | 57 | trabalham juntos, rezam separado | Parte 5, ficha vila.lazaro |
| `35-elenco.57.6` | 57 | compra os pregos | Parte 5, ficha vila.lazaro |
| `35-elenco.57.7` | 57 | Bem-humorado como quem já viu o fim. | Parte 5, ficha vila.lazaro |
| `35-elenco.57.8` | 57 | Enterrou trezentos e nove. Desenterrou um, a pedido. | Parte 5, ficha vila.lazaro |
| `35-elenco.58.1` | 58 | Não mede. Eu que meço. | Parte 5, ficha vila.lazaro |
| `35-elenco.58.2` | 58 | Enterro quem tentou sair. Cobro dos vivos, que os mortos já pagaram. | Parte 5, ficha vila.lazaro |
| `35-elenco.58.3` | 58 | Cova rasa é pressa. Pressa volta. | Parte 5, ficha vila.lazaro |
| `35-elenco.58.4` | 58 | Segunda-feira é dia morto. Todo dia é, na verdade. | Parte 5, ficha vila.lazaro |
| `35-elenco.58.5` | 58 | De noite eu não cavo. Às vezes já está cavado. | Parte 5, ficha vila.lazaro |
| `35-elenco.58.6` | 58 | Terra gelada quebra pá. E paciência. | Parte 5, ficha vila.lazaro |
| `35-elenco.58.7` | 58 | O que eu desenterrei estava de bruços. Eu enterro de costas. | Parte 5, ficha vila.lazaro |
| `35-elenco.58.8` | 58 | Pus uma pedra em cima. No outro dia, a pedra estava do lado. Limpa. | Parte 5, ficha vila.lazaro |
| `35-elenco.58.9` | 58 | Deitei lá uma noite inteira, pra ver. Dormi bem. Foi o que me assustou. | Parte 5, ficha vila.lazaro |
| `35-elenco.59.1` | 59 | Dinis Anzol | Parte 5, ficha vila.dinis |
| `35-elenco.59.2` | 59 | o Pescador | Parte 5, ficha vila.dinis |
| `35-elenco.59.3` | 59 | o homem de vara, na beira do lago | Parte 5, ficha vila.dinis |
| `35-elenco.59.4` | 59 | barraco do lago | Parte 5, ficha vila.dinis |
| `35-elenco.59.5` | 59 | vende a ela e se demora | Parte 5, ficha vila.dinis |
| `35-elenco.59.6` | 59 | Fala com o lago primeiro, com você depois. | Parte 5, ficha vila.dinis |
| `35-elenco.59.7` | 59 | Não sabe nadar. Acha que é por isso que o lago o respeita. | Parte 5, ficha vila.dinis |
| `35-elenco.60.1` | 60 | Não bate o pé. Eles contam. | Parte 5, ficha vila.dinis |
| `35-elenco.60.2` | 60 | A água do Rio Frio chega ao lago ainda com gosto de neve. | Parte 5, ficha vila.dinis |
| `35-elenco.60.3` | 60 | Peixe sinistro paga bem na praça. Mas se ele olhar de volta, solta. | Parte 5, ficha vila.dinis |
| `35-elenco.60.4` | 60 | Vento leste, linha curta. | Parte 5, ficha vila.dinis |
| `35-elenco.60.5` | 60 | O lago sobe quando ninguém olha. Finquei uma vara pra provar. | Parte 5, ficha vila.dinis |
| `35-elenco.60.6` | 60 | De noite quem pesca é ele. | Parte 5, ficha vila.dinis |
| `35-elenco.60.7` | 60 | Gelo fino fala. Aprende a língua antes de pisar. | Parte 5, ficha vila.dinis |
| `35-elenco.60.8` | 60 | Fisguei uma mão. Ela abriu, soltou o anzol e desceu. Educada. | Parte 5, ficha vila.dinis |
| `35-elenco.60.9` | 60 | A vara que finquei sumiu. Tem outra no lugar. Mais velha. | Parte 5, ficha vila.dinis |
| `35-elenco.60.10` | 60 | Entrei até o joelho. Primeira vez. A Joana segurou minha mão. | Parte 5, ficha vila.dinis |
| `35-elenco.61.1` | 61 | Padre Anselmo | Parte 5, ficha vila.padre |
| `35-elenco.61.2` | 61 | o Padre | Parte 5, ficha vila.padre |
| `35-elenco.61.3` | 61 | o homem de batina, na porta da capela | Parte 5, ficha vila.padre |
| `35-elenco.61.4` | 61 | discutem quem manda na corda | Parte 5, ficha vila.padre |
| `35-elenco.61.5` | 61 | trabalham juntos | Parte 5, ficha vila.padre |
| `35-elenco.61.6` | 61 | encomendou pregos mais compridos | Parte 5, ficha vila.padre |
| `35-elenco.61.7` | 61 | Ouve bem. Responde com outra pergunta. | Parte 5, ficha vila.padre |
| `35-elenco.61.8` | 61 | Veio por uma missa. A estrada não o deixou voltar. São onze anos. | Parte 5, ficha vila.padre |
| `35-elenco.62.1` | 62 | Confessa, filho. A névoa escuta, mas eu escuto primeiro. | Parte 5, ficha vila.padre |
| `35-elenco.62.2` | 62 | Fé é ficar na porta quando ninguém vem. | Parte 5, ficha vila.padre |
| `35-elenco.62.3` | 62 | Enterrei gente boa este mês. E gente. Dá o mesmo trabalho. | Parte 5, ficha vila.padre |
| `35-elenco.62.4` | 62 | A capela tem um andar a mais para baixo. Sempre teve. | Parte 5, ficha vila.padre |
| `35-elenco.62.5` | 62 | A porta fica destrancada. É a única. | Parte 5, ficha vila.padre |
| `35-elenco.62.6` | 62 | Traz os pés pra perto da vela. Deus não repara. | Parte 5, ficha vila.padre |
| `35-elenco.62.7` | 62 | Os pregos compridos são pra porta da cripta. Alguém os tira. Por dentro. | Parte 5, ficha vila.padre |
| `35-elenco.62.8` | 62 | Escrevi ao bispo onze cartas. Chegou resposta hoje. A letra é minha. | Parte 5, ficha vila.padre |
| `35-elenco.62.9` | 62 | Queimei as cartas. Rezei por mim, pra variar. Ficou mais leve a batina. | Parte 5, ficha vila.padre |
| `35-elenco.63.1` | 63 | Rodrigo Tranca | Parte 5, ficha vila.rodrigo |
| `35-elenco.63.2` | 63 | o Guarda | Parte 5, ficha vila.rodrigo |
| `35-elenco.63.3` | 63 | o guarda do portão norte | Parte 5, ficha vila.rodrigo |
| `35-elenco.63.4` | 63 | guarita norte | Parte 5, ficha vila.rodrigo |
| `35-elenco.63.5` | 63 | guarda do portão norte | Parte 5, ficha vila.rodrigo |
| `35-elenco.63.6` | 63 | divide a guarda | Parte 5, ficha vila.rodrigo |
| `35-elenco.63.7` | 63 | foi soldado dele | Parte 5, ficha vila.rodrigo |
| `35-elenco.63.8` | 63 | Repete a ordem para acreditar nela. | Parte 5, ficha vila.rodrigo |
| `35-elenco.63.9` | 63 | Assumiu na manhã em que o Capitão Heitor não voltou. | Parte 5, ficha vila.rodrigo |
| `35-elenco.64.1` | 64 | Nome, destino e hora de volta. O terceiro é o que importa. | Parte 5, ficha vila.rodrigo |
| `35-elenco.64.2` | 64 | Portão abre com sol. Sem sol, é parede. | Parte 5, ficha vila.rodrigo |
| `35-elenco.64.3` | 64 | Contei vinte saindo este ano. Voltaram vinte e um. | Parte 5, ficha vila.rodrigo |
| `35-elenco.64.4` | 64 | Se te chamarem de fora com a minha voz, não sou eu. | Parte 5, ficha vila.rodrigo |
| `35-elenco.64.5` | 64 | Ninguém sai. Ninguém entra. Nem eu. | Parte 5, ficha vila.rodrigo |
| `35-elenco.64.6` | 64 | Lança gela na mão. Enrolei pano. Conselho de graça. | Parte 5, ficha vila.rodrigo |
| `35-elenco.64.7` | 64 | O vigésimo primeiro entrou comigo de serviço. Eu disse o nome dele no registro. Não lembro o nome. | Parte 5, ficha vila.rodrigo |
| `35-elenco.64.8` | 64 | Achei o registro. A página tem a minha letra e a tinta ainda molha. | Parte 5, ficha vila.rodrigo |
| `35-elenco.64.9` | 64 | Arranquei a página e dei ao padre. Hoje contei vinte. Vinte. | Parte 5, ficha vila.rodrigo |
| `35-elenco.65.1` | 65 | Vasco | Parte 5, ficha vila.vasco |
| `35-elenco.65.2` | 65 | Sem-Senhor | Parte 5, ficha vila.vasco |
| `35-elenco.65.3` | 65 | o homem de escamas que não guarda a espada | Parte 5, ficha vila.vasco |
| `35-elenco.65.4` | 65 | canto da taverna | Parte 5, ficha vila.vasco |
| `35-elenco.65.5` | 65 | mercenário sem senhor | Parte 5, ficha vila.vasco |
| `35-elenco.65.6` | 65 | lutaram do mesmo lado uma vez | Parte 5, ficha vila.vasco |
| `35-elenco.65.7` | 65 | recusou a farda dele | Parte 5, ficha vila.vasco |
| `35-elenco.65.8` | 65 | Cortês. Conta as saídas de cada lugar. | Parte 5, ficha vila.vasco |
| `35-elenco.65.9` | 65 | O último senhor o dispensou numa carta. A carta chegou antes da batalha. | Parte 5, ficha vila.vasco |
| `35-elenco.66.1` | 66 | Segura mais baixo. O punho. Vão te desarmar. | Parte 5, ficha vila.vasco |
| `35-elenco.66.2` | 66 | Escudo não é parede. É pergunta. | Parte 5, ficha vila.vasco |
| `35-elenco.66.3` | 66 | Quem grita antes do golpe quer que você fuja. Considera. | Parte 5, ficha vila.vasco |
| `35-elenco.66.4` | 66 | Serviço tem preço. Conselho, hoje, não. | Parte 5, ficha vila.vasco |
| `35-elenco.66.5` | 66 | Durmo sentado. Não encosta. | Parte 5, ficha vila.vasco |
| `35-elenco.66.6` | 66 | Couro embaixo, ferro em cima, lã entre os dois. Nessa ordem. | Parte 5, ficha vila.vasco |
| `35-elenco.66.7` | 66 | Eu li a carta em voz alta para os outros. Mudei a última linha. Morreram por isso. | Parte 5, ficha vila.vasco |
| `35-elenco.66.8` | 66 | São dezenove nomes. Digo um a cada manhã. | Parte 5, ficha vila.vasco |
| `35-elenco.66.9` | 66 | Falei deles ao Thrain. Trocamos nomes. Pesa menos, trocado. | Parte 5, ficha vila.vasco |
| `35-elenco.67.1` | 67 | Abel | Parte 5, ficha vila.abel |
| `35-elenco.67.2` | 67 | da Estrada Morta | Parte 5, ficha vila.abel |
| `35-elenco.67.3` | 67 | o viajante de mochila grande | Parte 5, ficha vila.abel |
| `35-elenco.67.4` | 67 | cruzam na estrada, ela mais depressa | Parte 5, ficha vila.abel |
| `35-elenco.67.5` | 67 | não confia em quem reza andando | Parte 5, ficha vila.abel |
| `35-elenco.67.6` | 67 | Responde a distância em dias, o tempo em botas. | Parte 5, ficha vila.abel |
| `35-elenco.67.7` | 67 | Andou a Estrada Morta até o fim. O fim era aqui. | Parte 5, ficha vila.abel |
| `35-elenco.68.1` | 68 | De que lado você veio? Não. De que lado você acha? | Parte 5, ficha vila.abel |
| `35-elenco.68.2` | 68 | Três botas. Foi longe, então. | Parte 5, ficha vila.abel |
| `35-elenco.68.3` | 68 | Estrada boa tem bosta de cavalo. Essa não tem faz tempo. | Parte 5, ficha vila.abel |
| `35-elenco.68.4` | 68 | Se cruzar com você mesmo, não para pra conversar. | Parte 5, ficha vila.abel |
| `35-elenco.68.5` | 68 | Eu caminho de noite, por dentro. Não faz barulho. | Parte 5, ficha vila.abel |
| `35-elenco.68.6` | 68 | Neve apaga o caminho. Um favor, às vezes. | Parte 5, ficha vila.abel |
| `35-elenco.68.7` | 68 | Encontrei minha pegada vindo pra cá. Mais funda. Eu vinha carregando alguém. | Parte 5, ficha vila.abel |
| `35-elenco.68.8` | 68 | Larguei metade da mochila. Ainda pesa igual. | Parte 5, ficha vila.abel |
| `35-elenco.68.9` | 68 | Vou ficar o inverno. Não diz que eu disse ficar. | Parte 5, ficha vila.abel |
| `35-elenco.69.1` | 69 | Marta da Praça | Parte 5, ficha vila.marta |
| `35-elenco.69.2` | 69 | a Feirante | Parte 5, ficha vila.marta |
| `35-elenco.69.3` | 69 | a mulher da banca, na praça | Parte 5, ficha vila.marta |
| `35-elenco.69.4` | 69 | casa do sudeste | Parte 5, ficha vila.marta |
| `35-elenco.69.5` | 69 | irmã mais velha | Parte 5, ficha vila.marta |
| `35-elenco.69.6` | 69 | disputam o preço do peixe | Parte 5, ficha vila.marta |
| `35-elenco.69.7` | 69 | Faz conta de cabeça, guarda mágoa de cor. | Parte 5, ficha vila.marta |
| `35-elenco.69.8` | 69 | Trouxe a banca nas costas quando a vila velha ficou para fora da névoa. | Parte 5, ficha vila.marta |
| `35-elenco.70.1` | 70 | Olha com os olhos. A mão custa. | Parte 5, ficha vila.marta |
| `35-elenco.70.2` | 70 | Sal subiu. Sal sempre sobe. A vida que desce. | Parte 5, ficha vila.marta |
| `35-elenco.70.3` | 70 | Vendo tudo, menos conselho. Esse a Joana dá. | Parte 5, ficha vila.marta |
| `35-elenco.70.4` | 70 | Pesa na frente do freguês. É o que separa a gente do Duarte. | Parte 5, ficha vila.marta |
| `35-elenco.70.5` | 70 | Fechou. Amanhã tem, ou não tem. | Parte 5, ficha vila.marta |
| `35-elenco.70.6` | 70 | Cobre molhado é cobre igual. Anda logo. | Parte 5, ficha vila.marta |
| `35-elenco.70.7` | 70 | Compro gema do Duarte. Fecho o olho esquerdo. Com o direito, conto. | Parte 5, ficha vila.marta |
| `35-elenco.70.8` | 70 | Vou parar com o Duarte. Na próxima lua. | Parte 5, ficha vila.marta |
| `35-elenco.70.9` | 70 | Parei. Ganho menos e durmo de lado. Compensa, quase. | Parte 5, ficha vila.marta |
| `35-elenco.71.1` | 71 | A Viúva | Parte 5, ficha vila.amelia |
| `35-elenco.71.2` | 71 | Dona Amélia | Parte 5, ficha vila.amelia |
| `35-elenco.71.3` | 71 | a Viúva | Parte 5, ficha vila.amelia |
| `35-elenco.71.4` | 71 | a mulher de preto, na casa da vela | Parte 5, ficha vila.amelia |
| `35-elenco.71.5` | 71 | primeira casa a oeste | Parte 5, ficha vila.amelia |
| `35-elenco.71.6` | 71 | fia e cria | Parte 5, ficha vila.amelia |
| `35-elenco.71.7` | 71 | cria desde bebê | Parte 5, ficha vila.amelia |
| `35-elenco.71.8` | 71 | Oferece cadeira antes de oferecer palavra. | Parte 5, ficha vila.amelia |
| `35-elenco.71.9` | 71 | O marido saiu para buscar lenha há dezenove invernos. A cadeira dele não junta pó. | Parte 5, ficha vila.amelia |
| `35-elenco.72.1` | 72 | Entra, estranho. Vela acesa, boca calada. Mas você pode sentar. Nessa não. Na outra. | Parte 5, ficha vila.amelia |
| `35-elenco.72.2` | 72 | Fio bom não tem pressa. | Parte 5, ficha vila.amelia |
| `35-elenco.72.3` | 72 | A Nina contou você. Disse que está certo. | Parte 5, ficha vila.amelia |
| `35-elenco.72.4` | 72 | Come. Magro assim, a névoa leva no vento. | Parte 5, ficha vila.amelia |
| `35-elenco.72.5` | 72 | Deixo a vela. Ele vinha pela luz. | Parte 5, ficha vila.amelia |
| `35-elenco.72.6` | 72 | Tem manta no baú. Devolve, ou não devolve. | Parte 5, ficha vila.amelia |
| `35-elenco.72.7` | 72 | A cadeira está quente de manhã. Todo dia. Eu agradeço. | Parte 5, ficha vila.amelia |
| `35-elenco.72.8` | 72 | Sentei nela ontem. Era só uma cadeira. | Parte 5, ficha vila.amelia |
| `35-elenco.72.9` | 72 | Dei a cadeira pra Nina. Ela contou os pés. Quatro. Está tudo certo. | Parte 5, ficha vila.amelia |
| `35-elenco.73.1` | 73 | Mulher do Moleiro | Parte 5, ficha vila.berta |
| `35-elenco.73.2` | 73 | Berta da Mó | Parte 5, ficha vila.berta |
| `35-elenco.73.3` | 73 | a que fala por dois | Parte 5, ficha vila.berta |
| `35-elenco.73.4` | 73 | a mulher que atende pelo marido | Parte 5, ficha vila.berta |
| `35-elenco.73.5` | 73 | casa do moleiro | Parte 5, ficha vila.berta |
| `35-elenco.73.6` | 73 | toca as contas do moinho | Parte 5, ficha vila.berta |
| `35-elenco.73.7` | 73 | marido calado | Parte 5, ficha vila.berta |
| `35-elenco.73.8` | 73 | fez o parto de que não falam | Parte 5, ficha vila.berta |
| `35-elenco.73.9` | 73 | Responde e traduz o silêncio dele. | Parte 5, ficha vila.berta |
| `35-elenco.73.10` | 73 | Esperou dez dias na porta. No décimo, ele veio seco, debaixo de chuva. | Parte 5, ficha vila.berta |
| `35-elenco.74.1` | 74 | Ele não fala desde que voltou. Eu falo por dois. Senta, come alguma coisa. | Parte 5, ficha vila.berta |
| `35-elenco.74.2` | 74 | Ele está bem. Ele disse que está bem. Do jeito dele. | Parte 5, ficha vila.berta |
| `35-elenco.74.3` | 74 | Farinha conta segredo. Olha as pegadas no chão. | Parte 5, ficha vila.berta |
| `35-elenco.74.4` | 74 | Se ele te der troco errado, não é erro. | Parte 5, ficha vila.berta |
| `35-elenco.74.5` | 74 | Ele está de pé no canto. Não liga. É de pé que ele dorme. | Parte 5, ficha vila.berta |
| `35-elenco.74.6` | 74 | A mó gela e geme. Ele geme junto. | Parte 5, ficha vila.berta |
| `35-elenco.74.7` | 74 | Ele tem uma cicatriz que mudou de lado. | Parte 5, ficha vila.berta |
| `35-elenco.74.8` | 74 | Perguntei se era ele. Ele fez que não. Depois fez que sim. | Parte 5, ficha vila.berta |
| `35-elenco.74.9` | 74 | Falou. “Pão.” Uma palavra! Chorei meio saco de farinha. | Parte 5, ficha vila.berta |
| `35-elenco.75.1` | 75 | A Filha do Ferreiro | Parte 5, ficha vila.clara |
| `35-elenco.75.2` | 75 | Clara Brasa | Parte 5, ficha vila.clara |
| `35-elenco.75.3` | 75 | a Filha do Ferreiro | Parte 5, ficha vila.clara |
| `35-elenco.75.4` | 75 | a moça que ri na hora errada | Parte 5, ficha vila.clara |
| `35-elenco.75.5` | 75 | casa do ferreiro | Parte 5, ficha vila.clara |
| `35-elenco.75.6` | 75 | empena flechas | Parte 5, ficha vila.clara |
| `35-elenco.75.7` | 75 | como irmã | Parte 5, ficha vila.clara |
| `35-elenco.75.8` | 75 | Ri antes da coisa ruim. Costuma acertar. | Parte 5, ficha vila.clara |
| `35-elenco.75.9` | 75 | Ouve um sino que ninguém toca. Começou quando a Beatriz sumiu. | Parte 5, ficha vila.clara |
| `35-elenco.76.1` | 76 | Ouviu o sino? Eu ouço sempre. Hah. Desculpa. É que ele chama pelo meu nome. | Parte 5, ficha vila.clara |
| `35-elenco.76.2` | 76 | Pena de corvo voa mais reto. Corvo não erra. | Parte 5, ficha vila.clara |
| `35-elenco.76.3` | 76 | Meu pai tapou a janela. Agora ele entra pela chaminé. O som, digo. | Parte 5, ficha vila.clara |
| `35-elenco.76.4` | 76 | Hah. Nada. Cuidado com a perna. | Parte 5, ficha vila.clara |
| `35-elenco.76.5` | 76 | Doze. Treze. Hah. | Parte 5, ficha vila.clara |
| `35-elenco.76.6` | 76 | Com neve ele soa mais perto. | Parte 5, ficha vila.clara |
| `35-elenco.76.7` | 76 | É a Beatriz que toca. Ela não quer que eu vá. Quer que eu conte. | Parte 5, ficha vila.clara |
| `35-elenco.76.8` | 76 | Hoje ele tocou errado. Ela errou de propósito. Sempre me fazia rir. | Parte 5, ficha vila.clara |
| `35-elenco.76.9` | 76 | Parou. Senti falta até do susto. Toma as flechas. Fiz ouvindo. | Parte 5, ficha vila.clara |
| `35-elenco.77.1` | 77 | O Taverneiro | Parte 5, ficha vila.tobias |
| `35-elenco.77.2` | 77 | Tobias | Parte 5, ficha vila.tobias |
| `35-elenco.77.3` | 77 | do Sino Partido | Parte 5, ficha vila.tobias |
| `35-elenco.77.4` | 77 | o homem atrás do balcão | Parte 5, ficha vila.tobias |
| `35-elenco.77.5` | 77 | dorme no celeiro, come de graça | Parte 5, ficha vila.tobias |
| `35-elenco.77.6` | 77 | deve a ela | Parte 5, ficha vila.tobias |
| `35-elenco.77.7` | 77 | disputam o peixe | Parte 5, ficha vila.tobias |
| `35-elenco.77.8` | 77 | Escuta tudo e devolve a metade, com juros. | Parte 5, ficha vila.tobias |
| `35-elenco.77.9` | 77 | Pendurou o sino partido na parede para lembrar do que acontece com quem não avisa. | Parte 5, ficha vila.tobias |
| `35-elenco.78.1` | 78 | Pagou, sentou. Não pagou, varre. | Parte 5, ficha vila.tobias |
| `35-elenco.78.2` | 78 | Notícia é de graça. A verdade custa uma caneca. | Parte 5, ficha vila.tobias |
| `35-elenco.78.3` | 78 | Aquele sino? Partiu avisando. Melhor que muita gente. | Parte 5, ficha vila.tobias |
| `35-elenco.78.4` | 78 | Mesa do canto está ocupada. Eu sei que parece vazia. | Parte 5, ficha vila.tobias |
| `35-elenco.78.5` | 78 | Tranco à meia-noite. Fica dentro ou fica fora. Meio, não. | Parte 5, ficha vila.tobias |
| `35-elenco.78.6` | 78 | Sopa. Antes de falar, sopa. | Parte 5, ficha vila.tobias |
| `35-elenco.78.7` | 78 | A mesa do canto paga. Toda noite, uma moeda molhada. | Parte 5, ficha vila.tobias |
| `35-elenco.78.8` | 78 | Guardei as moedas numa jarra. Está cheia e ainda pinga. | Parte 5, ficha vila.tobias |
| `35-elenco.78.9` | 78 | Joguei a jarra no poço. Hoje alguém sentou no canto. De carne. Servi. | Parte 5, ficha vila.tobias |
| `35-elenco.79.1` | 79 | Caçador velho | Parte 5, ficha vila.firmino |
| `35-elenco.79.2` | 79 | Firmino | Parte 5, ficha vila.firmino |
| `35-elenco.79.3` | 79 | Velho-Faro | Parte 5, ficha vila.firmino |
| `35-elenco.79.4` | 79 | o velho que cheira o ar antes de falar | Parte 5, ficha vila.firmino |
| `35-elenco.79.5` | 79 | caçador aposentado | Parte 5, ficha vila.firmino |
| `35-elenco.79.6` | 79 | trocaram um favor | Parte 5, ficha vila.firmino |
| `35-elenco.79.7` | 79 | Nunca termina a história do urso. | Parte 5, ficha vila.firmino |
| `35-elenco.79.8` | 79 | Seguiu um cervo branco por três dias. Voltou e tinham passado três semanas. | Parte 5, ficha vila.firmino |
| `35-elenco.80.1` | 80 | Você pisa do calcanhar. Todo bicho do vale já sabe. | Parte 5, ficha vila.firmino |
| `35-elenco.80.2` | 80 | Na montanha, o frio mata antes do ogro. Roupa pesada, ou nem vai. | Parte 5, ficha vila.firmino |
| `35-elenco.80.3` | 80 | Lobo testa três vezes. Na terceira não é teste. | Parte 5, ficha vila.firmino |
| `35-elenco.80.4` | 80 | Pega o vento na cara. Sempre na cara. | Parte 5, ficha vila.firmino |
| `35-elenco.80.5` | 80 | Silêncio de grilo é aviso. Escuta. | Parte 5, ficha vila.firmino |
| `35-elenco.80.6` | 80 | Rastro na neve é livro aberto. Pra todo mundo. | Parte 5, ficha vila.firmino |
| `35-elenco.80.7` | 80 | O cervo branco parou e me olhou. Tinha os olhos da minha mãe. | Parte 5, ficha vila.firmino |
| `35-elenco.80.8` | 80 | O Nuno veio falar. Paguei a cerveja. Que mais se faz? | Parte 5, ficha vila.firmino |
| `35-elenco.80.9` | 80 | Vamos caçar no degelo, ele e eu. Sem arco. Só andar. | Parte 5, ficha vila.firmino |
| `35-elenco.81.1` | 81 | A Viúva do Moleiro | Parte 5, ficha vila.rosa |
| `35-elenco.81.2` | 81 | Rosa | Parte 5, ficha vila.rosa |
| `35-elenco.81.3` | 81 | do Outro Moleiro | Parte 5, ficha vila.rosa |
| `35-elenco.81.4` | 81 | a mulher de xale cinza, na taverna | Parte 5, ficha vila.rosa |
| `35-elenco.81.5` | 81 | costura remendos | Parte 5, ficha vila.rosa |
| `35-elenco.81.6` | 81 | viúva de João da Mó | Parte 5, ficha vila.rosa |
| `35-elenco.81.7` | 81 | não se visitam | Parte 5, ficha vila.rosa |
| `35-elenco.81.8` | 81 | Costura enquanto acusa. | Parte 5, ficha vila.rosa |
| `35-elenco.81.9` | 81 | João e Gaspar entraram juntos na névoa. Voltou um. Ela não tem certeza de qual. | Parte 5, ficha vila.rosa |
| `35-elenco.82.1` | 82 | Remendo, dez cobres. Verdade, não faço. | Parte 5, ficha vila.rosa |
| `35-elenco.82.2` | 82 | Cemitério do bosque? Enterramos quem tentou sair. Alguns não ficaram enterrados. | Parte 5, ficha vila.rosa |
| `35-elenco.82.3` | 82 | Gaspar coça a orelha esquerda. O João que coçava. | Parte 5, ficha vila.rosa |
| `35-elenco.82.4` | 82 | Ponto miúdo segura mais que reza. | Parte 5, ficha vila.rosa |
| `35-elenco.82.5` | 82 | Ele passa na rua de noite. Para na minha porta. Nunca bate. | Parte 5, ficha vila.rosa |
| `35-elenco.82.6` | 82 | Agulha fria, dedo furado, pano certo. | Parte 5, ficha vila.rosa |
| `35-elenco.82.7` | 82 | Chamei “João” na rua. O Gaspar virou. | Parte 5, ficha vila.rosa |
| `35-elenco.82.8` | 82 | Fui ao moinho. Ele escreveu um nome na farinha e soprou. | Parte 5, ficha vila.rosa |
| `35-elenco.82.9` | 82 | Era o João. Ou bastante dele. Vou remendar o que der. | Parte 5, ficha vila.rosa |
| `35-elenco.83.1` | 83 | Lenhador | Parte 5, ficha vila.simao |
| `35-elenco.83.2` | 83 | Simão Duas-Cunhas | Parte 5, ficha vila.simao |
| `35-elenco.83.3` | 83 | o Sócio | Parte 5, ficha vila.simao |
| `35-elenco.83.4` | 83 | o homem que ocupa duas cadeiras | Parte 5, ficha vila.simao |
| `35-elenco.83.5` | 83 | sócio | Parte 5, ficha vila.simao |
| `35-elenco.83.6` | 83 | namoram, dizem | Parte 5, ficha vila.simao |
| `35-elenco.83.7` | 83 | Enorme e tímido. | Parte 5, ficha vila.simao |
| `35-elenco.83.8` | 83 | Segurou uma árvore caindo até os outros saírem. O ombro nunca desceu. | Parte 5, ficha vila.simao |
| `35-elenco.84.1` | 84 | Licença. Desculpa. Licença. | Parte 5, ficha vila.simao |
| `35-elenco.84.2` | 84 | Sem luz na floresta, você é comida. Com luz, é visita. | Parte 5, ficha vila.simao |
| `35-elenco.84.3` | 84 | O Rui conta as árvores. Eu só peço desculpa a elas. | Parte 5, ficha vila.simao |
| `35-elenco.84.4` | 84 | A Aldonça canta bem, né? Digo. A cerveja. | Parte 5, ficha vila.simao |
| `35-elenco.84.5` | 84 | Fico até ela fechar as tinas. Por segurança. | Parte 5, ficha vila.simao |
| `35-elenco.84.6` | 84 | Meu ombro chove antes. | Parte 5, ficha vila.simao |
| `35-elenco.84.7` | 84 | A árvore que eu segurei falou obrigada. Com voz de velha. | Parte 5, ficha vila.simao |
| `35-elenco.84.8` | 84 | Fiz um banco pra dois. Ela sentou sozinha, sem querer. | Parte 5, ficha vila.simao |
| `35-elenco.84.9` | 84 | Sentou comigo. Cantou a música que não cantava. Não respirei. | Parte 5, ficha vila.simao |
| `35-elenco.85.1` | 85 | Brás | Parte 5, ficha vila.bras |
| `35-elenco.85.2` | 85 | o Devolvido | Parte 5, ficha vila.bras |
| `35-elenco.85.3` | 85 | o homem que olha através de você | Parte 5, ficha vila.bras |
| `35-elenco.85.4` | 85 | alpendre da capela | Parte 5, ficha vila.bras |
| `35-elenco.85.5` | 85 | nenhum, desde que voltou | Parte 5, ficha vila.bras |
| `35-elenco.85.6` | 85 | dá a ele onde dormir | Parte 5, ficha vila.bras |
| `35-elenco.85.7` | 85 | benze todo dia, sem dizer por quê | Parte 5, ficha vila.bras |
| `35-elenco.85.8` | 85 | Repete frases que você vai dizer. | Parte 5, ficha vila.bras |
| `35-elenco.85.9` | 85 | Sumiu na névoa três anos. Voltou com a barba do mesmo tamanho. | Parte 5, ficha vila.bras |
| `35-elenco.86.1` | 86 | “Quem é você?” Você ia dizer isso. | Parte 5, ficha vila.bras |
| `35-elenco.86.2` | 86 | Lá dentro é sempre a mesma tarde. | Parte 5, ficha vila.bras |
| `35-elenco.86.3` | 86 | Eu não voltei. Eu fui devolvido. Tem diferença. | Parte 5, ficha vila.bras |
| `35-elenco.86.4` | 86 | Ela conhece o seu nome. Acha bonito. | Parte 5, ficha vila.bras |
| `35-elenco.86.5` | 86 | Agora. Escuta. Agora não. Agora. | Parte 5, ficha vila.bras |
| `35-elenco.86.6` | 86 | Frio? Isto é só o tempo. O frio é outro. | Parte 5, ficha vila.bras |
| `35-elenco.86.7` | 86 | Perguntaram quem eu queria que viesse no meu lugar. Eu disse. Não vou dizer quem. | Parte 5, ficha vila.bras |
| `35-elenco.86.8` | 86 | Lembrei o nome da minha mãe. Durou a manhã toda. | Parte 5, ficha vila.bras |
| `35-elenco.86.9` | 86 | Chorei hoje. De tristeza comum. O padre disse que é ótimo sinal. | Parte 5, ficha vila.bras |
| `35-elenco.87.1` | 87 | Mateus Vau | Parte 5, ficha vila.mateus |
| `35-elenco.87.2` | 87 | o Guarda do Sul | Parte 5, ficha vila.mateus |
| `35-elenco.87.3` | 87 | o guarda do portão sul | Parte 5, ficha vila.mateus |
| `35-elenco.87.4` | 87 | guarita sul | Parte 5, ficha vila.mateus |
| `35-elenco.87.5` | 87 | guarda do portão sul | Parte 5, ficha vila.mateus |
| `35-elenco.87.6` | 87 | divide a guarda | Parte 5, ficha vila.mateus |
| `35-elenco.87.7` | 87 | espera por ela, finge que não | Parte 5, ficha vila.mateus |
| `35-elenco.87.8` | 87 | Conta os sinos em voz alta. | Parte 5, ficha vila.mateus |
| `35-elenco.87.9` | 87 | Nasceu na guarita, numa noite de cerco. Nunca dormiu fora dela. | Parte 5, ficha vila.mateus |
| `35-elenco.88.1` | 88 | Estranho não sai sem sino, sem luz e sem juízo. | Parte 5, ficha vila.mateus |
| `35-elenco.88.2` | 88 | Sul é campo e rio. Campo tem lobo, rio tem o Rei. Escolhe. | Parte 5, ficha vila.mateus |
| `35-elenco.88.3` | 88 | Se a Zulmira passar, me avisa. Pelo registro. Só pelo registro. | Parte 5, ficha vila.mateus |
| `35-elenco.88.4` | 88 | Volta antes de escurecer, ouviu? | Parte 5, ficha vila.mateus |
| `35-elenco.88.5` | 88 | Daqui não passa vela nem gente. | Parte 5, ficha vila.mateus |
| `35-elenco.88.6` | 88 | O rio fumega de manhã. Bonito. Não chega perto. | Parte 5, ficha vila.mateus |
| `35-elenco.88.7` | 88 | Deixei um passar, no cerco. Era criança. Acho que era criança. | Parte 5, ficha vila.mateus |
| `35-elenco.88.8` | 88 | Escrevi uma carta pra Zulmira. Ela que entrega as cartas. Entende o problema? | Parte 5, ficha vila.mateus |
| `35-elenco.88.9` | 88 | Ela leu na minha frente. Guardou no bolso de dentro. | Parte 5, ficha vila.mateus |
| `35-elenco.89.1` | 89 | Irmão Calisto | Parte 5, ficha vila.calisto |
| `35-elenco.89.2` | 89 | o Peregrino | Parte 5, ficha vila.calisto |
| `35-elenco.89.3` | 89 | o homem descalço na estrada | Parte 5, ficha vila.calisto |
| `35-elenco.89.4` | 89 | a estrada | Parte 5, ficha vila.calisto |
| `35-elenco.89.5` | 89 | não confia nele | Parte 5, ficha vila.calisto |
| `35-elenco.89.6` | 89 | Agradece por tudo, até pela pedra no pé. | Parte 5, ficha vila.calisto |
| `35-elenco.89.7` | 89 | Caminha até uma igreja que, segundo o mapa dele, fica debaixo da nossa. | Parte 5, ficha vila.calisto |
| `35-elenco.90.1` | 90 | Bendita a pedra, bendito o pé. Maldita a pressa. | Parte 5, ficha vila.calisto |
| `35-elenco.90.2` | 90 | Meu mapa é de 1180. As igrejas eram mais fundas. | Parte 5, ficha vila.calisto |
| `35-elenco.90.3` | 90 | Dou a bênção por pão. Ou por nada, se não houver pão. | Parte 5, ficha vila.calisto |
| `35-elenco.90.4` | 90 | O Anselmo engordou. Não diga que fui eu. | Parte 5, ficha vila.calisto |
| `35-elenco.90.5` | 90 | Rezo alto, para eles saberem onde não vir. | Parte 5, ficha vila.calisto |
| `35-elenco.90.6` | 90 | Pé descalço aprende. Devagar, mas aprende. | Parte 5, ficha vila.calisto |
| `35-elenco.90.7` | 90 | A igreja que eu procuro foi enterrada de propósito. Com a missa no meio. | Parte 5, ficha vila.calisto |
| `35-elenco.90.8` | 90 | Pedi ao Anselmo para descer. Ele rezou e disse não. Nessa ordem. | Parte 5, ficha vila.calisto |
| `35-elenco.90.9` | 90 | Ajoelhei em cima, onde ela está. Cantaram comigo. De baixo. | Parte 5, ficha vila.calisto |
| `35-elenco.91.1` | 91 | Zulmira | Parte 5, ficha vila.zulmira |
| `35-elenco.91.2` | 91 | Passo-Largo | Parte 5, ficha vila.zulmira |
| `35-elenco.91.3` | 91 | a mulher que nunca para de andar | Parte 5, ficha vila.zulmira |
| `35-elenco.91.4` | 91 | nenhuma, por gosto | Parte 5, ficha vila.zulmira |
| `35-elenco.91.5` | 91 | sabe que ele espera | Parte 5, ficha vila.zulmira |
| `35-elenco.91.6` | 91 | cruza na estrada | Parte 5, ficha vila.zulmira |
| `35-elenco.91.7` | 91 | Fala no ritmo do passo. | Parte 5, ficha vila.zulmira |
| `35-elenco.91.8` | 91 | A única que sai e volta. Diz que é porque nunca olha se está saindo. | Parte 5, ficha vila.zulmira |
| `35-elenco.92.1` | 92 | Anda comigo ou fala depressa. | Parte 5, ficha vila.zulmira |
| `35-elenco.92.2` | 92 | Carta de lá chega molhada. Não chove lá. | Parte 5, ficha vila.zulmira |
| `35-elenco.92.3` | 92 | Segredo? Não conto passos. Quem conta, volta no meio. | Parte 5, ficha vila.zulmira |
| `35-elenco.92.4` | 92 | O Mateus perguntou de mim? Pelo registro, imagino. | Parte 5, ficha vila.zulmira |
| `35-elenco.92.5` | 92 | De noite eu durmo em árvore. Nunca na mesma. | Parte 5, ficha vila.zulmira |
| `35-elenco.92.6` | 92 | Barro segura. Corre na grama. | Parte 5, ficha vila.zulmira |
| `35-elenco.92.7` | 92 | Metade das cartas que eu levo é para gente que já morreu. Alguém assina por eles. | Parte 5, ficha vila.zulmira |
| `35-elenco.92.8` | 92 | Tem uma carta sem destino no meu bolso. É a letra do Mateus. | Parte 5, ficha vila.zulmira |
| `35-elenco.92.9` | 92 | Li. Ele escreve mal e diz bem. Fico até domingo. | Parte 5, ficha vila.zulmira |
| `35-elenco.93.1` | 93 | Davi | Parte 5, ficha vila.davi |
| `35-elenco.93.2` | 93 | o Fugido | Parte 5, ficha vila.davi |
| `35-elenco.93.3` | 93 | o rapaz escondido atrás das pedras | Parte 5, ficha vila.davi |
| `35-elenco.93.4` | 93 | mata a sudoeste | Parte 5, ficha vila.davi |
| `35-elenco.93.5` | 93 | deve a ela | Parte 5, ficha vila.davi |
| `35-elenco.93.6` | 93 | é procurado por ele | Parte 5, ficha vila.davi |
| `35-elenco.93.7` | 93 | Ouve passos que não existem. Às vezes existem. | Parte 5, ficha vila.davi |
| `35-elenco.93.8` | 93 | Roubou o livro de registro do portão. Nele, o próprio nome saía e não voltava. | Parte 5, ficha vila.davi |
| `35-elenco.94.1` | 94 | Não grita. Por favor. Não grita. | Parte 5, ficha vila.davi |
| `35-elenco.94.2` | 94 | Se perguntarem, você viu um cervo. | Parte 5, ficha vila.davi |
| `35-elenco.94.3` | 94 | Tem comida? Eu pago. Um dia. | Parte 5, ficha vila.davi |
| `35-elenco.94.4` | 94 | O livro diz que eu morri em outubro. Então quem é que está com fome? | Parte 5, ficha vila.davi |
| `35-elenco.94.5` | 94 | De noite eles andam em fila. Eu conto e não respiro. | Parte 5, ficha vila.davi |
| `35-elenco.94.6` | 94 | Fogo, não posso. Vão ver. Fala perto, aquece. | Parte 5, ficha vila.davi |
| `35-elenco.94.7` | 94 | Seu nome está no livro. Entrada, sim. A data é do ano que vem. | Parte 5, ficha vila.davi |
| `35-elenco.94.8` | 94 | Vou devolver o livro. Quando eu souber ler a última página. | Parte 5, ficha vila.davi |
| `35-elenco.94.9` | 94 | A última página era em branco. Escrevi “voltou”. E voltei. | Parte 5, ficha vila.davi |
| `35-elenco.95.1` | 95 | Catarina Dente-de-Ouro | Parte 5, ficha vila.catarina |
| `35-elenco.95.2` | 95 | a Chefe | Parte 5, ficha vila.catarina |
| `35-elenco.95.3` | 95 | a mulher sentada na melhor pedra | Parte 5, ficha vila.catarina |
| `35-elenco.95.4` | 95 | ruínas a nordeste | Parte 5, ficha vila.catarina |
| `35-elenco.95.5` | 95 | chefe dos ladrões | Parte 5, ficha vila.catarina |
| `35-elenco.95.6` | 95 | lutaram do mesmo lado uma vez | Parte 5, ficha vila.catarina |
| `35-elenco.95.7` | 95 | confia nele de dia | Parte 5, ficha vila.catarina |
| `35-elenco.95.8` | 95 | Educada como faca limpa. | Parte 5, ficha vila.catarina |
| `35-elenco.95.9` | 95 | Era professora na vila velha. Ensina os dela a ler. Com bilhetes de resgate. | Parte 5, ficha vila.catarina |
| `35-elenco.96.1` | 96 | Chegou andando e com as mãos à vista. Boa educação é rara. | Parte 5, ficha vila.catarina |
| `35-elenco.96.2` | 96 | Não roubamos a vila. A vila perde coisas. | Parte 5, ficha vila.catarina |
| `35-elenco.96.3` | 96 | Todos aqui sabem ler. Pergunte na sua praça quantos. | Parte 5, ficha vila.catarina |
| `35-elenco.96.4` | 96 | O Vasco ainda conta as saídas? Conte que há uma nova. | Parte 5, ficha vila.catarina |
| `35-elenco.96.5` | 96 | De noite trabalhamos. Você está no nosso escritório. | Parte 5, ficha vila.catarina |
| `35-elenco.96.6` | 96 | Frio faz gente honesta roubar lenha. Nós vendemos. | Parte 5, ficha vila.catarina |
| `35-elenco.96.7` | 96 | O ouro do dente é do Capitão Heitor. Ele mesmo me deu. Depois de sumir. | Parte 5, ficha vila.catarina |
| `35-elenco.96.8` | 96 | Estou cansada de ruína. Uma escola tem janelas. | Parte 5, ficha vila.catarina |
| `35-elenco.96.9` | 96 | O padre me ofereceu a sacristia, às terças. Aceitei. Ria e eu corto você. | Parte 5, ficha vila.catarina |
| `35-elenco.97.1` | 97 | Nico Coruja | Parte 5, ficha vila.nico |
| `35-elenco.97.2` | 97 | o Vigia | Parte 5, ficha vila.nico |
| `35-elenco.97.3` | 97 | o rapaz magro em cima do muro | Parte 5, ficha vila.nico |
| `35-elenco.97.4` | 97 | ruínas a nordeste | Parte 5, ficha vila.nico |
| `35-elenco.97.5` | 97 | vigia dos ladrões | Parte 5, ficha vila.nico |
| `35-elenco.97.6` | 97 | ensinou a ler | Parte 5, ficha vila.nico |
| `35-elenco.97.7` | 97 | assobiam um pro outro, sem saber quem | Parte 5, ficha vila.nico |
| `35-elenco.97.8` | 97 | Assobia em código. Esquece o código. | Parte 5, ficha vila.nico |
| `35-elenco.97.9` | 97 | Assobia de noite para a vila. Alguém responde. Ele acha que é a névoa. | Parte 5, ficha vila.nico |
| `35-elenco.98.1` | 98 | Alto! Quem... ah. Já passou. Droga. | Parte 5, ficha vila.nico |
| `35-elenco.98.2` | 98 | Vi você da curva. E da outra curva. Você anda em curva. | Parte 5, ficha vila.nico |
| `35-elenco.98.3` | 98 | Assobio e respondem. Três curtos. Não sei o que significa. | Parte 5, ficha vila.nico |
| `35-elenco.98.4` | 98 | Dormi não. Descansei os olhos no serviço. | Parte 5, ficha vila.nico |
| `35-elenco.98.5` | 98 | Psst. Não olha pra cima. Já olhou. | Parte 5, ficha vila.nico |
| `35-elenco.98.6` | 98 | Trocava a lua por uma sopa do Baltasar. | Parte 5, ficha vila.nico |
| `35-elenco.98.7` | 98 | Eu abri o portão norte uma vez. Só pra ver se abria. | Parte 5, ficha vila.nico |
| `35-elenco.98.8` | 98 | Responderam com nome hoje. “Cosme”, em assobio. Dá pra fazer nome! | Parte 5, ficha vila.nico |
| `35-elenco.98.9` | 98 | Vamos nos encontrar na curva. De dia. Levo a Coruja. É um gato. | Parte 5, ficha vila.nico |
| `35-elenco.99.1` | 99 | Baltasar Panela | Parte 5, ficha vila.baltasar |
| `35-elenco.99.2` | 99 | o Cozinheiro | Parte 5, ficha vila.baltasar |
| `35-elenco.99.3` | 99 | o homem gordo que mexe um caldeirão | Parte 5, ficha vila.baltasar |
| `35-elenco.99.4` | 99 | ruínas a nordeste | Parte 5, ficha vila.baltasar |
| `35-elenco.99.5` | 99 | cozinheiro dos ladrões | Parte 5, ficha vila.baltasar |
| `35-elenco.99.6` | 99 | foi aprendiz dele | Parte 5, ficha vila.baltasar |
| `35-elenco.99.7` | 99 | tem medo de salgar errado | Parte 5, ficha vila.baltasar |
| `35-elenco.99.8` | 99 | Chora cortando cebola. Diz que é a cebola. | Parte 5, ficha vila.baltasar |
| `35-elenco.99.9` | 99 | Cozinhava para o bispo. Fugiu na noite em que pediram um prato para muitos que já não comiam. | Parte 5, ficha vila.baltasar |
| `35-elenco.100.1` | 100 | Prova isto. Se morrer, era o cogumelo. | Parte 5, ficha vila.baltasar |
| `35-elenco.100.2` | 100 | Segredo da sopa é osso. Segredo do osso, não pergunta. | Parte 5, ficha vila.baltasar |
| `35-elenco.100.3` | 100 | O Bento ainda assa um a mais? Que saudade do pão de ontem. | Parte 5, ficha vila.baltasar |
| `35-elenco.100.4` | 100 | Sal, sal, sal. Todo crime começa por falta de sal. | Parte 5, ficha vila.baltasar |
| `35-elenco.100.5` | 100 | Fogo baixo. Panela tampada. Boca também. | Parte 5, ficha vila.baltasar |
| `35-elenco.100.6` | 100 | Caldo gordo. Come de pé, é mais rápido. | Parte 5, ficha vila.baltasar |
| `35-elenco.100.7` | 100 | O banquete do bispo tinha cem lugares. Servi todos. Só eu tinha sombra. | Parte 5, ficha vila.baltasar |
| `35-elenco.100.8` | 100 | Escrevi a receita do pão do Bento. Ficou faltando uma coisa. Não sei qual. | Parte 5, ficha vila.baltasar |
| `35-elenco.100.9` | 100 | Era esperar. Mandei um pra ele. Mandou dois de volta. | Parte 5, ficha vila.baltasar |
| `35-elenco.101.1` | 101 | Duarte | Parte 5, ficha vila.duarte |
| `35-elenco.101.2` | 101 | Sem-Pergunta | Parte 5, ficha vila.duarte |
| `35-elenco.101.3` | 101 | o homem que olha suas mãos | Parte 5, ficha vila.duarte |
| `35-elenco.101.4` | 101 | ruínas a nordeste | Parte 5, ficha vila.duarte |
| `35-elenco.101.5` | 101 | compra gema dele | Parte 5, ficha vila.duarte |
| `35-elenco.101.6` | 101 | desconfia que ela desconfia | Parte 5, ficha vila.duarte |
| `35-elenco.101.7` | 101 | Começa toda frase pelo meio. | Parte 5, ficha vila.duarte |
| `35-elenco.101.8` | 101 | Vendeu o mesmo sino três vezes. Ao mesmo dono. | Parte 5, ficha vila.duarte |
| `35-elenco.102.1` | 102 | ...e não me conta de onde veio. Sério. Não conta. | Parte 5, ficha vila.duarte |
| `35-elenco.102.2` | 102 | ...porque dono é quem está segurando. | Parte 5, ficha vila.duarte |
| `35-elenco.102.3` | 102 | ...e a Marta manda lembranças. Ela diz que não manda. | Parte 5, ficha vila.duarte |
| `35-elenco.102.4` | 102 | ...oitenta por cento do preço, se você não fizer essa cara. | Parte 5, ficha vila.duarte |
| `35-elenco.102.5` | 102 | ...de noite é mais barato. Por razões. | Parte 5, ficha vila.duarte |
| `35-elenco.102.6` | 102 | ...molhado desconta. | Parte 5, ficha vila.duarte |
| `35-elenco.102.7` | 102 | ...o badalo da capela passou por aqui. Comprei. De manhã tinha ido embora andando. | Parte 5, ficha vila.duarte |
| `35-elenco.102.8` | 102 | ...pensei em loja. Com porta. Com placa! | Parte 5, ficha vila.duarte |
| `35-elenco.102.9` | 102 | ...pus a placa. Catarina leu em voz alta. Corrigiu a vírgula. | Parte 5, ficha vila.duarte |
| `35-elenco.103.1` | 103 | O Cobrador | Parte 5, ficha vila.cobrador |
| `35-elenco.103.2` | 103 | do Pacto | Parte 5, ficha vila.cobrador |
| `35-elenco.103.3` | 103 | o eremita que escreve no ar | Parte 5, ficha vila.cobrador |
| `35-elenco.103.4` | 103 | sopé da montanha | Parte 5, ficha vila.cobrador |
| `35-elenco.103.5` | 103 | cobra o que foi prometido | Parte 5, ficha vila.cobrador |
| `35-elenco.103.6` | 103 | ela sabe o que ele cobra | Parte 5, ficha vila.cobrador |
| `35-elenco.103.7` | 103 | assinou por outra pessoa | Parte 5, ficha vila.cobrador |
| `35-elenco.103.8` | 103 | Cordial. Lê cláusulas de memória. | Parte 5, ficha vila.cobrador |
| `35-elenco.103.9` | 103 | A vila prometeu algo em troca dos sinos. Ninguém lembra o quê. Ele lembra. | Parte 5, ficha vila.cobrador |
| `35-elenco.104.1` | 104 | Você não está na lista. Interessante. Espere, deixe-me olhar de novo. | Parte 5, ficha vila.cobrador |
| `35-elenco.104.2` | 104 | Não cobro de quem não deve. É uma conversa curta com quase ninguém. | Parte 5, ficha vila.cobrador |
| `35-elenco.104.3` | 104 | Cláusula quarta: o sétimo acorda. Parabéns. | Parte 5, ficha vila.cobrador |
| `35-elenco.104.4` | 104 | Atraso não é recusa. Eu espero bem. | Parte 5, ficha vila.cobrador |
| `35-elenco.104.5` | 104 | A esta hora eu não estou aqui. Volte e eu estarei. | Parte 5, ficha vila.cobrador |
| `35-elenco.104.6` | 104 | Inverno é juro. | Parte 5, ficha vila.cobrador |
| `35-elenco.104.7` | 104 | Prometeram um nome por ano. Pararam de mandar. Então os nomes passaram a ir sozinhos. | Parte 5, ficha vila.cobrador |
| `35-elenco.104.8` | 104 | Quitéria pediu prazo. Dou prazo. Gosto dela. Não conte. | Parte 5, ficha vila.cobrador |
| `35-elenco.104.9` | 104 | Rasguei uma folha. Uma. Ninguém vai sentir falta de uma dívida. | Parte 5, ficha vila.cobrador |
| `35-elenco.105.1` | 105 | O Comerciante da Névoa | Parte 5, ficha vila.nevoa |
| `35-elenco.105.2` | 105 | O Comerciante da Névoa | Parte 5, ficha vila.nevoa |
| `35-elenco.105.3` | 105 | sem nome que se saiba | Parte 5, ficha vila.nevoa |
| `35-elenco.105.4` | 105 | o homem que chegou com a névoa | Parte 5, ficha vila.nevoa |
| `35-elenco.105.5` | 105 | recusou comprar dele uma vez | Parte 5, ficha vila.nevoa |
| `35-elenco.105.6` | 105 | cumprimentam-se de longe | Parte 5, ficha vila.nevoa |
| `35-elenco.105.7` | 105 | Sabe o preço antes da pergunta. | Parte 5, ficha vila.nevoa |
| `35-elenco.105.8` | 105 | Monta a banca onde a névoa abre. Nunca foi visto chegando. | Parte 5, ficha vila.nevoa |
| `35-elenco.106.1` | 106 | O preço já estava certo antes de você chegar. | Parte 5, ficha vila.nevoa |
| `35-elenco.106.2` | 106 | Não vendo o que você quer. Vendo o que vai querer. | Parte 5, ficha vila.nevoa |
| `35-elenco.106.3` | 106 | Moeda serve. Lembrança também, mas hoje só moeda. | Parte 5, ficha vila.nevoa |
| `35-elenco.106.4` | 106 | Amanhã eu não estive aqui. | Parte 5, ficha vila.nevoa |
| `35-elenco.106.5` | 106 | É a melhor hora para comprar luz. | Parte 5, ficha vila.nevoa |
| `35-elenco.106.6` | 106 | O tempo é problema de quem fica. | Parte 5, ficha vila.nevoa |
| `35-elenco.106.7` | 106 | Você já comprou comigo. Pagou com a memória de ter comprado. | Parte 5, ficha vila.nevoa |
| `35-elenco.106.8` | 106 | Segunda vez. Você melhorou o aperto de mão. | Parte 5, ficha vila.nevoa |
| `35-elenco.106.9` | 106 | Desta vez não vai esquecer. É o brinde. | Parte 5, ficha vila.nevoa |
| `35-elenco.108.1` | 108 | João da Mó | Parte 5, ficha vila.nevoa |
| `35-elenco.108.2` | 108 | moleiro, irmão de Gaspar | Parte 5, ficha vila.nevoa |
| `35-elenco.108.3` | 108 | Entrou na névoa com o irmão. Um dos dois voltou. | Parte 5, ficha vila.nevoa |
| `35-elenco.108.4` | 108 | Beatriz | Parte 5, ficha vila.nevoa |
| `35-elenco.108.5` | 108 | filha de Elias, o Sineiro, nove anos | Parte 5, ficha vila.nevoa |
| `35-elenco.108.6` | 108 | Corria na frente do toque. Sumiu na noite dos treze. | Parte 5, ficha vila.nevoa |
| `35-elenco.108.7` | 108 | Capitão Heitor | Parte 5, ficha vila.nevoa |
| `35-elenco.108.8` | 108 | guarda do portão norte, marido de Inês | Parte 5, ficha vila.nevoa |
| `35-elenco.108.9` | 108 | Foi fechar o portão. O portão estava fechado por fora. | Parte 5, ficha vila.nevoa |
| `35-elenco.108.10` | 108 | Irmão Justino | Parte 5, ficha vila.nevoa |
| `35-elenco.108.11` | 108 | sacristão antes do padre Anselmo | Parte 5, ficha vila.nevoa |
| `35-elenco.108.12` | 108 | Guardava a chave da cripta. A chave voltou sozinha. | Parte 5, ficha vila.nevoa |
| `35-elenco.108.13` | 108 | Rogério Curtume | Parte 5, ficha vila.nevoa |
| `35-elenco.108.14` | 108 | irmão de Nuno | Parte 5, ficha vila.nevoa |
| `35-elenco.108.15` | 108 | Dizem que foi o urso. | Parte 5, ficha vila.nevoa |

## `src/v8/35b-salmoura-elenco.js`

| ID | Linha | Texto atual | Destino |
|---|---:|---|---|
| `35b-salmoura-elenco.6.1` | 6 | Belmiro Três-Cascos | Parte 5, ficha salmoura.belmiro |
| `35b-salmoura-elenco.6.2` | 6 | o Dono dos Barcos | Parte 5, ficha salmoura.belmiro |
| `35b-salmoura-elenco.6.3` | 6 | o homem que conta barcos em voz baixa | Parte 5, ficha salmoura.belmiro |
| `35b-salmoura-elenco.6.4` | 6 | casa grande do ramo leste | Parte 5, ficha salmoura.belmiro |
| `35b-salmoura-elenco.6.5` | 6 | dono de nove dos catorze barcos | Parte 5, ficha salmoura.belmiro |
| `35b-salmoura-elenco.6.6` | 6 | deve a ela mais do que tem | Parte 5, ficha salmoura.belmiro |
| `35b-salmoura-elenco.6.7` | 6 | paga atrasado e reclama do prego | Parte 5, ficha salmoura.belmiro |
| `35b-salmoura-elenco.6.8` | 6 | Nunca diz quantos são os barcos sem olhar para conferir. | Parte 5, ficha salmoura.belmiro |
| `35b-salmoura-elenco.6.9` | 6 | Herdou um casco e um nome na tábua do mastro. O nome era do irmão. | Parte 5, ficha salmoura.belmiro |
| `35b-salmoura-elenco.7.1` | 7 | Veio a pé? Pela água a gente vê quem chega. A pé, só ouve. | Parte 5, ficha salmoura.belmiro |
| `35b-salmoura-elenco.7.2` | 7 | Catorze cascos. Ontem eram catorze também. Eu olho todo dia. | Parte 5, ficha salmoura.belmiro |
| `35b-salmoura-elenco.7.3` | 7 | Madeira falta, ferro falta. Peixe sobra. Ninguém constrói barco de peixe. | Parte 5, ficha salmoura.belmiro |
| `35b-salmoura-elenco.7.4` | 7 | Aqui não tem dono. Tem quem empresta barco. | Parte 5, ficha salmoura.belmiro |
| `35b-salmoura-elenco.7.5` | 7 | Quem rema de noite, rema sozinho na volta. | Parte 5, ficha salmoura.belmiro |
| `35b-salmoura-elenco.7.6` | 7 | Lago crespo. Hoje ele está pensando. | Parte 5, ficha salmoura.belmiro |
| `35b-salmoura-elenco.7.7` | 7 | Todo ano alguém tira o palito curto. Eu seguro os palitos. Nunca me pediram para mostrar a mão fechada. | Parte 5, ficha salmoura.belmiro |
| `35b-salmoura-elenco.7.8` | 7 | O irmão da tábua fui eu que empurrei. Não. Fui eu que não puxei. Na água é igual. | Parte 5, ficha salmoura.belmiro |
| `35b-salmoura-elenco.7.9` | 7 | Este ano quebrei os palitos. Estão todos do mesmo tamanho. Agora tenho medo de junho. | Parte 5, ficha salmoura.belmiro |
| `35b-salmoura-elenco.8.1` | 8 | Leocádia Conta-Certa | Parte 5, ficha salmoura.leocadia |
| `35b-salmoura-elenco.8.2` | 8 | a Credora | Parte 5, ficha salmoura.leocadia |
| `35b-salmoura-elenco.8.3` | 8 | a mulher do caderno de capa molhada | Parte 5, ficha salmoura.leocadia |
| `35b-salmoura-elenco.8.4` | 8 | sobrado do ramo leste | Parte 5, ficha salmoura.leocadia |
| `35b-salmoura-elenco.8.5` | 8 | empresta, anota, espera | Parte 5, ficha salmoura.leocadia |
| `35b-salmoura-elenco.8.6` | 8 | é dona dele, na prática | Parte 5, ficha salmoura.leocadia |
| `35b-salmoura-elenco.8.7` | 8 | trocaram cartas, uma vez | Parte 5, ficha salmoura.leocadia |
| `35b-salmoura-elenco.8.8` | 8 | perdoou a dívida dela e nunca disse por quê | Parte 5, ficha salmoura.leocadia |
| `35b-salmoura-elenco.8.9` | 8 | Escreve enquanto você fala. Escreve mais do que você falou. | Parte 5, ficha salmoura.leocadia |
| `35b-salmoura-elenco.8.10` | 8 | Chegou com um caderno em branco. Em doze anos, a cidade inteira coube nele. | Parte 5, ficha salmoura.leocadia |
| `35b-salmoura-elenco.9.1` | 9 | Nome completo. É só para o caso de você voltar devendo. | Parte 5, ficha salmoura.leocadia |
| `35b-salmoura-elenco.9.2` | 9 | Dívida boa é a que ninguém paga. Essa segura a pessoa. | Parte 5, ficha salmoura.leocadia |
| `35b-salmoura-elenco.9.3` | 9 | Compro o que pesa pouco e conta muito. | Parte 5, ficha salmoura.leocadia |
| `35b-salmoura-elenco.9.4` | 9 | Não cobro juro de viúva. Cobro do barco. | Parte 5, ficha salmoura.leocadia |
| `35b-salmoura-elenco.9.5` | 9 | De noite eu leio o caderno. Dorme-se bem, sabendo. | Parte 5, ficha salmoura.leocadia |
| `35b-salmoura-elenco.9.6` | 9 | Papel não gosta de chuva. Fala depressa. | Parte 5, ficha salmoura.leocadia |
| `35b-salmoura-elenco.9.7` | 9 | Há uma folha do caderno que não é minha letra. Lista de nomes, um por ano. O próximo já está escrito, mas a tinta não seca. | Parte 5, ficha salmoura.leocadia |
| `35b-salmoura-elenco.9.8` | 9 | Perdoei a Perpétua porque o nome da filha dela estava na folha, antes do acidente. Eu li e não avisei. | Parte 5, ficha salmoura.leocadia |
| `35b-salmoura-elenco.9.9` | 9 | Arranquei a folha. Dei ao lago. De manhã estava seca, em cima da mesa. | Parte 5, ficha salmoura.leocadia |
| `35b-salmoura-elenco.10.1` | 10 | Onofre Pavio | Parte 5, ficha salmoura.onofre |
| `35b-salmoura-elenco.10.2` | 10 | o Faroleiro | Parte 5, ficha salmoura.onofre |
| `35b-salmoura-elenco.10.3` | 10 | o velho de sobrancelha queimada | Parte 5, ficha salmoura.onofre |
| `35b-salmoura-elenco.10.4` | 10 | o farol | Parte 5, ficha salmoura.onofre |
| `35b-salmoura-elenco.10.5` | 10 | acende e apaga o farol | Parte 5, ficha salmoura.onofre |
| `35b-salmoura-elenco.10.6` | 10 | acena com a luz quando ele volta | Parte 5, ficha salmoura.onofre |
| `35b-salmoura-elenco.10.7` | 10 | só ela acerta o pavio do farol | Parte 5, ficha salmoura.onofre |
| `35b-salmoura-elenco.10.8` | 10 | Conta nove entre uma frase e outra, e nem percebe. | Parte 5, ficha salmoura.onofre |
| `35b-salmoura-elenco.10.9` | 10 | Acende há quarenta anos. Uma noite não acendeu. Voltaram todos, menos os que eram esperados. | Parte 5, ficha salmoura.onofre |
| `35b-salmoura-elenco.11.1` | 11 | A luz não é para quem chega. É para quem foi. | Parte 5, ficha salmoura.onofre |
| `35b-salmoura-elenco.11.2` | 11 | Quem volta de noite mira o Ombro do Rio Frio. Ele fica escuro contra as estrelas, e o farol fica embaixo dele. | Parte 5, ficha salmoura.onofre |
| `35b-salmoura-elenco.11.3` | 11 | Três acesos, um apagado, um aceso curto. É um nome, se você souber ler. | Parte 5, ficha salmoura.onofre |
| `35b-salmoura-elenco.11.4` | 11 | Azeite de peixe. Fede, mas não mente. | Parte 5, ficha salmoura.onofre |
| `35b-salmoura-elenco.11.5` | 11 | Daqui de cima se vê a capela. Ela também vê. | Parte 5, ficha salmoura.onofre |
| `35b-salmoura-elenco.11.6` | 11 | De noite eu não converso. Conto. | Parte 5, ficha salmoura.onofre |
| `35b-salmoura-elenco.11.7` | 11 | Com névoa eu acendo mais cedo. Eles andam mais cedo também. | Parte 5, ficha salmoura.onofre |
| `35b-salmoura-elenco.11.8` | 11 | O nome que o farol escreve é de minha mulher. Faz trinta e um anos que ela responde. Do outro lado do lago não há farol nenhum. | Parte 5, ficha salmoura.onofre |
| `35b-salmoura-elenco.11.9` | 11 | Uma noite respondi errado, de propósito. A luz de lá ficou apagada uma semana. Chorei como menino. | Parte 5, ficha salmoura.onofre |
| `35b-salmoura-elenco.11.10` | 11 | Ontem ela escreveu o seu nome. O seu. Achei que devia saber. | Parte 5, ficha salmoura.onofre |
| `35b-salmoura-elenco.12.1` | 12 | Rosalva da Rede | Parte 5, ficha salmoura.rosalva |
| `35b-salmoura-elenco.12.2` | 12 | a Redeira | Parte 5, ficha salmoura.rosalva |
| `35b-salmoura-elenco.12.3` | 12 | a mulher de dedos cortados de linha | Parte 5, ficha salmoura.rosalva |
| `35b-salmoura-elenco.12.4` | 12 | primeira casa do ramo de baixo | Parte 5, ficha salmoura.rosalva |
| `35b-salmoura-elenco.12.5` | 12 | faz e remenda rede | Parte 5, ficha salmoura.rosalva |
| `35b-salmoura-elenco.12.6` | 12 | marido, quando ele está em terra | Parte 5, ficha salmoura.rosalva |
| `35b-salmoura-elenco.12.7` | 12 | aprendeu o nó com ela | Parte 5, ficha salmoura.rosalva |
| `35b-salmoura-elenco.12.8` | 12 | irmão mais velho | Parte 5, ficha salmoura.rosalva |
| `35b-salmoura-elenco.12.9` | 12 | Amarra qualquer coisa que fique parada na mesa. | Parte 5, ficha salmoura.rosalva |
| `35b-salmoura-elenco.12.10` | 12 | A rede dela não rebenta. Uma vez trouxe uma que ninguém tinha lançado. | Parte 5, ficha salmoura.rosalva |
| `35b-salmoura-elenco.13.1` | 13 | Segura esta ponta. Assim. Agora pode falar. | Parte 5, ficha salmoura.rosalva |
| `35b-salmoura-elenco.13.2` | 13 | Nó bom aperta quando puxam. Gente também. | Parte 5, ficha salmoura.rosalva |
| `35b-salmoura-elenco.13.3` | 13 | O Zeferino voltou com a rede cheia e calado. Prefiro vazia e contando. | Parte 5, ficha salmoura.rosalva |
| `35b-salmoura-elenco.13.4` | 13 | Lã da sua terra seca depressa. Linho daqui nunca secou. | Parte 5, ficha salmoura.rosalva |
| `35b-salmoura-elenco.13.5` | 13 | De noite a rede fica fora da água. Regra velha. | Parte 5, ficha salmoura.rosalva |
| `35b-salmoura-elenco.13.6` | 13 | Com chuva a linha encolhe. Ninguém pesca, todo mundo remenda. | Parte 5, ficha salmoura.rosalva |
| `35b-salmoura-elenco.13.7` | 13 | Achei cabelo na rede. Trançado. Era a trança que eu mesma faço, e minha menina nunca nasceu. | Parte 5, ficha salmoura.rosalva |
| `35b-salmoura-elenco.13.8` | 13 | Desfiz a trança, fio por fio. Doeu em mim, na cabeça. | Parte 5, ficha salmoura.rosalva |
| `35b-salmoura-elenco.13.9` | 13 | Agora faço as redes com um buraco no meio. Do tamanho de uma pessoa. Para quem quiser sair. | Parte 5, ficha salmoura.rosalva |
| `35b-salmoura-elenco.14.1` | 14 | Zeferino Linha-Funda | Parte 5, ficha salmoura.zeferino |
| `35b-salmoura-elenco.14.2` | 14 | o Pescador | Parte 5, ficha salmoura.zeferino |
| `35b-salmoura-elenco.14.3` | 14 | o homem sentado na beira do píer | Parte 5, ficha salmoura.zeferino |
| `35b-salmoura-elenco.14.4` | 14 | primeira casa do ramo de baixo | Parte 5, ficha salmoura.zeferino |
| `35b-salmoura-elenco.14.5` | 14 | pescador de fundo | Parte 5, ficha salmoura.zeferino |
| `35b-salmoura-elenco.14.6` | 14 | primo de longe, do lado da vila | Parte 5, ficha salmoura.zeferino |
| `35b-salmoura-elenco.14.7` | 14 | pescou com ele até o ano passado | Parte 5, ficha salmoura.zeferino |
| `35b-salmoura-elenco.14.8` | 14 | Responde olhando para a linha. | Parte 5, ficha salmoura.zeferino |
| `35b-salmoura-elenco.14.9` | 14 | Pesca onde ninguém pesca: em cima da capela. O peixe de lá vem com cera. | Parte 5, ficha salmoura.zeferino |
| `35b-salmoura-elenco.15.1` | 15 | Baixo. Ele está escutando a linha. | Parte 5, ficha salmoura.zeferino |
| `35b-salmoura-elenco.15.2` | 15 | Quarenta braças e não bate no fundo. No ano passado batia. | Parte 5, ficha salmoura.zeferino |
| `35b-salmoura-elenco.15.3` | 15 | Manda lembrança ao Dinis. Diz que aqui também olham de volta. | Parte 5, ficha salmoura.zeferino |
| `35b-salmoura-elenco.15.4` | 15 | Peixe com cera na boca a gente devolve. | Parte 5, ficha salmoura.zeferino |
| `35b-salmoura-elenco.15.5` | 15 | À noite puxam a linha de lá para cá. | Parte 5, ficha salmoura.zeferino |
| `35b-salmoura-elenco.15.6` | 15 | Chuva boa. Apaga o barulho que vem de baixo. | Parte 5, ficha salmoura.zeferino |
| `35b-salmoura-elenco.15.7` | 15 | Uma vez puxei e era uma mão. Fechada na linha, viva. Cortei. Desde então tem uma linha que aparece sozinha no píer. | Parte 5, ficha salmoura.zeferino |
| `35b-salmoura-elenco.15.8` | 15 | Amarrei um pão nessa linha. Puxaram devagar. Com educação. | Parte 5, ficha salmoura.zeferino |
| `35b-salmoura-elenco.15.9` | 15 | Hoje veio um papel: “frio”. Só isso. Mandei um cobertor. Não conta à Rosalva. | Parte 5, ficha salmoura.zeferino |
| `35b-salmoura-elenco.16.1` | 16 | Severo Fumaça | Parte 5, ficha salmoura.severo |
| `35b-salmoura-elenco.16.2` | 16 | o Defumador | Parte 5, ficha salmoura.severo |
| `35b-salmoura-elenco.16.3` | 16 | o homem que cheira a lenha molhada | Parte 5, ficha salmoura.severo |
| `35b-salmoura-elenco.16.4` | 16 | casa de fumo do ramo de baixo | Parte 5, ficha salmoura.severo |
| `35b-salmoura-elenco.16.5` | 16 | defuma peixe | Parte 5, ficha salmoura.severo |
| `35b-salmoura-elenco.16.6` | 16 | irmã | Parte 5, ficha salmoura.severo |
| `35b-salmoura-elenco.16.7` | 16 | compra sal dela e discute o grão | Parte 5, ficha salmoura.severo |
| `35b-salmoura-elenco.16.8` | 16 | trocou peixe por pão, antes de a estrada sumir | Parte 5, ficha salmoura.severo |
| `35b-salmoura-elenco.16.9` | 16 | Cheira a moeda antes de guardar. | Parte 5, ficha salmoura.severo |
| `35b-salmoura-elenco.16.10` | 16 | O fumeiro dele não apaga desde o avô. Nem no ano em que não houve peixe. | Parte 5, ficha salmoura.severo |
| `35b-salmoura-elenco.17.1` | 17 | Prova. Se gostar, custa. Se não gostar, custou. | Parte 5, ficha salmoura.severo |
| `35b-salmoura-elenco.17.2` | 17 | Peixe fresco dura um dia. Peixe meu dura uma estrada. | Parte 5, ficha salmoura.severo |
| `35b-salmoura-elenco.17.3` | 17 | Traz lenha de cima que eu pago bem. Aqui até tábua velha é de alguém. | Parte 5, ficha salmoura.severo |
| `35b-salmoura-elenco.17.4` | 17 | Tem um padeiro na vila, o Bento? Ainda assa um a mais? | Parte 5, ficha salmoura.severo |
| `35b-salmoura-elenco.17.5` | 17 | Fumeiro não dorme. Eu cochilo em pé. | Parte 5, ficha salmoura.severo |
| `35b-salmoura-elenco.17.6` | 17 | Fumaça baixa é chuva de três dias. | Parte 5, ficha salmoura.severo |
| `35b-salmoura-elenco.17.7` | 17 | No ano sem peixe o fumeiro ficou cheio. Pendurei. Ninguém perguntou o que era, e todos comeram. | Parte 5, ficha salmoura.severo |
| `35b-salmoura-elenco.17.8` | 17 | Faz vinte anos que não como carne do meu próprio gancho. | Parte 5, ficha salmoura.severo |
| `35b-salmoura-elenco.17.9` | 17 | Apaguei o fogo ontem. Uma hora. O mundo não acabou. Acendi de novo, com lenha sua. | Parte 5, ficha salmoura.severo |
| `35b-salmoura-elenco.18.1` | 18 | Benedita Sal-Grosso | Parte 5, ficha salmoura.benedita |
| `35b-salmoura-elenco.18.2` | 18 | a Salineira | Parte 5, ficha salmoura.benedita |
| `35b-salmoura-elenco.18.3` | 18 | a mulher de mãos brancas | Parte 5, ficha salmoura.benedita |
| `35b-salmoura-elenco.18.4` | 18 | casa do sal | Parte 5, ficha salmoura.benedita |
| `35b-salmoura-elenco.18.5` | 18 | raspa e vende sal | Parte 5, ficha salmoura.benedita |
| `35b-salmoura-elenco.18.6` | 18 | vende a ele e discute o grão | Parte 5, ficha salmoura.benedita |
| `35b-salmoura-elenco.18.7` | 18 | manda sal benzido para ela, quando há quem leve | Parte 5, ficha salmoura.benedita |
| `35b-salmoura-elenco.18.8` | 18 | Faz um risco de sal entre ela e quem não conhece. | Parte 5, ficha salmoura.benedita |
| `35b-salmoura-elenco.18.9` | 18 | Raspa o sal das tábuas da capela. É o único que não derrete na névoa. | Parte 5, ficha salmoura.benedita |
| `35b-salmoura-elenco.19.1` | 19 | Passa por cima do risco, não por dentro. Isso. Então é gente. | Parte 5, ficha salmoura.benedita |
| `35b-salmoura-elenco.19.2` | 19 | O sal da gente seca com o vento que desce do Espeto do Sal. Quando o Espeto some na nuvem, o sal fica mole. | Parte 5, ficha salmoura.benedita |
| `35b-salmoura-elenco.19.3` | 19 | Sal de lago não existe, dizem. Então o que é isto? | Parte 5, ficha salmoura.benedita |
| `35b-salmoura-elenco.19.4` | 19 | A benzedeira de vocês ainda está viva? Então o sal serve. | Parte 5, ficha salmoura.benedita |
| `35b-salmoura-elenco.19.5` | 19 | Um punhado na soleira. Dois, se já bateram. | Parte 5, ficha salmoura.benedita |
| `35b-salmoura-elenco.19.6` | 19 | Meu risco está feito. Fala de lá. | Parte 5, ficha salmoura.benedita |
| `35b-salmoura-elenco.19.7` | 19 | Umidade come o risco. Refaço de hora em hora. | Parte 5, ficha salmoura.benedita |
| `35b-salmoura-elenco.19.8` | 19 | O sal vem das paredes da capela, por dentro. Não é do lago. É de choro. Choro demais, muito tempo. | Parte 5, ficha salmoura.benedita |
| `35b-salmoura-elenco.19.9` | 19 | Esta semana a parede não deu sal. Pela primeira vez. Fiquei feliz e depois fiquei com medo. | Parte 5, ficha salmoura.benedita |
| `35b-salmoura-elenco.19.10` | 19 | Voltou a dar. Pouco, e doce. Não sei o que é pior. | Parte 5, ficha salmoura.benedita |
| `35b-salmoura-elenco.20.1` | 20 | Celestino Torto | Parte 5, ficha salmoura.celestino |
| `35b-salmoura-elenco.20.2` | 20 | o Carpinteiro | Parte 5, ficha salmoura.celestino |
| `35b-salmoura-elenco.20.3` | 20 | o homem de ombro caído | Parte 5, ficha salmoura.celestino |
| `35b-salmoura-elenco.20.4` | 20 | casa torta do ramo oeste | Parte 5, ficha salmoura.celestino |
| `35b-salmoura-elenco.20.5` | 20 | remenda casco, estaca e cabo | Parte 5, ficha salmoura.celestino |
| `35b-salmoura-elenco.20.6` | 20 | trabalha para ele e cobra dobrado | Parte 5, ficha salmoura.celestino |
| `35b-salmoura-elenco.20.7` | 20 | aprenderam o ofício juntos, na vila | Parte 5, ficha salmoura.celestino |
| `35b-salmoura-elenco.20.8` | 20 | irmã dele por parte de mãe | Parte 5, ficha salmoura.celestino |
| `35b-salmoura-elenco.20.9` | 20 | Bate em toda tábua antes de pisar. | Parte 5, ficha salmoura.celestino |
| `35b-salmoura-elenco.20.10` | 20 | Fez a própria casa no prumo. A cidade é que entortou em volta. | Parte 5, ficha salmoura.celestino |
| `35b-salmoura-elenco.21.1` | 21 | Essa tábua não. A outra. Pronto, pode vir. | Parte 5, ficha salmoura.celestino |
| `35b-salmoura-elenco.21.2` | 21 | Estaca boa dura vinte anos. Aqui dura até esquecerem dela. | Parte 5, ficha salmoura.celestino |
| `35b-salmoura-elenco.21.3` | 21 | Ferro! Um punhado de prego vale um peixe do tamanho do meu braço. | Parte 5, ficha salmoura.celestino |
| `35b-salmoura-elenco.21.4` | 21 | O Simão ainda mede com a mão? Por isso fica torto. | Parte 5, ficha salmoura.celestino |
| `35b-salmoura-elenco.21.5` | 21 | De noite as estacas cantam. Uma desafina. Amanhã eu acho. | Parte 5, ficha salmoura.celestino |
| `35b-salmoura-elenco.21.6` | 21 | Madeira molhada promete tudo e não segura nada. | Parte 5, ficha salmoura.celestino |
| `35b-salmoura-elenco.21.7` | 21 | Troquei uma estaca debaixo da praça. A velha tinha degraus. Degraus, do lado de baixo. | Parte 5, ficha salmoura.celestino |
| `35b-salmoura-elenco.21.8` | 21 | Desci. Sete degraus. No oitavo havia outro martelo batendo, no mesmo compasso que o meu. | Parte 5, ficha salmoura.celestino |
| `35b-salmoura-elenco.21.9` | 21 | Preguei por cima. Com os seus pregos, se quer saber. Bateram uma vez, de agradecimento. | Parte 5, ficha salmoura.celestino |
| `35b-salmoura-elenco.22.1` | 22 | Ifigênia das Velas | Parte 5, ficha salmoura.ifigenia |
| `35b-salmoura-elenco.22.2` | 22 | a Veleira | Parte 5, ficha salmoura.ifigenia |
| `35b-salmoura-elenco.22.3` | 22 | a mulher com cera nas mangas | Parte 5, ficha salmoura.ifigenia |
| `35b-salmoura-elenco.22.4` | 22 | casa das velas, ramo oeste | Parte 5, ficha salmoura.ifigenia |
| `35b-salmoura-elenco.22.5` | 22 | faz vela de sebo e pavio de farol | Parte 5, ficha salmoura.ifigenia |
| `35b-salmoura-elenco.22.6` | 22 | irmão | Parte 5, ficha salmoura.ifigenia |
| `35b-salmoura-elenco.22.7` | 22 | faz o pavio dele e ganha histórias | Parte 5, ficha salmoura.ifigenia |
| `35b-salmoura-elenco.22.8` | 22 | mandou velas a ela, por um barqueiro | Parte 5, ficha salmoura.ifigenia |
| `35b-salmoura-elenco.22.9` | 22 | Apaga a vela com os dedos quando mente. | Parte 5, ficha salmoura.ifigenia |
| `35b-salmoura-elenco.22.10` | 22 | Faz uma vela por acidente. Acende as do ano e deixa uma sem nome. | Parte 5, ficha salmoura.ifigenia |
| `35b-salmoura-elenco.23.1` | 23 | Cuidado com o pavio. Está secando, não está à venda. | Parte 5, ficha salmoura.ifigenia |
| `35b-salmoura-elenco.23.2` | 23 | Sebo de peixe fede e dura. Como parente. | Parte 5, ficha salmoura.ifigenia |
| `35b-salmoura-elenco.23.3` | 23 | Há uma menina na vila que acende velas, não há? Ela segura o fósforo do lado certo? | Parte 5, ficha salmoura.ifigenia |
| `35b-salmoura-elenco.23.4` | 23 | A capela acende sozinha, às vezes. Com vela minha. Eu conheço o meu pavio. | Parte 5, ficha salmoura.ifigenia |
| `35b-salmoura-elenco.23.5` | 23 | Uma vela na janela. Só uma. Duas é convite. | Parte 5, ficha salmoura.ifigenia |
| `35b-salmoura-elenco.23.6` | 23 | Vento leste. Apaga tudo menos a da capela. | Parte 5, ficha salmoura.ifigenia |
| `35b-salmoura-elenco.23.7` | 23 | A vela sem nome deste ano já está gasta pela metade. Eu nunca a acendi. | Parte 5, ficha salmoura.ifigenia |
| `35b-salmoura-elenco.23.8` | 23 | Fiquei sentada com ela a noite inteira. De manhã tinha meu nome, escrito por dentro da cera. | Parte 5, ficha salmoura.ifigenia |
| `35b-salmoura-elenco.23.9` | 23 | Derreti e fiz sete pequenas. Não dá para escrever um nome em sete pedaços. Dá? | Parte 5, ficha salmoura.ifigenia |
| `35b-salmoura-elenco.24.1` | 24 | Otávio Remo-Curto | Parte 5, ficha salmoura.otavio |
| `35b-salmoura-elenco.24.2` | 24 | o Barqueiro | Parte 5, ficha salmoura.otavio |
| `35b-salmoura-elenco.24.3` | 24 | o rapaz que cochila num barco amarrado | Parte 5, ficha salmoura.otavio |
| `35b-salmoura-elenco.24.4` | 24 | um barco, por ora | Parte 5, ficha salmoura.otavio |
| `35b-salmoura-elenco.24.5` | 24 | faz a travessia do canal velho | Parte 5, ficha salmoura.otavio |
| `35b-salmoura-elenco.24.6` | 24 | o barco é dele, o braço é meu | Parte 5, ficha salmoura.otavio |
| `35b-salmoura-elenco.24.7` | 24 | a luz dele me traz de volta | Parte 5, ficha salmoura.otavio |
| `35b-salmoura-elenco.24.8` | 24 | levou carta dela uma vez, sem molhar | Parte 5, ficha salmoura.otavio |
| `35b-salmoura-elenco.24.9` | 24 | Rema parado, quando está nervoso. | Parte 5, ficha salmoura.otavio |
| `35b-salmoura-elenco.24.10` | 24 | É o único que conhece o canal por baixo da névoa. Diz que não aprendeu: lembrou. | Parte 5, ficha salmoura.otavio |
| `35b-salmoura-elenco.25.1` | 25 | O canal velho sai na sua lagoa. Já sabia, não sabia? | Parte 5, ficha salmoura.otavio |
| `35b-salmoura-elenco.25.2` | 25 | Na ida eu falo. Na volta eu remo. Não troca a ordem. | Parte 5, ficha salmoura.otavio |
| `35b-salmoura-elenco.25.3` | 25 | Com névoa não vou. A água fica comprida. | Parte 5, ficha salmoura.otavio |
| `35b-salmoura-elenco.25.4` | 25 | Daquele píer já trouxe seis. Você é o primeiro que volta para pedir carona. | Parte 5, ficha salmoura.otavio |
| `35b-salmoura-elenco.25.5` | 25 | Noite limpa, ainda vou. Você não olha para a água. | Parte 5, ficha salmoura.otavio |
| `35b-salmoura-elenco.25.6` | 25 | Tempestade não. Nem por prata. | Parte 5, ficha salmoura.otavio |
| `35b-salmoura-elenco.25.7` | 25 | Quem deitou você naquele píer fui eu. Pagaram adiantado. Moeda de antes da vila. Não perguntei o nome, porque o rosto era o seu. | Parte 5, ficha salmoura.otavio |
| `35b-salmoura-elenco.25.8` | 25 | Remexi o fundo do barco. Ainda tem um botão seu. Do outro você. | Parte 5, ficha salmoura.otavio |
| `35b-salmoura-elenco.25.9` | 25 | Não aceito mais carga de noite. Quem quiser deitar alguém num píer, que reme. | Parte 5, ficha salmoura.otavio |
| `35b-salmoura-elenco.26.1` | 26 | Perpétua | Parte 5, ficha salmoura.perpetua |
| `35b-salmoura-elenco.26.2` | 26 | a do Mastro | Parte 5, ficha salmoura.perpetua |
| `35b-salmoura-elenco.26.3` | 26 | a mulher que lê as tábuas | Parte 5, ficha salmoura.perpetua |
| `35b-salmoura-elenco.26.4` | 26 | ramo de baixo, última casa | Parte 5, ficha salmoura.perpetua |
| `35b-salmoura-elenco.26.5` | 26 | prega os nomes no mastro | Parte 5, ficha salmoura.perpetua |
| `35b-salmoura-elenco.26.6` | 26 | não deve mais nada a ela, e não entende | Parte 5, ficha salmoura.perpetua |
| `35b-salmoura-elenco.26.7` | 26 | não fala com ele em dia de vento | Parte 5, ficha salmoura.perpetua |
| `35b-salmoura-elenco.26.8` | 26 | ensinou a ela o nó | Parte 5, ficha salmoura.perpetua |
| `35b-salmoura-elenco.26.9` | 26 | ensina as letras pelas tábuas | Parte 5, ficha salmoura.perpetua |
| `35b-salmoura-elenco.26.10` | 26 | Diz “acidente” do jeito que outros dizem “amém”. | Parte 5, ficha salmoura.perpetua |
| `35b-salmoura-elenco.26.11` | 26 | Prega uma tábua por ano. A da filha, pregou sem tremer. | Parte 5, ficha salmoura.perpetua |
| `35b-salmoura-elenco.27.1` | 27 | Foi acidente. Todos foram. Pode ler. | Parte 5, ficha salmoura.perpetua |
| `35b-salmoura-elenco.27.2` | 27 | Quarenta e seis tábuas. Uma por ano. Que cidade azarada, não é? | Parte 5, ficha salmoura.perpetua |
| `35b-salmoura-elenco.27.3` | 27 | A mais nova está em branco. Já preguei, para não demorar depois. | Parte 5, ficha salmoura.perpetua |
| `35b-salmoura-elenco.27.4` | 27 | Martelo, prego e nome. O resto é conversa de margem. | Parte 5, ficha salmoura.perpetua |
| `35b-salmoura-elenco.27.5` | 27 | De noite elas batem umas nas outras. Conversam. | Parte 5, ficha salmoura.perpetua |
| `35b-salmoura-elenco.27.6` | 27 | Chuva lava a letra. Eu repinto. A letra volta igual. | Parte 5, ficha salmoura.perpetua |
| `35b-salmoura-elenco.27.7` | 27 | Minha filha não caiu. Ela foi andando, pela tábua que afunda, de vestido limpo. E a cidade inteira virou de costas, junto, como quem ensaiou. | Parte 5, ficha salmoura.perpetua |
| `35b-salmoura-elenco.27.8` | 27 | Fui até a porta da capela. Ela veio até a porta, do lado de dentro. Cresceu. | Parte 5, ficha salmoura.perpetua |
| `35b-salmoura-elenco.27.9` | 27 | Tirei a tábua em branco. Que o lago pergunte, desta vez. Nós já respondemos demais. | Parte 5, ficha salmoura.perpetua |
| `35b-salmoura-elenco.28.1` | 28 | Domitila do Caldo | Parte 5, ficha salmoura.domitila |
| `35b-salmoura-elenco.28.2` | 28 | a do Fogo | Parte 5, ficha salmoura.domitila |
| `35b-salmoura-elenco.28.3` | 28 | a mulher gorda junto ao fogo da praça | Parte 5, ficha salmoura.domitila |
| `35b-salmoura-elenco.28.4` | 28 | ramo leste, casa do meio | Parte 5, ficha salmoura.domitila |
| `35b-salmoura-elenco.28.5` | 28 | cozinha para quem está molhado | Parte 5, ficha salmoura.domitila |
| `35b-salmoura-elenco.28.6` | 28 | já comeu da panela dele e ainda fala disso | Parte 5, ficha salmoura.domitila |
| `35b-salmoura-elenco.28.7` | 28 | guarda um prato até ele voltar | Parte 5, ficha salmoura.domitila |
| `35b-salmoura-elenco.28.8` | 28 | guarda a raspa da panela para ele | Parte 5, ficha salmoura.domitila |
| `35b-salmoura-elenco.28.9` | 28 | Serve antes de perguntar. | Parte 5, ficha salmoura.domitila |
| `35b-salmoura-elenco.28.10` | 28 | O fogo da praça é dela desde a noite em que nove voltaram e havia sopa para dez. | Parte 5, ficha salmoura.domitila |
| `35b-salmoura-elenco.29.1` | 29 | Está molhado. Senta. Depois a gente vê quem você é. | Parte 5, ficha salmoura.domitila |
| `35b-salmoura-elenco.29.2` | 29 | Sempre ponho um prato a mais. Aqui nunca se sabe o número certo. | Parte 5, ficha salmoura.domitila |
| `35b-salmoura-elenco.29.3` | 29 | Cebola não temos, batata não temos. Temos peixe e boa vontade. | Parte 5, ficha salmoura.domitila |
| `35b-salmoura-elenco.29.4` | 29 | O Otávio está atrasado. Ou eu é que estou adiantada. | Parte 5, ficha salmoura.domitila |
| `35b-salmoura-elenco.29.5` | 29 | Fogo baixo. Fala baixo. Come. | Parte 5, ficha salmoura.domitila |
| `35b-salmoura-elenco.29.6` | 29 | Chega mais perto. Mais. Fogo não morde, só avisa. | Parte 5, ficha salmoura.domitila |
| `35b-salmoura-elenco.29.7` | 29 | O prato a mais some todo dia. Some lavado. | Parte 5, ficha salmoura.domitila |
| `35b-salmoura-elenco.29.8` | 29 | Pus um bilhete no prato: “quem é?”. Voltou: “obrigada”. Com letra de menina. | Parte 5, ficha salmoura.domitila |
| `35b-salmoura-elenco.29.9` | 29 | Agora ponho dois pedaços. Ela está crescendo, a Perpétua disse. | Parte 5, ficha salmoura.domitila |
| `35b-salmoura-elenco.32.1` | 32 | Lino Escama | Parte 5, ficha salmoura.lino |
| `35b-salmoura-elenco.32.2` | 32 | o Contador de Barcos | Parte 5, ficha salmoura.lino |
| `35b-salmoura-elenco.32.3` | 32 | o menino descalço na ponta do píer | Parte 5, ficha salmoura.lino |
| `35b-salmoura-elenco.32.4` | 32 | casa dos riscos, ramo oeste | Parte 5, ficha salmoura.lino |
| `35b-salmoura-elenco.32.5` | 32 | conta os barcos que voltam e ganha raspa de panela | Parte 5, ficha salmoura.lino |
| `35b-salmoura-elenco.32.6` | 32 | come da panela dela sem pagar | Parte 5, ficha salmoura.lino |
| `35b-salmoura-elenco.32.7` | 32 | quer remar no lugar dele | Parte 5, ficha salmoura.lino |
| `35b-salmoura-elenco.32.8` | 32 | tem medo da mesa dele | Parte 5, ficha salmoura.lino |
| `35b-salmoura-elenco.32.9` | 32 | Fala contando nos dedos, e erra de propósito para ver se você corrige. | Parte 5, ficha salmoura.lino |
| `35b-salmoura-elenco.32.10` | 32 | O pai saiu no décimo quinto barco, o que ainda não tem tábua. Lino conta catorze toda tarde e diz que a conta está certa. | Parte 5, ficha salmoura.lino |
| `35b-salmoura-elenco.33.1` | 33 | Catorze. Você não é barco. Mas pode contar. | Parte 5, ficha salmoura.lino |
| `35b-salmoura-elenco.33.2` | 33 | Quando volta um, eu grito. Quando não volta, eu conto de novo. | Parte 5, ficha salmoura.lino |
| `35b-salmoura-elenco.33.3` | 33 | A Marisa não cresce. A Domitila diz que é o sal. | Parte 5, ficha salmoura.lino |
| `35b-salmoura-elenco.33.4` | 33 | O Otávio deixa eu segurar o remo. Só o de cima. | Parte 5, ficha salmoura.lino |
| `35b-salmoura-elenco.33.5` | 33 | De noite eu conto as luzes. São menos que os barcos. | Parte 5, ficha salmoura.lino |
| `35b-salmoura-elenco.33.6` | 33 | Água fria entra pela orelha e fala. | Parte 5, ficha salmoura.lino |
| `35b-salmoura-elenco.33.7` | 33 | A Marisa sai de noite. Volta com o pé molhado e diz que foi na capela. Eu finjo que durmo. | Parte 5, ficha salmoura.lino |
| `35b-salmoura-elenco.33.8` | 33 | Eu meço a Marisa toda vez que neva. O risco dela é o mesmo. Eu faço o meu mais em cima pra ela não ver. | Parte 5, ficha salmoura.lino |
| `35b-salmoura-elenco.33.9` | 33 | Eu vi o pai na água, perto da capela. Ele acenou. Eu acenei também. Ninguém acredita, e eu não conto mais. | Parte 5, ficha salmoura.lino |
| `35b-salmoura-elenco.34.1` | 34 | Marisa | Parte 5, ficha salmoura.marisa |
| `35b-salmoura-elenco.34.2` | 34 | das Tábuas | Parte 5, ficha salmoura.marisa |
| `35b-salmoura-elenco.34.3` | 34 | a menina que lê os nomes no mastro | Parte 5, ficha salmoura.marisa |
| `35b-salmoura-elenco.34.4` | 34 | casa dos riscos, ramo oeste | Parte 5, ficha salmoura.marisa |
| `35b-salmoura-elenco.34.5` | 34 | ajuda a Perpétua a ler as tábuas | Parte 5, ficha salmoura.marisa |
| `35b-salmoura-elenco.34.6` | 34 | ensina as letras pelas tábuas | Parte 5, ficha salmoura.marisa |
| `35b-salmoura-elenco.34.7` | 34 | deixa a tigela pequena lavada | Parte 5, ficha salmoura.marisa |
| `35b-salmoura-elenco.34.8` | 34 | Responde antes da pergunta terminar. Nunca está molhada de dia. | Parte 5, ficha salmoura.marisa |
| `35b-salmoura-elenco.34.9` | 34 | Aprendeu a ler pelos nomes do mastro. Diz que conhece todos. Diz que alguns ainda respondem. | Parte 5, ficha salmoura.marisa |
| `35b-salmoura-elenco.35.1` | 35 | Seu nome não está no mastro. Ainda. | Parte 5, ficha salmoura.marisa |
| `35b-salmoura-elenco.35.2` | 35 | A Perpétua esquece uma letra. Eu lembro por ela. | Parte 5, ficha salmoura.marisa |
| `35b-salmoura-elenco.35.3` | 35 | A tigela pequena é minha. Não conta pra ninguém que eu disse. | Parte 5, ficha salmoura.marisa |
| `35b-salmoura-elenco.35.4` | 35 | Na capela a água é morna. Aqui fora é que é frio. | Parte 5, ficha salmoura.marisa |
| `35b-salmoura-elenco.35.5` | 35 | Lá embaixo também tem gente dormindo. Bem quietinha. | Parte 5, ficha salmoura.marisa |
| `35b-salmoura-elenco.35.6` | 35 | O lago está ouvindo. Fala baixo. | Parte 5, ficha salmoura.marisa |
| `35b-salmoura-elenco.35.7` | 35 | Eu tinha sete quando o barco virou. Ainda tenho. O Lino ficou com o resto dos anos. | Parte 5, ficha salmoura.marisa |
| `35b-salmoura-elenco.35.8` | 35 | Os nomes da capela, eu leio de noite. Um deles é o meu. | Parte 5, ficha salmoura.marisa |
| `35b-salmoura-elenco.35.9` | 35 | Quando a sua tábua chegar, eu leio pra você. Prometo que leio devagar. | Parte 5, ficha salmoura.marisa |

## `src/v8/35c-salmoura-criancas.js`

| ID | Linha | Texto atual | Destino |
|---|---:|---|---|
| `35c-salmoura-criancas.6.1` | 6 | Dico Nó-Cego | Parte 5, ficha salmoura.dico |
| `35c-salmoura-criancas.6.2` | 6 | o Menino do Fumeiro | Parte 5, ficha salmoura.dico |
| `35c-salmoura-criancas.6.3` | 6 | o menino que cheira a fumaça | Parte 5, ficha salmoura.dico |
| `35c-salmoura-criancas.6.4` | 6 | casa de fumo do ramo de baixo, com o tio | Parte 5, ficha salmoura.dico |
| `35c-salmoura-criancas.6.5` | 6 | atiça a brasa e vira o peixe | Parte 5, ficha salmoura.dico |
| `35c-salmoura-criancas.6.6` | 6 | quer remar com ele | Parte 5, ficha salmoura.dico |
| `35c-salmoura-criancas.6.7` | 6 | Fala dos peixes como de gente que foi embora. | Parte 5, ficha salmoura.dico |
| `35c-salmoura-criancas.6.8` | 6 | Nunca viu a brasa do tio apagada. Uma noite viu alguém atiçando, e não era o tio. | Parte 5, ficha salmoura.dico |
| `35c-salmoura-criancas.7.1` | 7 | Você cheira a lago. Aqui todo mundo cheira a fumaça. | Parte 5, ficha salmoura.dico |
| `35c-salmoura-criancas.7.2` | 7 | Peixe defumado olha pra cima. Vira ele, senão fica olhando. | Parte 5, ficha salmoura.dico |
| `35c-salmoura-criancas.7.3` | 7 | O tio diz que a brasa é do avô. O avô morreu antes de eu nascer. A brasa, não. | Parte 5, ficha salmoura.dico |
| `35c-salmoura-criancas.7.4` | 7 | Sei dar nó de rede. A tia diz que é o nó mais velho de Salmoura. | Parte 5, ficha salmoura.dico |
| `35c-salmoura-criancas.7.5` | 7 | O tio mandou não abrir. Ele tá dormindo. A brasa não. | Parte 5, ficha salmoura.dico |
| `35c-salmoura-criancas.7.6` | 7 | Chuva não entra no fumeiro. | Parte 5, ficha salmoura.dico |
| `35c-salmoura-criancas.7.7` | 7 | Tem dia que aparece um peixe a mais no varal. A gente não pescou. O tio vende assim mesmo. | Parte 5, ficha salmoura.dico |
| `35c-salmoura-criancas.7.8` | 7 | Hoje contei dezesseis no varal. Era pra ser quinze. | Parte 5, ficha salmoura.dico |
| `35c-salmoura-criancas.7.9` | 7 | Deixei o peixe a mais na beira do píer. De manhã tinha sumido. Ficou a cabeça, virada pra capela. | Parte 5, ficha salmoura.dico |
| `35c-salmoura-criancas.8.1` | 8 | Tilde | Parte 5, ficha salmoura.tilde |
| `35c-salmoura-criancas.8.2` | 8 | a que Põe a Mesa | Parte 5, ficha salmoura.tilde |
| `35c-salmoura-criancas.8.3` | 8 | a menina que conta tigelas | Parte 5, ficha salmoura.tilde |
| `35c-salmoura-criancas.8.4` | 8 | casa da Domitila, no ramo leste | Parte 5, ficha salmoura.tilde |
| `35c-salmoura-criancas.8.5` | 8 | põe a mesa e lava as tigelas | Parte 5, ficha salmoura.tilde |
| `35c-salmoura-criancas.8.6` | 8 | leva o sal para ela | Parte 5, ficha salmoura.tilde |
| `35c-salmoura-criancas.8.7` | 8 | tem medo dela e leva água assim mesmo | Parte 5, ficha salmoura.tilde |
| `35c-salmoura-criancas.8.8` | 8 | Conta as pessoas antes de dizer bom dia. | Parte 5, ficha salmoura.tilde |
| `35c-salmoura-criancas.8.9` | 8 | Põe uma tigela a mais todo dia. Diz que a madrinha mandou. A madrinha diz que não mandou. | Parte 5, ficha salmoura.tilde |
| `35c-salmoura-criancas.9.1` | 9 | Você come? Então são dez de novo. | Parte 5, ficha salmoura.tilde |
| `35c-salmoura-criancas.9.2` | 9 | Lavo nove. A décima já fica limpa sozinha. | Parte 5, ficha salmoura.tilde |
| `35c-salmoura-criancas.9.3` | 9 | A madrinha diz que sopa boa é a que sobra. | Parte 5, ficha salmoura.tilde |
| `35c-salmoura-criancas.9.4` | 9 | Quando a névoa vem, a gente conta todo mundo. Se der certo, ninguém fala. | Parte 5, ficha salmoura.tilde |
| `35c-salmoura-criancas.9.5` | 9 | Não pode abrir de noite. Pode dizer seu nome. Eu guardo. | Parte 5, ficha salmoura.tilde |
| `35c-salmoura-criancas.9.6` | 9 | Com chuva a fila da sopa fica curta, e ninguém olha pra trás. | Parte 5, ficha salmoura.tilde |
| `35c-salmoura-criancas.9.7` | 9 | Uma vez a décima tigela estava suja de manhã, com resto de sopa. A porta estava trancada. | Parte 5, ficha salmoura.tilde |
| `35c-salmoura-criancas.9.8` | 9 | A madrinha lavou ela e chorou. Não sei por quê. | Parte 5, ficha salmoura.tilde |
| `35c-salmoura-criancas.9.9` | 9 | Hoje eu pus a tigela e fiquei olhando. Ninguém veio. Mas o banco rangeu. | Parte 5, ficha salmoura.tilde |
| `35c-salmoura-criancas.10.1` | 10 | Ivo Sem-Barco | Parte 5, ficha salmoura.ivo |
| `35c-salmoura-criancas.10.2` | 10 | o Mergulhador | Parte 5, ficha salmoura.ivo |
| `35c-salmoura-criancas.10.3` | 10 | o menino de cabelo sempre molhado | Parte 5, ficha salmoura.ivo |
| `35c-salmoura-criancas.10.4` | 10 | casa das velas, com a tia | Parte 5, ficha salmoura.ivo |
| `35c-salmoura-criancas.10.5` | 10 | segura a tábua para o tio Celestino | Parte 5, ficha salmoura.ivo |
| `35c-salmoura-criancas.10.6` | 10 | quer um barco dele e não pede | Parte 5, ficha salmoura.ivo |
| `35c-salmoura-criancas.10.7` | 10 | Prende o fôlego quando fica nervoso. | Parte 5, ficha salmoura.ivo |
| `35c-salmoura-criancas.10.8` | 10 | Mergulha onde a capela afundou e volta com um prego na mão. Nunca o mesmo prego. | Parte 5, ficha salmoura.ivo |
| `35c-salmoura-criancas.11.1` | 11 | Quanto tempo você aguenta sem respirar? Eu aguento o sino inteiro. | Parte 5, ficha salmoura.ivo |
| `35c-salmoura-criancas.11.2` | 11 | O tio diz que a cidade é que está torta. Eu acho que é a água. | Parte 5, ficha salmoura.ivo |
| `35c-salmoura-criancas.11.3` | 11 | Um dia vou ter barco. Já tenho o nome. Não conto. | Parte 5, ficha salmoura.ivo |
| `35c-salmoura-criancas.11.4` | 11 | Embaixo da capela a água é quente. Não fala pra tia. | Parte 5, ficha salmoura.ivo |
| `35c-salmoura-criancas.11.5` | 11 | A tia não deixa abrir. Ela diz que a vela sabe quem bate. | Parte 5, ficha salmoura.ivo |
| `35c-salmoura-criancas.11.6` | 11 | Com chuva eu mergulho melhor. Lá embaixo não chove. | Parte 5, ficha salmoura.ivo |
| `35c-salmoura-criancas.11.7` | 11 | Lá embaixo tem tábua com nome, igual às do mastro. Uma tem o meu. | Parte 5, ficha salmoura.ivo |
| `35c-salmoura-criancas.11.8` | 11 | Não sei ler direito. Mas é o meu nome, eu sei desenhar ele. | Parte 5, ficha salmoura.ivo |
| `35c-salmoura-criancas.11.9` | 11 | Fui ver de novo. Alguém riscou meu nome e escreveu "acidente" por cima. | Parte 5, ficha salmoura.ivo |

## `src/v8/39-humano.js`

| ID | Linha | Texto atual | Destino |
|---|---:|---|---|
| `39-humano.47.1` | 47 | HJg | revisto, mantido |
| `39-humano.47.2` | 47 | MJm | revisto, mantido |
| `39-humano.47.3` | 47 | HJm | revisto, mantido |
| `39-humano.47.4` | 47 | HJf | revisto, mantido |

## `src/v8/40-corpo.js`

| ID | Linha | Texto atual | Destino |
|---|---:|---|---|
| `40-corpo.461.1` | 461 | BoxGeometry | revisto, mantido |
| `40-corpo.462.1` | 462 | ConeGeometry | revisto, mantido |
| `40-corpo.462.2` | 462 | BoxGeometry | revisto, mantido |
| `40-corpo.465.1` | 465 | BoxGeometry | revisto, mantido |

## `src/v8/50-andar.js`

| ID | Linha | Texto atual | Destino |
|---|---:|---|---|
| `50-andar.70.1` | 70 | médio | revisto, mantido |

## `src/v8/60-som.js`

| ID | Linha | Texto atual | Destino |
|---|---:|---|---|
| `60-som.35.1` | 35 | v8dir  | revisto, mantido |

## `src/v8/61-vida.js`

| ID | Linha | Texto atual | Destino |
|---|---:|---|---|
| `61-vida.64.1` | 64 | a fome venceu o medo do fogo | revisto, mantido |
| `61-vida.65.1` | 65 | a alcateia para na borda da luz | revisto, mantido |
| `61-vida.74.1` | 74 | algo acompanha você | revisto, mantido |
| `61-vida.75.1` | 75 | a alcateia fecha o cerco | revisto, mantido |
| `61-vida.88.1` | 88 | uivos no  | revisto, mantido |
| `61-vida.88.2` | 88 | um uivo só, no  | revisto, mantido |
| `61-vida.116.1` | 116 | um grunhido grave, perto | revisto, mantido |
| `61-vida.124.1` | 124 | o urso se ergue | revisto, mantido |
| `61-vida.129.1` | 129 | respiração funda, pesada | revisto, mantido |
| `61-vida.137.1` | 137 | O Conta-Olhos | revisto, mantido |
| `61-vida.138.1` | 138 | O Que Puxa | revisto, mantido |
| `61-vida.139.1` | 139 | A Que Contou os Sinos | revisto, mantido |
| `61-vida.140.1` | 140 | O Enterrado sem Sino | revisto, mantido |
| `61-vida.141.1` | 141 | O Cão que Voltou | revisto, mantido |
| `61-vida.147.1` | 147 | alguém conta baixinho | revisto, mantido |
| `61-vida.147.2` | 147 | ar entrando onde não há nariz | revisto, mantido |
| `61-vida.147.3` | 147 | metal rangendo dentro de carne | revisto, mantido |
| `61-vida.147.4` | 147 | madeira que geme como gente | revisto, mantido |
| `61-vida.147.5` | 147 | fôlego de cão, sem cão | revisto, mantido |
| `61-vida.156.1` | 156 | um sino — no tom errado | revisto, mantido |
| `61-vida.156.2` | 156 | um cão da vila, mas o latido termina antes | revisto, mantido |
| `61-vida.159.1` | 159 | Ele não passa da borda da luz. | revisto, mantido |
| `61-vida.178.1` | 178 | Os olhos param de vagar. Não encare. | revisto, mantido |
| `61-vida.178.2` | 178 | O braço recua inteiro antes de vir. | revisto, mantido |
| `61-vida.178.3` | 178 | Alguém chama o seu nome. A voz erra o fim. | revisto, mantido |
| `61-vida.178.4` | 178 | A chama encolhe antes do vento. | revisto, mantido |
| `61-vida.178.5` | 178 | O ar engrossa como água. | revisto, mantido |
| `61-vida.178.6` | 178 | Ele sentiu o seu sangue. | revisto, mantido |
| `61-vida.183.1` | 183 | Você encarou de volta. O corpo não obedece. | revisto, mantido |
| `61-vida.183.2` | 183 | Você desviou os olhos. Ele perde a conta. | revisto, mantido |
| `61-vida.185.1` | 185 | Laçado — golpeie, acenda a tocha ou role. | revisto, mantido |
| `61-vida.188.1` | 188 | Você se soltou. | revisto, mantido |
| `61-vida.191.1` | 191 | — aqui. vem — | revisto, mantido |
| `61-vida.191.2` | 191 | o sino da capela, fora do lugar | revisto, mantido |
| `61-vida.191.3` | 191 | choro de criança que não respira | revisto, mantido |
| `61-vida.193.1` | 193 | Não era ninguém. | revisto, mantido |
| `61-vida.194.1` | 194 | Você não respondeu. A voz desiste. | revisto, mantido |
| `61-vida.196.1` | 196 | A chama morreu. T acende de novo — se der tempo. | revisto, mantido |

## `src/v8/62-ecologia.js`

| ID | Linha | Texto atual | Destino |
|---|---:|---|---|
| `62-ecologia.14.1` | 14 | Urso pardo | revisto, mantido |
| `62-ecologia.15.1` | 15 | Lobo do vale | revisto, mantido |
| `62-ecologia.15.2` | 15 | Coelho | revisto, mantido |
| `62-ecologia.36.1` | 36 | O Cão que Voltou | revisto, mantido |
| `62-ecologia.44.1` | 44 | Pele inteira | revisto, mantido |
| `62-ecologia.44.2` | 44 | Pele rasgada | revisto, mantido |
| `62-ecologia.44.3` | 44 | Couro de urso | revisto, mantido |
| `62-ecologia.44.4` | 44 | Presa | revisto, mantido |
| `62-ecologia.44.5` | 44 | Gordura | revisto, mantido |
| `62-ecologia.44.6` | 44 | Osso | revisto, mantido |
| `62-ecologia.44.7` | 44 | Pena de corvo | revisto, mantido |
| `62-ecologia.45.1` | 45 | Resíduo da névoa | revisto, mantido |
| `62-ecologia.45.2` | 45 | Sino partido | revisto, mantido |
| `62-ecologia.50.1` | 50 | Comerciante da Névoa | revisto, mantido |
| `62-ecologia.50.2` | 50 | O Comerciante da Névoa | revisto, mantido |
| `62-ecologia.50.3` | 50 | Isto não é mercadoria. É um pedaço de quem me manda. Pago  | revisto, mantido |
| `62-ecologia.50.4` | 50 |  cobres — e a vila vai sentir o cheiro em você. | revisto, mantido |
| `62-ecologia.50.5` | 50 | Vender tudo por  | revisto, mantido |
| `62-ecologia.50.6` | 50 |  cobres | revisto, mantido |
| `62-ecologia.50.7` | 50 | Alguém viu o que você vendeu. | revisto, mantido |
| `62-ecologia.50.8` | 50 | Ver o que ele traz | revisto, mantido |
| `62-ecologia.50.9` | 50 | Ir embora | revisto, mantido |
| `62-ecologia.63.1` | 63 | Interrompido. | revisto, mantido |
| `62-ecologia.65.1` | 65 | cortando às pressas | revisto, mantido |
| `62-ecologia.67.1` | 67 | Nada que preste. Apodreceu. | revisto, mantido |
| `62-ecologia.67.2` | 67 | A carga pesa: você vai andar mais devagar. | revisto, mantido |
| `62-ecologia.68.1` | 68 | Carcaça | revisto, mantido |
| `62-ecologia.69.1` | 69 | raspando o que sobrou | revisto, mantido |
| `62-ecologia.70.1` | 70 | O cervo | revisto, mantido |
| `62-ecologia.70.2` | 70 | O lobo | revisto, mantido |
| `62-ecologia.70.3` | 70 | O javali | revisto, mantido |
| `62-ecologia.70.4` | 70 | O urso | revisto, mantido |
| `62-ecologia.70.5` | 70 | O coelho | revisto, mantido |
| `62-ecologia.70.6` | 70 | O animal | revisto, mantido |
| `62-ecologia.71.1` | 71 | Carcaça  | revisto, mantido |
| `62-ecologia.71.2` | 71 |  ainda está quente. | revisto, mantido |
| `62-ecologia.71.3` | 71 |  já endureceu. A pele perdeu valor. | revisto, mantido |
| `62-ecologia.71.4` | 71 |  apodrece. O cheiro vai longe. | revisto, mantido |
| `62-ecologia.71.5` | 71 |  Você não tem lâmina: vai rasgar mais do que cortar. | revisto, mantido |
| `62-ecologia.71.6` | 71 | Esfolar com calma | revisto, mantido |
| `62-ecologia.71.7` | 71 | Cortar às pressas — estraga a pele | revisto, mantido |
| `62-ecologia.71.8` | 71 | Carregar nas costas | revisto, mantido |
| `62-ecologia.71.9` | 71 | Pesa, pinga e cheira. E larga. | revisto, mantido |
| `62-ecologia.71.10` | 71 | Deixar para os corvos | revisto, mantido |
| `62-ecologia.78.1` | 78 | Largar a carcaça | revisto, mantido |
| `62-ecologia.79.1` | 79 | Recolher resíduo | revisto, mantido |
| `62-ecologia.79.2` | 79 | Carcaça —  | revisto, mantido |
| `62-ecologia.113.1` | 113 | os cães latem para o  | revisto, mantido |
| `62-ecologia.116.1` | 116 | o cão enrijece a cauda | revisto, mantido |
| `62-ecologia.129.1` | 129 | Você matou um bicho da vila. | revisto, mantido |
| `62-ecologia.129.2` | 129 | Um aldeão | revisto, mantido |
| `62-ecologia.129.3` | 129 | Esse bicho tinha nome. O seu, a gente vai esquecer. | revisto, mantido |
| `62-ecologia.129.4` | 129 | Larga o animal! Ele não fez nada contra você. | revisto, mantido |
| `62-ecologia.140.1` | 140 | v8 save | revisto, mantido |

## `src/v8/63-saber.js`

| ID | Linha | Texto atual | Destino |
|---|---:|---|---|
| `63-saber.6.1` | 6 | Lobo do vale | revisto, mantido |
| `63-saber.6.2` | 6 | Bosque a oeste, campos, colinas do nordeste | revisto, mantido |
| `63-saber.6.3` | 6 | Caça do fim da tarde à manhã. Dorme na toca ao sol alto. | revisto, mantido |
| `63-saber.6.4` | 6 | Segue de longe, fecha o cerco e morde pelas costas. Metade das investidas é mentira. | revisto, mantido |
| `63-saber.6.5` | 6 | Tocha, fogueira, e encarar quem está na frente. Vire-se para o rosnado. | revisto, mantido |
| `63-saber.6.6` | 6 | Pele, presas, pouca carne | revisto, mantido |
| `63-saber.6.7` | 6 | "Cinco olhavam. Eu só tinha visto um." — caçador, sem nome | revisto, mantido |
| `63-saber.7.1` | 7 | Javali do bosque | revisto, mantido |
| `63-saber.7.2` | 7 | Borda leste e floresta densa | revisto, mantido |
| `63-saber.7.3` | 7 | De dia, fuçando. Fica onde há raiz. | revisto, mantido |
| `63-saber.7.4` | 7 | Abaixa a cabeça, raspa a terra e corre em linha reta. Ferido, não espera. | revisto, mantido |
| `63-saber.7.5` | 7 | Saia de lado no último passo. Pedra e tronco o deixam tonto. | revisto, mantido |
| `63-saber.7.6` | 7 | Não sabe curvar. | revisto, mantido |
| `63-saber.7.7` | 7 | Carne, gordura, presas | revisto, mantido |
| `63-saber.7.8` | 7 | "Ele não queria briga. Nem eu. Um de nós mentiu." | revisto, mantido |
| `63-saber.8.1` | 8 | Urso pardo | revisto, mantido |
| `63-saber.8.2` | 8 | Encosta do oeste e mata do sudeste | revisto, mantido |
| `63-saber.8.3` | 8 | Anda devagar o dia todo. À noite, deita. | revisto, mantido |
| `63-saber.8.4` | 8 | Ergue-se inteiro antes de cair com o peso. A patada vem mais cedo do que parece. | revisto, mantido |
| `63-saber.8.5` | 8 | Recue quando ele se levanta. Com tocha e distância, costuma desistir. | revisto, mantido |
| `63-saber.8.6` | 8 | Depois do tombo, o flanco fica aberto. | revisto, mantido |
| `63-saber.8.7` | 8 | Couro de urso, gordura, muita carne | revisto, mantido |
| `63-saber.8.8` | 8 | "Se ele está de pé, ainda dá tempo." | revisto, mantido |
| `63-saber.9.1` | 9 | Cervo do vale | revisto, mantido |
| `63-saber.9.2` | 9 | Campos, margens, clareiras | revisto, mantido |
| `63-saber.9.3` | 9 | O dia inteiro, sempre perto da borda. | revisto, mantido |
| `63-saber.9.4` | 9 | Ergue a cabeça, congela, e então salta. Nunca ataca. | revisto, mantido |
| `63-saber.9.5` | 9 | Ande contra o vento, devagar, sem luz. | revisto, mantido |
| `63-saber.9.6` | 9 | Ferido, deixa rastro. Siga com calma. | revisto, mantido |
| `63-saber.9.7` | 9 | Carne, pele, osso | revisto, mantido |
| `63-saber.9.8` | 9 | "Quando o cervo para de comer, pare também." | revisto, mantido |
| `63-saber.10.1` | 10 | Coelho | revisto, mantido |
| `63-saber.10.2` | 10 | Capim alto, moitas | revisto, mantido |
| `63-saber.10.3` | 10 | Manhã e tarde. | revisto, mantido |
| `63-saber.10.4` | 10 | Foge em zigue-zague. | revisto, mantido |
| `63-saber.10.5` | 10 | Flecha ou armadilha. Correndo, ninguém pega. | revisto, mantido |
| `63-saber.10.6` | 10 | Volta para o mesmo lugar. | revisto, mantido |
| `63-saber.10.7` | 10 | Pouca carne, pele pequena | revisto, mantido |
| `63-saber.10.8` | 10 | "Sopa de um dia só." | revisto, mantido |
| `63-saber.11.1` | 11 | Corvo | revisto, mantido |
| `63-saber.11.2` | 11 | Cemitério, telhados, carcaças | revisto, mantido |
| `63-saber.11.3` | 11 | Do nascer ao pôr do sol. | revisto, mantido |
| `63-saber.11.4` | 11 | Levanta voo quando algo se aproxima — de você ou dele. | revisto, mantido |
| `63-saber.11.5` | 11 | Não há o que temer no corvo. Tema quando ele se cala. | revisto, mantido |
| `63-saber.11.6` | 11 | Pousa onde algo morreu. | revisto, mantido |
| `63-saber.11.7` | 11 | Penas | revisto, mantido |
| `63-saber.11.8` | 11 | "Eles sabiam o caminho." | revisto, mantido |
| `63-saber.12.1` | 12 | O Conta-Olhos | revisto, mantido |
| `63-saber.12.2` | 12 | Ruínas do oeste, floresta, montanha | revisto, mantido |
| `63-saber.12.3` | 12 | Quando a névoa está parada. | revisto, mantido |
| `63-saber.12.4` | 12 | Olhar: todos os olhos param em você. Quem sustenta, congela. | revisto, mantido |
| `63-saber.12.5` | 12 | Desvie os olhos antes que ele termine de contar. Ele perde a conta e fica aberto. | revisto, mantido |
| `63-saber.12.6` | 12 | Luz o irrita, não o afasta. | revisto, mantido |
| `63-saber.12.7` | 12 | Resíduo da névoa | revisto, mantido |
| `63-saber.12.8` | 12 | "Nove. Ele tinha nove. Depois eu tinha oito dedos." | revisto, mantido |
| `63-saber.13.1` | 13 | O Que Puxa | revisto, mantido |
| `63-saber.13.2` | 13 | Bordas do escuro, o Círculo Ancestral à noite | revisto, mantido |
| `63-saber.13.3` | 13 | À espreita, sempre na beira. | revisto, mantido |
| `63-saber.13.4` | 13 | Toque que Devolve: um braço que laça e arrasta para fora do anel. | revisto, mantido |
| `63-saber.13.5` | 13 | Golpeie o braço, role, ou acenda a tocha. De perto, ele é lento. | revisto, mantido |
| `63-saber.13.6` | 13 | A boca é o peito. | revisto, mantido |
| `63-saber.13.7` | 13 | Resíduo da névoa | revisto, mantido |
| `63-saber.13.8` | 13 | "Quem ele puxa, a névoa recebe." | revisto, mantido |
| `63-saber.14.1` | 14 | A Que Contou os Sinos | revisto, mantido |
| `63-saber.14.2` | 14 | Borda da névoa, ao sudoeste | revisto, mantido |
| `63-saber.14.3` | 14 | Onde nenhum sino chega. | revisto, mantido |
| `63-saber.14.4` | 14 | Chamado: uma voz conhecida que erra o fim. Apagão: a chama morre. Peso: o ar engrossa. | revisto, mantido |
| `63-saber.14.5` | 14 | Não responda à voz. Reacenda a tocha. Saia do círculo pesado, ou faça um sino tocar. | revisto, mantido |
| `63-saber.14.6` | 14 | A luz a atrai. Use isso. | revisto, mantido |
| `63-saber.14.7` | 14 | Resíduo e um sino partido, uma só vez | revisto, mantido |
| `63-saber.14.8` | 14 | "Contava as badaladas para dormir. Um dia contou uma a mais." | revisto, mantido |
| `63-saber.15.1` | 15 | O Enterrado sem Sino | revisto, mantido |
| `63-saber.15.2` | 15 | Floresta densa | revisto, mantido |
| `63-saber.15.3` | 15 | Não anda. Espera. | revisto, mantido |
| `63-saber.15.4` | 15 | Peso da Névoa: a terra em volta puxa o corpo para baixo. | revisto, mantido |
| `63-saber.15.5` | 15 | Fique fora do alcance dos galhos. Um sino tocado desfaz o peso. | revisto, mantido |
| `63-saber.15.6` | 15 | Teme a tocha. | revisto, mantido |
| `63-saber.15.7` | 15 | Resíduo da névoa | revisto, mantido |
| `63-saber.15.8` | 15 | "Plantaram sem rezar. Nasceu." | revisto, mantido |
| `63-saber.16.1` | 16 | O Cão que Voltou | revisto, mantido |
| `63-saber.16.2` | 16 | Montanha nevada | revisto, mantido |
| `63-saber.16.3` | 16 | Segue quem sangra. | revisto, mantido |
| `63-saber.16.4` | 16 | Sangue Chamado: sente a ferida de longe e vem em linha. | revisto, mantido |
| `63-saber.16.5` | 16 | Estanque o sangue. Ele não cruza a borda da luz. | revisto, mantido |
| `63-saber.16.6` | 16 | Salta curto. Dê um passo para o lado. | revisto, mantido |
| `63-saber.16.7` | 16 | Resíduo da névoa | revisto, mantido |
| `63-saber.16.8` | 16 | "Foi atrás do dono. Voltou sem ele." | revisto, mantido |
| `63-saber.17.1` | 17 | Condenado | revisto, mantido |
| `63-saber.17.2` | 17 | Ruínas, estradas, cripta, catedral | revisto, mantido |
| `63-saber.17.3` | 17 | Repete o mesmo caminho, dia e noite. | revisto, mantido |
| `63-saber.17.4` | 17 | Golpe de espada, lento e teimoso. | revisto, mantido |
| `63-saber.17.5` | 17 | Defenda e devolva. Dê a volta. | revisto, mantido |
| `63-saber.17.6` | 17 | Costas, postura | revisto, mantido |
| `63-saber.17.7` | 17 | O que carregava quando tentou sair | revisto, mantido |
| `63-saber.17.8` | 17 | "Têm nome. Ninguém diz." | revisto, mantido |
| `63-saber.18.1` | 18 | Ogro | revisto, mantido |
| `63-saber.18.2` | 18 | Passagens, ruínas, montanha | revisto, mantido |
| `63-saber.18.3` | 18 | Acorda com barulho. | revisto, mantido |
| `63-saber.18.4` | 18 | Ergue os braços e esmaga o chão. | revisto, mantido |
| `63-saber.18.5` | 18 | Saia do círculo de terra revolvida. Flecha e pedra doem mais. | revisto, mantido |
| `63-saber.18.6` | 18 | Arco, funda, costas | revisto, mantido |
| `63-saber.18.7` | 18 | O que arrancou de outros | revisto, mantido |
| `63-saber.18.8` | 18 | "Desceram pelo cheiro de gente presa." | revisto, mantido |
| `63-saber.19.1` | 19 | Ogro da Passagem | revisto, mantido |
| `63-saber.19.2` | 19 | Ruínas do nordeste | revisto, mantido |
| `63-saber.19.3` | 19 | Nunca sai. | revisto, mantido |
| `63-saber.19.4` | 19 | O mesmo golpe, com o dobro do chão. | revisto, mantido |
| `63-saber.19.5` | 19 | Role para as costas depois do impacto. | revisto, mantido |
| `63-saber.19.6` | 19 | Arco, paciência | revisto, mantido |
| `63-saber.19.7` | 19 | Espólio raro, uma só vez | revisto, mantido |
| `63-saber.19.8` | 19 | "A passagem é dele porque ninguém discorda." | revisto, mantido |
| `63-saber.20.1` | 20 | Orbelkampaxis | revisto, mantido |
| `63-saber.20.2` | 20 | Covil na montanha | revisto, mantido |
| `63-saber.20.3` | 20 | Dorme contando. | revisto, mantido |
| `63-saber.20.4` | 20 | Inspira fundo, e então o fogo vem em cone. | revisto, mantido |
| `63-saber.20.5` | 20 | Saia da frente quando ele inspira. Ou pague — uma vez. | revisto, mantido |
| `63-saber.20.6` | 20 | Costas, tributo | revisto, mantido |
| `63-saber.20.7` | 20 | A garra | revisto, mantido |
| `63-saber.20.8` | 20 | "Conta ouro, sinos fundidos e teimosos." | revisto, mantido |
| `63-saber.21.1` | 21 | Guardião da Cripta | revisto, mantido |
| `63-saber.21.2` | 21 | Cripta da capela | revisto, mantido |
| `63-saber.21.3` | 21 | Não dorme. | revisto, mantido |
| `63-saber.21.4` | 21 | Golpes largos com armadura velha. | revisto, mantido |
| `63-saber.21.5` | 21 | Quebre a postura. O contragolpe o abre. | revisto, mantido |
| `63-saber.21.6` | 21 | Postura | revisto, mantido |
| `63-saber.21.7` | 21 | Chave do sacristão | revisto, mantido |
| `63-saber.21.8` | 21 | "Enterraram ele com a chave." | revisto, mantido |
| `63-saber.22.1` | 22 | Capataz Cego | revisto, mantido |
| `63-saber.22.2` | 22 | Mina abandonada | revisto, mantido |
| `63-saber.22.3` | 22 | No ritmo dos turnos. | revisto, mantido |
| `63-saber.22.4` | 22 | Ouve antes de bater. | revisto, mantido |
| `63-saber.22.5` | 22 | Ande devagar. Chegue pelas costas. | revisto, mantido |
| `63-saber.22.6` | 22 | Costas, sino | revisto, mantido |
| `63-saber.22.7` | 22 | Machado de guerra | revisto, mantido |
| `63-saber.22.8` | 22 | "Bate na pedra, e a pedra responde." | revisto, mantido |
| `63-saber.23.1` | 23 | O Carcereiro-Mor | revisto, mantido |
| `63-saber.23.2` | 23 | Masmorra do castelo | revisto, mantido |
| `63-saber.23.3` | 23 | Ronda celas vazias. | revisto, mantido |
| `63-saber.23.4` | 23 | Corrente e peso. | revisto, mantido |
| `63-saber.23.5` | 23 | Distância. Arco. | revisto, mantido |
| `63-saber.23.6` | 23 | Arco, postura | revisto, mantido |
| `63-saber.23.7` | 23 | Chave e ferro | revisto, mantido |
| `63-saber.23.8` | 23 | "A guarda não caiu." | revisto, mantido |
| `63-saber.24.1` | 24 | O Bispo Oco | revisto, mantido |
| `63-saber.24.2` | 24 | Cripta de St. Cuthbert | revisto, mantido |
| `63-saber.24.3` | 24 | Espera a congregação. | revisto, mantido |
| `63-saber.24.4` | 24 | Sino, luz fria e mão pesada. | revisto, mantido |
| `63-saber.24.5` | 24 | Ataque quando a oração para. | revisto, mantido |
| `63-saber.24.6` | 24 | Luz, postura | revisto, mantido |
| `63-saber.24.7` | 24 | O que resta do altar | revisto, mantido |
| `63-saber.24.8` | 24 | "Falta um fiel." | revisto, mantido |
| `63-saber.25.1` | 25 | O Rei Afogado | revisto, mantido |
| `63-saber.25.2` | 25 | Vale do rio | revisto, mantido |
| `63-saber.25.3` | 25 | Na margem alagada. | revisto, mantido |
| `63-saber.25.4` | 25 | Esmaga a água rasa. | revisto, mantido |
| `63-saber.25.5` | 25 | Traga-o para o seco. | revisto, mantido |
| `63-saber.25.6` | 25 | Arco, margem seca | revisto, mantido |
| `63-saber.25.7` | 25 | Manto de pele | revisto, mantido |
| `63-saber.25.8` | 25 | "O rio tem o rei agora." | revisto, mantido |
| `63-saber.29.1` | 29 | Você nunca tinha visto:  | revisto, mantido |
| `63-saber.29.2` | 29 | Você já conhece o jeito:  | revisto, mantido |
| `63-saber.29.3` | 29 | Você sabe como cai:  | revisto, mantido |
| `63-saber.29.4` | 29 | Nada mais a esconder:  | revisto, mantido |
| `63-saber.32.1` | 32 | Os olhos param | revisto, mantido |
| `63-saber.32.2` | 32 | Desvie o olhar. | revisto, mantido |
| `63-saber.32.3` | 32 | O braço recua | revisto, mantido |
| `63-saber.32.4` | 32 | Saia da linha. | revisto, mantido |
| `63-saber.32.5` | 32 | Alguém chama | revisto, mantido |
| `63-saber.32.6` | 32 | Não responda. | revisto, mantido |
| `63-saber.32.7` | 32 | A chama encolhe | revisto, mantido |
| `63-saber.32.8` | 32 | T reacende. | revisto, mantido |
| `63-saber.32.9` | 32 | O ar engrossa | revisto, mantido |
| `63-saber.32.10` | 32 | Saia do círculo. | revisto, mantido |
| `63-saber.32.11` | 32 | Ele sentiu | revisto, mantido |
| `63-saber.32.12` | 32 | Estanque o sangue. | revisto, mantido |
| `63-saber.52.1` | 52 | Animais | revisto, mantido |
| `63-saber.52.2` | 52 | Da névoa | revisto, mantido |
| `63-saber.52.3` | 52 | Os que ficaram | revisto, mantido |
| `63-saber.53.1` | 53 | #v8bl button | revisto, mantido |
| `63-saber.54.1` | 54 | Sem nome ainda | revisto, mantido |
| `63-saber.54.2` | 54 |  · grau  | revisto, mantido |
| `63-saber.54.3` | 54 | Você só ouviu falar. | revisto, mantido |
| `63-saber.54.4` | 54 | Onde vive | revisto, mantido |
| `63-saber.54.5` | 54 | Observe mais, de longe. | revisto, mantido |
| `63-saber.54.6` | 54 | Quando | revisto, mantido |
| `63-saber.54.7` | 54 | Volte em outra hora. | revisto, mantido |
| `63-saber.54.8` | 54 | Como ataca | revisto, mantido |
| `63-saber.54.9` | 54 | Só enfrentando para saber. | revisto, mantido |
| `63-saber.54.10` | 54 | Como responder | revisto, mantido |
| `63-saber.54.11` | 54 | Ainda sem resposta. | revisto, mantido |
| `63-saber.54.12` | 54 | Onde dói | revisto, mantido |
| `63-saber.54.13` | 54 | O corpo dele ainda guarda isso. | revisto, mantido |
| `63-saber.54.14` | 54 | O que deixa | revisto, mantido |
| `63-saber.54.15` | 54 | Abra a carcaça. | revisto, mantido |
| `63-saber.55.1` | 55 | bestGrid v8 | revisto, mantido |

## `src/v8/70-comandos.js`

| ID | Linha | Texto atual | Destino |
|---|---:|---|---|
| `70-comandos.11.1` | 11 | Movimento | revisto, mantido |
| `70-comandos.11.2` | 11 | Andar para a frente | revisto, mantido |
| `70-comandos.11.3` | 11 | KeyW | revisto, mantido |
| `70-comandos.11.4` | 11 | Movimento | revisto, mantido |
| `70-comandos.11.5` | 11 | Andar para trás | revisto, mantido |
| `70-comandos.11.6` | 11 | KeyS | revisto, mantido |
| `70-comandos.11.7` | 11 | Movimento | revisto, mantido |
| `70-comandos.11.8` | 11 | Andar para a esquerda | revisto, mantido |
| `70-comandos.11.9` | 11 | KeyA | revisto, mantido |
| `70-comandos.11.10` | 11 | Movimento | revisto, mantido |
| `70-comandos.11.11` | 11 | Andar para a direita | revisto, mantido |
| `70-comandos.11.12` | 11 | dois toques rolam | revisto, mantido |
| `70-comandos.11.13` | 11 | KeyD | revisto, mantido |
| `70-comandos.11.14` | 11 | ArrowRight | revisto, mantido |
| `70-comandos.12.1` | 12 | Movimento | revisto, mantido |
| `70-comandos.12.2` | 12 | Segurar: correr · toque curto: esquivar | revisto, mantido |
| `70-comandos.12.3` | 12 | gasta fôlego, faz barulho | revisto, mantido |
| `70-comandos.12.4` | 12 | ShiftLeft | revisto, mantido |
| `70-comandos.12.5` | 12 | ShiftRight | revisto, mantido |
| `70-comandos.12.6` | 12 | Movimento | revisto, mantido |
| `70-comandos.12.7` | 12 | Saltar | revisto, mantido |
| `70-comandos.12.8` | 12 | gasta fôlego | revisto, mantido |
| `70-comandos.12.9` | 12 | Space | revisto, mantido |
| `70-comandos.12.10` | 12 | Movimento | revisto, mantido |
| `70-comandos.12.11` | 12 | Agachar | revisto, mantido |
| `70-comandos.12.12` | 12 | passo lento e silencioso | revisto, mantido |
| `70-comandos.12.13` | 12 | ControlLeft | revisto, mantido |
| `70-comandos.12.14` | 12 | Movimento | revisto, mantido |
| `70-comandos.12.15` | 12 | Esquivar (tecla dedicada) | revisto, mantido |
| `70-comandos.12.16` | 12 | AltLeft | revisto, mantido |
| `70-comandos.13.1` | 13 | Combate | revisto, mantido |
| `70-comandos.13.2` | 13 | Ataque leve — segurar: ataque pesado | revisto, mantido |
| `70-comandos.13.3` | 13 | gasta fôlego | revisto, mantido |
| `70-comandos.13.4` | 13 | Mouse0 | revisto, mantido |
| `70-comandos.13.5` | 13 | Combate | revisto, mantido |
| `70-comandos.13.6` | 13 | Bloquear — no tempo certo, apara | revisto, mantido |
| `70-comandos.13.7` | 13 | com arco, aponta | revisto, mantido |
| `70-comandos.13.8` | 13 | Mouse2 | revisto, mantido |
| `70-comandos.13.9` | 13 | Combate | revisto, mantido |
| `70-comandos.13.10` | 13 | Travar no alvo | revisto, mantido |
| `70-comandos.13.11` | 13 | mova o mouse de lado para trocar | revisto, mantido |
| `70-comandos.13.12` | 13 | Mouse1 | revisto, mantido |
| `70-comandos.13.13` | 13 | KeyQ | revisto, mantido |
| `70-comandos.13.14` | 13 | Combate | revisto, mantido |
| `70-comandos.13.15` | 13 | Trocar a arma (mão direita) | revisto, mantido |
| `70-comandos.13.16` | 13 | ArrowRight | revisto, mantido |
| `70-comandos.13.17` | 13 | Combate | revisto, mantido |
| `70-comandos.13.18` | 13 | Trocar o escudo (mão esquerda) | revisto, mantido |
| `70-comandos.13.19` | 13 | ArrowLeft | revisto, mantido |
| `70-comandos.13.20` | 13 | KeyG | revisto, mantido |
| `70-comandos.13.21` | 13 | Combate | revisto, mantido |
| `70-comandos.13.22` | 13 | Trocar munição | revisto, mantido |
| `70-comandos.13.23` | 13 | KeyY | revisto, mantido |
| `70-comandos.14.1` | 14 | Mundo | revisto, mantido |
| `70-comandos.14.2` | 14 | Usar, falar, pegar | revisto, mantido |
| `70-comandos.14.3` | 14 | KeyE | revisto, mantido |
| `70-comandos.14.4` | 14 | Mundo | revisto, mantido |
| `70-comandos.14.5` | 14 | Usar o item do cinto | revisto, mantido |
| `70-comandos.14.6` | 14 | leva tempo, dano interrompe | revisto, mantido |
| `70-comandos.14.7` | 14 | KeyR | revisto, mantido |
| `70-comandos.14.8` | 14 | Mundo | revisto, mantido |
| `70-comandos.14.9` | 14 | Próximo item do cinto | revisto, mantido |
| `70-comandos.14.10` | 14 | ArrowDown | revisto, mantido |
| `70-comandos.14.11` | 14 | WheelDown | revisto, mantido |
| `70-comandos.14.12` | 14 | Mundo | revisto, mantido |
| `70-comandos.14.13` | 14 | Item anterior do cinto | revisto, mantido |
| `70-comandos.14.14` | 14 | WheelUp | revisto, mantido |
| `70-comandos.14.15` | 14 | Mundo | revisto, mantido |
| `70-comandos.14.16` | 14 | Acender ou apagar a tocha | revisto, mantido |
| `70-comandos.14.17` | 14 | protege e denuncia | revisto, mantido |
| `70-comandos.14.18` | 14 | ArrowUp | revisto, mantido |
| `70-comandos.14.19` | 14 | KeyT | revisto, mantido |
| `70-comandos.14.20` | 14 | Mundo | revisto, mantido |
| `70-comandos.14.21` | 14 | Armar armadilha | revisto, mantido |
| `70-comandos.14.22` | 14 | KeyZ | revisto, mantido |
| `70-comandos.14.23` | 14 | Mundo | revisto, mantido |
| `70-comandos.14.24` | 14 | Montar acampamento | revisto, mantido |
| `70-comandos.14.25` | 14 | 2 lenhas | revisto, mantido |
| `70-comandos.14.26` | 14 | KeyV | revisto, mantido |
| `70-comandos.14.27` | 14 | Mundo | revisto, mantido |
| `70-comandos.14.28` | 14 | Preparar comida | revisto, mantido |
| `70-comandos.14.29` | 14 | KeyX | revisto, mantido |
| `70-comandos.15.1` | 15 | Câmera | revisto, mantido |
| `70-comandos.15.2` | 15 | Primeira ou terceira pessoa | revisto, mantido |
| `70-comandos.15.3` | 15 | KeyF | revisto, mantido |
| `70-comandos.16.1` | 16 | Telas | revisto, mantido |
| `70-comandos.16.2` | 16 | Mochila | revisto, mantido |
| `70-comandos.16.3` | 16 | KeyI | revisto, mantido |
| `70-comandos.16.4` | 16 | KeyB | revisto, mantido |
| `70-comandos.16.5` | 16 | Telas | revisto, mantido |
| `70-comandos.16.6` | 16 | Mapa | revisto, mantido |
| `70-comandos.16.7` | 16 | KeyM | revisto, mantido |
| `70-comandos.16.8` | 16 | Telas | revisto, mantido |
| `70-comandos.16.9` | 16 | Personagem | revisto, mantido |
| `70-comandos.16.10` | 16 | Tab | revisto, mantido |
| `70-comandos.16.11` | 16 | KeyC | revisto, mantido |
| `70-comandos.16.12` | 16 | Telas | revisto, mantido |
| `70-comandos.16.13` | 16 | Habilidades | revisto, mantido |
| `70-comandos.16.14` | 16 | KeyK | revisto, mantido |
| `70-comandos.16.15` | 16 | KeyP | revisto, mantido |
| `70-comandos.16.16` | 16 | Telas | revisto, mantido |
| `70-comandos.16.17` | 16 | Diário | revisto, mantido |
| `70-comandos.16.18` | 16 | KeyJ | revisto, mantido |
| `70-comandos.16.19` | 16 | KeyL | revisto, mantido |
| `70-comandos.16.20` | 16 | Telas | revisto, mantido |
| `70-comandos.16.21` | 16 | Bestiário | revisto, mantido |
| `70-comandos.16.22` | 16 | KeyN | revisto, mantido |
| `70-comandos.16.23` | 16 | Telas | revisto, mantido |
| `70-comandos.16.24` | 16 | Comandos | revisto, mantido |
| `70-comandos.16.25` | 16 | KeyH | revisto, mantido |
| `70-comandos.16.26` | 16 | Telas | revisto, mantido |
| `70-comandos.16.27` | 16 | Modo da HUD | revisto, mantido |
| `70-comandos.16.28` | 16 | KeyU | revisto, mantido |
| `70-comandos.16.29` | 16 | Telas | revisto, mantido |
| `70-comandos.16.30` | 16 | Pausa | revisto, mantido |
| `70-comandos.16.31` | 16 | Escape | revisto, mantido |
| `70-comandos.18.1` | 18 | Espaço | revisto, mantido |
| `70-comandos.18.2` | 18 | Shift | revisto, mantido |
| `70-comandos.18.3` | 18 | Shift direito | revisto, mantido |
| `70-comandos.18.4` | 18 | Control | revisto, mantido |
| `70-comandos.18.5` | 18 | Control direito | revisto, mantido |
| `70-comandos.18.6` | 18 | Option | revisto, mantido |
| `70-comandos.18.7` | 18 | Option direito | revisto, mantido |
| `70-comandos.18.8` | 18 | Command | revisto, mantido |
| `70-comandos.18.9` | 18 | Command direito | revisto, mantido |
| `70-comandos.18.10` | 18 | Esc | revisto, mantido |
| `70-comandos.18.11` | 18 | Return | revisto, mantido |
| `70-comandos.18.12` | 18 | Delete | revisto, mantido |
| `70-comandos.20.1` | 20 | Num  | revisto, mantido |
| `70-comandos.34.1` | 34 | KeyW | revisto, mantido |
| `70-comandos.34.2` | 34 | KeyS | revisto, mantido |
| `70-comandos.34.3` | 34 | KeyA | revisto, mantido |
| `70-comandos.34.4` | 34 | KeyD | revisto, mantido |
| `70-comandos.42.1` | 42 | Sem fôlego. | revisto, mantido |
| `70-comandos.44.1` | 44 | Curativo | revisto, mantido |
| `70-comandos.44.2` | 44 | Erva | revisto, mantido |
| `70-comandos.44.3` | 44 | Pão | revisto, mantido |
| `70-comandos.44.4` | 44 | Cantil | revisto, mantido |
| `70-comandos.44.5` | 44 | Refeição | revisto, mantido |
| `70-comandos.44.6` | 44 | Remédio | revisto, mantido |
| `70-comandos.44.7` | 44 | tomando remédio | revisto, mantido |
| `70-comandos.49.1` | 49 | KeyG | revisto, mantido |
| `70-comandos.49.2` | 49 | KeyY | revisto, mantido |
| `70-comandos.49.3` | 49 | Sem  | revisto, mantido |
| `70-comandos.50.1` | 50 | acendendo a tocha | revisto, mantido |
| `70-comandos.50.2` | 50 | KeyZ | revisto, mantido |
| `70-comandos.50.3` | 50 | KeyV | revisto, mantido |
| `70-comandos.50.4` | 50 | KeyX | revisto, mantido |
| `70-comandos.51.1` | 51 | KeyU | revisto, mantido |
| `70-comandos.57.1` | 57 | KeyW | revisto, mantido |
| `70-comandos.57.2` | 57 | KeyA | revisto, mantido |
| `70-comandos.57.3` | 57 | KeyS | revisto, mantido |
| `70-comandos.57.4` | 57 | KeyD | revisto, mantido |
| `70-comandos.57.5` | 57 | ShiftLeft | revisto, mantido |
| `70-comandos.61.1` | 61 | Escape | revisto, mantido |
| `70-comandos.64.1` | 64 | Escape | revisto, mantido |
| `70-comandos.65.1` | 65 | Enter | revisto, mantido |
| `70-comandos.67.1` | 67 | Enter | revisto, mantido |
| `70-comandos.67.2` | 67 | Space | revisto, mantido |
| `70-comandos.67.3` | 67 | Tab | revisto, mantido |
| `70-comandos.67.4` | 67 | Backspace | revisto, mantido |
| `70-comandos.67.5` | 67 | Delete | revisto, mantido |
| `70-comandos.68.1` | 68 | MetaLeft | revisto, mantido |
| `70-comandos.72.1` | 72 | Mouse | revisto, mantido |
| `70-comandos.72.2` | 72 | Mouse | revisto, mantido |
| `70-comandos.73.1` | 73 | Mouse | revisto, mantido |
| `70-comandos.75.1` | 75 | Mouse | revisto, mantido |
| `70-comandos.75.2` | 75 | Mouse | revisto, mantido |
| `70-comandos.77.1` | 77 | WheelDown | revisto, mantido |
| `70-comandos.77.2` | 77 | WheelUp | revisto, mantido |
| `70-comandos.77.3` | 77 | WheelDown | revisto, mantido |
| `70-comandos.77.4` | 77 | WheelUp | revisto, mantido |
| `70-comandos.88.1` | 88 | Nada à vista. | revisto, mantido |
| `70-comandos.143.1` | 143 | '+porId[id][2]+(i?', alternativa':'')+' | revisto, mantido |
| `70-comandos.145.1` | 145 | Sensibilidade | revisto, mantido |
| `70-comandos.146.1` | 146 | Rolar com dois toques | revisto, mantido |
| `70-comandos.146.2` | 146 | desligado, a tecla dedicada continua valendo | revisto, mantido |
| `70-comandos.146.3` | 146 | Tempo entre os toques | revisto, mantido |
| `70-comandos.146.4` | 146 | desligado, alterna | revisto, mantido |
| `70-comandos.146.5` | 146 | Segurar o escudo | revisto, mantido |
| `70-comandos.146.6` | 146 | correntes e gestos: basta manter a tecla | revisto, mantido |
| `70-comandos.146.7` | 146 | Folga no tempo da tecla | revisto, mantido |
| `70-comandos.146.8` | 146 | quanto maior, mais longa a hora certa | revisto, mantido |
| `70-comandos.146.9` | 146 | o corpo se vira para quem está ao alcance, perto da direção em que você já ataca | revisto, mantido |
| `70-comandos.148.1` | 148 | Aperte a nova tecla ou botão para “ | revisto, mantido |
| `70-comandos.148.2` | 148 | ”. Esc cancela, e deixa como estava. | revisto, mantido |
| `70-comandos.148.3` | 148 | Comandos de fábrica de volta. | revisto, mantido |
| `70-comandos.151.1` | 151 | Pronto. | revisto, mantido |
| `70-comandos.151.2` | 151 | Trocar entre si | revisto, mantido |
| `70-comandos.157.1` | 157 | #howPanel ul | revisto, mantido |
| `70-comandos.157.2` | 157 | andar. Dois toques rápidos rolam naquela direção | revisto, mantido |
| `70-comandos.157.3` | 157 | travar no alvo | revisto, mantido |
| `70-comandos.157.4` | 157 | usar, falar, pegar | revisto, mantido |
| `70-comandos.157.5` | 157 | usar o item do cinto | revisto, mantido |
| `70-comandos.157.6` | 157 | primeira ou terceira pessoa | revisto, mantido |
| `70-comandos.157.7` | 157 | pausa e comandos | revisto, mantido |
| `70-comandos.160.1` | 160 | Arraste o joystick para andar até a fogueira. | revisto, mantido |
| `70-comandos.160.2` | 160 | Ande com  | revisto, mantido |
| `70-comandos.160.3` | 160 |  até a fogueira. | revisto, mantido |
| `70-comandos.160.4` | 160 | Arraste o dedo para olhar em volta. | revisto, mantido |
| `70-comandos.160.5` | 160 | Olhe em volta com o analógico direito. | revisto, mantido |
| `70-comandos.160.6` | 160 | Mova o mouse para olhar em volta. | revisto, mantido |
| `70-comandos.161.1` | 161 | Corra até o poço, a leste. | revisto, mantido |
| `70-comandos.161.2` | 161 | Segure  | revisto, mantido |
| `70-comandos.161.3` | 161 |  e corra até o poço, a leste. | revisto, mantido |
| `70-comandos.161.4` | 161 | Toque em ROLAR. | revisto, mantido |
| `70-comandos.161.5` | 161 | Dois toques rápidos em  | revisto, mantido |
| `70-comandos.161.6` | 161 | : o corpo rola. | revisto, mantido |
| `70-comandos.161.7` | 161 |  rola. | revisto, mantido |
| `70-comandos.161.8` | 161 |  salta. O fôlego paga. | revisto, mantido |
| `70-comandos.162.1` | 162 | Toque em TOCHA. | revisto, mantido |
| `70-comandos.162.2` | 162 |  acende a tocha. Eles não gostam dela. Outros gostam. | revisto, mantido |
| `70-comandos.162.3` | 162 | Toque em ATACAR. | revisto, mantido |
| `70-comandos.162.4` | 162 |  golpeia. Segure para o golpe pesado. | revisto, mantido |
| `70-comandos.162.5` | 162 |  levanta o escudo. | revisto, mantido |
| `70-comandos.162.6` | 162 |  prende o olhar num inimigo. | revisto, mantido |
| `70-comandos.162.7` | 162 |  troca entre ver o corpo e ver pelos olhos. | revisto, mantido |
| `70-comandos.163.1` | 163 |  abre a mochila.  | revisto, mantido |
| `70-comandos.163.2` | 163 |  usa o que está no cinto. | revisto, mantido |
| `70-comandos.163.3` | 163 | Fale com a benzedeira, junto à capela ao norte. Dentro dos sinos, seguro. | revisto, mantido |
| `70-comandos.164.1` | 164 |  acende de novo | revisto, mantido |
| `70-comandos.164.2` | 164 | ).replace(/no diário — L/, | revisto, mantido |
| `70-comandos.165.1` | 165 | T reacende | revisto, mantido |
| `70-comandos.165.2` | 165 |  reacende | revisto, mantido |

## `src/v8/72-inventario.js`

| ID | Linha | Texto atual | Destino |
|---|---:|---|---|
| `72-inventario.9.1` | 9 | Capuz de lã | revisto, mantido |
| `72-inventario.9.2` | 9 | Quem anda de capuz não quer conversa. Às vezes é só frio. | revisto, mantido |
| `72-inventario.9.3` | 9 | Gorro de lã | revisto, mantido |
| `72-inventario.9.4` | 9 | Alguém tricotou contando os pontos. Faltou um. | revisto, mantido |
| `72-inventario.9.5` | 9 | Chapéu de palha | revisto, mantido |
| `72-inventario.9.6` | 9 | Sombra de pobre. Serve igual. | revisto, mantido |
| `72-inventario.10.1` | 10 | Coifa de malha | revisto, mantido |
| `72-inventario.10.2` | 10 | Anel por anel, um ferreiro perdeu a vista. | revisto, mantido |
| `72-inventario.10.3` | 10 | Elmo de nasal | revisto, mantido |
| `72-inventario.10.4` | 10 | Guarda o nariz. O resto é com você. | revisto, mantido |
| `72-inventario.10.5` | 10 | Celada | revisto, mantido |
| `72-inventario.10.6` | 10 | Dentro dela, a própria respiração parece de outro. | revisto, mantido |
| `72-inventario.11.1` | 11 | Cachecol | revisto, mantido |
| `72-inventario.11.2` | 11 | O lobo não precisa mais. | revisto, mantido |
| `72-inventario.11.3` | 11 | Gorjal | revisto, mantido |
| `72-inventario.11.4` | 11 | Contra dente e contra corda. | revisto, mantido |
| `72-inventario.11.5` | 11 | Sininho de pescoço | revisto, mantido |
| `72-inventario.11.6` | 11 | Tine quando o ar muda. Ninguém toca nele. | revisto, mantido |
| `72-inventario.12.1` | 12 | Ombreiras de couro | revisto, mantido |
| `72-inventario.12.2` | 12 | Couro de mula velha. Teimoso como ela. | revisto, mantido |
| `72-inventario.12.3` | 12 | Ombreiras de ferro | revisto, mantido |
| `72-inventario.12.4` | 12 | O peso lembra de que lado vem o golpe. | revisto, mantido |
| `72-inventario.13.1` | 13 | Cotoveleiras | revisto, mantido |
| `72-inventario.13.2` | 13 | Dobra junto. Range junto. | revisto, mantido |
| `72-inventario.13.3` | 13 | Braçadeiras de couro | revisto, mantido |
| `72-inventario.13.4` | 13 | Marcadas de corda de arco. | revisto, mantido |
| `72-inventario.13.5` | 13 | Braçadeiras de ferro | revisto, mantido |
| `72-inventario.13.6` | 13 | Já pararam uma lâmina. Dá para ver onde. | revisto, mantido |
| `72-inventario.14.1` | 14 | Luvas de lã | revisto, mantido |
| `72-inventario.14.2` | 14 | De tirar pele sem levar a sua. | revisto, mantido |
| `72-inventario.15.1` | 15 | Cinto de bolsas | revisto, mantido |
| `72-inventario.15.2` | 15 | Tudo à mão. Até o que não devia. | revisto, mantido |
| `72-inventario.15.3` | 15 | Calças acolchoadas | revisto, mantido |
| `72-inventario.15.4` | 15 | Três panos e uma costura honesta. | revisto, mantido |
| `72-inventario.15.5` | 15 | Joelheiras | revisto, mantido |
| `72-inventario.15.6` | 15 | Para quem reza muito ou cai muito. | revisto, mantido |
| `72-inventario.16.1` | 16 | Botas de pele | revisto, mantido |
| `72-inventario.16.2` | 16 | A neve chega depois. | revisto, mantido |
| `72-inventario.16.3` | 16 | Botas de mateiro | revisto, mantido |
| `72-inventario.16.4` | 16 | Sola de feltro. O galho não estala. | revisto, mantido |
| `72-inventario.17.1` | 17 | Capa de lã | revisto, mantido |
| `72-inventario.17.2` | 17 | Pesa molhada. Seca, vale uma fogueira. | revisto, mantido |
| `72-inventario.17.3` | 17 | Mochila de tábua | revisto, mantido |
| `72-inventario.17.4` | 17 | Quem carrega muito anda curvado. Quem anda curvado não vê. | revisto, mantido |
| `72-inventario.18.1` | 18 | Sacola de linho | revisto, mantido |
| `72-inventario.18.2` | 18 | Uma fileira a mais de coisas que talvez sirvam. | revisto, mantido |
| `72-inventario.18.3` | 18 | Alforje de mula | revisto, mantido |
| `72-inventario.18.4` | 18 | A mula reclamou. Você também vai. | revisto, mantido |
| `72-inventario.19.1` | 19 | Cabeça | revisto, mantido |
| `72-inventario.19.2` | 19 | Pescoço | revisto, mantido |
| `72-inventario.19.3` | 19 | Ombros | revisto, mantido |
| `72-inventario.19.4` | 19 | Tronco | revisto, mantido |
| `72-inventario.19.5` | 19 | Braços | revisto, mantido |
| `72-inventario.19.6` | 19 | Antebraços | revisto, mantido |
| `72-inventario.19.7` | 19 | Mãos | revisto, mantido |
| `72-inventario.19.8` | 19 | Cintura | revisto, mantido |
| `72-inventario.19.9` | 19 | Pernas | revisto, mantido |
| `72-inventario.19.10` | 19 | Joelhos | revisto, mantido |
| `72-inventario.19.11` | 19 | Pés | revisto, mantido |
| `72-inventario.19.12` | 19 | Costas | revisto, mantido |
| `72-inventario.19.13` | 19 | Mão direita | revisto, mantido |
| `72-inventario.19.14` | 19 | Mão esquerda | revisto, mantido |
| `72-inventario.19.15` | 19 | Arma nas costas | revisto, mantido |
| `72-inventario.19.16` | 19 | Bolsa | revisto, mantido |
| `72-inventario.20.1` | 20 | cabeca pescoco ombros bracos antebracos joelhos | revisto, mantido |
| `72-inventario.20.2` | 20 | cabeca bracos | revisto, mantido |
| `72-inventario.20.3` | 20 | cabeca ombros bracos antebracos pernas | revisto, mantido |
| `72-inventario.20.4` | 20 | cabeca ombros bracos | revisto, mantido |
| `72-inventario.20.5` | 20 | pescoco antebracos joelhos | revisto, mantido |
| `72-inventario.20.6` | 20 | pescoco antebracos joelhos costas | revisto, mantido |
| `72-inventario.20.7` | 20 | pescoco antebracos joelhos | revisto, mantido |
| `72-inventario.20.8` | 20 | cabeca ombros antebracos | revisto, mantido |
| `72-inventario.20.9` | 20 | pescoco antebracos | revisto, mantido |
| `72-inventario.20.10` | 20 | cabeca ombros antebracos joelhos | revisto, mantido |
| `72-inventario.20.11` | 20 | cabeca ombros antebracos joelhos | revisto, mantido |
| `72-inventario.20.12` | 20 |  pernas | revisto, mantido |
| `72-inventario.20.13` | 20 |  pernas costas | revisto, mantido |
| `72-inventario.20.14` | 20 |  pernas maos | revisto, mantido |
| `72-inventario.20.15` | 20 | ombros antebracos | revisto, mantido |
| `72-inventario.20.16` | 20 | ombros antebracos cabeca | revisto, mantido |
| `72-inventario.20.17` | 20 | ombros antebracos | revisto, mantido |
| `72-inventario.20.18` | 20 | cabeca costas | revisto, mantido |
| `72-inventario.20.19` | 20 | cabeca costas pescoco | revisto, mantido |
| `72-inventario.27.1` | 27 | Pegou:  | revisto, mantido |
| `72-inventario.30.1` | 30 | Sal | revisto, mantido |
| `72-inventario.31.1` | 31 | Carne defumada | revisto, mantido |
| `72-inventario.31.2` | 31 | Carne salgada | revisto, mantido |
| `72-inventario.32.1` | 32 | Carne defumada | revisto, mantido |
| `72-inventario.32.2` | 32 | 1 carne crua + 2 lenhas. Fumaça demora e guarda. | revisto, mantido |
| `72-inventario.32.3` | 32 | Carne salgada | revisto, mantido |
| `72-inventario.32.4` | 32 | 1 carne crua + 1 sal. Dura a estação. Dá sede. | revisto, mantido |
| `72-inventario.36.1` | 36 | Pão | revisto, mantido |
| `72-inventario.36.2` | 36 | Pão de vila. Mais cinza que farinha. | revisto, mantido |
| `72-inventario.36.3` | 36 | Cantil de água | revisto, mantido |
| `72-inventario.36.4` | 36 | Água do poço. O velho diz que ela escuta. | revisto, mantido |
| `72-inventario.36.5` | 36 | Curativo | revisto, mantido |
| `72-inventario.36.6` | 36 | Pano fervido. Aperta e reza. | revisto, mantido |
| `72-inventario.36.7` | 36 | Erva da benzedeira | revisto, mantido |
| `72-inventario.36.8` | 36 | Amarga. O que presta amarga. | revisto, mantido |
| `72-inventario.37.1` | 37 | Flechas | revisto, mantido |
| `72-inventario.37.2` | 37 | munição | revisto, mantido |
| `72-inventario.37.3` | 37 | Contadas. Sempre falta uma. | revisto, mantido |
| `72-inventario.37.4` | 37 | Virotes | revisto, mantido |
| `72-inventario.37.5` | 37 | munição | revisto, mantido |
| `72-inventario.37.6` | 37 | Curtos e mal-educados. | revisto, mantido |
| `72-inventario.37.7` | 37 | Pedras | revisto, mantido |
| `72-inventario.37.8` | 37 | munição | revisto, mantido |
| `72-inventario.37.9` | 37 | De graça, como a primeira briga. | revisto, mantido |
| `72-inventario.38.1` | 38 | Carne crua | revisto, mantido |
| `72-inventario.38.2` | 38 | Ainda quente, se você foi rápido. | revisto, mantido |
| `72-inventario.38.3` | 38 | Carne assada | revisto, mantido |
| `72-inventario.38.4` | 38 | Gordura e sal. Caçador come assim. | revisto, mantido |
| `72-inventario.38.5` | 38 | Carne defumada | revisto, mantido |
| `72-inventario.38.6` | 38 | Cheira a chaminé. Aguenta viagem. | revisto, mantido |
| `72-inventario.38.7` | 38 | Carne salgada | revisto, mantido |
| `72-inventario.38.8` | 38 | Dura mais que certas amizades. | revisto, mantido |
| `72-inventario.39.1` | 39 | Sopa de peixe | revisto, mantido |
| `72-inventario.39.2` | 39 | O corpo lembra que está vivo. | revisto, mantido |
| `72-inventario.39.3` | 39 | Ração de viagem | revisto, mantido |
| `72-inventario.39.4` | 39 | Sem gosto, sem fome. | revisto, mantido |
| `72-inventario.39.5` | 39 | Remédio | revisto, mantido |
| `72-inventario.39.6` | 39 | Ela não diz o que tem dentro. Ela avisa que arde. | revisto, mantido |
| `72-inventario.39.7` | 39 | Armadilha | revisto, mantido |
| `72-inventario.39.8` | 39 | ofício | revisto, mantido |
| `72-inventario.39.9` | 39 | Espera melhor que gente. | revisto, mantido |
| `72-inventario.39.10` | 39 | Pelo de caça | revisto, mantido |
| `72-inventario.39.11` | 39 | ofício | revisto, mantido |
| `72-inventario.39.12` | 39 | Enche travesseiro e denuncia caçador. | revisto, mantido |
| `72-inventario.40.1` | 40 | Peixe do lago | revisto, mantido |
| `72-inventario.40.2` | 40 | Olho de quem viu o fundo. | revisto, mantido |
| `72-inventario.40.3` | 40 | Peixe sinistro | revisto, mantido |
| `72-inventario.40.4` | 40 | Ninguém aqui come. Todo mundo compra. | revisto, mantido |
| `72-inventario.40.5` | 40 | Minério de ferro | revisto, mantido |
| `72-inventario.40.6` | 40 | ofício | revisto, mantido |
| `72-inventario.40.7` | 40 | Pedra com vontade de ser faca. | revisto, mantido |
| `72-inventario.40.8` | 40 | Gema bruta | revisto, mantido |
| `72-inventario.40.9` | 40 | Brilha pouco. Pesa na consciência. | revisto, mantido |
| `72-inventario.40.10` | 40 | Erva medicinal | revisto, mantido |
| `72-inventario.40.11` | 40 | Colhida antes do sino. | revisto, mantido |
| `72-inventario.40.12` | 40 | Cogumelos | revisto, mantido |
| `72-inventario.40.13` | 40 | Os bons. Provavelmente. | revisto, mantido |
| `72-inventario.40.14` | 40 | Frutos do bosque | revisto, mantido |
| `72-inventario.40.15` | 40 | O bosque dá. Depois pergunta. | revisto, mantido |
| `72-inventario.40.16` | 40 | Lenha | revisto, mantido |
| `72-inventario.40.17` | 40 | ofício | revisto, mantido |
| `72-inventario.40.18` | 40 | Uma noite a menos no escuro. | revisto, mantido |
| `72-inventario.40.19` | 40 | Sal | revisto, mantido |
| `72-inventario.40.20` | 40 | ofício | revisto, mantido |
| `72-inventario.40.21` | 40 | Vale mais que conselho. | revisto, mantido |
| `72-inventario.41.1` | 41 | Pele inteira | revisto, mantido |
| `72-inventario.41.2` | 41 | ofício | revisto, mantido |
| `72-inventario.41.3` | 41 | Um golpe só. Curtidor nota. | revisto, mantido |
| `72-inventario.41.4` | 41 | Pele rasgada | revisto, mantido |
| `72-inventario.41.5` | 41 | ofício | revisto, mantido |
| `72-inventario.41.6` | 41 | Você teve pressa. | revisto, mantido |
| `72-inventario.41.7` | 41 | Couro de urso | revisto, mantido |
| `72-inventario.41.8` | 41 | ofício | revisto, mantido |
| `72-inventario.41.9` | 41 | Contam que alguém foi dentro dele até a serra. | revisto, mantido |
| `72-inventario.41.10` | 41 | Presa | revisto, mantido |
| `72-inventario.41.11` | 41 | ofício | revisto, mantido |
| `72-inventario.41.12` | 41 | Criança usa no pescoço. Espanta inveja. | revisto, mantido |
| `72-inventario.41.13` | 41 | Gordura | revisto, mantido |
| `72-inventario.41.14` | 41 | ofício | revisto, mantido |
| `72-inventario.41.15` | 41 | Sopa, sabão e vela. Nessa ordem. | revisto, mantido |
| `72-inventario.41.16` | 41 | Osso | revisto, mantido |
| `72-inventario.41.17` | 41 | ofício | revisto, mantido |
| `72-inventario.41.18` | 41 | Botão, agulha, cabo. Nada se perde. | revisto, mantido |
| `72-inventario.41.19` | 41 | Pena de corvo | revisto, mantido |
| `72-inventario.41.20` | 41 | ofício | revisto, mantido |
| `72-inventario.41.21` | 41 | Dizem que sobra uma quando alguém some. | revisto, mantido |
| `72-inventario.41.22` | 41 | Resíduo da névoa | revisto, mantido |
| `72-inventario.41.23` | 41 | Frio até no fogo. Muda de lugar na bolsa. | revisto, mantido |
| `72-inventario.41.24` | 41 | Sino partido | revisto, mantido |
| `72-inventario.41.25` | 41 | Contou todo mundo. Calou. | revisto, mantido |
| `72-inventario.42.1` | 42 | Chave do sacristão | revisto, mantido |
| `72-inventario.42.2` | 42 | Abre o que devia ficar fechado. | revisto, mantido |
| `72-inventario.42.3` | 42 | Erva amarga | revisto, mantido |
| `72-inventario.42.4` | 42 | A benzedeira pediu. Ela sabe por quê. | revisto, mantido |
| `72-inventario.42.5` | 42 | Badalo do sino | revisto, mantido |
| `72-inventario.42.6` | 42 | A voz do sino, sem o sino. | revisto, mantido |
| `72-inventario.51.1` | 51 | Pão duro, vida dura. | revisto, mantido |
| `72-inventario.51.2` | 51 | Gordura e sal. O corpo agradece. | revisto, mantido |
| `72-inventario.51.3` | 51 | Fumaça e paciência. | revisto, mantido |
| `72-inventario.51.4` | 51 | Boa. A sede vem cobrar. | revisto, mantido |
| `72-inventario.51.5` | 51 | Sopa quente. Lembra alguém. | revisto, mantido |
| `72-inventario.51.6` | 51 | Sem gosto, sem fome. | revisto, mantido |
| `72-inventario.51.7` | 51 | Carne crua. A barriga cobra depois. | revisto, mantido |
| `72-inventario.51.8` | 51 | Doce no começo. | revisto, mantido |
| `72-inventario.51.9` | 51 | Terra e sombra. | revisto, mantido |
| `72-inventario.51.10` | 51 | Cru. Você já foi mais digno. | revisto, mantido |
| `72-inventario.52.1` | 52 | Estava podre. Você sabia. | revisto, mantido |
| `72-inventario.52.2` | 52 | Já passou do ponto. Desce assim mesmo. | revisto, mantido |
| `72-inventario.53.1` | 53 | Sem pão. A padaria abre cedo. | revisto, mantido |
| `72-inventario.53.2` | 53 | Nada pronto para comer. | revisto, mantido |
| `72-inventario.82.1` | 82 | colheita: mesa farta | revisto, mantido |
| `72-inventario.83.1` | 83 | tempestade: ninguém quer sair | revisto, mantido |
| `72-inventario.83.2` | 83 | sua fama chegou antes | revisto, mantido |
| `72-inventario.83.3` | 83 | lembram do que você fez | revisto, mantido |
| `72-inventario.91.1` | 91 | missão | revisto, mantido |
| `72-inventario.95.1` | 95 | munição | revisto, mantido |
| `72-inventario.95.2` | 95 | ofício | revisto, mantido |
| `72-inventario.95.3` | 95 | missão | revisto, mantido |
| `72-inventario.98.1` | 98 | por um fio | revisto, mantido |
| `72-inventario.104.1` | 104 | , uma mão | revisto, mantido |
| `72-inventario.104.2` | 104 | Golpe | revisto, mantido |
| `72-inventario.104.3` | 104 | rápido | revisto, mantido |
| `72-inventario.104.4` | 104 | médio | revisto, mantido |
| `72-inventario.104.5` | 104 | quebra guarda | revisto, mantido |
| `72-inventario.104.6` | 104 | Peso | revisto, mantido |
| `72-inventario.104.7` | 104 | Pede | revisto, mantido |
| `72-inventario.104.8` | 104 | Força  | revisto, mantido |
| `72-inventario.105.1` | 105 | quase nada | revisto, mantido |
| `72-inventario.105.2` | 105 | Peso | revisto, mantido |
| `72-inventario.105.3` | 105 | Já traz | revisto, mantido |
| `72-inventario.106.1` | 106 | um pouco | revisto, mantido |
| `72-inventario.106.2` | 106 | Carga | revisto, mantido |
| `72-inventario.106.3` | 106 | mais silencioso | revisto, mantido |
| `72-inventario.106.4` | 106 | Aviso | revisto, mantido |
| `72-inventario.106.5` | 106 | tine perto do que não é gente | revisto, mantido |
| `72-inventario.106.6` | 106 | Peso | revisto, mantido |
| `72-inventario.106.7` | 106 | Agora | revisto, mantido |
| `72-inventario.107.1` | 107 | Estado | revisto, mantido |
| `72-inventario.107.2` | 107 | passou do ponto | revisto, mantido |
| `72-inventario.107.3` | 107 | Validade | revisto, mantido |
| `72-inventario.107.4` | 107 | vira ainda hoje | revisto, mantido |
| `72-inventario.107.5` | 107 | mais um dia | revisto, mantido |
| `72-inventario.107.6` | 107 | mais  | revisto, mantido |
| `72-inventario.107.7` | 107 |  dias | revisto, mantido |
| `72-inventario.107.8` | 107 | Come-se | revisto, mantido |
| `72-inventario.107.9` | 107 | mata a fome | revisto, mantido |
| `72-inventario.107.10` | 107 | engana a fome | revisto, mantido |
| `72-inventario.107.11` | 107 | mata a sede | revisto, mantido |
| `72-inventario.107.12` | 107 | mata a sede | revisto, mantido |
| `72-inventario.107.13` | 107 | Cura | revisto, mantido |
| `72-inventario.107.14` | 107 | vida, dor e sangue | revisto, mantido |
| `72-inventario.107.15` | 107 | Cura | revisto, mantido |
| `72-inventario.107.16` | 107 | doença | revisto, mantido |
| `72-inventario.107.17` | 107 | Peso | revisto, mantido |
| `72-inventario.107.18` | 107 |  kg cada | revisto, mantido |
| `72-inventario.107.19` | 107 | Quantos | revisto, mantido |
| `72-inventario.107.20` | 107 |  nesta pilha de até  | revisto, mantido |
| `72-inventario.107.21` | 107 | Peso | revisto, mantido |
| `72-inventario.108.1` | 108 | Conserva | revisto, mantido |
| `72-inventario.108.2` | 108 | missão | revisto, mantido |
| `72-inventario.108.3` | 108 | Vale | revisto, mantido |
| `72-inventario.108.4` | 108 | uns  | revisto, mantido |
| `72-inventario.108.5` | 108 |  cobres | revisto, mantido |
| `72-inventario.108.6` | 108 | Origem | revisto, mantido |
| `72-inventario.112.1` | 112 | Não cabe por cima de  | revisto, mantido |
| `72-inventario.128.1` | 128 | missão | revisto, mantido |
| `72-inventario.128.2` | 128 | Isso fica com você. | revisto, mantido |
| `72-inventario.129.1` | 129 | Os corvos acharam o que você deixou. | revisto, mantido |
| `72-inventario.154.1` | 154 | '+n+(co?': vem com '+ARMORS[player.armor].name:'')+' | revisto, mantido |
| `72-inventario.155.1` | 155 | cheio, mas anda | revisto, mantido |
| `72-inventario.156.1` | 156 | munição | revisto, mantido |
| `72-inventario.156.2` | 156 | ofício | revisto, mantido |
| `72-inventario.158.1` | 158 | bem agasalhado | revisto, mantido |
| `72-inventario.158.2` | 158 | passa frio | revisto, mantido |
| `72-inventario.160.1` | 160 |  sel | revisto, mantido |
| `72-inventario.164.1` | 164 | Empunhar | revisto, mantido |
| `72-inventario.164.2` | 164 | Vestir | revisto, mantido |
| `72-inventario.164.3` | 164 | Vestir | revisto, mantido |
| `72-inventario.164.4` | 164 | Comer | revisto, mantido |
| `72-inventario.164.5` | 164 | Beber | revisto, mantido |
| `72-inventario.164.6` | 164 | Usar | revisto, mantido |
| `72-inventario.164.7` | 164 | Armar | revisto, mantido |
| `72-inventario.165.1` | 165 | Pôr nas costas | revisto, mantido |
| `72-inventario.169.1` | 169 | Setas movem.  | revisto, mantido |
| `72-inventario.169.2` | 169 | Return solta. | revisto, mantido |
| `72-inventario.173.1` | 173 | Enter | revisto, mantido |
| `72-inventario.173.2` | 173 | Space | revisto, mantido |
| `72-inventario.173.3` | 173 | Backspace | revisto, mantido |
| `72-inventario.173.4` | 173 | Delete | revisto, mantido |
| `72-inventario.174.1` | 174 | px) scale(1.06) | revisto, mantido |
| `72-inventario.177.1` | 177 | Mais vida | revisto, mantido |
| `72-inventario.177.2` | 177 | Mais fôlego | revisto, mantido |
| `72-inventario.177.3` | 177 | Mais braço | revisto, mantido |
| `72-inventario.186.1` | 186 | tomando remédio | revisto, mantido |
| `72-inventario.194.1` | 194 | o sininho tine | revisto, mantido |

## `src/v8/74-mercado.js`

| ID | Linha | Texto atual | Destino |
|---|---:|---|---|
| `74-mercado.12.1` | 12 | Marta da Praça | revisto, mantido |
| `74-mercado.12.2` | 12 | Olha com os olhos. A mão custa. | revisto, mantido |
| `74-mercado.13.1` | 13 | Bento Forno-Frio | revisto, mantido |
| `74-mercado.13.2` | 13 | Quente agora. Pedra amanhã. Escolhe. | revisto, mantido |
| `74-mercado.14.1` | 14 | Nuno Curtume | revisto, mantido |
| `74-mercado.14.2` | 14 | Não respira fundo e a gente se entende. | revisto, mantido |
| `74-mercado.15.1` | 15 | Borin, o Ferreiro | revisto, mantido |
| `74-mercado.15.2` | 15 | Ferro não mente. Quem vende, sim. Eu só faço. | revisto, mantido |
| `74-mercado.16.1` | 16 | Mestra Iria | revisto, mantido |
| `74-mercado.16.2` | 16 | Senta. Se doer, é porque ainda está aí. | revisto, mantido |
| `74-mercado.17.1` | 17 | Tobias do Sino Partido | revisto, mantido |
| `74-mercado.17.2` | 17 | Pagou, sentou. Não pagou, varre. | revisto, mantido |
| `74-mercado.18.1` | 18 | Duarte Sem-Pergunta | revisto, mantido |
| `74-mercado.18.2` | 18 | Não me conta de onde veio. Sério. Não conta. | revisto, mantido |
| `74-mercado.19.1` | 19 | O Comerciante da Névoa | revisto, mantido |
| `74-mercado.19.2` | 19 | O preço já estava certo antes de você chegar. | revisto, mantido |
| `74-mercado.27.1` | 27 | último | revisto, mantido |
| `74-mercado.28.1` | 28 | tem dono procurando | revisto, mantido |
| `74-mercado.28.2` | 28 | aqui tudo vale menos | revisto, mantido |
| `74-mercado.28.3` | 28 | ninguém mais traz isto | revisto, mantido |
| `74-mercado.28.4` | 28 | preço de sempre | revisto, mantido |
| `74-mercado.28.5` | 28 | preço de conhecido | revisto, mantido |
| `74-mercado.28.6` | 28 | não esqueceu o que você fez | revisto, mantido |
| `74-mercado.28.7` | 28 | é tudo o que tem no bolso | revisto, mantido |
| `74-mercado.32.1` | 32 | O forno ainda dorme. Volta antes do sol. | revisto, mantido |
| `74-mercado.32.2` | 32 | Fechado. Volta com luz. | revisto, mantido |
| `74-mercado.33.1` | 33 | Pra você, não tem. Nem hoje nem depois. | revisto, mantido |
| `74-mercado.36.1` | 36 | missão | revisto, mantido |
| `74-mercado.37.1` | 37 | Acabou. Amanhã, quem sabe. | revisto, mantido |
| `74-mercado.37.2` | 37 | Faltam cobres. Aqui não se anota. | revisto, mantido |
| `74-mercado.38.1` | 38 | &&V8.posse.includes(B(it.k)))return diz( | revisto, mantido |
| `74-mercado.39.1` | 39 | É seu. Não volta. | revisto, mantido |
| `74-mercado.40.1` | 40 | Isso já morreu duas vezes. Leva embora. | revisto, mantido |
| `74-mercado.41.1` | 41 | tentou vender coisa roubada | revisto, mantido |
| `74-mercado.41.2` | 41 | “Isso tem dono. Conheço o dono.” (d20  | revisto, mantido |
| `74-mercado.41.3` | 41 | , pedia 13) | revisto, mantido |
| `74-mercado.42.1` | 42 | O bolso secou. Volta amanhã. | revisto, mantido |
| `74-mercado.43.1` | 43 | Recebeu  | revisto, mantido |
| `74-mercado.43.2` | 43 |  cobres. | revisto, mantido |
| `74-mercado.50.1` | 50 | , roubado | revisto, mantido |
| `74-mercado.50.2` | 50 |  cobres | revisto, mantido |
| `74-mercado.50.3` | 50 | ninguém come isso | revisto, mantido |
| `74-mercado.52.1` | 52 | Nada do que você traz interessa aqui. | revisto, mantido |
| `74-mercado.52.2` | 52 | A banca está vazia hoje. | revisto, mantido |
| `74-mercado.52.3` | 52 | Comprar | revisto, mantido |
| `74-mercado.52.4` | 52 | Vender | revisto, mantido |
| `74-mercado.52.5` | 52 |  por  | revisto, mantido |
| `74-mercado.54.1` | 54 | Trabalho custa. Volta com cobre. | revisto, mantido |
| `74-mercado.55.1` | 55 | Você não tem almas para isso. | revisto, mantido |
| `74-mercado.55.2` | 55 | Faltam cobres. | revisto, mantido |
| `74-mercado.56.1` | 56 | #marketBox [data-k] | revisto, mantido |

## `src/v8/76-gente.js`

| ID | Linha | Texto atual | Destino |
|---|---:|---|---|
| `76-gente.15.1` | 15 | A milícia pagou reparo em cobre miúdo. Alguém abriu o cofre. | revisto, mantido |
| `76-gente.15.2` | 15 | A milícia está paga com dinheiro de morto. | revisto, mantido |
| `76-gente.15.3` | 15 | Viram fogueira nas ruínas do nordeste. Gente viva. | revisto, mantido |
| `76-gente.15.4` | 15 | As ruínas acendem sozinhas. | revisto, mantido |
| `76-gente.15.5` | 15 | Lobo branco perto do curral do Jeremias. | revisto, mantido |
| `76-gente.15.6` | 15 | Um lobo branco anda de pé no curral. | revisto, mantido |
| `76-gente.15.7` | 15 | O Dinis pegou um peixe com olho de gente. | revisto, mantido |
| `76-gente.15.8` | 15 | O Dinis pegou um homem com olho de peixe. | revisto, mantido |
| `76-gente.15.9` | 15 | Há um rapaz escondido nas pedras do sudoeste. Magro. | revisto, mantido |
| `76-gente.15.10` | 15 | Uma assombração come raiz no sudoeste. | revisto, mantido |
| `76-gente.15.11` | 15 | O poço desceu um palmo. | revisto, mantido |
| `76-gente.15.12` | 15 | O poço secou. | revisto, mantido |
| `76-gente.15.13` | 15 | Um monge descalço vem pela estrada sul. | revisto, mantido |
| `76-gente.15.14` | 15 | Vem vindo uma procissão. Todos descalços. | revisto, mantido |
| `76-gente.15.15` | 15 | Na serra, o frio está matando urso. | revisto, mantido |
| `76-gente.15.16` | 15 | Os ursos estão descendo. Em fila. | revisto, mantido |
| `76-gente.17.1` | 17 | O Comerciante da Névoa abriu banca:  | revisto, mantido |
| `76-gente.17.2` | 17 | O Comerciante levou alguém:  | revisto, mantido |
| `76-gente.17.3` | 17 | Já rodou muito, isto:  | revisto, mantido |
| `76-gente.34.1` | 34 | Ler a cruz | revisto, mantido |
| `76-gente.34.2` | 34 | Alguém deixou cera de vela. | revisto, mantido |
| `76-gente.35.1` | 35 |  morreu. Viram quem foi. | revisto, mantido |
| `76-gente.35.2` | 35 |  foi embora a pé, dizem. De olho fechado. | revisto, mantido |
| `76-gente.35.3` | 35 | matou  | revisto, mantido |
| `76-gente.35.4` | 35 | sangue na vila | revisto, mantido |
| `76-gente.36.1` | 36 | A banca | revisto, mantido |
| `76-gente.36.2` | 36 | Um pano preto por cima. Ninguém assumiu o lugar. | revisto, mantido |
| `76-gente.39.1` | 39 | Falta cobre.  | revisto, mantido |
| `76-gente.39.2` | 39 | , é o que custa. | revisto, mantido |
| `76-gente.40.1` | 40 | Hoje já foi. Amanhã. | revisto, mantido |
| `76-gente.42.1` | 42 | Tratar a doença, 70 cobres | revisto, mantido |
| `76-gente.42.2` | 42 | Cuidar das feridas, 25 cobres | revisto, mantido |
| `76-gente.42.3` | 42 | Chá amargo, reza curta. Não volta pra água parada. | revisto, mantido |
| `76-gente.42.4` | 42 | Fechou. Leva uma erva e não coça. | revisto, mantido |
| `76-gente.43.1` | 43 | Pedir um toque contra a névoa, 15 cobres | revisto, mantido |
| `76-gente.43.2` | 43 | Um só. Se eu der dois, eles pensam que é festa. | revisto, mantido |
| `76-gente.44.1` | 44 | Pedir bênção, 20 cobres | revisto, mantido |
| `76-gente.44.2` | 44 | Vai leve. Dura até o próximo sino, se você não gastar à toa. | revisto, mantido |
| `76-gente.45.1` | 45 | Esquentar e secar a roupa, 4 cobres | revisto, mantido |
| `76-gente.45.2` | 45 | Seco e quente. Aproveita, não dura. | revisto, mantido |
| `76-gente.46.1` | 46 | Dormir até de manhã, 12 cobres | revisto, mantido |
| `76-gente.46.2` | 46 | Amanheceu. Você não ouviu nada. Eu ouvi por você. | revisto, mantido |
| `76-gente.47.1` | 47 | Vender o seu peixe, 14 cobres cada | revisto, mantido |
| `76-gente.47.2` | 47 | Pedir um conselho de pesca | revisto, mantido |
| `76-gente.47.3` | 47 |  peixes. Todos de olho fechado. Bom. | revisto, mantido |
| `76-gente.47.4` | 47 | Esse serve. | revisto, mantido |
| `76-gente.47.5` | 47 | Espera a linha pesar duas vezes. A primeira é brincadeira dele. | revisto, mantido |
| `76-gente.48.1` | 48 | Flechas empenadas, 12 por 20 cobres | revisto, mantido |
| `76-gente.48.2` | 48 | Conta. Doze. Hah. Treze não. | revisto, mantido |
| `76-gente.49.1` | 49 | Remendar a armadura, 10 cobres | revisto, mantido |
| `76-gente.49.2` | 49 | Ponto miúdo. Vai segurar mais que você. | revisto, mantido |
| `76-gente.50.1` | 50 | Firmar a arma no cabo, 14 cobres | revisto, mantido |
| `76-gente.50.2` | 50 | Não ficou bonita. Ficou firme. | revisto, mantido |
| `76-gente.51.1` | 51 | Pagar por notícia que preste, 5 cobres | revisto, mantido |
| `76-gente.52.1` | 52 | Um prato do caldeirão, 8 cobres | revisto, mantido |
| `76-gente.52.2` | 52 | Come. Não olha. Come. | revisto, mantido |
| `76-gente.53.1` | 53 | Perguntar do caminho | revisto, mantido |
| `76-gente.53.2` | 53 | Marco no seu mapa:  | revisto, mantido |
| `76-gente.53.3` | 53 | . Vai com luz e volta com pressa. | revisto, mantido |
| `76-gente.53.4` | 53 | Você já sabe tudo o que eu sei. Azar o nosso. | revisto, mantido |
| `76-gente.54.1` | 54 | Dar comida a ele | revisto, mantido |
| `76-gente.54.2` | 54 | Você também não tem. Tudo bem. | revisto, mantido |
| `76-gente.54.3` | 54 | deu comida | revisto, mantido |
| `76-gente.54.4` | 54 | (Come de costas, depressa. Depois divide um pedaço com você.) | revisto, mantido |
| `76-gente.55.1` | 55 | Levar um recado, paga 18 cobres | revisto, mantido |
| `76-gente.55.2` | 55 | Ainda está com você. É para  | revisto, mantido |
| `76-gente.55.3` | 55 | Para  | revisto, mantido |
| `76-gente.55.4` | 55 | . Diz só: “ | revisto, mantido |
| `76-gente.55.5` | 55 | a porta é a outra | revisto, mantido |
| `76-gente.55.6` | 55 | não era ele | revisto, mantido |
| `76-gente.55.7` | 55 | sexta, com lanterna | revisto, mantido |
| `76-gente.55.8` | 55 | a moeda está molhada | revisto, mantido |
| `76-gente.55.9` | 55 | ”. Não repete no caminho. | revisto, mantido |
| `76-gente.56.1` | 56 | Trazer lã caída e contar as ovelhas | revisto, mantido |
| `76-gente.56.2` | 56 | Quantas deu? Não fala. Toma, e um queijo. | revisto, mantido |
| `76-gente.56.3` | 56 | Ajudar uma hora no campo | revisto, mantido |
| `76-gente.56.4` | 56 | Fileira reta. Para estranho, muito reta. | revisto, mantido |
| `76-gente.56.5` | 56 | Carregar sacos no moinho | revisto, mantido |
| `76-gente.56.6` | 56 | Ele disse obrigado. Você viu? Com a sobrancelha. | revisto, mantido |
| `76-gente.56.7` | 56 | Ajudar a abrir uma cova | revisto, mantido |
| `76-gente.56.8` | 56 | Funda o bastante. Pra ele. Obrigado. | revisto, mantido |
| `76-gente.57.1` | 57 | Aprender a bater ferro | revisto, mantido |
| `76-gente.57.2` | 57 | Você mesmo consertou. Torto, mas consertou! | revisto, mantido |
| `76-gente.57.3` | 57 | Aprender a derrubar sem susto | revisto, mantido |
| `76-gente.57.4` | 57 | Corta do lado que ela já quer cair. | revisto, mantido |
| `76-gente.57.5` | 57 | Treinar a guarda | revisto, mantido |
| `76-gente.57.6` | 57 | De novo. De novo. Melhor. O fôlego vem. | revisto, mantido |
| `76-gente.57.7` | 57 | Aprender a pisar | revisto, mantido |
| `76-gente.57.8` | 57 | Borda do pé primeiro. Agora o bicho tem dúvida. | revisto, mantido |
| `76-gente.57.9` | 57 | Aprender a abrir porta alheia | revisto, mantido |
| `76-gente.57.10` | 57 | Gazua embaixo, paciência em cima. E leia a placa antes. | revisto, mantido |
| `76-gente.58.1` | 58 | Ver o que você vende | revisto, mantido |
| `76-gente.58.2` | 58 | Ver a banca | revisto, mantido |
| `76-gente.59.1` | 59 | , uma hora | revisto, mantido |
| `76-gente.59.2` | 59 | Por hoje chega. Amanhã tem mais. | revisto, mantido |
| `76-gente.59.3` | 59 | Você mal fica em pé. Descansa primeiro. | revisto, mantido |
| `76-gente.59.4` | 59 | trabalhou lado a lado | revisto, mantido |
| `76-gente.60.1` | 60 | , de novo | revisto, mantido |
| `76-gente.60.2` | 60 | , 40 cobres | revisto, mantido |
| `76-gente.60.3` | 60 | O resto é com você. | revisto, mantido |
| `76-gente.60.4` | 60 | Um dia de cada vez. | revisto, mantido |
| `76-gente.65.1` | 65 | Você tem coragem de vir aqui.  | revisto, mantido |
| `76-gente.65.2` | 65 | Eu sei o que você fez. | revisto, mantido |
| `76-gente.65.3` | 65 | Você  | revisto, mantido |
| `76-gente.65.4` | 65 | . Está anotado. | revisto, mantido |
| `76-gente.68.1` | 68 | levou o recado certo | revisto, mantido |
| `76-gente.68.2` | 68 | trouxe um recado | revisto, mantido |
| `76-gente.68.3` | 68 | (Escuta o recado e fica quieto um instante.) Certo. Toma, já veio pago. 18 cobres. | revisto, mantido |
| `76-gente.71.1` | 71 | Sobre o que você me pediu | revisto, mantido |
| `76-gente.73.1` | 73 | Cama, sopa e notícia | revisto, mantido |
| `76-gente.73.2` | 73 | Doar 30 cobres à igreja | revisto, mantido |
| `76-gente.73.3` | 73 | Guarda. Você precisa mais. | revisto, mantido |
| `76-gente.73.4` | 73 | Doação feita. | revisto, mantido |
| `76-gente.73.5` | 73 | deu aos pobres | revisto, mantido |
| `76-gente.73.6` | 73 | Vai virar lenha para quem não tem. Obrigado. | revisto, mantido |
| `76-gente.74.1` | 74 | Conta de você | revisto, mantido |
| `76-gente.74.2` | 74 | Quem é você? | revisto, mantido |
| `76-gente.74.3` | 74 | Não te devo história. | revisto, mantido |
| `76-gente.74.4` | 74 | Uns  | revisto, mantido |
| `76-gente.74.5` | 74 |  anos | revisto, mantido |
| `76-gente.74.6` | 74 | . Mora:  | revisto, mantido |
| `76-gente.75.1` | 75 | E os outros daqui? | revisto, mantido |
| `76-gente.76.1` | 76 | O que andam dizendo? | revisto, mantido |
| `76-gente.77.1` | 77 | Você queria me contar uma coisa | revisto, mantido |
| `76-gente.77.2` | 77 | Ainda não. Volta outro dia. | revisto, mantido |
| `76-gente.77.3` | 77 | Hoje já falei demais. | revisto, mantido |
| `76-gente.77.4` | 77 | ouviu até o fim | revisto, mantido |
| `76-gente.77.5` | 77 |  anda mais leve. | revisto, mantido |
| `76-gente.77.6` | 77 |  anda sem tocar o chão. | revisto, mantido |
| `76-gente.78.1` | 78 | [Carisma] O que você não está me contando? | revisto, mantido |
| `76-gente.78.2` | 78 | Já perguntou hoje. A resposta não mudou. | revisto, mantido |
| `76-gente.78.3` | 78 | , pedia  | revisto, mantido |
| `76-gente.78.4` | 78 | Fechou a cara. | revisto, mantido |
| `76-gente.79.1` | 79 | Dar um pão | revisto, mantido |
| `76-gente.79.2` | 79 | dividiu o pão | revisto, mantido |
| `76-gente.79.3` | 79 | (Guarda metade no bolso.) É pra depois. | revisto, mantido |
| `76-gente.79.4` | 79 | Outra vez? Assim eu acostumo. | revisto, mantido |
| `76-gente.79.5` | 79 | Pão não se recusa. Obrigado. | revisto, mantido |
| `76-gente.81.1` | 81 | Ir embora | revisto, mantido |
| `76-gente.93.1` | 93 | O da fogueira fez uma coisa boa. Vi quem viu. | revisto, mantido |
| `76-gente.93.2` | 93 | O da fogueira é santo. Dizem que não come. | revisto, mantido |
| `76-gente.93.3` | 93 | O da fogueira fez coisa feia. Não deixa a porta aberta. | revisto, mantido |
| `76-gente.93.4` | 93 | O da lagoa anda com dois corpos. O dele e o outro. | revisto, mantido |
| `76-gente.94.1` | 94 | Caiu um dos grandes. O chão tremeu até o poço. | revisto, mantido |
| `76-gente.94.2` | 94 | Foi um raio. Ninguém mata aquilo. | revisto, mantido |

## `src/v8/77-rotina.js`

| ID | Linha | Texto atual | Destino |
|---|---:|---|---|
| `77-rotina.30.1` | 30 | Abrir o curral | revisto, mantido |
| `77-rotina.30.2` | 30 | o portão range | revisto, mantido |
| `77-rotina.31.1` | 31 | Fechar o curral | revisto, mantido |
| `77-rotina.31.2` | 31 | Abrir o curral | revisto, mantido |
| `77-rotina.78.1` | 78 | Isso no seu braço é seu? | revisto, mantido |
| `77-rotina.78.2` | 78 | Está pingando. Não na minha porta. | revisto, mantido |
| `77-rotina.78.3` | 78 | Guarda isso. Tem criança. | revisto, mantido |
| `77-rotina.78.4` | 78 | Aqui não. | revisto, mantido |
| `77-rotina.78.5` | 78 | Tosse pra lá. | revisto, mantido |
| `77-rotina.78.6` | 78 | Essa tosse eu conheço. | revisto, mantido |
| `77-rotina.78.7` | 78 | Perdeu o quê no chão? | revisto, mantido |
| `77-rotina.78.8` | 78 | Eu estou vendo você. | revisto, mantido |
| `77-rotina.78.9` | 78 | Corre de quê? | revisto, mantido |
| `77-rotina.78.10` | 78 | Isso ainda está quente. | revisto, mantido |
| `77-rotina.78.11` | 78 | É esse. Não olha. | revisto, mantido |
| `77-rotina.78.12` | 78 | Entra, menino. Entra. | revisto, mantido |
| `77-rotina.78.13` | 78 | Vai morrer em pé, desse jeito. | revisto, mantido |
| `77-rotina.91.1` | 91 | uma tranca corre | revisto, mantido |
| `77-rotina.101.1` | 101 | passos que fogem | revisto, mantido |
| `77-rotina.135.1` | 135 | Volta com sol. | revisto, mantido |
| `77-rotina.135.2` | 135 | A porta não abre depois do sino. | revisto, mantido |
| `77-rotina.135.3` | 135 | Quem é de casa não bate. | revisto, mantido |
| `77-rotina.135.4` | 135 | Não tem ninguém. Vai embora. | revisto, mantido |
| `77-rotina.135.5` | 135 | Eu conto até três e apago a vela. | revisto, mantido |
| `77-rotina.137.1` | 137 | três batidas na madeira | revisto, mantido |
| `77-rotina.138.1` | 138 | Uma voz atrás da porta | revisto, mantido |
| `77-rotina.138.2` | 138 | Anda. Entra antes que me arrependa. | revisto, mantido |
| `77-rotina.138.3` | 138 | Ah. É você. Depressa. | revisto, mantido |
| `77-rotina.138.4` | 138 | Ninguém responde. | revisto, mantido |
| `77-rotina.138.5` | 138 | a tranca corre | revisto, mantido |
| `77-rotina.140.1` | 140 | Bater na porta | revisto, mantido |
| `77-rotina.142.1` | 142 | Bater na porta | revisto, mantido |

## `src/v8/78-hud.js`

| ID | Linha | Texto atual | Destino |
|---|---:|---|---|
| `78-hud.26.1` | 26 | Abrir o bestiário | revisto, mantido |
| `78-hud.30.1` | 30 | carga demais | revisto, mantido |
| `78-hud.30.2` | 30 | com fome | revisto, mantido |
| `78-hud.30.3` | 30 | com sede | revisto, mantido |
| `78-hud.30.4` | 30 | com dor | revisto, mantido |
| `78-hud.30.5` | 30 | arma quebrada | revisto, mantido |
| `78-hud.30.6` | 30 | roupa em farrapos | revisto, mantido |
| `78-hud.30.7` | 30 | roupa por um fio | revisto, mantido |
| `78-hud.34.1` | 34 | OctahedronGeometry | revisto, mantido |
| `78-hud.35.1` | 35 | OctahedronGeometry | revisto, mantido |

## `src/v8/79-lagoa.js`

| ID | Linha | Texto atual | Destino |
|---|---:|---|---|
| `79-lagoa.142.1` | 142 | LatheGeometry | revisto, mantido |
| `79-lagoa.157.1` | 157 | o lume da lagoa | revisto, mantido |
| `79-lagoa.158.1` | 158 | a lagoa da revelação | revisto, mantido |
| `79-lagoa.159.1` | 159 | Lagoa da Revelação | revisto, mantido |
| `79-lagoa.160.1` | 160 | A trouxa com o meu nó | revisto, mantido |
| `79-lagoa.160.2` | 160 | Um nó de três voltas, do jeito que só eu dou. Dentro, um sino de criança sem badalo. Alguém me trouxe até aqui, acendeu o lume e foi embora antes que eu subisse. | revisto, mantido |
| `79-lagoa.160.3` | 160 | Nomes na beira da estrada | revisto, mantido |
| `79-lagoa.160.4` | 160 | Riscaram os nomes em fila, do mais velho ao mais novo. O último ainda tem pó de pedra dentro da letra. Faltam dois para acabar a laje. | revisto, mantido |

## `src/v8/80-abertura.js`

| ID | Linha | Texto atual | Destino |
|---|---:|---|---|
| `80-abertura.8.1` | 8 |  fora ·  | revisto, mantido |
| `80-abertura.26.1` | 26 | Lagoa da Revelação | revisto, mantido |
| `80-abertura.100.1` | 100 | o elo da mão cede | revisto, mantido |
| `80-abertura.100.2` | 100 | o outro pulso solta | revisto, mantido |
| `80-abertura.100.3` | 100 | o peso cai da cintura | revisto, mantido |
| `80-abertura.100.4` | 100 | silêncio | revisto, mantido |
| `80-abertura.100.5` | 100 | a corrente do pé segura | revisto, mantido |
| `80-abertura.113.1` | 113 |  — acordar no píer | revisto, mantido |
| `80-abertura.124.1` | 124 | correntes, abafadas | revisto, mantido |
| `80-abertura.124.2` | 124 | um corpo tenta respirar | revisto, mantido |
| `80-abertura.141.1` | 141 | quase — e a água puxa de volta | revisto, mantido |
| `80-abertura.148.1` | 148 | tosse, ar, água | revisto, mantido |
| `80-abertura.148.2` | 148 | um sino, muito longe | revisto, mantido |
| `80-abertura.149.1` | 149 | opacity 2.4s | revisto, mantido |
| `80-abertura.150.1` | 150 | Acordar no píer | revisto, mantido |
| `80-abertura.153.1` | 153 | Alcançar a luz. | revisto, mantido |
| `80-abertura.153.2` | 153 | Secar-se. | revisto, mantido |
| `80-abertura.153.3` | 153 | Olhar o que deixaram aqui. | revisto, mantido |
| `80-abertura.153.4` | 153 | Seguir a estrada. | revisto, mantido |
| `80-abertura.153.5` | 153 | Seguir a estrada. | revisto, mantido |
| `80-abertura.159.1` | 159 | Subir no píer | revisto, mantido |
| `80-abertura.165.1` | 165 | Secar-se no lume | revisto, mantido |
| `80-abertura.165.2` | 165 | secando a roupa e as mãos | revisto, mantido |
| `80-abertura.165.3` | 165 | O frio sai devagar, dedo por dedo. | revisto, mantido |
| `80-abertura.166.1` | 166 | Vestir a roupa seca | revisto, mantido |
| `80-abertura.166.2` | 166 | Serve. Serve bem demais. | revisto, mantido |
| `80-abertura.167.1` | 167 | Comer do caldo | revisto, mantido |
| `80-abertura.167.2` | 167 | comendo, com as duas mãos na panela | revisto, mantido |
| `80-abertura.167.3` | 167 | Ainda quente. Alguém saiu há pouco. | revisto, mantido |
| `80-abertura.168.1` | 168 | Desatar a trouxa | revisto, mantido |
| `80-abertura.168.2` | 168 | O nó é seu. Ninguém mais dá esse nó. | revisto, mantido |
| `80-abertura.169.1` | 169 | Pegar a tocha | revisto, mantido |
| `80-abertura.169.2` | 169 | Tocha na mão.  | revisto, mantido |
| `80-abertura.169.3` | 169 |  acende. | revisto, mantido |
| `80-abertura.170.1` | 170 | Ler a tábua riscada | revisto, mantido |
| `80-abertura.170.2` | 170 | Riscaram o nome com força. Ainda dá para ler: é o seu. | revisto, mantido |
| `80-abertura.171.1` | 171 | Ler os nomes da pedra | revisto, mantido |
| `80-abertura.171.2` | 171 | Nomes riscados, e um pano limpo dobrado por baixo da vela. | revisto, mantido |
| `80-abertura.171.3` | 171 | Os nomes continuam lá. | revisto, mantido |
| `80-abertura.186.1` | 186 | uma coruja | revisto, mantido |
| `80-abertura.186.2` | 186 | O escuro fecha.  | revisto, mantido |
| `80-abertura.186.3` | 186 |  acende a tocha. | revisto, mantido |
| `80-abertura.186.4` | 186 | um galho quebra no mato | revisto, mantido |
| `80-abertura.186.5` | 186 | algo se afasta | revisto, mantido |
| `80-abertura.187.1` | 187 | um uivo, longe | revisto, mantido |
| `80-abertura.187.2` | 187 | Luz de vela, lá no alto. Uma vila. | revisto, mantido |
| `80-abertura.187.3` | 187 | um sino chama | revisto, mantido |

## `src/v8/82-tela.js`

| ID | Linha | Texto atual | Destino |
|---|---:|---|---|
| `82-tela.89.1` | 89 | sem fôlego | revisto, mantido |
| `82-tela.90.1` | 90 | com frio | revisto, mantido |
| `82-tela.91.1` | 91 | com fome | revisto, mantido |
| `82-tela.91.2` | 91 | morrendo de fome | revisto, mantido |
| `82-tela.92.1` | 92 | com sede | revisto, mantido |
| `82-tela.92.2` | 92 | boca seca | revisto, mantido |
| `82-tela.92.3` | 92 | morrendo de sede | revisto, mantido |
| `82-tela.93.1` | 93 | com sono | revisto, mantido |
| `82-tela.93.2` | 93 | caindo de sono | revisto, mantido |
| `82-tela.94.1` | 94 | tocha baixa | revisto, mantido |
| `82-tela.94.2` | 94 | tocha no fim | revisto, mantido |
| `82-tela.102.1` | 102 |  bate | revisto, mantido |
| `82-tela.106.1` | 106 | frio fome sede sono | revisto, mantido |
| `82-tela.131.1` | 131 | 400 18px Cinzel | revisto, mantido |
| `82-tela.137.1` | 137 | sob teto | revisto, mantido |
| `82-tela.137.2` | 137 | tempo das  | revisto, mantido |
| `82-tela.145.1` | 145 | automática | revisto, mantido |
| `82-tela.145.2` | 145 | média | revisto, mantido |
| `82-tela.145.3` | 145 | Imersivo | revisto, mantido |
| `82-tela.145.4` | 145 | Padrão | revisto, mantido |
| `82-tela.145.5` | 145 | Expandido | revisto, mantido |
| `82-tela.146.1` | 146 | Imagem | revisto, mantido |
| `82-tela.147.1` | 147 | Qualidade | revisto, mantido |
| `82-tela.147.2` | 147 | automática ajusta sozinha para o M1 não esquentar | revisto, mantido |
| `82-tela.148.1` | 148 | Campo de visão | revisto, mantido |
| `82-tela.148.2` | 148 | mais largo mostra mais e aproxima menos | revisto, mantido |
| `82-tela.148.3` | 148 |  graus | revisto, mantido |
| `82-tela.149.1` | 149 | Som | revisto, mantido |
| `82-tela.150.1` | 150 | Volume | revisto, mantido |
| `82-tela.150.2` | 150 | tudo o que se ouve no vale | revisto, mantido |
| `82-tela.151.1` | 151 | Som por escrito | revisto, mantido |
| `82-tela.151.2` | 151 | uivos, passos e direção viram palavra | revisto, mantido |
| `82-tela.152.1` | 152 | Interface | revisto, mantido |
| `82-tela.153.1` | 153 | Quanto aparece | revisto, mantido |
| `82-tela.153.2` | 153 | imersivo só mostra o que pede socorro | revisto, mantido |
| `82-tela.154.1` | 154 | Tamanho | revisto, mantido |
| `82-tela.154.2` | 154 | letras e desenhos durante o jogo | revisto, mantido |
| `82-tela.155.1` | 155 | Força | revisto, mantido |
| `82-tela.155.2` | 155 | mais baixa deixa o mundo na frente | revisto, mantido |
| `82-tela.156.1` | 156 | Números de dano | revisto, mantido |
| `82-tela.156.2` | 156 | o valor do golpe sobe do corpo | revisto, mantido |
| `82-tela.157.1` | 157 | Conforto | revisto, mantido |
| `82-tela.158.1` | 158 | Contraste alto | revisto, mantido |
| `82-tela.158.2` | 158 | fundo preto atrás das letras | revisto, mantido |
| `82-tela.159.1` | 159 | Reduzir movimento | revisto, mantido |
| `82-tela.159.2` | 159 | menos tremor, sem ondas nem pulsos | revisto, mantido |
| `82-tela.160.1` | 160 | não | revisto, mantido |
| `82-tela.165.1` | 165 | menuBtn panelBack | revisto, mantido |
| `82-tela.165.2` | 165 | Voltar | revisto, mantido |
| `82-tela.166.1` | 166 | Guardar ou trazer um save | revisto, mantido |
| `82-tela.166.2` | 166 | Quem fez | revisto, mantido |
| `82-tela.166.3` | 166 | Como jogar | revisto, mantido |
| `82-tela.173.1` | 173 | de madrugada | revisto, mantido |
| `82-tela.173.2` | 173 | ao amanhecer | revisto, mantido |
| `82-tela.173.3` | 173 | de manhã | revisto, mantido |
| `82-tela.173.4` | 173 | à tarde | revisto, mantido |
| `82-tela.173.5` | 173 | ao anoitecer | revisto, mantido |
| `82-tela.173.6` | 173 | à noite | revisto, mantido |
| `82-tela.180.1` | 180 |  minutos | revisto, mantido |
| `82-tela.181.1` | 181 | Tudo guardado até este instante. | revisto, mantido |
| `82-tela.181.2` | 181 | Aqui o jogo não guarda.  | revisto, mantido |
| `82-tela.181.3` | 181 | O último save foi  | revisto, mantido |
| `82-tela.181.4` | 181 | Ainda não há nada guardado. | revisto, mantido |
| `82-tela.182.1` | 182 | Continuar | revisto, mantido |
| `82-tela.182.2` | 182 | Configurações | revisto, mantido |
| `82-tela.182.3` | 182 | Comandos | revisto, mantido |
| `82-tela.182.4` | 182 | Voltar ao título | revisto, mantido |
| `82-tela.182.5` | 182 | Sair e perder o que fez desde então | revisto, mantido |
| `82-tela.182.6` | 182 | Sair e perder este começo | revisto, mantido |
| `82-tela.182.7` | 182 | O que você fez depois do último save,  | revisto, mantido |
| `82-tela.182.8` | 182 | , se perde. Aperte de novo para sair. | revisto, mantido |
| `82-tela.182.9` | 182 | Nada disto foi guardado. O começo terá de ser refeito. Aperte de novo para sair. | revisto, mantido |

## `src/v8/83-contido.js`

| ID | Linha | Texto atual | Destino |
|---|---:|---|---|
| `83-contido.33.1` | 33 | Toque para acordar na fogueira | revisto, mantido |

## `src/v8/83b-paineis.js`

| ID | Linha | Texto atual | Destino |
|---|---:|---|---|
| `83b-paineis.6.1` | 6 | body :is(#specialBox,#skillBox,#journalBox,#bestBox,#recipesBox,#chestBox,#bonfireBox) | revisto, mantido |
| `83b-paineis.6.2` | 6 | body :is(#special,#skillTree,#journal,#bestiary,#recipes,#chest) | revisto, mantido |
| `83b-paineis.60.1` | 60 | Fechar | revisto, mantido |

## `src/v8/84-estrada.js`

| ID | Linha | Texto atual | Destino |
|---|---:|---|---|
| `84-estrada.114.1` | 114 | BoxGeometry | revisto, mantido |
| `84-estrada.119.1` | 119 | Ler o portal | revisto, mantido |
| `84-estrada.119.2` | 119 | Riscado no pilar, à altura de um homem | revisto, mantido |
| `84-estrada.119.3` | 119 | Nomes. Dezenas. Todos com a mesma data, e nenhum riscado por cima. | revisto, mantido |
| `84-estrada.125.1` | 125 | A estrada não fugiu. Fomos nós que paramos de olhar. | revisto, mantido |
| `84-estrada.125.2` | 125 | Aqui a caravana esperou três dias. Não por medo. Por conta. | revisto, mantido |
| `84-estrada.125.3` | 125 | Quem canta no mato avisa a quem. Escolhe bem a música. | revisto, mantido |
| `84-estrada.125.4` | 125 | Sal pra quem vem. Nome pra quem volta. | revisto, mantido |
| `84-estrada.126.1` | 126 | Tocar o sino da curva | revisto, mantido |
| `84-estrada.126.2` | 126 | Riscado no esteio | revisto, mantido |
| `84-estrada.127.1` | 127 | Descansar —  | revisto, mantido |
| `84-estrada.131.1` | 131 | a estrada não é de ninguém | revisto, mantido |
| `84-estrada.132.1` | 132 | A Boca da Mata | revisto, mantido |
| `84-estrada.133.1` | 133 | A Mata do Meio | revisto, mantido |
| `84-estrada.134.1` | 134 | A Passagem do Ogro | revisto, mantido |
| `84-estrada.135.1` | 135 | Os Que Não Chegaram | revisto, mantido |
| `84-estrada.136.1` | 136 | A Margem Puxada | revisto, mantido |
| `84-estrada.145.1` | 145 | A água gela até o osso. A nado, ninguém atravessa. | revisto, mantido |

## `src/v8/85b-salmoura-gente.js`

| ID | Linha | Texto atual | Destino |
|---|---:|---|---|
| `85b-salmoura-gente.46.1` | 46 | Aqui se abre com sol. | revisto, mantido |
| `85b-salmoura-gente.46.2` | 46 | Se é da água, volta para ela. | revisto, mantido |
| `85b-salmoura-gente.46.3` | 46 | Diz o seu nome. Não, espera. Não diz. | revisto, mantido |
| `85b-salmoura-gente.46.4` | 46 | A tranca é de ferro. O resto é madeira. Por favor. | revisto, mantido |
| `85b-salmoura-gente.47.1` | 47 | Bater à porta do farol | revisto, mantido |
| `85b-salmoura-gente.47.2` | 47 | Bater na porta | revisto, mantido |
| `85b-salmoura-gente.47.3` | 47 | três batidas na madeira | revisto, mantido |
| `85b-salmoura-gente.47.4` | 47 | Ninguém responde. | revisto, mantido |
| `85b-salmoura-gente.47.5` | 47 | Nove acesos, e nada de visita. Volta de dia. | revisto, mantido |
| `85b-salmoura-gente.50.1` | 50 | aqui peixe é chão | revisto, mantido |
| `85b-salmoura-gente.50.2` | 50 | sal a gente raspa | revisto, mantido |
| `85b-salmoura-gente.50.3` | 50 | aqui ninguém estranha | revisto, mantido |
| `85b-salmoura-gente.50.4` | 50 | madeira, aqui, vem de longe | revisto, mantido |
| `85b-salmoura-gente.50.5` | 50 | falta ferro em Salmoura | revisto, mantido |
| `85b-salmoura-gente.50.6` | 50 | grão não nasce na água | revisto, mantido |
| `85b-salmoura-gente.50.7` | 50 | erva não cresce em tábua | revisto, mantido |
| `85b-salmoura-gente.52.1` | 52 | Severo Fumaça | revisto, mantido |
| `85b-salmoura-gente.52.2` | 52 | Prova. Se gostar, custa. | revisto, mantido |
| `85b-salmoura-gente.53.1` | 53 | Benedita Sal-Grosso | revisto, mantido |
| `85b-salmoura-gente.53.2` | 53 | Passa por cima do risco. | revisto, mantido |
| `85b-salmoura-gente.54.1` | 54 | Ifigênia das Velas | revisto, mantido |
| `85b-salmoura-gente.54.2` | 54 | O que está secando não está à venda. | revisto, mantido |
| `85b-salmoura-gente.55.1` | 55 | Leocádia Conta-Certa | revisto, mantido |
| `85b-salmoura-gente.55.2` | 55 | Compro o que pesa pouco e conta muito. | revisto, mantido |
| `85b-salmoura-gente.57.1` | 57 | Peixe | revisto, mantido |
| `85b-salmoura-gente.57.2` | 57 | Sal | revisto, mantido |
| `85b-salmoura-gente.57.3` | 57 | Lenha | revisto, mantido |
| `85b-salmoura-gente.57.4` | 57 | Minério | revisto, mantido |
| `85b-salmoura-gente.57.5` | 57 | Erva | revisto, mantido |
| `85b-salmoura-gente.58.1` | 58 | Salmoura | revisto, mantido |
| `85b-salmoura-gente.58.2` | 58 | Vila da Neblina | revisto, mantido |
| `85b-salmoura-gente.59.1` | 59 | custa  | revisto, mantido |
| `85b-salmoura-gente.59.2` | 59 |  dias) | revisto, mantido |
| `85b-salmoura-gente.59.3` | 59 |  dia) | revisto, mantido |
| `85b-salmoura-gente.61.1` | 61 | Salmoura | revisto, mantido |
| `85b-salmoura-gente.61.2` | 61 | Vila da Neblina | revisto, mantido |
| `85b-salmoura-gente.64.1` | 64 | Ninguém rema este barco. | revisto, mantido |
| `85b-salmoura-gente.64.2` | 64 | Tempestade não. Nem por prata. | revisto, mantido |
| `85b-salmoura-gente.64.3` | 64 | Com névoa a água fica comprida. Espera abrir. | revisto, mantido |
| `85b-salmoura-gente.64.4` | 64 | São  | revisto, mantido |
| `85b-salmoura-gente.64.5` | 64 |  cobres. Conta outra vez, eu espero. | revisto, mantido |
| `85b-salmoura-gente.64.6` | 64 | Isso aí não entra no meu barco. | revisto, mantido |
| `85b-salmoura-gente.65.1` | 65 | atravessou comigo | revisto, mantido |
| `85b-salmoura-gente.65.2` | 65 | remo na água | revisto, mantido |
| `85b-salmoura-gente.66.1` | 66 | Chegou. Desce devagar. Deste píer você já levantou uma vez. | revisto, mantido |
| `85b-salmoura-gente.66.2` | 66 | Salmoura. Olha onde pisa, e não conta as tábuas do mastro em voz alta. | revisto, mantido |
| `85b-salmoura-gente.67.1` | 67 | Atravessar até a lagoa da vila,  | revisto, mantido |
| `85b-salmoura-gente.67.2` | 67 |  cobres | revisto, mantido |
| `85b-salmoura-gente.67.3` | 67 | Pescar com ele, uma hora | revisto, mantido |
| `85b-salmoura-gente.67.4` | 67 | Hoje o lago já deu. Não se pede duas vezes. | revisto, mantido |
| `85b-salmoura-gente.67.5` | 67 | pescou calado ao meu lado | revisto, mantido |
| `85b-salmoura-gente.67.6` | 67 | (Uma hora sem uma palavra.) Dois. Leva. O terceiro tinha cera na boca. | revisto, mantido |
| `85b-salmoura-gente.68.1` | 68 | Assobiar para o barqueiro | revisto, mantido |
| `85b-salmoura-gente.68.2` | 68 | O canal velho | revisto, mantido |
| `85b-salmoura-gente.68.3` | 68 | Um assobio volta da névoa, baixo. Depois um remo, sem pressa. | revisto, mantido |
| `85b-salmoura-gente.68.4` | 68 | Atravessar até Salmoura,  | revisto, mantido |
| `85b-salmoura-gente.68.5` | 68 |  cobres | revisto, mantido |
| `85b-salmoura-gente.68.6` | 68 | Deixar para outro dia | revisto, mantido |

## `src/v8/85d-caravana.js`

| ID | Linha | Texto atual | Destino |
|---|---:|---|---|
| `85d-caravana.15.1` | 15 | da vila para Salmoura | revisto, mantido |
| `85d-caravana.15.2` | 15 | de Salmoura para a vila | revisto, mantido |
| `85d-caravana.23.1` | 23 | No meio da estrada, salteadores pararam a carroça. Levaram  | revisto, mantido |
| `85d-caravana.23.2` | 23 |  cobres | revisto, mantido |
| `85d-caravana.23.3` | 23 | . Ninguém se feriu. Ninguém olhou para eles. | revisto, mantido |
| `85d-caravana.24.1` | 24 | A caravana | revisto, mantido |
| `85d-caravana.24.2` | 24 | São  | revisto, mantido |
| `85d-caravana.24.3` | 24 |  cobres com o que você carrega. Conta outra vez. | revisto, mantido |
| `85d-caravana.28.1` | 28 | A caravana | revisto, mantido |
| `85d-caravana.28.2` | 28 | A névoa segurou a carroça  | revisto, mantido |
| `85d-caravana.28.3` | 28 |  horas na beira da estrada. | revisto, mantido |
| `85d-caravana.28.4` | 28 | A vila. Ninguém pergunta de onde a caravana veio. | revisto, mantido |
| `85d-caravana.29.1` | 29 | A caravana da estrada velha | revisto, mantido |
| `85d-caravana.29.2` | 29 | Três carroças e gente que não diz de onde é. A viagem leva umas  | revisto, mantido |
| `85d-caravana.29.3` | 29 |  horas | revisto, mantido |
| `85d-caravana.29.4` | 29 |  e, com este tempo, mais | revisto, mantido |
| `85d-caravana.29.5` | 29 | . O frete pesa com a carga:  | revisto, mantido |
| `85d-caravana.29.6` | 29 |  cobres. | revisto, mantido |
| `85d-caravana.29.7` | 29 | Embarcar,  | revisto, mantido |
| `85d-caravana.29.8` | 29 |  cobres | revisto, mantido |
| `85d-caravana.29.9` | 29 | Deixar para outro dia | revisto, mantido |
| `85d-caravana.30.1` | 30 | A tábua da caravana | revisto, mantido |
| `85d-caravana.30.2` | 30 | Sai  | revisto, mantido |
| `85d-caravana.30.3` | 30 |  hoje | revisto, mantido |
| `85d-caravana.30.4` | 30 |  amanhã | revisto, mantido |
| `85d-caravana.30.5` | 30 |  dias | revisto, mantido |
| `85d-caravana.30.6` | 30 | , da manhã até as dez. Frete conforme a carga. Com névoa ou tempestade, atrasa. | revisto, mantido |
| `85d-caravana.31.1` | 31 | Embarcar na caravana | revisto, mantido |
| `85d-caravana.32.1` | 32 | Ler a tábua da caravana | revisto, mantido |
| `85d-caravana.33.1` | 33 | Embarcar na caravana | revisto, mantido |
| `85d-caravana.34.1` | 34 | Ler a tábua da caravana | revisto, mantido |

## `src/v8/86-fogo.js`

| ID | Linha | Texto atual | Destino |
|---|---:|---|---|
| `86-fogo.116.1` | 116 | chama alta | revisto, mantido |
| `86-fogo.116.2` | 116 | fogo firme | revisto, mantido |
| `86-fogo.116.3` | 116 | fogo baixo | revisto, mantido |
| `86-fogo.116.4` | 116 | só brasa | revisto, mantido |
| `86-fogo.117.1` | 117 | Sem lenha. O monte fica no bosque, a oeste. | revisto, mantido |
| `86-fogo.117.2` | 117 | Não cabe mais lenha. | revisto, mantido |
| `86-fogo.118.1` | 118 | a lenha estala | revisto, mantido |
| `86-fogo.118.2` | 118 | A lenha pegou. | revisto, mantido |
| `86-fogo.141.1` | 141 | Pôr lenha ( | revisto, mantido |
| `86-fogo.141.2` | 141 | Descansar no acampamento ·  | revisto, mantido |
| `86-fogo.150.1` | 150 | acendendo a tocha | revisto, mantido |
| `86-fogo.150.2` | 150 | O pano está encharcado. Seque perto de um fogo. | revisto, mantido |
| `86-fogo.151.1` | 151 | a mão treme | revisto, mantido |
| `86-fogo.155.1` | 155 | a tocha se afoga | revisto, mantido |
| `86-fogo.155.2` | 155 | A água levou o fogo. O pano precisa secar. | revisto, mantido |
| `86-fogo.156.1` | 156 | O pano da tocha secou. | revisto, mantido |
| `86-fogo.189.1` | 189 | float getPointShadow( | revisto, mantido |

## `src/v8/88-casa.js`

| ID | Linha | Texto atual | Destino |
|---|---:|---|---|
| `88-casa.197.1` | 197 | A Viúva | revisto, mantido |
| `88-casa.199.1` | 199 | a porta range | revisto, mantido |
| `88-casa.199.2` | 199 | a porta encosta | revisto, mantido |
| `88-casa.200.1` | 200 | três batidas na madeira | revisto, mantido |
| `88-casa.204.1` | 204 | Abrir a arca da viúva | revisto, mantido |
| `88-casa.205.1` | 205 | Olhar a mesa posta | revisto, mantido |
| `88-casa.205.2` | 205 | A mesa | revisto, mantido |
| `88-casa.205.3` | 205 | O prato dele está posto, com uma colher limpa ao lado. O dela está virado para baixo. | revisto, mantido |
| `88-casa.206.1` | 206 | Aquecer-se na lareira | revisto, mantido |
| `88-casa.206.2` | 206 | Uma acha sua no fogo dela. Ela viu. | revisto, mantido |
| `88-casa.206.3` | 206 | O fogo estala. O frio recua. | revisto, mantido |
| `88-casa.207.1` | 207 | Olhar o casaco no gancho | revisto, mantido |
| `88-casa.207.2` | 207 | O casaco | revisto, mantido |
| `88-casa.207.3` | 207 | Grande demais para ela. Alguém tira o pó dele toda semana. | revisto, mantido |
| `88-casa.210.1` | 210 | A tranca cede. A casa respira, e dorme. | revisto, mantido |
| `88-casa.210.2` | 210 | a tranca estala | revisto, mantido |
| `88-casa.210.3` | 210 | Barulho. Ela acordou. | revisto, mantido |
| `88-casa.210.4` | 210 | Uma voz atrás da porta | revisto, mantido |
| `88-casa.210.5` | 210 | Eu conheço o peso desse passo. E amanhã a vila também. | revisto, mantido |
| `88-casa.228.1` | 228 | A Viúva | revisto, mantido |
| `88-casa.228.2` | 228 | Entra, entra. Morto de frio na minha porta é trabalho dobrado. | revisto, mantido |
| `88-casa.228.3` | 228 | A Viúva | revisto, mantido |
| `88-casa.228.4` | 228 | É você. Limpa o pé. | revisto, mantido |
| `88-casa.228.5` | 228 | Uma voz atrás da porta | revisto, mantido |
| `88-casa.228.6` | 228 | Eu ouvi da primeira vez. Volta com sol. | revisto, mantido |
| `88-casa.228.7` | 228 | Quem bate a essa hora não é gente. Volta com sol. | revisto, mantido |
| `88-casa.228.8` | 228 | a tranca corre | revisto, mantido |
| `88-casa.231.1` | 231 | Fechar a porta | revisto, mantido |
| `88-casa.231.2` | 231 | Abrir a porta | revisto, mantido |
| `88-casa.231.3` | 231 | Bater na porta da viúva | revisto, mantido |
| `88-casa.231.4` | 231 | Abrir a porta da viúva | revisto, mantido |

## `src/v8/88c-salmoura.js`

| ID | Linha | Texto atual | Destino |
|---|---:|---|---|
| `88c-salmoura.71.1` | 71 | Ler o mastro das contas | revisto, mantido |
| `88c-salmoura.71.2` | 71 | O mastro das contas | revisto, mantido |
| `88c-salmoura.71.3` | 71 | Uma tabuinha por nome, uma por ano. Em todas, a mesma palavra: acidente. A última ainda está sem nome, e já foi pregada. | revisto, mantido |
| `88c-salmoura.91.1` | 91 | Ouvir a capela | revisto, mantido |
| `88c-salmoura.91.2` | 91 | A capela dos afogados | revisto, mantido |
| `88c-salmoura.91.3` | 91 | A água entra e sai pela porta, devagar, como quem respira. O sino bate sem ninguém. Lá dentro, riscados na parede, nomes. Um deles ainda pinga. | revisto, mantido |
| `88c-salmoura.94.1` | 94 | Aquecer-se no fogo da praça | revisto, mantido |
| `88c-salmoura.94.2` | 94 | o fogo de Salmoura | revisto, mantido |
| `88c-salmoura.95.1` | 95 | Chamar alguém | revisto, mantido |
| `88c-salmoura.95.2` | 95 | Salmoura | revisto, mantido |
| `88c-salmoura.95.3` | 95 | Uma janela apaga. Depois outra. Alguém, do lado de dentro, conta até três e tranca a porta. | revisto, mantido |

## `src/v8/88d-capela.js`

| ID | Linha | Texto atual | Destino |
|---|---:|---|---|
| `88d-capela.27.1` | 27 | Teodoro Três-Cascos | revisto, mantido |
| `88d-capela.27.2` | 27 | Graciana Pavio | revisto, mantido |
| `88d-capela.27.3` | 27 | Lúcia, nove anos | revisto, mantido |
| `88d-capela.27.4` | 27 | Amâncio da Rede | revisto, mantido |
| `88d-capela.27.5` | 27 | Joaquina Sal | revisto, mantido |
| `88d-capela.27.6` | 27 | Firmo | revisto, mantido |
| `88d-capela.27.7` | 27 | Rita Linha-Curta | revisto, mantido |
| `88d-capela.27.8` | 27 | os dois do Bento-Velho | revisto, mantido |
| `88d-capela.27.9` | 27 | Clemente | revisto, mantido |
| `88d-capela.27.10` | 27 | Antônia Fumaça | revisto, mantido |
| `88d-capela.27.11` | 27 | Nuno do Remo | revisto, mantido |
| `88d-capela.27.12` | 27 | Zélia | revisto, mantido |
| `88d-capela.27.13` | 27 | Bartolomeu, que sabia nadar | revisto, mantido |
| `88d-capela.27.14` | 27 | Isaura | revisto, mantido |
| `88d-capela.27.15` | 27 | Matias Torto | revisto, mantido |
| `88d-capela.27.16` | 27 | Celeste | revisto, mantido |
| `88d-capela.27.17` | 27 | Josué | revisto, mantido |
| `88d-capela.27.18` | 27 | a menina do farol | revisto, mantido |
| `88d-capela.27.19` | 27 | Gervásio | revisto, mantido |
| `88d-capela.27.20` | 27 | Ludovina | revisto, mantido |
| `88d-capela.27.21` | 27 | Dorotéia | revisto, mantido |
| `88d-capela.27.22` | 27 | Abílio | revisto, mantido |
| `88d-capela.27.23` | 27 | Sebastião Remo-Curto | revisto, mantido |
| `88d-capela.27.24` | 27 | Brígida | revisto, mantido |
| `88d-capela.27.25` | 27 | Lino | revisto, mantido |
| `88d-capela.27.26` | 27 | Olímpia | revisto, mantido |
| `88d-capela.27.27` | 27 | Vicente | revisto, mantido |
| `88d-capela.27.28` | 27 | Custódia | revisto, mantido |
| `88d-capela.27.29` | 27 | Aurélio | revisto, mantido |
| `88d-capela.30.1` | 30 | italic  | revisto, mantido |
| `88d-capela.30.2` | 30 | px Georgia, serif | revisto, mantido |
| `88d-capela.44.1` | 44 | Nomes riscados | revisto, mantido |
| `88d-capela.44.2` | 44 | Teodoro Três-Cascos. Graciana Pavio. Lúcia, nove anos. Os riscos são de faca, de prego, de unha. Ao lado de cada nome alguém escreveu a mesma palavra pequena: acidente. | revisto, mantido |
| `88d-capela.44.3` | 44 | Mais nomes, mais antigos, alguns por cima de outros. No fim da parede, um quadro riscado em volta de nada. A pedra ali está molhada, e só ali. | revisto, mantido |
| `88d-capela.45.1` | 45 | Ler os nomes riscados | revisto, mantido |
| `88d-capela.46.1` | 46 | Olhar o altar | revisto, mantido |
| `88d-capela.46.2` | 46 | O altar | revisto, mantido |
| `88d-capela.46.3` | 46 | Há pegadas pequenas no tabuado, molhadas, que vêm da água até o altar e não voltam.  | revisto, mantido |
| `88d-capela.46.4` | 46 | Sete velas pequenas, de sebo de peixe. A cera ainda está mole. Ninguém em Salmoura admite que vem aqui. | revisto, mantido |
| `88d-capela.47.1` | 47 | A tábua tem o seu nome agora, em letra tremida. A água em volta do altar parou de mexer. | revisto, mantido |
| `88d-capela.47.2` | 47 | Está escrito “ninguém”. Alguém, embaixo, riscou com a unha um ponto de interrogação. | revisto, mantido |
| `88d-capela.47.3` | 47 | A tábua está em dois pedaços, boiando. Um deles voltou para perto do altar, sozinho. | revisto, mantido |
| `88d-capela.48.1` | 48 | A tábua sem nome | revisto, mantido |
| `88d-capela.48.2` | 48 | A tábua | revisto, mantido |
| `88d-capela.48.3` | 48 | A tábua sem nome | revisto, mantido |
| `88d-capela.48.4` | 48 | Uma tábua de mastro, nova, encostada no altar. Já tem o prego. Falta o nome do próximo acidente. Há um toco de carvão em cima dela. | revisto, mantido |
| `88d-capela.49.1` | 49 | Escrever o seu nome | revisto, mantido |
| `88d-capela.49.2` | 49 | escreveu o próprio nome na tábua | revisto, mantido |
| `88d-capela.49.3` | 49 | escreveu o próprio nome na tábua | revisto, mantido |
| `88d-capela.49.4` | 49 | O de fora escreveu o próprio nome na tábua da capela. | revisto, mantido |
| `88d-capela.49.5` | 49 | O de fora já morreu afogado. Anda por aí de teimoso. | revisto, mantido |
| `88d-capela.49.6` | 49 | A tábua | revisto, mantido |
| `88d-capela.50.1` | 50 | Escrever “ninguém” | revisto, mantido |
| `88d-capela.50.2` | 50 | escreveu ninguém na tábua | revisto, mantido |
| `88d-capela.50.3` | 50 | Alguém escreveu “ninguém” na tábua da capela. | revisto, mantido |
| `88d-capela.50.4` | 50 | A capela escreveu sozinha na própria tábua. | revisto, mantido |
| `88d-capela.50.5` | 50 | A tábua | revisto, mantido |
| `88d-capela.51.1` | 51 | Quebrar a tábua no joelho | revisto, mantido |
| `88d-capela.51.2` | 51 | quebrou a tábua do acidente | revisto, mantido |
| `88d-capela.51.3` | 51 | quebrou a tábua | revisto, mantido |
| `88d-capela.51.4` | 51 | a madeira estala | revisto, mantido |
| `88d-capela.51.5` | 51 | Quebraram a tábua do mastro. Este ano não tem nome. | revisto, mantido |
| `88d-capela.51.6` | 51 | Este ano o lago vai escolher sozinho. | revisto, mantido |
| `88d-capela.51.7` | 51 | A tábua | revisto, mantido |
| `88d-capela.52.1` | 52 | Deixar como está | revisto, mantido |

## `src/v8/88e-salmoura-dentro.js`

| ID | Linha | Texto atual | Destino |
|---|---:|---|---|
| `88e-salmoura-dentro.49.1` | 49 | O pote de palitos | revisto, mantido |
| `88e-salmoura-dentro.49.2` | 49 | O pote de palitos | revisto, mantido |
| `88e-salmoura-dentro.49.3` | 49 | Nove palitos de junco num pote de barro. Todos do mesmo tamanho, e cortados há pouco: a ponta ainda está verde. | revisto, mantido |
| `88e-salmoura-dentro.50.1` | 50 | Os catorze barcos | revisto, mantido |
| `88e-salmoura-dentro.50.2` | 50 | Catorze barcos de pau | revisto, mantido |
| `88e-salmoura-dentro.50.3` | 50 | Catorze cascos entalhados, enfileirados na mesa. Nove têm um risco de faca na proa. Um deles está virado de quilha para cima, e ninguém o desvirou. | revisto, mantido |
| `88e-salmoura-dentro.63.1` | 63 | O caderno de capa molhada | revisto, mantido |
| `88e-salmoura-dentro.63.2` | 63 | O caderno | revisto, mantido |
| `88e-salmoura-dentro.63.3` | 63 | Contas em letra miúda, nome por nome: barco, rede, telhado, remédio. No meio, uma folha em outra letra, com um nome por ano. A tinta da última linha brilha como se acabasse de ser escrita. | revisto, mantido |
| `88e-salmoura-dentro.75.1` | 75 | O fumeiro | revisto, mantido |
| `88e-salmoura-dentro.75.2` | 75 | O fumeiro | revisto, mantido |
| `88e-salmoura-dentro.75.3` | 75 | Brasa baixa debaixo de cinza velha. A pedra da lareira está gasta numa concha, de três gerações de mão que atiçam. Não há uma ponta de lenha nova. A brasa está acesa assim mesmo. | revisto, mantido |
| `88e-salmoura-dentro.86.1` | 86 | A raspadeira | revisto, mantido |
| `88e-salmoura-dentro.86.2` | 86 | A raspadeira | revisto, mantido |
| `88e-salmoura-dentro.86.3` | 86 | Uma lâmina de ferro sem fio, gasta de lado. O sal que ela tirou está numa gamela à parte, mais cinzento que o outro, e tem cheiro de vela. | revisto, mantido |
| `88e-salmoura-dentro.96.1` | 96 | O prumo | revisto, mantido |
| `88e-salmoura-dentro.96.2` | 96 | O prumo | revisto, mantido |
| `88e-salmoura-dentro.96.3` | 96 | Um peso de ferro num fio, pendurado da viga. Ele cai reto como deve. A parede atrás dele está inclinada: daqui de dentro, é a casa que está certa e a janela é que pende. | revisto, mantido |
| `88e-salmoura-dentro.106.1` | 106 | A vela sem nome | revisto, mantido |
| `88e-salmoura-dentro.106.2` | 106 | A vela sem nome | revisto, mantido |
| `88e-salmoura-dentro.106.3` | 106 | Uma vela mais grossa que as outras, separada na ponta da mesa. Todas as do varal levam um nome riscado no sebo. Esta não. O pavio já foi aceso uma vez e apagado com os dedos. | revisto, mantido |
| `88e-salmoura-dentro.115.1` | 115 | A rede sem fim | revisto, mantido |
| `88e-salmoura-dentro.115.2` | 115 | A rede sem fim | revisto, mantido |
| `88e-salmoura-dentro.116.1` | 116 | O lado dele da cama | revisto, mantido |
| `88e-salmoura-dentro.116.2` | 116 | O lado dele da cama | revisto, mantido |
| `88e-salmoura-dentro.116.3` | 116 | Um lado do colchão fundo e amassado. O outro, liso, com um par de botas molhadas embaixo. A água das botas não seca, e o lado de Zeferino nunca foi desfeito. | revisto, mantido |
| `88e-salmoura-dentro.126.1` | 126 | A tigela pequena | revisto, mantido |
| `88e-salmoura-dentro.126.2` | 126 | A tigela pequena | revisto, mantido |
| `88e-salmoura-dentro.126.3` | 126 | Dez tigelas viradas na mesa comprida. Uma décima primeira no canto, de borda baixa, lavada e seca, com uma colher do tamanho de um dedo. Em Salmoura ninguém tem colher daquele tamanho. | revisto, mantido |
| `88e-salmoura-dentro.127.1` | 127 | Servir-se do caldo | revisto, mantido |
| `88e-salmoura-dentro.127.2` | 127 | A panela | revisto, mantido |
| `88e-salmoura-dentro.127.3` | 127 | A concha está virada para baixo. Hoje você já comeu daqui. | revisto, mantido |
| `88e-salmoura-dentro.127.4` | 127 | A panela | revisto, mantido |
| `88e-salmoura-dentro.127.5` | 127 | Caldo de peixe com sal grosso, que não ferve nem esfria. A concha fica sempre do lado de quem chega. | revisto, mantido |
| `88e-salmoura-dentro.135.1` | 135 | As tábuas por pregar | revisto, mantido |
| `88e-salmoura-dentro.135.2` | 135 | As tábuas por pregar | revisto, mantido |
| `88e-salmoura-dentro.135.3` | 135 | Tábuas aplainadas, cada uma com um nome a giz, esperando o mastro. A de cima é a dela: Perpétua, riscado a faca, e o lugar da data em branco. | revisto, mantido |
| `88e-salmoura-dentro.136.1` | 136 | A caixa de pregos | revisto, mantido |
| `88e-salmoura-dentro.136.2` | 136 | A caixa de pregos | revisto, mantido |
| `88e-salmoura-dentro.136.3` | 136 | Pregos de cobre em montes de nove. Um monte tem oito. Ela não deixa ninguém completar. | revisto, mantido |
| `88e-salmoura-dentro.146.1` | 146 | O décimo quinto casco | revisto, mantido |
| `88e-salmoura-dentro.146.2` | 146 | O décimo quinto casco | revisto, mantido |
| `88e-salmoura-dentro.146.3` | 146 | Quilha e cavernas de um barco sem uma única tábua. Salmoura tem catorze barcos. O Celestino diz que este é para quando um voltar sem dono. As cavernas já estão secas há anos. | revisto, mantido |
| `88e-salmoura-dentro.154.1` | 154 | O piso que cede | revisto, mantido |
| `88e-salmoura-dentro.154.2` | 154 | O piso que cede | revisto, mantido |
| `88e-salmoura-dentro.154.3` | 154 | Metade do assoalho afundou e a água do lago entra rasa, sem pressa. A cama subiu em tijolos, e os tijolos em outros tijolos. Ninguém dorme aqui desde a última cheia. A cama está feita. | revisto, mantido |
| `88e-salmoura-dentro.161.1` | 161 | As botas na porta | revisto, mantido |
| `88e-salmoura-dentro.161.2` | 161 | As botas na porta | revisto, mantido |
| `88e-salmoura-dentro.161.3` | 161 | Botas de pescador, de cano alto, encostadas por dentro da porta e viradas para fora. Estão sempre secas. O barro da sola é de um fundo escuro que não é o deste lago. | revisto, mantido |
| `88e-salmoura-dentro.169.1` | 169 | A mesa posta | revisto, mantido |
| `88e-salmoura-dentro.169.2` | 169 | A mesa posta | revisto, mantido |
| `88e-salmoura-dentro.169.3` | 169 | Quatro tigelas, quatro colheres, pó grosso por cima. O que havia dentro virou pedra. O banco da cabeceira foi empurrado para trás, como quem se levanta para atender a porta. | revisto, mantido |
| `88e-salmoura-dentro.176.1` | 176 | As roupas nos pregos | revisto, mantido |
| `88e-salmoura-dentro.176.2` | 176 | As roupas nos pregos | revisto, mantido |
| `88e-salmoura-dentro.176.3` | 176 | Roupa seca de tamanhos diferentes, cada peça num prego com um nome a carvão. O último prego está vazio. Embaixo dele alguém escreveu: “o próximo”. | revisto, mantido |
| `88e-salmoura-dentro.184.1` | 184 | Os riscos no batente | revisto, mantido |
| `88e-salmoura-dentro.184.2` | 184 | Os riscos no batente | revisto, mantido |
| `88e-salmoura-dentro.184.3` | 184 | Riscos de altura, dois nomes a faca: Lino e Marisa. Os de Lino sobem um palmo por inverno. Os de Marisa param no mesmo risco, apertados uns sobre os outros, há quatro invernos. | revisto, mantido |
| `88e-salmoura-dentro.185.1` | 185 | Os barquinhos | revisto, mantido |
| `88e-salmoura-dentro.185.2` | 185 | Os barquinhos | revisto, mantido |
| `88e-salmoura-dentro.185.3` | 185 | Catorze barquinhos de casca enfileirados no chão, como os do Belmiro. Mais um no fim, de tábua clara: madeira de banco da capela, com um nome riscado que ninguém conseguiu ler. | revisto, mantido |
| `88e-salmoura-dentro.191.1` | 191 | O baú | revisto, mantido |
| `88e-salmoura-dentro.191.2` | 191 | O baú | revisto, mantido |
| `88e-salmoura-dentro.191.3` | 191 | Um baú de marinheiro com alga seca presa na tampa, como se tivesse vindo do fundo. A tranca está do lado de dentro. | revisto, mantido |
| `88e-salmoura-dentro.206.1` | 206 | Destrancar e sair | revisto, mantido |
| `88e-salmoura-dentro.206.2` | 206 | a tranca corre | revisto, mantido |

## `src/v8/88f-acidente.js`

| ID | Linha | Texto atual | Destino |
|---|---:|---|---|
| `88f-acidente.13.1` | 13 | A que chamam de Acidente | revisto, mantido |
| `88f-acidente.14.1` | 14 | Teodoro Três-Cascos | revisto, mantido |
| `88f-acidente.14.2` | 14 | Graciana Pavio | revisto, mantido |
| `88f-acidente.14.3` | 14 | Lúcia, nove anos | revisto, mantido |
| `88f-acidente.14.4` | 14 | Amâncio da Rede | revisto, mantido |
| `88f-acidente.14.5` | 14 | Joaquina Sal | revisto, mantido |
| `88f-acidente.14.6` | 14 | Firmo | revisto, mantido |
| `88f-acidente.14.7` | 14 | Rita Linha-Curta | revisto, mantido |
| `88f-acidente.14.8` | 14 | Clemente | revisto, mantido |
| `88f-acidente.14.9` | 14 | Antônia Fumaça | revisto, mantido |
| `88f-acidente.14.10` | 14 | Nuno do Remo | revisto, mantido |
| `88f-acidente.14.11` | 14 | Zélia | revisto, mantido |
| `88f-acidente.14.12` | 14 | Bartolomeu, que sabia nadar | revisto, mantido |
| `88f-acidente.14.13` | 14 | Isaura | revisto, mantido |
| `88f-acidente.14.14` | 14 | Matias Torto | revisto, mantido |
| `88f-acidente.14.15` | 14 | Celeste | revisto, mantido |
| `88f-acidente.14.16` | 14 | Josué | revisto, mantido |
| `88f-acidente.29.1` | 29 | Uma vela apagou. Restam  | revisto, mantido |
| `88f-acidente.29.2` | 29 | A última vela apagou. | revisto, mantido |
| `88f-acidente.30.1` | 30 | As velas acendem de novo na sua chama. Ela perde o passo. | revisto, mantido |
| `88f-acidente.45.1` | 45 | A tábua tem o seu nome agora. Ela leu. | revisto, mantido |
| `88f-acidente.45.2` | 45 | Da água do meio sobe uma mulher alta, de cabelo comprido e molhado, com quarenta e seis tábuas presas às costas. Ela não procura. Vem direto, e diz o seu nome como quem conta. | revisto, mantido |
| `88f-acidente.46.1` | 46 | Alguém escreveu “ninguém”. | revisto, mantido |
| `88f-acidente.46.2` | 46 | Ela sobe devagar e olha a capela inteira antes de olhar você. Procura alguém. Como só tem você aqui, serve. | revisto, mantido |
| `88f-acidente.47.1` | 47 | A tábua está quebrada no chão. | revisto, mantido |
| `88f-acidente.47.2` | 47 | Ela sobe já de pé, e a água em volta dela ferve sem calor. Uma vela apaga no mesmo instante. | revisto, mantido |
| `88f-acidente.57.1` | 57 | Ela termina no altar, de joelhos, sem tábua nenhuma nas costas. Diz um nome que não está em parede nenhuma, o dela, e a água fecha por cima. A tábua em branco da Perpétua cai do prego sozinha. O lago fica parado, sem peixe, como quem descansa. | revisto, mantido |
| `88f-acidente.58.1` | 58 | Pegou: Tábua do primeiro nome. | revisto, mantido |
| `88f-acidente.59.1` | 59 | acabou o acordo da capela | revisto, mantido |
| `88f-acidente.59.2` | 59 | acabou o acordo da capela | revisto, mantido |
| `88f-acidente.59.3` | 59 | acabou o acordo da capela | revisto, mantido |
| `88f-acidente.60.1` | 60 | A capela de Salmoura ficou quieta. A primeira do acordo voltou para o fundo e não pediu mais ninguém. | revisto, mantido |
| `88f-acidente.60.2` | 60 | Dizem que alguém afogou o lago de Salmoura, e que agora o lago não dá peixe. | revisto, mantido |
| `88f-acidente.71.1` | 71 | Atrás de você, a água da capela fecha. Ela afunda de novo. | revisto, mantido |
| `88f-acidente.73.1` | 73 | As tábuas das costas dela batem umas nas outras como gente chamando. Os nomes riscados nas paredes são os mesmos das tábuas. Ler um em voz alta tira um afogado de dentro dela. | revisto, mantido |
| `88f-acidente.74.1` | 74 | As tábuas caem todas de uma vez e afundam. Sem os outros, ela é só a primeira, e é rápida. A água começa a subir pela passarela. | revisto, mantido |
| `88f-acidente.80.1` | 80 | A água sobe pela passarela. Suba no altar. | revisto, mantido |
| `88f-acidente.81.1` | 81 | A água fria leva o fôlego. | revisto, mantido |
| `88f-acidente.89.1` | 89 | Ela puxa você para a água. | revisto, mantido |
| `88f-acidente.103.1` | 103 | Você lê em voz alta | revisto, mantido |
| `88f-acidente.104.1` | 104 | Ler um nome em voz alta | revisto, mantido |
| `88f-acidente.105.1` | 105 | Reacender as velas | revisto, mantido |
| `88f-acidente.111.1` | 111 | As velas apagam. Uma chama na mão acenderia de novo. | revisto, mantido |
| `88f-acidente.116.1` | 116 | o lago de Salmoura parou de dar peixe | revisto, mantido |
| `88f-acidente.117.1` | 117 | missão | revisto, mantido |
| `88f-acidente.117.2` | 117 | Tábua do primeiro nome | revisto, mantido |
| `88f-acidente.117.3` | 117 | Tábua de mastro, sem nome escrito, que ela levou até o fim. Pesa como molhada, mesmo seca. | revisto, mantido |

## `src/v8/88f-vila-dentro.js`

| ID | Linha | Texto atual | Destino |
|---|---:|---|---|
| `88f-vila-dentro.54.1` | 54 | O pão a mais | revisto, mantido |
| `88f-vila-dentro.54.2` | 54 | O pão a mais | revisto, mantido |
| `88f-vila-dentro.54.3` | 54 | Na ponta da mesa, um pão menor que os outros, separado num pano limpo. Está quente. Os de ontem e de anteontem não estão em lugar nenhum. | revisto, mantido |
| `88f-vila-dentro.62.1` | 62 | O livro de contas | revisto, mantido |
| `88f-vila-dentro.62.2` | 62 | O livro de contas | revisto, mantido |
| `88f-vila-dentro.62.3` | 62 | Nomes da vila e o que cada um deve. Quase todos têm um traço por cima, de pago. Na última página, uma lista só de nomes, sem dívida, com a mesma tinta. O seu está no fim. Não tem traço. | revisto, mantido |
| `88f-vila-dentro.63.1` | 63 | A escada | revisto, mantido |
| `88f-vila-dentro.63.2` | 63 | A escada | revisto, mantido |
| `88f-vila-dentro.63.3` | 63 | Sobe para o piso de cima. Lá em cima, alguém para de andar quando você põe o pé no primeiro degrau. | revisto, mantido |
| `88f-vila-dentro.71.1` | 71 | Os riscos na viga | revisto, mantido |
| `88f-vila-dentro.71.2` | 71 | Os riscos na viga | revisto, mantido |
| `88f-vila-dentro.71.3` | 71 | Riscos de faca em grupos de cinco, um por noite, cortados por um traço. A parede acabou e eles continuaram na viga. No começo, ao lado, um nome: Beatriz. | revisto, mantido |
| `88f-vila-dentro.72.1` | 72 | O vestido no prego | revisto, mantido |
| `88f-vila-dentro.72.2` | 72 | O vestido no prego | revisto, mantido |
| `88f-vila-dentro.72.3` | 72 | Um vestido de menina, lavado e passado. A barra foi descida duas vezes, para acompanhar uma altura que ninguém mediu. | revisto, mantido |
| `88f-vila-dentro.79.1` | 79 | A camisa dele | revisto, mantido |
| `88f-vila-dentro.79.2` | 79 | A camisa dele | revisto, mantido |
| `88f-vila-dentro.79.3` | 79 | Uma camisa de homem, dobrada, lavada de novo. A gola está escura de terra do lado de fora, como se alguém a tivesse vestido do avesso para cavar. Ela lava toda semana. A mancha volta. | revisto, mantido |
| `88f-vila-dentro.86.1` | 86 | A pele do urso | revisto, mantido |
| `88f-vila-dentro.86.2` | 86 | A pele do urso | revisto, mantido |
| `88f-vila-dentro.86.3` | 86 | Um urso inteiro, aberto no chão. No avesso, perto da cabeça, um nome riscado a faca e esfregado com sal, para não sair: o do irmão. | revisto, mantido |
| `88f-vila-dentro.92.1` | 92 | O sal na soleira | revisto, mantido |
| `88f-vila-dentro.92.2` | 92 | O sal na soleira | revisto, mantido |
| `88f-vila-dentro.92.3` | 92 | Uma linha de sal grosso de ponta a ponta da porta, refeita há pouco. Do lado de fora, alguém deixou uma pegada bem em cima dela. Só uma. | revisto, mantido |
| `88f-vila-dentro.93.1` | 93 | Os pregos sobre a cama | revisto, mantido |
| `88f-vila-dentro.93.2` | 93 | Os pregos sobre a cama | revisto, mantido |
| `88f-vila-dentro.93.3` | 93 | Cinco pregos de ferro cravados na parede, acima do travesseiro, com a ponta para fora. Quem dorme aqui virou a cama para que a cabeça ficasse debaixo deles. | revisto, mantido |
| `88f-vila-dentro.101.1` | 101 | A lista na parede | revisto, mantido |
| `88f-vila-dentro.101.2` | 101 | A lista na parede | revisto, mantido |
| `88f-vila-dentro.101.3` | 101 | Nomes escritos a carvão, em fileiras, do chão até a altura do ombro. Trezentos e nove. Um, no meio, foi riscado com tanta força que a tábua lascou. | revisto, mantido |
| `88f-vila-dentro.102.1` | 102 | O caixão sem tampa | revisto, mantido |
| `88f-vila-dentro.102.2` | 102 | O caixão sem tampa | revisto, mantido |
| `88f-vila-dentro.102.3` | 102 | Novo, bem pregado, do tamanho de um adulto baixo. A tampa está encostada do lado. Não tem nome a lápis por dentro, como os outros têm. | revisto, mantido |
| `88f-vila-dentro.109.1` | 109 | O cinto de cortiça | revisto, mantido |
| `88f-vila-dentro.109.2` | 109 | O cinto de cortiça | revisto, mantido |
| `88f-vila-dentro.109.3` | 109 | Uma boia de cortiça com tiras de couro, para amarrar na cintura. Nova. O couro nunca molhou. No prego ao lado, a marca de outra, mais velha, que não está mais lá. | revisto, mantido |
| `88f-vila-dentro.115.1` | 115 | O berço | revisto, mantido |
| `88f-vila-dentro.115.2` | 115 | O berço | revisto, mantido |
| `88f-vila-dentro.115.3` | 115 | Um berço de guarita, com as pernas curvas para balançar. Pequeno demais para qualquer um aqui. O pano de dentro é novo, e o catre do guarda está encostado nele, como se ele dormisse com a mão dentro. | revisto, mantido |
| `88f-vila-dentro.117.1` | 117 | O manto do capitão | revisto, mantido |
| `88f-vila-dentro.117.2` | 117 | O manto do capitão | revisto, mantido |
| `88f-vila-dentro.117.3` | 117 | Um manto de oficial e um elmo no mesmo prego. O elmo tem a forma de outra cabeça, mais larga. Alguém o lustrou ontem. Ninguém o usou. | revisto, mantido |
| `88f-vila-dentro.123.1` | 123 | A tábua das marcas | revisto, mantido |
| `88f-vila-dentro.123.2` | 123 | A tábua das marcas | revisto, mantido |
| `88f-vila-dentro.123.3` | 123 | Uma tábua com cento e quatro talhos, um por árvore marcada na divisa. Os quatro últimos estão cercados por um círculo, e a mão que fez o círculo apertou tanto que a faca entrou fundo. | revisto, mantido |
| `88f-vila-dentro.129.1` | 129 | A cabeceira | revisto, mantido |
| `88f-vila-dentro.129.2` | 129 | A cabeceira | revisto, mantido |
| `88f-vila-dentro.129.3` | 129 | Na cabeceira do catre da ponta, um cordão amarrado com nó de sino. Não tem sino nele. O nó foi refeito tantas vezes que o cordão está liso naquele ponto. | revisto, mantido |
| `88f-vila-dentro.135.1` | 135 | A tina de boca para baixo | revisto, mantido |
| `88f-vila-dentro.135.2` | 135 | A tina de boca para baixo | revisto, mantido |
| `88f-vila-dentro.135.3` | 135 | A tina mais velha da casa, virada, com uma pedra em cima. A madeira foi lixada até clarear. Por baixo, no chão, a marca de água de uma tina cheia que ninguém esvaziou. | revisto, mantido |
| `88f-vila-dentro.141.1` | 141 | O caderno da parteira | revisto, mantido |
| `88f-vila-dentro.141.2` | 141 | O caderno da parteira | revisto, mantido |
| `88f-vila-dentro.141.3` | 141 | Nascimentos, ano a ano: nome, mãe, hora, se chorou. Numa linha do meio, onde devia estar o nome, só uma palavra: sombra. Riscada três vezes, e escrita de novo embaixo. | revisto, mantido |
| `88f-vila-dentro.149.1` | 149 | Destrancar e sair | revisto, mantido |
| `88f-vila-dentro.149.2` | 149 | a tranca corre | revisto, mantido |

## `src/v8/89-vila.js`

| ID | Linha | Texto atual | Destino |
|---|---:|---|---|
| `89-vila.46.1` | 46 | A Catedral | revisto, mantido |
| `89-vila.46.2` | 46 | Ferrugal | revisto, mantido |
| `89-vila.46.3` | 46 | Sete Selos | revisto, mantido |
| `89-vila.46.4` | 46 | Derradeira | revisto, mantido |
| `89-vila.46.5` | 46 | Salmoura | revisto, mantido |
| `89-vila.46.6` | 46 | Ukhumar | revisto, mantido |
| `89-vila.48.1` | 48 | 400 66px Cinzel, "Alegreya SC", serif | revisto, mantido |
| `89-vila.49.1` | 49 | 400 66px Cinzel | revisto, mantido |

## `src/v8/89c-flora.js`

| ID | Linha | Texto atual | Destino |
|---|---:|---|---|
| `89c-flora.13.1` | 13 | Fecha-cedo | revisto, mantido |
| `89c-flora.13.2` | 13 | Flor amarela de cinco pétalas, rente ao chão. Fecha antes da tempestade chegar: se ela fechou de dia, guarde a lã. | revisto, mantido |
| `89c-flora.13.3` | 13 | beira de estrada | revisto, mantido |
| `89c-flora.14.1` | 14 | Mel-de-sino | revisto, mantido |
| `89c-flora.14.2` | 14 | Campânula roxa pendendo como sino. A abelha entra e sai cheia. Doce, e engana a fome. | revisto, mantido |
| `89c-flora.14.3` | 14 | praça e hortas | revisto, mantido |
| `89c-flora.15.1` | 15 | Branca-de-cova | revisto, mantido |
| `89c-flora.15.2` | 15 | Flor branca de pétala grossa que só abre de madrugada, entre as covas. De dia é um botão fechado e cinzento. | revisto, mantido |
| `89c-flora.15.3` | 15 | cemitério | revisto, mantido |
| `89c-flora.16.1` | 16 | Amarga | revisto, mantido |
| `89c-flora.16.2` | 16 | Folha serrilhada, verde-escura, de cheiro que fecha a garganta. Baixa a febre. A plantação tem dono. | revisto, mantido |
| `89c-flora.16.3` | 16 | plantação | revisto, mantido |
| `89c-flora.17.1` | 17 | Pano-verde | revisto, mantido |
| `89c-flora.17.2` | 17 | Folha larga e macia como pano molhado. Estanca pouco, mas o corte não apodrece debaixo dela. | revisto, mantido |
| `89c-flora.17.3` | 17 | margem do lago | revisto, mantido |
| `89c-flora.18.1` | 18 | Salsa-d\'água | revisto, mantido |
| `89c-flora.18.2` | 18 | Talo oco, verde por inteiro, folha recortada. Cheira a água limpa. | revisto, mantido |
| `89c-flora.18.3` | 18 | margem do lago | revisto, mantido |
| `89c-flora.19.1` | 19 | Salsa-do-afogado | revisto, mantido |
| `89c-flora.19.2` | 19 | Parece a salsa-d\'água. O talo tem manchas escuras e cheira a lodo. Quem confunde, não confunde duas vezes. | revisto, mantido |
| `89c-flora.19.3` | 19 | margem do lago | revisto, mantido |
| `89c-flora.20.1` | 20 | Orelha-de-viúva | revisto, mantido |
| `89c-flora.20.2` | 20 | Cogumelo pardo em leque, preso no tronco morto, com anel no pé. Nasce no dia depois da chuva. | revisto, mantido |
| `89c-flora.20.3` | 20 | tronco morto | revisto, mantido |
| `89c-flora.21.1` | 21 | Orelha-fria | revisto, mantido |
| `89c-flora.21.2` | 21 | Parece a orelha-de-viúva, sem o anel. A seiva escurece no corte. Fera come e deita. | revisto, mantido |
| `89c-flora.21.3` | 21 | tronco morto à sombra | revisto, mantido |
| `89c-flora.22.1` | 22 | Raiz-de-ferro | revisto, mantido |
| `89c-flora.22.2` | 22 | Raiz cinzenta e dura que racha a pedra da encosta. Dá fôlego. Cobra do coração. | revisto, mantido |
| `89c-flora.23.1` | 23 | Resina de pinho | revisto, mantido |
| `89c-flora.23.2` | 23 | Lágrima âmbar no tronco do pinho. Cola, acende e perfuma. | revisto, mantido |
| `89c-flora.24.1` | 24 | Pálida do Círculo Ancestral | revisto, mantido |
| `89c-flora.24.2` | 24 | Flor sem cor, quase transparente, entre as pedras do círculo. Só três por estação. Dizem que quem a usa vê na névoa, e que a névoa vê de volta. | revisto, mantido |
| `89c-flora.24.3` | 24 | entre as pedras | revisto, mantido |
| `89c-flora.83.1` | 83 | Devagar. A mão ainda está suja da última. | revisto, mantido |
| `89c-flora.85.1` | 85 | Você arrancou correndo. Ficou só lama e talo quebrado. | revisto, mantido |
| `89c-flora.90.1` | 90 | A plantação tem dono. Alguém viu a sua mão. | revisto, mantido |
| `89c-flora.90.2` | 90 | colheu na plantação alheia | revisto, mantido |
| `89c-flora.96.1` | 96 |  Colhida há pouco: só o talo cortado. | revisto, mantido |
| `89c-flora.96.2` | 96 | Olhar  | revisto, mantido |

## `src/v8/89d-herbario.js`

| ID | Linha | Texto atual | Destino |
|---|---:|---|---|
| `89d-herbario.8.1` | 8 | herbário sem flora | revisto, mantido |
| `89d-herbario.12.1` | 12 | Flor amarela rente ao chão | revisto, mantido |
| `89d-herbario.12.2` | 12 | Flor amarela de cinco pétalas, rente ao chão. Abre com o dia e fecha antes de escurecer. | revisto, mantido |
| `89d-herbario.12.3` | 12 | Crua, não faz nada no corpo, mas avisa o tempo: se fechou de dia, vem tempestade. Em chá, acalma a tosse. | revisto, mantido |
| `89d-herbario.12.4` | 12 | Nenhum que se conheça. Quem confia demais nela já tomou chuva. | revisto, mantido |
| `89d-herbario.13.1` | 13 | Campânula roxa | revisto, mantido |
| `89d-herbario.13.2` | 13 | Campânula roxa pendendo como sino, numa haste comprida. A abelha entra e sai cheia. | revisto, mantido |
| `89d-herbario.13.3` | 13 | Doce. Mastigada, engana a fome por um tempo. Com mel e cera, fecha ferida. | revisto, mantido |
| `89d-herbario.13.4` | 13 | Engana a fome, não alimenta. Quem vive dela emagrece contente. | revisto, mantido |
| `89d-herbario.13.5` | 13 | de dia | revisto, mantido |
| `89d-herbario.14.1` | 14 | Flor branca entre as covas | revisto, mantido |
| `89d-herbario.14.2` | 14 | Crua, dá sono leve. Fervida, faz dormir fundo e acordar devagar. | revisto, mantido |
| `89d-herbario.14.3` | 14 | Dobrada, o sono não solta. Não se dá a quem já está fraco. | revisto, mantido |
| `89d-herbario.14.4` | 14 | só de madrugada | revisto, mantido |
| `89d-herbario.15.1` | 15 | Folha serrilhada escura | revisto, mantido |
| `89d-herbario.15.2` | 15 | Folha serrilhada, verde-escura, em tufo baixo. O cheiro fecha a garganta. | revisto, mantido |
| `89d-herbario.15.3` | 15 | Crua, dá náusea. Fervida, baixa a febre. | revisto, mantido |
| `89d-herbario.15.4` | 15 | Em estômago vazio, a febre baixa e o resto vai junto. E a plantação tem dono. | revisto, mantido |
| `89d-herbario.15.5` | 15 | a qualquer hora | revisto, mantido |
| `89d-herbario.16.1` | 16 | Folha larga e macia | revisto, mantido |
| `89d-herbario.16.2` | 16 | Folha larga e macia como pano molhado, rente à água. | revisto, mantido |
| `89d-herbario.16.3` | 16 | Posta na ferida, estanca pouco, mas o corte não apodrece debaixo dela. | revisto, mantido |
| `89d-herbario.16.4` | 16 | Nenhum. Só não pare de procurar quem costure. | revisto, mantido |
| `89d-herbario.16.5` | 16 | a qualquer hora | revisto, mantido |
| `89d-herbario.17.1` | 17 | Talo oco de folha recortada | revisto, mantido |
| `89d-herbario.17.2` | 17 | Talo oco, verde por inteiro, folha recortada. Cheira a água limpa. | revisto, mantido |
| `89d-herbario.17.3` | 17 | Boa de comer. Mastigada, limpa a sede ruim de água parada. | revisto, mantido |
| `89d-herbario.17.4` | 17 | Ela mesma, nenhum. O perigo é a irmã que cresce do lado: talo manchado, cheiro de lodo. | revisto, mantido |
| `89d-herbario.17.5` | 17 | a qualquer hora | revisto, mantido |
| `89d-herbario.18.1` | 18 | Talo oco de folha recortada | revisto, mantido |
| `89d-herbario.18.2` | 18 | Talo oco com manchas escuras, folha recortada. Cheira a lodo, não a água. | revisto, mantido |
| `89d-herbario.18.3` | 18 | Cresce ao lado da salsa-d\'água e engana quem colhe com pressa. Olhe o talo e cheire antes. | revisto, mantido |
| `89d-herbario.18.4` | 18 | a qualquer hora | revisto, mantido |
| `89d-herbario.19.1` | 19 | Cogumelo pardo em leque | revisto, mantido |
| `89d-herbario.19.2` | 19 | Cogumelo pardo em leque, preso ao tronco morto, com anel no pé. | revisto, mantido |
| `89d-herbario.19.3` | 19 | Comida. Em sopa, rende. | revisto, mantido |
| `89d-herbario.19.4` | 19 | Ela não. A irmã sem anel, que nasce junto, sim. | revisto, mantido |
| `89d-herbario.19.5` | 19 | no dia depois da chuva | revisto, mantido |
| `89d-herbario.20.1` | 20 | Cogumelo pardo em leque | revisto, mantido |
| `89d-herbario.20.2` | 20 | Cogumelo pardo em leque, sem anel no pé. A seiva escurece no corte. Prefere a sombra. | revisto, mantido |
| `89d-herbario.20.3` | 20 | Por cima, é igual à orelha-de-viúva. Vire e procure o anel. | revisto, mantido |
| `89d-herbario.20.4` | 20 | no dia depois da chuva | revisto, mantido |
| `89d-herbario.21.1` | 21 | Raiz cinzenta e dura | revisto, mantido |
| `89d-herbario.21.2` | 21 | Raiz cinzenta e dura que racha a pedra da encosta, com poucas folhas por cima. | revisto, mantido |
| `89d-herbario.21.3` | 21 | Amarga crua. Ralada e fervida, dá fôlego para subir e correr. | revisto, mantido |
| `89d-herbario.21.4` | 21 | Cobra do coração. Duas no mesmo dia e o peito bate fora do compasso. | revisto, mantido |
| `89d-herbario.21.5` | 21 | a qualquer hora | revisto, mantido |
| `89d-herbario.22.1` | 22 | Lágrima âmbar no pinho | revisto, mantido |
| `89d-herbario.22.2` | 22 | Gota âmbar escorrida na casca do pinho velho. Gruda nos dedos. | revisto, mantido |
| `89d-herbario.22.3` | 22 | Cola, acende e perfuma. Com cera e pano, vira vela, tocha ou incenso. | revisto, mantido |
| `89d-herbario.22.4` | 22 | Nenhum, fora o fogo, que ela pega fácil demais. | revisto, mantido |
| `89d-herbario.22.5` | 22 | a qualquer hora | revisto, mantido |
| `89d-herbario.23.1` | 23 | Flor sem cor entre as pedras | revisto, mantido |
| `89d-herbario.23.2` | 23 | Flor quase transparente entre as pedras do círculo. Só três por estação. | revisto, mantido |
| `89d-herbario.23.3` | 23 | Dizem que quem a usa vê através da névoa. | revisto, mantido |
| `89d-herbario.23.4` | 23 | A névoa vê de volta. Ymra não diz o resto. | revisto, mantido |
| `89d-herbario.32.1` | 32 | Herbário: uma forma nova anotada —  | revisto, mantido |
| `89d-herbario.40.1` | 40 | (Esfrega entre os dedos e cheira.)  | revisto, mantido |
| `89d-herbario.40.2` | 40 | Isso é coisa de pedra e de tronco podre. Pergunta à moça de verde, lá nas pedras. | revisto, mantido |
| `89d-herbario.40.3` | 40 | Essa fica comigo. É o preço. | revisto, mantido |
| `89d-herbario.41.1` | 41 | (Corta com a unha e olha o talo contra a luz.)  | revisto, mantido |
| `89d-herbario.41.2` | 41 | Isso não entra na minha bancada. A Quitéria sabe, se estiver de boa vontade. | revisto, mantido |
| `89d-herbario.41.3` | 41 | Dez cobres. Saber custa menos que enterrar. | revisto, mantido |
| `89d-herbario.42.1` | 42 | (Espera o vento terminar antes de falar.)  | revisto, mantido |
| `89d-herbario.42.2` | 42 | Essa nasce perto demais das casas. Quem sabe é a velha da capela. | revisto, mantido |
| `89d-herbario.42.3` | 42 | Deixa na pedra. A pedra também aprende. | revisto, mantido |
| `89d-herbario.43.1` | 43 | Você já sabe o que ela é. Vai ficar me ouvindo repetir? | revisto, mantido |
| `89d-herbario.44.1` | 44 | Dez cobres. Volta quando tiver. | revisto, mantido |
| `89d-herbario.47.1` | 47 | Não é  | revisto, mantido |
| `89d-herbario.48.1` | 48 | Herbário:  | revisto, mantido |
| `89d-herbario.48.2` | 48 |  — efeito e perigo anotados. | revisto, mantido |
| `89d-herbario.49.1` | 49 | Isso é  | revisto, mantido |
| `89d-herbario.51.1` | 51 | Mostrar uma erva | revisto, mantido |
| `89d-herbario.51.2` | 51 | Não ensino a quem eu não quero ver. | revisto, mantido |
| `89d-herbario.53.1` | 53 | Dona Quitéria | revisto, mantido |
| `89d-herbario.53.2` | 53 | Mestra Iria | revisto, mantido |
| `89d-herbario.53.3` | 53 | Ymra | revisto, mantido |
| `89d-herbario.53.4` | 53 | Estende a mão e espera. | revisto, mantido |
| `89d-herbario.56.1` | 56 | Você ainda não reparou nela. | revisto, mantido |
| `89d-herbario.56.2` | 56 | forma · grau 1 de 3 | revisto, mantido |
| `89d-herbario.56.3` | 56 | nome · grau 2 de 3 | revisto, mantido |
| `89d-herbario.56.4` | 56 | efeito e perigo · grau 3 de 3 | revisto, mantido |
| `89d-herbario.60.1` | 60 | Dona Quitéria | revisto, mantido |
| `89d-herbario.60.2` | 60 | Mestra Iria | revisto, mantido |
| `89d-herbario.60.3` | 60 | Ymra | revisto, mantido |
| `89d-herbario.64.1` | 64 | o ano todo | revisto, mantido |
| `89d-herbario.65.1` | 65 | Sem nome ainda | revisto, mantido |
| `89d-herbario.66.1` | 66 | Forma | revisto, mantido |
| `89d-herbario.66.2` | 66 | Olhe de perto, ou colha uma. | revisto, mantido |
| `89d-herbario.67.1` | 67 | Onde e quando | revisto, mantido |
| `89d-herbario.67.2` | 67 | . Estação:  | revisto, mantido |
| `89d-herbario.67.3` | 67 | . Colhe-se  | revisto, mantido |
| `89d-herbario.67.4` | 67 | Colha mais vezes para reconhecer de longe. | revisto, mantido |
| `89d-herbario.68.1` | 68 | O que vale | revisto, mantido |
| `89d-herbario.68.2` | 68 | Perto de  | revisto, mantido |
| `89d-herbario.68.3` | 68 |  cobres na feira. Fresca, dura  | revisto, mantido |
| `89d-herbario.68.4` | 68 |  dias. | revisto, mantido |
| `89d-herbario.68.5` | 68 | Ainda não sabe o que pedir por ela. | revisto, mantido |
| `89d-herbario.69.1` | 69 | Efeito | revisto, mantido |
| `89d-herbario.69.2` | 69 | Mostre a quem sabe:  | revisto, mantido |
| `89d-herbario.70.1` | 70 | Perigo | revisto, mantido |
| `89d-herbario.70.2` | 70 | Ninguém lhe disse. Isso também é um aviso. | revisto, mantido |
| `89d-herbario.71.1` | 71 | Plantas | revisto, mantido |

## `src/v8/89d-st-cuthbert.js`

| ID | Linha | Texto atual | Destino |
|---|---:|---|---|
| `89d-st-cuthbert.18.1` | 18 | a Igreja de St. Cuthbert | revisto, mantido |
| `89d-st-cuthbert.91.1` | 91 |  sul,  | revisto, mantido |
| `89d-st-cuthbert.186.1` | 186 | Examinar os ex-votos | revisto, mantido |
| `89d-st-cuthbert.186.2` | 186 | Ex-votos no portal | revisto, mantido |
| `89d-st-cuthbert.186.3` | 186 | Mãos, uma perna e um coração de cera, e uma criança do tamanho de um palmo. Cada tabuinha tem um nome riscado a prego e uma data. As mais velhas a névoa já apagou. Na mais nova: "Beatriz, nove anos. Volta." | revisto, mantido |
| `89d-st-cuthbert.325.1` | 325 | lajes de St. Cuthbert | revisto, mantido |
| `89d-st-cuthbert.335.1` | 335 | Descer à cripta | revisto, mantido |
| `89d-st-cuthbert.338.1` | 338 | Acender a vela | revisto, mantido |
| `89d-st-cuthbert.342.1` | 342 | Doar 30 cobres na caixa das esmolas | revisto, mantido |
| `89d-st-cuthbert.345.1` | 345 | Pegar tocha | revisto, mantido |
| `89d-st-cuthbert.393.1` | 393 | o sino de St. Cuthbert,  | revisto, mantido |

## `src/v8/89e-preparos.js`

| ID | Linha | Texto atual | Destino |
|---|---:|---|---|
| `89e-preparos.8.1` | 8 | preparos sem flora ou herbário | revisto, mantido |
| `89e-preparos.12.1` | 12 | na fogueira | revisto, mantido |
| `89e-preparos.13.1` | 13 | na cozinha da taverna | revisto, mantido |
| `89e-preparos.14.1` | 14 | na bancada da benzedeira, com ela ao lado | revisto, mantido |
| `89e-preparos.21.1` | 21 |  seca | revisto, mantido |
| `89e-preparos.21.2` | 21 | Seca no varal, perto do fogo. Pesa pouco e dura. | revisto, mantido |
| `89e-preparos.25.1` | 25 | Chá de fecha-cedo | revisto, mantido |
| `89e-preparos.25.2` | 25 | Chá amarelo, de cheiro de chuva que não veio. | revisto, mantido |
| `89e-preparos.26.1` | 26 | Mel com cera | revisto, mantido |
| `89e-preparos.26.2` | 26 | Mel escuro, grosso, com cera de pinho. Gruda na ferida e não sai. | revisto, mantido |
| `89e-preparos.27.1` | 27 | Infusão de branca-de-cova | revisto, mantido |
| `89e-preparos.27.2` | 27 | Água turva e morna. Cheira a terra mexida. | revisto, mantido |
| `89e-preparos.28.1` | 28 | Chá de amarga | revisto, mantido |
| `89e-preparos.28.2` | 28 | Verde-escuro, de fechar a garganta. O que presta amarga. | revisto, mantido |
| `89e-preparos.29.1` | 29 | Curativo de pano-verde | revisto, mantido |
| `89e-preparos.29.2` | 29 | Pano fervido com a folha por dentro. A ferida não apodrece debaixo dele. | revisto, mantido |
| `89e-preparos.30.1` | 30 | Caldo de salsa-d\'água | revisto, mantido |
| `89e-preparos.30.2` | 30 | Caldo ralo e limpo. Tira o gosto de água parada. | revisto, mantido |
| `89e-preparos.31.1` | 31 | Veneno de lâmina | revisto, mantido |
| `89e-preparos.31.2` | 31 | Pasta escura de lodo e gordura. Não se guarda perto da comida. | revisto, mantido |
| `89e-preparos.32.1` | 32 | Sopa de orelha-de-viúva | revisto, mantido |
| `89e-preparos.32.2` | 32 | Sopa parda de cogumelo. Terra e sombra, quente. | revisto, mantido |
| `89e-preparos.33.1` | 33 | Isca para fera | revisto, mantido |
| `89e-preparos.33.2` | 33 | Carne crua com orelha-fria por dentro. Fera come e deita. | revisto, mantido |
| `89e-preparos.34.1` | 34 | Raiz-de-ferro moída | revisto, mantido |
| `89e-preparos.34.2` | 34 | Pó cinzento e áspero. Uma pitada basta, e o coração sabe. | revisto, mantido |
| `89e-preparos.35.1` | 35 | Vela de resina | revisto, mantido |
| `89e-preparos.35.2` | 35 | Vela âmbar, de chama alta e fumaça cheirosa. | revisto, mantido |
| `89e-preparos.36.1` | 36 | Pálida curada | revisto, mantido |
| `89e-preparos.36.2` | 36 | Flor sem cor, curada no sal. Não se olha muito tempo para ela. | revisto, mantido |
| `89e-preparos.41.1` | 41 | Secar  | revisto, mantido |
| `89e-preparos.44.1` | 44 | . Faz-se  | revisto, mantido |
| `89e-preparos.49.1` | 49 | Você ainda não sabe preparar isso. | revisto, mantido |
| `89e-preparos.49.2` | 49 | : faz-se  | revisto, mantido |

## `src/v8/89e-terra-arada.js`

| ID | Linha | Texto atual | Destino |
|---|---:|---|---|
| `89e-terra-arada.41.1` | 41 | Olhar a terra virada | revisto, mantido |
| `89e-terra-arada.41.2` | 41 | A terra virada | revisto, mantido |
| `89e-terra-arada.41.3` | 41 | Sulcos retos, fundos, todos na mesma direção. Onde havia pedra grande, o sulco passa rente a ela sem desviar um palmo. Ninguém na vila tem arado com essa largura. No fim de cada sulco a terra está virada para fora, como se o arado tivesse saído do chão e não da borda. | revisto, mantido |

## `src/v8/89f-efeitos.js`

| ID | Linha | Texto atual | Destino |
|---|---:|---|---|
| `89f-efeitos.7.1` | 7 | efeitos sem preparos | revisto, mantido |
| `89f-efeitos.16.1` | 16 | Beber | revisto, mantido |
| `89f-efeitos.16.2` | 16 | O peito solta. A tosse vai embora com o chá. | revisto, mantido |
| `89f-efeitos.16.3` | 16 | Morno e amarelo. O peito fica leve. | revisto, mantido |
| `89f-efeitos.16.4` | 16 | Nenhum que se conheça. | revisto, mantido |
| `89f-efeitos.16.5` | 16 | Acalma a tosse do cemitério e mata um pouco a sede. | revisto, mantido |
| `89f-efeitos.17.1` | 17 | Usar | revisto, mantido |
| `89f-efeitos.17.2` | 17 | O mel gruda na ferida e o sangue para. | revisto, mantido |
| `89f-efeitos.17.3` | 17 | Nenhum. | revisto, mantido |
| `89f-efeitos.17.4` | 17 | Fecha a ferida e estanca o sangue. | revisto, mantido |
| `89f-efeitos.18.1` | 18 | Beber | revisto, mantido |
| `89f-efeitos.19.1` | 19 | Dobrada, o sono não solta. As pernas pesam e o corpo não acorda. | revisto, mantido |
| `89f-efeitos.20.1` | 20 | O sono vem fundo demais para um corpo fraco. Você acorda pior. | revisto, mantido |
| `89f-efeitos.20.2` | 20 | Um sono fundo e curto. Você acorda devagar, mas descansado. | revisto, mantido |
| `89f-efeitos.21.1` | 21 | Dobrada em meio dia, o sono não solta. Não se dá a quem já está fraco. | revisto, mantido |
| `89f-efeitos.21.2` | 21 | Tira o cansaço com um sono fundo. | revisto, mantido |
| `89f-efeitos.22.1` | 22 | Beber | revisto, mantido |
| `89f-efeitos.22.2` | 22 | A febre baixa, e o estômago vazio devolve o resto. | revisto, mantido |
| `89f-efeitos.22.3` | 22 | Amargo num estômago vazio. Tudo vira do avesso. | revisto, mantido |
| `89f-efeitos.22.4` | 22 | A febre baixa. A boca fica amarga o dia inteiro. | revisto, mantido |
| `89f-efeitos.22.5` | 22 | Amargo. A garganta fecha e depois abre. | revisto, mantido |
| `89f-efeitos.23.1` | 23 | Em estômago vazio, a febre baixa e o resto vai junto. | revisto, mantido |
| `89f-efeitos.23.2` | 23 | Baixa a febre da névoa. | revisto, mantido |
| `89f-efeitos.24.1` | 24 | Usar | revisto, mantido |
| `89f-efeitos.24.2` | 24 | O pano fervido puxa o que apodrecia. A ferida respira. | revisto, mantido |
| `89f-efeitos.24.3` | 24 | A folha esfria o corte. Debaixo dela, não apodrece. | revisto, mantido |
| `89f-efeitos.24.4` | 24 | Nenhum. Só não pare de procurar quem costure. | revisto, mantido |
| `89f-efeitos.24.5` | 24 | Fecha a ferida e cura a infecção. | revisto, mantido |
| `89f-efeitos.25.1` | 25 | Beber | revisto, mantido |
| `89f-efeitos.25.2` | 25 | O gosto de água parada sai da boca, e a fraqueza com ele. | revisto, mantido |
| `89f-efeitos.25.3` | 25 | Caldo limpo. A sede ruim vai embora. | revisto, mantido |
| `89f-efeitos.25.4` | 25 | Nenhum. | revisto, mantido |
| `89f-efeitos.25.5` | 25 | Mata a sede e cura o mal do pântano. | revisto, mantido |
| `89f-efeitos.26.1` | 26 | Comer | revisto, mantido |
| `89f-efeitos.26.2` | 26 | Sopa parda e quente. Terra e sombra, e o frio recua. | revisto, mantido |
| `89f-efeitos.26.3` | 26 | Nenhum. | revisto, mantido |
| `89f-efeitos.26.4` | 26 | Mata a fome, aquece e hidrata um pouco. | revisto, mantido |
| `89f-efeitos.27.1` | 27 | Usar | revisto, mantido |
| `89f-efeitos.27.2` | 27 | O fôlego volta inteiro, e o coração, gelado, bate torto. | revisto, mantido |
| `89f-efeitos.27.3` | 27 | O fôlego volta inteiro. O coração bate forte demais por um tempo. | revisto, mantido |
| `89f-efeitos.28.1` | 28 | Cobra do coração: tira um pouco de vida. No frio, cobra mais. | revisto, mantido |
| `89f-efeitos.28.2` | 28 | Devolve o fôlego inteiro na hora. | revisto, mantido |
| `89f-efeitos.31.1` | 31 | Beber | revisto, mantido |
| `89f-efeitos.31.2` | 31 | Comer | revisto, mantido |
| `89f-efeitos.32.1` | 32 | Erva demais no sangue. O corpo inteiro protesta, e a vista escurece. | revisto, mantido |
| `89f-efeitos.32.2` | 32 | O estômago revira. Já é erva demais para estes dias. | revisto, mantido |

## `src/v8/89g-veneno.js`

| ID | Linha | Texto atual | Destino |
|---|---:|---|---|
| `89g-veneno.8.1` | 8 | veneno sem efeitos | revisto, mantido |
| `89g-veneno.13.1` | 13 | Passar na lâmina | revisto, mantido |
| `89g-veneno.14.1` | 14 | Precisa de uma arma de corte na mão. | revisto, mantido |
| `89g-veneno.15.1` | 15 | passando o veneno | revisto, mantido |
| `89g-veneno.16.1` | 16 | A lâmina fica escura e cheira a lodo. Rende três golpes. | revisto, mantido |
| `89g-veneno.18.1` | 18 | Passar na lâmina | revisto, mantido |
| `89g-veneno.18.2` | 18 | Quem vê a lâmina suja entrar em gente, conta. Se a pessoa morrer, é assassinato. | revisto, mantido |
| `89g-veneno.18.3` | 18 | Passado numa arma de corte, os três golpes seguintes envenenam. | revisto, mantido |
| `89g-veneno.23.1` | 23 | O veneno da lâmina acabou. | revisto, mantido |
| `89g-veneno.26.1` | 26 | Alguém viu a lâmina suja. | revisto, mantido |
| `89g-veneno.26.2` | 26 | Viram o de fora com a lâmina suja de lodo. | revisto, mantido |
| `89g-veneno.26.3` | 26 | O de fora anda envenenando a água. Dizem. | revisto, mantido |
| `89g-veneno.27.1` | 27 | me cortou com lâmina envenenada | revisto, mantido |

## `src/v8/89h-sistemas.js`

| ID | Linha | Texto atual | Destino |
|---|---:|---|---|
| `89h-sistemas.16.1` | 16 | Vila da Neblina | revisto, mantido |
| `89h-sistemas.17.1` | 17 | Salmoura | revisto, mantido |
| `89h-sistemas.18.1` | 18 | Ferrugal | revisto, mantido |
| `89h-sistemas.19.1` | 19 | Sete Selos | revisto, mantido |
| `89h-sistemas.20.1` | 20 | Derradeira | revisto, mantido |
| `89h-sistemas.21.1` | 21 | Ukhumar | revisto, mantido |
| `89h-sistemas.30.1` | 30 | aqui sobra | revisto, mantido |
| `89h-sistemas.31.1` | 31 | aqui faz falta | revisto, mantido |
| `89h-sistemas.32.1` | 32 | quase não tem na praça | revisto, mantido |
| `89h-sistemas.33.1` | 33 | a praça está cheia disso | revisto, mantido |
| `89h-sistemas.35.1` | 35 | : faz falta | revisto, mantido |
| `89h-sistemas.35.2` | 35 | : sobra | revisto, mantido |
| `89h-sistemas.37.1` | 37 | sua fama chegou antes | revisto, mantido |
| `89h-sistemas.38.1` | 38 | preço de conhecido | revisto, mantido |
| `89h-sistemas.49.1` | 49 | créditos de Sete Selos | revisto, mantido |
| `89h-sistemas.49.2` | 49 | presentes de Ukhumar | revisto, mantido |
| `89h-sistemas.51.1` | 51 | Nada a trocar. | revisto, mantido |
| `89h-sistemas.53.1` | 53 | Faltam cobres: são  | revisto, mantido |
| `89h-sistemas.55.1` | 55 | Você não tem  | revisto, mantido |
| `89h-sistemas.67.1` | 67 | A caravana sai  | revisto, mantido |
| `89h-sistemas.67.2` | 67 |  hoje | revisto, mantido |
| `89h-sistemas.67.3` | 67 |  amanhã | revisto, mantido |
| `89h-sistemas.67.4` | 67 |  dias | revisto, mantido |
| `89h-sistemas.67.5` | 67 | , da manhã até as dez. Frete de hoje:  | revisto, mantido |
| `89h-sistemas.67.6` | 67 |  cobres com a sua carga. | revisto, mantido |
| `89h-sistemas.77.1` | 77 | O barqueiro | revisto, mantido |
| `89h-sistemas.77.2` | 77 | São  | revisto, mantido |
| `89h-sistemas.77.3` | 77 |  cobres. O rio não fia. | revisto, mantido |
| `89h-sistemas.83.1` | 83 | O barco | revisto, mantido |
| `89h-sistemas.83.2` | 83 | A tempestade segurou o barco  | revisto, mantido |
| `89h-sistemas.83.3` | 83 |  horas numa curva. | revisto, mantido |
| `89h-sistemas.84.1` | 84 | Salmoura pelo rio. O farol primeiro, depois o cheiro. | revisto, mantido |
| `89h-sistemas.84.2` | 84 | A lagoa da vila. A água aqui lembra de você. | revisto, mantido |
| `89h-sistemas.87.1` | 87 | O barco do rio | revisto, mantido |
| `89h-sistemas.87.2` | 87 | Maré  | revisto, mantido |
| `89h-sistemas.87.3` | 87 | . A viagem leva umas  | revisto, mantido |
| `89h-sistemas.87.4` | 87 |  horas e o frete pesa com a carga:  | revisto, mantido |
| `89h-sistemas.87.5` | 87 |  cobres. | revisto, mantido |
| `89h-sistemas.88.1` | 88 | Embarcar,  | revisto, mantido |
| `89h-sistemas.88.2` | 88 |  cobres | revisto, mantido |
| `89h-sistemas.88.3` | 88 | Deixar para outra maré | revisto, mantido |
| `89h-sistemas.90.1` | 90 | Embarcar no barco do rio | revisto, mantido |
| `89h-sistemas.91.1` | 91 | Embarcar no barco do rio | revisto, mantido |
| `89h-sistemas.115.1` | 115 | Armar isca | revisto, mantido |
| `89h-sistemas.121.1` | 121 | A isca cheira longe. Alguma coisa vem, come e deita. | revisto, mantido |
| `89h-sistemas.121.2` | 121 | Isca armada. O cheiro trabalha sozinho. | revisto, mantido |
| `89h-sistemas.122.1` | 122 | Acender | revisto, mantido |
| `89h-sistemas.123.1` | 123 | Vela de resina acesa. Chama alta, fumaça cheirosa. Eles olham de longe. | revisto, mantido |
| `89h-sistemas.124.1` | 124 | Mastigar | revisto, mantido |
| `89h-sistemas.127.1` | 127 | A flor sem cor desce fria. A névoa, por um tempo, tem contorno. | revisto, mantido |
| `89h-sistemas.138.1` | 138 | O peito pede ar. Sobe. | revisto, mantido |
| `89h-sistemas.144.1` | 144 | O Sino Partido | revisto, mantido |
| `89h-sistemas.144.2` | 144 | O sineiro conta as badaladas por ela. Quando falta uma estrela, falta alguém na vila. | revisto, mantido |
| `89h-sistemas.145.1` | 145 | O Dragão da Montanha | revisto, mantido |
| `89h-sistemas.145.2` | 145 | O olho vermelho no meio dele é a chama do lampião, dizem. Ninguém olha muito tempo. | revisto, mantido |
| `89h-sistemas.146.1` | 146 | O Afogado | revisto, mantido |
| `89h-sistemas.146.2` | 146 | Deitado sobre o lago, de braços abertos. Pescador de Salmoura volta para casa por ele. | revisto, mantido |
| `89h-sistemas.147.1` | 147 | A Conta | revisto, mantido |
| `89h-sistemas.147.2` | 147 | Fileira certa demais de estrelas iguais. A benzedeira não fala dela. O padre finge que não vê. | revisto, mantido |
| `89h-sistemas.148.1` | 148 | O Lampião | revisto, mantido |
| `89h-sistemas.148.2` | 148 | Quem se perde na estrada procura o Lampião e anda na direção contrária à dele. | revisto, mantido |
| `89h-sistemas.149.1` | 149 | O Rosto | revisto, mantido |
| `89h-sistemas.149.2` | 149 | Os guardiões de Ukhumar dizem que o céu copiou a pedra, não o contrário. | revisto, mantido |

## `src/v8/89i-interface-souls.js`

| ID | Linha | Texto atual | Destino |
|---|---:|---|---|
| `89i-interface-souls.41.1` | 41 | .vida i | revisto, mantido |
| `89i-interface-souls.42.1` | 42 | .folego i | revisto, mantido |
| `89i-interface-souls.43.1` | 43 | .postura i | revisto, mantido |
| `89i-interface-souls.46.1` | 46 | com sede | revisto, mantido |
| `89i-interface-souls.49.1` | 49 | .sArma span | revisto, mantido |
| `89i-interface-souls.50.1` | 50 | .sEscudo span | revisto, mantido |
| `89i-interface-souls.51.1` | 51 | .sMunicao span | revisto, mantido |
| `89i-interface-souls.52.1` | 52 | .sMunicao small | revisto, mantido |
| `89i-interface-souls.54.1` | 54 | .sItem span | revisto, mantido |
| `89i-interface-souls.55.1` | 55 | .sItem small | revisto, mantido |
| `89i-interface-souls.56.1` | 56 | .rotulo .arma | revisto, mantido |
| `89i-interface-souls.56.2` | 56 | Escudo pequeno | revisto, mantido |
| `89i-interface-souls.57.1` | 57 | .rotulo .item | revisto, mantido |
| `89i-interface-souls.58.1` | 58 | ).replace(/^Clique do meio$/, | revisto, mantido |
| `89i-interface-souls.58.2` | 58 | ).slice(0,6):t.replace(/^Seta /, | revisto, mantido |
| `89i-interface-souls.59.1` | 59 | .rotulo .tecla | revisto, mantido |
| `89i-interface-souls.59.2` | 59 |  usa · 1-4 cinto ·  | revisto, mantido |
| `89i-interface-souls.59.3` | 59 |  trava a mira | revisto, mantido |
| `89i-interface-souls.59.4` | 59 | Q usa · 1-4 cinto · F trava a mira | revisto, mantido |
| `89i-interface-souls.60.1` | 60 | .almas .n | revisto, mantido |
| `89i-interface-souls.61.1` | 61 | .almas .c | revisto, mantido |
| `89i-interface-souls.61.2` | 61 |  cobres | revisto, mantido |
| `89i-interface-souls.67.1` | 67 | Digit | revisto, mantido |
| `89i-interface-souls.69.1` | 69 | Sem item no cinto. | revisto, mantido |
