/* ---------- A ARMA NA BAINHA E O QUE AS MÃOS FAZEM ----------
   Só o corpo do jogador. Duas coisas por cima de toda outra pose:
   1. a arma tem lugar no corpo (cinto esquerdo, cinto direito ou costas) e a mão vai até lá para sacar e guardar;
   2. cada ação com tempo (colher, esfolar, beber, encher, lenha, minerar, comer, curar, assobiar) tem gesto próprio.
   O gesto é escrito por alvos: altura da bacia, curva do tronco, onde ficam pés e mãos. Braço e perna são resolvidos
   por dois ossos, então o pé fica no chão e a mão chega na coisa, com qualquer armadura.
   Eixos do corpo: +z frente, +y cima, +x o lado da mão da arma. Metros. */
gestos:{
  const {clamp,mix,ss}=V8,PI=Math.PI,V=(x,y,z)=>new THREE.Vector3(x,y,z),Q=()=>new THREE.Quaternion(),E3=new THREE.Euler();
  if(!P||!P.J||!P.J.wristR||!P.m8){console.warn('gestos sem corpo');break gestos;}
  const DN=V(0,-1,0),CY=V(0,1,0),gI=new THREE.Matrix4(),gQi=Q(),tm=new THREE.Matrix4(),q1=Q(),q2=Q(),q3=Q(),q4=Q(),v1=V(),v2=V(),v3=V(),v4=V(),v5=V(),v6=V(),um=V(1,1,1);
  const J=()=>P.J,moldura=()=>{P.g.updateMatrixWorld(true);gI.copy(P.g.matrixWorld).invert();P.g.getWorldQuaternion(gQi).invert();};
  /* braço até um ponto (no espaço do corpo). polo: para onde vai o cotovelo */
  function braco(dir,x,y,z,w,punho=0,px=.55,py=-1,pz=-.35,macio=0){if(w<.005)return;const j=J(),arm=dir?P.armR:P.armL,el=dir?j.elbowR:j.elbowL,wr=dir?j.wristR:j.wristL,s=dir?1:-1;arm.updateWorldMatrix(true,false);
    const S=v1.setFromMatrixPosition(arm.matrixWorld).applyMatrix4(gI),L1=el.position.length(),L2=wr.position.length()+.085,h=v2.set(x,y,z).sub(S),al=h.length(),mx=L1+L2,fo_=mx*macio,/* macio: perto do alcance o braço estica aos poucos, sem estalar o cotovelo */d=macio&&al>mx-fo_?mx*.998-fo_*Math.exp(-(al-mx+fo_)/fo_):clamp(al,.16,mx*.995);h.normalize();
    const pl=v3.set(px*s,py,pz);pl.addScaledVector(h,-pl.dot(h)).normalize();const ca=clamp((L1*L1+d*d-L2*L2)/(2*L1*d),-1,1),sa=Math.sqrt(1-ca*ca);
    const up=v4.copy(h).multiplyScalar(L1*ca).addScaledVector(pl,L1*sa),fo=v5.copy(h).multiplyScalar(d).sub(up).normalize();up.normalize();
    arm.parent.getWorldQuaternion(q1).premultiply(gQi).invert();up.applyQuaternion(q1);fo.applyQuaternion(q1);q2.setFromUnitVectors(DN,up);q3.copy(q2).invert();const lo=v6.copy(fo).applyQuaternion(q3);q2.multiply(q1.setFromAxisAngle(CY,Math.atan2(lo.x,lo.z)));
    arm.quaternion.slerp(q2,w);el.quaternion.slerp(q1.setFromEuler(E3.set(-Math.acos(clamp(up.dot(fo),-1,1)),0,0)),w);wr.quaternion.slerp(q1.setFromEuler(E3.set(punho,0,0)),w);arm.updateMatrixWorld(true);}
  V8.braco=braco;V8.moldura=moldura;/* escalar (89zzp1) resolve as mãos do mesmo jeito */
  const maoEm=(dir,o)=>{const w=dir?J().wristR:J().wristL;return o.set(0,-.085,.02).applyMatrix4(w.matrixWorld);};

  /* ================= 1. O LUGAR DA ARMA ================= */
  const CINTO_E=['espada','espadaArmar','espadaLonga','sabre','falcione','gladio','khopesh','bispoEspada','espadaQuebrada'],medida=id=>{const b=V8.armaGeo(id).boundingBox;return b.min.y;};
  const lugar=id=>{const M=V8.ARMAS[id];if(!M)return'cintoD';if(CINTO_E.includes(id)&&medida(id)>-1.02)return'cintoE';if(M[4]==='dagger')return'cintoD';
    if(M[3]!=='arco'&&M[3]!=='besta'&&M[3]!=='alto'&&M[4]!=='polearm'&&M[4]!=='sword'&&medida(id)>-.60)return'argola';return'costas';};
  /* [osso, posição do punho, giro] */
  const poeLugar=(id,p,q)=>{const l=lugar(id),M=V8.ARMAS[id];let o=P.hips;
    if(l==='cintoE'){p.set(-.235,.10,.09);q.setFromEuler(E3.set(.62,0,-.06));}
    else if(l==='cintoD'){p.set(.225,.09,.03);q.setFromEuler(E3.set(.30,0,.06));}
    else if(l==='argola'){const h=M?-medida(id):.4;p.set(.245,.10-(h-.10),-.02);q.setFromEuler(E3.set(PI-.12,0,0));}
    else{o=P.torso;const f=M[4],m=M[3];if(m==='arco'){/* o arco deitado nas costas, pontas em diagonal, rente ao pano ou à chapa; o punho perto do ombro esquerdo, que é a mão dele */const pa=(ARMORS[player.armor]||{}).weight;p.set(-.10,.17,pa==='pesado'?-.19:pa==='médio'?-.17:-.145);tm.makeBasis(v6.set(0,0,1),v5.set(1,0,0),v4.set(0,1,0));q.setFromRotationMatrix(tm).premultiply(q4.setFromEuler(E3.set(0,0,.55)));}else if(m==='besta'){p.set(.02,.06,-.23);q.setFromEuler(E3.set(0,0,.5));}else if(f==='polearm'){p.set(.04,.02,-.205);q.setFromEuler(E3.set(0,0,PI-.30));}else{p.set(.20,.36,-.185);q.setFromEuler(E3.set(0,0,-.50));}}
    return o;};
  const A={st:'mao',u:1,alvo:1,dur:.6,fora:false,aberta:false,ped:null,tmp:0,som:0},sp=V(),sq=Q(),hp=V(),hq=Q(),nada=()=>V8.nado&&(V8.nado.on||V8.nado.w>.01),sela=()=>V8.montado&&!!V8.montado(1);
  /* u: 0 no lugar, 1 na mão */
  const PEGA=.44,ocupado=()=>player.dead||nada()||sela()||player.rollT>0||player.hurtT>.1||V8.cena;
  A.sacar=r=>{if(A.alvo===1)return;A.alvo=1;A.dur=r?.40:.72;A.som=0;};
  A.guardar=()=>{if(A.alvo===0||ocupado()||player.atkT>0||player.blocking||player.charging)return;A.alvo=0;A.dur=.85;A.som=0;A.st='guardada';};
  A.troca=()=>{if(!started||V8.gestoOn)return;if(A.st==='mao')A.guardar();else{A.st='mao';A.sacar();}};
  V8.arma=A;
  /* atacar, aparar ou apontar com a arma guardada: ela sai primeiro, depressa, e o golpe vem em seguida */
  const _ta=tryAttack;tryAttack=function(h,c){if(started&&!player.dead&&A.fora&&!sela()&&!nada()){if(V8.fazendo&&V8.fazendo())return;A.st='mao';A.sacar(true);A.ped={h:h instanceof Event?false:h,c,t:.8};player.charging=false;return;}return _ta(h,c);};
  /* trocar de arma: a nova sai do lugar dela */
  const _ew=equipWeapon;equipWeapon=function(id){const era=player.weapon,r=_ew(id);if(started&&player.weapon!==era&&A.st==='mao'&&!(V8.tela&&V8.tela())&&!ocupado()&&player.atkT<=0){A.u=0;A.alvo=1;A.dur=.62;A.som=0;}return r;};
  const _tp=tryParry;tryParry=function(){if(A.fora){A.st='mao';A.sacar(true);return;}return _tp();};

  /* a bainha de couro: segue o perfil da lâmina que está nela */
  const BAIN=new THREE.Group();BAIN.userData.keep=true;let bId=null;const mCouro=new THREE.MeshStandardMaterial({color:0x2c1d13,roughness:.82,metalness:0}),mFerro=new THREE.MeshStandardMaterial({color:0x5a554c,roughness:.5,metalness:.8});
  const TEM=new Set(['espada','espadaArmar','espadaLonga','espadaBastarda','sabre','gladio','bispoEspada','adaga','misericordia','punhal','estilete','seax','facao']);
  const faixa=(g,n)=>{/* perfil da lâmina em n fatias, do punho à ponta: [y, zmin, zmax, meia espessura] */const p=g.attributes.position,ix=g.index,y1=g.boundingBox.min.y,F=[];
    for(let i=0;i<n;i++)F.push([y1*(i+.5)/n,9,-9,0]);const T=ix?ix.count:p.count,at=i=>ix?ix.getX(i):i,H=-y1/n;
    for(let t=0;t<T;t+=3)for(let e=0;e<3;e++){const a=at(t+e),b=at(t+(e+1)%3),ya=p.getY(a),yb=p.getY(b);for(let i=Math.max(0,Math.floor(-Math.max(ya,yb)/H));i<=Math.min(n-1,Math.floor(-Math.min(ya,yb)/H));i++){const f=F[i],u=Math.abs(yb-ya)<1e-6?0:clamp((f[0]-ya)/(yb-ya),0,1),z=mix(p.getZ(a),p.getZ(b),u),x=Math.abs(mix(p.getX(a),p.getX(b),u));if(z<f[1])f[1]=z;if(z>f[2])f[2]=z;if(x>f[3])f[3]=x;}}
    return F.filter(f=>f[2]>f[1]);};
  const tubo=(F,fo,mat)=>{const N=12,P_=[],I=[];F.forEach(([y,a,b,x],k)=>{for(let i=0;i<N;i++){const t=i/N*2*PI;P_.push(Math.cos(t)*(Math.min(.022,x)+fo),y,(a+b)/2+Math.sin(t)*((b-a)/2+fo));if(k)I.push((k-1)*N+i,(k-1)*N+(i+1)%N,k*N+i,k*N+i,(k-1)*N+(i+1)%N,k*N+(i+1)%N);}});
    const k=F.length-1,c=P_.length/3,l=F[k];P_.push(0,l[0]-.012,(l[1]+l[2])/2);for(let i=0;i<N;i++)I.push(k*N+i,k*N+(i+1)%N,c);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P_,3));g.setIndex(I);g.computeVertexNormals();const m=new THREE.Mesh(g,mat);m.castShadow=true;m.userData.keep=true;return m;};
  const fazBainha=id=>{bId=id;while(BAIN.children.length){const c=BAIN.children[0];c.geometry.dispose();BAIN.remove(c);}if(!TEM.has(id)||!V8.ARMAS[id]||!/^cinto/.test(lugar(id)))return;
    const F=faixa(V8.armaGeo(id),26),y1=V8.armaGeo(id).boundingBox.min.y,meio=F.filter(f=>f[0]<y1*.35&&f[0]>y1*.85).map(f=>f[2]-f[1]).sort((a,b)=>a-b);if(!meio.length)return;const lg=meio[meio.length>>1];
    /* a boca fica logo abaixo da guarda: a última fatia larga perto da mão */let i0=0;F.forEach((f,i)=>{if(f[0]>y1*.45&&f[2]-f[1]>lg*1.45)i0=i+1;});if(!i0)i0=F.findIndex(f=>f[0]<-.07);const L=F.slice(i0);if(L.length<4)return;
    BAIN.add(tubo(L,.007,mCouro),tubo(L.slice(0,2),.011,mFerro),tubo(L.slice(-3),.010,mFerro));};
  const bp=V(),bq=Q();const bainha=()=>{const id=P.sword.userData.arma;if(id!==bId){fazBainha(id);}const on=BAIN.children.length>0&&P.sword.visible&&!(typeof creatorOpen!=='undefined'&&creatorOpen);BAIN.visible=on;if(!on)return;const o=poeLugar(id,bp,bq);if(BAIN.parent!==o)o.add(BAIN);BAIN.position.copy(bp);BAIN.quaternion.copy(bq);};

  /* o escudo vai às costas junto com a arma guardada, e quando o gesto pede as duas mãos */
  let eU=0;const eP=V(),eQ=Q(),bE=V(.02,.10,-.115),bQ=Q().setFromEuler(E3.set(0,-PI/2,0));
  const escudo=(dt,quer)=>{const e=P.shield;if(!e||nada()||e.parent===P.torso){eU=0;return;}eU=clamp(eU+(quer?dt:-dt)/.38,0,1);const k=ss(0,1,eU);if(e.userData.casa===undefined){e.userData.casa=e.position.clone();e.userData.giro=e.quaternion.clone();}
    if(k<=0){if(e.userData.fora){e.position.copy(e.userData.casa);e.quaternion.copy(e.userData.giro);e.userData.fora=0;}else{e.userData.casa.copy(e.position);e.userData.giro.copy(e.quaternion);}return;}
    e.userData.fora=1;const l=v1.copy(bE);if(lugar(P.sword.userData.arma)==='costas')l.z-=.06;P.torso.updateWorldMatrix(true,false);e.parent.updateWorldMatrix(true,false);wI.copy(e.parent.matrixWorld).invert();tm.compose(l,bQ,um).premultiply(P.torso.matrixWorld).premultiply(wI).decompose(eP,eQ,v2);e.position.copy(e.userData.casa).lerp(eP,k);e.quaternion.copy(e.userData.giro).slerp(eQ,k);};
  A.escudoCostas=()=>{eU=1;};/* quem acaba de subir traz o escudo das costas para o braço, sem aparecer nele */
  /* a mão vai até o cabo; a arma sai pela linha da lâmina e só depois gira para a guarda */
  const wI=new THREE.Matrix4(),pega=V(),fio=V();
  /* a arma pende do pulso, mas o lugar dela é o cinto: refeito por 89zzq depois que o braço ganha peso, senão ela balança fora da bainha */
  /* o arco vive na mão esquerda, o resto na direita. Trocar de arma com ela guardada também troca o pulso de que ela pende */
  const esq=()=>{const M=V8.ARMAS[P.sword.userData.arma];return!!M&&M[3]==='arco';},naMao=()=>P.sword.parent===J().wristR||P.sword.parent===J().wristL,pulso=()=>{const w=esq()?J().wristL:J().wristR;if(P.sword.parent!==w)w.add(P.sword);return w;};
  A.assenta=()=>{if(!A.fora||nada()||sela()||player.dead||!naMao())return;const id=P.sword.userData.arma,u=A.u,G=P.sword,o=poeLugar(id,sp,sq);o.updateWorldMatrix(true,false);const wr=pulso(),E=esq();wr.updateWorldMatrix(true,false);wI.copy(wr.matrixWorld).invert();tm.compose(sp,sq,um).premultiply(o.matrixWorld).premultiply(wI).decompose(hp,hq,v1);
    const M=V8.ARMAS[id],b0=M&&M[3]==='baixo'&&medida(id)<-.78?-.95:E?-.25:-.62,a=ss(PEGA-.05,PEGA+.02,u),g=ss(.70,.97,u);v1.set(E?.012:-.012,-.088,.014);
    /* enquanto a lâmina está no couro ela só corre pela linha dele; o desvio da mão entra quando ela sai */
    if(/^cinto/.test(lugar(id))&&u<.80){const L=M?-medida(id):.4;/* tocha, garrafa, pedra e funda não têm ficha: sem isto o quadro caía enquanto elas saíam do cinto */v1.applyMatrix4(wI.copy(tm).invert());const c=Math.max(ss(.42*L,.62*L,v1.y),ss(.70,.80,u));v1.x*=c;v1.z*=c;v1.y=Math.max(v1.y,0);v1.applyMatrix4(tm);}
    G.position.copy(hp).lerp(v1,a);G.quaternion.copy(hq).slerp(q4.setFromEuler(E3.set(b0,0,0)),g);};
  function arma(dt,gesto){const id=P.sword.userData.arma,G=P.sword;if(nada()||sela()||player.dead||!naMao()){if(player.dead||nada()){A.fora=A.aberta=false;A.tmp=0;A.ped=null;}else if(sela())A.fora=A.aberta=false;return;}
    /* o golpe já começou por outro caminho: a arma está na mão */if(player.atkT>0&&A.fora){A.u=A.alvo=1;A.st='mao';A.fora=false;}
    if(!gesto&&A.st==='guardada'&&(player.charging||player.blocking||V8.aponta)){A.st='mao';A.sacar(true);}
    /* o gesto pede a mão livre: a arma vai para o lugar e volta quando ele acaba */
    const quer=gesto?0:A.st==='mao'?1:0;if(quer!==A.alvo){A.alvo=quer;A.dur=gesto?gesto.d.dur||.42:A.tmp?A.tmp>1?.85:.50:.72;A.som=0;}A.tmp=gesto?gesto.d.dur?2:1:A.u<1?A.tmp:0;
    A.u=A.alvo?Math.min(1,A.u+dt/A.dur):Math.max(0,A.u-dt/A.dur);A.fora=A.u<1;
    if(A.ped){A.ped.t-=dt;const p=A.ped;if(!A.fora){A.ped=null;_ta(p.h,p.c);}else if(p.t<0||player.hurtT>.1)A.ped=null;}
    A.aberta=A.fora&&A.u<PEGA&&!(gesto&&gesto.d.prop);if(!A.fora)return;
    const u=A.u,o=poeLugar(id,sp,sq),mv=A.u>0&&(A.alvo||A.u>0);G.visible=true;
    o.updateWorldMatrix(true,false);if(u>0){/* o tronco ajuda */const l=lugar(id),E=esq(),k=ss(0,.36,u)*(1-ss(.60,1,u));P.torso.rotation.y+=(l==='costas'?E?-.22:.22:l==='cintoE'?-.34:.16)*k;P.torso.rotation.x+=(l==='costas'?-.02:.10)*k;P.neck&&(P.neck.rotation.x+=(l==='costas'?0:.18)*k);P.torso.updateMatrixWorld(true);
      tm.compose(sp,sq,um).premultiply(o.matrixWorld);pega.set(0,0,0).applyMatrix4(tm).applyMatrix4(gI);fio.set(0,1,0).transformDirection(tm).applyQuaternion(gQi);
      if(E)fio.set(-.35,.94,0);/* o arco sobe por cima do ombro, não corre pela própria linha */const curso=E?.32:l==='costas'?.40:l==='argola'?.20:Math.min(.52,-(V8.ARMAS[id]?medida(id):-.4)*.62),puxa=ss(PEGA,.74,u)*curso;pega.addScaledVector(fio,puxa);if(l!=='costas')pega.z+=ss(.64,.86,u)*.16;else if(E)pega.z+=ss(.58,.86,u)*.34;
      const w=ss(0,.34,u)*(1-ss(.72,1,u));if(l==='costas')braco(E?0:1,pega.x,pega.y,pega.z,w,0,1,.55,.15);else braco(1,pega.x,pega.y,pega.z,w,0,.8,-.5,-.75);
      if(l==='cintoE')braco(0,-.25,1.20,.16,w*.85,0,.9,-.2,-1);/* a esquerda firma a boca da bainha */}
    /* de onde a arma está para onde a mão a leva */A.assenta();
    if(P.em){P.em.alto=P.em.ap=P.em.duas=P.em.gol=0;}
    if(!A.som&&u>PEGA-.05&&u<PEGA+.2&&!gesto){A.som=1;V8.som('torce',player.pos.x,player.pos.z,{v:.16,rate:1.5});}}

  /* ================= 2. OS GESTOS ================= */
  /* canais: f altura da bacia (1 em pé) · hx hz desvio · hy hp giro e queda da bacia · c curva · ty tr giro e queda do tronco · cb cy cabeça
     E D mãos [x,y,z,peso] · bE bD mão na boca · pE pD pés [x,y,z,ponta] · uE uD punho · k fio da ferramenta [x,y,z,peso] */
  const CH=['f','hx','hz','hy','hp','c','ty','tr','cb','cy','bE','bD','uE','uD'],C4=['E','D','pE','pD','k'],NC=CH.length+20;
  const PE={f:.985,pE:[-.155,0,.05,0],pD:[.155,0,-.05,0],E:[-.33,.95,.08,0],D:[.33,.95,.08,0]};
  const vet=(o,b)=>{const r=new Float64Array(NC);CH.forEach((n,i)=>r[i]=o[n]??b[i]);C4.forEach((n,i)=>{for(let k=0;k<4;k++)r[CH.length+i*4+k]=o[n]?o[n][k]??(n==='E'||n==='D'||n==='k'?1:0):b[CH.length+i*4+k];});return r;};
  const ZERO=new Float64Array(NC),EMPE=vet(PE,ZERO);
  /* curva que não passa do ponto: o pé não entra no chão e a mão não atravessa a coisa */
  const curva=(base,K)=>{const b=vet(base,EMPE),T=K.map(k=>k[0]);let a=b;const Y=K.map(k=>a=vet(k[1],a)),n=K.length,D=Y.map(()=>new Float64Array(NC));
    for(let c=0;c<NC;c++)for(let i=1;i<n-1;i++){const h0=T[i]-T[i-1],h1=T[i+1]-T[i],d0=(Y[i][c]-Y[i-1][c])/h0,d1=(Y[i+1][c]-Y[i][c])/h1;D[i][c]=d0*d1<=0?0:3*(h0+h1)/((2*h1+h0)/d0+(h1+2*h0)/d1);}
    return(t,o)=>{let i=0;while(i<n-2&&t>T[i+1])i++;if(n<2){o.set(Y[0]);return;}const h=T[i+1]-T[i],s=clamp((t-T[i])/h,0,1),s2=s*s,s3=s2*s,A0=Y[i],B=Y[i+1],a0=D[i],b0=D[i+1];for(let c=0;c<NC;c++)o[c]=(2*s3-3*s2+1)*A0[c]+(s3-2*s2+s)*h*a0[c]+(3*s2-2*s3)*B[c]+(s3-s2)*h*b0[c];};};
  /* de joelho: esquerdo à frente com o pé inteiro no chão, direito no chão, ponta do pé dobrada */
  const JOELHO={f:.535,hz:-.06,hp:.20,c:.62,cb:.05,pE:[-.17,0,.30,0],pD:[.16,.035,-.40,1.05]},ABERTO={f:.93,hp:.10,c:.12,pE:[-.25,0,.20,0],pD:[.27,0,-.16,0]};
  const folha=()=>{const g=new THREE.Group(),m=new THREE.MeshStandardMaterial({color:0x4d5a30,roughness:.9,side:THREE.DoubleSide}),t=new THREE.MeshStandardMaterial({color:0x5b4a2e,roughness:.95});
    for(let i=0;i<11;i++){const a=i*2.4,l=.13+.07*((i*7)%5)/5,c=new THREE.Mesh(new THREE.CylinderGeometry(.0022,.0035,l,4).translate(0,l/2,0),t);c.rotation.set(Math.cos(a)*.42,0,Math.sin(a)*.42);g.add(c);for(let k=0;k<3;k++){const s=new THREE.Shape();s.moveTo(0,0);s.quadraticCurveTo(.016,.022,0,.052);s.quadraticCurveTo(-.016,.022,0,0);const f=new THREE.Mesh(new THREE.ShapeGeometry(s,4),m);f.position.y=l*(.45+.25*k);f.rotation.set(.9,a+k*2.2,0);c.add(f);}}
    const G=new THREE.Group();g.rotation.x=PI*.82;g.position.set(0,-.03,.02);g.scale.setScalar(1.35);G.add(g);return G;};
  const coisa=(n,ql,tam,pos,rot)=>()=>{const m=V8.coisas.malha(n,ql),g=new THREE.Group(),b=(m.geometry.boundingBox||(m.geometry.computeBoundingBox(),m.geometry.boundingBox)),c=b.getCenter(V()),s=b.getSize(V());m.position.copy(c).negate();const i=new THREE.Group();i.add(m);i.scale.setScalar(tam/Math.max(s.x,s.y,s.z));i.position.set(...pos);i.rotation.set(...rot);g.add(i);return g;};
  const ferro=id=>()=>{const g=new THREE.Group();g.add(V8.armaMalha(id));return g;},LAM=['facao','adaga','punhal','seax','misericordia','estilete'];
  const GOLPE=(y,z)=>[[0,{f:.95,c:.02,ty:.30,D:[.16,1.72,.16],k:[.05,.55,-.80,1],cb:.05}],[.26,{f:.985,c:-.12,ty:.38,D:[.12,2.02,-.02],k:[.02,-.25,-1,1],cb:.12}],[.36,{f:.975,c:-.04,ty:.30,D:[.10,2.08,.14],k:[0,.55,-.7,1]}],[.45,{f:.93,c:.24,ty:.08,D:[.05,1.72,.52],k:[0,.95,.35,1]}],[.54,{f:.865,hp:.20,c:.56,ty:-.10,D:[.02,y,z],k:[0,-.42,.90,1],cb:.0}],[.62,{f:.86,hp:.20,c:.58,ty:-.10,D:[.02,y-.02,z],k:[0,-.44,.90,1]}],[.80,{f:.91,hp:.13,c:.34,ty:.08,D:[.08,y+.28,z-.14],k:[0,.10,.95,1]}],[1,{f:.95,hp:.10,c:.02,ty:.30,D:[.16,1.72,.16],k:[.05,.55,-.80,1],cb:.05}]];
  const G={
   colher:{te:.42,ts:.45,una:1,base:JOELHO,perto:.80,prop:folha,vis:u=>u>.52,K:[[0,{D:[.14,.60,.50],E:[-.16,.55,.48]}],[.26,{f:.49,c:1.08,D:[.05,.14,.76],E:[-.10,.18,.74],uD:.3,cb:-.30}],[.46,{c:1.14,ty:-.06,D:[.03,.07,.76],E:[-.09,.12,.74],uD:.45}],[.56,{f:.52,c:.90,cb:-.05,ty:.04,D:[.10,.34,.68],E:[-.10,.18,.72],uD:.1}],[.72,{c:.62,ty:.10,D:[.14,.66,.42],E:[-.18,.50,.45],cb:.10}],[1,{c:.50,ty:.24,D:[.30,.78,.06],E:[-.17,.56,.34],cb:.05,cy:.2}]]},
   pegar:{te:.20,ts:.34,una:1,base:{f:.70,hz:-.10,hp:.42,c:.72,pE:[-.18,0,.24,0],pD:[.17,.02,-.20,.6]},K:[[0,{D:[.12,.50,.50],E:[-.24,.72,.36]}],[.6,{D:[.06,.12,.66],c:.86}],[1,{D:[.12,.42,.46],c:.6}]]},
   esfolar:{te:.45,ts:.50,T:1.5,base:JOELHO,perto:.86,prop:()=>ferro(LAM.find(i=>ownedWeapons.has(i))||'facao')(),K:[[0,{c:.86,ty:-.14,D:[-.04,.30,.84],E:[-.16,.34,.76],uD:.25,uE:.3}],[.30,{c:.88,ty:.06,D:[.12,.25,.74],E:[-.18,.36,.74],uD:.35}],[.52,{c:.80,ty:.16,D:[.25,.30,.56],E:[-.20,.40,.68],uD:.15}],[.66,{c:.76,ty:.10,D:[.20,.42,.60],E:[-.22,.46,.60],cb:.06}],[.84,{c:.82,ty:-.08,D:[.04,.40,.76],E:[-.18,.38,.72]}],[1,{c:.86,ty:-.14,D:[-.04,.30,.84],E:[-.16,.34,.76],uD:.25,uE:.3}]]},
   beber:{te:.16,ts:.42,una:1,solto:1,prop:coisa('Cantil de couro',.3,.31,[0,-.07,.06],[0,0,0]),vis:u=>u>.10,K:[[0,{D:[.29,1.06,.10]}],[.12,{D:[.29,1.04,.10],cb:.12}],[.34,{bD:1,D:[.12,1.85,.30],cb:-.22,c:-.05,uD:-.3}],[.52,{bD:1,cb:-.44,c:-.12,uD:-.75}],[.80,{bD:1,cb:-.48,c:-.13,uD:-.85}],[1,{bD:0,D:[.24,1.45,.34],cb:.02,c:0,uD:0}]]},
   beberMao:{te:.45,ts:.50,una:1,base:JOELHO,agua:1,K:[[0,{c:.86,D:[.09,.20,.74],E:[-.07,.20,.74]}],[.22,{f:.48,c:1.18,D:[.06,.02,.76],E:[-.05,.02,.76],uD:-.5,uE:-.5,cb:-.34}],[.46,{f:.535,c:.66,D:[.06,.90,.62],E:[-.05,.90,.62],bD:1,bE:1,cb:.18}],[.62,{c:.60,cb:-.12,bD:1,bE:1}],[.80,{c:.62,cb:-.10,bD:1,bE:1}],[1,{c:.66,D:[.12,.62,.55],E:[-.14,.58,.45],bD:0,bE:0,uD:0,uE:0,cb:.05}]]},
   encher:{te:.45,ts:.50,una:1,base:JOELHO,agua:1,prop:coisa('Cantil de couro',.3,.31,[0,-.07,.06],[0,0,0]),K:[[0,{c:.80,D:[.14,.40,.66],E:[-.17,.60,.36]}],[.16,{f:.49,c:1.12,D:[.06,.05,.76],E:[-.17,.56,.40],uD:.55,cb:-.30}],[.40,{c:1.16,ty:-.05,D:[.02,.02,.76],uD:.70}],[.62,{c:1.12,ty:.04,D:[.08,.04,.75],uD:.55}],[.78,{f:.535,c:.66,D:[.06,.60,.56],E:[-.10,.58,.54],uD:0,cb:.18}],[.90,{c:.62,D:[.05,.72,.50],E:[.01,.80,.50]}],[1,{c:.56,ty:.14,D:[.29,.80,.08],E:[-.17,.60,.36]}]]},
   encherPe:{te:.30,ts:.42,una:1,base:{f:.95,hp:.16,c:.40,pE:[-.18,0,.16,0],pD:[.18,0,-.12,0]},prop:coisa('Cantil de couro',.3,.31,[0,-.07,.06],[0,0,0]),K:[[0,{D:[.12,1.10,.52],E:[-.26,1.02,.50]}],[.25,{c:.56,D:[.08,.86,.66],E:[-.24,1.00,.54],uD:.4,cb:.05}],[.68,{c:.58,D:[.06,.84,.67],uD:.5}],[.85,{c:.26,D:[.06,1.26,.44],E:[.0,1.34,.44],uD:0,cb:.16}],[1,{c:.12,ty:.12,D:[.29,1.06,.10],E:[-.26,1.05,.30]}]]},
   lenha:{te:.40,ts:.50,T:1.42,base:ABERTO,duas:.21,prop:ferro('machado'),toco:1,bate:.55,som:['galho',.55,.9],K:GOLPE(.80,.62)},
   minerar:{te:.40,ts:.50,T:1.55,base:ABERTO,duas:.23,prop:ferro('picareta'),bate:.55,som:['picareta',.5,1],K:GOLPE(1.10,.78)},
   comer:{te:.20,ts:.40,T:.95,solto:1,prop:coisa('Pão preto',.3,.15,[0,-.05,.05],[0,0,0]),K:[[0,{D:[.14,1.50,.36],cb:.10}],[.34,{bD:1,cb:.06,c:.05}],[.52,{bD:1,cb:-.02}],[.66,{bD:.2,D:[.16,1.62,.36],cb:.08}],[1,{bD:0,D:[.14,1.50,.36],cb:.10}]]},
   fogo:{te:.45,ts:.50,T:3,base:{...JOELHO,c:.50},perto:1.05,K:[[0,{D:[.13,.52,.72],E:[-.15,.55,.70]}],[.5,{D:[.10,.46,.76],E:[-.13,.52,.73],c:.56,cb:-.06}],[1,{D:[.13,.52,.72],E:[-.15,.55,.70]}]]},
   curar:{te:.16,ts:.34,una:1,solto:1,livre:1,costas:1,K:[[0,{E:[-.10,1.36,.42],D:[.16,1.36,.44],c:.10,cb:.22}],[.18,{E:[-.09,1.36,.42],D:[-.04,1.46,.42]}],[.32,{D:[-.20,1.36,.52]}],[.46,{D:[-.05,1.27,.44]}],[.58,{D:[.02,1.45,.42]}],[.70,{D:[-.18,1.38,.52]}],[.84,{D:[.10,1.30,.46],ty:.10}],[1,{E:[-.18,1.25,.34],D:[.22,1.25,.34],ty:0,cb:.05}]]},
   assobio:{te:.14,ts:.40,dur:1.75,una:1,solto:1,costas:1,K:[[0,{E:[-.20,1.45,.32]}],[.14,{bE:1,E:[-.06,1.8,.3],c:-.06,cb:-.02}],[.24,{bE:1,c:-.10,cb:-.10}],[.46,{bE:1,c:.05,cb:-.04}],[.62,{bE:0,E:[-.36,2.05,.34],c:0,ty:.10,uE:-.2}],[.76,{E:[-.24,1.92,.20],uE:.5}],[.88,{E:[-.34,2.02,.34],uE:-.2}],[1,{E:[-.33,1.35,.30],uE:0,ty:0}]]},
  };
  for(const n in G){const d=G[n];d.n=n;d.fn=curva(d.base||{},d.K);}
  /* o que o jogo já diz na barra → gesto */
  const DE=[[/^colhendo/,'colher'],[/^cortando lenha/,'lenha'],[/^minerando/,'minerar'],[/^esfolando|^cortando às pressas|^raspando/,'esfolar'],[/^bebendo da água/,'beberMao'],[/^bebendo|^tomando remédio/,'beber'],[/^comendo/,'comer'],[/^pegando/,'pegar'],[/^fervendo|^derretendo|^descongelando/,'fogo'],[/^enchendo/,'encher']];
  let g=null;const X=new Float64Array(NC),Y=new Float64Array(NC),pr={};
  const prop=d=>{if(!d.prop)return null;const k=d.n==='esfolar'?'esfolar'+(LAM.find(i=>ownedWeapons.has(i))||''):d.n;if(!pr[k]){const o=d.prop();o.traverse(m=>{m.userData.keep=true;if(m.isMesh)m.castShadow=true;});o.userData.nu=!!V8.ARMAS&&/lenha|minerar|esfolar/.test(d.n);pr[k]=o;}return pr[k];};
  /* a tora: fica em pé no cepo, racha na batida e volta inteira para a próxima */
  let toco=null;const fazToco=()=>{if(toco)return toco;const g0=new THREE.Group(),K=V8.banca,cas=K.mt('madeira',0x5a4634,0x3a2c20,0x6e5c48,{r:.95,b:1.8}),mio=K.mt('madeira',0xb08a5a,0x8a663e,0x5e4228,{r:.8,b:.7});
    const malha=(n,f)=>{const m=new THREE.Mesh(K.assa({n,f},.42,'corpo'),V8.armaria.comum);m.castShadow=m.receiveShadow=true;const b=(m.geometry.computeBoundingBox(),m.geometry.boundingBox);m.geometry.translate(-(b.min.x+b.max.x)/2,-b.min.y,-(b.min.z+b.max.z)/2);const q=new THREE.Group();q.add(m);return q;};
    const cepo=malha('Cepo de rachar',()=>[K.C(25,29,42,cas,[0,0,0]),K.C(23.6,23.6,.8,mio,[0,21.2,0])]);g0.add(cepo);
    const inteira=malha('Tora no cepo',()=>[K.C(8.6,9.4,34,cas,[0,0,0]),K.C(7.7,7.7,.7,mio,[0,17.2,0])]);inteira.position.y=.42;g0.add(inteira);
    /* rachada, vira duas achas: meia tora, casca de um lado e miolo do outro */const M=[0,1].map(i=>{const q=malha('Acha rachada '+i,()=>[K.C(4.8,5.2,34,cas,[-1.6,0,0]),K.C(4.5,4.8,33.4,mio,[1.4,0,0])]);q.rotation.y=i?PI:0;const h=new THREE.Group();h.position.y=.42;h.add(q);g0.add(h);return h;});
    g0.traverse(o=>{o.userData.keep=true;});g0.visible=false;scene.add(g0);return toco={g:g0,M,um:inteira,t:9};};
  const chao=(x,z)=>player.zone==='vila'?pisoH(x,z):floorYAt(player.zone,x,z);
  const comeca=(n,dur,alvo)=>{const d=G[n];if(!d||player.dead||nada()||sela()||V8.cena||V8.anima.ativo(P)&&!/^Idle/.test(V8.anima.nome(P)||''))return null;if(g&&g.pr)g.pr.visible=false;g={d,t:0,e:0,dur:dur||d.dur||1.5,u:0,fim:0,alvo,livre:!V8.fazendo(),pr:prop(d),bat:-1,anda:0};
    if(d.toco){const T=fazToco();T.t=9;const s=Math.sin(player.yaw),c=Math.cos(player.yaw);g.tx=player.pos.x+s*.86;g.tz=player.pos.z+c*.86;T.g.position.set(g.tx,chao(g.tx,g.tz)-.04,g.tz);T.g.rotation.y=player.yaw;T.g.visible=true;}return g;};
  V8.gesto=(n,o={})=>comeca(n,o.dur,o.alvo);V8.gesto.lista=G;V8.gesto.agora=()=>g&&{n:g.d.n,e:+g.e.toFixed(2),u:+g.u.toFixed(2)};
  /* a coisa em que a mão vai mexer: o ponto de uso mais perto, ou a água mais perto */
  const perto=()=>{let b=null,m=2.7;for(const i of interactables){if(i.zone!==player.zone||(i.once&&i.used)||i.timer>0||i.r>3.2)continue;const d=Math.hypot(i.x-player.pos.x,i.z-player.pos.z);if(d<m&&(!i.cond||i.cond())){m=d;b=i;}}return b&&{x:b.x,z:b.z};};
  const agua=()=>{const p=player.pos;for(const r of[.7,1.2,1.8])for(let k=0;k<8;k++){const a=player.yaw+(k%2?1:-1)*Math.ceil(k/2)*PI/4,x=p.x+Math.sin(a)*r,z=p.z+Math.cos(a)*r,t=terrainAt(player.zone,x,z);if(t&&t.water)return{x,z,a};}return null;};
  const _faz=V8.faz;V8.faz=function(txt,dur,fim,som,passo){let n=null;for(const[r,k]of DE)if(r.test(txt)){n=k;break;}if(n==='encher'&&!(V8.agua&&V8.agua.aqui()!=null))n='encherPe';
    const alvo=n&&(G[n].perto||n==='pegar'||n==='encherPe'||n==='minerar')?perto():null;_faz(txt,dur,fim,som,passo);if(!n)return;const q=comeca(n,dur,alvo);if(q&&G[n].agua){const a=agua();if(a)q.vira=a.a;}};
  /* colher, cortar e minerar davam o fruto na hora: agora levam o tempo do gesto. Quem passa correndo arranca, como antes */
  const _tr=tryRest;tryRest=function(){if(!started||player.dead||transitioning)return _tr();if(V8.fazendo())return;const it=nearestInteract(),l=it&&it.label||'';const n=/^Colher/.test(l)?['colhendo',1.75]:/^Cortar lenha/.test(l)?['cortando lenha',4.3]:/^Minerar/.test(l)?['minerando',4.7]:null;
    if(!n||it.once||it.respawn||sela()||nada()||V8.carga||V8.ritmo()>4.2){if(n&&(it.once||it.respawn)&&V8.ritmo()<4.2&&!sela()&&!nada())comeca('colher',1.75,perto());return _tr();}
    V8.faz(n[0],n[1],()=>it.fn());};

  /* ---- um quadro de gesto ---- */
  const cabeca=o=>o.set(0,.035,.135).applyMatrix4(P.head.matrixWorld).applyMatrix4(gI);
  function pose(dt){const d=g.d,p=player;g.t+=dt;
    if(!g.fim){if(g.livre){if(g.t>=g.dur)g.fim=1;}else if(!V8.fazendo())g.fim=1;}
    if(p.rollT>0||V8.esquiva&&V8.esquiva.on||p.atkT>0||p.hurtT>.1||nada()||sela()||p.dead)g.fim=2;const anda=Math.hypot(p.vel.x,p.vel.z);
    /* chega perto e vira para a coisa */
    if(g.alvo&&!g.fim){const dx=g.alvo.x-p.pos.x,dz=g.alvo.z-p.pos.z,q=Math.hypot(dx,dz);if(q>.15)g.vira=Math.atan2(dx,dz);if(d.perto&&q>d.perto+.04&&g.t<1.2&&anda<.5){const s=Math.min(q-d.perto,1.7*dt),v=V(p.pos.x+dx/q*s,0,p.pos.z+dz/q*s);collide(v,.4,p.zone);p.pos.x=v.x;p.pos.z=v.z;V8.fazAqui();g.anda=1;}else g.anda=0;}
    if(g.vira!==undefined&&!g.fim){let a=g.vira-p.yaw;a=((a+PI)%(2*PI)+2*PI)%(2*PI)-PI;p.yaw+=a*(1-Math.exp(-dt*9));}
    g.e=g.fim?Math.max(0,g.e-dt/(d.ts||.4)*(g.fim>1?3.5:anda>.6?2:1)):g.anda?g.e:Math.min(1,g.e+dt/(d.te||.4));
    if(g.fim&&g.e<=0){if(g.pr)g.pr.visible=false;if(toco&&d.toco)toco.some=.9;g=null;return;}
    if(!g.fim){if(d.una)g.u=clamp(g.t/g.dur,0,1);else{const u0=g.u;g.u=((g.t-(d.te||.4)*.7)/d.T);g.u=g.u<0?0:g.u%1;if(d.bate&&u0<d.bate&&g.u>=d.bate&&g.e>.8){V8.som(d.som[0],p.pos.x,p.pos.z,{v:d.som[1],rate:d.som[2]*(.94+Math.random()*.12)});if(d.toco){toco.t=0;V8.poeira(g.tx,g.tz,2);}camShake=Math.max(camShake,.05);}}}
    d.fn(g.u,Y);const e=ss(0,1,g.e),w=Math.min(1,g.e*(d.solto?3:5));for(let i=0;i<NC;i++)X[i]=mix(EMPE[i],Y[i],e);
    const x=X,n=CH.length,m=P.m8,LL=-(m.knee+m.ankle),AH=m.hips+m.leg[1]-LL,y0=P.g.position.y;moldura();
    if(!d.solto){/* bacia e pernas */P.hips.position.x=mix(P.hips.position.x,x[1],w);P.hips.position.z=mix(P.hips.position.z,x[2],w);P.hips.position.y=mix(P.hips.position.y,AH+LL*x[0]-m.leg[1],w);q1.setFromEuler(E3.set(x[4],x[3],0));P.hips.quaternion.slerp(q1,w);
      q2.copy(P.hips.quaternion).invert();const sy=Math.sin(p.yaw),cy=Math.cos(p.yaw),sc=P.g.scale.y||1;
      for(const s of[0,1]){const o=n+8+s*4,fx=x[o],fz=x[o+2],mi=V8.espelho?-1:1,wx=P.g.position.x+(fx*mi*cy+fz*sy)*sc,wz=P.g.position.z+(-fx*mi*sy+fz*cy)*sc,gr=p.zone==='vila'?clamp((pisoH(wx,wz)-pisoH(P.g.position.x,P.g.position.z))/sc,-.30,.35):0;
        /* o pé sai do chão para trocar de lugar */const sobe=.09*Math.sin(PI*clamp(g.e,0,1))*(s?1:.55);v1.set(fx,x[o+1]+AH+gr+sobe,fz).sub(P.hips.position).applyQuaternion(q2);v1.x-=(s?1:-1)*m.leg[0];v1.y-=m.leg[1];
        const L=s?[P.legR,J().kneeR,J().ankleR]:[P.legL,J().kneeL,J().ankleL];const q0=L.map((b,i)=>(L['q'+i]=b.quaternion.clone()));V8.perna(L[0],L[1],L[2],v1,-m.knee,-m.ankle,x[o+3],x[4]);if(w<1)L.forEach((b,i)=>{q3.copy(b.quaternion);b.quaternion.copy(q0[i]).slerp(q3,w);});}}
    const br=Math.sin(g.t*2.1)*.012;q1.setFromEuler(E3.set(x[5]*.42+(d.solto?P.waist.rotation.x:0),x[6]*.4,0));P.waist.quaternion.slerp(q1,w);q1.setFromEuler(E3.set(x[5]*.58+br+(d.solto?P.torso.rotation.x:0),x[6]*.6+(d.solto?P.torso.rotation.y:0),x[7]));P.torso.quaternion.slerp(q1,w);
    /* a cabeça levanta o que o tronco baixou, para olhar as mãos e não o próprio peito */if(P.neck){q1.setFromEuler(E3.set(clamp(-x[5]*.18+x[8]*.5,-.6,.6),x[9]*.5,0));P.neck.quaternion.slerp(q1,w);q1.setFromEuler(E3.set(clamp(-x[5]*.12+x[8]*.5,-.6,.6),x[9]*.5,0));P.head.quaternion.slerp(q1,w);}
    P.g.updateMatrixWorld(true);cabeca(v2);const bx=v2.x,by=v2.y,bz=v2.z,o=n;
    let Dx=mix(x[o+4],bx+.03,x[11]),Dy=mix(x[o+5],by-(g.pr?.09:.05),x[11]),Dz=mix(x[o+6],bz+(g.pr?.15:.07),x[11]),Ex=mix(x[o],bx-.03,x[10]),Ey=mix(x[o+1],by-.05,x[10]),Ez=mix(x[o+2],bz+.05,x[10]);const wk=x[o+19];
    const na=x[11]>.3,nb=x[10]>.3;braco(1,Dx,Dy,Dz,Math.max(x[o+7],x[11])*w,x[13],na?1:.7,na?-.55:-.8,na?.1:-.45);
    /* a ferramenta de duas mãos: a esquerda segura o cabo, mais atrás do fio */
    if(g.pr){const wr=J().wristR,vis=(!d.vis||d.vis(g.u)||g.fim>0&&d.n!=='colher')&&g.e>.25&&!(g.fim&&g.e<.45)&&(!A.fora||A.u<PEGA)/* a mão larga a arma antes de pegar a coisa */;if(g.pr.parent!==wr)wr.add(g.pr);g.pr.visible=vis;g.pr.position.set(-.012,-.088,.014);if(g.pr.userData.nu)g.pr.rotation.set(-.62,0,0);
      if(wk>.02){wr.updateWorldMatrix(true,false);const y=v1.set(x[o+16],x[o+17],x[o+18]).normalize().negate(),lx=v3.set(1,0,0);lx.addScaledVector(y,-lx.dot(y)).normalize();const z=v4.crossVectors(lx,y);tm.makeBasis(lx,y,z);q1.setFromRotationMatrix(tm);wr.getWorldQuaternion(q2).premultiply(gQi).invert();g.pr.quaternion.slerp(q1.premultiply(q2),Math.min(1,wk*1.2));
        maoEm(1,v5).applyMatrix4(gI);y.set(x[o+16],x[o+17],x[o+18]).normalize();Ex=mix(Ex,v5.x-y.x*d.duas,wk);Ey=mix(Ey,v5.y-y.y*d.duas,wk);Ez=mix(Ez,v5.z-y.z*d.duas,wk);}}
    braco(0,Ex,Ey,Ez,Math.max(x[o+3],x[10],wk)*w,x[12],nb?1:.7,nb?-.55:-.8,nb?.1:-.45);
    /* dedos fechados no que seguram */}
  const _pa=V8.poseAll;V8.poseAll=function(dt){const sb=V8.escala&&V8.escala.on?V8.escala:null;V8.gestoOn=!!g&&!g.d.solto||!!sb;
    /* ao dar o passo até a coisa, a passada tem de ver o corpo andando */let sv=null;if(g&&g.anda&&!g.fim){sv=[player.vel.x,player.vel.z];player.vel.x=Math.sin(player.yaw)*1.7;player.vel.z=Math.cos(player.yaw)*1.7;}
    _pa(dt);if(sv){player.vel.x=sv[0];player.vel.z=sv[1];}if(!(dt>0)||typeof creatorOpen!=='undefined'&&creatorOpen)return;dt=Math.min(dt,.05);
    if(player.healT>0){if(!g)comeca('curar',player.healDur);}
    if(g)pose(dt);moldura();arma(dt,g&&(g.pr||!g.d.solto||g.d.livre)?g:sb&&sb.gesto);escudo(dt,!!g&&(!g.d.solto||g.d.costas)&&!g.fim||A.st==='guardada'&&A.u<.35);bainha();
    if(toco&&toco.g.visible){toco.t+=dt;const k=ss(0,.30,toco.t);toco.M.forEach((m,i)=>{const s=i?1:-1;m.position.x=s*k*.20;m.position.y=.42-k*k*.30;m.rotation.z=-s*k*1.15;m.visible=toco.t<.80;});toco.um.visible=toco.t>=.80;if(toco.some!==undefined&&(!g||!g.d.toco)&&(toco.some-=dt)<=0){toco.g.visible=false;toco.some=undefined;}}
    P.g.updateMatrixWorld(true);};
  /* os objetos nascem um por vez, com o jogo já aberto, para o primeiro gesto não dar tranco */
  let aq=0,aT=0;const FILA=['colher','beber','lenha','esfolar','comer','encher','encherPe','minerar'];const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);if(aq>FILA.length||!started||(aT+=dt)<2+aq*.35)return;const n=FILA[aq++];try{const o=n?prop(G[n]):fazToco().g;if(!o.parent)scene.add(o);o.visible=true;renderer.compileAsync(o,camera,scene).catch(()=>{});if(!g||g.pr!==o)o.visible=false;}catch(e){console.error('gesto '+n,e);}};
  /* guardada continua guardada ao voltar ao jogo */
  const _se=V8.saveExtra;V8.saveExtra=()=>({..._se(),bainha:A.st==='guardada'?1:0});
  const _ax=V8.applyExtra;V8.applyExtra=v=>{_ax(v);const q=v&&v.bainha?1:0;A.st=q?'guardada':'mao';A.u=A.alvo=q?0:1;A.fora=!!q;A.ped=null;};
}
