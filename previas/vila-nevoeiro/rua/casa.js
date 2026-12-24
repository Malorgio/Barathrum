/* As casas do trecho: as mesmas medidas da fase 1, com madeira lavrada a machado, foto em cada material e parede com vértice para receber luz e entortar. */
import {THREE,M,R,r_,ss,PI,V3,m4,poe,bloco as blocoQ,viga,extr,ret,uvPeca,aguada,geo} from '../base.js';
import {uvMad,fina} from './foto.js';
const mix=(a,b,t)=>a+(b-a)*t,I4=new THREE.Matrix4();
export const LUZES=[];
/* viga lavrada: anéis que tremem, quina quebrada; nunca uma régua */
const tora=(a,b,w,h,lado)=>{const[,m]=viga(a,b,w,h,lado),l=a.distanceTo(b),n=Math.max(1,Math.min(4,Math.round(l/.85))),q=Math.min(w,h)*.16,X=w/2,Z=h/2,S=[[-X+q,Z],[X-q,Z],[X,Z-q],[X,-Z+q],[X-q,-Z],[-X+q,-Z],[-X,-Z+q],[-X,Z-q]],A=[],P=[],t=Math.min(.016,w*.09);
  for(let i=0;i<=n;i++){const jx=r_(-t,t),jz=r_(-t*.6,t*.6);A.push(S.map(([x,z])=>[x*r_(.95,1.05)+jx,-l/2+l*i/n,z*r_(.95,1.05)+jz]));}
  for(let i=0;i<n;i++)for(let k=0;k<8;k++){const e=(k+1)%8,u=A[i][k],v=A[i][e],o=A[i+1][e],z=A[i+1][k];P.push(...u,...v,...o,...u,...o,...z);}
  for(let k=1;k<7;k++){P.push(...A[0][0],...A[0][k+1],...A[0][k]);P.push(...A[n][0],...A[n][k],...A[n][k+1]);}return[uvMad(geo(P)),m];};
