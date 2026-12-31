/* ---------- ASSASSINOS DE EMBOSCADA: TOCAIA, BANDO E FIM ----------
   Ficha em docs/INIMIGOS-COMBATE.md, seção 3. Corpos e movimentos saem da prévia aprovada (88yc).
   Quatro: um chama na estrada, dois fecham pelos lados, um fica no alto com a besta. No máximo dois atacam ao mesmo tempo.
   Sempre há um sinal antes. Dá para pagar, para desmascarar quem chama, ou para lutar. Com dois caídos, somem.
   Ligado no jogo normal desde 25/12/2026, com o sim de Felipe. */
V8.molde('assassinos',COPIA=>{
  const G=V8.emboscada,K=V8.cavaleiro,{V,eul,mix,clamp,ss,soma,respira}=K,{MOV,GD,EXTRA,rente,corre,VR,CR,VC,CC,VP,TROCA,ESCALAS,LAM,poseE,prende,estica,nuvem,junto,muda,caido}=G,RG=V8.REGUA,H=Math.hypot,PI=Math.PI,Zn='vila',GR=PI/180;
  const volta=a=>((a+PI)%(2*PI)+2*PI)%(2*PI)-PI,sorte=(a,b)=>a+(b-a)*Math.random(),chao=(x,z)=>groundH(x,z),LONGE=V(0,-60,0),HP=60,PO=25;
  /* o lugar: um trecho de qualquer estrada da ilha, dado pelo território (89zyb). ALTO = lado mais alto, onde fica a besta.
     f = metros ao longo da estrada, l = metros para o lado. Sem trecho, o bando não existe em parte alguma */
  let RUA=null,ALTO=1;const LA=1e7,O={x:LA,z:LA,yaw:0},pt=(f,l)=>{if(!RUA)return{x:O.x,z:O.z,yaw:0};const[X,Z,n]=RUA.r,s=f<0?-1:1;let i=RUA.i,m=Math.abs(f),x=X[i],z=Z[i];
    while(m>0&&i+s>=0&&i+s<n){const d=H(X[i+s]-X[i],Z[i+s]-Z[i])||1e-6,u=Math.min(1,m/d);x=X[i]+(X[i+s]-X[i])*u;z=Z[i]+(Z[i+s]-Z[i])*u;m-=d;if(u<1)break;i+=s;}
    const a=Math.max(0,i-1),b=Math.min(n-1,i+1),dx=X[b]-X[a],dz=Z[b]-Z[a],k=H(dx,dz)||1,w=l*ALTO;return{x:x-dz/k*w,z:z+dx/k*w,yaw:Math.atan2(dx,dz)};};
  const TIPO=[{n:'Estranho na estrada',c:0,cor:0,casa:[0,0]},{n:'Redeiro',c:1,cor:1,casa:[-5,-6.5]},{n:'Besteira',c:2,cor:2,casa:[3,9.5]},{n:'Cortador',c:0,cor:3,casa:[-4,6.5]}];
  const L=(COPIA?{}:V8).assassinos={L:[],ok:0,ms:0,mortos:0,revistados:0,pago:0,fugiu:0,levado:0,X:O.x,Z:O.z,arv:[],ativo:0};
  /* ================= GOLPES ================= de, até (s); dano em % da vida */
  const GOLPES={corte:[[.42,.60,11,{sangra:4,apara:1}]],dois:[[.44,.60,9,{sangra:3,apara:1}],[.68,.83,9,{sangra:3,apara:1}]],salto:[[.84,1.12,20,{joga:1}]],costas:[[.60,.74,26,{sangra:8}]],machadinha:[[.58,.80,14,{apara:1,joga:.6}]]};
  const MIRA={corte:.42,dois:.62,salto:.58,costas:.56,machadinha:.55,cinza:.50,rede:.64,besta:.72},ATAQ=new Set(Object.keys(MIRA));
  const RET=['bacia','peE','peD','maoD','maoE','bp'],desl=(p,x,z)=>{const q={...p};for(const c of RET){const a=p[c].slice();a[0]+=x;a[2]+=z;q[c]=a;}return q;};
  const T_=.62,AP=.64;let raiz=null,fase=0,vez=0,ult=9,emp=null,preso=null,cego=0,veu=null,sinal=0,sinalT=0,fala=0,falou=0,est='tocaia',fugaT=0,po=null,poT=9,ant=null;

  const barra=(ax,az,bx,bz,f=0)=>{let m=2;const dx=bx-ax,dz=bz-az,l2=dx*dx+dz*dz||1;for(const o of L.arv){const r=o.r*.92+f,u=((o.x-ax)*dx+(o.z-az)*dz)/l2;if(u<=0||u>=1)continue;const d=H(ax+dx*u-o.x,az+dz*u-o.z);if(d<r)m=Math.min(m,u-Math.sqrt(r*r-d*d)/Math.sqrt(l2));}return m;};
  const troncos=()=>{const T=[],R=46;for(const q of V8.solidosLonge.values()){if(q.x0>O.x+R||q.x1<O.x-R||q.z0>O.z+R||q.z1<O.z-R)continue;for(const o of q.l)if(o.r<.8&&H(o.x-O.x,o.z-O.z)<R)T.push(o);}return L.arv=T;};
  const joga=(x,z,f)=>{emp={x:x*f,z:z*f,t:.3};},faisca=(x,y,z,n)=>spawnBurst(x,chao(x,z)+y,z,0xffd9a0,n);

  /* ================= REDE ================= malha de nós com chumbo na barra; voa, cai em cima, escorre. Um passo fixo por vez, só enquanto existe */
  const NR=13,LADO=2.2,l0=LADO/(NR-1),AR=[];for(let j=0;j<NR;j++)for(let i=0;i<NR;i++){if(i<NR-1)AR.push([j*NR+i,j*NR+i+1]);if(j<NR-1)AR.push([j*NR+i,(j+1)*NR+i]);}
  const N3=NR*NR,RD={t:-1,P:new Float32Array(N3*3),Q:new Float32Array(N3*3),resto:0,alvo:V(0,0,0),pegou:0};let redeM,redeP;const M4=new THREE.Matrix4(),QU=new THREE.Quaternion(),CIMA=V(0,1,0),U1=V(1,1,1);
  const fazRede=()=>{const g=new THREE.CylinderGeometry(.0045,.0045,1,4,1);redeM=new THREE.InstancedMesh(g,new THREE.MeshStandardMaterial({color:0x6b5638,roughness:.95}),AR.length);redeP=new THREE.InstancedMesh(new THREE.SphereGeometry(.017,7,5),new THREE.MeshStandardMaterial({color:0x3a3a3c,roughness:.6,metalness:.4}),(NR-1)*4);for(const h of[redeM,redeP]){h.frustumCulled=false;h.visible=false;h.userData.keep=true;raiz.add(h);}};
  const lancaRede=(mao,alvo)=>{const d=alvo.clone().sub(mao);d.y=0;const di=H(d.x,d.z)||1;d.multiplyScalar(1/di);const y0=chao(alvo.x,alvo.z),h=1/240,T=.40,lx=d.z,lz=-d.x;RD.t=0;RD.resto=0;RD.pegou=0;RD.alvo.copy(alvo);
    for(let j=0;j<NR;j++)for(let i=0;i<NR;i++){const k=(j*NR+i)*3,u=i/(NR-1)-.5,v=j/(NR-1)-.5,r=(Math.random()-.5)*.05;RD.P[k]=mao.x+lx*(u*.16+r)+d.x*r;RD.P[k+1]=mao.y+v*.22+r;RD.P[k+2]=mao.z+lz*(u*.16+r)+d.z*r;const vf=(di+.10+v*1.25)/T,vl=u*LADO*.92/T,vy=(y0+1.55-mao.y+v*.75)/T+4.9*T;RD.Q[k]=RD.P[k]-(d.x*vf+lx*vl)*h;RD.Q[k+1]=RD.P[k+1]-vy*h;RD.Q[k+2]=RD.P[k+2]-(d.z*vf+lz*vl)*h;}
    redeM.visible=redeP.visible=true;};
  const passoRede=(h,cap)=>{const{P,Q}=RD;for(let i=0;i<N3;i++){const k=i*3,b=i%NR===0||i%NR===NR-1||i<NR||i>=N3-NR?.9985:.994;for(let c=0;c<3;c++){const v=(P[k+c]-Q[k+c])*b;Q[k+c]=P[k+c];P[k+c]+=v-(c===1?9.8*h*h:0);}}
    for(let it=0;it<6;it++){for(const[a,b]of AR){const A=a*3,B=b*3,dx=P[B]-P[A],dy=P[B+1]-P[A+1],dz=P[B+2]-P[A+2],l=Math.sqrt(dx*dx+dy*dy+dz*dz)||1e-6;if(l<=l0)continue;const w=(l-l0)/l*.5;P[A]+=dx*w;P[A+1]+=dy*w;P[A+2]+=dz*w;P[B]-=dx*w;P[B+1]-=dy*w;P[B+2]-=dz*w;}
      if(it%3===2)for(let i=0;i<N3;i++){const k=i*3;for(const[cx,cz,y0,y1,r]of cap){const x=P[k]-cx,z=P[k+2]-cz,y=P[k+1]-clamp(P[k+1],y0,y1),l=Math.sqrt(x*x+y*y+z*z);if(l<r&&l>1e-5){const w=(r-l)/l;P[k]+=x*w;P[k+1]+=y*w;P[k+2]+=z*w;Q[k]+=(P[k]-Q[k])*.45;Q[k+1]+=(P[k+1]-Q[k+1])*.3;Q[k+2]+=(P[k+2]-Q[k+2])*.45;}}
        if(P[k+1]<RD.y0+.6){const y=chao(P[k],P[k+2])+.012;if(P[k+1]<y){P[k+1]=y;Q[k]+=(P[k]-Q[k])*.5;Q[k+2]+=(P[k+2]-Q[k+2])*.5;}}}}};
  const rede=dt=>{if(RD.t<0)return;RD.t+=dt;if(RD.t>9){RD.t=-1;redeM.visible=redeP.visible=false;return;}const p=player.pos,y=RD.y0=chao(p.x,p.z);
    if(!RD.pegou&&RD.t>.30&&RD.t<.62&&H(p.x-RD.alvo.x,p.z-RD.alvo.z)<.95&&!player.dead){if(player.rollT>0)RD.pegou=2;else if(RD.t>.36){RD.pegou=1;preso={x:p.x,z:p.z,t:2,at:player.atkT};V8.som('esfola',p.x,p.z,{v:.7,rate:.8,prio:2});flashPrompt('A rede fechou. Golpeie para cortar.');player.blocking=false;L.redes=(L.redes||0)+1;}}
    if(RD.t<4||preso){const cap=RD.pegou===2||RD.t>.3&&!RD.pegou&&RD.t>.62?[]:[[p.x,p.z,y+.15,y+1.32,.25],[p.x,p.z,y+1.62,y+1.66,.15]];RD.resto=Math.min(.05,RD.resto+dt);while(RD.resto>=1/240){passoRede(1/240,preso||RD.t<.62?cap:[]);RD.resto-=1/240;}
      const a=V(0,0,0),b=V(0,0,0),P=RD.P;AR.forEach(([i,j],k)=>{a.fromArray(P,i*3);b.fromArray(P,j*3);const m=a.clone().add(b).multiplyScalar(.5);b.sub(a);const l=b.length()||1e-4;redeM.setMatrixAt(k,M4.compose(m,QU.setFromUnitVectors(CIMA,b.divideScalar(l)),V(1,l,1)));});redeM.instanceMatrix.needsUpdate=true;let k=0;for(let i=0;i<NR-1;i++)for(const q of[i,i*NR+NR-1,(NR-1)*NR+i+1,(i+1)*NR])redeP.setMatrixAt(k++,M4.compose(a.fromArray(P,q*3),QU.identity(),U1));redeP.instanceMatrix.needsUpdate=true;}};

  /* ================= VIROTES ================= */
  const NV=6,VI=[],VEL=44,CV=.29;let malhaV=null,proxV=0;
  const fazV=()=>{const P=[],N=[],C=[],I=[],q=(a,b,c,d,cor)=>{const i=P.length/3,n=b.clone().sub(a).cross(c.clone().sub(a)).normalize();for(const p of[a,b,c,d]){P.push(p.x,p.y,p.z);N.push(n.x,n.y,n.z);C.push(...cor);}I.push(i,i+1,i+2,i,i+2,i+3);};for(let k=0;k<6;k++){const f=j=>[Math.cos(j*PI/3)*.005,Math.sin(j*PI/3)*.005],[a,b]=[f(k),f(k+1)];q(V(a[0],a[1],0),V(b[0],b[1],0),V(b[0],b[1],.235),V(a[0],a[1],.235),[.26,.17,.09]);}
    q(V(-.0085,0,.228),V(.0085,0,.228),V(.001,0,CV),V(-.001,0,CV),[.2,.19,.18]);q(V(0,-.0085,.228),V(0,.0085,.228),V(0,.001,CV),V(0,-.001,CV),[.2,.19,.18]);for(const a of[PI*.17,PI*.83]){const u=V(Math.cos(a),Math.sin(a),0);q(u.clone().multiplyScalar(.004).setZ(.02),u.clone().multiplyScalar(.004).setZ(.09),u.clone().multiplyScalar(.014).setZ(.07),u.clone().multiplyScalar(.016).setZ(.025),[.16,.14,.12]);}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setIndex(I);malhaV=new THREE.InstancedMesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.7,side:THREE.DoubleSide}),NV);malhaV.frustumCulled=false;malhaV.userData.keep=true;for(let i=0;i<NV;i++){VI.push({est:0,p:V(0,0,0),v:V(0,0,1),t:0});poeV(i);}raiz.add(malhaV);};
  const poeV=i=>{const f=VI[i];QU.setFromUnitVectors(V(0,0,1),f.v.clone().normalize());malhaV.setMatrixAt(i,M4.compose(f.est?f.p:LONGE,QU,U1));malhaV.instanceMatrix.needsUpdate=true;};
  const cravaV=(f,p,d)=>{f.est=2;f.p.copy(p).addScaledVector(d,-CV+.05);};
  const voa=dt=>{for(let i=0;i<NV;i++){const f=VI[i];if(f.est!==1)continue;f.t+=dt;const n=Math.max(1,Math.ceil(dt*VEL/.3)),h=dt/n;for(let k=0;k<n&&f.est===1;k++){f.v.y-=9.8*h;const d=f.v.clone().normalize(),a=f.p.clone().addScaledVector(d,CV);f.p.addScaledVector(f.v,h);const b=f.p.clone().addScaledVector(d,CV),u=barra(a.x,a.z,b.x,b.z);if(u<=1){cravaV(f,a.lerp(b,u),d);V8.som('tabua',b.x,b.z,{v:.6,rate:1.6,ref:6});break;}
        const p=player.pos,y=chao(p.x,p.z);if(!player.dead&&player.rollT<=0&&H(b.x-p.x,b.z-p.z)<.36&&b.y>y+.05&&b.y<y+(V8.agachado?1.15:1.75)){f.est=0;fere(22,{sangra:7,tira:.24},d.x,d.z,'Besteira');break;}const g=chao(b.x,b.z);if(b.y<g){cravaV(f,b.setY(g),d);V8.som('galho',b.x,b.z,{v:.45,rate:1.4,ref:6});break;}if(f.t>3)f.est=0;}poeV(i);}};
  /* o = {apara, joga, sangra, tira}; dx,dz = para onde ia o golpe. Devolve 'aparou' */
  const fere=(pct,o,x,z,nome)=>{const q=H(x,z)||1,dx=x/q,dz=z/q,frente=Math.abs(volta(Math.atan2(-dx,-dz)-player.yaw))<1.3,p=player.pos;
    if(o.apara&&parryT>0&&frente&&!preso){damagePlayer(1,{attackerName:nome});V8.som('metal',p.x,p.z,{v:.9,rate:1.35});return'aparou';}
    parryT=0;V8.danoDe&&V8.danoDe(p.x-dx*5,p.z-dz*5);let d=V8.vidaRef()*pct/100;L.acertos=(L.acertos||0)+1;
    if(player.blocking&&player.st>0&&frente){player.st-=player.maxSt*(o.tira||.12);L.aparadas=(L.aparadas||0)+1;V8.som(o.tira>.2?'tabua':'metal',p.x,p.z,{v:.75,rate:1.2});hitStopT=Math.max(hitStopT,.03);faisca(p.x-dx*.5,1.2,p.z-dz*.5,6);if(player.st<=0){player.st=0;player.blocking=false;player.hurtT=.7;d*=.5;}else d*=.12;const b=player.blocking;player.blocking=false;if(d>=1)damagePlayer(d,{trueDmg:true,attackerName:nome});player.blocking=b;return;}
    damagePlayer(d,{trueDmg:true,attackerName:nome});hitStopT=Math.max(hitStopT,.04);camShake=Math.max(camShake,.09+pct*.009);V8.som('morde',p.x,p.z,{v:.55,rate:1.15});if(o.sangra)player.bleed=Math.max(player.bleed||0,o.sangra);joga(dx,dz,o.joga?3.4*o.joga:.9);};
  const cega=()=>{cego=2.5;lockTarget=null;L.cegou=(L.cegou||0)+1;V8.som('apaga',player.pos.x,player.pos.z,{v:.5,rate:1.2});};
  const suja=dt=>{if(cego<=0&&!veu)return;if(!veu){veu=document.createElement('div');veu.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:4;background:radial-gradient(60% 60% at 40% 44%,rgba(92,88,82,.93) 25%,transparent 78%),radial-gradient(50% 50% at 74% 60%,rgba(80,76,70,.92) 25%,transparent 76%),rgba(70,66,62,.45)';document.body.appendChild(veu);}cego=Math.max(0,cego-dt);if(cego>0)lockTarget=null;veu.style.opacity=ss(0,1.5,cego)*.9;if(cego<=0){veu.remove();veu=null;}};

  /* ================= CADA UM ================= */
  const vivos=()=>L.L.filter(a=>a.vivo),atacando=()=>L.L.filter(a=>a.vivo&&ATAQ.has(a.clip)&&!(a.clip==='besta'&&a.t>.9)).length;
  class Assassino{
    constructor(i){this.i=i;this.T=TIPO[i];this.q=this.T.c;this.S=ESCALAS[this.q]*RG*(i===3?1.03:1);this.cd={};}
    get vivo(){return!!this.e&&!this.e.dead;}
    get ax(){return this.e.pos.x-player.pos.x;}get az(){return this.e.pos.z-player.pos.z;}
    som(n,o){V8.som(n,this.e?this.e.pos.x:this.x,this.e?this.e.pos.z:this.z,o);}
    dist(){return H(this.ax,this.az)/RG;}
    ang(){return volta(Math.atan2(-this.ax,-this.az)-this.yaw);}
    /* onde está em relação às costas do jogador: 0 = de frente, PI = atrás */
    atras(){return Math.abs(volta(Math.atan2(this.ax,this.az)-player.yaw));}
    /* guarda com passo para qualquer lado */
    passo(){const p=respira(GD[this.q],this.t,1.4),sx=this.gx/this.S*T_,sz=this.gz/this.S*T_,k=Math.min(1,H(sx,sz)/.3+Math.abs(this.giro)*.4),f0=this.fase,pe=(q,fa)=>{const r=f0+fa-Math.floor(f0+fa);let o,h=0;if(r<AP)o=AP/2-r;else{const w=(r-AP)/(1-AP);o=mix(-AP/2,AP/2,ss(0,1,w));h=.055*Math.sin(PI*w)*k;}return[q[0]+sx*o,Math.max(h,q[1]*(1-k)),q[2]*(1-.2*k)+sz*o,q[3],mix(q[4],h*90,k)];};
      p.peE=pe(p.peE,0);p.peD=pe(p.peD,.5);const c=Math.cos(f0*2*PI-AP*PI);p.bacia=soma(p.bacia,[.016*c*k,-.012*k*Math.cos(f0*4*PI),0]);p.peito=soma(p.peito,[0,2*c*k,0]);return p;}
    posa(){let p;const t=this.t,q=this.q;if(this.clip)p=MOV[this.clip].f(Math.min(t,MOV[this.clip].dur),q);else if(this.modo==='corre'){const u=t%(CC*6);p=desl(corre(u,q),0,-VC*u);}else if(this.modo==='rente'){const u=t%(CR*4);p=desl(rente(u,q),0,-VR*u);}else if(this.modo==='caminha'){const u=t%(1.14*4);p=desl(EXTRA.caminha(u,q),0,-1.15*u);}else if(this.modo==='puxa')p=EXTRA.puxa(t%(1.1*8),q);else if(this.modo==='guarda')p=this.passo();else if(this.modo==='espreita')p=MOV.espreita.f(t%6,q);else p=EXTRA.parado(t%7,q);
      if(this.bl>0&&this.ant)p=junto(this.ant,p,ss(0,1,1-this.bl/this.bd));return p;}
    leva(x,z){const s=Math.sin(this.yaw),c=Math.cos(this.yaw);this.x+=(x*c+z*s)*this.S;this.z+=(-x*s+z*c)*this.S;}
    /* troca de movimento sem salto; yaw = giro na hora, com a pose velha rodada ao contrário */
    troca(clip,modo,t,bd,yaw=this.yaw){const a=this.p,y0=this.yaw;if(a)this.leva(a.bacia[0],a.bacia[2]);this.yaw=yaw;this.clip=clip;if(modo)this.modo=modo;this.t=this.t2=t;this.bl=0;const n=this.posa();if(a){this.leva(-n.bacia[0],-n.bacia[2]);const b=y0===yaw?a:muda(a,0,0,volta(y0-yaw)/GR);this.ant=desl(b,n.bacia[0]-b.bacia[0],n.bacia[2]-b.bacia[2]);this.bl=this.bd=bd;}this.feito={};this.solto=null;this.ponta=null;this.mira=null;}
    toca(n,t=0,bd=.16,yaw){this.troca(n,null,t,bd,yaw);}
    segue(m,bd=.28){if(this.clip||this.modo!==m){if(m==='guarda')this.gx=this.gz=0;this.troca(null,m,m==='parado'||m==='espreita'?sorte(0,4):0,bd);}}
    /* a arma cai da mão de quem morre */
    larga(p){const o=MOV.morte,t0=o.larga[this.q],t=this.t2;if(this.clip!=='morte'||t<t0)return;const C=this.C,n=this.q===2?'besta':'arma';if(!this.solto){C.livre={};poseE(C,o.f(t0,this.q));C.aplica();this.solto={p:C.pos[n].clone(),q:C.rot[n].clone()};C.livre={};poseE(C,p);}
      const s=this.solto,h=[.012,.022,.030][this.q],qf=[eul(0,.6,-PI/4),eul(0,-.5,-PI/4),eul(0,.8,.10)][this.q],u=t-t0,tq=Math.sqrt(Math.max(.01,2*(s.p.y-h)/9.8)),k=clamp(u/tq,0,1),b=clamp((u-tq)/.2,0,1),e=k+.4*ss(0,1,b);if(u>=tq&&!this.feito.arma){this.feito.arma=1;this.som(this.q===2?'tabua':'metal',{v:.4,rate:1.3});}
      C.livre[n]=V(s.p.x-.10*e,u<tq?Math.max(h,s.p.y-4.9*u*u):h+.03*Math.sin(PI*b)*(1-b),s.p.z+.08*e);const Q=s.q.clone().slerp(qf,ss(0,1,k));
      /* deita conforme o chão: a estrada inclina */{const w=(x,z)=>{const c=Math.cos(this.yaw),q=Math.sin(this.yaw);return chao(this.x+(x*c+z*q)*this.S,this.z+(-x*q+z*c)*this.S);},l=C.livre[n],d=V(0,0,1).applyQuaternion(Q),y0=w(l.x,l.z);l.y+=(y0-C.g.position.y)/this.S*k+.030*k;if(this.q!==2){d.y=0;d.normalize();const i=Math.atan2(w(l.x+d.x*.3,l.z+d.z*.3)-y0,.3*this.S)+.05;Q.premultiply(new THREE.Quaternion().setFromAxisAngle(d.clone().cross(V(0,1,0)).normalize(),i*k));}}
      C.gira(n,Q);if(this.q===2){const G_=(a,s_)=>C.gira(a,Q.clone().multiply(new THREE.Quaternion().setFromAxisAngle(V(0,1,0),s_*C.arq.a)));G_('bestaE',1);G_('bestaD',-1);const c0=C.livre.besta;C.arq.T=(x,y,z)=>c0.clone().add(V(x,y,z).applyQuaternion(Q));C.arq.fio=C.arq.T(0,LAM.y+.006,p.fio[0]);C.arq.Q=Q;}}
    some(n){this.C.livre[n]=LONGE.clone();}
    poe(){const C=this.C,e=this.e,p=this.p=this.posa(),b=p.bacia,s=Math.sin(this.yaw),c=Math.cos(this.yaw),S=this.S;e.pos.set(this.x+(b[0]*c+b[2]*s)*S,0,this.z+(-b[0]*s+b[2]*c)*S);
      if(!e.dead){const x=e.pos.x,z=e.pos.z;collide(e.pos,.30*RG,Zn);for(const o of L.L)if(o!==this&&o.vivo){const dx=e.pos.x-o.e.pos.x,dz=e.pos.z-o.e.pos.z,q=H(dx,dz);if(q<.80*RG&&q>.001){const k=(.80*RG-q)/q*.5;e.pos.x+=dx*k;e.pos.z+=dz*k;}}this.x+=e.pos.x-x;this.z+=e.pos.z-z;}
      e.yaw=this.yaw;this.pinta(p,mix(chao(this.x,this.z),chao(e.pos.x,e.pos.z),.5));}
    pinta(p,y){const C=this.C;C.g.position.set(this.x,y,this.z);C.g.rotation.y=this.yaw;C.livre={};if(this.q===1&&this.redes<=0)p={...p,rede:[0,0,0]};poseE(C,p);this.larga(p);if(this.q===1&&!C.redeM.visible)this.some('redeM');
      if(this.q===2){const q=C.arq,cl=this.clip,t=this.t,o=MOV.besta;if(cl==='besta'&&t>=o.tiro&&t<o.pega||!this.carregada&&cl!=='besta')this.some('virote');else if(cl==='besta'&&t>=o.pega&&t<o.poe)C.livre.virote=C.junta('maoD').add(V(-.5,-.5,0).normalize().multiplyScalar(.09).applyQuaternion(C.rotDe('maoD'))).addScaledVector(q.l,-.10);else C.livre.virote=q.T(0,LAM.y+.012,p.fio[0]);C.gira('virote',q.Q.clone());}
      prende(C);C.aplica();if(this.q===2)estica(C);}
    nasce(){this.tira();const T=this.T,D=gameDay||1,fora=L.mortos>>this.i&1||L.pago===D||L.fugiu&&(D<=L.fugiu||[0,1,2,3].filter(k=>!(L.mortos>>k&1)).length<2),h=pt(...T.casa),v=this.vago(h);Object.assign(this,{x:v.x,z:v.z,yaw:Math.atan2(O.x-v.x,O.z-v.z),modo:this.i?'espreita':'parado',clip:null,t:this.i*1.7,t2:0,ant:null,bl:0,bd:.2,p:null,feito:{},solto:null,ponta:null,fase:0,gx:0,gz:0,giro:0,sent:Math.random()<.5?1:-1,mede:1,quer:0,calmo:9,mT:0,cd:{},travaT:0,alvo:null,redes:2,carregada:1,levado:0,est:'tocaia',medo:0});
      if(!this.i)this.yaw=O.yaw+PI;this.C.g.visible=!fora;if(fora){this.est='ausente';return;}
      this.e={k:{g:this.C.g},pos:new THREE.Vector3(v.x,0,v.z),home:new THREE.Vector3(v.x,0,v.z),yaw:this.yaw,hp:HP,maxHp:HP,state:'patrol',atkT:0,cool:0,hurtT:0,walkPh:0,dead:false,souls:50,hitDone:false,zone:Zn,dmg:14,speed:1.6,alert:0,aggro:0,name:V8.nomeTerra(T.n,L.terra),baseName:T.n,boss:false,bossId:null,slamCool:1e9,slamT:0,grabT:0,retreatT:0,ring:null,kind:'assassino',zoneId:null,posture:PO,eco:true,as:this,brain:(e,dt)=>this.pensa(e,dt)};
      enemies.push(this.e);this.poe();}
    vago(h){for(let k=0;k<50;k++){const a=k*2.4,d=k*.12,x=h.x+Math.sin(a)*d,z=h.z+Math.cos(a)*d;if(!L.arv.some(o=>H(o.x-x,o.z-z)<o.r+.45))return{x,z};}return h;}
    tira(){if(!this.e)return;const i=enemies.indexOf(this.e);if(i>=0)enemies.splice(i,1);if(lockTarget===this.e)lockTarget=null;this.e=null;}

    /* ================= ANDAR ================= */
    gira(a,max,dt){const d=clamp(volta(a-this.yaw),-max*GR*dt,max*GR*dt);this.yaw=volta(this.yaw+d);this.giro=d/dt;return Math.abs(volta(a-this.yaw));}
    move(vx,vz,dt){this.segue('guarda',.22);const k=Math.min(1,dt*7);this.gx+=(vx-this.gx)*k;this.gz+=(vz-this.gz)*k;const v=H(this.gx,this.gz),r=Math.min(1.35,.75+v*.35);if(v>.05||Math.abs(this.giro)>.4)this.fase+=dt/T_*r;this.leva(this.gx*dt/this.S*r,this.gz*dt/this.S*r);}
    /* velocidade dada no mundo */
    moveM(wx,wz,dt){const s=Math.sin(this.yaw),c=Math.cos(this.yaw);this.move(wx*c-wz*s,wx*s+wz*c,dt);}
    vai(p,modo,dt){const e=this.e,dx=p.x-e.pos.x,dz=p.z-e.pos.z,d=H(dx,dz),pr=modo==='corre'?V8.PRESSA:1,v={corre:VC,rente:VR,caminha:1.15}[modo]*pr;if(d<(modo==='corre'?.5:.28))return true;let a=Math.atan2(dx,dz);const fr=Math.min(d,modo==='corre'?2.6:1.2),fx=Math.sin(this.yaw),fz=Math.cos(this.yaw);let pior=null,m=9;for(const o of L.arv){const x=o.x-e.pos.x,z=o.z-e.pos.z,f=x*fx+z*fz,l=x*fz-z*fx;if(f>0&&f<fr+o.r&&Math.abs(l)<o.r+.36&&f<m){m=f;pior=l;}}if(pior!==null)a=volta(this.yaw+(pior>0?-.75:.75));
      const q=this.gira(a,modo==='corre'?460:170,dt);this.segue(modo,.2);const k=q>1.2?.25:1,c=k<1&&pr>1?.8:k,x0=e.pos.x,z0=e.pos.z;this.t+=dt*(c*pr-1);this.leva(0,v*k*dt);if(this.ux!==undefined&&H(x0-this.ux,z0-this.uz)<v*this.S*dt*.25&&k===1)this.travaT+=dt;else this.travaT=Math.max(0,this.travaT-dt*2);this.ux=x0;this.uz=z0;return this.travaT>.7?(this.travaT=0,true):false;}

    /* ================= DECIDIR ================= */
    pensa(e,dt){if(!this.C||dt<=0||e.dead)return;dt=Math.min(dt,.05);const d=this.dist(),vivo=!player.dead&&player.zone===Zn,cl=this.clip;e.hurtT=Math.max(0,e.hurtT-dt);this.t+=dt;this.t2=this.t;this.bl=Math.max(0,this.bl-dt);this.calmo+=dt;this.giro=0;for(const n in this.cd)this.cd[n]-=dt;if(this.calmo>2.5)e.posture=Math.min(PO,(e.posture??PO)+6*dt);
      if(cl&&this.t>=MOV[cl].dur-.02){if(cl==='queda'||cl==='dano'){e.postureBroken=0;e.posture=PO;}if(cl==='besta')this.carregada=1;this.troca(null,'guarda',0,.18);this.gx=this.gz=0;this.mede=sorte(.5,1.5);this.quer=0;}
      else if(cl)this.golpe(cl,dt,d);
      else if(this.est==='tocaia')this.espera(dt,d,vivo);
      else if(this.est==='sai'||this.est==='foge')this.escapa(dt,d);
      else if(this.est==='busca'||this.est==='puxa')this.resgata(dt);
      else if(this.est==='luta'){e.state='chase';if(!vivo||H(player.pos.x-O.x,player.pos.z-O.z)>62)recolhe();else if(this.i===2)this.atira(d,dt);else this.cerca(d,dt);}
      if(this.vivo){if(vivo&&d<.62&&d>.001&&this.clip!=='rola'){const k=(.62-d)/d;player.pos.x-=this.ax*k;player.pos.z-=this.az*k;}this.poe();}}
    /* quem chama vem pela estrada, de mão baixa; os outros não se mexem */
    espera(dt,d,vivo){this.e.state='patrol';if(this.i){this.gira(this.yaw+this.ang()*(d<34?1:0),40,dt);this.segue('espreita',.4);if(vivo&&d<2.4)ataca('Tinha gente no mato.');return;}
      if(vivo&&est==='chega'&&d>2.9)this.vai({x:player.pos.x,z:player.pos.z},'caminha',dt);else if(vivo&&d<18){if(Math.abs(this.ang())>.15)this.gira(this.yaw+this.ang(),90,dt);this.segue('parado',.4);}else{const h=pt(0,0);if(H(h.x-this.e.pos.x,h.z-this.e.pos.z)>1.2)this.vai(h,'caminha',dt);else this.segue('parado',.4);}}
    /* fecha pelo lado: cada um guarda um pedaço do círculo e troca de lado com o outro */
    cerca(d,dt){const a=this.ang(),p=player.pos,ox=this.ax/(d||1),oz=this.az/(d||1);
      if(player.atkT>0&&d<2.2&&this.atras()<.9&&!(this.cd.rola>0)&&Math.random()<dt*7){this.cd.rola=sorte(3,6);const s=Math.random()<.5?1:-1;this.toca('rola',0,.06,volta(this.yaw+s*sorte(1.3,1.9)));this.som('rola',{v:.35,ref:4});return;}
      if(d>5.5){/* corre para o flanco, não para a frente */const s=this.i===1?1:-1,b=Math.atan2(ox,oz)+s*.45;this.vai({x:p.x+Math.sin(b)*2.6,z:p.z+Math.cos(b)*2.6},'corre',dt);return;}
      this.gira(this.yaw+a,260,dt);this.mede-=dt;if(this.mede<0&&!this.quer&&(vez<=0||preso)&&atacando()<2&&ult>.4&&L.L.filter(o=>o.quer).length<2)this.quer=1.6;
      if(this.quer){this.quer=Math.max(0,this.quer-dt);const n=Math.abs(a)<.35&&atacando()<2&&ult>.4?this.escolhe(d):null;if(n){this.quer=0;ult=0;vez=sorte(.25,.9);this.cd[n]={corte:1.2,dois:2.6,salto:6,cinza:13,costas:2.2,rede:11,machadinha:1.5}[n];this.toca(n,0,.13);if(Math.random()<.5)this.som('folego',{v:.25,rate:1.15,ref:4});return;}if(!this.quer)this.mede=sorte(.3,.9);}
      /* anel */if(Math.random()<dt*.35)this.sent=-this.sent;let tg=this.sent*.45;for(const o of L.L)if(o!==this&&o.vivo&&o.i!==2&&o.est==='luta'){const q=volta(Math.atan2(ox,oz)-Math.atan2(o.ax,o.az));if(Math.abs(q)<1.7)tg+=(q>=0?1:-1)*(1.7-Math.abs(q))*1.1;}tg=clamp(tg,-1.7,1.7);const R=this.quer?1.25:2.45,vr=clamp((R-d)*2.4,-2.1,1.6);this.moveM(ox*vr+oz*tg,oz*vr-ox*tg,dt);}
    escolhe(d){const at=this.atras(),oc=player.atkT>0||player.hurtT>0||preso||player.drinkT>0,w={},p=(n,k)=>{if(!(this.cd[n]>0))w[n]=k;};
      if(this.i===1){if(this.redes>0&&!preso&&RD.t<0&&d>2.2&&d<4.6)p('rede',4);if(d<1.65)p('machadinha',3);}
      else{if(at>2.1&&oc&&d<1.15)p('costas',9);if(d<1.45)p('corte',3);if(d<1.65)p('dois',2);if(!this.i){if(d>2.0&&d<2.85&&!barra_(this))p('salto',2.2);if(d<2.0&&player.blocking)p('cinza',5);else if(d<1.9)p('cinza',.8);}}
      let s=0;for(const n in w)s+=w[n];let q=Math.random()*s;for(const n in w)if((q-=w[n])<=0)return n;return null;}
    /* a besta vive longe: atira quando a linha abre, some de perto */
    atira(d,dt){const a=this.ang(),ve=barra(this.e.pos.x,this.e.pos.z,player.pos.x,player.pos.z,.08)>1;this.mede-=dt;
      if(d<2.6&&!(this.cd.rola>0)){this.cd.rola=5;this.toca('rola',0,.06,volta(Math.atan2(this.ax,this.az)+sorte(-.6,.6)));this.som('rola',{v:.35,ref:4});return;}
      if(this.alvo){if(this.vai(this.alvo,'corre',dt)||d>15)this.alvo=null;return;}if(d<5){const b=Math.atan2(this.ax,this.az)+sorte(-.7,.7);this.alvo={x:this.e.pos.x+Math.sin(b)*7,z:this.e.pos.z+Math.cos(b)*7};return;}
      if(d>19){this.vai({x:player.pos.x+this.ax/d*13,z:player.pos.z+this.az/d*13},'rente',dt);return;}
      const q=this.gira(this.yaw+a,170,dt);/* amigo na linha: espera */const lim=L.L.some(o=>{if(o===this||!o.vivo)return false;const dx=-this.ax,dz=-this.az,l=dx*dx+dz*dz,u=((o.e.pos.x-this.e.pos.x)*dx+(o.e.pos.z-this.e.pos.z)*dz)/l;return u>.05&&u<.95&&H(this.e.pos.x+dx*u-o.e.pos.x,this.e.pos.z+dz*u-o.e.pos.z)<.5;});
      if(this.mede<0&&q<.15&&ve&&!lim&&atacando()<2&&ult>.4){ult=0;this.toca('besta',0,.18);return;}
      if(!ve||lim){this.cega=(this.cega||0)+dt;this.move(this.sent*1.2,0,dt);if(this.cega>2.5){this.cega=0;this.sent=-this.sent;}}else this.move(0,d>13?.7:0,dt);}
    golpe(cl,dt,d){const t=this.t,m=MIRA[cl];if(m&&t<m)this.gira(this.yaw+this.ang(),cl==='besta'?100:190,dt);
      if(cl==='rola'||cl==='dano'||cl==='queda')return;
      if(cl==='rede'){if(t>=TROCA&&!this.feito.solta){this.feito.solta=1;this.redes--;const c=this.C;c.livre={};poseE(c,MOV.rede.f(TROCA-.004,1));c.g.updateMatrixWorld(true);const mao=c.g.localToWorld(c.junta('maoE').add(V(.5,-.5,0).normalize().multiplyScalar(.09).applyQuaternion(c.rotDe('maoE')))),v=player.vel||{x:0,z:0},D=Math.min(4.8,d+H(v.x,v.z)*.2),b=this.yaw+clamp(this.ang(),-.2,.2);lancaRede(mao,V(this.e.pos.x+Math.sin(b)*D,0,this.e.pos.z+Math.cos(b)*D));this.som('asas',{v:.7,rate:.8,ref:6,prio:2});}return;}
      if(cl==='cinza'){if(t>=.53&&!this.feito.po){this.feito.po=1;const c=this.C;c.g.updateMatrixWorld(true);const p=c.pos.maoE.clone().add(V(.5,-.5,0).normalize().multiplyScalar(.14).applyQuaternion(c.rot.maoE)).applyMatrix4(c.g.matrixWorld),u=po.material.uniforms;po.position.copy(p);u.uP.value.set(0,0,0);u.uD.value.set(Math.sin(this.yaw),-.06,Math.cos(this.yaw)).normalize();poT=0;this.som('asas',{v:.4,rate:1.5,ref:4});}
        if(t>.58&&t<.80&&!this.feito.bateu&&d<2.4&&Math.abs(this.ang())<.6){this.feito.bateu=1;if(player.rollT<=0&&this.atras()<1.6)cega();}return;}
      if(cl==='besta'){const o=MOV.besta;if(t<o.tiro&&!this.feito.corda&&t>.1){this.feito.corda=1;this.som('torce',{v:.45,rate:1.7,ref:9,prio:2,legenda:'uma corda se estica no alto'});V8.ameacaDe(this.e.pos.x,this.e.pos.z);}if(t>=MIRA.besta&&!this.mira){const v=player.vel||{x:0,z:0},T=d/VEL+.09;this.mira=V(player.pos.x+v.x*T*.7,0,player.pos.z+v.z*T*.7);}
        if(t>=o.tiro&&!this.feito.tiro){this.feito.tiro=1;this.carregada=0;const c=this.C,al=this.mira;this.mira=null;al.y=chao(al.x,al.z)+(V8.agachado?.8:1.18);c.livre={};poseE(c,o.f(o.tiro-1e-3,2));c.g.updateMatrixWorld(true);const p0=c.g.localToWorld(c.arq.T(0,LAM.y+.012,.165)),D=H(al.x-p0.x,al.z-p0.z),b=this.yaw+clamp(volta(Math.atan2(al.x-p0.x,al.z-p0.z)-this.yaw),-.2,.2)+(Math.random()-.5)*.014,v=V(p0.x+Math.sin(b)*D,al.y,p0.z+Math.cos(b)*D).sub(p0),T=Math.max(.02,(v.length()-CV)/VEL);v.normalize().multiplyScalar(VEL);v.y+=4.9*T;const i=proxV;proxV=(proxV+1)%NV;Object.assign(VI[i],{est:1,p:p0,v,t:0});poeV(i);L.tiros=(L.tiros||0)+1;this.som('chicote',{v:.7,rate:1.4,ref:9,prio:3});}return;}
      /* salto: mede o alcance ao sair do chão e não corrige mais */if(cl==='salto'&&t>=.70&&t<1){if(this.feito.vao===undefined)this.feito.vao=clamp(d-1.36,0,.75);this.leva(0,this.feito.vao/.30*Math.min(dt,1-t)*RG/this.S);}
      const W=GOLPES[cl];if(!W||this.est!=='luta')return;/* o passo da frente fecha a distância */if(t<W[0][1]&&t>W[0][0]-.22&&cl!=='salto'&&d>1.0)this.leva(0,Math.min(1.5*dt,d-1.0));
      const k=W.findIndex(([a,b])=>t>=a&&t<=b+dt);if(k<0){this.ponta=null;return;}const[,,pct,o]=W[k];if(!this.feito['s'+k]){this.feito['s'+k]=1;this.som('asas',{v:.3,rate:this.i===1?1.1:1.7,ref:4});}if(this.feito['b'+k])return;
      this.poe();const c=this.C;c.g.updateMatrixWorld(true);const g=[.10,.21,.33].map(z=>c.pos.arma.clone().add(V(0,0,z).applyQuaternion(c.rot.arma)).applyMatrix4(c.g.matrixWorld)),A=this.ponta||g,p=player.pos,y=chao(p.x,p.z);this.ponta=g;let foi=false;for(let i=0;i<3&&!foi;i++)for(let j=1;j<=3;j++){const q=A[i].clone().lerp(g[i],j/3);if(H(q.x-p.x,q.z-p.z)<.42&&q.y>y+.05&&q.y<y+1.95){foi=true;break;}}
      if(!foi||player.rollT>0)return;this.feito['b'+k]=1;if(fere(pct,o,-this.ax,-this.az,this.i===1?'Redeiro':'Assassino')==='aparou')this.quebra();}
    /* pagos, vão embora sem pressa; com dois caídos, correm. Somem longe */
    escapa(dt,d){const e=this.e;e.state='patrol';this.medo+=dt;if(!this.alvo||H(this.alvo.x-e.pos.x,this.alvo.z-e.pos.z)<1.5){const s=this.i===0?1:this.i===1?-1:1,l=pt(this.i*3,s*60),b=Math.atan2(l.x-e.pos.x,l.z-e.pos.z),a=Math.atan2(this.ax,this.az),g=this.est==='foge'?a+clamp(volta(b-a),-1.1,1.1):b;this.alvo={x:e.pos.x+Math.sin(g)*10,z:e.pos.z+Math.cos(g)*10};}
      if(this.vai(this.alvo,this.est==='foge'?'corre':this.medo<3?'caminha':'rente',dt))this.alvo=null;if(d>42||d>26&&this.medo>7||this.medo>22){this.C.g.visible=false;this.est='ausente';this.tira();}}
    /* um volta para puxar o corpo do chefe */
    resgata(dt){const c=L.L[0],e=this.e;this.medo+=dt;if(this.est==='busca'){e.state='patrol';const k=c.e.pos,dp=H(k.x-player.pos.x,k.z-player.pos.z);if(this.medo<3.5){this.vai({x:e.pos.x+this.ax,z:e.pos.z+this.az},'corre',dt);return;}if(dp<5||this.dist()<4){this.gira(this.yaw+this.ang(),160,dt);this.segue('guarda');this.move(0,this.dist()<8?-1.2:0,dt);if(this.medo>16){this.est='foge';this.alvo=null;}return;}
        if(H(k.x-e.pos.x,k.z-e.pos.z)<.75||this.vai({x:k.x,z:k.z},'corre',dt)){this.est='puxa';this.medo=0;const m=pt(0,-60),b=Math.atan2(m.x-e.pos.x,m.z-e.pos.z);this.troca(null,'puxa',0,.45,volta(b+PI));c.levado=1;c.arr={t:0,x:c.x,z:c.z,yaw:c.yaw};L.puxou=1;this.som('esfola',{v:.4,rate:.7});}return;}
      /* de costas, arrastando */if(this.dist()<3.6){this.est='foge';this.alvo=null;c.arr.solto=1;return;}this.leva(0,-VP*dt);const q=c.arr;q.t+=dt;if(this.medo>14||this.medo>5&&this.dist()>24){L.levado=1;c.C.g.visible=false;c.est='ausente';this.C.g.visible=false;this.est='ausente';this.tira();saveGame();}}
    arrasta(){const q=this.arr,r=L.L[1];if(!q||q.solto||r.est!=='puxa')return false;const k=ss(0,.6,q.t),C=this.C,p=junto(MOV.morte.f(MOV.morte.dur-.01,0),caido,k),S=this.S;C.livre={};poseE(C,caido);const a=C.junta('bacia'),b=C.junta('nuca'),e=Math.atan2(b.x-a.x,b.z-a.z),g=r.yaw+PI-e,s=Math.sin(g),c=Math.cos(g),hx=r.x+Math.sin(r.yaw)*.44*r.S,hz=r.z+Math.cos(r.yaw)*.44*r.S,x=hx-(b.x*c+b.z*s)*S,z=hz-(-b.x*s+b.z*c)*S;this.x=mix(q.x,x,k);this.z=mix(q.z,z,k);this.yaw=q.yaw+volta(g-q.yaw)*k;this.pinta(p,chao(hx,hz));this.e.pos.set(hx,0,hz);return true;}

    /* ================= LEVAR GOLPE ================= */
    quebra(){const e=this.e;e.posture=PO;e.postureBroken=1.6;this.quer=0;this.toca('dano',.10,.07);}
    leva_(dano){const e=this.e,cl=this.clip,pes=player.atkHeavy;this.calmo=0;if(this.est==='tocaia')ataca(this.i?'O mato gritou.':'Os outros saem do mato.');if(this.est==='puxa'){L.L[0].arr.solto=1;this.est='foge';this.alvo=null;}
      _de(e,Math.max(1,Math.round(dano*(Math.abs(this.ang())>2.1?1.25:1))),0);if(e.dead){this.morre();return;}this.som('esfola',{v:.5,rate:1.1});e.hurtT=.12;if(cl==='queda')return;const q=e.postureBroken>0;e.posture=(e.posture??PO)-dano*(pes?1.2:.55);
      if(pes&&(q||e.posture<=0)){e.postureBroken=0;this.quer=0;this.toca('queda',.08,.08);this.som('queda',{v:.5,rate:1.2});return;}if(e.posture<=0){this.quebra();return;}
      /* salto no ar não para */if(cl!=='salto'&&this.est!=='foge'){this.quer=0;this.toca('dano',.12,.07);if(this.i===2&&cl==='besta'&&this.feito.tiro)this.carregada=0;}}
    morre(){const e=this.e;L.mortos|=1<<this.i;this.est='morre';this.mT=0;this.quer=0;e.state='idle';this.toca('morte',.08,.08);if(lockTarget===e)lockTarget=null;const v=vivos();if(est==='luta'&&v.length<=2)debanda();else if(!v.length)fim();saveGame();}
    acaba(dt){this.mT+=dt;if(this.levado&&this.arrasta())return;const f=MOV.morte.dur-.01;if(this.levado||this.t>=f&&this.mT>f+1)return;this.t=Math.min(f,this.t+dt);this.t2+=dt;this.bl=Math.max(0,this.bl-dt);this.poe();if(this.t>3.65&&!this.feito.tomba){this.feito.tomba=1;this.som('queda',{v:.55,rate:1.15});}}
    quadro(){const l=camera.position.distanceTo(this.C.g.position)<(this.perto?18:16);if(l!==this.perto){this.perto=l;this.C.detalhe(l?0:1);}}
  }
  const barra_=a=>barra(a.e.pos.x,a.e.pos.z,player.pos.x,player.pos.z,.25)<=1;

  /* ================= O BANDO ================= */
  const ataca=(t,avisados)=>{if(est==='luta')return;est='luta';fala=0;for(const a of L.L)if(a.vivo&&a.est==='tocaia'){a.est='luta';a.e.alert=2;a.e.state='chase';a.e.name=V8.nomeTerra(a.i?a.T.n:'Chefe da adaga',L.terra);a.mede=(avisados?1.4:0)+[.7,.0,1.6,.4][a.i];if(!a.clip)a.segue('guarda',.25);}vez=avisados?1.2:.1;if(t)flashPrompt(t);L.L[0].e&&V8.ameacaDe(L.L[1].e?L.L[1].e.pos.x:O.x,L.L[1].e?L.L[1].e.pos.z:O.z);};
  const diz='Livrou uma estrada de emboscada.';
  const debanda=()=>{est='fim';L.fugiu=gameDay||1;fugaT=0;for(const a of vivos()){a.est='foge';a.alvo=null;a.medo=0;a.quer=0;a.e.state='patrol';}const c=L.L[0],r=L.L[1];if(c.est==='morre'&&r.vivo){r.est='busca';}flashPrompt('Um assobio curto. O mato engole os que sobraram.');addKarma(3,diz);};
  const fim=()=>{if(est==='fim')return;est='fim';addKarma(3,diz);};
  const recolhe=()=>{est='tocaia';sinal=sinalT=0;falou=0;for(const a of L.L)if(a.vivo&&a.est==='luta'){a.nasce();}};

  /* ================= MONTAR ================= vem quando alguém chega a 150 m; some a 240 */
  const bytes=t=>{const s=atob(t),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u;},folga=()=>new Promise(r=>setTimeout(r));
  raiz=new THREE.Group();raiz.userData.keep=true;raiz.visible=false;scene.add(raiz);
  const monta=()=>{if(fase)return L.pronta;fase=1;const t0=performance.now();return L.pronta=(async()=>{const[P,Q,R]=await Promise.all([__pacote('emboscada'),__pacote('cavaleiro'),__pacote('vazios')]),TL=new THREE.TextureLoader(),tx=async(u,cor,rep=1)=>{const x=await V8.umaSo(u,cor,rep);if(rep)x.wrapS=x.wrapT=THREE.RepeatWrapping;x.anisotropy=4;x.colorSpace=cor?THREE.SRGBColorSpace:THREE.NoColorSpace;return x;},par=(D,n,c=1)=>Promise.all([tx(D[n+'-c'],c),tx(D[n+'-n'],0)]);
      const[aco,sarja,elos,couro,tabua,feltro,canhamo,linho,gente]=await Promise.all([par(Q,'aco',0),par(Q,'sarja'),par(Q,'elos',0),par(Q,'couro'),par(Q,'tabua'),par(R,'feltro'),par(R,'canhamo'),par(R,'linho'),tx(R.gente,1,0)]),TX={aco,sarja,elos,gente};for(const[n,t]of Object.entries({couro,tabua,feltro,canhamo,linho,viga:tabua,ferro:aco})){TX[n+'-c']=t[0];TX[n+'-n']=t[1];}await folga();
      for(let i=0;i<4;i++){const a=new Assassino(i),q=a.q,partes=await V8.gundar.desempacota(bytes(P['corpo-'+q])),E=new Int16Array(await new Response(new Blob([bytes(P['borda-'+q])]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()),n=E.length/4,c=a.C=new G.Corpo(G.OSSOS);for(const s of'ED'){c.polos['braco'+s]=V(0,0,-1);c.polos['coxa'+s]=V(0,0,1);}c.q=q;c.redeM={visible:true};c.veste(partes,G.materias(TX,G.OLHOS[q],q,a.T.cor));
        /* peça miúda não faz sombra que se veja */c.sombra.forEach((h,j)=>{if(/olho|fio|corda|pena|pelo|pele|latao|placa|trapo|cabo|gola|gibao|bota/.test(c.longe[j].name))c.g.remove(h);});
        let v=0;const k_=[0,0],J=[c.malhas,c.longe];for(const p of partes){const m=p.P.length/3,b=new Float32Array(m*4);for(let k=0;k<m;k++,v++)for(let s=0;s<4;s++)b[k*4+s]=E[s*n+v]/32767*3;J[p.l][k_[p.l]++].geometry.setAttribute('aE',new THREE.BufferAttribute(b,4));}
        if(q===2){const gc=new THREE.CylinderGeometry(.0021,.0021,1,5,1);gc.translate(0,.5,0);const mc=new THREE.MeshStandardMaterial({color:0x9a8a68,roughness:.85});c.corda=[0,1].map(()=>{const m=new THREE.Mesh(gc,mc);m.frustumCulled=false;c.g.add(m);return m;});}
        c.raiz=V(0,.96,0);c.g.scale.setScalar(a.S);c.g.traverse(o=>{o.userData.keep=true;});raiz.add(c.g);L.L.push(a);await folga();}
      fazRede();fazV();po=nuvem();po.userData.keep=true;raiz.add(po);for(let i=0;i<40&&troncos().length<3;i++)await new Promise(r=>setTimeout(r,200));
      for(const a of L.L)a.nasce();V8.tinge(L,raiz,/olho|brasa|fogo|pele|rosto|cara|mao|barba|cabelo/);try{await renderer.compileAsync(raiz,camera,scene);}catch(x){}L.ms=performance.now()-t0|0;L.ok=1;fora=1;if(!L.ativo)guarda();})().catch(x=>{console.error('Assassinos',x);L.erro=String(x&&x.stack||x);});};

  /* ================= TEMPO ================= */
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);tique(dt);};let fora=1,tA=0;
  const renasce=()=>{est='tocaia';sinal=sinalT=fala=falou=0;preso=null;RD.t=-1;if(redeM)redeM.visible=redeP.visible=false;VI.forEach((v,i)=>{v.est=0;poeV(i);});for(const a of L.L)a.nasce();if(!L.L[0].vivo&&vivos().length)est='semchefe';};
  function tique(dt){const D=player.zone!==Zn?1e9:H(player.pos.x-O.x,player.pos.z-O.z);if(dt>0)suja(Math.min(dt,.05));if(!L.ativo||!L.ok)return;raiz.visible=D<240;if(D>=240){if(!fora){fora=1;preso=null;for(const a of L.L)a.tira();}return;}if(fora){fora=0;renasce();}
    if(dt<=0)return;dt=Math.min(dt,.05);vez-=dt;ult+=dt;if((tA-=dt)<0){tA=2;troncos();}
    if(emp){player.pos.x+=emp.x*dt;player.pos.z+=emp.z*dt;emp.x*=1-dt*4;emp.z*=1-dt*4;collide(player.pos,.55,Zn);if((emp.t-=dt)<=0)emp=null;}
    voa(dt);rede(dt);poT+=dt;po.visible=poT<2.6;if(po.visible){const u=po.material.uniforms;u.uA.value=poT;u.uL.value=dayCycle.isNight?.10:.80;u.uH.value=renderer.domElement.height*1.2;}
    /* preso na rede: dois segundos, ou três golpes */if(preso){const p=player.pos,d=H(p.x-preso.x,p.z-preso.z);if(d>.22){p.x=preso.x+(p.x-preso.x)/d*.22;p.z=preso.z+(p.z-preso.z)/d*.22;}if(player.atkT>0&&!(preso.at>0)){preso.t-=.65;V8.som('rasga',p.x,p.z,{v:.5,rate:1.2});}preso.at=player.atkT;if((preso.t-=dt)<=0||player.dead)preso=null;}
    /* sinal antes, sempre; depois quem chama vem */const c=L.L[0];
    if(est==='tocaia'&&c.vivo&&!player.dead){const d=c.dist();if(!sinal&&d<46){sinal=1;sinalT=0;const p=pt(-4,6);if(Math.random()<.5)V8.som('galho',p.x,p.z,{v:.8,rate:.9,ref:14,prio:2,legenda:'um galho quebra no mato'});else V8.som('corvo',p.x,p.z,{v:.8,ref:14,prio:2,legenda:'um corvo levanta voo. O resto cala'});}if(sinal)sinalT+=dt;if(sinalT>4&&d<16){est='chega';fala=0;flashPrompt('«Boa tarde. Sozinho na estrada?»');}if(d>70)sinal=0;}
    else if(est==='chega'&&c.vivo){const d=c.dist();fala+=d<4.2?dt:dt*.25;if(player.dead||d>40)recolhe_();else if(fala>8||falou&&d>5.5||fala>1&&d>9)ataca(falou?'«Então fica a bolsa e fica você.»':'Ele olha por cima do seu ombro.');}
    else if(est==='semchefe'&&!player.dead){if(!sinal&&D<46){sinal=1;sinalT=0;V8.som('galho',O.x,O.z,{v:.8,rate:.9,ref:14,prio:2,legenda:'um galho quebra no mato'});}if(sinal)sinalT+=dt;if(sinalT>4&&D<9)ataca('O mato se abre dos dois lados.');}
    /* ferro no ar perto de quem chama é resposta */if((est==='tocaia'||est==='chega')&&c.vivo&&player.atkT>0&&c.dist()<3)ataca('Ele já estava com a mão na faca.',1);
    for(const a of L.L){if(!a.e)continue;/* outro sistema refez a lista de inimigos */if(!a.e.dead&&!enemies.includes(a.e))enemies.push(a.e);if(a.e.dead){if(a.est!=='morre'&&a.est!=='ausente')a.morre();if(a.est==='morre')a.acaba(dt);}a.quadro();}}
  /* o território empresta o bando a um trecho de estrada e o toma de volta */
  const guarda=()=>{for(const a of L.L){a.tira();if(a.C)a.C.g.visible=false;}raiz.visible=false;fora=1;preso=emp=null;est='tocaia';};
  const muda_=(x,z)=>{O.x=L.X=x;O.z=L.Z=z;for(const q of IT){q.x=x;q.z=z;}};
  L.leva=(F,faltam=0)=>{if(L.ativo||fase&&!L.ok||L.erro||!F.rua)return false;RUA=F.rua;ALTO=1;O.yaw=pt(0,0).yaw;const a=pt(3,9.5),b=pt(3,-9.5);if(chao(b.x,b.z)>chao(a.x,a.z))ALTO=-1;for(const n of CH)L[n]=0;L.mortos=faltam;muda_(F.X,F.Z);L.ativo=1;fora=1;if(!fase)monta();else troncos();return L;};
  /* pagou, espantou ou matou: aquele trecho está resolvido */L.feito=()=>est==='fim'||L.fugiu||L.pago?15:L.mortos;
  L.devolve=()=>{L.ativo=0;if(L.ok)guarda();RUA=null;muda_(LA,LA);};
  const recolhe_=()=>{est='tocaia';sinal=0;falou=0;fala=0;};

  /* ================= PALAVRA E ESPÓLIO ================= */
  const IT=[];IT.push(addInteract(Zn,O.x,O.z,46,'Falar com o estranho',()=>{const c=L.L[0];if(!c||!c.vivo)return;falou=1;const q=[];if(player.coins>=12)q.push(['Dar 12 Lume e passar',()=>{player.coins-=12;L.pago=gameDay||1;est='pago';for(const a of L.L)if(a.vivo){a.est='sai';a.alvo=null;a.medo=0;}showDialogue('Estranho','Ele não conta. Assobia baixo, e três sombras se levantam do mato, uma delas com uma besta. «Boa viagem.»');saveGame();}]);
      q.push(['Apontar a sombra no mato',()=>{ataca('«Olho bom. Pena.»',1);}]);q.push(['Seguir caminho',()=>{fala=6.5;}]);openChoice('Estranho','«Estrada comprida. Doze de Lume e ela fica mais curta.» A mão direita dele não aparece.',q);},{cond:()=>{const c=L.L[0];return!!c&&c.vivo&&c.est==='tocaia'&&(est==='chega'||est==='tocaia')&&!falou&&c.dist()<3.4;}}));
  const ACHA=['Um saco de cinza peneirada e um anel de casamento que não é do tamanho dele.','Chumbos de pesca. Na barra da rede, um remendo caprichado, de quem já viveu disso.','Sete virotes, contados e recontados. Um cabelo trançado, guardado em papel.','Uma lista de nomes, metade riscada. O seu não está. Ainda.'],perto=()=>L.L.find(a=>a.est==='morre'&&a.e&&!a.levado&&a.mT>5&&!(L.revistados>>a.i&1)&&H(player.pos.x-a.e.pos.x,player.pos.z-a.e.pos.z)<2.2);
  IT.push(addInteract(Zn,O.x,O.z,90,'Revistar o corpo',()=>{const a=perto();if(!a)return;L.revistados|=1<<a.i;const n=5+(Math.random()*11|0);player.coins+=n;showDialogue('Nos bolsos',ACHA[a.i]+' E '+n+' Lume.');saveGame();},{cond:()=>!!perto()}));
  const _de=COPIA?COPIA.de:damageEnemy;if(!COPIA)damageEnemy=function(e,dano,k){if(!e.as||e.as.e!==e)return _de(e,dano,k);if(!e.dead)e.as.leva_(dano);};

  /* ================= GUARDAR ================= */
  const CH=['mortos','revistados','pago','fugiu','levado'];/* quem guarda é o território: mortos e trecho resolvido */
  const _ax=V8.applyExtra;if(!COPIA)V8.applyExtra=d=>{_ax(d);emp=preso=null;cego=0;};
  /* para os testes */Object.assign(L,{golpes:GOLPES,tique,monta,ataca,quem:()=>player,bate:(i,d,p)=>{player.atkHeavy=!!p;damageEnemy(L.L[i].e,d,0);player.atkHeavy=false;},est:()=>est,preso:()=>preso,cego:()=>cego,RD,VI,chao,pt,renasce,poe_:n=>{est=n;},falar:()=>interactables.find(q=>q.label==='Falar com o estranho'),rev:()=>interactables.findLast(q=>q.label==='Revistar o corpo'&&q.x===O.x)});
  return L;
});
