/* ---------- ESCUDEIRO E LANCEIRO: POSTO, FORMAÇÃO E FIM ----------
   Ficha em docs/INIMIGOS-COMBATE.md, seção 4. Corpos e movimentos saem da prévia aprovada (88y6); o lugar, de 16q e 88y7.
   Dois homens, uma parede. Guardam a estrada e não atacam quem passa. Na luta o escudo fecha a frente e a lança passa por cima do ombro;
   o lanceiro nunca passa do escudo. O ponto fraco é o lado: a parede vira devagar. */
V8.molde('guardas',COPIA=>{
  const G=V8.guarda,K=V8.cavaleiro,CASA=V8.posto,{V,eul,mix,clamp,ss,soma,respira}=K,{ESCALAS,MOV,pose,poseD,prende,CAI,GE,GL,LUGAR}=G,H=Math.hypot,PI=Math.PI,Z='vila',GR=PI/180,RG=V8.REGUA;
  const volta=a=>((a+PI)%(2*PI)+2*PI)%(2*PI)-PI,sorte=(a,b)=>a+(b-a)*Math.random(),chao=(x,z)=>groundH(x,z),TERR=26;let P0=COPIA?V8.nenhures():CASA;
  const TIPO=[{n:'Escudeiro',hp:120,po:70,souls:95,G:GE,casa:[-.75,.1],fogo:[-2.55,.05,-2.2]},{n:'Lanceiro',hp:95,po:40,souls:80,G:GL,casa:[.85,-.15],fogo:[-3.0,.75,-2.9]}];
  const RONDA=[[-.6,-9],[.6,8]];
  const L=(COPIA?{}:V8).guardas={L:[],ok:0,ms:0,mortos:0,revistados:0,pago:0,cedeu:0};

  /* ================= GOLPES ================= [quem]: movimento: de, até (s); dano em % da vida; o que toca; efeito */
  const GOLPES=[{empurrao:[[.50,.67,8,'escudo',{joga:1}]],curta:[[.50,.68,13,'espada',{apara:1}]],dupla:[[.50,.67,8,'escudo',{joga:.5}]]},
    {estocada:[[.60,.79,17,'lanca',{apara:1}]],dupla:[[1.72,1.91,17,'lanca',{}]],postura:[[1.10,1.27,10,'lanca',{}],[1.95,2.12,10,'lanca',{}]]}];
  const MIRA=[{empurrao:.44,curta:.44,estocada:.50,dupla:.44},{estocada:.52,postura:2.0}];
  const RET=['bacia','peE','peD','maoD','maoE'],anda=(p,x,z)=>{const q={...p};for(const c of RET){const a=p[c].slice();a[0]+=x;a[2]+=z;q[c]=a;}return q;};
  const mistura=(a,b,k)=>{const q={};for(const c in b)q[c]=a[c]?b[c].map((v,i)=>mix(a[c][i],v,k)):b[c];return q;};
  /* passo em guarda, para qualquer lado: a passada é a velocidade vezes o tempo de apoio, então o pé no chão não escorrega */
  const T_=.72,AP=.66,V1=1.25;
  let raiz=null,fase=0,vez=0,emp=null,abre=0,rota=0,espera=20,avisou=0;

  class Guarda{
    constructor(i){this.i=i;this.T=TIPO[i];this.S=ESCALAS[i]*RG;this.cd={};}
    get outro(){return L.L[1-this.i];}
    get vivo(){return!!this.e&&!this.e.dead;}
    som(n,o){V8.som(n,this.e?this.e.pos.x:this.x,this.e?this.e.pos.z:this.z,o);}
    dist(){return H(player.pos.x-this.e.pos.x,player.pos.z-this.e.pos.z)/RG;}
    ang(){return volta(Math.atan2(player.pos.x-this.e.pos.x,player.pos.z-this.e.pos.z)-this.yaw);}
    passo(){const p=respira(this.T.G,this.t),sx=this.gx/this.S*T_,sz=this.gz/this.S*T_,k=Math.min(1,H(sx,sz)/.3+Math.abs(this.giro)*.6),f0=this.fase,pe=(q,fa)=>{const u=f0+fa,r=u-Math.floor(u);let o,h=0;if(r<AP)o=AP/2-r;else{const w=(r-AP)/(1-AP);o=mix(-AP/2,AP/2,ss(0,1,w));h=.05*Math.sin(PI*w)*k;}return[q[0]+sx*o,h,q[2]*(1-.2*k)+sz*o,q[3],h*80];};
      p.peE=pe(p.peE,0);p.peD=pe(p.peD,.5);const c=Math.cos(f0*2*PI-AP*PI);p.bacia=soma(p.bacia,[.016*c*k,-.010*k*Math.cos(f0*4*PI),0]);p.peito=soma(p.peito,[0,1.4*c*k,0]);return p;}
    posa(){let p;if(this.clip)p=pose(this.clip,this.i,Math.min(this.t,MOV[this.clip].dur));else if(this.modo==='guarda')p=this.passo();else if(this.modo==='ronda')p=anda(pose('ronda',this.i,this.t),0,-V1/this.S*this.t);else p=pose('parado',this.i,this.t%MOV.parado.dur);
      if(this.bl>0&&this.ant)p=mistura(this.ant,p,ss(0,1,1-this.bl/this.bd));return p;}
    leva(x,z){const s=Math.sin(this.yaw),c=Math.cos(this.yaw);this.x+=(x*c+z*s)*this.S;this.z+=(-x*s+z*c)*this.S;}
    /* troca de movimento sem salto: a raiz vai para baixo da bacia e a pose velha se desfaz na nova */
    troca(clip,modo,t,bd){const a=this.p;this.clip=clip;if(modo)this.modo=modo;this.t=this.t2=t;this.bl=0;this.solto={};const n=this.posa();if(a){const dx=a.bacia[0]-n.bacia[0],dz=a.bacia[2]-n.bacia[2];this.leva(dx,dz);this.ant=anda(a,-dx,-dz);this.bl=this.bd=bd;}this.bateu={};this.feito={};this.ponta=null;}
    toca(n,t=0,bd=.15){this.troca(n,null,t,bd);}
    segue(m,bd=.3){if(this.clip||this.modo!==m)this.troca(null,m,m==='parado'?sorte(0,9):0,bd);}
    solta(p){const o=MOV[this.clip],S=o&&o.solta&&o.solta[this.i];if(!S)return;const C=this.C;
      for(const[n,t0]of Object.entries(S)){if(this.t<t0)continue;if(!this.solto[n]){C.livre={};poseD(C,pose(this.clip,this.i,t0));C.aplica();this.solto[n]={p:C.pos[n].clone(),q:C.rot[n].clone()};}}
      if(!Object.keys(this.solto).length)return;C.livre={};poseD(C,p);
      for(const n in this.solto){const s=this.solto[n],[c0,h,qf,dv]=CAI[n],u=this.t2-S[n],rel=V(...c0),ini=s.p.clone().add(rel.clone().applyQuaternion(s.q)),tq=Math.sqrt(Math.max(.02,2*(ini.y-h)/9.8)),k=clamp(u/tq,0,1),qm=clamp((u-tq)/.24,0,1),R=s.q.clone().slerp(qf(C),ss(0,1,k)),cm=ini.clone();cm.y=u<tq?Math.max(h,ini.y-4.9*u*u):h+.05*Math.sin(PI*qm)*(1-qm);
        if(u>=tq&&!this.feito['cai'+n]){this.feito['cai'+n]=1;this.som(n==='escudo'?'tabua':'metal',{v:.6,rate:n==='chapeu'?1.2:.8});}
        let e=k+.35*ss(0,1,qm);if(n==='chapeu'){const v=clamp((u-tq)/1.1,0,1),w=(1-v)*(1-v)*.22*(u>tq?1:0);R.premultiply(eul(0,2.2*ss(0,1,v),0));R.multiply(eul(w*Math.sin(u*17),0,w*Math.cos(u*17)));e+=v;}cm.x+=dv[0]*e;cm.z+=dv[1]*e;C.livre[n]=cm.sub(rel.applyQuaternion(R));C.gira(n,R);}}
    poe(){const C=this.C,e=this.e,p=this.p=this.posa(),b=p.bacia,s=Math.sin(this.yaw),c=Math.cos(this.yaw),q=this.S;e.pos.set(this.x+(b[0]*c+b[2]*s)*q,0,this.z+(-b[0]*s+b[2]*c)*q);
      if(!e.dead){const x=e.pos.x,z=e.pos.z;collide(e.pos,.38*RG,Z);this.x+=e.pos.x-x;this.z+=e.pos.z-z;}
      e.yaw=this.yaw;C.g.position.set(this.x,mix(chao(this.x,this.z),chao(e.pos.x,e.pos.z),.5),this.z);C.g.rotation.y=this.yaw;C.livre={};poseD(C,p);this.solta(p);prende(C);C.aplica();}
    casa(){const a=P0.mundo(...this.T.casa);return dayCycle.isNight?(({x,z})=>({x,z,yaw:P0.yaw+this.T.fogo[2]*.55}))(P0.mundo(this.T.fogo[0]+(this.i?.0:.55),this.T.fogo[1]+.35)):{...a,yaw:P0.yaw};}
    nasce(){this.tira();const T=this.T,morto=L.mortos>>this.i&1,h=this.casa();Object.assign(this,{x:h.x,z:h.z,yaw:h.yaw,modo:'parado',clip:null,t:this.i*2.3,t2:0,ant:null,bl:0,bd:.2,p:null,fase:0,gx:0,gz:0,giro:0,solto:{},bateu:{},feito:{},ponta:null,mede:1,sent:1,mT:0,calmo:9,alvo:null,troco:0,cedeT:0});
      this.C.g.visible=!morto;if(morto){this.est='ausente';return;}this.est='posto';
      this.e={k:{g:this.C.g},pos:new THREE.Vector3(h.x,0,h.z),home:new THREE.Vector3(h.x,0,h.z),yaw:h.yaw,hp:T.hp,maxHp:T.hp,state:'patrol',atkT:0,cool:0,hurtT:0,walkPh:0,dead:false,souls:T.souls,hitDone:false,zone:Z,dmg:14,speed:1.3,alert:0,aggro:0,name:V8.nomeTerra(T.n,L.terra,L.posto),baseName:T.n,boss:false,bossId:null,slamCool:1e9,slamT:0,grabT:0,retreatT:0,ring:null,kind:'guarda',zoneId:null,posture:T.po,eco:true,gd:this,brain:(e,dt)=>this.pensa(e,dt)};
      enemies.push(this.e);this.poe();}
    tira(){if(!this.e)return;const i=enemies.indexOf(this.e);if(i>=0)enemies.splice(i,1);if(lockTarget===this.e)lockTarget=null;this.e=null;}

    /* ================= ANDAR ================= */
    gira(a,max,dt){const d=clamp(volta(a-this.yaw),-max*GR*dt,max*GR*dt);this.yaw=volta(this.yaw+d);this.giro=dt>0?d/dt:0;return Math.abs(volta(a-this.yaw));}
    /* velocidade no referencial do corpo, com arranque e freio */
    move(vx,vz,dt){this.segue('guarda',.25);const k=Math.min(1,dt*6);this.gx+=(vx-this.gx)*k;this.gz+=(vz-this.gz)*k;const v=H(this.gx,this.gz);if(v>.04||Math.abs(this.giro)>.25)this.fase+=dt/T_*Math.min(1.25,.75+v*.35);this.leva(this.gx*dt/this.S*Math.min(1.25,.75+v*.35),this.gz*dt/this.S*Math.min(1.25,.75+v*.35));}
    vai(x,z,dt){const dx=x-this.e.pos.x,dz=z-this.e.pos.z,d=H(dx,dz);if(d<.30)return true;const q=this.gira(Math.atan2(dx,dz),q0(d),dt);if(q>1.0){this.move(0,0,dt);return false;}this.segue('ronda',.35);const k=Math.min(1,.45+d*.6);this.t-=dt*(1-k);this.leva(0,V1/this.S*k*dt);return false;}

    /* ================= DECIDIR ================= */
    livre(){return this.vivo&&!this.clip&&this.est==='luta';}
    /* lugar do lanceiro: atrás do escudo; longe de quem ataca, os dois se abrem em arco */
    vaga(){const E=L.L[0],a=ss(0,1,abre),x=mix(LUGAR[1][0],1.75,a),z=mix(LUGAR[1][1],-.62,a),s=Math.sin(E.yaw),c=Math.cos(E.yaw);return{x:E.x+(x*c+z*s),z:E.z+(-x*s+z*c)};}
    fechada(){const E=L.L[0],l=L.L[1];if(!E.vivo||!l.livre()||abre>.12)return false;const v=l.vaga();return H(v.x-l.x,v.z-l.z)<.38&&Math.abs(volta(E.yaw-l.yaw))<.30;}
    pensa(e,dt){if(!this.C||dt<=0||e.dead)return;dt=Math.min(dt,.05);const d=this.dist(),vivo=!player.dead&&player.zone===Z,cl=this.clip,eu=H(player.pos.x-P0.X,player.pos.z-P0.Z);e.hurtT=Math.max(0,e.hurtT-dt);this.t+=dt;this.t2=this.t;this.bl=Math.max(0,this.bl-dt);this.calmo+=dt;for(const n in this.cd)this.cd[n]-=dt;this.giro=0;if(this.calmo>2)e.posture=Math.min(this.T.po,(e.posture??this.T.po)+8*dt);
      if(cl&&this.t>=MOV[cl].dur-.02){if(cl==='postura'||cl==='queda'){if(!this.i){e.postureBroken=0;e.posture=this.T.po;}}this.gx=this.gz=0;this.troca(null,this.est==='luta'||this.est==='cede'?'guarda':'parado',0,.2);this.mede=sorte(.35,1.1);}
      else if(cl)this.golpe(cl,dt);
      else if(this.est==='posto')this.vigia(e,dt,d,vivo);
      else if(this.est==='volta'){e.state='patrol';const h=this.casa();if(this.vai(h.x,h.z,dt)){this.est='posto';this.alvo=null;}}
      else if(this.est==='cede'){/* sozinho e ferido: recua de frente, ponta baixa, e não ataca mais */e.state='patrol';this.cedeT+=dt;this.gira(this.yaw+this.ang(),80,dt);if(this.cedeT<7&&d<7)this.move(0,-.8,dt);else{this.est='volta';}}
      else if(!vivo||eu>TERR+4){this.est='volta';if(!avisou&&vivo){avisou=1;flashPrompt('Eles não largam o posto.');}}
      else{e.state='chase';if(this.i)this.lanca(d,dt);else this.escuda(d,dt);}
      if(vivo&&d<.70&&d>.001){const k=(.70-d)/d;player.pos.x+=(player.pos.x-e.pos.x)*k;player.pos.z+=(player.pos.z-e.pos.z)*k;}
      this.poe();}
    vigia(e,dt,d,vivo){e.state='patrol';const h=this.casa(),a=this.alvo||h;if(H(a.x-e.pos.x,a.z-e.pos.z)>(this.modo==='parado'?.7:.30))this.vai(a.x,a.z,dt);
      else{const yaw=this.alvo?P0.yaw:h.yaw,q=Math.abs(volta(yaw-this.yaw));if(q>.10&&(this.modo!=='parado'||q>.5)){this.gira(yaw,80,dt);this.move(0,0,dt);}else this.segue('parado',.45);}
      /* ferro riscando o ar perto deles é desafio */if(vivo&&d<3.2&&player.atkT>0&&Math.abs(volta(Math.atan2(e.pos.x-player.pos.x,e.pos.z-player.pos.z)-player.yaw))<.9)ofende();}
    /* o escudo manda na formação: avança devagar, vira devagar */
    escuda(d,dt){const l=this.outro,par=l.vivo&&l.est==='luta',a=this.ang();this.gira(this.yaw+a,par&&abre<.5?68:112,dt);this.mede-=dt;
      if(this.mede<0&&vez<=0&&Math.abs(a)<.42){const w={},p=(n,k)=>{if(!(this.cd[n]>0))w[n]=k;},j=this.fechada();if(d<1.5)p('empurrao',d<1.2?4:1.6);if(d<1.75)p('curta',2.2);if(j&&d>1.0&&d<1.55)p('estocada',3.2);if(j&&d>1.0&&d<1.7)p('dupla',player.blocking?3.6:2);
        const n=sorteia(w);if(n){this.cd[n]={empurrao:2.6,curta:1.6,estocada:2.2,dupla:6}[n];vez=sorte(.5,1.0)+(n==='dupla'?1:0);this.toca(n);if(j)l.toca(n);if(Math.random()<.6)this.som('folego',{v:.28,rate:.95,ref:4});return;}this.mede=.12;}
      if(Math.random()<dt*.3)this.sent=-this.sent;const v=l.vivo?l.vaga():null,atras=par&&!l.clip&&v&&H(v.x-l.x,v.z-l.z)>.9;
      this.move(d<2.6?this.sent*.28:0,d>1.5?(atras?.35:d>6?1.45:par?.9:1.2):d<.95?-.55:0,dt);}
    lanca(d,dt){const E=this.outro,a=this.ang(),par=E.vivo&&E.est==='luta';this.mede-=dt;
      /* fora da vaga, ou sem escudo na frente, golpeia por conta própria se a distância serve */
      const so=!par||E.clip==='queda'||abre>.6;if(so&&this.mede<0&&vez<=0&&Math.abs(a)<.30&&d>1.35&&d<2.5&&!(this.cd.estocada>0)){this.cd.estocada=1.9;vez=sorte(.5,.9);this.toca('estocada');return;}
      if(par){const v=this.vaga(),dx=v.x-this.x,dz=v.z-this.z,s=Math.sin(this.yaw),c=Math.cos(this.yaw);this.gira(mix(0,volta(this.yaw+a-E.yaw),ss(.3,.9,abre))+E.yaw,150,dt);let lx=(dx*c-dz*s)*3,lz=(dx*s+dz*c)*3;const n=H(lx,lz),m=n>1.7?1.7/n:1;this.move(lx*m,lz*m,dt);return;}
      /* sozinho, vive da distância */this.gira(this.yaw+a,120,dt);if(Math.random()<dt*.4)this.sent=-this.sent;this.move(d<3.2?this.sent*.45:0,d<1.8?-1.0:d>2.3?(d>6?1.45:1.15):0,dt);}
    golpe(cl,dt){const m=MIRA[this.i][cl];if(m&&this.t<m){const l=this.i&&this.outro.vivo&&this.outro.clip===cl;/* a haste passa pelo lado do escudo: a dupla põe o alvo na linha dela */const par=!this.i&&(cl==='estocada'||cl==='dupla')&&this.outro.clip===cl;this.gira(l?this.outro.yaw-.06:this.yaw+this.ang()-(par?.16:0),this.i&&!l?100:62,dt);}
      const W=GOLPES[this.i][cl];if(!W||this.est!=='luta')return;const k=W.findIndex(([a,b])=>this.t>=a&&this.t<=b+dt);if(k<0){this.ponta=null;return;}const[,,pct,tipo,o]=W[k];if(!this.feito[k]){this.feito[k]=1;this.som('asas',{v:.32,rate:tipo==='escudo'?.9:1.4,ref:4});}
      if(this.bateu[k])return;this.poe();this.C.g.updateMatrixWorld(true);if(!this.pega(tipo)||player.rollT>0)return;this.bateu[k]=1;this.fere(pct,o,tipo);}
    ferro(z){return this.C.pos.espada.clone().add(V(-.064,-.064,z).applyQuaternion(this.C.rot.espada)).applyMatrix4(this.C.g.matrixWorld);}
    pega(tipo){const x=player.pos.x,z=player.pos.z,y0=chao(x,z),no=(p,r)=>H(p.x-x,p.z-z)<r&&p.y>y0+.05&&p.y<y0+1.9;if(tipo==='escudo')return no(this.C.pos.maoE.clone().applyMatrix4(this.C.g.matrixWorld),.80);
      const g=(tipo==='lanca'?[1.45,1.65,1.85,2.03]:[.18,.32,.46,.60]).map(k=>this.ferro(k)),a=this.ponta||g;this.ponta=g;for(let k=1;k<=3;k++)for(let i=0;i<4;i++)if(no(a[i].clone().lerp(g[i],k/3),.40))return true;return false;}
    fere(pct,o,tipo){const e=this.e,dx=player.pos.x-e.pos.x,dz=player.pos.z-e.pos.z,q=H(dx,dz)||1,frente=Math.abs(volta(Math.atan2(-dx,-dz)-player.yaw))<1.4;
      if(o.apara&&parryT>0&&frente){damagePlayer(1,{attackerName:this.T.n});this.som('metal',{v:1,rate:1.1});if(this.i)this.toca('dano',.60,.07);else this.quebra();return;}
      parryT=0;V8.danoDe&&V8.danoDe(e.pos.x,e.pos.z);let d=V8.vidaRef()*pct/100;
      if(player.blocking&&player.st>0&&frente){player.st-=player.maxSt*(o.joga?.26:.15);this.som(o.joga?'tabua':'metal',{v:.8,rate:.95});hitStopT=Math.max(hitStopT,.035);faisca(player.pos.x-dx/q*.5,1.25,player.pos.z-dz/q*.5,8);if(player.st<=0){player.st=0;player.blocking=false;player.hurtT=.8;d*=.6;}else d*=.18;joga(dx/q,dz/q,o.joga?2.4*o.joga:1);const b=player.blocking;player.blocking=false;if(d>=1)damagePlayer(d,{trueDmg:true});player.blocking=b;return;}
      damagePlayer(d,{trueDmg:true});hitStopT=Math.max(hitStopT,.045);camShake=Math.max(camShake,.10+pct*.010);this.som(tipo==='escudo'?'tabua':'morde',{v:.6,rate:.9});if(o.joga)player.hurtT=Math.max(player.hurtT,.65*o.joga);joga(dx/q,dz/q,o.joga?5*o.joga:1.6);}

    /* ================= LEVAR GOLPE ================= */
    quebra(){const e=this.e,l=this.outro;e.posture=this.T.po;if(this.i){e.postureBroken=1.4;this.toca('dano',.60,.07);return;}e.postureBroken=2.9;const j=this.fechada();this.toca('postura',.08,.08);this.som('metal',{v:.9,rate:.7});if(j)l.toca('postura',.08,.12);}
    leva_(dano){const e=this.e,l=this.outro,cl=this.clip,a=Math.abs(this.ang()),novo=this.est!=='luta',pes=player.atkHeavy;this.calmo=0;
      /* o escudo fecha a frente enquanto está no lugar */
      if(!this.i&&!novo&&a<.95&&(!cl||cl==='bloqueio'||cl==='estocada')&&!(e.postureBroken>0)){const dx=player.pos.x-e.pos.x,dz=player.pos.z-e.pos.z,q=H(dx,dz)||1;faisca(e.pos.x+dx/q*.5,1.2,e.pos.z+dz/q*.5,10);this.som('tabua',{v:.8,rate:1.05});this.som('metal',{v:.4,rate:.9});_de(e,Math.max(1,Math.round(dano*.10)),0);if(e.dead){this.morre();return;}e.hurtT=0;if(cl!=='estocada'){const j=this.fechada();this.toca('bloqueio',.47,.05);if(j)l.toca('bloqueio',.50,.10);}return;}
      if(novo&&this.est!=='cede')ofende();
      _de(e,Math.max(1,Math.round(dano*(a>2.1?1.2:1))),0);if(e.dead){this.morre();return;}this.som('metal',{v:.45,rate:this.i?1.1:.85});
      if(this.est==='cede'){this.est='luta';this.cedeT=0;}
      else if(!l.vivo&&e.hp<e.maxHp*.25&&!this.cedeT){this.cedeT=.01;L.cedeu=1;this.est='cede';e.postureBroken=0;this.troca(null,'guarda',0,.2);flashPrompt(this.i?'O lanceiro recua. «Chega. A estrada é sua.»':'O escudeiro recua atrás da tábua. «Chega. A estrada é sua.»');return;}
      if(e.postureBroken>0&&cl!=='postura'&&cl!=='queda'){this.quebra();return;}
      if(!this.i&&cl==='postura'){if(pes){const j=l.livre()||l.vivo&&l.clip==='postura';this.toca('queda',.08,.08);e.postureBroken=0;if(j)l.toca('queda',.08,.12);}return;}if(cl==='queda')return;
      if(pes||!cl&&dano>=e.maxHp*.12||this.i&&dano>=12)this.toca('dano',this.i?.60:.20,.07);}
    morre(){const e=this.e,l=this.outro;L.mortos|=1<<this.i;this.est='morre';this.mT=0;e.state='idle';const n=this.i?'morteL':'morteE';this.toca(n,.08,.08);if(l.vivo&&l.est==='luta'){l.toca(n,.08,.14);l.mede=1.2;}if(lockTarget===e)lockTarget=null;if(!COPIA)addKarma(-3,'Matou um guarda da estrada.');saveGame();}
    acaba(dt){this.mT+=dt;const f=MOV[this.clip].dur-.01;if(this.t2>f+1.6)return;this.t2+=dt;this.t=Math.min(f,this.t+dt);this.bl=Math.max(0,this.bl-dt);this.poe();if(this.t>(this.i?3.3:3.4)&&!this.feito.tomba){this.feito.tomba=1;this.som('queda',{v:.8,rate:.9});}}
    quadro(){const d=camera.position.distanceTo(this.C.g.position),l=d<(this.perto?21:19);if(l!==this.perto){this.perto=l;this.C.detalhe(l?0:1);}}
  }
  const q0=d=>d<1?150:95,sorteia=w=>{let s=0;for(const n in w)s+=w[n];let q=Math.random()*s;for(const n in w)if((q-=w[n])<=0)return n;return null;};
  const joga=(x,z,f)=>{emp={x:x*f,z:z*f,t:.3};},faisca=(x,y,z,n)=>spawnBurst(x,chao(x,z)+y,z,0xffd9a0,n);
  const ofende=()=>{let n=0;for(const g of L.L)if(g.vivo&&(g.est==='posto'||g.est==='volta')){g.est='luta';g.alvo=null;g.mede=sorte(.5,1);g.e.alert=2;g.e.state='chase';g.gx=g.gz=0;if(!g.clip)g.segue('guarda',.35);n++;}if(n){vez=.8;avisou=0;L.L[0].vivo&&L.L[0].som('corrente',{v:.5,rate:1.2});if(n>1&&!COPIA)flashPrompt('«Fecha!» O escudo desce, a lança vem por cima.');}};
  const _de=COPIA?COPIA.de:damageEnemy;if(!COPIA)damageEnemy=function(e,dano,k){if(!e.gd||e.gd.e!==e)return _de(e,dano,k);if(!e.dead)e.gd.leva_(dano);};

  /* ================= MONTAR ================= vem quando alguém chega a 150 m; some a 240 */
  const bytes=t=>{const s=atob(t),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u;},folga=()=>new Promise(r=>setTimeout(r));
  raiz=new THREE.Group();raiz.userData.keep=true;raiz.visible=false;scene.add(raiz);
  const monta=()=>{if(fase)return L.pronta;fase=1;const t0=performance.now();return L.pronta=(async()=>{const[P,Q,R]=await Promise.all([__pacote('guardas'),__pacote('cavaleiro'),__pacote('vazios')]),TL=new THREE.TextureLoader(),tx=async(u,cor,rep=1)=>{const x=await V8.umaSo(u,cor,rep);if(rep)x.wrapS=x.wrapT=THREE.RepeatWrapping;x.anisotropy=4;x.colorSpace=cor?THREE.SRGBColorSpace:THREE.NoColorSpace;return x;},par=(D,n,c=1)=>Promise.all([tx(D[n+'-c'],c),tx(D[n+'-n'],0)]);
      const[aco,sarja,elos,couro,tabua,pedra,feltro,canhamo,linho,viga,gente,escudo]=await Promise.all([par(Q,'aco',0),par(Q,'sarja'),par(Q,'elos',0),par(Q,'couro'),par(Q,'tabua'),par(Q,'pedra'),par(R,'feltro'),par(R,'canhamo'),par(R,'linho'),par(R,'viga'),tx(R.gente,1,0),tx(P.escudo,1,0)]);escudo.flipY=false;escudo.needsUpdate=true;
      const TX={aco,sarja,elos,gente,escudo};for(const[n,t]of Object.entries({couro,tabua,pedra,feltro,canhamo,linho,viga,ferro:aco})){TX[n+'-c']=t[0];TX[n+'-n']=t[1];}await folga();
      if(!COPIA)CASA.monta(raiz,TX,await V8.gundar.desempacota(bytes(P.posto)));
      for(let i=0;i<2;i++){await folga();const partes=await V8.gundar.desempacota(bytes(P['corpo-'+i])),E=new Int16Array(await new Response(new Blob([bytes(P['borda-'+i])]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()),n=E.length/3,g=new Guarda(i),C=g.C=new G.Corpo(G.OSSOS);
        for(const s of'ED'){C.polos['braco'+s]=V(0,0,-1);C.polos['coxa'+s]=V(0,0,1);}C.veste(partes,G.materias(TX,i,G.OLHOS[i]));C.q=i;if(!i)C.alto=1;/* peça miúda não faz sombra que se veja; cada uma custaria um desenho por luz */C.sombra.forEach((h,j)=>{if(/olho|latao|fio|corda|faixa|couro|bota|luva|calca/.test(C.longe[j].name))C.g.remove(h);});
        /* aE: borda gravada, foto da pele e pintura */let v=0;const k_={0:0,1:0},J=[C.malhas,C.longe];for(const q of partes){const m=q.P.length/3,a=new Float32Array(m*4);for(let k=0;k<m;k++,v++)for(let c=0;c<3;c++)a[k*4+c]=E[c*n+v]/32767*3;J[q.l][k_[q.l]++].geometry.setAttribute('aE',new THREE.BufferAttribute(a,4));}
        C.raiz=V(0,.96,0);C.g.scale.setScalar(ESCALAS[i]*RG);C.g.traverse(o=>{o.userData.keep=true;});raiz.add(C.g);L.L.push(g);}
      for(const g of L.L)g.nasce();if(COPIA)V8.tinge(L,raiz,/olho|brasa|fogo|pele|rosto|cara|mao|barba|cabelo/);try{await renderer.compileAsync(raiz,camera,scene);}catch(x){}L.ms=performance.now()-t0|0;L.ok=1;})().catch(x=>{console.error('Guardas',x);L.erro=String(x&&x.stack||x);});};

  /* ================= TEMPO ================= */
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);tique(dt);};L.tique=tique;let fora=1;
  function tique(dt){const D=player.zone!==Z?1e9:H(player.pos.x-P0.X,player.pos.z-P0.Z);if(!fase){if(D<150)monta();return;}if(!L.ok)return;raiz.visible=D<240;if(D>=240){if(!fora){fora=1;for(const g of L.L)g.tira();}return;}if(fora){fora=0;for(const g of L.L)g.nasce();}
    if(dt<=0)return;dt=Math.min(dt,.05);vez-=dt;const[E,l]=L.L;
    if(emp){player.pos.x+=emp.x*dt;player.pos.z+=emp.z*dt;emp.x*=1-dt*4;emp.z*=1-dt*4;collide(player.pos,.55,Z);if((emp.t-=dt)<=0)emp=null;}
    /* desertor não conversa: quem chega perto virou caça */if(COPIA&&!player.dead&&D<30){let n=0;for(const g of[E,l])if(g.vivo&&g.est==='posto'&&V8.furtivo.sente(g.e,g.dist(),Math.abs(g.ang())<1.2?12:0,1.6,2.4,12))n=1;if(n)ofende();}
    /* longe, abrem em arco; perto, fecham a parede */if(E.vivo){const d=E.dist(),q=d>4.4&&d<11?1:d<3.6?0:abre>.5?1:0;abre+=clamp(q-abre,-dt*1.6,dt*.8);}
    /* de dia, a cada tanto, os dois vão até a curva e voltam */if(E.vivo&&l.vivo&&E.est==='posto'&&l.est==='posto'&&!dayCycle.isNight){if((espera-=dt)<0){rota=(rota+1)%3;espera=rota?sorte(14,20):sorte(30,55);const r=rota?RONDA[rota-1]:null;E.alvo=r?P0.mundo(r[0]-.4,r[1]):null;l.alvo=r?P0.mundo(r[0]+.65,r[1]-.35):null;}}else if(E.alvo||l.alvo){E.alvo=l.alvo=null;rota=0;espera=20;}
    for(const g of L.L){if(!g.e)continue;/* outro sistema refez a lista de inimigos */if(!g.e.dead&&!enemies.includes(g.e))enemies.push(g.e);if(g.e.dead){if(g.est!=='morre')g.morre();g.acaba(dt);}g.quadro();}}

  /* ================= PALAVRA, PROVISÃO, ESPÓLIO ================= */
  const vivoPerto=()=>L.L.find(g=>g.vivo&&g.est==='posto'&&g.dist()<2.8),paz=()=>!L.L.some(g=>g.est==='luta'||g.est==='cede');
  if(!COPIA)addInteract(Z,P0.X,P0.Z,14,'Falar com os guardas',()=>{const g=vivoPerto();if(!g)return;const q=[['Seguir caminho',()=>{}]],dois=L.L.every(o=>o.vivo);
      if(!L.pago&&player.coins>=5)q.push(['Dar 5 Lume para a panela',()=>{player.coins-=5;L.pago=gameDay||1;showDialogue(g.T.n,'«Vai virar cebola antes do escuro.» Ele guarda o Lume na luva. «No altar, estrada acima, tem um cavaleiro parado. Não mexa no que é dele.»');addKarma(2,'Pôs comida na panela do posto.');saveGame();}]);
      q.push(['Mandar que saiam da estrada',()=>ofende()]);
      openChoice(g.T.n,L.pago?'«Pode passar. A panela lembra de você.»':dois?'«Posto da estrada. Quem passa, passa. Quem tem, deixa alguma coisa para a panela.» O outro não tira a mão da lança.':'«Éramos dois.» Ele não diz mais nada.',q);},{cond:()=>paz()&&!!vivoPerto()});
  const ACHA=['Uma ordem dobrada em oito: «Segurem o posto até a troca.» A data é de dois invernos atrás.','Uma colher de pau, com seis riscos no cabo. Um por mês sem soldo.'],caido=()=>L.L.find(g=>g.est==='morre'&&g.e&&g.mT>5&&!(L.revistados>>g.i&1)&&H(player.pos.x-g.e.pos.x,player.pos.z-g.e.pos.z)<2.2);
  const itR=addInteract(Z,P0.X,P0.Z,40,COPIA?'Revistar o desertor':'Revistar o guarda',()=>{const g=caido();if(!g)return;L.revistados|=1<<g.i;const n=3+(Math.random()*6|0);player.coins+=n;showDialogue('Nos bolsos',(COPIA&&!L.posto?['O emblema foi arrancado do escudo a faca.','Um pão duro e a ponta de uma vela.']:ACHA)[g.i]+' Com ela, '+n+' Lume.');saveGame();},{cond:()=>!!caido()});

  /* ================= EMPRESTAR ================= os que largaram o posto: mesma dupla, sem ordem nenhuma */
  /* posto = ainda guardam o lugar: nas ruínas */L.leva=(F,faltam=0,posto=0)=>{if(!COPIA||L.levado||fase&&!L.ok||L.erro)return false;L.levado=1;L.posto=posto;itR.label=posto?'Revistar o guarda':'Revistar o desertor';for(const g of L.L)g.tira();P0=F;L.mortos=faltam;L.revistados=L.cedeu=0;fora=1;rota=0;espera=6;itR.x=F.X;itR.z=F.Z;if(!fase)monta();return L;};
  L.devolve=()=>{if(!COPIA||!L.levado)return;L.levado=0;for(const g of L.L){g.tira();if(g.C)g.C.g.visible=false;}raiz.visible=false;P0=V8.nenhures();fora=1;itR.x=itR.z=1e8;};

  /* ================= GUARDAR ================= */
  const _se=V8.saveExtra;if(!COPIA)V8.saveExtra=()=>({..._se(),guardas:{mortos:L.mortos,revistados:L.revistados,pago:L.pago,cedeu:L.cedeu}});
  const _ax=V8.applyExtra;if(!COPIA)V8.applyExtra=d=>{_ax(d);const q=d&&d.guardas||{};for(const n of['mortos','revistados','pago','cedeu'])L[n]=+q[n]||0;abre=0;emp=null;if(L.ok)for(const g of L.L)g.nasce();};
  /* para os testes */Object.assign(L,{monta,ofende,golpes:GOLPES,quem:()=>player,bate:(i,d)=>damageEnemy(L.L[i].e,d,0),apara:t=>{parryT=t;},abre:()=>abre,chao,falar:()=>interactables.find(q=>q.label==='Falar com os guardas')});
  return L;
});
