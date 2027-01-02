/* ---------- AS VESTES ----------
   Armadura com peso de coisa de verdade. Duas origens:
   · modelo: peça reduzida dos modelos de Felipe por ferramentas/vestes (recorte, 16 mil triângulos, cor, relevo e brilho assados).
     Vem na pose dela, de braço aberto; aqui o braço desce junta por junta, a altura casa com a da pessoa e a largura acompanha o
     tronco sem perder a dobra nem o amassado. O corpo de baixo recolhe, a peça não incha.
   · malha: a camisa de argolas sai da roupa já vestida, ganha o dobro de pontos, cai do peito, dobra na barra e recebe anel por anel.
   Só o jogador veste por aqui; quem ainda não carregou, ou não tem peça nova, segue com a da 41b. */
V8.vestes=(()=>{
const{clamp,mix}=V8,ss=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x);},hyp=Math.hypot,PI=Math.PI,TAU=PI*2;
/* folga: quanto a peça fica fora da roupa de baixo, em metros; duro: chapa não acompanha o músculo, só a largura; mole: a parte de pano da 41b que continua por baixo */
const{mt:mt_}=V8.banca,ACO_V=mt_('metal',0x55514b,0x3b3732,0x261d16,{m:.85,r:.43,b:.8}),ACO_B=mt_('metal',0x6a5f4c,0x463d2f,0x281f15,{m:.85,r:.43,b:.8}),LATAO_V=mt_('metal',0x6b542c,0x46361d,0x21180e,{m:.82,r:.46,b:.8});
const HABITO_=mt_('pano',0x2f2b2b,0x201d1d,0x352c24,{r:1,b:.35});
const BRACO_=(P,a,semMao)=>[P.cotovelo(a),P.avambraco(a),semMao?null:P.manopla(a)];
/* roupa do corpo que vira couro de verdade: a marca diz quais triângulos mudam de matéria. Mesma forma, mesmos pesos, nenhum triângulo a mais */const MARCA=k=>[.7031,0,k.S_.couro[2]];
const FICHA={
 /* o molde traz a braçadeira dele; só falta a mão */
 quinto:{modelo:1,duro:1,folga:.010,chapa:()=>[]},
 /* chapas: a couraça e o saiote vêm do molde; braço de ferro, cotovelo e manopla seguem o membro */
 placa:{modelo:1,duro:1,folga:.011,tom:[.92,.89,.86,[1.5,1.42,1.32]],pernas:['pernas'],elmo:['@_hPlaca'],chapa:(P,A)=>BRACO_(P,ACO_V)},
 placaEnferrujada:{molde:'placa',modelo:1,duro:1,folga:.011,tom:[1.18,.86,.68,0,'ferru'],pernas:['pernas'],elmo:['@_hVelho'],chapa:(P,A)=>BRACO_(P,A.velho,1)},
 armaduraBispo:{molde:'placa',modelo:1,duro:1,folga:.011,tom:[1.16,.96,.62],pernas:['pernas'],elmo:['@_hBispo'],av:'_bispo',chapa:(P,A)=>BRACO_(P,ACO_B)},
 completa:{modelo:1,duro:1,folga:.011,tom:[1.16,1.14,1.12,[1.65,1.62,1.58]],pernas:['pernasLamina'],elmo:['@_hCompleta'],chapa:(P,A)=>BRACO_(P,ACO_V)},
 bandas:{molde:'completa',modelo:1,duro:1,folga:.011,tom:[1.05,.95,.80,[2.7,1.85,.86]],pernas:['pernasLamina'],elmo:['@_hBandas'],av:'_selos',traje:{cor:[.050,.038,.024],manga:[.050,.038,.024],camisa:[.050,.038,.024]},chapa:(P,A)=>[...BRACO_(P,LATAO_V,1),P.cinto(A.couro,A.latao)]},
 meiaArmadura:{molde:'quinto',modelo:1,duro:1,folga:.011,tom:[1.15,1.06,.94,[1.75,1.60,1.36]],elmo:['@_hMeia'],chapa:(P,A)=>BRACO_(P,ACO_V)},
 peitoral:{molde:'quinto',modelo:1,duro:1,folga:.011,tom:[.66,.64,.62,0,'lavra'],chapa:()=>[]},
 /* sem molde: o corpete de 41g, da gola à coxa */
 talas:{av:'_talas',muda:'liso',traje:k=>({S:MARCA(k),zs:null,cor:[.070,.040,.023],manga:[.070,.040,.023],longa:.62}),pernas:['pernas',[1.05,.86,.60]],elmo:['@_hTalas'],chapa:(P,A)=>[P.avambraco(ACO_V)]},
 escamas:{av:['_escamas','_dragao'],pernas:['pernasLamina',[.66,.78,.82]],elmo:['@_hEscamas'],chapa:(P,A)=>[P.avambraco(ACO_V)]},
 lamelar:{av:['_lamelar','_corvo'],pernas:['pernasLamina',[.55,.53,.52]],chapa:(P,A)=>[P.avambraco(ACO_V),P.manopla(ACO_V),P.cinto(A.couro,A.bronze)]},
 linotorax:{av:'_linotorax',pe:'sandalias',traje:{sand:2,calca:[.10,.080,.058]},chapa:(P,A)=>[P.avambraco(A.bronze),P.greva(A.bronze,{meia:1})]},
 /* couros */
 couro:{av:'_gibao',muda:'gomo',traje:k=>({S:MARCA(k),zs:null,cor:[.150,.070,.032],manga:[.150,.070,.032],longa:.5}),chapa:()=>[]},
 couracaOgro:{molde:'couroOgro',modelo:1,duro:0,folga:.010,tom:[.62,.56,.50],chapa:(P,A)=>[P.ossos(),P.greva(A.couro,{meia:1}),P.cinto(A.couro,A.osso)]},
 couroBatido:{modelo:1,duro:0,folga:.009,tom:[.84,.90,1,[1.30,1.33,1.45]],pernas:['pernasLamina',[.90,.88,.88]],elmo:['@_hBatido'],chapa:(P,A)=>[P.avambraco(A.ferro)]},
 couroRef:{av:'_reforco',muda:'chapinha',traje:k=>({S:MARCA(k),zs:null,cor:[.062,.042,.025],manga:[.062,.042,.025]}),pernas:['pernasLamina',[1.25,.95,.62]]/* não cobre a cabeça no jogo: o elmo do ícone é peça à parte */,chapa:(P,A)=>[P.avambraco(A.couro,{cordao:1})]},
 cordame:{modelo:1,duro:0,folga:.008,chapa:(P,A)=>[P.avambraco(A.couro,{cordao:1})]},
 acolchoada:{modelo:1,duro:0,folga:.006,tom:[1,.98,.94,[1.42,1.55,1.72],'claro'],traje:{longa:.6},chapa:()=>[]},
 camisaMalha:{modelo:1,malha:1,folga:.005,decote:.17,traje:{longa:.6,S:0,zs:null,cor:[.085,.072,.055],manga:[.085,.072,.055]},chapa:()=>[]},
 /* a cota longa: o mesmo molde desce até o joelho e abre na frente, para andar e montar; tom é a cor do ferro */
 malha:{molde:'camisaMalha',modelo:1,malha:1,folga:.005,decote:.15,barra:.05,fenda:.02,tom:[.88,.78,.66],traje:{longa:.6,S:0,zs:null,cor:[.085,.072,.055],manga:[.085,.072,.055]},chapa:(P,A)=>[P.cinto()]},
 /* sem molde nenhum: a roupa da 41b com o que o ícone mostra por cima */
 cacador:{av:'_cacador'},vigilia:{av:'_vigilia',chapa:(P,A)=>[P.gibaoLiso(HABITO_),P.avambraco(A.negro),P.greva(A.negro),P.cinto()]},
 malhaSineiro:{av:'_sineiro',molde:'camisaMalha',modelo:1,malha:1,folga:.010,decote:.10,barra:.14,fenda:.05,tom:[.96,.93,.86],traje:{longa:.6,S:0,zs:null,cor:[.085,.072,.055],manga:[.085,.072,.055],cabC:[.14,.135,.125]},chapa:(P,A)=>[P.avambraco(A.ferro),P.cinto()]},
};
/* o molde do couro serve agora só à couraça do ogro */const molde=id=>id==='couroOgro'?'couro':(q=>q==='couroOgro'?'couro':q)((FICHA[id]||{}).molde||id),precisa=(F,id)=>[...(F.modelo?[molde(id)]:[]),...[F.pernas,F.elmo].filter(Boolean).map(q=>q[0]).filter(q=>q[0]!=='@')/* @: elmo batido em 41g, sem molde */];
const prontos={},pedidos={};
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
/* ---- material: as fotos da peça, com chuva e gasto por cima ---- */
const U={uGasto:{value:0}};
/* capa solta: além da mola, o vento da passada, como na capa de 40-corpo */
const s0=m=>{const o=m.onBeforeCompile;m.onBeforeCompile=s=>{o(s);s.uniforms.uTime=V8.uTime;s.uniforms.uAnd=P.ex&&P.ex.uAnd||{value:0};s.vertexShader=s.vertexShader.replace('uniform vec3 uPano;','uniform vec3 uPano;uniform float uTime,uAnd;').replace('float k=aSolto*aSolto;','float k=aSolto*aSolto,v=min(uAnd,6.5),t=uTime*(1.5+v*.9),f=position.z<0.?1.:.22;transformed.z-=k*f*(.030*v+(.008+.010*v)*sin(t*2.1+position.x*7.-position.y*5.));transformed.x+=k*(.007+.006*v)*sin(t*1.6+position.y*6.+position.z*4.);transformed.y+=k*f*.012*v;');};};
const PERTO=(d,sempre)=>`{float f=${sempre?'1.':'smoothstep(.02,.35,dot(normalize(vNormal),normalize(-mvPosition.xyz)))'}*${d.toFixed(4)};vec4 q=projectionMatrix*vec4(mvPosition.xy,min(mvPosition.z+f,-.05),1.);gl_Position.z=q.z/q.w*gl_Position.w;}`;
{const m=V8.chapaDele,o=m.onBeforeCompile;m.onBeforeCompile=s=>{o(s);s.vertexShader=s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n'+PERTO(.008,1));};m.customProgramCacheKey=()=>'armaria-perto';}
const pinta=(m,pano,obra)=>{m.userData.v8a=true;if(obra)m.userData.obra=obra;/* a cor já vem certa: a varredura de 10-luz clareava a peça depois de vestida */m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uWet:V8.bodyU.uWet,uPano:P.ex&&P.ex.uPano||{value:new THREE.Vector3()},uTom:{value:m.userData.tom||new THREE.Vector3(1,1,1)}},U);
  /* a barra chega depois do corpo: a mesma mola do pano, de 50-andar */
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float aSolto;uniform vec3 uPano;').replace('#include <begin_vertex>','#include <begin_vertex>\n{float k=aSolto*aSolto;transformed.x+=k*(uPano.x+uPano.y*position.z*3.);transformed.z+=k*(uPano.z-uPano.y*position.x*3.)*(position.z*uPano.z<0.?.45:1.);transformed.y+=k*.35*length(uPano.xz);}');
  /* dois panos encostados: o de fora ganha por um dedo, só na face virada para quem olha */
  s.vertexShader=s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n'+PERTO(m.userData.rente?0:pano===2?.026:.013));
  if(!pano)s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n{/* couro e pano da peça nunca mais vivos que o rosto */float l=dot(diffuseColor.rgb,vec3(.3,.6,.1));diffuseColor.rgb=mix(vec3(l),diffuseColor.rgb,.62)*min(1.,pow(max(l,.004)/.05,-.45));}');
  if(pano&&pano!==2)s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n{/* a foto trouxe luz pintada: o claro e o escuro dela encolhem */float l=max(.004,dot(diffuseColor.rgb,vec3(.3,.6,.1)));diffuseColor.rgb*=pow(l/.075,-.42)*vec3(.96,.90,.80);}');
  s.fragmentShader=s.fragmentShader.replace('#include <lights_pars_begin>',V8.luzMansa||'#include <lights_pars_begin>').replace('#include <common>','#include <common>\nuniform float uWet,uGasto;uniform vec3 uTom;')
   .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
    ${pano?'roughnessFactor=max(roughnessFactor,.88);':''}roughnessFactor*=mix(1.,${pano?'.66':'.70'},uWet);`)
   .replace('#include <metalnessmap_fragment>',`#include <metalnessmap_fragment>
    diffuseColor.rgb*=mix(vec3(1.),uTom,${m.userData.obra==='claro'?'1.':'smoothstep(.15,.55,metalnessFactor)'});/* douradura: pega no metal, a correia fica couro */
    ${pano?'':pano===0?'metalnessFactor*=.86;roughnessFactor=max(roughnessFactor*.86,.30);':'metalnessFactor*=.72;roughnessFactor=max(roughnessFactor,.40);'}${pano===2||pano===0?'':'diffuseColor.rgb*=1.38;'}diffuseColor.rgb*=mix(1.,${pano?'.58':'.80'},uWet);{float l=dot(diffuseColor.rgb,vec3(.3,.6,.1)),f=uGasto*metalnessFactor*(1.-smoothstep(.05,.30,l));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.115,.046,.018),f*.8);metalnessFactor*=1.-f*.7;roughnessFactor=mix(roughnessFactor,.95,f*.7);}`);};
  /* lavrado de ouro em volutas, ou ferrugem que come a chapa: desenhados na peça, não na foto */
  const ob=m.userData.obra==='claro'?'':m.userData.obra,o_=m.onBeforeCompile;if(ob)m.onBeforeCompile=s=>{o_(s);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vOb;').replace('#include <begin_vertex>','#include <begin_vertex>\nvOb=position;');
   s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 vOb;float obH(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
\n#define COURO_(g) {float cl=dot(diffuseColor.rgb,vec3(.3,.6,.1));diffuseColor.rgb=max(vec3(0.),mix(vec3(cl),diffuseColor.rgb,1.45))*g;}\nfloat obN(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(obH(i),obH(i+vec3(1,0,0)),f.x),mix(obH(i+vec3(0,1,0)),obH(i+vec3(1,1,0)),f.x),f.y),mix(mix(obH(i+vec3(0,0,1)),obH(i+vec3(1,0,1)),f.x),mix(obH(i+vec3(0,1,1)),obH(i+vec3(1,1,1)),f.x),f.y),f.z);}`)
    .replace('#include <normal_fragment_begin>',(ob==='gomo'?/* costura em pé no tronco, a cada treze avos; no braço, uma só por fora */`{float b=step(.185,abs(vOb.x)),a=atan(vOb.x,vOb.z+.01)/6.2832*13.+.5,d=abs(fract(a)-.5)*.085,y=1.-smoothstep(1.47,1.52,vOb.y);d=mix(d,abs(vOb.z+.012),b*step(.185,abs(vOb.x)));d=max(d,(1.-y)*.02);float w=max(fwidth(vOb.x)+fwidth(vOb.z),.0005),l=1.-smoothstep(.0016,.0016+w*1.5,d),o=1.-smoothstep(.002,.016,d);COURO_(3.4)diffuseColor.rgb*=(1.-.62*l)*(1.-.26*o)*(.80+.42*obN(vOb*vec3(38.,16.,38.)));roughnessFactor=clamp(roughnessFactor+.16*(obN(vOb*60.)-.5),.42,.9);}`:
     ob==='chapinha'?/* fileiras de chapinha: a de cima cobre a de baixo */`{float b=step(.20,abs(vOb.x)),r=vOb.y/.040,i=floor(r),f=fract(r),a=mix(atan(vOb.x,vOb.z+.01)*.165,atan(vOb.z+.012,abs(vOb.x)-.235)*.062,b)/.024+.5*mod(i,2.),c=abs(fract(a)-.5),w=max(fwidth(a),.02);float j=smoothstep(.5-.05-w,.5,c),s=smoothstep(.0,.16,f),q=obN(vec3(floor(a)*3.1,i*5.3,b*7.));COURO_(3.0)diffuseColor.rgb*=(.66+.66*q)*(1.-.60*j)*mix(.35,1.,s)*(1.+.30*smoothstep(.75,.95,f));metalnessFactor=.34;roughnessFactor=mix(.50,.72,q);}`:
     ob==='liso'?`{COURO_(2.6)diffuseColor.rgb*=.78+.46*obN(vOb*vec3(34.,18.,34.));}`:ob==='lavra'?`{vec3 p=vec3(abs(vOb.x),vOb.y,vOb.z)*62.;vec2 q=vec2(p.x+p.z*.55,p.y);q+=1.15*vec2(sin(q.y*1.05+p.z*.4),cos(q.x*1.15));q+=.55*vec2(sin(q.y*2.3+1.),cos(q.x*2.1));float w=abs(sin(q.x)*cos(q.y)-.18),l=1.-smoothstep(.07,.17,w),d=smoothstep(.44,.66,obN(vOb*vec3(13.,9.,13.)+3.)*.55+.45*obN(vOb*85.)+.10*smoothstep(.10,.02,abs(vOb.x)));
      float lg=1.-smoothstep(.35,1.1,max(length(fwidth(q)),.001));l=mix(.26,l,lg);float k=l*d*smoothstep(.15,.5,metalnessFactor);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.50,.33,.115)*(.65+.6*obN(vOb*160.)),k*.62);roughnessFactor=mix(roughnessFactor,.40,k*.7);}`:
     `{float n=obN(vOb*16.)*.45+obN(vOb*44.+5.)*.33+obN(vOb*130.+9.)*.22,g=obN(vOb*210.),k=smoothstep(.40,.56,n)*smoothstep(.12,.45,metalnessFactor),c=smoothstep(.55,.68,n)*k;vec3 f=mix(vec3(.105,.045,.020),vec3(.27,.095,.028),c)*(.55+.8*g);diffuseColor.rgb=mix(diffuseColor.rgb,f,k*.90);metalnessFactor*=1.-.85*k;roughnessFactor=mix(roughnessFactor,.94,k);}`)+'\n#include <normal_fragment_begin>');};
  if(pano===2){s0(m);}m.customProgramCacheKey=()=>'veste6'+(m.userData.rente||'')+pano+(m.userData.obra||'');return m;};
