/* Ukhumar babilônica, fase 2: portão com guardiões e um trecho da via, em materiais finais. Fora do jogo. */
import {THREE,R,r_,M,fazMateriais,bloco,talude,degrau,torno,coluna,balaustre,m4,poe,junta,copias,abre,norma,pedra,quebra,comLod,atualizaLod,ralo,uF,uR,NFOGO} from './base.js';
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
const roseta=(x,z,y,r)=>{const n=12;ins('rc',()=>new THREE.CylinderGeometry(1,1,.12,36),M.basalto,m4(x,y+.0,z,0,0,0,new THREE.Vector3(r,1,r)),1);for(let i=0;i<n;i++){const a=i/n*2*PI;if(R()<.06)continue;ins('rp'+i%2,()=>{const h=new THREE.Shape();h.moveTo(.16,0);h.bezierCurveTo(.3,.10,.55,.21,.80,.17);h.quadraticCurveTo(.93,.12,.95,0);h.quadraticCurveTo(.93,-.12,.80,-.17);h.bezierCurveTo(.55,-.21,.3,-.10,.16,0);const g=new THREE.ExtrudeGeometry(h,{depth:.012,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:1,curveSegments:8});g.rotateX(-PI/2);return g;},i%2?M.calc:M.azul,m4(x,y+.052,z,-a,0,0,new THREE.Vector3(r,1,r)),i%2?tom(.9,1.1):tom(.8,1.2));if(i%2===0)0;}
 ins('rm',()=>{const g=new THREE.SphereGeometry(.13,24,6,0,PI*2,0,PI/2);g.scale(1,.35,1);return g;},M.ouro,m4(x,y+.055,z,0,0,0,new THREE.Vector3(r,.5*r,r)),1);ins('ra',()=>{const g=new THREE.TorusGeometry(1,.045,6,48);g.rotateX(PI/2);return g;},M.calc,m4(x,y+.05,z,0,0,0,new THREE.Vector3(r*1.02,.8,r*1.02)),1);};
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
const entulho=(x,y,z,n,raio)=>{for(let i=0;i<n;i++){const a=R()*6.3,q=Math.pow(R(),.7)*raio,k=r_(.35,1)*(1-q/raio*.4),bar=R()<.7;ins(bar?'cb':'cp',()=>{const g=bloco(bar?.3:.34,bar?.11:.24,bar?.16:.28,.03);const p=g.attributes.position;for(let j=0;j<p.count;j++){const f=Math.sin(p.getX(j)*31+p.getY(j)*47+p.getZ(j)*23)*.018;p.setXYZ(j,p.getX(j)+f,p.getY(j)+f*.7,p.getZ(j)-f);}g.computeVertexNormals();return g;},bar?M.barroP:M.calc,m4(x+Math.cos(a)*q,y+.04+(1-q/raio)*raio*.16*R(),z+Math.sin(a)*q*.7,R()*6,r_(-.5,.5),r_(-.6,.6),k),tom(.75,1.1));}};
/* ======================= VIA REBAIXADA ======================= */
const NP=8,XB=30,XA=XB-NP*3.7333,Y0=-3,PONTES=[7.5,20];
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
    const n=NP,L=(XB-XA)/n;
    for(let i=0;i<=n;i++){const x=XA+i*L,Q=B(x);poe(M.esmalte,bloco(.62,2.62,.42,.05),Q.clone().multiply(m4(0,Y0+1.3,.16)),tom(.8,1.05));poe(M.basalto,bloco(.8,.5,.6,.07),Q.clone().multiply(m4(0,Y0+.22,.2)),tom());poe(M.calc,bloco(.76,.2,.56,.05),Q.clone().multiply(m4(0,Y0+2.62,.2)),tom(.9,1.1));}
    for(let i=0;i<n;i++){const x=XA+(i+.5)*L,Q=B(x);poe(M.basalto,bloco(L-.8,.36,.36,.05),Q.clone().multiply(m4(0,Y0+.15,.06)),tom());poe(M.azul,bloco(L-.64,.14,.16,.03),Q.clone().multiply(m4(0,Y0+2.48,.03)),tom(.85,1.15));
      const an=['leao','leao','touro','mushussu'][i%4],lv=an==='leao'?.62:.92,kk=i===6&&s>0?[.26,.25,.24]:[lv*r_(.9,1.05),lv*.98,lv*1.04];const qb=(s>0&&i===2)||(s<0&&i===5);modelo(qb?an+'Q':an,Q.clone().multiply(m4(0,Y0+.42,.02)),kk);for(const e of[-1,1])poe(M.esmalte,bloco(.2,1.98,.24,.04),Q.clone().multiply(m4(e*(L/2-.40),Y0+1.38,.05)),tom(.9,1.1));if(qb)entulho(x,Y0,s*5.55,26,.9);
      for(let k=0;k<5;k++)ins('fl',()=>{const g=new THREE.SphereGeometry(.07,8,5,0,PI*2,0,PI/2);g.rotateX(PI/2);return g;},M.calc,Q.clone().multiply(m4((k-2)*.58,Y0+2.48,.11)),tom());}
    for(let x=XA+.7;x<XB;x+=1.4)poe(M.calc,bloco(1.38,.26,1.05,.05),m4(x,-.0,s*6.72,0,0,r_(-.005,.005)),tom(.84,1.1));
    /* guarda-corpo do passeio alto */
    for(let x=XA+.4;x<XB;x+=.46)if((x-XA)%3.7333>.5&&(x-XA)%3.7333<3.45&&R()>.02)ins('bl',balaustre,M.lisa,m4(x,.13,s*6.72,0,0,0,new THREE.Vector3(1.05,1.05,1.05)),tom());
    for(let i=0;i<=NP;i++){const x=XA+L*i;poe(M.calc,bloco(.55,1.05,.6,.06),m4(x,.62,s*6.72),tom());poe(M.calc,bloco(.7,.14,.74,.04),m4(x,1.2,s*6.72),tom());if(i<NP)for(const h of[-1,1])poe(M.calc,bloco(L/2-.29,.15,.42,.045),m4(x+L/2+h*(L/4-.14),.94+r_(-.006,.006),s*6.72,0,0,r_(-.004,.004)),tom());}
    /* limo e junco à beira da água */
    for(let i=0;i<10;i++){const x=r_(XA,XB);if(PONTES.some(q=>Math.abs(x-q)<2))continue;const n=2+R()*3|0;for(let k=0;k<n;k++)modelo('junco',m4(x+r_(-.4,.4),Y0-.72,s*r_(1.35,1.75),R()*6,0,0,r_(.45,.8)),[.30,.30,.17]);}
  }
  /* pontes baixas: arco abatido de aduelas, tabuleiro gasto */
  for(const x of PONTES){for(let i=0;i<9;i++){const t=(i-4)/4.5,y=Y0+.34*(1-t*t);poe(M.calc,bloco(2.7,.34,.56,.035),m4(x,y-.12,t*2.55,0,t*.27,0),tom(.84,1.08));}
    for(const e of[-1,1]){for(let i=0;i<9;i++){const t=(i-4)/4.5,y=Y0+.34*(1-t*t);poe(M.basalto,bloco(.26,.5,.57,.04),m4(x+e*1.42,y-.02,t*2.55,0,t*.27,0),tom(.9,1.3));}for(const f of[-1,1]){poe(M.calc,bloco(.5,.95,.5,.06),m4(x+e*1.42,Y0+.4,f*2.75),tom());poe(M.lisaUV,torno([[.02,0],[.2,.0],[.24,.12],[.17,.22],[.12,.29],[.02,.32]],22),m4(x+e*1.42,Y0+.87,f*2.75),tom());}}}
  /* duas descidas em cada ponta, com patamar */
  const larg=12.6;for(const[x,d]of[[XB,1]]){const ry=d<0?PI/2:-PI/2;/* −z local sobe para fora */
    escada(x,Y0,0,ry,larg,10,.15,.42);const p=x+d*4.2;cx(M.barro,Math.min(p,p+d*2.6),Math.max(p,p+d*2.6),Y0,-1.62,-6.3,6.3);piso(Math.min(p,p+d*2.6),Math.max(p,p+d*2.6),-6.3,6.3,-1.5,(X,Z)=>Math.abs(Z)<2.3?M.azul:M.calc,.0);roseta(p+d*1.3,0,-1.5,1.05);escada(p+d*2.6,-1.5,0,ry,larg,10,.15,.42);
    for(const s of[-1,1]){const x1=x+d*11,a=Math.min(x,x1),b=Math.max(x,x1);cx(M.barro,a,b,Y0-.2,-.1,s>0?6.3:-7.6,s>0?7.6:-6.3);for(let q=a+.7;q<b;q+=1.4)poe(M.calc,bloco(1.38,.24,1.3,.05),m4(q,.0,s*6.92),tom(.86,1.08));
      if(d>0)continue;cx(M.calc,x1-.6,x1+.6,-.1,1.3,s*6.95-.6,s*6.95+.6,.08,tom());cx(M.basalto,x1-.72,x1+.72,1.3,1.5,s*6.95-.72,s*6.95+.72,.05);braseiro(x1,1.5,s*6.95,.95);}}
};
/* ======================= NÍVEL DA RUA ======================= */
const rua=()=>{for(const s of[-1,1])cx(M.terra,XA-1,56,-.5,-.12,s>0?7.5:-15,s>0?15:-7.5);cx(M.terra,41,66,-.5,-.12,-15,15);
  for(const s of[-1,1])piso(XA,41,s>0?7.3:-12,s>0?12:-7.3,0,(x,z)=>{const a=Math.abs(z),f=(((x+37)%7.8)+7.8)%7.8;if(a<8.1||a>11.2)return M.basalto;if(f<.9)return M.basalto;if(f>3.6&&f<4.7&&a>9&&a<10.4)return M.azul;return M.calc;},.025);
  for(const[a,b]of[[41,49.4]])piso(a,b,-12,12,0,(x,z)=>Math.abs(z)<1.2||Math.abs(Math.abs(z)-6)<.5?M.basalto:Math.abs(Math.abs(z)-3.5)<.6?M.azul:M.calc,.02);
  for(let x=5;x<40;x+=7.8)for(const s of[-1,1])roseta(x,s*9.7,.0,.72);roseta(45.2,0,0,1.9);};
