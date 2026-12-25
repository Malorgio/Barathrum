/* ---------- V8.16x — O ABRIGO DOS CAVALOS: O LUGAR ----------
   A 640 m da vila, na estrada de Ukhumar. Aqui só o lugar, a clareira e o chão batido. O que se vê está em 88yl; quem monta, em 89zl.
   No referencial do abrigo, +z olha para a estrada.
   DESLIGADO no jogo normal: só existe com ?cavalo no endereço, até Felipe aprovar. */
if(new URLSearchParams(location.search).has('cavalo')){
  const I=V8.ilha,X=620,Z=376,E=V8.ladoU(640,0),yaw=Math.atan2(E.x-X,E.z-Z),s=Math.sin(yaw),c=Math.cos(yaw),longe=(x,z)=>Math.hypot(x-X,z-Z);
  const mundo=(x,z)=>({x:X+x*c+z*s,z:Z-x*s+z*c});
  /* chão batido e plano, sem chegar à estrada */
  const y0=groundH(X,Z),_g=groundH;groundH=function(x,z){const h=_g(x,z),dx=x-X,dz=z-Z;if(dx>11||dx<-11||dz>11||dz<-11)return h;const d=Math.hypot(dx,dz),k=V8.ss(10.6,7.4,d);return k>0?h+(y0-h)*k:h;};
  {const l=I.livre,b=I.bosque;I.livre=(x,z)=>longe(x,z)>12&&l(x,z);I.bosque=(x,z)=>longe(x,z)<14?0:b(x,z);}
  V8.abrigoCavalos={X,Z,yaw,mundo,/* baias: x, z; o cavalo olha para a manjedoura */BAIAS:{aldeia:[-2.95,-2.15],viagem:[-1.0,-2.15],carga:[1.0,-2.15],guerra:[2.95,-2.15]},local:(x,z)=>({x:(x-X)*c-(z-Z)*s,z:(x-X)*s+(z-Z)*c})};
}
