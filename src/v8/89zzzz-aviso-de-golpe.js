/* ---------- V8.89zzzz — AVISO DE GOLPE (PROTÓTIPO) ----------
   Proposta em docs/AVISO-DE-GOLPE.md. O corpo continua sendo o aviso de todo golpe (regra 1 da ficha):
   o sinal só aparece quando a resposta certa NÃO é bloquear, e dura exatamente o preparo do golpe.
     lampejo  ponto de luz fria na ponta da arma: dá para aparar. O brilho chega ao máximo no instante do golpe.
     brasa    o gume esquenta em vermelho e a fresta do elmo acende: não bloqueie (pesado, quebra guarda, atrasado).
     chão     cinza escura que se enche até a borda no instante do impacto: saia de cima (investida, golpe de área).
     borda    quem ataca fora da tela deixa um arco fino na beira dela, da cor do sinal.
   Sem barra, sem texto, sem ícone na HUD. Ligado ao Cavaleiro Errante; outra luta entra com V8.avisoGolpe.liga(fonte).
   Modo: localStorage 'b-aviso' = 'forte' | 'sutil' | 'nao'. Console: aviso forte|sutil|nao. */
{
  const H=Math.hypot,V=(x,y,z)=>new THREE.Vector3(x,y,z),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),RG=V8.REGUA||1;
  const ss=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);};
  let MODO=(()=>{try{return localStorage.getItem('b-aviso')||'forte';}catch(e){return'forte';}})();
  const FORCA={forte:1,sutil:.6,nao:0};

  /* ================= TEXTURAS ================= desenhadas aqui: nenhuma foto nova */
  const tela=(n,f)=>{const c=document.createElement('canvas');c.width=c.height=n;f(c.getContext('2d'),n);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;};
  /* estrela de quatro raios, o eixo vertical mais longo: luz batendo no gume */
  const ESTRELA=tela(256,(g,n)=>{const m=n/2;g.globalCompositeOperation='lighter';
    const raio=(w,l,a)=>{g.save();g.translate(m,m);g.rotate(a);const r=g.createLinearGradient(0,-l,0,l);r.addColorStop(0,'rgba(255,255,255,0)');r.addColorStop(.5,'rgba(255,255,255,1)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.beginPath();g.moveTo(0,-l);g.quadraticCurveTo(w,0,0,l);g.quadraticCurveTo(-w,0,0,-l);g.fill();g.restore();};
    raio(7,m*.98,0);raio(6,m*.70,Math.PI/2);raio(2.5,m*.38,Math.PI/4);raio(2.5,m*.38,-Math.PI/4);
    const c=g.createRadialGradient(m,m,0,m,m,m*.32);c.addColorStop(0,'rgba(255,255,255,1)');c.addColorStop(.25,'rgba(255,255,255,.75)');c.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=c;g.fillRect(0,0,n,n);});
  const BRASA=tela(128,(g,n)=>{const m=n/2,c=g.createRadialGradient(m,m,0,m,m,m);c.addColorStop(0,'rgba(255,255,255,1)');c.addColorStop(.18,'rgba(255,255,255,.85)');c.addColorStop(.5,'rgba(255,255,255,.22)');c.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=c;g.fillRect(0,0,n,n);});
  const brilho=(tex,cor)=>new THREE.SpriteMaterial({map:tex,color:cor,blending:THREE.AdditiveBlending,transparent:true,depthTest:false,depthWrite:false,fog:false,toneMapped:false});

  /* ================= PEÇAS EM CENA ================= */
  const raiz=new THREE.Group();raiz.userData.keep=true;raiz.renderOrder=20;scene.add(raiz);
  const lamp=new THREE.Sprite(brilho(ESTRELA,0xfff1d0)),lampNucleo=new THREE.Sprite(brilho(BRASA,0xffe4b0));
  const gume=[...Array(7)].map(()=>new THREE.Sprite(brilho(BRASA,0xff3410))),olho=[0,1].map(()=>new THREE.Sprite(brilho(BRASA,0xff2a08))),esc=new THREE.Sprite(brilho(BRASA,0xff3a12));
  for(const s of[lamp,lampNucleo,...gume,...olho,esc]){s.renderOrder=21;s.visible=false;s.userData.keep=true;raiz.add(s);}
  /* chão: um disco ou uma faixa. A cinza escurece do centro (ou do pé) para a borda; a borda é um fio de brasa */
  const chaoMat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,toneMapped:false,fog:false,
    uniforms:{uP:{value:0},uA:{value:0},uForma:{value:0},uTempo:{value:0}},
    vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec2 vU;uniform float uP,uA,uForma,uTempo;
      float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float rui(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      void main(){
        /* d = 0 no começo do golpe, 1 na borda; uForma 0 = disco, 1 = faixa (começa no pé de quem ataca) */
        vec2 c=vU*2.-1.;float d=mix(length(c),vU.y,uForma);float lado=mix(0.,abs(c.x),uForma);
        float r=rui(vU*vec2(14.,mix(14.,40.,uForma)))*.6+rui(vU*vec2(37.,mix(37.,90.,uForma)))*.4;
        float borda=mix(1.-smoothstep(.93,1.,length(c)),(1.-smoothstep(.86,1.,lado))*(1.-smoothstep(.97,1.,vU.y)),uForma);
        if(borda<=0.)discard;
        float frente=uP*1.02;float cheio=1.-smoothstep(frente-.10+r*.08,frente+r*.08,d);
        float fio=smoothstep(.05,0.,abs(d-frente+r*.05))*step(.02,uP)*(1.-step(1.,uP));
        float contorno=smoothstep(.10,0.,abs(mix(length(c),max(lado,vU.y),uForma)-.955))*.55;
        vec3 cinza=vec3(.035,.028,.024),brasa=vec3(1.,.26,.06);
        float a=(cheio*.62*(.75+.25*r)+contorno*.5)*borda;vec3 col=cinza*(1.-fio)+brasa*(fio*1.6+contorno*.6+cheio*.10*r);
        gl_FragColor=vec4(col,clamp(a+fio*.9,0.,1.)*uA);
        #include <colorspace_fragment>
      }`});
  const disco=new THREE.Mesh(new THREE.PlaneGeometry(1,1),chaoMat);disco.rotation.x=-Math.PI/2;disco.renderOrder=19;disco.visible=false;disco.userData.keep=true;disco.frustumCulled=false;
  const chaoG=new THREE.Group();chaoG.add(disco);chaoG.userData.keep=true;raiz.add(chaoG);
  /* fora da tela: um arco fino na beira */
  const arco=document.createElement('div');arco.id='avisoBorda';Object.assign(arco.style,{position:'fixed',width:'34vmin',height:'34vmin',marginLeft:'-17vmin',marginTop:'-17vmin',borderRadius:'50%',pointerEvents:'none',zIndex:30,opacity:0,transition:'opacity .08s',mixBlendMode:'screen'});document.body.appendChild(arco);

  /* ================= QUE SINAL CADA GOLPE PEDE ================= [tipo, chão]. Sem entrada: o corpo basta */
  const fontes=[];
  const avisoDe=(f,clip,i)=>{const G=f.golpes[clip],o=G[i][5]||{},m=f.sinais&&f.sinais[clip]&&f.sinais[clip][i];if(m!==undefined)return m;
    if(o.joga)return['brasa','faixa'];if(o.apara)return['lampejo'];if(o.abre||G[i][2]>=26)return['brasa'];return null;};

  /* ================= TEMPO ================= */
  const W=V(0,0,0),P=V(0,0,0),olhoV=V(0,0,0);let ultimo=null,apaga=0;
  const esconde=()=>{for(const s of raiz.children)if(s.isSprite)s.visible=false;disco.visible=false;arco.style.opacity=0;};
  function quadro(dt){esconde();const k=FORCA[MODO]||0;if(!k)return;let melhor=null;
    for(const f of fontes){const s=f.estado();if(!s)continue;const G=f.golpes[s.clip];if(!G)continue;
      /* o próximo golpe ainda por vir neste movimento; o aviso começa onde o anterior acabou */
      let i=G.findIndex(g=>s.t<g[0]);let pos=0;if(i<0){const j=G.findIndex(g=>s.t>=g[0]&&s.t<g[0]+.14);if(j<0)continue;i=j;pos=1;}
      const sinal=avisoDe(f,s.clip,i);if(!sinal)continue;const a=G[i][0],ini=i?G[i-1][1]:0,p=pos?1:clamp((s.t-ini)/Math.max(.2,a-ini),0,1),depois=pos?s.t-a:0;
      const d=H(player.pos.x-s.e.pos.x,player.pos.z-s.e.pos.z);if(!melhor||d<melhor.d)melhor={f,s,sinal,p,depois,d,G:G[i],a,ini};}
    if(!melhor)return;const{f,s,sinal,p,depois,G}=melhor;
    /* acende devagar, chega ao máximo no instante do golpe, apaga em 0,14 s */
    const sobe=ss(0,1,p),fim=1-clamp(depois/.14,0,1),I=k*fim;
    if(sinal[0]==='lampejo'){f.ponta(W);const pulso=p>=1?1.35:.35+.75*sobe*sobe;const t=performance.now()/1000;
      lamp.visible=lampNucleo.visible=true;lamp.position.copy(W);lampNucleo.position.copy(W);lamp.scale.setScalar(1.25*RG*pulso*(MODO==='sutil'?.7:1));lampNucleo.scale.setScalar(.42*RG*pulso);
      lamp.material.rotation=.18*Math.sin(t*3)+(p>=1?.4:0);lamp.material.opacity=I*(.35+.65*sobe);lampNucleo.material.opacity=I*(.5+.5*sobe);}
    if(sinal[0]==='brasa'){const pts=f.gume();const n=Math.min(gume.length,pts.length);for(let j=0;j<n;j++){const q=gume[j];q.visible=true;q.position.copy(pts[j]);const tr=.5+.5*Math.sin(performance.now()/90+j*1.7);q.scale.setScalar(RG*(.22+.20*sobe+.05*tr)*(j===n-1?1.25:1));q.material.opacity=I*(.25+.75*sobe)*(.8+.2*tr);}
      if(f.olhos){f.olhos(P,olhoV);for(const[j,q]of olho.entries()){q.visible=true;q.position.copy(P).addScaledVector(olhoV,j?-.035*RG:.035*RG);q.scale.setScalar(RG*(.10+.10*sobe));q.material.opacity=I*(.4+.6*sobe);}}
      if(f.escudo&&sinal[1]==='faixa'){f.escudo(P);esc.visible=true;esc.position.copy(P);esc.scale.setScalar(RG*(.5+.5*sobe));esc.material.opacity=I*.8*sobe;}}
    if(sinal[1]){const e=s.e,y=e.yaw,sx=Math.sin(y),cz=Math.cos(y);chaoMat.uniforms.uP.value=p;chaoMat.uniforms.uA.value=k*fim*ss(0,.15,p);disco.visible=true;
      if(sinal[1]==='faixa'){const L=(f.alcance&&f.alcance[s.clip]||3)*RG,Lg=1.3*RG;chaoMat.uniforms.uForma.value=1;disco.scale.set(Lg,L,1);const cx=e.pos.x+sx*L*.5,cz2=e.pos.z+cz*L*.5;chaoG.position.set(cx,groundH(cx,cz2)+.05,cz2);chaoG.rotation.y=y+Math.PI;}
      else{const r=(sinal[2]||1.1)*RG,fr=(sinal[3]||2.2)*RG,cx=e.pos.x+sx*fr,cz2=e.pos.z+cz*fr;chaoMat.uniforms.uForma.value=0;disco.scale.set(r*2,r*2,1);chaoG.position.set(cx,groundH(cx,cz2)+.05,cz2);chaoG.rotation.y=0;}}
    /* fora da tela: arco na beira, do lado de quem ataca */
    const v=s.e.pos.clone();v.y=groundH(v.x,v.z)+1.3*RG;v.project(camera);const atras=v.z>1,dentro=!atras&&Math.abs(v.x)<.92&&Math.abs(v.y)<.92;
    if(!dentro){let x=v.x,yv=v.y;if(atras){x=-x;yv=-Math.abs(yv)-.5;}const g=Math.max(Math.abs(x),Math.abs(yv))||1;x/=g;yv/=g;const cor=sinal[0]==='lampejo'?'255,236,196':'255,70,30',ang=Math.atan2(-yv,x)*180/Math.PI;
      Object.assign(arco.style,{left:((x*.5+.5)*innerWidth)+'px',top:((-yv*.5+.5)*innerHeight)+'px',background:`conic-gradient(from ${ang+90-22}deg, rgba(${cor},0) 0deg, rgba(${cor},${.55*I}) 22deg, rgba(${cor},0) 44deg, transparent 44deg)`,WebkitMask:'radial-gradient(circle, transparent 60%, #000 62%, #000 66%, transparent 70%)',mask:'radial-gradient(circle, transparent 60%, #000 62%, #000 66%, transparent 70%)',opacity:String(.4+.6*sobe)});}}

  /* ================= O CAVALEIRO ERRANTE ================= */
  const K=V8.cavaleiroErrante;
  if(K&&K.golpes){const R=K.R,C=()=>K.C;
    const ponto=(n,v)=>C().pos[n].clone().add(V(...v).applyQuaternion(C().rotDe(n))).applyMatrix4(C().g.matrixWorld);
    const GUME=[.20,.33,.46,.59,.72,.84,.95];
    fontes.push({golpes:K.golpes,alcance:{avanco:3.2},
      /* o primeiro e o segundo dos três tempos são bloqueáveis; o terceiro vem atrasado: brasa */
      sinais:{pesado:[['brasa','disco',1.0,2.2]],tres:[['lampejo'],null,['brasa']],pomo:[null],responde:[null]},
      estado:()=>K.e&&!K.e.dead&&K.est==='luta'&&R.clip&&C()?{clip:R.clip,t:R.t,e:K.e}:null,
      ponta:w=>{const o=C().def.espada[1];C().g.updateMatrixWorld(true);w.copy(C().ponto('espada',[o[0]-.064,o[1]-.064,.96]).applyMatrix4(C().g.matrixWorld));},
      gume:()=>{const o=C().def.espada[1];return GUME.map(z=>C().ponto('espada',[o[0]-.064,o[1]-.064,z]).applyMatrix4(C().g.matrixWorld));},
      olhos:(p,lado)=>{p.copy(ponto('cabeca',[0,.04,.11]));const y=K.e.yaw;lado.set(Math.cos(y),0,-Math.sin(y));},
      escudo:p=>p.copy(ponto('maoE',[0,0,0]))});}

  /* ================= LIGAR ================= */
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);try{quadro(dt);}catch(x){if(!quadro.erro){quadro.erro=1;console.error('aviso de golpe',x);}}};
  V8.avisoGolpe={liga:f=>fontes.push(f),modo:m=>{if(m in FORCA){MODO=m;try{localStorage.setItem('b-aviso',m);}catch(e){}}return MODO;},quadro,fontes};
  if(V8.console&&V8.console.C){V8.console.C.aviso={d:'aviso de golpe do inimigo',u:'aviso forte|sutil|nao',g:'Teste',f:a=>V8.console.diz('aviso: '+V8.avisoGolpe.modo(a[0]),'m')};}
}
