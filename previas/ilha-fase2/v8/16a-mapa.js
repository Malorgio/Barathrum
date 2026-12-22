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
  const EST=/*ESTRADAS*/{"Ferrugal":{"F":[-4250,-2700],"M":[[-1134,-932],[-1213,-864],[-1335,-815],[-1381,-693],[-1493,-703],[-1594,-603],[-1740,-570],[-1890,-609],[-2025,-575],[-2164,-566],[-2286,-627],[-2355,-715],[-2375,-825],[-2451,-948],[-2576,-1004],[-2704,-1006],[-2816,-987],[-2909,-1054],[-2970,-1160],[-2970,-1280],[-2975,-1405],[-3015,-1535],[-3030,-1670],[-3066,-1826],[-3120,-1940],[-3181,-2054],[-3256,-2144],[-3360,-2209],[-3465,-2255],[-3589,-2289],[-3720,-2300]],"cota":80},"Aurelia":{"F":[4500,-2700],"M":[[1169,-1071],[1290,-1070],[1410,-1070],[1530,-1070],[1650,-1070],[1770,-1070],[1890,-1070],[2014,-1074],[2126,-1096],[2250,-1100],[2374,-1104],[2491,-1120],[2640,-1072],[2779,-1070],[2885,-1146],[2958,-1274],[3037,-1311],[3061,-1431],[3096,-1556],[3150,-1670],[3210,-1790],[3270,-1910],[3330,-2030],[3390,-2149],[3451,-2254],[3574,-2359],[3678,-2408],[3806,-2446],[3931,-2449]],"cota":22},"Derradeira":{"F":[-6950,420],"M":[[-1624,129],[-1764,184],[-1901,201],[-2040,220],[-2160,220],[-2291,231],[-2430,250],[-2550,250],[-2670,250],[-2826,214],[-2939,161],[-3044,116],[-3165,85],[-3310,30],[-3445,-15],[-3570,-20],[-3709,16],[-3810,100],[-3900,190],[-4002,276],[-4129,329],[-4261,371],[-4402,435],[-4527,463],[-4650,490],[-4773,524],[-4890,580],[-5011,629],[-5160,589],[-5304,577],[-5430,580],[-5551,581],[-5696,606],[-5820,610],[-5951,621],[-6064,633],[-6196,579],[-6310,502]],"cota":36},"Ukhumar":{"F":[4600,2650],"M":[[1313,887],[1436,854],[1562,853],[1673,865],[1790,880],[1843,807],[1998,768],[2130,669],[2212,596],[2332,581],[2470,561],[2610,540],[2756,488],[2873,389],[2931,270],[3034,186],[3143,206],[3246,280],[3375,371],[3470,483],[3544,606],[3580,730],[3657,826],[3720,916],[3779,1029],[3825,1135],[3874,1274],[3919,1379],[3964,1484],[4016,1596],[4061,1701],[4106,1806],[4143,1933],[4166,2046],[4156,2155]],"cota":52}};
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
