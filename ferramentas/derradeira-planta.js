/* ---------- V8.42a — DERRADEIRA, A DA FRONTEIRA: A PLANTA ----------
   A última cidade antes da névoa: uma rua só, de lama, sobe com a valeta no meio do portão da névoa
   até a igreja fortificada, a muralha com as torres e a torre do sino rachado. À direita de quem chega, o cemitério.
   u segue a estrada (de quem chega para dentro), v vai à esquerda; as alturas são as da prévia, e
   DH as leva para a cota da ilha. Medidas de previas/derradeira/relevo.js. A obra está em 88m.
   Gerado por ferramentas/derradeira.py a partir de ferramentas/derradeira-planta.js. */
{
  const {ss,mix}=V8,W=V8.oeste,hyp=Math.hypot,F=W.F,UX=W.UX,UZ=W.UZ,VX=-UZ,VZ=UX,DH=-28;
  /* v vai à esquerda de quem chega */
  const mundo=(u,v)=>[F.x+UX*u-VX*v,F.z+UZ*u-VZ*v],local=(x,z)=>{const dx=x-F.x,dz=z-F.z;return[dx*UX+dz*UZ,-dx*VX-dz*VZ];};
  const ang=(du,dv)=>Math.atan2(UX*du-VX*dv,UZ*du-VZ*dv);
  const K=(()=>{
    let CRU=null;const natural=(u,v)=>{if(CRU!==null)return CRU;const[x,z]=mundo(u,v);return W.altura(x,z,true)-DH;};
/*RELEVO*/
    return{natural,comCru:(u,v,h)=>{CRU=h-DH;const r=longe(u,v)<64?piso(u,v):h-DH;CRU=null;return r;},/*NOMES*/};})();
  const {eixo,S,longe,piso,NAVE,TORRE,PATIO,ZW,CEM,CRUZ,LOTES,C}=K;
  /* ---- a estrada chega ao portão da névoa: o leito desce para a cota da rua ---- */
  K.poeEstrada((()=>{const L=[];for(let i=W.N;i>0;i--){const q=local(W.PX[i],W.PZ[i]);if(q[0]<-330)break;if(q[0]<-90)L.push(q);}return L;})());
  {let fim=W.N;for(let i=W.N;i>0;i--){const[u]=local(W.PX[i],W.PZ[i]);if(u<-191){fim=i;break;}}W.fim=fim+1;}
  for(let i=0;i<=W.N;i++){const[u]=local(W.PX[i],W.PZ[i]);if(u>-290&&u<120)W.PH[i]=mix(W.PH[i],S(u)+DH,ss(-262,-235,u));}
  /* centro do que é da cidade, para as contas de distância */
  const MU=-40,MV=-25,d2=(x,z)=>{const[u,v]=local(x,z);return hyp(u-MU,v-MV);};
  /* o chão que se pisa: relevo da cidade até 64 m além das casas; h é a terra crua */
  V8.cidadeW=(x,z,h)=>{const[u,v]=local(x,z);if(u<-262||u>170||v<-184||v>112)return h;return K.comCru(u,v,h)+DH;};
  /* daqui para dentro o leito da estrada não manda mais (0 a 1) */
  V8.derradeiraDentro=(x,z)=>{const[u,v]=local(x,z);return u<130&&v>-150&&v<80&&longe(u,v)<30?ss(-208,-196,u):0;};
  /* o chão da ilha desce sob a cidade, que traz o seu e se desfaz em mancha na borda */
  V8.derradeiraVis=(x,z)=>{const[u,v]=local(x,z);if(u<-200||u>122||v<-138||v>66)return 0;const l=longe(u,v);if(l>19)return 0;return-(.05*ss(19,15,l)+1.5*ss(12,5,l)+(u>-60&&K.el(K.FORA,u,v)<0?2:0));};
  V8.emDerradeira=(x,z)=>d2(x,z)<215;
  V8.derradeiraLivre=(x,z)=>{const[u,v]=local(x,z);if(u<-240||u>125||v<-140||v>70)return true;return longe(u,v)>16&&!(u<-178&&u>-232&&Math.abs(v-6)<14);};
  V8.derradeiraPlano=(x,z)=>{const[u,v]=local(x,z);return u>-200&&u<125&&v>-140&&v<70&&longe(u,v)<22;};
  {const _nl=V8.nevoaLonge;V8.nevoaLonge=(x,z)=>(_nl?_nl(x,z):1)*(1-.7*ss(620,300,d2(x,z)));}
  /* ---- o que segura o passo: grade de 20 cm tirada da própria geometria, já com o desnível que o pé não vence ---- */
  const GRADE="/*GRADE*/",CE=.2,U0=-190,V0=-120,GW=1490,GH=870;let SD=null;
  const campo=()=>{const n=GW*GH,B=new Uint8Array(n),s=atob(GRADE);{let i=0,v=0,k=0;while(k<s.length){let x=0,d=0,c;do{c=s.charCodeAt(k++);x+=(c&127)*2**d;d+=7;}while(c&128);if(v)B.fill(1,i,i+x);i+=x;v^=1;}}
    const edt=q=>{const D=new Float32Array(n);for(let k=0;k<n;k++)D[k]=B[k]===q?0:1e6;const a=1,b=1.4142;
      for(let j=1;j<GH;j++)for(let i=1;i<GW-1;i++){const k=j*GW+i;D[k]=Math.min(D[k],D[k-1]+a,D[k-GW]+a,D[k-GW-1]+b,D[k-GW+1]+b);}
      for(let j=GH-2;j>=0;j--)for(let i=GW-2;i>0;i--){const k=j*GW+i;D[k]=Math.min(D[k],D[k+1]+a,D[k+GW]+a,D[k+GW+1]+b,D[k+GW-1]+b);}return D;};
    const f=edt(1),d=edt(0);SD=new Float32Array(n);for(let k=0;k<n;k++)SD[k]=(B[k]?.5-d[k]:f[k]-.5)*CE;};
  const sd=(u,v)=>{if(!SD)campo();const a=(u-U0)/CE-.5,b=(v-V0)/CE-.5,i=a|0,j=b|0;if(a<1||b<1||i>=GW-2||j>=GH-2)return 9;const x=a-i,y=b-j,k=j*GW+i;return(SD[k]*(1-x)+SD[k+1]*x)*(1-y)+(SD[k+GW]*(1-x)+SD[k+GW+1]*x)*y;};
  const TRONCOS=/*TRONCOS*/;
  V8.derradeiraBate=(pos,r)=>{let[u,v]=local(pos.x,pos.z),m=0;if(u<-250||u>130||v<-130||v>90)return;const q=Math.min(r,.36);
    for(let k=0;k<4;k++){const d=sd(u,v);if(d>=q)break;const e=.2;let gx=sd(u+e,v)-sd(u-e,v),gz=sd(u,v+e)-sd(u,v-e),l=hyp(gx,gz);if(l<.02){gx=0;gz=l=1;}u+=gx/l*(q-d);v+=gz/l*(q-d);m=1;}
    for(const o of TRONCOS){const du=u-o[0],dv=v-o[1],d=hyp(du,dv),t=o[2]+q;if(d<t&&d>1e-3){u=o[0]+du/d*t;v=o[1]+dv/d*t;m=1;}}
    if(m){const w=mundo(u,v);pos.x=w[0];pos.z=w[1];}};
  /* ponto livre mais perto, no mesmo andar: ninguém nasce dentro de parede */
  const solta=(u,v,q=.5)=>{if(sd(u,v)>=q)return[u,v];const h=piso(u,v);for(let r=.25;r<9;r+=.25)for(let a=0;a<6.28;a+=.4){const x=u+Math.cos(a)*r,z=v+Math.sin(a)*r;if(sd(x,z)>=q&&Math.abs(piso(x,z)-h)<.7)return[x,z];}return[u,v];};
  /* ---- quem mora e onde: a frente de cada casa, na rua ---- */
  const CASAS=K.CASAS.map(c=>{const[x,z]=mundo(c.pu,c.pv);return{...c,porta:{x,z}};}),RECEBE=CASAS.find(c=>c.id==='receber');
  /* ronda, guarita e escada: quem está em cima não é empurrado por quem está embaixo, porque a grade é do andar de cima */
  const _cb=V8.casasBatem;V8.casasBatem=(X,Y,Z)=>{const[u,v]=local(X,Z);if(u>U0&&u<108&&v>V0&&v<54){for(const c of CASAS)if(Math.abs(u-c.u)<c.ih[0]&&Math.abs(v-c.v)<c.ih[1]&&Y>c.piso+DH+c.h-.25)return true;const h=piso(u,v)+DH;if(sd(u,v)<-.05&&Y<h+(u>-20&&hyp((u-44)/30,(v-4)/14)<1?17:4.6))return true;if(Y<h+.12)return true;}return!!(_cb&&_cb(X,Y,Z));};
  {const p=(u,v,y,h,l,a)=>{const[x,z]=mundo(u,v);V8.fogosLonge.push([x,y+DH,z,h,l,a]);};for(const[u,v,y,l,a]of/*LUZES*/)p(u,v,y,.01,l,a);}
  Object.assign(V8.BIOMAS.derradeira,{x:mundo(MU,MV)[0],z:mundo(MU,MV)[1],r:430});
  /* pedra, urze e árvore da charneca não nascem na cidade nem dentro de parede (84d) */V8.derradeiraLivre=(X,Z)=>{const[u,v]=local(X,Z);return hyp((u-44)/60,(v-4)/46)>1&&sd(u,v)>2.5;};
  V8.derradeira={noAdro:(x,z)=>K.el(K.FORA,...local(x,z))<1,F,H0:PATIO+DH,DH,UX,UZ,mundo,local,ang,K,piso,sd,solta,d2,MU,MV,CASAS,RECEBE,CEM,TORRE,ADRO:CRUZ,IG:{...NAVE,e:1.2,porta:2.2,piso:K.LAJE}};
}
