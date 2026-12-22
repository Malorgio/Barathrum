/* ---------- A TORRE CAÍDA E O CÍRCULO DE PEDRAS MENORES, REFEITOS ----------
   • A torre caída (52,-88): "caiu para dentro, como quem se ajoelha". Fica o toco redondo,
     alto de um lado e roído do outro, com a porta; o pedaço de cima jaz no chão, ainda em anéis
     de pedra, partido em dois. (ref. de forma: Turnul de la Hotărani; nada do modelo entra aqui.)
   • O círculo menor (-39,-78; saiu de dentro do claustro, onde caía antes): nove menires baixos das mesmas pedras do Círculo Ancestral
     (fotogrametria CC BY: DragonJojo, Loïc Norgeot, Sascha Schmitz), dois tombados, um que
     falta, e a pedra deitada no meio. */
{
  const {pedra,M4,bloco}=V8.oficina,{ss}=V8,hyp=Math.hypot,R=V8.rnd(97531),r_=(a,b)=>a+(b-a)*R(),ruido=(a,b)=>V8.noise(a,b);
  const LP=[],LE=[],LM=[];
  /* fora as caixas e cilindros genéricos */
  const tira=(cx,cz,r)=>{for(const o of[...scene.children]){if(!o.isMesh||o.userData.keep)continue;const p=o.position;if(hyp(p.x-cx,p.z-cz)>r)continue;
    const t=o.geometry.type,q=o.geometry.parameters||{},e=(u,v)=>Math.abs(u-v)<.01;
    if((t==='CylinderGeometry'&&(e(q.radiusTop,3.4)||e(q.radiusTop,2.6)))||(t==='BoxGeometry'&&((e(q.width,.9)&&e(q.depth,.6))||(e(q.width,2.6)&&e(q.depth,1.4))||(q.height<=1.4&&q.width<=2.2&&q.depth<=1.2&&hyp(p.x-52,p.z+88)<12))))scene.remove(o);}};
  const limpa=(cx,cz,r)=>{const M=new THREE.Matrix4(),p=new THREE.Vector3(),Z=new THREE.Matrix4().makeScale(0,0,0);
    scene.traverse(m=>{if(!m.isInstancedMesh)return;let mud=false;for(let i=0;i<m.count;i++){m.getMatrixAt(i,M);p.setFromMatrixPosition(M).applyMatrix4(m.matrixWorld);if(hyp(p.x-cx,p.z-cz)<r){m.setMatrixAt(i,Z);mud=true;}}if(mud)m.instanceMatrix.needsUpdate=true;});
    for(let i=obstacles.length-1;i>=0;i--){const o=obstacles[i];if(hyp(o.x-cx,o.z-cz)<r&&!o.casa)obstacles.splice(i,1);}};

  /* ===== A TORRE CAÍDA ===== */
  {const X=52,Z=-88;tira(X,Z,13);limpa(X,Z,9);
   const RO=3.7,E=1.15,HF=.5,QUEDA=.9;/* direção em que a torre caiu (rad) */
   let b0=1e9;for(let a=0;a<6.3;a+=.4)b0=Math.min(b0,groundH(X+Math.cos(a)*RO,Z+Math.sin(a)*RO));b0-=.4;
   /* altura do toco por ângulo: alta do lado oposto à queda, rasgada em diagonal */
   const alt=a=>{const d=Math.cos(a-QUEDA-Math.PI);return Math.max(1.1,6.5+5.5*d+1.6*ruido(a*1.7,3.1));};
   const PORTA=QUEDA+Math.PI+1.3;
   const nf=Math.ceil(13.5/HF);
   for(let j=0;j<nf;j++){const y=b0+(j+.5)*HF,rm=RO-E/2,nb=Math.round(2*Math.PI*rm/r_(.85,1.05)),o=(j%2)*.5;
     for(let k=0;k<nb;k++){const a=(k+o)/nb*2*Math.PI,x=X+Math.cos(a)*rm,z=Z+Math.sin(a)*rm,gc=groundH(x,z),t=gc+alt(a);
       if(y-HF/2>t||y+HF/2<gc-.6)continue;
       const da=Math.atan2(Math.sin(a-PORTA),Math.cos(a-PORTA));if(Math.abs(da)<.22&&y-b0<2.6+.35*Math.sqrt(Math.max(0,1-(da/.22)**2)))continue;
       if(j%6===3&&Math.abs(Math.sin((a-QUEDA)*2))<.12&&y>b0+3)continue;/* seteiras */
       const ult=y+HF*1.5>t,w=2*Math.PI*RO/nb*1.02;
       pedra(LP,x,y,z,w,HF*(ult?r_(.7,1):1),E*r_(.94,1.02),Math.min(1.2,(.6+.3*ss(gc,gc+10,y)+(ult?.08:0)-.12*ss(gc+.7,gc-.3,y))*1.5),-a+Math.PI/2+r_(-.02,.02));}
   }
   /* volta de pedra sobre a porta */
   for(let k=0;k<=8;k++){const q=Math.PI*k/8,da=-Math.cos(q)*.25,a=PORTA+da,rm=RO-E/2,y=b0+2.6+Math.sin(q)*.6+.15;pedra(LP,X+Math.cos(a)*rm,y,Z+Math.sin(a)*rm,.34,.5,E*1.05,1.1,-a+Math.PI/2);}
   for(let k=0;k<26;k++){const a=k/26*6.283,rm=RO-E/2,da=Math.atan2(Math.sin(a-PORTA),Math.cos(a-PORTA));if(Math.abs(da)<.3)continue;obstacles.push({x:X+Math.cos(a)*rm,z:Z+Math.sin(a)*rm,r:.75});}
   /* o pedaço de cima, deitado no chão na direção da queda, em dois troncos */
   const fx=Math.cos(QUEDA),fz=Math.sin(QUEDA),lx=-fz,lz=fx,F=new THREE.Vector3(fx,0,fz),q0=new THREE.Quaternion().setFromEuler(new THREE.Euler(0,Math.atan2(-fz,fx),0));
   for(const[d0,d1,tor]of[[RO+1.2,RO+6.2,.08],[RO+7.4,RO+11.8,-.15]]){
     for(let d=d0;d<d1;d+=HF){const cx=X+fx*d,cz=Z+fz*d,cy=groundH(cx,cz)+RO-1.25,nb=22;
       for(let k=0;k<nb;k++){const a=(k+((d/HF|0)%2)*.5)/nb*2*Math.PI+tor;const u=Math.cos(a)*(RO-E/2),v=Math.sin(a)*(RO-E/2);
         if(v>RO-1.3-1.3*ruido(d*.6,a))continue;/* o lado de cima rompeu ao bater */
         const x=cx+lx*u,z=cz+lz*u,y=cy+v;if(y<groundH(x,z)-.4)continue;
         const q=new THREE.Quaternion().setFromAxisAngle(F,Math.PI/2-a).multiply(q0);
         LP.push([bloco[R()*5|0],new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),q,new THREE.Vector3(HF*1.02,E*.95,2*Math.PI*RO/nb*1.04)),.9+.2*R()]);}
       obstacles.push({x:cx+lx*(RO-.6),z:cz+lz*(RO-.6),r:.9},{x:cx-lx*(RO-.6),z:cz-lz*(RO-.6),r:.9});}}
   /* entulho na frente da queda e dentro do toco */
   for(let q=0;q<70;q++){const a=QUEDA+r_(-1.1,1.1),d=r_(RO-.5,RO+14),x=X+Math.cos(a)*d+r_(-1.5,1.5),z=Z+Math.sin(a)*d+r_(-1.5,1.5);pedra(LE,x,groundH(x,z)+.1,z,r_(.4,1.1),r_(.3,.55),r_(.4,.9),.8,R()*6);}
   for(let q=0;q<14;q++){const a=R()*6.28,d=r_(0,RO-1.4),x=X+Math.cos(a)*d,z=Z+Math.sin(a)*d;pedra(LE,x,groundH(x,z)+.15,z,r_(.5,1.1),r_(.3,.6),r_(.4,.9),.75,R()*6);}
  }

  /* ===== O CÍRCULO DE PEDRAS MENORES ===== */
  {const X=-39,Z=-78;tira(X,Z,9);limpa(X,Z,8.4);
   const ks=['m1l','m2l','m3l','marzl','m1l','m3l','m2l','marzl','m1l'];
   for(let i=0;i<9;i++){if(i===6)continue;const a=i/9*Math.PI*2+.2,r=6.5+r_(-.2,.2),x=X+Math.cos(a)*r,z=Z+Math.sin(a)*r,h=1.7+((i*37)%3)*.45+r_(0,.3);
     if(i===2||i===7){/* tombada para fora, meio enterrada */
       const k=ks[i],sc=V8_PEDRAS[k].s*2,w=1,e=.75,M=M4(x,groundH(x,z)+e*.28,z,Math.PI/2,Math.PI/2-a,0,w/sc,h,e/sc);
       LM.push(V8.pecaPedra(k,w/sc,h,e/sc,M,.9,true));
       const cx=x+Math.cos(a)*h*.5,cz=z+Math.sin(a)*h*.5;obstacles.push({x:cx,z:cz,r:.9});continue;}
     V8.menir(LM,ks[i],x,z,-a+Math.PI/2,.95+r_(0,.25),.7+r_(0,.15),h,(i%3-1)*.09,r_(-.05,.05),.9);
     obstacles.push({x,z,r:.7});}
   {const sc=V8_PEDRAS.beisl.s*2,M=M4(X-1.2,groundH(X,Z)+.18,Z,Math.PI/2,.4,0,1.3/sc,2.6,.6/sc);LM.push(V8.pecaPedra('beisl',1.3/sc,2.6,.6/sc,M,.95,true));}obstacles.push({x:X,z:Z,r:1.3});
   for(let q=0;q<12;q++){const a=R()*6.28,d=r_(2,8),x=X+Math.cos(a)*d,z=Z+Math.sin(a)*d;pedra(LE,x,groundH(x,z)+.06,z,r_(.3,.6),r_(.2,.35),r_(.3,.5),.8,R()*6);}
  }
  V8.junta(LP,V8.rockM,'ruinas2');V8.junta(LE,V8.rockM,'ruinas2');V8.junta(LM,V8.megaM,'ruinas2');
}
