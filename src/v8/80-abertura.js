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
   body[data-ab="0"] #hud,body[data-ab="0"] #compass,body[data-ab="0"] #solar,body[data-ab="0"] #quest,body[data-ab="0"] #v8est,body[data-ab="0"] #v8cinto,body[data-ab="0"] #areaTitle,body[data-ab="0"] #loc,body[data-ab="0"] #prompt,body[data-ab="0"] #dialogue,body[data-ab="0"] #dark,body[data-ab="0"] #painV,body[data-ab="0"] #tip{opacity:0!important;visibility:hidden!important}
   body[data-ab="1"] #compass,body[data-ab="1"] #solar,body[data-ab="1"] #souls,body[data-ab="1"] #v8cinto,body[data-ab="1"] #orbWrap,body[data-ab="1"] #areaTitle,body[data-ab="1"] #loc,body[data-ab="2"] #compass,body[data-ab="2"] #solar,body[data-ab="2"] #souls,body[data-ab="2"] #areaTitle{opacity:0!important;visibility:hidden!important}
   body[data-ab="1"] #vitalBars>*{display:none}body[data-ab="1"] #vitalBars>.v8abm{display:flex!important}`;document.head.appendChild(css);
  const el=id=>{const e=document.createElement('div');e.id=id;document.body.appendChild(e);return e;},preto=el('v8abP'),vin=el('v8abV'),lente=el('v8abL'),kb=el('v8abK'),nomeL=el('v8abN'),aviso=el('v8abI');kb.innerHTML='<kbd></kbd><span></span>';kb.setAttribute('role','status');nomeL.textContent='Lagoa da Revelação';
  const hud=n=>{if(n===null)delete document.body.dataset.ab;else document.body.dataset.ab=n;};

  /* ================= SOM: tudo gravação, abafado pela água ================= */
  let loop=null;const lig=(n,o={})=>{const ac=audioCtx;if(!ac||!realAudio.ready)return null;const L=Object.keys(realAudio.buffers).filter(k=>k===n||k.replace(/\d+$/,'')===n);if(!L.length)return null;const s=ac.createBufferSource();s.buffer=realAudio.buffers[o.q?n+o.q:L[R()*L.length|0]]||realAudio.buffers[L[0]];s.playbackRate.value=(o.rate||1)*(.96+R()*.08);const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=o.lp||16000;const g=ac.createGain();g.gain.value=(o.v??.5)*settings.volume;const p=ac.createStereoPanner?ac.createStereoPanner():null;s.connect(f);f.connect(g);if(p){p.pan.value=o.pan||0;g.connect(p);p.connect(ac.destination);}else g.connect(ac.destination);s.loop=!!o.loop;s.start();return{s,g,f};};
  const leg=(txt)=>V8.ouve&&V8.ouve(txt,player.pos.x+Math.sin(camYaw)*3,player.pos.z+Math.cos(camYaw)*3,0);
  let batT=0;const coracao=dt=>{batT-=dt;if(batT<=0){batT=mix(.62,1.25,A.ar);lig('coracao',{v:mix(.95,.55,A.ar),lp:900});}};

  /* ================= CORRENTES E FERROS ================= */
  const ferroP=new THREE.MeshStandardMaterial({color:0x5a4d42,roughness:.5,metalness:.7});ferroP.userData.v8a=true;
  const NL=26,elo=new THREE.TorusGeometry(.047,.0135,6,12);elo.scale(1,1.55,1);const cor=new THREE.InstancedMesh(elo,ferroP,NL*4);cor.frustumCulled=false;cor.castShadow=false;cor.visible=false;cor.userData.keep=true;scene.add(cor);
  const J=()=>P.J||P.joints,aro=(r,e,m)=>{const g=new THREE.Group();const a=new THREE.Mesh(new THREE.CylinderGeometry(r,r*.96,e,16,1,true),m);const b=new THREE.Mesh(new THREE.TorusGeometry(r,.010,6,18),m),c=b.clone();b.rotation.x=c.rotation.x=PI/2;b.position.y=e/2;c.position.y=-e/2;const d=new THREE.Mesh(new THREE.TorusGeometry(.030,.009,6,10),m);d.position.z=r+.02;g.add(a,b,c,d);g.visible=false;g.userData.keep=true;return g;};
  const ferroD=ferroP.clone();ferroD.side=THREE.DoubleSide;ferroD.userData.v8a=true;
  const algL=aro(.074,.085,ferroD),algR=aro(.074,.085,ferroD),cinta=aro(.20,.085,ferroD),algP=aro(.078,.08,ferroD),algQ=aro(.078,.08,ferroD);cinta.scale.z=.82;
  let posto=false;const poeFerros=()=>{if(posto)return;posto=true;const j=J();j.wristL.add(algL);j.wristR.add(algR);P.hips.add(cinta);cinta.position.y=.10;j.ankleL.add(algP);j.ankleR.add(algQ);algP.position.y=algQ.position.y=.06;algL.position.y=algR.position.y=.05;};
  const ferros=b=>{poeFerros();for(const g of[algL,algR,cinta,algP,algQ])g.visible=b;V8.ferros=b;};
  const pedraM=new THREE.Mesh(V8.boulder,V8.rockM);pedraM.scale.setScalar(.062);pedraM.visible=false;
  /* [junta, ponta no chão, comprimento, solto?, queda] */
  const K=[{j:()=>J().wristL,b:V(AN.x+1.45,AN.y+.70,AN.z-2.0),L:2.1},{j:()=>J().wristR,b:V(AN.x-1.35,AN.y+.62,AN.z-1.2),L:1.75},{j:()=>P.hips,b:V(AN.x+.05,AN.y+.42,AN.z-1.0),L:1.5},{j:()=>J().ankleL,b:V(AN.x+.42,AN.y+.36,AN.z+.35),L:.95}];
  const _a=V(),_b=V(),_p=V(),_q=V(),_m=new THREE.Matrix4(),_qt=new THREE.Quaternion(),_rl=new THREE.Quaternion(),_s=V(1,1,1),UP=V(0,1,0);
  const pontaDe=(k,o)=>{k.j().getWorldPosition(o);if(k===K[2]){o.x+=Math.sin(player.yaw)*.19;o.z+=Math.cos(player.yaw)*.19;o.y+=.08;}return o;};
  function correntes(dt){cor.visible=A.on&&A.f!=='preto0';if(!cor.visible)return;let n=0;K.forEach((k,ki)=>{pontaDe(k,_a);if(k.solta){k.ct=(k.ct||0)+dt;const g=1-Math.exp(-k.ct*.9);k.fim=k.fim||_a.clone();_b.set(mix(k.fim.x,k.b.x+(ki%2?-.5:.5),g),Math.max(AN.y+.06,k.fim.y-k.ct*.85),mix(k.fim.z,k.b.z+.5,g));_a.copy(_b);}
      const d=_a.distanceTo(k.b),sag=Math.max(0,k.L-d)*.55*(1-(k.ten||0)*.9),vib=(k.ten||0)*.012;_p.copy(_a);
      for(let i=0;i<NL;i++){const u=(i+.5)/NL,g=4*u*(1-u);_q.lerpVectors(_a,k.b,u);_q.y-=g*sag;if(_q.y<AN.y+.05)_q.y=AN.y+.05;_q.x+=Math.sin(t*1.1+ki*2+u*4)*.035*g*(1-(k.ten||0))+Math.sin(t*71+i)*vib;_q.z+=Math.cos(t*.9+ki+u*5)*.035*g*(1-(k.ten||0));
        _p.subVectors(_q,i?_p:_a);if(_p.lengthSq()<1e-7)_p.copy(UP);const dir=_p.normalize();_qt.setFromUnitVectors(UP,dir);_rl.setFromAxisAngle(UP,(i%2)*PI/2);_qt.multiply(_rl);const e=Math.max(.75,d/NL/.115);_s.set(1,Math.min(1.5,e),1);_m.compose(_q,_qt,_s);cor.setMatrixAt(n++,_m);_p.copy(_q);if(i===4)(k.elo=k.elo||V()).copy(_q);}});
    cor.instanceMatrix.needsUpdate=true;}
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
  const _us=updateSky;updateSky=function(dt){_us(dt);const s=player.zone==='vila'&&olhoC.y<WY-.02&&olhoC.x<-30&&lagoaRaio(olhoC.x,olhoC.z)<LAGOA.r+1;V8.submerso=s;lodo.visible=ra.visible=s;bo.visible=A.on;V8.grass.visible=V8.grass.visible&&!s;V8.range.visible=V8.range.visible&&!s;
    if(!s)return;const q=ss(-8.5,0,olhoC.y-WY),fade=A.luz??1;uc.copy(uf).lerp(us,q*.42).multiplyScalar(mix(.35,1,fade));scene.fog.color.copy(uc);scene.background.copy(uc);scene.fog.density=mix(.112,.085,q);for(let i=0;i<6;i++)THREE.ShaderLib.standard.uniforms['uB'+i].value.w=0;const N=THREE.ShaderLib.standard.uniforms;N.uNa.value.x=0;N.uNb.value.w=0;N.uNs.value.x=N.uNs.value.y=N.uNs.value.z=0;
    hemi.color.setHex(0x86b6ba);hemi.groundColor.setHex(0x0a1618);hemi.intensity=mix(1.5,2.6,q)*fade;celestialLight.color.setHex(0x9cc4c6);celestialLight.intensity=mix(1.0,1.8,q)*fade;renderer.toneMappingExposure=1.35;cu.cam.value.copy(olhoC);cu.k.value=fade*mix(.9,1.6,q);V8.lagoaU.nev.value.copy(uc);V8.lagoaU.dens.value=scene.fog.density;V8.calaT=Math.max(V8.calaT,.2);};

  /* ================= O CORPO ================= */
  /* direita da tela é o braço de x negativo */
  const al={};const gira=(k,o,x,y,z,v)=>{const a=al[k]=al[k]||[o.rotation.x,o.rotation.y,o.rotation.z];a[0]+=(x-a[0])*v;a[1]+=(y-a[1])*v;a[2]+=(z-a[2])*v;o.rotation.set(a[0],a[1],a[2]);};
  let puxa=0,golpe=0,torce=0,bra=0,tranco=0;
  function pose(dt){const j=J(),v=1-Math.exp(-dt*9),o=Math.sin(t*.9),o2=Math.sin(t*1.3+1),e=A.f==='presa'?A.e:A.f==='sobe'?9:-1;let v9=0;
    P.g.rotation.x=0;let dX=[-.92+o*.05,0,-.30,-.62+o2*.06],eX=[-.92+o2*.05,0,.30,-.62+o*.06];
    if(e===0)dX=[-.98-puxa*.30,0,-.30+puxa*.10,-.40-puxa*.95];
    else if(e===1){eX=[-.98-puxa*.30,0,.30-puxa*.12,-.40-puxa*.90];dX=golpe>0?[-1.25+golpe*.35,.35,-.05,-.75+golpe*.45]:[-1.85,.15,-.12,-1.15];}
    else if(e===2){const q=.35+puxa*.65;dX=[-.55-q*.12,.2,-.02+q*.12,-.95];eX=[-.55-q*.12,-.2,.02-q*.12,-.95];}
    else if(e===3){dX=[-.35+o*.2-torce*.6,0,-.75,-.5];eX=[-.35+o2*.2-torce*.4,0,.75,-.5];}
    else if(e===9){v9=1-Math.exp(-dt*14);const b=1-Math.abs(1-2*ss(0,1,bra*.9+.05));dX=[mix(-2.15,-1.1,b),0,mix(.06,-.95,b),mix(-.35,-.6,b)];eX=[mix(-2.15,-1.1,b),0,mix(-.06,.95,b),mix(-.35,-.6,b)];}
    else if(e<0){dX=[-.45+o*.06,0,-.42,-.5];eX=[-.45+o2*.06,0,.42,-.5];}
    const w=V8.pz||1;gira('aL',P.armL,dX[0],dX[1],dX[2],v);gira('eL',j.elbowL,dX[3],0,0,v);gira('aR',P.armR,eX[0],eX[1],eX[2],v);gira('eR',j.elbowR,eX[3],0,0,v);gira('wL',j.wristL,-.25+puxa*.3,0,0,v);gira('wR',j.wristR,-.25+puxa*.3,0,0,v);
    const ch=A.f==='sobe'?Math.sin(t*5.2)*.5:e===3?torce:0;gira('lL',P.legL,-.32+o*.07-ch*.75,0,-.10,v);gira('kL',j.kneeL,.62+o2*.08+Math.max(0,ch)*.5,0,0,v);gira('lR',P.legR,-.18+o2*.08+ch*.75,0,.12,v);gira('kR',j.kneeR,.48+o*.08+Math.max(0,-ch)*.5,0,0,v);j.ankleL.rotation.set(.55,0,0);j.ankleR.rotation.set(.55,0,0);
    gira('wa',P.waist,e===2?.22*puxa:.04,torce*.5,0,v);gira('to',P.torso,.08+o*.03-(e===0||e===1?puxa*.16:0),(e===0?-1:e===1?1:0)*puxa*.22+torce*.6,o2*.03,v);P.hips.rotation.set(.04+o*.02,torce*.35,o2*.04);
    P.sword.visible=false;P.shield.visible=false;P.cape.visible=false;quiver.visible=backBow.visible=beltTorch.visible=handFlame.visible=false;pedraM.visible=e===1;if(!pedraM.parent){j.wristL.add(pedraM);pedraM.position.set(0,-.085,.02);}}

  /* ================= O TEMPO DA TECLA ================= */
  const ET=[{id:'interagir',w:'puxar',n:2,k:0,p:.30},{id:'atacar',w:'golpear',n:2,k:1,p:.24},{id:'bloquear',w:'firmar',n:2,k:2,p:.78},{id:'rolar',w:'girar',n:3,k:3,p:.98}];
  let cic=0,jan=false,janT=0,segT=0,acertos=0,voltas=0,pausaT=0,seg=false,olho=[0,0],baseP=-.15,basY=0,alt=0,vy=0,neg=0,ult=0,sacode=0,quieto=0,passo=0;
  const mostra=(id,w)=>{const c=kb.children;kb.dataset.id=id;c[0].textContent=touchUI()?'toque':V8.tecla(id);c[1].textContent=w;kb.style.opacity=1;},some=()=>{kb.style.opacity=0;kb.className='';};
  const folga=()=>V8.cmd.folga||1;
  function perde(){A.ar=Math.max(.06,A.ar-.04);sacode=.5;kb.className='erro';setTimeout(()=>kb.classList.remove('erro'),220);lig('gargarejo',{v:.9,lp:1500});bolha(9,camera.position.clone().addScaledVector(_q.set(Math.sin(camYaw),-.35,Math.cos(camYaw)),.35));cic=Math.max(0,cic-.08);}
  function acerta(){const E=ET[A.e],k=K[E.k];acertos++;jan=false;sacode=.9;tranco=1;passo=0;pausaT=.55;pontaDe(k,_a);bolha(7,_a,.2);lig('corrente',{v:.95,lp:2100,pan:E.k===0?.4:E.k===1?-.4:0});kb.classList.remove('ja');
    if(A.e===1){golpe=1;lig('metal',{v:.55,lp:1700,rate:1.3});sangra(5,J().wristR.getWorldPosition(_b));}if(A.e===3){torce=1.2*(acertos%2?1:-1);}
    if(acertos>=E.n){k.solta=true;k.ct=0;k.fim=null;k.ten=0;some();pausaT=A.e===2?2.3:1.7;lig('correnteSolta',{v:1,lp:2600});leg(['o elo da mão cede','o outro pulso solta','o peso cai da cintura','silêncio'][A.e]);bolha(14,_a,.3);if(A.e===1)sangra(9,J().wristR.getWorldPosition(_b));if(A.e===2){alt=.0;A.sobeu=1;setTimeout(()=>{if(A.on&&!V8.pausa){sacode=1.1;lig('correnteTensa',{v:1,lp:1800});leg('a corrente do pé segura');}},950);}if(A.e===3){quieto=2.0;}A.prox=1;}
    cic=0;voltas=0;}
  V8.cenaTecla=function(id,b){if(!A.on||V8.pausa)return;if(id==='toque')id=A.f==='presa'?ET[A.e].id:'pular';
    if(A.f==='presa'){const E=ET[A.e];if(dirRola(id)&&E.id==='rolar')return;if(id!==E.id)return;if(!b){seg=false;segT=0;return;}if(seg)return;seg=true;if(A.prox||pausaT>0||A.et<.7)return;if(V8.cmd.segura.tempo)return;if(jan)acerta();else if(cic<.16||voltas<1&&acertos===0&&A.e===0)return;else perde();return;}
    if(A.f==='sobe'&&id==='pular'){if(b){seg=true;braca();}else seg=false;}};
  A.info=()=>({jan,acertos,cic,voltas,pausaT,neg,vy,alt,quieto});
  const dirRola=id=>['frente','tras','esquerda','direita'].includes(id);
  function braca(){const g=A.tt-ult;if(quieto>0||neg>0&&neg<1)return;ult=A.tt;const e=clamp(ss(.10,.42,g)*mix(1,.62,ss(1.0,2.2,g)),.22,1);vy+=mix(.34,.98,e)*(A.ar<.2?.9:1);bra=0;A.bt=1;if(e>.5){lig('nado',{v:.75,lp:1900,pan:(A.bl=-(A.bl||1))*.25});}bolha(4,camera.position.clone().addScaledVector(_q.set(Math.sin(camYaw),-.6,Math.cos(camYaw)),.4));}
  addEventListener('pointerdown',e=>{if(A.on&&e.pointerType==='touch')V8.cenaTecla('toque',true);},true);addEventListener('pointerup',e=>{if(A.on&&e.pointerType==='touch')V8.cenaTecla('toque',false);},true);

  /* ================= O ROTEIRO ================= */
  A.comeca=function(){for(const k of K){k.solta=false;k.ct=0;k.fim=null;k.ten=0;}A.vista=(()=>{try{return localStorage.getItem(VISTA)==='1';}catch(e){return false;}})();
    Object.assign(A,{f:'preto',on:true,t:0,tt:0,et:0,e:0,ar:1,prox:0,sobeu:0,luz:0,feito:{},ora:3.3,bt:0});Object.assign(player,{zone:'vila',yaw:PI,wet:100,swimming:true});player.pos.set(AN.x,0,AN.z);player.vel.set(0,0,0);camYaw=PI;camPitch=-.15;alt=0;vy=0;neg=0;olho=[0,0];baseP=-.15;V8.fp=1;V8.fpOn=true;preto.style.transition='none';preto.style.opacity=1;hud(0);setDayHour(3.3);ceu();V8.cena=V8.cenaTecla;ferros(true);guardaTudo();V8.tabuaNome&&V8.tabuaNome(player.appearance&&player.appearance.name);
    aviso.textContent=A.vista?V8.tecla('pausa')+' — acordar no píer':'';aviso.style.opacity=0;for(const k in al)delete al[k];};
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
  function emerge(){A.f='nado';A.on=false;A.et=0;A.volta=1;A.y0=AN.y+alt;V8.cena=null;some();bri.visible=false;cor.visible=false;pedraM.visible=false;try{localStorage.setItem(VISTA,'1');}catch(e){}V8.agita(player.pos.x,player.pos.z,1);if(loop){loop.g.gain.setTargetAtTime(0,audioCtx.currentTime,.12);const l=loop;loop=null;setTimeout(()=>{try{l.s.stop();}catch(e){}},1500);}
    lig('splash',{v:.8});setTimeout(()=>lig('golfada',{v:1}),120);setTimeout(()=>{lig('tosse',{v:.8,q:1});leg('tosse, ar, água');},1500);setTimeout(()=>lig('tosse',{v:.55,q:2}),3600);lente.style.opacity=1;hud(0);player.cold=46;player.wet=100;player.st=player.maxSt*.45;camShake=.5;saveGame();setTimeout(()=>{if(A.f==='nado')V8.som('bell',0,-42,{v:1.6,ref:60,max:400,prio:3,rate:.94,legenda:'um sino, muito longe'});},8200);objetivo();}
  function acorda(){/* pular: só depois de vista uma vez, e só pelo menu */if(!A.on)return;A.on=false;V8.cena=null;some();aviso.style.opacity=0;cor.visible=false;bri.visible=false;pedraM.visible=false;if(loop){try{loop.s.stop();}catch(e){}loop=null;}A.f='margem';A.et=0;player.pos.set(V8.lareira[0]-.2,0,V8.lareira[1]+1.5);player.yaw=camYaw=PI;camPitch=.12;V8.fpOn=false;V8.fp=0;vin.style.opacity=0;player.cold=52;player.wet=90;hud(1);preto.style.transition='opacity 2.4s';preto.style.opacity=0;saveGame();objetivo();}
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
    if(A.f==='nado'){dayCycle.hour=A.ora;const T=A.et;lente.style.opacity=(1-ss(.5,4.6,T)).toFixed(3);const q=ss(0,3.4,T);vin.style.opacity=((1-q)*.8).toFixed(3);vin.style.transform='scale('+mix(1,1.6,q)+')';if(T>4.4&&!A.n1){A.n1=1;nomeL.style.opacity=.96;setTimeout(()=>nomeL.style.opacity=0,5600);}if(T>6.5&&document.body.dataset.ab==='0'){hud(1);V8.mostra_questTxt&&V8.mostra_questTxt();}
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
        camYaw=PI+olho[0]+Math.sin(t*.43)*.035*r+torce*.12*r;camPitch=baseP+olho[1]+Math.sin(t*.61)*.028*r;V8.fp=1;V8.fpOn=true;_tc(0);const q=sacode*sacode*.05*r;camera.position.x+=Math.sin(t*37)*q;camera.position.y+=Math.cos(t*41)*q;camera.rotateZ((Math.sin(t*.37)*.035+Math.sin(t*23)*sacode*.02)*r);const fo=mix(58,72,A.ar)-sacode*2*r;camera.fov+=(fo-camera.fov)*Math.min(1,dt*3);camera.updateProjectionMatrix();camera.updateMatrixWorld();return;}}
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
