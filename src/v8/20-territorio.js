/* ---------- V8.2 — TERRITÓRIO ---------- */
/* construtor de malha compartilhado pelos módulos V8 */
/* quanto uma pedra de raio R tem de afundar para a borda de baixo não ficar no ar; -1 quando o paredão não a segura */
V8.assenta=(x,z,R)=>{const g=groundH(x,z);let lo=g;for(let i=0;i<6;i++)lo=Math.min(lo,groundH(x+Math.cos(i*1.047)*R,z+Math.sin(i*1.047)*R));const c=g-lo;return c>R*1.25?-1:c*.75;};
class V8Geo{
  constructor(){this.p=[];this.n=[];this.u=[];this.c=[];this.i=[];this.x={};}
  get count(){return this.p.length/3;}
  v(x,y,z,nx,ny,nz,u=0,v=0,c=null){this.p.push(x,y,z);this.n.push(nx,ny,nz);this.u.push(u,v);
    if(c)this.c.push(c[0],c[1],c[2]);else this.c.push(1,1,1);return this.count-1;}
  q(a,b,c,d){this.i.push(a,b,c,a,c,d);}
  build(recalc=false){const g=new THREE.BufferGeometry();
    g.setAttribute('position',new THREE.Float32BufferAttribute(this.p,3));
    g.setAttribute('normal',new THREE.Float32BufferAttribute(this.n,3));
    g.setAttribute('uv',new THREE.Float32BufferAttribute(this.u,2));
    g.setAttribute('color',new THREE.Float32BufferAttribute(this.c,3));
    for(const k in this.x)g.setAttribute(k,new THREE.Float32BufferAttribute(this.x[k].a,this.x[k].n));
    g.setIndex(this.i);if(recalc)g.computeVertexNormals();g.computeBoundingSphere();return g;}
}
{
  const loader=new THREE.TextureLoader(),aniso=Math.min(8,renderer.capabilities.getMaxAnisotropy());
  const T=(k,srgb)=>{const t=loader.load(V8_TEX[k]);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=aniso;
    t.colorSpace=srgb?THREE.SRGBColorSpace:THREE.NoColorSpace;return t;};
  const TX={mudD:T('brown_mud_leaves_01_diff',1),mudN:T('brown_mud_leaves_01_nor_gl'),
    gD:T('forrest_ground_01_diff',1),gN:T('forrest_ground_01_nor_gl'),cobD:T('cobblestone_floor_04_diff',1),cobN:T('cobblestone_floor_04_nor_gl'),
    rockD:T('rock_wall_08_diff',1),rockN:T('rock_wall_08_nor_gl'),barkD:T('bark_brown_02_diff',1),barkN:T('bark_brown_02_nor_gl')};
  V8.TX=TX;
  const HALF=WORLD/2;

  /* ---- esconder decalques chapados: a trilha agora faz parte do chão ---- */
  let hid=0;
  for(const o of [...scene.children]){
    if(o.isInstancedMesh){const p=o.geometry.parameters||{};
      if(o.geometry.type==='BoxGeometry'&&Math.abs(p.height-0.05)<0.001&&Math.abs(p.width-0.46)<0.01){o.visible=false;o.userData.v8off=true;}
      continue;}
    if(!o.isMesh||!o.material||o.material.isMeshBasicMaterial)continue;
    const g=o.geometry,p=g.parameters||{},flat=Math.abs(o.rotation.x+Math.PI/2)<0.02&&(g.type==='PlaneGeometry'||g.type==='CircleGeometry');
    const disc=g.type==='CylinderGeometry'&&p.height<=0.045&&p.height>0.02;
    if(!flat&&!disc)continue;
    const water=flat&&(o.material.metalness>0.3||o.material.roughness<0.3)&&(p.radius>3||p.width>50);
    if(water){o.userData.water=true;continue;}
    const gy=groundH(o.position.x,o.position.z);
    if(Math.abs(o.position.y-gy)<0.6&&Math.hypot(o.position.x,o.position.z)<215){scene.remove(o);hid++;}
  }
  /* pranchas do eixo fogueira–capela continuam: são madeira de verdade */

  /* ---- mapa de mistura: R trilha, G calçamento, B capim ---- */
  const SN=1024,sc=document.createElement('canvas');sc.width=sc.height=SN;
  const ctx=sc.getContext('2d',{willReadFrequently:true});
  const X=x=>(x+HALF)/WORLD*SN,K=SN/WORLD;
  /* pinta tudo e desfoca uma vez só: desfocar pincelada por pincelada custava de 3 a 16 s na abertura */
  const layer=(px,draw,depois)=>{const novo=()=>{const c=document.createElement('canvas');c.width=c.height=SN;return c.getContext('2d');};
    const a=novo();a.fillStyle='#000';a.fillRect(0,0,SN,SN);a.strokeStyle=a.fillStyle='#fff';a.lineCap=a.lineJoin='round';draw(a);
    const g=novo();g.fillStyle='#000';g.fillRect(0,0,SN,SN);g.filter='blur('+px+'px)';g.drawImage(a.canvas,0,0);g.filter='none';if(depois)depois(g);
    return g.getImageData(0,0,SN,SN).data;};
  const RU=RUAS.map(r=>[...r.pts.filter((p,i)=>i%6===0||i===r.pts.length-1),r.w]);
  const ROADS=[...RU,[[50,62],[36,67],[18,69],[3,68],1.8],[[54,21],[59,8],[66,-6],[80,6],[92,30],2.0],[[67,-68],[92,-82],[118,-94],[135,-100],2.6],
    [[-8,84],[0,100],[10,112],[10,132],[16,140],2.8],[[-74,-47],[-88,-58],[-104,-72],[-126,-104],2.4],[[-76,12],[-92,8],2.2],[[-76,12],[-86,40],[-96,60],[-96,78],2.0],
    [[52,-80],[92,-92],2.0],[[16,140],[9,172],[0,205],[-16,235],3.0]];
  const curve=r=>{const w=r[r.length-1],c=new THREE.CatmullRomCurve3(r.slice(0,-1).map(p=>new THREE.Vector3(p[0],0,p[1])));return{w,pts:c.getPoints(60)};};
  const R1=V8.rnd(77);
  const livre=V8.livre=(x,z,m=2.1)=>(Math.hypot(x,z)>96||ruaD(x,z)>m&&casaNovaD(x,z)>m*.8&&!PORTOES.some(p=>Math.hypot(p.x-x,p.z-z)<7.5)&&Math.hypot(x-9.7,z-62.4)>5.5&&Math.hypot(x-35,z+39.5)>7)&&!(z>138&&V8.sul.d(x,z)<m+1.4)&&!(V8.noroeste&&V8.noroeste.noNO(x,z)&&Math.hypot(x,z)>70&&V8.noroeste.d(x,z)<m+1.4)&&!(V8.nordeste&&V8.nordeste.noNE(x,z)&&Math.hypot(x,z)>70&&V8.nordeste.d(x,z)<m+1.4)&&!(V8.oeste&&V8.oeste.noW(x,z)&&Math.hypot(x,z)>70&&V8.oeste.d(x,z)<m+1.4)&&!(V8.sudeste&&V8.sudeste.noU(x,z)&&Math.hypot(x,z)>70&&V8.sudeste.d(x,z)<m+1.4);
  const stroke=(g,r,mul,al)=>{const {w,pts}=curve(r);g.globalAlpha=al;
    for(let i=1;i<pts.length;i++){const wob=0.72+V8.fbm(pts[i].x*0.21,pts[i].z*0.21,3)*0.62;
      g.lineWidth=w*mul*wob*K+1.3;g.beginPath();g.moveTo(X(pts[i-1].x),X(pts[i-1].z));g.lineTo(X(pts[i].x),X(pts[i].z));g.stroke();}
    g.globalAlpha=1;};
  const blob=(g,x,z,r,al=1)=>{const gr=g.createRadialGradient(X(x),X(z),r*K*0.35,X(x),X(z),r*K);
    gr.addColorStop(0,`rgba(255,255,255,${al})`);gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;
    g.beginPath();g.arc(X(x),X(z),r*K,0,7);g.fill();};
  const homes=[[-15,-13],[15,-15],[-21,3],[21,4],[-13,17],[14,18],[-27,-22],[28,-26],[0,30],[-25,20],[25,-6],[-34,70],[52,66],[-62,-18],[31,24],...CASAS_NOVAS.map(c=>[c[1],c[2]])];
  const trail=layer(2.2,g=>{for(const r of ROADS){stroke(g,r,1.7,0.35);stroke(g,r,1.0,0.95);}
    for(const [x,z] of homes)blob(g,x,z,6.4,0.8);
    blob(g,0,0,10,1);blob(g,3,4,18,1);blob(g,9.5,8,5,1);blob(g,25,-7,8,0.9);blob(g,0,-34,9,0.8);blob(g,135,-100,26,0.8);blob(g,92,30,13,0.6);
    blob(g,-104,-82,8,0.7);blob(g,16,140,7,0.8);blob(g,-96,78,7,0.8);});
  /* a pedra nasce cheia na praça e vai rareando até o portão: só as três ruas largas chegam lá */
  const cob=layer(1.4,g=>{for(const r of RUAS){const L=r.pts,gr=/norte|salmoura|aurelia/.test(r.id),lim=r.id==='norte'?1e9:gr?46:/ferrugal|ukhumar|derradeira/.test(r.id)?30:0;let d=0;if(!lim)continue;
     for(let i=1;i<L.length;i++){d+=Math.hypot(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1]);if(!noAnel(L[i][0],L[i][1]))break;const a=.95*V8.ss(lim,lim*.55,d);if(a<.04)break;
       g.globalAlpha=a;g.lineWidth=r.w*(.80+V8.fbm(L[i][0]*.23,L[i][1]*.23,3)*.40)*K;g.beginPath();g.moveTo(X(L[i-1][0]),X(L[i-1][1]));g.lineTo(X(L[i][0]),X(L[i][1]));g.stroke();}}
    g.globalAlpha=.96;g.beginPath();for(let i=0;i<=72;i++){const a=i/72*6.28318,q=.93+V8.fbm(Math.cos(a)*2+5,Math.sin(a)*2+5,3)*.16;g.lineTo(X(PRACA.x+Math.cos(a)*PRACA.rx*q),X(PRACA.z+Math.sin(a)*PRACA.rz*q));}g.fill();g.globalAlpha=1;
    for(const [x,z,r] of [[0,-34,7],[0,-52,16],[135,-100,17]])blob(g,x,z,r,0.95);
    },g=>{g.globalCompositeOperation='multiply'; // faltas e remendos: calçamento velho
    for(let i=0;i<900;i++){const a=R1()*6.28,d=Math.sqrt(R1())*70;g.globalAlpha=0.5*R1();g.fillStyle='#000';
      g.beginPath();g.ellipse(X(Math.cos(a)*d),X(Math.sin(a)*d),R1()*3.4,R1()*2.2,R1()*3,0,7);g.fill();}});
  const img=ctx.createImageData(SN,SN),D=img.data;
  const fields=[[-33,-14,-3,23],[13,33,7,25],[-46,6,44,74],[40,74,16,42]];
  for(let y=0;y<SN;y++){const z=(y+0.5)/SN*WORLD-HALF;for(let x=0;x<SN;x++){const k=(y*SN+x)*4,wx=(x+0.5)/SN*WORLD-HALF;
    const tr=trail[k]/255,co=cob[k]/255;
    let gr=0.22+0.78*V8.ss(0.26,0.56,V8.noise(wx*0.055+9,z*0.055)*0.62+V8.noise(wx*0.19,z*0.19+4)*0.38);
    const dPond=Math.hypot(wx-34,z-40),dF=Math.hypot(wx+118,z-62);
    gr*=1-V8.ss(0.10,0.5,tr);gr*=1-co;gr*=V8.ss(13.4,15.5,dPond);gr*=V8.mix(1,V8.ss(7.5,11,Math.abs(z-122)),V8.ss(-46,-30,wx));
    gr*=V8.ss(16,44,dF)*0.7+0.3;const dl=Math.hypot(wx,z);gr*=0.45+0.55*V8.ss(14,34,dl);
    for(const f of fields)if(wx>f[0]&&wx<f[1]&&z>f[2]&&z<f[3])gr*=0.35;
    const ashen=V8.ss(80,30,Math.hypot(wx-110,z-105));gr*=1-ashen*0.45;
    D[k]=tr*255;D[k+1]=co*255;D[k+2]=V8.clamp(gr,0,1)*255;D[k+3]=255;}}
  ctx.putImageData(img,0,0);
  const splat=new THREE.CanvasTexture(sc);splat.flipY=false;splat.colorSpace=THREE.NoColorSpace;splat.anisotropy=4;
  V8.splatAt=(x,z)=>{const i=V8.clamp(Math.floor(X(x)),0,SN-1),j=V8.clamp(Math.floor(X(z)),0,SN-1),k=(j*SN+i)*4;
    return[D[k]/255,D[k+1]/255,D[k+2]/255];};

  /* ---- malha do terreno em blocos, com normais suaves ---- */
  const SEG=288,CH=8,S1=SEG+1,H=new Float32Array(S1*S1),step=WORLD/SEG;
  for(let j=0;j<S1;j++)for(let i=0;i<S1;i++){const x=i*step-HALF,z=j*step-HALF;H[j*S1+i]=groundH(x,z)-(z>158?.16*V8.ss(5.2,3.6,V8.sul.d(x,z))*V8.ss(158,164,z):0);}
  const hAt=(i,j)=>H[V8.clamp(j,0,SEG)*S1+V8.clamp(i,0,SEG)];
  /* o chão que se vê: o mesmo triângulo da malha abaixo (quadrado (i,j)-(i+1,j+1), diagonal do canto 00 ao 11).
     Dali em diante groundH responde por ele dentro da grade: pé, item, casa e pedra pisam o desenho,
     não a função lisa que a grade de 1,49 m não acompanha (até ±50 cm na montanha) */
  V8.chaoVisto=(x,z)=>{const u=(x+HALF)/step,v=(z+HALF)/step,i=Math.floor(u),j=Math.floor(v);if(i<0||j<0||i>=SEG||j>=SEG)return null;
    const fx=u-i,fz=v-j,k=j*S1+i,h00=H[k],h10=H[k+1],h01=H[k+S1],h11=H[k+S1+1];
    return fz>=fx?h00+fz*(h01-h00)+fx*(h11-h01):h00+fx*(h10-h00)+fz*(h11-h10);};
  {const _gl=groundH;groundH=function(x,z){const h=V8.chaoVisto(x,z);return h===null?_gl(x,z):h;};V8.groundLiso=_gl;}
  /* leito de seixo: pedras roladas de tamanho desigual, cada uma recortada da foto da rocha (rock_wall_08).
     Desenhado uma vez, repete sem emenda; as pedras soltas de verdade vêm por cima, em 84f */
  {const S=512,cv=document.createElement('canvas');cv.width=cv.height=S;const t=V8.seixoT=new THREE.CanvasTexture(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=aniso;
   const g=cv.getContext('2d');g.fillStyle='#6b6963';g.fillRect(0,0,S,S);
   const im=new Image();im.onload=()=>{/* em fatias de 8 ms: levava 3,4 s de uma vez e segurava a abertura */const obra=(function*(){const a=document.createElement('canvas');a.width=a.height=S;const q=a.getContext('2d',{willReadFrequently:true});q.drawImage(im,0,0,S,S);const F=q.getImageData(0,0,S,S).data,O=g.createImageData(S,S),D=O.data,r=V8.rnd(808);
     for(let i=0;i<S*S;i++){const li=(F[i*4]+F[i*4+1]+F[i*4+2])/3*.36+14;D[i*4]=li*1.02;D[i*4+1]=li;D[i*4+2]=li*.95;D[i*4+3]=255;}
     /* da miúda para a graúda, uma pousada na outra, com a sombra do contato embaixo */
     const LV=[[2600,3.5,6],[900,6,10.5],[230,10,17],[34,17,27]];for(const[n,r0,r1]of LV)for(let z=0;z<n;z++){if(!(z&3))yield;const R=r0+(r1-r0)*r()*r(),e=.62+r()*.33,an=r()*3.14,co=Math.cos(an),si=Math.sin(an),cx=r()*S,cy=r()*S,ex=2+r()*.7,ox=r()*S|0,oy=r()*S|0,tn=r(),v=.70+r()*.44,w1=r()*6.28,w2=r()*6.28,T=tn>.965?[1.5,1.47,1.40]:tn>.84?[1.10,.99,.88]:tn>.5?[.93,.98,1.03]:[1,.99,.96],B=Math.ceil(R*1.32);
       for(let y=-B;y<=B;y++)for(let x=-B;x<=B;x++){const A=Math.abs(x*co+y*si)/R,C=Math.abs(y*co-x*si)/(R*e);if(A>1.35||C>1.35)continue;const th=Math.atan2(y,x),d=Math.pow(Math.pow(A,ex)+Math.pow(C,ex),1/ex)*(1+.045*Math.sin(th*2+w1)+.03*Math.sin(th*3+w2));if(d>1.24)continue;
         const X=((cx+x|0)+S)%S,Y=((cy+y|0)+S)%S,i=(Y*S+X)*4;if(d>1){const k=.52+.48*(d-1)/.24;D[i]*=k;D[i+1]*=k;D[i+2]*=k;continue;}
         const n4=(((Y+oy)%S)*S+(X+ox)%S)*4,li=(F[n4]+F[n4+1]+F[n4+2])/3,K=v*(.60+.50*Math.sqrt(1-d*d*.92)-(x*.7+y)/R*.10);for(let c=0;c<3;c++)D[i+c]=Math.min(255,(li*.62+52)*T[c]*K);}}
     g.putImageData(O,0,0);t.needsUpdate=true;})();
     const anda=()=>{const t0=performance.now();while(performance.now()-t0<8)if(obra.next().done)return;setTimeout(anda,8);};setTimeout(anda,0);};im.src=V8_TEX.rock_wall_08_diff;}
  const tMat=new THREE.MeshStandardMaterial({roughness:1,metalness:0,envMapIntensity:0.7});
  const tU={sp:{value:splat},mD:{value:TX.mudD},mN:{value:TX.mudN},gD:{value:TX.gD},cD:{value:TX.cobD},cN:{value:TX.cobN},
    rD:{value:TX.rockD},rN:{value:TX.rockN},nz:{value:V8.noiseTex},uWet:{value:0}};
  V8.terrainU=tU;tMat.userData.v8a=true;
  const chao=longe=>sh=>{Object.assign(sh.uniforms,tU);
    sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 aMix;varying vec3 vMix;varying vec3 vWP;varying vec3 vWN;')
      .replace('#include <begin_vertex>','#include <begin_vertex>\nvMix=aMix;vWP=position;vWN=normal;');
    sh.fragmentShader=sh.fragmentShader.replace('#include <common>',`#include <common>
      varying vec3 vMix;varying vec3 vWP;varying vec3 vWN;
      uniform sampler2D sp,mD,mN,gD,cD,cN,rD,rN,nz;uniform float uWet;vec3 tN;float tR;float roL=0.0;
      /* a foto do ruído se repete a cada 15 m no curto e 91 m no largo, e a grade de manchas aparecia no morro inteiro. Lida duas vezes, em giro e escala que não casam, e torcida pelo ruído lento, o período some */
      float ruF(sampler2D t,vec2 w,float f,float o){vec2 g=vec2(texture2D(t,w*.0017+.1).r,texture2D(t,w*.0017+.6).r)-.5;float a=texture2D(t,w*f+o+g*1.7).r,b=texture2D(t,mat2(.8,.6,-.6,.8)*w*f*.618+.41-g).r;return clamp((a+b-1.)*.72+.5,0.,1.);}`)
    .replace('#include <map_fragment>',`
      vec2 w=vWP.xz;vec4 s=texture2D(sp,w/${WORLD.toFixed(1)}+0.5);
      float n1=ruF(nz,w,.011,0.),n2=ruF(nz,w,.067,.3);
      /* sob calçada fechada o barro usa uma leitura só; capim só é lido onde pode aparecer */
      vec2 gx=dFdx(w),gy=dFdy(w);vec3 md=texture2D(mD,w*0.23).rgb,gd=vec3(0.1);if(s.g<0.92)md=mix(md,textureGrad(mD,w*0.071+0.37,gx*0.071,gy*0.071).rgb,0.42);
      if(s.b+(n2-0.5)*0.5>0.17&&s.g<0.92)gd=mix(textureGrad(gD,w*0.19,gx*0.19,gy*0.19).rgb,textureGrad(gD,w*0.053+0.11,gx*0.053,gy*0.053).rgb,0.45);
      ${longe?'/* no campo a foto do barro com folha virava mancha vermelha: a cor recua, o desenho fica */md=mix(vec3(dot(md,vec3(0.333)))*vec3(1.06,1.0,0.90),md,0.42);':''}
      bool hasC=s.g>0.02,hasR=vMix.x>0.06;vec3 cd=vec3(0.2),rd=vec3(0.2);
      if(hasC)cd=textureGrad(cD,w*0.30,gx*0.30,gy*0.30).rgb;
      if(hasR){vec2 ry=vWP.yx*vec2(0.11,0.07);rd=mix(textureGrad(rD,w*0.11,gx*0.11,gy*0.11).rgb,textureGrad(rD,ry,gx*0.11,gy*0.11).rgb,0.5);
        /* a foto repete a cada 9 m: de longe viram telhas. A distância troca a foto por veio e mancha do ruído, que não se repetem */
        roL=smoothstep(16.0,60.0,length(vViewPosition));if(roL>0.0){vec3 an=abs(vWN);float kx=an.x/(an.x+an.z+1e-3);vec2 a1=vWP.xy*vec2(0.021,0.0045),a2=vWP.zy*vec2(0.021,0.0045);
          float ve=mix(texture2D(nz,a1+0.13).r,texture2D(nz,a2+0.57).r,kx),mi=mix(texture2D(nz,vWP.xy*0.043+0.2).r,texture2D(nz,vWP.zy*0.043+0.7).r,kx),ma=texture2D(nz,w*0.0037+vWP.y*0.002).r;
          rd=mix(rd,textureLod(rD,w*0.11,7.0).rgb*(0.42+0.62*ve+0.34*mi+0.28*ma),roL);}}
      float lm=dot(md,vec3(0.333)),lc=dot(cd,vec3(0.333)),lr=dot(rd,vec3(0.333));
      float gW=smoothstep(0.18,0.62,s.b+(n2-0.5)*0.5);
      gd=mix(vec3(dot(gd,vec3(0.333))),gd,${V8.PALETA.chaoCapimSat.toFixed(2)});vec3 col=mix(md*${V8.PALETA.g('terra')},gd*${V8.PALETA.g('chaoCapim')},gW);
      col=mix(col,vec3(dot(col,vec3(0.333)))*vec3(1.28,1.20,1.08),smoothstep(0.0,1.0,vMix.z)*0.72); // planície de cinza
      float pW=smoothstep(0.22,0.66,s.r+(n2-0.5)*0.46+(lm-0.16)*0.5);
      vec3 pc=md*vec3(1.22,1.08,0.92)*(0.80+n1*0.5);
      col=mix(col,pc,pW);
      float cW=smoothstep(0.34,0.60,s.g+(lc-0.22)*1.1+(n2-0.5)*0.34);
      col=mix(col,cd*vec3(0.92,0.90,0.88)*(0.72+n1*0.5),cW);
      float rW=smoothstep(0.30,0.62,vMix.x+(lr-0.2)*0.7+(n1-0.5)*0.3);
      col=mix(col,rd*0.95,rW);
      float sW=smoothstep(0.36,0.60,vMix.y+(n2-0.5)*0.5-rW*0.16);
      col=mix(col,vec3(0.62,0.66,0.72)*(0.86+n2*0.22),sW);
      vec3 nm=texture2D(mN,w*0.23).xyz;if(hasC)nm=mix(nm,textureGrad(cN,w*0.30,gx*0.30,gy*0.30).xyz,cW);if(hasR)nm=mix(nm,mix(textureGrad(rN,w*0.11,gx*0.11,gy*0.11).xyz,vec3(0.5,0.5,1.0),roL*0.9),rW);nm=nm*2.0-1.0;
      nm.xy*=mix(1.0,0.10,sW);
      float flatK=smoothstep(0.965,0.995,vWN.y);
      float low=1.0-smoothstep(0.30,0.46,n2*0.7+n1*0.3);
      float pud=max(pW,cW*0.8)*flatK*(1.0-sW)*smoothstep(0.42-uWet*0.34,0.60-uWet*0.30,low+uWet*0.25)*(0.55+uWet*0.45);
      float damp=clamp(uWet*0.75+pud+(1.0-smoothstep(0.0,1.0,1.0-vMix.z*0.0))*0.0,0.0,1.0);
      col*=mix(1.0,0.52,damp);col=mix(col,vec3(0.018,0.020,0.022),pud*0.72);
      nm=normalize(vec3(nm.xy*(1.0-pud)*1.15,max(nm.z,0.2)));
      tR=mix(mix(0.94,0.80,cW),0.07,pud);tR=mix(tR,tR*0.60,uWet*(1.0-pud));
      tN=nm;col*=0.84+0.32*n1;
      diffuseColor.rgb=col;`)
    .replace('#include <roughnessmap_fragment>','float roughnessFactor=tR;')
    .replace('#include <normal_fragment_maps>',`vec3 wn=normalize(vWN);vec3 tt=normalize(vec3(1.0,0.0,0.0)-wn*wn.x);vec3 bb=cross(wn,tt);
      normal=normalize((viewMatrix*vec4(normalize(tt*tN.x+bb*tN.y+wn*tN.z),0.0)).xyz);`);
    if(longe){sh.uniforms.sx={value:V8.seixoT};sh.fragmentShader=sh.fragmentShader.replace('uniform float uWet;vec3 tN;','uniform float uWet;uniform sampler2D sx;vec3 tN;').replace('float flatK=smoothstep(0.965',`float bW=smoothstep(1.02,1.75,vMix.z+(n2-0.5)*0.5)*(1.0-rW*0.8);if(bW>0.0){vec3 s1=textureGrad(sx,w*0.42,gx*0.42,gy*0.42).rgb,s2=textureGrad(sx,mat2(0.8,0.6,-0.6,0.8)*w*0.27+0.31,mat2(0.8,0.6,-0.6,0.8)*gx*0.27,mat2(0.8,0.6,-0.6,0.8)*gy*0.27).rgb;vec3 sc=mix(s1,s2,smoothstep(0.35,0.65,n1))*(0.72+n2*0.55);float mo=1.0-smoothstep(0.05,0.75,vWP.y+6.0+(n2-0.5)*0.35);sc*=mix(1.0,0.46,mo);col=mix(col,sc,bW);pW*=1.0-bW;}\n      float flatK=smoothstep(0.965`);
      sh.vertexShader=sh.vertexShader.replace('attribute vec3 aMix;','attribute vec3 aMix;attribute vec3 aSp;varying vec3 vSp;').replace('vMix=aMix;','vMix=aMix;vSp=aSp;');
      sh.fragmentShader=sh.fragmentShader.replace('varying vec3 vMix;','varying vec3 vMix;varying vec3 vSp;').replace(/vec4 s=texture2D\(sp,[^;]*;/,'vec4 s=vec4(vSp,1.0);');}};
  tMat.onBeforeCompile=chao(0);tMat.customProgramCacheKey=()=>'v8chao';
  V8.saiaK=22;/* a malha de longe anda de 24 em 24 m: na encosta ela passa bem abaixo do chão de perto, e a saia tem de alcançar */
  {const m=V8.chaoLonge=new THREE.MeshStandardMaterial({roughness:1,metalness:0,envMapIntensity:0.7});m.userData.v8a=true;m.onBeforeCompile=chao(1);m.customProgramCacheKey=()=>'v8chaoL';}
  const cs=SEG/CH;V8.chunks=[];
  for(let cj=0;cj<CH;cj++)for(let ci=0;ci<CH;ci++){
    const g=new V8Geo();g.x.aMix={n:3,a:[]};
    for(let j=0;j<=cs;j++)for(let i=0;i<=cs;i++){
      const I=ci*cs+i,J=cj*cs+j,x=I*step-HALF,z=J*step-HALF,h=H[J*S1+I];
      const nx=(hAt(I-1,J)-hAt(I+1,J))/(2*step),nz=(hAt(I,J-1)-hAt(I,J+1))/(2*step),l=Math.hypot(nx,1,nz);
      /* sob a fita das estradas o chão da vila desce um pouco: rentes, os dois brigavam e a neve aparecia listrada no calçamento */
      let dR=9;if(x*x+z*z>84*84)for(const R of[V8.sul,V8.noroeste,V8.nordeste,V8.oeste,V8.sudeste])if(R)dR=Math.min(dR,R.em(x,z)[0]);
      g.v(x,h-.17*V8.ss(4.4,2.9,dR),z,nx/l,1/l,nz/l);
      const slope=1-1/l,md=Math.hypot(x+132,z+112);
      /* 31/12: na cidade do rio não valem as manchas pintadas para a vila velha: o anel de pedra da borda dela (r 178 a 206), a neve da
         "montanha" em (-126, -104) e a cinza em (112, 108). Elas punham neve no calçamento do portão de Ferrugal e pedra fora de encosta. Fica a pedra da encosta */
      const RIO=V8.ALDRIO,rock=V8.clamp(slope*3.6+(RIO?0:V8.ss(178,206,Math.hypot(x,z))*0.7*(z>120?V8.ss(16,80,V8.sul.d(x,z)):1)),0,1);
      const snow=RIO?0:V8.clamp(V8.ss(7,15,h)*V8.ss(96,62,md)+V8.ss(60,30,Math.hypot(x+126,z+104))*0.6,0,1);
      const ashen=RIO?0:V8.ss(92,34,Math.hypot(x-112,z-108));
      g.x.aMix.a.push(rock,snow,ashen);}
    for(let j=0;j<cs;j++)for(let i=0;i<cs;i++){const a=j*(cs+1)+i;g.q(a,a+cs+1,a+cs+2,a+1);}
    const m=new THREE.Mesh(g.build(),tMat);m.receiveShadow=true;m.castShadow=false;m.matrixAutoUpdate=false;m.userData.keep=true;m.userData.tag='chao';
    scene.add(m);V8.chunks.push(m);}
  terrain.visible=false;terrain.userData.v8off=true;

  /* ---- água: lago e rio com ondulação e reflexo frio ---- */
  {const n=128,q=document.createElement('canvas');q.width=q.height=n;const g=q.getContext('2d'),im=g.createImageData(n,n);
   const hh=(x,y)=>{const u=x/n*6.2832,v=y/n*6.2832;return Math.sin(u*3+Math.sin(v*2)*1.4)*0.5+Math.sin(v*4+Math.sin(u*3)*1.1)*0.4+Math.sin((u*5+v*7))*0.22+Math.sin(u*9-v*6)*0.14;};
   for(let y=0;y<n;y++)for(let x=0;x<n;x++){const dx=hh(x+1,y)-hh(x-1,y),dy=hh(x,y+1)-hh(x,y-1),k=(y*n+x)*4;
     im.data[k]=128-dx*190;im.data[k+1]=128-dy*190;im.data[k+2]=255;im.data[k+3]=255;}
   g.putImageData(im,0,0);const wn=new THREE.CanvasTexture(q);wn.wrapS=wn.wrapT=THREE.RepeatWrapping;
   V8.waterN=wn;
   scene.traverse(o=>{if(!o.userData.water)return;const big=o.geometry.parameters.width>50;
     const t2=wn.clone();t2.repeat.set(big?16:2.6,big?1.2:2.6);t2.needsUpdate=true;
     o.material=new THREE.MeshStandardMaterial({color:0x0f1a1e,roughness:0.10,metalness:0.0,normalMap:t2,
       normalScale:new THREE.Vector2(0.10,0.10),transparent:true,opacity:0.93,envMapIntensity:1.5});
     o.material.userData.v8a=true;o.userData.flow=t2;o.userData.keep=true;(V8.waters=V8.waters||[]).push(o);});}

  /* ---- capim: um campo que acompanha a câmera, posicionado na placa de vídeo ---- */
  {const N=512,buf=new Uint16Array(N*N);
   for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=(i+0.5)/N*SEG,y=(j+0.5)/N*SEG,a=Math.min(SEG-1,Math.floor(x)),b=Math.min(SEG-1,Math.floor(y)),f=x-a,g=y-b;
     buf[j*N+i]=THREE.DataUtils.toHalfFloat((hAt(a,b)*(1-f)+hAt(a+1,b)*f)*(1-g)+(hAt(a,b+1)*(1-f)+hAt(a+1,b+1)*f)*g);}
   const hT=new THREE.DataTexture(buf,N,N,THREE.RedFormat,THREE.HalfFloatType);hT.minFilter=hT.magFilter=THREE.LinearFilter;hT.needsUpdate=true;
   const tuft=(nb,sg,ww0,seed)=>{const g=new V8Geo(),r=V8.rnd(seed);
    for(let b=0;b<nb;b++){const a=r()*6.28,d=r()*0.30,x=Math.cos(a)*d,z=Math.sin(a)*d,ya=r()*6.28,w=(0.017+r()*0.013)*ww0,hh=0.22+r()*0.30,lean=0.10+r()*0.26;
     const cx=Math.cos(ya),cz=Math.sin(ya),lx=Math.cos(ya+1.4),lz=Math.sin(ya+1.4);let prev=null;
     for(let k=0;k<sg;k++){const q=k/(sg-0.6),ww=w*(1-q*0.75),yy=hh*q,ln=lean*q*q*hh*2;
       const A=g.v(x+cx*ww+lx*ln,yy,z+cz*ww+lz*ln,lx*0.35,0.9,lz*0.35,0,q),B=g.v(x-cx*ww+lx*ln,yy,z-cz*ww+lz*ln,lx*0.35,0.9,lz*0.35,1,q);
       if(prev)g.q(prev[0],prev[1],B,A);prev=[A,B];}
     const tp=g.v(x+lx*lean*hh*2,hh,z+lz*lean*hh*2,lx*0.35,0.9,lz*0.35,0.5,1);g.i.push(prev[0],prev[1],tp);}return g.build();};
   const field=(bg,MAX,seed)=>{const r=V8.rnd(seed),geo=new THREE.InstancedBufferGeometry();for(const k in bg.attributes)geo.setAttribute(k,bg.attributes[k]);geo.setIndex(bg.index);
    const off=new Float32Array(MAX*4);for(let i=0;i<MAX*4;i++)off[i]=r();geo.setAttribute('aOff',new THREE.InstancedBufferAttribute(off,4));geo.instanceCount=MAX;return geo;};
   const gU={hT:{value:hT},sp:{value:splat},uC:{value:new THREE.Vector2()},uTime:V8.uTime,uWind:V8.uWind,nz:{value:V8.noiseTex},uP:{value:new THREE.Vector3()},gJ:{value:new THREE.Vector3(0,0,WORLD)},gM:{value:9}};gU.padrao=[hT,splat];
   V8.grassU=gU;
   const mkG=(uS,inner)=>{const m=new THREE.MeshLambertMaterial({side:THREE.DoubleSide});const uSz={value:uS},uIn={value:inner};m.customProgramCacheKey=()=>'v8grama';
   m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,gU);sh.uniforms.uS=uSz;sh.uniforms.uIn=uIn;
     sh.vertexShader=sh.vertexShader.replace('#include <common>',`#include <common>
       attribute vec4 aOff;uniform sampler2D hT,sp,nz;uniform vec3 gJ;uniform float gM;uniform vec2 uC;uniform float uS,uIn,uTime,uWind;uniform vec3 uP;varying vec3 vG;`)
     .replace('#include <begin_vertex>',`
       vec2 pw=(aOff.xy-0.5)*uS;pw=uC+mod(pw-uC+uS*0.5,uS)-uS*0.5;
       vec2 tuv=(pw-gJ.xy)/gJ.z+0.5;float dens=texture2D(sp,tuv).b;
       float nn=texture2D(nz,pw*0.013).r,n3=texture2D(nz,pw*0.061).r;
       float dC=length(pw-uC),keep=step(aOff.z*0.92+0.06,dens*1.15)*(1.0-smoothstep(uS*0.34,uS*0.49,dC));
       keep*=smoothstep(uIn-3.0,uIn+3.0,dC+(aOff.w-0.5)*4.0);float gy=texture2D(hT,tuv).r;keep*=step(gy,gM);
       float sc=keep*(0.62+aOff.w*0.6)*(0.55+nn*1.25);
       float an=aOff.z*6.283;mat2 ro=mat2(cos(an),-sin(an),sin(an),cos(an));
       vec3 transformed=position*vec3(1.25,1.0,1.25)*sc;transformed.xz=ro*transformed.xz;
       float gust=texture2D(nz,pw*0.016-uTime*vec2(0.030,0.018)).r;
       float bend=uv.y*uv.y*sc*(0.05+uWind*0.42*gust+0.03*sin(uTime*2.1+pw.x*0.8+aOff.w*6.0));
       vec2 pp=pw-uP.xz;float pd=length(pp);float push=(1.0-smoothstep(0.25,0.95,pd))*uv.y;
       transformed.x+=bend+pp.x/max(pd,0.05)*push*0.34;transformed.z+=bend*0.55+pp.y/max(pd,0.05)*push*0.34;transformed.y*=1.0-push*0.45;
       transformed+=vec3(pw.x,gy-0.02,pw.y);
       float dry=smoothstep(0.40,0.66,n3*0.6+nn*0.5);
       vec3 a0=mix(${V8.PALETA.g('capimPe')},${V8.PALETA.g('capimPeSeco')},dry),a1=mix(${V8.PALETA.g('capimVivo')},${V8.PALETA.g('capimSeco')},dry);
       vG=mix(a0,a1,uv.y)*(0.78+aOff.w*0.44);`)
     .replace('#include <beginnormal_vertex>','vec3 objectNormal=normalize(vec3(normal.x*0.5,1.0,normal.z*0.5));');
     sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vG;')
       .replace('#include <map_fragment>','diffuseColor.rgb=vG;')
       .replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;');};
   return m;};
   V8.grass=new THREE.Group();V8.grass.userData.keep=true;for(const [g,n,sz,inn,sd] of[[tuft(10,3,.60,31),5200,38,-9,5],[tuft(5,2,1.35,57),6800,84,15,6]]){const gm=new THREE.Mesh(field(g,n,sd),mkG(sz,inn));gm.frustumCulled=false;gm.receiveShadow=sz<50;gm.userData.keep=true;gm.userData.tag='grama';V8.grass.add(gm);}scene.add(V8.grass);}

  /* ---- plantas: troncos, pinheiros, copas ---- */
  const barkM=new THREE.MeshStandardMaterial({map:TX.barkD,normalMap:TX.barkN,roughness:0.95,vertexColors:true,color:0xb8b0a6});barkM.userData.v8a=true;
  /* galho colado na câmera se desfaz em pontilhado em vez de tapar a tela */
  barkM.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
    {float cd=length(vViewPosition),th=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(0.06711056,0.00583715))));if(cd<5.2&&smoothstep(2.6,5.2,cd)<th)discard;}`);};
  const V=(x,y,z)=>new THREE.Vector3(x,y,z);
  function limb(g,r,a,dir,len,r0,r1,bend,segs,sides,tint){ // tubo curvo e afilado; devolve pontos
    const pts=[];let p=a.clone(),d=dir.clone().normalize();const up=V(r()-0.5,r()-0.3,r()-0.5).multiplyScalar(bend);
    let rx=V(1,0,0).cross(d);if(rx.lengthSq()<0.01)rx=V(0,0,1).cross(d);rx.normalize();let row0=-1;
    for(let i=0;i<=segs;i++){const q=i/segs,rad=r0+(r1-r0)*q;
      rx.sub(d.clone().multiplyScalar(rx.dot(d))).normalize();const ry=d.clone().cross(rx);const base=g.count;
      for(let k=0;k<=sides;k++){const an=k/sides*6.2832,c=Math.cos(an),s=Math.sin(an),lump=1+(V8.hash2(i*3.1+k%sides,r0*91)-0.5)*0.26;
        const nx=rx.x*c+ry.x*s,ny=rx.y*c+ry.y*s,nz=rx.z*c+ry.z*s;
        const sh=tint*(0.80+0.2*q);g.v(p.x+nx*rad*lump,p.y+ny*rad*lump,p.z+nz*rad*lump,nx,ny,nz,k/sides*Math.max(1,Math.round(r0*5)),q*len*0.42,[sh,sh,sh]);}
      if(row0>=0)for(let k=0;k<sides;k++)g.q(row0+k,row0+k+1,base+k+1,base+k);
      row0=base;pts.push([p.clone(),d.clone(),rad]);
      d.add(up.clone().multiplyScalar(1/segs)).add(V(r()-0.5,(r()-0.5)*0.7,r()-0.5).multiplyScalar(bend*0.34)).normalize();
      p=p.clone().add(d.clone().multiplyScalar(len/segs));}
    return pts;}
  function deadTree(seed,o={}){const g=new V8Geo(),r=V8.rnd(seed),tips=[],hh=o.h||5.4,tr=o.r||0.34;
    const trunk=limb(g,r,V(0,-0.35,0),V((r()-0.5)*0.34,1,(r()-0.5)*0.34),hh,tr,tr*0.34,o.bend||0.6,7,9,0.95);
    for(let i=0;i<5;i++){const a=i/5*6.28+r();limb(g,r,V(Math.cos(a)*tr*0.4,0.28,Math.sin(a)*tr*0.4),V(Math.cos(a),-0.42,Math.sin(a)),0.75+r()*0.4,tr*0.5,0.04,0.2,3,5,0.75);}
    const n1=o.n||7;for(let i=0;i<n1;i++){const q=0.36+0.62*(i+r()*0.6)/n1,tp=trunk[Math.min(trunk.length-1,Math.round(q*7))],a=i*2.4+r()*0.9;
      const d=V(Math.cos(a),(o.rise??0.55)+r()*0.5,Math.sin(a)),L=(o.len||2.5)*(1.18-q*0.55)*(0.75+r()*0.5);
      const b=limb(g,r,tp[0],d,L,tp[2]*0.62,tp[2]*0.14,o.twist||1.1,5,6,0.9);
      for(let j=0;j<3;j++){const bp=b[2+j];const d2=bp[1].clone().add(V(r()-0.5,r()*0.6,r()-0.5).multiplyScalar(1.7));
        const c=limb(g,r,bp[0],d2,L*(0.30+r()*0.28),bp[2]*0.6,0.010,1.1,3,4,0.82);tips.push(c[3][0],c[2][0]);}
      tips.push(b[5][0]);}
    return{g:g.build(),tips};}
  /* ramo de pinheiro e folhagem morta pintados: cartões com recorte */
  const card=(draw)=>{const c=document.createElement('canvas');c.width=c.height=256;draw(c.getContext('2d'));const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t;};
  const rr=V8.rnd(8);
  const pineT=card(g=>{g.lineCap='round';g.strokeStyle='#3a2c20';g.lineWidth=5;g.beginPath();g.moveTo(128,250);g.quadraticCurveTo(122,120,128,12);g.stroke();
    for(let i=0;i<64;i++){const y=246-i*3.7,w=(96-i*1.22)*(0.72+rr()*0.4);for(const s of[-1,1]){
      g.strokeStyle='#33271c';g.lineWidth=1.8;const ex=128+s*w,ey=y-w*0.34;g.beginPath();g.moveTo(128,y);g.lineTo(ex,ey);g.stroke();
      for(let k=0;k<13;k++){const q=k/12,px=128+s*w*q,py=y-w*0.34*q;const v=52+rr()*42|0;g.strokeStyle=`rgb(${v*0.93|0},${v+9|0},${v*0.80|0})`;g.lineWidth=2.1;
        g.beginPath();g.moveTo(px,py);g.lineTo(px+s*(5+rr()*8),py-9-rr()*9);g.stroke();g.beginPath();g.moveTo(px,py);g.lineTo(px+s*(6+rr()*9),py+5+rr()*7);g.stroke();}}}});
  const leafT=card(g=>{for(let i=0;i<230;i++){const a=rr()*6.28,d=Math.sqrt(rr())*112,x=128+Math.cos(a)*d,y=128+Math.sin(a)*d,v=58+rr()*60|0;
    g.save();g.translate(x,y);g.rotate(rr()*6.28);g.fillStyle=`rgb(${v},${v*0.83|0},${v*0.52|0})`;g.beginPath();g.ellipse(0,0,8+rr()*7,3.5+rr()*3,0,0,7);g.fill();g.restore();}
    g.strokeStyle='#3a3026';g.lineWidth=2;for(let i=0;i<9;i++){const a=i*0.7;g.beginPath();g.moveTo(128,128);g.lineTo(128+Math.cos(a)*100,128+Math.sin(a)*100);g.stroke();}});
  const leafMat=(t,sway)=>{const m=new THREE.MeshLambertMaterial({map:t,alphaTest:0.42,side:THREE.DoubleSide,vertexColors:true});
    m.onBeforeCompile=sh=>{sh.uniforms.uTime=V8.uTime;sh.uniforms.uWind=V8.uWind;
      sh.vertexShader='uniform float uTime,uWind;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
        vec3 ip=instanceMatrix[3].xyz;float ww=(0.015+uWind*0.10)*${sway.toFixed(2)}*smoothstep(0.5,7.0,position.y);
        transformed.x+=sin(uTime*1.3+ip.x*0.3+position.y*0.5)*ww;transformed.z+=cos(uTime*1.1+ip.z*0.3+position.x)*ww*0.7;`);
      sh.fragmentShader=sh.fragmentShader.replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;')
        .replace('#include <map_fragment>',`#include <map_fragment>
        {float cd=length(vViewPosition),th=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(0.06711056,0.00583715))));if(cd<8.5&&smoothstep(4.5,8.5,cd)<th)discard;}`);};return m;};
  function cardAt(g,c,dir,w,l,droop,sh){const f=dir.clone().normalize(),s=V(-f.z,0,f.x).normalize();let p=c.clone(),prev=null;
    for(let i=0;i<=2;i++){const q=i/2,A=p.clone().addScaledVector(s,w/2),B=p.clone().addScaledVector(s,-w/2),n=c.clone().setY(0);
      const nn=V(f.x*0.5,0.85,f.z*0.5).normalize(),a=g.v(A.x,A.y,A.z,nn.x,nn.y,nn.z,0,q,[sh,sh,sh]),b=g.v(B.x,B.y,B.z,nn.x,nn.y,nn.z,1,q,[sh,sh,sh]);
      if(prev)g.q(prev[0],prev[1],b,a);prev=[a,b];p=p.clone().addScaledVector(f,l/2).add(V(0,-droop*(q+0.5)*l*0.5,0));}}
  function pine(seed){const r=V8.rnd(seed),t=new V8Geo(),f=new V8Geo(),H2=10.6;
    limb(t,r,V(0,-0.3,0),V((r()-0.5)*0.05,1,(r()-0.5)*0.05),H2,0.30,0.03,0.05,6,7,0.8);
    for(let w=0;w<13;w++){const q=w/12,y=2.1+q*(H2-2.5),L=(2.75*(1-q)+0.45)*(0.82+r()*0.3),n=q>0.75?4:5;
      for(let k=0;k<n;k++){if(r()<0.10)continue;const a=k/n*6.28+w*1.1+r()*0.4;cardAt(f,V(0,y+r()*0.3,0),V(Math.cos(a),0.12-(1-q)*0.10,Math.sin(a)),L*0.82,L,0.34+(1-q)*0.22,0.55+0.45*q);}}
    return{t:t.build(),f:f.build()};}
  const inst=(geo,mat,ms,shadow=true)=>{if(!ms.length)return;const m=new THREE.InstancedMesh(geo,mat,ms.length);ms.forEach((x,i)=>m.setMatrixAt(i,x));
    m.castShadow=shadow;m.receiveShadow=true;m.userData.keep=true;m.userData.tag=mat===barkM?'troncos':'folhas';m.computeBoundingSphere();scene.add(m);return m;};
  const spotM=(x,z,s,ry,sy=1)=>new THREE.Matrix4().compose(V(x,groundH(x,z),z),new THREE.Quaternion().setFromAxisAngle(V(0,1,0),ry),V(s,s*sy,s));
  /* por setor: instâncias agrupadas em blocos de ~60 m para o recorte de câmera valer */
  const bySector=(list,fn)=>{const b={};list.forEach((s,i)=>{const k=Math.floor(s[0]/70)+'_'+Math.floor(s[1]/70);(b[k]=b[k]||[]).push([s,i]);});for(const k in b)fn(b[k]);};
  const gather=(test,cb)=>{for(const o of [...scene.children])if(o.isInstancedMesh&&!o.userData.keep&&test(o.geometry,o.geometry.parameters||{},o))cb(o);};
  const mats=o=>{const r=[];for(let i=0;i<o.count;i++){const m=new THREE.Matrix4();o.getMatrixAt(i,m);r.push(m);}return r;};
  const posS=m=>{const p=V(),q=new THREE.Quaternion(),s=V();m.decompose(p,q,s);return[p.x,p.z,s.x];};
  const near=(a,b)=>Math.abs(a-b)<0.004;
  const R=V8.rnd(4242);
  const dead=[deadTree(11),deadTree(29,{h:6.4,bend:0.9,n:8}),deadTree(47,{h:4.4,r:0.42,bend:1.3,len:2.9,rise:0.25}),deadTree(83,{h:7,r:0.30,n:9,len:1.9})];
  const deadSpots=(tree.list||[]).map(s=>[s[0],s[1],s[2]]);const fora=l=>{const r=l.filter(s=>livre(s[0],s[1]));for(const s of l)if(!livre(s[0],s[1]))for(let i=obstacles.length-1;i>=0;i--)if(obstacles[i].r<1.6&&Math.hypot(obstacles[i].x-s[0],obstacles[i].z-s[1])<.4)obstacles.splice(i,1);return r;};
  gather((g,p)=>g.type==='CylinderGeometry'&&near(p.height,7.5)&&near(p.radiusBottom,0.5),o=>{mats(o).forEach(m=>{const s=posS(m);deadSpots.push([s[0],s[1],s[2]*1.15]);});scene.remove(o);});
  gather((g,p)=>g.type==='CylinderGeometry'&&near(p.height,3.8)&&near(p.radiusBottom,0.14),o=>scene.remove(o));
  for(let v=0;v<4;v++){const l=fora(deadSpots.filter((s,i)=>i%4===v));inst(dead[v].g,barkM,l.map(s=>spotM(s[0],s[1],s[2],R()*6.28,0.92+R()*0.2)));}
  /* pinheiros: floresta escura e bosques */
  const pines=[pine(5),pine(17),pine(61)],pineM=leafMat(pineT,1);
  gather((g,p)=>g.type==='ConeGeometry'&&(near(p.height,7.5)&&near(p.radius,2.1)||near(p.height,5.2)&&near(p.radius,1.5)),o=>{
    const k=o.geometry.parameters.height>6?1:0.76;const l=mats(o).map(m=>{const s=posS(m);return[s[0],s[1],s[2]*k];});scene.remove(o);l.splice(0,l.length,...fora(l));
    bySector(l,b=>{for(let v=0;v<3;v++){const ms=b.filter(x=>x[1]%3===v).map(([s])=>spotM(s[0],s[1],s[2],R()*6.28,0.9+R()*0.3));
      inst(pines[v].t,barkM,ms);inst(pines[v].f,pineM,ms);}});});
  gather((g,p,o)=>g.type==='CylinderGeometry'&&o.material===bark&&(near(p.height,4.2)||near(p.height,3.4)),o=>scene.remove(o));
  /* árvores de cinza: copa larga, rala e morta no lugar da esfera */
  const ashT=[deadTree(101,{h:8.6,r:0.55,n:10,len:4.6,rise:0.42,bend:0.5,twist:0.8}),deadTree(113,{h:8,r:0.6,n:9,len:5.0,rise:0.30,bend:0.7,twist:0.9})];
  const ashL=ashT.map((t,k)=>{const g=new V8Geo(),r=V8.rnd(200+k);for(const p of t.tips){if(r()<0.22)continue;for(let c=0;c<2;c++){const a=r()*6.28;
    cardAt(g,p.clone().add(V((r()-0.5)*0.6,(r()-0.5)*0.4-0.5,(r()-0.5)*0.6)),V(Math.cos(a),0.5+r()*0.6,Math.sin(a)),1.5+r()*0.8,1.5+r()*0.7,0.2,0.62+r()*0.38);}}return g.build();});
  const leafM=leafMat(leafT,1.2);
  gather((g,p)=>g.type==='CylinderGeometry'&&near(p.height,9)&&near(p.radiusBottom,0.85),o=>{const l=fora(mats(o).map(posS));scene.remove(o);
    for(let v=0;v<2;v++){const ms=l.filter((s,i)=>i%2===v).map(s=>spotM(s[0],s[1],s[2]*0.92,R()*6.28));inst(ashT[v].g,barkM,ms);inst(ashL[v],leafM,ms);}});
  gather((g,p)=>g.type==='SphereGeometry'&&near(p.radius,4.6)||g.type==='CylinderGeometry'&&near(p.height,4.6)&&near(p.radiusBottom,0.2),o=>scene.remove(o));
  V8.bosque={dead,pines,pineM,barkM,inst,spotM,bySector};
  /* capim em cone: fora. Lavoura em cone: vira trigo seco; horta: couve */
  const wheat=(()=>{const g=new V8Geo(),r=V8.rnd(9);for(let s=0;s<9;s++){const a=r()*6.28,d=Math.sqrt(r())*0.34,x=Math.cos(a)*d,z=Math.sin(a)*d,la=r()*6.28,h=0.82+r()*0.34,ln=0.10+r()*0.16;let pv=null;
      const c0=[0.16,0.13,0.06],c1=[0.42,0.32,0.15];
      for(let k=0;k<=3;k++){const q=k/3,ww=k===3?0.004:0.011,lx=Math.cos(la)*ln*q*q,lz=Math.sin(la)*ln*q*q,cx=Math.cos(la+1.57)*ww,cz=Math.sin(la+1.57)*ww,c=c0.map((v,i)=>v+(c1[i]-v)*q);
        const A=g.v(x+lx+cx,h*q-0.5,z+lz+cz,0,1,0,0,q,c),B=g.v(x+lx-cx,h*q-0.5,z+lz-cz,0,1,0,1,q,c);if(pv)g.q(pv[0],pv[1],B,A);pv=[A,B];}
      const ex=x+Math.cos(la)*ln,ez=z+Math.sin(la)*ln;for(let k=0;k<4;k++){const an=k*1.57+la,w=0.015,b=g.v(ex,h-0.64,ez,0,1,0,0,0,c1),m1=g.v(ex+Math.cos(an)*w,h-0.54,ez+Math.sin(an)*w,Math.cos(an),0.5,Math.sin(an),0,0,c1),m2=g.v(ex+Math.cos(an+1.57)*w,h-0.54,ez+Math.sin(an+1.57)*w,Math.cos(an+1.57),0.5,Math.sin(an+1.57),0,0,c1),tp=g.v(ex+Math.cos(la)*0.05,h-0.40,ez+Math.sin(la)*0.05,0,1,0,0,0,c1);g.i.push(b,m2,m1,m1,m2,tp);}}
    return g.build();})();
  const wheatM=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide});
  wheatM.onBeforeCompile=sh=>{sh.uniforms.uTime=V8.uTime;sh.uniforms.uWind=V8.uWind;
    sh.vertexShader='uniform float uTime,uWind;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
      vec3 ip=instanceMatrix[3].xyz;float kk=position.y+0.5;transformed.x+=sin(uTime*1.6+ip.x*0.4+ip.z*0.2)*(0.02+uWind*0.14)*kk*kk;`);
    sh.fragmentShader=sh.fragmentShader.replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;');};
  gather((g,p)=>g.type==='ConeGeometry'&&near(p.height,1.05),o=>{o.geometry=wheat;o.userData.tag='trigo';o.material=wheatM;o.castShadow=false;o.receiveShadow=true;o.userData.keep=true;});
  gather((g,p)=>g.type==='ConeGeometry'&&(near(p.height,1.15)||near(p.height,0.95)),o=>scene.remove(o));
  const cabbage=(()=>{const g=new V8Geo(),r=V8.rnd(3);for(let l=0;l<13;l++){const a=l*2.4,q=l/13,L=0.34*(1-q*0.62),up=0.16+q*0.85,f=V(Math.cos(a),up,Math.sin(a)).normalize(),s=V(-f.z,0,f.x);let pv=null;
      for(let k=0;k<=3;k++){const t=k/3,w=L*0.52*Math.sin(0.35+t*2.5),c=[0.07+0.08*t,0.11+0.12*t,0.045+0.04*t],p=f.clone().multiplyScalar(L*t).add(V(0,-0.24-t*t*0.07,0));
        const A=g.v(p.x+s.x*w,p.y+0.03*t,p.z+s.z*w,f.x*0.4,0.9,f.z*0.4,0,0,c),B=g.v(p.x-s.x*w,p.y+0.03*t,p.z-s.z*w,f.x*0.4,0.9,f.z*0.4,0,0,c);if(pv)g.q(pv[0],pv[1],B,A);pv=[A,B];}}return g.build();})();
  const cabM=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide});
  cabM.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;');};
  gather((g,p)=>g.type==='ConeGeometry'&&near(p.height,0.55)&&near(p.radius,0.17),o=>{o.geometry=cabbage;o.userData.tag='couve';o.material=cabM;o.receiveShadow=true;o.userData.keep=true;});

  /* ---- rocha: cones e dodecaedros viram pedra fraturada ---- */
  const rockM=new THREE.MeshStandardMaterial({map:TX.rockD,normalMap:TX.rockN,normalScale:new THREE.Vector2(1.2,1.2),roughness:0.96,vertexColors:true,color:0xd0ccc6});rockM.userData.v8a=true;
  V8.rockM=rockM;
  function crag(r,h,seed,sa=20,sh=14,snow=0){const g=new V8Geo(),U=Math.max(1,Math.round(r*6.28/5)),Vv=Math.max(1,h/5);
    for(let j=0;j<=sh;j++){const y=j/sh;for(let i=0;i<=sa;i++){const a=(i%sa)/sa*6.2832,cx=Math.cos(a),cz=Math.sin(a);
      const n=V8.fbm(cx*1.6+seed*3.1+5,cz*1.6+y*2.6+seed,4),rd=1-Math.abs(V8.fbm(cx*2.2+seed+9,cz*2.2+y*3.4,3)*2-1);
      const prof=Math.pow(1-y,0.80)*0.96+0.05,rad=r*prof*(0.46+n*0.80+rd*0.34)*(1+0.26*Math.sin(a+seed*2.1)+0.12*Math.sin(a*3+seed+y*5));
      const st=(V8.hash2(Math.floor(y*9)+seed,3)-0.5)*0.10*r*(1-y);
      const yy=(y-0.5)*h+(n-0.5)*h*0.10*(1-y);const sn=snow?V8.ss(0.50,0.74,y+(n-0.5)*0.5):0,s=(0.72+rd*0.42)*(1-sn)+sn*2.6;
      g.v(cx*rad+st,yy,cz*rad+st*0.6,0,1,0,i/sa*U,y*Vv,[s,s,s*(1+sn*0.06)]);}}
    for(let j=0;j<sh;j++)for(let i=0;i<sa;i++){const a=j*(sa+1)+i;g.q(a,a+sa+1,a+sa+2,a+1);}
    const geo=g.build(true),nn=geo.attributes.normal;for(let j=0;j<=sh;j++){const a=j*(sa+1),b=a+sa;const x=nn.getX(a)+nn.getX(b),y=nn.getY(a)+nn.getY(b),z=nn.getZ(a)+nn.getZ(b),l=Math.hypot(x,y,z)||1;nn.setXYZ(a,x/l,y/l,z/l);nn.setXYZ(b,x/l,y/l,z/l);}
    return geo;}
  /* as serras novas: o rochedo grande tem costela, degrau e fenda, não é um cone alisado */
  const NOVA=new URLSearchParams(location.search).get('serra')!=='velha';
  function penhasco(r,h,seed){const g=new V8Geo(),sa=64,sh=38,U=Math.max(1,Math.round(r*6.28/7)),Vv=Math.max(1,h/7),{fbm,ss,mix}=V8,cr=(x,y,o)=>1-Math.abs(fbm(x,y,o)*2-1);
    for(let j=0;j<=sh;j++){const y=j/sh;for(let i=0;i<=sa;i++){const a=(i%sa)/sa*6.2832,cx=Math.cos(a),cz=Math.sin(a),w=(fbm(cx*1.3+seed,cz*1.3+y*1.5,3)-.5)*1.1;
      const n=fbm(cx*1.5+seed*3.1+5,cz*1.5+y*1.4+seed,3),co=cr(cx*2.1+seed+9+w,cz*2.1+y*.7+w,4),fi=cr(cx*6+seed+w*2,cz*6+y*2.6,3);
      const e=y*6+n*4.5+cx*1.3+w*1.5,f=e-Math.floor(e),dg=(ss(.35,.75,f)-f)*.05*ss(.35,.7,fbm(cx*2+3,cz*2+y*4+seed,3)),mi=cr(cx*13+w*3,cz*13+y*7+seed,3);/* degrau de estrato */
      const prof=Math.pow(1-y,.62)*.95+.05,rad=r*Math.max(.03,prof*(.52+n*.50+(co-.6)*.95+(fi-.6)*.26+(mi-.6)*.09)*(1+.22*Math.sin(a+seed*2.1)+.12*Math.sin(a*3+seed))+dg*(1-y*.6));
      const yy=(y-.5)*h+(co-.6)*h*.16*Math.sin(Math.min(1,y*1.4)*3.14)+(n-.5)*h*.10*(1-y),s=mix(.34,1.12,ss(.35,.85,co))*mix(.72,1.12,ss(.4,.8,fi))*mix(.82,1.10,ss(.4,.8,mi));
      g.v(cx*rad,yy,cz*rad,0,1,0,i/sa*U,y*Vv,[s*1.02,s*.98,s*.92]);}}
    for(let j=0;j<sh;j++)for(let i=0;i<sa;i++){const a=j*(sa+1)+i;g.q(a,a+sa+1,a+sa+2,a+1);}
    const geo=g.build(true),nn=geo.attributes.normal;for(let j=0;j<=sh;j++){const a=j*(sa+1),b=a+sa,x=nn.getX(a)+nn.getX(b),y=nn.getY(a)+nn.getY(b),z=nn.getZ(a)+nn.getZ(b),l=Math.hypot(x,y,z)||1;nn.setXYZ(a,x/l,y/l,z/l);nn.setXYZ(b,x/l,y/l,z/l);}return geo;}
  V8.crag=crag;let cs2=1;
  for(const o of [...scene.children]){const g=o.geometry,p=g&&g.parameters;
    if(!o.isMesh||o.isInstancedMesh||!g||g.type!=='ConeGeometry'||!o.material.flatShading&&!(p.radialSegments===6&&p.height>=6))continue;
    if(p.height<5||p.openEnded)continue;
    if(p.height>20){o.userData.tag='rocha';o.geometry=NOVA?penhasco(p.radius,p.height,cs2++):crag(p.radius,p.height,cs2++,40,30,1);o.material=rockM;o.receiveShadow=true;}
    else if(o.material.map===texSnow||V8.lum(o.material.color)>0.5)scene.remove(o);
    else{o.userData.tag='rocha';o.geometry=crag(p.radius,p.height,cs2++);o.material=rockM;o.receiveShadow=true;}}
  for(const o of [...scene.children])if(o.isMesh&&!o.isInstancedMesh&&o.geometry.type==='ConeGeometry'&&o.material.map===texSnow)scene.remove(o);
  gather((g,p)=>g.type==='ConeGeometry'&&near(p.height,11)&&near(p.radius,1.5),o=>{o.userData.tag='rocha';o.geometry=crag(4.4,5.6,77,18,12);o.geometry.translate(0,-3.1,0);o.material=rockM;o.userData.keep=true;});
  for(const o of scene.children)if(o.isMesh&&o.geometry.type==='ConeGeometry'&&o.geometry.parameters.openEnded&&o.geometry.parameters.height>20)o.layers.set(31); // feixe de luz sem fonte

  /* alvenaria do jogo inteiro: foto de rocha sob as juntas, sem o azul de plástico */
  {const im=new Image();im.onload=()=>{const c=texStone.image,g=c.getContext('2d'),S=c.width,bh=S/5;g.drawImage(im,0,0,S,S);const d=g.getImageData(0,0,S,S),a=d.data;
     for(let i=0;i<a.length;i+=4){const L=(a[i]*.3+a[i+1]*.59+a[i+2]*.11);const v=V8.clamp(L*1.35+14,0,255);a[i]=v*1.03;a[i+1]=v*0.99;a[i+2]=v*0.93;}g.putImageData(d,0,0);
     const r=V8.rnd(8);for(let y=0;y<5;y++){const of=y%2?S/4:0;for(let x=-1;x<3;x++){g.fillStyle=r()<.5?'rgba(20,17,14,'+r()*.22+')':'rgba(190,180,160,'+r()*.12+')';g.fillRect(x*S/2+of,y*bh,S/2,bh);
       g.strokeStyle='rgba(16,13,11,.62)';g.lineWidth=3.2;g.strokeRect(x*S/2+of,y*bh,S/2,bh);}}
     texStone.needsUpdate=true;scene.traverse(o=>{const m=o.isMesh&&o.material&&o.material.map;if(m&&m!==texStone&&m.source===texStone.source)m.needsUpdate=true;});};im.src=V8_TEX['rock_wall_08_diff'];}
  const boulder=(()=>{const g=new THREE.IcosahedronGeometry(1.15,5),p=g.attributes.position,c=[];/* seis cortes chatos, como pedra partida; a normal é lisa e a quina vem da forma */const cR=V8.rnd(61),CT=Array.from({length:7},()=>[new THREE.Vector3(cR()-.5,(cR()-.4)*.9,cR()-.5).normalize(),.66+cR()*.20]),cv_=new THREE.Vector3();for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
      const n=V8.fbm(x*1.3+7+z*0.5,y*1.3+z*1.3+3,3),k=0.68+Math.floor(n*7)/7*0.62;cv_.set(x*k,y*k,z*k);for(const[q,d]of CT){const e=cv_.dot(q)-d;if(e>0)cv_.addScaledVector(q,-e*.86);}{const m=(V8.fbm(x*4.2+1,y*4.2+z*3.9,3)-.5)*.13;cv_.multiplyScalar(1+m);}p.setXYZ(i,cv_.x,cv_.y,cv_.z);const s=0.7+n*0.6;c.push(s,s,s);}
    g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));
    /* malha de vértice solto: sem somar as faces vizinhas a pedra saía facetada */{const N=new Map(),ch=i=>Math.round(p.getX(i)*2e3)+','+Math.round(p.getY(i)*2e3)+','+Math.round(p.getZ(i)*2e3),A=new THREE.Vector3(),B=new THREE.Vector3(),D=new THREE.Vector3(),n=new Float32Array(p.count*3);for(let i=0;i<p.count;i+=3){A.fromBufferAttribute(p,i);B.fromBufferAttribute(p,i+1).sub(A);D.fromBufferAttribute(p,i+2).sub(A);B.cross(D);for(let j=0;j<3;j++){const q=ch(i+j),v=N.get(q);v?v.add(B):N.set(q,B.clone());}}for(let i=0;i<p.count;i++){A.copy(N.get(ch(i))).normalize();n.set([A.x,A.y,A.z],i*3);}g.setAttribute('normal',new THREE.BufferAttribute(n,3));}return g;})();
  /* pedra solta: a mesma foto da rocha, lida pelos três lados em escala de mundo. Com a da parede ela esticava na pedra grande */
  const rochaM=V8.rochaM=rockM.clone();rochaM.userData.v8a=true;
  /* a rocha de verdade é a camada 4 da pilha de fotos do chão (89x). A foto rock_wall_08 é muro de alvenaria: em pedra solta aparecia fileira de tijolo */
  const AR3=(sh)=>{const u=V8.chaoU;sh.uniforms.arR={value:u?u.ar.value:null};sh.uniforms.gR=u?{get value(){return u.gn.value[4];}}:{value:new THREE.Vector3(1,1,1)};if(u)sh.uniforms.arR=u.ar;},VP3=v=>v.replace('#include <project_vertex>',`{vec4 w3=vec4(transformed,1.);vec3 n3=normal;
      #ifdef USE_INSTANCING
      w3=instanceMatrix*w3;n3=mat3(instanceMatrix)*n3;
      #endif
      vP3=(modelMatrix*w3).xyz;vN3=mat3(modelMatrix)*n3;}\n#include <project_vertex>`),
    GL3=`varying vec3 vP3,vN3;uniform highp sampler2DArray arR;uniform vec3 gR;vec3 b3,q3;vec3 rT(vec2 u){vec3 c=texture(arR,vec3(u,4.)).rgb;return min(c*c*gR,vec3(3.));}vec3 r3(vec3 q){return rT(q.zy)*b3.x+rT(q.xz)*b3.y+rT(q.xy)*b3.z;}vec3 rN(vec2 u){return vec3(texture(arR,vec3(u,12.)).xy*2.-1.,0.);}\n`;
  V8.tresLados=(M,base,id)=>{M.onBeforeCompile=function(sh,r){base&&base.call(this,sh,r);AR3(sh);sh.vertexShader='varying vec3 vP3,vN3;\n'+VP3(sh.vertexShader);
    sh.fragmentShader=GL3+sh.fragmentShader.replace('#include <map_fragment>',`b3=pow(abs(normalize(vN3)),vec3(4.));b3/=b3.x+b3.y+b3.z;q3=vP3*.30;
      {vec3 t3=r3(q3);float l3=dot(rT(q3.zx*.23+.4),vec3(.333)),d3p=distance(cameraPosition,vP3);diffuseColor.rgb*=t3*vec3(.122,.114,.103)*(.62+.38*l3);
       if(d3p<14.)diffuseColor.rgb*=mix(1.,.50+.50*dot(r3(q3*4.7),vec3(.333)),1.-smoothstep(5.,14.,d3p));
       /* limo e poeira no que olha para cima */float u3=smoothstep(.45,.95,normalize(vN3).y)*smoothstep(.75,1.35,l3);diffuseColor.rgb=mix(diffuseColor.rgb,dot(diffuseColor.rgb,vec3(.333))*vec3(.86,.96,.62),u3*.45);}`)
     .replace('#include <normal_fragment_maps>',`{vec3 nx=rN(q3.zy),ny=rN(q3.xz),nz=rN(q3.xy);vec3 d3=vec3(0.,nx.y,nx.x)*b3.x+vec3(ny.x,0.,ny.y)*b3.y+vec3(nz.x,nz.y,0.)*b3.z;normal=normalize(normal+(viewMatrix*vec4(d3*1.1,0.)).xyz);}`);};M.customProgramCacheKey=()=>'rocha4'+id;};
  /* rocha escaneada posta em tamanho de casa: a foto dela não chega. De perto, soma o grão da rocha do jogo, pelos três lados */
  V8.graoPerto=M=>{if(M.userData.grao)return;M.userData.grao=1;const o=M.onBeforeCompile,k=M.customProgramCacheKey();M.onBeforeCompile=function(sh,r){o.call(this,sh,r);AR3(sh);sh.vertexShader='varying vec3 vP3,vN3;\n'+VP3(sh.vertexShader);
    sh.fragmentShader=GL3+sh.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
      {float dG=distance(cameraPosition,vP3);if(dG<16.){b3=pow(abs(normalize(vN3)),vec3(4.));b3/=b3.x+b3.y+b3.z;q3=vP3*1.1;diffuseColor.rgb*=mix(1.,(.45+.55*dot(r3(q3),vec3(.333)))*(.62+.38*dot(r3(q3.yzx*3.7),vec3(.333))),1.-smoothstep(6.,16.,dG));}}`);};
    M.customProgramCacheKey=()=>k+'|grao2';M.needsUpdate=true;};
V8.tresLados(rochaM,function(sh,r){rockM.onBeforeCompile(sh,r);},'s');
  gather(g=>g.type==='DodecahedronGeometry',o=>{o.geometry=V8.boulder=boulder;o.userData.tag='rocha';o.material=rochaM;o.userData.keep=true;
    /* rocha grande não invade estrada nem rua: recua pelo lado em que já está */
    if(!o.isInstancedMesh)return;const m=new THREE.Matrix4(),p=new THREE.Vector3(),q=new THREE.Quaternion(),s=new THREE.Vector3(),E=(x,z)=>Math.min(ruaD(x,z)+1.2,casaNovaD(x,z)+1.6);let mexeu=false;
    for(let i=0;i<o.count;i++){o.getMatrixAt(i,m);m.decompose(p,q,s);const r=Math.max(s.x,s.z)*1.2;if(r<.5||!(p.x>-112&&p.x<84&&p.z>-84&&p.z<190)||E(p.x,p.z)>r+1.7)continue;
      const x0=p.x,z0=p.z;for(let k=0;k<40&&E(p.x,p.z)<=r+1.7;k++){const gx=E(p.x+.2,p.z)-E(p.x-.2,p.z),gz=E(p.x,p.z+.2)-E(p.x,p.z-.2),l=Math.hypot(gx,gz)||1;p.x+=(gx||.01)/l*.3;p.z+=gz/l*.3;}
      p.y+=groundH(p.x,p.z)-groundH(x0,z0);m.compose(p,q,s);o.setMatrixAt(i,m);mexeu=true;for(const b of obstacles)if(b.r>.3&&Math.hypot(b.x-x0,b.z-z0)<.3){b.x=p.x;b.z=p.z;}}
    /* assento: a pedra entra na terra pelo ponto mais baixo do chão em volta e segura o corpo. Antes ficava de quina, no ar, e o jogador entrava nela */
    const lado=[0,.785,1.571,2.356,3.142,3.927,4.712,5.498],bx=new THREE.Vector3(),PB=o.geometry.attributes.position;
    for(let i=0;i<o.count;i++){o.getMatrixAt(i,m);m.decompose(p,q,s);const e=Math.max(s.x,s.z);if(e<.45)continue;
      if(e>1){/* deita: gira só no próprio eixo, com pouca inclinação */const g=V8.hash2(p.x,p.z);q.setFromEuler(new THREE.Euler((g-.5)*.5,g*41,(V8.hash2(p.z,p.x)-.5)*.5));}
      let raio=0,baixo=9;for(let k=0;k<PB.count;k+=3){bx.fromBufferAttribute(PB,k).multiply(s).applyQuaternion(q);raio=Math.max(raio,Math.hypot(bx.x,bx.z));baixo=Math.min(baixo,bx.y);}
      let chao=groundH(p.x,p.z);for(const a of lado)chao=Math.min(chao,groundH(p.x+Math.cos(a)*raio*.7,p.z+Math.sin(a)*raio*.7));
      p.y=Math.min(p.y,chao-baixo*.62);m.compose(p,q,s);o.setMatrixAt(i,m);mexeu=true;
      if(e>.7){const b=obstacles.find(b=>Math.hypot(b.x-p.x,b.z-p.z)<.4);if(b)b.r=Math.max(b.r,raio*.86);else obstacles.push({x:p.x,z:p.z,r:raio*.86});}}
    if(mexeu){o.instanceMatrix.needsUpdate=true;o.computeBoundingSphere();}});

  /* ---- cordilheira contínua no lugar dos cones e do disco de horizonte ---- */
  for(const o of [...scene.children]){const p=o.geometry&&o.geometry.parameters;if(!p)continue;
    if(o.geometry.type==='CircleGeometry'&&p.radius===980)scene.remove(o);
    if(o.isInstancedMesh&&o.geometry.type==='ConeGeometry'&&p.radius===1&&p.height===1)scene.remove(o);}
  {const g=new V8Geo(),NA=720,NR=44,ZZ=[];g.x.aNeve={a:[],n:1};/* neve: a cor fica sem ela; o shader põe por pixel (altura, encosta, ruído) *//* meio grau por coluna: a crista desenhada (16-dentes.js) precisa de resolução para ler */
   for(let j=0;j<=NR;j++){const q=j/NR,r=V8.mix(196,1050,Math.pow(q,1.35));
     for(let i=0;i<=NA;i++){const a=(i%NA)/NA*6.2832,x=Math.cos(a)*r,z=Math.sin(a)*r;
       const south=V8.ss(0.75,0.15,Math.abs(Math.atan2(Math.sin(a-1.5708),Math.cos(a-1.5708)))); // garganta ao sul
       const rid=1-Math.abs(V8.fbm(x*0.0052+20,z*0.0052+11,5)*2-1),big=V8.fbm(x*0.0021+3,z*0.0021+8,3);
       const env=V8.ss(0.02,0.36,q)*(0.62+0.38*V8.ss(0.3,0.8,q));
       let h=env*(Math.pow(rid,2.1)*(150+big*250)+big*70)*(1-south*0.86)*(z>120?V8.ss(60,290,V8.sul.d(x,z)):1);
       const Dn=V8.dentes(x,z),wN=V8.ss(200,40,z);h=V8.mix(h,Dn.h,wN);ZZ.push(z);/* norte, leste e oeste: os Dentes Brancos; sul: a garganta de antes */
       const base=j===0?Math.min(groundH(Math.cos(a)*210,Math.sin(a)*210),9)-5:6*(1-q);h+=base;
       const sn=V8.ss(118,196,h+(V8.noise(x*0.03,z*0.03)-0.5)*80)*V8.mix(1,Dn.neve,wN),sh=0.60+V8.mix(rid,Dn.rid,wN)*0.55;
       /* vale do Rio Frio: pasto no fundo, mata de conífera nas paredes (16-dentes.js) */
       const vv=(Dn.verde||0)*wN,mt=(Dn.mata||0)*wN,sp=(.75+.5*V8.noise(x*.09,z*.09))*(1+.45*(Dn.campo||0)*wN-.35*(Dn.sebe||0)*wN);
       const c0=[V8.mix(V8.mix(0.105*sh,0.096*sp,vv),0.042*sp,mt),V8.mix(V8.mix(0.108*sh,0.108*sp,vv),0.056*sp,mt),V8.mix(V8.mix(0.112*sh,0.056*sp,vv),0.036*sp,mt)];
       const c=c0;g.x.aNeve.a.push(V8.mix(1,Dn.neve,wN));
       g.v(x,h,z,0,1,0,0,0,c);}}
   for(let j=0;j<NR;j++)for(let i=0;i<NA;i++){const a=j*(NA+1)+i;if(ZZ[a]>232&&ZZ[a+1]>232&&ZZ[a+NA+1]>232&&ZZ[a+NA+2]>232)continue;/* ao sul o anel é cortado no material: nem monta */g.q(a,a+1,a+NA+2,a+NA+1);}
   V8.janela={value:new THREE.Vector4(1e6,1e6,1e6,1e6)};
   /* as serras novas (?serra=velha volta às antigas, só para comparar): a serra de longe só some nas células que já têm chão de perto. A janela é um retângulo só para as cinco estradas
      e abria buraco na montanha onde ninguém montou nada. Máscara de 16 x 16 células de 107,5 m, que dá a volta */
   V8.serraNova=new URLSearchParams(location.search).get('serra')!=='velha';
   {const d=new Uint8Array(256*4),tx=new THREE.DataTexture(d,16,16,THREE.RGBAFormat);tx.magFilter=tx.minFilter=THREE.NearestFilter;tx.wrapS=tx.wrapT=THREE.RepeatWrapping;tx.needsUpdate=true;
    V8.janCel={tx:{value:tx},de:{},poe(q,L){L.length?this.de[q]=L:delete this.de[q];d.fill(0);for(const k in this.de)for(const[a,b]of this.de[k])d[(((b%16)+16)%16*16+((a%16)+16)%16)*4]=255;tx.needsUpdate=true;}};}
   const JANELA=V8.JANELA=V8.serraNova?'if(vWp.x>jan.x&&vWp.x<jan.z&&vWp.z>jan.y&&vWp.z<jan.w&&texture2D(janC,(vWp.xz+215.0)/1720.0).r>.5)discard;':'if(vWp.x>jan.x&&vWp.x<jan.z&&vWp.z>jan.y&&vWp.z<jan.w)discard;';
   /* fase 4: rocha em três projeções (perto lê a pedra, longe some no ar), estrato e neve por pixel:
      a neve só pega onde a encosta deita, e a borda dela segue o ruído, não o polígono */
   const SERRA_DET=`#include <color_fragment>
     {vec3 wn=normalize(vWn),bw=pow(abs(wn),vec3(4.0));bw/=dot(bw,vec3(1.0));
      vec3 r1=texture2D(tR,vWp.zy/130.0).rgb*bw.x+texture2D(tR,vWp.xz/130.0).rgb*bw.y+texture2D(tR,vWp.xy/130.0).rgb*bw.z;
      vec3 r2=texture2D(tR,vWp.zy/31.0).rgb*bw.x+texture2D(tR,vWp.xz/31.0).rgb*bw.y+texture2D(tR,vWp.xy/31.0).rgb*bw.z;
      float rl=dot(r1*0.6+r2*0.4,vec3(0.333)),fd=1.0-.55*smoothstep(520.0,2600.0,vDs);
      diffuseColor.rgb*=mix(1.0,clamp(pow(rl/0.085,1.4),0.45,1.65),fd);/* a rocha tem média linear ~0,085: dividir por ela dá o contraste da pedra sem mudar o tom */
      float n1=texture2D(nzS,vWp.xz/160.0).r,n2=texture2D(nzS,vWp.xz/37.0).r;
      /* parede escura, ombro claro, sulco fundo: a massa lê de longe sem depender do sol */
      diffuseColor.rgb*=mix(.56,1.14,smoothstep(.22,.84,wn.y))*mix(.70,1.10,smoothstep(.28,.62,n1*.6+texture2D(nzS,vWp.xz/520.0).r*.4));
      diffuseColor.rgb*=1.0+sin(vWp.y*0.21+n1*9.0)*0.06*fd;
      float sn=smoothstep(118.0,196.0,vWp.y+(n1-0.5)*80.0+(n2-0.5)*26.0)*vNeve*smoothstep(0.36,0.68,wn.y+(n2-0.5)*0.30);
      diffuseColor.rgb=mix(diffuseColor.rgb,${V8.PALETA.g('neve')}*(0.86+clamp(rl/0.085,0.6,1.4)*0.14),sn);}`;
   /* relevo na luz: a normal tomba pelo declive de dois ruídos (sulco grande e quebra miúda); perto pesa, longe some */
   const SERRA_REL=`#include <normal_fragment_maps>
     {float fdR=1.0-.62*smoothstep(380.0,1600.0,vDs),tx=1.0/256.0;
      vec2 qa=vWp.xz/150.0,qb=vWp.xz/34.0;
      float a0=texture2D(nzS,qa).r,ax=texture2D(nzS,qa+vec2(tx,0.0)).r,az=texture2D(nzS,qa+vec2(0.0,tx)).r;
      float b0=texture2D(nzS,qb).r,bx=texture2D(nzS,qb+vec2(tx,0.0)).r,bz=texture2D(nzS,qb+vec2(0.0,tx)).r;
      vec3 bp=(vec3(a0-ax,0.0,a0-az)*30.0+vec3(b0-bx,0.0,b0-bz)*14.0)*fdR;
      normal=normalize(normal+(viewMatrix*vec4(bp,0.0)).xyz);}`;
   /* as serras novas: normal, neve, mata, água e fenda vêm da escultura (ferramentas/serras/esculpe.js), em dois quadrados de 2.200 m: em volta da vila e no vale da estrada do sul */
   if(V8.serraNova)V8.serraU={tPele:{value:V8.noiseTex},tVeio:{value:V8.noiseTex},tPele2:{value:V8.noiseTex},tVeio2:{value:V8.noiseTex},serOk:{value:0},uFecha:{value:1},uFn:{value:0},uNv:{value:scene.fog.color}};
   const DET_N=`#include <color_fragment>
     {vec3 wn=normalize(vWn),bw=pow(abs(wn),vec3(4.0));bw/=dot(bw,vec3(1.0));
      vec2 pu=(vWp.xz+1100.0)/2200.0;float k1=1.0-smoothstep(1040.0,1094.0,max(abs(vWp.x),abs(vWp.z))),k2=1.0-smoothstep(1040.0,1094.0,max(abs(vWp.x+300.0),abs(vWp.z-1700.0)));k1*=1.0-k2*smoothstep(1000.0,1060.0,length(vWp.xz));float pk=serOk*max(k1,k2);vec2 pv=(vWp.xz-vec2(-1400.0,600.0))/2200.0;
      vec3 pe=mix(texture2D(tPele2,pv).rgb,texture2D(tPele,pu).rgb,k1),ve=mix(texture2D(tVeio2,pv).rgb,texture2D(tVeio,pu).rgb,k1),pn=vec3(pe.r*2.0-1.0,0.0,pe.g*2.0-1.0);pn.y=sqrt(max(0.02,1.0-dot(pn.xz,pn.xz)));
      if(pk>0.0){bw=mix(bw,pow(abs(pn),vec3(4.0))/dot(pow(abs(pn),vec3(4.0)),vec3(1.0)),pk);}
      vec3 r1=texture2D(tR,vWp.zy/130.0).rgb*bw.x+texture2D(tR,vWp.xz/130.0).rgb*bw.y+texture2D(tR,vWp.xy/130.0).rgb*bw.z;
      vec3 r2=texture2D(tR,vWp.zy/31.0).rgb*bw.x+texture2D(tR,vWp.xz/31.0).rgb*bw.y+texture2D(tR,vWp.xy/31.0).rgb*bw.z;
      float rl=dot(r1*0.6+r2*0.4,vec3(0.333)),fd=1.0-smoothstep(520.0,1500.0,vDs),gr=mix(1.0,clamp(pow(rl/0.085,1.4),0.45,1.65),fd);
      float n1=texture2D(nzS,vWp.xz/160.0).r,n2=texture2D(nzS,vWp.xz/37.0).r,n3=texture2D(nzS,vWp.xz/11.0).r;
      vec3 vc=diffuseColor.rgb;
      /* fora da escultura, como era */
      vec3 cv=vc*gr*(1.0+sin(vWp.y*0.21+n1*9.0)*0.06*fd);
      float sv=smoothstep(118.0,196.0,vWp.y+(n1-0.5)*80.0+(n2-0.5)*26.0)*vNeve*smoothstep(0.36,0.68,wn.y+(n2-0.5)*0.30);cv=mix(cv,${V8.PALETA.g('neve')}*(0.86+clamp(rl/0.085,0.6,1.4)*0.14),sv);
      /* parede a pique não segura neve, nem a que vinha pintada na malha */
      cv=mix(vec3(0.110,0.104,0.096)*gr,cv,max(smoothstep(0.52,0.80,wn.y+(n2-0.5)*0.22),1.0-smoothstep(0.16,0.34,vc.g)));
      /* pedra: cinza-castanha, em faixas de estrato inclinado; mais escura onde a água escorre e na fenda, clara na aresta */
      float es=vWp.y+vWp.x*0.16-vWp.z*0.09+n1*30.0,fa=texture2D(nzS,vec2(es/210.0,0.37)).r;
      vec3 pd=mix(vec3(0.088,0.083,0.077),vec3(0.132,0.126,0.117),smoothstep(0.30,0.70,fa))*gr;
      pd*=mix(1.0,0.66,ve.r)*mix(0.55,1.42,ve.g);
      /* cascalho e capim ralo onde a encosta deita */
      float dt=smoothstep(0.80,0.93,pn.y+(n2-0.5)*0.12);
      pd=mix(pd,mix(vc*(0.75+n3*0.5),vec3(0.105,0.100,0.090)*gr,smoothstep(110.0,190.0,vWp.y+n1*60.0)),dt);
      /* mata de longe: massa escura, com copa que se adivinha */
      /* em chão deitado o ruído miúdo virava disco escuro visto de lado (27/12): ali a mata é uma mancha larga e mais clara */
      pd=mix(pd,mix(vec3(0.026,0.037,0.024)*(0.45+n3*1.15),vec3(0.070,0.076,0.044)*(0.80+n3*0.4),dt)*(0.8+n2*0.5),ve.b*smoothstep(0.25,0.60,ve.b+(n3-0.5)*mix(0.7,0.10,dt)+(n1-0.5)*0.4*dt)*mix(1.0,0.60,dt));
      pd=mix(pd,${V8.PALETA.g('neve')}*(0.84+clamp(rl/0.085,0.6,1.4)*0.13)*mix(0.80,1.06,ve.g),smoothstep(0.28,0.62,pe.b+(n2-0.5)*0.34+(n3-0.5)*0.16));
      vec3 fim=mix(cv,pd,pk);
      /* onde o rio de Aldermere cortou a malha, a escultura ainda diz que o chão é deitado e o capim escorria na parede: quem manda ali é a face de verdade */
      {vec3 fx=dFdx(vWp),fy=dFdy(vWp),fn=cross(fx,fy);float ql=smoothstep(.60,.38,abs(fn.y)/max(1e-6,length(fn)))*max(dt,1.0-pk)*step(.93,wn.y)*smoothstep(-150.0,-230.0,vWp.x);/* só o chão (a normal guardada dele aponta para cima; a da árvore não) e só a oeste, onde está o corte */
       if(ql>.01){float rp=dot(texture2D(tR,vec2((vWp.x*.8+vWp.z*.6)*.72+vWp.y*.55,vWp.y*.80-(vWp.x*.8+vWp.z*.6)*.31)/97.0).rgb,vec3(.333));fim=mix(fim,mix(vec3(.082,.077,.069),vec3(.128,.120,.107),smoothstep(.35,.65,texture2D(nzS,vec2(vWp.y*.021+n1*.3,.3)).r))*clamp(pow(rp/.085,1.2),.45,1.6),ql);}}
      diffuseColor.rgb=fim;}`;
   const REL_N=SERRA_REL.replace('normal=normalize(normal+','{vec2 pu=(vWp.xz+1100.0)/2200.0;float k1=1.0-smoothstep(1040.0,1094.0,max(abs(vWp.x),abs(vWp.z))),k2=1.0-smoothstep(1040.0,1094.0,max(abs(vWp.x+300.0),abs(vWp.z-1700.0)));k1*=1.0-k2*smoothstep(1000.0,1060.0,length(vWp.xz));float pk=serOk*max(k1,k2);vec2 pv=(vWp.xz-vec2(-1400.0,600.0))/2200.0;if(pk>0.0){vec2 pe=mix(texture2D(tPele2,pv).rg,texture2D(tPele,pu).rg,k1)*2.0-1.0;normal=normalize(mix(normal,(viewMatrix*vec4(pe.x,sqrt(max(0.02,1.0-dot(pe,pe))),pe.y,0.0)).xyz,pk));}}\n      normal=normalize(normal+');
   V8.serraDet=DET_N;/* 89zl leva a mesma cor ao chão das células, de 150 m em diante */
   const faz=longe=>{const m=new THREE.MeshLambertMaterial({vertexColors:true,fog:true,side:THREE.DoubleSide});m.customProgramCacheKey=()=>'v8serra2'+longe;
   m.onBeforeCompile=sh=>{sh.uniforms.uHor=V8.aerial.hor;sh.uniforms.uAk=V8.aerial.k;
     sh.uniforms.tR={value:V8.TX.rockD};sh.uniforms.nzS={value:V8.noiseTex};
     sh.vertexShader='attribute float aNeve;varying float vNeve;varying vec3 vWp;varying vec3 vWn;varying float vDs;varying float vHh;varying vec2 vXz;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvNeve=aNeve;vWp=transformed;vWn=normal;\n#ifdef USE_INSTANCING\nvWp=(instanceMatrix*vec4(transformed,1.0)).xyz;\n#endif\nvDs=length(mvPosition.xyz);vHh=vWp.y;vXz=vWp.xz;');sh.uniforms.jan=V8.janela;sh.uniforms.janC=V8.janCel.tx;
     /* a escultura só sobe com a distância: perto vale o chão que se pisa */
     if(V8.serraNova){Object.assign(sh.uniforms,V8.serraU);sh.fragmentShader='uniform sampler2D tPele,tVeio,tPele2,tVeio2;uniform float serOk,uFecha,uFn;uniform vec3 uNv;\n'+sh.fragmentShader;sh.vertexShader='attribute float aDel;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
       {vec2 pc=position.xz;float ey=1.0;
       #ifdef USE_INSTANCING
       pc=instanceMatrix[3].xz;ey=length(instanceMatrix[1].xyz);
       #endif
       transformed.y+=aDel*smoothstep(230.0,390.0,distance(pc,cameraPosition.xz))/ey;}`);}
     sh.fragmentShader='uniform vec3 uHor;uniform float uAk;uniform vec4 jan;uniform sampler2D tR,nzS,janC;varying float vNeve;varying vec3 vWp;varying vec3 vWn;varying vec2 vXz;varying float vDs;varying float vHh;\n'+sh.fragmentShader.replace('#include <color_fragment>',V8.serraNova?DET_N:SERRA_DET).replace('#include <normal_fragment_maps>',V8.serraNova?REL_N:SERRA_REL)
      /* até onde vai a malha de perto, a mesma névoa do chão; dali em diante, só o véu do relevo. Sem isso, o morro e a mata a menos de 150 m ficavam pretos em cima de um chão enevoado */
      .replace('#include <fog_fragment>','vec3 puroS=gl_FragColor.rgb;\n#include <fog_fragment>\ngl_FragColor.rgb=mix(gl_FragColor.rgb,puroS,smoothstep(230.0,340.0,vDs));').replace('#include <clipping_planes_fragment>',(longe?'':'if(vXz.y>'+(V8.serraNova?'221.0':'215.0')+'&&vXz.x>-1505.0&&vXz.x<1072.0)discard;{float vt=dot(vXz,vec2(0.139173,-0.990268)),vl=dot(vXz,vec2(0.990268,0.139173));if(vt>203.0&&vt<857.0&&abs(vl)<557.0)discard;}')+JANELA).replace('#include <opaque_fragment>',`#include <opaque_fragment>
       float af=1.0-exp(-max(vDs-150.0,0.0)*uAk*0.35*mix(1.0,0.34,smoothstep(10.0,190.0,vHh)));af*=mix(1.0,.80,smoothstep(40.0,220.0,vHh));/* o ar começa a 150 m, com 35% da névoa do bioma (o tempo fechado ainda sobe a névoa sozinho), e pesa menos no fundo do vale: perto lê o relevo, longe continua velado */gl_FragColor.rgb=mix(gl_FragColor.rgb,${V8.serraNova?'mix(uHor*mix(1.0,uFecha,smoothstep(10.0,125.0,vWp.y)),uNv,uFn*(1.0-smoothstep(12.0,95.0,vWp.y)))':'uHor'},${V8.serraNova?'max(af,uFn*(1.0-smoothstep(12.0,95.0,vWp.y))*smoothstep(230.0,340.0,vDs)*0.94)':'af'});`);
     /* centroid: no contorno do morro a distância não pode ser medida fora do triângulo (dava pontilhado claro) */for(const k of['vertexShader','fragmentShader'])sh[k]=sh[k].replace(/varying (float|vec2|vec3) (vNeve|vWp|vWn|vDs|vHh|vXz);/g,'centroid varying $1 $2;');};return m;},m=faz(0);V8.serraMat=faz;
   const mesh=new THREE.Mesh(g.build(true),m);mesh.frustumCulled=false;mesh.userData.keep=true;mesh.userData.tag='serra';scene.add(mesh);V8.range=mesh;}

  /* ---- partículas no ar: ponto macio, nunca quadrado na cara da câmera ---- */
  const dot=card(g=>{const r=g.createRadialGradient(128,128,0,128,128,120);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(0.4,'rgba(255,255,255,.55)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,256,256);});
  scene.traverse(o=>{if(o.isPoints&&o.material.isPointsMaterial&&o.parent!==skyGroup&&!o.material.map){const m=o.material;m.map=dot;m.transparent=true;m.depthWrite=false;m.needsUpdate=true;
    m.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace('#include <fog_vertex>','#include <fog_vertex>\ngl_PointSize=min(gl_PointSize,9.0)*smoothstep(0.6,3.0,-mvPosition.z);');};}});

  V8.tickWorld=function(dt){
    tU.uWet.value=V8.wet;
    const out=player.zone==='vila';V8.grass.visible=false;/* o capim em lâmina saiu do jogo: pedido de Felipe em 25/12 */V8.range.visible=out;
    V8.grassU.uC.value.set(player.pos.x+Math.sin(camYaw)*11,player.pos.z+Math.cos(camYaw)*11);
    V8.grassU.uP.value.copy(player.pos);
    if(V8.waters)for(const w of V8.waters){w.userData.flow.offset.x=(t*0.010)%1;w.userData.flow.offset.y=(t*0.016)%1;}
    for(const c of V8.chunks)c.visible=out;
  };
}
