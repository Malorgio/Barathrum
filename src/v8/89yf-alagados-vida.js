/* ---------- V8.89yf — OS ALAGADOS: ÁGUA E PLANTA ----------
   A planta é a sonda de quem não tem vara: junco cresce em água de canela, nenúfar só onde não dá pé, capim ferrugem só em turfa que segura.
   Tudo aqui é forma própria, sem foto de fora. Cada espécie tem malha de perto e malha leve; as duas trocam por tamanho, sem salto.
   Quadras de 12 m, sempre as mesmas; só desenha o que a câmera pode ver. */
vida:if(V8.alagado&&V8.alagado.lido){
  const A=V8.alagado,{mix,ss,clamp,noise,fbm,rnd}=V8,hyp=Math.hypot,PI=Math.PI,V=(x,y,z)=>new THREE.Vector3(x,y,z),raiz=new THREE.Group();raiz.name='alagados';raiz.userData.keep=true;scene.add(raiz);A.raiz=raiz;
  /* ================= ÁGUA ================= */
  const NO=10,ondas=Array.from({length:NO},()=>new THREE.Vector4(0,0,-99,0));let io=0;
  A.onda=(x,z,f)=>{ondas[io].set(x,z,V8.uTime.value,Math.min(f,1.5));io=(io+1)%NO;};
  A.espirra=(x,z,f)=>{if(A.fundura(x,z)<.03)return false;A.onda(x,z,f);spawnBurst(x,A.nivel(x,z)+.03,z,0x6a6248,Math.min(14,3+f*9|0));return true;};
  const RU='float ch(vec2 a){a=fract(a*vec2(.1031,.1130));a+=dot(a,a.yx+33.33);return fract((a.x+a.y)*a.x*7.13);}float cn(vec2 a){vec2 i=floor(a),f=fract(a);f=f*f*(3.-2.*f);return mix(mix(ch(i),ch(i+vec2(1,0)),f.x),mix(ch(i+vec2(0,1)),ch(i+1.),f.x),f.y);}';
  const aguaM=P=>{const mt=P.mata?1:0,m=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.09,metalness:0,envMapIntensity:mt?.34:.58,transparent:true,depthWrite:false});m.userData.v8a=true;const[x0,z0,x1,z1]=P.box;
    m.onBeforeCompile=s=>{s.uniforms.uTc=V8.uTime;s.uniforms.uO={value:ondas};s.uniforms.ar=V8.chaoU.ar;s.uniforms.uVe=V8.uWind;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vL;').replace('#include <begin_vertex>','#include <begin_vertex>\nvL=position.xz;');
      s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>\nvarying vec2 vL;uniform highp sampler2DArray ar;uniform float uTc,uVe;uniform vec4 uO[${NO}];vec2 cG;float cLe,cFu;${RU}`)
       .replace('#include <map_fragment>',`{vec2 q=vL;float D=length(vViewPosition),pt=1.-smoothstep(25.,70.,D);cG=vec2(0.);float ab=0.;
         cFu=-(texture(ar,vec3((q-vec2(${x0}.,${z0}.))/vec2(${x1-x0}.,${z1-z0}.),${P.camada}.)).b*2.55-1.6);
         if(D<40.)for(int i=0;i<${NO};i++){float a=uTc-uO[i].z;if(a<0.||a>3.2)continue;vec2 d=q-uO[i].xy;float r=length(d)+1e-3,fr=.10+.62*a,e=exp(-pow((r-fr)*7.,2.))*exp(-a*1.25)*uO[i].w;cG+=d/r*cos((r-fr)*42.)*e*.34;ab+=uO[i].w*exp(-a*.7)*smoothstep(.55,.0,r);}
         /* vento: arrepio em manchas que correm; o abrigo fica espelho */float ve=smoothstep(.42,.70,cn(q*.045+uTc*vec2(.05,.03)))*(.35+uVe)*${mt?'.35':'1.'};
         cG+=vec2(cn(q*2.3+uTc*.35)-.5,cn(q*2.3+9.-uTc*.31)-.5)*(.035+.16*ve)+vec2(cn(q*7.+uTc*.7)-.5,cn(q*7.+4.-uTc*.6)-.5)*(.012+.10*ve)*pt;
         float n=cn(q*.33+3.)*.6+cn(q*1.4)*.4,cel=cn(q*62.);
         /* ${mt?'lentilha-d’água: tapete que se abre onde alguém passa e que o fundo escuro não tem':'nata de ferro e folha podre, só encostada na beira'} */
         ${mt?`cLe=smoothstep(.50,.60,n+.06*(cel-.5)-ab*.35+smoothstep(.9,.3,cFu)*.10)*smoothstep(.28,.48,cel+smoothstep(.52,.66,n)*.4);vec3 cl=mix(vec3(.034,.046,.014),vec3(.080,.092,.030),cn(q*41.+2.))*(.7+.6*cn(q*.21));`
               :`cLe=smoothstep(.20,.03,cFu)*smoothstep(.50,.72,n+.25*(cel-.5)-ab*.3)*.75;vec3 cl=mix(vec3(.105,.062,.030),vec3(.070,.060,.040),cn(q*3.));`}
         vec3 ag=mix(${mt?'vec3(.030,.031,.019),vec3(.007,.008,.006)':'vec3(.050,.043,.026),vec3(.012,.013,.012)'},smoothstep(.12,.75,cFu));
         diffuseColor.rgb=mix(ag,cl*(1.+cG.x*2.),cLe);
         float fr=pow(1.-clamp(dot(normalize(vViewPosition),normalize(vNormal)),0.,1.),3.),al=1.-exp(-max(0.,cFu)*${mt?'5.2':'4.2'});
         diffuseColor.a=max(cLe,mix(al,1.,fr*.85))*smoothstep(-.02,.035,cFu+.02*(n-.5));if(diffuseColor.a<.01)discard;}`)
       .replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(roughness,.85,cLe);').replace('#include <normal_fragment_maps>','normal=normalize(normal+(viewMatrix*vec4(-cG.x,0.,-cG.y,0.)).xyz*mix(1.,.35,cLe));');};m.customProgramCacheKey=()=>'alagado-agua'+mt;return m;};
  const agua=P=>{/* só as quadras de 16 m que têm água */const T=16,[x0,z0,x1,z1]=P.box,g=new V8Geo();for(let z=z0;z<z1;z+=T)for(let x=x0;x<x1;x+=T){let m=9;for(let j=0;j<=8;j++)for(let i=0;i<=8;i++)m=Math.min(m,A.lido(P,x+i*2,z+j*2));if(m>-.02)continue;const a=g.v(x,0,z,0,1,0);g.v(x,0,z+T,0,1,0);g.v(x+T,0,z+T,0,1,0);g.v(x+T,0,z,0,1,0);g.q(a,a+1,a+2,a+3);}
    const h=new THREE.Mesh(g.build(false),aguaM(P));h.position.y=P.L;h.updateMatrix();h.matrixAutoUpdate=false;h.geometry.computeBoundingSphere();h.receiveShadow=true;h.renderOrder=2;h.userData.keep=true;h.userData.tag='agua';raiz.add(h);return h;};
  /* ================= MATÉRIA DA PLANTA ================= */
  const uP={value:V(0,0,0)},folhaM=(id,{ve=.10,luz=.35,grao=0}={})=>{const m=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide});m.userData.v8a=true;
    return(r0,r1)=>{const c=m.clone();c.userData.v8a=true;const F={value:new THREE.Vector4(...r0,...r1)};c.userData.F=F;
      c.onBeforeCompile=s=>{s.uniforms.uTc=V8.uTime;s.uniforms.uVe=V8.uWind;s.uniforms.uP=uP;s.uniforms.uF=F;s.uniforms.uTl=A.uTl;
        s.vertexShader='uniform float uTc,uVe;uniform vec3 uP;uniform vec4 uF;varying float vH;varying vec3 vG;\n'+s.vertexShader.replace('#include <begin_vertex>',`vec3 ip=instanceMatrix[3].xyz;float di=distance(ip.xz,uP.xz)+fract(ip.x*7.3+ip.z*3.1)*5.,kk=smoothstep(uF.x,uF.y,di)*(1.-smoothstep(uF.z,uF.w,di));/* folha encostada no olho virava tábua na frente da tela: some antes de chegar lá */kk*=smoothstep(.7,1.9,distance(ip.xz,cameraPosition.xz));vec3 transformed=position*kk;vH=position.y;vG=(instanceMatrix*vec4(position,1.)).xyz;
          float fa=ip.x*.35+ip.z*.22,on=sin(uTc*1.15+fa)*.6+sin(uTc*2.7+fa*2.3)*.25,ho=position.y*length(instanceMatrix[1].xyz);transformed.x+=${ve.toFixed(3)}*(.25+uVe)*on*ho*min(ho,1.4);transformed.z+=${(ve*.6).toFixed(3)}*(.25+uVe)*cos(uTc*.9+fa)*ho*min(ho,1.4);`);
        /* folha fina deixa a luz passar: contra o sol o capim acende, e não vira recorte preto */
        s.fragmentShader='uniform vec3 uTl;varying float vH;varying vec3 vG;'+(grao?'float gh(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}float gn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(gh(i),gh(i+vec3(1,0,0)),f.x),mix(gh(i+vec3(0,1,0)),gh(i+vec3(1,1,0)),f.x),f.y),mix(mix(gh(i+vec3(0,0,1)),gh(i+vec3(1,0,1)),f.x),mix(gh(i+vec3(0,1,1)),gh(i+vec3(1,1,1)),f.x),f.y),f.z);}':'')+'\n'+(grao?s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n{float g=gn(vG*9.)*.5+gn(vG*31.)*.3+gn(vG*83.)*.2;diffuseColor.rgb*=mix(1.,.25+1.5*g,'+grao.toFixed(2)+');diffuseColor.r*=1.+.35*(gn(vG*4.)-.5);}'):s.fragmentShader).replace('#include <normal_fragment_begin>',THREE.ShaderChunk.normal_fragment_begin.replace(/gl_FrontFacing \? 1\.0 : - ?1\.0/,'1.0')).replace('#include <opaque_fragment>',`outgoingLight+=diffuseColor.rgb*uTl*${luz.toFixed(2)};\n#include <opaque_fragment>`);};
      c.customProgramCacheKey=()=>'alag-'+id;return c;};};
  A.uTl={value:new THREE.Color(0,0,0)};
  /* ================= FORMA ================= */
  const novo=()=>({p:[],n:[],c:[],i:[]}),malha=o=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(o.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(o.n,3));g.setAttribute('color',new THREE.Float32BufferAttribute(o.c,3));g.setIndex(o.i);return g;};
  /* lâmina: pé b, rumo a, inclina el, comprimento L, largura w, queda q, s segmentos; cor do pé e da ponta */
  const lamina=(o,b,a,el,L,w,q,s,c0,c1,perfil)=>{const e0=o.p.length/3,ca=Math.cos(a),sa=Math.sin(a);let x=0,y=0,t=el;for(let j=0;j<=s;j++){const u=j/s,ww=w*(perfil?perfil(u):1-u*u*.92),px=b.x+ca*x,pz=b.z+sa*x,py=b.y+y;const c=[0,1,2].map(k=>mix(c0[k],c1[k],Math.pow(u,.8)));
      if(j===s&&!perfil){o.p.push(px,py,pz);o.n.push(ca*.35,.94,sa*.35);o.c.push(...c);}else for(const g of[-1,1]){o.p.push(px-sa*ww*g*.5,py,pz+ca*ww*g*.5);o.n.push(ca*.35-sa*g*.25,.9,sa*.35+ca*g*.25);o.c.push(...c);}
      if(j<s){const k=e0+j*2;if(j===s-1&&!perfil)o.i.push(k,k+1,k+2);else o.i.push(k,k+1,k+2,k+1,k+3,k+2);}
      x+=Math.cos(t)*L/s;y+=Math.sin(t)*L/s;t-=q/s*(1+u*1.2);}};
  const capim=(sd,n,h,w,s,ab,c0,c1)=>{const o=novo(),r=rnd(sd);for(let i=0;i<n;i++){const a=i*2.399+r(),d=Math.sqrt((i+.5)/n)*ab*.30,k=.80+r()*.35;lamina(o,V(Math.cos(a)*d,-.05,Math.sin(a)*d),a+(r()-.5)*.8,1.45-d/ab*1.3-r()*.35,h*(.62+r()*.5),w*(.8+r()*.4),.5+r()*1.0,s,c0.map(v=>v*k*.55),c1.map((v,q)=>v*k*(q===2?.9+r()*.2:1)));}return malha(o);};
  /* junco: haste roliça e reta, escura, com a flor parda um palmo abaixo da ponta */
  const junco=(sd,n,h,s,w)=>{const o=novo(),r=rnd(sd);for(let i=0;i<n;i++){const a=r()*6.283,d=Math.sqrt(r())*.26,L=h*(.6+r()*.5),e=1.50-r()*.22,k=.8+r()*.4,b=V(Math.cos(a)*d,-.35,Math.sin(a)*d);lamina(o,b,a,e,L+.35,w,.10+r()*.18,s,[.022*k,.026*k,.014*k],[.112*k,.116*k,.054*k]);
      if(r()<.45){const f=V(b.x+Math.cos(a)*Math.cos(e)*L*.72,b.y+(L+.35)*.80,b.z+Math.sin(a)*Math.cos(e)*L*.72);for(let q=0;q<(s>1?3:1);q++)lamina(o,f,a+q*2.1,.5,.085,.045,0,1,[.085,.050,.024],[.060,.036,.020],u=>u<.5?1:.6);}}return malha(o);};
  /* touceira: pedestal de raiz e palha, com cabeleira que cai até a água */
  const touceira=(sd,n,s)=>{const o=novo(),r=rnd(sd),K=s>1?11:7,J=s>1?5:3,e0=o.p.length/3;for(let j=0;j<=J;j++){const u=j/J,R=mix(.37,.25,ss(0,1,u))*(u===1?.05:1),y=mix(-.45,.36,Math.sin(u*PI/2));for(let k=0;k<=K;k++){const a=k/K*6.283,q=1+.22*(noise(Math.cos(a)*2+sd,Math.sin(a)*2+j*.7)-.5)*2,x=Math.cos(a)*R*q,z=Math.sin(a)*R*q;o.p.push(x,y,z);o.n.push(Math.cos(a)*(1-u*.7),.25+u,Math.sin(a)*(1-u*.7));const c=.35+.65*u;o.c.push(.052*c,.040*c,.024*c);}}
    for(let j=0;j<J;j++)for(let k=0;k<K;k++){const a=e0+j*(K+1)+k;o.i.push(a,a+K+1,a+1,a+1,a+K+1,a+K+2);}
    for(let i=0;i<n;i++){const a=i*2.399+r(),q=Math.sqrt((i+.5)/n),d=q*.30,k=.75+r()*.45,cai=q>.40;lamina(o,V(Math.cos(a)*d,.36-q*q*.16,Math.sin(a)*d),a+(r()-.5)*.7,cai?.75-r()*.4:1.4-q*.5,cai?.72+r()*.45:.48+r()*.45,(s>1?.018:.045)*(.8+r()*.4),cai?2.0+r()*.9:.9+r(),s>1?4:2,[.060*k,.050*k,.026*k],cai?[.165*k,.112*k,.056*k]:[.120*k,.112*k,.050*k]);}return malha(o);};
  /* almofada de musgo: três gomos que se encostam */
  const almofada=(sd,n)=>{const o=novo(),r=rnd(sd);for(let b=0;b<3;b++){const e0=o.p.length/3,X=b?Math.cos(b*2.2)*.42:0,Z=b?Math.sin(b*2.2)*.42:0,R=b?.40:.58,H=b?.10:.16,J=n>8?4:2;for(let j=0;j<=J;j++)for(let k=0;k<=n;k++){const u=j/J,a=k/n*6.283,q=1+.30*(noise(Math.cos(a)*1.6+sd+b*3,Math.sin(a)*1.6)-.5),d=R*Math.cos(u*PI/2)*q,y=H*Math.sin(u*PI/2)-.05,m=noise(Math.cos(a)*d*9+sd,Math.sin(a)*d*9);o.p.push(X+Math.cos(a)*d,y,Z+Math.sin(a)*d);o.n.push(Math.cos(a)*Math.cos(u*1.4),.35+Math.sin(u*1.57),Math.sin(a)*Math.cos(u*1.4));const c=(.55+.45*u)*(.75+m*.5);o.c.push(c,c,c);}for(let j=0;j<J;j++)for(let k=0;k<n;k++){const a=e0+j*(n+1)+k;o.i.push(a,a+n+1,a+1,a+1,a+n+1,a+n+2);}}/* pelo da almofada: sem ele o contorno é de pedra */if(n>8)for(let i=0;i<130;i++){const a=r()*6.283,q=Math.sqrt(r()),k=.8+r()*.6;lamina(o,V(Math.cos(a)*q*.62,.13*(1-q*q)-.02,Math.sin(a)*q*.62),r()*6.28,.9+r()*.5,.05+r()*.06,.012,.6,1,[.6*k,.6*k,.6*k],[1.25*k,1.25*k,1.1*k]);}return malha(o);};
  /* nenúfar: folhas com o corte até o meio, uma ou outra de borda erguida */
  const nenufar=(sd,n,seg)=>{const o=novo(),r=rnd(sd);for(let i=0;i<n;i++){const a=i*2.399+r(),d=Math.sqrt(i/n)*.95,x=Math.cos(a)*d,z=Math.sin(a)*d,R=.15+r()*.13,g=r()*6.28,e0=o.p.length/3,k=.7+r()*.5,ma=r()<.22,c=ma?[.105*k,.072*k,.030*k]:[.046*k,.060*k,.026*k];o.p.push(x,.012,z);o.n.push(0,1,0);o.c.push(...c.map(v=>v*1.25));for(let s=0;s<=seg;s++){const b=g+.16+s/seg*(6.283-.32),er=.010+(noise(b*1.3+i,sd)>.62?.035:0);o.p.push(x+Math.cos(b)*R,er,z+Math.sin(b)*R);o.n.push(Math.cos(b)*.12,1,Math.sin(b)*.12);o.c.push(...c.map(v=>v*.8));if(s)o.i.push(e0,e0+s+1,e0+s);}}return malha(o);};
  /* lírio-amarelo do brejo: folha de espada e flor solta no alto */
  const lirio=(sd,n,s)=>{const o=novo(),r=rnd(sd);for(let i=0;i<n;i++){const a=r()*6.283,k=.8+r()*.4;lamina(o,V(Math.cos(a)*r()*.16,-.2,Math.sin(a)*r()*.16),a,1.42-r()*.28,.8+r()*.45,.042,.45+r()*.5,s,[.026*k,.034*k,.016*k],[.092*k,.110*k,.044*k]);}
    for(let f=0;f<3;f++){const a=f*2.1+r(),h=.78+r()*.28,b=V(Math.cos(a)*.09,-.1,Math.sin(a)*.09);lamina(o,b,a,1.45,h+.1,.014,.1,2,[.03,.04,.018],[.05,.06,.026],()=>1);for(let q=0;q<(s>1?5:3);q++)lamina(o,V(b.x+Math.cos(a)*h*.12,h-.02,b.z+Math.sin(a)*h*.12),a+q*1.257,.75,.085,.060,1.9,s>1?2:1,[.36,.235,.030],[.43,.30,.050],u=>u<.3?.5:1-.5*u);}return malha(o);};
  A.forma={novo,malha,lamina,folhaM,capim,junco,touceira,almofada,nenufar,lirio};
  /* ================= ESPÉCIES =================
     [id, malha perto, malha leve, raio perto, raio leve, matéria, teto perto, teto leve] */
  const E={},FE=[[.075,.050,.026],[.205,.118,.052]],PA=[[.070,.058,.032],[.185,.148,.080]];
  const cria=(id,ge,gl,R0,R1,mt,n0,n1,o={})=>{const f=folhaM(id,mt),M=(g,n,a,b)=>{const m=new THREE.InstancedMesh(g,f(a,b),n);m.count=0;m.frustumCulled=false;m.receiveShadow=true;m.castShadow=false;m.userData.keep=true;m.userData.tag='alagado';m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);m.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(n*3).fill(1),3);m.instanceColor.setUsage(THREE.DynamicDrawUsage);raiz.add(m);return{m,n:0,max:n};};
    E[id]={id,R0,R1,ra:o.ra||1,a:M(ge,n0,[-2,-1],[R0,R0+6]),b:gl?M(gl,n1,[R0-1,R0+5],[R1-14,R1]):null};};
  cria('ferrugem',capim(11,26,.82,.014,3,1,...FE),capim(12,8,.86,.050,2,1,...FE),36,165,{ve:.10,luz:.5},4200,8000,{ra:.62});
  cria('palha',capim(21,24,.58,.012,3,1.25,...PA),capim(22,7,.60,.046,2,1.25,...PA),32,140,{ve:.09,luz:.5},3600,6000,{ra:.62});
  cria('junco',junco(31,34,1.30,2,.024),junco(32,12,1.32,1,.060),40,190,{ve:.05,luz:.4},2200,4600,{ra:.72});
  cria('touceira',touceira(41,150,2),touceira(42,38,1),34,170,{ve:.03,luz:.35,grao:.5},420,900);
  cria('musgo',almofada(51,12),almofada(52,6),30,110,{ve:0,luz:.12,grao:.9},900,1700,{ra:.7});
  cria('nenufar',nenufar(61,17,9),nenufar(62,11,5),34,150,{ve:0,luz:.2},420,900);
  cria('lirio',lirio(71,13,3),lirio(72,7,2),38,120,{ve:.05,luz:.45},200,380);
  A.E=E;A.cria=cria;
  /* ---- quadra: o que nasce em 12 m ---- */
  const T=12,QU=new Map(),Mx=new THREE.Matrix4(),Q=new THREE.Quaternion(),Eu=new THREE.Euler(),Pv=V(0,0,0),Sv=V(1,1,1),k_=(a,b)=>(a+4000)*8192+b+4000;
  A.livres=[];/* [x,z,r] onde nada cresce: fogo, abrigo, pedra */
  const PLANTA={charco:(P,r,x0,z0,poe)=>{const cx=x0+T/2,cz=z0+T/2,f1=noise(cx*.027+5,cz*.027),f2=noise(cx*.04+31,cz*.04+8);
      for(let i=0;i<230;i++){const x=x0+r()*T,z=z0+r()*T,h=A.lido(P,x,z),q=r(),g=noise(x*.11+3,z*.11),t=A.trilha(x,z)[0];if(h>3)continue;const d=P.beira(x,z);if(d>14)continue;
        const na=t>1.5+q*.8;
        if(h>.13){if(!na)continue;/* turfa firme: ferrugem no alto, palha no meio */if(g<.20+q*.16)continue;const fe=noise(x*.035+70,z*.035)+(h-.25)*.7>.50;poe(fe?'ferrugem':'palha',x,h-.03,z,(.85+q*.70)*mix(.7,1.15,ss(.36,.7,g))*(t<4?.75:1),.85+r()*.35);}
        else if(h>-.34&&h<.07){/* junco: de canela a joelho, em moita fechada, nunca no fundo */const m=noise(x*.075+19,z*.075+4)*.7+noise(x*.3,z*.3)*.3;if(m>.43+q*.12&&t>2.2&&h>-.32+q*.10)poe('junco',x,h,z,(.72+q*.5),.8+r()*.4);}}
      for(let i=0;i<9;i++){const x=x0+r()*T,z=z0+r()*T,h=A.lido(P,x,z),t=A.trilha(x,z);if(h>2)continue;if(h>.0&&h<.30&&t[0]>2&&P.beira(x,z)<4)poe('musgo',x,h-.02,z,.4+r()*.8,.8+r()*.4,f2+(r()-.5)*.35>.52?[.098,.058,.036]:[.070,.080,.034]);}
      for(let i=0;i<4;i++){const x=x0+r()*T,z=z0+r()*T,h=A.lido(P,x,z),t=A.trilha(x,z);if(h<.10&&h>-.55&&t[0]>2.4&&f1>.38)poe('touceira',x,Math.max(h,-.22)+.02,z,.8+r()*.7,.85+r()*.3);}
      for(let i=0;i<5;i++){const x=x0+r()*T,z=z0+r()*T,h=A.lido(P,x,z);if(h<-.74&&f2>.34)poe('nenufar',x,0,z,.8+r()*.8,.85+r()*.3);}
      if(f1>.58)for(let i=0;i<3;i++){const x=x0+r()*T,z=z0+r()*T,h=A.lido(P,x,z);if(h>-.26&&h<.02&&A.trilha(x,z)[0]>1.8)poe('lirio',x,h,z,.8+r()*.4,.9+r()*.2);}}};
  A.PLANTA=PLANTA;
  const quadra=(a,b)=>{const x0=a*T,z0=b*T,P=A.lug(x0+T/2,z0+T/2),S={};if(!P||!P.pele||!PLANTA[P.id]||P.beira(x0+T/2,z0+T/2)>26)return null;const r=rnd((a+1500)*1237+(b+1500)*2903+9);const LV=A.livres.filter(l=>Math.abs(l[0]-x0-T/2)<T/2+l[2]+.6&&Math.abs(l[1]-z0-T/2)<T/2+l[2]+.6);
    PLANTA[P.id](P,r,x0,z0,(id,x,y,z,e,k,cor,ey)=>{for(const l of LV)if(hyp(l[0]-x,l[1]-z)<l[2]+E[id].ra*.3)return;if(A.naPrancha(x,z))return;Q.setFromEuler(Eu.set((r()-.5)*.12,r()*6.283,(r()-.5)*.12));Mx.compose(Pv.set(x,P.L+y,z),Q,Sv.set(e,e*(ey||1),e));const s=S[id]||(S[id]={m:[],c:[]});s.m.push(...Mx.elements);const c=cor||[1,1,1];s.c.push(c[0]*k,c[1]*k,c[2]*k);});
    let n=0;for(const id in S){n++;S[id].m=new Float32Array(S[id].m);S[id].c=new Float32Array(S[id].c);S[id].n=S[id].m.length/16;}return n?{S,x:x0+T/2,z:z0+T/2,y:P.L}:null;};
  /* ---- quem aparece: por quadra, dentro do que a câmera abarca ---- */
  const RM=192,fr=new THREE.Frustum(),es=new THREE.Sphere(V(0,0,0),11),mv=new THREE.Matrix4(),cD=V(0,0,0),oD=V(9,9,9);let ca=1e9,cb=1e9,fila=[],oX=1e9,oZ=1e9,sujo=false,tU=0;A.conta={};
  const arruma=()=>{const c=camera.position;camera.updateMatrixWorld();fr.setFromProjectionMatrix(mv.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));for(const k in E){E[k].a.n=0;if(E[k].b)E[k].b.n=0;}const L=[];for(const q of QU.values()){if(!q.v)continue;const d=hyp(q.v.x-c.x,q.v.z-c.z);if(d>RM+9)continue;es.center.set(q.v.x,q.v.y+.6,q.v.z);es.radius=11+d*.17+4;if(d>14&&!fr.intersectsSphere(es))continue;L.push([d,q.v]);}L.sort((a,b)=>a[0]-b[0]);
    const bota=(o,s,n)=>{n=Math.min(n,o.max-o.n);if(n<=0)return;o.m.instanceMatrix.array.set(n===s.n?s.m:s.m.subarray(0,n*16),o.n*16);o.m.instanceColor.array.set(n===s.n?s.c:s.c.subarray(0,n*3),o.n*3);o.n+=n;};
    for(const[d,q]of L)for(const id in q.S){const e=E[id],s=q.S[id];if(d<e.R0+15)bota(e.a,s,s.n);if(e.b&&d>e.R0-12&&d<e.R1+9)bota(e.b,s,d<e.R0+22?s.n:Math.ceil(s.n*mix(1,e.ra*.75,ss(e.R0+22,e.R1*.8,d))));}
    for(const k in E)for(const o of[E[k].a,E[k].b])if(o){o.m.count=o.n;o.m.visible=o.n>0;V8.sobe(o.m.instanceMatrix,o.n);V8.sobe(o.m.instanceColor,o.n);A.conta[k+(o===E[k].a?'':'~')]=o.n;}};
  A.refaz=()=>{QU.clear();ca=1e9;};
  const anda=ms=>{const c=camera.position,a=Math.floor(c.x/T),b=Math.floor(c.z/T);uP.value.copy(c);
    if(a!==ca||b!==cb){ca=a;cb=b;fila=[];const R=Math.ceil(RM/T);for(const[k,q]of QU)if(Math.max(Math.abs(q.a-a),Math.abs(q.b-b))>R+3)QU.delete(k);for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++){const d=i*i+j*j;if(d<=R*R+2&&!QU.has(k_(a+i,b+j)))fila.push([d,a+i,b+j]);}fila.sort((p,q)=>q[0]-p[0]);}
    const t0=performance.now();while(fila.length&&performance.now()-t0<ms){const[,i,j]=fila.pop();QU.set(k_(i,j),{a:i,b:j,v:quadra(i,j)});sujo=true;}
    camera.getWorldDirection(cD);const t=performance.now(),gi=cD.dot(oD)<.985,an=hyp(c.x-oX,c.z-oZ)>3.5;if(gi||an||sujo&&(t-tU>300||!fila.length)){tU=t;oX=c.x;oZ=c.z;oD.copy(cD);sujo=false;arruma();}};
  /* ---- liga e desliga ---- */
  A.obras=[];/* {perto(x,z), monta()} dos lugares, em 89yg */
  let ps=0,on=false;const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);const p=player.pos;let P=null;if(player.zone==='vila')for(const q of A.LUG){const[a,b,c,d]=q.box;if(p.x>a-260&&p.x<c+260&&p.z>b-260&&p.z<d+260){P=q;break;}}
    for(const q of A.LUG)if(q.pele&&!q.agua){q.agua=agua(q);A.refaz();}
    const v=!!P&&P.pele&&!A.desliga;if(v!==on){on=v;raiz.visible=v;}A.pronto=v&&!fila.length;if(!v)return;
    {const s=V8.solCor;A.uTl.value.setScalar(.55*(dayCycle.daylight||0)*(1-.55*(weather.cur.dark||0)));}
    anda(V8.montaChao?10:1.3);
    /* quem anda na água deixa anel */const f=player.swimming?0:A.fundura(p.x,p.z),vel=hyp(player.vel.x,player.vel.z);if(f>.04&&vel>.4){ps-=dt*vel;if(ps<=0){ps=.62;const s=(io%2?1:-1)*.16;A.espirra(p.x+Math.cos(player.yaw)*s,p.z-Math.sin(player.yaw)*s,.25+Math.min(.9,vel*.14));}}
    for(const e of enemies)if(!e.dead&&e.zone==='vila'&&(e._al=(e._al||Math.random()*.5)-dt)<0){e._al=.45;if(hyp(e.pos.x-p.x,e.pos.z-p.z)<40&&A.fundura(e.pos.x,e.pos.z)>.05)A.onda(e.pos.x,e.pos.z,.4);}};
}
