/* ---------- V8.27a — UKHUMAR: A PLANTA ----------
   O povo que chegou antes da névoa, seguindo as pedras. A cidade fica numa mesa baixa de
   pedra vermelha. No meio, o lago dos retratos, onde quem tem rosto talhado não pode se
   olhar. Em volta, dois anéis de casas, e cada casa é um rosto de alguém que foi, de frente
   para o lago. Nas quatro quinas da mesa, quatro cabeças maiores que torres olham para fora.
   No fundo, a quinta, inacabada. Não há sino: há vento na boca das pedras.
   u segue a estrada (de quem chega para dentro), v vai à esquerda. A obra está em 88p. */
{
  const {ss,mix}=V8,U_=V8.sudeste,hyp=Math.hypot,F=U_.F,UX=U_.UX,UZ=U_.UZ,VX=-UZ,VZ=UX,R=V8.rnd(6113),r_=(a,b)=>a+(b-a)*R();
  const mundo=(u,v)=>[F.x+UX*u+VX*v,F.z+UZ*u+VZ*v],local=(x,z)=>{const dx=x-F.x,dz=z-F.z;return[dx*UX+dz*UZ,dx*VX+dz*VZ];};
  const ang=(du,dv)=>Math.atan2(UX*du+VX*dv,UZ*du+VZ*dv);
  const H0=Math.round(U_.PH[U_.N]*10)/10;
  const RM=112,LAGO={r:9},PRACA=34;
  /* ---- vielas: a via processional do portão ao lago e ao zigurate, dois anéis tortos e vielas que sobem ---- */
  const RW=106,GATE={u:-RW,v:0},ZIG={u:58,v:0,r:17};
  const VIAS=[];const via=(pts,lr,tipo)=>VIAS.push({p:pts,lr,tipo});
  {const a=[];for(let u=-RW-8;u<=-PRACA+2;u+=4)a.push([u,5*Math.sin((u+RW)/22)*ss(-RW,-RW+14,u)]);via(a,3.1,'proc');
   const b=[];for(let u=PRACA-2;u<=ZIG.u-ZIG.r+1;u+=3)b.push([u,3.2*Math.sin(u/9)]);via(b,3.1,'proc');
   for(const[r0,am,f,ph]of[[48,4,3,.4],[76,5,4,1.3]]){const c=[];for(let k=0;k<=90;k++){const a=k/90*Math.PI*2,r=r0+am*Math.sin(f*a+ph);let u=Math.cos(a)*r,v=Math.sin(a)*r;const dz=hyp(u-ZIG.u,v-ZIG.v),m=ZIG.r+4;if(dz<m){u=ZIG.u+(u-ZIG.u)/dz*m;v=ZIG.v+(v-ZIG.v)/dz*m;}c.push([u,v]);}via(c,1.9,'anel');}
   for(const a0 of[.42,1.2,1.95,2.75,-.42,-1.2,-1.95,-2.75]){const c=[];for(let r=PRACA-1;r<=RW-3;r+=3){const a=a0+.16*Math.sin(r/13+a0*3)+.05*Math.sin(r/5);let u=Math.cos(a)*r,v=Math.sin(a)*r;const dz=hyp(u-ZIG.u,v-ZIG.v),m=ZIG.r+4;if(dz<m){u=ZIG.u+(u-ZIG.u)/dz*m;v=ZIG.v+(v-ZIG.v)/dz*m;}c.push([u,v]);}via(c,1.8,'sobe');}}
  /* distância à viela mais perto, com o ponto e o tipo */
  const segD=(u,v,a,b)=>{const ex=b[0]-a[0],ey=b[1]-a[1],l2=ex*ex+ey*ey||1e-9;let t=((u-a[0])*ex+(v-a[1])*ey)/l2;t=t<0?0:t>1?1:t;const px=a[0]+ex*t,py=a[1]+ey*t;return[hyp(u-px,v-py),px,py];};
  const naVia=(u,v)=>{let m=[1e9,0,0,null];for(const w of VIAS){for(let i=0;i+1<w.p.length;i++){const q=segD(u,v,w.p[i],w.p[i+1]);if(q[0]-w.lr<m[0]-(m[3]?m[3].lr:0))m=[q[0],q[1],q[2],w];}}return m;};
  const naRua=(a,rr,m=0)=>{const q=naVia(Math.cos(a)*rr,Math.sin(a)*rr);return q[0]<q[3].lr+m;};
  const RUAS=[Math.PI,0],LR=3.1;
  /* ---- as casas de barro: cada uma de frente para a viela mais perto, em quarteirões apertados ---- */
  const CASAS=[];
  const fora=(u,v,ext)=>{const r=hyp(u,v);if(r<PRACA+3+ext||r>RW-5-ext)return true;
    for(const k of[1,3,5,7]){const a=k*Math.PI/4;if(hyp(u-Math.cos(a)*(RM-14),v-Math.sin(a)*(RM-14))<12+ext)return true;}
    if(u>RM-24-ext&&Math.abs(v)<12+ext)return true;/* a quinta cabeça */
    if(hyp(u-ZIG.u,v-ZIG.v)<ZIG.r+3+ext)return true;if(u<-RW+14+ext&&Math.abs(v)<15+ext)return true;/* o portão */
    return false;};
  {const cand=[];for(let iu=-RW;iu<=RW;iu+=6.2)for(let iv=-RW;iv<=RW;iv+=6.2)cand.push([iu+r_(-1.6,1.6),iv+r_(-1.6,1.6)]);
   for(let k=cand.length-1;k>0;k--){const j=(R()*(k+1))|0;[cand[k],cand[j]]=[cand[j],cand[k]];}
   for(const[u0,v0]of cand){const w=r_(5.4,8.2),d=r_(5.2,7.6),h=r_(3.8,6.4),ext=Math.max(w,d)*.5;if(fora(u0,v0,ext*.6))continue;
     const q=naVia(u0,v0),lr=q[3].lr,dl=q[0]-lr;if(dl<d/2+.9)continue;if(dl>d/2+9)continue;/* casa longe de viela fica sem porta: pula */
     let du=q[1]-u0,dv=q[2]-v0;const l=hyp(du,dv)||1;du/=l;dv/=l;
     /* encosta a frente a 0,9–2,5 m da beira da viela */
     const pull=dl-d/2-r_(.9,2.5),u=u0+du*Math.max(0,pull),v=v0+dv*Math.max(0,pull);if(fora(u,v,ext*.6))continue;
     const rr=Math.hypot(w,d)*.5;if(CASAS.some(c=>hyp(c.u-u,c.v-v)<(rr+c.rr)*.78+.4))continue;
     /* a casa não pode morder outra viela */
     let morde=false;for(const[a,b]of[[-w/2,-d/2],[w/2,-d/2],[-w/2,d/2],[w/2,d/2],[0,d/2]]){const pu=u+dv*a+du*b,pv=v-du*a+dv*b,z=naVia(pu,pv);if(z[0]<z[3].lr+.5){morde=true;break;}}if(morde)continue;
     const a=Math.atan2(v,u);CASAS.push({id:'k'+CASAS.length,u,v,a,w,d,h,rr,du,dv,aberta:0,jardim:R()<.22,andar:R()<.3,via:q[3].tipo});}}
  /* duas abrem: a oficina da escultora e a casa dos presentes, perto da praça, de frente para viela */
  const perto=(a,usada)=>CASAS.filter(c=>c!==usada&&hyp(c.u,c.v)<70).sort((p,q)=>Math.abs(Math.atan2(Math.sin(p.a-a),Math.cos(p.a-a)))*hyp(p.u,p.v)-Math.abs(Math.atan2(Math.sin(q.a-a),Math.cos(q.a-a)))*hyp(q.u,q.v))[0];
  const quadra=c=>{const m=Math.max(c.w,c.d);c.w=c.d=m;};/* as que abrem são quadradas: o miolo (88s) não gira */
  const OFICINA=perto(.35);OFICINA.id='oficina';OFICINA.aberta=1;OFICINA.tipo='oficina';OFICINA.h=Math.max(OFICINA.h,5.6);quadra(OFICINA);
  const PRESENTES=perto(Math.PI-.35,OFICINA);PRESENTES.id='presentes';PRESENTES.aberta=1;PRESENTES.tipo='presentes';PRESENTES.h=Math.max(PRESENTES.h,5);quadra(PRESENTES);
  /* ---- as quatro cabeças, olhando para fora, e a quinta, inacabada, no fundo ---- */
  const CABECAS=[1,3,5,7].map((k,i)=>{const a=k*Math.PI/4,r=RM-14;return{i,u:Math.cos(a)*r,v:Math.sin(a)*r,a,l:12,h:36};});
  const QUINTA={u:RM-10,v:0,a:0,l:16,h:30,boca:{u:RM-18.5,v:0}};
  /* ---- a estrada acaba na beira da mesa ---- */
  let fim=U_.N;for(let i=U_.N;i>0;i--){const[u,v]=local(U_.PX[i],U_.PZ[i]);if(hyp(u,v)>RM+2){fim=i;break;}}U_.fim=fim+1;
  for(let i=0;i<=U_.N;i++){const[u,v]=local(U_.PX[i],U_.PZ[i]),e=hyp(u,v)-RM;if(e<60)U_.PH[i]=mix(H0,U_.PH[i],ss(0,60,e));}
  V8.cidadeU=(x,z,h)=>{const dx=x-F.x,dz=z-F.z;if(dx*dx+dz*dz>200*200)return h;const[u,v]=local(x,z),e=hyp(u,v)-RM;return e<=0?H0:mix(H0,h,ss(0,60,e));};
  V8.ukhumarVis=(x,z)=>{const dx=x-F.x,dz=z-F.z;return dx*dx+dz*dz<(RM+1)*(RM+1)?-.2:0;};
  V8.emUkhumar=(x,z)=>{const dx=x-F.x,dz=z-F.z;return dx*dx+dz*dz<150*150;};
  V8.ukhumarLivre=(x,z)=>{const dx=x-F.x,dz=z-F.z;return dx*dx+dz*dz>(RM+12)*(RM+12);};
  V8.ukhumarPlano=(x,z)=>{const dx=x-F.x,dz=z-F.z;return dx*dx+dz*dz<(RM+16)*(RM+16);};
  {const _nl=V8.nevoaLonge;V8.nevoaLonge=(x,z)=>(_nl?_nl(x,z):1)*(1-.88*ss(560,260,hyp(x-F.x,z-F.z)));/* o ar seco: as cabeças se veem de longe */}
  /* ---- o que segura o passo: caixas giradas (centro, frente, meias medidas) e círculos ---- */
  const OB=[],CI=[];
  /* caixa no referencial da casa: lx ao longo do anel, lz para a frente (o lago) */
  const ob=(cu,cv,du,dv,lx,lz,hx,hz)=>{const tx=dv,tv=-du;OB.push({u:cu+tx*lx+du*lz,v:cv+tv*lx+dv*lz,du,dv,hx,hz});};
  /* as quatro casas de quem mora aqui abrem (88s). 88q achava cada uma pela lista das fechadas;
     como agora abrem, ganham o id que o morador procura (c1 a c4) */
  {const fe=CASAS.filter(c=>!c.aberta&&c.via!=='proc'),n=fe.length;[1,2,3,4].map(k=>fe[(k*7)%n]).forEach((c,k)=>{if(c.aberta)return;c.id='c'+(k+1);c.aberta=1;c.morada=1;c.h=Math.max(c.h,4.4);quadra(c);});}
  for(const c of CASAS){const hx=c.w/2,hz=c.d/2;
    if(!c.aberta)ob(c.u,c.v,c.du,c.dv,0,0,hx,hz);
    else{const e=.3,pg=.8;ob(c.u,c.v,c.du,c.dv,0,-hz+e/2,hx,e/2);ob(c.u,c.v,c.du,c.dv,-hx+e/2,0,e/2,hz);ob(c.u,c.v,c.du,c.dv,hx-e/2,0,e/2,hz);
      ob(c.u,c.v,c.du,c.dv,-(hx+pg)/2,hz-e/2,(hx-pg)/2,e/2);ob(c.u,c.v,c.du,c.dv,(hx+pg)/2,hz-e/2,(hx-pg)/2,e/2);c.ih=[hx-e,hz-e];}}
  for(const k of CABECAS)CI.push([k.u,k.v,k.l*.62]);
  ob(QUINTA.u,QUINTA.v,-1,0,0,0,QUINTA.l/2,QUINTA.l/2);
  CI.push([0,0,LAGO.r+.4]);CI.push([ZIG.u,ZIG.v,ZIG.r-1.5]);
  /* muralha: segmentos de 7 m no raio RW, com o vão do portão */
  const MURO=[];{const n=96;for(let k=0;k<n;k++){const a=(k+.5)/n*Math.PI*2;if(Math.abs(Math.atan2(Math.sin(a-Math.PI),Math.cos(a-Math.PI)))<.075)continue;const u=Math.cos(a)*RW,v=Math.sin(a)*RW;MURO.push({u,v,a});ob(u,v,Math.cos(a),Math.sin(a),0,0,RW*Math.PI/n+.15,1.2);}}
  /* o portão: duas torres, o arco de 4,4 m no meio */
  for(const s_ of[-1,1])ob(GATE.u,GATE.v+s_*7.4,1,0,0,0,4.8,5.2);

  V8.ukhumarBate=(pos,r)=>{const dx=pos.x-F.x,dz=pos.z-F.z;if(dx*dx+dz*dz>(RM+20)*(RM+20))return;let[u,v]=local(pos.x,pos.z),mex=false;
    for(const b of OB){const pu=u-b.u,pv=v-b.v;if(pu*pu+pv*pv>(Math.max(b.hx,b.hz)+r+1)**2)continue;const tx=b.dv,tv=-b.du,lx=pu*tx+pv*tv,lz=pu*b.du+pv*b.dv,ox=b.hx+r-Math.abs(lx),oz=b.hz+r-Math.abs(lz);
      if(ox<=0||oz<=0)continue;let nx=lx,nz=lz;if(ox<oz)nx=Math.sign(lx||1)*(b.hx+r);else nz=Math.sign(lz||1)*(b.hz+r);u=b.u+tx*nx+b.du*nz;v=b.v+tv*nx+b.dv*nz;mex=true;}
    for(const o of CI){const du=u-o[0],dv=v-o[1],d=hyp(du,dv),m=o[2]+r;if(d<m&&d>1e-3){u=o[0]+du/d*m;v=o[1]+dv/d*m;mex=true;}}
    if(mex){const[x,z]=mundo(u,v);pos.x=x;pos.z=z;}};
  /* fogos que se veem de longe: braseiros nas bocas das cabeças e na beira do lago */
  {const p=(u,v,dy,h,l,a)=>{const[x,z]=mundo(u,v);V8.fogosLonge.push([x,H0+dy,z,h,l,a]);};
   for(const k of CABECAS)p(k.u+Math.cos(k.a)*(k.l*.62+.8),k.v+Math.sin(k.a)*(k.l*.62+.8),1.6,.5,16,14);
   for(let k=0;k<4;k++){const a=k*Math.PI/2+Math.PI/4;p(Math.cos(a)*(LAGO.r+3),Math.sin(a)*(LAGO.r+3),1.2,.35,12,10);}}
  V8.ukhumar={F,H0,UX,UZ,VX,VZ,mundo,local,ang,RM,LAGO,PRACA,RUAS,LR,CASAS,OFICINA,PRESENTES,CABECAS,QUINTA,OB,CI,VIAS,naVia,RW,GATE,ZIG,MURO,R_:R};
}
