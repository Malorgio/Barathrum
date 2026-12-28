/* ---------- V8.89zy — NADAR ----------
   Aprovado por Felipe em 26/12/2026. ?nado=velho volta ao nado antigo, para comparar. Vale na Lagoa da Revelação e no mar.
   Nado de peito, cabeça fora d'água: o corpo anda aos impulsos e desliza. Agachar mergulha; embaixo, segurar pulo sobe, segurar agachar desce e um toque curto volta à tona. O rumo é o do olhar.
   Leve e sem fôlego, boia de costas e se recompõe. De placa ou carregado demais, não boia: afunda e anda no fundo enquanto houver ar. */
if(!/[?&]nado=velho/.test(location.search)){
  const {ss,mix,clamp}=V8,PI=Math.PI,TAU=PI*2,hyp=Math.hypot,L=V8.lagoa2,V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),Q=()=>new THREE.Quaternion();
  const N=V8.nado={on:false,w:0,ph:0,d:0,vy:0,quer:false,ar:1,st:100,pr:0,pit:.2,costas:0,fundo:false,modo:'',nivel:0,sub:0,t:0};
  const pesado=()=>V8.peso?V8.peso.agora().i>1||encumbrance()>1.3:ARMORS[player.armor].weight==='pesado';
  const lago=(x,z)=>{const a=L&&L.agua(x,z);return a&&a[2]==='lago'?a[0]:0;};
  const daqui=()=>{if(player.zone!=='vila'||player.dead||!player.swimming)return null;const p=player.pos,t=_ta('vila',p.x,p.z);if(!t.water)return null;if(t.mar){const y=V8.nadoY&&V8.nadoY(p.x,p.z,0);return y==null?null:y+1.62;}return lago(p.x,p.z)>0?L.Y:null;};
  /* o impulso manda no passo: a água segura, a perna empurra */
  /* a média é 1 e a água não solta: entre um impulso e outro o corpo desliza, não para. Antes ia de .42 a 1.4 e o nado parecia engasgar */
  const pulso=ph=>.92+.17*Math.exp(-Math.pow((ph-.76)/.20,2))+.09*Math.exp(-Math.pow((ph-.30)/.18,2));
  const _ta=terrainAt;terrainAt=function(zn,x,z){const t=_ta(zn,x,z);if(!N.on||!t||!t.water||x!==player.pos.x||z!==player.pos.z)return t;
    const corre=keys.ShiftLeft&&player.st>14,v=N.fundo?.9:N.costas>.5?.6:(pesado()?1.7:N.d>.4?(N.passo||2.75)*1.25:corre?4.7:3.4)/* 28/12: nadar era lento demais */*(corre&&N.d>.4?1.28:1);return{...t,speed:v/2.48*(N.fundo||N.costas>.5?1:pulso(N.ph))};};
  const _ph=pisoH;pisoH=function(x,z){return N.on&&N.d>.25&&(lago(x,z)>1.35||V8.submerso&&V8.ilha.noMar(x,z))?groundH(x,z):_ph(x,z);};

  /* ---- corpo: mãos e pés por cinemática inversa ---- */
  const dn=V(0,-1,0),ey=V(0,1,0),ex=V(1,0,0),_a=V(),_b=V(),_n=V(),_p=V(),_k=V(),_f=V(),q1=Q(),q2=Q(),q3=Q(),qx=Q(),eu=new THREE.Euler();
  const pendura=(q,d,f,s)=>{q.setFromUnitVectors(dn,_a.copy(d).normalize());_b.copy(f).applyQuaternion(q2.copy(q).invert());return q.multiply(q3.setFromAxisAngle(ey,Math.atan2(s*_b.x,s*_b.z)));};
  const membro=(o,j,T,P_,a,b,s,w)=>{let d=T.length();const mx=(a+b)*.996;if(d>mx){T.multiplyScalar(mx/d);d=mx;}_n.copy(T).divideScalar(d);_p.copy(P_).addScaledVector(_n,-P_.dot(_n)).normalize();
    const c=clamp((a*a+d*d-b*b)/(2*a*d),-1,1);_k.copy(_n).multiplyScalar(a*c).addScaledVector(_p,a*Math.sqrt(1-c*c));_f.copy(T).sub(_k);const g=Math.acos(clamp(_k.dot(_f)/(a*b),-1,1));
    o.quaternion.slerp(pendura(q1,_k,_f,s),w);j.quaternion.slerp(qx.setFromEuler(eu.set(-s*g,0,0)),w);};
  const gira=(o,x,y,z,w)=>o&&o.quaternion.slerp(qx.setFromEuler(eu.set(x,y,z)),w);
  const passa=(K,ph)=>{let i=0;while(i<K.length-2&&ph>=K[i+1][0])i++;const a=K[i],b=K[i+1],u=ss(0,1,clamp((ph-a[0])/(b[0]-a[0]),0,1));return[mix(a[1],b[1],u),mix(a[2],b[2],u),mix(a[3],b[3],u)];};
  /* x para fora do corpo, y para a cabeça, z para a frente do peito */
  const MAO=[[0,-.17,.70,.08],[.10,-.10,.69,.06],[.26,.36,.46,.14],[.40,.16,.08,.36],[.50,-.16,.08,.34],[.68,-.17,.68,.12],[1,-.17,.70,.08]];
  const MAOF=[[0,-.18,.70,.06],[.10,-.10,.69,.05],[.24,.46,.24,.10],[.38,.10,-.52,.14],[.50,.02,-.60,.10],[.60,-.10,-.02,.26],[.74,-.17,.66,.10],[1,-.18,.70,.06]];
  const PE=[[0,-.03,-1,-.04],[.36,-.03,-1,-.04],[.54,.12,-.50,-.24],[.62,.42,-.62,-.12],[.76,.03,-.99,-.02],[1,-.03,-1,-.04]];
  const posa=(w,o)=>{const m=P.m8,J=P.J,ph=N.ph,vivo=o.nada,pr=N.pr,co=N.costas,t=N.t,cl=x=>Math.exp(-x*x);
    const sobe=cl((ph-.38)/.13)*vivo*(o.baixo?.3:1);
    gira(P.hips,0,0,Math.sin(t*1.7)*.03*(1-vivo),w);gira(P.waist,mix(-.04,-.16-.12*sobe,pr)+co*.10,0,0,w);gira(P.torso,mix(.02,-.20-.16*sobe,pr)+co*.12,Math.sin(t*2.1)*.06*(1-pr),0,w);gira(P.neck,mix(-.06,o.baixo?-.30:-.62+.10*sobe,pr)+co*.30,0,0,w);
    P.hips.position.x*=1-w;P.hips.position.z*=1-w;P.hips.position.y=mix(P.hips.position.y,m.hips,w);
    for(let i=0;i<2;i++){const s=i?1:-1,a=t*(o.luta?5.6:3.1)+(o.luta?i*PI:0),h=passa(o.baixo?MAOF:MAO,ph),f=passa(PE,ph),b=t*(o.luta?5.2:3.4)+i*PI;
      /* parado: palmas varrem a água na frente do peito, pernas em pedalada */
      const pal=o.luta?[.10+.10*Math.cos(a),.10+.24*Math.sin(a),.44+.16*Math.cos(a)]:[.24+.17*Math.sin(a),-.06+.05*Math.cos(a*2),.40+.07*Math.cos(a)],ped=[.15+.10*Math.sin(b),-.74+.10*Math.cos(b),.16+.16*Math.sin(b+1)];
      const k=vivo,cx=1.45-(N.pit-.16*sobe)-(o.baixo?.02:0),H=V(s*mix(mix(pal[0],h[0],k),.52,co),mix(mix(pal[1],h[1],k),.16+.03*Math.sin(t*1.3+i),co),mix(mix(pal[2],h[2],k),-.13,co)),F=V(s*mix(mix(ped[0],f[0],k),.12,co),mix(mix(ped[1],f[1],k),-.97,co),mix(mix(ped[2],f[2],k),.10+.05*Math.sin(t*1.6+i*PI),co));
      H.applyAxisAngle(ex,clamp(cx+.36*pr+.24*sobe,0,1.1)*k*pr*(1-co));
      membro(i?P.armR:P.armL,i?J.elbowR:J.elbowL,H,V(s,-.35,-.25),-m.elbow,-m.wrist,1,w);gira(i?J.wristR:J.wristL,.1-.35*cl((ph-.3)/.1)*k,0,0,w);
      membro(i?P.legR:P.legL,i?J.kneeR:J.kneeL,F,V(s*.55,.1,1),-m.knee,-m.ankle,-1,w);gira(i?J.ankleR:J.ankleL,mix(.45,mix(1.05,-.25,cl((ph-.57)/.08)),k)*(1-co*.4),0,0,w);}};

  /* ---- anéis na água, espuma pouca e gotas ---- */
  const NA=26,G=new THREE.InstancedBufferGeometry(),AN=[];{const p=new THREE.PlaneGeometry(2,2).rotateX(-PI/2);G.index=p.index;G.setAttribute('position',p.attributes.position);}
  const aP=new THREE.InstancedBufferAttribute(new Float32Array(NA*4),4).setUsage(THREE.DynamicDrawUsage),aI=new THREE.InstancedBufferAttribute(new Float32Array(NA*2),2).setUsage(THREE.DynamicDrawUsage);G.setAttribute('aP',aP);G.setAttribute('aI',aI);G.instanceCount=NA;for(let i=0;i<NA;i++)AN.push({t:9,d:1});
  const UA={cor:{value:new THREE.Color()}},an=new THREE.Mesh(G,new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,uniforms:UA,vertexShader:'attribute vec4 aP;attribute vec2 aI;varying vec2 q;varying vec2 k;varying float r;void main(){q=position.xz;k=aI;r=aP.w;gl_Position=projectionMatrix*viewMatrix*vec4(aP.xyz+position*aP.w,1.);}',
    fragmentShader:`varying vec2 q;varying vec2 k;varying float r;uniform vec3 cor;void main(){float d=length(q);if(d>1.||k.y<=0.)discard;float f=smoothstep(1.,.86,d)*smoothstep(.45,.92,d),o=sin((d-1.)*r*24.);float a=o*f*k.y;gl_FragColor=vec4(a>0.?cor:vec3(0.),abs(a)*(a>0.?.30:.34));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}));an.frustumCulled=false;an.renderOrder=3;an.userData.keep=true;an.visible=false;scene.add(an);
  let ia=0;const anel=(x,z,f)=>{const o=AN[ia=(ia+1)%NA];Object.assign(o,{t:0,d:2.2+f*1.6,x,z,f});};
  const gota=(x,y,z,n,f)=>{for(let i=0;i<n;i++)V8.particula&&V8.particula(x+(Math.random()-.5)*.3,y,z+(Math.random()-.5)*.3,{l:.35+Math.random()*.35,v:[(Math.random()-.5)*2.2*f,(1+Math.random()*2)*f,(Math.random()-.5)*2.2*f],g:9,s:.02+Math.random()*.025,a:.5*(.25+.75*(1-(dayCycle.darkness||0))),c:[.62,.68,.68]});};
  const bolha=(n)=>{P.head.getWorldPosition(_a);for(let i=0;i<n;i++)V8.particula&&V8.particula(_a.x+(Math.random()-.5)*.16,_a.y,_a.z+(Math.random()-.5)*.16,{l:.9+Math.random()*.9,v:[(Math.random()-.5)*.25,.55+Math.random()*.5,(Math.random()-.5)*.25],g:0,s:.015+Math.random()*.03,a:.35,c:[.45,.55,.50]});};

  /* ---- debaixo d'água: o avesso da superfície ---- */
  const UV={t:V8.uTime,ceu:{value:new THREE.Color()},nev:{value:new THREE.Color()},den:{value:.16}},teto=new THREE.Mesh(new THREE.CircleGeometry(27,40).rotateX(PI/2),new THREE.ShaderMaterial({uniforms:UV,vertexShader:'varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',
    fragmentShader:`varying vec3 w;uniform float t,den;uniform vec3 ceu,nev;float h(vec2 a){return fract(sin(dot(mod(a,289.),vec2(127.1,311.7)))*43758.5);}float n(vec2 a){vec2 i=floor(a),f=fract(a);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
     void main(){vec3 v=w-cameraPosition;float d=length(v);v/=d;vec2 q=mod(w.xz,512.);vec2 g=vec2(n(q*1.1+t*.4)-.5,n(q*1.1+7.-t*.35)-.5)*.34+vec2(n(q*4.+t)-.5,n(q*4.+3.-t*.9)-.5)*.16;float c=normalize(v+vec3(g.x,0.,g.y)).y,j=smoothstep(.62,.74,c);j*=.55+.45*n(q*2.2+t*.6);gl_FragColor=vec4(ceu,1.);
      #include <tonemapping_fragment>
      gl_FragColor.rgb=mix(nev,mix(nev*(.82+.5*smoothstep(.1,.7,v.y)),gl_FragColor.rgb,j),exp(-pow(den*d,2.)));
      #include <colorspace_fragment>
    }`}));teto.userData.keep=true;teto.visible=false;teto.frustumCulled=false;scene.add(teto);
  /* a água fecha a vista: dali para fora nada se vê, nem a margem seca */
  const muro=new THREE.Mesh(new THREE.SphereGeometry(26.5,24,16),new THREE.ShaderMaterial({side:THREE.BackSide,uniforms:UV,vertexShader:'varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 w;uniform float t;uniform vec3 nev;float h(vec2 a){return fract(sin(dot(a,vec2(127.1,311.7)))*43758.5);}float n(vec2 a){vec2 i=floor(a),f=fract(a);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
    void main(){vec3 d=normalize(w);float c=smoothstep(.0,.75,d.y),b=smoothstep(0.,-.8,d.y);vec2 a=d.xz/max(.35,1.1-abs(d.y))*7.;float r=smoothstep(.55,.95,n(a+vec2(t*.10,-t*.07))*.65+n(a*2.3-t*.12)*.45);gl_FragColor=vec4(nev*(1.+c*(.9+1.3*r)-b*.45)+vec3(h(gl_FragCoord.xy)-.5)*.0012,1.);
      #include <colorspace_fragment>
    }`}));muro.userData.keep=true;muro.visible=false;muro.frustumCulled=false;scene.add(muro);

  /* ---- ar: barra sem número, só quando falta ---- */
  const bar=document.createElement('div');bar.className='bar';bar.id='v8ar';bar.innerHTML='<i></i>';{const c=document.createElement('style');c.textContent='#v8ar{position:fixed;left:50%;bottom:19%;transform:translateX(-50%);width:min(210px,40vw);height:6px;opacity:0;transition:opacity .5s;pointer-events:none;z-index:6}#v8ar i{display:block;height:100%;margin:0 auto;background:linear-gradient(#d9d6c4,#7f8c84)!important;transition:none}#v8ar.pouco i{background:linear-gradient(#c58a6a,#7a2f26)!important}';document.head.appendChild(c);document.body.appendChild(bar);}
  let laco=null,avT=0,coT=0,boT=0,feito=0;const som=(n,v,r=1,o={})=>V8.som(n,player.pos.x,player.pos.z,{v,rate:r,...o});
  const surdo=k=>{if(!audioCtx||!realAudio.ready)return;if(!laco){const b=realAudio.buffers.submerso;if(!b||k<=0)return;const g=audioCtx.createGain();g.bus='corpo';g.gain.value=0;g.connect(audioCtx.destination);V8.fio(b,g);laco=g;}laco.gain.setTargetAtTime(k*.55*settings.volume,audioCtx.currentTime,.18);};

  const tique=dt=>{N.t+=dt;const p=player.pos,nv=daqui(),era=N.on;N.on=nv!==null;
    if(N.on&&!era){N.gx=N.gz=0;N.rol=0;N.ya=player.yaw;N.st=player.st;N.quer=false;N.d=0;N.vy=0;N.ph=0;N.costas=0;V8.agachado=false;const f=hyp(player.vel.x,player.vel.z);som('splash',.22+.08*Math.min(3,f),1.1);anel(p.x,p.z,1.2);gota(p.x,nv+.05,p.z,10,.9);}
    if(!N.on&&era){N.quer=false;N.fundo=false;som('splash',.16,1.3);}
    N.w+=((N.on?1:0)-N.w)*Math.min(1,dt*(N.on?4.5:5.5));if(!N.on&&N.w<.004)N.w=0;
    if(N.on){N.nivel=nv;if(!(N.sobePier&&N.sobePier()))p.y=0;
      const m=moveDir(),anda=m.mag>.12?1:0,pes=pesado(),A=ARMORS[player.armor],chao=groundH(p.x,p.z),corre=keys.ShiftLeft&&anda;
      if(V8.agachado){V8.agachado=false;if(pes&&N.d>.4&&N.st>5){N.quer=false;N.st-=4;N.vy=-2.2;som('nado',.4,.7);}else if(N.fundo)N.quer=false;else if(N.d>.4)N.toque=.26;else if(pes&&N.st<=8&&N.d>.4){}else if(N.st>4){N.quer=true;N.vy=1.3;som('splash',.2,.8);anel(p.x,p.z,1);}}
      /* vigor: leve se recompõe parado; placa cobra até quem não anda */
      const g0=N.fundo||pes&&N.quer&&N.d>.4?-5:N.costas>.5?-5:N.d>.4?(anda?(corre?1.4:.55):-.5):anda?(corre?2.1:.45):-4.5/* cem de fôlego: quase um minuto a toda, quase quatro no ritmo; parado, volta */,gasto=(g0>0?g0*A.stam:g0)+(pes&&!N.fundo&&!(N.quer&&N.d>.4)?1.2:0);
      N.st=clamp(N.st-gasto*dt,0,player.maxSt);player.st=N.st;
      if(!pes&&N.st<=.5&&N.d<.4)N.boia=true;if(N.boia&&(N.st>32||pes))N.boia=false;N.costas+=((N.boia?1:0)-N.costas)*Math.min(1,dt*1.8);
      if(pes&&N.d<.4&&N.st<player.maxSt*.4)warnOnce('ferro','O ferro puxa para baixo. Volte para a margem.');else if(!pes||N.st>player.maxSt*.6)survWarn.ferro=false;const afunda=pes&&N.st<=.5;if(afunda)N.quer=true;
      /* fundura */
      const m0=Math.max(0,nv-chao-(pes?1.05:.45)-.35),max=pes||N.d<=.42?m0:Math.min(m0,Math.max(.5,nv-chao+.05-1.72*Math.max(.12,Math.cos(clamp(N.pit-.30*N.pr,-1.4,1.7))))),/* parado o corpo fica quase em pé: sobe um palmo para o pé não entrar na areia */olha=Math.sin(camPitch-.18),v=hyp(player.vel.x,player.vel.z),fr=(player.vel.x*Math.sin(camYaw)+player.vel.z*Math.cos(camYaw));
      /* embaixo: o olhar aponta o rumo, a tecla de pulo sobe e a de agachar, segurada, desce; sem nada disso o corpo paira */
      const cima=N.quer&&!pes&&V8.segurando('pular'),desce=N.quer&&!pes&&!cima&&N.d>.9&&V8.segurando('agachar')&&!(N.toque>0);
      if(N.toque>0){N.toque-=dt;if(!V8.segurando('agachar')){N.toque=0;N.quer=false;}}/* toque curto: volta à tona */
      if(N.quer&&!pes&&N.d>.5&&!N.disse){N.disse=1;flashPrompt(V8.tecla('pular')+' sobe · segurar '+V8.tecla('agachar')+' desce · o olhar aponta o rumo');}
      let av=N.quer?(pes?.80:cima?-2.2:desce?2.1:N.d<.9?1.8:clamp(olha*fr*1.3,-2.2,2.2)-.02):N.d>0?-(pes?.75:2.1):0;if(N.fundo&&!N.quer&&N.st<20)av=.2;
      N.vy+=(av-N.vy)*Math.min(1,dt*4.2);/* solta a tecla e o corpo ainda desliza; a curva leva o tronco junto */if(anda){N.gx=player.vel.x;N.gz=player.vel.z;}else if(N.gx||N.gz){const q=Math.exp(-dt*(N.d>.4?1.1:1.5));N.gx*=q;N.gz*=q;if(hyp(N.gx,N.gz)<.06)N.gx=N.gz=0;else{player.vel.x=N.gx;player.vel.z=N.gz;}}{let g=player.yaw-(N.ya??player.yaw);g=Math.atan2(Math.sin(g),Math.cos(g));N.ya=player.yaw;N.rol=(N.rol||0)+(clamp(g/Math.max(dt,.004)*.20,-.55,.55)*N.pr-(N.rol||0))*Math.min(1,dt*4);}const antes=N.d;N.d=clamp(N.d+N.vy*dt,0,max);if(N.corpo)N.corpo(dt);/* a pedra do fundo e o ar preso (89zzs) */if(N.d===0||N.d===max)N.vy=0;if(N.quer&&!pes&&N.vy<0&&N.d<.35)N.quer=false;
      N.fundo=pes&&N.d>.4&&N.d>=max-.12&&N.quer;if(N.fundo&&N.st>45&&!V8.agachado&&max<1.9)N.quer=false;
      /* ar */
      const sob=N.d>.42,semAr=sob&&!N.arAqui,vinha=N.semAr;N.semAr=semAr;if(semAr){N.ar=Math.max(0,N.ar-dt*(N.folego||1)/(anda?(corre?34:44):56)*(N.st<15?1.35:1));if((boT-=dt)<0){boT=N.ar<.3?.5:1.5+Math.random();bolha(N.ar<.3?7:3);if(Math.random()<.5)som('bolhas',.22);}
        if(N.ar<.34&&(avT-=dt)<0){avT=2.4;som('coracao',.5,1,{prio:1});if(N.ar<.2&&!feito){feito=1;flashPrompt(N.fundo?'O ferro prende no fundo. Procure a margem.':'O peito pede ar. Sobe.');}}
        if(N.ar<=0){player.hp-=dt*9;camShake=Math.max(camShake,.05);if((coT-=dt)<0){coT=1.6;som('gargarejo',.6,1,{prio:1});}if(player.hp<=0){player.hp=0;die();return;}}}
      else{if(vinha){if(SOM_ANTIGO||!realAudio.buffers.vozArFora1){som('golfada',N.ar<.35?.8:.4,1,{prio:1});if(N.ar<.12)som('tosse',.6);}/* o ar e a tosse agora são da boca do protagonista, em 89zz3b */if(!sob){anel(p.x,p.z,1.1);gota(p.x,nv,p.z,14,.8);}}feito=0;N.ar=Math.min(1,N.ar+dt*.42);}
      N.modo=N.fundo?'fundo':sob?'mergulho':N.costas>.5?'boia':pes?'pesado':anda?'peito':'parado';
      /* passada */
      const nada=anda&&!N.fundo&&N.costas<.5?1:0;N.nd=(N.nd||0)+(nada-(N.nd||0))*Math.min(1,dt*4.4);const T=sob?2.0:pes?1.35:corre?1.12:1.6,p0=N.ph;
      if(N.nd>.05)N.ph=(N.ph+dt/T)%1;const em=x=>p0<x&&N.ph>=x&&nada;
      if(em(.20)&&!sob){som('nado',.26,1.15);for(const s of[-1,1])anel(p.x+Math.sin(player.yaw)*.6+Math.cos(player.yaw)*s*.42,p.z+Math.cos(player.yaw)*.6-Math.sin(player.yaw)*s*.42,.35);}
      if(em(.64)){som('nado',sob?.34:.40,sob?.72:.95);if(!sob){anel(p.x-Math.sin(player.yaw)*.7,p.z-Math.cos(player.yaw)*.7,.8);if(corre||pes)gota(p.x-Math.sin(player.yaw)*.9,nv,p.z-Math.cos(player.yaw)*.9,5,.55);}}
      if(!nada&&!sob&&(N.pa=(N.pa||0)-dt)<0){N.pa=pes?.5:1.6;anel(p.x+Math.sin(player.yaw)*.2,p.z+Math.cos(player.yaw)*.2,pes?.7:.4);if(pes){som('nado',.35,1.2);gota(p.x,nv,p.z,4,.6);}}
      const alvo=N.costas>.5?0:sob?1:nada?(pes?.45:1):0;N.pr+=(alvo-N.pr)*Math.min(1,dt*3.6);
      const cai=clamp(Math.atan2(N.vy,Math.max(.7,v)),-.8,.8);N.pit+=(mix(sob?(nada?PI/2-.06+cai:.95+cai*.5):nada?(pes?.62:1.12):.16,-1.38,N.costas)-N.pit)*Math.min(1,dt*3.8);
    }else{N.ar=Math.min(1,N.ar+dt*.5);N.d*=Math.max(0,1-dt*5);}
    bar.style.opacity=N.on&&(N.d>.42||N.ar<.98)?1:0;bar.firstChild.style.width=(N.ar*100).toFixed(1)+'%';bar.classList.toggle('pouco',N.ar<.3);
    /* anéis */
    let q=0;const cr=scene.fog.color;AN.forEach((o,i)=>{o.t+=dt;const u=o.t/o.d;if(u>=1){aI.setXY(i,0,0);return;}q++;aP.setXYZW(i,o.x,N.nivel+.012+i*.0004,o.z,.25+o.t*(.55+.25*o.f));aI.setXY(i,u,Math.pow(1-u,1.6)*Math.min(1,o.t*7)*Math.min(1,o.f*.9+.2));});
    an.visible=q>0&&!N.sub;if(q){aP.needsUpdate=aI.needsUpdate=true;UA.cor.value.copy(cr).multiplyScalar(1.05);}};

  /* quem nada leva a espada e o escudo às costas; na margem voltam à mão */
  let esc=null;const guarda=on=>{const e=P.shield,g=P.sword;if(on){if(!esc&&e.parent){esc={p:e.parent,v:e.position.clone(),q:e.quaternion.clone()};P.torso.add(e);e.position.set(0,.02,-.185);e.rotation.set(0,-PI/2,0);}
      if(g.parent!==P.torso){P.torso.add(g);}g.position.set(.15,.30,-.150);g.rotation.set(0,0,-.55);}
    else if(esc){esc.p.add(e);e.position.copy(esc.v);e.quaternion.copy(esc.q);esc=null;if(g.parent===P.torso&&P.J.wristR){P.J.wristR.add(g);g.position.x=-.012;g.position.y=g.position.z=0;}}};
  const _pa=V8.poseAll,C=V(),qg=Q(),eg=new THREE.Euler(0,0,0,'YXZ'),pv=V();let ys=0;
  V8.poseAll=function(dt){if(P.g.rotation.order!=='YXZ')P.g.rotation.order='YXZ';if(N.w>0||N.on){P.g.rotation.x=0;P.g.rotation.z=0;}_pa(dt);if(!(dt>0))return;dt=Math.min(dt,.05);tique(dt);guarda(N.on&&N.w>.25&&!player.dead);
    const w=ss(0,1,N.w);if(w<=0||player.dead)return;const m=P.m8,sc=P.g.scale.y||1,pes=pesado(),baixo=N.d>.42,ce=clamp(N.pit-.30*N.pr,-1.4,1.7),onda=Math.sin(N.t*1.6)*.025,sb=Math.exp(-Math.pow((N.ph-.38)/.14,2))*(N.nd||0)*(baixo?0:1);
    /* a cabeça marca a linha d'água; o quadril vai para onde a inclinação manda */
    C.set(player.pos.x,N.nivel+(pes?.03:.13)+onda+sb*.05-(N.costas>.5?.19:.80*Math.max(.12,Math.cos(ce)))*sc-N.d,player.pos.z);
    const pw=N.fundo?w*(1-(N.pf=Math.min(1,(N.pf||0)+dt*2))):w*(1-(N.pf=Math.max(0,(N.pf||0)-dt*2)));
    if(pw>0)posa(pw,{nada:N.nd||0,baixo,luta:pes&&!baixo});
    qg.setFromEuler(eg.set((N.pit-.16*sb)*(1-(N.pf||0)),player.yaw,Math.sin(N.t*.9)*.03*(1-N.pr)-(N.rol||0)*(1-(N.pf||0))));pv.set(0,P.hips.position.y*sc,0).applyQuaternion(qg);
    ys=P.g.position.y;const fy=N.on?C.y-pv.y:ys;P.g.quaternion.slerp(qg,w);
    if(N.pf>0){const h=groundH(player.pos.x,player.pos.z);P.g.position.y=mix(mix(ys,fy,w),h,N.pf);P.g.position.x=player.pos.x-pv.x*w*(1-N.pf);P.g.position.z=player.pos.z-pv.z*w*(1-N.pf);}
    else{P.g.position.set(player.pos.x-pv.x*w,mix(ys,fy,w),player.pos.z-pv.z*w);}
    P.g.updateMatrixWorld(true);};

  /* ---- câmera: em cima ou embaixo, nunca cortada pela linha d'água ---- */
  const _tc=V8.tickCam,fc=new THREE.Color();
  V8.tickCam=function(dt){const w=ss(0,1,N.w),g=P.g.position,y=g.y;if(w>0&&N.on){const alvo=N.d>.42?C.y+.45:N.nivel+.42;g.y=mix(y,alvo-1.62,w);if(V8.fp>.5)g.y=y;}_tc(dt);g.y=y;if(w>0)P.g.updateMatrixWorld(true);
    const c=camera.position;if(N.on&&!V8.foto){const cima=N.nivel+.16,baixo=N.nivel-.14;N.emb=N.d>.62?1:N.d<.50?0:N.emb||0;if(V8.fp>.5)N.emb=c.y<N.nivel?1:0;if(N.emb){const y0=c.y;c.y=clamp(c.y,groundH(c.x,c.z)+.2,baixo);if(V8.fp<.5&&Math.abs(c.y-y0)>.02){_a.set(player.pos.x,C.y+.45,player.pos.z);camera.lookAt(_a);}}else c.y=Math.max(c.y,cima);camera.updateMatrixWorld();}
    N.olho&&N.olho();
    const s=N.on&&camera.position.y<N.nivel;if(s!==!!N.sub){N.sub=s;if(s)som('bolhas',.4);}surdo(s?1:0);const meu=s&&N.ver?N.ver():(N.fora&&N.fora(),false);teto.visible=muro.visible=s&&!meu;
    if(s&&!meu){const d=.05+.95*(1-(dayCycle.darkness||0)),f=scene.fog;UV.ceu.value.copy(f.color).multiplyScalar(.62);const fu=ss(0,7,N.nivel-camera.position.y);fc.setRGB(.034,.046,.032).multiplyScalar(d*mix(1.25,.45,fu));f.color.copy(fc);f.density=.092;scene.background.copy(fc);V8.aerial.hor.value.copy(fc);UV.nev.value.copy(fc);UV.den.value=.092;teto.position.set(camera.position.x,N.nivel,camera.position.z);muro.position.copy(camera.position);
      hemi.intensity*=.78;dirApaga(mix(.5,.12,fu));
      if(Math.random()<.35&&V8.particula){const a=Math.random()*TAU,r=.8+Math.random()*3;V8.particula(camera.position.x+Math.cos(a)*r,camera.position.y+(Math.random()-.5)*2,camera.position.z+Math.sin(a)*r,{l:3,v:[.05,-.02,.03],g:0,s:.012,a:.22*d,c:[.30,.34,.24]});}}};
  const luz=[];const dirApaga=k=>{if(!luz.length)scene.traverse(o=>{if(o.isDirectionalLight)luz.push(o);});for(const o of luz)o.intensity*=k;};

  /* ---- subir no píer ---- */
  if(L){const pt=t=>L.mapa(6.6-t*Math.sin(-.30),-4.2-t*Math.cos(-.30)),[X,Z]=pt(21.6);let sobe=null;
    addInteract('vila',X,Z,2.8,'Subir no píer',()=>{const[a,b]=pt(19.6);sobe={t:0,x:player.pos.x,z:player.pos.z,y:P.g.position.y,a,b};player.yaw=Math.atan2(a-player.pos.x,b-player.pos.z);som('splash',.3,1.2);som('pier',.4);},{cond:()=>N.on&&!sobe&&N.d<.4});
    const _p2=V8.poseAll;V8.poseAll=function(dt){if(sobe){player.vel.set(0,0,0);player.pos.y=_ph(sobe.a,sobe.b);const u=Math.min(1,sobe.t/1.5);player.pos.x=mix(sobe.x,sobe.a,ss(.45,1,u));player.pos.z=mix(sobe.z,sobe.b,ss(.45,1,u));}_p2(dt);if(!sobe||!(dt>0))return;sobe.t+=Math.min(dt,.05);const u=Math.min(1,sobe.t/1.5),y=_ph(sobe.a,sobe.b),k=ss(1,.6,u);
      P.g.quaternion.setFromEuler(eg.set(.55*ss(.2,.5,u)*k,player.yaw,0));P.g.position.set(player.pos.x,mix(N.nivel-1.45,y,ss(.08,.72,u)),player.pos.z);const m=P.m8;
      for(const s of[-1,1]){membro(s>0?P.armR:P.armL,s>0?P.J.elbowR:P.J.elbowL,V(s*.10,mix(.42,-.55,ss(.1,.7,u)),.38),V(s,.1,-.8),-m.elbow,-m.wrist,1,k);membro(s>0?P.legR:P.legL,s>0?P.J.kneeR:P.J.kneeL,V(s*.04,s>0?mix(-.95,-.45,ss(.35,.65,u)):-.98,s>0?.34*ss(.35,.65,u):-.1),V(s*.2,0,1),-m.knee,-m.ankle,-1,k);}
      P.g.updateMatrixWorld(true);if(u>=1){sobe=null;gota(player.pos.x,y+1,player.pos.z,12,.5);}};N.sobePier=()=>!!sobe;}
}
