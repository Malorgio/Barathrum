/* ---------- MEMÓRIA, ECO E REMORSO: A PENA, A LUTA E A DEVOLUÇÃO ----------
   Ficha em docs/CRIATURAS.md. Corpo de névoa em 88zi, lugares em 16zf e 88zj.
   Só aparecem no escuro ou no nevoeiro. Repetem um gesto. Atacam quem pega o que é deles, quem demora e quem fere. Devolver encerra a pena: eles vão, o que guardavam fica.
   Desfeito à espada, volta na outra noite: a pena continua. Sem marcador e sem missão. */
if(V8.penas&&V8.fantasma)V8.molde('fantasmas',COPIA=>{
  /* a cópia é uma alma só, sem pena, sem cenário e sem o que devolver: qual diz qual das três */const qual=COPIA?COPIA.q|0:-1,quais=COPIA?[qual]:[0,1,2];
  const G=V8.fantasma,PL=COPIA?[0,1,2].map(()=>V8.nenhures({A:0,R:8})):V8.penas,{V,mix,clamp,ss}=V8.gundar,{MOV,ESCALAS,poseF,LUA,U}=G,H=Math.hypot,PI=Math.PI,GR=PI/180,Zn='vila',RG=V8.REGUA;
  const volta=a=>((a+PI)%(2*PI)+2*PI)%(2*PI)-PI,sorte=(a,b)=>a+(b-a)*Math.random(),chao=(x,z)=>groundH(x,z);
  const rumo=(a,b)=>{const g=(Math.atan2(b.X-a.X,-(b.Z-a.Z))/GR+382.5)%360/45|0;return['ao norte','a nordeste','a leste','a sudeste','ao sul','a sudoeste','a oeste','a noroeste'][g];};
  const TIPO=[{n:'Memória',hp:70,vel:1.7,parte:2.5,laco:'m_espera',golpe:'m_golpe',dano:'m_dano',dev:'m_devolve',coisa:'um toco de vela',p:[3.4,2.6],lume:45,
      fala:['«Ele disse antes do escuro.»','«É você? Chega mais perto da luz.»','«Eu espero. Eu disse que esperava.»'],vira:'«Você voltou.»',
      acha:'Um toco de cera com marca de dente. Alguém guardou para a volta.',
      fim:()=>'A luz ficou acesa na beira da estrada. Na base da candeia, riscado a prego: «Para Tomé achar a casa.» Ela contou que Tomé foi para a batalha, '+rumo(PL[0],PL[1])+' daqui. Embaixo da candeia, '},
    {n:'Eco',hp:120,vel:1.9,parte:2.2,laco:'e_batalha',golpe:'e_golpe',dano:'e_dano',dev:'e_devolve',coisa:'a ponta de uma espada',p:[-4.2,3.0],lume:70,
      fala:['«Fecha a linha! Fecha!»','«Quem está atrás de mim?»','«Mais uma vez. Só mais uma.»'],vira:'«Fecha a linha!»',
      acha:'Dois palmos de lâmina, partida em dente. Quem a levou não saiu daqui.',
      fim:()=>'A espada ficou em pé, inteira na terra. No cabo, um nome: Tomé. Ele perguntou se a candeia ainda estava acesa. Disse também que o capitão que mandou avançar vive de joelhos num cruzeiro, '+rumo(PL[1],PL[2])+' daqui. Na bainha, '},
    {n:'Remorso',hp:160,vel:.95,parte:2.2,laco:'r_pena',golpe:'r_golpe',dano:'r_dano',dev:'r_devolve',coisa:'uma chave de ferro',p:[3.6,3.2],lume:95,
      fala:['«Eu mandei. Fui eu que mandei.»','«Trinta e um. Eu contei.»','«Não solta. Não é para soltar.»'],vira:'«Deixa isso aí!»',
      acha:'Uma chave de argola. Está limpa: alguém a jogou fora muitas vezes, e muitas vezes voltou para ver se estava aqui.',
      fim:()=>'A lápide ficou de pé. Tem trinta e um riscos e um nome só, o dele, raspado. Ele pediu que você não rezasse por ele, e sim por quem espera na estrada, '+rumo(PL[2],PL[0])+' daqui. No pé da pedra, '}];
  const L=(COPIA?{}:V8).fantasmas={L:[],ok:0,ms:0,tem:0,fim:0,volta0:0,volta1:0,volta2:0,acertos:0,ecos:0};
  let raiz=null,fase=0,emp=null,EC=null,CO=null,MS=null,cen=null,rel=0,halo=null,poca=null;const baixa=[];
  const escuro=()=>L.sempre||dayCycle.isNight||weather.cur&&weather.cur.fog>.0105,agora=()=>gameDay+(dayCycle.hour||0)/24;
  const joga=(x,z,f)=>{emp={x:x*f,z:z*f,t:.3};};
  /* dx,dz = para onde ia o golpe; o.nevoa atravessa o escudo */
  const fere=(pct,o,x,z,a)=>{const nome=a.T.n,q=H(x,z)||1,dx=x/q,dz=z/q,frente=Math.abs(volta(Math.atan2(-dx,-dz)-player.yaw))<1.3,p=player.pos;L.acertos++;
    if(o.apara&&parryT>0&&frente){damagePlayer(1,{attackerName:nome});V8.som('metal',p.x,p.z,{v:.9,rate:1.35});return'aparou';}parryT=0;V8.danoDe&&V8.danoDe(p.x-dx*5,p.z-dz*5);let d=V8.vidaRef()*pct/100;
    if(!o.nevoa&&player.blocking&&player.st>0&&frente){player.st-=player.maxSt*o.tira;V8.som(o.pedra?'tabua':'metal',p.x,p.z,{v:.8,rate:o.pedra?.7:1.1});if(player.st<=0){player.st=0;player.blocking=false;player.hurtT=.7;d*=.5;}else d*=.12;joga(dx,dz,o.pedra?3:1);const b=player.blocking;player.blocking=false;if(d>=1)damagePlayer(d,{trueDmg:true,attackerName:nome});player.blocking=b;return'bloqueou';}
    const b=player.blocking;if(o.nevoa)player.blocking=false;if(d>=1)damagePlayer(d,{trueDmg:true,attackerName:nome});if(o.nevoa){player.blocking=b;/* o frio dela fica */player.st=Math.max(0,player.st-player.maxSt*.35);if(isFinite(player.cold))player.cold=Math.min(100,player.cold+14);}
    hitStopT=Math.max(hitStopT,.04);camShake=Math.max(camShake,.08+pct*.008);V8.som(o.nevoa?'asas':o.pedra?'tabua':'morde',p.x,p.z,{v:.6,rate:o.nevoa?.5:1});joga(dx,dz,o.pedra?5:.8);return'feriu';};
  const RET=['bacia','peE','peD','maoD','maoE'],desl=(p,x,z)=>{const q={...p};for(const c of RET){const a=p[c].slice();a[0]+=x;a[2]+=z;q[c]=a;}return q;};
  const junto=(a,b,k)=>{const q={};for(const c in b)q[c]=a[c]?b[c].map((v,i)=>mix(a[c][i]??v,v,k)):b[c];return q;};

  class Alma{
    constructor(i){this.i=this.q=i;this.T=TIPO[i];this.P=PL[i];this.S=ESCALAS[i]*RG;this.est='longe';this.pres=0;}
    get bit(){return 1<<this.i;}get temCoisa(){return!!(L.tem&this.bit);}
    get ax(){return this.x_-player.pos.x;}get az(){return this.z_-player.pos.z;}dist(){return H(this.ax,this.az)/RG;}ang(){return volta(Math.atan2(-this.ax,-this.az)-this.yaw);}
    som(n,o){V8.som(n,this.x_,this.z_,o);}
    casa(){Object.assign(this,{x:this.P.X,z:this.P.Z,x_:this.P.X,z_:this.P.Z,yaw:this.P.yaw,t:this.i*2.3,clip:null,p:null,ant:null,bl:0,bd:.2,feito:{},esp:0,cd:1.5,fala:sorte(3,7),hp:this.T.hp,rastro:[],pe:null,so:0,novo:1});}
    posa(){const m=MOV[this.clip||this.T.laco];let p;if(this.clip)p=m.f(Math.min(this.t,m.dur));else if(this.est==='pena')p=m.f(this.t%m.dur);else{/* desliza: o corpo pende para onde vai */p=MOV[this.T.golpe].f(0);p={...p,bacia:[p.bacia[0],p.bacia[1]+.018*Math.sin(this.t*2.1)+(this.q===2?0:.05),p.bacia[2]],rb:[p.rb[0]+7*(this.vai_||0),p.rb[1],p.rb[2]]};if(this.q===2&&this.pe){const s=Math.sin(this.yaw),c=Math.cos(this.yaw),dx=(this.pe[0]-this.x)/this.S,dz=(this.pe[1]-this.z)/this.S,x=dx*c-dz*s-p.bacia[0],z=dx*s+dz*c-p.bacia[2];let a=Math.atan2(x,z)/GR;if(a<-4)a+=360;p.pd=[a,H(x,z),.12,-78,0];}}
      if(this.bl>0&&this.ant)p=junto(this.ant,p,ss(0,1,1-this.bl/this.bd));return p;}
    leva(x,z){const s=Math.sin(this.yaw),c=Math.cos(this.yaw);this.x+=(x*c+z*s)*this.S;this.z+=(-x*s+z*c)*this.S;}
    troca(clip,t=0,bd=.2){const a=this.p;if(a)this.leva(a.bacia[0],a.bacia[2]);this.clip=clip;this.t=t;this.bl=0;if(this.q===2)this.guardaPedra();const n=this.posa();if(a){this.leva(-n.bacia[0],-n.bacia[2]);this.ant=desl(a,n.bacia[0]-a.bacia[0],n.bacia[2]-a.bacia[2]);this.bl=this.bd=bd;}this.feito={};this.ponta=null;}
    guardaPedra(){if(this.C.pos){const o=this.C.pos.obj;if(o){const w=o.clone().applyMatrix4(this.C.g.matrixWorld);this.pe=[w.x,w.z];}}}
    ponto(n,v){return this.C.pos[n].clone().add(v?v.clone().applyQuaternion(this.C.rotDe(n)):V(0,0,0)).applyMatrix4(this.C.g.matrixWorld);}
    poe(dt=0){const p=this.p=this.posa(),b=p.bacia,s=Math.sin(this.yaw),c=Math.cos(this.yaw),S=this.S,C=this.C,F=C.F;this.x_=this.x+(b[0]*c+b[2]*s)*S;this.z_=this.z+(-b[0]*s+b[2]*c)*S;C.g.position.set(this.x,mix(chao(this.x,this.z),chao(this.x_,this.z_),.5),this.z);C.g.rotation.y=this.yaw;C.livre={};poseF(C,p);C.aplica();
      if(this.e){this.e.pos.set(this.x_,0,this.z_);this.e.yaw=this.yaw;}
      F.uDe.value=p.de[0];F.uSo.value=Math.max(p.so[0],this.so);F.uAl.value=this.pres;F.uOr.value.copy(C.g.position);const w=C.pos.peito.clone();w.y=p.ra[0];w.z+=.10;w.applyMatrix4(C.g.matrixWorld);F.uRa.value.set(w.x,w.y,w.z,p.ra[1]*S);F.uPe.value=(this.q===2&&p.bacia[1]<.7?.10:.46)*S;
      if(this.q===0){const f=this.ponto('obj');f.y-=.27*S;MS.pavio.emissiveIntensity=p.li[0]*7;const k=p.li[0]*(1+.08*Math.sin(rel*23)+.06*Math.sin(rel*37));LUA.luz.value.set(f.x,f.y,f.z,k*.9);halo.visible=poca.visible=k>.02;halo.position.copy(f);poca.position.set(f.x,chao(f.x,f.z)+.05,f.z);halo.material.uniforms.uK.value=k;}
      if(this.q===2){const h=this.ponto('garraE');h.y-=.03;CO.poe(h,this.ponto('obj',V(0,0,.05)),chao,p.co[0]);}
      for(const o of C.panos){if(this.novo){this.anc=V(this.P.X,this.P.A,this.P.Z);const T=new THREE.Matrix4().makeTranslation(-this.anc.x,-this.anc.y,-this.anc.z);o.quadro=k=>T.clone().multiply(k.g.matrixWorld);o.m.position.copy(this.anc);o.m.updateMatrixWorld(true);}o.solo=chao(this.x_,this.z_)-this.anc.y;if(this.novo)o.poe(C);else if(dt>0)o.anda(C,Math.min(dt,.034));}this.novo=0;
      if(this.q===1&&this.perto){if(dt>0)EC.grava(rel);EC.poe(rel,p.el[0]*this.pres*(1-Math.min(1,p.so[0]))*(1-this.so));}}
    ve(b){this.C.g.visible=b;for(const o of this.C.panos)o.m.visible=b&&!this.oco;if(this.q===2)CO.m.visible=b;if(this.q===0&&!b){halo.visible=poca.visible=false;LUA.luz.value.w=0;}if(this.q===1&&(!b||!this.perto))EC.L.forEach(l=>l.g.visible=false);}
    nasce(){if(this.e)return;const T=this.T;this.e={k:{g:this.C.g},pos:new THREE.Vector3(this.x_,0,this.z_),home:new THREE.Vector3(this.P.X,0,this.P.Z),yaw:this.yaw,hp:this.hp,maxHp:T.hp,state:'patrol',atkT:0,cool:0,hurtT:0,walkPh:0,dead:false,souls:COPIA?T.lume:0,hitDone:false,zone:Zn,dmg:14,speed:1.6,alert:0,aggro:0,name:V8.nomeTerra(T.n,L.terra),boss:false,bossId:null,slamCool:1e9,slamT:0,grabT:0,retreatT:0,ring:null,kind:'fantasma',baseName:T.n,zoneId:null,posture:1e6,eco:true,fan:this,brain:()=>{}};enemies.push(this.e);}
    tira(){if(!this.e)return;const i=enemies.indexOf(this.e);if(i>=0)enemies.splice(i,1);if(lockTarget===this.e)lockTarget=null;this.e=null;}
    /* o corpo se foi; fica o que ele guardava */
    esvazia(){if(this.oco)return;this.oco=1;for(const h of[...this.C.malhas,...this.C.longe])if(this.C.G[h.name])h.material.visible=false,h.children.forEach(k=>k.visible=false);for(const o of this.C.panos)o.m.visible=false;}
    enche(){if(!this.oco)return;this.oco=0;for(const h of[...this.C.malhas,...this.C.longe])if(this.C.G[h.name])h.material.visible=true,h.children.forEach(k=>k.visible=true);}
    gira(a,max,dt){const d=clamp(volta(a-this.yaw),-max*GR*dt,max*GR*dt);this.yaw=volta(this.yaw+d);}
    anda(a,v,dt){this.vai_=mix(this.vai_||0,v>0?1:-.4,Math.min(1,dt*4));this.x+=Math.sin(a)*v*RG*dt;this.z+=Math.cos(a)*v*RG*dt;if(this.pe){/* a pedra só vem quando a corrente estica */const dx=this.pe[0]-this.x,dz=this.pe[1]-this.z,d=H(dx,dz),m=1.28*this.S;if(d>m){this.pe[0]=this.x+dx/d*m;this.pe[1]=this.z+dz/d*m;if(Math.random()<dt*2.4)this.som('corrente',{v:.45,rate:.8,ref:5});}}}
    ira(txt){if(this.est!=='pena')return;this.est='ira';this.troca(null,0,.45);this.cd=1.0;this.som('asas',{v:.6,rate:.45,ref:7});flashPrompt(txt||this.T.vira);}

    quadro(dt){const T=this.T,feito=L.fim&this.bit&&this.est!=='solta',D=player.zone!==Zn?1e9:H(player.pos.x-this.P.X,player.pos.z-this.P.Z);this.D=D;if(!COPIA){cen[this.i].visible=D<190;coisas[this.i].visible=D<60&&!(L.tem&this.bit)&&!(L.fim&this.bit);}
      if(feito){if(this.est!=='livre'){this.casa();this.est='livre';this.clip=T.dev;this.t=MOV[T.dev].dur;this.pres=1;this.tira();}if(D<120){if(!this.C.g.visible||this.q===0&&D<30){const l=this.novo;this.poe(0);this.esvazia();this.ve(true);}}else this.ve(false);return;}
      const quer=D<75&&!(COPIA&&(!L.levado||L.feito_))&&escuro()&&agora()>=L['volta'+this.i]&&!player.dead||this.est==='solta';this.pres=clamp(this.pres+(quer?.45:-.6)*dt,0,1);
      if(this.pres<=0){if(this.est!=='longe'){this.est='longe';this.tira();this.ve(false);}return;}
      if(this.est==='longe'){this.enche();this.casa();this.est='pena';if(this.q===1)EC.limpa();}
      const l=camera.position.distanceTo(this.C.g.position)<(this.perto?22:19);if(l!==this.perto){this.perto=l;this.C.detalhe(l?0:1);}this.ve(true);
      if(this.est==='some'){this.so=Math.min(1.15,this.so+dt*.8);this.t+=dt;this.poe(dt);if(this.so>=1.15){this.est='longe';this.pres=0;this.ve(false);}return;}
      if(this.pres>.5&&this.est!=='solta')this.nasce();if(this.e&&!enemies.includes(this.e))enemies.push(this.e);if(dt<=0)return;this.t+=dt;this.bl=Math.max(0,this.bl-dt);this.cd-=dt;const d=this.dist();
      if(this.est==='solta'){const m=MOV[T.dev];if(this.q===2&&!this.feito.b&&this.t>4.6){this.feito.b=1;this.som('queda',{v:.9,rate:.7,ref:8});}if(this.q===1&&!this.feito.b&&this.t>2.5){this.feito.b=1;this.som('metal',{v:.6,rate:.7,ref:8});}if(this.q===2&&!this.feito.c&&this.t>1.5){this.feito.c=1;this.som('corrente',{v:.9,rate:.7,ref:8});}if(this.q===0&&!this.feito.b&&this.t>1.1){this.feito.b=1;this.som('fogo',{v:.4,rate:1.4,ref:6});}
        this.poe(dt);if(this.t>=m.dur){this.est='livre';this.esvazia();player.coins+=T.lume;showDialogue(T.n,T.fim()+T.lume+' Lume.');saveGame();}return;}
      if(this.clip){if(this.t>=MOV[this.clip].dur-.02){this.troca(null,0,.3);this.cd=Math.max(this.cd,this.q===2?1.6:1.0);}else this.golpe(dt,d);}
      else if(this.est==='pena'){if(d<8){if((this.fala-=dt)<0){this.fala=sorte(13,19);flashPrompt(T.fala[Math.random()*T.fala.length|0]);}}
        this.esp=clamp(this.esp+(d<(COPIA?9:5.5)?dt:-dt*.5),0,99);if(this.esp>(COPIA?3.2:this.temCoisa?6:22))this.ira();else if(!COPIA&&!this.temCoisa&&this.esp>14&&!this.avisou){this.avisou=1;flashPrompt(['A luz apagada vira para o seu lado.','O golpe seguinte passa mais perto.','A corrente estica.'][this.i]);}}
      else if(this.est==='ira'){const fora=D>(COPIA?38:24)||player.dead;if(fora){const dx=this.P.X-this.x_,dz=this.P.Z-this.z_,k=H(dx,dz);if(k>.5){const a=Math.atan2(dx,dz);this.gira(a,120,dt);this.anda(a,Math.min(T.vel,k),dt);}else{this.gira(this.P.yaw,120,dt);if(Math.abs(volta(this.P.yaw-this.yaw))<.05){this.est='pena';this.esp=0;this.avisou=0;this.x=this.P.X;this.z=this.P.Z;this.troca(null,0,.5);}}}
        else{this.gira(this.yaw+this.ang(),this.q===2?95:150,dt);const a=Math.atan2(-this.ax,-this.az);if(d>T.parte-.35)this.anda(a,T.vel*(d>6?1.35:1),dt);else if(d<1.1)this.anda(a,-.8,dt);else this.vai_=(this.vai_||0)*(1-dt*4);if(this.cd<=0&&d<T.parte+.1&&Math.abs(this.ang())<.3){this.troca(T.golpe,0,this.q===2?.34:.16);this.cd=sorte(1.4,2.4);this.som(this.q===2?'corrente':'asas',{v:.5,rate:this.q===1?1.2:.6,ref:6});}}}
      this.poe(dt);if(this.rastro.length)this.repete();}

    golpe(dt,d){const c=this.clip,t=this.t,p=player.pos,py=chao(p.x,p.z),rola=player.rollT>0;if(!/golpe/.test(c))return;const[a,b]=MOV[c].fases;if(t<a-.12)this.gira(this.yaw+this.ang(),this.q===2?80:120,dt);if(t<a||t>b+dt||this.feito.h)return;
      if(!this.feito.s){this.feito.s=1;this.som(this.q===1?'espadaAr':this.q===2?'corrente':'asas',{v:.7,rate:[.4,1,.7][this.q],ref:6});}this.poe();
      if(this.q===0){if(H(this.ax,this.az)<.62*RG&&!rola){this.feito.h=1;fere(14,{nevoa:1},Math.sin(this.yaw),Math.cos(this.yaw),this);}return;}
      if(this.q===1){const g=[.28,.46,.66].map(z=>this.ponto('obj',V(0,0,z))),A=this.ponta||g;this.ponta=g;/* cada passada da lâmina volta duas vezes, no mesmo ar */for(const at of MOV[c].ecos)this.rastro.push({em:rel+at,A,B:g,k:at,x:Math.sin(this.yaw),z:Math.cos(this.yaw)});if(!rola&&this.corta(A,g)){this.feito.h=1;if(fere(20,{apara:1,tira:.22},-this.ax,-this.az,this)==='aparou'){this.rastro.length=0;this.troca(this.T.dano,.16,.08);}}return;}
      const w=this.ponto('obj');if(!rola&&H(w.x-p.x,w.z-p.z)<.60*RG&&w.y>py-.1&&w.y<py+2.2){this.feito.h=1;fere(27,{pedra:1,tira:.55},-this.ax,-this.az,this);}
      if(t>1.46&&!this.feito.q){this.feito.q=1;this.som('queda',{v:.9,rate:.6,ref:9});spawnBurst(w.x,chao(w.x,w.z)+.1,w.z,0x4a3c2c,12);camShake=Math.max(camShake,d<5?.18:0);}}
    corta(A,B){const p=player.pos,y=chao(p.x,p.z);for(let i=0;i<A.length;i++)for(let j=1;j<=4;j++){const q=A[i].clone().lerp(B[i],j/4);if(H(q.x-p.x,q.z-p.z)<.44&&q.y>y+.05&&q.y<y+1.95)return true;}return false;}
    repete(){const R=this.rastro;while(R.length){R.sort((a,b)=>a.em-b.em);const r=R[0];if(r.em>rel)return;R.shift();if(player.rollT>0||this['e'+r.k]>rel)continue;if(this.corta(r.A,r.B)){this['e'+r.k]=rel+.4;L.ecos++;fere(r.k<.6?12:8,{apara:0,tira:.12},r.x,r.z,this);}}}
    leva_(dano){const e=this.e;if(!e||this.est==='solta'||this.est==='some')return;/* ferro corta névoa mal; fogo na mão a desfaz */const fogo=(player.torchOn||player.weapon==='tochaArma')&&player.torch>0,d=Math.max(1,Math.round(dano*(fogo?1.15:.75)));{const h=e.hp;e.hp=h+1e5;_de(e,d,0);e.hp=h;}
      spawnBurst(this.x_,chao(this.x_,this.z_)+1.2,this.z_,0x9aa6aa,8);this.hp=e.hp=e.hp-d;e.hurtT=.12;if(this.est==='pena')this.ira();
      if(this.hp<=0){if(COPIA){L.feito_=1;e.hp=1;_de(e,9999,0);}this.est='some';this.so=0;this.hp=0;this.tira();this.rastro.length=0;this.som('asas',{v:.8,rate:.35,ref:8});/* volta na outra noite */L['volta'+this.i]=Math.floor(agora()+.5)+.75-(dayCycle.hour<12&&dayCycle.hour>0?0:0);if(!COPIA)flashPrompt('A névoa se desfez. A pena, não.');saveGame();return;}
      const c=this.clip,g=c&&/golpe/.test(c);if(!g||player.atkHeavy&&this.t<MOV[c].fases[0]-.1)this.troca(this.T.dano,.18,.06);}
    devolve(){this.est='solta';L.fim|=this.bit;L.tem&=~this.bit;this.tira();this.rastro.length=0;if(this.pe)this.pe=null;this.troca(this.T.dev,0,.6);this.pres=Math.max(this.pres,.9);}
  }

  /* ================= MONTAR ================= vem quando alguém chega a 170 m de um dos três */
  const bytes=t=>{const s=atob(t),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u;},folga=()=>new Promise(r=>setTimeout(r)),coisas=[];
  raiz=new THREE.Group();raiz.userData.keep=true;scene.add(raiz);
  const monta=()=>{if(fase)return L.pronta;fase=1;const t0=performance.now();return L.pronta=(async()=>{const[A,Q,R]=await Promise.all([__pacote('fantasmas'),__pacote('cavaleiro'),__pacote('vazios')]),TL=new THREE.TextureLoader(),tx=async(u,cor,rep=1)=>{const x=await TL.loadAsync(u);if(rep)x.wrapS=x.wrapT=THREE.RepeatWrapping;x.anisotropy=4;x.colorSpace=cor?THREE.SRGBColorSpace:THREE.NoColorSpace;return x;},par=(D,n,c=1)=>Promise.all([tx(D[n+'-c'],c),tx(D[n+'-n'],0)]);
      const[aco,sarja,couro,pedra,feltro,viga,gente]=await Promise.all([par(Q,'aco',0),par(Q,'sarja'),par(Q,'couro'),par(Q,'pedra'),par(R,'feltro'),par(R,'viga'),tx(R.gente,1,0)]),TX={aco,sarja,gente,sarjaN:sarja[0]};for(const[n,t]of Object.entries({couro,pedra,feltro,viga})){TX[n+'-c']=t[0];TX[n+'-n']=t[1];}await folga();
      const abre=V8.gundar.desempacota;if(!COPIA)cen=V8.penasMonta(raiz,TX,await abre(bytes(A.pecas)));MS=G.solidos(TX);
      halo=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{uK:{value:0}},vertexShader:'varying vec2 v;void main(){v=position.xy*2.;vec4 w=modelViewMatrix*vec4(0.,0.,0.,1.);w.xy+=position.xy*.95;w.z+=.30;gl_Position=projectionMatrix*w;}',fragmentShader:'varying vec2 v;uniform float uK;void main(){float r=length(v);if(r>1.)discard;gl_FragColor=vec4(vec3(1.,.42,.11)*pow(1.-r,2.4)*.16*uK,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'}));halo.renderOrder=6;halo.visible=false;halo.userData.keep=true;raiz.add(halo);
      /* o que a chama alcança no chão */poca=new THREE.Mesh(new THREE.PlaneGeometry(5.2,5.2).rotateX(-PI/2),new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,polygonOffset:true,polygonOffsetFactor:-2,uniforms:{uK:halo.material.uniforms.uK},vertexShader:'varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v;uniform float uK;void main(){float r=length(v);if(r>1.)discard;gl_FragColor=vec4(vec3(1.,.40,.10)*pow(1.-r,2.)*.085*uK,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'}));poca.renderOrder=1;poca.visible=false;poca.userData.keep=true;raiz.add(poca);
      /* névoa rente ao chão: dezesseis panos por lugar, um desenho só */{const N=16,g=new THREE.InstancedBufferGeometry(),q=new THREE.PlaneGeometry(1,1);g.index=q.index;g.setAttribute('position',q.attributes.position);g.instanceCount=N;const D=new Float32Array(N*4);for(let i=0;i<N;i++)D.set([i*2.399,2.2+7.5*Math.sqrt((i+.5)/N),.6+.5*((i*.618)%1),(i*.377)%1],i*4);g.setAttribute('aD',new THREE.InstancedBufferAttribute(D,4));
        for(const P of COPIA?[PL[qual]]:PL){const m=new THREE.Mesh(g,new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uT:U.t,uK:{value:0},uC:{value:new THREE.Color()}},vertexShader:'attribute vec4 aD;uniform float uT;varying vec2 v;varying float s,l;void main(){v=position.xy*2.;s=aD.w;float a=aD.x+uT*.018*(s-.5);vec4 w=modelViewMatrix*vec4(cos(a)*aD.y+.8*sin(uT*.11+s*20.),aD.z*.62,sin(a)*aD.y,1.);l=smoothstep(1.2,4.5,-w.z);w.xy+=position.xy*vec2(6.4+3.*s,1.9*aD.z);gl_Position=projectionMatrix*w;}',fragmentShader:'varying vec2 v;varying float s,l;uniform float uT,uK;uniform vec3 uC;float h(vec2 a){return fract(sin(dot(a,vec2(127.1,311.7)))*43758.5);}float n(vec2 a){vec2 i=floor(a),f=fract(a);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}void main(){float k=n(v*vec2(2.1,1.3)+vec2(uT*.09+s*31.,s*7.))*.65+n(v*vec2(5.,3.)-vec2(uT*.13,s*9.))*.35,f=smoothstep(1.,.25,length(v*vec2(1.,1.05)))*smoothstep(.22,.78,k)*l*uK*.42;if(f<.004)discard;gl_FragColor=vec4(uC,f);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'}));m.position.set(P.X,P.A,P.Z);m.frustumCulled=false;m.renderOrder=2;m.userData.keep=true;raiz.add(m);baixa.push(m);}}
      for(const i of quais){await folga();const a=new Alma(i),partes=await abre(bytes(A['corpo-'+i])),E=new Int16Array(await new Response(new Blob([bytes(A['borda-'+i])]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()),C=a.C=G.fantasma(TX,MS,i,partes,E);C.g.scale.setScalar(a.S);C.g.traverse(o=>{o.userData.keep=true;});raiz.add(C.g);for(const o of C.panos){o.voltas=4;o.m.userData.keep=true;raiz.add(o.m);}L.L.push(a);}
      if(!COPIA||qual===1)EC=L.EC=new G.Ecos(L.L[COPIA?0:1].C,raiz,TX,[.46,.92]);if(!COPIA||qual===2){CO=new G.Corrente();raiz.add(CO.m);}if(COPIA)V8.tingeNevoa(L,raiz);
      /* o que cada um perdeu, caído por perto */const mt=(c,r,m)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m}),ferro=mt(0x5a5048,.55,.75),peca=(g,m,f)=>{const h=new THREE.Mesh(g,m);f&&f(h);h.castShadow=true;return h;},O=[()=>[peca(new THREE.CylinderGeometry(.020,.024,.075,12),mt(0xcdbf9a,.6,0),h=>{h.position.y=.022;h.rotation.z=1.45;}),peca(new THREE.CylinderGeometry(.002,.002,.02,5),mt(0x17120e,.9,0),h=>{h.position.set(-.046,.030,0);h.rotation.z=1.2;})],()=>[peca(new THREE.CylinderGeometry(.003,.027,.36,4),ferro,h=>{h.position.y=.02;h.rotation.z=1.5;h.scale.z=.22;})],()=>[peca(new THREE.TorusGeometry(.030,.006,8,18),ferro,h=>{h.rotation.x=PI/2;h.position.y=.012;}),peca(new THREE.CylinderGeometry(.006,.006,.11,8),ferro,h=>{h.rotation.z=PI/2;h.position.set(.085,.012,0);}),peca(new THREE.BoxGeometry(.022,.008,.034),ferro,h=>h.position.set(.125,.012,.018))]];
      if(!COPIA)L.L.forEach((a,i)=>{const g=new THREE.Group(),q=a.P.mundo(...a.T.p);g.add(...O[i]());g.scale.setScalar(1.35);g.position.set(q.x,chao(q.x,q.z)+.01,q.z);g.rotation.y=i*2+.7;g.visible=false;g.traverse(o=>{o.userData.keep=true;});raiz.add(g);coisas.push(g);});
      for(const a of L.L){a.casa();a.poe(0);a.ve(true);}for(const c of cen||[])c.visible=true;if(EC)EC.L.forEach(l=>l.g.visible=true);try{await renderer.compileAsync(raiz,camera,scene);}catch(x){}for(const a of L.L){a.ve(false);a.est='longe';}for(const c of cen||[])c.visible=false;for(const m of baixa)m.visible=false;L.ms=performance.now()-t0|0;L.ok=1;})().catch(x=>{console.error('Fantasmas',x);L.erro=String(x)+' '+(x&&x.stack||'');});};

  /* ================= TEMPO ================= */
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);tique(dt);};let longe=1;
  function tique(dt){const D=player.zone!==Zn||COPIA&&!L.levado?1e9:Math.min(...PL.map(P=>H(player.pos.x-P.X,player.pos.z-P.Z)));if(!fase){if(D<170)monta();return;}if(!L.ok)return;raiz.visible=D<200;if(D>=200){if(!longe){longe=1;for(const a of L.L){a.pres=0;a.tira();a.ve(false);if(a.est!=='livre')a.est='longe';}}return;}longe=0;dt=Math.min(dt,.05);rel+=dt;
    U.dens.value=scene.fog.density*.8;const dia=dayCycle.daylight,sl=dayCycle.sunElev>-.04;LUA.dir.value.copy(sl?dayCycle.sunDir:dayCycle.moonDir);if(LUA.dir.value.y<.25)LUA.dir.value.y=.25;LUA.dir.value.normalize();LUA.cor.value.setRGB(mix(.20,.42,dia),mix(.245,.45,dia),mix(.30,.46,dia));LUA.ceu.value.setRGB(mix(.080,.44,dia),mix(.104,.48,dia),mix(.130,.52,dia));
    L.L.forEach((a,i)=>{a.quadro(dt);const m=baixa[i],k=a.est==='livre'||a.est==='longe'?0:a.pres*ss(110,60,a.D);m.visible=k>.01;m.material.uniforms.uK.value=k;m.material.uniforms.uC.value.setRGB(mix(.085,.40,dia),mix(.105,.44,dia),mix(.130,.47,dia));});
    const lu=L.L.some(a=>a.est==='ira');if(lu)V8.perigo=.4;else if(L.perigo)V8.perigo=0;L.perigo=lu;
    if(dt>0&&emp){player.pos.x+=emp.x*dt;player.pos.z+=emp.z*dt;emp.x*=1-dt*4;emp.z*=1-dt*4;collide(player.pos,.55,Zn);if((emp.t-=dt)<=0)emp=null;}
    if(!COPIA)L.L.forEach((a,i)=>{const o=itD[i];o.x=a.x_??a.P.X;o.z=a.z_??a.P.Z;});}
  /* onde eles estão, a névoa baixa junta */
  const _us=updateSky;updateSky=function(dt){_us(dt);if(!L.ok||player.zone!==Zn)return;let k=0;for(const a of L.L)if(a.D<60&&a.est!=='livre')k=Math.max(k,a.pres*ss(60,20,a.D));if(k>0&&scene.fog)scene.fog.density=Math.max(scene.fog.density,mix(scene.fog.density,.038,k));};

  /* ================= PEGAR E DEVOLVER ================= */
  const itD=COPIA?[]:TIPO.map((T,i)=>{const P=PL[i],q=P.mundo(...T.p),b=1<<i;
    addInteract(Zn,q.x,q.z,1.7,'Pegar '+T.coisa,()=>{L.tem|=b;const a=L.L[i];showDialogue(T.coisa[0].toUpperCase()+T.coisa.slice(1),T.acha);V8.som('metal',q.x,q.z,{v:.25,rate:1.6});if(a&&a.est==='pena')a.ira();saveGame();},{cond:()=>L.ok&&!(L.tem&b)&&!(L.fim&b)});
    return addInteract(Zn,P.X,P.Z,2.7,'Devolver '+T.coisa,()=>{const a=L.L[i];if(a)a.devolve();},{cond:()=>{const a=L.L[i];return!!a&&!!(L.tem&b)&&(a.est==='pena'||a.est==='ira')&&a.pres>.5&&!(a.clip&&/golpe/.test(a.clip)&&a.t<MOV[a.clip].fases[1]);}});});
  const _de=COPIA?COPIA.de:damageEnemy;if(!COPIA)damageEnemy=function(e,dano,k){if(!e.fan||e.fan.e!==e)return _de(e,dano,k);e.fan.leva_(dano);};

  /* ================= GUARDAR ================= */
  const CH=['tem','fim','volta0','volta1','volta2'],_se=V8.saveExtra;if(!COPIA)V8.saveExtra=()=>({..._se(),fantasmas:Object.fromEntries(CH.map(n=>[n,L[n]]))});
  const _ax=V8.applyExtra;if(!COPIA)V8.applyExtra=d=>{_ax(d);const q=d&&d.fantasmas||{};for(const n of CH)L[n]=+q[n]||0;emp=null;for(const a of L.L){a.tira();a.enche();a.pres=0;a.est='longe';a.ve(false);}};
  /* ================= EMPRESTAR ================= */
  const solta=()=>{for(const a of L.L){a.tira();a.enche();a.pres=0;a.est='longe';a.rastro=[];a.ve(false);}for(const m of baixa)m.visible=false;raiz.visible=false;if(L.perigo){V8.perigo=0;L.perigo=false;}emp=null;longe=1;};
  L.leva=F=>{if(!COPIA||L.levado||fase&&!L.ok||L.erro)return false;L.levado=1;L.feito_=0;L['volta'+qual]=0;F.A=groundH(F.X,F.Z);PL[qual]=F;if(L.ok){solta();L.L[0].P=F;baixa[0].position.set(F.X,F.A,F.Z);}else if(!fase)monta();return L;};
  L.devolve=()=>{if(!COPIA||!L.levado)return;L.levado=0;if(L.ok)solta();PL[qual]=V8.nenhures({A:0,R:8});};
  /* para os testes */Object.assign(L,{avisos:TIPO.map((T,q)=>({[T.golpe]:[[...MOV[T.golpe].fases,[14,20,27][q],[{nevoa:1},{apara:1},{pedra:1}][q]]]})),monta,tique,PL,TIPO,quem:()=>player,bate:(i,d,p)=>{const a=L.L[i];player.atkHeavy=!!p;a.e&&damageEnemy(a.e,d,0);player.atkHeavy=false;},item:l=>interactables.filter(q=>q.label===l)});
  return L;
});