/* ======================= FUNDOS DO TRECHO ======================= */
const fundos=()=>{for(const s of[-1,1]){/* frente da plataforma e muro de jardim, só para fechar a vista */
    cx(M.barro,XA-1,41,-.4,.75,s>0?12.1:-16,s>0?16:-12.1);for(let x=XA;x<41;x+=1.6)poe(M.calc,bloco(1.58,.28,.6,.06),m4(x+.3,.82,s*12.35),tom(.86,1.1));
    piso(XA-1,41,s>0?12.6:-16,s>0?16:-12.6,.9,()=>M.barroP,.01);cx(M.barro,XA-1,49,.6,6.6,s>0?16:-17,s>0?17:-16);for(let x=XA+.4;x<48;x+=3.2){cx(M.barro,x-.6,x+.6,.7,6.5,s*15.9-.25,s*15.9+.25,.06,tom(.86,1.05));cx(M.basalto,x-.7,x+.7,.8,1.5,s*15.85-.32,s*15.85+.32,.06,tom());}
    for(let x=XA;x<48;x+=1.6)poe(M.calc,bloco(1.58,.3,1.4,.06),m4(x,6.72,s*16.4),tom(.85,1.1));for(let x=XA+1;x<47;x+=r_(1.6,3))pend(x,7.0,s*15.72,s>0?PI:0,r_(.8,1.25));for(let x=XA+3;x<46;x+=r_(6,9))modelo('tamareira',m4(x,6.6,s*17.6,R()*6,0,0,r_(.7,1)),[.8,.82,.66]);
    for(const x of[4,17.5,33])modelo(R()<.5?'hera1':'hera3',m4(x,.85,s*15.62,s>0?PI:0,0,0,r_(1.2,1.6)),[.62,.68,.48]);}
  /* cabeceira: muro de onde a água entra */
  cx(M.barro,XA-1.2,XA-.05,Y0-1.4,-.1,-7.6,7.6);poe(M.breu,new THREE.CircleGeometry(1.15,24,0,PI),m4(XA-.03,Y0-.3,0,PI/2),1);aduelas([M.calc,M.barro],m4(XA-.02,Y0-.32,0,PI/2),0,0,0,1.15,.36,.3,11);for(let z=-6.6;z<7;z+=1.4)poe(M.calc,bloco(1.38,.26,1.3,.05),m4(XA-.6,0,z,PI/2),tom());for(let z=-6;z<=6;z+=.46)ins('bl',balaustre,M.lisa,m4(XA-.5,.13,z,0,0,0,1.05),tom());for(const h of[-4.6,-1.53,1.53,4.6])poe(M.calc,bloco(3,.15,.42,.045),m4(XA-.5,.94,h,PI/2),tom());
  const G=[[44.6,0,3.2,-1.3],[45.6,0,2.4,-1.9],[27.6,Y0,4.3,1.5],[24,0,-10.9,1.2],[37.9,-.9,-3,1.4],[51.5,0,.9,-1.6]];G.forEach(([x,Y,z,ry],i)=>pessoa(i*4+3,x,Y,z,ry));
  const ch=new THREE.Shape();ch.absarc(0,0,420,0,PI*2);const o=new THREE.Path();o.moveTo(XA-1.1,-16);o.lineTo(66,-16);o.lineTo(66,16);o.lineTo(XA-1.1,16);ch.holes.push(o);const g=new THREE.ShapeGeometry(ch,40);g.rotateX(-PI/2);poe(M.terra,g,m4(0,-.2,0),[1.1,1.02,.92]);};
