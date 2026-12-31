/* ---------- MERCENÁRIOS: PREÇO, LUTA E LIMITE ----------
   Ficha em docs/INIMIGOS-COMBATE.md, seção 5. Corpos e movimentos saem da prévia aprovada (88ye); o lugar é 16s e 88yf.
   Três contratados guardam a passagem. O brutamontes cobra, o duelista só aceita duelo ao primeiro sangue, o caçador quer o jogador vivo.
   Dá para pagar, perguntar quem paga, duelar ou lutar. Cada um para no próprio limite. No máximo dois atacam ao mesmo tempo.
   Ligado no jogo normal em 25/12, com o sim de Felipe. */
if(V8.pouso)V8.molde('mercenarios',COPIA=>{
  const G=V8.mercenario,K=V8.cavaleiro,CASA=COPIA?V8.nenhures():V8.pouso,{V,eul,mix,clamp,ss,soma,respira}=K,{MOV,GD,LACO,PRATA,corre,anda,VC,CC,VA,CA,ESCALAS,MACHADO,MACA,ESPADA,poseM,prende,junto,muda}=G,RG=V8.REGUA,H=Math.hypot,PI=Math.PI,Zn='vila',GR=PI/180;
  const volta=a=>((a+PI)%(2*PI)+2*PI)%(2*PI)-PI,sorte=(a,b)=>a+(b-a)*Math.random(),chao=(x,z)=>groundH(x,z),LONGE=V(0,-60,0),hoje=()=>gameDay||1;
  let P0=CASA,guardado=null;/* P0 muda quando o território leva os três para outro trecho */const O={x:P0.X,z:P0.Z};
  /* casa: [x, z, para onde olha] no referencial do pouso; de noite, perto do fogo. limite = fração da vida em que para */
  const TIPO=[{n:'Brutamontes de machado',hp:190,po:90,souls:120,limite:.20,preco:60,R:2.35,casa:[-.5,.2,0],noite:[-2.6,1.5,-.5],pontas:[.36,.47,.56]},
    {n:'Duelista de cidade',hp:100,po:40,souls:90,limite:.72,R:2.5,casa:[-2.6,3.9,.6],noite:[-3.6,4.2,2.6],pontas:[.55,.77,ESPADA]},
    {n:'Caçador de recompensa',hp:130,po:55,souls:100,limite:.30,R:3.5,casa:[-3.3,-1.7,1.2],noite:[-2.7,2.9,-1.9],pontas:[.30,.40,MACA+.06]}];
  const L=(COPIA?{}:V8).mercenarios={L:[],ok:0,ms:0,mortos:0,revistados:0,rendidos:0,pago:0,volta:0,duelo:0,solto:0,X:O.x,Z:O.z,arv:[]};
  /* ================= GOLPES ================= de, até (s); dano em % da vida; tira = fôlego que o bloqueio custa */
  const GOLPES={pesado:[1.10,1.30,34,{joga:1.1,tira:.48}],varre:[.70,.92,24,{joga:.7,tira:.34}],cabo:[.45,.60,8,{joga:1.5,tira:.20}],estocada:[.45,.56,18,{sangra:4,apara:1,tira:.15}],apara:[.54,.66,18,{sangra:4,tira:.15}],finta:[.62,.84,12,{sangra:5,apara:1}],maca:[.55,.74,15,{joga:.6,apara:1,tira:.22}]};
  const MIRA={pesado:1.02,varre:.64,cabo:.42,estocada:.40,apara:.50,finta:.58,laco:.68,maca:.50},ATAQ=new Set(Object.keys(MIRA));
  /* até onde serve começar, e a distância a que o golpe foi desenhado */
  const ALC={pesado:[2.5,1.62],varre:[2.2,1.5],cabo:[1.35,.98],estocada:[2.8,2.0],apara:[2.6,1.9],finta:[2.3,1.62],maca:[2.1,1.42]},DESCE={pesado:3.4,varre:3.0,cabo:2.6,estocada:1.6,finta:2.2,laco:7,maca:1.4};
  const RET=['bacia','peE','peD','maoD','maoE'],desl=(p,x,z)=>{const q={...p};for(const c of RET){const a=p[c].slice();a[0]+=x;a[2]+=z;q[c]=a;}return q;};
  const T_=.66,AP=.64;let raiz=null,fase=0,vez=0,ult=9,emp=null,preso=null,est='posto',avisoT=0,lado=1,duelo=null;

  const barra=(ax,az,bx,bz,f=0)=>{let m=2;const dx=bx-ax,dz=bz-az,l2=dx*dx+dz*dz||1;for(const o of L.arv){const r=o.r*.92+f,u=((o.x-ax)*dx+(o.z-az)*dz)/l2;if(u<=0||u>=1)continue;const d=H(ax+dx*u-o.x,az+dz*u-o.z);if(d<r)m=Math.min(m,u-Math.sqrt(r*r-d*d)/Math.sqrt(l2));}return m;};
  const troncos=()=>{const T=[],R=46;for(const S of P0===CASA&&!COPIA?[V8.solidosNE]:[V8.solidosNE,V8.solidosW,V8.solidosNO,V8.solidosU,V8.solidosLonge,V8.solidosOrla])for(const q of S?S.values():[]){if(!q.l)continue;if(q.x0>O.x+R||q.x1<O.x-R||q.z0>O.z+R||q.z1<O.z-R)continue;for(const o of q.l)if(o.r<.8&&H(o.x-O.x,o.z-O.z)<R)T.push(o);}for(const o of obstacles)if(H(o.x-O.x,o.z-O.z)<12)T.push(o);return L.arv=T;};
  const joga=(x,z,f)=>{emp={x:x*f,z:z*f,t:.3};},faisca=(x,y,z,n)=>spawnBurst(x,chao(x,z)+y,z,0xffd9a0,n);
  const palma=C=>C.g.localToWorld(C.junta('maoE').add(V(.5,-.5,0).normalize().multiplyScalar(.09).applyQuaternion(C.rotDe('maoE'))));

  /* ================= LAÇO ================= volta de corda e a linha até a mão; tudo função do tempo */
  const NL=30,NF=26,M4=new THREE.Matrix4(),QU=new THREE.Quaternion(),CIMA=V(0,1,0),LA={t:-1,pegou:0,dono:null,al:V(0,0,0),y:0};let cordaM=null;
  const fazCorda=()=>{cordaM=new THREE.InstancedMesh(new THREE.CylinderGeometry(.0065,.0065,1,6,1),new THREE.MeshStandardMaterial({color:0x8a6f42,roughness:.95}),NL+NF+4);cordaM.frustumCulled=false;cordaM.visible=false;cordaM.userData.keep=true;raiz.add(cordaM);};
  const soltaLaco=()=>{LA.t=-1;LA.pegou=0;LA.dono=null;preso=null;if(cordaM)cordaM.visible=false;};
  const desenhaLaco=()=>{const a=LA.dono,u=LA.t,p=player.pos;if(!a||u<0){cordaM.visible=false;return;}cordaM.visible=u>.14;if(!cordaM.visible)return;a.C.g.updateMatrixWorld(true);const m=palma(a.C),py=chao(p.x,p.z),peito=V(p.x,py+1.16,p.z),pt=[];
    const gira=s=>{const g=s*2*PI/.31,r=.34*ss(.12,.34,s);return{c:m.clone().add(V(Math.sin(g)*(r+.10),.10+.05*Math.sin(g*2),Math.cos(g)*(r+.10))),r,inc:.22,g};};let k;
    if(u<LACO.solta)k=gira(u);else{const g=gira(LACO.solta),v=clamp((u-LACO.solta)/(LACO.pega-LACO.solta),0,1),al=LA.pegou?peito:LA.al.clone().setY(LA.y+1.1),alto=al.clone();alto.y+=.62;const w=ss(0,.78,v)*.4+clamp(v/.78,0,1)*.6,c=g.c.clone().lerp(alto,w);c.y+=.30*Math.sin(PI*w);if(v>.78)c.lerp(al,((v-.78)/.22)**2);if(v>=1&&!LA.pegou)c.y=Math.max(chao(c.x,c.z)+.03,c.y-4.9*(u-LACO.pega)**2);const ap=LA.pegou?ss(LACO.pega,LACO.puxa,u):0;k={c,r:mix(.36,.255,ap),inc:.22*(1-v)+.08*ap,g:mix(g.g%(2*PI),0,v)};}
    const no=Math.atan2(m.x-k.c.x,m.z-k.c.z)-k.g;for(let i=0;i<=NL;i++){const g=no+i/NL*2*PI,x=Math.sin(g)*k.r,z=Math.cos(g)*k.r,on=.018*Math.sin(g*3+u*9)*(u<LACO.pega?1:.3);pt.push(V(x*Math.cos(k.g)+z*Math.sin(k.g),x*k.inc+on,-x*Math.sin(k.g)+z*Math.cos(k.g)).add(k.c));}
    const n0=pt[0].clone(),li=[],te=LA.pegou?ss(LACO.pega+.05,LACO.puxa+.12,u)*(1-.6*ss(LACO.fim,LACO.fim+.5,u)):0,ba=u<LACO.solta?.02:mix(.34*ss(LACO.solta,LACO.solta+.15,u),.03,te);for(let i=0;i<=NF;i++){const s=i/NF,q=m.clone().lerp(n0,s);q.y-=ba*4*s*(1-s);q.y=Math.max(q.y,chao(q.x,q.z)+.01);li.push(q);}
    let n=0;const seg=(a,b,e=1)=>{const d=b.clone().sub(a),l=d.length()||1e-4;cordaM.setMatrixAt(n++,M4.compose(a.clone().add(b).multiplyScalar(.5),QU.setFromUnitVectors(CIMA,d.divideScalar(l)),V(e,l*1.03,e)));};for(let i=0;i<NL;i++)seg(pt[i],pt[i+1]);for(let i=0;i<NF;i++)seg(li[i],li[i+1]);for(let i=0;i<4;i++)seg(n0.clone().add(V(0,-.012+i*.006,0)),n0.clone().add(V(0,-.004+i*.006,.001)),2.3);cordaM.count=n;cordaM.instanceMatrix.needsUpdate=true;};
  const laco=dt=>{const a=LA.dono;if(!a)return;const p=player.pos;LA.t+=dt;const u=LA.t;if(!a.vivo||a.est!=='luta'||(u<LACO.fim&&a.clip!=='laco')){soltaLaco();return;}
    if(u<LACO.solta){const v=player.vel||{x:0,z:0};LA.al.set(p.x+v.x*.18,0,p.z+v.z*.18);LA.y=chao(LA.al.x,LA.al.z);}
    if(u>=LACO.pega&&!LA.viu){LA.viu=1;const d=a.dist();if(H(p.x-LA.al.x,p.z-LA.al.z)<.62&&d<5&&player.rollT<=0&&!player.dead&&barra(a.e.pos.x,a.e.pos.z,p.x,p.z)>1){LA.pegou=1;preso={x:p.x,z:p.z,t:1.95,at:player.atkT,puxa:0};L.lacos=(L.lacos||0)+1;V8.som('esfola',p.x,p.z,{v:.7,rate:.9,prio:2});flashPrompt('O laço fechou nos braços. Golpeie para se soltar.');}else a.som('asas',{v:.3,rate:.8,ref:5});}
    if(preso){/* puxão */const q=1.15*ss(LACO.puxa,LACO.fim,u),d=q-preso.puxa,dx=a.e.pos.x-preso.x,dz=a.e.pos.z-preso.z,l=H(dx,dz)||1;preso.puxa=q;if(l>1.5){preso.x+=dx/l*d;preso.z+=dz/l*d;p.x+=dx/l*d;p.z+=dz/l*d;}}
    if(!preso&&(LA.pegou||u>LACO.fim))soltaLaco();};
  /* preso: quase dois segundos, ou três golpes */const segura=dt=>{const p=player.pos;player.blocking=false;const d=H(p.x-preso.x,p.z-preso.z);if(d>.18){p.x=preso.x+(p.x-preso.x)/d*.18;p.z=preso.z+(p.z-preso.z)/d*.18;}collide(p,.55,Zn);if(player.atkT>0&&!(preso.at>0)){preso.t-=.62;V8.som('rasga',p.x,p.z,{v:.5,rate:1.2});}preso.at=player.atkT;if((preso.t-=dt)<=0||player.dead)preso=null;};

  /* o = {apara, joga, sangra, tira}; dx,dz = para onde ia o golpe. Devolve 'aparou', 'bloqueou' ou 'feriu' */
  const fere=(pct,o,x,z,a)=>{const nome=a.T.n,q=H(x,z)||1,dx=x/q,dz=z/q,frente=Math.abs(volta(Math.atan2(-dx,-dz)-player.yaw))<1.3,p=player.pos;
    if(o.apara&&parryT>0&&frente&&!preso){damagePlayer(1,{attackerName:nome});V8.som('metal',p.x,p.z,{v:.9,rate:1.35});return'aparou';}
    parryT=0;V8.danoDe&&V8.danoDe(p.x-dx*5,p.z-dz*5);let d=V8.vidaRef()*pct/100;L.acertos=(L.acertos||0)+1;const vivo=a.i===2||duelo;/* quem quer o jogador vivo não mata */const poupa=v=>vivo?Math.min(v,Math.max(0,player.hp-1)):v;
    if(player.blocking&&player.st>0&&frente){player.st-=player.maxSt*(o.tira||.12);L.aparadas=(L.aparadas||0)+1;V8.som(o.tira>.3?'tabua':'metal',p.x,p.z,{v:.8,rate:o.tira>.3?.8:1.2});hitStopT=Math.max(hitStopT,.03);faisca(p.x-dx*.5,1.2,p.z-dz*.5,6);if(player.st<=0){player.st=0;player.blocking=false;player.hurtT=.7;d*=.5;}else d*=.12;if(o.joga)joga(dx,dz,1.6*o.joga);const b=player.blocking;player.blocking=false;d=poupa(d);if(d>=1)damagePlayer(d,{trueDmg:true,attackerName:nome});player.blocking=b;return'bloqueou';}
    d=poupa(d);if(d>=1)damagePlayer(d,{trueDmg:true,attackerName:nome});hitStopT=Math.max(hitStopT,.04);camShake=Math.max(camShake,.09+pct*.009);V8.som('morde',p.x,p.z,{v:.55,rate:1.1});if(o.sangra&&!vivo)player.bleed=Math.max(player.bleed||0,o.sangra);joga(dx,dz,o.joga?3.4*o.joga:.9);return'feriu';};

  /* ================= CADA UM ================= */
  const vivos=()=>L.L.filter(a=>a.vivo),briga=()=>L.L.filter(a=>a.vivo&&a.est==='luta'),atacando=()=>L.L.filter(a=>a.vivo&&a.est==='luta'&&ATAQ.has(a.clip)&&!(a.clip==='laco'&&a.t>LACO.fim)).length;
  class Mercenario{
    constructor(i){this.i=this.q=i;this.T=TIPO[i];this.S=ESCALAS[i]*RG;this.cd={};}
    get vivo(){return!!this.e&&!this.e.dead;}
    get ax(){return this.e.pos.x-player.pos.x;}get az(){return this.e.pos.z-player.pos.z;}
    som(n,o){V8.som(n,this.e?this.e.pos.x:this.x,this.e?this.e.pos.z:this.z,o);}
    dist(){return H(this.ax,this.az)/RG;}
    ang(){return volta(Math.atan2(-this.ax,-this.az)-this.yaw);}
    atras(){return Math.abs(volta(Math.atan2(this.ax,this.az)-player.yaw));}
    casa(){const[x,z,g]=dayCycle.isNight&&P0===CASA?this.T.noite:this.T.casa,m=P0.mundo(x,z);return{...m,yaw:volta(P0.yaw+g)};}
    /* guarda com passo para qualquer lado */
    passo(){const p=respira(GD[this.q],this.t,1.4),sx=this.gx/this.S*T_,sz=this.gz/this.S*T_,k=Math.min(1,H(sx,sz)/.3+Math.abs(this.giro)*.4),f0=this.fase,pe=(q,fa)=>{const r=f0+fa-Math.floor(f0+fa);let o,h=0;if(r<AP)o=AP/2-r;else{const w=(r-AP)/(1-AP);o=mix(-AP/2,AP/2,ss(0,1,w));h=.055*Math.sin(PI*w)*k;}return[q[0]+sx*o,Math.max(h,q[1]*(1-k)),q[2]*(1-.2*k)+sz*o,q[3],mix(q[4],h*90,k)];};
      p.peE=pe(p.peE,0);p.peD=pe(p.peD,.5);const c=Math.cos(f0*2*PI-AP*PI);p.bacia=soma(p.bacia,[.016*c*k,-.012*k*Math.cos(f0*4*PI),0]);p.peito=soma(p.peito,[0,2*c*k,0]);return p;}
    posa(){let p;const t=this.t,q=this.q;if(this.clip)p=MOV[this.clip].f(Math.min(t,MOV[this.clip].dur),q);else if(this.modo==='corre'){const u=t%(CC[q]*6);p=desl(corre(u,q),0,-VC[q]*u);}else if(this.modo==='anda'){const u=t%(CA*4);p=desl(anda(u,q),0,-VA*u);}else if(this.modo==='guarda')p=this.passo();else p=MOV.parado.f(t%7.2,q);
      if(this.bl>0&&this.ant)p=junto(this.ant,p,ss(0,1,1-this.bl/this.bd));return p;}
    leva(x,z){const s=Math.sin(this.yaw),c=Math.cos(this.yaw);this.x+=(x*c+z*s)*this.S;this.z+=(-x*s+z*c)*this.S;}
    /* troca de movimento sem salto; yaw = giro na hora, com a pose velha rodada ao contrário */
    troca(clip,modo,t,bd,yaw=this.yaw){const a=this.p,y0=this.yaw;if(a)this.leva(a.bacia[0],a.bacia[2]);this.yaw=yaw;this.clip=clip;if(modo)this.modo=modo;this.t=this.t2=t;this.bl=0;const n=this.posa();if(a){this.leva(-n.bacia[0],-n.bacia[2]);const b=y0===yaw?a:muda(a,0,0,volta(y0-yaw)/GR);this.ant=desl(b,n.bacia[0]-b.bacia[0],n.bacia[2]-b.bacia[2]);this.bl=this.bd=bd;}this.feito={};this.solto=null;this.ponta=null;}
    toca(n,t=0,bd=.16,yaw){this.troca(n,null,t,bd,yaw);}
    segue(m,bd=.28){if(this.clip||this.modo!==m){if(m==='guarda')this.gx=this.gz=0;this.troca(null,m,m==='parado'?sorte(0,4):0,bd);}}
    /* a arma cai da mão de quem morre ou se rende */
    larga(p){const o=MOV[this.clip],t0=o&&o.larga?o.larga[this.q]:null,t=this.t2;if(t0===null||t<t0)return;const C=this.C,n='arma';if(!this.solto){C.livre={};poseM(C,o.f(t0,this.q));C.aplica();this.solto={p:C.pos[n].clone(),q:C.rot[n].clone()};C.livre={};poseM(C,p);this.guardados(p);}
      const s=this.solto,h=[.030,.022,.030][this.q],qf=[eul(0,.75,-PI/4),eul(0,-.5,-PI/4),eul(-.075,-.6,-PI/4)][this.q],u=t-t0,tq=Math.sqrt(Math.max(.01,2*(s.p.y-h)/9.8)),k=clamp(u/tq,0,1),b=clamp((u-tq)/.2,0,1),e=k+.4*ss(0,1,b);if(u>=tq&&!this.feito.arma){this.feito.arma=1;this.som('metal',{v:.45,rate:[.7,1.3,.95][this.q]});}
      C.livre[n]=V(s.p.x-.10*e,u<tq?Math.max(h,s.p.y-4.9*u*u):h+.03*Math.sin(PI*b)*(1-b),s.p.z+.10*e);const Q=s.q.clone().slerp(qf,ss(0,1,k));
      /* deita conforme o chão */{const w=(x,z)=>{const c=Math.cos(this.yaw),q=Math.sin(this.yaw);return chao(this.x+(x*c+z*q)*this.S,this.z+(-x*q+z*c)*this.S);},l=C.livre[n],d=V(0,0,1).applyQuaternion(Q),y0=w(l.x,l.z);l.y+=(y0-C.g.position.y)/this.S*k+.012*k;d.y=0;d.normalize();const i=Math.atan2(w(l.x+d.x*.3,l.z+d.z*.3)-y0,.3*this.S);Q.premultiply(new THREE.Quaternion().setFromAxisAngle(d.clone().cross(V(0,1,0)).normalize(),i*k));}
      C.gira(n,Q);}
    /* o que não está na mão some */
    guardados(p){const L_=this.C.livre;if(this.q===0&&p.saco[0]<=.5)L_.saco=LONGE.clone();if(this.q===2){if(p.laco[0]<=.5)L_.laco=LONGE.clone();if(p.papel[0]<=.5)L_.papel=LONGE.clone();}}
    poe(){const e=this.e,p=this.p=this.posa(),b=p.bacia,s=Math.sin(this.yaw),c=Math.cos(this.yaw),S=this.S;e.pos.set(this.x+(b[0]*c+b[2]*s)*S,0,this.z+(-b[0]*s+b[2]*c)*S);
      if(!e.dead){const x=e.pos.x,z=e.pos.z;collide(e.pos,.32*RG,Zn);for(const o of L.L)if(o!==this&&o.vivo){const dx=e.pos.x-o.e.pos.x,dz=e.pos.z-o.e.pos.z,q=H(dx,dz);if(q<.95*RG&&q>.001){const k=(.95*RG-q)/q*.5;e.pos.x+=dx*k;e.pos.z+=dz*k;}}this.x+=e.pos.x-x;this.z+=e.pos.z-z;}
      e.yaw=this.yaw;this.pinta(p,mix(chao(this.x,this.z),chao(e.pos.x,e.pos.z),.5));}
    pinta(p,y){const C=this.C;C.g.position.set(this.x,y,this.z);C.g.rotation.y=this.yaw;C.livre={};poseM(C,p);this.guardados(p);this.larga(p);
      /* a bolsa vem pelo ar, da mão do jogador à palma aberta */if(this.q===0&&this.clip==='negocia'){const u=(this.t-PRATA.da+.42)/.42;if(u>0&&u<1){C.g.updateMatrixWorld(true);const j=player.pos,d=C.g.worldToLocal(V(j.x+Math.sin(player.yaw)*.35,chao(j.x,j.z)+1.12,j.z+Math.cos(player.yaw)*.35)),q=C.junta('maoE').add(V(.5,-.5,0).normalize().multiplyScalar(.09).applyQuaternion(C.rotDe('maoE')));d.lerp(q,u);d.y+=1.28*u*(1-u);C.livre.saco=d;}}
      prende(C);C.aplica();}
    nasce(){this.tira();const T=this.T,D=hoje(),h=this.casa(),fora=L.mortos>>this.i&1||L.rendidos>>this.i&1&&D<L.volta;Object.assign(this,{x:h.x,z:h.z,yaw:h.yaw,modo:'parado',clip:null,t:this.i*1.7,t2:0,ant:null,bl:0,bd:.2,p:null,feito:{},solto:null,ponta:null,fase:0,gx:0,gz:0,giro:0,sent:Math.random()<.5?1:-1,mede:1,quer:0,calmo:9,mT:0,cd:{},travaT:0,rt:0,est:'posto'});
      this.C.g.visible=!fora;if(fora){this.est='ausente';return;}
      this.e={k:{g:this.C.g},pos:new THREE.Vector3(h.x,0,h.z),home:new THREE.Vector3(h.x,0,h.z),yaw:this.yaw,hp:T.hp,maxHp:T.hp,state:'patrol',atkT:0,cool:0,hurtT:0,walkPh:0,dead:false,souls:T.souls,hitDone:false,zone:Zn,dmg:14,speed:1.6,alert:0,aggro:0,name:V8.nomeTerra(T.n,L.terra),baseName:T.n,boss:false,bossId:null,slamCool:1e9,slamT:0,grabT:0,retreatT:0,ring:null,kind:'mercenario',zoneId:null,posture:T.po,eco:true,me:this,brain:(e,dt)=>this.pensa(e,dt)};
      enemies.push(this.e);this.poe();}
    tira(){if(!this.e)return;const i=enemies.indexOf(this.e);if(i>=0)enemies.splice(i,1);if(lockTarget===this.e)lockTarget=null;this.e=null;}

    /* ================= ANDAR ================= */
    gira(a,max,dt){const d=clamp(volta(a-this.yaw),-max*GR*dt,max*GR*dt);this.yaw=volta(this.yaw+d);this.giro=d/dt;return Math.abs(volta(a-this.yaw));}
    move(vx,vz,dt){this.segue('guarda',.22);const k=Math.min(1,dt*6);this.gx+=(vx-this.gx)*k;this.gz+=(vz-this.gz)*k;const v=H(this.gx,this.gz),r=Math.min(1.35,.75+v*.35);if(v>.05||Math.abs(this.giro)>.4)this.fase+=dt/T_*r;this.leva(this.gx*dt/this.S*r,this.gz*dt/this.S*r);}
    moveM(wx,wz,dt){const s=Math.sin(this.yaw),c=Math.cos(this.yaw);this.move(wx*c-wz*s,wx*s+wz*c,dt);}
    vai(p,modo,dt){const e=this.e,dx=p.x-e.pos.x,dz=p.z-e.pos.z,d=H(dx,dz),pr=modo==='corre'?V8.PRESSA:1,v=modo==='corre'?VC[this.q]*pr:VA;if(d<(modo==='corre'?.5:.25))return true;let a=Math.atan2(dx,dz);const fr=Math.min(d,modo==='corre'?2.6:1.2),fx=Math.sin(this.yaw),fz=Math.cos(this.yaw);let pior=null,m=9;for(const o of L.arv){const x=o.x-e.pos.x,z=o.z-e.pos.z,f=x*fx+z*fz,l=x*fz-z*fx;if(f>0&&f<fr+o.r&&Math.abs(l)<o.r+.38&&f<m){m=f;pior=l;}}if(pior!==null)a=volta(this.yaw+(pior>0?-.75:.75));
      const q=this.gira(a,modo==='corre'?380:170,dt);this.segue(modo,.22);const k=q>1.2?.25:1,c=k<1&&pr>1?.8:k,x0=e.pos.x,z0=e.pos.z;this.t+=dt*(c*pr-1);this.leva(0,v*k*dt);if(this.ux!==undefined&&H(x0-this.ux,z0-this.uz)<v*this.S*dt*.25&&k===1)this.travaT+=dt;else this.travaT=Math.max(0,this.travaT-dt*2);this.ux=x0;this.uz=z0;return this.travaT>.7?(this.travaT=0,true):false;}

    /* ================= DECIDIR ================= */
    pensa(e,dt){if(!this.C||dt<=0||e.dead)return;dt=Math.min(dt,.05);const d=this.dist(),vivo=!player.dead&&player.zone===Zn,cl=this.clip;e.hurtT=Math.max(0,e.hurtT-dt);this.t+=dt;this.t2=this.t;this.bl=Math.max(0,this.bl-dt);this.calmo+=dt;this.giro=0;for(const n in this.cd)this.cd[n]-=dt;if(this.calmo>3)e.posture=Math.min(this.T.po,(e.posture??this.T.po)+7*dt);
      if(this.est==='rende'){e.state='patrol';this.rt+=dt;const f=MOV.rende.dur-.02;if(this.t>f){this.t=this.t2=f;if(this.duelou){this.duelou=0;this.est='posto';e.hp=e.maxHp;this.troca(null,'parado',0,.6);}else if(d>34||this.rt>240){this.est='ausente';this.C.g.visible=false;this.tira();return;}}}
      else if(cl&&this.t>=MOV[cl].dur-.02){if(cl==='queda'||cl==='quebra'){e.postureBroken=0;e.posture=this.T.po;}this.troca(null,this.est==='luta'?'guarda':'parado',0,this.est==='luta'?.18:.4);this.gx=this.gz=0;this.mede=sorte(.5,1.5);this.quer=0;}
      else if(cl)this.golpe(cl,dt,d);
      else if(this.est==='posto')this.guarda_(dt,d,vivo);
      else if(this.est==='luta'){e.state='chase';if(!vivo||H(player.pos.x-O.x,player.pos.z-O.z)>48)recolhe();else this.cerca(d,dt);}
      if(this.vivo){if(vivo&&d<.70&&d>.001){const k=(.70-d)/d;player.pos.x-=this.ax*k;player.pos.z-=this.az*k;}this.poe();}}
    /* no serviço: fica no lugar, acompanha quem chega; o brutamontes toma a frente de quem quer passar */
    guarda_(dt,d,vivo){const e=this.e,h=this.casa();e.state='patrol';if(vivo&&this.i===0&&est==='aviso'){const q=P0.local(player.pos.x,player.pos.z),m=P0.mundo(clamp(q.x,-3.2,2.6),lado*.4);if(d<7&&d>2.6&&H(m.x-e.pos.x,m.z-e.pos.z)>.5){this.vai(m,'anda',dt);return;}if(Math.abs(this.ang())>.12)this.gira(this.yaw+this.ang(),110,dt);this.segue('parado',.4);return;}
      if(H(h.x-e.pos.x,h.z-e.pos.z)>(this.modo==='anda'?.3:.8)){this.vai(h,'anda',dt);return;}const a=vivo&&d<6.5?this.ang():volta(h.yaw-this.yaw);if(Math.abs(a)>.25)this.gira(this.yaw+a,70,dt);this.segue('parado',.4);}
    /* rodeia no próprio alcance e abre espaço para o outro */
    cerca(d,dt){const a=this.ang(),p=player.pos,ox=this.ax/(d||1),oz=this.az/(d||1);
      if(this.i===1&&player.atkT>0&&d<2.4&&this.atras()<.9&&!(this.cd.desvia>0)&&Math.random()<dt*5){this.cd.desvia=sorte(3,6);this.toca('desvia',0,.08);return;}
      if(d>6){this.vai({x:p.x+ox*this.T.R*.8,z:p.z+oz*this.T.R*.8},'corre',dt);return;}
      this.gira(this.yaw+a,[170,260,220][this.i],dt);this.mede-=dt;const prox=preso&&this.i!==2;if(this.mede<0&&!this.quer&&(vez<=0||preso)&&atacando()<2&&ult>.5&&L.L.filter(o=>o.quer).length<2){this.quer=prox?2.6:2.2;/* escolhe antes de fechar: a distância sai do golpe */this.plano=this.escolhe(d,1);}
      if(this.quer){this.quer=Math.max(0,this.quer-dt);const n=Math.abs(a)<.35&&atacando()<2&&ult>.5?(d<1.35&&this.i===0&&!(this.cd.cabo>0)?'cabo':this.plano&&(this.plano==='laco'?this.escolhe(d)==='laco':d<ALC[this.plano][0]-(this.i===1?.25:.1))?this.plano:this.quer<.5?this.escolhe(d):null):null;if(n){this.quer=0;ult=0;vez=sorte(.4,1.2);this.cd[n]=DESCE[n];this.toca(n,0,.15);if(n==='laco')Object.assign(LA,{t:0,pegou:0,viu:0,dono:this});if(this.i===0||Math.random()<.4)this.som('folego',{v:.3,rate:this.i?1.05:.8,ref:5});return;}if(!this.quer)this.mede=sorte(.3,1.0);}
      if(Math.random()<dt*.3)this.sent=-this.sent;let tg=this.sent*.42;for(const o of L.L)if(o!==this&&o.vivo&&o.est==='luta'){const q=volta(Math.atan2(ox,oz)-Math.atan2(o.ax,o.az));if(Math.abs(q)<1.6)tg+=(q>=0?1:-1)*(1.6-Math.abs(q))*1.0;}tg=clamp(tg,-1.5,1.5)*(this.i?1:.7);const R=this.quer?(this.plano==='laco'?3.2:this.plano?ALC[this.plano][1]:[1.6,2.0,1.4][this.i]):this.T.R,vr=clamp((R-d)*2.2,this.i?-2.0:-1.5,1.4);this.moveM(ox*vr+oz*tg,oz*vr-ox*tg,dt);}
    escolhe(d,plano){const w={},p=(n,k)=>{if(!(this.cd[n]>0)&&(n==='laco'||plano||d<ALC[n][0]))w[n]=k;};
      if(this.i===0){p('pesado',preso?6:player.blocking?3.5:2.2);p('varre',2);if(d<1.35)p('cabo',player.blocking?4:2);}
      else if(this.i===1){p('estocada',3);p('finta',player.blocking?4:1.6);}
      else{if(d>2.4&&d<4.5&&!preso&&LA.t<0&&barra(this.e.pos.x,this.e.pos.z,player.pos.x,player.pos.z)>1)p('laco',4);p('maca',3);}
      let s=0;for(const n in w)s+=w[n];let q=Math.random()*s;for(const n in w)if((q-=w[n])<=0)return n;return null;}
    golpe(cl,dt,d){const t=this.t,m=MIRA[cl];if(m&&t<m)this.gira(this.yaw+this.ang(),this.i===0?120:180,dt);if(this.est==='posto'){if(cl==='negocia'&&Math.abs(this.ang())>.1&&t<4)this.gira(this.yaw+this.ang(),80,dt);if(cl==='negocia'&&this.i===0&&t>PRATA.da&&!this.feito.moeda){this.feito.moeda=1;this.som('metal',{v:.3,rate:1.8,ref:4});}return;}
      if(cl==='laco'){if(t>.2&&!this.feito.roda){this.feito.roda=1;this.som('asas',{v:.55,rate:.7,ref:8,prio:2,legenda:'uma corda gira no ar'});V8.ameacaDe(this.e.pos.x,this.e.pos.z);}return;}
      const W=GOLPES[cl];if(!W||this.est!=='luta')return;const[a,b,pct,o]=W,ideal=ALC[cl][1];/* o passo da frente fecha a distância */if(t<b&&t>a-.36){const f=d-ideal;if(f>0)this.leva(0,Math.min((cl==='estocada'?2.6:1.9)*dt,f*RG)/this.S);}
      if(t<a||t>b+dt){this.ponta=null;return;}if(!this.feito.s){this.feito.s=1;this.som('asas',{v:this.i?.35:.6,rate:[.75,1.6,1.05][this.i],ref:5});}if(this.feito.b)return;
      this.poe();const c=this.C;c.g.updateMatrixWorld(true);const zs=cl==='cabo'?[-.05,.18,-.30]:this.T.pontas,g=zs.map(z=>c.pos.arma.clone().add(V(0,0,z).applyQuaternion(c.rot.arma)).applyMatrix4(c.g.matrixWorld)),A=this.ponta||g,p=player.pos,y=chao(p.x,p.z);this.ponta=g;let foi=false;for(let i=0;i<3&&!foi;i++)for(let j=1;j<=4;j++){const q=A[i].clone().lerp(g[i],j/4);if(H(q.x-p.x,q.z-p.z)<.44&&q.y>y+.05&&q.y<y+1.95){foi=true;break;}}
      if(!foi||player.rollT>0)return;this.feito.b=1;const r=fere(pct,o,-this.ax,-this.az,this);if(r==='aparou')this.quebra();else if(r==='feriu'&&duelo===this)perdeu();if(this.i===2&&!duelo&&est==='luta'&&!player.dead&&player.hp<player.maxHp*.14)captura();}

    /* ================= LEVAR GOLPE ================= */
    quebra(){const e=this.e;e.posture=this.T.po;e.postureBroken=2.4;this.quer=0;this.toca('quebra',.10,.08);this.som('corrente',{v:.4,rate:.8});}
    leva_(dano){const e=this.e,cl=this.clip,pes=player.atkHeavy,novo=est!=='luta';this.calmo=0;
      if(this.est==='rende'){if(this.rt<1.3)return;if(this.duelou){ataca('«Era ao primeiro sangue!»');return;}_de(e,Math.max(e.hp+9,dano),0);L.traiu=1;addKarma(-8,'Matou quem já tinha largado a arma.');this.morre();return;}
      if(this.est==='posto'){if(L.pago===hoje())addKarma(-3,'Pagou e atacou mesmo assim.');ataca('«Contrato é contrato.» Os três largam o que faziam.');}
      else if(duelo&&duelo!==this){ataca('');}
      /* o duelista leva a lâmina para fora e responde no mesmo passo */
      if(this.i===1&&this.est==='luta'&&!cl&&!pes&&Math.abs(this.ang())<1&&!(this.cd.apara>0)&&!(e.postureBroken>0)&&Math.random()<.45){this.cd.apara=sorte(2.4,4.5);this.toca('apara',.14,.06);this.som('metal',{v:.8,rate:1.45});faisca(this.e.pos.x-Math.sin(this.yaw)*-.5,1.25,this.e.pos.z+Math.cos(this.yaw)*.5,7);L.aparou=(L.aparou||0)+1;return;}
      let d=Math.max(1,Math.round(dano*(Math.abs(this.ang())>2.1?1.25:1)*(e.postureBroken>0?1.2:1)));const lim=duelo===this?.999:this.T.limite;
      if(e.hp-d<=e.maxHp*lim){/* chegou ao próprio limite */d=Math.min(d,Math.max(1,e.hp-1));_de(e,d,0);if(!e.dead){this.rende();return;}}else _de(e,d,0);if(e.dead){this.morre();return;}
      this.som('esfola',{v:.5,rate:this.i?1.1:.85});e.hurtT=.12;if(cl==='queda')return;const q=e.postureBroken>0;e.posture=(e.posture??this.T.po)-dano*(pes?1.2:.55);
      if(pes&&q&&cl==='quebra'){e.postureBroken=0;this.quer=0;this.toca('queda',.08,.08);this.som('queda',{v:.6,rate:this.i?1.1:.85});return;}if(q)return;if(e.posture<=0){this.quebra();return;}
      /* o brutamontes não larga o golpe por um arranhão */if(this.i===0&&(!pes||cl&&ATAQ.has(cl)))return;if(!novo||!cl){this.quer=0;this.toca('dano',.12,.07);}}
    rende(){const e=this.e;this.est='rende';this.rt=0;this.quer=0;e.postureBroken=0;e.state='patrol';if(LA.dono===this)soltaLaco();if(lockTarget===e)lockTarget=null;this.toca('rende',0,.20);
      if(duelo===this){this.duelou=1;venceu();return;}L.rendidos|=1<<this.i;flashPrompt(['«Chega. Não me pagam pra morrer.» O machado vai ao chão.','«Primeiro sangue. O seu.» Ele abre passagem.','«Trezentas não pagam isso.» A maça cai.'][this.i]);encerra();saveGame();}
    morre(){const e=this.e;L.mortos|=1<<this.i;L.rendidos&=~(1<<this.i);if(LA.dono===this)soltaLaco();if(duelo===this)duelo=null;this.est='morre';this.mT=0;this.quer=0;e.state='idle';this.toca('morte',.08,.08);if(lockTarget===e)lockTarget=null;encerra();saveGame();}
    acaba(dt){this.mT+=dt;const f=MOV.morte.dur-.01;if(this.t>=f&&this.mT>f+1)return;this.t=Math.min(f,this.t+dt);this.t2+=dt;this.bl=Math.max(0,this.bl-dt);this.poe();if(this.t>4.3&&!this.feito.tomba){this.feito.tomba=1;this.som('queda',{v:.6,rate:this.i?1.1:.85});}}
    quadro(){const l=camera.position.distanceTo(this.C.g.position)<(this.perto?18:16);if(l!==this.perto){this.perto=l;this.C.detalhe(l?0:1);}}
  }

  /* ================= O CONTRATO ================= */
  const entra=(a,m)=>{a.est='luta';a.rt=0;a.e.alert=2;a.e.state='chase';a.mede=m;a.gx=a.gz=0;if(!a.clip||a.clip==='negocia')a.segue('guarda',.35);};
  const ataca=t=>{if(est==='luta')return;duelo=null;est='luta';vez=.9;let n=0;for(const a of L.L)if(a.vivo&&(a.est==='posto'||a.est==='luta'||a.duelou)){a.duelou=0;entra(a,[.8,1.6,.5][a.i]);n++;}if(t&&n)flashPrompt(t);const b=vivos()[0];if(b)V8.ameacaDe(b.e.pos.x,b.e.pos.z);};
  const encerra=()=>{if(est!=='luta'||briga().length)return;est='fim';soltaLaco();L.volta=hoje()+3+(Math.random()*4|0);addKarma(L.traiu?0:3,COPIA?'Abriu uma passagem na estrada.':'Abriu a passagem na estrada de Aurelia.');};
  const recolhe=()=>{soltaLaco();duelo=null;est='posto';for(const a of L.L)if(a.vivo&&a.est==='luta')a.nasce();};
  const paga=()=>{const a=L.L[0];player.coins-=TIPO[0].preco;L.pago=hoje();est='pago';a.toca('negocia',.9,.35);saveGame();setTimeout(()=>flashPrompt('Ele pesa a bolsa na mão. «Boa estrada. Lá na frente tem gente que não cobra, só toma.»'),2600);};
  const venceu=()=>{duelo=null;est='posto';L.duelo=hoje();player.coins+=25;addKarma(2,'Ganhou limpo um duelo.');flashPrompt('Primeiro sangue. Ele saúda e paga: 25 Lume.');saveGame();};
  const perdeu=()=>{const a=duelo;duelo=null;est='posto';L.duelo=hoje();a.est='posto';flashPrompt('«Primeiro sangue. Boa luta.» Ele baixa a ponta e recua.');saveGame();};
  const captura=()=>{const n=Math.min(player.coins,Math.max(10,Math.round(player.coins*.3)));player.coins-=n;player.hp=Math.max(player.hp,player.maxHp*.25);player.bleed=0;L.solto=L.pago=hoje();recolhe();est='pago';showDialogue('Caçador de recompensa','Ele aperta o nó, puxa seu queixo para a luz e abre o cartaz. Olha uma vez. Olha duas. Xinga baixo. «Não é você.» Solta a corda e fica com '+n+' Lume pelo trabalho.');saveGame();};

  /* ================= MONTAR ================= vem quando alguém chega a 150 m; some a 240 */
  const bytes=t=>{const s=atob(t),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u;},folga=()=>new Promise(r=>setTimeout(r));
  raiz=new THREE.Group();raiz.userData.keep=true;raiz.visible=false;scene.add(raiz);
  const monta=()=>{if(fase)return L.pronta;fase=1;const t0=performance.now();return L.pronta=(async()=>{const[P,Q,R]=await Promise.all([__pacote('mercenarios'),__pacote('cavaleiro'),__pacote('vazios')]),TL=new THREE.TextureLoader(),tx=async(u,cor,rep=1)=>{const x=await V8.umaSo(u,cor,rep);if(rep)x.wrapS=x.wrapT=THREE.RepeatWrapping;x.anisotropy=4;x.colorSpace=cor?THREE.SRGBColorSpace:THREE.NoColorSpace;return x;},par=(D,n,c=1)=>Promise.all([tx(D[n+'-c'],c),tx(D[n+'-n'],0)]);
      const[aco,sarja,elos,couro,tabua,pedra,feltro,canhamo,linho,viga,gente]=await Promise.all([par(Q,'aco',0),par(Q,'sarja'),par(Q,'elos',0),par(Q,'couro'),par(Q,'tabua'),par(Q,'pedra'),par(R,'feltro'),par(R,'canhamo'),par(R,'linho'),par(R,'viga'),tx(R.gente,1,0)]),TX={aco,sarja,elos,gente};for(const[n,t]of Object.entries({couro,tabua,pedra,feltro,canhamo,linho,viga,ferro:aco})){TX[n+'-c']=t[0];TX[n+'-n']=t[1];}await folga();
      if(!COPIA)CASA.monta(raiz,TX,await V8.gundar.desempacota(bytes(P.pouso)));
      for(let i=0;i<3;i++){await folga();const a=new Mercenario(i),partes=await V8.gundar.desempacota(bytes(P['corpo-'+i])),E=new Int16Array(await new Response(new Blob([bytes(P['borda-'+i])]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()),n=E.length/4,c=a.C=new G.Corpo(G.OSSOS);for(const s of'ED'){c.polos['braco'+s]=V(0,0,-1);c.polos['coxa'+s]=V(0,0,1);}c.q=i;c.solto={};c.veste(partes,G.materias(TX,G.OLHOS[i],i));
        /* peça miúda não faz sombra que se veja */c.sombra.forEach((h,j)=>{if(/olho|fio|corda|pena|pelo|pele|latao|placa|trapo|cabo|gola|gibao|bota|tranca|rolo|saco|laco|couro/.test(c.longe[j].name))c.g.remove(h);});
        let v=0;const k_=[0,0],J=[c.malhas,c.longe];for(const p of partes){const m=p.P.length/3,b=new Float32Array(m*4);for(let k=0;k<m;k++,v++)for(let s=0;s<4;s++)b[k*4+s]=E[s*n+v]/32767*3;J[p.l][k_[p.l]++].geometry.setAttribute('aE',new THREE.BufferAttribute(b,4));}
        c.raiz=V(0,.96,0);c.g.scale.setScalar(a.S);c.g.traverse(o=>{o.userData.keep=true;});raiz.add(c.g);L.L.push(a);}
      fazCorda();for(let i=0;i<30&&troncos().length<12;i++)await new Promise(r=>setTimeout(r,200));
      for(const a of L.L)a.nasce();if(COPIA)V8.tinge(L,raiz,/olho|brasa|fogo|pele|rosto|cara|mao|barba|cabelo/);try{await renderer.compileAsync(raiz,camera,scene);}catch(x){}L.ms=performance.now()-t0|0;L.ok=1;})().catch(x=>{console.error('Mercenários',x);L.erro=String(x&&x.stack||x);});};

  /* ================= TEMPO ================= */
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);tique(dt);};let fora=1,tA=0,dia=0;
  const renasce=()=>{dia=hoje();soltaLaco();duelo=null;avisoT=0;if(L.volta&&dia>=L.volta){L.rendidos=0;L.volta=0;}est=L.pago===dia?'pago':'posto';for(const a of L.L)a.nasce();if(!vivos().length)est='fim';};
  function tique(dt){const D=player.zone!==Zn?1e9:H(player.pos.x-O.x,player.pos.z-O.z);if(!fase){if(D<150)monta();return;}if(!L.ok)return;raiz.visible=D<240;if(D>=240){if(!fora){fora=1;soltaLaco();for(const a of L.L)a.tira();}return;}if(fora){fora=0;renasce();}
    if(dt<=0)return;dt=Math.min(dt,.05);vez-=dt;ult+=dt;if((tA-=dt)<0){tA=2;troncos();if(D>60&&dia!==hoje()&&est!=='luta')renasce();}
    if(emp){player.pos.x+=emp.x*dt;player.pos.z+=emp.z*dt;emp.x*=1-dt*4;emp.z*=1-dt*4;collide(player.pos,.55,Zn);if((emp.t-=dt)<=0)emp=null;}
    laco(dt);if(preso)segura(dt);
    /* quem chega é avisado; quem passa sem acertar a conta comprou a briga */const b=L.L[0],q=P0.local(player.pos.x,player.pos.z);
    if(est==='posto'&&!duelo&&b.vivo&&b.est==='posto'&&!player.dead&&D<9){est='aviso';avisoT=0;lado=q.z>=0?1:-1;flashPrompt('«Passagem tem dono hoje. Fala comigo antes.»');b.som('folego',{v:.35,rate:.75,ref:6});}
    else if(est==='aviso'){avisoT+=dt;if(!b.vivo||player.dead||D>17)est='posto';else if(q.z*lado<-3.4&&Math.abs(q.x)<15)ataca('«Ele não pagou.»');}
    if(duelo&&(player.dead||D>26)){const a=duelo;duelo=null;est='posto';a.est='posto';if(!player.dead)flashPrompt('«Foge quem quer.» Ele guarda a distância e desiste.');}
    for(const a of L.L){if(!a.e)continue;/* outro sistema refez a lista de inimigos */if(!a.e.dead&&!enemies.includes(a.e))enemies.push(a.e);if(a.e.dead){if(a.est!=='morre'&&a.est!=='ausente')a.morre();if(a.est==='morre')a.acaba(dt);}a.quadro();}desenhaLaco();}

  /* ================= PALAVRA E ESPÓLIO ================= */
  const quem=()=>{let m=null,d=9;for(const a of L.L)if(a.vivo&&a.est==='posto'&&!duelo&&est!=='luta'){const q=a.dist();if(q>=3.3)continue;/* vale quem está na frente, não só o mais perto */const v=q+1.6*Math.abs(volta(Math.atan2(a.ax,a.az)-player.yaw));if(v<d){d=v;m=a;}}return m;};
  const fala=[a=>{const q=[],p=TIPO[0].preco;if(L.pago!==hoje()){if(player.coins>=p)q.push(['Pagar '+p+' Lume',paga]);
        q.push(['Perguntar quem paga',()=>showDialogue('Brutamontes de machado','«Uma guilda de Aurelia. Qual, o papel não diz: rasparam o selo.» Ele coça a barba. «Dão quarenta por semana pra ninguém passar sem conversa. Por sessenta, conversei.» Bate no cabo. «Mas não morro por quarenta.»')]);
        q.push(['Recusar',()=>ataca('«Então é do jeito caro.»')]);}q.push(['Deixar para lá',()=>{}]);openChoice('Brutamontes de machado',L.pago===hoje()?'«Já acertamos por hoje. Passa.»':'«Sessenta de Lume e eu olho pro outro lado. Os dois ali também.»',q);},
    a=>{const q=[];if(L.duelo!==hoje())q.push(['Aceitar um duelo ao primeiro sangue',()=>{duelo=a;est='duelo';a.e.hp=a.e.maxHp;a.e.posture=a.T.po;entra(a,1.4);vez=.6;flashPrompt('Ele saúda com a lâmina. O primeiro corte decide.');}]);
        if(player.coins>=10)q.push(['Oferecer Lume',()=>{a.toca('negocia',0,.3);flashPrompt('«Aqui? Na frente deles?» Ele nem olha para a bolsa.');}]);q.push(['Seguir caminho',()=>{}]);openChoice('Duelista de cidade',L.duelo===hoje()?'«Uma por dia. Mais que isso é trabalho.»':'«Dinheiro na estrada é coisa de gente sem nome. Já uma luta limpa, não.»',q);},
    a=>{const ja=L.solto||L.pago===hoje();if(!ja)a.toca('negocia',0,.3);const q=[];if(!ja){q.push(['«Esse aí não sou eu.»',()=>{if((player.karma||0)>=0){L.solto=hoje();showDialogue('Caçador de recompensa','O olho bom vai do papel ao seu rosto, e volta. «O nariz não bate.» Ele enrola o cartaz devagar, como quem perde dinheiro.');saveGame();}else ataca('«Todo mundo diz isso.» A corda já está girando.');}]);if(player.coins>=600)q.push(['Pagar o dobro, 600 Lume',()=>{player.coins-=600;L.solto=L.pago=hoje();est='pago';showDialogue('Caçador de recompensa','Ele rasga o cartaz em quatro. «Nunca vi esse rosto.»');saveGame();}]);q.push(['Pôr a mão na arma',()=>ataca('«Vivo vale mais. Não me obrigue a errar a conta.»')]);}q.push(['Sair',()=>{}]);openChoice('Caçador de recompensa',ja?'«Se vir alguém com esse nariz, me avisa.»':'«Trezentos de Lume. Vivo.» Ele compara o desenho com você.',q);}];
  const itF=addInteract(Zn,O.x,O.z,30,'Falar com o mercenário',()=>{const a=quem();if(a&&!a.clip)fala[a.i](a);},{cond:()=>{const a=quem();return!!a&&!a.clip;}});
  const ACHA=['Um contrato dobrado em oito. Quarenta de Lume por semana, selo de guilda raspado a faca. No verso, uma conta: quanto falta para comprar um moinho.','Um contrato limpo, sem mancha. O patrão assina com um selo raspado. Junto, uma carta que começa com «Mãe, em Aurelia todos me conhecem».','O cartaz, gasto de tanto comparar. Atrás, onze nomes riscados e a palavra «vivo» sublinhada em cada um.'],perto=()=>L.L.find(a=>a.est==='morre'&&a.e&&a.mT>6&&!(L.revistados>>a.i&1)&&H(player.pos.x-a.e.pos.x,player.pos.z-a.e.pos.z)<2.2);
  const itR=addInteract(Zn,O.x,O.z,90,'Revistar o corpo',()=>{const a=perto();if(!a)return;L.revistados|=1<<a.i;const n=[18,24,20][a.i]+(Math.random()*12|0);player.coins+=n;showDialogue('Nos bolsos',ACHA[a.i]+' E '+n+' Lume.');saveGame();},{cond:()=>!!perto()});
  if(!COPIA){const m=P0.mundo(-5,-1.6);addInteract(Zn,m.x,m.z,2.2,'Ler o mural',()=>showDialogue('Mural de contratos','«Precisa-se de braço para escolta até Salmoura. Paga na volta.» «Compro dentes de lobo.» «Perdeu-se um cão que atende por Bispo.» No meio, dois cartazes iguais: um rosto de capuz, trezentos de Lume, vivo.'));}
  const _de=COPIA?COPIA.de:damageEnemy;if(!COPIA)damageEnemy=function(e,dano,k){if(!e.me||e.me.e!==e||e.kind!=='mercenario')return _de(e,dano,k);if(!e.dead)e.me.leva_(dano);};

  /* ================= GUARDAR ================= */
  const CH=['mortos','revistados','rendidos','pago','volta','duelo','solto'],_se=V8.saveExtra;if(!COPIA)V8.saveExtra=()=>({..._se(),mercenarios:Object.fromEntries(CH.map(n=>[n,(guardado||L)[n]]))});
  /* ================= EMPRESTAR ================= F = pouso de passagem noutro trecho. As contas da casa ficam guardadas e voltam com eles */
  const muda_=F=>{soltaLaco();duelo=null;for(const a of L.L)a.tira();P0=F;O.x=F.X;O.z=F.Z;for(const i of[itF,itR]){i.x=O.x;i.z=O.z;}fora=1;est='posto';};
  L.leva=(F,faltam=0)=>{if(guardado||fase&&!L.ok||L.erro)return false;guardado=Object.fromEntries(CH.map(n=>[n,L[n]]));muda_(F);for(const n of CH)L[n]=0;L.mortos=faltam;if(!fase)monta();return L;};
  L.devolve=()=>{if(!guardado)return;muda_(CASA);for(const n of CH)L[n]=guardado[n];guardado=null;for(const a of L.L)a.C.g.visible=false;if(COPIA)raiz.visible=false;};L.levado=()=>!!guardado;
  const _ax=V8.applyExtra;if(!COPIA)V8.applyExtra=d=>{_ax(d);L.devolve();const q=d&&d.mercenarios||{};for(const n of CH)L[n]=+q[n]||0;emp=preso=null;if(L.ok)renasce();};
  /* para os testes */Object.assign(L,{golpes:GOLPES,tique,monta,ataca:t=>ataca(t||''),quem:()=>player,bate:(i,d,p)=>{player.atkHeavy=!!p;damageEnemy(L.L[i].e,d,0);player.atkHeavy=false;},est:()=>est,preso:()=>preso,LA,chao,mundo:P0.mundo,local:P0.local,renasce,fala,paga,duela:()=>{duelo=L.L[1];est='duelo';entra(duelo,.4);},falar:()=>interactables.find(q=>q.label==='Falar com o mercenário'),rev:()=>interactables.findLast(q=>q.label==='Revistar o corpo'&&q.x===O.x)});
  return L;
});
