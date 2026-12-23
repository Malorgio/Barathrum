/* Ukhumar babilônica, fase 1: a via processional em três níveis, portão, zigurate, jardins e uma rua. */
import {THREE,R,r_,M,fazMateriais,bloco,talude,degrau,torno,coluna,balaustre,m4,poe,junta,copias,abre,norma,pedra} from './base.js';
const cena=new THREE.Scene(),PI=Math.PI;const tom=(a=.86,b=1.08)=>{const k=r_(a,b);return[k*r_(.98,1.03),k,k*r_(.95,1.01)];};
/* caixa por extremos, com quina chanfrada */
const cx=(mat,x0,x1,y0,y1,z0,z1,c=.05,t=1)=>poe(mat,bloco(x1-x0,y1-y0,z1-z0,c),m4((x0+x1)/2,(y0+y1)/2,(z0+z1)/2),t);
const I={};const ins=(k,g,mat,m,t)=>{(I[k]=I[k]||{g:typeof g==='function'?g():g,mat,A:[]}).A.push([m,t]);};
/* ---- parede com arcos (contorno recortado, de verdade) e aduelas soltas ---- */
const arcos=(w,h,d,F)=>{const s=new THREE.Shape();s.moveTo(-w/2,0);for(const f of F){s.lineTo(f.x-f.r,0);s.lineTo(f.x-f.r,f.y);s.absarc(f.x,f.y,f.r,PI,0,true);s.lineTo(f.x+f.r,0);}s.lineTo(w/2,0);s.lineTo(w/2,h);s.lineTo(-w/2,h);const g=new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:false,curveSegments:14});g.translate(0,0,-d/2);return g;};
const aduelas=(mats,B,x,y,z,r,alt,dep,n)=>{for(let i=0;i<n;i++){const a=PI*(i+.5)/n,L=PI*(r+alt/2)/n-.025,k=i===(n>>1)?1.12:1;poe(mats[i%mats.length],bloco(L,alt*k,dep*k,.03),B.clone().multiply(m4(x+Math.cos(a)*(r+alt*k/2),y+Math.sin(a)*(r+alt*k/2),z,0,0,a-PI/2)),tom(.8,1.1));}};
/* ameia em degraus */
const ameia=(x,y,z,ry=0,s=1,mat=M.barro)=>{[[1.5,.5,0],[1.0,.45,.475],[.5,.45,.925]].forEach(([w,h,o],i)=>ins('am'+i+mat.uuid,()=>bloco(w,h,.55,.05),mat,m4(x,y+(o+.25)*s,z,ry,0,0,s),tom(.84,1.08)));};
const ameias=(x0,x1,z0,z1,y,s=1,mat)=>{const L=Math.hypot(x1-x0,z1-z0),n=Math.max(1,Math.round(L/(1.95*s))),ry=Math.atan2(-(z1-z0),x1-x0);for(let i=0;i<n;i++){if(R()<.05)continue;const t=(i+.5)/n;ameia(x0+(x1-x0)*t,y,z0+(z1-z0)*t,ry,s,mat);}};
/* escada: descida ao longo de +x ou outra direção; cada degrau é uma peça gasta */
const escada=(x,y,z,ry,larg,n,esp,piso,mat=M.calc,gasto=.06)=>{const B=m4(x,y,z,ry);for(let i=0;i<n;i++)poe(mat,degrau(larg,esp+.04,piso+.14,gasto*r_(.7,1.2)),B.clone().multiply(m4(0,(i+.5)*esp-.02,-(i+.5)*piso)),tom(.84,1.06));};
/* ---- chão: peça a peça, com falta, troca e desnível ---- */
const LAJ=()=>bloco(1,.2,1,.022,true);
const laje=(mat,x,z,y,w,d,t)=>{ins('lj'+mat.uuid,LAJ,mat,m4(x,y-.1+r_(-.012,.012),z,0,r_(-.006,.006),r_(-.006,.006),new THREE.Vector3(w-.02,1,d-.02)),t);};
const piso=(x0,x1,z0,z1,y,f,falta=.02)=>{const pz=.78;let j=0;for(let z=z0;z<z1-.05;z+=pz,j++){const d=Math.min(pz,z1-z);let x=x0-(j%2)*.5;while(x<x1-.05){const w=r_(.95,1.45),a=Math.max(x0,x),b=Math.min(x1,x+w);x+=w;if(b-a<.12||R()<falta)continue;const X=(a+b)/2,Z=z+d/2;const m=f(X,Z);if(!m)continue;const troca=R()<.05;laje(troca?M.calc:m,X,Z,y,b-a,d,troca?tom(1,1.15):tom(.74,1.08));}}};
const roseta=(x,z,y,r)=>{const n=12;ins('rc',()=>new THREE.CylinderGeometry(1,1,.12,36),M.basalto,m4(x,y+.0,z,0,0,0,new THREE.Vector3(r,1,r)),1);for(let i=0;i<n;i++){const a=i/n*2*PI;if(R()<.06)continue;ins('rp',()=>{const g=new THREE.SphereGeometry(1,10,6,0,PI*2,0,PI/2);g.scale(.42,.05,.15);g.translate(.52,0,0);return g;},i%2?M.calc:M.azul,m4(x,y+.06,z,-a,0,0,new THREE.Vector3(r,1.2,r)),i%2?tom(.9,1.1):tom(.8,1.2));if(i%2===0)0;}
 ins('rm',()=>new THREE.SphereGeometry(.13,14,6,0,PI*2,0,PI/2),M.ouro,m4(x,y+.055,z,0,0,0,new THREE.Vector3(r,.5*r,r)),1);ins('ra',()=>{const g=new THREE.TorusGeometry(1,.045,6,48);g.rotateX(PI/2);return g;},M.calc,m4(x,y+.05,z,0,0,0,new THREE.Vector3(r*1.02,.8,r*1.02)),1);};