const foto=(src,cor)=>new Promise((ok,ruim)=>{const i=new Image();i.onload=()=>{const t=new THREE.Texture(i);t.flipY=false;t.anisotropy=8;if(cor)t.colorSpace=THREE.SRGBColorSpace;t.needsUpdate=true;ok(t);};i.onerror=()=>ruim(new Error('foto da veste'));i.src=src;});
/* pontos iguais separados só pela emenda da foto: a luz tem de passar por cima dela */
const solda=(p,n)=>{const M=new Map(),o=new Uint32Array(n);for(let i=0;i<n;i++){const k=Math.round(p[i*3]*2e4)+','+Math.round(p[i*3+1]*2e4)+','+Math.round(p[i*3+2]*2e4);let j=M.get(k);if(j===undefined){j=i;M.set(k,i);}o[i]=j;}return o;};
const normais=(p,ix,sol)=>{const n=new Float32Array(p.length),a=V(),b=V(),c=V(),e=V(),f=V(),N=V();
  for(let t=0;t<ix.length;t+=3){const q=[ix[t],ix[t+1],ix[t+2]];a.fromArray(p,q[0]*3);b.fromArray(p,q[1]*3);c.fromArray(p,q[2]*3);N.crossVectors(e.subVectors(b,a),f.subVectors(c,a));if(N.lengthSq()<1e-18)continue;N.normalize();
    const L=[a,b,c];for(let k=0;k<3;k++){e.subVectors(L[(k+1)%3],L[k]).normalize();f.subVectors(L[(k+2)%3],L[k]).normalize();const w=Math.acos(clamp(e.dot(f),-1,1)),j=sol[q[k]]*3;n[j]+=N.x*w;n[j+1]+=N.y*w;n[j+2]+=N.z*w;}}
  for(let i=0;i<sol.length;i++){const j=sol[i]*3,l=hyp(n[j],n[j+1],n[j+2])||1;if(sol[i]===i){n[j]/=l;n[j+1]/=l;n[j+2]/=l;}}
  for(let i=0;i<sol.length;i++)if(sol[i]!==i){const j=sol[i]*3;n[i*3]=n[j];n[i*3+1]=n[j+1];n[i*3+2]=n[j+2];}return n;};
const carrega=id_=>{const id=molde(id_);return pedidos[id]||(pedidos[id]=(async()=>{const k=await __pacote('veste-'+id),D=k.dados,t=atob(k.bin),B=new Uint8Array(t.length);for(let i=0;i<t.length;i++)B[i]=t.charCodeAt(i);
  const n=D.v,Q=new Uint16Array(B.buffer,0,n*3),uv=new Uint16Array(B.buffer,n*6,n*2).slice(),ix=new Uint16Array(B.buffer,n*10,D.i).slice(),p=new Float32Array(n*3);for(let i=0;i<n;i++)for(let j=0;j<3;j++)p[i*3+j]=D.min[j]+(D.max[j]-D.min[j])*Q[i*3+j]/65535;
  if((FICHA[id]||{}).malha)return prontos[id]={D,p,uv,ix,sol:solda(p,n),mat:argola};
  const[map,nor,orm]=await Promise.all([foto(k.cor,1),foto(k.nor),foto(k.orm)]),pano=!(FICHA[id]||{duro:1}).duro;
  const ac=new Map(),mat=(tom,couro)=>{const k=(tom||'')+'|'+(couro||'');if(!ac.has(k)){const m=pinta(new THREE.MeshStandardMaterial({map,normalMap:nor,normalScale:new THREE.Vector2(1,-1),roughnessMap:orm,metalnessMap:orm,roughness:couro?1.25:1,metalness:couro?0:1,side:THREE.DoubleSide}),pano,tom&&tom[4]);if(tom){m.color.setRGB(tom[0],tom[1],tom[2]);if(tom[3])m.userData.tom=new THREE.Vector3(...tom[3]);}ac.set(k,m);}return ac.get(k);};
  return prontos[id]={D,p,uv,ix,sol:solda(p,n),mat};})().catch(e=>{console.warn('veste '+id+' não abriu',e);pedidos[id]=null;}));};
