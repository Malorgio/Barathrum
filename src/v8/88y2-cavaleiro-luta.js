/* ---------- CAVALEIRO ERRANTE: VIGÍLIA, DUELO E FIM ----------
   Ficha em docs/INIMIGOS-COMBATE.md. Corpo e movimentos saem da prévia aprovada (88y1). O dano vem do ferro: a lâmina, o escudo, o pé, o pomo.
   Não ataca quem passa: vigia o altar da estrada de Salmoura e só luta com quem o fere, o desafia ou mexe no altar. */
{
  const K=V8.cavaleiro,{V,eul,mix,clamp,ss,ESCALA:E0,MOV,pose,poseC,GUARDA,PARADO,passo,respira,soma}=K,H=Math.hypot,PI=Math.PI,Z='vila',GR=PI/180,RG=V8.REGUA,ESCALA=E0*RG;
  const volta=a=>((a+PI)%(2*PI)+2*PI)%(2*PI)-PI,sorte=(a,b)=>a+(b-a)*Math.random(),VIDA=240,POSTURA=100,TERR=40;
  const NOME='Cavaleiro Errante';
  /* onde ele para: 80 m depois do primeiro sino da estrada, fora da guarda do sino */
  const M0=380,A_=V8.ladoSul(M0,-6.6),POSTO=V8.ladoSul(M0-3.2,-4.6),VIA=[POSTO,V8.ladoSul(M0-16,-3.2),V8.ladoSul(M0+13,-3.2)],FRENTE=Math.atan2(V8.ladoSul(M0,0).x-A_.x,V8.ladoSul(M0,0).z-A_.z);
  const L=V8.cavaleiroErrante={est:'vigia',e:null,morto:0,poupou:0,moedas:0,revistou:0,C:null,altar:A_,posto:POSTO,ms:0};
  const chao=(x,z)=>groundH(x,z);

  /* ================= GOLPES ================= de..até em segundos; dano e fôlego em % do máximo, como na ficha */
  const GOLPES={corte:[[.52,.80,20,14,'lamina',{apara:1}]],tres:[[.52,.80,16,12,'lamina',{apara:1}],[1.52,1.81,16,12,'lamina',{}],[3.25,3.55,26,22,'lamina',{}]],pesado:[[1.36,1.64,34,35,'lamina',{}]],
    avanco:[[.60,1.05,14,30,'escudo',{joga:1}]],chute:[[.44,.57,6,25,'pe',{abre:1}]],pomo:[[.44,.56,9,10,'pomo',{tonteia:.6}]],responde:[[.70,1.0,30,20,'lamina',{}]]};
  const FOLEGO={corte:14,tres:34,pesado:26,avanco:22,chute:10,pomo:8,responde:16};
  /* até quando ele ainda vira para acompanhar quem joga, em cada golpe */
  const MIRA={corte:[[0,.46]],tres:[[0,.46],[.95,1.42],[1.9,3.12]],pesado:[[0,1.22]],avanco:[[0,.58]],chute:[[0,.40]],pomo:[[0,.40]],responde:[[0,.60]]};

  /* ================= CORPO EM CENA ================= */
  const R={x:POSTO.x,z:POSTO.z,yaw:FRENTE,modo:'parado',t:0,clip:null,ant:null,bl:0,bd:.2,p:null,fase:0,gx:0,gz:0,giro:0};
  const mola={y:0,vy:0,e:0,ve:0,o:0,vo:0,b:null,v:null,pe:{}};let solto={},panos=[],ancora=null,perto=true,dorme=0,ponta=null,bateu={},feitos={};
  const RET=['bacia','peE','peD','maoD','maoE'],anda=(p,x,z)=>{const q={...p};for(const c of RET){const a=p[c].slice();a[0]+=x;a[2]+=z;q[c]=a;}return q;};
  const mistura=(a,b,k)=>{const q={};for(const c in b)q[c]=b[c].map((v,i)=>mix(a[c][i],v,k));return q;};
  /* passo de lado em guarda: o pé no chão não escorrega, porque a passada é a velocidade vezes o tempo de apoio */
  const T_=.80,AP=.64,lado=(f,vx,vz,gira)=>{const p=respira(GUARDA,R.t),sx=vx*T_,sz=vz*T_,k=Math.min(1,H(sx,sz)/.3+Math.abs(gira)*.6),pe=(q,fa)=>{const u=f+fa,r=u-Math.floor(u);let o,h=0;if(r<AP)o=AP/2-r;else{const w=(r-AP)/(1-AP);o=mix(-AP/2,AP/2,ss(0,1,w));h=.055*Math.sin(PI*w)*k;}return[q[0]+sx*o,h,q[2]*(1-.25*k)+sz*o,q[3],h*90];};
    p.peE=pe(p.peE,0);p.peD=pe(p.peD,.5);const c=Math.cos(f*2*PI-AP*PI);p.bacia=soma(p.bacia,[.020*c*k,-.010*k*Math.cos(f*4*PI),0]);p.peito=soma(p.peito,[0,1.5*c*k,0]);return p;};
  const VEL={andar:1.25,rondar:1.15,recuar:-.85};
  const posa=()=>{let p;if(R.clip)p=pose(R.clip,R.t);else if(R.modo==='guarda')p=lado(R.fase,R.gx,R.gz,R.giro);else if(VEL[R.modo]){p=anda(MOV[R.modo].f(R.t),0,-VEL[R.modo]*R.t);}else p=pose('parado',R.t%MOV.parado.dur);
    if(R.bl>0&&R.ant)p=mistura(R.ant,p,ss(0,1,1-R.bl/R.bd));return p;};
  const leva=(x,z)=>{const s=Math.sin(R.yaw),c=Math.cos(R.yaw);R.x+=(x*c+z*s)*ESCALA;R.z+=(-x*s+z*c)*ESCALA;};
  /* troca de movimento sem salto: a raiz vai para baixo da bacia e a pose velha se desfaz na nova */
  const troca=(clip,modo,t,bd)=>{const a=R.p;R.clip=clip;if(modo)R.modo=modo;R.t=t;R.bl=0;const n=posa();if(a){const dx=a.bacia[0]-n.bacia[0],dz=a.bacia[2]-n.bacia[2];leva(dx,dz);R.ant=anda(a,-dx,-dz);R.bl=R.bd=bd;}mola.b=mola.v=null;ponta=null;bateu={};feitos={};};
  const toca=(n,{t=0,bd=.14}={})=>{solto={};troca(n,null,t,bd);};
  const segue=(modo,bd=.22)=>{if(R.clip||R.modo!==modo)troca(null,modo,0,bd);};
  const SOLTA=()=>{const o=MOV[R.clip]||{};for(const[n,t0]of Object.entries(o.solta||{})){if(R.t<t0){solto[n]=null;continue;}const C=L.C;if(!solto[n]){poseC(C,pose(R.clip,t0));C.aplica();solto[n]={p:C.pos[n].clone(),q:C.rot[n].clone()};poseC(C,R.p);}const s=solto[n],u=R.t-t0,y0=s.p.y,es=n==='escudo',qf=es?eul(0,.5,0).multiply(new THREE.Quaternion().setFromUnitVectors(V(Math.SQRT1_2,Math.SQRT1_2,0),V(0,1,0))):eul(0,-.7,PI/2),h=es?.075:.03,tq=Math.sqrt(Math.max(.02,2*(y0-h)/9.8)),k=clamp(u/tq,0,1),qm=clamp((u-tq)/.22,0,1),q=.045*Math.sin(PI*qm)*(1-qm),rel=es?V(.18,-.05,0):V(-.064,-.064,.3),Q=s.q.clone().slerp(qf,ss(0,1,k)),cm=s.p.clone().add(rel.clone().applyQuaternion(s.q));
      cm.y=Math.max(h,cm.y-4.9*u*u);if(u>tq){cm.y=h+q;if(!feitos['cai'+n]){feitos['cai'+n]=1;som(es?'tabua':'metal',{v:.8,rate:es?.8:.75});}}cm.x+=(es?.22:-.10)*k;cm.z+=(es?.05:.20)*k;C.livre[n]=cm.sub(rel.applyQuaternion(Q));C.gira(n,Q);}};
  const bate=(p,dt)=>{const b=V(...p.bacia),v=mola.b?b.clone().sub(mola.b).divideScalar(dt):V(0,0,0),a=mola.v?v.clone().sub(mola.v).divideScalar(dt):V(0,0,0);a.clampLength(0,60);mola.b=b;mola.v=v;for(const n of'ED'){const y=p['pe'+n][1],an=mola.pe[n];if(an>.012&&y<=.012){mola.vy-=.20;mola.ve+=1.6;mola.vo-=.9;pisa();}mola.pe[n]=y;}
    const q=(x,w,f,k,c)=>{const N=4,h=dt/N;for(let i=0;i<N;i++){w+=(-k*x-c*w+f)*h;x+=w*h;}return[x,w];};[mola.y,mola.vy]=q(mola.y,mola.vy,0,190,17);[mola.e,mola.ve]=q(mola.e,mola.ve,-a.z*1.1-a.y*.8,240,9);[mola.o,mola.vo]=q(mola.o,mola.vo,-a.y*.45,420,14);mola.o=clamp(mola.o,-.10,.10);if(mola.e<-.02){mola.e=-.02;mola.ve*=-.3;}};
  /* só gravações que o jogo já tem */
  const som=(n,o)=>V8.som(n,R.x,R.z,o),pisa=()=>{if(dist()<26){som('queda',{v:.16,rate:1.35,ref:4});if(Math.random()<.5)som('corrente',{v:.07,rate:1.6,ref:3});}};
  const dist=()=>(L.e?H(player.pos.x-L.e.pos.x,player.pos.z-L.e.pos.z):H(player.pos.x-R.x,player.pos.z-R.z))/RG;
  const ang=()=>volta(Math.atan2(player.pos.x-L.e.pos.x,player.pos.z-L.e.pos.z)-R.yaw);
  const poe=dt=>{const C=L.C,e=L.e;let p=posa();R.p=p;if(dt>0)bate(p,dt);const b=p.bacia,s=Math.sin(R.yaw),c=Math.cos(R.yaw);
    e.pos.set(R.x+(b[0]*c+b[2]*s)*ESCALA,0,R.z+(-b[0]*s+b[2]*c)*ESCALA);
    if(!e.dead){/* o mundo empurra o corpo, e a raiz vai junto */const x=e.pos.x,z=e.pos.z;collide(e.pos,.45*RG,Z);R.x+=e.pos.x-x;R.z+=e.pos.z-z;}e.yaw=R.yaw;
    C.g.position.set(R.x,mix(chao(R.x,R.z),chao(e.pos.x,e.pos.z),.5),R.z);C.g.rotation.y=R.yaw;poseC(C,{...p,bacia:[b[0],b[1]+mola.y,b[2]]},mola);SOLTA();C.aplica();};

  /* ================= MONTAR ================= vem quando alguém chega a 150 m; sai a 260 */
  const bytes=t=>{const s=atob(t),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u;};
  const raiz=new THREE.Group();raiz.userData.keep=true;raiz.visible=false;scene.add(raiz);let fase=0;
  const monta=()=>{if(fase)return L.pronta;fase=1;const t0=performance.now();return L.pronta=(async()=>{const P=await __pacote('cavaleiro'),TL=new THREE.TextureLoader(),tx=async(n,cor)=>{const x=await TL.loadAsync(P[n]);x.wrapS=x.wrapT=THREE.RepeatWrapping;x.anisotropy=4;x.colorSpace=cor?THREE.SRGBColorSpace:THREE.NoColorSpace;return x;},par=async(n,cor=1)=>Promise.all([tx(n+'-c',cor),tx(n+'-n',0)]);
      const[aco,sarja,elos,couro,tabua,pedra,escudo,partes,altar,E]=await Promise.all([par('aco',0),par('sarja'),par('elos',0),par('couro'),par('tabua'),par('pedra'),tx('escudo',1),K.desempacota(bytes(P.corpo)),K.desempacota(bytes(P.altar)),new Response(new Blob([bytes(P.bordas)]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()]);
      escudo.wrapS=escudo.wrapT=THREE.ClampToEdgeWrapping;escudo.flipY=false;escudo.needsUpdate=true;
      const TX={aco,sarja,elos,'couro-c':couro[0],'couro-n':couro[1],'tabua-c':tabua[0],'tabua-n':tabua[1],'pedra-c':pedra[0],'pedra-n':pedra[1]},M=K.materias(TX,{inv:K.INV,escudo}),C=new K.Corpo(K.OSSOS);
      for(const n of'ED'){C.polos['braco'+n]=V(0,0,-1);C.polos['coxa'+n]=V(0,0,1);}C.veste(partes,M);
      /* a gravura da borda: distância, comprimento, faixa de latão */{const n=E.byteLength/5,D=new Uint16Array(E,0,n),A=new Uint16Array(E,n*2,n),F=new Uint8Array(E,n*4,n);let v=0;const i={0:0,1:0},G=[C.malhas,C.longe];for(const q of partes){const m=q.P.length/3,a=new Float32Array(m*4);for(let k=0;k<m;k++,v++){a[k*4]=D[v]/65535*.2;a[k*4+1]=A[v]/65535*3;a[k*4+2]=F[v]/255*.05;}G[q.l][i[q.l]++].geometry.setAttribute('aE',new THREE.BufferAttribute(a,4));}}
      C.raiz=V(0,.96,0);C.g.scale.setScalar(ESCALA);C.g.traverse(o=>{o.userData.keep=true;});raiz.add(C.g);L.C=C;
      const y=chao(A_.x,A_.z);for(const q of altar){const g=new THREE.BufferGeometry();for(const[n,a,k]of[['position',q.P,3],['aC',q.C,4]])g.setAttribute(n,new THREE.BufferAttribute(a,k));g.setAttribute('normal',new THREE.BufferAttribute(q.N,3,true));g.setAttribute('aE',new THREE.BufferAttribute(new Float32Array(q.P.length/3*4),4));g.setIndex(new THREE.BufferAttribute(q.I,1));const h=new THREE.Mesh(g,M.pedra);h.position.set(A_.x,y,A_.z);h.rotation.y=FRENTE;h.castShadow=h.receiveShadow=true;h.userData.keep=true;raiz.add(h);}
      /* panos no referencial do altar: longe da origem do mapa a conta em metros perderia precisão */ancora=V(A_.x,y,A_.z);const ti=new THREE.Matrix4().makeTranslation(-ancora.x,-ancora.y,-ancora.z);panos=[Object.assign(new K.Capa(TX,{NX:16,NY:18}),{folga:.03}),...K.abas(TX,{NX:5,NY:9})];for(const q of panos){q.quadro=c=>ti.clone().multiply(c.g.matrixWorld);q.voltas=5;q.m.position.copy(ancora);q.m.userData.keep=true;raiz.add(q.m);}
      nasce();try{await renderer.compileAsync(raiz,camera,scene);}catch(x){}L.ms=performance.now()-t0|0;L.ok=1;})().catch(x=>{console.error('Cavaleiro Errante',x);L.erro=String(x&&x.stack||x);});};
  const cria=()=>({k:{g:L.C.g},pos:new THREE.Vector3(R.x,0,R.z),home:new THREE.Vector3(POSTO.x,0,POSTO.z),yaw:R.yaw,hp:VIDA,maxHp:VIDA,state:'patrol',atkT:0,cool:0,hurtT:0,walkPh:0,dead:false,souls:620,hitDone:false,zone:Z,dmg:20,speed:1.3,alert:0,aggro:0,name:NOME,boss:false,bossId:null,slamCool:1e9,slamT:0,grabT:0,retreatT:0,ring:null,kind:'cavaleiro',zoneId:null,posture:POSTURA,eco:true,brain:pensa});
  const some=()=>{if(!L.e)return;const i=enemies.indexOf(L.e);if(i>=0)enemies.splice(i,1);if(lockTarget===L.e)lockTarget=null;L.e=null;};
  const assenta=()=>{L.C.g.updateMatrixWorld(true);for(const q of panos){q.solo=L.C.g.position.y-ancora.y;q.poe(L.C);}};
  const nasce=()=>{some();solto={};Object.assign(R,{x:POSTO.x,z:POSTO.z,yaw:FRENTE,modo:'parado',t:0,clip:null,ant:null,bl:0,p:null});Object.assign(mola,{y:0,vy:0,e:0,ve:0,o:0,vo:0,b:null,v:null,pe:{}});L.C.g.visible=!L.morto;for(const q of panos)q.m.visible=!L.morto;if(L.morto){L.est='ausente';return;}
    L.est='vigia';A.i=0;A.espera=sorte(8,16);L.e=cria();enemies.push(L.e);poe(0);assenta();};

  /* ================= ACERTAR QUEM JOGA ================= */
  const fere=(pct,fol,o)=>{if(player.dead||player.rollT>0)return false;const e=L.e,dx=player.pos.x-e.pos.x,dz=player.pos.z-e.pos.z,q=H(dx,dz)||1,frente=Math.abs(volta(Math.atan2(-dx,-dz)-player.yaw))<1.4;
    if(parryT>0&&frente&&o.apara){damagePlayer(1,{attackerName:NOME});/* o jogo resolve o aparo: abre a resposta */som('metal',{v:1,rate:1.15});e.posture-=45;if(e.posture>0)toca('dano',{t:.18,bd:.08});else quebra();return true;}
    parryT=0;let d=player.maxHp*pct/100;V8.danoDe&&V8.danoDe(e.pos.x,e.pos.z);
    if(player.blocking&&player.st>0&&frente){player.st-=player.maxSt*fol/100;som('metal',{v:.9,rate:.95});hitStopT=Math.max(hitStopT,.04);faisca(player.pos.x-dx/q*.5,1.3,player.pos.z-dz/q*.5,10);
      if(player.st<=0||o.abre){player.st=Math.max(0,player.st);player.blocking=false;player.hurtT=o.abre?.7:.9;d*=o.abre?.5:.6;}else d*=.2;empurra(dx/q,dz/q,o.joga?3.2:1.4);const b=player.blocking;player.blocking=false;if(d>=1)damagePlayer(d,{trueDmg:true});player.blocking=b;return true;}
    damagePlayer(d,{trueDmg:true});hitStopT=Math.max(hitStopT,.05);camShake=Math.max(camShake,.12+pct*.012);if(o.tonteia)player.hurtT=Math.max(player.hurtT,o.tonteia);if(o.joga)player.hurtT=Math.max(player.hurtT,.8);empurra(dx/q,dz/q,o.joga?6.5:pct>25?3.4:1.8);return true;};
  let emp=null;const empurra=(x,z,f)=>{emp={x:x*f,z:z*f,t:.3};};
  const faisca=(x,y,z,n)=>spawnBurst(x,chao(x,z)+y,z,0xffd9a0,n);
  /* a lâmina varre: 6 pontos do gume, 4 instantes entre um quadro e outro, contra o tronco de quem joga */
  const GUME=[.18,.34,.50,.66,.80,.92],gume=()=>GUME.map(z=>{const o=L.C.def.espada[1];return L.C.ponto('espada',[o[0]-.064,o[1]-.064,z]).applyMatrix4(L.C.g.matrixWorld);});
  const toque=(tipo)=>{const C=L.C,x=player.pos.x,z=player.pos.z,y0=chao(x,z),no=(p,r)=>H(p.x-x,p.z-z)<r&&p.y>y0+.05&&p.y<y0+1.85;if(tipo==='lamina'){const g=gume(),a=ponta||g;ponta=g;for(let k=1;k<=4;k++)for(let i=0;i<g.length;i++)if(no(a[i].clone().lerp(g[i],k/4),.40))return true;return false;}
    const w=(n,v)=>C.pos[n].clone().add(V(...v).applyQuaternion(C.rotDe(n))).applyMatrix4(C.g.matrixWorld);if(tipo==='escudo')return no(w('maoE',[0,0,0]),.80);if(tipo==='pe')return no(w('peD',[0,0,.12]),.62)||no(w('peE',[0,0,.12]),.62);return no(w('maoD',[0,0,0]),.62);};

  /* ================= LEVAR GOLPE ================= */
  const NEUTRO=new Set(['bloqueio']),quebra=()=>{const e=L.e;e.posture=POSTURA;e.postureBroken=2.9;toca('postura',{t:.08,bd:.08});som('metal',{v:.9,rate:.7});};
  const ofende=()=>{const e=L.e;if(!e||e.dead||L.est==='luta'||L.est==='rende')return;L.est='luta';e.state='chase';e.alert=2;A.mede=sorte(.5,1.0);A.fol=100;segue('guarda',.35);som('corrente',{v:.5,rate:1.3});};L.ofende=ofende;
  const _de=damageEnemy;damageEnemy=function(e,dano,k){if(!L.e||e!==L.e)return _de(e,dano,k);if(e.dead)return;const a=Math.abs(ang()),frente=a<1.05,cl=R.clip,novo=L.est!=='luta'&&L.est!=='rende';let d=Math.max(1,Math.round(dano*(a>2.2?1.15:1)));
    const longe=WEAPONS[player.weapon].type==='ranged';
    if(L.est==='rende'){_de(e,Math.max(e.hp+9,d),0);if(e.dead)morre(1);return;}
    if(novo)ofende();
    /* guarda alta: o escudo pega, o fôlego dele paga */
    else if(frente&&(!cl||NEUTRO.has(cl)&&R.t>.8)&&A.fol>6&&!(e.postureBroken>0)){A.fol-=dano*.5;_de(e,Math.max(1,Math.round(d*.12)),0);if(e.dead){morre(0);return;}const dx=player.pos.x-e.pos.x,dz=player.pos.z-e.pos.z,q=H(dx,dz)||1;faisca(e.pos.x+dx/q*.45,1.25,e.pos.z+dz/q*.45,12);som('tabua',{v:.8,rate:1.1});som('metal',{v:.5,rate:.9});e.hurtT=0;A.calmo=0;
      if(!longe&&A.fol>30&&Math.random()<.30)A.troco=1;toca('bloqueio',{t:.47,bd:.05});return;}
    _de(e,d,0);A.calmo=0;L.dano=(L.dano||0)+d;if(e.dead){morre(0);return;}if(novo)showBossBar(e);barra();som('metal',{v:.45,rate:.8});
    if(e.hp<=e.maxHp*.15&&!L.rendeu){L.rendeu=1;rende();return;}
    /* a postura é contada pelo jogo; aqui ela vira corpo */if(e.postureBroken>0&&cl!=='postura'&&cl!=='queda'){quebra();return;}
    if(cl==='postura'||cl==='queda'){if(cl==='postura'&&player.atkHeavy){toca('queda',{t:.08,bd:.08});e.postureBroken=0;}return;}
    /* golpe leve não interrompe o dele; o pesado, sim */if(player.atkHeavy||!cl&&d>=16||a>2.2)toca('dano',{t:.19,bd:.06});};
  const barra=()=>showBossBar(L.e),fechaBarra=()=>{const b=document.getElementById('bossBar');if(b)b.style.opacity=0;};
  const rende=()=>{const e=L.e;L.est='rende';A.rt=0;e.state='patrol';e.postureBroken=0;toca('morte',{t:.12,bd:.12});fechaBarra();flashPrompt('Ele apoia a espada no chão e não levanta mais o escudo.');};
  const poupa=()=>{if(L.est!=='rende')return;L.poupou=gameDay||1;L.est='levanta';if(lockTarget===L.e)lockTarget=null;toca('queda',{t:4.30,bd:.5});showDialogue(NOME,'«Você podia. Eu também já pude, uma vez.» Ele demora a ficar de pé. «O altar fica com você enquanto eu respiro.»');addKarma(6,'Poupou o cavaleiro da estrada.');saveGame();};
  const morre=deJoelho=>{const e=L.e;L.est='morre';L.morto=gameDay||1;L.mT=0;fechaBarra();e.state='idle';if(deJoelho){R.t=Math.max(R.t,2.10);}else toca('morte',{t:.08,bd:.08});if(lockTarget===e)lockTarget=null;saveGame();};

  /* ================= DECIDIR ================= */
  const A={i:0,espera:10,mede:1,fol:100,calmo:9,troco:0,sent:1,ult:'',rt:0,cd:{},parado:0,px:0,pz:0};L.A=A;
  const gira=(alvo,max,dt)=>{const d=volta(alvo-R.yaw),g=clamp(d,-max*GR*dt,max*GR*dt);R.yaw=volta(R.yaw+g);return dt>0?g/dt:0;};
  const vaiPara=(x,z,dt)=>{const d=H(x-L.e.pos.x,z-L.e.pos.z),a=Math.atan2(x-L.e.pos.x,z-L.e.pos.z);if(d<.35)return true;const q=Math.abs(volta(a-R.yaw));gira(a,q>.6?110:70,dt);if(q>.9){segue('guarda');R.gx=R.gz=0;R.giro=1.4;R.fase+=dt/T_;return false;}segue('andar',.3);leva(0,VEL.andar*dt);return false;};
  const escolhe=d=>{const W={},w=(n,p)=>{if(!(A.cd[n]>0)&&A.ult!==n&&A.fol>=FOLEGO[n]*.6)W[n]=p;};if(d<1.35){w('pomo',3);w('chute',player.blocking?5:2);w('corte',1.2);}if(d>=1.1&&d<2.15){w('tres',3);w('corte',2.6);if(player.blocking)w('chute',2.5);}if(d>=1.7&&d<2.9){w('avanco',player.healT>0?5:2);w('tres',1.4);}if(d<2.5&&(A.parado>1.1||player.healT>0))w('pesado',4.5);
    let s=0;for(const n in W)s+=W[n];let q=Math.random()*s;for(const n in W)if((q-=W[n])<=0)return n;return null;};
  const ataca=n=>{A.ult=n;A.cd[n]={pesado:6,avanco:5,tres:3.5,chute:3,pomo:2}[n]||1.5;A.fol-=FOLEGO[n];toca(n);if(dist()<16)som('folego',{v:.30,rate:.85,ref:4});};L.ataca=n=>{ofende();ataca(n);};
  function pensa(e,dt){if(!L.C||dt<=0)return;const d=dist(),vivo=!player.dead,cl=R.clip,em=H(player.pos.x-POSTO.x,player.pos.z-POSTO.z);e.hurtT=Math.max(0,e.hurtT-dt);R.t+=dt*(L.est==='rende'&&R.t>1.2?0:1);R.bl=Math.max(0,R.bl-dt);for(const n in A.cd)A.cd[n]-=dt;A.calmo+=dt;R.giro=0;
    if(!cl&&(R.modo==='andar'||R.modo==='rondar'||R.modo==='recuar')&&R.t>=MOV[R.modo].dur)R.t-=MOV[R.modo].dur;
    if(L.est==='vigia'){/* fica junto do altar, dá uma volta, olha a estrada */e.state='patrol';const p=VIA[A.i];A.espera-=dt;
      if(A.espera<0){if(vaiPara(p.x,p.z,dt)){A.i=(A.i+1)%VIA.length;A.espera=sorte(10,24);}}else{if(R.modo==='andar'||R.modo==='guarda'){const q=gira(FRENTE,70,dt);segue(Math.abs(volta(FRENTE-R.yaw))>.12?'guarda':'parado',.4);R.gx=R.gz=0;R.giro=Math.abs(q);R.fase+=dt/T_;}}
      /* arma riscando o ar perto dele é desafio */if(vivo&&d<3.6&&player.atkT>0&&Math.abs(volta(Math.atan2(e.pos.x-player.pos.x,e.pos.z-player.pos.z)-player.yaw))<.9)ofende();}
    else if(L.est==='luta'){if(!vivo||em>TERR+8||player.zone!==Z){L.est='vigia';A.i=0;A.espera=-1;e.state='patrol';fechaBarra();if(vivo&&em>TERR)flashPrompt('Ele não passa dali.');}
      else{barra();if(A.calmo>1.6){A.fol=Math.min(100,A.fol+16*dt);e.posture=Math.min(POSTURA,(e.posture??POSTURA)+10*dt);}A.parado=H(player.pos.x-A.px,player.pos.z-A.pz)<.02?A.parado+dt:0;A.px=player.pos.x;A.pz=player.pos.z;if(cl)golpe(cl,dt);else mede(d,dt);}}
    else if(L.est==='rende'){A.rt+=dt;if(A.rt>14)poupa();}
    /* fim de movimento */
    if(R.clip&&L.est!=='rende'&&R.t>=MOV[R.clip].dur-.02){const n=R.clip;if(n==='postura'||n==='queda'){e.postureBroken=0;e.posture=POSTURA;}if(L.est==='levanta'){L.est='vigia';A.i=0;A.espera=-1;}troca(null,L.est==='luta'?'guarda':'parado',0,.18);A.mede=A.troco?0:sorte(.25,1.3)+(A.fol<35?1.2:0);}
    /* corpo contra corpo */if(vivo&&d<.78&&d>.001){const k=(.78-d)/d;player.pos.x+=(player.pos.x-e.pos.x)*k;player.pos.z+=(player.pos.z-e.pos.z)*k;}
    poe(dt);}
  const golpe=(cl,dt)=>{const G=GOLPES[cl];for(const[a,b]of MIRA[cl]||[])if(R.t>=a&&R.t<b)gira(R.yaw+ang(),R.t-a<.15?190:120,dt);if(!G)return;const ativo=G.findIndex(([a,b])=>R.t>=a&&R.t<=b+dt);if(ativo<0){ponta=null;return;}const[,,pct,fol,tipo,o]=G[ativo];if(!feitos[ativo]){feitos[ativo]=1;som('asas',{v:.34,rate:tipo==='lamina'?1.5:1.0,ref:4});}
    /* a pose deste quadro ainda não foi posta: mede com a do anterior e com a de agora */poe(0);L.C.g.updateMatrixWorld(true);if(bateu[ativo]||!toque(tipo))return;if(player.rollT>0)return;bateu[ativo]=1;fere(pct,fol,o);};
  /* anda em volta, escudo alto; escolhe quando a distância serve */
  const mede=(d,dt)=>{A.mede-=dt;const q=gira(R.yaw+ang(),130,dt);if(A.troco&&d<2.2){A.troco=0;ataca('responde');return;}A.troco=0;
    if(A.mede<=0&&Math.abs(ang())<.5){const n=escolhe(d);if(n){ataca(n);return;}A.mede=.25;}
    if(d>2.75){segue('rondar',.2);const v=VEL.rondar*(d>5?1.45:1.2);R.t+=dt*(v/VEL.rondar-1);leva(0,v*dt);return;}
    if(d<1.25&&A.mede>.3||A.fol<22&&d<2.4){segue('recuar',.2);leva(0,VEL.recuar*dt);return;}
    if(Math.random()<dt*.35)A.sent=-A.sent;segue('guarda',.2);R.gx+=(A.sent*.62-R.gx)*Math.min(1,dt*4);R.gz+=((d>2.2?.25:0)-R.gz)*Math.min(1,dt*4);R.giro=Math.abs(q);R.fase+=dt/T_;leva(R.gx*dt,R.gz*dt);};

  /* ================= TEMPO ================= */
  const v0=new THREE.Vector3();
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);tique(dt);};L.tique=tique;function tique(dt){const fora=player.zone!==Z,D=fora?1e9:H(player.pos.x-A_.x,player.pos.z-A_.z);if(!fase){if(D<150)monta();return;}if(!L.ok)return;raiz.visible=D<260;if(D>=260){if(L.est!=='longe'){some();L.est='longe';fechaBarra();}return;}if(L.est==='longe')nasce();
    /* outro sistema refez a lista de inimigos */if(L.e&&!L.e.dead&&!enemies.includes(L.e))enemies.push(L.e);
    if(dt<=0)return;dt=Math.min(dt,.05);if(emp){player.pos.x+=emp.x*dt;player.pos.z+=emp.z*dt;emp.x*=1-dt*4;emp.z*=1-dt*4;collide(player.pos,.55,Z);if((emp.t-=dt)<=0)emp=null;}
    if(!L.C.g.visible)return;if(L.e&&L.e.dead){L.mT+=dt;if(R.t<MOV.morte.dur-.01){R.t=Math.min(MOV.morte.dur-.01,R.t+dt);R.bl=Math.max(0,R.bl-dt);poe(dt);if(R.t>3.6&&!feitos.tomba){feitos.tomba=1;som('queda',{v:.8,rate:.9});som('metal',{v:.5,rate:.6});}}}
    const dc=camera.position.distanceTo(L.C.g.position),l=dc>(perto?19:17)?0:1;if(l!==(perto?1:0)){perto=!!l;L.C.detalhe(perto?0:1);}
    /* longe do olho o pano dorme; parado de vez, também */if(dc>45||L.e&&L.e.dead&&L.mT>14){dorme=1;return;}L.C.g.updateMatrixWorld(true);if(dorme){dorme=0;assenta();return;}for(const q of panos){q.solo=L.C.g.position.y-ancora.y;q.anda(L.C,dt);}}

  /* ================= PALAVRA, ALTAR, ESPÓLIO ================= */
  const pertoDele=()=>L.e&&!L.e.dead&&dist()<2.6;addInteract(Z,POSTO.x,POSTO.z,2.6,'Falar com o cavaleiro',()=>{const s=L.poupou?'«Ainda de pé, nós dois.» Ele olha a estrada, não você.':'O elmo vira devagar. «A estrada é de quem passa. O altar, de quem fica. Siga, ou diga o que quer.»';openChoice(NOME,s,[['Seguir caminho',()=>{}],['Desafiar para um duelo',()=>{flashPrompt('Ele ergue o escudo e espera você.');ofende();}]]);},{cond:()=>L.est==='vigia'&&pertoDele()});
  const it=l=>interactables.find(q=>q.label===l&&q.zone===Z),fala=it('Falar com o cavaleiro');
  addInteract(Z,POSTO.x,POSTO.z,2.8,'Poupar o cavaleiro',poupa,{cond:()=>L.est==='rende'&&dist()<2.8});const pou=it('Poupar o cavaleiro');
  addInteract(Z,A_.x+Math.sin(FRENTE)*1.1,A_.z+Math.cos(FRENTE)*1.1,1.7,'Levar as moedas do altar',()=>{L.moedas=1;player.coins+=9;flashPrompt('Nove moedas frias. Atrás de você, ferro raspa em ferro.');ofende();saveGame();},{cond:()=>!L.moedas&&(L.est==='vigia'||L.est==='ausente')});
  addInteract(Z,POSTO.x,POSTO.z,2.4,'Revistar o cavaleiro',()=>{L.revistou=1;const n=8+(Math.random()*13|0);player.coins+=n;showDialogue('Uma carta dobrada em quatro','O papel já rasgou nas dobras. «Se passar por Aldermere, pergunte pelo sino antes de perguntar por mim.» Não tem nome. Com ela, '+n+' moedas de prata.');saveGame();},{cond:()=>L.est==='morre'&&!L.revistou&&L.mT>5&&H(player.pos.x-L.e.pos.x,player.pos.z-L.e.pos.z)<2.4});const rev=it('Revistar o cavaleiro');
  {const _t=V8.tickWorld;V8.tickWorld=function(dt){_t(dt);if(L.e)for(const q of[fala,pou,rev])if(q){q.x=L.e.pos.x;q.z=L.e.pos.z;if(q.pos)q.pos.set?q.pos.set(q.x,0,q.z):0;}};}
  obstacles.push({x:A_.x,z:A_.z,r:1.15});

  /* ================= GUARDAR ================= */
  const _se=V8.saveExtra;V8.saveExtra=()=>({..._se(),cavaleiro:{morto:L.morto,poupou:L.poupou,moedas:L.moedas,revistou:L.revistou,rendeu:L.rendeu?1:0}});
  const _ax=V8.applyExtra;V8.applyExtra=d=>{_ax(d);const q=d&&d.cavaleiro||{};for(const n of['morto','poupou','moedas','revistou','rendeu'])L[n]=+q[n]||0;if(L.ok)nasce();};
  /* para os testes */Object.assign(L,{R,mola,toca,monta,panos:()=>panos,nasce,poe,segue,dist,golpes:GOLPES,quem:()=>player,bate:(d,k=0)=>damageEnemy(L.e,d,k),apara:t=>{parryT=t;},poupa,capas:()=>panos.map(q=>q.P)});
}
