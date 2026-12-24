/* ---------- V8.16q — O POSTO DA ESTRADA: O LUGAR ----------
   A 660 m da vila, na estrada de Salmoura, entre o altar do Cavaleiro e a Boca da Mata. Aqui só o lugar, a clareira e o fogo.
   O que se vê está em 88y7; quem guarda, em 88y8. No referencial do posto, +z olha para a vila e o fogo fica do lado de -x. */
{
  const I=V8.ilha,O=V8.ladoSul(660,0),yaw=O.yaw+Math.PI,s=Math.sin(yaw),c=Math.cos(yaw),X=O.x,Z=O.z;
  const mundo=(x,z)=>({x:X+x*c+z*s,z:Z-x*s+z*c}),longe=(x,z)=>Math.hypot(x-X,z-Z);
  {const l=I.livre,b=I.bosque;I.livre=(x,z)=>longe(x,z)>9&&l(x,z);I.bosque=(x,z)=>longe(x,z)<10?0:b(x,z);}
  const f=mundo(-3.35,-.95);V8.fogosLonge.push([f.x,groundH(f.x,f.z)+.10,f.z,.5,13,16]);
  V8.posto={X,Z,yaw,mundo,fogo:f};
}
