# Roupa dos povos: pranchas

Fase 1, feita em 23/12/2026. Sete pranchas (`alder.jpg`, `aure.jpg`, `rugl.jpg`, `ukhur.jpg`, `hrafir.jpg`, `salmoura.jpg`, `derradeira.jpg`): trabalho, festa e luto, homem e mulher, frente e costas, com detalhe à direita. As pranchas são estudo; o que já está no jogo aparece na fase 2, abaixo.

| Povo | Trabalho | Festa | Luto |
|---|---|---|---|
| Alder | lã em espinha, linho, avental de cânhamo, gorro, coifa | túnica com barra bordada, vestido com fita | hábito preto; vestido preto com linho no peito |
| Aûre | túnica clara; hábito oliva; bota e sandália | faixa vinho drapeada sobre pedra clara | faixa preta sobre hábito; véu vinho |
| Rugl | feltro grosso, avental de forja, luva, bota de pelo | ocre e ruivo com barra bordada | cinza de carvão, capuz |
| Ukhùr | ocre e anil, véu, calça larga, sandália | manto anil, uma conta de Lumen | branco cru |
| Hrafir | capa de couro oleado, gorro de pele, luva | capa de lã, gola de pele, broche de osso ou bronze | tudo escuro, gola de pele preta |
| Salmoura | remendo, sal na barra, rede no ombro | azul e verde-mar | preto com sal, coifa crua |
| Derradeira | capa de névoa cinza, muito remendo | verde e ruivo, com um remendo ou dois | a mesma capa de névoa sobre o preto |

Escolhas minhas, que o pedido não traz e Felipe pode trocar: luto branco em Ukhumar e véu vinho no luto de Aurelia.

## Como funciona

- `prancha.js`: corpo, tecido, mantos e o ajuste entre camadas. Cada peça mede a que está por baixo e se afasta o necessário (`anota` e `assenta`), sem esmagar as duas faces do pano.
- `trajes.js`: cores e lista de peças de cada povo.
- Barra de lama, sal, remendo, cinto e bordado saem do material. Capa, faixa, gola de pele, broche, rede e sandália são feitos aqui.
- Do corpo só se desenham rosto, pescoço, mão e pé. O resto é sempre roupa, com a camisa de linho como primeira camada.

## Refazer

1. `python3 -I ferramentas/roupa_baixar.py PECAS`
2. `python3 -I ferramentas/roupa.py MAKEHUMAN/data PECAS PELOS previas/roupas`
3. `python3 ferramentas/roupa_prancha.py previas/roupas prancha.html`; na página, `povo('aure')`, depois `cena('trabalho')` ou `perto('trabalho')` (também `festa` e `luto`).

**Licença:** confira a linha `license` dentro de cada `.mhclo`. Três peças de pacotes livres (bota de couro, túnica micênica e uma sandália) traziam AGPL no próprio arquivo e ficaram de fora.

## Falta

- Roupa de viagem, cama e banho; criança; velho; variação entre moradores.
- Ferramenta de ofício, bolso, botão de osso, costura à vista.
- Defeitos: avental de forja do homem sem alça; bota de pelo com recorte da calça na frente; barra da túnica comprida arredondada demais; capa larga, com dobra tímida; manga do vestido larga para trabalho; calça de Aûre com dois furinhos atrás do tornozelo.
- Antes do jogo: reduzir o avental (27 mil faces) e o hábito; cobrir a marca do autor na sola da bota; pesos de osso para andar, sentar e montar (fase 3); medir no M1.

## Fase 2: no jogo

**Alder, 23/12/2026.** Fotos em `previas/roupas/no-jogo/`. Os 36 moradores de Aldermere usam as peças; inimigos, jogador, guardas de armadura e as outras cidades continuam com a roupa anterior.

- `ferramentas/roupa_jogo.py` gera `assets/roupa.bin` (861 KB, nove peças, cerca de 10 s): `python3 -I ferramentas/roupa_jogo.py MAKEHUMAN/data PECAS assets/roupa.bin`. Cada peça é ajustada às formas do corpo do jogo (jovem, forte, gordo, magro, velho, criança), posta na pose de descanso e reduzida em três níveis.
- `src/v8/39b-roupa.js` lê o arquivo, soma as formas da pessoa e escolhe o traje de Alder (`V8.trajeAlder`): cor de cada morador puxada para a paleta, avental por ofício, capuz, coifa ou gorro, preto para viúva e padre.
- `veste`, em `src/v8/40-corpo.js`, põe a peça na malha do corpo e a prende aos ossos. Não há malha a mais para desenhar.
- `50-andar.js` e `89r-anima.js`: quem usa saia ou hábito abre um pouco o braço.

