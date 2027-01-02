/* ---------- V8.16zl — MORKBERATH: O CHÃO ----------
   Vila murada no planalto e castelo sozinho no morro. Aqui moram a altura, as ruas, a rampa em ziguezague cortada na encosta (12%),
   os terreiros planos e o nome do chão que se pisa. A planta é a cotada (16zk); a obra está em 89zzl. x leste, z sul, metros do centro. */
{
  const T=V8.elysum,P=T.P,[OX,OZ]=P.O,{ss,mix,clamp,noise}=V8,I=V8.ilha,hyp=Math.hypot,g0=groundH;
  const{dentroCx,cx,local}=V8.chaoCidade(T,{cx:[-345,335,-690,440],vias:[[2.5,P.via]],aberto:k=>k==='Castelo: muralha de cima'||k==='Praça de torneio'}),{borda,rua,folga,M}=T;
  const praca=T.praca=(x,z)=>cx(x,z,12,-29,28,21),TO=M['Praça de torneio'],CA=M['Castelo: muralha de cima'],torneio=T.torneio=(x,z)=>cx(x,z,TO.x,TO.z,TO.w/2,TO.d/2),castelo=T.castelo=(x,z)=>Math.min(cx(x,z,CA.x,CA.z,CA.w/2,CA.d/2),cx(x,z,10,297,7.5,8));
  const media=(x,z,w,d)=>{let s=0,n=0;for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){s+=g0(OX+x+i*w/3,OZ+z+j*d/3);n++;}return s/n;},YP=T.YP=media(12,-29,28,21),YT=T.YT=media(TO.x,TO.z,TO.w/2,TO.d/2),YC=T.YC=media(CA.x,CA.z,CA.w/2,CA.d/2);
  /* a subida: alturas nos cantos do ziguezague, reta entre eles */
  const SB=T.SB=P.ruas.find(r=>r[0]==='Subida do Castelo')[2],Sl=[0];for(let i=1;i<SB.length;i++)Sl.push(Sl[i-1]+hyp(SB[i][0]-SB[i-1][0],SB[i][1]-SB[i-1][1]));
  const SY=T.SY=(()=>{const a=g0(OX+SB[0][0],OZ+SB[0][1]),b=a+Sl[1]*.125,n=SB.length-1,k=5/* o canto (-6,252) */,c=b+(Sl[k]-Sl[1])*.121;return SB.map((p,i)=>i===0?a:i<=k?mix(b,c,(Sl[i]-Sl[1])/(Sl[k]-Sl[1])):mix(c,YC,(Sl[i]-Sl[k])/(Sl[n]-Sl[k])));})();
  const Rs=[0,0];const subida=T.subida=(x,z)=>{Rs[0]=1e9;if(x<-60||x>200||z<112||z>312)return Rs;for(let i=1;i<SB.length;i++){const a=SB[i-1],b=SB[i],ux=b[0]-a[0],uz=b[1]-a[1],t=clamp(((x-a[0])*ux+(z-a[1])*uz)/(ux*ux+uz*uz),0,1),d=hyp(x-a[0]-ux*t,z-a[1]-uz*t);if(d<Rs[0]){Rs[0]=d;Rs[1]=mix(SY[i-1],SY[i],t);}}return Rs;};
  /* a bacia da cisterna: 1,9 m para baixo, dentro do passeio de pedra */
  const AJ=M.Aljibe,cj=Math.cos(AJ.r*Math.PI/180),sj=Math.sin(AJ.r*Math.PI/180),AC=[AJ.x,AJ.z,1,1,cj,sj];
  const onda=(x,z)=>(noise(x/34+19,z/34+4)-.5)*2.0+(noise(x/14+3,z/14+31)-.5)*1.3+(noise(x/8+40,z/8+17)-.5)*.5;
  const alt=(X,Z,h)=>{const x=X-OX,z=Z-OZ,b=borda(x,z),p=praca(x,z),t=torneio(x,z),c=castelo(x,z),r=rua(x,z),s=subida(x,z),ds=s[0],ys=s[1];
    if(p<16)h=mix(YP,h,ss(0,16,p));if(t<18)h=mix(YT,h,ss(0,18,t));
    {const k=ss(-70,0,b)*ss(.2,3.6,folga(x,z))*mix(.12,1,ss(-1,9,p))*mix(.22,1,ss(-1,9,t))*mix(.30,1,ss(-.5,4,r))*ss(3,12,ds)*ss(0,14,c)*ss(.8,4,Math.abs(b));if(k>0)h+=onda(x,z)*k;}
    if(c<14)h=mix(YC+.25*(noise(x/11,z/11)-.5),h,ss(1,14,c));
    /* a rampa: plana em 3,4 m para cada lado, talude até o chão de antes */if(ds<30){const W=1.4+Math.abs(ys-h)*1.15,e=ds-3.4;if(e<W)h=mix(ys,h,e<=0?0:ss(-.15,1,e/W));}
    /* rua gasta no meio */if(r<2&&p>0&&ds>4)h-=.10*ss(.4,-2,r)*(.6+.8*noise(x*.05,z*.05));
    if(Math.abs(x-AJ.x)<9&&Math.abs(z-AJ.z)<9){const q=local(AC,x,z),e=Math.max(Math.abs(q[0])-4.6,Math.abs(q[1])-2.3);h=mix(h-1.9,h,ss(0,1.3,e));}
    return h;};
  groundH=(X,Z)=>{const h=g0(X,Z);return dentroCx(X,Z)?alt(X,Z,h):h;};
  if(V8.rebaixo){const r=V8.rebaixo;V8.rebaixo=(X,Z)=>dentroCx(X,Z)?alt(X,Z,g0(X,Z))-g0(X,Z)+r(X,Z):r(X,Z);}
  {const f=V8.finura;V8.finura=(X,Z)=>X>OX-290&&X<OX+270&&Z>OZ-340&&Z<OZ+430?64:f?f(X,Z):0;}
  T.alt=(x,z)=>groundH(OX+x,OZ+z);
  const meu=(X,Z,m)=>{if(!dentroCx(X,Z))return false;const x=X-OX,z=Z-OZ;return borda(x,z)>-m||rua(x,z)<Math.min(m,4)||torneio(x,z)<m||castelo(x,z)<m||T.moinho(x,z)<m;};
  T.moinho=(x,z)=>{let d=1e9;for(let i=1;i<4;i++){const m=M['Moinho '+i];d=Math.min(d,hyp(x-m.x,z-m.z)-8);}return d;};
  {const l=I.livre,b=I.bosque,c=I.cidade,s=V8.semCapim,p=I.pele;I.livre=(x,z)=>!meu(x,z,8)&&l(x,z);I.bosque=(x,z)=>meu(x,z,11)?0:b(x,z);I.cidade=(x,z)=>meu(x,z,5)||!!(c&&c(x,z));
   V8.semCapim=(X,Z)=>{if(dentroCx(X,Z)){const x=X-OX,z=Z-OZ;if(rua(x,z)<.3||praca(x,z)<8||T.casaEm(x,z)||castelo(x,z)<2)return true;}return!!(s&&s(X,Z));};
   I.pele=(R,X,Z)=>{const r=p(R,X,Z)||R;if(!dentroCx(X,Z))return r;const x=X-OX,z=Z-OZ,n=(noise(X*.55,Z*.55)-.5)*1.6,b=borda(x,z);let k=Math.max(ss(1.2,-.8,rua(x,z)+n),ss(1.6,-.4,praca(x,z)+n));
     /* liça: areia onde o cavalo corre, relva pisada em volta */const t=torneio(x,z);if(t<2)k=Math.max(k,.45*ss(2,-1,t+n),.95*ss(9,5,Math.abs(z-TO.z)+n*2)*ss(50,44,Math.abs(x-TO.x)));
     const c=castelo(x,z);if(c<3)k=Math.max(k,ss(3,0,c+n)*(.45+.5*ss(.3,.6,noise(X*.08+3,Z*.08))));
     if(b>0)k=Math.max(k,ss(0,7,b)*(.18+.48*ss(.40,.66,noise(X*.07+3,Z*.07))),.8*ss(1.6,.2,folga(x,z)));if(Math.abs(b)<3)k=Math.max(k,.75*ss(3,1.4,Math.abs(b)));
     if(k>0){r.t=Math.max(r.t,k*.97);r.g*=1-k;}return r;};}
  const _t=terrainAt;terrainAt=function(zn,X,Z){if(zn==='vila'&&dentroCx(X,Z)){const x=X-OX,z=Z-OZ;if(praca(x,z)<4)return{name:'lajes da praça',speed:1.04,stam:.95,noise:1.25};if(rua(x,z)<.1)return{name:'seixo rolado',speed:1.02,stam:.95,noise:1.3};if(torneio(x,z)<0)return{name:'terreiro da liça',speed:1.03,stam:.95,noise:.9};}return _t(zn,X,Z);};
}
