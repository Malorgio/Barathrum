/* ---------- V8.89zn — FLOR DO CAMPO ----------
   O primeiro plano da ilha: espiga alta (seca, ferrugem ou roxa) e flor rasteira branco-cinza, em manchas largas.
   Mesmo mecanismo do capim (20): um campo que anda com a câmera e lê a mesma altura e a mesma densidade. Onde não há capim, não há flor. */
if(V8.grass&&V8.grassU){
  const gU=V8.grassU,rnd=V8.rnd,PI=Math.PI;
  class Geo{constructor(){this.p=[];this.n=[];this.u=[];this.i=[];}
    v(x,y,z,k,q){this.p.push(x,y,z);this.n.push(x*.4,1,z*.4);this.u.push(k,q);return this.p.length/3-1;}
    campo(MAX,sd){const g=new THREE.InstancedBufferGeometry(),r=rnd(sd),o=new Float32Array(MAX*4).map(()=>r());g.setAttribute('position',new THREE.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(this.n,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(this.u,2));g.setIndex(this.i);g.setAttribute('aOff',new THREE.InstancedBufferAttribute(o,4));g.instanceCount=MAX;return g;}}
  /* uv.x: 0 haste, 1 cabeça, 2 miolo; uv.y: altura, para o vento */
  const haste=(g,r,x,z,h,le,w)=>{const a=r()*6.28,lx=Math.cos(a),lz=Math.sin(a),cx=-lz*w,cz=lx*w;let q=null;for(let k=0;k<=2;k++){const t=k/2,d=le*t*t,f=1-t*.55,A=g.v(x+lx*d+cx*f,h*t,z+lz*d+cz*f,0,t),B=g.v(x+lx*d-cx*f,h*t,z+lz*d-cz*f,0,t);if(q)g.i.push(q[0],q[1],B,q[0],B,A);q=[A,B];}
    /* uma folha comprida que sai do meio */const b=a+2+r()*2,fx=Math.cos(b),fz=Math.sin(b),m=h*.18,A=g.v(x+cx*2,m,z+cz*2,0,.2),B=g.v(x-cx*2,m,z-cz*2,0,.2),C=g.v(x+fx*h*.26,m+h*.30,z+fz*h*.26,0,.5);g.i.push(A,B,C);return[x+lx*le,h,z+lz*le,lx,lz];};
  const espiga=(()=>{const g=new Geo(),r=rnd(811);for(let s=0;s<4;s++){const a=r()*6.28,d=.05+r()*.22,h=.62+r()*.42,[x,y,z,lx,lz]=haste(g,r,Math.cos(a)*d,Math.sin(a)*d,h,.05+r()*.10,.0065),L=.15+r()*.10,W=.017;
      for(const q of[0,PI/2]){const cx=Math.cos(q)*W,cz=Math.sin(q)*W,p=g.v(x-lx*.01,y-L*.42,z-lz*.01,1,.8),e=g.v(x+cx,y-L*.05,z+cz,1,.95),f=g.v(x-cx,y-L*.05,z-cz,1,.95),t=g.v(x+lx*.03,y+L*.62,z+lz*.03,1,1.1);g.i.push(p,e,f,e,t,f);}}return g;})();
  const flor=(()=>{const g=new Geo(),r=rnd(829);for(let s=0;s<4;s++){const a=r()*6.28,d=.04+r()*.26,h=.24+r()*.24,[x,y,z,lx,lz]=haste(g,r,Math.cos(a)*d,Math.sin(a)*d,h,.03+r()*.05,.0045),R=.030+r()*.014,ti=.45;
      const P=(b,q,al)=>[x+Math.cos(b)*q,y+al-(Math.cos(b)*lx+Math.sin(b)*lz)*q*ti,z+Math.sin(b)*q];for(let k=0;k<7;k++){const b=k/7*6.283,A=g.v(...P(b-.30,R*.30,0),1,.9),B=g.v(...P(b-.24,R,-.002),1,1),C=g.v(...P(b+.24,R,-.002),1,1),D=g.v(...P(b+.30,R*.30,0),1,.9);g.i.push(A,B,C,A,C,D);}
      const c=g.v(x,y+.010,z,2,1);const M=[0,1,2,3,4].map(k=>g.v(...P(k/5*6.283,R*.34,.004),2,1));for(let k=0;k<5;k++)g.i.push(c,M[k],M[(k+1)%5]);}return g;})();
  const mat=(uS,tipo)=>{const m=new THREE.MeshLambertMaterial({side:THREE.DoubleSide});m.userData.v8a=true;m.customProgramCacheKey=()=>'flor-campo'+tipo;m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,gU);sh.uniforms.uS={value:uS};
    sh.vertexShader=sh.vertexShader.replace('#include <common>',`#include <common>
      attribute vec4 aOff;uniform sampler2D hT,sp,nz;uniform vec3 gJ;uniform float gM,uS,uTime,uWind;uniform vec2 uC;uniform vec3 uP;varying vec3 vG;`)
     .replace('#include <beginnormal_vertex>','vec3 objectNormal=normalize(vec3(normal.x*0.5,1.0,normal.z*0.5));')
     .replace('#include <begin_vertex>',`
      vec2 pw=(aOff.xy-0.5)*uS;pw=uC+mod(pw-uC+uS*0.5,uS)-uS*0.5;vec2 tuv=(pw-gJ.xy)/gJ.z+0.5;float dens=texture2D(sp,tuv).b,dC=length(pw-uC);
      /* manchas: uma leitura larga diz qual planta manda no morro, outra miúda abre e fecha o tufo */
      float la=texture2D(nz,pw*0.0031+${tipo?'0.37':'0.11'}).r,mi=texture2D(nz,pw*0.031+${tipo?'0.7':'0.2'}).r,man=la*.62+mi*.38;
      float keep=step(aOff.z*0.9+0.08,dens*1.1)*step(${tipo?'0.535':'0.475'}+aOff.w*0.09,man)*(1.0-smoothstep(uS*0.33,uS*0.49,dC));
      float gy=texture2D(hT,tuv).r;keep*=step(gy,gM);float sc=keep*(0.72+aOff.w*0.62);
      float an=aOff.z*6.283;mat2 ro=mat2(cos(an),-sin(an),sin(an),cos(an));vec3 transformed=position*sc;transformed.xz=ro*transformed.xz;
      float gust=texture2D(nz,pw*0.016-uTime*vec2(0.030,0.018)).r,bend=uv.y*uv.y*sc*(0.04+uWind*0.36*gust+0.028*sin(uTime*1.9+pw.x*0.8+aOff.w*6.0));
      vec2 pp=pw-uP.xz;float pd=length(pp),push=(1.0-smoothstep(0.25,0.95,pd))*min(uv.y,1.0);
      transformed.x+=bend+pp.x/max(pd,0.05)*push*0.34;transformed.z+=bend*0.55+pp.y/max(pd,0.05)*push*0.34;transformed.y*=1.0-push*0.45;transformed+=vec3(pw.x,gy-0.02,pw.y);
      float qual=texture2D(nz,pw*0.0047+0.53).r;vec3 ha=mix(vec3(.050,.058,.022),vec3(.150,.118,.052),smoothstep(.42,.60,qual)*.8+.2*aOff.w)*(.55+.7*min(uv.y,1.0));
      ${tipo?'vec3 ca=mix(vec3(.44,.43,.38),vec3(.36,.31,.40),step(.80,aOff.z)),mo=vec3(.24,.15,.035);':'vec3 ca=qual<.44?vec3(.155,.085,.165):qual<.55?vec3(.235,.165,.075):vec3(.190,.078,.034),mo=ca;'}
      vG=(uv.x<.5?ha:uv.x<1.5?ca:mo)*(0.74+aOff.w*0.5);`);
    sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vG;').replace('#include <map_fragment>','diffuseColor.rgb=vG;').replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;');};return m;};
  V8.florCampo=[[espiga,2600,64,0,17],[flor,2200,46,1,19]].map(([g,n,s,t,sd])=>{const m=new THREE.Mesh(g.campo(n,sd),mat(s,t));m.frustumCulled=false;m.receiveShadow=true;m.userData.keep=true;m.userData.tag='grama';V8.grass.add(m);return m;});
}
