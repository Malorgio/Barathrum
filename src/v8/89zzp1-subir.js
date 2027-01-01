/* ---------- V8.89zzp1 — SUBIR E ESCALAR (Felipe, 31/12) ----------
   Antes: na escada o corpo e a câmera pulavam de degrau em degrau; do lago só se subia por um ponto do píer; mureta não se passava.
   1. ESCADA: a altura do corpo é a média do piso em volta, cada pé acha o próprio degrau e o passo encurta, como já era na ladeira.
   2. ESCALAR (tecla de saltar, de frente para a coisa): mureta fina se passa com uma mão; parede baixa, com as duas, joelho em cima e desce;
      degrau alto ou terraço, sobe e fica. Sem nada que se possa escalar à frente, a tecla salta como sempre.
   3. SAIR DA ÁGUA: em qualquer lado do píer ou de um cais baixo, nadando contra ele, com a tecla de saltar ou com "Subir no píer".
   O que se escala é medido na malha que está desenhada: V8.escala.max é a altura limite, em metros. Muralha, porta e casa são mais altas e seguem fechadas.
   Só começa se houver lugar firme e livre do outro lado; por isso ninguém fica no meio, entra em parede ou cai na água ao passar.
   Fica antes de 89zzq (corpo vivo): a pose é feita no corpo sem espelho, e tocha, inércia e punho vêm por cima. */
