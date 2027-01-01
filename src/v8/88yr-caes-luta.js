/* ---------- CÃES CORROMPIDOS: CERCO, MORDIDA EM TURNO E FIM ----------
   Fichas em docs/CRIATURAS.md. Corpos e movimentos saem da prévia (88yp); os lugares, de 16z e 88yq.
   Matilha Pestilenta: a clara, de uivo fora do tom, conduz; morta ela, as outras se perdem. Bocas de fogo: procuram a luz e queimam ao morder;
   água na garganta apaga, e seca a Boca morre de frio, se não alcançar a brasa da lareira. Uma morde de cada vez. */
if(V8.tocas)V8.molde('caes',COPIA=>{
  const G=V8.caes,TO=COPIA?{matilha:V8.nenhures(),fogo:V8.nenhures({tina:{x:1e8,z:1e8},lar:{x:1e8,z:1e8}}),monta(){}}:V8.tocas,{V,mix,clamp,ss}=V8.gundar,{MOV,TIPOS,poseK,li}=G,H=Math.hypot,PI=Math.PI,GR=PI/180,Zn='vila',RG=V8.REGUA;
  const volta=a=>((a+PI)%(2*PI)+2*PI)%(2*PI)-PI,sorte=(a,b)=>a+(b-a)*Math.random(),chao=(x,z)=>groundH(x,z),luz=()=>(player.torchOn||player.weapon==='tochaArma')&&player.torch>0;
  /* ve = a que distância acorda; R = raio do cerco */
  const T={pestilenta:{n:'Matilha Pestilenta',hp:38,souls:18,ve:9,R:3.5},rouca:{n:'A Desafinada',hp:72,souls:45,ve:12,R:6},fogo:{n:'Boca de fogo',hp:78,souls:42,ve:10,R:3.7}};
  const BANDOS={matilha:[['rouca',.2,3.1,2.6],['pestilenta',-2.3,1.4,1.1],['pestilenta',2.4,1.0,-1.9],['pestilenta',-1.9,-2.7,.4],['pestilenta',2.2,-3.0,-2.6]],fogo:[['fogo',-1.0,-.1,.5],['fogo',1.5,.7,-1.1],['fogo',-.3,2.6,2.0]]};
  /* [de, até, dano em % da vida, quanto tira do escudo] */
  const GOLPES={morde:[.50,.72,9,.12],bote:[.72,1.14,11,.20],queima:[.62,.86,12,.20]},SALTO=2.05;
  const L=(COPIA?{}:V8).caesLuta={ok:0,ms:0,B:{},L:[],acertos:0,balde:0,tina:4,mortos:0,revistados:0,visto:0};
  let raiz=null,fase=0,emp=null,vj=0,px=0,pz=0,brasa=0,tB=0,P=null,olhoM=null;

  const joga=(x,z,f)=>{emp={x:x*f,z:z*f,t:.28};};
  const fere=(a,pct,tira)=>{const p=player.pos,q=H(a.ax,a.az)||1,dx=-a.ax/q,dz=-a.az/q,nome=T[a.q].n,frente=Math.abs(volta(Math.atan2(-dx,-dz)-player.yaw))<1.3;
    if(parryT>0&&frente){damagePlayer(1,{attackerName:nome});V8.som('tabua',p.x,p.z,{v:.9,rate:1.35});return'aparou';}
    parryT=0;V8.danoDe&&V8.danoDe(a.x,a.z);let d=V8.vidaRef()*pct/100;L.acertos++;
    if(player.blocking&&player.st>0&&frente){player.st-=player.maxSt*tira;V8.som('tabua',p.x,p.z,{v:.75,rate:1.2});hitStopT=Math.max(hitStopT,.03);if(player.st<=0){player.st=0;player.blocking=false;player.hurtT=.7;d*=.5;}else d*=.12;const b=player.blocking;player.blocking=false;if(d>=1)damagePlayer(d,{trueDmg:true,attackerName:nome});player.blocking=b;joga(dx,dz,1.1);return'bloqueou';}
    damagePlayer(Math.max(1,d),{trueDmg:true,attackerName:nome});hitStopT=Math.max(hitStopT,.04);camShake=Math.max(camShake,.14);V8.som('morde',p.x,p.z,{v:.8,rate:a.q==='fogo'?.8:1.05});joga(dx,dz,1.6);
    if(a.q==='fogo'&&a.fg>.4){brasa=4;tB=.5;if(!L.aviso){L.aviso=1;flashPrompt('A carne queima. Role no chão para apagar.');}}return'feriu';};

  /* bando emprestado ao território (89zyb) guarda os próprios mortos: os da toca não mudam */const dono=b=>b.solto||L;
  class Cao{
    constructor(b,i,[q,x,z,g]){Object.assign(this,{fam:'cao',b,i,q,cx:x,cz:z,cg:g,S:TIPOS[q].es*RG,T:T[q]});this.bit=1<<(b.n==='fogo'?i+5:i);}
    get vivo(){return!!this.e&&!this.e.dead;}get luta(){return this.vivo&&this.est==='luta';}
    get ax(){return this.e.pos.x-player.pos.x;}get az(){return this.e.pos.z-player.pos.z;}
    dist(){return H(this.ax,this.az);}ang(){return volta(Math.atan2(-this.ax,-this.az)-this.yaw);}
    som(n,o){V8.som(n,this.e.pos.x,this.e.pos.z,o);}voz(n,v,r){this.som(n,{v,rate:r*(this.q==='fogo'?.72:this.q==='rouca'?.86:1)*sorte(.94,1.06),ref:6});}
    casa(){return{...this.b.P.mundo(this.cx,this.cz),yaw:volta(this.b.P.yaw+this.cg)};}
    nasce(){this.tira();const h=this.casa(),fora=!!(dono(this.b).mortos&this.bit);Object.assign(this,{x:h.x,z:h.z,yaw:h.yaw,modo:'deitado',clip:null,t:this.i*.9,ant:null,bl:0,bd:.3,p:null,feito:{},ponta:null,est:fora?'ausente':'posto',chama:0,quer:0,cd:{},cdD:0,sent:this.i%2?1:-1,tM:0,para:0,olha:0,fg:1,al:1,sal:1,sai:0,tS:0,tF:0,sono:0,gy:0,pula:this.i});this.C.g.visible=!fora;if(this.M.uFg){this.M.uFg.value=1;this.M.olho.emissiveIntensity=.55;}if(fora)return;
      this.e={k:{g:this.C.g},pos:new THREE.Vector3(h.x,0,h.z),home:new THREE.Vector3(h.x,0,h.z),yaw:this.yaw,hp:this.T.hp,maxHp:this.T.hp,state:'patrol',atkT:0,cool:0,hurtT:0,walkPh:0,dead:false,souls:this.T.souls,hitDone:false,zone:Zn,dmg:10,speed:3,alert:0,aggro:0,name:V8.nomeTerra(this.T.n,L.terra),baseName:this.T.n,boss:false,bossId:null,slamCool:1e9,slamT:0,grabT:0,retreatT:0,ring:null,kind:'corrompido',zoneId:null,posture:20,eco:true,eq:this,brain:(e,dt)=>this.pensa(e,dt)};enemies.push(this.e);this.poe(0);}
    tira(){if(!this.e)return;const i=enemies.indexOf(this.e);if(i>=0)enemies.splice(i,1);if(lockTarget===this.e)lockTarget=null;this.e=null;}

    /* ================= POSE ================= */
    posa(){const m=MOV[this.clip||this.modo],p=m.f(m.laco?this.t%(m.dur*60):Math.min(this.t,m.dur),this.q==='rouca'?'rouca':this.q);return this.bl>0&&this.ant?li(this.ant,p,ss(0,1,1-this.bl/this.bd)):p;}
    avanca(d,l=0){const s=Math.sin(this.yaw),c=Math.cos(this.yaw);this.x+=s*d+c*l;this.z+=c*d-s*l;}
    troca(clip,modo,t,bd){if(this.p){/* o salto já andou: a raiz vai para baixo do corpo */const z=this.p.pos[2]*this.S*this.sal;if(z){this.avanca(z);}this.ant={...this.p,pos:[0,0,0]};this.bl=this.bd=bd;}this.clip=clip;if(modo)this.modo=modo;this.t=t;this.feito={};this.ponta=null;if(clip!=='bote')this.sal=1;}
    toca(n,bd=.14){this.troca(n,null,0,bd);}
    segue(m,bd=.24){if(this.clip||this.modo!==m)this.troca(null,m,0,bd);}
    poe(dt){const e=this.e,p=this.p=this.posa(),s=Math.sin(this.yaw),c=Math.cos(this.yaw),a=p.pos[2]*this.S*this.sal;e.pos.set(this.x+s*a,0,this.z+c*a);
      if(!e.dead&&this.est!=='posto'){const x=e.pos.x,z=e.pos.z;collide(e.pos,.30*RG,Zn);for(const o of this.b.L)if(o!==this&&o.vivo){const dx=e.pos.x-o.e.pos.x,dz=e.pos.z-o.e.pos.z,q=H(dx,dz);if(q<.85*RG&&q>.001){const k=(.85*RG-q)/q*.5;e.pos.x+=dx*k;e.pos.z+=dz*k;}}
        const dx=e.pos.x-player.pos.x,dz=e.pos.z-player.pos.z,q=H(dx,dz);if(q<.62*RG&&q>.001&&player.zone===Zn){const k=(.62*RG-q)/q;e.pos.x+=dx*k;e.pos.z+=dz*k;}this.x+=e.pos.x-x;this.z+=e.pos.z-z;}
      e.yaw=this.yaw;/* o pescoço procura quem ele cerca */const alvo=this.est==='luta'&&!this.clip&&(this.modo==='ronda'||this.modo==='rosna')?clamp(this.ang()/GR,-105,105):0;this.olha=mix(this.olha,alvo,Math.min(1,dt*6));let d=p;if(Math.abs(this.olha)>1){const g=(v,k)=>[v[0],v[1]+this.olha*k,v[2]];d={...p,t:g(p.t,.10),n1:g(p.n1,.36),n2:g(p.n2,.32),c:g(p.c,.22)};}
      const C=this.C,g=C.g,X=e.pos.x,Z=e.pos.z,f=.40*this.S,h1=chao(X+s*f,Z+c*f),h0=chao(X-s*f,Z-c*f);g.position.set(X,(h1+h0)/2,Z);g.rotation.set(-Math.atan2(h1-h0,2*f),this.yaw,0,'YXZ');poseK(C,d);}

    /* ================= ANDAR ================= */
    gira(a,max,dt){const d=clamp(volta(a-this.yaw),-max*GR*dt,max*GR*dt);this.yaw=volta(this.yaw+d);return Math.abs(volta(a-this.yaw));}
    /* cão só anda para onde aponta: desvia de tronco e faz a curva */
    anda(a,modo,dt,giro=190){const x=this.x,z=this.z,fx=Math.sin(this.yaw),fz=Math.cos(this.yaw),pr=modo==='galope'||modo==='trote'?V8.PRESSA:1,v=MOV[modo].v*this.S*pr,fr=(modo==='galope'?3:1.5)*pr;let pior=null,m=9;for(const o of this.b.arv){const ox=o.x-x,oz=o.z-z,f=ox*fx+oz*fz,l=ox*fz-oz*fx;if(f>0&&f<fr+o.r&&Math.abs(l)<o.r+.42&&f<m){m=f;pior=l;}}if(pior!==null)a=volta(this.yaw+(pior>0?-.8:.8));
      const q=this.gira(a,giro*pr,dt);this.segue(modo);/* na curva fechada o corpo freia, mas a pata de quem corre não para */const k=q>1.1?.45:1,c=k<1&&pr>1?.8:k;this.t+=dt*(c*pr-1);this.avanca(v*k*dt);}
    vai(p,modo,dt){const dx=p.x-this.x,dz=p.z-this.z,d=H(dx,dz);if(d>.25)this.anda(Math.atan2(dx,dz),modo,dt);return d;}

    /* ================= DECIDIR ================= */
    acorda(){if(!this.vivo||this.est!=='posto')return;const b=this.b;this.est='luta';this.e.state='chase';this.e.alert=2;this.toca('levanta',.25);this.tM=1;this.voz('rosnado',.8,1);if(this.q==='rouca')this.vaiUivar=1;if(!b.briga){b.briga=1;b.vez=b.n==='matilha'?3.2:1.8;if(!L.visto){L.visto=1;}V8.ameacaDe&&V8.ameacaDe(this.x,this.z);}
      for(const o of b.L)if(o!==this&&o.vivo&&o.est==='posto'&&!(o.chama>0))o.chama=sorte(.25,1.1);}
    percebe(d){const l=luz()?(this.q==='fogo'?2:1.3):1,v=this.T.ve;return V8.furtivo.sente(this.e,d,v*.45,v*.45,v*.14,v*1.1,l*V8.faro(this.q==='fogo'?'fogo':'matilha'))>0||d<2;}
    /* longe do covil só briga com quem está perto; para voltar a brigar é preciso chegar mais perto do que para desistir. Com uma medida só, o cão levantava e deitava sem parar, sem morder */
    redea(){const q=H(player.pos.x-this.b.P.X,player.pos.z-this.b.P.Z);return q>90?5:q>48?14:1e9;}
    pensa(e,dt){if(!this.C||dt<=0||e.dead)return;dt=Math.min(dt,.05);const d=this.dist(),vivo=!player.dead&&player.zone===Zn,b=this.b,cl=this.clip;this.t+=dt;this.bl=Math.max(0,this.bl-dt);e.hurtT=Math.max(0,e.hurtT-dt);this.cdD-=dt;for(const n in this.cd)this.cd[n]-=dt;
      if(this.chama>0&&(this.chama-=dt)<=0&&vivo)this.acorda();
      if(this.q==='fogo'){/* a chuva abaixa o fogo; antes de morder, ele cresce */const w=weather.cur.rainAmt,al=this.est==='seca'?0:(1-.5*Math.min(1,w))*(cl==='queima'?1+.7*ss(.1,.6,this.t)*(1-ss(.9,1.3,this.t)):this.est==='posto'?.55:1);this.fg=mix(this.fg,al,1-Math.exp(-dt*(this.est==='seca'?6:4)));this.M.uFg.value=this.fg;this.fumo(dt);}
      if(this.est==='seca'&&!cl){this.tS-=dt;if(this.tS<=0){this.morre();return;}}
      if(cl){this.golpe(cl,dt,d);if(this.clip===cl&&this.t>=MOV[cl].dur-.02){this.troca(null,this.est==='luta'?'rosna':this.est==='posto'?'deitado':'perdida',0,.22);if(GOLPES[cl])this.sai=sorte(.5,1);if(cl==='levanta'&&this.vaiUivar){this.vaiUivar=0;this.uiva();}}}
      else if(this.est==='posto'){e.state='patrol';const h=this.casa(),q=H(h.x-this.x,h.z-this.z);if(vivo&&this.percebe(d)&&d<this.redea()*.6)this.acorda();else if(q>.45&&(this.modo!=='deitado'||b.solto&&q>4))this.vai(h,q>6?'trote':'passo',dt);else if(this.modo!=='deitado'){if(this.gira(h.yaw,70,dt)<.1)this.segue('deitado',.9);else this.segue('passo');}}
      else if(this.est==='perdida')this.perde(d,dt,vivo);
      else if(this.est==='seca')this.procura(dt);
      else{e.state='chase';if(!vivo||d>this.redea()){this.est='posto';this.quer=0;this.segue('passo');b.briga=0;}else this.cerca(d,dt);}
      if(!this.vivo)return;/* dormindo longe, um quadro em três basta */this.pula=(this.pula+1)%3;if(this.est==='posto'&&!this.perto&&this.pula&&this.modo==='deitado')return;this.poe(dt);}
    uiva(){this.toca('uivo',.3);const b=this.b;this.som('uivo',{v:1,rate:.80,ref:22,max:220,prio:2,legenda:'um uivo fora do tom'});b.coro=.7;}
    cerca(d,dt){const b=this.b,a=this.ang(),ox=this.ax/(d||1),oz=this.az/(d||1),R=this.T.R*RG,ca=Math.atan2(-this.ax,-this.az);
      /* a vez de morder: vai direto, salta de longe ou morde de perto */
      if(this.quer>0){this.quer-=dt;const A=MOV.morde.alvo*this.S,perto=this.q==='fogo'?'queima':'morde';if(d<A+.42){if(Math.abs(a)<.4){this.ataca(perto);return;}this.gira(ca,260,dt);this.segue('rosna');return;}
        if(!(this.cd.bote>0)&&d>2.3*RG&&d<3.3*RG&&Math.abs(a)<.22){this.cd.bote=sorte(5,8);this.ataca('bote');this.al=clamp((d-.72*this.S)/(SALTO*this.S),.35,1.05);this.sal=this.al;return;}
        this.anda(ca,d>4.5||vj>4?'galope':'trote',dt,260);if(this.quer<=0)b.vez=sorte(.3,.8);return;}
      if(this.sai>0){/* mordeu: recua de cara para a presa */this.sai-=dt;this.gira(ca,150,dt);this.segue('recuo');this.avanca(MOV.recuo.v*this.S*dt);return;}
      /* atrás de quem anda depressa, trote não alcança: galopa até o cerco */if(d>R+4||d>R+1.6&&vj>4){this.vai({x:player.pos.x+ox*R,z:player.pos.z+oz*R},'galope',dt);return;}
      if(d>R+1.6){this.vai({x:player.pos.x+ox*R,z:player.pos.z+oz*R},'trote',dt);return;}
      if(d<R*.55){this.gira(ca,170,dt);this.segue('recuo');this.avanca(MOV.recuo.v*this.S*dt);return;}
      if((this.tM-=dt)<0){this.para=Math.random()<.35;this.tM=this.para?sorte(.7,1.6):sorte(1.6,3.6);if(!this.para&&Math.random()<.25)this.sent=-this.sent;if(Math.random()<.45)this.voz('rosnado',.55,1);}
      /* espalha: quem tem outro logo à frente no círculo espera ou vira */const th=Math.atan2(ox,oz);let livre=1;for(const o of b.L)if(o!==this&&o.luta&&!o.quer){const q=volta(Math.atan2(o.ax,o.az)-th)*this.sent;if(q>0&&q<.62){livre=0;if(o.sent!==this.sent&&q<.4)this.sent=-this.sent;}}
      if(this.para||!livre){if(Math.abs(a)>.5)this.gira(ca,130,dt);this.segue('rosna');return;}
      const s=this.sent,k=clamp((R-d)*.8,-.9,.9);this.anda(Math.atan2(oz*s+ox*k,-ox*s+oz*k),'ronda',dt,170);}
    /* sem quem conduza: afasta-se sem rumo e só morde se for encurralada */
    perde(d,dt,vivo){const b=this.b,p=b.P;if(vivo&&d<1.5&&!(this.cd.morde>0)&&Math.abs(this.ang())<.6){this.ataca('morde');this.cd.morde=4;return;}this.tM-=dt;if(this.tM<0){this.tM=sorte(1.5,3.5);this.rumo=sorte(-1.2,1.2);if(Math.random()<.4)this.voz('gane',.4,.9);}
      const dx=this.x-p.X,dz=this.z-p.Z;this.anda(H(dx,dz)>24?Math.atan2(-dx,-dz):volta(Math.atan2(this.ax,this.az)+(this.rumo||0)),d<4?'trote':'perdida',dt,130);}
    /* apagada: arrasta-se até a brasa da lareira. Se chegar, acende de novo */
    procura(dt){const q=this.b.P.lar;if(H(q.x-this.x,q.z-this.z)>.55){this.vai(q,'perdida',dt);this.tF=0;return;}this.gira(volta(this.b.P.yaw+PI),120,dt);this.segue('rosna');if((this.tF+=dt)>2.4){this.est='luta';this.sai=0;this.quer=0;this.som('fornalha',{v:.6,rate:1.4,ref:6});flashPrompt('A garganta acendeu de novo.');L.reacendeu=(L.reacendeu||0)+1;}}
    ataca(n){this.quer=0;this.toca(n,.12);this.voz('rosnado',.9,1.1);this.acertou=0;}
    golpe(cl,dt,d){const w=GOLPES[cl];if(!w)return;const t=this.t,[a,b,pct,tira]=w;if(t<a-.10)this.gira(this.yaw+this.ang(),cl==='bote'?120:150,dt);if(cl!=='bote'&&t>a-.16&&t<b){const f=d-MOV[cl].alvo*this.S;if(f>0)this.avanca(Math.min(1.7*dt,f));}
      if(t<a){this.ponta=null;return;}if(!this.feito.s){this.feito.s=1;this.som('morde',{v:.5,rate:this.q==='fogo'?.7:1.2,ref:5});}if(this.feito.b||t>b+dt)return;
      this.poe(dt);const C=this.C,p=player.pos,y=chao(p.x,p.z);C.g.updateMatrixWorld(true);const g=[.10,.22].map(z=>V(0,-.05,z).applyQuaternion(C.rot.cabeca).add(C.pos.cabeca).applyMatrix4(C.g.matrixWorld)),A=this.ponta||g;this.ponta=g;let foi=false;for(let i=0;i<2&&!foi;i++)for(let j=1;j<=4;j++){const q=A[i].clone().lerp(g[i],j/4);if(H(q.x-p.x,q.z-p.z)<.46&&q.y>y+.05&&q.y<y+1.95){foi=true;break;}}
      if(!foi||player.rollT>0)return;this.feito.b=1;this.acertou=1;if(fere(this,this.q==='fogo'?pct*mix(.6,1,Math.min(1,this.fg)):pct,tira)==='aparou'){this.toca('dano',.05);this.voz('gane',.8,1);this.cdD=.2;this.sai=1.2;this.e.postureBroken=0;}}

    /* ================= LEVAR GOLPE ================= */
    leva_(dano){const e=this.e;if(this.est==='ausente')return;const dorme=this.est==='posto'&&this.modo==='deitado',f=dorme?2:this.est==='perdida'||this.est==='seca'?1.5:1;let d=Math.max(1,Math.round(dano*f));{const h=e.hp;e.hp=h+1e5;_de(e,d,0);d=h+1e5-e.hp;e.hp=h;}
      if(e.hp-d<=0){this.morre();return;}e.hp-=d;e.hurtT=.12;this.voz('gane',.7,1.05);if(this.est==='posto')this.acorda();
      /* bicho leve: o golpe corta a mordida, menos no meio do salto */const cl=this.clip,no=GOLPES[cl]&&this.t>GOLPES[cl][0]-.05;if(this.cdD<=0&&!no&&cl!=='apaga'){this.cdD=.75;this.quer=0;this.vaiUivar=0;this.toca('dano',.05);this.avanca(-.10);}}
    morre(){const e=this.e,b=this.b;dono(b).mortos|=this.bit;this.est='morto';this.quer=0;this.toca('morte',.08);this.voz('gane',1,.8);e.hp=1;_de(e,999,0);if(!e.dead)e.dead=true;e.state='idle';if(lockTarget===e)lockTarget=null;
      if(this.q==='rouca'){let n=0;for(const o of b.L)if(o.vivo){n++;o.est='perdida';o.quer=0;o.sai=0;o.vaiUivar=0;o.tM=0;o.cd.morde=2;if(!GOLPES[o.clip])o.segue('perdida',.35);}if(n)flashPrompt('O uivo parou. As outras não sabem para onde ir.');}saveGame();}
    cai(dt){/* morta: termina de cair e não gasta mais conta */if(this.t>3.2)return;this.t+=dt;this.bl=Math.max(0,this.bl-dt);if(!this.feito.q&&this.t>.9){this.feito.q=1;this.som('queda',{v:.5,rate:1.4,ref:5});}if(this.q==='fogo'){this.fg*=Math.exp(-dt*1.3);this.M.uFg.value=this.fg;if(this.t>3)this.M.uFg.value=0;this.M.olho.emissiveIntensity=.55*this.fg;}this.poe(dt);}
    apagar(){if(!this.vivo||this.est==='seca')return false;this.est='seca';this.tS=15;this.quer=0;this.sai=0;this.toca('apaga',.08);this.som('apaga',{v:1,rate:.8,ref:8,prio:2});this.voz('gane',.9,.8);const m=this.boca();for(let i=0;i<26;i++)V8.particula(m.x+sorte(-.2,.2),m.y+sorte(-.1,.2),m.z+sorte(-.2,.2),{l:sorte(.8,1.9),v:[sorte(-.5,.5),sorte(.7,1.7),sorte(-.5,.5)],s:.22,s1:1.2,a:.20,c:[.62,.64,.64],br:.8});if(this.b.L.some(o=>o!==this&&o.vivo))this.b.vez=1.2;return true;}
    boca(){this.C.g.updateMatrixWorld(true);return V(0,-.06,.12).applyQuaternion(this.C.rot.cabeca).add(this.C.pos.cabeca).applyMatrix4(this.C.g.matrixWorld);}
    fumo(dt){if(!this.perto||this.fg<.12||(this.tFu=(this.tFu||0)-dt)>0)return;this.tFu=this.est==='posto'?.5:.16;const m=this.boca(),v=V8.vt||[0,0];V8.particula(m.x,m.y,m.z,{l:sorte(.9,1.7),v:[sorte(-.15,.15)+v[0]*.4,sorte(.35,.7),sorte(-.15,.15)+v[1]*.4],s:.10,s1:.75,a:.20*Math.min(1,this.fg),c:[.10,.095,.09],br:.9});if(this.est==='luta'&&Math.random()<.5)V8.particula(m.x,m.y,m.z,{l:sorte(.4,.8),v:[sorte(-.6,.6),sorte(.5,1.4),sorte(-.6,.6)],g:.6,s:.030,s1:.010,a:1,c:[4,1.1,.18]});}
    quadro(){const l=camera.position.distanceTo(this.C.g.position)<(this.perto?16:14);if(l!==this.perto){this.perto=l;this.C.detalhe(l?0:1);}}
  }

  /* ================= MONTAR ================= cada bando vem quando alguém chega a 150 m; some a 240 */
  const bytes=t=>{const s=atob(t),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u;},folga=()=>new Promise(r=>setTimeout(r)),comum=()=>P||(P=(async()=>{const[A,Q,R]=await Promise.all([__pacote('caes'),__pacote('cavaleiro'),__pacote('vazios')]),TL=new THREE.TextureLoader(),TX={};await Promise.all([[Q,'couro'],[Q,'pedra'],[R,'viga']].flatMap(([D,n])=>['c','n'].map(async s=>{const x=TX[n+'-'+s]=await V8.umaSo(D[n+'-'+s],s==='c');x.wrapS=x.wrapT=THREE.RepeatWrapping;x.anisotropy=4;x.colorSpace=s==='c'?THREE.SRGBColorSpace:THREE.NoColorSpace;})));return{A,TX,ruina:await V8.gundar.desempacota(bytes(A.ruina))};})());
  /* outro do bando: mesma malha, esqueleto próprio */
  const irmao=(C0,mats)=>{const C=new G.Corpo(G.OSSOS),m=(a,mt)=>{const h=new THREE.SkinnedMesh(a.geometry,mt);h.bind(C.esq,new THREE.Matrix4());h.frustumCulled=false;h.castShadow=a.castShadow;h.receiveShadow=a.receiveShadow;h.name=a.name;C.g.add(h);return h;};C.malhas=C0.malhas.map(a=>m(a,mats[a.name]));C.longe=C0.longe.map(a=>m(a,mats[a.name]));C.sombra=C0.sombra.map(a=>m(a,a.material));C.detalhe(1);return C;};
  const troncos=b=>{const A=[],R=50,{X,Z}=b.P;for(const S of b.solto?[V8.solidosW,V8.solidosNE,V8.solidosNO,V8.solidosU,V8.solidosLonge,V8.solidosOrla]:[V8.solidosW,V8.solidosNE])for(const q of S?S.values():[]){if(q.x0>X+R||q.x1<X-R||q.z0>Z+R||q.z1<Z-R)continue;for(const o of q.l)if(o.r<.9&&H(o.x-X,o.z-Z)<R)A.push(o);}for(const o of obstacles)if(H(o.x-X,o.z-Z)<14)A.push(o);return b.arv=A;};
  for(const n in BANDOS){const b=L.B[n]={n,P:TO[n],L:[],arv:[],fase:0,ok:0,fora:1,vez:0,briga:0,tA:0,coro:0};b.L=BANDOS[n].map((c,i)=>new Cao(b,i,c));L.L.push(...b.L);}
  raiz=new THREE.Group();raiz.userData.keep=true;scene.add(raiz);
  const monta=n=>{const b=L.B[n];if(b.fase)return b.pronta;b.fase=1;const t0=performance.now();return b.pronta=(async()=>{const{A,TX,ruina}=await comum();await folga();const g=b.g=new THREE.Group();g.visible=false;g.userData.keep=true;raiz.add(g);TO.monta(n,g,TX,ruina);const C0={},M0={};
      for(const a of b.L){await folga();const q=a.q;/* cada Boca tem o fogo dela; a Matilha divide o material */const M=a.M=q==='fogo'||!M0[q]?G.materias(TX,{t:V8.uTime},q):M0[q];M0[q]=M;if(C0[q])a.C=irmao(C0[q],M);else{const c=a.C=C0[q]=new G.Corpo(G.OSSOS);c.veste(await V8.gundar.desempacota(bytes(A[q])),M);c.sombra=c.sombra.filter((h,j)=>{const s=c.longe[j].name==='couro';if(!s)c.g.remove(h);return s;});}
        a.C.tipo=q;a.perto=undefined;a.C.g.scale.setScalar(a.S);a.C.g.traverse(o=>{o.userData.keep=true;});g.add(a.C.g);}
      if(n==='matilha')b.olhos=[M0.pestilenta.olho,M0.rouca.olho];for(let i=0;i<12&&troncos(b).length<4;i++)await new Promise(r=>setTimeout(r,150));renasce(b);if(COPIA)V8.tinge(L,g);try{await renderer.compileAsync(g,camera,scene);}catch(x){}b.ms=performance.now()-t0|0;L.ms=Math.max(L.ms,b.ms);b.ok=1;L.ok|=n==='fogo'?2:1;})().catch(x=>{console.error('Cães',x);L.erro=String(x&&x.stack||x);});};
  const renasce=b=>{b.briga=0;b.vez=0;b.coro=0;for(const a of b.L)a.nasce();if(b.n==='matilha'&&dono(b).mortos&1)for(const a of b.L)if(a.vivo){a.est='perdida';a.modo='perdida';}if(b.n==='fogo'&&TO.fogo.agua)TO.fogo.agua.visible=L.tina>0;};

  /* ================= TEMPO ================= */
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);tique(dt);};
  function tique(dt){const fo=player.zone!==Zn;for(const n in L.B){const b=L.B[n],D=fo?1e9:H(player.pos.x-b.P.X,player.pos.z-b.P.Z);if(!b.fase){if(D<150)monta(n);continue;}if(!b.ok)continue;b.g.visible=D<240;if(D>=240){if(!b.fora){b.fora=1;for(const a of b.L)a.tira();}continue;}if(b.fora){b.fora=0;renasce(b);}if(dt>0)bando(b,Math.min(dt,.05),D);}
    if(dt<=0)return;dt=Math.min(dt,.05);vj=mix(vj,Math.min(9,H(player.pos.x-px,player.pos.z-pz)/dt),Math.min(1,dt*6));px=player.pos.x;pz=player.pos.z;
    if(emp){player.pos.x+=emp.x*dt;player.pos.z+=emp.z*dt;emp.x*=1-dt*4;emp.z*=1-dt*4;collide(player.pos,.55,Zn);if((emp.t-=dt)<=0)emp=null;}
    /* a carne que queima */if(brasa>0){brasa-=dt;if(player.dead||fo)brasa=0;else if(player.rollT>0||player.swimming||weather.cur.rainAmt>.6){brasa=0;V8.som('apaga',px,pz,{v:.4,rate:1.4});}else if((tB-=dt)<0){tB=.8;const b=player.blocking;player.blocking=false;damagePlayer(Math.max(1,V8.vidaRef()*.015),{trueDmg:true,attackerName:T.fogo.n});player.blocking=b;for(let i=0;i<4;i++)V8.particula(px+sorte(-.2,.2),groundH(px,pz)+sorte(.7,1.3),pz+sorte(-.2,.2),{l:.8,v:[0,.7,0],s:.08,s1:.45,a:.3,c:[.12,.11,.10],br:.9});}}
    if(L.balde&&H(px-TO.fogo.X,pz-TO.fogo.Z)>45)L.balde=0;}
  function bando(b,dt,D){b.vez-=dt;if((b.tA-=dt)<0){b.tA=4;troncos(b);}
    /* o coro responde ao uivo, cada uma no seu tempo */if(b.coro>0&&(b.coro-=dt)<=0){const r=b.L.filter(a=>a.luta&&a.q!=='rouca');r.forEach((a,i)=>setTimeout(()=>a.vivo&&a.som('uivo',{v:.6,rate:1.0+.03*i,ref:16,max:180}),i*420));}
    if(b.vez<=0&&!player.dead){const l=b.L.filter(a=>a.luta);if(l.length&&!l.some(a=>a.quer>0||GOLPES[a.clip])){/* escolhe quem está às costas */let m=null,w=-1;for(const a of l){if(a.clip||a.sai>0||a.dist()>9)continue;const q=Math.abs(volta(Math.atan2(a.ax,a.az)-player.yaw)),k=(q/PI+.35)*Math.random()*(a.q==='rouca'?(l.length>1?.12:1):1);if(k>w){w=k;m=a;}}if(m){m.quer=3.2;m.sai=0;b.vez=b.n==='fogo'?sorte(1.5,2.6):sorte(1.0,2.0);}}}
    /* fundo do olho devolve a luz de quem chega com fogo */if(b.olhos){const k=luz()?ss(26,5,D)*(dayCycle.isNight?1:.25):0;for(const m of b.olhos)m.emissiveIntensity=mix(m.emissiveIntensity,.08+2.6*k,Math.min(1,dt*3));}
    for(const a of b.L){if(!a.e)continue;/* outro sistema refez a lista de inimigos */if(!a.e.dead&&!enemies.includes(a.e))enemies.push(a.e);if(a.e.dead){if(a.est!=='morto')a.morre();a.cai(dt);}a.quadro();}}

  /* ================= O QUE FICA ================= */
  const morta=()=>L.L.find(a=>a.est==='morto'&&a.e&&a.t>2&&!(dono(a.b).revistados&a.bit)&&H(player.pos.x-a.x,player.pos.z-a.z)<1.9),dar=(k,n)=>{if(V8.temLugar&&!V8.temLugar(k,n))return false;V8.dar(k,n);return true;};
  const revista=()=>{const a=morta();if(!a)return;dono(a.b).revistados|=a.bit;if(a.q==='fogo'){const g=dar('g:osso',1);showDialogue('Boca de fogo',g?'A mandíbula solta inteira, ainda quente. Dentro do osso, um ponto vermelho que não apaga.':'A mandíbula ainda está quente. Não cabe na mochila.');}else{const g=dar(a.q==='rouca'?'g:osso':'g:pele',1);showDialogue(a.T.n,(a.q==='rouca'?'A garganta foi cortada há muito tempo e fechou torta. Era por isso que o uivo dela saía errado.':'Pele fina, cheia de falhas. Quase não paga a faca.')+(g?'':' Não cabe na mochila.'));}saveGame();};
  for(const n in TO)if(TO[n].mundo)L.B[n].it=[addInteract(Zn,TO[n].X,TO[n].Z,55,'Revistar o bicho',revista,{cond:()=>!!morta()})];
  {const q=TO.fogo.tina;addInteract(Zn,q.x,q.z,1.9,'Encher o balde',()=>{L.balde=1;L.tina--;if(L.tina<=0)TO.fogo.agua.visible=false;V8.som('splash',q.x,q.z,{v:.5,rate:1.3});flashPrompt('Balde cheio. Chegue perto de uma boca aberta.');},{cond:()=>(L.ok&2)&&!L.balde&&L.tina>0});
    const alvo=()=>{if(!L.balde&&!(player.water>=1))return null;let m=null,w=3.1;for(const a of L.B.fogo.L)if(a.vivo&&a.est!=='seca'){const d=a.dist();if(d<w&&Math.abs(volta(Math.atan2(a.ax,a.az)-player.yaw))<.9){w=d;m=a;}}return m;};L.alvoBalde=alvo;
    L.B.fogo.it[1]=addInteract(Zn,TO.fogo.X,TO.fogo.Z,50,'Jogar a água',()=>{const a=alvo();if(!a)return;if(L.balde)L.balde=0;else player.water--;const p=player.pos,m=a.boca(),y=groundH(p.x,p.z)+1.1;V8.som('splash',p.x,p.z,{v:.9,rate:1.1});for(let i=0;i<30;i++){const k=sorte(1.6,2.4);V8.particula(p.x,y,p.z,{l:.55,v:[(m.x-p.x)*k+sorte(-.7,.7),(m.y-y)*k+sorte(.8,2.2),(m.z-p.z)*k+sorte(-.7,.7)],g:7,s:.10,s1:.05,a:.55,c:[.55,.62,.66]});}a.apagar();L.apagou=(L.apagou||0)+1;},{cond:()=>!!alvo()});}
  const _de=COPIA?COPIA.de:damageEnemy;if(!COPIA)damageEnemy=function(e,dano,k){if(!e.eq||e.eq.e!==e||e.eq.fam!=='cao')return _de(e,dano,k);if(!e.dead)e.eq.leva_(dano);};

  /* ================= EMPRESTAR ================= o território leva o bando para longe da toca: F = {X,Z,yaw,mundo,local,lar}; faltam = quem já não vem */
  const poeIt=b=>{for(const i of b.it||[]){i.x=b.P.X;i.z=b.P.Z;}};
  L.leva=(n,F,faltam=0)=>{const b=L.B[n];if(!b||b.solto||b.fase&&!b.ok||L.erro)return false;for(const a of b.L)a.tira();b.P=F;b.solto={mortos:faltam,revistados:0};b.fora=1;poeIt(b);if(!b.fase)monta(n);return b.solto;};
  L.devolve=n=>{const b=L.B[n];if(!b||!b.solto)return;for(const a of b.L){a.tira();if(a.C)a.C.g.visible=false;}b.P=TO[n];b.solto=null;b.fora=1;b.briga=0;poeIt(b);};

  /* ================= GUARDAR ================= */
  const CH=['mortos','revistados','tina'],_se=V8.saveExtra;if(!COPIA)V8.saveExtra=()=>({..._se(),caes:Object.fromEntries(CH.map(n=>[n,L[n]]))});
  const _ax=V8.applyExtra;if(!COPIA)V8.applyExtra=d=>{_ax(d);const q=d&&d.caes||{};L.mortos=+q.mortos||0;L.revistados=+q.revistados||0;L.tina=q.tina===undefined?4:+q.tina||0;L.balde=0;emp=null;brasa=0;for(const n in L.B)if(L.B[n].ok&&!L.B[n].fora)renasce(L.B[n]);};
  /* para os testes */Object.assign(L,{tique,monta,quem:()=>player,bate:(a,d,p)=>{player.atkHeavy=!!p;damageEnemy(a.e,d,0);player.atkHeavy=false;},chao,GOLPES,renasce,brasa:()=>brasa,item:l=>interactables.filter(q=>q.label===l)});
  return L;
});
