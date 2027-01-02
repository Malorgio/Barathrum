/* ---------- OS RAROS, ÉPICOS E ÚNICOS TÊM CORPO PRÓPRIO ----------
   O ícone aprovado manda: silhueta, gravação, pano, pena, corrente e pedra saem dele.
   Aqui ficam as ferramentas (V8.raros.fe) e um modelo por arma. Tudo em centímetros, ponta
   em +y e fio em +x, e cada arma continua sendo uma malha só: uma chamada de desenho.
   O que pende (pano, corrente, pena) leva userData.pende e cai para o chão do mundo. */
{
const B_=V8.banca,{m,G,L,C,S,O,X,B,U,W,F,K,r,rep,A,d_,haste}=B_,PI=Math.PI,cos=Math.cos,sin=Math.sin,abs=Math.abs,min=Math.min,max=Math.max,V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
/* cores lidas no ícone, clareadas para a luz do jogo (medido na praça, 13 h) */
const CLARO={metal:.62,gravado:.74,forja:.66,couro:1.4,pano:1.0,madeira:1.4,crosta:1.6,liso:1.3,pelo:1.2},mt=(k,c,c2,c3,o)=>{const a=B_.mt(k,c,c2,c3,o),me=/metal|gravado|forja/.test(k),Y=.3*a.c.r+.6*a.c.g+.1*a.c.b,/* o que o ícone tem de mais escuro é o que mais sobe: o ouro fica como está, o ferro negro deixa de sumir na sombra */f=(CLARO[k]||1)*(me||/couro|madeira/.test(k)?min(me?1.5:1.25,max(1,Math.pow(.11/max(.004,Y),me?.24:.16))):1),/* clarear sem avermelhar */cz=me?.42*min(1,f-1):/couro/.test(k)?.30:0;for(const c_ of[a.c,a.c2,a.c3]){const l=.3*c_.r+.6*c_.g+.1*c_.b;c_.r+=(l-c_.r)*cz;c_.g+=(l-c_.g)*cz;c_.b+=(l-c_.b)*cz;}a.c.multiplyScalar(f);a.c2.multiplyScalar(f);a.c3.multiplyScalar(k==='gravado'?.7:f*.8);a.m*=me?.58:.82;/* metal velho: parte da cor aparece também na sombra */return a;};
const gv=(c,c2,c3,o={})=>mt('gravado',c,c2,c3,{m:1,r:.4,b:1,vc:1,...o});
/* as matérias dos ícones: escuras, gastas, com o fundo do lavrado sujo */
const M={
 aco:mt('metal',0x5c5d60,0x3c3a39,0x2a1c14,{m:1,r:.36,b:.7,vc:1}),claro:mt('metal',0x7c7870,0x565046,0x302218,{m:1,r:.40,b:.6,vc:1}),fio:mt('metal',0xa8a49e,0x807b74,0x3a2c22,{m:1,r:.34,b:.6,vc:1}),
 gAco:gv(0x444447,0x2e2c2b,0x0a0807,{r:.5}),gFerro:gv(0x3a322d,0x28201c,0x090605,{r:.54}),gNegro:gv(0x262528,0x19191b,0x050505,{r:.42}),gOuro:gv(0x735526,0x4e3714,0x0e0803,{r:.46}),gBronze:gv(0x5c4c30,0x3c3020,0x0e0904,{r:.44}),gAreia:gv(0x8c6e40,0x624826,0x1c1108,{r:.50,m:.8}),
 ferro:mt('forja',0x2e2723,0x211815,0x3a160c,{m:.85,r:.54,b:1,vc:1}),negro:mt('forja',0x191819,0x101010,0x24120c,{m:.85,r:.48,b:.8,vc:1}),ouro:mt('metal',0x785826,0x4e3614,0x1a0f07,{m:1,r:.42,b:.6,vc:1}),bronze:mt('metal',0x604e30,0x403220,0x180f07,{m:1,r:.38,b:.7,vc:1}),
 gMadeira:gv(0x3e2a1a,0x281a10,0x080503,{m:0,r:.72}),madeira:mt('madeira',0x34241a,0x1f150e,0x0e0906,{r:.76,b:1}),crua:mt('madeira',0x46321f,0x2c1e12,0x120b06,{r:.82,b:1.1}),
 couro:mt('couro',0x2e1b10,0x1c1009,0x0b0704,{r:.68,b:.9}),couroN:mt('couro',0x14110f,0x0c0a09,0x1e1610,{r:.62,b:.8}),couroA:mt('couro',0x141a26,0x0d1119,0x060709,{r:.62,b:.8}),trapoC:mt('pano',0x43362a,0x2c231a,0x15100b,{r:1,b:.5}),
 osso:mt('crosta',0x1b191b,0x0f0e0f,0x2c2723,{r:.52,b:1.1,m:.25}),pena:mt('pano',0x07080b,0x0b0d12,0x040506,{r:.86,b:.25}),
 panoN:mt('pano',0x121112,0x0a0a0a,0x181513,{r:1,b:.5}),panoA:mt('pano',0x1e2c40,0x131c2a,0x0a0d12,{r:1,b:.5}),panoV:mt('pano',0x3e1210,0x260c0a,0x120605,{r:1,b:.5}),panoO:mt('pano',0x5c4524,0x3c2c16,0x1a1209,{r:1,b:.5}),panoM:mt('pano',0x241813,0x160f0c,0x0a0605,{r:1,b:.5})};
const gema=(c,c2)=>mt('liso',c,c2||c,c2||c,{r:.07,m:.25,b:.05});
/* ---- contorno por trechos: cada trecho é uma curva que começa onde a outra acabou; 'f' marca o fio ---- */
const trechos=(i,T,st)=>{const P=[];let u=i;for(const t of T){const f=t[0]==='f',q=f?t.slice(1):t,c=new THREE.CatmullRomCurve3([u,...q].map(p=>V(p[0],p[1])),false,'catmullrom',.5),l=c.getLength(),n=max(q.length>1?q.length+1:1,Math.round(q.length>1||f?l/st:1));for(let k=0;k<n;k++){const p=c.getPoint(k/n);P.push([p.x,p.y,f?1:0,k?0:1]);}u=q[q.length-1];}return P;};
/* metade direita, de baixo para cima: devolve o contorno inteiro */
const espelha=(i,T)=>{const S_=[];let u=i;for(const t of T){const f=t[0]==='f',q=f?t.slice(1):t;S_.push([f,[u,...q]]);u=q[q.length-1];}const V_=S_.slice().reverse().map(([f,q])=>[...(f?['f']:[]),...q.slice().reverse().slice(1).map(([x,y])=>[-x,y])]);return[i,[...(abs(u[0])>.01?[[[-u[0],u[1]]]]:[]),...S_.map(()=>0).slice(0,0),...[]].length?[...S_.map(([f,q])=>[...(f?['f']:[]),...q.slice(1)]),[[-u[0],u[1]]],...V_]:[...S_.map(([f,q])=>[...(f?['f']:[]),...q.slice(1)]),...V_]];};
/* folha de metal: corpo com espessura, chanfro em volta, fio claro e comido onde corta; mo: moldura com o fundo rebaixado */
const folha=(i,T,o={},a=M.gAco,p,q,s)=>{const e=(o.th||1)/2,st=(o.st||1.5)/max(.45,d_(100,1)/100)*.62,P=trechos(i,T,st),n=P.length;let ar=0;for(let k=0;k<n;k++){const A_=P[k],C_=P[(k+1)%n];ar+=A_[0]*C_[1]-C_[0]*A_[1];}if(ar<0)P.reverse();
 const d=(k,l)=>Math.hypot(P[k][0]-P[l][0],P[k][1]-P[l][1]),N=P.map((p_,k)=>{const a_=P[(k+n-1)%n],b=P[(k+1)%n],e1=[p_[0]-a_[0],p_[1]-a_[1]],e2=[b[0]-p_[0],b[1]-p_[1]],l1=Math.hypot(...e1)||1,l2=Math.hypot(...e2)||1,n1=[-e1[1]/l1,e1[0]/l1],n2=[-e2[1]/l2,e2[0]/l2],c=1+n1[0]*n2[0]+n1[1]*n2[1],k_=min(1/max(c,.25),2.4);return[(n1[0]+n2[0])*k_,(n1[1]+n2[1])*k_];});
 const ac=[0];for(let k=0;k<n;k++)ac.push(ac[k]+d(k,(k+1)%n));const tot=ac[n],livre=P.map((_,k)=>{let w=1e9;for(let l=0;l<n;l++){const ds=abs(ac[k]-ac[l]),al=min(ds,tot-ds),g=d(k,l);if(al>1.7*g+.01&&g<w)w=g;}return w;});
 const wf=o.fio||1.6,wb=o.b??.3,ins=(w1,w0)=>P.map((p_,k)=>{const w=min(p_[2]?w1:w0,livre[k]*.40);return[p_[0]+N[k][0]*w,p_[1]+N[k][1]*w];}),I1=ins(wf,wb),nk=o.nk||0,E_=P.map((p_,k)=>{if(!p_[2]||!nk)return p_;const w=r()<.22?r(.5,1)*nk:r(0,.28)*nk;return[p_[0]+N[k][0]*w,p_[1]+N[k][1]*w,1];}),z0=P.map(p_=>p_[2]?e*.05:e*(o.eb??.55));
 const mo=o.mo,H=(o.h||[]),hz=o.hz||(()=>1),L_=[];
 const anel=(R0,zA,R1,zB,mat,cor)=>{const pos=[],c=[],ix=[];for(const l of[1,-1])for(let k=0;k<n;k++){const j=(k+1)%n,b=pos.length/3,a0=R0[k],a1=R0[j],b0=R1[k],b1=R1[j];pos.push(a0[0],a0[1],l*zA[k],a1[0],a1[1],l*zA[j],b1[0],b1[1],l*zB[j],b0[0],b0[1],l*zB[k]);const q_=cor(k),w=cor(j);c.push(q_,q_,q_,w,w,w,w,w,w,q_,q_,q_);l>0?ix.push(b,b+1,b+2,b,b+2,b+3):ix.push(b,b+2,b+1,b,b+3,b+2);}const o_=faz(pos,c,ix,mat),N_=o_.geometry.attributes.normal,Q=rep(2*n,(k)=>new THREE.Vector3().fromBufferAttribute(N_,k*4));for(let l=0;l<2;l++)for(let k=0;k<n;k++){const a=Q[l*n+k],u=Q[l*n+(k+n-1)%n],w=Q[l*n+(k+1)%n],b=(l*n+k)*4,e=a.dot(u)>.8?a.clone().add(u).normalize():a,g=a.dot(w)>.8?a.clone().add(w).normalize():a;for(const[j,v]of[[0,e],[1,g],[2,g],[3,e]])N_.setXYZ(b+j,v.x,v.y,v.z);}if(o_.geometry.attributes.ln)o_.geometry.attributes.ln.copy(N_);L_.push(o_);};
 const faz=(pos,c,ix,mat)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));g.setIndex(ix);g.computeVertexNormals();return m(g,mat);};
 const tampa=(R1,z,mat)=>{const c=R1.map(p_=>new THREE.Vector2(p_[0],p_[1])),h=H.map(q_=>q_.map(p_=>new THREE.Vector2(p_[0],p_[1]))),t=THREE.ShapeUtils.triangulateShape(c,h),al=[...c,...h.flat()],pos=[],co=[],ix=[];for(const l of[1,-1]){const b=pos.length/3;al.forEach((v,k)=>{pos.push(v.x,v.y,l*(k<z.length?z[k]:z[0]));co.push(.95,.95,.95);});for(const[a_,b_,c_]of t)l>0?ix.push(b+a_,b+b_,b+c_):ix.push(b+a_,b+c_,b+b_);}L_.push(faz(pos,co,ix,mat));
  for(const q_ of H){const pos=[],co=[],ix=[],k=q_.length;q_.forEach((p_,j)=>{const w=q_[(j+1)%k],b=pos.length/3;pos.push(p_[0],p_[1],z[0],w[0],w[1],z[0],w[0],w[1],-z[0],p_[0],p_[1],-z[0]);co.push(...Array(12).fill(.9));ix.push(b,b+1,b+2,b,b+2,b+3);});L_.push(faz(pos,co,ix,a));}};
 const z1=I1.map(p_=>e*hz(p_[0],p_[1]));
 /* beirada que não corta: parede reta */if(o.parede!==0){const pos=[],c=[],ix=[];for(let k=0;k<n;k++){const j=(k+1)%n;if(P[k][2]&&P[j][2])continue;const b=pos.length/3;pos.push(E_[k][0],E_[k][1],z0[k],E_[j][0],E_[j][1],z0[j],E_[j][0],E_[j][1],-z0[j],E_[k][0],E_[k][1],-z0[k]);c.push(...Array(12).fill(1));ix.push(b,b+2,b+1,b,b+3,b+2);}if(ix.length)L_.push(faz(pos,c,ix,a));}
 anel(E_,z0,I1,z1,o.af||(o.fio?M.fio:a),k=>P[k][2]?1.12:.95);
 if(mo){const I2=ins(wf+mo[0],wb+mo[0]),z2=z1.map(z=>z*(mo[1]??.72));anel(I1,z1,ins(wf+mo[0]*.55,wb+mo[0]*.55),z1,o.am||a,()=>1.15);anel(ins(wf+mo[0]*.55,wb+mo[0]*.55),z1,I2,z2,o.am||a,()=>.8);tampa(I2,z2,o.a2||a);}else tampa(I1,z1,a);
 return G(L_,p,q,s);};
