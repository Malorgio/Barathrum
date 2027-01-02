/* ---------- V8.89zzz4 — O ROSTO NA TELA (prova, 28/12/2026) ----------
   Pedido de Felipe: na ponta esquerda, o rosto 3D de quem se joga, vivo, reagindo aos estados, como nos retratos de Warcraft.
   É o corpo de verdade: mesma malha, mesmos ossos, mesmo cabelo, barba, roupa e elmo. Só a pintura tem luz e emoção próprias.
   A câmera anda presa à cabeça; desenha 15 vezes por segundo, em nitidez própria (não perde com o limite de resolução do M1).
   Ajuste de Felipe (28/12): um disco irmão do minimapa, fechado por um anel fino: metade esquerda vida, metade direita fôlego. Sem barra de armadura.
   Depois: a cabeça deixa de ser sólida e vira aparição translúcida, com o mundo atrás; os estados são círculos em coluna à direita.
   EXPERIÊNCIA GUARDADA, a pedido de Felipe (28/12): as barras e os estados de antes ficam. Só liga pelo console (`rosto`), e não fica gravado. */
retrato:{
  if(!V8.H||!P.ex||!V8.hud){console.warn('retrato sem base');break retrato;}
  const {clamp,ss}=V8,EX=V8.H.ex,E=V8.H.olho,R=Math.random,N=384,DT=13.8,ASP=1;let RS=null,RT,cam,Q,qs,qc,uQ,U,mat,luz,dom=null,erro='';
  const quer=()=>!!(V8.retrato&&V8.retrato.on),V3=THREE.Vector3;

  /* ================= A PINTURA: a do corpo, mais o que o corpo sofre ================= */
  const pintura=()=>{U={...P.ex,uExI:{value:new THREE.Vector4()},uExW:{value:new THREE.Vector4()},uOl:{value:new THREE.Vector2()},uExK:{value:1}};
    const x={uSan:{value:0},uSuor:{value:0},uGelo:{value:0},uTom:{value:new THREE.Vector4(1,1,1,0)}},m=V8.bodyMat(U),f=m.onBeforeCompile,g='float roughnessFactor=gR';Object.assign(U,x);U.uRo={value:P.ex.uRo.value.clone()};
    m.onBeforeCompile=sh=>{f(sh);Object.assign(sh.uniforms,x);if(sh.fragmentShader.split(g).length!==2)throw new Error('retrato: gancho da pintura');
      sh.fragmentShader=sh.fragmentShader.replace('uniform vec4 uRo,uCic[3];',`uniform vec4 uRo,uCic[3],uTom;uniform float uSan,uSuor,uGelo;
        /* um fio de sangue: nasce em o, desce l metros, entorta com a pele e engrossa na ponta */
        float fio(vec2 p,vec2 o,float l,float w){float t=(o.y-p.y)/max(l,.001);if(t<-.05||t>1.05)return 0.;float x=p.x-o.x-.0032*sin(p.y*120.+o.x*300.)-.0016*sin(p.y*310.+o.x*90.),e=w*(.65+.5*t)*smoothstep(1.05,.93,t)*smoothstep(-.05,.03,t);return smoothstep(e,e*.45,abs(x));}`)
       .replace(g,`if(gC>7.5&&gC<8.5){float lu=dot(diffuseColor.rgb,vec3(.3,.59,.11));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(lu)*uTom.rgb*1.05,uTom.w);
          float fa=exp(-pow((abs(pR.x)-.045)/.022,2.)-pow((pR.y+.008)/.030,2.))+.7*exp(-pow(pR.x/.014,2.)-pow((pR.y+.002)/.016,2.));
          diffuseColor.rgb*=mix(vec3(1.),vec3(1.32,.66,.60),clamp(fa*max(uGelo*.9,uSuor),0.,1.));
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
    luz={h:new THREE.HemisphereLight(0x8fa3b8,0x1a1511,.22)};RS.add(luz.h);for(const[k,cor,i,x,y,z]of[['f',0xf2d3b4,2.3,-2.3,1.35,1.05],['a',0xb4cde6,5.6,2.2,1.5,-1.5],['b',0x8fa9c6,1.6,-2.2,1.1,-1.6]]){const l=luz[k]=new THREE.DirectionalLight(cor,i);l.userData.d=new V3(x,y,z);RS.add(l,l.target);}
    cam=new THREE.PerspectiveCamera(22,ASP,.05,6);RT=new THREE.WebGLRenderTarget(Math.round(N*ASP),N,{type:THREE.HalfFloatType,samples:4});
    RS.environment=scene.environment;RS.environmentIntensity=.12;uQ={t:{value:RT.texture},px:{value:1/N},tp:{value:0},san:{value:0},cor:{value:new V3(.62,.67,.68)},bate:{value:0},morto:{value:0},v:{value:0}};
    qs=new THREE.Scene();qc=new THREE.OrthographicCamera(-1,1,1,-1,0,1);Q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({uniforms:uQ,depthTest:false,depthWrite:false,blending:THREE.NoBlending,toneMapped:false,
      vertexShader:'varying vec2 w;void main(){w=vec2(uv.x,1.-uv.y);gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader:`varying vec2 w;uniform sampler2D t;uniform float px,bate,morto,v,tp,san;uniform vec3 cor;
        vec3 ac(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}float L(vec3 c){return dot(c,vec3(.3,.59,.11));}
        float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
        float fb(vec2 p){return n2(p)*.55+n2(p*2.1+3.)*.3+n2(p*4.3+7.)*.15;}
        void main(){float r=length(w-.5),pe=1.-smoothstep(.05,.30,w.y);/* o pescoço se desfaz em névoa que sobe */
          float f1=fb(vec2(w.x*5.,w.y*4.-tp*.32)),f2=fb(vec2(w.x*9.+4.,w.y*5.-tp*.6));vec2 u=w+vec2(f1-.5,(f2-.5)*.5)*(.006+.10*pe*pe+bate*.03);
          vec4 q=texture2D(t,u);vec3 c=ac(q.rgb/max(q.a,.001)*.74),b=vec3(0.),gx=vec3(0.),gy=vec3(0.);float ba=0.,s2=0.;
          for(int i=0;i<8;i++){float an=float(i)*.7854;vec2 o=vec2(cos(an),sin(an));vec4 s=texture2D(t,u+o*px*2.6);vec3 z=ac(s.rgb/max(s.a,.001)*.74)*s.a;b+=z;ba+=s.a;gx+=z*o.x;gy+=z*o.y;s2+=texture2D(t,u+o*px*9.).a;}
          b/=max(ba,.001);c=max(vec3(0.),c+(c-b)*.5);float l=pow(L(c),.4545);l=mix(l,l*l*(3.-2.*l),.7);
          float tr=clamp(length(vec2(L(gx),L(gy)))*1.5,0.,1.)*smoothstep(5.,8.,ba),bo=q.a*(1.-smoothstep(.50,.98,s2/8.));/* traço por dentro e contorno por fora */
          float sg=smoothstep(.70,.84,1.-max(q.g,q.b)/max(q.r,.0005))*san;
          /* cinza de osso com um fio de frio; o estado só puxa o tom de leve, da mesma família do anel e do minimapa */
          vec3 g=mix(cor*vec3(.17,.19,.22),cor,smoothstep(.05,.62,l));g=mix(g,vec3(.86,.85,.80),smoothstep(.62,1.05,l)*.55);g+=cor*tr*.20+cor*bo*.34;
          g=mix(g,vec3(.50,.10,.08)*(.6+.8*l),sg);g=mix(g,vec3(.70,.34,.29)*(.35+l),bate*.65);g=mix(g,vec3(L(g))*vec3(.55,.62,.70),morto);
          float al=q.a*clamp(.20+.50*l+.35*tr+.45*bo+sg*.35,0.,.86)*(1.-pe*(1.-smoothstep(.42,.70,f1)*.8))*(.94+.06*sin(tp*1.7));al*=1.-.35*morto;
          /* clarão rente e fios de névoa que sobem da cabeça */
          float fora=1.-q.a,ha=smoothstep(0.,.55,s2/8.)*.20,to=0.;for(int i=1;i<5;i++){float k=float(i);vec2 o=vec2((fb(vec2(w.x*7.+k,w.y*3.-tp*.45))-.5)*.10*k,-.040*k);to+=texture2D(t,w+o).a*(1.-k*.2);}to=to*.30*smoothstep(.50,.74,f2)*smoothstep(.5,.40,r);
          float aura=fora*clamp(ha+to,0.,.8);vec3 av=mix(cor*vec3(.80,.88,1.),cor,.5);
          float fd=mix(.26,.44,smoothstep(.10,.5,r));vec3 fc=mix(vec3(.032,.033,.034),vec3(.24,.03,.02),bate*.6+v*.30);
          float at=al+aura*(1.-al),A=at+fd*(1.-at);vec3 G=(g*al+av*aura*(1.-al)+fc*fd*(1.-at))/max(A,.001);gl_FragColor=vec4(G,A);}`}));Q.frustumCulled=false;qs.add(Q);
    /* o disco: rosto no meio, aro igual ao do minimapa e um anel em duas metades que se tocam; cada uma enche de baixo para cima */
    const css=document.createElement('style'),q='body.v8rosto #hx ';css.textContent=`
      #hx .rt{position:absolute;left:3vw;top:3.4vh;width:calc(var(--u)*${DT});height:calc(var(--u)*${DT});transition:opacity .8s;display:none}${q}.rt{display:block}
      #hx .rt>div{position:absolute;inset:7.2%;border-radius:50%;overflow:hidden;box-shadow:0 0 0 1px rgba(226,212,178,.62),0 0 0 2px rgba(0,0,0,.55);transition:box-shadow .3s}
      #hx .rt>div::after{content:'';position:absolute;inset:0;border-radius:50%;box-shadow:inset 0 0 calc(var(--u)*1.2) rgba(5,4,3,.45)}#hx .rt.bate>div{box-shadow:0 0 0 1px #e0705a,0 0 0 2px rgba(0,0,0,.55),0 0 calc(var(--u)*1.1) rgba(200,50,36,.6)}
      #hx .rt canvas{position:absolute;inset:0;width:100%;height:100%}#hx .rt svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;filter:drop-shadow(0 calc(var(--u)*.15) calc(var(--u)*.4) rgba(0,0,0,.6))}
      #hx .rt .f path{fill:none;stroke-width:18}#hx .rt .f .g{stroke:#b3a283;opacity:.42}#hx .rt .f .c{transition:stroke-dasharray .12s linear}#hx .rt .f .m{stroke:#f0dba6;opacity:0}
      #hx .rt .aro{fill:none;stroke:rgba(226,212,178,.62);stroke-width:1px;vector-effect:non-scaling-stroke}#hx .rt .fu{fill:#0f0c0a;stroke:rgba(0,0,0,.6);stroke-width:3px;vector-effect:non-scaling-stroke}
      #hx .rt .pouco .c{animation:rtP 1.1s infinite}@keyframes rtP{50%{filter:brightness(1.7)}}
      ${q}.vit .b,${q}.vit .oc,${q}.vit .tz{display:none!important}body.v8rosto.v8imerso #hx .rt.fora{opacity:0}
      ${q}.vit{top:3.4vh}${q}.vit.fora{opacity:1}${q}.vit .est{left:calc(var(--u)*${DT+1.1});top:calc(var(--u)*.2)!important;height:calc(var(--u)*${DT});display:flex;flex-flow:column wrap;align-content:flex-start;gap:calc(var(--u)*.7) calc(var(--u)*1)}
      ${q}.est .lz{--q:calc(var(--u)*2.9)}${q}.lz b{clip-path:none;border-radius:50%}${q}.lz>b{background:rgba(226,212,178,.62);box-shadow:0 0 0 1px rgba(0,0,0,.55)}${q}.lz>b>b{inset:1px;background:rgba(15,13,11,.82)}
      ${q}.lz>b>b>b{inset:6%;filter:brightness(1.3) saturate(.5)}${q}.est .lz,${q}.est .grave .lz{filter:drop-shadow(0 1px 2px rgba(0,0,0,.6))}${q}.est .grave .lz>b{background:color-mix(in srgb,rgb(var(--g)) 55%,#a89c80)}
      ${q}.est em{left:calc(100% + var(--u)*.7);top:50%;transform:translateY(-50%);white-space:nowrap}`;document.head.append(css);
    dom=document.createElement('div');dom.className='rt';dom.setAttribute('aria-hidden','true');
    /* metade do anel, da mesma grossura de ponta a ponta */const lua='M0 -48A48 48 0 0 0 0 48L0 43.4A43.4 43.4 0 0 1 0 -43.4Z',arco='M0 45.7A45.7 45.7 0 0 1 0 -45.7',
      lado=(id,c,esp)=>'<g class="'+id+'"'+(esp?' transform="scale(-1 1)"':'')+'><path class="fu" d="'+lua+'"/><g class="f" clip-path="url(#rtL)"><path class="g" pathLength="100" d="'+arco+'"/><path class="c" pathLength="100" stroke="url(#'+c+')" d="'+arco+'"/><path class="m" pathLength="100" d="'+arco+'"/></g></g>',
      gr=(id,a,b,c)=>'<radialGradient id="'+id+'" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="48"><stop offset=".904" stop-color="'+c+'"/><stop offset=".94" stop-color="'+a+'"/><stop offset=".968" stop-color="'+b+'"/><stop offset="1" stop-color="'+c+'"/></radialGradient>';
    dom.innerHTML='<div><canvas></canvas></div><svg viewBox="-50 -50 100 100"><defs><clipPath id="rtL"><path d="'+lua+'"/></clipPath>'+gr('rtV','#742c27','#8a4038','#43150f')+gr('rtF','#59664a','#6f7c5d','#2f3826')+'</defs>'+lado('hp','rtV')+lado('st','rtF',1)+'<circle class="aro" r="48"/><circle class="aro" r="43.4"/><path class="aro" d="M0 -48V-43.4M0 43.4V48"/></svg>';
    tela=dom.querySelector('canvas');cx2=tela.getContext('2d');document.getElementById('hx').prepend(dom);vit=document.querySelector('#hx .vit');
    luas=['hp','st'].map(k=>{const g=dom.querySelector('.'+k);return{g,c:g.querySelector('.c'),r:g.querySelector('.g'),m:g.querySelector('.m'),b:1,t:0};});}
  /* cheia é o máximo de agora; o risco claro marca o máximo com que a pessoa nasceu; o rastro é o que acabou de se perder */
  let tela,cx2,vit,luas;const POS=f=>f<=0?0:f*100,traco=(p,v)=>{if(p.v!==v){p.v=v;p.setAttribute('stroke-dasharray',v);}};
  const mede=()=>{dom.classList.toggle('fora',vit.classList.contains('fora'));document.body.classList.toggle('v8imerso',settings.hudMode==='imersivo');
    const c0=CLASSES[player.classe]&&CLASSES[player.classe].at,A=c0&&V8.prog?V8.prog.doze(c0):null;[[A?V8.prog.vida(A):110,player.maxHp],[A?V8.prog.folego(A):100,player.maxSt]].forEach(([b,m],i)=>{const L=luas[i],q=b/m;L.m.style.opacity=q<.98?.85:0;traco(L.m,'0 '+POS(q).toFixed(1)+' 1.2 300');});},
  enche=D=>{[player.hp/Math.max(1,player.maxHp),player.st/Math.max(1,player.maxSt)].forEach((f,i)=>{f=clamp(f,0,1);const L=luas[i];if(f<L.b-.002){if(f<(L.f??1)-.002)L.t=.6;L.t-=D;if(L.t<=0)L.b=Math.max(f,L.b-D*.9);}else L.b=f;L.f=f;traco(L.c,POS(f).toFixed(1)+' 300');traco(L.r,POS(L.b).toFixed(1)+' 300');});luas[0].g.classList.toggle('pouco',player.hp<player.maxHp*.25&&!player.dead);};

  /* ================= O QUE O ROSTO SENTE ================= [emoção, força, olhos fechados, boca que arfa] */
  const F={n:'',a:'',kn:0,ka:0,q:1,bl:2,b:0,san:0,suor:0,gelo:0,pal:0,ven:0,dor:0,bom:0,gx:0,gy:0,ox:0,oy:0,gt:0,vira:0,lado:0,t:0,hp:null,nv:null,fecha:0,arf:0};
  /* cada emoção: exagero, segunda emoção somada, quanto dela, e a cabeça (queixo: + baixa, - levanta; perto: chega à câmera) */
  const DOSE={raiva:[1.6,'grito',.34,.17,.08],alegre:[1.7,'pisca',.10,-.05,0],alivio:[1.1,'falaO',.30,-.16,0],dor:[1.55,'grito',.28,.05,0],grito:[1.55,'dor',.60,-.05,.05],medo:[1.6,'surpresa',.70,-.04,-.05],triste:[1.7,'cansaco',.30,.10,0],cansaco:[1.15,'triste',.55,.12,0],frio:[1.25,'dor',.50,.13,0],desprezo:[1.6,'dor',.30,.03,0],nojo:[1.35,'dor',.55,.09,0],esforco:[1.45,'raiva',.50,.08,.04],surpresa:[1.3,'',0,0,0]},D0=[1,'',0,0,0];
  function sente(){const p=player,f=p.hp/Math.max(1,p.maxHp),s=p.st/Math.max(1,p.maxSt),es=V8.estados?V8.estados.agora():[],tem=(k,g)=>es.some(e=>e.k===k&&(!g||e.grave));let d=99,ini=null;
    for(const e of enemies)if(!e.dead&&e.zone===p.zone){const q=Math.hypot(e.pos.x-p.pos.x,e.pos.z-p.pos.z);if(q<d){d=q;ini=e;}}
    F.lado=0;if(ini&&d<16){let a=Math.atan2(ini.pos.x-p.pos.x,ini.pos.z-p.pos.z)-P.g.rotation.y;a-=6.2831853*Math.round(a/6.2831853);F.lado=clamp(a,-1,1);}
    F.fecha=0;F.arf=0;if(p.dead){F.fecha=1;return['cansaco',.7];}
    if(F.dor>0)return[F.forte?'grito':'dor',1];if(p.atkT>0)return['esforco',.95];if(p.rollT>0||V8.pulo>.05)return['esforco',.7];
    if(F.bom>0){if(F.al){F.fecha=ss(.15,.5,F.bom)*.78;return['alivio',1];}return['alegre',1];}if(p.eating||V8.ocupado&&V8.ocupado())return['',0];
    if(f<.28){F.arf=.35;return[d<14?'medo':'dor',d<14?.95:.62];}
    if(tem('envenenado')){F.arf=.2;F.fecha=.12;return['nojo',1];}
    if(tem('quebrado'))return['dor',.55];
    if(d<13)return ini&&(ini.boss||(ini.maxHp||0)>400)?['medo',.85]:['raiva',1];
    if(s<.22){F.arf=.8;F.fecha=.18;return['cansaco',1];}
    if(tem('gelando')){F.fecha=.18;return['frio',tem('gelando',1)?1:.7];}
    if(tem('calor')){F.arf=.55;F.fecha=.30;return['cansaco',.8];}
    if(tem('exausto')){F.fecha=.42;return['cansaco',.9];}
    if(tem('sangrando')||f<.5)return['dor',.42];if(tem('faminto',1)||tem('sede',1)){F.arf=.3;return['triste',.95];}
    if(tem('faminto')||tem('sede')||tem('doente'))return['triste',.6];if(tem('imundo'))return['desprezo',.5];if(tem('furtivo'))return['surpresa',.22];return['',0];}
  function vive(D){const p=player,T=F.t+=D,f=clamp(p.hp/Math.max(1,p.maxHp),0,1),k=v=>1-Math.exp(-D*v);
    if(F.hp!==null){const q=F.hp-p.hp;if(q>p.maxHp*.018){F.dor=.45+Math.min(.5,q/p.maxHp*2);F.forte=q>p.maxHp*.16;F.golpe=1;F.gs=R()<.5?-1:1;dom.classList.add('bate');}else if(-q>p.maxHp*.06){F.bom=1.9;F.al=1;}}F.hp=p.hp;
    if(F.nv!==null&&(p.level||1)>F.nv){F.bom=2.6;F.al=0;}F.nv=p.level||1;if(F.dor>0&&(F.dor-=D)<=0)dom.classList.remove('bate');F.bom=Math.max(0,F.bom-D);F.golpe=Math.max(0,(F.golpe||0)-D*3.2);
    const[n,w]=V8.retrato.forca||sente();if(n!==F.n){F.a=F.n;F.ka=F.kn;F.n=n;F.q=0;F.kn=0;}F.q=Math.min(1,F.q+D*(F.dor>0?14:4));F.kn+=(w-F.kn)*k(F.dor>0?22:7);const e=F.q*F.q*(3-2*F.q);
    F.bl-=D;if(F.bl<0){F.b=.17;F.bl=R()<.16?.28:1.8+R()*3.8;}F.b=Math.max(0,F.b-D);const pis=F.b>0?Math.sin(clamp(F.b/.17,0,1)*Math.PI):0,ar=F.arf*(.35+.65*Math.max(0,Math.sin(T*(3.2+F.arf*2.4)))),
      treme=F.n==='frio'?.5+.5*Math.sin(T*47)*Math.sin(T*5.1):0;
    const dz=DOSE[F.n]||D0,m=(a,b)=>a+(b-a)*k(F.dor>0?18:6),em=n=>n==='alivio'?EX.alegre:n==='nojo'||n==='frio'?EX.triste:EX[n]??0;F.dose=m(F.dose??1,dz[0]);F.quei=m(F.quei??0,dz[3]*F.kn);F.perto=m(F.perto??0,dz[4]*F.kn);const K=F.dose;U.uExK.value=K;
    /* o exagero vale para a emoção; pálpebra e fôlego seguem na medida certa */const boca=ar*.62/K,som=dz[1]?dz[2]*F.kn*e:0,usaBoca=boca>som;
    U.uExI.value.set(EX.pisca,em(F.a),em(F.n),usaBoca||!dz[1]?EX.falaA:EX[dz[1]]);U.uExW.value.set(clamp(Math.max(pis,F.fecha),0,1)*(F.n==='dor'||F.n==='cansaco'?.72:1)/K,F.a?F.ka*(1-e):0,F.n?F.kn*(1-treme*.22):0,usaBoca?boca:som);F.rub=m(F.rub??0,F.n==='raiva'||F.n==='grito'||F.n==='esforco'?F.kn:0);
    F.gt-=D;if(F.gt<0){F.gt=.7+R()*2.4;F.gx=(R()*2-1)*.5;F.gy=(R()*2-1)*.18;}const l=F.lado,g=k(24);F.ox+=((l?l*.85:F.gx)-F.ox)*g;F.oy+=(F.gy-F.oy)*g;U.uOl.value.set(F.ox*.0072,F.oy*.006);F.vira+=((l*.30||F.gx*.07)-F.vira)*k(3.2);
    /* o corpo por fora: sangue conforme a vida, suor, gelo, cor */const es=V8.estados?V8.estados.agora():[],tem=q=>es.some(e=>e.k===q);
    const san=Math.max(p.bleed>0?.35:0,1-ss(.12,.80,f));F.san+=(san-F.san)*k(san>F.san?2.2:.35);F.suor+=(Math.max(ss(45,90,p.calor||0),(1-ss(.10,.45,p.st/Math.max(1,p.maxSt)))*.75)-F.suor)*k(.8);F.gelo+=(ss(52,95,p.cold)-F.gelo)*k(.6);F.ven+=((tem('envenenado')?1:0)-F.ven)*k(.9);F.pal+=((p.dead?1:Math.max(1-ss(.08,.40,f),tem('doente')?.45:0))-F.pal)*k(.9);
    U.uSan.value=F.san;U.uSuor.value=F.suor;U.uGelo.value=F.gelo;const t=U.uTom.value;if(F.ven>.05)t.set(.80,1.12,.50,F.ven*.62);else if(F.gelo>F.pal)t.set(.84,1,1.16,F.gelo*.32);else if(F.rub>.05&&F.pal<.2)t.set(1.45,.80,.66,F.rub*.34);else t.set(1.04,1.03,.98,F.pal*.60);
    {const c=uQ.cor.value,[x,y,z]=F.ven>.3?[.58,.67,.50]:F.gelo>.35?[.66,.73,.79]:(p.calor||0)>60?[.74,.64,.52]:f<.28?[.56,.54,.56]:F.n==='raiva'?[.69,.62,.58]:F.n==='alivio'||F.n==='alegre'?[.69,.71,.61]:[.62,.67,.68],w=k(2.2);c.x+=(x-c.x)*w;c.y+=(y-c.y)*w;c.z+=(z-c.z)*w;}
    uQ.san.value=clamp(F.san*3,0,1);uQ.bate.value=F.golpe;uQ.morto.value+=((p.dead?1:0)-uQ.morto.value)*k(1.4);uQ.v.value=f<.28&&!p.dead?.5+.5*Math.sin(T*5.2):0;}

  /* ================= A CÂMERA, PRESA À CABEÇA ================= */
  const M=new THREE.Matrix4(),o=new V3(),q=new THREE.Quaternion(),s=new V3(),a=new V3(),at=new V3(),cima=new V3(),fr=new THREE.Color(),FOGO=new THREE.Color(0xffa860),DIA=new THREE.Color(0xf2d9bf),NOITE=new THREE.Color(0xc7cede);
  function foto(D){vive(D);U.uRo.value.copy(P.ex.uRo.value);U.uRo.value.z*=.55;uQ.tp.value=(F.t%600);/* em 1ª pessoa o jogo encolhe a cabeça; aqui ela volta só durante o retrato */const cs=P.head.scale.x;P.head.scale.setScalar(1);P.g.updateMatrixWorld(true);/* ossos e câmera do mesmo instante: sem isto o rosto escorregava no quadro */const sk=P.body.skeleton;sk.update();sk.frame=-1;M.copy(P.head.matrixWorld).decompose(o,q,s);const T=F.t,y=(E?E[1]:.04)-.030,tr=settings.reduceMotion?0:1,ve=.13+F.vira+Math.sin(T*.37)*.035,sob=Math.sin(T*(F.arf?3.4:1.35))*(F.arf?.0032:.0012)*tr,fr_=F.n==='frio'?Math.sin(T*61)*.0011*tr:0,go=F.golpe*F.golpe*tr;
    const pt=(x,yy,z,v)=>v.set(x,yy,z).applyQuaternion(q).add(o);const q0=F.quei||0,dist=.95-go*.05-(F.perto||0),an=-ve+go*.20*(F.gs||1);
    pt(Math.sin(an)*dist+fr_,y+.043+Math.sin(q0)*dist+sob,Math.cos(an)*dist,a);pt(fr_,y+.020+sob-go*.014,.02,at);cima.set(Math.sin(go*.16*(F.gs||1)),1,0).applyQuaternion(q);cam.position.copy(a);cam.up.copy(cima);cam.lookAt(at);cam.updateMatrixWorld(true);
    for(const k of['f','a','b']){const L=luz[k];pt(L.userData.d.x,L.userData.d.y,L.userData.d.z,L.position);L.target.position.copy(o);}
    /* a luz da frente é a do lugar: dia, noite ou tocha */const h=dayCycle.hour,di=player.zone==='vila'?clamp(Math.min((h-5.5)/2,(19-h)/2),0,1):.25,to=player.torchOn?1:0;fr.copy(NOITE).lerp(DIA,di).lerp(FOGO,to*(1-di*.7));luz.f.color.copy(fr);luz.f.intensity=1.75+di*.65+to*(.5+.18*Math.sin(T*17)*Math.sin(T*7.3));
    const cc=renderer.getClearColor(fr).getHex(),ca=renderer.getClearAlpha(),rt=renderer.getRenderTarget(),ac=renderer.autoClear;
    try{renderer.setRenderTarget(RT);renderer.setClearColor(0,0);renderer.autoClear=true;V8.renderCru.call(renderer,RS,cam);}finally{renderer.setRenderTarget(rt);renderer.setClearColor(cc,ca);renderer.autoClear=ac;if(cs!==1){P.head.scale.setScalar(cs);P.g.updateMatrixWorld(true);}sk.frame=-1;}}

  let ult=0,mT=0,pronto=false;const ck={ms:0,n:0};
  /* antes do quadro do jogo: o retrato é pintado numa imagem à parte, com transparência, e lido um quadro depois, sem fazer a placa esperar */
  const _r=renderer.render;renderer.render=function(sc,c){
    if(sc===scene&&c===camera&&!erro&&started&&!renderer.getRenderTarget()&&!V8.tapado)faz();_r.call(renderer,sc,c);};
  let R2=null,pb=null,fc=null,im=null;const gl=renderer.getContext();
  const manda=()=>{if(fc)return;const w=tela.width,h=tela.height;if(!R2||R2.width!==w||R2.height!==h){if(R2)R2.dispose();R2=new THREE.WebGLRenderTarget(w,h,{depthBuffer:false,generateMipmaps:false});if(pb)gl.deleteBuffer(pb);pb=gl.createBuffer();gl.bindBuffer(gl.PIXEL_PACK_BUFFER,pb);gl.bufferData(gl.PIXEL_PACK_BUFFER,w*h*4,gl.STREAM_READ);gl.bindBuffer(gl.PIXEL_PACK_BUFFER,null);im=cx2.createImageData(w,h);}
    const rt=renderer.getRenderTarget();try{renderer.setRenderTarget(R2);V8.renderCru.call(renderer,qs,qc);gl.bindBuffer(gl.PIXEL_PACK_BUFFER,pb);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,0);fc=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);}finally{gl.bindBuffer(gl.PIXEL_PACK_BUFFER,null);renderer.setRenderTarget(rt);}},
  le=()=>{if(!fc)return;const e=gl.clientWaitSync(fc,0,0);if(e===gl.TIMEOUT_EXPIRED)return;gl.deleteSync(fc);fc=null;if(e===gl.WAIT_FAILED||im.width!==tela.width||im.height!==tela.height)return;gl.bindBuffer(gl.PIXEL_PACK_BUFFER,pb);gl.getBufferSubData(gl.PIXEL_PACK_BUFFER,0,im.data);gl.bindBuffer(gl.PIXEL_PACK_BUFFER,null);cx2.putImageData(im,0,0);};
  function faz(){const on=quer();if(!on&&!pronto)return;if(document.body.classList.contains('v8rosto')!==on)document.body.classList.toggle('v8rosto',on);if(!on)return;
    try{if(!RS)monta();pronto=true;const t=performance.now(),dt=Math.min(.1,(t-ult)/1000);if(dt<1/V8.retrato.hz)return;const b=document.body.classList;if(!b.contains('playing')||b.contains('v8pag')||b.contains('dlg')||b.contains('v8entra')||document.getElementById('pas').classList.contains('on'))return;
      ult=t;if(t-mT>300){mT=t;mede();const h=Math.min(480,Math.round(tela.clientHeight*Math.min(2,devicePixelRatio||1))),w=Math.round(h*ASP);if(h>8&&(tela.height!==h||tela.width!==w)){tela.width=w;tela.height=h;}}
      enche(dt);le();if(!V8.retrato.semF)foto(dt);if(!V8.retrato.semM)manda();ck.ms+=performance.now()-t;ck.n++;
    }catch(e){erro=e.message;console.warn('retrato',e);document.body.classList.remove('v8rosto');}}
  V8.retrato={on:false,hz:12,forca:null,F,ck,get erro(){return erro;},get cena(){return RS;},get tri(){return P.body.geometry.index?P.body.geometry.index.count/3:0;}};
  
}
