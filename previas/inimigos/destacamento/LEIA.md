# Prévia dos inimigos: 3, Escudeiro e lanceiro

**Espera a aprovação de Felipe.** Fora do jogo. É a primeira dupla do Destacamento de Soldados e prova a formação. Desenho próprio.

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

## Medido em 24/12, no M1, 1280×720, WebKit

- **FPS inconclusivo:** o Mac estava ocupado e na bateria. A dupla deu 13 de dia e 11 a 16 à noite (houve uma rodada com 7 e tranco de 1,6 s). Na mesma hora, a prévia do Cavaleiro, que antes dava 51, dava 15 a 18. Medir de novo com a máquina livre.
- Pé apoiado: arrasto somado de até 5 cm por movimento.
- Haste da lança: não encosta no escudeiro em nenhum golpe; a menor folga é de 3 cm, na queda. A mão esquerda fica a até 0,4 cm da haste (1,1 cm quando é atingido).
- Ponta das armas: pico de 12 m/s.

## Arquivos

`corpo.js` (armadura, armas, pose), `superficies.js`, `movimentos.js`, `cena.js`, `pronto/corpo-*.bin` (corpos prontos). Reaproveita `../superficies.js`, `../cavaleiro.js`, `../movimentos.js` e `../imagem.js`.

**Refazer os corpos:** `ferramentas/vazio.py` com a palavra `guardas` grava `destacamento/bruto/guardas.bin` (fora do git); depois `montar.html` solta o pano e grava em `pronto/`. Fontes e licenças em `docs/CREDITOS.md`.

## Falta

- Versão leve: os dois somam 740 mil triângulos.
- O semicírculo em campo aberto, da ficha.
- Som.
- O jogador é só régua: não reage aos golpes.
- Besteiro, sargento e carregador.
