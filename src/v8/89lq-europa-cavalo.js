/* ---------- V8.60f — EUROPA ESQUECIDA: O CAVALO DO ANEL ----------
   Ficha 31 (docs/EUROPA-ESQUECIDA.md): "Ninguém. Um cavalo sem dono pasta dentro." Na prévia aprovada ele pasta junto às marcas das casas.
   O corpo é o do abrigo (88yk), pelagem de aldeia: baio, baixo, manta velha e corda partida. Não se monta e não se compra: é de ninguém.
   Pasta, levanta a cabeça quando alguém chega, vira de lado e se afasta uns passos; nunca sai do anel. Só existe a menos de 170 m. */
if(V8.cavalo&&V8.europa){
  const E=V8.europa,G=V8.cavalo,{MOV,li,lm,mm,TIPOS,PATAS}=G,H=Math.hypot,PI=Math.PI,GR=PI/180,Zn='vila',T='aldeia';
  const volta=a=>Math.atan2(Math.sin(a),Math.cos(a)),mix=(a,b,t)=>a+(b-a)*t,cl=(v,a,b)=>v<a?a:v>b?b:v,ss=(a,b,x)=>{const t=cl((x-a)/(b-a),0,1);return t*t*(3-2*t);};
  /* no referencial do Anel (centro do barranco): onde pasta, e até onde vai. O barranco tem 62 m de raio */
  const CASA={x:7.5,z:9.5,yaw:-1.1},RAIO=38,RI=62;
  const es=TIPOS[T].es*(V8.REGUA||1),G_={};{const o=G.ossos('viagem');for(const n of PATAS){const q=o['cas'+n[0]+n[1]][1];G_[n]=[q[0],q[2]-.004];}}
  const bytes=t=>{const s=atob(t),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u;},folga=()=>new Promise(r=>setTimeout(r));
  const K=V8.europaCavalo={fase:0,ok:0,x:0,z:0,yaw:0};
  let P=null,C=null,cr=null,FC=null,O={x:0,y:0,z:0},gy=null,inc=0,tP=Math.random()*9,ph=0,wA=0,v=0,alvo=0,susto=0,tEsp=4,pelo=0,it=null;
  const acha=()=>P||(P=(E.L||[]).find(q=>q.id==='anel'));
  async function faz(){K.fase=1;const t0=performance.now();
    const[Pk,Q,R]=await Promise.all([__pacote('cavalo'),__pacote('cavaleiro'),__pacote('vazios')]),TL=new THREE.TextureLoader(),TX={};
    const tx=async(u,cor)=>{const x=await TL.loadAsync(u);x.wrapS=x.wrapT=THREE.RepeatWrapping;x.anisotropy=4;x.colorSpace=cor?THREE.SRGBColorSpace:THREE.NoColorSpace;return x;};
    await Promise.all([['couro',Q],['ferro',Q,'aco'],['feltro',R],['canhamo',R]].flatMap(([n,D,k=n])=>['c','n'].map(async c=>{TX[n+'-'+c]=await tx(D[k+'-'+c],c==='c');})));await folga();
    C=new G.Corpo(G.ossos(T));C.tipo=T;C.veste(await V8.gundar.desempacota(bytes(Pk[T])),G.materias(TX,T));C.g.scale.setScalar(es);C.g.traverse(o=>{o.userData.keep=true;});await folga();
    cr=new G.Crina(T,C,{},.6);cr.m.userData.keep=true;cr.m.castShadow=false;
    const raiz=new THREE.Group();raiz.name='cavalo do Anel';raiz.userData.keep=true;raiz.add(C.g,cr.m);scene.add(raiz);K.raiz=raiz;
    FC={def:C.def,pos:null,rot:null,ponto:(b,p)=>C.ponto(b,p),g:{matrixWorld:new THREE.Matrix4(),updateMatrixWorld(){}}};
    const p=acha();K.x=p.x+CASA.x;K.z=p.z+CASA.z;K.yaw=CASA.yaw;alvo=K.yaw;pinta(1/60,99);
    it=addInteract(Zn,K.x,K.z,3.2,'Olhar o cavalo',()=>showDialogue('O cavalo do Anel','Sem marca de dono no couro e sem ferro novo nos cascos. A corda do cabresto está partida rente, como quem puxou até romper. Ele deixa você chegar perto, mas não deixa pegar.'));
    try{await renderer.compileAsync(raiz,camera,scene);}catch(x){}K.ms=performance.now()-t0|0;K.ok=1;}
  /* a pose: pastar e olhar, misturados; andar a passo quando se afasta */
  function pose(dt,d){tP=(tP+dt)%10;const olha=ss(16,9,d)*1,come=1-olha;
    const q0=li(MOV.parado.f(tP),MOV.comer.f(tP%8),come*.92),mq0=mm({});
    wA+=((v>.15?1:0)-wA)*(1-Math.exp(-dt*5));if(wA<.004)wA=0;if(!wA){q0.m=mq0;return q0;}
    const m=MOV.passo;ph=(ph+dt*Math.max(.35,v/(m.v*es))/m.dur)%1;const q1=m.f(ph*m.dur),e=v/(m.v*es);for(const n of PATAS){const f=q1.F[n];f.p[2]*=e;f.p[1]*=mix(.72,1,Math.min(1,e));}
    const o=li(q0,q1,wA);o.m=lm(mq0,q1.m||mq0,wA);return o;}
  function pinta(dt,d){const p0=pose(dt,d),p={...p0,F:{}},hs={};let ym=0;const s=Math.sin(K.yaw),c=Math.cos(K.yaw);
    for(const n of PATAS){const f=p0.F[n],lx=G_[n][0]+f.p[0],lz=G_[n][1]+f.p[2],X=K.x+(lx*c+lz*s)*es,Z=K.z+(-lx*s+lz*c)*es,h=groundH(X,Z);hs[n]=h;ym+=h/4;p.F[n]={...f,p:[...f.p]};}
    gy=gy===null||Math.abs(gy-ym)>2?ym:mix(gy,ym,1-Math.exp(-dt*4));
    const i=((hs.FE+hs.FD)-(hs.TE+hs.TD))/2/(1.154*es);inc=mix(inc,cl(i,-.6,.6),1-Math.exp(-dt*7));const a=Math.atan(inc)/GR;
    for(const n of PATAS)p.F[n].p[1]+=cl((hs[n]-gy)/es,-.45,.45);p.b=[p.b[0]-a*.85,p.b[1],p.b[2]];p.r=[p.r[0],p.r[1]-.35*inc-Math.abs(inc)*.06,p.r[2]];p.n1=[p.n1[0]+a*.5,p.n1[1],p.n1[2]];
    C.g.position.set(K.x,gy,K.z);C.g.rotation.y=K.yaw;G.poseC(C,p);C.g.updateMatrixWorld(true);}
  /* a crina segue o pescoço; o chão dela é deslocado para perto da origem, como no abrigo */
  function pelos(dt,d){cr.m.visible=d<90;C.detalhe(d>9?1:0);if(d>38&&pelo)return;
    const nx=Math.round(K.x/64)*64,nz=Math.round(K.z/64)*64;if(nx!==O.x||nz!==O.z||Math.abs(gy-O.y)>.02){const dx=O.x-nx,dz=O.z-nz;if(dx||dz)for(const g of cr.G)for(let j=0;j<g.n;j++)for(const q of[g.P[j],g.O[j]]){q.x+=dx;q.z+=dz;}O.x=nx;O.z=nz;O.y=gy;}
    FC.pos=C.pos;FC.rot=C.rot;FC.g.matrixWorld.copy(C.g.matrixWorld);const m=FC.g.matrixWorld.elements;m[12]-=O.x;m[13]-=O.y;m[14]-=O.z;cr.m.position.set(O.x,O.y,O.z);
    const longe=!pelo||cr.G[0].P[0].distanceTo(new THREE.Vector3(K.x-O.x,1.5,K.z-O.z))>6;if(longe){cr.poe(FC);pelo=1;}else cr.anda(FC,Math.min(dt,.034));}
  /* para onde vai: longe de quem chega, perto do capim das casas, dentro do barranco */
  function decide(dt,d){const p=P,px=player.pos.x,pz=player.pos.z,lx=K.x-p.x,lz=K.z-p.z,dc=H(lx,lz);tEsp-=dt;
    if(d<4.2||(V8.ritmo&&V8.ritmo()>4&&d<11)){susto=3+Math.random()*2;alvo=Math.atan2(K.x-px,K.z-pz)+(Math.random()-.5)*.6;if(Math.random()<.02)V8.som('cavalo',K.x,K.z,{v:.35,max:60});}
    if(dc>RAIO||dc>RI-9){alvo=Math.atan2(CASA.x-lx,CASA.z-lz);susto=Math.max(susto,1.2);}
    susto=Math.max(0,susto-dt);let vq=susto>0?1.45:0;
    if(!susto&&tEsp<0){tEsp=6+Math.random()*10;if(Math.random()<.35){alvo=K.yaw+(Math.random()-.5)*1.6;susto=1.4;}}
    v=mix(v,vq,1-Math.exp(-dt*2.2));K.yaw=volta(K.yaw+cl(volta(alvo-K.yaw),-1.1*dt,1.1*dt));
    if(v>.02){const q={x:K.x+Math.sin(K.yaw)*v*dt,y:0,z:K.z+Math.cos(K.yaw)*v*dt},x0=q.x,z0=q.z;collide(q,.9);if(H(q.x-x0,q.z-z0)>.02)alvo=K.yaw+1.4;K.x=q.x;K.z=q.z;}
    if(it){it.x=K.x;it.z=K.z;}}
  const _t=V8.tickWorld;V8.tickWorld=function(dt){_t(dt);const p=acha();if(!p||!(dt>0))return;const na=player.zone===Zn,D=H(player.pos.x-p.x,player.pos.z-p.z);
    if(!K.fase){if(na&&D<170&&p.ok)faz().catch(x=>{console.error('Cavalo do Anel',x);K.erro=String(x&&x.stack||x);});return;}
    if(!K.ok)return;const vis=na&&D<170;K.raiz.visible=vis;if(!vis)return;dt=Math.min(dt,.05);const d=H(player.pos.x-K.x,player.pos.z-K.z);decide(dt,d);pinta(dt,d);pelos(dt,d);};
}
