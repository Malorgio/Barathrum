/* ---------- V8.16 — O AFOGAMENTO ----------
   Uma tomada só, do preto à superfície e da água ao píer: o mesmo corpo, a mesma
   câmera, o mesmo mundo. Quatro correntes, cada uma pede um gesto que o jogo vai
   usar depois. Errar custa ar e luz, nunca uma tela de morte. */
{
  const {mix,ss,clamp}=V8,hyp=Math.hypot,V=(x,y,z)=>new THREE.Vector3(x,y,z),C=h=>new THREE.Color(h),WY=LAGOA.y,AN=V8.ancora,R=Math.random,PI=Math.PI;
  const VISTA='barathrum-abertura-vista';
  /* f: '' fora · 'preto','presa','sobe' afogando · 'nado','margem','estrada' · 'fim' */
  const A=V8.abertura={f:'',on:false,t:0,et:0,e:0,ar:1,guarda:null,feito:{}};
  const reduz=()=>!!settings.reduceMotion,sub=()=>A.on&&A.f!=='';

  /* ================= O QUE APARECE ================= */
  const css=document.createElement('style');css.textContent=`
   #v8abP,#v8abV,#v8abL{position:fixed;inset:0;pointer-events:none;z-index:4;opacity:0}
   #v8abP{background:#000;z-index:30}#v8abV{inset:-30%;background:radial-gradient(ellipse at center,transparent 12%,rgba(1,5,7,.55) 30%,rgba(0,2,3,.97) 52%,#000 70%)}
   #v8abL{backdrop-filter:blur(9px);-webkit-backdrop-filter:blur(9px);background:rgba(150,180,190,.05)}
   #v8abK{position:fixed;left:50%;bottom:17%;transform:translateX(-50%);z-index:6;pointer-events:none;display:flex;align-items:center;gap:12px;font:400 calc(20px*var(--v8esc,1)) Alegreya,serif;color:#dfd8c8;text-shadow:0 1px 3px #000,0 0 14px #000;opacity:0;transition:opacity .5s}
   #v8abK kbd{font:500 calc(17px*var(--v8esc,1)) Alegreya Sans,sans-serif;min-width:30px;padding:5px 9px;text-align:center;color:#ded6c4;background:rgba(8,12,13,.78);border:1px solid #6f6a5c;transition:border-color .12s,color .12s,transform .12s}
   #v8abK.ja kbd{border-color:#f1e2bd;color:#fff6df;transform:scale(1.10)}#v8abK.erro kbd{border-color:#7d2226;transform:translateY(2px)}
   #v8abN{position:fixed;left:0;right:0;top:20%;z-index:6;pointer-events:none;text-align:center;opacity:0;transition:opacity 2.6s;font:400 clamp(30px,4.4vw,60px)/1.1 Cinzel,serif;color:#e9e2d2;text-shadow:0 2px 18px rgba(0,0,0,.85)}
   #v8abI{position:fixed;left:50%;bottom:7%;transform:translateX(-50%);z-index:31;pointer-events:none;font:400 16px Alegreya,serif;color:#8f8878;opacity:0;transition:opacity 1.2s}
   body[data-ab] #targetHud{opacity:0!important;visibility:hidden!important}body[data-ab] #v8ouve{z-index:32}body[data-ab="0"] #v8ouve{bottom:27%}
   body[data-ab="0"] #hx,body[data-ab="0"] #areaTitle,body[data-ab="0"] #loc,body[data-ab="0"] #prompt,body[data-ab="0"] #dialogue,body[data-ab="0"] #dark,body[data-ab="0"] #painV,body[data-ab="0"] #tip{opacity:0!important;visibility:hidden!important}
   body[data-ab="1"] #hx .hp,body[data-ab="1"] #hx .arm,body[data-ab="1"] #hx .cruz,body[data-ab="1"] #hx .prox,body[data-ab="1"] #hx .nome,body[data-ab="1"] #hx .alm,body[data-ab="1"] #areaTitle,body[data-ab="1"] #loc,body[data-ab="2"] #hx .alm,body[data-ab="2"] #areaTitle{opacity:0!important;visibility:hidden!important}`;document.head.appendChild(css);
  const el=id=>{const e=document.createElement('div');e.id=id;document.body.appendChild(e);return e;},preto=el('v8abP'),vin=el('v8abV'),lente=el('v8abL'),kb=el('v8abK'),nomeL=el('v8abN'),aviso=el('v8abI');kb.innerHTML='<kbd></kbd><span></span>';kb.setAttribute('role','status');nomeL.textContent='Lagoa da Revelação';
  const hud=n=>{if(n===null)delete document.body.dataset.ab;else document.body.dataset.ab=n;};

  /* ================= SOM: tudo gravação, abafado pela água ================= */
  let loop=null;const lig=(n,o={})=>{const ac=audioCtx;if(!ac||!realAudio.ready)return null;const L=Object.keys(realAudio.buffers).filter(k=>k===n||k.replace(/\d+$/,'')===n);if(!L.length)return null;const s=ac.createBufferSource();s.buffer=realAudio.buffers[o.q?n+o.q:L[R()*L.length|0]]||realAudio.buffers[L[0]];s.playbackRate.value=(o.rate||1)*(.96+R()*.08);const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=o.lp||16000;const g=ac.createGain();g.gain.value=(o.v??.5)*settings.volume;const p=ac.createStereoPanner?ac.createStereoPanner():null;s.connect(f);f.connect(g);if(p){p.pan.value=o.pan||0;g.connect(p);p.connect(ac.destination);}else g.connect(ac.destination);s.loop=!!o.loop;s.start();return{s,g,f};};
  const leg=(txt)=>V8.ouve&&V8.ouve(txt,player.pos.x+Math.sin(camYaw)*3,player.pos.z+Math.cos(camYaw)*3,0);
  let batT=0;const coracao=dt=>{batT-=dt;if(batT<=0){batT=mix(.62,1.25,A.ar);lig('coracao',{v:mix(.95,.55,A.ar),lp:900});}};

  /* ================= CORRENTES E FERROS ================= */
  const FE=V8.ferro,cor=FE.malha,J=()=>P.J||P.joints;
  /* pulsos e tornozelos: a algema corre pelo osso, então fica no antebraço e na canela, não na mão */
  const algL=FE.algema(.0405,.054,.0078,.90),algR=FE.algema(.0405,.054,.0078,.90),cinta=FE.algema(.222,.066,.0085,.80),algP=FE.algema(.0475,.058,.0085,1.06),algQ=FE.algema(.0475,.058,.0085,1.06);
  let posto=false;const poeFerros=()=>{if(posto)return;posto=true;const j=J();j.elbowL.add(algL);j.elbowR.add(algR);P.hips.add(cinta);cinta.position.y=.10;j.kneeL.add(algP);j.kneeR.add(algQ);algL.rotation.y=-.5;algR.rotation.y=.5;};
  const assenta=(a=0,b=0)=>{const j=J();algL.position.set(0,j.wristL.position.y+.050-a*.014,0);algR.position.set(0,j.wristR.position.y+.050-b*.014,0);algP.position.set(0,j.ankleL.position.y+.055,-.006);algQ.position.set(0,j.ankleR.position.y+.055,-.006);};
  const ferros=b=>{poeFerros();assenta();for(const g of[algL,algR,cinta,algP,algQ])g.visible=b;V8.ferros=b;};
  const pedraM=new THREE.Mesh(V8.boulder,V8.rockM);pedraM.scale.setScalar(.062);pedraM.visible=false;
  /* [junta, ponta no chão, comprimento, solto?, queda] */
  const K=[{g:algL,b:V(AN.x+1.45,AN.y+.70,AN.z-2.0),L:2.34},{g:algR,b:V(AN.x-1.35,AN.y+.62,AN.z-1.2),L:1.76},{g:cinta,b:V(AN.x+.05,AN.y+.42,AN.z-1.0),L:1.95},{g:algP,b:V(AN.x+.42,AN.y+.36,AN.z+.35),L:1.62}];
  const CORTE=[3,4,2,3];
  const _a=V(),_b=V(),_p=V(),_q=V(),_m=new THREE.Matrix4(),_qt=new THREE.Quaternion(),_rl=new THREE.Quaternion(),_s=V(1,1,1),UP=V(0,1,0);
  const pontaDe=(k,o)=>k.g.localToWorld(o.copy(k.g.userData.arg));
  const prende=()=>{for(const k of K){k.c=new FE.Corda(Math.round(k.L/FE.PASSO));k.toco=null;k.solta=false;k.ten=0;k.elo=null;}};
  /* que elo cai em cada palma: conta pelo caminho desde a algema */
  const elos=k=>{let n=0,a=_a;const o=[];for(const v of k.pega){n=Math.min(k.c.n-2,n+Math.max(1,Math.round(a.distanceTo(v)/FE.PASSO*1.04)));o.push([n,v]);a=v;}return o;};
  function correntes(dt){cor.visible=A.on;if(!cor.visible)return;if(!K[0].c)prende();const L=[];K.forEach((k,i)=>{pontaDe(k,_a);if(k.solta&&!k.toco){k.toco=k.c.corta(CORTE[i]);k.elo=null;}
      k.c.passo(dt,k.solta?null:_a,k.b,AN.y+.05,t+i*3,k.solta||!k.pega?null:elos(k));L.push(k.c);if(k.toco){k.toco.passo(dt,_a,null,AN.y+.05,t+i);L.push(k.toco);}
      if(!k.solta){const q=k.ten||0;if(q>.6&&!reduz()&&dt>0)for(let n=2;n<k.c.n-1;n++){k.c.p[n].x+=Math.sin(t*83+n)*.0012*q;k.c.p[n].y+=Math.sin(t*71+n*2)*.0012*q;}(k.elo=k.elo||V()).addVectors(k.c.p[CORTE[i]],k.c.p[CORTE[i]-1]).multiplyScalar(.5);}});FE.desenha(L);}
  /* brilho do elo que cede */
  const ponto=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,31);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.25,'rgba(255,255,255,.5)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64);return new THREE.CanvasTexture(c);})();
  const bri=new THREE.Sprite(new THREE.SpriteMaterial({map:ponto,color:0xffe2ae,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:0,fog:false}));bri.scale.setScalar(.34);bri.userData.keep=true;bri.visible=false;scene.add(bri);

  /* ================= A ÁGUA POR DENTRO ================= */
  const pt=(n,vs,fs,u,bl)=>{const g=new THREE.BufferGeometry(),p=new Float32Array(n*3),s=new Float32Array(n),r=V8.rnd(n);for(let i=0;i<n;i++){p[i*3]=r();p[i*3+1]=r();p[i*3+2]=r();s[i]=r();}g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('s',new THREE.BufferAttribute(s,1));const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:bl||THREE.NormalBlending,uniforms:u,vertexShader:vs,fragmentShader:fs});const o=new THREE.Points(g,m);o.frustumCulled=false;o.visible=false;o.userData.keep=true;o.renderOrder=5;scene.add(o);return o;};
  const cu={t:V8.uTime,cam:{value:V()},k:{value:1}},OUT='\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}';
  const lodo=pt(520,`attribute float s;uniform vec3 cam;uniform float t;varying float a;void main(){vec3 b=vec3(11.,7.,11.),o=position*b+vec3(sin(t*.13+s*30.)*.7,-t*.035*(.4+s)+sin(t*.2+s*50.)*.2,cos(t*.11+s*44.)*.7);vec3 w=mod(o-cam+b*.5,b)-b*.5+cam;vec4 m=viewMatrix*vec4(w,1.);float d=-m.z;a=smoothstep(5.4,2.,d)*smoothstep(.25,.9,d)*(.25+.75*s);gl_PointSize=clamp((.8+s*2.4)*9./max(d,.3),1.,15.);gl_Position=projectionMatrix*m;}`,`uniform float k;varying float a;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(.36,.50,.48)*k,a*.5*smoothstep(.5,.1,r));`+OUT,cu);
  /* bolhas e sangue: poucos, com vida própria */
  const NB=56,bo=pt(NB,`attribute float s;varying float a;void main(){vec4 m=viewMatrix*vec4(position,1.);a=step(.001,s);gl_PointSize=clamp(s*700./max(.2,-m.z),0.,60.);gl_Position=projectionMatrix*m;}`,`varying float a;void main(){vec2 p=gl_PointCoord-.5;float r=length(p);if(r>.5||a<.5)discard;float e=smoothstep(.34,.48,r)*.8+smoothstep(.14,.0,length(p-vec2(-.16,-.18)))*1.3;gl_FragColor=vec4(vec3(.62,.80,.82),e*.62+.05);`+OUT,{}),bv=Array.from({length:NB},()=>({l:0}));let bi=0;
  const bolha=(n,o,e=.12)=>{for(let i=0;i<n;i++){const b=bv[bi=(bi+1)%NB];b.x=o.x+(R()-.5)*e;b.y=o.y+(R()-.5)*e;b.z=o.z+(R()-.5)*e;b.r=.005+R()*R()*.020;b.l=6;b.v=.45+R()*.6;b.f=R()*9;}};
  const SG=Array.from({length:18},()=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:ponto,color:0x4c0a0b,transparent:true,depthWrite:false,opacity:0}));s.visible=false;s.userData.keep=true;s.l=0;s.v=V();scene.add(s);return s;});let si=0;
  const sangra=(n,o)=>{for(let i=0;i<n;i++){const s=SG[si=(si+1)%18];s.position.copy(o).add(_s.set((R()-.5)*.06,(R()-.5)*.05,(R()-.5)*.06));s.v.set((R()-.5)*.10,.05+R()*.07,(R()-.5)*.10);s.l=s.l0=4+R()*3;s.r=.05+R()*.05;s.visible=true;}};
  const gotas=dt=>{const p=bo.geometry.attributes.position,s=bo.geometry.attributes.s;bv.forEach((b,i)=>{if(b.l>0){b.l-=dt;b.y+=b.v*dt*(1+b.r*30);b.x+=Math.sin(t*7+b.f)*dt*.10;b.z+=Math.cos(t*6+b.f)*dt*.10;if(b.y>WY-.03)b.l=0;p.setXYZ(i,b.x,b.y,b.z);s.setX(i,b.l>0?b.r:0);}else s.setX(i,0);});p.needsUpdate=s.needsUpdate=true;
    for(const s of SG)if(s.l>0){s.l-=dt;const q=1-s.l/s.l0;s.position.addScaledVector(s.v,dt*(1-q*.6));s.scale.setScalar(s.r*(1+q*7));s.material.opacity=.62*Math.min(1,q*8)*(1-q);if(s.l<=0)s.visible=false;}};
  /* luz que desce */
  const ra=(()=>{const g=new THREE.BufferGeometry(),p=[],u=[],ix=[],r=V8.rnd(6);for(let i=0;i<9;i++){const a=r()*PI,x=-62+(r()-.5)*11,z=143+(r()-.5)*13,w=.7+r()*1.5,dx=Math.cos(a)*w,dz=Math.sin(a)*w,b=i*4,tx=(r()-.2)*2.4,tz=(r()-.3)*2.2;p.push(x-dx,WY,z-dz,x+dx,WY,z+dz,x+dx*1.7+tx,AN.y,z+dz*1.7+tz,x-dx*1.7+tx,AN.y,z-dz*1.7+tz);u.push(0,1,1,1,1,0,0,0);ix.push(b,b+1,b+2,b,b+2,b+3);}g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));g.setIndex(ix);const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,uniforms:cu,vertexShader:`varying vec2 u;varying vec3 w;varying float d;void main(){u=uv;w=position;vec4 m=viewMatrix*vec4(position,1.);d=-m.z;gl_Position=projectionMatrix*m;}`,fragmentShader:`varying vec2 u;varying vec3 w;varying float d;uniform float t,k;uniform vec3 cam;void main(){vec3 nn=normalize(cross(dFdx(w),dFdy(w)));float e=smoothstep(.10,.55,abs(dot(nn,normalize(w-cam))))*smoothstep(0.,.35,u.x)*smoothstep(1.,.65,u.x),f=.55+.45*sin(w.x*1.7+w.z*1.1+t*.33)*sin(u.x*9.+t*.21+w.z);gl_FragColor=vec4(vec3(.16,.30,.32)*k*e*f*pow(u.y,1.25)*smoothstep(1.,.86,u.y)*(1.-smoothstep(-6.4,-3.4,cam.y)*.85)*smoothstep(.4,2.6,d)*exp(-d*.07),1.);`+OUT});const o=new THREE.Mesh(g,m);o.visible=false;o.userData.keep=true;o.renderOrder=4;scene.add(o);return o;})();
  const uc=C(0),uf=C(0x071c21),us=C(0x2c5054);
  /* onde o olho ficou no quadro anterior: no meio do quadro a câmera antiga ainda mexe */const olhoC=V(0,50,0),_ts=V8.tickShadow;V8.tickShadow=()=>{_ts();olhoC.copy(camera.position);};
  const _us=updateSky;updateSky=function(dt){_us(dt);const s=player.zone==='vila'&&olhoC.y<WY-.02&&olhoC.x<-30&&lagoaRaio(olhoC.x,olhoC.z)<LAGOA.r+1;V8.submerso=s;if(s!==!!A.semCeu){A.semCeu=s;if(skyGroup.userData.dome)skyGroup.userData.dome.visible=!s;}/* do fundo não se vê céu, só água */lodo.visible=ra.visible=s;bo.visible=A.on;V8.grass.visible=V8.grass.visible&&!s;V8.range.visible=V8.range.visible&&!s;
    if(!s)return;const q=ss(-8.5,0,olhoC.y-WY),fade=A.luz??1;uc.copy(uf).lerp(us,q*.42).multiplyScalar(mix(.35,1,fade));scene.fog.color.copy(uc);scene.background.copy(uc);scene.fog.density=mix(.112,.085,q);for(let i=0;i<6;i++)THREE.ShaderLib.standard.uniforms['uB'+i].value.w=0;const N=THREE.ShaderLib.standard.uniforms;N.uNa.value.x=0;N.uNb.value.w=0;N.uNs.value.x=N.uNs.value.y=N.uNs.value.z=0;
    hemi.color.setHex(0x86b6ba);hemi.groundColor.setHex(0x0a1618);hemi.intensity=mix(2.2,3.0,q)*fade;celestialLight.color.setHex(0x9cc4c6);celestialLight.intensity=mix(1.7,2.3,q)*fade;renderer.toneMappingExposure=1.35;cu.cam.value.copy(olhoC);cu.k.value=fade*mix(.9,1.6,q);V8.lagoaU.nev.value.copy(uc).multiplyScalar(1.35).convertLinearToSRGB();/* a névoa da lâmina entra depois do tom */V8.lagoaU.dens.value=scene.fog.density;V8.calaT=Math.max(V8.calaT,.2);};

  /* ================= O CORPO ================= */
  /* direita da tela é o braço de x negativo */
  const mo=new FE.Molas(),gira=(k,o,x,y,z,dt,w=8,q=.62)=>o.rotation.set(mo.um(k+'x',x,dt,w,q),mo.um(k+'y',y,dt,w,q),mo.um(k+'z',z,dt,w,q));
  let puxa=0,golpe=0,torce=0,bra=0,tranco=0,conv=0;const mL=V(),mR=V(),pL=V(),pR=V(),_n=V(),_w=V(),rL=[0,0,0],rR=[0,0,0];
  const noTronco=(p,o)=>P.torso.worldToLocal(o.copy(p));
  /* a mão agarra a corrente no elo n: o pulso fica uma palma atrás */
  const agarra=(k,n,o,dy=.055,dz=-.05)=>{if(k.solta||!k.c||!k.c.pos)return false;noTronco(k.c.p[Math.min(n,k.c.n)],_n);o.set(_n.x,_n.y+dy,_n.z+dz);return true;};
  /* o ferro manda: o pulso preso nunca passa do comprimento da corrente */
  const trava=(k,o)=>{if(k.solta||!k.c)return 0;P.torso.localToWorld(_w.copy(o));const L=k.c.n*FE.PASSO-.05,d=_w.distanceTo(k.b);if(d<=L)return 0;_w.sub(k.b).multiplyScalar(L/d).add(k.b);noTronco(_w,o);return Math.min(1,(d-L)*9);};
  /* a palma, no mundo: é por ela que a corrente passa quando a mão fecha */
  const palma=(w,o)=>w.localToWorld(o.set(w===J().wristL?.018:-.018,-.088,.004)),q0=V(),q1=V(),q2=V();
  function pose(dt){for(const k of K)k.pega=null;const j=J(),e=A.f==='presa'?A.e:A.f==='sobe'?9:-1,T=t,lento=reduz()?0:1,fo=mix(.62,1,ss(.05,.55,A.ar)),u=puxa,u2=u*u,tr=(Math.sin(T*47)+Math.sin(T*31+1))*.0042*u2*lento,on=Math.sin(T*.9),on2=Math.sin(T*1.23+1),pre=e>=0&&e<4&&!A.prox&&pausaT<=0?Math.sin(clamp(cic/.17,0,1)*PI):0;conv=Math.max(0,conv-dt*1.5);const cv=conv*conv*Math.sin(T*19)*lento;
    let w=8.5,q=.56,wa=[.04,0,0],to=[.08+on*.03,0,on2*.03],hi=[.04+on*.02,0,on2*.04],lL=[-.34+on*.08,0,-.10],kL=.66+on2*.10,lR=[-.18+on2*.09,0,.12],kR=.50+on*.10,aL=.5,aR=.5;rL[0]=rR[0]=-.15;rL[1]=rR[1]=0;rL[2]=rR[2]=0;pL.set(-.55,-1,-.25);pR.set(.55,-1,-.25);let dedoL=.5,dedoR=.5;
    if(e===0){/* as duas mãos na corrente: junta, planta o corpo e puxa para o peito */
      mL.set(-.165+on*.008,.345-u*.03+on2*.010,.490+pre*.050-u*.15-tranco*.05);if(K[0].solta)mR.set(.15+on*.02,.28+on2*.02,.48);else{mR.set(.035+on*.006,.285-u*.02,.545+pre*.045-u*.17-tranco*.05);K[0].pega=[q0];}
      wa=[.10*pre-.10*u,-.06*u,0];to=[.12+pre*.10-u*.24,-.10-u*.26,u*.05];hi=[.04-u*.10,-u*.12,0];lL=[-.55-u*.30,0,-.12];kL=.95-u*.25;lR=[-.30-u*.38,0,.14];kR=.80-u*.30;dedoL=mix(.75,1,u);dedoR=K[0].solta?.35:1;rL[0]=-.10+u*.35;rR[0]=-.05+u*.20;w=9+u*3;}
    else if(e===1){/* a direita estica o ferro; a esquerda bate com a pedra */
      mR.set(.10,.315+on*.008,.55+pre*.03-u*.13);const g=golpe>.62?1:golpe>0?golpe*.45:0;mL.set(mix(-.19,.03,g),mix(.40+u*.17+on2*.01,.40,g),mix(.50-u*.10,.50,g));w=golpe>.62?24:9;q=golpe>.62?.8:.5;
      wa=[.05,u*.08,0];to=[.10-u*.10+g*.16,.12+u*.26-g*.42,-u*.05];hi=[.04,u*.10,0];lR=[-.40-u*.30,0,.12];kR=.85-u*.2;dedoL=1;dedoR=mix(.25,.9,u);rL[0]=-.55+g*.75;rR[0]=-.10+u*.35;rR[1]=-.35;}
    else if(e===2){/* o peso na cintura: agarra junto ao ventre e empurra com o corpo todo */
      const a=!K[2].solta;if(a){mL.set(-.085+on*.006,.115+pre*.05-u*.10,.40+u*.07);mR.set(.075,.030+pre*.05-u*.10,.47+u*.08);K[2].pega=[q1,q0];}else{mL.set(-.20+on*.03,.18+on2*.03,.46);mR.set(.20+on2*.03,.20+on*.03,.46);}
      wa=[.26+pre*.10-u*.34,0,0];to=[.26+pre*.08-u*.20,0,on*.03];hi=[.05+u*.16,0,0];lL=[-.55-u*.35,0,-.16];kL=1.0+u*.25;lR=[-.45-u*.42,0,.18];kR=.9+u*.3;dedoL=dedoR=a?1:.3;rL[0]=rR[0]=.1;}
    else if(e===3){/* dobra o corpo, segura a perna e torce o pé para fora do ferro */
      wa=[.34+u*.08,torce*.30,0];to=[.46+pre*.06-u*.06,torce*.40,0];hi=[.10,torce*.22,0];lL=[-1.86-pre*.06+u*.08,torce*.34,.20];kL=1.02-u*.22;aL=.15+torce*.35;lR=[-.35-torce*.35,0,.18];kR=.75+torce*.4;
      if(K[3].solta){mL.set(-.24+on*.03,.26,.48);mR.set(.24,.28+on2*.03,.48);lL=[-.5,0,-.1];kL=.7;wa=[.2,0,0];to=[.15,0,0];}dedoL=dedoR=K[3].solta?.25:.85;rL[0]=rR[0]=.15;w=10;}
    else if(e===9){/* braçada larga: junta no peito, fura para a luz, abre e empurra a água para baixo */
      const b=bra,cq=ss(.0,.16,b),va=ss(.20,.68,b),vo=ss(.72,1,b),x=mix(mix(.085,.12,cq),.48,va),y=mix(mix(.62,.78,cq),.50,va),z=mix(mix(.36,.27,cq),.36,va);const X=mix(x,.15,vo),Y=mix(y,.62,vo),Z=mix(z,.36,vo),fr=1-.5*ss(1.2,2.6,A.tt-ult)*(1-fo);
      mL.set(-X+on*.012,Y*fr+on2*.012,Z);mR.set(X+on2*.010,Y*fr+on*.012,Z);rL[1]=va*(1-vo)*1.05;rR[1]=-rL[1];rL[0]=rR[0]=mix(-.25,.25,va)*(1-vo);const c=Math.sin(b*PI*2);to=[-.10+va*.16-vo*.10,0,on*.04];wa=[-.05+va*.06,0,0];hi=[.02,on*.04,on2*.05];lL=[-.55*(1-va)-.05,0,-.10-.22*va*(1-vo)];kL=1.15*(1-va)+.12;lR=[-.48*(1-va)-.05,0,.12+.22*va*(1-vo)];kR=1.05*(1-va)+.14;aL=aR=mix(.1,.85,va);dedoL=dedoR=.06;w=11;q=.7;pL.set(-1,-.45,-.35);pR.set(1,-.45,-.35);}
    else{/* sem força: o corpo cede e a água levanta os braços */mL.set(-.23+on*.035,.36+on2*.045,.50);mR.set(.24+on2*.035,.39+on*.045,.48);rL[0]=.45+on*.12;rR[0]=.40+on2*.12;dedoL=dedoR=.30;to=[.14+on*.04,on2*.05,on*.05];w=3.2;q=.8;pL.set(-1,-.35,-.2);pR.set(1,-.35,-.2);}
    /* cansaço e engasgo: o fôlego que falta encurta o gesto; a água na garganta fecha o corpo */
    if(e!==9){mL.y-=(1-fo)*.05;mR.y-=(1-fo)*.05;}if(conv>0){const k=conv*.5;mL.lerp(_n.set(-.08,.32,.40),k);mR.lerp(_n.set(.08,.34,.40),k);to[0]+=conv*.22+cv*.05;wa[0]+=conv*.10;dedoL=mix(dedoL,1,k);dedoR=mix(dedoR,1,k);}
    gira('hi',P.hips,...hi,dt,6);gira('wa',P.waist,...wa,dt,7);gira('to',P.torso,...to,dt,7.5);gira('lL',P.legL,...lL,dt,e===9?10:6);gira('kL',j.kneeL,kL,0,0,dt,e===9?10:6);gira('lR',P.legR,...lR,dt,e===9?10:5.4);gira('kR',j.kneeR,kR,0,0,dt,e===9?10:5.4);gira('pL',j.ankleL,aL,0,e===3?torce*.35:0,dt,7);gira('pR',j.ankleR,aR,0,0,dt,7);P.g.updateMatrixWorld(true);
    /* só agora a perna está dobrada: antes disso ela ainda é a de quem está de pé */
    if(e===3&&!K[3].solta){noTronco(j.kneeL.localToWorld(_w.set(0,-.17,0)),_n);const k=1-Math.min(1,conv)*.5;mL.set(mix(-.08,_n.x-.085,k),mix(.32,_n.y+.045,k),mix(.40,_n.z-.03,k));mR.set(mix(.08,_n.x+.085,k),mix(.34,_n.y+.05-torce*.03,k),mix(.40,_n.z+.05,k));}
    mo.v3('mL',mL,dt,w,q);mo.v3('mR',mR,dt,e===1?10:w,e===1?.55:q);mL.y+=tr;mR.x+=tr*.8;const fL=trava(K[0],mL),fR=trava(K[1],mR);assenta(Math.max(fL,A.e===0?u:0),Math.max(fR,A.e===1?u:0));
    FE.braco(P.armL,j.elbowL,j.wristL,mL,pL);FE.braco(P.armR,j.elbowR,j.wristR,mR,pR);gira('rL',j.wristL,...rL,dt,10,.6);gira('rR',j.wristR,...rR,dt,10,.6);V8.maos=[dedoL,dedoR];j.wristL.updateWorldMatrix(true,false);j.wristR.updateWorldMatrix(true,false);palma(j.wristR,q0);palma(j.wristL,q1);
    P.sword.visible=false;P.shield.visible=false;P.cape.visible=false;quiver.visible=backBow.visible=beltTorch.visible=handFlame.visible=false;pedraM.visible=e===1;if(!pedraM.parent){j.wristL.add(pedraM);pedraM.position.set(.012,-.098,.012);}}

  /* ================= O TEMPO DA TECLA ================= */
  const ET=[{id:'interagir',w:'puxar',n:2,k:0,p:.34},{id:'atacar',w:'golpear',n:2,k:1,p:.30},{id:'bloquear',w:'firmar',n:2,k:2,p:.86},{id:'rolar',w:'girar',n:3,k:3,p:.98}];
  let cic=0,jan=false,janT=0,segT=0,acertos=0,voltas=0,pausaT=0,seg=false,olho=[0,0],baseP=-.15,basY=0,alt=0,vy=0,neg=0,ult=0,sacode=0,quieto=0,passo=0;
  const mostra=(id,w)=>{const c=kb.children;kb.dataset.id=id;c[0].textContent=touchUI()?'toque':V8.tecla(id);c[1].textContent=w;kb.style.opacity=1;},some=()=>{kb.style.opacity=0;kb.className='';};
  const folga=()=>V8.cmd.folga||1;
  function perde(){conv=1;mo.bate('mL',(R()-.5)*1.6,.7,-1.1);mo.bate('mR',(R()-.5)*1.6,.6,-1.1);A.ar=Math.max(.06,A.ar-.04);sacode=.5;kb.className='erro';setTimeout(()=>kb.classList.remove('erro'),220);lig('gargarejo',{v:.9,lp:1500});bolha(9,camera.position.clone().addScaledVector(_q.set(Math.sin(camYaw),-.35,Math.cos(camYaw)),.35));cic=Math.max(0,cic-.08);}
  function acerta(){const E=ET[A.e],k=K[E.k];acertos++;jan=false;sacode=.9;tranco=1;passo=0;pausaT=.55;if(A.e!==1){mo.bate('mL',-.2,.3,-1.5);mo.bate('mR',.2,.3,-1.3);}pontaDe(k,_a);bolha(7,_a,.2);lig('corrente',{v:.95,lp:2100,pan:E.k===0?.4:E.k===1?-.4:0});kb.classList.remove('ja');
    if(A.e===1){golpe=1;lig('metal',{v:.55,lp:1700,rate:1.3});sangra(5,J().wristR.getWorldPosition(_b));mo.bate('mR',.2,-.9,.5);}if(A.e===3){torce=1.2*(acertos%2?1:-1);}
    if(acertos>=E.n){k.solta=true;k.ten=0;some();pausaT=A.e===2?2.3:1.7;lig('correnteSolta',{v:1,lp:2600});leg(['o elo da mão cede','o outro pulso solta','o peso cai da cintura','silêncio'][A.e]);bolha(14,_a,.3);if(A.e===1)sangra(9,J().wristR.getWorldPosition(_b));if(A.e===2){alt=.0;A.sobeu=1;setTimeout(()=>{if(A.on&&!V8.pausa){sacode=1.1;lig('correnteTensa',{v:1,lp:1800});leg('a corrente do pé segura');}},950);}if(A.e===3){quieto=2.0;}A.prox=1;}
    cic=0;voltas=0;}
  V8.cenaTecla=function(id,b){if(!A.on||V8.pausa)return;if(id==='toque')id=A.f==='presa'?ET[A.e].id:'pular';
    if(A.f==='presa'){const E=ET[A.e];if(dirRola(id)&&E.id==='rolar')return;if(id!==E.id)return;if(!b){seg=false;segT=0;return;}if(seg)return;seg=true;if(A.prox||pausaT>0||A.et<.7)return;if(V8.cmd.segura.tempo)return;if(jan)acerta();else if(cic<.16||voltas<1&&acertos===0&&A.e===0)return;else perde();return;}
    if(A.f==='sobe'&&id==='pular'){if(b){seg=true;braca();}else seg=false;}};
  A.info=()=>({jan,acertos,cic,voltas,pausaT,neg,vy,alt,quieto,ferros:K});
  const dirRola=id=>['frente','tras','esquerda','direita'].includes(id);
  function braca(){const g=A.tt-ult;if(quieto>0||neg>0&&neg<1)return;ult=A.tt;const e=clamp(ss(.10,.42,g)*mix(1,.62,ss(1.0,2.2,g)),.22,1);vy+=mix(.34,.98,e)*(A.ar<.2?.9:1);bra=0;A.bt=1;if(e>.5){lig('nado',{v:.75,lp:1900,pan:(A.bl=-(A.bl||1))*.25});}bolha(4,camera.position.clone().addScaledVector(_q.set(Math.sin(camYaw),-.6,Math.cos(camYaw)),.4));}
  addEventListener('pointerdown',e=>{if(A.on&&e.pointerType==='touch')V8.cenaTecla('toque',true);},true);addEventListener('pointerup',e=>{if(A.on&&e.pointerType==='touch')V8.cenaTecla('toque',false);},true);

  /* ================= O ROTEIRO ================= */
  A.comeca=function(){prende();mo.zera();conv=0;A.vista=(()=>{try{return localStorage.getItem(VISTA)==='1';}catch(e){return false;}})();
    Object.assign(A,{f:'preto',on:true,t:0,tt:0,et:0,e:0,ar:1,prox:0,sobeu:0,luz:0,feito:{},ora:3.3,bt:0});Object.assign(player,{zone:'vila',yaw:PI,wet:100,swimming:true});player.pos.set(AN.x,0,AN.z);player.vel.set(0,0,0);camYaw=PI;camPitch=-.15;alt=0;vy=0;neg=0;olho=[0,0];baseP=-.15;V8.fp=1;V8.fpOn=true;preto.style.transition='none';preto.style.opacity=1;hud(0);setDayHour(3.3);ceu();V8.cena=V8.cenaTecla;ferros(true);guardaTudo();V8.tabuaNome&&V8.tabuaNome(player.appearance&&player.appearance.name);
    aviso.textContent=A.vista?V8.tecla('pausa')+' — acordar no píer':'';aviso.style.opacity=0;V8.fila&&V8.fila.limpa&&V8.fila.limpa();};
  const ceu=()=>{const w=WEATHERS.find(w=>w.kind==='limpo');if(weather.kind!=='limpo'){setWeather(w,true);for(const k of['dark','cold','wind','fog','rainAmt','snow','storm','clear'])weather.cur[k]=weather[k]||0;}weather.timer=90;};
  /* o que era seu fica na trouxa até você achar */
  function guardaTudo(){A.guarda={w:[...ownedWeapons],a:[...ownedArmors],wq:player.weapon,aq:player.armor,n:{}};for(const k of['food','water','bandage','herb','arrows','bolts','stones','coins','torch']){A.guarda.n[k]=player[k];player[k]=0;}ownedWeapons.clear();ownedArmors.clear();ownedWeapons.add('pedraMao');ownedArmors.add('trapos');durability.pedraMao=weaponMaxDur('pedraMao');player.weapon='pedraMao';player.torchOn=false;buildWeaponVisual('pedraMao');equipArmor('trapos');}
  function devolve(){const g=A.guarda;if(!g)return;A.guarda=null;for(const w of g.w)if(WEAPONS[w]){ownedWeapons.add(w);durability[w]??=weaponMaxDur(w);}for(const a of g.a)if(ARMORS[a])ownedArmors.add(a);for(const k in g.n)if(k!=='torch')player[k]+=g.n[k];if(WEAPONS[g.wq])equipWeapon(g.wq);}
  function proxima(f){A.f=f;A.et=0;cic=0;voltas=0;acertos=0;A.prox=0;jan=false;seg=false;segT=0;}

  function roteiro(dt){A.tt+=dt;A.et+=dt;const T=A.et;sacode=Math.max(0,sacode-dt*1.7);tranco=Math.max(0,tranco-dt*2.2);golpe=Math.max(0,golpe-dt*2.4);torce*=Math.exp(-dt*1.9);quieto=Math.max(0,quieto-dt);gotas(dt);ceu();dayCycle.hour=A.ora;player.hp=Math.max(player.hp,player.maxHp);player.st=player.maxSt;
    if(!loop&&realAudio.ready&&audioCtx){loop=lig('submerso',{v:0,lp:1300,loop:true});}
    if(loop)loop.g.gain.setTargetAtTime((quieto>0?.03:A.f==='preto'?.34*ss(0,3,T):.5)*settings.volume,audioCtx.currentTime,quieto>0?.10:.5);
    if(A.f==='preto'){/* primeiro o ouvido */if(!realAudio.ready&&T<5&&!A.ok){A.et=Math.min(A.et,.05);A.esp=(A.esp||0)+dt;if(A.esp<5)return;}A.ok=1;
      if(T>1.0)coracao(dt);if(T>1.7&&!A.c1){A.c1=1;lig('ferroFundo',{v:.42,lp:900,pan:-.5,q:2});leg('correntes, abafadas');}if(T>3.4&&!A.c2){A.c2=1;lig('gargarejo',{v:.55,lp:1100});leg('um corpo tenta respirar');}if(T>4.6&&!A.c3){A.c3=1;lig('ferroFundo',{v:.5,lp:1200,pan:.4,q:1});}
      if(A.vista&&T>1.4)aviso.style.opacity=T<6?.9:0;
      const q=ss(4.8,9.4,T);preto.style.opacity=(1-q).toFixed(3);A.luz=ss(5,10.5,T);if(T>7.2&&!A.c4){A.c4=1;bolha(16,camera.position.clone().addScaledVector(_q.set(0,-.25,-1),.5),.2);lig('bolhas',{v:.6,lp:2200});}if(T>10.4){proxima('presa');A.e=0;aviso.style.opacity=0;A.c1=A.c2=A.c3=A.c4=0;}}
    else{coracao(dt);A.ar=Math.max(.06,A.ar-dt*(A.f==='presa'?.0068:.011));if(R()<dt*.55)bolha(2,camera.position.clone().addScaledVector(_q.set(Math.sin(camYaw),-.3,Math.cos(camYaw)),.4),.1);if(R()<dt*.05)lig('ferroFundo',{v:.3,lp:900,pan:R()*2-1});}
    if(A.f==='presa'){const E=ET[A.e],k=K[E.k];baseP+=(E.p-baseP)*Math.min(1,dt*1.5);pausaT=Math.max(0,pausaT-dt);puxa+=((pausaT>0?tranco:0)-puxa)*Math.min(1,dt*7);
      if(A.prox){if(pausaT<=0){if(A.e===3){proxima('sobe');some();}else{const e=A.e+1;proxima('presa');A.e=e;}}}
      else if(pausaT<=0&&T>.7){/* esforço → o elo cede → alívio */const dur=2.35;cic+=dt/dur;const W=clamp(.26*folga()*(1+Math.min(voltas,4)*.16),.2,.62),a=.50,b=Math.min(.985,a+W);const ten=ss(.04,a,cic)*(1-ss(b,1,cic));puxa=mix(puxa,ten,Math.min(1,dt*10));k.ten=ten;if(A.e===3)torce=mix(torce,Math.sin(cic*6.28)*.5,Math.min(1,dt*4));
        if(cic>.16&&passo<1){passo=1;lig('correnteTensa',{v:.62,lp:1500,pan:E.k===0?.4:E.k===1?-.4:0});if(voltas<1&&acertos===0)mostra(E.id,E.w);}
        const era=jan;jan=cic>=a&&cic<b;if(jan&&!era){kb.classList.add('ja');lig('corrente',{v:.4,lp:3600,rate:1.7});}if(!jan&&era)kb.classList.remove('ja');
        /* quem segura também vence, mais tarde e com menos fôlego */if(seg&&jan){segT+=dt;if(segT>(V8.cmd.segura.tempo?.12:.34)){segT=0;if(!V8.cmd.segura.tempo)A.ar=Math.max(.06,A.ar-.02);acerta();}}else segT=0;
        if(cic>=1){cic=0;passo=0;voltas++;A.ar=Math.max(.06,A.ar-.02);if(voltas>0)mostra(E.id,E.w);}}
      if(k.elo&&!k.solta){bri.visible=true;bri.position.copy(k.elo);bri.material.opacity+=((jan?.95:0)-bri.material.opacity)*Math.min(1,dt*16);}else bri.material.opacity*=.8;
      if(A.e===1&&R()<dt*(1.2+puxa*3))sangra(1,J().wristR.getWorldPosition(_b));
      const alvo=A.sobeu?.55:.0;alt+=(alvo-alt)*Math.min(1,dt*(A.sobeu?1.1:.6));}
    if(A.f==='sobe'){bri.visible=false;baseP+=(-.92-baseP)*Math.min(1,dt*.9);bra=Math.min(1,bra+dt*1.9);const topo=WY-1.86-AN.y;
      if(T>2.1&&!A.m1){A.m1=1;mostra('pular','nadar');if(loop)lig('bolhas',{v:.5,lp:2200});}if(V8.cmd.segura.tempo&&seg&&A.tt-ult>.62)braca();
      vy-=vy*dt*1.25;vy-=dt*.10;if(quieto>0)vy=Math.max(vy,.05);alt=Math.max(.5,alt+vy*dt);
      if(!neg&&alt>topo-.30){neg=.001;vy=0;lig('splash',{v:.25,lp:900});lig('gargarejo',{v:1,lp:1800});leg('quase — e a água puxa de volta');some();}
      if(neg>0&&neg<1){neg+=dt/1.5;const q=neg;alt+=dt*(q<.22?.75:-1.35*ss(.22,.6,q));sacode=Math.max(sacode,.5);A.ar=Math.min(A.ar,.22);if(neg>=1){neg=1;vy=0;mostra('pular','nadar');}}
      A.luz=mix(.75,1.15,ss(0,topo,alt));if(alt>=topo-.02&&neg>=1){emerge();}}
    /* visão fecha com o ar */const f=1-A.ar,pul=.5+.5*Math.sin(t*5);vin.style.opacity=clamp(.25+f*.78+(f>.6?pul*.06:0),0,1).toFixed(3);vin.style.transform='scale('+mix(1.45,.86,ss(0,1,f)).toFixed(3)+')';}

  /* ---- a cabeça rompe a água: nada muda de lugar ---- */
  function emerge(){A.f='nado';A.on=false;V8.maos=null;A.et=0;A.volta=1;A.y0=AN.y+alt;V8.cena=null;some();bri.visible=false;cor.visible=false;pedraM.visible=false;try{localStorage.setItem(VISTA,'1');}catch(e){}V8.agita(player.pos.x,player.pos.z,1);if(loop){loop.g.gain.setTargetAtTime(0,audioCtx.currentTime,.12);const l=loop;loop=null;setTimeout(()=>{try{l.s.stop();}catch(e){}},1500);}
    lig('splash',{v:.8});setTimeout(()=>lig('golfada',{v:1}),120);setTimeout(()=>{lig('tosse',{v:.8,q:1});leg('tosse, ar, água');},1500);setTimeout(()=>lig('tosse',{v:.55,q:2}),3600);lente.style.opacity=1;hud(0);player.cold=46;player.wet=100;player.st=player.maxSt*.45;camShake=.5;saveGame();setTimeout(()=>{if(A.f==='nado')V8.som('bell',0,-42,{v:1.6,ref:60,max:400,prio:3,rate:.94,legenda:'um sino, muito longe'});},8200);objetivo();}
  function acorda(){/* pular: só depois de vista uma vez, e só pelo menu */if(!A.on)return;A.on=false;V8.maos=null;V8.cena=null;some();aviso.style.opacity=0;cor.visible=false;bri.visible=false;pedraM.visible=false;if(loop){try{loop.s.stop();}catch(e){}loop=null;}A.f='margem';A.et=0;player.pos.set(V8.lareira[0]-.2,0,V8.lareira[1]+1.5);player.yaw=camYaw=PI;camPitch=.12;V8.fpOn=false;V8.fp=0;vin.style.opacity=0;player.cold=52;player.wet=90;hud(1);preto.style.transition='opacity 2.4s';preto.style.opacity=0;saveGame();objetivo();}
  V8.pausaMais=op=>{if(A.on&&A.vista)op('Acordar no píer',()=>{V8.abrePausa(false);acorda();});};

  /* ================= PALAVRAS DO VALE ================= */
  const obj=()=>A.f==='nado'?'Alcançar a luz.':A.f==='margem'?(player.wet>25?'Secar-se.':A.guarda?'Olhar o que deixaram aqui.':'Seguir a estrada.'):A.f==='estrada'?'Seguir a estrada.':null;
  const _qt2=questText;questText=function(){return obj()||_qt2();};const objetivo=()=>{const e=document.getElementById('questTxt'),s=questText();if(e&&e.textContent!==s)e.textContent=s;};const _pe=V8.pendente;V8.pendente=()=>obj()?[obj()]:_pe();

  /* ================= SUBIR NO PÍER, FEIO E CANSADO ================= */
  const sob={t:0};V8.sobePier=()=>{if(sob.t>0)return;sob.t=.001;sob.x=player.pos.x;sob.z=player.pos.z;const z=clamp(player.pos.z,LAGOA.pz0+3,LAGOA.pz1-.6),s=player.pos.x>=LAGOA.px?1:-1,ponta=player.pos.z>LAGOA.pz1;sob.tx=ponta?clamp(player.pos.x,LAGOA.px-.7,LAGOA.px+.7):LAGOA.px+s*.75;sob.tz=ponta?LAGOA.pz1-.8:z;sob.a=Math.atan2(sob.tx-sob.x,sob.tz-sob.z);player.vel.set(0,0,0);lig('tabua',{v:.6});lig('splash',{v:.3,q:2});};
  const subindo=()=>sob.t>0;
  addInteract('vila',LAGOA.px,LAGOA.pz1-6,9,'Subir no píer',()=>V8.sobePier(),{cond:()=>player.swimming&&sob.t<=0&&noPier(player.pos.x,player.pos.z,2.3)});
  const _md=moveDir;moveDir=function(){return A.on||subindo()?{x:0,z:0,mag:0}:_md();};
  const _ta=tryAttack;tryAttack=function(...a){if(A.on||subindo()||player.swimming)return;_ta(...a);};

  /* ================= O QUE FICOU JUNTO DO FOGO ================= */
  const ob=V8.lagoaObj,on=V8.lagoaOnde,usa=(x,z,r,l,f,o)=>addInteract('vila',x,z,r,l,f,o);
  usa(V8.lareira[0],V8.lareira[1],2.6,'Secar-se no lume',()=>{lig('torce',{v:.4});V8.faz('secando a roupa e as mãos',3.2,()=>{player.wet=0;player.cold=Math.min(player.cold,14);A.feito.seco=1;flashPrompt('O frio sai devagar, dedo por dedo.');objetivo();saveGame();});},{cond:()=>player.wet>15});
  usa(on.roupa[0],on.roupa[1]+.3,1.9,'Vestir a roupa seca',()=>{ferros(false);lig('corrente',{v:.5});gainArmor('acolchoada');equipArmor('acolchoada');player.wet=Math.min(player.wet,20);player.cold=Math.max(0,player.cold-16);flashPrompt('Serve. Serve bem demais.');if(A.f==='margem')hud(2);},{once:true,mesh:ob.roupa});
  usa(V8.lareira[0]+.5,V8.lareira[1]+.4,1.9,'Comer do caldo',()=>{V8.faz('comendo, com as duas mãos na panela',2.6,()=>{player.hunger=Math.min(100,player.hunger+34);player.thirst=Math.min(100,player.thirst+38);player.food+=1;player.water+=1;A.feito.caldo=1;player.cold=Math.max(0,player.cold-12);flashPrompt('Ainda quente. Alguém saiu há pouco.');});},{cond:()=>!A.feito.caldo&&player.wet<=15});
  usa(on.trouxa[0],on.trouxa[1],1.8,'Desatar a trouxa',()=>{devolve();loreFound.add('lagoa');lig('torce',{v:.2,rate:1.3});flashPrompt('O nó é seu. Ninguém mais dá esse nó.');if(A.f==='margem')hud(2);objetivo();saveGame();},{once:true,mesh:ob.trouxa});
  usa(on.tocha[0],on.tocha[1],1.6,'Pegar a tocha',()=>{player.torch=Math.max(player.torch,180);flashPrompt('Tocha na mão. '+V8.tecla('tocha')+' acende.');if(A.f==='margem')hud(2);},{once:true,mesh:ob.tocha});
  usa(LAGOA.px+.8,118.1,1.3,'Ler a tábua riscada',()=>flashPrompt('Riscaram o nome com força. Ainda dá para ler: é o seu.'));
  usa(V8.alminha[0],V8.alminha[1],2.3,'Ler os nomes da pedra',()=>{const n=!loreFound.has('alminha');loreFound.add('alminha');flashPrompt(n?'Nomes riscados, e um pano limpo dobrado por baixo da vela.':'Os nomes continuam lá.');if(n)player.bandage++;});

  /* ================= A ESTRADA ENSINA ================= */
  const uma=(k,q)=>q&&!A.feito[k]&&(A.feito[k]=1);let olhaT=0,bT=0;
  V8.abrigo=(x,z)=>(A.f==='nado'||A.f==='margem'||A.f==='estrada')&&hyp(x-player.pos.x,z-player.pos.z)<.01;
  const ativa=()=>A.f==='nado'||A.f==='margem'||A.f==='estrada';
  function chegou(){A.f='fim';hud(null);ferros(false);if(A.guarda)devolve();olhaT=16;knownPlaces.add('fogueira');knownPlaces.add('lagoa');objetivo();document.getElementById('questTxt').textContent=questText();saveGame();}
  const _tp=V8.tickPoderes;V8.tickPoderes=function(dt){_tp(dt);if(A.on)return;if(V8.ferros===undefined&&posto)ferros(false);
    /* da água não se entra no píer andando */if(player.zone==='vila'&&player.pos.x<-30&&player.pos.z>100){const x=player.pos.x,z=player.pos.z;if(A.era&&noPier(x,z,.25)&&!subindo()&&groundH(x,z)<WY-.75){player.pos.x=A.ux;player.pos.z=A.uz;player.vel.x*=.2;player.vel.z*=.2;}else{A.ux=x;A.uz=z;}A.era=player.swimming;
      /* corrente leve que leva para o meio */if(player.swimming&&!subindo()){const dx=LAGOA.x-x,dz=LAGOA.z-z,d=hyp(dx,dz)||1;player.pos.x+=dx/d*dt*.10;player.pos.z+=dz/d*dt*.10;if(hyp(player.vel.x,player.vel.z)>.5&&(bT-=dt)<=0){bT=1.15;lig('nado',{v:.35,lp:5200,rate:1.15});}}}
    if(!ativa())return;A.et+=dt;ceu();player.hp=Math.max(player.hp,player.maxHp*.35);player.hunger=Math.max(player.hunger,34);player.thirst=Math.max(player.thirst,34);
    if(A.f==='nado'){dayCycle.hour=A.ora;const T=A.et;lente.style.opacity=(1-ss(.5,4.6,T)).toFixed(3);const q=ss(0,3.4,T);vin.style.opacity=((1-q)*.8).toFixed(3);vin.style.transform='scale('+mix(1,1.6,q)+')';if(T>4.4&&!A.n1){A.n1=1;nomeL.style.opacity=.96;setTimeout(()=>nomeL.style.opacity=0,5600);}if(T>6.5&&document.body.dataset.ab==='0'){hud(1);}
      if(!player.swimming&&T>1&&!subindo()){A.f='margem';A.et=0;hud(1);lente.style.opacity=0;vin.style.opacity=0;objetivo();saveGame();}}
    const[d,q]=V8.estrada.em(player.pos.x,player.pos.z);if(A.f==='margem'){dayCycle.hour=A.ora=Math.min(3.9,A.ora+dt*.004);if(d<9&&q>.10||hyp(player.pos.x-LAGOA.x,player.pos.z-LAGOA.z)>46){A.f='estrada';A.et=0;hud(2);objetivo();saveGame();}}
    if(A.f==='estrada'){A.ora=Math.max(A.ora,mix(3.9,6.35,ss(.08,.98,d<30?q:0)));dayCycle.hour=A.ora;const px=player.pos.x,pz=player.pos.z;
      if(uma('cor',q>.14))V8.som('coruja',px-14,pz-8,{v:.7,ref:14,legenda:'uma coruja'});if(uma('esc',q>.20)&&!player.torchOn&&player.torch>0)flashPrompt('O escuro fecha. '+V8.tecla('tocha')+' acende a tocha.');if(uma('gal',q>.34))V8.som('galho',px+9,pz-5,{v:.8,ref:8,prio:1,legenda:'um galho quebra no mato'});if(uma('gal2',q>.39))V8.som('pata',px+13,pz-9,{v:.5,ref:7,legenda:'algo se afasta'});
      if(uma('uiv',q>.50))V8.som('uivo',px+60,pz-20,{v:.6,ref:24,max:140,prio:1,legenda:'um uivo, longe'});if(uma('vis',q>.60)){knownPlaces.add('fogueira');knownPlaces.add('lagoa');flashPrompt('Luz de vela, lá no alto. Uma vila.');V8.som('bell',0,-42,{v:1.5,ref:60,max:300,prio:3,legenda:'um sino chama'});}
      if(inSafe0(px,pz)||q>.985&&d<6)chegou();}};
  const inSafe0=noAnel;
  /* a vila reconhece quem voltou: param, olham, ninguém explica */
  const _uv=updateVillagers;updateVillagers=function(dt){_uv(dt);if(olhaT<=0)return;olhaT-=dt;const k=ss(0,2,olhaT);for(const v of villagers){if(v.dead||v.dentro)continue;const dx=player.pos.x-v.pos.x,dz=player.pos.z-v.pos.z,d=hyp(dx,dz);if(d>30)continue;let a=Math.atan2(dx,dz)-(v.yawO??v.g.rotation.y);a-=6.283185*Math.round(a/6.283185);v.yawO=(v.yawO??v.g.rotation.y)+a*Math.min(1,dt*2.2)*k;v.g.rotation.y=v.yawO;if(olhaT<=0)delete v.yawO;}};

  /* ================= LIGAÇÕES ================= */
  const _su=updateSurvival;updateSurvival=function(dt){if(A.on){player.swimming=true;return;}_su(dt);};
  const _sg=saveGame;saveGame=function(){if(A.on)return false;return _sg();};
  const _tc=V8.tickCam;V8.tickCam=function(dt){if(!started||V8.foto){_tc(dt);return;}
    if(A.on){if(!V8.pausa){roteiro(dt);const m=V8.pegaOlhar(),s=.0016*settings.sens*(reduz()?.7:1);olho[0]=clamp(olho[0]-m[0]*s*(V8.cmd.invX?-1:1),-.62,.62);olho[1]=clamp(olho[1]+m[1]*s*(settings.invertY?-1:1),-.42,.42);olho[0]*=Math.exp(-dt*.10);olho[1]*=Math.exp(-dt*.16);}
      if(A.on){const r=reduz()?.25:1;player.yaw=PI;player.vel.set(0,0,0);P.g.rotation.set(0,PI,0);P.g.position.set(AN.x+Math.sin(t*.5)*.05*r,AN.y+.10+alt+Math.sin(t*.8)*.035*r,AN.z);player.pos.x=AN.x;player.pos.z=AN.z;if(!V8.pausa)pose(dt);P.g.updateMatrixWorld(true);correntes(V8.pausa?0:dt);
        camYaw=PI+olho[0]+Math.sin(t*.43)*.035*r+torce*.12*r;camPitch=baseP+olho[1]+Math.sin(t*.61)*.028*r;V8.fp=1;V8.fpOn=true;_tc(0);/* o olho recua um palmo: cabem as mãos e o ferro no quadro */camera.position.x-=Math.sin(camYaw)*.10;camera.position.z-=Math.cos(camYaw)*.10;camera.position.y+=.03;const q=sacode*sacode*.05*r;camera.position.x+=Math.sin(t*37)*q;camera.position.y+=Math.cos(t*41)*q;camera.rotateZ((Math.sin(t*.37)*.035+Math.sin(t*23)*sacode*.02)*r);const fo=mix(58,72,A.ar)-sacode*2*r;camera.fov+=(fo-camera.fov)*Math.min(1,dt*3);camera.updateProjectionMatrix();camera.updateMatrixWorld();return;}}
    if(A.volta>0){/* da cena para o jogo: só o corpo cede ao nado */A.volta=Math.max(0,A.volta-dt/1.6);const k=ss(0,1,A.volta);P.g.position.y=mix(P.g.position.y,A.y0,k);if(!A.mexeu){const m=ss(0,1,A.et/5.5);camPitch=mix(camPitch,mix(-.5,-.02,m),Math.min(1,dt*2));}P.g.updateMatrixWorld(true);}
    else if(A.f==='nado'&&A.et<6&&camPitch<-.05)camPitch+=dt*.12;
    if(sob.t>0&&!V8.pausa){sob.t+=dt/2.5;const q=Math.min(1,sob.t),y0=WY-1.62,y1=LAGOA.deck,s1=ss(.05,.34,q),sl=ss(.34,.44,q)*(1-ss(.46,.60,q)),s2=ss(.46,.86,q);player.pos.x=mix(sob.x,sob.tx,ss(.22,.92,q));player.pos.z=mix(sob.z,sob.tz,ss(.22,.92,q));player.yaw+=(()=>{let a=sob.a-player.yaw;return a-6.283185*Math.round(a/6.283185);})()*Math.min(1,dt*8);P.g.rotation.y=player.yaw;P.g.position.set(player.pos.x,mix(y0,y1,s1*.42+s2*.58)-sl*.22,player.pos.z);P.g.rotation.x=.55*(1-ss(.7,1,q));const j=J();for(const[a,e,s]of[[P.armL,j.elbowL,-1],[P.armR,j.elbowR,1]]){a.rotation.set(mix(-2.5,-.5,s2)*(1-ss(.85,1,q))+(s>0?sl*.3:0),0,s*.28);e.rotation.set(-mix(.2,1.5,s2)*(1-ss(.85,1,q)),0,0);}P.legL.rotation.x=-1.25*ss(.5,.72,q)*(1-ss(.82,1,q));j.kneeL.rotation.x=1.6*ss(.5,.72,q)*(1-ss(.82,1,q));P.torso.rotation.x=.45*(1-ss(.75,1,q));P.g.updateMatrixWorld(true);if(q>.36&&!sob.s1){sob.s1=1;lig('tabua',{v:.8});lig('folego',{v:.5});}if(q>.62&&!sob.s2){sob.s2=1;lig('splash',{v:.35,q:2,rate:1.2});lig('tosse',{v:.35,q:2});}if(sob.t>=1){sob.t=0;sob.s1=sob.s2=0;player.swimming=false;P.nado=0;A.era=false;player.st=Math.min(player.st,30);if(A.f==='nado'){A.f='margem';A.et=0;hud(1);objetivo();saveGame();}}}
    _tc(dt);if(V8.submerso&&!player.swimming)return;if(player.swimming&&Math.hypot(player.pos.x-LAGOA.x,player.pos.z-LAGOA.z)<LAGOA.r+8&&camera.position.y<WY+.20&&A.volta<=.5&&!(A.volta>0)){camera.position.y=WY+.20;camera.updateMatrixWorld();}};
  const _bg=beginGame;beginGame=function(c){if(c||onboarding.replay){_bg(c);return;}
    document.getElementById('title').classList.add('hidden');started=true;document.body.classList.add('playing');startAmbient();startAmbience();onboarding.done=true;A.comeca();};

  /* ---- guardar: quem já vivia no vale não volta à água ---- */
  const _se=V8.saveExtra;V8.saveExtra=()=>({..._se(),abertura:{f:A.f||'fim',feito:A.feito,guarda:A.guarda,ora:A.ora||0,ferros:!!V8.ferros}});
  const _ax=V8.applyExtra;V8.applyExtra=d=>{_ax(d);const a=d.abertura;A.on=false;V8.cena=null;A.f='fim';A.guarda=null;A.feito={};hud(null);if(!a||typeof a!=='object'){if(posto)ferros(false);return;}A.f=['nado','margem','estrada'].includes(a.f)?a.f:'fim';if(a.feito&&typeof a.feito==='object')for(const k in a.feito)if(k.length<9)A.feito[k]=1;A.ora=svNum(a.ora,3.3,0,7);const g=a.guarda;if(g&&typeof g==='object'&&Array.isArray(g.w)&&Array.isArray(g.a)){A.guarda={w:g.w.filter(x=>WEAPONS[x]),a:g.a.filter(x=>ARMORS[x]),wq:WEAPONS[g.wq]?g.wq:'espada',aq:ARMORS[g.aq]?g.aq:'trapos',n:{}};for(const k of['food','water','bandage','herb','arrows','bolts','stones','coins','torch'])A.guarda.n[k]=svNum(g.n&&g.n[k],0,0,99999);}if(a.ferros||posto)ferros(!!a.ferros);if(A.f!=='fim'){hud(A.f==='estrada'?2:1);A.n1=1;A.et=20;setTimeout(objetivo,400);}};
}
