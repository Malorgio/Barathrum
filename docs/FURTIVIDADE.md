# Furtividade: o olho e o termômetro

Pedido de Felipe em 31/12/2026: um termômetro que diga se os inimigos ouvem ou não, pelos atributos e pela carga, com um olho na mira. Código em `src/v8/89zzzz-furtividade.js`. Desenho escolhido por ele em 31/12: **Arco, em tons de osso** (de três versões: Limpo, Arco e Entalhado). Fotos em `previas/furtividade/`.

## Em palavras simples

Todo passo faz um barulho. Quanto mais barulho, de mais longe um inimigo ouve. Agachar, ser ágil, andar leve e pisar em chão macio diminuem; correr, metal, mochila cheia e pedra aumentam. Quem está virado para o jogador também **vê**, e agachar encurta essa vista. Morro, casa e pedra grande no meio tapam a vista, mas não o som.

## O barulho

`passo ouvido = velocidade × postura × atributo × mochila × peso vestido × roupa × chão × chuva`

A velocidade é a do ritmo antigo (andar 3,05, correr 6,4 m/s), a que mede barulho desde 28/12. Agachado, o corpo anda a 1,6 m/s.

| Conta | Valor |
|---|---|
| Postura | de pé 1; agachado 0,40 |
| Atributo | `1 − 1,8% × (nota − 10)`, entre 0,40 e 1,08. Nota = (2 × Agilidade + Percepção) ÷ 3, em valor efetivo: a mesma proporção da perícia Furtividade, a de arrombar porta |
| Mochila | `0,9 + 0,4 × carga ÷ limite`, até 1,5 |
| Peso vestido | leve 1; média 1,1; pesada 1,25 |
| Roupa (o "Barulho" da ficha do item) | calada 0,85; pano e couro 1; metal que bate 1,2; acorda a rua 1,4. Botas de mateiro × 0,82 |
| Chão | o `noise` que cada terreno já tinha: neve funda 0,8, terra 1, tábua 1,15 a 1,35, pedra 1,25 a 1,4, charco 1,3 a 1,5 |
| Chuva | até −30% |

Metros em que um Vazio, de ouvido comum, escuta cada um em terra batida:

| Personagem | Agachado | Andando | Correndo |
|---|---|---|---|
| Ladrão no nível 1 | 2,0 | 7,0 | 13 |
| Guerreiro no nível 1 | 2,2 | 7,6 | 14 |
| Cavaleiro no nível 1 (malha) | 2,9 | 9,2 | 14 |
| Ladrão, Agilidade 30 e Percepção 20 | 1,5 | 5,7 | 10 |
| Ladrão, Agilidade 60 e Percepção 40 | 0,9 | 4,1 | 6,9 |
| Cavaleiro de placa | 4,2 | 14 | 14 |
| Cavaleiro de placa, mochila estourada | 5,1 | 14 | 14 |

## A vista

Agachado 0,55; mato alto e plantação 0,5; capa de névoa 0,88; armadura de caçador e de vigília 0,85. Só vale para quem está virado para o jogador. O pedido fala em ser ouvido, mas sem isto agachar não servia contra Esqueleto, Vazio, Ogro e desertor: eles viam o agachado de tão longe quanto o de pé.

## Quanto cada um alcança

Metros, personagem comum em terra batida, medidos no jogo com a função de cada luta. "De frente / de costas" para o inimigo. "Antes" é a conta da versão anterior.

| Inimigo | Agachado | Andando | Correndo | Antes: agachado, andando, correndo |
|---|---|---|---|---|
| Vazio | 3,8 / 2,5 | 8 / 8,5 | 14 / 14 | 7 / 4,8 · 14 · 14 |
| Esqueleto de guarda | 5,5 / 2,8 | 10 / 7 | 10 / 9,5 | 10 / 5,4 · 10 / 8,3 · 10 / 8,3 |
| Matilha | 3,3 | 7,8 | 9,8 | 3,3 · 9,1 · 9,1 |
| Urso Faminto, contra o vento | 3,3 | 11 | 20,5 | 3,2 · 21 · 27 |
| Javali atroz | 7,5 | 13,8 | 13,8 | 7,6 · 13,8 · 13,8 |

O Urso a favor do vento sente o cheiro a uns 15 m, e passo leve não engana o faro. Ogro, Caçador, Mãe do Charco, desertor, Enforcado caído e a criatura da névoa usam a mesma conta com os números deles.

**Não mudam com barulho**, porque o encontro deles é outro: Conta-Olhos e O Que Puxa (sabem de quem olha para eles), assassinos de emboscada, mercenários e guardas de posto (falam antes), Afogados, fantasmas, Cavaleiro Errante, Preso, dragões e chefes.

## O que estava desligado

Em 28/12, `V8.faro` passou a responder por nome de espécie, e quem perguntava por alcance em metros recebia 1. Desde então lobo, urso e javali do vale, cervo, coelho, Condenado, Enterrado e Cão da névoa só notavam o jogador a um metro, e agachar, botas de mateiro, capa de névoa e o "Barulho" da roupa não valiam para nenhum deles. Tudo isso voltou a valer. **Efeito no equilíbrio: esses bichos voltam a notar de longe** (o lobo, a uns 12 m agachado, 27 m andando e 34 m correndo).

Também em 28/12 o passo ficou mais rápido (6,4 m/s) e as lutas continuaram a ouvir a velocidade nova: andar soava igual a correr. Agora andar soa como andar.

## O olho e o termômetro

- **Olho**, no meio do arco: fechado, uma linha, ninguém está perto de notar. Abre à medida que o mais próximo de notar chega lá. Quase: o osso clareia. Notaram: o branco do olho se enche de osso e a íris fica escura.
- **Termômetro**: o barulho de agora sobe pelo arco em volta do olho. O dente claro é o ponto em que o inimigo mais perto de ouvir ouviria: antes dele, não ouve; passou, ouve, e o arco engrossa e clareia.
- **Cor**: só osso (`--o1` #a0967f, `--o2` #e3d9c2, `--o3` #fbf6e8). Nenhum aviso em laranja ou vermelho: o estado se lê pela forma e pelo brilho.
- **Quando aparece**: agachado. De pé, só quando alguém está para notar. Notado e de pé, o olho abre, fica um segundo e meio e sai da frente da luta.
- **Onde**: por fora, logo acima da cabeça; em primeira pessoa e mirando, em volta da mira.
- Console: `furtivo` mostra a conta e quem está para notar; `furtivo so-agachado`, `sempre` ou `nao` muda quando aparece.

## Custo

Medido na nuvem, só processador: conta do jogador 0,02 ms, cinco vezes por segundo; cada inimigo 0,0003 ms por quadro; obstáculo no meio 0,04 ms, quatro vezes por segundo e só para quem já alcançaria; tela 0,001 ms, doze vezes por segundo. Falta medir no M1.

## Em aberto, com Felipe

- Golpe furtivo (dano extra em quem não notou): **não foi feito**, porque muda o equilíbrio e ele não pediu. Matilha dormindo e feras no posto já levam dano maior, como antes.
