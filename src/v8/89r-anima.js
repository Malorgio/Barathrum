/* ---------- ANIMAÇÕES DE REFERÊNCIA NO CORPO DE BARATHRUM ----------
   Os clipes de 89q (Quaternius, CC0) guardam onde ficam as juntas; aqui elas viram
   rotações dos 17 ossos do corpo (40-corpo): bacia e coluna por base ortonormal, braços e
   pernas por direção com torção do plano do cotovelo e do joelho, pé pela ponta. A pose do
   clipe se mistura por cima da passada (50-andar) com um peso de 0 a 1, por pessoa.
   Uso: V8.anima.toca(corpo,'GroundSit_Enter',{depois:'GroundSit_Idle_Loop'}), .solta(corpo). */
{
  const D=V8.ANIMA_DADOS;if(!D)throw new Error('89q faltando');
  const NJ=D.juntas.length,IX={};D.juntas.forEach((n,i)=>IX[n]=i);
  const CL={};for(const n in D.b64){const b=atob(D.b64[n]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);
    CL[n]={a:new Int16Array(u.buffer),n:D.quadros[n],dur:(D.quadros[n]-1)/D.fps};}
  const V=()=>new THREE.Vector3(),Q=()=>new THREE.Quaternion();
  /* régua do clipe: comprimento da perna e altura do tornozelo em pé (Idle_Loop, quadro 0) */
  const R0=(()=>{const a=CL.Idle_Loop.a,g=(j,c)=>a[IX[j]*3+c]/8000;const dx=g('qual',0)-g('torl',0),dy=g('qual',1)-g('torl',1),dz=g('qual',2)-g('torl',2);return{L:Math.hypot(dx,dy,dz),y:g('torl',1)};})();
  const p={};for(const n of D.juntas)p[n]=V();
  const amostra=(c,t,loop)=>{let f=t*D.fps;if(loop)f=((f%(c.n-1))+(c.n-1))%(c.n-1);else f=Math.max(0,Math.min(c.n-1,f));
    const i=Math.floor(f),j=Math.min(c.n-1,i+1),u=f-i,A=c.a;
    for(let k=0;k<NJ;k++){const a=(i*NJ+k)*3,b=(j*NJ+k)*3,o=p[D.juntas[k]];o.set(A[a]+(A[b]-A[a])*u,A[a+1]+(A[b+1]-A[a+1])*u,A[a+2]+(A[b+2]-A[a+2])*u).multiplyScalar(1/8000);}};
  const _a=V(),_b=V(),_c=V(),_d=V(),_m=new THREE.Matrix4(),_q=Q(),_q2=Q(),_q3=Q(),_y=new THREE.Vector3(0,1,0),_dn=new THREE.Vector3(0,-1,0),_e=new THREE.Euler();
  const _q4=Q(),QH=Q(),QW=Q(),QT=Q(),QA=Q(),QB=Q(),QL=Q();
  /* base: direita (+x) e cima (+y) dadas; frente = x × y */
  const base=(q,dir,cima)=>{const x=_a.copy(dir).normalize(),y=_b.copy(cima).addScaledVector(x,-cima.dot(x)).normalize(),z=_c.crossVectors(x,y);_m.makeBasis(x,y,z);return q.setFromRotationMatrix(_m);};
  /* osso pendurado (repouso apontando -y): aponta para d (no espaço do pai), dobra a junta seguinte na direção de f */
  const pendura=(q,d,f,dobraFrente)=>{q.setFromUnitVectors(_dn,_a.copy(d).normalize());_q3.copy(q).invert();const l=_b.copy(f).applyQuaternion(_q3);
    const al=dobraFrente?Math.atan2(l.x,l.z):Math.atan2(-l.x,-l.z);_q4.setFromAxisAngle(_y,al);return q.multiply(_q4);};
  /* ângulo de dobra em x, no espaço do osso pai já posto: Rx(θ)(0,-1,0)=(0,-cosθ,-sinθ) */
  const dobra=(qPaiMundo,f)=>{_q3.copy(qPaiMundo).invert();const l=_a.copy(f).applyQuaternion(_q3);return Math.atan2(-l.z,-l.y);};
  const mistura=(o,q,w)=>{if(w>=.999)o.quaternion.copy(q);else o.quaternion.slerp(q,w);};

  function aplica(k,w){const m=k.m8,J=k.J;if(!m||!J)return;
    /* o clipe vai para as medidas deste corpo: a perna do clipe vira a perna dele, o tornozelo pousa onde o dele pousa */
    const LL=-(m.knee+m.ankle),S=LL*.995/R0.L,Ar=m.hips+m.leg[1]-LL;
    for(const n of D.juntas){const o=p[n];o.x*=S;o.z*=S;o.y=Ar+(o.y-R0.y)*S;}
    /* em pé, a base do clipe é larga para estes corpos: os pés chegam para perto do quadril */
    if(k.an&&/^Idle/.test(k.an.nome))for(const s of['l','r']){const hx=p['qua'+s].x;for(const j of['tor','bico','polo'])p[j+s].x=hx+(p[j+s].x-hx)*.55;}
    /* bacia: meio dos quadris, girada pela linha entre eles */
    const mh=_d.copy(p.qual).add(p.quar).multiplyScalar(.5);
    k.hips.position.x+=(mh.x-k.hips.position.x)*w;k.hips.position.y+=(mh.y-m.leg[1]-k.hips.position.y)*w;k.hips.position.z+=(mh.z-k.hips.position.z)*w;
    base(QH,_c.copy(p.quar).sub(p.qual).setY(0),_y);mistura(k.hips,QH,w);
    /* coluna: cima = raiz→col1, direita = ombro esq.→dir.; 45% na cintura, 55% no tronco */
    const up=V().copy(p.col1).sub(p.raiz),rt=V().copy(p.ombr).sub(p.ombl);base(QT,rt,up);
    _q.copy(k.hips.quaternion).invert().multiply(QT);QW.identity().slerp(_q,.45);mistura(k.waist,QW,w);
    _q2.copy(QW).invert().multiply(_q);mistura(k.torso,_q2,w);
    k.g.updateMatrixWorld(true);
    const qg=_q.copy(k.g.quaternion).invert();
    const emG=(o,qq)=>qq.copy(qg).multiply(o.getWorldQuaternion(QL));
    /* braços */
    for(const s of['l','r']){const arm=s==='l'?k.armL:k.armR,el=s==='l'?J.elbowL:J.elbowR,wr=s==='l'?J.wristL:J.wristR;if(!arm||!el)continue;
      const d=V().copy(p['cot'+s]).sub(p['omb'+s]),f=V().copy(p['pun'+s]).sub(p['cot'+s]),h=V().copy(p['mao'+s]).sub(p['pun'+s]);
      const qt=emG(k.torso,QA),qi=QB.copy(qt).invert();d.applyQuaternion(qi);f.applyQuaternion(qi);
      /* saia larga: o braço que pende abre um pouco, para a mão não afundar no pano */
      if(k.spec8&&k.spec8.traje&&k.spec8.traje.corpo!=='tunica'&&d.y<0){const g=s==='l'?-1:1;d.x+=g*.055;d.z+=.03;f.x+=g*.075;f.z+=.13;}
      pendura(_q2,d,f,true);mistura(arm,_q2,w);arm.updateMatrixWorld(true);
      const qa=emG(arm,QA);const b=dobra(qa,V().copy(p['pun'+s]).sub(p['cot'+s]));_e.set(Math.min(0,b),0,0);_q2.setFromEuler(_e);mistura(el,_q2,w);
      if(wr){el.updateMatrixWorld(true);const qe=emG(el,QA);const c=dobra(qe,h);_e.set(Math.max(-.9,Math.min(.9,c)),0,0);_q2.setFromEuler(_e);mistura(wr,_q2,w*.7);}}
    /* pernas: joelho por dois ossos e polo, tornozelo pela ponta do pé */
    const a=-m.knee,bb=-m.ankle;
    for(const s of['l','r']){const leg=s==='l'?k.legL:k.legR,kn=s==='l'?J.kneeL:J.kneeR,an=s==='l'?J.ankleL:J.ankleR;if(!leg||!kn)continue;
      const H=leg.getWorldPosition(V()).applyMatrix4(_m.copy(k.g.matrixWorld).invert());
      const T=V().copy(p['tor'+s]),Po=V().copy(p['polo'+s]),toe=V().copy(p['bico'+s]).sub(p['tor'+s]);
      const ht=V().copy(T).sub(H);let dd=ht.length();const mx=(a+bb)*.999;if(dd>mx){ht.multiplyScalar(mx/dd);dd=mx;T.copy(H).add(ht);}
      const n=V().copy(ht).normalize(),pl=V().copy(Po).sub(H);pl.addScaledVector(n,-pl.dot(n)).normalize();
      const ca=Math.max(-1,Math.min(1,(a*a+dd*dd-bb*bb)/(2*a*dd))),sa=Math.sqrt(1-ca*ca);
      const K=V().copy(H).addScaledVector(n,a*ca).addScaledVector(pl,a*sa);
      const th=V().copy(K).sub(H),sh=V().copy(T).sub(K);
      const qh=emG(k.hips,QA),qi=QB.copy(qh).invert();th.applyQuaternion(qi);sh.applyQuaternion(qi);
      pendura(_q2,th,sh,false);mistura(leg,_q2,w);leg.updateMatrixWorld(true);
      const ql=emG(leg,QA);const kb=dobra(ql,V().copy(T).sub(K));_e.set(Math.max(0,kb),0,0);_q2.setFromEuler(_e);mistura(kn,_q2,w);
      if(an){kn.updateMatrixWorld(true);const qk=emG(kn,QA);_q3.copy(qk).invert();const l=toe.applyQuaternion(_q3);_e.set(Math.atan2(-l.y,Math.hypot(l.x,l.z)),0,0);_q2.setFromEuler(_e);mistura(an,_q2,w);}}
    /* o pescoço devolve metade da inclinação do tronco: a cabeça olha para a frente */
    if(k.neck){_e.setFromQuaternion(k.torso.quaternion);_e.set(-_e.x*.35,0,0);_q2.setFromEuler(_e);k.neck.quaternion.slerp(_q2,w*.6);}
  }

  /* estado por corpo: clipe, tempo, peso e o que vem depois */
  const VIVOS=new Set();
  const toca=(k,nome,o={})=>{if(!CL[nome])return;const a=k.an||(k.an={w:0});Object.assign(a,{nome,t:o.t||0,loop:o.loop??/_Loop$/.test(nome),depois:o.depois||null,alvo:o.peso??1,vel:o.vel||1,entra:o.entra||.25,fim:o.fim||null,bracos:o.bracos??true});VIVOS.add(k);};
  const solta=(k,dur=.35)=>{if(k.an){k.an.alvo=0;k.an.entra=dur;}};
  /* uma pose só, num corpo só, sem o resto do mundo andar: é o que o retrato da criação usa */
  const posa=(k,nome,t)=>{if(!CL[nome]||!k.m8)return;const an=k.an;k.an={nome,w:0};amostra(CL[nome],t,true);aplica(k,1);k.an=an;};
  V8.anima={posa,toca,solta,clipes:CL,ativo:k=>!!(k.an&&k.an.w>.01),nome:k=>k.an&&k.an.w>.01?k.an.nome:null};

  const _p=V8.poseAll;
  V8.poseAll=function(dt){_p(dt);if(!(dt>0))return;dt=Math.min(dt,.05);
    for(const k of VIVOS){const a=k.an;if(!a||!k.g||!k.g.parent){VIVOS.delete(k);continue;}
      a.w+=Math.sign(a.alvo-a.w)*Math.min(Math.abs(a.alvo-a.w),dt/Math.max(.05,a.entra));
      if(a.w<=.001&&a.alvo===0){VIVOS.delete(k);continue;}
      const c=CL[a.nome];a.t+=dt*a.vel;
      if(!a.loop&&a.t>=c.dur){if(a.depois){const d=a.depois;a.nome=d;a.t=0;a.loop=/_Loop$/.test(d);a.depois=null;}else{a.t=c.dur;if(a.fim){const f=a.fim;a.fim=null;f();}}}
      amostra(CL[a.nome],a.t,a.loop);
      const bra=a.bracos;if(!bra){/* guarda os braços da passada */k._ba=k._ba||[Q(),Q(),Q(),Q()];k._ba[0].copy(k.armL.quaternion);k._ba[1].copy(k.armR.quaternion);k._ba[2].copy(k.J.elbowL.quaternion);k._ba[3].copy(k.J.elbowR.quaternion);}
      /* em descanso o clipe só empresta o olhar e a respiração: bacia, pernas e metade do tronco continuam da passada, que sabe o povo, o ofício e o estado de cada um */
      const de=/^Idle/.test(a.nome)?[k.hips,k.legL,k.legR,k.J.kneeL,k.J.kneeR,k.J.ankleL,k.J.ankleR,k.waist,k.torso,k.neck]:null;if(de){k._bd=k._bd||de.map(()=>Q());k._bp=k._bp||k.hips.position.clone();de.forEach((b,i)=>b&&k._bd[i].copy(b.quaternion));k._bp.copy(k.hips.position);}
      aplica(k,ss(a.w));
      if(de){de.forEach((b,i)=>b&&b.quaternion.slerp(k._bd[i],i<7?1:i<9?.6:.4));k.hips.position.copy(k._bp);}
      if(!bra){k.armL.quaternion.copy(k._ba[0]);k.armR.quaternion.copy(k._ba[1]);k.J.elbowL.quaternion.copy(k._ba[2]);k.J.elbowR.quaternion.copy(k._ba[3]);}}
  };
  /* parados: moradores e o jogador respiram, olham em volta, cansam; andar volta à passada */
  const IDLE=['Idle_Loop','Idle_Loop','Idle_LookAround_Loop'];
  const quieto=(k,dt,pode,lista,bracos)=>{const v=k.gs?k.gs.v:9,a=k.an;if(a&&a.alvo>0&&!/^Idle/.test(a.nome))return;
    if(!pode||v>.12){k._q=0;if(a&&a.alvo>0&&/^Idle/.test(a.nome))solta(k,.22);return;}
    k._q=(k._q||0)+dt;if(k._q<.6)return;
    if(!a||a.alvo===0||(/^Idle/.test(a.nome)&&(k._tt=(k._tt||0)-dt)<=0)){k._tt=8+Math.random()*7;
      toca(k,lista[Math.floor(Math.random()*lista.length)],{t:Math.random()*3,entra:a&&a.w>.5?.8:.45,bracos,vel:.85+Math.random()*.25});}};
  let tq=0;
  V8.anima.quietos=function(dt){tq+=dt;const px=player.pos.x,pz=player.pos.z;
    quieto(P,dt,!(P.gs&&(P.gs.gu>.02||P.gs.fe>.05||P.gs.fr>.05))&&!(V8.agacha>.05)&&!V8.gestoOn&&!player.dead&&player.atkT<=0&&!player.blocking&&player.rollT<=0&&!player.charging,['Idle_Loop','Idle_Loop','Idle_LookAround_Loop'],false);
    for(const o of villagers){const k=o.k;if(!k||!k.g||!k.g.parent||!k.m8)continue;const d=Math.hypot(k.g.position.x-px,k.g.position.z-pz);
      quieto(k,dt,!o.dead&&!(o.atkT>0)&&!(o.hurtT>0)&&d<22&&k.g.visible,IDLE,!k.tool);}};
  const _pa=V8.poseAll;V8.poseAll=function(dt){if(dt>0)V8.anima.quietos(Math.min(dt,.05));_pa(dt);
    /* o herói parado: por cima do clipe, o tronco abre, os braços descolam do corpo e a cabeça sobe */
    if(dt>0&&P.an&&/^Idle/.test(P.an.nome)&&P.an.w>.01&&!player.dead){const h=.45*ss(Math.min(1,P.an.w));/* o clipe agora entra pela metade */P.torso.rotateX(-.085*h);P.waist&&P.waist.rotateX(-.02*h);if(P.neck)P.neck.rotateX(.055*h);P.armL.rotateZ(-.07*h);P.armR.rotateZ(.07*h);P.armL.rotateX(.07*h);P.armR.rotateX(.07*h);}};
  const ss=t=>t*t*(3-2*t);
}
