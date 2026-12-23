/* Três encontros que a planta deixou abertos: medidas únicas para a tábua desenhada e para o pé. a e b: [u, v, altura]; w: largura */
import*as P from'../concept/planta.js';
const cais=P.rua('cais').L,pt=P.rua('liga1').L,A=pt[pt.length-1],B=cais[0],B1=cais[1],l=Math.hypot(B1[0]-B[0],B1[1]-B[1]);
export const LIGAS=[
 {id:'passadiço da salina',a:[-105.3,7.0,.80],b:[-113.7,5.4,.80],w:1.5},
 {id:'boca do cais',a:[A[0]+.2,A[1]-.2,1.05],b:[B[0]+(B1[0]-B[0])/l*.9,B[1]+(B1[1]-B[1])/l*.9,1.05],w:4.2},
 {id:'topo da escada do cais',a:[-78.95,51.97,1.05],b:[-80.75,49.54,1.05],w:1.8}];
export function liga(u,v){let h=null;for(const{a,b,w}of LIGAS){const x=b[0]-a[0],z=b[1]-a[1],l=Math.hypot(x,z),k=((u-a[0])*x+(v-a[1])*z)/l/l;if(k>=0&&k<=1&&Math.abs((u-a[0])*z-(v-a[1])*x)/l<=w/2){const y=a[2]+(b[2]-a[2])*k;if(h===null||y>h)h=y;}}return h;}
