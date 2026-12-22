/* ---------- V8.15 — A LAGOA DA REVELAÇÃO E A ESTRADA ----------
   Lugar real do mapa: bacia escavada no relevo, água com os dois lados, píer,
   fogo, pertences e a trilha que sobe até o portão sul. Tudo fundido em poucas
   chamadas de desenho. */
{
  const {mix,ss,clamp}=V8,R=V8.rnd(90210),V=(x,y,z)=>new THREE.Vector3(x,y,z),C=h=>new THREE.Color(h),WY=LAGOA.y,hyp=Math.hypot;
  /* ---- fundir peças de mesma matéria ---- */
  const junta=(L,mat,tag,sombra=true)=>{let nv=0,ni=0;for(const[g]of L){nv+=g.attributes.position.count;ni+=(g.index||g.attributes.position).count;}
    const P=new Float32Array(nv*3),N=new Float32Array(nv*3),U=new Float32Array(nv*2),K=new Float32Array(nv*3),I=nv>65535?new Uint32Array(ni):new Uint16Array(ni);let b=0,e=0;const v=V(),nm=new THREE.Matrix3();
    for(const[g,m,tint]of L){const p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv,c=g.attributes.color,ix=g.index;nm.getNormalMatrix(m);const t_=tint??1;
      for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(m);const k=(b+i)*3,k2=(b+i)*2;P[k]=v.x;P[k+1]=v.y;P[k+2]=v.z;v.fromBufferAttribute(n,i).applyMatrix3(nm).normalize();N[k]=v.x;N[k+1]=v.y;N[k+2]=v.z;if(u){U[k2]=u.getX(i);U[k2+1]=u.getY(i);}K[k]=(c?c.getX(i):1)*t_;K[k+1]=(c?c.getY(i):1)*t_;K[k+2]=(c?c.getZ(i):1)*t_;}
      if(ix)for(let i=0;i<ix.count;i++)I[e++]=ix.getX(i)+b;else for(let i=0;i<p.count;i++)I[e++]=i+b;b+=p.count;}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(N,3));g.setAttribute('uv',new THREE.BufferAttribute(U,2));g.setAttribute('color',new THREE.BufferAttribute(K,3));g.setIndex(new THREE.BufferAttribute(I,1));g.computeBoundingSphere();
    const o=new THREE.Mesh(g,mat);o.castShadow=sombra;o.receiveShadow=true;o.userData.keep=true;o.userData.tag=tag;scene.add(o);return o;};
  V8.junta=junta;
  /* sombra barata: cada peça vira a caixa que a contém; vara fina não projeta */
  V8.silhueta=(L,tag='silhueta')=>{const P=[],I=[],v=V(),mn=V(),sz=V(),F=[0,2,1,1,2,3,4,5,6,5,7,6,0,1,4,1,5,4,2,6,3,3,6,7,0,4,2,2,4,6,1,3,5,3,7,5];
    for(const[g,m]of L){if(!g.boundingBox)g.computeBoundingBox();g.boundingBox.getSize(sz);const e=m.elements,d=[sz.x*Math.hypot(e[0],e[1],e[2]),sz.y*Math.hypot(e[4],e[5],e[6]),sz.z*Math.hypot(e[8],e[9],e[10])].sort((a,b)=>b-a);if(d[1]<.13)continue;
      mn.copy(g.boundingBox.min);const b=P.length/3;for(let i=0;i<8;i++){v.set(mn.x+sz.x*(i&1?.96:.04),mn.y+sz.y*(i&2?.96:.04),mn.z+sz.z*(i&4?.96:.04)).applyMatrix4(m);P.push(v.x,v.y,v.z);}for(const i of F)I.push(b+i);}
    if(!P.length)return null;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);g.computeBoundingSphere();
    const o=new THREE.Mesh(g,V8.soSombra||(V8.soSombra=new THREE.MeshBasicMaterial({colorWrite:false,depthWrite:false,side:THREE.DoubleSide})));o.castShadow=true;o.userData.keep=true;o.userData.tag=tag;scene.add(o);return o;};
  const M4=(x,y,z,rx=0,ry=0,rz=0,sx=1,sy=1,sz=1)=>new THREE.Matrix4().compose(V(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz)),V(sx,sy,sz));
  const entre=(a,b,r0,r1,n=6)=>{const d=b.clone().sub(a),l=d.length();return[new THREE.CylinderGeometry(r1,r0,l,n),new THREE.Matrix4().compose(a.clone().add(b).multiplyScalar(.5),new THREE.Quaternion().setFromUnitVectors(V(0,1,0),d.normalize()),V(1,1,1))];};
  const madM=woodD.clone();madM.vertexColors=true;madM.color.setHex(0x8f8474);madM.userData.v8a=true;const cordaM=new THREE.MeshStandardMaterial({color:0x6a5c46,roughness:1,vertexColors:true}),panoM=new THREE.MeshStandardMaterial({color:0xffffff,map:texCloth,bumpMap:texCloth,bumpScale:.3,roughness:1,vertexColors:true,side:THREE.DoubleSide}),ferroM=new THREE.MeshStandardMaterial({color:0x4a4038,roughness:.62,metalness:.65,vertexColors:true,side:THREE.DoubleSide});V8.ferroM=ferroM;

  /* ================= ÁGUA: dois lados da mesma folha ================= */
  const FG=V8.fogosLagoa=[[-60,WY+1.55,126.9,.8],[-60.9,WY+1.6,115.2,1],[-56.4,WY+1.1,109.6,1.5]]; // lugares do fogo: o reflexo usa a posição real
  const AU={t:V8.uTime,wn:{value:V8.waterN},nev:{value:C(0)},dens:{value:.01},ceu:{value:C(0x0b1422)},hor:{value:C(0x1a2532)},lua:{value:V(0,1,0)},luaC:{value:C(0)},fk:{value:1},fp:{value:FG.map(f=>V(f[0],f[1],f[2]))},fi:{value:FG.map(f=>f[3])},onda:{value:new THREE.Vector4(0,0,0,0)},dentro:{value:C(0x0b1d22)},est:{value:0}};
  V8.lagoaU=AU;
  {const g=new THREE.BufferGeometry(),P=[],D=[],I=[],NA=96,NR=22,rr=LAGOA.r+1.8;for(let j=0;j<=NR;j++)for(let i=0;i<=NA;i++){const a=i/NA*6.28318,q=j/NR,r=rr*1.10*Math.pow(q,.72),x=LAGOA.x+Math.cos(a)*r,z=LAGOA.z+Math.sin(a)*r;P.push(x,WY,z);D.push(WY-groundH(x,z));}
   for(let j=0;j<NR;j++)for(let i=0;i<NA;i++){const a=j*(NA+1)+i;I.push(a,a+1,a+NA+2,a,a+NA+2,a+NA+1);}
   g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('fundo',new THREE.Float32BufferAttribute(D,1));g.setIndex(I);g.computeBoundingSphere();
   const m=new THREE.ShaderMaterial({uniforms:AU,transparent:true,side:THREE.DoubleSide,depthWrite:true,vertexShader:`attribute float fundo;varying float vF;varying vec3 w;uniform float t;uniform vec4 onda;void main(){vF=fundo;w=position;float d=length(position.xz-onda.xy);w.y+=.018*sin(position.x*.8+t*.9)*sin(position.z*.7-t*.7)+onda.w*.10*sin(d*3.4-onda.z*7.)*exp(-d*.22)*smoothstep(onda.z*2.6+.6,onda.z*2.6-1.,d);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,
    fragmentShader:`uniform sampler2D wn;uniform float t,dens,fk,est;uniform vec3 nev,ceu,hor,lua,luaC,dentro;uniform vec3 fp[3];uniform float fi[3];uniform vec4 onda;varying float vF;varying vec3 w;
     float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
     void main(){if(vF<-.02)discard;vec3 I=w-cameraPosition;float d=length(I);I/=d;
      vec2 u=w.xz;vec2 a=texture2D(wn,u*.11+vec2(t*.010,t*.014)).xy+texture2D(wn,u*.037-vec2(t*.007,-t*.004)).xy-1.;
      float od=length(u-onda.xy),an=onda.w*cos(od*3.4-onda.z*7.)*exp(-od*.22)*smoothstep(onda.z*2.6+.6,onda.z*2.6-1.,od);a+=(u-onda.xy)/max(od,.1)*an*.9;
      float far=1./(1.+d*.03);vec3 n=normalize(vec3(a.x*.23*far,1.,a.y*.23*far));vec3 c;float al=1.;
      if(cameraPosition.y>w.y){
        vec3 r=reflect(I,n);r.y=abs(r.y);float fr=.03+.97*pow(1.-max(dot(-I,n),0.),5.);
        c=mix(hor,ceu,smoothstep(0.,.42,r.y));
        vec2 sp=vec2(atan(r.x,r.z)*38.,r.y*44.);float st=step(.988,h1(floor(sp)))*smoothstep(.40,.05,length(fract(sp)-.5));c+=vec3(.40,.46,.56)*st*est*smoothstep(.05,.2,r.y)*smoothstep(4.,16.,d)*.6;
        c+=luaC*pow(max(dot(r,lua),0.),260.)*3.;
        vec3 fogo=vec3(0.);for(int i=0;i<3;i++){vec3 L=fp[i]-w;float l=length(L);L/=l;float az=dot(normalize(r.xz+1e-4),normalize(L.xz+1e-4)),el=r.y-L.y;fogo+=vec3(1.,.42,.12)*fi[i]*(smoothstep(.9992,1.,az)*exp(-el*el*30.)*.80+pow(max(dot(r,L),0.),260.)*1.3)/(1.+l*.07);}
        c=c*fr+dentro*(1.-fr)*.8+fogo*fk*(.25+fr);al=mix(.35,.985,smoothstep(0.,.9,vF));al=max(al,fr);
      }else{
        float ct=abs(I.y),q=sqrt(1.-ct*ct)+(a.x+a.y)*.10;float jan=smoothstep(.84,.58,q);q+=0.;
        float ca=pow(clamp(.5+.5*sin(a.x*9.+a.y*7.+t*.5),0.,1.),3.);
        vec3 T=normalize(vec3(I.x*1.33,max(.05,1.-q*.9),I.z*1.33)+vec3(a.x,0.,a.y)*.35);c=mix(dentro*.55,ceu*1.5+vec3(.020,.034,.042)+luaC*(.25+pow(max(dot(T,lua),0.),34.)*2.2),jan)*(.62+.95*ca);
        vec3 fogo=vec3(0.);for(int i=0;i<3;i++){float l=length(fp[i].xz-w.xz);fogo+=vec3(1.,.45,.15)*fi[i]*exp(-l*.30)*(.5+ca);}c+=fogo*fk*.8;}
      gl_FragColor=vec4(c,al);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      gl_FragColor.rgb=mix(gl_FragColor.rgb,nev,1.-exp(-dens*dens*d*d));/* a névoa do jogo entra depois do tom */
     }`});
   const o=new THREE.Mesh(g,m);o.userData.keep=true;o.userData.tag='agua';o.renderOrder=2;scene.add(o);V8.lagoa=o;}

  /* ================= FOGO ================= */
  const FM=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{t:V8.uTime},vertexShader:`attribute vec4 o;varying vec2 u;varying float s;uniform float t;void main(){u=uv;s=o.w;vec3 c=o.xyz;vec4 m=viewMatrix*vec4(c,1.);vec3 up=(viewMatrix*vec4(0.,1.,0.,0.)).xyz;float h=abs(o.w);m.xyz+=vec3(1.,0.,0.)*position.x*h*.95+up*(position.y+.5)*h*1.5;gl_Position=projectionMatrix*m;}`,
   fragmentShader:`varying vec2 u;varying float s;uniform float t;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    void main(){vec2 p=vec2((u.x-.5)*2.,u.y);float tt=t*1.9+s*31.;float q=n(vec2(p.x*2.6+s*9.,p.y*2.4-tt))*.62+n(vec2(p.x*5.6,p.y*5.-tt*1.7))*.38;p.x+=(q-.5)*.85*p.y;float w=mix(.62,.06,pow(p.y,.8))*(.75+.5*q);float b=smoothstep(w,w*.25,abs(p.x))*smoothstep(1.02,.35,p.y+q*.42)*smoothstep(0.,.07,p.y);
     vec3 c=mix(vec3(.95,.16,.02),vec3(1.,.62,.20),smoothstep(.15,.75,b));c=mix(c,vec3(1.,.90,.62),smoothstep(.72,1.,b)*smoothstep(.6,.1,p.y));gl_FragColor=vec4(c*b*1.5,b);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }`});
  const fogos=[];V8.fogo=(x,y,z,h,luz=0,al=16)=>{fogos.push([x,y,z,h]);if(luz){const l=new THREE.PointLight(0xff8136,luz,al,1.7);l.position.set(x,y+h*.75,z);l.userData.b=luz;scene.add(l);return l;}};
  const luzes=[];
  const deckY=LAGOA.deck;
  luzes.push(V8.fogo(FG[0][0],deckY+.92,FG[0][2],.62,12,15),V8.fogo(FG[1][0],deckY+.92,FG[1][2],.72,14,17));
  const hx=FG[2][0],hz=FG[2][2],hy=groundH(hx,hz);luzes.push(V8.fogo(hx,hy+.12,hz,1.05,24,22));V8.lareira=[hx,hz];
  V8.pertoFogo=()=>hyp(player.pos.x-hx,player.pos.z-hz)<4.6||hyp(player.pos.x-FG[1][0],player.pos.z-FG[1][2])<2.4||hyp(player.pos.x-59.4,player.pos.z+38.3)<3.4;
  /* o caldeirão dos ladrões enfim tem brasa */V8.fogo(59.4,groundH(59.4,-38.3)+.05,-38.3,.5,12,13);
  for(const f of V8.fogosLonge||[])V8.fogo(...f);

  /* ================= PÍER ================= */
  const mad=[],ferro=[],corda=[],pano=[],pedra=[];const tab=new THREE.BoxGeometry(1,1,1);
  {const z0=LAGOA.pz0,z1=LAGOA.pz1,px=LAGOA.px;for(let z=z0;z<z1;){const w=.24+R()*.09,fal=R();if(fal>.045||z<z0+2||z>z1-2)mad.push([tab,M4(px+(R()-.5)*.10,deckY-.045-Math.max(0,z0+1.6-z)*.25+(R()-.5)*.018,z+w/2,(R()-.5)*.03,(R()-.5)*.05,(R()-.5)*.02,2.62+R()*.22,.065,w-.018),.55+R()*.5]);z+=w;}
   for(const s of[-1,1]){mad.push([tab,M4(px+s*1.02,deckY-.18,(z0+z1)/2,0,0,0,.16,.2,z1-z0),.5]);
     for(let z=z0+1.2;z<=z1-.2;z+=2.65){const x=px+s*1.30,y0=groundH(x,z)-.4,alto=R()<.45?.85+R()*.3:.16;mad.push([...entre(V(x+(R()-.5)*.08,y0,z),V(x+(R()-.5)*.06,deckY+alto,z),.13,.10,7),.42+R()*.25]);
       for(const h of[.1,-.35])corda.push([new THREE.TorusGeometry(.125,.022,5,12),M4(x,deckY-.18+h*.3,z,Math.PI/2,0,0),.9]);}}
   for(let z=z0+3;z<z1-3;z+=5.3)mad.push([...entre(V(px-1.2,deckY-.3,z),V(px+1.2,deckY-1.9,z),.06,.06,5),.4]);
   /* escada do fim do píer, e a corda que pende dela */
   for(const s of[-.28,.28])mad.push([...entre(V(px+1.50,WY-1.5,126+s),V(px+1.36,deckY+.55,126+s),.05,.045,6),.6]);for(let i=0;i<6;i++)mad.push([...entre(V(px+1.47-i*.02,WY-1.1+i*.36,125.7),V(px+1.47-i*.02,WY-1.1+i*.36,126.3),.032,.032,5),.6]);
   /* cestos de ferro com fogo: um na ponta, um no meio da noite */
   for(const[fx,,fz]of[FG[0],FG[1]]){const o=fx<px-.1?-.0:0;for(let i=0;i<3;i++){const a=i*2.094+.4;ferro.push([...entre(V(fx+o+Math.cos(a)*.26,deckY,fz+Math.sin(a)*.26),V(fx+o+Math.cos(a)*.13,deckY+.86,fz+Math.sin(a)*.13),.018,.018,5),1]);}for(const[h,r]of[[.84,.17],[.98,.22],[1.12,.25]])ferro.push([new THREE.TorusGeometry(r,.014,5,16),M4(fx,deckY+h,fz,Math.PI/2),1]);for(let i=0;i<9;i++){const a=i*.698;ferro.push([...entre(V(fx+Math.cos(a)*.15,deckY+.82,fz+Math.sin(a)*.15),V(fx+Math.cos(a)*.26,deckY+1.14,fz+Math.sin(a)*.26),.009,.009,4),1]);}for(let i=0;i<5;i++)mad.push([...entre(V(fx+Math.cos(i*1.3)*.12,deckY+.88,fz+Math.sin(i*1.3)*.12),V(fx-Math.cos(i*1.3)*.12,deckY+1.0,fz-Math.sin(i*1.3)*.12),.035,.03,5),.18]);}
   /* rede rasgada na estaca, boia de oferenda, sino pequeno afundado na ponta */
   const rx=px-1.36,rz=121.4;for(let i=0;i<7;i++)corda.push([...entre(V(rx,deckY+.55-i*.02,rz-.9+i*.3),V(rx-.10+Math.sin(i*2)*.1,WY-.5-((i*37)%5)*.17,rz-.95+i*.32),.011,.011,4),.8]);for(let j=0;j<5;j++)for(let i=0;i<6;i++)if((i*7+j*5)%6)corda.push([...entre(V(rx-.02-j*.02,deckY+.3-j*.28,rz-.9+i*.3),V(rx-.03-j*.02,deckY+.26-j*.28,rz-.6+i*.3),.010,.010,4),.75]);
   mad.push([...entre(V(rx,deckY-.2,rz-1),V(rx,deckY+.72,rz-1.02),.05,.045,6),.5],[...entre(V(rx,deckY-.2,rz+1),V(rx,deckY+.62,rz+1.03),.05,.045,6),.5]);
   /* tábua com o nome riscado */const nb=document.createElement('canvas');nb.width=256;nb.height=96;const g=nb.getContext('2d');g.fillStyle='#4b3c2c';g.fillRect(0,0,256,96);for(let i=0;i<60;i++){g.strokeStyle='rgba(20,14,9,'+R()*.35+')';g.beginPath();g.moveTo(0,R()*96);g.lineTo(256,R()*96);g.stroke();}V8.tabuaNome=n=>{g.save();g.fillStyle='#4b3c2c';g.fillRect(14,20,228,58);g.strokeStyle='#17100a';g.fillStyle='#1a120b';g.font='600 44px Cinzel,serif';g.textAlign='center';g.fillText((n||'· · ·').toUpperCase().slice(0,9),128,64);g.lineWidth=4;for(let i=0;i<7;i++){g.beginPath();g.moveTo(26+i*9,70-i*7);g.lineTo(230-i*7,28+i*7);g.stroke();}g.restore();nt.needsUpdate=true;};const nt=new THREE.CanvasTexture(nb);nt.colorSpace=THREE.SRGBColorSpace;V8.tabuaNome('');const nm=new THREE.Mesh(new THREE.BoxGeometry(.95,.36,.04),new THREE.MeshStandardMaterial({map:nt,roughness:1}));nm.position.set(px+1.18,deckY+.62,118.1);nm.rotation.set(-.12,Math.PI/2+.1,.05);nm.userData.keep=true;nm.castShadow=true;scene.add(nm);mad.push([...entre(V(px+1.22,deckY-.2,118.1),V(px+1.22,deckY+.78,118.1),.05,.04,6),.5]);}
  /* boia de oferenda: disco de cortiça, vela, fita */
  const boia=new THREE.Group();{const a=junta([[new THREE.CylinderGeometry(.30,.26,.12,14),M4(0,0,0),.7],[new THREE.CylinderGeometry(.035,.045,.22,8),M4(.02,.16,0),2.1],[new THREE.TorusGeometry(.2,.02,5,14),M4(0,.07,0,Math.PI/2),.5]],madM,'lagoa');scene.remove(a);boia.add(a);const l=new THREE.PointLight(0xffa050,2.2,6,1.8);l.position.y=.5;boia.add(l);boia.userData.keep=true;boia.position.set(-66.5,WY+.02,134);scene.add(boia);V8.boia=boia;}

  /* ================= FUNDO: o que afundou antes ================= */
  const F0=(x,z)=>groundH(x,z),AN=V8.ancora={x:-63,z:151,y:F0(-63,151)};
  {const pg=V8.boulder,blo=(x,y,z,w,h,d,rx=0,ry=0,rz=0,t_=1)=>pedra.push([V8.blocoG||(V8.blocoG=(()=>{const b=new THREE.BoxGeometry(1,1,1,5,9,5),p=b.attributes.position;for(let i=0;i<p.count;i++){const X=p.getX(i),Y=p.getY(i),Z=p.getZ(i),n=V8.fbm(X*2.3+Z*1.7+4,Y*3.1+Z*2.1+2,3)-.5,k=1+n*.30-(Math.abs(X)+Math.abs(Z)>.9?.07:0)-(Math.abs(Y)>.49?.05:0);p.setXYZ(i,X*k,Y*(1+n*.05),Z*k);}b.computeVertexNormals();return b;})()),M4(x,y,z,rx,ry,rz,w,h,d),t_]);
   /* pórtico megalítico à frente de quem desperta */
   for(const[x,z,h,w,rz]of[[-65.6,139.4,6.6,1.5,.04],[-59.4,139.0,6.2,1.6,-.05],[-70.6,143.6,4.6,1.4,.12],[-54.6,143.2,5.2,1.5,-.10],[-72.4,150.6,3.4,1.3,.2],[-53.2,150.6,3.0,1.4,-.28],[-74.5,136.6,9.9,1.7,.05]])blo(x,F0(x,z)+h/2-.4,z,w,h+.8,w*.72,0,R()*.5-.25,rz,.8+R()*.3);
   blo(-62.5,F0(-62,139)+6.5,139.2,8.6,1.15,1.35,0,.05,.045,.9);blo(-66,F0(-66,146)+.5,146,5,1.1,1.3,.1,.8,.12,.8);
   for(let i=0;i<5;i++)blo(-62.5,F0(-62,142)+.1-i*.12,142.6+i*1.1,6.2-i*.35,.5,1.05,0,(R()-.5)*.05,0,.7+R()*.3);
   for(let i=0;i<46;i++){const a=R()*6.28,d=3+R()*19,x=LAGOA.x+Math.cos(a)*d,z=LAGOA.z+Math.sin(a)*d;if(hyp(x-AN.x,z-AN.z)<2.6||Math.abs(x+60)<2&&z<129)continue;const s=.3+R()*R()*1.1;pedra.push([pg,M4(x,F0(x,z)+s*.2,z,R()*3,R()*3,R()*3,s,s*.7,s),.55+R()*.4]);}
   /* onde as correntes prendem: anel de pedra, sino partido, laje */
   pedra.push([pg,M4(AN.x-1.35,AN.y+.22,AN.z-1.35,.2,.4,0,.62,.5,.58),.75]);blo(AN.x+.05,AN.y+.12,AN.z-1.0,1.25,.46,.8,.04,.2,0,.7);pedra.push([pg,M4(AN.x+.5,AN.y+.05,AN.z+.5,.2,1.4,0,.5,.34,.46),.7]);
   for(const[x,y,z]of[[-1.35,.62,-1.2],[.05,.40,-1.0],[.42,.36,.35]])ferro.push([new THREE.TorusGeometry(.10,.022,6,14),M4(AN.x+x,AN.y+y,AN.z+z,.3,.7,0),.8]);
   const pf=[[0,1.5],[.16,1.49],[.30,1.40],[.36,1.15],[.42,.8],[.52,.45],[.70,.18],[.86,0],[.80,0],[.66,.20],[.60,.24],[.47,.5],[.35,.85],[.28,1.2]].map(p=>new THREE.Vector2(p[0],p[1]));
   ferro.push([new THREE.LatheGeometry(new THREE.SplineCurve(pf).getPoints(54),44,0,5.35),M4(AN.x+2.35,AN.y+.62,AN.z-3.1,1.95,.35,.30,1.25,1.25,1.25),.62],[new THREE.TorusGeometry(.15,.04,6,14),M4(AN.x+1.45,AN.y+.62,AN.z-2.1,.4,.9,0),.8],[new THREE.TorusGeometry(1.0,.045,6,30),M4(AN.x+2.36,AN.y+.60,AN.z-3.08,1.95+1.5708,0,0),.5]);
   ferro.push([new THREE.LatheGeometry(pf,18),M4(-57.9,F0(-57.9,129.6)+.18,129.6,1.2,.3,.5,.42,.42,.42),.8]);
   /* madeira velha: mastro, costelas de barco */
   mad.push([...entre(V(-70,F0(-70,155)+.2,155),V(-62.5,F0(-64,158)+3.2,159.4),.26,.16,8),.35]);for(let i=0;i<6;i++){const x=-55.4+i*.75,z=146.4+i*.5,y=F0(x,z);for(const s of[-1,1])mad.push([...entre(V(x,y-.1,z),V(x+s*.55,y+1.0-i*.08,z+s*1.0),.08,.05,5),.35]);}mad.push([...entre(V(-56.2,F0(-56,146),145.8),V(-51,F0(-51,149),149.4),.12,.09,6),.35]);}

  /* ================= O LUME DA MARGEM: alguém esteve aqui ================= */
  const px0=hx,pz0=hz;{const y=hy;for(let i=0;i<13;i++){const a=i*.4833+R()*.08;pedra.push([V8.boulder,M4(px0+Math.cos(a)*1.0,y+.08,pz0+Math.sin(a)*1.0,R()*3,R()*3,0,.27+R()*.07,.21,.25),.6+R()*.3]);}
   for(let i=0;i<7;i++){const a=i*.9;mad.push([...entre(V(px0+Math.cos(a)*.52,y+.05,pz0+Math.sin(a)*.52),V(px0-Math.cos(a)*.05,y+.36,pz0-Math.sin(a)*.05),.06,.045,6),.14]);}
   for(let i=0;i<3;i++){const a=i*2.094+.5;mad.push([...entre(V(px0+Math.cos(a)*.95,y,pz0+Math.sin(a)*.95),V(px0+Math.cos(a)*.03,y+1.75,pz0+Math.sin(a)*.03),.035,.028,6),.5]);}ferro.push([...entre(V(px0,y+1.68,pz0),V(px0,y+1.06,pz0),.010,.010,4),1]);}
  const panela=junta([[new THREE.SphereGeometry(.27,18,10,0,6.3,1.25,1.9),M4(px0,hy+.88,pz0),.5],[new THREE.TorusGeometry(.255,.022,6,20),M4(px0,hy+.96,pz0,Math.PI/2),.5],[new THREE.CircleGeometry(.24,18),M4(px0,hy+.90,pz0,-Math.PI/2),.35]],ferroM,'lagoa');
  /* manta, roupa no varal, trouxa, tocha: cada um é um objeto próprio */
  const dobra=(w,h,sx,sy,f)=>{const g=new THREE.PlaneGeometry(w,h,sx,sy),p=g.attributes.position;for(let i=0;i<p.count;i++)f(p,i);g.computeVertexNormals();return g;};
  /* ---- o acampamento do Seu Tomé: abrigo de lona a leste, tronco ao sul, varal perto da água, lenha, lampião na estrada ---- */
  const gy=(x,z)=>groundH(x,z),CAMP=V8.acampa={abrigo:[px0+3.6,pz0+.2],tronco:[px0,pz0-2.35],tome:[px0+.15,pz0-1.75]};
  {/* abrigo: dois esteios com forquilha, cumeeira, lona caída até o chão atrás, estacas */
   const[ax,az]=CAMP.abrigo,fx=ax-1.05,bx=ax+1.15,z0=az-1.75,z1=az+1.75,yA=Math.max(gy(fx,z0),gy(fx,z1)),H=2.05;
   for(const z of[z0,z1]){mad.push([...entre(V(fx,gy(fx,z)-.3,z),V(fx+.02,yA+H+.18,z),.075,.06,7),.5]);for(const s of[-1,1])mad.push([...entre(V(fx,yA+H-.05,z),V(fx+s*.13,yA+H+.28,z),.035,.03,5),.5]);}
   mad.push([...entre(V(fx-.02,yA+H+.02,z0-.45),V(fx-.02,yA+H+.02,z1+.45),.07,.065,8),.45]);
   const yb=gy(bx,az),c=V((fx+bx)/2,(yA+H+yb+.06)/2,az),up=V(fx-bx,yA+H-yb-.06,0),L=up.length();up.normalize();const ax3=V(0,0,1),nz=new THREE.Vector3().crossVectors(ax3,up).normalize();
   const lona=dobra(3.9,L+.15,22,12,(p,i)=>{const x=p.getX(i),y=p.getY(i),q=1-(2*y/L)**2;p.setZ(i,-.13*q*(1-.25*Math.abs(x)/1.95)+V8.fbm(x*2.2+1,y*2.6+3,3)*.07+(Math.abs(x)>1.8?.04:0));});
   pano.push([lona,new THREE.Matrix4().makeBasis(ax3,up,nz).setPosition(c),.34]);
   for(const z of[z0-.2,az,z1+.2]){mad.push([...entre(V(bx+.25,gy(bx,z)-.25,z),V(bx+.08,gy(bx,z)+.32,z),.03,.025,5),.45]);corda.push([...entre(V(bx+.05,gy(bx,z)+.08,z),V(bx+.22,gy(bx,z)+.3,z),.008,.008,4),1]);}
   /* cama: palha, manta dobrada, rolo de cobertor */
   const cx=ax+.15;pano.push([dobra(1.05,2.3,10,18,(p,i)=>{const x=p.getX(i),y=p.getY(i);p.setZ(i,.06+V8.fbm(x*3+5,y*2.2,3)*.08*(1-Math.abs(x)));}),M4(cx,gy(cx,az)+.04,az,-Math.PI/2,0,0),.5]);
   mad.push([...entre(V(cx-.45,gy(cx,az)+.17,az-1.0),V(cx+.45,gy(cx,az)+.17,az-1.05),.17,.16,10),.34]);
   obstacles.push({x:fx,z:z0,r:.25},{x:fx,z:z1,r:.25},{x:bx-.3,z:az,r:.9},{x:ax,z:z0+.5,r:.4},{x:ax,z:z1-.5,r:.4});}
  {/* tronco de sentar, ao sul do fogo, e outro tombado a oeste */
   const[tx0,tz0]=CAMP.tronco;mad.push([...entre(V(tx0-1.35,gy(tx0-1.35,tz0)+.2,tz0+.06),V(tx0+1.35,gy(tx0+1.35,tz0)+.2,tz0-.06),.25,.22,11),.4]);obstacles.push({x:tx0-.8,z:tz0,r:.45},{x:tx0+.8,z:tz0,r:.45});
   const wx=px0-2.5,wz=pz0+.9;mad.push([...entre(V(wx-.2,gy(wx,wz-1.1)+.18,wz-1.1),V(wx+.15,gy(wx,wz+1.0)+.18,wz+1.0),.2,.18,10),.36]);obstacles.push({x:wx,z:wz,r:.6});
   /* bengala do velho, encostada no tronco */
   mad.push([...entre(V(tx0+1.1,gy(tx0+1.1,tz0)+.02,tz0+.35),V(tx0+1.32,gy(tx0+1.32,tz0)+1.02,tz0-.05),.025,.022,6),.65]);}
  {/* lenha empilhada e o cepo com o machado */
   const lx=px0+3.9,lz=pz0-2.7;for(let j=0;j<3;j++)for(let i=0;i<4-j;i++){const z=lz-.6+i*.4+j*.2,y=gy(lx,lz)+.13+j*.23;mad.push([...entre(V(lx-.55,y,z),V(lx+.55,y,z+(R()-.5)*.06),.11,.1,7),.3+R()*.2]);}
   const sx=px0+2.2,sz=pz0-3.4;mad.push([...entre(V(sx,gy(sx,sz)-.1,sz),V(sx,gy(sx,sz)+.42,sz),.3,.27,10),.45]);mad.push([...entre(V(sx+.02,gy(sx,sz)+.4,sz),V(sx+.35,gy(sx,sz)+1.0,sz+.15),.03,.025,6),.6]);ferro.push([tab,M4(sx+.05,gy(sx,sz)+.46,sz+.02,0,.4,-.5,.04,.16,.2),.7]);
   obstacles.push({x:lx,z:lz,r:.8},{x:sx,z:sz,r:.35});}
  {/* lampião num esteio, na beira da estrada: é ele que se vê do píer */
   const lx=px0-3.1,lz=pz0-5.2,ly=gy(lx,lz);mad.push([...entre(V(lx,ly-.3,lz),V(lx,ly+2.3,lz),.07,.055,7),.5],[...entre(V(lx,ly+2.15,lz),V(lx+.55,ly+2.15,lz),.035,.035,5),.5]);
   ferro.push([...entre(V(lx+.5,ly+2.12,lz),V(lx+.5,ly+1.92,lz),.008,.008,4),1],[new THREE.CylinderGeometry(.07,.1,.24,6,1,true),M4(lx+.5,ly+1.78,lz),.6],[new THREE.ConeGeometry(.11,.1,6),M4(lx+.5,ly+1.94,lz),.6]);
   luzes.push(V8.fogo(lx+.5,ly+1.68,lz,.11,4,10));obstacles.push({x:lx,z:lz,r:.2});}
  const mx=CAMP.abrigo[0]+.15,mz=CAMP.abrigo[1];
  const vx=px0+2.6,vz=pz0+4.4,vy=groundH(vx,vz);mad.push([...entre(V(vx-.85,vy-.2,vz),V(vx-.8,vy+1.75,vz+.05),.05,.04,6),.5],[...entre(V(vx+.85,vy-.2,vz-.1),V(vx+.8,vy+1.7,vz-.05),.05,.04,6),.5]);corda.push([...entre(V(vx-.82,vy+1.66,vz+.05),V(vx+.82,vy+1.62,vz-.05),.012,.012,4),1]);obstacles.push({x:vx-.82,z:vz,r:.15},{x:vx+.82,z:vz,r:.15});
  const ob=V8.lagoaObj={};
  const roupaM=panoM;ob.roupa=junta([[dobra(.74,1.0,14,14,(p,i)=>{const x=p.getX(i),y=p.getY(i);p.setX(i,x*(y>.22?1.25:.82+.1*(-y)));p.setZ(i,Math.sin(x*19)*.03*(.6-y)+.03);}),M4(vx-.12,vy+1.12,vz),.42],[dobra(.40,.9,10,12,(p,i)=>{const x=p.getX(i),y=p.getY(i);p.setZ(i,Math.sin(x*26)*.025*(.6-y));}),M4(vx+.55,vy+1.18,vz-.03),.26]],roupaM,'lagoa');
  const tx=mx-.05,tz=mz+.55,ty=groundH(tx,tz)+.08;ob.trouxa=junta([[new THREE.SphereGeometry(.30,18,12),M4(tx,ty+.20,tz,0,0,0,1.15,.78,1),.30],[new THREE.TorusGeometry(.08,.035,6,12),M4(tx,ty+.45,tz,Math.PI/2),.24],[new THREE.ConeGeometry(.12,.2,9),M4(tx+.08,ty+.54,tz,.3,0,-.6),.30],[new THREE.ConeGeometry(.11,.18,9),M4(tx-.08,ty+.53,tz,-.2,0,.7),.30]],panoM,'lagoa');
  const qx=LAGOA.px-1.0,qz=114.2,qy=deckY;ob.tocha=junta([[...entre(V(qx,qy-.2,qz),V(qx+.16,qy+1.12,qz+.05),.035,.04,7),.45],[new THREE.SphereGeometry(.085,10,8),M4(qx+.17,qy+1.15,qz+.05,0,0,0,1,1.35,1),.16]],madM,'lagoa');
  mad.push([tab,M4(qx-.12,qy+.35,qz,0,0,0,.16,1.1,.16),.45]);
  V8.lagoaOnde={roupa:[vx,vz],trouxa:[tx,tz],tocha:[qx,qz],panela:[px0,pz0]};

  /* ================= ESTRADA ESTREITA ================= */
  const E=V8.estrada,ESP=[];
  {const tr=[[],[],[],[],[],[],[]],pos=(q,s)=>{const i=clamp(q*130|0,1,129),a=E.pts[i],b=E.pts[i+1],dx=b.x-a.x,dz=b.z-a.z,l=hyp(dx,dz);return[a.x-dz/l*s,a.z+dx/l*s];};
   const planta=(x,z,s,k,r=.5)=>{if(lagoaRaio(x,z)<LAGOA.r+3.2||E.em(x,z)[0]<2.5||hyp(x-px0-1.2,z-pz0)<8.6||hyp(x-vx,z-vz)<2||ESP.some(e=>hyp(e[0]-x,e[1]-z)<1.9))return;ESP.push([x,z]);tr[k].push([x,z,s]);obstacles.push({x,z,r:r*s});};
   for(let i=0;i<104;i++){const q=.03+R()*.60,s=(R()<.5?-1:1)*(2.7+R()*R()*13),[x,z]=pos(q,s);if(x>-44&&z<74)continue;planta(x,z,.72+R()*.6,R()<.72?4+(R()*3|0):R()*4|0);}
   for(let i=0;i<86;i++){const a=R()*6.28,d=LAGOA.r+4+R()*R()*20,x=LAGOA.x+Math.cos(a)*d,z=LAGOA.z+Math.sin(a)*d;if(Math.abs(x+60)<4&&z<114)continue;planta(x,z,.75+R()*.7,R()<.66?4+(R()*3|0):R()*4|0);}
   const B=V8.bosque;for(let k=0;k<4;k++)if(tr[k].length)B.bySector(tr[k],b=>B.inst(B.dead[k].g,B.barkM,b.map(([s])=>B.spotM(s[0],s[1],s[2]*.95,R()*6.28))));for(let k=0;k<3;k++)if(tr[4+k].length)B.bySector(tr[4+k],b=>{const ms=b.map(([s])=>B.spotM(s[0],s[1],s[2],R()*6.28,.9+R()*.3));B.inst(B.pines[k].t,B.barkM,ms);B.inst(B.pines[k].f,B.pineM,ms);});
   /* muro de pedra seca, caído em trechos; marcos com entalhes */
   const mur=(q0,q1,s)=>{for(let q=q0;q<q1;q+=.0052){if(V8.noise(q*61+s,3)>.62)continue;const[x,z]=pos(q,s+(R()-.5)*.14),y=groundH(x,z),n=1+(V8.noise(q*37,s)*3.2|0);for(let j=0;j<n;j++)pedra.push([V8.boulder,M4(x+(R()-.5)*.16,y+.12+j*.25,z+(R()-.5)*.16,R()*3,R()*3,R()*3,.27-j*.02,.17,.22),.5+R()*.35]);}};
   mur(.12,.30,-1.95);mur(.38,.52,2.0);mur(.60,.72,-2.0);
   for(const q of[.10,.42,.74]){const[x,z]=pos(q,1.75);pedra.push([V8.blocoG,M4(x,groundH(x,z)+.42,z,.05,R(),.07,.34,1.25,.24),.85]);}
   /* o desvio: alminha de beira de estrada, com vela e nomes */
   const[ax,az]=pos(.33,8.5),ay=groundH(ax,az);V8.alminha=[ax,az];for(let i=ESP.length-1;i>=0;i--)if(hyp(ESP[i][0]-ax,ESP[i][1]-az)<3)ESP.splice(i,1);
   const ry=Math.atan2(pos(.33,0)[0]-ax,pos(.33,0)[1]-az),sx=Math.sin(ry),cx=Math.cos(ry);const bl=(o,h,f,w,hh,d)=>pedra.push([V8.blocoG,M4(ax+cx*o+sx*f,ay+h,az-sx*o+cx*f,0,ry,0,w,hh,d),.8]);bl(0,.35,0,1.2,.9,.8);bl(-.42,1.2,0,.28,.95,.62);bl(.42,1.2,0,.28,.95,.62);bl(0,1.25,-.26,.8,.95,.16);bl(0,1.84,0,1.35,.34,.9);
   mad.push([...entre(V(ax,ay+1.9,az),V(ax,ay+2.75,az),.045,.04,5),.4],[...entre(V(ax-cx*.28,ay+2.45,az+sx*.28),V(ax+cx*.28,ay+2.45,az-sx*.28),.035,.035,5),.4]);luzes.push(V8.fogo(ax+sx*.12,ay+.98,az+cx*.12,.16,3.4,7));}
  for(const L of[ferro,pedra])for(const p of L){const g=p[0];if(g.type!=='LatheGeometry'||g.attributes.color)continue;const a=g.attributes.position,c=[];/* bronze que passou anos no fundo */for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i),z=a.getZ(i),n=V8.fbm(x*5+z*3+9,y*6+z*4,4),v=V8.fbm(x*14,y*13+z*11,2),s=.30+n*.75-v*.28;c.push(s*(1.05-n*.35),s*(1.0+n*.22),s*(.86+n*.22));const k=1+(n-.5)*.05+(Math.abs(y-.30)<.03||Math.abs(y-1.12)<.025?.03:0);a.setXYZ(i,x*k,y,z*k);}g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));g.computeVertexNormals();}
  const deixa=(L,m,t_)=>L.length?junta(L,m,t_):null;deixa(mad,madM,'lagoa');deixa(ferro,ferroM,'lagoa');deixa(corda,cordaM,'lagoa',false);deixa(pano,panoM,'lagoa');
  {/* pedra em duas peças: fundo e superfície, para o recorte de câmera valer */const a=pedra.filter(p=>p[1].elements[13]<WY-.6),b=pedra.filter(p=>p[1].elements[13]>=WY-.6);deixa(a,V8.rockM,'lagoa',false);deixa(b,V8.rockM,'lagoa');}
  {/* todas as chamas numa chamada só */const q=new THREE.PlaneGeometry(1,1),g=new THREE.InstancedBufferGeometry();g.setIndex(q.index);g.setAttribute('position',q.attributes.position);g.setAttribute('uv',q.attributes.uv);g.setAttribute('o',new THREE.InstancedBufferAttribute(new Float32Array(fogos.flat()),4));g.instanceCount=fogos.length;const o=new THREE.Mesh(g,FM);o.frustumCulled=false;o.renderOrder=6;o.userData.keep=true;scene.add(o);V8.chamas=o;}
  {/* a tocha que se carrega usa a mesma chama, sempre para cima */const q=new THREE.PlaneGeometry(1,1),g=new THREE.InstancedBufferGeometry(),A4=new THREE.InstancedBufferAttribute(new Float32Array(4),4);g.setIndex(q.index);g.setAttribute('position',q.attributes.position);g.setAttribute('uv',q.attributes.uv);g.setAttribute('o',A4);g.instanceCount=1;const o=new THREE.Mesh(g,FM);o.frustumCulled=false;o.renderOrder=6;o.userData.keep=true;scene.add(o);const v=new THREE.Vector3();
    const eu=new THREE.Euler(),lz=new THREE.Vector3();scene.add(handTorch);handTorch.userData.keep=true;{const c=makeTorchMesh(1);for(const m of[c.children[1],c.children[0]]){m.scale.set(.5,m===c.children[0]?1.15:.9,.5);handTorch.add(m);m.userData.keep=true;}}handFlame.layers.mask=0;    for(const tm of[handTorch,beltTorch])for(const k of['outer','inner'])tm.userData[k].layers.mask=0;
    const ts=V8.tickShadow;V8.tickShadow=function(){ts();const tm=handTorch.visible?handTorch:beltTorch.visible?beltTorch:null;o.visible=!!tm&&P.g.visible;handTorch.position.y+=o.visible||tm!==handTorch?0:-900;if(!o.visible)return;if(tm===handTorch){/* o cabo fica na mão, em pé, um pouco à frente */const J=P.J;P.g.updateMatrixWorld();v.set(0,-.10,.02);J.wristL.localToWorld(v);handTorch.position.copy(v);eu.set(.22,P.g.rotation.y,0,'YXZ');handTorch.quaternion.setFromEuler(eu);handTorch.updateMatrixWorld(true);}v.set(0,.66,0);tm.localToWorld(v);lz.copy(v);lz.y+=.75;lz.x+=Math.sin(P.g.rotation.y)*.75;lz.z+=Math.cos(P.g.rotation.y)*.75;playerLight.position.copy(P.g.worldToLocal(lz));A4.setXYZW(0,v.x,v.y,v.z,tm===handTorch?.50:.34);A4.needsUpdate=true;};}
  for(const[x,z,r]of[[px0,pz0,.75],[-74.5,136.6,1.2],[V8.alminha[0],V8.alminha[1],.8]])obstacles.push({x,z,r});
  /* fumaça reta do lume */
  {const n=26,g=new THREE.BufferGeometry(),s=new Float32Array(n*3);for(let i=0;i<n;i++)s[i*3]=i/n;g.setAttribute('position',new THREE.BufferAttribute(s,3));const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:V8.uTime,o:{value:V(px0,hy+1.3,pz0)},v:V8.uWind,cor:{value:C(0x8f8a86)},h:{value:700}},vertexShader:`uniform float t,v,h;uniform vec3 o;varying float a;void main(){float q=fract(position.x+t*.035);vec3 w=o+vec3(sin(q*9.+t*.3)*.12*q+v*q*q*5.,q*11.,cos(q*7.+t*.21)*.14*q+v*q*q*1.5);vec4 m=viewMatrix*vec4(w,1.);a=smoothstep(0.,.08,q)*(1.-q);gl_PointSize=min(220.,(.5+q*2.4)*h/max(1.,-m.z));gl_Position=projectionMatrix*m;}`,fragmentShader:`uniform vec3 cor;varying float a;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(cor*.35,a*.16*smoothstep(.5,0.,r));
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }`});const p=new THREE.Points(g,m);p.frustumCulled=false;p.renderOrder=4;p.userData.keep=true;p.layers.enable(0);scene.add(p);}

  /* ================= O QUE O JOGO SABE DESTE LUGAR ================= */
  BONFIRES.push({x:px0,z:pz0,name:'o lume da lagoa'});
  PLACES.push({id:'lagoa',name:'a lagoa da revelação',x:LAGOA.x,z:LAGOA.z-6,r:40});
  AREAS.unshift({id:'lagoa',name:'Lagoa da Revelação',x0:-100,x1:-30,z0:106,z1:182});
  Object.assign(LORE,{lagoa:{t:'A trouxa com o meu nó',x:'Um nó de três voltas, do jeito que só eu dou. Dentro, um sino de criança sem badalo. O Seu Tomé jura que só achou a trouxa na beira. Ele conta tudo pela metade.'},alminha:{t:'Nomes na beira da estrada',x:'Riscaram os nomes em fila, do mais velho ao mais novo. O último ainda tem pó de pedra dentro da letra. Faltam dois para acabar a laje.'}});
  let tL=0;const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);const dz=hyp(player.pos.x-LAGOA.x,player.pos.z-LAGOA.z),on=player.zone==='vila'&&dz<150;V8.lagoa.visible=on;V8.chamas.visible=player.zone==='vila';tL+=dt;
    if(!on)return;const S=V8.S,w=weather.cur,ch=Math.max(.35,1-w.rainAmt*.5);AU.nev.value.copy(scene.fog.color);AU.dens.value=scene.fog.density;AU.ceu.value.copy(S.top).multiplyScalar(1.2);AU.hor.value.copy(S.hor);AU.lua.value.copy(dayCycle.sunElev>-.04?dayCycle.sunDir:dayCycle.moonDir);AU.luaC.value.copy(S.dir).multiplyScalar((1-ss(.35,1,V8.cover))*(dayCycle.sunElev>-.04?1.6:.5));AU.est.value=starMat.opacity;AU.fk.value=ch*mix(.35,1,dayCycle.darkness);
    luzes.forEach((l,i)=>l.intensity=l.userData.b*ch*(1+.12*Math.sin(t*(9+i)+i)+.08*Math.sin(t*(21+i*3))));
    boia.position.y=WY+.02+Math.sin(t*.9)*.03;boia.rotation.set(Math.sin(t*.7)*.06,t*.03,Math.cos(t*.8)*.05);
    const o=AU.onda.value;if(player.swimming){const v=hyp(player.vel.x,player.vel.z);if((o.z+=dt)>2.4||o.w<=.01&&v>.2){o.x=player.pos.x;o.y=player.pos.z;o.z=0;}o.w=Math.min(1,.25+v*.4);}else{o.z+=dt;o.w=Math.max(0,o.w-dt*.4);}};
  V8.agita=(x,z,k)=>{const o=AU.onda.value;o.x=x;o.y=z;o.z=0;o.w=k;};
  /* água batendo na margem: gravação real, só perto */
  let lm=null;const _ua=updateAmbient;updateAmbient=function(dt){_ua(dt);if(!realAudio.ready||!ambMaster)return;if(!lm&&realAudio.buffers.margem){const ac=audioCtx,s=ac.createBufferSource();s.buffer=V8.semEmenda(realAudio.buffers.margem);s.loop=true;const g=ac.createGain();g.gain.value=0;s.connect(g);g.connect(ambMaster);s.start();lm=g;}
    if(lm){const d=hyp(player.pos.x-LAGOA.x,player.pos.z-LAGOA.z),k=player.zone==='vila'?clamp(1-(d-18)/34,0,1):0;lm.gain.setTargetAtTime(k*.34*(V8.submerso?0:1),audioCtx.currentTime,.4);const L=realAudio.loops.fire;if(L&&player.zone==='vila'){const f=Math.max(0,1-hyp(player.pos.x-px0,player.pos.z-pz0)/13,(1-hyp(player.pos.x+60.5,player.pos.z-115.2)/8)*.6);if(f>0&&!V8.submerso)L.g.gain.setTargetAtTime(f*.4,audioCtx.currentTime,.5);}}};
}
