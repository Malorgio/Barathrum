/* O que sai da boca: óleo. Sai escuro, acende a um metro e pouco do dente, sobe em fumaça preta e fica queimando onde cai.
   Uma malha de pontos só, sem luz própria por partícula: barato. Serve à prévia e ao jogo. */
export const fazFogo=(THREE,{n=420,chao=()=>0}={})=>{
  const g=new THREE.BufferGeometry(),P=new Float32Array(n*3).fill(-999),A=new Float32Array(n*4),q=[];for(let i=0;i<n;i++)q.push({v:0,x:0,y:-999,z:0,a:0,b:0,c:0,t:0,d:1,s:1,k:0,r:0});
  g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('aF',new THREE.BufferAttribute(A,4));
  /* ruído pronto numa imagem que se repete: o jato cobre muita tela, e fazer a conta em cada ponto custava caro */const RN=128,rn=new Uint8Array(RN*RN*4),rg=new Float32Array(1024).map(()=>Math.random());for(let y=0;y<RN;y++)for(let x=0;x<RN;x++){const a=x/4,b=y/4,i=a|0,j=b|0,s=t=>t*t*(3-2*t),X=s(a-i),Y=s(b-j),w=(p,q)=>rg[(q%32)*32+p%32],v=(w(i,j)*(1-X)+w(i+1,j)*X)*(1-Y)+(w(i,j+1)*(1-X)+w(i+1,j+1)*X)*Y;rn.fill(v*255,(y*RN+x)*4,(y*RN+x)*4+4);}const tN=new THREE.DataTexture(rn,RN,RN,THREE.RGBAFormat);tN.wrapS=tN.wrapT=THREE.RepeatWrapping;tN.magFilter=tN.minFilter=THREE.LinearFilter;tN.needsUpdate=true;
  const u={tN:{value:tN},uH:{value:720},uL:{value:1},uE:{value:1}},m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,uniforms:u,
   vertexShader:'attribute vec4 aF;attribute float aG;varying vec4 vF;varying float vG;uniform float uH;void main(){vF=aF;vG=aG;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(380.,aF.y*uH*projectionMatrix[1][1]*.5/max(.3,-m.z));}',
   fragmentShader:`varying vec4 vF;varying float vG;uniform float uL,uE;uniform sampler2D tN;float n(vec2 a){return texture2D(tN,a*.03125).r;}
   void main(){float t=vF.x,k=vF.z;vec2 p=gl_PointCoord*2.-1.;if(dot(p,p)>1.55)discard;float s=sin(vF.w*6.+t*1.4),c=cos(vF.w*6.+t*1.4);vec2 q=mat2(c,-s,s,c)*p;float no=n(q*2.3+vF.w*31.)*.6+n(q*5.1-vF.w*17.+t*2.)*.4,r=length(p);float f=smoothstep(1.,.15,r+(no-.5)*.95);/* some antes de cortar no chão */f*=smoothstep(-.02,.30,vG-(gl_PointCoord.y-.5));if(f<.01)discard;
    /* 0 jato, 1 poça em chama, 2 brasa */vec3 co;float al;
    if(k<.5){float ol=smoothstep(.055,.01,t),fu=smoothstep(.34,.80,t+(no-.5)*.35);float qt=clamp(f*1.25-t*.55,0.,1.);vec3 ch=mix(vec3(.55,.035,.004),mix(vec3(1.35,.26,.022),vec3(2.1,.86,.16),smoothstep(.62,.98,qt)),smoothstep(.12,.6,qt))*uE;co=mix(ch,vec3(.016,.013,.011)*uL,fu);co=mix(co,vec3(.020,.010,.005)*uL,ol);al=f*mix(.62,.34,fu)*mix(1.,.85,ol)*smoothstep(1.,.75,t);float ad=mix(.62,1.,max(fu,ol));gl_FragColor=vec4(co*al,al*ad);}
    else if(k<1.5){vec2 z=vec2(p.x*1.25,p.y);float w=n(vec2(z.x*2.6+vF.w*9.,z.y*1.7+t*9.+vF.w*3.)),la=smoothstep(.62,.0,abs(z.x)+max(0.,-z.y)*.62+(w-.5)*.75-(z.y>0.?.05:.0)),alt=smoothstep(-1.,.8,z.y+(w-.5)*.8);float qt=clamp(la*1.2-(1.-alt)*.55,0.,1.);co=mix(vec3(.70,.06,.006),vec3(2.4,.95,.16),smoothstep(.2,.8,qt))*uE;al=la*smoothstep(0.,.35,qt)*smoothstep(1.,.7,t)*smoothstep(0.,.06,t);gl_FragColor=vec4(co*al*.8,al*.30);}
    else if(k<2.5){al=smoothstep(1.,.2,r)*smoothstep(1.,.5,t);gl_FragColor=vec4(vec3(1.5,.30,.02)*uE*al,al*.85);}
    /* pó que o peso levanta */else{al=f*.55*smoothstep(1.,.15,t)*smoothstep(0.,.05,t);gl_FragColor=vec4(mix(vec3(.20,.17,.135),vec3(.33,.29,.24),no)*uL*al,al);}
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`});
  const G=new Float32Array(n).fill(9);g.setAttribute('aG',new THREE.BufferAttribute(G,1));const o=new THREE.Points(g,m);o.frustumCulled=false;o.renderOrder=6;let i=0;const cai=[];
  const novo=(x,y,z,a,b,c,d,s,k)=>{const p=q[i];i=(i+1)%n;p.v=1;p.x=x;p.y=y;p.z=z;p.a=a;p.b=b;p.c=c;p.t=0;p.d=d;p.s=s;p.k=k;p.r=Math.random();return p;};
  return{o,u,novo,cai,limpa(){for(const p of q)p.v=0;},
   /* cospe: boca (x,y,z), direção unitária, quantos por segundo já multiplicados por dt */
   cospe(x,y,z,dx,dy,dz,k){for(let e=0;e<k;e++){const s=22+7*Math.random(),j=()=>(Math.random()-.5)*3.4;const q=.1+Math.random()*.55;novo(x+dx*q,y+dy*q,z+dz*q,dx*s+j(),dy*s+j(),dz*s+j(),1.25+.85*Math.random(),1.10,0);}},
   /* pó em anel: onde o peso cai */
   po(x,z,f){const h=chao(x,z);for(let e=0;e<14*f;e++){const a=Math.random()*6.283,s=(2+4*Math.random())*f;novo(x+Math.cos(a)*.5,h+.25,z+Math.sin(a)*.5,Math.cos(a)*s,.5+1.1*Math.random()*f,Math.sin(a)*s,1.3+1.3*Math.random(),.9+.8*f*Math.random(),3);}},
   passa(dt){const vi=q;let ativo=0;for(let e=0;e<n;e++){const p=vi[e];if(p.v){p.t+=dt/p.d;if(p.t>=1){p.v=0;p.y=-999;}else{ativo++;if(p.k===0){const f=Math.exp(-dt*(.7+p.t*2.4));p.a*=f;p.c*=f;p.b=p.b*f+(p.t<.3?-5.5:4.2)*dt;const h=chao(p.x,p.z);p.x+=p.a*dt;p.y+=p.b*dt;p.z+=p.c*dt;if(p.y<h+.12&&p.t<.75){if(!p.no&&Math.random()<.40){cai.push([p.x,h,p.z]);novo(p.x,h+.38,p.z,0,0,0,2.2+2.6*Math.random(),1.0+.7*Math.random(),1);}p.no=1;p.y=h+.12;p.b=Math.abs(p.b)*.15+.8;p.a*=.72;p.c*=.72;}}else if(p.k===3){const f=Math.exp(-dt*2.2);p.a*=f;p.c*=f;p.b=p.b*f+.10*dt;p.x+=p.a*dt;p.y+=p.b*dt;p.z+=p.c*dt;}else if(p.k===2){p.b+=.6*dt;p.x+=(p.a+Math.sin(p.t*19+p.r*9)*.5)*dt;p.y+=p.b*dt;p.z+=p.c*dt;}}}else p.no=0;
     P[e*3]=p.x;P[e*3+1]=p.v?p.y:-999;P[e*3+2]=p.z;A[e*4]=p.t;A[e*4+1]=p.v?(p.k===0?p.s*(.20+3.3*Math.pow(p.t,.75)):p.k===1?p.s:p.k===3?p.s*(.5+1.9*Math.sqrt(p.t)):.05*p.s):0;G[e]=p.v&&p.k!==1?(p.y-chao(p.x,p.z))/Math.max(.1,A[e*4+1]):9;A[e*4+2]=p.k;A[e*4+3]=p.r;}
     g.attributes.position.needsUpdate=g.attributes.aF.needsUpdate=g.attributes.aG.needsUpdate=true;o.visible=ativo>0;return ativo;}};};
