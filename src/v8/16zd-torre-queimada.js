/* ---------- V8.16zd — A TORRE QUEIMADA: O LUGAR DO CARMESIM ----------
   Um alto aberto, longe de vila e de estrada movimentada. Uma torre redonda aberta ao meio pelo fogo, no fundo; à frente dela, o terreiro onde ele pousa.
   Aqui só o chão, a clareira e a queimada. O que se vê está em 88zb; quem mora, em 88zc. No referencial do lugar, +z olha para quem chega pela trilha. */
{
  const {ss,mix,noise}=V8,H=Math.hypot,I=V8.ilha,X=-4010,Z=-2400,R0=33,R1=62,g0=groundH;
  /* o alto é quase plano: aqui fica plano de vez, para um corpo de 26 m */
  let A=0;for(let k=0;k<24;k++)for(const r of[0,12,24])A+=g0(X+Math.cos(k*.2618)*r,Z+Math.sin(k*.2618)*r)/72;
  groundH=(x,z)=>{const d=H(x-X,z-Z);if(d>R1)return g0(x,z);const p=A+.16*(noise(x*.35,z*.35)-.5)+.5*(noise(x*.06+3,z*.06)-.5);return mix(p,g0(x,z),ss(R0,R1,d));};
  let yaw=0;{let m=1e9;for(let a=0;a<6.28;a+=.2){const d=I.trilha(X+Math.sin(a)*60,Z+Math.cos(a)*60)[0];if(d<m){m=d;yaw=a;}}}
  const s=Math.sin(yaw),c=Math.cos(yaw),longe=(x,z)=>H(x-X,z-Z);
  {const l=I.livre,b=I.bosque,p=I.pele;I.livre=(x,z)=>longe(x,z)>46&&l(x,z);I.bosque=(x,z)=>{const d=longe(x,z);return d<44?0:b(x,z)*ss(44,60,d);};
   I.pele=(Q,x,z)=>{const r=p(Q,x,z)||Q,d=longe(x,z);if(d<60){const k=ss(56,34,d+(noise(x*.11,z*.11)-.5)*22);r.g*=1-k;r.t=mix(r.t,.95,k);}return r;};}
  /* a torre fica 27 m atrás do meio do terreiro */
  V8.torreQ={X,Z,yaw,A,TZ:-21,mundo:(x,z)=>({x:X+x*c+z*s,z:Z-x*s+z*c}),local:(x,z)=>({x:(x-X)*c-(z-Z)*s,z:(x-X)*s+(z-Z)*c})};
}
