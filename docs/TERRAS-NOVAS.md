# As dezesseis terras novas

Pedido de Felipe, 01/01/2027: nomear mais regiões do mapa, valer na regra de exploração e no mapa com os nomes novos, e um mapa detalhado de cada uma, sem nenhuma vazia.

Antes, cerca de um quarto da ilha não tinha nome, e a Terra das Pedras em Pé e os Dentes Brancos iam muito além do que os nomes diziam. Agora todo ponto em terra tem nome. **Nenhum nome antigo mudou:** o save guarda as terras descobertas pelo nome.

| Terra | O que há nela | Marca do caminho |
|---|---|---|
| Charneca Rasa | Curral das Mil Estacas, Abrigo do Pastor (fogo), Caieira, Ponte de Lajes | estaca com trapo |
| Campo da Névoa Baixa | Moinho Parado, Barraca dos Guias (fogo), Fila dos Lampiões, Poço da Picota | lampião |
| Alto dos Colos | Guarda do Colo, Albergue do Colo (fogo), Serradouro, Oratório dos Ramos | moledro |
| Terra dos Carvoeiros | Carvoeiras, Choupanas de Casca (fogo), Forja do Martelo d'Água, Vigia do Fogo | toco talhado |
| Várzea do Sal | Salinas Velhas, Telheiro dos Salineiros (fogo), Capela do Sal, Estaleiro do Lago | estaca com trapo |
| Pontal dos Dremi | Torre Cortada, Barracão do Estreito (fogo), Pedras da Conta, Guindaste do Penhasco | moledro |
| Turfeira Alta | Cortes de Turfa, Casa de Torrão (fogo), Homens de Palha, Carril de Tábua | estaca com trapo |
| Cabo das Bigornas | Três Bigornas, Forja sem Dono (fogo), Monte de Escória, Moinho de Maré | vara de ferro |
| Costa do Vidro | Campo de Vidro, Casa dos Vidreiros (fogo), Fornalha Aberta, Árvore das Garrafas | caco de vidro |
| Chapada da Sede | Torres de Vento, Toldo dos Aguadeiros (fogo), Nora, Caravana Parada | cântaro |
| Areal das Âncoras | Frota na Areia, Abrigo da Quilha (fogo), Campo das Âncoras, Cabrestante | estaca com trapo |
| Ponta dos Sinos | Bosque de Sinos, Cova do Fundidor (fogo), Sino Caído, Torre sem Sino | sineta |
| Costa do Lodo Morto | Palafitas Tombadas, Monte de Morar (fogo), Fumeiro das Enguias, Canoas de Pé | feixe de junco |
| Juncal do Poente | Casa de Junco, Abrigo dos Ceifeiros (fogo), Igreja Redonda, Ninhos Altos | feixe de junco |
| Mata dos Mastros | Fila dos Mastros, Casa dos Lenheiros (fogo), Calha de Toras, Igreja de Tábuas | toco talhado |
| Costa dos Baleeiros | Caminho das Costelas, Casa do Baleeiro (fogo), Caldeiras de Óleo, Navio de Pedras | costela |

Cada terra tem ainda três achados (baú, cova, corpo, urna e outros, os tipos que o jogo já tinha), uma dupla de guardas no lugar grande, dois bandos de bichos e uma marca de caminho a cada 60 m entre os lugares, por onde dá para andar.

## Os dez da Europa medieval

Pedido de Felipe, 02/01/2027, sobre a lista sugerida na conversa da Europa esquecida. Cada um entrou no lugar de um dos quatro da sua terra; o modo de construir é de lá, a forma e a história são daqui. O que saiu está no histórico do PR #71, até o commit `e11921e`.

| Entrou | De onde vem | Saiu |
|---|---|---|
| Ponte de Lajes | pontes de laje das charnecas inglesas | Medas Esquecidas |
| Albergue do Colo | hospícios dos passos dos Alpes, com os cães | Pouso dos Mineiros |
| Forja do Martelo d'Água | forja catalã | Zorra do Carvão |
| Capela do Sal | minas de sal da Polônia | Carro de Sal |
| Moinho de Maré | Portugal e Bretanha | Correntes da Maré |
| Nora | roda de tirar água, de origem moura | Fila dos Cântaros |
| Monte de Morar | aldeias sobre aterro dos frísios | Casa sobre Estacas |
| Igreja Redonda | igrejas redondas de pedra do norte | Feixes do Inverno |
| Igreja de Tábuas | igrejas de tábua em pé da Noruega | Tocos Marcados |
| Navio de Pedras | túmulos em forma de barco da Escandinávia | Gávea |

- **Chão próprio** (`89xc-terras-novas-chao.js`): riacho da ponte até o mar, açude da forja, caldeira do moinho, tabuleiro da nora, cova da capela, aterro e vala do monte. Entra por cima da Europa esquecida; a água rasa molha e atrasa o passo.
- **Terra por cima de obra** (`K.terra`): usa o material do chão da ilha (`V8.chaoLonge`), em metros do mundo, e vai além do recorte da cova. Assim não há emenda com o campo. Hoje só a Capela do Sal usa.
- **Anda sozinho:** a roda e o malho da forja, com a batida gravada que o jogo já tinha, e os rodízios do moinho.
- **Soalho** (`K.piso`): onde se pisa acima do chão. Em cima dele a encosta de baixo não empurra (`V8.noSoalho`, lido em `16j`).

## Regra de exploração

`currentArea()` lê as terras de `89zg`. Entrar numa delas mostra o nome, toca o som de descoberta do tipo dela (`som`, em `16zs`) e entra em `descobertas` no save, como as antigas.

## Mapa

- **Ilha:** os 16 nomes, em letra menor que a das grandes terras.
- **Região:** dentro de uma terra nova, ou com a roda do mouse sobre ela na ilha, abre a folha dela: divisa pontilhada, caminho entre os lugares, estradas, relevo e um desenho próprio de cada lugar. O que ainda não foi achado aparece claro e sem nome. O subtítulo conta os achados.
- Perto de uma cidade (700 m), vale a folha da cidade, como antes.

## Onde está no código

- `src/v8/16zs-terras-novas.js`: nomes, divisas, lugares, achados, guardas, bichos.
- `src/v8/89zzi2-terras-novas.js`: as obras. Cada uma é erguida a 480 m e desfeita a 610 m, em pedaços, um por quadro.
- `src/v8/89xc-terras-novas-chao.js`: o chão e a água dos lugares que precisam de chão próprio.
- `89zg` (nome de cada ponto), `89zz3e` (som), `89zs` (achados), `89zyb` (guardas), `89zc` e `89zb` (mapa), `84f` (pedra da costa fora das obras).

## Save

Conferido em 01/01/2027 com um save feito na `main` (`7589c07`): descobertas, achados abertos, lugares conhecidos, posição e mochila voltam iguais. Conferido de novo em 02/01/2027, na versão com os dez da Europa, com esse save e com um da `main` já com o PR #34. Os 74 achados e as 46 guardas antigas têm o mesmo número e o mesmo lugar que na `main`; os 48 e as 16 novas entraram no fim das listas. **Ao mexer: só acrescente no fim.**
