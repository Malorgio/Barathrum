/* ---------- V8.89z — AMBIENTE DA ILHA 3: AS RUÍNAS ----------
   Seis lugares nas terras novas. Alvenaria fotografada (Poly Haven, CC0) sobre parede modelada pedra a pedra:
   a parede é uma grade de blocos; onde o bloco caiu, a face de dentro aparece. Arco, cunhal e entulho são cantaria solta. */
{
  const {mix,ss,clamp,noise,fbm,rnd}=V8,I=V8.ilha,A=V8.ambiente,hyp=Math.hypot,cos=Math.cos,sin=Math.sin;
  const muroM=['old_stone_wall','castle_wall_slates'].map((n,i)=>A.std({map:A.tex(n+'-c',1,1),normalMap:A.tex(n+'-n',0,1),normalScale:new THREE.Vector2(1.4,1.4),color:i?0xc6c6c0:0xc4d6e4})),pedM=A.std({map:A.tex('chao4-c',1,1),normalMap:A.tex('chao4-n',0,1),color:0xa8c4dc});pedM.color.multiplyScalar(1.55);
  const h3=(a,b,c)=>{const s=Math.sin(a*127.1+b*311.7+c*74.7)*43758.5453;return s-Math.floor(s);};
  class Obra{constructor(x,z,ry,sd){this.x=x;this.z=z;this.c=cos(ry);this.s=sin(ry);this.ry=ry;this.r=rnd(sd);this.sd=sd;this.B=[0,1,2].map(()=>({p:[],u:[],c:[],i:[]}));this.ob=[];}
    /* do lugar da obra para o mundo */
    m(u,w){return[this.x+u*this.c+w*this.s,this.z-u*this.s+w*this.c];}
    g(u,w){const q=this.m(u,w);return groundH(q[0],q[1]);}
    /* parede: f(t) dá o ponto do eixo e a normal; alt(t) o topo sobre y0; vao(t,y) onde é buraco */
    parede({L,f,esp,y0,alt,vao,p=.42,mat=0,fundo=1.2,colide=true}){const n=Math.max(1,Math.round(L/p)),dl=L/n,B=this.B[mat],E=[];let mn=1e9;for(let i=0;i<=n;i++){const e=f(i*dl);E.push(e);mn=Math.min(mn,this.g(e[0],e[1]));}
      const j0=Math.floor((mn-fundo-y0)/p),tp=[],ch=[];let j1=0;for(let i=0;i<n;i++){const t=(i+.5)*dl,e=f(t),a=alt(t);tp.push(a+(h3(i,this.sd,3)-.5)*p*.8);ch.push(this.g(e[0],e[1])-y0);j1=Math.max(j1,Math.ceil((a+p)/p));}
      const so=(i,j)=>{if(i<0||i>=n)return false;const y=(j+.5)*p,t=(i+.5)*dl;return y<tp[i]+p*.5&&y>ch[i]-fundo-p&&!(vao&&vao(t,y));};
      const NJ=j1-j0+2,V_=[new Map(),new Map()],pt=(i,j,l)=>{const e=E[clamp(i,0,n)],k=(l?1:-1)*esp*.5+(h3(i,j,l+this.sd)-.5)*.085,a=(h3(j,i,l+9)-.5)*.10,tc=(tp[clamp(i-1,0,n-1)]+tp[clamp(i,0,n-1)])*.5+(h3(i,l,this.sd+7)-.5)*.16,y=Math.min(j*p+(h3(i,j,l+5)-.5)*.09,Math.max(tc,(j-1)*p+.05)),tx=-e[3],tz=e[2],q=this.m(e[0]+e[2]*k+tx*a,e[1]+e[3]*k+tz*a);return[q[0],y0+y,q[1]];};
      const cor=(i,j)=>{const y=j*p-(ch[clamp(i,0,n-1)]),a=.74+.42*noise(i*p*.35+this.sd,j*p*.35),um=ss(1.3,-.1,y),t=ss(1.6,0,tp[clamp(i,0,n-1)]-j*p)*.5,m=Math.max(um*.75,t)*ss(.35,.65,noise(i*p*.6+3,j*p*.6+this.sd));return[a*mix(1,.62,um)*mix(1,.80,m),a*mix(1,.62,um)*mix(1,.98,m),a*mix(1,.62,um)*mix(1,.62,m)];};
      const ve=(i,j,l)=>{const k=i*4096+(j-j0),M=V_[l];let v=M.get(k);if(v===undefined){v=B.p.length/3;M.set(k,v);B.p.push(...pt(i,j,l));B.u.push(i*dl/2.6*(l?1:-1),j*p/2.6);B.c.push(...cor(i,j));}return v;};
      const solta=(P,U,som,nor)=>{const b=B.p.length/3;P.forEach((q,k)=>{B.p.push(...q);B.u.push(...U[k]);B.c.push(som,som,som*.95);});B.i.push(b,b+1,b+2,b,b+2,b+3);};
      for(let j=j0;j<j0+NJ;j++)for(let i=0;i<n;i++){if(!so(i,j))continue;
        {const a=ve(i,j,1),b=ve(i+1,j,1),c=ve(i+1,j+1,1),d=ve(i,j+1,1);B.i.push(a,b,c,a,c,d);}{const a=ve(i,j,0),b=ve(i+1,j,0),c=ve(i+1,j+1,0),d=ve(i,j+1,0);B.i.push(a,c,b,a,d,c);}
        const u0=i*dl/2.6,v0=j*p/2.6,ue=esp/2.6,up=p/2.6,ul=dl/2.6;
        if(!so(i,j+1))solta([pt(i,j+1,1),pt(i+1,j+1,1),pt(i+1,j+1,0),pt(i,j+1,0)],[[u0,v0],[u0+ul,v0],[u0+ul,v0+ue],[u0,v0+ue]],.92);
        if(!so(i,j-1)&&j>j0+1)solta([pt(i,j,0),pt(i+1,j,0),pt(i+1,j,1),pt(i,j,1)],[[u0,v0],[u0+ul,v0],[u0+ul,v0+ue],[u0,v0+ue]],.45);
        if(!so(i-1,j))solta([pt(i,j,0),pt(i,j,1),pt(i,j+1,1),pt(i,j+1,0)],[[v0,v0],[v0+ue,v0],[v0+ue,v0+up],[v0,v0+up]],.72);
        if(!so(i+1,j))solta([pt(i+1,j,1),pt(i+1,j,0),pt(i+1,j+1,0),pt(i+1,j+1,1)],[[v0,v0],[v0+ue,v0],[v0+ue,v0+up],[v0,v0+up]],.72);}
      /* junto de porta o corpo da parede afina, para o vão ficar livre */const nb=Math.ceil(.9/dl),beira=(i,j)=>{for(let k=1;k<=nb;k++)if(i-k>=0&&!so(i-k,j)||i+k<n&&!so(i+k,j))return true;return false;};
      if(colide)for(let t=.2;t<L;t+=Math.min(.7,esp)){const i=Math.min(n-1,t/dl|0),e=f(t),y=ch[i]+.8;if(so(i,Math.floor(y/p))&&tp[i]>ch[i]+.45){const q=this.m(e[0],e[1]);this.ob.push({x:q[0],z:q[1],r:beira(i,Math.floor(y/p))?.26:esp*.5+.1});}}}
    reta(a,b,o){const L=hyp(b[0]-a[0],b[1]-a[1]),tx=(b[0]-a[0])/L,tz=(b[1]-a[1])/L;this.parede({...o,L,f:t=>[a[0]+tx*t,a[1]+tz*t,-tz,tx]});return L;}
    roda(cx,cz,R,a0,a1,o){this.parede({...o,L:R*(a1-a0),f:t=>{const a=a0+t/R;return[cx+cos(a)*R,cz+sin(a)*R,-cos(a),-sin(a)];}});}
    /* bloco de cantaria: centro em (u,y,w), medidas, giros; quinas roídas */
    bloco(u,y,w,l,h,e,ry=0,rx=0,rz=0,ton=1,roi=.10){const q=this.m(u,w),B=this.B[2],M=new THREE.Matrix4().compose(new THREE.Vector3(q[0],y,q[1]),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,this.ry+ry,rz,'YXZ')),new THREE.Vector3(1,1,1)),C=[],r=this.r,v=new THREE.Vector3(),n=2,g=Math.min(l,h,e)*roi;
      const F=[[0,1,2,1],[0,1,2,-1],[1,2,0,1],[1,2,0,-1],[2,0,1,1],[2,0,1,-1]],D=[l,h,e],jt={},ou=r()*3,ov=r()*3;for(const[a,b,c,s]of F){const o=B.p.length/3;for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){const p=[0,0,0];p[a]=(i/n-.5)*D[a];p[b]=(j/n-.5)*D[b];p[c]=s*.5*D[c];const k=p.map(x=>x.toFixed(2)).join();const z=jt[k]||(jt[k]=[(r()-.5)*g,(r()-.5)*g,(r()-.5)*g]);const bo=((Math.abs(i/n-.5)>.4)+(Math.abs(j/n-.5)>.4)+1),f=bo>2?.90:bo>1?.955:1;
          v.set(p[0]*f+z[0],p[1]*f+z[1],p[2]*f+z[2]).applyMatrix4(M);B.p.push(v.x,v.y,v.z);B.u.push(ou+p[a]*.42,ov+p[b]*.42);const t=ton*(.86+.24*r());B.c.push(t,t,t*.96);}
        for(let j=0;j<n;j++)for(let i=0;i<n;i++){const p=o+j*(n+1)+i;s>0?B.i.push(p,p+1,p+n+2,p,p+n+2,p+n+1):B.i.push(p,p+n+2,p+1,p,p+n+1,p+n+2);}}}
    /* aduelas em volta de um vão em arco: eixo da parede em reta a->b; t0 centro, r raio, ys nascença; ogiva puxa a ponta */
    arco(a,b,t0,r,ys,esp,al=.42,og=0){const L=hyp(b[0]-a[0],b[1]-a[1]),tx=(b[0]-a[0])/L,tz=(b[1]-a[1])/L,ry=Math.atan2(-tz,tx),N=Math.max(7,Math.round(Math.PI*r/.42)|1);for(let k=0;k<N;k++){const q=Math.PI*(k+.5)/N,du=-cos(q)*(r+al*.45),dy=sin(q)*(r+al*.45)*(1+og*sin(q));this.bloco(a[0]+tx*(t0+du),ys+dy,a[1]+tz*(t0+du),Math.PI*r/N*1.12*(1+og*.4),al,esp*1.06,ry,0,Math.PI/2-q,.95,.06);}}
    entulho(u,w,R,n,g=1){const r=this.r;for(let k=0;k<n;k++){const a=r()*6.283,d=Math.sqrt(r())*R,U=u+cos(a)*d,W=w+sin(a)*d,s=(.28+r()*r()*.75)*g*(1.15-.5*d/R),mo=Math.max(0,1-d/R)*.8*g;this.bloco(U,this.g(U,W)+mo*r()+s*.12,W,s*(1+r()*.7),s*(.6+r()*.4),s*(.7+r()*.5),r()*6.28,(r()-.5)*.9,(r()-.5)*.9,.9);}if(g>=1){const q=this.m(u,w);this.ob.push({x:q[0],z:q[1],r:R*.45});}}
    fim(){const G=new THREE.Group();G.userData.keep=true;this.B.forEach((B,i)=>{if(!B.i.length)return;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(B.p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(B.u,2));g.setAttribute('color',new THREE.Float32BufferAttribute(B.c,3));g.setIndex(B.i);g.computeVertexNormals();const m=new THREE.Mesh(g,i<2?muroM[i]:pedM);m.castShadow=m.receiveShadow=true;m.userData.keep=true;m.userData.tag='ruina';G.add(m);});this.B=null;return G;}
  }
  A.Obra=Obra;
  const meio=(o,p)=>{let s=0;for(const q of p)s+=o.g(q[0],q[1]);return s/p.length;};
  /* ---- 1. o farol: torre redonda aberta de um lado, com o pátio murado ---- */
  const farol=o=>{const y0=meio(o,[[0,0],[5,0],[-5,0],[0,5],[0,-5]]),R=4.7,por=.5,qd=2.5,alt=t=>{const a=t/R,d=cos(a-qd);return 13.5+3.2*noise(a*2,1)-10.8*ss(.15,.95,d)+(noise(a*5+3,2)-.5)*1.6;};
    o.roda(0,0,R,0,6.2832,{esp:1.35,y0,alt,mat:1,p:.40,vao:(t,y)=>{const a=t/R,d=Math.abs(Math.atan2(sin(a-por),cos(a-por)))*R;if(d<.72&&y>-.3&&y<1.9+Math.sqrt(Math.max(0,.52-d*d)))return true;for(const[b,h]of[[1.9,5],[4.4,6.2],[5.4,10],[.4,9.6]]){const e=Math.abs(Math.atan2(sin(a-b),cos(a-b)))*R;if(e<.3&&y>h&&y<h+1.4)return true;}return false;}});
    for(const h of[4.6,9.2])for(let k=0;k<22;k++){const a=k/22*6.283;if(alt(a*R)<h+.6)continue;o.bloco(cos(a)*(R-.95),y0+h,sin(a)*(R-.95),1.1,.32,.7,-a+Math.PI/2,0,0,.9);}
    for(let k=0;k<26;k++){const a=k/26*6.283;if(alt(a*R)<13)continue;o.bloco(cos(a)*(R+.55),y0+12.2,sin(a)*(R+.55),1.05,.36,.95,-a+Math.PI/2,0,0,1);}
    /* escada em caracol pelo lado de dentro */
    for(let k=0;k<20;k++){const a=por+.6+k*.24;o.bloco(cos(a)*(R-1.25),y0+.22*k+.1,sin(a)*(R-1.25),.85,.24,1.25,-a+Math.PI/2,0,0,.95,.05);}
    o.entulho(cos(qd)*8.5,sin(qd)*8.5,5,95,1.15);o.roda(0,0,15,1.1,5.6,{esp:.75,y0:y0,alt:t=>o.g(cos(1.1+t/15)*15,sin(1.1+t/15)*15)-y0+1.5*ss(.28,.62,noise(t*.22,4))+.15,p:.38,mat:0});
    o.reta([-9.5,-7.5],[-9.5,-1.5],{esp:.7,y0,alt:t=>2.6-1.2*ss(0,6,t)+noise(t,3)*.6,mat:0});o.reta([-9.5,-7.5],[-4.2,-7.5],{esp:.7,y0,alt:t=>2.6-1.6*ss(1,5,t)+noise(t,7)*.6,mat:0});return 17;};
  /* ---- 2. a capela sem teto, de frente para a baía ---- */
  const capela=o=>{const C=17,L=7.6,y0=meio(o,[[0,0],[8,3],[-8,3],[8,-3],[-8,-3]]),a=[-C/2,-L/2],b=[C/2,-L/2],c=[C/2,L/2],d=[-C/2,L/2],jan=[3.4,7.2,11,14.2],og=(du,y,r,ys)=>Math.abs(du)<r&&y<ys+r*1.75*Math.pow(1-Math.abs(du)/r,.62);
      const lat=(p,q,rui)=>o.reta(p,q,{esp:.95,y0,mat:1,alt:t=>5.6-rui(t)+(noise(t*.8,rui(3)+4)-.5)*1.1,vao:(t,y)=>jan.some(j=>y>1.7&&og(t-j,y,.58,3.2))});
      lat(a,b,t=>4.0*ss(9,13,t));lat(c,d,t=>1.2*ss(6,2,t));const emp=(t,h)=>h+(L/2-Math.abs(t-L/2))*1.05;
      o.reta(b,c,{esp:1,y0,mat:1,alt:t=>Math.min(emp(t,5.6),t<2.4?4+t*1.8:20),vao:(t,y)=>y>1.9&&og(t-L/2,y,1.35,4)});
      o.reta(d,a,{esp:1,y0,mat:1,alt:t=>emp(t,5.6)-(t>5.4?(t-5.4)*2.2:0),vao:(t,y)=>og(t-L/2,y,.92,2)&&y>-.4||hyp(t-L/2,y-6.1)<.62});
      o.arco(b,c,L/2,1.35,y0+4,1,.38,.55);o.arco(d,a,L/2,.92,y0+2,1,.34,.55);
      for(const j of jan)for(const s of[-1,1]){if(s<0&&j>9)continue;o.bloco(-C/2+(s<0?j:C-j),y0+1.6,s*L/2,1.5,.22,1.15,0,0,0,1,.05);}
      for(const u of[-C/2,-3,3,C/2])for(const s of[-1,1]){if(s<0&&u>2)continue;const h=u===C/2||u===-C/2?4.6:3.9;for(let y=-1;y<h;y+=.5)o.bloco(u,y0+y+.25,s*(L/2+.75-.10*Math.max(0,y)),1,.52,1.0-.08*Math.max(0,y),0,0,0,.95,.05);const q=o.m(u,s*(L/2+.8));o.ob.push({x:q[0],z:q[1],r:.7});}
      /* altar, tocos de coluna, laje e cruzes tortas do cemitério */
      o.bloco(C/2-2.2,y0+.5,0,1,1.05,2.4,0,0,0,1,.04);{const q=o.m(C/2-2.2,0);o.ob.push({x:q[0],z:q[1],r:1});}for(const u of[-4,0,4])for(const s of[-1,1]){const h=u===0&&s<0?2.9:.6+o.r()*.9;for(let y=0;y<h;y+=.45)o.bloco(u,y0+y+.2,s*1.9,.62,.46,.62,o.r(),0,0,1,.05);const q=o.m(u,s*1.9);o.ob.push({x:q[0],z:q[1],r:.45});}
      o.entulho(4.6,-L/2-1.6,3.4,60);o.entulho(5,-1.4,2.2,26,.8);for(let k=0;k<13;k++){const u=-7+(k%5)*3.1+o.r(),w=L/2+4.5+(k/5|0)*2.7+o.r()*.6,g=o.g(u,w);o.bloco(u,g+.45,w,.55,1.15+o.r()*.4,.16,(o.r()-.5)*.4,(o.r()-.5)*.35,(o.r()-.5)*.3,.9,.12);}
      o.reta([-12,L/2+14],[11,L/2+14],{esp:.7,y0,alt:t=>o.g(-12+t,L/2+14)-y0+1.1*ss(.25,.55,noise(t*.25,9))+.1,mat:0,p:.36});o.reta([-12,L/2+2],[-12,L/2+14],{esp:.7,y0,alt:t=>o.g(-12,L/2+2+t)-y0+1.1*ss(.25,.5,noise(t*.25,2))+.1,mat:0,p:.36});return 17;};
  /* ---- 3. a aldeia que ficou vazia: casas, rua e cercados de pedra seca ---- */
  const aldeia=o=>{const r=o.r,casa=(u,w,C,L,rt,k)=>{const cs=cos(rt),sn=sin(rt),P=(a,b)=>[u+a*cs+b*sn,w-a*sn+b*cs],y0=meio(o,[P(0,0),P(C/2,L/2),P(-C/2,-L/2),P(C/2,-L/2),P(-C/2,L/2)]),a=P(-C/2,-L/2),b=P(C/2,-L/2),c=P(C/2,L/2),d=P(-C/2,L/2),h=[2.4,1.5,2.7,.9][k%4],ru=(s,q)=>t=>Math.max(.25,h+(noise(t*.45+s,q+k)-.5)*2.4);
        o.reta(a,b,{esp:.7,y0,alt:ru(1,k),vao:(t,y)=>Math.abs(t-C*.42)<.68&&y>-.3&&y<2});o.reta(c,d,{esp:.7,y0,alt:ru(5,k),vao:(t,y)=>k%2===0&&Math.abs(t-C*.6)<.4&&y>.9&&y<1.8});
        const ga=k%3!==1;o.reta(b,c,{esp:.75,y0,alt:t=>ga?h+.3+(L/2-Math.abs(t-L/2))*.95:ru(8,k)(t),vao:(t,y)=>ga&&Math.abs(t-L/2)<.35&&y>2.7&&y<3.5});o.reta(d,a,{esp:.75,y0,alt:ru(11,k)});
        if(ga){const q=P(C/2-.15,0);for(let y=h+L*.40;y<h+L*.40+1.5;y+=.4)o.bloco(q[0],y0+y,q[1],.85,.42,.95,rt,0,0,.95,.05);const f=P(C/2-.8,0);o.bloco(f[0],y0+.25,f[1],.9,.5,1.5,rt,0,0,.6);}
        const e=P((r()-.5)*C*.7,(r()<.5?-1:1)*(L/2+.6));o.entulho(e[0],e[1],1.9,20,.75);};
      casa(-17,-7,8,5.2,.12,0);casa(-5,-8.5,6.5,5,-.08,1);casa(8,-7.5,9,5.4,.05,2);casa(20,-9,6.5,4.8,-.2,3);casa(-13,8,7,5,.05,6);casa(2,9,8.5,5.2,-.1,4);casa(15,8.5,6,4.6,.18,5);
      /* cercados: muro baixo que acompanha o chão */
      const cer=(P)=>{for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],L=hyp(b[0]-a[0],b[1]-a[1]),y0=o.g((a[0]+b[0])/2,(a[1]+b[1])/2);o.reta(a,b,{esp:.6,y0,p:.34,fundo:.7,alt:t=>o.g(a[0]+(b[0]-a[0])*t/L,a[1]+(b[1]-a[1])*t/L)-y0+1.05*ss(.22,.45,noise((a[0]+t)*.21+i*3,a[1]*.21))+.08});}};
      cer([[-24,13],[-26,30],[-7,34],[-6,14]]);cer([[-6,34],[13,32],[22,29],[21,14]]);cer([[-22,-13],[-27,-31],[2,-34],[4,-13]]);cer([[2,-34],[26,-30],[25,-13]]);
      {const y=o.g(-1,.5);for(let j=0;j<3;j++)for(let k=0;k<11;k++){const a=(k+j*.5)/11*6.283;if(j===2&&k<4)continue;o.bloco(-1+cos(a)*1.05,y+.1+j*.36,.5+sin(a)*1.05,.62,.37,.36,-a+Math.PI/2,0,0,1,.07);}const q=o.m(-1,.5);o.ob.push({x:q[0],z:q[1],r:1.3});}return 36;};
  /* ---- 4. a torre da passagem, ao pé da cordilheira ---- */
  const torre=o=>{const S=8.4,h=S/2,y0=meio(o,[[0,0],[h,h],[-h,h],[h,-h],[-h,-h]]),a=[-h,-h],b=[h,-h],c=[h,h],d=[-h,h],T=(f,v)=>({esp:1.4,y0,mat:0,p:.44,alt:f,vao:v}),fr=(t,y,l)=>l.some(q=>Math.abs(t-q[0])<.32&&y>q[1]&&y<q[1]+1.5),am=t=>(Math.floor(t/1.05)%2?0:.95);
      o.reta(a,b,T(t=>13+am(t)-7*ss(5.2,8.4,t),(t,y)=>Math.abs(t-4.2)<.85&&y>-.4&&y<2+Math.sqrt(Math.max(0,.72-(t-4.2)**2))||fr(t,y,[[4.2,6],[2.4,10]])));o.reta(b,c,T(t=>5.4+(noise(t,2)-.5)*3+3*ss(5,8.4,t),(t,y)=>fr(t,y,[[5.4,4]])));
      o.reta(c,d,T(t=>9.4+4*ss(2,6,t)+(noise(t,5)-.5)*1.2,(t,y)=>fr(t,y,[[4.2,5.5],[6,9.5]])));o.reta(d,a,T(t=>13.4+am(t),(t,y)=>fr(t,y,[[4.2,6],[4.2,10]])));o.arco(a,b,4.2,.85,y0+2,1.4,.4);
      for(const[u,w]of[a,d,c])for(let j=0;j<(u===h?18:25);j++)o.bloco(u,y0-.6+j*.52,w,j%2?1.9:1.3,.5,j%2?1.3:1.9,0,0,0,1,.04);
      for(const H of[4.8,8.8])for(let k=0;k<9;k++)o.bloco(-h+1,y0+H,-h+.9+k*.85,.55,.3,.35,0,0,0,.8);
      o.entulho(h+3,-h+1,4.6,90,1.15);o.entulho(1.5,.5,2.5,24,.8);
      const mu=(p,q,s)=>o.reta(p,q,{esp:1.1,y0,mat:0,p:.42,alt:t=>{const L=hyp(q[0]-p[0],q[1]-p[1]);return o.g(p[0]+(q[0]-p[0])*t/L,p[1]+(q[1]-p[1])*t/L)-y0+.5+3.1*ss(.25,.6,noise(t*.13+s,s));}});
      mu([h,-h+1],[h+17,-h-3],2);mu([h+17,-h-3],[h+20,h+12],6);mu([-h,h-1],[-h-15,h+4],4);o.entulho(h+17,-h-3,2.6,30,.9);return 26;};
  /* ---- 5. as antas: três câmaras de pedra grande e as pedras de pé que levam a elas ---- */
  const antas=o=>{const r=o.r,pe=(u,w,h,l,e,ry,inc=0)=>{o.bloco(u,o.g(u,w)+h*.5-.35,w,l,h,e,ry,inc,(r()-.5)*.12,.95,.42);const q=o.m(u,w);o.ob.push({x:q[0],z:q[1],r:Math.max(l,e)*.45});};
      for(const[u,w,k]of[[0,0,1.25],[-13,6,.95],[12,8,1]]){const g=o.g(u,w);for(let i=0;i<6;i++){const a=.9+i/6*5.0;pe(u+cos(a)*1.7*k,w+sin(a)*1.7*k,2.7*k,1.45*k,.6*k,-a+Math.PI/2,(r()-.5)*.14);}if(k===.95){o.bloco(u+1.2,g+1.1,w+.6,4.2*k,.75*k,3.7*k,.4,.12,-.55,1,.4);}else o.bloco(u,g+2.55*k+.1,w,4.7*k,.85*k,4.2*k,.3,.05,.06,1,.4);}
      for(let i=0;i<9;i++)for(const s of[-1,1]){if(i*2+(s>0)===7)continue;const c=i*2+(s>0)===11,h=1.4+r()*1.5;c?o.bloco(s*2.7,o.g(s*2.7,-6-i*4.4)+.2,-6-i*4.4,.8,.6,2.3,r(),0,0,.95,.4):pe(s*2.7+(r()-.5)*.5,-6-i*4.4,h,.75+r()*.4,.5,(r()-.5)*.6,(r()-.5)*.16);}return 24;};
  /* ---- 6. o aqueduto quebrado, na terra seca ---- */
  const aqueduto=o=>{const N=13,V_=6.6,L=N*V_,gs=[];for(let i=0;i<=N;i++)gs.push(o.g(-L/2+i*V_,0));const y0=gs.reduce((a,b)=>a+b)/gs.length,mx=Math.max(...gs)-y0,topo=mx+9.4,ys=topo-4.1,R=2.25,cai=t=>{const v=t/V_;return v>4.35&&v<6.4?1:v>10.2&&v<11.1?.62:0;};
      const a=[-L/2,0],b=[L/2,0];o.reta(a,b,{esp:1.9,y0,mat:1,p:.46,fundo:1.6,alt:t=>{const c=cai(t),g=o.g(-L/2+t,0)-y0;return c===1?g+1.2+2.6*noise(t*.7,3):topo-(c?2.2+noise(t,1)*2:0)+(noise(t*.9,6)-.5)*.6;},vao:(t,y)=>{const d=((t%V_)+V_)%V_-V_/2;return Math.abs(d)<R&&y<ys+Math.sqrt(Math.max(0,R*R-d*d));}});
      for(let i=0;i<N;i++){const t=(i+.5)*V_;if(cai(t-2)||cai(t+2)||cai(t))continue;o.arco(a,b,t,R,y0+ys,1.9,.46);}
      for(let i=0;i<=N;i++){const t=i*V_;if(cai(t)===1)continue;for(const s of[-1,1])o.bloco(-L/2+t,y0+ys,s*.15,2.35,.34,2.3,0,0,0,1,.04);}
      for(let t=.6;t<L;t+=1.15){if(cai(t))continue;for(const s of[-1,1])o.bloco(-L/2+t,y0+topo+.1,s*.78,1.15,.42,.42,0,0,0,.95,.06);}
      o.entulho(-L/2+5*V_,1.5,4.4,80,1.25);o.entulho(-L/2+6*V_,-1.5,3.6,60,1.1);o.entulho(-L/2+10.7*V_,2,3,34);return 46;};
  /* [nome, obra, onde procurar, raio da procura, vão plano pedido, rumo da frente (null = para o mar)] */
  const LUG=A.LUG=[['farol',farol,6650,3420,420,12,0],['capela',capela,1650,3780,420,11,0],['aldeia',aldeia,-5700,1750,700,30,.3],['torre',torre,-4000,-3950,700,9,.4],['antas',antas,-3000,3980,520,18,.2],['aqueduto',aqueduto,5350,2250,700,36,.6]].map(([n,f,x,z,R,p,ry],k)=>{
    let m=1e9,X=x,Z=z;const r=rnd(k*77+5);for(let i=0;i<220;i++){const a=r()*6.283,d=Math.sqrt(r())*R,u=x+cos(a)*d,w=z+sin(a)*d,s=I.costa(u,w);if(s<I.larg(I.sulK(u,w))+p+14||I.tn(u,w)<.6||I.trilha(u,w)[0]<p+16)continue;const g=groundH(u,w);let e=0;for(let q=0;q<8;q++)e=Math.max(e,Math.abs(groundH(u+cos(q*.785)*p,w+sin(q*.785)*p)-g));e/=p;
      const c=e+(n==='farol'||n==='capela'?s*.0012:0)+(n==='aldeia'||n==='torre'?I.bosque(u,w)*.05:I.bosque(u,w)*.1)-(n==='torre'?Math.min(.12,g*.0012):0);if(c<m){m=c;X=u;Z=w;}}
    A.livres.push({x:X,z:Z,r:{farol:19,capela:22,aldeia:38,torre:28,antas:26,aqueduto:24}[n]});if(n==='aqueduto')for(const s of[-1,1])A.livres.push({x:X+s*cos(ry)*26,z:Z-s*sin(ry)*26,r:22});
    if(n==='capela'){const v=I.paraTerra(X,Z);ry=Math.atan2(v[0],v[1])+Math.PI;}/* o cemitério (lado +w) olha o mar */return{n,f,x:X,z:Z,ry,k,g:null,desnivel:m};});
  A.ruinas=(x,z)=>{for(const l of LUG){const d=hyp(l.x-x,l.z-z);if(!l.g&&d<1150){const t=performance.now(),o=new Obra(l.x,l.z,l.ry,l.k*13+7);o.raio=l.f(o);l.ob=o.ob;l.g=o.fim();A.raiz.add(l.g);l.ms=performance.now()-t;V8.solidosLonge.set('ruina:'+l.n,{x0:l.x-52,x1:l.x+52,z0:l.z-52,z1:l.z+52,l:l.ob});return;}
      if(l.g&&d>1500){A.raiz.remove(l.g);l.g.children.forEach(m=>m.geometry.dispose());l.g=null;V8.solidosLonge.delete('ruina:'+l.n);}}};
}