**Medido no M1, praça às 11 h, parado, 2880×1800, uma vez cada:** quadro mediano de 16,8 ms na `main` e 16,7 ms com a roupa; 95% em 33,4 e 33,6 ms. Triângulos por pessoa: 11,0 mil antes e depois; de perto, 41 mil e 40 mil. Montar um corpo passou de 8 para 10,5 ms, e de perto de 31 para 35 ms.

**Para o próximo povo:** pôr as peças novas em `PECAS` da ferramenta, escrever o traje ao lado de `trajeAlder` e ligar pela cidade em `V8.dressVillager`.

**Falta em Alder:** roupa de festa e troca por ocasião; ombro da túnica ainda largo; hábito aberto demais ao sentar; mão cruzada na frente da saia sai do pano sem antebraço; chapéu de palha e capa ainda são os antigos; as poses de andar e sentar foram conferidas por foto, falta ver em movimento.

**Aûre, 23/12/2026.** Fotos `aure-*.jpg` na mesma pasta. Os dez moradores de Aurelia, um traje para cada um (`AU`, em `39b-roupa.js`).

- Peças novas na ferramenta: faixa drapeada e sandália, feitas aqui; hábito também nas formas femininas. `roupa.bin` foi a 1.117 KB, onze peças.
- `88k-aurelia-gente.js` veste de novo depois de saber quem é a pessoa: antes, a aparência escrita para cada morador (capa, barba, idade) não chegava ao corpo.
- Malha cheia (`52-rosto.js`): antes só entrava a menos de 5,8 m. Agora até seis pessoas a 12 m ficam em malha cheia, em todas as cidades (`V8.cheiaMax`); a menos de 5,8 m, sempre.

**Medido no M1, praça de Aldermere, parado, nove moradores postos a 8 m, seis trechos alternados de 3,5 s:** quadro mediano de 33,3 ms com seis em malha cheia e 33,3 ms só com os que já a teriam (o primeiro trecho, sem ela, deu 50 ms, logo após a carga); 95% entre 34 e 49,5 ms contra 34 ms. Em Aurelia, seis em fila: 33,3 ms em malha cheia (95% em 49 a 50) contra 16,9 e 33,1 ms na comum. Não foi medido andando; montar a malha cheia de uma pessoa custa cerca de 35 ms, um engasgo possível quando alguém entra nos 12 m.

**Falta em Aûre:** os defeitos da túnica e do hábito são os mesmos de Alder (ombro largo, sentar); a mão às vezes atravessa a capa do guarda; o cinto da túnica tem borda irregular; a franja de Clarisse cobre um olho; roupa de festa e luto; ver em movimento.

**Rugl, 23/12/2026.** Fotos `rugl-*.jpg`. Os dez moradores de Ferrugal, um traje para cada um (`RU`, em `39b-roupa.js`; `monta` agora serve a todos os povos).

- Peça nova: bota de pelo (`botaPele`), com a gola de pele separada por cor; sob saia, só a parte de baixo. A luva é a mão do próprio corpo, em couro. `roupa.bin`: 1.257 KB, doze peças.
- `88h-ferrugal-gente.js` veste de novo depois de saber quem é a pessoa, como em Aurelia.
- Correções que valem para todos os povos: ombro da túnica e do hábito baixado e recolhido; barra e cinto com borda reta (o redutor não tira mais vértice da linha de corte: `linha`, em `corpo.py`); a camisa cobre o antebraço dentro da manga larga, e a mão não aparece mais solta; cabelo preso sob o capuz; capa menos larga.

**Medido no M1, diante da forja, parado, seis em fila, quatro trechos alternados de 3,5 s, duas rodadas:** malha comum e cheia deram o mesmo (33 a 34 ms na primeira, 49 a 50 ms na segunda; 95% entre 67 e 83 ms). A máquina estava ocupada com outros programas, com carga de 10 a 25, então o número absoluto não vale: medir Ferrugal de novo com o Mac livre.

