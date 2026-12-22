/* ---------- V8.26a — DERRADEIRA: A PLANTA ----------
   A última parada dos que tentaram sair juntos. Um morro baixo e pelado na beira da
   névoa, sem muralha: a cidade abre a porta a todo devolvido. A igreja é maior que a
   cidade e fica no alto, de frente para a estrada. As casas são cascas de pedra sem teto,
   e dentro de cada casca alguém ergueu uma casa de madeira. Ao sul, o cemitério é maior
   que a praça e continua crescendo. u segue a estrada (de quem chega para dentro), v vai
   à esquerda. Aqui moram as contas; a obra está em 88m. */
{
  const {ss,mix}=V8,W=V8.oeste,hyp=Math.hypot,F=W.F,UX=W.UX,UZ=W.UZ,VX=-UZ,VZ=UX,R=V8.rnd(7331),r_=(a,b)=>a+(b-a)*R();
  const mundo=(u,v)=>[F.x+UX*u+VX*v,F.z+UZ*u+VZ*v],local=(x,z)=>{const dx=x-F.x,dz=z-F.z;return[dx*UX+dz*UZ,dx*VX+dz*VZ];};
  const ang=(du,dv)=>Math.atan2(UX*du+VX*dv,UZ*du+VZ*dv);
  const H0=Math.round(W.PH[W.N]*10)/10;
  /* o morro: plano até 95 m do adro, amacia em 70 */
  const RM=95,ADRO={u:-2,v:4,r:14};
  /* ---- a igreja: nave comprida, a porta para quem chega, a torre do sino rachado na frente ---- */
  const IG={u:44,v:4,hu:28,hv:12,h:21,e:1.2,porta:2.4};/* nave: u de 16 a 72 */
  const TORRE={u:IG.u-IG.hu-4.5,v:IG.v-IG.hv+4,l:8,h:44};/* na quina da frente; a porta fica livre ao lado */
  /* ---- cascas: a de pedra (sem teto) e a de madeira dentro; frente (du,dv) ---- */
  const CASAS=[];
  const casa=o=>{const c={aberta:0,...o};const fu=c.du!==0;c.hu=fu?c.d/2:c.w/2;c.hv=fu?c.w/2:c.d/2;c.m=1.4;/* quintal entre a pedra e a madeira */CASAS.push(c);return c;};
  /* a rua da Chegada, do pé do morro ao adro, com cascas dos dois lados */
  for(const s of[-1,1]){let u=-88;while(u<-20){const w=r_(9,12);if(u+w>-19)break;const d=r_(9,12);casa({id:'rc'+s+'_'+CASAS.length,u:u+w/2,v:s*(6.5+d/2),w:w-.4,d,h:r_(4.5,7.5),du:0,dv:-s});u+=w+r_(1.5,4);}}
  /* do lado norte do adro, a segunda fila, solta, de frente para o morro */
  for(let k=0;k<5;k++){const w=r_(9,11),d=r_(9,11);casa({id:'rn_'+k,u:-6+k*15,v:32+r_(0,5),w,d,h:r_(4,7),du:0,dv:-1});}
  /* a Casa de Receber: onde se acolhe quem volta; abre */
  const RECEBE=casa({id:'receber',tipo:'receber',aberta:1,u:-12,v:-22,w:14,d:11,h:7,du:0,dv:1});
  /* a casa do sineiro, encostada na torre; abre */
  const SINEIRO=casa({id:'sineiro',tipo:'sineiro',aberta:1,u:8,v:22,w:9,d:8,h:5.5,du:0,dv:-1});
  /* ---- o cemitério: ao sul, maior que tudo; mureta de pedra seca, um portão para o adro ---- */
  const CEM={u0:-70,u1:78,v0:-108,v1:-34,porta:{u:4,l:3.2}};
  /* ---- a estrada acaba no pé do morro; o chão sobe até o adro ---- */
  let fim=W.N;for(let i=W.N;i>0;i--){const[u]=local(W.PX[i],W.PZ[i]);if(u<-92){fim=i;break;}}W.fim=fim+1;
  for(let i=0;i<=W.N;i++){const[u,v]=local(W.PX[i],W.PZ[i]),e=hyp(u,v)-RM;if(e<70)W.PH[i]=mix(H0,W.PH[i],ss(0,70,e));}
  V8.cidadeW=(x,z,h)=>{const dx=x-F.x,dz=z-F.z;if(dx*dx+dz*dz>200*200)return h;const[u,v]=local(x,z),e=Math.max(hyp(u,v*.8)-RM,v<CEM.v0?CEM.v0-v-6:-1e9,0);
    /* o cemitério é um degrau abaixo, de frente para a névoa */
    const c=u>CEM.u0-6&&u<CEM.u1+6&&v<CEM.v1+4?-1.2*ss(CEM.v1+4,CEM.v1-4,v):0;return mix(H0+c,h,ss(0,70,e));};
  V8.derradeiraVis=(x,z)=>{const dx=x-F.x,dz=z-F.z;if(dx*dx+dz*dz>RM*RM)return 0;return-.12;};
  const ruas=(u,v)=>Math.abs(v)<6&&u<-10||hyp(u-ADRO.u,v-ADRO.v)<ADRO.r;
  V8.emDerradeira=(x,z)=>{const dx=x-F.x,dz=z-F.z;return dx*dx+dz*dz<150*150;};
  V8.derradeiraLivre=(x,z)=>{const dx=x-F.x,dz=z-F.z;if(dx*dx+dz*dz>160*160)return true;const[u,v]=local(x,z);
    if(ruas(u,v))return false;if(u>IG.u-IG.hu-10&&u<IG.u+IG.hu+3&&Math.abs(v-IG.v)<IG.hv+3)return false;if(u>CEM.u0-3&&u<CEM.u1+3&&v>CEM.v0-3&&v<CEM.v1+3)return false;
    return!CASAS.some(c=>Math.abs(u-c.u)<c.hu+3&&Math.abs(v-c.v)<c.hv+3);};
  V8.derradeiraPlano=(x,z)=>{const dx=x-F.x,dz=z-F.z;return dx*dx+dz*dz<(RM+20)*(RM+20);};
  {const _nl=V8.nevoaLonge;V8.nevoaLonge=(x,z)=>(_nl?_nl(x,z):1)*(1-.7*ss(520,240,hyp(x-F.x,z-F.z)));}
  /* ---- o que segura o passo ---- */
  const CX=[],CI=[];const cx_=(u0,u1,v0,v1)=>CX.push([u0,u1,v0,v1]);
  /* parede oca com vão na frente: [u0,u1,v0,v1], espessura a, porta de meia-largura pg */
  const oca=(u0,u1,v0,v1,a,fr,pg,uc,vc)=>{const L=[[u0,u0+a,v0,v1,'-u'],[u1-a,u1,v0,v1,'+u'],[u0,u1,v0,v0+a,'-v'],[u0,u1,v1-a,v1,'+v']];
    for(const q of L){if(q[4]!==fr){cx_(...q.slice(0,4));continue;}if(fr[1]==='u'){cx_(q[0],q[1],q[2],vc-pg);cx_(q[0],q[1],vc+pg,q[3]);}else{cx_(q[0],uc-pg,q[2],q[3]);cx_(uc+pg,q[1],q[2],q[3]);}}};
  /* as casas de quem mora aqui abrem (móveis e morador em 88s) */
  for(const id of['rc-1','rc1','rn']){const c=CASAS.find(q=>q.id.startsWith(id));if(c&&!c.aberta){c.aberta=1;c.morada=1;}}
  const frente=c=>c.du<0?'-u':c.du>0?'+u':c.dv<0?'-v':'+v';
  for(const c of CASAS){const fr=frente(c);oca(c.u-c.hu,c.u+c.hu,c.v-c.hv,c.v+c.hv,.6,fr,1.1,c.u,c.v);
    /* a casa de madeira dentro: fechada, ou oca se abre */
    const iu=c.hu-c.m,iv=c.hv-c.m;c.ih=[iu,iv];if(c.aberta)oca(c.u-iu,c.u+iu,c.v-iv,c.v+iv,.2,fr,.7,c.u,c.v);else cx_(c.u-iu,c.u+iu,c.v-iv,c.v+iv);}
  /* a igreja: oca, com a porta grande; a torre maciça na quina */
  oca(IG.u-IG.hu,IG.u+IG.hu,IG.v-IG.hv,IG.v+IG.hv,IG.e,'-u',IG.porta,IG.u,IG.v);
  cx_(TORRE.u-TORRE.l/2,TORRE.u+TORRE.l/2,TORRE.v-TORRE.l/2,TORRE.v+TORRE.l/2);
  /* cemitério: mureta com o portão para o adro */
  {const e=.35,{u0,u1,v0,v1}=CEM,p=CEM.porta;cx_(u0,u1,v0-e,v0+e);cx_(u0-e,u0+e,v0,v1);cx_(u1-e,u1+e,v0,v1);cx_(u0,p.u-p.l,v1-e,v1+e);cx_(p.u+p.l,u1,v1-e,v1+e);}
  CI.push([ADRO.u,ADRO.v,1.6]);/* o cruzeiro do adro */
  V8.derradeiraBate=(pos,r)=>{const dx=pos.x-F.x,dz=pos.z-F.z;if(dx*dx+dz*dz>150*150)return;let[u,v]=local(pos.x,pos.z),mex=false;
    for(const b of CX){if(u<b[0]-r||u>b[1]+r||v<b[2]-r||v>b[3]+r)continue;const p=[u-(b[0]-r),(b[1]+r)-u,v-(b[2]-r),(b[3]+r)-v],m=Math.min(...p);
      if(m===p[0])u=b[0]-r;else if(m===p[1])u=b[1]+r;else if(m===p[2])v=b[2]-r;else v=b[3]+r;mex=true;}
    for(const o of CI){const du=u-o[0],dv=v-o[1],d=hyp(du,dv),m=o[2]+r;if(d<m&&d>1e-3){u=o[0]+du/d*m;v=o[1]+dv/d*m;mex=true;}}
    if(mex){const[x,z]=mundo(u,v);pos.x=x;pos.z=z;}};
  {const p=(u,v,dy,h,l,a)=>{const[x,z]=mundo(u,v);V8.fogosLonge.push([x,H0+dy,z,h,l,a]);};
   p(IG.u-IG.hu-1.5,IG.v-IG.porta-1.2,2.4,.45,16,14);p(IG.u-IG.hu-1.5,IG.v+IG.porta+1.2,2.4,.45,16,14);p(RECEBE.u,RECEBE.v+RECEBE.hv+1.4,2.4,.4,14,12);p(-92,0,2.2,.4,14,12);}
  V8.derradeira={F,H0,UX,UZ,VX,VZ,mundo,local,ang,RM,ADRO,IG,TORRE,CASAS,RECEBE,SINEIRO,CEM,CX,CI,frente};
}
