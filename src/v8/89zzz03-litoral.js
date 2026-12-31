/* ---------- V8.89zzz3 — O QUE O MAR DEVOLVE ----------
   Pedido de 28/12/2026: litoral pobre. A linha da maré ganha sargaço em cordão, tronco lavado, galho branco e pedra com alga.
   Quadras de 24 m em volta de quem anda; longe da costa nada existe. */
litoral:{
  const I=V8.ilha,B=V8.ossos;if(!I||!B||!V8.mar){console.warn('litoral sem costa');break litoral;}
  const {rnd,ss,mix,fbm,noise}=V8,V=(x,y,z)=>new THREE.Vector3(x,y,z),T=24,RL=3,raiz=new THREE.Group();raiz.name='litoral';raiz.userData.keep=true;scene.add(raiz);
  /* fita de alga: chata, ondulada, com a borda enrugada; molhada, brilha */
  const fita=(o,r,x,z,a,L,w,c)=>{const e0=o.p.length/3,N=9;let y=.012+r()*.02;for(let j=0;j<=N;j++){const u=j/N,W=w*(.35+1.1*Math.sin(Math.min(1,u*1.08+.06)*2.95));a+=(r()-.5)*.55;x+=Math.cos(a)*L/N;z+=Math.sin(a)*L/N;const h=y+.016*Math.abs(Math.sin(u*9+a*2))*(1-u*.4);for(const s of[-1,0,1]){const q=s?.012*Math.sin(u*31+s*2+x*9):.010;o.p.push(x-Math.sin(a)*W*s,h+q,z+Math.cos(a)*W*s);o.n.push(-Math.sin(a)*s*.35,1,Math.cos(a)*s*.35);const k=(.75+r()*.4)*(s?1:.72);o.c.push(c[0]*k,c[1]*k,c[2]*k);}
      if(j<N){const b=e0+j*3;for(const k of[0,1])o.i.push(b+k,b+k+1,b+k+3,b+k+1,b+k+4,b+k+3);}}};
  const malha=o=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(o.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(o.n,3));g.setAttribute('color',new THREE.Float32BufferAttribute(o.c,3));g.setIndex(o.i);return g;};
  const CA=[[.060,.044,.018],[.040,.038,.016],[.085,.056,.020],[.036,.046,.018]],alga=(sd,n,R)=>{const o={p:[],n:[],c:[],i:[]},r=rnd(sd);for(let i=0;i<n;i++){const a=r()*6.283,d=Math.sqrt(r())*R;fita(o,r,Math.cos(a)*d*1.7,Math.sin(a)*d*.6,r()*6.283,.35+r()*.65,.014+r()*.022,CA[r()*4|0]);}return malha(o);};
  const algaM=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.7,side:THREE.DoubleSide,envMapIntensity:.3});algaM.userData.v8a=true;
  /* tronco lavado: sem casca, torto, cinza de sal, com toco de galho e raiz numa ponta */
  /* o veio corre pelo comprido: a foto entra virada */const veio=woodD.map.clone();veio.center.set(.5,.5);veio.rotation=Math.PI/2;veio.wrapS=veio.wrapT=THREE.RepeatWrapping;veio.repeat.set(1,3);veio.needsUpdate=true;const lenhoM=new THREE.MeshStandardMaterial({color:0xe6dccb,map:veio,bumpMap:veio,bumpScale:1.4,roughness:.9,vertexColors:true,envMapIntensity:.5});lenhoM.userData.v8a=true;
  const tronco=(sd,L,R)=>{const r=rnd(sd),P=[],Q=[];for(let i=0;i<=5;i++)P.push(V((i/5-.5)*L,R*.55+(r()-.5)*R*.5,(r()-.5)*L*.12));const pinta=g=>B.cor(g,(x,y,z)=>(.62+.55*fbm(x*2+sd,y*9+z*9,3))*mix(.5,1,ss(-R*.5,R*.5,y))),id=new THREE.Matrix4();
    Q.push([pinta(B.tubo(P,u=>{const k=(1.12-u*.55)*(1+.13*Math.sin(u*17+sd))*(u<.02||u>.98?.55:1);return[R*k,R*k*.92];},22,12)),id,1]);
    for(let i=0;i<4;i++){const u=.25+r()*.6,q=P[Math.round(u*5)],a=(r()-.5)*2.4,l=R*(2+r()*4);Q.push([pinta(B.tubo([q.clone(),q.clone().add(V(l*.4,l*.5*Math.cos(a),l*.5*Math.sin(a))),q.clone().add(V(l*.9,l*.8*Math.cos(a),l*.9*Math.sin(a)))],v=>[R*.30*(1-v*.65),R*.28*(1-v*.65)],8,8)),id,.95]);}
    for(let i=0;i<6;i++){const a=i/6*6.283+r(),l=R*(1.6+r()*1.8),q=P[0];Q.push([pinta(B.tubo([q.clone().add(V(R*.5,0,0)),q.clone().add(V(-R*.5,Math.sin(a)*l*.5,Math.cos(a)*l*.5)),q.clone().add(V(-R*(.4+r()),Math.sin(a)*l,Math.cos(a)*l))],v=>[R*.34*(1-v*.7),R*.30*(1-v*.7)],8,7)),id,.85]);}
    const o=V8.junta(Q,lenhoM,'miudo',false);scene.remove(o);return o.geometry;};
  const E={},cria=(id,g,m,max,sombra)=>{const o=new THREE.InstancedMesh(g,m,max);o.count=0;o.frustumCulled=false;o.receiveShadow=true;o.castShadow=!!sombra;o.userData.keep=true;o.userData.tag='miudo';raiz.add(o);E[id]={o,max};};
  cria('a0',alga(11,16,.55),algaM,220);cria('a1',alga(29,26,.80),algaM,160);cria('a2',alga(47,7,.35),algaM,220);cria('t0',tronco(7,3.4,.17),lenhoM,14,1);cria('t1',tronco(23,2.0,.10),lenhoM,20,1);cria('t2',tronco(41,1.1,.05),lenhoM,40);
  const QU=new Map(),M=new THREE.Matrix4(),q1=new THREE.Quaternion(),q2=new THREE.Quaternion(),n=V(),Y=V(0,1,0),S=V(),P_=V();
  const gera=(a,b)=>{const L=[],r=rnd((a+900)*911+(b+900)*337+3),x0=a*T,z0=b*T,s0=I.costa(x0+T/2,z0+T/2);if(Math.abs(s0)>34||I.cidade&&I.cidade(x0+T/2,z0+T/2)||V8.morviel&&V8.morviel.semPedra(x0+T/2,z0+T/2))return L;
    const poe=(id,x,z,k,af)=>{const e=.5,h=groundH(x,z);n.set(groundH(x-e,z)-groundH(x+e,z),2*e,groundH(x,z-e)-groundH(x,z+e)).normalize();if(n.y<.86)return;q1.setFromUnitVectors(Y,n).multiply(q2.setFromAxisAngle(Y,r()*6.283));L.push([id,new THREE.Matrix4().compose(P_.set(x,h-af,z),q1,S.set(k,k,k))]);};
    for(let i=0;i<150;i++){const x=x0+r()*T,z=z0+r()*T,h=groundH(x,z)-I.MAR,li=noise(x*.06+7,z*.06);if(h<-.35||h>1.5)continue;
      /* o cordão fica onde a última maré parou: um palmo acima da água, falhado */const li0=.32+.30*li,d=Math.abs(h-li0);if(d<.16&&noise(x*.21,z*.21+4)>.34)poe(r()<.4?'a1':'a0',x,z,.8+r()*.6,.01);else if(r()<.20)poe('a2',x,z,.7+r()*.8,.01);}
    if(r()<.34)for(let k=0;k<12;k++){const x=x0+r()*T,z=z0+r()*T,h=groundH(x,z)-I.MAR;if(h<.35||h>2.2||I.trilha(x,z)[0]<4)continue;poe('t0',x,z,.8+r()*.5,.03);break;}
    for(let k=0,c=0;k<20&&c<3;k++){const x=x0+r()*T,z=z0+r()*T,h=groundH(x,z)-I.MAR;if(h<.25||h>2.0||I.trilha(x,z)[0]<3)continue;poe(r()<.4?'t1':'t2',x,z,.7+r()*.7,.02);c++;}
    return L;};
  let ax=1e9,az=1e9,suja=false;const refaz=()=>{const N={};for(const k in E)N[k]=0;for(const L of QU.values())for(const[id,m]of L){const e=E[id];if(N[id]<e.max)e.o.setMatrixAt(N[id]++,m);}for(const k in E){E[k].o.count=N[k];E[k].o.visible=N[k]>0;E[k].o.instanceMatrix.needsUpdate=true;}};
  const _t=V8.tickWorld;V8.tickWorld=function(dt){_t(dt);const p=player.pos,on=player.zone==='vila'&&Math.abs(I.costa(p.x,p.z))<130;raiz.visible=on;if(!on)return;const a=Math.floor(p.x/T),b=Math.floor(p.z/T);
    if(a!==ax||b!==az){ax=a;az=b;for(const k of[...QU.keys()]){const[u,v]=k.split(',').map(Number);if(Math.max(Math.abs(u-a),Math.abs(v-b))>RL+1){QU.delete(k);suja=true;}}}
    for(let d=0;d<=RL;d++)for(let j=-d;j<=d;j++)for(let i=-d;i<=d;i++){if(Math.max(Math.abs(i),Math.abs(j))!==d)continue;const k=(a+i)+','+(b+j);if(QU.has(k))continue;QU.set(k,gera(a+i,b+j));suja=true;return;}
    if(suja){suja=false;refaz();}};
  V8.litoral={E,QU};
}
