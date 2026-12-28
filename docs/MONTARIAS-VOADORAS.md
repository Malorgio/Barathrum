# Montarias voadoras (28/12, pedido de Felipe)

Escopo dado por ele: drake e quimera (a gárgula foi pedida e depois cancelada por ele), mais um cavalo de chama azul com o corpo do Tormento e asas de drake; "sem missão", "apenas crie os itens para teste e as mecânicas". Não há ninho, doma, venda nem saque.

## Testar

- **Console:** `voadora drake`, `voadora quimera`, `voadora azul`. Chama o bicho e põe o apito dele na bolsa. `voadora fora` manda embora.
- **Itens:** Apito do drake, da quimera e do cavalo de chama (`additem`). Não se gastam. Soprar de novo ao lado do bicho o manda embora. Desenho em `41d-apitos.js`, ficha em `89ld-consumiveis.js`.

| Tecla | No chão | No ar |
|---|---|---|
| `E` | montar, desmontar (parado) | — |
| direção | anda, relativa à câmera | vira; sem direção, plana |
| correr | trota mais rápido ou galopa | acelera e gasta fôlego |
| pular | levanta voo | sobe e gasta fôlego |
| agachar | — | desce e pousa |

## Regras

- **Não atende** dentro de cidade, debaixo de teto, na água nem sem campo aberto por perto.
- **Não pousa** em cidade, água, ladeira forte ou em cima de coisa: segurando agachar, vai sozinho ao chão livre mais perto (até 45 m) ou diz por que não dá. Sobre cidade, mantém 32 m.
- **Fôlego do bicho** (risco fino embaixo): subir e acelerar gastam, tempestade gasta mais; planar, descer e o chão devolvem. Vazio, ele só plana e desce.
- **Altura:** teto de 150 m; acima de 60 m o frio sobe, mais à noite. O vento empurra a partir de 4 m.
- **Mar:** passando de 700 m da costa, a névoa vira o bicho para a terra.
- Montado não se golpeia nem rola; acima de 3,2 m, golpe do chão não alcança. Sem queda enquanto se está na sela.
- **Save:** guarda o bicho parado no chão. Salvo no ar, volta no último lugar em que ele pisou.

## Sela e cavaleiro (28/12, correção pedida por Felipe)

O cavaleiro afundava no corpo do bicho. Agora drake e quimera têm **sela de montaria** esculpida em `sela.js`: manta de feltro, assento alto de couro, patilha e cabeça com aro de ferro, estribos, cilhas, peitoral; no drake, também cabresto e rédea. Quem monta senta no assento, gira com o peito do bicho e põe os pés nos estribos. As medidas (`S`, `pe`) estão em `sela.js` e repetidas em `89zlv-voadoras.js`: mudou uma, mude a outra.

**Ao montar, o escudo vai sempre para as costas** e volta ao braço ao desmontar, também no cavalo (`89zze1-escudo-montado.js`).

## Corpos

- **Drake:** corpo de base do Carmesim (`manso` em `carmesim/corpo.js`), refeito em 28/12 pelas cinco referências de Felipe. Delas vieram só princípios: corpo enxuto cor de carvão, cabeça sem coroa com espinhos deitados, fileira de espinhos altos, sangue seco dos lados do pescoço, asa recortada em arcos com unha em gancho, clara e cheia de veias por baixo, apoio nos punhos. O desenho é do projeto; nada foi baixado nem copiado. **Segunda volta (mais seis referências dele):** crânio bem maior e mais largo, olho âmbar de fenda, queixada pesada, chifres para trás, placas deitadas no pescoço e no braço da asa, antebraço grosso, lâmina de osso no punho e esporão no cotovelo, corpo maior (escala .52), peito erguido sobre os punhos. O Carmesim não muda: tudo é só do `manso` ou de `montarias/corpo.js`.
- **Quimera:** esculpida do zero em `previas/inimigos/montarias/corpo.js` e refeita em 28/12 pelas quatro referências de Felipe: leão pesado rugindo, juba comprida de fios, cabeça de carneiro no ombro esquerdo e de dragão no direito, asa de couro cor de ferrugem com unhas negras, cauda de escama com espinhos. Na correção, o rosto do leão ganhou vincos, cicatrizes, orelha rasgada e bigodes, e a juba virou mechas finas que terminam antes da sela. Só princípios; o desenho é do projeto.
- **Cavalo de chama azul:** o corpo e o fogo do Tormento com os canais de cor trocados; a asa vai presa ao tórax. Parado como está desde 28/12: Felipe mandou focar drake e quimera.

## Arquivos

Escultura e prévia em `previas/inimigos/montarias/` (`montar.html` esculpe, `assar.html` simplifica, `olha.html` fotografa). `ferramentas/montarias.py` gera `88zq-voadoras-corpo.js` e `assets/montarias/`. O voo é `89zlv-voadoras.js`, à mão. `V8.montado()` responde por cavalo ou voadora: use-o no lugar de `V8.montaria.montado`.

## Falta

FPS (fica para o fim, com os testes), som próprio de cada bicho (hoje usa asa, queda e fôlego que já existiam) e Felipe voar com as mãos.
