/* ---------- V8.16z — A CARNIÇA DA ESTEPE E A CASA QUEIMADA: OS LUGARES ----------
   A carniça, onde dorme a Matilha Pestilenta: 1.850 m da vila, na estrada de Derradeira, 60 m para o lado, em capim aberto.
   A casa queimada, das Bocas de fogo: 2.725 m da vila, na estrada de Aurelia, 34 m para o lado, onde o chão já é seco.
   Aqui só o lugar e a clareira. O que se vê está em 88yq; quem mora, em 88yr. No referencial de cada lugar, +z olha para a estrada. */
{
  const I=V8.ilha,faz=(O,E,r)=>{const X=O.x,Z=O.z,yaw=Math.atan2(E.x-X,E.z-Z),s=Math.sin(yaw),c=Math.cos(yaw),longe=(x,z)=>Math.hypot(x-X,z-Z),l=I.livre,b=I.bosque;I.livre=(x,z)=>longe(x,z)>r&&l(x,z);I.bosque=(x,z)=>longe(x,z)<r+3?0:b(x,z);
    return{X,Z,yaw,mundo:(x,z)=>({x:X+x*c+z*s,z:Z-x*s+z*c}),local:(x,z)=>({x:(x-X)*c-(z-Z)*s,z:(x-X)*s+(z-Z)*c})};};
  const matilha=faz(V8.ladoW(1850,60),V8.ladoW(1850,0),10),fogo=faz(V8.ladoNE(2725,34),V8.ladoNE(2725,0),9);
  fogo.lar=fogo.mundo(.1,-1.35);fogo.tina=fogo.mundo(5.2,3.0);{const f=fogo.mundo(.1,-2.42);V8.fogosLonge.push([f.x,groundH(f.x,f.z)+.12,f.z,.34,10,13]);}
  V8.tocas={matilha,fogo};
}
