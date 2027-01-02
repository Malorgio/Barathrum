/* ---------- NOITE ESTRELADA: O CÉU ----------
   Fases 5 e 6 de docs/CEUS.md; prévia em previas/noite-estrelada. Aprovado por Felipe em 25/12.
   Céu em volta de um polo: a mesma estrela volta na mesma hora e estação, e as seis constelações do Barathrum nascem, sobem
   e se põem. Uma nuvem de pontos, um domo com a Via Láctea assada uma vez, a lua com fase, as nuvens da noite e a estrela cadente.
   Não depende do jogo: quem liga é o 89zk. Eixos: leste +x, norte -z. Ano de 72 dias (12 meses de 6), lua de 12 dias. */
V8.ceuNoite=function(THREE,rr,{raio=1600}={}){
  const R=Math.PI/180,V=(x,y,z)=>new THREE.Vector3(x,y,z),LAT=38*R,CICLO90=!/[?&]ciclo=antes/.test(location.search),ANO=CICLO90?12:72,LUA=CICLO90?4:12;/* com o dia de 90 minutos (05b, 31/12): mês de 1 dia e lua de 4, perto do ritmo de antes */
  let sm=20261225;const rnd=()=>{sm=sm+0x6D2B79F5|0;let t=Math.imul(sm^sm>>>15,1|sm);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
  /* giro do céu: polo ao norte, a 38 graus de altura */
  const INC=new THREE.Quaternion().setFromAxisAngle(V(1,0,0),LAT-Math.PI/2),Y=V(0,1,0),qa=new THREE.Quaternion();
  const giro=(dia,h,q=new THREE.Quaternion())=>q.copy(INC).multiply(qa.setFromAxisAngle(Y,-2*Math.PI*(h/24+(dia-1+h/24)/ANO)));
  const rumo=(az,alt)=>V(Math.sin(az*R)*Math.cos(alt*R),Math.sin(alt*R),-Math.cos(az*R)*Math.cos(alt*R));

  /* ---- constelações: [x para a direita, y para cima (graus), grandeza, cor] e os traços ---- */
  const C=[
   {id:'sino',esc:1.2,nome:'O Sino Partido',az:350,alt:60,mes:1.3,e:[[0,9.5,1.9],[-3,6.6,2.3],[3,6.6,2.2],[-4.3,1.2,2.4],[4.4,1.6,2.1],[-7.2,-4.8,1.6],[7.2,-4.4,1.5],[-1.2,-5.4,2.4],[2.6,-8.6,2.3],[.2,-1.6,2.6,0,'falta']],t:[[0,1],[1,3],[3,5],[0,2],[2,4],[4,6],[5,7],[6,8]]},
   {id:'dragao',esc:1.4,nome:'O Dragão da Montanha',az:301,alt:34,mes:6.2,e:[[0,0,.7,'olho'],[-13.5,-1.5,2.0],[-10,1.2,1.9],[-10.2,-3.4,2.7],[-6.4,4.6,2.3],[-1,6.2,2.0],[4.4,4.4,2.2],[7,-.4,2.0],[4.6,-5.2,2.3],[-.6,-6.8,2.5],[-4.6,-9.6,2.7],[1.6,12.6,2.1],[9.6,11.2,1.9]],t:[[1,2],[1,3],[2,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,10],[5,11],[11,12],[12,6]]},
   {id:'afogado',esc:1.5,nome:'O Afogado',az:186,alt:38,mes:8.1,e:[[-13,1.2,1.4],[-9,.4,2.5],[-6,0,2.0],[-8,6.8,2.2],[-12,11.6,1.8],[-7.6,-6.6,2.3],[-11.6,-11,1.9],[2.6,-.4,2.1],[8.6,2.6,2.3],[14.6,3.8,1.7],[8.4,-3.8,2.4]],t:[[0,1],[1,2],[2,3],[3,4],[2,5],[5,6],[2,7],[7,8],[8,9],[7,10]]},
   {id:'conta',esc:1.35,nome:'A Conta',az:102,alt:35.5,mes:11.5,e:[-9.6,-6.4,-3.2,0,3.2,6.4,9.6].map(x=>[x,x*.22,1.7,0,'fixa']),t:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6]]},
   {id:'lampiao',esc:1.3,nome:'O Lampião',az:58,alt:30,mes:3.7,e:[[0,-.4,.6,'chama'],[0,11.4,2.1],[-3.6,6.8,2.0],[3.6,6.8,2.1],[-4.6,-5.6,1.9],[4.6,-5.6,2.0],[0,-8.4,2.5]],t:[[1,2],[1,3],[2,4],[3,5],[4,6],[6,5],[2,3]]},
   {id:'rosto',esc:1.35,nome:'O Rosto',az:146,alt:41.5,mes:5.3,e:[[-3.3,3,1.2],[3.3,3,1.2],[-7,6.6,2.2],[-1.6,6.2,2.6],[1.6,6.2,2.6],[7,6.6,2.2],[0,-1.8,2.3],[-3,-5.6,2.5],[3,-5.6,2.5],[-7,-2.6,2.3],[7,-2.6,2.3],[0,-10,1.9]],t:[[2,3],[4,5],[7,8],[2,9],[9,11],[11,10],[10,5]]}];
  const P=[],inv=new THREE.Quaternion();
  const COR={olho:[1,.30,.16],chama:[1,.70,.34]};
  const poe=(v,m,c,tipo=0)=>P.push([v,m,c,tipo]);
  const tom=()=>{const k=rnd();return k<.22?[.82,.89,1]:k<.62?[.92,.95,1]:k<.88?[1,.96,.90]:[1,.87,.74];};
  /* ruído de valor em 3D: faz os vazios e as nuvens de estrela */
  const ha=(x,y,z)=>{const h=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return h-Math.floor(h);},no=(x,y,z)=>{const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z),s=t=>t*t*(3-2*t),a=s(x-i),b=s(y-j),c=s(z-k);let v=0;for(let q=0;q<8;q++){const u=q&1,w=q>>1&1,o=q>>2;v+=ha(i+u,j+w,k+o)*(u?a:1-a)*(w?b:1-b)*(o?c:1-c);}return v;},fb=(v,e)=>no(v.x*e+9,v.y*e+5,v.z*e+2)*.55+no(v.x*e*2.3+3,v.y*e*2.3,v.z*e*2.3+7)*.30+no(v.x*e*5.1,v.y*e*5.1+4,v.z*e*5.1)*.15;
  for(const c of C){/* no meio da estação dela, às 22h, a constelação está no rumo e na altura certos */
    giro(c.mes*6+1,22,inv).invert();const d=rumo(c.az,c.alt),dir=V().crossVectors(d,Y).normalize(),cima=V().crossVectors(dir,d);c.p=c.e.map(([x,y,m,cor,tp])=>{
      const w=d.clone().addScaledVector(dir,Math.tan(x*c.esc*R)).addScaledVector(cima,Math.tan(y*c.esc*R)).normalize().applyQuaternion(inv);
      poe(w,m,COR[cor]||(tp==='fixa'?[.93,.95,1]:tom()),tp==='fixa'?1:tp==='falta'?2:0);return w;});
    c.c=d.applyQuaternion(inv);}
  /* ---- campo com fundo: vazios negros, nuvens de estrela, aglomerados e poucas gigantes; perto das constelações só as miúdas ---- */
  const GAL=V(.52,.46,.72).normalize(),GC=V().crossVectors(GAL,V(.2,1,-.3)).normalize(),GN=V().crossVectors(GAL,GC);
  const N=26000,ka=.40*Math.LN10,sorteia=(a,b)=>Math.log(Math.exp(ka*a)+rnd()*(Math.exp(ka*b)-Math.exp(ka*a)))/ka,perto=v=>C.some(c=>c.c.dot(v)>.935);
  const solta=()=>{const z=rnd()*2-1,a=rnd()*6.2832,r=Math.sqrt(1-z*z);return V(Math.cos(a)*r,z,Math.sin(a)*r);},gs=()=>(rnd()+rnd()+rnd()-1.5)*1.3;
  /* aglomerados: punhados apertados de irmãs, cada um com cor e tamanho próprios */
  for(let i=0;i<20;i++){let c=solta();if(rnd()<.6){c.addScaledVector(GAL,-c.dot(GAL)*(.75+rnd()*.2)).normalize();}const q=10+rnd()*rnd()*90|0,ab=(.5+rnd()*rnd()*4.2)*R,k=tom(),m0=3.8+rnd()*1.6,lo=V().crossVectors(c,Y).normalize(),al=V().crossVectors(lo,c),es=.35+rnd()*.65,g=rnd()*3.14;if(perto(c))continue;
    for(let j=0;j<q;j++){const u=gs()*ab,w=gs()*ab*es;poe(c.clone().addScaledVector(lo,u*Math.cos(g)-w*Math.sin(g)).addScaledVector(al,u*Math.sin(g)+w*Math.cos(g)).normalize(),Math.max(m0,m0+rnd()*3.4-.3),rnd()<.7?k:tom());}}
  /* gigantes soltas: poucas, só um pouco maiores que o resto */
  for(let i=0;i<14;i++){const v=solta();if(!perto(v))poe(v,1.4+rnd()*1.0,tom());}
  while(P.length<N){const v=solta(),b=v.dot(GAL),nu=fb(v,2.6),va=Math.pow(Math.max(0,(nu-.30)/.42),2.4),D=.22+.60*va+1.7*Math.exp(-b*b/.035)*(.25+va);if(rnd()*1.5>D)continue;
    let m=sorteia(2.2,6.9);if(m<4.4&&perto(v))m=4.4+rnd()*2.4;poe(v,m,tom());}
  const n=P.length,pos=new Float32Array(n*3),cor=new Float32Array(n*3),ex=new Float32Array(n*3);
  P.forEach(([v,m,c,tp],i)=>{pos.set([v.x*raio,v.y*raio,v.z*raio],i*3);cor.set(c,i*3);ex.set([m,rnd()*6.283,tp],i*3);});
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('cor',new THREE.BufferAttribute(cor,3));g.setAttribute('ex',new THREE.BufferAttribute(ex,3));
  g.boundingSphere=new THREE.Sphere(V(0,0,0),raio*1.01);
  const U={t:{value:0},esc:{value:0},px:{value:1},luar:{value:0},falta:{value:1},tinta:{value:V(1,1,1)}};
  const adit={transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false,toneMapped:false};
  const estrelas=new THREE.Points(g,new THREE.ShaderMaterial({...adit,uniforms:U,vertexShader:`attribute vec3 cor,ex;uniform float t,esc,px,luar,falta;uniform vec3 tinta;varying vec3 vC;varying float vG;
    void main(){vec3 w=normalize(mat3(modelMatrix)*position);float h=max(w.y,0.),ar=exp(-h*7.5),m=ex.x+ar*2.6;
      /* anoitece: primeiro as grandes, depois as miúdas; a lua apaga as fracas */
      float lim=mix(-1.6,7.2,esc)-luar*1.15,ve=smoothstep(0.,.9,lim-m)*smoothstep(-.005,.05,w.y);
      float vivo=ex.z==1.?0.:1.,ci=1.+vivo*(.07+.42*ar)*(sin(t*(5.+ex.y)+ex.y*9.)*.6+sin(t*11.3+ex.y*31.)*.4);
      float f=pow(10.,-.128*(m-2.2));if(ex.z==2.)ve*=falta;
      vG=clamp((2.9-m)*.36,0.,1.);gl_PointSize=px*(1.55+1.9*min(f,1.2)*min(f,1.2)+vG*vG*9.);
      vC=mix(cor*tinta,cor*tinta*vec3(1.,.84,.70),ar*.6)*min(f*1.25,1.)*ve*ci*.92;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w*.999999;if(ve<.004)gl_Position=vec4(2.,2.,2.,1.);}`,
    fragmentShader:`varying vec3 vC;varying float vG;void main(){float d=length(gl_PointCoord-.5)*2.;float miolo=smoothstep(mix(1.,.42,vG),mix(.20,.06,vG),d),halo=(pow(max(0.,1.-d),5.)*.22+pow(max(0.,1.-d),2.2)*.05)*vG;gl_FragColor=vec4(vC*(miolo+halo),1.);}`}));
  estrelas.frustumCulled=false;estrelas.renderOrder=-7;

  /* ---- Via Láctea: assada uma vez na placa (3072x1536), com braço, bojo, fenda de poeira e nuvens de estrela miúda ---- */
  const alvo=new THREE.WebGLRenderTarget(3072,1536,{minFilter:THREE.LinearMipmapLinearFilter,generateMipmaps:true,depthBuffer:false,wrapS:THREE.RepeatWrapping,anisotropy:4});
  const assaVia=()=>{const c=new THREE.Scene(),k=new THREE.OrthographicCamera(-1,1,1,-1,0,1),m=new THREE.ShaderMaterial({toneMapped:false,depthTest:false,uniforms:{A:{value:GAL},B:{value:GC},D:{value:GN}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader:`varying vec2 v;uniform vec3 A,B,D;
    float ha(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
    float no(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(ha(i),ha(i+vec3(1,0,0)),f.x),mix(ha(i+vec3(0,1,0)),ha(i+vec3(1,1,0)),f.x),f.y),mix(mix(ha(i+vec3(0,0,1)),ha(i+vec3(1,0,1)),f.x),mix(ha(i+vec3(0,1,1)),ha(i+vec3(1,1,1)),f.x),f.y),f.z);}
    float fb(vec3 p){float a=.5,s=0.;for(int i=0;i<7;i++){s+=a*no(p);p=p*2.03+vec3(7.1,3.3,5.7);a*=.52;}return s;}
    void main(){float la=(v.x-.5)*6.28318,al=(v.y-.5)*3.14159;vec3 d=vec3(cos(al)*cos(la),sin(al),cos(al)*sin(la));
      float b=dot(d,A),cl=dot(d,B),sl=dot(d,D);vec3 q=d*4.+vec3(11.);float to=fb(q*.8)-.5;b+=to*.10;
      float bojo=exp(-pow(max(0.,1.-cl)*2.1,1.4)),larg=mix(.105,.235,bojo),faixa=exp(-b*b/(larg*larg))*mix(.40,1.,bojo),veu=exp(-abs(b)/.34)*.13;
      float nuv=smoothstep(.30,.78,fb(q*2.3+to*2.));
      float po=fb(q*2.9+vec3(3.,b*9.,to*3.)),rasga=1.-abs(2.*fb(q*1.7+vec3(20.))-1.);
      float fenda=exp(-pow((b-.018-to*.10)/mix(.035,.060,bojo),2.))*smoothstep(.34,.62,po+.10*bojo);
      float fio=smoothstep(.80,.97,rasga)*exp(-b*b/.022)*smoothstep(.35,.6,po);
      float L=faixa*(.34+.95*nuv)*(1.-.86*fenda)*(1.-.62*fio)+veu;
      float gs=faixa*(.35+1.3*nuv),grao=pow(no(d*430.),6.)*gs*1.5+pow(no(d*260.+9.),8.)*gs*1.6;L*=.62+.75*pow(fb(d*34.+vec3(5.)),1.6)*1.6;
      vec3 c=mix(vec3(.72,.78,.88),vec3(.93,.86,.77),clamp(bojo*.95+nuv*.12,0.,1.))*L;c*=mix(vec3(1.),vec3(1.02,.88,.78),clamp(fenda+fio,0.,1.)*.6);
      float ro=smoothstep(.70,.86,fb(q*3.7+40.))*exp(-b*b/.012)*(1.-fenda);c+=vec3(.42,.32,.32)*ro*.12;c+=vec3(.85,.9,1.)*grao*1.7*(1.-.8*fenda)*(1.-.5*fio);
      /* véu de poeira neutro, só para o vazio não ser chapado */
      c+=vec3(.20,.22,.25)*pow(smoothstep(.42,.88,fb(d*2.6+vec3(50.))),1.6)*.22;
      gl_FragColor=vec4(sqrt(max(c,0.)*.55),1.);}`});
   c.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),m));const a=rr.getRenderTarget(),sh=rr.shadowMap.needsUpdate,cp=rr.clippingPlanes;rr.clippingPlanes=[];rr.setRenderTarget(alvo);rr.render(c,k);rr.setRenderTarget(a);rr.clippingPlanes=cp;rr.shadowMap.needsUpdate=sh;m.dispose();};assaVia();
  const UV={m:{value:alvo.texture},esc:U.esc,luar:U.luar,lua:{value:V(0,1,0)},tinta:U.tinta};
  const via=new THREE.Mesh(new THREE.SphereGeometry(raio*1.01,64,40),new THREE.ShaderMaterial({...adit,side:THREE.BackSide,uniforms:UV,vertexShader:'varying vec3 e,w;void main(){e=position;w=mat3(modelMatrix)*position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`uniform sampler2D m;uniform float esc,luar;uniform vec3 lua,tinta;varying vec3 e,w;float ru(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
    void main(){vec3 d=normalize(e);float h=normalize(w).y;if(h<-.02)discard;vec2 u=vec2(atan(d.z,d.x)/6.28318+.5,asin(clamp(d.y,-1.,1.))/3.14159+.5);
      vec2 gx=dFdx(u),gy=dFdy(u);gx.x-=floor(gx.x+.5);gy.x-=floor(gy.x+.5);vec3 c=textureGrad(m,u,gx,gy).rgb;c*=c/.55;float ar=exp(-max(h,0.)*6.);
      c*=mix(vec3(1.),vec3(1.,.82,.66),ar)*(1.-ar)*smoothstep(.60,1.,esc);float pl=max(dot(normalize(w),lua),0.);c*=tinta*(1.-luar*.72);vec3 lz=mix(vec3(.52,.57,.64),tinta,.4)*(pow(pl,9.)*.030+pow(pl,70.)*.055+pow(pl,700.)*.12);gl_FragColor=vec4(c*.27+lz*luar*esc+(ru(gl_FragCoord.xy)-.5)/255.,1.);}`}));
  via.frustumCulled=false;via.renderOrder=-8;

  /* ---- lua: relevo assado uma vez (cor e altura), aceso pela fase; no escuro, luz cinzenta ---- */
  const chao=new THREE.WebGLRenderTarget(1024,1024,{type:THREE.HalfFloatType,minFilter:THREE.LinearMipmapLinearFilter,generateMipmaps:true,depthBuffer:false,anisotropy:4});
  const assaLua=()=>{const c=new THREE.Scene(),k=new THREE.OrthographicCamera(-1,1,1,-1,0,1),m=new THREE.ShaderMaterial({toneMapped:false,depthTest:false,vertexShader:'varying vec2 v;void main(){v=uv*2.-1.;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`varying vec2 v;
    vec3 h3(vec3 p){p=vec3(dot(p,vec3(127.1,311.7,74.7)),dot(p,vec3(269.5,183.3,246.1)),dot(p,vec3(113.5,271.9,124.6)));return fract(sin(p)*43758.5453);}
    float no(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i).x,h3(i+vec3(1,0,0)).x,f.x),mix(h3(i+vec3(0,1,0)).x,h3(i+vec3(1,1,0)).x,f.x),f.y),mix(mix(h3(i+vec3(0,0,1)).x,h3(i+vec3(1,0,1)).x,f.x),mix(h3(i+vec3(0,1,1)).x,h3(i+vec3(1,1,1)).x,f.x),f.y),f.z);}
    float fb(vec3 p){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*no(p);p=p*2.07+5.3;a*=.5;}return s;}
    /* crateras: bacia, borda alta e respingo claro; tamanhos sorteados por célula */
    vec2 cr(vec3 p,float q){vec3 i=floor(p),f=fract(p);float h=0.,b=0.;for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){vec3 g=vec3(x,y,z),r=h3(i+g);if(r.z>q)continue;float ra=.12+.34*r.x*r.y,d=length(g+r*.8+.1-f)/ra;h+=(smoothstep(1.,.35,d)*-1.+exp(-pow((d-1.)*4.2,2.))*.62)*ra;b+=exp(-d*.9)*step(.86,h3(i+g+9.).x)*.8;}return vec2(h,b);}
    void main(){float r2=min(dot(v,v),1.);vec3 n=vec3(v,sqrt(1.-r2)),w=n+.22*(vec3(fb(n*2.3),fb(n*2.3+9.),fb(n*2.3+21.))-.5);
      float mar=smoothstep(.43,.62,fb(w*1.35+vec3(2.7,8.1,1.9)));vec2 a=cr(n*2.6+4.,.55),b=cr(n*5.7+1.,.60),c=cr(n*12.+7.,.60),e=cr(n*25.+3.,.55);
      float k=1.-mar*.72,h=(a.x*.42+b.x*.26)*k+c.x*.13*k+e.x*.06+(fb(n*9.)-.5)*.10*k-mar*.05;
      float al=mix(.86+(fb(n*6.)-.5)*.34,.56+(fb(n*8.+3.)-.5)*.26,mar)+(a.y+b.y*.7)*.16*(1.-mar*.4)+c.y*.05;
      gl_FragColor=vec4(al*mix(vec3(1.,.975,.93),vec3(.88,.94,1.),mar),h);}`});
   c.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),m));const a=rr.getRenderTarget(),cp=rr.clippingPlanes,sh=rr.shadowMap.needsUpdate;rr.clippingPlanes=[];rr.setRenderTarget(chao);rr.render(c,k);rr.setRenderTarget(a);rr.clippingPlanes=cp;rr.shadowMap.needsUpdate=sh;m.dispose();};assaLua();
  const UL={anda:{value:V(1,0,0)},fase:{value:new THREE.Vector2(0,1)},op:{value:1},m:{value:chao.texture},baixo:{value:0},claro:{value:0}},disco=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.ShaderMaterial({transparent:true,depthWrite:false,fog:false,toneMapped:false,uniforms:UL,vertexShader:`uniform vec3 anda;uniform vec2 fase;varying vec2 v;varying vec3 vL;varying float vg;
    /* vira para o plano da tela aqui, com a câmera que está desenhando: redonda também na borda e nunca de lado */
    void main(){v=uv*2.-1.;vec4 c=modelViewMatrix*vec4(0.,0.,0.,1.);float t=length(modelMatrix[0].xyz);vec2 a=normalize((viewMatrix*vec4(anda,0.)).xy+1e-5);
      vL=normalize(vec3(a*fase.x,fase.y));vg=3.14159265-atan(a.y,a.x);c.xy+=position.xy*t*max(.2,-c.z/length(c.xyz));gl_Position=projectionMatrix*c;gl_Position.z=gl_Position.w*.999999;/* no fundo do céu: a serra além de 1.600 m também passa na frente dela */}`,
    fragmentShader:`uniform float op,baixo,claro;uniform sampler2D m;varying vec2 v;varying vec3 vL;varying float vg;
    void main(){float r=length(v),bo=1.-smoothstep(.985,1.,r);if(bo<=0.)discard;vec3 L=normalize(vL);float c=cos(vg),s=sin(vg);mat2 M=mat2(c,s,-s,c);vec2 p=M*v*.995,u=p*.5+.5;const float e=1./900.;vec4 k=texture2D(m,u);
      float hx=texture2D(m,u+vec2(e,0.)).a-texture2D(m,u-vec2(e,0.)).a,hy=texture2D(m,u+vec2(0.,e)).a-texture2D(m,u-vec2(0.,e)).a;vec3 n=vec3(v,sqrt(max(0.,1.-r*r)));vec2 g=vec2(hx,hy)*M;float bd=smoothstep(1.,.80,r);n=normalize(n-vec3(g*8.*bd,0.));
      float l=dot(n,L),b=dot(vec3(v,sqrt(max(0.,1.-r*r))),L),cheia=smoothstep(-.2,-.95,-L.z),dia=smoothstep(-.02,mix(.42,.16,cheia),l)*smoothstep(-.10,.05,b)*mix(1.,.86+.14*bd,cheia);k.rgb*=1.-clamp((hx-hy)*5.5,-.22,.22)*cheia;
      vec3 q=mix(vec3(dot(k.rgb,vec3(.33))),k.rgb,.6)*dia*.94*vec3(.97,.98,1.)+k.rgb*vec3(.045,.055,.070)*(1.-dia);q*=mix(vec3(1.),vec3(1.,.83,.66),baixo);/* com o céu ainda claro só a parte acesa aparece, pálida, sem aro escuro */gl_FragColor=vec4(mix(q,q*.35+.62,claro*.55),op*bo*mix(mix(.05,1.,smoothstep(0.,.10,dia)),smoothstep(.05,.9,dia)*.55,claro));}`}));
  disco.frustumCulled=false;disco.renderOrder=-5;const tam=raio*.021;disco.scale.set(tam*2,tam*2,1);
  /* noite de luar é a regra. A lua sobe ao anoitecer e se põe ao amanhecer, como no jogo de hoje; a fase vai e volta em doze dias, com uma única noite escura */
  const luaDe=(dia,h)=>{const a=((dia-1+(h<12?-1:0)+.5)/LUA+.46+1)%1,luz=Math.pow((1-Math.cos(2*Math.PI*a))/2,.55),x=((h-18.4)%24+24)%24,H=Math.PI*(x<11.6?x/11.6-.5:.5+(x-11.6)/12.4)/* de dia ela volta por baixo do horizonte até o ponto em que nasce: antes aparecia no leste ao pôr do sol e sumia de repente às 18h24 */,dc=-7*R,S=V(0,Math.cos(LAT),Math.sin(LAT)),pl=V(0,Math.sin(LAT),-Math.cos(LAT));
    return{idade:a,luz,cresce:a<.5,dir:S.multiplyScalar(Math.cos(H)*Math.cos(dc)).add(V(-Math.sin(H)*Math.cos(dc),0,0)).addScaledVector(pl,Math.sin(dc)).normalize()};};

  /* ---- nuvens da noite: passam na frente das estrelas e da lua, com a cor do horizonte; a lua só acende a borda perto dela ---- */
  const TN=512,dn=new Uint8Array(TN*TN*4),gd={},gr=(x,y,f,o)=>{const i=Math.floor(x*f),j=Math.floor(y*f),s=t=>t*t*(3-2*t),a=s(x*f-i),b=s(y*f-j),G=gd[o]||(gd[o]=Float32Array.from({length:f*f},(_,k)=>ha(k%f+o,(k/f|0)+o*3,o))),h=(p,q)=>G[q%f*f+p%f];return(h(i,j)*(1-a)+h(i+1,j)*a)*(1-b)+(h(i,j+1)*(1-a)+h(i+1,j+1)*a)*b;};
  for(let j=0;j<TN;j++)for(let i=0;i<TN;i++){const x=i/TN,y=j/TN;let v=0,w=0,a=.5;for(let o=0;o<6;o++){v+=a*gr(x,y,4<<o,o+1);w+=a*gr(x,y,3<<o,o+11);a*=.5;}const k=(j*TN+i)*4;dn[k]=v*259;dn[k+1]=w*259;dn[k+3]=255;}
  const tn=new THREE.DataTexture(dn,TN,TN);tn.wrapS=tn.wrapT=THREE.RepeatWrapping;tn.minFilter=THREE.LinearMipmapLinearFilter;tn.magFilter=THREE.LinearFilter;tn.generateMipmaps=true;tn.needsUpdate=true;
  const UN={m:{value:tn},cob:{value:.5},op:{value:0},an:{value:0},luar:U.luar,lua:UV.lua,base:{value:V(.02,.03,.04)}};
  const nuvem=new THREE.Mesh(new THREE.SphereGeometry(raio*.95,48,24,0,Math.PI*2,0,Math.PI*.52),new THREE.ShaderMaterial({transparent:true,depthWrite:false,fog:false,side:THREE.BackSide,uniforms:UN,vertexShader:'varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w*.999999;}',
    fragmentShader:`uniform sampler2D m;uniform float cob,op,an,luar;uniform vec3 lua,base;varying vec3 w;
    float den(vec2 p){vec2 q=texture2D(m,p*.55+an*.00012).rg-.5;return texture2D(m,p+q*.16+vec2(an*.00035,an*.0001)).r*.62+texture2D(m,p*2.3-q*.2+vec2(an*.0006,0.)).g*.38;}
    void main(){vec3 d=normalize(w);if(d.y<.0)discard;vec2 p=d.xz/(d.y+.16)*.17;float n=den(p),li=mix(.66,.36,cob),a=smoothstep(li,li+.20,n);if(a<.004)discard;
      vec3 l=normalize(lua);float pl=max(dot(d,l),0.),n2=den(p+normalize(l.xz/(l.y+.16)-d.xz/(d.y+.16)+1e-4)*.012),bo=clamp((n-n2)*5.+.35,0.,1.);
      float perto=pow(pl,10.)*.35+pow(pl,120.)*.9;vec3 c=base*(1.25+(.35+.9*bo)*luar)+vec3(.0022,.0028,.0036)*(1.+2.*luar*bo)+vec3(.075,.090,.112)*luar*perto*(bo*.65+.35)*(1.-a*.55);
      gl_FragColor=vec4(c,a*.82*op*smoothstep(0.,.10,d.y));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}));
  nuvem.frustumCulled=false;nuvem.renderOrder=-4;

  /* ---- estrela cadente: risco fino, menos de um segundo ---- */
  const UC={k:{value:0}},cg=new THREE.BufferGeometry();cg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(12),3));cg.setAttribute('uv',new THREE.BufferAttribute(new Float32Array([0,0,0,1,1,0,1,1]),2));cg.setIndex([0,2,1,1,2,3]);
  const risco=new THREE.Mesh(cg,new THREE.ShaderMaterial({...adit,side:THREE.DoubleSide,uniforms:UC,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform float k;varying vec2 v;void main(){float y=abs(v.y*2.-1.);float la=mix(.18,1.,v.x*v.x),b=pow(max(0.,1.-y/la),2.4);vec3 c=mix(vec3(.80,.66,.56),vec3(.86,.93,1.),smoothstep(.25,.85,v.x));gl_FragColor=vec4(c*k*pow(v.x,1.7)*b*1.0+vec3(1.)*k*pow(v.x,26.)*b*.6,1.);}'}));
  risco.frustumCulled=false;risco.renderOrder=-6;risco.visible=false;let ca=null;
  const cadente=(az=200,alt=58,pa=62)=>{const a=rumo(az,alt),lado=V().crossVectors(a,Y).normalize(),des=V().crossVectors(a,lado).normalize();if(des.y>0)des.negate();ca={t:0,a,d:lado.multiplyScalar(Math.cos(pa*R)).addScaledVector(des,Math.sin(pa*R)),dur:.8};};

  /* ---- traços das constelações: só para mostrar o desenho na prévia ---- */
  const tp=[];for(const c of C)for(const[a,b]of c.t){const p=c.p[a],q=c.p[b],d=q.clone().sub(p),l=d.length(),f=Math.min(.35,.014/l);tp.push(p.clone().addScaledVector(d,f).multiplyScalar(raio),q.clone().addScaledVector(d,-f).multiplyScalar(raio));}
  const tracos=new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(tp),new THREE.LineBasicMaterial({color:0x8fa3c4,transparent:true,opacity:.34,depthWrite:false,fog:false,toneMapped:false}));tracos.frustumCulled=false;tracos.visible=false;

  const ceu=new THREE.Group();ceu.add(via,estrelas,tracos);const raiz=new THREE.Group();raiz.add(ceu,disco,risco,nuvem);raiz.userData.keep=true;raiz.traverse(o=>{o.userData.keep=true;if(o.material)o.material.userData.v8a=true;});
  const ld=V(),t1=V(),t2=V(),t3=V();let luz=null;
  /* esc: 0 dia, 1 noite fechada e limpa; op: quanto do disco da lua aparece; sol: direção do sol */
  function anda({t,dt=.016,dia,hora,esc,op=1,alt=900,pr=1,olho,vento=1,nuvens=.5,tinta,claro}){U.t.value=t;U.esc.value=esc;U.px.value=Math.max(.8,alt*pr/900);
    const f=Math.sin(t*.043)+Math.sin(t*.071+2.);if(tinta)U.tinta.value.copy(tinta);UN.cob.value=nuvens;UN.op.value=esc;if(claro)UN.base.value.copy(claro);UN.an.value+=dt*vento;U.falta.value=Math.min(1,Math.max(0,(f+1.35)*2.2));
    if(olho)raiz.position.set(olho.x,olho.y*.0,olho.z);giro(dia,hora,ceu.quaternion);
    luz=luaDe(dia,hora);ld.copy(luz.dir);const sobe=Math.min(1,Math.max(0,(ld.y+.02)/.14));U.luar.value=Math.pow(luz.luz,1.9)*sobe*op;/* lua fina quase não clareia o ar em volta */
    disco.position.copy(ld).multiplyScalar(raio*.98);disco.up.set(0,1,0);UL.op.value=op*Math.min(1,Math.max(0,(ld.y+.03)/.05));disco.visible=UL.op.value>.01;
    /* o lado aceso olha para o sol, que vai adiante dela no mesmo caminho */
    UL.claro.value=1-Math.min(1,esc*1.6);const cheio=Math.min(1,Math.max(0,(luz.luz-.62)/.2)),cw=1-2*(luz.luz+(1-luz.luz)*cheio)/* quase cheia lia como ovo: ou é cheia, ou é fase que se reconhece */,s=Math.sqrt(Math.max(0,1-cw*cw))*(luz.cresce?1:-1);t1.copy(luaDe(dia,hora+.05).dir).sub(ld).normalize();UL.anda.value.copy(t1);UL.fase.value.set(s,-cw);UV.lua.value.copy(ld);const bx=1-Math.min(1,Math.max(0,(ld.y-.04)/.34));UL.baixo.value=bx*.8;disco.scale.setScalar(tam*2*(1+.10*bx));
    if(ca){ca.t+=dt/ca.dur;const k=ca.t;if(k>=1.25){ca=null;risco.visible=false;}else{risco.visible=true;const c=Math.min(1,k)*.40,r0=Math.max(0,c-.15);t1.copy(ca.a).addScaledVector(ca.d,c).normalize();t2.copy(ca.a).addScaledVector(ca.d,r0).normalize();t3.crossVectors(t1,ca.d).normalize().multiplyScalar(.0021);
      const A=cg.attributes.position;[[t2,-1],[t2,1],[t1,-1],[t1,1]].forEach(([p,l],i)=>A.setXYZ(i,(p.x+t3.x*l)*raio*.97,(p.y+t3.y*l)*raio*.97,(p.z+t3.z*l)*raio*.97));A.needsUpdate=true;UC.k.value=esc*Math.min(1,k*6)*Math.min(1,(1.25-k)*3);}}
    return luz;}
  /* onde está cada constelação agora: rumo e altura em graus */
  const onde=(dia,hora)=>{const q=giro(dia,hora);return C.map(c=>{const d=c.c.clone().applyQuaternion(q);return{id:c.id,nome:c.nome,az:Math.round((Math.atan2(d.x,-d.z)/R+360)%360),alt:Math.round(Math.asin(d.y)/R)};});};
  return{raiz,anda,onde,luaDe,cadente,assa:()=>{assaVia();assaLua();},tracos,via,estrelas,disco,C,n,giro};
};