/* ---- panos, vasos, mesas ---- */
const pano=(w,d,barriga,rasgo=0)=>{const g=new THREE.PlaneGeometry(w,d,14,10);g.rotateX(-PI/2);const p=g.attributes.position;for(let i=0;i<p.count;i++){const a=p.getX(i)/w*2,b=p.getZ(i)/d*2;p.setY(i,-barriga*(1-a*a)*(1-b*b*.8)-.10*Math.pow(Math.abs(b),6)*Math.abs(Math.sin(a*9))+.03*Math.sin(a*7+b*4));}g.computeVertexNormals();return g;};
const CORES=[[.62,.30,.20],[.70,.55,.34],[.30,.38,.48],[.72,.66,.54],[.52,.40,.24],[.45,.22,.18]];
const toldo=(x,z,y,w,d,h,cor,ry=0,cai=.5)=>{const B=m4(x,y,z,ry);poe(M.pano,pano(w,d,.42),B.clone().multiply(m4(0,h,0,0,cai/d)),cor);for(const a of[-1,1])for(const b of[-1,1]){const H=h+(b<0?cai/2:-cai/2)+.12;poe(M.madeira,new THREE.CylinderGeometry(.055,.08,H,8),B.clone().multiply(m4(a*w/2,H/2,b*d/2,0,0,a*-.02)),tom(.8,1.1));poe(M.madeira,new THREE.CylinderGeometry(.012,.012,1.6,4),B.clone().multiply(m4(a*(w/2+.42),H-.72,b*d/2,0,0,a*.56)),[1.3,1.1,.8]);}};
const VASOS=[[[.02,0],[.16,.01],[.3,.24],[.34,.46],[.24,.7],[.12,.8],[.13,.88],[.18,.94],[.13,.93]],[[.02,0],[.12,.02],[.22,.3],[.25,.6],[.15,.86],[.09,.96],[.13,1.06],[.09,1.05]],[[.02,0],[.26,.02],[.4,.2],[.42,.36],[.36,.46],[.32,.44]]];
const vaso=(x,y,z,k,s=1)=>ins('v'+k,()=>torno(VASOS[k],20,0,[1,1]),M.vaso,m4(x,y,z,R()*6,0,0,s*r_(.85,1.15)),[r_(.62,.9),r_(.42,.58),r_(.28,.42)]);
const mesa=(x,y,z,ry,w=2,d=.9)=>{const B=m4(x,y,z,ry),q=(g,a,b,c,t)=>poe(M.madeira,g,B.clone().multiply(m4(a,b,c)),t);for(let i=0;i<4;i++)q(bloco(w,.06,d/4-.01,.012),0,.86+r_(-.006,.006),(i-1.5)*d/4,tom(.8,1.25));for(const a of[-1,1]){for(const b of[-1,1])q(bloco(.09,.84,.09,.012),a*(w/2-.12),.42,b*(d/2-.1),1);q(bloco(.07,.09,d-.2,.01),a*(w/2-.12),.3,0,.9);}q(bloco(w-.3,.08,.06,.01),0,.3,0,.9);};
const monte=(x,y,z,cor,r=.26)=>{poe(M.madeira,torno([[.02,0],[r*.8,.02],[r,.2],[r*1.06,.22],[r*.94,.2]],14),m4(x,y,z),[1.5,1.25,.85]);for(let i=0;i<14;i++){const a=R()*6.3,q=Math.sqrt(R())*r*.78;ins('fr',()=>new THREE.IcosahedronGeometry(.06,1),M.lisa,m4(x+Math.cos(a)*q,y+.2+(1-q/r)*.1,z+Math.sin(a)*q,a,0,0,r_(.8,1.25)),cor.map(c=>c*r_(.8,1.2)));}};
let PC,GENTE,FOGOS=[],fumo;
const modelo=(nome,m,t)=>{PC[nome].forEach((p,i)=>{const k='md'+nome+i;(I[k]=I[k]||{g:p.g,mat:p.m,A:[]}).A.push([m,t??1]);});};
const braseiro=(x,y,z,s=1)=>{modelo('braseiro',m4(x,y,z,R()*6,0,0,s));FOGOS.push([x,y+1.32*s,z,s]);};
const pessoa=(k,x,y,z,ry)=>{const g=GENTE[k%GENTE.length],q='gt'+(k%GENTE.length);(I[q]=I[q]||{g,mat:M.gente,A:[]}).A.push([m4(x,y,z,ry),1]);};
/* pendente: a peça desce da borda */
const pend=(x,y,z,ry,s=1)=>modelo(R()<.5?'pend1':'pend2',m4(x,y-3.35*s,z,ry,0,0,s),[r_(.6,.85),r_(.7,.88),r_(.5,.65)]);
/* ======================= VIA REBAIXADA ======================= */
const XA=-26,XB=30,Y0=-3;
const via=()=>{
  cx(M.terra,XA-1,XB+1,Y0-1.6,Y0-1.2,-7,7);
  for(const s of[-1,1]){/* passeio de ~4,2 m, em faixas */
    cx(M.terra,XA,XB,Y0-1.3,Y0-.13,s>0?2.3:-6.4,s>0?6.4:-2.3);
    piso(XA,XB,s>0?2.3:-6.4,s>0?6.4:-2.3,Y0,(x,z)=>{const a=Math.abs(z),f=((x-XA)%9.33+9.33)%9.33;if(a>5.6)return M.basalto;if(a<3.0)return M.esmalte;if(f<.95)return M.basalto;if(f>4.1&&f<5.2)return M.azul;return M.calc;},.03);
    for(let x=XA+.6;x<XB;x+=1.2)poe(M.basalto,bloco(1.18,.62,.52,.05),m4(x,Y0-.17,s*2.05,0,0,r_(-.006,.006)),tom(.8,1.2));
    cx(M.basalto,XA,XB,Y0-1.4,Y0-.4,s>0?1.8:-2.2,s>0?2.2:-1.8);
    /* parede dos relevos: soco de basalto, esmalte, painel, friso, coroamento */
    const z=s*6.4,B=(x)=>m4(x,0,z,s>0?PI:0);
    cx(M.barro,XA-.1,XB+.1,Y0-.3,-.12,s>0?6.45:-7.6,s>0?7.6:-6.45);
    const n=15,L=(XB-XA)/n;
    for(let i=0;i<=n;i++){const x=XA+i*L,Q=B(x);poe(M.esmalte,bloco(.62,2.62,.42,.05),Q.clone().multiply(m4(0,Y0+1.3,.16)),tom(.8,1.05));poe(M.basalto,bloco(.8,.5,.6,.07),Q.clone().multiply(m4(0,Y0+.22,.2)),tom());poe(M.calc,bloco(.76,.2,.56,.05),Q.clone().multiply(m4(0,Y0+2.62,.2)),tom(.9,1.1));}
    for(let i=0;i<n;i++){const x=XA+(i+.5)*L,Q=B(x);poe(M.basalto,bloco(L-.8,.36,.36,.05),Q.clone().multiply(m4(0,Y0+.15,.06)),tom());poe(M.azul,bloco(L-.64,.14,.16,.03),Q.clone().multiply(m4(0,Y0+2.48,.03)),tom(.85,1.15));
      const an=['leao','leao','touro','mushussu'][i%4],lv=an==='leao'?.62:.92,kk=i===6&&s>0?[.26,.25,.24]:[lv*r_(.9,1.05),lv*.98,lv*1.04];modelo(an,Q.clone().multiply(m4(0,Y0+.42,.02)),kk);
      for(let k=0;k<5;k++)ins('fl',()=>{const g=new THREE.SphereGeometry(.07,8,5,0,PI*2,0,PI/2);g.rotateX(PI/2);return g;},M.calc,Q.clone().multiply(m4((k-2)*.58,Y0+2.48,.11)),tom());}
    for(let x=XA+.7;x<XB;x+=1.4)poe(M.calc,bloco(1.38,.26,1.05,.05),m4(x,-.0,s*6.72,0,0,r_(-.005,.005)),tom(.84,1.1));
    /* guarda-corpo do passeio alto */
    for(let x=XA+.4;x<XB;x+=.46)if((x-XA)%7.47>.5&&R()>.02)ins('bl',balaustre,M.lisa,m4(x,.13,s*6.72,0,0,0,new THREE.Vector3(1.05,1.05,1.05)),tom());
    for(let i=0;i<=7;i++){const x=XA+(XB-XA)*i/7.5;poe(M.calc,bloco(.55,1.05,.6,.06),m4(x,.62,s*6.72),tom());poe(M.calc,bloco(.7,.14,.74,.04),m4(x,1.2,s*6.72),tom());if(i<7)poe(M.calc,bloco((XB-XA)/7.5-.5,.15,.42,.045),m4(x+(XB-XA)/15,.94,s*6.72),tom());}
    /* limo e junco à beira da água */
    for(let i=0;i<20;i++){const x=r_(XA,XB);if(Math.abs(x+14)<2||Math.abs(x-4)<2||Math.abs(x-20)<2)continue;const n=2+R()*3|0;for(let k=0;k<n;k++)modelo('junco',m4(x+r_(-.4,.4),Y0-.72,s*r_(1.35,1.75),R()*6,0,0,r_(.45,.8)),[.30,.30,.17]);}
  }
  const ag=new THREE.PlaneGeometry(XB-XA,3.7,1,1);ag.rotateX(-PI/2);const uv=ag.attributes.uv;for(let i=0;i<4;i++){uv.setX(i,uv.getX(i)*14);uv.setY(i,uv.getY(i));}
  const me=new THREE.Mesh(ag,M.agua);me.position.set((XA+XB)/2,Y0-.42,0);me.receiveShadow=true;cena.add(me);
  /* pontes baixas: arco abatido de aduelas, tabuleiro gasto */
  for(const x of[-14,4,20]){for(let i=0;i<9;i++){const t=(i-4)/4.5,y=Y0+.34*(1-t*t);poe(M.calc,bloco(2.7,.34,.56,.035),m4(x,y-.12,t*2.55,0,t*.27,0),tom(.84,1.08));}
    for(const e of[-1,1]){for(let i=0;i<9;i++){const t=(i-4)/4.5,y=Y0+.34*(1-t*t);poe(M.basalto,bloco(.26,.5,.57,.04),m4(x+e*1.42,y-.02,t*2.55,0,t*.27,0),tom(.9,1.3));}for(const f of[-1,1]){poe(M.calc,bloco(.5,.95,.5,.06),m4(x+e*1.42,Y0+.4,f*2.75),tom());poe(M.lisaUV,torno([[.02,0],[.2,.0],[.24,.12],[.15,.26],[.02,.32]],12),m4(x+e*1.42,Y0+.87,f*2.75),tom());}}}
  /* duas descidas em cada ponta, com patamar */
  const larg=12.6;for(const[x,d]of[[XA,-1],[XB,1]]){const ry=d<0?PI/2:-PI/2;/* −z local sobe para fora */
    escada(x,Y0,0,ry,larg,10,.15,.42);const p=x+d*4.2;cx(M.barro,Math.min(p,p+d*2.6),Math.max(p,p+d*2.6),Y0,-1.62,-6.3,6.3);piso(Math.min(p,p+d*2.6),Math.max(p,p+d*2.6),-6.3,6.3,-1.5,(X,Z)=>Math.abs(Z)<2.3?M.azul:M.calc,.0);roseta(p+d*1.3,0,-1.5,1.05);escada(p+d*2.6,-1.5,0,ry,larg,10,.15,.42);
    for(const s of[-1,1]){const x1=x+d*11,a=Math.min(x,x1),b=Math.max(x,x1);cx(M.barro,a,b,Y0-.2,-.1,s>0?6.3:-7.6,s>0?7.6:-6.3);for(let q=a+.7;q<b;q+=1.4)poe(M.calc,bloco(1.38,.24,1.3,.05),m4(q,.0,s*6.92),tom(.86,1.08));
      if(d>0)continue;cx(M.calc,x1-.6,x1+.6,-.1,1.3,s*6.95-.6,s*6.95+.6,.08,tom());cx(M.basalto,x1-.72,x1+.72,1.3,1.5,s*6.95-.72,s*6.95+.72,.05);braseiro(x1,1.5,s*6.95,.95);}}
};
/* ======================= NÍVEL DA RUA ======================= */
const rua=()=>{cx(M.terra,-46,52,-.5,-.14,-13,-7.5);cx(M.terra,-46,52,-.5,-.14,7.5,13);cx(M.terra,-60,-37,-.5,-.14,-13,13);cx(M.terra,41,62,-.5,-.14,-13,13);
  for(const s of[-1,1])piso(-37,41,s>0?7.3:-12,s>0?12:-7.3,0,(x,z)=>{const a=Math.abs(z),f=(((x+37)%7.8)+7.8)%7.8;if(a<8.1||a>11.2)return M.basalto;if(f<.9)return M.basalto;if(f>3.6&&f<4.7&&a>9&&a<10.4)return M.azul;return M.calc;},.025);
  for(const[a,b]of[[-46,-37],[41,46]])piso(a,b,-12,12,0,(x,z)=>Math.abs(z)<1.2||Math.abs(Math.abs(z)-6)<.5?M.basalto:Math.abs(Math.abs(z)-3.5)<.6?M.azul:M.calc,.02);
  for(let x=-33;x<40;x+=7.8)for(const s of[-1,1])roseta(x,s*9.7,.0,.72);roseta(-41,0,0,2.2);roseta(43.4,0,0,1.5);};
