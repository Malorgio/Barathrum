/* ---------- V8.16zh — O CANAL DO SAL ----------
   Duzentos metros de terra baixa separavam o lago de Salmoura do mar do sul, os dois na mesma altura. O canal os liga e o barco
   de Hrafnvik entra por ele. Aqui moram o corte, os dois caminhos de sirga, a rampa de varar canoa e quem responde "isto é água":
   o canal entra em I.fiorde, que já diz à ilha inteira onde o mar avança terra adentro. A obra de pedra está em 89zzj. */
{
  const {mix,ss,clamp,noise}=V8,I=V8.ilha,MAR=I.MAR,hyp=Math.hypot,g0=groundH,PASSO=3,W=8.5,ALTO=MAR+1.25;
  const C=new THREE.CatmullRomCurve3([[452,2862],[477,2952],[483,3018],[502,3082],[532,3190],[552,3268]].map(p=>new THREE.Vector3(p[0],0,p[1])),false,'centripetal');C.arcLengthDivisions=400;C.updateArcLengths();
  const LEN=C.getLength(),n=Math.round(LEN/PASSO),P=[];for(let i=0;i<=n;i++){const a=C.getPointAt(i/n);P.push([a.x,a.z]);}
  const X0=370,X1=650,Z0=2800,Z1=3340,o=[1e9,0,0];
  /* [distância ao eixo, metros desde o lago, lado (+ é leste)] */
  const em=(x,z)=>{o[0]=1e9;if(x<X0||x>X1||z<Z0||z>Z1)return o;for(let i=0;i<n;i++){const a=P[i],b=P[i+1],ux=b[0]-a[0],uz=b[1]-a[1],l2=ux*ux+uz*uz,t=clamp(((x-a[0])*ux+(z-a[1])*uz)/l2,0,1),dx=x-a[0]-ux*t,dz=z-a[1]-uz*t,d=hyp(dx,dz);if(d<o[0]){o[0]=d;o[1]=(i+t)*LEN/n;o[2]=ux*dz-uz*dx<0?1:-1;}}return o;};
  /* onde a obra existe: só em terra. Nas duas pontas ela morre na praia. O trecho sai do próprio chão antigo */
  let s0=0,s1=LEN;for(let i=0;i<=n;i++)if(g0(...P[i])>MAR-.6){s0=i*LEN/n;break;}for(let i=n;i>=0;i--)if(g0(...P[i])>MAR-.6){s1=i*LEN/n;break;}
  const RAMPA=[[s0+(s1-s0)*.30,1],[s0+(s1-s0)*.74,-1]],PONTE=s0+(s1-s0)*.52,obra=s=>ss(s0-14,s0-4,s)*ss(s1+14,s1+4,s);
  const altura=(x,z)=>{const h=g0(x,z),q=em(x,z),d=q[0];if(d>70)return h;const s=q[1],k=obra(s),dentro=ss(s0-40,s0-14,s)*ss(s1+40,s1+14,s);
    const leito=MAR-4.1+1.1*Math.pow(clamp(d/W,0,1),3);if(d<W)return Math.min(h,mix(h,leito,dentro));if(k<=0){const e=d-W;return mix(h,Math.min(h,MAR-3+e*.55),dentro);}
    for(const[r,l]of RAMPA)if(q[2]===l&&Math.abs(s-r)<2.6&&d<W+9)return mix(h,mix(MAR-2.6,ALTO,ss(W-.2,W+8.2,d)),k);
    if(d<W+.5)return mix(h,mix(MAR-3,ALTO,(d-W)/.5),k);
    const e=d-W-4.4-noise(x*.07,z*.07)*1.6;if(e<=0)return mix(h,ALTO+(noise(x*.6,z*.6)-.5)*.10,k);
    const up=ALTO+e*.62,dn=ALTO-e*.42;return mix(h,h>up?up:h<dn?dn:mix(ALTO,h,ss(0,5,e)),k);};
  groundH=altura;
  if(V8.rebaixo){const r=V8.rebaixo;V8.rebaixo=(x,z)=>x<X0||x>X1||z<Z0||z>Z1?r(x,z):altura(x,z)-g0(x,z)+r(x,z);}
  {const f=I.fiorde;I.fiorde=(x,z)=>{const a=f?f(x,z):1e9;if(x<X0||x>X1||z<Z0||z>Z1)return a;const q=em(x,z);if(q[1]<1||q[1]>LEN-1)return a;return Math.min(a,q[0]-W);};}
  {const c=I.chaoDe;I.chaoDe=(x,z,st,lg)=>{const h=c(x,z,st,lg);if(st<5||x<X0||x>X1||z<Z0||z>Z1)return h;const q=em(x,z);return q[0]<W+st*1.2?Math.min(h,MAR-3):h;};}
  {const l=I.livre,b=I.bosque,s=V8.semCapim,q=(x,z,m)=>x>X0&&x<X1&&z>Z0&&z<Z1&&em(x,z)[0]<W+m;I.livre=(x,z)=>!q(x,z,9)&&l(x,z);I.bosque=(x,z)=>q(x,z,10)?0:b(x,z);V8.semCapim=(x,z)=>q(x,z,4)||!!(s&&s(x,z));}
  const _t=terrainAt;terrainAt=function(zn,x,z){if(zn==='vila'&&x>X0&&x<X1&&z>Z0&&z<Z1){const q=em(x,z);if(q[0]>=W&&q[0]<W+4.6&&obra(q[1])>.5&&groundH(x,z)>MAR)return{name:'caminho de sirga',speed:1.02,stam:.97,noise:1};}return _t(zn,x,z);};
  const ponto=(s,d=0)=>{const u=clamp(s/LEN,0,1)*n,i=Math.min(n-1,Math.floor(u)),t=u-i,a=P[i],b=P[i+1],l=hyp(b[0]-a[0],b[1]-a[1]),ux=(b[0]-a[0])/l,uz=(b[1]-a[1])/l;return[mix(a[0],b[0],t)+uz*d,mix(a[1],b[1],t)-ux*d,ux,uz];};/* d > 0 = leste, o mesmo lado de em()[2] */
  V8.canalSal={em,ponto,W,LEN,s0,s1,RAMPA,PONTE,ALTO,obra,n,P};
}
