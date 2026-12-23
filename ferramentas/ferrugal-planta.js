/* ---------- V8.42a — FERRUGAL, A CIDADE DOS FERREIROS: A PLANTA ----------
   Pátio de minério, rua dos ferreiros, mercado, guilda e igreja em quatro terraços cortados na encosta.
   u sobe a encosta, v vai para a direita de quem sobe; 1 unidade = 1 m; altura sobre H0 (a praça de baixo).
   Medidas da prévia (previas/ferrugal/relevo.js). A obra está em 88g; a mina velha, em 88i.
   Gerado por ferramentas/ferrugal.py a partir de ferramentas/ferrugal-planta.js. */
{
  const NO=V8.noroeste,F=NO.F,UX=NO.UX,UZ=NO.UZ,VX=-UZ,VZ=UX,H0=NO.PH[NO.N];
  const mundo=(u,v)=>[F.x+UX*u+VX*v,F.z+UZ*u+VZ*v],local=(x,z)=>{const dx=x-F.x,dz=z-F.z;return[dx*UX+dz*UZ,dx*VX+dz*VZ];};
  const ang=(du,dv)=>Math.atan2(UX*du+VX*dv,UZ*du+VZ*dv);
/*RELEVO*/
  const RG={u0:-38,u1:134,v0:-84,v1:84};
  const pisoC=(u,v)=>{if(v>18.6&&v<22.4&&Math.abs(u+9.5)<1.45)return .25;if(Math.abs(u-16)<6&&Math.abs(v-23.4)<6)return Y.moinho+.02;if(u>4&&u<22.6&&v>15.25&&v<=16.6)return 3.02;return piso(u,v);};
  const pe=(u,v)=>u>-35&&u<113&&v>-66&&v<64&&!!(nivel(u,v)||subida(u,v)||tunel(u,v));
  const longeDe=(u,v)=>{let d=99;for(const n of TODOS)d=Math.min(d,distPol(n.p,u,v));return d;};
  /* ---- a estrada chega no pátio ---- */
  {let fim=NO.N;for(let i=NO.N;i>0;i--){if(local(NO.PX[i],NO.PZ[i])[0]<-38){fim=i;break;}}NO.fim=fim+1;}
  const perto2=(x,z,r)=>{const[u,v]=local(x,z);return hyp(u-40,v)<r;};
  V8.cidadeNO=(x,z,h)=>{const dx=x-F.x,dz=z-F.z;if(dx*dx+dz*dz>370*370)return h;const[u,v]=local(x,z);if(u<-60||u>332||v<-172||v>172)return h;HN=h-H0;return H0+pisoC(u,v);};
  /* o chão da ilha desce sob a cidade, que traz a rocha dela */
  V8.ferrugalVis=(x,z)=>{const dx=x-F.x,dz=z-F.z;if(dx*dx+dz*dz>170*170)return 0;const[u,v]=local(x,z),d=Math.min(u-RG.u0,RG.u1-u,v-RG.v0,RG.v1-v);return d<=0?0:d<4.5?(pe(u,v)?-.35:0):-.35-12*ss(5,11,d);};
  V8.ferrugalPiso=()=>null;
  V8.emFerrugal=(x,z)=>perto2(x,z,150);
  V8.ferrugalLivre=(x,z)=>{const[u,v]=local(x,z);if(u<-60||u>126||Math.abs(v)>78)return true;return longeDe(u,v)>9&&!pe(u,v);};
  V8.ferrugalPlano=(x,z)=>{const[u,v]=local(x,z);return u>-40&&u<116&&Math.abs(v)<70&&pe(u,v);};
  {const _nl=V8.nevoaLonge;V8.nevoaLonge=(x,z)=>(_nl?_nl(x,z):1)*(1-.8*ss(520,240,hyp(x-F.x,z-F.z)));}
  /* ---- o que segura o passo: grade de 20 cm tirada da própria geometria, e o campo de distância dela ---- */
  const CE=.2;
  const campoDe=(G64,GW,GH,U0,V0,degrau)=>{let SD=null;const faz=()=>{const n=GW*GH,B=new Uint8Array(n),s=atob(G64);{let i=0,v=0,k=0;while(k<s.length){let x=0,d=0,c;do{c=s.charCodeAt(k++);x+=(c&127)*2**d;d+=7;}while(c&128);if(v)B.fill(1,i,i+x);i+=x;v^=1;}}
      if(degrau){const H=new Float32Array(n).fill(NaN);for(let j=0;j<GH;j++)for(let i=0;i<GW;i++){const k=j*GW+i;if(!B[k])H[k]=degrau(U0+(i+.5)*CE,V0+(j+.5)*CE);}
        for(let j=1;j<GH-1;j++)for(let i=1;i<GW-1;i++){const k=j*GW+i;for(const d of[1,GW])if(Math.abs(H[k]-H[k+d])>.5)B[k]=B[k+d]=1;}}
      const edt=q=>{const D=new Float32Array(n);for(let k=0;k<n;k++)D[k]=B[k]===q?0:1e6;const a=1,b=1.4142;
        for(let j=1;j<GH;j++)for(let i=1;i<GW-1;i++){const k=j*GW+i;D[k]=Math.min(D[k],D[k-1]+a,D[k-GW]+a,D[k-GW-1]+b,D[k-GW+1]+b);}
        for(let j=GH-2;j>=0;j--)for(let i=GW-2;i>0;i--){const k=j*GW+i;D[k]=Math.min(D[k],D[k+1]+a,D[k+GW]+a,D[k+GW+1]+b,D[k+GW-1]+b);}return D;};
      const f=edt(1),d=edt(0);SD=new Float32Array(n);for(let k=0;k<n;k++)SD[k]=(B[k]?.5-d[k]:f[k]-.5)*CE;};
    const sd=(u,v)=>{if(!SD)faz();const a=(u-U0)/CE-.5,b=(v-V0)/CE-.5,i=a|0,j=b|0;if(a<1||b<1||i>=GW-2||j>=GH-2)return 9;const x=a-i,y=b-j,k=j*GW+i;return(SD[k]*(1-x)+SD[k+1]*x)*(1-y)+(SD[k+GW]*(1-x)+SD[k+GW+1]*x)*y;};
    /* empurra para fora da parede; devolve null se não encostou */
    const bate=(u,v,r)=>{let m=0;const q=Math.min(r,.40);for(let k=0;k<4;k++){const d=sd(u,v);if(d>=q)break;const e=.2;let gx=sd(u+e,v)-sd(u-e,v),gz=sd(u,v+e)-sd(u,v-e),l=hyp(gx,gz);if(l<.02){gx=0;gz=l=1;}u+=gx/l*(q-d);v+=gz/l*(q-d);m=1;}return m?[u,v]:null;};
    return{sd,bate};};
  const GR={w:780,h:680,u0:-42,v0:-70},GRADE="/*GRADE*/";
  const{sd,bate}=campoDe(GRADE,GR.w,GR.h,GR.u0,GR.v0,(u,v)=>pe(u,v)?pisoC(u,v):NaN);
  V8.ferrugalBate=(pos,r)=>{const[u,v]=local(pos.x,pos.z);if(u<-41||u>113||v<-69||v>65)return;const q=bate(u,v,r);if(q){const w=mundo(...q);pos.x=w[0];pos.z=w[1];}};
  const _cb=V8.casasBatem;V8.casasBatem=(X,Y_,Z)=>{const[u,v]=local(X,Z);if(u>-36&&u<112&&v>-66&&v<64&&pe(u,v)&&Y_<H0+pisoC(u,v)+5.5&&sd(u,v)<-.05)return true;return!!(_cb&&_cb(X,Y_,Z));};
  /* ponto livre mais perto, no mesmo andar: ninguém nasce dentro de parede */
  const solta=(u,v,q=.55)=>{const h=pisoC(u,v);for(let r=0;r<9;r+=.25)for(let a=0;a<6.28;a+=.4){const x=u+Math.cos(a)*r,z=v+Math.sin(a)*r;if(pe(x,z)&&sd(x,z)>=q&&Math.abs(pisoC(x,z)-h)<.7)return[x,z];if(!r)break;}return[u,v];};
  const LUG0={patio:[-15,8],cantina:[-22,18],armazem:[-20,-39.5],lavagem:[-14,44],carvao:[2,56],fundicao:[-2.5,-19],plataforma:[20,-52],mina:[35.5,-55.5],rua:[16,8],mercado:[46,-6],quadro:[40.4,-37.6],viuva:[38.6,21.4],guincho:[49.6,35],aprendiz:[49.4,23],lampada:[39,32.4],fundidor:[39.6,-16.6],carvoeiro:[41.6,-2.6],afiadora:[7.5,2.4],casamata:[54.2,-19.7],guilda:[66,0],guarda:[64,-37],mestre:[78.5,-39],levada:[80,49],portal:[95,-4],adro:[81,17]};let LG=null;
  const LUG=new Proxy({},{get:(_,k)=>{if(!LG){LG={};for(const n in LUG0)LG[n]=solta(...LUG0[n]);}return LG[k];}});
  /* fogo que alumia de longe: fornalhas e uma parte das lanternas; o brilho das outras já vem assado */
  {const p=(u,y,v,h,l,a)=>{const[x,z]=mundo(u,v);V8.fogosLonge.push([x,H0+y,z,h,l,a]);};for(const q of/*LUZES*/)p(...q);}
  V8.ferrugal={F,H0,UX,UZ,VX,VZ,mundo,local,ang,CASAS:[],peso:(x,z)=>{const[u,v]=local(x,z);return ss(420,230,hyp(u-30,v));},LUG,solta,sd,pe,chao:pisoC,campoDe,Y};
}
