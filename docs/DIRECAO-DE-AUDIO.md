# Direção de áudio

Ordem de Felipe, 28/12/2026: som gravado, nunca de robô nem de sintetizador. Referência de clima: Wardruna. Ritual, respiração, madeira, pele, osso, corda grave e voz humana crua. Sem trilha de orquestra e sem coro épico.

## Regras

1. **Só gravação licenciada.** Quem não tem gravação fica mudo; nunca um substituto feito por código.
2. **Ordem de volume:** perigo e diálogo, corpo do protagonista, efeito, ambiente, música. Perigo faz ambiente e música recuarem.
3. **O ambiente manda.** Música é rara: presságio, luto, lugar antigo. O silêncio também compõe.
4. **Uma boca só.** Respiração, esforço, dor, tosse e frio disputam a mesma boca, e a dor passa na frente. Nem todo golpe tem voz.
5. **Nada se repete em seguida.** Cada família de gravações roda inteira, em ordem sorteada, antes de alguém voltar.
6. **Sem voz de gente em cidade vazia:** feira e taverna só soam quando houver moradores.
7. **Baixar som só com o sim de Felipe**, com nome, autor, licença e tamanho.

## Como está montado

| Parte | Arquivo |
|---|---|
| Seis canais, freio e recuo, abafado debaixo d'água e dentro de casa | `src/v8/60b-mesa.js` |
| Som com direção, parede no meio, volume igualado, trechos longos cruzados (`V8.fio`) | `src/v8/60-som.js` |
| Volume medido de cada gravação (gerado) | `src/v8/59-som-medidas.js` |
| Passos e chuva, fogo, grilo e água | `src/v8/89zz3-som-vivo.js` |
| Música rara: cinco cenas tocadas nota por nota, só em calma | `src/v8/89zz3c-musica-rara.js` |
| Vento por terreno, silêncio, respiração e voz do corpo | `src/v8/89zz3b-direcao-de-audio.js` |

- **Gravação nova:** pôr em `assets/sons/` com o nome da família e um número (`vozDor1`, `vozDor2`), medir com `ferramentas/som/mede.js`, gerar a tabela com `ferramentas/som/ganhos.py`, creditar em `CREDITOS.md` e montar. O motor acha pelo nome.
- **Famílias da voz à espera de gravação:** `respCurta`, `respGasta`, `respExausta` (um fôlego inteiro por arquivo), `vozLeve`, `vozPesado`, `vozDor`, `vozDorForte`, `vozDorContinua`, `vozEsquiva`, `vozPulo`, `vozPouso`, `vozArFora`, `vozFrio`, `vozSuspiro`, `vozQueda`.
- **Comparar:** `?som=antigo` devolve o som de antes, no mesmo lugar.
- **Console de testes:** `som` diz o que está soando e o que falta gravar; `som <nome>` toca uma gravação.

## O que saiu em 28/12

- A voz do sistema do Mac, que lia a narração.
- O tinido de espada em todo golpe, até em carne.
- Uma segunda leva de passos, por cima da primeira.
- O sino e o trovão em câmera lenta com os chefes.
- A trilha de orquestra (os arquivos ficam para `?som=antigo`).
- A gravação de feira em Aurelia e Ukhumar e a de taverna na Vila do Nevoeiro, enquanto não há moradores.

## Gravações que faltam

Lista de 28/12. **Nada foi baixado nem ouvido.** Licença e duração vêm da descrição na busca; a página de cada uma tem de ser conferida antes de baixar. O Freesound pede conta para o original e recusa robô: quem baixa é Felipe. O tamanho em MB só aparece na página.

### Leva 1: protagonista, passos e um lugar completo (mata fria e neve)

