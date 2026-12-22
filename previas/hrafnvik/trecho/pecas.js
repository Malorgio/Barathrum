/* Peças do trecho: armazém com térreo, escada e sótão de verdade; o resto vem do concept, recortado pela janela */
import*as K from'../concept/kit.js';import*as C from'../concept/cidade.js';import*as P from'../concept/planta.js';import*as M from'./medidas.js';import*as Q from'./colisao.js';
const{T,V,r_,mix,poe,tr,sob,entre,cubo,tora,poste,mastro,pedra,corda,mat,malha,fera,escamas,tufo,pano,memo}=K,PI=Math.PI,HP=PI/2,{H1,HE,BAL,ZL,ESC_X,ESC_M,ESC_Z,PISO}=M;
export function armazem(a){const{W,D,H,yl,lado}=a,z1=D/2,w=W/2,tp=x=>mix(HE,H-.25,1-Math.abs(x)/w),mad=(x,y,z,h,ry=0,mk='alcatrao',l=.275)=>poe(cubo,mk,tr(x,y,z,ry,l,h,.07));
 /* alicerce */for(const s of[-1,1])for(let z=-z1;z<=z1;z+=.78)for(let y=-.8;y<(a.pedra?H1-.3:.35);y+=.5)pedra(s*(w+.08),y+.1,z,r_(.6,.8),r_(.45,.58),r_(.7,1.05),r_(-.1,.1));
 for(const e of[-1,1])for(let x=-w;x<=w;x+=.8)if(!(e>0&&Math.abs(x)<1.7))pedra(x,-.12,e*z1,r_(.7,1),.55,r_(.5,.7),r_(-.1,.1));
 for(let x=-1.5;x<1.6;x+=.62)for(let k=0;k<3;k++)pedra(x+r_(-.08,.08),mix(PISO-.2,a.yr-a.y-.2,(k+.5)/3),z1+.25+k*.52,.62,.42,.56,r_(-.1,.1));
 /* paredes */for(const s of[-1,1])for(let z=-z1+.14;z<z1;z+=.29)mad(s*(w-(a.pedra?.02:0)),HE/2,z,HE,HP);
 for(let x=-w+.14;x<w;x+=.29){const ab=Math.abs(x);
  if(ab>1.5)mad(x,H1/2,z1,H1);else mad(x,(3.15+H1)/2,z1,H1-3.15);
  if(ab>.95)mad(x,(H1+tp(x))/2,z1+BAL,tp(x)-H1);else{mad(x,H1+.47,z1+BAL,.94);mad(x,(H1+3.3+tp(x))/2,z1+BAL,tp(x)-H1-3.3);}
  if(ab>.85)mad(x,tp(x)/2,-z1,tp(x));else{mad(x,(yl-.08)/2,-z1,yl-.08);mad(x,(yl+2.25+tp(x))/2,-z1,tp(x)-yl-2.25);}}
 for(let x=-w;x<w;x+=.31)poe(cubo,'alcatrao',tr(x+.15,H1-.02,z1+BAL/2,0,.29,.07,BAL));
 entre([-1.75,3.12,z1+.05],[1.75,3.12,z1+.05],.26,.24,'alcatrao');for(const s of[-1,1])mastro(s*.92,yl-.1,yl+2.3,-z1-.04,.18);entre([-1.05,yl+2.3,-z1-.04],[1.05,yl+2.3,-z1-.04],.2,.2,'alcatrao');
 for(const x of[-w,-1.65,1.65,w]){mastro(x,-.4,H1,z1+.06,.3);entre([x,H1-.9,z1+.08],[x,H1-.05,z1+BAL],.18,.18,'alcatrao');mastro(x,H1,tp(x*.98)-.28,z1+BAL+.05,.24);}
 entre([-w-.3,H1+.02,z1+BAL],[w+.3,H1+.02,z1+BAL],.32,.3,'alcatrao');entre([-w-.2,HE,z1+BAL+.04],[w+.2,HE,z1+BAL+.04],.26,.24,'alcatrao');for(const s of[-1,1])entre([s*w,H1+.3,z1+BAL+.06],[s*1.7,HE-.1,z1+BAL+.06],.18,.14,'alcatrao');
 /* folhas de porta: a de vão fechado continua fechada para o corpo também */
 a.abre.forEach((g,i)=>{const s=i?1:-1;sob(tr(s*1.5,0,z1+.12,s*g),()=>{for(let k=0;k<5;k++)poe(cubo,'cinza',tr(-s*(k+.5)*.3,1.6,0,0,.285,2.95,.07));for(const h of[.6,2.5])for(const e of[-1,1])poe(cubo,'ferro',tr(-s*.7,h,.05*e,0,1.3,.09,.02));poe(cubo,'cinza',tr(-s*.75,1.6,-.06,0,.14,2.6,.05,0,.42*s));});});
 /* ===== por dentro ===== */
 for(let z=ZL+.16;z<z1;z+=.31)entre([-w+.12,PISO-.04+r_(-.008,.008),z],[w-.12,PISO-.04+r_(-.008,.008),z],.07,.295,'cinza',cubo);
 for(let z=-z1+.16;z<ZL;z+=.31)entre([-w+.1,yl-.04,z],[w-.1,yl-.04,z],.075,.295,'cinza',cubo);
 for(const z of[-z1+.25,-3.7,ZL])entre([-w,yl-.22,z],[w,yl-.22,z],.32,.28,'alcatrao');for(const x of[-w*.52,w*.52])for(const z of[ZL,-z1+.3])poste(x,-.2,yl-.36,z,.36,'casca');
 for(const s of[-1,1])entre([s*w*.52,yl-1.5,ZL],[s*w*.86,yl-.35,ZL],.18,.16,'alcatrao');
 /* tapume embaixo do sótão: é depósito fechado, com fresta; não é parede lisa */for(let x=-w+.2;x<w-.1;x+=.31){if(r_()<.05)continue;mad(x,(yl-.5)/2,ZL-.1+r_(-.015,.015),yl-.6,0,'cinza',.27);}for(const y of[.9,2.8,4.7])entre([-w+.1,y,ZL-.02],[w-.1,y,ZL-.02],.16,.08,'alcatrao');
 /* escada */const sx=lado*ESC_X,n=26;for(let i=0;i<n;i++){const t=(i+.5)/n;entre([sx-ESC_M,mix(PISO,yl,(i+1)/n)-.03,mix(ESC_Z,ZL,t)],[sx+ESC_M,mix(PISO,yl,(i+1)/n)-.03,mix(ESC_Z,ZL,t)],.06,.29,'cinza',cubo);}
 for(const s of[-1,1]){entre([sx+s*(ESC_M+.03),PISO-.12,ESC_Z+.1],[sx+s*(ESC_M+.03),yl-.12,ZL],.34,.08,'alcatrao');if(s*lado<0||1){for(const t of[.04,.36,.68,.98])mastro(sx+s*(ESC_M+.03),mix(PISO,yl,t),mix(PISO,yl,t)+1.0,mix(ESC_Z,ZL,t),.09);entre([sx+s*(ESC_M+.03),PISO+1.05,ESC_Z],[sx+s*(ESC_M+.03),yl+1.0,ZL+.05],.10,.08,'cinza');}}
 /* guarda do sótão */for(const[x0,x1]of[[-w+.3,sx-ESC_M-.1],[sx+ESC_M+.1,w-.3]].filter(q=>q[1]-q[0]>.5)){for(let x=x0;x<=x1+.01;x+=Math.max(.6,(x1-x0)/Math.max(1,Math.round((x1-x0)/1.4))))mastro(x,yl,yl+1.05,ZL+.02,.1);entre([x0,yl+1.02,ZL+.02],[x1,yl+1.02,ZL+.02],.12,.09,'cinza');entre([x0,yl+.55,ZL+.02],[x1,yl+.55,ZL+.02],.08,.06,'cinza');}
 /* caibros e linhas */for(let z=-z1+.5;z<z1+.6;z+=1.55){for(const s of[-1,1])entre([s*(w-.05),HE-.05,z],[0,H-.32,z],.2,.16,'alcatrao');const c=yl+3.1,x=w*(1-(c-HE)/(H-HE))-.05;if(c<H-.5&&x>.3)entre([-x,c,z],[x,c,z],.18,.16,'alcatrao');if(z>ZL+.4&&Math.abs(z-1.7)<1)entre([-w,HE-.1,z],[w,HE-.1,z],.3,.26,'alcatrao');}
 for(const s of[-1,1])for(const z of[.9,z1-.4])poste(s*(w-.28),0,HE-.1,z,.28,'casca');
 /* viga de içar com fardo */const yb=Math.min(H-1,H1+3.9);entre([0,yb,z1-2],[0,yb,z1+BAL+2.1],.26,.24,'alcatrao');entre([0,yb-.1,z1+BAL+1.8],[0,5.2,z1+BAL+1.8],.035,.035,'corda',cubo);sob(tr(0,4.3,z1+BAL+1.8),()=>C.fardo(0,0,0,1.25));
 /* couro e pano pendurados, remos e cordas na parede: ofício de quem veste navio */
 const e=-lado;for(let i=0;i<4;i++)entre([e*(w-.35)-e*i*.09,PISO,3.2-i*.33],[e*(w-.16),PISO+3.7,2.9-i*.33],.07,.07,'cinza');for(const z of[1.1,.5])corda([e*(w-.2),2.7,z],[e*(w-.2),2.5,z-.55],.8,.03);
 pano([e*(w-.35),HE-.35,2.6],[e*(w-.35),HE-.35,-.8],[e*(w-.6),3.9,-.7],[e*(w-.6),3.9,2.5],a.turfa?[.20,.165,.12]:[.17,.10,.075],.25);
 for(let i=0;i<7;i++)poe(memo('peixe'),'peixe',tr(-e*(w-1.1)+(i%2)*.1,HE-.3,4.8-i*.36,HP+r_(-.3,.3),1,1.1,1));entre([-e*(w-1.1),HE-.28,5],[-e*(w-1.1),HE-.28,2.3],.06,.06,'cinza');
 C.lanterna(-lado*.2,3.0,2.4,1);C.lanterna(-lado*1.0,yl+2.5,-3.9,.9);entre([-lado*.2,2.9,2.4],[-lado*.2,HE-.2,2.4],.02,.02,'corda',cubo);entre([-lado*1.0,yl+2.4,-3.9],[-lado*1.0,yl+3.15,-3.9],.02,.02,'corda',cubo);
 /* telhado */const ov=.6,pr=z1+BAL+.75,ex=w+ov,ye=HE-ov*1.24;for(const s of[-1,1]){if(a.turfa){const n=14,J=6,A=[],I=[],U=[];for(let i=0;i<=n;i++)for(let j=0;j<=J;j++){const z=mix(-z1-.6,pr,i/n),t=j/J;A.push(s*ex*t,mix(H,ye,t)+.34+(P.noise(z*.8+W,t*5)-.5)*.16,z);U.push(t,z);}for(let i=0;i<n;i++)for(let j=0;j<J;j++){const q=i*(J+1)+j,b=q+J+1;s<0?I.push(q,q+1,b,b,q+1,b+1):I.push(q,b,q+1,b,b+1,q+1);}poe(malha(A,I,U),'turfa',tr(0,0,0));for(let i=0;i<D*ex*8;i++){const t=r_(),z=r_(-z1-.5,pr-.1),g=r_(.2,.44);poe(tufo(i%5),'capim',tr(s*ex*t,mix(H,ye,t)+.30,z,r_(0,6.28),g*1.2,g,g*1.2));}entre([s*(ex+.03),ye+.12,-z1-.6],[s*(ex+.03),ye+.12,pr],.34,.16,'casca');poe(malha([0,H,-z1-.6,s*ex,ye,-z1-.6,0,H,pr,s*ex,ye,pr],[0,1,2,1,3,2],[0,0,2,0,0,9,2,9]),mat('cinza',{uv:1,dupla:1}),tr(0,0,0));}
  else escamas(s>0?[ex,ye,pr]:[-ex,ye,-z1-.6],s>0?[ex,ye,-z1-.6]:[-ex,ye,pr],s>0?[0,H,-z1-.6]:[0,H,pr],s>0?[0,H,pr]:[0,H,-z1-.6],.30,.42);
  entre([s*(ex+.1),ye-.1,pr+.05],[-s*.4,H+.62,pr+.05],.42,.09,'alcatrao');entre([s*(ex+.1),ye-.1,-z1-.62],[-s*.3,H+.45,-z1-.62],.36,.09,'alcatrao');}
 entre([0,H+(a.turfa?.4:.08),-z1-.7],[0,H+(a.turfa?.4:.08),pr+.1],.28,.3,'alcatrao');if(a.turfa)poe(fera,'alcatrao',tr(0,H-.1,pr-.2,-HP,.95,.95,1.3));C.lanterna(w-.3,H1-.1,z1+BAL+.35,1);}
