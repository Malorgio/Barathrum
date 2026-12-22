# Arredores de Ukhumar

Prévia 3D fora do jogo, **feita em 22/12/2026 e ainda não aprovada por Felipe**. Fotos em `fotos/`. Relevo do mapa aprovado da ilha, com dunas por cima; canais, zonas e lugares de `previas/arredores-mapa/arredores.json`; peças e materiais da cidade aprovada (`previas/ukhumar-babilonia/`).

## O que há

Os 15 lugares da ficha estão montados:

- **Quem produz:** oásis com poço de cambão, tamareiras, altar e casa; cova de pigmento em degraus, com ocre em cima e azul no fundo; hortas de cebola e cevada, com canal de tijolo e comporta de dois guardas.
- **Estrada e gente:** três jaulas, duas sob pano; oito peregrinos; acampamento dos caçadores.
- **Ruína:** Ukhumar de Baixo, com rua escavada que acaba no mesmo arco do portão; templo sem teto e três fundadores sem rosto; canal seco fechado de um lado; mausoléu com o selo caído para fora; relógio de treze horas; campo dos nomes.
- **Perigo:** porta ao pé da duna, saqueadores com poço aberto, ossada e quatro carroças viradas para o mesmo lado.
- **Cidade ao fundo:** muralha oval, portas de esmalte, zigurate e casario simplificado. Por dentro ela não é a cidade de verdade.

Arquivos: `lugar.js` (alturas, dunas, canais, estradas), `campo.js` (areia, água, plantas), `obra.js` (construções e gente), `index.html` (luz, vistas, andar).

## Contagem

De 0,2 a 6,5 milhões de triângulos e de 143 a 1.035 desenhos por vista, a 1280×800. As mais pesadas são a horta (6,5 milhões), a muralha e a comporta. **FPS não medido.** Leva cerca de 20 s para montar, uns 14 deles carregando e pintando o kit da cidade.

## Defeitos conhecidos

- A ossada é simples de perto: costelas de poucos lados e crânio liso.
- As lápides de cal têm junta de alvenaria, como se fossem de blocos.
- Os montes de areia sobre os túmulos são lisos e claros demais.
- A gente é a mesma da prévia da cidade, parada e sem ferramenta na mão.
- Faltam da ficha: o cão da caravana e as figueiras. Não há bicho nenhum.
- A duna não anda: a porta fica sempre descoberta.

## Falta

- Andar por toda a prévia e conferir colisão, nome do lugar e lista na tela.
- Som, noite e tempestade de areia.
- Medir FPS no M1 e cortar peças onde passar do limite.
- Pôr no jogo.

## Para abrir

`python3 previas/arredores-aurelia/servidor.py 8893 /tmp/fotos` na raiz e `http://127.0.0.1:8893/previas/arredores-ukhumar/`. W A S D anda, Shift corre, mouse olha, L abre a lista. No console: `await foto('oasis')`, `await custo('oasis')`.
