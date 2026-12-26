/* pescoço do Enforcado: esticado pela corda */
export const PESC=.100;const s=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x);};
export const ESTICA=(P,i)=>{const x=P[i],y=P[i+1],z=P[i+2];if(Math.abs(x)>.13||y<1.44)return;const w=Math.max(s(1.555,1.585,y),s(1.468,1.572,y+.25*Math.max(0,-z))*s(.120,.066,Math.abs(x))),q=s(1.462,1.50,y)*s(1.60,1.545,y)*s(.12,.08,Math.abs(x)),k=1-.15*q;P[i]=x*k;P[i+1]=y+PESC*w;P[i+2]=-.012+(z+.012)*k;};
