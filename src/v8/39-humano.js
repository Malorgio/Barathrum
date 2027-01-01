/* ---------- V8.12 — HUMANO ----------
   Corpo e rosto de base anatômica (MakeHuman, CC0), reduzidos por
   ferramentas/corpo.py. Aqui a pessoa é montada: idade, sexo, peso e traços de
   rosto somam-se à forma base; o resultado dá a cabeça, as mãos, os pés e as
   medidas que vestem a roupa. Expressões e mão fechada vivem numa textura só,
   comum a todo mundo: cada corpo guarda apenas quatro números. */
{
  const {clamp,mix,ss,rnd}=V8,PI=Math.PI;
  const bin=Uint8Array.from(atob(V8_GENTE),c=>c.charCodeAt(0)).buffer,n0=new DataView(bin).getUint32(0,true),H=JSON.parse(new TextDecoder().decode(new Uint8Array(bin,4,n0))),O=4+n0,BL={};
  for(const b of H.blocos)BL[b.n]=b;
  const AR={f:Float32Array,h:Int16Array,H:Uint16Array,B:Uint8Array,b:Int8Array},cr=n=>{const b=BL[n];return new AR[b.f](bin,O+b.o,b.c);};
  const memo=new Map(),vet=n=>{let a=memo.get(n);if(!a){const b=BL[n],q=cr(n),k=b.k/32767;a=new Float32Array(b.c);for(let i=0;i<b.c;i++)a[i]=q[i]*k;memo.set(n,a);}return a;};
  const NC=H.nCab,NM=H.nMao,NP=H.nPe,base=vet('cab:HJ'),cav=cr('cav'),wPes=cr('wPes'),wTor=cr('wTor');
  const soma=(o,nome,k)=>{if(!k||!BL[nome])return;const d=vet(nome),b=BL[nome];if(b.esp){const ix=cr('i:'+nome);for(let j=0;j<ix.length;j++){const i=ix[j]*3;o[i]+=d[j*3]*k;o[i+1]+=d[j*3+1]*k;o[i+2]+=d[j*3+2]*k;}}else for(let i=0;i<o.length;i++)o[i]+=d[i]*k;};
  /* tira o pico isolado de uma linha de raios (o corte pegou o braço ou a orelha) */
  const limpa=(t,w,volta)=>{const o=new Float32Array(t);for(let r=0;r<t.length/w;r++)for(let i=0;i<w;i++){const at=j=>t[r*w+(volta?(j+w)%w:clamp(j,0,w-1))],a=[at(i-2),at(i-1),at(i+1),at(i+2)].sort((x,y)=>x-y),m=(a[1]+a[2])/2,v=t[r*w+i];if(v>m*1.22||v<m*0.80)o[r*w+i]=m;}return o;};
  const TB={};for(const k in H.med)TB[k]={lv:cr('lv:'+k),tr:limpa(limpa(cr('tr:'+k),17),17),br:limpa(limpa(cr('br:'+k),16,1),16,1),pn:limpa(limpa(cr('pn:'+k),16,1),16,1),cs:limpa(limpa(cr('cs:'+k),17),17)};
  V8.H={NC,NM,NP,NEX:H.ex.length,ex:Object.fromEntries(H.ex.map((n,i)=>[n,i])),base,cav,wPes,wTor,tracos:H.tracos,tri:n=>cr('tri'+n),dente:cr('dente'),mao:n=>cr('mao'+n),pe:n=>cr('pe'+n)};
  /* malha cheia, sem redução: triângulos, canto da foto e coordenada da foto */
  {const c=n=>({t:cr(n+'C'),u:cr(n+'Cu'),uv:cr(n+'uv')});V8.H.cheia={cab:c('tri'),mao:c('mao'),pe:c('pe')};
   const M=new Map(),ORD=['short01','short02','short03','short04','long01','bob01','braid01','ponytail01'],FIO=['eyebrow001','eyebrow009','eyelashes01'];
   V8.H.pelo=n=>{let q=M.get(n);if(!q){const i=ORD.indexOf(n),f=FIO.indexOf(n),x=i<0?f*768:i%4*768,y=i<0?1536:(i>>2)*768,h=i<0?256:768,uv=cr('p:uv:'+n),F=new Float32Array(uv.length);
      for(let k=0;k<uv.length;k+=2){F[k]=(x+2+uv[k]/65535*764)/3072;F[k+1]=(y+2+(1-uv[k+1]/65535)*(h-4))/1792;}M.set(n,q={t:cr('p:'+n),r:cr('p:r:'+n),w:cr('p:w:'+n),o:vet('p:o:'+n),uv:F});}return q;};
   const foto=n=>{const t=new THREE.Texture(),i=new Image();i.onload=()=>{t.image=i;t.needsUpdate=true;};i.src=V8_PELE[n];t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;return t;};
   V8.H.pele={h:foto('pele-homem'),m:foto('pele-mulher'),hm:new THREE.Vector3(.549,.286,.172),mm:new THREE.Vector3(.544,.306,.198)};
   /* fios: claridade em R, recorte em G; os dois vêm de fotos em cinza */
   const W=3072,A=1792,D=new Uint8Array(W*A*2).fill(110),T=V8.H.fios=new THREE.DataTexture(D,W,A,THREE.RGFormat);T.minFilter=THREE.LinearMipmapLinearFilter;T.magFilter=THREE.LinearFilter;T.generateMipmaps=true;T.anisotropy=8;T.needsUpdate=true;
   ['pelo-luz','pelo-corte'].forEach((n,q)=>{const i=new Image();i.onload=()=>{const c=document.createElement('canvas');c.width=W;c.height=A;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(i,0,0);const p=g.getImageData(0,0,W,A).data;for(let k=0;k<W*A;k++)D[k*2+q]=p[k*4];T.needsUpdate=true;};i.src=V8_PELE[n];});}

  /* ---- textura de expressões: linha e = posição, linha e+N = normal ---- */
  const WT=NC+NM,NE=H.ex.length,ht=NE*2,tx=new Float32Array(WT*ht*4);
  const nor=(P,T,o)=>{const N=o||new Float32Array(P.length);for(let i=0;i<T.length;i+=3){const a=T[i]*3,b=T[i+1]*3,c=T[i+2]*3,ux=P[b]-P[a],uy=P[b+1]-P[a+1],uz=P[b+2]-P[a+2],vx=P[c]-P[a],vy=P[c+1]-P[a+1],vz=P[c+2]-P[a+2],x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;for(const q of[a,b,c]){N[q]+=x;N[q+1]+=y;N[q+2]+=z;}}
    for(let i=0;i<N.length;i+=3){const l=Math.hypot(N[i],N[i+1],N[i+2])||1;N[i]/=l;N[i+1]/=l;N[i+2]/=l;}return N;};
  {const T=cr('triC'),N0=nor(base,T);H.ex.forEach((n,e)=>{const P=new Float32Array(base);soma(P,'e:'+n,1);const N=nor(P,T);for(let i=0;i<NC;i++)for(let a=0;a<3;a++){tx[(e*WT+i)*4+a]=P[i*3+a]-base[i*3+a];tx[((e+NE)*WT+i)*4+a]=N[i*3+a]-N0[i*3+a];}});
   const m=vet('mao:HJ'),d=vet('punho:HJ'),TM=cr('maoC'),P=new Float32Array(m);for(let i=0;i<P.length;i++)P[i]+=d[i];
   /* o polegar do molde fica esticado para a frente: dobra em duas juntas e deita sobre os dedos. A distância é medida pela pele, a partir da ponta */
   {let tip=0;for(let i=0;i<NM;i++)if(m[i*3+1]<0&&(m[tip*3+1]>=0||m[i*3]<m[tip*3]))tip=i;const D=new Float32Array(NM).fill(9);D[tip]=0;for(let muda=1,n=0;muda&&n<60;n++){muda=0;for(let t=0;t<TM.length;t+=3)for(let e=0;e<3;e++){const a=TM[t+e],b=TM[t+(e+1)%3],l=Math.hypot(m[a*3]-m[b*3],m[a*3+1]-m[b*3+1],m[a*3+2]-m[b*3+2]);if(D[a]+l<D[b]-1e-6){D[b]=D[a]+l;muda=1;}if(D[b]+l<D[a]-1e-6){D[a]=D[b]+l;muda=1;}}}
    const v=new THREE.Vector3(),q=new THREE.Quaternion(),q0=new THREE.Quaternion(),jun=(c,a,b,x0,x1)=>{const C=new THREE.Vector3(...c),Q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(...a).normalize(),new THREE.Vector3(...b).normalize());for(let i=0;i<NM;i++){const w=ss(x0,x1,D[i]);if(w<=0)continue;v.fromArray(P,i*3).sub(C).applyQuaternion(q.copy(q0).slerp(Q,w)).add(C).toArray(P,i*3);}};
    jun([-.073,-.086,.038],[-.029,-.003,-.020],[-.017,-.028,-.022],.054,.034);jun([-.044,-.072,.043],[-.029,-.014,-.005],[-.018,-.025,-.008],.096,.070);for(let i=0;i<P.length;i++)d[i]=P[i]-m[i];}
   V8.H.__mb={m,P,TM};const A=nor(m,TM),B=nor(P,TM);for(let i=0;i<NM;i++)for(let a=0;a<3;a++){tx[(NC+i)*4+a]=d[i*3+a];tx[(NE*WT+NC+i)*4+a]=B[i*3+a]-A[i*3+a];}}
  const exT=new THREE.DataTexture(tx,WT,ht,THREE.RGBAFormat,THREE.FloatType);exT.minFilter=exT.magFilter=THREE.NearestFilter;exT.generateMipmaps=false;exT.needsUpdate=true;
  V8.H.GLSL=`attribute float aId;uniform sampler2D uExT;uniform vec4 uExI,uExW;uniform vec2 uPu,uOl;uniform float uExK;
    void v8rosto(out vec3 dp,out vec3 dn){dp=vec3(0.0);dn=vec3(0.0);if(aId<0.5)return;float id=aId-1.0,sx=1.0;
      if(id>=20000.0){dp.xy=uOl*(id-20000.0)*0.01;return;}
      if(id>=${NC}.0){float g=uPu.y;if(id>=${NC+NM}.0){id-=${NM}.0;sx=-1.0;g=uPu.x;}if(g<0.01)return;dp=texelFetch(uExT,ivec2(int(id),0),0).xyz*g;dn=texelFetch(uExT,ivec2(int(id),${NE}),0).xyz*g;dp.x*=sx;dn.x*=sx;dp*=uExK;return;}
      for(int i=0;i<4;i++){float w=uExW[i];if(w>0.004){int r=int(uExI[i]+0.5);dp+=texelFetch(uExT,ivec2(int(id),r),0).xyz*w;dn+=texelFetch(uExT,ivec2(int(id),r+${NE}),0).xyz*w;}}dp*=uExK;}`;
  V8.H.uni=()=>({uExT:{value:exT},uExI:{value:new THREE.Vector4()},uExW:{value:new THREE.Vector4()},uPu:{value:new THREE.Vector2()},uOl:{value:new THREE.Vector2()},uExK:{value:1},uAnd:{value:0},uPano:{value:new THREE.Vector3()},uRo:{value:new THREE.Vector4(.027,.03,0,.5)},uCic:{value:[0,1,2].map(()=>new THREE.Vector4(9,9,9.1,9))},uCiw:{value:[0,1,2].map(()=>new THREE.Vector2())},uPele:{value:V8.H.pele.h},uPm:{value:V8.H.pele.hm},uFios:{value:V8.H.fios}});

  /* ---- regiões do rosto, lidas uma vez na forma base ---- */
  const ol=H.med.HJ.olho,reg=new Uint8Array(NC),RG=V8.H.RG={lab:1,sob:2,pal:3,bar:4,dente:5,ore:6};
  let bm=0;{let z=-9;for(let i=0;i<NC;i++){const x=base[i*3],y=base[i*3+1],q=base[i*3+2];if(Math.abs(x)<.004&&y<-.005&&y>-.045&&q>z){z=q;bm=y;}}}
  for(const i of V8.H.dente)reg[i]=RG.dente;
  V8.H.boca=bm;V8.H.reg=reg;V8.H.olho=ol;

  /* ---- montar uma pessoa ---- */
  const NAR=['nose-hump-incr','nose-base-down','nose-base-up','nose-width1-incr','nose-width1-decr','nose-width2-incr','nose-width2-decr','nose-width3-incr','nose-width3-decr','nose-volume-incr','nose-volume-decr','nose-greek-incr','nose-scale-vert-incr','nose-scale-vert-decr','nose-scale-depth-incr','nose-scale-depth-decr','nose-point-down','nose-point-up','nose-flaring-incr'];
  const FOR=['oval','round','square','triangular','invertedtriangular','diamond','rectangular'],tem=n=>!!BL['t:'+n];V8.H.tem=tem;
  V8.H.pessoa=function(sp){
    const r=rnd(Math.floor((sp.seed??.5)*99991)+77),fem=!!sp.fem,kid=!!sp.kid,g=sp.girth??1,bel=sp.belly??0,old=kid?0:ss(.22,1,sp.old??0),W={};
    const pe=(n,k)=>{if(k)W[n]=(W[n]||0)+k;};
    const gordo=kid?0:clamp((g-1)*2.6+bel*.42,0,1),magro=kid?0:clamp((1-g)*4.5+(sp.deadSkin?.5:0),0,1.15),rm=fem||kid?0:r(),mus=fem||kid?0:clamp((sp.mus??(.30+.55*rm))*(1-.45*old),0,1);
    const B=kid?(fem?'CF':'CM'):fem?'MJ':'HJ';pe(B,1);if(!kid){const V=fem?'MV':'HV';pe(V,old);pe(B,-old);if(!old||1){pe(fem?'MJg':'HJg',gordo);pe(B,-gordo);pe(fem?'MJm':'HJm',magro);pe(B,-magro);if(!fem){pe('HJf',mus);pe('HJ',-mus);}}}
    const junta=(pref,n)=>{let o=null;for(const k in W){const nm=BL[pref+k]?pref+k:pref+(fem?'MJ':kid?'CM':'HJ');const a=n?vet(nm):TB[k][pref];o=o||new Float32Array(a.length);for(let i=0;i<a.length;i++)o[i]+=a[i]*W[k];}return o;};
    const cab=junta('cab:',1),mao=junta('mao:',1),pes=junta('pe:',1),lv=junta('lv'),tr=junta('tr'),br=junta('br'),pn=junta('pn'),cs=junta('cs'),m={};
    for(const k in W)for(const q in H.med[k]){const v=H.med[k][q];if(Array.isArray(v)){m[q]=m[q]||v.map(()=>0);v.forEach((x,i)=>m[q][i]+=x*W[k]);}else m[q]=(m[q]||0)+v*W[k];}m.elbow*=1.06;m.wrist*=1.05;
    /* porte atlético: peito e costas abertos, cintura firme, ombro e braço cheios. Entra na medida, então roupa e armadura acompanham */
    {const at=kid||sp.deadSkin||sp.mus===0?0:(fem?.42*(1-old):mus)*(1-.75*gordo)*(1-.6*clamp(magro,0,1)),ht=m.hips+m.waist+m.torso,g2=(d,w)=>Math.exp(-d*d/(w*w));
     if(at>0){for(let j=0;j<lv.length;j++){const y=lv[j],pe_=g2(y-ht-m.arm[1]*.35,.135),ci=g2(y-m.hips-m.waist*.75,.105);for(let k=0;k<17;k++){const a=k/16*Math.PI,la=Math.sin(a),fr=Math.max(0,Math.cos(a)),co=Math.max(0,-Math.cos(a));tr[j*17+k]*=1+at*(pe_*(.050*la+(fem?0:.070)*fr+.040*co)-ci*(.055*la+.050*fr));}}
      for(let i=0;i<6;i++){const f=[.03,.07,.07,.10,.08,.04][i]*at*(fem?.4:1);for(let k=0;k<16;k++)br[i*16+k]*=1+f;}for(let i=6;i<9;i++)for(let k=0;k<16;k++)br[i*16+k]*=1+.055*at*(fem?.4:1);
      m.arm[0]*=1+.022*at;}}
    /* traços: cada um com o seu osso */
    const T=Object.assign({},sp.tracos),t=(n,k)=>{if(tem(n))T[n]=T[n]??k;};
    if(!sp.tracos||sp.sorteia){const s=r()*2-1,par=(a,b,k)=>{const q=(r()*2-1);t(q>0?a:b,Math.abs(q)*k);};
      const e=kid?.45:1;{const f=FOR[Math.floor(r()*7)];t(f,(.45+.5*r())*e*(f==='square'||f==='rectangular'?.55:1));}par('nose-scale-vert-incr','nose-scale-vert-decr',.5*e);par('nose-width2-incr','nose-width2-decr',.7*e);par('nose-width3-incr','nose-width3-decr',.8*e);par('nose-scale-depth-incr','nose-scale-depth-decr',.6*e);par('nose-point-down','nose-point-up',.6*e);if(!kid&&r()<.5)t('nose-hump-incr',r()*.8);if(r()<.4)t('nose-volume-incr',r()*.6*e);
      par('chin-height-incr','chin-height-decr',.5*e);par('chin-prominent-incr','chin-prominent-decr',.6*e);par('chin-width-incr','chin-width-decr',.7*e);if(!fem&&r()<.35)t('chin-cleft-incr',r()*.8);if(!fem&&!kid)t('chin-bones-incr',r()*.6);
      par('cheek-bones-incr','cheek-bones-decr',.8*e);par('cheek-volume-incr','cheek-volume-decr',.6*e);par('eye-scale-incr','eye-scale-decr',.35*e);par('eye-trans-in','eye-trans-out',.5*e);par('eye-corner1-down','eye-corner1-up',.6*e);if(!kid)t('eye-eyefold-down',r()*.6);t('eye-bag-incr',old*.8+(kid?0:r()*.2));
      par('brow-trans-down','brow-trans-up',.6*e);par('brow-angle-down','brow-angle-up',.6*e);if(!fem&&!kid)t('brow-trans-forward',r()*.5);par('mouth-scale-horiz-incr','mouth-scale-horiz-decr',.5*e);par('mouth-upperlip-volume-incr','mouth-upperlip-volume-decr',.6*e);par('mouth-lowerlip-volume-incr','mouth-lowerlip-volume-decr',.5*e);par('mouth-angles-up','mouth-angles-down',.4*e);par('ear-scale-incr','ear-scale-decr',.6*e);par('forehead-scale-vert-incr','forehead-scale-vert-decr',.5*e);
      const A=H.tracos.filter(n=>n.startsWith('asym'));for(let i=0;i<4;i++)t(A[Math.floor(r()*A.length)],(r()-.5)*1.1);}
    if(sp.gaunt&&!kid){t('head-fat-decr',Math.min(1,sp.gaunt*.6));T['cheek-inner-decr']=(T['cheek-inner-decr']||0)+sp.gaunt*.35;}
    for(const n in T)if(BL['t:'+n])soma(cab,'t:'+n,T[n]);
    soma(cab,'e:pisca',sp.kid?-.24:fem?-.30:-.36);   // olho desperto: a forma de base vem de pálpebra pesada
    return{m,cab,mao,pes,lv,tr,br,pn,cs,olho:m.olho,cas:m.cas,W};};
}
