/* ---------- JOIAS NO CORPO (prévia aprovada por Felipe em 02/01/2027) ----------
   Anel no anular, periapto no peito e diadema na testa, só em quem joga. A forma é a da prévia; a matéria é a do item.
   Tudo vira uma malha só, presa aos ossos do corpo: uma chamada de desenho a mais, e só com joia à mostra.
   Peça com modelo próprio nos itens raros (V8.raros) ou nas armaduras (V8.avulsas) fica com eles. */
joias:{
  const PE=V8.PECAS,E=V8.esq72;if(!PE||!E||!V8.encaixes)break joias;
  /* matéria: [cor, metal, aspereza] */
  const MT={ouro:[0x9a7436,1,.42],ferro:[0x6e6c68,1,.48],prata:[0x8f8b82,1,.38],estanho:[0x7c7a74,1,.52],latao:[0x8a6a3a,1,.50],osso:[0xb0a284,0,.60],crina:[0x3a2a1a,0,.90],couro:[0x2c1d12,0,.75],tira:[0x4a3222,0,.80],pedra:[0x3a1014,0,.22],cinza:[0x6a6660,0,.20],sal:[0xb8aea6,0,.40]};
  for(const k in MT){const c=new THREE.Color(MT[k][0]);MT[k]=[c.r,c.g,c.b,MT[k][1],MT[k][2]];}
  /* joia: [matéria, pedra] */
  const AN={aneis:['ouro','pedra'],anFerreiro:['ferro'],anMula:['ferro'],anGuarda:['prata'],anRemo:['osso'],anParteira:['prata'],anMendigo:['latao'],anCoveiro:['crina'],anVerdugo:['ferro','pedra'],anNoiva:['ouro']},
    PR={peCinza:['ferro','cinza'],peSal:['tira','sal'],peCulpa:['ferro'],sininho:['latao']},DI={diLuto:['estanho'],diRainha:['ouro','pedra'],diPeregrino:['tira']};
  const mix=(a,b,k)=>a+(b-a)*k,mat=new THREE.MeshStandardMaterial({color:0xffffff,vertexColors:true,metalness:1,roughness:1,side:THREE.DoubleSide});
  mat.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec2 aMR;varying vec2 vMR;').replace('#include <begin_vertex>','#include <begin_vertex>\nvMR=aMR;')
      /* a joia fica a milímetros da pele e caía na sombra do próprio corpo: a sombra é lida 2,5 cm para fora */.replace('#include <shadowmap_vertex>','#ifdef USE_SHADOWMAP\nworldPosition.xyz+=inverseTransformDirection(transformedNormal,viewMatrix)*.025;\n#endif\n#include <shadowmap_vertex>');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 vMR;').replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=vMR.y;').replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor=vMR.x;');};
  mat.customProgramCacheKey=()=>'joias';
  /* até onde vai a superfície na altura y e no rumo a, a partir do eixo (0,cz). Só olha os triângulos da faixa [y0,y1] */
  const medidor=(gs,y0,y1,cz)=>{const T=[];for(const g of gs){if(!g)continue;const p=g.attributes.position.array,ix=g.index&&g.index.array,n=ix?ix.length:p.length/3;
      for(let i=0;i<n;i+=3){const a=(ix?ix[i]:i)*3,b=(ix?ix[i+1]:i+1)*3,c=(ix?ix[i+2]:i+2)*3,ya=p[a+1],yb=p[b+1],yc=p[c+1];if(ya<y0&&yb<y0&&yc<y0||ya>y1&&yb>y1&&yc>y1)continue;T.push(p[a],ya,p[a+2]-cz,p[b],yb,p[b+2]-cz,p[c],yc,p[c+2]-cz);}}
    return(y,a)=>{const dx=Math.sin(a),dz=Math.cos(a);let R=0;for(let o=0;o<T.length;o+=9){const ya=T[o+1]-y,yb=T[o+4]-y,yc=T[o+7]-y;if(ya<0&&yb<0&&yc<0||ya>0&&yb>0&&yc>0)continue;
        /* o corte do triângulo na altura y é um segmento: acha onde ele cruza o rumo */let n=0,x0=0,z0=0;for(let e=0;e<3;e++){const i=o+e*3,j=o+(e+1)%3*3,u=T[i+1]-y,v=T[j+1]-y;if(u<0===v<0)continue;const t=u/(u-v),x=T[i]+(T[j]-T[i])*t,z=T[i+2]+(T[j+2]-T[i+2])*t;if(!n++){x0=x;z0=z;continue;}
          const s0=x0*dz-z0*dx,s1=x*dz-z*dx;if(s0*s1>0)break;const k=s0===s1?0:s0/(s0-s1),d=(x0+(x-x0)*k)*dx+(z0+(z-z0)*k)*dz;if(d>R&&d<.6)R=d;break;}}
      return R;};};
  const junta=L=>{let n=0;for(const q of L)n+=(q.g=q.g.index?q.g.toNonIndexed():q.g).attributes.position.count;const A=(k)=>new Float32Array(n*k),p=A(3),no=A(3),co=A(3),mr=A(2),sw=A(4),si=new Uint16Array(n*4);let o=0;
    for(const{g,m,w}of L){const P_=g.attributes.position,c=P_.count;p.set(P_.array,o*3);no.set(g.attributes.normal.array,o*3);for(let i=0;i<c;i++){const j=o+i;co.set([m[0],m[1],m[2]],j*3);mr.set([m[3],m[4]],j*2);(typeof w==='function'?w(P_.getY(i)):w).forEach((q,e)=>{si[j*4+e]=q[0];sw[j*4+e]=q[1];});}o+=c;g.dispose();}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('normal',new THREE.BufferAttribute(no,3));g.setAttribute('color',new THREE.BufferAttribute(co,3));g.setAttribute('aMR',new THREE.BufferAttribute(mr,2));g.setAttribute('skinIndex',new THREE.BufferAttribute(si,4));g.setAttribute('skinWeight',new THREE.BufferAttribute(sw,4));return g;};

  /* a argola veste a primeira falange do anular. O osso corre perto do dorso: o centro e a grossura saem da carne do dedo, medida nos vértices que ele leva */
  const anel=(L,sk,lado,id)=>{const N=E.IX,osso=n=>new THREE.Vector3().setFromMatrixPosition(new THREE.Matrix4().copy(sk.boneInverses[N[n]]).invert()),[mt,pd]=AN[id],b=N['dedo30'+lado],b1=N['dedo31'+lado],A=osso('dedo30'+lado),d=osso('dedo31'+lado).sub(A),cp=d.length(),w=[[b,1]];d.normalize();
    /* corta o dedo no lugar da argola e mede a seção: só triângulos que são deste dedo */const u=new THREE.Vector3(1,0,0).addScaledVector(d,-d.x).normalize(),v=new THREE.Vector3().crossVectors(d,u),G=P.body.geometry,p=G.attributes.position,si=G.attributes.skinIndex,sw=G.attributes.skinWeight,ix=G.index,B=[9,-9,9,-9],Q=[0,1,2].map(()=>new THREE.Vector3()),H=[0,0,0];
    const meu=i=>{let t=0;for(let e=0;e<4;e++){const k=si.getComponent(i,e);if(k===b||k===b1)t+=sw.getComponent(i,e);}return t>.5;};
    for(let t=0;t<ix.count;t+=3){let n=0;for(let e=0;e<3;e++){const i=ix.getX(t+e);if(!meu(i))break;Q[e].fromBufferAttribute(p,i).sub(A);H[e]=Q[e].dot(d)-cp*.5;n++;}if(n<3)continue;for(let e=0;e<3;e++){const f=(e+1)%3;if(H[e]<0===H[f]<0)continue;const k=H[e]/(H[e]-H[f]),x=mix(Q[e].dot(u),Q[f].dot(u),k),y=mix(Q[e].dot(v),Q[f].dot(v),k);B[0]=Math.min(B[0],x);B[1]=Math.max(B[1],x);B[2]=Math.min(B[2],y);B[3]=Math.max(B[3],y);}}
    const ok=B[1]-B[0]>.008&&B[3]-B[2]>.008,cx=ok?(B[0]+B[1])/2:0,cy=ok?(B[2]+B[3])/2:0,rx=ok?(B[1]-B[0])/2+.0010:.0112,ry=ok?(B[3]-B[2])/2+.0010:.0112,M=new THREE.Matrix4().makeBasis(u,v,d).setPosition(A.addScaledVector(d,cp*.5).addScaledVector(u,cx).addScaledVector(v,cy));
    const g=new THREE.TorusGeometry(1,.0021/Math.max(rx,ry),8,28);g.scale(rx,ry,Math.max(rx,ry)*1.5);g.applyMatrix4(M);L.push({g,m:MT[mt],w});V8.joias.medida=[rx,ry,cx,cy].map(x=>+(x*1000).toFixed(1));
    if(pd){const h=new THREE.SphereGeometry(.0048,12,8);h.scale(.6,1,1);h.translate(Math.sign(M.elements[12])*(rx+.0013),0,0);h.applyMatrix4(M);L.push({g:h,m:MT[pd],w});}};
  /* cordão de couro que pousa no pescoço e no peito, por cima do que se veste; a medalha pende na frente */
  const periapto=(L,id,yN)=>{const N=E.IX,[mt,pd]=PR[id],yF=yN-.135,yB=yN+.035,fora=medidor([P.body.geometry,P.chapa&&P.chapa.geometry],yF-.05,yB+.005,-.015),pts=[];
    for(let i=0;i<56;i++){const a=i/56*Math.PI*2,k=Math.pow((1+Math.cos(a))/2,4),y=yB+(yF-yB)*k;let r=0;for(const e of[-.05,0,.05])r=Math.max(r,fora(y,a+e));pts.push(new THREE.Vector3(Math.sin(a)*(r+.004),y,-.015+Math.cos(a)*(r+.004)));}
    L.push({g:new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts,true),160,.0024,6,true),m:MT.couro,w:y=>{const t=V8.ss(yN-.03,yN+.03,y)*.5;return[[N.torso,1-t],[N.neck,t]];}});
    /* a medalha pousa na parte mais saliente do peito atrás dela */const c=pts[0],w=[[N.torso,1]],y=c.y-.024,z=Math.max(c.z,-.015+Math.max(fora(y,0),fora(y-.018,0))+.002);
    const g=new THREE.CylinderGeometry(.021,.021,.005,28);g.rotateX(Math.PI/2);g.translate(c.x,y,z+.004);L.push({g,m:MT[mt],w});const h=new THREE.TorusGeometry(.0205,.0028,8,30);h.translate(c.x,y,z+.006);L.push({g:h,m:MT[mt],w});
    if(pd){const j=new THREE.SphereGeometry(.0078,14,10);j.scale(1,1,.55);j.translate(c.x,y,z+.007);L.push({g:j,m:MT[pd],w});}};
  /* aro fino que assenta na testa e sobre o cabelo */
  const diadema=(L,id,yH)=>{const[mt,pd]=DI[id],H=P.spec8.hum,M=72,yd=yH+H.olho[1]+.062,cz=H.m.headZ-.01,alt=a=>yd-.012*(1-Math.cos(a))/2,fora=medidor([(P.cabeca||P.body).geometry],yd-.03,yd+.02,cz),w=[[E.IX.head,1]];
    let R=[];for(let i=0;i<M;i++){const a=i/M*Math.PI*2;R.push(fora(alt(a),a));}R=R.map((_,i)=>{const q=[];for(let j=-4;j<=4;j++)q.push(R[(i+j+M)%M]);return q.sort((a,b)=>a-b)[5];});R=R.map((_,i)=>{let t=0;for(let j=-3;j<=3;j++)t+=R[(i+j+M)%M];return t/7;});
    const pos=[],id_=[];for(let i=0;i<M;i++){const a=i/M*Math.PI*2,y=alt(a),h=.0065+.006*Math.pow(Math.max(0,Math.cos(a)),10),n=(i+1)%M;for(const[dr,dy]of[[.001,-h],[.0045,-h],[.0045,h],[.001,h]])pos.push(Math.sin(a)*(R[i]+dr),y+dy,cz+Math.cos(a)*(R[i]+dr));for(let q=0;q<4;q++){const u=i*4+q,v=i*4+(q+1)%4,s=n*4+q,x=n*4+(q+1)%4;id_.push(u,s,v,v,s,x);}}
    let g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(id_);g=g.toNonIndexed();
    /* liso em volta, vivo na quina: a normal sai do rumo, não do triângulo */g.computeVertexNormals();{const p=g.attributes.position,n=g.attributes.normal;for(let i=0;i<p.count;i++){if(Math.abs(n.getY(i))>.7)continue;const x=p.getX(i),z=p.getZ(i)-cz,r=Math.hypot(x,z)||1,s=n.getX(i)*x+n.getZ(i)*z<0?-1:1;n.setXYZ(i,s*x/r,0,s*z/r);}}
    L.push({g,m:MT[mt],w});if(pd){const j=new THREE.SphereGeometry(.0065,14,10);j.scale(1,1.3,.6);j.translate(0,yd,cz+R[0]+.005);L.push({g:j,m:MT[pd],w});}};

  const raro=id=>!!(V8.raros&&(V8.raros.corpo&&V8.raros.corpo[id]||V8.raros.J&&V8.raros.J[id])),deOutro=id=>raro(id)||!!(V8.avulsas&&DI[id]);
  let malha=null,chave='';
  const veste=()=>{if(!P.body||!P.m8||!P.spec8||!P.spec8.hum)return;const eq=V8.eq||{},cob=s=>(V8.COB&&V8.COB[player.armor]||'').split(' ').includes(s),us=[];
    if(!eq.maos&&!cob('maos')){/* de luva, o anel está por baixo. Anel raro ocupa a direita primeiro: o comum vai para a outra mão */const A=['anel1','anel2'].map(s=>eq[s]),nr=A.filter(id=>id&&raro(id)).length;let k=nr;A.forEach((id,i)=>{if(!id||raro(id)||!AN[id])return;const m=nr?k++:i;if(m<2)us.push(['anel',id,'RL'[m]]);});}
    if(PR[eq.periapto]&&!deOutro(eq.periapto))us.push(['peri',eq.periapto]);
    const D=V8.ARMADURAS&&V8.ARMADURAS[player.armor];if(DI[eq.diadema]&&!deOutro(eq.diadema)&&!eq.cabeca&&!(D&&D.elmo))us.push(['dia',eq.diadema]);
    const c=us.join('|')+'#'+P.body.uuid+P.body.geometry.uuid+(P.cabeca?P.cabeca.geometry.uuid:'');if(c===chave)return;chave=c;
    if(malha){if(malha.parent)malha.parent.remove(malha);malha.geometry.dispose();malha=null;}V8.joias.malha=null;if(!us.length)return;
    const m=P.m8,yN=m.hips+m.waist+m.torso+m.neck,L=[];for(const[t,id,l]of us)t==='anel'?anel(L,P.body.skeleton,l,id):t==='peri'?periapto(L,id,yN):diadema(L,id,yN+m.head);
    malha=new THREE.SkinnedMesh(junta(L),mat);malha.name='joias';malha.userData.keep=malha.userData.corpo=true;malha.receiveShadow=true;malha.frustumCulled=false;P.g.add(malha);malha.bind(P.body.skeleton,new THREE.Matrix4());V8.joias.malha=malha;};
  V8.joias={veste,malha:null};
  let t=0;const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);if((t-=dt)<0){t=.5;try{veste();}catch(e){t=1e9;console.warn('joias no corpo',e);}}};
}
