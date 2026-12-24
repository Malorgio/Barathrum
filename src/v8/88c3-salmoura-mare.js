/* ---------- V8.43e — A MARÉ DE SALMOURA ----------
   Uma cheia e uma vazante por dia, 25 cm para cima e para baixo: sobe das 5 às 9, fica cheia até as 15, desce
   até as 19 e passa a noite baixa. É só função da hora: dormir, viajar e carregar o save caem na altura certa.
   A água do lago, os barcos parados e o som do píer leem daqui; o barco do rio (89h) só sai com ela correndo. */
{
  const S=V8.salmoura,{ss}=V8,hyp=Math.hypot,A=S.P.N.mare,Y0=S.P.AGUA;
  const cheia=h=>ss(5,9,h)*(1-ss(15,19,h));/* 0 vazia, 1 cheia */
  const M=S.mare={q:0,y:-A,cheia,diz:h=>h>=5&&h<9?'subindo':h>=15&&h<19?'descendo':'parada'};
  const poe=()=>{const q=cheia(dayCycle.hour),y=(2*q-1)*A;M.q=q;if(Math.abs(y-M.y)<.0004&&M.ok)return;M.ok=1;M.y=y;S.U.mare.value=y;S.K.poeMare(y);const m=V8.lagoSul;if(m){m.position.y=Y0+y;m.updateMatrix();m.updateMatrixWorld(true);}};
  /* a água: a malha é uma só para o lago inteiro e o desenho de 11 m virava borrão visto da tábua. Três tamanhos de onda,
     o miúdo some ao longe, cor de lodo olhando para baixo, e os lampiões mais próximos riscam o espelho. */
  const onda=()=>{/* relevo que se repete sem emenda: 46 ondas de rumo e tamanho sorteados, inteiras no quadro */const n=256,H=new Float32Array(n*n),R=V8.rnd?V8.rnd(7717):Math.random,G=new Uint8Array(n*n*4),TAU=6.2832;
    for(let w=0;w<46;w++){const g=2+Math.pow(R(),1.7)*20,a=R()*TAU,i=Math.round(Math.cos(a)*g),j=Math.round(Math.sin(a)*g),l=hyp(i,j)||1,f=R()*TAU,A=1/Math.pow(l,1.15),cx=new Float32Array(n),sx=new Float32Array(n);if(!i&&!j)continue;for(let x=0;x<n;x++){cx[x]=Math.cos(i*x/n*TAU);sx[x]=Math.sin(i*x/n*TAU);}
      for(let y=0;y<n;y++){const c=Math.cos(j*y/n*TAU+f)*A,s=Math.sin(j*y/n*TAU+f)*A;for(let x=0;x<n;x++)H[y*n+x]+=cx[x]*s+sx[x]*c;}}
    let mx=0;const dx=new Float32Array(n*n),dy=new Float32Array(n*n);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const k=y*n+x;dx[k]=H[y*n+(x+1)%n]-H[y*n+(x+n-1)%n];dy[k]=H[(y+1)%n*n+x]-H[(y+n-1)%n*n+x];mx=Math.max(mx,Math.abs(dx[k]),Math.abs(dy[k]));}
    for(let k=0;k<n*n;k++){G[k*4]=127.5+dx[k]/mx*127;G[k*4+1]=127.5+dy[k]/mx*127;G[k*4+2]=255;G[k*4+3]=255;}const t=new THREE.DataTexture(G,n,n);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.generateMipmaps=true;t.anisotropy=8;t.needsUpdate=true;return t;};
  if(V8.lagoSul){const m=V8.lagoSul.material;const on=m.normalMap=onda();const NL=S.U.luz.value.length;m.onBeforeCompile=s=>{s.uniforms.uT=S.U.t;s.uniforms.lz=S.U.luz;s.uniforms.uFo=S.U.noite;s.uniforms.uJ=V8.salJ;
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWq;').replace('#include <begin_vertex>','#include <begin_vertex>\nvWq=(modelMatrix*vec4(position,1.)).xyz;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
      varying vec3 vWq;uniform float uT,uFo,uJ;uniform vec4 lz[${NL}];vec3 Nq;`)
     .replace('#include <normal_fragment_maps>',`{vec2 p=vWq.xz;float d=length(vViewPosition),k=exp(-d*.030),j=exp(-d*.0075);
      vec2 a=texture2D(normalMap,p*.055+vec2(uT*.006,uT*.004)).xy-.5,b=texture2D(normalMap,mat2(.80,.60,-.60,.80)*p*.17+vec2(-uT*.013,uT*.010)).xy-.5,c=texture2D(normalMap,mat2(.42,-.91,.91,.42)*p*.52+vec2(uT*.026,uT*.031)).xy-.5;
      vec2 q=a*.16+b*.30*j+c*.34*k;Nq=normalize(vec3(q.x,1.,q.y));normal=normalize((viewMatrix*vec4(Nq,0.)).xyz);}`)
     .replace('#include <emissivemap_fragment>',`{vec3 V=normalize(cameraPosition-vWq);float f=pow(1.-max(dot(V,Nq),0.),4.);diffuseColor.rgb=mix(vec3(.020,.026,.021),diffuseColor.rgb,f);diffuseColor.a=mix(.90,.97,f);
      if(uJ>.5&&uFo>.01){vec3 R=reflect(-V,Nq),W=vWq-vec3(${S.OX.toFixed(1)},${Y0.toFixed(1)},${S.OZ.toFixed(1)}),s=vec3(0.);for(int i=0;i<${NL};i++){vec3 D=lz[i].xyz-W;float r=length(D);s+=lz[i].w*pow(max(dot(R,D/r),0.),260.)*smoothstep(60.,12.,r);}totalEmissiveRadiance+=s*vec3(1.,.44,.13)*uFo*.85*(.25+f);}}`);};
   m.customProgramCacheKey=()=>'lagoSal';m.needsUpdate=true;
   /* salmoura dos tanques: três tons, do ralo ao quase sal, 7 cm sobre a crosta. Não segue a maré: o dique segura. Um desenho só. */
   const P=[],C=[],TOM=[[.040,.044,.026],[.075,.050,.030],[.115,.060,.046]];for(const q of S.P.SAL.tq){if(q.morto)continue;const t=TOM[Math.min(2,(q.i*.32+q.j*.22)|0)];for(const i of[0,2,1,0,3,2]){P.push(q.P[i][0],q.h+.075,q.P[i][1]);C.push(...t);}}
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(P.map((_,i)=>i%3===1?1:0),3));
   const w=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.10,transparent:true,depthWrite:false,side:THREE.DoubleSide,envMapIntensity:1.5});w.userData.v8a=true;
   w.onBeforeCompile=s=>{s.uniforms.uT=S.U.t;s.uniforms.nOn={value:on};s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWq;').replace('#include <begin_vertex>','#include <begin_vertex>\nvWq=(modelMatrix*vec4(position,1.)).xyz;');
     s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vWq;uniform float uT;uniform sampler2D nOn;vec3 Nq;')
      .replace('#include <normal_fragment_maps>','{vec2 p=vWq.xz,q=(texture2D(nOn,p*.21+uT*.008).xy-.5)*.05+(texture2D(nOn,p.yx*.6-uT*.012).xy-.5)*.05*exp(-length(vViewPosition)*.04);Nq=normalize(vec3(q.x,1.,q.y));normal=normalize((viewMatrix*vec4(Nq,0.)).xyz);}')
      .replace('#include <emissivemap_fragment>','{float f=pow(1.-max(dot(normalize(cameraPosition-vWq),Nq),0.),3.);diffuseColor.a=mix(.42,.95,f);}');};w.customProgramCacheKey=()=>'tanqueSal';
   const o=new THREE.Mesh(g,w);o.name='salmouraTanques';o.renderOrder=2;o.receiveShadow=true;o.userData.keep=true;S.grupo.add(o);o.updateMatrixWorld(true);S.tanques=o;}
  poe();const _tw=V8.tickWorld;V8.tickWorld=function(dt){poe();_tw(dt);};
}
