/* ---------- V8.16zr — A CASA DAS COMPORTAS: O CHÃO DA ENTRADA ----------
   Na ponta sul do Brejo dos Devolvidos, a 60 m da ria: um corte na encosta, o terreiro encharcado na frente e o morro por cima do arco.
   Aqui só o chão e a clareira. A pedra está em 89zzy3; o que há lá dentro, em 89zzy2 e 89zzy3. No referencial do lugar, +z olha para a água. */
{
  const {ss,mix,noise}=V8,H=Math.hypot,I=V8.ilha,X=-4412,Z=3044,R1=74,yaw=.80,s=Math.sin(yaw),c=Math.cos(yaw),g0=groundH;
  const mundo=(x,z)=>({x:X+x*c+z*s,z:Z-x*s+z*c}),local=(x,z)=>({x:(x-X)*c-(z-Z)*s,z:(x-X)*s+(z-Z)*c});
  const A=I.MAR+2.7;
  /* quanto o lugar manda: tudo no terreiro e na cara do morro, nada lá fora */
  const alto=(x,z,w,d,h)=>{const n=noise(w*.11+3,d*.11)-.5,m=noise(w*.4,d*.4)-.5,lado=Math.abs(w)+3*n;
    const chao=A-.012*Math.max(0,d)+.16*m-.22*ss(.55,.75,noise(w*.22+9,d*.22+4))*ss(4,9,d);
    const morro=A+(11.6+2.4*n)*ss(30,13,lado);/* por cima do arco */
    const sobe=ss(-3.2,-8.5,d+.8*m),beira=ss(13.5,22,lado)*ss(20,2,d);let y=mix(chao,Math.max(h,morro),sobe);y=mix(y,Math.max(h,A+4.5*ss(30,16,lado)),beira*(1-sobe));
    const vai=Math.max(ss(17,46,d),ss(26,46,lado),ss(-22,-46,d));return mix(y,h,vai);};
  groundH=(x,z)=>{const a=x-X,b=z-Z;if(a>R1||a<-R1||b>R1||b<-R1)return g0(x,z);const w=a*c-b*s,d=a*s+b*c;if(d>46||d<-46||w>50||w<-50)return g0(x,z);return alto(x,z,w,d,g0(x,z));};
  const perto=(x,z)=>{const q=local(x,z);return H(Math.max(0,Math.abs(q.x)-15),Math.max(0,-10-q.z,q.z-26));};
  {const l=I.livre,b=I.bosque,p=I.pele;I.livre=(x,z)=>(H(x-X,z-Z)>R1||perto(x,z)>2)&&l(x,z);I.bosque=(x,z)=>{if(H(x-X,z-Z)>R1)return b(x,z);const d=perto(x,z);return d<3?0:b(x,z)*ss(3,12,d);};
   I.pele=(Q,x,z)=>{const r=p(Q,x,z)||Q;if(H(x-X,z-Z)<R1){const k=ss(8,0,perto(x,z)+(noise(x*.2,z*.2)-.5)*6);r.g*=1-.6*k;if(r.t!==undefined)r.t=mix(r.t,.75,k);}return r;};}
  (V8.masmorra=V8.masmorra||{}).lugar={X,Z,yaw,A,mundo,local};
}
