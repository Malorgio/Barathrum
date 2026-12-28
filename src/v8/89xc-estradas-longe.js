/* ---------- V8.89xc — AS ESTRADAS VISTAS DE LONGE ----------
   Felipe, 27/12: "texturas vistas de longe e bugs, ruas em zigzag". O chão distante em volta das cinco estradas é desenhado por malhas próprias
   (84 a 84e), que ficaram com a cor antiga; o litoral (84f) já usa a cor da ilha. A emenda das duas virava uma faixa escura em dente de serra.
   Aqui as cinco passam pela mesma pele do litoral (89x, 89xa, 89xb). Dentro das terras antigas a máscara vale zero e nada muda. */
{
  const L=V8.longeCosta;
  for(const n of['longeM','longeNO','longeNE','longeW','longeU']){const m=V8[n];if(!m||!m.parent)continue;const pai=m.parent;L.add(m);pai.add(m);}
}
