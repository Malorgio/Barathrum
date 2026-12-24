/* ---------- V8.62 — FERRUGAL: GENTE NAS SALAS E OS TRÊS TURNOS ----------
   Quem o quadro (88h) manda para a igreja, a guilda, a cantina ou a Casa do Turno some da rua
   pela porta e está mesmo lá dentro: chega andando, risca o quadro, senta, come, levanta quando
   o sino bate. É a mesma pessoa da rua, com a mesma memória; não há figurante.
   Só trabalha com você na sala. Fica depois de 89r porque a pose sentada vem por cima de todas. */
{
  const C=V8.ferrugal,{SALAS,Z,em,campo}=C.salas,G=V8.GENTE,PI=Math.PI,hyp=Math.hypot,fy=ZONES[Z].fy;
  /* [x, z, rumo, sentado, segundos] na medida da própria sala; rumo 0 olha para +z */
  const RISCA=[.45,-3.3,PI,0,7],RISCA2=[1.3,-3.3,PI,0,9],riscando=a=>a===RISCA||a===RISCA2,LIVRO=[2.6,-1.75,PI-.35,0,9];
  const PROPRIO={
    cantina:{dulce:[[-3.95,-1.6,-PI/2,0,34],[3.2,-2.7,PI,0,16],[-3.1,-.1,PI/2,0,12]]},
    turno:{agostinho:[[-1,-3.3,PI,0,38],LIVRO,[-.9,.6,PI,1,50]]},
    igreja:{celina:[[-3.75,3.45,-PI/2,0,45],[-2.2,1.35,PI,1,70]],saturnino:[[1.9,-1.75,PI,1,999]],isaura:[[2.9,-3.3,PI,1,999]]},
    guilda:{agostinho:[[0,3.95,PI,1,60],[-8,-3,PI,0,20]],brigida:[[-4.75,.35,PI/2,1,999]],nicolau:[[2.7,.2,PI/2,0,22],[2.4,3.95,PI,1,60]]}};
  const LUGARES={
    cantina:[[-1.18,.72,PI,1],[.98,-1.12,0,1],[.26,.72,PI,1],[-.46,-1.12,0,1],[1.7,.72,PI,1],[2.42,-1.12,0,1],[3.14,.72,PI,1],[-1.9,-1.12,0,1]],
    turno:[[1.1,.6,PI,1],[-.5,-1,PI,1],[.7,-1,PI,1],[4.53,1.7,-PI/2,1],[4.53,.7,-PI/2,1]],
    igreja:[[-2.2,-1.75,PI,1],[2.2,1.35,PI,1],[-3,-3.3,PI,1]],guilda:[[-2.4,3.95,PI,1],[1.2,3.95,PI,1],[4.75,.35,-PI/2,1]]};
  const COME={cantina:1};
  const naSala=(v,k)=>{const s=villagerSchedule(v),p=C.portaDe[k];return!!s&&s.mode==='recolhido'&&hyp(s.x-p.x,s.z-p.z)<1.5;};
  /* ================= CAMINHO DENTRO DA SALA ================= */
  const PS=.2,GR={};
  const grade=k=>{if(GR[k])return GR[k];const s=SALAS[k],x0=s.c[0],z0=s.c[2],w=Math.ceil((s.c[1]-x0)/PS),h=Math.ceil((s.c[3]-z0)/PS),L=new Uint8Array(w*h);for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(campo.sd(s.u0-(z0+(j+.5)*PS),s.v0+x0+(i+.5)*PS)>=.27)L[j*w+i]=1;
    /* só vale o chão que se alcança a partir da porta */
    const A=new Uint8Array(w*h),q0=()=>{let b=-1,bd=9;for(let n=0;n<L.length;n++)if(L[n]){const d=hyp(x0+(n%w+.5)*PS-s.d[0],z0+((n/w|0)+.5)*PS-s.d[1]);if(d<bd){bd=d;b=n;}}return b;},Q=[q0()];if(Q[0]>=0)A[Q[0]]=1;
    for(let n=0;n<Q.length;n++){const i=Q[n],a=i%w;for(const d of[1,-1,w,-w]){const j=i+d;if(j<0||j>=L.length||(d===1&&a===w-1)||(d===-1&&a===0)||!L[j]||A[j])continue;A[j]=1;Q.push(j);}}
    return GR[k]={A,w,h,x0,z0,cel:n=>[x0+(n%w+.5)*PS,z0+((n/w|0)+.5)*PS]};};
  const perto=(g,x,z)=>{let b=-1,bd=1e9;for(let n=0;n<g.A.length;n++)if(g.A[n]){const c=g.cel(n),d=(c[0]-x)**2+(c[1]-z)**2;if(d<bd){bd=d;b=n;}}return b;};
  const rota=(k,x,z,a)=>{const g=grade(k),s=perto(g,x,z),f=perto(g,a[0],a[1]);if(s<0||f<0)return[a];const de=new Int32Array(g.A.length).fill(-2),Q=[f];de[f]=-1;
    for(let n=0;n<Q.length&&de[s]===-2;n++){const i=Q[n],c=i%g.w;for(const d of[1,-1,g.w,-g.w]){const j=i+d;if(j<0||j>=g.A.length||(d===1&&c===g.w-1)||(d===-1&&c===0)||de[j]!==-2||!g.A[j])continue;de[j]=i;Q.push(j);}}
    if(de[s]===-2)return[a];const L=[];for(let i=s;i>=0;i=de[i])L.push(i);
    const reto=(p,q)=>{const[a0,b0]=g.cel(p),[a1,b1]=g.cel(q),n=Math.ceil(hyp(a1-a0,b1-b0)/.1);for(let i=1;i<n;i++){const X=Math.floor((a0+(a1-a0)*i/n-g.x0)/PS),Y=Math.floor((b0+(b1-b0)*i/n-g.z0)/PS);if(!g.A[Y*g.w+X])return false;}return true;};
    const O=[];let i=0;while(i<L.length-1){let m=L.length-1;while(m>i+1&&!reto(L[i],L[m]))m--;O.push(g.cel(L[m]));i=m;}if(!O.length)O.push(g.cel(f));O.push(a);return O;};
  /* ================= QUEM ESTÁ ================= */
  const DEN=new Map();let atual=null,novo=true,rT=0;
  const larga=v=>{DEN.delete(v);if(v.k&&v.k.tool)v.k.tool.visible=true;v.emCasa=null;v.sentaFer=0;const p=v.porta||C.portaDe[atual||'turno'];v.pos.set(p.x,0,p.z);v.g.visible=false;v.rt=null;if(v.mv)v.mv.t=0;};
  const vaga=(k,v)=>{const oc=[...DEN.values()].map(q=>q.P[q.P.length-1]);return LUGARES[k].find(a=>!oc.includes(a))||LUGARES[k][LUGARES[k].length-1];};
  const plano=(k,v)=>{const p=PROPRIO[k][v.p];if(p)return p;const a=vaga(k,v);return k==='turno'?[[...DEN.values()].some(q=>q.P[0]===RISCA&&!q.i&&!q.vai)?RISCA2:RISCA,a]:[a];};
  const chegou=(v,k)=>{const P=plano(k,v),q={k,P,i:0,rot:null,vai:0,t:0,ph:Math.random()*9};
    if(novo){q.i=riscando(P[0])?1:Math.floor(Math.random()*P.length);const a=P[q.i];q.x=a[0];q.z=a[1];q.yaw=a[2];q.rot=[];q.t=(a[4]||999)*Math.random();}
    else{q.x=SALAS[k].d[0];q.z=SALAS[k].d[1];q.yaw=SALAS[k].y;}q.a=P[q.i];v.sentaFer=novo&&q.a[3]?1:0;DEN.set(v,q);};
  for(const v of C.gente){const it=addInteract(Z,0,0,1.9,'Falar com '+v.name,()=>talkVillager(v),{cond:()=>DEN.has(v)&&!v.dead});Object.defineProperty(it,'label',{get:()=>'Falar com '+v.name});v.salaIt=it;}
  const _uv=updateVillagers;updateVillagers=function(dt){_uv(dt);const k=player.zone===Z&&C.salas.obra?C.salas.sala():null;
    if(k!==atual){for(const v of[...DEN.keys()])larga(v);atual=k;novo=true;rT=0;}if(!k)return;
    const s=SALAS[k],[ox,oz]=em(s,0,0);
    if((rT-=dt)<=0){rT=.5;for(const v of C.gente){if(v.dead)continue;const q=DEN.get(v),e=naSala(v,k);if(e&&!q){/* um por vez pela porta */if(novo||![...DEN.values()].some(o=>hyp(o.x-s.d[0],o.z-s.d[1])<1.1))chegou(v,k);}else if(q&&!!q.vai===e){q.vai=e?0:1;q.rot=null;}}novo=false;}
    for(const[v,q]of[...DEN]){if(v.dead){larga(v);continue;}
      /* dois para o mesmo ponto do quadro: o segundo vai para o ponto livre */
      if(!q.i&&!q.vai&&riscando(q.P[0])){const usa=r=>{for(const[w,o]of DEN)if(w!==v&&!o.i&&!o.vai&&o.P[0]===r)return w;return null;},w=usa(q.P[0]),u=q.P[0]===RISCA?RISCA2:RISCA;if(w&&v.p>w.p&&!usa(u)){q.P=[u,q.P[1]];q.rot=null;}}
      const conversa=V8.conversando===v&&dlgOpen;let a=q.P[q.i],an=false,alvo=a[2];
      if(q.vai)a=[s.d[0],s.d[1],0,0];
      else if(!q.rot||!q.rot.length){if(q.rot&&!conversa&&(q.t+=dt)>(a[4]||999)&&q.P.length>1){/* quem só veio riscar risca uma vez e senta */if(!(riscando(q.P[0])&&q.i===1)){q.i=(q.i+1)%q.P.length;q.t=0;q.rot=null;a=q.P[q.i];}}}
      q.a=a;if(!q.rot)q.rot=rota(k,q.x,q.z,a);
      const w=q.rot[0];if(w){const dx=w[0]-q.x,dz=w[1]-q.z,d=hyp(dx,dz),ult=q.rot.length===1;
          if(d<.05){q.rot.shift();if(ult)q.t=0;}else if(!conversa){const pe=hyp(player.pos.x-ox-q.x-dx/d*.6,player.pos.z-oz-q.z-dz/d*.6);let livre=pe>.55;
            for(const[o,p]of DEN)if(o!==v&&p.rot&&p.rot.length&&hyp(p.x-q.x-dx/d*.5,p.z-q.z-dz/d*.5)<.42&&v.p<o.p)livre=false;/* dois na mesma passagem: um espera */
            if(livre||(q.pr=(q.pr||0)+dt)>3){const m=Math.min(d,1.15*dt);q.x+=dx/d*m;q.z+=dz/d*m;an=true;if(livre)q.pr=0;}}
          alvo=ult&&d<.7&&a[3]?a[2]:Math.atan2(dx,dz);}
      else if(q.vai){larga(v);continue;}
      const senta=!!a[3]&&!q.rot.length&&!q.vai;v.sentaFer+=((senta?1:0)-v.sentaFer)*Math.min(1,dt*5);
      if(!an&&!senta&&conversa)alvo=Math.atan2(player.pos.x-ox-q.x,player.pos.z-oz-q.z);
      let da=alvo-q.yaw;da=Math.atan2(Math.sin(da),Math.cos(da));q.yaw+=clamp(da,-dt*5,dt*5);
      v.schedMode='posto';v.parado=!an;v.comeFer=senta&&COME[k]?1:0;q.ph+=dt;v.faseFer=q.ph;
      const g=v.g;g.rotation.order='XYZ';g.position.set(ox+q.x,fy,oz+q.z);g.rotation.set(0,q.yaw,0);v.pos.set(ox+q.x,0,oz+q.z);v.yaw=q.yaw;v.salaIt.x=v.pos.x;v.salaIt.z=v.pos.z;
      v.emCasa=[g.position.x,fy,g.position.z,q.yaw];g.visible=true;if(v.k&&v.k.tool)v.k.tool.visible=false;}};
  /* gente segura o passo */
  {const _c=collide;collide=function(pos,r,zone='vila'){_c(pos,r,zone);if(zone===Z&&pos===player.pos&&atual){const[ox,oz]=em(SALAS[atual],0,0);for(const q of DEN.values()){const dx=pos.x-ox-q.x,dz=pos.z-oz-q.z,d=hyp(dx,dz);if(d<r+.28&&d>.01){pos.x+=dx/d*(r+.28-d);pos.z+=dz/d*(r+.28-d);}}}};}
  /* ================= SENTADO ================= */
  /* a coxa pousa no assento (49 cm) e a canela cai reta; a mão descansa na mesa ou leva a colher */
  const _e=new THREE.Euler(),_q=new THREE.Quaternion(),ASS=.575,gira=(o,x,y,z,w)=>{_q.setFromEuler(_e.set(x,y,z));o.quaternion.slerp(_q,w);};
  const _pa=V8.poseAll;V8.poseAll=function(dt){_pa(dt);if(!atual)return;for(const v of DEN.keys()){const w=v.sentaFer||0,k=v.k,m=k&&k.m8;if(w<.01||!m||!k.J)continue;const J=k.J,es=v.g.scale.y,cx=-m.knee,cn=-m.ankle;
      const sobe=clamp((ASS-(cn+.09)*es)/(cx*es),-.6,.6),co=-(PI/2-Math.asin(sobe)),t=v.faseFer,c=v.comeFer?Math.max(0,Math.sin(t*.9))**3:0;
      v.g.position.y=fy+(ASS-(m.hips+m.leg[1])*es)*w;k.hips.position.set(0,m.hips,0);gira(k.hips,0,0,0,w);gira(k.torso,(v.comeFer?.16:.07)+c*.05,0,0,w);if(k.neck)gira(k.neck,(v.comeFer?.12:.02)-c*.1,Math.sin(t*.23)*.22,0,w);
      for(const s of['L','R']){const l=s==='L'?-1:1;gira(k['leg'+s],co,l*-.08,0,w);gira(J['knee'+s],-co,0,0,w);if(J['ankle'+s])gira(J['ankle'+s],0,0,0,w);
        const come=s==='R'?c:0;gira(k['arm'+s],-.52-come*.35,0,l*.1,w);gira(J['elbow'+s],-(v.comeFer?1.0:.75)-come*1.05,0,0,w);}}};
  /* o véu preto dos lugares fechados fica pela metade: por inteiro ele apagava a luz das velas */
  {const q=document.createElement('style');q.textContent='body.noFer #dark{opacity:.26!important}';document.head.appendChild(q);let on=false;const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);const d=player.zone===Z;if(d!==on)document.body.classList.toggle('noFer',on=d);};}
  /* ================= FOGO ================= */
  /* lenha acesa na lareira da guilda e brasa viva no fogão da cantina: só queimam com você na sala */
  for(const[k,x,y,z,h,br]of[['guilda',0,.50,-5.30,.85,1],['guilda',-.38,.46,-5.36,.5,0],['guilda',.40,.46,-5.36,.55,0],['cantina',-4.86,1.02,-2.02,.42,1],['cantina',-4.86,1.02,-1.50,.38,0]]){const o=new THREE.Object3D(),[a,b]=em(SALAS[k],x,z);o.position.set(a,fy+y,b);o.userData.keep=true;scene.add(o);o.updateMatrixWorld(true);V8.chama({o,dy:0,h,tipo:2,fumo:0,brasa:!!br,exp:.05,forca:()=>atual===k?1:0});}
  C.dentro={DEN,rota,grade,naSala,get atual(){return atual;}};
}