const pesos=(W,n)=>{const si=new Uint16Array(n*4),sw=new Float32Array(n*4);for(let i=0;i<n;i++){const o={};for(const[b,w]of W[i])if(w>.001)o[b]=(o[b]||0)+w;const L=Object.entries(o).sort((a,b)=>b[1]-a[1]).slice(0,4),t=L.reduce((a,e)=>a+e[1],0)||1;L.forEach((e,j)=>{si[i*4+j]=+e[0];sw[i*4+j]=e[1]/t;});}return[si,sw];};
/* os 72 ossos de pele voltam aos 17 de comando, para saber o que é tronco, braço, perna ou cabeça */
const V17=V8.esq72.N.map((n,i)=>{if(i<17)return i;const d=n.slice(-1)==='R',b=d?8:5,l=d?14:11,q=n.slice(0,-1);return{lomba:1,dorsa:2,nuc:3,clav:2,escap:2,ombro:b,bracoT:b,cotov:b+1,antebT:b+1,punho:b+2,virilha:l,joelho:l+1,tornoz:l+2,artelho:l+2}[q]??(b+2);});
const solto=(g,M,f,bra)=>{const p=g.attributes.position,o=new Float32Array(p.count);if(f)for(let i=0;i<p.count;i++)if(bra[i]<.05)o[i]=f*ss(M.yL+.06,M.yL-.34,p.getY(i));g.setAttribute('aSolto',new THREE.BufferAttribute(o,1));};
const reparte=(g,M)=>{if(!M.med72)return;/* só medindo o relevo: a pessoa ainda não tem as juntas finas */const a=g.attributes,b={n:a.position.count,p:a.position.array,si:a.skinIndex.array,sw:a.skinWeight.array};V8.esq72.reparte(b,M.med72);a.skinIndex.needsUpdate=a.skinWeight.needsUpdate=true;};
const saia=(M,x,y)=>{if(y>M.yL+.07)return M.wTor(y);const t=ss(M.yL+.07,M.yL-.16,y)*.92,s=ss(-.07,.07,x);return[[M.B.hips,1-t],[M.B.legR,t*s],[M.B.legL,t*(1-s)]];};
/* pano e chapa por fora da coxa: o que ficou dentro da perna sai, para a frente ou para o lado */
const coxa=(M,x,y,z,f)=>{const q=ss(M.yL+.10,M.yL-.02,y);if(!q)return[x,z];for(const k of[0,1]){const c=M.pn[k](Math.min(y,M.yL-.13)),a=c.rx*.84+f,b=c.rz*.84+f,dx=x-c.x,dz=z-c.z,h=hyp(dx/a,dz/b);if(h>=1)continue;
  if(Math.abs(x)<=Math.abs(c.x)){z=mix(z,c.z+(dz<0?-1:1)*b*Math.sqrt(1-(dx/a)**2),q);}else{x=mix(x,c.x+dx/Math.max(h,.05),q);z=mix(z,c.z+dz/Math.max(h,.05),q);}}return[x,z];};
/* média corrida, para a largura mudar devagar ao longo do corpo */
const alisa=(a,s)=>a.map((_,i)=>{let t=0,w=0;for(let j=0;j<a.length;j++){const k=Math.exp(-((i-j)**2)/(2*s*s));t+=a[j]*k;w+=k;}return t/w;});

/* ================= O MODELO DESCE OS BRAÇOS E VESTE ================= */
const veste=(id,M)=>{const F=FICHA[id],{D,p,uv,ix,sol}=prontos[molde(id)],mat=prontos[molde(id)].mat(F.tom),n=D.v,O=V(...D.ombro),C=V(...D.cotovelo),H=V(...D.pulso),d1=C.clone().sub(O),l1=d1.length(),d2=H.clone().sub(C),l2=d2.length();d1.divideScalar(l1);d2.divideScalar(l2);
  const baixo=V(.035,-1,0).normalize(),giro=(a,b)=>{const e=V().crossVectors(a,b),s=e.length();return[e.divideScalar(s||1),Math.atan2(s,a.dot(b))];},[e1,t1]=giro(d1,baixo),[e2,t2]=giro(d2,d1);
  /* cintura de verdade da pessoa: onde o tronco é mais fino */
  let yC=M.yW,fin=9;for(let y=M.yH+.02;y<M.yS-.20;y+=.01){const r=M.T(y).rx;if(r<fin){fin=r;yC=y;}}
  const de=[D.quadril,D.cintura,D.ombro[1],D.pescoco],pa=[M.yL,yC,M.yS,M.yS+(D.pescoco-D.ombro[1])*(M.yS-M.yL)/(D.ombro[1]-D.quadril)],alt=y=>{let i=0;while(i<2&&y>de[i+1])i++;const k=(pa[i+1]-pa[i])/(de[i+1]-de[i]);return y<de[0]?pa[0]+(y-de[0])*(pa[2]-pa[0])/(de[2]-de[0]):pa[i]+(y-de[i])*k;};
  const A=new Float32Array(n),S=new Float32Array(n),v=V(),q=V(),w=V();
  for(let i=0;i<n;i++){v.set(Math.abs(p[i*3]),p[i*3+1],p[i*3+2]);q.subVectors(v,O);let s=q.dot(d1),d=q.addScaledVector(d1,-s).length();w.subVectors(v,C);const u=w.dot(d2),du=w.addScaledVector(d2,-Math.max(0,u)).length();if(s>l1&&du<d){s=l1+Math.max(0,u);d=du;}S[i]=s;
    A[i]=ss(-.05,.075,s)*(1-ss(.105,.165,d-Math.max(0,q.y)*.5)*(1-ss(.10,.18,s)*ss(O.y-.24,O.y-.18,v.y)));}
  /* largura: a peça e a pessoa medidas altura por altura */
  const N=40,y0=M.yL-.45,y1=M.yS-.06,hy=(y1-y0)/(N-1),m=Array.from({length:N},()=>[0,-9,9]);
  for(let i=0;i<n;i++){if(A[i]>.08)continue;const j=Math.round((alt(p[i*3+1])-y0)/hy);if(j<0||j>=N)continue;const t=m[j],z=p[i*3+2];t[0]=Math.max(t[0],Math.abs(p[i*3]));t[1]=Math.max(t[1],z);t[2]=Math.min(t[2],z);}
  for(let j=N-2;j>=0;j--)if(m[j][1]<-5)m[j]=m[j+1];for(let j=1;j<N;j++)if(m[j][1]<-5)m[j]=m[j-1];
  const T=m.map((t,j)=>M.T(y0+j*hy)),sg=F.duro?5:3.4,kx=alisa(m.map((t,j)=>(T[j].rx+F.folga)/t[0]),sg),kz=alisa(m.map((t,j)=>(T[j].rz+F.folga)*2/(t[1]-t[2])),sg),cm=alisa(m.map(t=>(t[1]+t[2])/2),3),ct=alisa(T.map(t=>t.z),3);
  const pega=(a,y)=>{const f=clamp((y-y0)/hy,0,N-1.001),i=Math.floor(f);return mix(a[i],a[i+1],f-i);};
  /* braço: grossura da manga da peça contra a da pessoa */
  let gm=0,c=0;for(let i=0;i<n;i++)if(A[i]>.95&&S[i]>.10&&S[i]<l1){v.set(Math.abs(p[i*3]),p[i*3+1],p[i*3+2]).sub(O);v.addScaledVector(d1,-v.dot(d1));gm+=v.length();c++;}gm=c?gm/c:.07;
  const bm=M.br[1]((M.yS+M.yE)/2),kb=F.duro?1:clamp((Math.max(bm.rx,bm.rz)+(F.malha?.010:.006))/gm,F.malha?.45:.72,1.25),ky=(M.yS-M.yWr)/(l1+l2),axk=M.ax/O.x;
  const P=new Float32Array(n*3),W=new Array(n);
  for(let i=0;i<n;i++){const g=p[i*3]<0?-1:1,x=Math.abs(p[i*3]),y=p[i*3+1],z=p[i*3+2],a=A[i],Y=alt(y),top=ss(y1-.10,y1+.06,Y),fx=mix(pega(kx,Y),axk,top);
    const tx=x*fx,tz=pega(ct,Y)+(z-pega(cm,Y))*pega(kz,Y);let X=tx,Yf=Y,Z=tz;
    if(a>.001){v.set(x,y,z);const e=ss(l1-.07,l1+.07,S[i]);if(e>0)v.sub(C).applyAxisAngle(e2,t2*e).add(C);v.sub(O).applyAxisAngle(e1,t1*a);const h=ss(0,.55,a),kr=mix(1,kb,a);
      const bx=M.ax+v.x*kr,by=M.yS+v.y*mix(1,ky,a),bz=mix(pega(ct,M.yS-.06),bm.z,ss(.1,.3,S[i]))*1+v.z*kr;X=mix(tx,bx,h);Yf=mix(Y,by,h);Z=mix(tz,bz,h);}
    if(molde(id)==='placa'&&X>.09&&Z<.01){const q=ss(.09,.13,X);Yf=mix(Yf,Math.min(Yf,M.yS-.012-Math.max(0,X-.11)*.45),q);}if(a<.1)[X,Z]=coxa(M,X,Yf,Z,F.folga);P[i*3]=X*g;P[i*3+1]=Yf;P[i*3+2]=Z;
    const tr=Yf>M.yS+.02&&a<.5&&X<.11?(()=>{const k=ss(M.yS+.02,M.yS+.14,Yf)*.45;return[[M.B.torso,1-k],[M.B.neck,k]];})():saia(M,X*g,Yf);
    W[i]=a>.001?[...tr.map(e=>[e[0],e[1]*(1-a)]),...M.armW(g,Yf).map(e=>[e[0],e[1]*a])]:tr;}
  /* a cava é costurada na pose: as beiradas soltas perto do ombro se encontram no meio do caminho e andam juntas */
  if(!F.duro&&!F.malha){const E=new Map(),bo=new Map();for(let q=0;q<ix.length;q+=3)for(let c=0;c<3;c++){const a=sol[ix[q+c]],b=sol[ix[q+(c+1)%3]],k=a<b?a*65536+b:b*65536+a;E.set(k,(E.get(k)||0)+1);}
    for(const[k,c]of E)if(c===1){const a=Math.floor(k/65536),b=k%65536;(bo.get(a)||bo.set(a,[]).get(a)).push(b);(bo.get(b)||bo.set(b,[]).get(b)).push(a);}
    const L=[...bo.keys()].filter(i=>hyp(Math.abs(P[i*3])-M.ax,P[i*3+1]-M.yS+.06,P[i*3+2])<.19),laco=new Map();let nl=0;for(const i of L)if(!laco.has(i)){const pl=[i];laco.set(i,nl);while(pl.length)for(const j of bo.get(pl.pop()))if(!laco.has(j)){laco.set(j,nl);pl.push(j);}nl++;}
    for(let r=0;r<2;r++){const m=[];for(const i of L){let b=-1,bd=.045**2;for(const j of L)if(laco.get(j)!==laco.get(i)&&P[i*3]*P[j*3]>0){const e=(P[i*3]-P[j*3])**2+(P[i*3+1]-P[j*3+1])**2+(P[i*3+2]-P[j*3+2])**2;if(e<bd){bd=e;b=j;}}if(b>=0)m.push([i,[0,1,2].map(c=>(P[i*3+c]+P[b*3+c])/2),[...W[i].map(e=>[e[0],e[1]/2]),...W[b].map(e=>[e[0],e[1]/2])]]);}
      for(const[i,q,w]of m){P.set(q,i*3);W[i]=w;}}
    for(let i=0;i<n;i++)if(sol[i]!==i)P.copyWithin(i*3,sol[i]*3,sol[i]*3+3);
    /* e o tecido em volta acompanha, sem degrau */
    const v=Array.from({length:n},()=>new Set()),J=i=>sol[i];for(let q=0;q<ix.length;q+=3)for(let c=0;c<3;c++){const a=J(ix[q+c]),b=J(ix[q+(c+1)%3]);v[a].add(b);v[b].add(a);}
    const K=[];for(let i=0;i<n;i++)if(sol[i]===i&&v[i].size>2){const k=1-ss(.07,.15,hyp(Math.abs(P[i*3])-M.ax+.015,P[i*3+1]-M.yS+.06,P[i*3+2]));if(k>0)K.push([i,k*.45,[...v[i]]]);}
    for(let r=0;r<5;r++){const m=K.map(([i,k,z])=>[0,1,2].map(c=>{let s=0;for(const j of z)s+=P[j*3+c];return mix(P[i*3+c],s/z.length,k);}));K.forEach((e,q)=>P.set(m[q],e[0]*3));}
    for(let i=0;i<n;i++)if(sol[i]!==i)P.copyWithin(i*3,sol[i]*3,sol[i]*3+3);}
  for(let i=0;i<n;i++)if(sol[i]!==i)W[i]=W[sol[i]];
  const g=new THREE.BufferGeometry(),[si,sw]=pesos(W,n);g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(normais(P,ix,sol),3));g.setAttribute('uv',new THREE.BufferAttribute(uv,2,true));g.setAttribute('skinIndex',new THREE.BufferAttribute(si,4));g.setAttribute('skinWeight',new THREE.BufferAttribute(sw,4));{/* fiapo do modelo que flutua ao lado do quadril não veste ninguém */const o=[],l=i=>A[i]<.1&&P[i*3+1]<M.yL+.14&&Math.abs(P[i*3])>M.T(clamp(P[i*3+1],M.yL,M.yS)).rx+.085;let q=ix;if(molde(id)==='placa'){for(let t=0;t<ix.length;t+=3)if(!(l(ix[t])||l(ix[t+1])||l(ix[t+2])))o.push(ix[t],ix[t+1],ix[t+2]);q=new Uint16Array(o);}g.setIndex(new THREE.BufferAttribute(q,1));}
  reparte(g,M);solto(g,M,F.duro?.45:.7,A);g.userData={mat,bra:A};return g;};

