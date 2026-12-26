/* ---------- V8.16zb — O COVIL DO URSO E O ROÇADO DO JAVALI: OS LUGARES ----------
   Fora da estrada: quem chega viu antes a árvore partida ou a cerca no chão.
   Aqui só o lugar e a clareira. O que se vê está em 88yt; quem mora, em 88yu. No referencial de cada lugar, +z olha para a trilha. */
{
  const I=V8.ilha,faz=(X,Z,yaw,r)=>{const s=Math.sin(yaw),c=Math.cos(yaw),longe=(x,z)=>Math.hypot(x-X,z-Z),l=I.livre;I.livre=(x,z)=>longe(x,z)>r&&l(x,z);
    return{X,Z,yaw,mundo:(x,z)=>({x:X+x*c+z*s,z:Z-x*s+z*c}),local:(x,z)=>({x:(x-X)*c-(z-Z)*s,z:(x-X)*s+(z-Z)*c})};},
    /* de que lado fica a trilha */rumo=(x,z)=>{let m=1e9,g=0;for(let a=0;a<6.28;a+=.2){const d=I.trilha(x+Math.sin(a)*28,z+Math.cos(a)*28)[0];if(d<m){m=d;g=a;}}return g;};
  const poe=(x,z,r)=>faz(x,z,rumo(x,z),r);
  V8.tocaF={urso:poe(-3936,-34,10),javali:poe(-4200,420,11)};
}
