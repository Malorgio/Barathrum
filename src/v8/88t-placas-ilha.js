/* ---------- V8.88t — AS PLACAS DAS ESTRADAS NOVAS ----------
   Uma em cada ponta de estrada ou trilha: à frente, aonde ela leva; atrás, de onde se vem. */
{
  const I=V8.ilha,hyp=Math.hypot,velhas=[V8.sul,V8.noroeste,V8.nordeste,V8.oeste,V8.sudeste];
  const dV=(x,z)=>{let m=1e9;for(const R of velhas){const b=R.box;if(b&&(x<b[0]||z<b[1]||x>b[2]||z>b[3]))continue;m=Math.min(m,R.em(x,z)[0]);}return m;};
  /* trilha, [na ponta do começo: frente, trás], [na ponta do fim: frente, trás] (frente = para dentro da trilha) */
  const L=[['Ferrugal a Derradeira',['Derradeira','Ferrugal'],['Ferrugal','Derradeira']],
    ['Derradeira a Salmoura, pelo brejo',['Salmoura','Derradeira'],['Derradeira','Salmoura']],
    ['Aurelia a Ukhumar',['Ukhumar','Aurelia'],['Aurelia','Ukhumar']],['Salmoura a Ukhumar',['Ukhumar','Salmoura'],['Salmoura','Ukhumar']],
    ['trilha do gelo',['Trilha do Gelo',null],['Trilha do Gelo',null]],['trilha da baía de seixo',['Baía de Seixo',null],null],
    ['trilha do farol',['O Farol','Ukhumar'],null],['estrada da ponte',['Ponte da Caldeira',null],null],['subida da caldeira',['A Caldeira','A Ponte'],null]];
  for(const[n,a,b]of L){const T=I.TRI.find(t=>t.nome===n);if(!T){console.warn('placa sem trilha',n);continue;}
    [[a,0,1],[b,T.n-1,-1]].forEach(([q,i0,s])=>{if(!q)return;const k=i0+s*2,x=T.X[k],z=T.Z[k],dx=T.X[k+s*2]-x,dz=T.Z[k+s*2]-z,l=hyp(dx,dz),ux=dx/l,uz=dz/l;let m=1e9,P=null;
      for(const d of[3.6,-3.6,4.6,-4.6]){const X=x-uz*d,Z=z+ux*d,e=Math.abs(groundH(X,Z)-groundH(x,z))+(dV(X,Z)<3.2?50:0)+Math.abs(d)*.05;if(e<m){m=e;P=[X,Z];}}
      const pr=[{nome:q[0],para:[ux,uz]}];if(q[1])pr.push({nome:q[1],para:[-ux,-uz]});V8.placa(P[0],P[1],pr,{ry:Math.atan2(ux,uz)});});}
}