/* ================= PERNA E ELMO DE CHAPA =================
   moldes soltos: a perna vai do pé ao joelho, medida contra a da pessoa; o elmo assenta no crânio e a fenda fica na altura dos olhos */
const fecha=(M,id,P,W,tom,couro)=>{const{uv,ix,sol,mat}=prontos[id],n=sol.length,g=new THREE.BufferGeometry();for(let i=0;i<n;i++)if(sol[i]!==i)W[i]=W[sol[i]];const[si,sw]=pesos(W,n);g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(normais(P,ix,sol),3));g.setAttribute('uv',new THREE.BufferAttribute(uv,2,true));g.setAttribute('skinIndex',new THREE.BufferAttribute(si,4));g.setAttribute('skinWeight',new THREE.BufferAttribute(sw,4));g.setIndex(new THREE.BufferAttribute(ix,1));reparte(g,M);solto(g,M,0);g.userData={mat:mat(tom,couro)};return g;};
const pernas=(id,M,tom,o={})=>{const{D,p}=prontos[id],n=D.v,ys=D.sola,ya=D.tornozelo[1],yk=D.joelho[1],s=(M.yK-M.yA)/(yk-ya),N=22;let top=-9;for(let i=0;i<n;i++)top=Math.max(top,p[i*3+1]);
  const y0=ya+.05,h=(top-.03-y0)/(N-1),L=Array.from({length:N},()=>[9,-9,9,-9]);for(let i=0;i<n;i++){const j=Math.round((p[i*3+1]-y0)/h);if(j<0||j>=N)continue;const t=L[j],x=Math.abs(p[i*3]),z=p[i*3+2];t[0]=Math.min(t[0],x);t[1]=Math.max(t[1],x);t[2]=Math.min(t[2],z);t[3]=Math.max(t[3],z);}
  const al=y=>y<ya?(y-ys)/(ya-ys)*M.yA:M.yA+(y-ya)*s,pn=y=>M.pn[1](clamp(y,M.yA+.07,M.yL-.14)),Q=L.map((t,j)=>pn(al(y0+j*h))),mx=alisa(L.map(t=>(t[0]+t[1])/2),2),mz=alisa(L.map(t=>(t[2]+t[3])/2),2),kx=alisa(L.map((t,j)=>clamp((Q[j].rx*.95+.008)*2/(t[1]-t[0]),.72,1.35)),3),kz=alisa(L.map((t,j)=>clamp((Q[j].rz*.95+.008)*2/(t[3]-t[2]),.72,1.35)),3),cz=alisa(Q.map(q=>q.z),3),cX=alisa(Q.map(q=>Math.abs(q.x)),3);
  const P=new Float32Array(n*3),W=new Array(n),B=M.B;for(let i=0;i<n;i++){const g=p[i*3]<0?-1:1,x=Math.abs(p[i*3]),y=p[i*3+1],z=p[i*3+2],f=clamp((y-y0)/h,0,N-1.001),a=Math.floor(f),e=q=>mix(q[a],q[a+1],f-a),Y=al(y),pe=ss(ya+.05,ya-.02,y),X=e(cX)+(x-e(mx))*mix(e(kx),s*.96,pe),Z=e(cz)+(z-e(mz))*mix(e(kz),s*.96,pe);P.set([g*X,Y,Z],i*3);
    const c=ss(M.yK+.05,M.yK-.05,Y),t=ss(M.yA+.03,M.yA-.02,Y),[l,k,q]=g<0?[B.legL,B.kneeL,B.ankleL]:[B.legR,B.kneeR,B.ankleR];W[i]=[[l,1-c],[k,c*(1-t)],[q,c*t]];}
  const g=fecha(M,id,P,W,tom,o.couro);g.userData.topo=al(top);if(o.ate){const y=mix(M.yA,M.yK,o.ate),I=g.index.array,q=[];for(let t=0;t<I.length;t+=3)if(P[I[t]*3+1]<y&&P[I[t+1]*3+1]<y&&P[I[t+2]*3+1]<y)q.push(I[t],I[t+1],I[t+2]);g.setIndex(q);g.userData.topo=y;}return g;};
/* furo pequeno que sobrou no molde é tampado com a própria beirada; abertura de verdade (olhos, pescoço) tem volta comprida e fica */
const tampa=q=>{if(q.tampado)return;q.tampado=1;const{p,ix,sol}=q,E=new Map(),K=(a,b)=>a*65536+b,o=[...ix];for(let t=0;t<ix.length;t+=3)for(let c=0;c<3;c++)E.set(K(sol[ix[t+c]],sol[ix[t+(c+1)%3]]),1);const nx=new Map();for(const k of E.keys()){const a=Math.floor(k/65536),b=k%65536;if(a!==b&&!E.has(K(b,a)))nx.set(a,b);}
  const ja=new Set();for(const s of nx.keys()){if(ja.has(s))continue;const L=[];let a=s,d=0;while(a!==undefined&&!ja.has(a)){ja.add(a);L.push(a);const b=nx.get(a);if(b!==undefined)d+=hyp(p[a*3]-p[b*3],p[a*3+1]-p[b*3+1],p[a*3+2]-p[b*3+2]);a=b;}if(a!==s||L.length<3||d>.20)continue;for(let i=1;i<L.length-1;i++)o.push(L[0],L[i+1],L[i]);}
  q.furos=(o.length-ix.length)/3;q.ix=new Uint16Array(o);};
const elmo=(id,M,tom,o={})=>{tampa(prontos[id]);const{p}=prontos[id],D={...prontos[id].D,...(id==='elmo'?{olho:.052}:0)},n=D.v,X=[];let f=9,b=-9,t=-9;for(let i=0;i<n;i++){const y=p[i*3+1];t=Math.max(t,y);if(y>D.olho-.03&&y<D.olho+.05)X.push(Math.abs(p[i*3]));if(y>D.olho-.01){f=Math.min(f,p[i*3+2]);b=Math.max(b,p[i*3+2]);}}
  /* mede a casca e não o rebite da dobradiça; largura, altura e fundo cobrem o crânio cada um por si */
  X.sort((a,b)=>a-b);const w=X[Math.floor(X.length*.60)],k=(M.RX+.009)/w,l=v=>clamp(v,k*.86,k*1.16),ky=clamp((M.hc[1]+M.RY+.010-M.olhoY)/(t-D.olho),k*.86,k*1.32),kb=Math.min(k,(M.olhoY-M.yS+.035)/(D.olho-Math.min(...Array.from({length:n},(_,i)=>p[i*3+1])))),kz=l((2*M.RZ+.036)/(b-f));
  const P=new Float32Array(n*3),W=new Array(n);for(let i=0;i<n;i++){P.set([M.hc[0]+p[i*3]*k*1.02,M.olhoY+(p[i*3+1]-D.olho)*(p[i*3+1]>D.olho?ky:id==='elmo'?kb:ky),M.hc[2]-M.RZ-.010+(p[i*3+2]-f)*kz],i*3);W[i]=[[M.B.head,1]];}
  /* bacinete pontudo e mitra: o casco sobe do alto da testa e fecha em ponta */
  if(o.ponta){let T_=-9;for(let i=0;i<n;i++)T_=Math.max(T_,P[i*3+1]);const y0=M.olhoY+.045;for(let i=0;i<n;i++){const q=clamp((P[i*3+1]-y0)/(T_-y0),0,1);if(!q)continue;const e=1-Math.min(.62,.30+o.ponta*.4)*Math.pow(q,2.2);P[i*3]=M.hc[0]+(P[i*3]-M.hc[0])*e;P[i*3+2]=M.hc[2]-.006+(P[i*3+2]-M.hc[2]+.006)*e;P[i*3+1]+=o.ponta*M.RY*(.35*q+.65*q*q*q);}}
  return fecha(M,id,P,W,tom);};
