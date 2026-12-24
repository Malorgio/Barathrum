# Prévia dos inimigos: 3, Escudeiro e lanceiro

**Prévia e luta aprovadas por Felipe em 24/12/2026. Está no jogo só na branch `inimigos/estudo`;** a `main` espera um sim separado. É a primeira dupla do Destacamento de Soldados e prova a formação. Desenho próprio.

## Abrir

```bash
python3 previas/inimigos/servidor.py 8961
```

Depois, `http://localhost:8961/previas/inimigos/destacamento/index.html` no Safari. No alto da lista se escolhe a dupla ou um deles.

## Os dois

| | O que se vê de longe | Arma | Triângulos |
|---|---|---|---|
| Escudeiro | chapéu de ferro de aba larga, malha no rosto, couraça gasta, saia de escamas, grevas | espada curta e escudo alto | 413 mil |
| Lanceiro | casco com nasal, capuz ferrugem, tabardo verde, manta enrolada nas costas | lança comprida com fita | 326 mil |

O brasão é um marco de légua entre dois sulcos de roda: eles guardam a estrada. O posto tem cancela, guarita, marco e fogueira.

## Movimentos (15)

De guarda no posto, ronda; em formação, parede que avança a 0,9 m/s, recuo de costas; empurrão de escudo, espada curta, estocada por cima do ombro, escudo que abre para a lança entrar; bloqueio, atingidos, escudeiro de joelho com o lanceiro cobrindo, derrubado e levantar, morte de cada um. Avisos, golpes e voltas seguem a ficha (`docs/INIMIGOS-COMBATE.md`, seção 4).

Na morte, escudo, espada, lança e capacete se soltam e caem.

## No jogo

- **Lugar:** posto na estrada de Salmoura, a 660 m da vila (`src/v8/16q-posto.js`, clareira e fogo; `88y7-posto.js`, cancela, guarita e marco). Para ver: `index.html?cena=-275.8,676.6,0.53&auto&hora=11`.
- **Corpos:** versão leve, 38 mil e 36 mil triângulos de perto, 5 mil de longe (`src/v8/88y6-guardas-corpo.js`, gerado; `assets/guardas/`).
- **Luta:** `src/v8/88y8-posto-luta.js`. Não atacam quem passa. Lutam se feridos, desafiados na conversa ou se alguém golpeia o ar perto deles. Não largam o posto: a uns 30 m desistem.
- **Formação:** o lanceiro fica atrás do escudo e bate junto com ele; de longe os dois se abrem em arco, de perto fecham. A parede vira devagar: o lado é o ponto fraco.
- **Sozinho e abaixo de 25% de vida**, o que sobrou recua e para de lutar. O jogo guarda mortos, bolsos revistados e as moedas dadas.

**FPS no jogo, M1, 24/12, WebKit, parado diante dos dois** (média de três rodadas de 4 s, alternando com e sem eles): dia 40 com, 47 sem; noite 27 com, 30 sem. À noite fica pouco abaixo do alvo de 30.

**Alcance medido** (do escudeiro ao jogador): empurrão 1,6 m; espada curta 1,8; estocada em dupla 1,4; escudo e lança 1,6. O lanceiro sozinho alcança 2,8 m.

**Refazer:** com o servidor da prévia no ar, abrir `destacamento/assar.html` com `?so=0`, `?so=1` e `?so=posto`; depois `python3 ferramentas/guardas.py` e `python3 build.py`.

## Prévia medida em 24/12, no M1, 1280×720, WebKit

- **FPS inconclusivo:** o Mac estava ocupado e na bateria. A dupla deu 13 de dia e 11 a 16 à noite (houve uma rodada com 7 e tranco de 1,6 s). Na mesma hora, a prévia do Cavaleiro, que antes dava 51, dava 15 a 18. Medir de novo com a máquina livre.
- Pé apoiado: arrasto somado de até 5 cm por movimento.
- Haste da lança: não encosta no escudeiro em nenhum golpe; a menor folga é de 3 cm, na queda. A mão esquerda fica a até 0,4 cm da haste (1,1 cm quando é atingido).
- Ponta das armas: pico de 12 m/s.

## Arquivos

`corpo.js` (armadura, armas, pose), `superficies.js`, `movimentos.js`, `cena.js`, `pronto/corpo-*.bin` (corpos prontos). Reaproveita `../superficies.js`, `../cavaleiro.js`, `../movimentos.js` e `../imagem.js`.

**Refazer os corpos:** `ferramentas/vazio.py` com a palavra `guardas` grava `destacamento/bruto/guardas.bin` (fora do git); depois `montar.html` solta o pano e grava em `pronto/`. Fontes e licenças em `docs/CREDITOS.md`.

## Falta

- Som próprio: no jogo usam os sons que já havia.
- A economia de provisão da ficha: assaltar carroça, posto com fome, preço e guarda dobrada.
- Besteiro, sargento e carregador.
