/* ---------- RÉGUA DOS INIMIGOS ----------
   O protagonista e a gente do jogo são maiores que os corpos das prévias. Um número só leva todo inimigo à altura deles: corpo, arma, passada,
   raio do corpo e as distâncias em que cada um decide. Quem luta conta a distância nesta régua (dist() já vem dividida por ela). */
V8.REGUA=1.15;
/* ---------- PRESSA DE QUEM CORRE ----------
   Em 28/12 o jogador passou a correr a 8,4 m/s (eram 6,4), e quem o persegue ficou com o passo antigo: o cão trotava a metade da velocidade
   de quem só andava, e lia como câmera lenta. Um número só devolve a proporção de antes a quem corre (matilha, bocas de fogo, urso, javali,
   assassinos, mercenários, caçador, lobo). Vale para o chão andado e para o relógio do movimento juntos, senão o pé escorrega.
   Golpe, aviso, passo de ronda e quem é lento de propósito ficam como estavam. */
V8.PRESSA=8.4/6.4;
