/* Trecho do cais, fase 2. Medidas usadas pelo desenho e pela colisão, para as duas nunca discordarem.
   Eixos de planta.js: X ao longo do fiorde, Z+ para a água, y sobre a água. */
import*as P from'../concept/planta.js';
export const LIM={x0:-42,x1:4,uFim:47},CAIS={x0:-44,x1:6,dentro:-1.5,fora:6.6},PIER={X:-6,L:23,m:1.8,y:2.0},ESCADA={X:-36,u0:20.6,u1:30.6,m:1.3};
export const{beira,onda,N,ss,mix,clamp}=P;
/* a planta da fase 1 deixava um lombo de terra na beira e a rua até 0,8 m acima do cais. Aqui a rua chega rente ao tabuado */
export const alt=(X,Z)=>{const h=P.alt(X,Z),q=beira(X)-Z;if(X<-58||X>20||q<-3||q>9)return h;const k=ss(-58,-50,X)*ss(20,13,X),m=caisY(X)-.12,a=q<1.6?Math.min(h,m-.06):mix(m,h,ss(1.6,9,q));return mix(h,a,k);};
export const ang=X=>-Math.atan((beira(X+6)-beira(X-6))/12),zu=(X,u)=>beira(X)-u-onda(X)*ss(16,30,u),recuo=(X,Z)=>{const q=beira(X)-Z;return q-onda(X)*ss(16,30,q);};
export const caisY=X=>N.cais+.10*Math.sin(X*.11)+.04;
/* armazéns: térreo na frente, sótão atrás, escada entre os dois. Nenhum ponto tem dois pisos */
export const H1=3.5,HE=6.6,BAL=.75,ZL=-1.4,ESC_X=1.9,ESC_M=.58,ESC_Z=5.1,PISO=.12;
export const ARM=[{X:-21.5,W:8.2,D:12.4,lado:1,pedra:1,turfa:0,abre:[2.0,2.0]},{X:-11,W:9.6,D:12.4,lado:-1,pedra:0,turfa:1,abre:[2.0,.0]}];
export const prepara=()=>{for(const a of ARM){a.a=ang(a.X);a.Z=beira(a.X)-10.4-a.D/2;a.y=Math.max(alt(a.X,a.Z+a.D/2),alt(a.X,a.Z-a.D/2+1));a.yt=alt(a.X,zu(a.X,31))+.1;a.yl=a.yt-a.y;a.H=HE+a.W*.62;a.yr=alt(a.X,a.Z+a.D/2+1.6);}
 NAVIO.Z=beira(NAVIO.X)+19;PIER.z0=beira(PIER.X)+6;PIER.z1=PIER.z0+PIER.L;PRANCHA.z=NAVIO.Z-2.2;BAIXO.z=X=>beira(X)+7;CASA.Z=zu(CASA.X,CASA.u);CASA.a=ang(CASA.X)+.03;CASA.y=Math.max(alt(CASA.X,CASA.Z),alt(CASA.X+10.5,CASA.Z),alt(CASA.X-10.5,CASA.Z),alt(CASA.X,CASA.Z+4.1))+.12;};
export const para=(a,X,Z)=>{const c=Math.cos(a.a),s=Math.sin(a.a),x=X-a.X,z=Z-a.Z;return[x*c-z*s,x*s+z*c];},de=(a,x,z)=>{const c=Math.cos(a.a),s=Math.sin(a.a);return[a.X+x*c+z*s,a.Z-x*s+z*c];};
/* o navio, medido no modelo a 10,4 de escala: convés 0,6, borda 1,3, meia boca por distância do centro */
export const NAVIO={X:-10.4,s:10.4,y:.62,borda:1.3,casco:d=>{d=Math.abs(d);return d>8.6?0:d<3.4?2.75:mix(2.75,.7,(d-3.4)/5.2);},
 /* onde o corpo cabe entre as bordas */meia:d=>{d=Math.abs(d);return d>7?0:d<4?1.4:mix(1.4,.6,(d-4)/3);}};
export const PRANCHA={x0:-7.62,x1:-9.75,y0:2.06,y1:.66,m:.5};
export const BAIXO={x0:-34,x1:-25,fora:3,y:.75,ex0:-33.4,ex1:-30.8};/* degrau baixo para bote, com escada até o cais */
export const CASA={X:-15,u:41.5,L:21,W:8.2};
export const ESCADINHA={X:-6,passo:.9};/* escada de mão na ponta do píer */
