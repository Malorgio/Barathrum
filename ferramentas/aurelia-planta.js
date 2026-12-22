/* ---------- V8.41a — AURELIA, A IMPERIAL: A PLANTA ----------
   Cidade romana murada em três terraços: via triunfal, mercado, escribas, selos e a basílica no alto.
   u segue o vale (de quem chega para dentro), v vai à direita; 1 unidade = 1 m; altura sobre H0.
   Medidas da prévia aprovada (previas/sete-selos-roma/concept/planta.js). A obra está em 88j.
   Gerado por ferramentas/aurelia.py a partir de ferramentas/aurelia-planta.js. */
{
  const {ss,mix}=V8,NE=V8.nordeste,hyp=Math.hypot,F=NE.F,UX=NE.UX,UZ=NE.UZ,VX=-UZ,VZ=UX;
  const mundo=(u,v)=>[F.x+UX*u+VX*v,F.z+UZ*u+VZ*v],local=(x,z)=>{const dx=x-F.x,dz=z-F.z;return[dx*UX+dz*UZ,dx*VX+dz*VZ];};
  const ang=(du,dv)=>Math.atan2(UX*du+VX*dv,UZ*du+VZ*dv),H0=Math.round(NE.PH[NE.N]*10)/10;
/*PLANTA*/
  const CIV=(u,v)=>u>-70&&u<T1.u0?Math.abs(v-vc(u))<6.3:u>=T1.u0&&(u<T2.u0?v>T1.v0-4.2&&v<T1.v1+4.2:u<T3.u0?Math.abs(v)<38:u<T3.u1+2.4&&v>T3.v0&&v<T3.v1);
  const naRua=(u,v)=>{for(const r of RUAS)for(let i=1;i<r.p.length;i++){const a=r.p[i-1],b=r.p[i],x=b[0]-a[0],y=b[1]-a[1],t=Math.max(0,Math.min(1,((u-a[0])*x+(v-a[1])*y)/(x*x+y*y)));if(hyp(u-a[0]-x*t,v-a[1]-y*t)<r.l/2+.1)return true;}return false;};
  const sobe=(e,y0,y1,u)=>{const n=e.n,x=u-e.u,l=n*e.pis,h=(y1-y0)/(2*n);if(x<0)return y0;if(x<l)return y0+h*(Math.floor(x/e.pis)+1);if(x<l+e.pat)return y0+n*h;return Math.min(y1,y0+n*h+h*(Math.floor((x-l-e.pat)/e.pis)+1));};
  /* o chão de dentro da muralha */
  const chao=(u,v)=>{if(!CIV(u,v))return u<-70&&Math.abs(v)<6.5?0:lado(u)+(naRua(u,v)?.02:-.06);
    if(u>ATR.u0-.6&&u<ATR.u1&&v>ATR.v0&&v<ATR.v1)return N.t3+.14;if(u>BAS.u2-3.2&&Math.abs(v-BAS.v)<4.9)return N.bas+.17*Math.min(3,Math.floor((u-BAS.u2+3.2)/.42)+1);
    if(u<T1.u0)return hv(u)+(Math.abs(v-vc(u))>4.5?.2:0);if(Math.abs(v-E1.v)<E1.l/2&&u>=E1.u&&u<T2.u0)return sobe(E1,N.t1,N.t2,u);
    const r=hyp(u-TEATRO.u,v-TEATRO.v);if(u>T2.u0&&r<TEATRO.r&&r>TEATRO.r-5)return N.t1+(Math.floor((r-TEATRO.r+5)/.83)+1)*(N.t2-N.t1)/6;
    if(u<T2.u0||r<=TEATRO.r-5)return N.t1;if(Math.abs(v-E2.v)<E2.l/2&&u>=E2.u)return sobe(E2,N.t2,N.t3,u);
    if(u>=T3.u0){const d=u-(BAS.u0-5.4-.84);return Math.abs(v-BAS.v)<BAS.b+1&&d>0?Math.min(N.bas,N.t3+.17*(Math.floor(d/.42)+1)):N.t3;}return N.t2;};
  /* ---- a estrada termina na porta ---- */
  /* os últimos metros viram para o meio do portão */
  for(let i=0;i<=NE.N;i++){const[u,v]=local(NE.PX[i],NE.PZ[i]);if(u>-125){const[x,z]=mundo(u,v*ss(-80,-122,u));NE.PX[i]=x;NE.PZ[i]=z;}}
  {let fim=NE.N;for(let i=NE.N;i>0;i--){const[u]=local(NE.PX[i],NE.PZ[i]);if(u<PORTA.u-1.5){fim=i;break;}}NE.fim=fim+1;}
  for(let i=0;i<=NE.N;i++){const[u,v]=local(NE.PX[i],NE.PZ[i]),e=PORTA.u-6-u;if(e<46)NE.PH[i]=mix(H0,NE.PH[i],ss(0,46,e));}
  const estV=(()=>{const L=[];for(let i=Math.max(0,NE.fim-70);i<=NE.fim;i++)L.push(local(NE.PX[i],NE.PZ[i]));return u=>{let b=L[0];for(const p of L)if(Math.abs(p[0]-u)<Math.abs(b[0]-u))b=p;return b[1];};})();
  const r2=(x,z)=>{const[u,v]=local(x,z),a=u-44;return a*a+v*v;};
  const pe=(u,v)=>u>-76&&u<164&&Math.abs(v)<81&&dentro(u,v);
  V8.aureliaDentro=(x,z)=>{if(r2(x,z)>150*150)return false;const[u,v]=local(x,z);return pe(u,v);};
  /* fora da muralha o relevo da ilha chega macio até o pé do muro */
  V8.cidadeNE=(x,z,h)=>{if(r2(x,z)>205*205)return h;const[u,v]=local(x,z);if(pe(u,v))return H0+chao(u,v);const d=dMuro(u,v);if(d>46&&u>-74)return h;
    let q=mix(H0+lado(u)-.1,h,ss(2,46,d));if(u<-74)q=mix(q,H0,ss(-88,-76,u)*ss(60,30,Math.abs(v)));return q;};
  /* o chão da ilha desce sob a cidade, que traz o seu */
  V8.aureliaVis=(x,z)=>{if(r2(x,z)>150*150)return 0;const[u,v]=local(x,z);return pe(u,v)?(dMuro(u,v)>2.2?-7:-.6):0;};
  V8.emAurelia=(x,z)=>r2(x,z)<165*165;
  V8.aureliaLivre=(x,z)=>{if(r2(x,z)>190*190)return true;const[u,v]=local(x,z);return!pe(u,v)&&dMuro(u,v)>9&&!(u<-74&&u>-125&&Math.abs(v)<16);};
  V8.aureliaPlano=(x,z)=>{if(r2(x,z)>165*165)return false;const[u,v]=local(x,z);return pe(u,v)||dMuro(u,v)<5;};
  {const _nl=V8.nevoaLonge;V8.nevoaLonge=(x,z)=>(_nl?_nl(x,z):1)*(1-.85*ss(560,260,Math.sqrt(r2(x,z))));}
/*COLISAO*/
/*LUGARES*/
}
