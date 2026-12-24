/* Letra própria para o nome do estúdio: haste de cinzel com cintura, ponta em cunha e espora no meio, desenhada em curvas.
   Unidade: altura da letra = 1, y para baixo. Cada letra devolve a largura e desenha em caminhos cheios. */
const W=.150,E=.268;/* meia-grossura: haste no meio e na ponta são W/2 e E/2 */
function haste(g,x0,y0,x1,y1,w=W,e=E,esp=.0){const dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,nx=-uy,ny=ux,P=(t,s)=>[x0+ux*L*t+nx*s,y0+uy*L*t+ny*s],a=w/2,b=e/2;g.beginPath();
  const m=(t,s)=>g.moveTo(...P(t,s)),l=(t,s)=>g.lineTo(...P(t,s)),q=(t,s,t2,s2)=>g.quadraticCurveTo(...P(t,s),...P(t2,s2));
  m(-.03,-b);q(.035,0,-.03,b);q(.055,a*1.05,.17,a);if(esp){l(.5-.07,a);l(.5,a+esp);l(.5+.07,a);}l(.83,a);q(.945,a*1.05,1.03,b);q(.965,0,1.03,-b);q(.945,-a*1.05,.83,-a);if(esp){l(.57,-a);l(.5,-a-esp);l(.43,-a);}l(.17,-a);q(.055,-a*1.05,-.03,-b);g.closePath();g.fill();}
function curva(g,P,w){/* P: função t→[x,y]; w: função t→meia-largura */const N=90,A=[],B=[];for(let i=0;i<=N;i++){const t=i/N,p=P(t),q=P(Math.min(1,t+.004)),r=P(Math.max(0,t-.004)),dx=q[0]-r[0],dy=q[1]-r[1],L=Math.hypot(dx,dy)||1,h=w(t);A.push([p[0]-dy/L*h,p[1]+dx/L*h]);B.push([p[0]+dy/L*h,p[1]-dx/L*h]);}
  g.beginPath();A.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));B.reverse().forEach(p=>g.lineTo(...p));g.closePath();g.fill();}
const PI=Math.PI,bez=(...p)=>t=>{const u=1-t;return[0,1].map(k=>u*u*u*p[0][k]+3*u*u*t*p[1][k]+3*u*t*t*p[2][k]+t*t*t*p[3][k]);};
/* anel com peso nos lados e bico em cima e embaixo */
function anel(g,cx,cy,rx,ry,a0=0,a1=2*PI){curva(g,t=>{const a=a0+(a1-a0)*t;return[cx+rx*Math.cos(a),cy+ry*Math.sin(a)];},t=>{const a=a0+(a1-a0)*t,c=Math.abs(Math.cos(a));return .030+.052*Math.pow(c,1.3);});
  for(const s of[-1,1]){const a=s*PI/2;if(a1-a0>6||s<0||1){g.beginPath();g.moveTo(cx-.075,cy+s*ry);g.lineTo(cx,cy+s*(ry+.075));g.lineTo(cx+.075,cy+s*ry);g.closePath();g.fill();}}}
export const LETRAS={
 M:g=>{haste(g,.13,0,.13,1,.125,.25);haste(g,.90,0,.90,1,W,E,.045);haste(g,.17,.02,.52,.80,W*.98,.17);haste(g,.86,.02,.52,.80,.085,.12);return 1.03;},
 A:g=>{haste(g,.44,.0,.12,1,.088,.22);haste(g,.42,-.02,.80,1,W,E);haste(g,.17,.66,.70,.60,.062,.115);return .90;},
 L:g=>{haste(g,.13,0,.13,1,W,E,.045);haste(g,.10,.955,.64,.955,.082,.10);g.beginPath();g.moveTo(.56,.99);g.lineTo(.70,1.02);g.lineTo(.69,.74);g.quadraticCurveTo(.64,.90,.50,.93);g.closePath();g.fill();return .72;},
 O:g=>{anel(g,.48,.5,.40,.455);return .96;},
 R:g=>{haste(g,.13,0,.13,1,W,E,.045);curva(g,bez([.10,.045],[.74,-.04],[.74,.56],[.16,.52]),t=>.034+.050*Math.sin(PI*t)**1.5);curva(g,bez([.30,.50],[.46,.62],[.58,.98],[.90,1.13]),t=>t<.55?.040+.075*t:.081*(1-(t-.55)/.45)**.8+.002);return .80;},
 G:g=>{curva(g,t=>{const a=-.62+(-2*PI+1.15)*t;return[.48+.40*Math.cos(a),.5+.455*Math.sin(a)];},t=>{const a=-.62+(-2*PI+1.15)*t;return .030+.052*Math.pow(Math.abs(Math.cos(a)),1.3);});haste(g,.80,.56,.80,.98,.125,.23);g.beginPath();g.moveTo(.75,.10);g.lineTo(.90,.02);g.lineTo(.90,.34);g.quadraticCurveTo(.85,.18,.75,.10);g.closePath();g.fill();for(const s of[-1,1]){g.beginPath();g.moveTo(.405,.5+s*.455);g.lineTo(.48,.5+s*.53);g.lineTo(.555,.5+s*.455);g.closePath();g.fill();}return .96;},
 I:g=>{haste(g,.13,0,.13,1,W,E,.045);return .26;},
 S:g=>{curva(g,bez([.60,.17],[.40,-.10],[.02,.05],[.11,.33]),t=>.030+.045*t);curva(g,bez([.11,.32],[.17,.53],[.62,.46],[.62,.74]),t=>.075+.012*Math.sin(PI*t));curva(g,bez([.62,.73],[.62,1.04],[.24,1.06],[.07,.82]),t=>.075-.045*t);for(const[a,b,c]of[[[.52,.13],[.68,.02],[.67,.31]],[[.15,.88],[0,.98],[.01,.69]]]){g.beginPath();g.moveTo(...a);g.lineTo(...b);g.lineTo(...c);g.closePath();g.fill();}return .70;},
 T:g=>{haste(g,.38,.02,.38,1,W,E,.045);haste(g,.06,.045,.70,.045,.082,.11);for(const s of[-1,1]){const x=.38+s*.33;g.beginPath();g.moveTo(x-s*.10,.01);g.lineTo(x+s*.05,-.045);g.lineTo(x+s*.035,.25);g.quadraticCurveTo(x,.10,x-s*.12,.08);g.closePath();g.fill();}return .76;},
 U:g=>{haste(g,.13,0,.13,.74,W,E);haste(g,.74,0,.74,1,.115,.23);curva(g,bez([.13,.62],[.13,1.06],[.62,1.06],[.74,.72]),t=>.075-.035*t);return .87;},
 D:g=>{haste(g,.13,0,.13,1,W,E);curva(g,bez([.08,.045],[1.02,-.06],[1.02,1.06],[.08,.955]),t=>.034+.052*Math.sin(PI*t)**1.4);return .90;}};
export function largura(s,e){const g=new OffscreenCanvas(4,4).getContext('2d');let x=0;for(const c of s)x+=(c===' '?.42:LETRAS[c](g)+e);return x-e;}
export function escreve(g,s,cx,y,alt,e){const l=largura(s,e);let x=cx-l*alt/2;for(const c of s){if(c===' '){x+=.42*alt;continue;}g.save();g.translate(x,y);g.scale(alt,alt);const w=LETRAS[c](g);g.restore();x+=(w+e)*alt;}return l*alt;}
