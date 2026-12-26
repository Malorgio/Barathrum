/* ---------- V8.16zc — A ÁRVORE DOS ENFORCADOS E A MARGEM DOS AFOGADOS: OS LUGARES ----------
   Aqui só o lugar e a clareira. A árvore está em 88yw; quem mora, em 88yx.
   Árvore: a origem é o meio da estrada, embaixo do galho; +x aponta para o tronco. Margem: a origem é a beira da água; +z olha para a terra. */
{
  const I=V8.ilha,faz=(X,Z,yaw,r)=>{const s=Math.sin(yaw),c=Math.cos(yaw),l=I.livre;I.livre=(x,z)=>Math.hypot(x-X,z-Z)>r&&l(x,z);
    return{X,Z,yaw,mundo:(x,z)=>({x:X+x*c+z*s,z:Z-x*s+z*c}),local:(x,z)=>({x:(x-X)*c-(z-Z)*s,z:(x-X)*s+(z-Z)*c})};};
  /* do ponto fora da estrada até o meio dela: o tronco fica do lado de onde se partiu */
  const meio=(x,z)=>{let m=1e9,a=0,r=0;for(let g=0;g<6.28;g+=.1)for(let d=1;d<12;d+=.5){const q=I.trilha(x+Math.sin(g)*d,z+Math.cos(g)*d)[0];if(q<m-.05){m=q;a=g;r=d;}}return{x:x+Math.sin(a)*r,z:z+Math.cos(a)*r,yaw:Math.atan2(Math.cos(a),-Math.sin(a))};};
  const q=meio(-3550,-60);V8.lugarM={arvore:faz(q.x,q.z,q.yaw,7)};
  if(V8.lagoa2)V8.lugarM.margem=faz(-3576,604,-2.76,7);
}