/* ======================= PLATAFORMAS ======================= */
const plataforma=(x0,x1,s,h,esc)=>{const a=12.1,b=26,z0=s>0?a:-b,z1=s>0?b:-a;cx(M.barro,x0+.12,x1-.12,-.4,h-.2,z0+(s>0?.12:0),z1-(s>0?0:.12));
  piso(x0,x1,z0,z1,h,(x,z)=>{const q=Math.abs(z)-a;return q<.8||x-x0<.8||x1-x<.8?M.calc:(Math.floor((x-x0)/2.6)+Math.floor(q/2.34))%5===0?M.calc:M.barro;},.012);
  for(let x=x0+.8;x<x1;x+=1.6)if(!esc.some(e=>Math.abs(x-e)<2.4))poe(M.calc,bloco(1.58,.3,.5,.06),m4(x,h-.05,s*(a+.1)),tom(.86,1.1));
  const n=Math.round(h/.15);for(const e of esc){escada(e,0,s*(a-n*.36+.1),s>0?PI:0,4.2,n,h/n,.36);for(const q of[-1,1]){const w=n*.36+.1;cx(M.barro,e+q*2.35-.24,e+q*2.35+.24,-.1,h+.2,s>0?a-w+.1:-a-.1,s>0?a+.1:-a+w-.1,.05,tom());for(let k=0;k<Math.ceil(w/1.2);k++){const L=w/Math.ceil(w/1.2);poe(M.calc,bloco(.62,.18,L-.02,.05),m4(e+q*2.35,h+.28,s*(a+.1-(k+.5)*L)),tom());}}}};