/* fita larga ao longo de uma linha: serve a gancho, chifre e crescente */
const fita=(P,wo,wi,o,a,p,q,s)=>{const c=new THREE.CatmullRomCurve3(P.map(v=>V(...v)),false,'catmullrom',.5),n=o.n||12,D=[],E=[];for(let k=0;k<=n;k++){const t=k/n,v=c.getPointAt(t),g=c.getTangentAt(t),nx=g.y,ny=-g.x;D.push([v.x+nx*wo(t),v.y+ny*wo(t)]);E.push([v.x-nx*wi(t),v.y-ny*wi(t)]);}return folha(D[0],[[...(o.fo===0?[]:['f']),...D.slice(1)],[E[n]],[...(o.fi?['f']:[]),...E.slice(0,-1).reverse()],[D[0]]],o,a,p,q,s);};
/* ---- o que pende ---- */
const pende=(p,ang,...L_)=>{const g=G(L_,p);g.userData.pende=[0,0,0,ang||0];return g;};
const tira=(P,w,a,o={})=>{const c=new THREE.CatmullRomCurve3(P.map(v=>V(...v))),n=max(4,d_(o.n||22,4)),pos=[],ix=[],uv=[],la=o.l||[1,0,0],cr=o.c||0;for(let k=0;k<=n;k++){const t=k/n,v=c.getPoint(t),W_=w(t);for(const s of[-1,0,1]){pos.push(v.x+la[0]*W_*s+(s?0:cr*W_*la[2]),v.y+la[1]*W_*s,v.z+la[2]*W_*s+(s?0:cr*W_*la[0]));uv.push((s*W_)/14+.5,t*(o.len||14)/14);}if(k)for(const j of[0,1]){const b=(k-1)*3+j;ix.push(b,b+3,b+1,b+1,b+3,b+4);}}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();return m(g,a);};
/* trapo rasgado em n tiras, cada uma com a ponta comida de um jeito; cai em -y, dentro de pende() */
const trapo=(l,n,a,ab=.5,w=1.5)=>rep(n,(i,t)=>{const q=(t-.5)*2*ab+r(-.08,.08),L_=l*r(.68,1),dz=r(-.16,.16),f=r(6),la=[cos(f*.2),0,sin(f*.2)*.5],b=w*r(.75,1.2);return tira(rep(5,(k,u)=>[sin(q)*L_*u+sin(u*5+f)*.7*u,-cos(q)*L_*u,dz*L_*u+cos(u*4+f)*.9*u]),u=>b*(.45+.75*sin(PI*min(1,u*1.1+.1)))*(u>.5?1-(u-.5)*.9:1)*(1-.34*abs(sin(u*17+f))*u)*(u>.97?.12:1),a,{l:la,len:L_,n:26,c:.18});});
const pena=(l,ang,a=M.pena,w=1.5,dz=0)=>{const f=r(6);return G([tira(rep(5,(k,u)=>[sin(u*1.5)*l*.05,-l*u,dz*u*l]),u=>(u<.12?.14:w*min(1,(u-.10)*5)*Math.pow(max(0,1-u),.55)*1.12)+.02,a,{len:l,n:30,c:.30}),U([[0,0,.1],[l*.03,-l*.5,dz*l*.5+.3],[sin(1.5)*l*.05,-l*.95,dz*l]],t=>.16*(1-t*.8),M.couroN,{n:8,s:3})],[0,0,0],[0,0,ang]);};
const elo=(R,k,a,p,q)=>m(new THREE.TorusGeometry(R,k,4,d_(20,6)),a,p,q,[.72,1.15,1]);
/* corrente reta de y=0 até -l */
const corrente=(l,R,a,x=0)=>{const n=max(2,Math.round(l/(R*1.75)));return rep(n,(i,t)=>elo(R,R*.27,a,[x,-R*.8-(l-R*1.6)*t,0],[0,i%2?PI/2:0,0]));};
/* ---- cabo ---- */
const enr=(R0,R1,y0,y1,v,a,z=.84,k=.13)=>F((u,t)=>{const q=t*v+u,e=q-Math.floor(q),R_=(R0+(R1-R0)*t)*(1+k*(Math.pow(e,.6)-.35)+.03*sin(q*5.1)),w=u*PI*2;return[cos(w)*R_,y0+(y1-y0)*t,sin(w)*R_*z];},a,24,v*9);
const cinta=(y,R,h,a,z=.84)=>L([[R*.9,y-h/2],[R*1.14,y-h*.42],[R*1.05,y-h*.2],[R*1.2,y],[R*1.05,y+h*.2],[R*1.14,y+h*.42],[R*.9,y+h/2]],a,[0,0,0],[0,0,0],[1,1,z],{n:20});
const cone=(R,h,a,p,q,n=5)=>{const g=new THREE.ConeGeometry(R,h,n,1,true);g.translate(0,h/2,0);return m(g,a,p,q);};
/* espinhos virados para a direção d */
const esp=(R,h,a,p,d,n=5)=>{const o=cone(R,h,a,p,[0,0,0],n);o.quaternion.setFromUnitVectors(V(0,1,0),V(...d).normalize());return o;};
const joia=(p,s,a,q=[0,0,0])=>m(new THREE.OctahedronGeometry(1),a,p,q,s);
const fe={mt,M,gv,gema,folha,espelha,fita,pende,tira,trapo,pena,elo,corrente,enr,cinta,cone,esp,joia,V};
V8.raros={fe,MOD:{}};
/* ================= AS ARMAS ================= */
/* a proporção do ícone é mais cheia que a da peça antiga: [largura, altura, de onde cresce, só o que está acima] */
const PROP={espadaArmar:[1.3,1,0],espadaLonga:[1.35,1,0],bispoEspada:[1.3,1,0],sabre:[1.3,1,0],estilete:[1.18,1.08,0]},CHEIA={glaive:[1.28,62],alabarda:[1.3,58],partasana:[1.26,62],montanhaLanca:[1.35,74],machadoDanes:[1.22,54],casteloMachado:[1.25,46],machado:[1.25,22],marteloGuerra:[1.12,27],maca:[1.2,6]};
const cresce=(id,f)=>()=>{const L_=[f()].flat(9).filter(Boolean),p=PROP[id],c=CHEIA[id];if(p)return G(L_,[0,0,0],[0,0,0],[p[0],p[1],p[0]*.92]);if(!c)return L_;const[k,y0]=c;/* cabeça: o que mora inteiro acima de y0-20 e não é o cabo */const b=new THREE.Box3(),a=[],d=[];for(const o of L_){o.updateMatrixWorld(true);b.setFromObject(o);(b.min.y>y0-34&&b.getSize(new THREE.Vector3()).x>3.2?a:d).push(o);}return[G(a,[0,y0*(1-k),0],[0,0,0],k),G(d,[0,0,0],[0,0,0],[1.16,1,1.16])];};
const MOD=V8.raros.MOD,arma=(id,n,f,pega,g2,arc)=>{MOD[id]={n,f:cresce(id,f)};if(V8.ARMAS[id])V8.armaria.troca(id,MOD[id],pega,g2,arc);};
const faz=(i,T)=>espelha(i,T);

