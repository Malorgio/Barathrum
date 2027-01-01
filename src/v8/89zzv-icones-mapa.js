/* ---------- V8.89zzv — ÍCONES DO MINIMAPA ----------
   Aprovados por Felipe em 01/01/2027 (folha: previas/minimapa-icones/). Peças entalhadas em osso, sem placa e sem vermelho:
   a peça é cheia, com luz de cima à esquerda; os detalhes são sulcos escuros; um contorno escuro de 2,6 em 24 a solta do chão.
   Oito figuras: banca, masmorra e fogo (os primeiros aprovados), e cidade, estalagem, água (poço), coletável e ameaça.
   Coletável é uma figura só, em cinza, para planta, lenha, minério e peixe. Inimigo não aparece um a um: quem cola
   junta os que andam perto e marca o meio do grupo com a ameaça.
   Cada figura mora numa casa de 24 por 24 e é pintada uma vez por tamanho e guardada; no quadro, só drawImage.
   V8.icMapa.pega(nome,lado) devolve a figura; V8.icMapa.LADO diz o tamanho de cada uma, em u do minimapa. */
{
  const INK='#0e0a07',TOM={osso:['#f1e9d4','#a99c80'],cinza:['#d9d3c6','#8a8477']},CINZA={coletavel:1};
  /* cada figura: [partes cheias], sulcos, [vazios escuros] */
  const G={
 banca:[['M3.4 9.6L5.5 4.8h13l2.1 4.8z','M3.4 9.6c0 1.3 2.9 1.3 2.9 0 0 1.3 2.9 1.3 2.9 0 0 1.3 2.9 1.3 2.9 0 0 1.3 2.9 1.3 2.9 0 0 1.3 2.9 1.3 2.9 0 0 1.3 2.9 1.3 2.9 0z','M4.9 10.6h1.5v10.2H4.9zM17.6 10.6h1.5v10.2h-1.5z','M4.3 14.6h15.4v2.6H4.3z','M7.6 14.5a1.4 1.4 0 0 1 2.8 0zM10.6 14.5a1.4 1.4 0 0 1 2.8 0zM13.6 14.5a1.4 1.4 0 0 1 2.8 0z'],
  'M9 4.8l-.9 4.8M12 4.8v4.8M15 4.8l.9 4.8M4.3 15.9h15.4',[]],
 masmorra:[['M3.6 20.8V11a8.4 8.4 0 0 1 16.8 0v9.8z'],
  'M3.6 15h3.9M16.5 15h3.9M3.6 18h3.9M16.5 18h3.9M4.9 7.3l3 2.2M19.1 7.3l-3 2.2M12 2.6v3.7M8.3 3.6l1.3 3.3M15.7 3.6l-1.3 3.3',
  ['M7.5 20.8v-9.3a4.5 4.5 0 0 1 9 0v9.3h-1.4v-1.6h-6.2v1.6zM9.6 17.7v-1.4h4.8v1.4zM10.5 14.9v-1.2h3v1.2z']],
 fogo:[['M12 2.8c2.5 3.1 4.6 5.1 4.6 8.5a4.6 4.6 0 0 1-9.2 0c0-2.1 1-3.4 2.1-4.5 0 2 1 3.1 2.1 3.1-1-2.4 0-5.2.4-7.1z','M4.8 18l13.9-3.2.6 2.3-13.9 3.2z','M19.2 18L5.3 14.8l-.6 2.3 13.9 3.2z'],
  'M7.6 16.6l.3 1.3M16.4 16.6l-.3 1.3',['M12 9.6c1 1.3 1.9 2.3 1.9 3.6a1.9 1.9 0 0 1-3.8 0c0-1.3.9-2.3 1.9-3.6z']],
 ameaca:[['M3.2 2.8l3 .6 9.9 9.9-2.4 2.4-9.9-9.9z','M20.8 2.8l-3 .6-9.9 9.9 2.4 2.4 9.9-9.9z','M12.4 16.6l4.9-4.9 1.2 1.2-4.9 4.9z','M11.6 16.6l-4.9-4.9-1.2 1.2 4.9 4.9z','M16 17.4l2.4 2.4-1.2 1.2-2.4-2.4z','M8 17.4l-2.4 2.4 1.2 1.2 2.4-2.4z','M18 20.9a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0-2.6 0z','M3.4 20.9a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0-2.6 0z'],
  'M5 4.4l8.2 8.2M19 4.4l-8.2 8.2M16.6 18.4l.9-.9M17.4 19.2l.9-.9M7.4 18.4l-.9-.9M6.6 19.2l-.9-.9',[]],
 cidade:[['M2.6 21V11h4.2v10z','M2 11.1l2.7-5.2 2.7 5.2z','M17.2 21V11h4.2v10z','M16.6 11.1l2.7-5.2 2.7 5.2z','M9.2 21V7.6h5.6V21z','M8.8 7.8V5.4h1.2v1.1h1.1V5.4h1.8v1.1h1.1V5.4h1.2v2.4z','M6.8 21v-6.2h.9v-1h1v1h.5V21z','M14.8 21v-6.2h.5v-1h1v1h.9V21z','M12 1.6l3.4 1.1-3.4 1.1z'],
  'M2.6 15.5h4.2M17.2 15.5h4.2M9.2 12.2h5.6M9.2 16.4h5.6M4.7 5.9V4.3M19.3 5.9V4.3M12 5.4V1.6M6.8 17.8h2.4M14.8 17.8h2.4',
  ['M10.5 21v-3.1a1.5 1.5 0 0 1 3 0V21zM4.2 12.6h1v1.9h-1zM18.8 12.6h1v1.9h-1zM11.5 8.8h1v1.9h-1z']],
 estalagem:[['M4.5 21v-8.8h11V21z','M3 12.6L10 6.2l7 6.4z','M12.6 8.6V4.6h1.9v5.7z','M13 3.5a1.1 1.1 0 1 1 1.9-1.1 1.2 1.2 0 0 1 1.5 1.6z','M15.5 13.1h5.2v.9h-5.2z','M17.4 14.6h3.4v3.6h-3.4z'],
  'M5.6 11.3h8.8M7.3 9.7h5.4M4.5 15.2h11M18 14v.6M20.2 14v.6M18.4 15.5h1.2v1.9h-1.2zM19.6 15.9h.5v1',
  ['M8.6 21v-3.2a1.4 1.4 0 0 1 2.8 0V21zM5.8 16.4h1.8v1.8H5.8zM12.4 16.4h1.8v1.8h-1.8zM9.3 10.3h1.4v1.3H9.3z']],
 agua:[['M4 8.6L12 3.6l8 5z','M5.6 8.4h1.4v6.6H5.6zM17 8.4h1.4v6.6H17z','M6.5 9.8h11v1h-11z','M10.6 11.6h2.8l-.4 2.1h-2z','M3.6 15c0-.8 3.8-1.4 8.4-1.4s8.4.6 8.4 1.4v5.4c0 .9-3.8 1.4-8.4 1.4s-8.4-.5-8.4-1.4z'],
  'M12 10.8v.8M7.2 7.1h9.6M3.6 17.6c2.4.7 14.4.7 16.8 0M7.4 16.6v1.2M12 16.9v1.2M16.6 16.6v1.2M9.6 18.3v3.2M14.4 18.3v3.2M18.4 10.3h1.4v1.6',
  ['M4.6 15.1c0 .5 3.3.9 7.4.9s7.4-.4 7.4-.9c0-.5-3.3-.9-7.4-.9s-7.4.4-7.4.9z']],
 coletavel:[['M6.6 11.2C6.6 5.6 17.4 5.6 17.4 11.2h-1.5C15.9 7.5 8.1 7.5 8.1 11.2z','M9.2 11.2C8.2 8.4 6.4 7.4 4.4 7.6c.4 2.2 2 3.5 4.8 3.6z','M14.6 11.2c.6-3 2.4-4.4 4.8-4.4-.2 2.4-1.9 4-4.8 4.4z','M4.6 12.4h14.8l-1.8 8.2H6.4z','M3.9 11.2h16.2v1.9H3.9z'],
  'M5.2 15.2h13.6M5.8 17.8h12.4M8.4 13.1l.5 7.5M12 13.1v7.5M15.6 13.1l-.5 7.5M8.8 10.9C7.8 9.4 6.6 8.5 5.4 8.2M15 10.9c.8-1.6 2-2.7 3.5-3.2',[]],
};
  const LADO={banca:20,masmorra:21,fogo:20,ameaca:21,cidade:24,estalagem:21,agua:20,coletavel:19};
  const pronto=new Map();
  const pega=(n,lado)=>{const k=n+'|'+lado;let c=pronto.get(k);if(c)return c;if(pronto.size>60)pronto.clear();const F=G[n];if(!F)return null;
    c=document.createElement('canvas');c.width=c.height=lado;const g=c.getContext('2d'),s=lado/23;g.setTransform(s,0,0,s,-.5*s,-.5*s);g.lineJoin=g.lineCap='round';
    const[P,S,V]=F,[c1,c2]=TOM[CINZA[n]?'cinza':'osso'],q=g.createLinearGradient(.5,.5,23.5,23.5);q.addColorStop(0,c1);q.addColorStop(1,c2);
    const L=P.map(d=>new Path2D(d));g.strokeStyle=INK;g.lineWidth=2.6;for(const p of L)g.stroke(p);g.fillStyle=q;for(const p of L)g.fill(p);
    g.globalAlpha=.78;g.lineWidth=1;g.stroke(new Path2D(S));g.globalAlpha=.9;g.fillStyle=INK;for(const d of V)g.fill(new Path2D(d));
    pronto.set(k,c);return c;};
  V8.icMapa={pega,LADO,nomes:Object.keys(G)};
}