/* passarela plana entre a porta do sótão e o terraço, com guarda dos dois lados */
export function passarela(a){const z0=-a.D/2+.05,[,Zt]=M.para(a,a.X,M.zu(a.X,31.3)),yl=a.yl;for(let z=z0;z>Zt;z-=.31)entre([-1.02,yl-.04+r_(-.01,.01),z],[1.02,yl-.04+r_(-.01,.01),z],.075,.29,'cinza',cubo);for(const s of[-1,1]){entre([s*.85,yl-.22,z0+.3],[s*.85,yl-.22,Zt-.2],.26,.22,'alcatrao');const n=4;for(let i=0;i<=n;i++)mastro(s*1.0,yl-.1,yl+1.1,mix(z0-.35,Zt+.2,i/n),.12);entre([s*1.0,yl+1.05,z0-.3],[s*1.0,yl+1.05,Zt],.11,.09,'cinza');entre([s*1.0,yl+.55,z0-.3],[s*1.0,yl+.55,Zt],.08,.06,'cinza');}
 for(const s of[-1,1])entre([s*.8,yl-2.6,-a.D/2],[s*.8,yl-.35,-a.D/2-1.6],.18,.16,'alcatrao');}
export function prancha(){const p=M.PRANCHA;for(const k of[-1,0,1])entre([p.x0+.35,p.y0+.02,p.z+k*.3],[p.x1,p.y1-.03,p.z+k*.3],.06,.28,'cinza',cubo);for(let i=1;i<7;i++){const t=i/7;entre([mix(p.x0,p.x1,t),mix(p.y0,p.y1,t)+.03,p.z-.42],[mix(p.x0,p.x1,t),mix(p.y0,p.y1,t)+.03,p.z+.42],.04,.05,'cinza',cubo);}}
/* degrau baixo e escada até o cais */
export function baixo(){const b=M.BAIXO;for(let X=b.x0;X<b.x1;X+=.31){const z=P.beira(X)+6.65;entre([X,b.y,z],[X,b.y,z+b.fora+.35],.07,.285,'cinza',cubo);}for(let X=b.x0;X<=b.x1;X+=3)for(const q of[7,9.7])poste(X,-2,q>9?1.5:b.y-.05,P.beira(X)+q,.26,'casca');for(const q of[7.2,9.6])entre([b.x0,b.y-.15,P.beira(b.x0)+q],[b.x1,b.y-.15,P.beira(b.x1)+q],.18,.18,'alcatrao');
 const n=7;for(let i=0;i<n;i++){const t=(i+.5)/n,X=mix(b.ex0,b.ex1,t),y=mix(b.y,M.caisY(X),(i+1)/n);entre([X,y,P.beira(X)+6.7],[X,y,P.beira(X)+8.02],.06,.38,'cinza',cubo);}for(const q of[6.75,7.98])entre([b.ex0-.1,b.y,P.beira(b.ex0)+q],[b.ex1,M.caisY(b.ex1)-.08,P.beira(b.ex1)+q],.24,.07,'alcatrao');}