/* Morgathil: osso de dragão que não morreu. Serra dos dois lados, alarga para a ponta e acaba rombo. */
arma('dragaoGarra','Morgathil',()=>{const len=98,w=t=>6.2+3.6*Math.pow(t,1.5)+.7*sin(t*19)-(t>.93?(t-.93)*34:0),gancho=(x,y,z,dx,l,R)=>U([[x-dx*1.5,y-1,z],[x+dx*l*.55,y+l*.12,z],[x+dx*l*.9,y+l*.62,z*.6]],t=>R*(1-t*.94),M.osso,{n:12,s:4,z:.7});
 return[
  /* o corpo: casca viva, mais grossa no meio */
  F((u,v)=>{const a=u*PI*2,x=cos(a),n=1+.10*sin(v*61+a*2)+.07*sin(v*37-a*5);return[x*w(v)*n,2+len*v,Math.sign(sin(a))*Math.pow(abs(sin(a)),1.5)*(2.1-.7*v)*n];},M.osso,44,96),
  /* serra dos dois lados: ganchos desiguais virados para a ponta */
  rep(2,l=>rep(19,k=>{const t=(k+.35+l*.4)/19.4,d=l?-1:1;return gancho(d*w(t),3+len*t,0,d,[6.4,3.6,5,3][(k+l)%4]*r(.9,1.2),1.5);})),
  /* tendões e vértebras trançados no meio */
  rep(4,j=>rep(2,l=>U(rep(15,(k,t)=>[sin(t*9+j*1.57)*(2+2.4*t),1+len*t*.99,(l?-1:1)*(1.9-.7*t+.7*cos(t*9+j*1.57))]),t=>.95*(1-.3*t)+.25*sin(t*70+j),M.osso,{n:72,s:8}))),
  rep(30,k=>{const t=(k+.5)/30,l=k%2?1:-1,x=r(-.8,.8)*w(t);return esp(r(.6,1),r(2.4,4.4),M.osso,[x,4+len*t*.96,l*1.1],[x*.12,.9,l*.8],4);}),
  /* a ponta não fura: arrebenta */
  rep(9,k=>{const x=-8+k*2;return gancho(x,len-1,0,x<0?-.5:.5,r(7,12)+(k%4===0?4:0),1.5);}),
  /* guarda de garras */
  rep(2,l=>[U([[0,1,0],[(l?-1:1)*6,2.2,0],[(l?-1:1)*11,0,.6],[(l?-1:1)*15,3.6,0]],t=>2.9*(1-.66*t)+.4*sin(t*26),M.osso,{n:30}),esp(.9,5,M.osso,[(l?-1:1)*9,1.6,0],[(l?-1:1)*.3,1,.2],4),esp(.8,4.6,M.osso,[(l?-1:1)*12,1,0],[(l?-1:1)*.8,-1,0],4),esp(.9,5.4,M.osso,[(l?-1:1)*5,0,0],[(l?-1:1)*.5,-1,.3],4)]),
  S(5,M.osso,[0,1.4,0],[0,0,0],[1.15,1.2,.8]),
  enr(1.75,1.5,-34,-1,13,M.couroN),[-9,-19,-29].map(y=>cinta(y,1.7,1.5,M.negro)),
  L([[0,-4.5],[1.1,-3.4],[2.5,-1],[1.7,1.4],[1.5,2]],M.osso,[0,-36,0],[0,0,0],[1,1,.8],{n:7}),rep(5,k=>esp(.7,3.6,M.osso,[cos(k*1.257)*1.8,-37,sin(k*1.257)*1.4],[cos(k*1.257),-.8,sin(k*1.257)],4)),
  /* penas negras sob a guarda */
  pende([2.6,-1,0],.55,rep(12,k=>pena(r(22,36),-.62+k*.13,M.pena,2.5,(k%3-1)*.16)))];},-9,[-31,-20]);

/* Cuthalion: o sino rachou e virou martelo. */
arma('badalo','Cuthalion',()=>{const y=28,per=[[2.2,-13.4],[6.4,-13],[7.6,-11.6],[7.8,-9.4],[7.1,-8.4],[7.1,-7.2],[8,-6.6],[8,-5.2],[7.2,-4.6],[7.3,2],[7.9,6.6],[8.3,7.2],[8.2,8.2],[9,10.6],[10.6,13.6],[10.9,14.4],[10,14.6],[8.6,12.2],[7.4,7],[6.6,0],[6,-8],[0,-9.4]];
 /* a racha: uma cunha tirada do torno, do lábio ao ombro */
 const sino=G([L(per,M.gBronze,[0,0,0],[0,0,0],1,{n:44,arc:PI*2-.05}),...[[7.55,-7.9,.45],[8.25,-5.9,.5],[8.25,7.6,.42],[10.7,14,.55]].map(([R,h,k])=>O(R,k,M.bronze,[0,h,0],[PI/2,0,0],1,PI*2-.06)),
  rep(2,l=>U([[0,-7,0],[.5,-3,0],[-.3,1,0],[.6,5,0],[0,9,0],[.7,14.4,0]].map(([a,b],i)=>{const w=(l?.03:-.03)*(.3+i*.28)+a*.05-.02,R=[7.3,7.4,7.5,7.8,8.5,10.8][i];return[cos(w)*R*.995,b,sin(w)*R*.995];}),.42,M.negro,{n:18,s:4})),
  rep(12,k=>{const a=.3+k*.5;return S(.7,M.bronze,[cos(a)*7.7,-5.9,sin(a)*7.7]);}),
  U([[0,-9,0],[0,2,0],[0,9,0]],t=>.6+(t>.72?1.9*sin((t-.72)/.28*PI):0),M.negro,{n:22}),
  L([[0,-18.4],[1,-18],[1.2,-16.6],[.7,-15.8],[1.8,-14.6],[2.4,-13.2]],M.ouro,[0,0,0],[0,0,0],1,{n:20}),rep(2,l=>S(1.5,M.bronze,[(l?-1:1)*5,-14,0]))],[0,y,0],[0,.9,-PI/2+.06],1.28);
 const guizo=(l,R)=>[corrente(l,.62,M.negro),L([[0,0],[R*.5,-.1],[R*.62,-R*.8],[R,-R*1.7],[R*1.08,-R*1.9],[R*.9,-R*1.9],[R*.5,-R*.7]],M.bronze,[0,-l,0],[0,0,0],1,{n:16}),S(R*.34,M.negro,[0,-l-R*2,0])];
 return[haste(-36,y-5,1.9,M.madeira),sino,L([[1.6,-6],[2.6,-5.4],[2.2,-4.4],[2.9,-1.4],[2.5,0],[3.2,1],[3.2,3]],M.gBronze,[0,y-9,0],[0,0,0],1,{n:24}),
  enr(2.1,2.05,-33,-22,5,M.couro),enr(2.1,2.05,-19,-6,6,M.couro),[-34,-20.5,-4.6,4,10].map(k=>cinta(k,2.1,2.4,M.gFerro)),
  L([[0,-5.4],[1,-5],[2.9,-2.6],[2.6,-1.4],[1.7,0],[1.9,1]],M.ferro,[0,-36,0],[0,0,0],1.3,{n:8}),
  pende([-11,y-3,0],0,guizo(7,1.1)),pende([2.6,y-9,1],.25,guizo(13,1.5)),pende([5,y-9.6,-1],.5,guizo(9,1.35)),pende([-2.4,y-12,0],-.1,corrente(12,.55,M.negro),[trapo(7,3,M.panoM,.3,1)].map(t=>G(t,[0,-11,0])))];},-30,[-16,-8]);

