/* ---------- V8.44c — FAUNA: GALINHA E CORVO ----------
   Mesmo arquivo e mesmo material de 44; outro esqueleto (18 ossos) e outro passo: a cabeça fica parada no ar e o corpo passa por baixo dela.
   Cada lado tem duas asas: a fechada, colada no corpo, e a aberta. Abrir é trocar uma pela outra, rápido. */
{
  const F=V8.fauna,{Corpo,eul,base}=F,{sin,cos,PI,max,min,abs}=Math,{clamp,ss,mix}=V8,G=PI/180,H=Math.hypot,frac=x=>x-Math.floor(x);
  const NM=['corpo','pesc1','pesc2','cabeca','bico','cauda','dobE','dobD','asaE','maoE','asaD','maoD','coxaE','tarsoE','peE','coxaD','tarsoD','peD'],PAI=[-1,0,1,2,3,0,0,0,0,8,0,10,0,12,13,0,15,16];
  const _q=new THREE.Quaternion(),_d=new THREE.Vector3(),_v=new THREE.Vector3(),_w=new THREE.Vector3(),_K=new THREE.Vector3(),_m=new THREE.Matrix4();
  /* pose: cx cy cz corpo; a x/y/z corpo; n1 n2 c (x,y); bico; cauda (x, abre); aberta 0..1; asa (z,y,x) mão (z,y); pés [x,y,z,giro,dedos]×2 */
  class CorpoAve extends Corpo{constructor(D){super(D,NM);const R=this.R;this.L=[H(...R[12].clone().sub(R[13]).toArray()),H(...R[13].clone().sub(R[14]).toArray())];const polo=new THREE.Vector3(0,0,-1);this.Bp=[12,15].map(a=>{const d=R[a+2].clone().sub(R[a]).normalize(),la=d.clone().cross(polo).normalize(),b=(p,q)=>base(new THREE.Matrix4(),q.clone().sub(p).normalize(),la).clone().transpose();return[b(R[a],R[a+1]),b(R[a+1],R[a+2])];});
      this.m.boundingSphere.radius=D.h.H*3.2;}
    osso(n,x=0,y=0,z=0,e=1){const p=PAI[n],Q=this.Q[n];Q.copy(this.Q[p]).multiply(eul(_q,x,y,z));this.P[n].copy(this.R[n]).sub(this.R[p]).multiplyScalar(e).applyQuaternion(this.Q[p]).add(this.P[p]);}
    aplica(o){const{P,Q,R,b}=this;eul(Q[0],o.ax,o.ay,o.az);P[0].set(R[0].x+o.cx,R[0].y+o.cy,R[0].z+o.cz);const es=1+.30*ss(30,110,o.n1+o.n2)+(o.alto||0)*.25;this.osso(1,o.n1,o.y1);this.osso(2,o.n2,o.y2,0,es);this.osso(3,o.c,o.y3,o.zc||0,es);this.osso(4,o.bico);this.osso(5,o.cauda,o.caudaY||0);
      const A=o.aberta;for(const[i,s]of[[0,1],[1,-1]]){this.osso(6+i,0,0,-s*(o.solta||0));this.osso(8+i*2,o.ax_||0,s*o.ay_,s*o.az_);this.osso(9+i*2,0,s*o.my,s*o.mz);b[6+i].scale.setScalar(max(.001,1-A));const k=max(.001,A);b[8+i*2].scale.setScalar(k);b[9+i*2].scale.setScalar(k);P[9+i*2].sub(P[8+i*2]).multiplyScalar(k).add(P[8+i*2]);
        const a=12+i*3,p=o.pe[i];P[a].copy(R[a]).sub(R[0]).applyQuaternion(Q[0]).add(P[0]);const C=P[a+2].set(R[a+2].x+p[0]*s,R[a+2].y+p[1],R[a+2].z+p[2]);if(p[5]>0){_v.copy(C).sub(R[0]).applyQuaternion(Q[0]).add(P[0]);C.lerp(_v,p[5]);}_d.copy(C).sub(P[a]);let l=_d.length();const[l1,l2]=this.L;if(l>(l1+l2)*.998)l=(l1+l2)*.998;l=max(l,abs(l1-l2)+.004);_d.normalize();const pp=_w.set(0,0,-1).applyQuaternion(Q[0]);pp.addScaledVector(_d,-pp.dot(_d)).normalize();const c=clamp((l1*l1+l*l-l2*l2)/(2*l1*l),-1,1);P[a+1].copy(P[a]).addScaledVector(_d,l1*c).addScaledVector(pp,l1*Math.sqrt(1-c*c));_K.copy(P[a]).addScaledVector(_d,l);pp.crossVectors(_d,pp).normalize();
        Q[a].setFromRotationMatrix(base(_m,_v.copy(P[a+1]).sub(P[a]).normalize(),pp).multiply(this.Bp[i][0]));Q[a+1].setFromRotationMatrix(base(_m,_v.copy(_K).sub(P[a+1]).normalize(),pp).multiply(this.Bp[i][1]));C.copy(_K);Q[a+2].setFromEuler(new THREE.Euler(p[3]*G,0,0));if(p[5]>0)Q[a+2].slerp(_q.copy(Q[0]).multiply(eul(new THREE.Quaternion(),70,0,0)),p[5]);}
      for(let i=0;i<18;i++){b[i].position.copy(P[i]);b[i].quaternion.copy(Q[i]);}}}
  F.CorpoAve=CorpoAve;
  const NQ=['deita','bica','cisca','poeira','chama','sacode','abre','espia','pula'],VQ={deita:2.5,bica:9,cisca:7,poeira:2.5,chama:9,sacode:9,abre:12,espia:8,pula:14};
  F.poseAve=(R,vel,dt,o)=>{const C=R.F,D=C.D,E=D.E,h=D.h.H,x=R.x,T=x.t+=dt,s=R.seed,q=x.a||(x.a={...Object.fromEntries(NQ.map(n=>[n,0])),voo:0,man:0}),p=o.p||{},corvo=E.ave===2;
    R.v+=(min(vel,14)-R.v)*(1-Math.exp(-dt*12));const v=R.v/R.esc,mv=ss(.03,.16,v)*(1-q.voo);
    /* sem ordem: cisca, bica, ergue a cabeça e olha de lado */R.gt-=dt;if(R.gt<0){R.gt=.7+Math.random()*2.6;const r=Math.random();R.faz=o.alert||p.deita||p.poeira?'':r<(o.pasta??.6)*.7?'bica':r<.72&&!corvo&&o.pasta!==0?'cisca':'';}
    for(const n of NQ){let a=p[n]||0;if(!mv&&R.faz===n&&!o.voo)a=1;if(n==='bica'&&o.bica)a=1;if(n==='espia'&&o.alert)a=1;q[n]+=(a-q[n])*(1-Math.exp(-dt*VQ[n]));}q.voo+=((o.voo||0)-q.voo)*(1-Math.exp(-dt*9));q.man+=((o.manca||0)-q.man)*(1-Math.exp(-dt*4));
    x.lt-=dt;if(x.lt<0){x.lt=.35+Math.random()*(o.alert?.7:1.8);x.ly=(Math.random()-.5)*2;x.lx=(Math.random()-.5);}const sl=1-Math.exp(-dt*22);/* ave vira a cabeça de estalo */x.yl+=(x.ly*(1-q.bica)*(1-q.voo*.8)*(1-q.deita*.4)-x.yl)*sl;x.yx=(x.yx||0)+(x.lx-(x.yx||0))*sl;
    const P=x.pa||(x.pa={pe:[[0,0,0,0,0,0],[0,0,0,0,0,0]]});Object.assign(P,{cx:0,cy:0,cz:0,ax:0,ay:0,az:0,n1:0,n2:0,c:0,y1:x.yl*16,y2:x.yl*22,y3:x.yl*34,zc:x.yx*14,bico:0,cauda:0,caudaY:0,aberta:0,solta:0,ax_:0,ay_:0,az_:0,my:0,mz:0,alto:0});for(const e of P.pe)e.fill(0);
    P.ax+=1.2*sin(T*2.1+s);P.c-=1.2*sin(T*2.1+s);
    /* corvo depressa anda aos pulos; galinha corre com a asa meio aberta */const pulo=corvo?ss(.55,1.0,v):0,S=corvo?mix(.16,.42,pulo):mix(.16,.62,ss(.5,3.4,v)),DU=corvo?mix(.62,.34,pulo):mix(.66,.36,ss(.5,3.4,v));R.ph=frac(R.ph+v*dt/S);const d=S*DU,w=2*PI*R.ph;
    for(let i=0;i<2;i++){const f=frac(R.ph-(i?mix(.5,.06,pulo):0)),e=P.pe[i];if(f<DU){const u=f/DU;e[2]=(d/2-d*u)*mv;e[3]=26*ss(.72,1,u)*mv;e[1]=.03*h*ss(.75,1,u)*mv;}else{const u=(f-DU)/(1-DU);e[2]=mix(-d/2,d/2,u*u*(3-2*u))*mv;e[1]=(E.pata||.20)*h*sin(PI*u)*mv;e[3]=(46*(1-ss(.3,.9,u)))*mv;}}
    const cor=ss(1.4,3.2,v)*mv*(corvo?0:1);P.cy+=(.014*h*cos(w*2+.6)-.02*h)*mv*(1-pulo)+pulo*mv*h*.20*max(0,sin(PI*clamp((R.ph-DU)/(1-DU),0,1)));P.az+=(E.ginga??5)*sin(w)*mv*(1-pulo);P.ax+=6*mv*(1-cor)+22*cor;P.n1-=8*cor;
    /* cabeça parada, corpo passando: meio passo segura, e salta para a frente */const u=frac(R.ph*2),hb=mix(.5,-.5,ss(0,.72,u))+ss(.72,1,u)*1.0-(u>.72?0:0);P.n1+=18*hb*mv*(1-cor)*(1-pulo);P.n2-=6*hb*mv*(1-cor);P.c-=12*hb*mv*(1-cor);
    if(cor>.05){P.aberta=max(P.aberta,cor*.0);P.solta=16*cor+7*cor*sin(T*31);P.cauda+=14*cor;P.bico+=9*cor;}
    if(q.espia>0){const k=q.espia*(1-mv*.5);P.alto=k;P.n1-=14*k;P.n2-=12*k;P.c+=24*k;P.ax-=10*k;P.cauda+=6*k;}
    if(q.bica>0){const k=q.bica*(1-mv),j=E.bica,t=ss(.1,.5,.5+.5*sin(T*(corvo?9:11)+s));P.ax+=j[0]*k;P.cz-=j[4]*h*k;P.cy-=j[5]*h*k;P.n1+=j[1]*k*mix(.78,1,t);P.n2+=j[2]*k*mix(.80,1,t);P.c+=j[3]*k;P.cauda-=8*k;P.bico+=10*k*(1-t);}
    if(q.cisca>0){/* dois arranhões para trás e um passo para ver o que saiu */const k=q.cisca*(1-mv),u=frac(T*2.1),e=P.pe[T*1.05%1<.5?0:1],a=sin(PI*min(1,u*1.5));e[2]+=(.16-.42*ss(.12,.45,u))*h*k*(u<.66?1:0);e[1]+=.14*h*a*k*(u<.66?(u<.2?1:.5):0);e[3]+=34*a*k;P.ax+=13*k;P.n1+=34*k;P.n2+=20*k;P.c-=14*k;P.az+=4*k*sin(T*13);P.cy-=.03*h*k;}
    if(q.deita>0||q.poeira>0){const k=max(q.deita,q.poeira)*(1-mv);P.cy-=E.ninho*h*k;P.n1+=E.choco[0]*k;P.n2+=E.choco[1]*k;P.c+=E.choco[2]*k;P.ax-=3*k;for(const e of P.pe){e[1]+=.02*h*k;}P.solta+=9*k;
      if(q.poeira>.01){const g=q.poeira*(1-mv);P.az+=(22*sin(T*1.1+s)+7*sin(T*17))*g;P.solta+=(18+16*sin(T*17))*g;P.ay+=9*sin(T*8.5)*g;P.n1+=14*g*sin(T*1.1);P.cauda+=10*g*sin(T*17);}}
    if(q.chama>0){/* crocito: curva-se, abre o bico, estufa a garganta */const k=q.chama,u=max(0,sin(T*8));P.ax+=16*k*u;P.n1+=10*k*u-6*k;P.c-=22*k*u;P.bico+=24*k*u;P.solta+=12*k*u;P.cauda-=14*k*u;P.caudaY+=0;}
    if(q.sacode>0){const k=q.sacode,a=sin(T*34);P.az+=7*a*k;P.y3+=26*a*k;P.solta+=10*k*(1+a);P.cauda+=9*a*k;}
    /* asa aberta: susto, equilíbrio na queda do voo, ou voo */const ab=max(q.abre,0);if(ab>.02&&q.voo<.5){P.aberta=max(P.aberta,ss(.1,.6,ab));P.az_=(28+38*sin(T*26))*ab;P.mz=18*sin(T*26-.8)*ab;P.ay_=-14;P.my=-24;P.bico+=10*ab;}
    if(q.voo>.02){const k=q.voo,sb=o.plana?1-.85*o.plana:1,f=T*(E.bate||4.2)*2*PI;x.fa=(x.fa||0)+dt*(E.bate||4.2)*2*PI*mix(.35,1,sb);const a=x.fa,z=sin(a);P.aberta=max(P.aberta,ss(.05,.5,k));P.az_=mix(P.az_,(8+46*z)*sb+9*(1-sb),k);P.mz=mix(P.mz,(-6+34*sin(a-1.0))*sb-4*(1-sb),k);/* na subida a mão recolhe */P.my=mix(P.my,-30*max(0,cos(a))*sb,k);P.ay_=mix(P.ay_,-8*max(0,cos(a))*sb,k);P.ax_=-10*cos(a)*sb*k;
      P.cy+=(.55*h-.10*h*z*sb)*k;P.ax=mix(P.ax,(E.vooAx??14)+3*cos(a)*sb,k);P.n1=mix(P.n1,E.vooN[0],k);P.n2=mix(P.n2,E.vooN[1],k);P.c=mix(P.c,E.vooN[2],k);P.cauda=mix(P.cauda,E.vooN[3],k);for(const e of P.pe){e[5]=k;e[1]+=.50*h*k;e[2]-=.42*h*k;}}
    if(q.man>.02){const k=q.man,l=max(0,sin(w))*mv;P.az+=12*k*l;P.cy-=.05*h*k*l;P.solta+=14*k;P.pe[0][1]+=.05*h*k;}
    if(o.dor&&!x.dor)x.dt=0;x.dor=o.dor;if(x.dt<.5){x.dt+=dt;const k=ss(0,.06,x.dt)*(1-ss(.2,.5,x.dt));P.cy-=.12*h*k;P.solta+=30*k;P.n1-=16*k;P.bico+=26*k;}
    C.g.rotation.x=(o.slope||0)*(1-q.voo);C.aplica(P);};
  /* morte: bate asa no chão e para, de lado, com o pé encolhido */
  F.caiAve=(R,dt)=>{const C=R.F,D=C.D,E=D.E,h=D.h.H;R.dt=(R.dt||0)+dt;const T=R.dt,s=R.seed%2<1?1:-1,k=ss(0,.22,T),r=ss(.16,.55,T),z=(1-ss(.9,2.1,T))*ss(.3,.5,T),x=R.x,P=x.pa||(x.pa={pe:[[0,0,0,0,0,0],[0,0,0,0,0,0]]});
    Object.assign(P,{cx:-.1*h*s*r,cy:-E.ninho*h*k-(E.tomba||.05)*h*r,cz:0,ax:8*k,ay:20*r*s,az:-78*r*s,n1:20*k+34*r,n2:14*k+16*r,c:10*r,y1:0,y2:0,y3:0,zc:0,bico:12*r,cauda:6*r,caudaY:0,aberta:z>.1?1:0,solta:10*r,ax_:0,ay_:-20,az_:10+46*sin(T*30)*z,my:-40,mz:20*sin(T*30-.8)*z,alto:0});P.pe.forEach((e,i)=>{e[0]=0;e[1]=.25*h*r+.05*h*sin(T*19+i*2)*z;e[2]=(.10-.3*i)*h*r;e[3]=0;e[5]=r;});C.g.rotation.x*=1-min(1,dt*3);C.aplica(P);R.fim=T>=3;};
  F.esp.galinha={H:.30,ave:1,ninho:.34,tomba:.16,choco:[-16,-10,24],bica:[30,58,44,-20,.06,.06],vooN:[20,10,-20,-10],bate:6,pata:.22,tons:[[1,1,1],[1.75,3.0,5.0],[.15,.24,.42]]};
  F.esp.corvo={H:.20,ave:2,ninho:.26,tomba:.12,choco:[6,6,-8],bica:[30,46,34,-18,.05,.14],vooN:[34,16,-44,-4],bate:3.6,vooAx:16,pata:.16,ginga:7,tons:[[1,1,1]]};
}
