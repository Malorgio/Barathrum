/* ---------- O CAVALO: MONTAR, ANDAR, FÔLEGO, MEDO E CUIDADO ----------
   Ficha em docs/INIMIGOS-COMBATE.md, seção 8; estudo em previas/inimigos/cavalo/LEIA.md. O corpo sai da prévia aprovada (88yk); o lugar é 16x e 88yl.
   Um cavalo por vez, comprado na arca do abrigo. Ele obedece de verdade: vira devagar no galope, cansa, tem fome e sede, e teme Vazio, fogo, sino e criatura.
   Confiança de 0 a 100 decide se vem ao assobio, se aguenta o susto e se derruba quem monta. Morto, não volta; a carga fica onde caiu.
   Montado, o cavalo manda no corpo do jogador: o passo do jogo recebe direção zero, e a posição e a pose saem daqui.
   Com o abrigo desligado (16x), nada disto existe. */
if(V8.abrigoCavalos){
  const G=V8.cavalo,A=V8.abrigoCavalos,{V,mix,clamp,ss,eul}=V8.gundar,{MOV,li,lm,mm,mk,TIPOS,PATAS}=G,H=Math.hypot,PI=Math.PI,GR=PI/180,Zn='vila';
  /* a gente do jogo é maior que a da prévia: o cavalo cresce na mesma conta, para a sela ficar na altura certa */const EG=V8.REGUA;
  const volta=a=>((a+PI)%(2*PI)+2*PI)%(2*PI)-PI,sorte=(a,b)=>a+(b-a)*Math.random(),frac=x=>x-Math.floor(x),E=a=>eul(a[0]*GR,a[1]*GR,a[2]*GR),hoje=()=>gameDay||1;
  /* v: passo, trote, trote largo, galope (m/s); kg; medo; hp; preço em prata; confiança de saída */
  const F={aldeia:{n:'Cavalo de aldeia',v:[1.5,3,4.3,8.5],kg:80,medo:1.3,hp:150,pr:45,cf:45,d:'baio, baixo e manso. Anda com manta e corda, sem sela'},
    viagem:{n:'Cavalo de viagem',v:[1.7,3.6,5,11],kg:110,medo:1,hp:180,pr:120,cf:38,d:'castanho, estrela na testa. Sela, alforje e pernas de estrada'},
    carga:{n:'Cavalo de carga',v:[1.4,2.8,4,7],kg:160,medo:.6,hp:240,pr:90,cf:50,d:'cinza rodado, lento e firme. Leva o que você não leva'},
    guerra:{n:'Cavalo de guerra',v:[1.6,3.5,4.9,10.5],kg:140,medo:.35,hp:260,pr:260,cf:28,d:'preto, testeira de ferro. O único que aceita golpe em cima dele'}},TP=Object.keys(F);
  const L=V8.montaria={ok:0,ms:0,tipo:'',fol:1,fome:100,sede:100,conf:0,hp:0,morto:0,carga:{},feno:0,escova:0,x:0,z:0,yaw:0,montado:0,quedas:0,sustos:0};
  let raiz=null,fase=0,TX=null,modo='',lado=1,wR=0,dir={x:0,z:0,mag:0},passoLento=false,gal=0,wM=0,ult=null,sino=null,tMed=0,hAnt=null,aviso=0,barra=null;
  const B={};/* os quatro, por tipo */const meu=()=>B[L.tipo];

  /* ================= O BICHO ================= */
  class Bicho{
    constructor(t){Object.assign(this,{t,es:TIPOS[t].es*EG,x:0,z:0,yaw:0,v:0,om:0,ph:Math.random(),tP:sorte(0,9),W:{parado:1,passo:0,trote:0,galope:0},g:'parado',clip:null,tc:0,ant:null,bl:0,bd:.3,p:null,gy:null,off:{},est:'baia',vt:0,yt:0,tE:0,pron:0,sP:0,sR:0,ab:0,come:0,tr:0});for(const n of PATAS)this.off[n]={x:0,z:0,st:0,X:0,Z:0};const[a,b]=A.BAIAS[t],q=A.mundo(a,b);this.bx=q.x;this.bz=q.z;this.byaw=volta(A.yaw+PI);}
    async faz(){const t=this.t,P=await __pacote('cavalo'),C=this.C=new G.Corpo(G.ossos(t));C.tipo=t;C.veste(await V8.gundar.desempacota(bytes(P[t])),G.materias(TX,t));C.g.scale.setScalar(this.es);C.g.traverse(o=>{o.userData.keep=true;});await pausa();
      const cr=this.cr=new G.Crina(t,C,{},.6);cr.m.userData.keep=true;cr.m.castShadow=false;const rd=this.rd=new G.Redea({});rd.m.userData.keep=true;rd.m.castShadow=false;raiz.add(C.g,cr.m,rd.m);
      /* a crina cai num chão em y = 0 e perto da origem: o jogo desloca a matriz do cavalo para lá */
      this.FC={def:C.def,pos:null,rot:null,ponto:(b,p)=>C.ponto(b,p),g:{matrixWorld:new THREE.Matrix4(),updateMatrixWorld(){}}};this.O={x:0,y:0,z:0};this.pron=1;this.solta=1;}
    baia(){this.est='baia';this.x=this.bx;this.z=this.bz;this.yaw=this.byaw;this.v=this.om=0;this.clip=null;this.solta=1;this.gy=null;}
    rot(x,z){const s=Math.sin(this.yaw),c=Math.cos(this.yaw);return[this.x+(x*c+z*s)*this.es,this.z+(-x*s+z*c)*this.es];}
    toca(clip,t=0,bd=.22){this.ant=this.p;this.bl=this.bd=bd;this.clip=clip;this.tc=t;this.p0=null;this.feito=t;}
    get mao(){return this.t==='guerra';}
    /* pose da andadura: a passada encolhe e estica com a velocidade, para a pata não escorregar */
    anda(dt){const vm=this.v/this.es,v=Math.abs(vm),gi=Math.abs(this.om);let g=this.g;
      if(v<.07&&gi<.12)g='parado';else if(v<(g==='trote'||g==='galope'?2.1:2.5))g='passo';else if(v<(g==='galope'?5.6:6.2))g='trote';else g='galope';this.g=g;
      let s=0;for(const k in this.W){this.W[k]+=((k===g?1:0)-this.W[k])*(1-Math.exp(-dt*(g==='parado'?5:7)));if(this.W[k]<.004)this.W[k]=0;s+=this.W[k];}
      this.tP=(this.tP+dt)%10;let r=0;const K={};for(const k of['passo','trote','galope']){const m=MOV[k],q=Math.sqrt(clamp(v/m.v,0,2.2));K[k]=q;r+=this.W[k]/s*(k==='passo'&&v<.35?.85:Math.max(.35,q))/m.dur;}
      const ph0=this.ph;this.ph=frac(this.ph+r*dt);if(g!=='parado'&&(v>.25||gi>.25))for(const[q,n,f]of MOV[g].bate){const u=q/MOV[g].dur;if((this.ph>=u&&ph0<u)||(this.ph<ph0&&(u>ph0||u<=this.ph)))this.casco(n,f*clamp(v/2,.4,1.2));}
      let p=null,w=0;for(const k of['parado','passo','trote','galope']){const x=this.W[k]/s;if(!x)continue;let q;
        if(k==='parado')q=this.est==='baia'?li(MOV.parado.f(this.tP),MOV.comer.f(this.tP%8),.50):this.come>0?li(MOV.parado.f(this.tP),MOV.comer.f(this.tP%8),ss(0,1,Math.min(this.come,this.comeD-this.come)/1.2)):MOV.parado.f(this.tP);
        else{const m=MOV[k];q=m.f(this.ph*m.dur);const e=v/(m.v*Math.max(.35,K[k]));for(const n of PATAS){const f=q.F[n];f.p[2]*=e;f.p[1]*=mix(.72,1,Math.min(1,e));}}
        const mq=q.m;w+=x;if(!p){p=q;p.m=k==='parado'?mm({}):mq;}else{const m2=lm(p.m,k==='parado'?mm({}):mq,x/w);p=li(p,q,x/w);p.m=m2;}}
      /* a curva: pescoço vira antes, o corpo deita para dentro */const om=clamp(this.om,-1.6,1.6);p.n1=[p.n1[0],p.n1[1]+om*9,p.n1[2]];p.n2=[p.n2[0],p.n2[1]+om*8,p.n2[2]];p.b=[p.b[0],p.b[1],p.b[2]-om*Math.min(v,8)*.75];
      if(this===meu()&&L.fol<.3&&g!=='galope')p.n1=[p.n1[0]+10*(1-L.fol/.3)+3*Math.sin(this.tP*5),p.n1[1],p.n1[2]];return p;}
    casco(n,f){if(this.d>60)return;const v=clamp(.16+.42*f,.12,.8);V8.som('casco',this.x,this.z,{v,rate:.92+.2*Math.random(),ref:7,max:75});if(f>.5){const[x,z]=this.rot(G_[n][0],G_[n][1]);V8.poeira(x,z,f>.9?4:2);}}
    pose(dt){let p;if(this.clip){const m=MOV[this.clip],a=this.tc;this.tc+=dt*(this.vc||1);const t=Math.min(this.tc,m.dur-1e-3);p=m.f(t);for(const[q,n,f]of m.bate||[])if(q>a&&q<=this.tc)this.casco(n,f);
        /* o que o clipe anda, o corpo anda */if(this.p0){const s=Math.sin(this.yaw),c=Math.cos(this.yaw),dx=(p.pos[0]-this.p0[0])*this.es,dz=(p.pos[2]-this.p0[1])*this.es;const q0=this.p0[2];const cs=Math.cos(-q0*GR),sn=Math.sin(-q0*GR),X=dx*cs+dz*sn,Z=-dx*sn+dz*cs;this.x+=X*c+Z*s;this.z+=-X*s+Z*c;this.yaw=volta(this.yaw+(p.giro-this.p0[2])*GR);if(this.clip==='parar'&&dt>0)this.v=Math.max(0,dz/dt);}
        this.p0=[p.pos[0],p.pos[2],p.giro];p.pos=[0,0,0];p.giro=0;if(this.tc>=m.dur&&this.clip!=='queda'){const era=this.clip;this.toca(null,0,.3);if(era==='parar')this.v=0;if(this===meu())fimDe(era);}}
      else p=this.anda(dt);
      const pm=p.m;this.bl=Math.max(0,this.bl-dt);if(this.bl>0&&this.ant){const k=ss(0,1,1-this.bl/this.bd),am=this.ant.m;p=li(this.ant,p,k);p.m=pm&&am?lm(am,pm,k):pm||am;}else p.m=pm;return this.p=p;}
    pinta(dt){const C=this.C,p0=this.pose(dt),es=this.es,p={...p0,F:{}},hs={};let ym=0;const cai=this.clip==='queda';
      for(const n of PATAS){const f=p0.F[n],o=this.off[n],lx=G_[n][0]+f.p[0],lz=G_[n][1]+f.p[2],[X,Z]=this.rot(lx,lz);let ox=0,oz=0;
        if(!cai){if(this.solta){o.st=0;o.x=o.z=0;}if(f.p[1]<.012){if(!o.st){o.st=1;o.X=X+o.x;o.Z=Z+o.z;}o.x=o.X-X;o.z=o.Z-Z;const d=H(o.x,o.z),m=this.clip?.0:.30;if(d>m){o.x*=m/(d||1);o.z*=m/(d||1);o.X=X+o.x;o.Z=Z+o.z;}}else{o.st=0;const k=Math.exp(-dt*11);o.x*=k;o.z*=k;}
          const s=Math.sin(this.yaw),c=Math.cos(this.yaw);ox=(o.x*c-o.z*s)/es;oz=(o.x*s+o.z*c)/es;}
        const h=groundH(X+o.x,Z+o.z);hs[n]=h;ym+=h/4;p.F[n]={...f,p:[f.p[0]+ox,f.p[1],f.p[2]+oz]};}
      this.solta=0;this.gy=this.gy===null||Math.abs(this.gy-ym)>2?ym:mix(this.gy,ym,1-Math.exp(-dt*(4+Math.abs(this.v)*2)));
      const inc=((hs.FE+hs.FD)-(hs.TE+hs.TD))/2/(1.154*es);this.inc=mix(this.inc||0,clamp(inc,-.6,.6),1-Math.exp(-dt*7));const a=Math.atan(this.inc)/GR;
      if(!cai){for(const n of PATAS)p.F[n].p[1]+=clamp((hs[n]-this.gy)/es,-.45,.45);p.b=[p.b[0]-a*.85,p.b[1],p.b[2]];p.r=[p.r[0],p.r[1]-.35*this.inc-Math.abs(this.inc)*.06,p.r[2]];p.n1=[p.n1[0]+a*.5,p.n1[1],p.n1[2]];}
      C.g.position.set(this.x,this.gy,this.z);C.g.rotation.y=this.yaw;this.folga=G.poseC(C,p);C.g.updateMatrixWorld(true);this.pf=p;}
    pelos(dt,mao){const C=this.C,F=this.FC,cr=this.cr,perto=this.d<38;cr.m.visible=this.d<90;this.rd.m.visible=this.d<30;C.detalhe(this.d>(this===meu()?17:9)?1:0);if(!perto&&!this.ab&&this.pelo){return;}
      const O=this.O,nx=Math.round(this.x/64)*64,nz=Math.round(this.z/64)*64;if(nx!==O.x||nz!==O.z||Math.abs(this.gy-O.y)>.02){const dx=O.x-nx,dy=0,dz=O.z-nz;if(dx||dz)for(const g of cr.G)for(let j=0;j<g.n;j++)for(const q of[g.P[j],g.O[j]]){q.x+=dx;q.z+=dz;}O.x=nx;O.z=nz;O.y=this.gy;}
      F.pos=C.pos;F.rot=C.rot;F.g.matrixWorld.copy(C.g.matrixWorld);const m=F.g.matrixWorld.elements;m[12]-=O.x;m[13]-=O.y;m[14]-=O.z;cr.m.position.set(O.x,O.y,O.z);const longe=!this.pelo||cr.G[0].P[0].distanceTo(V(this.x-O.x,1.5,this.z-O.z))>6;if(longe){cr.poe(F);this.pelo=1;}else cr.anda(F,Math.min(dt,.034));
      if(this.rd.m.visible){const po=(x)=>noLombo(this,V(x,1.60+dyDe(this.t),.27)),D=V(O.x,O.y,O.z),r=[1,-1].map((s,i)=>(mao?mao[i]:po(s*.03)).clone().sub(D));F.tipo=this.t;this.rd.poe(F,r,mao?.05:.13);this.rd.m.position.copy(D);}}
  }
  const G_={};{const o=G.ossos('viagem');for(const n of PATAS){const q=o['cas'+n[0]+n[1]][1];G_[n]=[q[0],q[2]-.004];}}
  const dyDe=t=>-.86*(1-TIPOS[t].al),noLombo=(b,w)=>{const C=b.C,o=C.def.lomba[1];return w.sub(V(...o)).applyQuaternion(C.rot.lomba).add(C.pos.lomba).applyMatrix4(C.g.matrixWorld);};
  const bytes=t=>{const s=atob(t),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u;},pausa=()=>new Promise(r=>setTimeout(r));

  /* ================= QUEM MONTA =================
     p.m traz a pose de quem monta no espaço do cavalo. Aqui ela vai para os 17 ossos do corpo do jogador. O lado +x do jogo é o da arma. */
  const espelha=c=>{const o={...c},n=v=>[-v[0],v[1],v[2]],g=v=>[v[0],-v[1],-v[2]];for(const k of['rb','lomba','peito','nuca','cabeca'])o[k]=g(c[k]);o.bacia=n(c.bacia);for(const k of['k','m','d','l','o']){o[k+'E']=n(c[k+'D']);o[k+'D']=n(c[k+'E']);}for(const[a,b]of[['peE','peD'],['peD','peE']]){const q=c[b];o[a]=[-q[0],q[1],q[2],-q[3],q[4]];}return o;};
  const _m=new THREE.Matrix4(),DN=V(0,-1,0),UP=V(0,1,0),Qn=()=>new THREE.Quaternion();
  const ossosP=()=>[P.hips,P.waist,P.torso,P.neck,P.armL,P.J.elbowL,P.J.wristL,P.armR,P.J.elbowR,P.J.wristR,P.legL,P.J.kneeL,P.J.ankleL,P.legR,P.J.kneeR,P.J.ankleR];
  const pendura=(d,f,frente)=>{const q=Qn().setFromUnitVectors(DN,d.clone().normalize()),l=f.clone().applyQuaternion(q.clone().invert());return q.multiply(Qn().setFromAxisAngle(UP,frente?Math.atan2(l.x,l.z):Math.atan2(-l.x,-l.z)));};
  const dobra=(q,f)=>{const l=f.clone().applyQuaternion(q.clone().invert());return Math.atan2(-l.z,-l.y);};
  const emG=o=>P.g.quaternion.clone().invert().multiply(o.getWorldQuaternion(Qn()));
  /* dois ossos: raiz A, alvo T, para onde aponta a junta do meio */
  const membro=(raizO,meioO,a,b,T,polo,frente)=>{const inv=_m.copy(P.g.matrixWorld).invert(),A=raizO.getWorldPosition(V(0,0,0)).applyMatrix4(inv),h=T.clone().sub(A);let d=h.length();const mx=(a+b)*.998;if(d>mx){h.multiplyScalar(mx/d);d=mx;}d=Math.max(d,Math.abs(a-b)+.06);const n=h.clone().normalize(),pl=V(...polo);pl.addScaledVector(n,-pl.dot(n)).normalize();const ca=clamp((a*a+d*d-b*b)/(2*a*d),-1,1),sa=Math.sqrt(1-ca*ca),K=n.clone().multiplyScalar(a*ca).addScaledVector(pl,a*sa),f=n.clone().multiplyScalar(d).sub(K),qi=emG(raizO.parent).invert();
    raizO.quaternion.copy(pendura(K.clone().applyQuaternion(qi),f.clone().applyQuaternion(qi),frente));raizO.updateMatrixWorld(true);const x=dobra(emG(raizO),f);meioO.quaternion.setFromEuler(new THREE.Euler(frente?Math.min(0,x):Math.max(0,x),0,0));meioO.updateMatrixWorld(true);return d;};
  const senta=(b,c0,w)=>{const m=P.m8,J=P.J;if(!m)return null;const t=b.t,nu=t==='aldeia',dy=dyDe(t),c=lado<0?espelha(c0):{...c0},ch=c.ch,ant=ossosP().map(o=>o.quaternion.clone()),h0=P.hips.position.clone(),p0=P.g.position.clone(),q0=P.g.quaternion.clone();
    if(nu&&ch<.01){c.peE=[.285,.845,.06,8,16];c.peD=[-.285,.845,.06,-8,16];}
    if(ch<.6&&modo==='monta'){/* sentado: rédea numa mão, a da arma livre sobre a coxa ou no golpe */const k=wM*(1-ch),r=(a,b,q)=>a.map((x,i)=>mix(x,b[i],q)),y=c.bacia[1]-1.6,z=c.bacia[2]-.02;let g={m:[.31,1.62+y*.8,.27+z],d:[.18,-.45,.87],o:[.9,-.6,-.4]};
      if(player.atkT>0&&b.mao){const a=clamp(1-player.atkT/Math.max(.1,player.atkDur),0,1),q=MOV.golpe.f(a<.40?.50+a/.40*.60:1.10+(a-.40)/.60*.70).m,e=espelha(q);g={m:e.mE,d:e.dE,o:e.oE};c.peito=r(c.peito,e.peito,k);c.lomba=r(c.lomba,e.lomba,k);}
      c.mE=r(c.mE,g.m,k);c.dE=r(c.dE,g.d,k);c.oE=r(c.oE,g.o,k);c.mD=r(c.mD,[-.03,c.mD[1]+.02,c.mD[2]+.02],k);c.dD=r(c.dD,[.25,-.10,.95],k);}
    const qM=Qn().setFromRotationMatrix(b.C.g.matrixWorld.clone().scale(V(1/b.es,1/b.es,1/b.es))),SE=V(0,1.60*EG,.02*EG),qL=qM.clone().multiply(b.C.rot.lomba),R=qL.slerp(Qn().setFromAxisAngle(UP,b.yaw),ch),w0=noLombo(b,V(0,1.60+dy-(nu?.055:0),.02)),Pp=w0.sub(SE.applyQuaternion(R));Pp.lerp(V(b.x,b.gy,b.z),ch);
    P.g.position.copy(p0).lerp(Pp,w);P.g.quaternion.copy(q0).slerp(R,w);P.hips.position.set(c.bacia[0]*EG,c.bacia[1]*EG+mix(.035,m.hips-.95*EG,ch),c.bacia[2]*EG);P.hips.quaternion.copy(E(c.rb));P.waist.quaternion.copy(E(c.lomba));P.torso.quaternion.copy(E(c.peito));if(P.neck)P.neck.quaternion.copy(E([(c.nuca[0]+c.cabeca[0])*.8,c.nuca[1]+c.cabeca[1],c.nuca[2]+c.cabeca[2]]));P.g.updateMatrixWorld(true);
    const hA=m.hips+m.leg[1]+m.knee+m.ankle;let est=0;
    for(const[s,leg,kn,an,pe,k]of[[1,P.legR,J.kneeR,J.ankleR,c.peE,c.kE],[-1,P.legL,J.kneeL,J.ankleL,c.peD,c.kD]]){membro(leg,kn,-m.knee,-m.ankle,V(pe[0]*EG,pe[1]*EG+hA,pe[2]*EG-.02),k,false);const g=pe[3]*GR,i=pe[4]*GR,l=V(Math.sin(g)*Math.cos(i),-Math.sin(i),Math.cos(g)*Math.cos(i)).applyQuaternion(emG(kn).invert());an.quaternion.setFromEuler(new THREE.Euler(clamp(Math.atan2(-l.y,H(l.x,l.z)),-.9,.9),0,0));}
    for(const[s,arm,el,wr,mo,d,o]of[[1,P.armR,J.elbowR,J.wristR,c.mE,c.dE,c.oE],[-1,P.armL,J.elbowL,J.wristL,c.mD,c.dD,c.oD]]){const D=V(...d).normalize();membro(arm,el,-m.elbow,-m.wrist,V(...mo).multiplyScalar(EG).addScaledVector(D,-.07),o,true);if(wr){const x=dobra(emG(el),D);wr.quaternion.setFromEuler(new THREE.Euler(clamp(x,-.8,.8),0,0));}}
    if(w<1){const Q=ossosP();Q.forEach((o,i)=>o.quaternion.copy(ant[i].slerp(o.quaternion.clone(),w)));P.hips.position.lerpVectors(h0,P.hips.position.clone(),w);}P.g.updateMatrixWorld(true);
    if(ch>.5||modo!=='monta')return null;const r=J.wristL.getWorldPosition(V(0,0,0)).add(V(0,-.05,.05).applyQuaternion(P.g.quaternion));return[r,r.clone()];};

  /* ================= O QUE ELE TEME ================= */
  const ameaca=b=>{let m=null;const ve=(x,z,r,f,n)=>{const d=H(x-b.x,z-b.z);if(d<r&&(!m||f*(1-d/r)>m.f))m={x,z,n,f:f*(1.15-d/r)};},t=F[b.t].medo;
    for(const e of enemies){if(e.dead||e.zone!==Zn||!e.pos)continue;if(e.kind==='vazio')ve(e.pos.x,e.pos.z,15,1.0*t,'o Vazio');else if(e.kind==='nevoa')ve(e.pos.x,e.pos.z,40,1.5*Math.max(1,t),'o que anda na névoa');}
    for(const f of V8.fogueiras||[])if(V8.raioFogo&&V8.raioFogo(f))ve(f.x,f.z,8,.75*t,'o fogo');if(modo!=='monta'&&player.torchOn&&player.torch>0&&L.conf<45)ve(player.pos.x,player.pos.z,4,.6*t,'a tocha');
    if(sino&&sino.t>0)ve(sino.x,sino.z,35,1.1*t,'o sino');return m;};
  const teme=(b,dt)=>{b.cdM=(b.cdM||0)-dt;if((tMed-=dt)>0)return;tMed=.4;const m=ameaca(b);b.am=m;if(!m||b.clip||modo==='sobe'||modo==='desce'){b.md=Math.max(0,(b.md||0)-.12);return;}b.md=(b.md||0)+m.f*.42;if(b.md<1||b.cdM>0)return;b.md=0;b.cdM=sorte(7,11);L.sustos++;b.foge=3.2;const n=m.f>1.1&&L.conf<60;
    V8.som(Math.random()<.5?'cavalo':'cavaloRelincha',b.x,b.z,{v:.8,rate:1.05,ref:9,max:90,prio:2,legenda:'o cavalo se assusta'});
    if(modo==='monta'){if(L.conf<35&&m.f>.55){b.toca('empinar',0,.15);b.derruba=1;flashPrompt('Ele empina: '+m.n+'.');}else{b.toca(n?'empinar':'susto',0,.12);b.v=0;flashPrompt('O cavalo não quer: '+m.n+'.');}}
    else{b.toca('susto',0,.12);b.v=0;b.fugaDe=m;}L.conf=Math.max(0,L.conf-(m.f>1?1.5:.5));};
  const cai=(b,dano,txt)=>{if(!L.montado)return;const s=lado,[x,z]=b.rot(s*1.15,-.25);larga();player.pos.x=x;player.pos.z=z;collide(player.pos,.55,Zn);player.vel.x=player.vel.z=0;L.quedas++;V8.som('queda',x,z,{v:.8,rate:.9});V8.poeira(x,z,8);camShake=Math.max(camShake,.4);if(txt)flashPrompt(txt);if(dano&&!player.dead){_dano(dano,{trueDmg:true,attackerName:'a queda do cavalo'});}player.hurtT=Math.max(player.hurtT||0,.8);};
  const larga=()=>{const b=meu();L.montado=0;modo='';wR=0;gal=0;if(b&&b.est==='montado'){b.est='solto';b.tE=0;}if(P.m8)P.hips.position.set(0,P.m8.hips,0);P.g.rotation.set(0,player.yaw,0);if(barra)barra.style.opacity=0;};
  const morre=b=>{if(L.morto)return;const m=L.montado;L.morto=1;L.hp=0;b.v=b.om=0;b.vc=1;V8.som('cavalo',b.x,b.z,{v:1,rate:.8,ref:12,max:120,prio:3});if(m)cai(b,16,'');b.est='morto';b.toca('queda',0,.15);flashPrompt('O cavalo não levanta mais.');};

  /* ================= MONTAR E DESCER ================= */
  const pesado=()=>((ARMORS[player.armor]||{}).weight==='pesado');
  const livre=()=>started&&!player.dead&&player.zone===Zn&&player.rollT<=0&&player.atkT<=0&&!capturing&&!(V8.fazendo&&V8.fazendo());
  const sobe=()=>{const b=meu();if(!b||!b.pron||L.morto||modo||b.clip||!livre())return;if(L.conf<12)return flashPrompt('Ele se afasta. Cuide dele primeiro.');const[lx]=locDe(b,player.pos.x,player.pos.z);lado=lx>=0?1:-1;b.v=b.om=0;b.come=0;b.est='montado';b.vc=pesado()?.85:1.4;modo='sobe';wR=0;wM=0;player.blocking=false;V8.agachado=false;player.vel.x=player.vel.z=0;b.toca('montar',0,.25);V8.som('torce',b.x,b.z,{v:.35,rate:.8});};
  const desce=()=>{const b=meu();if(!b||modo!=='monta'||b.clip||Math.abs(b.v)>.6)return;b.v=0;b.vc=pesado()?.95:1.35;modo='desce';/* desce do lado que tiver lugar */for(const s of[lado,-lado]){const[x,z]=b.rot(s*.85,.1),q=new THREE.Vector3(x,0,z);collide(q,.4,Zn);if(H(q.x-x,q.z-z)<.12){lado=s;break;}}b.toca('desmontar',0,.2);};
  const locDe=(b,x,z)=>{const s=Math.sin(b.yaw),c=Math.cos(b.yaw),X=x-b.x,Z=z-b.z;return[X*c-Z*s,X*s+Z*c];};
  const fimDe=era=>{const b=meu();b.vc=1;if(era==='montar'){modo='monta';L.montado=1;b.est='montado';if(!L.ja){L.ja=1;flashPrompt('Shift galopa. Agachar põe no passo. O assobio é a tecla O.');}}
    else if(era==='desmontar'){const[x,z]=b.rot(lado*.72,.10);larga();player.pos.x=x;player.pos.z=z;player.yaw=volta(b.yaw-lado*PI/2);P.g.rotation.set(0,player.yaw,0);collide(player.pos,.4,Zn);}
    else if(era==='empinar'&&b.derruba){b.derruba=0;if(L.montado){cai(b,14,'Você cai do cavalo.');b.fugaDe=b.am;}}
    else if(era==='cuidado'){larga();const[x,z]=b.rot(lado*.80,-.10);player.pos.x=x;player.pos.z=z;player.yaw=volta(b.yaw-lado*PI/2);P.g.rotation.set(0,player.yaw,0);const d=hoje();if(L.escova!==d){L.escova=d;confia(7);flashPrompt('O pelo assenta. Ele encosta o focinho em você.');}else flashPrompt('Já estava escovado hoje.');}
    if(b.fugaDe&&!L.montado&&!L.morto){b.est='foge';b.tE=0;}};
  const confia=n=>{L.conf=clamp(L.conf+n,0,100);};

  /* ================= GUIAR ================= */
  const _md=moveDir;moveDir=function(){const d=_md();if(!modo)return d;dir=d;return{x:0,z:0,mag:0};};
  const terra=(x,z)=>terrainAt(Zn,x,z)||{};
  const passoDe=(b,vt,yt,dt,gi=1)=>{const v=Math.abs(b.v),f=F[b.t],dy=volta(yt-b.yaw),mx=v<.4?1.9:v<2.4?1.55:v<6?1.25:.78,om=clamp(dy*2.6,-mx,mx)*gi;b.om+=(om-b.om)*(1-Math.exp(-dt*(v>6?4:7)));/* curva fechada pede menos velocidade */const lim=Math.abs(dy)>1.9?.55:Math.abs(dy)>.9?Math.max(2.2,f.v[1]):99;vt=Math.min(vt,lim);
    const q=terra(b.x,b.z);if(q.vadeia||q.wet)vt=Math.min(vt,f.v[1]);if(q.speed<1)vt*=mix(q.speed,1,.45);if(b.inc>.18)vt*=clamp(1-(b.inc-.18)*1.6,.4,1);
    b.v+=clamp(vt-b.v,-(v>6?5:3.6)*dt,(v>4?2.9:2.4)*dt);b.yaw=volta(b.yaw+b.om*dt);const s=Math.sin(b.yaw),c=Math.cos(b.yaw),nx=b.x+s*b.v*dt,nz=b.z+c*b.v*dt,ax=nx+s*1.1,az=nz+c*1.1,a=terra(ax,az);
    if(a.water&&!a.vadeia&&b.v>0){b.v=Math.min(b.v,0);if((b.agua=(b.agua||0)-dt)<0){b.agua=4;if(L.montado)flashPrompt('Fundo demais para ele.');}return 1;}
    const o=[b.x,b.z],m=new THREE.Vector3(nx,0,nz),t=new THREE.Vector3(ax,0,az);collide(m,.6,Zn);const mx0=m.x,mz0=m.z;collide(t,.38,Zn);m.x+=(t.x-ax);m.z+=(t.z-az);b.x=m.x;b.z=m.z;const quis=H(nx-o[0],nz-o[1]),fez=(m.x-o[0])*s+(m.z-o[1])*c;if(quis>.004&&fez<quis*.45){b.v*=Math.exp(-dt*9);return 1;}return 0;};
  const monta=(b,dt)=>{const f=F[b.t];if(V8.agachado){V8.agachado=false;passoLento=!passoLento;flashPrompt(passoLento?'Passo.':'Trote.');}
    if(b.clip){b.om*=Math.exp(-dt*6);return;}
    if(L._d)dir=L._d();const m=dir.mag,mdir=dir;dir={x:0,z:0,mag:0};const cor=!!(keys.ShiftLeft||keys.ShiftRight||L._c),cans=L.fol<=.02||L.hp<f.hp*.35;let vt=0,yt=b.yaw;
    if(m>.1){yt=Math.atan2(mdir.x,mdir.z);gal=cor&&!cans?gal+dt:0;vt=gal>0?(gal<.7?f.v[2]:f.v[3]):passoLento||m<.55?f.v[0]:f.v[2];if(cor&&cans&&(aviso-=dt)<0){aviso=6;flashPrompt(L.hp<f.hp*.35?'Ferido, ele não galopa.':'Ele não tem mais fôlego.');if(L.fol<=.02)confia(-1);}
      /* fôlego curto e excesso de peso pesam na passada */const kg=pesoCarga()+carryWeight();if(kg>f.kg)vt*=clamp(1.5-kg/f.kg*.5,.5,1);if(L.fol<.15)vt=Math.min(vt,f.v[1]);
      /* com medo, não vai na direção dele */if(b.foge>0&&b.am){const a=Math.atan2(b.am.x-b.x,b.am.z-b.z);if(Math.abs(volta(yt-a))<1){vt=0;}}}
    else gal=0;
    if(vt===0&&b.v>6.6&&L.fol>.05){b.toca('parar',.6,.15);b.om=0;V8.som('cavaloBufa',b.x,b.z,{v:.5,rate:.95,ref:6});return;}
    if(passoDe(b,vt,yt,dt)&&b.v>7)confia(-.5);};

  /* ================= SOLTO ================= */
  const solto=(b,dt)=>{b.tE+=dt;if(b.clip)return;const p=player.pos,d=H(p.x-b.x,p.z-b.z);
    if(b.est==='vem'){if(b.come>0)b.come=Math.min(b.come,.6);if(d<2.5){b.vt=0;passoDe(b,0,b.yaw,dt);if(b.v<.1){b.est='solto';b.tE=0;}return;}const v=L.conf>=55&&d>9?F[b.t].v[2]:d>4?F[b.t].v[d>14?1:0]:F[b.t].v[0]*.7,x=passoDe(b,L.conf<40?Math.min(v,F[b.t].v[0]):v,Math.atan2(p.x-b.x,p.z-b.z)+(b.desv||0),dt);if(x){b.desv=(b.desv||0)+dt*1.5*(b.ladoD||(b.ladoD=Math.random()<.5?-1:1));b.preso=(b.preso||0)+dt;}else b.desv=(b.desv||0)*Math.exp(-dt*.7);if(b.preso>7||b.tE>60){b.est='solto';b.preso=0;b.desv=0;flashPrompt('Ele não acha caminho até você.');}return;}
    if(b.est==='foge'){const q=b.fugaDe||p,a=Math.atan2(b.x-q.x,b.z-q.z),x=passoDe(b,b.tE>4||L.hp<F[b.t].hp*.35?F[b.t].v[2]:F[b.t].v[3]*.85,a+(b.desv||0),dt);b.desv=x?(b.desv||0)+dt*2:(b.desv||0)*Math.exp(-dt);if(H(b.x-q.x,b.z-q.z)>45||b.tE>9){b.est='solto';b.tE=0;b.fugaDe=null;b.desv=0;}return;}
    if(b.est==='baia'){b.v=b.om=0;return;}
    passoDe(b,0,b.yaw,dt);if(b.v<.05&&d<3.2&&d>1){/* olha para quem chega */}
    /* pasta quando está à toa */if(b.come>0)b.come=Math.max(0,b.come-dt);else if(b.tE>7&&b.v<.05){b.tE=sorte(-9,0);if(/terra|relva|mato|capim|vale|campo|grama/i.test(String(terra(b.x,b.z).name||'terra'))){b.come=b.comeD=sorte(7,15);L.fome=Math.min(100,L.fome+2);}}
    /* briga por perto: afasta-se */if((b.tr-=dt)<0){b.tr=1;if(b.t!=='guerra')for(const e of enemies)if(!e.dead&&e.zone===Zn&&e.state==='chase'&&H(e.pos.x-b.x,e.pos.z-b.z)<7&&L.conf<80){b.est='foge';b.tE=5;b.fugaDe={x:e.pos.x,z:e.pos.z};break;}}};
  const assobia=()=>{const b=meu();if(!L.ok||modo||!livre()||!L.tipo)return;if(V8.gesto)V8.gesto('assobio');setTimeout(()=>V8.som('folego',player.pos.x,player.pos.z,{v:.5,rate:2.6}),V8.gesto?430:0);if(L.morto)return flashPrompt('Ninguém responde.');const d=H(b.x-player.pos.x,b.z-player.pos.z);if(d>120)return flashPrompt('Ninguém responde. Ele está longe.');if(L.conf<22||b.est==='foge')return flashPrompt('Ele ouve, levanta a orelha, e não vem.');if(d<3)return;b.est='vem';b.tE=0;b.preso=0;b.desv=0;flashPrompt('Ele ouviu.');V8.som('cavalo',b.x,b.z,{v:.5,ref:10,max:130});};
  L.assobia=assobia;addEventListener('keydown',ev=>{if(ev.code!=='KeyO'||ev.repeat||ev.metaKey||ev.ctrlKey||!started||dlgOpen||!document.body.classList.contains('playing'))return;const a=document.activeElement;if(a&&/INPUT|TEXTAREA/.test(a.tagName))return;assobia();});

  /* ================= CUIDAR ================= */
  const kgDe=id=>(GOODS[id]&&GOODS[id].kg||0),pesoCarga=()=>{let k=0;for(const n in L.carga)k+=kgDe(n)*L.carga[n];return k;};
  const estado=()=>{const f=F[L.tipo],a=[];a.push(L.conf>=75?'Confia em você.':L.conf>=45?'Aceita você.':L.conf>=22?'Desconfia de você.':'Não confia em você.');a.push(L.fol<.25?'Está sem fôlego.':L.fol<.6?'Ainda respira forte.':'Descansado.');if(L.fome<35)a.push('Tem fome.');if(L.sede<35)a.push('Tem sede.');if(L.hp<f.hp*.35)a.push('A ferida é funda.');else if(L.hp<f.hp*.8)a.push('Está ferido.');const k=pesoCarga();if(k>0)a.push('Leva '+Math.round(k)+' kg de '+f.kg+'.');return a.join(' ');};
  const cuida=()=>{const b=meu(),o=[];if(!b||modo||b.clip)return;
    if(L.feno>0)o.push(['Dar feno ('+L.feno+')',()=>come(()=>L.feno--,45)]);if(player.goods.fruto>0)o.push(['Dar um fruto ('+player.goods.fruto+')',()=>come(()=>player.goods.fruto--,10)]);
    o.push(['Escovar',()=>{if(!livre()||b.clip)return;const[lx]=locDe(b,player.pos.x,player.pos.z);lado=lx>=0?1:-1;modo='cuida';wR=0;b.vc=1;b.est=b.est==='baia'?'baia':'solto';b.v=0;b.come=0;b.toca('cuidado',0,.4);}]);
    if(L.hp<F[L.tipo].hp&&player.bandage>0)o.push(['Tratar a ferida ('+player.bandage+' curativo'+(player.bandage>1?'s':'')+')',()=>{V8.faz('tratando a ferida',3.2,()=>{player.bandage--;L.hp=Math.min(F[L.tipo].hp,L.hp+F[L.tipo].hp*.4);confia(6);flashPrompt('O sangue para. Ele deixa.');});}]);
    const tem=Object.keys(GOODS).filter(n=>player.goods[n]>0&&kgDe(n)>0);if(tem.length)o.push(['Pôr a mercadoria nele',()=>{let k=pesoCarga(),q=0;for(const n of tem)while(player.goods[n]>0&&k+kgDe(n)<=F[L.tipo].kg){player.goods[n]--;L.carga[n]=(L.carga[n]||0)+1;k+=kgDe(n);q++;}flashPrompt(q?'Carga presa. '+Math.round(k)+' kg de '+F[L.tipo].kg+'.':'Não cabe mais nada.');}]);
    if(pesoCarga()>0)o.push(['Tirar a carga',tira]);o.push(['Deixar',null]);openChoice(F[L.tipo].n,estado(),o,{social:true});};
  const come=(gasta,n)=>{if(L.fome>92)return flashPrompt('Ele não quer mais.');gasta();const f=L.fome;L.fome=Math.min(100,L.fome+n);if(f<90)confia(n>20?4:2);const b=meu();if(b.est!=='baia'){b.come=b.comeD=6;}V8.som('torce',b.x,b.z,{v:.3,rate:1.4});flashPrompt('Ele come da sua mão.');};
  const tira=()=>{for(const n in L.carga)player.goods[n]=(player.goods[n]||0)+L.carga[n];L.carga={};flashPrompt('Carga de volta com você.');};

  /* ================= A ARCA ================= */
  const compra=t=>{const f=F[t],b=B[t];if(player.coins<f.pr)return flashPrompt('Faltam '+(f.pr-player.coins)+' Lume.');player.coins-=f.pr;Object.assign(L,{tipo:t,fol:1,fome:85,sede:85,conf:f.cf,hp:f.hp,morto:0,carga:{},escova:0});b.toca(null,0,.1);b.baia();V8.som('corrente',player.pos.x,player.pos.z,{v:.4});flashPrompt(f.n+'. É seu.');saveGame();};
  const vende=()=>{const f=F[L.tipo],v=Math.round(f.pr*.5*(L.hp/f.hp));const b=meu();tira();L.tipo='';b.baia();player.coins+=v;flashPrompt('A arca devolve '+v+' Lume.');saveGame();};
  const arca=()=>{const o=[],m=meu();if(L.tipo&&!L.morto){const d=H(m.x-A.X,m.z-A.Z),f=F[L.tipo];if(d>25)o.push(['Mandar buscar o seu ('+Math.min(5,player.coins)+' Lume)',()=>{player.coins-=Math.min(5,player.coins);m.baia();L.x=m.x;L.z=m.z;flashPrompt('Ao cair da tarde alguém o traz. Já está na baia.');}]);else o.push(['Devolver o '+f.n.toLowerCase().replace('cavalo','seu cavalo')+' ('+Math.round(f.pr*.5*(L.hp/f.hp))+' Lume)',vende]);}
    else for(const t of TP)if(!(L.morto&&L.tipo===t))o.push([F[t].n+', '+F[t].pr+' Lume: '+F[t].d,()=>compra(t)]);o.push(['Deixar',null]);openChoice('Arca do abrigo',L.tipo&&!L.morto?'“Um cavalo por pessoa. Quem devolve recebe metade.”':'“Pague na arca e leve o que pagou. Quem leva sem pagar, eu acho. O tropeiro.” Você tem '+player.coins+' Lume.',o,{social:true});};
  const q0=A.mundo(-4.1,3.1),qF=A.mundo(-4.7,-2.6);addInteract(Zn,q0.x,q0.z,1.7,'Ler a tábua do abrigo',arca,{cond:()=>L.ok&&!modo});
  addInteract(Zn,qF.x,qF.z,1.9,'Pegar feno',()=>{if(L.feno>=4)return flashPrompt('Não dá para levar mais feno.');L.feno=4;flashPrompt('Um braçado de feno, para quatro vezes.');},{cond:()=>L.ok&&!!L.tipo&&!L.morto&&!modo});
  const pode=()=>L.ok&&L.tipo&&!L.morto&&!modo&&!meu().clip&&meu().est!=='foge';
  addInteract(Zn,0,0,1.25,'Montar',sobe,{cond:()=>pode()&&Math.abs(meu().v)<.5});const iM=interactables[interactables.length-1];addInteract(Zn,0,0,1.15,'Cuidar do cavalo',cuida,{cond:()=>pode()&&Math.abs(meu().v)<.5});const iC=interactables[interactables.length-1];
  addInteract(Zn,0,0,2.2,'Pegar a carga',()=>{tira();},{cond:()=>L.ok&&!!L.morto&&!!L.tipo&&pesoCarga()>0});const iT=interactables[interactables.length-1];
  const _ni=nearestInteract;nearestInteract=function(){if(!modo)return _ni();return modo==='monta'&&Math.abs(meu().v)<.6&&!meu().clip?{label:'Desmontar',fn:desce,x:player.pos.x,z:player.pos.z,r:3,zone:Zn}:null;};

  /* ================= GOLPES, EM CIMA E CONTRA ================= */
  const _ta=tryAttack;tryAttack=function(h,c){if(!modo)return _ta(h,c);const b=meu();if(modo!=='monta'||b.clip)return;if(!b.mao){if((b.avG||0)<performance.now()){b.avG=performance.now()+4000;flashPrompt('Este cavalo não aceita golpe em cima dele.');}return;}if((WEAPONS[player.weapon]||{}).type==='ranged')return flashPrompt('As duas mãos não bastam: rédea e corda.');const t=player.atkT;_ta(h,c);if(t<=0&&player.atkT>0)player.atkMul=(player.atkMul||1)*(1+.7*clamp(b.v/10,0,1));};
  const _tr=tryRoll;tryRoll=function(){if(!modo)_tr();};
  const _dano=(...a)=>_dp(...a),_dp=damagePlayer;damagePlayer=function(d,o={}){if(!L.montado||player.dead||o.attackerName==='a queda do cavalo')return _dp(d,o);/* no alto, parte do golpe pega no cavalo */const b=meu(),n=d*.55;fere(b,n);return L.morto?undefined:_dp(d*.6,o);};
  const fere=(b,d)=>{if(L.morto)return;L.hp-=d;spawnBurst(b.x,b.gy+1,b.z,0x5a1410,8);b.md=(b.md||0)+.5*F[b.t].medo;if(L.hp<=0)return morre(b);confia(-1);if(L.montado&&!b.clip&&L.conf<30&&d>12){b.toca('empinar',0,.15);b.derruba=1;}};

  /* ================= TEMPO ================= */
  const gasta=(b,dt)=>{const f=F[b.t],h=hoje()*24+dayCycle.hour,dh=hAnt===null?0:clamp(h-hAnt,0,30);hAnt=h;/* dois dias sem comer, um sem beber */L.fome=Math.max(0,L.fome-dh*100/48);L.sede=Math.max(0,L.sede-dh*100/26);const teto=(L.fome<=5||L.sede<=5)?.67:1,v=Math.abs(b.v);if((L.fome<=0||L.sede<=0)&&dh)confia(-dh*.5);
    if(v>6)L.fol-=dt/90;else if(v>f.v[1]*1.08)L.fol-=dt/760;else if(v>2)L.fol-=dt/1500;else L.fol+=dt/(v>.3?260:110);if(dh>1)L.fol+=dh*.3;L.fol=clamp(L.fol,0,teto);if(!L.montado&&dh)L.hp=Math.min(f.hp,L.hp+dh*f.hp*.01);
    if(v<1.5&&L.sede<96){const c=A.mundo(5.1,-1.6),t=terra(b.x,b.z);if(H(c.x-b.x,c.z-b.z)<2.6||t.vadeia||b.est==='baia'){L.sede=Math.min(100,L.sede+dt*9);if(L.sede>95&&L.montado)flashPrompt('Ele bebeu o que quis.');}}if(b.est==='baia')L.fome=Math.min(100,L.fome+dt*3);};
  function mede(){if(!barra){barra=document.createElement('div');barra.style.cssText='position:fixed;left:50%;bottom:7.5vh;width:150px;height:2px;margin-left:-75px;background:rgba(220,205,170,.18);opacity:0;transition:opacity .5s;pointer-events:none;z-index:20';barra.innerHTML='<i style="display:block;height:100%;background:rgba(224,208,168,.75)"></i>';document.body.appendChild(barra);}const v=modo==='monta'&&L.fol<.7;barra.style.opacity=v?1:0;if(v)barra.firstChild.style.width=(L.fol*100).toFixed(1)+'%';}
  const corpo=b=>{/* o cavalo ocupa lugar para quem está a pé */if(modo||player.dead)return;const p=player.pos,[x,z]=locDe(b,p.x,p.z),k=clamp(z,-.72*b.es,.62*b.es),dx=x,dz=z-k,d=H(dx,dz),m=.58;if(b.est==='morto'||d>=m||d<.001)return;const f=(m-d)/d,s=Math.sin(b.yaw),c=Math.cos(b.yaw),X=dx*f,Z=dz*f;p.x+=X*c+Z*s;p.z+=-X*s+Z*c;};
  function tique(dt){if(dt<=0)return;dt=Math.min(dt,.05);const viu=player.zone===Zn,D=viu?H(player.pos.x-A.X,player.pos.z-A.Z):1e9;if(!fase){if(viu&&(D<190||L.tipo))comeca();return;}if(!L.ok)return;raiz.visible=viu;if(!viu)return;if(sino)sino.t-=dt;
    const eu=meu();if(eu&&eu.pron){if(modo&&ult&&H(player.pos.x-ult[0],player.pos.z-ult[1])>5){/* o jogo levou o jogador para outro lugar: o cavalo vai junto */eu.x=player.pos.x;eu.z=player.pos.z;eu.solta=1;eu.gy=null;}
      if(player.dead&&modo)larga();if(!L.morto){gasta(eu,dt);teme(eu,dt);eu.foge=Math.max(0,(eu.foge||0)-dt);if(modo==='monta')monta(eu,dt);else if(!modo)solto(eu,dt);}
      const s=Math.sin(eu.yaw),c=Math.cos(eu.yaw);if(modo){player.blocking=false;player.charging=player.charging&&eu.mao;wR=Math.min(1,wR+dt*4);wM=modo==='monta'?Math.min(1,wM+dt*3):Math.max(0,wM-dt*4);}L.x=eu.x;L.z=eu.z;L.yaw=eu.yaw;
      const[mx,mz]=eu.rot((locDe(eu,player.pos.x,player.pos.z)[0]>=0?1:-1)*.62,-.05),[cx,cz]=eu.rot(0,1.25);iM.x=mx;iM.z=mz;iC.x=cx;iC.z=cz;iT.x=eu.x;iT.z=eu.z;if(L.montado||modo){player.pos.x=eu.x;player.pos.z=eu.z;player.vel.x=s*eu.v;player.vel.z=c*eu.v;player.yaw=eu.yaw;ult=[eu.x,eu.z];}else ult=null;}
    let visivel=0;for(const t of TP){const b=B[t];if(!b||!b.pron)continue;b.d=H(b.x-player.pos.x,b.z-player.pos.z);const v=b.d<230&&!(L.morto&&b===eu&&b.d>200);b.C.g.visible=v;if(!v){b.cr.m.visible=b.rd.m.visible=false;continue;}visivel++;corpo(b);}
    mede();}
  /* a pose vem depois de todas as outras do quadro */
  const _pa=V8.poseAll;V8.poseAll=function(dt){_pa(dt);if(!L.ok||!(dt>0)||player.zone!==Zn)return;dt=Math.min(dt,.05);for(const t of TP){const b=B[t];if(!b||!b.pron||!b.C.g.visible)continue;const eu=b===meu();if(!eu){b.ac=(b.ac||0)+dt;b.sk=(b.sk||0)+1;if(b.sk%(b.d>45?4:b.d>16?2:1))continue;}const d=eu?dt:Math.min(b.ac,.08);b.ac=0;if(b.est==='morto'&&b.tc>MOV.queda.dur+1&&b.pelo&&b.fim)continue;b.fim=b.est==='morto'&&b.tc>MOV.queda.dur+.9;b.pinta(d);let mao=null;if(eu&&modo&&b.p.m){player.pos.x=b.x;player.pos.z=b.z;ult=[b.x,b.z];mao=senta(b,b.p.m,ss(0,1,wR));}b.pelos(d,mao);}};
  const _tc=V8.tickCam;let sob=0;V8.tickCam=function(dt){sob+=((modo==='monta'||modo==='sobe'?1:0)-sob)*Math.min(1,(dt||0)*3);if(sob<.01||!P.g)return _tc(dt);const y=P.g.position.y,c=V8.cmd,d=c.dist;P.g.position.y=y+.86*sob*(1-(V8.fp||0));c.dist=d+1.7*sob;try{_tc(dt);}finally{P.g.position.y=y;c.dist=d;}};
  /* a câmera fica debaixo do telhado, ou fora dele */const yT=groundH(A.X,A.Z),_cb=V8.casaBate;V8.casaBate=(x,y,z)=>{if(_cb&&_cb(x,y,z))return true;const dx=x-A.X,dz=z-A.Z;if(dx*dx+dz*dz>64)return false;const q=A.local(x,z),h=y-yT,t=3.0-(q.z+2.7)*.195;return Math.abs(q.x)<4.5&&q.z>-5&&q.z<-.3&&h>t-.45&&h<t+.45;};
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);tique(dt);};
  const _so=V8.som;V8.som=function(n,x,z,o){if(/^sin(o|eta)/.test(n)&&L.tipo&&(!o||(o.v??1)>.3))sino={x,z,t:2.5};return _so.call(this,n,x,z,o);};

  /* ================= CARREGAR ================= */
  raiz=new THREE.Group();raiz.userData.keep=true;raiz.visible=false;scene.add(raiz);
  function comeca(){if(fase)return L.pronta;fase=1;const t0=performance.now();return L.pronta=(async()=>{const[Pk,Q,R]=await Promise.all([__pacote('cavalo'),__pacote('cavaleiro'),__pacote('vazios')]),TL=new THREE.TextureLoader(),tx=async(u,cor)=>{const x=await TL.loadAsync(u);x.wrapS=x.wrapT=THREE.RepeatWrapping;x.anisotropy=4;x.colorSpace=cor?THREE.SRGBColorSpace:THREE.NoColorSpace;return x;};TX={};
      await Promise.all([['couro',Q],['tabua',Q],['pedra',Q],['ferro',Q,'aco'],['viga',R],['feltro',R],['canhamo',R]].flatMap(([n,D,k=n])=>['c','n'].map(async c=>{TX[n+'-'+c]=await tx(D[k+'-'+c],c==='c');})));await pausa();
      A.monta(raiz,TX,await V8.gundar.desempacota(bytes(Pk.abrigo)));await pausa();for(const t of TP){B[t]=B[t]||new Bicho(t);await B[t].faz();B[t].baia();B[t].d=99;B[t].pinta(1/60);await pausa();}repoe();
      try{await renderer.compileAsync(raiz,camera,scene);}catch(x){}L.ms=performance.now()-t0|0;L.ok=1;})().catch(x=>{console.error('Cavalo',x);L.erro=String(x&&x.stack||x);});}
  /* o cavalo guardado volta para onde ficou */
  const repoe=()=>{larga();for(const t of TP)if(B[t]&&B[t].pron)B[t].baia();const b=meu();if(!b||!b.pron)return;if(L.x||L.z){b.x=L.x;b.z=L.z;b.yaw=L.yaw;const na=H(b.x-b.bx,b.z-b.bz)<.6;b.est=L.morto?'morto':na?'baia':'solto';}if(L.morto){b.clip='queda';b.tc=MOV.queda.dur;b.p0=null;}b.solta=1;b.gy=null;b.pelo=0;b.fim=0;if(L.volta&&!L.morto){L.volta=0;modo='monta';L.montado=1;wR=wM=1;b.est='montado';b.x=player.pos.x;b.z=player.pos.z;}};
  const CH=['fol','fome','sede','conf','hp','morto','feno','escova','x','z','yaw','ja'],_se=V8.saveExtra;V8.saveExtra=()=>({..._se(),cavalo:{tipo:L.tipo,carga:{...L.carga},montado:L.montado,...Object.fromEntries(CH.map(n=>[n,+(+L[n]||0).toFixed(3)]))}});
  const _ax=V8.applyExtra;V8.applyExtra=d=>{_ax(d);const q=d&&d.cavalo||{};L.tipo=F[q.tipo]?q.tipo:'';L.carga={};for(const n in q.carga||{})if(GOODS[n]&&q.carga[n]>0)L.carga[n]=q.carga[n]|0;for(const n of CH)L[n]=+q[n]||0;L.volta=q.montado?1:0;hAnt=null;larga();if(L.ok)repoe();};
  /* para os testes */Object.assign(L,{tique,comeca,B,F,compra,vende,arca,sobe,desce,cuida,assobia,meu,fere,repoe,confia,dirige:(x,z,m=1)=>{const f=()=>({x,z,mag:m});L._d=m?f:null;},modo:()=>modo,
    /* a pose de quem senta, para outro bicho (89zlv): b traz o corpo, a escala e o giro; c é a pose, w o quanto já sentou */senta:(b,c,w)=>{const l=lado;lado=1;try{return senta(b,c,w);}finally{lado=l;}},estado,golpeia:()=>tryAttack(),alvo:(x,z)=>makeEnemy(player.zone,x,z),quem:()=>player,corpo:()=>P,moedas:n=>{player.coins=n;},perto:()=>{const i=nearestInteract();return i&&i.label;},usa:()=>{const i=nearestInteract();if(i)i.fn();return i&&i.label;},inimigos:()=>enemies,mundo:A.mundo,A,altura:groundH,hora:h=>{dayCycle.hour=h;}});
}