/* Corvath: cabeça de corvo inteira, bico que desce e penas que ninguém arrancou. */
arma('bicoCorvo','Corvath',()=>{const y=66;
 const cab=F((u,v)=>{const t=v,w=u*PI*2,cx=-9+17*t,cy=y+2.6+2.4*sin(t*PI)-.6*t,R=(1.3+5*Math.pow(sin(PI*min(1,t*.86+.07)),.72))*(1+.06*sin(w*7+t*30)+.05*sin(t*40));return[cx-sin(w)*.6,cy+sin(w)*R*.95,cos(w)*R*.62];},M.gNegro,30,26);
 /* bico em dois: a maxila comprida e curva, a mandíbula curta */
 const bi=(P,R,a,z)=>U(P,t=>R*Math.pow(1-t,.72)+.12,a,{n:34,s:10,z});
 const plu=(x,yy,z,l,an,k=0)=>{const g=pena(l,0,M.pena,1.7,0);g.position.set(x,yy,z);g.rotation.set(0,k,an);return g;};
 const ca=[cab,
  bi([[5,y+3.2,0],[13,y+4,0],[22,y-1,0],[30,y-10.5,0],[35.4,y-21,0]],4.1,M.gFerro,.62),bi([[5,y-.4,0],[12,y-1.6,0],[20,y-6.4,0],[27.4,y-15,0]],2.5,M.ferro,.7),
  U([[6,y+6.8,0],[14,y+7.3,0],[23,y+2,0],[31.4,y-8.6,0],[35.5,y-21,0]],t=>.55*(1-.8*t),M.fio,{n:22,s:5}),
  rep(2,l=>[S(1.15,gema(0x1a0806,0x3a120a),[4.6,y+4,(l?-1:1)*3.1]),O(1.45,.42,M.negro,[4.6,y+4,(l?-1:1)*3],[0,0,0]),U([[1,y+6.8,(l?-1:1)*2.2],[5,y+6.4,(l?-1:1)*3.3],[9,y+4,(l?-1:1)*2.6]],t=>.75*sin(PI*(t*.9+.08)),M.negro,{n:12,s:5})]),
  /* crista e nuca eriçadas, para trás */
  rep(15,k=>{const t=k/14,z=(k%3-1);return plu(6-15*t,y+7.4-3.2*t*t,z*1.6,r(7,10)+6*t,-(1.95+r(-.14,.14)-.34*t),z*.25);}),rep(8,k=>plu(-7-r(2),y+4-k*1.1,(k%2?1:-1)*1.5,r(11,18),-(1.56-k*.09),0)),
  rep(10,k=>{const a=k*.628;return plu(cos(a)*1.9,y-.5,sin(a)*1.9,r(7,10),cos(a)*.34,0);}),
  U([[-6,y+5,0],[-15,y+9.4,0],[-25,y+10.4,0]],t=>1.5*(1-t)+.1,M.gFerro,{n:14,s:6,z:.6})];
 return[haste(-58,y+1,1.75,M.madeira),G(ca,[0,-y*.38,0],[0,0,0],1.38),
  pende([-1.6,y-10,0],-.55,rep(3,k=>pena(r(24,29),-.28+k*.3,M.pena,3,.05*k))),pende([1.8,y-10,0],.28,rep(4,k=>pena(r(28,36),-.25+k*.17,M.pena,3,.06*(k-1)))),
  enr(2.2,2,y-15,y-5,5,M.couro),enr(1.98,1.9,10,46,12,M.couro),enr(1.95,2,-50,-10,13,M.couro),[48,8,-8,-51].map(k=>cinta(k,1.95,2.2,M.gFerro)),
  L([[0,-6],[1.2,-5.6],[2.7,-2.6],[2.2,-1.2],[1.6,0],[1.8,1.6]],M.ferro,[0,-57,0],[0,0,0],1.3,{n:7})];},-14,[14,50]);

/* ---- peças que se repetem nos ícones, nunca iguais duas vezes ---- */
const punho=(y0,y1,R,a,n,an,k=3)=>[enr(R,R*.94,y0,y1,n,a),rep(k,(i,t)=>cinta(y0+(y1-y0)*(.04+.92*t),R*1.03,1.5,an))];
/* lâmina reta de dois fios com nervuras: cada canela é uma aresta de verdade */
const nervura=(len,xs,a,z,y0=1)=>xs.map(x=>rep(2,l=>U([[x,y0,(l?-1:1)*z],[x*.8,len*.5,(l?-1:1)*z*.86],[x*.12,len*.93,(l?-1:1)*z*.28]],t=>.2*(1-.5*t),a,{n:12,s:4})));
const cruz=(i,T,a,y,o={})=>{const[j,T2]=espelha(i,T);return folha(j,T2,{th:2.2,b:.42,eb:.4,mo:[.3,.72],am:o.am,a2:o.a2,...o},a,[0,y,0]);};
const losango=(y,w,h,a,g,z=1.5)=>[folha([0,-h],[[[w,0]],[[0,h]],[[-w,0]],[[0,-h]]],{th:z*2,b:.45,eb:.4},a,[0,y,0]),rep(2,l=>joia([0,y,(l?-1:1)*z*.82],[w*.5,h*.56,.9],g))];

/* Nauriel: punhal negro que cabe na manga, farpas na base e uma ametista que ninguém vendeu. */
arma('estilete','Nauriel',()=>{const g=gema(0x4a1a86,0x6a2cb0),[i,T]=espelha([0,0],[[[1.9,.4]],[[2.5,3],[3.3,3.9]],[[2.1,4.6]],[[2.3,6.6],[3.1,7.7]],[[1.8,8.2]],[[1.75,9.4]],[[0,11.5]]]),[j,Q]=espelha([0,-1.6],[[[1.4,-1.3]],[[3.4,-.5],[5,-.9]],[[5.4,-2.4]],[[6,-.7]],[[8.2,-.4]],[[6.6,.5]],[[7.4,2.2]],[[5.4,1]],[[3.2,1.3],[1.5,2]],[[0,2.8]]]);
 return[K({len:27,w:t=>1.95*Math.pow(max(0,1-t),.8),th:.62,su:.5,nk:.25},M.aco),nervura(26,[-.55,.55],M.negro,.58),folha(i,T,{th:1.5,b:.35,mo:[.3,.8]},M.gNegro),folha(j,Q,{th:1.7,b:.4,eb:.35},M.gNegro),rep(2,l=>joia([0,.4,(l?-1:1)*1],[.5,.8,.4],g)),
  enr(1.12,1,-9.4,-1.2,9,M.couroN),[-1.6,-9.2].map(y=>cinta(y,1.1,.9,M.gNegro)),
  folha([0,-16.2],espelha([0,-16.2],[[[1.3,-14.6]],[[2.9,-14.4]],[[2.2,-12.9]],[[2.5,-11]],[[1.2,-10.4]],[[0,-9.4]]])[1],{th:1.7,b:.4,eb:.4},M.gNegro),rep(2,l=>joia([0,-12.7,(l?-1:1)*.75],[1.15,1.6,.8],g))];},-4.6,0);

/* Sarnath: areia. Folha larga com ondas lavradas, degrau no dorso, concha de corda. */
arma('sabre','Sarnath',()=>{const g=gema(0xb85408,0xd87418);return[
  folha([1.9,0],[['f',[3.6,12],[5.6,27],[6.4,40],[4.6,54],[0,66],[-7.4,76]],[[-3.9,64],[-2.4,54]],[[-4.2,52.6]],[[-1.4,45],[-.2,32],[-.7,18],[-2.3,8]],[[-3.3,6.6]],[[-1.9,4]],[[-1.9,0]],[[1.9,0]]],{th:.95,fio:1.5,b:.35,mo:[.3,.7],nk:.28,af:M.gAreia,am:M.ouro},M.gAreia),
  /* a concha: voltas de corda grossa, como ninho */
  G([L([[1.2,1.8],[3.2,1.9],[5.2,.9],[6.9,-1],[7.9,-3.4],[8.1,-4.6],[7.4,-4.8],[6.2,-2.4],[4,-.4],[1.2,.2]],M.gAreia,[0,0,0],[0,0,0],1,{n:26}),rep(5,k=>O([3.1,4.9,6.4,7.5,8.1][k],.62,M.ouro,[0,[1.8,.9,-.7,-2.7,-4.5][k],0],[PI/2+.05*(k%2?1:-1),.04*k,0]))],[0,1.4,0],[0,0,-.16],[1,1,.74]),
  punho(-13,-1,1.35,M.couro,7,M.ouro,4),L([[0,-4.6],[1,-4.3],[2.2,-3],[2.9,-.9],[2.1,.4],[1.6,1.6]],M.gOuro,[0,-13.4,0],[0,0,0],[1.1,1,.8],{n:14}),folha([-1,-.5],[[[3,-2.6],[4.6,-5]],[[3.4,-4.8],[1,-4.2]],[[-1,-.5]]],{th:1.4,b:.4},M.gOuro,[0,-12.6,0]),rep(2,l=>joia([0,-14.9,(l?-1:1)*1.9],[.95,.95,.6],g)),
  U([[2.4,-15,0],[6.2,-12,.6],[7.2,-7,.4],[5.6,-3,0]],.34,M.ouro,{n:16,s:5}),
  pende([4.4,-12.4,0],0,trapo(13,3,M.panoO,.3,1.3)),pende([6.4,-1,0],.9,trapo(19,5,M.panoO,.45,1.6)),pende([-5,-1,0],-.4,trapo(9,3,M.panoO,.5,1.2))];},-5.4,0);

/* Ukhârz: o gancho. Meia volta de ferro velho, fio por fora e por dentro. */
arma('khopesh','Ukhârz',()=>{const P=[[0,4],[3.6,13],[10,21],[15.4,31],[14.6,43],[6.6,52],[-5,54.6],[-15.5,49]],w=t=>t<.1?3+t*30:6.2*Math.pow(max(0,1-t),.7)+.3;
 return[fita(P,w,t=>w(t)*.82,{th:1.5,fio:1.35,b:.5,mo:[.5,.66],nk:.4,n:15,fi:1,af:M.ferro,am:M.fio},M.gFerro),folha([0,1],[[[4.2,2.6]],[[2.8,6]],[[3.4,8.4]],[[-1.4,8]],[[-2.4,5]],[[-4.4,2.8]],[[0,1]]],{th:2,b:.5,eb:.5},M.gFerro),
  L([[1.6,-2.4],[3,-2.2],[3.5,-.9],[3.1,0],[3.6,1],[3.1,2.4],[1.6,2.6]],M.gFerro,[0,0,0],[0,0,0],[1,1,.82],{n:10}),rep(7,k=>esp(.7,1.9,M.ferro,[cos(k*.9)*3.1,k%2?1:-1,sin(k*.9)*2.6],[cos(k*.9),k%2?.6:-.3,sin(k*.9)],4)),
  enr(1.75,1.45,-22,-2,10,M.couro),enr(1.85,1.7,-9,-3.5,4,M.trapoC),
  /* pomo em caveira roída */
  S(2.5,M.gFerro,[0,-24,0],[0,0,0],[1,1.15,.95],16),rep(4,k=>esp(.8,2.6,M.ferro,[cos(k*1.57+.5)*1.7,-25,sin(k*1.57+.5)*1.6],[cos(k*1.57+.5),-.9,sin(k*1.57+.5)],4)),rep(2,l=>S(.6,M.negro,[1.9,-23.6,(l?-1:1)*1],[0,0,0],1,8)),
  pende([1.4,-7,0],.5,trapo(11,4,M.trapoC,.45,1.2))];},-10,0);

