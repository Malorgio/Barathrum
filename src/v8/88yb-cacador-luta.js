/* ---------- CAÇADOR DOS BOSQUES: ROTINA, TIRO E FIM ----------
   Ficha em docs/INIMIGOS-COMBATE.md, seção 6. Corpo e movimentos saem da prévia aprovada (88y9); o mato, de 88ya.
   Vive da distância: avisa no chão, atira de trás de tronco e, a cada dois tiros, troca de árvore. Nunca vem para perto.
   Contra ele: tronco, escudo, zigue-zague, e correr atrás até faltar fôlego nele. */
V8.molde('cacador',COPIA=>{
  const G=V8.cacador,K=V8.cavaleiro,W=V8.mato,{V,eul,mix,clamp,ss,soma,respira}=K,{MOV,P0,AG,VE,CE,VC,CC,ESCALA:E0,TAM,poseA,estica,poeFlecha,largaArco,giroArco,empunha,naAljava}=G,GU=G.G,RG=V8.REGUA,S=E0*RG,H=Math.hypot,PI=Math.PI,Zn='vila',GR=PI/180;
  const volta=a=>((a+PI)%(2*PI)+2*PI)%(2*PI)-PI,sorte=(a,b)=>a+(b-a)*Math.random(),chao=(x,z)=>groundH(x,z),HP=70,PO=25,VEL=48,LONGE=V(0,-60,0);
  const L=(COPIA?{}:V8).cacadores={ok:0,ms:0,morto:0,revistado:0,fugiu:0,amigo:0,L:[],ativo:0};
  /* dano em % da vida; tira = % do fôlego de quem bloqueia */
  const TIRO={mirado:{d:20,tira:.15,sangra:7},pesada:{d:28,tira:.45,sangra:9}},FACA=[.95,1.13,9];
  const RET=['bacia','peE','peD','maoD','maoE'],anda=(p,z)=>{const q={...p};for(const c of RET){const a=p[c].slice();a[2]+=z;q[c]=a;}return q;},desl=(p,x,z)=>{const q={...p};for(const c of RET){const a=p[c].slice();a[0]+=x;a[2]+=z;q[c]=a;}return q;};
  const mistura=(a,b,k)=>{const q={};for(const c in b)q[c]=a[c]?b[c].map((v,i)=>mix(a[c][i]??v,v,k)):b[c];return q;};
  const LC=CC*6,LE=CE*4;
  let raiz=null,fase=0,emp=null,preso=null,visto=0,sinoT=0;

  /* ================= FLECHAS NO AR ================= uma peça só, repetida: no ar, cravadas, e as mais velhas somem */
  const NF=14,FL=[];let malhaF=null,proxF=0;
  const fazF=()=>{const P=[],N=[],C=[],I=[],q=(a,b,c,d,cor)=>{const i=P.length/3,n=b.clone().sub(a).cross(c.clone().sub(a)).normalize();for(const p of[a,b,c,d]){P.push(p.x,p.y,p.z);N.push(n.x,n.y,n.z);C.push(...cor);}I.push(i,i+1,i+2,i,i+2,i+3);};
    for(let k=0;k<6;k++){const f=j=>[Math.cos(j*PI/3)*.0045,Math.sin(j*PI/3)*.0045],[a,b]=[f(k),f(k+1)];q(V(a[0],a[1],0),V(b[0],b[1],0),V(b[0],b[1],TAM-.05),V(a[0],a[1],TAM-.05),[.30,.19,.10]);}
    q(V(-.0165,0,TAM-.045),V(.0165,0,TAM-.045),V(.001,0,TAM+.017),V(-.001,0,TAM+.017),[.20,.19,.18]);q(V(0,-.006,TAM-.045),V(0,.006,TAM-.045),V(0,.001,TAM+.015),V(0,-.001,TAM+.015),[.20,.19,.18]);
    for(let k=0;k<3;k++){const a=k*2*PI/3+PI/2,u=V(Math.cos(a),Math.sin(a),0);q(u.clone().multiplyScalar(.004).setZ(.028),u.clone().multiplyScalar(.004).setZ(.153),u.clone().multiplyScalar(.015).setZ(.120),u.clone().multiplyScalar(.018).setZ(.034),[.34,.32,.28]);}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setIndex(I);
    malhaF=new THREE.InstancedMesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.7,side:THREE.DoubleSide}),NF);malhaF.frustumCulled=false;malhaF.castShadow=false;malhaF.userData.keep=true;for(let i=0;i<NF;i++){FL.push({est:0,p:V(0,-90,0),v:V(0,0,1),t:0});poeF(i);}raiz.add(malhaF);};
  const _m=new THREE.Matrix4(),_q=new THREE.Quaternion(),_z=V(0,0,1),_u=V(1,1,1);
  const poeF=i=>{const f=FL[i],d=f.v.clone().normalize();if(f.est===2&&f.t<.5){const k=Math.exp(-f.t*9);d.x+=.035*Math.sin(f.t*95)*k;d.y+=.03*Math.cos(f.t*88)*k;d.normalize();}_q.setFromUnitVectors(_z,d);malhaF.setMatrixAt(i,_m.compose(f.est?f.p:LONGE,_q,_u));malhaF.instanceMatrix.needsUpdate=true;};
  const parte=(p,v,o)=>{const i=proxF;proxF=(proxF+1)%NF;Object.assign(FL[i],{est:1,p,v,t:0,o});poeF(i);};
  const voa=dt=>{for(let i=0;i<NF;i++){const f=FL[i];if(!f.est)continue;f.t+=dt;if(f.est===2){if(f.t<.6)poeF(i);continue;}
      const n=Math.max(1,Math.ceil(dt*VEL/.35)),h=dt/n;for(let k=0;k<n&&f.est===1;k++){f.v.y-=9.8*h;const d=f.v.clone().normalize(),a=f.p.clone().addScaledVector(d,TAM);f.p.addScaledVector(f.v,h);const b=f.p.clone().addScaledVector(d,TAM);
        /* a ponta manda: tronco, gente, chão */const u=W.barra(a.x,a.z,b.x,b.z);if(u<=1){crava(f,a.lerp(b,u),d);V8.som('tabua',f.p.x,f.p.z,{v:.7,rate:1.5,ref:6});break;}
        const x=player.pos.x,z=player.pos.z,y0=chao(x,z),alto=V8.agachado?1.15:1.75;if(!player.dead&&player.zone===Zn&&player.rollT<=0&&H(b.x-x,b.z-z)<.36&&b.y>y0+.05&&b.y<y0+alto){f.est=0;fere(f.o,a,d);break;}
        const g=chao(b.x,b.z);if(b.y<g){crava(f,b,d);V8.som('galho',b.x,b.z,{v:.55,rate:1.3,ref:6});spawnBurst(b.x,g+.03,b.z,0x3a2f22,6);break;}
        if(f.t>3)f.est=0;}
      poeF(i);}};
  const crava=(f,ponta,d)=>{f.est=2;f.t=0;f.v.copy(d);f.p.copy(ponta).addScaledVector(d,-TAM+.07);};
  const joga=(x,z,f)=>{emp={x:x*f,z:z*f,t:.3};},faisca=(x,y,z,n)=>spawnBurst(x,chao(x,z)+y,z,0xffd9a0,n);
  /* q = quem atirou ou cortou; d = para onde ia */
  const fere=(o,de,d)=>{const e=C.e,q=H(d.x,d.z)||1,dx=d.x/q,dz=d.z/q,frente=Math.abs(volta(Math.atan2(-dx,-dz)-player.yaw))<1.25;V8.danoDe&&V8.danoDe(player.pos.x-dx*6,player.pos.z-dz*6);let v=V8.vidaRef()*o.d/100;L.acertos=(L.acertos||0)+1;
    if(o.d&&player.blocking&&player.st>0&&frente){player.st-=player.maxSt*o.tira;L.aparadas=(L.aparadas||0)+1;V8.som('tabua',player.pos.x,player.pos.z,{v:.9,rate:o.tira>.3?.8:1.2});hitStopT=Math.max(hitStopT,.03);faisca(player.pos.x-dx*.5,1.25,player.pos.z-dz*.5,5);if(player.st<=0){player.st=0;player.blocking=false;player.hurtT=.8;v*=.5;}else v*=.10;if(o.tira>.3)joga(dx,dz,1.8);const b=player.blocking;player.blocking=false;if(v>=1)damagePlayer(v,{trueDmg:true,attackerName:'Caçador'});player.blocking=b;return;}
    damagePlayer(v,{trueDmg:true,attackerName:'Caçador'});hitStopT=Math.max(hitStopT,.04);camShake=Math.max(camShake,.10+o.d*.010);V8.som('morde',player.pos.x,player.pos.z,{v:.6,rate:1.05});if(o.sangra)player.bleed=Math.max(player.bleed||0,o.sangra);joga(dx,dz,o.d>25?2.6:1.2);};

  /* ================= O HOMEM ================= */
  const C={cd:{},e:null,C:null,
    get vivo(){return!!this.e&&!this.e.dead;},
    som(n,o){V8.som(n,this.e.pos.x,this.e.pos.z,o);},
    dist(){return H(player.pos.x-this.e.pos.x,player.pos.z-this.e.pos.z)/RG;},
    ang(){return volta(Math.atan2(player.pos.x-this.e.pos.x,player.pos.z-this.e.pos.z)-this.yaw);},
    ve(){return W.barra(this.e.pos.x,this.e.pos.z,player.pos.x,player.pos.z,.06)>1;},
    posa(){let p;const t=this.t;if(this.clip)p=MOV[this.clip].f(Math.min(t,MOV[this.clip].dur));else if(this.modo==='corre'){const u=t%LC;p=anda(MOV.corrida.f(u),-VC*u);}else if(this.modo==='espreita'){const u=t%LE;p=anda(MOV.espreita.f(u),-VE*u);}else if(this.modo==='guarda')p=respira(GU,t);else if(this.modo==='agacha')p=respira(AG,t);else p=MOV.escuta.f(t%MOV.escuta.dur);
      if(this.bl>0&&this.ant)p=mistura(this.ant,p,ss(0,1,1-this.bl/this.bd));return p;},
    leva(x,z){const s=Math.sin(this.yaw),c=Math.cos(this.yaw);this.x+=(x*c+z*s)*S;this.z+=(-x*s+z*c)*S;},
    /* troca de movimento sem salto: a raiz vai para baixo da bacia e a pose velha se desfaz na nova */
    troca(clip,modo,t,bd){const a=this.p;this.clip=clip;if(modo)this.modo=modo;this.t=t;this.bl=0;const n=this.posa();if(a){const dx=a.bacia[0]-n.bacia[0],dz=a.bacia[2]-n.bacia[2];this.leva(dx,dz);this.ant=desl(a,-dx,-dz);this.bl=this.bd=bd;}this.feito={};this.solto=null;this.ponta=null;},
    toca(n,t=0,bd=.18){this.troca(n,null,t,bd);},
    segue(m,bd=.3){if(this.clip||this.modo!==m)this.troca(null,m,m==='parado'?sorte(0,9):0,bd);},
    some(n){this.C.livre[n]=LONGE.clone();this.C.gira(n,new THREE.Quaternion());},
    /* flecha: na aljava -> na mão -> na corda. Depois da soltura quem voa é outra peça */
    flecha(){const c=this.C,q=c.arq,o=this.clip&&MOV[this.clip].fl,f=o||(!this.clip&&this.modo==='espreita'&&this.bl<=0?MOV.espreita.fl:null),t=this.t;for(const n of['flecha','flecha2'])if(!f||n!==f.n)this.some(n);if(!f)return;if(t<f.pega||t>=f.solta)return this.some(f.n);
      const na=q.fio.clone(),mira=q.apoio.clone().sub(na).normalize();if(t>=f.noca)return poeFlecha(c,f.n,na,mira,0);const u=(t-f.pega)/(f.noca-f.pega),k=ss(.55,1,u),d0=naAljava(c),meio=V(-.55,-.25,.8),d=u<.5?d0.lerp(meio,ss(.12,.5,u)):meio.lerp(mira,ss(.5,.95,u));poeFlecha(c,f.n,q.palma.clone().addScaledVector(q.lam,.034).lerp(na,k),d,0);},
    poe(){const c=this.C,e=this.e,p=this.p=this.posa(),b=p.bacia,s=Math.sin(this.yaw),k=Math.cos(this.yaw),o=this.clip&&MOV[this.clip];e.pos.set(this.x+(b[0]*k+b[2]*s)*S,0,this.z+(-b[0]*s+b[2]*k)*S);
      if(!e.dead){const x=e.pos.x,z=e.pos.z;collide(e.pos,.30*RG,Zn);this.x+=e.pos.x-x;this.z+=e.pos.z-z;}
      e.yaw=this.yaw;c.g.position.set(this.x,mix(chao(this.x,this.z),chao(e.pos.x,e.pos.z),.5),this.z);c.g.rotation.y=this.yaw;c.livre={};poseA(c,p);let treme=0;const f=o&&o.fl,t=this.t;if(f&&t>f.solta&&t<f.solta+.5)treme=.016*Math.sin((t-f.solta)*230)*Math.exp(-(t-f.solta)*13);
      if(o&&o.larga&&t>o.larga){if(!this.solto){c.livre={};poseA(c,o.f(o.larga));c.aplica();this.solto={p:c.pos.arco.clone(),q:c.rot.arco.clone()};c.livre={};poseA(c,p);}
        const q=this.solto,u=t-o.larga,qf=giroArco(V(.96,.10,-.25).normalize(),V(.25,0,.97).normalize()),w=clamp(u/.27,0,1),v=clamp((u-.27)/.2,0,1);if(w>=1&&!this.feito.arco){this.feito.arco=1;this.som('tabua',{v:.45,rate:1.4});}largaArco(c,V(q.p.x+.10*w,mix(q.p.y,.030,w*w)+.035*Math.sin(PI*v)*(1-v),q.p.z+.04*w),q.q.clone().slerp(qf,ss(0,1,w)));}
      else if(o&&o.encosta&&this.bl<=0)largaArco(c,V(.62,.80,.10),giroArco(V(.86,.28,-.42).normalize(),V(-.30,.94,.04).normalize()));
      if(o&&o.faca&&t>=o.faca)empunha(c);this.flecha();c.aplica();estica(c,treme);},
    nasce(){this.tira();const sumiu=L.morto||L.fugiu&&(gameDay||1)<=L.fugiu,h=ROTA[0];Object.assign(this,{x:h.x,z:h.z,yaw:Math.atan2(W.rx,W.rz),modo:'parado',clip:null,t:sorte(0,5),ant:null,bl:0,bd:.2,p:null,feito:{},solto:null,ponta:null,mede:1,tiros:0,corridas:0,folego:0,calmo:9,alvo:null,passo:0,esperaT:0,cego:0,travaT:0,mT:0,medoT:0,cd:{}});this.C.g.visible=!sumiu;if(sumiu){this.est='ausente';return;}this.est='paz';
      this.e={k:{g:this.C.g},pos:new THREE.Vector3(h.x,0,h.z),home:new THREE.Vector3(h.x,0,h.z),yaw:this.yaw,hp:HP,maxHp:HP,state:'patrol',atkT:0,cool:0,hurtT:0,walkPh:0,dead:false,souls:85,hitDone:false,zone:Zn,dmg:14,speed:1.5,alert:0,aggro:0,name:V8.nomeTerra('Caçador dos Bosques',L.terra),baseName:'Caçador dos Bosques',boss:false,bossId:null,slamCool:1e9,slamT:0,grabT:0,retreatT:0,ring:null,kind:'cacador',zoneId:null,posture:PO,eco:true,ca:this,brain:(e,dt)=>this.pensa(e,dt)};
      enemies.push(this.e);this.poe();},
    tira(){if(!this.e)return;const i=enemies.indexOf(this.e);if(i>=0)enemies.splice(i,1);if(lockTarget===this.e)lockTarget=null;this.e=null;},

    /* ================= ANDAR ================= */
    gira(a,max,dt){this.yaw=volta(this.yaw+clamp(volta(a-this.yaw),-max*GR*dt,max*GR*dt));return Math.abs(volta(a-this.yaw));},
    /* vai a um ponto; true quando chega. Tronco no caminho: desvia para o lado mais curto */
    vai(p,modo,dt){const e=this.e,dx=p.x-e.pos.x,dz=p.z-e.pos.z,d=H(dx,dz),cor=modo==='corre',pr=cor?V8.PRESSA:1,v=cor?VC*pr:VE;if(d<(cor?.45:.25))return true;let a=Math.atan2(dx,dz);const fr=Math.min(d,cor?2.6:1.2),fx=Math.sin(this.yaw),fz=Math.cos(this.yaw);let pior=null,m=9;for(const o of W.arv){const x=o.x-e.pos.x,z=o.z-e.pos.z,f=x*fx+z*fz,l=x*fz-z*fx;if(f>0&&f<fr+o.r&&Math.abs(l)<o.r+.36&&f<m){m=f;pior=l;}}if(pior!==null)a=volta(this.yaw+(pior>0?-.75:.75));
      const q=this.gira(a,cor?420:140,dt);this.segue(modo,.22);const k=q>1.2?.25:1,c=k<1&&pr>1?.8:k,x0=e.pos.x,z0=e.pos.z;this.t+=dt*(c*pr-1);this.leva(0,v*k*dt);/* preso num tronco: desiste do lugar */if(this.ux!==undefined&&H(x0-this.ux,z0-this.uz)<v*dt*.25&&k===1)this.travaT+=dt;else this.travaT=Math.max(0,this.travaT-dt*2);this.ux=x0;this.uz=z0;return this.travaT>.7?(this.travaT=0,true):false;},
    /* atrás de tronco, meio corpo de fora, com linha até o jogador */
    lugar(){const e=this.e,px=player.pos.x,pz=player.pos.z,L_=[],x0=e.pos.x,z0=e.pos.z;for(const o of W.arv){const dp=H(o.x-px,o.z-pz);if(dp<10||dp>25)continue;const cam=H(o.x-x0,o.z-z0);if(cam<3.5||cam>24||H(o.x-W.X,o.z-W.Z)>50)continue;const ax=(o.x-px)/dp,az=(o.z-pz)/dp;
        for(const s of[-1,1]){const x=o.x+ax*(o.r+.10)+az*s*(o.r+.34),z=o.z+az*(o.r+.10)-ax*s*(o.r+.34);if(W.arv.some(q=>q!==o&&H(q.x-x,q.z-z)<q.r+.45))continue;if(W.barra(x,z,px,pz,.10)<=1)continue;
          /* não passa colado em quem o persegue */const dx=x-x0,dz=z-z0,u=clamp(((px-x0)*dx+(pz-z0)*dz)/(dx*dx+dz*dz),0,1),per=H(x0+dx*u-px,z0+dz*u-pz);if(per<Math.min(5,H(x0-px,z0-pz)*.8))continue;L_.push([Math.abs(dp-16)+cam*.25+sorte(0,4),x,z]);}}
      L_.sort((a,b)=>a[0]-b[0]);if(L_[0])return{x:L_[0][1],z:L_[0][2]};const d=H(x0-px,z0-pz)||1,a=Math.atan2(x0-px,z0-pz)+sorte(-.7,.7);return{x:x0+Math.sin(a)*Math.max(4,14-d),z:z0+Math.cos(a)*Math.max(4,14-d)};},
    muda(){this.alvo=this.lugar();this.tiros=0;this.cego=0;this.travaT=0;},

    /* ================= DECIDIR ================= */
    nota(){if(this.est!=='paz'||this.clip==='aviso')return;this.est='avisa';this.alvo=null;this.esperaT=0;this.e.alert=1;this.segue('guarda',.35);},
    pensa(e,dt){if(!this.C||dt<=0||e.dead)return;dt=Math.min(dt,.05);const d=this.dist(),vivo=!player.dead&&player.zone===Zn,cl=this.clip,vel=player.vel?V8.ritmo():0,r=H(player.pos.x-W.X,player.pos.z-W.Z);e.hurtT=Math.max(0,e.hurtT-dt);this.t+=dt;this.bl=Math.max(0,this.bl-dt);this.calmo+=dt;for(const n in this.cd)this.cd[n]-=dt;if(this.calmo>2.5)e.posture=Math.min(PO,(e.posture??PO)+6*dt);
      if(cl&&this.t>=MOV[cl].dur-.02){if(cl==='postura'||cl==='queda'){e.postureBroken=0;e.posture=PO;}if(cl==='aviso'){this.est='espera';this.esperaT=0;}if(cl!=='laco'||this.est!=='paz'||--this.voltas<=0)this.troca(null,this.est==='paz'?'parado':'guarda',0,.2);else this.t-=MOV.laco.dur;this.mede=sorte(.1,.4);if(this.est==='luta'&&(cl==='dano'||cl==='postura'||cl==='queda'||cl==='faca'||this.tiros>=2))this.muda();}
      else if(cl){if(MOV[cl].fl)this.atira(cl,dt);else if(cl==='faca')this.corta(dt);else if(cl==='laco'&&this.est!=='paz')this.troca(null,'guarda',0,.35);if(this.est==='paz'&&vivo)this.percebe(d,vel,dt);}
      else if(this.est==='paz'){e.state='patrol';this.rotina(dt);if(vivo)this.percebe(d,vel,dt);}
      else if(this.est==='avisa'){const q=this.gira(this.yaw+this.ang(),200,dt);this.segue('guarda',.3);if((this.esperaT+=dt)>.35&&q<.12&&!this.clip){if(d>5&&this.ve()){visto=1;this.toca('aviso',0,.22);}else{this.est='espera';this.esperaT=0;}}}
      else if(this.est==='espera'){e.state='patrol';this.esperaT+=dt;this.gira(this.yaw+this.ang(),130,dt);this.segue(d>9?'guarda':'guarda',.3);if(vivo&&d<13&&d>2.6&&vel>5.2&&Math.abs(volta(Math.atan2(e.pos.x-player.pos.x,e.pos.z-player.pos.z)-player.yaw))<.5)this.medoT+=dt;else this.medoT=0;if(this.medoT>.45)ofende('Você corre para cima dele. A mão já está na aljava.');else if(r>46||d>44||!vivo){this.est='paz';this.passo=0;visto=0;}}
      else if(this.est==='foge')this.escapa(dt,d);
      else if(this.est==='luta'){if(!vivo||r>70){this.est='paz';this.alvo=null;visto=0;}else{e.state='chase';this.caca(d,vel,dt);}}
      if(this.vivo){/* ferro no ar perto dele é desafio */if(vivo&&(this.est==='paz'||this.est==='espera')&&d<3&&player.atkT>0&&Math.abs(volta(Math.atan2(e.pos.x-player.pos.x,e.pos.z-player.pos.z)-player.yaw))<.9)ofende('Ele salta para trás. O arco vem junto.');
        if(vivo&&d<.65&&d>.001){const k=(.65-d)/d;player.pos.x+=(player.pos.x-e.pos.x)*k;player.pos.z+=(player.pos.z-e.pos.z)*k;}this.poe();}},
    /* conhecido passa; estranho é visto de longe, ouvido de perto */
    percebe(d,vel,dt){if(L.amigo||visto)return;const olho=(dayCycle.isNight?17:30)*(V8.agachado?.55:1),ouve=(vel>5?20:vel>.5?9:3)*(V8.agachado?.4:1);if(d<ouve||d<olho&&Math.abs(this.ang())<1.15&&this.ve())this.nota();},
    /* confere o laço, escuta, vai agachado para o próximo ponto */
    rotina(dt){const p=ROTA[this.passo%ROTA.length];if(this.modo==='parado'&&!this.alvo){if((this.mede-=dt)<0){this.passo++;this.alvo=ROTA[this.passo%ROTA.length];}return;}
      if(!this.alvo)this.alvo=p;const longe=H(this.alvo.x-this.e.pos.x,this.alvo.z-this.e.pos.z);if(this.vai(this.alvo,longe>13?'corre':'espreita',dt)){const l=this.alvo.laco;this.alvo=null;this.mede=sorte(8,15);if(l){l.armado=true;l.arma.visible=true;this.voltas=2;this.yaw=volta(this.yaw);this.toca('laco',0,.45);}else this.segue('parado',.5);}},
    caca(d,vel,dt){const e=this.e,a=this.ang();
      /* parado de costas para a árvore, recupera fôlego */if(!this.alvo)this.folego=Math.max(0,this.folego-dt*.10);
      if(this.alvo){if(this.vai(this.alvo,'corre',dt)){this.alvo=null;this.segue('guarda',.22);this.mede=sorte(.05,.35);}else{this.folego=Math.min(1.4,this.folego+dt*.11);/* sem fôlego e alcançado: vira e puxa a faca */if(this.folego>1&&d<2.6){this.alvo=null;this.segue('guarda',.2);this.mede=.1;}}return;}
      this.segue('guarda',.25);this.gira(this.yaw+a,230,dt);this.mede-=dt;
      if(d<1.7&&!(this.cd.faca>0)&&Math.abs(a)<.6){this.cd.faca=2.4;this.toca('faca',.22,.14);this.som('folego',{v:.4,rate:1.1,ref:4});return;}
      if(d<6.5&&this.folego<1&&!(this.cd.corre>0)){this.cd.corre=1.2;this.muda();return;}
      if(this.ve()){this.cego=0;if(this.mede<0&&Math.abs(a)<.20&&d>2.4){const n=player.blocking&&d>8&&Math.random()<.65||d>12&&Math.random()<.25?'pesada':'mirado';this.tiros++;this.toca(n,0,.18);}}
      else if((this.cego+=dt)>.9)this.muda();},
    /* mira até um instante antes de soltar; dali em diante a flecha vai para onde o jogador ia */
    atira(cl,dt){const o=MOV[cl],f=o.fl,t=this.t;if(t<f.solta-.12)this.gira(this.yaw+this.ang(),t<f.noca?230:95,dt);else if(!this.feito.mira){this.feito.mira=1;const d=this.dist(),T=d*RG/VEL,k=cl==='aviso'?0:.7;this.mira=V(player.pos.x+(player.vel?player.vel.x:0)*(T+.12)*k,0,player.pos.z+(player.vel?player.vel.z:0)*(T+.12)*k);}
      if(t>=f.noca&&!this.feito.corda){this.feito.corda=1;this.som('torce',{v:.5,rate:1.5,ref:9,prio:2,legenda:cl==='aviso'?'':'uma corda se estica'});V8.ameacaDe(this.e.pos.x,this.e.pos.z);}
      if(t<f.solta||this.feito.solta)return;this.feito.solta=1;const c=this.C;c.livre={};poseA(c,o.f(f.solta-1e-3));this.C.g.updateMatrixWorld(true);const p0=c.g.localToWorld(c.arq.fio.clone()),al=this.mira;
      if(cl==='aviso'){const d=H(al.x-p0.x,al.z-p0.z),k=Math.max(.45,1-1.9/d);al.set(mix(p0.x,al.x,k),0,mix(p0.z,al.z,k));al.y=chao(al.x,al.z)-.02;}else al.y=chao(al.x,al.z)+(V8.agachado?.80:1.18);
      /* o corpo não acompanhou: a flecha sai por onde o arco aponta */const D=H(al.x-p0.x,al.z-p0.z),q=Math.atan2(al.x-p0.x,al.z-p0.z),er=clamp(volta(q-this.yaw),-.16,.16),erro=cl==='aviso'?0:(Math.random()-.5)*.012;al.x=p0.x+Math.sin(this.yaw+er+erro)*D;al.z=p0.z+Math.cos(this.yaw+er+erro)*D;
      const v=al.clone().sub(p0),T=Math.max(.02,(v.length()-TAM)/VEL);v.normalize().multiplyScalar(VEL);v.y+=4.9*T;parte(p0,v,TIRO[cl]||{d:0,tira:0});L.disparos=(L.disparos||0)+1;this.som('chicote',{v:.75,rate:1.7,ref:9,prio:3});if(cl==='aviso'){flashPrompt('«Mais um passo e a próxima não é no chão.»');}},
    corta(dt){const t=this.t,[a,b,pct]=FACA;if(t<a-.1)this.gira(this.yaw+this.ang(),130,dt);/* o passo da frente fecha a distância */if(t>.70&&t<b){const d=this.dist();if(d>.95)this.leva(0,Math.min(1.45*dt,d-.95));}if(t<a||t>b+dt||this.feito.bateu)return;if(!this.feito.som){this.feito.som=1;this.som('asas',{v:.3,rate:1.6,ref:4});}this.poe();this.C.g.updateMatrixWorld(true);const c=this.C,q=[.06,.13,.20].map(k=>c.pos.faca.clone().add(V(-.030,-.195,-.022).multiplyScalar(k/.20).applyQuaternion(c.rot.faca)).applyMatrix4(c.g.matrixWorld)),y0=chao(player.pos.x,player.pos.z),A=this.ponta||q;this.ponta=q;
      for(let i=0;i<3;i++)for(let k=1;k<=3;k++){const p=A[i].clone().lerp(q[i],k/3);if(H(p.x-player.pos.x,p.z-player.pos.z)<.42&&p.y>y0+.05&&p.y<y0+1.8){if(player.rollT>0)return;this.feito.bateu=1;if(parryT>0){this.som('metal',{v:.9,rate:1.3});this.quebra();return;}fere({d:pct,tira:.10,sangra:4},p,V(player.pos.x-this.e.pos.x,0,player.pos.z-this.e.pos.z));return;}}},
    /* abaixo da metade, larga a briga: para o fundo do mato, longe da estrada */
    escapa(dt,d){const e=this.e;this.medoT+=dt;e.state='patrol';if(!this.alvo||H(this.alvo.x-e.pos.x,this.alvo.z-e.pos.z)<1.5){const a=Math.atan2(e.pos.x-player.pos.x,e.pos.z-player.pos.z),b=Math.atan2(-W.rx,-W.rz),g=a+clamp(volta(b-a),-.6,.6);this.alvo={x:e.pos.x+Math.sin(g)*12,z:e.pos.z+Math.cos(g)*12};}if(this.vai(this.alvo,'corre',dt))this.alvo=null;
      if(d>38||this.medoT>5&&d>20&&!this.ve()||this.medoT>20){L.fugiu=gameDay||1;this.est='ausente';this.C.g.visible=false;this.tira();flashPrompt('O mato fechou atrás dele.');saveGame();}},

    /* ================= LEVAR GOLPE ================= */
    quebra(){this.e.posture=PO;this.e.postureBroken=2.6;this.toca('postura',.10,.08);this.som('queda',{v:.4,rate:1.2});},
    leva_(dano){const e=this.e,cl=this.clip,pes=player.atkHeavy,a=Math.abs(this.ang());this.calmo=0;if(this.est==='paz'||this.est==='avisa'||this.est==='espera')ofende();
      _de(e,Math.max(1,Math.round(dano*(a>2.1?1.25:1))),0);if(e.dead){this.morre();return;}this.som('esfola',{v:.5});e.hurtT=.12;
      if(cl==='queda')return;if(cl==='postura'){if(pes){this.toca('queda',.08,.08);e.postureBroken=0;}return;}
      if(e.hp<HP*.5&&this.est==='luta'){this.est='foge';this.medoT=0;this.alvo=null;flashPrompt('Ele olha o sangue na mão e corre.');}
      e.posture=(e.posture??PO)-dano*(pes?1.3:.7);if(e.posture<=0){this.quebra();return;}
      /* corrida não para por arranhão; puxada, sim */if(!(this.est==='foge'&&!pes)||cl)this.toca('dano',.20,.07);},
    morre(){const e=this.e;L.morto=1;this.est='morre';this.mT=0;e.state='idle';this.alvo=null;this.toca('morte',.08,.08);if(lockTarget===e)lockTarget=null;addKarma(-3,'Matou um caçador no próprio mato.');saveGame();},
    acaba(dt){this.mT+=dt;const f=MOV.morte.dur-.01;if(this.t>=f&&this.mT>f+1)return;this.t=Math.min(f,this.t+dt);this.bl=Math.max(0,this.bl-dt);this.poe();if(this.t>3.35&&!this.feito.tomba){this.feito.tomba=1;this.som('queda',{v:.7,rate:1.1});}},
    quadro(){const l=camera.position.distanceTo(this.C.g.position)<(this.perto?21:19);if(l!==this.perto){this.perto=l;this.C.detalhe(l?0:1);}}
  };L.C=C;L.L.push(C);
  const ofende=t=>{if(!C.vivo||C.est==='luta'||C.est==='foge')return;C.est='luta';L.amigo=0;visto=1;C.alvo=null;C.mede=.3;C.tiros=0;C.folego=0;C.e.alert=2;C.e.state='chase';if(!C.clip||C.clip==='laco'||C.clip==='aviso')C.troca(null,'guarda',0,.25);if(t)flashPrompt(t);};
  const _de=COPIA?COPIA.de:damageEnemy;if(!COPIA)damageEnemy=function(e,dano,k){if(!e.ca||e.ca.e!==e)return _de(e,dano,k);if(!e.dead)e.ca.leva_(dano);};

  /* ================= MONTAR ================= vem quando alguém chega a 150 m; some a 240 */
  const ROTA=[],bytes=t=>{const s=atob(t),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u;},folga=()=>new Promise(r=>setTimeout(r));
  raiz=new THREE.Group();raiz.userData.keep=true;raiz.visible=false;scene.add(raiz);
  const monta=()=>{if(fase)return L.pronta;fase=1;const t0=performance.now();return L.pronta=(async()=>{const[P,Q,R]=await Promise.all([__pacote('cacador'),__pacote('cavaleiro'),__pacote('vazios')]),TL=new THREE.TextureLoader(),tx=async(u,cor,rep=1)=>{const x=await V8.umaSo(u,cor,rep);if(rep)x.wrapS=x.wrapT=THREE.RepeatWrapping;x.anisotropy=4;x.colorSpace=cor?THREE.SRGBColorSpace:THREE.NoColorSpace;return x;},par=(D,n,c=1)=>Promise.all([tx(D[n+'-c'],c),tx(D[n+'-n'],0)]);
      const[aco,sarja,elos,couro,tabua,feltro,canhamo,linho,gente]=await Promise.all([par(Q,'aco',0),par(Q,'sarja'),par(Q,'elos',0),par(Q,'couro'),par(Q,'tabua'),par(R,'feltro'),par(R,'canhamo'),par(R,'linho'),tx(R.gente,1,0)]),TX={aco,sarja,elos,gente};for(const[n,t]of Object.entries({couro,tabua,feltro,canhamo,linho,viga:tabua,ferro:aco})){TX[n+'-c']=t[0];TX[n+'-n']=t[1];}await folga();
      const partes=await V8.gundar.desempacota(bytes(P.corpo)),E=new Int16Array(await new Response(new Blob([bytes(P.borda)]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()),n=E.length/4,c=C.C=new G.Corpo(G.OSSOS);for(const s of'ED'){c.polos['braco'+s]=V(0,0,-1);c.polos['coxa'+s]=V(0,0,1);}c.veste(partes,G.materias(TX,G.OLHOS));
      /* peça miúda não faz sombra que se veja */c.sombra.forEach((h,j)=>{if(/olho|fio|corda|bicho|pena|folha|pelo|pele|colete|bota/.test(c.longe[j].name))c.g.remove(h);});
      let v=0;const k_=[0,0],J=[c.malhas,c.longe];for(const q of partes){const m=q.P.length/3,a=new Float32Array(m*4);for(let k=0;k<m;k++,v++)for(let i=0;i<4;i++)a[k*4+i]=E[i*n+v]/32767*3;J[q.l][k_[q.l]++].geometry.setAttribute('aE',new THREE.BufferAttribute(a,4));}
      const gc=new THREE.CylinderGeometry(.0018,.0018,1,5,1);gc.translate(0,.5,0);const mc=new THREE.MeshStandardMaterial({color:0x9a8a68,roughness:.85});c.corda=[0,1].map(()=>{const m=new THREE.Mesh(gc,mc);m.frustumCulled=false;c.g.add(m);return m;});
      c.raiz=V(0,.96,0);c.g.scale.setScalar(S);c.g.traverse(o=>{o.userData.keep=true;});raiz.add(c.g);fazF();
      if(L.ativo)arma();
      V8.tinge(L,raiz,/olho|brasa|fogo|pele|rosto|cara|mao|barba|cabelo/);try{await renderer.compileAsync(raiz,camera,scene);}catch(x){}L.ms=performance.now()-t0|0;L.ok=1;fora=1;if(!L.ativo)guarda();})().catch(x=>{console.error('Caçador',x);L.erro=String(x&&x.stack||x);});};
  /* arma o mato: laços, sinos, riscos e a volta que ele faz entre eles */
  const LI=[],desarma=()=>{for(const q of LI.splice(0)){const i=interactables.indexOf(q);if(i>=0)interactables.splice(i,1);}ROTA.length=0;W.tira();},arma=()=>{W.monta(raiz);
      const vago=p=>!W.arv.some(o=>H(o.x-p.x,o.z-p.z)<o.r+.5),acha=(f,l)=>{for(let k=0;k<60;k++){const a=k*2.4,d=k*.12,p=W.ponto(f+Math.sin(a)*d,l+Math.cos(a)*d);if(vago(p))return p;}return W.ponto(f,l);},perto=l=>{for(let k=0;k<24;k++){const a=k*2.4,p={x:l.x+Math.sin(a)*.72,z:l.z+Math.cos(a)*.72,laco:l};if(vago(p))return p;}return{x:l.x+.7,z:l.z,laco:l};};
      ROTA.push(acha(6,1),perto(W.lacos[0]),acha(8,-7),perto(W.lacos[2]),acha(-1,2),perto(W.lacos[1]));
      for(const l of W.lacos)LI.push(addInteract(Zn,l.x,l.z,1.5,'Desarmar o laço',()=>{l.armado=false;l.arma.visible=false;V8.som('galho',l.x,l.z,{v:.4,rate:1.4});flashPrompt('A vara sobe sozinha. O laço fecha no ar.');},{cond:()=>l.armado&&!preso}));
      const r=W.riscos[0];if(r)LI.push(addInteract(Zn,r.x,r.z,1.7,'Olhar os riscos na casca',()=>showDialogue('A casca','Três riscos de faca, ainda claros. A resina não fechou. Quem riscou volta aqui, e não riscou para enfeitar.')));};
  /* o território empresta o homem a uma mata e o toma de volta. Quem fez as pazes com ele continua em paz, em qualquer mata; morto, o próximo é outro homem */
  const guarda=()=>{C.tira();if(C.C)C.C.g.visible=false;raiz.visible=false;fora=1;visto=0;preso=emp=null;};
  const muda_=(x,z)=>{for(const q of IT){q.x=x;q.z=z;}};
  L.leva=F=>{if(L.ativo||fase&&!L.ok||L.erro)return false;if(L.morto)L.amigo=0;L.morto=L.revistado=L.fugiu=0;W.poe(F.X,F.Z);muda_(F.X,F.Z);L.ativo=1;fora=1;if(!fase)monta();else arma();return L;};
  L.feito=()=>L.morto||L.fugiu?1:0;
  L.devolve=()=>{L.ativo=0;if(L.ok)guarda();desarma();muda_(1e7,1e7);};

  /* ================= TEMPO ================= */
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);tique(dt);};L.tique=tique;let fora=1,tA=0,tC=.5,ant=null;
  function tique(dt){const D=player.zone!==Zn?1e9:H(player.pos.x-W.X,player.pos.z-W.Z);if(!L.ativo||!L.ok)return;raiz.visible=D<240;if(D<70&&(tC-=dt)<0)tC=W.casca()?2.5:20;if(D>=240){if(!fora){fora=1;visto=0;C.tira();}return;}if(fora){fora=0;C.nasce();}
    if(dt<=0)return;dt=Math.min(dt,.05);if((tA-=dt)<0){tA=2;W.troncos();}
    if(emp){player.pos.x+=emp.x*dt;player.pos.z+=emp.z*dt;emp.x*=1-dt*4;emp.z*=1-dt*4;collide(player.pos,.55,Zn);if((emp.t-=dt)<=0)emp=null;}
    voa(dt);const p=player.pos;
    /* laço: segura um tornozelo por um segundo e meio */
    if(preso){const d=H(p.x-preso.x,p.z-preso.z);if(d>.28){p.x=preso.x+(p.x-preso.x)/d*.28;p.z=preso.z+(p.z-preso.z)/d*.28;}if((preso.t-=dt)<=0||player.dead)preso=null;}
    else if(D<34&&!L.amigo&&!player.dead&&player.rollT<=0)for(const l of W.lacos)if(l.armado&&H(p.x-l.x,p.z-l.z)<.34){l.armado=false;l.arma.visible=false;preso={x:l.x,z:l.z,t:1.5};V8.som('galho',l.x,l.z,{v:.8,rate:1.2,prio:2});flashPrompt('O laço fechou no tornozelo.');if(C.vivo&&!visto)C.nota();break;}
    /* sino: quem cruza o fio avisa o mato inteiro */
    sinoT-=dt;for(const s of W.sinos){s.t+=dt;s.h.rotation.z=(s.t<3?.7*Math.exp(-s.t*1.4)*Math.sin(s.t*17):0)+.08*Math.sin(V8.uTime.value*1.7);if(ant&&sinoT<=0&&!L.amigo){const dx=s.b.x-s.a.x,dz=s.b.z-s.a.z,f=(x,z)=>(x-s.a.x)*dz-(z-s.a.z)*dx,u=((p.x-s.a.x)*dx+(p.z-s.a.z)*dz)/(dx*dx+dz*dz);if(u>0&&u<1&&f(p.x,p.z)*f(ant.x,ant.z)<0&&H(p.x-ant.x,p.z-ant.z)<2){sinoT=5;s.t=0;L.tocou=(L.tocou||0)+1;V8.som('bell',s.h.getWorldPosition(V(0,0,0)).x,s.b.z,{v:.35,rate:2.6,ref:9,prio:2,legenda:'um sino pequeno, no fio'});if(C.vivo&&!visto)C.nota();}}}
    ant={x:p.x,z:p.z};if(!C.e)return;/* outro sistema refez a lista de inimigos */if(!C.e.dead&&!enemies.includes(C.e))enemies.push(C.e);if(C.e.dead){if(C.est!=='morre')C.morre();C.acaba(dt);}C.quadro();}

  /* ================= PALAVRA E ESPÓLIO ================= */
  const IT=[];IT.push(addInteract(Zn,W.X,W.Z,60,'Falar com o caçador',()=>{if(!C.vivo)return;const n='Caçador',q=[['Seguir caminho',()=>{}]],laços='«Tem laço na trilha da lebre e fio na canela. Agora você sabe, então não pisa.»',fica=t=>{L.amigo=gameDay||1;visto=0;C.est='paz';C.alvo=null;showDialogue(n,t);saveGame();};
      if(!L.amigo){if((player.kit.carne||0)>0)q.push(['Dar uma carne crua',()=>{player.kit.carne--;addKarma(2,'Dividiu a caça com quem vive dela.');fica('Ele cheira a carne antes de agradecer. '+laços);}]);if(player.coins>=8)q.push(['Pagar 8 Lume pela passagem',()=>{player.coins-=8;fica('Ele conta duas vezes. '+laços);}]);}
      q.push(['Mandar que largue o arco',()=>ofende('Ele não larga.')]);openChoice(n,L.amigo?'«Você de novo. Hoje pisou melhor.»':'«Lebre foge de barulho. Você é barulho.» A flecha continua entre os dedos.',q);},{cond:()=>C.vivo&&(C.est==='espera'||C.est==='paz')&&!C.clip&&C.dist()<2.8}));
  IT.push(addInteract(Zn,W.X,W.Z,90,'Revistar o caçador',()=>{L.revistado=1;const n=4+(Math.random()*7|0);player.coins+=n;player.kit.carne=(player.kit.carne||0)+1;for(const l of W.lacos){l.armado=false;l.arma.visible=false;}showDialogue('Nos bolsos','Um pedaço de casca com riscos e cruzes: o mapa dos laços. Uma lebre magra, ainda morna, e '+n+' Lume.');saveGame();},{cond:()=>C.est==='morre'&&!!C.e&&C.mT>5&&!L.revistado&&C.dist()<2.2}));

  /* ================= GUARDAR ================= */
  const CH=['morto','amigo'],_se=V8.saveExtra;if(!COPIA)V8.saveExtra=()=>({..._se(),cacador:Object.fromEntries(CH.map(n=>[n,L[n]]))});
  const _ax=V8.applyExtra;if(!COPIA)V8.applyExtra=d=>{_ax(d);const q=d&&d.cacador||{};for(const n of CH)L[n]=+q[n]||0;emp=preso=null;visto=0;};
  /* para os testes */Object.assign(L,{monta,ofende,quem:()=>player,bate:(d,p)=>{player.atkHeavy=!!p;damageEnemy(C.e,d,0);player.atkHeavy=false;},FL,chao,preso:()=>preso,ROTA,falar:()=>interactables.find(q=>q.label==='Falar com o caçador')});
  return L;
});