/* ======================= JARDINS SUSPENSOS NAS FACHADAS ======================= */
const fachada=(x0,x1,s,hp)=>{const zf=24.5,B=m4((x0+x1)/2,0,s*zf,s>0?PI:0),W=x1-x0,mx=s>0?-1:1,q=(mat,g,x,y,o,t,ry=0,rx=0,rz=0)=>poe(mat,g,B.clone().multiply(m4(x*mx,y,-o,ry,rx,rz)),t);const nv=Math.round(W/5),L=W/nv;
  /* térreo: lojas em arcos fundos */
  const H1=5.4+hp*.3,hw=H1-hp,F=[];for(let i=0;i<nv;i++)F.push({x:-W/2+(i+.5)*L,r:1.45,y:2.05});poe(M.barro,arcos(W,hw,1.5,F),B.clone().multiply(m4(0,hp,-.75)),1);
  q(M.breu,bloco(W,hw,.3,.01),0,hp+hw/2,6.2);q(M.barro,bloco(W,.3,5.5,.02),0,H1-.2,3.4);
  for(let i=0;i<=nv;i++){const x=-W/2+i*L;q(M.barro,bloco(1.1,hw,.55,.07),x,hp+hw/2,-.12,tom(.86,1.05));q(M.calc,bloco(1.3,.55,.75,.08),x,hp+.27,-.16,tom());q(M.calc,bloco(1.3,.28,.75,.06),x,H1-.62,-.16,tom());if(i<nv)q(M.barro,bloco(.5,hw,4.4,.03),x+L/2+L/2*(i%2?1:-1)*.98,hp+hw/2,3.6,.8);}
  F.forEach((f,i)=>{aduelas([M.barro,M.calc,M.barro],B.clone().multiply(m4(f.x*mx,hp,.06)),0,f.y,0,f.r,.46,.34,13);q(M.calc,bloco(3.4,.16,1.7,.04),f.x,hp+.06,.6,tom());if(i%3===1)q(M.madeira,bloco(2.7,3.2,.12,.02),f.x,hp+1.6,1.4,tom());else{if(R()<.7)for(let k=0;k<4;k++){const w=B.clone().multiply(m4((f.x+r_(-1.1,1.1))*mx,hp+.1,-r_(1.6,2.8))),p=new THREE.Vector3().setFromMatrixPosition(w);vaso(p.x,p.y,p.z,k%3);}}});
  q(M.azul,bloco(W,.3,.24,.04),0,H1-.32,-.06);
  /* três alturas de jardim */
  const alt=[H1,H1+4.6,H1+8.8],rec=[0,4.6,8.4];
  for(let t=0;t<3;t++){const y=alt[t],o=rec[t],w=W-t*2.2;
    for(let x=-w/2+.8;x<w/2;x+=1.6)q(M.calc,bloco(1.58,.32,.9,.06),x,y+.08,o-.12,tom(.85,1.1));
    /* canteiro, terra e canal de rega com bicas */
    q(M.barro,bloco(w,.7,.3,.05),0,y+.5,o-.02);q(M.terra,bloco(w-.4,.3,1.2,.05),0,y+.55,o+.7);q(M.calc,bloco(w,.42,.16,.03),0,y+.4,o+1.4);q(M.calc,bloco(w,.42,.16,.03),0,y+.4,o+1.95);const ca=new THREE.PlaneGeometry(w,.42);ca.rotateX(-PI/2);q(M.agua,ca,0,y+.5,o+1.67);
    for(let x=-w/2+1.2;x<w/2-1;x+=r_(1.5,2.9)){const p=new THREE.Vector3().setFromMatrixPosition(B.clone().multiply(m4(x*mx,y+.85,-(o-.28))));if(R()<.86)pend(p.x,p.y+.1,p.z,(s>0?PI:0)+r_(-.12,.12),r_(.75,1.25)*(t===0?.8:.95));}
    for(let x=-w/2+1;x<w/2-1;x+=r_(.9,1.7)){const p=new THREE.Vector3().setFromMatrixPosition(B.clone().multiply(m4(x*mx,y+.6,-(o+.7))));modelo('junco',m4(p.x,p.y,p.z,R()*6,0,0,r_(.45,.8)),[.30,.33,.17]);}
    for(let x=-w/2+3;x<w/2-2;x+=r_(6.5,10)){const p=new THREE.Vector3().setFromMatrixPosition(B.clone().multiply(m4(x*mx,y+.4,-(o+1)))),z=r_(.62,.95);modelo('tamareira',m4(p.x,p.y,p.z,R()*6,0,0,z),[.8,.82,.66]);}
    /* bica e fio de água que cai no andar de baixo */
    if(t)for(let k=0;k<2;k++){const x=(-.28+k*.55)*w+r_(-2,2);q(M.calc,bloco(.5,.26,1.1,.05),x,y+.1,o-.45);const h=t===1?4.3:3.9,g=new THREE.PlaneGeometry(.26,h,1,8);q(M.queda,g,x,y-h/2+.05,o-1.0,1);}
    if(t<2){/* galeria de colunas sob o andar seguinte */
      const o2=rec[t+1],hc=alt[t+1]-y;q(M.barro,bloco(w-1.6,hc,.6,.04),0,y+hc/2,o2+2.6);const n=Math.round(w/3.4);for(let i=0;i<=n;i++){const x=-w/2+1.2+(w-2.4)*i/n;poe(M.lisaUV,coluna(hc-.9,.34),B.clone().multiply(m4(x*mx,y+.05,-(o2+.45),R()*6)),tom(.84,1.1));q(M.calc,bloco(1.15,.2,1.0,.05),x,y+hc-.88,o2+.45,tom());if(i<n&&i%2){q(M.breu,bloco(1.2,2.5,.1,.01),x+(w-2.4)/n/2,y+1.3,o2+2.28);q(M.calc,bloco(1.6,.28,.4,.04),x+(w-2.4)/n/2,y+2.68,o2+2.25,tom());}}
      q(M.madeira,bloco(w-.8,.34,.5,.04),0,y+hc-.6,o2+.45);for(let x=-w/2+.7;x<w/2;x+=.8)q(M.madeira,bloco(.2,.24,3.2,.02),x,y+hc-.32,o2+1.2,tom(.7,1.2));q(M.azul,bloco(w-.5,.22,.7,.04),0,y+hc-.14,o2+.4);}
    else{q(M.barro,bloco(w-3,2.6,.7,.05),0,y+1.3,o+3.4);for(let x=-w/2+2.6;x<w/2-2;x+=3.2)q(M.barro,bloco(1.2,2.6,.4,.05),x,y+1.3,o+3,tom());const a=new THREE.Vector3().setFromMatrixPosition(B.clone().multiply(m4(0,0,-(o+3.4))));ameias(x0+3.4,x1-3.4,a.z,a.z,y+2.6,.8);}
  }
  /* topos e fundo cheios */
  for(const e of[-1,1]){q(M.barro,bloco(1.6,alt[1]-hp+.6,5.4,.08),e*(W/2-.4),(alt[1]+hp)/2,3.0,tom(.9,1));q(M.barro,bloco(1.6,alt[2]+.8,6,.08),e*(W/2-1.5),alt[2]/2,8,tom(.9,1));}
  q(M.barro,bloco(W-1,alt[2],1,.05),0,alt[2]/2,14);
  for(let i=0;i<Math.round(W/9);i++){const p=new THREE.Vector3().setFromMatrixPosition(B.clone().multiply(m4((-W/2+4+i*9+r_(-1.5,1.5))*mx,hp-.1,.05)));modelo(R()<.5?'hera1':'hera3',m4(p.x,p.y,p.z,s>0?PI:0,0,0,r_(1.1,1.6)),[.62,.68,.48]);}
};
/* ======================= PORTÃO ======================= */
const portao=(X)=>{const face=(z,y,o=0)=>m4(X-o,y,z,-PI/2);
  const torre=(z,w,h)=>{cx(M.basalto,X-.3,X+6.3,-.2,1.5,z-w/2-.3,z+w/2+.3,.14);poe(M.esmalte,talude(6,h-1.5,w,.008),m4(X+3,1.5+(h-1.5)/2,z),1);
    for(const e of[-1,1])cx(M.esmalte,X-.28,X+1.2,1.5,h-1.3,z+e*(w/2-.75)-.6,z+e*(w/2-.75)+.6,.07,.9);
    const fil=[['leao',2.6],['mushussu',5.2],['touro',7.8],['mushussu',10.4]];fil.forEach(([a,y])=>{cx(M.calc,X-.12,X+.1,y-.32,y-.16,z-w/2+1.4,z+w/2-1.4,.03,tom());cx(M.ouro,X-.09,X+.1,y+2.12,y+2.24,z-w/2+1.4,z+w/2-1.4,.03);if(y+2.2<h-1)for(const e of[-1,1])modelo(a,m4(X-.02,y,z+e*1.62,-PI/2,0,0,new THREE.Vector3(1.02,1.02,1.4)),a==='leao'?[.62,.62,.68]:tom(.88,1));});
    /* friso de rosetas, cornija e ameias */
    cx(M.azul,X-.16,X+6.1,h-1.25,h-.55,z-w/2-.1,z+w/2+.1,.05);for(let k=0;k<Math.round(w/.72);k++){const zz=z-w/2+.4+k*.72;for(let p=0;p<8;p++)ins('fp',()=>{const g=new THREE.SphereGeometry(1,7,4);g.scale(.11,.05,.03);g.translate(.13,0,0);return g;},M.calc,face(zz,h-.9,.18).multiply(m4(0,0,0,0,0,p*PI/4)),1);ins('fm',()=>new THREE.SphereGeometry(.05,7,5),M.ouro,face(zz,h-.9,.2),1);}
    cx(M.calc,X-.5,X+6.5,h-.55,h-.2,z-w/2-.45,z+w/2+.45,.08);cx(M.barro,X-.35,X+6.35,h-.2,h+.5,z-w/2-.3,z+w/2+.3,.05);ameias(X-.1,X-.1,z-w/2,z+w/2,h+.5,1.05,M.esmalte);ameias(X+6.1,X+6.1,z-w/2,z+w/2,h+.5,1.05,M.esmalte);for(const e of[-1,1])ameias(X+.6,X+5.6,z+e*w/2,z+e*w/2,h+.5,1.05,M.esmalte);};
  torre(-8.4,8.4,15.4);torre(8.4,8.4,15.4);
  /* vão central: arco de volta inteira com três anéis de aduelas */
  const r=2.55,ys=5.6,Bp=m4(X+2.2,0,0,-PI/2);poe(M.esmalte,arcos(8.6,12.2,3.4,[{x:0,r:r+.02,y:ys}]),Bp,1);for(const[a,d,mt]of[[0,.36,[M.barro,M.calc]],[.52,.24,[M.azul]],[.80,.32,[M.calc,M.barro,M.barro]]])aduelas(mt,m4(X+.5,0,0,-PI/2),0,ys,0,r+a,a===.52?.26:.5,d+.1,a?25:19);
  for(const e of[-1,1]){cx(M.basalto,X+.2,X+4,0,1.3,e*(r+.5)-.55,e*(r+.5)+.55,.08);poe(M.lisaUV,coluna(ys-.1,.36),m4(X+.05,0,e*(r+1.0),R()),tom());cx(M.calc,X-.45,X+.7,ys-.15,ys+.18,e*(r+1.0)-.55,e*(r+1.0)+.55,.05,tom());
    /* porta de madeira com chapas e cravos, meio aberta */
    const D=m4(X+3.6,0,e*(r-.05),e>0?-PI/2+1.15:-PI/2-1.15);for(let k=0;k<6;k++)poe(M.madeira,bloco(.4,k<1?6:ys+.9-k*.02,.16,.02),D.clone().multiply(m4(-e*(k*.42+.2),3.3,0)),tom(.8,1.3));for(const y of[.7,2.4,4.1,5.7]){poe(M.bronze,bloco(2.5,.3,.24,.03),D.clone().multiply(m4(-e*1.25,y,0)),tom(.8,1.1));for(let k=0;k<7;k++)ins('cv',()=>new THREE.SphereGeometry(.07,8,6),M.bronze,D.clone().multiply(m4(-e*(.2+k*.36),y,.13)),1.1);for(let k=0;k<7;k++)ins('cv',()=>0,M.bronze,D.clone().multiply(m4(-e*(.2+k*.36),y,-.13)),1.1);}}
  cx(M.azul,X+.3,X+4,11.45,11.95,-4.2,4.2,.05);cx(M.calc,X-.1,X+4.3,12.1,12.5,-4.3,4.3,.08);ameias(X+.3,X+.3,-4.1,4.1,12.5,1,M.esmalte);for(const z of[-2.6,0,2.6])modelo('mushussu',m4(X+.46,9.3,z,-PI/2,0,0,new THREE.Vector3(.95,.95,1.4)),1);
  piso(X-1,X+9,-4.2,4.2,.02,(x,z)=>Math.abs(z)<.6?M.azul:M.calc,.01);
  /* muros até as fachadas, torres menores */
  for(const s of[-1,1]){const z0=s*12.6,z1=s*38;cx(M.barro,X+1,X+4.6,-.2,10.2,Math.min(z0,z1),Math.max(z0,z1),.08);for(let z=14;z<38;z+=2.4)cx(M.barro,X+.55,X+1.2,0,9.6,s*z-.55,s*z+.55,.06,tom(.88,1.04));cx(M.basalto,X+.5,X+4.8,-.2,1,Math.min(z0,z1),Math.max(z0,z1),.08);cx(M.calc,X+.7,X+4.8,10.2,10.5,Math.min(z0,z1),Math.max(z0,z1),.06);ameias(X+1.1,X+1.1,z0,z1,10.5,.95);
    /* guardião de pedra sobre plinto */
    cx(M.basalto,X-6.2,X-.35,-.1,1.1,s*9-2.5,s*9+2.5,.12,tom());cx(M.calc,X-6.35,X-.3,1.1,1.36,s*9-2.65,s*9+2.65,.06,tom());modelo(s>0?'gdir':'gesq',m4(X-3.3,1.34,s*9,s*.30),1);braseiro(X-5.9,0,s*5.2,1.15);}
};
/* ======================= ZIGURATE ======================= */
const zigurate=(XC)=>{const T=[[42,46,11],[29,32,8.5],[18,20,7]],XB_=XC,DX=[0,3.4,5.6];let y=0;const fr=[];
  T.forEach(([dx,dz,h],i)=>{const inc=.07,XC=XB_+DX[i];poe(M.barro,talude(dx,h,dz,inc),m4(XC,y+h/2,0),1);poe(M.basalto,bloco(dx+.7,1,dz+.7,.12),m4(XC,y+.45,0),1);fr.push([XC-dx/2,y,h]);
    /* contrafortes e nichos, a pele das muralhas da Mesopotâmia */
    const n=Math.round(dz/2.6),nx=Math.round(dx/2.6),k=Math.atan(inc);for(let j=0;j<=n;j++){const z=-dz/2+1.2+(dz-2.4)*j/n;for(const e of[-1,1]){if(e<0&&Math.abs(z)<3)continue;ins('cf'+i,()=>bloco(1.15,h-.5,.7,.06),M.barro,m4(XC+e*(dx/2-inc*h/2+.06),y+h/2,z,e>0?PI/2:-PI/2,-k),tom(.86,1.08));}}
    for(let j=0;j<=nx;j++){const x=XC-dx/2+1.2+(dx-2.4)*j/nx;for(const e of[-1,1])ins('cf'+i,()=>0,M.barro,m4(x,y+h/2,e*(dz/2-inc*h/2+.06),e>0?0:PI,-k),tom(.86,1.08));}
    const tx=dx-2*inc*h,tz=dz-2*inc*h;poe(i===1?M.azul:M.calc,bloco(tx+.9,.5,tz+.9,.08),m4(XC,y+h-.1,0),i===1?.9:1);poe(M.barro,bloco(tx+.5,.7,tz+.5,.05),m4(XC,y+h+.1,0),1);y+=h;const X0=XC-tx/2,X1=XC+tx/2;for(const e of[-1,1]){ameias(X0+.3,X1-.3,e*(tz/2),e*(tz/2),y+.42,.8);ameias(X1,X1,-tz/2,tz/2,y+.42,.8);ameias(X0,X0,e*tz/2,e*3.6,y+.42,.8);}
    if(i<2)for(let k=0;k<7;k++)for(const e of[-1,1]){pend(X0-.12,y+.95,e*r_(5,tz/2-1),-PI/2+r_(-.1,.1),r_(.8,1.2));}
    if(i<2)for(const e of[-1,1]){modelo('tamareira',m4(X0+2.2,y+.2,e*(tz/2-2.6),R()*6,0,0,.8),[.8,.82,.66]);}});
  /* escada central em três lances, com guarda de degraus */
  const lances=[[33,11/33,.355,5.8],[26,8.5/26,.36,4.8],[21,7/21,.34,3.9]];let yy=0;lances.forEach(([n,e,p,w],i)=>{const fim=fr[i][0]+.56*(i===0?1:.85)+.35,x0=fim-n*p;escada(x0,yy+(i?.4:0),0,-PI/2,w,n,e,p,M.calc,.08);
    for(let k=0;k<n;k++)cx(M.barro,x0+k*p+.1,fim+.6,yy-.1,yy+(k+1)*e-.06+(i?.35:0),-w/2+.05,w/2-.05,.01,.8);
    for(const s of[-1,1])for(let k=0;k<n;k+=3)cx(M.barro,x0+k*p,x0+(k+3)*p+.02,yy-.1,yy+(k+3)*e+.62,s*(w/2+.45)-.45,s*(w/2+.45)+.45,.06,tom(.88,1.06));yy+=T[i][2];
    for(const s of[-1,1])braseiro(x0-.4,(i?yy-T[i][2]+.45:0),s*(w/2+1.5),1.1);});
  /* rampas laterais que sobem do canto para o meio */
  for(const s of[-1,1]){const H0=T[0][2],sh=new THREE.Shape();sh.moveTo(0,0);sh.lineTo(17.4,0);sh.lineTo(17.4,H0);sh.lineTo(16.2,H0);sh.closePath();const g=new THREE.ExtrudeGeometry(sh,{depth:2.9,bevelEnabled:false});poe(M.barro,g,m4(XC-21+(s>0?-2.4:.5),0,s*22.4,s>0?PI/2:-PI/2),.96);
    const n=40;for(let k=0;k<n;k++){const t=(k+.5)/n;poe(M.calc,bloco(2.8,.2,.5,.03),m4(XC-21-.95,H0*t+.02,s*(22.4-16.2*t),0,s*.0),tom(.84,1.06));if(k%3===0)poe(M.barro,bloco(.42,.95,1.32,.06),m4(XC-21-2.3,H0*t+.45,s*(22.4-16.2*t),0,0),tom());}}
  /* santuário com fogo aberto */
  XC=XB_+7;const S=y+.42;poe(M.basalto,bloco(9.4,.6,8.4,.1),m4(XC,S+.1,0,-PI/2),1);poe(M.esmalte,arcos(8.6,5,.8,[{x:0,r:1.25,y:2.2}]),m4(XC-3.4,S+.3,0,-PI/2),1);aduelas([M.calc,M.barro],m4(XC-3.8,S+.3,0,-PI/2),0,2.2,0,1.25,.42,.3,13);for(const e of[-1,1])cx(M.esmalte,XC-3.4,XC+3.4,S+.3,S+5.3,e*3.9-.4,e*3.9+.4,.05);cx(M.esmalte,XC+2.8,XC+3.6,S+.3,S+5.3,-4.3,4.3,.05);cx(M.calc,XC-4.1,XC+4,S+5.1,S+5.5,-4.7,4.7,.08);
  for(const e of[-1,1]){for(const a of[1.95,3.5])poe(M.lisaUV,coluna(4.6,.33),m4(XC-4.5,S+.35,e*a,R()),tom());}cx(M.madeira,XC-5,XC-3.6,S+4.9,S+5.15,-4.4,4.4,.04);ameias(XC-4,XC-4,-4.4,4.4,S+5.5,.75,M.esmalte);for(const e of[-1,1])ameias(XC-3.6,XC+3.6,e*4.4,e*4.4,S+5.5,.75,M.esmalte);
  poe(M.bronze,torno([[.02,0],[.5,.0],[.3,.3],[.35,.7],[1.1,1.1],[1.15,1.22],[.95,1.15],[.1,1.0]],20),m4(XC,S+5.5,0,0,0,0,1.5),1);FOGOS.push([XC,S+7.2,0,4.4]);fumo=[XC,S+8,0];FOGOS.push([XC-2.6,S+1.6,0,1.2]);};