/* Rugl: aço escuro de muitas canelas, cruz de pontas em trevo, pomo com a estrela da forja. */
arma('espadaArmar','Espada de armar',()=>{const[i,T]=espelha([0,0],[[[2.6,.4]],[[3.1,7]],[[3.9,8.4]],[[3,10.4]],[[2.8,13]],[[1.6,15.4]],[[0,19]]]);return[
  K({len:78,w:t=>3*(1-.5*t)*(t>.86?Math.pow(max(0,1-(t-.86)/.14),.8):1),th:.62,su:.0,nk:.35},M.aco),nervura(76,[-1.25,-.45,.45,1.25],M.negro,.56,12),folha(i,T,{th:1.5,b:.4,mo:[.35,.7]},M.gNegro),
  cruz([0,-2.6],[[[2.2,-.9]],[[5,-.7],[8,-.9]],[[8.9,-2.2]],[[9.9,-1]],[[12.2,.1]],[[9.9,1.2]],[[8.9,2.4]],[[8,1],[5,.9]],[[2.2,1.3]],[[0,3.4]]],M.gAco,0),losango(.2,2,2.6,M.gAco,M.negro,1.4),
  enr(1.25,1.15,-12.6,-1.4,7,M.couroA),[-2,-5.6,-9.2,-12.6].map(y=>cinta(y,1.26,1,M.aco)),
  O(2.9,.55,M.gAco,[0,-16.6,0]),O(2.1,.3,M.aco,[0,-16.6,0]),folha([0,2.3],rep(8,k=>{const a=PI/2-(k+1)*PI/4,b=a+PI/8;return[[.75*cos(b),.75*sin(b)],[2.3*cos(a),2.3*sin(a)]];}).flatMap(([a,b])=>[[a],[b]]),{th:1,b:.3},M.aco,[0,-16.6,0]),folha([0,-23],[[[1,-19.6]],[[-1,-19.6]],[[0,-23]]],{th:1.2,b:.4},M.gAco),rep(2,l=>esp(.6,1.8,M.aco,[(l?-1:1)*3.1,-16.6,0],[l?-1:1,0,0],4))];},-5.6,0);

/* Arco de Ukhumar: recurvo, placas douradas em escama, duas cordas. */
arma('arcoComposto','Arco composto',()=>{const P=rep(19,(i,t)=>{const y=(t-.5)*2,a=abs(y);return[-15*(1-Math.pow(a,2.4))+(a<.16?3.5*(1-a/.16):0)+7*Math.pow(a,9),y*50,0];}),pt=new THREE.CatmullRomCurve3(P.map(v=>V(...v))),pd=(a,b,n=7)=>rep(n,(i,t)=>pt.getPoint(a+(b-a)*t).toArray());
 return[U(P,t=>2*(.42+.62*sin(PI*t)),M.gMadeira,{n:80,z:.75,s:12}),
  rep(2,l=>{const a=l?.60:.20,b=l?.80:.40;return[U(pd(a,b),t=>2.5*(.84+.22*sin(PI*t))+.25*sin(t*22),M.gOuro,{n:40,z:.84,s:12}),rep(7,k=>{const p=pt.getPoint(a+(b-a)*(k+.5)/7),g=pt.getTangent(a+(b-a)*(k+.5)/7);return esp(.8,2.5,M.ouro,[p.x-2,p.y,0],[-.8+g.x*(l?1:-1)*.8,g.y*(l?1:-1)*.8,0],4);}),[a,b].map(t=>{const p=pt.getPoint(t);return S(2.5,M.gOuro,[p.x,p.y,0],[0,0,0],[1.05,.45,.85],14);})];}),
  U(pd(.43,.57),t=>2.2+.25*sin(t*28),M.trapoC,{n:30,z:.86,s:10}),[.09,.17,.83,.91].map(t=>{const p=pd(t-.014,t+.014,3);return U(p,u=>1.55+.2*sin(u*19),M.panoV,{n:12,z:.85,s:8});}),
  rep(2,l=>{const d=l?-1:1;return[U([[6.4,d*48,0],[8.4,d*52,0],[7.4,d*55.5,0]],t=>1.2*(1-t*.6),M.gOuro,{n:10,s:6}),esp(.7,3.6,M.gOuro,[7,d*50,0],[.9,d*.5,0],4)];}),
  U([[pt.getPoint(.13).x+1,pt.getPoint(.13).y,0],[3.4,0,0],[pt.getPoint(.87).x+1,pt.getPoint(.87).y,0]],.13,M.panoV,{n:12,s:3,k:0})];},0,0);

/* Aeglos: sete asas que se abrem para o alto; a sétima apanhou mais. */
arma('maca','Aeglos',()=>[haste(-36,26,1.45,M.madeira),L([[1.6,2],[3,2.6],[2.8,4.4],[3.4,6],[3.1,22],[3.7,24],[2.7,27],[1.2,28.6],[0,29]],M.gFerro,[0,0,0],[0,0,0],1,{n:14}),
  rep(7,k=>{const g=k===6,q=g?.82:1;return G(folha([2.4,5],[[[4.2,4.4]],[[4.8,7]],['f',[5,13],[7,20],[11*q,26*(g?.95:1)]],[[9.4*q,26.4]],['f',[6.8,26.6],[5,31]],[[2.4,30]],[[2.4,5]]],{th:1.9,fio:1.1,b:.5,nk:g?1.1:.3,af:g?M.fio:M.ferro},M.gFerro),[0,-3,0],[0,k*PI*2/7,0]);}),
  punho(-33,-1,1.62,M.couro,15,M.gFerro,5),L([[0,-5.6],[1.2,-5.2],[3.3,-2.4],[2.4,-1.4],[2.9,-.2],[1.6,1]],M.ferro,[0,-35,0],[0,0,0],1,{n:7}),rep(7,k=>esp(.6,1.9,M.ferro,[cos(k*.9)*2.6,-37,sin(k*.9)*2.6],[cos(k*.9),-.5,sin(k*.9)],4))],-22,0);

/* Aurelia: duas mãos, aço claro e cansado, três pedras de gelo. */
arma('espadaLonga','Espada longa',()=>{const g=gema(0x3a86a8,0x7cc4dc),[i,T]=espelha([0,0],[[[3,.3]],[[2.9,8],[2.7,14]],[[3.5,15.4]],[[2.4,17]],[[1.7,23],[1.1,27]],[[0,32]]]);return[
  K({len:92,w:t=>3.3*(1-.62*t)*(t>.9?Math.pow(max(0,1-(t-.9)/.1),.7):1),th:.66,su:.88,nk:.4},M.claro),folha(i,T,{th:1.4,b:.35,mo:[.3,.75]},M.gAco),
  cruz([0,-2],[[[2.6,-1]],[[8,-.5],[12,-.2]],[[14.4,-1.9]],[[15,.6]],[[13.9,2.6]],[[11.5,1.4],[7,1.1]],[[2.6,1.5]],[[0,3]]],M.gAco,0,{th:1.9}),losango(.3,2.6,3.2,M.gAco,g,1.4),
  enr(1.35,1.15,-24,-1.6,14,M.couro),[-2,-13,-24].map(y=>cinta(y,1.34,1.3,M.gAco)),folha([0,-34.5],espelha([0,-34.5],[[[1.4,-32]],[[2.7,-31.4]],[[2.1,-28.6]],[[3,-26.6]],[[1.3,-26]],[[0,-24.6]]])[1],{th:2,b:.45,eb:.4},M.gAco),rep(2,l=>joia([0,-29.4,(l?-1:1)*.85],[1,2.6,.9],g))];},-6,[-20,-12]);

/* bola e corrente: a Estrela tem corrente curta, bola cheia de pontas iguais */
const bola=(R,n,l,a,a2)=>[S(R,a,[0,0,0],[0,0,0],1,26),rep(n,k=>{const y=1-2*(k+.5)/n,q=Math.sqrt(1-y*y),w=k*2.39996,d=[cos(w)*q,y,sin(w)*q];return esp(R*.17,l,a2,d.map(v=>v*R*.94),d,5);})];
arma('estrela','Estrela da manhã',()=>[haste(-32,14,1.5,M.madeira),enr(1.68,1.62,-30,-10,12,M.couro),enr(1.7,1.6,-2,6,4,M.couro),[-31,-9.4,-2.6,6.6,12].map(y=>cinta(y,1.68,2,M.gFerro)),O(2.1,.5,M.ferro,[0,16.4,0],[0,0,0],1),L([[0,-5],[1,-4.6],[2.9,-2],[2.2,-.8],[1.7,.6]],M.ferro,[0,-32,0],[0,0,0],1,{n:8}),rep(5,k=>esp(.6,1.8,M.ferro,[cos(k*1.257)*2.3,-34,sin(k*1.257)*2.3],[cos(k*1.257),-.5,sin(k*1.257)],4)),
  pende([1.2,16,0],.50,corrente(17,1.15,M.ferro),O(1.5,.42,M.ferro,[0,-18,0],[0,0,0]),G(bola(6.4,26,2.6,M.gFerro,M.ferro),[0,-25.4,0])),
  pende([-1.6,15,0],-.42,corrente(12,1,M.ferro),G(trapo(14,4,M.panoM,.35,1.5),[0,-12,0]))],-20,0);

