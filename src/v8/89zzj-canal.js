/* ---------- V8.89zzj — A OBRA DO CANAL DO SAL ----------
   Sobre o corte de 16zh: dois muros de cais com capeamento, frades de amarração, a ponte de um arco com passagem de sirga por
   baixo de cada cabeceira, e a comporta de maré do lado do mar, com a porta erguida. Mesma alvenaria fotografada das ruínas.
   O jogo só conhece x e z: quem entra na ponte pelas cabeceiras anda em cima; quem vem pela sirga ou pela água passa embaixo. */
if(V8.canalSal&&V8.ambiente&&V8.ambiente.Obra){
  const {mix,ss,clamp,noise,rnd}=V8,I=V8.ilha,A=V8.ambiente,K=V8.canalSal,{W,s0,s1,ALTO,ponto}=K,MAR=I.MAR,hyp=Math.hypot,V=(x,y,z)=>new THREE.Vector3(x,y,z);
  /* ---- a ponte: eixo de través no canal ---- */
  const HL=W+13,L=HL*2,H=2.0,q0=ponto(K.PONTE,-HL),q1=ponto(K.PONTE,HL),ax=q0[0],az=q0[1],tx=(q1[0]-ax)/L,tz=(q1[1]-az)/L,ry=Math.atan2(-tz,tx);
  const yA=groundH(ax,az)+.05,yB=groundH(q1[0],q1[1])+.05,CR=MAR+5.9,deck=s=>{const u=clamp(s/L,0,1),b=mix(yA,yB,u);return b+(Math.max(CR,(yA+yB)/2+.5)-(yA+yB)/2)*Math.sin(Math.PI*u);};
  const R=W+.15,YS=MAR+.9,F=deck(HL)-.78-YS,DS=W+2.45,RS=1.45,YP=ALTO+1.0,arco=d=>YS+F*Math.sqrt(Math.max(0,1-(d/R)**2)),sirga=d=>YP+RS*Math.sqrt(Math.max(0,1-(d/RS)**2)),temSirga=[-1,1].map(l=>deck(HL+l*DS)-YP-RS>.35);
  const sw=(x,z)=>{const a=x-ax,b=z-az;return[a*tx+b*tz,a*-tz+b*tx];};
  let baixo=false,ux=1e9,uz=1e9;const naP=(x,z)=>{if(Math.abs(x-ax-tx*HL)>30||Math.abs(z-az-tz*HL)>30)return null;const q=sw(x,z);return q[0]>=0&&q[0]<=L&&Math.abs(q[1])<H?q:null;};
  const olha=()=>{const p=player.pos,q=sw(p.x,p.z),salto=hyp(p.x-ux,p.z-uz)>9;ux=p.x;uz=p.z;if(salto){baixo=false;return;}if(q[0]<-4||q[0]>L+4||Math.abs(q[1])>14){baixo=false;return;}if(Math.abs(q[1])>=H-.3||q[0]<0||q[0]>L)baixo=deck(q[0])-groundH(p.x,p.z)>1.3&&Math.abs(q[1])>=H-.3;};
  const _ph=pisoH;pisoH=function(x,z){const h=_ph(x,z);if(baixo)return h;const q=naP(x,z);return q?Math.max(h,deck(q[0])+.02):h;};
  const _ta=terrainAt;terrainAt=function(zn,x,z){if(zn==='vila'&&!baixo&&naP(x,z))return{name:'ponte do sal',speed:1,stam:1,noise:1.3};return _ta(zn,x,z);};
  const _ny=V8.nadoY;if(_ny)V8.nadoY=(x,z,nv)=>!baixo&&naP(x,z)?null:_ny(x,z,nv);
  const _co=collide;collide=function(pos,r,zone='vila'){if(zone!=='vila'||Math.abs(pos.x-ax-tx*HL)>34||Math.abs(pos.z-az-tz*HL)>34)return _co(pos,r,zone);
    const q=sw(pos.x,pos.z);if(!baixo&&q[0]>=0&&q[0]<=L&&Math.abs(q[1])<H){const k=H-.45-r;q[1]=clamp(q[1],-k,k);pos.x=ax+q[0]*tx-q[1]*tz;pos.z=az+q[0]*tz+q[1]*tx;return;}
    _co(pos,r,zone);const v=sw(pos.x,pos.z);if(v[0]>-r&&v[0]<L+r&&Math.abs(v[1])<H+r&&deck(v[0])-groundH(pos.x,pos.z)>.9){const d=v[0]-HL,a=Math.abs(d);
      /* maciço: entre o arco grande e a passagem, e dela até a cabeceira */
      const vao=a<R-r?1:Math.abs(a-DS)<RS-r&&temSirga[d<0?0:1]?2:0;if(!vao){const sai=(H+r)*(v[1]<0?-1:1);let c=Math.abs(sai-v[1]);v._=0;const alvo=a<R?(R-r)*Math.sign(d)+HL:Math.abs(a-DS)<RS+.4&&temSirga[d<0?0:1]?HL+Math.sign(d)*(DS+clamp(a-DS,-(RS-r),RS-r)):null;
        if(alvo!==null&&Math.abs(alvo-v[0])<c)v[0]=alvo;else v[1]=sai;pos.x=ax+v[0]*tx-v[1]*tz;pos.z=az+v[0]*tz+v[1]*tx;}}};
  /* ---- pedra ---- */
  const SOL=[],mad=[],fer=[];const viga=(a,b,r0,r1,t,n=8)=>{const d=b.clone().sub(a),l=d.length();return[new THREE.CylinderGeometry(r1,r0,l,n,1),new THREE.Matrix4().compose(a.clone().add(b).multiplyScalar(.5),new THREE.Quaternion().setFromUnitVectors(V(0,1,0),d.normalize()),V(1,1,1)),t];};
  const malha=(o,B,nu,nv,f,vira)=>{const b=B.p.length/3;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const e=f(i/nu,j/nv),q=o.m(e[0],e[2]);B.p.push(q[0],e[1],q[1]);B.u.push(e[3],e[4]);const t=e[5]*(.86+.28*noise(e[0]*.6,e[2]*.9+e[1]));B.c.push(t,t*.99,t*.95);}for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const p=b+j*(nu+1)+i,q=p+nu+1;vira?B.i.push(p,q+1,p+1,p,q,q+1):B.i.push(p,p+1,q+1,p,q+1,q);}};
  function* faz(){const T=[];
    /* os cais, em trechos de 30 m */
    const COM=s1-14,NT=Math.ceil((s1-s0+8)/30);for(const l of[-1,1])for(let k=0;k<NT;k++){const a=s0-4+k*30,b=Math.min(s1+4,a+30);if(b-a<2)continue;const o=new A.Obra(0,0,0,611+k*7+l),y0=MAR-3.4,ab=s=>K.RAMPA.some(q=>q[1]===l&&Math.abs(s-q[0])<2.6);
      o.parede({L:b-a,f:t=>{const q=ponto(a+t,l*(W+.20));return[q[0],q[1],-q[3]*l,q[2]*l].map((v,i)=>i>1?-v:v);},esp:.95,y0,alt:t=>(ALTO-y0)*1-.16-(1-K.obra(a+t))*2.2,vao:t=>ab(a+t),mat:0,fundo:.4,colide:false});yield;
      const r=o.r;for(let s=a+.6;s<b;s+=1.26){if(ab(s)||K.obra(s)<.95||r()<.03)continue;const q=ponto(s,l*(W+.34));o.bloco(q[0],ALTO-.02+(r()-.5)*.05,q[1],1.22,.30,1.24,Math.atan2(-q[3],q[2]),(r()-.5)*.03,(r()-.5)*.03,.98,.07);}
      /* o caminho de sirga é lajeado: a malha do chão é larga demais para encostar no muro e deixava uma fresta de água */
      const LN=Math.max(2,Math.round((b-a)/1.5));malha(o,o.B[2],LN,5,(u,v)=>{const s=a+(b-a)*u,q=[.45,1.2,2.2,3.2,3.9,4.1][Math.round(v*5)],k=K.obra(s),m=ponto(s,l*(W+q));return[m[0],ab(s)?ALTO-2.4:ALTO+.045+(noise(m[0]*.9,m[1]*.9)-.5)*.05-(1-k)*2.2-(v>.95?.4:0),m[1],s*.42,q*.42,.80];},l<0);
      /* frade de carvalho a cada nove metros, com a corda que ficou */
      for(let s=a+5;s<b;s+=9.3){if(ab(s)||K.obra(s)<1||Math.abs(s-K.PONTE)<4)continue;const q=ponto(s,l*(W+1.0)),p=V(q[0],ALTO-.5,q[1]);mad.push(viga(p,V(q[0]+(r()-.5)*.12,ALTO+.78,q[1]+(r()-.5)*.12),.15,.13,.7,9));const g=new THREE.TorusGeometry(.17,.032,6,12);g.rotateX(Math.PI/2);for(let c=0;c<3;c++)mad.push([g,new THREE.Matrix4().makeTranslation(q[0],ALTO+.36+c*.06,q[1]),1.35]);SOL.push({x:q[0],z:q[1],r:.2});}
      T.push(o.fim());yield;}
    /* a ponte */
    {const o=new A.Obra(ax,az,ry,741),y0=MAR-3.6,buraco=(s,y)=>{const d=s-HL,Y=y0+y,a=Math.abs(d);return a<R&&Y<arco(d)||temSirga[d<0?0:1]&&Math.abs(a-DS)<RS&&Y>ALTO-.4&&Y<sirga(a-DS);};
      for(const l of[-1,1]){o.reta([0,l*(H-.28)],[L,l*(H-.28)],{esp:.56,y0,mat:0,fundo:.8,colide:false,alt:t=>deck(t)+.86-.22*noise(t*.5,l*4+9)-y0,vao:buraco});yield;}
      const B=o.B[0],E=2.6;malha(o,B,28,3,(u,v)=>{const d=-R*Math.cos(Math.PI*u),w=mix(-H,H,v);return[HL+d,arco(d)+.02,w,u*R*Math.PI/E,w/E,.55];},false);
      for(const l of[-1,1]){if(!temSirga[l<0?0:1])continue;malha(o,B,14,3,(u,v)=>{const d=-RS*Math.cos(Math.PI*u),w=mix(-H,H,v);return[HL+l*DS+d,sirga(d)+.02,w,u*RS*3.14/E,w/E,.55];},false);for(const k of[-1,1])malha(o,B,3,3,(u,v)=>{const w=mix(-H,H,u);return[HL+l*DS+k*RS,mix(ALTO-.5,YP+.1,v),w,w/E,v*1.4/E,.6];},k<0);
        for(const m of[-1,1])o.arco([0,m*(H-.2)],[L,m*(H-.2)],HL+l*DS,RS,YP,.5,.34);}
      for(const k of[-1,1])malha(o,B,3,5,(u,v)=>{const w=mix(-H,H,u);return[HL+k*R,mix(MAR-4,YS+.1,v),w,w/E,v*5/E,.6];},k<0);yield;
      malha(o,o.B[2],44,6,(u,v)=>{const s=L*u,w=mix(-H+.5,H-.5,v),su=Math.exp(-(((Math.abs(w)-.75)/.18)**2))*.04;return[s,deck(s)-su+(noise(s*1.1,w)-.5)*.05,w,s*.42,w*.42,.84-su*3];},true);
      const N=27;for(let k=0;k<N;k++){const q=Math.PI*(k+.5)/N,x=-Math.cos(q),y=Math.sin(q),nx=x/R,ny=y/F,nl=hyp(nx,ny),gx=nx/nl,gy=ny/nl,le=hyp(R*y,F*x)*Math.PI/N*1.03;for(const l of[-1,1])o.bloco(HL+R*x+gx*.30,YS+F*y+gy*.30,l*(H-.18),le,k===N>>1?.78:.62,.62,0,0,Math.atan2(gy,gx)-Math.PI/2,.98,.05);}
      for(let s=.6;s<L;s+=1.12)for(const l of[-1,1])if(o.r()>.06)o.bloco(s,deck(s)+.90-.22*noise(s*.5,l*4+9)-0,l*(H-.28),1.08,.17,.68,0,0,Math.atan(deck(s+.5)-deck(s-.5)),1.05,.07);
      T.push(o.fim());yield;}
    /* a comporta: dois pilares deixam sete metros de passagem; a porta fica erguida entre quatro esteios */
    {const c=ponto(COM,0),cr=Math.atan2(c[2],c[3]),o=new A.Obra(c[0],c[1],cr,811),y0=MAR-3.8,yt=MAR+3.1,G=3.6;/* aqui u corre de través e w ao longo da água */
      const pu=(u,y,w)=>{const q=o.m(u,w);return V(q[0],y,q[1]);};for(const l of[-1,1]){const a=l*G,b=l*(W+1.1),u0=Math.min(a,b),u1=Math.max(a,b),op={esp:.7,y0,mat:0,fundo:.5,colide:false,alt:()=>yt-y0};
        o.reta([u0,-1.5],[u1,-1.5],op);o.reta([u1,1.5],[u0,1.5],op);o.reta([a,-1.5],[a,1.5],op);o.reta([b,1.5],[b,-1.5],op);
        for(let u=u0+.4;u<u1+.3;u+=1.05)for(const w of[-1.35,-.45,.45,1.35])o.bloco(u,yt+.10,w,1.02,.26,.88,0,0,0,1,.06);
        for(let u=u0+.3;u<=u1;u+=.75)for(const w of[-1.1,0,1.1]){const q=o.m(u,w);SOL.push({x:q[0],z:q[1],r:.8});}
        for(const w of[-.42,.42])mad.push(viga(pu(l*(G+.35),yt-.3,w),pu(l*(G+.35),MAR+8.3,w),.17,.15,.62,8));mad.push(viga(pu(l*(G+2.5),yt+.1,0),pu(l*(G+.35),MAR+7.2,0),.12,.10,.55,7));yield;}
      for(const w of[-.42,.42])mad.push(viga(pu(-G-1,MAR+8.2,w),pu(G+1,MAR+8.25,w),.17,.16,.6,8));mad.push(viga(pu(-G-.7,MAR+7.5,.0),pu(G+.7,MAR+7.5,0),.21,.21,.75,10));
      /* a porta: pranchas de pé, três travessas, saia de alga */for(let k=0;k<17;k++){const u=-G+.2+k*(2*G-.4)/16;mad.push([new THREE.BoxGeometry(.43,2.9+noise(k*3.1,2)*.22,.10),new THREE.Matrix4().compose(pu(u,MAR+5.4,0),new THREE.Quaternion().setFromEuler(new THREE.Euler(0,cr,0)),V(1,1,1)),.42+.3*noise(k*2.7,8)]);}
      for(const y of[4.4,5.5,6.6])mad.push([new THREE.BoxGeometry(2*G-.1,.24,.13),new THREE.Matrix4().compose(pu(0,MAR+y,.11),new THREE.Quaternion().setFromEuler(new THREE.Euler(0,cr,0)),V(1,1,1)),.55]);
      for(const u of[-2.2,2.2]){for(let y=6.8;y<7.4;y+=.11){const g=new THREE.TorusGeometry(.05,.015,5,8);fer.push([g,new THREE.Matrix4().compose(pu(u,MAR+y,0),new THREE.Quaternion().setFromEuler(new THREE.Euler(0,cr+(Math.round(y*9)%2)*1.57,0)),V(.8,1.3,1)),1]);}}
      T.push(o.fim());yield;}
    const madM=new THREE.MeshStandardMaterial({color:0xe2d2ba,roughness:.93,vertexColors:true,map:V8.TX&&V8.TX.barkD||null});madM.userData.v8a=true;const G=new THREE.Group();for(const g of T)G.add(g);const a=V8.junta(mad,madM,'canal');scene.remove(a);G.add(a);if(fer.length){const b=V8.junta(fer,V8.ferroM||madM,'canal');scene.remove(b);G.add(b);}
    return G;}
  /* ---- a água: a mesma folha do lago, com a mesma maré ---- */
  const P=[],U=[],X=[],NN=[],n=K.n;for(let i=0;i<=n;i++){const s=i*K.LEN/n;for(const d of[-W-.6,0,W+.6]){const q=ponto(s,d);P.push(q[0]-ponto(0)[0],0,q[1]-ponto(0)[1]);NN.push(0,1,0);U.push(q[0]*.1,q[1]*.1);}if(i<n)for(const k of[0,1]){const a=i*3+k;X.push(a,a+1,a+4,a,a+4,a+3);}}
  {const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(NN,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));const v=(k,c)=>P[X[k]*3+c],cr=(v(1,2)-v(0,2))*(v(2,0)-v(0,0))-(v(1,0)-v(0,0))*(v(2,2)-v(0,2));if(cr<0)for(let i=0;i<X.length;i+=3){const t=X[i+1];X[i+1]=X[i+2];X[i+2]=t;}g.setIndex(X);g.computeBoundingSphere();
    const m=K.agua=V8.canalAgua=new THREE.Mesh(g,V8.lagoSul?V8.lagoSul.material:V8.rockM);m.position.set(ponto(0)[0],MAR-.03,ponto(0)[1]);m.receiveShadow=true;m.userData.keep=true;m.userData.tag='agua';scene.add(m);}
  let G=null,ger=null;const cx=ponto(K.LEN/2)[0],cz=ponto(K.LEN/2)[1];
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);const on=player.zone==='vila',d=on?hyp(player.pos.x-cx,player.pos.z-cz):1e9;K.agua.visible=d<1800;if(d<400)olha();if(V8.lagoSul){K.agua.material=V8.lagoSul.material;K.agua.position.y=V8.lagoSul.position.y-.03;}
    if(!G&&!ger&&d<900)ger=faz();if(ger){const t=performance.now();let r;do r=ger.next();while(!r.done&&performance.now()-t<(V8.montaChao?8:2.5));if(r.done){G=K.obraG=r.value;scene.add(G);ger=null;if(V8.solidosOrla)V8.solidosOrla.set('canal',{x0:cx-220,x1:cx+220,z0:cz-260,z1:cz+260,l:SOL});}}if(G)G.visible=d<1500;};
  K.deck=deck;K.ponte={ax,az,tx,tz,L};K.pronto=()=>!!G;
  const LG=[{id:'canalSal',name:'o Canal do Sal',x:cx,z:cz,r:60}];PLACES.push(...LG);V8.lugarTipo.canalSal='torre';if(V8.lugaresBussola)V8.lugaresBussola.push({id:'canalSal',x:cx,z:cz});
}
