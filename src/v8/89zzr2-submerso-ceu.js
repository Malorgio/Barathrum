/* ---------- V8.89zzr2 — O CÉU DE DENTRO D'ÁGUA ----------
   O que fica atrás de tudo quando se está submerso (docs/SUBMERSO.md): a cor da água em toda volta e, em cima, a superfície vista de baixo.
   A pino a água deixa ver o céu, numa roda que a onda quebra; fora dessa roda ela é espelho do fundo. E a poeira viva que dá distância às coisas. */
if(V8.submerso){
  const S=V8.submerso,GLU=S.GLU,g=S.ceu=new THREE.Group();g.name='água por dentro';g.visible=false;g.userData.keep=true;scene.add(g);
  const u=S.ceuU={...S.U,...S.fotos(),uCeu:{value:new THREE.Color(.5,.7,.8)},uSol:{value:new THREE.Color(1,.95,.8)},uMar:{value:1},uRaio:{value:90}};
  const vs='varying vec3 vP;void main(){vP=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}';
  const saida='#include <colorspace_fragment>\n';
  const cup=new THREE.Mesh(new THREE.SphereGeometry(140,24,16),new THREE.ShaderMaterial({uniforms:u,vertexShader:vs.replace('vec4(vP,1.);','vec4(vP,1.);gl_Position.z=gl_Position.w*.999999;'),defines:{AG_FOTO:''},side:THREE.BackSide,depthWrite:false,depthFunc:THREE.LessEqualDepth,fog:false,toneMapped:false,fragmentShader:GLU+'varying vec3 vP;void main(){vec3 v=normalize(vP-cameraPosition);gl_FragColor=vec4(agCor(v,cameraPosition.y),1.);}'}));cup.renderOrder=1000;cup.frustumCulled=false;g.add(cup);
  /* o pano da superfície: rente ao nível, até sumir na cor da água */
  const G=new THREE.CircleGeometry(110,48);{/* e uma aba larga: de baixo d'água a margem e o céu de fora não se veem por cima da linha */const p=G.attributes.position,n=p.count,P=[...p.array],N=[...G.attributes.normal.array],U=[...G.attributes.uv.array],I=[...G.index.array];for(let i=1;i<n;i++){P.push(p.getX(i)*28,p.getY(i)*28,0);N.push(0,0,1);U.push(0,0);}for(let i=1;i<n-1;i++)I.push(i,i+n-1,i+n,i,i+n,i+1);G.setAttribute('position',new THREE.Float32BufferAttribute(P,3));G.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));G.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));G.setIndex(I);}G.rotateX(Math.PI/2);
  const sup=S.sup=new THREE.Mesh(G,new THREE.ShaderMaterial({uniforms:u,vertexShader:vs,defines:{AG_FOTO:''},side:THREE.DoubleSide,depthWrite:true,fog:false,toneMapped:false,fragmentShader:GLU+`varying vec3 vP;uniform vec3 uCeu,uSol;uniform float uMar;
    float on(vec2 p){float t=uAg.w;return agN(p*.33+vec2(t*.22,t*.10))*1.1*uMar+agN(p*.9-vec2(t*.31,-t*.24))*.46*uMar+agN(p*2.6+vec2(-t*.6,t*.5))*.15+agN(p*6.3-t*.9)*.045;}
    void main(){vec3 d=vP-cameraPosition;float l=length(d);vec3 v=d/l;if(cameraPosition.y>vP.y+.02)discard;vec2 p=vP.xz;float e=.09+l*.004,h=on(p);vec3 n=normalize(vec3((h-on(p+vec2(e,0.)))/e,1.9,(h-on(p+vec2(0.,e)))/e));
     float c=dot(v,n),f=smoothstep(.60,.74,c);/* acima de 48 graus a água é janela */
     vec3 r=reflect(v,n);r.y=-abs(r.y);vec3 es=agCorR(r,vP.y-.5,0.)*1.05;vec3 S=uAs.xyz;vec3 q=refract(v,-n,1.33);
     vec3 ce=uCeu*(.80+.45*c)+uSol*(pow(max(dot(v,S),0.),220.)*3.+pow(max(dot(v,S),0.),26.)*.55);
     vec3 k=mix(es,ce,f*.92);k+=uCeu*smoothstep(.42,.60,c)*(1.-f)*.45;k+=uSol*pow(max(dot(r,vec3(-S.x,-S.y,-S.z)),0.),8.)*.0;
     float a=exp(-l*uAg.z*1.15-l*l*uAg.z*uAg.z*.30);gl_FragColor=vec4(mix(agCor(v,cameraPosition.y),k*exp(-l*vec3(.028,.008,.007)),a),1.);}`}));sup.renderOrder=900;sup.frustumCulled=false;g.add(sup);
  /* poeira viva: grãos numa caixa de 16 m que acompanha o olho */
  const n=900,P=new Float32Array(n*3),r=V8.rnd(414);for(let i=0;i<n*3;i++)P[i]=r()*16;const gp=new THREE.BufferGeometry();gp.setAttribute('position',new THREE.BufferAttribute(P,3));
  const po=S.poeira=new THREE.Points(gp,new THREE.ShaderMaterial({uniforms:{...u,uFo:{value:1},uAlt:{value:720}},transparent:true,depthWrite:false,fog:false,toneMapped:false,vertexShader:`uniform vec4 uAg;uniform float uAlt;varying float vA;void main(){vec3 p=position;float t=uAg.w;p+=vec3(sin(t*.23+p.y*1.7)*.35+t*.05,-t*.035+sin(t*.31+p.x)*.1,cos(t*.19+p.z*1.3)*.35);p=mod(p-cameraPosition,16.)-8.;float l=length(p);p+=cameraPosition;float s=fract(position.x*7.31);vA=smoothstep(8.,3.,l)*smoothstep(.25,.9,l)*step(p.y,uAg.y-.05)*(.35+.65*fract(position.z*3.7));vec4 m=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp((.006+.014*s*s)*uAlt/max(-m.z,.1),1.,9.);}`,
    fragmentShader:GLU+'varying float vA;uniform float uFo;void main(){vec2 q=gl_PointCoord-.5;float a=smoothstep(.5,.12,length(q));vec3 k=agCor(vec3(0.,.5,0.),cameraPosition.y)*1.5+.05*uFo;gl_FragColor=vec4(k,a*vA*.55*uFo);}'}));po.frustumCulled=false;po.renderOrder=6;g.add(po);
  S.poeCeu=p=>{cup.position.copy(p);sup.position.set(p.x,S.U.uAg.value.y,p.z);};
}
