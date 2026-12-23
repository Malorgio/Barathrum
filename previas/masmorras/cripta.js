/* A CRIPTA DE ST. CUTHBERT, FASE 1: todas as medidas. Planta e corte leem daqui; o concept (ferramentas/concept.metal) copia estes números.
   Mundo: x leste, z sul (norte = -z), metros, como no jogo. Alturas no y do jogo (a água do mar está em -6).
   Encaixe: igreja da planta aprovada (previas/vila-nevoeiro/planta.js, piso 2,4) e mausoléu aprovado nos arredores (45,6; -75). */
export const PISO=2.4,MAUS={x:45.6,z:-75,y:-3.1,l:4.6};
/* cripta alta, embaixo do coro */
export const ALTA={x0:-7,x1:7,z0:-101,z1:-85,y:-2,h:3.4,col:[-2.35,2.35],tramos:5,anel:1.6};
/* ossário: galeria estreita a oeste */
export const OSS={x0:-13,x1:-10.4,z0:-98,z1:-80,y:-5.2,h:2.5};
/* a igreja velha: o piso cedeu para o lado do altar, de yo (oeste) a y (altar); a água começa em u = ua. Torta 26 graus em relação à nova: u corre para o altar dela, v para a direita de quem olha o altar */
export const ANG=26*Math.PI/180,VELHA={cx:0,cz:-78,u0:-13,u1:9,larg:7.4,y:-8.4,yo:-8,ua:1.8,h:5.8,imposta:2.6,arco:3.2,capela:10};
export const mundo=(u,v)=>[VELHA.cx+u*Math.cos(ANG)+v*Math.sin(ANG),VELHA.cz-u*Math.sin(ANG)+v*Math.cos(ANG)];
export const local=(x,z)=>{const a=x-VELHA.cx,b=z-VELHA.cz;return[a*Math.cos(ANG)-b*Math.sin(ANG),a*Math.sin(ANG)+b*Math.cos(ANG)];};
/* os quatro pilares do cruzeiro da igreja nova; dois caem dentro da nave velha */
export const PILAR=2.2,PILARES=[[-5.2,-72.5],[5.2,-72.5],[-5.2,-83.5],[5.2,-83.5]];
export const dentroVelha=PILARES.filter(p=>{const[u,v]=local(...p);return u>VELHA.u0&&u<VELHA.u1&&Math.abs(v)<VELHA.larg/2;});
export const PRANCHA={u:6,v:2.35,l:1.5,c:2.5};/* elevador de caixão: 1,5 x 2,5 m */
export const AGUA=-8.1;/* nível da água: 30 cm no piso do altar, na cintura no meio da galeria */
/* escadas: [nome, de, até (x,z), alturas, largura]. Degrau de 18 cm */
export const ESC=[
 {n:'Escada do peregrino',a:[16.4,-75],b:[16.4,-81.8],y0:PISO,y1:ALTA.y,w:1.6},
 {n:'Escada oeste',a:[-16.4,-75],b:[-16.4,-81.8],y0:PISO,y1:ALTA.y,w:1.6},
 {n:'Descida ao ossário',a:[-9.2,-99.4],b:[-11.7,-94.6],y0:ALTA.y,y1:OSS.y,w:1.3},
 {n:'Descida à igreja velha',a:[-11.7,-80],b:[-11.9,-74.9],y0:OSS.y,y1:VELHA.yo,w:1.4}];
export const CORR=[[[16.4,-81.8],[16.4,-86.5],[8.6,-88]],[[-16.4,-81.8],[-16.4,-86.5],[-8.6,-88]]];
/* galeria alagada, da capela do Bispo ao mausoléu: x, z, piso */
export const GAL=[[...mundo(19,0),-8.4],[24,-85.6,-8.7],[31,-82,-9.0],[38,-78,-8.9],[43.4,-75.6,-8.4]],GALH=2.1,GALW=1.5;
/* o caminho a pé, da entrada à saída pelo mausoléu */
export const CAM=[[16.4,-75,PISO],[16.4,-81.8,ALTA.y],[16.4,-86.5,ALTA.y],[8.6,-88,ALTA.y],[0,-90,ALTA.y],[-7.8,-98,ALTA.y],[-9.2,-99.4,ALTA.y],[-11.7,-94.6,OSS.y],[-11.7,-80,OSS.y],[-11.9,-74.9,VELHA.yo],[...mundo(-12.2,0),VELHA.yo],[...mundo(0,0),VELHA.yo-.05],[...mundo(9,0),VELHA.y],[...mundo(19,0),VELHA.y],...GAL.slice(1),[MAUS.x,MAUS.z,MAUS.y]];
export const mede=()=>{let s=0;for(let i=1;i<CAM.length;i++){const a=CAM[i-1],b=CAM[i];s+=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]);}
  const e=ESC.map(q=>({n:q.n,degraus:Math.ceil((q.y0-q.y1)/.18-1e-9),passo:+(Math.hypot(q.b[0]-q.a[0],q.b[1]-q.a[1])/Math.ceil((q.y0-q.y1)/.18-1e-9)).toFixed(2)}));
  const[px,pz]=mundo(PRANCHA.u,PRANCHA.v);return{caminho:Math.round(s),desnivel:+(PISO-GAL[2][2]).toFixed(1),prancha:+(PISO-VELHA.y).toFixed(1),pranchaAteEscada:+Math.hypot(px-16.4,pz+75).toFixed(1),aguaMax:+(AGUA-Math.min(...GAL.map(g=>g[2]))).toFixed(2),pilaresDentro:dentroVelha.length,pilaresUV:dentroVelha.map(p=>local(...p).map(v=>+v.toFixed(2))),escadas:e,luzEntre:{altaVelha:+(ALTA.y-(VELHA.y+VELHA.h)).toFixed(2),pisoAlta:+(PISO-(ALTA.y+ALTA.h)).toFixed(2)}};};
