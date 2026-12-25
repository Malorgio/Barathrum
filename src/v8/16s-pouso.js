/* ---------- V8.16s — O POUSO DOS MERCENÁRIOS: O LUGAR ----------
   A 1.800 m da vila, na estrada de Aurelia, onde o vale abre. Aqui só o lugar, a clareira e o fogo. O que se vê está em 88yf; quem espera, em 88yg.
   No referencial do pouso, +z olha para a vila; o mural e o fogo ficam do lado de -x.
   DESLIGADO no jogo normal: só existe com ?mercenarios no endereço, até Felipe aprovar a luta. Para ligar de vez, tirar a condição abaixo. */
if(new URLSearchParams(location.search).has('mercenarios')){
  const I=V8.ilha,O=V8.ladoNE(1800,0),yaw=O.yaw+Math.PI,s=Math.sin(yaw),c=Math.cos(yaw),X=O.x,Z=O.z;
  const mundo=(x,z)=>({x:X+x*c+z*s,z:Z-x*s+z*c}),longe=(x,z)=>Math.hypot(x-X,z-Z);
  {const l=I.livre,b=I.bosque;I.livre=(x,z)=>longe(x,z)>10&&l(x,z);I.bosque=(x,z)=>longe(x,z)<11?0:b(x,z);}
  const f=mundo(-4.1,2.3);V8.fogosLonge.push([f.x,groundH(f.x,f.z)+.10,f.z,.5,13,16]);
  V8.pouso={X,Z,yaw,mundo,fogo:f,local:(x,z)=>({x:(x-X)*c-(z-Z)*s,z:(x-X)*s+(z-Z)*c})};
}
