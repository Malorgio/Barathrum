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
  /* ruas: quatro, em cruz; a da Chegada vem de −u */
  const RUAS=[Math.PI,Math.PI/2,-Math.PI/2,0],LR=4.2;
  const naRua=(a,rr,m=0)=>RUAS.some(q=>{let d=Math.abs(Math.atan2(Math.sin(a-q),Math.cos(a-q)));return d*rr<LR+m;});
  /* ---- casas-rosto: centro (u,v), frente para o lago, w ao longo do anel, d para fora ---- */
  const CASAS=[];
  const anel=(r0,w0,d,h0,pre)=>{const n=Math.floor(2*Math.PI*r0/(w0+1.6));for(let k=0;k<n;k++){const a=(k+.5)/n*2*Math.PI;if(naRua(a,r0,w0/2+.6))continue;
      const w=w0*r_(.85,1),h=h0*r_(.85,1.15),u=Math.cos(a)*(r0+d/2),v=Math.sin(a)*(r0+d/2);CASAS.push({id:pre+k,u,v,a,w,d,h,du:-Math.cos(a),dv:-Math.sin(a),aberta:0});}};
  anel(PRACA+8,9,9,7,'r1_');anel(PRACA+30,9.5,10,6.5,'r2_');
  /* duas abrem: a oficina da escultora, de frente para a Chegada, e a casa dos presentes */
  const perto=a=>CASAS.filter(c=>c.id.startsWith('r1_')).sort((p,q)=>Math.abs(Math.atan2(Math.sin(p.a-a),Math.cos(p.a-a)))-Math.abs(Math.atan2(Math.sin(q.a-a),Math.cos(q.a-a))))[0];
  const OFICINA=perto(.35);OFICINA.id='oficina';OFICINA.aberta=1;OFICINA.tipo='oficina';OFICINA.h=8;
  const PRESENTES=perto(Math.PI-.35);PRESENTES.id='presentes';PRESENTES.aberta=1;PRESENTES.tipo='presentes';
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
  {const fe=CASAS.filter(c=>!c.aberta),n=fe.length;[1,2,3,4].map(k=>fe[(k*7)%n]).forEach((c,k)=>{if(c.aberta)return;c.id='c'+(k+1);c.aberta=1;c.morada=1;});}
  for(const c of CASAS){const hx=c.w/2,hz=c.d/2;
    if(!c.aberta)ob(c.u,c.v,c.du,c.dv,0,0,hx,hz);
    else{const e=.3,pg=.8;ob(c.u,c.v,c.du,c.dv,0,-hz+e/2,hx,e/2);ob(c.u,c.v,c.du,c.dv,-hx+e/2,0,e/2,hz);ob(c.u,c.v,c.du,c.dv,hx-e/2,0,e/2,hz);
      ob(c.u,c.v,c.du,c.dv,-(hx+pg)/2,hz-e/2,(hx-pg)/2,e/2);ob(c.u,c.v,c.du,c.dv,(hx+pg)/2,hz-e/2,(hx-pg)/2,e/2);c.ih=[hx-e,hz-e];}}
  for(const k of CABECAS)CI.push([k.u,k.v,k.l*.62]);
  ob(QUINTA.u,QUINTA.v,-1,0,0,0,QUINTA.l/2,QUINTA.l/2);
  CI.push([0,0,LAGO.r+.4]);
  V8.ukhumarBate=(pos,r)=>{const dx=pos.x-F.x,dz=pos.z-F.z;if(dx*dx+dz*dz>(RM+20)*(RM+20))return;let[u,v]=local(pos.x,pos.z),mex=false;
    for(const b of OB){const pu=u-b.u,pv=v-b.v;if(pu*pu+pv*pv>(Math.max(b.hx,b.hz)+r+1)**2)continue;const tx=b.dv,tv=-b.du,lx=pu*tx+pv*tv,lz=pu*b.du+pv*b.dv,ox=b.hx+r-Math.abs(lx),oz=b.hz+r-Math.abs(lz);
      if(ox<=0||oz<=0)continue;let nx=lx,nz=lz;if(ox<oz)nx=Math.sign(lx||1)*(b.hx+r);else nz=Math.sign(lz||1)*(b.hz+r);u=b.u+tx*nx+b.du*nz;v=b.v+tv*nx+b.dv*nz;mex=true;}
    for(const o of CI){const du=u-o[0],dv=v-o[1],d=hyp(du,dv),m=o[2]+r;if(d<m&&d>1e-3){u=o[0]+du/d*m;v=o[1]+dv/d*m;mex=true;}}
    if(mex){const[x,z]=mundo(u,v);pos.x=x;pos.z=z;}};
  /* fogos que se veem de longe: braseiros nas bocas das cabeças e na beira do lago */
  {const p=(u,v,dy,h,l,a)=>{const[x,z]=mundo(u,v);V8.fogosLonge.push([x,H0+dy,z,h,l,a]);};
   for(const k of CABECAS)p(k.u+Math.cos(k.a)*(k.l*.62+.8),k.v+Math.sin(k.a)*(k.l*.62+.8),1.6,.5,16,14);
   for(let k=0;k<4;k++){const a=k*Math.PI/2+Math.PI/4;p(Math.cos(a)*(LAGO.r+3),Math.sin(a)*(LAGO.r+3),1.2,.35,12,10);}}
  V8.ukhumar={F,H0,UX,UZ,VX,VZ,mundo,local,ang,RM,LAGO,PRACA,RUAS,LR,CASAS,OFICINA,PRESENTES,CABECAS,QUINTA,OB,CI};
}
