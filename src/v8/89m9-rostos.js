/* ---------- ROSTOS: as cabeças dos modelos de Felipe, com cabelo, barba e pele tingidos por máscara ----------
   Formato, nomes e ponto do pescoço: docs/ROSTOS.md. Feitas por ferramentas/rostos/. Nada aqui mexe no corpo (39 e 40).
   Máscara: R = fio (cabelo, sobrancelha, barba), G = quanto desse fio é barba, B = no fio, claro e escuro; na pele, quanto tinge. */
V8.rostos=(()=>{
  const lin=h=>{const c=new THREE.Color(h);return new THREE.Vector3(c.r,c.g,c.b);};
  const malha=(buf,d)=>{const g=new THREE.BufferGeometry(),n=d.v,P=new Uint16Array(buf,0,n*4),N=new Int8Array(buf,n*8,n*4),U=new Uint16Array(buf,n*12,n*2),I=new Uint16Array(buf,n*16,d.i),p=new Float32Array(n*3);
    for(let i=0;i<n;i++)for(let k=0;k<3;k++)p[i*3+k]=d.min[k]+(d.max[k]-d.min[k])*P[i*4+k]/65535;
    g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('normal',new THREE.BufferAttribute(N.slice(),4,true));g.setAttribute('uv',new THREE.BufferAttribute(U,2,true));g.setIndex(new THREE.BufferAttribute(I,1));g.computeBoundingSphere();g.userData={p:p.slice(),n:N.slice()};
    /* luz pintada: o quarto número da posição guarda quanto clarear cada ponto para a foto ficar sem sombra própria */
    const L=new Uint8Array(n*4);for(let i=0;i<n;i++){const q=P[i*4+3],l=d.luz?2**((q>>8)/255*2.6-1):1,r=d.luz?2**((q>>4&15)/15*.6-.3):1,b=d.luz?2**((q&15)/15*.6-.3):1;L[i*4]=Math.min(255,l*r*64);L[i*4+1]=Math.min(255,l*64);L[i*4+2]=Math.min(255,l*b*64);}
    g.setAttribute('luz',new THREE.BufferAttribute(L,4,true));return g;};
  /* barba aparada: os fios encolhem para o queixo; a malha não é cortada, porque embaixo da barba não existe rosto. O peso de cada ponto vem no quarto byte da normal */
  const apara=(o,sim)=>{const g=o.geometry,P=g.attributes.position,N=g.attributes.normal,{p,n}=g.userData,Y=-.128,Z=-.035,lon=o.userData.longa,E=lon?.042:.030,T=lon?.10:.06;P.array.set(p);N.array.set(n);
    if(sim)for(let i=0;i<P.count;i++){const b=n[i*4+3]/127;if(b<.02)continue;let x=p[i*3],y=p[i*3+1],z=p[i*3+2];const e=Math.min(1,Math.max(0,(-.07-y)/.05)),q=1-.16*e;x*=q;z=Z+(z-Z)*(1-.10*e);
        if(y<Y){const f=Y-y;y=Y-E*(1-Math.exp(-f/E))-f*T;if(lon){const a=1-.42*(1-Math.exp(-f/.07));x*=a;z=.06+(z-.06)*a;}const k=Math.max(.2,Math.exp(-f/E)+T),v=[n[i*4],n[i*4+1]/k,n[i*4+2]],l=Math.hypot(...v)||1;for(let c=0;c<3;c++)N.array[i*4+c]=Math.round(v[c]/l*127);}
        P.array[i*3]+=(x-P.array[i*3])*b;P.array[i*3+1]+=(y-P.array[i*3+1])*b;P.array[i*3+2]+=(z-P.array[i*3+2])*b;}
    P.needsUpdate=N.needsUpdate=true;g.computeBoundingSphere();};
  /* ---- vida: testa e boca deslocam pontos; pálpebra e olhar são do material, sobre o globo que já está na malha ---- */
  const vida=D=>{const O=D.olhos||[[0,0,0,0,0,0],[0,0,0,0,0,0]],P=D.palpebra||[[.2,.1,.07],[.2,.1,.07]],B=D.boca||[-70,26,0];
    return{uOl:{value:O.map(o=>new THREE.Vector4(...o.slice(0,4)))},uPa:{value:O.map(o=>new THREE.Vector2(o[4],o[5]))},uCp:{value:P.map(c=>new THREE.Vector3(...c).lerp(new THREE.Vector3(...D.pele),.7))},uFecha:{value:new THREE.Vector2()},uOlha:{value:new THREE.Vector2()},uCara:{value:new THREE.Vector4()},uBoca:{value:new THREE.Vector3(...B)}};};
  /* uCara: sobrancelha sobe, cenho fecha, canto da boca sobe, queixo desce (0 a 1) */
  const MEXE=`vec3 mexe(vec3 p){vec3 m=p*1000.,d=vec3(0.);float f=smoothstep(40.,65.,m.z),a=abs(m.x),s=sign(m.x);if(f>0.){
     vec2 q=vec2((a-32.)/20.,(m.y-14.)/11.);d.y+=exp(-dot(q,q))*(4.*uCara.x);
     q=vec2((a-14.)/11.,(m.y-10.)/10.);float g=exp(-dot(q,q))*uCara.y;d.y-=2.2*g;d.x-=s*1.6*g;
     float bx=m.x-uBoca.z;q=vec2((abs(bx)-uBoca.y)/12.,(m.y-uBoca.x)/11.);g=exp(-dot(q,q))*uCara.z;d.y+=2.6*g;d.x+=sign(bx)*1.4*g;
     q=vec2((a-40.)/18.,(m.y+30.)/15.);d.z+=1.2*uCara.z*exp(-dot(q,q));}
     float j=smoothstep(uBoca.x+1.,uBoca.x-12.,m.y)*(1.-smoothstep(52.,70.,a))*smoothstep(10.,55.,m.z);d.y-=3.*uCara.w*j;d.z-=.8*uCara.w*j;return d*.001*f+vec3(0.,d.yz*.001*(1.-f));}`;
  const OLHO=`uniform vec4 uOl[2];uniform vec2 uPa[2],uFecha,uOlha;uniform vec3 uCp[2];
    void olho(vec4 c,vec2 h,vec3 cp,float fe,inout vec2 uo,inout vec3 cor){vec2 m=vRo.xy*1000.;float t=(m.x-c.x)/(c.z-c.x);if(t<=0.||t>=1.||vRo.z<.03)return;
      float b=mix(c.y,c.w,t),arco=pow(4.*t*(1.-t),.75),me=(c.y+c.w)*.5,cima=b+(h.x-me)*arco,baixo=b+(h.y-me)*arco;if(m.y>cima+1.||m.y<baixo-1.)return;
      float dentro=smoothstep(0.,2.2,min(cima-m.y,m.y-baixo));rOlho=smoothstep(-.2,.6,min(cima-m.y,m.y-baixo));
      vec2 dx=dFdx(m),dy=dFdy(m),ux=dFdx(vMapUv),uy=dFdy(vMapUv);float det=dx.x*dy.y-dx.y*dy.x;
      if(abs(det)>1e-9){vec2 v=-uOlha*dentro*smoothstep(0.,.2,t)*smoothstep(1.,.8,t);vec2 k=vec2(v.x*dy.y-v.y*dy.x,dx.x*v.y-dx.y*v.x)/det;uo=vMapUv+ux*k.x+uy*k.y;cor=textureGrad(map,uo,ux,uy).rgb;cor=mix(cor,vec3(dot(cor,vec3(.3,.6,.1))),.45*rOlho);}
      float lin=mix(cima+.4,baixo+.5,fe);float a=max(fwidth(m.y),.15);rPal=smoothstep(lin-a,lin+a,m.y)*smoothstep(baixo-.6,baixo+.2,m.y)*smoothstep(0.,.04,fe)*smoothstep(cima+1.,cima,m.y);
      float cilio=(1.-smoothstep(0.,.8,abs(m.y-lin)))*smoothstep(0.,.25,fe)*smoothstep(0.,.1,t)*smoothstep(1.,.9,t);
      cor=mix(cor,cp*mix(vec3(.50,.40,.38),vec3(.80,.70,.66),smoothstep(cima,mix(cima,baixo,.5),m.y)),rPal);cor*=1.-.72*cilio;rOlho*=1.-rPal;}
    void olhos(inout vec2 uo,inout vec3 cor){if(vRo.x<0.)olho(uOl[0],uPa[0],uCp[0],uFecha.x,uo,cor);else olho(uOl[1],uPa[1],uCp[1],uFecha.y,uo,cor);}`;
  /* cada cabeça tem o próprio tempo. o.userData.vida: {para, olha:[x,y] de -1 a 1, dor, esforco, sono}; quem não mexe em nada já tem piscada, olhar e respiração */
  const anima=(o,t)=>{const u=o.userData,U=u.U,v=u.vida,e=v.e||(v.e={p:t+.6+Math.random()*2,o:t,x:0,y:0,ax:0,ay:0,t,s:Math.random()*99});if(v.para)return;const dt=Math.min(.1,Math.max(0,t-e.t));e.t=t;
    if(t>e.p+.34){e.p=t+(Math.random()<.14?.1:1.8+Math.random()*4.2);}const k=t-e.p,f=k<0?0:k<.075?k/.075:k<.115?1:k<.3?1-(k-.115)/.185:0,F=f*f*(3-2*f);
    if(t>e.o){e.o=t+.7+Math.random()*2.8;const g=Math.random();e.ax=g<.55?0:(Math.random()*2-1)*.8;e.ay=g<.55?0:(Math.random()*2-1)*.35;if(Math.abs(e.ax-e.x)>.6&&t>e.p+.5)e.p=t;}
    const ax=v.olha?v.olha[0]:e.ax,ay=v.olha?v.olha[1]:e.ay,q=1-Math.exp(-dt*38);e.x+=(ax-e.x)*q;e.y+=(ay-e.y)*q;
    const on=(a,b)=>Math.sin(t*a+e.s*b)*.5+.5,dor=v.dor||0,es=v.esforco||0,sono=v.sono||0,meia=Math.max(0,-e.y)*.18+sono*.45+dor*.35+es*.12;
    U.uFecha.value.set(Math.max(F,meia),Math.max(F*.98,meia));U.uOlha.value.set(e.x*2.4,e.y*1.3);
    U.uCara.value.set(Math.max(0,e.y*.5+.16*on(.31,1)*on(.83,2)-F*.1),.10*on(.23,3)+dor*.9+es*.7,.10*on(.17,4)-dor*.5,.07*on(1.35,0)+es*.45+dor*.3);};
  const foto=(src,cor)=>new Promise((ok,ruim)=>{const i=new Image();i.onload=()=>{const t=new THREE.Texture(i);t.flipY=false;t.anisotropy=4;if(cor)t.colorSpace=THREE.SRGBColorSpace;t.needsUpdate=true;ok(t);};i.onerror=()=>ruim(new Error('foto do rosto'));i.src=src;});
  /* d: {buf, cor, nor, mas, dados}; devolve a malha, com a origem entre os olhos, frente em +z e medida em metros */
  const monta=async d=>{const[map,nor,mas]=await Promise.all([foto(d.cor,1),foto(d.nor),foto(d.mas)]),D=d.dados,
      U={uMas:{value:mas},uCab:{value:lin(0x4a3220)},uBar:{value:lin(0x4a3220)},uPele:{value:new THREE.Vector3(1,1,1)},uFio:{value:1},uLuz:{value:1},...vida(D)},
      m=new THREE.MeshStandardMaterial({map,normalMap:nor,normalScale:new THREE.Vector2(1,-1),roughness:.62,metalness:0});
    m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 luz;varying vec3 vLuz,vRo;uniform vec4 uCara;uniform vec3 uBoca;\n'+MEXE).replace('#include <begin_vertex>','vec3 transformed=position+mexe(position);vLuz=luz.rgb*(255./64.);vRo=position;');
      s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D uMas;uniform vec3 uCab,uBar,uPele;uniform float uFio,uLuz;varying vec3 vLuz,vRo;float rFio,rOlho,rPal;vec3 corFio;').replace('#include <map_pars_fragment>','#include <map_pars_fragment>\n'+OLHO)
      .replace('#include <map_fragment>',`#include <map_fragment>
        {vec2 uo=vMapUv;rPal=0.;rOlho=0.;olhos(uo,diffuseColor.rgb);
         vec3 k=texture2D(uMas,uo).rgb,gl=mix(vec3(1.),vLuz,uLuz);rFio=smoothstep(.06,.94,k.r)*(1.-max(rOlho,rPal));float l=pow(k.b*2.,1.667)*mix(1.,gl.g,.7);
         vec3 fio=mix(uCab,uBar,smoothstep(.15,.85,k.g))*l;fio=mix(fio,vec3(dot(fio,vec3(.3,.6,.1))),.18*smoothstep(1.2,2.6,l));corFio=fio;
         diffuseColor.rgb=mix(diffuseColor.rgb*mix(gl,vec3(mix(1.,gl.g,.4)),rOlho)*mix(vec3(1.),uPele,max(rPal,smoothstep(.08,.42,k.b))*(1.-rOlho)),fio,rFio);}`)
      .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(mix(mix(roughnessFactor,.28,rOlho),.56,rPal),.55,rFio);')
      .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nnormal=normalize(mix(normal,nonPerturbedNormal,rPal*.85));')
      /* fio não é plástico: o brilho toma a cor do fio, morre no fundo entre as mechas e só fica na crista */
      .replace('#include <lights_fragment_end>','#include <lights_fragment_end>\n{float c=dot(corFio,vec3(.3,.6,.1)),q=rFio*uFio;vec3 t=mix(vec3(1.),corFio/max(c,.004),.55)*mix(.16,.62,smoothstep(.01,.25,c));reflectedLight.directSpecular*=mix(vec3(1.),t,q);reflectedLight.indirectSpecular*=mix(vec3(1.),t,q);}');};
    m.customProgramCacheKey=()=>'rosto2';
    const o=new THREE.Mesh(malha(d.buf,D),m);o.name='rosto';o.userData={pescoco:D.pescoco,U,vida:{},longa:D.min[1]<-.23&&!!D.barba};
    o.onBeforeRender=()=>anima(o,performance.now()/1000);return o;};
  const tinge=(o,cab,bar,pele)=>{const U=o.userData.U;U.uCab.value.copy(lin(cab));U.uBar.value.copy(lin(bar));
    const p=lin(pele),D=o.userData.pele;if(D)U.uPele.value.set(p.x/D[0],p.y/D[1],p.z/D[2]);};
  const solta=o=>{if(!o)return;if(o.parent)o.parent.remove(o);o.geometry.dispose();o.material.map.dispose();o.material.normalMap.dispose();o.userData.U.uMas.value.dispose();o.material.dispose();};
  const pronto=async d=>{const o=await monta(d);o.userData.pele=d.dados.pele.map(v=>v*1.3);return o;};
  /* um pacote por cabeça; só a que se olha fica na memória */
  const carrega=async n=>{const p=await __pacote('rosto-'+n),t=atob(p[n]),b=new Uint8Array(t.length);for(let i=0;i<t.length;i++)b[i]=t.charCodeAt(i);
    return pronto({buf:b.buffer,cor:p[n+'-cor'],nor:p[n+'-nor'],mas:p[n+'-mas'],dados:p.dados});};
  return{monta:pronto,carrega,tinge,apara,solta,anima};
})();
