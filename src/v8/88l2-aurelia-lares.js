/* ---------- V8.41c — AURELIA PORTAS ADENTRO: A OFICINA ----------
   As mãos que erguem as casas de 88l3: parede com vão, móvel, pano, luz assada ao entrar e quem mora ali.
   Zona própria sob a cidade; cada casa se monta na primeira visita, com as fotos de pedra e madeira da obra (88j).
   Fogo, velas e dia chegam a cada canto por visibilidade medida (o móvel faz sombra); o sol da janela segue a hora. */
{
  const S=V8.aurelia,{mundo,ang,RUA,solta}=S,{ss,mix,clamp}=V8,hyp=Math.hypot,PI=Math.PI,Z='laresaurelia',cx=1700,cz=-420,fy=-60,M4=THREE.Matrix4,V=(x,y,z)=>new THREE.Vector3(x,y,z);
  const folga=()=>new Promise(r=>setTimeout(r,0)),CASAS=[];let alvo=null,aqui=null;
  ZONES[Z]={name:'Aurelia, portas adentro',sub:'',fy,cx,cz};wallsByZone[Z]=[];V8_TELAS.fotos[Z]=V8_TELAS.fotos.aurelia;
  {const _f=floorYAt;floorYAt=function(zone,x,z){return zone===Z?fy:_f(zone,x,z);};}
  const raiz=new THREE.Group();raiz.name='lares';raiz.userData.keep=true;raiz.visible=false;scene.add(raiz);
  const casaEm=(x,z)=>CASAS.find(c=>Math.abs(x-c.ox)<c.X+.6&&Math.abs(z-c.oz)<c.D+.6)||null;
  /* ================= MATÉRIA ================= */
  const ve=n=>Array.from({length:n},()=>new THREE.Vector4()),v3=n=>Array.from({length:n},()=>V(0,0,0));
  const U={uP:{value:ve(4)},uC:{value:v3(4)},uDia:{value:V(0,0,0)},uAmb:{value:V(0,0,0)},uJ:{value:ve(3)},uJz:{value:0},uSol:{value:V(0,0,1)},uSolC:{value:V(0,0,0)}},MT={};
  const cria=k=>{const F=S.fotos,ob=k.startsWith('obj:');let tB=null,tR=null,modo=3,o={roughness:.85,metalness:0};
    if(ob){const[,id,i]=k.split(':'),m=V8.objeto(id).children[i].material;tB=m.map;tR=m.normalMap;modo=tB?2:3;o={roughness:m.roughness,metalness:m.metalness,color:m.color,transparent:m.transparent,opacity:m.opacity};}
    else if(k==='vidro')o={roughness:.12,transparent:true,opacity:.42,depthWrite:false,side:THREE.DoubleSide};
    else if(F.FT[k]){tB=F.FT[k].A;tR=F.FT[k].N;modo=0;}else if(F.TX[k]){tB=F.TX[k];modo=1;o={roughness:{bronze:.4,ferro:.55,cera:.38,chumbo:.6}[k]||.94,metalness:{bronze:.75,ferro:.55,chumbo:.3}[k]||0,side:k==='pano'?THREE.DoubleSide:THREE.FrontSide};}
    const m=new THREE.MeshStandardMaterial(o);m.name='lar-'+k;m.userData.v8a=true;m.envMapIntensity=.22;
    m.onBeforeCompile=s=>{Object.assign(s.uniforms,U,{tB:{value:tB},tR:{value:tR},tN:{value:F.ruido()}});
      s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 aC,aV;attribute float aD;varying vec4 wC,wV;varying float wD;varying vec3 vW;varying vec2 vT;').replace('#include <begin_vertex>','#include <begin_vertex>\nwC=aC;wV=aV;wD=aD;vW=(modelMatrix*vec4(position,1.)).xyz;vT=uv;');
      let f=s.fragmentShader.replace('#include <common>',`#include <common>
varying vec4 wC,wV;varying float wD;varying vec3 vW;varying vec2 vT;uniform sampler2D tB,tR,tN;uniform vec4 uP[4],uJ[3];uniform vec3 uC[4],uDia,uAmb,uSol,uSolC;uniform float uJz;`)
       .replace('#include <map_fragment>',modo===3?'diffuseColor.rgb*=wC.rgb;':`vec4 bt=texture2D(tB,vT);${modo===2?'diffuseColor.rgb*=bt.rgb*wC.rgb;':'diffuseColor.rgb*=bt.rgb*bt.rgb*wC.rgb;'}{float g=texture2D(tN,vW.xz*.11+vW.y*.09).r;diffuseColor.rgb*=.85+.3*g;diffuseColor.rgb*=mix(vec3(.62,.56,.5),vec3(1.),smoothstep(.15,.75,wC.a));}`)
       .replace('#include <lights_fragment_begin>',THREE.ShaderChunk.lights_fragment_begin.replace(/NUM_DIR_LIGHTS/g,'0')/* o sol daqui entra pela janela, não pela luz da rua */.replace('IncidentLight directLight;','IncidentLight directLight;float sF=1.,c0=0.;').replace('getPointLightInfo( pointLight, geometryPosition, directLight );','getPointLightInfo( pointLight, geometryPosition, directLight );c0=directLight.color.r;').replace(/(\n\s*)(if\(directLight[^\n]*?\))?RE_Direct\( directLight/,(q,a,b)=>a+'if(abs(fract(pointLight.distance*10.)-.37)<.03){if(c0>.0001)sF=min(sF,directLight.color.r/c0);directLight.color=vec3(0.);}'+a+(b||'')+'RE_Direct( directLight'))
       .replace('#include <aomap_fragment>',`{vec3 n=inverseTransformDirection(normal,viewMatrix),e=normalize(cameraPosition-vW),so=vec3(0.),es=vec3(0.);float ru=max(roughnessFactor,.08),ex=2./(ru*ru*ru*ru)-1.;ex=clamp(ex,2.,300.);float ks=(ex+2.)*.06;
        for(int i=0;i<4;i++){if(uC[i].x*wV[i]<.002)continue;vec3 l=uP[i].xyz-vW;float d2=dot(l,l);if(d2>uP[i].w*uP[i].w*9.)continue;l*=inversesqrt(d2);float r2=uP[i].w*uP[i].w;vec3 c=uC[i]*wV[i]*(i==0?mix(.25,1.,sF):1.)*max(0.,1.-d2/(r2*9.))/(1.+4.*d2/r2);so+=c*(max(dot(n,l),0.)*.86+.14*(.5+.5*dot(n,l)));es+=c*max(dot(n,l),0.)*ks*pow(max(dot(n,normalize(l+e)),0.),ex);}
        vec3 q=vec3(0.);if(uSol.z>.02&&uSolC.x>.01&&wC.a>.12){float t=(uJz-vW.z)/uSol.z;vec2 h=vW.xy+uSol.xy*t;float w=.012+.012*t;for(int i=0;i<3;i++){vec2 a=uJ[i].zw-abs(h-uJ[i].xy);float k=smoothstep(-w,w,a.x)*smoothstep(-w,w,a.y);vec2 g=abs(fract((h-uJ[i].xy+uJ[i].zw)/vec2(.23,.26)+.5)-.5)*vec2(.23,.26);k*=mix(.3,1.,smoothstep(.013-w,.013+w,g.x))*mix(.3,1.,smoothstep(.013-w,.013+w,g.y));q+=uSolC*k*max(dot(n,uSol),0.);}q*=smoothstep(.12,.5,wC.a);}
        vec3 al=diffuseColor.rgb*(1.-metalnessFactor*.85),fo=mix(vec3(.05),diffuseColor.rgb*1.6,metalnessFactor);
        reflectedLight.indirectDiffuse=reflectedLight.indirectDiffuse*wC.a*.5+al*(so+uDia*wD+q+uAmb*wC.a);reflectedLight.indirectSpecular*=wC.a;reflectedLight.directSpecular+=fo*(es+uDia*wD*(1.-ru)*.5);}`);
      if(!o.metalness&&k!=='vidro')f=f.replace('#include <lights_fragment_maps>','');/* pedra e pau não pedem reflexo do céu: duas leituras caras a menos */
      if(modo===0)f=f.replace('#include <roughnessmap_fragment>','float roughnessFactor=clamp(bt.a*1.05,.25,1.);');
      if(modo===0||modo===2&&tR)f=f.replace('#include <normal_fragment_maps>','{vec3 mn=texture2D(tR,vT).xyz*2.-1.;vec3 q0=dFdx(-vViewPosition),q1=dFdy(-vViewPosition);vec2 s0=dFdx(vT),s1=dFdy(vT);vec3 a1=cross(q1,normal),a0=cross(normal,q0);vec3 tt=a1*s0.x+a0*s1.x,bb=a1*s0.y+a0*s1.y;float de=max(dot(tt,tt),dot(bb,bb));float sc=de==0.?0.:inversesqrt(de);normal=normalize(tt*mn.x*sc+bb*mn.y*sc+normal*mn.z);}');
      s.fragmentShader=f;};
    m.customProgramCacheKey=()=>'lar'+modo+(o.metalness?'m':k==='vidro'?'v':'')+(tR?'n':'')+(modo===1?'t':'');return m;};
  const brasaM=new THREE.MeshBasicMaterial({color:0xff7a28,fog:false}),ceuM=new THREE.MeshBasicMaterial({color:0xffffff,fog:false});brasaM.userData.v8a=ceuM.userData.v8a=true;
  const mat=k=>k==='brasa'?brasaM:k==='ceu'?ceuM:MT[k]||(MT[k]=cria(k));
  /* ================= MÃOS ================= */
  let K=null,mt=new M4(),bk='base';const R=V8.rnd(4107);
  /* cor de hx() é a cor final: a trama do pano ou do papel entra só como textura */
  const MED={},media=k=>{if(MED[k])return MED[k];const t=S.fotos.TX[k];if(!t)return MED[k]=[1,1,1];const n=16,rt=new THREE.WebGLRenderTarget(n,n,{depthBuffer:false}),d=new Uint8Array(n*n*4),q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({uniforms:{t:{value:t}},vertexShader:'varying vec2 w;void main(){w=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 w;uniform sampler2D t;void main(){vec4 c=texture2D(t,w);gl_FragColor=vec4(c.rgb*c.rgb,1.);}',depthTest:false,depthWrite:false,blending:THREE.NoBlending})),ce=new THREE.Scene(),a=renderer.getRenderTarget(),tm=renderer.toneMapping;q.frustumCulled=false;ce.add(q);renderer.toneMapping=THREE.NoToneMapping;renderer.setRenderTarget(rt);V8.renderCru.call(renderer,ce,new THREE.OrthographicCamera(-1,1,1,-1,0,1));renderer.readRenderTargetPixels(rt,0,0,n,n,d);renderer.setRenderTarget(a);renderer.toneMapping=tm;rt.dispose();q.material.dispose();q.geometry.dispose();const m=[0,0,0];for(let i=0;i<d.length;i++)if(i%4<3)m[i%4]+=d[i]/255/n/n;return MED[k]=m.map(v=>Math.max(.05,v));};
  const poe=(k,g,m,cor=1,o={})=>{if(!g.index){const n=g.attributes.position.count;g.setIndex(Array.from({length:n},(_,i)=>i));}if(cor.abs){const q=media(k);cor=cor.map((v,i)=>v/q[i]);}(K.P[bk+'|'+k]=K.P[bk+'|'+k]||[]).push({g,M:mt.clone().multiply(m),cor:Array.isArray(cor)?cor:[cor,cor,cor],o});};
  const em=(x,y,z,ry,f)=>{const a=mt;mt=a.clone().multiply(new M4().makeRotationY(ry).setPosition(x,y,z));f();mt=a;};
  const so=(b,f)=>{const a=bk;bk=b;f();bk=a;};
  const T=(x,y,z,rx=0,ry=0,rz=0,s=1)=>new M4().compose(V(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz,'YXZ')),typeof s==='number'?V(s,s,s):V(...s));
  const hx=(h,k=1)=>{const c=new THREE.Color(h);return Object.assign([c.r*k,c.g*k,c.b*k],{abs:1});};
  const oc=(w,h,d,M,f=1)=>{if(bk!=='base'||Math.max(w,h,d)<.22)return;const A=mt.clone().multiply(M),e=A.elements;K.occ.push({x:e[12],y:e[13],z:e[14],c:Math.cos(Math.atan2(e[8],e[10])),s:Math.sin(Math.atan2(e[8],e[10])),a:w/2*f,b:h/2*f,d:d/2*f,r:hyp(w,h,d)/2});};
  const caixaG=(w,h,d,veio,seg=.45)=>{const P=[],N=[],T_=[],I=[];const ou=R()*3,ov=R()*3;
    const face=(o,u,v,a,b,n)=>{const i=Math.max(1,Math.min(16,Math.round(a/seg))),j=Math.max(1,Math.min(16,Math.round(b/seg))),k=P.length/3,vira=veio&&b>a;
      for(let y=0;y<=j;y++)for(let x=0;x<=i;x++){const s=x/i*a,t=y/j*b;P.push(o[0]+u[0]*s+v[0]*t,o[1]+u[1]*s+v[1]*t,o[2]+u[2]*s+v[2]*t);N.push(...n);T_.push(ou+(vira?t:s),ov+(vira?s:t));}
      for(let y=0;y<j;y++)for(let x=0;x<i;x++){const q=k+y*(i+1)+x;I.push(q,q+1,q+i+1,q+1,q+i+2,q+i+1);}};
    const a=w/2,b=h/2,c=d/2;face([-a,-b,c],[1,0,0],[0,1,0],w,h,[0,0,1]);face([a,-b,-c],[-1,0,0],[0,1,0],w,h,[0,0,-1]);face([a,-b,c],[0,0,-1],[0,1,0],d,h,[1,0,0]);face([-a,-b,-c],[0,0,1],[0,1,0],d,h,[-1,0,0]);face([-a,b,c],[1,0,0],[0,0,-1],w,d,[0,1,0]);face([-a,-b,-c],[1,0,0],[0,0,1],w,d,[0,-1,0]);
    return geo(P,N,T_,I);};
  const geo=(P,N,U_,I)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));if(N)g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U_,2));g.setIndex(I);if(!N)g.computeVertexNormals();return g;};
  /* caixa: y é a base */
  const B=(k,w,h,d,x,y,z,cor=1,o={})=>{const M=T(x,y+h/2,z,o.rx,o.ry,o.rz);poe(k,caixaG(w,h,d,k==='madeira',o.seg),M,cor,o);if(o.oc!==false&&!o.rx&&!o.rz)oc(w,h,d,M);};
  const uvm=(g,a,b,vira)=>{const u=g.attributes.uv,q=R();for(let i=0;i<u.count;i++){const x=u.getX(i)*a+q,y=u.getY(i)*b;u.setXY(i,vira?y:x,vira?x:y);}return g;};
  /* cilindro em pé, y é a base */
  const C=(k,r0,r1,h,x,y,z,cor=1,o={})=>{const M=T(x,y+h/2,z,o.rx,o.ry,o.rz);poe(k,uvm(new THREE.CylinderGeometry(r1,r0,h,o.n||12,1,!!o.oco),2*PI*Math.max(r0,r1),h,k==='madeira'),M,cor,o);if(o.oc!==false&&!o.rx&&!o.rz)oc(r0*1.7,h,r0*1.7,M);};
  const pau=(k,a,b,r,cor=1,r2=r,n=7)=>{const p=V(...a),q=V(...b),d=q.clone().sub(p),l=d.length();poe(k,uvm(new THREE.CylinderGeometry(r2,r,l,n),2*PI*r,l,k==='madeira'),new M4().compose(p.add(q).multiplyScalar(.5),new THREE.Quaternion().setFromUnitVectors(V(0,1,0),d.normalize()),V(1,1,1)),cor);};
  const torno=(k,p,x,y,z,cor=1,o={})=>poe(k,uvm(new THREE.LatheGeometry(p.map(q=>new THREE.Vector2(q[0],q[1])),o.n||16),1,.6),T(x,y,z,o.rx,o.ry,o.rz,o.s),cor,o);
  const toro=(k,r,t_,x,y,z,cor=1,o={})=>poe(k,uvm(new THREE.TorusGeometry(r,t_,o.m||6,o.n||18,o.arco||2*PI),2*PI*r,.2),T(x,y,z,o.rx,o.ry,o.rz,o.s),cor,o);
  const corda=(k,L,r,cor=1,n=20)=>poe(k,uvm(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(L.map(p=>V(...p))),n,r,5),1.5,.1),new M4(),cor);
  /* almofada, saco, pão, colchão: caixa macia; y é a base */
  const fofo=(k,w,h,d,x,y,z,cor=1,o={})=>{const g=new THREE.SphereGeometry(1,o.n||18,o.m||12),p=g.attributes.position,e=o.e||.45,f=v=>Math.sign(v)*Math.pow(Math.abs(v),e);for(let i=0;i<p.count;i++){const X=p.getX(i),Y=p.getY(i),W=p.getZ(i),q=Math.max(1e-6,hyp(X,W)),c=X/q,s=W/q,l=Math.pow(Math.min(1,q),e);p.setXYZ(i,f(c)*l*w/2,Math.sign(Y)*Math.pow(Math.abs(Y),.8)*h/2,f(s)*l*d/2);}g.computeVertexNormals();const M=T(x,y+h/2,z,o.rx,o.ry,o.rz);poe(k,uvm(g,(w+d)*2,h+Math.min(w,d)),M,cor,o);if(o.oc!==false)oc(w,h,d,M,.85);};
  /* pano: superfície livre, f(s,t) em 0..1 */
  const pano=(f,a,b,cor=1,o={})=>{const P=[],U_=[],I=[],L=o.L||[1,1];for(let j=0;j<=b;j++)for(let i=0;i<=a;i++){P.push(...f(i/a,j/b));U_.push(i/a*L[0],j/b*L[1]);}for(let j=0;j<b;j++)for(let i=0;i<a;i++){const q=j*(a+1)+i;I.push(q,q+1,q+a+1,q+1,q+a+2,q+a+1);}poe(o.k||'pano',geo(P,null,U_,I),new M4(),cor,{dois:1,...o});};
  /* cortina ou capa pendurada: da barra para baixo, com dobra */
  const cortina=(x,y,z,w,h,ry,cor,n=5,am=.05,o={})=>em(x,y,z,ry,()=>{const q=R()*6;pano((s,t)=>[(s-.5)*w*(1+(o.abre||0)*t),-t*h,Math.sin(s*n*2*PI+q)*am*(.35+.65*t)+Math.sin(s*5+t*3+q)*am*.4],Math.round(n*7),6,cor,{L:[w*1.5,h]});if(o.oc!==false)oc(w,h,.06,T(0,-h/2,0));});
  const OB=(id,x,y,z,ry=0,s=1.12,o={})=>{V8.objeto(id).children.forEach((m,i)=>poe('obj:'+id+':'+i,m.geometry,T(x,y,z,o.rx,ry,o.rz,s),o.cor||1,{leve:1,cru:1}));const t=V8.objeto(id).children[0].geometry;t.computeBoundingBox();const b=t.boundingBox,w=(b.max.x-b.min.x)*s,h=(b.max.y-b.min.y)*s,d=(b.max.z-b.min.z)*s;if(!o.rx&&!o.rz)oc(w,h,d,T(x,y+h/2,z,0,ry),.8);};
  /* o que segura o passo: retângulo em volta de um móvel, no referencial de quem chama */
  const bate=(x,z,w,d)=>{const p=V(x,0,z).applyMatrix4(mt),e=mt.elements,c=Math.abs(e[0]),s=Math.abs(e[8]),a=w*c+d*s,b=w*s+d*c;K.col.push([p.x,p.z,a,b]);};
  const chama=(x,y,z,h,tipo,quem)=>{const p=V(x,y,z).applyMatrix4(mt);K.cham.push({p,h,tipo,quem});};
  const luz=(x,y,z,cor,k,r,quem)=>{const p=V(x,y,z).applyMatrix4(mt);K.luz.push({p,cor,k,r,quem});};
  /* ================= PAREDES ================= */
  const folha=(k,o,u,v,W,H,furos,cor)=>{const g=(L,q)=>{const s=new Set([0,L]);for(let a=.3;a<L-.1;a+=.3)s.add(+a.toFixed(2));for(const f of furos){s.add(f[q]);s.add(f[q+2]);}if(q===1&&K.c.dado)s.add(K.c.dado[0]);return[...s].filter(x=>x>=0&&x<=L).sort((a,b)=>a-b).filter((x,i,A)=>!i||x-A[i-1]>1e-3);};
    const a=g(W,0),b=g(H,1),P=[],N=[],U_=[],I=[],cc=[],n=V(...u).cross(V(...v));for(const t of b)for(const s of a){P.push(o[0]+u[0]*s+v[0]*t,o[1]+u[1]*s+v[1]*t,o[2]+u[2]*s+v[2]*t);N.push(n.x,n.y,n.z);U_.push(s+o[0]*.37+o[2]*.61,t);}
    for(let j=0;j<b.length-1;j++)for(let i=0;i<a.length-1;i++){const s=(a[i]+a[i+1])/2,t=(b[j]+b[j+1])/2;if(furos.some(f=>s>f[0]&&s<f[2]&&t>f[1]&&t<f[3]))continue;const q=j*a.length+i;I.push(q,q+1,q+a.length,q+1,q+a.length+1,q+a.length);}
    poe(k,geo(P,N,U_,I),new M4(),cor);};
  function casca(c){const{X,D,h,par='reboco',cor=1,piso='tijolo',pisoCor=1,px}=c,pw=1.24,ph=2.36,fu=[[X-px-pw/2,0,X-px+pw/2,ph]];for(const j of c.jan)if(!j.tras)fu.push([X-j.x-j.w/2,j.y-j.h/2,X-j.x+j.w/2,j.y+j.h/2]);
    const ft=c.jan.filter(j=>j.tras).map(j=>[X+j.x-j.w/2,j.y-j.h/2,X+j.x+j.w/2,j.y+j.h/2]);
    const P=[[[-X,-D],[1,0,0],2*X,ft],[[X,D],[-1,0,0],2*X,fu],[[-X,D],[0,0,-1],2*D,[]],[[X,-D],[0,0,1],2*D,[]]];
    for(const[o,u,W,f]of P){const y0=c.dado?c.dado[0]:0;if(c.dado){const g=f.map(q=>[q[0],q[1],q[2],Math.min(q[3],y0)]).filter(q=>q[3]>q[1]);folha(c.dado[2]||'reboco',[o[0],0,o[1]],u,[0,1,0],W,y0,g,c.dado[1]);}
      folha(par,[o[0],y0,o[1]],u,[0,1,0],W,h-y0,f.map(q=>[q[0],Math.max(0,q[1]-y0),q[2],q[3]-y0]),cor);}
    folha(piso,[-X,0,D],[1,0,0],[0,0,-1],2*X,2*D,[],pisoCor);folha('madeira',[-X,h,-D],[1,0,0],[0,0,1],2*X,2*D,[],.5);
    const vg=c.vigas||1.15;for(let x=-X+vg*.6;x<X;x+=vg)B('madeira',.17,.2,2*D,x,h-.2,0,.62,{seg:.5});if(c.dado)for(const[o,u,W]of P){const m=[o[0]+u[0]*W/2,o[1]+u[2]*W/2];if(u[0]){const s=o[1]>0?[[-X,px-pw/2-.1],[px+pw/2+.1,X]]:[[-X,X]];for(const[a,b]of s)B('madeira',b-a,.06,.035,(a+b)/2,y0_(c),m[1]-Math.sign(m[1])*.015,.55,{oc:false});}else B('madeira',.035,.06,W,m[0]-Math.sign(m[0])*.015,y0_(c),0,.55,{oc:false});}
    /* rodapé de pedra */for(const s of[-1,1])B('pedra',.05,.16,2*D,s*(X-.02),0,0,.6,{oc:false});B('pedra',2*X,.16,.05,0,0,-D+.02,.6,{oc:false});for(const[a,b]of[[-X,px-pw/2],[px+pw/2,X]])B('pedra',b-a,.16,.05,(a+b)/2,0,D-.02,.6,{oc:false});
    /* a porta: vão de pedra, folha de tábuas com ferro e tranca */
    em(px,0,D,0,()=>{for(const s of[-1,1]){B('pedra',.2,ph+.1,.1,s*(pw/2+.1),0,-.03,.85,{oc:false});B('pedra',.1,ph,.36,s*(pw/2+.05),0,.18,.7,{oc:false});}B('pedra',pw+.5,.22,.12,0,ph,-.04,.85,{oc:false});B('pedra',pw,.1,.36,0,ph,.18,.6,{oc:false});B('pedra',pw,.05,.42,0,0,.16,.75,{oc:false});
      for(let i=0;i<6;i++)B('madeira',pw/6-.008,ph-.05,.055,-pw/2+(i+.5)*pw/6,.05,.2,.62+.12*(i%3),{oc:false,seg:.6});for(const y of[.45,1.85]){B('ferro',pw-.12,.07,.02,0,y,.165,1,{oc:false});for(let i=0;i<5;i++)C('ferro',.016,.012,.02,-.45+i*.22,y+.025,.15,1,{rx:PI/2,n:6});}
      toro('ferro',.07,.012,pw/2-.17,1.12,.15,1);const nt=c.trancas||1;for(let i=0;i<nt;i++){B('ferro',.34,.05,.035,pw/2-.12,1.3+i*.17-(nt>2?.35:0),.145,1.1,{oc:false});B('ferro',.07,.11,.05,pw/2-.05,1.27+i*.17-(nt>2?.35:0),.14,.9,{oc:false});}});
    for(const j of c.jan){em(j.x,0,j.tras?-D:D,j.tras?PI:0,()=>{const w=j.w,H=j.h,y=j.y-H/2;for(const s of[-1,1]){B('pedra',.13,H+.26,.07,s*(w/2+.065),y-.13,-.02,.8,{oc:false});B('reboco',.08,H,.32,s*(w/2+.04),y,.16,.8,{oc:false});}B('pedra',w,.13,.07,0,y+H,-.02,.8,{oc:false});B('pedra',w+.36,.09,.42,0,y-.1,.1,.85,{oc:false});B('reboco',w,.08,.32,0,y+H,.16,.7,{oc:false});
        poe('ceu',new THREE.PlaneGeometry(w,H),T(0,j.y,.31,0,PI),1,{cru:1,leve:1});const g=j.ferro?'ferro':'madeira',t=j.ferro?.022:.026;for(let a=-w/2+.23;a<w/2-.05;a+=.23)B(g,t,H,t,a,y,.27,.7,{oc:false,seg:9});for(let b=.26;b<H-.05;b+=.26)B(g,w,t,t*.8,0,y+b,.27,.7,{oc:false,seg:9});
        if(!j.nua)for(const s of[-1,1]){const l=w/2-.02;em(s*(w/2+.13),y,-.05,s*.12,()=>{for(let i=0;i<3;i++)B('madeira',l/3-.006,H,.03,s*(i+.5)*l/3,0,0,.55+.1*i,{oc:false,seg:.6});for(const b of[.18,H-.24])B('madeira',l-.04,.07,.025,s*l/2,b,-.025,.5,{oc:false});});}});}}
  const y0_=c=>c.dado[0]-.03;
  /* ================= LUZ ASSADA ================= */
  const passa=(L,ax,ay,az,bx,by,bz)=>{for(const o of L){const px=ax-o.x,pz=az-o.z,qx=bx-o.x,qz=bz-o.z,x0=px*o.c-pz*o.s,z0=px*o.s+pz*o.c,dx=qx*o.c-qz*o.s-x0,dz=qx*o.s+qz*o.c-z0,y0=ay-o.y,dy=by-ay;let a=0,b=1;
      if(Math.abs(dx)<1e-6){if(Math.abs(x0)>o.a)continue;}else{const t=(-o.a-x0)/dx,u=(o.a-x0)/dx;a=Math.max(a,Math.min(t,u));b=Math.min(b,Math.max(t,u));if(a>=b)continue;}
      if(Math.abs(dy)<1e-6){if(Math.abs(y0)>o.b)continue;}else{const t=(-o.b-y0)/dy,u=(o.b-y0)/dy;a=Math.max(a,Math.min(t,u));b=Math.min(b,Math.max(t,u));if(a>=b)continue;}
      if(Math.abs(dz)<1e-6){if(Math.abs(z0)>o.d)continue;}else{const t=(-o.d-z0)/dz,u=(o.d-z0)/dz;a=Math.max(a,Math.min(t,u));b=Math.min(b,Math.max(t,u));if(a>=b)continue;}
      if(a<=0)continue;/* nasce dentro da própria caixa */return a;}return-1;};
  const HEM=[];for(let i=0;i<10;i++){const r=Math.sqrt((i+.5)/10),a=i*2.39996;HEM.push([r*Math.cos(a),r*Math.sin(a),Math.sqrt(1-r*r)]);}
  const JT=[[.09,.05,.03],[-.1,.02,-.05],[.02,-.07,.1],[-.02,.12,-.08]];
  function clareia(c,p,n,out){const O=K.occ,ox=p.x+n.x*.03,oy=p.y+n.y*.03,oz=p.z+n.z*.03;
    const L=1.15,pe=[];for(const o of O)if(hyp(o.x-ox,o.y-oy,o.z-oz)<L+o.r)pe.push(o);
    const h=Math.abs(n.y)>.9?V(1,0,0):V(0,1,0),t=h.cross(n).normalize(),b=V().crossVectors(n,t);let ao=0;
    for(const q of HEM){const x=t.x*q[0]+b.x*q[1]+n.x*q[2],y=t.y*q[0]+b.y*q[1]+n.y*q[2],z=t.z*q[0]+b.z*q[1]+n.z*q[2];let k=1;const lim=(o,d,m)=>{if(d>1e-4){const r=(m-o)/d;if(r<L)k=Math.min(k,Math.max(0,r)/L);}else if(d<-1e-4){const r=(-m-o)/d;if(r<L)k=Math.min(k,Math.max(0,r)/L);}};lim(ox,x,c.X);lim(oz,z,c.D);if(y>0){const r=(c.h-oy)/y;if(r<L)k=Math.min(k,Math.max(0,r)/L);}else if(y<0){const r=-oy/y;if(r<L)k=Math.min(k,Math.max(0,r)/L);}
      if(k>0){const f=passa(pe,ox,oy,oz,ox+x*L,oy+y*L,oz+z*L);if(f>=0)k=Math.min(k,f);}ao+=k;}
    out[0]=.12+.88*Math.pow(ao/10,.8);
    for(let i=0;i<4;i++){const l=K.luz[i];let v=0;if(l){const j=i===0?4:2;for(let q=0;q<j;q++){const e=JT[q],s=i===0?1.6:.6;if(passa(O,ox,oy,oz,l.p.x+e[0]*s,l.p.y+e[1]*s,l.p.z+e[2]*s)<0)v+=1/j;}}out[1+i]=v;}
    let d=0;for(const j of c.jan){const jz=j.tras?-c.D:c.D,s=j.tras?1:-1;for(let q=0;q<6;q++){const x=j.x+((q%3)-1)*j.w*.33-ox,y=j.y+((q/3|0)-.5)*j.h*.5-oy,z=jz-oz,r2=x*x+y*y+z*z,r=Math.sqrt(r2),a=Math.max(0,(x*n.x+y*n.y+z*n.z)/r)*Math.max(0,-z*s/r);if(a>0&&passa(O,ox,oy,oz,ox+x,oy+y,oz+z*.98)<0)d+=a*j.w*j.h/6/Math.max(.35,r2);}}
    out[5]=d+.035*out[0];}
  async function monta(c){if(c.fase)return c.fase;return c.fase=(async()=>{await S.monta();if(S.erro)throw Error(S.erro);const t0=performance.now();K={c,P:{},occ:[],col:[],luz:[],cham:[]};mt=new M4();bk='base';casca(c);c.f();const g=new THREE.Group();g.position.set(c.ox,fy,c.oz);g.visible=false;c.B={};
      const nm=new THREE.Matrix3(),p=V(0,0,0),n=V(0,0,0),o6=new Float32Array(6),oB=new Float32Array(6);let ant=performance.now(),nv=0;const Q=K;
      for(const key in Q.P){const[b,k]=key.split('|'),L=Q.P[key],F=1/(k.startsWith('obj:')||k==='vidro'||k==='ceu'||k==='brasa'?1:S.fotos.lado(k));let N=0,NI=0;for(const q of L){N+=q.g.attributes.position.count;NI+=q.g.index.count;}
        const P=new Float32Array(N*3),NO=new Float32Array(N*3),UV=new Float32Array(N*2),AC=new Float32Array(N*4),AV=new Float32Array(N*4),AD=new Float32Array(N),I=N>65535?new Uint32Array(NI):new Uint16Array(NI);let v=0,w=0;nv+=N;
        for(const q of L){const a=q.g.attributes,ix=q.g.index,m=a.position.count;nm.getNormalMatrix(q.M);if(q.o.leve){q.g.computeBoundingBox();q.g.boundingBox.getCenter(p).applyMatrix4(q.M);const s=[0,0,0,0,0,0];for(const d of[[0,1,0],[1,0,0],[-1,0,0],[0,0,1],[0,0,-1]]){const e=q.g.boundingBox,l=.55*hyp(e.max.x-e.min.x,e.max.z-e.min.z)*1.1;clareia(c,p.clone().add(V(d[0]*l,d[1]*(e.max.y-e.min.y)*.55,d[2]*l)),n.set(...d),o6);for(let i=0;i<6;i++)s[i]+=o6[i]/5;}for(let i=0;i<6;i++)o6[i]=s[i];}
          for(let i=0;i<m;i++,v++){p.fromBufferAttribute(a.position,i).applyMatrix4(q.M);n.fromBufferAttribute(a.normal,i).applyMatrix3(nm).normalize();P.set([p.x,p.y,p.z],v*3);NO.set([n.x,n.y,n.z],v*3);UV.set([a.uv.getX(i)*(q.o.cru?1:F),a.uv.getY(i)*(q.o.cru?1:F)],v*2);if(!q.o.leve){clareia(c,p,n,o6);if(q.o.dois){for(let z=0;z<6;z++)oB[z]=o6[z];clareia(c,p,n.negate(),o6);for(let z=0;z<6;z++)o6[z]=Math.max(o6[z],oB[z]);}}
            AC.set([q.cor[0],q.cor[1],q.cor[2],o6[0]],v*4);AV.set([o6[1],o6[2],o6[3],o6[4]],v*4);AD[v]=o6[5];if((v&63)===0&&performance.now()-ant>24){await folga();ant=performance.now();}}
          for(let i=0;i<ix.count;i++)I[w++]=ix.getX(i)+v-m;}
        const G=new THREE.BufferGeometry();for(const[nome,A,s]of[['position',P,3],['normal',NO,3],['uv',UV,2],['aC',AC,4],['aV',AV,4],['aD',AD,1]])G.setAttribute(nome,new THREE.BufferAttribute(A,s));G.setIndex(new THREE.BufferAttribute(I,1));G.computeBoundingSphere();
        const o=new THREE.Mesh(G,mat(k));o.userData.keep=true;o.receiveShadow=true;o.castShadow=false;o.renderOrder=k==='vidro'?3:k===(c.par||'reboco')||k===(c.piso||'tijolo')?-1:-2;/* móvel antes da parede: o que fica atrás dele não se pinta */(c.B[b]=c.B[b]||(()=>{const q=new THREE.Group();g.add(q);return q;})()).add(o);}
      /* chama, brasa e a luz que alcança gente (a casa já tem a sua assada) */
      c.luz=Q.luz;c.alto=Q.occ.filter(o=>o.y+o.b>1.25&&o.b>.18&&o.a*o.d>.012);for(const f of Q.cham){const a=new THREE.Object3D();a.position.copy(f.p);g.add(a);V8.chama({o:a,dy:0,h:f.h,tipo:f.tipo,fumo:0,brasa:f.tipo===2,exp:.1,so:f.tipo===0,forca:()=>nivel(c,f.quem)});}
      if(c.vivo)c.vivo(g,mat);
      raiz.add(g);c.O=g;c.ms=performance.now()-t0;c.nv=nv;
      for(const[x,z,w,d]of Q.col)wallsByZone[Z].push({minX:c.ox+x-w/2,maxX:c.ox+x+w/2,minZ:c.oz+z-d/2,maxZ:c.oz+z+d/2});
      const v=raiz.visible;raiz.visible=g.visible=true;try{await renderer.compileAsync(g,camera,scene);}catch(e){}raiz.visible=v;g.visible=false;})().catch(e=>{console.error('Casa de Aurelia',c.id,e);S.lares.erro=c.id+' '+(e&&e.stack||e);c.fase=null;});}
  /* ================= QUANTO CADA LUZ ARDE ================= */
  const escuro=()=>{const h=dayCycle.hour;return Math.max(ss(16.2,18.6,h),ss(7.8,6,h));};
  /* fogo: sempre aceso, mais baixo de dia e com a casa dormindo; vela: do fim da tarde até a cama; brasa: resto de fogo */
  const nivel=(c,q)=>q==='fogo'?(c.dorme?.55:mix(.72,1,escuro())):q==='brasa'?.22:q==='sempre'?1:q==='vela'?(c.dorme?0:escuro()*(c.vazia?0:1)):typeof q==='function'?q(c):1;
  const LUZ=[['fogo',0xff8a3e,1],['jan',0xa9bfd6,0],['vela',0xffa050,0]].map(([n,h,s])=>{const l=new THREE.PointLight(h,0,n==='fogo'?11.037:9.037,1.5);l.userData.keep=true;if(s)l.userData.sombra=true;raiz.add(l);return l;});V8.sweep&&V8.sweep();
  /* ================= A CASA ================= */
  function casa(c){const i=CASAS.length;c.ox=cx+(i%4)*20;c.oz=cz+(i/4|0)*22;c.X=c.w/2;c.D=c.d/2;c.h=c.h||3.3;c.jan=c.jan||[];CASAS.push(c);const W=wallsByZone[Z],e=.6;
    for(const s of[-1,1]){W.push({minX:c.ox+(s<0?-c.X-e:c.X),maxX:c.ox+(s<0?-c.X:c.X+e),minZ:c.oz-c.D-e,maxZ:c.oz+c.D+e});W.push({minX:c.ox-c.X-e,maxX:c.ox+c.X+e,minZ:c.oz+(s<0?-c.D-e:c.D),maxZ:c.oz+(s<0?-c.D:c.D+e)});}
    const p=c.porta||RUA[c.dono],[u,v]=solta(...p),[x,z]=mundo(u,v),du=p[0]-c.c[0],dv=p[1]-c.c[1];c.por={x,z,c:{gente:[],sel:1}};{const[a,b]=mundo(...c.c),[q,r]=mundo(...p),l=hyp(q-a,r-b);c.nx=(q-a)/l;c.nz=(r-b)/l;}
    if(c.porta)V8.rotina.portas.push(c.por);
    const aberta=()=>c.a!==undefined?dayCycle.hour>=c.a&&dayCycle.hour<c.fe:!V8.trancada();
    addInteract('vila',x,z,1.9,c.entra,()=>{if(transitioning)return;if(!aberta())return flashPrompt(c.fechada||'Trancada desde o sino. Por baixo da porta passa um fio de luz.');V8.som&&V8.som('tabua',x,z,{v:.4,rate:.8,ref:4,legenda:'a porta cede'});alvo=c;ZONES[Z].name=c.nome;ZONES[Z].sub=c.sub;teleport(Z,c.ox+c.px,c.oz+c.D-1.7,PI);});
    const sair=addInteract(Z,c.ox+c.px,c.oz+c.D-.55,1.15,'Sair para a rua',()=>teleport('vila',x,z,ang(du,dv)));Object.defineProperty(sair,'label',{get:()=>aberta()?'Sair para a rua':'Destrancar e sair'});
    c.ler=(x,z,r,t,f,o)=>addInteract(Z,c.ox+x,c.oz+z,r,t,typeof f==='string'?()=>showDialogue(t.replace(/^(Ler|Ver|Abrir|Olhar|Tocar) /,'').replace(/^./,q=>q.toUpperCase()),f):f,o);if(c.le)c.le(c.ler);return c;}
  V8.obras.push({zona:Z,perto:(x,z)=>{alvo=casaEm(x,z);return!!alvo;},monta:()=>alvo&&monta(alvo),pronta:()=>!!S.erro||!!S.lares.erro||!!(alvo&&alvo.O)});
  {const _as=applySave;applySave=function(...a){alvo=null;return _as(...a);};}
  (V8.camTeto=V8.camTeto||{})[Z]=()=>aqui?aqui.h-.3:3;
  /* costas na parede: a câmera guarda 0,7 m do corpo e passaria do reboco; aqui ela fica do lado de dentro */
  {const _tc=V8.tickCam;V8.tickCam=function(dt){_tc(dt);if(!started||player.zone!==Z||!aqui)return;const p=camera.position,a=aqui.X-.14,b=aqui.D-.14,x=clamp(p.x,aqui.ox-a,aqui.ox+a),z=clamp(p.z,aqui.oz-b,aqui.oz+b);if(x!==p.x||z!==p.z){p.x=x;p.z=z;camera.updateMatrixWorld();}};}
  /* nem no móvel alto: coifa, armário, dossel, tear */(V8.camZ=V8.camZ||{})[Z]=(x,z,y)=>{const c=aqui,L=c&&c.alto;if(!L)return false;for(const o of L){const a=x-c.ox-o.x,b=z-c.oz-o.z;if(Math.abs(a*o.c-b*o.s)<o.a+.14&&Math.abs(a*o.s+b*o.c)<o.d+.14&&(y===undefined||y-fy>o.y-o.b-.1&&y-fy<o.y+o.b+.14))return true;}return false;};
  S.lares={Z,CASAS,casa,monta,casaEm,U,get aqui(){return aqui;},mao:{B,C,T,V,R,PI,em,so,poe,pau,torno,toro,corda,fofo,pano,cortina,OB,bate,chama,luz,hx,oc,uvm}};
  /* ================= QUEM MORA ================= */
  /* onde cada um fica: à mesa ao chegar, no ofício até a hora da cama, e deitado */
  const G=V8.GENTE,E=V8.corpoDe,DEN=new Map();let rT=0,novo=true,casaT=null;
  const fase=(c,id)=>{const h=dayCycle.hour,z=G[id].z,ac=z[0][0]-.9,kid=G[id].kid,dor=kid?20.6:22.4;if(c.acorda>0)return'pe';if(!c.lugar||c.freg)return'freg';if(h>=dor||h<Math.min(ac,6.2))return'cama';const vo=z[z.length-1][0];return h>=vo&&h<vo+1.1||h<ac+.6&&h>=ac?'mesa':'obra';};
  const emCasa=(c,v)=>{const s=villagerSchedule(v);return!!s&&s.mode==='recolhido'&&hyp(s.x-c.por.x,s.z-c.por.z)<2.4;};
  const larga=(v,q)=>{DEN.delete(v);if(v.k&&v.k.tool)v.k.tool.visible=true;v.emCasa=null;v.g.rotation.order='XYZ';v.g.rotation.x=0;if(q){v.pos.set(q.c.por.x,0,q.c.por.z);}v.g.visible=false;};
  for(const v of S.gente){const it=addInteract(Z,0,0,2.1,'',()=>{const q=DEN.get(v);if(!q)return;if(q.f==='cama'){q.c.acorda=40;V8.lembra&&V8.lembra(v.p,'entrou no meu quarto de noite',-.6);return V8.conversa(v,G[v.p].u);}talkVillager(v);},{cond:()=>{const q=DEN.get(v);return!!q&&q.c===aqui&&!v.dead;}});Object.defineProperty(it,'label',{get:()=>{const q=DEN.get(v);return(q&&q.f==='cama'?'Acordar ':'Falar com ')+v.name;}});v.larIt=it;}
  const _uv=updateVillagers;updateVillagers=function(dt){_uv(dt);if(player.zone!==Z||!aqui){if(DEN.size)for(const[v,q]of[...DEN])larga(v,q);novo=true;return;}
    const c=aqui;if(c!==casaT){casaT=c;novo=true;}if(c.acorda>0&&!dlgOpen)c.acorda-=dt;if((rT-=dt)<=0||novo){rT=.5;let k=0;for(const v of S.gente){if(v.dead)continue;const em=emCasa(c,v),q=DEN.get(v);
        if(em&&!q)DEN.set(v,{c,x:novo?null:c.px,z:c.D-.9,n:k,i:0,yaw:PI,rot:null});if(q&&!em)q.vai=1;if(em){if(q)q.vai=0;k++;}}novo=false;}
    c.dorme=false;
    for(const[v,q]of[...DEN]){if(q.c!==c||v.dead){larga(v,q);continue;}const f=fase(c,v.p);let a=c.freg?c.freg[q.n%c.freg.length]:f==='cama'||f==='pe'?c.lugar.pe:c.lugar[f];if(q.vai)a=[c.px,c.D-.7,0];
      if(q.f!==f||q.era!==q.vai){q.rot=null;q.f=f;q.era=q.vai;}
      if(q.x===null){q.x=a[0];q.z=a[1];q.yaw=a[2];}
      if(!q.rot){const hu=c.meio||[c.px,0];q.rot=hyp(a[0]-q.x,a[1]-q.z)<.1?[]:hyp(a[0]-q.x,a[1]-q.z)<1.2?[a]:[hu,a];}
      const w=q.rot[0];let an=false;if(w){const dx=w[0]-q.x,dz=w[1]-q.z,d=hyp(dx,dz);if(d<.06)q.rot.shift();else{const s=Math.min(d,1.15*dt),pe=hyp(player.pos.x-c.ox-q.x-dx/d*.7,player.pos.z-c.oz-q.z-dz/d*.7);if(pe>.6){q.x+=dx/d*s;q.z+=dz/d*s;an=true;}q.alvo=Math.atan2(dx,dz);}}else{if(q.vai){larga(v,q);continue;}q.alvo=a[2];}
      const deita=f==='cama'&&!q.rot.length&&!q.vai&&c.lugar;const g=v.g;let y=fy;
      if(!an&&!deita&&V8.conversando===v&&dlgOpen)q.alvo=Math.atan2(player.pos.x-c.ox-q.x,player.pos.z-c.oz-q.z);
      let da=(q.alvo??a[2])-q.yaw;da=Math.atan2(Math.sin(da),Math.cos(da));q.yaw+=clamp(da,-dt*5,dt*5);v.schedMode=f==='obra'&&!q.rot.length?'trabalho':'posto';v.parado=!an;
      if(deita){const b=c.lugar.cama;c.dorme=true;g.rotation.order='YXZ';g.position.set(c.ox+b[0],fy+b[3],c.oz+b[1]);g.rotation.set(-PI/2,b[2],0);v.pos.set(c.ox+b[0],0,c.oz+b[1]);v.larIt.x=c.ox+b[0]-Math.sin(b[2])*.9;v.larIt.z=c.oz+b[1]-Math.cos(b[2])*.9;}
      else{g.rotation.order='XYZ';g.position.set(c.ox+q.x,y,c.oz+q.z);g.rotation.set(0,q.yaw,0);v.pos.set(c.ox+q.x,0,c.oz+q.z);v.larIt.x=c.ox+q.x;v.larIt.z=c.oz+q.z;}
      v.yaw=q.yaw;v.emCasa=[g.position.x,g.position.y,g.position.z,q.yaw];g.visible=true;const fe=v.k&&v.k.tool;if(fe)fe.visible=false;/* a ferramenta fica na porta */}
    c.vazia=!DEN.size&&!c.freg;};
  /* gente parada segura o passo */
  {const _c=collide;collide=function(pos,r,zone='vila'){_c(pos,r,zone);if(zone===Z&&pos===player.pos)for(const[v,q]of DEN){if(q.f==='cama'&&!q.rot.length)continue;const dx=pos.x-q.c.ox-q.x,dz=pos.z-q.c.oz-q.z,d=hyp(dx,dz);if(d<r+.3&&d>.01){pos.x+=dx/d*(r+.3-d);pos.z+=dz/d*(r+.3-d);}}};}
  /* ================= TEMPO ================= */
  let tt=0,ult=null,noLar=false,longe=1900;/* o véu preto dos lugares fechados sai: aqui o escuro é o da própria casa */{const q=document.createElement('style');q.textContent='body.noLar #dark{opacity:.04!important}';document.head.appendChild(q);}const cC=new THREE.Color(),vS=V(0,0,0);
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);const on=player.zone===Z;raiz.visible=on;if(on!==noLar){noLar=on;document.body.classList.toggle('noLar',on);/* a cidade lá fora não se desenha atrás da parede */if(on){longe=camera.far;camera.far=70;}else camera.far=longe;camera.updateProjectionMatrix();}aqui=on?casaEm(player.pos.x,player.pos.z):null;if(!on){ult=null;return;}
    const c=aqui;for(const q of CASAS)if(q.O)q.O.visible=q===c;if(!c)return;if(!c.O){if(!c.fase&&!S.lares.erro)monta(c);return;}tt+=dt;if(c!==ult){ult=c;ZONES[Z].name=c.nome;ZONES[Z].sub=c.sub;}
    const b=c.B,fim=!!(S.porao&&S.porao.fim);if(b.dorme)b.dorme.visible=c.dorme;if(b.acorda)b.acorda.visible=!c.dorme;if(b.antes)b.antes.visible=!fim;if(b.depois)b.depois.visible=fim;
    const w=weather.cur,nu=clamp(w.fog*17+w.rainAmt*.42+w.storm*.62+w.dark*.2-w.clear*.3,0,1),dia=clamp(dayCycle.daylight,0,1),h=dayCycle.hour;
    U.uDia.value.set(1.0,1.08,1.16).multiplyScalar(2.1*dia*(1-.35*nu)+.035);ceuM.color.setRGB(.62,.72,.80).multiplyScalar((.06+1.0*dia)*(1-.3*nu)).lerp(cC.setRGB(1,.62,.32).multiplyScalar(dia),.35*ss(.7,.2,dia)*ss(0,.15,dia));
    /* o sol de verdade, no referencial da casa: z sai pela porta */
    const s=dayCycle.sunDir;vS.set(s.x*c.nz-s.z*c.nx,s.y,s.x*c.nx+s.z*c.nz).normalize();U.uSol.value.copy(vS);U.uSolC.value.set(3.4,2.75,1.95).multiplyScalar(dia*(1-nu)*ss(.02,.12,s.y));U.uJz.value=c.oz+c.D+.3;
    const J=c.jan.filter(j=>!j.tras);for(let i=0;i<3;i++){const j=J[i];j?U.uJ.value[i].set(c.ox+j.x,fy+j.y,j.w/2,j.h/2):U.uJ.value[i].set(0,-9e3,0,0);}
    let q0=0,qv=0;for(let i=0;i<4;i++){const l=c.luz[i];if(!l){U.uC.value[i].set(0,0,0);U.uP.value[i].set(0,-9e3,0,1);continue;}const n=nivel(c,l.quem)*(.93+.07*V8.treme(i*1.7+.3));cC.setHex(l.cor);U.uP.value[i].set(c.ox+l.p.x,fy+l.p.y,c.oz+l.p.z,l.r);U.uC.value[i].set(cC.r,cC.g,cC.b).multiplyScalar(l.k*n);if(i===0)q0=n;else qv=Math.max(qv,n);}
    U.uAmb.value.set(.062+.047*q0+.13*dia,.056+.028*q0+.135*dia,.054+.015*q0+.14*dia).multiplyScalar(c.amb||1);brasaM.color.setRGB(1.5*q0+.25,.42*q0+.04,.06*q0+.01);
    {const l=c.luz[0],a=LUZ[0];if(l){a.position.set(c.ox+l.p.x,fy+l.p.y+.25,c.oz+l.p.z);a.intensity=15*q0*(l.k/4);}else a.intensity=0;const j=c.jan[0],d=LUZ[1];if(j){d.position.set(c.ox+j.x,fy+j.y,c.oz+(j.tras?-1:1)*(c.D-.5));d.intensity=9*dia*(1-.4*nu);d.color.setHex(0xa9bfd6);}else d.intensity=0;if(dia<.3){/* de noite ela vira o rebote quente do forro, só para quem é de carne */d.position.set(c.ox,fy+c.h-.5,c.oz+c.D*.3);d.color.setHex(0xe89a5c);d.intensity=8*(.35+.65*Math.max(q0,qv));}let m=null,md=1e9;for(let i=1;i<4;i++){const v=c.luz[i];if(!v)continue;const e=hyp(player.pos.x-c.ox-v.p.x,player.pos.z-c.oz-v.p.z);if(e<md){md=e;m=v;}}const v=LUZ[2];if(m){v.position.set(c.ox+m.p.x,fy+m.p.y,c.oz+m.p.z);v.intensity=5*nivel(c,m.quem);}else v.intensity=0;}
    {const l=c.luz[0];if(l&&q0>.3&&!c.semSom&&hyp(player.pos.x-c.ox-l.p.x,player.pos.z-c.oz-l.p.z)<3)player.cold=Math.max(0,player.cold-dt*2.5);}
    if(c.tic)c.tic(dt,tt,c);};
  const _us=updateSky;updateSky=function(dt){_us(dt);if(player.zone!==Z)return;const d=dayCycle.daylight;hemi.color.setHex(0x8c8478);hemi.groundColor.setHex(0x3a2c20);hemi.intensity=1.15+.75*d;/* a pedra e o pau usam metade: esta luz é para gente não virar vulto */scene.fog.color.setHex(0x120d09);scene.background.setHex(0x080605);scene.fog.density=.010;renderer.toneMappingExposure=1.12;};
  /* o estalo do fogo, de perto */
  const _ua=updateAmbient;updateAmbient=function(dt){_ua(dt);const L=realAudio.loops&&realAudio.loops.fire;if(!L||player.zone!==Z||!aqui||!aqui.luz||!aqui.luz[0]||aqui.semSom)return;const l=aqui.luz[0].p,m=nivel(aqui,aqui.luz[0].quem)*Math.max(0,1-hyp(player.pos.x-aqui.ox-l.x,player.pos.z-aqui.oz-l.z)/9);L.g.gain.setTargetAtTime(m*.34*settings.volume,audioCtx.currentTime,.4);};
}
