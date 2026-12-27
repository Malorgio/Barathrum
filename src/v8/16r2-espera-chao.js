/* ---------- V8.16r2 — CAPELA DA ESPERA: O CHÃO ----------
   A ruína da Lagoa da Revelação (Felipe, 27/12/2026). Dois acessos por água, cortados na pedra: a escada da face norte do promontório,
   da linha d'água ao pátio, e a rampa que dá a volta na ilhota. O que se vê está em 88za. Local (x,z,altura sobre a água), como em 16r. */
if(V8.lagoa2){
  const L=V8.lagoa2,{ss,mix,clamp,noise}=V8,hyp=Math.hypot;
  const E=V8.espera={nome:'Capela da Espera',
    escada:[[45.5,-61.6,-1.9],[43,-61.2,-.9],[39,-60.7,1.0],[35,-60.2,3.0],[31.4,-60,4.8],[28.4,-60.9,6.4],[26.6,-63.2,7.8],[26.2,-66,8.7]],
    rampa:[[-48.6,-202.5,-1.9],[-50.6,-206,-.5],[-54,-208.6,1.2],[-58.5,-209.2,2.9],[-62.6,-207,4.5],[-64,-203.4,5.7],[-61.6,-200.6,6.4]]};
  const reta=(T,x,z)=>{let d=1e9,h=0,u=0,ac=0;for(let i=0;i<T.length-1;i++){const a=T[i],b=T[i+1],X=b[0]-a[0],Z=b[1]-a[1],l=hyp(X,Z),t=clamp(((x-a[0])*X+(z-a[1])*Z)/(l*l),0,1),e=hyp(x-a[0]-X*t,z-a[1]-Z*t);if(e<d){d=e;h=mix(a[2],b[2],t);u=ac+t*l;}ac+=l;}return[d,h,u];};
  /* [distância ao eixo, altura do piso, metros desde a água] do acesso mais perto, ou null */
  E.acesso=(x,z)=>x>20&&x<52&&z>-72&&z<-54?reta(E.escada,x,z):x>-71&&x<-42&&z>-216&&z<-194?reta(E.rampa,x,z):null;
  const g0=groundH;groundH=(X,Z)=>{const x=Z-L.Z,z=L.X-X;if(z>-54||z<-216)return g0(X,Z);const t=E.acesso(x,z);if(!t||t[0]>4)return g0(X,Z);return mix(t[1]+L.Y+(noise(x*1.9,z*1.9)-.5)*.05,g0(X,Z),ss(.95,3.4,t[0]));};
  const _t=terrainAt;terrainAt=function(zn,X,Z){const r=_t(zn,X,Z);if(zn!=='vila'||r&&r.water)return r;const x=Z-L.Z,z=L.X-X;if(z>-54||z<-216)return r;const t=E.acesso(x,z);return t&&t[0]<1.1&&t[1]>0?{name:'degrau de pedra',speed:.94,stam:1.05,noise:1}:r;};
  /* capim e árvore não nascem na escada nem na pedra viva */
  const I=V8.ilha,no=(X,Z,m)=>{const x=Z-L.Z,z=L.X-X;if(z>-54||z<-216)return false;const t=E.acesso(x,z);return!!t&&t[0]<m;};
  {const l=I.livre,b=I.bosque,s=V8.semCapim;I.livre=(X,Z)=>!no(X,Z,2.5)&&l(X,Z);I.bosque=(X,Z)=>no(X,Z,4)?0:b(X,Z);V8.semCapim=(X,Z)=>no(X,Z,1.3)||!!(s&&s(X,Z));}
}
