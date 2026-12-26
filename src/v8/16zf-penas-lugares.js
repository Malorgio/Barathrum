/* ---------- V8.16zf — BEIRA DE ESTRADA, CAMPO VELHO E CRUZEIRO: OS LUGARES DOS FANTASMAS ----------
   Três pontos da estrada do oeste onde alguém morreu e não saiu: Memória espera na estrada, Eco repete a batalha, Remorso arrasta a lápide.
   Aqui só a clareira. As peças estão em 88zj; quem pena, em 88zk. No referencial do lugar, +z olha para a estrada. */
{
  const {ss,noise}=V8,H=Math.hypot,I=V8.ilha,g0=groundH;
  /* perto de onde, raio limpo, distância da estrada */
  const L=[[-2938,198,7,11],[-2200,247,10,24],[-1618,78,8,20]];
  /* o ponto da estrada do oeste mais perto: é para lá que eles olham, e é a distância até ele que conta */
  const rua=(x,z)=>{const R=V8.oeste;let m=1e9,q=[x,z+1];for(let i=0;i<=R.N;i++){const d=H(R.PX[i]-x,R.PZ[i]-z);if(d<m){m=d;q=[R.PX[i],R.PZ[i],d];}}return q;};
  V8.penas=L.map(([x,z,R,D],i)=>{const q=rua(x,z),yaw=Math.atan2(q[0]-x,q[1]-z),k=q[2]-D,X=x+Math.sin(yaw)*k,Z=z+Math.cos(yaw)*k;const s=Math.sin(yaw),c=Math.cos(yaw);
    return{i,X,Z,R,yaw,A:g0(X,Z),mundo:(x,z)=>({x:X+x*c+z*s,z:Z-x*s+z*c}),local:(x,z)=>({x:(x-X)*c-(z-Z)*s,z:(x-X)*s+(z-Z)*c})};});
  const de=(x,z)=>{let k=1;for(const P of V8.penas){const d=H(x-P.X,z-P.Z);if(d<P.R*2)k=Math.min(k,ss(P.R*.8,P.R*1.8,d+(noise(x*.3,z*.3)-.5)*3));}return k;};
  const l=I.livre,b=I.bosque,p=I.pele;I.livre=(x,z)=>l(x,z)&&de(x,z)>.35;I.bosque=(x,z)=>b(x,z)*de(x,z);
  I.pele=(Q,x,z)=>{const r=p(Q,x,z)||Q,k=1-de(x,z);if(k>0)r.g*=1-.45*k;return r;};
}