export function escadinha(){const x=M.PIER.X,z=M.PIER.z1+.02;for(const s of[-.27,.27])mastro(x+s,-1.8,M.PIER.y+.95,z,.08,'cinza');for(let y=-1.5;y<M.PIER.y;y+=.32)entre([x-.27,y,z],[x+.27,y,z],.05,.05,'cinza');}
export function tralha(){for(const[t,X,Z,y,g]of Q.COISAS){if(t==='barril')C.barril(X,y,Z);else if(t==='caixote')C.caixote(X,y,Z,.8);else if(t==='rolo')C.rolo(X,y,Z);else if(t==='braseiro')C.braseiro(X,y,Z);else if(t==='lampada')C.lampada(X,y,Z,2.8,Math.abs(X-M.PIER.X)<2?0:HP);else sob(tr(X,y,Z,g),()=>{C.fardo(-.2,0,0,.9);C.fardo(.22,0,.12,.9);C.fardo(0,.4,.02,.85);});}}
export function monta(){Q.monta();const J=M.LIM,dentro=(x,z,m)=>x>J.x0-m&&x<J.x1+m&&z>-60&&z<60;K.CFG.janela=e=>dentro(e[12],e[14],14);C.muros();C.escadas();C.cais();K.CFG.janela=null;
 for(const a of M.ARM){sob(tr(a.X,a.y,a.Z,a.a),()=>{armazem(a);passarela(a);});}
 {const c=M.CASA;sob(tr(c.X,c.y,c.Z,c.a),()=>C.casa(c.L,c.W,{porta:c.L*.22,fera:1,talha:1,funda:2.2,fumo:0,capim:5}));}
 for(let i=0;i<2600;i++){const X=r_(-58,19),u=r_(30.4,49),z=M.zu(X,u);if(Math.abs(u-33.4)<1.5+r_(-.4,.4))continue;const[a,b]=M.para(M.CASA,X,z);if(Math.abs(a)<M.CASA.L/2+.5&&Math.abs(b)<M.CASA.W/2+.6)continue;const e=r_(.18,.5);poe(tufo(i%5),'capim',tr(X,M.alt(X,z)-.03,z,r_(0,6.28),e*1.3,e,e*1.3));}
 prancha();baixo();escadinha();tralha();C.navio(M.NAVIO.X,M.NAVIO.Z,HP,{s:M.NAVIO.s});for(const d of[-6.5,5.8])corda([M.NAVIO.X+1.6,1.4,M.NAVIO.Z+d],[M.PIER.X-1.5,2.3,M.NAVIO.Z+d*.7],.25,.035);
 C.bote(-29.5,-.18,P.beira(-29.5)+11.3,.06,{remo:1,mk:'cinza'});for(const[X,q]of[[-24.8,-5.9],[-3,-5.6]])C.corvo(X,M.caisY(X)+.02,P.beira(X)-q);C.corvo(M.ARM[0].X,M.ARM[0].y+M.ARM[0].H+.2,M.ARM[0].Z+3);
 for(const[i,X,q,r]of[[0,-33,4.6,1.5],[1,-31.6,5.2,-1.6],[4,-20.4,-4,2.6],[2,-3.6,3,.6],[6,-13.4,7.6,3.0]]){const z=P.beira(X)-q;C.pessoa(i,X,z,r,Q.piso(X,z));Q.circ(X,z,.36,0,4);}}
