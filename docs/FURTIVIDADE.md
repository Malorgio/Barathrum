# Furtividade

Pedido de Felipe em 31/12/2026: ser ouvido ou não pelos inimigos, pelos atributos e pela carga. Código em `src/v8/89zzzz-furtividade.js`.

**Sem indicador na tela.** O PR #49 entrou com um olho e um termômetro; no mesmo dia ele pediu o funcionamento sem o ícone, "no feeling, sem indicador facilitando". Olho e termômetro saíram de todas as câmeras. Pouco depois pediu de novo: remover "o indicador de furtivo/notado", sem ícones facilitando. Saíram também a marca de "em luta" do minimapa (uma caveira só para todos), o brilho na borda da tela quando alguém nota e o texto "Ele ouviu você" da criatura da névoa. Em 01/01 saiu também o brilho dos golpes que vêm de fora da vista ([AVISO-DE-GOLPE](AVISO-DE-GOLPE.md)). Não volte a pôr olho, barra, marca ou aviso de furtividade.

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

## Como se percebe, sem indicador

Tudo abaixo já existia: corpo, som e a legenda de som, para quem a deixa ligada. Nada foi criado para substituir o olho.

| Inimigo | Enquanto desconfia | Quando nota |
|---|---|---|
| Ogro | para a ronda, fica em vigia e vira o corpo para o jogador | voz, e tira o mourão do ombro |
| Caçador | nada antes | vira, arma a guarda e faz o gesto de aviso; só luta se for ofendido |
| Criatura da névoa | nada antes | galho ou pata estala, ela para e encara; ronda alguns segundos antes de atacar |
| Urso e javali do vale | nada antes | para, encara, urso se ergue e respira fundo, javali ronca e raspa o chão |
| Lobos | nada antes | seguem de longe antes de cercar |
| Urso Faminto e Javali atroz | nada visível (0,7 s e 0,25 s ouvindo) | voz; o Urso fica em alerta antes de vir |
| Mãe do Charco | nada visível (0,45 s) | desperta, com animação própria |
| Vazio | nada antes | gargarejo e, de longe, o gesto de ouvir (quase 1 s) |
| Esqueleto | nada antes | chocalha os ossos; os outros acordam em até 1,8 s |
| Matilha | nada antes | levanta e rosna |
| Desertor | nada antes | baixa a guarda e a corrente soa |
| Inimigo comum de zona e masmorra | **nada**: demora até 1 s a perceber e não mostra | **sem som nem gesto próprio**: vira e vem |

A música de luta entra quando um inimigo persegue a menos de 30 m. Lobos, urso e javali do vale e criaturas da névoa não têm esse estado: com eles, ela só entra na hora do golpe.

O console de teste continua: `furtivo` mostra a conta e quem está para notar.

## Golpe furtivo

Pedido dele em 31/12. Agachado, o primeiro golpe em quem ainda não notou fere mais. Soma por cima do golpe pelas costas (× 2,25), que já existia.

| Arma | Agilidade 10 | Agilidade 30 | Agilidade 60 |
|---|---|---|---|
| Curta (adaga, punhal, facão) | × 2,0 | × 2,4 | × 2,7 |
| Espada | × 1,6 | × 1,9 | × 2,2 |
| Machado, maça, haste, mangual | × 1,4 | × 1,7 | × 1,9 |
| Arco e besta | × 1,8 | × 2,2 | × 2,4 |
| Funda | × 1,5 | × 1,8 | × 2,0 |

- A vantagem é tirada no começo do golpe. Quem notou há menos de 0,4 s ainda conta.
- Chefe: no máximo × 1,25.
- Vazio, Enforcado caído, fera no posto e cão dormindo já davam dano maior a quem os pegava desprevenidos: vale o maior dos dois, sem multiplicar.
- Não vale contra morador, nem contra mercenário e guarda que param o jogador para falar: esses já o viram.
- Na tela, nada. O golpe soa mais fundo e a câmera treme um pouco. O valor aparece na ficha, em Agilidade.

Medido no jogo, chegando por trás de um Esqueleto de guarda com os outros parados: espada, 21 a 22 agachado contra 6 a 9 de pé (de pé, ele nota antes e se vira).

## Custo

Medido na nuvem, só processador: conta do jogador 0,02 ms, cinco vezes por segundo; cada inimigo 0,0003 ms por quadro; obstáculo no meio 0,04 ms, quatro vezes por segundo e só para quem já alcançaria. Falta medir no M1.

## Em aberto, com Felipe

- O inimigo comum de zona e masmorra nota sem gesto nem som próprio. Dar um sinal a ele é escolha de Felipe.
