/* ---------- MÃE DO CHARCO: ESCUTA, CRIAS E FIM ----------
   Ficha em docs/CRIATURAS.md. Corpo e movimento saem da prévia (88yy); o charco, de 16p e 88y4.
   Parece um monte de lama com ovos. Não enxerga: sente quem mexe a água. Parado, o jogador some para ela; fora da água, também.
   A frente quase não sente o golpe. O dorso sente: cada ovo vivo estourado é uma cria a menos. Sem ovo vivo, ela desiste e volta para a lama. */
if(V8.charcoMae&&V8.mae)V8.molde('mae',COPIA=>{
  let C0=V8.charcoMae;const G=V8.mae,{V,mix,clamp,ss}=V8.gundar,{MOV:MV,OVOS,CENTRO,OV,poseK,poseC,li,lc}=G,H=Math.hypot,PI=Math.PI,GR=PI/180,Zn='vila',RG=V8.REGUA,NOME='Mãe do Charco';
  const volta=a=>((a+PI)%(2*PI)+2*PI)%(2*PI)-PI,sorte=(a,b)=>a+(b-a)*Math.random(),chao=(x,z)=>groundH(x,z),noCharco=(x,z)=>C0.agua(x,z)>.03;
  const HP=420,LIM=.58,NC=4;/* LIM: até onde ela vai, em fração do raio: além disso a lama sobe */
  /* dano em % da vida */
  const PUXA=[.93,1.12,25,.62],TAPA=[.92,1.03,18],MORDE=[.56,.72,7];
  const L=(COPIA?{levado:0}:V8).maeLuta={ok:0,ms:0,fim:0,revistado:0,acertos:0,estourou:0,crias:0,sentiu:0};
  let raiz=null,fase=0,fora=1,emp=null,vj=0,px=0,pz=0,mae=null,preso=0;const CR=[];

  const joga=(x,z,f)=>{emp={x:x*f,z:z*f,t:.32};};
  /* quem bate, de onde, quanto, quanto tira do escudo (nada = o escudo não serve), empurrão */
  const fere=(x,z,pct,tira,forca,nome,som)=>{const p=player.pos,ax=x-p.x,az=z-p.z,q=H(ax,az)||1,frente=Math.abs(volta(Math.atan2(ax,az)-player.yaw))<1.3;
    if(tira&&parryT>0&&frente){damagePlayer(1,{attackerName:nome});V8.som('tabua',p.x,p.z,{v:1,rate:1.1});return'aparou';}
    parryT=0;V8.danoDe&&V8.danoDe(x,z);let d=V8.vidaRef()*pct/100;L.acertos++;
    if(tira&&player.blocking&&player.st>0&&frente){player.st-=player.maxSt*tira;V8.som('tabua',p.x,p.z,{v:1,rate:.85});hitStopT=Math.max(hitStopT,.05);camShake=Math.max(camShake,.12);if(player.st<=0){player.st=0;player.blocking=false;player.hurtT=.8;d*=.5;}else d*=.18;const b=player.blocking;player.blocking=false;damagePlayer(Math.max(1,d),{trueDmg:true,attackerName:nome});player.blocking=b;joga(-ax/q,-az/q,forca*.6);return'bloqueou';}
    damagePlayer(Math.max(1,d),{trueDmg:true,attackerName:nome});hitStopT=Math.max(hitStopT,.06);camShake=Math.max(camShake,.08+pct*.008);V8.som(som,p.x,p.z,{v:.9,rate:.75});joga(-ax/q,-az/q,forca);return'feriu';};
  const entidade=(q,o)=>({k:{g:q.C.g},pos:new THREE.Vector3(q.x,0,q.z),home:new THREE.Vector3(q.x,0,q.z),yaw:q.yaw,state:'patrol',atkT:0,cool:0,hurtT:0,walkPh:0,dead:false,hitDone:false,zone:Zn,dmg:10,speed:1,alert:0,aggro:0,boss:false,bossId:null,slamCool:1e9,slamT:0,grabT:0,retreatT:0,ring:null,kind:'corrompido',zoneId:null,eco:true,mc:q,brain:(e,dt)=>q.pensa(e,dt),...o}),
    larga=q=>{if(!q.e)return;const i=enemies.indexOf(q.e);if(i>=0)enemies.splice(i,1);if(lockTarget===q.e)lockTarget=null;q.e=null;};

  /* o que cruza a água espirra; o que anda dentro dela faz onda */
  const molha=(q,L_,g,dt)=>{if(dt<=0||q.longe>32)return;const M=q.C.g.matrixWorld;for(const[n,r]of L_){const p=q.C.pos[n].clone().applyMatrix4(M),a=q.mo[n],R=r*RG;if(a){const vy=(p.y-a.y)/dt,vh=H(p.x-a.x,p.z-a.z)/dt,b=p.y-R<C0.AG,c=p.y+R>C0.AG-.06;if(vh<14&&(b&&a.y-R>=C0.AG&&vy<-.5||!b&&a.y-R<C0.AG&&vy>.6)){const f=clamp(Math.abs(vy)*g,.12,1.5);if(C0.espirra(p.x,p.z,f)&&f>.2)V8.som('splash',p.x,p.z,{v:Math.min(.7,.15+f*.4),rate:g>.3?.7:1.25,ref:4});}else if(b&&c&&vh>.3&&vh<14&&Math.random()<dt*5*vh)C0.onda(p.x,p.z,clamp(vh*.25,.08,.55));}q.mo[n]=p;}};

  /* ================= A MÃE ================= */
  const PM=[['maoE',.08],['maoD',.08],['e1E',.03],['e1D',.03],['cabeca',.30]];
  class Mae{
    constructor(){this.cd={};this.mo={};}
    get MO(){return MV.mae;}get vivos(){return this.ov.filter(o=>o.v).length;}
    loc(x,z){const dx=x-this.x,dz=z-this.z,s=Math.sin(this.yaw),c=Math.cos(this.yaw);return[(dx*c-dz*s)/RG,(dx*s+dz*c)/RG];}
    mun(x,z){const s=Math.sin(this.yaw),c=Math.cos(this.yaw);return[this.x+(x*c+z*s)*RG,this.z+(-x*s+z*c)*RG];}
    para(x,z){return volta(Math.atan2(x-this.x,z-this.z)-this.yaw);}
    som(n,o){V8.som(n,this.x,this.z,o);}
    /* gemido de choro, feito com os sons que o jogo já tem */
    chora(v=.8,r=1){this.som('gane',{v,rate:.42*r*sorte(.95,1.05),ref:10,prio:2,legenda:'um choro, na água'});this.som('gargarejo',{v:v*.6,rate:.6*r,ref:8});}
    nasce(){larga(this);const some=!!L.fim;Object.assign(this,{x:C0.X,z:C0.Z,yaw:2.4,est:some?'ausente':'ilha',clip:null,modo:'ilha',t:0,ant:null,bl:0,bd:.3,p:null,mo:{},feito:{},K:null,inc:99,cd:{chama:3},tP:0,soma:0,sen:0,longe:99,foge:0,ov:OVOS.map((o,i)=>({i,v:o[3],hp:42,s:o[3]}))});for(let i=0;i<OVOS.length;i++)OV.uOv.value[i]=OVOS[i][3];
      this.C.g.visible=!some;if(some)return;this.e=entidade(this,{name:L.terra?V8.nomeTerra(NOME,L.terra):NOME,hp:HP,maxHp:HP,souls:320,posture:1e6});enemies.push(this.e);this.poe(0);}
    posa(){const m=this.MO[this.clip||this.modo],p=m.f(m.laco?this.t%m.dur:Math.min(this.t,m.dur));return this.bl>0&&this.ant?li(this.ant,p,ss(0,1,1-this.bl/this.bd)):p;}
    troca(clip,modo,t,bd){if(this.p){this.ant=this.p;this.bl=this.bd=bd;}this.clip=clip;if(modo)this.modo=modo;this.t=t;this.feito={};}
    toca(n,bd=.18){this.troca(n,null,0,bd);}segue(m,bd=.4){if(this.clip||this.modo!==m)this.troca(null,m,0,bd);}
    poe(dt){const e=this.e,p=this.p=this.posa(),C=this.C;
      if(dt>0&&!e.dead){/* fica no fundo do charco */const x=this.x-C0.X,z=this.z-C0.Z,u=C0.u(x,z);if(u>LIM){this.x=C0.X+x*LIM/u;this.z=C0.Z+z*LIM/u;}}
      C.g.position.set(this.x,chao(this.x,this.z),this.z);C.g.rotation.y=this.yaw;poseK(C,p);e.yaw=this.yaw;this.alvo();if(dt>0)molha(this,PM,.42,dt);}
    /* quem mira ou bate acerta a parte mais perto: cara, flanco ou ovo */
    alvo(){const[a,b]=this.loc(player.pos.x,player.pos.z),e=this.e;let m=9e9,q=[0,0];for(const[x,z]of[[0,1.45],[.85,.55],[-.85,.55],[1.0,-.55],[-1.0,-.55],[0,-1.35]]){const d=H(a-x,b-z);if(d<m){m=d;q=[x,z];}}const[x,z]=this.mun(...q);e.pos.set(x,0,z);}
    /* o corpo é largo: empurra quem encosta */
    empurra(){if(player.zone!==Zn||this.est==='ausente')return;const f=this.est==='ilha'?.72:this.clip==='afunda'?1-ss(1,3,this.t):1;if(f<.1)return;const[a,b]=this.loc(player.pos.x,player.pos.z);let k=1;const w=1.42*f,l=(b>0?1.62:1.72)*f,q=H(a/w,b/l);if(q<1&&q>.01){k=1/q;const[x,z]=this.mun(a*k,b*k);player.pos.x=mix(player.pos.x,x,.5);player.pos.z=mix(player.pos.z,z,.5);}}
    gira(a,max,dt){const d=volta(a-this.yaw);this.yaw=volta(this.yaw+clamp(d,-max*GR*dt,max*GR*dt));return Math.abs(d);}
    anda(a,modo,dt,giro){const q=this.gira(a,giro,dt),m=this.MO[modo];this.segue(modo);const k=q>1.1?.35:1;this.t-=dt*(1-k);/* o corpo chega depois do braço: a força vem quando as mãos puxam */const f=(this.t%m.dur)/m.dur,j=modo==='surto'?1:1;this.x+=Math.sin(this.yaw)*m.v*k*j*dt*RG;this.z+=Math.cos(this.yaw)*m.v*k*j*dt*RG;const n=Math.floor(this.t/m.dur*(modo==='surto'?1:2));if(n!==this.feito.pas){this.feito.pas=n;this.som('nado',{v:.45,rate:.55,ref:6});}}

    /* ================= DECIDIR ================= */
    /* 0 a 1: quanto a água conta de quem pisa nela */
    sente(d){const p=player.pos;if(player.dead||player.zone!==Zn||!noCharco(p.x,p.z))return false;const ag=typeof V8.agachado==='function'?V8.agachado():!!V8.agachado;return vj>.35&&d<(3+vj*4)*(ag?.5:1);}
    acorda(){if(this.est!=='ilha'||!this.e||this.e.dead)return;this.est='luta';this.e.state='chase';this.e.alert=2;this.K={x:player.pos.x,z:player.pos.z};this.inc=0;this.toca('desperta',.3);V8.calaT=2.5;V8.ameacaDe&&V8.ameacaDe(this.x,this.z);}
    pensa(e,dt){if(!this.C||dt<=0||e.dead)return;dt=Math.min(dt,.05);const p=player.pos,d=H(p.x-this.x,p.z-this.z)/RG,cl=this.clip;this.longe=d*RG;this.t+=dt;this.bl=Math.max(0,this.bl-dt);e.hurtT=Math.max(0,e.hurtT-dt);this.soma=Math.max(0,this.soma-dt*8);for(const n in this.cd)this.cd[n]-=dt;
      const s=this.sente(d);if(s){this.K={x:p.x,z:p.z};this.inc=0;L.sentiu++;}else this.inc+=dt;
      if(cl){this.golpe(cl,dt,d);if(this.clip===cl&&this.t>=this.MO[cl].dur-.02)this.fim(cl);}
      else if(this.est==='ilha'){e.state='patrol';if(s&&d<5.2)this.sen+=dt;else this.sen=Math.max(0,this.sen-dt*.5);if(this.sen>.45)this.acorda();}
      else if(this.est==='recua'){this.foge+=dt;const q=H(C0.X-this.x,C0.Z-this.z);if(q<1||this.foge>5)this.toca('afunda',.4);else this.anda(Math.atan2(C0.X-this.x,C0.Z-this.z),'surto',dt,70);}
      else{e.state='chase';this.luta(d,dt);}
      if(this.est!=='ausente'&&this.e){this.poe(dt);this.empurra();}}
    fim(cl){if(cl==='afunda'){this.some();return;}if(this.est==='recua'){this.segue('surto',.3);return;}this.tP=cl==='desperta'?.2:cl==='dano'?.3:sorte(.6,1.3);this.segue('vigia',.35);}
    luta(d,dt){const K=this.K||{x:this.x,z:this.z},dk=H(K.x-this.x,K.z-this.z)/RG,a=this.para(K.x,K.z),ca=this.yaw+a;
      if(this.inc>14){/* perdeu quem procurava: assenta */this.est='ilha';this.sen=0;this.e.alert=0;this.segue('ilha',2.2);return;}
      if(this.tP>0){this.tP-=dt;if(this.inc<2)this.gira(ca,38,dt);this.segue('vigia');return;}
      if(this.vivos>1&&CR.filter(c=>c.vivo).length<3&&!(this.cd.chama>0)&&this.inc<6){this.cd.chama=sorte(9,13);this.toca('chama',.25);return;}
      if(this.inc<1.6&&dk<3.9){if(Math.abs(a)>.5){this.gira(ca,62,dt);this.segue('vigia');return;}const perto=dk<2.75;if(perto){this.ataca('tapa');return;}if(!(this.cd.puxa>0)){this.cd.puxa=3.2;this.ataca('puxa');return;}}
      if(dk<2.3||this.inc>5){this.segue('vigia');return;}
      this.anda(ca,dk>6&&this.inc<2.5?'surto':'arrasta',dt,dk>6?58:46);}
    ataca(n){this.toca(n,.16);if(n==='tapa')this.chora(.7,1.15);else this.som('bolhas',{v:.7,rate:.7,ref:6});}
    pt(n){return this.C.pos[n].clone().applyMatrix4(this.C.g.matrixWorld);}
    golpe(cl,dt,d){const t=this.t,F=this.feito,K=this.K||player.pos,p=player.pos;
      if(cl==='desperta'){if(!F.a&&t>.8){F.a=1;this.som('golfada',{v:.9,rate:.55,ref:9});}if(!F.b&&t>1.75){F.b=1;this.chora(1,.9);camShake=Math.max(camShake,d<9?.12:0);}if(t>.8&&t<2.2&&Math.random()<dt*22){const a=sorte(0,6.28),[x,z]=this.mun(Math.cos(a)*1.4,Math.sin(a)*1.6-.3);C0.espirra(x,z,.35);}return;}
      if(cl==='chama'){if(!F.a&&t>.4){F.a=1;this.chora(.9,1.1);}if(!F.b&&t>1.2){F.b=1;const L_=this.ov.filter(o=>o.v);if(L_.length)this.pare(L_[Math.random()*L_.length|0]);}return;}
      if(cl==='afunda'){if(!F.a){F.a=1;this.chora(.8,.8);}if(t>1.3&&Math.random()<dt*14){const a=sorte(0,6.28),[x,z]=this.mun(Math.cos(a)*1.3,Math.sin(a)*1.5-.3);C0.espirra(x,z,.4);}if(!F.b&&t>1.6){F.b=1;this.som('bolhas',{v:.9,rate:.55,ref:9});}return;}
      if(cl==='puxa'){/* mira a mão, não o corpo: ela sai um palmo à direita */if(t<.42){const a=this.para(K.x,K.z)+.153;this.gira(this.yaw+a,75,dt);F.z=clamp(H(K.x-this.x,K.z-this.z)/RG-2.96,-.5,.9);}else if(t<.95&&F.z){const v=F.z/.53*dt*RG;this.x+=Math.sin(this.yaw)*v;this.z+=Math.cos(this.yaw)*v;}
        /* aviso: a lama anda até você */if(t>.40&&t<.92&&(F.r=(F.r||0)+dt)>.05){F.r=0;const k=ss(.40,.90,t),[x,z]=this.mun(mix(-.86,-.45,k)+sorte(-.08,.08),mix(2.1,2.98,k)+sorte(-.08,.08));C0.onda(x,z,.7);spawnBurst(x,C0.AG+.02,z,0x4a4330,3);}
        if(!F.s&&t>.90){F.s=1;const m=this.pt('maoD');C0.espirra(m.x,m.z,1.3);V8.som('golfada',m.x,m.z,{v:.8,rate:.85,ref:6});}
        if(!F.b&&t>=PUXA[0]&&t<=PUXA[1]){this.poe(0);const m=this.pt('maoD'),n=this.pt('d1D');if((H(m.x-p.x,m.z-p.z)<PUXA[3]||H(n.x-p.x,n.z-p.z)<PUXA[3])&&player.rollT<=0){F.b=1;fere(this.x,this.z,PUXA[2],0,0,NOME,'golfada');preso=.85;player.hurtT=Math.max(player.hurtT,.85);player.wet=Math.min(100,(player.wet||0)+60);emp={x:Math.sin(this.yaw)*-1.5,z:Math.cos(this.yaw)*-1.5,t:.5};C0.espirra(p.x,p.z,1.3);}}return;}
      if(cl==='tapa'){if(t<.72)this.gira(this.yaw+this.para(K.x,K.z),52,dt);if(!F.s&&t>.93){F.s=1;for(const n of['maoE','maoD']){const m=this.pt(n);C0.espirra(m.x,m.z,1.5);}this.som('queda',{v:1,rate:.6,ref:10});if(d<9)camShake=Math.max(camShake,.2);}
        if(!F.b&&t>=TAPA[0]&&t<=TAPA[1]&&player.rollT<=0){const[a,b]=this.loc(p.x,p.z);if(Math.abs(a)<1.45&&b>1.35&&b<3.15){F.b=1;const r=fere(this.x,this.z,TAPA[2],.42,4.2,NOME,'queda');if(r==='aparou'){this.toca('dano',.06);}}}return;}}

    /* ================= OVOS ================= */
    lugar(i){const c=CENTRO[i].c,n=OVOS[i][1]>.05?'torax':'bacia',o=this.C.def[n][1];return V(c[0]-o[0],c[1]-o[1],c[2]-o[2]).applyQuaternion(this.C.rot[n]).add(this.C.pos[n]).applyMatrix4(this.C.g.matrixWorld);}
    estoura(o,cor){o.v=0;const q=this.lugar(o.i);spawnBurst(q.x,q.y+.1,q.z,cor||0xb06a2c,16);spawnBurst(q.x,q.y+.15,q.z,0x7a1c16,8);V8.som('golfada',q.x,q.z,{v:.9,rate:1.25,ref:7});V8.som('rasga',q.x,q.z,{v:.5,rate:.8,ref:5});return q;}
    pare(o){const q=this.estoura(o),c=CR.find(k=>k.est==='nada')||CR.find(k=>k.est==='morta');if(c){const[a,b]=this.loc(q.x,q.z),s=a<0?-1:1,[x,z]=this.mun(s*2.0,b+.5);c.solta(q,x,z);L.crias++;}}
    pinta(dt){const u=OV.uOv.value,S=OV,sl=dayCycle.sunElev>-.04;for(const o of this.ov){const a=OVOS[o.i][3],al=!a?0:this.est==='morto'?(o.v?0:-1):o.v?1:-1;u[o.i]+=clamp(al-u[o.i],-dt*(al<0?7:.6),dt*7);}
      S.uOt.value=V8.uTime.value;S.uSoD.value.copy(sl?dayCycle.sunDir:dayCycle.moonDir);S.uSoC.value.set(1.9,1.75,1.45).multiplyScalar(sl?ss(-.02,.25,dayCycle.sunElev)*(1-.75*clamp(V8.cover||0,0,1)):.05);
      /* a luz de quem chega atravessa o ovo vivo */if(player.lit){playerLight.getWorldPosition(vL);S.uLam.value.set(vL.x,vL.y,vL.z,.8);}else S.uLam.value.w=0;}

    /* ================= LEVAR GOLPE ================= */
    leva_(dano){const e=this.e;if(!e||this.est==='ausente')return;const[a,b]=this.loc(player.pos.x,player.pos.z),an=Math.abs(Math.atan2(a,b+.3)),frente=an<.85,rec=this.est==='recua';let f=rec?1.5:frente?.4:1;this.K={x:player.pos.x,z:player.pos.z};this.inc=0;
      /* de lado e por trás, o golpe chega ao ovo vivo mais perto */if(!frente&&!rec){let m=3.6,q=null;/* o corpo afasta quem bate: o ovo do meio também tem de ser alcançável */for(const o of this.ov){if(!o.v)continue;const c=CENTRO[o.i].c,d=H(a-c[0],b-c[2]);if(d<m){m=d;q=o;}}if(q){f=1.15;q.hp-=dano;if(q.hp<=0){this.estoura(q);L.estourou++;this.chora(1,1.3);if(!GOLPE[this.clip])this.toca('dano',.08);}}}
      let d=Math.max(1,Math.round(dano*f));{const h=e.hp;e.hp=h+1e5;_de(e,d,0);d=h+1e5-e.hp;e.hp=h;}const q=e.pos;spawnBurst(q.x,chao(q.x,q.z)+.8,q.z,frente?0x4a4330:0x7a1c16,6);
      if(e.hp-d<=0){this.morre();return;}e.hp-=d;e.hurtT=.12;if(this.est==='ilha')this.acorda();if(rec)return;
      if(!this.vivos){this.est='recua';this.foge=0;this.e.alert=0;this.toca('dano',.08);this.chora(1,.75);return;}
      this.soma+=d;if(this.soma>HP*.16&&!GOLPE[this.clip]&&this.clip!=='desperta'){this.soma=0;this.toca('dano',.08);}}
    some(){L.fim|=2;this.est='ausente';this.C.g.visible=false;larga(this);flashPrompt('A lama se fecha. O que chorava está mais fundo.');saveGame();}
    morre(){const e=this.e;L.fim|=1;this.est='morto';this.toca('morte',.12);this.chora(1,.7);e.hp=1;_de(e,9999,0);if(!e.dead)e.dead=true;e.state='idle';if(lockTarget===e)lockTarget=null;saveGame();}
    cai(dt){if(this.t>=this.MO.morte.dur)return;this.t=Math.min(this.MO.morte.dur,this.t+dt);this.bl=Math.max(0,this.bl-dt);if(!this.feito.q&&this.t>1.42){this.feito.q=1;this.som('queda',{v:1,rate:.5,ref:12});for(const x of[-1.3,1.3]){const[a,b]=this.mun(x,.8);C0.espirra(a,b,1.5);}if(this.longe<12)camShake=Math.max(camShake,.16);}this.poe(dt);}
    quadro(dt){this.longe=H(player.pos.x-this.x,player.pos.z-this.z);this.pinta(dt);const l=camera.position.distanceTo(this.C.g.position)<(this.perto?27:24);if(l!==this.perto){this.perto=l;this.C.detalhe(l?0:1);}}
  }
  const GOLPE={puxa:1,tapa:1,chama:1},vL=new THREE.Vector3();

  /* ================= A CRIA ================= corre na água rasa, encolhe e salta */
  const PC=[['corpo',.05],['maE',.01],['maD',.01],['r2',.03]];
  class Cria{
    constructor(i){this.i=i;this.est='nada';this.mo={};}
    get vivo(){return!!this.e&&!this.e.dead;}
    solta(q,x,z){larga(this);Object.assign(this,{est:'voa',x,z,x0:q.x,z0:q.z,y0:q.y,vo:0,yaw:Math.atan2(player.pos.x-x,player.pos.z-z),clip:null,modo:'corre',t:sorte(0,.3),ant:null,bl:0,bd:.1,p:null,mo:{},feito:{},tP:.5,lado:Math.random()<.5?-1:1,mT:0,longe:9});this.C.g.visible=true;this.e=entidade(this,{name:'Cria',hp:24,maxHp:24,souls:6,posture:20,speed:2});enemies.push(this.e);this.poe(0);}
    posa(){const m=MV.cria[this.clip||this.modo],p=m.f(m.laco?this.t%m.dur:Math.min(this.t,m.dur));return this.bl>0&&this.ant?lc(this.ant,p,ss(0,1,1-this.bl/this.bd)):p;}
    troca(clip,modo,t,bd){if(this.p){this.ant=this.p;this.bl=this.bd=bd;}this.clip=clip;if(modo)this.modo=modo;this.t=t;this.feito={};}
    segue(m){if(this.clip||this.modo!==m)this.troca(null,m,0,.12);}
    poe(dt){const p=this.p=this.posa(),C=this.C,g=C.g,k=Math.min(1,this.vo/.5),voa=this.est==='voa',x=voa?mix(this.x0,this.x,k):this.x,z=voa?mix(this.z0,this.z,k):this.z,h=Math.max(chao(x,z),C0.agua(x,z)>0?C0.AG-.05:-1e9);g.position.set(x,voa?mix(this.y0,h,k)+Math.sin(PI*k)*.6:h,z);g.rotation.set(voa?(k-.5)*1.4:0,this.yaw,0,'YXZ');poseC(C,p);const f=(p.r[2]||0)*RG;this.e.pos.set(x+Math.sin(this.yaw)*f,0,z+Math.cos(this.yaw)*f);this.e.yaw=this.yaw;if(dt>0)molha(this,PC,.2,dt);}
    pensa(e,dt){if(dt<=0||e.dead)return;dt=Math.min(dt,.05);this.t+=dt;this.bl=Math.max(0,this.bl-dt);const p=player.pos,dx=p.x-this.x,dz=p.z-this.z,d=H(dx,dz)/RG;this.longe=d;e.state='chase';e.alert=2;
      if(this.est==='voa'){this.vo+=dt;if(this.vo>=.5){this.est='solta';C0.espirra(this.x,this.z,.5);V8.som('splash',this.x,this.z,{v:.4,rate:1.4,ref:4});}this.poe(dt);return;}
      const vivo=!player.dead&&player.zone===Zn,a=Math.atan2(dx,dz),gi=(q,m)=>{const v=volta(q-this.yaw);this.yaw=volta(this.yaw+clamp(v,-m*GR*dt,m*GR*dt));return Math.abs(v);};
      if(this.clip==='bote'){const t=this.t,F=this.feito;if(t<.36)gi(a,200);if(!F.s&&t>.44){F.s=1;V8.som('late',this.x,this.z,{v:.3,rate:2.1,ref:3});}
        if(!F.b&&t>=MORDE[0]&&t<=MORDE[1]&&player.rollT<=0){this.poe(0);const q=C_pt(this,'boca');if(H(q.x-p.x,q.z-p.z)<.50){F.b=1;if(fere(this.x,this.z,MORDE[2],.10,.8,'Cria','morde')==='aparou'){this.leva_(999);return;}}}
        if(t>=1.08){/* o salto fica: a raiz vai para onde ela caiu */this.x+=Math.sin(this.yaw)*.52*RG;this.z+=Math.cos(this.yaw)*.52*RG;this.p=null;this.troca(null,'fica',0,.01);this.tP=sorte(.4,1.0);this.lado=-this.lado;}}
      else if(this.tP>0){this.tP-=dt;gi(a,150);this.segue('fica');}
      else{const u=C0.u(p.x-C0.X,p.z-C0.Z);if(!vivo||u>1.15){/* não sai da água */this.segue('fica');gi(a,90);}
        else if(d<1.30){if(gi(a,260)<.35){this.troca('bote',null,0,.08);V8.som('gane',this.x,this.z,{v:.25,rate:1.7,ref:3});}else this.segue('corre');}
        else{const q=gi(a+this.lado*.45*ss(1.5,4,d)*Math.sin(this.t*1.7+this.i),190);this.segue('corre');const v=MV.cria.corre.v*(q>1?.5:1)*(noCharco(this.x,this.z)?1:.5)*RG*dt;this.x+=Math.sin(this.yaw)*v;this.z+=Math.cos(this.yaw)*v;}
        for(const o of CR)if(o!==this&&o.vivo){const X=this.x-o.x,Z=this.z-o.z,q=H(X,Z);if(q<.6&&q>.001){this.x+=X/q*(.6-q)*.5;this.z+=Z/q*(.6-q)*.5;}}
        if(mae.est!=='ausente'){const[A,B]=mae.loc(this.x,this.z),q=H(A/1.5,B/1.8);if(q<1&&q>.01){const[X,Z]=mae.mun(A/q,B/q);this.x=mix(this.x,X,.3);this.z=mix(this.z,Z,.3);}}}
      this.poe(dt);}
    leva_(dano){const e=this.e,q=e.pos;spawnBurst(q.x,C0.AG+.15,q.z,0x7a1c16,7);if(e.hp-dano<=0){this.est='morta';this.troca('cmorte',null,0,.05);if(this.p&&this.p.r[2]>.1){this.x+=Math.sin(this.yaw)*this.p.r[2]*RG;this.z+=Math.cos(this.yaw)*this.p.r[2]*RG;this.ant=null;this.bl=0;}V8.som('gane',this.x,this.z,{v:.5,rate:1.5,ref:5});e.hp=1;_de(e,9999,0);if(!e.dead)e.dead=true;e.state='idle';if(lockTarget===e)lockTarget=null;return;}_de(e,dano,0);}
    cai(dt){this.mT+=dt;if(this.mT<1.4){this.t+=dt;this.bl=Math.max(0,this.bl-dt);this.poe(dt);}else if(this.mT>16){/* a lama fica com ela */this.C.g.position.y-=dt*.05;if(this.mT>22){this.C.g.visible=false;this.est='nada';larga(this);}}}
    quadro(){const l=camera.position.distanceTo(this.C.g.position)<(this.perto?15:13);if(l!==this.perto){this.perto=l;this.C.detalhe(l?0:1);}}
    tira(){larga(this);this.est='nada';this.C.g.visible=false;}
  }
  const C_pt=(q,n)=>q.C.pos[n].clone().applyMatrix4(q.C.g.matrixWorld);

  /* ================= MONTAR ================= vem quando alguém chega a 150 m; some a 240 */
  const bytes=t=>{const s=atob(t),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u;},folga=()=>new Promise(r=>setTimeout(r));
  raiz=new THREE.Group();raiz.userData.keep=true;raiz.visible=false;scene.add(raiz);
  const monta=()=>{if(fase)return L.pronta;fase=1;const t0=performance.now();return L.pronta=(async()=>{const[A,Q,R]=await Promise.all([__pacote('mae'),__pacote('cavaleiro'),__pacote('vazios')]),TL=new THREE.TextureLoader(),TX={};await Promise.all([[Q,'couro'],[R,'viga']].flatMap(([D,n])=>['c','n'].map(async s=>{const x=TX[n+'-'+s]=await TL.loadAsync(D[n+'-'+s]);x.wrapS=x.wrapT=THREE.RepeatWrapping;x.anisotropy=4;x.colorSpace=s==='c'?THREE.SRGBColorSpace:THREE.NoColorSpace;})));
      await folga();if(!COPIA)C0.monta(raiz,TX);await folga();const M=G.materias(TX),MC={couro:M.larva,dente:M.dente},[pm,pc]=await Promise.all([V8.gundar.desempacota(bytes(A.mae)),V8.gundar.desempacota(bytes(A.cria))]);await folga();
      const corpo=(OS,P,m)=>{const c=new G.Corpo(OS);c.veste(P,m);c.sombra=c.sombra.filter((h,j)=>{const s=c.longe[j].name==='couro';if(!s)c.g.remove(h);return s;});for(const h of[...c.malhas,...c.longe])if(h.name==='ovo')h.renderOrder=3;c.g.scale.setScalar(RG);c.g.traverse(o=>{o.userData.keep=true;});raiz.add(c.g);return c;};
      mae=L.mae=new Mae();mae.C=corpo(G.OSSOS,pm,M);for(let i=0;i<NC;i++){const c=new Cria(i);c.C=corpo(G.OSSOC,pc,MC);c.C.g.visible=false;CR.push(c);await folga();}L.CR=CR;
      mae.nasce();if(COPIA)V8.tinge(L,raiz,/ovo|feto|dente|junco|olho/);for(const c of CR)c.C.g.visible=true;try{await renderer.compileAsync(raiz,camera,scene);}catch(x){}for(const c of CR)c.C.g.visible=c.est!=='nada';L.ms=performance.now()-t0|0;L.ok=1;fora=0;})().catch(x=>{console.error('Mãe do Charco',x);L.erro=String(x&&x.stack||x);});};

  /* ================= TEMPO ================= */
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);tique(dt);};
  function tique(dt){const D=player.zone!==Zn||COPIA&&!L.levado?1e9:H(player.pos.x-C0.X,player.pos.z-C0.Z);if(!fase){if(D<150)monta();return;}if(!L.ok)return;raiz.visible=D<240;if(D>=240){if(!fora){fora=1;larga(mae);for(const c of CR)c.tira();}return;}if(fora){fora=0;mae.nasce();}if(dt<=0)return;dt=Math.min(dt,.05);
    vj=mix(vj,Math.min(9,H(player.pos.x-px,player.pos.z-pz)/dt),Math.min(1,dt*6));px=player.pos.x;pz=player.pos.z;
    for(const q of[mae,...CR]){if(!q.e)continue;if(!q.e.dead&&!enemies.includes(q.e))enemies.push(q.e);if(q.e.dead){if(q===mae?q.est!=='morto':q.est!=='morta')q===mae?q.morre():(q.est='morta',q.mT=0);q.cai(dt);}q.quadro(dt);}
    /* preso na lama: a mão segura o passo */if(preso>0){preso-=dt;player.hurtT=Math.max(player.hurtT,.05);}
    if(emp){player.pos.x+=emp.x*dt;player.pos.z+=emp.z*dt;emp.x*=1-dt*4;emp.z*=1-dt*4;collide(player.pos,.55,Zn);if((emp.t-=dt)<=0)emp=null;}}

  /* ================= O QUE FICA ================= */
  const morta=()=>L.ok&&mae.est==='morto'&&mae.t>3.4&&!L.revistado&&H(player.pos.x-mae.x,player.pos.z-mae.z)<3.4;
  const itR=addInteract(Zn,COPIA?1e8:C0.X,COPIA?1e8:C0.Z,22,'Tirar a gordura do dorso',()=>{if(!morta())return;const k='k:con_gordMae';if(V8.temLugar&&!V8.temLugar(k,1)){flashPrompt('Não cabe na mochila.');return;}L.revistado=1;V8.dar(k,2);if(!V8.temLugar||V8.temLugar('g:gordura',2))V8.dar('g:gordura',2);showDialogue(NOME,'Entre as covas a gordura é azul e não esfria. Você encosta a chama por descuido, e a água do charco não a apaga.');saveGame();},{cond:()=>!!morta()});
  const _de=COPIA?COPIA.de:damageEnemy;if(!COPIA)damageEnemy=function(e,dano,k){if(!e.mc||e.mc.e!==e)return _de(e,dano,k);if(!e.dead)e.mc.leva_(dano);};

  /* ================= GUARDAR ================= */
  const CH=['fim','revistado'],_se=V8.saveExtra;if(!COPIA)V8.saveExtra=()=>({..._se(),maeCharco:Object.fromEntries(CH.map(n=>[n,L[n]]))});
  const _ax=V8.applyExtra;if(!COPIA)V8.applyExtra=d=>{_ax(d);const q=d&&d.maeCharco||{};for(const n of CH)L[n]=+q[n]||0;emp=null;preso=0;if(L.ok&&!fora){for(const c of CR)c.tira();mae.nasce();}};
  /* ================= EMPRESTAR ================= outro charco, a mesma Mãe. Os ovos são um desenho só na placa: por isso nunca há duas à vista */
  L.leva=(C,fim=0)=>{if(!COPIA||L.levado||fase&&!L.ok||L.erro)return false;L.levado=1;C0=L.C0=C;L.fim=fim;L.revistado=0;emp=null;preso=0;fora=1;itR.x=C.X;itR.z=C.Z;if(!fase)monta();return L;};
  L.devolve=()=>{if(!COPIA||!L.levado)return;L.levado=0;if(mae)larga(mae);for(const c of CR)c.tira();raiz.visible=false;fora=1;itR.x=itR.z=1e8;};
  /* para os testes */Object.assign(L,{avisos:{puxa:[PUXA],tapa:[TAPA]},monta,quem:()=>player,bate:(q,d)=>damageEnemy(q.e,d,0),chao,vj:()=>vj,C0,item:l=>interactables.filter(q=>q.label===l),hora:h=>{dayCycle.hour=h;}});
  return L;
});