/* ======================= PORTÃO ======================= */
const portao=(X)=>{const face=(z,y,o=0)=>m4(X-o,y,z,-PI/2);
  const torre=(z,w,h)=>{cx(M.basalto,X-.3,X+6.3,-.2,1.5,z-w/2-.3,z+w/2+.3,.14);poe(M.esmalte,talude(6,h-1.5,w,.008),m4(X+3,1.5+(h-1.5)/2,z),1);
    for(const e of[-1,1])cx(M.esmalte,X-.28,X+1.2,1.5,h-1.3,z+e*(w/2-.75)-.6,z+e*(w/2-.75)+.6,.07,.9);
    const fil=[['leao',2.6],['mushussu',5.2],['touro',7.8],['mushussu',10.4]];fil.forEach(([a,y])=>{cx(M.calc,X-.12,X+.1,y-.32,y-.16,z-w/2+1.4,z+w/2-1.4,.03,tom());cx(M.ouro,X-.09,X+.1,y+2.12,y+2.24,z-w/2+1.4,z+w/2-1.4,.03);if(y+2.2<h-1)for(const e of[-1,1]){cx(M.esmalte,X-.13,X+.1,y-.14,y+2.08,z+e*3.02-.12,z+e*3.02+.12,.03,tom());modelo(a,m4(X-.02,y,z+e*1.62,-PI/2,0,0,new THREE.Vector3(1.02,1.02,1.4)),a==='leao'?[.62,.62,.68]:tom(.88,1));}cx(M.esmalte,X-.13,X+.1,y-.14,y+2.08,z-.12,z+.12,.03,tom());});
    for(let k=0;k<Math.round((w+.6)/.42);k++)ins('dt',()=>bloco(.26,.24,.3,.03),M.calc,m4(X-.3,h-.66,z-w/2-.2+k*.42,PI/2),tom());for(const e of[-1,1])for(let k=0;k<15;k++)ins('dt',()=>0,M.calc,m4(X+.1+k*.42,h-.66,z+e*(w/2+.26)),tom());
    /* friso de rosetas, cornija e ameias */
    cx(M.azul,X-.16,X+6.1,h-1.25,h-.55,z-w/2-.1,z+w/2+.1,.05);for(let k=0;k<Math.round(w/.72);k++){const zz=z-w/2+.4+k*.72;for(let p=0;p<8;p++)ins('fp',()=>{const g=new THREE.SphereGeometry(1,7,4);g.scale(.11,.05,.03);g.translate(.13,0,0);return g;},M.calc,face(zz,h-.9,.18).multiply(m4(0,0,0,0,0,p*PI/4)),1);ins('fm',()=>new THREE.SphereGeometry(.05,7,5),M.ouro,face(zz,h-.9,.2),1);}
    cx(M.calc,X-.5,X+6.5,h-.55,h-.2,z-w/2-.45,z+w/2+.45,.08);cx(M.barro,X-.35,X+6.35,h-.2,h+.5,z-w/2-.3,z+w/2+.3,.05);ameias(X-.1,X-.1,z-w/2,z+w/2,h+.5,1.05,M.esmalte);ameias(X+6.1,X+6.1,z-w/2,z+w/2,h+.5,1.05,M.esmalte);for(const e of[-1,1])ameias(X+.6,X+5.6,z+e*w/2,z+e*w/2,h+.5,1.05,M.esmalte);};
  torre(-8.4,8.4,15.4);torre(8.4,8.4,15.4);
  /* vão central: arco de volta inteira com três anéis de aduelas */
  const r=2.55,ys=5.6,Bp=m4(X+2.2,0,0,-PI/2);poe(M.esmalte,arcos(8.6,12.2,3.4,[{x:0,r:r+.02,y:ys}]),Bp,1);for(const[a,d,mt]of[[0,.36,[M.barro,M.calc]],[.52,.24,[M.azul]],[.80,.32,[M.calc,M.barro,M.barro]]])aduelas(mt,m4(X+.5,0,0,-PI/2),0,ys,0,r+a,a===.52?.26:.5,d+.1,a?25:19);
  for(const e of[-1,1]){cx(M.basalto,X+.2,X+4,0,1.3,e*(r+.5)-.55,e*(r+.5)+.55,.08);poe(M.lisaUV,coluna(ys-.1,.36),m4(X+.05,0,e*(r+1.0),R()),tom());cx(M.calc,X-.45,X+.7,ys-.15,ys+.18,e*(r+1.0)-.55,e*(r+1.0)+.55,.05,tom());
    /* porta de madeira com chapas e cravos, meio aberta */
    for(const y of[2.9])0;const D=m4(X+3.6,0,e*(r-.05),e>0?-PI/2+1.15:-PI/2-1.15);for(let k=0;k<6;k++)poe(M.madeira,bloco(.4,k<1?6:ys+.9-k*.02,.16,.02),D.clone().multiply(m4(-e*(k*.42+.2),3.3,0)),tom(.8,1.3));for(const y of[.42,2.0,3.6,5.2]){poe(M.bronze,bloco(2.5,.3,.24,.03),D.clone().multiply(m4(-e*1.25,y,0)),tom(.8,1.1));for(let k=0;k<7;k++)ins('cv',()=>new THREE.SphereGeometry(.07,8,6),M.bronze,D.clone().multiply(m4(-e*(.2+k*.36),y,.13)),1.1);for(let k=0;k<7;k++)ins('cv',()=>0,M.bronze,D.clone().multiply(m4(-e*(.2+k*.36),y,-.13)),1.1);}for(const f of[-1,1]){poe(M.bronze,new THREE.TorusGeometry(.17,.028,8,20),D.clone().multiply(m4(-e*2.15,2.72,f*.15)),1.2);poe(M.bronze,new THREE.SphereGeometry(.1,12,8),D.clone().multiply(m4(-e*2.15,2.9,f*.12)),1.1);}poe(M.madeira,new THREE.CylinderGeometry(.13,.13,6.8,10),D.clone().multiply(m4(0,3.4,0)),.8);}
  cx(M.azul,X+.3,X+4,11.45,11.95,-4.2,4.2,.05);cx(M.calc,X-.1,X+4.3,12.1,12.5,-4.3,4.3,.08);ameias(X+.3,X+.3,-4.1,4.1,12.5,1,M.esmalte);for(const z of[-2.6,0,2.6])modelo('mushussu',m4(X+.46,9.3,z,-PI/2,0,0,new THREE.Vector3(.95,.95,1.4)),1);
  piso(X-.2,X+9,-4.2,4.2,.02,(x,z)=>Math.abs(z)<.6?M.azul:M.calc,.01);
  /* soleira gasta por roda e pé */
  {const g=degrau(5.2,.2,1.1,.05);poe(M.basalto,g,m4(X+3.2,.06,0,-PI/2),1.1);for(const e of[-1,1])cx(M.basalto,X+2.6,X+3.9,0,.5,e*2.5-.32,e*2.5+.32,.06,tom());}
  /* placas de escrita: uma em cada ombreira e uma faixa na frente dos plintos */
  const placa=(w,h,m,u0,u1,v0,v1)=>{poe(M.calc,bloco(w+.22,h+.22,.12,.04),m.clone().multiply(m4(0,0,-.03)),tom(.95,1.05));const g=new THREE.PlaneGeometry(w,h),u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u0+(u1-u0)*u.getX(i),v0+(v1-v0)*u.getY(i));poe(M.cunei,g,m.clone().multiply(m4(0,0,.034)),1);};
  for(const e of[-1,1]){placa(1.5,2,m4(X+1.7,2.7,e*(r-.03),e>0?PI:0),0,.75,0,1);placa(4.3,.66,m4(X-6.24,.58,e*9,-PI/2),0,2.17,.33,.66);placa(4.6,.66,m4(X-3.4,.58,e*6.47,e>0?PI:0),.4,2.7,.66,.99);}
  /* o que o tempo largou: tijolo caído, areia no canto, mato na junta */
  entulho(X-.8,0,-12.2,34,1.3);entulho(X-.6,0,4.6,9,.5);entulho(X-6.9,0,11.3,14,.7);for(const[x,z,a,b]of[[X-.7,-12.4,1.6,1.3],[X-.4,12.5,1.5,1.2],[X-6.8,-11.6,1.1,.6],[X+1.2,4.3,1.1,.5],[41.8,-11.6,1.8,.7],[6,11.8,3,.5],[24,-11.8,3.4,.6]])poe(M.terra,new THREE.SphereGeometry(1,18,6,0,PI*2,0,PI/2),m4(x,-.03,z,R()*.4,0,0,new THREE.Vector3(a,.24,b)),[1.1,1.02,.9]);
  /* muros até as fachadas, torres menores */
  for(const s of[-1,1]){const z0=s*12.6,z1=s*27;cx(M.barro,X+1,X+4.6,-.2,10.2,Math.min(z0,z1),Math.max(z0,z1),.08);for(let z=14;z<27;z+=2.4)cx(M.barro,X+.55,X+1.2,0,9.6,s*z-.55,s*z+.55,.06,tom(.88,1.04));cx(M.basalto,X+.5,X+4.8,-.2,1,Math.min(z0,z1),Math.max(z0,z1),.08);cx(M.calc,X+.7,X+4.8,10.2,10.5,Math.min(z0,z1),Math.max(z0,z1),.06);ameias(X+1.1,X+1.1,z0,z1,10.5,.95);
    /* guardião de pedra sobre plinto */
    cx(M.basalto,X-6.2,X-.35,-.1,1.1,s*9-2.5,s*9+2.5,.12,tom());cx(M.calc,X-6.35,X-.3,1.1,1.36,s*9-2.65,s*9+2.65,.06,tom());modelo(s>0?'gdir':'gesq',m4(X-3.3,1.34,s*9,s*.30),1);braseiro(X-5.4,0,s*5.3,1.15);}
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
/* ======================= LUZ, CÉU, FOGO, NÉVOA ======================= */
const SOL=new THREE.Vector3(-.74,.40,-.54).normalize();
const ceuM=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:{s:{value:SOL}},vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`uniform vec3 s;varying vec3 d;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(vec3(.42,.335,.25),vec3(.15,.175,.21),smoothstep(0.,.45,y));float a=max(dot(v,s),0.);c+=vec3(.9,.5,.2)*pow(a,6.)*.35;vec2 p=v.xz/(y+.16)*1.3;float k=0.,m=.5;for(int i=0;i<5;i++){k+=m*n(p);p=p*2.1+3.;m*=.5;}k=smoothstep(.42,.85,k);c=mix(c,mix(vec3(.20,.18,.18),vec3(.66,.46,.30),pow(a,1.5)*.8+.18),k*smoothstep(.02,.2,y)*.85);gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  }`});
const fogoTx=(cor)=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');const a=g.createRadialGradient(64,64,0,64,64,64);cor.forEach(([t,k])=>a.addColorStop(t,k));g.fillStyle=a;g.fillRect(0,0,128,128);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;};
const uT={value:0};
const fogos=()=>{const a=fogoTx([[0,'rgba(255,220,150,1)'],[.25,'rgba(255,150,50,.75)'],[.6,'rgba(200,60,10,.22)'],[1,'rgba(0,0,0,0)']]),halo=new THREE.SpriteMaterial({map:a,blending:THREE.AdditiveBlending,depthWrite:false,opacity:.16});
  /* chama: língua recortada por ruído que sobe, sempre de frente para quem olha */
  const g=new THREE.PlaneGeometry(1,1);g.translate(0,.5,0);const mm=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{t:uT,r:uR},vertexShader:'varying vec2 u;varying float f;void main(){u=uv;vec4 c=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);f=fract(instanceMatrix[3].x*3.7+instanceMatrix[3].z*1.3);float s=length(instanceMatrix[0].xyz);c.xy+=vec2(position.x*.95,position.y*1.05)*s;gl_Position=projectionMatrix*c;}',fragmentShader:'varying vec2 u;varying float f;uniform float t;uniform sampler2D r;void main(){vec2 p=u;float T=t*.55+f*9.;float n=texture2D(r,vec2(p.x*.33+f,p.y*.22-T*.55)).r,m=texture2D(r,vec2(p.x*.75-f,p.y*.5-T*.95)).g;float y=p.y;p.x+=(n-.5)*.9*y+(m-.5)*.25*y;float w=mix(.34,.02,pow(y,.6))*(.7+.6*m);float d=1.-smoothstep(w*.35,w,abs(p.x-.5));float a=d*smoothstep(0.,.07,y)*(1.-smoothstep(.45,1.,y+(m-.5)*.75));a=smoothstep(.08,.75,a);vec3 c=mix(vec3(.55,.07,.006),vec3(.72,.30,.06),smoothstep(.15,.95,a*(1.2-y)));c=mix(c,vec3(.06,.05,.16),smoothstep(.16,0.,y)*.6);gl_FragColor=vec4(c*a*.85,a);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'});
  const im=new THREE.InstancedMesh(g,mm,FOGOS.length);im.frustumCulled=false;FOGOS.forEach(([x,y,z,s],i)=>{im.setMatrixAt(i,m4(x,y-.12*s,z,0,0,0,s));if(i<NFOGO&&s<2)uF.value[i].set(x,y,z,s);const h=new THREE.Sprite(halo);h.position.set(x,y+.3*s,z);h.scale.setScalar(2.4*s);cena.add(h);});cena.add(im);
  const l=new THREE.PointLight(0xff8a3c,30,13,1.9);l.position.set(44,2.6,0);l.intensity=0;for(const z of[-5.3,5.3]){const q=new THREE.PointLight(0xff9a50,15,12,1.9);q.position.set(44,2.4,z);cena.add(q);LUZ.push(q);}
  const fm=fogoTx([[0,'rgba(120,108,98,.55)'],[.5,'rgba(100,92,86,.25)'],[1,'rgba(90,84,80,0)']]);for(let i=0;i<14;i++){const t=i/14,q=new THREE.Sprite(new THREE.SpriteMaterial({map:fm,transparent:true,depthWrite:false,opacity:.6*(1-t)}));q.position.set(fumo[0]+t*t*16,fumo[1]+t*24,fumo[2]+t*8);q.scale.setScalar(2+t*12);q.material.rotation=R()*6;cena.add(q);}
  const nm=fogoTx([[0,'rgba(196,176,150,.5)'],[.5,'rgba(186,168,146,.2)'],[1,'rgba(180,165,145,0)']]);for(let i=0;i<12;i++){const gate=i>7,q=new THREE.Sprite(new THREE.SpriteMaterial({map:nm,transparent:true,depthWrite:false,opacity:gate?.2:.15}));q.position.set(gate?r_(51,60):r_(XA,XB),gate?r_(.8,2.6):Y0+r_(.0,.4),r_(-4,4));q.scale.set(r_(8,14),r_(1.6,3),1);q.userData.x=q.position.x;NEVOA.push(q);cena.add(q);}};
