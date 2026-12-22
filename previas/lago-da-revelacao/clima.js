/* Hora e clima do lago: uma tabela de estados e a passagem lenta entre eles. Nada aqui explica nada. */
import*as T from'../../three.module.js';import{U,CEU,VST}from'./luz.js';import*as M from'./mundo.js';
const V=(x,y,z)=>new T.Vector3(x,y,z),mix=M.mix;
/* G claridade · cZ alto · cH horizonte · cG claridade · nk névoa (ar, rasteira, altura) · cl nuvem · sol [cor, força, direção] · env céu que ilumina · e exposição · amb mata longe · lam luz da torre */
export const H={
 madrugada:{G:[.30,.035,-1],cZ:[.040,.056,.070],cH:[.235,.285,.305],cG:[.74,.60,.42],nk:[.0019,.0088,4.6],cl:.5,sc:[1,.82,.62],sf:1.1,sd:[22,30,-40],env:2.1,e:1.38,amb:1,lam:1,vt:.12,amp:.012,ln:1},
 inverno:{G:[.42,.06,-1],cZ:[.085,.120,.160],cH:[.36,.41,.45],cG:[.62,.47,.34],nk:[.0021,.0050,3.2],cl:.40,sc:[1,.84,.68],sf:1.6,sd:[30,20,-40],env:1.8,e:1.05,amb:1.7,lam:.5,vt:.02,amp:.004,ln:.7,gel:1},
 dia:{G:[.5,.6,-.8],cZ:[.150,.215,.290],cH:[.56,.62,.66],cG:[.20,.18,.14],nk:[.0008,.0013,5],cl:.52,sc:[1,.93,.82],sf:7.5,sd:[26,38,-10],env:1.7,e:1.22,amb:3.1,lam:0,vt:.17,amp:.025,ln:.12},
 tarde:{G:[-.24,.03,-1],cZ:[.050,.062,.090],cH:[.235,.215,.215],cG:[.88,.40,.17],nk:[.0015,.0042,4.4],cl:.62,sc:[1,.60,.34],sf:1.9,sd:[-26,15,-40],env:2,e:1.35,amb:.82,lam:1.5,vt:.08,amp:.010,ln:.5,ins:1},
 noite:{G:[.55,.5,-1],cZ:[.0055,.0085,.0150],cH:[.0170,.0235,.0330],cG:[.016,.020,.026],nk:[.0016,.0050,3.6],cl:.24,sc:[.55,.68,.95],sf:.24,sd:[24,34,-28],env:2.6,e:3.6,amb:.085,lam:.34,vt:.03,amp:.006,ln:.45,est:1},
 tempestade:{G:[.2,.1,-1],cZ:[.030,.038,.046],cH:[.118,.138,.148],cG:[.055,.055,.052],nk:[.0040,.0030,9],cl:.86,sc:[.7,.8,.9],sf:.30,sd:[10,40,-30],env:2.1,e:1.95,amb:.50,lam:.55,vt:.62,amp:.27,ln:.25,umi:1},
 nevoa:{G:[.30,.05,-1],cZ:[.17,.185,.19],cH:[.245,.27,.278],cG:[.13,.12,.10],nk:[.0150,.030,7],cl:.25,sc:[1,.95,.9],sf:.45,sd:[14,40,-24],env:1.9,e:1.45,amb:.95,lam:1.3,vt:.02,amp:.006,ln:1.25}};
