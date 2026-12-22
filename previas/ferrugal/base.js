/* Ferrugal, fase 1: materiais e peças da prévia (fora do jogo). Três eixos: x = v, y = altura, z = −u. */
import * as THREE from '../../three.module.js';
export {THREE};
let sem=9137;export const R=()=>{sem=(Math.imul(sem,1664525)+1013904223)>>>0;return sem/4294967296;};export const r_=(a,b)=>a+(b-a)*R();
export const V3=(x,y,z)=>new THREE.Vector3(x,y,z);
const RUI=`float hh(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
 float mn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hh(i),hh(i+vec3(1,0,0)),f.x),mix(hh(i+vec3(0,1,0)),hh(i+vec3(1,1,0)),f.x),f.y),mix(mix(hh(i+vec3(0,0,1)),hh(i+vec3(1,0,1)),f.x),mix(hh(i+vec3(0,1,1)),hh(i+vec3(1,1,1)),f.x),f.y),f.z);}`;
export const U={t:{value:0},noite:{value:0},nev:{value:new THREE.Color(0x9aa6b2)},dens:{value:.0021}};
const NEVOA=`{float dd=length(vMun-cameraPosition),baixo=exp(-max(vMun.y+4.,0.)/16.)*smoothstep(-25.,70.,vMun.z);float ff=1.-exp(-dd*uDens*(1.+baixo*1.6));gl_FragColor.rgb=mix(gl_FragColor.rgb,uNev,ff*ff*.35+ff*.65);}`;
/* o canal de cor não é cor: r = tom da peça, g = quanto pega neve, b = molhado */
export const veste=(m,o={})=>{const{esc=2,sat=.35,ganho=1,tinta=[1,1,1],rel=1,local=1,neve=1,molha=0,musgo=.5,fur=0,suj=1,estr=0,nlu=.1}=o,T=tinta.map(q=>q.toFixed(3)).join();
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uT:U.t,uNoite:U.noite,uNev:U.nev,uDens:U.dens});
   s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>\nvarying vec3 vMun;varying vec3 vNm;varying vec3 vLo;varying vec3 vLn;varying float vHs;`).replace('#include <begin_vertex>',`#include <begin_vertex>
     vec4 wq=vec4(transformed,1.);vec3 wn=objectNormal;vLo=transformed;vLn=objectNormal;vHs=0.;
     #ifdef USE_INSTANCING
      vec3 es=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));vLo=transformed*es;vLn=normalize(objectNormal/es);wq=instanceMatrix*wq;wn=mat3(instanceMatrix)*(objectNormal/(es*es));vHs=fract(sin(dot(instanceMatrix[3].xyz,vec3(12.98,78.23,37.71)))*4375.5);
     #endif
     wq=modelMatrix*wq;vMun=wq.xyz;vNm=normalize(mat3(modelMatrix)*wn);`);
   s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>\nvarying vec3 vMun;varying vec3 vNm;varying vec3 vLo;varying vec3 vLn;varying float vHs;uniform float uT,uNoite,uDens;uniform vec3 uNev;float gH=0.,gMol=0.,gNev=0.;\n${RUI}
     vec2 eixo(){vec3 p=${local?'vLo+vHs*vec3(17.,31.,23.)':'vMun'},n=abs(${local?'vLn':'vNm'});vec2 q=n.y>.66?p.xz:(n.x>n.z?p.zy:p.xy);return q/${esc.toFixed(2)};}
     float fuli(vec3 p){vec2 a=vec2(p.x+6.,p.z+20.);return exp(-a.x*a.x/1500.-a.y*a.y/700.)*(.55+.6*mn(p*.17));}`)
   .replace('#include <map_fragment>',`${fur?'if((abs(vMun.x+55.5)<2.75&&vMun.z<-36.&&vMun.z>-54.&&vMun.y<10.9)||(abs(vMun.x+4.)<9.9&&vMun.z<-94.&&vMun.z>-114.&&vMun.y<52.)||(abs(vMun.x+4.)<17.&&vMun.z<-94.&&vMun.z>-103.&&vMun.y<46.))discard;':''}
     vec2 eq=eixo();vec3 tx=texture2D(map,eq).rgb;${local?'':`tx=mix(tx,texture2D(map,eq*.231+.37).rgb,.45);`}float lu=dot(tx,vec3(.3,.5,.2));gH=lu;
     float tom=1.,pn=1.;
     #if defined(USE_COLOR)||defined(USE_INSTANCING_COLOR)
      tom=vColor.r;pn=vColor.g;gMol=vColor.b;
     #endif
     vec3 cc=mix(vec3(lu),tx,${sat.toFixed(2)})*${ganho.toFixed(2)}*vec3(${T})*tom;
     float n1=mn(vMun*.23),n2=mn(vMun*1.3+7.),n3=mn(vMun*vec3(1.9,.17,1.9)),lado=1.-abs(vNm.y);
     cc*=mix(.74,1.18,n1)*mix(.86,1.12,n2);cc*=1.-lado*.42*smoothstep(.55,.85,n3)*${suj.toFixed(2)};
     ${estr?'float ca=mn(vec3(vMun.x*.10,vMun.y*.62+mn(vMun*.12)*3.,vMun.z*.10));cc*=mix(.55,1.25,ca)*mix(.7,1.12,mn(vMun*.55+5.));':''}float fu=clamp(fuli(vMun),0.,1.);cc*=mix(1.,.40,fu*(.45+.75*n1)*${suj.toFixed(2)});
     float mg=${musgo.toFixed(2)}*smoothstep(.55,.8,n1*.6+n2*.5)*(1.-fu)*smoothstep(-.6,.9,vNm.z*-.6+vNm.y);cc=mix(cc,cc*vec3(.72,.86,.46)+vec3(.012,.018,.004),mg);
     gMol=clamp(gMol+${molha.toFixed(2)},0.,1.);float poc=smoothstep(.62,.70,mn(vMun*vec3(.55,.1,.55)+3.)+n2*.12)*step(.8,vNm.y)*smoothstep(.3,.5,gMol);cc*=1.-.42*gMol;cc=mix(cc,vec3(.018,.02,.022),poc*.85);
     float ne=${neve.toFixed(2)}*pn;ne*=smoothstep(.62,.80,vNm.y*(.72+.5*mn(vMun*vec3(.42,.42,.42)+11.))-.10*n2+${nlu.toFixed(2)}*lu)*(1.-poc)*(1.-fu*.75);gNev=clamp(ne,0.,1.);gMol=max(gMol*(1.-gNev),poc);
     vec3 nc=mix(vec3(.50,.54,.60),vec3(.17,.165,.165),clamp(fu*1.3*n2+.12*n3,0.,1.));cc=mix(cc,nc,gNev);diffuseColor.rgb=cc;`)
   .replace('#include <color_fragment>','').replace('#include <roughnessmap_fragment>',`float roughnessFactor=mix(mix(roughness,.95-.25*gH,.35),.34,gMol*.75);roughnessFactor=mix(roughnessFactor,.10,poc);roughnessFactor=mix(roughnessFactor,.88,gNev);`)
   .replace('#include <normal_fragment_maps>',`{vec2 dx=dFdx(eq),dy=dFdy(eq);float hx=dot(texture2D(map,eq+dx).rgb,vec3(.33)),hy=dot(texture2D(map,eq+dy).rgb,vec3(.33)),h0=dot(texture2D(map,eq).rgb,vec3(.33));vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx);float de=dot(sx,r1);vec3 gr=sign(de)*((hx-h0)*r1+(hy-h0)*r2)*${(rel*.16).toFixed(3)}*(1.-gNev*.9)*(1.-poc)*(1.-poc);normal=normalize(abs(de)*normal-gr);}`)
   .replace('#include <fog_fragment>',NEVOA);};
  const k=JSON.stringify(o);m.customProgramCacheKey=()=>k;return m;};
