# Mapa da ilha com zoom

Pedido de Felipe, 23/12/2026: mapa de relevo com biomas, em HTML, com a posição de cada localidade, no espírito dos mapas de Arma 2 e DayZ. Só o tipo de mapa serviu de referência; nada foi copiado.

**`mapa.html` é um arquivo só (1 MB) e abre com duplo clique.** Fora do jogo. Sem internet, muda só a letra.

- **Mover e aproximar:** arrastar, roda, pinça, duplo clique, setas, + e −.
- **Curvas de nível:** de 50 em 50 m na ilha inteira até de 2 em 2 m de perto.
- **Coordenada:** leste e sul em centenas de metros, a partir do canto noroeste (x −8400, z −6200). O rodapé mostra também x, z e altura do jogo.
- **Régua:** botão da régua, clique nos pontos, duplo clique para fechar.
- **Link direto:** `mapa.html#ferrugal`, `#vila-do-nevoeiro`, `#farol` e assim por diante.

## De onde vem cada coisa

| Camada | Origem |
|---|---|
| Relevo, água, biomas, mata | lidos do jogo a cada 15 m |
| Estradas, trilhas, rios, abrigos | traçados do jogo |
| Ruínas | posição final que o jogo escolhe, não a do código |
| Construções | colisão do jogo a cada 1,5 m; em Salmoura, passarelas e casas |
| Anathelion, Leonathar e Morkberath: casas, muros e ruas | a planta que manda na obra (`ferramentas/assados/morviel-planta.json`, `16zi`, `16zk`), em 27/12 |
| Anathelion, o Vulcão e o Braço | relevo lido com `?morviel=1`, em prévia; ligados no jogo desde 28/12 |
| Canal do Sal | eixo de `16zh-canal-do-sal.js` |
| Vila do Nevoeiro e Descida do Ferro | planta da vila que está no jogo |
| Charco dos Vazios e 14 lugares em volta de Ukhumar | posição no código do jogo (`16p-charco.js`, `16m-ukhumar-arredores.js`) |
| Lugares em volta de Aldermere, 11 abrigos, 11 pousos de estrada e 4 passos de serra | lista de lugares do próprio jogo |
| Planta de Hrafnvik e das ruínas de Ukhumar | colisão do jogo, em 24/12 |
| Lagoa da Revelação e a trilha até a portaria | `docs/COMECO-NO-VALE.md`; a lagoa já está no jogo |
| Europa esquecida: 43 lugares | `previas/europa-esquecida/lugares.json`; os dez já construídos aparecem em preto, na posição do jogo |
| Masmorras (15) e Arredores (85) | previstos; os arredores aparecem de perto |

**Preto está no jogo. Azul, roxo e marrom são previstos.** A lista à esquerda traz todos os lugares, por grupo.

As árvores desenhadas de perto mostram a densidade da mata, não cada árvore do jogo. As alturas dos cumes vêm da grade de 15 m e podem ficar um pouco abaixo do pico.

## Mexer

Edite `fonte.html` e rode `python3 montar.py`. Os dados estão em `dados.json`; os scripts que os tiraram do jogo estão em `extrair/`, na ordem dos números (1 a 5 rodam dentro do jogo, pelo modo de `ferramentas/foto/LEIA.md`).

Para atualizar com o jogo de hoje: rode `extrair/roteiro.json` no jogo, guarde a saída e passe o arquivo a `extrair/8-atualiza.py`; depois, `montar.py`.

O chão é desenhado pela placa de vídeo (WebGL 2). Sem ela, `mapa.html` usa o processador: fica grosso ao mover e afina ao parar. `mapa.html?sem-placa` força esse modo.
