/* ---------- V8.89zzq — FUNDO DO SEIXO: PEDRA, CLAUSTRO, NAU E OSSADA ----------
   O que há para ver e para bater (docs/SUBMERSO.md). A pedra e a alvenaria saem de uma grade de distâncias: a mesma grade dá a malha,
   a sombra de fresta, a colisão e a câmera, então nada barra sem ser visto e nada se atravessa. A nau é tábua por tábua, sobre uma conta de casco;
   a colisão dela é essa mesma conta. Nada disto existe até alguém chegar a 600 m da baía. O leito é de 16zq, as plantas e os bichos de 89zzr. */
if(V8.submerso&&V8.submerso.F){
  const S=V8.submerso,{ss,mix,clamp,noise}=V8,hyp=Math.hypot,PI=Math.PI,V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),L=S.L;
  const raiz=S.raiz=new THREE.Group();raiz.name='fundo do seixo';raiz.userData.keep=true;raiz.position.set(S.F.x,S.MAR,S.F.z);raiz.rotation.y=-S.F.g;raiz.visible=false;scene.add(raiz);
  S.pecas=[];/* [malha, centro a, centro b, raio]: some quem está além da vista da água */
  const poe=S.poe=(m,pai=raiz,sombra=true)=>{m.castShadow=sombra;m.receiveShadow=true;m.userData.keep=true;pai.add(m);const g=m.geometry;if(m.isInstancedMesh)m.computeBoundingSphere();else if(!g.boundingSphere)g.computeBoundingSphere();const c=(m.isInstancedMesh?m.boundingSphere:g.boundingSphere),p=c.center.clone();m.updateMatrix();p.applyMatrix4(m.matrix);if(pai!==raiz){pai.updateMatrix();p.applyMatrix4(pai.matrix);}S.pecas.push([m,p.x,p.z,c.radius]);return m;};

  /* ================= MATÉRIA ================= */
  let TX=null;const abreTx=async()=>{const A=await __pacote('submerso'),TL=new THREE.TextureLoader(),t=(n,c)=>{const x=TL.load(A[n]);x.wrapS=x.wrapT=THREE.RepeatWrapping;x.anisotropy=4;if(c)x.colorSpace=THREE.SRGBColorSpace;return x;};TX=S.TX={};for(const n of['areia','crosta','concha','cantaria'])TX[n]=[t(n+'-c',1),t(n+'-n')];TX.madeira=[TL.load(V8_TEX.madeira_diff),TL.load(V8_TEX.madeira_nor)];TX.madeira.forEach((x,i)=>{x.wrapS=x.wrapT=THREE.RepeatWrapping;x.anisotropy=4;if(!i)x.colorSpace=THREE.SRGBColorSpace;});};
  /* a vida que cobre tudo: alga curta em cima, crosta rosada e esponja no lado, areia pousada no que é plano */
  const VIDA=`vec3 suVida(vec3 e,vec3 p,vec3 n,float ao,float quanto){float l=dot(e,vec3(.33)),g=agN(p.xz*9.1+p.y*7.3),h=agN(p.zy*21.+p.x*17.),fi=(g-.5)*.34+(h-.5)*.24+(l-.16)*.9;
     float a=agN(p.xz*.37+p.y*.31),b=agN(p.zy*1.3+p.x*1.1),c=agN(p.xy*3.7+p.z*3.3),m=a*.5+b*.32+c*.18;
     vec3 alga=mix(vec3(.050,.056,.024),vec3(.112,.094,.040),b)*(.55+l*2.2)*(.75+.5*g);float k=smoothstep(.42,.95,n.y*.50+m*.75+fi)*quanto;e=mix(e,alga,k*.85);
     float m2=agN(p.xy*.55+p.z*.5+11.)*.55+agN(p.zy*2.3+p.x*2.1)*.3+c*.15;vec3 rosa=mix(vec3(.190,.105,.100),vec3(.140,.092,.105),b)*(.5+l*2.2);k=smoothstep(.50,.80,m2+fi)*(1.-smoothstep(.2,.8,n.y))*quanto;e=mix(e,rosa,k*.70);
     float m3=agN(p.zx*.8+p.y*1.1+31.)*.6+agN(p.zy*3.1+p.x*2.7+3.)*.4;k=smoothstep(.70,.86,m3+fi*.8)*smoothstep(.6,.1,n.y)*quanto;e=mix(e,mix(vec3(.25,.115,.040),vec3(.22,.170,.075),smoothstep(.4,.6,a))*(.5+l*2.5),k*.75);
     /* craca: ponto miúdo em colônia */{vec3 q=abs(n);vec2 w=q.y>.62?p.xz:q.x>q.z?p.zy:p.xy;k=smoothstep(.74,.84,agN(w*24.)*.55+agN(w*1.7+8.)*.5)*quanto;}e=mix(e,vec3(.25,.24,.20),k*.5);return e;}`;
  const mats=[];S.mats=mats;
  /* tipo: pedra, cantaria, madeira ou osso. A cor do vértice leva a fresta (r), o céu que se vê dali (g) e a variação da peça (b) */
  const materia=S.materia=(tipo,o={})=>{const m=new THREE.MeshLambertMaterial({color:0xffffff,vertexColors:true,side:o.dois?THREE.DoubleSide:THREE.FrontSide}),uv=tipo==='madeira';m.userData.v8a=true;m.defines={...m.defines,AG_FOTO:''};
    m.onBeforeCompile=s=>{Object.assign(s.uniforms,S.uni,{tA:{value:TX[{pedra:'crosta',cantaria:'cantaria',madeira:'madeira',osso:'crosta',coluna:'areia'}[tipo]][0]},tN:{value:TX[{pedra:'crosta',cantaria:'cantaria',madeira:'madeira',osso:'crosta',coluna:'areia'}[tipo]][1]},tB:{value:TX.crosta[0]},tS:{value:TX.areia[0]}});
      s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 sP,sN;varying vec2 sU;').replace('#include <begin_vertex>',`#include <begin_vertex>
       {vec4 q=vec4(position,1.);vec3 k=normal;
       #ifdef USE_INSTANCING
       q=instanceMatrix*q;k=mat3(instanceMatrix)*k;
       #endif
       sP=q.xyz;sN=k;sU=uv;}`);
      s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
       varying vec3 sP,sN;varying vec2 sU;uniform sampler2D tA,tN,tB,tS;uniform float suAmb;vec3 eN;`).replace('#include <fog_pars_fragment>','#include <fog_pars_fragment>\n'+VIDA)
       .replace('#include <color_fragment>',`{vec3 n=normalize(sN),q=sP,e;${uv?`
        e=texture2D(tA,sU).rgb;e=mix(vec3(dot(e,vec3(.33))),e,.55)*vec3(.62,.60,.52);vec2 nx=texture2D(tN,sU).xy*2.-1.;vec3 T=normalize(dFdx(q)*dFdy(sU.y)-dFdy(q)*dFdx(sU.y)+1e-6),B=cross(n,T);eN=(T*nx.x+B*nx.y)*.8;e*=1.45;`:`
        vec3 w=pow(abs(n),vec3(5.));w/=w.x+w.y+w.z;const float g=${{pedra:'.36',cantaria:'.42',osso:'.9',coluna:'.8'}[tipo]};
        e=texture2D(tA,q.zy*g).rgb*w.x+texture2D(tA,q.xz*g).rgb*w.y+texture2D(tA,q.xy*g).rgb*w.z;
        vec2 rx=texture2D(tN,q.zy*g).xy*2.-1.,ry=texture2D(tN,q.xz*g).xy*2.-1.,rz=texture2D(tN,q.xy*g).xy*2.-1.;
        ${tipo==='pedra'?`const float f=.085;vec3 lo=texture2D(tB,q.zy*f+.3).rgb*w.x+texture2D(tB,q.xz*f).rgb*w.y+texture2D(tB,q.xy*f+.6).rgb*w.z;float lu=dot(lo,vec3(.33))*2.3;
        rx+=(texture2D(tN,q.zy*f+.3).xy*2.-1.)*1.1;rz+=(texture2D(tN,q.xy*f+.6).xy*2.-1.)*1.1;e=vec3(dot(e,vec3(.33)))*lu*vec3(.60,.57,.50)*1.25;`:tipo==='cantaria'||tipo==='coluna'?'e=mix(vec3(dot(e,vec3(.33))),e,.4)*vec3(.74,.70,.60);':'e=vec3(dot(e,vec3(.33)))*vec3(1.5,1.42,1.18)+.12;'}
        eN=vec3(0.,rx.y,rx.x)*w.x+vec3(ry.x,0.,ry.y)*w.y+vec3(rz.x,rz.y,0.)*w.z;`}
        e=suVida(e,q,n,vColor.r,${{pedra:'1.',cantaria:'.86',madeira:'.62',osso:'.55',coluna:'.8'}[tipo]});
        float sa=smoothstep(.80,.97,n.y+(agN(q.xz*1.3)-.5)*.42)*${{pedra:'.55',cantaria:'.85',madeira:'.42',osso:'.2',coluna:'.4'}[tipo]}*smoothstep(.25,.6,vColor.r);e=mix(e,texture2D(tS,q.xz*.31).rgb*vec3(.95,.92,.80),sa);
        e*=mix(.30,1.,vColor.r)*(.70+.6*vColor.b);diffuseColor.rgb*=e;}`)
       .replace('#include <normal_fragment_maps>','normal=normalize(normal+(viewMatrix*vec4(mat3(${1})*eN,0.)).xyz*.55);'.replace('mat3(${1})*',''))
       /* luz: o que o céu alcança. Dentro da gruta e da cripta não entra sol nem claridade */
       .replace('#include <aomap_fragment>',`{float ce=vColor.g;reflectedLight.directDiffuse*=smoothstep(.10,.75,ce);reflectedLight.indirectDiffuse*=mix(.10,1.,ce)*mix(.5,1.,vColor.r);reflectedLight.indirectDiffuse+=diffuseColor.rgb*suAmb*mix(.05,1.,ce);}`);};
    m.customProgramCacheKey=()=>'submerso-'+tipo;mats.push(m);return m;};
  S.uni={...S.fotos(),suAmb:{value:.0},suOlho:{value:V()},suVe:{value:.4}};

  /* ================= DA GRADE À MALHA ================= */
  const casca=function*(G,mat,pai,o={}){const{nx,ny,nz,st,x0,y0,z0,F}=G,ID=new Int32Array(nx*ny*nz).fill(-1),P=[],Nn=[],C=[],I=[],q=nx,w=nx*ny,CA=[0,1,q,q+1,w,w+1,w+q,w+q+1],AR=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],local=G.quadro?(x,z)=>o.fora(x,z):(x,z)=>[x,z];
    for(let k=0;k<nz-1;k++){for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){const c=(k*ny+j)*nx+i;let m=0;for(let e=0;e<8;e++)if(F[c+CA[e]]<0)m|=1<<e;if(m===0||m===255)continue;let X=0,Y=0,Z=0,n=0;for(const[a,b]of AR){if(!((m>>a^m>>b)&1))continue;const u=F[c+CA[a]],v=F[c+CA[b]],t=u/(u-v);X+=mix(a&1,b&1,t);Y+=mix(a>>1&1,b>>1&1,t);Z+=mix(a>>2,b>>2,t);n++;}
        const x=x0+(i+X/n)*st,y=y0+(j+Y/n)*st,z=z0+(k+Z/n)*st,[a,b]=local(x,z);if(!o.dentro&&y<S.leito(a,b)-.7)continue;ID[c]=P.length/3;P.push(x,y,z);
        const e=st*.8,gx=G.le(x+e,y,z)-G.le(x-e,y,z),gy=G.le(x,y+e,z)-G.le(x,y-e,z),gz=G.le(x,y,z+e)-G.le(x,y,z-e),l=hyp(gx,gy,gz)||1,A=gx/l,B=gy/l,D=gz/l;Nn.push(A,B,D);
        /* fresta: quanto de água há na frente; céu: quanto há por cima */
        const le=(x,y,z)=>{const[a,b]=local(x,z);return Math.min(G.le(x,y,z),(y-S.leito(a,b))*.9+(o.dentro?9:0));};let oc=0;for(const[r,p]of[[.5,.4],[1.2,.35],[2.6,.25]])oc+=p*clamp(le(x+A*r,y+B*r,z+D*r)/(r*.85),0,1);let ce=1;for(const[r,p]of[[1.2,.8],[2.6,1.4],[4.5,2.2],[7.5,3.2]]){const d=G.le(x+A*.7+r*.10,y+B*.5+r,z+D*.7+r*.08);ce=Math.min(ce,clamp(.18+d/p*.95,0,1));}C.push(.25+.75*oc,ce,noise(x*.7+y*.4,z*.7+5));}
      if(k%4===3)yield;}
    const sai=(a,b,c,d,s)=>{const e=ID[a],f=ID[b],g=ID[c],h=ID[d];if(e<0||f<0||g<0||h<0)return;s?I.push(e,f,g,e,g,h):I.push(e,g,f,e,h,g);};
    for(let k=1;k<nz-1;k++){for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const c=(k*ny+j)*nx+i,f=F[c]<0;if(f!==F[c+1]<0)sai(c-q-w,c-w,c,c-q,f);if(f!==F[c+q]<0)sai(c-1-w,c-1,c,c-w,f);if(f!==F[c+w]<0)sai(c-1-q,c-q,c,c-1,f);}if(k%10===9)yield;}
    /* em pedaços de 14 m, para a placa não desenhar o que está atrás */
    const T=o.pedaco||16,M=new Map();for(let t=0;t<I.length;t+=3){const a=I[t]*3,k=Math.floor(P[a]/T)+','+Math.floor(P[a+2]/T);let l=M.get(k);if(!l)M.set(k,l=[]);l.push(I[t],I[t+1],I[t+2]);}yield;
    for(const l of M.values()){const R=new Map(),p=[],n=[],c=[],ix=[];for(const i of l){let r=R.get(i);if(r===undefined){r=p.length/3;R.set(i,r);p.push(P[i*3],P[i*3+1],P[i*3+2]);n.push(Nn[i*3],Nn[i*3+1],Nn[i*3+2]);c.push(C[i*3],C[i*3+1],C[i*3+2]);}ix.push(r);}
      const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(p.length/3*2),2));g.setIndex(ix);const ma=poe(new THREE.Mesh(g,mat),pai);if(G.nome==='rochedo')ma.userData.alto=true;}
    G.pele={P,N:Nn,C,I,fora:o.fora};S.tri=(S.tri||0)+I.length/3;yield;};
  /* a casca da pedra: cama inclinada, fratura e grão. Só mexe a um metro e meio da face */
  const rugas=function*(G,f,lim=1.5){const A=G.F;let o=0;for(let k=0;k<G.nz;k++){for(let j=0;j<G.ny;j++)for(let i=0;i<G.nx;i++,o++)if(A[o]<lim&&A[o]>-lim)A[o]+=f(G.x0+i*G.st,G.y0+j*G.st,G.z0+k*G.st);if(k%4===3)yield;}};
  /* pedra que não encosta em nada até o chão não existe: enche a partir do leito e apaga o que ficou solto */
  const assenta=function*(G,apoio=[]){const{nx,ny,nz,F:A}=G,w=nx*ny,M=new Uint8Array(A.length),P=new Int32Array(A.length);let n=0;for(let k=0;k<nz;k++)for(let i=0;i<nx;i++){let a=G.x0+i*G.st,b=G.z0+k*G.st;if(G.quadro)[a,b]=S.doClaustro(a,b);const j1=clamp(Math.floor((S.leito(a,b)-.3-G.y0)/G.st),0,ny-1);for(let j=0;j<=j1;j++){const o=(k*ny+j)*nx+i;if(A[o]<0&&!M[o]){M[o]=1;P[n++]=o;}}}for(const[x,y,z]of apoio){const i=Math.round((x-G.x0)/G.st),j=Math.round((y-G.y0)/G.st),k=Math.round((z-G.z0)/G.st);for(let q=-1;q<4;q++)for(let e=-1;e<2;e++)for(let h=-1;h<2;h++){const o=((k+h)*ny+j+q)*nx+i+e;if(A[o]<0&&!M[o]){M[o]=1;P[n++]=o;}}}yield;
    while(n){const o=P[--n],i=o%nx,j=(o/nx|0)%ny,k=o/w|0;for(const[q,ok]of[[o-1,i>0],[o+1,i<nx-1],[o-nx,j>0],[o+nx,j<ny-1],[o-w,k>0],[o+w,k<nz-1]])if(ok&&!M[q]&&A[q]<0){M[q]=1;P[n++]=q;}}yield;let c=0;for(let o=0;o<A.length;o++)if(A[o]<0&&!M[o]){A[o]=.35;c++;}G.solto=c;};
  const pedraViva=(a,y,b)=>{const s=y*.92+a*.21-b*.13,cama=noise(s*1.05+3,(a+b)*.05),fr=Math.abs(noise(a*.33+y*.12,b*.33+9)-.5);return(cama-.5)*.85+(noise(a*.52+y*.44,b*.52-y*.31)-.5)*.95+(noise(a*1.25-y*.9,b*1.25+y*.8)-.5)*.42-ss(.06,.0,fr)*-.32;};

  /* ================= ROCHEDO VIVO, GRUTA E BEIRADA ================= */
  const blocos=function*(G,r,lista){for(const[a,y,b,ra,ry,n,t]of lista)for(let i=0;i<n;i++){if(i%3===2)yield;const g=r()*6.283,d=Math.sqrt(r()),x=a+Math.cos(g)*ra*d,z=b+Math.sin(g)*ra*d,e=t*(.55+r()*.7);G.caixa(x,y+(r()-.5)*2*ry,z,e*(.7+r()*.6),e*(.45+r()*.45),e*(.7+r()*.6),0,r()*3.1,.35);}};
  const rochas=function*(mat){const r=V8.rnd(40117);
    {const G=S.nova('rochedo',-50,-4,-14,4.4,92,136,.46),R=L.rochedo;yield;G.haste([R.a,-14,R.b],[R.a+1,1.2,R.b-.5],8.2,2.2);yield;G.haste([R.a+14,-14,R.b+9],[R.a+12.5,-3.6,R.b+8],5.4,1.9);G.haste([R.a-13,-13,R.b+4],[R.a-12,-6.2,R.b+5],4.6,1.8);
      yield;yield*blocos(G,r,[[R.a,-9.5,R.b,7.5,2.5,13,3.0],[R.a,-5,R.b,5,2,10,2.3],[R.a+1,-1.6,R.b,2.6,1.0,6,1.6],[R.a+13.5,-8.5,R.b+8.5,4.4,2.6,9,2.0],[R.a-12.5,-9,R.b+4.5,4,2,8,1.8]]);yield;
      /* passagem entre as duas agulhas e uma janela na maior */
      G.haste([R.a+6.4,-8.6,R.b-6],[R.a+7.6,-7.4,R.b+13],1.9,1.8,1);yield*rugas(G,pedraViva);yield*assenta(G);S.grades.push(G);yield*casca(G,mat,raiz);}
    {const G=S.nova('gruta',-34,64,-16,.4,126,168,.5);const E=[[-26,-13,143],[-12,-8.5,146],[2,-6.4,149],[14,-5.2,150],[28,-5.8,150],[42,-7.6,147],[54,-11.5,143]];for(let i=0;i<E.length-1;i++){const p=E[i],q=E[i+1];G.haste([p[0],p[1]-3,p[2]],[q[0],q[1]-3,q[2]],i&&i<4?7.6:6,i<3?7.6:6);G.haste([p[0],-15,p[2]],[q[0],-15,q[2]],8.5,8.5);yield;}
      yield;yield*blocos(G,r,[[-18,-10,144,8,2.5,14,2.8],[2,-6,146,8,3,16,2.9],[20,-6,152,9,3,18,3.0],[38,-8,148,8,3,14,2.8],[14,-2.9,150,6,.8,6,2.0],[10,-11,138,4,1.6,6,1.5],[24,-11,162,5,1.6,7,1.6]]);yield;
      /* o túnel: boca escura, curva, câmara com respiro e saída para o claro */
      const T=[[8.5,-9.6,133,2.5],[10,-9.3,139,2.2],[13,-9.0,144,2.0],[15.5,-8.6,148.5,2.6],[19,-9.2,154,2.2],[23,-10.2,160,2.6],[25,-10.8,166,3.2]];for(let i=0;i<T.length-1;i++)G.haste(T[i],T[i+1],T[i][3],T[i+1][3],1);G.haste([15,-8.2,148.6],[16.5,-6.2,149.4],3.9,3.0,1);
      /* a claraboia: por ela desce um feixe de sol */
      G.haste([18.6,-6.5,151.5],[21.4,-.2,155.5],1.15,1.5,1);yield*rugas(G,(a,y,b)=>pedraViva(a,y,b)*(hyp(a-15.5,(y+7.4)*1.4,b-149)<5?.55:1));yield*assenta(G);S.grades.push(G);yield*casca(G,mat,raiz);
      S.bolsas.push({nome:'gruta',a:14.6,b:148.4,r:3.1,y:-5.35,t:-3.0});}
    {const G=S.nova('beirada',-36,46,-33,-11.5,236,286,.62);yield;G.haste([-3,-20,266],[-4,-13.6,267],3.0,2.2);G.haste([15,-22,268],[14,-13.8,267],3.6,2.4);G.haste([-5,-13.6,267],[5,-12.8,266],2.0,1.5);G.haste([5,-12.8,266],[15,-14,267],1.5,2.1);
      yield;yield*blocos(G,r,[[-20,-20,264,9,3,15,2.7],[-4,-21,268,5,3,9,2.2],[16,-22,270,6,3,10,2.4],[32,-20,264,9,3,14,2.7],[4,-26,276,16,2,10,2.0]]);G.haste([5.5,-19.4,252],[5.5,-20.5,280],3.4,3.6,1);yield*rugas(G,pedraViva);yield*assenta(G);S.grades.push(G);yield*casca(G,mat,raiz);}};

  /* ================= CLAUSTRO AFOGADO ================= */
  S.colunas=[];
  const claustro=function*(mat){const C=L.claustro,Y=S.LAJE,g=S.grupoClaustro=new THREE.Group();g.position.set(C.a,0,C.b);g.rotation.y=-C.g;g.userData.keep=true;raiz.add(g);const r=V8.rnd(7712);
    const G=S.nova('claustro',-16.2,19.2,-19.6,-2.2,-15.8,13.4,.3,(a,b)=>S.noClaustro(a,b));
    /* chão lajeado e a cripta por baixo */
    G.caixa(0,Y-.26,0,14.6,.26,11.6);yield;G.caixa(-7.5,-16.4,-9.0,5.6,2.4,.6);yield;G.caixa(-7.5,-16.4,.6,5.6,2.4,.6);yield;G.caixa(-12.5,-16.4,-4.2,.6,2.4,5.4);yield;G.caixa(-2.5,-16.4,-4.2,.6,2.4,5.4);yield;G.caixa(-7.5,-18.4,-4.2,5.6,.4,5.4);yield;
    G.caixa(-4.9,Y-.2,-1.55,1.75,.9,1.55,1);for(let i=0;i<7;i++)G.caixa(-4.35,-17.9+i*.27,-4.9+i*.52,1.05,.32,.30);
    for(const[u,v]of[[-9.6,-6.2],[-9.6,-2.4]]){G.caixa(u,-17.72,v,.55,.38,1.15,0,.04);yield;G.caixa(u,-17.28,v+.05,.66,.09,1.26,0,.10);}for(const v of[-6.4,-2.2])G.haste([-7,-18,v],[-7,-14.1,v],.34,.34);
    /* paredes com as janelas em fila, pela altura do peito de quem nada */
    const E=.46;yield;G.caixa(0,Y+3.4,-11,14.4,3.4,E);yield;G.caixa(0,Y+2.6,11,14.4,2.6,E);yield;G.caixa(-14,Y+3.2,0,E,3.2,11.4);yield;G.caixa(14,Y+3.0,2,E,3.0,9.4);yield;
    const vao=(u,y,v,l,h,eixo)=>{eixo?G.caixa(u,y+h/2,v,1.2,h/2,l/2,1):G.caixa(u,y+h/2,v,l/2,h/2,1.2,1);eixo?G.haste([u-1.2,y+h,v],[u+1.2,y+h,v],l/2,l/2,1):G.haste([u,y+h,v-1.2],[u,y+h,v+1.2],l/2,l/2,1);};
    for(let i=0;i<6;i++)vao(-11.6+i*3.7,Y+1.7,-11,1.35,1.9,0);for(let i=0;i<7;i++)vao(-11.4+i*3.8,Y+1.5,11,1.3,1.7,0);yield;vao(-14,Y+.05,2.2,2.6,3.0,1);for(const v of[-6,7.4])vao(-14,Y+1.7,v,1.3,1.8,1);for(const v of[-1.5,3.4,7.8])vao(14,Y+1.6,v,1.3,1.8,1);yield;
    /* a galeria: arcos sobre colunas em volta do pátio */
    const gal=(u0,v0,u1,v1,n)=>{const X=(u1-u0)/n,Z=(v1-v0)/n,l=hyp(X,Z),e=Math.abs(X)>Math.abs(Z);e?G.caixa((u0+u1)/2,Y+3.55,v0,Math.abs(u1-u0)/2+.3,.85,.27):G.caixa(u0,Y+3.55,(v0+v1)/2,.27,.85,Math.abs(v1-v0)/2+.3);for(let i=0;i<n;i++){const u=u0+X*(i+.5),v=v0+Z*(i+.5),h=l/2-.30;e?G.haste([u,Y+2.7,v-1],[u,Y+2.7,v+1],h,h,1):G.haste([u-1,Y+2.7,v],[u+1,Y+2.7,v],h,h,1);}};
    gal(-8.4,-5.6,8.4,-5.6,6);yield;gal(-8.4,5.6,8.4,5.6,6);yield;gal(-8.4,-5.6,-8.4,5.6,4);yield;gal(8.4,-5.6,8.4,5.6,4);yield;
    /* o que caiu: o topo roto varia com o lugar; o lado sul e o canto do poente vieram abaixo */
    const topo=(U_,V_)=>{/* quebra em pedra inteira: degrau de fiada, não onda */const f0=Math.floor(U_/.72+V_/.72),u=(Math.floor(U_/.72)+.5)*.72,v=(Math.floor(V_/.72)+.5)*.72;let t=Y+5.6+(noise(u*.33+3,v*.33)-.5)*3.6+(noise(u*1.1,v*1.1+7)-.5)*1.2;t-=3.6*ss(-2,6,u)*ss(6,10,v)+4.2*ss(-6,-13,u)*ss(-4,-10,v)*.55+3.2*ss(2,8,u)*ss(3,6,v)*(noise(u*.4,v*.4+2)>.42?1:0);t=Math.max(t,Y+.5+noise(u*1.4,v*1.4)*1.1);return Y+Math.round((t-Y+(V8.hash2(f0,v)-.5)*.5)/.42)*.42;};
    {const A=G.F;let o=0;for(let k=0;k<G.nz;k++)for(let j=0;j<G.ny;j++){const y=G.y0+j*G.st;for(let i=0;i<G.nx;i++,o++){if(y<Y+.2)continue;const d=(y-topo(G.x0+i*G.st,G.z0+k*G.st))*.8;if(d>A[o])A[o]=d;}if(j===0&&k%8===7)yield;}}
    /* a torre: sobe-se por dentro até a abóbada, onde ficou ar */
    const TU=13.8,TV=-10.6;G.caixa(TU,Y+5,TV,3.3,5.1,3.3);G.caixa(TU,Y+4.55,TV,2.35,4.5,2.35,1);G.haste([TU-2.4,Y+8.6,TV],[TU+2.4,Y+8.6,TV],1.0,1.0,1);G.haste([TU,Y+9.6,TV],[TU,Y+10.6,TV],2.6,.7);
    vao(TU-3,Y+.05,TV+.5,1.8,2.1,1);vao(TU,Y+3.2,TV-3,1.3,1.5,0);vao(TU+3,Y+5.2,TV,1.2,1.4,1);vao(TU,Y+5.6,TV+3,1.2,1.4,0);G.caixa(TU+1.3,Y+3.0,TV-1.5,1.1,.16,.9);G.caixa(TU-1.5,Y+5.4,TV+1.4,.9,.16,1.0);yield;
    /* entulho no pé das paredes e no pátio */
    for(let i=0;i<64;i++){const s=r(),u=s<.6?(r()-.5)*27:(r()<.5?-1:1)*(12+r()*3),v=s<.6?(r()<.5?-1:1)*(8+r()*4.6):(r()-.5)*22,e=.24+r()*r()*.55;if(u>-6.5&&u<-2&&v>-4&&v<1||u<-11&&Math.abs(v-2.2)<2.2||Math.abs(u-TU+3)<2.4&&v<-7.5)continue;G.caixa(u,Y+e*.4,v,e*(1+r()*.7),e*.62,e*(.8+r()*.4),0,r()*3.1,.05);}
    for(const[u,v,g]of[[3.5,1.2,.7],[-1,3.4,2.2]])G.haste([u,Y+.24,v],[u+Math.cos(g)*2.3,Y+.22,v+Math.sin(g)*2.3],.27,.24);
    /* colunas torneadas, uma por apoio; algumas partidas */
    const pf=[[.34,0],[.34,.12],[.27,.20],[.29,.27],[.205,.36],[.195,1.2],[.185,2.1],[.21,2.16],[.19,2.22],[.30,2.46],[.36,2.52],[.36,2.70]],feitas=[];const col=(u,v)=>{if(feitas.some(q=>hyp(q[0]-u,q[1]-v)<.5))return;feitas.push([u,v]);const t=topo(u,v)-Y,h=t>3.0?2.7:clamp(t*.7,.5,2.1);S.colunas.push([u,v,h]);};
    for(let i=0;i<=6;i++){col(-8.4+i*2.8,-5.6);col(-8.4+i*2.8,5.6);}for(let i=0;i<=4;i++){col(-8.4,-5.6+i*2.8);col(8.4,-5.6+i*2.8);}
    yield*rugas(G,(u,y,v)=>(noise(u*1.7+y,v*1.7-y)-.5)*.13+(noise(u*.5+4,v*.5+y*.5)-.5)*.10,.7);
    yield*assenta(G,S.colunas.filter(c=>c[2]>2.6).map(c=>[c[0],Y+2.75,c[1]]));S.grades.push(G);yield*casca(G,mat,g,{fora:(u,v)=>S.doClaustro(u,v),dentro:1,pedaco:12});S.bolsas.push({nome:'torre',dentro:(a,b)=>{const[u,v]=S.noClaustro(a,b);return Math.abs(u-TU)<2.3&&Math.abs(v-TV)<2.3;},y:Y+8.15,t:Y+10});
    const P=[],N=[],K=[],I=[];for(const[u,v,h]of S.colunas){const s=18,b0=P.length/3;let nj=0;for(const[q,y]of pf){if(y>h+.05&&h<2.6)break;nj++;for(let i=0;i<=s;i++){const w=i/s*2*PI,k=1+(noise(Math.cos(w)*1.4+u,y*2+Math.sin(w)*1.4+v)-.5)*.10,yy=h<2.6&&y>h-.8?Math.min(y,h-.25+.3*noise(Math.cos(w)*2+u,Math.sin(w)*2)):y;P.push(u+Math.cos(w)*q*k,Y+yy,v+Math.sin(w)*q*k);N.push(Math.cos(w),q>.25?.3:0,Math.sin(w));K.push(.55+.45*Math.min(1,y),.75,noise(u,v));}}
      for(let j=0;j<nj-1;j++)for(let i=0;i<s;i++){const a=b0+j*(s+1)+i;I.push(a,a+s+1,a+1,a+1,a+s+1,a+s+2);}if(h<2.6){const c=P.length/3;P.push(u,Y+h-.1,v);N.push(0,1,0);K.push(.9,.8,.5);for(let i=0;i<s;i++)I.push(c,b0+(nj-1)*(s+1)+i+1,b0+(nj-1)*(s+1)+i);}}
    const ge=new THREE.BufferGeometry();ge.setAttribute('position',new THREE.Float32BufferAttribute(P,3));ge.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));ge.setAttribute('color',new THREE.Float32BufferAttribute(K,3));ge.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(P.length/3*2),2));ge.setIndex(I);poe(new THREE.Mesh(ge,materia('coluna')),g);
    S.contas.push((a,y,b)=>{const[u,v]=S.noClaustro(a,b);if(Math.abs(u)>11||Math.abs(v)>8||y>Y+4||y<Y-2)return 3;let m=3;for(const c of S.colunas){const d=Math.max(hyp(u-c[0],v-c[1])-.27,y-Y-c[2]);if(d<m)m=d;}return m;});};

  /* ================= PAU, CORDA E TÁBUA ================= */
  const Malha=S.Malha=()=>{const P=[],N=[],U=[],K=[],I=[],M={P,I,v(p,n,u,w,k,ce=1,va=.5){P.push(p.x,p.y,p.z);N.push(n.x,n.y,n.z);U.push(u,w);K.push(k,ce,va);return P.length/3-1;},
    faz(){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setAttribute('color',new THREE.Float32BufferAttribute(K,3));g.setIndex(I);return g;}};return M;};
  const e1=V(),e2=V(),e3=V(),e4=V();
  /* tábua que segue um caminho: Q pontos, D normais de face; l largura, e grossura */
  const tabua=(M,Q,D,l,e,ce=1,k=1,va=.5,u0=0,afina)=>{const n=Q.length;for(const[s,t]of[[0,1],[1,0],[0,-1],[-1,0]]){const b=M.P.length/3;let w=u0*3;for(let i=0;i<n;i++){const T=e1.copy(Q[Math.min(n-1,i+1)]).sub(Q[Math.max(0,i-1)]).normalize(),d=D[i],L_=e2.copy(d).cross(T).normalize(),q=afina?afina(i/(n-1)):1;if(i)w+=Q[i].distanceTo(Q[i-1])/2.1;
        for(const c of[-1,1]){const x=s?s:c*(t||1),y=t?t:c*-s;const p=e3.copy(Q[i]).addScaledVector(L_,x*l/2*q).addScaledVector(d,y*e/2),nn=s?e4.copy(L_).multiplyScalar(s):e4.copy(d).multiplyScalar(t);M.v(p,nn,u0+(s?.02:(c*.5+.5)*Math.min(.46,l*.55)),w,k*(i===0||i===n-1?.7:1),ce,va);}}
      for(let i=0;i<n-1;i++){const a=b+i*2;M.I.push(a,a+1,a+2,a+1,a+3,a+2);}}
    for(const i of[0,n-1]){const T=e1.copy(Q[Math.min(n-1,i+1)]).sub(Q[Math.max(0,i-1)]).normalize(),L_=e2.copy(D[i]).cross(T).normalize(),q=afina?afina(i/(n-1)):1,b=M.P.length/3;for(const[x,y]of[[-1,-1],[1,-1],[1,1],[-1,1]])M.v(e3.copy(Q[i]).addScaledVector(L_,x*l/2*q).addScaledVector(D[i],y*e/2),e4.copy(T).multiplyScalar(i?1:-1),u0+x*.05,y*.05,.45*k,ce,va);i?M.I.push(b,b+1,b+2,b,b+2,b+3):M.I.push(b,b+2,b+1,b,b+3,b+2);}};
  const roliço=(M,p,q,r0,r1,s=8,n=4,ce=1,k=1,torto=.06)=>{const T=q.clone().sub(p),l=T.length();T.normalize();const A=Math.abs(T.y)>.9?V(1,0,0):V(0,1,0),X=A.clone().cross(T).normalize(),Z=T.clone().cross(X),b=M.P.length/3;for(let j=0;j<=n;j++){const t=j/n,r=mix(r0,r1,t),ox=(noise(p.x+t*l*.6,p.z+3)-.5)*torto*2,oz=(noise(p.z+t*l*.6,p.x+9)-.5)*torto*2;for(let i=0;i<=s;i++){const w=i/s*2*PI,c=Math.cos(w),d=Math.sin(w),nn=X.clone().multiplyScalar(c).addScaledVector(Z,d);M.v(p.clone().addScaledVector(T,t*l).addScaledVector(nn,r*(1+(noise(i*1.3+p.x,t*l*1.5)-.5)*.16)).addScaledVector(X,ox).addScaledVector(Z,oz),nn,i/s*.9,t*l/2.1,k,ce,.5);}}
    for(let j=0;j<n;j++)for(let i=0;i<s;i++){const a=b+j*(s+1)+i;M.I.push(a,a+1,a+s+1,a+1,a+s+2,a+s+1);}for(const j of[0,n]){const c=M.v((j?q:p).clone(),T.clone().multiplyScalar(j?1:-1),.2,.2,.5*k,ce,.4);for(let i=0;i<s;i++){const a=b+j*(s+1)+i;j?M.I.push(c,a,a+1):M.I.push(c,a+1,a);}}};
  const corda=(M,p,q,r,cai=0,n=6)=>{const X=q.clone().sub(p),A=V(X.z,0,-X.x);if(A.lengthSq()<1e-4)A.set(1,0,0);A.normalize();const B=A.clone().cross(X).normalize(),b=M.P.length/3;for(let j=0;j<=n;j++){const t=j/n,c=p.clone().lerp(q,t);c.y-=cai*4*t*(1-t);for(let i=0;i<3;i++){const w=i/3*2*PI,nn=A.clone().multiplyScalar(Math.cos(w)).addScaledVector(B,Math.sin(w));M.v(c.clone().addScaledVector(nn,r*(.8+.8*noise(t*9+p.x,i))),nn,.1,t*2,.75,1,.3);}}for(let j=0;j<n;j++)for(let i=0;i<3;i++){const a=b+j*3+i,d=b+j*3+(i+1)%3;M.I.push(a,d,a+3,d,d+3,a+3);}};

  S.pau={tabua,roliço,corda};
  /* ================= NAU ================= */
  /* casco por conta: s de -1 (popa) a 1 (proa), t da quilha (0) à borda (1) */
  const NL=12.4,NB=3.75,quilha=s=>s>.45?3.0*Math.pow((s-.45)/.55,2.1):s<-.72?.9*Math.pow((-.72-s)/.28,2):0,borda=s=>3.75+.95*s*s+(s>0?.35*s*s*s:0),boca=s=>NB*(s>0?Math.pow(Math.max(0,1-Math.pow(s,2.5)),.72):mix(1,.60,Math.pow(-s,2.6))),seç=t=>Math.pow(Math.max(0,1-Math.pow(1-clamp(t,0,1),2.5)),.60)*(1-.05*ss(.75,1,t)),
    larg=(s,t)=>boca(s)*seç(t)*(s<-.6?mix(1,mix(.25,1,ss(0,.55,t)),ss(-.6,-1,s)):1),conves=s=>2.72+.42*s*s,PC=-6.2,CAST=2.35;
  const rombo=(u,y)=>hyp((u-3.6)/2.5,(y-1.75)/1.35)+(noise(u*1.3,y*1.3)-.5)*.3;/* onde a pedra entrou: boreste, menor que 1 é buraco */
  S.casco={NL,larg,conves};
  const nau=function*(mat,matO){const N=L.nau,g=S.grupoNau=new THREE.Group();g.position.set(N.a,-16.95,N.b);g.rotation.order='YXZ';g.rotation.set(.135,-N.g,.035);g.userData.keep=true;raiz.add(g);g.updateMatrix();const inv=g.matrix.clone().invert(),r=V8.rnd(3319),M=Malha(),O=Malha(),q_=V();S.naNau3=(a,y,b)=>q_.set(a,y,b).applyMatrix4(inv);S.daNau3=(u,y,v)=>V(u,y,v).applyMatrix4(g.matrix);
    const pt=(u,t,l)=>{const s=clamp(u/NL,-1,1);return V(u,mix(quilha(s),borda(s),t),l*larg(s,t));},nr=(u,t,l)=>{const a=pt(u-.2,t,l),b=pt(u+.2,t,l),c=pt(u,Math.max(0,t-.04),l),d=pt(u,Math.min(1,t+.04),l),n=b.sub(a).cross(d.sub(c)).multiplyScalar(l);if(n.lengthSq()<1e-8)n.set(0,0,l);if(n.z*l<0)n.multiplyScalar(-1);return n.normalize();};
    /* forro trincado: quinze fiadas de cada lado, cada uma em tábuas que quebram onde o casco quebrou */
    const NF=15;for(const l of[-1,1])for(let f=0;f<NF;f++){let u=-NL+.05;while(u<NL-.3){const c=Math.min(NL-u,2.2+r()*2.0),n=Math.max(3,Math.round(c/.55));const t=(f+.5)/NF;let Q=[],D=[];const falta=r()<(t>.62?.13:.05);const solta=()=>{if(Q.length>1){const h=Q.reduce((a,p)=>a+(borda(p.x/NL)-quilha(p.x/NL)),0)/Q.length/NF*1.32;tabua(M,Q,D,h*(1+.5*(1-t)*(1-t)),.075,.72+.28*t,.62+.38*t,r(),r()*.5);}Q=[];D=[];};
          for(let i=0;i<=n;i++){const x=u+c*i/n*.995,p=pt(x,t,l),d=nr(x,t,l);if(falta||l>0&&rombo(p.x,p.y)<1.02){solta();continue;}Q.push(p.addScaledVector(d,.05+.025*(f%2)));D.push(d);}solta();u+=c;}if(f%5===4)yield;}
    /* cavernas por dentro, à vista onde a tábua falta */
    for(let u=-NL+.8;u<NL-.9;u+=.92)for(const l of[-1,1]){const Q=[],D=[];const corta=l>0&&rombo(u,1.75)<.9?.30+.14*r():1.04;for(let i=0;i<=8;i++){const t=i/8*1.03;if(t>corta&&i>1&&Q.length>1)break;const p=pt(u,Math.min(1,t),l),d=nr(u,Math.min(1,t),l);if(t>1)p.y+=.2;Q.push(p.addScaledVector(d,-.12));D.push(d);}tabua(M,Q,D,.20,.17,.40,.55,.4,r()*.5);}
    yield;/* quilha, roda de proa, cadaste e leme */
    {const Q=[],D=[];for(let i=0;i<=22;i++){const s=-1+2*i/22;Q.push(V(s*NL,quilha(s)-.12,0));D.push(V(0,1,0));}Q.push(V(NL+.25,quilha(1)+1.2,0),V(NL+.45,quilha(1)+2.6,0));D.push(V(-.6,.5,0).normalize(),V(-1,0,0));tabua(M,Q,D,.30,.34,.7,.7,.3);roliço(M,V(-NL-.05,-.1,0),V(-NL-.35,6.4,0),.17,.15,8,5,.9,.8);tabua(M,[V(-NL-.45,.2,.05),V(-NL-.55,2,.12),V(-NL-.6,4.4,.2)],[V(0,0,1),V(0,0,1),V(0,0,1)],1.0,.09,1,.85,.6);}
    /* verdugos: as cintas grossas do costado */
    for(const l of[-1,1])for(const t of[.70,.985]){let Q=[],D=[];for(let i=0;i<=30;i++){const u=-NL+.1+i*(2*NL-.5)/30,p=pt(u,t,l),d=nr(u,t,l);if(l>0&&rombo(p.x,p.y)<1.05){if(Q.length>1)tabua(M,Q,D,.24,.16,.95,.9,.35);Q=[];D=[];continue;}Q.push(p.addScaledVector(d,.13));D.push(d);}if(Q.length>1)tabua(M,Q,D,.24,.16,.95,.9,.35);}
    yield;/* convés corrido, com a escotilha aberta e tábuas que faltam */
    const VS=[1.3,4.3,1.3];const conv=(u0,u1,alt,falha)=>{for(let v=-3.6;v<3.6;v+=.27){let u=u0;while(u<u1){const c=Math.min(u1-u,2.4+r()*1.8);let Q=[],D=[];const falta=r()<falha,solta=()=>{if(Q.length>1)tabua(M,Q,D,.258,.07,.92,.92,r(),r()*.5);Q=[];D=[];};const n=Math.max(2,Math.round(c/.6));for(let i=0;i<=n;i++){const x=u+c*i/n*.997,s=x/NL,y=alt(s),t=(y-quilha(s))/(borda(s)-quilha(s));if(falta||Math.abs(v)>larg(s,Math.min(1,t))-.10||alt===conves&&x>VS[0]-.05&&x<VS[1]+.05&&Math.abs(v)<VS[2]){solta();continue;}Q.push(V(x,y,v));D.push(V(0,1,0));}solta();u+=c;}}};
    conv(-NL+.3,NL-.8,conves,.06);yield;/* vaus */for(let u=-NL+1.2;u<NL-1.2;u+=1.15){const s=u/NL,y=conves(s)-.15,l=larg(s,Math.min(1,(y-quilha(s))/(borda(s)-quilha(s))));if(u>VS[0]-.2&&u<VS[1]+.2){for(const k of[-1,1])roliço(M,V(u,y,k*(VS[2]+.05)),V(u,y,k*l),.09,.09,5,1,.3,.6);}else roliço(M,V(u,y,-l),V(u,y,l),.10,.10,5,2,.3,.6);}
    for(const[a,b]of[[[VS[0],-1.3],[VS[1],-1.3]],[[VS[1],-1.3],[VS[1],1.3]],[[VS[1],1.3],[VS[0],1.3]],[[VS[0],1.3],[VS[0],-1.3]]]){const y=conves(.2)+.13;tabua(M,[V(a[0],y,a[1]),V(b[0],y,b[1])],[V(0,1,0),V(0,1,0)],.13,.3,1,.9,.4);}
    /* castelo de popa: a câmara, com porta para o convés e janela atrás */
    const alto=s=>conves(s)+CAST;conv(-NL+.2,PC,alto,.03);const La=(u,y)=>{const s=u/NL,t=(y-quilha(s))/(borda(s)-quilha(s));return larg(s,Math.min(1,t))+.02;};
    for(const l of[-1,1])for(let k=0;k<8;k++){const Q=[],D=[];for(let i=0;i<=6;i++){const u=mix(-NL+.05,PC+.1,i/6),y=borda(u/NL)+.02+k*.235;if(y>alto(u/NL)+.55||(k>3&&k<6&&i>1&&i<4&&l<0))continue;Q.push(V(u,y,l*La(u,y)));D.push(V(0,0,l));}if(Q.length>1&&!(l>0&&k===6))tabua(M,Q,D,.25,.07,1,.9,r(),r()*.5);}
    for(let v=-3.4;v<3.4;v+=.26){const s=PC/NL,y0=conves(s),lm=La(PC,y0+1);if(Math.abs(v)>lm-.08||Math.abs(v-.2)<.82)continue;tabua(M,[V(PC,y0,v),V(PC,y0+CAST,v)],[V(1,0,0),V(1,0,0)],.25,.07,.9,.85,r(),r()*.5);}
    tabua(M,[V(PC,conves(PC/NL)+2.02,-.75),V(PC,conves(PC/NL)+2.02,1.15)],[V(1,0,0),V(1,0,0)],.22,.13,1,.9,.4);
    for(let k=0;k<17;k++){const y=1.5+k*.27,s=-.995,t=(y-quilha(s))/(borda(s)-quilha(s)),l=t>1?La(-NL,y):larg(s,t);if(l<.15||y>alto(-1)+.7)continue;for(const[a,b]of y>4.6&&y<5.5?[[-l,-.75],[.75,l]]:[[-l,l]])if(b-a>.1)tabua(M,[V(-NL,y,a),V(-NL-.04,y,(a+b)/2),V(-NL,y,b)],[V(-1,0,0),V(-1,0,0),V(-1,0,0)],.265,.075,.9,.85,r(),r()*.5);}
    yield;/* guarda do castelo, com balaústres, e o de proa */
    const guarda=(P_,h,p0=.42)=>{for(let i=0;i<P_.length-1;i++){const a=P_[i],b=P_[i+1],n=Math.max(1,Math.round(a.distanceTo(b)/p0));for(let k=0;k<n;k++){if(r()<.16)continue;const p=a.clone().lerp(b,k/n);roliço(M,p,p.clone().add(V((r()-.5)*.06,h,(r()-.5)*.06)),.045,.035,5,1,1,.9,0);}if(r()<.9)roliço(M,a.clone().add(V(0,h,0)),b.clone().add(V(0,h,0)),.07,.07,6,2,1,1,.02);}};
    {const y=u=>alto(u/NL)+.05,A=[];for(const u of[PC,-8.2,-10.2,-NL+.1])A.push(V(u,y(u),La(u,y(u))));const B=A.map(p=>V(p.x,p.y,-p.z)).reverse();guarda([...A,...B],.85);guarda([V(PC,y(PC),-2.6),V(PC,y(PC),2.6)],.85);}
    {const f=[];for(const u of[7.4,9,10.6,11.8])f.push(V(u,borda(u/NL)+.02,larg(u/NL,1)));guarda([...f,V(NL+.2,borda(1)+.1,0),...f.map(p=>V(p.x,p.y,-p.z)).reverse()],.6,.55);}
    /* mastros, verga, cesto, gurupés. O traquete partiu e caiu por boreste até a areia */
    const MB=V(-.7,.4,0),MT=V(-1.0,14.1,.05);roliço(M,MB,MT,.30,.15,12,12,1,1,.10);const mst=t=>MB.clone().lerp(MT,t);{const c=mst(.70);for(let k=0;k<2;k++){const R_=[.5,.82][k],y=c.y+k*.75;for(let i=0;i<12;i++){const a=i/12*2*PI,b=(i+1)/12*2*PI;if(k&&i===4)continue;roliço(M,V(c.x+Math.cos(a)*R_,y,c.z+Math.sin(a)*R_),V(c.x+Math.cos(b)*R_,y,c.z+Math.sin(b)*R_),.045,.045,5,1,1,.9,0);if(!k)roliço(M,V(c.x+Math.cos(a)*.5,y,c.z+Math.sin(a)*.5),V(c.x+Math.cos(a)*.82,y+.75,c.z+Math.sin(a)*.82),.04,.04,5,1,1,.9,0);}}for(let i=-3;i<4;i++)tabua(M,[V(c.x-.48,c.y,c.z+i*.14),V(c.x+.48,c.y,c.z+i*.14)],[V(0,1,0),V(0,1,0)],.13,.05,1,.9,.4);}
    const VE=[V(-1.35,9.0,-5.4),V(-.5,10.4,5.2)];roliço(M,VE[0],VE[1],.10,.13,8,8,1,1,.08);roliço(M,V(7.3,.8,0),V(7.5,5.0,.1),.25,.23,10,4,1,1);
    const TQ=[V(7.7,5.1,.5),V(12.2,1.1,10.6)];roliço(M,TQ[0],TQ[1],.22,.12,9,9,1,1,.10);const TV_=[V(10.0,.9,9.0),V(12.6,3.5,7.6)];roliço(M,TV_[0],TV_[1],.09,.07,7,4,1,1,.05);
    const GU=[V(9.6,4.0,0),V(17.6,7.3,.25)];roliço(M,GU[0],GU[1],.21,.10,9,7,1,1,.06);yield;
    /* cordame: ovéns com enfrechates, estais; parte rompida, com alga pendurada */
    const pend=[];const oven=(l)=>{const c=mst(.69),B_=[];for(let i=0;i<5;i++){const u=-3.6+i*1.05;B_.push(V(u,borda(u/NL)+.05,l*(larg(u/NL,1)+.18)));}const T_=B_.map((_,i)=>V(c.x+(i-2)*.05,c.y,l*.16));B_.forEach((b,i)=>{if(l>0&&i===3){corda(O,T_[i],T_[i].clone().lerp(b,.4).add(V(0,-1.2,-.5)),.022,.3);return;}corda(O,b,T_[i],.024,.05,7);});for(let k=1;k<17;k++){const t=k/18;for(let i=0;i<4;i++){if(r()<.24||l>0&&(i===3||i===2))continue;const a=B_[i].clone().lerp(T_[i],t),b=B_[i+1].clone().lerp(T_[i+1],t);corda(O,a,b,.014,.03+r()*.05,2);if(r()<.18)pend.push(a.lerp(b,.5));}}};oven(-1);oven(1);
    corda(O,mst(.72),V(NL+1.4,6.6,.12),.028,.25,12);corda(O,mst(.72),V(-NL+.2,alto(-1)+.9,1.6),.026,.5,12);corda(O,V(7.5,5,.1),GU[1],.02,.35,8);corda(O,VE[0],V(-3.4,4.4,-3.6),.02,.6,8);corda(O,VE[1],VE[1].clone().add(V(.2,-3.4,.2)),.02,0,4);corda(O,mst(.95),VE[0],.02,.1);corda(O,mst(.95),VE[1],.02,.1);
    for(let i=0;i<26;i++){const e=r()<.45?VE:r()<.6?GU:TQ;pend.push(e[0].clone().lerp(e[1],r()));}for(let i=0;i<20;i++){const u=mix(-11,11,r()),l=r()<.5?1:-1;pend.push(V(u,borda(u/NL),l*(larg(u/NL,1)+.1)));}S.pendura=pend.map(p=>p.applyMatrix4(g.matrix));
    /* carga: pipas no porão e as que rolaram pelo rombo */
    const pipa=(M_,p,ex,s)=>{const n=9,b=M_.P.length/3,Y_=ex.clone().normalize(),X=Math.abs(Y_.y)>.9?V(1,0,0):V(0,1,0).cross(Y_).normalize(),Z=Y_.clone().cross(X).normalize();const pf=[[0,-.44],[.255,-.44],[.255,-.47],[.285,-.47],[.335,-.25],[.35,0],[.335,.25],[.285,.47],[.255,.47],[.255,.44],[0,.44]];pf.forEach(([q,y],j)=>{for(let i=0;i<=n*2;i++){const a=i/(n*2)*2*PI,nn=X.clone().multiplyScalar(Math.cos(a)).addScaledVector(Z,Math.sin(a));M_.v(p.clone().addScaledVector(nn,q*s).addScaledVector(Y_,y*s),j<2?Y_.clone().negate():j>8?Y_:nn,i/(n*2)*1.4,y*.4,j<2||j>8?.5:1,.6,.4+.3*(i%2));}});for(let j=0;j<pf.length-1;j++)for(let i=0;i<n*2;i++){const a=b+j*(n*2+1)+i;M_.I.push(a,a+n*2+1,a+1,a+1,a+n*2+1,a+n*2+2);}};
    S.pipas=[];const pp=(x,y,z,ex,s)=>{pipa(M,V(x,y,z),ex,s);S.pipas.push([x,y,z,.36*s]);};for(const[x,z]of[[-4.6,-1.3],[-4.5,-.5],[-3.7,-1.25],[-5.4,-1.1],[6.0,-1.1],[6.1,-.2],[6.8,-.7]])pp(x,.78+Math.abs(z)*.18,z,V(0,1,.06),1.1);pp(-4.6,1.72,-1.0,V(1,.05,.2),1.0);
    poe(new THREE.Mesh(M.faz(),mat),g);poe(new THREE.Mesh(O.faz(),mat),g,false);yield;
    {const A=Malha(),rr=V8.rnd(55);S.soltas=[];for(let i=0;i<9;i++){const p=S.daNau3(3.6+(rr()-.4)*4,0,5.4+rr()*3.6),y=S.leito(p.x,p.z);const a=rr()*6.28;pipa(A,V(p.x,y+.26,p.z),V(Math.cos(a),(rr()-.5)*.5,Math.sin(a)),1.05);S.soltas.push([p.x,y+.26,p.z,.37]);}
      /* tábuas do rombo na areia e a âncora com a amarra */
      for(let i=0;i<14;i++){const p=S.daNau3(3.4+(rr()-.5)*9,0,4.6+rr()*6),y=S.leito(p.x,p.z),a=rr()*6.28,l=.7+rr()*1.6;const q=V(p.x+Math.cos(a)*l,0,p.z+Math.sin(a)*l);q.y=S.leito(q.x,q.z)+.05+rr()*.25;tabua(A,[V(p.x,y+.02,p.z),q],[V(0,1,0),V(0,1,0)],.26,.07,1,.9,rr());}
      const an=S.daNau3(15.5,0,-4.5),ay=S.leito(an.x,an.z);roliço(A,V(an.x,ay+.15,an.z),V(an.x+2.2,ay+1.3,an.z+.5),.09,.075,8,3,1,.5,0);{const Q=[],D=[];for(let i=0;i<=10;i++){const w=-1.15+i*.23;Q.push(V(an.x+.35-Math.cos(w)*.95+.6,ay+.25+Math.sin(w)*.75+.1,an.z+Math.sin(w)*.65));D.push(V(-Math.cos(w),Math.sin(w)*.6,Math.sin(w)*.6).normalize());}tabua(A,Q,D,.14,.13,1,.45,.2);}roliço(A,V(an.x+1.7,ay+1.0,an.z-.7),V(an.x+2.0,ay+1.25,an.z+1.5),.08,.08,6,2,1,.8,0);S.ancora=[V(an.x,ay+.15,an.z),V(an.x+2.2,ay+1.3,an.z+.5),V(an.x+.45,ay-.3,an.z-.6),V(an.x+.45,ay+1.0,an.z+.6),V(an.x+1.7,ay+1.0,an.z-.7),V(an.x+2.0,ay+1.25,an.z+1.5)];corda(A,V(an.x+2.2,ay+1.3,an.z+.5),S.daNau3(12,4.2,-.8),.045,2.2,14);
      poe(new THREE.Mesh(A.faz(),mat));}
    /* ---- a conta que barra ---- */
    const HA=[[MB,MT,.30,.15],[VE[0],VE[1],.12,.13],[TQ[0],TQ[1],.22,.13],[V(7.3,.8,0),V(7.5,5,.1),.25,.23],[GU[0],GU[1],.21,.1],[TV_[0],TV_[1],.09,.07]];
    const cap=(p,a,b,r0,r1)=>{const X=b.x-a.x,Y=b.y-a.y,Z=b.z-a.z,t=clamp(((p.x-a.x)*X+(p.y-a.y)*Y+(p.z-a.z)*Z)/(X*X+Y*Y+Z*Z),0,1);return hyp(p.x-a.x-X*t,p.y-a.y-Y*t,p.z-a.z-Z*t)-mix(r0,r1,t);};
    const cx=(p,x,y,z,mx,my,mz)=>{const a=Math.abs(p.x-x)-mx,b=Math.abs(p.y-y)-my,c=Math.abs(p.z-z)-mz;return Math.min(Math.max(a,b,c),0)+hyp(Math.max(a,0),Math.max(b,0),Math.max(c,0));};
    const OV=mst(.69),AN_=S.ancora;const naus=(a,y,b)=>{const A=a-N.a,B=b-N.b;if(A*A+B*B>484||y>-1||y<-19)return 3;const p=S.naNau3(a,y,b),s=clamp(p.x/NL,-1,1),q=quilha(s),h=borda(s),fim=Math.abs(p.x)-NL,ca=conves(s)+CAST;let m=3;
      const popa=p.x<PC+.12,yT=popa?ca+.35:h+.12,t=(p.y-q)/(h-q),lw=popa&&p.y>h?La(p.x,p.y):larg(s,clamp(t,0,1));
      /* costado: casca fina, com o rombo aberto */
      {let d=Math.abs(Math.abs(p.z)-lw)*.88-.13;d=Math.max(d,p.y-yT,q-.25-p.y,fim);if(fim>0)d=hyp(Math.max(d,0),fim);if(p.z>0){const f=1.0-rombo(p.x,p.y);d=Math.max(d,f*1.3);}if(popa&&p.z<0&&p.x>-10.6&&p.x<-8&&p.y>h+.85&&p.y<h+1.4)d=Math.max(d,.2);if(d<m)m=d;}
      /* fundo, popa e conveses */
      if(Math.abs(p.z)<lw+.3&&fim<.3){let d=Math.abs(p.y-q)-.16;d=Math.max(d,Math.abs(p.z)-Math.max(.4,larg(s,.12)));if(d<m)m=d;}
      if(Math.abs(p.z)<lw){let d=Math.abs(p.y-conves(s))-.09;d=Math.max(d,fim,Math.abs(p.z)-lw);const f=-cx(p,2.8,conves(s),0,1.5,1,1.3);d=Math.max(d,f);if(d<m)m=d;if(popa){d=Math.max(Math.abs(p.y-ca)-.09,p.x-PC,fim);if(d<m)m=d;}}
      {const l=La(-NL,p.y);let d=Math.max(Math.abs(p.x+NL)-.12,Math.abs(p.z)-l,p.y-ca-.5,1.4-p.y);if(d<m)m=d;}
      if(Math.abs(p.x-PC)<2&&p.y>1){let d=Math.max(Math.abs(p.x-PC)-.09,Math.abs(p.z)-lw,p.y-ca,conves(s)-p.y);d=Math.max(d,-cx(p,PC,conves(s)+.98,.2,1,1.02,.78));if(d<m)m=d;}
      /* guardas do castelo e da proa, a rede dos ovéns e a âncora */
      if(popa&&p.y>ca-.1&&p.y<ca+1.2){const l=La(p.x,p.y);let d=Math.min(Math.max(Math.abs(Math.abs(p.z)-l)-.06,fim,p.x-PC),Math.max(Math.abs(p.x+NL-.1)-.07,Math.abs(p.z)-l),Math.max(Math.abs(p.x-PC)-.07,Math.abs(p.z)-2.6));d=Math.max(d,p.y-ca-.95);if(d<m)m=d;}
      if(p.x>7.2&&p.y>h-.1&&p.y<h+1.2){const l=larg(s,1);let d=Math.max(Math.abs(Math.abs(p.z)-l)*.7-.06,p.x-NL-.3,7.35-p.x,p.y-h-.66);if(d<m)m=d;}
      if(p.y>3.6&&p.y<11&&p.x>-4.4&&p.x<1.4){const t=clamp((p.y-3.9)/(OV.y-3.9),0,1),l=p.z>0?1:-1;let d=Math.max((Math.abs(p.z-l*mix(3.92,.16,t))*.90-.05),mix(-3.7,OV.x-.12,t)-p.x,p.x-mix(l>0?-1.4:.7,OV.x+.12,t),p.y-OV.y);if(d<m)m=d;}
      {const q=p.set(a,y,b);let d=cap(q,AN_[0],AN_[1],.09,.08);if(d<m)m=d;d=cap(q,AN_[2],AN_[3],.12,.12);if(d<m)m=d;d=cap(q,AN_[4],AN_[5],.09,.09);if(d<m)m=d;S.naNau3(a,y,b);}
      for(const k of HA){const d=cap(p,k[0],k[1],k[2],k[3]);if(d<m)m=d;}{const c=mst(.7),d=Math.max(hyp(p.x-c.x,p.z-c.z)-.8,Math.abs(p.y-c.y-.3)-.42);if(d<m)m=d;}
      for(const k of S.pipas){const d=hyp(p.x-k[0],(p.y-k[1])*.8,p.z-k[2])-k[3];if(d<m)m=d;}for(const k of S.soltas){const d=hyp(a-k[0],y-k[1],b-k[2])-k[3];if(d<m)m=d;}return m;};
    S.contas.push(naus);
    /* a câmara de popa guardou ar no canto mais alto */
    {const c=S.daNau3(-9.3,conves(-.75)+CAST-.1,0);S.bolsas.push({nome:'nau',dentro:(a,b)=>{const p=S.naNau3(a,c.y-.4,b);return p.x<PC-.2&&p.x>-NL+.3&&Math.abs(p.z)<2.9;},y:c.y-.62,t:c.y+.9});}};

  /* ================= OSSADA ================= */
  const ossada=function*(mat){const E=L.escuro,M=Malha(),r=V8.rnd(818),g0=.5,c=Math.cos(g0),s=Math.sin(g0),pt=(u,h,v)=>{const a=E.a+u*c-v*s,b=E.b+u*s+v*c;return V(a,S.leito(E.a+u*c,E.b+u*s)+h,b);};S.ossos=[];
    const tubo=(Q,R_,k=6)=>{const b=M.P.length/3;Q.forEach((p,i)=>{const T=Q[Math.min(Q.length-1,i+1)].clone().sub(Q[Math.max(0,i-1)]).normalize(),X=(Math.abs(T.y)>.9?V(1,0,0):V(0,1,0)).cross(T).normalize(),Z=T.clone().cross(X);for(let j=0;j<=k;j++){const w=j/k*2*PI,n=X.clone().multiplyScalar(Math.cos(w)).addScaledVector(Z,Math.sin(w));M.v(p.clone().addScaledVector(n,R_(i/(Q.length-1))),n,j/k,i*.2,.85,.9,.5);}});for(let i=0;i<Q.length-1;i++)for(let j=0;j<k;j++){const a=b+i*(k+1)+j;M.I.push(a,a+1,a+k+1,a+1,a+k+2,a+k+1);}for(let i=0;i<Q.length-1;i++)S.ossos.push([Q[i],Q[i+1],R_(i/(Q.length-1))]);};
    for(let i=0;i<30;i++){const u=-7+i*.62,k=ss(-8,-2,u)*ss(13,4,u)*.7+.35,p=pt(u,.45+k*.35-.02*i,Math.sin(i*.35)*.14);tubo([p.clone().add(V(-.17*c,0,-.17*s)),p,p.clone().add(V(.17*c,0,.17*s))],t=>.17*k+.05*Math.abs(t-.5)*2*k,8);tubo([p,p.clone().add(V((r()-.5)*.1,.55*k+.08,(r()-.5)*.1))],t=>.07*(1-t*.6),4);for(const l of[-1,1])tubo([p,p.clone().add(V(-l*s*.55*k,.05,l*c*.55*k))],t=>.06*(1-t*.6),4);}
    for(let i=0;i<11;i++)for(const l of[-1,1]){if(i===4&&l>0||i===8&&l<0)continue;const u=-5.4+i*.86,k=1-Math.pow((i-4.5)/8,2),cai=(r()-.5)*.5,Q=[];for(let j=0;j<=8;j++){const w=j/8,a=w*2.25;Q.push(pt(u+w*.7+cai*w,.75+Math.sin(a)*2.3*k*(1-.12*r()*w),l*(.15+(1-Math.cos(a))*1.05*k)));}tubo(Q,t=>.085*(1-.55*t)+.02,6);}
    /* crânio: a quilha do focinho e as duas mandíbulas em arco, pousadas na areia */
    tubo([pt(-7.4,.75,0),pt(-8.6,.95,0),pt(-10.2,.75,.05),pt(-12.4,.35,.1)],t=>mix(.72,.13,Math.pow(t,.7)),10);for(const l of[-1,1]){tubo([pt(-7.7,.6,l*.7),pt(-9.3,.3,l*1.45),pt(-11.2,.18,l*1.15),pt(-12.9,.14,l*.28)],t=>.17*(1-t*.5),7);tubo([pt(-7.3,.9,l*.2),pt(-7.7,1.0,l*.9),pt(-8.2,.7,l*1.2)],t=>.24*(1-t*.5),7);}
    poe(new THREE.Mesh(M.faz(),mat));S.contas.push((a,y,b)=>{if(hyp(a-E.a,b-E.b)>17||y>-22)return 3;let m=3;for(const o of S.ossos){const p=o[0],q=o[1],X=q.x-p.x,Y=q.y-p.y,Z=q.z-p.z,t=clamp(((a-p.x)*X+(y-p.y)*Y+(b-p.z)*Z)/(X*X+Y*Y+Z*Z||1),0,1),d=hyp(a-p.x-X*t,y-p.y-Y*t,b-p.z-Z*t)-o[2];if(d<m)m=d;}return m;});yield;};

  /* ================= CHÃO DE PERTO ================= */
  /* o leito fino, em quadros de 20 m: areia com marca de onda, concha e cascalho nas beiras da rota, escuro no fundo */
  S.quadros=new Map();const TQ=20;let mCh=null;
  const matChao=()=>{const m=new THREE.MeshLambertMaterial({color:0xffffff,vertexColors:true});m.userData.v8a=true;m.defines={...m.defines,AG_FOTO:''};m.onBeforeCompile=s=>{Object.assign(s.uniforms,S.uni,{tA:{value:TX.areia[0]},tN:{value:TX.areia[1]},tB:{value:TX.concha[0]},tM:{value:TX.concha[1]}});
      s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 sP,sN;').replace('#include <begin_vertex>','#include <begin_vertex>\nsP=(modelMatrix*vec4(position,1.)).xyz;sN=normal;');
      s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 sP,sN;uniform sampler2D tA,tN,tB,tM;uniform float suAmb;vec3 eN;').replace('#include <color_fragment>',`{vec2 w=sP.xz;float n1=agN(w*.055),n2=agN(w*.33+5.),n3=agN(w*1.7);mat2 R=mat2(.788,.616,-.616,.788);
        float q=smoothstep(.42,.58,n1);vec3 a=mix(texture2D(tA,w*.23).rgb,texture2D(tA,R*w*.17+.3).rgb,q);a=mix(vec3(dot(a,vec3(.33))),a,.6)*vec3(1.95,1.86,1.62);vec2 nx=mix(texture2D(tN,w*.23).xy,texture2D(tN,R*w*.17+.3).xy,q)*2.-1.;
        /* marca de onda: some no fundo e na encosta */float d=length(cameraPosition-sP),f=w.x*.35+w.y*1.9+n1*9.+n2*2.2,rp=sin(f*2.6),ra=smoothstep(.62,.9,vColor.g)*smoothstep(.9,.985,sN.y)*smoothstep(26.,8.,d);nx+=normalize(vec2(.35,1.9))*cos(f*2.6)*.34*ra;a*=1.+rp*.10*ra;
        vec3 b=texture2D(tB,w*.42).rgb;b=mix(vec3(dot(b,vec3(.33))),b,.7)*vec3(1.30,1.26,1.12);float k=smoothstep(.30,.62,vColor.r+(n2-.5)*.7+(n3-.5)*.25);vec3 e=mix(a,b,k);nx=mix(nx,(texture2D(tM,w*.42).xy*2.-1.)*1.5,k);
        e=mix(e,e*vec3(.52,.55,.40),smoothstep(.45,.8,vColor.b+(n2-.5)*.5)*.8);e*=.80+.42*n1;eN=vec3(nx.x,0.,nx.y);diffuseColor.rgb*=e;}`).replace('#include <normal_fragment_maps>','normal=normalize(normal+(viewMatrix*vec4(eN,0.)).xyz*.6);').replace('#include <aomap_fragment>','reflectedLight.indirectDiffuse+=diffuseColor.rgb*suAmb;');};m.customProgramCacheKey=()=>'submerso-chao';return m;};
  const quadro=(i,j)=>{const n=20,h=TQ/n,P=[],N=[],C=[],I=[],H=[];for(let q=-1;q<=n+1;q++)for(let p=-1;p<=n+1;p++){const[X,Z]=S.mapa(i*TQ+p*h,j*TQ+q*h);const[cu_,cv_]=S.noClaustro(i*TQ+p*h,j*TQ+q*h);/* a rampa até o piso da cripta fica escondida atrás das paredes dela */H.push(cu_>-13.9&&cu_<-1.1&&cv_>-10.5&&cv_<2.1?-18.6:groundH(X,Z)-S.MAR);}const w=n+3;for(let q=0;q<=n;q++)for(let p=0;p<=n;p++){const o=(q+1)*w+p+1,a=i*TQ+p*h,b=j*TQ+q*h,x=(H[o-1]-H[o+1])/(2*h),z=(H[o-w]-H[o+w])/(2*h),l=hyp(x,1,z),ro=S.rota(a,b);P.push(a,H[o],b);N.push(x/l,1/l,z/l);
        const pe=clamp(1-S.obra(a,H[o]+.5,b)/2.4,0,1);C.push(clamp(ss(3,8,ro)*.45+pe*.6+ss(.1,.35,1-1/l)*.4,0,1),ss(12,2,ro)*.5+.5,ss(2.5,9,ro)*(b<112&&b>30?.9:.35)+ss(-20,-27,H[o])*.5);}
    for(let q=0;q<n;q++)for(let p=0;p<n;p++){const a=q*(n+1)+p;I.push(a,a+n+1,a+1,a+1,a+n+1,a+n+2);}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setIndex(I);g.computeBoundingSphere();const m=new THREE.Mesh(g,mCh);m.receiveShadow=true;m.userData.keep=true;raiz.add(m);return m;};
  /* um quadro novo por vez, o mais perto primeiro */
  S.chaoPerto=(a,b,R=62)=>{let f=null,d0=1e9;for(let j=Math.floor((b-R)/TQ);j<=Math.floor((b+R)/TQ);j++)for(let i=Math.floor((a-R)/TQ);i<=Math.floor((a+R)/TQ);i++){const d=hyp((i+.5)*TQ-a,(j+.5)*TQ-b),k=i+','+j;if(d>R+8||S.quadros.has(k))continue;if(d<d0){d0=d;f=[k,i,j];}}if(f){const m=quadro(f[1],f[2]);S.quadros.set(f[0],{m,a:(f[1]+.5)*TQ,b:(f[2]+.5)*TQ});}
    for(const[k,q]of S.quadros){const d=hyp(q.a-a,q.b-b);if(d>R+70){raiz.remove(q.m);q.m.geometry.dispose();S.quadros.delete(k);}else q.m.visible=d<R+16;}return!!f;};

  /* ================= A OBRA, AOS POUCOS ================= */
  let obra=null,fase=0;const tudo=function*(){mCh=matChao();const p=materia('pedra'),c=materia('cantaria'),m=materia('madeira',{dois:1}),o=materia('osso',{dois:1});S.M={p,c,m,o};yield*rochas(p);yield*claustro(c);yield*nau(m,o);yield*ossada(o);S.pedraPronta=true;if(S.vida)yield*S.vida();};
  let pTx=null;const pedeTx=S.pedeTx=()=>pTx||(pTx=abreTx());S.pronta=()=>fase===3;S.comeca=()=>{if(fase)return;fase=1;pedeTx().then(()=>{fase=2;}).catch(e=>{console.error('Fundo do Seixo: '+e.message);S.erro=e.message;});};
  S.avanca=ms=>{if(fase!==2)return;obra=obra||tudo();const t=performance.now();while(performance.now()-t<ms){const u=performance.now(),f=obra.next().done;if(S.passos)S.passos.push([performance.now()-u,S.pecas.length,S.grades.length,(S.quadros||0)&&S.contagem||0]);if(f){fase=3;break;}}};
}
