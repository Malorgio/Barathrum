/* ---------- O ESQUELETO DE PELE (pedido de Felipe, 01/01/2027) ----------
   Os 17 ossos de comando (bacia, cintura, tronco, pescoço, cabeça, ombro/cotovelo/pulso, quadril/joelho/tornozelo)
   continuam sendo os únicos que o jogo move: passada, clipes, golpe, gestos e IK não mudam de endereço.
   Entre eles e a malha entram 55 ossos deduzidos, calculados logo antes de desenhar:
     coluna     lombar, dorsal, nuca: metade da dobra de cada junta, para o tronco curvar e não quebrar
     ombro      clavícula e escápula: sobem e avançam com o braço; a mão fica onde estava (o braço é refeito por dois ossos)
     torção     alto do braço e fim do antebraço: a torção se reparte pelo osso em vez de estrangular o ombro e o pulso
     dobra      ombro, cotovelo, punho, virilha, joelho, tornozelo: meia dobra, para a carne não achatar
     mão        cinco dedos de três ossos, polegar oponível; fecham por V8.corpo.ex.uPu (52-rosto), como antes
     pé         artelhos: ficam no chão quando o calcanhar sobe
   Eixos em repouso, iguais aos da raiz: +z frente, +y cima. Um osso deduzido não é Object3D: só tem matrixWorld.
   Ordem, limites e uso de IK: docs/ESQUELETO.md. */
{
  const {clamp,mix,ss}=V8,PI=Math.PI;
  const CTRL=['hips','waist','torso','neck','head','armL','elbowL','wristL','armR','elbowR','wristR','legL','kneeL','ankleL','legR','kneeR','ankleR'];
  const N=[...CTRL,'lombar','dorsal','nuca'],LADO=['clav','escap','ombro','bracoT','cotov','antebT','punho','virilha','joelho','tornoz','artelho'];
  for(const s of'LR')for(const n of LADO)N.push(n+s);for(const s of'LR')for(let f=0;f<5;f++)for(let j=0;j<3;j++)N.push('dedo'+f+j+s);
  const IX={};N.forEach((n,i)=>IX[n]=i);const NB=N.length,CB=5,DEDO=IX.dedo00L;
  const V=()=>new THREE.Vector3(),Q=()=>new THREE.Quaternion();

  /* ================= A MÃO: cinco dedos achados na própria malha =================
     A distância é medida pela pele a partir de cada ponta; as juntas ficam nas proporções da mão humana.
     Os ângulos do punho fechado são lidos do molde de punho que já segurava o cabo: cada falange é o giro rígido que melhor o repete. */
  const MAO=(()=>{const{m:M,P:F,TM}=V8.H.__mb,n=M.length/3,adj=Array.from({length:n},()=>[]);delete V8.H.__mb;
    for(let t=0;t<TM.length;t+=3)for(let e=0;e<3;e++){const a=TM[t+e],b=TM[t+(e+1)%3],l=Math.hypot(M[a*3]-M[b*3],M[a*3+1]-M[b*3+1],M[a*3+2]-M[b*3+2]);adj[a].push([b,l]);adj[b].push([a,l]);}
    const geo=S=>{const D=new Float32Array(n).fill(9);let G=S;for(const s of S)D[s]=0;while(G.length){const H=new Set();for(const a of G)for(const[b,l]of adj[a])if(D[a]+l<D[b]-1e-6){D[b]=D[a]+l;H.add(b);}G=[...H];}return D;};
    const anel=[];for(let i=0;i<n;i++)if(M[i*3+1]>0&&M[i*3+1]<.03)anel.push(i);const Dw=geo(anel),T=[],DT=[];
    for(const i of[...Array(n).keys()].filter(i=>M[i*3+1]<0&&Dw[i]<9).sort((a,b)=>Dw[b]-Dw[a])){if(!adj[i].every(([b])=>Dw[b]<=Dw[i]))continue;const D=geo([i]);if(T.every(t=>D[t]>.03)){T.push(i);DT.push(D);}if(T.length===5)break;}
    if(T.length<5)throw new Error('mão: '+T.length+' dedos');
    /* 0 polegar, 1 indicador, 2 médio, 3 anular, 4 mínimo: do polegar (+z) para fora */
    const or=[0,1,2,3,4].sort((a,b)=>M[T[b]*3+2]-M[T[a]*3+2]),Lh=-Math.min(...T.map(t=>M[t*3+1]));
    const JU=[[.50,.30,.135],[.43,.221,.103],[.485,.25,.112],[.465,.247,.112],[.37,.198,.103]].map(q=>q.map(v=>v*Lh));
    const dono=new Int8Array(n).fill(-1),dis=new Float32Array(n);for(let i=0;i<n;i++){if(M[i*3+1]>-.012)continue;let b=9;or.forEach((t,f)=>{if(DT[t][i]<b){b=DT[t][i];dono[i]=f;dis[i]=b;}});}
    /* pesos: palma, três falanges, com passagem curta em cada junta */
    const peso=new Float32Array(n*4);for(let i=0;i<n;i++){const f=dono[i],o=i*4;if(f<0){peso[o]=1;continue;}const s=dis[i],g=JU[f].map((c,j)=>1-ss(c-(j?.0065:.013),c+(j?.0065:.013),s));peso[o]=1-g[0];peso[o+1]=g[0]*(1-g[1]);peso[o+2]=g[0]*g[1]*(1-g[2]);peso[o+3]=g[0]*g[1]*g[2];}
    const anelJ=JU.map((q,f)=>q.map((c,j)=>{for(let w=.004;w<.03;w+=.002){const L=[];for(let i=0;i<n;i++)if(dono[i]===f&&Math.abs(dis[i]-c)<w)L.push(i);if(L.length>=8)return L;}return[];}));
    const centro=(A,f,j)=>{const a=[9,9,9],b=[-9,-9,-9];for(const i of anelJ[f][j])for(let k=0;k<3;k++){a[k]=Math.min(a[k],A[i*3+k]);b[k]=Math.max(b[k],A[i*3+k]);}return[0,1,2].map(k=>(a[k]+b[k])/2);};
    /* giro rígido de um grupo de pontos (Horn): o quaternion é o autovetor maior, achado por potência */
    const giro=L=>{const a=[0,0,0],b=[0,0,0];for(const i of L)for(let k=0;k<3;k++){a[k]+=M[i*3+k]/L.length;b[k]+=F[i*3+k]/L.length;}const S=[0,0,0,0,0,0,0,0,0];for(const i of L)for(let p=0;p<3;p++)for(let q=0;q<3;q++)S[p*3+q]+=(M[i*3+p]-a[p])*(F[i*3+q]-b[q]);
      const[xx,xy,xz,yx,yy,yz,zx,zy,zz]=S,t=Math.abs(xx)+Math.abs(yy)+Math.abs(zz)+1e-9,K=[[xx+yy+zz,yz-zy,zx-xz,xy-yx],[yz-zy,xx-yy-zz,xy+yx,zx+xz],[zx-xz,xy+yx,yy-xx-zz,yz+zy],[xy-yx,zx+xz,yz+zy,zz-xx-yy]];let v=[1,.1,.1,.1];
      for(let n=0;n<160;n++){const u=K.map((r,i)=>r[0]*v[0]+r[1]*v[1]+r[2]*v[2]+r[3]*v[3]+t*3*v[i]),l=Math.hypot(...u);v=u.map(x=>x/l);}if(v[0]<0)v=v.map(x=>-x);return new THREE.Quaternion(v[1],v[2],v[3],v[0]);};
    const fecha=[];for(let f=0;f<5;f++){let pai=Q();for(let j=0;j<3;j++){const L=[];for(let i=0;i<n;i++)if(dono[i]===f&&peso[i*4+j+1]>.85)L.push(i);const R=L.length>5?giro(L):pai.clone();fecha.push(pai.clone().invert().multiply(R));pai=R;}}
    return{n,dono,peso,centro,fecha};})();
  /* em descanso os dedos já caem um pouco fechados, o mínimo mais que o indicador; fechando, o mínimo vai na frente */
  const SOLTO=[.13,.15,.20,.25,.29];/* cabo fino: acima de 1, só o polegar, o indicador e o médio apertam mais */const FINO=[.5,1,.8,.25,0];

  /* ================= REPARTIR O PESO =================
     A malha nasce com peso nos 17 ossos (40-corpo). Aqui cada vértice passa aos 72, e volta a quatro por vértice. */
  const PARES=s=>{const a=s?IX.armR:IX.armL,l=s?IX.legR:IX.legL,S=s?'R':'L',i=n=>IX[n+S];return{a,e:a+1,w:a+2,l,k:l+1,t:l+2,clav:i('clav'),escap:i('escap'),ombro:i('ombro'),bracoT:i('bracoT'),cotov:i('cotov'),antebT:i('antebT'),punho:i('punho'),virilha:i('virilha'),joelho:i('joelho'),tornoz:i('tornoz'),artelho:i('artelho'),ded:DEDO+(s?15:0)};},LD=[PARES(0),PARES(1)];
  const o=new Float32Array(NB);
  /* tenda: no meio da junta manda o osso de meia dobra; nas beiradas, cada vizinho */
  const par=(p,c,h,u=1)=>{const t=o[p]+o[c];if(o[p]<1e-4||o[c]<1e-4)return;const a=o[c]/t,m=t*(1-Math.abs(2*a-1))*u;o[h]+=m;o[p]-=m/2;o[c]-=m/2;};
  const passa=(de,para,k)=>{const q=o[de]*k;o[para]+=q;o[de]-=q;};
  function reparte(b,M){const{yS,yE,yWr,yN,yT,ax,zb}=M,si=b.si,sw=b.sw,mv=new Map();if(b.dd)for(const q of b.dd)mv.set(q[0],q);
    for(let n=0;n<b.n;n++){const x=b.p[n*3],y=b.p[n*3+1],z=b.p[n*3+2];o.fill(0);for(let i=0;i<4;i++)o[si[n*4+i]]+=sw[n*4+i];
      if(o[4]>.999)continue;
      par(0,1,IX.lombar);par(1,2,IX.dorsal);par(2,3,IX.nuca);
      const pL=o[11]+o[12]+o[13],pR=o[14]+o[15]+o[16];
      for(let s=0;s<2;s++){const L=LD[s],lado=s?1:-1;
        if(o[L.a]+o[L.e]+o[L.w]>1e-4){par(2,L.a,L.ombro);passa(L.a,L.bracoT,1-ss(.20,.85,(yS-y)/(yS-yE)));par(L.a,L.e,L.cotov);par(L.e,L.w,L.punho);passa(L.e,L.antebT,ss(.25,1,(yE-y)/(yE-yWr)));}
        const p=s?pR:pL;if(p>1e-4){const u=ss(.80,1,p/(pL+pR));par(0,L.l,L.virilha,u);par(L.l,L.k,L.joelho,u);par(L.k,L.t,L.tornoz,u);if(o[L.t]>1e-4)passa(L.t,L.artelho,ss(zb-.020,zb+.020,z));}
        /* o que é tronco perto do ombro segue a clavícula; nas costas, a escápula */
        const c=x*lado/ax;if(c>.15&&o[2]>1e-4){const kc=ss(.22,.95,c)*ss(yS-.17,yS,y)*(1-ss(yS+.10,yN+.05,y)),ke=.75*ss(.15,.60,c)*ss(yS-.30,yS-.14,y)*(1-ss(yS-.03,yS+.04,y))*ss(-.01,-.07,z);if(ke>.001)passa(2,L.escap,ke);if(kc>.001)passa(2,L.clav,kc);}}
      const q=mv.get(n);if(q){const[,v,s]=q,L=LD[s>0?1:0],f=MAO.dono[v],w=o[L.w];if(f>=0&&w>0){o[L.w]=w*MAO.peso[v*4];for(let j=0;j<3;j++)o[L.ded+f*3+j]+=w*MAO.peso[v*4+j+1];}}
      /* quatro por vértice: tira o quinto de todos, sem degrau */
      let i0=-1,i1=-1,i2=-1,i3=-1,q5=0;for(let i=0;i<NB;i++){const v=o[i];if(v<=1e-5)continue;if(i0<0||v>o[i0]){q5=i3<0?0:o[i3];i3=i2;i2=i1;i1=i0;i0=i;}else if(i1<0||v>o[i1]){q5=i3<0?0:o[i3];i3=i2;i2=i1;i1=i;}else if(i2<0||v>o[i2]){q5=i3<0?0:o[i3];i3=i2;i2=i;}else if(i3<0||v>o[i3]){q5=i3<0?0:o[i3];i3=i;}else if(v>q5)q5=v;}
      let t=0;const I=[i0,i1,i2,i3];for(let i=0;i<4;i++){const w=I[i]<0?0:o[I[i]]-q5;si[n*4+i]=Math.max(0,I[i]);sw[n*4+i]=w;t+=w;}if(t<1e-5){sw[n*4]=1;t=1;}for(let i=0;i<4;i++)sw[n*4+i]/=t;}}

  /* ================= O OSSO EM REPOUSO ================= */
  const ossoDe=(m,hu,wd)=>{const p=new Float32Array(NB*3),poe=(n,x,y,z=0)=>{const i=IX[n]*3;p[i]=x;p[i+1]=y;p[i+2]=z;};
    const yH=m.hips,yW=yH+m.waist,yT=yW+m.torso,yS=yT+m.arm[1],yN=yT+m.neck,yL=yH+m.leg[1],yK=yL+m.knee,yA=yK+m.ankle,yE=yS+m.elbow,yWr=yE+m.wrist,ax=m.arm[0]*wd,lx=m.leg[0];
    poe('hips',0,yH);poe('waist',0,yW);poe('torso',0,yT);poe('neck',0,yN);poe('head',0,yN+m.head);poe('lombar',0,yW);poe('dorsal',0,yT);poe('nuca',0,yN);
    let z0=-.09,z1=.21;if(hu){z0=9;z1=-9;const P=hu.pes;for(let i=0;i<P.length;i+=3)if(P[i+1]<.06){z0=Math.min(z0,P[i+2]);z1=Math.max(z1,P[i+2]);}}const zb=z0+(z1-z0)*.72;
    const ded=[];if(hu)for(let f=0;f<5;f++)for(let j=0;j<3;j++)ded.push(MAO.centro(hu.mao,f,j));
    for(const[S,s]of[['L',-1],['R',1]]){poe('arm'+S,s*ax,yS);poe('elbow'+S,s*ax,yE);poe('wrist'+S,s*ax,yWr);poe('leg'+S,s*lx,yL);poe('knee'+S,s*lx,yK);poe('ankle'+S,s*lx,yA);
      poe('clav'+S,s*.022,yS+.012,.030);for(const n of['escap','ombro','bracoT'])poe(n+S,s*ax,yS);poe('cotov'+S,s*ax,yE);poe('antebT'+S,s*ax,yWr);poe('punho'+S,s*ax,yWr);poe('virilha'+S,s*lx,yL);poe('joelho'+S,s*lx,yK);poe('tornoz'+S,s*lx,yA);poe('artelho'+S,s*lx,.022,zb);
      for(let f=0;f<5;f++)for(let j=0;j<3;j++){const c=ded[f*3+j]||[0,-.1,0];poe('dedo'+f+j+S,s*(ax+c[0]),yWr+c[1],c[2]);}}
    return{p,zb,medidas:{yS,yE,yWr,yN,yT,ax,zb}};};

  /* ================= DEDUZIR =================
     c: os 17 ossos de comando, na ordem de CTRL. Tudo é conta local do osso pai; só a última multiplicação vai ao mundo. */
  const I=Q(),q1=Q(),q2=Q(),q3=Q(),q4=Q(),qa=Q(),qf=Q(),qw=Q(),qr=Q(),qc=Q(),v1=V(),v2=V(),v3=V(),v4=V(),v5=V(),v6=V(),d0=V(),um=new THREE.Vector3(1,1,1),DN=new THREE.Vector3(0,-1,0),EX=new THREE.Vector3(1,0,0),EY=new THREE.Vector3(0,1,0),EZ=new THREE.Vector3(0,0,1),ml=new THREE.Matrix4(),mi=new THREE.Matrix4();
  const filho=(W,pai,p,q)=>{ml.compose(p,q,um);W.multiplyMatrices(pai,ml);},meia=(q,t=.5)=>q1.copy(I).slerp(q,t);
  const deduz=(r)=>{const{c,B}=r,W=i=>B[i].matrixWorld,ex=r.k&&r.k.ex;
    filho(W(IX.lombar),c[0].matrixWorld,c[1].position,meia(c[1].quaternion));filho(W(IX.dorsal),c[1].matrixWorld,c[2].position,meia(c[2].quaternion));filho(W(IX.nuca),c[2].matrixWorld,c[3].position,meia(c[3].quaternion));
    const Mt=c[2].matrixWorld,p=r.p;
    for(let s=0;s<2;s++){const L=LD[s],lado=s?1:-1,arm=c[L.a],el=c[L.e],wr=c[L.w],l1=el.position.length(),l2=wr.position.length();
      /* ---- clavícula: sobe com o braço, avança com ele, recua quando ele vai atrás ---- */
      qa.copy(arm.quaternion);qf.copy(qa).multiply(el.quaternion);const d=v1.copy(DN).applyQuaternion(qa),e=Math.acos(clamp(-d.y,-1,1)),f=v2.copy(DN).applyQuaternion(qf);
      const so=.40*ss(.45,2.75,e)+(r.k&&r.k.ombroAlto||0),av=clamp(.24*Math.max(0,d.z)-.17*Math.max(0,-d.z)+.12*Math.max(0,-d.x*lado)*ss(.3,1,e),-.2,.34);
      qc.setFromAxisAngle(EY,-lado*av).multiply(q2.setFromAxisAngle(EZ,lado*so));
      const ci=L.clav*3,pv=v3.set(p[ci],p[ci+1]-p[7],p[ci+2]),S0=arm.position,S1=v4.copy(S0).sub(pv).applyQuaternion(qc).add(pv);
      /* ---- a mão não sai do lugar: o braço é refeito do ombro novo até o mesmo pulso ---- */
      const E0=v5.copy(S0).addScaledVector(d,l1),H=v6.copy(E0).addScaledVector(f,l2);let h=d0.copy(H).sub(S1),dd=h.length();const mx=(l1+l2)*.99999;if(dd>mx){S1.addScaledVector(h,(dd-mx)/dd);h.copy(H).sub(S1);dd=mx;}h.normalize();
      const po=E0.sub(S1);po.addScaledVector(h,-po.dot(h));if(po.lengthSq()<1e-8)po.set(lado*.3,-.2,-1).addScaledVector(h,-po.dot(h));po.normalize();const ca=clamp((l1*l1+dd*dd-l2*l2)/(2*l1*dd),-1,1),sa=Math.sqrt(1-ca*ca);
      const u=po.multiplyScalar(l1*sa).addScaledVector(h,l1*ca),f1=H.sub(S1).sub(u).normalize();u.normalize();
      qa.premultiply(q2.setFromUnitVectors(d,u));qr.copy(qf).premultiply(q3.setFromUnitVectors(f,f1));/* giro total do pulso, no tronco */qw.copy(qf).multiply(wr.quaternion);
      q4.copy(qa).invert().multiply(qr);
      filho(W(L.clav),Mt,pv,qc);filho(W(L.escap),Mt,S1,q2.copy(qc).multiply(q3.setFromAxisAngle(EZ,lado*.16*ss(.5,2.6,e))));
      filho(W(L.a),Mt,S1,qa);filho(W(L.e),W(L.a),el.position,q4);
      /* balanço sem torção: o alto do braço acompanha a direção, não o giro em torno de si */
      q2.setFromUnitVectors(DN,u);filho(W(L.bracoT),Mt,S1,q3.copy(q2).slerp(qa,.15));
      q3.copy(qc).slerp(q2,.5);filho(W(L.ombro),Mt,S1,q3);
      filho(W(L.cotov),W(L.a),v3.copy(el.position).addScaledVector(EZ,-.006*Math.sin(Math.min(1.57,2*Math.acos(Math.min(1,Math.abs(q4.w)))))),meia(q4));
      /* ---- a torção do pulso entra aos poucos no antebraço ---- */
      q3.copy(qr).invert().multiply(qw);if(q3.w<0)q3.set(-q3.x,-q3.y,-q3.z,-q3.w);const tl=Math.hypot(q3.y,q3.w)||1;q2.set(0,q3.y/tl,0,q3.w/tl);q4.copy(I).slerp(q2,.72);filho(W(L.antebT),W(L.e),wr.position,q4);q4.slerp(q3,.5);filho(W(L.punho),W(L.e),wr.position,q4);
      /* ---- dedos ---- */
      const Mw=wr.matrixWorld,g=ex?(s?ex.uPu.value.y:ex.uPu.value.x):0,wi=L.w*3;for(let k=0;k<5;k++){const a=SOLTO[k],t=clamp(a+(1-a)*clamp(g*(1+.10*(k-1))+.06*(k-2)*g*(1-g)*4,0,1),0,1)+Math.max(0,g-1)*FINO[k];let pai=Mw,b=wi;for(let j=0;j<3;j++){const i=L.ded+k*3+j,o3=i*3,F=MAO.fecha[k*3+j];v3.set(p[o3]-p[b],p[o3+1]-p[b+1],p[o3+2]-p[b+2]);if(s)q2.copy(F);else q2.set(F.x,-F.y,-F.z,F.w);filho(W(i),pai,v3,q3.copy(I).slerp(q2,t));pai=W(i);b=o3;}}
      /* ---- perna ---- */
      const le=c[L.l],kn=c[L.k],an=c[L.t];filho(W(L.virilha),c[0].matrixWorld,le.position,meia(le.quaternion));const kx=Math.min(1.57,2*Math.acos(Math.min(1,Math.abs(kn.quaternion.w))));filho(W(L.joelho),le.matrixWorld,v3.copy(kn.position).addScaledVector(EZ,.003*Math.sin(kx)),meia(kn.quaternion));filho(W(L.tornoz),kn.matrixWorld,an.position,meia(an.quaternion));
      /* ---- artelhos: o calcanhar sobe, a ponta fica no chão ---- */
      const Ma=an.matrixWorld,ai=L.artelho*3,ti=L.t*3;v3.set(p[ai]-p[ti],p[ai+1]-p[ti+1],p[ai+2]-p[ti+2]);mi.copy(r.raiz?r.raiz.matrixWorld:ml.identity()).invert().multiply(Ma);const Em=mi.elements,be=Math.atan2(-Em[9],Math.hypot(Em[8],Em[10])),al=v5.copy(v3).applyMatrix4(mi).y;
      filho(W(L.artelho),Ma,v3,q2.setFromAxisAngle(EX,-clamp(be,0,1.0)*(1-.75*ss(.05,.16,al))));}};

  /* ================= PRENDER =================
     comando: os 17 Object3D; raiz: o grupo da pessoa. Devolve ossos para THREE.Skeleton e as inversas do repouso. */
  const VIRT=new Set([5,6,8,9]);
  /* casa de equipamento -> osso e lugar, em metros, no espaço do osso em repouso. Uma peça nova prende aqui e acompanha o corpo. lado: +1 direita, -1 esquerda */
  const CASAS={maoD:['wristR',0,-.09,0],maoE:['wristL',0,-.09,0],costas:['torso',0,.20,-.20],cabeca:['head',0,.12,0],diadema:['head',0,.17,0],armadura:['torso',0,.15,0],luvas:['punhoR','punhoL'],botas:['ankleR','ankleL'],capa:['torso',0,.30,-.13],cinto:['waist',0,-.02,0],periapto:['torso',0,.20,.17],anel1:['dedo30R',0,-.014,0],anel2:['dedo30L',0,-.014,0]};
  V8.esq72={N,IX,NB,CASAS,
    /* matriz no mundo do lugar de uma casa; a tela e as peças de fora usam esta, nunca o índice do osso */
    casa(k,n,out=new THREE.Matrix4()){const c=CASAS[n],B=k.body.skeleton.bones[IX[c[0]]];out.copy(B.matrixWorld);return typeof c[1]==='number'?out.multiply(ml.makeTranslation(c[1],c[2],c[3])):out;},
    MAO,reparte,ossoDe,
    prende(c,raiz,k,m,hu,wd){const{p}=ossoDe(m,hu,wd),B=[],inv=[];for(let i=0;i<NB;i++){B.push(i<17&&!VIRT.has(i)?c[i]:{matrixWorld:new THREE.Matrix4(),deduzido:N[i]});inv.push(new THREE.Matrix4().makeTranslation(-p[i*3],-p[i*3+1],-p[i*3+2]));}return{r:{c,raiz,k,B,p},inv};},
    /* um esqueleto do three que deduz antes de mandar à placa */
    esqueleto(r,inv){const s=new THREE.Skeleton(r.B,inv),_u=s.update;s.r=r;s.update=function(){deduz(this.r);_u.call(this);};return s;},deduz};
}
