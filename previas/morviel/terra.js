/* ANATHELION — a montanha e o Braço. Uma conta só: a planta (planta.js) e o jogo (16zh, por ferramentas/morviel.py) usam este arquivo.
   AG: contorno da água [x, z, 1 se é cais]. */
const TERRENO=AG=>{
  const hyp=Math.hypot,mix=(a,b,t)=>a+(b-a)*t,clamp=(v,a,b)=>v<a?a:v>b?b:v,ss=(a,b,v)=>{const t=clamp((v-a)/(b-a),0,1);return t*t*(3-2*t);};
  const h2=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s);},noise=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g);return(h2(i,j)*(1-u)+h2(i+1,j)*u)*(1-v)+(h2(i,j+1)*(1-u)+h2(i+1,j+1)*u)*v;},fbm=(x,y,o=4)=>{let a=.5,s=0,n=0;for(let i=0;i<o;i++){s+=a*noise(x,y);n+=a;x=x*2.03+17.1;y=y*2.03+9.2;a*=.5;}return s/n;};
  const dA=(a,b)=>{let d=a-b;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;return d;};
  /* ================= A MONTANHA ================= */
  const V={x:5500,z:-10,fundo:236,cratera:64,R:334,brecha:-.876,ombro:2.35};/* a brecha olha a cidade; o ombro, o lado de trás */
  const FI={x:5668,z:74,topo:212,r:15};/* o cone filho, na encosta que dá para os banhos */
  const beirada=a=>{const c=Math.cos(a),s=Math.sin(a);return V.cratera+11*Math.sin(a*2+1)+(fbm(c*2.6+7,s*2.6+3,3)-.5)*30;};
  const topo=a=>{const c=Math.cos(a),s=Math.sin(a),b=dA(a,V.brecha);return 312+34*Math.cos(dA(a,V.ombro))+(fbm(c*4+2,s*4+11,3)-.5)*46-74*Math.exp(-((b/.36)**2))-20*Math.exp(-(((b-1.25)/.22)**2));};
  /* ravina: sulcos que nascem na borda e se juntam descendo */
  const ravina=(a,r,x,z)=>{const w=(fbm(x*.012+5,z*.012+1,2)-.5)*1.1,n=noise((a+w*.35)*4.1+30,r*.004)*.6+noise((a+w*.25)*9.7+60,r*.007)*.4;return Math.pow(1-Math.abs(n*2-1),2.2);};
  const monte=(x,z,h)=>{const dx=x-V.x,dz=z-V.z,r=hyp(dx,dz);if(r>V.R)return h;const a=Math.atan2(dz,dx),R=beirada(a),T=topo(a),n=fbm(x*.03+3,z*.03+7,3)-.5,fora=ss(V.R,205,r);
    if(r<R){/* parede da cratera, com um patamar quebrado no meio */const t=clamp((r-24)/(R-24),0,1),p=t<.45?.34*ss(0,.4,t):mix(.34,1,Math.pow((t-.45)/.55,1.25));return mix(V.fundo,T,p)+n*14*ss(0,.25,t)*ss(1,.8,t);}
    /* o que resta de um vulcão mais velho e mais largo: um arco de muralha atrás, com vale no meio */
    const ve=ss(1.0,1.75,Math.abs(dA(a,V.brecha))),so=ve*(52*Math.exp(-(((r-243)/(r<243?17:34))**2))*(.65+.7*noise(a*3.1+9,2))-24*Math.exp(-(((r-182)/24)**2)));
    const e=r-R,L=96+24*Math.cos(dA(a,V.brecha))+16*(noise(a*2+4,1)-.5);
    let c=36+(T-36)*(.30*Math.exp(-e/34)+.70*Math.exp(-e/L));
    /* camadas de escória e lava na parte alta: degraus curtos, tortos */
    const al=ss(120,205,c)*ss(0,14,e);{const q=c/15+n*1.6,f=q-Math.floor(q);c+=al*(ss(.45,.9,f)-f)*9;}
    c-=ravina(a,r,x,z)*mix(6,21,ss(0,70,e))*ss(4,30,e)*mix(.55,1,ss(260,150,r));c+=n*13;
    c-=90*ss(190,V.R,r);
    /* junta com a serra que já existia sem degrau */const b=h+so*fora,k=16,u=clamp(.5+.5*(c-b)/k,0,1);let y=mix(b,c,u)+k*u*(1-u);
    {const q=hyp(x-FI.x,z-FI.z)*(1+.22*(noise(a*30+3,z*.04)-.5)),l=dA(Math.atan2(z-FI.z,x-FI.x),-.5);if(q<92){const t=FI.topo-(Math.abs(l)<.5?9*(1-Math.abs(l)/.5):0)+n*6,cf=q<FI.r?mix(t-13,t,ss(3,FI.r,q)):t-(q-FI.r)*.72+ss(20,80,q)*8,v=clamp(.5+.5*(cf-y)/10,0,1);y=mix(y,cf,v)+10*v*(1-v)*(q>FI.r?1:0);}}
    return mix(h,y,fora<1?Math.max(fora,ss(V.R,V.R-40,r)):1);};
  /* ================= O RIO DE PEDRA: a lava da última vez, já fria ================= */
  const LV=[[5536,-54,9],[5566,-92,12],[5604,-138,15],[5652,-192,19],[5704,-250,15],[5750,-312,20],[5796,-356,24],[5846,-398,19],[5892,-428,22],[5930,-441,25],[5958,-437,20]];
  const lv=[0,0];const lava=(x,z)=>{if(x<5510||x>6010||z<-490||z>-30){lv[0]=1e3;return lv;}let m=1e9,s=0;const n=LV.length-1;for(let i=0;i<n;i++){const a=LV[i],b=LV[i+1],ux=b[0]-a[0],uz=b[1]-a[1],t=clamp(((x-a[0])*ux+(z-a[1])*uz)/(ux*ux+uz*uz),0,1),d=hyp(x-a[0]-ux*t,z-a[1]-uz*t)-mix(a[2],b[2],t);if(d<m){m=d;s=(i+t)/n;}}
    /* dedos e lóbulos na beira */lv[0]=m+(fbm(x*.045+2,z*.045+8,3)-.5)*17;lv[1]=s;return lv;};
  const comLava=(x,z,h)=>{const q=lava(x,z),d=q[0];if(d>0)return h;const e=mix(3.2,6.4,ss(.2,.9,q[1])),b=ss(0,-4.5,d),leve=Math.exp(-(((d+5)/3.6)**2));
    /* diques dos lados, miolo mais baixo, casca em blocos e cordas atravessadas */
    const bl=Math.abs(noise(x*.23,z*.23)*2-1)*1.9,co=Math.sin(q[1]*210+noise(x*.05,z*.05)*7)*.5*ss(-6,-12,d);
    return Math.max(h,-6.6)+b*(e*(.66+.45*leve)+bl+co);};
  /* ================= A ÁGUA ================= */
  let bx=[1e9,1e9,-1e9,-1e9];for(const p of AG)bx=[Math.min(bx[0],p[0]),Math.min(bx[1],p[1]),Math.max(bx[2],p[0]),Math.max(bx[3],p[1])];
  const ILHOTA=[[6424,-326,9],[6437,-333,6],[6312,-377,5],[6828,-226,10],[6846,-300,8],[6806,-318,6]];/* pedras de basalto dentro d'água */
  const ob=[0,0];const agua=(x,z)=>{ob[0]=1e9;ob[1]=0;if(x<bx[0]-90||x>bx[2]+90||z<bx[1]-90||z>bx[3]+90)return ob;let m=1e9,k=false,c=0;for(let i=0,j=AG.length-1;i<AG.length;j=i++){const a=AG[j],b=AG[i],ux=b[0]-a[0],uz=b[1]-a[1],t=clamp(((x-a[0])*ux+(z-a[1])*uz)/(ux*ux+uz*uz||1),0,1),q=(x-a[0]-ux*t)**2+(z-a[1]-uz*t)**2;if(q<m){m=q;c=a[2]&&b[2]?1:0;}if((b[1]>z)!==(a[1]>z)&&x<(a[0]-b[0])*(z-b[1])/(a[1]-b[1])+b[0])k=!k;}
    let d=Math.sqrt(m)*(k?-1:1);if(!c)d+=(fbm(x*.05+1,z*.05+6,3)-.5)*11*ss(0,1,1)+(noise(x*.21,z*.21)-.5)*2.2;
    const l=lava(x,z)[0];if(l<30&&-l>d){d=-l;c=0;}for(const q of ILHOTA){const e=q[2]*(1+.4*(noise(x*.2+q[0],z*.2)-.5))-hyp(x-q[0],z-q[1]);if(e>d)d=e;}ob[0]=d;ob[1]=c;return ob;};
  /* quanto a margem é de pedra a pique (1) ou praia (0) */
  const garganta=x=>Math.exp(-(((x-6632)/52)**4)),praia=(x,z)=>Math.exp(-(((x-6212)/42)**4))*ss(-425,-445,z)+.9*Math.exp(-(((x-6505)/30)**4))*ss(-240,-225,z);
  const pique=(x,z)=>clamp(ss(.36,.58,noise(x*.017+9,z*.017+2))+garganta(x)-1.5*praia(x,z),0,1);
  /* margem natural: devolve a altura do chão a d metros da água */
  const margem=(x,z,d,h)=>{const k=pique(x,z),g=garganta(x),n=fbm(x*.06+4,z*.06,3)-.5;
    if(d<0){const raso=ss(6010,5960,x);return Math.min(h,mix(mix(-7.4,-6.9,raso),mix(-16,-8.2,raso),ss(0,-18,d)));}
    if(g>.02&&d<64){const t=mix(20,29,noise(x*.03+2,z*.03))+n*8;h=mix(h,Math.max(h,t),g*ss(64,34,d)*ss(0,5,d));}
    const q=d*mix(.10,2.6,k)+Math.max(0,d-mix(16,4,k))*mix(.5,1.6,k)+n*mix(.4,5,k)*ss(1,8,d);return mix(Math.min(h,Math.max(-5.9,-6.2+q)),h,ss(34,72,d));};
  return{V,FI,LV,ILHOTA,noise,fbm,beirada,topo,monte,lava,comLava,agua,garganta,praia,pique,margem};
};