/* ======================= VIDA NAS PLATAFORMAS ======================= */
const FR=[[.5,.16,.08],[.62,.42,.12],[.3,.34,.12],[.42,.26,.12],[.7,.6,.4]];
const vida=()=>{
  /* mercado, à esquerda, +0,9 */
  const y=.9;let c=0;for(let i=0;i<8;i++){const x=-27+i*7.6+r_(-.5,.5),z=-15.4-(i%2)*2.2,w=r_(3.8,5),d=r_(3,3.8);if([-22,2,24].some(e=>Math.abs(e-x)<1.6&&z>-14.5))continue;toldo(x,z,y,w,d,r_(2.7,3.2),CORES[c++%6].map(k=>k*r_(.8,1.05)),r_(-.08,.08),.7);mesa(x,y,z+.8,r_(-.06,.06),w*.72,1);
    for(let k=0;k<4;k++)monte(x-w*.27+k*w*.18,y+.89,z+.8+r_(-.15,.15),FR[(i+k)%5],.24);mesa(x+w*.28,y,z-.7,PI/2,1.6,.7);for(let k=0;k<5;k++)vaso(x-w*.4+R()*w*.5,y,z-r_(.4,1.3),k%3,r_(.7,1.1));if(i%3===1)for(let k=0;k<5;k++)poe(M.pano,new THREE.CylinderGeometry(.13,.13,1.9,12),m4(x-w*.5+.1,y+.16+(k>2?.24:0),z-.9+(k%3)*.28,0,0,PI/2),CORES[k%6]);if(i%3===0)for(let k=0;k<3;k++)poe(M.pano,torno([[.02,0],[.3,.02],[.36,.24],[.3,.5],[.14,.6],[.19,.7],[.02,.66]],12),m4(x+w*.55,y,z-.7+k*.72,R()),[.8,.68,.46]);}
  /* escribas e selos, à direita perto, +1,5: pergolado pesado */
  const y2=1.5;for(let i=0;i<5;i++){const x=-31+i*6.6;for(const z of[14.4,18.8]){poe(M.lisaUV,coluna(3.5,.27),m4(x,y2,z,R()),tom());poe(M.calc,bloco(.95,.16,.85,.04),m4(x,y2+3.02,z),tom());}poe(M.madeira,bloco(.3,.34,5.6,.03),m4(x,y2+3.28,16.6),tom());if(i<4){for(let k=0;k<7;k++)poe(M.madeira,bloco(.16,.2,5.4,.02),m4(x+.8+k*.85,y2+3.62,16.6,0,0,r_(-.02,.02)),tom(.7,1.2));for(const z of[14.4,18.8])poe(M.madeira,bloco(6.7,.3,.26,.03),m4(x+3.3,y2+3.4,z),tom());poe(M.pano,pano(5.6,3.6,.22),m4(x+3.3,y2+3.32,16.4),CORES[[3,1,2,4][i]]);
    mesa(x+3.3,y2,16.8,0,2.4,.9);for(let k=0;k<7;k++)poe(M.lisa,bloco(.2,.05,.14,.015),m4(x+2.4+k*.27,y2+.93,16.8+r_(-.25,.25),R()),[.8,.6,.42]);for(let k=0;k<3;k++)vaso(x+1.2+k*.5,y2,18.1,k,.7);}}
  for(let i=0;i<7;i++){const x=-28+i*3.9;const p=[x,y2+3.7,14.2];if(i%2)pend(p[0],p[1]+.2,p[2],PI,.42);}
  /* oferendas, à direita ao fundo, +2,4: altar, tigelas, fogo */
  const y3=2.4;cx(M.basalto,14,20,y3,y3+.32,15.4,19.4,.08);cx(M.calc,14.8,19.2,y3+.3,y3+.62,16.1,18.7,.07);cx(M.calc,15.7,18.3,y3+.6,y3+1.7,16.7,18.1,.09);cx(M.basalto,15.4,18.6,y3+1.7,y3+1.92,16.45,18.35,.05);for(let k=0;k<6;k++)vaso(15.9+k*.44,y3+1.92,17.2+r_(-.3,.3),2,.42);for(const x of[11.5,22.5])braseiro(x,y3,16,1.2);
  toldo(28,17,y3,6,4.6,3.6,[.5,.24,.18],0,.5);toldo(7.5,17.2,y3,5,4.4,3.4,[.66,.6,.46],0,.5);mesa(28,y3,17,0,3,.9);for(let k=0;k<5;k++)monte(27+k*.5,y3+.89,17,FR[k],.22);
  /* gente do jogo, para escala */
  const G=[[-41,0,2.4,1.6],[-39,0,-3.2,1.9],[-19,Y0,4,1.4],[-17.6,Y0,4.6,1.7],[-9,Y0,-4.2,-1.4],[1,Y0,4.4,1.6],[4,Y0+.33,.3,1.57],[12,Y0,-3.8,1.5],[25,Y0,3.9,-1.5],[-24,0,-9.8,1.6],[-12,0,9.4,-1.5],[-4,0,-10,.2],[9,0,10,1.5],[18,0,-9.6,-1.7],[31,0,9,1.7],[36,0,-3,1.5],[37.4,0,-1.8,1.6],[-26,.9,-14.1,3.1],[-24.6,.9,-13.8,2.8],[-11,.9,-14,3.2],[3.4,.9,-14.2,3],[12,.9,-16.4,2.6],[-26,1.5,15.6,.1],[-19.6,1.5,15.7,.3],[-12.6,1.5,18,PI],[17,2.4,15,.0],[13,2.4,14.6,.6],[40,0,4.4,-1.5],[-33,-1.5,-2,1.5],[56,0,1,1.6]];G.forEach(([x,Y,z,ry],i)=>pessoa(i*5+3,x,Y,z,ry));};
