/* ---------- V8.16 — ROTINA: CAMINHO, OLHAR E NOITE ----------
   Todo mundo anda por um mapa de passagem feito da própria colisão do jogo: porta, portão e
   vão de cerca contam. Quem trava recua, contorna, e só em último caso reaparece longe da vista.
   Ninguém encara sem motivo. À noite e na névoa do fim do dia, a vila se tranca. */
{
  const mu=V8.muda||((x,z)=>[x,z]),muL=L=>L.map(a=>mu(a[0],a[1]));/* na cidade do rio, cada ponto do vale antigo responde pelo lugar novo */
  const {clamp,ss}=V8,hyp=Math.hypot,R=Math.random,G=V8.GENTE,E=V8.corpoDe,TAU=6.2832;
  const dif=(a,b)=>{let d=a-b;while(d>Math.PI)d-=TAU;while(d<-Math.PI)d+=TAU;return d;};

  /* ================= O QUE SEGURA O PASSO ================= */
  const cel=new Map(),K=(a,b)=>a*4096+b,poeCel=(x0,z0,x1,z1,o)=>{for(let a=Math.floor(x0/8);a<=Math.floor(x1/8);a++)for(let b=Math.floor(z0/8);b<=Math.floor(z1/8);b++){const k=K(a,b);(cel.get(k)||cel.set(k,[]).get(k)).push(o);}};
  for(const[a,b,c,d]of CERCAS){const L=hyp(c-a,d-b);if(L<.05)continue;poeCel(Math.min(a,c)-1,Math.min(b,d)-1,Math.max(a,c)+1,Math.max(b,d)+1,{t:0,a,b,c,d,L2:L*L});}
  /* muro e torre de pedra: ninguém pula */
  V8.muro=(a,b,c,d,g=.5)=>poeCel(Math.min(a,c)-2,Math.min(b,d)-2,Math.max(a,c)+2,Math.max(b,d)+2,{t:0,alto:1,g,a,b,c,d,L2:(c-a)**2+(d-b)**2||1e-6});
  const viuva=c=>c.x===-15&&c.z===-13;
  for(const c of CASAS){c.cs=Math.cos(c.ry);c.sn=Math.sin(c.ry);c.hw=c.w/2+.3;c.hd=c.d/2+.3;c.gente=[];
    const lx=-c.w/4,lz=c.d/2+1.15;c.px=c.x+lx*c.cs+lz*c.sn;c.pz=c.z-lx*c.sn+lz*c.cs;c.so=c.quintal===2;
    if(c.aberta){/* casa que abre: quatro paredes e o vão da porta, em vez do bloco */const M=(u,v)=>[c.x+u*c.cs+v*c.sn,c.z-u*c.sn+v*c.cs],w=c.w/2-.05,d=c.d/2-.05,px=-c.w/4,P_=[[[-w,-d],[w,-d]],[[w,-d],[w,d]],[[-w,d],[-w,-d]],[[-w,d],[px-.6,d]],[[px+.6,d],[w,d]]];for(const[[a0,b0],[a1,b1]]of P_){const[a,b]=M(a0,b0),[cc,dd]=M(a1,b1);V8.muro(a,b,cc,dd,.12);}}
    else if(!viuva(c)){const q=hyp(c.hw,c.hd)+1;poeCel(c.x-q,c.z-q,c.x+q,c.z+q,{t:1,...c});}}
  V8.casas=CASAS;
  const portao={t:0,a:0,b:0,c:0,d:0,L2:1,aberto:false};{const C=V8.curral,x=C.x+C.w/2;Object.assign(portao,{a:x,b:C.z-.9,c:x,d:C.z+.9,L2:3.24});poeCel(x-1,C.z-2,x+1,C.z+2,portao);}
  let folga=0;const _col=collide;collide=function(pos,r,zone='vila'){_col(pos,r,zone);if(zone!=='vila')return;const L=cel.get(K(Math.floor(pos.x/8),Math.floor(pos.z/8)));if(!L)return;const q=Math.min(r,.36)+folga;
    for(const o of L){if(o.t===0){if(o.aberto||!o.alto&&pos===player.pos&&V8.pulo>.42)continue;const ex=o.c-o.a,ez=o.d-o.b,u=clamp(((pos.x-o.a)*ex+(pos.z-o.b)*ez)/o.L2,0,1),dx=pos.x-o.a-ex*u,dz=pos.z-o.b-ez*u,d=hyp(dx,dz),m=q+(o.g||.07);if(d<m&&d>1e-4){pos.x+=dx/d*(m-d);pos.z+=dz/d*(m-d);}else if(d<=1e-4){/* bem em cima da linha: sai para um dos lados, senão o mapa de passagem enxerga corredor em cima da cerca */const l=Math.sqrt(o.L2);pos.x+=-ez/l*m;pos.z+=ex/l*m;}}
      else{const dx=pos.x-o.x,dz=pos.z-o.z;let x=dx*o.cs-dz*o.sn,z=dx*o.sn+dz*o.cs;const W=o.hw+q,D=o.hd+q;if(Math.abs(x)>=W||Math.abs(z)>=D)continue;if(W-Math.abs(x)<D-Math.abs(z))x=x<0?-W:W;else z=z<0?-D:D;pos.x=o.x+x*o.cs+z*o.sn;pos.z=o.z-x*o.sn+z*o.cs;}}};
  /* a câmera para na parede, e não num círculo em volta da casa */
  const paredes=CASAS.filter(c=>!viuva(c)).map(c=>({...c,top:groundH(c.x,c.z)+c.h+2.2}));/* as cidades novas (16c, 16e, 16g, 16i) já puseram as paredes delas: soma, não troca */const _cb=V8.casasBatem;V8.casasBatem=(x,y,z)=>{if(_cb&&_cb(x,y,z))return true;for(const o of paredes){const dx=x-o.x,dz=z-o.z;if(dx*dx+dz*dz>64||y>o.top)continue;if(Math.abs(dx*o.cs-dz*o.sn)<o.hw&&Math.abs(dx*o.sn+dz*o.cs)<o.hd+.1)return true;}return false;};

  /* portão do curral: abre, range, encosta sozinho quando ninguém está perto */
  {const C=V8.curral,x=C.x+C.w/2,z=C.z-.9,g=new THREE.Group(),M=[];for(const h of[.35,.65,.95])M.push([new THREE.BoxGeometry(.05,.10,1.74),new THREE.Matrix4().makeTranslation(0,h,.9),.4]);M.push([new THREE.BoxGeometry(.05,.10,1.8),new THREE.Matrix4().makeRotationX(.33).setPosition(0,.65,.9),.36]);
    for(const[q,m]of M){const o=new THREE.Mesh(q,woodD);o.applyMatrix4(m);o.castShadow=true;g.add(o);}g.position.set(x,groundH(x,z)+.02,z);g.userData.keep=true;g.traverse(o=>o.userData.keep=true);scene.add(g);let an=0;
    const it=addInteract('vila',x+.3,C.z,1.7,'Abrir o curral',()=>{portao.aberto=!portao.aberto;V8.som('tabua',x,C.z,{v:.5,rate:.75,ref:4,legenda:'o portão range'});});
    V8.tickPortao=dt=>{const d=hyp(player.pos.x-x,player.pos.z-C.z);/* quem anda pela vila abre o portão ao passar e fecha atrás de si (o pastor sai do curral) */let gente=false;for(const v of villagers)if(!v.dead&&!v.dentro&&v.rt&&hyp(v.pos.x-x,v.pos.z-C.z)<1.9){gente=true;break;}if(gente){if(!portao.aberto){portao.aberto=true;portao.porV=1;V8.som('tabua',x,C.z,{v:.35,rate:.8,ref:4,legenda:'o portão range'});}portao.vT=1.2;}else if(portao.porV&&(portao.vT-=dt)<=0){portao.aberto=false;portao.porV=0;}if(portao.aberto&&d>9&&!portao.porV){portao.aberto=false;}an+=((portao.aberto?1.65:0)-an)*Math.min(1,dt*3);g.rotation.y=an;it.label=portao.aberto?'Fechar o curral':'Abrir o curral';if(it.fn0===undefined){it.fn0=it.fn;it.fn=()=>{it.fn0();portao.porV=0;};}};}

  /* ================= MAPA DE PASSAGEM ================= */
  const RI=V8.ALDRIO,S=.8,X0=RI?-190:-84,Z0=RI?-152:-72,NX=RI?336:210,NZ=RI?270:200,N=NX*NZ,livre=new Uint8Array(N),peso=new Float32Array(N);
  const id=(x,z)=>{const a=Math.round((x-X0)/S),b=Math.round((z-Z0)/S);return a<0||b<0||a>=NX||b>=NZ?-1:b*NX+a;},cx=i=>X0+(i%NX)*S,cz=i=>Z0+(i/NX|0)*S;
  let pronto=false,feito=0;
  /* o título adianta o mapa em fatias (mapeiaUm); se o jogo precisar antes, mapeia() faz só o que falta */
  const mapeiaUm=ms=>{if(!pronto)mapeia(performance.now()+ms);return pronto;};
  function mapeia(ate=Infinity){if(ate===Infinity&&pronto)feito=0;const p=new THREE.Vector3(),t0=performance.now();folga=.13;const pa=portao.aberto;portao.aberto=true;/* o mapa conta o portão como passagem: quem anda abre */for(;feito<N;feito++){if(!(feito&127)&&performance.now()>ate)break;const i=feito,x=cx(i),z=cz(i);p.set(x,0,z);collide(p,.49,'vila');livre[i]=hyp(p.x-x,p.z-z)<.02?1:0;}folga=0;portao.aberto=pa;if(feito<N)return;
    for(let i=0;i<N;i++){if(!livre[i])continue;let n=0;for(const d of[1,-1,NX,-NX,NX+1,NX-1,-NX+1,-NX-1])if(!livre[i+d])n++;const x=cx(i),z=cz(i);peso[i]=1+n*.16+(hyp(x-POND.x,z-POND.z)<POND.r-1?7:0)+(hyp(x,z)<2.2?9:0);}
    pronto=true;V8.mapaMs=performance.now()-t0;}
  const solta=i=>{if(i>=0&&livre[i])return i;if(i<0)return-1;for(let r=1;r<9;r++){let b=-1,bd=1e9;for(let a=-r;a<=r;a++)for(let c=-r;c<=r;c++){if(Math.max(Math.abs(a),Math.abs(c))!==r)continue;const j=i+a+c*NX;if(j>=0&&j<N&&livre[j]&&a*a+c*c<bd){bd=a*a+c*c;b=j;}}if(b>=0)return b;}return-1;};
  const g=new Float32Array(N),de=new Int32Array(N),sel=new Int32Array(N),fe=new Int32Array(N);let ger=0;const hp=[],hf=[];
  const sobe=(i,f)=>{let k=hp.length;hp.push(i);hf.push(f);while(k){const p=k-1>>1;if(hf[p]<=f)break;hp[k]=hp[p];hf[k]=hf[p];k=p;}hp[k]=i;hf[k]=f;};
  const tira=()=>{const r=hp[0],i=hp.pop(),f=hf.pop(),n=hp.length;if(n){let k=0;for(;;){let c=2*k+1;if(c>=n)break;if(c+1<n&&hf[c+1]<hf[c])c++;if(hf[c]>=f)break;hp[k]=hp[c];hf[k]=hf[c];k=c;}hp[k]=i;hf[k]=f;}return r;};
  const VZ=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.414],[1,-1,1.414],[-1,1,1.414],[-1,-1,1.414]];
  const reto=(a,b)=>{const x0=cx(a),z0=cz(a),x1=cx(b),z1=cz(b),n=Math.ceil(hyp(x1-x0,z1-z0)/.35);for(let i=1;i<n;i++){const j=id(x0+(x1-x0)*i/n,z0+(z1-z0)*i/n);if(j<0||!livre[j]||peso[j]>4)return false;}return true;};
  function rota(x0,z0,x1,z1,evita){const s=solta(id(x0,z0)),f=solta(id(x1,z1));if(s<0||f<0)return null;ger++;hp.length=hf.length=0;const fx=f%NX,fz=f/NX|0,H=i=>{const a=Math.abs(i%NX-fx),b=Math.abs((i/NX|0)-fz);return(a+b-.586*Math.min(a,b))*1.02;};
    g[s]=0;sel[s]=ger;de[s]=-1;sobe(s,H(s));let ok=false,q=0;while(hp.length&&q++<(RI?60000:26000)){const i=tira();if(fe[i]===ger)continue;fe[i]=ger;if(i===f){ok=true;break;}const a=i%NX,b=i/NX|0;
      for(const[dx,dz,c]of VZ){const x=a+dx,z=b+dz;if(x<0||z<0||x>=NX||z>=NZ)continue;const j=z*NX+x;if(!livre[j]||fe[j]===ger||dx&&dz&&(!livre[b*NX+x]||!livre[z*NX+a]))continue;const n=g[i]+c*(peso[j]+(evita&&hyp(cx(j)-evita[0],cz(j)-evita[1])<1.7?6:0));if(sel[j]!==ger||n<g[j]){g[j]=n;sel[j]=ger;de[j]=i;sobe(j,n+H(j));}}}
    if(!ok)return null;const P=[];for(let i=f;i>=0;i=de[i])P.push(i);P.reverse();/* corta as quinas onde há linha limpa */const O=[];let k=0;while(k<P.length-1){let m=Math.min(P.length-1,k+26);while(m>k+1&&!reto(P[k],P[m]))m--;O.push([cx(P[m]),cz(P[m])]);k=m;}if(!O.length)O.push([cx(f),cz(f)]);return O;}
  V8.rota=rota;V8.passa=(x,z)=>{if(!pronto)mapeia();const i=id(x,z);return i>=0&&!!livre[i];};

  /* ================= PORTAS ================= */
  const PORTAS=CASAS.filter(c=>!c.so&&!viuva(c)&&!(c.x===-8&&c.z===27)&&!(c.x===-25&&c.z===20)).map(c=>({x:c.px,z:c.pz,c}));{const[x,z]=mu(0,-26.6);PORTAS.push({x,z,c:{gente:[],capela:1}});}
  for(const c of CASAS)if(c.x===31&&c.z===24||RI&&c.id==='taverna'){c.taverna=1;const p=PORTAS.find(p=>p.c===c);if(!RI){p.x=28.2;p.z=21.2;}}
  const portaDe=(x,z)=>{let b=null,bd=1e9;for(const p of PORTAS){const d=hyp(p.x-x,p.z-z);if(d<bd){bd=d;b=p;}}return bd<17?b:null;};
  const ABRIGO={lazaro:mu(-44,32),brito:null};

  /* ================= HORÁRIO ================= */
  /* quem pode estar fora com a vila trancada, e por quê */
  const VIGIA={rodrigo:muL([[17,-40.5],[9,-29],[2,-13],[-8,-28],[-20,-29]]),mateus:muL([[5.6,58.5],[4.5,48],[19,28],[4.5,20],[-8,35.5]])};
  const ALVOS=muL([[21,9],[12,16],[16,-9],[-9,14],[27,-20]]);
  const trancada=V8.trancada=()=>{const h=dayCycle.hour;return h>=21||h<5.2;},nevoaFecha=()=>weather.kind==='nevoa'&&weather.cur.fog>.0105;
  const DIA=[[7,0],[9.2,1],[11.5,2],[14,3],[16,1]];
  /* posto que ficou dentro de uma casa (as casas novas cresceram) vai para fora da parede mais próxima */
  const foraDeCasa=s=>{if(!s||s.porta||s.mode==='recolhido')return s;for(const c of CASAS){const dx=s.x-c.x,dz=s.z-c.z;if(dx*dx+dz*dz>80)continue;let u=dx*c.cs-dz*c.sn,w=dx*c.sn+dz*c.cs;const W=c.hw+.5,D=c.hd+.5;if(Math.abs(u)>=W||Math.abs(w)>=D)continue;if(W-Math.abs(u)<D-Math.abs(w))u=u<0?-W:W;else w=w<0?-D:D;return{...s,x:c.x+u*c.cs+w*c.sn,z:c.z-u*c.sn+w*c.cs};}return s;};
  const _vs=villagerSchedule;villagerSchedule=function(v){const h=dayCycle.hour,p=v.p&&G[v.p];if(p&&p.k1||v.isKid){/* criança: rua só com sol e céu limpo */if(h>=18||h<7||weather.cur.storm>.5||nevoaFecha()&&(h>16||h<9)){const q=portaDe(v.home.x,v.home.z);return q&&{x:q.x,z:q.z,mode:'recolhido',porta:q};}return null;}
    let s=_vs(v);if(!s)return s;if(RI){const[x,z]=mu(s.x,s.z);if(x!==s.x||z!==s.z)s={...s,x,z};}const longe=hyp(v.home.x,v.home.z)>52&&!(RI&&V8.planta.sdMuro(v.home.x,v.home.z)>0)&&p&&p.z&&p.z.length===1;if(longe)return s;const noite=h>=19.3||h<5.2;
    if(VIGIA[v.p]&&noite){const L=VIGIA[v.p],i=Math.floor(h*60/14)%L.length;return{x:L[i][0],z:L[i][1],mode:'ronda'};}
    if(v.p==='nico'){if(h>=22.5||h<4){const i=Math.floor(h*60/26)%ALVOS.length;return{x:ALVOS[i][0],z:ALVOS[i][1],mode:'espreita'};}return s;}
    if(v.p==='quim'&&(h>=21||h<.6)){const i=Math.floor(h*60/16)%3;return(([x,q])=>({x,z:q,mode:'bebado'}))(mu([23.5,15,6][i],[15,11,12][i]));}
    if(v.p==='elias'&&(h>=23.2||h<.6))return s;if(v.p==='otavio'&&weather.cur.storm<.5)return s;if(v.p==='bento'&&h>=4&&h<5.2)return s;
    const fecha=trancada()&&!((v.fer||v.sel||v.der||v.ukh||v.hra||v.nev)&&s.mode==='trabalho')||weather.cur.storm>.5||nevoaFecha()&&(h>=(v.nev?19:17.5)||h<(v.nev?5.2:6.5));/* na Vila do Nevoeiro a névoa é de todo dia: recolhem às 19 h, como em 89h */
    if(fecha&&s.mode!=='recolhido'){const z=p&&p.z&&p.z[p.z.length-1];s=z&&z[3]==='recolhido'?(([x,q])=>({x,z:q,mode:'recolhido'}))(mu(z[1],z[2])):{x:v.home.x,z:v.home.z,mode:'recolhido'};}
    if(s.mode==='recolhido'){const a=ABRIGO[v.p],q=a?null:portaDe(s.x,s.z);if(q)s={x:q.x,z:q.z,mode:'recolhido',porta:q};}
    return s;};
  {const _v2=villagerSchedule;villagerSchedule=function(v){return foraDeCasa(_v2(v));};}

  /* ================= O OLHAR TEM CAUSA ================= */
  const FR={sangue:['Isso no seu braço é seu?','Está pingando. Não na minha porta.'],arma:['Guarda isso. Tem criança.','Aqui não.'],doente:['Tosse pra lá.','Essa tosse eu conheço.'],agacha:['Perdeu o quê no chão?','Eu estou vendo você.'],pressa:['Corre de quê?'],carga:['Isso ainda está quente.'],fama:['É esse. Não olha.','Entra, menino. Entra.'],frio:['Vai morrer em pé, desse jeito.']};
  let olhando=0,falaT=12;
  const causa=(v,d)=>{if(player.zone!==(v.zone||'vila')||player.dead||!started)return null;if(d<9&&(player.atkT>0||player.charging))return'arma';if(d<7&&(player.bleed>0||player.hp<player.maxHp*.3))return'sangue';if(d<9&&V8.carga)return'carga';if(d<7&&V8.agachado)return'agacha';if(d<6&&hyp(player.vel.x,player.vel.z)>5)return'pressa';if(d<5&&player.diseases.length)return'doente';if(d<7&&(player.karma<-20||(player.trust||0)<-3))return'fama';if(d<4&&player.cold>80)return'frio';if(d<1.9)return'perto';return null;};
  V8.repara=function(v,dt){const dx=player.pos.x-v.pos.x,dz=player.pos.z-v.pos.z,d=hyp(dx,dz);v.olhaC=(v.olhaC??R()*4)-dt;if(V8.falando===v&&V8.falaT>0&&d<6||V8.conversando===v&&dlgOpen){v.olhaT=.6;v.corpoO=1;return true;}
    if(v.olhaT>0){v.olhaT-=dt;return true;}if(v.olhaC>0||d>9)return false;const c=causa(v,d);if(!c)return false;const forte=c==='arma'||c==='sangue'||c==='carga';if(!forte&&(olhando>=2||Math.abs(dif(Math.atan2(dx,dz),v.yaw))>1.9&&c!=='pressa'&&c!=='perto'))return false;if(forte&&olhando>=4)return false;
    v.olhaT=forte?2.2+R()*1.6:1.1+R()*1.2;v.olhaC=(c==='perto'?9:forte?16:26)+R()*18;v.corpoO=forte||c==='perto';v.porque=c;if(falaT<0&&d<5&&FR[c]&&R()<.4&&!dlgOpen&&!v.isKid){falaT=50+R()*40;showDialogue(v.name,FR[c][Math.floor(R()*FR[c].length)]);}return true;};
  {const _c=V8.conversa;V8.conversa=function(v,...a){V8.conversando=v;return _c(v,...a);};}

  /* ================= ANDAR, TRAVAR, DESTRAVAR ================= */
  const vista=(x,z)=>{const dx=x-camera.position.x,dz=z-camera.position.z,d=hyp(dx,dz);return d<70&&(d<7||Math.abs(dif(Math.atan2(dx,dz),camYaw))<1.05);};V8.naVista=vista;
  /* posto dentro de banca ou parede vira o lugar livre mais perto dele */
  const chega=s=>{if(!s)return s;const i=id(s.x,s.z);if(i<0||livre[i])return s;const j=solta(i);return j<0?s:{...s,x:cx(j),z:cz(j)};};
  let vez=0,horaA=null,salto=0;const ST=V8.rotinaSt={rotas:0,presos:0,saltos:0,falhas:0};
  const entra=(v,s)=>{if(v.dentro)return;v.dentro=true;v.porta=s.porta||null;if(v.porta){v.porta.c.gente.push(v);if(hyp(player.pos.x-v.pos.x,player.pos.z-v.pos.z)<26)V8.som('tabua',v.pos.x,v.pos.z,{v:.4,rate:.7,ref:4,legenda:trancada()?'uma tranca corre':null});}};
  const sai=v=>{if(!v.dentro)return;v.dentro=false;if(v.porta){const L=v.porta.c.gente,i=L.indexOf(v);if(i>=0)L.splice(i,1);v.pos.x=v.porta.x;v.pos.z=v.porta.z;v.porta=null;}v.pos.y=0;v.rt=null;};
  V8.guia=function(v,dt,dist){const m=v.mv||(v.mv={t:R()*.4,esp:0,lado:R()<.5?1:-1,foco:0,focoT:0}),px=v.pos.x,pz=v.pos.z;if(!pronto)mapeia();if(v.sal&&V8.geloSal&&V8.geloSal(v,dist))return 0;if(v.sel&&V8.geloSel&&V8.geloSel(v,dist))return 0;if(v.der&&V8.geloDer&&V8.geloDer(v,dist))return 0;if(v.ukh&&V8.geloUkh&&V8.geloUkh(v,dist))return 0;if(v.hra&&V8.geloHra&&V8.geloHra(v,dist))return 0;if(v.fer&&V8.geloFer&&V8.geloFer(v,dist))return 0;if(v.nev&&V8.geloNev&&V8.geloNev(v,dist))return 0;
    m.t-=dt;if(m.t<=0||!v.sc&&!v.livreK){m.t=dist<30?.35+R()*.15:1+R()*.4;const s=chega(villagerSchedule(v));v.livreK=!s&&v.isKid;if(v.isKid){v.guiado=!!s;if(!s){sai(v);v.sc=null;v.schedMode='brinca';return 0;}}
      if(s){if(v.dentro&&s.mode!=='recolhido')sai(v);const n=v.sc;if(!n||hyp(n.x-s.x,n.z-s.z)>.6||n.mode!==s.mode){v.rt=null;m.esp=n&&dist<50?R()*5:0;m.ch=0;m.fal=0;}v.sc=s;v.schedMode=s.mode;}else{v.sc={x:v.home.x,z:v.home.z,mode:'posto'};v.schedMode='posto';}
      if(salto>0&&!v.dentro){v.pos.x=v.sc.x+(R()-.5);v.pos.z=v.sc.z+(R()-.5);collide(v.pos,.36,'vila');v.rt=null;m.esp=0;}}
    const s=v.sc;if(!s)return 0;if(v.dentro){v.parado=true;return 0;}
    const d=hyp(s.x-px,s.z-pz),perto=s.mode==='recolhido'?1.15:s.mode==='ronda'||s.mode==='espreita'?1:.95;
    if(V8.conversando===v&&dlgOpen){V8.repara(v,dt);v.yaw=Math.atan2(player.pos.x-px,player.pos.z-pz);v.parado=true;return 0;}
    /* o ladrão larga tudo quando há gente perto: some pela sombra */
    if(s.mode==='espreita'){const gu=[E.rodrigo,E.mateus].some(q=>q&&!q.dead&&hyp(q.pos.x-px,q.pos.z-pz)<11);if((dist<8||gu)&&!(m.fuga>0)){m.fuga=9;const a=dist<8?Math.atan2(px-player.pos.x,pz-player.pos.z):R()*TAU;m.fx=px+Math.sin(a)*22;m.fz=pz+Math.cos(a)*22;if(!RI){m.fx=clamp(m.fx,-60,60);m.fz=clamp(m.fz,-60,60);}v.rt=null;if(dist<8)V8.som('pata',px,pz,{v:.6,ref:6,legenda:'passos que fogem'});}}
    let tx=s.x,tz=s.z;if(m.fuga>0){m.fuga-=dt;tx=m.fx;tz=m.fz;if(m.fuga<=0)v.rt=null;}
    const dd=hyp(tx-px,tz-pz);
    if(dd<perto||m.ch&&dd<1.7){if(s.mode==='recolhido'&&!(m.fuga>0)){entra(v,s);return 0;}
      if(!m.ch){m.ch=1;m.foco=v.yaw;m.focoT=0;}v.rt=null;v.parado=true;m.prT=0;descansa(v,m,dt,s);return 0;}
    m.ch=0;v.parado=false;v.olhaC=(v.olhaC??0)-dt;if(v.olhaT>0)v.olhaT-=dt;else if(dist<7)V8.repara(v,0);
    if(m.esp>0){m.esp-=dt;return 0;}
    if(!v.rt){if(vez>0){return 0;}vez=1;ST.rotas++;v.rt=(v.sal?V8.rotaSal:v.fer?V8.rotaFer:v.sel?V8.rotaSel:v.der?V8.rotaDer:v.ukh?V8.rotaUkh:v.hra?V8.rotaHra:v.nev?V8.rotaNev:rota)(px,pz,tx,tz,m.ev);m.i=0;m.ev=null;if(!v.rt){ST.falhas++;if(ST.log)ST.log.push(['falha',v.p||'kid',+px.toFixed(1),+pz.toFixed(1),+tx.toFixed(1),+tz.toFixed(1)]);m.esp=3+R()*4;m.fal=(m.fal||0)+1;if(m.fal>2&&!vista(px,pz)&&!vista(tx,tz)){v.pos.x=tx;v.pos.z=tz;collide(v.pos,.36,'vila');ST.saltos++;m.fal=0;}return 0;}}
    /* dá passagem: quem vem de frente desvia para a direita */
    let w=v.rt[m.i];while(w&&hyp(w[0]-px,w[1]-pz)<.55&&m.i<v.rt.length-1)w=v.rt[++m.i];if(!w){v.rt=null;return 0;}let a=Math.atan2(w[0]-px,w[1]-pz);if(m.i===v.rt.length-1&&hyp(w[0]-px,w[1]-pz)<.6)a=Math.atan2(tx-px,tz-pz);
    if((m.vT=(m.vT||0)-dt)<0){m.vT=.18;m.des=0;for(const q of villagers){if(q===v||q.dead||q.dentro)continue;const ex=q.pos.x-px,ez=q.pos.z-pz;if(ex*ex+ez*ez<1.5&&Math.abs(dif(Math.atan2(ex,ez),a))<.9){m.des=q.parado?.95*m.lado:.8;break;}}if(dist<1.3&&Math.abs(dif(Math.atan2(player.pos.x-px,player.pos.z-pz),a))<.9)m.des=.95*m.lado;}
    a+=m.des||0;if(v.schedMode==='bebado')a+=Math.sin(t*1.3+v.home.x)*.45;v.yaw+=clamp(dif(a,v.yaw),-dt*5,dt*5);
    /* progresso medido a cada segundo e meio */
    m.prT=(m.prT||0)+dt;if(m.prT>1.5){const an=hyp(px-(m.ax??1e9),pz-(m.az??1e9));m.ax=px;m.az=pz;m.prT=0;if(an<.45){m.pr=(m.pr||0)+1;ST.presos++;if(ST.log)ST.log.push([v.p||'kid',+px.toFixed(1),+pz.toFixed(1),s.mode]);m.ev=[px+Math.sin(a)*1.2,pz+Math.cos(a)*1.2];m.lado*=-1;v.rt=null;if(m.pr===2){v.pos.x-=Math.sin(v.yaw)*.5;v.pos.z-=Math.cos(v.yaw)*.5;collide(v.pos,.36,'vila');}if(m.pr===3)m.esp=2+R()*3;if(m.pr>=5&&!vista(px,pz)){const j=solta(id(px+(R()-.5)*5,pz+(R()-.5)*5));if(j>=0){v.pos.x=cx(j);v.pos.z=cz(j);ST.saltos++;}m.pr=0;}return 0;}m.pr=0;}
    const pressa=m.fuga>0?3.4:s.mode==='recolhido'?(dayCycle.hour>20.5||weather.cur.storm>.4?1.95:1.5):s.mode==='ronda'?1.05:s.mode==='espreita'?.95:s.mode==='bebado'?.75:1.25;return Math.abs(dif(a,v.yaw))>1.3?pressa*.35:pressa;};

  /* parado: cada hora tem para onde olhar, e quase nunca é você */
  function descansa(v,m,dt,s){if(V8.repara(v,dt)){if(v.corpoO)v.yaw+=clamp(dif(Math.atan2(player.pos.x-v.pos.x,player.pos.z-v.pos.z),v.yaw),-dt*3,dt*3);return;}
    m.focoT-=dt;if(m.focoT<=0){m.focoT=9+R()*13;let alvo=null,bd=3.4;if(s.mode!=='trabalho'&&s.mode!=='forja'&&s.mode!=='ronda'&&s.mode!=='espreita'&&R()<.7)for(const q of villagers){if(q===v||q.dead||q.dentro||!q.parado||q.isKid)continue;const d=hyp(q.pos.x-v.pos.x,q.pos.z-v.pos.z);if(d>.5&&d<bd){bd=d;alvo=q;}}m.par=alvo;
      if(alvo){if(alvo.mv&&!alvo.mv.par){alvo.mv.par=v;alvo.mv.focoT=m.focoT*.8;}}
      else if(s.mode==='fogueira')m.foco=v.sal?Math.atan2(-295.4-v.pos.x,2253.4-v.pos.z)+(R()-.5)*.4:hyp(v.pos.x,v.pos.z)<11?Math.atan2(-v.pos.x,-v.pos.z)+(R()-.5)*.3:Math.atan2(28-v.pos.x,21-v.pos.z)+(R()-.5);
      else if(s.mode==='mercado')m.foco=(b=>Math.atan2(b[0]-v.pos.x,b[1]-v.pos.z))((V8.bancas||[[9,16.7]]).reduce((a,c)=>hyp(c[0]-v.pos.x,c[1]-v.pos.z)<hyp(a[0]-v.pos.x,a[1]-v.pos.z)?c:a))+(R()-.5)*.5;
      else if(s.mode==='ronda')m.foco=Math.atan2(v.pos.x,v.pos.z)+(R()-.5)*1.4;
      else if(s.mode==='espreita'){const p=portaDe(v.pos.x,v.pos.z);m.foco=p?Math.atan2(p.x-v.pos.x,p.z-v.pos.z):m.foco;if(dt&&R()<.35)V8.som('tabua',v.pos.x,v.pos.z,{v:.14,rate:1.25+R()*.15,ref:3,max:22});}
      else if(s.mode==='trabalho'||s.mode==='forja'){if(m.base===undefined||m.bx!==s.x){m.base=Math.abs(Math.sin(s.x*7.1+s.z*3.3))*TAU;m.bx=s.x;}m.foco=m.base+(R()-.5)*.9;}
      else{if(m.base===undefined||m.bx!==s.x){m.base=Math.atan2(s.x-v.home.x||-s.x,s.z-v.home.z||-s.z);m.bx=s.x;}m.foco=m.base+(R()-.5)*1.6;}}
    const q=m.par;if(q&&(q.dead||q.dentro||!q.parado))m.par=null;const a=m.par?Math.atan2(m.par.pos.x-v.pos.x,m.par.pos.z-v.pos.z):m.foco;v.yaw+=clamp(dif(a,v.yaw),-dt*1.6,dt*1.6);}

  const _uv=updateVillagers;updateVillagers=function(dt){vez=0;falaT-=dt;olhando=0;for(const v of villagers)if(v.olhaT>0&&!v.dentro)olhando++;
    /* dormiu, viajou, carregou: a vila já está onde devia */
    const h=dayCycle.hour;let dh=horaA===null?9:Math.abs(h-horaA);if(dh>12)dh=24-dh;horaA=h;salto=dh>.25&&!V8.semSalto?1.2:Math.max(0,salto-dt);if(salto===1.2)for(const v of villagers)if(v.mv)v.mv.t=0;
    _uv(dt);for(const v of villagers)if(v.dead&&v.porta)sai(v);else if(v.isKid){if(v.dentro)v.pos.y=600;else if(v.pos.y>300)v.pos.y=0;if(v.g.visible===!!v.dentro)v.g.visible=!v.dentro;}V8.tickPortao(dt);};

  /* ================= PORTA TRANCADA ================= */
  const VOZ=['Volta com sol.','A porta não abre depois do sino.','Quem é de casa não bate.','Não tem ninguém. Vai embora.','Eu conto até três e apago a vela.'];
  const moradores=c=>c.gente.filter(v=>!v.dead&&!v.isKid);let bT=0;
  const bate=(c,x,z,abre)=>{if(performance.now()-bT<1600)return;bT=performance.now();V8.som('impact',x,z,{v:.35,rate:.75,ref:4,legenda:'três batidas na madeira'});
    setTimeout(()=>{const L=moradores(c),v=L[0],q=v?v.name:'Uma voz atrás da porta',ruim=player.cold>55||weather.cur.storm>.4||player.hp<player.maxHp*.35;if(abre&&(ruim||(player.trust||0)>=3)){showDialogue(q,ruim?'Anda. Entra antes que me arrependa.':'Ah. É você. Depressa.');setTimeout(abre,500);return;}if(!v&&!abre)return flashPrompt('Ninguém responde.');const p=v&&v.p&&G[v.p];showDialogue(q,p&&R()<.6?p.u:VOZ[Math.floor(R()*VOZ.length)]);V8.som('tabua',x,z,{v:.3,rate:1.2,ref:4,legenda:'a tranca corre'});},1300);};
  for(const c of CASAS){if(c.so||viuva(c)||c.taverna||c.x===-8&&c.z===27||c.x===-25&&c.z===20)continue;const it=interactables.find(i=>i.zone==='vila'&&/^Entrar — /.test(i.label)&&hyp(i.x-c.px,i.z-c.pz)<2.2);
    if(it){const f=it.fn,l=it.label,vazia=/Vazia/i.test(l);it.fn=()=>{if(trancada()&&(!vazia||moradores(c).length))bate(c,c.px,c.pz,f);else f();};Object.defineProperty(it,'label',{get:()=>trancada()&&(!vazia||c.gente.length)?'Bater na porta':l,configurable:true});
      const ar=interactables.find(i=>/^Arrombar/.test(i.label)&&hyp(i.x-it.x,i.z-it.z)<.5);if(ar){const k=ar.cond;ar.cond=()=>k()&&!!V8.agachado;const k2=it.cond;it.cond=()=>(!k2||k2())&&!(V8.agachado&&dayCycle.isNight);}}
    else addInteract('vila',c.px,c.pz,1.7,'Bater na porta',()=>bate(c,c.px,c.pz,null),{cond:()=>trancada()||c.gente.length>0});}
  V8.rotina={portas:PORTAS,mapeia,mapeiaUm,livre:()=>livre,sai,entra,rota,id};
}
