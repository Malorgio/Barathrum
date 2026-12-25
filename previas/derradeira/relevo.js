/* Derradeira, fase 1: o relevo proposto e a planta, em números (fora do jogo).
   u segue a estrada de quem chega (a cidade olha para −u); v vai à esquerda. Metros. Alturas absolutas do jogo.
   Um só lugar para as medidas: a cena, a planta, os cortes e o teste leem daqui. */
export const ss=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};
export const mix=(a,b,t)=>a+(b-a)*t;
/* ruído de valor: o mesmo na prévia, na colisão e no jogo */
const h2=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s);};
export const noise=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g);return(h2(i,j)*(1-u)+h2(i+1,j)*u)*(1-v)+(h2(i,j+1)*(1-u)+h2(i+1,j+1)*u)*v;};
export const fbm=(x,y,o=4)=>{let a=.5,s=0,n=0;for(let i=0;i<o;i++){s+=a*noise(x,y);n+=a;x=x*2.03+17.1;y=y*2.03+9.2;a*=.5;}return s/n;};
let A=null;export const carrega=j=>{A=j;return j;};
/* chão de hoje (at) e chão natural, sem a cidade (nat): grade de 5 m tirada do código */
const grade=(q,u,v)=>{const x=Math.max(0,Math.min(A.NU-1.001,(u-A.U0)/A.P)),y=Math.max(0,Math.min(A.NV-1.001,(v-A.V0)/A.P)),i=x|0,j=y|0,f=x-i,g=y-j,k=j*A.NU+i,G=A[q];return(G[k]*(1-f)+G[k+1]*f)*(1-g)+(G[k+A.NU]*(1-f)+G[k+A.NU+1]*f)*g;};
export const hoje=(u,v)=>grade('at',u,v),natural=(u,v)=>grade('nat',u,v);
/* ---- a rua: níveis e eixo ---- */
export const PORTAO=-176,LARGO=[-38,-16];
export const NIV=[[-262,50.05],[-232,50.35],[-205,50.6],[-176,51.0],[-140,53.4],[-112,56.6],[-92,57.9],[-62,61.6],[-38,63.7],[-16,64.7],[0,65.2],[60,65.2]];
/* cúbica monótona: sem lombada entre os pontos */
const M_=(()=>{const n=NIV.length,d=[],m=[];for(let i=0;i<n-1;i++)d.push((NIV[i+1][1]-NIV[i][1])/(NIV[i+1][0]-NIV[i][0]));m[0]=d[0];m[n-1]=d[n-2];for(let i=1;i<n-1;i++)m[i]=d[i-1]*d[i]<=0?0:2*d[i-1]*d[i]/(d[i-1]+d[i]);return m;})();
export const S=u=>{if(u<=NIV[0][0])return NIV[0][1];const n=NIV.length;if(u>=NIV[n-1][0])return NIV[n-1][1];let i=0;while(u>NIV[i+1][0])i++;const h=NIV[i+1][0]-NIV[i][0],t=(u-NIV[i][0])/h,a=t*t,b=a*t;return(2*b-3*a+1)*NIV[i][1]+(b-2*a+t)*h*M_[i]+(3*a-2*b)*NIV[i+1][1]+(b-a)*h*M_[i+1];};
export const eixo=u=>{const t=(u-PORTAO)/(-16-PORTAO);if(t<=0||t>=1)return 4.5;return 4.5+7.2*Math.sin(t*Math.PI*2)*Math.sin(t*Math.PI);};
export const MEIA=4.7;/* meia largura da rua, de fachada ao eixo */
export const meia=u=>MEIA+3.6*ss(-109,-103,u)*ss(-85,-91,u)+5.5*ss(-41,-34,u);/* abre no poço e no largo do cruzeiro */
/* ---- a fortaleza da igreja: dois anéis ---- */
export const C={u:42,v:4},FORA={a:56,b:41},DENTRO={a:42,b:28.5},NAVE={u:44,v:4,hu:28,hv:12,h:21,rh:13},TORRE={u:11.5,v:-4,l:7.6,fuste:33,h:61};
export const PATIO=66.5,ZW=65.2,RONDA=7.0;/* piso da ronda acima do caminho entre muros */
export const el=(q,u,v)=>{const dx=u-C.u,dy=v-C.v,r=Math.hypot(dx/q.a,dy/q.b);return r<1e-6?-q.b:Math.hypot(dx,dy)*(1-1/r);};/* distância ao anel no rumo do centro, + para fora */
export const noAnel=(q,g)=>{const a=Math.PI-g*Math.PI/180;return[C.u+q.a*Math.cos(a),C.v+q.b*Math.sin(a)];};/* graus a partir da porta, + à esquerda (norte) */
export const PDENTRO=38;/* a porta de dentro fica 38° fora do eixo: ninguém corre reto até a igreja */
/* a porta de dentro, no quadro dela: x ao longo do muro, z para fora */
const PI_=(()=>{const[u,v]=noAnel(DENTRO,PDENTRO),a=u-C.u,b=v-C.v,l=Math.hypot(a,b);return{u,v,du:a/l,dv:b/l};})();
export const naPorta=(u,v)=>{const a=u-PI_.u,b=v-PI_.v;return[a*PI_.dv-b*PI_.du,a*PI_.du+b*PI_.dv];};
/* ---- o cemitério e a paliçada ---- */
export const CEM={u0:-70,u1:80,v0:-114,v1:-46,porta:-30};
export const PAL=[[[-176,10],[-174,24],[-166,36],[-140,40],[-104,41],[-70,40],[-40,40],[-12,33]],[[-176,-1],[-175,-14],[-168,-25],[-140,-30],[-108,-32],[-84,-34],[-72,-46]]];
const ret=(u,v,a,b,c,d)=>Math.hypot(Math.max(a-u,0,u-b),Math.max(c-v,0,v-d));
/* quanto se está fora do chão da cidade, em metros */
export const longe=(u,v)=>Math.min(ret(u,v,-178,100,-36,44),ret(u,v,CEM.u0-4,CEM.u1+4,CEM.v0-4,CEM.v1));
export const VAL={l:.62,f:.55};/* valeta: meia largura e fundo */
/* o chão proposto, sem o miúdo (sulco, valeta) */
export const base=(u,v)=>{
  let h=S(u);
  h-=2.4*ss(CEM.v1+6,CEM.v0,v)*ss(-90,-50,u);/* o cemitério desce para o sul, um degrau de geração por vez */
  const d=longe(u,v),n=d>0?natural(u,v):h;let g=mix(h,n,ss(0,64,d));
  if(u<-170){const e=Math.abs(v-mix(eixo(u),eixoEstrada(u),ss(-178,-215,u)));g=mix(S(u),g,ss(5,34,e)*1);g=mix(g,mix(S(u),n,ss(4,30,e)),ss(-178,-190,u));g=mix(g,n,ss(-235,-262,u));}
  const eo=el(FORA,u,v),ei=el(DENTRO,u,v);
  g=mix(g,ZW,ss(5,0,eo));if(ei<4)g=mix(g,PATIO,ss(1.2,-.4,ei));
  if(ei<8&&ei>-4){const[x,z]=naPorta(u,v);if(Math.abs(x)<1.75&&z>-1.6&&z<3.3)g=mix(PATIO,65.95,ss(-1.6,1.5,z));}return g;};
