/* Superfícies do cavaleiro: aço batido, malha, pano, couro e o escudo pintado. Tudo gerado aqui; nenhuma imagem de fora. */
import {THREE,Corpo,Obra,material,clamp,mix,ss} from '../chefes/corpo.js';
const H=Math.hypot,PI=Math.PI;
/* sorteio fixo: a mesma armadura toda vez */
const dado=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
const tex=(d,n,cor)=>{const t=new THREE.DataTexture(d,n,n,THREE.RGBAFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=8;t.colorSpace=cor?THREE.SRGBColorSpace:THREE.NoColorSpace;t.needsUpdate=true;return t;};
/* ruído que emenda nas bordas */
const ruido=(n,c,R)=>{const g=new Float32Array(c*c).map(R),o=new Float32Array(n*n),k=c/n;for(let j=0;j<n;j++){const v=j*k,j0=v|0,fv=v-j0,b=fv*fv*(3-2*fv),j1=(j0+1)%c;for(let i=0;i<n;i++){const u=i*k,i0=u|0,fu=u-i0,a=fu*fu*(3-2*fu),i1=(i0+1)%c;o[j*n+i]=mix(mix(g[j0*c+i0],g[j0*c+i1],a),mix(g[j1*c+i0],g[j1*c+i1],a),b);}}return o;};
const normais=(h,n,f)=>{const d=new Uint8Array(n*n*4);for(let j=0;j<n;j++)for(let i=0;i<n;i++){const x=(h[j*n+(i+1)%n]-h[j*n+(i+n-1)%n])*f,y=(h[((j+1)%n)*n+i]-h[((j+n-1)%n)*n+i])*f,l=H(x,y,1),k=(j*n+i)*4;d[k]=128-127*x/l;d[k+1]=128-127*y/l;d[k+2]=128+127/l;d[k+3]=255;}return d;};
/* aço: marca de martelo, risco de uso, cova de ferrugem. r=risco g=cova b=grão */
export const aco=()=>{const n=1024,R=dado(7),h=new Float32Array(n*n),ri=new Float32Array(n*n),co=new Float32Array(n*n),a=ruido(n,14,R),b=ruido(n,37,R),c=ruido(n,150,R),e=ruido(n,420,R),m=ruido(n,9,R);
  for(let i=0;i<n*n;i++)h[i]=a[i]*3.0+b[i]*1.5+c[i]*.28+e[i]*.14;
  for(let k=0;k<1500;k++){let x=R()*n,y=R()*n,g=R()<.7?(R()-.5)*.9:R()*6.3;const L=20+R()*R()*340,f=.25+R()*.75,w=R()<.08?2:1,cv=(R()-.5)*.004;for(let s=0;s<L;s++){g+=cv;x+=Math.cos(g);y+=Math.sin(g);const q=Math.sin(PI*s/L)*f;for(let u=0;u<w;u++){const i=((Math.floor(y)+u)%n+n)%n*n+(Math.floor(x)%n+n)%n;ri[i]=Math.max(ri[i],q);}}}
  /* golpes antigos: sulco fundo com rebarba */const su=new Float32Array(n*n);for(let k=0;k<34;k++){let x=R()*n,y=R()*n;const g=R()*6.3,L=60+R()*170,w=2+R()*3.5;for(let s=0;s<L;s++){x+=Math.cos(g);y+=Math.sin(g);const q=w*Math.sin(PI*s/L);for(let j=-7;j<=7;j++)for(let i=-7;i<=7;i++){const e=H(i,j)/Math.max(q,.4);if(e<1.6){const p=(((y+j|0)%n+n)%n)*n+((x+i|0)%n+n)%n,v=e<1?-(1-e*e)*3.2:.55*(1.6-e);if(Math.abs(v)>Math.abs(su[p]))su[p]=v;if(e<.8)ri[p]=Math.max(ri[p],.85);}}}}
  for(let k=0;k<9000;k++){const x=R()*n|0,y=R()*n|0;if(m[y*n+x]<.42+R()*.3)continue;const r=1+R()*R()*5;for(let j=-6;j<=6;j++)for(let i=-6;i<=6;i++){const q=1-H(i,j)/r;if(q>0){const p=((y+j+n)%n)*n+(x+i+n)%n;co[p]=Math.max(co[p],Math.min(1,q*1.8));}}}
  for(let i=0;i<n*n;i++)h[i]+=su[i]-ri[i]*.45-co[i]*.9;const d=new Uint8Array(n*n*4);for(let i=0;i<n*n;i++){d[i*4]=ri[i]*255;d[i*4+1]=co[i]*255;d[i*4+2]=(c[i]*.5+e[i]*.5)*255;d[i*4+3]=255;}return[tex(d,n,0),tex(normais(h,n,1.5),n,0)];};
/* lã grossa: trama de sarja, fio solto, bolinha */
export const sarja=()=>{const n=512,R=dado(21),h=new Float32Array(n*n),a=ruido(n,180,R),b=ruido(n,20,R),d=new Uint8Array(n*n*4);for(let j=0;j<n;j++)for(let i=0;i<n;i++){const k=j*n+i,u=i/8,v=j/8,t=Math.abs(Math.sin((u+v)*PI*.5)),f=Math.abs(Math.sin((u-v*3)*PI));h[k]=t*1.2+f*.35+a[k]*1.1+b[k]*.8;}
  for(let k=0;k<700;k++){let x=R()*n,y=R()*n,g=R()*6.3;for(let s=0;s<26;s++){g+=(R()-.5)*.6;x+=Math.cos(g);y+=Math.sin(g);h[((Math.floor(y)%n+n)%n)*n+(Math.floor(x)%n+n)%n]+=.8;}}
  for(let i=0;i<n*n;i++){const q=Math.min(255,60+h[i]*52);d.set([q,q,q,255],i*4);}return[tex(d,n,1),tex(normais(h,n,1.1),n,0)];};
/* elos rebitados, quatro em um */
export const elos=()=>{const n=512,h=new Float32Array(n*n),K=8;for(let j=0;j<n;j++)for(let i=0;i<n;i++){let q0=0;const u=i/n*K,v=j/n*K;for(let r=-1;r<=K+1;r++)for(let c=-1;c<=K+1;c++){if((r+c)&1)continue;const dx=u-c,dy=v-r,q=1-Math.abs(H(dx,dy)-.84)/.24;if(q>0){const an=Math.atan2(dy,dx),tl=.5+.5*Math.sin(an+(r&1?0:PI)),rb=Math.max(0,1-H(dx-.84,dy)/.2)*.5;q0=Math.max(q0,Math.sqrt(q)*(.5+.5*tl)+rb*q);}}h[j*n+i]=q0;}
  const d=new Uint8Array(n*n*4);for(let i=0;i<n*n;i++){const q=Math.min(255,h[i]*235);d.set([q,q,q,255],i*4);}return[tex(d,n,0),tex(normais(h,n,4.5),n,0)];};

/* escudo: campo partido, um sino de estrada quase raspado, cortes até a madeira. RGB = cor, A = quanto de tinta sobrou */
export const brasao=()=>{const W=768,Hh=1024,c=document.createElement('canvas');c.width=W;c.height=Hh;const g=c.getContext('2d',{willReadFrequently:true}),R=dado(99);g.fillStyle='#5a1a14';g.fillRect(0,0,W,Hh);g.fillStyle='#7d6434';g.fillRect(0,0,W/2,Hh);/* sino, em cor trocada */
  const sino=()=>{g.beginPath();g.moveTo(W*.5,Hh*.17);g.bezierCurveTo(W*.66,Hh*.17,W*.64,Hh*.36,W*.68,Hh*.46);g.quadraticCurveTo(W*.70,Hh*.52,W*.77,Hh*.55);g.lineTo(W*.23,Hh*.55);g.quadraticCurveTo(W*.30,Hh*.52,W*.32,Hh*.46);g.bezierCurveTo(W*.36,Hh*.36,W*.34,Hh*.17,W*.5,Hh*.17);g.closePath();g.moveTo(W*.56,Hh*.60);g.arc(W*.5,Hh*.60,W*.06,0,7);};
  for(const[x,k]of[[0,'#4a1612'],[W/2,'#83693a']]){g.save();g.beginPath();g.rect(x,0,W/2,Hh);g.clip();sino();g.fillStyle=k;g.fill();g.strokeStyle='#17110d';g.lineWidth=7;g.stroke();g.restore();}g.fillStyle='#17110d';g.fillRect(W/2-3,0,6,Hh);
  const im=g.getImageData(0,0,W,Hh),d=im.data,n=1024,R2=dado(5),a=ruido(n,11,R2),b=ruido(n,60,R2),e=ruido(n,260,R2),out=new Uint8Array(W*Hh*4),corte=new Float32Array(W*Hh);
  for(let k=0;k<46;k++){let x=R()*W,y=R()*Hh,an=-.9+R()*.5+(R()<.3?1.6:0);const L=40+R()*R()*420,w=1+R()*4.5;for(let s=0;s<L;s++){x+=Math.cos(an);y+=Math.sin(an);const q=w*Math.sin(PI*s/L);for(let j=-6;j<=6;j++)for(let i=-6;i<=6;i++){const X=x+i|0,Y=y+j|0;if(X>=0&&Y>=0&&X<W&&Y<Hh&&H(i,j)<q)corte[Y*W+X]=1;}}}
  for(let y=0;y<Hh;y++)for(let x=0;x<W;x++){const k=y*W+x,q=y*n+x,bo=Math.min(x,W-x,y,Hh-y)/90;let t=ss(.40,.56,a[q]*.42+b[q]*.36+e[q]*.26+Math.min(bo,1)*.10+(1-H(x/W-.5,(y/Hh-.42)*1.2))*.0);t*=1-corte[k];const s=.7+.5*b[q]*e[q]*2;for(let i=0;i<3;i++)out[k*4+i]=clamp(d[k*4+i]*s,0,255);out[k*4+3]=t*255;}
  const t=new THREE.DataTexture(out,W,Hh,THREE.RGBAFormat);t.flipY=false;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=8;t.colorSpace=THREE.SRGBColorSpace;t.needsUpdate=true;return t;};

/* Obra que sabe a distância até a borda da chapa: é ela que grava filete, latão e desgaste. aE = [borda, comprimento, faixa de latão, orn.] em metros */
const LONGE=[.2,0,0,0];
class Forja extends Obra{add(m,P,U,I,o={}){super.add(m,P,U,I,o);const b=this.B.get(m),E=b.E||(b.E=[]);const n0=b.n-P.length;while(E.length<n0*4)E.push(...LONGE);for(let i=0;i<P.length;i++)E.push(...(o.bd?o.bd(i):LONGE));}}
export class Armado extends Corpo{
  peca(osso,f){const o=new Forja(1);o.nv=0;o.mo=0;f(o);for(const q of o.B.values()){const b=this.cesto(q.mat),i0=b.n,n=q.n;b.E||(b.E=[]);while(b.E.length<i0*4)b.E.push(...LONGE);for(let i=0;i<n;i++){b.P.push(q.P[i*3],q.P[i*3+1],q.P[i*3+2]);b.N.push(q.N[i*3],q.N[i*3+1],q.N[i*3+2]);b.S.push(this.ids[osso],0,0,0);b.W.push(1,0,0,0);b.C.push(q.A[i*4]/127,1,0,1);}for(const e of q.E)b.E.push(e);b.n+=n;for(const i of q.I)b.I.push(i+i0);}}
  fecha(M){super.fecha(M);for(const h of this.malhas){const b=this.bin.get(h.name),E=b.E||[];while(E.length<b.n*4)E.push(...LONGE);h.geometry.setAttribute('aE',new THREE.Float32BufferAttribute(E,4));}return this;}
}

/* relevo pela tela: altura em metros vira inclinação da normal */
const BUMP=`vec3 bate(vec3 N,vec3 vp,float h){vec3 sx=dFdx(vp),sy=dFdy(vp),r1=cross(sy,N),r2=cross(N,sx);float de=dot(sx,r1);vec3 g=sign(de)*(dFdx(h)*r1+dFdy(h)*r2);vec3 q=abs(de)*N-g;float l=dot(q,q);return l>1e-24&&l<1e12?q*inversesqrt(l):N;}float gH=0.;`;
/* ponto de luz inválido ou forte demais não vaza para a imagem */
const s_fim=m=>{const f=m.onBeforeCompile;m.onBeforeCompile=s=>{f(s);s.fragmentShader=s.fragmentShader.replace('#include <dithering_fragment>','{vec3 z=gl_FragColor.rgb;float q=max(z.r,max(z.g,z.b));gl_FragColor.rgb=q>=0.&&q<1e5?z*min(1.,5./max(q,1e-3)):vec3(0.);}\n#include <dithering_fragment>');};};
export const junta=(m,cod,{fim='',uni={},topo=''}={})=>{const f=m.onBeforeCompile;m.onBeforeCompile=s=>{f(s);Object.assign(s.uniforms,uni);s.vertexShader=s.vertexShader.replace('attribute vec4 aC;','attribute vec4 aC;attribute vec4 aE;varying vec4 vE;').replace('vC=aC;','vC=aC;vE=aE;');
   s.fragmentShader=s.fragmentShader.replace('varying vec4 vC;','varying vec4 vC;varying vec4 vE;'+topo+BUMP).replace('cc*=mix(.30,1.,vC.y);diffuseColor.rgb=cc;',cod+'\ncc*=mix(.30,1.,vC.y);diffuseColor.rgb=cc;').replace('#include <aomap_fragment>','#include <aomap_fragment>').replace('#include <clearcoat_normal_fragment_begin>','normal=bate(normal,-vViewPosition,gH);{vec3 fw=fwidth(normal);roughnessFactor=max(roughnessFactor,min(.75,length(fw)*.55));}'+fim+'\n#include <clearcoat_normal_fragment_begin>');};s_fim(m);const k=m.customProgramCacheKey();m.customProgramCacheKey=()=>k+'+'+cod.length+topo.length;return m;};
export const barro=`{float ba=smoothstep(.40,.02,vB.y+(n2-.5)*.30+(n4-.5)*.16);float gr=mn(vB*160.);vec3 lm=vec3(.070,.050,.033)*(.45+.6*n4+.35*gr);cc=mix(cc,lm,ba*.88);gRu=mix(gRu,mix(.50,.95,n2),ba);gMe=mix(gMe,.0,ba);gH+=ba*(.0010*n4+.0005*gr);}`;
/* gravura da borda: dois filetes e, na faixa de latão, folha e ponto. Desenho do projeto */
const metal=`{vec3 mk=tp(tC,pt,w3),mg=tp(tC,pt*.31+.37,w3);float ri=max(mk.r,mg.r*.8),cv=max(mk.g,mg.g),ed=vE.x,al=vE.y,fx=vE.z,aa=fwidth(ed)+1e-5,per=smoothstep(.0022,.0004,aa);
   float oc=1.-vC.y,fil=0.;for(int i=0;i<2;i++){float q=(i==0?.0082:.0112)+fx;fil=max(fil,smoothstep(.0011+aa*.5,.0,abs(ed-q)));}fil*=step(ed,.05);
   float la=fx>0.?smoothstep(fx+aa,fx-aa,ed):0.;
   float orn=0.;if(la>0.){float u=al/.021,k=fract(u)-.5,v=(ed-fx*.5)/(fx*.5),o1=abs(abs(k)*2.-.55-.35*v*v)-.10,o2=length(vec2(k*2.1,v*1.1))-.24,o3=abs(abs(v)-.80)-.07;orn=smoothstep(.10,-.05,min(min(o1,o2),o3));}
   float gasto=smoothstep(.0042,.0,ed+(n4-.5)*.004)+clamp((vC.x-1.25)*1.4,0.,.8);
   float fu=smoothstep(.44,.66,n1*.30+n2*.30+n4*.20+cv*.24+oc*.55+smoothstep(.022,.004,ed)*smoothstep(.001,.005,ed)*.13-gasto*.35);float fu2=smoothstep(.62,.86,n2*.45+n4*.35+cv*.35+oc*.3);
   /* aço escurecido a óleo, gasto até o brilho onde a mão e a correia passam */
   vec3 es=vec3(.145,.147,.155),cl=vec3(.43,.425,.415);float pol=clamp(.22+.55*smoothstep(.35,.75,n1*.5+n3*.5)+gasto*.7+ri*.55-oc*.5,0.,1.);vec3 a0=mix(es,cl,pol)*(.82+.36*mk.b);float r0=mix(.52,.27,pol)+(mk.b-.5)*.16;
   vec3 lt=mix(vec3(.21,.145,.062),vec3(.40,.285,.125),clamp(pol+gasto*.5-orn*.8,0.,1.));lt=mix(lt,vec3(.060,.075,.050),smoothstep(.55,.8,n2*.6+n4*.4)*.6);a0=mix(a0,lt,la);r0=mix(r0,.40+orn*.3,la);
   vec3 fe=mix(vec3(.105,.048,.022),vec3(.20,.098,.040),mk.b*.6+n4*.5)*(.55+.7*mk.b);fu*=1.-la*.75;a0=mix(a0,fe,fu*.88);r0=mix(r0,.90,fu);gMe=mix(1.,.08,fu);a0=mix(a0,fe*.55,fu2*(1.-la)*.7);gMe*=1.-fu2*.6;
   float suj=clamp(fil*.85+orn*la*.75+smoothstep(.5,.95,oc)*.6,0.,1.);a0=mix(a0,vec3(.014,.012,.010),suj);r0=mix(r0,.85,suj);gMe*=1.-suj*.7;cc=a0;gRu=r0;gH+=-(fil*.0006+orn*la*.00055)*per-cv*fu*.00025;}`;
export const materias=(TX,{inv,escudo})=>{const[aC,aN]=aco(),[sC,sN]=sarja(),[eC,eN]=elos(),t=(a,b='c')=>TX[a+'-'+b],mt=(n,a,o)=>material('cav2-'+n,{c:t(a),n:t(a,'n'),...o});
  const pa=(n,cod=metal,o={})=>junta(material('cav2-'+n,{c:aC,n:aN,e:.21,ganho:1,sat:1,rel:.55,metal:1,env:1,...o}),cod+barro);
  const pano=(n,tinta,ganho,cod='',o={})=>junta(material('cav2-'+n,{c:sC,n:sN,e:.085,ganho,sat:0,tinta,rel:.8,modo:'pano',sujo:0,...o}),cod+barro);
  /* acolchoado: canais costurados e ponto fundo */
  const colcha=`{vec2 q=vec2(atan(vB.x,vB.z)*.16,vB.y);if(abs(vB.x)>.19&&vB.y>.9)q=vec2((abs(vB.x)-vB.y)*.7071,(abs(vB.x)+vB.y)*.7071+vB.z);vec2 u=vec2(q.x/.026,q.y/.055);float a=abs(fract(u.x)-.5)*2.,ct=smoothstep(.80,1.,a),pt2=smoothstep(.16,.0,abs(fract(u.y*5.)-.5))*smoothstep(.93,1.,a);cc*=mix(1.12,.40,ct);cc*=1.-.5*pt2;gH+=.0035*sqrt(max(0.,1.-a*a))-.0008*pt2;float gs=smoothstep(.55,.8,n2*.6+n4*.4);cc=mix(cc,cc*vec3(.55,.50,.46),gs*.8);cc=mix(cc,vec3(.09,.045,.025)*(.5+n4),smoothstep(.60,.85,n1*.6+n4*.4)*.5);}`;
  return{placa:pa('placa'),
    fio:pa('fio',`{vec3 mk=tp(tC,pt,w3);float ri=mn(vB*vec3(700.,700.,24.));cc=mix(vec3(.30,.305,.315),vec3(.58,.58,.57),smoothstep(.35,.8,ri)*.5+mk.r*.5)*vC.x;gRu=mix(.20,.40,mk.b);float fu=smoothstep(.60,.80,n2*.5+n4*.35+mk.g*.3);cc=mix(cc,vec3(.13,.07,.04),fu*.8);gRu=mix(gRu,.85,fu);gMe=1.-fu*.8;}`,{rel:.18}),
    latao:pa('latao',`{vec3 mk=tp(tC,pt,w3);float ve=smoothstep(.42,.75,n2*.5+n4*.5);cc=mix(vec3(.42,.30,.125),vec3(.075,.085,.055),ve*.8)*(.7+.6*mk.b);cc=mix(cc,vec3(.62,.46,.22),mk.r*.5);gRu=mix(.32,.75,ve);gMe=mix(1.,.4,ve);}`,{rel:.35}),
    anel:junta(material('cav2-anel',{c:eC,n:eN,e:.062,ganho:1,sat:0,rel:1.7,metal:1,env:1}),`{float fu=smoothstep(.44,.68,n1*.45+n2*.35+n4*.25),ho=smoothstep(.05,.40,lu);cc=mix(vec3(.010,.009,.008),mix(vec3(.30,.30,.305),vec3(.15,.075,.036),fu*.85)*(.6+.6*lu),ho);gRu=mix(.95,mix(.32,.78,fu),ho);gMe=ho*(1.-fu*.65);}`+barro),
    la:pano('la',[1.0,.62,.36],.30,colcha),gola:pano('gola',[.62,.50,.44],.34,`{float gs=smoothstep(.45,.75,n2*.6+n4*.4);cc*=mix(1.15,.55,gs);}`),pano:pano('pano',[.7,.6,.5],.18),
    couro:junta(mt('couro','couro',{e:.22,ganho:.70,sat:.75,rel:1.1,modo:'couro'}),`{float g=smoothstep(.0035,.0,vE.x);cc=mix(cc,cc*1.9+.02,g*.6);float co=smoothstep(.0011,.0004,abs(vE.x-.0045))*step(.45,fract(vE.y/.006));cc=mix(cc,vec3(.22,.17,.10),co*.8);gH-=co*.0003;}`+barro),
    corda:mt('corda','canhamo',{e:.10,ganho:.6,sat:.6,rel:1.2,modo:'pano',sujo:0}),pele:mt('pele','couro',{e:.5,ganho:4.0,sat:.3,tinta:[1.08,.90,.78],rel:.3}),barba:mt('barba','feltro',{e:.12,ganho:.10,sat:.3,rel:1.4,modo:'pano',sujo:0}),
    madeira:mt('madeira','tabua',{e:.6,ganho:.55,sat:.6,rel:1.2}),
    tinta:junta(mt('tinta','tabua',{e:.42,ganho:.95,sat:.75,rel:1.3}),`{vec3 L=(uInv*vec4(vB,1.)).xyz;vec2 q=vec2(L.x/.56+.5,(.29-L.y)/.80);vec4 b=texture2D(tBr,q);float fe=mn(vB*vec3(40.,40.,8.)),ta=clamp(b.a*(.55+.7*fe)*1.25,0.,1.);vec3 md=cc*vec3(.58,.50,.42);cc=mix(md,b.rgb*(.55+.5*lu+.3*n4)*.62,ta);gRu=mix(.88,.50+.3*n4,ta);float tj=smoothstep(.65,.9,n2*.6+n4*.4);cc=mix(cc,cc*.35,tj*.7);gH+=ta*.0006;}`,{uni:{uInv:{value:inv},tBr:{value:escudo}},topo:'uniform mat4 uInv;uniform sampler2D tBr;'}),
    breu:new THREE.MeshBasicMaterial({color:0x020202}),sarja:[sC,sN]};};
