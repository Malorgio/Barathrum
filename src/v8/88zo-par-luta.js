/* ---------- O CONTA-OLHOS E O QUE PUXA: A LUTA ----------
   Ficha em docs/CRIATURAS.md. Corpo e movimento saem da prévia (88zn). Refeitos do zero em 28/12/2026, a pedido de Felipe.
   Conta-Olhos: é cego e só sabe de quem olha para ele. Cada olhar corre uma conta do peito; cheias as cinco varas, ele vem. Ferro na vara, durante a conta, faz perder tudo.
   O Que Puxa: a corda no chão é a mão dele. Quem pisa nela, ou é laçado, vem arrastado até o coice. A corda se corta a ferro; partida, ele cai para a frente.
   Nenhum dos dois tem casa: todas as peças são do território (89zyb). Não gravam nada. */
{
  const G=V8.par,{V,mix,clamp,ss}=V8.gundar,{li}=G,H=Math.hypot,PI=Math.PI,GR=PI/180,Zn='vila',RG=V8.REGUA;
  const volta=a=>((a+PI)%(2*PI)+2*PI)%(2*PI)-PI,sorte=(a,b)=>a+(b-a)*Math.random(),chao=(x,z)=>player.zone===Zn?groundH(x,z):floorYAt(player.zone,x,z);
  /* empurrão no jogador, um para os dois */let emp=null;const joga=(x,z,f)=>{emp={x:x*f,z:z*f,t:.32};};
  const bytes=t=>{const s=atob(t),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u;},folga=()=>new Promise(r=>setTimeout(r));
  /* fotos e materiais: uma vez só para todas as peças; a tinta da terra precisa de material próprio, então cada peça tem o seu */
  let fotos=null;const texturas=()=>fotos||(fotos=(async()=>{const[Q,R]=await Promise.all([__pacote('cavaleiro'),__pacote('vazios')]),TL=new THREE.TextureLoader(),TX={};await Promise.all([['couro',Q],['feltro',R],['canhamo',R]].flatMap(([n,D])=>['c','n'].map(async c=>{const x=await TL.loadAsync(D[n+'-'+c]);x.wrapS=x.wrapT=THREE.RepeatWrapping;x.anisotropy=4;x.colorSpace=c==='c'?THREE.SRGBColorSpace:THREE.NoColorSpace;TX[n+'-'+c]=x;})));return TX;})());
  let partes=null;const pecas=()=>partes||(partes=(async()=>{const P=await __pacote('par'),o={};for(const n of['conta','puxa','elo','garra'])o[n]=await V8.gundar.desempacota(bytes(P[n]));return o;})());
  /* o bestiário desenhava o corpo antigo: a gravura agora vem pronta (previas/inimigos/par/gravura.html). Até chegar, fica em branco */
  const G_=V8.gravuraFixa=Object.assign(V8.gravuraFixa||{},{contaOlhos:'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=='});G_.puxa=G_.preso=G_.contaOlhos;
  {const _tb=toggleBestiary;let ja=0;toggleBestiary=function(...a){if(!ja){ja=1;__pacote('par').then(P=>{const v=G_.puxa;G_.contaOlhos='data:image/webp;base64,'+P['gravura-conta'];G_.puxa='data:image/webp;base64,'+P['gravura-puxa'];G_.preso='data:image/webp;base64,'+P['gravura-preso'];document.querySelectorAll('#v8bf img').forEach(i=>{if(i.src===v){const b=document.querySelector('#v8bl button.on');if(b)i.src=G_[b.dataset.k]||v;}});}).catch(e=>console.error('gravura',e));}return _tb.apply(this,a);};}
  const pano=c=>new THREE.MeshStandardMaterial({color:c,roughness:.9,side:THREE.DoubleSide,vertexColors:true});

  /* golpe no jogador. o: tira = fôlego do escudo, solto = não se defende, forca */
  const fere=(L,a,pct,o,x,z)=>{const q=H(x,z)||1,dx=x/q,dz=z/q,p=player.pos,frente=Math.abs(volta(Math.atan2(-dx,-dz)-player.yaw))<1.3;L.acertos++;
    if(!o.solto&&parryT>0&&frente){damagePlayer(1,{attackerName:a.T.n});V8.som('tabua',p.x,p.z,{v:.9,rate:1.2});return'aparou';}parryT=0;V8.danoDe&&V8.danoDe(p.x-dx*5,p.z-dz*5);let d=V8.vidaRef()*pct/100;
    if(!o.solto&&player.blocking&&player.st>0&&frente){player.st-=player.maxSt*o.tira;V8.som('tabua',p.x,p.z,{v:.8,rate:.75});if(player.st<=0){player.st=0;player.blocking=false;player.hurtT=.7;d*=.5;}else d*=.14;}
    joga(dx,dz,o.forca||2);const b=player.blocking;player.blocking=false;if(d>=1)damagePlayer(d,{trueDmg:true,attackerName:a.T.n});player.blocking=b;hitStopT=Math.max(hitStopT,.045);camShake=Math.max(camShake,.08+pct*.008);V8.som('morde',p.x,p.z,{v:.6,rate:.7});return'feriu';};
  const livre=(z=Zn)=>player.rollT<=0&&!player.dead&&player.zone===z;

  /* ================= O QUE OS DOIS TÊM EM COMUM ================= */
  class Bicho{
    constructor(L,T,MV){this.L=L;this.T=T;this.MV=MV;this.S=RG;this.est='longe';this.rel=0;}
    get Zn(){return this.T.zona||Zn;}
    get D(){return this.F&&player.zone===this.Zn?H(this.x-player.pos.x,this.z-player.pos.z):1e9;}
    casa(){const F=this.F;Object.assign(this,{x:F.X,z:F.Z,yaw:F.yaw,clip:this.T.parado,t:sorte(0,4),p:null,ant:null,bl:0,bd:.3,feito:{},est:'calmo',cd:1.5,troca:sorte(4,10),alvo:null,mT:0,sT:sorte(4,12),hp:this.T.hp,ve_:0});}
    som(n,o){V8.som(n,this.x,this.z,o);}
    muda(c,bd=.3,t=0){if(this.clip===c&&this.MV[c].laco)return;this.ant=this.p;this.bl=this.bd=bd;this.clip=c;this.t=t;this.feito={};}
    posa(){const m=this.MV[this.clip],p=m.f(m.laco?this.t%m.dur:Math.min(this.t,m.dur));this.p=this.bl>0&&this.ant?li(this.ant,p,ss(0,1,1-this.bl/this.bd)):p;return this.p;}
    acabou(){const m=this.MV[this.clip];return!m.laco&&this.t>=m.dur-.02;}
    ang(){return volta(Math.atan2(player.pos.x-this.x,player.pos.z-this.z)-this.yaw);}
    gira(a,max,dt){this.yaw=volta(this.yaw+clamp(volta(a-this.yaw),-max*GR*dt,max*GR*dt));}
    /* anda na direção do corpo; a passada acompanha a velocidade */
    vai(x,z,vel,dt,giro=90){const a=Math.atan2(x-this.x,z-this.z),g=Math.abs(volta(a-this.yaw)),m=this.MV[this.T.passo];this.gira(a,giro,dt);this.muda(this.T.passo,.4);const v=vel*(g>1?.25:1),X=this.x+Math.sin(this.yaw)*v*dt,Z=this.z+Math.cos(this.yaw)*v*dt;this.t+=dt*(clamp(v/(m.v*RG),.35,2.2)-1);
      if(terrainAt(Zn,X,Z).water||Math.abs(chao(X,Z)-chao(this.x,this.z))>1.1*Math.max(.05,v*dt)+.06||V8.proibido&&V8.proibido(X,Z,1)){this.alvo=null;return false;}const q=new THREE.Vector3(X,0,Z);collide(q,.6,Zn);this.x=q.x;this.z=q.z;return true;}
    passeia(dt,vel,raio){this.troca-=dt;if(this.alvo){if(H(this.alvo[0]-this.x,this.alvo[1]-this.z)<1||this.troca<-22){this.alvo=null;this.troca=sorte(9,22);}else{this.vai(this.alvo[0],this.alvo[1],vel,dt,40);return;}}this.muda(this.T.parado,.7);if(this.troca<0){const a=sorte(0,6.28),r=sorte(4,raio);this.alvo=[this.F.X+Math.sin(a)*r,this.F.Z+Math.cos(a)*r];this.troca=0;}}
    ponto(n,v){return this.C.pos[n].clone().add(v?v.clone().applyQuaternion(this.C.rotDe(n)):V(0,0,0)).applyMatrix4(this.C.g.matrixWorld);}
    nasce(){if(this.e)return;const T=this.T;this.e={k:{g:this.C.g},pos:new THREE.Vector3(this.x,0,this.z),home:new THREE.Vector3(this.F.X,0,this.F.Z),yaw:this.yaw,hp:this.hp,maxHp:T.hp,state:'patrol',atkT:0,cool:0,hurtT:0,walkPh:0,dead:false,souls:T.lume,hitDone:false,zone:this.Zn,dmg:18,speed:1.6,alert:0,aggro:0,name:V8.nomeTerra(T.n,this.L.terra),boss:false,bossId:null,slamCool:1e9,slamT:0,grabT:0,retreatT:0,ring:null,kind:T.k,baseName:T.n,zoneId:null,posture:1e6,eco:true,par:this,brain:()=>{}};enemies.push(this.e);}
    tira(){if(!this.e)return;const i=enemies.indexOf(this.e);if(i>=0)enemies.splice(i,1);if(lockTarget===this.e)lockTarget=null;this.e=null;}
    poe(dt){this.posa();const C=this.C,g=chao(this.x,this.z);C.g.position.set(this.x,g,this.z);C.g.rotation.y=this.yaw;C.g.updateMatrixWorld(true);this.pose();C.g.updateMatrixWorld(true);if(this.perto){if(this.novo)this.fios.poe(C);else if(dt>0)this.fios.anda(C,dt);}this.extra(dt);this.novo=0;if(this.e&&!this.preso){this.e.pos.set(this.x,0,this.z);this.e.yaw=this.yaw;}}
    /* tira o dano e mostra; devolve true se era o fim */
    sangra(dano,f=1){const e=this.e,h=e.hp;let d=Math.max(1,Math.round(dano*f));e.hp=h+1e5;this.L._de(e,d,0);d=h+1e5-e.hp;e.hp=h;spawnBurst(e.pos.x,chao(e.pos.x,e.pos.z)+1.3,e.pos.z,0x3a1a16,7);e.hurtT=.12;if(h-d<=0){this.morre();return true;}e.hp=this.hp=h-d;return false;}
    morre(){const e=this.e;this.L.fim=1;this.est='morto';this.preso=0;this.mT=0;this.muda('morte',.15);e.pos.set(this.x,0,this.z);e.hp=1;this.L._de(e,9999,0);if(!e.dead)e.dead=true;e.state='idle';if(lockTarget===e)lockTarget=null;V8.saber(this.T.ficha,this.quebrou?4:3);this.morreu&&this.morreu();}
    empurra(r=.62){const p=player.pos,dx=p.x-this.x,dz=p.z-this.z,d=H(dx,dz);r*=RG;if(d<r&&d>.001&&player.zone===this.Zn){p.x+=dx/d*(r-d);p.z+=dz/d*(r-d);}}
    quadro(dt){this.rel+=dt;const d=this.D;this.perto=camera.position.distanceTo(this.C.g.position)<60;const l=camera.position.distanceTo(this.C.g.position)<20;if(l!==this.fino){this.fino=l;this.C.detalhe(l?0:1);}if(!this.perto)this.novo=1;this.fios.m.visible=this.perto;
      if(this.e&&!this.e.dead&&!enemies.includes(this.e))enemies.push(this.e);if(dt<=0)return;this.t+=dt;this.bl=Math.max(0,this.bl-dt);this.cd-=dt;if(this.e)this.e.hurtT=Math.max(0,this.e.hurtT-dt);
      if(this.est==='morto'){this.mT+=dt;if(this.mT<this.MV.morte.dur+3)this.poe(dt);return;}
      if(this.e&&this.e.dead){this.morre();return;}
      if(player.dead&&this.est!=='calmo'){this.est='calmo';this.preso=0;this.muda(this.T.parado,.6);}
      this.pensa(dt,d);this.empurra();this.poe(dt);if(this.e)this.e.state=this.est==='calmo'?'patrol':'chase';
      if((this.sT-=dt)<0){this.sT=sorte(9,17);if(d<40)this.som(this.T.voz[0],{v:this.T.voz[1],rate:this.T.voz[2],ref:8,max:46,prio:1,legenda:Math.random()<.4?this.T.voz[3]:null});}}
  }

  V8.parBase={Bicho,fere,texturas,folga,bytes,pano,chao,livre,volta,sorte};/* O de Fora, preso (88zp), usa o mesmo esteio */
  /* ================= O MOLDE ================= */
  const DANO_={belisca:26,varre:20,coice:29,giro:21};
  const faz=(nome,T,MV,Classe)=>V8.molde(nome,COPIA=>{const L={L:[],ok:0,ms:0,acertos:0,fim:0,levado:0,_de:COPIA?COPIA.de:damageEnemy};let fase=0,longe=1;const raiz=new THREE.Group();raiz.userData.keep=true;raiz.visible=false;scene.add(raiz);const a=new Classe(L,T,MV);L.L.push(a);/* tempos de golpe para o aviso (89zzzz): as fases que o corpo já tem, com o dano de cada golpe */L.avisos=Object.fromEntries(Object.entries(MV).filter(([k,m])=>m.fases&&DANO_[k]).map(([k,m])=>[k,[[...m.fases,DANO_[k]]]]));
    if(!COPIA)damageEnemy=function(e,dano,k){if(!e.par||e.par.e!==e||e.par.T!==T)return L._de(e,dano,k);if(!e.dead&&e.par.est!=='morto')e.par.leva_(dano);};
    const monta=()=>{if(fase)return L.pronta;fase=1;const t0=performance.now();return L.pronta=(async()=>{const[TX,P]=await Promise.all([texturas(),pecas()]);await folga();const M=G.materias(TX);await a.monta(raiz,M,P);a.C.g.scale.setScalar(RG);raiz.traverse(o=>{o.userData.keep=true;});L.tinta=.55;/* pele à mostra: a cor da terra entra pela metade */V8.tinge(L,raiz);
        a.F=a.F||{X:player.pos.x,Z:player.pos.z,yaw:0};a.casa();a.novo=1;a.perto=1;a.poe(0);raiz.visible=true;try{await renderer.compileAsync(raiz,camera,scene);}catch(x){}raiz.visible=false;L.ms=performance.now()-t0|0;L.ok=1;if(L.levado)poe();})().catch(x=>{console.error(nome,x);L.erro=String(x&&x.stack||x);});};
    const poe=()=>{L.fim=0;a.tira();a.casa();a.novo=1;a.limpa&&a.limpa();a.perto=1;a.poe(0);a.nasce();longe=0;raiz.visible=true;};
    const solta=()=>{a.solta_&&a.solta_();a.preso=0;a.tira();a.est='longe';raiz.visible=false;longe=1;};
    const tique=dt=>{if(!L.ok||!L.levado)return;const d=a.D;raiz.visible=d<230;if(d>=330){if(!longe){longe=1;a.tira();}return;}if(longe){longe=0;if(!L.fim)a.nasce();}a.quadro(Math.min(dt,.05));const lu=a.est==='luta';if(lu)V8.perigo=.4;else if(L.perigo)V8.perigo=0;L.perigo=lu;};
    const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);tique(dt);};
    L.leva=F=>{if(L.levado||L.erro||fase&&!L.ok)return false;L.levado=1;L.fim=0;a.F=F;if(L.ok)poe();else monta();return L;};
    L.devolve=()=>{if(!L.levado)return;L.levado=0;if(L.perigo){V8.perigo=0;L.perigo=false;}if(L.ok)solta();};
    Object.assign(L,{monta,tique,raiz,bate:(d,p)=>{player.atkHeavy=!!p;a.e&&damageEnemy(a.e,d,0);player.atkHeavy=false;}});return L;});

  /* ================= CONTA-OLHOS ================= */
  class Conta extends Bicho{
    async monta(raiz,M,P){const C=this.C=new G.Corpo(G.OSSOC);G.polosC(C);C.veste(P.conta,M.conta);raiz.add(C.g);await folga();this.fios=new G.Fios(G.FIOSC,pano(0x3a3734),chao,RG);this.fios.m.name='fios';raiz.add(this.fios.m);this.contas=new G.Contas(G.NV);C.g.add(this.contas.m);this.limpa();}
    limpa(){this.n=0;this.vv=[0,0,0,0,0];this.vq=[0,0,0,0,0];this.info=9;this.sabe=null;this.quebrou=0;this.contas.L.forEach(o=>{o.s=0;o.solto=null;});}
    pose(){const p=this.p;p.vv=p.vv.map((v,i)=>Math.max(v,this.vv[i]));if(this.vq[p.ab[1]|0])p.ab=[0,p.ab[1],p.ab[2]];G.poseC(this.C,p);}
    /* contas: as contadas correm para o outro lado; as soltas caem e rolam. Tudo no espaço do corpo */
    extra(dt){const C=this.C,p=this.p;for(let i=0;i<G.NV;i++)this.vv[i]=mix(this.vv[i],this.vq[i],1-Math.exp(-dt*7));const N=G.NO;this.contas.L.forEach((o,i)=>{const alvo=i<this.n?1:0;o.s+=clamp(alvo-o.s,-dt*2.2,dt*3.4);if(o.solto&&o.solto.v&&dt>0){/* no mundo: a conta caída fica onde caiu */const s=o.solto,v=s.v,R=.034*RG,y=chao(s.w.x,s.w.z)+R;v.y-=9.8*dt;s.w.addScaledVector(v,dt);s.q.premultiply(new THREE.Quaternion().setFromAxisAngle(V(v.z,0,-v.x).normalize(),H(v.x,v.z)*dt/R));if(s.w.y<y){s.w.y=y;v.y=Math.abs(v.y)>.7?-v.y*.32:0;v.x*=1-dt*2.6;v.z*=1-dt*2.6;if(H(v.x,v.z)<.05&&!v.y)s.v=null;}}if(o.solto)C.g.worldToLocal(o.solto.p.copy(o.solto.w));});
      if(!this.perto){this.contas.m.visible=false;return;}this.contas.m.visible=true;const y=chao(player.pos.x,player.pos.z)+1.6,al=C.g.worldToLocal(V(player.pos.x,y,player.pos.z));this.contas.poe(C,G.vara,G.OSSOC,al,Math.max(p.olha,this.est==='conta'?.9:0),p.treme);}
    quebra(){const v=this.vq.findIndex(q=>!q);if(v<0)return false;this.vq[v]=1;this.quebrou=1;const C=this.C;this.contas.L.forEach((o,i)=>{if(o.v!==v||o.solto)return;const m=new THREE.Matrix4(),p=V(0,0,0),q=new THREE.Quaternion();this.contas.m.getMatrixAt(i,m);m.decompose(p,q,V(1,1,1));const g=C.g,w=p.clone().applyMatrix4(g.matrixWorld);o.solto={p,q,w,v:V(sorte(-1,1),sorte(.3,1.6),sorte(.4,1.8)).applyQuaternion(g.quaternion)};});
      this.som('galho',{v:.95,rate:1.25,ref:8,prio:2});this.som('metal',{v:.25,rate:2.2,ref:6});return true;}
    inteiras(){return this.vq.filter(q=>!q).length;}
    /* só sabe de quem olha: o centro da vista do jogador em cima dele, sem morro no meio */
    visto(d){return d<27&&player.zone===Zn&&!player.dead&&Math.abs(V8.angTela(this.x,this.z))<.40&&!(V8.territorio&&d>12&&V8.territorio.escondido&&V8.territorio.escondido(this.x,this.z,96));}
    pensa(dt,d){const T=this.T,p=player.pos,ve=this.visto(d),N=G.NV*G.NO;this.info=ve?0:this.info+dt;if(ve||d<1.7){this.sabe=[p.x,p.z];}
      const c=this.clip;if(c==='belisca'||c==='varre'){this.golpe(dt,d);if(this.acabou()){this.muda('conta',.35);this.cd=sorte(.7,1.4);}return;}
      if(c==='perde'||c==='dano'){if(this.acabou()){this.muda('conta',.4);if(this.est!=='luta'){this.est=this.inteiras()?'calmo':'luta';this.troca=sorte(3,6);}}return;}
      if(this.est==='calmo'){if(ve){this.enc=(this.enc||0)+dt;if(this.enc>.35){this.est='conta';this.muda('fixa',.6);this.som('sussurro',{v:.7,rate:.62,ref:9,prio:2,legenda:'alguém conta baixinho'});V8.saber(T.ficha,1);if(!this.L.avisou){this.L.avisou=1;flashPrompt('Os olhos param em você. Ele começa a contar.');}}}else this.enc=0;
        if(this.n>0&&(this.vT=(this.vT||0)+dt)>.5){this.vT=0;this.n--;}this.passeia(dt,1.0*RG,9);return;}
      if(this.est==='conta'){/* quanto mais perto o olhar, mais depressa a conta */if(ve){this.gira(this.yaw+this.ang(),55,dt);this.vT=(this.vT||0)+dt*mix(1.7,.8,clamp(d/24,0,1));while(this.vT>.17){this.vT-=.17;while(this.n<N&&this.vq[this.n/G.NO|0])this.n+=G.NO;if(this.n<N){this.n++;if(this.n%G.NO===1)V8.som('galho',this.x,this.z,{v:.35,rate:1.9,ref:7,prio:1});}}
          if(this.n>=N){this.est='luta';this.fA=sorte(9,13);this.som('sussurro',{v:1,rate:.42,ref:12,prio:3,legenda:'a conta fechou'});V8.ameacaDe(this.x,this.z);V8.saber(T.ficha,2);this.cd=.2;}}
        else if(this.info>1.6){this.est='calmo';this.enc=0;this.muda('conta',.8);this.troca=sorte(2,5);V8.saber(T.ficha,2);}return;}
      /* veio. Sabe onde você estava na última vez que o olhou */
      this.fA-=dt;if(!this.sabe||this.info>5.5&&d>2.2||this.fA<-14||d>46){/* perdeu quem contava: começa do zero */this.est='calmo';this.sabe=null;this.n=0;this.enc=-1.2;this.muda('conta',.6);if(!this.inteiras())this.n=0;return;}
      const[sx,sz]=this.sabe,ds=H(sx-this.x,sz-this.z)/RG,a=volta(Math.atan2(sx-this.x,sz-this.z)-this.yaw);
      if(this.cd<=0&&ds<2.75&&Math.abs(a)<.42){const g=ds<1.7||Math.random()<.4?'varre':'belisca';this.muda(g,.14);this.mira=[sx,sz];this.som('torce',{v:.7,rate:.8,ref:8,prio:2});V8.ameacaDe(this.x,this.z);return;}
      if(ds>2.1)this.vai(sx,sz,(ds>6?2.7:2.0)*RG,dt,130);else{this.gira(this.yaw+a,120,dt);this.muda('fixa',.35);if(d>3&&this.info>1.4)this.sabe=null;}}
    golpe(dt,d){const c=this.clip,t=this.t,[a,b]=this.MV[c].fases,p=player.pos;if(t<a-.10&&this.sabe){this.gira(Math.atan2(this.sabe[0]-this.x,this.sabe[1]-this.z),110,dt);}
      if(t<a||t>b+dt||this.feito.h)return;if(!this.feito.s){this.feito.s=1;this.som('espadaAr',{v:.7,rate:.6,ref:7});}
      const n=c==='belisca'?'D':'E',A=this.ponto('ante2'+n),B=this.ponto('mao'+n),Q=this.ponto('ponta'+n),y=chao(p.x,p.z);if(!livre())return;
      for(const[u,v]of[[A,B],[B,Q]])for(let k=0;k<=4;k++){const q=u.clone().lerp(v,k/4);if(H(q.x-p.x,q.z-p.z)<.50&&q.y>y&&q.y<y+2.25){this.feito.h=1;const r=fere(this.L,this,c==='belisca'?26:20,{tira:c==='belisca'?.42:.32,forca:c==='belisca'?-1.6:4},c==='belisca'?Math.sin(this.yaw):Math.sin(this.yaw)-Math.cos(this.yaw),c==='belisca'?Math.cos(this.yaw):Math.cos(this.yaw)+Math.sin(this.yaw));if(r==='aparou'){this.muda('dano',.08,.1);}return;}}}
    leva_(dano){const c=this.clip,contava=this.est==='conta'||this.est==='calmo'&&c!=='perde',aberto=c==='perde';if(this.sangra(dano,aberto?1.55:1))return;this.sabe=[player.pos.x,player.pos.z];this.info=0;
      if(contava){/* ferro na vara: perde a conta */if(this.quebra()){this.n=0;this.vT=0;this.muda('perde',.1);this.est='perdido';flashPrompt(this.inteiras()?'Uma vara estala. Ele perdeu a conta.':'A última vara. Ele não sabe mais contar.');V8.saber(this.T.ficha,3);}else this.est='luta';this.fA=8;return;}
      if(this.est==='perdido'&&!aberto)this.est='luta';if(!/belisca|varre|perde/.test(c)||player.atkHeavy&&c!=='perde'&&this.t<this.MV[c].fases[0]-.15){/* na luta, só o golpe pesado chega às varas */if(player.atkHeavy&&this.quebra()){this.n=0;this.muda('perde',.1);}else if(!/belisca|varre/.test(c))this.muda('dano',.08);}
      if(this.est!=='perdido'){this.est='luta';this.fA=Math.max(this.fA||0,6);}}
    morreu(){this.som('sussurro',{v:.9,rate:.35,ref:12,prio:2,legenda:'a conta para no meio'});while(this.quebra());}
  }

  /* ================= O QUE PUXA ================= */
  class Puxa extends Bicho{
    async monta(raiz,M,P){const C=this.C=new G.Corpo(G.OSSOP);G.polosP(C);C.veste(P.puxa,M.puxa);raiz.add(C.g);await folga();this.fios=new G.Fios(G.FIOSP,pano(0x3a3226),chao,RG);this.fios.m.name='fios';raiz.add(this.fios.m);
      /* a corda inteira é um corpo só, um osso por braço: três desenhos em vez de trinta */const NL=G.NL,os=Object.fromEntries(Array.from({length:NL},(_,i)=>['e'+i,[null,[0,0,0]]])),K=this.K=new G.Corpo(os),junta=new Map();
      for(let i=0;i<NL;i++)for(const q of P[i===NL-1?'garra':'elo']){const k=q.m+q.l;let b=junta.get(k);if(!b)junta.set(k,b={m:q.m,l:q.l,P:[],N:[],C:[],S:[],W:[],I:[],n:0});const n=q.P.length/3;for(let j=0;j<n*3;j++){b.P.push(q.P[j]);b.N.push(q.N[j]);}for(let j=0;j<n*4;j++)b.C.push(q.C[j]);for(let j=0;j<n;j++){b.S.push(i,0,0,0);b.W.push(255,0,0,0);}for(const t of q.I)b.I.push(t+b.n);b.n+=n;}
      await folga();K.veste([...junta.values()].map(b=>({m:b.m,l:b.l,P:new Float32Array(b.P),N:new Int8Array(b.N),C:new Float32Array(b.C),S:new Uint8Array(b.S),W:new Uint8Array(b.W),I:b.n>65535?new Uint32Array(b.I):new Uint16Array(b.I)})),M.elo);raiz.add(K.g);
      this.ossosK=K.esq.bones;/* o Corpo só prende a primeira raiz ao grupo, e aqui cada lanço é uma raiz */this.ossosK.forEach(b=>K.g.add(b));this.falsos=Array.from({length:NL},()=>new THREE.Object3D());this.corda=new G.Corda(chao,RG);}
    limpa(){this.corda.n=G.NL;this.preso=0;this.mao=null;this.quebrou=0;this.voo=null;this.durK=0;}
    pose(){G.poseP(this.C,this.p);}
    extra(dt){const K=this.corda,seg=this.p.seg;if(this.novo){K.poe(this.C);}
      let al=null,f=1;const p=player.pos;if(this.voo){const v=this.voo;v.t+=dt;const k=clamp(v.t/v.dur,0,1);al=V(mix(v.x0,v.x,k),mix(v.y0,chao(v.x,v.z)+.5,k)+1.5*Math.sin(PI*k),mix(v.z0,v.z,k));if(v.t>v.dur+.12)this.voo=null;}
      else if(this.preso)al=V(p.x,chao(p.x,p.z)+.24,p.z);
      if(this.perto&&dt>0){K.anda(this.C,dt,al,f,seg);}
      /* veste a corda nos ossos */K.veste(this.falsos);const g=this.K.g;g.position.set(this.x,0,this.z);g.rotation.set(0,0,0);g.scale.setScalar(1);g.updateMatrixWorld(true);this.falsos.forEach((o,i)=>{const b=this.ossosK[i];b.position.set(o.position.x-this.x,o.position.y,o.position.z-this.z);b.quaternion.copy(o.quaternion);b.scale.setScalar(o.visible?RG:.0001);b.updateMatrixWorld(true);});
      if(this.fino!==this.finoK){this.finoK=this.fino;this.K.detalhe(this.fino?0:1);}this.K.g.visible=this.perto;
      if(this.e&&this.preso){/* o alvo da espada é o punho que segura */const q=K.P[K.n-1];this.e.pos.set(mix(p.x,q.x,.8),0,mix(p.z,q.z,.8));}}
    alcance(){return Math.max(0,this.corda.n-2)*G.LANCO*RG;}
    /* pé em cima da corda: devolve a que distância da ponta */
    pisou(){const p=player.pos,K=this.corda;if(!livre()||chao(p.x,p.z)+.5<p.y&&p.y>0&&player.zone!==Zn)return false;for(let i=4;i<=K.n;i++){const a=K.P[i];if(H(a.x-p.x,a.z-p.z)<.42)return true;}return false;}
    agarra(){this.preso=1;this.puxou=0;this.voo=null;this.durK=0;this.est='luta';this.muda('ica',.25);V8.som('morde',player.pos.x,player.pos.z,{v:.7,rate:.6});this.som('folego',{v:.8,rate:.5,ref:9,prio:2});player.hurtT=Math.max(player.hurtT||0,.25);player.blocking=false;camShake=Math.max(camShake,.16);flashPrompt('Uma mão fecha no seu tornozelo. Corte o punho, ou role quando a corda afrouxar.');V8.saber(this.T.ficha,2);}
    larga(cd=2.6){this.preso=0;this.cd=Math.max(this.cd,cd);}
    corta(){const K=this.corda;if(K.n<=4)return;K.n=Math.max(4,K.n-2);this.quebrou=1;this.larga(3);V8.som('galho',player.pos.x,player.pos.z,{v:.9,rate:1.1});const q=K.P[K.n];spawnBurst(q.x,q.y+.1,q.z,0x4a1512,12);this.est='luta';this.muda('tomba',.10);this.som('queda',{v:.8,rate:.7,ref:10});flashPrompt(K.n>4?'O punho cede. Sem o peso, ele cai para a frente.':'Acabou a corda. Ele não sabe andar sem ela.');V8.saber(this.T.ficha,3);}
    pensa(dt,d){const T=this.T,p=player.pos,c=this.clip,costas=volta(Math.atan2(this.x-p.x,this.z-p.z)-this.yaw);
      if(this.preso)return this.iça(dt,d);
      if(c==='coice'||c==='giro'){this.golpe(dt);if(this.acabou()){this.muda('espera',.35);this.cd=sorte(1.0,1.8);}return;}
      if(c==='lanca'){if(this.t<.70)this.gira(this.yaw+costas,120,dt);if(this.t>=.86&&!this.feito.v){this.feito.v=1;const K=this.corda,q=K.P[K.n],r=this.alcance(),dx=p.x-this.x+player.vel.x*.22,dz=p.z-this.z+player.vel.z*.22,l=H(dx,dz)||1,k=Math.min(1,r/l);this.voo={t:0,dur:.40,x0:q.x,y0:q.y,z0:q.z,x:this.x+dx*k,z:this.z+dz*k};this.som('espadaAr',{v:.8,rate:.5,ref:9});}
        if(this.voo&&this.voo.t>.30&&!this.feito.h&&H(this.voo.x-p.x,this.voo.z-p.z)<.75&&livre()){this.feito.h=1;const f=Math.abs(volta(Math.atan2(this.x-p.x,this.z-p.z)-player.yaw))<1.2;if(player.blocking&&player.st>0&&f){player.st=Math.max(0,player.st-player.maxSt*.3);V8.som('tabua',p.x,p.z,{v:.8,rate:.8});}else{this.agarra();return;}}
        if(this.acabou()){this.muda('espera',.4);this.cd=sorte(1.6,2.8);}return;}
      if(c==='dano'||c==='tomba'){if(this.acabou()){this.muda('espera',.4);this.cd=Math.max(this.cd,.5);}return;}
      /* a corda sente antes dele */if(this.perto&&this.corda.n>4&&this.cd<=0&&this.pisou()){this.agarra();return;}
      if(this.est==='calmo'){if(d<26)V8.saber(T.ficha,1);const v=H(player.vel.x,player.vel.z);if(d<3.2*RG||v>4.4&&d<11&&!player.dead){this.est='luta';this.cd=Math.max(this.cd,.6);this.som('folego',{v:.7,rate:.45,ref:9,prio:2,legenda:'ar entrando onde não há nariz'});V8.ameacaDe(this.x,this.z);}else{this.passeia(dt,.85*RG,14);return;}}
      if(d>34||player.dead){this.est='calmo';this.troca=2;return;}
      const da=d/RG;/* de perto: coice para trás, cotovelo para o lado */if(this.cd<=0&&da<1.62){this.muda(Math.abs(costas)<.75?'coice':'giro',.14);this.som('folego',{v:.6,rate:.7,ref:7});return;}
      if(this.corda.n>4&&this.cd<=0&&d<this.alcance()+.8&&da>1.9){this.muda('lanca',.22);this.som('esfola',{v:.6,rate:.6,ref:8,prio:2});V8.ameacaDe(this.x,this.z);return;}
      if(this.corda.n>4&&this.cd>.35&&d<this.alcance()&&da>1.55){/* dá as costas e espera a vez */this.gira(this.yaw+costas,95,dt);this.muda('espera',.4);}
      else if(da>1.5)this.vai(p.x,p.z,(this.corda.n>4?1.3:2.1)*RG,dt,110);else{this.gira(this.yaw+costas,100,dt);this.muda('espera',.35);}}
    /* puxão a puxão. Entre um e outro a corda afrouxa: é a hora de rolar */
    iça(dt,d){const p=player.pos,m=this.MV.ica,t=this.t%m.dur,k=t>.20&&t<.64,costas=volta(Math.atan2(this.x-p.x,this.z-p.z)-this.yaw);this.durK+=dt;this.gira(this.yaw+costas,70,dt);if(player.dead||player.zone!==Zn||d>this.alcance()+5){this.larga(1);this.muda('espera',.3);return;}
      if(player.rollT>0&&!k){this.larga(2.2);this.muda('dano',.12);flashPrompt('A mão escorrega.');return;}
      const dx=(this.x-p.x)/d,dz=(this.z-p.z)/d;if(k){if(!this.feito['p'+(this.t/m.dur|0)]){this.feito['p'+(this.t/m.dur|0)]=1;this.som('esfola',{v:.7,rate:.5,ref:9});V8.som('esfola',p.x,p.z,{v:.5,rate:.8});camShake=Math.max(camShake,.07);}const v=3.9*Math.sin(PI*(t-.20)/.44)*dt;p.x+=dx*v;p.z+=dz*v;collide(p,.55,Zn);}
      else{/* a corda não deixa ir longe */const L_=this.alcance();if(d>L_){p.x+=dx*(d-L_);p.z+=dz*(d-L_);}}
      if(d<1.42*RG){this.larga(.0);this.muda('coice',.12,.16);}else if(this.durK>9){this.larga(3);this.muda('espera',.3);}}
    golpe(dt){const c=this.clip,t=this.t,[a,b]=this.MV[c].fases,p=player.pos;if(t<a-.12){const costas=volta(Math.atan2(this.x-p.x,this.z-p.z)-this.yaw);if(c==='coice'){this.gira(this.yaw+costas,100,dt);/* um pulo para trás, em cima de quem está perto */const d=H(p.x-this.x,p.z-this.z);if(t>.26&&d>1.25*RG&&d<2.4*RG){this.x+=(p.x-this.x)/d*1.8*dt;this.z+=(p.z-this.z)/d*1.8*dt;}}}if(t<a||t>b+dt||this.feito.h||!livre())return;
      const q=c==='coice'?[this.ponto('peD'),this.ponto('canelaD')]:[this.ponto('anteE'),this.ponto('maoE')],y=chao(p.x,p.z);for(let k=0;k<=4;k++){const w=q[0].clone().lerp(q[1],k/4);if(H(w.x-p.x,w.z-p.z)<.66&&w.y>y-.1&&w.y<y+2.1){this.feito.h=1;const r=fere(this.L,this,c==='coice'?29:21,{tira:c==='coice'?.55:.32,forca:c==='coice'?6.5:3},p.x-this.x,p.z-this.z);if(r==='aparou')this.muda('dano',.08,.1);return;}}}
    leva_(dano){const c=this.clip;if(this.preso){/* o ferro vai no punho, não no corpo */this.punho=(this.punho||0)+dano;V8.som('esfola',player.pos.x,player.pos.z,{v:.7,rate:.9});if(this.sangra(dano,.35))return;if(player.atkHeavy||this.punho>=this.T.hp*.09){this.punho=0;this.corta();}return;}
      if(this.sangra(dano,c==='tomba'?1.6:1))return;if(this.est==='calmo'){this.est='luta';this.cd=Math.max(this.cd,.4);}if(!/coice|giro|lanca|tomba/.test(c)||player.atkHeavy&&/coice|giro/.test(c)&&this.t<this.MV[c].fases[0]-.15)this.muda('dano',.08);}
    morreu(){this.preso=0;this.som('queda',{v:.9,rate:.6,ref:10});}
    solta_(){this.preso=0;this.voo=null;}
  }
  faz('contaolhos',{n:'O Conta-Olhos',k:'contaolhos',ficha:'contaOlhos',hp:270,lume:150,parado:'conta',passo:'anda',voz:['sussurro',.45,.62,'alguém conta baixinho']},G.MC,Conta);
  faz('puxa',{n:'O Que Puxa',k:'puxa',ficha:'puxa',hp:300,lume:160,parado:'espera',passo:'sirga',voz:['folego',.45,.5,'ar entrando onde não há nariz']},G.MP,Puxa);
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);if(dt>0&&emp){dt=Math.min(dt,.05);player.pos.x+=emp.x*dt;player.pos.z+=emp.z*dt;emp.x*=1-dt*4;emp.z*=1-dt*4;collide(player.pos,.55,player.zone);if((emp.t-=dt)<=0)emp=null;}};
}