/* a canela e o pé de baixo somem dentro da chapa; o joelho afina para entrar nela */
const recolhePerna=(geo,topo,M)=>{const B=geo.attributes.position,SI=geo.attributes.skinIndex,SW=geo.attributes.skinWeight,b=M.B,d=new Uint8Array(B.count);for(let i=0;i<B.count;i++){let l=0;for(let k=0;k<4;k++)if([b.legL,b.kneeL,b.ankleL,b.legR,b.kneeR,b.ankleR].includes(V17[SI.getComponent(i,k)]))l+=SW.getComponent(i,k);const y=B.getY(i);if(l<.5||y>topo+.07)continue;d[i]=y<topo-.05?1:0;const c=M.pn[B.getX(i)<0?0:1](clamp(y,M.yA+.07,M.yL-.14)),q=mix(.80,1,ss(topo-.02,topo+.07,y));B.setX(i,c.x+(B.getX(i)-c.x)*q);B.setZ(i,c.z+(B.getZ(i)-c.z)*q);}
  B.needsUpdate=true;const I=geo.index.array,o=[];for(let t=0;t<I.length;t+=3)if(!(d[I[t]]&&d[I[t+1]]&&d[I[t+2]]))o.push(I[t],I[t+1],I[t+2]);geo.setIndex(o);};

/* ================= O CORPO RECOLHE DEBAIXO DA PEÇA ================= */
const recolhe=(geo,g,M)=>{const P=g.attributes.position,A=g.userData.bra,NA=40,DY=.018,Y0=M.yK-.1,NY=Math.ceil((M.yN+.12-Y0)/DY),G=[0,1,2].map(()=>new Float32Array(NA*NY)),cz=y=>M.T(clamp(y,M.yK,M.yS)).z,ang=(x,z)=>Math.floor((Math.atan2(x,z)/TAU+1)%1*NA)%NA;
  const por=(k,x,y,z)=>{const j=Math.floor((y-Y0)/DY);if(j<0||j>=NY)return;const i=ang(x,z)+j*NA;G[k][i]=Math.max(G[k][i],hyp(x,z));};
  for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i);if(A[i]<.6)por(0,x,y,z-cz(y));if(A[i]>.35){const k=x<0?1:2,c=M.br[k-1](y);por(k,x-c.x,y,z-c.z);}}
  /* buraco de um ponto entre vizinhos cheios não é vão */
  const lim=G.map(q=>{const o=q.slice();for(let j=1;j<NY-1;j++)for(let a=0;a<NA;a++){const i=a+j*NA;if(!q[i]){const u=q[i-NA],d=q[i+NA],l=q[(a+1)%NA+j*NA],r=q[(a+NA-1)%NA+j*NA];if(u&&d||l&&r)o[i]=Math.max(u,d,l,r);}}
    const s=o.slice();for(let j=1;j<NY-1;j++)for(let a=0;a<NA;a++){const i=a+j*NA;if(!o[i])continue;let m=o[i];for(let u=-1;u<=1;u++)for(let w=-1;w<=1;w++){const k=o[(a+u+NA)%NA+(j+w)*NA];if(!k){m=u||w?m:0;continue;}m=Math.min(m,k);}s[i]=m;}return s;});
  /* onde o molde tem vão numa volta quase cheia, o pano de dentro aparece mas não passa da peça */
  const vao=lim.map((q,k)=>{const o=new Float32Array(q.length);for(let j=0;j<NY;j++){let n=0;for(let a=0;a<NA;a++)if(q[a+j*NA])n++;if(n<NA*(k?.35:.5))continue;for(let a=0;a<NA;a++){if(q[a+j*NA])continue;let l=0,r=0,u=0,w=0;for(let d=1;d<NA/2&&!(u&&w);d++){if(!u&&q[(a+d)%NA+j*NA]){u=d;l=q[(a+d)%NA+j*NA];}if(!w&&q[(a-d+NA)%NA+j*NA]){w=d;r=q[(a-d+NA)%NA+j*NA];}}if(u&&w){const t=(a+.5)/NA*TAU,e=M.T(clamp(Y0+(j+.5)*DY,M.yL,M.yS));o[a+j*NA]=Math.max((l*w+r*u)/(u+w),k?0:1/hyp(Math.sin(t)/(e.rx+.026),Math.cos(t)/(e.rz+.026)));}}}return o;});
  const B=geo.attributes.position,SI=geo.attributes.skinIndex,SW=geo.attributes.skinWeight,dentro=new Uint8Array(B.count),b=M.B;
  for(let i=0;i<B.count;i++){const o={};for(let k=0;k<4;k++){const s=V17[SI.getComponent(i,k)];o[s]=(o[s]||0)+SW.getComponent(i,k);}const f=(...L)=>L.reduce((t,k)=>t+(o[k]||0),0);if(f(b.head,b.neck)>.45||f(b.wristL,b.wristR)>.45&&B.getY(i)<M.yWr+.015)continue;
    const x=B.getX(i),y=B.getY(i),z=B.getZ(i),br=f(b.armL,b.elbowL,b.armR,b.elbowR,b.wristL,b.wristR)>.5,k=br?(x<0?1:2):0,c=br?M.br[k-1](y):{x:0,z:cz(y)},j=Math.floor((y-Y0)/DY);if(j<0||j>=NY)continue;
    if(!br&&f(b.legL,b.kneeL,b.legR,b.kneeR)>.3&&y<M.yL+.02){const a=ang(x,z-c.z);let h=j;const so=!lim[0][a+j*NA];if(so&&!vao[0][a+j*NA])continue;while(!so&&h>0&&lim[0][a+(h-1)*NA])h--;const q=1-.20*ss(.02,.12,y-(Y0+h*DY))*ss(M.yL+.02,M.yL-.10,y),L=M.pn[x<0?0:1](Math.min(y,M.yL-.13));B.setX(i,L.x+(x-L.x)*q);B.setZ(i,L.z+(z-L.z)*q);if(!so)dentro[i]=1;if(y<M.yL-.06&&!so)continue;}
    const r=hyp(B.getX(i)-c.x,B.getZ(i)-c.z),e=ang(x-c.x,z-c.z)+j*NA,l=lim[k][e]||vao[k][e];if(!l)continue;if(lim[k][e])dentro[i]=1;const m=Math.max(.02,l-(g.userData.mat.vertexColors?.022:.012));if(r>m){const q=m/r;B.setX(i,c.x+(B.getX(i)-c.x)*q);B.setZ(i,c.z+(B.getZ(i)-c.z)*q);}}
  B.needsUpdate=true;
  if(g.userData.mat.vertexColors)for(let i=0;i<B.count;i++){let a=0;for(let k=0;k<4;k++){const v=V17[SI.getComponent(i,k)];if(v===b.armL||v===b.armR||v===b.elbowL||v===b.elbowR)a+=SW.getComponent(i,k);}const x=Math.abs(B.getX(i)),y=B.getY(i);if(a>.5&&y>M.yWr+.07)dentro[i]=1;else if(x<.13&&y>M.yS-.15&&B.getZ(i)>cz(y))dentro[i]=0;}
  /* o que ficou bem para dentro não é desenhado: não fura o pano e poupa a placa. Sobra uma volta de borda em cada abertura, e a perna inteira */
  const I=geo.index.array,nv=B.count,jun=new Map(),id=new Int32Array(nv);for(let i=0;i<nv;i++){const k=Math.round(B.getX(i)*1e4)+','+Math.round(B.getY(i)*1e4)+','+Math.round(B.getZ(i)*1e4);let j=jun.get(k);if(j===undefined){j=i;jun.set(k,i);}id[i]=j;}
  let barra=M.yL-.09;if(g.userData.mat.vertexColors){barra=9;for(let i=0;i<P.count;i++)if(A[i]<.1)barra=Math.min(barra,P.getY(i));barra+=.11;}const fora=new Uint8Array(nv);for(let i=0;i<nv;i++)if(!dentro[i]||B.getY(i)<barra||Math.abs(B.getX(i))<.13&&B.getY(i)<(g.userData.fenda??-9)+.03&&B.getZ(i)>-.02)fora[id[i]]=1;
  for(let r=0;r<1;r++){const n=fora.slice();for(let t=0;t<I.length;t+=3){const a=id[I[t]],b=id[I[t+1]],c=id[I[t+2]];if(fora[a]||fora[b]||fora[c])n[a]=n[b]=n[c]=1;}fora.set(n);}
  const fica=[];for(let t=0;t<I.length;t+=3)if(fora[id[I[t]]]||fora[id[I[t+1]]]||fora[id[I[t+2]]])fica.push(I[t],I[t+1],I[t+2]);geo.userData.escondidos=(I.length-fica.length)/3;geo.setIndex(fica);};

/* ================= A MALHA DE ARGOLAS ================= */
const argola=(()=>{let m=null;return()=>{if(m)return m;
  /* quatro em uma: a fileira deita as argolas para a direita, a seguinte para a esquerda; de longe a média escurece, não pisca */
  const N=512,rep=8,R=.50,f=.088,h=new Float32Array(N*N),cob=new Uint8Array(N*N),tom=new Float32Array(N*N);for(let y=0;y<N;y++)for(let x=0;x<N;x++){const u=x/N*rep,v=y/N*rep;let a=-1,q=0;for(let j=Math.floor(v*2)-2;j<=Math.floor(v*2)+3;j++){const im=((j%2)+2)%2,o=im*.5;for(let i=Math.floor(u-o)-1;i<=Math.floor(u-o)+2;i++){const dx=u-i-o,dy=v-j*.5,d=Math.abs(hyp(dx,dy)-R);if(d<f){const z=Math.sqrt(f*f-d*d)*1.3+(im?-1:1)*dx*.34;if(z>a){a=z;q=V8.hash2((i+rep*4)%rep+j%2*.5,(j+rep*8)%(rep*2));}}}}
    h[y*N+x]=a<-.5?-.34:a;cob[y*N+x]=a<-.5?0:1;tom[y*N+x]=q;}
  const cv=()=>{const c=document.createElement('canvas');c.width=c.height=N;return c;},tx=(f,cor)=>{const c=cv(),x=c.getContext('2d'),I=x.createImageData(N,N);for(let i=0;i<N*N;i++){const q=f(i%N,i/N|0,i);I.data[i*4]=q[0];I.data[i*4+1]=q[1];I.data[i*4+2]=q[2];I.data[i*4+3]=255;}x.putImageData(I,0,0);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;t.flipY=false;if(cor)t.colorSpace=THREE.SRGBColorSpace;return t;};
  const H=(x,y)=>h[((y+N)%N)*N+(x+N)%N],map=tx((x,y,i)=>{const k=cob[i]?clamp(.58+h[i]*1.1,.22,1)*(.88+.14*tom[i]):.13;return[228*k,226*k,221*k];},1),
    nor=tx((x,y)=>{const a=(H(x-1,y)-H(x+1,y))*N/rep/2*.8,b=(H(x,y-1)-H(x,y+1))*N/rep/2*.8,l=hyp(a,b,1);return[127.5+a/l*127.5,127.5+b/l*127.5,127.5+1/l*127.5];}),orm=tx((x,y,i)=>[255,cob[i]?96+50*tom[i]:245,cob[i]?190:0]);
  m=pinta(new THREE.MeshStandardMaterial({map,normalMap:nor,normalScale:new THREE.Vector2(1,1),roughnessMap:orm,metalnessMap:orm,roughness:1,metalness:1,vertexColors:true,side:THREE.DoubleSide}),0);return m;};})();
