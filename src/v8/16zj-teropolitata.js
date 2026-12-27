/* ---------- V8.16zj — TEROPOLITATA: O CHÃO ----------
   Cidade sem muro. A borda é um fosso raso e doze marcos. Aqui moram a altura, as ruas de terra, o que não deixa planta nascer
   e o nome do chão que se pisa. A planta é a cotada (16zi); a obra está em 89zzk. x leste, z sul, metros a partir do centro. */
{
  const T=V8.teropolitata,P=T.P,[OX,OZ]=P.O,{ss,mix,clamp,noise}=V8,I=V8.ilha,hyp=Math.hypot,g0=groundH;
  const{dentroCx,cx}=V8.chaoCidade(T,{cx:[-450,262,-200,200],vias:[[3.5,P.via]],aberto:k=>k==='Campo de luta'||k==='Pista',giro:{Templo:-Math.PI/2}}),{borda,rua,folga,M}=T,praca=T.praca=(x,z)=>cx(x,z,0,0,45,32);
  const LU=M['Campo de luta'],PI_=M.Pista,luta=T.luta=(x,z)=>cx(x,z,LU.x,LU.z,LU.w/2,LU.d/2),pista=T.pista=(x,z)=>cx(x,z,PI_.x,PI_.z,PI_.w/2,PI_.d/2);
  const media=(x,z,w,d)=>{let s=0,n=0;for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){s+=g0(OX+x+i*w/3,OZ+z+j*d/3);n++;}return s/n;},YP=T.YP=media(0,0,45,32),YL=T.YL=media(LU.x,LU.z,LU.w/2,LU.d/2);
  /* os roçados da estrada: duas quadras muradas de pedra seca, de cada lado da chegada */
  const campo=T.campo=(x,z)=>x>-404&&x<-244&&Math.abs(z)>9&&Math.abs(z)<124;
  /* o chão nunca é liso: lombo largo, cova de passo e a sobra da obra. Perto de parede ele se acomoda, para a casa não ficar no ar */
  const onda=(x,z)=>(noise(x/36+9,z/36+4)-.5)*2.2+(noise(x/15+3,z/15+21)-.5)*1.5+(noise(x/8+40,z/8+7)-.5)*.55;
  const alt=(X,Z,h)=>{const x=X-OX,z=Z-OZ,b=borda(x,z);
    const p=praca(x,z);if(p<16)h=mix(YP,h,ss(0,16,p));
    const l=luta(x,z);if(l<14)h=mix(YL,h,ss(0,14,l))-.55*ss(1.9,1.2,Math.abs(l-2.6));
    /* a pista só perde o tombo de través: ao comprido segue o morro */const c=pista(x,z);if(c<8)h=mix(g0(X,OZ+PI_.z),h,ss(0,8,c));
    const r=rua(x,z);{const k=ss(-34,2,b)*ss(.2,3.8,folga(x,z))*mix(.36,1,ss(-3,9,p))*mix(.16,1,ss(-1,7,l))*mix(.30,1,ss(-1,6,c));if(k>0)h+=onda(x,z)*k;}
    /* rua batida: afundada pelo uso, mais aqui, menos ali, com a terra empurrada para as beiras */if(r<3.4)h+=(-(.10+.20*noise(x*.045+5,z*.045))*ss(.7,-1.6,r)+.13*ss(1.3,.7,Math.abs(r-1.7)))*ss(0,1.6,folga(x,z)+.3);
    /* fosso: 1,3 m de fundo, terra tirada jogada para fora; nas quatro entradas ele para */
    if(b>-9&&b<4){let k=1;for(const e of P.portas)k=Math.min(k,ss(5.5,8.5,hyp(x-e[1],z-e[2])));if(k>0){const e=-b;h+=k*(-1.3*ss(3.6,.9,Math.abs(e-.4))+.5*ss(3.0,.8,Math.abs(e-5.4)));}}
    return h;};
  groundH=(X,Z)=>{const h=g0(X,Z);return dentroCx(X,Z)?alt(X,Z,h):h;};
  if(V8.rebaixo){const r=V8.rebaixo;V8.rebaixo=(X,Z)=>dentroCx(X,Z)?alt(X,Z,g0(X,Z))-g0(X,Z)+r(X,Z):r(X,Z);}
  /* aqui a malha do chão é mais fina: passo de 1,7 m em vez de 2,4, só nas quadras da cidade */
  {const f=V8.finura;V8.finura=(X,Z)=>X>OX-300&&X<OX+300&&Z>OZ-230&&Z<OZ+230?64:f?f(X,Z):0;}
  T.alt=(x,z)=>groundH(OX+x,OZ+z);
  /* mata, bicho e pedra solta ficam do lado de fora */
  const meu=(X,Z,m)=>{if(!dentroCx(X,Z))return false;const x=X-OX,z=Z-OZ;return borda(x,z)>-m||rua(x,z)<Math.min(m,5)||campo(x,z);};
  {const l=I.livre,b=I.bosque,c=I.cidade,s=V8.semCapim,p=I.pele;I.livre=(x,z)=>!meu(x,z,9)&&l(x,z);I.bosque=(x,z)=>meu(x,z,12)?0:b(x,z);I.cidade=(x,z)=>meu(x,z,6)||!!(c&&c(x,z));
   V8.semCapim=(X,Z)=>{if(dentroCx(X,Z)){const x=X-OX,z=Z-OZ;if(rua(x,z)<.3||praca(x,z)<1||luta(x,z)<4||pista(x,z)<1||T.casaEm(x,z))return true;}return!!(s&&s(X,Z));};
   I.pele=(R,X,Z)=>{const r=p(R,X,Z)||R;if(!dentroCx(X,Z))return r;const x=X-OX,z=Z-OZ,n=(noise(X*.55,Z*.55)-.5)*1.6,b=borda(x,z);let k=ss(1,-.8,rua(x,z)+n);k=Math.max(k,ss(1.6,-.4,praca(x,z)+n),ss(1.4,-.3,luta(x,z)+n*.6),ss(1.2,-.3,pista(x,z)+n*.6));
     /* no miolo, chão pisado com moitas de capim seco entre as casas */if(b>0)k=Math.max(k,ss(0,8,b)*(.26+.50*ss(.36,.64,noise(X*.07+3,Z*.07))),.8*ss(1.6,.2,folga(x,z)));if(Math.abs(b+.4)<4)k=Math.max(k,.8*ss(4,2,Math.abs(b+.4)));
     if(k>0){r.t=Math.max(r.t,k*.97);r.g*=1-k;}return r;};}
  const _t=terrainAt;terrainAt=function(zn,X,Z){if(zn==='vila'&&dentroCx(X,Z)){const x=X-OX,z=Z-OZ;if(praca(x,z)<0||luta(x,z)<0||pista(x,z)<0)return{name:'areia batida',speed:1.03,stam:.95,noise:.9};if(rua(x,z)<.2)return{name:'terra batida',speed:1.05,stam:.94,noise:1};}return _t(zn,X,Z);};
}