export const M={};export const ROCHA=fur=>({esc:7,sat:.12,ganho:.62,tinta:[.95,.99,1.05],rel:3.4,local:0,fur,musgo:.5,suj:.9,estr:1});
const tex=(f)=>new Promise(r=>new THREE.TextureLoader().load(f,t=>{t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;r(t);}));
export const fazMateriais=async()=>{const A='../../assets/textures/',[ped,mur,cal,mad,roc,bas]=await Promise.all(['pedra-c.jpg',A+'rock_wall_08_diff.jpg',A+'cobblestone_floor_04_diff.jpg',A+'madeira_diff.jpg',A+'megalito_diff.jpg','basalto-c.jpg'].map(tex));
  const std=(map,o,p={})=>veste(new THREE.MeshStandardMaterial({map,roughness:.93,metalness:0,...p}),o);
  M.bloco=std(ped,{esc:2.3,sat:.22,ganho:.44,tinta:[.93,.98,1.04],rel:1.5});
  M.rocha=std(bas,ROCHA(1),{vertexColors:true});
  M.talha=std(ped,{esc:3.2,sat:.15,ganho:.40,tinta:[.92,.98,1.05],rel:1.4,local:0,musgo:.35},{vertexColors:true});
  M.alven=std(mur,{esc:2.7,sat:.4,ganho:1.15,tinta:[.97,1,1.02],rel:2.6,local:0},{vertexColors:true});
  M.alvenI=std(mur,{esc:2.7,sat:.4,ganho:1.15,tinta:[.97,1,1.02],rel:2.6});
  M.chao=std(cal,{esc:3.1,sat:.25,ganho:.33,tinta:[.98,.98,1.0],rel:2.0,local:0,musgo:.2,nlu:0},{vertexColors:true});
  M.mad=std(mad,{esc:1.15,sat:.45,ganho:.72,tinta:[1.06,.96,.85],rel:1.6,musgo:.15,suj:.6});
  M.ardo=std(ped,{esc:1.7,sat:.05,ganho:.30,tinta:[.86,.97,1.16],rel:1.5,musgo:.3,suj:.7},{roughness:.62});
  M.reb=std(ped,{esc:3.6,sat:.32,ganho:.60,tinta:[1.02,.98,.90],rel:.9,neve:0,musgo:.1,suj:1.35});
  M.tijo=std(mur,{esc:1.6,sat:.5,ganho:.95,tinta:[1.22,.88,.72],rel:2,suj:1.2});
  M.fer=std(ped,{esc:1.4,sat:.1,ganho:.15,tinta:[1.02,.97,.93],rel:.7,neve:.4,musgo:0,suj:.4},{roughness:.48,metalness:.55});
  M.bron=std(roc,{esc:1.4,sat:.2,ganho:3.2,tinta:[1.05,.86,.56],rel:.6,neve:.2,musgo:.2,suj:.4},{roughness:.42,metalness:.6});
  M.carv=std(roc,{esc:.7,sat:0,ganho:.55,tinta:[.92,.96,1.05],rel:1.6,neve:.35,musgo:0,suj:0},{roughness:.36});
  M.min=std(roc,{esc:.8,sat:.4,ganho:2.2,tinta:[1.12,.88,.72],rel:2,neve:.5,musgo:0});
  M.pano=std(ped,{esc:1.1,sat:.6,ganho:.62,tinta:[1,.88,.72],rel:.4,neve:.35,musgo:0},{side:THREE.DoubleSide});
  M.panoE=std(ped,{esc:1.1,sat:.4,ganho:.30,tinta:[1.1,.55,.42],rel:.4,neve:0,musgo:0},{side:THREE.DoubleSide});
  M.neve=std(ped,{esc:4,sat:0,ganho:1.05,tinta:[.93,.98,1.06],rel:.3});
  M.galho=(()=>{const c=document.createElement('canvas');c.width=128;c.height=256;const g=c.getContext('2d');for(let i=0;i<520;i++){const y=R()*250,w=(1-y/256)*58+3,x=64+(R()*2-1)*w,k=R();g.strokeStyle=`rgba(${26+k*34|0},${36+k*38|0},${28+k*26|0},1)`;g.lineWidth=1.6+R()*1.4;g.beginPath();g.moveTo(64,y*.92);g.lineTo(x,y+10+R()*12);g.stroke();}const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const m=new THREE.MeshStandardMaterial({map:t,alphaTest:.4,side:THREE.DoubleSide,roughness:1});return nev(m,`float ne=smoothstep(.45,.75,mn(vMun*1.1)*.7+vUvG*.4);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.5,.54,.6),ne*.55);`);})();
  const luzm=(c,f)=>{const m=new THREE.MeshBasicMaterial({color:c});m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uNoite:U.noite,uNev:U.nev,uDens:U.dens});s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vMun;').replace('#include <begin_vertex>','#include <begin_vertex>\nvec4 wq=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nwq=instanceMatrix*wq;\n#endif\nvMun=(modelMatrix*wq).xyz;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vMun;uniform float uNoite,uDens;uniform vec3 uNev;\n'+RUI).replace('#include <color_fragment>',f).replace('#include <fog_fragment>',NEVOA);};m.customProgramCacheKey=()=>f;return m;};
  M.jan=luzm(0xffffff,'float q=mn(floor(vMun*.31)+.5);diffuseColor.rgb=mix(vec3(.022,.026,.032),vec3(1.5,.62,.19)*(.45+.8*mn(vMun*2.2)),max(step(.45,q)*.42,uNoite*step(.18,q)));');
  M.brasa=luzm(0xffffff,'float q=mn(vMun*3.1);diffuseColor.rgb=mix(vec3(.16,.022,.004),vec3(4.2,1.35,.22),smoothstep(.34,.82,q+.2*mn(vMun*9.)));');
  M.lamp=luzm(0xffffff,'diffuseColor.rgb=vec3(3.4,1.5,.42)*(.55+.6*uNoite);');
  M.preto=luzm(0xffffff,'diffuseColor.rgb=vec3(.004,.004,.005);');
  M.agua=new THREE.MeshStandardMaterial({color:0x131a19,roughness:.12,metalness:0});M.agua.onBeforeCompile=s=>{Object.assign(s.uniforms,{uT:U.t,uNev:U.nev,uDens:U.dens});s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vMun;').replace('#include <begin_vertex>','#include <begin_vertex>\nvMun=(modelMatrix*vec4(transformed,1.)).xyz;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vMun;uniform float uT,uDens;uniform vec3 uNev;\n'+RUI).replace('#include <normal_fragment_maps>','{vec3 p=vMun*vec3(2.2,1.,2.2)+vec3(0.,uT*.5,0.);vec3 g=vec3(mn(p)-mn(p+vec3(.12,0,0)),0.,mn(p)-mn(p+vec3(0,0,.12)));normal=normalize(normal+(viewMatrix*vec4(g*2.4,0.)).xyz);float es=smoothstep(.70,.86,mn(p*2.1));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.46,.47),es*.5);}').replace('#include <fog_fragment>',NEVOA);};
  M.queda=new THREE.MeshStandardMaterial({color:0xaebac0,transparent:true,roughness:.35,side:THREE.DoubleSide,depthWrite:false});M.queda.onBeforeCompile=s=>{Object.assign(s.uniforms,{uT:U.t,uNev:U.nev,uDens:U.dens});s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vMun;varying vec2 vQ;').replace('#include <begin_vertex>','#include <begin_vertex>\nvQ=uv;vMun=(modelMatrix*vec4(transformed,1.)).xyz;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vMun;varying vec2 vQ;uniform float uT,uDens;uniform vec3 uNev;\n'+RUI).replace('#include <color_fragment>','float q=mn(vec3((vMun.x+vMun.z)*5.5,vMun.y*.55+uT*3.,1.)),w=mn(vec3((vMun.x+vMun.z)*15.,vMun.y*1.3+uT*5.,4.));diffuseColor.a=smoothstep(.28,.85,q*.62+w*.5)*.88*smoothstep(0.,.12,vQ.x)*smoothstep(1.,.88,vQ.x)+.10;diffuseColor.rgb*=.65+.5*w;').replace('#include <fog_fragment>',NEVOA);};
  M.gente=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.92});
  M.gente.onBeforeCompile=s=>{Object.assign(s.uniforms,{uNev:U.nev,uDens:U.dens});s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vMun;').replace('#include <begin_vertex>','#include <begin_vertex>\nvec4 wq=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nwq=instanceMatrix*wq;\n#endif\nvMun=wq.xyz;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vMun;uniform float uDens;uniform vec3 uNev;').replace('#include <fog_fragment>',NEVOA);};};
function nev(m,f){m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uNev:U.nev,uDens:U.dens});s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vMun;varying float vUvG;').replace('#include <begin_vertex>','#include <begin_vertex>\nvec4 wq=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nwq=instanceMatrix*wq;\n#endif\nvMun=wq.xyz;vUvG=uv.y;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vMun;varying float vUvG;uniform float uDens;uniform vec3 uNev;\n'+RUI).replace('#include <color_fragment>',f).replace('#include <fog_fragment>',NEVOA);};return m;}

