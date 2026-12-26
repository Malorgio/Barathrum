/* O que sai da boca: óleo. Sai escuro, acende a um metro e pouco do dente, sobe em fumaça preta e fica queimando onde cai.
   Uma malha de pontos só, sem luz própria por partícula: barato. Serve à prévia e ao jogo. */
export const fazFogo=(THREE,{n=420,chao=()=>0}={})=>{
  const g=new THREE.BufferGeometry(),P=new Float32Array(n*3).fill(-999),A=new Float32Array(n*4),q=[];for(let i=0;i<n;i++)q.push({v:0,x:0,y:-999,z:0,a:0,b:0,c:0,t:0,d:1,s:1,k:0,r:0});
  g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('aF',new THREE.BufferAttribute(A,4));
  const u={uH:{value:720},uL:{value:1},uE:{value:1}},m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,uniforms:u,
   vertexShader:'attribute vec4 aF;varying vec4 vF;uniform float uH;void main(){vF=aF;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(420.,aF.y*uH*projectionMatrix[1][1]*.5/max(.3,-m.z));}',
   fragmentShader:`varying vec4 vF;uniform float uL,uE;float h(vec2 a){return fract(sin(dot(a,vec2(127.1,311.7)))*43758.5);}float n(vec2 a){vec2 i=floor(a),f=fract(a);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
   void main(){float t=vF.x,k=vF.z;vec2 p=gl_PointCoord*2.-1.;float s=sin(vF.w*6.+t*1.4),c=cos(vF.w*6.+t*1.4);vec2 q=mat2(c,-s,s,c)*p;float no=n(q*2.3+vF.w*31.)*.6+n(q*5.1-vF.w*17.+t*2.)*.4,r=length(p);float f=smoothstep(1.,.15,r+(no-.5)*.95);if(f<.01)discard;
    /* 0 jato, 1 poça em chama, 2 brasa */vec3 co;float al;
    if(k<.5){float ol=smoothstep(.10,.02,t),fu=smoothstep(.34,.80,t+(no-.5)*.35);float qt=clamp(f*1.25-t*.55,0.,1.);vec3 ch=mix(vec3(.55,.035,.004),mix(vec3(1.9,.42,.035),vec3(2.9,1.55,.42),smoothstep(.55,.95,qt)),smoothstep(.12,.6,qt))*uE;co=mix(ch,vec3(.016,.013,.011)*uL,fu);co=mix(co,vec3(.020,.010,.005)*uL,ol);al=f*mix(.62,.34,fu)*mix(1.,.85,ol)*smoothstep(1.,.75,t);float ad=mix(.32,1.,max(fu,ol));gl_FragColor=vec4(co*al,al*ad);}
    else if(k<1.5){vec2 z=vec2(p.x*1.25,p.y);float w=n(vec2(z.x*2.6+vF.w*9.,z.y*1.7+t*9.+vF.w*3.)),la=smoothstep(.62,.0,abs(z.x)+max(0.,-z.y)*.62+(w-.5)*.75-(z.y>0.?.05:.0)),alt=smoothstep(-1.,.8,z.y+(w-.5)*.8);float qt=clamp(la*1.2-(1.-alt)*.55,0.,1.);co=mix(vec3(.70,.06,.006),vec3(2.4,.95,.16),smoothstep(.2,.8,qt))*uE;al=la*smoothstep(0.,.35,qt)*smoothstep(1.,.7,t)*smoothstep(0.,.06,t);gl_FragColor=vec4(co*al*.8,al*.30);}
    else{al=smoothstep(1.,.2,r)*smoothstep(1.,.5,t);gl_FragColor=vec4(vec3(2.6,.75,.08)*uE*al,al*.2);}
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`});
  const o=new THREE.Points(g,m);o.frustumCulled=false;o.renderOrder=6;let i=0;const cai=[];
  const novo=(x,y,z,a,b,c,d,s,k)=>{const p=q[i];i=(i+1)%n;p.v=1;p.x=x;p.y=y;p.z=z;p.a=a;p.b=b;p.c=c;p.t=0;p.d=d;p.s=s;p.k=k;p.r=Math.random();return p;};
  return{o,u,novo,cai,limpa(){for(const p of q)p.v=0;},
   /* cospe: boca (x,y,z), direção unitária, quantos por segundo já multiplicados por dt */
   cospe(x,y,z,dx,dy,dz,k){for(let e=0;e<k;e++){const s=20+4*Math.random(),j=()=>(Math.random()-.5)*2.5;novo(x+dx*.2,y+dy*.2,z+dz*.2,dx*s+j(),dy*s+j(),dz*s+j(),1.15+.65*Math.random(),1,0);}},
   passa(dt){const vi=q;let ativo=0;for(let e=0;e<n;e++){const p=vi[e];if(p.v){p.t+=dt/p.d;if(p.t>=1){p.v=0;p.y=-999;}else{ativo++;if(p.k===0){const f=Math.exp(-dt*(.7+p.t*2.4));p.a*=f;p.c*=f;p.b=p.b*f+(p.t<.3?-5.5:4.2)*dt;const h=chao(p.x,p.z);p.x+=p.a*dt;p.y+=p.b*dt;p.z+=p.c*dt;if(p.y<h+.12&&p.t<.75){if(!p.no&&Math.random()<.40){cai.push([p.x,h,p.z]);novo(p.x,h+.38,p.z,0,0,0,2.2+2.6*Math.random(),1.0+.7*Math.random(),1);}p.no=1;p.y=h+.12;p.b=Math.abs(p.b)*.15+.8;p.a*=.72;p.c*=.72;}}else if(p.k===2){p.b+=.6*dt;p.x+=(p.a+Math.sin(p.t*19+p.r*9)*.5)*dt;p.y+=p.b*dt;p.z+=p.c*dt;}}}else p.no=0;
     P[e*3]=p.x;P[e*3+1]=p.v?p.y:-999;P[e*3+2]=p.z;A[e*4]=p.t;A[e*4+1]=p.v?(p.k===0?p.s*(.16+2.7*Math.pow(p.t,.62)):p.k===1?p.s:.05*p.s):0;A[e*4+2]=p.k;A[e*4+3]=p.r;}
     g.attributes.position.needsUpdate=g.attributes.aF.needsUpdate=true;o.visible=ativo>0;return ativo;}};};