/* Alderthain: o mangual do celeiro. Cabo de eira, argola larga, bola de costelas com quatro cravos compridos. */
arma('mangual','Alderthain',()=>[haste(-50,10,1.75,M.crua),U([[0,-50,0],[.5,-30,0],[-.4,-14,0],[.3,2,0],[0,10,0]],t=>1.85+.18*sin(t*31),M.madeira,{n:30,s:9,z:.86}),enr(2.05,1.9,-8,8,7,M.couroN),[-48,-28,-9,0,9].map(y=>cinta(y,1.95,2.4,M.gFerro)),L([[1.8,8],[3.3,9.4],[3.6,12],[2.5,14.6],[1.2,16]],M.gFerro,[0,0,0],[0,0,0],1,{n:12}),O(3,.62,M.ferro,[0,18.4,0]),
  L([[0,-5.6],[1.6,-5.2],[3.4,-2.6],[2.9,-.6],[2.2,1]],M.gFerro,[0,-50,0],[0,0,0],1,{n:10}),
  pende([1.8,19,0],.42,corrente(25,1.4,M.ferro),O(2.9,.6,M.ferro,[0,-27.6,0],[0,0,0]),L([[0,2.6],[1.8,2.2],[2.8,0],[3.4,-1]],M.gFerro,[0,-31,0],[0,0,0],1,{n:10}),
   G([S(7.6,M.gFerro,[0,0,0],[0,0,0],1,28),rep(4,k=>O(7.6,.55,M.ferro,[0,0,0],[0,k*PI/4,0])),O(7.7,.6,M.ferro,[0,0,0],[PI/2,0,0]),rep(4,k=>esp(1.5,6.4,M.ferro,[cos(k*PI/2)*7,0,sin(k*PI/2)*7],[cos(k*PI/2),0,sin(k*PI/2)],4)),esp(1.3,4.6,M.ferro,[0,-7,0],[0,-1,0],4),rep(16,k=>{const w=(k%8)*PI/4+PI/8,y=k<8?.55:-.55,q=Math.sqrt(1-y*y),d=[cos(w)*q,y,sin(w)*q];return esp(1,3.2,M.ferro,d.map(v=>v*7.2),d,4);})],[0,-38.8,0])),
  pende([-2.2,18.4,0],-.40,corrente(21,1.3,M.ferro),O(1.6,.4,M.panoM,[0,-21,0],[PI/2,0,0]),G(trapo(18,5,M.panoM,.34,1.8),[0,-21,0]))],-34,[-18,-4]);

/* Glaive de Ukhumar: crescente inteiro, asa atrás, argola e pano preto. */
arma('glaive','Glaive',()=>[haste(-88,76,1.45,M.madeira),
  folha([1,70],[[[4,71],[7,68],[10,60]],[[13.4,45]],['f',[20.6,57],[24.6,73],[23.6,91],[16,106],[7,113.6]],[[11.4,103],[12,93],[9.4,86.6],[4.6,84.6]],[[1,84]],[[1,70]]],{th:1.7,fio:2,b:.5,mo:[.5,.7],nk:.45},M.gFerro),
  folha([-1,82.6],[[[-5,85],[-10,88],[-18,89.6]],[[-12.6,84.6]],[[-13.4,81]],[[-9,82]],[[-8,77.6]],[[-4.8,79.4],[-1,76]],[[-1,82.6]]],{th:1.4,b:.5},M.gFerro),
  L([[1.6,58],[2.5,59],[2.2,63],[2.8,65],[2.4,70],[2.8,84],[2,87],[1.9,88.4],[2.5,89.4],[1,92],[0,97]],M.gFerro,[0,0,0],[0,0,0],1,{n:10}),rep(4,k=>S(.6,M.fio,[7+k*2.6,74+k*(k%2?4:2),.8],[0,0,0],[1,1,1],8)),
  O(3.6,.65,M.gFerro,[-5.4,66,0]),enr(1.72,1.62,40,57,7,M.couroN),enr(1.62,1.62,-24,8,12,M.couro),[58,39,9,-25].map(y=>cinta(y,1.6,2.2,M.gFerro)),L([[0,-8],[1.4,-4],[1.8,-1],[1.6,2]],M.ferro,[0,-88,0],[0,0,0],1,{n:8}),
  pende([-6,63,0],-.62,O(.9,.5,M.panoN,[0,-1,0],[PI/2,0,0]),trapo(34,7,M.panoN,.38,2.1))],-14,[18,58]);

/* Martelo de guerra: bloco lavrado de face quadrada, bico atrás. */
arma('marteloGuerra','Martelo de guerra',()=>{const y=27,q=(x,w,h,d,a,b=.6)=>X([[-h/2,-d/2],[h/2,-d/2],[h/2,d/2],[-h/2,d/2]],w,a,[x,y,0],[PI/2,PI/2,0],1,{b});
 return[haste(-46,y-4,1.75,M.madeira),q(4.2,17,10.4,9,M.gFerro),q(16,5.6,13,11.4,M.ferro,1),q(19.2,1.6,11.4,9.8,M.fio,.5),q(11.6,2.2,11.8,10.3,M.ferro),q(-3.4,2.4,12.4,10.6,M.gFerro),rep(8,k=>S(.55,M.fio,[k<4?11.6:-3.4,y-4+(k%4)*2.6,5.3],[0,0,0],1,7)),rep(8,k=>S(.55,M.fio,[k<4?11.6:-3.4,y-4+(k%4)*2.6,-5.3],[0,0,0],1,7)),
  U([[-4,y+.6,0],[-10,y+2.4,0],[-17,y+1.4,0],[-25,y-4.4,0]],t=>5.2*Math.pow(1-t,.8)+.1,M.gFerro,{n:26,s:4,z:.72}),rep(2,l=>U([[-4,y+5,0],[-11,y+6.4,0],[-18,y+3.6,0],[-25,y-4.4,0]],.35,M.fio,{n:16,s:4})),
  cone(2,5,M.ferro,[4,y+4.6,0],[0,0,0],6),L([[1.8,-9],[3.1,-8.4],[2.6,-7],[3.4,-3],[3.2,0]],M.gFerro,[0,y-4,0],[0,0,0],1,{n:12}),
  enr(2,1.9,-40,-14,13,M.couro),rep(5,k=>cinta(-41+k*13.2,1.95,2.6,M.gFerro)),L([[0,-6],[1.6,-5.6],[3.6,-2.6],[2.6,-1],[2.1,1]],M.gFerro,[0,-46,0],[0,0,0],1,{n:7}),pende([2.4,y-12,1.4],0,corrente(9,1,M.ferro))];},-28,[-14,2]);

/* Derradeira: arco de madeira escura, lavrado, punho verde. */
arma('arcoLongo','Arco longo',()=>{const P=rep(21,(i,t)=>{const y=(t-.5)*2,a=abs(y);return[-24*(1-Math.pow(a,1.75))+(a<.2?5*Math.pow(1-a/.2,2):0)+4*Math.pow(a,12),y*92,0];}),pt=new THREE.CatmullRomCurve3(P.map(v=>V(...v))),pd=(a,b,n=7)=>rep(n,(i,t)=>pt.getPoint(a+(b-a)*t).toArray());
 return[U(P,t=>2.35*(.34+.7*Math.pow(sin(PI*t),.7)),M.gMadeira,{n:110,z:.72,s:12}),rep(2,l=>U(pd(l?.58:.08,l?.92:.42,9).map(([x,y])=>[x-1.5,y,0]),t=>.34+.14*sin(t*60),M.aco,{n:50,s:4})),
  U(pd(.45,.55),t=>2.5+.22*sin(t*40),mt('pano',0x1c3018,0x12200f,0x090f07,{r:1,b:.5}),{n:34,z:.9,s:10}),[.43,.57].map(t=>U(pd(t-.018,t+.018,3),u=>2.55+.2*sin(u*20),M.trapoC,{n:12,z:.88,s:9})),[.2,.33,.67,.8].map(t=>U(pd(t-.006,t+.006,3),2,M.gAco,{n:6,z:.85,s:9})),
  rep(2,l=>{const d=l?-1:1;return[U([[3,d*89,0],[4.6,d*93,0],[3.6,d*97.6,0]],t=>1.5*(1-t*.5),M.gAco,{n:12,s:7}),esp(.7,3.6,M.gAco,[4,d*93,0],[1,d*.5,0],4),esp(.6,3,M.gAco,[3.6,d*96,0],[-1,d*.6,0],4)];})];},0,0);