const ESC={};
export const casa=(c)=>{/* casa de fundo: mesma forma, caixa sem quina quebrada */const bloco=c.perto?blocoQ:(w,h,d)=>new THREE.BoxGeometry(w,h,d);const L=[],W=c.w,D=c.d,PE=c.pe,PA=c.pa,N=c.and,b=c.bal,tav=c.id==='taverna',antiga=c.id==='celeiro',luz=c.id&&!['vazia','celeiro','caravana'].includes(c.id)?.75:.3;
  ESC.a=new Map([[M.entulhoU,2.2],[M.rebocoU,2.3],[M.silharU,1.3],[M.tijolo,1.5],[M.vidroU,1],[M.vidroEU,1]]);
  const add=(mat,g,m=I4,t=1)=>{g=g.index?g.toNonIndexed():g.clone();g.applyMatrix4(m);if(ESC.a.has(mat))uvPeca(g,ESC.a.get(mat));L.push([mat,g,t]);},pau=(a,b,w=.17,h=.14,lado=null,t=r_(.7,1.15))=>{const[g,m]=c.perto&&Math.min(w,h)>=.115?tora(a,b,w,h,lado):[uvMad(new THREE.BoxGeometry(w,a.distanceTo(b),h)),viga(a,b,w,h,lado)[1]];add(M.madeira,g,m,t);},V=V3,rb=r_(.80,1.16),tomR=[rb*r_(.96,1.04),rb,rb*r_(.88,1)];
  /* base de pedra até o chão mais baixo, com sapata megalítica aqui e ali */
  const fundo=c.lo-c.y;add(M.entulhoU,bloco(W+.16,-fundo+.02,D+.16,.05),m4(0,fundo/2,0),.82);
  for(const s of[-1,1])if(R()<.42)add(M.megalito,bloco(r_(.9,1.4),r_(.7,1.15),r_(.7,1),.12),m4(s*(W/2-.3),r_(.05,.3),D/2-.18,r_(-.08,.08),0,r_(-.04,.04)),r_(.8,1));
  /* térreo de pedra: a parede tem espessura e o vão é vão */
  const pv=-W/4,vj=[[W*.22,1.05,tav?2.1:1.15,1.15]];if(W>6.8)vj[0][0]=W*.18;if(tav)vj.push([W*.02,1.05,1.2,1.15]);
  const frente=ret(-W/2,W/2,0,PE);const po=ret(pv-.58,pv+.58,.0,2.22);frente.holes.push(po);for(const[x,y,w,h]of vj)frente.holes.push(ret(x-w/2,x+w/2,y,y+h));
  const pedra=antiga?M.silharU:c.k%4===2?M.rebocoU:M.entulhoU,tp=r_(.86,1.1),tomT=[tp,tp*r_(.96,1),tp*r_(.9,1)];/* casa que abre no jogo: casca fina, o interior vem por dentro */const g=c.abre?.09:.42;add(pedra,extr(frente,g),m4(0,0,D/2-g/2),tomT);for(const s of[-1,1])add(pedra,bloco(g,PE,D-g*2,.02),m4(s*(W/2-g/2),PE/2,0),tomT);add(pedra,bloco(W,PE,g,.02),m4(0,PE/2,-D/2+g/2));
  for(const s of[-1,1])for(let j=0;j<7;j++)add(M.silharU,bloco(j%2?.62:.38,.40,j%2?.38:.62,.03),m4(s*(W/2-(j%2?.27:.15)),.22+j*.42,D/2-(j%2?.15:.27)),r_(.85,1.2));
  /* porta: tábuas, travessas, dobradiça de ferro, verga e soleira gasta */
  if(!c.abre)for(let i=0;i<5;i++)add(M.madeira,uvMad(bloco(.215,2.14,.06,.01)),m4(pv-.46+i*.23,1.08,D/2-.26+r_(-.006,.006)),r_(.6,.95));
  if(!c.abre){for(const y of[.45,1.65]){add(M.ferro,bloco(.92,.07,.03,.008),m4(pv-.06,y,D/2-.215));add(M.ferro,bloco(.14,.16,.035,.02),m4(pv+.42,y,D/2-.214));}add(M.ferro,new THREE.TorusGeometry(.07,.014,5,12),m4(pv+.36,1.08,D/2-.2));}
  add(M.madeira,uvMad(bloco(1.62,.26,.30,.03)),m4(pv,2.34,D/2-.06,0,0,r_(-.02,.02)),.8);add(M.megalito,bloco(1.5,.20,.62,.05),m4(pv,-.03,D/2+.12),.85);
  const janela=(x,y,w,h,z,pedraS)=>{const ac=R()<luz,g=new THREE.PlaneGeometry(w,h);add(ac?M.vidroU:M.vidroEU,g,m4(x,y+h/2,z-(c.abre?.05:.14)),ac?r_(.6,1.1):.8);for(const s of[-1,1])pau(V(x+s*w/2,y-.04,z-.05),V(x+s*w/2,y+h+.04,z-.05),.10,.14);pau(V(x-w/2-.1,y+h,z-.04),V(x+w/2+.1,y+h,z-.04),.12,.17);
    const n=Math.max(1,Math.round(w/.55)-1);for(let i=1;i<=n;i++)pau(V(x-w/2+w*i/(n+1),y,z-.09),V(x-w/2+w*i/(n+1),y+h,z-.09),.065,.08);if(pedraS)add(M.silharU,bloco(w+.36,.14,.42,.03),m4(x,y-.06,z+.02),.9);else pau(V(x-w/2-.14,y-.03,z+.02),V(x+w/2+.14,y-.03,z+.02),.11,.20);if(ac&&R()<.5)LUZES.push([c,x,y+h/2,z+.3,.5]);};
  for(const[x,y,w,h]of vj)janela(x,y,w,h,D/2-.08,1);
  /* andares de enxaimel */
  let zf=D/2;for(let k=1;k<N;k++){const y0=PE+(k-1)*PA,z0=zf;zf+=b;const Y1=y0+PA,dd=zf+D/2,zc=(zf-D/2)/2;
    /* barrotes que saem por baixo e mãos-francesas */
    for(let x=-W/2+.25;x<W/2;x+=.56)pau(V(x,y0-.02,z0-.5),V(x+r_(-.02,.02),y0-.02,zf+.09),.13,.15);for(const s of[-1,0,1]){const x=s*(W/2-.14);if(s===0&&W<6)continue;pau(V(x,y0-.95,z0+.04),V(x,y0-.42,z0+.12),.15,.15);pau(V(x,y0-.46,z0+.1),V(x,y0-.08,zf-.02),.15,.15);}
    pau(V(-W/2-.05,y0+.10,zf),V(W/2+.05,y0+.10,zf),.27,.22,null,.85);
    const nb=Math.max(3,Math.round(W/1.35)),vao=W/nb,jn=[];for(let i=0;i<nb;i++)if(i%2===(nb%2?1:k%2)||nb===3&&i===1)jn.push(i);
    const fr=ret(-W/2+.03,W/2-.03,y0,Y1);for(const i of jn)fr.holes.push(ret(-W/2+vao*(i+.12),-W/2+vao*(i+.88),y0+.95,y0+2.02));add(M.rebocoU,extr(fr,.16),m4(0,0,zf-.12),tomR);
    for(const s of[-1,1]){add(M.rebocoU,bloco(.16,PA,dd-.2,.01),m4(s*(W/2-.10),y0+PA/2,zc),tomR);for(let i=0;i<=4;i++)pau(V(s*(W/2+.015),y0,mix(-D/2+.1,zf-.08,i/4)),V(s*(W/2+.015),Y1,mix(-D/2+.1,zf-.08,i/4)),.2,.13,V(0,0,1));pau(V(s*(W/2+.01),y0+PA*.5,-D/2),V(s*(W/2+.01),y0+PA*.5,zf),.18,.13);for(const q of[0,3]){const a=mix(-D/2+.1,zf-.08,q/4),e=mix(-D/2+.1,zf-.08,(q+1)/4),f=q?a:e,h=q?e:a;pau(V(s*(W/2+.005),y0+.2,h),V(s*(W/2+.005),Y1-.15,f),.17,.12,V(0,0,1));};pau(V(s*(W/2+.02),y0+.1,-D/2),V(s*(W/2+.02),y0+.1,zf),.25,.15);}
    add(M.rebocoU,bloco(W-.1,PA,.16,.01),m4(0,y0+PA/2,-D/2+.1),tomR);
    /* janelas salientes nas laterais e nos fundos */
    for(const s of[-1,1,2]){if(R()<.35)continue;const n0=L.length,l0=LUZES.length,a=s===2?r_(-.2,.2)*W:r_(-.22,.22)*dd-(s*zc);janela(a,y0+1.0,.95,1.0,(s===2?D/2:W/2)+.13,0);LUZES.length=l0;const g=new THREE.Matrix4().makeRotationY(s===2?PI:s*PI/2);for(let i=n0;i<L.length;i++)L[i][1].applyMatrix4(g);}
    for(let i=0;i<=nb;i++){const x=-W/2+vao*i;pau(V(x+(i?i===nb?-.09:0:.09),y0+.1,zf),V(x+r_(-.05,.05)+(i?i===nb?-.09:0:.09),Y1,zf),i%nb?.19:.26,.15);}
    pau(V(-W/2,Y1-.10,zf),V(W/2,Y1-.10,zf),.22,.16);
    for(let i=0;i<nb;i++){const x0=-W/2+vao*i,x1=x0+vao;if(jn.includes(i)){pau(V(x0,y0+.92,zf),V(x1,y0+.92,zf),.12,.13);janela(x0+vao/2,y0+.95,vao*.70,1.07,zf,0);pau(V(x0+vao*.5,y0+.15,zf),V(x0+vao*.5,y0+.9,zf),.12,.11);}
      else{/* diagonal arqueada, do pé ao alto */const s=(i+k)%2?1:-1,a=s>0?x0:x1,e=s>0?x1:x0;let q=V(a,y0+.2,zf);for(let j=1;j<=4;j++){const t=j/4,p=V(mix(a,e,t),mix(y0+.2,Y1-.2,Math.pow(t,1.45)),zf);pau(q,p,.19,.13,V(0,0,1));q=p;}}}}
  /* telhado */
  const YB=PE+(N-1)*PA,total=zf+D/2,zc=(zf-D/2)/2,sob=.42,telha=c.k%5===1||c.k%5===3?[.62,.66,.72]:[.98,.62,.46];const vao=c.empena?W:total,sobe=c.cume-c.beiral,ang=Math.atan2(sobe,vao/2),S=(vao/2+sob)/Math.cos(ang),comp=(c.empena?total:W)+.55,yb=YB-sob*Math.tan(ang);
  const ga=new THREE.Matrix4().makeRotationY(c.empena?PI/2:0);const cen=m4(0,0,zc);
  for(const s of[0,1]){const g=aguada(comp,S,ang,c.longe?.6:.27,c.longe?.62:.31,telha,.55);const m=cen.clone().multiply(ga).multiply(new THREE.Matrix4().makeRotationY(s*PI)).multiply(m4(0,yb+.10,vao/2+sob));add(M.telha,g,m);
    /* forro escuro e caibros sob o beiral */const f=new THREE.BoxGeometry(comp-.12,S-.06,.04,c.perto?Math.round(comp/.6):3,c.perto?5:3,1);add(M.madeira,uvPeca(f,1.9),cen.clone().multiply(ga).multiply(new THREE.Matrix4().makeRotationY(s*PI)).multiply(m4(0,yb-.0+Math.sin(ang)*S/2,vao/2+sob-Math.cos(ang)*S/2,0,-(PI/2-ang))),.45);}
  {const E=c.empena?[V(0,YB+sobe+.12,zc-comp/2),V(0,YB+sobe+.12,zc+comp/2)]:[V(-comp/2,YB+sobe+.12,zc),V(comp/2,YB+sobe+.12,zc)],n=Math.round(comp/.42);for(let i=0;i<n;i++){const p=E[0].clone().lerp(E[1],(i+.5)/n);add(M.telha,bloco(c.empena?.30:.44,.12,c.empena?.44:.30,.05),m4(p.x,p.y+r_(-.015,.015),p.z,r_(-.05,.05)),telha.map(v=>v*r_(.6,.95)));}}
  /* empenas */
  for(const s of[-1,1]){const t=new THREE.Shape();t.moveTo(-vao/2+.06,YB-.02);t.lineTo(vao/2-.06,YB-.02);t.lineTo(0,YB+sobe-.06);t.closePath();const px=c.empena?m4(0,0,s>0?zf-.12:-D/2+.1):m4(s*(W/2-.1),0,zc,PI/2);
    const jan=c.empena&&s>0&&sobe>2.6;if(jan)t.holes.push(ret(-.42,.42,YB+.55,YB+1.45));add(M.rebocoU,extr(t,.16),px,tomR);
    const Q=(a,y)=>V(a,y,.12*(c.empena?s:s)).applyMatrix4(px);for(const q of[-1,1])pau(Q(q*vao/2,YB-.05),Q(0,YB+sobe+.02),.22,.13);pau(Q(-vao/2,YB+.05),Q(vao/2,YB+.05),.2,.13);const yc=YB+sobe*.52;pau(Q(-vao*.24,yc),Q(vao*.24,yc),.15,.12);
    if(jan)janela(0,YB+.55,.84,.9,zf,0);else pau(Q(0,YB),Q(0,YB+sobe-.1),.16,.12);for(const q of[-1,1]){pau(Q(q*vao*.24,YB+.1),Q(q*vao*.24,yc),.13,.11);pau(Q(q*vao*.24,yc),Q(0,YB+sobe*.88),.12,.1);}}
  /* chaminé em fiadas, com capa e pote */
  if(!antiga){const s=c.k%2?1:-1,x=c.empena?s*W*.26:s*(W/2-.55),z=c.empena?-D*.18:zc-.5,alt=YB+sobe+.9,y0=YB-.6;const n=Math.round((alt-y0)/.36);for(let i=0;i<n;i++)add(c.k%3?M.silharU:M.tijolo,bloco(.92+(i%2)*.03,.35,.78+(i%2)*.03,.025),m4(x,y0+.18+i*.36,z,r_(-.02,.02)),c.k%3?r_(.7,1):r_(.75,1.05));add(M.silharU,bloco(1.12,.14,.98,.04),m4(x,alt+.02,z),.75);add(M.breu,bloco(.4,.3,.3,.03),m4(x,alt+.2,z));}
  /* lampião de ferro no canto, e o que a casa pendura */
  if(R()<(c.rua&&/norte|parteira|cova|lago|vela|carvao/.test(c.rua)?.75:.4)||tav){const x=W/2-.35,y=Math.min(2.65,PE-.3),z=D/2;add(M.ferro,...(q=>[q[0],q[1]])(viga(V(x,y,z-.1),V(x,y,z+.62),.035,.035)));add(M.ferro,...viga(V(x,y-.38,z),V(x,y,z+.42),.025,.025));add(M.ferro,bloco(.24,.05,.24,.02),m4(x,y-.08,z+.55));for(const a of[-1,1])for(const e of[-1,1])add(M.ferro,...viga(V(x+a*.09,y-.42,z+.55+e*.09),V(x+a*.08,y-.1,z+.55+e*.08),.018,.018));add(M.ferro,bloco(.22,.04,.22,.01),m4(x,y-.43,z+.55));add(M.cera,bloco(.05,.12,.05,.01),m4(x,y-.35,z+.55));LUZES.push([c,x,y-.25,z+.55,1]);}
  if(tav){/* a placa: o sino partido */const x=.6,y=PE+1.2,z=zf;add(M.ferro,...viga(V(x,y+.75,z-.1),V(x,y+.75,z+1.5),.05,.05));add(M.ferro,...viga(V(x,y+.1,z),V(x,y+.75,z+.9),.035,.035));add(M.madeira,uvMad(bloco(.07,1.0,1.0,.03)),m4(x,y+.1,z+.85),.8);
    const pf=[[.0,.62],[.07,.60],[.13,.5],[.16,.3],[.20,.12],[.27,0]].map(p=>new THREE.Vector2(...p));const g=new THREE.LatheGeometry(pf,14,.35,PI*2-.35);for(const s of[-1,1])add(M.bronze,g,new THREE.Matrix4().compose(V(x+s*.05,y-.2,z+.85),new THREE.Quaternion(),V(.35,1.1,1.1)),1.5);}
  if(c.id==='ervas'||c.id==='coveiro'||c.rua==='praca')for(let i=0;i<4;i++){const x=pv+.95+i*.18;for(let j=0;j<8;j++)add(M.folha,...viga(V(x,2.55,D/2+.08),V(x+r_(-.1,.1),2.05-R()*.2,D/2+.08+r_(-.05,.09)),.03,.012),[.8,.9,.55]);}
  /* torto: inclina, embarriga e a cumeeira cede no meio */
  const kx=r_(-.016,.016),kz=r_(0,.012),ba=r_(.02,.07),se=r_(.06,.24),f1=R()*9,m=m4(c.x,c.y,c.z,c.ry);
  for(let[mat,g,t]of L){if(c.perto&&(mat===M.entulhoU||mat===M.rebocoU))g=fina(g,.8,3);const p=g.attributes.position;if(!g.attributes.uv)uvPeca(g,1.2);for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const q=ss(1.2,PE+PA,y),r=ss(YB,YB+sobe,y),e=c.empena?(z-zc)/(comp/2):x/(comp/2);p.setXYZ(i,x+y*kx*q+ba*q*Math.sin(y*.9+z*.5+f1),y-r*se*(1-e*e)-q*.05*Math.sin(x*.9+f1),z+y*kz*q+ba*.7*q*Math.sin(x*.8+y*.6+f1));}
    if(!g.attributes.normal||mat!==M.telha)g.computeVertexNormals();poe(mat,g,m,t);}
  for(const l of LUZES)if(l[0]===c){const p=V(l[1],l[2],l[3]).applyMatrix4(m);l[0]=0;l[1]=p.x;l[2]=p.y;l[3]=p.z;}
};
