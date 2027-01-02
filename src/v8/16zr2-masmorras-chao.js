/* ---------- V8.16zr2 — AS MASMORRAS GRANDES: O CHÃO DAS ENTRADAS ----------
   Cada entrada é um corte na encosta ou um terreiro: só o chão e a clareira. A pedra está em assets/LUGAR-porta; o lugar, em 89zzy5 em diante.
   No referencial do lugar, +z sai da porta. Irmão de 16zr-comportas-chao.js. */
{
  const{ss,mix,noise}=V8,H=Math.hypot,I=V8.ilha,MM=V8.masmorra=V8.masmorra||{},LU=MM.lugares=MM.lugares||{};
  /* corte: terreiro plano de meia largura lt e frente ft, parede atrás com mo metros, encosto dos lados; raio R some no natural */
  MM.chao=(id,{X,Z,yaw,A,lt=14,ft=16,mo=12,tras=4,R=46,molha=0,nu=1,forma=null,cor=null})=>{
    const s=Math.sin(yaw),c=Math.cos(yaw),g0=groundH,R1=R*1.5,mundo=(x,z)=>({x:X+x*c+z*s,z:Z-x*s+z*c}),local=(x,z)=>({x:(x-X)*c-(z-Z)*s,z:(x-X)*s+(z-Z)*c});
    const alto=(w,d,h)=>{const n=noise(w*.11+X,d*.11)-.5,m=noise(w*.4,d*.4+Z)-.5;if(forma)return forma(w,d,h,n,m);const lado=Math.abs(w)+3*n,chao=A+.14*m-molha*ss(.55,.75,noise(w*.22+9,d*.22+4))*ss(4,9,d),morro=Math.max(h,A+(mo+2.4*n)*ss(lt*2.1,lt*.9,lado)),sobe=ss(-tras+.8,-tras-4.5,d+.8*m),beira=ss(lt*.95,lt*1.6,lado)*ss(ft*1.2,1,d);let y=mix(chao,morro,sobe);y=mix(y,Math.max(h,A+mo*.35*ss(lt*2.1,lt*1.1,lado)),beira*(1-sobe));return mix(y,h,Math.max(ss(ft,R,d),ss(lt*1.8,R,lado),ss(-R*.5,-R,d)));};
    groundH=(x,z)=>{const a=x-X,b=z-Z;if(a>R1||a<-R1||b>R1||b<-R1)return g0(x,z);const w=a*c-b*s,d=a*s+b*c;if(d>R||d<-R||w>R*1.1||w<-R*1.1)return g0(x,z);return alto(w,d,g0(x,z));};
    const perto=(x,z)=>{const q=local(x,z);return H(Math.max(0,Math.abs(q.x)-lt),Math.max(0,-tras*2.5-q.z,q.z-ft*1.5));};
    {const l=I.livre,b=I.bosque,p=I.pele,ci=I.cidade;I.cidade=(x,z)=>H(x-X,z-Z)<R1&&perto(x,z)<2||!!(ci&&ci(x,z));I.livre=(x,z)=>(H(x-X,z-Z)>R1||perto(x,z)>2)&&l(x,z);I.bosque=(x,z)=>{if(H(x-X,z-Z)>R1)return b(x,z);const d=perto(x,z);return d<3?0:b(x,z)*ss(3,12,d);};
     if(nu)I.pele=(Q,x,z)=>{const r=p(Q,x,z)||Q;if(H(x-X,z-Z)<R1){const k=nu*ss(9,0,perto(x,z)+(noise(x*.2,z*.2)-.5)*6);r.g*=1-.6*k;if(r.t!==undefined)r.t=mix(r.t,.75,k);}return r;};}
    return LU[id]={X,Z,yaw,A,mundo,local,perto,R1};};
  /* 4. a Mina do Degelo: corte no flanco da serra, a leste da nascente do rio */
  MM.chao('degelo',{X:-2250,Z:-2430,yaw:-2.356,A:225,lt:15,ft:17,mo:16,tras:5.4,R:50});
  /* 14. a Casa do Nome Riscado: degrau na falésia ao sul de Derradeira, de cara para o mar */
  MM.chao('riscado',{X:-6480,Z:1180,yaw:0,A:35,lt:17,ft:16,mo:12,tras:5.6,R:46});
  /* 8. a Igreja de Baixo: o telhado que sobrou, numa bacia de lama no meio do vale */
  {const X=-3500,Z=1750,A=50.1;MM.chao('igreja-de-baixo',{X,Z,yaw:.35,A,lt:27,ft:16,tras:9,R:52,forma:(w,d,h,n,m)=>{const q=H(w*.8,(d+6)*1.05)+5*n;return mix(A+.18*m-.5*ss(16,4,Math.abs(w)+Math.max(0,d-6))-.35*ss(.5,.7,noise(w*.15+3,d*.15)),h,ss(26,50,q));}});}
  /* 3. o Sumidouro: o arco por onde o Rio do Maciço some. O leito fica como está; sobem as margens */
  {const R=I.RI&&I.RI[1];if(R&&R.gruta){const n=R.n,e=R.P[n],b=R.P[n-4],l=H(e[0]-b[0],e[1]-b[1]),yaw=Math.atan2((b[0]-e[0])/l,(b[1]-e[1])/l),A=R.A[n];
    MM.chao('sumidouro',{X:e[0],Z:e[1],yaw,A,lt:16,ft:16,tras:5,R:44,nu:.5,forma:(w,d,h,n,m)=>{const a=Math.abs(w),leito=Math.min(h,A-.9),dir=w>0?1:0,marg=A+.62+.10*m,mu=A+(15+4*n)*ss(-3.5,-9,d)*ss(40,20,a),boca=a<12&&d>-14;let y=a<5.3?mix(leito,marg,ss(4.5,5.3,a)):mix(marg,Math.max(h,marg),ss(dir?10.5:8,dir?17:14,a+2*n));if(boca&&d<-3)return y;if(d<-3.5)y=Math.max(h,mu);return mix(y,h,Math.max(ss(18,42,d),ss(26,44,a),ss(-24,-42,d)));}});}}
}