/* ======================= UMA RUA (casas de pátio, fachada quase cega) ======================= */
const casario=()=>{const casa=(x0,x1,z0,z1,h,f)=>{const y=0;const pele=R()<.7?M.reboco:M.barro;poe(pele,talude(x1-x0,h,Math.abs(z1-z0),.012),m4((x0+x1)/2,h/2,(z0+z1)/2),tom(.84,1.1));cx(M.basalto,x0-.08,x1+.08,-.2,.75,z0-.08,z1+.08,.08,tom());cx(M.calc,x0-.12,x1+.12,h-.1,h+.12,z0-.12,z1+.12,.05,tom());ameias(x0+.3,x1-.3,f>0?z1-.3:z0+.3,f>0?z1-.3:z0+.3,h+.1,.55);if(!f)return;const z=f>0?z1:z0,ry=f>0?0:PI,B=(x,Y,o)=>m4(x,Y,z+f*o,ry);
    for(let x=x0+.9;x<x1-.5;x+=2.3)poe(pele,bloco(.85,h-.8,.3,.05),B(x,h/2,.03),tom(.84,1.06));const px=(x0+x1)/2+r_(-.4,.4)+.25;poe(M.barro,bloco(2.5,3.6,.7,.08),B(px,1.8,.12),tom(.95,1.1));poe(M.breu,bloco(1.35,2.5,.1,.01),B(px,1.3,.44));aduelas([M.calc,M.barro],B(px,2.35,.36),0,0,0,.72,.32,.36,9);const s=new THREE.Shape();s.moveTo(-.7,0);s.lineTo(.7,0);s.lineTo(.7,2.35);s.absarc(0,2.35,.7,0,PI,false);poe(M.madeira,new THREE.ExtrudeGeometry(s,{depth:.08,bevelEnabled:false}),B(px,.05,.44),tom(.8,1.3));for(const q of[.7,1.8])poe(M.bronze,bloco(1.35,.12,.05,.01),B(px,q,.54));poe(M.calc,degrau(1.9,.2,.6,.04),B(px,.08,.6),tom());
    for(const o of[-1.9,1.9])if(R()<.75){const w=px+o,Y=h-1.7;poe(M.breu,bloco(.6,.85,.1,.01),B(w,Y,.12));for(let k=0;k<4;k++)poe(M.madeira,bloco(.05,.86,.05,.008),B(w-.21+k*.14,Y,.2),1);poe(M.calc,bloco(.95,.14,.3,.03),B(w,Y-.5,.12),tom());poe(M.madeira,bloco(1,.16,.26,.02),B(w,Y+.5,.12),tom());}
    for(let x=x0+.7;x<x1-.3;x+=1.15)poe(M.madeira,new THREE.CylinderGeometry(.08,.09,1,8),B(x,h-.55,.3).multiply(m4(0,0,0,0,PI/2)),tom(.8,1.3));if(R()<.6)pend(px+r_(-2,2),h+.15,z+f*.14,ry,r_(.6,.9));for(let k=0;k<3;k++)vaso(px+r_(1.3,2.4)*(R()<.5?-1:1),.0,z+f*.75,k,r_(.7,1.1));};
  const curva=x=>1.8*Math.sin((x+44)*.075);let x=-48;const W=2.55;while(x>-96){const w=r_(6,8.6),c=curva(x-w/2);casa(x-w,x,c-W-9-R()*.5,c-W+r_(-.35,.35),r_(5.6,8.8),1);const c2=curva(x-w/2-1.5);casa(x-w-2,x-2,c2+W+r_(-.3,.3),c2+W+9,r_(5.4,8.6),-1);x-=w+.05;}
  piso(-97,-46,-5,5,.0,(X,z)=>{const c=curva(X),a=Math.abs(z-c);return a>W+.9?null:a<.42?M.basalto:M.calc;},.03);cx(M.terra,-98,-46,-.5,-.14,-6,6);
  for(const[X,h,k]of[[-56,5.1,0],[-63,5.5,3],[-71,5,1],[-80,5.3,5]]){poe(M.pano,pano(3.8,5.4,.6),m4(X,h,curva(X),0,.05),CORES[k].map(v=>v*.95));for(const e of[-1,1])poe(M.madeira,new THREE.CylinderGeometry(.06,.06,5.2,8),m4(X+e*1.9,h+.02,curva(X),0,PI/2),1);}
  pessoa(3,-58,0,curva(-58)+.6,1.6);pessoa(7,-65,0,curva(-65)-.9,-1.4);pessoa(2,-73,0,curva(-73)+.4,1.5);pessoa(6,-66,0,curva(-66)-.2,1.5);
  /* massa da cidade em volta, para a vista alta */
  /* quarteirões de casas de pátio: quatro alas em volta de um vazio, com árvore, terraço e escada */
  const patio=(X,z,w,d,h,s)=>{const k=2.5,f=new THREE.Shape();f.moveTo(-w/2,-d/2);f.lineTo(w/2,-d/2);f.lineTo(w/2,d/2);f.lineTo(-w/2,d/2);const o=new THREE.Path();const a=w/2-k,b=d/2-k;o.moveTo(-a,-b);o.lineTo(-a,b);o.lineTo(a,b);o.lineTo(a,-b);f.holes.push(o);const g=new THREE.ExtrudeGeometry(f,{depth:h,bevelEnabled:false});g.rotateX(-PI/2);const pl=R()<.6?M.reboco:M.barro;poe(pl,g,m4(X,0,z),tom(.8,1.08));
    for(const e of[-1,1]){cx(pl,X-w/2,X+w/2,h,h+.75,z+e*(d/2-.16)-.16,z+e*(d/2-.16)+.16,.04,tom());cx(pl,X+e*(w/2-.16)-.16,X+e*(w/2-.16)+.16,h,h+.75,z-d/2,z+d/2,.04,tom());cx(pl,X-a,X+a,h,h+.4,z+e*b-.1,z+e*b+.1,.03,tom());}
    cx(M.basalto,X-w/2-.08,X+w/2+.08,-.2,.6,z-d/2-.08,z+d/2+.08,.05);if(R()<.5)cx(pl,X-w/2+.1,X-w/2+k,h,h+2.6,z-d/2+.1,z-d/2+k+1,.06,tom());if(R()<.45)poe(M.pano,pano(2.3,3.4,.2),m4(X+w/2-k/2-.1,h+2.1,z+r_(-1,1)),CORES[R()*6|0]);
    for(let x=X-w/2+1.4;x<X+w/2-1;x+=2.2)if(R()<.6){poe(M.breu,bloco(.5,.75,.08,.01),m4(x,h-1.6,z-s*(d/2+.0)),1);poe(M.calc,bloco(.8,.12,.24,.03),m4(x,h-2.08,z-s*(d/2)),tom());}
    if(R()<.55)modelo('tamareira',m4(X,.4,z,R()*6,0,0,r_(.85,1.2)),[.8,.82,.66]);for(let i=0;i<3;i++)if(R()<.5)pend(X+r_(-w/3,w/3),h+.75,z-s*(d/2+.12),s>0?PI:0,r_(.6,.9));};
  for(const s of[-1,1]){for(let X=-47;X<101;X+=11.2)for(let r=0;r<3;r++){const z=s*(46+r*13+r_(-1.2,1.2));if(Math.hypot(X-10,z)>98||(X>58&&Math.abs(z)<31))continue;patio(X+r_(-.8,.8),z,r_(8.6,10.2),r_(9,11),r_(4.5,8.2),s);}
    patio(-42.5,s*19.6,9.4,13.6,6.4,s);patio(-42.5,s*33,9.4,11,7.6,s);patio(55.8,s*30,6.8,9,6,s);}
  cx(M.reboco,37.2,46,-.2,.5,-24,-12.4,.06);cx(M.reboco,37.2,46,-.2,.5,12.4,24,.06);
  const ch=new THREE.CircleGeometry(400,48);ch.rotateX(-PI/2);
  /* o chão de terra não cobre a via rebaixada */
  const f=new THREE.Shape();f.absarc(0,0,420,0,PI*2);const o=new THREE.Path();o.moveTo(-38,-8);o.lineTo(42,-8);o.lineTo(42,8);o.lineTo(-38,8);f.holes.push(o);const g=new THREE.ShapeGeometry(f,40);g.rotateX(-PI/2);poe(M.terra,g,m4(0,-.2,0),[1.25,1.15,1.0]);};
