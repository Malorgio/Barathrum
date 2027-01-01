/* ---------- VAZIOS DO CHARCO: ESPERA, BANDO E FIM ----------
   Ficha em docs/INIMIGOS-COMBATE.md. Corpos e movimentos saem da prévia aprovada (88y3); o charco, de 16p e 88y4.
   Três mortos, um charco. Ouvem melhor do que veem, não combinam nada, não saem da lama e levantam uma vez. O perigo é o número e o passo curto. */
V8.molde('vazios',COPIA=>{
  const W=V8.vazio,K=V8.cavaleiro,CASA=V8.charco,{V,eul,mix,clamp,ss}=K,{ESCALA:E0,MOV,pose,poseV}=W,H=Math.hypot,PI=Math.PI,Z='vila',GR=PI/180,NOME='Vazio',RG=V8.REGUA,ESCALA=E0*RG;
  /* o charco é a casa. A cópia tem um chão seco qualquer: sem água, sem onda, o mesmo bando */let C0=COPIA?V8.nenhures():CASA;const AN={X:C0.X,Y:C0.AG||0,Z:C0.Z};
  const volta=a=>((a+PI)%(2*PI)+2*PI)%(2*PI)-PI,sorte=(a,b)=>a+(b-a)*Math.random(),chao=(x,z)=>groundH(x,z),TERR=25;
  /* vida e postura da ficha; vel = pressa de cada um; o Esfarrapado fica entre os outros dois */
  const TIPO=[{n:'esfarrapado',hp:75,po:28,vel:1.05,dano:1,x:-3.1,z:1.2,yaw:2.2,deita:1},{n:'ossada',hp:45,po:15,vel:1.18,dano:.75,x:3.4,z:-.6,yaw:-.7},{n:'soldado',hp:110,po:45,vel:.92,dano:1.1,x:.4,z:-3.0,yaw:.5}];
  const L=(COPIA?{}:V8).vazios={L:[],ok:0,ms:0,mortos:0,revistados:0};

  /* ================= GOLPES ================= de, até (s); dano em % da vida; o que toca; efeito */
  const GOLPES={agarra:[.99,1.24,18,'maos',{prende:.9,morde:.35}],desce:[.86,1.02,16,'arma',{apara:1}],investe:[.76,1.36,12,'corpo',{joga:1}],cospe:[.76,.95,4,'jorro',{cega:3}],tornozelo:[.58,.74,6,'garra',{prende:.8,morde:.2}]};
  const MIRA={agarra:.86,desce:.72,investe:.56,cospe:.70,tornozelo:.45},VEL={andar:.80,vem:1.25};
  const RET=['bacia','peE','peD','maoD','maoE'],anda=(p,x,z)=>{const q={...p};for(const c of RET){const a=p[c].slice();a[0]+=x;a[2]+=z;q[c]=a;}return q;};
  const mistura=(a,b,k)=>{const q={};for(const c in b)q[c]=a[c]?b[c].map((v,i)=>mix(a[c][i],v,k)):b[c];return q;};
  let raiz=null,fase=0,vez=0,emp=null,cego=0,veu=null,vj=0,px=0,pz=0,longe=1;

  class Vazio{
    constructor(i){this.i=i;this.T=TIPO[i];this.cd={};}
    get home(){return{x:C0.X+this.T.x,z:C0.Z+this.T.z};}
    som(n,o){V8.som(n,this.e?this.e.pos.x:this.x,this.e?this.e.pos.z:this.z,o);}
    dist(){return H(player.pos.x-this.e.pos.x,player.pos.z-this.e.pos.z)/RG;}
    ang(){return volta(Math.atan2(player.pos.x-this.e.pos.x,player.pos.z-this.e.pos.z)-this.yaw);}
    posa(){let p;if(this.clip)p=pose(this.clip,this.t);else if(VEL[this.modo])p=anda(MOV[this.modo].f(this.t),0,-VEL[this.modo]*this.t);else p=pose('parado',this.t);
      if(this.bl>0&&this.ant)p=mistura(this.ant,p,ss(0,1,1-this.bl/this.bd));return p;}
    leva(x,z){const s=Math.sin(this.yaw),c=Math.cos(this.yaw);this.x+=(x*c+z*s)*ESCALA;this.z+=(-x*s+z*c)*ESCALA;}
    /* troca de movimento sem salto: a raiz vai para baixo da bacia e a pose velha se desfaz na nova */
    troca(clip,modo,t,bd){const a=this.p;this.clip=clip;if(modo)this.modo=modo;this.t=t;this.bl=0;const n=this.posa();if(a){const dx=a.bacia[0]-n.bacia[0],dz=a.bacia[2]-n.bacia[2];this.leva(dx,dz);this.ant=anda(a,-dx,-dz);this.bl=this.bd=bd;}this.bateu=0;this.ponta=null;this.feito={};}
    toca(n,t=0,bd=.16){this.troca(n,null,t,bd);}
    segue(m,bd=.35){if(this.clip||this.modo!==m)this.troca(null,m,m==='parado'?sorte(0,9):0,bd);}
    poe(dt){const C=this.C,e=this.e,p=this.p=this.posa(),b=p.bacia,s=Math.sin(this.yaw),c=Math.cos(this.yaw);e.pos.set(this.x+(b[0]*c+b[2]*s)*ESCALA,0,this.z+(-b[0]*s+b[2]*c)*ESCALA);
      if(!e.dead&&dt>0){const x=e.pos.x,z=e.pos.z;collide(e.pos,.40*RG,Z);for(const o of L.L)if(o!==this&&o.e&&!o.e.dead){const dx=e.pos.x-o.e.pos.x,dz=e.pos.z-o.e.pos.z,q=H(dx,dz);if(q<.85*RG&&q>.001){const k=(.85*RG-q)/q*.5;e.pos.x+=dx*k;e.pos.z+=dz*k;}}this.x+=e.pos.x-x;this.z+=e.pos.z-z;}
      e.yaw=this.yaw;C.g.position.set(this.x,mix(chao(this.x,this.z),chao(e.pos.x,e.pos.z),.6)-this.some*.42,this.z);C.g.rotation.y=this.yaw;poseV(C,p);C.aplica();if(dt>0)this.molha(p,dt);}
    /* o que cruza a água espirra; pé que se arrasta faz onda */
    molha(p,dt){if(longe>30||C0.seco)return;const M=this.C.g.matrixWorld;for(const n of['peE','peD','maoD','maoE','bacia']){const q=this.C.pos[n].clone().applyMatrix4(M),a=this.mo[n],r=n==='bacia'?.16:.05;if(a){const d=q.y-r<C0.AG,vy=(q.y-a.y)/dt,vh=H(q.x-a.x,q.z-a.z)/dt;if(d&&a.y-r>=C0.AG&&vy<-.35){const f=clamp(-vy*(n==='bacia'?.6:.34),.15,1.5);if(C0.espirra(q.x,q.z,f)){this.som('splash',{v:Math.min(.6,.12+f*.35),rate:n==='bacia'?.75:1.1,ref:3});}}else if(d&&vh>.35&&vh<9&&Math.random()<dt*4*vh)C0.onda(q.x,q.z,clamp(vh*.2,.08,.45));}this.mo[n]=q;}}
    nasce(){this.tira();const T=this.T,morto=L.mortos>>this.i&1;Object.assign(this,{x:this.home.x,z:this.home.z,yaw:T.yaw,modo:'parado',clip:null,t:this.i*3.7,ant:null,bl:0,bd:.2,p:null,mo:{},feito:{},bateu:0,ponta:null,some:0,caiu:0,chama:0,mT:0,fogo:0,parou:0,espera:sorte(5,14),alvo:null,rev:0,fala:sorte(3,9)});
      this.C.g.visible=!morto;if(this.capa)this.capa.m.visible=!morto;if(morto){this.est='ausente';return;}
      /* deitado na lama só no charco: a cópia em terra seca anda em pé, sem meio corpo debaixo do chão (pedido de Felipe, 31/12) */const deita=T.deita&&!(COPIA&&L.terra!=='brejo');this.est=deita?'deita':'vaga';if(deita){this.clip='tornozelo';this.t=0;}
      this.e={k:{g:this.C.g},pos:new THREE.Vector3(this.x,0,this.z),home:new THREE.Vector3(this.home.x,0,this.home.z),yaw:this.yaw,hp:T.hp,maxHp:T.hp,state:'patrol',atkT:0,cool:0,hurtT:0,walkPh:0,dead:false,souls:[45,35,70][this.i],hitDone:false,zone:Z,dmg:14,speed:1.2,alert:0,aggro:0,name:V8.nomeTerra(NOME,L.terra||(COPIA?'':'brejo')),baseName:NOME,boss:false,bossId:null,slamCool:1e9,slamT:0,grabT:0,retreatT:0,ring:null,kind:'vazio',zoneId:null,posture:T.po,eco:true,vz:this,brain:(e,dt)=>this.pensa(e,dt)};
      enemies.push(this.e);this.poe(0);if(this.capa)this.assenta();}
    tira(){if(!this.e)return;const i=enemies.indexOf(this.e);if(i>=0)enemies.splice(i,1);if(lockTarget===this.e)lockTarget=null;this.e=null;}
    assenta(){this.C.g.updateMatrixWorld(true);this.capa.solo=this.C.g.position.y-AN.Y;this.capa.poe(this.C);this.dorme=0;}

    /* ================= DECIDIR ================= quase nada: acha, vai, bate */
    acorda(alto){const e=this.e;if(!e||e.dead||this.est==='caca'||this.est==='cai')return;const d=this.est==='deita';this.est='caca';e.state='chase';e.alert=2;this.mede=sorte(.2,.8);if(d)this.toca('investe',1.95,.5);else if(!alto&&this.dist()>4.5)this.toca('ouve',.95,.3);this.som('gargarejo',{v:.5,rate:sorte(.75,.95),ref:4,prio:1});}
    gira(a,max,dt){this.yaw=volta(this.yaw+clamp(volta(a-this.yaw),-max*GR*dt,max*GR*dt));}
    vai(x,z,dt,modo,k){const dx=x-this.e.pos.x,dz=z-this.e.pos.z,q=Math.abs(volta(Math.atan2(dx,dz)-this.yaw));this.gira(Math.atan2(dx,dz),modo==='vem'?95:55,dt);this.segue(modo);const f=k*(1-.6*ss(.6,1.8,q));this.t+=dt*(f-1);this.leva(0,VEL[modo]*dt*f);}
    percebe(d){const a=Math.abs(this.ang());/* 7 m de vista turva; o ouvido vai até 14, e a lama conta tudo */if(player.dead||player.zone!==Z)return 0;if(d<1.3)return 2;return V8.furtivo.sente(this.e,d,a<1.15?7:0,1.6,2*(C0.agua(player.pos.x,player.pos.z)>.05?1.2:1),14);}
    escolhe(d){const w={},p=(n,k)=>{if(!(this.cd[n]>0))w[n]=k;};if(d<1.45){p('agarra',3);p('desce',2.4);}else if(d<1.75)p('desce',2);if(d>1.9&&d<3.1)p('investe',1.6);if(d>1.6&&d<2.6)p('cospe',1.1);let s=0;for(const n in w)s+=w[n];let q=Math.random()*s;for(const n in w)if((q-=w[n])<=0)return n;return null;}
    ataca(n){this.cd[n]={agarra:3,desce:1.6,investe:6,cospe:8,tornozelo:9}[n];vez=sorte(.55,1.0);this.toca(n,0,.18);this.acordaBando();this.som(n==='cospe'?'tosse':'gargarejo',{v:.45,rate:n==='cospe'?.7:sorte(.8,1.05),ref:4,prio:1});}
    pensa(e,dt){if(!this.C||dt<=0||e.dead)return;const d=this.dist(),vivo=!player.dead&&player.zone===Z,cl=this.clip;e.hurtT=Math.max(0,e.hurtT-dt);this.t+=dt;this.bl=Math.max(0,this.bl-dt);if(this.chama&&(this.chama-=dt)<=0){this.chama=0;if(vivo)this.acorda(1);}for(const n in this.cd)this.cd[n]-=dt;
      if((this.fala-=dt)<0){this.fala=sorte(6,16);if(d<22&&!cl)this.som(Math.random()<.6?'gargarejo':'bolhas',{v:.22,rate:sorte(.65,.85),ref:4});}
      const eu=H(player.pos.x-C0.X,player.pos.z-C0.Z),/* longe do lugar dele só briga com quem está perto; para voltar a brigar é preciso chegar mais perto do que para desistir, senão ele acorda e desiste no mesmo ponto */redea=eu>TERR*2.4?4:eu>TERR?10:1e9;
      if(this.est==='deita'){this.t=Math.min(this.t,.02);if(vivo&&d<1.35&&d>.35&&Math.abs(this.ang())<1.2){this.est='caca';e.state='chase';e.alert=2;this.ataca('tornozelo');}else if(vivo&&(d<1.0||this.percebe(d)&&L.L.some(o=>o!==this&&o.est==='caca'&&o.e)&&d<5))this.acorda(1);}
      else if(this.est==='vaga'){e.state='patrol';const q=vivo&&d<redea*.6?this.percebe(d):0;if(q)this.acorda(q>1);
        else if(this.alvo){if(H(this.alvo.x-e.pos.x,this.alvo.z-e.pos.z)<.4){this.alvo=null;this.espera=sorte(7,18);this.segue('parado',.6);}else this.vai(this.alvo.x,this.alvo.z,dt,'andar',1);}
        else if((this.espera-=dt)<0){const a=sorte(0,6.3),r=sorte(.8,2.8);this.alvo={x:this.home.x+Math.cos(a)*r,z:this.home.z+Math.sin(a)*r};}else if(this.clip)this.segue('parado',.5);}
      else if(this.est==='caca'){if(!vivo||d>redea){if(!cl){this.est='vaga';this.alvo={...this.home};e.state='patrol';}}
        else if(cl)this.golpe(cl,dt);
        else{const luz=(player.torchOn||player.weapon==='tochaArma')&&player.torch>0||V8.fogoDe&&V8.fogoDe(e.pos.x,e.pos.z,1);this.mede-=dt;
          if(luz&&d<4){/* só o fogo o segura: recua de frente, sem tirar o olho */this.gira(this.yaw+this.ang(),80,dt);this.segue('andar',.3);this.t-=dt*1.75;this.leva(0,-VEL.andar*.75*dt);if(d<1.1&&this.mede<0&&!(vez>0))this.ataca('desce');}
          else{const n=this.mede<0&&!(vez>0)&&Math.abs(this.ang())<.45?this.escolhe(d):null;if(n){this.ataca(n);this.mede=sorte(.3,1.1);}
            else if(d>1.25)this.vai(player.pos.x,player.pos.z,dt,'vem',this.T.vel*(d>4?1.45:1.1));else{this.gira(this.yaw+this.ang(),80,dt);this.segue('vem',.3);this.t-=dt*.62;/* balança no lugar */this.leva(0,VEL.vem*dt*.38*(d>1.0?1:0));}}}}
      if(this.clip&&this.t>=MOV[this.clip].dur-.02&&this.est!=='deita'){const n=this.clip;if(n==='joelhos'||n==='volta'){e.postureBroken=0;e.posture=this.T.po;}if(this.est==='cai')this.est='caca';if(n==='tornozelo')this.toca('investe',1.95,.55);else{this.troca(null,this.est==='caca'?'vem':'parado',0,.28);this.mede=sorte(.25,1.0);}}
      /* corpo contra corpo */if(vivo&&d<.66&&d>.001&&this.est!=='deita'&&this.est!=='cai'){const k=(.66-d)/d;player.pos.x+=(player.pos.x-e.pos.x)*k;player.pos.z+=(player.pos.z-e.pos.z)*k;}
      this.poe(dt);}
    golpe(cl,dt){if(this.t<(MIRA[cl]||0))this.gira(this.yaw+this.ang(),cl==='investe'?120:90,dt);const G=GOLPES[cl];if(!G)return;const[a,b,pct,tipo,o]=G;if(this.t<a||this.t>b+dt)return;
      if(!this.feito.ar){this.feito.ar=1;if(tipo==='arma')this.som('asas',{v:.3,rate:1.1,ref:4});if(tipo==='jorro'){this.som('golfada',{v:.6,rate:.9,ref:4});const m=this.boca();for(let i=0;i<4;i++)spawnBurst(m.x+Math.sin(this.yaw)*i*.45,m.y-.05*i,m.z+Math.cos(this.yaw)*i*.45,0x3a2f18,8);}}
      if(tipo==='arma'&&this.t>.93&&!this.feito.chao){this.feito.chao=1;const p=this.ferro(.62);C0.espirra(p.x,p.z,1.2);this.som('splash',{v:.55,rate:.8,ref:4});}
      if(this.bateu)return;this.poe(0);this.C.g.updateMatrixWorld(true);if(!this.pega(tipo)||player.rollT>0)return;this.bateu=1;this.fere(pct*this.T.dano,o,tipo);}
    boca(){return this.C.ponto('cabeca',[0,1.565,.115]).applyMatrix4(this.C.g.matrixWorld);}
    ferro(k){const o=this.C.def.espada[1];return this.C.ponto('espada',[o[0]-.064,o[1]-.064,k]).applyMatrix4(this.C.g.matrixWorld);}
    pega(tipo){const x=player.pos.x,z=player.pos.z,y0=chao(x,z),M=this.C.g.matrixWorld,no=(p,r)=>H(p.x-x,p.z-z)<r&&p.y>y0-.1&&p.y<y0+1.9,os=n=>this.C.pos[n].clone().applyMatrix4(M);
      if(tipo==='arma'){const g=[.2,.34,.48,.62].map(k=>this.ferro(k)),a=this.ponta||g;this.ponta=g;for(let k=1;k<=3;k++)for(let i=0;i<4;i++)if(no(a[i].clone().lerp(g[i],k/3),.42))return true;return false;}
      if(tipo==='maos')return no(os('maoE'),.50)||no(os('maoD'),.50);if(tipo==='garra')return no(os('garraE'),.46);if(tipo==='corpo')return no(os('peito'),.62)||no(os('maoE'),.45)||no(os('maoD'),.45);
      const m=this.boca(),d=H(m.x-x,m.z-z);return d<2.7&&Math.abs(volta(Math.atan2(x-m.x,z-m.z)-this.yaw))<.30;}
    fere(pct,o,tipo){const e=this.e,dx=player.pos.x-e.pos.x,dz=player.pos.z-e.pos.z,q=H(dx,dz)||1,frente=Math.abs(volta(Math.atan2(-dx,-dz)-player.yaw))<1.4;
      if(o.apara&&parryT>0&&frente){damagePlayer(1,{attackerName:NOME});this.som('metal',{v:.9,rate:1.0});this.quebra();return;}parryT=0;V8.danoDe&&V8.danoDe(e.pos.x,e.pos.z);let d=V8.vidaRef()*pct/100;
      if(player.blocking&&player.st>0&&frente){player.st-=player.maxSt*(o.joga?.26:o.prende?.22:.14);this.som(tipo==='arma'?'metal':'queda',{v:.7,rate:.8});hitStopT=Math.max(hitStopT,.03);if(player.st<=0){player.st=0;player.blocking=false;player.hurtT=.8;d*=.6;}else d*=tipo==='jorro'?.3:.18;emp={x:dx/q*(o.joga?2.6:1),z:dz/q*(o.joga?2.6:1),t:.3};const b=player.blocking;player.blocking=false;if(d>=1)damagePlayer(d,{trueDmg:true});player.blocking=b;return;}
      damagePlayer(d,{trueDmg:true});hitStopT=Math.max(hitStopT,.04);camShake=Math.max(camShake,.08+pct*.010);this.som(o.prende?'morde':'queda',{v:.6,rate:.85});
      /* a mão que fecha segura o passo; o cuspe suja a vista */if(o.prende){player.hurtT=Math.max(player.hurtT,o.prende);emp={x:-dx/q*.5,z:-dz/q*.5,t:.3};if(o.morde)this.infecta(o.morde);}else if(o.joga){player.hurtT=Math.max(player.hurtT,.7);emp={x:dx/q*5,z:dz/q*5,t:.3};}else if(o.cega)cego=o.cega;}

    /* dente de morto: a ferida pode infeccionar. Lavar antes (vinagre, aguardente) evita; pano-verde, cataplasma e benzedeira curam */
    infecta(k){L.mordidas=(L.mordidas||0)+1;if(player.dead||player.diseases.some(d=>d.id==='infeccao')||Math.random()>=k)return;const n=player.diseases.length;contractDisease('infeccao');if(player.diseases.length>n){L.infectou=(L.infectou||0)+1;setTimeout(()=>{if(!player.dead)flashPrompt('A mordida arde e já cheira mal. Lave ou trate a ferida.');},3200);}}
    /* ================= LEVAR GOLPE ================= */
    quebra(){const e=this.e;e.posture=this.T.po;e.postureBroken=2.9;this.toca('joelhos',.08,.10);this.som('queda',{v:.7,rate:.8});}
    leva_(dano,k){const e=this.e,cl=this.clip,arma=player.weapon,fogo=arma==='tochaArma'&&player.torch>0,novo=this.est!=='caca'&&this.est!=='cai';let d=Math.max(1,Math.round(dano*(novo?1.5:1)*(fogo?1.5:1)));if(fogo)this.fogo=1;
      const osso=this.i===1;this.som(osso?'galho':this.i===2?'metal':'rasga',{v:.55,rate:osso?.9:.8});
      /* cai de costas e levanta uma vez. Fogo, golpe pesado ou golpe no chão acabam de vez *//* o jogo soma bônus ao dano por conta própria: mede primeiro, com vida de sobra, e só então decide */{const h=e.hp;e.hp=h+1e5;_de(e,d,0);d=h+1e5-e.hp;e.hp=h;}if(e.hp-d<=0&&!this.caiu&&!this.fogo&&!(player.atkHeavy&&osso)){this.caiu=1;e.hp=Math.round(this.T.hp*.35);this.est='cai';e.postureBroken=0;this.toca('volta',.08,.08);this.acordaBando();return;}
      if(this.est==='cai'&&this.t<4.6)d=Math.round(d*1.4);if(e.hp-d<=0){e.hp=1;_de(e,99,0);if(!e.dead)e.dead=true;this.morre();return;}e.hp-=d;if(this.est==='cai')return;if(novo){this.acorda(1);this.acordaBando();}
      if(e.postureBroken>0&&cl!=='joelhos'){this.quebra();return;}if(cl==='joelhos')return;
      if(player.atkHeavy||d>=e.maxHp*.22&&!GOLPES[cl]||osso&&d>14)this.toca('dano',.18,.06);}
    /* não chama ninguém; é o barulho que atrai */
    acordaBando(){for(const o of L.L)if(o!==this&&o.e&&!o.e.dead&&(o.est==='vaga'||o.est==='deita')&&H(o.e.pos.x-this.e.pos.x,o.e.pos.z-this.e.pos.z)<14)o.chama=o.chama||sorte(.3,1.5);}
    morre(){const e=this.e,ch=this.est==='cai'&&this.t>.5&&this.t<4.8;L.mortos|=1<<this.i;this.est='morre';this.mT=0;this.chao=ch;e.state='idle';if(ch){this.t=clamp(this.t,1.0,2.7);}else this.toca('morte',.08,.08);if(lockTarget===e)lockTarget=null;this.som('gargarejo',{v:.6,rate:.6,ref:5});saveGame();}
    /* depois de morto: tomba, e o charco leva */
    acaba(dt){this.mT+=dt;if(this.mT>13){return;}this.bl=Math.max(0,this.bl-dt);this.t=this.chao?Math.min(2.7,this.t+dt):Math.min(MOV.morte.dur-.01,this.t+dt);const raso=C0.agua(this.e.pos.x,this.e.pos.z)>.04;this.some=ss(3,12,this.mT)*(raso?.80:.18);this.poe(dt);if(raso&&this.mT>2.5&&this.mT<11&&Math.random()<dt*3){const p=this.C.pos.peito.clone().applyMatrix4(this.C.g.matrixWorld);C0.onda(p.x+sorte(-.3,.3),p.z+sorte(-.3,.3),.3);if(Math.random()<.3)this.som('bolhas',{v:.25,rate:.9,ref:3});}}
    quadro(dt){const d=camera.position.distanceTo(this.C.g.position),l=d>(this.perto?23:21)?0:1;if(l!==(this.perto?1:0)||this.perto===undefined){this.perto=!!l;this.C.detalhe(l?0:1);}
      if(!this.capa||!this.C.g.visible)return;if(d>26||this.est==='morre'&&this.mT>10){this.dorme=1;return;}if(this.dorme){this.assenta();return;}this.C.g.updateMatrixWorld(true);this.capa.solo=this.C.g.position.y-AN.Y;this.capa.anda(this.C,dt);}
  }
  const _de=COPIA?COPIA.de:damageEnemy;if(!COPIA)damageEnemy=function(e,dano,k){if(!e.vz||e.vz.e!==e)return _de(e,dano,k);if(!e.dead)e.vz.leva_(dano,k);};

  /* ================= MONTAR ================= vem quando alguém chega a 150 m; some a 240 */
  const bytes=t=>{const s=atob(t),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u;};
  raiz=new THREE.Group();raiz.userData.keep=true;raiz.visible=false;scene.add(raiz);
  const monta=()=>{if(fase)return L.pronta;fase=1;const t0=performance.now();return L.pronta=(async()=>{const[P,Q]=await Promise.all([__pacote('vazios'),__pacote('cavaleiro')]),TL=new THREE.TextureLoader(),tx=async(u,cor,rep=1)=>{const x=await V8.umaSo(u,cor,rep);if(rep)x.wrapS=x.wrapT=THREE.RepeatWrapping;x.anisotropy=4;x.colorSpace=cor?THREE.SRGBColorSpace:THREE.NoColorSpace;return x;},par=(D,n,c=1)=>Promise.all([tx(D[n+'-c'],c),tx(D[n+'-n'],0)]);
      const[aco,sarja,elos,couro,feltro,canhamo,linho,espinha,viga,gente]=await Promise.all([par(Q,'aco',0),par(Q,'sarja'),par(Q,'elos',0),par(Q,'couro'),par(P,'feltro'),par(P,'canhamo'),par(P,'linho'),par(P,'espinha'),par(P,'viga'),tx(P.gente,1,0)]);
      const TX={aco,sarja,elos,gente};for(const[n,t]of Object.entries({couro,feltro,canhamo,linho,espinha,viga})){TX[n+'-c']=t[0];TX[n+'-n']=t[1];}if(!COPIA)CASA.monta(raiz,TX);const M=W.materias(TX);
      for(let i=0;i<3;i++){const partes=await V8.gundar.desempacota(bytes(P['corpo-'+i])),E=new Int16Array(await new Response(new Blob([bytes(P['borda-'+i])]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()),n=E.length/3,z=new Vazio(i),C=z.C=new W.Corpo(W.OSSOS);
        for(const s of'ED'){C.polos['braco'+s]=V(0,0,-1);C.polos['coxa'+s]=V(0,0,1);}C.veste(partes,M);/* peça miúda não faz sombra que se veja; cada uma custaria um desenho por luz */C.sombra.forEach((h,j)=>{if(/dente|olho|alga|fio|corda|faixa|carne|madeira|couro|bota/.test(C.longe[j].name))C.g.remove(h);});let v=0;const k_={0:0,1:0},G=[C.malhas,C.longe];for(const q of partes){const m=q.P.length/3,a=new Float32Array(m*4);for(let k=0;k<m;k++,v++)for(let c=0;c<3;c++)a[k*4+c]=E[c*n+v]/32767;G[q.l][k_[q.l]++].geometry.setAttribute('aE',new THREE.BufferAttribute(a,4));}
        if(i===2)C.alto=1;C.raiz=V(0,.96,0);C.g.scale.setScalar(ESCALA);C.g.traverse(o=>{o.userData.keep=true;});raiz.add(C.g);
        /* a capa do Soldado, no referencial do charco: longe da origem do mapa a conta em metros perderia precisão */if(i===2){const q=z.capa=new K.Capa(TX,{NX:13,NY:15,alt:.95,larg:.70,topo:.46,tras:.75,nome:'vzc',tinta:[1,.64,.44],ganho:.17,ba:.52,furos:[[.17,.80,.018],[-.20,.70,.022]]}),ti=new THREE.Matrix4();q.folga=.012;q.voltas=5;q.quadro=c=>ti.makeTranslation(-AN.X,-AN.Y,-AN.Z).multiply(c.g.matrixWorld);q.m.position.set(AN.X,AN.Y,AN.Z);q.m.userData.keep=true;raiz.add(q.m);}
        L.L.push(z);await new Promise(r=>setTimeout(r));}
      for(const z of L.L)z.nasce();if(COPIA)V8.tinge(L,raiz);try{await renderer.compileAsync(raiz,camera,scene);}catch(x){}L.ms=performance.now()-t0|0;L.ok=1;})().catch(x=>{console.error('Vazios',x);L.erro=String(x&&x.stack||x);});};

  /* ================= TEMPO ================= */
  const suja=dt=>{if(cego<=0&&!veu)return;if(!veu){veu=document.createElement('div');veu.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:4;background:radial-gradient(38% 46% at 24% 34%,rgba(38,30,14,.97) 30%,transparent 72%),radial-gradient(30% 36% at 72% 62%,rgba(32,26,12,.96) 34%,transparent 74%),radial-gradient(24% 26% at 60% 18%,rgba(44,35,16,.94) 28%,transparent 76%),radial-gradient(20% 24% at 38% 84%,rgba(30,24,11,.95) 30%,transparent 74%)';document.body.appendChild(veu);}cego=Math.max(0,cego-dt);veu.style.opacity=ss(0,1.6,cego)*.92;if(cego<=0){veu.remove();veu=null;}};
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);tique(dt);};L.tique=tique;let fora=1;
  function tique(dt){const D=longe=player.zone!==Z?1e9:H(player.pos.x-C0.X,player.pos.z-C0.Z);if(!fase){if(D<150)monta();return;}if(dt>0)suja(Math.min(dt,.05));if(!L.ok)return;raiz.visible=D<240;if(D>=240){if(!fora){fora=1;for(const z of L.L)z.tira();}return;}if(fora){fora=0;for(const z of L.L)z.nasce();}
    if(dt<=0)return;dt=Math.min(dt,.05);vj=mix(vj,Math.min(9,H(player.pos.x-px,player.pos.z-pz)/dt),Math.min(1,dt*6));px=player.pos.x;pz=player.pos.z;vez-=dt;
    if(!C0.seco&&vj>.8&&Math.random()<dt*vj*1.2)C0.onda(px,pz,clamp(vj*.12,.15,.7));
    if(emp){player.pos.x+=emp.x*dt;player.pos.z+=emp.z*dt;emp.x*=1-dt*4;emp.z*=1-dt*4;collide(player.pos,.55,Z);if((emp.t-=dt)<=0)emp=null;}
    for(const z of L.L){if(!z.e)continue;/* outro sistema refez a lista de inimigos */if(!z.e.dead&&!enemies.includes(z.e))enemies.push(z.e);if(z.e.dead){if(z.est!=='morre')z.morre();z.acaba(dt);if(z.mT>13)z.C.g.visible=z.some<.5;if(z.capa)z.capa.m.visible=z.mT<11;}z.quadro(dt);}}

  /* ================= O QUE FICA ================= */
  const ACHAC=['Uma tira de pano, dobrada muitas vezes, sem nada dentro.','Um botão de osso, liso de tanto uso.','No cinto, uma bainha vazia. O couro já não dobra.'],ACHA=['Um cordão com metade de uma moeda. A outra metade ficou com alguém.','Entre as costelas, uma fivela de criança, bem amarrada.','No forro do gibão, um nome bordado: Osvin. A linha ainda é azul.'];
  const itA=addInteract(Z,C0.X,C0.Z,40,COPIA?'Revistar o morto':'Apalpar o lodo',()=>{const z=perto();if(!z)return;L.revistados|=1<<z.i;const n=1+(Math.random()*4|0);player.coins+=n;showDialogue(COPIA?'No que sobrou da roupa':'No lodo',(COPIA?ACHAC:ACHA)[z.i]+' '+(n+' Lume, quase apagado de tanto tempo.'));saveGame();},{cond:()=>!!perto()});
  const perto=()=>L.L.find(z=>z.est==='morre'&&z.e&&z.mT>4&&!(L.revistados>>z.i&1)&&H(player.pos.x-z.e.pos.x,player.pos.z-z.e.pos.z)<2.2);

  /* ================= EMPRESTAR ================= o território põe a cópia em qualquer terra; F anda, o bando vai atrás */
  L.leva=(F,faltam=0)=>{if(!COPIA||L.levado||fase&&!L.ok||L.erro)return false;L.levado=1;for(const z of L.L)z.tira();AN.X=F.X;AN.Z=F.Z;AN.Y=chao(F.X,F.Z);C0={get X(){return F.X;},get Z(){return F.Z;},AG:AN.Y,seco:1,agua:()=>0,espirra:()=>false,onda(){}};for(const z of L.L)if(z.capa)z.capa.m.position.set(AN.X,AN.Y,AN.Z);L.mortos=faltam;L.revistados=0;fora=1;itA.x=F.X;itA.z=F.Z;if(!fase)monta();return L;};
  L.devolve=()=>{if(!COPIA||!L.levado)return;L.levado=0;for(const z of L.L){z.tira();if(z.C)z.C.g.visible=false;if(z.capa)z.capa.m.visible=false;}raiz.visible=false;C0=V8.nenhures();fora=1;cego=0;itA.x=itA.z=1e8;};

  /* ================= GUARDAR ================= */
  const _se=V8.saveExtra;if(!COPIA)V8.saveExtra=()=>({..._se(),vazios:{mortos:L.mortos,revistados:L.revistados}});
  const _ax=V8.applyExtra;if(!COPIA)V8.applyExtra=d=>{_ax(d);const q=d&&d.vazios||{};L.mortos=+q.mortos||0;L.revistados=+q.revistados||0;cego=0;if(L.ok)for(const z of L.L)z.nasce();};
  /* para os testes */Object.assign(L,{monta,golpes:GOLPES,quem:()=>player,bate:(i,d,k=0)=>damageEnemy(L.L[i].e,d,k),apara:t=>{parryT=t;},cego:()=>cego,chao});
  return L;
});