/* Auberon: o sol na ponta do cabo. */
arma('macaGuerra','Auberon',()=>{const y=27,R=10.4,raios=folha([R*.86,0],rep(24,k=>{const a=-(k+1)*PI/12,b=a+PI/24;return[[[cos(b)*R*.5,sin(b)*R*.5]],[[cos(a)*R*.86,sin(a)*R*.86]]];}).flat(),{th:11.6,b:.5,eb:.86,st:3},M.ouro,[0,y,0]);
 const botao=(a,s)=>G(L([[0,7.4],[1.2,7.2],[1.8,6.4],[3.6,6],[4,5],[3.5,4.2],[3.6,2.2],[4.3,1.6],[4.3,.6],[3.2,0],[2.8,-2]],M.gOuro,[0,R-1,0],[0,0,0],s,{n:18}),[0,y,0],[0,0,a]);
 return[haste(-40,y-8,1.6,M.madeira),S(R,M.gOuro,[0,y,0],[0,0,0],[1,1,.56],30),raios,rep(2,l=>[O(4.6,.5,M.ouro,[0,y,(l?-1:1)*5.1]),O(2.6,.45,M.ouro,[0,y,(l?-1:1)*5.9]),S(1.7,M.ouro,[0,y,(l?-1:1)*5.8],[0,0,0],1,12),O(9.2,.4,M.ouro,[0,y,(l?-1:1)*2.5])]),
  [PI/4,-PI/4,PI*3/4,-PI*3/4].map(a=>botao(a,1)),[0,PI/2,-PI/2].map(a=>botao(a,.52)),L([[1.8,-7],[3.6,-6.4],[3,-5],[3.8,-2],[3.2,0],[4.4,2]],M.gOuro,[0,y-10.6,0],[0,0,0],1,{n:16}),
  enr(1.85,1.75,-34,8,16,M.couro),[-34,-20,-6,8].map(k=>cinta(k,1.8,2.2,M.bronze)),pende([1.9,7,0],0,corrente(8,.8,M.bronze)),pende([-1.9,-6,0],0,corrente(6,.8,M.bronze)),L([[0,-9],[1,-8.6],[1.7,-7],[3.6,-4.4],[3.2,-3],[2.2,-1.6],[2.8,0],[1.8,1.4]],M.gOuro,[0,-38,0],[0,0,0],1,{n:16})];},-26,0);

/* Machado de guerra: duas folhas que não combinam. */
arma('machado','Machado de guerra',()=>{const y=22;return[haste(-42,y+4,1.7,M.madeira),
  folha([1,y-4.4],[[[6,y-4.8],[9.6,y-8.6],[11.4,y-14.4]],[[14,y-15]],['f',[17.6,y-6],[18,y+4],[14.6,y+15]],[[10.6,y+9],[6,y+5.4]],[[1,y+5]],[[1,y-4.4]]],{th:2,fio:2,b:.5,mo:[.55,.7],nk:.5},M.gFerro),
  folha([-1,y+4.4],[[[-6,y+4.4],[-9.6,y+6]],['f',[-13.6,y+1],[-14,y-5],[-11.4,y-12]],[[-7.6,y-7.4],[-5,y-4.6]],[[-1,y-4.2]],[[-1,y+4.4]]],{th:1.8,fio:1.5,b:.5,mo:[.5,.7],nk:.9},M.gFerro),
  losango(y,4.2,7,M.gAco,M.negro,2),L([[2,0],[2.9,.6],[2.4,2],[2.8,3],[1,5],[0,9.4]],M.ferro,[0,y+5,0],[0,0,0],1,{n:8}),
  rep(3,k=>U([[-1.9,y-5-k*3,1.2],[0,y-7-k*3,2],[1.9,y-9-k*3,1.2],[0,y-10-k*3,-1.9],[-1.9,y-11-k*3,1.2]],.6,M.couroN,{n:14,s:5})),enr(2,1.9,-36,-12,12,M.couro),enr(2,1.85,y-17,y-6,4,M.couroN),[-11,-37].map(k=>cinta(k,1.95,2,M.couro)),
  L([[0,-7],[2.6,-6.6],[3.8,-5.2],[2.8,-2],[2,1]],M.gFerro,[0,-41,0],[0,0,0],1,{n:9}),rep(6,k=>esp(.7,2.6,M.ferro,[cos(k*1.05)*2.6,-42,sin(k*1.05)*2.6],[cos(k*1.05),.5,sin(k*1.05)],4))];},-22,[-10,6]);

/* estrela de pontas, para as costas da alabarda e da partasana */
const pontas=(x,y,L_,a,th=1.5)=>{const n=L_.length,P=L_.flatMap(([w,l],k)=>{const[w2]=L_[(k+1)%n],mw=(w+(w2+(w2>w?-2*PI:0)))/2;return[[x+cos(w)*l,y+sin(w)*l],[x+cos(mw)*2,y+sin(mw)*2]];});return folha(P[0],[...P.slice(1).map(p=>[p]),[P[0]]],{th,b:.55,eb:.3},a);};
/* Gondrath: crescente lavrado, estrela atrás, lança em cima, pano azul. */
arma('alabarda','Gondrath',()=>[haste(-92,70,1.4,M.madeira),
  folha([1,72],[[[4,72.6],[7.4,70],[8.4,64],[6.4,56]],[[4.4,50.6]],['f',[14,57],[20,68],[21.6,80],[20.4,91]],[[16.4,83.6],[11,80.4],[5,81]],[[1,81.4]],[[1,72]]],{th:1.6,fio:1.9,b:.45,mo:[.5,.7],nk:.5},M.gAco),
  pontas(-9,79,[[2.5,10.5],[1.45,6.6],[.1,7.5],[-1.9,6.6],[-2.75,7.4]],M.aco),folha([0,88],espelha([0,88],[[[1.6,89]],[[4.6,93]],[[2.4,94.4]],['f',[2.2,102],[1.2,112]],['f',[0,124]]])[1],{th:1.7,fio:1,b:.4},M.claro),
  L([[1.6,58],[2.6,59],[2.1,61],[2.5,70],[2.7,82],[2.2,86],[3.1,88],[2.2,90],[1.2,94]],M.gAco,[0,0,0],[0,0,0],1,{n:10}),enr(1.65,1.6,46,57,5,M.panoA),enr(1.58,1.58,-40,40,26,M.couro),[58,44,-2,-41].map(y=>cinta(y,1.58,2,M.gAco)),L([[0,-9],[1.4,-4],[1.8,-1],[1.6,2]],M.aco,[0,-92,0],[0,0,0],1,{n:8}),
  pende([1.2,55,0],.25,trapo(31,5,M.panoA,.26,2))],-14,[18,60]);

/* Machado de Hrafnvik: a folha redonda, larga e fina; duas penas e uma tira. */
arma('machadoDanes','Machado dinamarquês',()=>{const y=60;return[haste(-62,y+6,1.6,M.crua),
  folha([1,y-3.6],[[[6,y-4.6],[9,y-9],[9.6,y-16],[7,y-25]],[[8.6,y-29.6]],['f',[18.4,y-22],[24.6,y-8],[24.4,y+7],[17,y+22]],[[13.6,y+13],[9,y+6.6]],[[1,y+5]],[[1,y-3.6]]],{th:1.5,fio:2.3,b:.45,mo:[.6,.68],nk:.6},M.gAco),
  folha([-1,y+4.6],[[[-5,y+5.4],[-12,y+7],[-21,y+5.4]],[[-12,y+2.6],[-9,y-.4]],[[-8.4,y-3.4]],[[-5,y-2.4],[-1,y-5]],[[-1,y+4.6]]],{th:1.9,b:.5,mo:[.4,.75]},M.gAco),
  L([[2,-7],[3,-6],[2.6,-3],[3.4,-1],[3.2,4],[2.7,6]],M.gAco,[0,y,0],[0,0,0],1,{n:12}),C(1.9,2,2,M.crua,[0,y+7,0]),folha([0,y-22],[[[1.5,y-16]],[[1.3,y-5]],[[-1.3,y-5]],[[-1.5,y-16]],[[0,y-22]]],{th:4.2,b:.4,eb:.7},M.gAco),
  enr(1.85,1.75,8,26,8,M.couroN),enr(1.8,1.7,-58,-24,15,M.couro),[27,7,-23,-59].map(k=>cinta(k,1.7,2,M.gFerro)),
  pende([1.8,y-8,1],.25,U([[0,0,0],[.9,-12,0],[-.4,-22,0],[1.2,-30,0]],t=>.42-.2*t,M.couroN,{n:14,s:4})),pende([1.8,18,0],.2,pena(24,-.16,M.pena,2.4),pena(19,.34,M.pena,2.1,.08),U([[0,0,0],[0,-3,0]],.5,M.couroN,{n:4,s:5})),L([[0,-5],[1.8,-4.4],[2.6,-2],[1.8,1]],M.gFerro,[0,-62,0],[0,0,0],1,{n:8})];},-24,[-6,18]);

