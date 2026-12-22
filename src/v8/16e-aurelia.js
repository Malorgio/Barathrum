/* ---------- V8.25a — AURELIA: A PLANTA ----------
   Cidade de planície, murada, com um portão só: o dos Credores, de frente para quem chega.
   A rua dos Credores leva da porta à Praça dos Selos, com a canaleta seca no meio; a praça
   tem arcadas dos dois lados e, no fundo, a Basílica de Aurelia entre as duas torres de ardósia.
   Atrás dela, os armazéns. u segue o vale (de quem chega para dentro), v vai à esquerda.
   Aqui moram as contas: chão plano, lotes, o que segura o passo. A obra está em 88j. */
{
  const {ss,mix,clamp}=V8,NE=V8.nordeste,hyp=Math.hypot,F=NE.F,UX=NE.UX,UZ=NE.UZ,VX=-UZ,VZ=UX,R=V8.rnd(5077),r_=(a,b)=>a+(b-a)*R();
  const mundo=(u,v)=>[F.x+UX*u+VX*v,F.z+UZ*u+VZ*v],local=(x,z)=>{const dx=x-F.x,dz=z-F.z;return[dx*UX+dz*UZ,dx*VX+dz*VZ];};
  /* rumo do mundo para quem olha na direção (du,dv) da cidade */
  const ang=(du,dv)=>Math.atan2(UX*du+VX*dv,UZ*du+VZ*dv);
  const H0=Math.round(NE.PH[NE.N]*10)/10;
  const M={u0:-75,u1:75,v0:-65,v1:65,e:1.6,h:7.5},PORTA={v:3.2,h:5};
  /* ---- lotes: centro (u,v), largura w ao longo da rua, fundo d, altura h, frente (du,dv) ---- */
  const CASAS=[];
  const lote=(o)=>{const c={aberta:0,...o};const fu=c.du!==0;c.hu=fu?c.d/2:c.w/2;c.hv=fu?c.w/2:c.d/2;CASAS.push(c);return c;};
  /* rua dos Credores: casas de comércio dos dois lados, empenas para a rua */
  for(const s of[-1,1]){let u=M.u0+3.5;while(u<-29){const w=r_(7,9.5);if(u+w>-28)break;if(Math.abs(u+w/2+50)<3.5){u+=5;continue;}/* o beco do meio */
      const d=r_(9,11);lote({id:'rc'+s+'_'+CASAS.length,u:u+w/2,v:s*(6+d/2),w:w-.3,d,h:r_(7.5,10.5),du:0,dv:-s});u+=w;}}
  /* a casa de câmbio, onde o crédito vira cobre: a última da rua, do lado direito, abre */
  {const c=CASAS.filter(q=>q.v<0).pop();c.id='cambio';c.aberta=1;c.h=Math.max(c.h,8.5);}
  /* segunda fila, de costas para a rua, de frente para o beco de serviço */
  for(const s of[-1,1]){let u=M.u0+4;while(u<-30){const w=r_(8,11);if(u+w>-29)break;const d=r_(8,10);lote({id:'rf'+s+'_'+CASAS.length,u:u+w/2,v:s*(30+d/2),w:w-.3,d,h:r_(6.5,9),du:0,dv:-s});u+=w+r_(0,2);}}
  /* fila do anel, atrás das arcadas e dos armazéns, de frente para a muralha */
  for(const s of[-1,1]){let u=-26;while(u<70){const w=r_(8,10.5);if(u+w>71)break;const d=r_(8,9.5);lote({id:'ra'+s+'_'+CASAS.length,u:u+w/2,v:s*(43+d/2),w:w-.3,d,h:r_(7,9.5),du:0,dv:s});u+=w;}}
  /* armazéns atrás da Basílica de Aurelia: grandes, de frente para a praça dos fundos */
  for(const[v,w]of[[-24,16],[0,18],[24,16]])lote({id:'armazem'+(v<0?'S':v>0?'N':'M'),tipo:'armazem',u:61,v,w,d:16,h:9.5,du:-1,dv:0});
  /* a Basílica de Aurelia: três andares, a fachada para a praça, a porta no meio */
  const SELO=lote({id:'basilica',tipo:'basilica',aberta:1,u:32,v:0,w:20,d:18,h:12.5,du:-1,dv:0});
  /* ---- arcadas: térreo aberto, dois andares em cima; a frente olha a praça ---- */
  const ARC=[-1,1].map(s=>({s,u0:-24,u1:21,vf:s*24,d:9,ha:4.4,h:11,passo:4.5}));
  /* ---- torres de ardósia: a do Sino (hora certa) e a do Cofre ---- */
  const TORRES=[{id:'sino',u:31,v:-15.5,l:6,h:30},{id:'cofre',u:31,v:15.5,l:6,h:27}];
  /* ---- o portão e as torres dele ---- */
  const GUARITAS=[-1,1].map(s=>({u:M.u0,v:s*(PORTA.v+2.6),l:5,h:11}));
  const CANTOS=[[M.u0,M.v0],[M.u0,M.v1],[M.u1,M.v0],[M.u1,M.v1]].map(([u,v])=>({u,v,l:5,h:10}));
  const CHAF={u:-6,v:0,r:3.2};/* o chafariz seco, onde acaba a canaleta */
  const BANCO={u:M.u0-8,v:7.5};/* o banco dos devedores, do lado de fora */
  /* ---- a estrada termina na porta; dentro, o chão é a praça ---- */
  let fim=NE.N;for(let i=NE.N;i>0;i--){const[u,v]=local(NE.PX[i],NE.PZ[i]);if(u<M.u0-1.5){fim=i;break;}}NE.fim=fim+1;
  for(let i=0;i<=NE.N;i++){const[u,v]=local(NE.PX[i],NE.PZ[i]),e=Math.max(M.u0-6-u,Math.abs(v)-M.v1-6);if(e<46)NE.PH[i]=mix(H0,NE.PH[i],ss(0,46,e));}
  /* ---- chão: plano dentro da muralha, amaciando 46 m em volta ---- */
  const fora=(u,v)=>Math.max(u-M.u1-4,M.u0-4-u,Math.abs(v)-M.v1-4);
  V8.cidadeNE=(x,z,h)=>{const dx=x-F.x,dz=z-F.z;if(dx*dx+dz*dz>230*230)return h;const[u,v]=local(x,z),e=fora(u,v);return e<=0?H0:mix(H0,h,ss(0,46,e));};
  /* as células de chão ficam 30 cm abaixo do lajeado */
  V8.aureliaVis=(x,z)=>{const dx=x-F.x,dz=z-F.z;if(dx*dx+dz*dz>130*130)return 0;const[u,v]=local(x,z);return u>M.u0-1&&u<M.u1+1&&Math.abs(v)<M.v1+1?-.3:0;};
  const dentroM=(u,v,m=0)=>u>M.u0-m&&u<M.u1+m&&Math.abs(v)<M.v1+m;
  V8.emAurelia=(x,z)=>{const dx=x-F.x,dz=z-F.z;return dx*dx+dz*dz<140*140;};
  V8.aureliaLivre=(x,z)=>{const dx=x-F.x,dz=z-F.z;if(dx*dx+dz*dz>130*130)return true;const[u,v]=local(x,z);return!dentroM(u,v,6)&&hyp(u-BANCO.u,v-BANCO.v)>5&&!(u>M.u0-16&&Math.abs(v)<7.5);};
  V8.aureliaPlano=(x,z)=>{const dx=x-F.x,dz=z-F.z;if(dx*dx+dz*dz>140*140)return false;const[u,v]=local(x,z);return fora(u,v)<4;};
  {const _nl=V8.nevoaLonge;V8.nevoaLonge=(x,z)=>(_nl?_nl(x,z):1)*(1-.8*ss(560,260,hyp(x-F.x,z-F.z)));}
  /* ---- o que segura o passo: caixas e círculos no plano (u,v) ---- */
  const CX=[],CI=[];/* caixa: [u0,u1,v0,v1]; círculo: [u,v,r] */
  const cx_=(u0,u1,v0,v1)=>CX.push([u0,u1,v0,v1]);
  /* muralha, com o vão do portão */
  {const e=M.e/2;cx_(M.u0-e,M.u0+e,M.v0-e,-PORTA.v);cx_(M.u0-e,M.u0+e,PORTA.v,M.v1+e);cx_(M.u1-e,M.u1+e,M.v0-e,M.v1+e);cx_(M.u0-e,M.u1+e,M.v0-e,M.v0+e);cx_(M.u0-e,M.u1+e,M.v1-e,M.v1+e);}
  for(const t of[...GUARITAS,...CANTOS,...TORRES])cx_(t.u-t.l/2,t.u+t.l/2,t.v-t.l/2,t.v+t.l/2);
  /* casas: fechadas são um bloco; as que abrem têm parede de 30 cm e porta na frente */
  const paredes=c=>{const a=.3,u0=c.u-c.hu,u1=c.u+c.hu,v0=c.v-c.hv,v1=c.v+c.hv,pg=c.tipo==='basilica'?1.3:.75,L=[];
    const lados=[[u0,u0+a,v0,v1,'-u'],[u1-a,u1,v0,v1,'+u'],[u0,u1,v0,v0+a,'-v'],[u0,u1,v1-a,v1,'+v']];
    const fr=c.du<0?'-u':c.du>0?'+u':c.dv<0?'-v':'+v';
    for(const q of lados){if(q[4]!==fr){L.push(q.slice(0,4));continue;}if(fr[1]==='u'){L.push([q[0],q[1],q[2],c.v-pg],[q[0],q[1],c.v+pg,q[3]]);}else L.push([q[0],c.u-pg,q[2],q[3]],[c.u+pg,q[1],q[2],q[3]]);}
    return L;};
  /* as casas de quem mora aqui abrem (móveis e morador em 88s); o morador acha a casa pelo começo do id, que não muda */
  for(const id of['ra-1','ra1','rc-1','rc1','rf-1','rf1']){const c=CASAS.find(q=>q.id.startsWith(id));if(c&&!c.aberta){c.aberta=1;c.morada=1;}}
  for(const c of CASAS){if(c.aberta)for(const q of paredes(c))cx_(...q);else cx_(c.u-c.hu,c.u+c.hu,c.v-c.hv,c.v+c.hv);}
  /* arcadas: parede do fundo e os pilares da frente */
  for(const a of ARC){const vb=a.vf+a.s*4.2;cx_(a.u0,a.u1,Math.min(vb,vb+a.s*(a.d-4.2)),Math.max(vb,vb+a.s*(a.d-4.2)));cx_(a.u0-.4,a.u0+.4,Math.min(a.vf,vb),Math.max(a.vf,vb));cx_(a.u1-.4,a.u1+.4,Math.min(a.vf,vb),Math.max(a.vf,vb));
    for(let u=a.u0+a.passo;u<a.u1-1;u+=a.passo)CI.push([u,a.vf+a.s*.3,.42]);}
  CI.push([CHAF.u,CHAF.v,CHAF.r]);
  /* o portão fecha das dez e meia da noite às cinco e meia */
  const G={fechado:false,abre:0};
  V8.aureliaBate=(pos,r)=>{const dx=pos.x-F.x,dz=pos.z-F.z;if(dx*dx+dz*dz>125*125)return;let[u,v]=local(pos.x,pos.z),mex=false;
    const L=G.fechado&&G.abre<=0?[...CX,[M.u0-.5,M.u0+.5,-PORTA.v,PORTA.v]]:CX;
    for(const b of L){if(u<b[0]-r||u>b[1]+r||v<b[2]-r||v>b[3]+r)continue;const p=[u-(b[0]-r),(b[1]+r)-u,v-(b[2]-r),(b[3]+r)-v],m=Math.min(...p);
      if(m===p[0])u=b[0]-r;else if(m===p[1])u=b[1]+r;else if(m===p[2])v=b[2]-r;else v=b[3]+r;mex=true;}
    for(const o of CI){const du=u-o[0],dv=v-o[1],d=hyp(du,dv),m=o[2]+r;if(d<m&&d>1e-3){u=o[0]+du/d*m;v=o[1]+dv/d*m;mex=true;}}
    if(mex){const[x,z]=mundo(u,v);pos.x=x;pos.z=z;}};
  /* fogos que se veem de longe: braseiros do portão e lampiões da praça */
  {const p=(u,v,dy,h,l,a)=>{const[x,z]=mundo(u,v);V8.fogosLonge.push([x,H0+dy,z,h,l,a]);};
   p(M.u0-2.2,-PORTA.v-1.2,2.6,.55,18,16);p(M.u0-2.2,PORTA.v+1.2,2.6,.55,18,16);p(BANCO.u+1.6,BANCO.v+1.4,3,.3,10,8);
   for(const[u,v]of[[-20,-20],[-20,20],[17,-20],[17,20]])p(u,v,3.4,.35,14,12);}
  V8.aurelia={F,H0,UX,UZ,VX,VZ,mundo,local,ang,M,PORTA,CASAS,ARC,TORRES,GUARITAS,CANTOS,CHAF,BANCO,SELO,G,dentroM,CX,CI};
}
