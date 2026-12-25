/* ---------- V8.16y — O CEMITÉRIO DE ESTRADA: O LUGAR ----------
   A 1.340 m da vila, na estrada de Derradeira, 24 m para o lado, em chão quase plano. Aqui só o lugar, a clareira e o fogo.
   O que se vê está em 88yn; quem não ficou enterrado, em 88yo. No referencial do cemitério, +z olha para a estrada. */
{
  const I=V8.ilha,O=V8.ladoW(1340,24),E=V8.ladoW(1340,0),X=O.x,Z=O.z,yaw=Math.atan2(E.x-X,E.z-Z),s=Math.sin(yaw),c=Math.cos(yaw),longe=(x,z)=>Math.hypot(x-X,z-Z);
  const mundo=(x,z)=>({x:X+x*c+z*s,z:Z-x*s+z*c});
  {const l=I.livre,b=I.bosque;I.livre=(x,z)=>longe(x,z)>11&&l(x,z);I.bosque=(x,z)=>longe(x,z)<13?0:b(x,z);}
  const f=mundo(2.9,-2.2);V8.fogosLonge.push([f.x,groundH(f.x,f.z)+.10,f.z,.38,10,13]);
  V8.cemiterio={X,Z,yaw,mundo,fogo:f,local:(x,z)=>({x:(x-X)*c-(z-Z)*s,z:(x-X)*s+(z-Z)*c})};
}
