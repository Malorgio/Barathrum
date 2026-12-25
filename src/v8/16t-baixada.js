/* ---------- V8.16t — A BAIXADA DO QUE ANDA NA NÉVOA: O LUGAR ----------
   Fundo de vale a 970 m de Aldermere, a 72 m da estrada de Ferrugal, com o terreno em volta 14 m mais alto: a névoa assenta ali e não sai.
   Aqui só o lugar e a clareira. O que se vê está em 88yi; quem anda nela, em 88yj.
   DESLIGADO no jogo normal: só existe com ?nevoa no endereço, até Felipe aprovar a luta. Para ligar de vez, tirar a condição abaixo. */
if(new URLSearchParams(location.search).has('nevoa')){
  const I=V8.ilha,X=-600,Z=-760,E=V8.ladoNO(1350,0),yaw=Math.atan2(E.x-X,E.z-Z),s=Math.sin(yaw),c=Math.cos(yaw),longe=(x,z)=>Math.hypot(x-X,z-Z);
  /* no referencial da baixada, +z olha para a estrada */
  const mundo=(x,z)=>({x:X+x*c+z*s,z:Z-x*s+z*c});
  {const l=I.livre,b=I.bosque;I.livre=(x,z)=>longe(x,z)>19&&l(x,z);I.bosque=(x,z)=>longe(x,z)<21?0:b(x,z);}
  V8.baixada={X,Z,yaw,mundo,R:17,local:(x,z)=>({x:(x-X)*c-(z-Z)*s,z:(x-X)*s+(z-Z)*c})};
}
