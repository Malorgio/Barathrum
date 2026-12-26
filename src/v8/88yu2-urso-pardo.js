/* ---------- URSO PARDO: O CORPO DO BICHO COMUM ----------
   Mesma escultura e mesmos movimentos do Urso Faminto (previas/inimigos/feras, tipo pardo), sem a fome. A cabeça dele continua em 61-vida; aqui só o corpo.
   45-bichos chama pose() e cai(); enquanto o corpo não chegou, devolvem falso e vale o antigo. */
if(V8.ferasLuta){
  const G=V8.feras,{mix,clamp,ss}=V8.gundar,{MOV,TIPOS,poseK,li,mk}=G,U=MOV.urso,ESC=.88,X=V8.pardo={ok:0,n:0};let D=null,ped=null;
  const traz=()=>ped||(ped=(async()=>{const{A,TX}=await V8.ferasLuta.comum();D={L:await V8.gundar.desempacota(V8.ferasLuta.bytes(A.pardo)),M:G.materias(TX,{t:V8.uTime},'pardo')};X.ok=1;})().catch(x=>{console.error('Urso pardo',x);X.erro=String(x&&x.stack||x);}));
  const veste=R=>{const C=new G.Corpo(TIPOS.pardo.OS);C.veste(D.L,D.M);C.sombra=C.sombra.filter((h,i)=>{const s=C.longe[i].name==='couro';if(!s)C.g.remove(h);return s;});C.g.scale.set(ESC*1.13,ESC,ESC);C.g.traverse(o=>{o.userData.keep=true;});R.g.add(C.g);R.m.visible=false;R.C=C;R.x={ph:0,tp:R.seed,w:0,c:0,al:0,de:0,er:0,cl:null,t:0,k:0,lo:null};X.n++;return C;};
  const pronto=R=>{if(R.C)return true;if(!D){traz();return false;}veste(R);return true;};
  const DEITA=mk({r:[0,-.64,0],b:[0,0,3],n1:[34,10,0],n2:[20,8,0],c:[-12,0,0],q:0,F:[{p:[.04,0,.34]},{p:[-.04,0,.28]},{p:[.12,0,.32]},{p:[-.12,0,.26]}]});
  const nivel=R=>{const l=!!R.longe;if(R.x.lo!==l){R.x.lo=l;R.C.detalhe(l?1:0);}};
  const some=(a,b,dt,k)=>a+(b-a)*(1-Math.exp(-dt*k));
  X.pose=(R,vel,dt,o)=>{if(!pronto(R))return false;const x=R.x,q=o.p||{},v=Math.min(vel,9);R.v=some(R.v,v,dt,9);x.tp+=dt;nivel(R);
    /* anda pelo chão que de fato percorreu: o pé não escorrega */x.w=some(x.w,ss(.1,.5,R.v),dt,8);x.c=some(x.c,ss(2.2,3.4,R.v),dt,6);const S=mix(U.passo.v*U.passo.dur,U.corre.v*U.corre.dur,x.c)*ESC*R.g.scale.x;x.ph=(x.ph+R.v*dt/S)%1;
    let p=U.parado.f(x.tp%U.parado.dur);x.al=some(x.al,Math.max(q.rosna||0,(q.agacha||0)*.7),dt,6);if(x.al>.01)p=li(p,U.alerta.f(x.tp%U.alerta.dur),x.al);
    if(x.w>.01){let a=U.passo.f(x.ph*U.passo.dur);if(x.c>.01)a=li(a,U.corre.f(x.ph*U.corre.dur),x.c);p=li(p,a,x.w);}
    x.de=some(x.de,q.deita||0,dt,2.2);if(x.de>.01){const d=li(DEITA,DEITA,0);d.t[0]+=1.4*Math.sin(x.tp*1.1);p=li(p,d,x.de);}
    /* ergue-se e segura; o golpe de cima e a patada seguem o relógio da cabeça dele */const m=o.m,quer=(q.ergue||0)>.8&&m!=='ergue';if(quer)x.er=x.er>2.3?1.1:Math.min(2.2,x.er+dt);else if(x.er>0){if(x.er<=2.2)x.er=x.er>1.1?3.4:4.6-x.er;x.er+=dt;if(x.er>=4.6)x.er=0;}
    if(x.er>0){let e=U.ergue.f(x.er);/* os braços abertos, à mostra */e=li(e,U.abraco.f(.95),.5*ss(1.0,1.4,x.er)*(1-ss(3.2,3.5,x.er)));if(x.er===2.2){e.n1[1]+=9*Math.sin(x.tp*1.7);e.q+=6*Math.sin(x.tp*2.3);}p=li(p,e,ss(0,.18,x.er)*(1-ss(4.4,4.6,x.er)));}
    if(m==='ergue'||m==='prep'){const n=m==='ergue'?'abraco':'patada',T=m==='ergue'?1.15:.7;x.cl=n;x.t=clamp(T-o.tm,0,T)*(n==='abraco'?1.38:.92)/T;}else if(x.cl){x.t+=dt;if(x.t>=U[x.cl].dur)x.cl=null;}
    x.k=some(x.k,x.cl?1:0,dt,14);if(x.cl)x.ul=x.cl;if(x.k>.01&&x.ul)p=li(p,U[x.ul].f(Math.min(x.t,U[x.ul].dur)),x.k);
    if(o.dor&&!x.dor)x.d=0;x.dor=o.dor;if(x.d<.7){x.d+=dt;p=li(p,U.dano.f(Math.min(.7,x.d)),.7*ss(0,.06,x.d)*(1-ss(.45,.7,x.d))*(1-x.k));}
    if(o.manca){const s=Math.max(0,Math.sin(x.ph*Math.PI*2))*x.w*o.manca;p.r[1]-=.05*s;p.b[2]+=5*s;p.n1[0]+=8*s;}
    R.C.g.rotation.x=o.slope||0;poseK(R.C,p);return true;};
  X.cai=(R,dt)=>{if(!pronto(R))return false;nivel(R);R.dt=(R.dt||0)+dt;if(R.fim)return true;R.fim=R.dt>=4;R.C.g.rotation.x=some(R.C.g.rotation.x,0,dt,3);poseK(R.C,U.morte.f(Math.min(4,R.dt)));return true;};
  /* quem chega perto de um urso já o encontra pronto */const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);if(!ped&&player.zone==='vila')for(const B of V8.beasts)if(B.R.kind==='urso'&&Math.hypot(B.host.position.x-player.pos.x,B.host.position.z-player.pos.z)<150){traz();break;}};
  /* para os testes */Object.assign(X,{traz,novo:(x,z)=>spawnAnimal('urso',x,z),quem:()=>player});
}
