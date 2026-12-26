/* ---------- V8.16ze — A PEDREIRA: O LUGAR DO OGRO ----------
   Um corte no morro, a oeste da estrada de Salmoura. Chão batido no meio, bancada de pedra em três lados, e uma porteira que já não fecha.
   Aqui só o chão e a clareira. As peças estão em 88ze; quem mora, em 88zf. No referencial do lugar, +z olha para quem chega. */
{
  const {ss,mix,noise}=V8,H=Math.hypot,I=V8.ilha,X=-348,Z=786,R1=46,g0=groundH;
  /* a boca do corte fica do lado mais baixo do morro */
  let yaw=0;{let m=1e9;for(let a=0;a<6.28;a+=.1){let y=0;for(const r of[14,20,26])y+=g0(X+Math.sin(a)*r,Z+Math.cos(a)*r);if(y<m){m=y;yaw=a;}}}
  const s=Math.sin(yaw),c=Math.cos(yaw),mundo=(x,z)=>({x:X+x*c+z*s,z:Z-x*s+z*c}),local=(x,z)=>({x:(x-X)*c-(z-Z)*s,z:(x-X)*s+(z-Z)*c});
  let A=0;for(const x of[-5,0,5]){const q=mundo(x,15);A+=g0(q.x,q.z)/3;}
  /* fora: metros além da parede; a boca fica aberta para +z */
  const fora=(x,z)=>{const a=Math.max(0,Math.abs(x)-9.2),b=Math.max(0,-13-z),d=Math.max(0,z-15);return[H(a,b),d];};
  groundH=(x,z)=>{if(H(x-X,z-Z)>R1)return g0(x,z);const q=local(x,z),[w,d]=fora(q.x,q.z),n=noise(x*.4,z*.4)-.5,y=A+.12*n+.35*(noise(x*.09+5,z*.09)-.5)+3.9*ss(0,2.6,w+.8*n)*ss(17,9,q.z)+1.2*ss(2.6,6,w)*ss(15,6,q.z);return mix(y,g0(x,z),Math.max(ss(2.5,20,w),ss(0,17,d),ss(36,R1,H(x-X,z-Z))));};
  const longe=(x,z)=>{const q=local(x,z),[w,d]=fora(q.x,q.z);return H(w,d);};
  {const l=I.livre,b=I.bosque,p=I.pele;I.livre=(x,z)=>(H(x-X,z-Z)>R1||longe(x,z)>5)&&l(x,z);I.bosque=(x,z)=>{if(H(x-X,z-Z)>R1)return b(x,z);const d=longe(x,z);return d<5?0:b(x,z)*ss(5,12,d);};
   I.pele=(Q,x,z)=>{const r=p(Q,x,z)||Q;if(H(x-X,z-Z)<R1){const k=ss(7,1,longe(x,z)+(noise(x*.2,z*.2)-.5)*5);r.g*=1-.85*k;r.t=mix(r.t,.8,k);}return r;};}
  const P=V8.pedreira={X,Z,yaw,A,mundo,local,dentro:(x,z)=>{const q=local(x,z);return Math.abs(q.x)<11&&q.z>-14&&q.z<25;}};
  /* lugares fixos, lidos pelo território: nenhum bando nasce perto */V8.ogroLugar={X,Z};
  P.posto=[[0,8.5,0],[-2.5,-4,.5],[3,1.5,-.35]].map(([x,z,g])=>({...mundo(x,z),yaw:yaw+g}));
  /* ele não sobe a bancada nem desce para a estrada */P.prende=o=>{const q=local(o.x,o.z),x=Math.max(-6.4,Math.min(6.4,q.x)),z=Math.max(-9,Math.min(20,q.z));if(x!==q.x||z!==q.z){const w=mundo(x,z);o.x=w.x;o.z=w.z;}};
}