const LUZ=[],NEVOA=[];
/* água: reflexo real do lugar (cubo tirado uma vez no meio do canal, corrigido para a caixa da via), fundo turvo, onda miúda */
let agua;const fazAgua=()=>{const rt=new THREE.WebGLCubeRenderTarget(512,{type:THREE.HalfFloatType,generateMipmaps:true,minFilter:THREE.LinearMipmapLinearFilter}),cc=new THREE.CubeCamera(.3,300,rt),c=new THREE.Vector3((XA+XB)/2,Y0+.3,0);cc.position.copy(c);cena.add(cc);cc.updateMatrixWorld(true);cc.update(ren,cena);cena.remove(cc);
  const m=new THREE.ShaderMaterial({transparent:true,fog:false,uniforms:{t:uT,r:uR,e:{value:rt.texture},c:{value:c},a:{value:new THREE.Vector3(XA,Y0-1,-6.2)},b:{value:new THREE.Vector3(XB+6,26,6.2)},s:{value:SOL}},vertexShader:'varying vec3 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}',
   fragmentShader:`varying vec3 w;uniform float t;uniform sampler2D r;uniform samplerCube e;uniform vec3 c,a,b,s;
   float h(vec2 p){return texture2D(r,p*.23+vec2(t*.010,0.)).r+.55*texture2D(r,p*.61-vec2(t*.018,t*.006)).g+.25*texture2D(r,p*1.7+vec2(0.,t*.03)).b;}
   void main(){vec3 V=normalize(w-cameraPosition);float D=length(w-cameraPosition),k=.034/(1.+D*.04),o=.03;vec2 p=w.xz;float q=h(p);vec3 n=normalize(vec3((q-h(p+vec2(o,0.)))*k/o,1.,(q-h(p+vec2(0.,o)))*k/o));
    vec3 R=reflect(V,n);R.y=abs(R.y)+.01;vec3 A=(b-w)/R,B=(a-w)/R,M=max(A,B);float d=min(min(M.x,M.y),M.z);vec3 L=w+R*d-c;vec3 rf=textureCube(e,L,1.).rgb;
    float f=.05+.95*pow(1.-max(dot(-V,n),0.),5.);float bd=smoothstep(1.35,1.8,abs(w.z)),li=texture2D(r,p*.4+3.).r;vec3 fu=mix(vec3(.006,.012,.011),vec3(.020,.028,.016),bd*.8+li*.25);
    vec3 col=mix(fu,rf,clamp(f*1.15,0.,.92));col=mix(col,vec3(.030,.046,.016)*(.5+li),smoothstep(.60,.70,li+bd*.2)*.7);
    gl_FragColor=vec4(col,.97);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`});
  const g=new THREE.PlaneGeometry(XB-XA+1,3.7);g.rotateX(-PI/2);agua=new THREE.Mesh(g,m);agua.position.set((XA+XB)/2,Y0-.42,0);cena.add(agua);};
