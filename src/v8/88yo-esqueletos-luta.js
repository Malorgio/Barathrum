/* ---------- OS ESQUELETOS DO CEMITÉRIO: GUARDA, DESMONTE E FIM ----------
   Ficha em docs/CRIATURAS.md. Corpos, movimentos e desmonte saem da prévia (88ym); o lugar, de 16y e 88yn.
   Sem vida, o esqueleto desmonta. Se o crânio ficar inteiro, os ossos se juntam em seis segundos, uma vez só. O monge não luta: só quando lhe quebram a reza. */
if(V8.cemiterio)V8.molde('esqueletos',COPIA=>{
  const P0=COPIA?V8.nenhures():V8.cemiterio,G=V8.esqueleto,{V,mix,clamp,ss}=V8.gundar,{MOV,BASE,ESCALAS,SOBE,JUNTA,estala,poseE,solta,desmonta,encaixa}=G,RG=V8.REGUA,H=Math.hypot,PI=Math.PI,GR=PI/180,q2=Math.SQRT1_2,Zn='vila',O={x:P0.X,z:P0.Z};
  const volta=a=>((a+PI)%(2*PI)+2*PI)%(2*PI)-PI,sorte=(a,b)=>a+(b-a)*Math.random(),chao=(x,z)=>groundH(x,z),soma=(a,b)=>a.map((v,i)=>v+(b[i]||0));
  /* casa: [x, z, para onde olha]; ve = a que distância acorda; R = onde espera a vez; pontas = metros ao longo da arma */
  const TIPO=[{n:'Esqueleto de guarda',hp:90,po:55,souls:55,casa:[-1.2,1.6,0],ve:10,R:2.3,pontas:[.28,.46,.63]},
    {n:'Esqueleto de aldeão',hp:55,po:20,souls:35,casa:[2.7,1.0,-.5],ve:8,R:2.7,pontas:[.86,1.06,1.26]},
    {n:'Esqueleto de cavaleiro',hp:130,po:60,souls:90,casa:[-2.6,-2.0,.3],ve:9,R:2.6,pontas:[.42,.68,.94]},
    {n:'Esqueleto de monge',hp:80,po:35,souls:80,casa:[1.72,-2.52,PI-.12],ve:0,R:2.1}];
  if(COPIA)TIPO[3].ve=8;/* solto na ilha, o monge não tem caixa para guardar: acorda como os outros */
  const L=(COPIA?{}:V8).esqueletos={L:[],ok:0,ms:0,mortos:0,revistados:0,caixa:0,X:O.x,Z:O.z,arv:[]};
  /* o tempo do Cavaleiro vivo levado ao aviso do morto */
  const cav=(n,x)=>{const M=MOV[2][n],F=V8.cavaleiro.MOV[n].fases,A=M.fases[0],k=(F.at(-1)-F[0])/(M.dur-A);return x<F[0]?x*A/F[0]:A+(x-F[0])/k;},jan=(n,a,b)=>[cav(n,a),cav(n,b)];
  /* [de, até, dano em % da vida, efeito] */
  const GOLPES={curta:[[.60,.75,14,{apara:1,tira:.13}]],empurrao:[[.55,.70,5,{joga:1.8,tira:.22,corpo:1}]],largo:[[.84,1.12,12,{apara:1,tira:.16}]],fura:[[.64,.86,12,{apara:1,tira:.13}]],
    corte:[[...jan('corte',.52,.80),22,{apara:1,tira:.22}]],tres:[[...jan('tres',.52,.80),14,{apara:1,tira:.16}],[...jan('tres',1.52,1.81),14,{tira:.16}],[...jan('tres',3.25,3.55),22,{tira:.26}]],chicote:[[.82,1.16,16,{tira:.16}]],roda:[[.84,1.20,16,{tira:.16,joga:.5}]]};
  const ARSENAL=[['curta','empurrao'],['largo','fura'],['corte','tres'],['chicote','roda']],DESCE={curta:1.4,empurrao:3.5,largo:2.0,fura:1.8,corte:1.8,tres:6,chicote:2,roda:2.6},PESO={curta:3,empurrao:1.4,largo:2,fura:2,corte:3,tres:1.6,chicote:2,roda:1.6};
  const BAC={};MOV.forEach((M,q)=>{for(const n of ARSENAL[q]){const w=GOLPES[n][0],a=M[n].f((w[0]+w[1])/2).bacia[2];BAC[n]=M[n].alvo-a;}});
  const RET=['bacia','peE','peD','maoD','maoE'],desl=(p,x,z)=>{const q={...p};for(const c of RET){const a=p[c].slice();a[0]+=x;a[2]+=z;q[c]=a;}return q;};
  const junto=(a,b,k)=>{const q={};for(const c in b)q[c]=Array.isArray(b[c])&&a[c]?b[c].map((v,i)=>mix(a[c][i]??v,v,k)):b[c];return q;};
  /* quanto cada marcha anda por segundo, no corpo de 1,78 m */
  const VEL=MOV.map(M=>Object.fromEntries(['andar','correr','muro'].filter(n=>M[n]).map(n=>[n,(M[n].f(M[n].dur).bacia[2]-M[n].f(0).bacia[2])/M[n].dur])));
  const T_=.60,AP=.64;let raiz=null,fase=0,vez=0,ult=9,emp=null,vj=0,px=0,pz=0,av=null,cemG=null;/* av = o que saiu de uma cova longe daqui */

  const troncos=()=>{const T=[],R=46,c=av||O;for(const S of av?[V8.solidosW,V8.solidosNO,V8.solidosNE,V8.solidosU,V8.solidosLonge]:[V8.solidosW])if(S instanceof Map)for(const q of S.values()){if(!q.l||q.x0>c.x+R||q.x1<c.x-R||q.z0>c.z+R||q.z1<c.z-R)continue;for(const o of q.l)if(o.r<.8&&H(o.x-c.x,o.z-c.z)<R)T.push(o);}for(const o of obstacles)if(H(o.x-c.x,o.z-c.z)<12)T.push(o);return L.arv=T;};
  const joga=(x,z,f)=>{emp={x:x*f,z:z*f,t:.3};};
  /* dx,dz = para onde ia o golpe. Devolve 'aparou', 'bloqueou' ou 'feriu' */
  const fere=(pct,o,x,z,a)=>{const nome=a.T.n,q=H(x,z)||1,dx=x/q,dz=z/q,frente=Math.abs(volta(Math.atan2(-dx,-dz)-player.yaw))<1.3,p=player.pos;
    if(o.apara&&parryT>0&&frente){damagePlayer(1,{attackerName:nome});V8.som('metal',p.x,p.z,{v:.9,rate:1.35});return'aparou';}
    parryT=0;V8.danoDe&&V8.danoDe(p.x-dx*5,p.z-dz*5);let d=V8.vidaRef()*pct/100;L.acertos=(L.acertos||0)+1;
    if(player.blocking&&player.st>0&&frente){player.st-=player.maxSt*(o.tira||.12);V8.som(o.corpo?'tabua':'metal',p.x,p.z,{v:.75,rate:1.1});hitStopT=Math.max(hitStopT,.03);if(player.st<=0){player.st=0;player.blocking=false;player.hurtT=.7;d*=.5;}else d*=.12;if(o.joga)joga(dx,dz,1.5*o.joga);const b=player.blocking;player.blocking=false;if(d>=1)damagePlayer(d,{trueDmg:true,attackerName:nome});player.blocking=b;return'bloqueou';}
    if(d>=1)damagePlayer(d,{trueDmg:true,attackerName:nome});hitStopT=Math.max(hitStopT,.04);camShake=Math.max(camShake,.08+pct*.008);V8.som(o.corpo?'tabua':'morde',p.x,p.z,{v:.55,rate:1.1});joga(dx,dz,o.joga?3.2*o.joga:.9);return'feriu';};

  const atacando=()=>L.L.filter(a=>a.luta&&GOLPES[a.clip]).length;
  class Esqueleto{
    constructor(i){this.i=this.q=i;this.T=TIPO[i];this.S=ESCALAS[i]*RG;this.M=MOV[i];this.cd={};}
    get vivo(){return!!this.e&&!this.e.dead;}get luta(){return this.vivo&&this.est==='luta';}
    get ax(){return this.e.pos.x-player.pos.x;}get az(){return this.e.pos.z-player.pos.z;}
    som(n,o){V8.som(n,this.e.pos.x,this.e.pos.z,o);}
    chocalha(v=.4,r=1.5){this.som('galho',{v,rate:r*sorte(.9,1.1),ref:4});if(this.i===3)this.som('corrente',{v:v*.7,rate:1.1,ref:4});}
    dist(){return H(this.ax,this.az)/RG;}ang(){return volta(Math.atan2(-this.ax,-this.az)-this.yaw);}
    casa(){if(this.solto)return this.solto;const[x,z,g]=this.T.casa;return{...P0.mundo(x,z),yaw:volta(P0.yaw+g)};}
    /* guarda com passo para qualquer lado */
    passo(){const p={...estala(BASE[this.q],this.t,.6,this.q)},sx=this.gx/this.S*T_,sz=this.gz/this.S*T_,k=Math.min(1,H(sx,sz)/.3+Math.abs(this.giro)*.4),f0=this.fase,pe=(q,fa)=>{const r=f0+fa-Math.floor(f0+fa);let o,h=0;if(r<AP)o=AP/2-r;else{const w=(r-AP)/(1-AP);o=mix(-AP/2,AP/2,ss(0,1,w));h=.05*Math.sin(PI*w)*k;}return[q[0]+sx*o,Math.max(h,q[1]*(1-k)),q[2]*(1-.2*k)+sz*o,q[3],mix(q[4],h*90,k)];};
      p.peE=pe(p.peE,0);p.peD=pe(p.peD,.5);const c=Math.cos(f0*2*PI-AP*PI);p.bacia=soma(p.bacia,[.018*c*k,-.014*k*Math.cos(f0*4*PI),0]);p.peito=soma(p.peito,[0,3*c*k,0]);return p;}
    posa(){let p;const t=this.t,M=this.M;if(this.clip)p=M[this.clip].f(Math.min(t,M[this.clip].dur));else if(VEL[this.q][this.modo])p=desl(M[this.modo].f(t),0,-VEL[this.q][this.modo]*t);else if(this.modo==='guarda')p=this.passo();else p=M.parado.f(t);
      if(this.bl>0&&this.ant)p=junto(this.ant,p,ss(0,1,1-this.bl/this.bd));return p;}
    leva(x,z){const s=Math.sin(this.yaw),c=Math.cos(this.yaw);this.x+=(x*c+z*s)*this.S;this.z+=(-x*s+z*c)*this.S;}
    /* troca de movimento sem salto: a raiz vai para baixo da bacia e a pose velha se desfaz na nova */
    troca(clip,modo,t,bd){const a=this.p;if(a)this.leva(a.bacia[0],a.bacia[2]);this.clip=clip;if(modo)this.modo=modo;this.t=t;this.bl=0;const n=this.posa();if(a){this.leva(-n.bacia[0],-n.bacia[2]);this.ant=desl(a,n.bacia[0]-a.bacia[0],n.bacia[2]-a.bacia[2]);this.bl=this.bd=bd;}this.feito={};this.ponta=null;}
    toca(n,t=0,bd=.16){this.troca(n,null,t,bd);}
    segue(m,bd=.28){if(this.clip||this.modo!==m){if(m==='guarda')this.gx=this.gz=0;this.troca(null,m,m==='parado'?sorte(0,4):0,bd);}}
    poe(dt=0){const e=this.e,p=this.p=this.posa(),b=p.bacia,s=Math.sin(this.yaw),c=Math.cos(this.yaw),S=this.S;e.pos.set(this.x+(b[0]*c+b[2]*s)*S,0,this.z+(-b[0]*s+b[2]*c)*S);
      if(!e.dead){const x=e.pos.x,z=e.pos.z;if(this.est!=='posto')collide(e.pos,.32*RG,Zn);for(const o of L.L)if(o!==this&&o.vivo&&o.est!=='monte'){const dx=e.pos.x-o.e.pos.x,dz=e.pos.z-o.e.pos.z,q=H(dx,dz);if(q<.95*RG&&q>.001&&this.est!=='posto'){const k=(.95*RG-q)/q*.5;e.pos.x+=dx*k;e.pos.z+=dz*k;}}this.x+=e.pos.x-x;this.z+=e.pos.z-z;}
      e.yaw=this.yaw;const C=this.C;C.g.position.set(this.x,mix(chao(this.x,this.z),chao(e.pos.x,e.pos.z),.5),this.z);C.g.rotation.y=this.yaw;C.livre={};poseE(C,p);C.aplica();if(this.elos)this.elos.anda(C,dt,chao);}
    nasce(){this.tira();const T=this.T,h=this.casa(),fora=!this.solto&&L.mortos>>this.i&1;Object.assign(this,{x:h.x,z:h.z,yaw:h.yaw,modo:'parado',clip:null,t:this.i*2.3,ant:null,bl:0,bd:.2,p:null,feito:{},ponta:null,fase:0,gx:0,gz:0,giro:0,sent:Math.random()<.5?1:-1,mede:.8,quer:0,calmo:9,cd:{},caiu:0,u:0,ra:-1,racha:0,S_:null,pula:0,travaT:0,est:'posto',tonto:0});
      this.C.g.visible=!fora;this.C.livre={};encaixa(this.C);if(this.elos)this.elos.novo=1;if(fora){this.est='ausente';return;}
      this.e={k:{g:this.C.g},pos:new THREE.Vector3(h.x,0,h.z),home:new THREE.Vector3(h.x,0,h.z),yaw:this.yaw,hp:T.hp,maxHp:T.hp,state:'patrol',atkT:0,cool:0,hurtT:0,walkPh:0,dead:false,souls:T.souls,hitDone:false,zone:Zn,dmg:14,speed:1.6,alert:0,aggro:0,name:V8.nomeTerra(T.n,L.terra),baseName:T.n,boss:false,bossId:null,slamCool:1e9,slamT:0,grabT:0,retreatT:0,ring:null,kind:'esqueleto',zoneId:null,posture:T.po,eco:true,eq:this,brain:(e,dt)=>this.pensa(e,dt)};
      enemies.push(this.e);this.poe();}
    tira(){if(!this.e)return;const i=enemies.indexOf(this.e);if(i>=0)enemies.splice(i,1);if(lockTarget===this.e)lockTarget=null;this.e=null;}

    /* ================= ANDAR ================= */
    gira(a,max,dt){const d=clamp(volta(a-this.yaw),-max*GR*dt,max*GR*dt);this.yaw=volta(this.yaw+d);this.giro=d/dt;return Math.abs(volta(a-this.yaw));}
    move(wx,wz,dt){const s=Math.sin(this.yaw),c=Math.cos(this.yaw),vx=wx*c-wz*s,vz=wx*s+wz*c;this.segue('guarda',.22);const k=Math.min(1,dt*7);this.gx+=(vx-this.gx)*k;this.gz+=(vz-this.gz)*k;const v=H(this.gx,this.gz),r=Math.min(1.35,.75+v*.35);if(v>.05||Math.abs(this.giro)>.4)this.fase+=dt/T_*r;this.leva(this.gx*dt/this.S*r,this.gz*dt/this.S*r);}
    vai(p,modo,dt){const e=this.e,dx=p.x-e.pos.x,dz=p.z-e.pos.z,d=H(dx,dz),v=VEL[this.q][modo];if(d<.3)return true;let a=Math.atan2(dx,dz);const fr=Math.min(d,modo==='correr'?2.6:1.2),fx=Math.sin(this.yaw),fz=Math.cos(this.yaw);let pior=null,m=9;for(const o of L.arv){const x=o.x-e.pos.x,z=o.z-e.pos.z,f=x*fx+z*fz,l=x*fz-z*fx;if(f>0&&f<fr+o.r&&Math.abs(l)<o.r+.38&&f<m){m=f;pior=l;}}if(pior!==null)a=volta(this.yaw+(pior>0?-.75:.75));
      const q=this.gira(a,modo==='correr'?360:150,dt);this.segue(modo,.22);const k=q>1.2?.25:1;if(k<1)this.t-=dt*(1-k);this.leva(0,v*k*dt);return false;}

    /* ================= DECIDIR ================= */
    acorda(){if(!this.vivo||this.est!=='posto')return;this.est='luta';this.e.state='chase';this.e.alert=2;this.mede=sorte(.3,1);this.chocalha(.5,1.3);if(this.i===3)this.toca('levanta',.5,.25);for(const o of L.L)if(o!==this&&o.i!==3&&o.vivo&&o.est==='posto'&&!(o.chama>0))o.chama=sorte(.5,1.8);}
    percebe(d){const a=Math.abs(this.ang());if(d<1.6)return true;/* de frente vê; de costas, só o barulho do passo */const v=this.T.ve;return!!v&&V8.furtivo.sente(this.e,d,a<1.2?v:0,v*.35,v*.12,v*.95,V8.faro('esqueleto'))>0;}
    /* longe do posto só briga com quem está perto; para voltar a brigar é preciso chegar mais perto do que para desistir, senão ele acorda e desiste no mesmo lugar */
    redea(){const o=this.solto||O,q=H(player.pos.x-o.x,player.pos.z-o.z);return q>75?5:q>38?12:1e9;}
    pensa(e,dt){if(!this.C||dt<=0||e.dead)return;dt=Math.min(dt,.05);const d=this.dist(),vivo=!player.dead&&player.zone===Zn,cl=this.clip;
      if(this.est==='monte'){this.monte(dt);return;}
      e.hurtT=Math.max(0,e.hurtT-dt);this.t+=dt;this.bl=Math.max(0,this.bl-dt);this.calmo+=dt;this.giro=0;for(const n in this.cd)this.cd[n]-=dt;if(this.calmo>3)e.posture=Math.min(this.T.po,(e.posture??this.T.po)+7*dt);
      if(this.chama>0&&(this.chama-=dt)<=0&&vivo)this.acorda();
      if(this.tonto>0&&(this.tonto-=dt)>0){/* desencaixado: o golpe entra */if(cl==='dano'&&this.t>.62)this.t-=dt*.8;}else if(e.postureBroken>0){e.postureBroken=0;e.posture=this.T.po;}
      if(cl&&this.t>=this.M[cl].dur-.02){const torto=this.i===2&&GOLPES[cl]&&!this.acertou&&this.est==='luta';this.troca(null,this.est==='luta'?'guarda':'parado',0,this.est==='luta'?.18:.4);this.gx=this.gz=0;this.mede=sorte(.4,1.3);this.quer=0;
        /* errou: a placa leva o osso */if(torto&&Math.random()<.6){this.abala(1.3);this.som('metal',{v:.4,rate:.7,ref:5});}}
      else if(cl)this.golpe(cl,dt,d);
      else if(this.est==='posto'){e.state='patrol';const h=this.casa();if(this.i!==3&&vivo&&this.percebe(d)&&d<this.redea()*.6)this.acorda();else if(H(h.x-e.pos.x,h.z-e.pos.z)>(this.modo==='andar'?.35:.8))this.vai(h,'andar',dt);else{const a=volta(h.yaw-this.yaw);if(Math.abs(a)>.12)this.gira(this.yaw+a,60,dt);this.segue('parado',.5);}}
      else if(this.est==='luta'){e.state='chase';if(!vivo||d>this.redea()){this.est='posto';this.quer=0;}else this.cerca(d,dt);}
      if(this.vivo&&this.est!=='monte'){if(vivo&&d<.68&&d>.001){const k=(.68-d)/d;player.pos.x-=this.ax*k;player.pos.z-=this.az*k;}
        /* longe e parado, metade dos quadros basta */this.pula=!this.pula;if(this.est==='posto'&&!this.perto&&this.pula&&this.modo==='parado')return;this.poe(dt);}}
    cerca(d,dt){const a=this.ang(),p=player.pos,ox=this.ax/(d||1),oz=this.az/(d||1),R=this.T.R;
      if(d>(this.modo==='correr'||this.modo==='muro'?R+.5:R+1.8)){this.vai({x:p.x+ox*R*.8,z:p.z+oz*R*.8},this.i===0&&d<7?'muro':'correr',dt);if(this.modo==='correr'&&Math.random()<dt*3)this.chocalha(.18,1.8);return;}
      this.gira(this.yaw+a,[170,190,200,190][this.i],dt);this.mede-=dt;if(this.mede<0&&!this.quer&&vez<=0&&atacando()<2&&ult>.45){this.plano=this.escolhe();this.quer=this.plano?2.2:0;if(!this.plano)this.mede=.3;}
      if(this.quer){this.quer=Math.max(0,this.quer-dt);if(Math.abs(a)<.35&&atacando()<2&&ult>.45&&d<this.M[this.plano].alvo+.3){const n=this.plano;this.quer=0;ult=0;vez=sorte(.4,1.2);this.cd[n]=DESCE[n];this.acertou=0;this.toca(n,0,.14);this.chocalha(.3,1.7);return;}if(!this.quer)this.mede=sorte(.3,.9);}
      if(Math.random()<dt*.3)this.sent=-this.sent;let tg=this.sent*.40;for(const o of L.L)if(o!==this&&o.luta){const q=volta(Math.atan2(ox,oz)-Math.atan2(o.ax,o.az));if(Math.abs(q)<1.4)tg+=(q>=0?1:-1)*(1.4-Math.abs(q));}tg=clamp(tg,-1.3,1.3)*(this.i?1:.6);const al=this.quer?this.M[this.plano].alvo-.05:R,vr=clamp((al-d)*2.2,-1.7,1.3);this.move(ox*vr+oz*tg,oz*vr-ox*tg,dt);}
    escolhe(){let s=0;const w={};for(const n of ARSENAL[this.i])if(!(this.cd[n]>0))s+=w[n]=PESO[n]*(n==='empurrao'&&player.blocking?3:1);let q=Math.random()*s;for(const n in w)if((q-=w[n])<=0)return n;return null;}
    golpe(cl,dt,d){const W=GOLPES[cl],t=this.t;if(!W||this.est!=='luta')return;let k=W.findIndex(w=>t<w[1]+dt);if(k<0)return;const[a,b,pct,o]=W[k];if(t<a-.08)this.gira(this.yaw+this.ang(),k?110:150,dt);
      /* o passo da frente fecha a distância */if(t<b&&t>a-.34){const f=d-BAC[cl];if(f>0)this.leva(0,Math.min(1.8*dt,f*RG)/this.S);}
      if(t<a){this.ponta=null;return;}if(!this.feito['s'+k]){this.feito['s'+k]=1;this.som(this.i===3?'corrente':'asas',{v:this.i===3?.7:.4,rate:[1.3,.9,1.15,1.2][this.i],ref:5});}if(this.feito['b'+k])return;
      this.poe();const C=this.C,p=player.pos,y=chao(p.x,p.z);C.g.updateMatrixWorld(true);let foi=false;
      if(o.corpo)foi=d<1.25&&Math.abs(this.ang())<.7;else{const g=this.elos?this.elos.P.slice(4):this.T.pontas.map(z=>V(-q2*.09,-q2*.09,z).applyQuaternion(C.rot.espada).add(C.pos.espada).applyMatrix4(C.g.matrixWorld)),A=this.ponta||g;this.ponta=g.map(v=>v.clone());for(let i=0;i<g.length&&!foi;i++)for(let j=1;j<=4;j++){const q=A[i].clone().lerp(g[i],j/4);if(H(q.x-p.x,q.z-p.z)<.44&&q.y>y+.05&&q.y<y+1.95){foi=true;break;}}}
      if(!foi||player.rollT>0)return;this.feito['b'+k]=1;this.acertou=1;if(fere(pct,o,-this.ax,-this.az,this)==='aparou')this.abala(2.2);}

    /* ================= LEVAR GOLPE ================= */
    abala(t){const e=this.e;this.tonto=t;e.postureBroken=t;this.quer=0;this.toca('dano',.16,.07);this.chocalha(.6,1.1);}
    leva_(dano){const e=this.e,pes=player.atkHeavy,cl=this.clip;this.calmo=0;
      if(this.est==='monte'){/* no chão só o crânio conta */if(this.ra<0&&this.u>.75)this.quebra();return;}
      if(this.est==='posto'){this.acorda();if(this.i===3)flashPrompt('A reza parou.');}
      /* o escudo do guarda aguenta o golpe leve de frente */
      if(this.i===0&&!pes&&!(this.tonto>0)&&(!cl||cl==='empurrao')&&this.modo!=='correr'&&Math.abs(this.ang())<1.0){this.som('tabua',{v:.8,rate:1.1});e.posture=(e.posture??this.T.po)-dano*.45;L.escudo=(L.escudo||0)+1;if(e.posture<=0)this.abala(1.8);return;}
      let d=Math.max(1,Math.round(dano*(this.tonto>0?1.3:1)));{const h=e.hp;e.hp=h+1e5;_de(e,d,0);d=h+1e5-e.hp;e.hp=h;}
      this.chocalha(.6,.95);if(e.hp-d<=0){this.cai(pes);return;}e.hp-=d;e.hurtT=.12;const q=this.tonto>0;e.posture=(e.posture??this.T.po)-dano*(pes?1.2:.5);if(q||cl==='levanta')return;if(e.posture<=0){this.abala(1.8);return;}
      if(pes||this.i===1&&!cl||!cl&&Math.random()<.5){this.quer=0;this.toca('dano',.16,.06);}}
    /* desmonta. Da segunda vez, ou se o golpe foi pesado o bastante para partir o crânio, não volta */
    cai(pes){const e=this.e,b=this.p.bacia,dx=this.ax,dz=this.az,l=H(dx,dz)||1,s=Math.sin(this.yaw),c=Math.cos(this.yaw),x=dx/l*.42,z=dz/l*.42;this.leva(b[0],b[2]);const p=desl(this.p,-b[0],-b[2]);this.C.g.position.set(this.x,chao(this.x,this.z),this.z);this.C.livre={};poseE(this.C,p);this.S_=solta(this.C,this.i+1+(this.caiu?4:0),[x*c-z*s,x*s+z*c]);
      this.est='monte';this.u=0;this.ra=-1;this.racha=0;this.fim=this.caiu||pes?1:0;this.clip=null;this.quer=0;this.tonto=0;e.postureBroken=0;e.state='idle';this.feito={};this.som('galho',{v:.9,rate:.8,ref:6,prio:1});this.som(this.i===1?'tabua':this.i===3?'corrente':'metal',{v:.6,rate:.8,ref:5});
      if(this.fim){this.racha=pes?.6:0;this.morre();}else{this.caiu=1;e.hp=Math.round(this.T.hp*.5);if(!L.aviso){L.aviso=1;flashPrompt('Os ossos ainda se mexem. O crânio ficou inteiro.');}}}
    quebra(){this.ra=0;this.fim=1;this.som('galho',{v:1,rate:.6,ref:6,prio:1});if(this.u>SOBE-.95){/* já se juntava: o que estava no ar cai de novo */this.S_=solta(this.C,this.i+9,[0,0]);this.u=0;}const p=this.C.pos.cabeca.clone().applyMatrix4(this.C.g.matrixWorld);spawnBurst(p.x,p.y+.1,p.z,0xcfc3a0,10);hitStopT=Math.max(hitStopT,.05);this.morre();}
    monta_(){const C=this.C;if(this.racha&&this.u>this.racha&&this.ra<0)this.ra=0;const v=(this.u-SOBE)/JUNTA,p=this.M.desmonta.f(.24+Math.min(this.u,SOBE+JUNTA));this.p=p;C.livre={};poseE(C,p);const r=desmonta(C,this.S_,this.u,{racha:this.ra,volta:this.fim?1e9:SOBE});if(this.elos)this.elos.anda(C,this.dt,chao);return r;}
    monte(dt){this.dt=dt;this.u+=dt;if(this.ra>=0)this.ra+=dt;const u=this.u,C=this.C,f=this.feito;if(!f.a&&u>.45){f.a=1;this.som('queda',{v:.5,rate:1.3});}if(!f.b&&u>.75){f.b=1;this.chocalha(.35,1.9);}if(!this.fim&&!f.c&&u>SOBE-.9){f.c=1;this.chocalha(.6,2.0);}if(!this.fim&&!f.d&&u>SOBE+.2){f.d=1;this.chocalha(.7,1.2);}
      /* assentado, não gasta conta */if(!(this.fim?u>4&&(this.ra<0||this.ra>2.5):u>2.6&&u<SOBE-1)||!f.z){if(this.fim?u>4:u>2.6)f.z=1;const C0=!this.monta_();if(C0){C.livre={};encaixa(C);this.p=this.M.desmonta.f(.24+SOBE+JUNTA);this.est='luta';this.e.state='chase';this.modo='guarda';this.t=0;this.bl=0;this.gx=this.gz=0;this.mede=sorte(.3,.8);this.e.posture=this.T.po;L.remontou=(L.remontou||0)+1;this.poe(dt);return;}
        C.g.updateMatrixWorld(true);const p=C.pos.cabeca.clone().applyMatrix4(C.g.matrixWorld),k=ss(SOBE,SOBE+JUNTA,u),e=this.e;/* quem mira no monte mira no crânio */e.pos.set(mix(p.x,this.x,k),0,mix(p.z,this.z,k));}}
    morre(){const e=this.e;if(!this.solto)L.mortos|=1<<this.i;e.hp=1;_de(e,99,0);if(!e.dead)e.dead=true;e.state='idle';if(lockTarget===e)lockTarget=null;saveGame();}
    quadro(){const l=camera.position.distanceTo(this.C.g.position)<(this.perto?18:16);if(l!==this.perto){this.perto=l;this.C.detalhe(l?0:1);}}
  }

  /* ================= MONTAR ================= vem quando alguém chega a 150 m; some a 240 */
  const bytes=t=>{const s=atob(t),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u;},folga=()=>new Promise(r=>setTimeout(r));
  raiz=new THREE.Group();raiz.userData.keep=true;raiz.visible=false;scene.add(raiz);
  const monta=()=>{if(fase)return L.pronta;fase=1;const t0=performance.now();return L.pronta=(async()=>{const[P,Q,R]=await Promise.all([__pacote('esqueletos'),__pacote('cavaleiro'),__pacote('vazios')]),TL=new THREE.TextureLoader(),tx=async(u,cor,rep=1)=>{const x=await V8.umaSo(u,cor,rep);if(rep)x.wrapS=x.wrapT=THREE.RepeatWrapping;x.anisotropy=4;x.colorSpace=cor?THREE.SRGBColorSpace:THREE.NoColorSpace;return x;},par=(D,n,c=1)=>Promise.all([tx(D[n+'-c'],c),tx(D[n+'-n'],0)]);
      const[aco,sarja,elos,couro,pedra,feltro,canhamo,linho,espinha,viga,gente]=await Promise.all([par(Q,'aco',0),par(Q,'sarja'),par(Q,'elos',0),par(Q,'couro'),par(Q,'pedra'),par(R,'feltro'),par(R,'canhamo'),par(R,'linho'),par(R,'espinha'),par(R,'viga'),tx(R.gente,1,0)]),TX={aco,sarja,elos,gente};for(const[n,t]of Object.entries({couro,pedra,feltro,canhamo,linho,espinha,viga})){TX[n+'-c']=t[0];TX[n+'-n']=t[1];}await folga();
      cemG=COPIA?new THREE.Group():P0.monta(raiz,TX,await V8.gundar.desempacota(bytes(P.cemiterio)));const mats=G.materias(TX);
      for(let i=0;i<4;i++){await folga();const a=new Esqueleto(i),partes=await V8.gundar.desempacota(bytes(P['corpo-'+i])),E=new Int16Array(await new Response(new Blob([bytes(P['borda-'+i])]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()),n=E.length/4,c=a.C=new G.Corpo(i===3?G.OSSOS_M:G.OSSOS);for(const s of'ED'){c.polos['braco'+s]=V(0,0,-1);c.polos['coxa'+s]=V(0,0,1);}c.tipo=i;c.veste(partes,mats);
        /* peça miúda não faz sombra que se veja */c.sombra.forEach((h,j)=>{if(/dente|carne|couro|corda|faixa|trapo|bota|capelo/.test(c.longe[j].name))c.g.remove(h);});
        let v=0;const k_=[0,0],J=[c.malhas,c.longe];for(const p of partes){const m=p.P.length/3,b=new Float32Array(m*4);for(let k=0;k<m;k++,v++)for(let s=0;s<4;s++)b[k*4+s]=E[s*n+v]/32767*3;J[p.l][k_[p.l]++].geometry.setAttribute('aE',new THREE.BufferAttribute(b,4));}
        c.raiz=V(0,.96,0);c.g.scale.setScalar(a.S);c.g.traverse(o=>{o.userData.keep=true;});raiz.add(c.g);if(i===3)a.elos=new G.Corrente();L.L.push(a);}
      for(let i=0;i<15&&!av&&troncos().length<12;i++)await new Promise(r=>setTimeout(r,200));renasce();if(COPIA)V8.tinge(L,raiz);try{await renderer.compileAsync(raiz,camera,scene);}catch(x){}L.ms=performance.now()-t0|0;L.ok=1;if(av)ergue();})().catch(x=>{console.error('Esqueletos',x);L.erro=String(x&&x.stack||x);});};
  const renasce=()=>{for(const a of L.L)a.nasce();if(P0.caixa)P0.caixa.visible=!L.caixa;};

  /* ================= FORA DO CEMITÉRIO ================= quem cava uma cova pode acordar um. Empresta um corpo daqui, que só serve se ninguém o vê aqui:
     tipo = 0 guarda, 1 aldeão, 2 cavaleiro, 3 monge. Devolve false se não puder. Já se juntou uma vez: caindo, não volta. Some quando o jogador passa de 60 m, e não fica gravado. */
  const ergue=()=>{for(const a of L.L){a.tira();a.C.g.visible=false;}cemG.visible=false;if(av.bando){av.bando.forEach((t,k)=>{const a=L.L[t],q=av.lugar(k);a.solto=q;a.nasce();a.C.detalhe(1);a.perto=false;});troncos();return;}
    const a=L.L[av.tipo];a.solto=av;a.nasce();troncos();const v=L.aviso;L.aviso=1;a.cai(false);L.aviso=v;a.e.hp=a.T.hp;a.u=SOBE-1.3;a.feito={a:1,b:1};a.C.detalhe(0);a.perto=true;};
  const some=()=>{const V_=av.bando||[av.tipo];av=null;for(const t of V_){const a=L.L[t];if(a){a.tira();a.solto=null;a.C.g.visible=false;a.est='ausente';}}itO.x=O.x;itO.z=O.z;if(cemG)cemG.visible=true;if(L.ok)troncos();};
  L.acorda=(x,z,yaw=0,tipo=1)=>{if(tipo%1)tipo=[1,1,0,1,3,2][tipo*6|0];/* quebrado, de 0 a 1: sorteio, com mais aldeão */if(av&&av.bando&&H(player.pos.x-av.x,player.pos.z-av.z)>90)some();if(av||!TIPO[tipo]||player.zone!==Zn||H(player.pos.x-O.x,player.pos.z-O.z)<250||L.erro||fase&&!L.ok)return false;av={x,z,yaw,tipo,rev:0};itO.x=x;itO.z=z;if(L.ok)ergue();else monta();return true;};L.solto=()=>av&&L.ok&&!av.bando?L.L[av.tipo]:null;
  /* o território (89zyb) leva alguns daqui para outro lugar, já de pé. tipos = quem vai; lugar(k) = onde fica o k-ésimo */
  L.leva=(x,z,tipos,lugar)=>{if(av||player.zone!==Zn||H(player.pos.x-O.x,player.pos.z-O.z)<250||L.erro||fase&&!L.ok)return false;av={x,z,bando:tipos,lugar,rev:0};itO.x=x;itO.z=z;if(L.ok)ergue();else monta();return av;};L.levado=()=>av;L.devolve=()=>{if(av&&av.bando)some();};

  /* ================= TEMPO ================= */
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);tique(dt);};let fora=1,tA=0;
  function tique(dt){const D=player.zone!==Zn?1e9:H(player.pos.x-O.x,player.pos.z-O.z);if(!fase){if(D<150)monta();return;}if(!L.ok)return;if(av&&(D<240||H(player.pos.x-av.x,player.pos.z-av.z)>(av.bando?320:60)))some();raiz.visible=D<240||!!av;if(D>=240&&!av){if(!fora){fora=1;for(const a of L.L)a.tira();}return;}if(fora&&!av){fora=0;renasce();}
    if(dt<=0)return;dt=Math.min(dt,.05);vez-=dt;ult+=dt;if((tA-=dt)<0){tA=3;troncos();}vj=mix(vj,Math.min(9,H(player.pos.x-px,player.pos.z-pz)/dt),Math.min(1,dt*6));px=player.pos.x;pz=player.pos.z;
    if(emp){player.pos.x+=emp.x*dt;player.pos.z+=emp.z*dt;emp.x*=1-dt*4;emp.z*=1-dt*4;collide(player.pos,.55,Zn);if((emp.t-=dt)<=0)emp=null;}
    for(const a of L.L){if(!a.e)continue;/* outro sistema refez a lista de inimigos */if(!a.e.dead&&!enemies.includes(a.e))enemies.push(a.e);if(a.e.dead){if(a.est!=='monte'){a.fim=1;a.cai(false);}a.monte(dt);}a.quadro();}}

  /* ================= O QUE FICA ================= */
  const ACHA=['Entre as costelas, um elo de cota inteiro. O resto da malha virou pó de ferrugem.','A mão ainda fecha no cabo. Na madeira, riscos de faca: vinte e três, um por colheita.','Uma peça de placa com furo de lança. O furo é por trás.','Contas de osso num fio podre. Cada uma tem um dente gravado.'],perto=()=>L.L.find(a=>a.est==='monte'&&a.e&&a.e.dead&&a.u>2.5&&!((av||L)[av?'rev':'revistados']>>a.i&1)&&H(player.pos.x-a.x,player.pos.z-a.z)<1.9);
  const itO=addInteract(Zn,O.x,O.z,60,'Revirar os ossos',()=>{const a=perto();if(!a)return;if(av)av.rev|=1<<a.i;else L.revistados|=1<<a.i;const n=[9,4,17,6][a.i]+(Math.random()*6|0);player.coins+=n;showDialogue('Entre os ossos',ACHA[a.i]+' E '+n+' Lume.');saveGame();},{cond:()=>!!perto()});
  if(!COPIA){const m=P0.mundo(1.47,-3.22);addInteract(Zn,m.x,m.z,1.9,'Tirar a caixa do monge',()=>{L.caixa=1;P0.caixa.visible=false;player.coins+=30;const a=L.L[3];if(a.vivo&&a.est==='posto')a.acorda();showDialogue('Caixa de cinta de ferro','Trinta Lume e um papel dobrado: «Pela alma de quem me abrir a cova.» Atrás de você, a reza parou.');saveGame();},{cond:()=>L.ok&&!L.caixa});}
  const _de=COPIA?COPIA.de:damageEnemy;if(!COPIA)damageEnemy=function(e,dano,k){if(!e.eq||e.eq.e!==e||e.kind!=='esqueleto')return _de(e,dano,k);if(!e.dead)e.eq.leva_(dano);};

  /* ================= GUARDAR ================= */
  const CH=['mortos','revistados','caixa'],_se=V8.saveExtra;if(!COPIA)V8.saveExtra=()=>({..._se(),esqueletos:Object.fromEntries(CH.map(n=>[n,L[n]]))});
  const _ax=V8.applyExtra;if(!COPIA)V8.applyExtra=d=>{_ax(d);const q=d&&d.esqueletos||{};for(const n of CH)L[n]=+q[n]||0;emp=null;if(av)some();if(L.ok)renasce();};
  /* para os testes */Object.assign(L,{tique,monta,quem:()=>player,bate:(i,d,p)=>{player.atkHeavy=!!p;damageEnemy(L.L[i].e,d,0);player.atkHeavy=false;},chao,mundo:P0.mundo,local:P0.local,renasce,GOLPES,BAC,VEL,caixa_:()=>interactables.find(q=>q.label==='Tirar a caixa do monge'),rev:()=>interactables.find(q=>q.label==='Revirar os ossos')});
  return L;
});
