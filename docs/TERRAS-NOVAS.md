# As dezesseis terras novas

Pedido de Felipe, 01/01/2027: nomear mais regiões do mapa, valer na regra de exploração e no mapa com os nomes novos, e um mapa detalhado de cada uma, sem nenhuma vazia.

Antes, cerca de um quarto da ilha não tinha nome, e a Terra das Pedras em Pé e os Dentes Brancos iam muito além do que os nomes diziam. Agora todo ponto em terra tem nome. **Nenhum nome antigo mudou:** o save guarda as terras descobertas pelo nome.

| Terra | O que há nela | Marca do caminho |
|---|---|---|
| Charneca Rasa | Curral das Mil Estacas, Abrigo do Pastor (fogo), Caieira, Medas Esquecidas | estaca com trapo |
| Campo da Névoa Baixa | Moinho Parado, Barraca dos Guias (fogo), Fila dos Lampiões, Poço da Picota | lampião |
| Alto dos Colos | Guarda do Colo, Pouso dos Mineiros (fogo), Serradouro, Oratório dos Ramos | moledro |
| Terra dos Carvoeiros | Carvoeiras, Choupanas de Casca (fogo), Zorra do Carvão, Vigia do Fogo | toco talhado |
| Várzea do Sal | Salinas Velhas, Telheiro dos Salineiros (fogo), Carro de Sal, Estaleiro do Lago | estaca com trapo |
| Pontal dos Dremi | Torre Cortada, Barracão do Estreito (fogo), Pedras da Conta, Guindaste do Penhasco | moledro |
| Turfeira Alta | Cortes de Turfa, Casa de Torrão (fogo), Homens de Palha, Carril de Tábua | estaca com trapo |
| Cabo das Bigornas | Três Bigornas, Forja sem Dono (fogo), Monte de Escória, Correntes da Maré | vara de ferro |
| Costa do Vidro | Campo de Vidro, Casa dos Vidreiros (fogo), Fornalha Aberta, Árvore das Garrafas | caco de vidro |
| Chapada da Sede | Torres de Vento, Toldo dos Aguadeiros (fogo), Fila dos Cântaros, Caravana Parada | cântaro |
| Areal das Âncoras | Frota na Areia, Abrigo da Quilha (fogo), Campo das Âncoras, Cabrestante | estaca com trapo |
| Ponta dos Sinos | Bosque de Sinos, Cova do Fundidor (fogo), Sino Caído, Torre sem Sino | sineta |
| Costa do Lodo Morto | Palafitas Tombadas, Casa sobre Estacas (fogo), Fumeiro das Enguias, Canoas de Pé | feixe de junco |
| Juncal do Poente | Casa de Junco, Abrigo dos Ceifeiros (fogo), Feixes do Inverno, Ninhos Altos | feixe de junco |
| Mata dos Mastros | Fila dos Mastros, Casa dos Lenheiros (fogo), Calha de Toras, Tocos Marcados | toco talhado |
| Costa dos Baleeiros | Caminho das Costelas, Casa do Baleeiro (fogo), Caldeiras de Óleo, Gávea | costela |

Cada terra tem ainda três achados (baú, cova, corpo, urna e outros, os tipos que o jogo já tinha), uma dupla de guardas no lugar grande, dois bandos de bichos e uma marca de caminho a cada 60 m entre os lugares, por onde dá para andar.

## Regra de exploração

`currentArea()` lê as terras de `89zg`. Entrar numa delas mostra o nome, toca o som de descoberta do tipo dela (`som`, em `16zs`) e entra em `descobertas` no save, como as antigas.

## Mapa

- **Ilha:** os 16 nomes, em letra menor que a das grandes terras.
- **Região:** dentro de uma terra nova, ou com a roda do mouse sobre ela na ilha, abre a folha dela: divisa pontilhada, caminho entre os lugares, estradas, relevo e um desenho próprio de cada lugar. O que ainda não foi achado aparece claro e sem nome. O subtítulo conta os achados.
- Perto de uma cidade (700 m), vale a folha da cidade, como antes.

## Onde está no código

- `src/v8/16zs-terras-novas.js`: nomes, divisas, lugares, achados, guardas, bichos.
- `src/v8/89zzi2-terras-novas.js`: as obras. Cada uma é erguida a 480 m e desfeita a 610 m, em pedaços, um por quadro.
- `89zg` (nome de cada ponto), `89zz3e` (som), `89zs` (achados), `89zyb` (guardas), `89zc` e `89zb` (mapa), `84f` (pedra da costa fora das obras).

## Save

Conferido em 01/01/2027 com um save feito na `main` (`7589c07`): descobertas, achados abertos, lugares conhecidos, posição e mochila voltam iguais. Os 74 achados e as 46 guardas antigas têm o mesmo número e o mesmo lugar; os 48 e as 16 novas entraram no fim das listas. **Ao mexer: só acrescente no fim.**