let EST=null;export const poeEstrada=e=>{EST=e;};
export const eixoEstrada=u=>{const E=EST||A.est;for(let i=0;i<E.length-1;i++)if(u<=E[i][0]&&u>=E[i+1][0])return mix(E[i][1],E[i+1][1],(u-E[i][0])/(E[i+1][0]-E[i][0]));return 5;};
/* ---- as casas: frente estreita para a rua, portão de carroça ao lado, corpo comprido para o fundo ---- */
let sem=913;const R=()=>{sem=(sem*16807)%2147483647;return(sem-1)/2147483646;},r_=(a,b)=>a+(b-a)*R();
export const LOTES=[];
for(const s of[1,-1]){let u=-169;const fim=-41;while(u<fim-8){let tipo='casa',w=r_(7.4,8.8),g=r_(3.5,3.9),d=r_(13,16.5),h=r_(3.5,4.3);
   if(s<0&&LOTES.filter(l=>l.s<0).length===0){tipo='receber';w=9.2;d=15;h=3.9;}
   if(s>0&&u>-112&&!LOTES.some(l=>l.tipo==='estalagem')){tipo='estalagem';w=13.6;d=15.5;h=6.4;g=4.4;}
   else if(tipo==='casa'&&R()<.26)h=r_(5.8,6.4);
   if(u+w+g>fim)break;const uc=u+w/2,porta=u+w*.5;
   LOTES.push({s,tipo,u0:u,u1:u+w,g0:u+w,g1:u+w+g,d,h,uc,rh:w*(tipo==='estalagem'?.42:.58),piso:S(u+w*.62)+.12,morada:0});u+=w+g+(R()<.12?1.6:0);}}
{const c=LOTES.filter(l=>l.tipo==='casa');[1,4,7,9,12,15,17].forEach(i=>{if(c[i])c[i].morada=1;});}
/* a frente segue a rua torta: v da fachada no meio do lote */
for(const l of LOTES){const m=meia(l.uc);let f=l.s>0?-1e9:1e9;for(const u of[l.u0,l.uc,l.g1])f=l.s>0?Math.max(f,eixo(u)+m):Math.min(f,eixo(u)-m);if(l===LOTES[0]){f+=2.2;l.d-=2.2;}/* a primeira do norte recua: a escada da vigia passa na frente dela */l.vf=f;l.vb=f+l.s*l.d;}
export const POCO={u:-97,v:eixo(-97)-5.1,r:1.1},CRUZ={u:-27,v:eixo(-27)+4.6},VIGIA={u:-172.2,v:14.5,l:4.4,h:7.2},QUADRO={u:-88.5,v:eixo(-88.5)-meia(-88.5)+.5};