**Falta em Rugl:** manchas claras pequenas na cava do hábito de Celina; a mão às vezes atravessa avental e capa; roupa de festa, de banho e de taverna; ver em movimento.

**Ukhùr, 23/12/2026.** Fotos `ukhur-*.jpg`. Os oito moradores de Ukhumar, um traje para cada um (`UK`, em `39b-roupa.js`).

- Peça nova: calça larga (`bufante`, `harem_pants`, CC0). Feitas no corpo: venda de linho de Wila e a conta de Lumen de Ixa, a única da cidade. `roupa.bin`: 1.398 KB, treze peças.
- **Crianças:** em Aurelia, Ferrugal, Ukhumar e Derradeira elas eram um adulto encolhido, até com barba. Agora usam o corpo de criança (`v.menino`). Menina veste túnica comprida, não o vestido de adulta (também em Aldermere). As peças ganharam a forma de menina (`CF`): sem ela, o jogo usava a de homem adulto. Foto `criancas.jpg`.
- **Idade:** a idade escrita no elenco chega ao rosto e ao cabelo nas três cidades vestidas (`monta`).
- A camisa não fura mais o hábito nem o ombro da túnica.

**Medido no M1, na areia junto da cidade, parado, seis em fila, trechos alternados de 3,5 s:** malha comum 17,6 e 33,0 ms; cheia 33,2 e 33,2 ms; 95% em 34 ms. O Mac estava ocupado (carga 12 a 13). Não é a rua principal: medir lá, andando e com o Mac livre.

**Falta em Ukhùr:** pontinhos da camisa no ombro das meninas; a calça de Kenu passa da túnica no passo largo; a mão às vezes atravessa o vestido; as pessoas foram fotografadas na areia, não na rua; faltam a roupa de festa (manto anil, conta de Lumen) e a de luto (branco cru); ver em movimento.

**Salmoura, 23/12/2026.** Fotos `salmoura-*.jpg`. Os dezessete moradores, cinco deles crianças, um traje para cada um (`SM`, em `39b-roupa.js`).

- Peça nova: `rede`, malha de pesca com fio de verdade (1.056 triângulos, sem recorte por transparência, que pesaria em todos os corpos). Só Zeferino e Rosalva usam.
- Remendo: sai do material do corpo (`40-corpo.js`), em qualquer pano com `remendo:1`: retalho torto, de duas cores, com ponto de costura.
- Sal: crosta clara que sobe da barra (`sal`, de 0 a 1). Marisa não tem nem um grão, porque nunca está molhada de dia.
- `roupa.bin`: 1.546 KB, catorze peças.

**Medido no M1, na praça do fogo, parado, seis em fila, trechos alternados de 3,5 s (mediana, 95%, quadros), comum, cheia, comum, cheia:** [66.7,199.2,37]; [66.3,299.9,26]; [67.5,199.1,35]; [67,183.7,34]. Com o Mac dividido com outras conversas.

**Falta em Salmoura:** a rede passa um pouco do ombro esquerdo; a mão às vezes atravessa o avental; o vestido mostra a camisa na cava; roupa de festa; capa de luto com sal; ver em movimento.

**Derradeira, 24/12/2026.** Fotos `derradeira-*.jpg`. Os oito moradores, um traje para cada um (`DE`, em `39b-roupa.js`). Nenhuma peça nova: `roupa.bin` não mudou.

- Capa de névoa em Inês e Matilde (`capa`, com cor e comprimento próprios). Só sobre vestido: por cima do hábito, a manga atravessa.
- Joaquim, que voltou duas vezes, veste hábito da cor da névoa. Berta, a costureira, é a única com cor. Inês não tem remendo à mostra.
- Bota escura (`couro` no traje): a de couro claro parecia pé descalço. Vale conferir nos outros povos.
- `88n-derradeira-gente.js` veste de novo depois de saber quem é a pessoa, como nas outras cidades.
- Roteiro das fotos: `ferramentas/foto/cidades/roupa-derradeira.json`, com `cena=-6950,420&hora=11&foto=-6900,40,428,-6890,38,428`. Depois delas, os oito voltam à rotina, sem erro.

**Falta em Derradeira:** quadro não medido; adulto parado segura enxada fora do ofício, como já fazia antes; festa e luto por ocasião; sentar e andar não conferidos de perto.