/* ferrugem e fuligem em manchas largas, sem repetir */
const ruido=(x,y,z)=>{const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z),a=ss(0,1,x-i),b=ss(0,1,y-j),c=ss(0,1,z-k),h=(u,v,w)=>V8.hash2(i+u+(k+w)*37.1,j+v+(k+w)*11.3);return mix(mix(mix(h(0,0,0),h(1,0,0),a),mix(h(0,1,0),h(1,1,0),a),b),mix(mix(h(0,0,1),h(1,0,1),a),mix(h(0,1,1),h(1,1,1),a),b),c);};
const malha=(geo,M,F_,id)=>{const g0=veste(id,M),sol=prontos.camisaMalha.sol,A=g0.userData.bra,p=[],w=[],F=[],cl=[],cz=y=>M.T(clamp(y,M.yK,M.yS)).z,ler=(g,i)=>{const o=[];for(let k=0;k<4;k++)o.push([g.attributes.skinIndex.getComponent(i,k),g.attributes.skinWeight.getComponent(i,k)]);return o;};
  {const P=g0.attributes.position,I=g0.index.array,nv=new Int32Array(P.count).fill(-1);for(let t=0;t<I.length;t++){const i=sol[I[t]];if(nv[i]<0){nv[i]=p.length;p.push([P.getX(i),P.getY(i),P.getZ(i)]);w.push(ler(g0,i));cl.push(A[i]);}F.push(nv[i]);}}
  /* cota longa: o pano de baixo do quadril estica até a altura pedida acima do joelho e contorna a coxa */
  if(F_.barra!==undefined){let b=9;for(let i=0;i<p.length;i++)if(cl[i]<.1)b=Math.min(b,p[i][1]);const y0=M.yL+.08,k=(y0-M.yK-F_.barra)/(y0-b);for(let i=0;i<p.length;i++)if(cl[i]<.1&&p[i][1]<y0){const[x,y,z]=p[i],Y=y0-(y0-y)*k,q=1+.10*ss(y0,M.yK,Y),[X,Z]=coxa(M,Math.abs(x)*q,Y,cz(Y)+(z-cz(y))*q,.014);p[i]=[x<0?-X:X,Y,Z];w[i]=saia(M,p[i][0],Y);}}
  /* ponta de cinto e calombo do modelo somem: cada ponto do tronco volta para perto da vizinhança dele */
  {const NA=30,DY=.045,G=new Map(),q=i=>{const[x,y,z]=p[i],c=cz(y);return[Math.floor((Math.atan2(x,z-c)/TAU+1)%1*NA),Math.round(y/DY),hyp(x,z-c),c];};for(let i=0;i<p.length;i++)if(cl[i]<.15&&p[i][1]<M.yS-.06){const[a,j,r]=q(i);for(let u=-1;u<=1;u++)for(let v=-1;v<=1;v++){const k=(a+u+NA)%NA+'|'+(j+v);(G.get(k)||G.set(k,[]).get(k)).push(r);}}
    for(const v of G.values())v.sort((a,b)=>a-b);for(let i=0;i<p.length;i++)if(cl[i]<.15&&p[i][1]<M.yS-.06){const[a,j,r,c]=q(i),g=G.get(a+'|'+j),m=g[g.length>>1],f=clamp(r,m*.965,m*1.035)/r;p[i]=[p[i][0]*f,p[i][1],c+(p[i][2]-c)*f];}}
  /* o pano se acomoda depois que o braço desce: perto do ombro cada ponto e cada peso vão à média dos vizinhos */
  const viz=F=>{const v=p.map(()=>new Set());for(let t=0;t<F.length;t+=3)for(let q=0;q<3;q++){const a=F[t+q],b=F[t+(q+1)%3];v[a].add(b);v[b].add(a);}return v.map(x=>[...x]);};
  {const Z=viz(F),L=[],f=[];for(let i=0;i<p.length;i++){const[x,y,z]=p[i],d=hyp(Math.abs(x)-M.ax+.01,(y-M.yS+.05)*.8,z-cz(M.yS-.05)),k=1-ss(.13,.21,d);if(k>0&&Z[i].length>2){L.push(i);f.push(k);}}
    const passo=(l)=>{const n=L.map(i=>{const o=[0,0,0];for(const j of Z[i])for(let c=0;c<3;c++)o[c]+=p[j][c]/Z[i].length;return o;});L.forEach((i,q)=>{const k=f[q]*l;p[i]=p[i].map((v,c)=>v+(n[q][c]-v)*k);});};
    for(let r=0;r<9;r++)passo(.55);for(let r=0;r<12;r++){passo(.5);passo(-.53);}
    /* do quadril à barra o pano cai liso por cima da coxa, sem degrau */
    {const H=[];for(let i=0;i<p.length;i++)if(cl[i]<.1&&p[i][1]<M.yL+.26&&Z[i].length>4)H.push(i);for(let r=0;r<26;r++){const n=H.map(i=>{let x=0,y=0,z=0;for(const j of Z[i]){x+=p[j][0];y+=p[j][1];z+=p[j][2];}const q=Z[i].length;return[x/q,y/q,z/q];});H.forEach((i,q)=>{const k=.55*ss(M.yL+.26,M.yL+.14,p[i][1]);p[i]=[mix(p[i][0],n[q][0]*1.002,k),mix(p[i][1],n[q][1],k*.5),mix(p[i][2],n[q][2]*1.002,k)];});}}
    for(let r=0;r<10;r++){const n=L.map(i=>{const o={};for(const j of[i,i,...Z[i]])for(const[b,k]of w[j])o[b]=(o[b]||0)+k/(Z[i].length+2);return Object.entries(o).sort((a,b)=>b[1]-a[1]).slice(0,5).map(e=>[+e[0],e[1]]);});L.forEach((i,q)=>{w[i]=n[q];});}}
  /* duas mangas: a de cima acaba no cotovelo, com a barra solta; a de baixo vai ao pulso */
  for(let i=0;i<p.length;i++)if(cl[i]>.9){const[x,y,z]=p[i],c=M.br[x<0?0:1](y),d=y-(M.yE+.045),r=hyp(x-c.x,z-c.z),f=mix(1,Math.min(1,(Math.max(c.rx,c.rz)*.84+.008)/r),.92*ss(M.yS-.03,M.yS-.13,y))*(d>0?1+.07*Math.exp(-d/.05)+.016*Math.sin(y*70+Math.atan2(x-c.x,z-c.z)):1);p[i]=[c.x+(x-c.x)*f,y,c.z+(z-c.z)*f];}
  /* barra: o peso abre dobras largas */
  for(let i=0;i<p.length;i++)if(cl[i]<.1){const[x,y,z]=p[i],d=ss(M.yL+.16,M.yL-.14,y),c=cz(y),t=Math.atan2(x,z-c),f=1+d*(.022*Math.sin(t*7+.6)+.018*Math.sin(t*11+2.1));p[i]=[x*f,y,c+(z-c)*f];}
  {let b=9;for(let i=0;i<p.length;i++)if(cl[i]<.1)b=Math.min(b,p[i][1]);for(let i=0;i<p.length;i++)if(cl[i]<.1&&p[i][1]<b+.026)p[i][1]=b+.010;}
  /* o corpo de baixo recolhe, então a malha desce rente; com cinto, estufa um dedo acima e um abaixo dele */
  for(let i=0;i<p.length;i++)if(cl[i]<.5){const[x,y,z]=p[i],c=cz(y),b=F_.barra===undefined?0:1,yb=M.yW-.045,g=u=>Math.exp(-(((y-u)/.034)**2)),f=mix(1,.935+b*.055*(g(yb+.055)+g(yb-.060))-b*.045*g(yb),(1-cl[i]/.5)*ss(M.yS-.02,M.yS-.12,y)*ss(M.yL-.30,M.yL-.05,y));p[i]=[x*f,y,c+(z-c)*f];}
  /* decote em V */
  const yv=M.yS-F_.decote+.05,yf=F_.fenda===undefined?-9:M.yL-F_.fenda,lin=(x,y)=>Math.max(y-(yv+Math.abs(x)*2.1),yf<-5||y>yf+.02?-1:(yf-y)*.16-Math.abs(x)),fr=i=>p[i][2]>cz(p[i][1])&&cl[i]<.3;for(let i=0;i<p.length;i++)if(fr(i)){const[x,y]=p[i],k=ss(.13,.05,Math.abs(x))*ss(yv-.13,yv-.02,y);p[i][2]+=.012*k;}
  const pz=cz(M.yS)-.005,gola=i=>p[i][1]>M.yS+.02&&hyp(p[i][0]/.070,(p[i][2]-pz)/.075)<1;
  const corte=new Map();let Q=[];for(let t=0;t<F.length;t+=3){const k=[F[t],F[t+1],F[t+2]];if(k.every(gola))continue;const d=k.map(i=>lin(p[i][0],p[i][1]));if(!k.every(fr)||d.every(v=>v<=0)){Q.push(...k);continue;}if(d.every(v=>v>=0))continue;
    /* o triângulo é cortado na linha, a beirada sai reta */
    const o=[];for(let q=0;q<3;q++){const a=k[q],b=k[(q+1)%3],u=d[q],v=d[(q+1)%3];if(u<=0)o.push(a);if(u*v<0){const c=Math.min(a,b)+'|'+Math.max(a,b);let n=corte.get(c);if(n===undefined){n=p.length;corte.set(c,n);const f=u/(u-v);p.push(p[a].map((x,e)=>x+(p[b][e]-x)*f));w.push([...w[a].map(e=>[e[0],e[1]*(1-f)]),...w[b].map(e=>[e[0],e[1]*f])]);cl.push(mix(cl[a],cl[b],f));}o.push(n);}}
    for(let q=2;q<o.length;q++)Q.push(o[0],o[q-1],o[q]);}
  /* a coifa vem da roupa, com a mesma argola */
  {const P=geo.attributes.position,aS=geo.attributes.aS,I=geo.index.array,fica=[],nv=new Map();for(let t=0;t<I.length;t+=3){const k=[I[t],I[t+1],I[t+2]];if(!k.every(i=>Math.abs(aS.getZ(i)-3)<.1)){fica.push(...k);continue;}for(const i of k){const x=P.getX(i),y=P.getY(i),z=P.getZ(i),c=Math.round(x*1e4)+','+Math.round(y*1e4)+','+Math.round(z*1e4);let j=nv.get(c);if(j===undefined){j=p.length;nv.set(c,j);p.push([x,y,z]);w.push(ler(geo,i));cl.push(-1);}Q.push(j);}}geo.setIndex(fica);
    /* malha pesa: assenta no crânio, sem bico; só a parte do rosto guarda a abertura */
    const Z=viz(Q),L=[];for(let i=0;i<p.length;i++)if(cl[i]<0)L.push(i);const[hx,hy,hz]=M.hc,K=geo.userData.pescoco,NA=32,NB=18,R=new Float32Array(NA*NB),cel=(x,y,z,r)=>[Math.floor((Math.atan2(x,z)/TAU+1)%1*NA)%NA,Math.min(NB-1,Math.floor(Math.acos(clamp(y/r,-1,1))/PI*NB))];
    if(K)for(let v=0;v<K.P.length/3;v++){const x=K.P[v*3]*K.hx-hx,y=K.yHd+K.P[v*3+1]*K.hk-hy,z=K.oz+K.P[v*3+2]*K.hk-hz,r=hyp(x,y,z);if(r>.25||r<.01)continue;const[a,b]=cel(x,y,z,r);for(let u=-1;u<=1;u++)for(let q=-1;q<=1;q++){const c=(a+u+NA)%NA+clamp(b+q,0,NB-1)*NA;R[c]=Math.max(R[c],r);}}
    for(const i of L){const x=p[i][0]-hx,y=p[i][1]-hy,z=p[i][2]-hz,r=hyp(x,y,z),[a,b]=cel(x,y,z,r),m=(R[a+b*NA]||r)+.014+.018*ss(.03,.09,z),k=Math.max(ss(.10,.02,z)*ss(-.13,-.05,y),ss(.02,.06,y));if(r>m&&k>0){const q=mix(1,m/r,k);p[i]=[hx+x*q,hy+y*q,hz+z*q];}}
    for(let r=0;r<6;r++){const n=L.map(i=>{const o=[0,0,0];for(const j of Z[i])for(let c=0;c<3;c++)o[c]+=p[j][c]/Z[i].length;return o;});L.forEach((i,q)=>{const k=.5*ss(.10,.05,p[i][2]-hz);p[i]=p[i].map((v,c)=>v+(n[q][c]-v)*k);});}
    for(const i of L){const x=p[i][0]-hx,y=p[i][1]-hy,z=p[i][2]-hz,r=hyp(x,y,z),[a,b]=cel(x,y,z,r),m=(R[a+b*NA]||0)+.020;if(r<m&&z<.07&&y>-.10){const q=m/r;p[i]=[hx+x*q,hy+y*q,hz+z*q];}}}
  /* argola em volta do tronco, do braço ou da cabeça; a emenda fica nas costas */
  const pos=[],uv=[],nx=[],W=[],bra=[],ja=new Map(),PA=.0112,nV=[.19,.065,.12].map(r=>Math.round(TAU*r/PA/8));
  for(let t=0;t<Q.length;t+=3){const k=[Q[t],Q[t+1],Q[t+2]],m=cl[k[0]]<0?2:(cl[k[0]]+cl[k[1]]+cl[k[2]])/3>.5?1:0,lado=p[k[0]][0]<0?0:1;let U_=k.map(i=>{const[x,y,z]=p[i],c=m===1?M.br[lado](y):{x:0,z:m?M.hc[2]:cz(y)};return[(Math.atan2(-(x-c.x),-(z-c.z))/TAU+1)%1,y];});const mx=Math.max(...U_.map(u=>u[0]));U_=U_.map(u=>[mx-u[0]>.5?u[0]+1:u[0],u[1]]);
    k.forEach((i,q)=>{const u=U_[q][0]*nV[m],v=-U_[q][1]/PA/8,c=i+'|'+Math.round(u*200)+'|'+m;let j=ja.get(c);if(j===undefined){j=pos.length/3;ja.set(c,j);pos.push(...p[i]);uv.push(v,u);/* fileira deitada: em pé parecia tricô */W.push(w[i]);bra.push(Math.max(0,cl[i]));}nx.push(j);});}
  const g=new THREE.BufferGeometry(),N=pos.length/3,pf=new Float32Array(pos),ix=N>65535?new Uint32Array(nx):new Uint16Array(nx),[si,sw]=pesos(W,N);g.setAttribute('position',new THREE.BufferAttribute(pf,3));g.setAttribute('normal',new THREE.BufferAttribute(normais(pf,ix,solda(pf,N)),3));g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(uv),2));
  {const c=new Float32Array(N*3);for(let i=0;i<N;i++){const[x,y,z]=[pf[i*3],pf[i*3+1],pf[i*3+2]],a=ruido(x*9+20,y*9,z*9+20)*.65+ruido(x*31+50,y*31,z*31+50)*.35,f=ss(.56,.80,a),k=(.72+.5*(1-a))*mix(1,.88,ss(M.yL+.05,M.yL-.2,y));const t_=F_.tom||[1,1,1];c[i*3]=k*mix(1,.92,f)*t_[0];c[i*3+1]=k*mix(1,.66,f)*t_[1];c[i*3+2]=k*mix(1,.46,f)*t_[2];}g.setAttribute('color',new THREE.BufferAttribute(c,3));}g.setAttribute('skinIndex',new THREE.BufferAttribute(si,4));g.setAttribute('skinWeight',new THREE.BufferAttribute(sw,4));g.setIndex(new THREE.BufferAttribute(ix,1));
  g0.dispose();solto(g,M,.5,bra);g.userData={mat:argola(),bra,fenda:yf};return g;};

