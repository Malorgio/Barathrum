  /* ---- o que segura o passo: grade de 20 cm tirada da própria geometria, e o campo de distância dela ---- */
  const CE=.2,GW=1400,GH=840,U0=-112,V0=-84;let SD=null;
  const campo=()=>{const n=GW*GH,B=new Uint8Array(n),s=atob(GRADE);{let i=0,v=0,k=0;while(k<s.length){let x=0,d=0,c;do{c=s.charCodeAt(k++);x+=(c&127)*2**d;d+=7;}while(c&128);if(v)B.fill(1,i,i+x);i+=x;v^=1;}}
    /* desnível que o pé não vence, só dentro da muralha */const H=new Float32Array(n).fill(NaN);for(let j=0;j<GH;j++)for(let i=0;i<GW;i++){const u=U0+(i+.5)*CE,v=V0+(j+.5)*CE;if(pe(u,v))H[j*GW+i]=chao(u,v);}
    for(let j=1;j<GH-1;j++)for(let i=1;i<GW-1;i++){const k=j*GW+i;for(const d of[1,GW])if(Math.abs(H[k]-H[k+d])>.62)B[k]=B[k+d]=1;}
    const edt=q=>{const D=new Float32Array(n);for(let k=0;k<n;k++)D[k]=B[k]===q?0:1e6;const a=1,b=1.4142;
      for(let j=1;j<GH;j++)for(let i=1;i<GW-1;i++){const k=j*GW+i;D[k]=Math.min(D[k],D[k-1]+a,D[k-GW]+a,D[k-GW-1]+b,D[k-GW+1]+b);}
      for(let j=GH-2;j>=0;j--)for(let i=GW-2;i>0;i--){const k=j*GW+i;D[k]=Math.min(D[k],D[k+1]+a,D[k+GW]+a,D[k+GW+1]+b,D[k+GW-1]+b);}return D;};
    const f=edt(1),d=edt(0);SD=new Float32Array(n);for(let k=0;k<n;k++)SD[k]=(B[k]?.5-d[k]:f[k]-.5)*CE;};
  const sd=(u,v)=>{if(!SD)campo();const a=(u-U0)/CE-.5,b=(v-V0)/CE-.5,i=a|0,j=b|0;if(a<1||b<1||i>=GW-2||j>=GH-2)return 9;const x=a-i,y=b-j,k=j*GW+i;return(SD[k]*(1-x)+SD[k+1]*x)*(1-y)+(SD[k+GW]*(1-x)+SD[k+GW+1]*x)*y;};
  const G={fechado:false,abre:0};
  V8.aureliaBate=(pos,r)=>{if(r2(pos.x,pos.z)>175*175)return;let[u,v]=local(pos.x,pos.z),m=0;const q=Math.min(r,.40);
    for(let k=0;k<4;k++){const d=sd(u,v);if(d>=q)break;const e=.2;let gx=sd(u+e,v)-sd(u-e,v),gz=sd(u,v+e)-sd(u,v-e),l=hyp(gx,gz);if(l<.02){gx=0;gz=l=1;}u+=gx/l*(q-d);v+=gz/l*(q-d);m=1;}
    /* à noite a grade fecha o portão */if(G.fechado&&G.abre<=0&&Math.abs(v)<PORTA.v+.3&&Math.abs(u-PORTA.u+1.75)<.3+q){u=PORTA.u-1.75+(u<PORTA.u-1.75?-1:1)*(.3+q);m=1;}
    if(m){const w=mundo(u,v);pos.x=w[0];pos.z=w[1];}};
  /* ponto livre mais perto, no mesmo andar: ninguém nasce dentro de parede */
  const solta=(u,v,q=.6)=>{if(sd(u,v)>=q)return[u,v];const h=pe(u,v)?chao(u,v):0;for(let r=.25;r<9;r+=.25)for(let a=0;a<6.28;a+=.4){const x=u+Math.cos(a)*r,z=v+Math.sin(a)*r;if(sd(x,z)>=q&&Math.abs((pe(x,z)?chao(x,z):0)-h)<.7)return[x,z];}return[u,v];};
  const _cb=V8.casasBatem;V8.casasBatem=(X,Y,Z)=>{if(r2(X,Z)<150*150){const[u,v]=local(X,Z);if(pe(u,v)&&Y<H0+chao(u,v)+5.5&&sd(u,v)<-.05)return true;}return!!(_cb&&_cb(X,Y,Z));};
  /* lugares de gente e de missão; todos caem no ponto livre mais perto */
  const LUG0={banco:[-83.5,7],portao:[-70.5,3.6],selos:[66,-19.8],setimo:[60,12.4],cambio:[40,6],basilica:[84,-10],conselho:[135.5,-10],porao:[133.9,-6.2],sino:[75.5,-27],cofre:[125,20],panos:[-7.9,-16.4],vidros:[9,10],arquivo:[35,33],fonte:[18.5,-19],praca:[4,2]};let LG=null;
  const LUG=new Proxy({},{get:(_,k)=>{if(!LG){LG={};for(const n in LUG0)LG[n]=solta(...LUG0[n]);}return LG[k];}});
  const RUA=/*RUA*/;
  {const p=(u,y,v,h,l,a)=>{const[x,z]=mundo(u,v);V8.fogosLonge.push([x,H0+y,z,h,l,a]);};for(const[u,y,v,f]of/*LUZES*/)p(u,y+(f<1?0:.02),v,f<1?.16:.62,u<-70||f===1&&(u<60||u===74)?11:0,u<-70?20:18);}
  Object.assign(V8.BIOMAS.aurelia,{x:F.x,z:F.z,r:420});
  V8.aurelia={F,H0,UX,UZ,VX,VZ,mundo,local,ang,CASAS:[],G,chao,pe,sd,solta,dMuro,estV,LUG,RUA,PORTA,BAS,ATR,NINFEU,N};