subir:{
  if(!P||!P.J||!P.J.wristR||!P.m8||!V8.braco||!V8.perna){console.warn('subir sem corpo');break subir;}
  const {clamp,mix,ss}=V8,hyp=Math.hypot,PI=Math.PI,V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),Q=()=>new THREE.Quaternion();
  const E=V8.escala={on:0,max:1.8,baixa:1.15,maxAgua:1.6,queda:2,agua:null,tipo:'',t:0,T:1,u:0,cam:null,ult:null};
  const sela=()=>!!(V8.montado&&V8.montado()),noAr=()=>V8.pulo>.02||!!(V8.salto&&V8.salto.voa());
  const demais=()=>encumbrance()>1.3,pesado=()=>V8.peso?V8.peso.agora().i>1:encumbrance()>1;
  const som=(n,v,r=1)=>V8.som&&V8.som(n,player.pos.x,player.pos.z,{v,rate:r});

  /* ================= PERGUNTAS AO MUNDO ================= */
  /* há piso e parede que só valem para a posição exata do jogador (torre da Lagoa, pontes): a pergunta é feita com ele lá, e ele volta */
  const la=(x,z,y,f)=>{const p=player.pos,X=p.x,Z=p.z,Y=P.g.position.y,s=p.sal&&{...p.sal},h=p.hra&&{...p.hra};p.x=x;p.z=z;if(y!==null)P.g.position.y=y;
    try{return f();}finally{p.x=X;p.z=Z;P.g.position.y=Y;if(p.sal&&s)Object.assign(p.sal,s);if(p.hra&&h)Object.assign(p.hra,h);}};
  const chao=(x,z,y=null)=>la(x,z,y,()=>floorYAt(player.zone,x,z));
  const livre=(x,z,y)=>la(x,z,y,()=>{const p=player.pos;if(p.sal)p.sal.em=0;if(p.hra)p.hra.em=0;collide(p,.55,player.zone);return hyp(p.x-x,p.z-z)<.07;});
  const naAgua=(x,z,y)=>la(x,z,y,()=>{const t=terrainAt(player.zone,x,z);return!!(t&&t.water);});

  /* ---- corte da malha: as arestas do que está desenhado, num plano à frente do corpo ---- */
  const LONGE=/^(serra|chaoLonge|chao|silhueta|grama|folhas|trigo|couve)$/,NB=256,BL=new WeakMap();
  /* cada geometria ganha, na primeira vez, uma caixa por bloco de 256 triângulos: depois só se lê o bloco que encosta */
  const blocos=g=>{const p=g.attributes.position,ix=g.index,v=(ix?ix.version:0)+':'+p.version+':'+p.count,c=BL.get(g);if(c&&c.v===v)return c;
    const n=((ix?ix.count:p.count)/3)|0,m=Math.ceil(n/NB),B=new Float32Array(m*6);let X0=1e9,Y0=1e9,Z0=1e9,X1=-1e9,Y1=-1e9,Z1=-1e9;
    for(let k=0;k<m;k++){let a=1e9,b=1e9,d=1e9,e=-1e9,f=-1e9,h=-1e9;for(let i=k*NB*3,F=Math.min(n,(k+1)*NB)*3;i<F;i++){const j=ix?ix.array[i]:i,x=p.getX(j),y=p.getY(j),z=p.getZ(j);if(x<a)a=x;if(x>e)e=x;if(y<b)b=y;if(y>f)f=y;if(z<d)d=z;if(z>h)h=z;}
      B.set([a,b,d,e,f,h],k*6);if(a<X0)X0=a;if(b<Y0)Y0=b;if(d<Z0)Z0=d;if(e>X1)X1=e;if(f>Y1)Y1=f;if(h>Z1)Z1=h;}
    const r={v,B,m,n,c:[(X0+X1)/2,(Y0+Y1)/2,(Z0+Z1)/2],r:hyp(X1-X0,Y1-Y0,Z1-Z0)/2};BL.set(g,r);return r;};
  const M=new THREE.Matrix4(),MI=new THREE.Matrix4(),FR=new THREE.Matrix4(),_v=V(),TRES=[-.2,0,.2],UM=[0];
  /* as malhas que encostam num círculo de raio R: [geometria, matriz, ...] */
  const junta=(x,z,R)=>{const L=[],corpos=new Set((V8.bodies||[]).map(k=>k.g));corpos.add(P.g);
    const cabe=(g,m)=>{const e=m.elements,b=g.boundingSphere||(g.computeBoundingSphere(),g.boundingSphere);if(!(b.radius<1e8))return true;_v.copy(b.center).applyMatrix4(m);return hyp(_v.x-x,_v.z-z)<R+b.radius*Math.max(hyp(e[0],e[1],e[2]),hyp(e[4],e[5],e[6]),hyp(e[8],e[9],e[10]));};
    const anda=o=>{if(!o.visible||corpos.has(o)||LONGE.test(o.userData.tag||''))return;
      if(o.isMesh&&!o.isSkinnedMesh&&o.layers.mask&&o.geometry&&o.geometry.attributes.position&&!o.geometry.isInstancedBufferGeometry){const mt=Array.isArray(o.material)?o.material[0]:o.material;
        if(mt&&mt.visible!==false&&mt.colorWrite!==false&&!mt.transparent&&!(mt.alphaTest>0)&&!mt.isShaderMaterial&&!mt.isMeshBasicMaterial){
          if(o.isInstancedMesh){for(let i=0;i<o.count;i++){MI.fromArray(o.instanceMatrix.array,i*16).premultiply(o.matrixWorld);if(cabe(o.geometry,MI))L.push(o.geometry,MI.clone());}}
          else if(cabe(o.geometry,o.matrixWorld))L.push(o.geometry,o.matrixWorld);}}
      for(const c of o.children)anda(c);};
    anda(scene);return L;};
  /* devolve [s,y,s,y,...] nos três planos; s é a distância à frente, y a altura acima de y0 */
  const corte=(L,x,z,dx,dz,y0,ya,yb,S,LADO=TRES)=>{const O=[];FR.set(dz,0,-dx,-(x*dz-z*dx),0,1,0,-y0,dx,0,dz,-(x*dx+z*dz),0,0,0,1);
    const malha=(g,m)=>{const e=m.elements,c=blocos(g),ex=Math.max(hyp(e[0],e[1],e[2]),hyp(e[4],e[5],e[6]),hyp(e[8],e[9],e[10]));_v.set(...c.c).applyMatrix4(m);const R=c.r*ex;if(_v.x-R>.2||_v.x+R<-.2||_v.y-R>yb||_v.y+R<ya||_v.z-R>S||_v.z+R<0)return;
      const p=g.attributes.position,ix=g.index,i0=Math.floor((g.drawRange.start||0)/3),i1=Math.min(c.n,Math.ceil(((g.drawRange.start||0)+g.drawRange.count)/3)),T=[[0,0,0],[0,0,0],[0,0,0]];
      for(let k=0;k<c.m;k++){const o=k*6,B=c.B,hx=(B[o+3]-B[o])/2,hy=(B[o+4]-B[o+1])/2,hz=(B[o+5]-B[o+2])/2;_v.set(B[o]+hx,B[o+1]+hy,B[o+2]+hz).applyMatrix4(m);
        const rx=Math.abs(e[0])*hx+Math.abs(e[4])*hy+Math.abs(e[8])*hz,ry=Math.abs(e[1])*hx+Math.abs(e[5])*hy+Math.abs(e[9])*hz,rz=Math.abs(e[2])*hx+Math.abs(e[6])*hy+Math.abs(e[10])*hz;
        if(_v.x-rx>.2||_v.x+rx<-.2||_v.y-ry>yb||_v.y+ry<ya||_v.z-rz>S||_v.z+rz<0)continue;
        for(let t=Math.max(i0,k*NB),f=Math.min(i1,(k+1)*NB);t<f;t++){for(let q=0;q<3;q++){const j=ix?ix.array[t*3+q]:t*3+q;_v.set(p.getX(j),p.getY(j),p.getZ(j)).applyMatrix4(m);T[q][0]=_v.x;T[q][1]=_v.y;T[q][2]=_v.z;}
          for(const l of LADO){let n=0,a0=0,a1=0,b0=0,b1=0;for(let q=0;q<3;q++){const A=T[q],C=T[(q+1)%3];if((A[0]<l)===(C[0]<l))continue;const u=(l-A[0])/(C[0]-A[0]),s=A[2]+(C[2]-A[2])*u,y=A[1]+(C[1]-A[1])*u;if(n++){b0=s;b1=y;}else{a0=s;a1=y;}}
            if(n===2&&!(Math.max(a0,b0)<0||Math.min(a0,b0)>S||Math.max(a1,b1)<ya||Math.min(a1,b1)>yb))O.push(a0,a1,b0,b1);}}}};
    for(let i=0;i<L.length;i+=2)malha(L[i],M.multiplyMatrices(FR,L[i+1]));return O;};

  /* ---- o que há à frente: mureta, parede baixa, terraço ou nada ---- */
  const BI=.04,NBI=68;
  const olha=(dx,dz)=>{const p=player.pos,y0=chao(p.x,p.z),LIM=E.max,em=s=>[p.x+dx*s,p.z+dz*s];
    /* só interessa o que segura o corpo: moita e caco por onde se anda ficam de fora */
    let bate=false;for(let s=.12;s<=1.0&&!bate;s+=.22)bate=!livre(...em(s),y0);if(!bate)return null;
    const A=corte(junta(p.x,p.z,3.2),p.x,p.z,dx,dz,y0,.15,LIM+1.3,NBI*BI),alto=new Float32Array(NBI).fill(-9);
    for(let i=0;i<A.length;i+=4){let a=A[i],ya=A[i+1],b=A[i+2],yb=A[i+3];if(a>b){[a,b]=[b,a];[ya,yb]=[yb,ya];}for(let k=Math.max(0,Math.floor(a/BI)),f=Math.min(NBI-1,Math.floor(b/BI));k<=f;k++){const u0=b-a<1e-5?0:clamp((k*BI-a)/(b-a),0,1),u1=b-a<1e-5?1:clamp(((k+1)*BI-a)/(b-a),0,1),y=Math.max(ya+(yb-ya)*u0,ya+(yb-ya)*u1);if(y>alto[k])alto[k]=y;}}
    const piso=new Float32Array(NBI);for(let k=0;k<NBI;k++)piso[k]=chao(...em((k+.5)*BI),y0+LIM)-y0;
    let a=-1;for(let k=2;k<NBI;k++)if(Math.max(alto[k],piso[k])>.42){a=k;break;}if(a<0||a*BI>1.25)return null;
    let b=-1,h=0,seco=0;for(let k=a;k<NBI;k++){const t=Math.max(alto[k],piso[k]);h=Math.max(h,t);if(h>LIM)return{alto:1};if(alto[k]<piso[k]+.35){if(++seco>=4){b=k-3;break;}}else seco=0;}
    if(b<0||(b-a)*BI>1.3)return null;const sf=a*BI,sb=Math.max(b,a+1)*BI;
    for(let s=sb+.40;s<=sb+1.1;s+=.08){const[x,z]=em(s),y1=chao(x,z,y0+LIM)-y0;if(y1<-E.queda||y1>h+.12)continue;if(!livre(x,z,y0+y1)||naAgua(x,z,y0+y1))continue;
      /* nada por cima do caminho, e o chão da chegada não pode ser barranco */
      const kf=Math.min(NBI-1,Math.ceil(s/BI));let teto=false;for(let k=b;k<=kf;k++)if(alto[k]>Math.max(piso[k],-.2)+.40)teto=true;if(teto||Math.abs(chao(...em(s+.3),y0+LIM)-y0-y1)>.45)continue;
      const sobe=y1>.42&&y1>h-.40;return{tipo:sobe?'sobe':h<=E.baixa?'mureta':'parede',sf,sb,h:sobe?Math.max(y1,h-.1):h,y0,y1,s1:s,dx,dz};}
    return null;};
  /* da água: a primeira beira construída à frente, baixa o bastante para a mão */
  const olhaAgua=(dx,dz,lim)=>{const N=V8.nado,p=player.pos,L=N.nivel;let ant=-9;for(let s=.15;s<=1.9;s+=.08){const x=p.x+dx*s,z=p.z+dz*s,y=chao(x,z,L+1)-L,seco=!naAgua(x,z,L+1);
      if(seco&&y>.12){if(y>lim||y-ant<.22&&ant>-9)return null;/* praia sobe devagar: dali se sai andando */
        for(let e=s+.38;e<=s+1.0;e+=.08){const X=p.x+dx*e,Z=p.z+dz*e,y1=chao(X,Z,L+y)-L;if(Math.abs(y1-y)<.3&&livre(X,Z,L+y1)&&!naAgua(X,Z,L+y1))return{tipo:'agua',sf:s-.04,sb:s,h:y,y0:L,y1,s1:e,dx,dz};}return null;}
      ant=y;}return null;};

  /* ================= POSES ================= */
  /* tudo em metros a partir de onde o corpo estava: s à frente, y para cima, l para o lado.
     s y da bacia · hp queda da bacia · c curva do tronco · ty giro · cb cabeça · E D mãos [s,y,l,peso] · pE pD pés [s,y,l,ponta] */
  const CH=['s','y','hp','c','ty','cb'],C4=['E','D','pE','pD'],NC=CH.length+16;
  /* os quadros-chave viram uma curva amostrada e alisada: aceleração sem quina, e nenhum canal para e recomeça no meio do gesto.
     Bacia e tronco são alisados mais que mãos e pés, que precisam ficar onde se apoiam. v0 e v1: avanço (m por u) ao entrar e ao sair */
  const NA=128,LISO=k=>k<1?.030:k<CH.length?.050:k<CH.length+8?.026:.022;
  const curva=(K,v0=0,v1=0,ch=1)=>{const T=[],Y=[];let a=new Float64Array(NC);for(const[t,o]of K){const r=a.slice();CH.forEach((n,i)=>{if(o[n]!==undefined)r[i]=o[n];});C4.forEach((n,i)=>{if(o[n])for(let k=0;k<4;k++)r[CH.length+i*4+k]=o[n][k]??(i<2?1:0);});T.push(t);Y.push(a=r);}
    /* quem chega andando gasta menos tempo no primeiro apoio, senão o corpo pararia de repente para esperar a pose */if(ch<1){const c=T[1]*(1-ch);for(let i=1;i<T.length;i++)T[i]=(T[i]-c)/(1-c);}
    /* os últimos 8% são só acomodar: o corpo já chegou de pé e não passa do ponto */for(let i=1;i<T.length;i++)T[i]*=.92;T.push(1);Y.push(a=a.slice());Y[Y.length-2]=a.slice();for(let i=Y.length-2;i>0&&v1>0&&T[i]>.72;i--)Y[i][0]=Math.min(Y[i][0],Math.max(Y[i-1][0],a[0]-v1*(1-T[i])));
    const n=T.length,D=Y.map(()=>new Float64Array(NC));for(let c=0;c<NC;c++)for(let i=1;i<n-1;i++){const h0=T[i]-T[i-1],h1=T[i+1]-T[i],d0=(Y[i][c]-Y[i-1][c])/h0,d1=(Y[i+1][c]-Y[i][c])/h1;D[i][c]=d0*d1<=0?0:3*(h0+h1)/((2*h1+h0)/d0+(h1+2*h0)/d1);}
    {const f=(i,j)=>Math.max(0,3*(Y[j][0]-Y[i][0])/(T[j]-T[i]));D[0][0]=Math.min(v0,f(0,1));D[n-1][0]=Math.min(v1,f(n-2,n-1));}
    const cru=new Float64Array(NC*(NA+1)),liso=new Float64Array(NC*(NA+1));
    for(let q=0,i=0;q<=NA;q++){const t=q/NA;while(i<n-2&&t>T[i+1])i++;const h=T[i+1]-T[i],s=clamp((t-T[i])/h,0,1),s2=s*s,s3=s2*s;for(let c=0;c<NC;c++)cru[q*NC+c]=(2*s3-3*s2+1)*Y[i][c]+(s3-2*s2+s)*h*D[i][c]+(3*s2-2*s3)*Y[i+1][c]+(s3-s2)*h*D[i+1][c];}
    for(let c=0;c<NC;c++){const sg=LISO(c)*NA,R=Math.ceil(sg*2.6),W=[];let tot=0;for(let k=-R;k<=R;k++){const w=Math.exp(-.5*(k/sg)**2);W.push(w);tot+=w;}
      /* nas pontas a curva é espelhada pelo avesso: começa e acaba exatamente na pose, com a velocidade que tinha */
      const le=q=>q<0?2*cru[c]-cru[-q*NC+c]:q>NA?2*cru[NA*NC+c]-cru[(2*NA-q)*NC+c]:cru[q*NC+c];for(let q=0;q<=NA;q++){let v=0;for(let k=-R;k<=R;k++)v+=W[k+R]*le(q+k);liso[q*NC+c]=v/tot;}}
    return(t,o)=>{const x=clamp(t,0,1)*NA,i=Math.min(NA-1,Math.floor(x)),f=x-i,f2=f*f,f3=f2*f,A=Math.max(0,i-1)*NC,B=i*NC,C=B+NC,E_=Math.min(NA,i+2)*NC;for(let c=0;c<NC;c++){const p0=liso[A+c],p1=liso[B+c],p2=liso[C+c],p3=liso[E_+c];o[c]=p1+.5*((p2-p0)*f+(2*p0-5*p1+4*p2-p3)*f2+(3*p1-p0-3*p2+p3)*f3);}};};
  const HB=()=>P.m8.hips*(P.g.scale.y||1);
  const FAZ={
    /* a mão esquerda firma no topo, as pernas passam recolhidas e o joelho recebe o peso do outro lado; a arma continua na direita */
    mureta:({sf,sb,h,y1,s1},H)=>{const m=(sf+sb)/2,a=Math.max(0,sf-.52),mao=[m,h+.02,-.30],y=Math.max(h+.34,H-.10);return[
      [0,{s:0,y:H,c:.05,E:[.2,.95,-.32,0],D:[.05,.95,.33,0],pE:[.08,0,-.14,0],pD:[-.10,0,.14,.1]}],
      [.22,{s:a,y:H-.15,hp:.18,c:.42,cb:-.10,E:[m,h+.10,-.30,.9],D:[a+.25,1.15,.42,.5],pE:[a+.10,0,-.14,0],pD:[a-.26,0,.15,.55]}],
      [.42,{s:sf-.10,y:y-.04,hp:.42,c:.74,ty:.18,E:mao,D:[sf+.10,h+.52,.48,.6],pE:[sf-.34,Math.max(.10,h-.62),-.10,.9],pD:[sf+.02,h+.14,.20,.25]}],
      [.58,{s:m+.16,y,hp:.36,c:.72,ty:.24,cb:-.05,E:mao,D:[m+.42,h+.50,.52,.6],pE:[m-.06,h+.20,-.02,.7],pD:[sb+.42,Math.max(y1+.2,h-.12),.18,.1]}],
      [.76,{s:s1-.12,y:Math.max(y1+H-.12,mix(y,y1+H,.62)),hp:.16,c:.34,ty:.10,E:[m+.10,h+.08,-.34,.35],D:[s1+.22,y1+1.10,.46,.5],pE:[s1-.30,y1+.34,-.10,.6],pD:[s1+.14,y1+.01,.15,-.05]}],
      [.88,{s:s1,y:y1+H-.17,hp:.20,c:.36,ty:0,cb:.05,E:[s1+.20,y1+.95,-.38,0],D:[s1+.14,y1+.95,.38,0],pE:[s1-.16,y1,-.14,.2],pD:[s1+.12,y1,.15,0]}],
      [1,{s:s1+.02,y:y1+H,hp:0,c:.05,cb:0,pE:[s1+.06,y1,-.14,0],pD:[s1-.04,y1,.14,0]}]];},
    /* as duas mãos na beira, impulso, corpo apoiado nos braços, joelho e pé em cima; daí fica de pé */
    sobe:({sf,h,y1,s1,arma},H,ini)=>{const e=sf+.07,mE=[e,h+.02,-.25],mD=[e,h+.02,.25],a=Math.max(0,sf-.42),baixo=ss(1.2,.6,h),K=ini||[
      [0,{s:0,y:H,c:.05,E:[.1,.95,-.33,0],D:[.1,.95,.33,0],pE:[.08,0,-.14,0],pD:[-.10,0,.14,.1]}],
      /* com a arma na mão, a esquerda agarra primeiro e a direita vem depois de guardá-la */[.17,{s:a,y:H-.20,hp:.10,c:.26,cb:-.25,E:mE,D:arma?[.12,.92,.32,0]:mD,pE:[a+.08,0,-.15,0],pD:[a-.14,0,.15,.35]}],
      [.32,{s:sf-.32,y:Math.max(H-.06,h-.32),hp:.12,c:mix(.16,.55,baixo),cb:-.12,E:mE,D:mD,pE:[sf-.16,Math.max(0,h-1.12),-.13,.55],pD:[sf-.30,Math.max(0,h-1.05),.14,.75]}]];
      return[...K,
      [.48,{s:sf-.17,y:h+.14,hp:.34,c:.66,cb:-.15,E:mE,D:mD,pE:[sf-.16,Math.max(.02,h-.66),-.12,.8],pD:[sf-.12,Math.max(.1,h-.26),.17,.35]}],
      [.62,{s:sf+.06,y:h+.42,hp:.48,c:.80,ty:-.08,cb:-.18,E:mE,D:[e+.02,h+.02,.27,.9],pE:[sf-.20,h-.40,-.12,.95],pD:[sf+.27,h+.01,.16,0]}],
      [.78,{s:sf+.30,y:mix(h,y1,.5)+H-.28,hp:.30,c:.50,ty:.05,cb:-.05,E:[sf+.34,h+.52,-.36,.4],D:[sf+.40,h+.62,.36,.4],pE:[sf+.16,h+.17,-.12,.55],pD:[sf+.27,h+.01,.16,.1]}],
      [.90,{s:mix(sf+.30,s1,.7),y:y1+H-.06,hp:.10,c:.18,ty:.04,cb:0,E:[s1+.05,y1+.95,-.34,0],D:[s1,y1+.95,.34,0],pE:[s1+.14,y1+.01,-.14,-.05],pD:[sf+.27,h+.01,.15,.45]}],
      [1,{s:s1,y:y1+H,hp:0,c:.05,ty:0,pE:[s1+.08,y1,-.14,0],pD:[s1-.10,y1,.14,0]}]];},
    /* parede baixa e fina: em cima só dá para agachar; desce do outro lado com a mão ainda no topo */
    parede:(o,H)=>{const{sf,sb,h,y1,s1}=o,m=(sf+sb)/2,K=FAZ.sobe({...o,y1:h},H).slice(0,4).map(([t,q])=>[t*.86,q]),des=Math.max(y1+H-.10,h-.05);return[...K,
      [.53,{s:sf+.02,y:h+.40,hp:.46,c:.80,cb:-.15,E:[m,h+.02,-.27,1],D:[m,h+.02,.27,1],pE:[sf-.20,h-.36,-.12,.95],pD:[m+.04,h+.02,.14,.1]}],
      [.64,{s:m+.06,y:h+.45,hp:.40,c:.76,ty:.12,cb:.10,E:[m,h+.02,-.29,1],D:[m+.10,h+.10,.36,.6],pE:[m+.02,h+.05,-.13,.35],pD:[m+.05,h+.02,.14,.2]}],
      [.78,{s:sb+.30,y:mix(des,h+.45,.35),hp:.14,c:.42,ty:.16,cb:.16,E:[m+.04,h+.03,-.32,.8],D:[sb+.55,h+.30,.50,.5],pE:[sb+.10,Math.max(y1+.25,h-.42),-.13,.6],pD:[sb+.42,Math.max(y1+.12,h-.70),.15,.35]}],
      [.89,{s:s1,y:y1+H-.22,hp:.24,c:.44,ty:0,cb:.05,E:[s1+.24,y1+.88,-.38,0],D:[s1+.18,y1+.90,.40,0],pE:[s1-.14,y1,-.15,.2],pD:[s1+.14,y1,.16,0]}],
      [1,{s:s1+.02,y:y1+H,hp:0,c:.05,cb:0,pE:[s1+.06,y1,-.14,0],pD:[s1-.04,y1,.14,0]}]];},
    /* da água: alcança a beira, bate as pernas e se puxa. Beira alta tem escada de mão: uma mão e um pé por vez até a beira */
    agua:(o,H)=>{const{sf,h}=o,a=Math.max(0,sf-.42),e=sf+.07,K=[[0,{s:0,y:o.yb,hp:.35,c:.10,cb:-.35,E:[Math.min(e,.42),-.02,-.24,.4],D:[Math.min(e,.42),-.02,.24,.4],pE:[-.25,o.yb-.86,-.13,.9],pD:[-.10,o.yb-.80,.13,.9]}]];
      if(h<=E.maxAgua)K.push([.15,{s:a,y:-.52,hp:.14,c:.10,cb:-.42,E:[e,h+.02,-.26,1],D:[e,h+.02,.26,1],pE:[a-.22,-1.38,-.13,.9],pD:[a-.02,-1.28,.14,.7]}],[.32,{s:sf-.34,y:h-.42,hp:.14,c:.24,cb:-.25,E:[e,h+.02,-.26,1],D:[e,h+.02,.26,1],pE:[sf-.36,h-1.34,-.12,.95],pD:[sf-.20,h-1.12,.14,.6]}]);
      else{const f=sf-.03,n=Math.max(2,Math.ceil((h-.55)/.34));for(let i=0;i<=n;i++){const u=i/n,y=mix(-.50,h-.40,u),d=i%2,t=.10+.24*u,g=Math.min(h,y+.72),q=k=>Math.min(h+.02,(d===k?g+.16:g-.16)),pe=k=>(d===k?y-.62:y-.88);K.push([t,{s:sf-.33,y,hp:.06,c:.10,ty:d?.08:-.08,cb:-.30,E:[f,q(0),-.20,1],D:[f,q(1),.20,1],pE:[f-.12,pe(1),-.13,.2],pD:[f-.12,pe(0),.13,.2]}]);}}
      return FAZ.sobe(o,H,K);}
  };

  /* ================= COMEÇA, ANDA, ACABA ================= */
  const X=new Float64Array(NC),OS=()=>{const J=P.J;return[P.hips,P.waist,P.torso,P.neck,P.head,P.armL,J.elbowL,J.wristL,P.armR,J.elbowR,J.wristR,P.legL,J.kneeL,J.ankleL,P.legR,J.kneeR,J.ankleR].filter(Boolean);};
  /* A TROCA SEM CORTE: ao entrar e ao sair, a diferença entre a pose de antes e a nova vira um resto que tem posição E velocidade
     e se apaga como mola amortecida. A conta é feita em 89zzq (E.fim), com o corpo já inteiro e ainda sem espelho. */
  const NB_=18,PRE=[0,1].map(()=>({q:Array.from({length:NB_},Q),h:V(),g:V()})),IN={on:0,t:0,w:12,x:Array.from({length:NB_},V),v:Array.from({length:NB_},V),h:V(),hv:V(),g:V(),gv:V()};/* g: onde a raiz do corpo está em relação ao jogador; quem nada tem a raiz recuada, porque o corpo vai deitado */const raiz=o=>o.set(P.g.position.x-player.pos.x,P.g.position.y,P.g.position.z-player.pos.z),poeRaiz=o=>P.g.position.set(player.pos.x+o.x,o.y,player.pos.z+o.z);let preT=.016,pede=0;
  const ossos=()=>[...OS(),P.g],anota=dt=>{const a=PRE.pop();PRE.unshift(a);ossos().forEach((b,i)=>a.q[i].copy(b.quaternion));a.h.copy(P.hips.position);raiz(a.g);preT=Math.max(.004,dt);};
  const iq=Q(),jq=Q(),iq2=Q(),v1_=V(),giro=(n,a,o)=>{iq.copy(n).invert().multiply(a);if(iq.w<0){iq.x=-iq.x;iq.y=-iq.y;iq.z=-iq.z;iq.w=-iq.w;}const s=hyp(iq.x,iq.y,iq.z),k=s<1e-6?2:2*Math.atan2(s,iq.w)/s;return o.set(iq.x*k,iq.y*k,iq.z*k);};
  const guarda=(w=12)=>{pede=w;};
  /* nos dois primeiros quadros o corpo segue no embalo que trazia; aí já se sabe para onde vai a pose nova e com que velocidade, e a mola começa */
  const ALV={q:Array.from({length:NB_},Q),h:V(),g:V()},rg=V(),rv=V(),teto=(v,m)=>{const l=v.length();return l>m?v.multiplyScalar(m/l):v;};const vH=V(),vG=V();const VEL=Array.from({length:NB_},V);
  const soma=(q,v,k)=>{const x=v.x*k,y=v.y*k,z=v.z*k,l=hyp(x,y,z);if(l>1e-5){const s=Math.sin(l/2)/l;q.multiply(jq.set(x*s,y*s,z*s,Math.cos(l/2)));}return q;};
  const inercia=dt=>{const L=ossos(),H=P.hips.position;
    if(pede){const[a,b]=PRE;IN.w=pede;pede=0;IN.on=0;raiz(rg);if(!(a.g.distanceTo(rg)<1.6))return;IN.on=1;
      L.forEach((o,i)=>{ALV.q[i].copy(o.quaternion);teto(giro(b.q[i],a.q[i],VEL[i]).divideScalar(preT),7);o.quaternion.copy(soma(a.q[i].clone(),VEL[i],dt));});
      ALV.h.copy(H);ALV.g.copy(rg);teto(vH.copy(a.h).sub(b.h).divideScalar(preT),1.5);teto(vG.copy(a.g).sub(b.g).divideScalar(preT),2.5);H.copy(a.h).addScaledVector(vH,dt);poeRaiz(rg.copy(a.g).addScaledVector(vG,dt));return;}
    if(!IN.on)return;
    if(IN.on===1){const a=PRE[0];IN.on=2;IN.t=0;L.forEach((o,i)=>{teto(giro(ALV.q[i],o.quaternion,rv).divideScalar(dt),2.5);iq2.copy(o.quaternion);o.quaternion.copy(soma(a.q[i].clone(),VEL[i],dt));giro(iq2,o.quaternion,IN.x[i]);IN.v[i].copy(VEL[i]).sub(rv);});
      rv.copy(H).sub(ALV.h).divideScalar(dt);teto(rv,1.5);v1_.copy(H);H.copy(a.h).addScaledVector(vH,dt);IN.h.copy(H).sub(v1_);IN.hv.copy(vH).sub(rv);raiz(rg);teto(rv.copy(rg).sub(ALV.g).divideScalar(dt),2.5);IN.g.copy(a.g).addScaledVector(vG,dt);IN.gv.copy(vG).sub(rv);poeRaiz(IN.g);IN.g.sub(rg);return;}
    IN.t+=dt;const t=IN.t,w=IN.w,e=Math.exp(-w*t);if(w*t>11){IN.on=0;return;}
    L.forEach((o,i)=>{const x=IN.x[i],v=IN.v[i];rv.copy(v).addScaledVector(x,w).multiplyScalar(t).add(x);soma(o.quaternion,rv,e);});
    for(const k of['x','y','z'])H[k]+=(IN.h[k]+(IN.hv[k]+w*IN.h[k])*t)*e;raiz(rg);poeRaiz(rg.addScaledVector(rv.copy(IN.gv).addScaledVector(IN.g,w).multiplyScalar(t).add(IN.g),e));};
  /* o escudo passa a morar nas costas enquanto dura a subida: preso ao pulso, ele voaria com a mão */
  let esc=null;const escA=V(),escQ=Q(),COS=V(.02,.10,-.125),COQ=Q().setFromEuler(new THREE.Euler(0,-PI/2,0)),escS=V();
  const escVai=()=>{const e=P.shield;if(esc||!e||!e.parent||e.parent===P.torso)return;P.torso.updateWorldMatrix(true,false);e.updateWorldMatrix(true,false);M.copy(P.torso.matrixWorld).invert().multiply(e.matrixWorld).decompose(escA,escQ,escS);
    if(e.userData.fora){e.position.copy(e.userData.casa);e.quaternion.copy(e.userData.giro);e.userData.fora=0;}esc={p:e.parent,v:e.position.clone(),q:e.quaternion.clone()};P.torso.add(e);e.position.copy(escA);e.quaternion.copy(escQ);};
  const escVolta=()=>{if(!esc)return;const e=P.shield;if(e.parent===P.torso){esc.p.add(e);e.position.copy(esc.v);e.quaternion.copy(esc.q);}esc=null;if(V8.arma&&V8.arma.escudoCostas)V8.arma.escudoCostas();};
  const comeca=o=>{const H=HB(),p=player.pos,N=V8.nado;guarda();if(o.tipo!=='agua')escVai();
    if(o.tipo==='agua'){o.yb=clamp(P.g.position.y+H-o.y0,-1.1,.1);N.d=0;N.quer=false;N.vy=0;}
    const lento=(pesado()?1.30:1)*(demais()?1.2:1)*mix(1.18,1,clamp(player.st/(player.maxSt*.4),0,1));
    let T={mureta:.90+.24*o.h,parede:1.26+.46*o.h,sobe:.96+.46*o.h,agua:1.60+.32*Math.max(0,o.h)+(o.h>E.maxAgua?1:0)}[o.tipo]*lento;
    /* quem vem andando entra no gesto com a velocidade que trazia, e sai dele já no passo */const m_=moveDir(),vel=Math.max(0,player.vel.x*o.dx+player.vel.z*o.dz),v0=vel,v1=m_.mag>.1&&m_.x*o.dx+m_.z*o.dz>.5?clamp(vel*.45,1.5,2.6):0;/* quem vinha correndo sai mais solto */
    o.arma=!!(V8.arma&&V8.arma.st==='mao'&&P.sword&&P.sword.visible);const K=FAZ[o.tipo](o,H),a0=K[1][1].s,ch=v0>1&&a0>.03?clamp(2.2*a0/v0/(K[1][0]*T),.40,1):1;T*=(1-K[1][0]*(1-ch))/.92;
    Object.assign(E,{on:1,tipo:o.tipo,o,t:0,u:0,T,x:p.x,z:p.z,yaw:Math.atan2(o.dx,o.dz),H,fn:curva(K,v0*T,v1*T,ch),s1:K[K.length-1][1].s,v0,v1,agua:o.tipo==='agua'?o.y0:null,hp:player.hp,s0:0,cam:[E.camY??P.g.position.y,o.y0+o.y1],
      v:hyp(player.vel.x,player.vel.z),uma:o.tipo==='mureta',ult:{tipo:o.tipo,h:+o.h.toFixed(2),T:+T.toFixed(2)}});
    /* o que a velocidade de chegada passar da que a pose pede se gasta nos primeiros instantes, sem freada */E.fn(.012,X);E.dv=E.v0>1?clamp(E.v0-X[0]/(.012*E.T),0,3.2):0;
    /* a esquerda firma a mureta; para o resto as duas mãos se soltam */
    E.gesto=E.uma?null:{d:{dur:.60}};V8.agachado=false;player.blocking=player.charging=false;V8.aponta=false;V8.pulo=0;
    if(o.tipo==='agua'){som('splash',.32,1.15);if(N.st!==undefined)N.st=Math.max(0,N.st-6);}else som('asas',.10,.7);return true;};
  let tS=9;/* tempo desde a saída: o passo volta aos poucos */
  const larga=()=>{E.on=0;E.agua=null;E.gesto=null;escVolta();};
  /* golpe antes de o corpo passar do topo derruba: volta para onde estava, que é chão firme ou água */
  const cai=()=>{const o=E.o,y=P.g.position.y-o.y0,ag=o.tipo==='agua';larga();player.pos.x=E.x;player.pos.z=E.z;player.vel.set(0,0,0);guarda();E.ult.caiu=1;if(ag)som('splash',.4,.95);else if(V8.salto&&y>.25)V8.salto.cai(Math.min(y,o.h));};
  const anda=dt=>{const o=E.o,p=player.pos,u0=E.u;
    if(player.dead||transitioning||sela()||player.zone!=='vila'||hyp(p.x-(E.x+o.dx*E.s0),p.z-(E.z+o.dz*E.s0))>2.5){if(player.dead){/* quem morre ali cai do lado em que está o corpo */const s=E.s0>o.sb?o.s1:0;p.x=E.x+o.dx*s;p.z=E.z+o.dz*s;}return larga();}
    if(player.hurtT>.1&&player.hp<E.hp&&E.u<.45)return cai();E.hp=player.hp;
    E.t+=dt;const u=E.u=Math.min(1,E.t/E.T);E.fn(u,X);if(E.dv>0){const k=E.t*Math.exp(-18*E.t)*(1-u);X[0]+=E.dv*k;}E.s0=X[0];p.x=E.x+o.dx*X[0];p.z=E.z+o.dz*X[0];player.vel.set(0,0,0);let g=E.yaw-player.yaw;g-=2*PI*Math.round(g/2/PI);player.yaw=u>.12?E.yaw:player.yaw+g*Math.min(1,dt*16);
    player.blocking=player.charging=false;V8.aponta=false;player.rollT=0;V8.pulo=0;
    const passa=x=>u0<x&&u>=x,md=E.tipo==='agua'||V8.lagoa2&&terrainAt('vila',p.x,p.z).name==='tábua';
    if(passa(.18))som(md?'pier':'queda',.16,1.5);if(passa(.60)&&E.tipo!=='mureta')som(md?'pier':'queda',.20,1.25);if(passa(E.tipo==='mureta'?.78:.88)){som(md?'pier':'queda',.26,1.1);if(!md)V8.poeira(p.x,p.z,3);}
    if(E.agua!==null&&V8.particula&&u<.75&&Math.random()<dt*26)for(const s of[-1,1])V8.particula(p.x+s*.2,P.g.position.y+.75,p.z,{l:.5,v:[s*.2,-.3,0],g:9,s:.02,a:.4*(.25+.75*(1-(dayCycle.darkness||0))),c:[.62,.68,.68]});
    if(u>=1){const N=V8.nado,ag=E.agua!==null,m=moveDir();E.camY=o.y0+o.y1;larga();if(p.sal)p.sal.em=0;if(p.hra)p.hra.em=0;player.swimming=false;tS=0;{/* o que sobrou do quadro já é passo */const r=Math.min(.05,E.t-E.T)*E.v1;p.x+=o.dx*r;p.z+=o.dz*r;}if(m.mag>.1){const v=Math.max(.6,E.v1*.9);player.vel.x=m.x*v;player.vel.z=m.z*v;}if(ag){V8.wet=Math.max(V8.wet||0,.8);/* o nado acaba aqui, sem voltar a deitar o corpo; a espada sai do lugar dela, não aparece na mão */N.on=false;N.w=N.d=0;const A=V8.arma;if(A&&A.st==='mao'){A.u=0;A.alvo=1;A.dur=.95;A.som=0;if(A.escudoCostas)A.escudoCostas();}}guarda();}};

  /* ---- a tecla ---- */
  const rumo=()=>{const m=moveDir();if(m.mag>.1&&(m.x||m.z)){const l=hyp(m.x,m.z);return[m.x/l,m.z/l];}const y=V8.fp>.5?camYaw:player.yaw;return[Math.sin(y),Math.cos(y)];};
  const pode=()=>started&&!player.dead&&!transitioning&&player.zone==='vila'&&!sela()&&!V8.cena&&!V8.carga&&player.atkT<=0&&player.rollT<=0&&player.healT<=0&&!(V8.esquiva&&V8.esquiva.on)&&!(V8.fazendo&&V8.fazendo())&&!(V8.capturado&&V8.capturado())&&!(V8.trapaca&&V8.trapaca.fly);
  E.tenta=()=>{if(E.on)return true;if(!pode())return false;const N=V8.nado;if(N&&N.on)return E.daAgua();if(player.swimming||noAr())return false;
    const o=olha(...rumo());if(!o||o.alto)return false;
    const c=(o.tipo==='mureta'?7:12)*ARMORS[player.armor].stam;if(player.st<c){flashPrompt('Sem fôlego.');return true;}
    if(demais()&&o.h>1){flashPrompt('Peso demais para escalar.');return true;}
    player.st-=c;return comeca(o);};
  E.daAgua=(dx,dz,lim=E.maxAgua)=>{const N=V8.nado;if(E.on)return true;if(!pode()||!N||!N.on||N.d>.45)return false;if(dx===undefined)[dx,dz]=rumo();const o=olhaAgua(dx,dz,lim);return o?comeca(o):false;};
  E.olha=()=>{const N=V8.nado;return N&&N.on?olhaAgua(...rumo(),E.maxAgua):olha(...rumo());};E.solta=larga;E.FAZ=FAZ;

  /* enquanto sobe, a mão não faz outra coisa, e parede nenhuma empurra o corpo */
  const _co=collide;collide=function(pos,r,zone){if(E.on&&pos===player.pos)return;return _co(pos,r,zone);};
  {const f=tryAttack;tryAttack=function(...a){if(!E.on)return f.apply(this,a);};}{const f=tryRoll;tryRoll=function(...a){if(!E.on)return f.apply(this,a);};}{const f=tryParry;tryParry=function(...a){if(!E.on)return f.apply(this,a);};}
  {const f=tryHeal;tryHeal=function(...a){if(!E.on)return f.apply(this,a);};}{const f=tryRest;tryRest=function(...a){if(!E.on)return f.apply(this,a);};}{const f=V8.faz;V8.faz=function(...a){if(!E.on)return f.apply(this,a);};}

  /* ================= ESCADA ================= */
  /* w: quanto há de escada · sobe: 1 subindo, -1 descendo · off: quanto o corpo desenhado está acima do piso cru */
  const D=V8.degrau={w:0,sobe:0,off:0};let tD=0,al=0,resD=0,bA=null,pA=[0,0],zA='',ddx=0,ddz=1;const PES=[{},{}];let dPe=.016,rampa=0,custo=0,VJ=null,vx=0,vz=0,tV=0;const VISTO=new Map();
  /* em muita escada o piso é uma rampa por baixo dos degraus desenhados: ali o pé pergunta à malha onde está o degrau */
  const visto=(x,z,y)=>{if(!rampa||player.zone!=='vila')return y;const k=Math.round(x*12)+','+Math.round(z*12),g=VISTO.get(k);if(g!==undefined)return Math.abs(g-y)<.4?g:y;if(!VJ||tV<=0||hyp(x-vx,z-vz)>2.6){VJ=junta(x,z,4);vx=x;vz=z;tV=3;}
    const A=corte(VJ,x,z-.04,0,1,y,-.30,.32,.08,UM);let h=-9;for(let i=1;i<A.length;i+=2)if(A[i]<=.32&&A[i]>h)h=A[i];const r=h>-.30?y+h:y;if(VISTO.size>400)VISTO.clear();VISTO.set(k,r);return r;};
  const mede=()=>{const p=player.pos,v=hyp(player.vel.x,player.vel.z);if(v>.4){ddx=player.vel.x/v;ddz=player.vel.z/v;}/* quem vai depressa olha mais longe */const e=1+Math.min(.6,v*.1),H=[];for(let i=-4;i<=9;i++)H.push(chao(p.x+ddx*i*.1*e,p.z+ddz*i*.1*e));
    let salto=0;for(let i=1;i<H.length;i++)salto=Math.max(salto,Math.abs(H[i]-H[i-1]));const inc=(H[13]-H[1])/1.2/e,obra=player.zone!=='vila'||H[4]-groundH(p.x,p.z)>.05||H[11]-groundH(p.x+ddx*.7,p.z+ddz*.7)>.05;
    /* degrau alto demais num salto só é beira ou mureta, não escada */al=salto<.62&&Math.abs(inc)>.20&&Math.abs(inc)<1.6&&(salto>.09||obra)?1:0;if(al){D.sobe=Math.sign(inc);custo=inc>0?Math.min(.40,.10+inc*.40):Math.min(.36,.04-inc*.38);rampa=obra&&salto<.09?1:0;}};
  const degrau=dt=>{const p=player.pos,fora=E.on||noAr()||player.swimming||player.dead||sela()||V8.cena||(V8.trapaca&&V8.trapaca.fly)||V8.capturado&&V8.capturado()||V8.salto&&V8.salto.prep>0,cru=chao(p.x,p.z);
    if(fora){D.w=Math.max(0,D.w-dt*5);D.off=0;bA=null;al=0;return;}
    dPe=dt;if((tD-=dt)<=0){tD=.06;mede();}D.w=clamp(D.w+(al?dt*8:-dt*5),0,1);if(tV>0)tV-=dt;if(!al&&D.w<=0&&VJ){VJ=null;VISTO.clear();}
    let base=cru;if(D.w>.001){let s=0;/* perto pesa mais que longe: a subida começa e acaba em curva, não em quina */for(let i=-5;i<=5;i++)s+=(6-Math.abs(i))*clamp(chao(p.x+ddx*i*.12,p.z+ddz*i*.12),cru-.6,cru+.6);base=mix(cru,s/36,ss(0,1,D.w));}
    /* o que a base saltar além do que o passo explica vira um resto que se apaga: nenhum degrau solto dá tranco */
    const mv=hyp(p.x-pA[0],p.z-pA[1]);if(bA===null||zA!==player.zone||!(mv<=1.6)||!isFinite(base+bA+resD))resD=0;else{const d=base-bA,m=mv*mix(.45,1.05,D.w)+.012;if(Math.abs(d)>m)resD=clamp(resD-(d-Math.sign(d)*m),-.55,.55);}
    resD*=Math.exp(-dt*7);if(Math.abs(resD)<.002)resD=0;bA=base;pA=[p.x,p.z];zA=player.zone;D.off=clamp(base-cru+resD,-.55,.55);P.g.position.y+=D.off;};
  /* o pé (chamado pela passada, 50-andar): no apoio fica no degrau em que pousou; no ar vai do degrau que deixou ao que vai pisar */
  D.pe=(i,apoio,q,wx,wz,lx,lz,gy,sc)=>{const F=PES[i],w=ss(0,1,D.w);if(apoio){if(!F.ap){F.ap=1;F.y=visto(wx,wz,chao(wx,wz));F.q=0;if(F.v===undefined)F.v=F.y;}/* se o degrau não é bem o que se esperava, o pé termina de assentar em vez de estalar */F.v+=(F.y-F.v)*(1-Math.exp(-dPe*22));return[clamp((F.v-gy)/sc,-.62,.62),0,0,w];}
    if(F.ap||F.y===undefined){F.ap=0;F.y0=F.v===undefined?chao(wx,wz):F.v;F.q=0;}/* onde vai pisar: visto ao sair e de novo a meio do passo */if(!F.q||F.q<2&&q>.55){F.q=q>.55?2:1;F.al=visto(lx,lz,chao(lx,lz));if(F.q<2||F.as===undefined)F.as=F.al;}F.as+=(F.al-F.as)*(1-Math.exp(-dPe*24));const al_=F.as,s=al_-F.y0,k=s>0?ss(0,.55,q):ss(.40,1,q),alto=Math.max(0,s)*.35*Math.sin(PI*Math.min(1,q*1.15))+.05*Math.sin(PI*q);F.y=al_;F.v=mix(F.y0,al_,k);return[clamp((F.v-gy)/sc,-.62,.75),alto/sc,s<-.04?.38*ss(.45,1,q):0,w];};
  D.solta=()=>{for(const F of PES)F.ap=F.y=F.q=F.v=undefined;};
  /* o chão que o passo vê: escada custa como a ladeira já custava */
  const _ta=terrainAt;terrainAt=function(zn,x,z){const t=_ta(zn,x,z);const sai=tS<.45?mix(.28,1,ss(0,.45,tS)):1;return(D.w>.02||sai<1)&&t&&x===player.pos.x&&z===player.pos.z&&!E.on?{...t,speed:t.speed*(1-D.w*custo)*sai}:t;};

  /* ================= RELÓGIO ================= */
  let tA=0,nA=0,tH=0,px=0,pz=0,dica=false;try{dica=!!JSON.parse(localStorage.getItem('barathrum.dicas')||'{}').escalar;}catch(e){}
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);if(!started||!(dt>0))return;dt=Math.min(dt,.05);if(tS<9)tS+=dt;if(E.on)anda(dt);else{E.agua=null;const N=V8.nado,m=moveDir();
      /* nadando contra a beira por um instante, o corpo sobe sozinho */
      if(N&&N.on&&N.d<.4&&m.mag>.5){if((tA-=dt)<=0){tA=.12;const o=pode()&&olhaAgua(...rumo(),E.maxAgua);nA=o&&o.sf<.95?nA+1:0;if(nA>2){nA=0;comeca(o);}}}else nA=0;
      /* quem fica empurrando uma mureta aprende a tecla, uma vez só */
      if(!dica&&!player.swimming&&player.zone==='vila'&&m.mag>.5){tH=hyp(player.pos.x-px,player.pos.z-pz)<dt*1.2?tH+dt:0;if(tH>.5){tH=-3;const o=pode()&&olha(...rumo());if(o&&!o.alto){dica=true;dicaUmaVez('escalar',V8.tecla('pular')+' passa por cima de mureta e parede baixa.');}}}px=player.pos.x;pz=player.pos.z;}
    degrau(dt);if(D.w<=0)D.solta();};

  const eu=new THREE.Euler(),q1=Q(),q2=Q(),v1=V();
  const pose=dt=>{if(esc){const k=ss(0,.24,E.t);P.shield.position.lerpVectors(escA,COS,k);P.shield.quaternion.copy(escQ).slerp(COQ,k);}const o=E.o,sc=P.g.scale.y||1,m=P.m8,J=P.J,c0=CH.length,LL=-(m.knee+m.ankle),AH=m.hips+m.leg[1]-LL,x=X,e=ss(0,.34,E.t);
    P.g.position.set(player.pos.x,o.y0+x[1]-E.H,player.pos.z);P.g.rotation.set(0,player.yaw,0);P.hips.position.set(0,m.hips,0);
    q1.setFromEuler(eu.set(x[2],x[4]*.4,0));P.hips.quaternion.copy(q1);q2.copy(q1).invert();const sR=x[0],yR=x[1]-E.H,W=k=>[x[c0+k*4+2]/sc,(x[c0+k*4+1]-yR)/sc,(x[c0+k*4]-sR)/sc,x[c0+k*4+3]],firme=w=>ss(0,1,Math.min(1,w/.9));
    for(const s of[0,1]){const[l,y,z,pt]=W(2+s);v1.set(l,y+AH,z).sub(P.hips.position).applyQuaternion(q2);v1.x-=(s?1:-1)*m.leg[0];v1.y-=m.leg[1];V8.perna(s?P.legR:P.legL,s?J.kneeR:J.kneeL,s?J.ankleR:J.ankleL,v1,-m.knee,-m.ankle,pt,x[2]);}
    P.waist.quaternion.setFromEuler(eu.set(x[3]*.42,x[4]*.3,0));P.torso.quaternion.setFromEuler(eu.set(x[3]*.58,x[4]*.5,0));const olhar=clamp(-(x[2]+x[3])*.32+x[5]*.5,-.62,.5);if(P.neck)P.neck.quaternion.setFromEuler(eu.set(olhar,0,0));P.head.quaternion.setFromEuler(eu.set(olhar,0,0));
    V8.moldura();for(const s of[0,1]){const[l,y,z,w]=W(s);/* mão à frente: cotovelo para fora e para baixo; mão que ficou para trás do ombro: cotovelo para fora, senão ele viraria do avesso ao passar por cima dela */const tr=ss(.25,-.20,z-x[3]*.45);V8.braco(s,l,y,z,firme(w)*e,mix(-.2,-.9,ss(.45,1,w)),mix(.7,1,tr),mix(-.6,.35,tr),mix(-.6,.25,tr),.13);}P.g.updateMatrixWorld(true);};
  const _pa=V8.poseAll;V8.poseAll=function(dt){_pa(dt);if(!(dt>0))return;dt=Math.min(dt,.05);
    if(E.on){if(E.t>0)pose(dt);return;}
    const S=P.gs;if(D.w>.01&&S&&!player.dead&&player.rollT<=0){const k=ss(0,1,D.w)*ss(.2,1.5,S.v);if(D.sobe>0){P.waist.rotateX(.10*k);P.torso.rotateX(.05*k);if(P.neck)P.neck.rotateX(-.05*k);}else{P.waist.rotateX(-.05*k);if(P.neck)P.neck.rotateX(.16*k);}}};
  /* chamado pelo corpo vivo (89zzq) depois do peso, da inércia e do punho dele, e antes do espelho: assim a troca cobre também o que ele soma */
  E.fim=dt=>{if(player.dead||sela()||player.rollT>0&&!E.on){pede=0;IN.on=0;}else if(!E.on||E.t>0)inercia(dt);anota(dt);};
  /* a câmera não segue a bacia: vai da altura e do lugar de antes aos de depois numa curva só. Na escada ela vem atrás do corpo por uma mola */
  const cF={on:0,y:0,v:0};
  const _tc=V8.tickCam;V8.tickCam=function(dt){const g=P.g.position,p=player.pos,y=g.y,x0=p.x,z0=p.z;
    if(E.on&&E.cam){const u=clamp(E.u,0,1),k=u*u*u*(u*(6*u-15)+10);g.y=mix(E.cam[0],E.cam[1],k);
      const T=E.T,a=E.v0*T,b=E.v1*T,u2=u*u,u3=u2*u,s=(u3-2*u2+u)*Math.min(a,3*E.s1)+(3*u2-2*u3)*E.s1+(u3-u2)*Math.min(b,3*E.s1)+Math.max(0,E.v0-3*E.s1/T)*E.t*Math.exp(-6*E.t)*(1-u);p.x=E.x+E.o.dx*s;p.z=E.z+E.o.dz*s;cF.on=0;}
    else{const N=V8.nado;E.camY=N&&N.on?N.nivel-1.20:y;
      if(dt>0&&V8.fp<.01&&!player.dead&&(D.w>.001||cF.on)&&!noAr()&&Math.abs(cF.on?cF.y-y:0)<1.2){if(!cF.on){cF.on=1;cF.y=y;cF.v=0;}const w=15,n=Math.max(1,Math.ceil(dt/.017)),h=dt/n;for(let i=0;i<n;i++){cF.v+=(w*w*(y-cF.y)-2*w*cF.v)*h;cF.y+=cF.v*h;}if(D.w<=0&&Math.abs(cF.y-y)<.004)cF.on=0;g.y=cF.y;}else cF.on=0;}
    _tc(dt);p.x=x0;p.z=z0;if(g.y!==y){g.y=y;P.g.updateMatrixWorld(true);}};
}
