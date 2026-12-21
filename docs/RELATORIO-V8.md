# Relatório da V8

20/12/2026. Situação do jogo ao fim desta rodada de trabalho. A lista marcável do que falta está em `PENDENCIAS.md`; os detalhes de cada frente, nos outros arquivos de `docs/`.

## Onde está

- **GitHub:** a V8 está na `main` e na branch `v8/corpo-luz-territorio`, que apontam para o mesmo commit. Cada etapa testada foi enviada.
- **App do Mac:** `/Applications/Barathrum.app` está com o jogo atual, os 80 sons e o ícone novo, assinado e conferido depois de cada etapa. O app anterior está na Lixeira, com o nome "Barathrum antes da V8".
- **Saves:** continuam valendo. Cada sistema novo guarda o seu estado no mesmo save, e cada um foi testado salvando, recarregando e conferindo.

## O que a V8 entregou

| Frente | Estado | Onde ler |
|---|---:|---|
| Corpo, luz, território, névoa, inventário, comandos e HUD | feito | `README.md`, `INTERFACE.md` |
| Abertura jogável: afogamento, lagoa, píer e estrada | feito | `ABERTURA.md` |
| Bestiário com corpo contínuo e comportamento | feito (ogros e dragão ainda no modelo antigo) | `BESTIARIO.md` |
| Gente com nome, memória, rotina e laços | feito | `ELENCO.md`, `COMPORTAMENTO.md` |
| Vila nova: praça, 30 casas, seis portões | feito; a casa da viúva e 15 casas novas por dentro | `CIDADES.md` |
| Salmoura, a cidade de palafitas | 98% | `CIDADES.md` |
| Som audível, com mesa de saída e limitador | feito | `FOGO-SOM-BIOMAS-SPAWN.md` |
| Botânica | 50% (fases 1 a 5 de 10) | `BOTANICA.md` |
| Outras quatro cidades | 0% | `CIDADES.md`, `MAPA-COLOSSAL.md` |
| Interface fiel a Demon's Souls | parcial: HUD, morte, fogueira e painéis | `INTERFACE.md` |
| Paleta de cor | bíblia escrita, não aplicada | `COR.md` |
| Modelagem e polígonos | auditoria feita, troca por fazer | `POLIGONOS.md` |
| Águas | pedido registrado, não começado | `AGUAS.md` |
| Céus | pedido registrado, não começado | `CEUS.md` |

### Salmoura, em detalhe

- Cidade inteira por fora: palafitas, praça na água, farol, capela e barcos.
- Doze moradores com rotina de dia e de noite, quatro bancas com preço próprio e os preços anotados no diário.
- Barco de travessia até a lagoa: 30 cobres e 5 horas.
- Capela dos afogados por dentro, com a escolha da tábua sem nome.
- As dezesseis casas por dentro, maiores que antes (planta +35%, pé-direito +25%).
- Duas crianças, Lino e Marisa, com casa, rotina e segredo.
- Corrigido: o corpo andava 67 cm acima das tábuas.

### Botânica, em detalhe

- Doze espécies no chão, com modelo próprio, lugar, estação e hora.
- Colheita com pausa e cansaço; correndo, a planta se perde. A mancha rebrota em dias.
- Cada espécie é mercadoria, com peso, preço, frescor e ícone.
- Herbário no bestiário: forma, depois nome, depois efeito e perigo. Quitéria, Iria e Ymra ensinam com a planta na mão; até lá, as venenosas passam pelas irmãs.
- Faltam os preparos, os efeitos com toxicidade e o veneno com testemunha.

## Desempenho no MacBook Air M1

Medido na janela de teste, em 1600x956, com o jogo rodando de verdade. Os números variam bastante de uma medição para outra na mesma máquina.

| Lugar | FPS médio | 1% mais baixos |
|---|---:|---:|
| Campos do sul, 11h | 60 | 55,9 |
| Bosque morto, 11h | 60 | 55,9 |
| Casas de Salmoura por dentro | 58 a 60 | 40 a 57 |
| Capela de Salmoura por dentro | 33 a 36 | — |
| Praça de Salmoura, 10h | 42 a 56 | 24 a 47 |
| Praça da vila, 11h | 31 a 39 | 28 a 34 |

A meta de 30 FPS sustentados é cumprida na média em todos os lugares medidos. Na praça da vila e nas ruas de Salmoura, os momentos mais baixos às vezes caem abaixo de 30. A sessão longa com a máquina quente não foi medida.

## Limitações honestas

- **Não testado:** controle (gamepad), toque e a travessia completa entre cidades.
- **Modelos simples:** as plantas e parte dos móveis são de poucas partes; os ogros e o dragão ainda usam o modelo antigo.
- **Rotina:** alguns moradores da vila ainda travam ou reaparecem num dia inteiro (23 casos na última medição).
- **Cidades:** Ferrugal, Sete Selos, Derradeira e Ukhumar ainda não existem no chão.
- **Segredos:** `ELENCO.md` e `MAPA-COLOSSAL.md` contam segredos da história e estão públicos no repositório.

## Créditos e licenças

Todos os sons e texturas são CC0 ou de licença confirmada, com autoria em `CREDITOS.md`. Pontos que pedem atenção:

- **Vivid Morrowind Repaint**, pintado por Max Shawabkeh: o jogo usa só a `tx_rm_grayrock_01`, que tem uso livre, com crédito. As texturas marcadas "Unknown" (uso não comercial) e a "Bethesda Original" não foram usadas.
- **Roads to Heaven**, do mesmo autor: uso livre, crédito bem-vindo. Nenhuma textura dele está no jogo hoje.
- **Ícone do app:** gerado por IA e fornecido por quem dirige o projeto. A ferramenta não foi informada, e os termos de uso dela valem para o ícone.
- Nada foi copiado de outros jogos. As referências (Demon's Souls, Morrowind, The Witcher 3, Diablo IV) orientam o tratamento, não o conteúdo.

## Próximos passos, pela ordem da fila

1. Botânica, fase 6: os preparos (secar, ferver, moer, misturar).
2. Ferrugal e as outras cidades.
3. Vila da Neblina: as casas antigas que ainda entram por tela de outra zona.
4. O resto da interface: ícones, criação de personagem, mochila, mapa e diálogo.
5. Águas e céus, cada um em dez fases, começando pela auditoria.
6. Gente e economia (fases 8 e 9), cor e auditorias finais.