| Para | Gravação | Autor | Licença | Tamanho |
|---|---|---|---|---|
| Esforço, dor, pulo (**baixado por Felipe, no jogo desde 28/12**) | [15 vocal male strain/hurt/pain/jump](https://opengameart.org/content/15-vocal-male-strainhurtpainjump-sounds) | qubodup | CC0, vista na página | 1,4 MB |
| Dor | [256603](https://freesound.org/people/Kodack/sounds/256603/) | Kodack | CC0 | na página |
| Golpe leve e pesado | [511023](https://freesound.org/people/ale-batec/sounds/511023/) | ale-batec | CC0 | na página |
| Golpe | [474651](https://freesound.org/people/Nox_Sound/sounds/474651/) | Nox_Sound | CC0 | na página |
| Fôlego gasto, correndo | [456037](https://freesound.org/people/florianreichelt/sounds/456037/) | florianreichelt | CC0 | na página |
| Exaustão | [321669](https://freesound.org/people/darranambler/sounds/321669/) | darranambler | CC0 | 11 s |
| Exausto que se acalma | [33939](https://freesound.org/people/scarbelly25/sounds/33939/) | scarbelly25 | CC0 | 26 s |
| Fôlego curto que acelera | [512741](https://freesound.org/people/exe2be/sounds/512741/) | exe2be | CC0 | na página |
| Tosse de água | [482836](https://freesound.org/people/craigsmith/sounds/482836/) | craigsmith | CC0 | na página |
| Voltar à tona | [157835](https://freesound.org/people/Tonsofpaperbrokenpen/sounds/157835/) | Tonsofpaperbrokenpen | CC0 | na página |
| Tosse de fumaça | [171396](https://freesound.org/people/unfa/sounds/171396/) | unfa | CC0 | na página |
| Passo na lama | [548384](https://freesound.org/people/Nox_Sound/sounds/548384/) | Nox_Sound | CC0 | na página |
| Passo na madeira | [543685](https://freesound.org/people/Nox_Sound/sounds/543685/) | Nox_Sound | CC0 | na página |
| Passo na neve | [215690](https://freesound.org/people/musicbrain/sounds/215690/) | musicbrain | CC0 | na página |
| Passo em pedra molhada | [334519](https://freesound.org/people/cybergrrl/sounds/334519/) | cybergrrl | CC0 | na página |
| Roupa e couro | [555307](https://freesound.org/people/Nox_Sound/sounds/555307/) | Nox_Sound | CC0 | na página |
| Mata que range no vento | [110919](https://freesound.org/people/felix.blume/sounds/110919/) | felix.blume | CC0 | 3:01 |
| Vento de nevasca | [473815](https://freesound.org/people/guyburns/sounds/473815/) | guyburns | CC0 | 3:28 |

**Sem gravação boa encontrada:** tremor de frio e suspiro de descanso, com licença livre. A saída mais fiel é uma pessoa gravar no celular.

### Leva 2: instrumentos (GitHub, sem conta). **No jogo desde 28/12, com o sim de Felipe**

[VCSL](https://github.com/sgossner/VCSL), CC0, notas soltas gravadas de instrumentos de verdade; 77 MB em WAV, poucos MB depois do corte.

| Para | Pasta | Tamanho |
|---|---|---|
| Didgeridoo | Didgeridoo, 12 arquivos | 27,3 MB |
| Tambor de pele | Frame Drum, 18 | 6,4 MB |
| Corda friccionada, no lugar da tagelharpa | Psaltery LongBow, 11 | 19,2 MB |
| Flauta de madeira grave | Baroque Tenor Recorder Sustain, 13 | 20,7 MB |
| Chocalho de sementes | Shaker Large e Small, 22 | 3,2 MB |

Canto de garganta (Freesound, CC0): [220058](https://freesound.org/people/Hjaarlmarch/sounds/220058/), 12 s, e [732443](https://freesound.org/people/Hjaarlmarch/sounds/732443/), 23 s, de Hjaarlmarch.

### Leva 3: os outros lugares

Brejo à noite ([321608](https://freesound.org/people/institutodosom/sounds/321608/), 7:38; [328309](https://freesound.org/people/felix.blume/sounds/328309/), 5:00), cavernas ([636110](https://freesound.org/people/fonografico/sounds/636110/), 5:00) e as quarenta do [mapa sonoro](MAPA-SONORO.md#9-gravações-encontradas).

## Medido em 28/12, sem ninguém ouvir

- **Aurelia, andando, antes e depois:** [antes](../previas/som/aurelia-antes.m4a), [depois](../previas/som/aurelia-depois.m4a). Seis segundos parado e seis andando, mesma câmera.
- **Volume:** parado, o jogo antigo saía a −20 dB em Aurelia, perto do volume de um golpe. No novo, o ambiente fica entre −25 e −35 dB depois de entrar, e entra devagar.
- **Passo contra ambiente:** em areia, neve e pedra o passo passa do ambiente por 1 a 4 dB; os maiores, por mais. Na mata não deu para medir (o corpo andou um passo só). O cais de Salmoura desceu de −22 para −27 dB.
- **Custo:** som por quadro, 0,36 ms no novo e 0,40 no antigo; procurar parede, 0,15 ms por som. Um par de medidas, com o Mac em uso.
- **Memória:** eram 211 MB de gravações abertas o tempo todo. Desde 28/12, as de cinco segundos ou mais abrem quando vão tocar e fecham um minuto depois: 44 MB ao entrar, até 90 MB viajando entre cidades, 53 MB depois de parar. A meta do mapa sonoro é 60 MB. O pontual que ainda não abriu toca um instante depois.
- **Respiração:** fôlego cheio, muda; na metade, camada gasta, um fôlego a cada 2,4 s; vazio, exaustão, a cada 1,3 s.

## Música rara e primeira voz (28/12)

- **Cenas:** `antigo` (Círculo Ancestral, castelo, catedral, Vale do Rei Afogado), `luto` (cemitério, bosque morto, Mata Afogada, Derradeira), `fiorde` (Hrafnvik e terra do gelo), `deserto` (terra seca e Ukhumar) e `pressagio` (mata, brejo e Vila do Nevoeiro, só no escuro ou na névoa). Fora daí não há música.
- **Quando:** primeira vez depois de dois a quatro minutos de calma; depois, de sete a catorze minutos. O perigo apaga em um segundo e meio.
- **Instrumentos:** 28 notas em `assets/instrumentos/`, num pacote à parte que só abre na hora de tocar (cerca de 60 ms). Cortadas por `ferramentas/som/instrumentos.py`. O saltério de arco, tocado mais lento e grave, faz o papel da tagelharpa.
- **Voz (aprovada por Felipe em 28/12):** doze gravações (`vozLeve`, `vozPesado`, `vozDor`, `vozDorForte`, `vozQueda`), cortadas por `ferramentas/som/voz.py`, divididas por medida e não de ouvido. Três ficaram de fora por serem agudas ou longas. Esquiva, pulo e pouso pegam emprestado o esforço leve.
- **Medido em Hrafnvik:** ambiente -24,8 dB, música -31,8 dB. Som por quadro em Aurelia: 0,09 ms, com o Mac mais livre que na medida anterior.
- **Trechos em [`previas/som`](../previas/som):** `aurelia-golpes-e-dor`, `hrafnvik-musica-no-jogo` e quatro cenas soltas (`musica-*`), estas até 10 dB acima do jogo para dar para ouvir.
- **Console:** `musica <cena>` toca na hora; `musica` diz o que cabe ali.
