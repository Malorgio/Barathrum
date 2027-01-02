/* ---------- V8.88za — CAPELA DA ESPERA ----------
   A ruína da Lagoa da Revelação, reformulada por ordem de Felipe em 27/12/2026. A alvenaria é a de antes e não muda.
   1. Rocha: blocos fechados de uma pedreira só, com as mesmas camadas e fraturas. A colisão e o piso saem dos mesmos blocos: o que barra é o que se vê. A foto é a mesma da pedra do chão em volta (89x), na mesma cor.
   2. Escada da água ao pátio, torre com piso alto, desabamento no fundo do lago e ilhota que se sobe.
   3. A primeira fogueira azul: acende quando alguém chega a dez metros, e não apaga mais. */
if(V8.lagoa2&&V8.espera){
  const L=V8.lagoa2,E=V8.espera,{ss,mix,clamp,noise}=V8,hyp=Math.hypot,PI=Math.PI,V=(x,y,z)=>new THREE.Vector3(x,y,z);
  const chao=(x,z)=>groundH(L.X-z,L.Z+x)-L.Y,hs=(a,b,c)=>{const s=Math.sin(a*127.1+b*311.7+c*74.7)*43758.5453;return s-Math.floor(s);};
  const raiz=new THREE.Group();raiz.name='capela da espera';raiz.userData.keep=true;raiz.position.set(L.X,L.Y,L.Z);raiz.rotation.y=-PI/2;scene.add(raiz);
  const bota=(g,m,sombra=true)=>{const h=new THREE.Mesh(g,m);h.castShadow=sombra;h.receiveShadow=true;h.userData.keep=true;raiz.add(h);return h;};

  /* ================= MATÉRIA ================= */
  const rocha=(()=>{const m=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.95,metalness:0,vertexColors:true});m.userData.v8a=true;m.onBeforeCompile=s=>{Object.assign(s.uniforms,{ar:V8.chaoU.ar,gn:V8.chaoU.gn,nzS:{value:V8.noiseTex}});
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWq,vNq;').replace('#include <begin_vertex>',`#include <begin_vertex>
      {vec4 q=vec4(position,1.);vec3 k=normal;
      #ifdef USE_INSTANCING
      q=instanceMatrix*q;k=mat3(instanceMatrix)*k;
      #endif
      vWq=(modelMatrix*q).xyz;vNq=normalize(mat3(modelMatrix)*k);}`);
    s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
      varying vec3 vWq,vNq;uniform highp sampler2DArray ar;uniform sampler2D nzS;uniform vec3 gn[8];vec3 eN;float eR;
      vec3 eT(int k,vec2 u){vec3 c=texture(ar,vec3(u,float(k))).rgb;return min(c*c*gn[k],vec3(3.));}vec2 eB(int k,vec2 u){return texture(ar,vec3(u,float(k+8))).xy*2.-1.;}`)
     .replace('#include <color_fragment>',`{vec3 n=normalize(vNq),q=vWq;float d=length(vViewPosition),ao=vColor.r,n1=texture2D(nzS,q.xz*.013+q.y*.009).r,n2=texture2D(nzS,q.xz*.083+q.y*.061+.3).r,pt=1.-smoothstep(40.,110.,d),pr=1.-smoothstep(7.,20.,d);
      vec3 b=pow(abs(n),vec3(5.));b/=b.x+b.y+b.z;const float g=1./9.;
      vec3 e=(eT(4,q.zy*g)*.7+eT(5,q.zy*g*.83+.2)*.3)*b.x+eT(4,q.xz*g)*b.y+(eT(4,q.xy*g+.4)*.7+eT(5,q.xy*g*.83+.7)*.3)*b.z;vec2 rx=eB(4,q.zy*g),ry=eB(4,q.xz*g),rz=eB(4,q.xy*g+.4);
      if(pt>0.){const float f=.31;e*=mix(vec3(1.),(eT(4,q.zy*f)*b.x+eT(4,q.xz*f)*b.y+eT(4,q.xy*f)*b.z)*.62+.38,pt);rx+=eB(4,q.zy*f)*.8*pt;ry+=eB(4,q.xz*f)*.8*pt;rz+=eB(4,q.xy*f)*.8*pt;}
      if(pr>0.){const float f=1.13;e*=mix(vec3(1.),(eT(4,q.yz*f)*b.x+eT(4,q.zx*f)*b.y+eT(4,q.yx*f)*b.z)*.55+.45,pr);rx+=eB(4,q.yz*f).yx*.6*pr;ry+=eB(4,q.zx*f).yx*.6*pr;rz+=eB(4,q.yx*f).yx*.6*pr;}
      eN=vec3(0.,rx.y,rx.x)*b.x+vec3(ry.x,0.,ry.y)*b.y+vec3(rz.x,rz.y,0.)*b.z;eR=.95;
      float l=dot(e,vec3(.333));/* a mancha da foto recua: quem desenha o paredão é a forma, com prateleira clara e fresta escura */e=mix(vec3(l),e,.38)*(mix(1.,l,.86)/max(l,.05))*vec3(.120,.117,.106)*(.80+.40*n1)*mix(.72,1.22,smoothstep(-.35,.8,n.y));l=mix(1.,l,.86);
      /* a cama da rocha: faixa clara e faixa escura na mesma inclinação das prateleiras */
      float s=dot(q,vec3(-.243,.935,-.258))+n1*1.4;e*=mix(vec3(.80,.81,.84),vec3(1.12,1.08,1.0),smoothstep(.35,.62,texture2D(nzS,vec2(s*.031,.37)).r));
      /* em cima, turfa e relva; no sulco e na face que não vê o sol, limo; na linha d'água, a marca escura do lago */
      float mu=smoothstep(.70,.98,n.y+(n2-.5)*.75+(l-1.)*-.16)*smoothstep(.2,1.2,q.y-21.);vec3 re=eT(1,q.xz/2.6)*.6+.4;re*=mix(vec3(.100,.108,.054),vec3(.128,.112,.070),smoothstep(.35,.7,n1));e=mix(e,re,mu*.92);
      float li=smoothstep(.50,.74,n2*.7+(1.-ao)*.55+.12*b.z)*(1.-mu);e=mix(e,vec3(.044,.052,.022)*(.55+l*.6),li*.62);
      float lq=smoothstep(.40,.60,texture2D(nzS,q.zy*.21+q.x*.13).r)*smoothstep(.72,.9,texture2D(nzS,q.xy*.047+.6).r+.22)*(1.-mu);e=mix(e,vec3(.150,.150,.128)*(.6+l*.5),lq*.45);
      float mo=1.-smoothstep(21.05,21.85+(n2-.5)*.7,q.y);e*=mix(1.,.46,mo);eR=mix(eR,.42,mo*(1.-mu));
      e*=mix(.20,1.12,ao);diffuseColor.rgb*=e;}`)
     .replace('#include <roughnessmap_fragment>','float roughnessFactor=eR;').replace('#include <normal_fragment_maps>','normal=normalize(normal+(viewMatrix*vec4(eN,0.)).xyz*.62);');};
    m.customProgramCacheKey=()=>'espera-rocha';return m;})();E.rocha=rocha;

  /* ================= PAREDÃO ================= */
  /* Uma pedreira só: camadas inclinadas de meio a um metro e meio, cortadas por duas famílias de fratura. Cada bloco é um sólido fechado de quina gasta,
     encaixado no vizinho; uns avançam, outros caíram. A mesma lista ergue a malha, a sombra de fresta, a colisão e o piso */
  const N=[-.258,.935,.243],EN=V(...N).normalize(),EA=V(.72,.02,-.69).addScaledVector(EN,-V(.72,.02,-.69).dot(EN)).normalize(),EB=EA.clone().cross(EN).normalize(),RM=new THREE.Matrix4().makeBasis(EA,EN,EB);
  E.campos=[];
  /* a casca de um bloco: 152 pontos, chanfro por medida e não por escala */
  const CAS=(()=>{const id=new Map(),v=[],f=[],p=(a,b,c)=>{const k=a*36+b*6+c;let n=id.get(k);if(n===undefined){n=v.length;id.set(k,n);v.push([a,b,c]);}return n;};for(let e=0;e<3;e++)for(const s of[0,5])for(let i=0;i<5;i++)for(let j=0;j<5;j++){const q=(a,b)=>{const t=[0,0,0];t[e]=s;t[(e+1)%3]=a;t[(e+2)%3]=b;return p(...t);},a=q(i,j),b=q(i+1,j),c=q(i+1,j+1),d=q(i,j+1);s?f.push(a,b,c,a,c,d):f.push(a,c,b,a,d,c);}return{v,f};})();
  const paredao=function*(o){const{x0,z0,y0,st}=o,nx=Math.ceil((o.x1-x0)/st)+1,nz=Math.ceil((o.z1-z0)/st)+1,ny=Math.ceil((o.y1-y0)/st)+1,F=new Float32Array(nx*ny*nz).fill(2),H=new Float32Array(nx*nz),S=new Float32Array(nx*nz),G=new Float32Array(nx*nz);
    for(let k=0;k<nz;k++){for(let i=0;i<nx;i++)H[k*nx+i]=chao(x0+i*st,z0+k*st);if(k%6===0)yield;}
    const q=2;for(let k=0;k<nz;k++)for(let i=0;i<nx;i++){const a=H[k*nx+Math.min(nx-1,i+q)]-H[k*nx+Math.max(0,i-q)],b=H[Math.min(nz-1,k+q)*nx+i]-H[Math.max(0,k-q)*nx+i];G[k*nx+i]=hyp(a,b)/(2*q*st);}
    const Q=3;for(let k=0;k<nz;k++)for(let i=0;i<nx;i++){let s=0,n=0;for(let b=-Q;b<=Q;b+=3)for(let a=-Q;a<=Q;a+=3){const I=i+a,K=k+b;if(I<0||K<0||I>=nx||K>=nz)continue;s+=G[K*nx+I];n++;}S[k*nx+i]=ss(o.ing[0],o.ing[1],s/n);}yield;
    const em=(M,x,z)=>M[clamp(Math.round((z-z0)/st),0,nz-1)*nx+clamp(Math.round((x-x0)/st),0,nx-1)],B=(o.blocos||[]).map(b=>({p:b.p,m:b.m,R:new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(...b.r)),t:.9}));
    /* a grade da pedreira, no referencial das camadas */
    const r=V8.rnd(o.sem),c=V((x0+o.x1)/2,(y0+o.y1)/2,(z0+o.z1)/2),D=[0,0,0],W=[o.x1-x0,o.y1-y0,o.z1-z0];[EA,EN,EB].forEach((e,i)=>D[i]=(Math.abs(e.x)*W[0]+Math.abs(e.y)*W[1]+Math.abs(e.z)*W[2])/2);const w=V(0,0,0),nn=V(0,0,0);let conta=0;
    for(let b=-D[1];b<D[1];){const e=[.42,1.5,.62,2.1,.9,.5,1.3][Math.min(6,r()*7|0)]*(.85+r()*.3),recuo=(r()-.5)*.55;for(let a=-D[0]-r()*3;a<D[0];){const la=1.5+r()*r()*4.6;for(let g=-D[2]-r()*2;g<D[2];){const lb=1.4+r()*r()*3.8,sa=r(),sb=r(),sc=r(),sd=r();
          w.copy(c).addScaledVector(EA,a+la/2).addScaledVector(EN,b+e/2).addScaledVector(EB,g+lb/2);g+=lb;if(w.x<x0+1.2||w.x>o.x1-1.2||w.z<z0+1.2||w.z>o.z1-1.2||w.y<y0+.8||w.y>o.y1-1)continue;const s=em(S,w.x,w.z);if(s<.3)continue;const h=em(H,w.x,w.z),gr=em(G,w.x,w.z),ng=Math.sqrt(1+gr*gr),d=(w.y-h)/ng,ix=clamp(Math.round((w.x-x0)/st),2,nx-3),iz=clamp(Math.round((w.z-z0)/st),2,nz-3);
          /* cada bloco encosta a face na encosta: o que passaria do prumo escorrega para dentro pela própria junta */
          nn.set(-(H[iz*nx+ix+2]-H[iz*nx+ix-2])/(4*st),1,-(H[(iz+2)*nx+ix]-H[(iz-2)*nx+ix])/(4*st)).normalize();const pa=Math.abs(nn.dot(EA)),pb=Math.abs(nn.dot(EB)),pn=Math.abs(nn.dot(EN)),fo_=d+pa*la/2+pb*lb/2+pn*e/2;
          const bo=1.1*ss(.50,.74,noise(w.x*.13+9,w.z*.13+w.y*.04)),lim=(.22+.50*sa*sa+recuo*.7+bo*.8)*mix(.25,1,s)-(1-s)*.45,ex=fo_-lim;if(d>lim+.5||fo_<-.05||w.y<-6.4)continue;if(ex>0){const p_=Math.max(pa,pb,pn),E_=p_===pn?EN:pa>pb?EA:EB;w.addScaledVector(E_,-Math.sign(nn.dot(E_))*ex/p_);}
          /* nada fica em pé no alto: o topo do bloco não passa da terra mais alta ali em volta */{let to=-99;for(let a_=-4;a_<=4;a_+=2)for(let b_=-4;b_<=4;b_+=2)to=Math.max(to,H[clamp(iz+a_,0,nz-1)*nx+clamp(ix+b_,0,nx-1)]);if(w.y+e/2+Math.abs(EA.y)*la/2+Math.abs(EB.y)*lb/2>to+.2)continue;}const t=E.acesso(w.x,w.z);if(t&&t[0]<1.0+Math.max(la,lb)*.45&&w.y+e*.6>t[1]-.35)continue;if(o.fora&&o.fora(w.x,w.z))continue;
          const R=RM.clone().multiply(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler((sb-.5)*.07,(sc-.5)*.10,(sa-.5)*.07)));B.push({p:[w.x,w.y,w.z],m:[la/2*(1.02+sb*.08),e/2*(1.0+sc*.10),lb/2*(1.02+sa*.08)],R,t:.80+.32*sc});if(++conta%60===0)yield;}a+=la;}b+=e;yield;}
    /* campo de colisão: a união dos mesmos blocos */
    for(const b of B){const m=b.R.elements,D_=hyp(...b.m)+.75,li=(v,a,n)=>[Math.max(0,Math.floor((v-D_-a)/st)),Math.min(n-1,Math.ceil((v+D_-a)/st))],[i0,i1]=li(b.p[0],x0,nx),[j0,j1]=li(b.p[1],y0,ny),[k0,k1]=li(b.p[2],z0,nz);
      for(let k=k0;k<=k1;k++)for(let i=i0;i<=i1;i++){const O=(k*nx+i)*ny;for(let j=j0;j<=j1;j++){const x=x0+i*st-b.p[0],y=y0+j*st-b.p[1],z=z0+k*st-b.p[2],u=Math.abs(m[0]*x+m[1]*y+m[2]*z)-b.m[0],v=Math.abs(m[4]*x+m[5]*y+m[6]*z)-b.m[1],l=Math.abs(m[8]*x+m[9]*y+m[10]*z)-b.m[2],d=Math.min(Math.max(u,v,l),0)+hyp(Math.max(u,0),Math.max(v,0),Math.max(l,0));if(d<F[O+j])F[O+j]=d;}}if((b.i=(B.indexOf(b)))%40===0)yield;}
    const P=[],Nn=[],C=[],I=[],v=V(0,0,0),fo=(x,y,z)=>{const i=Math.round((x-x0)/st),j=Math.round((y-y0)/st),k=Math.round((z-z0)/st);return i<0||j<0||k<0||i>=nx||j>=ny||k>=nz?2:Math.min(F[(k*nx+i)*ny+j],(y-H[k*nx+i])/Math.sqrt(1+G[k*nx+i]**2));};
    let nb=0;for(const b of B){const o0=P.length/3,s=hs(b.p[0],b.p[1],b.p[2])*99,ch=Math.min(.24,Math.min(...b.m)*.42)*(.6+hs(s,1,2)*.8),J=[];for(let i=0;i<8;i++)J.push([(hs(s,i,1)-.5)*.34,(hs(s,i,2)-.5)*.30,(hs(s,i,3)-.5)*.34]);/* uma quina lascada por bloco */const lc=hs(s,7,7)*8|0;
      const L_=[];for(const q of CAS.v){const t=q.map((n,e)=>{const M=b.m[e];return n===0?-M:n===5?M:(M-ch)*(n===1?-1:n===4?1:n===2?-.36:.36);}),ex=q.filter(n=>n===0||n===5).length,k=ex>1?ch*(ex===2?.30:.44):0,u=t.map((n,e)=>q[e]===0||q[e]===5?n-Math.sign(n)*k:n),f=u.map((n,e)=>n/b.m[e]/2+.5);let a=0,c_=0,d=0;for(let i=0;i<8;i++){const w_=(i&1?f[0]:1-f[0])*(i&2?f[1]:1-f[1])*(i&4?f[2]:1-f[2]);a+=J[i][0]*w_;c_+=J[i][1]*w_;d+=J[i][2]*w_;if(i===lc&&w_>.45){const z=(w_-.45)*1.1;a-=((i&1)-.5)*2*z;c_-=((i>>1&1)-.5)*2*z*.7;d-=((i>>2)-.5)*2*z;}}
        v.set(u[0]+a*b.m[0],u[1]+c_*b.m[1],u[2]+d*b.m[2]).applyMatrix4(b.R);v.x+=b.p[0];v.y+=b.p[1];v.z+=b.p[2];{const a=v.x,b_=v.y,c_=v.z;v.x+=(noise(a*.7+b_*.9,c_*.8)-.5)*.42+(noise(a*2.3+b_,c_*2.3+4)-.5)*.16;v.z+=(noise(c_*.7-b_*.9,a*.8+5)-.5)*.42+(noise(c_*2.3-b_,a*2.3+8)-.5)*.16;v.y+=(noise(a*.8,c_*.8+9)-.5)*.26+(noise(a*2.6+3,c_*2.6)-.5)*.12;}L_.push([v.x,v.y,v.z]);}
      const nr=L_.map(()=>[0,0,0]),EN_=L_.map(p=>fo(p[0],p[1],p[2])<-.32);for(let i=0;i<CAS.f.length;i+=3){const[a,c_,d]=[CAS.f[i],CAS.f[i+1],CAS.f[i+2]],p=L_[a],q=L_[c_],e=L_[d],X=q[0]-p[0],Y=q[1]-p[1],Z=q[2]-p[2],x=e[0]-p[0],y=e[1]-p[1],z=e[2]-p[2],nn=[Y*z-Z*y,Z*x-X*z,X*y-Y*x];for(const k of[a,c_,d])for(let e_=0;e_<3;e_++)nr[k][e_]+=nn[e_];if(EN_[a]&&EN_[c_]&&EN_[d])continue;/* face enterrada não vai para a malha */I.push(a+o0,c_+o0,d+o0);}
      L_.forEach((p,i)=>{const n=nr[i],l=hyp(...n)||1,a=n[0]/l,c_=n[1]/l,d=n[2]/l;P.push(...p);Nn.push(a,c_,d);let oc=0;for(const[e,w_]of[[.45,.45],[1.0,.35],[1.9,.20]])oc+=w_*clamp((fo(p[0]+a*e,p[1]+c_*e,p[2]+d*e)+.12)/(e*.8),0,1);const k=(.22+.78*oc)*b.t;C.push(k,k,k);});if(++nb%30===0)yield;}
    const ge=new THREE.BufferGeometry();ge.setAttribute('position',new THREE.Float32BufferAttribute(P,3));ge.setAttribute('normal',new THREE.Float32BufferAttribute(Nn,3));ge.setAttribute('color',new THREE.Float32BufferAttribute(C,3));ge.setIndex(I);ge.computeBoundingSphere();
    const h=bota(ge,rocha);h.name='rocha-'+o.nome;const F8=new Int8Array(F.length);for(let n=0;n<F.length;n++)F8[n]=clamp(F[n]*60,-127,127);E.campos.push({x0,z0,y0,st,nx,ny,nz,F:F8,h});return h;};
  const le=(c,x,y,z)=>{const u=(x-c.x0)/c.st,v=(y-c.y0)/c.st,w=(z-c.z0)/c.st;if(u<1||v<0||w<1||u>c.nx-2||v>c.ny-2||w>c.nz-2)return 2;const i=u|0,j=v|0,k=w|0,a=u-i,b=v-j,d=w-k,f=(i,k)=>{const o=(k*c.nx+i)*c.ny+j;return c.F[o]*(1-b)+c.F[o+1]*b;};return((f(i,k)*(1-a)+f(i+1,k)*a)*(1-d)+(f(i,k+1)*(1-a)+f(i+1,k+1)*a)*d)/60;};
  const noCampo=(x,z)=>{for(const c of E.campos)if(x>c.x0&&z>c.z0&&x<c.x0+c.nx*c.st&&z<c.z0+c.nz*c.st)return c;return null;};
  /* corpo contra rocha: duas alturas do tronco, empurrado pela inclinação do campo */
  const _co=collide;collide=function(pos,r,zone='vila'){_co(pos,r,zone);if(zone!=='vila'||!E.campos.length)return;let x=pos.z-L.Z,z=L.X-pos.x;const c=noCampo(x,z);if(!c)return;/* no degrau ninguém esbarra: a quina que passa por cima dele não conta */{const t=E.acesso(x,z);if(t&&t[0]<1.0&&!(pos===player.pos&&player.swimming))return;}
      const D=V8.nado,eu=pos===player.pos,ag=eu&&D&&D.on,py=eu?(ag?-.55-D.d:P.g.position.y-L.Y+.85):pos.y-L.Y+.85;let m=0;for(let t=0;t<3;t++){let p=1e9,a=0,b=0;for(const y of[py,py+(ag?.3:.6)]){const f=le(c,x,y,z);if(f<p&&f<r){const gx=le(c,x+.3,y,z)-le(c,x-.3,y,z),gz=le(c,x,y,z+.3)-le(c,x,y,z-.3),l=hyp(gx,gz);if(l<.12)continue;p=f;a=gx/l;b=gz/l;}}
        if(p>=r)break;const s=Math.min(.5,r-p);x+=a*s;z+=b*s;m=1;}if(m){pos.x=L.X-z;pos.z=L.Z+x;}};
  /* quem anda sobre a laje pisa na laje, não no morro por baixo dela */
  {const _p=pisoH;pisoH=function(X,Z){const b=_p(X,Z);if(!E.campos.length||X!==player.pos.x||Z!==player.pos.z||player.swimming)return b;const x=Z-L.Z,z=L.X-X,c=noCampo(x,z);if(!c)return b;const h=b-L.Y;let a=le(c,x,h+.85,z);if(a<0)return b;for(let y=h+.75;y>h;y-=.1){const f=le(c,x,y,z);if(f<0)return L.Y+y+.1*(-f)/(a-f+1e-6);a=f;}return b;};}

  /* ================= PEDRA SOLTA ================= */
  /* sólido cortado por planos: sempre fechado, quina gasta, faces na mesma cama da rocha */
  const solta=(sem,det)=>{const g=new THREE.IcosahedronGeometry(1,det),p=g.attributes.position,C=new Float32Array(p.count*3),r=V8.rnd(sem),PL=[];for(let i=0;i<15;i++){const a=r()*6.283,y=(r()*2-1)*.95,l=Math.sqrt(1-y*y);PL.push([Math.cos(a)*l,y,Math.sin(a)*l,.62+r()*.42]);}PL.push([N[0],N[1],N[2],.52],[-N[0],-N[1],-N[2],.6]);
    const R=(x,y,z)=>{let s=0;for(const q of PL){const d=(x*q[0]+y*q[1]+z*q[2])/q[3];if(d>0)s+=Math.pow(d,14);}const k=Math.pow(s,-1/14);return k*(1-.05*Math.exp(-Math.pow(((k*(x*N[0]+y*N[1]+z*N[2])*3.1+sem)%1+1)%1/.16,2)))+(noise(x*3+sem,z*3+y*2)-.5)*.07;};
    for(let i=0;i<p.count;i++){const v=V(p.getX(i),p.getY(i),p.getZ(i)).normalize(),k=R(v.x,v.y,v.z);p.setXYZ(i,v.x*k,v.y*k,v.z*k);const c=clamp(.62+(k-.75)*.9+v.y*.22,.3,1);C[i*3]=C[i*3+1]=C[i*3+2]=c;}
    g.setAttribute('color',new THREE.BufferAttribute(C,3));g.deleteAttribute('uv');/* normal média entre faces vizinhas: a icosaédrica vem sem índice */
    {const K=new Map(),n=g.attributes.normal;g.computeVertexNormals();const ch=i=>p.getX(i).toFixed(3)+p.getY(i).toFixed(3)+p.getZ(i).toFixed(3);for(let i=0;i<p.count;i++){const k=ch(i),s=K.get(k)||K.set(k,[0,0,0]).get(k);s[0]+=n.getX(i);s[1]+=n.getY(i);s[2]+=n.getZ(i);}for(let i=0;i<p.count;i++){const s=K.get(ch(i)),l=hyp(...s);n.setXYZ(i,s[0]/l,s[1]/l,s[2]/l);}}return g;};
  const SOLTAS=[],espalha=(L_,det,nome)=>{const n=4;for(let v=0;v<n;v++){const q=L_.filter((_,i)=>i%n===v);if(!q.length)continue;const h=new THREE.InstancedMesh(solta(11+v*7,det),rocha,q.length),M=new THREE.Matrix4(),Q=new THREE.Quaternion(),e=new THREE.Euler();q.forEach((o,i)=>h.setMatrixAt(i,M.compose(V(o.x,o.y,o.z),Q.setFromEuler(e.set(o.rx||0,o.ry,o.rz||0)),V(o.s*(o.l||1.15),o.s*(o.h||.8),o.s))));h.castShadow=det>4;h.receiveShadow=true;h.userData.keep=true;h.name='soltas-'+nome;h.computeBoundingSphere();raiz.add(h);}};
  const corpoSolta=(x,z,r,y0,y1)=>SOLTAS.push([x,z,r,y0,y1]);
  {const _c=collide;collide=function(pos,r,zone='vila'){_c(pos,r,zone);if(zone!=='vila')return;let x=pos.z-L.Z,z=L.X-pos.x,m=0;if(x<-90||x>102||z<-222||z>49)return;const D=V8.nado,y=(pos===player.pos?(D&&D.on?-1.0-D.d:P.g.position.y-L.Y):pos.y-L.Y);for(const o of SOLTAS){const dx=x-o[0],dz=z-o[1],w=o[2]+r;if(dx>w||dx<-w||dz>w||dz<-w||y>o[4]-.25||y+1.6<o[3])continue;const d=hyp(dx,dz);if(d<w&&d>1e-4){x=o[0]+dx/d*w;z=o[1]+dz/d*w;m=1;}}if(m){pos.x=L.X-z;pos.z=L.Z+x;}};}

  /* ================= ALVENARIA NOVA, NA MESMA FOTO DA ANTIGA ================= */
  const K=.31,juntaG=Ls=>{const P=[],N_=[],U=[],C=[],I=[],n=new THREE.Matrix3(),v=V(0,0,0);for(const[g,m,t]of Ls){const o=P.length/3,p=g.attributes.position,q=g.attributes.normal,u=g.attributes.uv,x=g.index;n.getNormalMatrix(m);for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(m);P.push(v.x,v.y,v.z);v.fromBufferAttribute(q,i).applyMatrix3(n).normalize();N_.push(v.x,v.y,v.z);U.push(u.getX(i),u.getY(i));C.push(t*.667,t*.667,t*.667);}for(let i=0;i<x.count;i++)I.push(x.getX(i)+o);}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N_,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setIndex(I);g.computeBoundingSphere();return g;};
  /* bloco com quina quebrada e topo torto; a foto corre em metros, como na parede */
  const pedra=(w,h,d,sem=1,g_=.05)=>{const g=new THREE.BoxGeometry(w,h,d,Math.max(1,Math.round(w/.4)),Math.max(1,Math.round(h/.3)),Math.max(1,Math.round(d/.4))),p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv,o=hs(sem,2,3)*3;for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const a=Math.abs(n.getX(i))>.5,b=Math.abs(n.getY(i))>.5;u.setXY(i,(a?z:x)*K+o,(b?z:y)*K+o*.7);const q=(Math.abs(x)>w/2-.01)+(Math.abs(y)>h/2-.01)+(Math.abs(z)>d/2-.01),k=q>1?g_*(q-1)*(.5+hs(Math.round(x*9),Math.round(y*9+sem),Math.round(z*9))):0;x-=Math.sign(x)*k;y-=Math.sign(y)*k*.8;z-=Math.sign(z)*k;p.setXYZ(i,x+(noise(x*2+sem,z*2+y)-.5)*g_*.8,y+(noise(x*2.3+sem,z*2.3)-.5)*g_*.8,z);}g.computeVertexNormals();return g;};
  const M4=(x,y,z,rx=0,ry=0,rz=0)=>new THREE.Matrix4().compose(V(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz,'YXZ')),V(1,1,1));
  /* lance de parede desabado: o mesmo corte em colunas da ruína, roto dos quatro lados */
  const pano=(Ls,m,c,h,e,sem)=>{const d=.28,n=Math.round(c/d),r=V8.rnd(sem*31+5);let a=0,b=0;for(let i=0;i<n;i++){if(r()<.3)a=(r()-.5)*.5;if(r()<.3)b=(r()-.5)*.5;const q=Math.abs(i/(n-1)*2-1),t=h/2*(1-.35*q*q)+a+(r()-.5)*.07,f=-h/2*(1-.3*q)+b+(r()-.5)*.07;if(t-f<.3)continue;const g=pedra(d+.004,t-f,e,sem*50+i,.035);const u=g.attributes.uv,p=g.attributes.position;for(let k=0;k<p.count;k++)if(Math.abs(g.attributes.normal.getY(k))<.6)u.setXY(k,(p.getX(k)+i*d+p.getZ(k))*K,(p.getY(k)+(t+f)/2)*K);Ls.push([g,m.clone().multiply(M4((i+.5)*d-c/2,(t+f)/2,(r()-.5)*.02)),.86+r()*.24]);}};

  /* ================= TORRE POR DENTRO ================= */
  /* eixos da torre: (u,v) em metros a partir do centro dela; o mesmo giro da ruína */
  const TR={ry:-.42,x:29,z:-76,u:5.4,v:1.2},co=Math.cos(TR.ry),si=Math.sin(TR.ry),Y0=8.6,AL=8.45,torre=(u,v)=>{const a=TR.u+u,b=TR.v+v;return[TR.x+a*co+b*si,TR.z-a*si+b*co];},naTorre=(x,z)=>{const a=x-TR.x,b=z-TR.z;return[a*co-b*si-TR.u,a*si+b*co-TR.v];};
  const LA=1.15,W=3.5;/* largura do lance e meia largura do vão */
  /* lances: [u0,v0,u1,v1,y0,y1] pelo eixo; patamares e o piso alto como retângulos */
  const LAN=[[W-LA/2,-2.6,W-LA/2,W-LA,.05,3.3],[W-LA,W-LA/2,-W+LA,W-LA/2,3.3,6.5],[-W+LA/2,W-LA,-W+LA/2,-.1,6.5,AL]],PAT=[[W-LA,W-LA,W,W,3.3],[-W,W-LA,-W+LA,W,6.5],[-W,-W,W,-.1,AL]];
  const pisos=(u,v,f)=>{if(Math.abs(u)>W+.1||Math.abs(v)>W+.1)return;for(const p of PAT)if(u>=p[0]-.02&&u<=p[2]+.02&&v>=p[1]-.02&&v<=p[3]+.02)f(p[4]);for(const l of LAN){const du=l[2]-l[0],dv=l[3]-l[1],n=hyp(du,dv),t=((u-l[0])*du+(v-l[1])*dv)/n/n,s=Math.abs((u-l[0])*dv-(v-l[1])*du)/n;if(t>=-.02&&t<=1.02&&s<=LA/2+.05)f(mix(l[4],l[5],clamp(t,0,1)));}};
  let madeira=false;const _ph=pisoH;pisoH=function(X,Z){const b=_ph(X,Z);if(!madeira||X!==player.pos.x||Z!==player.pos.z)return b;const[u,v]=naTorre(Z-L.Z,L.X-X);let m=b;const lim=P.g.position.y+.7;pisos(u,v,h=>{const y=L.Y+Y0+h;if(y<=lim&&y>m)m=y;});return m;};
  /* guarda-corpo: quem está em cima não cai pelo lado que ruiu nem pelo vão */
  {const _c=collide;collide=function(pos,r,zone='vila'){_c(pos,r,zone);if(zone!=='vila'||!madeira||pos!==player.pos)return;let[u,v]=naTorre(pos.z-L.Z,L.X-pos.x);if(Math.abs(u)>W||Math.abs(v)>W)return;const y=P.g.position.y-L.Y-Y0;let m=0;
      if(y>AL-.5){if(v>-.1-r&&!(u<-W+LA+.05)){v=-.1-r;m=1;}}
      else if(y>1.1&&y<=AL-.5){const a=u>W-LA-.35,b=v>W-LA-.35,c=u<-W+LA+.35;if(!(a||b||c)){const da=W-LA-u,db=W-LA-v,dc=u+W-LA;if(da<=db&&da<=dc)u=W-LA+.02;else if(db<=dc)v=W-LA+.02;else u=-W+LA-.02;m=1;}}
      if(m){const[x,z]=torre(u,v);pos.x=L.X-z;pos.z=L.Z+x;}};}
  const obraTorre=Mz=>{const{pau}=V8.oficina,T=(u,h,v)=>{const[x,z]=torre(u,v);return V(x,Y0+h,z);},r=V8.rnd(909);
    const passo=(l)=>{const du=l[2]-l[0],dv=l[3]-l[1],n=hyp(du,dv),a=du/n,b=dv/n,q=Math.round((l[5]-l[4])/.21);for(const s of[-1,1]){const o=s*(LA/2-.05);pau(Mz,T(l[0]-b*o,l[4]-.14,l[1]+a*o),T(l[2]-b*o,l[5]-.14,l[3]+a*o),.10,.24,.52,{e:.012});}
      for(let i=0;i<q;i++){const t=(i+.5)/q,h=mix(l[4],l[5],(i+1)/q)-.045,u=mix(l[0],l[2],t),v=mix(l[1],l[3],t),j=(r()-.5)*.03;pau(Mz,T(u-b*(LA/2),h+j,v+a*(LA/2)),T(u+b*(LA/2),h-j,v-a*(LA/2)),n/q*.92,.05,.62+r()*.3,{n:2,e:.008,lado:V(a*co+b*si,0,-a*si+b*co)});}};
    LAN.forEach(passo);
    const soalho=(u0,v0,u1,v1,h,rasga)=>{const n=Math.round((v1-v0)/.24);for(let i=0;i<n;i++){const v=v0+(i+.5)*(v1-v0)/n;let a=u0,b=u1;if(rasga){b-=r()*.25;if(r()<.10)continue;}const j=(r()-.5)*.02;pau(Mz,T(a,h-.03+j,v),T(b,h-.03-j,v),(v1-v0)/n*.94,.055,.58+r()*.34,{n:4,e:.01,lado:V(si,0,co)});}
      for(let u=u0+.3;u<u1;u+=1.05)pau(Mz,T(u,h-.17,v0),T(u,h-.17,v1),.15,.20,.45,{e:.012});};
    for(const p of PAT)soalho(p[0],p[1],p[2],p[3],p[4],p[4]===AL);
    /* esteios nos cantos do vão e guarda de pau roliço */
    for(const[u,v,h]of[[W-LA,W-LA,3.3],[-W+LA,W-LA,6.5],[-W+LA,-.15,AL],[1.2,-.15,AL]])pau(Mz,T(u,-.2,v),T(u,h-.1,v),.19,.19,.42,{e:.02});
    const guarda=(u0,v0,h0,u1,v1,h1)=>{const n=Math.max(1,Math.round(hyp(u1-u0,v1-v0)/1.5));for(let i=0;i<=n;i++){const t=i/n;pau(Mz,T(mix(u0,u1,t),mix(h0,h1,t)-.1,mix(v0,v1,t)),T(mix(u0,u1,t)+(r()-.5)*.05,mix(h0,h1,t)+1.0,mix(v0,v1,t)),.075,.075,.5,{e:.01});}for(const k of[.52,.96])pau(Mz,T(u0,h0+k,v0),T(u1,h1+k+(r()-.5)*.08,v1),.07,.065,.55,{n:4,e:.02});};
    guarda(-W+LA+.05,-.12,AL,W-.1,-.12,AL);guarda(W-.12,-W+.2,AL,W-.12,-.3,AL);guarda(W-LA,-1.6,1.3,W-LA,W-LA,3.3);guarda(W-LA,W-LA,3.3,-W+LA,W-LA,6.5);guarda(-W+LA,W-LA,6.5,-W+LA,.1,AL);
    /* o que o último vigia deixou: catre, banco à janela, monte de lenha */
    soalho(-2.9,-3.3,-1.0,-2.5,AL+.42);for(const[u,v]of[[-2.8,-3.2],[-1.1,-3.2],[-2.8,-2.6],[-1.1,-2.6]])pau(Mz,T(u,AL,v),T(u,AL+.45,v),.08,.08,.5,{});
    pau(Mz,T(-.7,AL+.42,-2.6),T(.7,AL+.42,-2.6),.30,.06,.7,{n:3,e:.01,lado:V(si,0,co)});for(const u of[-.55,.55])pau(Mz,T(u,AL,-2.6),T(u,AL+.4,-2.6),.09,.22,.5,{});};

  /* ================= O QUE HÁ PARA ACHAR ================= */
  const S_={acesa:false,visto:[]},bau=(Mz,Fe,m,ab)=>{const{pau}=V8.oficina,T=(x,y,z)=>V(x,y,z).applyMatrix4(m),w=.92,d=.52,h=.42,lz=V(0,0,1).transformDirection(m);for(const s of[-1,1])for(let i=0;i<3;i++)pau(Mz,T(-w/2,.08+i*.14,s*d/2),T(w/2,.08+i*.14,s*d/2),.045,.135,.6+i*.08,{n:3,e:.006,lado:lz});
      const lx=V(1,0,0).transformDirection(m);for(const s of[-1,1])for(let i=0;i<3;i++)pau(Mz,T(s*w/2,.08+i*.14,-d/2),T(s*w/2,.08+i*.14,d/2),.045,.135,.6,{n:2,e:.006,lado:lx});for(let i=0;i<6;i++){const a=-1.3+i*.52;pau(Mz,T(-w/2-.02,h+.02+Math.cos(a)*.17,Math.sin(a)*d*.53),T(w/2+.02,h+.02+Math.cos(a)*.17,Math.sin(a)*d*.53),.15,.03,.66+(i%2)*.12,{n:3,e:.004,lado:V(0,-Math.sin(a),Math.cos(a)).transformDirection(m)});}
      for(const x of[-.33,.33])for(const s of[-1,1])pau(Fe,T(x,.02,s*(d/2+.03)),T(x,h+.08,s*(d/2+.03)),.055,.014,.9,{n:1,lado:lx});};
  /* [id, x, z, altura do pé, giro, rótulo, segundos, o que sai, lume, frase, condição] */
  const T0=torre(2.55,-2.75),ACH=[
    ['vigia',T0[0],T0[1],Y0+AL,TR.ry+PI,'Abrir a arca do vigia',2.6,[['w:arco',1]],60,'Uma arca seca, no lugar mais alto. Quem vigiava daqui não esperava barco.',()=>P.g.position.y-L.Y>Y0+AL-1.2],
    ['fundo',9.6,-80.4,null,.8,'Forçar a arca afogada',3.2,null,110,'O ferro cedeu calado. A água ficou com o resto.',()=>V8.nado&&V8.nado.on&&V8.nado.d>5.2],
    ['ilhota',-59.2,-197.6,null,2.2,'Abrir a caixa do ermitão',2.2,null,45,'Lã, sal e um anzol de osso. Alguém passou o inverno olhando para a torre.',()=>true]];
  const acha=a=>{if(S_.visto.includes(a[0]))return;S_.visto.push(a[0]);const o=[];if(V8.achados&&V8.achados.saque&&!(a[7]&&a[7].every(([k])=>/^w:/.test(k)?WEAPONS[k.slice(2)]:V8.ITENS[k])))for(const s of V8.achados.saque({t:'bau',s:a[0]==='fundo'?.80:.55,q:hs(a[0].length,3,4),i:1}))o.push(s);else for(const s of a[7]||[])o.push(s);
    const nm=[];for(const[k,n]of o){V8.dar(k,n);const[c,b]=k.split(':');nm.push((c==='w'?WEAPONS[b].name:c==='a'?ARMORS[b].name:c==='p'?V8.PECAS[b][0]:V8.ITENS[k]?V8.ITENS[k][1]:b)+(n>1?' ×'+n:''));}if(a[0]==='vigia'){player.arrows=(player.arrows||0)+12;nm.push('flechas ×12');}player.souls+=a[8];soulEl.textContent=player.souls;flashPrompt(a[9]+' '+nm.join(', ')+(nm.length?'. ':'')+'+'+a[8]+' Lume.');saveGame();};

  /* ================= FOGUEIRA AZUL ================= */
  /* é fogueira azul como as das cidades (89zz9): nela se oferece Lume e se sobe de nível. Só entra na lista depois de acesa */
  let F=null;const alista=()=>{if(!F||!S_.acesa||BONFIRES.some(b=>b.espera))return;BONFIRES.push({x:F.x,z:F.z,name:'a fogueira azul',azul:true,espera:true});if(V8.fogoAzul)V8.fogoAzul.lista.push({x:F.x,z:F.z,em:E.nome});};
  const acende=()=>{if(S_.acesa||!F)return;S_.acesa=true;alista();F.sobe=1.6;V8.som('apaga',F.x,F.z,{v:.55,rate:.55,prio:2,legenda:'um fogo se acende sozinho'});setTimeout(()=>V8.som('galho',F.x,F.z,{v:.4,rate:.8}),500);saveGame();};
  const fogueira=()=>{const[fx,fy,fz]=L.fogo,[X,Z]=L.mapa(fx,fz),g=new THREE.Group();g.position.set(X,L.Y+fy,Z);scene.add(g);const li=new THREE.PointLight(0x4c8cff,0,19,1.5);li.position.y=.95;li.userData.sombra=true;g.add(li);g.add(V8.corpoFogueira(.82,733,{az:true,alt:V8.chaoFogueira(X,Z,L.Y+fy)}));
    F={id:'capelaEspera',x:X,z:Z,g,h:.95,piso:0,max:9,li,base:6,u:9,k:S_.acesa?1:0,azul:true};V8.fogueiras.push(F);V8.chama({x:X,y:L.Y+fy+.10,z:Z,h:1.15,tipo:2,fumo:.18,brasa:true,fo:F,corpo:4,azul:true});E.fogo=F;
    addInteract('vila',X,Z,2.8,'Sentar junto do fogo azul',()=>restAt(X,Z,'a fogueira azul'),{cond:()=>S_.acesa});alista();};
  {const _f=V8.forcaFogo;V8.forcaFogo=f=>f.azul?(S_.acesa?1:0):_f(f);const _p=V8.poeLenha;V8.poeLenha=f=>f.azul?(flashPrompt('Este fogo não pede lenha.'),false):_p(f);}
  {const _s=V8.saveExtra;V8.saveExtra=()=>({..._s(),espera:{acesa:S_.acesa,visto:S_.visto.slice()}});const _a=V8.applyExtra;V8.applyExtra=v=>{_a(v);const e=v&&v.espera||{};S_.acesa=!!e.acesa;S_.visto=Array.isArray(e.visto)?e.visto.filter(x=>typeof x==='string'):[];if(F)F.k=S_.acesa?1:0;alista();};}
  const[PX,PZ]=L.mapa(28,-73);{const q={id:'capelaEspera',name:E.nome,x:PX,z:PZ,r:24};PLACES.push(q);V8.lugarTipo[q.id]='fogo';if(V8.lugaresBussola)V8.lugaresBussola.push({id:q.id,x:q.x,z:q.z});}

  /* ================= OBRA ================= */
  let feita=false,obra=null;E.pronta=()=>feita;
  const monta=function*(){const r=V8.rnd(2712),bl=[];while(!L.matRuina)yield;while(V8.chaoU&&!V8.chaoU.ok)yield;
    /* tálus: blocos que a face largou, encostados no pé e na linha d'água */
    for(let i=0;i<46;i++){const a=PI*.42+r()*PI*1.42,d=15.5+r()*7,x=29+Math.cos(a)*d*1.05,z=-76+Math.sin(a)*d*.98,h=chao(x,z);if(h>4||h<-6.5||(t=>t&&t[0]<2.6)(E.acesso(x,z)))continue;const s=.55+r()*r()*1.25;bl.push({p:[x,h+s*.25,z],m:[s*(.9+r()*.7),s*(.45+r()*.35),s*(.7+r()*.5)],r:[(r()-.5)*.7,r()*3.1,(r()-.5)*.7]});}
    yield*paredao({sem:41,nome:'promontorio',x0:9,x1:72,z0:-109,z1:-55,y0:-9.5,y1:14.5,st:.36,ing:[.55,1.0],blocos:bl,fora:(x,z)=>x>69||hyp(x-26.24,z+79.64)<7||(q=>Math.abs(q[0])<5.6&&Math.abs(q[1])<5.6)(naTorre(x,z))});
    const bi=[];for(let i=0;i<16;i++){const a=r()*6.283,d=10+r()*4,x=-60+Math.cos(a)*d,z=-200+Math.sin(a)*d*.85,h=chao(x,z);if(h>1.5||(t=>t&&t[0]<2.6)(E.acesso(x,z)))continue;const s=.5+r()*1.0;bi.push({p:[x,h+s*.3,z],m:[s*1.3,s*.6,s],r:[(r()-.5)*.6,r()*3.1,(r()-.5)*.6]});}
    yield*paredao({sem:77,nome:'ilhota',x0:-82,x1:-39,z0:-220,z1:-182,y0:-7.5,y1:8.5,st:.36,ing:[.28,.62],blocos:bi});
    /* praia e margem: no lugar das pedras antigas, uma pedra inteira meio enterrada, com lascas em volta */
    const G_=[],M_=[];for(const[x,z,q]of L.rochas){if(hyp(x-29,z+76)<27)continue;const s=q*1.35,y=chao(x,z);G_.push({x,y:y+s*.18,z,s,ry:r()*6.28,rx:(r()-.5)*.25,rz:(r()-.5)*.25,h:.62+r()*.25});if(s>.6)corpoSolta(x,z,s*.92,y-1,y+s*.75);const n=2+(r()*3|0);for(let i=0;i<n;i++){const a=r()*6.28,d=s*(1.1+r()*1.1),X=x+Math.cos(a)*d,Z=z+Math.sin(a)*d,e=s*(.14+r()*.22);M_.push({x:X,y:chao(X,Z)+e*.2,z:Z,s:e,ry:r()*6.28,rx:r()-.5,rz:r()-.5});}}yield;
    /* pátio: pedra da parede no pé da parede, e lasca da rocha; nada no caminho */
    const Ls=[],livre=(x,z,m)=>{const[u,v]=naTorre(x,z);if(Math.abs(u)<4.9&&Math.abs(v)<4.9)return Math.abs(u)<3.3&&Math.abs(v)<3.3&&hyp(u,v)>2.3&&m<.4&&u<1.5;const t=E.acesso(x,z);return hyp(x-L.fogo[0],z-L.fogo[2])>2.6&&(!t||t[0]>1.3)&&!(L.trilha(x,z)&&L.trilha(x,z)[0]<1.8);};
    for(let k=0,n=0;k<900&&n<96;k++){const a=r()*6.28,d=2+r()*13,x=29+Math.cos(a)*d,z=-76+Math.sin(a)*d,y=chao(x,z),s=.12+r()*r()*.34;if(y<8.2||y>9.2||noise(x*.33+4,z*.33)<.47||!livre(x,z,s))continue;n++;if(n%4)Ls.push([pedra(s*(1.5+r()),s*(.55+r()*.3),s*(1+r()*.6),n,.03),M4(x,y+s*.16,z,(r()-.5)*.5,r()*6.28,(r()-.5)*.5),.7+r()*.4]);else M_.push({x,y:y+s*.1,z,s:s*.7,ry:r()*6.28,rx:r()-.5,rz:r()-.5});}
    espalha(G_,7,'margem');espalha(M_,2,'lascas');yield;
    /* escada da água: degraus gastos assentados no corte da rocha */
    {const T=E.escada,sg=[];let c=0;for(let i=0;i<T.length-1;i++){const l=hyp(T[i+1][0]-T[i][0],T[i+1][1]-T[i][1]);sg.push([c,l,i]);c+=l;}const em=u=>{const s=sg.find(q=>u<=q[0]+q[1])||sg[sg.length-1],t=(u-s[0])/s[1],a=T[s[2]],b=T[s[2]+1];return[mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t),Math.atan2(b[0]-a[0],b[1]-a[1])];};let g=null;
      for(let u=.2,i=0;u<c;u+=.40,i++){const[x,z,h,a]=em(u),q=em(Math.min(c,u+.8)),y=em(Math.max(0,u-.8)),gi=Math.atan2(q[0]-y[0],q[1]-y[1]);if(i%17===11)continue;/* um degrau que a água levou */const w=1.75+(r()-.5)*.35;Ls.push([pedra(w,.42,.50,300+i,.045),M4(x+Math.cos(gi)*(r()-.5)*.12,h-.15,z-Math.sin(gi)*(r()-.5)*.12,(r()-.5)*.04,gi,(r()-.5)*.05),.74+r()*.3]);}}
    /* o canto da torre que caiu está no fundo do lago, ao pé da face oeste */
    for(const[x,z,c,h,e,rx,ry,rz,s]of[[10.5,-74.5,5.2,4.4,1.3,-1.25,.5,.15,1],[7.2,-82.5,3.8,3.2,1.3,-1.0,2.2,-.2,2],[13.2,-89.5,3.4,2.6,1.2,-1.4,1.2,.1,3],[5.6,-71,2.6,2.2,1.15,-.6,3.4,.3,4]])pano(Ls,M4(x,chao(x,z)+.75,z,rx,ry,rz),c,h,e,s);
    for(let k=0;k<44;k++){const a=2.1+r()*2.1,d=17+r()*10,x=29+Math.cos(a)*d,z=-78+Math.sin(a)*d*.8,y=chao(x,z);if(y>-4)continue;const s=.18+r()*.42;Ls.push([pedra(s*(1.4+r()),s*.8,s*1.1,600+k,.04),M4(x,y+s*.2,z,r()-.5,r()*6.28,r()-.5),.6+r()*.4]);}
    const ru=bota(juntaG(Ls),L.matRuina);ru.name='espera-alvenaria';yield;
    /* madeira da torre, arcas e o abrigo da ilhota */
    const O=V8.oficina,Mz=[],Fe=[];obraTorre(Mz);for(const a of ACH){if(a[3]===null)a[3]=chao(a[1],a[2]);bau(Mz,Fe,M4(a[1],a[3],a[2],0,a[4],a[0]==='fundo'?.12:0));const[X,Z]=L.mapa(a[1],a[2]);addInteract('vila',X,Z,a[0]==='fundo'?2.6:2.0,a[5],()=>V8.faz(a[0]==='fundo'?'forçando a arca':'abrindo',a[6],()=>acha(a),'madeira'),{cond:()=>!S_.visto.includes(a[0])&&a[10]()});}
    {/* ilhota: três moirões, um couro que já não há e a cruz de pau virada para a torre */const T=(x,h,z)=>V(x,chao(x,z)+h,z),p=O.pau;p(Mz,T(-57.6,-.3,-199.4),T(-57.6,1.9,-199.4).add(V(-.5,0,-.3)),.11,.11,.5,{e:.03});p(Mz,T(-60.8,-.3,-196.2),T(-60.8,1.7,-196.2).add(V(.4,0,.3)),.11,.11,.45,{e:.03});p(Mz,T(-57.6,1.8,-199.4).add(V(-.5,0,-.3)),T(-60.8,1.6,-196.2).add(V(.4,0,.3)),.10,.09,.5,{n:4,e:.03});p(Mz,T(-56.6,-.4,-202.6),T(-56.6,1.75,-202.6),.13,.12,.42,{e:.02});p(Mz,T(-57.05,1.28,-202.9),T(-56.15,1.32,-202.3),.10,.09,.46,{e:.02});}
    for(const[l,m]of[[Mz,O.madF],[Fe,O.ferF]]){const q=V8.junta(l,m,'espera');if(q){q.parent&&q.parent.remove(q);q.castShadow=q.receiveShadow=true;q.userData.keep=true;raiz.add(q);}}
    madeira=true;fogueira();E.n=raiz.children.map(o=>[o.name,(o.geometry.index?o.geometry.index.count:o.geometry.attributes.position.count)/3*(o.count||1)|0]);feita=true;};
  const avanca=ms=>{if(feita||E.erro)return;obra=obra||monta();const t=performance.now();try{while(performance.now()-t<ms)if(obra.next().done)break;}catch(e){E.erro=e.message;console.error('Capela da Espera: '+e.stack);}};
  (V8.obras=V8.obras||[]).push({perto:(x,z)=>hyp(x-L.X,z-L.Z)<240,monta:()=>avanca(14),pronta:()=>feita||!!E.erro});
  const _t=V8.tickWorld;V8.tickWorld=function(dt){_t(dt);const p=player.pos,on=player.zone==='vila',d=hyp(p.x-PX,p.z-PZ);raiz.visible=on&&d<1500;if(!on)return;if(!feita){if(d<1100)avanca(6);return;}
    if(!S_.acesa&&!player.dead&&started&&hyp(p.x-F.x,p.z-F.z)<10&&P.g.position.y>L.Y+Y0-1.6)acende();};
}
