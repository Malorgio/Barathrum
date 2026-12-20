/* ---------- V8.4c — CRIATURAS DA NÉVOA ----------
   O erro é sempre o mesmo em cada espécie: por isso vira espécie, não defeito.
   contaOlhos: alto, um cotovelo a mais, não encosta no chão — arrasta a barra.
   puxa: baixo, sem cabeça; a boca é o peito; dois braços compridos demais.
   sinos: torre de carne com sino no lugar do rosto e sinos presos no corpo.
   raiz: tronco que já foi gente enterrada sem sino. */
{
  const PI=Math.PI,TAU=PI*2,{mix,ss,clamp,rnd}=V8,C=h=>{const c=new THREE.Color(h);return[c.r,c.g,c.b];},L3=(a,b,k)=>[mix(a[0],b[0],k),mix(a[1],b[1],k),mix(a[2],b[2],k)];
  /* pele: veias e poros, molhada */
  const N=256,cv=document.createElement('canvas');cv.width=cv.height=N;
  {const g=cv.getContext('2d'),r=rnd(404);g.fillStyle='#bdb6b2';g.fillRect(0,0,N,N);
   for(let i=0;i<900;i++){const x=r()*N,y=r()*N,s=2+r()*11,c=Math.round(120+r()*130);g.fillStyle=`rgba(${c},${c*.93|0},${c*.92|0},.16)`;for(const ox of[-N,0,N])for(const oy of[-N,0,N]){g.beginPath();g.ellipse(x+ox,y+oy,s,s*(.4+r()*.5),r()*3,0,7);g.fill();}}
   for(let i=0;i<26;i++){let x=r()*N,y=r()*N,a=r()*6;g.strokeStyle='rgba(58,30,38,.5)';g.lineWidth=.7+r()*1.6;g.beginPath();g.moveTo(x,y);for(let k=0;k<16;k++){a+=(r()-.5)*.9;x+=Math.cos(a)*6;y+=Math.sin(a)*6;g.lineTo(x,y);}g.stroke();}}
  const tex=new THREE.CanvasTexture(cv);tex.wrapS=tex.wrapT=THREE.RepeatWrapping;tex.colorSpace=THREE.SRGBColorSpace;
  const carne=new THREE.MeshStandardMaterial({map:tex,bumpMap:tex,bumpScale:2.2,vertexColors:true,roughness:.36,metalness:0});carne.userData.v8a=true;carne.envMapIntensity=1.1;
  const bronze=new THREE.MeshStandardMaterial({map:tex,bumpMap:tex,bumpScale:1.5,vertexColors:true,roughness:.46,metalness:.78});bronze.userData.v8a=true;
  const olho=new THREE.MeshBasicMaterial({vertexColors:true});
  V8.nevoaMat=carne;
  /* corpo em construção: três malhas (carne, metal, olhos) sobre os mesmos ossos */
  class Corpo{
    constructor(seed){this.m={carne:new V8.Pele(),bronze:new V8.Pele(),olho:new V8.Pele()};this.b=[];this.ch=[];this.r=rnd(seed);}
    osso(p,par=-1){this.b.push({p,par});return this.b.length-1;}
    /* tubo livre com transporte paralelo do quadro; pts:{p,r,ry,b,c} */
    tubo(P,seg=9,m='carne',lid=true){const g=this.m[m],f=g.count,n=P.length;let u=new THREE.Vector3(0,0,1),Ln=0;const T=[];
      for(let i=0;i<n;i++){const a=P[Math.max(0,i-1)].p,b=P[Math.min(n-1,i+1)].p;T.push(new THREE.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]).normalize());}
      if(Math.abs(T[0].dot(u))>.9)u.set(1,0,0);
      for(let i=0;i<n;i++){const t_=T[i];u.addScaledVector(t_,-u.dot(t_)).normalize();const v=t_.clone().cross(u),q=P[i];if(i)Ln+=Math.hypot(...q.p.map((x,k)=>x-P[i-1].p[k]));
        for(let j=0;j<=seg;j++){const a=j/seg*TAU,s=Math.sin(a),c=Math.cos(a),ry=q.ry??q.r,w=1+(q.n||0)*(V8.noise(j%seg*1.7+i*.6,i*1.3)-.5),x=v.x*s*q.r*w+u.x*c*ry*w,y=v.y*s*q.r*w+u.y*c*ry*w,z=v.z*s*q.r*w+u.z*c*ry*w,k=.86+this.r()*.28;
          g.v(q.p[0]+x,q.p[1]+y,q.p[2]+z,x,y,z,j/seg*Math.max(1,Math.round(q.r*9)),Ln*1.6,q.c.map(e=>e*k));g.bone(...q.b);}}
      for(let i=0;i<n-1;i++)for(let j=0;j<seg;j++){const a=f+i*(seg+1)+j,b=a+seg+1;g.i.push(a,a+1,b+1,a,b+1,b);}
      if(lid)for(const[k,o]of[[0,1],[n-1,0]]){const q=P[k],c=g.v(...q.p,0,o?-1:1,0,0,0,q.c);g.bone(...q.b);for(let j=0;j<seg;j++){const a=f+k*(seg+1)+j;o?g.i.push(c,a+1,a):g.i.push(c,a,a+1);}}}
    /* corrente de ossos com carne afinando: o atraso entre elos vira chicote */
    corrente(par,P,r0,r1,c0,c1,o={}){const ids=[];let last=par;for(let i=0;i<P.length-1;i++){last=this.osso(P[i],last);ids.push(last);}
      const pts=[],S=3;for(let i=0;i<P.length-1;i++)for(let k=0;k<S+(i===P.length-2?1:0);k++){const u=(i+k/S)/(P.length-1),a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(P.length-1,i+2)],t_=k/S,
          p=[0,1,2].map(q=>.5*(2*b[q]+(c[q]-a[q])*t_+(2*a[q]-5*b[q]+4*c[q]-d[q])*t_*t_+(3*b[q]-a[q]-3*c[q]+d[q])*t_*t_*t_));
          const kn=o.junta?1+o.junta*Math.max(0,1-Math.min(t_,1-t_)*3.4)*(i||k?1:0):1;
          pts.push({p,r:mix(r0,r1,Math.pow(u,.8))*kn,n:.25,c:L3(c0,c1,u),b:k===0&&i?[ids[i-1],ids[i],.5]:[ids[i]]});}
      this.tubo(pts,o.seg||8);this.ch.push({ids,ph:this.r()*6,tipo:o.tipo||'barra',lado:o.lado||0,n:ids.length});return ids;}
    sino(p,r,b,m='bronze'){const R=[[0,.16],[.10,.42],[.28,.56],[.62,.64],[.86,.82],[1.0,1.0],[1.04,.94],[.96,.84]],c=C(0x8a7448),v=C(0x3d4a3c);this.tubo(R.map(([y,k],i)=>({p:[p[0],p[1]-y*r*1.5+i*1e-4,p[2]],r:r*k,n:.04,c:L3(c,v,this.r()*.7),b:[b]})),14,m,false);}
    olhos(L){for(const[p,r,b,q]of L){this.m.carne.ball(p,r*1.35,b,C(0x4a383a),7,5);const d=q||[0,0,1],e=p.map((x,i)=>x+d[i]*r*.62);this.m.olho.ball(e,r,b,C(0xb9b598),8,6);this.m.olho.ball(e.map((x,i)=>x+d[i]*r*.72),r*.42,b,[.006,.005,.005],6,4);}}
    fim(H){const geos={};for(const k in this.m)if(this.m[k].count){const g=this.m[k].done();g.computeVertexNormals();
        const p=g.attributes.position,n=g.attributes.normal,M=new Map();for(let i=0;i<p.count;i++){const q=[p.getX(i),p.getY(i),p.getZ(i)].map(v=>Math.round(v*3e3)).join();(M.get(q)||M.set(q,[]).get(q)).push(i);}
        for(const a of M.values())if(a.length>1){let x=0,y=0,z=0;for(const i of a){x+=n.getX(i);y+=n.getY(i);z+=n.getZ(i);}const l=Math.hypot(x,y,z)||1;for(const i of a)n.setXYZ(i,x/l,y/l,z/l);}
        g.boundingSphere=new THREE.Sphere(new THREE.Vector3(0,H*.5,0),H*1.05);geos[k]=g;}return{geos,b:this.b,ch:this.ch,H};}
  }
  const pele=C(0xb3a39a),peleE=C(0x6d5a5c),osso=C(0xb9ac90),breu=C(0x2a2226);
  const MOLDES={
    contaOlhos(){const K=new Corpo(11),pv=K.osso([0,1.42,0]),cn=K.osso([0,1.75,.01],pv),pt=K.osso([0,2.15,0],cn),ps=K.osso([0,2.62,-.02],pt),cb=K.osso([0,2.92,.06],ps);
      K.tubo([[1.30,.10,.08],[1.42,.17,.12],[1.60,.115,.085],[1.78,.10,.08],[1.95,.17,.12],[2.15,.23,.155],[2.38,.25,.15],[2.52,.16,.11],[2.62,.065,.06],[2.80,.055,.055],[2.94,.06,.06]].map(([y,r,ry],i)=>({p:[0,y,i>8?(y-2.6)*.2:Math.sin(y*3)*.02],r,ry,n:.2,c:i>3&&i<8?pele:L3(pele,peleE,.6),b:i<3?[pv]:i<5?[cn]:i<8?[pt]:i<10?[ps]:[cb]})),13);
      /* cabeça: cacho de carne com olhos contados — nove */
      K.tubo([[2.86,.07],[2.95,.15],[3.08,.205],[3.22,.215],[3.36,.175],[3.47,.09],[3.52,.02]].map(([y,r])=>({p:[0,y,.06+(y-2.9)*.16],r,ry:r*.92,n:.42,c:L3(pele,peleE,K.r()*.5),b:[cb]})),13);
      K.olhos([[[0,3.16,.295],.052,cb],[[-.105,3.24,.262],.036,cb,[-.4,.1,.9]],[[.098,3.27,.262],.041,cb,[.4,.15,.9]],[[-.085,3.07,.258],.030,cb,[-.4,-.2,.9]],[[.10,3.10,.25],.027,cb,[.5,-.1,.85]],[[.02,3.36,.252],.033,cb,[0,.5,.86]],[[-.19,3.15,.14],.034,cb,[-.95,0,.3]],[[.20,3.20,.13],.030,cb,[.95,.1,.3]],[[-.03,3.02,.262],.021,cb,[0,-.4,.9]]]);
      for(const s of[-1,1]){for(let i=0;i<6;i++){const y=2.42-i*.085,w=.215-i*.010;let a=[s*.05,y+.03,-.15],P=[a,[s*w*1.06,y,-.02],[s*w*.80,y-.07,.135],[s*.045,y-.10,.185]];for(let k=0;k<3;k++)K.m.carne.horn(P[k],P[k+1],.016,pt,osso,.9);}
        K.corrente(pt,[[s*.24,2.46,0],[s*.43,1.98,.02],[s*.36,1.48,.14],[s*.46,.98,.02],[s*.42,.72,.10]],.062,.030,pele,peleE,{tipo:'braco',lado:s,junta:.5,seg:8});
        const h=K.b.length-1;for(let f=0;f<4;f++){const x=s*(.40+(f-1.5)*.030),z=.10+(f-1.5)*.02;K.m.carne.horn([x,.73,z],[x+s*(f-1.5)*.03,.48,z+.05],.014,h,peleE,.8);K.m.carne.horn([x+s*(f-1.5)*.03,.48,z+.05],[x+s*(f-1.5)*.05,.24,z+.01],.011,h,breu,.1);}}
      for(let i=0;i<8;i++){const a=i/8*TAU+.2,d=.10,q=.30+K.r()*.16;K.corrente(pv,[[Math.sin(a)*d,1.42,Math.cos(a)*d],[Math.sin(a)*(d+.08),1.0,Math.cos(a)*(d+.08)],[Math.sin(a)*(d+q*.5),.55,Math.cos(a)*(d+q*.5)],[Math.sin(a)*(d+q),.14,Math.cos(a)*(d+q)],[Math.sin(a+.5)*(d+q+.16),.04,Math.cos(a+.5)*(d+q+.16)]],.085,.012,L3(pele,peleE,.7),breu,{seg:7});}
      return Object.assign(K.fim(3.5),{no:{pv,cn,pt,ps,cb}});},
    puxa(){const K=new Corpo(23),pv=K.osso([0,.92,-.05]),cn=K.osso([0,1.10,0],pv),pt=K.osso([0,1.35,.06],cn),ps=K.osso([0,1.72,.12],pt),cb=K.osso([0,1.80,.16],ps);
      K.tubo([[.70,.16,.16],[.82,.33,.30],[1.0,.43,.40],[1.22,.47,.44],[1.45,.48,.41],[1.66,.40,.33],[1.80,.24,.22],[1.88,.08,.08]].map(([y,r,ry],i)=>({p:[0,y,(y-.8)*.16],r,ry,n:.30,c:i%2?pele:L3(pele,peleE,.5),b:i<2?[pv]:i<4?[cn]:[pt]})),15);
      /* boca vertical no peito, com dentes que cruzam */
      K.m.carne.ball([0,1.26,.46],[.085,.40,.07],pt,[.012,.006,.007],10,8);
      for(const s of[-1,1])for(let i=0;i<11;i++){const u=i/10,y=mix(.92,1.60,u),w=.10*Math.sin(u*PI)+.02,z=.50-Math.abs(u-.5)*.16;K.m.carne.horn([s*(w+.025),y,z-.015],[-s*w*.25,y+(i%2?.02:-.02),z+.055+(i%3)*.015],.016,pt,osso,.05);}
      /* cabeça afundada, sem rosto: só dois furos que escutam */
      K.tubo([[1.74,.10],[1.84,.135],[1.95,.125],[2.02,.05]].map(([y,r])=>({p:[0,y,.20+(y-1.74)*.4],r,n:.25,c:peleE,b:[cb]})),10);for(const s of[-1,1])K.m.carne.ball([s*.055,1.92,.385],[.022,.030,.02],cb,[.01,.006,.006],7,5);
      for(const s of[-1,1])K.corrente(pt,[[s*.42,1.58,.10],[s*.86,1.42,.22],[s*1.08,.88,.46],[s*1.02,.30,.86],[s*.82,.07,1.36],[s*.50,.06,1.82],[s*.26,.10,2.16]],.115,.024,pele,breu,{tipo:'braco',lado:s,seg:9,junta:.15});
      for(const[x,z,q]of[[-.26,.18,0],[.26,.18,1],[-.28,-.26,2],[.28,-.26,3]]){const s=Math.sign(x),f=z>0?1:-1;K.corrente(pv,[[x,.92,z],[x+s*.26,.78,z+f*.20],[x+s*.20,.40,z+f*.10],[x+s*.36,.02,z+f*.26]],.095,.030,peleE,breu,{tipo:'perna',lado:s,seg:7,junta:.4});K.ch[K.ch.length-1].q=q;}
      return Object.assign(K.fim(2.0),{no:{pv,cn,pt,ps,cb}});},
    sinos(){const K=new Corpo(37),pv=K.osso([0,2.5,0]),cn=K.osso([0,3.0,0],pv),pt=K.osso([0,3.7,0],cn),ps=K.osso([0,4.55,.02],pt),cb=K.osso([0,4.95,.06],ps);
      K.tubo([[2.2,.22,.2],[2.5,.38,.30],[2.85,.27,.22],[3.2,.30,.24],[3.6,.46,.34],[4.0,.50,.33],[4.3,.36,.25],[4.5,.14,.13],[4.8,.10,.10],[5.0,.12,.12]].map(([y,r,ry],i)=>({p:[Math.sin(y*1.3)*.05,y,(i>6?(y-4.5)*.12:0)],r,ry,n:.28,c:L3(pele,peleE,(i%3)*.35),b:i<2?[pv]:i<4?[cn]:i<7?[pt]:i<9?[ps]:[cb]})),14);
      K.sino([0,5.72,.12],.56,cb);K.tubo([[4.72,.02],[4.84,.20],[5.0,.30],[5.12,.28]].map(([y,r])=>({p:[0,y,.12],r,n:.4,c:breu,b:[cb]})),12);
      K.olhos(Array.from({length:7},(_,i)=>{const a=(i-3)*.42;return[[Math.sin(a)*.27,4.90+(i%2)*.06,.12+Math.cos(a)*.27],.034+(i%3)*.010,cb,[Math.sin(a),-.15,Math.cos(a)]];}));
      for(const[p,r]of[[[-.34,3.95,.24],.17],[[.36,3.72,.22],.21],[[-.10,3.45,.34],.14],[[.14,4.15,.30],.12],[[.0,3.62,-.36],.22]])K.sino(p,r,pt);
      for(const s of[-1,1]){const id=K.corrente(pt,[[s*.48,4.18,0],[s*.92,3.5,.05],[s*.78,2.66,.26],[s*1.0,1.85,.05],[s*.92,1.15,.25],[s*.80,.55,.36]],.115,.032,pele,peleE,{tipo:'braco',lado:s,junta:.45,seg:9});K.sino([s*.80,.62,.36],.15,id[4]);}
      for(let i=0;i<11;i++){const a=i/11*TAU,d=.20,q=.75+K.r()*.4;K.corrente(pv,[[Math.sin(a)*d,2.5,Math.cos(a)*d],[Math.sin(a)*(d+.14),1.8,Math.cos(a)*(d+.14)],[Math.sin(a)*(d+q*.45),1.0,Math.cos(a)*(d+q*.45)],[Math.sin(a)*(d+q),.22,Math.cos(a)*(d+q)],[Math.sin(a+.35)*(d+q+.4),.06,Math.cos(a+.35)*(d+q+.4)]],.17,.022,peleE,breu,{seg:7});}
      return Object.assign(K.fim(5.8),{no:{pv,cn,pt,ps,cb}});},
    raiz(){const K=new Corpo(53),pv=K.osso([0,.2,0]),cn=K.osso([0,.8,0],pv),pt=K.osso([0,1.4,.03],cn),ps=K.osso([0,1.95,0],pt),cb=K.osso([0,2.3,0],ps),cs=C(0x5c4a3a),ce=C(0x2c221a);
      K.tubo([[-.15,.52],[.10,.40],[.40,.29],[.85,.24],[1.25,.28],[1.60,.31],[1.95,.24],[2.30,.16],[2.55,.05]].map(([y,r],i)=>({p:[Math.sin(y*2.2)*.09,y,Math.cos(y*1.7)*.06-.06],r,ry:r*.86,n:.55,c:L3(cs,ce,K.r()*.7),b:i<2?[pv]:i<4?[cn]:i<6?[pt]:i<7?[ps]:[cb]})),13);
      /* ainda há um rosto no nó da madeira */
      K.m.carne.ball([.05,1.62,.22],[.13,.18,.10],pt,L3(pele,cs,.45),10,8);for(const s of[-1,1])K.m.carne.ball([.05+s*.047,1.67,.305],[.024,.018,.02],pt,[.008,.006,.005],7,5);K.m.carne.ball([.05,1.54,.305],[.030,.048,.02],pt,[.008,.005,.005],7,5);
      for(let i=0;i<7;i++){const a=i/7*TAU+.3,h=1.7+K.r()*.6,q=.9+K.r()*.4;K.corrente(i<4?ps:cb,[[Math.sin(a)*.12,h,Math.cos(a)*.12],[Math.sin(a)*q*.5,h+.50,Math.cos(a)*q*.5],[Math.sin(a+.2)*q,h+.46,Math.cos(a+.2)*q],[Math.sin(a+.35)*(q+.36),h-.02,Math.cos(a+.35)*(q+.36)],[Math.sin(a+.4)*(q+.42),h-.55,Math.cos(a+.4)*(q+.42)]],.085,.016,cs,ce,{tipo:'braco',lado:Math.sign(Math.sin(a))||1,seg:7,junta:.25});}
      for(let i=0;i<8;i++){const a=i/8*TAU,q=.9+K.r()*.7;K.corrente(pv,[[Math.sin(a)*.28,.22,Math.cos(a)*.28],[Math.sin(a)*q*.6,.16,Math.cos(a)*q*.6],[Math.sin(a+.25)*q,.05,Math.cos(a+.25)*q],[Math.sin(a+.5)*(q+.4),-.05,Math.cos(a+.5)*(q+.4)]],.11,.02,cs,ce,{seg:6});}
      return Object.assign(K.fim(2.9),{no:{pv,cn,pt,ps,cb}});}
  };
  const feito={};V8.ESPECIE={tentacular:'contaOlhos',agarrador:'puxa',tentacularMaior:'sinos',raizViva:'raiz'};
  V8.fiend=function(tipo){const D=feito[tipo]||(feito[tipo]=MOLDES[tipo]()),g=new THREE.Group(),bn=D.b.map(o=>{const b=new THREE.Bone(),q=o.par<0?[0,0,0]:D.b[o.par].p;b.position.set(o.p[0]-q[0],o.p[1]-q[1],o.p[2]-q[2]);return b;});
    D.b.forEach((o,i)=>(o.par<0?g:bn[o.par]).add(bn[i]));g.updateMatrixWorld(true);const ms=[],sk=new THREE.Skeleton(bn);
    for(const k in D.geos){const m=new THREE.SkinnedMesh(D.geos[k],k==='olho'?olho:k==='bronze'?bronze:carne);m.castShadow=k!=='olho';m.receiveShadow=k!=='olho';g.add(m);m.updateMatrixWorld(true);m.bind(sk,new THREE.Matrix4());m.boundingSphere=D.geos[k].boundingSphere.clone();ms.push(m);}
    return{g,ms,bn,D,tipo,seed:Math.random()*9,v:0,ph:0,s:{arma:0,golpe:0,olha:0,puxa:0,canta:0,cai:0,fere:0},py:bn[0].position.y};};
  /* st: arma (braços sobem), golpe (chicote desce), olha (encara), puxa (laça), canta (chama), fere */
  V8.poseFiend=function(F,vel,dt,st){const b=F.bn,D=F.D,n=D.no,S=F.s,T=t*.9+F.seed,tp=F.tipo;for(const k in S){const q=st[k]||0;S[k]+=(q-S[k])*(1-Math.exp(-dt*(k==='golpe'?24:k==='fere'?18:6)));}
    F.v+=(vel-F.v)*(1-Math.exp(-dt*5));const v=F.v;F.ph+=v*dt*(tp==='sinos'?1.1:2.0);const cai=S.cai;
    /* o passo errado: para, e então adianta tudo de uma vez */
    const hes=Math.sin(F.ph*2),r=(o,x,y,z)=>b[o].rotation.set(x,y,z);
    b[0].position.y=F.py*(1-cai*.80)+(tp==='raiz'?0:Math.sin(T*1.3)*.05)+hes*.04*Math.min(1,v);
    r(n.pv,Math.min(.25,v*.07)+cai*.9,Math.sin(T*.5)*.06,Math.sin(T*.7)*.05+cai*.5);
    r(n.cn,-S.arma*.22+S.golpe*.40+Math.sin(T*.9)*.04+cai*.4,S.golpe*.2,Math.sin(T*.8-.5)*.05+S.fere*.25);
    r(n.pt,-S.arma*.20+S.golpe*.35+S.canta*-.18+cai*.5,Math.sin(T*.6)*.07,Math.sin(T*.8-1)*.06+S.fere*.2);
    r(n.ps,S.arma*.18-S.canta*.2+cai*.5,0,Math.sin(T*.45)*.16*(1-S.olha));
    /* a cabeça inclina demais e só endireita quando encara */
    r(n.cb,(1-S.olha)*(.18+Math.sin(T*.37)*.14)-S.olha*.10+cai*.4,Math.sin(T*.29)*.35*(1-S.olha),(1-S.olha)*(.30*Math.sin(T*.41)+.22)+(S.olha>.5?Math.sin(t*43)*.02:0)+S.canta*Math.sin(t*5)*.22);
    for(const c of D.ch){const N=c.n;for(let i=0;i<N;i++){const o=c.ids[i],u=i/N,lag=i*.75,w=Math.sin(T*1.6+c.ph-lag),w2=Math.cos(T*1.2+c.ph*1.3-lag);
        if(c.tipo==='braco'){const k=i===0?1:.55;let x=w*.07,z=w2*.05*c.lado;
          if(tp==='raiz'){x=w*.16-S.arma*(.35-u*.2)+S.golpe*(.75)*(1-u*.4);z=w2*.12;}
          else if(tp==='puxa'){x=w*.05-S.arma*(i<2?.42:.10)+S.golpe*(i<2?.30:-.05)-S.puxa*(i<2?.28:-.06);z=w2*.06-(S.arma*.22-S.golpe*.30)*c.lado*(i<2?1:.2);}
          else{x=w*.08-S.arma*(i===0?1.75:.34)-S.golpe*(i===0?.75:-.10)-S.canta*(i===0?.5:.2)+(i?-.06:0)+v*.05*Math.sin(F.ph*2+(c.lado>0?PI:0)-lag);z=w2*.05+S.arma*.35*c.lado*(i?.2:1);}
          b[o].rotation.set(x*(1-cai)+cai*.2*k,0,z);}
        else if(c.tipo==='perna'){const q=F.ph*3+(c.q===0||c.q===3?0:PI),m=Math.min(1,v);b[o].rotation.set(i===0?Math.sin(q)*.40*m:i===1?Math.max(0,Math.cos(q))*-.35*m:w*.03,0,w2*.03);}
        else{const a=.10+.16*u;b[o].rotation.set(w*a-Math.min(.5,v*.12)*(i?.5:1)+cai*w*.2,0,w2*a);}}}
  };
  /* as espécies entram no lugar dos modelos antigos; articulações antigas viram grupos vazios */
  const mk=()=>new THREE.Group();
  V8.fiendRig=function(tipo){const g=new THREE.Group(),F=V8.fiend(V8.ESPECIE[tipo]||tipo),sc=.94+Math.random()*.14;F.g.scale.setScalar(sc);g.add(F.g);const k={g,F,torso:mk(),head:mk(),armL:mk(),armR:mk(),legL:mk(),legR:mk(),sword:null,shield:null,helm:null,cape:null,kind:'tentacular'};return k;};
}
