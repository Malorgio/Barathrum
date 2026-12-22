# Ilha, fase 2: costa e relevo em 3D (22/12/2026)

**ENTROU NO JOGO EM 22/12/2026** (ver `docs/CONTINUAR.md`, item 3). O texto abaixo é o registro da prévia.

**Na época: inacabado e fora do jogo.** `src/v8` e `index.html` não têm nada desta pasta. Felipe escolheu o plano B do mapa (`previas/ilha-mapa/`): Ferrugal, Aurelia, Derradeira e Ukhumar mudam de lugar. Falta ele aprovar o resultado em 3D antes de entrar no jogo.

`ilha-de-cima.jpg` é o chão calculado pelo próprio jogo com a prévia montada.

## Fases da ilha (22/12/2026)

| Fase | Estado | Falta |
|---|---|---|
| 1. Mapa desenhado | aprovada, plano B | nada |
| 2. Costa e relevo | costa e relevo aprovados em prévia; rios feitos depois, em conferência | fotos dos rios; OK de Felipe para o Rio do Maciço acabar na gruta; reduzir os cortes de Ferrugal e Ukhumar; pôr no jogo |
| 3. Biomas e entornos | em andamento: cor do chão escrita | conferir por foto; vegetação própria de cada bioma; entorno das cidades |
| 4. Estradas e travessia | não começou | estradas entre cidades, ponte da Caldeira, trilhas da orla |
| 5. Auditoria com veto | não começou | tudo, com a medida de 30 FPS no MacBook Air M1 |

Nada das fases 2 e 3 está no jogo: `src/v8` e `index.html` não mudaram.

## Como montar

1. `python3 previas/ilha-fase2/remenda.py` gera em `v8/` os módulos trocados, a partir de `src/v8`. Se um trecho de `src/v8` mudou, ele para e diz qual.
2. `python3 previas/ilha-fase2/monta.py <pasta vazia>` monta o jogo nessa pasta. **A pasta indicada é apagada antes**: use uma só para isso. O jogo sai em `<pasta>/mac/app/index.html`.
3. `grava.js` só é preciso se o mapa mudar: refaz `ilha-mapa.bin` e `estradas.json` (roda com o Electron do app e `ELECTRON_RUN_AS_NODE=1`).

Escritos à mão: `v8/16a-mapa.js` e `v8/62b-save-ilha.js`. Os outros em `v8/` são gerados; mude o `remenda.py`, não eles.

## Pronto na prévia

- Costa, relevo e biomas do mapa aprovado, lidos como dado gravado.
- As quatro cidades no lugar novo, com a estrada inteira até a porta: Ferrugal 6,5 km, Aurelia 6,2, Derradeira 7,2, Ukhumar 6,6. O começo de cada estrada (até 1,5 km da vila) é o de hoje.
- Rampa dos trechos novos limitada a 0,19 na conta. As mais fortes medidas (0,21 a 0,36) incluem trechos que já existem hoje.
- Nenhum trecho de estrada a menos de 331 m do mar. Seis ruínas em terra, no lugar novo.
- Serra, dunas e planície da cinza no relevo. Serra atrás de Aurelia retirada.
- Conversão de saves antigos escrita.

## Conferido na cópia de teste

- **Chão das cidades** contra o jogo de hoje, em relação à praça, 625 pontos por cidade: até 100 m da praça, diferença máxima de 9 cm. Mais longe, alguns pontos de encosta mudam: até 9,5 m em Ferrugal, 3,9 m em Derradeira e 4,2 m em Ukhumar; Aurelia, 1 cm.
- **Quatro estradas novas**: 83 paradas, cerca de 2.300 obstáculos carregados, nenhum no leito. O corpo anda o traçado novo inteiro; só para no portão de Ukhumar, onde para igual no jogo de hoje.
- **Saves antigos**: a conta foi testada com 12 posições. Quem estava numa cidade que mudou acorda na mesma rua, no lugar novo; quem estava longe acorda no último ponto da estrada antiga que foi mantido. Salmoura e Aldermere não mudam. Falta abrir um save antigo de verdade.
- **Fotos à altura dos olhos** nas quatro chegadas: `chegada-*.jpg`.

## Em andamento: rios e cor dos biomas

Felipe aprovou a costa e o relevo em 22/12/2026. Entraram na prévia, ainda sem conferir por foto:

- `16k-rios.js` (leito, margem, vau) e `84g-rios.js` (água, bocas de pedra); traçado em `rios.json`, gravado por `grava.js`.
- Rio do Degelo: 4,3 km. Corre num cânion e passa por baixo da estrada de Ferrugal numa ponte natural de pedra, a uns 50 m da água; passa também sob a de Derradeira.
- Rio do Maciço: 1,1 km. Cruza a estrada de Ukhumar num vau e some numa gruta. **Difere do mapa:** até o lago de Salmoura seria preciso cortar 160 m de serra aprovada. Falta o OK de Felipe.
- Cor de cinza, brejo, areia e gelo no chão (`89x`), e um acerto para a borda reta entre perto e longe.

**Fotos de 22/12:** garganta e ponte natural boas (`r-garganta.jpg`). Na gruta (`r-gruta.jpg`) o relevo grosso de longe atravessa o leito: consertar. No vau de Ukhumar a água não aparece na foto. Biomas ainda não vistos.

## Ainda não conferido

- Cidades por dentro e gente nas ruas, no lugar novo.
- Orla e serra vistas do chão.
- Um save antigo aberto do começo ao fim.
- FPS.

## Defeito visto

- Visto do alto, o chão de perto é claro e o de longe é rocha escura, com borda reta entre os dois. As cores por bioma são da fase 3; a borda precisa sumir junto.

Os testes estão em `ferramentas/`. Os scripts têm caminhos de uma pasta temporária desta máquina: ajuste a variável `S`. Eles precisam de uma cópia do app de teste que obedece a comandos por arquivo; ela não está no repositório.

## Falta fazer

- Fase 2: leito dos rios; cortes fundos na estrada de Ferrugal (74 m) e de Ukhumar (58 m); degraus retos antigos perto da vila.
- Fase 3: cor e vegetação de cada bioma (neve, cinza, areia, brejo).
- Fase 4: estradas entre as cidades, ponte da Caldeira e trilhas da orla. As cinco trilhas de hoje foram retiradas nesta prévia, porque a orla mudou.
- Fase 5: auditoria e FPS na travessia do gelo às dunas.
- Mapa da Província (`src/v8/89n-mapa.js`): é desenho de Felipe; propor, não trocar.

- Quando a planta nova de Ferrugal for aprovada (`cidades/ferrugal-montes`, 193d24b), o chão dela pede: esporões de rocha em v ±60 a ±150, estrada terminando em u -34 na altura da praça e `V8.ferrugalPlano` com a planta nova. As medidas `atual.json` e `longe.json` dela são do lugar antigo.

## Espera Felipe

- Aprovar a costa e o relevo em 3D (depois das fotos).
- "Aurelia" ou "Taurelia": o texto dele traz as duas; vale "Aurelia" até ele corrigir.
- Ilha da Caldeira como origem da cinza é proposta nossa.
