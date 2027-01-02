/* ---------- AFOGADO DE MARGEM E ENFORCADO DE ESTRADA: ESPERA, CORDA E FIM ----------
   Fichas em docs/CRIATURAS.md. Corpos e movimentos saem da prévia (88yv); os lugares, de 16zc e 88yw.
   Afogado: só sobe à noite. Bate com peso de água; longe dela seca, e seco não reage. Enforcado: desce em cima de quem passa embaixo. A corda é o limite dele.
   Cortar a corda antes: cai quebrado e só rasteja. Cortar com ele no chão: solto, vai aonde quiser. */
if(V8.lugarM)V8.molde('mortos',COPIA=>{
  const G=V8.mortos,LU=COPIA?V8.lugaresM():V8.lugarM,{V,mix,clamp,ss}=V8.gundar,{MOV,poseK,ESCALAS,NO,GALHOS,PENDE}=G,H=Math.hypot,PI=Math.PI,GR=PI/180,Zn='vila',RG=V8.REGUA;
  const volta=a=>((a+PI)%(2*PI)+2*PI)%(2*PI)-PI,sorte=(a,b)=>a+(b-a)*Math.random(),chao=(x,z)=>groundH(x,z),AG=COPIA?V8.ilha.MAR:V8.lagoa2?V8.lagoa2.Y:-99,/* a cópia sai do mar */funda=(x,z)=>{if(COPIA)return Math.max(0,AG-groundH(x,z));const a=V8.lagoa2&&V8.lagoa2.agua(x,z);return a?a[0]:0;};
  const T=[{n:'Afogado',hp:140,po:60,souls:70,cor:.42},{n:'Enforcado',hp:90,po:35,souls:60,cor:.32}];
  /* de, até (s); dano em % da vida; o que toca; raio; quanto tira do escudo; efeito */
  const GOLPES=[{martelo:[.98,1.16,20,'maos',.52,.42,{joga:2}],varre:[.80,1.06,14,'maoE',.50,.26,{joga:3.4}],golfa:[.86,1.30,6,'jorro',0,.12,{molha:1}]},
    {desce:[.84,1.12,18,'corpo',.62,.30,{prende:.9}],enlaca:[.70,.96,14,'maos',.46,.24,{prende:1.0}],chicote:[.64,.82,12,'cabeca',.44,.18,{}],tornozelo:[.50,.70,6,'garra',.46,.10,{prende:.8}]}];
  const LIM=5.0*RG,SECA=13,L=(COPIA?{}:V8).mortosLuta={ok:0,ms:0,L:[],B:{},mortos:0,revistados:0,cortadas:0,acertos:0,desceu:0,tranco:0,secou:0,recolheu:0};
  /* a corda é feita fora daqui e recebe só o que usa */const TRES={BufferGeometry:THREE.BufferGeometry,BufferAttribute:THREE.BufferAttribute,Float32BufferAttribute:THREE.Float32BufferAttribute,DynamicDrawUsage:THREE.DynamicDrawUsage,Mesh:THREE.Mesh,Vector2:THREE.Vector2,Vector3:THREE.Vector3,DataTexture:THREE.DataTexture,RGBAFormat:THREE.RGBAFormat,RepeatWrapping:THREE.RepeatWrapping,LinearFilter:THREE.LinearFilter,LinearMipmapLinearFilter:THREE.LinearMipmapLinearFilter,SRGBColorSpace:THREE.SRGBColorSpace,NoColorSpace:THREE.NoColorSpace,MeshStandardMaterial:THREE.MeshStandardMaterial};
  let raiz=null,emp=null,vj=0,px=0,pz=0,comum=null,vez=0;
  const RET=['bacia','peE','peD','maoD','maoE'],anda=(p,x,z)=>{const q={...p};for(const c of RET){const a=p[c].slice();a[0]+=x;a[2]+=z;q[c]=a;}return q;},mistura=(a,b,k)=>{const q={};for(const c in b)q[c]=a[c]?b[c].map((v,i)=>mix(a[c][i]??v,v,k)):b[c];return q;};

  class Morto{
    constructor(i){Object.assign(this,{fam:'morto',i,q:i>>1,k:i&1,bit:1<<i,T:T[i>>1],M:MOV[i>>1],E:ESCALAS[i>>1]*RG,P:i>1?LU.arvore:LU.margem});}
    som(n,o){V8.som(n,this.e.pos.x,this.e.pos.z,o);}geme(v=.5){this.q?(this.som('torce',{v:v*.6,rate:sorte(.55,.7),ref:5,prio:1}),V8.vozCria(this.e,'mortoSopro',this.e.pos.x,this.e.pos.z,{v,rate:sorte(.55,.66),ref:6})):V8.vozCria(this.e,'mortoEngasga',this.e.pos.x,this.e.pos.z,{v,rate:sorte(.6,.72),ref:6});}
    dist(){return H(player.pos.x-this.e.pos.x,player.pos.z-this.e.pos.z)/RG;}ang(){return volta(Math.atan2(player.pos.x-this.e.pos.x,player.pos.z-this.e.pos.z)-this.yaw);}
    casa(){if(this.lar)return this.lar;const p=this.P;let[x,z]=this.q?[GALHOS[this.k][0],GALHOS[this.k][2]]:[[-1.5,1],[1.7,1]][this.k],m=p.mundo(x,z);/* o Afogado espera onde a água passa do joelho */if(!this.q)for(let i=0;i<40&&funda(m.x,m.z)<.42;i++)m=p.mundo(x,z-=.2);return this.lar={...m,yaw:this.q?volta(p.yaw+[.5,2.6][this.k]):p.yaw};}
    nasce(){this.tira();const h=this.casa(),fora=!!(L.mortos&this.bit),q=this.q;Object.assign(this,{x:h.x,z:h.z,yaw:h.yaw,modo:'parado',clip:null,t:this.i*3.7,ant:null,bl:0,bd:.2,p:null,feito:{},ponta:null,bateu:0,cd:{},mede:0,seco:0,solto:0,mT:0,quer:0,some:0,fala:sorte(4,9),est:fora?'ausente':q?'pende':'fundo'});
      if(q){this.cortada=!!(L.cortadas&this.bit);if(this.corda){this.corda.m.visible=!fora&&!this.cortada;this.corda.P=[];}if(this.P.amarra)this.P.amarra[this.k].visible=!fora&&!this.cortada;}
      this.C.g.visible=!fora&&q>0;if(fora)return;
      this.e={k:{g:this.C.g},pos:new THREE.Vector3(h.x,0,h.z),home:new THREE.Vector3(h.x,0,h.z),yaw:this.yaw,hp:this.T.hp,maxHp:this.T.hp,state:'patrol',atkT:0,cool:0,hurtT:0,walkPh:0,dead:false,souls:this.T.souls,hitDone:false,zone:Zn,dmg:14,speed:1.2,alert:0,aggro:0,name:V8.nomeTerra(this.T.n,L.terra),baseName:this.T.n,boss:false,bossId:null,slamCool:1e9,slamT:0,grabT:0,retreatT:0,ring:null,kind:'vazio',zoneId:null,posture:this.T.po,eco:true,mt:this,brain:(e,dt)=>this.pensa(e,dt)};
      if(q&&this.cortada){this.quebrado=1;this.est='caido';this.clip='cai';this.t=2.4;this.e.hp=Math.round(this.T.hp*.45);}else this.quebrado=0;if(q)enemies.push(this.e);this.poe(0);}
    tira(){if(!this.e)return;const i=enemies.indexOf(this.e);if(i>=0)enemies.splice(i,1);if(lockTarget===this.e)lockTarget=null;this.e=null;}

    /* ================= POSE ================= */
    posa(){const m=this.M[this.clip||this.modo];let p=m.f(m.laco?this.t:Math.min(this.t,m.dur));if(!this.clip&&m.v)p=anda(p,0,-m.v*this.t);if(this.bl>0&&this.ant)p=mistura(this.ant,p,ss(0,1,1-this.bl/this.bd));return p;}
    leva(x,z){const s=Math.sin(this.yaw),c=Math.cos(this.yaw);this.x+=(x*c+z*s)*this.E;this.z+=(-x*s+z*c)*this.E;}
    troca(clip,modo,t,bd){const a=this.p;this.clip=clip;if(modo)this.modo=modo;this.t=t;this.bl=0;const n=this.posa();if(a){const dx=a.bacia[0]-n.bacia[0],dz=a.bacia[2]-n.bacia[2];this.leva(dx,dz);this.ant=anda(a,-dx,-dz);this.bl=this.bd=bd;}this.bateu=0;this.ponta=null;this.feito={};}
    toca(n,bd=.16,t=0){this.troca(n,null,t,bd);}
    segue(m,bd=.32){if(this.clip||this.modo!==m)this.troca(null,m,0,bd);}
    poe(dt){const e=this.e,C=this.C,E=this.E,p=this.p=this.posa(),b=p.bacia,s=Math.sin(this.yaw),c=Math.cos(this.yaw);e.pos.set(this.x+(b[0]*c+b[2]*s)*E,0,this.z+(-b[0]*s+b[2]*c)*E);const x=e.pos.x,z=e.pos.z;
      if(!e.dead&&dt>0&&this.est==='luta'){collide(e.pos,this.T.cor*RG,Zn);for(const o of L.L)if(o!==this&&o.e&&!o.e.dead&&o.est==='luta'){const dx=e.pos.x-o.e.pos.x,dz=e.pos.z-o.e.pos.z,q=H(dx,dz);if(q<.9*RG&&q>.001){const k=(.9*RG-q)/q*.5;e.pos.x+=dx*k;e.pos.z+=dz*k;}}
        if(this.preso){/* fim da corda */const h=this.casa(),dx=e.pos.x-h.x,dz=e.pos.z-h.z,q=H(dx,dz);if(q>LIM){e.pos.x=h.x+dx/q*LIM;e.pos.z=h.z+dz/q*LIM;this.fimC=1;}else if(q<LIM-.5)this.fimC=0;}
        this.x+=e.pos.x-x;this.z+=e.pos.z-z;}
      e.yaw=this.yaw;C.g.position.set(this.x,mix(chao(this.x,this.z),chao(e.pos.x,e.pos.z),.6)+p.alto[0]*E-this.some,this.z);C.g.rotation.y=this.yaw;poseK(C,p);C.aplica();if(this.q)this.fio(dt);}
    get preso(){return this.q&&!this.cortada;}
    /* a corda: contas no referencial da árvore, perto da origem */
    fio(dt){const R=this.corda;if(!R||!R.m.visible)return;const g=this.C.g;g.updateMatrixWorld(true);const P=this.P,w=this.C.ponto('nuca',NO).applyMatrix4(g.matrixWorld),l=P.local(w.x,w.z),no=V(l.x,w.y-P.y,l.z),a=this.cortada?null:V(...GALHOS[this.k]),ch=(x,z)=>{const m=P.mundo(x,z);return chao(m.x,m.z)-P.y;};if(!R.P.length)R.estende(no,a||no.clone().add(V(0,.1,-1.8)));if(!a&&this.mT>9||!dt&&R.P.length&&this.dorme)return;R.solta=a?Math.max(no.distanceTo(a)*1.012,1.2)/R.n:0;R.anda(clamp(dt,1/240,1/40),no,a,ch);}

    /* ================= ANDAR ================= */
    gira(a,max,dt){this.yaw=volta(this.yaw+clamp(volta(a-this.yaw),-max*GR*dt,max*GR*dt));}
    vai(x,z,dt,modo,k=1){const dx=x-this.e.pos.x,dz=z-this.e.pos.z,q=Math.abs(volta(Math.atan2(dx,dz)-this.yaw));this.gira(Math.atan2(dx,dz),this.q?130:80,dt);this.segue(modo);const f=k*(1-.6*ss(.6,1.8,q));this.t+=dt*(f-1);this.leva(0,this.M[modo].v*dt*f);
      if((this.pas=(this.pas||0)+dt*f)>(this.q?.30:.57)){this.pas=0;this.som(this.q?'esfola':funda(this.e.pos.x,this.e.pos.z)>.05?'splash':'marteloAgua',{v:this.q?.12:.16,rate:this.q?1.3:.8,ref:3});}}

    /* ================= DECIDIR ================= */
    acorda(){if(this.est==='luta')return;this.est='luta';this.e.state='chase';this.e.alert=2;this.mede=sorte(.2,.7);}
    pensa(e,dt){if(!this.C||dt<=0||e.dead)return;dt=Math.min(dt,.05);const vivo=!player.dead&&player.zone===Zn,d=this.dist(),cl=this.clip;this.t+=dt;this.bl=Math.max(0,this.bl-dt);this.mede-=dt;e.hurtT=Math.max(0,e.hurtT-dt);for(const n in this.cd)this.cd[n]-=dt;
      if(this.est==='luta'&&(this.fala-=dt)<0){this.fala=sorte(5,11);if(!cl)this.geme(.3);}
      this.q?this.enforca(e,dt,d,vivo,cl):this.afoga(e,dt,d,vivo,cl);if(!this.e||e.dead)return;
      if(cl&&this.clip===cl&&this.t>=this.M[cl].dur-.02&&this.est!=='caido')this.fim(cl);
      if(this.est==='luta'&&vivo&&d<.64&&d>.001&&this.modo!=='rasteja'){const k=(.64-d)/d;player.pos.x+=(player.pos.x-e.pos.x)*k;player.pos.z+=(player.pos.z-e.pos.z)*k;}
      this.pula=((this.pula||0)+1)%3;if(!this.perto&&this.est!=='luta'&&this.pula)return;this.poe(dt);}
    fim(cl){const e=this.e;if(cl==='joelhos'){e.postureBroken=0;e.posture=this.T.po;}if(cl==='recolhe'){this.est='pende';this.quer=-1;e.state='patrol';const h=this.casa();this.troca(null,'parado',0,.4);this.x=h.x;this.z=h.z;return;}
      this.troca(null,this.quebrado?'rasteja':cl==='sobe'||GOLPES[this.q][cl]?'vem':'parado',0,.28);if(cl==='cai')this.mede=.3;}

    /* ===== Afogado ===== */
    noite(){return !!dayCycle.isNight;}
    afoga(e,dt,d,vivo,cl){const w=funda(e.pos.x,e.pos.z),h=this.casa(),dh=H(e.pos.x-h.x,e.pos.z-h.z);
      this.seco=w>.05||dh<4.5?Math.max(0,this.seco-dt*3):this.seco+dt*(dh>9?1.5:1);
      if(cl==='sobe'){this.some=mix(.22,0,ss(.1,1.6,this.t));if(!this.feito.a&&this.t>.6){this.feito.a=1;this.agua(1.1);}if(!this.feito.b&&this.t>2){this.feito.b=1;this.som('golfada',{v:.6,rate:.6,ref:6});}return;}
      if(this.est==='seca'){this.segue('parado',.6);if(w<=.05&&dh>=4.5&&(vivo&&d<14))return;if(this.volta===undefined||d>14||!vivo)this.est='volta';return;}
      if(this.est==='volta'){e.state='patrol';if(dh<.7){this.agua(.8);this.afunda();return;}if(vivo&&d<5&&this.seco<SECA*.4&&this.noite()){this.acorda();return;}this.vai(h.x,h.z,dt,'andar');return;}
      if(cl){this.golpe(cl,dt);return;}
      if(!vivo||!this.noite()||d>22){this.est='volta';return;}
      if(this.seco>SECA){this.est='seca';L.secou++;e.state='idle';this.troca(null,'secou',0,.9);this.geme(.6);this.modoSeco=1;return;}
      const a=Math.abs(this.ang()),n=this.mede<0&&!(vez>0)&&a<.5?d<1.55?(!(this.cd.martelo>0)&&Math.random()<.55?'martelo':'varre'):d>1.5&&d<2.9&&!(this.cd.golfa>0)?'golfa':null:null;
      if(n){this.ataca(n,{martelo:3.2,varre:0,golfa:9}[n]);return;}if(d>1.25)this.vai(player.pos.x,player.pos.z,dt,'vem',d>5?1.5:1.15);else{this.gira(this.yaw+this.ang(),70,dt);this.segue('parado',.35);}}
    /* debaixo da água ninguém o vê nem mira nele */
    afunda(){const h=this.casa(),i=enemies.indexOf(this.e);if(i>=0)enemies.splice(i,1);if(lockTarget===this.e)lockTarget=null;this.est='fundo';this.x=h.x;this.z=h.z;this.yaw=h.yaw;this.modo='parado';this.clip=null;this.bl=0;this.seco=0;this.C.g.visible=false;this.e.pos.set(h.x,0,h.z);}
    emerge(){const e=this.e;if(!enemies.includes(e))enemies.push(e);this.C.g.visible=true;this.est='luta';e.state='chase';e.alert=2;this.p=null;this.clip='sobe';this.t=0;this.feito={};this.some=.22;this.mede=.5;this.yaw=volta(Math.atan2(player.pos.x-this.x,player.pos.z-this.z));this.som('bolhas',{v:.8,rate:.6,ref:8,prio:1});V8.ameacaDe&&V8.ameacaDe(this.x,this.z);this.poe(0);}
    agua(f){const x=this.e.pos.x,z=this.e.pos.z,y=Math.max(chao(x,z),AG)+.05;spawnBurst(x,y,z,0x6f7a70,10+f*12|0);this.som('splash',{v:Math.min(1,.5*f+.2),rate:.6,ref:7,prio:1});}

    /* ===== Enforcado ===== */
    enforca(e,dt,d,vivo,cl){const h=this.casa(),dj=H(player.pos.x-h.x,player.pos.z-h.z);
      if(this.est==='caido'){this.t=Math.min(this.t,this.M.cai.dur-.65);if(vivo&&(V8.furtivo.sente(e,d,0,3,3,5.5)||d<2)){this.acorda();this.som('torce',{v:.6,rate:.5,ref:5});}return;}
      if(this.est==='pende'){if(cl)return;if((this.fala-=dt)<0){this.fala=sorte(5,10);if(d<18)this.som('corda',{v:.28,rate:sorte(.6,.8),ref:5});}
        /* depois de recolhido, espera o jogador sair debaixo */if(this.quer<0){if(dj>4)this.quer=0;return;}if(vivo&&dj<1.45*RG&&!L.L.some(o=>o.q&&o!==this&&o.e&&!o.e.dead&&o.est==='luta')&&(this.quer+=dt)>.12){this.quer=0;L.desceu++;this.acorda();this.toca('desce',.12);this.som('corda',{v:1,rate:.7,ref:7,prio:2});}else if(dj>1.7*RG)this.quer=0;return;}
      if(cl){if(cl==='recolhe'){if(!this.feito.s){this.feito.s=1;this.som('corda',{v:.8,rate:.5,ref:7});}const k=1-Math.exp(-dt*4);this.x+=(h.x-e.pos.x)*k;this.z+=(h.z-e.pos.z)*k;return;}
        if(cl==='cai'&&!this.feito.q&&this.t>.6){this.feito.q=1;this.som('queda',{v:1,rate:.9,ref:8});this.som('galho',{v:.9,rate:1.1,ref:8});}
        if(cl==='desce'&&this.t<.80&&vivo){/* mira até soltar */const q=H(player.pos.x-e.pos.x,player.pos.z-e.pos.z);this.gira(this.yaw+this.ang(),160,dt);}this.golpe(cl,dt);return;}
      if(!vivo||d>30&&!this.preso){this.est=this.preso?'luta':'caido';if(!this.preso){this.troca('cai',null,2.35,.4);return;}}
      if(this.quebrado){if(d<1.35&&this.mede<0&&Math.abs(this.ang())<.7){this.ataca('tornozelo',2.4);return;}if(d>1.0)this.vai(player.pos.x,player.pos.z,dt,'rasteja');else this.gira(this.yaw+this.ang(),50,dt);return;}
      if(this.preso&&(!vivo||dj>LIM+1.9*RG)){/* fora do alcance: puxa uma vez, espera, e a corda o leva de volta */
        if(this.fimC&&!this.puxou&&vivo){this.puxou=1;L.tranco++;this.toca('tranco',.08);this.som('corda',{v:1,rate:.9,ref:8,prio:1});return;}
        /* sem alcançar o fim da corda, desiste mais tarde */this.longe=(this.longe||0)+dt*(this.fimC?1:.35);if(this.longe>3.2){const q=H(h.x-e.pos.x,h.z-e.pos.z);if(q>.45){this.vai(h.x,h.z,dt,'andar',1.4);return;}this.longe=0;this.puxou=0;L.recolheu++;this.toca('recolhe',.3);return;}
        if(!this.fimC&&vivo)this.vai(player.pos.x,player.pos.z,dt,'vem');else{this.gira(this.yaw+this.ang(),90,dt);this.segue('parado_');}return;}
      this.longe=0;this.puxou=0;const a=Math.abs(this.ang()),n=this.mede<0&&!(vez>0)&&a<.5&&d<1.75?d<1.35&&(Math.random()<.5||this.cd.enlaca>0)?'chicote':!(this.cd.enlaca>0)?'enlaca':null:null;
      if(n){this.ataca(n,n==='enlaca'?2.6:0);return;}if(d>1.05&&!(this.fimC&&d>1.7))this.vai(player.pos.x,player.pos.z,dt,'vem',1);else{this.gira(this.yaw+this.ang(),110,dt);this.segue('parado_',.3);}}
    corta(){L.cortadas|=this.bit;this.cortada=true;const am=this.P.amarra[this.k];am.visible=false;V8.som('corda',am.parent.position.x,am.parent.position.z,{v:1,rate:1.3,ref:8});V8.som('chicote',this.e.pos.x,this.e.pos.z,{v:.7,rate:.8,ref:8});this.corda.P=this.corda.P.length?this.corda.P:[];
      if(this.est==='pende'){this.quebrado=1;this.est='luta';this.e.hp=Math.min(this.e.hp,Math.round(this.T.hp*.45));this.toca('cai',.08);}else if(this.est==='luta'&&!L.aviso){L.aviso=1;flashPrompt('A corda soltou. Ele também.');}saveGame();}

    /* ================= GOLPES ================= */
    ataca(n,c){this.cd[n]=c;vez=sorte(.35,.8);this.toca(n,.16);this.geme(.55);}
    golpe(cl,dt){const g=GOLPES[this.q][cl];if(!g)return;const[a,b,pct,tipo,raio,tira,o]=g,m=this.M[cl];if(cl!=='desce'&&this.t<a-.2)this.gira(this.yaw+this.ang(),this.q?110:75,dt);
      if(this.t>a-.35&&this.t<a+.05&&m.alvo&&tipo!=='jorro'){const f=this.dist()-m.alvo;if(f>0)this.leva(0,Math.min((cl==='desce'?2.4:1.5)*dt,f));}
      if(this.t<a){this.ponta=null;return;}if(!this.feito.s){this.feito.s=1;if(tipo==='jorro'){this.som('golfada',{v:.9,rate:.7,ref:7});}else this.som('asas',{v:.5,rate:this.q?.9:.6,ref:5});}
      if(tipo==='jorro'&&this.t<b){const p=this.pt('cabeca',0,1.575,.12),s=Math.sin(this.yaw),c=Math.cos(this.yaw);for(let i=0;i<2;i++)V8.particula(p.x,p.y,p.z,{l:sorte(.4,.7),v:[s*sorte(3,4.6)+sorte(-.5,.5),sorte(-.4,.7),c*sorte(3,4.6)+sorte(-.5,.5)],g:7,s:.05,s1:.12,a:.7,c:[.24,.27,.22]});}
      if(cl==='martelo'&&!this.feito.c&&this.t>1.10){this.feito.c=1;this.som('marteloAgua',{v:1,rate:.7,ref:9,prio:1});const p=this.pt('maoE',0,0,0,1);spawnBurst(p.x,chao(p.x,p.z)+.05,p.z,0x5f675c,18);if(this.dist()<6)camShake=Math.max(camShake,.16);}
      if(cl==='desce'&&!this.feito.c&&this.t>.99){this.feito.c=1;this.som('queda',{v:.9,rate:.9,ref:7});}
      if(this.bateu||this.t>b+dt)return;this.poe(0);this.C.g.updateMatrixWorld(true);if(!this.pega(tipo,raio)||player.rollT>0)return;this.bateu=1;this.fere(pct,tira,o,tipo,cl);}
    /* ponto do corpo no mundo: j=1, a própria junta */pt(n,x,y,z,j){return(j?this.C.pos[n].clone():this.C.ponto(n,[x,y+(this.q&&n==='cabeca'?.1:0),z])).applyMatrix4(this.C.g.matrixWorld);}
    pega(tipo,r){const x=player.pos.x,z=player.pos.z,y=chao(x,z);if(tipo==='jorro'){const m=this.pt('cabeca',0,1.575,.12),d=H(m.x-x,m.z-z);return d<2.9*RG&&Math.abs(volta(Math.atan2(x-m.x,z-m.z)-this.yaw))<.34;}
      const g=tipo==='maos'?[this.pt('garraE',0,0,0,1),this.pt('garraE',0,0,0,1).lerp(this.pt('anteE',0,0,0,1),.5),this.pt('maoD',0,0,0,1)]:tipo==='maoE'?[this.pt('garraE',0,0,0,1),this.pt('maoE',0,0,0,1),this.pt('anteE',0,0,0,1)]:tipo==='cabeca'?[this.pt('cabeca',0,1.60,.10),this.pt('cabeca',0,1.70,.04)]:tipo==='garra'?[this.pt('garraE',0,0,0,1)]:[this.pt('peito',0,0,0,1),this.pt('maoE',0,0,0,1),this.pt('maoD',0,0,0,1),this.pt('peE',0,0,0,1)],A=this.ponta||g;this.ponta=g;
      for(let i=0;i<g.length;i++)for(let k=1;k<=4;k++){const q=A[i].clone().lerp(g[i],k/4);if(H(q.x-x,q.z-z)<r&&q.y>y-.15&&q.y<y+2.05)return true;}return false;}
    fere(pct,tira,o,tipo,cl){const e=this.e,p=player.pos,dx=p.x-e.pos.x,dz=p.z-e.pos.z,q=H(dx,dz)||1,nome=this.T.n,frente=Math.abs(volta(Math.atan2(-dx,-dz)-player.yaw))<1.4;L.acertos++;
      if(parryT>0&&frente&&(cl==='varre'||cl==='enlaca'||cl==='chicote')){damagePlayer(1,{attackerName:nome});this.som('tabua',{v:.9,rate:1});this.quebra();return;}
      parryT=0;V8.danoDe&&V8.danoDe(e.pos.x,e.pos.z);let d=V8.vidaRef()*pct/100;const molha=k=>{if(o.molha){player.wet=Math.min(100,(player.wet||0)+k);if(!L.avisoM){L.avisoM=1;flashPrompt('Água de lagoa, gelada. A roupa pesa.');}}};
      if(player.blocking&&player.st>0&&frente){player.st-=player.maxSt*tira;this.som(tipo==='jorro'?'splash':'tabua',{v:.8,rate:.8});hitStopT=Math.max(hitStopT,.03);molha(25);if(player.st<=0){player.st=0;player.blocking=false;player.hurtT=.8;d*=.6;}else d*=.18;if(o.joga)emp={x:dx/q*o.joga*.6,z:dz/q*o.joga*.6,t:.3};const b=player.blocking;player.blocking=false;if(d>=1)damagePlayer(d,{trueDmg:true,attackerName:nome});player.blocking=b;return;}
      damagePlayer(Math.max(1,d),{trueDmg:true,attackerName:nome});molha(60);hitStopT=Math.max(hitStopT,.05);camShake=Math.max(camShake,.08+pct*.008);this.som(tipo==='cabeca'?'morde':tipo==='jorro'?'splash':'queda',{v:.7,rate:.8});
      if(o.prende){player.hurtT=Math.max(player.hurtT,o.prende);emp={x:-dx/q*.5,z:-dz/q*.5,t:.3};}else if(o.joga){player.hurtT=Math.max(player.hurtT,.5);emp={x:dx/q*o.joga*1.4,z:dz/q*o.joga*1.4,t:.3};}}

    /* ================= LEVAR GOLPE ================= */
    quebra(){const e=this.e;e.posture=this.T.po;if(this.quebrado)return;e.postureBroken=2.9;this.toca('joelhos',.10);this.som('queda',{v:.7,rate:.8});}
    leva_(dano){const e=this.e,cl=this.clip,fogo=player.weapon==='tochaArma'&&player.torch>0,seco=this.est==='seca',novo=this.est==='pende'||this.est==='caido';if(this.est==='ausente'||this.est==='fundo')return;
      let d=Math.max(1,Math.round(dano*(seco?1.8:novo?1.5:1)*(fogo?this.q?1.5:.7:1)));{const h=e.hp;e.hp=h+1e5;_de(e,d,0);d=h+1e5-e.hp;e.hp=h;}
      this.som(this.q?'galho':'rasga',{v:.5,rate:this.q?.8:.6});if(!this.q){const p=this.pt('peito',0,0,0,1);spawnBurst(p.x,p.y,p.z,0x66705f,8);}
      if(e.hp-d<=0){this.morre();return;}e.hp-=d;e.hurtT=.12;if(this.est==='caido')this.acorda();if(this.est==='volta'||seco&&this.seco<SECA*.5)this.est='luta';
      if(this.est==='pende'){/* atingido no ar: desce */if(!cl){this.acorda();L.desceu++;this.toca('desce',.12);}return;}if(this.quebrado||seco||cl==='sobe'||cl==='desce'||cl==='recolhe')return;
      if(e.postureBroken>0&&cl!=='joelhos'){this.quebra();return;}if(cl==='joelhos')return;if(player.atkHeavy||d>=e.maxHp*(this.q?.2:.28)&&!GOLPES[this.q][cl])this.toca('dano',.06,.18);}
    morre(){const e=this.e;L.mortos|=this.bit;this.est='morto';this.mT=0;e.hp=1;_de(e,9999,0);if(!e.dead)e.dead=true;e.state='idle';if(lockTarget===e)lockTarget=null;if(this.quebrado)this.clip=this.clip||null;else this.toca('morte',.10);this.geme(.7);if(!this.q)this.agua(1);saveGame();}
    acaba(dt){this.mT+=dt;if(this.mT>12)return;this.bl=Math.max(0,this.bl-dt);if(this.quebrado){if(this.mT<1.2&&!this.clip){this.t+=dt*.4*(1-this.mT/1.2);this.poe(dt);}else if(this.mT<9)this.fio(dt);return;}this.t=Math.min(this.M.morte.dur-.01,this.t+dt);if(!this.feito.q&&this.t>1.5){this.feito.q=1;this.som('queda',{v:.9,rate:.8,ref:6});if(!this.q)this.agua(.7);}this.poe(dt);}
    quadro(){const l=camera.position.distanceTo(this.C.g.position)<(this.perto?22:20);if(l!==this.perto){this.perto=l;this.C.detalhe(l?0:1);}}
  }
  /* de pé, esperando o golpe: a ponta do pé no chão, o corpo pendendo da corda */
  {const E=MOV[1],b=E.andar.f(0);E.parado_={n:'Pende da corda',dur:19,laco:1,f:t=>{const a=E.enlaca.f(0),s=Math.sin(t*1.3),c=Math.sin(t*.8+1);return{...a,bacia:[a.bacia[0]+.02*s,a.bacia[1],a.bacia[2]+.012*c],rb:[a.rb[0],a.rb[1]+3*c,a.rb[2]+2*s],cabeca:[a.cabeca[0]+2*c,a.cabeca[1],a.cabeca[2]+3*s]};}};}

  /* ================= MONTAR ================= cada lugar vem quando alguém chega a 150 m; some a 240 */
  const bytes=t=>{const s=atob(t),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u;},folga=()=>new Promise(r=>setTimeout(r));
  const texturas=()=>comum||(comum=(async()=>{const[A,Q,R]=await Promise.all([__pacote('mortos'),__pacote('cavaleiro'),__pacote('vazios')]),TL=new THREE.TextureLoader(),tx=async(u,cor,rep=1)=>{const x=await V8.umaSo(u,cor,rep);if(rep)x.wrapS=x.wrapT=THREE.RepeatWrapping;x.anisotropy=4;x.colorSpace=cor?THREE.SRGBColorSpace:THREE.NoColorSpace;return x;},par=(D,n,c=1)=>Promise.all([tx(D[n+'-c'],c),tx(D[n+'-n'],0)]);
    const N=['aco','sarja','elos','couro','pedra','feltro','canhamo','linho','espinha','viga'],r=await Promise.all(N.map((n,i)=>par(i<5?Q:R,n,n==='aco'||n==='elos'?0:1))),TX={gente:await tx(R.gente,1,0)};N.forEach((n,i)=>{if(i<3)TX[n]=r[i];else{TX[n+'-c']=r[i][0];TX[n+'-n']=r[i][1];}});return{A,TX};})());
  raiz=new THREE.Group();raiz.userData.keep=true;scene.add(raiz);
  for(let i=LU.margem?0:2;i<4;i++)L.L.push(new Morto(i));
  for(const n in LU)L.B[n]={n,P:LU[n],fase:0,ok:0,fora:1,L:L.L.filter(a=>a.P===LU[n])};
  const monta=n=>{const b=L.B[n];if(b.fase)return b.pronta;b.fase=1;const t0=performance.now();return b.pronta=(async()=>{const{A,TX}=await texturas();await folga();const g=b.g=new THREE.Group(),q=n==='arvore'?1:0;g.visible=false;g.userData.keep=true;raiz.add(g);if(q)b.P.monta(g,TX,await V8.gundar.desempacota(bytes(A.arvore)));
      const M=G.materias(TX,q),partes=await V8.gundar.desempacota(bytes(A['corpo-'+q])),E=new Int16Array(await new Response(new Blob([bytes(A['borda-'+q])]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()),N=E.length/4,mc=q?G.fazCorda(TRES):null;if(mc)mc.userData.v8a=true;
      for(const a of b.L){await folga();const c=a.C=new G.Corpo(G.OSSOS[q]);c.q=q;for(const s of'ED'){c.polos['braco'+s]=V(0,0,-1);c.polos['coxa'+s]=V(0,0,1);}c.veste(partes,M);c.sombra.forEach((h,j)=>{if(!/pele|camisa|calca/.test(c.longe[j].name))c.g.remove(h);});
        let v=0;const k_=[0,0],J=[c.malhas,c.longe];for(const p of partes){const m=p.P.length/3,z=new Float32Array(m*4);for(let k=0;k<m;k++,v++)for(let s=0;s<4;s++)z[k*4+s]=E[s*N+v]/32767*3;J[p.l][k_[p.l]++].geometry.setAttribute('aE',new THREE.BufferAttribute(z,4));}
        c.raiz=V(0,.96,0);c.g.scale.setScalar(a.E);c.g.traverse(o=>{o.userData.keep=true;});g.add(c.g);if(q){a.corda=new G.Corda(TRES,mc,{n:20,elo:.10});a.corda.m.userData.keep=true;a.corda.m.position.set(b.P.X,b.P.y,b.P.Z);a.corda.m.rotation.y=b.P.yaw;g.add(a.corda.m);}a.nasce();}
      if(COPIA)V8.tinge(L,g);try{await renderer.compileAsync(g,camera,scene);}catch(x){}b.ms=performance.now()-t0|0;L.ms=Math.max(L.ms,b.ms);b.ok=1;L.ok|=q?2:1;})().catch(x=>{console.error('Mortos',x);L.erro=String(x&&x.stack||x);});};

  /* ================= TEMPO ================= */
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);tique(dt);};
  function tique(dt){const fo=player.zone!==Zn;if(dt>0){dt=Math.min(dt,.05);vez-=dt;vj=mix(vj,Math.min(9,H(player.pos.x-px,player.pos.z-pz)/dt),Math.min(1,dt*6));px=player.pos.x;pz=player.pos.z;}
    for(const n in L.B){const b=L.B[n],D=fo?1e9:H(player.pos.x-b.P.X,player.pos.z-b.P.Z);if(!b.fase){if(D<150)monta(n);continue;}if(!b.ok)continue;b.g.visible=D<240;if(D>=240){if(!b.fora){b.fora=1;for(const a of b.L)a.tira();}continue;}if(b.fora){b.fora=0;for(const a of b.L)a.nasce();}if(dt<=0)continue;
      for(const a of b.L){if(!a.e)continue;if(a.est==='fundo'){/* à noite, alguém perto da água */if(a.e&&!player.dead&&a.noite()&&H(player.pos.x-a.x,player.pos.z-a.z)<8.5*RG&&(a.quer+=dt)>.4+a.k*2.2){a.quer=0;a.emerge();}continue;}
        if(!a.e.dead&&!enemies.includes(a.e))enemies.push(a.e);if(a.e.dead){if(a.est!=='morto')a.morre();a.acaba(dt);}a.quadro();}}
    if(dt>0&&emp){player.pos.x+=emp.x*dt;player.pos.z+=emp.z*dt;emp.x*=1-dt*4;emp.z*=1-dt*4;collide(player.pos,.55,Zn);if((emp.t-=dt)<=0)emp=null;}}

  /* ================= O QUE FICA ================= */
  const ACHA=['Na bolsa, pedras de rio. Alguém contou quantas eram precisas.','A camisa tem remendo bem feito, de quem era esperado em casa.','Na tábua, três riscos queimados: ladrão de estrada. As mãos têm calo de arado.','O laço foi feito por quem sabia. O nó dos punhos, por quem tremia.'],
    morto=n=>L.B[n].L.find(a=>a.est==='morto'&&a.e&&a.mT>2.5&&!(L.revistados&a.bit)&&H(player.pos.x-a.e.pos.x,player.pos.z-a.e.pos.z)<2.3);
  for(const n in LU)Object.assign(addInteract(Zn,LU[n].X,LU[n].Z,40,'Revistar o morto',()=>{const a=morto(n);if(!a)return;L.revistados|=a.bit;const v=a.q?4+(Math.random()*8|0):6+(Math.random()*10|0);player.coins+=v;showDialogue(a.T.n,ACHA[a.i]+' E '+v+' Lume.');saveGame();},{cond:()=>L.B[n].ok&&!!morto(n)}),{dono:L,lugM:n});
  {const P=LU.arvore,B=L.B.arvore,m=P.mundo(G.PE[0]-.45,G.PE[2]+.35),alvo=()=>B.L.find(a=>a.e&&!a.e.dead&&!a.cortada);Object.assign(addInteract(Zn,m.x,m.z,1.9,'Cortar a corda',()=>{const a=alvo();if(!a)return;V8.faz('cortando a corda',1.2,()=>{if(a.e&&!a.e.dead&&!a.cortada)a.corta();},'corda');},{cond:()=>B.ok&&!!alvo()}),{dono:L,lugM:'arvore',corta:[G.PE[0]-.45,G.PE[2]+.35]});}
  const _de=COPIA?COPIA.de:damageEnemy;if(!COPIA)damageEnemy=function(e,dano,k){if(!e.mt||e.mt.e!==e||e.mt.fam!=='morto')return _de(e,dano,k);if(!e.dead)e.mt.leva_(dano);};

  /* ================= EMPRESTAR ================= n = 'margem' ou 'arvore'. A árvore vai junto com quem pende dela */
  L.leva=(n,F,faltam=0)=>{const b=L.B[n];if(!COPIA||L.levado||!b||b.fase&&!b.ok||L.erro)return false;L.levado=n;const P=b.P,s0=n==='arvore'?2:0;Object.assign(P,{X:F.X,Z:F.Z,yaw:F.yaw});L.mortos=faltam<<s0;L.revistados=L.cortadas=0;const poe=()=>{if(P.assenta)P.assenta();for(const a of b.L){a.lar=null;if(a.corda){a.corda.m.position.set(P.X,P.y,P.Z);a.corda.m.rotation.y=P.yaw;}}};for(const a of b.L)a.tira();b.fora=1;poe();for(const q of interactables)if(q.dono===L&&q.lugM===n){const m=q.corta?P.mundo(...q.corta):P;q.x=m.X??m.x;q.z=m.Z??m.z;}if(!b.fase)monta(n);return L;};
  L.devolve=()=>{const n=L.levado,b=L.B[n];if(!COPIA||!n)return;L.levado=0;for(const a of b.L){a.tira();if(a.C)a.C.g.visible=false;}if(b.g)b.g.visible=false;Object.assign(b.P,{X:1e8,Z:1e8});b.fora=1;if(b.P.tronco)b.P.tronco.x=1e8;for(const q of interactables)if(q.dono===L&&q.lugM===n)q.x=q.z=1e8;};
  L.feito=()=>L.levado==='arvore'?L.mortos>>2&3:L.mortos&3;

  /* ================= GUARDAR ================= */
  const CH=['mortos','revistados','cortadas'],_se=V8.saveExtra;if(!COPIA)V8.saveExtra=()=>({..._se(),mortos:Object.fromEntries(CH.map(n=>[n,L[n]]))});
  const _ax=V8.applyExtra;if(!COPIA)V8.applyExtra=d=>{_ax(d);const q=d&&d.mortos||{};for(const n of CH)L[n]=+q[n]||0;emp=null;for(const n in L.B)if(L.B[n].ok&&!L.B[n].fora)for(const a of L.B[n].L)a.nasce();};
  /* para os testes */Object.assign(L,{monta,quem:()=>player,bate:(a,d,p)=>{player.atkHeavy=!!p;damageEnemy(a.e,d,0);player.atkHeavy=false;},apara:t=>{parryT=t;},chao,GOLPES,LIM,SECA,item:l=>interactables.filter(q=>q.label===l),hora:h=>{dayCycle.hour=h;}});
  return L;
});
