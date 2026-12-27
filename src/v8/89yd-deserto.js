/* ---------- V8.89yd — DESERTO DE AREIA E DESERTO ROCHOSO ----------
   Pedido de Felipe em 27/12/2026. O que nasce nas duas terras secas da ilha.
   1. Pedra: blocos arredondados pelo vento, fechados, partidos pelas mesmas fraturas. Juntos fazem espigão, domo, pilha e degrau.
      A malha, a sombra de fresta e a colisão saem da mesma lista de blocos.
   2. Planta: arbusto cinza, arbusto queimado, roseta de lâminas e espinheira. Nas baixas das dunas, onde há água por baixo, um bosque dourado.
   3. Quem planta é a mata (89y): A.areia e A.seco escolhem o que nasce em cada ponto; A.plantio põe as formações. */
{
  const A=V8.ambiente,cta={},nao=k=>{cta[k]=(cta[k]||0)+1;return false;},I=V8.ilha,{ss,mix,clamp,noise}=V8,hyp=Math.hypot,V=(x,y,z)=>new THREE.Vector3(x,y,z),D=V8.deserto={cta,postas:[]},rnd=V8.rnd;
  const w=V8.relevo.peso,ferro=A.ferro;

  /* ================= PEDRA ================= */
  const rocha=D.rocha=(()=>{const m=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.95,metalness:0,vertexColors:true});m.userData.v8a=true;m.onBeforeCompile=s=>{Object.assign(s.uniforms,{ar:V8.chaoU.ar,gn:V8.chaoU.gn,mqD:V8.chaoU.mq,nzS:{value:V8.noiseTex}});
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWq,vNq;').replace('#include <begin_vertex>',`#include <begin_vertex>
      {vec4 q=vec4(position,1.);vec3 k=normal;
      #ifdef USE_INSTANCING
      q=instanceMatrix*q;k=mat3(instanceMatrix)*k;
      #endif
      vWq=(modelMatrix*q).xyz;vNq=normalize(mat3(modelMatrix)*k);}`);
    s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
      varying vec3 vWq,vNq;uniform highp sampler2DArray ar;uniform sampler2D nzS,mqD;uniform vec3 gn[8];vec3 eN;
      vec3 eT(int k,vec2 u){vec3 c=texture(ar,vec3(u,float(k))).rgb;return min(c*c*gn[k],vec3(3.));}vec2 eB(int k,vec2 u){return texture(ar,vec3(u,float(k+8))).xy*2.-1.;}`)
     .replace('#include <color_fragment>',`{vec3 n=normalize(vNq),q=vWq;float d=length(vViewPosition),ao=vColor.r,n1=texture2D(nzS,q.xz*.011+q.y*.007).r,n2=texture2D(nzS,q.xz*.071+q.y*.053+.3).r,pt=1.-smoothstep(45.,120.,d),pr=1.-smoothstep(8.,24.,d),ds=smoothstep(.2,.7,texture(mqD,q.xz/17920.+.5).b);
      vec3 b=pow(abs(n),vec3(5.));b/=b.x+b.y+b.z;const float g=1./11.;
      vec3 e=eT(4,q.zy*g)*b.x+eT(4,q.xz*g)*b.y+eT(4,q.xy*g+.4)*b.z;vec2 rx=eB(4,q.zy*g),ry=eB(4,q.xz*g),rz=eB(4,q.xy*g+.4);
      if(pt>0.){const float f=.37;e*=mix(vec3(1.),(eT(4,q.zy*f)*b.x+eT(4,q.xz*f)*b.y+eT(4,q.xy*f)*b.z)*.5+.5,pt);rx+=eB(4,q.zy*f)*.7*pt;ry+=eB(4,q.xz*f)*.7*pt;rz+=eB(4,q.xy*f)*.7*pt;}
      if(pr>0.){const float f=1.31;e*=mix(vec3(1.),(eT(4,q.yz*f)*b.x+eT(4,q.zx*f)*b.y+eT(4,q.yx*f)*b.z)*.5+.5,pr);rx+=eB(4,q.yz*f).yx*.6*pr;ry+=eB(4,q.zx*f).yx*.6*pr;rz+=eB(4,q.yx*f).yx*.6*pr;}
      eN=vec3(0.,rx.y,rx.x)*b.x+vec3(ry.x,0.,ry.y)*b.y+vec3(rz.x,rz.y,0.)*b.z;
      float l=dot(e,vec3(.333));e=mix(vec3(l),e,.18)*(mix(1.,l,.62)/max(l,.05));
      /* granito pardo na terra rochosa, arenito claro na areia; a face virada para cima é lavada pelo sol */
      vec3 t=mix(mix(vec3(.196,.166,.132),vec3(.246,.204,.158),smoothstep(.35,.66,n1)),mix(vec3(.262,.214,.146),vec3(.318,.262,.178),smoothstep(.35,.66,n1)),ds);
      e*=t*(.82+.36*n2)*mix(.84,1.16,smoothstep(-.3,.75,n.y));
      /* a cama da pedra, quase deitada; e o verniz escuro que escorre na face em pé */
      float s=q.y*.9+(q.x*.10+q.z*.07)+n1*2.2;e*=mix(vec3(.86,.85,.85),vec3(1.08,1.05,1.),smoothstep(.34,.64,texture2D(nzS,vec2(s*.045,.37)).r));
      float ve=smoothstep(.52,.74,texture2D(nzS,vec2((q.x-q.z)*.060+n2*.10,q.y*.006+.2)).r*.75+n2*.25)*smoothstep(.62,.25,abs(n.y));e=mix(e,vec3(.104,.086,.070)*(.6+l*.5),ve*.52);
      /* areia parada em cima e no canto abrigado */
      float po=smoothstep(.72,.97,n.y+(n2-.5)*.5-(l-1.)*.2);e=mix(e,mix(vec3(.235,.196,.142),vec3(.350,.284,.182),ds)*(.85+.3*n2),po*mix(.45,.72,ds));
      e*=mix(.34,1.10,ao);diffuseColor.rgb*=e;}`)
     .replace('#include <normal_fragment_maps>','normal=normalize(normal+(viewMatrix*vec4(eN,0.)).xyz*.55);');};
    m.customProgramCacheKey=()=>'deserto-rocha';return m;})();

  /* esfera com índice, um jogo por detalhe */
  const ESF=[1,3,8].map(det=>{const g=new THREE.IcosahedronGeometry(1,det),p=g.attributes.position,K=new Map(),v=[],f=[];for(let i=0;i<p.count;i++){const a=p.getX(i),b=p.getY(i),c=p.getZ(i),k=a.toFixed(4)+b.toFixed(4)+c.toFixed(4);let n=K.get(k);if(n===undefined){n=v.length;K.set(k,n);const l=hyp(a,b,c);v.push([a/l,b/l,c/l]);}f.push(n);}return{v,f};});
  /* bloco: p centro, m meias medidas, r giro, e quina (2 é bola, 6 é caixa) */
  const fecha=B=>B.map(b=>{const R=new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(...(b.r||[0,0,0]),'YXZ'));return{e:3.4,...b,R,T:R.clone().transpose(),mn:Math.min(...b.m)};});
  const _u=V(0,0,0),fora=(b,x,y,z)=>{_u.set(x-b.p[0],y-b.p[1],z-b.p[2]).applyMatrix4(b.T);return(Math.pow(Math.pow(Math.abs(_u.x)/b.m[0],b.e)+Math.pow(Math.abs(_u.y)/b.m[1],b.e)+Math.pow(Math.abs(_u.z)/b.m[2],b.e),1/b.e)-1)*b.mn;};
  const malha=(B,q,sem)=>{const P=[],N=[],C=[],Ix=[],{v:VE,f:FA}=ESF[q],v=V(0,0,0);
    B.forEach((b,ib)=>{/* faces lascadas: cada bloco perdeu pedaço por planos retos, e é a quina disso que tira o ar de barro */const rp=rnd(sem*97+ib*13+1),PL=[];for(let i=0;i<9;i++){const a=rp()*6.283,y=(rp()*2-1)*.8,l=Math.sqrt(1-y*y);PL.push([Math.cos(a)*l,y,Math.sin(a)*l,.80+rp()*.30]);}
      const o=P.length/3,L=VE.map(([x,y,z])=>{let s_=Math.pow(Math.pow(Math.abs(x),b.e)+Math.pow(Math.abs(y),b.e)+Math.pow(Math.abs(z),b.e),16/b.e);for(const q of PL){const d=(x*q[0]+y*q[1]+z*q[2])/q[3];if(d>0)s_+=Math.pow(d,16);}const k=Math.pow(s_,-1/16);v.set(x*k*b.m[0],y*k*b.m[1],z*k*b.m[2]).applyMatrix4(b.R);const X=v.x+b.p[0]+sem*7,Y=v.y+b.p[1],Z=v.z+b.p[2]+ib*3,am=Math.min(1,b.mn/1.6);
        /* o vento come mais em umas camadas que em outras: a face em pé ondula na altura */
        const s=1+((noise(X*.42+Y*.30,Z*.42-Y*.21)-.5)*.40+(noise(X*1.25+Y*.9,Z*1.25+4)-.5)*.24+(noise(Y*1.9+3,ib+sem)-.5)*.34)*am/Math.max(1.2,b.mn);return[b.p[0]+v.x*s,b.p[1]+v.y*mix(1,s,.6),b.p[2]+v.z*s];});
      const n=L.map(()=>[0,0,0]);for(let i=0;i<FA.length;i+=3){const a=FA[i],c=FA[i+1],d=FA[i+2],p=L[a],r=L[c],t=L[d],X=r[0]-p[0],Y=r[1]-p[1],Z=r[2]-p[2],x=t[0]-p[0],y=t[1]-p[1],z=t[2]-p[2],nn=[Y*z-Z*y,Z*x-X*z,X*y-Y*x];for(const k of[a,c,d])for(let e=0;e<3;e++)n[k][e]+=nn[e];
        if(Math.max(p[1],r[1],t[1])<-3.4)continue;Ix.push(a+o,c+o,d+o);}
      L.forEach((p,i)=>{const l=hyp(...n[i])||1,a=n[i][0]/l,c=n[i][1]/l,d=n[i][2]/l;let oc=0;for(const[t,k]of[[.5,.36],[1.4,.36],[3.4,.28]]){let m=Math.max(.1,p[1]+c*t+.7)*1.1;for(let j=0;j<B.length;j++)if(j!==ib)m=Math.min(m,fora(B[j],p[0]+a*t,p[1]+c*t,p[2]+d*t)+t*.12);oc+=k*clamp(m/(t*.75),0,1);}const k=.18+.82*oc;P.push(...p);N.push(a,c,d);C.push(k,k,k);});});
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setIndex(Ix);return g;};

  /* planta alta balança pela ponta da folha, não pela altura no tronco */
  const durM=A.std({side:THREE.DoubleSide,roughness:.85});durM.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;');};durM.customProgramCacheKey=()=>'deserto-dura';
  /* ---- as formações: x é o rumo da fratura, em metros, chão em y=0 ---- */
  const FORMAS={
    /* espigões: lascas em pé, lado a lado, a mais alta fora do meio */
    espigao:sem=>{const r=rnd(sem),B=[],n=6+(r()*3|0),pico=1.4+r()*(n-3.2);let z=-n*1.35;for(let i=0;i<n;i++){const t=1.0+r()*.75,H=(11.5-Math.abs(i-pico)*2.3)*(.8+r()*.4)+1.5,l=2.2+r()*2.2,x=(r()-.5)*2.6,ti=(r()-.5)*.10;z+=t;
        if(H>7&&r()<.65){const c=H*(.50+r()*.2);B.push({p:[x,c/2-2.4,z],m:[l,c/2+2.4,t],r:[ti,(r()-.5)*.14,(r()-.5)*.07],e:4.2},{p:[x+(r()-.5)*.8,c+(H-c)/2-.05,z+(r()-.5)*.3],m:[l*(.74+r()*.16),(H-c)/2+.12,t*(.80+r()*.12)],r:[ti*1.6,(r()-.5)*.3,(r()-.5)*.10],e:3.4});}
        else B.push({p:[x,H/2-2.4,z],m:[l,H/2+2.4,t],r:[ti,(r()-.5)*.14,(r()-.5)*.07],e:3.8});z+=t*.92+r()*.35;}
      for(let i=0;i<5;i++){const a=r()*6.28,d=5+r()*4.5,s=.7+r()*1.1;B.push({p:[Math.cos(a)*d*.8,s*.35,Math.sin(a)*d*1.15],m:[s*1.3,s*.85,s],r:[r()*.4,r()*6,r()*.4],e:2.9});}return B;},
    /* domo: dorsos redondos rachados ao meio, blocos caídos em volta e um equilibrado em cima */
    domo:sem=>{const r=rnd(sem),B=[],H=5.4+r()*2.2;B.push({p:[-3.5,H*.30,0],m:[4.3,H*.72,5.2+r()],r:[0,.1,.05],e:2.9},{p:[4.1,H*.18,.7],m:[3.5,H*.62,4.6+r()],r:[.05,-.12,-.08],e:2.8},{p:[.6,H*.10,-6.0],m:[4.6,H*.45,2.7],r:[-.08,.2,0],e:2.8},{p:[-7.6,H*.02,3.6],m:[3,H*.36,3.4],r:[.1,.5,.08],e:2.7});
      B.push({p:[-3.0,H*1.02+1.0,-.5],m:[1.9,1.35,1.6],r:[.1,.7,.16],e:2.7});if(r()<.7)B.push({p:[4.3,H*.80+.6,1.2],m:[1.3,.95,1.5],r:[.1,.2,-.2],e:2.8});for(let i=0;i<8;i++){const a=r()*6.28,d=8+r()*4,s=.6+r()*r()*1.7;B.push({p:[Math.cos(a)*d,s*.4,Math.sin(a)*d*.95],m:[s*1.25,s*.9,s],r:[r()*.5,r()*6,r()*.5],e:2.7});}return B;},
    /* pilha: matacões em três andares, com vão escuro entre eles */
    pilha:sem=>{const r=rnd(sem),B=[],an=[[7,4.6,2.1,1.0],[4,2.4,1.75,3.6],[2,1.0,1.35,5.9]];for(const[n,d,s,y]of an)for(let i=0;i<n;i++){const a=i/n*6.283+r()*.5+y,q=s*(.82+r()*.4);B.push({p:[Math.cos(a)*d,y+(r()-.5)*.35,Math.sin(a)*d],m:[q*1.25,q*.95,q*1.05],r:[(r()-.5)*.5,r()*6,(r()-.5)*.5],e:2.7+r()*.7});}B.push({p:[0,.8,0],m:[3,2.6,3],e:2.6});for(let i=0;i<6;i++){const a=r()*6.28,d=7+r()*3.5,s=.5+r()*.9;B.push({p:[Math.cos(a)*d,s*.35,Math.sin(a)*d],m:[s*1.2,s*.85,s],r:[r()*.5,r()*6,r()*.5],e:2.8});}return B;},
    /* degraus: camadas deitadas que recuam morro acima, com a borda quebrada em lajes */
    degrau:sem=>{const r=rnd(sem),B=[];let y=-.5,z=5;const n=4+(r()*2|0);for(let k=0;k<n;k++){const h=.55+r()*.75;let x=-9+k*1.1+r()*2;while(x<9-k*1.0){const l=1.7+r()*2.6;const fu=(y+h*.5+3)/2;/* cada degrau desce maciço até dentro da terra: visto por trás não sobra laje no ar */B.push({p:[x+l,y+h*.5-fu,z-3.6-k*.9+(r()-.5)*1.3],m:[l*1.02,h*.74+fu,3.7+k*.9+r()*.9],r:[(r()-.5)*.05,(r()-.5)*.16,(r()-.5)*.05],e:5});x+=l*2+r()*.25;}y+=h*1.18;z-=1.5+r()*1.7;}
      for(let i=0;i<7;i++){const s=.45+r()*.9;B.push({p:[(r()-.5)*18,s*.2,5.6+r()*3.6],m:[s*1.5,s*.5,s],r:[(r()-.5)*.5,r()*6,(r()-.5)*.4],e:4.2});}return B;}};
  const LISTA=[['espigao',11],['espigao',29],['espigao',47],['domo',5],['domo',17],['pilha',7],['pilha',23],['degrau',3],['degrau',31]];
  D.formas=LISTA.map(([t,s],i)=>{const B=fecha(FORMAS[t](s)),id='fo'+i;A.cria(id+'p',[0,1],14,[malha(B,2,s),rocha,1]);A.cria(id+'m',[2,5],40,[malha(B,1,s),rocha,1]);A.cria(id+'l',[6,15],110,[malha(B,0,s),rocha,0]);
    /* corpo: discos ao longo do lado comprido de cada bloco que chega à altura de gente */
    const C=[];for(const b of B){const e=b.R.elements,top=b.p[1]+b.m[1]*.96;if(b.p[1]-b.m[1]>1.9||top<.45)continue;const lx=b.m[0]>=b.m[2],a=lx?b.m[0]:b.m[2],c=Math.min(b.m[0],b.m[2])*.93,ux=lx?e[0]:e[8],uz=lx?e[2]:e[10],n=Math.max(1,Math.ceil((a-c)/c)+(a>c*1.15?1:0));for(let k=0;k<n;k++){const t=n>1?(k/(n-1)*2-1)*(a-c):0;C.push([b.p[0]+ux*t,b.p[2]+uz*t,c,top]);}}
    return{id,t,C,R:Math.max(...B.map(b=>hyp(b.p[0],b.p[2])+Math.max(b.m[0],b.m[2])*.7))};});
  /* pedra solta da mesma pedreira */
  const SOL=[[1.25,.8,1,3.2],[1,.9,.92,2.7],[1.4,.55,.95,4.4],[.95,1.05,.8,3.6]];SOL.forEach(([a,b,c,e],i)=>{const B=fecha([{p:[0,0,0],m:[a,b,c],e,r:[.12*i,0,.1]}]),g=q=>{const o=malha(B,q,60+i*9),k=o.attributes.color,p=o.attributes.position;for(let n=0;n<k.count;n++){const v=clamp(.66+p.getY(n)*.42,.36,1);k.setXYZ(n,v,v,v);}return o;};A.cria('so'+i,[0,1],520,[g(1),rocha,1]);A.cria('so'+i+'l',[2,4],700,[g(0),rocha,0]);A.CORPO['so'+i]=[(a+c)*.46,b*.95];});
  const pedra=(poe,x,z,e,r)=>{const i=r()*4|0,y=groundH(x,z)-e*.34,g=r()*6.28,a=(r()-.5)*.5,b=(r()-.5)*.5,sy=e*(.75+r()*.45);poe('so'+i,x,y,z,e,sy,g,a,b,e>.55?.9*e:0);if(e>.45)poe('so'+i+'l',x,y,z,e,sy,g,a,b);};

  /* ================= PLANTA SECA ================= */
  const novo=()=>({p:[],n:[],u:[],c:[],i:[]}),faz=o=>{const g=new THREE.BufferGeometry();for(const[k,q,n]of[['p','position',3],['n','normal',3],['u','uv',2],['c','color',3]])g.setAttribute(q,new THREE.Float32BufferAttribute(o[k],n));g.setIndex(o.i);return g;};
  /* lâmina dobrada ao meio: base, meio e ponta */
  const lamina=(o,b,d,l,la,c0,c1,cai=0)=>{const s=V(-d.z,0,d.x);if(s.lengthSq()<1e-4)s.set(1,0,0);s.normalize();const m=b.clone().addScaledVector(d,l*.45),f=b.clone().addScaledVector(d,l);f.y-=cai*l;const k=o.p.length/3,n=s.clone().cross(d).normalize();if(n.y<0)n.negate();n.y+=.5;n.normalize();for(const[p,q,c]of[[b.clone().addScaledVector(s,-la*.6),0,c0],[b.clone().addScaledVector(s,la*.6),1,c0],[m.clone().addScaledVector(s,-la),0,c1],[m.clone().addScaledVector(s,la),1,c1],[f,.5,c1]]){o.p.push(p.x,p.y,p.z);o.n.push(n.x,n.y,n.z);o.u.push(q,.5);o.c.push(...c);}o.i.push(k,k+1,k+2,k+1,k+3,k+2,k+2,k+3,k+4);};
  const folha=(o,b,d,l,la,c)=>{const s=V(-d.z,.3,d.x).normalize(),k=o.p.length/3,n=s.clone().cross(d).normalize();if(n.y<0)n.negate();n.y+=.6;n.normalize();for(const p of[b.clone().addScaledVector(s,-la),b.clone().addScaledVector(s,la),b.clone().addScaledVector(d,l)]){o.p.push(p.x,p.y,p.z);o.n.push(n.x,n.y,n.z);o.u.push(.5,.5);o.c.push(...c);}o.i.push(k,k+1,k+2);};
  /* arbusto do vento: varas finas em cúpula, com folha miúda do meio para fora */
  const arbusto=(sem,n,fo,cV,cF,h=.62)=>{const r=rnd(sem),o=novo();for(let i=0;i<n;i++){const a=r()*6.283,inc=.18+Math.pow(r(),.7)*1.25,l=h*(.75+r()*.5)*(1.25-.35*Math.sin(inc)),d=V(Math.cos(a)*Math.cos(inc),Math.sin(inc),Math.sin(a)*Math.cos(inc)),b=V(Math.cos(a)*.05,-.04,Math.sin(a)*.05),v=.72+r()*.5;lamina(o,b,d,l,.007,cV.map(q=>q*.55),cV.map(q=>q*v));
      for(let k=0;k<fo;k++){const t=.42+.6*(k+r())/fo,p=b.clone().addScaledVector(d,l*t),e=V((r()-.5)*1.6+d.x,(r()-.2)*1.1+d.y*.5,(r()-.5)*1.6+d.z).normalize(),q=(.55+.6*clamp(p.y/h,0,1))*(.75+r()*.5);folha(o,p,e,.05+r()*.05,.012+r()*.009,cF.map(c=>c*q));}}return faz(o);};
  const SAL=[.205,.200,.142],FER=[.265,.158,.088],PAL=[.36,.285,.155],VAR=[.16,.125,.095];
  A.cria('arS',[0,1],420,[arbusto(5,36,17,VAR,SAL),A.dunaM,0]);A.cria('arSl',[2,4],700,[arbusto(5,12,7,VAR,SAL.map(c=>c*.9)),A.dunaM,0]);
  A.cria('arF',[0,1],320,[arbusto(9,40,13,VAR.map(c=>c*1.1),FER,.7),A.dunaM,0]);A.cria('arFl',[2,4],520,[arbusto(9,13,6,VAR,FER.map(c=>c*.9),.7),A.dunaM,0]);
  A.cria('arP',[0,1],320,[arbusto(13,44,4,PAL.map(c=>c*.8),PAL,.56),A.dunaM,0]);A.cria('arPl',[2,4],520,[arbusto(13,13,2,PAL.map(c=>c*.7),PAL.map(c=>c*.9),.56),A.dunaM,0]);
  const arb=(poe,q,x,z,e,r)=>{const y=groundH(x,z)-.03,g=r()*6.28,sy=e*(.8+r()*.35);poe(q,x,y,z,e,sy,g);poe(q+'l',x,y,z,e*1.05,sy,g);};
  /* roseta de lâminas duras: sozinha no chão, ou na ponta do galho da espinheira, com a saia de folha morta por baixo */
  const roseta=(o,b,ei,n,l,r,saia)=>{const X=(Math.abs(ei.y)>.9?V(1,0,0):V(0,1,0)).cross(ei).normalize(),Z=ei.clone().cross(X);for(let i=0;i<n;i++){const a=i*2.4,t=i/n,inc=mix(1.35,-.10,t),d=X.clone().multiplyScalar(Math.cos(a)*Math.cos(inc)).addScaledVector(Z,Math.sin(a)*Math.cos(inc)).addScaledVector(ei,Math.sin(inc)).normalize(),v=.8+r()*.4;lamina(o,b,d,l*(.8+r()*.35),l*(n<20?.085:.05),[.13*v,.135*v,.085*v],[.245*v,.245*v,.155*v]);}
    for(let i=0;i<saia;i++){const a=r()*6.28,d=X.clone().multiplyScalar(Math.cos(a)).addScaledVector(Z,Math.sin(a)).addScaledVector(ei,-1.1-r()).normalize(),v=.7+r()*.5;lamina(o,b.clone().addScaledVector(ei,-.05-r()*.25),d,l*(.6+r()*.4),l*.04,[.13*v,.10*v,.065*v],[.24*v,.185*v,.115*v]);}};
  const roS=(n,s)=>{const o=novo();roseta(o,V(0,.12,0),V(0,1,0),n,.78,rnd(s),0);return faz(o);};A.cria('ros',[0,1],260,[roS(46,3),durM,0]);A.cria('rosl',[2,3],320,[roS(15,3),durM,0]);
  const espinheira=(sem,h,nl,ns,la)=>{const r=rnd(sem),T=novo(),F=novo();const tubo=(a,b,R0,R1)=>{const d=b.clone().sub(a).normalize(),X=(Math.abs(d.y)>.9?V(1,0,0):V(0,1,0)).cross(d).normalize(),Z=d.clone().cross(X),k=T.p.length/3;for(let j=0;j<=1;j++)for(let i=0;i<=la;i++){const g=i/la*6.283,n=X.clone().multiplyScalar(Math.cos(g)).addScaledVector(Z,Math.sin(g)),R=(j?R1:R0)*(1+.14*Math.sin(g*3+sem)),p=(j?b:a).clone().addScaledVector(n,R);T.p.push(p.x,p.y,p.z);T.n.push(n.x,n.y,n.z);T.u.push(i/la*2,p.y*.8);const c=1.7+r()*.7;T.c.push(c*1.12,c,c*.84);}for(let i=0;i<la;i++)T.i.push(k+i,k+i+la+1,k+i+1,k+i+1,k+i+la+1,k+i+la+2);};
    const ramo=(p,d,l,R,nv)=>{let q=p.clone(),e=d.clone();for(let j=0;j<2;j++){const n=q.clone().addScaledVector(e,l/2);tubo(q,n,R*(1-j*.10),R*(.90-j*.08));q=n;e.x+=(r()-.5)*.35;e.z+=(r()-.5)*.35;e.y+=.12;e.normalize();}if(nv>=3||nv>1&&r()<.45){roseta(F,q,e,nl,.74,r,ns);return;}const k=nv?2:3,g=r()*6.28;for(let i=0;i<k;i++){const a=g+i/k*6.28+r()*.5,b=.62+r()*.35,o=e.clone().multiplyScalar(Math.cos(b)).add(V(Math.cos(a)*Math.sin(b),.12,Math.sin(a)*Math.sin(b))).normalize();ramo(q,o,l*(.52+r()*.22),R*.74,nv+1);}};
    ramo(V(0,-.4,0),V((r()-.5)*.16,1,(r()-.5)*.16).normalize(),h*.42,h*.040,0);return[faz(T),faz(F)];};
  [[7,4.6],[19,3.6]].forEach(([s,h],i)=>{const a=espinheira(s,h,24,14,7),b=espinheira(s,h,9,4,4);A.cria('esp'+i,[0,1],60,[a[0],A.casca,1],[a[1],durM,1]);A.cria('esp'+i+'l',[2,8],170,[b[0],A.casca,0],[b[1],durM,0]);});
  const tufo=(poe,x,z,r,n)=>{for(let t=0;t<n;t++){const X=x+(r()-.5)*3.6,Z=z+(r()-.5)*3.6,es=.6+r()*.6,g=r()*6.28,y=groundH(X,Z)-.05;poe(r()<.55?'duna0':'duna1',X,y,Z,es,es*(.7+r()*.4),g);if(r()<.42)poe('duna2',X,y,Z,es*1.5,es*.9,g);}};

  /* a árvore da baixa: copa larga de folha miúda, amarelo queimado de fim de verão */
  {const c=A.carv,o=c.ramoB.clone();o.userData.v8a=true;o.onBeforeCompile=c.ramoB.onBeforeCompile;o.customProgramCacheKey=c.ramoB.customProgramCacheKey;o.color.setRGB(1.62,1.02,.40);c.CARV.forEach((e,i)=>A.cria('ouro'+i,[0,7],60,[e.t,c.cascaM,1],[e.f,o,1]));}
  /* ================= O QUE NASCE EM CADA PONTO ================= */
  A.areia=(x,z,c,d,e,f,sl,y,poe,r)=>{const mo=noise(x*.022+13,z*.022+2)*.62+noise(x*.09,z*.09+6)*.38;
    if(c<.40&&mo>.52){arb(poe,e<.52?'arF':e<.80?'arP':'arS',x,z,1.0+d*d*1.3,r);if(f<.5)arb(poe,'arP',x+(d-.5)*4,z+(e-.5)*4,.6+f,r);}
    else if(c<.72&&mo>.47)tufo(poe,x,z,r,1+(mo>.51)*2);
    else if(c<.745)arb(poe,e<.6?'arS':'arF',x,z,.7+d*.8,r);
    else if(c<.752)poe('dry_branches_medium_01_a',x,y+.02,z,1.1+d,1.1+d,f*6.28);
    else if(c>.988)pedra(poe,x,z,.35+d*d*1.3,r);return true;};
  const seK=(x,z)=>w('seco',x,z)*(1-ferro(x,z));
  A.seco=(x,z,c,d,e,f,sl,y,poe,r)=>{if(sl>.9)return true;const mo=noise(x*.019+3,z*.019+22)*.6+noise(x*.08+5,z*.08)*.4,al=noise(x*.0075+40,z*.0075+8);
    if(c<.42&&mo>.50){arb(poe,e<.62?'arS':e<.86?'arP':'arF',x,z,.8+d*d*1.2,r);}
    else if(c<.70&&mo>.44)tufo(poe,x,z,r,1+(mo>.52));
    else if(c<.735)arb(poe,e<.7?'arS':'arP',x,z,.6+d*.7,r);
    else if(c<.765&&al>.44){const es=.8+d*.7,g=f*6.28;poe('ros',x,y-.05,z,es,es,g);poe('rosl',x,y-.05,z,es,es,g);}
    else if(c<.785&&al>.53&&sl<.5){const i=e<.55?0:1,es=.85+d*.6,g=f*6.28;poe('esp'+i,x,y,z,es,es,g,0,0,.30*es);poe('esp'+i+'l',x,y,z,es,es,g);}
    else if(c<.789)poe('dry_branches_medium_01_a',x,y+.02,z,1+d,1+d,f*6.28);
    else if(c>.945)pedra(poe,x,z,.25+d*d*d*1.9,r);return true;};

  /* ================= FORMAÇÕES E BOSQUE DOURADO ================= */
  const limpo=(x,z,m)=>{if(!A.livre(x,z)||V8.semCapim&&V8.semCapim(x,z))return nao('livre');/* I.livre fecha a terra nova para a mata antiga */if(I.trilha(x,z)[0]<m)return nao('trilha');if(I.cidade&&I.cidade(x,z))return nao('cidade');if(!A.semRuina(x,z,m))return nao('ruina');if(terrainAt('vila',x,z).water)return nao('agua');if(V8.destino('vila',x,z)[0]!=='A província')return nao('nome');if(I.costa(x,z)<70)return nao('costa');if(V8.europa&&V8.europa.em(x,z))return nao('europa');const o=I.rio(x,z);return o[0]>o[2]+m||nao('rio');};
  const jardim=D.jardim=(x,z)=>ss(.45,.60,noise(x*.0039+5,z*.0039+9)*.66+noise(x*.0125+2,z*.0125+3)*.34);
  const BO=new Map(),bosque=(a,b)=>{const k=a*4096+b;if(BO.has(k))return BO.get(k);const r=rnd((a+90)*911+(b+90)*3571+3);let G=null,m=1e9;if(r()<.62)for(let t=0;t<40;t++){const x=(a+.12+r()*.76)*480,z=(b+.12+r()*.76)*480;if(w('areia',x,z)<.6||!limpo(x,z,30))continue;let s=0,mi=1e9;const y=groundH(x,z);for(let i=0;i<8;i++){const d=groundH(x+Math.cos(i*.785)*32,z+Math.sin(i*.785)*32)-y;s+=d;mi=Math.min(mi,d);}if(mi<-2.5)continue;/* encosta não junta água */s=s*.4+mi*3;/* a baixa entre as dunas: o chão sobe em volta */const v=-s+y*.05;if(v<m&&y>2&&y<120){m=v;G={x,z,y,n:15+(r()*12|0),R:17+r()*12,s:r()*1e5|0};}}BO.set(k,G);return G;};D.bosque=bosque;
  A.plantio.push((x0,z0,T,q,poe,arv)=>{const cx=x0+T/2,cz=z0+T/2,se=seK(cx,cz),ar=w('areia',cx,cz);if(se<.3&&ar<.3)return;const r=rnd((x0/T+500)*1319+(z0/T+500)*2741+71),J=jardim(cx,cz),chance=se>ar?.06+.62*J:.03+.20*J;
    const m4=new THREE.Matrix4(),Q=new THREE.Quaternion(),E=new THREE.Euler(),cru=(id,x,y,z,sx,sy,ry,rx=0,rz=0,raio=0)=>{(q.k[id]||(q.k[id]=[])).push(m4.compose(V(x,y,z),Q.setFromEuler(E.set(rx,ry,rz,'YXZ')),V(sx,sy,sx)).toArray());if(raio){const c=A.CORPO[id];q.ob.push(c?{x,z,r:c[0]*sx,h:y+c[1]*sy}:{x,z,r:raio});}};
    nao('quadra');if(r()<chance)for(let t=0;t<5;t++){const F=D.formas[se>ar?r()*D.formas.length|0:[3,4,7,8,5][r()*5|0]],s=(.72+r()*r()*(F.t==='degrau'?.30:.85))*(se>ar?1:.72),x=x0+T*(.15+r()*.7),z=z0+T*(.15+r()*.7),R=F.R*s;let ry=(noise(x*.0011,z*.0011+6)-.5)*2.2+.6+(r()-.5)*.35;let lo=1e9,hi=-1e9,ok=limpo(x,z,R+7);if(F.t==='degrau'){/* camada só aflora na ladeira, virada para baixo */const gx=groundH(x+7,z)-groundH(x-7,z),gz=groundH(x,z+7)-groundH(x,z-7),d=hyp(gx,gz)/14;if(d<.07||d>.5)continue;ry=Math.atan2(-gx,-gz);}for(let i=0;i<8&&ok;i++){const a=i*.785,X=x+Math.cos(a)*R,Z=z+Math.sin(a)*R,h=groundH(X,Z);if(i%2===0&&!limpo(X,Z,5))ok=false;lo=Math.min(lo,h);hi=Math.max(hi,h);}if(!ok)continue;if(hi-lo>R*.75){nao('ladeira');continue;}nao('POSTA');D.postas.push([x|0,z|0,F.t,+R.toFixed(1)]);
        const y=mix(lo,groundH(x,z),.55)-.15,co=Math.cos(ry),si=Math.sin(ry);for(const n of['p','m','l'])cru(F.id+n,x,y,z,s,s,ry);for(const c of F.C)q.ob.push({x:x+(c[0]*co+c[1]*si)*s,z:z+(-c[0]*si+c[1]*co)*s,r:c[2]*s,h:y+c[3]*s});
        /* o que caiu dela: muito perto do pé, pouco e miúdo mais longe, sempre ladeira abaixo */
        const n=13+(r()*10|0);for(let i=0;i<n;i++){const a=r()*6.283,d=R*(.80+r()*r()*1.25),X=x+Math.cos(a)*d,Z=z+Math.sin(a)*d;if(limpo(X,Z,4)&&groundH(X,Z)<y+2.5)pedra(cru,X,Z,(.18+r()*r()*1.15)*s,r);}for(let i=0;i<6;i++){const a=r()*6.283,d=R*(.95+r()*.5),X=x+Math.cos(a)*d,Z=z+Math.sin(a)*d;if(limpo(X,Z,4))arb(cru,r()<.6?'arS':'arP',X,Z,.8+r()*.8,r);}break;}
    if(ar>.3){const a=Math.floor(cx/480),b=Math.floor(cz/480),G=bosque(a,b);if(G&&Math.abs(G.x-cx)<T+G.R&&Math.abs(G.z-cz)<T+G.R){const g=rnd(G.s);for(let i=0;i<G.n;i++){const k=g()*6.283,d=Math.sqrt(g())*G.R,x=G.x+Math.cos(k)*d*1.35,z=G.z+Math.sin(k)*d*.8,e=(.55+g()*.55)*(1.15-.4*d/G.R),f=g();if(x>=x0&&x<x0+T&&z>=z0&&z<z0+T&&limpo(x,z,8)){const v=f<.6?0:1,E_=e*.86;cru('ouro'+v,x,groundH(x,z)-.1,z,E_,E_*(1.0+f*.35),f*40,0,0,.5*E_);}}
        for(let i=0;i<70;i++){const k=g()*6.283,d=Math.sqrt(g())*G.R*1.25,x=G.x+Math.cos(k)*d*1.35,z=G.z+Math.sin(k)*d*.8,u=g();if(x<x0||x>=x0+T||z<z0||z>=z0+T||!limpo(x,z,5))continue;if(u<.62)tufo(cru,x,z,r,2);else arb(cru,u<.85?'arF':'arP',x,z,.8+u,r);}}}
  });
}
