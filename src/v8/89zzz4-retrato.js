/* ---------- V8.89zzz4 — O ROSTO NA TELA (prova, 28/12/2026) ----------
   Pedido de Felipe: na ponta esquerda, o rosto 3D de quem se joga, vivo, reagindo aos estados, como nos retratos de Warcraft.
   É o corpo de verdade: mesma malha, mesmos ossos, mesmo cabelo, barba, roupa e elmo. Só a pintura tem luz e emoção próprias.
   A câmera anda presa à cabeça; desenha 15 vezes por segundo numa imagem de 256, e a tela só a copia.
   Desligado até Felipe aprovar: Configurações → "Rosto na tela", ou `rosto` no console. */
retrato:{
  if(!V8.H||!P.ex||!V8.hud){console.warn('retrato sem base');break retrato;}
  const {clamp,ss}=V8,EX=V8.H.ex,E=V8.H.olho,R=Math.random,N=256;let RS=null,RT,cam,Q,qs,qc,uQ,U,mat,luz,dom=null,erro='';
  const quer=()=>!!settings.rosto,V3=THREE.Vector3;

  /* ================= A PINTURA: a do corpo, mais o que o corpo sofre ================= */
  const pintura=()=>{U={...P.ex,uExI:{value:new THREE.Vector4()},uExW:{value:new THREE.Vector4()},uOl:{value:new THREE.Vector2()},uExK:{value:1}};
    const x={uSan:{value:0},uSuor:{value:0},uGelo:{value:0},uTom:{value:new THREE.Vector4(1,1,1,0)}},m=V8.bodyMat(U),f=m.onBeforeCompile,g='float roughnessFactor=gR';Object.assign(U,x);
    m.onBeforeCompile=sh=>{f(sh);Object.assign(sh.uniforms,x);if(sh.fragmentShader.split(g).length!==2)throw new Error('retrato: gancho da pintura');
      sh.fragmentShader=sh.fragmentShader.replace('uniform vec4 uRo,uCic[3];',`uniform vec4 uRo,uCic[3],uTom;uniform float uSan,uSuor,uGelo;
        /* um fio de sangue: nasce em o, desce l metros, entorta com a pele e engrossa na ponta */
        float fio(vec2 p,vec2 o,float l,float w){float t=(o.y-p.y)/max(l,.001);if(t<-.05||t>1.05)return 0.;float x=p.x-o.x-.0032*sin(p.y*120.+o.x*300.)-.0016*sin(p.y*310.+o.x*90.),e=w*(.65+.5*t)*smoothstep(1.05,.93,t)*smoothstep(-.05,.03,t);return smoothstep(e,e*.45,abs(x));}`)
       .replace(g,`if(gC>7.5&&gC<8.5){float lu=dot(diffuseColor.rgb,vec3(.3,.59,.11));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(lu)*uTom.rgb*1.05,uTom.w);
          float fa=exp(-pow((abs(pR.x)-.045)/.022,2.)-pow((pR.y+.008)/.030,2.))+.7*exp(-pow(pR.x/.014,2.)-pow((pR.y+.002)/.016,2.));
          diffuseColor.rgb*=mix(vec3(1.),vec3(1.32,.66,.60),clamp(fa*max(uGelo*.75,uSuor),0.,1.));
          if(uSuor>.02){float s=smoothstep(.60,.70,texture2D(det,pR*vec2(13.,9.)).b)*step(-.02,pR.y);gR=mix(gR,.24,uSuor*(.55+.45*s));}
          if(uSan>.02){float n=texture2D(det,pR*vec2(6.,5.)).b*.6+texture2D(det,pR*vec2(17.,15.)+.4).g*.4,s=0.;
            s=max(s,fio(pR,vec2(-.030,.088),.150*smoothstep(.05,.7,uSan),.0050));s=max(s,fio(pR,vec2(-.018,.094),.085*smoothstep(.25,.9,uSan),.0034));
            s=max(s,fio(pR,vec2(.0065,-.020),.030*smoothstep(.15,.6,uSan),.0036));s=max(s,fio(pR,vec2(.024,-.044),.050*smoothstep(.45,1.,uSan),.0032));
            float gl=length((pR-vec2(-.026,.090))*vec2(1.,1.5));s=max(s,smoothstep(.020*uSan+.004,.002,gl+(n-.5)*.016));
            float sj=smoothstep(.62-.10*uSan,.70,n)*smoothstep(.25,1.,uSan)*.62;
            diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.115,.013,.010)*(.65+.7*n),clamp(max(s*.95,sj),0.,1.));gR=mix(gR,.20,s);}}
        if(uGelo>.02&&gC>6.5&&gC<8.5){float n=texture2D(det,gC<7.5?vFt*vec2(90.,60.):pR*vec2(30.,26.)).g*.55+texture2D(det,gC<7.5?vFt*24.:pR*vec2(9.,8.)).b*.45,q=gC<7.5?.95:.34;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55,.62,.68),smoothstep(1.02-.62*uGelo,1.12-.50*uGelo,n+.18)*q*uGelo);}
        `+g);};
    m.customProgramCacheKey=()=>'v8retrato1';return m;};

  /* ================= A CENA PEQUENA ================= */
  const liga=(o,k,get)=>Object.defineProperty(o,k,{configurable:true,enumerable:true,get,set(){}});
  function monta(){RS=new THREE.Scene();RS.matrixWorldAutoUpdate=true;mat=pintura();
    const b=new THREE.SkinnedMesh(P.body.geometry,mat);b.bind(P.body.skeleton,P.body.bindMatrix);b.frustumCulled=false;liga(b,'geometry',()=>P.body.geometry);liga(b,'skeleton',()=>P.body.skeleton);RS.add(b);
    /* chapa: elmo e gola de ferro */const vaz=new THREE.BufferGeometry(),c=new THREE.SkinnedMesh(vaz,V8.chapaDele||mat);c.bind(P.body.skeleton,P.body.bindMatrix);c.frustumCulled=false;liga(c,'geometry',()=>P.chapa?P.chapa.geometry:vaz);liga(c,'skeleton',()=>P.body.skeleton);liga(c,'visible',()=>!!P.chapa);RS.add(c);
    /* a mesma luz dos retratos de Carregar: uma chama fraca de frente, claridade fria por trás */
    luz={h:new THREE.HemisphereLight(0x8fa3b8,0x1a1511,.95)};RS.add(luz.h);for(const[k,cor,i,x,y,z]of[['f',0xf2d3b4,2.3,-1.5,.95,1.7],['a',0xb4cde6,4.6,2.2,1.5,-1.7],['b',0x8fa9c6,2.4,-2.2,1.1,-1.6]]){const l=luz[k]=new THREE.DirectionalLight(cor,i);l.userData.d=new V3(x,y,z);RS.add(l,l.target);}
    cam=new THREE.PerspectiveCamera(22,1,.05,6);RT=new THREE.WebGLRenderTarget(N,N,{type:THREE.HalfFloatType,samples:4,generateMipmaps:true,minFilter:THREE.LinearMipmapLinearFilter});
    uQ={t:{value:RT.texture},a:{value:0},u:{value:0},bate:{value:0},morto:{value:0},v:{value:0}};
    qs=new THREE.Scene();qc=new THREE.OrthographicCamera(-1,1,1,-1,0,1);Q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({uniforms:uQ,transparent:true,depthTest:false,depthWrite:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,toneMapped:false,
      vertexShader:'varying vec2 w;void main(){w=uv;gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader:`varying vec2 w;uniform sampler2D t;uniform float a,bate,morto,v,u;
        vec3 ac(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
        void main(){vec4 q=texture2D(t,w);vec3 c=ac(q.rgb/max(q.a,.001)*1.05);c=mix(c,vec3(dot(c,vec3(.3,.59,.11)))*.55,morto);c=pow(c,vec3(1./2.2));
          vec2 d=w-.5;float r=length(d);vec3 fu=mix(vec3(.105,.098,.092),vec3(.030,.027,.025),smoothstep(.05,.62,r));fu=mix(fu,vec3(.20,.035,.028),bate*.6+v*.25);
          float k=q.a*smoothstep(0.,.16,w.y);c=mix(fu,c,k);c*=1.-.34*smoothstep(.40,.74,r);c=mix(c,c*vec3(1.25,.55,.50)+vec3(.10,0.,0.),bate*.55);
          float al=mix(.80,1.,k)*a;gl_FragColor=vec4(c*al,al);}`}));Q.frustumCulled=false;qs.add(Q);
    const css=document.createElement('style');css.textContent=`
      #hx .rt{position:absolute;left:3vw;top:3.6vh;width:calc(var(--u)*11.4);height:calc(var(--u)*11.4);box-shadow:var(--qs);transition:box-shadow .3s;display:none}body.v8rosto #hx .rt{display:block}
      #hx .rt.bate{box-shadow:inset 0 0 0 1px rgba(214,96,74,.95),0 0 0 1px rgba(0,0,0,.6)}
      body.v8rosto #hx .vit{left:calc(3vw + var(--u)*12.3)}`;document.head.append(css);
    dom=document.createElement('div');dom.className='rt';dom.setAttribute('aria-hidden','true');document.getElementById('hx').append(dom);}

  /* ================= O QUE O ROSTO SENTE ================= [emoção, força, olhos fechados, boca que arfa] */
  const F={n:'',a:'',kn:0,ka:0,q:1,bl:2,b:0,san:0,suor:0,gelo:0,pal:0,ven:0,dor:0,bom:0,gx:0,gy:0,ox:0,oy:0,gt:0,vira:0,lado:0,t:0,hp:null,nv:null,fecha:0,arf:0};
  function sente(){const p=player,f=p.hp/Math.max(1,p.maxHp),s=p.st/Math.max(1,p.maxSt),es=V8.estados?V8.estados.agora():[],tem=(k,g)=>es.some(e=>e.k===k&&(!g||e.grave));let d=99,ini=null;
    for(const e of enemies)if(!e.dead&&e.zone===p.zone){const q=Math.hypot(e.pos.x-p.pos.x,e.pos.z-p.pos.z);if(q<d){d=q;ini=e;}}
    F.lado=0;if(ini&&d<16){let a=Math.atan2(ini.pos.x-p.pos.x,ini.pos.z-p.pos.z)-P.g.rotation.y;a-=6.2831853*Math.round(a/6.2831853);F.lado=clamp(a,-1,1);}
    F.fecha=0;F.arf=0;if(p.dead){F.fecha=1;return['cansaco',.7];}
    if(F.dor>0)return[F.forte?'grito':'dor',1];if(p.atkT>0)return['esforco',.95];if(p.rollT>0||V8.pulo>.05)return['esforco',.7];
    if(F.bom>0)return['alegre',.75];if(p.eating||V8.ocupado&&V8.ocupado())return['',0];
    if(f<.28){F.arf=.35;return[d<14?'medo':'dor',d<14?.95:.62];}
    if(tem('envenenado')){F.arf=.2;F.fecha=.22;return['desprezo',1];}
    if(tem('quebrado'))return['dor',.55];
    if(d<13)return ini&&(ini.boss||(ini.maxHp||0)>400)?['medo',.75]:['raiva',.72];
    if(s<.22){F.arf=.8;F.fecha=.18;return['cansaco',1];}
    if(tem('gelando')){F.fecha=.18;return['frio',tem('gelando',1)?1:.7];}
    if(tem('calor')){F.arf=.55;F.fecha=.30;return['cansaco',.8];}
    if(tem('exausto')){F.fecha=.42;return['cansaco',.9];}
    if(tem('sangrando')||f<.5)return['dor',.42];if(tem('faminto',1)||tem('sede',1)){F.arf=.3;return['triste',.95];}
    if(tem('faminto')||tem('sede')||tem('doente'))return['triste',.6];if(tem('imundo'))return['desprezo',.5];if(tem('furtivo'))return['surpresa',.22];return['',0];}
  function vive(D){const p=player,T=F.t+=D,f=clamp(p.hp/Math.max(1,p.maxHp),0,1),k=v=>1-Math.exp(-D*v);
    if(F.hp!==null){const q=F.hp-p.hp;if(q>p.maxHp*.018){F.dor=.45+Math.min(.5,q/p.maxHp*2);F.forte=q>p.maxHp*.16;F.golpe=1;F.gs=R()<.5?-1:1;dom.classList.add('bate');}else if(-q>p.maxHp*.06)F.bom=1.3;}F.hp=p.hp;
    if(F.nv!==null&&(p.level||1)>F.nv)F.bom=2.4;F.nv=p.level||1;if(F.dor>0&&(F.dor-=D)<=0)dom.classList.remove('bate');F.bom=Math.max(0,F.bom-D);F.golpe=Math.max(0,(F.golpe||0)-D*3.2);
    const[n,w]=V8.retrato.forca||sente();if(n!==F.n){F.a=F.n;F.ka=F.kn;F.n=n;F.q=0;F.kn=0;}F.q=Math.min(1,F.q+D*(F.dor>0?14:4));F.kn+=(w-F.kn)*k(F.dor>0?22:7);const e=F.q*F.q*(3-2*F.q);
    F.bl-=D;if(F.bl<0){F.b=.17;F.bl=R()<.16?.28:1.8+R()*3.8;}F.b=Math.max(0,F.b-D);const pis=F.b>0?Math.sin(clamp(F.b/.17,0,1)*Math.PI):0,ar=F.arf*(.35+.65*Math.max(0,Math.sin(T*(3.2+F.arf*2.4)))),
      treme=F.n==='frio'?.5+.5*Math.sin(T*47)*Math.sin(T*5.1):0;
    U.uExI.value.set(EX.pisca,EX[F.a]??0,EX[F.n]??0,EX.falaA);U.uExW.value.set(clamp(Math.max(pis,F.fecha),0,1)*(F.n==='dor'||F.n==='cansaco'?.72:1),F.a?F.ka*(1-e):0,F.n?F.kn*(1-treme*.22):0,ar*.62);
    F.gt-=D;if(F.gt<0){F.gt=.7+R()*2.4;F.gx=(R()*2-1)*.5;F.gy=(R()*2-1)*.18;}const l=F.lado,g=k(24);F.ox+=((l?l*.85:F.gx)-F.ox)*g;F.oy+=(F.gy-F.oy)*g;U.uOl.value.set(F.ox*.0072,F.oy*.006);F.vira+=((l*.30||F.gx*.07)-F.vira)*k(3.2);
    /* o corpo por fora: sangue conforme a vida, suor, gelo, cor */const es=V8.estados?V8.estados.agora():[],tem=q=>es.some(e=>e.k===q);
    const san=Math.max(p.bleed>0?.35:0,1-ss(.12,.80,f));F.san+=(san-F.san)*k(san>F.san?2.2:.35);F.suor+=(Math.max(ss(45,90,p.calor||0),(1-ss(.10,.45,p.st/Math.max(1,p.maxSt)))*.75)-F.suor)*k(.8);F.gelo+=(ss(52,95,p.cold)-F.gelo)*k(.6);F.ven+=((tem('envenenado')?1:0)-F.ven)*k(.9);F.pal+=((p.dead?1:Math.max(1-ss(.08,.40,f),tem('doente')?.45:0))-F.pal)*k(.9);
    U.uSan.value=F.san;U.uSuor.value=F.suor;U.uGelo.value=F.gelo;const t=U.uTom.value;if(F.ven>.05)t.set(.86,1.10,.62,F.ven*.62);else if(F.gelo>F.pal)t.set(.86,1,1.16,F.gelo*.42);else t.set(1.04,1.03,.98,F.pal*.60);
    uQ.bate.value=F.golpe;uQ.morto.value+=((p.dead?1:0)-uQ.morto.value)*k(1.4);uQ.v.value=f<.28&&!p.dead?.5+.5*Math.sin(T*5.2):0;}

  /* ================= A CÂMERA, PRESA À CABEÇA ================= */
  const M=new THREE.Matrix4(),o=new V3(),q=new THREE.Quaternion(),s=new V3(),a=new V3(),at=new V3(),cima=new V3(),fr=new THREE.Color(),FOGO=new THREE.Color(0xffa860),DIA=new THREE.Color(0xf2d9bf),NOITE=new THREE.Color(0xc7cede);
  function foto(D){vive(D);P.g.updateMatrixWorld(true);M.copy(P.head.matrixWorld).decompose(o,q,s);const T=F.t,y=(E?E[1]:.04)-.030,tr=settings.reduceMotion?0:1,ve=.24+F.vira+Math.sin(T*.37)*.035,sob=Math.sin(T*(F.arf?3.4:1.35))*(F.arf?.0032:.0012)*tr,fr_=F.n==='frio'?Math.sin(T*61)*.0011*tr:0,go=F.golpe*F.golpe*tr;
    const pt=(x,yy,z,v)=>v.set(x,yy,z).applyQuaternion(q).add(o);const dist=.92-go*.05,an=-ve+go*.20*(F.gs||1);
    pt(Math.sin(an)*dist+fr_,y+.035+sob,Math.cos(an)*dist,a);pt(fr_,y-.012+sob-go*.014,.02,at);cima.set(Math.sin(go*.16*(F.gs||1)),1,0).applyQuaternion(q);cam.position.copy(a);cam.up.copy(cima);cam.lookAt(at);cam.updateMatrixWorld(true);
    for(const k of['f','a','b']){const L=luz[k];pt(L.userData.d.x,L.userData.d.y,L.userData.d.z,L.position);L.target.position.copy(o);}
    /* a luz da frente é a do lugar: dia, noite ou tocha */const h=dayCycle.hour,di=player.zone==='vila'?clamp(Math.min((h-5.5)/2,(19-h)/2),0,1):.25,to=player.torchOn?1:0;fr.copy(NOITE).lerp(DIA,di).lerp(FOGO,to*(1-di*.7));luz.f.color.copy(fr);luz.f.intensity=1.75+di*.75+to*(.5+.18*Math.sin(T*17)*Math.sin(T*7.3));
    const cc=renderer.getClearColor(fr).getHex(),ca=renderer.getClearAlpha(),rt=renderer.getRenderTarget(),ac=renderer.autoClear;
    try{renderer.setRenderTarget(RT);renderer.setClearColor(0,0);renderer.autoClear=true;V8.renderCru.call(renderer,RS,cam);}finally{renderer.setRenderTarget(rt);renderer.setClearColor(cc,ca);renderer.autoClear=ac;}}

  let ult=0,op=0,rc=null,rcT=0,pronto=false;const vp=new THREE.Vector4(),ck={ms:0,n:0};
  const _r=renderer.render;renderer.render=function(sc,c){_r.call(renderer,sc,c);
    if(sc!==scene||c!==camera||erro||!started||renderer.getRenderTarget()||V8.tapado)return;const on=quer();if(!on&&!pronto)return;if(document.body.classList.contains('v8rosto')!==on)document.body.classList.toggle('v8rosto',on);if(!on)return;
    try{if(!RS)monta();pronto=true;const t=performance.now(),dt=Math.min(.1,(t-ult)/1000),b=document.body.classList,ve=b.contains('playing')&&!b.contains('v8pag')&&!b.contains('dlg')&&!b.contains('v8entra')&&!document.getElementById('pas').classList.contains('on');
      op+=((ve?(settings.hudOpacity??1):0)-op)*.12;if(op<.01&&!ve)return;const t0=performance.now();if(dt>=1/16){ult=t;foto(dt);}
      if(!rc||t-rcT>500){rcT=t;rc=dom.getBoundingClientRect();}if(!rc.width)return;
      uQ.a.value=op;renderer.getViewport(vp);const ac=renderer.autoClear;renderer.autoClear=false;renderer.setViewport(rc.left,innerHeight-rc.bottom,rc.width,rc.height);V8.renderCru.call(renderer,qs,qc);renderer.setViewport(vp);renderer.autoClear=ac;ck.ms+=performance.now()-t0;ck.n++;
    }catch(e){erro=e.message;console.warn('retrato',e);document.body.classList.remove('v8rosto');}};
  V8.retrato={forca:null,F,ck,get erro(){return erro;},get cena(){return RS;},get tri(){return P.body.geometry.index?P.body.geometry.index.count/3:0;}};
  const i=V8.AJ.findIndex(a=>a[0]==='Quanto aparece');V8.AJ.splice(i+1,0,['Rosto na tela','o rosto de quem você joga, à esquerda, sente o que o corpo sente',()=>settings.rosto?1:0,v=>{settings.rosto=!!v;},0,1,1]);
}