for(const k in H)H[k]={gel:0,est:0,umi:0,ins:0,...H[k]};
export const ORDEM=['madrugada','dia','tarde','noite','tempestade','nevoa','inverno'];
const copia=o=>JSON.parse(JSON.stringify(o)),entre=(a,b,t)=>{const o={};for(const k in b)o[k]=Array.isArray(b[k])?b[k].map((v,i)=>mix(a[k][i],v,t)):mix(a[k],b[k],t);return o;};
export const E={nome:'madrugada',s:copia(H.madrugada),de:null,t:1,dur:1,raio:[],trovao:[],per:null,peixe:null};
export const vai=(n,dur=8)=>{E.nome=n;E.de=copia(E.s);E.t=0;E.dur=Math.max(.001,dur);};
/* o Afogado: braços erguidos, corpo descendo, um pé rente ao lago. O outro pé falta no céu e só aparece na água */
{const az=(a,e)=>{a*=Math.PI/180;e*=Math.PI/180;return[Math.sin(a)*Math.cos(e),Math.sin(e),-Math.cos(a)*Math.cos(e)];};[[-5.9,15.4,.8],[.6,14.6,.65],[-4.6,12.7,.5],[-1.1,12.4,.5],[-2.7,13.1,1],[-3,10.9,.55],[-2.5,8.9,.7],[-3.6,7,.5],[-3,5.3,.75]].forEach(([a,e,w],i)=>U.cs.value[i].set(...az(a,e),w));U.ex.value.set(...az(-1.3,5.6),1);}
export function monta(cena,rr,domo,sol,cheio){const raiz=new T.Group();cena.add(raiz);let pm=new T.PMREMGenerator(rr),alvo=null,tEnv=-9;const ceu=new T.Scene();ceu.add(domo.clone());
 const ilumina=()=>{const r=U.rai.value,e=U.est.value;U.rai.value=0;U.est.value=0;const n=pm.fromScene(ceu,.02,1,6000);U.rai.value=r;U.est.value=e;cena.environment=n.texture;if(alvo)alvo.dispose();alvo=n;};
 const P=(n,f)=>{const g=new T.BufferGeometry();const a=f();for(const k in a)g.setAttribute(k,new T.BufferAttribute(a[k][0],a[k][1]));return g;},so=(o,ord)=>{o.frustumCulled=false;o.renderOrder=ord;o.layers.set(1);o.visible=false;raiz.add(o);return o;},R=M.rnd(9);
 /* chuva: riscos numa caixa que acompanha a câmera */
 const NC=2600,chuva=so(new T.LineSegments(P(NC,()=>{const p=new Float32Array(NC*6),f=new Float32Array(NC*2);for(let i=0;i<NC;i++){const a=[R(),R(),R()];p.set(a,i*6);p.set(a,i*6+3);f[i*2+1]=1;}return{position:[p,3],f:[f,1]};}),new T.ShaderMaterial(VST({transparent:true,depthWrite:false,uniforms:{},vertexShader:'attribute float f;uniform float t;varying float a;void main(){vec3 B=vec3(26.,15.,26.),v=vec3(3.4,-15.,2.2);vec3 p=mod(position*B+v*t*(.9+position.x*.2)-cameraPosition,B)-B*.5+cameraPosition;float D=length(p-cameraPosition);a=(1.-f*.8)*smoothstep(.6,3.,D)*smoothstep(14.,6.,D);p-=v*.032*f;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}',fragmentShader:`varying float a;${CEU}void main(){gl_FragColor=vec4(cH*1.5+vec3(.4)*rai,a*.62*umi);}`}))),6);
 /* onda que bate na pedra e levanta água */
 const BT=[];for(let k=0;k<4000&&BT.length<22;k++){const x=mix(-26,48,R()),z=mix(-92,-7,R()),h=M.alt(x,z);if(h<-.5||h>.15||M.inclina(x,z)<.42||BT.some(b=>Math.hypot(b[0]-x,b[1]-z)<5))continue;BT.push([x,z,R()]);}
 const NB=60,N2=BT.length*NB,bate=so(new T.Points(P(N2,()=>{const p=new Float32Array(N2*3),v=new Float32Array(N2*4);BT.forEach(([x,z,f],i)=>{for(let j=0;j<NB;j++){const k=i*NB+j,a=R()*6.283,l=.4+R()*1.5;p.set([x+(R()-.5)*2.4,.05,z+(R()-.5)*1.6],k*3);v.set([Math.cos(a)*l*.7,2.2+R()*4.2,Math.sin(a)*l*.7,f],k*4);}});return{position:[p,3],v:[v,4]};}),new T.ShaderMaterial(VST({transparent:true,depthWrite:false,uniforms:{h:{value:1080}},vertexShader:'attribute vec4 v;uniform float t,h;varying float a;varying vec3 p;void main(){float c=t*.21+v.w*7.,k=fract(c)*4.7,f=fract(sin(floor(c)*12.9+v.w*78.)*43758.5);float T=k-.0;p=position+v.xyz*T*(.45+f*.8)-vec3(0.,4.6*T*T,0.);p.x+=T*T*.5;a=step(T,1.5)*smoothstep(1.4,.2,T)*step(-.3,p.y)*step(.25,f);vec4 e=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*e;gl_PointSize=min(h*.13*(.4+T)/max(1.,-e.z),60.);}',fragmentShader:`varying float a;varying vec3 p;${CEU}void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(nevoa(cH*1.25+vec3(.3)*rai,p),a*.30*umi*(1.-smoothstep(.2,1.,d)));}`}))),4);
 /* inseto miúdo sobre a água no fim da tarde */
 const NI=260,ins=so(new T.Points(P(NI,()=>{const p=new Float32Array(NI*3);for(let i=0;i<NI;i++){const g=i%5;p.set([[-5,3,9,-12,16][g]+(R()-.5)*3.4,.5+R()*1.3,[-13,-11,-19,-18,-13][g]+(R()-.5)*3.4],i*3);}return{position:[p,3]};}),new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:U.t,k:{value:0},h:{value:1080}},vertexShader:'uniform float t,h;void main(){float s=position.x*91.+position.z*37.;vec3 p=position+.32*vec3(sin(t*1.9+s)+.4*sin(t*5.3+s*2.),.6*sin(t*2.7+s*1.7),cos(t*2.2+s*.6)+.4*cos(t*4.7+s));vec4 e=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*e;gl_PointSize=clamp(h*.011/-e.z,1.,4.);}',fragmentShader:'uniform float k;void main(){gl_FragColor=vec4(.008,.007,.006,.72*k*(1.-smoothstep(.5,1.,length(gl_PointCoord-.5)*2.)));}'})),4);
 /* peixe que sobe: corpo escuro, meio segundo fora da água */
 const pg=new T.SphereGeometry(1,12,8);{const p=pg.attributes.position;for(let i=0;i<p.count;i++){const z=p.getZ(i),k=Math.pow(Math.max(0,1-Math.abs(z)),.12);p.setXYZ(i,p.getX(i)*.045*k,p.getY(i)*.085*k,z*.27);}pg.computeVertexNormals();}const pe=new T.Group();const pm_=new T.MeshStandardMaterial({color:0x2a2d2b,roughness:.35});pe.add(new T.Mesh(pg,pm_));{const c=new T.Mesh(new T.ConeGeometry(.085,.13,3).rotateX(-1.57).scale(.15,1,1).translate(0,0,.30),pm_);pe.add(c);}pe.visible=false;raiz.add(pe);
 const est={raios:0,prox:3,peixe:7,som:()=>{}};
 est.peixeSobe=(x=-4+R()*14,z=-15-R()*14)=>{E.peixe={x,z,t:0,a:R()*6.28};est.som('peixe',x,z);};
 est.relampago=()=>{E.raio=1;const d=1.4+R()*3.6;/* trovão atrasado: 340 m por segundo */E.trovao.push({em:d,m:d*340});};
 /* algo passa longe, uma vez, e não volta a passar na mesma noite */
 est.perturba=()=>{if(E.per)return;E.per={t:0};est.som('perturba',-20,-120);};
 est.anda=(t,dt,k=1)=>{if(E.t<1){E.t=Math.min(1,E.t+dt/E.dur);const f=E.t*E.t*(3-2*E.t);E.s=entre(E.de,H[E.nome],f);}
  const s=E.s;U.G.value.set(...s.G).normalize();U.cZ.value.setRGB(...s.cZ);U.cH.value.setRGB(...s.cH);U.cG.value.setRGB(...s.cG);U.nk.value.set(...s.nk);U.cl.value=s.cl;U.est.value=s.est;U.vt.value=s.vt*(.85+.15*Math.sin(t*.31));U.amp.value=s.amp;U.gel.value=s.gel;U.umi.value=s.umi;U.lnv.value=s.ln;U.amb.value.setScalar(s.amb);
  sol.color.setRGB(...s.sc);sol.intensity=s.sf;cena.environmentIntensity=s.env;chuva.visible=bate.visible=s.umi>.02;ins.visible=s.ins>.02;ins.material.uniforms.k.value=s.ins;
  if(s.umi>.6&&(est.prox-=dt)<0){est.prox=9+R()*11;est.relampago();}
  if(E.raio>0){E.raio-=dt*1.9;const r=Math.max(0,E.raio);U.rai.value=r*r*(.55+.45*Math.sign(Math.sin(r*31)))*.85;}else U.rai.value=0;
  for(const q of E.trovao)if((q.em-=dt)<0&&!q.ok){q.ok=1;est.som('trovao',0,-q.m);}E.trovao=E.trovao.filter(q=>!q.ok);
  if((s.umi<.1&&s.gel<.1)&&(est.peixe-=dt)<0){est.peixe=16+R()*26;est.peixeSobe();}
  if(E.peixe){const q=E.peixe;q.t+=dt;const v=q.t/.62;pe.visible=v<1;pe.position.set(q.x+Math.cos(q.a)*v*.8,Math.sin(v*Math.PI)*.42-.08,q.z+Math.sin(q.a)*v*.8);pe.rotation.set(0,0,0);pe.lookAt(pe.position.x-Math.cos(q.a),pe.position.y-Math.cos(v*Math.PI)*1.2,pe.position.z-Math.sin(q.a));U.anel.value.set(q.x,q.z,q.t,Math.max(0,1-q.t/6));if(q.t>6){E.peixe=null;U.anel.value.w=0;}}
  if(E.per&&E.per.t<26){const q=E.per;q.t+=dt;const v=q.t/26;U.per.value.set(mix(-52,16,v),-112-v*24,.94,Math.sin(Math.PI*v)*1.15);}else U.per.value.w=0;
  if(tEnv<0||E.t<1&&t-tEnv>.6||E.t>=1&&est.env!==E.nome){tEnv=t;ilumina();if(E.t>=1)est.env=E.nome;return true;}return false;};
 est.direcao=()=>E.s.sd;est.zera=()=>{E.per=null;};return est;}
