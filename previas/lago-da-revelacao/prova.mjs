/* Prova a pé, sem gráficos. No Mac: /System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc -m prova.mjs */
import*as M from'./mundo.js';import*as K from'./colisao.js';
const diz=globalThis.print||console.log,R=L=>{let m=0;for(let i=1;i<L.length;i++)m=Math.max(m,Math.abs(L[i][2]-L[i-1][2])/Math.hypot(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1]));return m.toFixed(2);},p3=L=>L.filter((_,i)=>i%3===0||i===L.length-1);
K.monta&&K.monta();diz('obstáculos',K.SOL.length);
for(const[n,L]of[['ruína',M.T_RUINA],['vila',M.T_VILA]]){diz(n,'rampa máxima',R(L),'alturas',L.filter((_,i)=>i%14===0).map(p=>p[2].toFixed(1)).join(' '));diz('  ida  ',JSON.stringify(K.percorre(p3(L))));diz('  volta',JSON.stringify(K.percorre(p3(L).reverse())));}
diz('píer',JSON.stringify(K.percorre([[4.5,.5],[6.2,-2.6],[9.5,-13.5],[12.4,-23]])));
if(K.ROTAS)for(const n in K.ROTAS)diz(n,JSON.stringify(K.percorre(K.ROTAS[n])));
