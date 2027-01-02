# Fontes de água, areia, pedra e fibra

Onde a ilha tem cada material, para o sistema de construção ler. É só mapeamento: nada aqui liga coleta, e o jogo não lê o arquivo ainda.

- **Dados:** `previas/fontes/fontes.json`
- **Medido em:** 2 de janeiro de 2027, no código da main 7e9209c5, sem abrir o jogo na tela.

## O que há

- **Água:** a única que já se colhe. Dá para encher o cantil em 16 das 30 regiões; em 5 só há neve, em 9 nada.
- **Areia:** 9,4 km² de chão no sudeste. É peso de terreno (`V8.relevo.peso('areia')`), sem objeto nem item. As praias são de seixo.
- **Pedra:** em todas as regiões. São instâncias em lote, sem ponto de uso. As das ruínas estão fundidas com a construção.
- **Fibra boa:** junco, capim e palha em 14 regiões. Também são instâncias em lote, e não há item de fibra.

## Como ler o arquivo

- `tipos`: cada tipo de fonte, com o material, o nome no código, a quantidade ou a área e o que impede de colher (`impede`).
- `classe`: `clara` é fonte certa; `possivel` é só uma ideia.
- `lugares`: 89 lugares com nome, `x` e `z` do mundo. Em `materiais`, `hoje` já dá para usar, `clara` falta ligar, `possivel` é só uma ideia.
- `regioes`: as 30 regiões, com o que há e o que falta em cada uma.
- `grade`: a ilha em células de 64 m. A célula `(a, b)` começa em `x = a * 64`, `z = b * 64`. A ordem das colunas está em `grade.colunas`.

## Limites

- A pedra de mão, a samambaia baixa, o musgo rente e quase toda a urze são estimativa: uma quadra medida em cada 36. No arquivo, `estimativa` vale `true`.
- O junco da Lagoa da Revelação, dos dois charcos da estrada e de Ukhumar não entrou na contagem.
- Se o plantio ou o relevo mudar, os números envelhecem. É preciso medir de novo.
