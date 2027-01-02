/* ---------- A CABEÇA NO CORPO (pedido de 01/01/2027) ----------
   As cabeças são de V8.rostos (docs/ROSTOS.md); aqui elas entram no esqueleto de 72 ossos.
   escala    a cabeça foi medida para uma pessoa de 1,85 m: cresce com a altura do corpo
   pescoço   a barra da malha pousa na pele do corpo, por raio a partir do eixo do pescoço, e herda os pesos dela: as duas dobram juntas
   cor       a pele do corpo usa a mesma conta de V8.rostos.tinge (sp.peleHex, em 40-corpo)
   cobertura sob elmo, coifa, gorro ou capuz o cabelo assenta no volume do crânio
   O corpo só perde a cabeça antiga quando a nova já chegou: nunca se vê gente sem cabeça. */
V8.cabeca=(()=>{
  const{ss,clamp}=V8,mix=(a,b,k)=>a+(b-a)*k,/* V8.mix já é o volume do som quando este arquivo carrega (60b-mesa) */BARRA=(y,z,b)=>y+b-Math.min(.075,Math.max(0,-z)*.68);/* altura acima do corte inclinado: baixo na garganta, alto na nuca */
  /* onde a malha do pescoço acaba, em cada cabeça: só conta pele perto do eixo */
  const barra=(p,fio,c)=>{const L=[];for(let i=0;i<fio.length;i++){const x=p[i*3],y=p[i*3+1],z=p[i*3+2];if(fio[i]>.2||y>-.10||Math.hypot(x-c[0],z-c[2])>.085)continue;L.push(y-Math.min(.075,Math.max(0,-z)*.68));}L.sort((a,b)=>a-b);return L.length?-L[Math.floor(L.length*.02)]:.205;};
  const ALT=1.85;const ZO=(oz,olho,hk,e)=>oz+(olho[2]+.010)*hk-.105*e;
  const faixa=b=>Math.min(.105,b-.112);/* a faixa de encaixe para antes da mandíbula */
  /* altura acima da barra de um ponto do pescoço do corpo; ele sobra 4,6 cm por baixo da pele da cabeça e, a partir da barra, recolhe para dentro: em pescoço curto a pele se afasta cedo, e o de baixo furava */
  const acima=(K,y,z,b=R?R.b:.205)=>{const e=K.alto/ALT;return BARRA((y-K.olho[1])*K.hk/e,(z*K.hk+K.oz-ZO(K.oz,K.olho,K.hk,e))/e,b);},fica=(K,y,z,b)=>acima(K,y,z,b)<.046,
    afunda=(K,y,z,b=R?R.b:.205)=>1-.30*ss(.45*faixa(b)*.25,.45*faixa(b)+.008,acima(K,y,z,b));
  /* R: {p,n,fio,v,I} malha de origem; K: o que 40-corpo anota em geometry.userData.pescoco */
  const encaixa=(R,D,K)=>{const{P,Q,T,wT,wP,yHd,oz,hx,hk,olho,alto,medidas,B,coberta,elmo}=K,n=R.v,e=alto/ALT,p=new Float32Array(n*3),N=new Float32Array(n*3),oy=yHd+olho[1]*hk;
    /* superfície do pescoço do corpo: só os triângulos dali */
    const L=[],nv=P.length/3,NO=new Float32Array(nv*3),X=v=>P[v*3]*hx,Y=v=>yHd+P[v*3+1]*hk,Z=v=>oz+P[v*3+2]*hk;
    for(let i=0;i<T.length;i+=3){const[a,b,c]=[T[i],T[i+1],T[i+2]],m=Math.max(Y(a),Y(b),Y(c))-oy;if(m>-.06*e||Math.min(Y(a),Y(b),Y(c))-oy<-.36*e)continue;L.push(a,b,c);
      const u=[X(b)-X(a),Y(b)-Y(a),Z(b)-Z(a)],w=[X(c)-X(a),Y(c)-Y(a),Z(c)-Z(a)],f=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]];for(const v of[a,b,c])for(let k=0;k<3;k++)NO[v*3+k]+=f[k];}
    /* eixo do pescoço do corpo na altura em que o da cabeça foi medido */
    const yC=oy+D.pescoco.c[1]*e;
    /* raio na horizontal, do eixo para fora: devolve distância e mistura dos três cantos. Os triângulos ficam em fatias de 1 cm */
    const F=new Map(),C9=new Float32Array(L.length*3);for(let i=0;i<L.length;i++){C9[i*3]=X(L[i]);C9[i*3+1]=Y(L[i]);C9[i*3+2]=Z(L[i]);}
    for(let i=0;i<L.length;i+=3){const a=C9[i*3+1],b=C9[i*3+4],c=C9[i*3+7];for(let j=Math.floor(Math.min(a,b,c)*100);j<=Math.floor(Math.max(a,b,c)*100);j++){let q=F.get(j);if(!q)F.set(j,q=[]);q.push(i);}}
    const raio=(y,cz,dx,dz)=>{let best=-1,bd=.2,u0=0,u1=0;const q=F.get(Math.floor(y*100));if(!q)return null;for(const i of q){const o=i*3,ya=C9[o+1]-y,yb=C9[o+4]-y,yc=C9[o+7]-y;if((ya<0&&yb<0&&yc<0)||(ya>0&&yb>0&&yc>0))continue;
        const za=C9[o+2]-cz,zb=C9[o+5]-cz,zc=C9[o+8]-cz,a0=C9[o]*dz-za*dx,b0=C9[o+3]*dz-zb*dx-a0,c0=C9[o+6]*dz-zc*dx-a0,ar=b0*(yc-ya)-(yb-ya)*c0;if(Math.abs(ar)<1e-12)continue;
        const w1=(-a0*(yc-ya)+ya*c0)/ar,w2=(-b0*ya+(yb-ya)*a0)/ar,w0=1-w1-w2;if(w0<-1e-4||w1<-1e-4||w2<-1e-4)continue;const d=w0*(C9[o]*dx+za*dz)+w1*(C9[o+3]*dx+zb*dz)+w2*(C9[o+6]*dx+zc*dz);if(d>.012/* a nuca do homem passa a 2,5 cm do eixo */&&d<bd){/* o primeiro de dentro para fora: mais longe já é ombro */bd=d;best=i;u0=w1;u1=w2;}}return best<0?null:[bd,L[best],L[best+1],L[best+2],1-u0-u1,u0,u1];};
    /* na profundidade manda o olho; o pescoço puxa até 1,5 cm para os eixos casarem. O zero da malha fica ~10,5 cm atrás do olho */
    const zO=ZO(oz,olho,hk,e);let zo=zO;{const f=raio(yC,oz-.02,0,1),t=raio(yC,oz-.02,0,-1);if(f&&t&&f[0]<.085)zo=clamp(oz-.02+(f[0]-t[0])/2-D.pescoco.c[2]*e,zO-.015,zO+.015);}
    const czE=zo+D.pescoco.c[2]*e;
    /* casco do crânio antigo, para o cabelo assentar debaixo de elmo e capuz */
    let casco=null;if(coberta){const NA=48,NB=28,G=new Float32Array(NA*NB);casco={NA,NB,G,cy:yHd+.060*hk,cz:oz-.012*hk};for(let v=0;v<nv;v++){const x=X(v),y=Y(v)-casco.cy,z=Z(v)-casco.cz,r=Math.hypot(x,y,z);if(Y(v)-oy<-.10||r>.25)continue;const a=Math.floor((Math.atan2(x,z)/(2*Math.PI)+.5)*NA)%NA,b=Math.floor(Math.acos(clamp(y/r,-1,1))/Math.PI*NB);for(let i=-2;i<=2;i++)for(let j=-1;j<=1;j++){const q=(a+i+NA)%NA+clamp(b+j,0,NB-1)*NA;G[q]=Math.max(G[q],r);}}/* no topo sobram células sem medida: herdam das vizinhas, senão o cabelo dali escapa do elmo */for(let n=0;n<NB;n++){let falta=0;const C=G.slice();for(let b=0;b<NB;b++)for(let a=0;a<NA;a++){if(C[a+b*NA])continue;let t=0,w=0;for(const[x,y]of[[1,0],[-1,0],[0,1],[0,-1]]){const b2=b+y;if(b2<0||b2>=NB)continue;const q=C[(a+x+NA)%NA+b2*NA];if(q){t+=q;w++;}}if(w)G[a+b*NA]=t/w;else falta=1;}if(!falta)break;}}
    const FX=faixa(R.b),em=new Float32Array(n);/* em: quanto a pele ali já é a do corpo */
    const b={n,p,si:new Array(n*4).fill(0),sw:new Array(n*4).fill(0)};
    for(let i=0;i<n;i++){const x0=R.p[i*3],y0=R.p[i*3+1],z0=R.p[i*3+2],ba=Math.max(0,R.n[i*4+3])/127,fio0=Math.max(ba,ss(.15,.5,R.fio[i]));let fio=fio0,x=x0*e,y=oy+y0*e,z=zo+z0*e,nx=R.n[i*4]/127,ny=R.n[i*4+1]/127,nz=R.n[i*4+2]/127;
      const d=BARRA(y0,z0,R.b);let t=0,q=0,wh=1,wn=0,wt=0;
      if(d<.13&&z0<.045){const dx=x,dz=z-czE,r=Math.hypot(dx,dz)||1e-5,h=raio(y,czE,dx/r,dz/r);
        if(h){/* na barra, o que encosta no pescoço é pescoço, mesmo manchado de cabelo na máscara */fio*=mix(1,ss(.010,.026,Math.abs(h[0]-r)),1-ss(.04,.075,d));const pele=(1-fio)*(1-ss(.030,.055,h[0]-r));t=(1-ss(.45*FX,FX,d))*pele;q=(1-ss(.05,.13,d));
          const o=h[0]+.0016,k=mix(1,o/r,t);x*=k;z=czE+dz*k;if(t>0){let A=[0,0,0];for(let c=0;c<3;c++)for(let j=0;j<3;j++)A[j]+=NO[h[1+c]*3+j]*h[4+c]/(Math.hypot(NO[h[1+c]*3],NO[h[1+c]*3+1],NO[h[1+c]*3+2])||1);const l=Math.hypot(...A)||1;if(A[0]*dx+A[2]*dz<0)A=A.map(v=>-v);nx=mix(nx,A[0]/l,t);ny=mix(ny,A[1]/l,t);nz=mix(nz,A[2]/l,t);}
          let a=0,c=0;for(let j=0;j<3;j++){a+=wT[h[1+j]]/255*h[4+j];c+=wP[h[1+j]]/255*h[4+j];}wt=clamp(a,0,1)*q;wn=clamp(c,0,1-clamp(a,0,1))*q;}}
      /* cabelo solto na nuca entra debaixo do capuz */
      if(coberta&&fio>.3&&z0<.02&&y0<-.05){const dx=x,dz=z-czE,r=Math.hypot(dx,dz)||1e-5,h=raio(y,czE,dx/r,dz/r);if(h&&r>h[0]+.008){const k=mix(1,(h[0]+.008)/r,ss(-.05,-.09,y0));x=dx*k;z=czE+dz*k;}}
      /* trança e barba comprida: a ponta pousa no peito, e o peito a leva */
{const kf=ss(.2,.5,fio),s=.55*ss(-.15,-.46,y0);wt=mix(wt,s*.8,kf);wn=mix(wn,s*.2,kf);}/* fio segue a cabeça; só a ponta comprida vai com o peito */
      /* barba e trança pousam por cima da roupa, na frente e atrás, sem entrar no peito */
      if(fio>.2&&K.frente&&y<K.frente.y1){const f=K.frente(x,y),s=ss(-.02,.02,z0);if(f){if(z>f[2]){const a=f[1]+.006;if(z<a+.05)z=mix(z,a+.4*Math.max(0,z-a+.05)*.5,ss(-.15,-.19,y0));}else{const a=f[0]-.006;if(z>a-.04)z=mix(z,a-.4*Math.max(0,a-z+.04)*.5,ss(-.15,-.19,y0));}}}
      wh=1-wt-wn;em[i]=(1-ss(.006,Math.max(.040,FX*.8),d))*(1-fio);
      if(casco){const X1=x,Y1=y-casco.cy,Z1=z-casco.cz,r=Math.hypot(X1,Y1,Z1),a=Math.floor((Math.atan2(X1,Z1)/(2*Math.PI)+.5)*casco.NA)%casco.NA,c=clamp(Math.floor(Math.acos(clamp(Y1/r,-1,1))/Math.PI*casco.NB),0,casco.NB-1),g=casco.G[a+c*casco.NA];
        /* o rosto fica: só assenta o que está na testa para cima, dos lados e atrás */
        const rosto=ss(.15,.55,Z1/r)*(1-ss(.030,.060,y0)),m=(1-rosto)*(1-ba)*(elmo?ss(-.17,-.12,y0)*ss(.02,-.02,Z1)+ss(-.11,-.06,y0)*(1-ss(.02,-.02,Z1)):ss(-.11,-.06,y0));const ju=elmo?mix(.90,.74,ss(-.045,.03,y0)):.985;/* o elmo de chapa é mais justo que o crânio antigo, e por dentro dele ninguém vê */if(g&&r>g*ju&&m>0){const k=mix(1,g*ju/r,m);x=X1*k;y=casco.cy+Y1*k;z=casco.cz+Z1*k;}}
      p[i*3]=x;p[i*3+1]=y;p[i*3+2]=z;const l=Math.hypot(nx,ny,nz)||1;N[i*3]=nx/l;N[i*3+1]=ny/l;N[i*3+2]=nz/l;
      b.si[i*4]=B.head;b.sw[i*4]=wh;b.si[i*4+1]=B.neck;b.sw[i*4+1]=wn;b.si[i*4+2]=B.torso;b.sw[i*4+2]=wt;}
    V8.esq72.reparte(b,medidas);return{p,N,em,si:b.si,sw:b.sw,e,zo,oy};};

  /* ---- carregar, vestir, soltar ---- */
  let R=null,nome='',pedindo='';/* uma cabeça só fica na memória: a de quem joga */
  const fios=(img,uv,n)=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(img,0,0,256,256);const d=g.getImageData(0,0,256,256).data,o=new Float32Array(n);for(let i=0;i<n;i++)o[i]=d[(Math.min(255,Math.floor(uv.getY(i)*256))*256+Math.min(255,Math.floor(uv.getX(i)*256)))*4]/255;return o;};
  const pede=async(n,dep)=>{if(n===nome||n===pedindo)return;pedindo=n;try{const o=await V8.rostos.carrega(n);if(pedindo!==n){V8.rostos.solta(o);return;}
      const g=o.geometry,v=g.attributes.position.count,D=JSON.parse(JSON.stringify({pescoco:o.userData.pescoco}));const velho=R;R={o,D,v,b:0,fio:fios(o.userData.U.uMas.value.image,g.attributes.uv,v),ap:null};R.b=barra(g.userData.p,R.fio,D.pescoco.c);nome=n;pedindo='';
      if(P.cabeca&&P.cabeca.userData.R===velho)tira(P);if(velho)V8.rostos.solta(velho.o);dep();}catch(e){if(pedindo===n)pedindo='';console.warn('cabeça',n,e);}};
  /* a foto do pescoço traz a luz do estúdio e acabava num degrau claro: perto da barra a cor passa para a do corpo */
  const emenda=o=>{if(o.userData.uEm)return;const u=o.userData.uEm={value:new THREE.Color()},m=o.material,_c=m.onBeforeCompile;m.onBeforeCompile=(s,r)=>{_c.call(m,s,r);s.uniforms.uEm=u;
      s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float aEm;varying float vEm;').replace('#include <begin_vertex>','#include <begin_vertex>\nvEm=aEm;');
      s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform vec3 uEm;varying float vEm;').replace('#include <roughnessmap_fragment>','diffuseColor.rgb=mix(diffuseColor.rgb,uEm,vEm*(1.-rFio));\n#include <roughnessmap_fragment>');};
    m.customProgramCacheKey=()=>'cabeca-emenda';m.needsUpdate=true;};
  const tira=k=>{if(!k.cabeca)return;k.g.remove(k.cabeca);k.cabeca.geometry.dispose();k.cabeca=null;};
  /* chamado por V8.dress depois do corpo */
  const poe=(k,sp)=>{tira(k);const K=k.body.geometry.userData.pescoco;if(!sp.rosto||!K||!R||nome!==sp.rosto.rosto)return;const a=sp.rosto,o=R.o;
    if(nome[0]==='h'&&R.ap!==a.aparada){V8.rostos.apara(o,a.aparada);R.ap=a.aparada;}V8.rostos.tinge(o,a.cabelo,a.barba,a.pele);
    const S=encaixa({p:o.geometry.attributes.position.array,n:o.geometry.attributes.normal.array,fio:R.fio,v:R.v,b:R.b},R.D,K),g=new THREE.BufferGeometry();
    g.setAttribute('position',new THREE.BufferAttribute(S.p,3));g.setAttribute('normal',new THREE.BufferAttribute(S.N,3));g.setAttribute('uv',o.geometry.attributes.uv);g.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(S.si,4));g.setAttribute('skinWeight',new THREE.Float32BufferAttribute(S.sw,4));g.setAttribute('aEm',new THREE.BufferAttribute(S.em,1));g.setIndex(o.geometry.index);
    emenda(o);o.userData.uEm.value.copy(new THREE.Color(a.pele));
    const m=k.cabeca=new THREE.SkinnedMesh(g,o.material);m.name='cabeca';m.castShadow=m.receiveShadow=true;m.userData.keep=m.userData.corpo=true;m.userData.R=R;m.boundingSphere=k.body.geometry.boundingSphere.clone();k.g.add(m);m.bind(k.body.skeleton,new THREE.Matrix4());};
  /* ligar: a ficha só pede a cabeça nova quando ela já está na memória; até lá fica a antiga */
  setTimeout(()=>{const _ps=V8.playerSpec;V8.playerSpec=()=>{const s=_ps();if(!V8.rostoDe)return s;const a=V8.rostoDe(player.appearance);s.peleHex=a.pele;if(nome===a.rosto)s.rosto=a;else pede(a.rosto,()=>{const q=V8.playerSpec(),c=JSON.stringify(q);P._v8key=c;V8.dress(P,q,[]);});return s;};
    applyAppearance();},0);
  return{encaixa,barra,pede,poe,tira,fica,afunda,get nome(){return nome;}};
})();
