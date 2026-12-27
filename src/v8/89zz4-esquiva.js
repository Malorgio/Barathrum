/* ---------- ROLAMENTO E PASSO ATRÁS ----------
   Com direção, o corpo mergulha e rola por cima do ombro. Sem direção, dá um passo atrás sem virar as costas.
   Três coisas mandam: peso (armadura e carga), agilidade e fôlego. Elas mudam duração, distância, custo e o tempo em que nada acerta.
   Só o giro protege: levantar é tempo exposto. Golpe e nova esquiva esperam o pé firmar.
   rollT = parte protegida (todo o jogo já lê isso). O que vem depois, até T, é a recuperação, contada aqui.
   O corpo gira em torno da bacia e é apoiado pelo ponto mais baixo, então não flutua nem afunda, nem em ladeira. */
{
  const {clamp,mix}=V8,H=Math.hypot,PI=Math.PI,ss=(a,b,x)=>{const u=clamp((x-a)/(b-a),0,1);return u*u*(3-2*u);};
  const E=V8.esquiva={on:0,t:0,u:0,n:0,lado:1,W:0,tipo:'',c:null};let fila=null,seg=0,stA=null,vol=1;
  /* ================= CONTA ================= W: 0 leve, 1 pesado */
  const peso=()=>{if(V8.peso)return V8.peso.agora().W;const a=ARMORS[player.armor]||{roll:1},wa=clamp((1.12-a.roll)/.46,0,1),wc=ss(.45,1.10,encumbrance());return clamp(Math.max(wa*.92,wc)+.18*Math.min(wa,wc),0,1);};
  const conta=E.conta=tipo=>{const W=peso(),A=clamp((player.special&&player.special.A||5)-5,-4,7),so=player.st/Math.max(1,player.maxSt),can=1-ss(.05,.38,so);
    let T=mix(.70,1.12,W)*(1-.020*A)*(1+.15*can),inv=clamp(mix(.42,.31,W)*(1+.040*A)*(1-.26*can),.18,.58),D=mix(4.7,2.9,W)*(1+.028*A)*(1-.20*can)*clamp(survivalMul(),.6,1.1),custo=mix(15,28,W)*(1-.032*A);
    if(tipo==='passo'){T*=.74;inv*=.60;D*=.46;custo*=.55;}
    return{tipo,W,A,can,T,inv:Math.min(inv,T*.68),D,custo,solta:mix(.72,.86,W)};};
  E.classe=()=>{const W=peso();return encumbrance()>1.3?'só um passo, carga demais':W<.34?'leve':W<.74?'média':'pesada';};
  /* velocidade ao longo do movimento: arranca de uma vez e morre no agachamento */
  const perfil=x=>x<0||x>1?0:ss(-.05,.10,x)*(1-.95*ss(.42,1,x));let soma=0;for(let i=0;i<200;i++)soma+=perfil((i+.5)/200)/200;

  /* ================= POSES ================= u, giro, cintura, tronco, pescoço, [braço E x,z, cotovelo], [braço D], [coxa E, joelho], [coxa D, joelho], salto */
  const ROLA=[[0,.05,.20,.25,0,-.6,-.15,-.7,-.5,.15,-.8,-.65,1.05,.10,.70,0],
    [.10,.62,.36,.46,.12,-2.35,-.12,-.45,-2.05,.18,-.75,-.75,1.05,.38,.42,.09],
    [.23,1.85,.58,.70,.72,-2.05,-.30,-1.25,-1.55,.42,-1.65,-1.35,1.55,-.55,1.10,.03],
    [.38,3.30,.74,.78,.66,-1.25,-.22,-1.95,-1.15,.25,-2.00,-2.05,2.25,-1.90,2.15,0],
    [.53,4.85,.62,.62,.36,-.95,-.20,-1.60,-.85,.22,-1.70,-2.10,2.30,-1.75,2.30,0],
    [.68,6.05,.44,.46,-.12,-.85,-.30,-.70,-.55,.30,-1.15,-1.75,1.95,-.85,2.00,0],
    [.84,6.24,.26,.30,-.22,-.45,-.22,-.65,-.35,.24,-.85,-1.05,1.30,-.25,1.10,0],
    [1,6.283,.08,.10,-.05,-.10,-.10,-.35,-.05,.10,-.40,-.35,.50,.05,.35,0]];
  const PASSO=[[0,.06,.12,.14,-.08,-.4,-.15,-.9,-.35,.2,-.9,-.75,1.25,-.45,1.15,0],
    [.16,.02,.16,.20,-.15,-.75,-.30,-1.1,-.50,.38,-1.05,-.95,1.15,-.10,.75,.03],
    [.38,-.04,.22,.26,-.20,-.95,-.45,-1.0,-.55,.55,-.95,-1.05,.85,-.50,.85,.11],
    [.62,.10,.30,.34,-.28,-.75,-.38,-.95,-.45,.42,-.95,-1.15,1.60,-.55,1.55,0],
    [.82,.06,.18,.20,-.16,-.45,-.24,-.75,-.32,.26,-.80,-.70,1.10,-.30,.95,0],
    [1,0,.04,.06,0,-.10,-.10,-.35,-.05,.10,-.40,-.25,.40,.02,.30,0]];
  /* curva de Catmull-Rom entre as poses: passa por todas sem parar em nenhuma */
  const N=16,o=new Float32Array(N),amostra=(K,u)=>{let i=0;while(i<K.length-2&&u>K[i+1][0])i++;const a=K[Math.max(0,i-1)],b=K[i],c=K[i+1],d=K[Math.min(K.length-1,i+2)],h=c[0]-b[0],s=clamp((u-b[0])/h,0,1),s2=s*s,s3=s2*s;
    for(let k=1;k<N;k++){const m0=(c[k]-a[k])/Math.max(1e-4,c[0]-a[0])*h,m1=(d[k]-b[k])/Math.max(1e-4,d[0]-b[0])*h;o[k]=(2*s3-3*s2+1)*b[k]+(s3-2*s2+s)*m0+(-2*s3+3*s2)*c[k]+(s3-s2)*m1;}return o;};
  const OS=()=>{const J=P.J;return[P.hips,P.waist,P.torso,P.neck,P.armL,J.elbowL,P.armR,J.elbowR,P.legL,J.kneeL,J.ankleL,P.legR,J.kneeR,J.ankleR,J.wristL,J.wristR];};
  const Q=()=>new THREE.Quaternion(),ANT=Array.from({length:16},Q),posA=new THREE.Vector3(),_q=Q(),_e=new THREE.Euler(),_ax=new THREE.Vector3(),_p=new THREE.Vector3();
  const RAIO=[[()=>P.head,.12],[()=>P.neck,.09],[()=>P.torso,.13],[()=>P.hips,.13],[()=>P.armL,.09],[()=>P.armR,.09],[()=>P.J.elbowL,.05],[()=>P.J.elbowR,.05],[()=>P.J.wristL,.05],[()=>P.J.wristR,.05],[()=>P.J.kneeL,.07],[()=>P.J.kneeR,.07],[()=>P.J.ankleL,0],[()=>P.J.ankleR,0]];
  const pousa=(salto,w,hy0)=>{const g=P.g,m=P.m8,sc=g.scale.y||1,pe=m.hips+m.leg[1]+m.knee+m.ankle;g.updateMatrixWorld(true);let falta=-1e9;
    for(const[f,r]of RAIO){const b=f();if(!b)continue;b.getWorldPosition(_p);const chao=player.zone==='vila'?pisoH(_p.x,_p.z)+(g.position.y-pisoH(player.pos.x,player.pos.z)):g.position.y;falta=Math.max(falta,chao+(r||pe)*sc-_p.y);}
    P.hips.position.y+=falta/sc+salto;P.hips.position.y=mix(hy0,P.hips.position.y,w);};
  const posa=()=>{const c=E.c,u=E.u,L=OS();if(L.some(b=>!b)||!P.m8)return;const passo=c.tipo==='passo',v=amostra(passo?PASSO:ROLA,u),esp=E.lado<0;
    const ent=ss(0,.11,u),sai=player.rollT>0?1:1-ss(c.solta-.04,1,u);if(sai<=0)return;const hy0=player.rollT>0?posA.y:P.hips.position.y,ant=player.rollT>0||ent<1;
    /* cansado ou pesado: demora a subir, o tronco fica */const cai=ss(.60,.80,u)*(1-ss(.88,1,u))*(.22*c.can+.20*c.W);
    P.g.rotation.x=0;P.g.rotation.z=0;
    const r=(i,x,y,z)=>{_e.set(x,y,z);_q.setFromEuler(_e);if(ant&&ent<1)_q.slerp(ANT[i],1-ent);L[i].quaternion.slerp(_q,sai);};
    /* gira por cima de um ombro: o eixo entorta no meio da volta */const be=passo?0:.34*E.lado*Math.sin(PI*clamp(u/.7,0,1));_ax.set(Math.cos(be),0,Math.sin(be)).normalize();_q.setFromAxisAngle(_ax,v[1]);if(ent<1)_q.slerp(ANT[0],1-ent);if(sai>=1)L[0].quaternion.copy(_q);else L[0].quaternion.slerp(_q,sai);
    const tw=passo?.10*E.lado:.30*E.lado*Math.sin(PI*clamp(u/.6,0,1));r(1,v[2]+cai*.5,tw*.4,0);r(2,v[3]+cai,tw*.6,0);r(3,v[4]-cai*.6,0,0);
    const bE=esp?[v[8],-v[9],v[10]]:[v[5],v[6],v[7]],bD=esp?[v[5],-v[6],v[7]]:[v[8],v[9],v[10]],pE=esp?[v[13],v[14]]:[v[11],v[12]],pD=esp?[v[11],v[12]]:[v[13],v[14]];
    r(4,bE[0],0,bE[1]);r(5,bE[2],0,0);r(6,bD[0],0,bD[1]);r(7,bD[2],0,0);
    /* pé: ponta esticada no ar, sola no chão ao pousar */const th=v[1]>PI?v[1]-2*PI:v[1],chao=passo?1:Math.max(1-ss(.04,.16,u),ss(.56,.70,u)),pe=(a,b)=>mix(.55,clamp(-(a+b+th),-.75,.6),chao);
    r(8,pE[0],0,-.06);r(9,pE[1],0,0);r(10,pe(pE[0],pE[1]),0,0);r(11,pD[0],0,.06);r(12,pD[1],0,0);r(13,pe(pD[0],pD[1]),0,0);r(14,.05,0,0);r(15,-.05,0,0);
    P.hips.position.x*=1-sai;P.hips.position.z*=1-sai;pousa(v[15]*(1-.55*c.W)*ent,sai,hy0);P.g.updateMatrixWorld(true);};

  /* ================= COMEÇA ================= */
  const vivo=()=>E.on&&E.t<E.c.T,preso=()=>vivo()&&E.u<E.c.solta;
  const _tr=tryRoll,_md=moveDir;
  const comeca=()=>{
    if(started&&!player.dead&&!player.swimming&&preso()){fila={f:comeca,t:.32,d:dir()};return;}
    if(!started||player.dead||player.swimming||player.healT>0||player.rollT>0||V8.montaria&&V8.montaria.montado)return V8.montaria&&V8.montaria.montado?_tr():undefined;
    if(player.atkT>0||player.hurtT>.18)return;/* o golpe dado é golpe pago: 70 guarda o toque por um instante */
    const f=fila&&fila.d||dir(),demais=encumbrance()>1.3,tipo=!f||demais?'passo':'rola',c=conta(tipo);
    if(player.st<c.custo*.30){flashPrompt('Sem fôlego.');return;}
    if(player.st<c.custo){c.can=1;c.T*=1.10;c.D*=.82;c.inv*=.85;}/* o último fôlego paga uma esquiva ruim */
    player.st=Math.max(0,player.st-c.custo);stA=player.st;seg=c.T+mix(.30,.62,c.W);
    let dx,dz;if(f){const l=H(f.x,f.z)||1;dx=f.x/l;dz=f.z/l;}else{dx=-Math.sin(player.yaw);dz=-Math.cos(player.yaw);}
    if(tipo==='rola')player.yaw=Math.atan2(dx,dz);
    OS().forEach((b,i)=>{if(b)ANT[i].copy(b.quaternion);});if(P.hips)posA.copy(P.hips.position);
    let k=1;if(player.zone==='vila')k=clamp(1-(groundH(player.pos.x+dx*3,player.pos.z+dz*3)-groundH(player.pos.x,player.pos.z))*.11,.70,1.18);
    Object.assign(E,{on:1,t:0,u:0,c,dx,dz,k,tipo,n:E.n+1,lado:-E.lado,som:0});player.rollDur=player.rollT=c.inv;anda(0);if(onboarding)onboarding.rolled=true;player.blocking=false;player.charging=false;};
  const dir=()=>{const f=moveDirCru();return f.mag>.1&&(f.x||f.z)?{x:f.x,z:f.z}:null;};
  let cru=_md;const moveDirCru=()=>moveDir===minha?cru():moveDir();
  /* enquanto o pé não firma, a vontade de andar espera */
  const minha=()=>preso()&&player.rollT<=0?{x:0,z:0,mag:0}:cru();moveDir=minha;
  tryRoll=comeca;
  const _ta=tryAttack;tryAttack=function(h,c){if(preso()&&player.rollT<=0){fila={f:()=>tryAttack(h,c),t:.32};return;}return _ta(h,c);};

  /* ================= TEMPO ================= */
  const anda=dt=>{const c=E.c,x=E.u/.84,v=c.D*E.k*perfil(x)/(soma*.84*c.T);/* com rollT zerado o jogo freia sozinho: a conta devolve o que ele tira */const z=player.rollT>0?1:Math.exp(10*dt);player.vel.x=E.dx*v*z;player.vel.z=E.dz*v*z;};
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);if(!(dt>0))return;
    if(seg>0){seg-=dt;const d=player.st-stA;if(d>0&&d<dt*45)player.st=stA;else stA=player.st;}
    if(E.on){E.t+=dt;const c=E.c,u=E.u=Math.min(1,E.t/c.T),q=player.pos;if(player.dead||player.swimming||player.hurtT>0&&player.rollT<=0&&E.t>c.inv){E.on=0;fila=null;}
      else{if(u<c.solta)anda(dt);
        /* ombro no chão, depois o pé */const a=player.armor,fe=a==='placa'?1:a==='malha'?.75:0;
        if(E.som<1&&u>(c.tipo==='passo'?.55:.25)){E.som=1;V8.som('queda',q.x,q.z,{v:mix(.16,.42,c.W)*(c.tipo==='passo'?.6:1),rate:mix(1.25,.86,c.W)});V8.poeira(q.x,q.z,c.tipo==='passo'?3:mix(5,11,c.W)|0);if(fe)V8.som(a==='placa'?'chapa':'malha',q.x,q.z,{v:.42*fe,rate:.95});if(c.W>.7)camShake=Math.max(camShake,.10);}
        if(E.som===1&&c.tipo==='rola'&&u>.64){E.som=2;V8.som('queda',q.x,q.z,{v:mix(.08,.24,c.W),rate:mix(1.5,1.1,c.W)});if(fe)V8.som('malha',q.x,q.z,{v:.24*fe,rate:1.08});}
        if(u>=1)E.on=0;}}
    if(fila){fila.t-=dt;if(!preso()){const f=fila;f.f();fila=null;}else if(fila.t<=0)fila=null;}};
  const _pa=V8.poseAll;V8.poseAll=function(dt){_pa(dt);if(E.on&&!player.dead)posa();};E.posa=posa;E.peso=peso;E.preso=preso;
}