/* ================= FORMAS ================= */
const deTri=(P)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(P),3));g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(P.length/3*2),2));g.computeVertexNormals();return g;};
export const G={};
/* bloco talhado: aresta quebrada e faces levemente fora de esquadro */
const bloco=(s,ch=.06)=>{let q=s;const h=()=>{q=(q*9301+49297)%233280;return q/233280-.5;};const j=[];for(let i=0;i<8;i++)j.push([h()*.05,h()*.05,h()*.05]);
  const v=(sx,sy,sz,e)=>{const k=(sx>0)*4+(sy>0)*2+(sz>0),o=j[k],a=[sx*.5+o[0],sy*.5+o[1],sz*.5+o[2]];for(let i=0;i<3;i++)if(i!==e)a[i]-=[sx,sy,sz][i]*ch;return a;};const P=[],T=(a,b,c)=>P.push(...a,...b,...c),F=(a,b,c,d)=>{T(a,b,c);T(a,c,d);};
  const S=[-1,1];for(const s1 of S){const o=(f)=>s1>0?f:f.slice().reverse();
    F(...o([v(s1,-1,1,0),v(s1,-1,-1,0),v(s1,1,-1,0),v(s1,1,1,0)]));F(...o([v(-1,s1,1,1),v(1,s1,1,1),v(1,s1,-1,1),v(-1,s1,-1,1)]));F(...o([v(-1,-1,s1,2),v(1,-1,s1,2),v(1,1,s1,2),v(-1,1,s1,2)]));}
  for(const a of S)for(const b of S){const o=(f,p)=>p>0?f:f.slice().reverse();F(...o([v(a,b,1,0),v(a,b,-1,0),v(a,b,-1,1),v(a,b,1,1)],a*b));F(...o([v(a,-1,b,2),v(a,-1,b,0),v(a,1,b,0),v(a,1,b,2)],a*b));F(...o([v(1,a,b,2),v(-1,a,b,2),v(-1,a,b,1),v(1,a,b,1)],-a*b));
    for(const c of S)T(...o([v(a,b,c,0),v(a,b,c,1),v(a,b,c,2)],a*b*c));}
  return deTri(P);};
