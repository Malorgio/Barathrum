/* ---------- URSO FAMINTO E JAVALI ATROZ: FARO, CARGA E FIM ----------
   Fichas em docs/CRIATURAS.md. Corpos e movimentos saem da prévia (88ys); os lugares, de 16zb e 88yt.
   Urso: quase cego. Vai até onde ouviu ou farejou alguém pela última vez; parado, calado e contra o vento, o jogador some para ele. Na perseguição, árvore fina quebra.
   Javali: raspa, aponta e corre em linha reta. Não faz curva: tronco grosso prende a presa, e preso ele leva o dobro. Cerca não segura. */
if(V8.tocaF)V8.molde('feras',COPIA=>{
  const G=V8.feras,TO=COPIA?Object.fromEntries(Object.keys(V8.tocaF).map(n=>[n,V8.nenhures({ob:[],quebra:[],derruba(){},tique(){}})])):V8.tocaF,{V,mix,clamp,ss}=V8.gundar,{MOV,TIPOS,poseK,li}=G,H=Math.hypot,PI=Math.PI,GR=PI/180,Zn='vila',RG=V8.REGUA;/* tudo do corpo é contado na régua; avanca() leva dela para o mundo */
  const volta=a=>((a+PI)%(2*PI)+2*PI)%(2*PI)-PI,sorte=(a,b)=>a+(b-a)*Math.random(),chao=(x,z)=>groundH(x,z);
  /* cor = meia largura do corpo; fr e tr = até onde ele vai, para a frente e para trás */
  const T={urso:{n:'Urso Faminto',hp:340,souls:160,cor:.46*RG,fr:1.05*RG,tr:.95*RG,voz:.58},javali:{n:'Javali atroz',hp:190,souls:80,cor:.34*RG,fr:.95*RG,tr:.70*RG,voz:.62}};
  /* [de, até, dano em % da vida, quanto tira do escudo, alcance do toque] */
  const GOLPES={patada:[.80,1.06,32,.45,.52],abraco:[1.10,1.46,40,.75,.58],cabecada:[.50,.68,14,.25,.44]},CARGA=[34,.60];
  const L=(COPIA?{}:V8).ferasLuta={ok:0,ms:0,B:{},L:[],acertos:0,mortos:0,revistados:0,cravou:0,quebrou:0,perdeu:0};
  let raiz=null,emp=null,vj=0,px=0,pz=0,P=null;

  const joga=(x,z,f)=>{emp={x:x*f,z:z*f,t:.32};};
  const fere=(a,pct,tira,forca)=>{const p=player.pos,q=H(a.ax,a.az)||1,dx=-a.ax/q,dz=-a.az/q,nome=a.T.n,frente=Math.abs(volta(Math.atan2(-dx,-dz)-player.yaw))<1.3;
    if(parryT>0&&frente&&a.clip!=='abraco'){damagePlayer(1,{attackerName:nome});V8.som('tabua',p.x,p.z,{v:1,rate:1.1});return'aparou';}
    parryT=0;V8.danoDe&&V8.danoDe(a.x,a.z);let d=V8.vidaRef()*pct/100;L.acertos++;
    if(player.blocking&&player.st>0&&frente){player.st-=player.maxSt*tira;V8.som('tabua',p.x,p.z,{v:1,rate:.85});hitStopT=Math.max(hitStopT,.05);camShake=Math.max(camShake,.16);if(player.st<=0){player.st=0;player.blocking=false;player.hurtT=.8;d*=.5;}else d*=.18;const b=player.blocking;player.blocking=false;damagePlayer(Math.max(1,d),{trueDmg:true,attackerName:nome});player.blocking=b;joga(dx,dz,forca*.6);return'bloqueou';}
    damagePlayer(Math.max(1,d),{trueDmg:true,attackerName:nome});hitStopT=Math.max(hitStopT,.06);camShake=Math.max(camShake,.24);V8.som('morde',p.x,p.z,{v:.9,rate:.7});joga(dx,dz,forca);return'feriu';};

  const dono=b=>b.solto||L;/* emprestada ao território (89zyb), a morte não conta na toca */
  class Fera{
    constructor(b,q){Object.assign(this,{fam:'fera',b,q,T:T[q],M:null,bit:q==='urso'?1:2});}
    get vivo(){return!!this.e&&!this.e.dead;}get ax(){return this.e.pos.x-player.pos.x;}get az(){return this.e.pos.z-player.pos.z;}
    dist(){return H(this.ax,this.az)/RG;}para(x,z){return volta(Math.atan2(x-this.x,z-this.z)-this.yaw);}ang(){return this.para(player.pos.x,player.pos.z);}
    som(n,o){V8.som(n,this.e.pos.x,this.e.pos.z,o);}voz(v,r=1,n){const u=this.q==='urso',alto=v>=.9;V8.vozCria(this.e,n||(u?alto?'ursoRuge':'ursoRosna':alto?'javaliGrita':'javaliGrunhe'),this.e.pos.x,this.e.pos.z,{v,rate:(n?this.T.voz:u?alto?.86:.62:.70)*r*sorte(.94,1.06),ref:9,prio:alto?2:1.5,cala:alto});}
    casa(){const p=this.b.P;return{...p.mundo(0,.4),yaw:volta(p.yaw+(this.q==='urso'?.5:-.4))};}
    nasce(){this.tira();if(this.b.it){this.b.it.x=this.b.P.X;this.b.it.z=this.b.P.Z;}const h=this.casa(),fora=!!(dono(this.b).mortos&this.bit);Object.assign(this,{x:h.x,z:h.z,yaw:h.yaw,modo:'parado',clip:null,t:0,ant:null,bl:0,bd:.3,p:null,feito:{},ponta:null,est:fora?'ausente':'posto',K:null,inc:99,cd:{},soma:0,tP:0,olha:0,rec:0,and:0,ouve:0,pula:0,topou:null,tB:0,ux:undefined,seg:0,desv:0,ld:1});this.C.g.visible=!fora;if(fora)return;
      this.e={k:{g:this.C.g},pos:new THREE.Vector3(h.x,0,h.z),home:new THREE.Vector3(h.x,0,h.z),yaw:this.yaw,hp:this.T.hp,maxHp:this.T.hp,state:'patrol',atkT:0,cool:0,hurtT:0,walkPh:0,dead:false,souls:this.T.souls,hitDone:false,zone:Zn,dmg:10,speed:3,alert:0,aggro:0,name:V8.nomeTerra(this.T.n,L.terra),baseName:this.T.n,boss:false,bossId:null,slamCool:1e9,slamT:0,grabT:0,retreatT:0,ring:null,kind:'corrompido',zoneId:null,posture:60,eco:true,eq:this,brain:(e,dt)=>this.pensa(e,dt)};enemies.push(this.e);this.poe(0);}
    tira(){if(!this.e)return;const i=enemies.indexOf(this.e);if(i>=0)enemies.splice(i,1);if(lockTarget===this.e)lockTarget=null;this.e=null;}

    /* ================= POSE ================= */
    get M_(){return MOV[this.q];}
    posa(){const m=this.M_[this.clip||this.modo],p=m.f(m.laco?this.t%m.dur:Math.min(this.t,m.dur));return this.bl>0&&this.ant?li(this.ant,p,ss(0,1,1-this.bl/this.bd)):p;}
    avanca(d){this.x+=Math.sin(this.yaw)*d*RG;this.z+=Math.cos(this.yaw)*d*RG;}
    troca(clip,modo,t,bd){if(this.p){this.ant=this.p;this.bl=this.bd=bd;}this.clip=clip;if(modo)this.modo=modo;this.t=t;this.feito={};this.ponta=null;}
    toca(n,bd=.16){this.troca(n,null,0,bd);}
    segue(m,bd=.26){if(this.clip||this.modo!==m)this.troca(null,m,0,bd);}
    poe(dt){const e=this.e,p=this.p=this.posa(),s=Math.sin(this.yaw),c=Math.cos(this.yaw);e.pos.set(this.x,0,this.z);
      if(!e.dead&&this.est!=='posto'){collide(e.pos,this.T.cor,Zn);
        /* o corpo é comprido: o jogador é empurrado para o lado dele, não para fora de um círculo */if(player.zone===Zn&&this.modo!=='carga'&&!GOLPES[this.clip]){const dx=player.pos.x-e.pos.x,dz=player.pos.z-e.pos.z,k=clamp(dx*s+dz*c,-this.T.tr,this.T.fr),lx=dx-s*k,lz=dz-c*k,q=H(lx,lz),m=this.T.cor+.32;if(q<m&&q>.001){const f=(m-q)/q;player.pos.x+=lx*f*.7;player.pos.z+=lz*f*.7;e.pos.x-=lx*f*.3;e.pos.z-=lz*f*.3;}}this.x=e.pos.x;this.z=e.pos.z;}
      e.yaw=this.yaw;/* o Urso vira a cara para o som; o Javali, para quem vê */const m=this.modo,vira=!this.clip&&(m==='parado'||m==='alerta'||m==='passo')&&this.est!=='posto',al=vira?clamp((this.K?this.para(this.K.x,this.K.z):this.ang())/GR,-60,60):0;this.olha=mix(this.olha,al,Math.min(1,dt*4));let d=p;if(Math.abs(this.olha)>1){const g=(v,k)=>[v[0],v[1]+this.olha*k,v[2]];d={...p,t:g(p.t,.10),n1:g(p.n1,.36),n2:g(p.n2,.32),c:g(p.c,.22)};}
      const C=this.C,g=C.g,X=e.pos.x,Z=e.pos.z,f=.62*RG,h1=chao(X+s*f,Z+c*f),h0=chao(X-s*f,Z-c*f);g.position.set(X,(h1+h0)/2,Z);g.rotation.set(-Math.atan2(h1-h0,2*f),this.yaw,0,'YXZ');poseK(C,d);}

    /* ================= ANDAR ================= */
    gira(a,max,dt){const d=clamp(volta(a-this.yaw),-max*GR*dt,max*GR*dt);this.yaw=volta(this.yaw+d);return Math.abs(volta(a-this.yaw));}
    anda(a,modo,dt,giro){const fx=Math.sin(this.yaw),fz=Math.cos(this.yaw),pr=modo==='corre'?V8.PRESSA:1,v=this.M_[modo].v*pr,fr=modo==='corre'?4*pr:2;let pior=null,m=9;for(const o of this.b.arv){if(o.fina)continue;const ox=o.x-this.x,oz=o.z-this.z,f=ox*fx+oz*fz,l=ox*fz-oz*fx;if(f>0&&f<fr+o.r&&Math.abs(l)<o.r+this.T.cor+.12&&f<m){m=f;pior=l;}}if(pior!==null)a=volta(this.yaw+(pior>0?-.8:.8));
      /* encosta ou parede no caminho: meio segundo sem sair do lugar e ela tenta pelo lado */if(this.ux!==undefined&&H(this.x-this.ux,this.z-this.uz)<this.ud*.3){if((this.seg+=dt)>.5){this.seg=0;this.desv=1.6;this.ld=-this.ld;}}else this.seg=Math.max(0,this.seg-dt);if((this.desv-=dt)>0)a=volta(a+this.ld*1.3);
      const q=this.gira(a,giro*pr,dt);this.segue(modo);const k=q>1?.4:1,c=k<1&&pr>1?.8:k;this.t+=dt*(c*pr-1);this.ux=this.x;this.uz=this.z;this.ud=v*k*dt*RG;this.avanca(v*k*dt);if(modo==='corre')this.parte(1.25);this.passos(modo,dt*c*pr);}
    passos(modo,dt){const m=this.M_[modo];this.and+=dt/m.dur*(modo==='passo'?2:1);if(this.and>1){this.and-=1;this.som(this.q==='urso'?'pata':'casco',{v:modo==='passo'?.35:.8,rate:this.q==='urso'?.6:.9,ref:6});if(modo!=='passo'&&this.dist()<9)camShake=Math.max(camShake,.05);}}
    /* o que é fino quebra: árvore para o Urso, cerca para o Javali */
    parte(f){for(const o of this.b.P.quebra){if(o.caiu||(this.q==='urso')!==!!o.fina)continue;const s=Math.sin(this.yaw),c=Math.cos(this.yaw),x=this.x+s*f*.6*RG-o.x,z=this.z+c*f*.6*RG-o.z,d=o.fina?H(x,z)-o.r:Math.max(Math.abs(x*Math.cos(o.g)-z*Math.sin(o.g))-1.2,Math.abs(x*Math.sin(o.g)+z*Math.cos(o.g))-.1);if(d>.72)continue;this.b.P.derruba(o,this.yaw+(o.fina?sorte(-.4,.4):0));L.quebrou++;V8.som('galho',o.x,o.z,{v:1,rate:o.fina?.6:.85,ref:14,prio:2});V8.som('tabua',o.x,o.z,{v:.8,rate:.6,ref:12});const y=chao(o.x,o.z);for(let i=0;i<14;i++)V8.particula(o.x+sorte(-.3,.3),y+sorte(.5,1.3),o.z+sorte(-.3,.3),{l:sorte(.6,1.2),v:[s*sorte(1,4)+sorte(-1,1),sorte(.5,2.6),c*sorte(1,4)+sorte(-1,1)],g:8,s:.05,s1:.03,a:1,c:[.30,.23,.14]});}}

    /* ================= DECIDIR ================= */
    acorda(){if(!this.vivo||this.est!=='posto')return;this.est='luta';this.e.state='chase';this.e.alert=2;this.K={x:player.pos.x,z:player.pos.z};this.inc=0;this.voz(1,.9);if(this.q==='urso'){this.segue('alerta',.4);this.tP=1.1;}else{this.segue('parado');this.tP=.35;}}
    /* ouvido e faro do Urso; vista curta do Javali */
    sente(d,dt){if(this.q==='javali')return V8.furtivo.sente(this.e,d,this.est==='posto'?12:26,3,1.4,14,V8.faro('javali'))>0;
      const vt=V8.vt||[0,0],w=H(vt[0],vt[1]),c=w>.05?(this.ax*vt[0]+this.az*vt[1])/(d*RG*w||1):0,faro=c>.45?17:c>-.2?5:2;L.faro=faro;return V8.furtivo.sente(this.e,d,0,2.2,2.5,24,V8.faro('urso'),faro*(this.est==='posto'?.8:1))>0||d<1.7;}
    pensa(e,dt){if(!this.C||dt<=0||e.dead)return;dt=Math.min(dt,.05);const d=this.dist(),vivo=!player.dead&&player.zone===Zn,cl=this.clip;this.t+=dt;this.bl=Math.max(0,this.bl-dt);e.hurtT=Math.max(0,e.hurtT-dt);this.soma=Math.max(0,this.soma-dt*6);for(const n in this.cd)this.cd[n]-=dt;
      const nota=vivo&&this.sente(d,dt);if(nota){this.K={x:player.pos.x,z:player.pos.z};this.inc=0;}else this.inc+=dt;
      if(cl){this.golpe(cl,dt,d);if(this.clip===cl&&this.t>=this.M_[cl].dur-.02)this.fim(cl);}
      else if(this.est==='posto'){e.state='patrol';const h=this.casa(),q=H(h.x-this.x,h.z-this.z);if(nota&&d<this.redea()*.6){this.ouve+=dt;if(this.ouve>(this.q==='urso'?.7:.25))this.acorda();}else{this.ouve=Math.max(0,this.ouve-dt);if(q>.6&&(this.modo!=='parado'||q>2))this.anda(Math.atan2(h.x-this.x,h.z-this.z),'passo',dt,70);else this.segue('parado',.5);}}
      else{e.state='chase';if(!vivo||d>this.redea())this.volta_();else if(this.q==='urso')this.caca(d,dt);else this.investe(d,dt);}
      if(!this.vivo)return;this.pula=(this.pula+1)%3;if(this.est==='posto'&&!this.perto&&this.pula)return;this.poe(dt);}
    /* longe de casa só briga com quem está perto. Para voltar a brigar é preciso chegar mais perto do que para desistir: com uma medida só, ela acordava e desistia a cada quadro, parada */
    redea(){const{X,Z}=this.b.P,q=H(this.x-X,this.z-Z);return q>110?6:q>60||H(player.pos.x-X,player.pos.z-Z)>75?16:1e9;}
    volta_(){this.est='posto';this.ouve=0;this.K=null;this.segue('passo');}
    fim(cl){if(cl==='raspa'){this.troca(null,'carga',0,.10);this.feito.x=this.x;this.feito.z=this.z;this.feito.y=this.yaw;this.voz(1,1.2);return;}
      if(cl==='ergue'&&this.inc>3){/* procurou e não achou */L.perdeu++;this.volta_();return;}
      if(GOLPES[cl])this.tP=this.q==='urso'?sorte(.5,1.1):sorte(.3,.7);if(cl==='freia')this.tP=.2;this.troca(null,this.q==='urso'?'alerta':'parado',0,.26);}

    /* ===== Urso: caça a última notícia ===== */
    caca(d,dt){const K=this.K||{x:this.x,z:this.z},dk=H(K.x-this.x,K.z-this.z)/RG,a=this.para(K.x,K.z),ca=this.yaw+a;
      if(this.tP>0){this.tP-=dt;if(Math.abs(a)>.25)this.gira(ca,80,dt);this.segue('alerta');return;}
      if(this.inc<.6&&dk<2.75){if(Math.abs(a)>.55){this.gira(ca,120,dt);this.segue('alerta');return;}/* frente aberta: patada; vez por outra, ergue-se */const ab=!(this.cd.abraco>0)&&Math.random()<.45;if(ab)this.cd.abraco=sorte(7,11);this.ataca(ab?'abraco':'patada');return;}
      if(dk<1.5){/* chegou onde ouviu e não há ninguém */if(this.inc>1.4){this.toca('ergue',.3);this.voz(.6,.8);return;}this.segue('alerta');return;}
      this.anda(ca,dk>5.5&&this.inc<2?'corre':'passo',dt,dk>5.5?95:75);}
    /* ===== Javali: raspa, aponta, corre ===== */
    investe(d,dt){const a=this.ang(),ca=this.yaw+a;if(this.topou&&(this.tB-=dt)<0)this.topou=null;
      if(this.modo==='carga'){this.corre_(dt,d);return;}
      if(this.modo==='preso'){this.tP-=dt;if(Math.random()<dt*2)this.voz(.7,1.35);if(this.tP<=0){this.cd.carga=.8;this.som('galho',{v:.7,rate:1.2});this.troca(null,'parado',0,.3);this.tP=.5;}return;}
      if(this.tP>0){this.tP-=dt;this.gira(ca,140,dt);this.segue('parado');return;}
      if(d<2.1&&!(this.cd.cab>0)&&Math.abs(a)<.6){this.cd.cab=2.4;this.ataca('cabecada');return;}
      if(d>3.4&&d<17){/* tronco ou pedra colado nele, no caminho: contorna antes de correr, senão crava no mesmo lugar para sempre */const l=this.barrado(ca,d);if(l){this.anda(volta(ca+l*1.25),'passo',dt,150);return;}}
      if(d>3.4&&Math.abs(a)<.16&&!(this.cd.carga>0)&&d<17){this.toca('raspa',.14);this.voz(.9,.8);return;}
      if(d<=3.4){/* perto demais para correr: abre distância */this.anda(volta(ca+PI*(.72)*(this.lado||(this.lado=1))),'passo',dt,150);if(d>3.2)this.lado=-this.lado;return;}
      if(d>=17){this.anda(ca,'passo',dt,120);return;}this.gira(ca,150,dt);this.segue('parado');}
    /* 0 = caminho livre; 1 ou -1 = por que lado sair. Só vale o que está a uns 2 m do focinho: tronco mais longe continua servindo de armadilha */
    barrado(a,d){const s=Math.sin(a),c=Math.cos(a);let m=3.1*RG,l=0;for(const o of this.topou?[...this.b.arv,this.topou]:this.b.arv){const x=o.x-this.x,z=o.z-this.z,f=x*s+z*c,q=x*c-z*s;if(f<=0||f-o.r>m||f>d*RG||Math.abs(q)>o.r+this.T.cor+.1)continue;m=f-o.r;l=Math.abs(q)<.12?this.lado||(this.lado=1):q>0?-1:1;}return l;}
    corre_(dt,d){const v=this.M_.carga.v*V8.PRESSA,F=this.feito;this.yaw=F.y;/* parede, pedra grande ou encosta seguram o corpo sem estar na lista de troncos: a carga não pode correr no lugar */F.seg=F.px!==undefined&&H(this.x-F.px,this.z-F.pz)<F.pd*.3?(F.seg||0)+dt:0;if(F.seg>.15){const s=Math.sin(this.yaw),c=Math.cos(this.yaw),r=.8;this.topou={x:this.x+s*(1.1*RG+r),z:this.z+c*(1.1*RG+r),r};this.tB=5;this.som('pedra',{v:1,rate:.7});this.toca('dano',.05);this.tP=1.2;return;}F.px=this.x;F.pz=this.z;F.pd=v*dt*RG;this.t+=dt*(V8.PRESSA-1);this.avanca(v*dt);this.passos('carga',dt*V8.PRESSA);this.parte(1.3);const s=Math.sin(this.yaw),c=Math.cos(this.yaw),fx=this.x+s*1.12*RG,fz=this.z+c*1.12*RG;
      if(!F.b&&player.rollT<=0&&player.zone===Zn){const p=player.pos,dx=p.x-this.x,dz=p.z-this.z,k=clamp(dx*s+dz*c,-.2,1.25*RG);if(H(dx-s*k,dz-c*k)<this.T.cor+.28){F.b=1;const r=fere(this,CARGA[0],CARGA[1],4.2);if(r==='aparou'){this.toca('dano',.05);this.tP=1.4;return;}}}
      for(const o of this.b.arv){const q=H(o.x-fx,o.z-fz)-o.r;if(q<.20&&(o.x-this.x)*s+(o.z-this.z)*c>0){camShake=Math.max(camShake,d<14?.2:0);if(o.r>.6){this.som('pedra',{v:1,rate:.7});this.toca('dano',.05);this.tP=1.8;return;}
          L.cravou++;this.som('tabua',{v:1,rate:.55,ref:14,prio:2});this.voz(1,1.5,'guincho');this.avanca((q-.02)/RG);this.troca(null,'preso',0,.08);this.tP=3.4;return;}}
      const an=H(this.x-F.x,this.z-F.z),passou=(player.pos.x-this.x)*s+(player.pos.z-this.z)*c<-3.2;if(an>20||passou&&an>4){this.toca('freia',.10);this.cd.carga=.5;}}

    ataca(n){this.toca(n,.14);this.voz(1,n==='abraco'?.8:1);}
    golpe(cl,dt,d){const t=this.t,K=this.K||player.pos;
      if(cl==='raspa'){if(t<.62)this.gira(this.yaw+this.ang(),120,dt);if(!this.feito.s&&t>.2){this.feito.s=1;this.som('rasga',{v:.5,rate:.7,ref:6});}return;}
      if(cl==='freia'){this.avanca(this.M_.carga.v*V8.PRESSA*Math.max(0,1-t/.75)**1.6*dt*.7);return;}
      if(cl==='ergue'){if(this.inc<.3&&t>1.2&&t<3){const k=H(K.x-this.x,K.z-this.z)/RG;if(k<3.2&&Math.abs(this.para(K.x,K.z))<.7){this.cd.abraco=8;const p=this.p;this.toca('abraco',.25);this.t=.70;}}return;}
      const w=GOLPES[cl];if(!w)return;const[a,b,pct,tira,raio]=w;if(t<a-.18)this.gira(this.yaw+this.para(K.x,K.z),cl==='patada'?95:80,dt);
      if(t>a-.10&&t<b){const f=H(K.x-this.x,K.z-this.z)/RG-this.M_[cl].alvo;if(f>0)this.avanca(Math.min((cl==='abraco'?3.2:2.4)*dt,f));}
      if(t<a){this.ponta=null;return;}if(!this.feito.s){this.feito.s=1;this.som('asas',{v:.6,rate:.7,ref:6});}if(this.feito.b||t>b+dt)return;
      this.poe(dt);const C=this.C,p=player.pos,y=chao(p.x,p.z);C.g.updateMatrixWorld(true);const pt=(n,x,yy,z)=>V(x,yy,z).applyQuaternion(C.rot[n]).add(C.pos[n]).applyMatrix4(C.g.matrixWorld);
      const g=cl==='cabecada'?[pt('cabeca',0,-.12,.30),pt('cabeca',.12,-.05,.20),pt('cabeca',-.12,-.05,.20)]:cl==='patada'?[pt('casFE',0,0,.05),pt('casFE',0,0,.22),pt('anteE',0,-.2,0)]:[pt('casFE',0,0,.1),pt('casFD',0,0,.1),pt('cabeca',0,-.05,.25)],A=this.ponta||g;this.ponta=g;let foi=false;for(let i=0;i<g.length&&!foi;i++)for(let j=1;j<=4;j++){const q=A[i].clone().lerp(g[i],j/4);if(H(q.x-p.x,q.z-p.z)<raio&&q.y>y-.1&&q.y<y+2.1){foi=true;break;}}
      if(cl==='abraco'&&!this.feito.c&&t>1.40){this.feito.c=1;this.som('queda',{v:1,rate:.7,ref:10});if(d<9)camShake=Math.max(camShake,.18);}
      if(!foi||player.rollT>0)return;this.feito.b=1;if(fere(this,pct,tira,cl==='cabecada'?2:3)==='aparou'){this.toca('dano',.05);this.tP=1.3;}}

    /* ================= LEVAR GOLPE ================= */
    leva_(dano){const e=this.e;if(this.est==='ausente')return;const cl=this.clip,preso=this.modo==='preso'&&!cl,pe=(cl==='ergue'&&this.t>.8&&this.t<3.6)||(cl==='abraco'&&this.t>.5&&this.t<1.15),f=preso?2:this.est==='posto'?1.8:pe?1.5:1;let d=Math.max(1,Math.round(dano*f));{const h=e.hp;e.hp=h+1e5;_de(e,d,0);d=h+1e5-e.hp;e.hp=h;}
      if(e.hp-d<=0){this.morre();return;}e.hp-=d;e.hurtT=.12;this.voz(.8,1.25,this.q==='javali'?'guincho':null);if(this.est==='posto')this.acorda();this.K={x:player.pos.x,z:player.pos.z};this.inc=0;
      /* bicho pesado: só golpe somado o faz recuar */this.soma+=d;if(this.soma>this.T.hp*.20&&!preso&&!GOLPES[cl]&&cl!=='raspa'&&this.modo!=='carga'){this.soma=0;this.toca('dano',.06);}}
    morre(){const e=this.e;/* revista-se o corpo onde ele caiu, mesmo longe do lugar */this.b.it.x=this.x;this.b.it.z=this.z;dono(this.b).mortos|=this.bit;this.est='morto';this.toca('morte',.10);this.voz(1,.75);e.hp=1;_de(e,9999,0);if(!e.dead)e.dead=true;e.state='idle';if(lockTarget===e)lockTarget=null;saveGame();}
    cai(dt){if(this.t>4.2)return;this.t+=dt;this.bl=Math.max(0,this.bl-dt);const k=this.q==='urso'?1.35:1.0;if(!this.feito.q&&this.t>k){this.feito.q=1;this.som('queda',{v:1,rate:.75,ref:10});if(this.dist()<10)camShake=Math.max(camShake,.12);}this.poe(dt);}
    quadro(){const l=camera.position.distanceTo(this.C.g.position)<(this.perto?25:22);if(l!==this.perto){this.perto=l;this.C.detalhe(l?0:1);}}
  }

  /* ================= MONTAR ================= cada um vem quando alguém chega a 150 m; some a 240 */
  const bytes=t=>{const s=atob(t),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u;},folga=()=>new Promise(r=>setTimeout(r)),comum=()=>P||(P=(async()=>{const[A,Q,R]=await Promise.all([__pacote('feras'),__pacote('cavaleiro'),__pacote('vazios')]),TL=new THREE.TextureLoader(),TX={};await Promise.all([[Q,'couro'],[Q,'pedra'],[R,'viga']].flatMap(([D,n])=>['c','n'].map(async s=>{const x=TX[n+'-'+s]=await V8.umaSo(D[n+'-'+s],s==='c');x.wrapS=x.wrapT=THREE.RepeatWrapping;x.anisotropy=4;x.colorSpace=s==='c'?THREE.SRGBColorSpace:THREE.NoColorSpace;})));return{A,TX,toca:await V8.gundar.desempacota(bytes(A.toca))};})());
  const troncos=b=>{const A=[],R=60,{X,Z}=b.P;for(const S of[V8.solidosW,V8.solidosNE,V8.solidosNO,V8.solidosU,V8.solidosLonge,V8.solidosOrla])for(const q of S?S.values():[]){if(q.x0>X+R||q.x1<X-R||q.z0>Z+R||q.z1<Z-R)continue;for(const o of q.l)if(o.r>.10&&o.r<1.4&&H(o.x-X,o.z-Z)<R)A.push(o);}for(const o of b.P.ob)if(!o.cerca)A.push(o);return b.arv=A;};
  for(const n in TO){const b=L.B[n]={n,P:TO[n],arv:[],fase:0,ok:0,fora:1,tA:0};b.a=new Fera(b,n);L.L.push(b.a);}
  raiz=new THREE.Group();raiz.userData.keep=true;scene.add(raiz);
  const monta=n=>{const b=L.B[n];if(b.fase)return b.pronta;b.fase=1;const t0=performance.now();return b.pronta=(async()=>{const{A,TX,toca}=await comum();await folga();const g=b.g=new THREE.Group();g.visible=false;g.userData.keep=true;raiz.add(g);TO[n].monta(g,TX,toca);await folga();
      const a=b.a,M=a.M=G.materias(TX,{t:V8.uTime},n),c=a.C=new G.Corpo(TIPOS[n].OS);c.veste(await V8.gundar.desempacota(bytes(A[n])),M);c.sombra=c.sombra.filter((h,j)=>{const s=c.longe[j].name==='couro';if(!s)c.g.remove(h);return s;});c.tipo=n;a.perto=undefined;c.g.scale.setScalar(RG);c.g.traverse(o=>{o.userData.keep=true;});g.add(c.g);
      for(let i=0;i<12&&troncos(b).length<4;i++)await new Promise(r=>setTimeout(r,150));a.nasce();if(COPIA)V8.tinge(L,g);try{await renderer.compileAsync(g,camera,scene);}catch(x){}b.ms=performance.now()-t0|0;L.ms=Math.max(L.ms,b.ms);b.ok=1;L.ok|=a.bit;})().catch(x=>{console.error('Feras',x);L.erro=String(x&&x.stack||x);});};

  /* ================= TEMPO ================= */
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);tique(dt);};
  function tique(dt){const fo=player.zone!==Zn;for(const n in L.B){const b=L.B[n],a=b.a,D=fo?1e9:H(player.pos.x-b.P.X,player.pos.z-b.P.Z);if(!b.fase){if(D<150)monta(n);continue;}if(!b.ok)continue;b.g.visible=D<240;if(D>=240){if(!b.fora){b.fora=1;a.tira();}continue;}if(b.fora){b.fora=0;a.nasce();}if(dt<=0)continue;const q=Math.min(dt,.05);if((b.tA-=q)<0){b.tA=4;troncos(b);}b.P.tique(q);if(!a.e)continue;if(!a.e.dead&&!enemies.includes(a.e))enemies.push(a.e);if(a.e.dead){if(a.est!=='morto')a.morre();a.cai(q);}a.quadro();}
    if(dt<=0)return;dt=Math.min(dt,.05);vj=mix(vj,Math.min(9,H(player.pos.x-px,player.pos.z-pz)/dt),Math.min(1,dt*6));px=player.pos.x;pz=player.pos.z;
    if(emp){player.pos.x+=emp.x*dt;player.pos.z+=emp.z*dt;emp.x*=1-dt*4;emp.z*=1-dt*4;collide(player.pos,.55,Zn);if((emp.t-=dt)<=0)emp=null;}}

  /* ================= O QUE FICA ================= */
  const morta=()=>L.L.find(a=>a.est==='morto'&&a.e&&a.t>2.5&&!(dono(a.b).revistados&a.bit)&&H(player.pos.x-a.x,player.pos.z-a.z)<2.4),dar=(k,n)=>{if(V8.temLugar&&!V8.temLugar(k,n))return 0;V8.dar(k,n);return 1;};
  const revista=()=>{const a=morta();if(!a)return;dono(a.b).revistados|=a.bit;const u=a.q==='urso',r=u?dar('g:pele',2)+dar('g:gordura',1)+dar('g:osso',1):dar('g:presa',2)+dar('g:gordura',2);
    showDialogue(a.T.n,(u?'O estômago está vazio. Dentro das costelas de fora há dentes de leite, nascidos no osso. As garras saem com esforço.':'A ponta da presa já tinha passado da bochecha e encostava no osso do olho. Ele corria com isso há anos.')+(r<(u?3:2)?' Nem tudo cabe na mochila.':''));saveGame();};
  for(const n in TO)L.B[n].it=addInteract(Zn,TO[n].X,TO[n].Z,75,'Revistar o bicho',revista,{cond:()=>!!morta()});
  const _de=COPIA?COPIA.de:damageEnemy;if(!COPIA)damageEnemy=function(e,dano,k){if(!e.eq||e.eq.e!==e||e.eq.fam!=='fera')return _de(e,dano,k);if(!e.dead)e.eq.leva_(dano);};

  /* ================= EMPRESTAR ================= */
  L.leva=(n,F,faltam=0)=>{const b=L.B[n];if(!b||b.solto||b.fase&&!b.ok||L.erro)return false;b.a.tira();b.P=Object.assign(Object.create(F),{ob:[],quebra:[],derruba(){},tique(){}});/* lê o lugar vivo: o território anda com ele (ronda). Copiado, ficava onde a fera nasceu, e a mais de 60 m dali ela acordava e desistia sem sair do chão */b.solto={mortos:faltam?b.a.bit:0,revistados:0};b.fora=1;b.it.x=F.X;b.it.z=F.Z;if(!b.fase)monta(n);return b.solto;};
  L.devolve=n=>{const b=L.B[n];if(!b||!b.solto)return;b.a.tira();if(b.a.C)b.a.C.g.visible=false;b.P=TO[n];b.solto=null;b.fora=1;b.it.x=TO[n].X;b.it.z=TO[n].Z;};

  /* ================= GUARDAR ================= */
  const CH=['mortos','revistados'],_se=V8.saveExtra;if(!COPIA)V8.saveExtra=()=>({..._se(),feras:Object.fromEntries(CH.map(n=>[n,L[n]]))});
  const _ax=V8.applyExtra;if(!COPIA)V8.applyExtra=d=>{_ax(d);const q=d&&d.feras||{};L.mortos=+q.mortos||0;L.revistados=+q.revistados||0;emp=null;for(const n in L.B)if(L.B[n].ok&&!L.B[n].fora)L.B[n].a.nasce();};
  /* para os testes */Object.assign(L,{comum,bytes,monta,quem:()=>player,bate:(a,d)=>damageEnemy(a.e,d,0),chao,GOLPES,troncos,vj:()=>vj,item:l=>interactables.filter(q=>q.label===l)});
  return L;
});