/* a barba e a trança pousam na gola e no peito que se vê: o relevo é medido com a veste por cima */
const frente=(L,yN)=>{const D=.015,N=36,y1=yN+.06,G=new Float32Array(N*N*2);for(const g of L){if(!g)continue;const P=g.attributes.position;for(let i=0;i<P.count;i++){const a=Math.floor(P.getX(i)/D+N/2),b=Math.floor((y1-P.getY(i))/D),z=P.getZ(i);for(let u=Math.max(0,a-1);u<=Math.min(N-1,a+1);u++)for(let v=Math.max(0,b-1);v<=Math.min(N-1,b+1);v++){const q=(u+v*N)*2;G[q]=Math.min(G[q],z);G[q+1]=Math.max(G[q+1],z);}}}
  const f=(x,y)=>{const a=Math.floor(x/D+N/2),b=Math.floor((y1-y)/D);if(a<0||b<0||a>=N||b>=N)return null;const q=(a+b*N)*2,z0=G[q],z1=G[q+1];return z0<0&&z1>0?[z0,z1,(z0+z1)/2]:null;};f.y1=y1;return f;};

/* ================= LIGAÇÃO COM O CORPO ================= */
let med=null,meu=false;
const _bc=V8.batechapa;V8.batechapa=function(def,M,sp){if(!meu)return _bc(def,M,sp);med=M;const e=def&&(FICHA[def.n]||{}).elmo;return _bc(e&&(e[0][0]==='@'||prontos[e[0]])?{...def,elmo:''}:def,M,sp);};
/* plano: o que a pessoa veste e tem forma nova. A armadura manda; as peças avulsas que ela não cobre entram depois */
const COURO={couro:1};
const PECAS={celada:{elmo:['@_hCelada'],tira:['helm']},nasal:{elmo:['@_hNasal'],tira:['helm']},elmoF:{elmo:['@_hFechado'],tira:['helm']},
 grevasPlaca:{pernas:['pernas',[1,.97,.94,[1.8,1.6,1.35]]],tira:['joelhos','pes']},
 /* as botas de couro são a bota comum do corpo; cada uma muda no cano */botasPele:{tira:[],cano:'pelo',bota:[.165,.115,.072]},botasMato:{tira:[],bota:[.190,.125,.068]},botasViagem:{tira:[],bota:[.130,.095,.068]},botasPesc:{tira:[],bota:[.115,.120,.075]}};
const plano=sp=>{const F0=FICHA[sp.armor],pr=F0&&precisa(F0,sp.armor).every(q=>prontos[q]),F=pr?F0:null,X={F,av:[],pernas:F&&F.pernas,elmo:F&&F.elmo,capa:null,tira:[],falta:F0&&!pr?precisa(F0,sp.armor):[]},C=V8.panos&&V8.panos.CAPAS;
  if(F&&F.av)X.av.push(...[].concat(F.av));if(C&&sp.armor==='gibaoPeles')X.colete=1;if(C&&C[sp.armor])X.capa=C[sp.armor];if(C&&sp.rag&&!sp.armor)X.capa=C.trapos;if(C&&V8.panos.TOCAS[sp.armor]){X.toca=V8.panos.TOCAS[sp.armor];X.cobre=1;X.semT=1;}const cob=((V8.COB||{})[sp.armor]||'').split(' ');
  for(const[s,id]of Object.entries(V8.eq||{})){if(cob.includes(s))continue;if(s==='costas'&&C&&C[id]){X.capa=C[id];X.tira.push('costas');}if(V8.panos&&V8.panos.TOCAS[id]&&!X.toca){X.toca=V8.panos.TOCAS[id];X.cobre=1;X.tira.push('helm','hood','cap');}if(V8.panos&&(id==='cachecol'||id==='golaPele')){X.gola=id==='golaPele'?'pelo':'la';X.tira.push('pescoco');}const v=V8.avulsas&&V8.avulsas.FICHA[id];if(v){if(v.cobre)X.cobre=1;X.av.push(id);X.tira.push(...v.tira);}const q=PECAS[id];if(!q)continue;if(q.cano)X.cano=q.cano;if(q.bota){X.bota=q.bota;X.tira.push('pes');}const n=[q.pernas,q.elmo].filter(Boolean).map(e=>e[0]).filter(e=>e[0]!=='@'&&!prontos[e]);if(n.length){X.falta.push(...n);continue;}Object.assign(X,q.pernas&&{pernas:q.pernas},q.elmo&&{elmo:q.elmo});X.tira.push(...q.tira);}
  if(X.elmo&&X.elmo[0][0]==='@')X.av.push(X.elmo[0].slice(1));return X;};
/* eixo e grossura verdadeiros de cada braço e perna, tirados do corpo pronto: a medida antiga supunha o membro a prumo do quadril */
const real=(g,M,cheio)=>{const P=g.attributes.position,I=g.attributes.skinIndex,S=g.attributes.skinWeight,B=M.B,D=.02,Y0=M.yA-.02,N=Math.ceil((M.yS+.08-Y0)/D),G=[0,1,2,3].map(()=>Array.from({length:N},()=>[9,-9,9,-9]));
  for(let i=0;i<P.count;i++){const o={};for(let k=0;k<4;k++){const b=V17[I.getComponent(i,k)];o[b]=(o[b]||0)+S.getComponent(i,k);}const f=(...L)=>L.reduce((t,k)=>t+(o[k]||0),0),x=P.getX(i),y=P.getY(i),e=x<0?0:1,j=Math.round((y-Y0)/D);if(j<0||j>=N)continue;
    const c=f(B.armL,B.elbowL,B.armR,B.elbowR)+(y<M.yE?f(B.wristL,B.wristR):0)>.8?e:y<M.yL-.10&&y>M.yA+.05&&f(B.legL,B.kneeL,B.ankleL,B.legR,B.kneeR,B.ankleR)>.9?2+e:-1;if(c<0)continue;const t=G[c][j],z=P.getZ(i);t[0]=Math.min(t[0],x);t[1]=Math.max(t[1],x);t[2]=Math.min(t[2],z);t[3]=Math.max(t[3],z);}
  const faz=(L,v)=>{const q=L.map((t,j)=>t[1]>-5&&t[1]-t[0]>.03?{x:(t[0]+t[1])/2,rx:(t[1]-t[0])/2,z:(t[2]+t[3])/2,rz:(t[3]-t[2])/2}:null);if(q.filter(Boolean).length<4)return v;let u=q.find(Boolean);for(let j=0;j<N;j++)q[j]?u=q[j]:q[j]=u;
    const mx=k=>cheio?q.map((_,j)=>Math.max(q[Math.max(0,j-1)][k],q[j][k],q[Math.min(N-1,j+1)][k])*1.07):q.map(e=>e[k]),s=a=>alisa(a,1),A={x:s(q.map(e=>e.x)),rx:s(mx('rx')),z:s(q.map(e=>e.z)),rz:s(mx('rz'))};return y=>{const f=clamp((y-Y0)/D,0,N-1.001),i=Math.floor(f),e=k=>mix(A[k][i],A[k][i+1],f-i);return{x:e('x'),rx:e('rx'),z:e('z'),rz:e('rz')};};};
  return{br:[faz(G[0],M.br[0]),faz(G[1],M.br[1])],pn:[faz(G[2],M.pn[0]),faz(G[3],M.pn[1])]};};