const caixa=()=>new THREE.BoxGeometry(1,1,1);
const degrau=()=>{const P=[],n=6,y=i=>.5-.045*Math.pow(Math.sin(Math.PI*i/n),2),x=i=>i/n-.5,Q=(a,b,c,d)=>P.push(...a,...b,...c,...a,...c,...d);for(let i=0;i<n;i++){const a=x(i),b=x(i+1),p=y(i),q=y(i+1);Q([a,p,.5],[b,q,.5],[b,q,-.5],[a,p,-.5]);Q([a,-.5,.5],[b,-.5,.5],[b,q,.5],[a,p,.5]);}Q([.5,-.5,.5],[.5,-.5,-.5],[.5,.5,-.5],[.5,.5,.5]);Q([-.5,-.5,-.5],[-.5,-.5,.5],[-.5,.5,.5],[-.5,.5,-.5]);return deTri(P);};
/* quatro ardósias por peça, cada uma com largura, bico e folga próprios; deitada: comprimento em −z */
const ardosia=(s)=>{let q=s;const h=()=>{q=(q*9301+49297)%233280;return q/233280;};const P=[],n=4;let x=-.5;for(let i=0;i<n;i++){const l=1/n*(i===n-1?1:.86+.28*h()),x1=i===n-1?.5:Math.min(.5,x+l),a=x+.006,b=x1-.006,f=.5+(h()-.5)*.16,t=.022+h()*.02,c=.05*h()+.03,z0=-.62;
    const A=[a,t,f-c],B=[a+c*.8,t,f],C=[b-c*.8,t,f],D=[b,t,f-c],E=[b,0,z0],F=[a,0,z0],lo=p=>[p[0],p[1]-.05,p[2]];P.push(...F,...A,...E,...A,...D,...E,...A,...B,...D,...B,...C,...D);for(const[p,r]of[[B,C]])P.push(...lo(p),...lo(r),...r,...lo(p),...r,...p);x=x1;}return deTri(P);};
