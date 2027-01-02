# Lumia no jogo

Os sete ambientes foram **aprovados por Felipe em 28/12/2026**, em prévia. Este arquivo diz como a cidade entrou no jogo. Medidas, materiais e câmeras: [`previas/lumia/LEIA.md`](../previas/lumia/LEIA.md).

## Uma Lumia só

A prévia e o jogo usam o mesmo arquivo, `previas/lumia/mundo.js`. O `build.py` junta os arquivos da prévia numa função e a põe no pacote `mac/app/dados/lumia.js` (8,5 MB, com as fotos), que só abre quando alguém chega. O que muda na prévia muda no jogo depois do build.

`src/v8/89zzx-lumia.js` liga a cidade: zona própria `lumia`, tela de carga, chão, parede, queda, vento, luz do corpo, tecla E, console, fogueira azul e save.

## Como se desenha

Cada quadro são dois desenhos. Primeiro a cena de Lumia, com a câmera do jogo. Depois, na mesma profundidade, só o corpo, a tocha e o que caiu no chão. A ilha não é desenhada. Lumia usa os pedaços de shader originais do three (`window.__CHUNK0`), porque o jogo troca a névoa e a luz deles. As trocas são desfeitas a cada quadro.

Vinte segundos depois de sair, geometria, fotos e sombras são devolvidas. A volta monta de novo, atrás da tela de carga.

## Regras ligadas

| Regra | Como ficou |
|---|---|
| Chegada | `tp lumia` no console. Depois da primeira vez, também na lista da fogueira azul |
| Testes | `tp lumia praca`, `templo`, `oeste`, `leste`, `galeria`, `cisterna`, `camara` |
| Vento | empurra de leve para fora nos últimos 8 m da borda |
| Queda | mata. Não há chão embaixo, então o corpo não para e o Lume se perde |
| Frio | o da altura, maior na praça. Molhado não seca sozinho |
| Tecla E | Profeta, caderno (um fragmento por vez), cântaro (mata a sede, de graça), escotilha e volta. Nunca em luta |
| Save | guarda o lugar de onde se veio. Quem continua acorda na ilha |

`?lumia=0` desliga tudo.

**Acesso, decidido por Felipe em 28/12:** só `tp lumia` e a fogueira azul. A chegada voando chegou a ser feita e testada no mesmo dia, e saiu por ordem dele antes de entrar na `main`: não refazer sem ele pedir.

## O defeito de 28/12: `tp lumia` não abria no app instalado

A pele do Profeta era pedida em `../../assets/gente/`, pasta que só existe no projeto. Os testes rodavam de dentro dele e achavam o arquivo; o app instalado, não, e mostrava "O caminho para Lumia não abriu.". Agora a foto vem do pacote, `build.py` recusa qualquer caminho de fora em Lumia, e foto que falte diz o nome no erro. No mesmo dia caiu outro defeito: ir pela **fogueira azul** matava, porque a trava de quem está sentado puxava o corpo para as coordenadas da fogueira já em Lumia. A trava agora se solta quando a zona muda (`89s-fogueira.js`). **Teste de pacote se faz numa cópia solta de `mac/app`, nunca de dentro do projeto.**

## A escotilha do nível -1

Aprovada por Felipe em 28/12 atrás do Assento do Profeta, e pedida por ele como escotilha com escada de verdade.

- Duas folhas de ferro de 1,7 por 2,8 m, rentes ao chão. `E` abre e fecha. Fechada, pisa-se nela.
- Embaixo há 32 degraus contínuos, da praça ao piso da galeria, sem tela de carga. Desce-se andando para o sul, por baixo do assento.
- No vão só se entra e sai pelo lado norte: não se cai pela lateral. Quem está em cima dela não a abre, e com alguém no vão ela não fecha por cima.
- Por baixo também abre, para ninguém ficar preso.
- O lance que na prévia aprovada subia a oeste e morria num alçapão fechado veio para o meio: é ele que agora chega à praça. O lance que desce para o nível -2 não mudou.
- Provado no jogo aberto, duas vezes: pisar nela fechada; abrir; descer de 0 a -7 m e subir de volta andando; não fechar com alguém no vão; fechada com alguém embaixo, bate nas folhas e abre por baixo; sem erro no console.
- Abre e fecha sem som: som novo espera Felipe. O peso no FPS com ela aberta não foi medido.
- A marca pequena na planta de Lumia é ela.
- O vão é cortado no chão da praça e na abóbada por descarte no shader (`materia.js`); a galeria só é desenhada junto com a praça quando a escotilha está aberta e perto.

## Escolhas que esperam Felipe

- **Volta:** um ponto de E no canto da chegada devolve ao lugar de onde se veio. O documento não falava de saída.
- **Câmara da haste:** não tem porta. Por enquanto só `tp lumia camara`.

## A loja do Profeta

Decidido por Felipe em 28/12: estoque infinito, o item sai de Lumia, preço normal de mercado com equilíbrio entre poder e raridade.

- **O que tem:** todos os itens da lista do jogo (`V8.catalogo.lista()`), em seis abas, do mais barato ao mais caro.
- **Preço:** o mesmo da ficha do item. Não muda com estação, fama nem conversa, e comprar ali não mexe no preço da praça da ilha.
- **Piso de raridade** para arma, armadura e veste: incomum 28, raro 90, épico 300, único 700 Lume.
- **Piso de revenda:** nunca custa menos do que a ilha paga pelo mesmo item, para o estoque infinito não virar Lume infinito.
- **Ele não compra nada.**

## Provado no jogo em 28/12

Chegada, praça, templo, torre oeste, câmara, tampa, queda, morte, loja, volta à ilha e segunda visita, sem erro no console. A montagem levou de 3,5 a 9 s, conforme a carga do Mac. As torres, a galeria e a cisterna não foram todas revistas em foto dentro do jogo.

**Desempenho: não provado.** Na bateria, com outros programas abertos, a praça deu 33,4 ms de mediana e 38,9 ms no pior 5%, em 1600x900. Falta medir na tomada, sem outro jogo aberto.
