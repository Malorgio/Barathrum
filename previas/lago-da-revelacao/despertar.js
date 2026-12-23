/* O afogado acorda. Nenhuma palavra na tela: o corpo pede, o lugar responde.
   Ordem livre depois de levantar: lenha, fogo, água, comida. A noite só vem quando o corpo deixa. */
export function despertar({T,C,K,M,H,cli,EU,tec,cena,cam,fim,corvo,so}){
 const{mix,ss,clamp}=M,V=(x,y,z)=>new T.Vector3(x,y,z),D={preso:true,vel:.5,lam:1,fuga:null,fase:'deitado',lev:0,frio:.8,sede:.6,fome:.55,lenha:0,peixe:0,bebeu:false,comeu:false,fogo:false,ouviuNome:false,fim:false,log:[]};
 Object.assign(EU,{x:-3.1,z:-4.9,yaw:-.62,pit:-.04});EU.y=EU.oy=K.piso(EU.x,EU.z);H.vai('madrugada',.001);
 const nota=n=>D.log.push([+T_.toFixed(1),n]);let T_=0,tf=0,ab=0,abA=0,rol=1.38,alt=.11,ba=0,mal=0,parado=0,enj=0,tx=6,foco=null,sen=null,ig=0;
 const eu=(n,v,r,h)=>{const s=so();if(s)s.eu(n,v,r,h);},em=(n,p,v,al,r,h)=>{const s=so();if(s)s.toca(n,p,v,al,r,h);},fase=f=>{D.fase=f;tf=0;nota(f);};
 /* lenha seca: debaixo do barco e na beira da trilha */
 const gm=C.casca(),galho=(s,c=.62)=>{const r=M.rnd(s),g=new T.Group();const P=[V(-c/2,0,0),V(-c*.16,.018,.02),V(c*.2,-.012,-.018),V(c/2,.016,.01)];g.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(P),14,.0125,7),gm));for(const k of[-.1,.16]){const m=new T.Mesh(new T.CylinderGeometry(.0025,.006,.19,5),gm);m.position.set(k,.055,.03*(r()-.5));m.rotation.set((r()-.5)*1.4,0,(r()-.5)*1.5);g.add(m);}g.traverse(o=>{o.castShadow=true;});return g;};
 const TR=M.T_RUINA,LG=[[5.15,-3.5,.4],[2.55,-3.7,1.9],[TR[5][0]+.5,TR[5][1],.9],[TR[Math.floor(TR.length*.45)][0]+.6,TR[Math.floor(TR.length*.45)][1],2.2],[TR[Math.floor(TR.length*.7)][0]-.5,TR[Math.floor(TR.length*.7)][1],1.2]].map(([x,z,a],i)=>{const g=new T.Group();for(let k=0;k<3;k++){const o=galho(i*7+k);o.position.set(k*.03,.03+k*.035,(k-1)*.055);o.rotation.y=(k-1)*.22;g.add(o);}const y=K.piso(x,z);g.position.set(x,y+.01,z);g.rotation.y=a;cena.add(g);return{g,p:V(x,y+.1,z),ha:true};});
 /* o que a mão leva: preso à vista */
 cena.add(cam);const mao=new T.Group();mao.position.set(.30,-.30,-.72);cam.add(mao);const ml=[0,1,2].map(k=>{const o=galho(50+k,.5);o.position.set(k*.02-.02,k*.034,k*.02);o.rotation.set(.2,1.05+k*.12,.25);mao.add(o);return o;}),mp=C.PEIXES[0].m.clone();{const b=new T.Box3().setFromObject(C.PEIXES[0].m).getCenter(V(0,0,0));mp.geometry=mp.geometry.clone().translate(-b.x,-b.y,-b.z);mp.position.set(-.05,.03,.05);mp.rotation.set(.2,.4,1.1);mao.add(mp);}
 /* foco: faixa de luz morna sobre a coisa, sem letra */
 const cv=document.createElement('canvas');cv.width=128;cv.height=32;{const g=cv.getContext('2d'),r=g.createRadialGradient(64,16,0,64,16,64);r.addColorStop(0,'rgba(255,214,150,1)');r.addColorStop(.35,'rgba(255,190,120,.35)');r.addColorStop(1,'rgba(255,180,110,0)');g.setTransform(1,0,0,.25,0,12);g.fillStyle=r;g.fillRect(0,-48,128,128);}
 const fx=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(cv),transparent:true,depthWrite:false,depthTest:false,blending:T.AdditiveBlending,opacity:0}));fx.scale.set(.7,.13,1);fx.renderOrder=9;fx.layers.set(1);cena.add(fx);
 const F=C.FOGO,pf=V(F.x,F.y+.45,F.z),pg=V(C.PIA.x,C.PIA.y,C.PIA.z),rasa=()=>K.piso(EU.x,EU.z)<.06&&EU.pit<-.42;
 let novas=null;
 const coisas=[...LG.map(l=>({p:l.p,r:1.9,on:()=>l.ha&&D.lenha<3,faz(){l.ha=false;l.g.visible=false;D.lenha++;eu('galho1',.4,.9);nota('lenha '+D.lenha);}})),
  ...C.PEIXES.map(x=>({p:x.p,r:2.1,on:()=>x.m.visible&&!D.peixe,faz(){x.m.visible=false;D.peixe=1;eu('torce1',.25,1.4);nota('peixe');}})),
  {p:pg,r:2.2,on:()=>D.sede>.12,faz(){D.sede=Math.max(0,D.sede-.35);D.bebeu=true;ba=1;mal=Math.max(0,mal-.4);eu('golfada2',.35,1.1);nota('água da chuva');}},
  {p:pf,r:2.5,on:()=>D.fase==='solto',faz(){
    if(!D.fogo){if(D.lenha>=2){D.fogo=true;D.lenha=0;C.CHAMA.posta=true;C.CHAMA.alvo=1;F.on=true;eu('galho1',.5,.8);nota('fogo pega');}else{/* sem lenha a fagulha cresce e morre: falta o que queimar */F.on=true;ig=1.6;em('apaga1',[F.x,F.y,F.z],.3,3,1.3);nota('sem lenha');}return;}
    sen={x:EU.x,z:EU.z};D.preso=true;fase('sentado');}}];
 const usa=()=>{if(D.fase==='deitado'){D.lev+=.16;return;}if(D.preso)return;if(foco){foco.faz();foco=null;return;}
  if(rasa()){/* o lago é turfa e coisa morta: engana a sede e cobra */ba=1;D.sede=Math.max(.35,D.sede-.12);mal=Math.min(1.4,mal+.7);enj=3.2;eu('golfada1',.4);nota('água do lago');return;}
  if(D.peixe&&D.fome>.1){D.peixe=0;D.comeu=true;D.fome=Math.max(0,D.fome-.45);eu('morde1',.35,.9);nota('come');}};
 addEventListener('keydown',e=>{if(e.repeat)return;if(e.code==='KeyE'||e.code==='Enter')usa();else if(D.fase==='deitado')D.lev+=.13;});addEventListener('mousedown',()=>usa());
 /* sentar diante do fogo, com o lago por trás dele */
 const banco=()=>{let m=null;for(let i=0;i<24;i++){const a=i*.2618,x=F.x+Math.cos(a)*1.75,z=F.z+Math.sin(a)*1.75;let l=0;for(const o of K.SOL){const d=Math.hypot(x-o.x,z-o.z)-(o.r??Math.min(o.mx,o.mz));l=Math.max(l,1-d);}const s=l*3+(z-F.z<0?2:0)+Math.abs(x-F.x-.5)*.3;if(!m||s<m[0])m=[s,x,z];}return m;};
 const S_=banco(),olhaPara=(x,z)=>Math.atan2(-(x-EU.x),-(z-EU.z));
 D.olho=(cm,y,c)=>{const b=D.fase==='sonho',w=enj>0?enj/3.2:0;if(b){const k=ss(0,13,tf);cm.position.set(6+Math.sin(tf*.2)*.3,mix(.75,-.05,k*k),-34-k*3);cm.lookAt(6-(k*4),mix(2.4,5.5,k),-90);cm.rotateZ(Math.sin(tf*.45)*.03);return;}
  const tre=D.frio*.0045*Math.sin(T_*31)*Math.sin(T_*3.7),yy=EU.oy+K.OLHO*alt+(D.preso?0:Math.sin(EU.ph)*.022)+tre;cm.position.set(EU.x,yy,EU.z);cm.lookAt(EU.x-Math.sin(EU.yaw)*c,yy+Math.sin(EU.pit),EU.z-Math.cos(EU.yaw)*c);cm.rotateZ(rol+Math.sin(T_*1.1)*.06*w+Math.sin(T_*.7)*.012*mal);};
 const FASES={
  deitado(dt){/* a água abafa tudo; a vista abre e fecha; qualquer esforço levanta */const s=so();if(s)s.corte=mix(420,16000,ss(.1,.9,D.lev));abA=tf<3?0:.22+.16*Math.sin(tf*.9)+D.lev*1.5;if(tec.KeyW||tec.KeyS||tec.KeyA||tec.KeyD||tec.Space)D.lev+=dt*.16;else if(tf>25)D.lev+=dt*.10;else D.lev=Math.max(0,D.lev-dt*.035);
   if((tx-=dt)<0){tx=2.4+D.lev*2;eu('coracao1',.6*(1-D.lev*.6),.9,700);}if(!D.t1&&tf>4.5){D.t1=1;eu('tosse1',.55);}if(!D.t2&&D.lev>.45){D.t2=1;eu('gargarejo1',.35);eu('tosse2',.5);}
   const k=ss(.12,1,D.lev);rol=mix(1.38,0,k);alt=mix(.11,1,k*k);EU.pit+=((-.04+Math.sin(k*3.14)*-.34)-EU.pit)*Math.min(1,dt*3);if(D.lev>=1){if(s)s.corte=0;rol=0;alt=1;abA=2.6;D.preso=false;fase('solto');}},
  solto(dt){abA=2.6;D.vel=mix(.98,.55,clamp(D.frio*1.1-.1,0,1));},
  sentado(dt){const k=ss(0,1.6,tf);EU.x=mix(sen.x,S_[1],k);EU.z=mix(sen.z,S_[2],k);EU.y=EU.oy=K.piso(EU.x,EU.z);alt=mix(1,.56,k);const y=olhaPara(F.x,F.z);let d=y-EU.yaw;d=Math.atan2(Math.sin(d),Math.cos(d));EU.yaw+=d*Math.min(1,dt*2);EU.pit+=(-.10-EU.pit)*Math.min(1,dt*2);D.frio=Math.max(0,D.frio-dt*.10);
   if(tf>5.5&&!D.noite){if(D.bebeu&&D.comeu)D.noite=1;else{/* o corpo não deixa dormir: a cabeça vira para o que falta */if(!D.pede){D.pede=1;eu(D.bebeu?'folego1':'tosse2',.45);nota(D.bebeu?'pede comida':'pede água');}const a=D.bebeu?[8,-13]:[pg.x,pg.z];let e=olhaPara(...a)-EU.yaw;e=Math.atan2(Math.sin(e),Math.cos(e));EU.yaw+=e*Math.min(1,dt*3.5);if(tf>8){D.pede=0;sen=null;D.preso=false;alt=1;fase('solto');}return;}}
   if(D.noite){const n=tf-5.5;if(D.noite===1){D.noite=2;H.vai('dia',8);nota('dia');}if(D.noite===2&&n>10){D.noite=3;H.vai('tarde',9);nota('tarde');}if(D.noite===3&&n>21){D.noite=4;H.vai('noite',10);nota('noite');}if(D.noite===4&&n>30){D.noite=5;const s=so();if(s)s.cala(60);C.CHAMA.alvo=.22;nota('corvo cala');}if(n>33)abA=mix(2.6,0,ss(33,37,n));if(n>38.5){D.lam=0;fase('sonho');}}},
  sonho(){/* de pé sobre a água; a ruína está apagada; alguém chama de baixo */const s=so();if(s)s.corte=900;abA=tf<11?ss(0,3,tf)*2.6:mix(2.6,0,ss(11,13,tf));if(!D.p1&&tf>2){D.p1=1;cli.zera();cli.perturba();}if(!D.n1&&tf>4){D.n1=1;em('sussurro1',[-1.3,-.6,-20],.7,14,.62,1500);}if(!D.n2&&tf>8.5){D.n2=1;em('sussurro1',[6,-1,-38],1,5,.5,2200);D.ouviuNome=true;nota('nome na água');}
   if(tf>13.4){if(s){s.corte=0;s.cala(40);}D.lam=1;cli.zera();
    /* acorda: há pegada molhada em volta do fogo que não é dele */novas=C.pegadas([C.naRuina(5.2,-8.5),C.naRuina(.5,-5.2),C.naRuina(-2.2,-3.9),C.naRuina(-3.1,-2.9)],15,.9);eu('folego1',.7,1.1);fase('desperto');}},
  desperto(){abA=ss(0,.6,tf)*2.6;alt=mix(.56,1,ss(3,6,tf));EU.pit=mix(-.10,-.02,ss(3,6,tf));if(tf>2&&!D.m1){D.m1=1;H.vai('madrugada',14);}if(tf>6.2){D.preso=false;D.vel=1;D.manha=T_;fase('manha');}},
  manha(){abA=2.6;D.vel=1;if(T_-D.manha>22&&!D.m2){D.m2=1;H.vai('dia',25);}
   /* o sino chama do lado da vila, mais perto a cada passo */if((ig-=.016)<0){ig=16;const f=M.SINO||[M.T_VILA.at(-1)[0],M.T_VILA.at(-1)[1]+70];em('sinoIgreja1',[f[0],18,f[1]],1.1,42,.92,2600);}
   const f=M.T_VILA.at(-1);if(Math.hypot(EU.x-f[0],EU.z-f[1])<4){D.preso=true;D.fim=true;fase('estrada');}},
  estrada(){abA=mix(2.6,0,ss(0,4,tf));}};
 D.anda=(dt,t)=>{T_+=dt;tf+=dt;FASES[D.fase](dt);ab+=(abA-ab)*Math.min(1,dt*(D.fase==='deitado'?3:8));
  if(D.fase==='solto'){D.sede=Math.min(1,D.sede+dt*.0012);D.fome=Math.min(1,D.fome+dt*.0008);const q=Math.hypot(EU.x-F.x,EU.z-F.z);D.frio=clamp(D.frio+dt*(D.fogo&&q<5?-.06*(1-q/6):K.piso(EU.x,EU.z)<-.1?.02:.0016),0,1);
   /* quem para, sem saber para onde ir, vê a luz da ruína crescer */const an=tec.KeyW||tec.KeyS||tec.KeyA||tec.KeyD||tec.ArrowUp;parado=an?0:parado+dt;D.lam+=((parado>7&&!D.fogo?2.6+Math.sin(T_*1.7)*.7:1)-D.lam)*Math.min(1,dt*.8);
   if((tx-=dt)<0){tx=9+Math.random()*8;if(D.frio>.5)eu('folego1',.22+.2*D.frio,1.05);else if(D.sede>.55)eu('tosse2',.18);}
   if(ig>0&&!D.fogo&&(ig-=dt)<=0)F.on=false;}
  if(ba>0){ba-=dt*.7;}if(enj>0){enj-=dt;if(enj<=0&&mal>.6)eu('tosse2',.4);}mal=Math.max(0,mal-dt*.012);
  if(D.fuga===null){const p=corvo.pousado.position;if(D.fase!=='deitado'&&Math.hypot(EU.x-p.x,EU.z-p.z)<6.5&&corvo.pousado.visible){D.fuga=t;em('asas1',[p.x,p.y,p.z],.5,6);em('corvo1',[p.x,p.y,p.z],.6,9);nota('corvo voa');}}
  /* o mais perto que está na frente dos olhos */foco=null;let m=1e9;if(!D.preso){const f=V(-Math.sin(EU.yaw)*Math.cos(EU.pit),Math.sin(EU.pit),-Math.cos(EU.yaw)*Math.cos(EU.pit)),o=V(EU.x,EU.oy+K.OLHO,EU.z);for(const c of coisas){if(!c.on())continue;const d=c.p.clone().sub(o),h=Math.hypot(d.x,d.z),l=d.length();if(h>c.r)continue;const k=d.dot(f)/l;if(k<.72)continue;const s=h+(1-k)*4;if(s<m){m=s;foco=c;}}}
  if(foco)fx.position.copy(foco.p);fx.material.opacity+=((foco?.13+.04*Math.sin(T_*2.4):0)-fx.material.opacity)*Math.min(1,dt*6);
  ml.forEach((o,k)=>o.visible=!D.preso&&k<D.lenha);mp.visible=!D.preso&&!!D.peixe;mao.position.y=-.30+Math.sin(EU.ph)*.008;
  fim.uniforms.ab.value=ab>1.9?2:ab;fim.uniforms.fr.value=D.preso&&D.fase!=='deitado'&&D.fase!=='sentado'?0:clamp((D.frio-.25)*.95+mal*.35+(D.sede>.8?.2:0),0,.95);};
 D.usa=usa;D.foco=()=>foco&&foco.p;D.coisas={LG,pf,pg};D.S=S_;return D;}