const pedrao=(s,d=1)=>{const g=new THREE.IcosahedronGeometry(.5,d),p=g.attributes.position;let q=s;const h=()=>{q=(q*9301+49297)%233280;return q/233280;},m=new Map();for(let i=0;i<p.count;i++){const k=[p.getX(i),p.getY(i),p.getZ(i)].map(z=>z.toFixed(3)).join();if(!m.has(k))m.set(k,.72+.5*h());const f=m.get(k);p.setXYZ(i,p.getX(i)*f,p.getY(i)*f*.9,p.getZ(i)*f);}const n=g.toNonIndexed?g:g;n.computeVertexNormals();return n;};
const torno=(pts,n=12)=>new THREE.LatheGeometry(pts.map(p=>new THREE.Vector2(...p)),n);
export const fazFormas=()=>{for(let i=0;i<3;i++){G['bl'+i]=bloco(77+i*131);G['ar'+i]=ardosia(31+i*77);G['pe'+i]=pedrao(13+i*59);G['pq'+i]=pedrao(19+i*47,0);}
  G.cx=caixa();G.dg=degrau();G.cil=new THREE.CylinderGeometry(.5,.5,1,14);G.cil8=new THREE.CylinderGeometry(.5,.5,1,8);
  G.barril=torno([[0,0],[.36,0],[.38,.03],[.46,.3],[.48,.5],[.46,.7],[.38,.97],[.36,1],[.33,.95],[0,.95]],14);G.aro=new THREE.TorusGeometry(.5,.035,5,18);G.cesto=torno([[0,0],[.34,0],[.44,.55],[.47,.6],[.42,.58],[.32,.1],[0,.1]],12);
  G.sino=torno([[0,1],[.12,1],[.2,.96],[.27,.8],[.31,.45],[.38,.2],[.5,.04],[.5,0],[.44,0],[.34,.18],[.26,.45],[.2,.8],[0,.88]],20);G.saco=torno([[0,0],[.36,.02],[.46,.18],[.42,.5],[.26,.74],[.1,.8],[.17,.95],[0,.93]],10);
  /* conífera: tronco e camadas de galhos caídos */
  {const P=[],UV=[],q=(o,a,l,w,cai)=>{const c=Math.cos(a),s=Math.sin(a),p=(r,t,y)=>[o[0]+c*r-s*t,o[1]+y,o[2]+s*r+c*t];const A=p(0,-w,0),B=p(0,w,0),C=p(l,w*.7,-cai),D=p(l,-w*.7,-cai);P.push(...A,...B,...C,...A,...C,...D);UV.push(0,1,1,1,1,0,0,1,1,0,0,0);};let k=0;for(let c=0;c<11;c++){const f=c/11,y=.12+f*.86,l=.22*(1-f)+.015,n=c<8?6:4;for(let i=0;i<n;i++)q([0,y,0],i/n*6.283+k*.7,l*(.85+.3*((i*7+c*3)%5)/5),l*.42,l*.55);k++;}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(P),3));g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(UV),2));const N=[];for(let i=0;i<P.length;i+=3){const n=V3(P[i],.12,P[i+2]).normalize();N.push(n.x,n.y,n.z);}g.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(N),3));G.pinho=g;}
};
/* ================= LOTES: uma malha instanciada por forma, material e quadra de 44 m ================= */
const L=new Map(),_c=new THREE.Color();
export const poe=(f,mat,m,tom=1,nv=1,mo=0)=>{if(f==='bl'||f==='ar'||f==='pe'||f==='pq')f+=R()*3|0;const e=m.elements,k=f+'|'+mat+'|'+Math.floor(e[12]/44)+'|'+Math.floor(e[14]/44);let q=L.get(k);if(!q)L.set(k,q={f,mat,A:[]});q.A.push(m,tom,nv,mo);};
export const fecha=(cena,sombra=true)=>{let n=0;for(const q of L.values()){const N=q.A.length/4,im=new THREE.InstancedMesh(G[q.f],M[q.mat],N);for(let i=0;i<N;i++){im.setMatrixAt(i,q.A[i*4]);if(!['jan','brasa','lamp','preto','galho','gente'].includes(q.mat))im.setColorAt(i,_c.setRGB(q.A[i*4+1],q.A[i*4+2],q.A[i*4+3],THREE.LinearSRGBColorSpace));}
    im.castShadow=!['jan','brasa','lamp','preto'].includes(q.mat);im.receiveShadow=true;im.computeBoundingSphere();cena.add(im);n+=N;}L.clear();return n;};