/* ======================= MONTA ======================= */
export const LARG=1600,ALT=900;let ren,cam;
export const monta=async()=>{ren=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:/foto/.test(location.search),powerPreference:'high-performance'});ren.setPixelRatio(1);ren.setSize(LARG,ALT,false);ren.toneMapping=THREE.ACESFilmicToneMapping;ren.toneMappingExposure=1.16;ren.shadowMap.enabled=true;ren.shadowMap.type=THREE.PCFSoftShadowMap;ren.shadowMap.autoUpdate=false;document.body.prepend(ren.domElement);cam=new THREE.PerspectiveCamera(60,LARG/ALT,.1,700);
  await fazMateriais();M.gente=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.92});
  const A=await Promise.all(['relevos','longe','guardioes','plantas'].map(n=>abre(n+'.bin')));PC=Object.assign({},...A);
  const rlv=(n,h,p)=>{const a=norma(PC[n],h),b=norma(PC[n+'2'],h);for(const[q,z]of[[a,p/a.s.z],[b,p/b.s.z]])for(const x of q)x.g.scale(1,1,z);b.forEach(x=>x.m=(a.find(y=>y.nome===x.nome)||a[0]).m);for(const x of a){x.m.color.setRGB(.86,.86,.88);x.m.roughness=.62;quebra(x.m);for(const y of[...a,...b])if(!y.g.attributes.aq)y.g.setAttribute('aq',new THREE.BufferAttribute(new Float32Array(y.g.attributes.position.count),1));}PC[n]=a;PC[n+'2']=b;
    /* versão quebrada: a cabeça foi arrancada; o relevo volta ao fundo, com a fratura irregular */
    const H=CAB[n];PC[n+'Q']=a.map(x=>{const g=x.g.clone(),P=g.attributes.position,q=new Float32Array(P.count);g.computeBoundingBox();const z0=g.boundingBox.min.z;for(let i=0;i<P.count;i++){const X=P.getX(i),Y=P.getY(i),d=Math.hypot((X-H[0])/H[2],(Y-H[1])/H[3])+.13*Math.sin(X*19+Y*7)+.09*Math.sin(Y*31-X*11)+.06*Math.sin(X*53+Y*41);const k=1-Math.min(1,Math.max(0,(d-.82)/.2));q[i]=k;if(k>0)P.setZ(i,P.getZ(i)*(1-k)+(z0-.07)*k);}g.setAttribute('aq',new THREE.BufferAttribute(q,1));g.computeVertexNormals();return{g,m:x.m,nome:x.nome};});};
  rlv('leao',1.92,.3);rlv('touro',1.92,.28);rlv('mushussu',1.92,.28);
  {const vira=(q,k)=>q.map(p=>{const g=p.g.clone();if(k)g.rotateY(PI);else{g.scale(-1,1,1);const a=g.index.array;for(let i=0;i<a.length;i+=3){const t=a[i];a[i]=a[i+1];a[i+1]=t;}const n=g.attributes.normal;for(let i=0;i<n.count;i++)n.setX(i,-n.getX(i));}return{g,m:p.m,nome:p.nome};});const q=norma(PC.lamassu,5.7);q.forEach(p=>{p.m.roughness=.92;p.m.normalScale.set(1.3,1.3);pedra(p.m);});PC.gdir=vira(q,1);PC.gesq=vira(q,0);}
  PC.braseiro=norma(PC.braseiro,1.35);PC.braseiro.forEach(p=>{p.m.metalness=.6;p.m.roughness=.6;});
  const pe=(n,h)=>{PC[n]=norma(PC[n],h);for(const p of PC[n]){p.m.roughness=.95;p.m.alphaTest=p.m.alphaTest?.4:0;}};pe('pend1',3.6);pe('pend2',3.8);pe('hera1',2.6);pe('hera3',3.3);pe('tamareira',7);pe('junco',1.55);for(const n of['pend1','pend2'])PC[n]=PC[n].filter(p=>/Hanging/.test(p.nome));
  PC.pend12=PC.pend1.map(p=>ralo(p,.34,1.6));PC.pend22=PC.pend2.map(p=>ralo(p,.34,1.6));PC.tamareira2=PC.tamareira.map(p=>ralo(p,.4,1.35));
  GENTE=(await(await fetch('gente.json')).json()).map(q=>{const g=new THREE.BufferGeometry(),p=new Float32Array(q.P.length);for(let i=0;i<p.length;i+=3){p[i]=q.P[i]/2000;p[i+1]=(q.P[i+1]-q.mi)/2000;p[i+2]=q.P[i+2]/2000;}{const C=q.C,n=p.length/3,pai=new Int32Array(n).map((_,i)=>i),f=i=>{while(pai[i]!==i)i=pai[i]=pai[pai[i]];return i;},ch=new Map();for(let i=0;i<n;i++){const k=q.P[i*3]+','+q.P[i*3+1]+','+q.P[i*3+2];if(ch.has(k))pai[f(i)]=f(ch.get(k));else ch.set(k,i);}for(let i=0;i<q.I.length;i+=3){pai[f(q.I[i])]=f(q.I[i+1]);pai[f(q.I[i+1])]=f(q.I[i+2]);}const S=new Map();for(let i=0;i<n;i++){const k=f(i);if(!S.has(k))S.set(k,[0,0,0,0,9,-9]);const s=S.get(k);s[0]+=C[i*3];s[1]+=C[i*3+1];s[2]+=C[i*3+2];s[3]++;s[4]=Math.min(s[4],p[i*3+1]);s[5]=Math.max(s[5],p[i*3+1]);}const I=[];for(let i=0;i<q.I.length;i+=3){if([0,1,2].some(j=>{const a=q.I[i+j]*3;return C[a]===237&&C[a+1]===168||C[a]===74&&C[a+2]===87;}))continue;const s=S.get(f(q.I[i])),a=s.slice(0,3).map(v=>v/s[3]),mx=Math.max(...a),mn=Math.min(...a);if(!(s[4]>.1&&s[4]<1.6&&mn>45&&mx-mn<42&&s[3]<500))I.push(q.I[i],q.I[i+1],q.I[i+2]);}q.I=I;}g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('color',new THREE.BufferAttribute(new Float32Array(q.C.map(v=>v/255)),3));g.setIndex(q.I);g.computeVertexNormals();return g;});
  const ceu=new THREE.Mesh(new THREE.SphereGeometry(600,32,20),ceuM);const cs=new THREE.Scene();cs.add(ceu.clone());cena.environment=new THREE.PMREMGenerator(ren).fromScene(cs,0,.1,900).texture;cena.add(ceu);
  via();rua();fundos();portao(49.4);zigurate(87.4);
  junta(cena);const LD={leao:['leao2',9,90,2],touro:['touro2',9,90,2],mushussu:['mushussu2',9,90,2],pend1:['pend12',11,60,3],pend2:['pend22',11,60,3],tamareira:['tamareira2',14,120,6],junco:[null,18,18,1.5],hera1:[null,60,60,4],hera3:[null,60,60,4]};
  const feito=new Set();for(const k in I){const q=I[k],m=k.match(/^md(.+?)(\d)$/),n=m&&LD[m[1]]?m[1]:null;if(n){if(feito.has(n))continue;feito.add(n);const[f,d1,d2,ra]=LD[n];comLod(cena,PC[n],f&&PC[f],q.A,d1,d2,ra);}else copias(cena,q.g,q.mat,q.A,!/^(lj|rp|rm|ra|rc|fl|fp|fm|cv|dt)/.test(k));}
  fogos();cena.fog=new THREE.FogExp2(0,.0052);cena.fog.color.setRGB(.36,.29,.225);
  cena.add(new THREE.HemisphereLight(0x8a9cb8,0x6a563c,1.0));const s=new THREE.DirectionalLight(0xffcfa6,4.1);s.castShadow=true;s.shadow.mapSize.set(4096,4096);s.shadow.bias=-.0004;s.shadow.normalBias=.04;const c=s.shadow.camera;c.near=10;c.far=330;c.left=c.bottom=-42;c.right=c.top=42;s.target.position.set(36,0,0);s.position.copy(s.target.position).addScaledVector(SOL,150);cena.add(s,s.target);
  /* a sombra é parada: calcula uma vez, com tudo presente */
  cena.updateMatrixWorld();atualizaLod(cam,true);ren.shadowMap.needsUpdate=true;fazAgua();cena.matrixWorldAutoUpdate=false;return ren;};
