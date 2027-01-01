/* ---------- V8.10 — FOGO ----------
   Toda chama do mundo num lote só, com vento, chuva, brasa, faísca e fumaça.
   A lenha acaba; a brasa fica. Uma única luz de fogo projeta sombra. */
{
  const ss=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x);},hyp=Math.hypot,LX=.957,LZ=.287,wp=new THREE.Vector3();
  const ruido=(x)=>{const i=Math.floor(x),f=x-i,h=n=>{const s=Math.sin(n*127.1)*43758.5453;return s-Math.floor(s);},u=f*f*(3-2*f);return h(i)*(1-u)+h(i+1)*u;};
  /* tremor de chama: lento e fundo, rápido e raso; nunca se repete em compasso */
  V8.treme=(s,q=.16)=>1+q*((ruido(t*3.1+s*17)-.5)*1.3+(ruido(t*9.7+s*31)-.5)*.9);

  /* ================= LOTE DE CHAMAS ================= */
  const MAX=150,q=new THREE.PlaneGeometry(1,1),G=new THREE.InstancedBufferGeometry();G.setIndex(q.index);G.setAttribute('position',q.attributes.position);G.setAttribute('uv',q.attributes.uv);
  const aO=new THREE.InstancedBufferAttribute(new Float32Array(MAX*4),4),aE=new THREE.InstancedBufferAttribute(new Float32Array(MAX*4),4);aO.setUsage(THREE.DynamicDrawUsage);aE.setUsage(THREE.DynamicDrawUsage);G.setAttribute('o',aO);G.setAttribute('e',aE);G.instanceCount=0;
  const dens={value:.01},gan={value:1},PM={transparent:true,depthWrite:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor};
  /* e = exposição ao vento, força, tipo (0 vela · 1 tocha · 2 fogo no chão), semente */
  const FM=new THREE.ShaderMaterial({...PM,uniforms:{t:V8.uTime,v:V8.uWind,dens,gan},vertexShader:`attribute vec4 o,e;uniform float t,v;varying vec2 u;varying vec4 k;varying float dz;
    void main(){u=uv;k=e;float y=position.y+.5,h=o.w*mix(.45,1.,e.y),s=e.w*6.28;
     float raj=.75+.45*sin(t*1.7+o.x*.3+s)+.25*sin(t*4.3+s*2.),w=v*e.x*raj;
     vec3 up=(viewMatrix*vec4(0.,1.,0.,0.)).xyz,ve=(viewMatrix*vec4(${LX},0.,${LZ},0.)).xyz;
     vec4 m=viewMatrix*vec4(o.xyz,1.);float alt=e.z<.5?1.7:1.5,lar=e.z<.5?.62:.95;
     m.xyz+=vec3(position.x*h*lar*(1.+w*.18),0.,0.)+up*y*h*alt*(1.-.28*min(w,1.))+ve*w*y*y*h*1.15;
     dz=-m.z;gl_Position=projectionMatrix*m;}`,
   fragmentShader:`varying vec2 u;varying vec4 k;varying float dz;uniform float t,dens,gan;
    float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5);}
    float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    void main(){vec2 p=vec2((u.x-.5)*2.,u.y);float s=k.w*31.;vec3 c;float b;
     if(k.z<.5){/* vela: gota firme, azul no pavio */
      float q=n(vec2(s,t*2.2))-.5+(n(vec2(s+9.,t*7.))-.5)*.35;p.x+=q*.38*p.y*p.y*(1.+k.x*2.);
      float w=.46*pow(max(0.,sin(3.1416*pow(clamp(p.y,0.,1.),.62))),.8)*(1.-p.y*.35);b=smoothstep(w,w*.2,abs(p.x));
      c=mix(vec3(1.,.48,.10),vec3(1.,.86,.52),smoothstep(.2,.9,b));c=mix(vec3(.10,.20,.75),c,smoothstep(.02,.24,p.y));b*=smoothstep(0.,.10,p.y)*k.y;}
     else if(k.z<1.5){/* tocha: línguas que se rasgam e se soltam na ponta */
      float tt=t*2.5+s,q=n(vec2(p.x*2.6+s,p.y*2.4-tt))*.58+n(vec2(p.x*5.6+s,p.y*5.-tt*1.7))*.30+n(vec2(p.x*11.,p.y*9.-tt*2.6))*.12;
      p.x+=(q-.5)*.95*p.y;float w=mix(.60,.05,pow(p.y,.75))*(.70+.6*q);
      b=smoothstep(w,w*.22,abs(p.x))*smoothstep(0.,.08,p.y);b*=smoothstep(.0,.30,1.02-p.y*(.62+.62*q)-(1.-k.y)*.35);
      b*=mix(1.,smoothstep(.30,.56,q),smoothstep(.35,.95,p.y));
      c=mix(vec3(.80,.10,.01),vec3(1.,.50,.11),smoothstep(.12,.62,b));c=mix(c,vec3(1.,.78,.36),smoothstep(.70,1.,b)*smoothstep(.62,.08,p.y));}
     else{/* fogo de chão: cada quadro é um feixe de línguas. O ar torce a coluna, a ponta se afia e se solta */
      float tt=t*1.55+s,y=p.y,g1=n(vec2(p.x*1.5+s,y*1.5-tt))-.5,g2=n(vec2(p.x*3.4-s,y*3.0-tt*1.55))-.5;
      p.x+=(g1*1.05+g2*.42)*(.10+y*.95);
      float q=n(vec2(p.x*6.2+s*1.7,y*1.7-tt*1.25)),q2=n(vec2(p.x*13.+s,y*4.2-tt*2.2)),q3=n(vec2(p.x*27.-s,y*8.5-tt*3.4));
      /* altura de cada língua muda ao longo da largura e do tempo */
      float X=abs(p.x)/(1.-.58*y),lim=.94*(1.-exp(-1.45*max(0.,1.-X*X*2.4)*(.16+.95*q+.20*q2+.06*q3)))*mix(.62,1.,k.y),d=lim-y;
      float pe=smoothstep(.0,.10,y+.02*q)*smoothstep(.74,.48,X);
      b=smoothstep(.0,.085+.10*(1.-y),d)*pe;/* fresta escura entre as línguas */b*=mix(1.,smoothstep(.26,.56,q*.60+q2*.34+q3*.16),smoothstep(.04,.45,y));
      float ca=clamp(d*1.15+(.22-X)*.55-(q2-.5)*.55-(q3-.5)*.34,0.,1.);/* temperatura: miolo claro, beira vermelha */
      c=mix(vec3(.62,.045,.004),vec3(1.05,.30,.030),smoothstep(.04,.30,ca));c=mix(c,vec3(1.20,.62,.15),smoothstep(.26,.58,ca));c=mix(c,vec3(1.28,.98,.52),smoothstep(.56,.92,ca));c*=.66;
      b*=mix(.16,1.,smoothstep(.02,.30,ca));
      /* o fogo azul: corpo de anil, língua de aço e o branco frio só no pé */if(k.z>2.5){c=mix(vec3(.008,.035,.42),vec3(.05,.24,.95),smoothstep(.06,.46,ca));c=mix(c,vec3(.42,.74,1.12),smoothstep(.55,.95,ca))*.62;}}
     float f=exp(-dens*dens*dz*dz);gl_FragColor=vec4(c*b*gan,b*.80)*f;
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }`});
  const lote=new THREE.Mesh(G,FM);lote.frustumCulled=false;lote.renderOrder=6;lote.userData.keep=true;scene.add(lote);V8.loteFogo=lote;/* Lumia desenha só o corpo e as chamas dele */

  /* ================= FUMAÇA E FAÍSCA ================= */
  const NS=8,NF=20,NK=26,N=NS*(NF+NK),pa=new Float32Array(N*3),S=Array.from({length:NS},()=>new THREE.Vector4(0,-900,0,0)),AZ=new Float32Array(NS),K=Array.from({length:NS},()=>new THREE.Vector4());
  V8.fogoU.S.value=S;V8.fogoU.AZ.value=AZ;const FK=V8.fogoU.FK.value;
  for(let i=0,n=0;i<NS;i++)for(let j=0;j<NF+NK;j++,n++){pa[n*3]=i;pa[n*3+1]=j<NF?(j+.5)/NF:Math.random();pa[n*3+2]=j<NF?0:1;}
  const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(pa,3));
  const ceu={value:new THREE.Color()},alt={value:700};
  /* K = fumaça, faísca, exposição, chuva virando vapor */
  const SM=new THREE.ShaderMaterial({...PM,uniforms:{t:V8.uTime,v:V8.uWind,dens,S:{value:S},K:{value:K},AZ:{value:AZ},h:alt,ceu},vertexShader:`uniform float t,v,h,dens;uniform vec4 S[${NS}],K[${NS}];uniform float AZ[${NS}];varying vec4 c;varying float tp,az;varying vec2 dr;
     float r(float n){return fract(sin(n*91.7)*4758.5);}
     void main(){int i=int(position.x+.5);vec4 s=S[i],k=K[i];az=AZ[i];float a=position.y,w=v*k.z;tp=position.z;vec3 p=s.xyz;float H=max(.3,s.w),sz;dr=vec2(0.,1.);vec3 p2=p;
      if(tp<.5){float q=fract(a+t*.045*(1.+r(a)*.3)),e=r(a*7.+position.x);p+=vec3(sin(q*7.+e*6.+t*.3)*.22*q,H*1.1+q*(7.+e*2.)*(1.-.45*min(1.,w)),cos(q*6.+e*5.)*.22*q)+vec3(${LX},0.,${LZ})*w*q*(3.+q*6.);
       sz=H*(.45+q*2.6);c=vec4(1.-smoothstep(0.,.16,q),k.w,0.,k.x*smoothstep(0.,.10,q)*(1.-q)*(1.-q)*.30);}
      else{float vd=.45+r(a)*.5,q=fract(a*13.+t*vd),n=floor(a*13.+t*vd),e=r(a+n*.17),g=r(a*3.+n*.31);
       float q2=q+.035;vec3 W=vec3(${LX},0.,${LZ})*w*H*2.6;
       p+=vec3((e-.5)*H*.50+sin(q*7.+e*20.)*.20*q,H*.30+q*H*(1.5+g*2.6),(g-.5)*H*.50+cos(q*6.+g*20.)*.20*q)+W*q*q;
       p2+=vec3((e-.5)*H*.50+sin(q2*7.+e*20.)*.20*q2,H*.30+q2*H*(1.5+g*2.6),(g-.5)*H*.50+cos(q2*6.+g*20.)*.20*q2)+W*q2*q2;
       vec2 dv=(viewMatrix*vec4(p2-p,0.)).xy;dr=dv/max(length(dv),1e-4);
       sz=(.055+.05*e)*(1.-q*.45);float viva=step(1.-k.y,r(e*5.+g));c=vec4(q,0.,0.,viva*smoothstep(1.,.55,q)*(.55+.45*sin(t*23.+e*40.))*step(.02,s.w));}
      vec4 m=viewMatrix*vec4(p,1.);float d=-m.z;c.a*=exp(-dens*dens*d*d)*smoothstep(.4,1.6,d);gl_PointSize=s.w<=0.||c.a<.004?0.:min(tp<.5?260.:26.,max(tp<.5?1.:3.,sz*h/max(.3,d)));gl_Position=s.w<=0.?vec4(2.,2.,2.,1.):projectionMatrix*m;}`,
   fragmentShader:`uniform vec3 ceu;varying vec4 c;varying float tp,az;varying vec2 dr;void main(){vec2 pc=gl_PointCoord-.5;float r=length(pc);if(tp<.5){float a=c.a*smoothstep(.5,.0,r);vec3 f=ceu*mix(.62,1.5,c.y)+mix(vec3(.55,.20,.05),vec3(.06,.16,.42),az)*c.x*.28;gl_FragColor=vec4(f*a,a);}else{/* risco curto na direção do voo; nasce claro e morre vermelho */pc.y=-pc.y;float al=dot(pc,dr),la=dot(pc,vec2(-dr.y,dr.x)),a=c.a*smoothstep(.5,.15,abs(al))*smoothstep(.13,.02,abs(la));gl_FragColor=vec4(mix(mix(vec3(2.6,1.25,.35),vec3(1.5,.22,.02),smoothstep(.1,.8,c.x)),vec3(.30,.85,1.9),az)*a,0.);}
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }`});
  const pts=new THREE.Points(pg,SM);pts.frustumCulled=false;pts.renderOrder=5;pts.userData.keep=true;scene.add(pts);

  /* ================= BRASA ================= */
  /* leito: carvão rachado, com o calor vivo nas frestas; o vento aviva */
  const bG=new THREE.InstancedBufferGeometry();{const g=new THREE.CircleGeometry(1,28),P_=[],U_=[];const rg=new THREE.RingGeometry(0,1,26,5),p=rg.attributes.position;for(let k=0;k<p.count;k++){const x=p.getX(k),y=p.getY(k),d=hyp(x,y);P_.push(x,(1-d*d)*.20+(d<.95?(V8.noise(x*7+3,y*7+9)-.5)*.16:0),-y);U_.push(x,y);}bG.setIndex(rg.index);bG.setAttribute('position',new THREE.Float32BufferAttribute(P_,3));bG.setAttribute('uv',new THREE.Float32BufferAttribute(U_,2));}
  const aB=new THREE.InstancedBufferAttribute(new Float32Array(NS*4),4),aK=new THREE.InstancedBufferAttribute(new Float32Array(NS*2),2);bG.setAttribute('o',aB);bG.setAttribute('k',aK);bG.instanceCount=0;
  const bra=new THREE.Mesh(bG,new THREE.ShaderMaterial({uniforms:{t:V8.uTime,v:V8.uWind,dens,gan,nev:{value:scene.fog.color}},vertexShader:`attribute vec4 o;attribute vec2 k;varying vec2 u,q;varying float dz;void main(){u=uv;q=k;vec4 m=viewMatrix*vec4(o.xyz+position*o.w,1.);dz=-m.z;gl_Position=projectionMatrix*m;}`,
   fragmentShader:`uniform float t,v,dens,gan;uniform vec3 nev;varying vec2 u,q;varying float dz;vec2 h2(vec2 p){return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5);}
    void main(){float r=length(u);vec2 p=u*9.5+q.y*13.+vec2(sin(u.y*17.+u.x*9.),sin(u.x*19.-u.y*7.))*.42,i=floor(p),f=fract(p);float a=9.,b=9.,id=0.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=vec2(x,y),o=h2(i+g),d=g+o-f;float l=dot(d,d);if(l<a){b=a;a=l;id=o.x;}else if(l<b)b=l;}
     float fr=1.-smoothstep(.0,.20,sqrt(b)-sqrt(a)),pul=.62+.38*sin(t*(.6+id)+id*40.)+v*.35*sin(t*3.+u.x*4.);
     float cal=q.x*smoothstep(1.05,.25,r+id*.25)*clamp(pul,0.,1.4);
     float az=step(5.,q.y);vec3 c=mix(vec3(.006,.005,.005),vec3(.034,.031,.030),smoothstep(.25,.0,a)*id)*(.5+nev*3.);c+=(mix(vec3(1.5,.16,.01),vec3(.02,.20,1.15),az)*(fr*1.1+smoothstep(.45,.9,id)*.7)+mix(vec3(1.2,.50,.05),vec3(.30,.75,1.2),az)*fr*fr)*cal*gan;
     gl_FragColor=vec4(c,1.);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
     gl_FragColor.rgb=mix(gl_FragColor.rgb,nev,1.-exp(-dens*dens*dz*dz));
    }`}));bra.frustumCulled=false;bra.userData.keep=true;scene.add(bra);

  /* ================= FONTES ================= */
  /* f: {x,y,z,h,tipo,exp,forca,fumo,brasa,o(objeto que a carrega),id} */
  const fontes=[];V8.chama=f=>{f.s=f.s??fontes.length*.37%1;f.exp=f.exp??1;f.tipo=f.tipo??2;fontes.push(f);return f;};
  V8.fontesFogo=fontes;
  const visto=new WeakSet(),some=o=>{o.layers.mask=0;};
  const cobre=(x,z)=>{try{return !!terrainAt('vila',x,z).shelter;}catch(e){return false;}};
  function adota(){for(const m of torchFlames){if(visto.has(m)||!m.geometry)continue;visto.add(m);const g=m.geometry,p=g.parameters||{};
    if(/^Cone/.test(g.type)){some(m);const h=p.height||.6;V8.chama({o:m,dy:-h*.5,h:h*(h<.7?1.05:.86),tipo:h<.7?1:2,fumo:h>1?.8:h<.7?.22:0,brasa:h>.8,dono:m.parent!==scene?m.parent:null});}
    else if(/^Sphere/.test(g.type)&&m.material===candleMat){const f=p.radius<.03;/* vela fina, chama fina, rente à cera */some(m);V8.chama({o:m,dy:f?-.026:-.075,h:f?.062:.15,tipo:0,exp:.25});}}}
  some(flame);some(flameIn);for(const c of bonfire.children)if(c.isPoints)some(c);
  for(const c of handTorch.children)if(c.isPoints)some(c);for(const c of beltTorch.children)if(c.isPoints)some(c);
  /* as chamas da lagoa, dos abrigos e do caldeirão passam para este lote */
  {const a=V8.chamas.geometry.attributes.o;for(let i=0;i<a.count;i++)V8.chama({x:a.getX(i),y:a.getY(i),z:a.getZ(i),h:a.getW(i),tipo:2,fumo:i===2?0:.5,brasa:true});some(V8.chamas);}
  for(const c of handTorch.children)if(c.isMesh&&c.layers.mask){c.material=new THREE.MeshStandardMaterial({color:/Cyl/.test(c.geometry.type)&&c.position.y>.5?0x0c0806:0x2a1c12,roughness:1});}
  let mao=null;for(const o of scene.children)if(o!==V8.chamas&&o.material===V8.chamas.material){mao=o;some(o);}

  /* ================= LENHA ================= */
  const luzDe=g=>g.children.find(c=>c.isPointLight),FO=V8.fogueiras=[];
  const fog=(id,x,z,g,h,piso,max,li,o={})=>{const f={id,x,z,g,h,piso,max,li,base:li?li.intensity:0,u:max*.5,k:1,...o};FO.push(f);return f;};
  fireLight.distance=15;fireLight.position.y=.8;const praca=fog('praca',0,0,bonfire,.9,.20,12,fireLight,{u:12,povo:true});V8.chama({x:0,y:bonfire.position.y+.12,z:0,h:.9,tipo:2,fumo:1,brasa:true,fo:praca,corpo:4});
  for(const b of BONFIRES){const g=scene.children.find(c=>c.isGroup&&c!==bonfire&&Math.abs(c.position.x-b.x)<.01&&Math.abs(c.position.z-b.z)<.01&&luzDe(c));if(g)fog(b.name,b.x,b.z,g,1.05,.30,10,luzDe(g),{u:2.5});}
  /* pedra de rio e tora queimada no lugar das formas facetadas */
  const M4=(x,y,z,rx=0,ry=0,rz=0,sx=1,sy=1,sz=1)=>new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz)),new THREE.Vector3(sx,sy,sz)),V=(x,y,z)=>new THREE.Vector3(x,y,z);
  const entre=(a,b,r0,r1,n=7)=>{const d=b.clone().sub(a),l=d.length();return[new THREE.CylinderGeometry(r1,r0,l,n),new THREE.Matrix4().compose(a.clone().add(b).multiplyScalar(.5),new THREE.Quaternion().setFromUnitVectors(V(0,1,0),d.normalize()),V(1,1,1))];};
  function lareira(g,r,tripe,seed){const fer=[];
    for(const c of [...g.children])if(c.isMesh&&/^(Dodeca|Box|Cylinder)/.test(c.geometry.type)&&c.position.y<.6&&hyp(c.position.x,c.position.z)<1.4)g.remove(c);if(g===bonfire)g.remove(swordFire);
    const cf=V8.corpoFogueira(r,seed,{alt:tripe?undefined:V8.chaoFogueira(g.position.x,g.position.z,g.position.y)});g.add(cf);
    if(tripe){for(let i=0;i<3;i++){const a=i*2.094+.6;fer.push([...entre(V(Math.cos(a)*r*1.12,0,Math.sin(a)*r*1.12),V(Math.cos(a)*-.04,2.25,Math.sin(a)*-.04),.026,.020,6),.8]);}
      for(let i=0;i<7;i++)fer.push([new THREE.TorusGeometry(.030,.009,5,10),M4(0,2.17-i*.052,0,0,i%2*1.571,0,.75,1.25,1),.8]);
      const pf=[[0,.0],[.16,.015],[.27,.09],[.315,.22],[.29,.34],[.25,.39],[.275,.425],[.255,.42],[.23,.385],[.27,.33],[.29,.22],[.25,.11],[.14,.045],[0,.035]].map(p=>new THREE.Vector2(p[0],p[1]));fer.push([new THREE.LatheGeometry(pf,24),M4(0,1.30,0),.42]);fer.push([new THREE.TorusGeometry(.25,.010,5,20,3.1416),M4(0,1.70,0,0,.5,0,1,.48,1),.8]);}
    const o=[cf];for(const[L,m]of[[fer,V8.ferroM]])if(L.length){const q=V8.junta(L,m,'fogo');scene.remove(q);q.castShadow=q.receiveShadow=true;g.add(q);o.push(q);}return o;}
  {let i=7;for(const f of FO){f.pecas=lareira(f.g,f.povo?1.05:.92,f.povo,i+=13);/* a da praça na escala de gente: tripé na altura do peito, panela na cintura */if(f.povo)for(const q of f.pecas)q.scale.setScalar(.7);if(f.li){f.li.userData.sombra=true;f.base=Math.min(7.5,f.base*.82);f.li.position.y=1.15;}}}
  V8.forcaFogo=f=>f.u>0?f.piso+(1-f.piso)*ss(0,2.4,f.u):f.piso>0?f.piso:.20*ss(-2,0,f.u);
  const estado=f=>f.k>.8?'chama alta':f.k>.5?'fogo firme':f.k>.24?'fogo baixo':f.k>.02?'só brasa':'apagada';V8.estadoFogo=estado;
  V8.poeLenha=f=>{if((player.goods.lenha||0)<1){flashPrompt('Sem lenha. O monte fica no bosque, a oeste.');return false;}if(f.u>f.max-1){flashPrompt('Não cabe mais lenha.');return false;}
    player.goods.lenha--;f.u=Math.min(f.max,Math.max(0,f.u)+3.5);f.sobe=1;V8.som('galho',f.x,f.z,{v:.5,legenda:'a lenha estala'});flashPrompt('A lenha pegou.');return true;};
  let hora=null,horaR=null;
  function queima(dt){const h=dayCycle.hour;if(hora===null)hora=h;let dh=h-hora;if(dh<-12)dh+=24;if(dh<0||dh>12)dh=0;hora=h;const w=weather.cur;
    /* a lenha queima em horas do ritmo do dia antigo (05b); a hora do mundo só decide quando a vila alimenta */const hr=V8.agoraR()*24;if(horaR===null)horaR=hr;let d=hr-horaR;if(d<0||d>12)d=0;horaR=hr;
    for(const f of FO){const chu=1+w.rainAmt*1.6+w.wind*.35+w.storm*1.5;f.u=Math.max(f.piso>0?0:-2,f.u-d*chu);
      /* a vila não deixa a fogueira da praça morrer: alimenta ao anoitecer e ao amanhecer */
      if(f.povo&&(dh>0&&(h-dh<18&&h>=18||h-dh<6&&h>=6)||d>0&&f.u<1.2))f.u=f.max;
      const alvo=V8.forcaFogo(f)*Math.max(.34,1-w.rainAmt*.5-w.storm*.15);f.k+=(alvo-f.k)*Math.min(1,dt*.8);f.sobe=Math.max(0,(f.sobe||0)-dt*.6);
      if(f.li){f.li.intensity=f.base*f.k*V8.treme(f.x*.13+f.z*.07+.4);const X=f.solta?f.x:0,Z=f.solta?f.z:0;f.li.position.x=X+(ruido(t*4+f.x)-.5)*.10;f.li.position.z=Z+(ruido(t*4.6+f.z+9)-.5)*.10;}}}
  V8.fogoPerto=(x,z,r=3.6)=>{let m=0;for(const f of FO)if(f.vivo!==false)m=Math.max(m,f.k*ss(r*1.35,r*.7,hyp(x-f.x,z-f.z)));return m;};
  const _pf=V8.pertoFogo;V8.pertoFogo=()=>_pf()||FO.some(f=>f!==praca&&f.k>.12&&hyp(player.pos.x-f.x,player.pos.z-f.z)<1.6+f.k*2.4);

  /* ---- o menu da fogueira ganha a lenha ---- */
  const aqui=()=>FO.find(f=>hyp(f.x-bfSpot.x,f.z-bfSpot.z)<1);
  const _ob=openBonfire;openBonfire=function(){_ob();const f=aqui();if(!f)return;const el=document.getElementById('bfSub');el.textContent+=' · '+estado(f);const b=document.createElement('button');b.className='bfBtn';b.innerHTML='<span class="ic">≡</span><span><b>Pôr lenha</b><small>Você tem '+(player.goods.lenha||0)+'. Fogo alto aquece mais longe e segura o escuro.</small></span>';b.onclick=()=>{V8.poeLenha(f);openBonfire();};const L=document.getElementById('bfList');L.insertBefore(b,L.lastElementChild);};

  /* ---- acampamento: o fogo é de quem o alimenta ---- */
  let fc=null;
  function ligaCamp(u){if(fc)FO.splice(FO.indexOf(fc),1);for(let i=interactables.length-1;i>=0;i--)if(interactables[i].campo&&interactables[i].campo!==camp)interactables.splice(i,1);
    fc=fog('campo',camp.x,camp.z,camp.g,.95,0,9,luzDe(camp.g),{u});const it=interactables[interactables.length-1];it.campo=camp;const dorme=it.fn;fc.it=it;fc.k=.1;fc.pecas=lareira(camp.g,.62,false,Math.round(camp.x*7+camp.z)+99);fc.li.userData.sombra=true;fc.base=5.5;fc.li.position.y=1.15;
    for(const c of camp.g.children){const p=c.geometry&&c.geometry.parameters;if(c.isMesh&&/^Cone/.test(c.geometry.type)){visto.add(c);some(c);}}
    for(let i=fontes.length-1;i>=0;i--)if(fontes[i].campo)fontes.splice(i,1);V8.chama({x:camp.x,y:camp.g.position.y+.10,z:camp.z,h:.95,tipo:2,fumo:.9,brasa:true,fo:fc,campo:true,corpo:3});
    it.fn=()=>{if(fc.u<1)return V8.poeLenha(fc)&&saveGame();dorme();};V8.sweep();}
  const _mc=makeCamp;makeCamp=function(){const a=camp;_mc();if(camp&&camp!==a){ligaCamp(6);saveGame();}};
  const tc=()=>{if(fc)fc.it.label=fc.u<1?'Pôr lenha ('+estado(fc)+')':'Descansar no acampamento · '+estado(fc);};
  const _se=V8.saveExtra;V8.saveExtra=()=>({..._se(),fogo:{u:Object.fromEntries(FO.filter(f=>f!==fc).map(f=>[f.id,+f.u.toFixed(2)])),campo:camp&&fc?[+camp.x.toFixed(1),+camp.z.toFixed(1),+fc.u.toFixed(2)]:null,molh:+(molh>0?molh:0).toFixed(1)}});
  const _ax=V8.applyExtra;V8.applyExtra=v=>{_ax(v);const g=v.fogo||{},n=(x,a,b,p)=>Number.isFinite(x)?clamp(x,a,b):p;hora=null;molh=n(g.molh,0,60,0);for(const f of FO)if(f!==fc)f.u=n((g.u||{})[f.id],0,f.max,f.povo?f.max:2.5);
    if(camp){scene.remove(camp.g);for(let i=interactables.length-1;i>=0;i--)if(interactables[i].campo)interactables.splice(i,1);for(let i=fontes.length-1;i>=0;i--)if(fontes[i].campo)fontes.splice(i,1);if(fc)FO.splice(FO.indexOf(fc),1);camp=null;fc=null;}
    if(Array.isArray(g.campo)&&g.campo.every(Number.isFinite)){ergueCamp(clamp(g.campo[0],-4000,4000),clamp(g.campo[1],-4000,4000));ligaCamp(n(g.campo[2],-2,9,0));}};

  /* ================= TOCHA ================= */
  /* frio, chuva e vento atrasam a mão; água apaga, e o pano molhado precisa secar */
  let molh=0,fT=0,antes=false,pega=0;
  const _fz=V8.faz;V8.faz=function(txt,dur,fim,som,passo){if(txt==='acendendo a tocha'){if(molh>0){flashPrompt('O pano está encharcado. Seque perto de um fogo.');return;}const fora=player.zone==='vila'&&!(player.terrain&&player.terrain.shelter),w=weather.cur,perto=V8.fogoPerto(player.pos.x,player.pos.z,3)>.15;
      if(!perto)dur+=(.5+ss(45,90,player.cold)*1.1+(fora?w.rainAmt*.9+w.wind*.35:0))*(V8.fogoMao?V8.fogoMao.demora():1);pega=dur;if(!perto&&player.cold>60)txt='a mão treme';}
    return _fz.call(this,txt,dur,fim,som,passo);};
  V8.tochaMolhada=()=>molh;
  V8.denuncia=e=>player.lit&&player.zone==='vila'&&dayCycle.isNight?1.5:1;
  function tocha(dt){const on=player.torchOn&&player.torch>0;if(player.swimming&&!V8.cena&&(on||antes)&&!(V8.naoApaga&&V8.naoApaga())){player.torchOn=false;molh=45;V8.som('apaga',player.pos.x,player.pos.z,{v:.8,prio:2,legenda:'a tocha se afoga'});flashPrompt('A água levou o fogo. O pano precisa secar.');}
    if(molh>0&&!player.swimming){molh-=dt*(1+9*V8.fogoPerto(player.pos.x,player.pos.z,4));if(molh<=0){molh=0;if(player.torch>0)flashPrompt('O pano da tocha secou.');}}
    antes=player.torchOn&&player.torch>0;pega=Math.max(0,pega-dt);
    const lit=player.lit;fT+=((lit?1:0)-fT)*Math.min(1,dt*(lit?2.6:9));}
  const _ut=updateTorch;updateTorch=function(dt){_ut(dt);const w=weather.cur,ex=player.zone==='vila'&&!(player.terrain&&player.terrain.shelter)?1:.12;
    /* nos últimos vinte segundos a luz míngua: dá para ver o fim chegando */
    playerLight.intensity*=.52*fT*(.45+.55*ss(0,20,player.torch))*V8.treme(5.3,.22+w.wind*ex*.22);};

  /* ================= QUADRO ================= */
  let sel=[],sT=0,nF=0;
  const pos=f=>{if(f.o){f.o.getWorldPosition(wp);return wp.set(wp.x,wp.y+f.dy,wp.z);}return wp.set(f.x,f.y,f.z);};
  const mostra=o=>{for(let p=o;p;p=p.parent){if(p===scene)return true;if(!p.visible)return false;}return false;};
  function escolhe(){adota();const L=[],fy=P.g.position.y,x=player.pos.x,z=player.pos.z;
    for(const f of fontes){pos(f);const d=hyp(wp.x-x,wp.z-z);f.px=wp.x;f.py=wp.y;f.pz=wp.z;if(Math.abs(wp.y-fy)>45||d>(f.tipo===0?30:f.h>.7?260:90)||f.o&&!mostra(f.o))continue;if(f.ab===undefined)f.ab=f.o&&wp.y>-8&&wp.y<60&&player.zone==='vila'&&cobre(wp.x,wp.z)?.15:1;f.d=d-(f.h>.7?14:0);L.push(f);}
    L.sort((a,b)=>a.d-b.d);sel=L.slice(0,110);
    /* oito lugares de fumaça, faísca e brasa para os fogos que importam */
    const B=sel.filter(f=>f.tipo===2||f.fumo).slice(0,NS-1);for(let i=0;i<NS;i++){const f=B[i];if(i===NS-1)break;S[i].w=0;AZ[i]=f&&f.azul?1:0;FK[i]=f&&f.tipo>=2?Math.min(1,forca(f)):0;if(f){const k=forca(f),fora=player.zone==='vila'?1:0;S[i].set(f.px,f.py,f.pz,f.h*Math.max(.4,k));K[i].set((f.fumo||0)*fora*(.45+.55*k+weather.cur.rainAmt*.6),f.so?0:f.tipo===2?.30+.55*k:.22,f.exp*f.ab*fora,weather.cur.rainAmt*.5);}}
    let n=0;for(const f of B)if(f.brasa){aB.setXYZW(n,f.px,f.py-(f.fo?.12:.02),f.pz,f.h*(f.fo?.52:.40));aK.setXY(n++,0,f.s+(f.azul?10:0));}bG.instanceCount=n;aB.needsUpdate=true;bra.userData.B=B;}
  const forca=f=>f.fo?f.fo.k:f.forca?f.forca():f.ab<1?1:Math.max(.5,1-weather.cur.rainAmt*.42*f.exp);
  /* fogueira sem luz própria não clareava nem a pedra em volta: cada uma ganha a sua, na fila das vagas */
  const ilumina=()=>{for(const f of FO)if(!f.li){const l=f.li=new THREE.PointLight(0xff7a2c,0,17,1.7);f.ly=(f.y0??floorYAt('vila',f.x,f.z))+1.15;l.position.set(f.x,f.ly,f.z);l.userData.sombra=true;l.userData.keep=true;V8.regLuz(l);scene.add(l);f.solta=true;f.base=5.5;}};
  V8.tickFogo=function(dt){ilumina();queima(dt);tocha(dt);tc();if((sT-=dt)<=0||dt===0&&!nF){sT=.25;escolhe();}
    const fora=player.zone==='vila';dens.value=scene.fog.density;gan.value=.92/Math.pow(Math.max(.4,renderer.toneMappingExposure),.85);alt.value=renderer.domElement.height/(2*Math.tan(camera.fov*Math.PI/360));ceu.value.copy(scene.fog.color);
    let n=0;for(const f of sel){const k=forca(f);if(k<.05)continue;const ex=f.exp*f.ab*(fora?1:0);
      /* fogo grande tem corpo: línguas em volta do centro, cada uma no seu tempo */
      const c=k<.24?1:f.corpo?f.corpo+2:f.h>.8?4:f.tipo===2?2:1;for(let j=0;j<c&&n<MAX-2;j++,n++){const a=j*2.4+f.s*6,r=c>1?f.h*[.02,.16,.20,.15,.21,.17][j]:0,h=f.h*(c>1?[1.06,.84,.66,.92,.54,.72][j]:1)*(k<.24?.42:1)*(1+(f.fo&&f.fo.sobe||0)*.3);aO.setXYZW(n,f.px+Math.cos(a)*r,f.py+h*.02,f.pz+Math.sin(a)*r,h);aE.setXYZW(n,ex,clamp(k,0,1),f.azul?3:f.tipo,(f.s+j*.29)%1);}}
    nF=n;const C=bra.userData.B;if(C){let i=0;for(const f of C)if(f.brasa){const k=forca(f);aK.setX(i++,k<.02?0:.45+.75*Math.sqrt(Math.max(0,k)));}aK.needsUpdate=true;}};
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);V8.tickFogo(dt);};
  const _ts=V8.tickShadow;V8.tickShadow=function(){_ts();V8.chamaMao();};V8.chamaMao=()=>{let n=nF;
    /* a tocha carregada entra por último, já na mão do quadro */
    if(mao&&mao.visible&&fT>.03){const a=mao.geometry.attributes.o,k=fT*(.5+.5*ss(0,20,player.torch)),ex=player.zone==='vila'&&!(player.terrain&&player.terrain.shelter)?.9:.1,an=hyp(player.vel.x,player.vel.z);aO.setXYZW(n,a.getX(0),a.getY(0),a.getZ(0),a.getW(0)*1.12);aE.setXYZW(n++,ex+an*.03,k,1,.71);S[NS-1].set(a.getX(0),a.getY(0)+.05,a.getZ(0),.42*k);K[NS-1].set(player.zone==='vila'?.28:0,.34,ex,0);}else S[NS-1].w=0;
    G.instanceCount=n;aO.needsUpdate=aE.needsUpdate=true;};

  /* ---- sombra do fogo: só gente, bicho e peça perto, desenhados à parte da sombra do sol ---- */
  {const p=V8.luzSombra,l=p.l,sm=renderer.shadowMap,r0=sm.render;l.castShadow=true;l.shadow.mapSize.set(256,256);l.shadow.camera.near=.25;l.shadow.camera.far=12;l.shadow.bias=-.012;l.shadow.normalBias=.03;l.shadow.radius=2.5;l.shadow.autoUpdate=false;l.shadow.needsUpdate=true;
    /* o filtro original lê o cubo nove vezes em todo pixel; aqui são três, e nenhuma fora do alcance ou com a luz apagada */
    {const C=THREE.ShaderChunk,k='shadowmap_pars_fragment',i=C[k].indexOf('float getPointShadow('),j=C[k].lastIndexOf('#endif');if(i>0)C[k]=C[k].slice(0,i)+`float getPointShadow(sampler2D m,vec2 ms,float bias,float rad,vec4 sc,float n,float f){vec3 l=sc.xyz;float d2=dot(l,l);if(d2>f*f*.72)return 1.;float d=sqrt(d2),dp=(d-n)/(f-n)+bias;vec3 b=l/d;vec2 tx=vec2(1.)/(ms*vec2(4.,2.)),o=vec2(-1.,1.)*rad*tx.y;
       float s=(texture2DCompare(m,cubeToUV(b+o.xyy,tx.y),dp)+texture2DCompare(m,cubeToUV(b+o.yxx,tx.y),dp)+texture2DCompare(m,cubeToUV(b,tx.y),dp))*.3333;return mix(s,1.,smoothstep(.45,.72,d2/(f*f)));}
`+C[k].slice(j);}
    /* tocha apagada ou longe demais sai antes da conta de distância e de queda: de dia as seis vagas custavam 3 a 4 ms por quadro */
    {const C=THREE.ShaderChunk,k='lights_pars_begin',a='vec3 lVector = pointLight.position - geometryPosition;';V8.luzFora=C[k].includes(a);C[k]=C[k].replace(a,a+'if(pointLight.color.r+pointLight.color.g+pointLight.color.b<=0.||(pointLight.distance>0.&&dot(lVector,lVector)>pointLight.distance*pointLight.distance)){light.direction=vec3(0.,1.,0.);light.color=vec3(0.);light.visible=false;return;}');}
    /* luz que não chega não é calculada: o original faz a conta inteira das seis tochas em todo pixel */
    {const C=THREE.ShaderChunk,k='lights_fragment_begin';C[k]=C[k].replace(/(\n\s*)RE_Direct\( directLight/g,'$1if(directLight.color.r+directLight.color.g+directLight.color.b>.0004)RE_Direct( directLight');V8.luzCurta=(C[k].match(/>.0004\)RE_Direct/g)||[]).length;}
    /* sombra do sol: se os quatro cantos e o meio concordam, não há borda ali e as outras onze leituras são jogadas fora */
    {const C=THREE.ShaderChunk,k='shadowmap_pars_fragment',i=C[k].indexOf('SHADOWMAP_TYPE_PCF_SOFT'),j=C[k].indexOf('shadow = (',i),m=C[k].indexOf('#elif',j);if(i>0&&j>0&&m>0)C[k]=C[k].slice(0,j)+`float z5=shadowCoord.z,s5=texture2DCompare(shadowMap,uv+vec2(-dx,-dy),z5)+texture2DCompare(shadowMap,uv+vec2(2.*dx,-dy),z5)+texture2DCompare(shadowMap,uv+vec2(-dx,2.*dy),z5)+texture2DCompare(shadowMap,uv+2.*texelSize,z5)+texture2DCompare(shadowMap,uv,z5);
       if(s5<.5)shadow=0.;else if(s5>4.5)shadow=1.;else `+C[k].slice(j);V8.sombraCurta=i>0&&j>0&&m>0;}
    const raiz_={visible:true,isMesh:false,isLine:false,isPoints:false,layers:new THREE.Layers(),children:[]};raiz_.layers.enableAll();let vez=0,lT=0,feito=false;V8.sombraFogo={on:true,n:0,raiz:raiz_,extra:[]};
    const lista=()=>{const C=raiz_.children;C.length=0;const ok=g=>{if(!g||!g.visible||g.parent===null)return;g.getWorldPosition(wp);if(hyp(wp.x-l.position.x,wp.z-l.position.z)<11)C.push(g);};ok(P.g);const zn=player.zone;for(const v of villagers)ok(v.g);for(const v of residents)ok(v.g);for(const e of enemies)if(!e.gone)ok(e.k&&e.k.g);for(const a of lifeAnimals)ok(a.g);for(const e of V8.sombraFogo.extra)if(e.zona===undefined||e.zona===zn)ok(e);C.length=Math.min(C.length,14);};
    sm.render=function(L,s,c){r0.call(sm,L,s,c);if(s!==scene||c!==camera||!V8.sombraFogo.on)return;if(!p.src||l.intensity<.05){if(feito)return;}vez++;if(feito&&vez%2)return;if(!feito||(lT-=1)<=0){lT=8;lista();}
      /* as pedras e toras da própria fogueira não entram: a luz nasce dentro delas */
      const a=sm.autoUpdate,n=sm.needsUpdate;l.updateMatrixWorld();l.shadow.needsUpdate=true;sm.needsUpdate=true;r0.call(sm,[l],raiz_,c);sm.autoUpdate=a;sm.needsUpdate=n&&false;V8.sombraFogo.n=raiz_.children.length;feito=true;};}

  /* o fogo aceso por perto se ouve: acampamento e fogueiras longe da praça */
  const _ua=updateAmbient;updateAmbient=function(dt){_ua(dt);const L=realAudio.loops&&realAudio.loops.fire;if(!L||player.zone!=='vila'||V8.nado&&V8.nado.sub>.5)return;let m=0;for(const f of FO)if(f!==praca)m=Math.max(m,f.k*(1-hyp(player.pos.x-f.x,player.pos.z-f.z)/13));if(m>0)L.g.gain.setTargetAtTime(m*.42,audioCtx.currentTime,.5);};
}