/* as chapas do membro foram batidas na medida antiga: mudam para o eixo verdadeiro com a mesma folga */
const acerta=(c,M,R)=>{const P=c.attributes.position,I=c.attributes.skinIndex,S=c.attributes.skinWeight,B=M.B;for(let i=0;i<P.count;i++){const o={};for(let k=0;k<4;k++){const b=V17[I.getComponent(i,k)];o[b]=(o[b]||0)+S.getComponent(i,k);}const f=(...L)=>L.reduce((t,k)=>t+(o[k]||0),0),y=P.getY(i),e=P.getX(i)<0?0:1,pe=f(B.legL,B.kneeL,B.legR,B.kneeR),br=f(B.elbowL,B.elbowR)+.5*f(B.armL,B.armR);
    const q=pe>.9&&y>M.yA+.05&&y<M.yL-.12?[M.pn[e],R.pn[e],1]:br>.45&&y>M.yWr&&y<M.yE+.10?[M.br[e],R.br[e],ss(M.yE+.10,M.yE+.04,y)]:null;if(!q)continue;const a=q[0](y),n=q[1](y),x=P.getX(i),z=P.getZ(i),dx=(x-a.x)/a.rx,dz=(z-a.z)/a.rz,h=hyp(dx,dz);if(h<.3)continue;const d=(h-1)*Math.min(a.rx,a.rz);P.setX(i,mix(x,n.x+dx/h*(n.rx+d),q[2]));P.setZ(i,mix(z,n.z+dz/h*(n.rz+d),q[2]));}
  P.needsUpdate=true;};
/* a bota do corpo nasce com o couro pela metade da cor: aqui ela chega à cor da peça, guardando sujeira e gasto */
const tinge=(g,cor,alto)=>{const P=g.attributes.position,C=g.attributes.color,S=g.attributes.aS,L=[],m=[0,0,0];for(let i=0;i<P.count;i++)if(S.getZ(i)===1&&P.getY(i)<alto){L.push(i);m[0]+=C.getX(i);m[1]+=C.getY(i);m[2]+=C.getZ(i);}
  if(!L.length)return;const k=m.map((s,e)=>clamp(cor[e]*L.length/Math.max(s,1e-4),.3,8));for(const i of L)C.setXYZ(i,C.getX(i)*k[0],C.getY(i)*k[1],C.getZ(i)*k[2]);C.needsUpdate=true;};
const _bb=V8.buildBody;V8.buildBody=function(m,sp){if(!meu)return _bb(m,sp);const X=plano(sp),F=X.F;if(!F&&!X.capa&&!X.pernas&&!X.elmo&&!X.toca&&!X.gola&&!X.bota&&!X.colete&&!X.av.length)return _bb(m,sp);
  const D=V8.ARMADURAS,a=D[sp.armor];med=null;let g;const s2={...sp,pecas:{...sp.pecas}};for(const k of X.tira){delete s2.pecas[k];if(/^(helm|hood|cap|hat|pack)$/.test(k))s2[k]=0;}if(X.bota&&s2.traje){s2.traje={...s2.traje,sand:0,pele:1,cano:[.056,.026,.0125]/* a cor do resto da bota; a da peça entra depois, por igual */};s2.bare=0;}if(F&&F.pe){s2.bare=1;X.av.push(F.pe);}s2.av=X.av;if(F&&F.pernas&&s2.terra)s2.terra={...s2.terra,calca:s2.terra.calca.map((v,i)=>Math.min(v,[.075,.066,.054][i]))};/* debaixo da chapa vai meia escura */
  try{if(a)D[sp.armor]={...a,aperta:F&&F.modelo?0:a.aperta,chapa:F&&F.chapa||a.chapa,traje:k=>{const t=Object.assign(a.traje(k),F&&(typeof F.traje==='function'?F.traje(k):F.traje)||{});if(X.capa){t.capa=0;t.gola=0;}if(X.semT||X.elmo)t.cabeca='';if(X.colete){t.gola=0;t.S=0;t.zs=null;}return t;}};g=_bb(m,s2);}finally{if(a)D[sp.armor]=a;}
  if(X.bota)tinge(g,X.bota,med?med.yK+.06:.55);if(!med)return g;med.med72=V8.esq72.ossoDe(m,sp.hum,sp.wide??1).medidas;const L=[];{/* a chapa passa por fora do ponto mais saliente; o molde segue a grossura média, senão incha */if(g.userData.chapa)acerta(g.userData.chapa,med,real(g,med,1));const r=real(g,med),q=real(g,med,1);med={...med,pn:r.pn,br:F&&F.malha?r.br:q.br};}
  if(F&&F.modelo){const v=F.malha?malha(g,med,F,sp.armor):veste(sp.armor,med);if(F.modelo)recolhe(g,v,med);L.push(v);}
  const tom=F&&F.tom;if(X.pernas){const q=pernas(X.pernas[0],med,X.pernas[1]||tom,X.pernas[2]);recolhePerna(g,q.userData.topo,med);L.push(q);}if(X.elmo&&X.elmo[0][0]!=='@')L.push(elmo(X.elmo[0],med,X.elmo[1]||tom,X.elmo[2]));
  if(X.cano&&V8.panos)L.push(V8.panos.cano(med,med.yK-.075));
  if(F&&F.muda&&V8.panos){const q=V8.panos.muda(g,F.muda);if(q)L.push(q);}
  const sob=[g,g.userData.chapa,...L].filter(Boolean);if(X.colete)L.push(V8.panos.colete(sob,med));if(X.gola)L.push(V8.panos.gola(sob,med,X.gola));if(X.toca&&!X.elmo)L.push(V8.panos.toca(sob,med,X.toca));if((X.cobre||X.elmo)&&g.userData.pescoco){g.userData.pescoco.coberta=true;if(X.elmo||X.toca)g.userData.pescoco.elmo=true;/* a orelha deita debaixo do metal: sem isso a ponta furava o casco */if(X.elmo){const K=g.userData.pescoco,P=new Float32Array(K.P),l=med.RX*.90/K.hx;for(let i=0;i<P.length;i+=3)if(P[i+1]>-.06&&Math.abs(P[i])>l)P[i]=P[i]<0?-l:l;K.P=P;}}
  if(V8.panos&&F&&V8.panos.SAIOTES[sp.armor])L.push(V8.panos.saiote(sob,med,V8.panos.SAIOTES[sp.armor]));
  if(X.capa&&X.capa.manga)L.push(V8.panos.mangas(med,X.capa));
  if(X.capa){const c=V8.panos.capa([g,g.userData.chapa,...L].filter(Boolean),med,X.capa);if(X.capa.veu)c.userData.mat=V8.panos.nevoa();L.push(c);}
  for(const q of L)q.boundingSphere=g.boundingSphere.clone();g.userData.vestes=L;if(g.userData.pescoco)g.userData.pescoco.frente=X.elmo?Object.assign(()=>null,{y1:-9})/* a barba fica dentro da gola do elmo */:frente([g,g.userData.chapa,...L],med.yN);return g;};
/* duas capas têm a mesma marca no corpo antigo: a troca de uma pela outra precisa do nome da peça */
{const o=V8.playerSpec;V8.playerSpec=()=>{const s=o();s.usa=Object.entries(V8.eq||{}).map(e=>e.join(':')).sort().join();return s;};}
const _dr=V8.dress;V8.dress=function(k,sp,keep){const antes=meu;meu=k===P&&!V8.semVestes;let X=null;try{_dr(k,sp,keep);if(meu)X=plano(sp);}finally{meu=antes;}
  for(const o of k.vestes||[]){k.g.remove(o);o.geometry.dispose();}k.vestes=null;
  for(const v of k.body.geometry.userData.vestes||[]){const o=new THREE.SkinnedMesh(v,v.userData.mat);(k.vestes=k.vestes||[]).push(o);o.name='vestes';o.castShadow=o.receiveShadow=true;o.userData.keep=o.userData.corpo=true;o.boundingSphere=v.boundingSphere;k.g.add(o);o.bind(k.body.skeleton,new THREE.Matrix4());}
  if(X&&X.falta.length){const a=sp.armor;Promise.all([...new Set(X.falta)].map(carrega)).then(r=>{if(r.every(Boolean)&&(player.armor===a||!a)){P._v8key=null;equipArmor(player.armor);}});}
  return k;};
{const o=V8.poseAll;let t=0;V8.poseAll=d=>{o(d);if((t-=d)<0){t=1;U.uGasto.value=V8.chapaDele.userData.u.uGasto.value;}};}
/* a superfície do molde, para o enfeite assentar nela: raio por direção e altura, em centímetros; sem molde, o corpo com a roupa */
const relevo=id=>{const M=med,F=FICHA[id],NA=48,DY=.02,Y0=M.yA,NY=Math.ceil((M.yS+.10-Y0)/DY),R=new Float32Array(NA*NY);if(F&&F.modelo&&!F.malha&&prontos[molde(id)]){const g=veste(id,M),p=g.attributes.position,A=g.userData.bra;for(let i=0;i<p.count;i++){if(A[i]>.3)continue;const y=p.getY(i),j=Math.floor((y-Y0)/DY);if(j<0||j>=NY)continue;const x=p.getX(i),z=p.getZ(i)-M.T(clamp(y,M.yL,M.yS)).z,k=Math.floor((Math.atan2(x,z)/TAU+1)%1*NA)%NA+j*NA;R[k]=Math.max(R[k],hyp(x,z));}g.dispose();}
  return(t,y)=>{y/=100;const e=M.T(clamp(y,M.yL,M.yS)),b=1/hyp(Math.sin(t)/(e.rx+.024),Math.cos(t)/(e.rz+.024)),j=clamp(Math.floor((y-Y0)/DY),0,NY-1),f=((t/TAU)%1+1)%1*NA-.5,i=Math.floor(f),g=(u,v)=>R[(i+u+NA)%NA+clamp(j+v,0,NY-1)*NA],a=u=>Math.max(g(u,0),g(u,1),g(u,-1));return Math.max(b,mix(a(0),a(1),f-i))*100;};};
return{FICHA,PECAS,prontos,carrega,relevo,T:{saia,pinta,pesos,normais,solda,reparte,ruido,alisa,argola,veste,pernas,elmo}};
})();