/* ---- o chão com o miúdo: valeta no meio, sulco de roda dos dois lados, lama pisada ---- */
export const chao=(u,v)=>{let h=base(u,v);if(u<-15&&u>-262){const d=u<PORTAO-2?v-mix(eixo(u),eixoEstrada(u),ss(-178,-215,u)):v-eixo(u),a=Math.abs(d),r=ss(5.4,3.4,a);
    if(u>PORTAO-14&&u<-20)h-=VAL.f*ss(VAL.l+.12,VAL.l-.10,a)*ss(PORTAO-14,PORTAO-8,u)*ss(-20,-24,u);
    if(a<6){const w=.18*Math.sin(u*.21)+.12*Math.sin(u*.53+1);for(const s of[1.75,3.15])h-=.10*Math.exp(-(((a-s-w)/.17)**2))*r*(.55+.6*noise(u*.3,s+(d>0?7:0)));
    h+=(fbm(u*1.1,v*1.1,3)-.5)*.17*r+(noise(u*3.6,v*3.6)-.5)*.045*r;}}
  else h+=(fbm(u*.35,v*.35,3)-.5)*.18*(el(FORA,u,v)<2?.25:1);
  return h;};
/* ---- quem mora: a casa abre, com um cômodo de frente; o resto do corpo é da fase 4 ---- */
export const COMODO=6.4,LAJE=PATIO+.10;
export const CASAS=[];
{const quem=['dimas','inespe','cosmepa','bertalinha','joaquim','matilde','vaga'];let k=0;for(const l of LOTES){const rec=l.tipo==='receber',est=l.tipo==='estalagem';if(!rec&&!est&&!l.morada)continue;const w=l.u1-l.u0,f=rec?9.4:est?9:COMODO,px=est?w*.27*l.s:0;l.abre=1;l.f=f;l.px=px;
   CASAS.push({id:rec?'receber':est?'estalagem':quem[k++],l,u:l.uc,v:l.vf+l.s*(.42+f/2),du:0,dv:-l.s,ih:[w/2-.42+.2,f/2+.2],w,d:f,h:est?3.35:l.h-.15,piso:l.piso,aberta:1,morada:rec||est?0:1,pu:l.uc+px,pv:l.vf-l.s*1.1});}}
/* ---- a escada da ronda, encostada na muralha por dentro, do lado norte da porta ---- */
export const ESC={g0:13,g1:27.5,g2:31.2,d0:-2.75,d1:-1.25,n:35};
export const angulo=(u,v)=>{const a=Math.atan2((v-C.v)/FORA.b,(u-C.u)/FORA.a);let g=180-a*180/Math.PI;return g>180?g-360:g;};
export const PONTES=[-164,-152,-139,-127,-114,-100,-91,-78,-66,-54,-43,-32];
/* ---- por onde se anda: o chão mais tábua, degrau, ronda, guarita e soalho ---- */
export const piso=(u,v)=>{
  if(u>-60){const eo=el(FORA,u,v);
    if(eo<1&&eo>-3){const g=angulo(u,v);if(Math.abs(g)>8.6){if(eo>-1.25&&eo<.86)return ZW+RONDA;if(eo>ESC.d0&&eo<=ESC.d1&&g>ESC.g0&&g<ESC.g2)return ZW+RONDA*Math.min(1,Math.ceil((g-ESC.g0)/(ESC.g1-ESC.g0)*ESC.n)/ESC.n);}}
    if(eo<-8){const x=u-NAVE.u,y=v-NAVE.v;if(Math.abs(x)<NAVE.hu&&Math.abs(y)<NAVE.hv)return LAJE+(u>63.4&&Math.abs(y)<5.2?u>64?.36:.18:0);const[a,z]=naPorta(u,v);if(Math.abs(a)<1.75&&z>=3.3&&z<6.6)return Math.max(ZW,65.95-.19*Math.floor((z-3.3)/.42));}
    return chao(u,v);}
  if(u<-160&&u>-176&&v>0){const z=VIGIA.u-u,x=VIGIA.v-v,l=VIGIA.l/2;/* quadro da torre: olha para −u */if(Math.abs(x)<l+.4&&Math.abs(z)<l+.4)return S0V()+VIGIA.h+.09;if(x>l+.2&&x<l+1.7&&z>-l-9.35&&z<-l+.2)return Math.max(chao(u,v),S0V()+Math.min(1,(z+l+9.35)/8.5)*VIGIA.h+.13);if(x>l-.1&&x<l+1.7&&z>=-l+.2-1&&z<-l+2)return S0V()+VIGIA.h+.09;}
  if(Math.abs(v-eixo(u))<1.22)for(const p of PONTES)if(Math.abs(u-p)<.78)return S(u)+.09;
  for(const l of LOTES)if(l.abre&&u>l.u0&&u<l.u1){const q=l.s*(v-l.vf);if(q>-.25&&q<.42+l.f)return l.piso;if(q>-1.1&&q<=-.25&&Math.abs(u-l.uc-l.px)<.75)return Math.max(chao(u,v),l.piso-(q>-.62?.06:.24));break;}
  const h=chao(u,v);if(u>-148&&u<-120&&Math.abs(v-eixo(u)-3.7)<.6)return h+.09;return h;};
let s0v=null;const S0V=()=>s0v??(s0v=chao(VIGIA.u,VIGIA.v));
