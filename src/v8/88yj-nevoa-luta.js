/* ---------- O QUE ANDA NA NÉVOA: ESCUTA, PISA E ESPERA ----------
   Ficha em docs/INIMIGOS-COMBATE.md, seção 7; estudo em previas/inimigos/nevoa/LEIA.md. O corpo sai da prévia aprovada (88yh); o lugar é 16t e 88yi.
   Ele não vê. Correr, rolar e golpear dizem onde o jogador está; parado, o jogador some para ele. Pisa onde ouviu por último.
   O sino o trava, o fogo o faz recuar, e só o tornozelo está à altura da espada: três cortados e ele cai. Raro: morto, não volta.
   Ligado no jogo normal em 25/12, com o sim de Felipe. */
if(V8.baixada){
  const G=V8.nevoa,P0=V8.baixada,{V,mix,clamp,ss}=V8.gundar,{MOV,PE,NP,FA,DU,mk,li,passo,poseN,tam}=G,H=Math.hypot,PI=Math.PI,GR=PI/180,Zn='vila',N='O que Anda na Névoa',RG=V8.REGUA;/* medidas do corpo dele valem na régua: rot e loc levam dela para o mundo e de volta */
  const volta=a=>((a+PI)%(2*PI)+2*PI)%(2*PI)-PI,sorte=(a,b)=>a+(b-a)*Math.random(),chao=(x,z)=>groundH(x,z),hoje=()=>gameDay||1,frac=x=>x-Math.floor(x),PARA=mk({});
  const HP=420,CORTE=.27,CAI=[-.34,1.88];/* onde a mão do pisão bate, no corpo dele */
  const L=V8.nevoaLuta={ok:0,ms:0,morto:0,revistado:0,dor:0,visto:0,X:P0.X,Z:P0.Z,acertos:0,pisoes:0};
  let raiz=null,fase=0,C=null,TR=null,e=null,emp=null,B=null,tPert=0,sinos=[];
  /* a tela lida com a mesma pose para qualquer perna: troca esquerda e direita, frente e trás */
  const espelha=(p,n)=>{const X=n[1]==='D'?-1:1,Z=n[0]==='T'?-1:1;if(X>0&&Z>0)return p;const q={tam:p.tam,F:{}},g=(v,a,b,c)=>[v[0]*a,v[1]*b,v[2]*c];q.r=[p.r[0]*X,p.r[1],p.r[2]*Z];for(const k of'blp')q[k]=g(p[k],Z,X*Z,X);for(const k of['n','n2','c'])q[k]=g(p[k],1,X,X);
    for(const m of NP){const d=(Z<0?(m[0]==='F'?'T':'F'):m[0])+(X<0?(m[1]==='E'?'D':'E'):m[1]),f=p.F[m];q.F[d]={...f,p:[PE[d][0]+(f.p[0]-PE[m][0])*X,f.p[1],PE[d][2]+(f.p[2]-PE[m][2])*Z],g:f.g*X};}return q;};
  const joga=(x,z,f)=>{emp={x:x*f,z:z*f,t:.35};};

  /* o que ele ouve: 0 parado, 1 correndo, rolando ou batendo */
  const ruido=()=>{const v=H(player.vel.x,player.vel.z),n=(player.terrain&&player.terrain.noise)||1;return player.rollT>0?1:player.atkT>0?.75:v>4.2?.9*n:v>1.9?.42*n:v>.4?.15*n:0;};
  const tocha=()=>(player.torchOn||player.weapon==='tochaArma')&&player.torch>0;
  const pisoteia=(pct,x,z,o)=>{const p=player.pos,q=H(p.x-x,p.z-z)||1,dx=(p.x-x)/q,dz=(p.z-z)/q;V8.danoDe&&V8.danoDe(x,z);L.acertos++;let d=player.maxHp*pct/100;parryT=0;
    if(player.blocking&&player.st>0){player.st-=player.maxSt*(o.tira||.3);V8.som('tabua',p.x,p.z,{v:.8,rate:.7});if(player.st<=0){player.st=0;player.blocking=false;player.hurtT=.8;d*=.6;}else d*=.3;}
    const b=player.blocking;player.blocking=false;damagePlayer(Math.max(1,d),{trueDmg:true,attackerName:N});player.blocking=b;hitStopT=Math.max(hitStopT,.05);camShake=Math.max(camShake,.1+pct*.01);joga(dx,dz,o.joga);};

  /* ================= O BICHO ================= x,z,yaw do corpo; W = onde cada mão está no mundo, y = quanto está erguida */
  const novo=()=>{const m=P0.mundo(3,-6);return{x:m.x,z:m.z,yaw:P0.yaw+sorte(-1,1),clip:null,esp:null,t:0,modo:'parado',tM:0,fa:.12,vx:0,vz:0,om:0,Tz:4.4,W:null,p:null,ant:null,bl:0,bd:.3,est:'calmo',ouv:null,tO:99,cdP:2,cdF:0,tS:99,troca:sorte(12,30),alvo:null,dano:{},cort:{},manco:null,mira:null,feito:{},alv:'FE',foge:0,tx:0,cdT:0,mT:0,gy:0};};
  const rot=(b,x,z)=>{const s=Math.sin(b.yaw),c=Math.cos(b.yaw);return[b.x+(x*c+z*s)*RG,b.z+(z*c-x*s)*RG];},loc=(b,x,z)=>{const s=Math.sin(b.yaw),c=Math.cos(b.yaw),X=x-b.x,Z=z-b.z;return[(X*c-Z*s)/RG,(X*s+Z*c)/RG];};
  const planta=b=>{b.W={};for(const n of NP){const[x,z]=rot(b,PE[n][0],PE[n][2]);b.W[n]={x,z,y:0,ar:0,x0:x,z0:z};}};
  const som=(n,o,x=B.x,z=B.z)=>V8.som(n,x,z,o);
  const baque=(n,f,golpe)=>{const w=B.W[n],p=player.pos,d=H(w.x-p.x,w.z-p.z),y=chao(w.x,w.z);spawnBurst(w.x,y+.05,w.z,0x4a3c28,Math.min(26,6+f*12|0));camShake=Math.max(camShake,.16*f/(1+d/5));som('queda',{v:Math.min(1,.55+.3*f),rate:.42+.08*Math.random(),ref:14,max:130,prio:golpe?3:1,legenda:!golpe&&d>16&&d<80&&B.est==='calmo'&&Math.random()<.35?'um passo pesado, sem dono':undefined},w.x,w.z);if(golpe)som('splash',{v:.5,rate:.6,ref:8},w.x,w.z);
    /* a mão que pousa também machuca */if(!golpe&&d<.62*RG&&B.cdT<=0&&player.rollT<=0&&!player.dead&&player.zone===Zn){B.cdT=1.4;pisoteia(9,w.x,w.z,{joga:2.6,tira:.2});}};

  const muda=(clip,modo,bd=.35,esp=null)=>{const b=B;b.ant=b.p;b.bl=b.bd=bd;b.clip=clip;b.esp=esp;b.t=0;b.feito={};if(modo)b.modo=modo;};
  /* pose do corpo agora, sem os pés */
  const alvoPose=b=>{if(b.clip){const m=MOV[b.clip],p=m.f(Math.min(b.t,m.dur));return b.esp?espelha(p,b.esp):p;}if(b.modo==='anda'){const v=H(b.vx,b.vz),k=clamp(v/.55+Math.abs(b.om)*2,.25,1);return li(PARA,passo(b.fa*4.4,{manca:b.manco}),k);}return MOV.imovel.f(b.tM%13);};
  const pes=(b,q,dt)=>{for(const n of NP){const w=b.W[n],f=q.F[n];
      if(!b.clip&&b.modo==='anda'){const u=frac(b.fa-FA[n]),du=b.manco===n?.60:DU;if(u<du){if(w.ar){w.ar=0;w.y=0;baque(n,b.est==='calmo'?.55:.75);}}
        else{const v1=(u-du)/(1-du);if(!w.ar){/* quem começa a andar no meio da passada desta mão a deixa no chão */if(v1>.4)continue;w.ar=1;w.v0=v1;w.x0=w.x;w.z0=w.z;}const v0=w.v0||0,v=clamp((v1-v0)/(1-v0),0,1),r=(1-v1)*(1-du)*b.Tz+b.Tz*DU*.5,yw=b.yaw+b.om*r,s=Math.sin(yw),c=Math.cos(yw),X=b.x+b.vx*r+(PE[n][0]*c+PE[n][2]*s)*RG,Z=b.z+b.vz*r+(PE[n][2]*c-PE[n][0]*s)*RG,k=v*v*(3-2*v),ax=mix(w.x0,X,k)-w.x,az=mix(w.z0,Z,k)-w.z,pp=Math.min(1,9*dt/(H(ax,az)||1));w.x+=ax*pp;w.z+=az*pp;w.y=(b.manco===n?.30:.62)*Math.pow(Math.sin(PI*Math.pow(v,.82)),1.15);}}
      else{/* parado ou em golpe: mão no chão não escorrega; a que está no ar segue o movimento */let[X,Z]=rot(b,f.p[0],f.p[2]);if(n==='FD'&&b.mira&&b.clip==='pisa'){const k=ss(.4,1.15,b.t)*(1-ss(3.55,4.3,b.t));X+=b.mira[0]*k;Z+=b.mira[1]*k;}
        const h=f.p[1];if(h>.03){const k=1-Math.exp(-dt*(b.t<.35?9:26));w.x=mix(w.x,X,k);w.z=mix(w.z,Z,k);w.y=b.t<.35?mix(w.y,h,1-Math.exp(-dt*12)):h;w.ar=1;w.v0=0;}else if(w.ar){const k=1-Math.exp(-dt*12);if(!b.clip){w.x=mix(w.x,X,k);w.z=mix(w.z,Z,k);}w.y=Math.max(0,w.y-dt*(b.clip==='pisa'?30:3.2));if(w.y<=0){w.ar=0;if(!b.clip)baque(n,.5);}}}
      /* a perna tem fim */const[lx,lz]=loc(b,w.x,w.z),qx=PE[n][0]>0?.31:-.31,qz=PE[n][2]>0?.5:-.6,dx=lx-qx,dz=lz-qz,d=H(dx,dz),m=b.est==='morto'?4:2.35;if(d>m){const[X2,Z2]=rot(b,qx+dx/d*m,qz+dz/d*m);w.x=X2;w.z=Z2;}}};
  const pinta=(b,dt)=>{const q=alvoPose(b),k=b.bl>0?ss(0,1,1-b.bl/b.bd):1,p=b.ant&&k<1?li(b.ant,q,k):q;pes(b,q,dt);b.p=p;
    let y=0;for(const n of NP)y+=chao(b.W[n].x,b.W[n].z)/4;b.gy=b.gy?mix(b.gy,y,Math.min(1,dt*4)):y;const d={...p,F:{}};for(const n of NP){const w=b.W[n],[x,z]=loc(b,w.x,w.z);d.F[n]={...p.F[n],p:[x,(chao(w.x,w.z)-b.gy)/RG+w.y,z]};}
    C.g.position.set(b.x,b.gy,b.z);C.g.rotation.y=b.yaw;L.folga=poseN(C,d);tam.value=p.tam;C.g.updateMatrixWorld(true);};
  const longeDele=()=>H(B.x-player.pos.x,B.z-player.pos.z);

  /* ================= ANDAR ================= */
  const anda=(wx,wz,yaw,vel,dt)=>{const b=B;if(b.clip)return;if(b.modo!=='anda')muda(null,'anda',.6);const Tz=b.Tz=mix(b.Tz,vel>1?1.95:vel>.3?4.0:2.8,1-Math.exp(-dt*1.4)),d=H(wx,wz)||1,m=b.manco?.62:1,k=1-Math.exp(-dt*1.6);b.vx=mix(b.vx,wx/d*vel*m,k);b.vz=mix(b.vz,wz/d*vel*m,k);const g=clamp(volta(yaw-b.yaw),-1,1)*(vel>1?.75:.38);b.om=mix(b.om,g,k);b.yaw=volta(b.yaw+b.om*dt);b.x+=b.vx*dt;b.z+=b.vz*dt;b.fa+=dt/Tz;};
  const para=dt=>{const b=B;if(b.clip)return;if(b.modo==='anda'){/* acerta as mãos antes de parar */let f=0;for(const n of NP){const[x,z]=loc(b,b.W[n].x,b.W[n].z);f=Math.max(f,H(x-PE[n][0],z-PE[n][2]));if(b.W[n].ar)f=9;}if(f>.62){anda(0,0,b.yaw,0,dt);return;}b.vx=b.vz=b.om=0;muda(null,'parado',.8);}};
  /* anda até que o pisão caia no ponto que ouviu */
  const vaiPisar=(q,dt)=>{const b=B,yaw=Math.atan2(q.x-b.x,q.z-b.z)+.17,s=Math.sin(yaw),c=Math.cos(yaw),X=q.x-(CAI[0]*c+CAI[1]*s)*RG,Z=q.z-(CAI[1]*c-CAI[0]*s)*RG,dx=X-b.x,dz=Z-b.z,d=H(dx,dz),l=H(X-P0.X,Z-P0.Z)>34;if(l||d<.25){anda(0,0,yaw,0,dt);return;}anda(dx,dz,yaw,1.55*clamp(d/.8,.35,1),dt);};

  /* ================= DECIDIR ================= */
  const pensa=(_,dt)=>{const b=B;if(!C||dt<=0||!e||e.dead)return;dt=Math.min(dt,.05);const p=player.pos,d=longeDele(),vivo=!player.dead&&player.zone===Zn;b.t+=dt;b.tM+=dt;b.bl=Math.max(0,b.bl-dt);b.tO+=dt;b.tS+=dt;b.cdP-=dt;b.cdF-=dt;b.cdT-=dt;b.foge-=dt;if(b.est==='espera')b.tE+=dt;e.hurtT=Math.max(0,e.hurtT-dt);
    /* ouvir: longe o som erra o lugar */const r=vivo?ruido():0;if(r*34>d&&b.clip!=='sino'){const er=Math.min(1.4,d*.045);if(!b.ouv||b.tO>.12){b.ouv={x:p.x+sorte(-er,er),z:p.z+sorte(-er,er)};b.tO=0;}if(b.est!=='caca'){if(b.est==='calmo'){L.visto=1;flashPrompt('O passo parou. Ele ouviu você.');V8.ameacaDe(b.x,b.z);if(b.modo==='parado'||!b.clip)b.cdP=Math.max(b.cdP,1.1);}b.est='caca';}}
    if(!vivo||H(p.x-P0.X,p.z-P0.Z)>62){if(b.est!=='calmo'){b.est='calmo';b.ouv=null;b.alvo=null;b.troca=6;}}
    e.state=b.est==='caca'?'chase':'patrol';
    if(b.clip){golpe(dt);const m=MOV[b.clip];if(b.t>=m.dur-.02){const era=b.clip;if(era==='fogo'){/* o corpo recuou de verdade */const[x,z]=rot(b,0,-.70);b.x=x;b.z=z;b.p={...b.p,r:[b.p.r[0],b.p.r[1],b.p.r[2]+.70]};b.foge=3.5;}b.mira=null;muda(null,'parado',.45);b.vx=b.vz=b.om=0;if(era==='escuta')b.troca=sorte(6,14);}}
    else if(vivo&&tocha()&&d<5.4&&b.cdF<=0){b.cdF=sorte(9,13);muda('fogo',null,.3);som('folego',{v:.6,rate:.45,ref:9,prio:2});L.fogo=(L.fogo||0)+1;}
    else if(b.foge>0&&vivo)anda(b.x-p.x,b.z-p.z,Math.atan2(p.x-b.x,p.z-b.z),.9,dt);
    else if(b.est==='caca'&&!b.ouv){b.est='espera';b.tE=0;}
    else if(b.est==='caca'){const q=b.ouv,[x,z]=loc(b,q.x,q.z),dx=x-CAI[0],dz=z-CAI[1];
      if(b.cdP<=0&&b.tO<3.2&&Math.abs(dx)<1.0&&dz>-1.0&&dz<.95){pisa(dx,dz);}
      else if(b.tO>3.4){/* perdeu o som: fica imóvel, até quarenta segundos */b.est='espera';b.tE=0;}
      else vaiPisar(q,dt);}
    else if(b.est==='espera'){para(dt);if(b.modo==='parado'&&b.tE>5&&!b.baixou&&d<9){b.baixou=1;muda('escuta',null,.5);som('folego',{v:.45,rate:.4,ref:7,prio:1});}if(b.tE>40){b.est='calmo';b.baixou=0;b.ouv=null;flashPrompt('O passo recomeça, mais longe.');}}
    else passeia(dt);
    if(b.est==='caca')b.baixou=0;corpoACorpo(p,vivo);poeAlvo(p);pinta(b,dt);};
  const passeia=dt=>{const b=B;b.troca-=dt;if(b.alvo){const dx=b.alvo.x-b.x,dz=b.alvo.z-b.z,d=H(dx,dz);if(d<1.2||b.troca<-30){b.alvo=null;b.troca=sorte(10,26);}else{const a=Math.atan2(dx,dz),g=Math.abs(volta(a-b.yaw));const s=Math.sin(b.yaw),c=Math.cos(b.yaw);anda(s,c,a,g>1.1?.2:.68,dt);}}else{para(dt);if(b.troca<0){const a=sorte(0,6.28),r=sorte(4,12);b.alvo={x:P0.X+Math.cos(a)*r,z:P0.Z+Math.sin(a)*r};}}};
  const pisa=()=>{const b=B;b.cdP=sorte(5.2,6.6);b.vx=b.vz=b.om=0;b.mira=[0,0];muda('pisa',null,.3);L.pisoes++;som('torce',{v:.7,rate:.5,ref:9,prio:2,legenda:'juntas estalam lá em cima'});V8.ameacaDe(b.x,b.z);};
  const golpe=dt=>{const b=B,t=b.t;if(b.clip==='pisa'){/* mira no último som até travar o golpe */if(t<1.06&&b.ouv){const a=volta(Math.atan2(b.ouv.x-b.x,b.ouv.z-b.z)+.17-b.yaw);b.yaw=volta(b.yaw+clamp(a,-.55*dt,.55*dt));const[x,z]=rot(b,...CAI),dx=b.ouv.x-x,dz=b.ouv.z-z,d=H(dx,dz),k=Math.min(1,1.15*RG/(d||1));b.mira=[dx*k,dz*k];}
      if(t>=1.47&&!b.feito.b){b.feito.b=1;const w=b.W.FD;w.y=0;w.ar=0;baque('FD',1.6,1);const p=player.pos,d=H(p.x-w.x,p.z-w.z);if(!player.dead&&player.zone===Zn&&player.rollT<=0){if(d<.85*RG)pisoteia(38,w.x,w.z,{joga:4.2,tira:.62});else if(d<2.1*RG){player.st=Math.max(0,player.st-player.maxSt*.16);joga((p.x-w.x)/d,(p.z-w.z)/d,1.6);L.tremeu=(L.tremeu||0)+1;}}}}
    else if(b.clip==='tornozelo'){if(t>.62&&!b.feito.b){b.feito.b=1;baque(b.esp,1.1);som('folego',{v:.8,rate:.35,ref:12,prio:2});}}
    else if(b.clip==='fogo')for(const[q,n]of MOV.fogo.bate)if(t>q&&!b.feito[n]){b.feito[n]=1;baque(n,.5);}};
  /* a perna é um poste: o jogador contorna */
  const corpoACorpo=(p,vivo)=>{if(!vivo)return;for(const n of NP){const w=B.W[n];if(w.y>1.3)continue;const dx=p.x-w.x,dz=p.z-w.z,d=H(dx,dz);const R=.52*RG;if(d<R&&d>.001){p.x+=dx/d*(R-d);p.z+=dz/d*(R-d);}}};
  /* o alvo da espada é o tornozelo mais perto; troca só quando outro está bem mais perto */
  const poeAlvo=p=>{const b=B;let m=9e9,k=null;for(const n of NP){const w=b.W[n],d=H(p.x-w.x,p.z-w.z)+(w.y>.7?4:0)-(n===b.alv?.45:0);if(d<m){m=d;k=n;}}b.alv=k;e.pos.set(b.W[k].x,0,b.W[k].z);e.yaw=b.yaw;};

  /* ================= LEVAR GOLPE ================= */
  const leva_=dano=>{const b=B,n=b.alv,pes_=player.atkHeavy;let d=Math.max(1,Math.round(dano*(b.clip==='sino'?1.5:b.clip==='tornozelo'?1.25:1)));if(b.est!=='caca'){b.est='caca';b.cdP=Math.max(b.cdP,.8);}b.ouv={x:player.pos.x,z:player.pos.z};b.tO=0;_de(e,d,0);b.dano[n]=(b.dano[n]||0)+d;som('esfola',{v:.6,rate:.6},b.W[n].x,b.W[n].z);if(e.dead){morre();return;}e.hurtT=.12;
    if(b.dano[n]>=HP*CORTE&&!b.cort[n]){b.cort[n]=1;b.manco=n;L.cortes=Object.keys(b.cort).length;som('rasga',{v:.9,rate:.55,prio:2},b.W[n].x,b.W[n].z);if(L.cortes>=3){_de(e,e.hp+9,0);morre();return;}b.mira=null;b.vx=b.vz=b.om=0;muda('tornozelo',null,.12,n);b.cdP=sorte(2.2,3);flashPrompt(L.cortes===1?'O tendão estala. Ele manca.':'Outro tendão. Ele mal se segura.');}
    else if(pes_&&!b.clip)camShake=Math.max(camShake,.05);};
  const morre=()=>{const b=B;L.morto=1;b.est='morto';b.mT=0;b.mira=null;b.vx=b.vz=b.om=0;e.state='idle';sinos=[];if(lockTarget===e)lockTarget=null;muda('morte',null,.2);som('folego',{v:1,rate:.3,ref:18,prio:3,legenda:'um sopro comprido, e depois nada'});addKarma(4,'Derrubou o que andava na névoa.');saveGame();};
  const acaba=dt=>{const b=B,m=MOV.morte;b.mT+=dt;if(b.mT>m.dur+1.5)return;b.t=Math.min(m.dur-.01,b.t+dt);b.bl=Math.max(0,b.bl-dt);for(const[t,n,f]of m.bate)if(b.t>t&&!b.feito[n]){b.feito[n]=1;baque(n,f,1);}pinta(b,dt);const c=C.pos.peito.clone().applyMatrix4(C.g.matrixWorld);e.pos.set(c.x,0,c.z);};

  /* ================= SINO ================= o segundo toque seguido prende menos */
  const _ts=V8.tocaSino;V8.tocaSino=function(x,z,forte=1){_ts(x,z,forte);const b=B;if(!b||!e||e.dead||!L.ok||!raiz.visible||H(x-b.x,z-b.z)>120)return;const novo_=b.tS>26;b.tS=0;b.mira=null;b.vx=b.vz=b.om=0;muda('sino',null,.12);if(!novo_)b.t=4.3;b.est='caca';b.tO=9;L.travou=(L.travou||0)+1;};
  addInteract(Zn,P0.SINO.x,P0.SINO.z,1.9,'Tocar o sino de aviso',()=>{const t=V8.uTime.value;if(t-(L.toque||-9)<3)return;L.toque=t;P0.balanca();V8.tocaSino(P0.SINO.x,P0.SINO.z,1);sinos=[[1.8,.6],[3.6,.4]];});

  /* ================= MONTAR ================= vem quando alguém chega a 170 m; some a 260 */
  const bytes=t=>{const s=atob(t),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u;},folga=()=>new Promise(r=>setTimeout(r));
  raiz=new THREE.Group();raiz.userData.keep=true;raiz.visible=false;scene.add(raiz);
  const monta=()=>{if(fase)return L.pronta;fase=1;const t0=performance.now();return L.pronta=(async()=>{const[P,Q,R]=await Promise.all([__pacote('nevoa'),__pacote('cavaleiro'),__pacote('vazios')]),TL=new THREE.TextureLoader(),tx=async(u,cor)=>{const x=await TL.loadAsync(u);x.wrapS=x.wrapT=THREE.RepeatWrapping;x.anisotropy=4;x.colorSpace=cor?THREE.SRGBColorSpace:THREE.NoColorSpace;return x;},TX={};
      await Promise.all([['couro',Q],['tabua',Q],['pedra',Q],['viga',R],['ferro',Q,'aco']].flatMap(([n,D,k=n])=>['c','n'].map(async c=>{TX[n+'-'+c]=await tx(D[k+'-'+c],c==='c');})));await folga();
      P0.monta(raiz,TX,await V8.gundar.desempacota(bytes(P.varzea)));await folga();
      C=L.C=new G.Corpo(G.OSSOS);G.polos(C);C.veste(await V8.gundar.desempacota(bytes(P.corpo)),G.materias(TX,{t:V8.uTime}));C.g.scale.setScalar(RG);C.g.traverse(o=>{o.userData.keep=true;});raiz.add(C.g);await folga();
      TR=new G.Trapos({c:TX['couro-c'],n:TX['couro-n']});TR.m.userData.keep=true;TR.m.castShadow=false;raiz.add(TR.m);nasce();TR.poe(C);
      try{await renderer.compileAsync(raiz,camera,scene);}catch(x){}L.ms=performance.now()-t0|0;L.ok=1;})().catch(x=>{console.error(N,x);L.erro=String(x&&x.stack||x);});};
  const tira=()=>{if(!e)return;const i=enemies.indexOf(e);if(i>=0)enemies.splice(i,1);if(lockTarget===e)lockTarget=null;e=L.e=null;};
  const nasce=()=>{tira();tPert=0;B=L.B=novo();planta(B);L.cortes=0;sinos=[];const fora=L.morto;C.g.visible=TR.m.visible=!fora;pinta(B,1/60);TR.poe(C);if(fora)return;
    e=L.e={k:{g:C.g},pos:new THREE.Vector3(B.x,0,B.z),home:new THREE.Vector3(B.x,0,B.z),yaw:B.yaw,hp:HP,maxHp:HP,state:'patrol',atkT:0,cool:0,hurtT:0,walkPh:0,dead:false,souls:320,hitDone:false,zone:Zn,dmg:20,speed:1.5,alert:0,aggro:0,name:N,boss:false,bossId:null,slamCool:1e9,slamT:0,grabT:0,retreatT:0,ring:null,kind:'nevoa',zoneId:null,posture:1e6,eco:true,nv:1,brain:pensa};poeAlvo(player.pos);enemies.push(e);};

  /* ================= TEMPO ================= */
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);tique(dt);};let fora=1,perto=null;
  function tique(dt){const D=player.zone!==Zn?1e9:H(player.pos.x-P0.X,player.pos.z-P0.Z);if(!fase){if(D<170)monta();return;}if(!L.ok)return;raiz.visible=D<260;if(D>=260){if(!fora){fora=1;tira();}return;}if(fora){fora=0;nasce();}
    if(dt<=0)return;dt=Math.min(dt,.05);P0.tique(dt);
    if(emp){player.pos.x+=emp.x*dt;player.pos.z+=emp.z*dt;emp.x*=1-dt*4;emp.z*=1-dt*4;collide(player.pos,.55,Zn);if((emp.t-=dt)<=0)emp=null;}
    for(const s of sinos)if((s[0]-=dt)<=0){V8.som('bell',P0.SINO.x,P0.SINO.z,{v:s[1],ref:26,max:170,prio:2});s[2]=1;}if(sinos.length)sinos=sinos.filter(s=>!s[2]);
    if(e){/* outro sistema refez a lista de inimigos */if(!e.dead&&!enemies.includes(e))enemies.push(e);if(e.dead){if(B.est!=='morto')morre();acaba(dt);}
      /* quem fica perto dele paga com o ouvido */else if(longeDele()<7.5){tPert+=dt;if(tPert>16&&L.dor<=hoje()){L.dor=hoje()+1;flashPrompt('Um apito fino nos ouvidos. O mundo ficou longe. Passa amanhã.');}}else tPert=Math.max(0,tPert-dt);}
    if(C.g.visible){const l=camera.position.distanceTo(C.g.position)<24;if(l!==perto){perto=l;C.detalhe(l?0:1);}if(camera.position.distanceTo(C.g.position)<60)TR.anda(C,dt);}}
  /* dor de ouvido: até o dia seguinte, tudo soa abafado */
  const _so=V8.som;V8.som=(n,x,z,o)=>L.dor>hoje()?_so(n,x,z,{...o,v:((o&&o.v)||.5)*.45}):_so(n,x,z,o);

  /* ================= ESPÓLIO ================= */
  GOODS.tendaoLongo={name:'Tendão longo',base:95,kg:.9};market.prices.tendaoLongo=95;market.trend.tendaoLongo=0;market.stock.tendaoLongo=0;player.goods.tendaoLongo=player.goods.tendaoLongo||0;
  V8.ITENS['g:tendaoLongo']=[[()=>player.goods.tendaoLongo||0,v=>{player.goods.tendaoLongo=v;}],'Tendão longo','ofício',[1,2],2,0,0,'Dois metros e não cede. Arqueiro nenhum pergunta de que bicho.'];if(V8.MO)V8.MO['g:tendaoLongo']=()=>[['t',[.12,.014],0xb8a582,0,.06,0,{q:[1.5,0,0]}],['t',[.10,.012],0xa8946e,.02,.08,.01,{q:[1.4,.2,0]}],['c',[.012,.012,.2,6],0xb8a582,.1,.06,0,{q:[0,0,1.2]}]];
  const caido=()=>L.morto&&!L.revistado&&e&&e.dead&&B.mT>6&&H(player.pos.x-e.pos.x,player.pos.z-e.pos.z)<3.4;
  addInteract(Zn,P0.X,P0.Z,70,'Tirar o tendão',()=>{if(!caido())return;L.revistado=1;player.goods.tendaoLongo++;showDialogue('Atrás do tornozelo','O tendão sai inteiro, do comprimento de um homem. De perto, a palma da mão tem linhas, como a sua. No peito, três hastes velhas: alguém já tentou, e não foi há pouco.');saveGame();},{cond:()=>!!caido()});
  const _de=damageEnemy;damageEnemy=function(x,dano,k){if(!x.nv||x!==e)return _de(x,dano,k);if(!x.dead)leva_(dano);};

  /* ================= GUARDAR ================= */
  const CH=['morto','revistado','dor','visto'],_se=V8.saveExtra;V8.saveExtra=()=>({..._se(),nevoaBicho:Object.fromEntries(CH.map(n=>[n,L[n]]))});
  const _ax=V8.applyExtra;V8.applyExtra=d=>{_ax(d);const q=d&&d.nevoaBicho||{};for(const n of CH)L[n]=+q[n]||0;emp=null;tPert=0;if(L.ok)nasce();};
  /* para os testes */Object.assign(L,{tique,monta,nasce,pensa,muda,ruido,chao,quem:()=>player,mundo:P0.mundo,rot:(x,z)=>rot(B,x,z),bate:(d,n)=>{if(n){const w=B.W[n];player.pos.x=w.x+.9;player.pos.z=w.z;for(const k of NP)if(k!==n&&H(B.W[k].x-player.pos.x,B.W[k].z-player.pos.z)<.9)player.pos.x=w.x-.9;B.alv=n;}damageEnemy(e,d,0);},sino:()=>interactables.find(q=>q.label==='Tocar o sino de aviso'),rev:()=>interactables.findLast(q=>q.label==='Tirar o tendão'),forma:()=>({est:B.est,clip:B.clip,modo:B.modo,t:B.t})});
}