const E=new THREE.Euler(),Qt=new THREE.Quaternion(),Pp=V3(),Es=V3();
/* matriz local: posição, tamanho, giro */
export const mt=(x,y,z,sx=1,sy=sx,sz=sx,rx=0,ry=0,rz=0)=>new THREE.Matrix4().compose(Pp.set(x,y,z),Qt.setFromEuler(E.set(rx,ry,rz,'YXZ')),Es.set(sx,sy,sz));
export const em=(B,...a)=>B.clone().multiply(mt(...a));
/* viga de a até b, no espaço de B */
export const viga=(B,a,b,l,p=l,mat='mad',tom=1,nv=1,f='cx')=>{const A=V3(...a),C=V3(...b),d=C.clone().sub(A),n=d.length();if(n<.01)return;d.divideScalar(n);const up=Math.abs(d.y)>.95?V3(0,0,1):V3(0,1,0),x=up.clone().cross(d).normalize(),z=x.clone().cross(d);const m=new THREE.Matrix4().makeBasis(x.multiplyScalar(l),d.clone().multiplyScalar(n),z.multiplyScalar(p)).setPosition(A.add(C).multiplyScalar(.5));poe(f,mat,B?B.clone().multiply(m):m,tom,nv);};
/* malha solta com o canal tom/neve/molhado */
export const malha=(P,C,I,mat)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(P),3));if(C)g.setAttribute('color',new THREE.BufferAttribute(new Float32Array(C),3));g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(P.length/3*2),2));if(I)g.setIndex(I);g.computeVertexNormals();const m=new THREE.Mesh(g,M[mat]);m.castShadow=m.receiveShadow=true;return m;};
/* ================= ESCULTURA: campo de distância → malha (surface nets) ================= */
export const esculpe=(f,a,b,st)=>{const n=[0,1,2].map(i=>Math.ceil((b[i]-a[i])/st)+1),[X,Y,Z]=n,D=new Float32Array(X*Y*Z),id=(i,j,k)=>i+X*(j+Y*k);for(let k=0;k<Z;k++)for(let j=0;j<Y;j++)for(let i=0;i<X;i++)D[id(i,j,k)]=f(a[0]+i*st,a[1]+j*st,a[2]+k*st);
  const vi=new Int32Array(X*Y*Z).fill(-1),P=[],I=[],c=[0,1,2,3,4,5,6,7].map(q=>[q&1,q>>1&1,q>>2&1]);
  for(let k=0;k<Z-1;k++)for(let j=0;j<Y-1;j++)for(let i=0;i<X-1;i++){const v=c.map(q=>D[id(i+q[0],j+q[1],k+q[2])]);let s=0;for(const q of v)s+=q<0;if(s===0||s===8)continue;let x=0,y=0,z=0,m=0;for(let p=0;p<8;p++)for(const b_ of[1,2,4]){const r=p|b_;if(r===p||(v[p]<0)===(v[r]<0))continue;const t=v[p]/(v[p]-v[r]);x+=c[p][0]+(c[r][0]-c[p][0])*t;y+=c[p][1]+(c[r][1]-c[p][1])*t;z+=c[p][2]+(c[r][2]-c[p][2])*t;m++;}vi[id(i,j,k)]=P.length/3;P.push(a[0]+(i+x/m)*st,a[1]+(j+y/m)*st,a[2]+(k+z/m)*st);}
  const Q=(p,q,r,s,o)=>{if(p<0||q<0||r<0||s<0)return;o?I.push(p,q,r,p,r,s):I.push(p,r,q,p,s,r);};
  for(let k=1;k<Z-1;k++)for(let j=1;j<Y-1;j++)for(let i=1;i<X-1;i++){const o=D[id(i,j,k)]<0;if(o!==D[id(i+1,j,k)]<0)Q(vi[id(i,j-1,k-1)],vi[id(i,j,k-1)],vi[id(i,j,k)],vi[id(i,j-1,k)],o);if(o!==D[id(i,j+1,k)]<0)Q(vi[id(i-1,j,k-1)],vi[id(i-1,j,k)],vi[id(i,j,k)],vi[id(i,j,k-1)],o);if(o!==D[id(i,j,k+1)]<0)Q(vi[id(i-1,j-1,k)],vi[id(i,j-1,k)],vi[id(i,j,k)],vi[id(i-1,j,k)],o);}
  return[P,I];};
