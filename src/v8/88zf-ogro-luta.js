/* ---------- OGRO: PASSO, MOURÃO E JOELHO ----------
   Ficha em docs/CRIATURAS.md. Corpo e movimento saem da prévia (88zd); a pedreira, de 16ze e 88ze.
   Um homem que não parou de crescer. Enxerga pouco: o rosto é pequeno e está no fundo. Anda devagar, e o mourão alcança longe.
   Pela frente a carne não sente. O osso não aguenta o peso: joelho ferido o põe de quatro, com o rosto à altura da espada. Um só; morto, não volta. */
if(V8.pedreira&&V8.ogro)V8.molde('ogro',COPIA=>{
  const G=V8.ogro,CASA=V8.pedreira,{V,mix,clamp,ss}=V8.gundar,{MOV,poseK,li}=G,H=Math.hypot,PI=Math.PI,GR=PI/180,Zn='vila',RG=V8.REGUA,NOME='Ogro';let P0=COPIA?V8.nenhures({posto:[{x:1e8,z:1e8,yaw:0}],dentro:()=>false,prende(){}}):CASA;
  const volta=a=>((a+PI)%(2*PI)+2*PI)%(2*PI)-PI,sorte=(a,b)=>a+(b-a)*Math.random(),chao=(x,z)=>groundH(x,z),faro=e=>V8.vento?V8.vento(e):1;/* o vento leva o cheiro e o som */
  /* dano em % da vida; JOE: quanto o joelho aguenta */
  const HP=440,JOE=70,CIMA=[1.52,1.70,36],VARRE=[1.02,1.44,26],PEGA=[.98,1.11,22],SOLTA=2.96,LONGE=36;
  const L=(COPIA?{}:V8).ogroLuta={ok:0,ms:0,fim:0,revistado:0,acertos:0,pegou:0,ajoelhou:0,viu:0};
  let raiz=null,fase=0,fora=1,emp=null,ar=null,vj=0,px=0,pz=0,O=null;
  const joga=(x,z,f)=>{emp={x:x*f,z:z*f,t:.34};};
  /* tira: quanto custa ao escudo; nada = o escudo não serve */
  const fere=(x,z,pct,tira,forca,som)=>{const p=player.pos,ax=x-p.x,az=z-p.z,q=H(ax,az)||1,frente=Math.abs(volta(Math.atan2(ax,az)-player.yaw))<1.3;parryT=0;V8.danoDe&&V8.danoDe(x,z);let d=V8.vidaRef()*pct/100;L.acertos++;
    if(tira&&player.blocking&&player.st>0&&frente){player.st-=player.maxSt*tira;V8.som('tabua',p.x,p.z,{v:1,rate:.7});hitStopT=Math.max(hitStopT,.06);camShake=Math.max(camShake,.18);if(player.st<=0){player.st=0;player.blocking=false;player.hurtT=.9;d*=.55;}else d*=.25;const b=player.blocking;player.blocking=false;damagePlayer(Math.max(1,d),{trueDmg:true,attackerName:NOME});player.blocking=b;joga(-ax/q,-az/q,forca*.7);return'bloqueou';}
    damagePlayer(Math.max(1,d),{trueDmg:true,attackerName:NOME});hitStopT=Math.max(hitStopT,.07);camShake=Math.max(camShake,.1+pct*.009);V8.som(som,p.x,p.z,{v:1,rate:.7});joga(-ax/q,-az/q,forca);return'feriu';};
  const GOLPE={cima:1,varre:1,agarra:1,joelho:1};

  class Ogro{
    loc(x,z){const dx=x-this.x,dz=z-this.z,s=Math.sin(this.yaw),c=Math.cos(this.yaw);return[(dx*c-dz*s)/RG,(dx*s+dz*c)/RG];}
    mun(x,z){const s=Math.sin(this.yaw),c=Math.cos(this.yaw);return[this.x+(x*c+z*s)*RG,this.z+(-x*s+z*c)*RG];}
    para(x,z){return volta(Math.atan2(x-this.x,z-this.z)-this.yaw);}
    pt(n){return this.C.pos[n].clone().applyMatrix4(this.C.g.matrixWorld);}
    /* ao longo do mourão, da mão até a ponta rachada */
    pau(z){const C=this.C;return C.pos.arma.clone().add(V(0,0,z).applyQuaternion(C.rot.arma)).applyMatrix4(C.g.matrixWorld);}
    som(n,o){V8.som(n,this.x,this.z,o);}
    /* voz de gente, grande demais: feita com os sons que o jogo já tem */
    voz(v=.8,r=1,leg){const ruge=leg===undefined;V8.vozCria(this,ruge?'ogroRuge':'ogroVoz',this.x,this.z,{v,rate:.86*r*sorte(.95,1.05),ref:14,prio:2,cala:1,legenda:leg??'uma voz de homem, funda demais'});this.som('folego',{v:v*.7,rate:.5*r,ref:9});}
    larga(){if(!this.e)return;const i=enemies.indexOf(this.e);if(i>=0)enemies.splice(i,1);if(lockTarget===this.e)lockTarget=null;this.e=null;}
    nasce(){this.larga();const some=!!L.fim,h=P0.posto[0];Object.assign(this,{x:h.x,z:h.z,yaw:P0.yaw,est:some?'ausente':'posto',clip:null,modo:'vigia',t:sorte(0,5),ant:null,bl:0,bd:.3,p:null,feito:{},cd:{agarra:2,joelho:0},tP:0,soma:0,joe:0,sus:0,longe:99,perde:0,ip:0,esp:sorte(4,8),K:null,tem:0});this.C.g.visible=!some;if(some)return;
      this.e={k:{g:this.C.g},pos:new THREE.Vector3(h.x,0,h.z),home:new THREE.Vector3(h.x,0,h.z),yaw:this.yaw,hp:HP,maxHp:HP,state:'patrol',atkT:0,cool:0,hurtT:0,walkPh:0,dead:false,souls:420,hitDone:false,zone:Zn,name:V8.nomeTerra(NOME,L.terra),baseName:NOME,dmg:10,speed:1,alert:0,aggro:0,boss:false,bossId:null,posture:1e6,slamCool:1e9,slamT:0,grabT:0,retreatT:0,ring:null,kind:'corrompido',zoneId:null,eco:true,og:this,brain:(e,dt)=>this.pensa(e,dt)};enemies.push(this.e);this.poe(0);}
    posa(){const m=MOV[this.clip||this.modo],p=m.f(m.laco?this.t%m.dur:Math.min(this.t,m.dur));return this.bl>0&&this.ant?li(this.ant,p,ss(0,1,1-this.bl/this.bd)):p;}
    troca(clip,modo,t,bd){if(this.p){this.ant=this.p;this.bl=this.bd=bd;}this.clip=clip;if(modo)this.modo=modo;this.t=t;this.feito={};}
    toca(n,bd=.18){this.troca(n,null,0,bd);}
    segue(m,bd=.4){if(this.clip||this.modo!==m)this.troca(null,m,0,bd);}
    poe(dt){const e=this.e,C=this.C,p=this.p=this.posa();if(dt>0&&!e.dead)P0.prende(this);C.g.position.set(this.x,chao(this.x,this.z),this.z);C.g.rotation.y=this.yaw;poseK(C,p);C.g.updateMatrixWorld(true);e.yaw=this.yaw;this.alvo();}
    /* quem mira ou bate acerta o que está mais perto: a perna, a mão no chão, o rosto quando ele cai */
    get baixo(){return this.clip==='joelho'&&this.t>.68&&this.t<4.3;}
    alvo(){const e=this.e,p=player.pos;let m=9e9,q=null;for(const n of this.baixo||e.dead?['cabeca','maoE','canelaE','canelaD']:['canelaE','canelaD','bacia']){const w=this.pt(n),d=H(w.x-p.x,w.z-p.z);if(d<m){m=d;q=w;this.parte=n;}}e.pos.set(q.x,0,q.z);}
    empurra(){if(player.zone!==Zn||ar||this.tem||this.est==='ausente')return;const p=player.pos,bate=(x,z,r)=>{const dx=p.x-x,dz=p.z-z,d=H(dx,dz);if(d<r&&d>.01){p.x=mix(p.x,x+dx/d*r,.6);p.z=mix(p.z,z+dz/d*r,.6);}};for(const[n,r]of[['peE',.42],['peD',.42],['bacia',.62],...(this.baixo?[['peito',.62],['cabeca',.42]]:[])]){const w=this.pt(n);bate(w.x,w.z,r*RG);}}
    gira(a,max,dt){const d=volta(a-this.yaw);this.yaw=volta(this.yaw+clamp(d,-max*GR*dt,max*GR*dt));return Math.abs(d);}
    /* k: quanto o passo corre além do da prévia */
    anda(a,k,dt,giro){const q=this.gira(a,giro,dt),f=q>1?.45:1,m=MOV.anda,t0=this.t;this.segue('anda',.35);this.t+=dt*(k*f-1);const v=m.v*k*f*dt*RG;this.x+=Math.sin(this.yaw)*v;this.z+=Math.cos(this.yaw)*v;const D=m.dur,u=this.t%D,s=(this.ut||0);for(const[b,pe]of[[.02,'peE'],[1.07,'peD']])if(s<=b&&u>b||u<s&&(u>b||s<=b)){const w=this.pt(pe);V8.som('queda',w.x,w.z,{v:.42,rate:.42,ref:8});V8.som('passo',w.x,w.z,{v:.5,rate:.5,ref:6});if(this.longe<11)camShake=Math.max(camShake,.035);spawnBurst(w.x,w.y+.03,w.z,0x6a6252,4);}this.ut=u;return t0;}

    /* ================= PERCEBER ================= rosto pequeno, no fundo: olho fraco, ouvido de pedreiro */
    sente(d,a){if(player.dead||player.zone!==Zn)return 0;const k=faro(this.e);if(d<2.6*k)return 3;let s=0;const p=V8.furtivo.p,n=V8.furtivo.sente(this.e,d,Math.abs(a)<1.0?(player.lit?16:dayCycle.isNight?8:13):0,4,2.2,22,k);if(n&2)s+=Math.max(.35,1.1-d/22);if(n&1)s+=.4+p*.10;return s;}
    acorda(){if(this.est==='luta'||this.est==='ausente'||!this.e||this.e.dead)return;this.est='luta';this.e.state='chase';this.e.alert=2;this.perde=0;this.tP=1.15;L.viu++;if(!bestSeen.has('ogro')){bestSeen.add('ogro');V8.saber&&V8.saber('ogro',1);}this.voz(1,1);V8.calaT=2.5;}
    pensa(e,dt){if(!this.C||dt<=0||e.dead)return;dt=Math.min(dt,.05);const p=player.pos,d=H(p.x-this.x,p.z-this.z)/RG,cl=this.clip,a=this.para(p.x,p.z);this.longe=d*RG;this.t+=dt;this.bl=Math.max(0,this.bl-dt);e.hurtT=Math.max(0,e.hurtT-dt);this.soma=Math.max(0,this.soma-dt*9);this.joe=Math.max(0,this.joe-dt*2.2);for(const n in this.cd)this.cd[n]-=dt;
      if(cl){this.golpe(cl,dt,d);if(this.clip===cl&&this.t>=MOV[cl].dur-.02)this.fim(cl);}
      else if(this.est==='posto'){e.state='patrol';const s=this.sente(d,a);this.sus=clamp(this.sus+(s>0?s*dt*1.3:-dt*.35),0,1);if(this.sus>=.8)this.acorda();else if(this.sus>.3){this.segue('vigia');this.gira(this.yaw+a,28,dt);}else this.ronda(dt);}
      else if(this.est==='volta'){const h=P0.posto[0],q=H(h.x-this.x,h.z-this.z);if(q<1.2){this.est='posto';this.ip=0;this.esp=6;this.sus=0;e.alert=0;}else this.anda(Math.atan2(h.x-this.x,h.z-this.z),1.1,dt,40);if(this.sente(d,a)>.8&&P0.dentro(p.x,p.z))this.acorda();}
      else{e.state='chase';this.luta(d,a,dt);}
      if(this.e){this.poe(dt);this.leva();this.empurra();}}
    /* vai e vem entre o buraco da porteira e a bancada */
    ronda(dt){if(this.esp>0){this.esp-=dt;this.segue('vigia');const h=P0.posto[this.ip];this.gira(h.yaw,18,dt);return;}const n=(this.ip+1)%P0.posto.length,h=P0.posto[n],q=H(h.x-this.x,h.z-this.z);if(q<.9){this.ip=n;this.esp=sorte(5,11);if(Math.random()<.5)this.som('folego',{v:.5,rate:.5,ref:8});return;}this.anda(Math.atan2(h.x-this.x,h.z-this.z),1,dt,32);}
    fim(cl){this.solta();this.tP=cl==='joelho'?.5:cl==='dano'?.15:sorte(.45,1.0);this.segue('vigia',.35);}
    luta(d,a,dt){const p=player.pos,ca=this.yaw+a;
      if(player.dead||player.zone!==Zn||H(p.x-P0.X,p.z-P0.Z)>LONGE||!P0.dentro(p.x,p.z)&&d>5.5){this.perde+=dt;this.segue('vigia');this.gira(ca,40,dt);if(this.perde>(player.dead?1.5:5)){this.est='volta';this.e.alert=0;this.perde=0;}return;}this.perde=0;
      if(this.tP>0){this.tP-=dt;this.segue('vigia');this.gira(ca,52,dt);return;}
      const q=Math.abs(a);if(d<3.75){if(q>.38){this.segue('vigia');this.gira(ca,74,dt);/* quem dá a volta por trás escapa do de cima, não da varrida */if(d<2.9&&q>1.0&&(this.gt=(this.gt||0)+dt)>.9){this.gt=0;this.ataca('varre');}return;}this.gt=0;
        if(d<2.35&&!(this.cd.agarra>0)&&player.rollT<=0){this.cd.agarra=sorte(8,12);this.ataca('agarra');return;}
        this.ataca(d<1.9?'varre':this.ult==='cima'?(Math.random()<.7?'varre':'cima'):Math.random()<.65?'cima':'varre');return;}
      this.anda(ca,1.75,dt,58);}
    ataca(n){this.ult=n;this.toca(n,.16);this.som('torce',{v:.5,rate:.55,ref:6});if(n==='cima')this.voz(.8,1.1,'');else if(n==='agarra')this.som('folego',{v:.9,rate:.6,ref:8});}
    golpe(cl,dt,d){const t=this.t,F=this.feito,p=player.pos,mira=(ate,v)=>{if(t<ate)this.gira(this.yaw+this.para(p.x,p.z),v,dt);};
      if(cl==='cima'){mira(1.20,46);/* a queda não corrige */if(!F.v&&t>1.36){F.v=1;this.som('chicote',{v:.7,rate:.45,ref:8});}
        if(!F.s&&t>1.62){F.s=1;const w=this.pau(2.1);V8.som('queda',w.x,w.z,{v:1,rate:.5,ref:14});V8.som('rochedo',w.x,w.z,{v:.7,rate:.8,ref:12});if(this.longe<16)camShake=Math.max(camShake,.26);for(const z of[1.2,1.7,2.2]){const q=this.pau(z);spawnBurst(q.x,chao(q.x,q.z)+.08,q.z,0x5c5140,9);}}
        if(!F.b&&t>=CIMA[0]&&t<=CIMA[1]&&player.rollT<=0&&this.pega(.52)){F.b=1;fere(this.x,this.z,CIMA[2],.75,5,'queda');}return;}
      if(cl==='varre'){mira(.90,58);if(!F.v&&t>1.0){F.v=1;this.som('chicote',{v:.8,rate:.38,ref:9});}if(t>1.0&&t<1.4&&(F.r=(F.r||0)+dt)>.06){F.r=0;const w=this.pau(2.1);spawnBurst(w.x,chao(w.x,w.z)+.05,w.z,0x5c5140,3);}
        if(!F.b&&t>=VARRE[0]&&t<=VARRE[1]&&player.rollT<=0&&V8.pulo<.75&&this.pega(.50)){F.b=1;fere(this.x,this.z,VARRE[2],.5,6,'queda');}return;}
      if(cl==='agarra'){mira(.80,64);if(!F.b&&t>=PEGA[0]&&t<=PEGA[1]&&player.rollT<=0&&!player.dead&&player.zone===Zn&&V8.pulo<.1){const m=this.pt('dedosE'),k=this.pt('maoE');if(Math.min(H(m.x-p.x,m.z-p.z),H(k.x-p.x,k.z-p.z))<.72){F.b=1;this.tem=1;L.pegou++;player.blocking=false;V8.som('golfada',p.x,p.z,{v:.7,rate:.7});camShake=Math.max(camShake,.16);hitStopT=Math.max(hitStopT,.06);}}
        if(!this.tem&&!F.b&&t>1.30){/* fechou no vazio */this.tP=sorte(.5,.9);this.segue('vigia',.5);return;}
        if(this.tem&&!F.o&&t>1.8){F.o=1;this.voz(.55,1.35,'uma pergunta que não chega a ser palavra');}
        if(this.tem&&t>=SOLTA){this.tem=0;const s=Math.sin(this.yaw),c=Math.cos(this.yaw);ar={x:s*8.2,z:c*8.2,y:2.2,t:0};this.som('chicote',{v:.7,rate:.5,ref:8});}return;}
      if(cl==='joelho'){if(!F.s&&t>.68){F.s=1;this.som('queda',{v:1,rate:.45,ref:14});this.som('torce',{v:.9,rate:.5,ref:9});if(this.longe<14)camShake=Math.max(camShake,.2);for(const n of['canelaD','maoE']){const w=this.pt(n);spawnBurst(w.x,chao(w.x,w.z)+.08,w.z,0x5c5140,10);}}}}
    /* o mourão bate em quem está debaixo dele: do meio até a ponta */
    pega(r){this.poe(0);const p=player.pos,y=chao(p.x,p.z);for(const z of[.55,.95,1.35,1.75,2.15,2.4]){const w=this.pau(z);if(H(w.x-p.x,w.z-p.z)<r*RG&&w.y-y<1.75)return true;}return false;}
    /* quem está na mão vai com ela */
    leva(){if(!this.tem)return;if(player.dead){this.solta();return;}const w=this.pt('maoE'),p=player.pos,s=Math.sin(this.yaw),c=Math.cos(this.yaw);p.x=mix(p.x,w.x+s*.20,.6);p.z=mix(p.z,w.z+c*.20,.6);V8.pulo=Math.max(0,w.y-1.42-chao(p.x,p.z));player.vel.set(0,0,0);player.hurtT=Math.max(player.hurtT,.12);player.rollT=0;player.blocking=false;}
    solta(){if(!this.tem)return;this.tem=0;ar={x:0,z:0,y:0,t:0,leve:1};}

    /* ================= LEVAR GOLPE ================= */
    leva_(dano){const e=this.e;if(!e||this.est==='ausente')return;const p=player.pos,[a,b]=this.loc(p.x,p.z),an=Math.abs(Math.atan2(a,b)),d=H(a,b),baixo=this.baixo,cara=baixo&&an<1.0&&d<3.4,perna=!baixo&&d<3&&an>.75;
      let f=cara?1.9:baixo?1.2:d>6?.7:perna?1:.6;let v=Math.max(1,Math.round(dano*f));{const h=e.hp;e.hp=h+1e5;_de(e,v,0);v=h+1e5-e.hp;e.hp=h;}const q=this.pt(cara?'cabeca':perna?(a>0?'canelaE':'canelaD'):'ventre');spawnBurst(q.x,q.y,q.z,0x6a1a14,cara?14:7);if(cara)V8.vozCria(this,'ogroVoz',this.x,this.z,{v:.9,rate:1,ref:10,cala:1});
      if(e.hp-v<=0){this.morre();return;}e.hp-=v;e.hurtT=.12;if(this.est!=='luta')this.acorda();
      /* de lado e por trás, a espada acha o joelho */if(perna){this.joe+=v;if(this.joe>=JOE&&!(this.cd.joelho>0)&&!this.tem){this.joe=0;this.cd.joelho=13;L.ajoelhou++;this.toca('joelho',.14);this.voz(1,.8);if(!L.dica){L.dica=1;flashPrompt('O joelho cede. O rosto está à sua altura.');}return;}}
      this.soma+=v;if(this.soma>HP*.17&&!GOLPE[this.clip]){this.soma=0;this.toca('dano',.08);V8.vozCria(this,'ogroVoz',this.x,this.z,{v:.8,rate:.88,ref:10});}}
    morre(){const e=this.e;this.solta();L.fim=1;bestKilled.add('ogro');V8.saber&&V8.saber('ogro',3);this.est='morto';this.toca('morte',.14);this.voz(1,.7);e.hp=1;_de(e,9999,0);if(!e.dead)e.dead=true;e.state='idle';if(lockTarget===e)lockTarget=null;saveGame();}
    cai(dt){const D=MOV.morte.dur;if(this.t>=D)return;this.t=Math.min(D,this.t+dt);this.bl=Math.max(0,this.bl-dt);const F=this.feito;for(const[n,x]of[['j',.85],['c',2.35]])if(!F[n]&&this.t>x){F[n]=1;this.som('queda',{v:1,rate:.42,ref:16});const w=this.pt(n==='j'?'canelaE':'peito');spawnBurst(w.x,chao(w.x,w.z)+.1,w.z,0x5c5140,14);if(this.longe<16)camShake=Math.max(camShake,n==='c'?.3:.16);}this.poe(dt);}
    quadro(){this.longe=H(player.pos.x-this.x,player.pos.z-this.z);const l=camera.position.distanceTo(this.C.g.position)<(this.perto?30:27);if(l!==this.perto){this.perto=l;this.C.detalhe(l?0:1);}}
  }

  /* ================= MONTAR ================= vem a 160 m, some a 250 */
  const bytes=t=>{const s=atob(t),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u;},folga=()=>new Promise(r=>setTimeout(r));
  raiz=new THREE.Group();raiz.userData.keep=true;raiz.visible=false;scene.add(raiz);
  const monta=()=>{if(fase)return L.pronta;fase=1;const t0=performance.now();return L.pronta=(async()=>{const[A,Q,R]=await Promise.all([__pacote('ogro'),__pacote('cavaleiro'),__pacote('vazios')]),TL=new THREE.TextureLoader(),TX={};await Promise.all([[Q,'couro'],[R,'viga'],[R,'canhamo'],[Q,'pedra']].flatMap(([d,n])=>['c','n'].map(async s=>{const x=TX[n+'-'+s]=await V8.umaSo(d[n+'-'+s],s==='c');x.wrapS=x.wrapT=THREE.RepeatWrapping;x.anisotropy=4;x.colorSpace=s==='c'?THREE.SRGBColorSpace:THREE.NoColorSpace;})));
      await folga();if(!COPIA)CASA.monta(raiz,TX,await V8.gundar.desempacota(bytes(A.pecas)));await folga();const M=G.materias(TX),pc=await V8.gundar.desempacota(bytes(A.corpo));await folga();
      const C=new G.Corpo(G.OSSOS);for(const n of'ED'){C.polos['braco'+n]=V(0,0,-1);C.polos['coxa'+n]=V(0,0,1);}C.veste(pc,M);C.sombra=C.sombra.filter((h,j)=>{const s=/^(pele|viga)$/.test(C.longe[j].name);if(!s)C.g.remove(h);return s;});C.g.scale.setScalar(RG);C.g.traverse(o=>{o.userData.keep=true;});raiz.add(C.g);
      O=L.ogro=new Ogro();O.C=C;O.nasce();if(COPIA)V8.tinge(L,raiz);try{await renderer.compileAsync(raiz,camera,scene);}catch(x){}L.ms=performance.now()-t0|0;L.ok=1;fora=0;if(COPIA&&!L.levado)guarda();})().catch(x=>{console.error('Ogro',x);L.erro=String(x&&x.stack||x);});};

  /* ================= TEMPO ================= */
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);tique(dt);};
  function tique(dt){const D=player.zone!==Zn?1e9:H(player.pos.x-P0.X,player.pos.z-P0.Z);if(!fase){if(D<160)monta();return;}if(!L.ok)return;raiz.visible=D<250;if(D>=250){if(!fora){fora=1;O.tem=0;O.larga();}return;}if(fora){fora=0;O.nasce();}if(dt<=0)return;dt=Math.min(dt,.05);
    vj=mix(vj,Math.min(9,H(player.pos.x-px,player.pos.z-pz)/dt),Math.min(1,dt*6));px=player.pos.x;pz=player.pos.z;
    if(O.e){if(!O.e.dead&&!enemies.includes(O.e))enemies.push(O.e);if(O.e.dead){if(O.est!=='morto')O.morre();O.cai(dt);}O.quadro();}
    /* voo de quem foi jogado */if(ar){ar.t+=dt;ar.y-=11*dt;const p=player.pos;p.x+=ar.x*dt;p.z+=ar.z*dt;collide(p,.5,Zn);V8.pulo=Math.max(0,V8.pulo+ar.y*dt);player.hurtT=Math.max(player.hurtT,.1);if(V8.pulo<=0||ar.t>2){V8.pulo=0;if(!ar.leve&&!player.dead){L.acertos++;damagePlayer(Math.max(1,V8.vidaRef()*PEGA[2]/100),{trueDmg:true,attackerName:NOME});player.hurtT=Math.max(player.hurtT,.85);V8.som('queda',p.x,p.z,{v:1,rate:.75});camShake=Math.max(camShake,.24);spawnBurst(p.x,chao(p.x,p.z)+.1,p.z,0x5c5140,10);}ar=null;}}
    if(emp){player.pos.x+=emp.x*dt;player.pos.z+=emp.z*dt;emp.x*=1-dt*4;emp.z*=1-dt*4;collide(player.pos,.55,Zn);if((emp.t-=dt)<=0)emp=null;}}

  /* ================= O QUE FICA ================= */
  const morto=()=>L.ok&&O.est==='morto'&&O.t>3.2&&!L.revistado&&H(player.pos.x-O.x,player.pos.z-O.z)<4.2;
  const itR=addInteract(Zn,P0.X,P0.Z,40,COPIA?'Revistar o ogro':'Procurar o anel na mão dele',()=>{if(!morto())return;if(COPIA){L.revistado=1;const n=22+(Math.random()*20|0);player.coins+=n;showDialogue(NOME,'Na cinta, uma bolsa pequena demais para a mão dele. '+n+' Lume.');saveGame();return;}const k='k:con_corda';if(V8.temLugar&&!V8.temLugar(k,1)){flashPrompt('Não cabe na mochila.');return;}L.revistado=1;V8.dar(k,1);showDialogue(NOME,'O anel está no fundo do dedo, e a carne fechou por cima. Não sai. Por dentro da cinta há um nome, escrito quando ela ainda dava a volta nele. Você leva só a corda.');saveGame();},{cond:()=>!!morto()});
  const _de=COPIA?COPIA.de:damageEnemy;if(!COPIA)damageEnemy=function(e,dano,k){if(!e.og||e.og.e!==e)return _de(e,dano,k);if(!e.dead)e.og.leva_(dano);};

  /* ================= EMPRESTAR ================= longe da pedreira ele vaga entre três pontos */
  const guarda=()=>{O.tem=0;O.larga();O.C.g.visible=false;raiz.visible=false;fora=1;};
  L.leva=(F,faltam=0)=>{if(!COPIA||L.levado||fase&&!L.ok||L.erro)return false;L.levado=1;if(O)O.larga();P0={get X(){return F.X;},get Z(){return F.Z;},get yaw(){return F.yaw;},A:0,monta(){},mundo:F.mundo,local:F.local,dentro:(x,z)=>H(x-F.X,z-F.Z)<30,prende:o=>{const q={x:o.x,z:o.z,y:0};collide(q,.7,Zn);o.x=q.x;o.z=q.z;},get posto(){return[[0,0,0],[9,7,.9],[-8,10,-.8]].map(([x,z,g])=>({...F.mundo(x,z),yaw:F.yaw+g}));}};
    L.fim=faltam?1:0;L.revistado=0;fora=1;itR.x=F.X;itR.z=F.Z;if(!fase)monta();return L;};
  L.devolve=()=>{if(!COPIA||!L.levado)return;L.levado=0;if(O)guarda();P0=V8.nenhures({posto:[{x:1e8,z:1e8,yaw:0}],dentro:()=>false,prende(){}});itR.x=itR.z=1e8;};

  /* ================= GUARDAR ================= */
  const CH=['fim','revistado','aviso','dica'],_se=V8.saveExtra;if(!COPIA)V8.saveExtra=()=>({..._se(),ogroPedreira:Object.fromEntries(CH.map(n=>[n,+L[n]||0]))});
  const _ax=V8.applyExtra;if(!COPIA)V8.applyExtra=d=>{_ax(d);const q=d&&d.ogroPedreira||{};for(const n of CH)L[n]=+q[n]||0;emp=null;if(ar){ar=null;V8.pulo=0;}if(L.ok&&!fora){O.tem=0;O.nasce();}};
  /* para os testes */Object.assign(L,{avisos:{cima:[CIMA],varre:[VARRE],agarra:[PEGA]},monta,quem:()=>player,bate:(q,d)=>damageEnemy(q.e,d,0),chao,P0,ar:()=>ar,item:l=>interactables.filter(q=>q.label===l)});
  return L;
});
