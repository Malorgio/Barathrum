/* ---------- V8.88t — AS PLACAS DAS ESTRADAS NOVAS ----------
   Uma em cada ponta de estrada ou trilha: à frente, aonde ela leva; atrás, de onde se vem. */
{
  const I=V8.ilha,hyp=Math.hypot,velhas=[V8.sul,V8.noroeste,V8.nordeste,V8.oeste,V8.sudeste];
  const dV=(x,z)=>{let m=1e9;for(const R of velhas){const b=R.box;if(b&&(x<b[0]||z<b[1]||x>b[2]||z>b[3]))continue;m=Math.min(m,R.em(x,z)[0]);}return m;};
  /* trilha, [na ponta do começo: frente, trás], [na ponta do fim: frente, trás] (frente = para dentro da trilha) */
  const L=[['Ferrugal a Derradeira',['Derradeira','Ferrugal'],['Ferrugal','Derradeira']],
    ['Derradeira a Salmoura, pelo brejo',['Salmoura','Derradeira'],['Derradeira','Salmoura']],
    ['Aurelia a Ukhumar',['Ukhumar','Aurelia'],['Aurelia','Ukhumar']],['Aurelia a Hrafnvik',['Aurelia','Hrafnvik'],['Hrafnvik','Aurelia']],['Salmoura a Ukhumar',['Ukhumar','Salmoura'],['Salmoura','Ukhumar']],
    ['trilha do gelo',['Trilha do Gelo',null],['Trilha do Gelo',null]],['trilha da baía de seixo',['Baía de Seixo',null],null],
    ['trilha do farol',['O Farol','Ukhumar'],null],['estrada da ponte',['Ponte da Caldeira',null],null],['subida da caldeira',['A Caldeira','A Ponte'],null]];
  for(const[n,a,b]of L){const T=I.TRI.find(t=>t.nome===n);if(!T){console.warn('placa sem trilha',n);continue;}
    [[a,0,1],[b,T.n-1,-1]].forEach(([q,i0,s])=>{if(!q)return;const k=i0+s*2,x=T.X[k],z=T.Z[k],dx=T.X[k+s*2]-x,dz=T.Z[k+s*2]-z,l=hyp(dx,dz),ux=dx/l,uz=dz/l;let m=1e9,P=null;
      for(const d of[3.6,-3.6,4.6,-4.6]){const X=x-uz*d,Z=z+ux*d,e=Math.abs(groundH(X,Z)-groundH(x,z))+(dV(X,Z)<3.2?50:0)+Math.abs(d)*.05;if(e<m){m=e;P=[X,Z];}}
      const pr=[{nome:q[0],para:[ux,uz]}];if(q[1])pr.push({nome:q[1],para:[-ux,-uz]});V8.placa(P[0],P[1],pr,{ry:Math.atan2(ux,uz)});});}
  /* a Vila do Nevoeiro: nas duas entradas, na boca da Descida do Ferro e no pé da ladeira do mosteiro */
  const N=V8.nevoeiro;if(N&&N.P){const Q=N.P,[ox,,oz]=N.O,ruas=[Q.ESTRADA,Q.FERRO,Q.LADEIRA],V='Vila do Nevoeiro',norm=(a,b)=>{const l=hyp(b[0]-a[0],b[1]-a[1])||1;return[(b[0]-a[0])/l,(b[1]-a[1])/l];};
    const poe=(x,z,br)=>{let m=1e9,P=null;for(let a=0;a<16;a++)for(const d of[3.4,4.2,5,6]){const X=x+Math.sin(a*.3927)*d,Z=z+Math.cos(a*.3927)*d,r=Math.min(...ruas.map(l=>Q.dLinha(l,X,Z)[0]));if(r<3||N.casa(X,Z,1.4)||(N.arv||[]).some(t=>hyp(t[0]-X,t[1]-Z)<2))continue;const e=d+Math.abs(groundH(X+ox,Z+oz)-groundH(x+ox,z+oz));if(e<m){m=e;P=[X,Z];}}
      if(!P)return console.warn('placa sem lugar',br[0].nome);V8.placa(P[0]+ox,P[1]+oz,br,{ry:Math.atan2(br[0].para[0],br[0].para[1])});};
    const E=Q.ESTRADA,o=norm(E[0],E[2]),f=norm(E[E.length-1],E[E.length-3]);
    poe(E[1][0],E[1][1],[{nome:V,para:o},{nome:'Aldermere',para:[-o[0],-o[1]]}]);
    poe(E[E.length-3][0],E[E.length-3][1],[{nome:V,para:f},{nome:'Derradeira',para:[-f[0],-f[1]]},{nome:'Salmoura',para:[.2,.98]}]);
    poe(-57,-15,[{nome:'Ferrugal',para:norm([-57,-15],[-60,-70])},{nome:'Derradeira',para:[-.92,.39]},{nome:'Aldermere',para:[.88,-.48]}]);
    poe(12,16,[{nome:'Mosteiro',para:norm([6,-2],[18.5,40])}]);}
}