/* ======================= LUZ, CÉU, FOGO, NÉVOA ======================= */
const SOL=new THREE.Vector3(-.74,.40,-.54).normalize();
const ceuM=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:{s:{value:SOL}},vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`uniform vec3 s;varying vec3 d;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(vec3(.42,.335,.25),vec3(.15,.175,.21),smoothstep(0.,.45,y));float a=max(dot(v,s),0.);c+=vec3(.9,.5,.2)*pow(a,6.)*.35;vec2 p=v.xz/(y+.16)*1.3;float k=0.,m=.5;for(int i=0;i<5;i++){k+=m*n(p);p=p*2.1+3.;m*=.5;}k=smoothstep(.42,.85,k);c=mix(c,mix(vec3(.20,.18,.18),vec3(.66,.46,.30),pow(a,1.5)*.8+.18),k*smoothstep(.02,.2,y)*.85);gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  }`});
const fogoTx=(cor)=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');const a=g.createRadialGradient(64,64,0,64,64,64);cor.forEach(([t,k])=>a.addColorStop(t,k));g.fillStyle=a;g.fillRect(0,0,128,128);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;};
const fogos=()=>{const a=fogoTx([[0,'rgba(255,220,150,1)'],[.25,'rgba(255,150,50,.75)'],[.6,'rgba(200,60,10,.22)'],[1,'rgba(0,0,0,0)']]),halo=new THREE.SpriteMaterial({map:a,blending:THREE.AdditiveBlending,depthWrite:false,opacity:.30}),fm=fogoTx([[0,'rgba(120,108,98,.55)'],[.5,'rgba(100,92,86,.25)'],[1,'rgba(90,84,80,0)']]);
  const lin=(h,r)=>{const g=new THREE.PlaneGeometry(r,h,6,14);const p=g.attributes.position;for(let i=0;i<p.count;i++){const t=p.getY(i)/h+.5;p.setX(i,p.getX(i)*(Math.sin(Math.min(1,t*1.5+.12)*PI*.5)*(1-Math.pow(t,1.6))+.02)+Math.sin(t*7+r*9)*.06*r*t);p.setY(i,t*h);}return g;};
  const mm=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 u;void main(){float t=u.y,e=1.-pow(abs(u.x-.5)*2.,2.);vec3 c=mix(vec3(1.4,.85,.32),vec3(.8,.16,.02),t);gl_FragColor=vec4(c*e*(1.-t*.75),e*(1.-t));}'});
  for(const[x,y,z,s]of FOGOS){for(let k=0;k<4;k++){const f=new THREE.Mesh(lin(r_(.5,.95)*s,.42*s),mm);f.position.set(x+r_(-.12,.12)*s,y-.1*s,z+r_(-.12,.12)*s);f.rotation.y=k*PI/4+R()*.3;cena.add(f);}const h=new THREE.Sprite(halo);h.position.set(x,y+.3*s,z);h.scale.setScalar(2.6*s);cena.add(h);}
  for(const[x,y,z]of[[34.8,2.8,0],[40,3,5],[40,3,-5],[17,5,15]]){const l=new THREE.PointLight(0xff8a3c,26,14,1.9);l.position.set(x,y,z);cena.add(l);}
  for(let i=0;i<26;i++){const t=i/26,m=new THREE.SpriteMaterial({map:fm,transparent:true,depthWrite:false,opacity:.55*(1-t)});const q=new THREE.Sprite(m);q.position.set(fumo[0]+t*t*16+r_(-.6,.6)*t*4,fumo[1]+t*24,fumo[2]+t*8+r_(-.6,.6)*t*4);q.scale.setScalar(1.6+t*11);q.material.rotation=R()*6;cena.add(q);}
  /* névoa baixa: na água e no portão */
  const nm=fogoTx([[0,'rgba(196,176,150,.5)'],[.5,'rgba(186,168,146,.2)'],[1,'rgba(180,165,145,0)']]);for(let i=0;i<34;i++){const gate=i>21,q=new THREE.Sprite(new THREE.SpriteMaterial({map:nm,transparent:true,depthWrite:false,opacity:gate?.20:.14}));q.position.set(gate?r_(47,58):r_(XA,XB),gate?r_(.8,3):Y0+r_(.1,.6),r_(-5,5));q.scale.set(r_(7,13),r_(1.6,3.4),1);cena.add(q);}};