/* cabeça de cada bicho no painel: x, y, raios (medidos na foto de frente) */
const CAB={leao:[.95,1.32,.42,.42],touro:[-.62,1.45,.36,.4],mushussu:[-.72,1.52,.3,.36]};
const ult={p:new THREE.Vector3(1e9),q:new THREE.Quaternion()};
export const quadro=(t)=>{uT.value=t;const f=.82+.12*Math.sin(t*9.1)+.08*Math.sin(t*23.7);LUZ.forEach((l,i)=>l.intensity=15*(i?f:1.64-f));for(const q of NEVOA){q.position.x=q.userData.x+Math.sin(t*.07+q.userData.x)*2;q.updateMatrixWorld();}cam.updateMatrixWorld();if(ult.p.distanceTo(cam.position)>.6||ult.q.angleTo(cam.quaternion)>.07){ult.p.copy(cam.position);ult.q.copy(cam.quaternion);atualizaLod(cam);}ren.render(cena,cam);return{tri:ren.info.render.triangles,des:ren.info.render.calls};};
export const vista=(p,a,fov=58)=>{cam.position.set(...p);cam.lookAt(...a);cam.fov=fov;cam.updateProjectionMatrix();cam.updateMatrixWorld();ult.p.set(1e9,0,0);return quadro(3.3);};
/* chão e paredes para andar: altura do piso ou null onde não se passa */
export const chao=(x,z)=>{const a=Math.abs(z);if(x<XA+.4||x>57.4)return null;if(x>49.1)return x<55.6?(a<(x>52.4&&x<53.6?1.5:2.2)?.02:null):(a<12?0:null);if(a>11.7)return null;if(x>42.7&&a>6.1)return a<11.9&&x<49.1?null:null;if(x>=41)return Math.hypot(x-44,a-5.3)<.8?null:0;if(a>7.75)return 0;if(a>6.0)return null;if(x>XB){const d=x-XB;return d<4.2?Y0+Math.ceil(d/.42)*.15:d<6.8?-1.5:Math.min(0,-1.5+Math.ceil((d-6.8)/.42)*.15);}
  if(a<2.75){const p=PONTES.find(q=>Math.abs(x-q)<1.15);if(p!==undefined)return Y0+.34*(1-(z/2.55)**2>0?1-(z/2.55)**2:0)+.05;return a>2.35&&!PONTES.some(q=>Math.abs(x-q)<1.8)?Y0:null;}return Y0;};
export {cena,ren,cam};
