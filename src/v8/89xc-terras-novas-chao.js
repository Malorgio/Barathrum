/* ---------- V8.89xc — AS TERRAS NOVAS: O CHÃO QUE SE MEXEU ----------
   Sete dos dez lugares da Europa pedidos em 02/01/2027 precisam de chão próprio: riacho, açude, aterro, cova. Entra por cima do relevo final
   e da Europa esquecida (89xb). Cada lugar responde só dentro do seu raio, em coordenadas dele (+z é a frente), com a altura medida do centro.
   Aqui moram a altura, a água e o que não nasce ali; a obra está em 89zzi2. Ficha: docs/TERRAS-NOVAS.md */
chao:if(V8.terrasNovas&&V8.ilha){
  const TN=V8.terrasNovas,I=V8.ilha,{mix,ss,clamp,noise}=V8,hyp=Math.hypot,g0=groundH,S=[],CE=64,GR=new Map(),max=Math.max,min=Math.min,abs=Math.abs;
  /* riacho: pontos [x, z, nível, meia largura]; responde distância ao eixo, nível e meia largura */
  const o_=[1e9,0,0],fio=(P,n=52)=>{const C=new THREE.CatmullRomCurve3(P.map(p=>new THREE.Vector3(p[0],0,p[1])),false,'centripetal'),N=[];for(let i=0;i<=n;i++){const u=i/n,k=u*(P.length-1),a=min(P.length-2,k|0),f=k-a,c=C.getPoint(u);N.push([c.x,c.z,mix(P[a][2],P[a+1][2],f),mix(P[a][3],P[a+1][3],f)]);}
    return{N,em:(x,z)=>{let m=1e18,y=0,w=0;for(let i=0;i<n;i++){const a=N[i],b=N[i+1],ux=b[0]-a[0],uz=b[1]-a[1],t=clamp(((x-a[0])*ux+(z-a[1])*uz)/(ux*ux+uz*uz),0,1),dx=a[0]+ux*t-x,dz=a[1]+uz*t-z,d=dx*dx+dz*dz;if(d<m){m=d;y=mix(a[2],b[2],t);w=mix(a[3],b[3],t);}}o_[0]=Math.sqrt(m);o_[1]=y;o_[2]=w;return o_;}};};
  const leito=(h,d,y,w,fu,X,Z)=>{if(d<w){const u=d/w;return y-fu*(1-u*u*u)+(noise(X*.7,Z*.7)-.5)*.12;}const e=d-w,ro=(noise(X*.11,Z*.11)-.5),up=y+.05+.10*min(e,2)+max(0,e-1-ro)*(.55+ro*.5),dn=y+.22-max(0,e-3)*.35;return h>up?up:h<dn?dn:h;};
  const poe=(k,R,f)=>{const q=TN.L.find(q=>q.id==='tn_'+k);if(!q)return;const h0=g0(q.x,q.z),p={q,R,h0,c:Math.cos(q.g),s:Math.sin(q.g),...f(h0,q)};S.push(p);q.chao=p;for(let i=Math.floor((q.x-R)/CE);i<=Math.floor((q.x+R)/CE);i++)for(let j=Math.floor((q.z-R)/CE);j<=Math.floor((q.z+R)/CE);j++){const c=i*4096+j;GR.has(c)?GR.get(c).push(p):GR.set(c,[p]);}};
  const em=(X,Z)=>{const l=GR.get(Math.floor(X/CE)*4096+Math.floor(Z/CE));if(l)for(const p of l){const a=X-p.q.x,b=Z-p.q.z;if(a*a+b*b<p.R*p.R)return p;}return null;};
  const lx=(p,X,Z)=>(X-p.q.x)*p.c-(Z-p.q.z)*p.s,lz=(p,X,Z)=>(X-p.q.x)*p.s+(Z-p.q.z)*p.c;
  /* f = altura nova; ag = nível da água ali, ou nada; nu = quanto do capim some; fios = riachos a desenhar; discos = poças [x, z, raio, nível] */
  /* a ponte: nasce num olho-d'água, passa debaixo das lajes e desce a praia até o mar */
  poe('ponte',112,h0=>{const F=fio([[-74,10,h0-.50,5.4],[-62,7,h0-.55,3.2],[-44,-5,h0-.62,2.3],[-24,-7,h0-.70,2.5],[-8,-1,h0-.78,3.3],[4,0,h0-.82,3.4],[20,5,h0-.90,2.5],[38,-3,h0-1.05,2.4],[58,-6,h0-1.3,2.7],[78,1,h0-1.9,3.2],[92,3,I.MAR+.02,4.4],[103,3,I.MAR-.1,6]]);
    return{f:(x,z,h,X,Z)=>{if(abs(z)>30)return h;const o=F.em(x,z);return o[0]>o[2]+14?h:leito(h,o[0],o[1],o[2],.56,X,Z);},ag:(x,z)=>{if(abs(z)>24)return;const o=F.em(x,z);if(o[0]<o[2]+.8)return o[1];},nu:(x,z)=>{if(abs(z)>26)return 0;const o=F.em(x,z);return ss(2.2,.3,o[0]-o[2]+(noise(x*.5,z*.5)-.5)*1.6);},fios:[F]};});
  /* a forja: o riacho desce a encosta, para no açude e cai na roda */
  poe('martelo',84,h0=>{const F=fio([[-78,-9,h0+2.1,1.8],[-60,-3,h0+1.5,1.9],[-42,-6,h0+1.1,2.0],[-27,-4,h0+.62,3.2],[-14,-1.8,h0+.42,4.2],[-9.6,-1.8,h0+.40,4.2],[-8.4,-1.8,h0-.88,2.7],[4,-1.8,h0-.95,2.5],[16,-3,h0-1.15,2.3],[32,-1,h0-2.2,2.1],[48,-5,h0-3.5,2.1],[64,-2,h0-5.1,2.2],[78,-4,h0-6.8,2.3]],78);
    return{f:(x,z,h,X,Z)=>{/* o pátio da forja é plano */h=mix(h,h0+(noise(X*.5,Z*.5)-.5)*.06,ss(21,12,hyp(x,(z-7)*1.15)));if(abs(z)>28)return h;const o=F.em(x,z);return o[0]>o[2]+14?h:leito(h,o[0],o[1],o[2],.5,X,Z);},ag:(x,z)=>{if(abs(z)>22)return;const o=F.em(x,z);if(o[0]<o[2]+.7)return o[1];},nu:(x,z)=>{const a=max(ss(9.5,6,hyp(x,(z-7.5)*.9))*.9,ss(-11,-9.5,x)*ss(1.5,0,x)*ss(4.5,3,abs(z+1.8)));if(abs(z)>24)return a;const o=F.em(x,z);return max(a,ss(2,.2,o[0]-o[2]));},fios:[F]};});
  /* o moinho de maré: atrás, a caldeira que a maré enche; na frente, o canal até o mar */
  poe('mare',66,h0=>{const M=I.MAR,nv=M+.92,u=(x,z)=>hyp(x/1.28,z+27)/15.5*(1+.16*(noise(x*.09+4,z*.09)-.5));
    return{f:(x,z,h,X,Z)=>{let r=h;/* dique e pátio */r=mix(r,M+2.9,ss(3,0,max(0,abs(z+4)-5.5))*ss(32,26,abs(x)));const q=z<-8.6?u(x,z):9;if(q<1.7)r=min(r,mix(M-.10,max(r,M+2.2),ss(.94,1.55,q)));
      /* por baixo da casa e até a praia */if(abs(x)<14&&z>-13){const w=5.1+max(0,z-4)*.16,e=abs(x)-w,fu=z<2?M-.10-ss(-3,2,z)*.75:M-.85;r=min(r,fu+max(0,e+.3)*(z<4?2.6:.75)+(noise(X*.6,Z*.6)-.5)*.10);}return r;},
      ag:(x,z)=>{if(z<-5&&(u(x,z)<1.35||abs(x)<5.4&&z>-15))return nv;if(z>=-5&&abs(x)<5.3+max(0,z-4)*.2&&z<34)return M+.02;},nu:(x,z)=>max(ss(1.5,1.25,u(x,z)),ss(8.5,6.5,abs(x))*ss(-14,-10,z),ss(3.4,1.6,abs(z+4))*ss(30,26,abs(x))*.7),
      fios:[fio([[0,-4.2,M+.02,5.2],[0,6,M+.02,5.4],[0,14,M+.02,6.8],[0,21,M-.03,7.6]],8)],discos:[[0,-27,1.28,20.5,nv],[0,-12,1,6.2,nv]]};});
  /* a nora: tabuleiro redondo de um metro e meio, com rampa na frente */
  poe('nora',26,h0=>({f:(x,z,h,X,Z)=>{const d=hyp(x,z);h=mix(h,h0,ss(19,10,d));let t=d<7.6?mix(h,h0+1.5,ss(7.1,6.35,d)):h;if(z>5&&z<14&&abs(x)<3.4)t=max(t,mix(h,h0+1.5*(1-ss(6.2,13,z)),ss(3,1.9,abs(x))));return t;},nu:(x,z)=>ss(8.4,6.6,hyp(x,z))})) ;
  poe('albergue',34,h0=>({f:(x,z,h,X,Z)=>mix(h,h0+(noise(X*.4,Z*.4)-.5)*.08,ss(1,.55,hyp(x/26,(z+5)/21))),nu:(x,z)=>max(ss(11,9,abs(x))*ss(6.5,4.5,abs(z+8.5)),ss(3.4,1.2,hyp(x*.7,z-1)))}));
  /* a capela do sal: a cova redonda, a galeria que desce até ela e o morro por cima */
  poe('capela',38,h0=>{const fu=h0-3.5,ga=z=>mix(fu,h0-.05,ss(4,21,z)*.25+.75*clamp((z-4.5)/16.5,0,1));return{ga,f:(x,z,h,X,Z)=>{const d=hyp(x,z+4);let t=mix(h,h0,ss(30,18,d))+2.75*ss(21,11.5,d+(noise(X*.13,Z*.13)-.5)*3)*(.92+.2*noise(X*.2+3,Z*.2));t=mix(t,fu,ss(11.3,10.3,d));if(z>1&&z<23)t=mix(t,min(t,ga(z)),ss(3.5,2.7,abs(x))*ss(23,21,z));return t;},nu:(x,z)=>max(ss(11.4,10.4,hyp(x,z+4)),ss(3.6,2.8,abs(x))*ss(25,22,z)*ss(0,2,z))};});
  /* o monte de morar: aterro de gente, com o olho de água doce no alto e a vala em volta */
  poe('monte',52,h0=>{const al=(x,z)=>hyp(x,z)*(1+.10*(noise(Math.atan2(z,x)*1.3+7,3)-.5)),nv=h0-.42;return{f:(x,z,h,X,Z)=>{const d=al(x,z);h=mix(h,h0+(noise(X*.16,Z*.16)-.5)*.3,ss(48,38,d));let t=h+4.3*ss(32,16.5,d);/* vala, cortada pelo caminho da frente */const v=ss(3.2,1.2,abs(d-36))*(z>0?ss(1.6,3.2,abs(x)):1);t=mix(t,h0-.95,v);const p=hyp(x-7.5,z+3.5);if(p<4.4)t=mix(t,h0+3.45,ss(3.6,2.2,p));return t;},
      ag:(x,z)=>{const d=al(x,z);if(abs(d-36)<3.4&&!(z>0&&abs(x)<2.2))return nv;if(hyp(x-7.5,z+3.5)<3.3)return h0+3.92;},nu:(x,z)=>max(ss(3.4,2.4,abs(al(x,z)-36)),ss(1.7,.8,abs(x))*ss(-1,2,z)*ss(46,40,z),ss(4,2,hyp(x,z-1)),ss(3.9,3.2,hyp(x-7.5,z+3.5))),discos:[[7.5,-3.5,1,3.5,h0+3.92]],aneis:[[36,3.5,nv,al]]};});
  TN.chao=S;
  groundH=(X,Z)=>{const h=g0(X,Z),p=em(X,Z);return p?p.f(lx(p,X,Z),lz(p,X,Z),h,X,Z):h;};
  const agua=TN.agua=(X,Z)=>{const p=em(X,Z);if(!p||!p.ag)return 0;const n=p.ag(lx(p,X,Z),lz(p,X,Z));return n===undefined?0:max(0,n-groundH(X,Z));};
  {const _t=terrainAt;terrainAt=function(zn,X,Z){if(zn==='vila'){const p=em(X,Z);if(p){const f=p.ag?agua(X,Z):0;if(pisoH(X,Z)-groundH(X,Z)>.08)return{name:'tábua',speed:1,stam:1,noise:1.1};if(f>.06&&!(I.noMar(X,Z)))return{name:'água rasa',speed:mix(.86,.58,ss(.1,.8,f)),stam:1.25,noise:1.1,wet:1,vadeia:true};if(p.ag&&f<=.06&&!I.noMar(X,Z)){const t=_t(zn,X,Z);return t&&t.water?{name:'terra',speed:1,stam:1,noise:1}:t;}}}return _t(zn,X,Z);};}
  {const l=I.livre,b=I.bosque,p=I.pele,c=I.cinza,nu=(X,Z)=>{const q=em(X,Z);return q&&q.nu?q.nu(lx(q,X,Z),lz(q,X,Z)):0;},sc=V8.semCapim;
   I.livre=(X,Z)=>!(nu(X,Z)>.05)&&l(X,Z);I.bosque=(X,Z)=>nu(X,Z)>.02?0:b(X,Z);I.pele=(R,X,Z)=>{const r=p(R,X,Z)||R,k=nu(X,Z);if(k>0)r.g*=1-k;return r;};V8.semCapim=(X,Z)=>nu(X,Z)>.55||!!(sc&&sc(X,Z));
   if(c)I.cinza=(X,Z)=>{const q=em(X,Z),a=c(X,Z);if(!q||!q.fios)return a;const k=nu(X,Z);return k>0?max(a,1.5*k):a;};}
  /* a malha grossa não cabe na cova nem no leito: perto dali ela afunda e quem aparece é a fina */
  {const c=I.chaoDe;if(c)I.chaoDe=(x,z,st,o)=>{const h=c(x,z,st,o);if(st<12)return h;const p=em(x,z);return p&&(p.fios||p.ga)?h-2.2:h;};}
  /* as folhas de água de um lugar, em coordenadas do mundo */
  TN.aguas=q=>{const p=q.chao,G=[];if(!p||!p.ag)return G;const W=(x,z)=>[q.x+x*p.c+z*p.s,q.z-x*p.s+z*p.c];
    for(const F of p.fios||[]){const g=new V8Geo(),N=F.N;for(let i=0;i<N.length;i++){const a=N[max(0,i-1)],b=N[min(N.length-1,i+1)],l=hyp(b[0]-a[0],b[1]-a[1])||1,dx=(b[0]-a[0])/l,dz=(b[1]-a[1])/l,w=N[i][3]+.9;for(let k=0;k<4;k++){const u=k/3*2-1,[X,Z]=W(N[i][0]-dz*w*u,N[i][1]+dx*w*u);g.v(X,N[i][2],Z,0,1,0,k/3,i*.5);}if(i){const b_=i*4;for(let k=0;k<3;k++)g.q(b_+k-4,b_+k-3,b_+k+1,b_+k);}}G.push(g.build(false));}
    for(const[x,z,e,R,y]of p.discos||[]){const g=new THREE.CircleGeometry(R,40).rotateX(-Math.PI/2);g.scale(e,1,1);g.rotateY(q.g);const[X,Z]=W(x,z);g.translate(X,y,Z);G.push(g);}
    for(const[R,w,y,al]of p.aneis||[]){const g=new V8Geo(),n=72;for(let i=0;i<=n;i++){const a=i/n*6.283185,k=R/al(Math.cos(a)*1e-3,Math.sin(a)*1e-3)*1e-3;for(const u of[-w,w]){const[X,Z]=W(Math.cos(a)*(R*k+u),Math.sin(a)*(R*k+u));g.v(X,y,Z,0,1,0,u>0?1:0,i*.5);}if(i)g.q(i*2-2,i*2-1,i*2+1,i*2);}G.push(g.build(false));}
    return G;};
}