/* ======================= MONTA ======================= */
export const LARG=1600,ALT=900;let ren,cam;
/* o kit sem a praça, para quem monta outra cena com as mesmas peças */
export const prepara=async()=>{fazMateriais();M.queda=new THREE.MeshStandardMaterial({color:0xb8c4c0,transparent:true,opacity:.34,roughness:.15,side:THREE.DoubleSide,depthWrite:false});M.gente=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.92});
  const A=await Promise.all(['relevos','guardioes','plantas'].map(n=>abre(new URL(n+'.bin',import.meta.url).href)));PC=Object.assign({},...A);const rlv=(n,h,m)=>{const q=norma(PC[n],h);const kz=m/q.s.z;for(const p of q)p.g.scale(1,1,kz);PC[n]=q;};rlv('leao',1.92,.26);rlv('touro',1.92,.24);rlv('mushussu',1.92,.24);
  for(const n of['leao','touro','mushussu'])for(const p of PC[n]){p.m.color.setRGB(.86,.86,.88);p.m.roughness=.7;}
  {const q=norma(PC.lamassu,5.7);q.forEach(p=>{p.m.roughness=.92;pedra(p.m);});const vira=k=>q.map(p=>{const g=p.g.clone();if(k)g.rotateY(PI);else{g.scale(-1,1,1);const a=g.index.array;for(let i=0;i<a.length;i+=3){const t=a[i];a[i]=a[i+1];a[i+1]=t;}const n=g.attributes.normal;for(let i=0;i<n.count;i++)n.setX(i,-n.getX(i));}return{g,m:p.m};});PC.gdir=vira(1);PC.gesq=vira(0);}PC.braseiro=norma(PC.braseiro,1.35);PC.braseiro.forEach(p=>{p.m.metalness=.6;p.m.roughness=.6;});
  const pe=(n,h)=>PC[n]=norma(PC[n],h);pe('pend1',3.6);pe('pend2',3.8);pe('hera1',2.6);pe('hera3',3.3);pe('tamareira',7);pe('junco',1.55);for(const n of['pend1','pend2','hera1','hera3','tamareira','junco'])for(const p of PC[n]){p.m.roughness=.95;p.m.alphaTest=p.m.alphaTest?.4:0;}
  for(const n of['pend1','pend2'])PC[n]=PC[n].filter(p=>/Hanging/.test(p.nome));
  GENTE=(await(await fetch(new URL('gente.json',import.meta.url).href)).json()).map(q=>{const g=new THREE.BufferGeometry(),p=new Float32Array(q.P.length);for(let i=0;i<p.length;i+=3){p[i]=q.P[i]/2000;p[i+1]=(q.P[i+1]-q.mi)/2000;p[i+2]=q.P[i+2]/2000;}{const C=q.C,I=[];for(let i=0;i<q.I.length;i+=3){let k=0;let a=q.I[i]*3,mx=Math.max(C[a],C[a+1],C[a+2]),mn=Math.min(C[a],C[a+1],C[a+2]);const vareta=C[a]===237&&C[a+1]===168&&C[a+2]===120||C[a]===74&&C[a+1]===76&&C[a+2]===87;if(!vareta&&!(mn>40&&mx-mn<26&&Math.hypot(p[a],p[a+2])>.25))I.push(q.I[i],q.I[i+1],q.I[i+2]);}q.I=I;}g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('color',new THREE.BufferAttribute(new Float32Array(q.C.map(v=>v/255)),3));g.setIndex(q.I);g.computeVertexNormals();return g;});};
export const monta=async()=>{ren=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true,powerPreference:'high-performance'});ren.setPixelRatio(1);ren.setSize(LARG,ALT,false);ren.toneMapping=THREE.ACESFilmicToneMapping;ren.toneMappingExposure=1.18;ren.shadowMap.enabled=true;ren.shadowMap.type=THREE.PCFSoftShadowMap;document.body.appendChild(ren.domElement);cam=new THREE.PerspectiveCamera(60,LARG/ALT,.1,900);
  await prepara();
  const ceu=new THREE.Mesh(new THREE.SphereGeometry(600,32,20),ceuM);const cs=new THREE.Scene();cs.add(ceu.clone());cena.environment=new THREE.PMREMGenerator(ren).fromScene(cs,0,.1,900).texture;cena.add(ceu);
  via();rua();plataforma(-35,36,-1,.9,[-22,2,24]);plataforma(-35,.6,1,1.5,[-18]);plataforma(1.4,36,1,2.4,[17]);fachada(-36,-.4,-1,.9);fachada(.4,37,-1,.9);fachada(-36,.4,1,1.5);fachada(1.4,37,1,2.4);portao(46);zigurate(84);vida();casario();
  junta(cena);for(const k in I){const q=I[k];const g=q.g;copias(cena,g,q.mat,q.A,!/^(lj|rp|rm|ra|rc|fl|fp|fm|cv|fr)/.test(k));}
  fogos();cena.fog=new THREE.FogExp2(0,.0050);cena.fog.color.setRGB(.36,.29,.225);
  cena.add(new THREE.HemisphereLight(0x8a9cb8,0x6a563c,.95));const s=new THREE.DirectionalLight(0xffc592,4.1);s.castShadow=true;s.shadow.mapSize.set(4096,4096);s.shadow.bias=-.0004;s.shadow.normalBias=.05;s.shadow.camera.near=10;s.shadow.camera.far=330;cena.add(s,s.target);monta.sol=s;return ren;};
export const vista=(p,a,fov=58,foco=null,raio=44)=>{cam.position.set(...p);cam.lookAt(...a);cam.fov=fov;cam.updateProjectionMatrix();const s=monta.sol,f=foco||a;s.target.position.set(f[0],0,f[2]);s.position.copy(s.target.position).addScaledVector(SOL,150);const c=s.shadow.camera;c.left=c.bottom=-raio;c.right=c.top=raio;c.updateProjectionMatrix();s.target.updateMatrixWorld();cena.updateMatrixWorld();ren.render(cena,cam);return{tri:ren.info.render.triangles,des:ren.info.render.calls};};
export {cena,ren,cam};
export {I,FOGOS,CORES,tom,cx,ins,arcos,aduelas,ameia,ameias,escada,laje,piso,pano,toldo,vaso,mesa,monte,modelo,braseiro,pessoa,portao,zigurate};
