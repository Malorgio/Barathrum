/* ---------- V8.16a — O MAPA GRAVADO ----------
   A costa, o relevo e os biomas aprovados no mapa (previas/ilha-mapa, plano B) entram aqui como dado:
   ninguém os inventa em outro lugar. Grade de 30 m; S = metros até a água (+ em terra), H = altura sobre
   o mar, em dm; oito biomas a 60 m, de 0 a 255.
   Também mora aqui o esticar das quatro estradas: o começo é o de antes, a chegada à cidade é a de antes
   (levada junto com a cidade) e o meio é novo, com rampa limitada. */
{
  const {mix,ss,clamp,noise}=V8,hyp=Math.hypot,G=30,GX=-8400,GZ=-6200,NX=561,NZ=381,BX=281,BZ=191;
  const u8=Uint8Array.from(atob(ILHA_MAPA),c=>c.charCodeAt(0)),N=NX*NZ,I16=new Int16Array(u8.buffer,0,2*N),S=I16.subarray(0,N),H=I16.subarray(N);
  const BI=['gelo','pinho','mata','capim','seco','cinza','brejo','areia'],B={};BI.forEach((n,q)=>B[n]=u8.subarray(4*N+q*BX*BZ,4*N+(q+1)*BX*BZ));
  /* fora da grade a água só fica mais longe */
  const costa=(x,z)=>{const u=clamp((x-GX)/G,0,NX-1.001),v=clamp((z-GZ)/G,0,NZ-1.001),i=u|0,j=v|0,a=u-i,b=v-j,k=j*NX+i,f=hyp(x-GX-u*G,z-GZ-v*G);return((S[k]*(1-a)+S[k+1]*a)*(1-b)+(S[k+NX]*(1-a)+S[k+NX+1]*a)*b)*.1-(f>1?f:0);};
  /* altura: curva cúbica suave nos 16 vizinhos, sem quina nos 30 m */
  const w4=t=>{const s=1-t;return[s*s*s/6,(3*t*t*t-6*t*t+4)/6,(3*s*s*s-6*s*s+4)/6,t*t*t/6];};
  const alt=(x,z)=>{const u=clamp((x-GX)/G,1,NX-3.001),v=clamp((z-GZ)/G,1,NZ-3.001),i=u|0,j=v|0,p=w4(u-i),q=w4(v-j);let h=0;for(let b=0;b<4;b++){const k=(j+b-1)*NX+i-1;h+=q[b]*(p[0]*H[k]+p[1]*H[k+1]+p[2]*H[k+2]+p[3]*H[k+3]);}return h*.1;};
  const peso=(n,x,z)=>{const A=B[n],u=clamp((x-GX)/60,0,BX-1.001),v=clamp((z-GZ)/60,0,BZ-1.001),i=u|0,j=v|0,a=u-i,b=v-j,k=j*BX+i;return((A[k]*(1-a)+A[k+1]*a)*(1-b)+(A[k+BX]*(1-a)+A[k+BX+1]*a)*b)/255;};
  /* o ponto mais perto de um caminho: grade grossa, depois os vizinhos */
  const caminho=(pts,GS=16)=>{const N=pts.length-1,PX=new Float32Array(N+1),PZ=new Float32Array(N+1);pts.forEach((p,i)=>{PX[i]=p[0];PZ[i]=p[1];});
    let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(let i=0;i<=N;i++){x0=Math.min(x0,PX[i]);x1=Math.max(x1,PX[i]);z0=Math.min(z0,PZ[i]);z1=Math.max(z1,PZ[i]);}
    x0-=700;z0-=700;x1+=700;z1+=700;const GW=Math.ceil((x1-x0)/GS),GH=Math.ceil((z1-z0)/GS),G=new Uint16Array(GW*GH);
    for(let j=0;j<GH;j++)for(let i=0;i<GW;i++){const x=x0+(i+.5)*GS,z=z0+(j+.5)*GS;let b=1e12,k=0;for(let n=0;n<=N;n+=20){const d=(PX[n]-x)**2+(PZ[n]-z)**2;if(d<b){b=d;k=n;}}
      for(let n=Math.max(0,k-20),e=Math.min(N,k+20);n<=e;n+=5){const d=(PX[n]-x)**2+(PZ[n]-z)**2;if(d<b){b=d;k=n;}}G[j*GW+i]=k;}
    const out=[0,0,0];
    /* devolve [distância, índice fracionário, lado (+ à direita de quem anda)] */
    const perto=(x,z)=>{const i=clamp(Math.floor((x-x0)/GS),0,GW-1),j=clamp(Math.floor((z-z0)/GS),0,GH-1),k=G[j*GW+i];let b=1e12,m=k;
      for(let n=Math.max(0,k-14),e=Math.min(N,k+14);n<=e;n++){const d=(PX[n]-x)**2+(PZ[n]-z)**2;if(d<b){b=d;m=n;}}
      const a=Math.max(0,m-1),c=Math.min(N,m+1),ux=PX[c]-PX[a],uz=PZ[c]-PZ[a],l=ux*ux+uz*uz||1,t=clamp(((x-PX[a])*ux+(z-PZ[a])*uz)/l,0,1),qx=PX[a]+ux*t,qz=PZ[a]+uz*t;
      out[0]=hyp(qx-x,qz-z);out[1]=a+(c-a)*t;out[2]=Math.sign((x-qx)*uz-(z-qz)*ux)||1;return out;};
    return{N,PX,PZ,perto,box:[x0,z0,x1,z1]};};
  /* onde cada cidade vai, a cota da praça e o meio novo da estrada (traçado por grava.js) */
  const EST=/*ESTRADAS*/{"Ferrugal":{"F":[-4250,-2700],"M":[[-1230,-981],[-1350,-980],[-1505,-1015],[-1607,-1061],[-1720,-1107],[-1832,-1151],[-1949,-1190],[-2043,-1186],[-2142,-1205],[-2118,-1105],[-2228,-1168],[-2309,-1058],[-2433,-1043],[-2557,-1058],[-2670,-1040],[-2782,-1035],[-2894,-1033],[-2969,-1133],[-2970,-1250],[-2971,-1371],[-3000,-1490],[-3045,-1620],[-3121,-1727],[-3229,-1772],[-3330,-1841],[-3431,-1953],[-3541,-2005],[-3594,-2115],[-3660,-2210],[-3737,-2285]],"cota":80},"Aurelia":{"F":[4500,-2700],"M":[[1169,-1071],[1290,-1070],[1410,-1070],[1530,-1070],[1650,-1070],[1770,-1070],[1890,-1070],[2014,-1074],[2126,-1096],[2250,-1100],[2374,-1104],[2487,-1125],[2604,-1105],[2740,-1036],[2832,-950],[2905,-850],[2955,-729],[3049,-653],[3104,-728],[3071,-860],[3105,-995],[3126,-1136],[3181,-1281],[3234,-1394],[3269,-1519],[3281,-1651],[3301,-1791],[3334,-1914],[3385,-2055],[3406,-2165],[3486,-2295],[3627,-2386],[3768,-2438],[3900,-2450]],"cota":22},"Derradeira":{"F":[-6950,420],"M":[[-1624,129],[-1764,184],[-1901,201],[-2040,220],[-2160,220],[-2291,231],[-2430,250],[-2550,250],[-2670,250],[-2826,214],[-2939,161],[-3044,116],[-3155,95],[-3300,40],[-3404,-4],[-3540,-20],[-3671,-4],[-3779,70],[-3870,160],[-3964,249],[-4087,316],[-4214,354],[-4360,410],[-4495,455],[-4605,475],[-4735,515],[-4880,555],[-5000,625],[-5119,659],[-5250,670],[-5370,670],[-5490,670],[-5610,670],[-5749,651],[-5884,644],[-6001,660],[-6135,609],[-6244,521]],"cota":36},"Ukhumar":{"F":[4600,2650],"M":[[1320,910],[1440,910],[1561,911],[1669,946],[1770,1030],[1861,1120],[1981,1210],[2081,1270],[2191,1330],[2309,1389],[2415,1432],[2555,1414],[2670,1360],[2785,1306],[2925,1288],[3075,1360],[3204,1450],[3303,1510],[3404,1571],[3511,1694],[3586,1794],[3686,1869],[3809,1960],[3900,2050],[3990,2140],[4081,2230]],"cota":52}};
  const RAMPA=.19;
  /* v: nome, F0 lugar antigo, U rumo de quem chega; antes(x,z) já passou de 1500 m da praça de Aldermere */
  const estica=(nome,F0,UX,UZ)=>{const Q=EST[nome],F=Q.F,DX=F[0]-F0.x,DZ=F[1]-F0.z;let tS=0,tC=0,tC0=0,P=null,L=0;
    const junta=(p,passo)=>{const n=p.length;let iS=p.findIndex(a=>hyp(a[0],a[1])>1500),iC=p.findIndex((a,i)=>i>iS&&(a[0]-F0.x)*UX+(a[1]-F0.z)*UZ>-520);const k=Math.round(24/passo),cauda=p.slice(iC).map(a=>[a[0]+DX,a[1]+DZ]),a=p[iS],c=cauda[0];
      const M=Q.M.filter(m=>hyp(m[0]-a[0],m[1]-a[1])>95&&hyp(m[0]-c[0],m[1]-c[1])>95).map((m,i,A)=>{const g=A[Math.min(i+1,A.length-1)],e=A[Math.max(i-1,0)],l=hyp(g[0]-e[0],g[1]-e[1])||1,o=(noise(i*.55+3,Q.F[0]*.01)-.5)*46;return[m[0]-(g[1]-e[1])/l*o,m[1]+(g[0]-e[0])/l*o];});/* nenhuma reta de régua */
      const K=[p[iS-k],a,...M,c,cauda[k]],C=new THREE.CatmullRomCurve3(K.map(q=>new THREE.Vector3(q[0],0,q[1])),false,'centripetal');C.arcLengthDivisions=K.length*60;C.updateArcLengths();
      const LT=C.getLength(),m=Math.round(LT/passo),o=[];for(let i=0;i<=m;i++){const q=C.getPointAt(i/m);o.push([q.x,q.z]);}
      const mais=(q,f,t)=>{let b=1e9,r=f;for(let i=f;i<t;i++){const d=hyp(o[i][0]-q[0],o[i][1]-q[1]);if(d<b){b=d;r=i;}}return r;},i0=mais(a,0,3*k),i1=mais(c,o.length-3*k,o.length),meio=o.slice(i0+1,i1);
      return{p:[...p.slice(0,iS+1),...meio,...cauda],iS,iC:iS+1+meio.length,iC0:iC};};
    const tt=t=>t<=tS?t:t>=tC?t-tC+tC0:tS+(tC0-tS)*(t-tS)/(tC-tS);
    const novo=t=>ss(tS,tS+260,t)*ss(tC,tC-260,t);
    return{F:{x:F[0],z:F[1]},tt,novo,DX,DZ,get tS(){return tS;},get tC(){return tC;},
      vale:p=>{const j=junta(p,4);tS=j.iS*4;tC=j.iC*4;tC0=j.iC0*4;P=j.p;return j.p;},desce:p=>junta(p,2).p,
      /* quanto o ruído do chão anda junto com a cidade: 0 no começo, 1 na chegada */
      leva:t=>clamp((t-tS)/(tC-tS),0,1),
      mac:M=>M.map(m=>hyp(m[0]-F0.x,m[1]-F0.z)<950?[m[0]+DX,m[1]+DZ,...m.slice(2)]:m),
      /* a altura do fundo: a de antes nas duas pontas, a do mapa no meio, sem passar da rampa */
      perfil:(velho,tF0)=>{const n=P.length,R=new Float32Array(n),iS=tS/4,iC=tC/4,dh=Q.cota-velho(tF0);
        for(let i=0;i<n;i++)R[i]=i<=iS?velho(i*4):i>=iC?velho(tt(i*4))+dh:alt(P[i][0],P[i][1])-6;
        const a=R[iS],b=R[iC],s=R.slice();for(let i=iS+1;i<iC;i++){let q=0,c=0;for(let k=-26;k<=26;k+=2){const j=clamp(i+k,iS,iC);q+=R[j];c++;}s[i]=q/c;}
        const g=RAMPA*4,lo=s.slice(),hi=s.slice();for(let i=iS+1;i<=iC;i++){lo[i]=Math.min(lo[i],lo[i-1]+g);hi[i]=Math.max(hi[i],hi[i-1]-g);}for(let i=iC-1;i>=iS;i--){lo[i]=Math.min(lo[i],lo[i+1]+g);hi[i]=Math.max(hi[i],hi[i+1]-g);}
        for(let i=iS+1;i<iC;i++){let h=(lo[i]+hi[i])/2;h=clamp(h,a-g*(i-iS),a+g*(i-iS));h=clamp(h,b-g*(iC-i),b+g*(iC-i));s[i]=h;}
        L=n-1;return t=>{const u=clamp(t/4,0,L-.001),i=u|0;return mix(s[i],s[i+1],u-i);};}};};
  V8.relevo={costa,alt,peso,caminho,estica,BI,EST};
}
