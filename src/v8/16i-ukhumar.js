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
  const RW=106,GATE={u:-RW,v:0},ZIG={u:58,v:0,r:17},TEMPLO={u:0,v:-64,r:13,w:22,d:20},JARDIM={u:0,v:63,r:13,w:24,d:20};
  const DESV=[[ZIG.u,ZIG.v,ZIG.r+4],[TEMPLO.u,TEMPLO.v,TEMPLO.r+3],[JARDIM.u,JARDIM.v,JARDIM.r+3]],desvia=(u,v)=>{for(const[a,b,m]of DESV){const dz=hyp(u-a,v-b);if(dz<m){u=a+(u-a)/dz*m;v=b+(v-b)/dz*m;}}return[u,v];};
  const VIAS=[];const via=(pts,lr,tipo)=>VIAS.push({p:pts,lr,tipo});
  {const a=[];for(let u=-RW-8;u<=-PRACA+2;u+=4)a.push([u,5*Math.sin((u+RW)/22)*ss(-RW,-RW+14,u)]);via(a,3.1,'proc');
   const b=[];for(let u=PRACA-2;u<=ZIG.u-ZIG.r+1;u+=3)b.push([u,3.2*Math.sin(u/9)]);via(b,3.1,'proc');
   for(const[r0,am,f,ph]of[[48,4,3,.4],[76,5,4,1.3]]){const c=[];for(let k=0;k<=90;k++){const a=k/90*Math.PI*2,r=r0+am*Math.sin(f*a+ph);c.push(desvia(Math.cos(a)*r,Math.sin(a)*r));}via(c,1.9,'anel');}
   for(const a0 of[.42,1.2,1.95,2.75,-.42,-1.2,-1.95,-2.75]){const c=[];for(let r=PRACA-1;r<=RW-3;r+=3){const a=a0+.16*Math.sin(r/13+a0*3)+.05*Math.sin(r/5);c.push(desvia(Math.cos(a)*r,Math.sin(a)*r));}via(c,1.8,'sobe');}}
  const PRACINHAS=[];{const an=VIAS.find(w=>w.tipo==='anel');for(const w of VIAS)if(w.tipo==='sobe'){let b=null,bd=1e9;for(const q of w.p)for(const z of an.p){const d=hyp(q[0]-z[0],q[1]-z[1]);if(d<bd){bd=d;b=[(q[0]+z[0])/2,(q[1]+z[1])/2];}}if(b&&bd<4)PRACINHAS.push({u:b[0],v:b[1],r:5.2});}}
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
    if(hyp(u-ZIG.u,v-ZIG.v)<ZIG.r+3+ext)return true;for(const P of PRACINHAS)if(hyp(u-P.u,v-P.v)<P.r+2+ext)return true;for(const T of[TEMPLO,JARDIM])if(Math.abs(u-T.u)<T.w/2+2.5+ext&&Math.abs(v-T.v)<T.d/2+2.5+ext)return true;if(u<-RW+14+ext&&Math.abs(v)<15+ext)return true;/* o portão */
    return false;};
  /* pegada: retângulo girado (centro, frente du/dv, meias medidas); duas casas guardam folga de 0,8 m */
  const sat=(A,B,g)=>{const ax=[[A.dv,-A.du],[A.du,A.dv],[B.dv,-B.du],[B.du,B.dv]],du=B.u-A.u,dv=B.v-A.v;for(const[x,y]of ax){const pr=(C)=>Math.abs((C.dv*x-C.du*y))*C.hx+Math.abs((C.du*x+C.dv*y))*C.hz;if(Math.abs(du*x+dv*y)>pr(A)+pr(B)+g)return false;}return true;};
  const TIPOS=[['egito',.12],['cupula',.14],['vento',.13],['mirante',.15],['iwan',.1],['cubo',1]],tipoDe=()=>{let x=R();for(const[t,p]of TIPOS){if(x<p)return t;x-=p;}return 'cubo';};
  {const cand=[];for(let iu=-RW;iu<=RW;iu+=6.2)for(let iv=-RW;iv<=RW;iv+=6.2)cand.push([iu+r_(-1.6,1.6),iv+r_(-1.6,1.6)]);
   for(let k=cand.length-1;k>0;k--){const j=(R()*(k+1))|0;[cand[k],cand[j]]=[cand[j],cand[k]];}
   for(const[u0,v0]of cand){const w=r_(5.4,8.2),d=r_(5.2,7.6),h=r_(3.8,6.4),ext=Math.max(w,d)*.5;if(fora(u0,v0,ext*.6))continue;
     const q=naVia(u0,v0),lr=q[3].lr,dl=q[0]-lr;if(dl<d/2+.9)continue;if(dl>d/2+9)continue;/* casa longe de viela fica sem porta: pula */
     let du=q[1]-u0,dv=q[2]-v0;const l=hyp(du,dv)||1;du/=l;dv/=l;
     /* encosta a frente a 0,9–2,5 m da beira da viela */
     const pull=dl-d/2-(q[3].tipo==='proc'?r_(2.6,3.8):r_(.9,2.5)),u=u0+du*Math.max(0,pull),v=v0+dv*Math.max(0,pull);if(fora(u,v,ext*.6))continue;
     const tipo=tipoDe(),ala=tipo!=='egito'&&R()<.28?{s:R()<.5?-1:1,w:r_(2.6,3.6),d:r_(3,d*.8),h:r_(2.6,3.4)}:null,esc=R()<.3;
     const hx=w/2+(ala?ala.w-.1:0)+(esc?1.2:0),hz=d/2,rr=Math.hypot(hx,hz);
     if(CASAS.some(c=>sat({u,v,du,dv,hx,hz},c,.8)))continue;
     /* a casa não pode morder outra viela */
     let morde=false;for(const[a,b]of[[-w/2,-d/2],[w/2,-d/2],[-w/2,d/2],[w/2,d/2],[0,d/2]]){const pu=u+dv*a+du*b,pv=v-du*a+dv*b,z=naVia(pu,pv);if(z[0]<z[3].lr+.5){morde=true;break;}}if(morde)continue;
     const a=Math.atan2(v,u);CASAS.push({id:'k'+CASAS.length,u,v,a,w,d,h:tipo==='egito'?Math.max(h,5):h,rr,hx,hz,du,dv,aberta:0,tipo,ala,jardim:tipo!=='mirante'&&R()<.22,andar:esc&&tipo!=='egito',via:q[3].tipo});}}
  /* duas abrem: a oficina da escultora e a casa dos presentes, perto da praça, de frente para viela */
  const perto=(a,usada)=>CASAS.filter(c=>c!==usada&&hyp(c.u,c.v)<70).sort((p,q)=>Math.abs(Math.atan2(Math.sin(p.a-a),Math.cos(p.a-a)))*hyp(p.u,p.v)-Math.abs(Math.atan2(Math.sin(q.a-a),Math.cos(q.a-a)))*hyp(q.u,q.v))[0];
  const quadra=c=>{const m=Math.max(c.w,c.d);c.w=c.d=m;c.hx=c.hz=m/2;c.ala=null;c.andar=false;c.tipo=c.tipo==='egito'?'egito':'cubo';for(let i=CASAS.length-1;i>=0;i--){const o=CASAS[i];if(o!==c&&!o.aberta&&sat(c,o,.8))CASAS.splice(i,1);}};/* as que abrem são quadradas: o miolo (88s) não gira */
  const OFICINA=perto(.35);OFICINA.id='oficina';OFICINA.aberta=1;OFICINA.papel='oficina';OFICINA.h=Math.max(OFICINA.h,5.6);quadra(OFICINA);
  const PRESENTES=perto(Math.PI-.35,OFICINA);PRESENTES.id='presentes';PRESENTES.aberta=1;PRESENTES.papel='presentes';PRESENTES.h=Math.max(PRESENTES.h,5);quadra(PRESENTES);
  /* ---- as quatro cabeças, olhando para fora, e a quinta, inacabada, no fundo ---- */
  const CABECAS=[1,3,5,7].map((k,i)=>{const a=k*Math.PI/4,r=RM-14;return{i,u:Math.cos(a)*r,v:Math.sin(a)*r,a,l:12,h:36};});
  const QUINTA={u:RM-10,v:0,a:0,l:16,h:30,boca:{u:RM-18.5,v:0}};
  /* ---- a estrada acaba na beira da mesa ---- */
  let fim=U_.N;for(let i=U_.N;i>0;i--){const[u,v]=local(U_.PX[i],U_.PZ[i]);if(hyp(u,v)>RM+2){fim=i;break;}}U_.fim=fim+1;
  for(let i=0;i<=U_.N;i++){const[u,v]=local(U_.PX[i],U_.PZ[i]),e=hyp(u,v)-RM;if(e<60)U_.PH[i]=mix(H0,U_.PH[i],ss(0,60,e));}
  V8.ukhumarVis=(x,z)=>{const dx=x-F.x,dz=z-F.z;return dx*dx+dz*dz<(RM+1)*(RM+1)?-.2:0;};
  V8.emUkhumar=(x,z)=>{const dx=x-F.x,dz=z-F.z;return dx*dx+dz*dz<150*150;};
  V8.ukhumarLivre=(x,z)=>{const dx=x-F.x,dz=z-F.z;return dx*dx+dz*dz>(RM+12)*(RM+12);};
  V8.ukhumarPlano=(x,z)=>{const dx=x-F.x,dz=z-F.z;return dx*dx+dz*dz<(RM+16)*(RM+16);};
  {const _nl=V8.nevoaLonge;V8.nevoaLonge=(x,z)=>(_nl?_nl(x,z):1)*(1-.88*ss(560,260,hyp(x-F.x,z-F.z)));/* o ar seco: as cabeças se veem de longe */}
  /* ---- o que segura o passo: caixas giradas (centro, frente, meias medidas) e círculos ---- */
  const OB=[],CI=[];
  /* caixa no referencial da casa: lx ao longo do anel, lz para a frente (o lago) */
  const ob=(cu,cv,du,dv,lx,lz,hx,hz)=>{const tx=dv,tv=-du,o={u:cu+tx*lx+du*lz,v:cv+tv*lx+dv*lz,du,dv,hx,hz};OB.push(o);return o;};
  /* as quatro casas de quem mora aqui abrem (88s). 88q achava cada uma pela lista das fechadas;
     como agora abrem, ganham o id que o morador procura (c1 a c4) */
  {const fe=CASAS.filter(c=>!c.aberta&&c.via!=='proc'),n=fe.length;[1,2,3,4].map(k=>fe[(k*7)%n]).forEach((c,k)=>{if(c.aberta)return;c.id='c'+(k+1);c.aberta=1;c.morada=1;c.h=Math.max(c.h,4.4);quadra(c);});}
  /* terraços de mirar: toda casa 'mirante' fechada tem escada de fora até o telhado, e lá em cima se anda */
  const SOBE=[];for(const c of CASAS){if(c.aberta)continue;if(c.tipo==='mirante'){c.sobe=1;c.andar=false;}
    if(c.sobe||c.andar)c.esc={s:c.ala?-c.ala.s:(R()<.5?-1:1)};}
  for(const c of CASAS)if(c.sobe)SOBE.push(c);
  /* o chão da mesa não é mesa: ondula pouco mais de um metro; plano na praça, no portão, no zigurate,
     no templo, no jardim, nas cabeças e em volta das casas que abrem (o miolo de 88s pisa plano) */
  const ZP=[[GATE.u+6,0,12,22],[ZIG.u,ZIG.v,ZIG.r+2,ZIG.r+12],[TEMPLO.u,TEMPLO.v,TEMPLO.r+2,TEMPLO.r+10],[JARDIM.u,JARDIM.v,JARDIM.r+2,JARDIM.r+10],[QUINTA.u,QUINTA.v,14,22]];
  for(const k of CABECAS)ZP.push([k.u,k.v,10,17]);for(const P of PRACINHAS)ZP.push([P.u,P.v,P.r+.5,P.r+7]);for(const c of CASAS)if(c.aberta)ZP.push([c.u,c.v,c.rr+1,c.rr+6]);
  const ond=(u,v)=>.5*Math.sin(u/19+.7)*Math.cos(v/23-.4)+.32*Math.sin((u+v*.6)/14.5+1.1)+.18*Math.sin(u/9.3-v/11.7)+.12*Math.sin(v/6.1+u*.07);
  const hU=(u,v)=>{const r=hyp(u,v);let f=ss(PRACA+1,PRACA+11,r)*ss(RM-1,RM-14,r);if(f<=0)return H0;for(const z of ZP){const a=u-z[0],b=v-z[1];if(a*a+b*b<z[3]*z[3]){f*=ss(z[2],z[3],Math.sqrt(a*a+b*b));if(f<=0)return H0;}}return H0+ond(u,v)*1.15*f;};
  /* cada casa assenta no chão da porta; o embasamento desce para o lado que cai */
  for(const c of CASAS)c.y=c.aberta?H0:hU(c.u+c.du*c.d/2,c.v+c.dv*c.d/2)-.04;
  /* o que se pisa em cima: telhado (h+.28) e a escada lateral, da frente (embaixo) ao fundo (em cima) */
  const lc=(c,u,v)=>{const pu=u-c.u,pv=v-c.v;return[pu*c.dv-pv*c.du,pu*c.du+pv*c.dv];};
  const tetoU=(u,v)=>{let m=null;for(const c of SOBE){const pu=u-c.u,pv=v-c.v;if(pu*pu+pv*pv>(c.w+c.d)*(c.w+c.d)*.36)continue;const[lx,lz]=lc(c,u,v),hw=c.w/2,hd=c.d/2,top=c.y+c.h+.28;
      if(Math.abs(lx)<hw&&Math.abs(lz)<hd)m=Math.max(m??-1e9,top);
      else{const sx=lx*c.esc.s;if(sx>hw+.1&&sx<hw+1.15&&Math.abs(lz)<hd){const n=Math.ceil((c.h+.28)/.25),t=Math.min(1,Math.max(0,(hd-.3-lz)/(c.d-.6)+.5/n));m=Math.max(m??-1e9,c.y+(c.h+.28)*t);}}}return m;};
  for(const c of CASAS){const hx=c.w/2,hz=c.d/2;
    if(!c.aberta){const o=ob(c.u,c.v,c.du,c.dv,0,0,hx,hz);o.casa=c;if(c.ala){const a=c.ala;ob(c.u,c.v,c.du,c.dv,a.s*(hx+a.w/2-.1),-hz+a.d/2,a.w/2,a.d/2).casa=c;}
      if(c.andar&&!c.sobe)ob(c.u,c.v,c.du,c.dv,c.esc.s*(hx+.55),0,.5,hz);}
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
    const y=pos.y;let alto=null;
    if(SOBE.length&&y!==undefined)for(const c of SOBE){const[lx,lz]=lc(c,u,v),hw=c.w/2,hd=c.d/2;if(Math.abs(lx)>hw+2.4||Math.abs(lz)>hd+1.5)continue;if(y<c.y+c.h-.25)continue;alto=c;
      /* três retângulos onde se pode estar: o telhado, a boca da escada (canto do fundo) e a escada */
      const s=c.esc.s,Rs=[[-hw+.35,hw-.35,-hd+.35,hd-.35],[s>0?hw-.5:-hw-.2,s>0?hw+.2:-hw+.5,-hd+.25,-hd+1.3],[s>0?hw+.15:-hw-1.1,s>0?hw+1.1:-hw-.15,-hd+.2,hd+.6]];
      let bx=lx,bz=lz,bd=1e9;for(const[x0,x1,z0,z1]of Rs){const qx=Math.min(x1,Math.max(x0,lx)),qz=Math.min(z1,Math.max(z0,lz)),d=hyp(qx-lx,qz-lz);if(d<bd){bd=d;bx=qx;bz=qz;}}
      if(bd>1e-4){u=c.u+c.dv*bx+c.du*bz;v=c.v-c.du*bx+c.dv*bz;mex=true;}break;}
    for(const b of OB){if(alto&&b.casa===alto)continue;const pu=u-b.u,pv=v-b.v;if(pu*pu+pv*pv>(Math.max(b.hx,b.hz)+r+1)**2)continue;const tx=b.dv,tv=-b.du,lx=pu*tx+pv*tv,lz=pu*b.du+pv*b.dv,ox=b.hx+r-Math.abs(lx),oz=b.hz+r-Math.abs(lz);
      if(ox<=0||oz<=0)continue;let nx=lx,nz=lz;if(ox<oz)nx=Math.sign(lx||1)*(b.hx+r);else nz=Math.sign(lz||1)*(b.hz+r);u=b.u+tx*nx+b.du*nz;v=b.v+tv*nx+b.dv*nz;mex=true;}
    for(const o of CI){const du=u-o[0],dv=v-o[1],d=hyp(du,dv),m=o[2]+r;if(d<m&&d>1e-3){u=o[0]+du/d*m;v=o[1]+dv/d*m;mex=true;}}
    if(mex){const[x,z]=mundo(u,v);pos.x=x;pos.z=z;}};
  /* fogos que se veem de longe: braseiros nas bocas das cabeças e na beira do lago */
  {const p=(u,v,dy,h,l,a)=>{const[x,z]=mundo(u,v);V8.fogosLonge.push([x,H0+dy,z,h,l,a]);};
   for(const k of CABECAS)p(k.u+Math.cos(k.a)*(k.l*.62+.8),k.v+Math.sin(k.a)*(k.l*.62+.8),1.6,.5,16,14);
   for(let k=0;k<4;k++){const a=k*Math.PI/2+Math.PI/4;p(Math.cos(a)*(LAGO.r+3),Math.sin(a)*(LAGO.r+3),1.2,.35,12,10);}}
  /* dunas em volta da mesa: cristas tortas que o vento empurra de oeste, mais altas longe do muro; somem no limite (e 150) */
  const DUNA=(x,z)=>{const a=x*.021+Math.sin(z*.013)*2.2,b=z*.017+Math.sin(x*.011+1.3)*1.6,c=(x+z)*.009;
    const cr=q=>{const f=q-Math.floor(q);return f<.72?f/.72:(1-f)/.28;};/* barlavento suave, sotavento íngreme */
    return 1.5*3.2*cr(a*.55+Math.sin(b)*.6)*(.6+.4*Math.sin(c))+1.5*1.4*cr(b*.9+Math.sin(a*.7))*(.5+.5*Math.cos(c*1.7))+.35*Math.sin(x*.11+z*.07);};
  const dunaK=e=>ss(4,26,e)*ss(170,120,e);
  V8.ukhDuna=(x,z)=>{const dx=x-F.x,dz=z-F.z,r2=dx*dx+dz*dz;if(r2>(RM+175)*(RM+175)||r2<RM*RM)return 0;const[u,v]=local(x,z);return dunaK(hyp(u,v)-RM);};
  V8.cidadeU=(x,z,h)=>{const dx=x-F.x,dz=z-F.z;if(dx*dx+dz*dz>(RM+175)*(RM+175))return h;const[u,v]=local(x,z),e=hyp(u,v)-RM;return e<=0?hU(u,v):mix(H0,h,ss(0,60,e))+DUNA(x,z)*dunaK(e);};
  {const _ph=pisoH;pisoH=function(x,z){const h=_ph(x,z),dx=x-F.x,dz=z-F.z;if(dx*dx+dz*dz>RM*RM)return h;const[u,v]=local(x,z),t=tetoU(u,v);return t===null?h:Math.max(h,t);};}
  V8.ukhumar={ob,PRACINHAS,hU,tetoU,SOBE,TEMPLO,JARDIM,desvia,F,H0,UX,UZ,VX,VZ,mundo,local,ang,RM,LAGO,PRACA,RUAS,LR,CASAS,OFICINA,PRESENTES,CABECAS,QUINTA,OB,CI,VIAS,naVia,RW,GATE,ZIG,MURO,R_:R};
}
