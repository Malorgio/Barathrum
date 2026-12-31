/* ---------- V8.84f — A COSTA E O MAR ----------
   A conta da ilha está em 16j. Aqui, o que se vê e se ouve dela: a malha de longe do litoral,
   a folha do mar que anda com quem olha, seixo e rochedo na orla, a corrente que devolve a
   1 km da costa e as gravações do mar. Longe da costa nada disto é desenhado. */
{
  const {mix,ss,clamp,fbm,noise,rnd}=V8,I=V8.ilha,MAR=I.MAR,hyp=Math.hypot,V=(x,y,z)=>new THREE.Vector3(x,y,z),C=h=>new THREE.Color(h);
  const raiz=new THREE.Group();raiz.name='v8costa';raiz.userData.keep=true;scene.add(raiz);
  /* ================= DE LONGE: o que nenhuma das cinco estradas desenhava ================= */
  /* em quadros de 448 m, feitos conforme se chega: a ilha inteira de uma vez pesaria no carregar e na placa */
  {const st=28,NQ=16,TL=st*NQ,ret=(x,z,a,b,c,d)=>x>a&&x<b&&z>c&&z<d;
   const dono=(x,z)=>ret(x,z,-3200,40,-2950,-118)&&!V8.oeste.noW(x,z)||ret(x,z,-300,2940,-2750,82)||ret(x,z,-4300,-1060,-480,144)&&V8.oeste.noW(x,z)||ret(x,z,100,3508,-300,3108)&&V8.sudeste.noU(x,z)&&!(x<=1087&&z>=215)||ret(x,z,-1505,1087,215,3095);
   const LG=V8.longeCosta=new THREE.Group();LG.userData.keep=true;raiz.add(LG);const QL=new Map(),mat=V8.serraMat(1);mat.side=THREE.FrontSide;let fila=[],ger=null,ox=1e9,oz=1e9;
   /* em volta do fiorde de Hrafnvik a malha é quatro vezes mais fina: a de 28 m deixava buraco e pedra solta no paredão */const NQ0=NQ,st0=st;function* faz(a,b){const X=a*TL,Z=b*TL,fi=(X<2360&&X+TL>920&&Z<-2380&&Z+TL>-3820||X<650&&X+TL>370&&Z<3340&&Z+TL>2800/* o Canal do Sal */||V8.MORV&&X<6700&&X+TL>5380&&Z<160&&Z+TL>-560||V8.frio&&V8.frio.quadro(X,Z,TL)/* a Serra da Geada Velha: vale e passo se leem de longe */||V8.alagado&&V8.alagado.quadro(X,Z,TL)/* charco e mata afogada: canal e ilha também */),NQ=fi?NQ0*4:NQ0,st=fi?st0/4:st0,W=NQ+3,H=new Float32Array(W*W);
     for(let j=0;j<W;j++){for(let i=0;i<W;i++)H[j*W+i]=I.chaoDe(X+(i-1)*st,Z+(j-1)*st,st,1);if(j%3===2)yield;}
     const g=new V8Geo();g.x.aNeve={a:[],n:1};const meu=[];
     for(let j=0;j<=NQ;j++){for(let i=0;i<=NQ;i++){const x=X+i*st,z=Z+j*st,k=(j+1)*W+i+1,h=H[k],s=I.costa(x,z),nx=(H[k-1]-H[k+1])/(2*st),nz=(H[k-W]-H[k+W])/(2*st),l=hyp(nx,1,nz),gg=hyp(nx,nz),rr=.72+fbm(x*.02,z*.02,3)*.5;
       const pe=ss(.42,.85,gg),nor=I.cordK(x,z),alto=nor>0?0:ss(150,250,h+(noise(x*.03,z*.03)-.5)*80),or=s<420?Math.min(1,I.cinza(x,z)):0,ma=I.bosque(x,z)*(1-pe),tw=I.tn(x,z),seco=tw*I.secoK(x,z),cl=1+tw*.85*(1-ma)*(1-pe);
       let c=[mix(mix(.090*mix(1,1.12,seco),.040,ma),.108,pe)*rr*cl,mix(mix(.092*mix(1,.74,seco),.050,ma),.110,pe)*rr*cl,mix(mix(.054,.034,ma),.114,pe)*rr*cl];c=c.map((v,q)=>mix(v,[.120,.117,.110][q]*rr,or));c=c.map((v,q)=>mix(v,[.62,.66,.72][q],alto));
       g.x.aNeve.a.push(nor>0?1:0);g.v(x,h-1.5-Math.min(gg,4)*5,z,nx/l,1/l,nz/l,0,0,c);/* 31/12: no paredão 1,5 m para baixo é só um palmo atrás da face: a malha de longe, de foto deitada, furava a de perto em listras. Quanto mais a pique, mais funda */meu.push([I.longeMeu(x,z,40)||!dono(x,z),s,x,z]);}if(j%3===2)yield;}
     let n=0;const feito=new Uint8Array(NQ*NQ);for(let j=0;j<NQ;j++)for(let i=0;i<NQ;i++){const p=j*(NQ+1)+i,q=[p,p+NQ+1,p+NQ+2,p+1],m=meu[p];if(hyp(m[2],m[3])<1090||!q.some(k=>meu[k][0]))continue;
       if(q.every(k=>meu[k][1]<-200)&&!I.ILH.some(o=>hyp(o.x-m[2],o.z-m[3])<o.r+90))continue;g.q(...q);n++;feito[j*NQ+i]=1;}
     /* 31/12: saia na borda do quadro. Quadro fino (7 m) ao lado de um de 28 m não fecha a emenda: abria uma fresta clara, em linha reta, na divisa de 448 m */
     if(n){const SA=30,cp={},bx=k=>{if(cp[k]!=null)return cp[k];g.x.aNeve.a.push(g.x.aNeve.a[k]);return cp[k]=g.v(g.p[k*3],g.p[k*3+1]-SA,g.p[k*3+2],g.n[k*3],g.n[k*3+1],g.n[k*3+2],0,0,[g.c[k*3],g.c[k*3+1],g.c[k*3+2]]);},V_=(i,j)=>j*(NQ+1)+i;
       const saia=(a,b)=>{const c=bx(b),d=bx(a);g.q(a,b,c,d);g.q(d,c,b,a);};
       for(let i=0;i<NQ;i++){if(feito[i])saia(V_(i,0),V_(i+1,0));if(feito[(NQ-1)*NQ+i])saia(V_(i,NQ),V_(i+1,NQ));if(feito[i*NQ])saia(V_(0,i),V_(0,i+1));if(feito[i*NQ+NQ-1])saia(V_(NQ,i),V_(NQ,i+1));}}
     if(!n)return null;const m=new THREE.Mesh(g.build(),mat);m.userData.keep=true;m.userData.tag='serra';m.geometry.computeBoundingSphere();return m;}
   const plano=(x,z)=>{ox=x;oz=z;const R=2060+TL*.7;for(const[k,q]of QL)if(hyp(q.x-x,q.z-z)>R+500){if(q.m){LG.remove(q.m);q.m.geometry.dispose();}QL.delete(k);}
     fila=[];for(let b=Math.floor((z-R)/TL);b<=Math.floor((z+R)/TL);b++)for(let a=Math.floor((x-R)/TL);a<=Math.floor((x+R)/TL);a++){const cx=(a+.5)*TL,cz=(b+.5)*TL,d=hyp(cx-x,cz-z),k=a+','+b;if(d>R||QL.has(k)||I.costa(cx,cz)<-560&&!I.ILH.some(o=>hyp(o.x-cx,o.z-cz)<o.r+420))continue;fila.push([d,a,b,k,cx,cz]);}fila.sort((p,q)=>p[0]-q[0]);};
   /* ms = quanto pode gastar neste quadro */
   V8.faltaLonge=()=>fila.length+(ger?1:0);
   V8.andaLonge=(x,z,ms)=>{mat.color.setScalar(1-.62*ss(.35,.85,dayCycle.darkness||0));/* de noite o morro de longe não brilha mais que o chão */if(hyp(x-ox,z-oz)>160)plano(x,z);/* quem chega de repente: o que está a menos de 800 m não espera */if(fila[0]&&fila[0][0]<800)ms=Math.max(ms,12);const t=performance.now();while(performance.now()-t<ms){if(!ger){const f=fila.shift();if(!f)return true;const q={x:f[4],z:f[5],m:null};QL.set(f[3],q);ger={g:faz(f[1],f[2]),q,k:f[3]};}
       const r=ger.g.next();if(r.done){if(r.value&&QL.get(ger.k)===ger.q){ger.q.m=r.value;LG.add(r.value);}ger=null;}}return false;};}
  /* ================= A ONDA: a mesma conta no shader e aqui, para o corpo boiar nela ================= */
  /* [dirx, dirz, comprimento, altura] do mar aberto; a da praia corre para a terra */
  const ON=[[.80,.60,47,.34],[-.35,.94,29,.20],[.98,-.20,17,.10],[.20,-.98,9.5,.05]].map(([a,b,l,h])=>{const k=2*Math.PI/l;return[a*k,b*k,Math.sqrt(9.8*k)*.72,h];});
  const KP=2*Math.PI/17,WP=.95;let forca=.7;
  const crista=s=>2*Math.pow((s+1)*.5,1.6)-.87;
  const onda=(x,z)=>{const s=I.costa(x,z),f=Math.max(0,I.fundura(x,z)),T=V8.uTime.value;let h=0;for(const o of ON)h+=o[3]*crista(Math.sin(o[0]*x+o[1]*z-o[2]*T));
    h*=ss(.4,5,f)*(.75+.6*ss(-60,-500,s));h+=.30*crista(Math.sin(KP*s-WP*T))*ss(.15,1.1,f)*ss(-95,-20,s);return MAR+h*forca;};
  V8.nadoY=(x,z,nv)=>{if(!I.noMar(x,z)){if(I.noLago(x,z)<=0)return null;return Math.max(groundH(x,z),(V8.lagoSul?V8.lagoSul.position.y:MAR)-1.62+nv*.86);}const g=groundH(x,z);return Math.max(g,onda(x,z)-1.62+nv*.86/* inclinado para nadar, a cabeça continua fora da onda */);};
  I.onda=onda;
  /* ================= A FOLHA DO MAR ================= */
  /* s da costa numa textura de 20 m por ponto: diz ao shader onde quebra a onda e quanto há de fundo */
  const NT=512,LT=17920,sd=new Uint16Array(NT*NT*2);
  for(let j=0;j<NT;j++)for(let i=0;i<NT;i++){const x=((i+.5)/NT-.5)*LT,z=((j+.5)/NT-.5)*LT,k=(j*NT+i)*2;sd[k]=THREE.DataUtils.toHalfFloat(clamp(I.costa(x,z),-1700,1200));sd[k+1]=THREE.DataUtils.toHalfFloat(I.sulK(x,z));}
  const sT=new THREE.DataTexture(sd,NT,NT,THREE.RGFormat,THREE.HalfFloatType);sT.minFilter=sT.magFilter=THREE.LinearFilter;sT.needsUpdate=true;
  const gU=V8.grassU,U={t:V8.uTime,wn:{value:V8.waterN},nz:{value:V8.noiseTex},sT:{value:sT},hT:gU.hT,gJ:gU.gJ,hor:V8.aerial.hor,ak:V8.aerial.k,ceu:{value:C(0)},luz:{value:C(0)},sol:{value:V(0,1,0)},solC:{value:C(0)},fr:{value:.7},ct:{value:new THREE.Vector2()},nev:{value:C(0)},dens:{value:.004}};
  {const NA=112,R=[0];for(let r=1.1,q=1.1;r<1860;){R.push(r);q*=1.072;r+=q;}R.push(1880);const P=[],X=[];for(const r of R)for(let i=0;i<=NA;i++){const a=i/NA*6.283185;P.push(Math.cos(a)*r,0,Math.sin(a)*r);}
   for(let j=0;j<R.length-1;j++)for(let i=0;i<NA;i++){const a=j*(NA+1)+i;X.push(a,a+1,a+NA+2,a,a+NA+2,a+NA+1);}
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(X);
   const f=v=>{const s=String(+v.toFixed(5));return /[.e]/.test(s)?s:s+'.';};
   const comum=`uniform float t,fr;uniform sampler2D sT;
     vec2 costa(vec2 p){return texture2D(sT,p/${f(LT)}+.5).rg;}
     float fundo(vec2 q){float u=max(0.,-q.x);return mix(36.,30.,q.y)*(1.-exp(-u/mix(150.,330.,q.y)))-max(0.,q.x)*.08;}
     float cr(float s){return 2.*pow((s+1.)*.5,1.6)-.87;}`;
   const m=new THREE.ShaderMaterial({uniforms:U,transparent:true,side:THREE.DoubleSide,vertexShader:comum+`uniform vec2 ct;varying vec3 w;varying float vC;
     void main(){w=position+vec3(ct.x,${f(MAR)},ct.y);vec2 q=costa(w.xz);float d=fundo(q),h=0.;
      ${ON.map(o=>`h+=${f(o[3])}*cr(sin(${f(o[0])}*w.x+${f(o[1])}*w.z-${f(o[2])}*t));`).join('')}
      vC=h;h*=smoothstep(.4,5.,d)*(.75+.6*smoothstep(-60.,-500.,q.x));h+=.30*cr(sin(${f(KP)}*q.x-${f(WP)}*t))*smoothstep(.15,1.1,d)*smoothstep(-95.,-20.,q.x);
      w.y+=h*fr*smoothstep(900.,300.,length(position.xz));gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,
    fragmentShader:comum+`/* a placa interpola textura em degraus de 1/256: a 35 m por ponto, a espuma saía em faixas. Aqui a conta é feita inteira */
     vec4 liso(sampler2D s,vec2 u){vec2 n=vec2(textureSize(s,0)),q=u*n-.5,i=floor(q),k=q-i;ivec2 a=ivec2(i),m=ivec2(n)-1;return mix(mix(texelFetch(s,clamp(a,ivec2(0),m),0),texelFetch(s,clamp(a+ivec2(1,0),ivec2(0),m),0),k.x),mix(texelFetch(s,clamp(a+ivec2(0,1),ivec2(0),m),0),texelFetch(s,clamp(a+ivec2(1,1),ivec2(0),m),0),k.x),k.y);}
     uniform sampler2D wn,nz,hT;uniform vec4 gJ;uniform vec3 hor,ceu,luz,sol,solC,nev;uniform float ak,dens;varying vec3 w;varying float vC;
     void main(){vec2 u=w.xz,q=liso(sT,u/${f(LT)}+.5).rg;if(q.x>70.)discard;vec3 E=w-cameraPosition;float d=length(E);E/=d;
      float f=fundo(q);vec2 hu=(u-gJ.xy)/gJ.z+.5;vec2 hb=min(hu,1.-hu);float kh=smoothstep(0.,.08,min(hb.x,hb.y));if(kh>0.&&gJ.z<400.)f=mix(f,${f(MAR)}-liso(hT,hu).r,kh);
      f+=w.y-(${f(MAR)});if(f<-.05&&kh>.9)discard;
      float n1=texture2D(nz,u*.013+t*.0012).r,n2=texture2D(nz,u*.071-t*.004).r,n3=texture2D(nz,u*.29+t*.011).r;
      /* a inclinação da onda, a mesma conta do vértice, e o miúdo por cima */
      vec2 a=vec2(0.),uw=u+(vec2(n1,texture2D(nz,u*.017+.37).r)-.5)*26.;${ON.map(o=>`a+=vec2(${f(o[0])},${f(o[1])})*${f(o[3]*1.5)}*cos(${f(o[0])}*uw.x+${f(o[1])}*uw.y-${f(o[2])}*t);`).join('')}
      a*=fr*smoothstep(.4,5.,f)*(.35+1.1*n1);
      float pt=1./(1.+d*.010);mat2 M1=mat2(.829,.559,-.559,.829),M2=mat2(.375,-.927,.927,.375),M3=mat2(-.616,.788,-.788,-.616);
      vec2 uq=u+(vec2(n1,texture2D(nz,u*.021+.6).r)-.5)*5.;
      vec2 u1=M1*uq*.21+vec2(-t*.021,t*.017),u2=M3*u*.074+vec2(t*.009,t*.006);float g1=texture2D(nz,u1).r,g2=texture2D(nz,u2).r;
      /* o miúdo da água vem da inclinação do ruído, e não de uma onda repetida: sem quadriculado */
      vec2 b3=vec2(texture2D(nz,u1+vec2(.006,0.)).r-g1,texture2D(nz,u1+vec2(0.,.006)).r-g1)*M1*7.;
      vec2 b=vec2(texture2D(nz,u2+vec2(.006,0.)).r-g2,texture2D(nz,u2+vec2(0.,.006)).r-g2)*M3*8.;
      vec2 b2=(texture2D(wn,M3*u*.0091+vec2(t*.0016,-t*.0011)).xy-.5)*M3;
      vec2 sl=-a*pt+b*(.20+.16*fr)*pt+b3*.26*pt*pt+b2*.12;vec3 n=normalize(vec3(sl.x,1.,sl.y));
      /* o mar é áspero: visto de longe a média das ondas reflete menos do que um espelho */
      float sg=.10+.10*fr;vec3 r=reflect(E,n);r.y=abs(r.y)+.10;r=normalize(r);float F=.02+.98*pow(1.-max(dot(-E,n),0.),5.*exp(-2.69*sg))/(1.+22.7*pow(sg,1.5));F=min(F,.62);
      vec3 cr_=mix(hor,ceu,smoothstep(0.,.45,r.y));
      /* corpo da água: verde de fundo de seixo no raso, chumbo no fundo */
      vec3 raso=vec3(.105,.150,.128),fundoC=vec3(.018,.036,.042);vec3 co=mix(raso,fundoC,1.-exp(-max(f,0.)*.42))*luz;
      co+=vec3(.03,.075,.062)*luz*smoothstep(.15,.6,vC)*max(0.,1.-abs(E.y)*2.)*smoothstep(1.,6.,f);
      ${V8.MORV?`/* o Braço de Anathelion: água de ardósia com ferro em suspensão, barrenta no raso; clareia para o mar comum lá fora */{float mv=1.-smoothstep(760.,1180.,length(u-vec2(5930.,-230.)));if(mv>0.){vec3 cm=mix(vec3(.185,.132,.078),vec3(.026,.050,.042),1.-exp(-max(f,0.)*.30))*(.86+.28*n1)*luz+vec3(.050,.074,.050)*luz*smoothstep(.15,.6,vC)*max(0.,1.-abs(E.y)*2.)*smoothstep(1.,6.,f);co=mix(co,cm,mv);cr_=mix(cr_,mix(vec3(dot(cr_,vec3(.3,.5,.2))),cr_,.62)*vec3(.90,.95,.84),mv);}}`:''}
      vec3 c=mix(co,cr_,F);
      c+=solC*(pow(max(dot(r,sol),0.),220.)*2.2+pow(max(dot(r,sol),0.),24.)*.10);
      /* espuma: a língua que sobe o seixo, a crista que quebra, carneiros com vento */
      float fd=smoothstep(260.,40.,d),n4=texture2D(nz,u*.93-t*.017).r,ph=sin(${f(KP)}*q.x-${f(WP)}*t+(n1-.5)*2.2),ren=n2*.30+n3*.38+n4*.32,fio=smoothstep(.10,.0,abs(n3-.5))*.6+smoothstep(.08,.0,abs(n4-.5))*.5;
      /* a língua é renda: cheia na ponta, em fios para trás, com vãos onde a onda ainda não chegou. Em barranca a água só lambe */
      float lg=smoothstep(.30,.62,texture2D(nz,u*.031+vec2(t*.006,0.)).r+.16*ph),n5=texture2D(nz,u*2.3+t*.03).r,fr_=max(0.,f+(ren-.5)*.55-.10*ph);
      float e1=(smoothstep(.20,.0,fr_)*(.30+.55*smoothstep(.34,.60,n5*.5+n4*.5))+smoothstep(.95,.10,fr_)*fio*.75)*(.25+.75*lg)*smoothstep(-.03,.05,f);
      float e2=(smoothstep(.72,.98,ph+(n2-.5)*.5)+smoothstep(-.4,.8,ph)*fio*.55)*smoothstep(2.6,1.2,f)*smoothstep(.1,.5,f)*mix(.55,smoothstep(.38,.58,ren),fd);
      float e3=smoothstep(.40,.62,vC*fr+(n1-.5)*.25)*smoothstep(.54,.62,ren)*smoothstep(3.,8.,f)*smoothstep(420.,90.,d)*fr;
      float e=clamp(max(max(e1,e2*.8),e3*.7),0.,.86);
      c=mix(c,vec3(.66,.69,.68)*luz,e);
      float al=max(max(mix(.30,.99,smoothstep(0.,2.6,f)),F),e)*smoothstep(-.05,.10,f);
      float af=1.-exp(-max(d-90.,0.)*ak*.62);af=max(af,smoothstep(1250.,1840.,d));c=mix(c,hor,af);
      gl_FragColor=vec4(c,max(al,af));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      gl_FragColor.rgb=mix(gl_FragColor.rgb,nev,(1.-exp(-dens*dens*d*d))*.45*(1.-af));
     }`});
   const o=V8.mar=new THREE.Mesh(g,m);o.frustumCulled=false;o.renderOrder=1;o.userData.keep=true;o.userData.tag='agua';o.visible=false;raiz.add(o);}
  /* ================= SEIXO E ROCHEDO, em quadros de 96 m em volta de quem anda ================= */
  const TQ=96,QU=new Map(),SOL=V8.solidosOrla=new Map(),Q=new THREE.Quaternion(),EU=new THREE.Euler();
  const seixoG=[0,1].map(q=>{const g=new THREE.IcosahedronGeometry(1,3),p=g.attributes.position;for(let i=0;i<p.count;i++)p.setXYZ(i,p.getX(i)*(q?1.25:1),p.getY(i)*(q?.42:.55),p.getZ(i)*(q?.8:.95));const c=[];for(let i=0;i<p.count;i++){/* pedra rolada: torta, pintada e escura embaixo */const X=p.getX(i),Y=p.getY(i),Z=p.getZ(i),b=.90+.24*V8.fbm(X*1.3+q*7,Y*1.7+Z*1.4,2);p.setXYZ(i,X*b,Y*b,Z*b);const k=(.55+.75*V8.fbm(X*4+q*5,Z*4+Y*5,3))*(Y<-.12?.6:1);c.push(k,k*.98,k*.94);}g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));{const n=g.attributes.normal,ax=q?1.25:1,ay=q?.42:.55,az=q?.8:.95,v=V(0,0,0);for(let i=0;i<p.count;i++){v.set(p.getX(i)/ax/ax,p.getY(i)/ay/ay,p.getZ(i)/az/az).normalize();n.setXYZ(i,v.x,v.y,v.z);}}return g;});
  const seixoM=new THREE.MeshStandardMaterial({color:0xb0aaa0,roughness:.82,metalness:0,vertexColors:true});seixoM.userData.v8a=true;V8.graoPerto(seixoM);
  const inst=(geo,mat,L,sombra,cor)=>{const m=new THREE.InstancedMesh(geo,mat,L.length);const c=C(0);L.forEach((q,i)=>{m.setMatrixAt(i,q[0]);if(cor)m.setColorAt(i,c.setRGB(...q[1]));});m.castShadow=sombra;m.receiveShadow=true;m.userData.keep=true;m.userData.tag='rocha';m.computeBoundingSphere();raiz.add(m);return m;};
  const mt=(x,y,z,s,sy,r)=>new THREE.Matrix4().compose(V(x,y,z),Q.setFromEuler(EU.set((r()-.5)*.5,r()*6.28,(r()-.5)*.5)).clone(),V(s,s*sy,s));
  const perto_=(a,b)=>{const cx=(a+.5)*TQ,cz=(b+.5)*TQ,s=I.costa(cx,cz);return s<170&&s>-130||I.ILH.some(q=>hyp(q.x-cx,q.z-cz)<q.r+90);};
  const fazPedra=(a,b)=>{const r=rnd((a+90)*733+(b+90)*131+5),L=[],ob=[],x0=a*TQ,z0=b*TQ,ks=I.sulK(x0+TQ/2,z0+TQ/2);
    for(let i=0;i<mix(64,20,ks);i++){const x=x0+r()*TQ,z=z0+r()*TQ,s=I.costa(x,z),W=I.larg(ks),q=r();if(s<-34||s>W+34||I.trilha(x,z)[0]<6||I.cidade&&I.cidade(x,z))continue;
      /* rochedo se junta: grupos de pedra, com vão para passar entre eles */if(noise(x*.045+3,z*.045)<mix(.50,.66,ks)||V8.morviel&&V8.morviel.semPedra(x,z))continue;
      const k=.45+q*q*q*mix(3.4,1.5,ks),y=groundH(x,z);{const t=.85+r()*.35;L.push([mt(x,y-.22*k,z,k,.7+r()*.4,r),[1.35*t,1.52*t,1.72*t]]);}if(k>.65)ob.push({x,z,r:k*.84});}
    return{m:L.length?inst(V8.boulder,V8.rochaM,L,true,true):null,ob};};
  const fazSeixo=(a,b)=>{const r=rnd((a+90)*419+(b+90)*83+9),L=[[],[]],x0=a*TQ,z0=b*TQ,ks=I.sulK(x0+TQ/2,z0+TQ/2),n=mix(420,1050,ks);
    for(let i=0;i<n;i++){const x=x0+r()*TQ,z=z0+r()*TQ,s=I.costa(x,z),W=I.larg(ks);if(s<-7||s>W+4||V8.morviel&&V8.morviel.semPedra(x,z))continue;if(noise(x*.13,z*.13)<.32&&r()<.7)continue;
      const q=r(),k=.07+q*q*q*.30,v=.10+r()*.15,ton=r(),mo=ss(3,-1,s)*.45;/* cinza, ardósia, ocre e uns brancos de quartzo */
      const c=ton>.95?[.46,.45,.42]:ton>.72?[v*1.18,v*.98,v*.80]:ton>.4?[v*.88,v*.95,v*1.02]:[v,v*.98,v*.93];L[r()<.5?0:1].push([mt(x,groundH(x,z)+k*.18,z,k,1,r),c.map(e=>e*(1-mo))]);}
    return L.map((q,i)=>q.length?inst(seixoG[i],seixoM,q,false,true):null).filter(Boolean);};
  const tira=o=>{if(o){raiz.remove(o);o.dispose();}};
  const quadros=()=>{const p=player.pos,a0=Math.floor(p.x/TQ),b0=Math.floor(p.z/TQ);let feito=0;
    for(const[k,c]of QU){const d=Math.max(Math.abs(c.a-a0),Math.abs(c.b-b0));if(d>3){tira(c.m);(c.s||[]).forEach(tira);QU.delete(k);SOL.delete(k);}else if(d>1&&c.s){c.s.forEach(tira);c.s=null;}}
    if(I.costa(p.x,p.z)>480||I.costa(p.x,p.z)<-420&&!I.ILH.some(q=>hyp(q.x-p.x,q.z-p.z)<300))return;
    for(let n=0;n<=2&&!feito;n++)for(let j=-n;j<=n&&!feito;j++)for(let i=-n;i<=n&&!feito;i++){if(Math.max(Math.abs(i),Math.abs(j))!==n)continue;const a=a0+i,b=b0+j,k=a+','+b;let c=QU.get(k);
      if(!c){c={a,b,v:perto_(a,b)};QU.set(k,c);if(c.v){const q=fazPedra(a,b);c.m=q.m;SOL.set(k,{x0:a*TQ,x1:a*TQ+TQ,z0:b*TQ,z1:b*TQ+TQ,l:q.ob});feito=1;}}
      else if(c.v&&n<2&&!c.s){c.s=fazSeixo(a,b);feito=1;}}};
  /* ================= SONS: gravações do Freesound (CC0), cada uma no seu lugar ================= */
  const LA={praia:{},rochedo:{},maraberto:{},gaivota:{}};I.som=LA;
  const laco=(n,alvo)=>{const L=LA[n];L.alvo=alvo;if(!L.g){if(alvo<=.002||typeof audioCtx==='undefined'||!audioCtx||!realAudio.ready||!started||!realAudio.buffers[n+'1'])return;const ac=audioCtx,b=realAudio.buffers[n+'1'];
      L.g=ac.createGain();L.g.gain.value=0;L.g.connect(ambMaster||ac.destination);V8.fio(b,L.g);}
    L.g.gain.setTargetAtTime(alvo,audioCtx.currentTime,.8);};
  const sons=(on,s,p)=>{const k=I.sulK(p.x,p.z),beira=on?ss(230,12,s)*ss(-150,-15,s):0,v=.7+.5*forca,dia=1-ss(.25,.7,dayCycle.darkness||0);
    laco('praia',beira*k*.50*v);laco('rochedo',beira*(1-k)*.50*v);laco('maraberto',on?(ss(-25,-170,s)*.42+ss(460,140,s)*ss(10,90,s)*.12)*v:0);
    laco('gaivota',on?.17*dia*ss(260,40,s)*ss(-620,-160,s)*(weather.cur.rainAmt>.3?.2:1):0);};
  /* ================= A CADA QUADRO ================= */
  let aviso=0,tS=0,foi=false;
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);const p=player.pos,fora=player.zone==='vila',s=fora?I.costa(p.x,p.z):1200,rr=hyp(p.x,p.z);raiz.visible=fora;
    const ve=fora&&rr>1500&&s<1190;V8.mar.visible=ve;V8.longeCosta.visible=fora&&rr>900;
    if(fora&&rr>700)V8.andaLonge(p.x,p.z,1.6);
    if((tS-=dt)<=0){tS=.25;try{sons(fora&&s<470,s,p);}catch(e){}}
    if(!ve)return;const S=V8.S,w=weather.cur,sob=ss(.35,1,V8.cover||0),sl=dayCycle.sunElev>-.04;
    forca+=(clamp(.45+.55*(w.wind||.3)+.35*(w.rainAmt||0),.4,1.5)-forca)*Math.min(1,dt*.2);U.fr.value=forca;U.ct.value.set(camera.position.x,camera.position.z);
    U.ceu.value.copy(S.top).lerp(S.mid,.45);U.luz.value.copy(S.hor).lerp(S.top,.35);{const l=V8.lum(U.luz.value);U.luz.value.lerp(new THREE.Color(l,l,l),.55).multiplyScalar(1.9);}
    U.sol.value.copy(sl?dayCycle.sunDir:dayCycle.moonDir);U.solC.value.copy(S.dir).multiplyScalar((1-sob)*(sl?1.5:.4));U.nev.value.copy(scene.fog.color);U.dens.value=scene.fog.density;
    quadros();
    /* a corrente que devolve: começa mansa a 850 m e, a 1 km, vence qualquer braçada */
    if(s<-850&&!(V8.trapaca&&V8.trapaca.fly)){const k=Math.pow(clamp((-s-850)/150,0,1.15),1.4)*3.4*dt,v=I.paraTerra(p.x,p.z);p.x+=v[0]*k;p.z+=v[1]*k;}
    if(s<-760){if((aviso-=dt)<=0){aviso=38;if(s>-850)flashPrompt('A névoa fecha na frente. Para lá, a ilha some.');}}else aviso=Math.min(aviso,4);};
  /* a câmera não afunda na onda */
  const _tc=V8.tickCam;V8.tickCam=function(dt){_tc(dt);if(!started||player.zone!=='vila'||V8.foto||V8.nado&&V8.nado.on&&V8.nado.emb)return;const c=camera.position;if(c.x*c.x+c.z*c.z<4e6||!I.noMar(c.x,c.z))return;const y=onda(c.x,c.z)+.42;if(c.y<y){c.y=y;camera.updateMatrixWorld();}};
}
