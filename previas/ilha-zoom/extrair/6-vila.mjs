import fs from 'fs';const P=await import(process.argv[2]+'/planta.js');const r=a=>Math.round(a*10)/10,O=P.ORIGEM,w=p=>[r(p[0]+O[0]),r(p[1]+O[2])];
const ret=q=>{const[a0,a1,b0,b1]=q;return[[a0,b0],[a1,b0],[a1,b1],[a0,b1]].map(p=>w(P.doM(...p)));},I=P.IGREJA;
const casas=[...P.CASAS,P.MERCADO].map(c=>P.cantos(c.c,c.w,c.d,c.g).map(w)),circ=(a,b,R)=>Array.from({length:16},(_,i)=>w(P.doM(a+Math.cos(i*Math.PI/8)*R,b+Math.sin(i*Math.PI/8)*R)));
const most=[ret([I.a0,I.a1+8,-I.lado*.98,I.lado]),ret([3,10.5,-I.trans,I.trans]),circ(I.a1+8,0,I.abs),...P.ALAS.map(a=>ret(a.r)),circ(...P.BIBLIOTECA.c,P.BIBLIOTECA.raio),...P.SOLTOS.map(s=>P.cantos(s.c||P.doM(...s.m),s.w,s.d,s.g).map(w))];
const CL=P.CLAUSTRO.r;fs.writeFileSync(process.argv[3],JSON.stringify({casas,most,patio:ret([CL[0]+4,CL[1]-4,CL[2]+4,CL[3]-4]),cerca:P.CERCA.map(w),largo:P.LARGO.map(w),ferro:P.FERRO.map(w),ladeira:P.LADEIRA.map(w)}));