/* Lethang: corpo ornado, manivela de lado, virote de cabeça grossa. */
arma('besta','Lethang',()=>{const k=1.3;return[
  X([[-2.4,40],[2.4,40],[2.9,20],[2.6,2],[3.2,-10],[4.6,-20],[5,-34],[4,-50],[-4,-50],[-5,-34],[-4.6,-20],[-3.2,-10],[-2.6,2],[-2.9,20]],6.4,M.gMadeira,[0,0,0],[0,0,0],1,{b:1.3,c:1}),
  /* coronha curva que desce para o ombro */U([[0,-30,0],[0,-42,-1.6],[0,-52,-6],[0,-57,-12]],t=>4.6+1.2*t-(t>.93?(t-.93)*26:0),M.gMadeira,{n:22,s:12,z:.9}),[-31,-39].map((y,i)=>U([[0,y,-.3-i*.8],[0,y-3,-.7-i*1.2]],t=>5.3+.25*sin(t*12),M.gFerro,{n:8,s:12,z:.9})),
  rep(2,l=>U([[(l?-1:1)*1.5,-8,3.5],[(l?-1:1)*1.5,16,3.6],[(l?-1:1)*1.3,40,3.4]],.62,M.couro,{n:14,s:5})),folha([-3.6,26],[[[3.6,26]],[[4.4,32]],[[3,42]],[[-3,42]],[[-4.4,32]],[[-3.6,26]]],{th:8.2,b:.6,eb:.8},M.gFerro),
  /* arco de aço em chifre, pontas viradas */
  rep(2,l=>{const d=l?-1:1;return[U([[0,37,0],[d*12,39,0],[d*26,35,0],[d*36,24,0],[d*41,14,0],[d*46,13,0]],t=>2.9*(1-.62*t)+.18*sin(t*50),M.gFerro,{n:44,s:8,z:.8}),[.3,.55,.8].map(t=>esp(.9,3,M.ferro,[d*(8+t*34),38.6-20*t*t,0],[d*.5,1,0],4)),esp(1,5,M.ferro,[d*42,13.6,0],[d*.6,1,0],4),esp(1,4,M.ferro,[d*5,41,0],[d*.3,1,0],4)];}),
  U([[-45,13.4,1],[0,-3,3.6],[45,13.4,1]],.36,M.trapoC,{k:0,n:30,s:5}),C(1.9,1.9,2.6,M.osso,[0,-3.6,3.6]),
  /* virote grosso */
  C(.75,.75,44,M.crua,[0,20,4.4],[0,0,0],1,10),L([[.8,-7],[2,-6],[2.2,-4.4],[1.4,-3.4],[2.7,0],[2.4,3],[0,12]],M.aco,[0,47,4.4],[0,0,0],1,{n:9}),
  /* sarilho: disco, braço e punho, do lado direito */
  G([C(5,5,1.6,M.gFerro,[0,0,0],[PI/2,0,0]),O(5,.6,M.ferro,[0,0,.5]),S(1.5,M.ferro,[0,0,1.2],[0,0,0],1,10),U([[0,0,1.6],[4,-6,1.8],[7,-10,1.8]],.85,M.ferro,{n:8,s:6}),C(1.25,1.05,8,M.gFerro,[7,-10,5.6],[PI/2,0,0],1,10)],[4,-14,0],[0,PI/2,0]),
  C(1.1,1.5,14,M.aco,[-5,-9,0],[0,0,.1],1,10),esp(1.5,4,M.aco,[-5.7,-16,0],[-.1,-1,0],8),U([[0,-16,-3],[0,-22,-8],[0,-30,-8]],t=>.9-.3*t,M.ferro,{n:12,s:6})];},-34,[6,24]);

/* Ygrath: folha vazada de aço, guarda miúda, pano azul. */
arma('montanhaLanca','Ygrath',()=>{const[i,T]=espelha([0,82],[[[1.4,83]],[[2,87],[5.2,89.6]],[[7.6,88]],[[6.6,93]],[[8,96]],['f',[5.8,104],[3.6,120],[1.7,136]],['f',[0,149]]]);return[haste(-98,80,1.4,M.madeira),
  folha(i,T,{th:1.5,fio:1,b:.4,st:2.4,h:[[[1.1,92],[3.9,93.4],[3.1,101],[1.1,108]],[[-1.1,92],[-1.1,108],[-3.1,101],[-3.9,93.4]]]},M.gAco),U([[0,80,0],[0,112,0],[0,145,0]],t=>1.25*(1-t*.85),M.claro,{n:10,s:4,z:1}),rep(4,k=>esp(.5,2.4,M.aco,[(k%2?1:-1)*6,96+(k>>1)*7,0],[(k%2?1:-1),.5,0],4)),
  rep(2,l=>{const d=l?-1:1;return[U([[0,72,0],[d*5,73.4,0],[d*9,71,0],[d*11.6,73,0]],t=>1.1+.35*sin(t*19),M.gAco,{n:16,s:7}),S(1.3,M.gAco,[d*11.6,73,0],[0,0,0],1,10)];}),
  L([[1.6,46],[2.2,47],[1.9,50],[2,60],[2.7,62],[2.1,64],[2.3,70],[3.2,72],[2.2,74],[2.4,79],[1.6,83]],M.gAco,[0,0,0],[0,0,0],1,{n:12}),enr(1.6,1.6,-28,14,15,M.couroN),[15,-29,44].map(y=>cinta(y,1.55,2,M.gAco)),L([[0,-12],[1.5,-4],[1.9,-1],[1.6,2]],M.aco,[0,-98,0],[0,0,0],1,{n:8}),
  pende([1.4,64,0],.16,trapo(36,5,M.panoA,.24,2.3))];},-14,[18,66]);

/* Hildegrim: lança, estrela e meia-lua, com o pano vermelho da porta. */
arma('partasana','Hildegrim',()=>[haste(-98,70,1.5,M.madeira),
  folha([1,75],[[[6,74.6],[9,70],[9.4,64]],[[7,54]],['f',[14.6,61],[18.4,71],[19.6,80],[24,90],[31,98]],[[21,92.6],[14,86],[8,83.4]],[[1,83.4]],[[1,75]]],{th:1.5,fio:1.5,b:.45,mo:[.45,.7],nk:.4},M.gAco),
  pontas(-10,82,[[2.45,13.4],[.9,9.4],[-.75,7],[-2.3,10.4]],M.claro,1.4),folha([0,86],espelha([0,86],[[[1.8,87]],[[3.4,91],[7.4,97]],[[3.5,96.4]],['f',[3.5,104],[2.5,118],[1.3,130]],['f',[0,140]]])[1],{th:1.7,fio:1.2,b:.4,mo:[.3,.8]},M.claro),
  S(3.3,M.gAco,[0,79,0],[0,0,0],[1,1,.9],16),L([[1.7,62],[2.6,63],[2.1,65],[2.4,74],[2.6,84],[2,88]],M.gAco,[0,0,0],[0,0,0],1,{n:12}),enr(2.1,1.9,54,64,4,M.panoV),enr(1.7,1.66,-60,50,32,M.couroN),[52,20,-26,-61].map(y=>cinta(y,1.66,2.2,M.gAco)),enr(1.75,1.7,-70,-62,3,M.panoV),
  L([[0,-9],[1.3,-8],[2.4,-5],[2,-3],[2.5,-1],[1.7,2]],M.gOuro,[0,-98,0],[0,0,0],1,{n:12}),pende([1,60,0],.06,trapo(45,7,M.panoV,.34,2.6))],-10,[20,60]);

/* Caladhrim: nome em ouro na base, e só um dos fios gasto. */
arma('bispoEspada','Caladhrim',()=>{const g=gema(0x8e1408,0xc02c14),[i,T]=espelha([0,0],[[[3.5,.2]],[[3.3,9],[3,16]],[[2.1,20]],[[2.3,25]],[[1.1,28]],[[0,36]]]);return[
  K({len:84,w:t=>3.5*(1-.5*t)*(t>.84?Math.pow(max(0,1-(t-.84)/.16),.85):1),th:.7,su:.9},M.claro),
  /* o fio gasto: só o de +x */folha([3.36,3],[['f',[3.1,20],[2.7,40],[2.1,62]],[[2.5,40],[2.8,20]],[[3.36,3]]],{th:.5,fio:.3,b:.05,nk:.5},M.fio),folha(i,T,{th:1.5,b:.3,mo:[.3,.8],am:M.ouro},M.gOuro),
  cruz([0,-2.4],[[[3,-1.6]],[[8,-1.1]],[[10.6,-2.6]],[[12.6,-2.4]],[[12.6,2.8]],[[10.6,2.8]],[[8,1.5]],[[3,1.9]],[[0,3.6]]],M.gOuro,0,{th:2.4}),rep(2,l=>S(1.9,M.ouro,[0,.4,(l?-1:1)*.9],[0,0,0],[1,1,.6],14)),
  enr(1.3,1.2,-13,-1.6,7,M.couroA),rep(5,k=>cinta(-2-k*2.7,1.28,.8,M.ouro)),folha([0,-22],espelha([0,-22],[[[1.5,-19.6]],[[4,-18.6]],[[2.2,-16.6]],[[2.4,-14]],[[1.3,-13.4]],[[0,-12.8]]])[1],{th:2,b:.45,eb:.4},M.gOuro),rep(2,l=>joia([0,-17.5,(l?-1:1)*.9],[1.2,1.3,.9],g))];},-5.6,0);

/* Carnath: cento e catorze riscos no cabo, uma folha de barba comprida. */
arma('casteloMachado','Carnath',()=>{const y=46;return[haste(-62,y+5,1.75,M.crua),
  folha([1,y-3.8],[[[6,y-4.6],[10,y-8],[12,y-15]],[[12.4,y-20]],['f',[18.6,y-12],[22,y+1],[20,y+14],[14.6,y+22]],[[12.4,y+13]],[[10.4,y+13.6]],[[9.4,y+7.4],[5.6,y+4.6]],[[1,y+4.6]],[[1,y-3.8]]],{th:1.9,fio:2.1,b:.5,mo:[.55,.7],nk:.45},M.gAreia?gv(0x6a5a44,0x48392a,0x0e0805,{r:.44}):0),
  /* coroa de pontas atrás */[[-.05,8],[.55,7],[-.6,7]].map(([a,l])=>esp(1.5,l,M.gFerro,[-3,y+a*5,0],[-1,a*1.3,0],5)),B(4.4,9,5,M.gFerro,[-1.6,y,0],[0,0,0],1,1),
  L([[2,-17],[2.7,-16],[2.4,-8],[3.1,-6],[2.9,4],[3.5,6],[2.4,8],[2.8,9.4],[1,11],[0,15]],M.gFerro,[0,y,0],[0,0,0],1,{n:10}),
  rep(114,k=>{const g=k/5|0,l=g%2;return m(new THREE.BoxGeometry(1.5,.17,.22),M.negro,[(l?-1:1)*.05,-24+(g>>1)*4.2+(k%5)*.62,(l?-1:1)*1.46],[0,0,k%5===4?.75:0]);}),
  enr(1.95,1.85,-58,-36,10,M.couro),[-35,-59].map(k=>cinta(k,1.9,2,M.couro)),L([[0,-5],[2.2,-4.4],[3,-2.6],[2.4,-.6],[1.8,1]],M.gFerro,[0,-62,0],[0,0,0],1,{n:8})];},-26,[-8,14]);
}
