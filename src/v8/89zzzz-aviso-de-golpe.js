/* ---------- V8.89zzzz — AVISO DE GOLPE ----------
   Proposta em docs/AVISO-DE-GOLPE.md, aprovada por Felipe em 31/12. O corpo continua sendo o aviso de todo golpe
   (regra 1 da ficha): o sinal só aparece quando a resposta certa NÃO é bloquear, e dura exatamente o preparo do golpe.
     lampejo  ponto de luz fria na ponta da arma: dá para aparar. O brilho chega ao máximo no instante do golpe.
     brasa    o gume (ou a mão, a boca) esquenta em vermelho e a fresta do elmo acende: não bloqueie.
     chão     cinza com brasa por dentro, que se enche até a borda no instante do impacto: saia de cima.
     borda    quem ataca fora da tela deixa um arco fino na beira dela, da cor do sinal.
   Sem barra, sem texto, sem ícone na HUD. Lê a tabela de golpes que cada luta já tem; nada de tempo novo.
   Modo: localStorage 'b-aviso' = 'forte' | 'sutil' | 'nao'. Console: aviso forte|sutil|nao. */
{
  const H=Math.hypot,V=(x,y,z)=>new THREE.Vector3(x,y,z),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),RG=V8.REGUA||1,PI=Math.PI;
  /* chão da zona onde se luta: ilha, masmorra, câmara do Gundar */const chaoZ=(x,z)=>typeof floorYAt==='function'?floorYAt(player.zone,x,z):groundH(x,z);
  const ss=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);};
  let MODO=(()=>{try{return localStorage.getItem('b-aviso')||'forte';}catch(e){return'forte';}})();
  const FORCA={forte:1,sutil:.6,nao:0};

  /* ================= TEXTURAS ================= desenhadas aqui: nenhuma foto nova */
  const tela=(n,f)=>{const c=document.createElement('canvas');c.width=c.height=n;f(c.getContext('2d'),n);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;};
  /* estrela de quatro raios, o eixo vertical mais longo: luz batendo no gume */
  const ESTRELA=tela(256,(g,n)=>{const m=n/2;g.globalCompositeOperation='lighter';
    const raio=(w,l,a)=>{g.save();g.translate(m,m);g.rotate(a);const r=g.createLinearGradient(0,-l,0,l);r.addColorStop(0,'rgba(255,255,255,0)');r.addColorStop(.5,'rgba(255,255,255,1)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.beginPath();g.moveTo(0,-l);g.quadraticCurveTo(w,0,0,l);g.quadraticCurveTo(-w,0,0,-l);g.fill();g.restore();};
    raio(7,m*.98,0);raio(6,m*.70,PI/2);raio(2.5,m*.38,PI/4);raio(2.5,m*.38,-PI/4);
    const c=g.createRadialGradient(m,m,0,m,m,m*.32);c.addColorStop(0,'rgba(255,255,255,1)');c.addColorStop(.25,'rgba(255,255,255,.75)');c.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=c;g.fillRect(0,0,n,n);});
  const BRASA=tela(128,(g,n)=>{const m=n/2,c=g.createRadialGradient(m,m,0,m,m,m);c.addColorStop(0,'rgba(255,255,255,1)');c.addColorStop(.18,'rgba(255,255,255,.85)');c.addColorStop(.5,'rgba(255,255,255,.22)');c.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=c;g.fillRect(0,0,n,n);});
  /* fresta: uma linha deitada, mais quente no meio */
  const FRESTA=tela(128,(g,n)=>{const m=n/2,r=g.createLinearGradient(0,0,n,0);r.addColorStop(0,'rgba(255,255,255,0)');r.addColorStop(.25,'rgba(255,255,255,.7)');r.addColorStop(.5,'rgba(255,255,255,1)');r.addColorStop(.75,'rgba(255,255,255,.7)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,m-5,n,10);});
  const brilho=(tex,cor)=>new THREE.SpriteMaterial({map:tex,color:cor,blending:THREE.AdditiveBlending,transparent:true,depthTest:false,depthWrite:false,fog:false,toneMapped:false});

  /* ================= PEÇAS EM CENA ================= */
  const raiz=new THREE.Group();raiz.userData.keep=true;raiz.renderOrder=20;scene.add(raiz);
  const lamp=new THREE.Sprite(brilho(ESTRELA,0xfff1d0)),lampNucleo=new THREE.Sprite(brilho(BRASA,0xffe4b0));
  const gume=[...Array(7)].map(()=>new THREE.Sprite(brilho(BRASA,0xff3410))),fresta=new THREE.Sprite(brilho(FRESTA,0xff3008)),esc=new THREE.Sprite(brilho(BRASA,0xff3a12));
  for(const s of[lamp,lampNucleo,...gume,fresta,esc]){s.renderOrder=21;s.visible=false;s.userData.keep=true;raiz.add(s);}
  /* chão: um disco ou uma faixa. Cinza com brasa nas rachaduras, cheia do centro (ou do pé) para a borda; a frente é um fio de brasa */
  const chaoMat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,toneMapped:false,fog:false,
    uniforms:{uP:{value:0},uA:{value:0},uForma:{value:0}},
    vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec2 vU;uniform float uP,uA,uForma;
      float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float rui(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      void main(){
        /* d = 0 no começo do golpe, 1 na borda; uForma 0 = disco, 1 = faixa (começa no pé de quem ataca) */
        vec2 c=vU*2.-1.;float d=mix(length(c),vU.y,uForma);float lado=mix(0.,abs(c.x),uForma);
        vec2 q=vU*vec2(1.,mix(1.,2.6,uForma));float r=rui(q*14.)*.6+rui(q*37.)*.4;
        /* rachaduras: onde o ruído passa perto do meio */float rach=smoothstep(.035,0.,abs(rui(q*9.)-.5))*.9+smoothstep(.022,0.,abs(rui(q*23.+7.)-.5))*.5;
        float borda=mix(1.-smoothstep(.93,1.,length(c)),(1.-smoothstep(.86,1.,lado))*(1.-smoothstep(.97,1.,vU.y)),uForma);
        if(borda<=0.)discard;
        float frente=uP*1.02;float cheio=1.-smoothstep(frente-.08+r*.06,frente+r*.06,d);
        float fio=smoothstep(.07,0.,abs(d-frente+r*.05))*step(.02,uP)*(1.-step(1.,uP));
        float contorno=smoothstep(.10,0.,abs(mix(length(c),max(lado,vU.y),uForma)-.955))*.55;
        vec3 cinza=vec3(.030,.024,.020),brasa=vec3(1.,.26,.06);
        float vivo=.35+.65*uP;
        vec3 col=cinza+brasa*(cheio*rach*.55*vivo+fio*1.7+contorno*.65);
        float a=(cheio*(.80+.15*r)+contorno*.55)*borda;
        gl_FragColor=vec4(col,clamp(a+fio*.9,0.,1.)*uA);
        #include <colorspace_fragment>
      }`});
  const disco=new THREE.Mesh(new THREE.PlaneGeometry(1,1),chaoMat);disco.rotation.x=-PI/2;disco.renderOrder=19;disco.visible=false;disco.userData.keep=true;disco.frustumCulled=false;
  const chaoG=new THREE.Group();chaoG.add(disco);chaoG.userData.keep=true;raiz.add(chaoG);
  /* fora da tela: um arco fino na beira */
  const arco=document.createElement('div');arco.id='avisoBorda';Object.assign(arco.style,{position:'fixed',width:'34vmin',height:'34vmin',marginLeft:'-17vmin',marginTop:'-17vmin',borderRadius:'50%',pointerEvents:'none',zIndex:30,opacity:0,transition:'opacity .08s',mixBlendMode:'screen'});document.body.appendChild(arco);

  /* ================= QUE SINAL CADA GOLPE PEDE ================= [tipo, chão, medida, à frente]
     tipo: 'lampejo' | 'brasa' | null (só chão). chão: 'faixa' (comprimento) | 'disco' (raio, distância à frente; negativa = atrás) */
  const FAIXA=/^(investe|bote|salto|agarra|puxa|sopro|golfa|cospe|queima)$/,DISCO=/^(cima|pesado|martelo|pancada)$/;
  const regra=(nome,w)=>{const o=w.o;let t=null;if(o.apara)t='lampejo';else if(o.prende||o.abre||o.nevoa||w.dano>=24||(o.joga||0)>=1)t='brasa';
    const c=FAIXA.test(nome)?['faixa',3.2]:DISCO.test(nome)?['disco',1.2,2.2]:null;return t||c?[t,...(c||[])]:null;};
  /* por luta, quando a regra não basta (o nome do molde, ou o da fonte) */
  const SINAIS={
    cavaleiro:{corte:[['lampejo']],tres:[['lampejo'],null,['brasa']],pesado:[['brasa','disco',1.0,2.2]],avanco:[['brasa','faixa',3.2]],chute:[['brasa']],pomo:[null],responde:[null]},
    caes:{morde:[null]},
    /* esqueleto de cavaleiro: os três tempos como os do vivo, o terceiro atrasado */esqueletos:{tres:[['lampejo'],null,['brasa']]},
    ogro:{cima:[['brasa','disco',1.5,2.4]],varre:[['brasa','disco',2.8,0]],agarra:[['brasa','faixa',3]]},
    mae:{puxa:[['brasa','faixa',4]],tapa:[null]},
    carmesim:{morde:[['brasa','faixa',5]],pancada:[['brasa','disco',2,2.6]],cauda:[['brasa','disco',4.5,-3]],sopro:[['brasa','faixa',11]]},
    fantasmas:{r_golpe:[['brasa','disco',1.0,2.0]]},
    preso:{prensa:[['brasa','disco',1.3,1.6]],chicote:[[null,'disco',3.7,0]]},
    negro:{cabeca:[['brasa','faixa',9.7]],cauda:[['brasa','disco',4.5,-3]],sopro:[['brasa','faixa',10]],ameaca:[[null,'disco',6.4,0]]}};
  /* toda tabela vira [{a, b, dano, o}]: um golpe só ou uma lista; o dano é o primeiro número depois do fim; o efeito é o objeto no fim */
  const norma=v=>{if(!Array.isArray(v))return[];return(Array.isArray(v[0])?v:[v]).map(w=>({a:w[0],b:w[1],dano:+w.slice(2).find(x=>typeof x==='number')||0,o:typeof w[w.length-1]==='object'&&w[w.length-1]||{},w}));};
  const cacheN=new WeakMap(),normaDe=v=>{if(!v||typeof v!=='object')return[];let n=cacheN.get(v);if(!n){n=norma(v);cacheN.set(v,n);}return n;};
  const sinalDe=(fonte,nome,i,w)=>{const m=SINAIS[fonte]&&SINAIS[fonte][nome];if(m&&i in m)return m[i];return regra(nome,w);};

  /* ================= QUEM ESTÁ GOLPEANDO ================= cada candidato: {fonte, nome, t, e, W (janelas), C (corpo), yaw} */
  const ossoW=(C,n,v)=>{if(!C||!C.pos||!C.pos[n])return null;const p=C.pos[n].clone();if(v&&C.rotDe)p.add(V(...v).applyQuaternion(C.rotDe(n)));return p.applyMatrix4(C.g.matrixWorld);};
  const PONTA=['ponta','espada','arma','lamina','maoD','punhoD','queixo','cabeca'],ESCUDO=['escudo','maoE'];
  const primeiro=(C,L)=>{for(const n of L){const p=ossoW(C,n);if(p)return p;}return null;};
  const fontes=[];
  /* uma peça de luta: L.L com os corpos do bando, ou um corpo só (ogro, mãe, dragão) */
  const deL=(nome,L,lista)=>{const tab=L.golpes||L.GOLPES||L.avisos;if(!tab)return;const um=new Set([...(Array.isArray(L.L)?L.L:[]),L.ogro,L.mae,L.D,...(typeof L.vivos==='function'?L.vivos():[])]);
    for(const q of um){if(!q||!q.e||q.e.dead||!q.clip||typeof q.clip!=='string')continue;const T=Array.isArray(tab)?tab[q.q??q.i]:tab;const W=T&&normaDe(T[q.clip]);if(!W||!W.length)continue;lista.push({fonte:nome,nome:q.clip,t:q.t,e:q.e,W,C:q.C,yaw:q.yaw??q.e.yaw});}};
  /* lutas de molde: a peça de casa e as cópias do território */
  fontes.push(lista=>{const M=V8.moldes||{};for(const nome in M){const m=M[nome];for(const L of[m.casa,...m.L]){if(!L||L.livre)continue;deL(nome,L,lista);}}});
  /* dragões: fora do molde */
  fontes.push(lista=>{for(const[nome,L]of[['carmesim',V8.carmesimLuta],['negro',V8.negroLuta],['preso',V8.preso]])if(L&&(L.D||L.vivos))deL(nome,L,lista);});
  /* Tormento: não se mata e não tem corpo de luta; o coice cai atrás, o empinar cai à frente (os mesmos números de 88zm) */
  const TORM={coice:[[.52,.74,26]],empinar:[[1.7,2.0,26]]},tormE={pos:V(0,0,0),yaw:0};
  fontes.push(lista=>{const L=V8.tormento,A=L&&L.A;if(!A||L.est==='nada'||!TORM[A.clip])return;tormE.pos.set(A.x,0,A.z);tormE.yaw=A.yaw;
    lista.push({fonte:'tormento',nome:A.clip,t:A.t,e:tormE,W:normaDe(TORM[A.clip]),C:null,yaw:A.yaw,sinal:()=>A.clip==='coice'?['brasa','disco',1.25,-2.3]:['brasa','disco',1.25,2.0]});});
  /* Gundar: o golpe está no próprio clipe (golpe: [de, até, forma, dano, fôlego]); martelo de cabeça cai num ponto, o cabo varre em volta */
  fontes.push(lista=>{const L=V8.gundar&&V8.gundar.luta;if(!L||!L.e||L.e.dead||!L.an)return;const an=L.an();if(!an||!an.clip||!an.clip.golpe)return;const alc=an.clip.alc||5;
    lista.push({fonte:'gundar',nome:'',t:an.t,e:L.e,W:normaDe(an.clip.golpe),C:null,yaw:L.e.yaw,sinal:w=>w.dano<24?null:w.w[2]==='cabo'?['brasa','disco',alc*.9,0]:['brasa','disco',1.8,alc*.8]});});

  /* ================= TEMPO ================= */
  const esconde=()=>{for(const s of raiz.children)if(s.isSprite)s.visible=false;disco.visible=false;arco.style.opacity=0;};
  function quadro(){esconde();const k=FORCA[MODO]||0;if(!k)return;const lista=[];for(const f of fontes)try{f(lista);}catch(x){}
    let melhor=null;
    for(const c of lista){const W=c.W;
      /* o próximo golpe ainda por vir neste movimento; o aviso começa onde o anterior acabou */
      let i=W.findIndex(w=>c.t<w.a),pos=0;if(i<0){i=W.findIndex(w=>c.t>=w.a&&c.t<w.a+.14);if(i<0)continue;pos=1;}
      const w=W[i],sinal=c.sinal?c.sinal(w):sinalDe(c.fonte,c.nome,i,w);if(!sinal)continue;
      const ini=i?W[i-1].b:0,p=pos?1:clamp((c.t-ini)/Math.max(.2,w.a-ini),0,1),depois=pos?c.t-w.a:0,d=H(player.pos.x-c.e.pos.x,player.pos.z-c.e.pos.z);
      /* bando: só o mais perto acende, para a tela não virar procissão */if(!melhor||d<melhor.d)melhor={c,sinal,p,depois,d};}
    if(!melhor)return;const{c,sinal,p,depois}=melhor,e=c.e,y=c.yaw||0,sx=Math.sin(y),cz=Math.cos(y);
    /* acende devagar, chega ao máximo no instante do golpe, apaga em 0,14 s */
    const sobe=ss(0,1,p),fim=1-clamp(depois/.14,0,1),I=k*fim,agora=performance.now();
    const ponta=()=>c.ponta?c.ponta():primeiro(c.C,PONTA)||V(e.pos.x+sx*.6*RG,chaoZ(e.pos.x,e.pos.z)+1.5*RG,e.pos.z+cz*.6*RG);
    if(sinal[0]==='lampejo'){const W0=ponta(),pulso=p>=1?1.35:.35+.75*sobe*sobe;
      lamp.visible=lampNucleo.visible=true;lamp.position.copy(W0);lampNucleo.position.copy(W0);lamp.scale.setScalar(1.25*RG*pulso*(MODO==='sutil'?.7:1));lampNucleo.scale.setScalar(.42*RG*pulso);
      lamp.material.rotation=.18*Math.sin(agora/333)+(p>=1?.4:0);lamp.material.opacity=I*(.35+.65*sobe);lampNucleo.material.opacity=I*(.5+.5*sobe);}
    if(sinal[0]==='brasa'){const s=sinal[1]==='faixa'&&(c.escudo?c.escudo():ossoW(c.C,'escudo'));
      /* investida de escudo: quem esquenta é a face do escudo, do lado de quem joga; o resto: o gume, ou a parte que bate */
      if(s){const dx=player.pos.x-e.pos.x,dz=player.pos.z-e.pos.z,q=H(dx,dz)||1;s.x+=dx/q*.30*RG;s.z+=dz/q*.30*RG;esc.visible=true;esc.position.copy(s);esc.scale.setScalar(RG*(.40+.40*sobe));esc.material.opacity=I*(.30+.50*sobe);}
      else{const pts=c.gume?c.gume():[ponta()];const n=Math.min(gume.length,pts.length);for(let j=0;j<n;j++){const g=gume[j];g.visible=true;g.position.copy(pts[j]);const tr=.5+.5*Math.sin(agora/90+j*1.7);g.scale.setScalar(RG*(n>1?(.20+.18*sobe+.04*tr)*(j===n-1?1.2:1):(.42+.35*sobe+.06*tr)));g.material.opacity=I*(.25+.75*sobe)*(.8+.2*tr);}}
      /* fresta do elmo: uma linha fina, não um farol. Bicho grande não tem elmo */
      if(c.fonte!=='carmesim'&&c.fonte!=='negro'&&c.fonte!=='gundar'){let ch=c.olhos?c.olhos():null;if(!ch&&(ch=ossoW(c.C,'cabeca'))){ch.x+=sx*.10*RG;ch.z+=cz*.10*RG;ch.y+=.03*RG;}
        if(ch){fresta.visible=true;fresta.position.copy(ch);const l=RG*(.10+.03*sobe);fresta.scale.set(l,l,1);fresta.material.opacity=I*(.45+.55*sobe);}}}
    if(sinal[1]){chaoMat.uniforms.uP.value=p;chaoMat.uniforms.uA.value=k*fim*ss(0,.12,p);disco.visible=true;
      if(sinal[1]==='faixa'){const L=(sinal[2]||3)*RG,Lg=1.3*RG;chaoMat.uniforms.uForma.value=1;disco.scale.set(Lg,L,1);const x=e.pos.x+sx*L*.5,z=e.pos.z+cz*L*.5;chaoG.position.set(x,chaoZ(x,z)+.05,z);chaoG.rotation.y=y+PI;}
      else{const r=(sinal[2]||1.1)*RG,fr=(sinal[3]??2.2)*RG,x=e.pos.x+sx*fr,z=e.pos.z+cz*fr;chaoMat.uniforms.uForma.value=0;disco.scale.set(r*2,r*2,1);chaoG.position.set(x,chaoZ(x,z)+.05,z);chaoG.rotation.y=0;}}
    /* fora da tela: arco na beira, do lado de quem ataca */
    const v=e.pos.clone();v.y=chaoZ(v.x,v.z)+1.3*RG;v.project(camera);const atras=v.z>1,dentro=!atras&&Math.abs(v.x)<.92&&Math.abs(v.y)<.92;
    if(!dentro){let x=v.x,yv=v.y;if(atras){x=-x;yv=-Math.abs(yv)-.5;}const g=Math.max(Math.abs(x),Math.abs(yv))||1;x/=g;yv/=g;const cor=sinal[0]==='lampejo'?'255,236,196':'255,70,30',ang=Math.atan2(-yv,x)*180/PI;
      const m=Math.min(innerWidth,innerHeight),ux=x,uy=-yv,un=Math.hypot(ux,uy)||1,dentro_=.165*m;
      Object.assign(arco.style,{left:((x*.5+.5)*innerWidth-ux/un*dentro_)+'px',top:((-yv*.5+.5)*innerHeight-uy/un*dentro_)+'px',background:`conic-gradient(from ${ang+90-30}deg, rgba(${cor},0) 0deg, rgba(${cor},${.85*I}) 30deg, rgba(${cor},0) 60deg, transparent 60deg)`,WebkitMask:'radial-gradient(circle, transparent 50%, #000 55%, #000 65%, transparent 69%)',mask:'radial-gradient(circle, transparent 50%, #000 55%, #000 65%, transparent 69%)',opacity:String(.4+.6*sobe)});}}

  /* ================= O CAVALEIRO ERRANTE ================= o gume inteiro, a ponta exata, a fresta do elmo */
  const K=V8.cavaleiroErrante;
  if(K&&K.golpes){const R=K.R,C=()=>K.C,GUME=[.20,.33,.46,.59,.72,.84,.95];
    const fio=z=>{const o=C().def.espada[1];return C().ponto('espada',[o[0]-.064,o[1]-.064,z]).applyMatrix4(C().g.matrixWorld);};
    fontes.push(lista=>{if(!(K.e&&!K.e.dead&&K.est==='luta'&&R.clip&&C()&&K.golpes[R.clip]))return;C().g.updateMatrixWorld(true);
      lista.push({fonte:'cavaleiro',nome:R.clip,t:R.t,e:K.e,W:normaDe(K.golpes[R.clip]),C:C(),yaw:K.e.yaw,ponta:()=>fio(.96),gume:()=>GUME.map(fio),
        olhos:()=>ossoW(C(),'cabeca',[0,.035,.12]),escudo:()=>ossoW(C(),'escudo')||ossoW(C(),'maoE')});});}

  /* ================= LIGAR ================= */
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);try{quadro();}catch(x){if(!quadro.erro){quadro.erro=1;console.error('aviso de golpe',x);}}};
  V8.avisoGolpe={liga:f=>fontes.push(f),modo:m=>{if(m in FORCA){MODO=m;try{localStorage.setItem('b-aviso',m);}catch(e){}}return MODO;},quadro,fontes,
    /* para os testes: quem está golpeando agora */lista:()=>{const l=[];for(const f of fontes)try{f(l);}catch(x){}return l.map(c=>[c.fonte,c.nome,+(+c.t).toFixed(2)]);}};
  if(V8.console&&V8.console.C){V8.console.C.aviso={d:'aviso de golpe do inimigo',u:'aviso forte|sutil|nao',g:'Teste',f:a=>V8.console.diz('aviso: '+V8.avisoGolpe.modo(a[0]),'m')};}
}
