/* ---------- V8.4b — BICHOS: um corpo contínuo por animal, com esqueleto ----------
   Medidas em fração da altura da cernelha. Coluna = anéis da garupa ao focinho
   [z, y, raio x, raio y, osso]. Ossos: 0 corpo, 1 pescoço, 2 cabeça, 3-10 patas, 11-12 cauda. */
{
  const cv=document.createElement('canvas');cv.width=cv.height=128;
  {const g=cv.getContext('2d'),r=V8.rnd(91);g.fillStyle='#c9c9c9';g.fillRect(0,0,128,128);
   for(let i=0;i<1500;i++){const x=r()*128,y=r()*128,l=5+r()*9,c=Math.round(130+r()*125);g.strokeStyle='rgba('+c+','+c+','+c+',.5)';g.lineWidth=0.8;
     for(const oy of[0,-128]){g.beginPath();g.moveTo(x,y+oy);g.lineTo(x+(r()-0.5)*3,y+oy+l);g.stroke();}}}
  const fur=new THREE.CanvasTexture(cv);fur.wrapS=fur.wrapT=THREE.RepeatWrapping;fur.colorSpace=THREE.SRGBColorSpace;
  const mat=new THREE.MeshStandardMaterial({map:fur,bumpMap:fur,bumpScale:1.2,vertexColors:true,roughness:0.94});mat.userData.v8a=true;mat.envMapIntensity=0.8;
  const C=h=>{const c=new THREE.Color(h);return[c.r,c.g,c.b];};
  const KIND={
   lobo:{H:0.86,c:[0x6e6a64,0xa29a8c,0x35332f],leg:[0.062,0.034],sp:[[-.60,.90,.07,.08],[-.50,.89,.16,.19],[-.22,.88,.135,.165],[.08,.84,.175,.235],[.32,.86,.175,.26],[.48,.98,.15,.215,1],[.62,1.10,.12,.155,1],[.74,1.17,.115,.12,2],[.84,1.16,.095,.09,2],[.94,1.115,.052,.055,2],[1.06,1.095,.036,.038,2]],ear:[.055,.15],tail:[.62,.075,-0.95],eye:0xb58a3a},
   cachorro:{H:0.58,c:[0x7a5c3e,0xb09a7c,0x3a2c20],leg:[0.062,0.036],sp:[[-.60,.90,.07,.08],[-.50,.89,.16,.18],[-.22,.88,.135,.155],[.08,.84,.17,.225],[.32,.87,.16,.23],[.48,1.00,.12,.16,1],[.60,1.14,.10,.125,1],[.72,1.22,.12,.12,2],[.82,1.20,.10,.09,2],[.93,1.15,.058,.058,2],[1.06,1.13,.042,.042,2]],ear:[.06,.13],flop:1,tail:[.60,.045,-0.2],eye:0x2a1a10},
   cervo:{H:1.16,c:[0x8a6748,0xc2ab8a,0x4a3526],leg:[0.046,0.021],sp:[[-.50,.92,.06,.08],[-.42,.92,.145,.17],[-.18,.90,.135,.165],[.08,.86,.15,.205],[.28,.90,.125,.195],[.39,1.06,.085,.135,1],[.47,1.26,.065,.09,1],[.53,1.42,.07,.078,2],[.62,1.43,.062,.062,2],[.72,1.38,.04,.044,2],[.82,1.345,.030,.034,2]],ear:[.045,.15],side:1,tail:[.14,.04,-1.0],antler:1,eye:0x120c08},
   javali:{H:0.82,c:[0x4a3d32,0x6a594a,0x1f1a16],leg:[0.062,0.033],sp:[[-.62,.80,.08,.09],[-.52,.82,.18,.21],[-.22,.83,.205,.25],[.08,.84,.225,.30],[.32,.86,.215,.31],[.48,.80,.18,.25,1],[.60,.74,.15,.20,1],[.74,.68,.12,.15,2],[.88,.60,.085,.10,2],[1.02,.53,.056,.062,2],[1.13,.49,.052,.054,2]],ear:[.06,.13],tail:[.26,.016,-0.9],tusk:1,mane:1,eye:0x120c08},
   coelho:{H:0.25,c:[0x8c7a64,0xc6b9a2,0x4a3f34],leg:[0.09,0.055],sp:[[-.80,.70,.10,.12],[-.62,.74,.28,.34],[-.28,.82,.29,.38],[.06,.74,.23,.30],[.30,.74,.18,.24],[.42,.86,.14,.18,1],[.52,.98,.13,.15,1],[.62,1.06,.15,.16,2],[.76,1.03,.13,.135,2],[.88,.97,.085,.09,2],[.96,.95,.05,.055,2]],ear:[.07,.52],tail:[.14,.10,.5],eye:0x120c08},
   urso:{H:1.22,c:[0x6b4c34,0x8f6c4a,0x33241a],leg:[0.095,0.066],sp:[[-.56,.82,.10,.11],[-.46,.86,.22,.25],[-.20,.90,.235,.28],[.08,.92,.25,.31],[.30,.90,.235,.30],[.44,.88,.185,.235,1],[.55,.88,.15,.18,1],[.66,.90,.145,.15,2],[.76,.875,.11,.11,2],[.86,.835,.065,.068,2],[.95,.82,.048,.050,2]],ear:[.05,.07],tail:[.08,.04,-.8],eye:0x1a1008},
   caoNevoa:{H:1.06,c:[0x9a9a98,0x6e6a6a,0x2c282a],leg:[0.042,0.020],sp:[[-.46,.92,.05,.06],[-.38,.93,.10,.12],[-.14,.97,.075,.095],[.10,.90,.12,.19],[.27,.93,.10,.17],[.40,1.02,.06,.09,1],[.54,1.10,.05,.07,1],[.66,1.13,.07,.075,2],[.76,1.10,.05,.06,2],[.90,1.04,.030,.040,2],[1.02,1.0,.014,.024,2]],ear:[.03,.22],tail:[.95,.018,-.9],eye:0xd8dcd0,blind:1,ribs:1},
   porco:{H:0.62,c:[0x9a7466,0xb08c7c,0x54413a],leg:[0.065,0.040],sp:[[-.66,.82,.09,.10],[-.55,.80,.22,.25],[-.22,.76,.26,.31],[.10,.76,.26,.32],[.36,.78,.22,.27],[.52,.78,.18,.22,1],[.62,.76,.16,.19,1],[.74,.72,.14,.15,2],[.86,.66,.095,.10,2],[.97,.61,.070,.072,2],[1.03,.60,.070,.074,2]],ear:[.08,.13],flop:1,tail:[.16,.018,.6],eye:0x120c08},
   cabra:{H:0.68,c:[0x8f8577,0xb9af9e,0x3a332c],leg:[0.050,0.026],sp:[[-.56,.90,.07,.09],[-.46,.90,.16,.20],[-.18,.84,.19,.25],[.10,.82,.18,.25],[.30,.88,.14,.21],[.43,1.02,.09,.14,1],[.52,1.18,.07,.095,1],[.60,1.28,.085,.09,2],[.70,1.23,.07,.075,2],[.81,1.14,.045,.052,2],[.88,1.11,.038,.040,2]],ear:[.045,.15],side:1,tail:[.13,.03,.7],horns:1,beard:1,eye:0xa08838},
   ovelha:{H:0.64,c:[0xc2b9a6,0xcfc6b4,0x40382f],leg:[0.048,0.030],wool:1,sp:[[-.62,.86,.12,.14],[-.52,.86,.25,.28],[-.20,.82,.29,.33],[.10,.82,.28,.33],[.34,.88,.22,.28],[.47,1.00,.14,.18,1],[.56,1.08,.10,.12,1],[.65,1.10,.085,.09,2],[.76,1.04,.068,.072,2],[.87,.97,.046,.050,2],[.94,.95,.036,.038,2]],ear:[.045,.13],side:1,tail:[.16,.04,-1.1],eye:0x1a120a},
   mula:{H:1.28,c:[0x7d654d,0xa8927a,0x3a2e24],leg:[0.052,0.027],sp:[[-.52,.92,.07,.09],[-.43,.93,.16,.19],[-.16,.88,.165,.205],[.10,.86,.17,.22],[.30,.92,.13,.20],[.42,1.10,.085,.15,1],[.53,1.28,.068,.11,1],[.62,1.38,.075,.088,2],[.72,1.31,.065,.078,2],[.85,1.18,.048,.058,2],[.94,1.10,.044,.048,2]],ear:[.040,.22],tail:[.55,.035,-1.2],mane:1,eye:0x120c08},
   gato:{H:0.29,c:[0x5c5856,0x807870,0x2c2a2a],leg:[0.075,0.045],sp:[[-.80,.90,.08,.09],[-.66,.88,.17,.20],[-.28,.86,.155,.19],[.10,.82,.165,.215],[.36,.86,.15,.20],[.50,.96,.12,.15,1],[.60,1.06,.115,.13,1],[.72,1.14,.16,.15,2],[.83,1.12,.145,.125,2],[.92,1.07,.085,.075,2],[.97,1.055,.045,.04,2]],ear:[.065,.13],tail:[.95,.048,0.35],eye:0xb8a848}};
  const boneOf=(q,H)=>({p:[q[2]*0,q[1]*H,q[0]*H]});
  class Pele extends V8Geo{
    constructor(){super();this.si=[];this.sw=[];}
    bone(a,b=a,k=0){this.si.push(a,b,0,0);this.sw.push(1-k,k,0,0);}
    /* anéis {p:[x,y,z],rx,ry,b:[a,b,k],c}; seção perpendicular ao caminho no plano yz */
    loft(R,seg,col){const N=R.length,f=this.count;let L=0;
      for(let i=0;i<N;i++){const r=R[i],a=R[Math.max(0,i-1)].p,b=R[Math.min(N-1,i+1)].p;let ty=b[1]-a[1],tz=b[2]-a[2];const l=Math.hypot(ty,tz)||1;ty/=l;tz/=l;
        if(i)L+=Math.hypot(r.p[1]-R[i-1].p[1],r.p[2]-R[i-1].p[2]);
        for(let j=0;j<=seg;j++){const q=j/seg*6.2832,s=Math.sin(q),c=Math.cos(q);
          this.v(r.p[0]+s*r.rx,r.p[1]+c*r.ry*tz,r.p[2]-c*r.ry*ty,s,c*tz,-c*ty,j/seg*Math.max(1,Math.round(r.rx*14)),L*5,col(c,i/(N-1),r));this.bone(...r.b);}}
      for(let i=0;i<N-1;i++)for(let j=0;j<seg;j++){const a=f+i*(seg+1)+j,b=a+seg+1;this.i.push(a,a+1,b+1,a,b+1,b);}
      for(const [k,rv] of[[0,1],[N-1,0]]){const r=R[k],c0=this.v(...r.p,0,0,rv?-1:1,0,0,col(0,k/(N-1),r));this.bone(...r.b);
        for(let j=0;j<seg;j++){const a=f+k*(seg+1)+j;rv?this.i.push(c0,a+1,a):this.i.push(c0,a,a+1);}}}
    ball(c,r,bn,col,sa=8,sb=6){const f=this.count,R=Array.isArray(r)?r:[r,r,r];for(let i=0;i<=sb;i++)for(let j=0;j<=sa;j++){const u=i/sb*Math.PI,q=j/sa*6.2832,x=Math.sin(u)*Math.sin(q),y=Math.cos(u),z=Math.sin(u)*Math.cos(q);this.v(c[0]+x*R[0],c[1]+y*R[1],c[2]+z*R[2],x,y,z,j/sa,i/sb,col);this.bone(bn);}
      for(let i=0;i<sb;i++)for(let j=0;j<sa;j++){const a=f+i*(sa+1)+j,b=a+sa+1;this.i.push(a,b,b+1,a,b+1,a+1);}}
    horn(a,b,r,bn,col,r1=0.15){const f=this.count,d=new THREE.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]).normalize(),u=new THREE.Vector3(0.31,0.2,0.93).cross(d).normalize(),w=d.clone().cross(u);
      for(const [p,k] of[[a,1],[b,r1]])for(let j=0;j<=8;j++){const q=j/8*6.2832,n=u.clone().multiplyScalar(Math.cos(q)).addScaledVector(w,Math.sin(q));this.v(p[0]+n.x*r*k,p[1]+n.y*r*k,p[2]+n.z*r*k,n.x,n.y,n.z,j/8,k,col);this.bone(bn);}
      for(let j=0;j<8;j++){const x=f+j;this.i.push(x,x+1,x+10,x,x+10,x+9);}}
    /* orelha: folha em concha, da base a à ponta b; por dentro clara, por fora da cor do pelo */
    concha(a,b,w,bn,fora,dentro,vira){const d=new THREE.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]),l=d.length();d.divideScalar(l);const fr=new THREE.Vector3(vira*.55,-.15,1).normalize(),x=new THREE.Vector3().crossVectors(d,fr).normalize(),n=new THREE.Vector3().crossVectors(x,d);
      for(const lado of[0,1]){const f=this.count;for(let i=0;i<=7;i++)for(let j=0;j<=6;j++){const u=i/7,v=j/3-1,W=w*(.42+1.0*Math.sin(Math.min(1,u*1.12)*2.75))*(u>.97?.12:1),c=w*(.75*(1-v*v)*(1-u*.6)+(lado?0:.10)),p=[0,1,2].map(k=>a[k]+d.getComponent(k)*l*u+x.getComponent(k)*v*W-n.getComponent(k)*(c-.10*l*u*u));this.v(p[0],p[1],p[2],0,1,0,j/6*.4,u*.6,lado?dentro:fora);this.bone(bn);}
        for(let i=0;i<7;i++)for(let j=0;j<6;j++){const q=f+i*7+j;lado?this.i.push(q,q+1,q+8,q,q+8,q+7):this.i.push(q,q+8,q+1,q,q+7,q+8);}}}
    done(){const g=this.build();g.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(this.si,4));g.setAttribute('skinWeight',new THREE.Float32BufferAttribute(this.sw,4));return g;}
  }
  const cache={};
  function quad(kind,tone=0){
    const key_=kind+'#'+(tone||0);if(cache[key_])return cache[key_];const K=KIND[kind],H=K.H,g=new Pele(),tv=V8.rnd(tone*31+kind.length*5+2),tk=1.35+tv()*0.65,gr=tone%3===2?0.45:tone%3*0.12,vr=c=>{const k=C(c),L=V8.lum({r:k[0],g:k[1],b:k[2]})*1.25;return k.map(v=>V8.mix(v,L,gr)*tk);},top=vr(K.c[0]),bel=vr(K.c[1]),drk=C(K.c[2]),r=V8.rnd(kind.length*7+3+tone*13);
    const mix=(a,b,k)=>[0,1,2].map(i=>V8.mix(a[i],b[i],k)),sh=c=>{const s=0.93+r()*0.14;return c.map(v=>v*s);};
    const S=K.sp,nk=S.findIndex(q=>q[4]===1),hd=S.findIndex(q=>q[4]===2);
    /* subdivide a coluna com Catmull-Rom: silhueta sem degrau */
    const R=[];const at=(i,k)=>S[V8.clamp(i,0,S.length-1)][k],cr=(a,b,c,d,t)=>0.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);
    for(let i=0;i<S.length-1;i++)for(let s=0;s<6;s++){const t=s/6,q=[0,1,2,3].map(k=>cr(at(i-1,k),at(i,k),at(i+1,k),at(i+2,k),t)),u=i+t;
      const b=u<nk-1?[0]:u<nk+1?[0,1,(u-nk+1)/2]:u<hd-1?[1]:u<hd?[1,2,u-hd+1]:[2];R.push({p:[0,q[1]*H,q[0]*H],rx:q[2]*H,ry:q[3]*H,b});}
    const e=S[S.length-1];R.push({p:[0,e[1]*H,e[0]*H],rx:e[2]*H,ry:e[3]*H,b:[2]});
    /* carne sob o pelo: espádua e coxa cheias, flanco cavado, linha do lombo */if(!K.wool)for(const q of R){const z=q.p[2]/H;if(q.b[0]!==0)continue;q.rx*=1+.10*Math.exp(-Math.pow((z-.20)/.10,2))+.09*Math.exp(-Math.pow((z+.38)/.11,2))-.07*Math.exp(-Math.pow((z+.20)/.09,2));}
    /* espádua e anca têm a cor da pata; o claro da barriga fica só entre elas */const zF=(S[4][0]-.02)*H,zT=(S[1][0]+.06)*H,junto=u=>{const z=R[Math.min(R.length-1,Math.round(u*(R.length-1)))].p[2];return Math.max(1-V8.ss(.09,.17,Math.abs(z-zF)/H),1-V8.ss(.11,.19,Math.abs(z-zT)/H));};
    g.loft(R,24,(c,u,q)=>sh(u>0.965?drk:mix(top,c<-0.35?mix(bel,top,.92*junto(u)):c>0.75?mix(top,drk,0.45):top,V8.ss(0.3,0.9,Math.abs(c)))));
    /* patas: frente reta com carpo; trás com joelho e jarrete */
    const sx=S[3][2]*0.62,J=[];const legs=[[-1,1],[1,1],[-1,0],[1,0]];
    legs.forEach(([s,fr],i)=>{const b=3+i*2,x=s*(fr?sx:S[1][2]*0.72)*H,z0=(fr?S[4][0]-0.02:S[1][0]+0.06)*H,[a,t]=K.leg,w=a*H,n=t*H;
      const P=fr?[[.80,0,1.25,2.1],[.62,-.01,1.35,1.9],[.46,-.03,.95,1.15],[.33,0,.78,.82],[.22,0,.60,.62],[.08,0,.62,.66],[.035,.03,.95,1.3],[.0,.045,.90,1.35]]
        :[[.86,-.03,1.35,2.5],[.66,.05,1.45,2.3],[.50,.05,1.0,1.45],[.36,-.07,.66,.95],[.26,-.13,.62,.78],[.14,-.10,.56,.60],[.035,-.05,.95,1.3],[.0,-.03,.90,1.35]];
      /* largura do corpo na altura y, medida nos anéis do próprio corpo: a pata nasce por dentro dela e só aflora como músculo */
      const larg=(y,z,m)=>{let r=1e9;for(const o of[-m,0,m]){let q=null,d=1e9;for(const e of R)if(e.b[0]===0&&Math.abs(e.p[2]-z-o)<d){d=Math.abs(e.p[2]-z-o);q=e;}const v=(y-q.p[1])/q.ry;r=Math.min(r,Math.abs(v)<1?q.rx*Math.sqrt(1-v*v):0);}return r;},baixo=(()=>{let q=null,d=1e9;for(const e of R)if(e.b[0]===0&&Math.abs(e.p[2]-z0)<d){d=Math.abs(e.p[2]-z0);q=e;}return q.p[1]-q.ry;})();
      const perna=([y,z,rx,ry],j)=>{let X=Math.abs(x)*(1-(1-y)*.10);const yy=y*H,k=V8.ss(baixo-.02*H,baixo+.10*H,yy);if(k>0){const lw=larg(Math.max(yy,baixo+.05*H),z0+z*H,ry*.75),fora=lw*(j<1?.70:j<2?.90:1.0);X=V8.mix(X,Math.min(X,fora-rx),k);}return s*X;};
      const hk=fr?.33:.26,hz=fr?0:-.13;J.push([[x,(fr?.66:.74)*H,z0],[x,hk*H,z0+hz*H]]);
      /* pata sem degrau: a mesma medida, com curva entre as juntas */const Pm=P.map(([y,z,rx,ry],k)=>[y,z,k<3?w*rx*.72:n*rx*1.25,k<3?w*ry*.80:n*ry*1.25]),PP=[];for(let k=0;k<Pm.length-1;k++)for(let t=0;t<3;t++){const e=k>=Pm.length-3,a=Pm[Math.max(0,k-1)],b_=Pm[k],c=Pm[k+1],d=Pm[Math.min(Pm.length-1,k+2)];PP.push([0,1,2,3].map(j=>e?b_[j]+(c[j]-b_[j])*t/3:cr(a[j],b_[j],c[j],d[j],t/3)));}PP.push(Pm[Pm.length-1]);
      /* o alto da pata morre dentro do corpo: a boca aberta do tubo aparecia na coxa e na espádua */for(let j=0;j<4;j++){const f=[.30,.66,.88,1][j];PP[j]=[PP[j][0]-(3-j)*.006,PP[j][1],PP[j][2]*f,PP[j][3]*f];}
      g.loft(PP.map(([y,z,rx,ry],j)=>({p:[perna([y,z,rx,ry],j),y*H+0.004,z0+z*H],rx,ry,b:y>hk+0.08?[b]:y<hk-0.05?[b+1]:[b,b+1,V8.clamp((hk+.08-y)/.13,0,1)]})),14,(c,u)=>sh(mix(mix(top,bel,0.22*V8.ss(.12,.30,u)*(1-V8.ss(0.2,0.5,u))),drk,V8.ss(0.45,1,u)*0.75)));});
    /* cauda */
    const [tl,tr,ta]=K.tail,tb=[0,S[0][1]*H,S[0][0]*H],T=[],dir=k=>ta-k*0.25;let ty=tb[1]+0.02*H,tz=tb[2]+0.05*H;
    for(let k=0;k<=6;k++){const u=k/6;T.push({p:[0,ty,tz],rx:tr*H*(0.55+Math.sin(Math.min(1,u*1.15)*Math.PI*0.85)*0.6)*(u>0.95?0.3:1),ry:tr*H*(0.55+Math.sin(Math.min(1,u*1.15)*Math.PI*0.85)*0.6)*(u>0.95?0.3:1),b:u<0.4?[11]:u<0.6?[11,12,0.5]:[12]});
      ty+=Math.sin(dir(u))*tl*H/6;tz-=Math.cos(dir(u))*tl*H/6;}
    g.loft(T.reverse(),8,(c,u)=>sh(mix(top,drk,u<0.25?0.8:0.25)));T.reverse();
    /* orelhas, olhos, galhada, presas, crina */
    const h0=S[hd],hx=h0[2]*H,hy=h0[1]*H,hz=h0[0]*H,hr=h0[3]*H,br=S[hd+1];
    for(const s of[-1,1]){const [er,el]=K.ear,a=[s*hx*0.62,hy+hr*0.62,hz-hr*0.1];
      g.concha(a,K.side?[s*(hx*0.6+el*H*0.85),hy+hr*0.7+el*H*0.4,hz-el*H*0.3]:K.flop?[s*(hx*1.35),hy-el*H*0.35,hz+er*H*0.3]:[s*hx*0.85,hy+hr*0.6+el*H,hz-hr*0.2-(el>0.3?el*H*0.35:0)],er*H*(K.side?.62:.80),2,mix(top,drk,.25),mix(bel,drk,.30),s);
      if(!K.blind)g.ball([s*br[2]*H*0.86,(br[1]+br[3]*0.32)*H,(br[0]+0.01)*H],[.007*H+.002,.0145*H+.0025,.017*H+.003],2,[0.012,0.010,0.009],12,8);
      /* um olho só: a segunda bola lia como olho dobrado. A pálpebra é uma dobra do pelo por cima */if(!K.blind)g.ball([s*br[2]*H*0.84,(br[1]+br[3]*0.32+.0125)*H,(br[0]+0.008)*H],[.008*H+.002,.008*H+.002,.022*H+.003],2,mix(top,drk,.45),10,6);
      if(K.antler){const k=H,c=C(0x6a5840),b0=[s*hx*0.4,hy+hr*0.8,hz-0.01*k],b1=[s*0.15*k,hy+0.20*k,hz-0.12*k],b2=[s*0.27*k,hy+0.42*k,hz-0.06*k],b3=[s*0.22*k,hy+0.60*k,hz+0.04*k];
        g.horn(b0,b1,.020*k,2,c,.8);g.horn(b1,b2,.016*k,2,c,.75);g.horn(b2,b3,.012*k,2,c);g.horn(b0.map((v,i)=>V8.mix(v,b1[i],.35)),[s*0.12*k,hy+0.19*k,hz+0.12*k],.012*k,2,c);g.horn(b1,[s*0.22*k,hy+0.30*k,hz+0.07*k],.012*k,2,c);g.horn(b2,[s*0.36*k,hy+0.52*k,hz-0.12*k],.011*k,2,c);}
      if(K.horns){const a=[s*hx*.45,hy+hr*.75,hz-.01*H],b=[s*hx*.8,hy+.20*H,hz-.10*H],c=[s*hx*1.2,hy+.24*H,hz-.27*H],k=C(0x5a5044);g.horn(a,b,.026*H,2,k,.75);g.horn(b,c,.019*H,2,k);}
      if(K.tusk)g.horn([s*.050*H,.50*H,1.02*H],[s*.085*H,.62*H,1.06*H],.014*H,2,C(0xcfc3a4));}
    if(K.beard)for(let i=0;i<5;i++)g.horn([(i-2)*.008*H,1.10*H,.80*H],[(i-2)*.014*H,.96*H,.78*H],.011*H,2,bel);
    if(K.ribs)for(const s of[-1,1])for(let i=0;i<5;i++){const z=(-.06+i*.07)*H;g.horn([s*.085*H,1.06*H,z],[s*.112*H,.82*H,z+.03*H],.010*H,0,[.42,.40,.34],.6);}
    if(K.wool)for(let i=0;i<170;i++){const u=r(),q=(r()*1.7-.85)*Math.PI,z=V8.mix(-.60,.40,u),w=.245+.05*Math.sin(u*3.1),x=Math.sin(q)*w*H,y=(.84+Math.cos(q)*(w+.04))*H;g.ball([x,y,z*H],[(.05+r()*.035)*H,(.045+r()*.03)*H,(.05+r()*.035)*H],0,sh(top),6,4);}
    if(K.mane)for(let i=0;i<46;i++){const u=i/46,z=V8.mix(-.35,.58,u)*H,y=(V8.mix(1.04,1.10,Math.sin(u*3.1))-V8.ss(.7,1,u)*.14)*H,x=(r()-.5)*.06*H;g.horn([x,y-.06*H,z],[x*1.6,y+.055*H,z-.07*H],.012*H,u>.8?1:0,drk);}
    const geo=g.done();geo.computeVertexNormals();
    /* costura do tubo: média das normais nas bordas coincidentes */
    {const p=geo.attributes.position,n=geo.attributes.normal,M=new Map();for(let i=0;i<p.count;i++){const k=[p.getX(i),p.getY(i),p.getZ(i)].map(v=>Math.round(v*4e3)).join();(M.get(k)||M.set(k,[]).get(k)).push(i);}
     for(const a of M.values())if(a.length>1){let x=0,y=0,z=0;for(const i of a){x+=n.getX(i);y+=n.getY(i);z+=n.getZ(i);}const l=Math.hypot(x,y,z)||1;for(const i of a)n.setXYZ(i,x/l,y/l,z/l);}}
    geo.boundingSphere=new THREE.Sphere(new THREE.Vector3(0,H*0.7,0),H*1.6);
    const nb=S[nk];return cache[key_]={geo,H,J,neck:[0,nb[1]*H*0.97,(nb[0]-.06)*H],head:[0,(S[hd][1]-.03)*H,(S[hd][0]-.06)*H],tail:tb,tail2:T[3].p,leg:0.72*H};
  }
  function chick(tone){
    const id='g'+tone;if(cache[id])return cache[id];const g=new Pele(),r=V8.rnd(tone+3),c0=C([0x8a5a36,0xb9ad98,0x3a322c][tone%3]),c1=C([0x3a2a20,0x8a8072,0x1c1a1a][tone%3]),sh=c=>{const s=0.8+r()*0.4;return c.map(v=>v*s);};
    const B=[[-.21,.30,.02,.03,0],[-.16,.28,.06,.075,0],[-.06,.23,.095,.105,0],[.05,.215,.095,.11,0],[.12,.25,.07,.085,0],[.155,.32,.042,.05,1],[.17,.385,.030,.032,1],[.18,.43,.033,.034,2],[.205,.44,.028,.027,2],[.225,.437,.012,.012,2]];
    g.loft(B.map(q=>({p:[0,q[1],q[0]],rx:q[2],ry:q[3],b:[q[4]]})),12,(c,u)=>sh(c>0.2?c0:[0,1,2].map(i=>V8.mix(c0[i],c1[i],.35))));
    for(const s of[-1,1]){g.ball([s*.088,.245,-.02],[.022,.065,.11],0,sh(c1),8,6);g.ball([s*.027,.447,.205],.0065,2,[.01,.01,.01],6,4);}
    for(let i=0;i<9;i++){const a=(i-4)*.13;g.horn([a*.12,.30,-.16],[a*.35,.43-Math.abs(a)*.1,-.30-.02*(i%2)],.024,11,sh(c1),.35);}
    g.horn([0,.437,.222],[0,.428,.258],.012,2,C(0xb08a3c));for(let i=0;i<4;i++)g.ball([0,.474-Math.abs(i-1.3)*.004,.168+i*.013],[.005,.015,.010],2,C(0x8f1c20),6,4);g.ball([0,.405,.218],[.006,.016,.008],2,C(0x8f1c20),6,4);
    const J=[];[-1,1].forEach((s,i)=>{const x=s*.045,b=3+i*2,y=C(0xb08a48);J.push([[x,.17,.0],[x,.09,-.015]]);g.horn([x,.17,.0],[x,.09,-.015],.026,b,sh(c0),.35);g.horn([x,.095,-.015],[x,.012,.0],.0075,b+1,y,.8);for(const d of[-.5,0,.5])g.horn([x,.012,0],[x+Math.sin(d)*.05,.004,Math.cos(d)*.05],.006,b+1,y,.4);g.horn([x,.012,0],[x,.004,-.026],.005,b+1,y,.4);});
    const geo=g.done();geo.computeVertexNormals();geo.boundingSphere=new THREE.Sphere(new THREE.Vector3(0,.25,0),.5);
    return cache[id]={geo,H:.3,J,neck:[0,.28,.12],head:[0,.40,.17],tail:[0,.30,-.16],tail2:[0,.34,-.2],leg:.17,bird:1};
  }
  function crow(){if(cache.corvo)return cache.corvo;const g=new Pele(),r=V8.rnd(77),c=C(0x15151a),c2=C(0x24242c),sh=k=>{const s=.7+r()*.8;return k.map(v=>v*s);};
    const B=[[-.17,.150,.012,.012,0],[-.12,.150,.034,.032,0],[-.03,.155,.052,.054,0],[.05,.175,.048,.052,0],[.095,.21,.032,.034,1],[.125,.235,.032,.032,2],[.155,.236,.022,.021,2],[.170,.234,.010,.011,2]];
    g.loft(B.map(q=>({p:[0,q[1],q[0]],rx:q[2],ry:q[3],b:[q[4]]})),10,()=>sh(c));g.horn([0,.236,.165],[0,.226,.225],.011,2,C(0x101012));
    for(const s of[-1,1]){g.ball([s*.026,.245,.145],.0045,2,[.5,.5,.45],5,4);const b=s<0?3:5;
      for(let i=0;i<7;i++){const z=.05-i*.026,q=i/6;g.horn([s*.035,.185,.05-q*.06],[s*(.16+.02*(1-q)),.185,z+.01],.017,b,sh(c2),.9);g.horn([s*.15,.185,.045-q*.05],[s*(.30+.10*Math.cos(q*1.5)),.183,.05-q*.17],.015,b+1,sh(c2),.3);}
      const x=s*.02;g.horn([x,.115,0],[x,.005,.005],.005,0,c,.8);g.horn([x,.006,.005],[x,.003,.035],.004,0,c,.4);}
    for(let i=0;i<5;i++)g.horn([(i-2)*.008,.150,-.12],[(i-2)*.022,.140,-.25],.013,11,sh(c2),.5);
    const geo=g.done();geo.computeVertexNormals();geo.boundingSphere=new THREE.Sphere(new THREE.Vector3(0,.2,0),.5);
    return cache.corvo={geo,H:.2,J:[[[-.03,.185,.02],[-.155,.185,.02]],[[.03,.185,.02],[.155,.185,.02]]],neck:[0,.19,.07],head:[0,.22,.11],tail:[0,.15,-.12],tail2:[0,.15,-.18],leg:.15,bird:2};}
  V8.Pele=Pele;V8.peloMat=mat;V8.beasts=[];
  V8.beast=function(kind,o={}){if(V8.fauna.tem(kind))return V8.fauna.novo(kind,o);/* corpo esculpido: 44-fauna */
    const D=kind==='galinha'?chick(o.tone||0):kind==='corvo'?crow():quad(kind,o.tone||0),g=new THREE.Group(),bn=[];const mk=(p,par)=>{const b=new THREE.Bone();const q=par?par.userData.o:[0,0,0];b.userData.o=p;b.position.set(p[0]-q[0],p[1]-q[1],p[2]-q[2]);(par||g).add(b);bn.push(b);return b;};
    const root=mk([0,D.leg,0]),nk=mk(D.neck,root),hd=mk(D.head,nk);
    for(let i=0;i<4;i++){const j=D.J[i]||[[0,D.leg,0],[0,D.leg,0]],a=mk(j[0],root);mk(j[1],a);}
    const t1=mk(D.tail,root);mk(D.tail2,t1);
    g.updateMatrixWorld(true);const m=new THREE.SkinnedMesh(D.geo,mat);m.castShadow=true;m.receiveShadow=true;g.add(m);m.updateMatrixWorld(true);
    const sk=new THREE.Skeleton(bn);m.bind(sk,new THREE.Matrix4());m.boundingSphere=D.geo.boundingSphere.clone();
    const rig={g,m,bn,D,kind,ph:Math.random(),v:0,lx:undefined,graze:0,gt:Math.random()*5,seed:Math.random()*9,by:root.position.y};return rig;};
  const D2=6.2832;
  function pose(R,vel,dt,o){if(R.x)return V8.fauna.pose(R,vel,dt,o);if(R.kind==='urso'&&V8.pardo&&V8.pardo.pose(R,vel,dt,o))return;/* corpo esculpido: 88yu2 */if(R.kind==='corvo')return crowPose(R,vel,dt,o);gaitQ(R,vel,dt,o);stance(R,o,dt);}
  V8.poseBeast=pose;
  function gaitQ(R,vel,dt,o){const b=R.bn,D=R.D,H=D.H;R.v+=(vel-R.v)*(1-Math.exp(-dt*9));const v=R.v,fr=v/(H*4.2),mv=V8.ss(0.05,0.35,v/H),run=D.bird?0:V8.ss(3.2,5.6,v/H);
    const st=V8.mix(0.62,0.36,run),freq=D.bird?v/0.26:Math.max(0.001,v)/(H*V8.mix(1.25,2.5,run)),SL=Math.min(H*0.95,v/Math.max(freq,0.01)*st);R.ph=(R.ph+freq*dt)%1;
    const off=D.bird?[0,.5]:[[0,.5,.75,.25],[0,.12,.52,.64]];
    for(let i=0;i<(D.bird?2:4);i++){const of=D.bird?off[i]:V8.mix(off[0][i],off[1][i],run),p=(R.ph+of+1)%1;let f,fl=0;
      if(p<st)f=0.5-p/st;else{const q=(p-st)/(1-st);f=-0.5+q*q*(3-2*q);fl=Math.sin(q*Math.PI);}
      const fore=D.bird||i<2,a=-Math.atan2(f*SL,D.leg)*mv,k=fl*mv*V8.mix(0.75,1.35,run);b[3+i*2].rotation.x=a+(fore?-k*0.45:-k*0.35);b[4+i*2].rotation.x=fore?k*(D.bird?1:1.1):k*0.9;}
    const gal=Math.sin(R.ph*D2);b[0].rotation.x=run*mv*gal*0.10+(o.slope||0);b[0].position.y=R.by+mv*(run*Math.cos(R.ph*D2)*0.05-(1-run)*Math.abs(Math.sin(R.ph*D2*2))*0.012)*H+Math.sin(t*1.7+R.seed)*0.004*H;b[0].rotation.z=mv*(1-run)*Math.sin(R.ph*D2)*0.025;
    /* parado: pasta, cisca, ergue a cabeça e olha em volta */
    if(o.alert||o.p&&(o.p.deita||o.p.rosna||o.p.agacha||o.p.senta))R.gr=0;
    R.gt-=dt;if(R.gt<0){R.gt=1.5+Math.random()*4;R.gr=Math.random()<(o.alert?0:o.pasta??0.6)?1:0;R.lk=(Math.random()-0.5)*1.2;}
    const G=(1-mv)*(R.gr||0);R.graze+=(G-R.graze)*(1-Math.exp(-dt*(D.bird?10:3)));const peck=D.bird?R.graze*(0.75+0.25*Math.sign(Math.sin(t*7+R.seed))):R.graze;
    const down=D.bird?1.3:R.kind==='cervo'?1.25:R.kind==='javali'?0.25:0.65;R.ly=(R.ly||0)+(((1-mv)*(1-R.graze)*(R.lk||0))-(R.ly||0))*(1-Math.exp(-dt*3));
    b[1].rotation.set(peck*down+(D.bird?Math.sin(R.ph*D2*2)*0.10*mv:gal*-0.06*run*mv)+(o.atk?0.35:0),R.ly*0.5,0);b[2].rotation.set(D.bird?-peck*0.2:peck*0.3-(o.atk?0.5:0)+Math.sin(t*1.3+R.seed)*0.03,R.ly*0.5,0);
    const wag=R.kind==='cachorro'?Math.sin(t*9+R.seed)*0.5*(1-run):Math.sin(t*1.6+R.seed)*(R.kind==='gato'?0.35:0.15);b[11].rotation.set(run*0.5,wag,0);b[12].rotation.set(Math.sin(t*1.1+R.seed)*0.1,wag*0.8,0);}
  /* posturas misturadas por cima da passada; o.p = {agacha,deita,senta,coca,sacode,ergue,salto,rosna} 0..1 */
  const PK=['agacha','deita','senta','coca','sacode','ergue','salto','rosna','fareja'];
  function stance(R,o,dt){const b=R.bn,H=R.D.H,q=R.q||(R.q={}),p=o.p||{};for(const k of PK)q[k]=(q[k]||0)+((p[k]||0)-(q[k]||0))*(1-Math.exp(-dt*(k==='salto'?22:k==='agacha'||k==='ergue'?9:5)));
    if(R.D.bird){if(q.deita>.01){b[0].position.y-=q.deita*R.D.leg*.62;b[1].rotation.x+=q.deita*.5;}return;}
    const L=R.D.leg,bend=V8.clamp(q.agacha*.62+q.deita*1.32+(q.senta)*.0,0,1.35),sit=Math.max(q.senta,q.coca),F=[3,5],T=[7,9];
    if(bend>.01){b[0].position.y-=L*.94*(1-Math.cos(bend));for(const i of F){b[i].rotation.x-=bend;b[i+1].rotation.x+=bend*2;}for(const i of T){b[i].rotation.x+=bend;b[i+1].rotation.x-=bend*2;}}
    if(sit>.01){b[0].rotation.x-=sit*.62;b[0].position.y-=sit*L*.22;for(const i of F)b[i].rotation.x+=sit*.60;for(const i of T){b[i].rotation.x-=sit*.75;b[i+1].rotation.x+=sit*1.1;}b[1].rotation.x+=sit*.35;
      if(q.coca>.01){b[7].rotation.x+=Math.sin(t*26)*.28*q.coca-.5*q.coca;b[1].rotation.z=.45*q.coca;}}
    if(q.ergue>.01){b[0].rotation.x-=q.ergue*1.12;b[0].position.y+=q.ergue*H*.16;for(const i of F){b[i].rotation.x+=q.ergue*.25;b[i+1].rotation.x+=q.ergue*.75;}for(const i of T)b[i].rotation.x+=q.ergue*1.02;b[1].rotation.x+=q.ergue*.7;}
    if(q.salto>.01){for(const i of F){b[i].rotation.x-=q.salto*1.0;b[i+1].rotation.x*=1-q.salto;}for(const i of T){b[i].rotation.x+=q.salto*.95;}b[1].rotation.x-=q.salto*.25;}
    if(q.rosna>.01){b[1].rotation.x+=q.rosna*.38;b[2].rotation.x-=q.rosna*.30;b[2].rotation.z=Math.sin(t*31+R.seed)*.018*q.rosna;b[11].rotation.x+=q.rosna*.25;}
    if(q.fareja>.01){b[1].rotation.x+=q.fareja*.75;b[2].rotation.x+=q.fareja*(.25+Math.sin(t*9)*.05);b[1].rotation.y+=Math.sin(t*1.7+R.seed)*.25*q.fareja;}
    if(q.sacode>.01){const s=Math.sin(t*34)*.24*q.sacode;b[0].rotation.z+=s;b[1].rotation.z=-s*1.2;b[2].rotation.z=s*1.4;}
    else if(q.coca<.01&&q.rosna<.01){b[1].rotation.z=0;b[2].rotation.z=0;}
    if(o.manca){const l=Math.max(0,Math.sin(R.ph*D2));b[0].rotation.z+=l*.10*o.manca;b[0].position.y-=l*.04*H*o.manca;b[3].rotation.x*=1-.6*o.manca;b[4].rotation.x+=.5*o.manca;b[1].rotation.x+=l*.2*o.manca;}
    if(o.orelha)b[2].rotation.y+=o.orelha;}
  /* queda: pernas cedem, o corpo tomba de lado, um último espasmo, e fica */
  V8.fall=function(R,dt){if(R.x)return V8.fauna.cai(R,dt);if(R.kind==='urso'&&V8.pardo&&V8.pardo.cai(R,dt))return;const D=R.D,b=R.bn,H=D.H;R.dt=(R.dt||0)+dt;const k=V8.ss(0,.45,R.dt),r=V8.ss(.25,.95,R.dt),s=R.seed%2<1?1:-1,tw=R.dt<2.6?Math.sin(R.dt*23)*Math.exp(-Math.max(0,R.dt-1)*2.2)*(R.dt>1?.16:0):0;
    if(R.dt>4&&R.down)return;R.down=R.dt>4;
    if(D.bird){b[0].rotation.set(0,0,r*1.5*s);b[0].position.y=V8.mix(R.by,D.bird===2?.05:.10,r);b[1].rotation.x=r*.9+tw;return;}
    const rest=D.side||(D.side=H*.20);b[0].rotation.set(k*(1-r)*.25,0,r*1.50*s);b[0].position.y=V8.mix(R.by-k*(1-r)*D.leg*.45,rest,r);
    for(let i=0;i<4;i++){const f=i<2,w=(i%2?.18:-.12);b[3+i*2].rotation.set((f?-.35:.30)*r+w*r+k*(1-r)*(f?-.7:.7)+tw,0,0);b[4+i*2].rotation.set((f?.65:-.25)*r+k*(1-r)*(f?1.4:-1.3),0,0);}
    b[1].rotation.set(.25*r+tw*.5,0,-.20*r*s);b[2].rotation.set(.15*r,0,-.15*r*s);b[11].rotation.set(0,.2*r,0);b[12].rotation.set(0,.2*r,0);};
  function crowPose(R,vel,dt,o){const b=R.bn,f=o.voo||0;R.fl=(R.fl||0)+(f-(R.fl||0))*(1-Math.exp(-dt*10));const w=R.fl,q=Math.sin(t*(13+R.seed*.4)+R.seed);
    b[3].rotation.set(0,(1-w)*1.52,w*(q*.75)+(1-w)*.85);b[5].rotation.set(0,-(1-w)*1.52,-w*(q*.75)-(1-w)*.85);b[4].rotation.set(0,(1-w)*.25,w*(Math.sin(t*(13+R.seed*.4)+R.seed-.9)*.6));b[6].rotation.set(0,-(1-w)*.25,-b[4].rotation.z);
    b[0].rotation.x=w*.12;R.gt-=dt;if(R.gt<0){R.gt=.6+Math.random()*2.5;R.lk=(Math.random()-.5)*2;R.gr=Math.random()<.4?1:0;}
    R.ly=(R.ly||0)+((1-w)*(R.lk||0)-(R.ly||0))*(1-Math.exp(-dt*14));R.graze+=((1-w)*(o.bica?1:R.gr||0)-R.graze)*(1-Math.exp(-dt*12));b[1].rotation.x=R.graze*1.1*(.8+.2*Math.sign(Math.sin(t*8+R.seed)));b[2].rotation.y=R.ly;}
  /* bichos da vila: mesmo cérebro, corpo novo (o antigo aponta para +x) */
  const adopt=V8.adopt=a=>{for(const c of[...a.g.children])a.g.remove(c);const R=V8.beast(a.kind,{tone:a.tone||0});const s=0.92+Math.random()*0.18;R.g.scale.setScalar(s*V8.REGUA*(a.kind==='galinha'?1.15:1));R.g.rotation.y=Math.PI/2;a.g.add(R.g);const B={R,host:a.g,o:a};V8.beasts.push(B);a.B=B;return B;};
  
  let wn=0;const wear=V8.wear=(k,kind,tone)=>{for(const c of[...k.g.children])k.g.remove(c);k.g.scale.setScalar(1);const R=V8.beast(kind,{tone:tone??wn++%5});R.g.scale.setScalar((0.95+Math.random()*0.14)*V8.REGUA);k.g.add(R.g);k.R=R;V8.beasts.push({R,host:k.g,k});return k;};
  const _mk=makeAnimalRig;makeAnimalRig=function(kind){return wear(_mk(['cervo','coelho','javali','lobo'].includes(kind)?kind:'lobo'),kind);};
  for(const e of enemies)if(e.animal&&e.k)wear(e.k,e.animal);
  V8.tickBeasts=function(dt){const px=player.pos.x,pz=player.pos.z;
    for(let i=V8.beasts.length-1;i>=0;i--){const B=V8.beasts[i],h=B.host,R=B.R;if(!h.parent){if((B.gone=(B.gone||0)+dt)>20)V8.beasts.splice(i,1);continue;}B.gone=0;
      const d=Math.hypot(h.position.x-px,h.position.z-pz);R.m.visible=d<120&&!R.C;if(R.F){R.F.g.visible=d<140;V8.fauna.dist(R,camera.position.distanceTo(h.position));R.esc=h.scale.x*R.g.scale.x;}if(R.C){R.C.g.visible=d<120;R.longe=d>20;}if(d>90)continue;
      const x=h.position.x,z=h.position.z,vv=R.lx===undefined?0:Math.hypot(x-R.lx,z-R.lz)/dt;R.lx=x;R.lz=z;if(vv>16)continue;
      if(B.k&&!B.e)B.e=enemies.find(e=>e.k===B.k);const e=B.e;if(e&&e.dead||h.userData.morto){V8.fall(R,dt);continue;}
      const yaw=h.rotation.y+R.g.rotation.y,q=0.35*R.D.H+0.1,s=Math.sin(yaw)*q,c=Math.cos(yaw)*q,sl=Math.atan2(groundH(x-s,z-c)-groundH(x+s,z+c),2*q);
      pose(R,vv,dt,Object.assign({slope:V8.clamp(sl,-0.5,0.5),atk:e&&e.atkT>0,alert:e&&d<14,m:e&&e.m,tm:e&&e.tm,dor:e&&e.hurtT>0},B.pz,e&&e.pz));}};
}
