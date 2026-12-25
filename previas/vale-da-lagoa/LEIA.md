# O vale da Lagoa: lago, charco e vila num lugar só (prévia)

Fora do jogo. Responde à exigência de Felipe de 24/12/2026: a lagoa recriada para a abertura fica aos pés da Vila do Nevoeiro nova, na margem da região do charco. **Lugar e aparência aprovados por Felipe em 24/12/2026.** O encaixe no jogo ainda será mostrado a ele.

```bash
python3 previas/lago-da-revelacao/servidor.py 8791
```

- `http://localhost:8791/previas/vale-da-lagoa/index.html?modo=andar`: caminhar. H muda a hora; `&hora=dia` abre de dia.
- `planta.html`: mapa e perfil, tirados das mesmas contas da cena.

**O lago recriado não foi alterado.** `mundo.js` acrescenta por cima de `../lagoa-no-vale/mundo.js`; a cena é a de `../lago-da-revelacao/`. Só a pedra em pé na água fica escondida, por ordem de Felipe.

## O lugar

- O lago fica onde a prévia anterior propôs (praia em x −3690, z 660, água a 21 m).
- O Charco dos Vazios, que já está no jogo (x −3980, z 930), fica uns 17 m acima. Uma vala natural do relevo liga os dois: riacho, sete poças e um baixio alagado junto à praia.
- A estrada do sal (`assets/ilha/trilhas.json`, "Derradeira a Salmoura, pelo brejo") passa entre o charco e o lago. O riacho a cruza por baixo de uma laje, em volta de x −3950, z 895.
- Praia ao largo da vila: 524 m. Praia à estrada do sal, pela trilha do charco: 368 m.

## Falta

- Laje mais visível e chão menos pelado longe da água.
- FPS: não medido. A cena passa de 3 milhões de triângulos por quadro; reduzir antes do encaixe.
- No jogo: cavar o lago, o riacho e as poças; conferir mata, bichos e Vazios nesse trecho.
- Textos da missão: tabela em `docs/COMECO-NO-VALE.md`.

## No jogo desde 25/12, com o sim de Felipe

Ligada no jogo normal; `?lagoa=nao` abre sem ela, para comparar. Chão e água em `src/v8/16r-lagoa.js`, o que se vê em `src/v8/88z-lagoa.js`, peças em `assets/lagoa-nova/` (geradas por `ferramentas/lagoa/pecas.js` e `pecas.py`, só lendo a prévia).

- **Provado:** o jogo abre em Aldermere; o lugar tem nome no mapa; trilhas do charco, da ruína e da vila e o píer livres de ponta a ponta; a vila com moradores aparece.
- **Fluidez, em janela, três medidas seguidas na praia:** 60 quadros por segundo com o lago. Sem ele, 37 a 42 noutro momento, com o Mac mais ocupado: não servem para comparar, só mostram que o lago não derruba o jogo. Largo da vila: 48. Logo ao chegar, enquanto carrega, a praia chegou a marcar 16.
- **Falta:** a fogueira não acende nem dá descanso; pia, barco e lamparina são cenário; a névoa da prévia não veio; tela cheia não foi medida; Novo jogo continua em Aldermere. Falas novas e Seu Tomé no largo entraram em 25/12, com o sim de Felipe.
- Fotos: `imagens/jogo-*.jpg`.
