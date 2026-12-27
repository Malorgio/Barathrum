/* ---------- V8.89zh6 — MORVIEL: A MONTANHA, A LAVA E O BASALTO ----------
   A forma vem de previas/morviel/terra.js. Aqui entra o que se vê dela: camadas de escória e enxofre na montanha, o rio de
   pedra em blocos, as colunas de basalto da garganta, o vapor e a fumaça que se deita com o vento. */
if(V8.MORV){
  const Q=V8.morviel,T=Q.T,V=T.V,{ss,mix,clamp,noise,fbm}=V8,hyp=Math.hypot,PI=Math.PI,cos=Math.cos,sin=Math.sin,max=Math.max,min=Math.min;
  let sd=977;const R=()=>{sd=(sd*16807)%2147483647;return sd/2147483647;};
  const tx=(n,c)=>{const t=new THREE.TextureLoader().load(ILHA_TEX[n]||V8_TEX[n]);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;if(c)t.colorSpace=THREE.SRGBColorSpace;return t;};
  Q.montanha=()=>{const raiz=Q.raiz,U={t:V8.uTime,hor:V8.aerial.hor,nz:{value:V8.noiseTex},noite:Q.UF.noite};
    const foto=tx('chao4-c',1),rel=tx('chao4-n');
    /* rocha partida, fotografada; a foto entra por três lados do mundo, em duas escalas, e só dá o grão: a cor é da montanha */
    const pedra=(n,k,cor)=>{const m=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.95,map:foto,normalMap:n==='monte'?null:rel,name:'morviel-'+n});m.normalScale.set(k,k);const loc=n==='bloco'||n==='basalto';m.onBeforeCompile=s=>{if(!loc)s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vRP,vRN;').replace('#include <begin_vertex>','#include <begin_vertex>\nvRP=position;vRN=normal;');if(!loc)s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vRP,vRN;float lz(sampler2D m,vec2 u){return dot(texture2D(m,u).rgb,vec3(.33))/.154;}');s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',loc?`float g1=dot(texture2D(map,vMapUv).rgb,vec3(.33))/.154;diffuseColor.rgb*=clamp(mix(1.,g1,.75),.3,2.);`:`vec3 pw=pow(abs(normalize(vRN)),vec3(4.));pw/=pw.x+pw.y+pw.z;float ea=${n==='monte'?'.085':'.21'},g1=lz(map,vRP.zy*ea)*pw.x+lz(map,vRP.xz*ea)*pw.y+lz(map,vRP.xy*ea)*pw.z,g2=lz(map,vRP.zy*ea*.21+.3)*pw.x+lz(map,vRP.xz*ea*.21+.3)*pw.y+lz(map,vRP.xy*ea*.21+.3)*pw.z;diffuseColor.rgb*=clamp(mix(1.,g1,.80),.25,2.)*clamp(mix(1.,g2,.60),.45,1.7)*${cor};`);};m.customProgramCacheKey=()=>'morvT'+n;return m;};
    const poe=(g,m,s=true)=>{const o=new THREE.Mesh(g.build?g.build(true):g,m);o.name=m.name;o.userData={keep:true};o.castShadow=s;o.receiveShadow=true;o.matrixAutoUpdate=false;raiz.add(o);return o;};
    /* ---- a montanha: malha em leque, mais fina na borda ---- */
    {const NA=256,RR=[];for(let i=0;i<=8;i++)RR.push(20+i*3.4);for(let r=50;r<104;r+=2.3)RR.push(r);for(let r=104,q=2.5;r<252;q*=1.035,r+=q)RR.push(r);RR.push(254);const g=new V8Geo(),n=RR.length;
      for(let j=0;j<n;j++)for(let i=0;i<=NA;i++){const a=i/NA*2*PI,r=RR[j],x=V.x+cos(a)*r,z=V.z+sin(a)*r,y=groundH(x,z),b=T.beirada(a),e=1.6,gx=(groundH(x+e,z)-groundH(x-e,z))/(2*e),gz=(groundH(x,z+e)-groundH(x,z-e))/(2*e),sl=hyp(gx,gz);
        const w=fbm(x*.021+4,z*.021,3),q=y/9.5+w*3.2+a*.6,f=q-Math.floor(q),k=Math.floor(q),fa=noise(k*7.3,2),lit=ss(.62,1.05,sl);
        let c=[.044,.040,.037];const cam=fa>.74?[.092,.058,.045]:fa>.45?[.078,.070,.060]:fa>.25?[.058,.045,.040]:[.030,.028,.028];const kc=lit*ss(0,.16,f)*ss(1,.80,f)*(.35+.9*noise(x*.035+8,z*.035));c=c.map((v,m)=>mix(v,cam[m],min(1,kc*.8)));
        /* cinza assentada onde a encosta deixa, e no fundo das ravinas */const cz=ss(.75,.40,sl+(noise(x*.09,z*.09)-.5)*.35);c=c.map((v,m)=>mix(v,[.076,.071,.064][m],cz*.8));
        /* enxofre: na borda, junto da brecha e do cone filho */const en=max(Math.exp(-(((r-b)/13)**2))*ss(.50,.66,fbm(x*.05+9,z*.05+3,3)),Math.exp(-(((hyp(x-T.FI.x,z-T.FI.z)-T.FI.r)/7)**2))*ss(.42,.6,noise(x*.13,z*.13)));c=c.map((v,m)=>mix(v,[.185,.165,.080][m],en*.62));
        /* dentro da cratera a pedra foi cozida: vermelha em cima, pálida em baixo */if(r<b){const t=ss(V.fundo,V.fundo+75,y);c=c.map((v,m)=>mix(v,mix([.095,.080,.066][m],[.105,.056,.042][m],t),.6*(.5+noise(x*.07,z*.07))));}
        if(T.lava(x,z)[0]<0)c=[.026,.024,.025];const o=.8+.45*noise(x*.16,z*.16);g.v(x,y+.12-3.5*ss(240,254,r),z,-gx,1,-gz,(a*95+w*4)/8,(r+y*.8)/8,c.map(v=>v*o));}
      for(let j=0;j<n-1;j++)for(let i=0;i<NA;i++){const k=j*(NA+1)+i;g.q(k,k+1,k+NA+2,k+NA+1);}poe(g,pedra('monte',1.1,'1.'));}
    /* ---- o rio de pedra ---- */
    {const L=T.LV,P=[];for(let i=1;i<L.length;i++){const a=L[i-1],b=L[i],l=hyp(b[0]-a[0],b[1]-a[1]),n=Math.ceil(l/2.1);for(let k=0;k<n;k++)P.push([mix(a[0],b[0],k/n),mix(a[1],b[1],k/n)]);}{const a=L[L.length-1],b=L[L.length-2],l=hyp(a[0]-b[0],a[1]-b[1]);for(let k=0;k<17;k++)P.push([a[0]+(a[0]-b[0])/l*k*2,a[1]+(a[1]-b[1])/l*k*2]);}
      const N=P.map((p,i)=>{const a=P[max(0,i-6)],b=P[min(P.length-1,i+6)],l=hyp(b[0]-a[0],b[1]-a[1]);return[-(b[1]-a[1])/l,(b[0]-a[0])/l];}),W=20,g=new V8Geo();
      for(let i=0;i<P.length;i++)for(let k=-W;k<=W;k++){const w=k*2,x=P[i][0]+N[i][0]*w,z=P[i][1]+N[i][1]*w,q=T.lava(x,z),d=q[0],bl=noise(x*.55,z*.55),y=groundH(x,z)+(d<0?.15+bl*.75:-min(2.5,d*1.6)-.1),fe=ss(-5,-1,d),o=.62+.75*noise(x*.33+5,z*.33);
        let c=[.030,.028,.030];c=c.map((v,m)=>mix(v,[.060,.043,.034][m],fe*.6*noise(x*.12,z*.12)+.25*ss(.62,.8,fbm(x*.03,z*.03,3))));/* líquen e cinza em cima, onde esfriou primeiro */c=c.map((v,m)=>mix(v,[.074,.073,.063][m],.45*ss(.55,.75,fbm(x*.045+20,z*.045,3))*ss(-3,-9,d)));g.v(x,y,z,0,1,0,x/5,z/5,c.map(v=>v*o));}
      const M=2*W+1;for(let i=0;i<P.length-1;i++)for(let k=0;k<2*W;k++){const a=i*M+k;g.q(a,a+M,a+M+1,a+1);}const m=pedra('lava',1.5,'1.');m.roughness=.8;m.side=THREE.DoubleSide;poe(g,m);
      /* blocos soltos na crosta e na frente que entrou na água */
      const ic=new THREE.IcosahedronGeometry(1,1),p=ic.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=.72+.55*noise(x*1.9+7,y*1.9+z*2.3);p.setXYZ(i,x*k,y*k*.8,z*k);}ic.computeVertexNormals();ic.setAttribute('color',new THREE.Float32BufferAttribute(new Float32Array(p.count*3).fill(1),3));
      const B=[];for(let t=0;t<5200&&B.length<760;t++){const i=(R()*P.length)|0,w=(R()-.5)*66,x=P[i][0]+N[i][0]*w,z=P[i][1]+N[i][1]*w,q=T.lava(x,z);if(q[0]>2.5||q[0]<-9&&R()<.75||Q.naVia1(Q.VIA[Q.VIA.length-1],x,z,8)[0]<3)continue;const s=.45+R()*R()*(q[1]>.86?2.6:1.9);B.push([x,groundH(x,z)+.1,z,s]);if(s>1.1)V8.muro(x-.05,z,x+.05,z,s*.62);}
      const I=new THREE.InstancedMesh(ic,pedra('bloco',1.4,'1.'),B.length),D=new THREE.Object3D(),C=new THREE.Color();B.forEach(([x,y,z,s],i)=>{D.position.set(x,y,z);D.rotation.set(R()*6,R()*6,R()*6);D.scale.set(s*(.8+R()*.6),s*(.7+R()*.5),s);D.updateMatrix();I.setMatrixAt(i,D.matrix);const o=.022+R()*.026;I.setColorAt(i,C.setRGB(o*1.05,o*.97,o));});I.name='morviel-blocos';I.userData={keep:true};I.castShadow=I.receiveShadow=true;I.computeBoundingSphere();raiz.add(I);}
    /* ---- basalto em colunas: a garganta, as pontas e as pedras da água ---- */
    {const g=new THREE.CylinderGeometry(1,1,1,6,1).toNonIndexed();g.translate(0,-.5,0);g.computeVertexNormals();{const n=g.attributes.position.count;g.setAttribute('color',new THREE.Float32BufferAttribute(new Float32Array(n*3).fill(1),3));}
      const L=[],s=2.05,PT=Q.PL.PONTE,ponta=[[6114,-437,19],[6294,-404,17],[6416,-380,15],[6040,-450,12]],eixo=(x,z)=>{const l=hyp(PT.b[0]-PT.a[0],PT.b[1]-PT.a[1]);return Math.abs(-(x-PT.a[0])*(PT.b[1]-PT.a[1])+(z-PT.a[1])*(PT.b[0]-PT.a[0]))/l;};
      const tenta=(x0,z0,x1,z1,f)=>{for(let j=0,z=z0;z<z1;z+=s*.866,j++)for(let x=x0+(j%2)*s/2;x<x1;x+=s){const X=x+(R()-.5)*.35,Z=z+(R()-.5)*.35;f(X,Z);}};
      const poe1=(x,z,to)=>{L.push([x,z,to,1.09+R()*.13]);};
      const naMargem=(x,z,k)=>{const d=T.agua(x,z)[0];if(d<-3.2||d>7.5||R()>k)return;const e=2,gx=T.agua(x+e,z)[0]-T.agua(x-e,z)[0],gz=T.agua(x,z+e)[0]-T.agua(x,z-e)[0],l=hyp(gx,gz)||1,alt=groundH(x+gx/l*(9-d),z+gz/l*(9-d)),pa=Math.round((noise(x*.16+3,z*.16)*1.6+R()*.5)*2)/2;/* grupos de colunas partidas na mesma altura */
        const to=d>4.5?groundH(x,z)+.15+R()*.5:mix(-6.4,alt+.4,ss(-3.4,3.6,d+pa-1));if(to>-6.8)poe1(x,z,to);};
      tenta(6560,-312,6704,-206,(x,z)=>{if(T.garganta(x)>.28)naMargem(x,z,1);});for(const[a,b,r]of ponta)tenta(a-r,b-r,a+r,b+r,(x,z)=>{if(hyp(x-a,z-b)<r&&eixo(x,z)>6.2&&Q.naVia1(Q.VIA[Q.VIA.length-1],x,z,8)[0]>2)naMargem(x,z,ss(r,r*.55,hyp(x-a,z-b)));});
      for(const[a,b,r]of T.ILHOTA){tenta(a-r,b-r,a+r,b+r,(x,z)=>{const d=hyp(x-a,z-b);if(d<r*(.8+.35*noise(x*.3,z*.3)))poe1(x,z,-6.3+Math.pow(1-d/r*.85,.8)*(r*1.25)+Math.round(noise(x*.35+a,z*.35)*5)*.55);});V8.muro(a-.1,b,a+.1,b,r*.86);}
      const mt=pedra('basalto',.8,'1.'),I=new THREE.InstancedMesh(g,mt,L.length),D=new THREE.Object3D(),C=new THREE.Color();L.forEach(([x,z,y,r],i)=>{const h=y+13;D.position.set(x,y,z);D.rotation.set((noise(x*.05,z*.05)-.5)*.12,R()*.25,(noise(x*.05+7,z*.05)-.5)*.12);D.scale.set(r,h,r);D.updateMatrix();I.setMatrixAt(i,D.matrix);const o=.050+.030*R()+.02*noise(x*.1,z*.1);I.setColorAt(i,C.setRGB(o*1.02,o,o*.98));});I.name='morviel-basalto';I.userData={keep:true};I.castShadow=I.receiveShadow=true;I.computeBoundingSphere();raiz.add(I);Q.colunas=L.length;}
    /* ---- fumaça e vapor: bolas de fumo que saem em golfadas, rolam, abrem e se deitam para o leste ---- */
    {const P=[],n=74;for(let i=0;i<n;i++)P.push([V.x+(R()-.5)*26,V.fundo+34,V.z+(R()-.5)*26,1,(Math.floor(i/n*9)+R()*.62)/9,0]);
      const bo=(x,z,s,k)=>{const y=groundH(x,z);for(let i=0;i<k;i++)P.push([x,max(y,-5.8),z,s,(i+R()*.6)/k,1]);};
      /* a água morna do fundo do Braço, as fendas da encosta e o cone filho */bo(5946,-412,.055,7);bo(5976,-424,.05,7);bo(5962,-406,.04,6);bo(5985,-444,.045,6);bo(T.FI.x,T.FI.z,.12,9);for(const[a,r]of[[-.55,92],[-1.25,88],[-.2,118],[.45,104],[-1.02,138]])bo(V.x+cos(a)*r,V.z+sin(a)*r,.07,6);
      const g=new THREE.InstancedBufferGeometry(),b=new THREE.PlaneGeometry(1,1);g.setIndex(b.index);g.setAttribute('position',b.attributes.position);g.setAttribute('uv',b.attributes.uv);g.setAttribute('org',new THREE.InstancedBufferAttribute(new Float32Array(P.flatMap(p=>p.slice(0,4))),4));g.setAttribute('fz',new THREE.InstancedBufferAttribute(new Float32Array(P.flatMap(p=>[p[4],p[5]])),2));g.instanceCount=P.length;
      const m=new THREE.ShaderMaterial({name:'fumo',transparent:true,depthWrite:false,uniforms:U,vertexShader:`attribute vec4 org;attribute vec2 fz;uniform float t;varying vec2 v;varying float a,r,y,bra,gi;
        void main(){v=uv;bra=fz.y;float q=fract(fz.x+t*mix(.0062,.055,bra));r=fz.x*91.7+org.x*.3;y=q;float S=org.w;
          /* sobe depressa e perde força: aí o vento manda */
          float su=230.*(1.-exp(-q*3.4)),ve=520.*q*q+40.*q;vec3 c=org.xyz+S*vec3(ve+sin(r)*(6.+q*46.),su+cos(r*2.3)*(3.+q*24.),-.36*ve+cos(r*1.7)*(6.+q*46.));
          a=smoothstep(0.,.05,q)*(1.-smoothstep(.38,1.,q));float s=S*mix(44.,235.,pow(q,.72))*(.8+.4*fract(r*3.1));gi=r+t*.02*(mod(floor(r*3.),2.)*2.-1.);vec4 w=viewMatrix*vec4(c,1.);w.xy+=position.xy*s;gl_Position=projectionMatrix*w;}`,
        fragmentShader:`uniform sampler2D nz;uniform vec3 hor;uniform float t,noite;varying vec2 v;varying float a,r,y,bra,gi;
        void main(){vec2 p=v-.5,k=mat2(cos(gi),sin(gi),-sin(gi),cos(gi))*p;float d=length(p)*2.,n=texture2D(nz,k*.34+vec2(r*.137,r*.071)).r*.62+texture2D(nz,k*.95+vec2(r*.31,t*.0035)).r*.38,o=smoothstep(.95,.42,d+(n-.5)*1.5)*a;if(o<.004)discard;
          /* luz de cima e da esquerda: cada golfada tem volume */
          float lu=clamp(.52+p.y*.95-p.x*.35+(n-.5)*1.3,0.,1.);vec3 es=mix(vec3(.030,.027,.026),vec3(.150,.140,.134),lu),c=mix(es,hor*(.45+.35*lu),smoothstep(.1,.9,y)*.75);c=mix(c,hor*(.72+.4*lu),bra);
          c+=vec3(1.2,.27,.04)*pow(1.-y,16.)*(1.-bra)*(1.-lu*.6)*(.05+noite);gl_FragColor=vec4(c,o*mix(.62,.20,bra));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`});m.userData.v8a=true;const s=new THREE.Mesh(g,m);s.frustumCulled=false;s.userData.keep=true;s.renderOrder=3;s.name='fumoVulcao';s.visible=false;scene.add(s);Q.fumo=s;}
    /* ---- a brasa no fundo: crosta escura com fendas acesas ---- */
    {const l=new THREE.Mesh(new THREE.CircleGeometry(27,36).rotateX(-PI/2),new THREE.ShaderMaterial({name:'lava',uniforms:U,vertexShader:'varying vec2 v;void main(){v=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`uniform sampler2D nz;uniform float t;varying vec2 v;void main(){float n=texture2D(nz,v*.017+t*.0007).r,m=texture2D(nz,v*.043-t*.0011).r,f=abs(n*.65+m*.35-.5),k=smoothstep(.012,.075,f+length(v)*.0012);vec3 c=mix(vec3(2.1,.50,.06),vec3(.030,.020,.018),k)+vec3(.35,.05,.0)*(1.-smoothstep(0.,.16,f));gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`}));l.material.userData.v8a=true;l.position.set(V.x,V.fundo+1.5,V.z);l.userData.keep=true;raiz.add(l);}
  };
}
