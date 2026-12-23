/* Planta cotada e corte do fórum, tirados de planta.js. Uso, com index.html aberto: (await import('./desenhos.js')).default() devolve {planta, corte} */
import * as P from './planta.js';
const{N,PORTA,MURO,VIA,vc,T1,T2,T3,E1,E2,BAS,ATR,SINO,COFRE,NINFEU,TEATRO,AQ,hv,RUAS,CASAS,cantos}=P;
const S={};
const f=n=>(+n).toFixed(1),m2=n=>(n>=0?'+':'−')+Math.abs(n).toFixed(2).replace('.',',');
const TINTA='#2b2622',AC='#8c2f24',FR='#5b6b73';
const cab=(w,h)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" font-family="Optima, Avenir Next, Helvetica, sans-serif" fill="${TINTA}"><rect width="${w}" height="${h}" fill="#efe8da"/>`;
const tx=(x,y,t,o={})=>`<text x="${f(x)}" y="${f(y)}" font-size="${o.s||15}" text-anchor="${o.a||'middle'}" ${o.c?`fill="${o.c}"`:''} ${o.b?'font-weight="700"':''} ${o.r?`transform="rotate(${o.r} ${f(x)} ${f(y)})"`:''} ${o.h===0?'':'paint-order="stroke" stroke="#efe8da" stroke-width="4" stroke-linejoin="round"'}>${t}</text>`;
const ln=(a,b,c,d,o={})=>`<line x1="${f(a)}" y1="${f(b)}" x2="${f(c)}" y2="${f(d)}" stroke="${o.c||TINTA}" stroke-width="${o.w||1}" ${o.d?`stroke-dasharray="${o.d}"`:''}/>`;
/* ---------- terreno medido do jogo: 121 x 121, passo 15 m ---------- */
const H=new Float32Array(await(await fetch(new URL('dados/terreno.bin',import.meta.url))).arrayBuffer()),ht=(u,v)=>{const a=u/15+60,b=v/15+60,i=a|0,j=b|0,p=a-i,q=b-j,h=(x,y)=>H[y*121+x];return(h(i,j)*(1-p)+h(i+1,j)*p)*(1-q)+(h(i,j+1)*(1-p)+h(i+1,j+1)*p)*q;};
/* ================= PLANTA ================= */
{const W=2000,HH=1430,s=6.6,ox=770,oy=700,X=u=>ox+u*s,Y=v=>oy+v*s;let o=cab(W,HH);
 const pol=(L,e)=>`<polygon points="${L.map(q=>f(X(q[0]))+','+f(Y(q[1]))).join(' ')}" ${e}/>`,ret=(a,b,c,d,e)=>`<rect x="${f(X(a))}" y="${f(Y(c))}" width="${f((b-a)*s)}" height="${f((d-c)*s)}" ${e}/>`;
 /* curvas de nível, por quadrados marchantes */
 for(const c of[-4,-2,1,2,4,6,10,15]){let d='';for(let u=-114;u<186;u+=4)for(let v=-100;v<106;v+=4){const p=[[u,v],[u+4,v],[u+4,v+4],[u,v+4]],h=p.map(q=>ht(...q)-c),k=[];for(let i=0;i<4;i++){const j=(i+1)%4;if((h[i]>0)!==(h[j]>0)){const t=h[i]/(h[i]-h[j]);k.push([X(p[i][0]+(p[j][0]-p[i][0])*t),Y(p[i][1]+(p[j][1]-p[i][1])*t)]);}}if(k.length>=2)d+=`M${f(k[0][0])} ${f(k[0][1])}L${f(k[1][0])} ${f(k[1][1])}`;}
   o+=`<path d="${d}" stroke="#a89a7c" stroke-width="1" fill="none"/>`;for(let u=184;u>150;u-=1){if((ht(u,-88)-c)*(ht(u-1,-88)-c)<0){o+=tx(X(u),Y(-88),m2(c).replace(',00',''),{s:12,c:'#8a7a5a'});break;}}}
 /* estrada de hoje */
 {let a='',b='';for(let u=-114;u<=-75;u+=1){const t=Math.max(0,Math.min(1,(-78-u)/22)),q=t*t*(3-2*t),c=(-7.4+(u+75)*.088)*q;a+=`${f(X(u))},${f(Y(c-3.7))} `;b=`${f(X(u))},${f(Y(c+3.7))} `+b;}o+=`<polygon points="${a}${b}" fill="#b9b2a4" stroke="#8d8576"/>`;}
 o+=pol(MURO,'fill="#e3d8c2"');
 for(const r of RUAS)o+=`<polyline points="${r.p.map(q=>f(X(q[0]))+','+f(Y(q[1]))).join(' ')}" fill="none" stroke="#c8bda7" stroke-width="${r.l*s}" stroke-linejoin="round" stroke-linecap="round"/>`;
 /* via triunfal */
 {let a='',b='';for(let u=-73;u<=-18;u+=1){a+=`${f(X(u))},${f(Y(vc(u)-VIA.l/2))} `;b=`${f(X(u))},${f(Y(vc(u)+VIA.l/2))} `+b;}o+=`<polygon points="${a}${b}" fill="#a9a49a" stroke="${TINTA}"/>`;for(const g of VIA.grupos)for(let k=0;k<VIA.n;k++){const u=g+k*VIA.pis;o+=ln(X(u),Y(vc(u)-VIA.l/2),X(u),Y(vc(u)+VIA.l/2),{w:1.2});}}
 for(const c of CASAS)o+=pol(cantos(c),`fill="${c.via?'#c99b78':'#d6b795'}" stroke="#7d5a42" stroke-width="1"`);
 /* terraços */
 o+=ret(T1.u0,T1.u1,T1.v0-9,T1.v1+9,'fill="#d6b795" stroke="#7d5a42"')+ret(T1.u0,T1.u1,T1.v0,T1.v1,'fill="#f0dfb6" stroke="#2b2622"')+ret(T2.u0,T2.u1,T2.v0,T2.v1,'fill="#ead0a0" stroke="#2b2622" stroke-width="2"')+ret(T3.u0,T3.u1,T3.v0,T3.v1,'fill="#e2bd8a" stroke="#2b2622" stroke-width="2"');
 for(let v=T1.v0;v<=T1.v1;v+=3.55)for(const z of[T1.v0,T1.v1]){}
 for(let r=TEATRO.r-5;r<=TEATRO.r;r+=.83)o+=`<path d="M${f(X(TEATRO.u))} ${f(Y(TEATRO.v-r))}A${f(r*s)} ${f(r*s)} 0 0 1 ${f(X(TEATRO.u))} ${f(Y(TEATRO.v+r))}" fill="${r<TEATRO.r-4.9?'#f0dfb6':'none'}" stroke="${TINTA}"/>`;
 for(const e of[E1,E2]){const t=e.n*e.pis*2+e.pat;o+=ret(e.u,e.u+t,e.v-e.l/2,e.v+e.l/2,'fill="#f7efdc" stroke="#2b2622" stroke-width="1.5"');for(let k=0;k<e.n;k++)for(const b of[0,e.n*e.pis+e.pat]){const u=e.u+b+k*e.pis;o+=ln(X(u),Y(e.v-e.l/2),X(u),Y(e.v+e.l/2),{w:.8});}}
 o+=ret(NINFEU.u-4.6,NINFEU.u,NINFEU.v0,NINFEU.v1,'fill="#7f9aa3" stroke="#2b2622"');
 /* basílica */
 const B=BAS,Z=B.v;o+=ret(B.u0-5,B.u0,Z-B.b,Z+B.b,'fill="#f7efdc" stroke="#2b2622"')+ret(B.u0,B.u1,Z-B.b,Z+B.b,`fill="#f7efdc" stroke="${TINTA}" stroke-width="4"`)+ret(B.u1,B.u2,Z-B.cru/2,Z+B.cru/2,`fill="#f7efdc" stroke="${TINTA}" stroke-width="4"`)+`<path d="M${X(B.u2)} ${Y(Z-B.ap)}A${B.ap*s} ${B.ap*s} 0 0 1 ${X(B.u2)} ${Y(Z+B.ap)}" fill="#f7efdc" stroke="${TINTA}" stroke-width="4"/>`;
 for(const e of[-1,1])for(let i=1;i<B.vaos;i++)o+=`<circle cx="${f(X(B.u0+i*B.p))}" cy="${f(Y(Z+e*B.a))}" r="3.4"/>`;for(let i=0;i<10;i++)o+=`<circle cx="${f(X(B.u0-4.4))}" cy="${f(Y(Z-11.9+i*2.65))}" r="2.6"/>`;o+=`<circle cx="${X((B.u1+B.u2)/2)}" cy="${Y(Z)}" r="${6.65*s}" fill="none" stroke="${AC}" stroke-width="2.5" stroke-dasharray="9 5"/>`;
 /* átrio */
 o+=ret(ATR.u0,ATR.u1,ATR.v0,ATR.v1,`fill="#ead9b6" stroke="${TINTA}" stroke-width="4"`)+ret(ATR.u0+ATR.g,ATR.u1-ATR.g,ATR.v0+ATR.g,ATR.v1-ATR.g,`fill="#f7efdc" stroke="${TINTA}" stroke-dasharray="3 6" stroke-width="3"`)+`<circle cx="${X((ATR.u0+ATR.u1)/2)}" cy="${Y((ATR.v0+ATR.v1)/2)}" r="${2.3*s}" fill="#7f9aa3" stroke="${TINTA}"/>`;
 for(const t of[SINO,COFRE])o+=ret(t.u-t.l/2,t.u+t.l/2,t.v-t.l/2,t.v+t.l/2,`fill="#8d7a63" stroke="${TINTA}" stroke-width="2"`);
 /* aqueduto e muralha */
 o+=`<path d="M${X(AQ.u)} ${Y(-29)}L${X(AQ.u)} ${Y(-82)}Q${X(AQ.u-3)} ${Y(-93)} ${X(AQ.u-17)} ${Y(-103)}" fill="none" stroke="${FR}" stroke-width="13" opacity=".85"/><path d="M${X(AQ.u)} ${Y(-29)}L${X(AQ.u)} ${Y(-82)}Q${X(AQ.u-3)} ${Y(-93)} ${X(AQ.u-17)} ${Y(-103)}" fill="none" stroke="#bcd0d4" stroke-width="4"/>`;
 o+=pol(MURO,`fill="none" stroke="#5e4636" stroke-width="${2.2*s}" stroke-linejoin="round"`);for(const q of MURO)if(q[0]>-74)o+=ret(q[0]-3,q[0]+3,q[1]-3,q[1]+3,'fill="#5e4636"');
 for(const e of[-1,1])o+=`<circle cx="${X(PORTA.u)}" cy="${Y(PORTA.v-.15+e*PORTA.tv)}" r="${PORTA.tr*s}" fill="#5e4636"/>`;o+=ret(-77,-72,PORTA.v-3.2,PORTA.v+2.9,'fill="#a9a49a"');
 /* a cidade de hoje, por cima */
 o+=ret(-75,75,-65,65,`fill="none" stroke="${AC}" stroke-width="2.5" stroke-dasharray="14 8"`);
 for(const[u,v,w,d,t]of[[32,0,20,18,'Casa dos Selos hoje'],[31,-15.5,8,8,''],[31,15.5,9,9,'']])o+=ret(u-w/2,u+w/2,v-d/2,v+d/2,`fill="none" stroke="${AC}" stroke-width="1.6" stroke-dasharray="6 4"`);
 /* níveis */
 const nv=(u,v,h)=>`<g><rect x="${f(X(u)-37)}" y="${f(Y(v)-14)}" width="74" height="24" rx="3" fill="${TINTA}"/>${tx(X(u),Y(v)+4,m2(h),{s:15,c:'#fff',b:1,h:0})}</g>`;
 o+=nv(-68.5,0,0)+nv(-27,vc(-27),hv(-27))+nv(-10,-8,N.t1)+nv(40,4,N.t2)+nv(67,12,N.t3)+nv(103,Z,N.bas)+nv(101,31,N.t3+.14);
 /* nomes */
 o+=tx(X(3),Y(12),'TERRAÇO 1: MERCADO',{b:1,s:17})+tx(X(3),Y(15.5),'44 × 62 m',{s:14})+tx(X(41.5),Y(22),'TERRAÇO 2',{b:1,s:17})+tx(X(41.5),Y(25.2),'escribas e cambistas',{s:14})+tx(X(41.5),Y(28.4),'30 × 76 m',{s:14})+tx(X(67.5),Y(20),'TERRAÇO 3',{b:1,s:17})+tx(X(67.5),Y(23.2),'os selos',{s:14})+tx(X(103),Y(-13.2),'BASÍLICA DOS SETE SELOS',{b:1,s:17})+tx(X(103),Y(-4.9),'11 vãos de 4,40 m · 61 × 24 m',{s:14})+tx(X(101),Y(13),'ÁTRIO',{b:1,s:17})+tx(X(101),Y(16),'36 × 34 m',{s:14})+tx(X(142.5),Y(-21),'cúpula',{s:15,c:AC,b:1})+tx(X(142.5),Y(-18.2),'topo +47,6',{s:14,c:AC})+tx(X(80),Y(-34.2),'Torre do Sino, 31 m',{s:14,b:1})+tx(X(131),Y(30),'Torre do Cofre, 19 m',{s:14,b:1})+tx(X(13),Y(-18.4),'ninfeu',{s:15,b:1})+tx(X(13),Y(-15.8),'dos sete bicos',{s:13})+tx(X(20.5),Y(30.6),'teatro de rua',{s:13})+tx(X(-46),Y(vc(-46)+1),'VIA TRIUNFAL, 9 m',{s:14,b:1,r:-3})+tx(X(39),Y(-60),'aqueduto',{s:15,c:FR,b:1,r:-90})+tx(X(-88),Y(-13.5),'estrada de hoje',{s:14})+tx(X(-88),Y(-10.8),'(não muda)',{s:13})+tx(X(-96),Y(15),'PORTÃO',{s:16,b:1})+tx(X(-96),Y(18),'no lugar de hoje',{s:13})+tx(X(E1.u+4),Y(E1.v-7.2),'E1',{s:14,b:1})+tx(X(E2.u+5),Y(E2.v-6.2),'E2',{s:14,b:1});
 for(const[t,u,v,r]of[['Rua dos Copistas',-21,-40.2,-11],['Rua do Bronze',58,-64,2],['Rua das Balanças',-22,43.4,12],['Rua do Cinzel',38,66.8,0]])o+=tx(X(u),Y(v),t,{s:12.5,r});
 /* cotas */
 const ct=(a,b,v,t)=>ln(X(a),Y(v),X(b),Y(v),{w:1.4})+[a,b].map(q=>ln(X(q)-5,Y(v)+5,X(q)+5,Y(v)-5,{w:1.8})+ln(X(q),Y(v)-9,X(q),Y(v)+9,{w:.8})).join('')+tx(X((a+b)/2),Y(v)-7,t,{s:15});
 const yc=88;o+=ct(-75,-18,yc,'57 m')+ct(-18,26,yc,'44 m')+ct(26,56.4,yc,'30,4 m')+ct(56.4,150,yc,'93,6 m')+ct(-75,163,yc+6,'238 m, do portão ao fundo da muralha')+ct(-75,75,-84,'cidade de hoje: 150 × 130 m, tudo na mesma altura');
 {const x=X(174);o+=ln(x,Y(-80),x,Y(80),{w:1.4})+[-80,80].map(q=>ln(x-5,Y(q)+5,x+5,Y(q)-5,{w:1.8})).join('')+tx(x+16,Y(0),'160 m',{s:15,r:-90});}
 /* corte */
 {const y=Y(3),y2=Y(-10);o+=`<path d="M${X(-84)} ${y}H${X(41)}V${y2}H${X(146)}" fill="none" stroke="${AC}" stroke-width="1.6" stroke-dasharray="18 5 3 5"/>`+tx(X(-86),y+6,'A',{s:22,b:1,c:AC})+tx(X(148),y2+7,'A′',{s:22,b:1,c:AC});}
 o+=`<g transform="translate(70 76)">${tx(0,0,'Sete Selos em Roma: planta',{s:34,a:'start',b:1})}${tx(0,30,'Níveis em metros sobre o chão atual da cidade (H0 = 80 m). O portão e a estrada ficam onde estão.',{s:17,a:'start'})}</g>`;
 /* norte: a direção u aponta para ENE */
 {const x=1855,y=150,L=56,a=.53,b=-.848;o+=ln(x-a*L*.6,y-b*L*.6,x+a*L,y+b*L,{w:3})+`<polygon points="${f(x+a*L*1.35)},${f(y+b*L*1.35)} ${f(x+a*L*.8-b*10)},${f(y+b*L*.8+a*10)} ${f(x+a*L*.8+b*10)},${f(y+b*L*.8-a*10)}"/>`+tx(x+a*L*1.7,y+b*L*1.7+6,'N',{s:22,b:1});}
 {const x=70,y=1352;o+=[0,1,2,3,4].map(i=>`<rect x="${x+i*10*s}" y="${y}" width="${10*s}" height="9" fill="${i%2?'#efe8da':TINTA}" stroke="${TINTA}"/>`).join('')+[0,10,20,30,40,50].map(q=>tx(x+q*s,y+28,q+(q===50?' m':''),{s:14})).join('');}
 {const y=1366;let x=490;for(const[c,t,k]of[[AC,'cidade de hoje, que sai',1],['#d6b795','casas e lojas (74)'],['#7f9aa3','água'],['#5e4636','muralha, 9 m de altura'],['#a89a7c','curvas de nível do terreno do jogo',2]]){o+=k===1?`<rect x="${x}" y="${y-13}" width="26" height="16" fill="none" stroke="${c}" stroke-width="2.4" stroke-dasharray="6 4"/>`:k===2?ln(x,y-5,x+26,y-5,{c,w:2}):`<rect x="${x}" y="${y-13}" width="26" height="16" fill="${c}"/>`;o+=tx(x+34,y+1,t,{s:15,a:'start'});x+=60+t.length*7.4;}}
 S.planta=o+'</svg>';}
/* ================= CORTE ================= */
{const W=2000,HH=1330;let o=cab(W,HH);
 const PED='#cdb793',COR='#6d5a49';
 const corte=(s,ox,oy,u0,u1,det)=>{const X=u=>ox+(u-u0)*s,Y=h=>oy-h*s,R=(a,b,y0,y1,e)=>`<rect x="${f(X(a))}" y="${f(Y(y1))}" width="${f((b-a)*s)}" height="${f((y1-y0)*s)}" ${e}/>`,C=x=>Math.max(u0,Math.min(u1,x));let q='';
  /* vista ao fundo */
  const F=(a,b,y0,y1,c='#ddcdb0')=>C(b)>C(a)?R(C(a),C(b),y0,y1,`fill="${c}" stroke="#a8926f" stroke-width=".8"`):'';
  q+=F(T1.u0,T1.u1-1,N.t1,N.t1+10.8);for(let i=0;i<=12;i++)if(X(T1.u0+i*3.55)<X(u1))q+=F(T1.u0+i*3.55,T1.u0+i*3.55+.6,N.t1,N.t1+4.6,'#efe3c9');q+=F(T2.u0,T2.u0+.8,N.t2,N.t2+4.8,'#efe3c9')+F(27,45,N.t2,N.t2+6.4);
  q+=F(SINO.u-3.2,SINO.u+3.2,N.t3,N.t3+SINO.h,'#d3b08c');if(SINO.u+3.6<u1)q+=`<polygon points="${X(SINO.u-3.6)},${Y(N.t3+31)} ${X(SINO.u+3.6)},${Y(N.t3+31)} ${X(SINO.u)},${Y(N.t3+35.6)}" fill="#b9714e" stroke="#8a4f36"/>`;
  /* chão cortado */
  let p=[];const L=[];for(let u=-84;u<=-73;u+=1)L.push([u,0]);for(let u=-73;u<=-18;u+=.1)L.push([u,hv(u)]);L.push([-18,N.t1],[E1.u,N.t1]);const sob=(e,y,t)=>{const h=(t-y)/(2*e.n);let u=e.u;for(let v=0;v<2;v++){for(let k=0;k<e.n;k++){y+=h;L.push([u,y]);u+=e.pis;L.push([u,y]);}if(!v){u+=e.pat;L.push([u,y]);}}};sob(E1,N.t1,N.t2);L.push([E2.u,N.t2]);sob(E2,N.t2,N.t3);L.push([BAS.u0-5.4,N.t3],[BAS.u0-5.4,N.bas],[BAS.u2+BAS.ap,N.bas],[BAS.u2+BAS.ap+.8,N.t3],[150,N.t3],[150,.2],[162,.2]);
  p=L.filter(a=>a[0]>=u0&&a[0]<=u1);if(p.length){const a=p[0],b=p.at(-1);q+=`<polygon points="${X(u0)},${Y(-3)} ${X(u0)},${Y(a[1])} ${p.map(z=>f(X(z[0]))+','+f(Y(z[1]))).join(' ')} ${X(u1)},${Y(b[1])} ${X(u1)},${Y(-3)}" fill="${COR}" stroke="${TINTA}" stroke-width="2"/>`;}
  q+=ln(X(u0),Y(0),X(u1),Y(0),{c:AC,w:2,d:'12 7'});
  /* portão */
  if(u0<-78){q+=R(-79,-71,0,15.6,`fill="${PED}" stroke="${TINTA}"`);for(let i=0;i<5;i++)q+=R(-79+i*1.75,-78+i*1.75,15.6,16.7,`fill="${PED}" stroke="${TINTA}"`);}
  /* basílica cortada */
  const B=BAS,y=N.bas,cm=`fill="${PED}" stroke="${TINTA}" stroke-width="1.6"`;if(B.u0-6<u1){q+=R(B.u0-4.8,B.u0-4.2,y,y+5.2,'fill="#efe3c9" stroke="#2b2622"')+`<polygon points="${X(B.u0-5.2)},${Y(y+5.2)} ${X(C(B.u0))},${Y(y+5.2)} ${X(C(B.u0))},${Y(y+7.4)}" fill="#b9714e" stroke="${TINTA}"/>`;}
  if(u1>130){q+=R(B.u0,B.u1,y,y+15.6,'fill="#f4ecd9" stroke="#2b2622"');for(let i=0;i<B.vaos;i++){const c=B.u0+(i+.5)*B.p,r=B.p/2-.52;q+=`<path d="M${f(X(c-r))} ${f(Y(y))}V${f(Y(y+6.4))}A${f(r*s)} ${f(r*s)} 0 0 1 ${f(X(c+r))} ${f(Y(y+6.4))}V${f(Y(y))}Z" fill="#c9b48f" stroke="${TINTA}"/><path d="M${f(X(c-.72))} ${f(Y(y+11.5))}V${f(Y(y+13.4))}A${f(.72*s)} ${f(.72*s)} 0 0 1 ${f(X(c+.72))} ${f(Y(y+13.4))}V${f(Y(y+11.5))}Z" fill="#fff8e2" stroke="${TINTA}"/>`;}
   q+=R(B.u0-.35,B.u0+.35,y,y+19.2,cm)+R(B.u0,B.u1,y+16,y+18.9,'fill="#b9714e" stroke="#2b2622"');for(let i=1;i<B.vaos*2;i++)q+=R(B.u0+i*2.2-.17,B.u0+i*2.2+.17,y+15.3,y+16,'fill="#5a3d28"');
   const c=(B.u1+B.u2)/2,yT=y+15.52,yt=yT+1,yc_=yt+7.95,rc=6.15;q+=R(B.u1,B.u2,y,yT+1,'fill="#f4ecd9" stroke="#2b2622"')+R(B.u1,B.u1+.8,y+9.9,yT+1,cm)+R(B.u2-.8,B.u2,y+9.9,yT+1,cm)+`<path d="M${X(c-5.6)} ${Y(y+9.9)}A${5.6*s} ${5.6*s} 0 0 1 ${X(c+5.6)} ${Y(y+9.9)}" fill="none" stroke="${TINTA}"/>`+R(c-6.3,c+6.3,yt,yt+7.8,'fill="#f4ecd9" stroke="#2b2622"')+R(c-6.6,c-5.7,yt,yt+7.8,cm)+R(c+5.7,c+6.6,yt,yt+7.8,cm);for(const d of[-3.6,0,3.6])q+=R(c+d-.6,c+d+.6,yt+1.3,yt+6,'fill="#fff8e2" stroke="#2b2622"');
   q+=`<path d="M${X(c-rc)} ${Y(yc_)}A${rc*s} ${7.7*s} 0 0 1 ${X(c+rc)} ${Y(yc_)}Z" fill="#aab3b4" stroke="${TINTA}" stroke-width="2.4"/>`+R(c-1,c+1,yc_+7.6,yc_+10.1,cm)+`<polygon points="${X(c-1.2)},${Y(yc_+10.1)} ${X(c+1.2)},${Y(yc_+10.1)} ${X(c)},${Y(yc_+12)}" fill="#aab3b4" stroke="${TINTA}"/><circle cx="${X(c)}" cy="${Y(yc_+13.3)}" r="${1.05*s}" fill="none" stroke="#7a5a26" stroke-width="3"/>`;
   q+=`<path d="M${X(B.u2)} ${Y(y)}V${Y(y+15.5)}A${5.6*s} ${5.6*s} 0 0 1 ${X(B.u2+5.6)} ${Y(y+9.9)}V${Y(y)}Z" fill="#e9d9b7" stroke="${TINTA}" stroke-width="2"/>`;for(let i=0;i<4;i++)q+=`<circle cx="${X(B.u2+.8+i*1.35)}" cy="${Y(y+5.05)}" r="${.62*s}" fill="${i<3?'#7a5a26':'#ddd3bd'}" stroke="${TINTA}"/>`;
   q+=tx(X(c)+48,Y(yc_+13.3)+5,m2(yc_+14.4)+' topo do selo maior',{s:15,a:'start',b:1});}
  /* gente de 2,08 m, a altura dos moradores do jogo */
  const G=(u,h)=>u>u0&&u<u1?`<g fill="${AC}"><circle cx="${f(X(u))}" cy="${f(Y(h+1.93))}" r="${f(.16*s)}"/><rect x="${f(X(u)-.2*s)}" y="${f(Y(h+1.74))}" width="${f(.4*s)}" height="${f(1.74*s)}" rx="${f(.12*s)}"/></g>`:'';for(const u of[-81,-64,-45,-26,-10,0,8])q+=G(u,u<-73?0:u<-18?hv(u):N.t1);for(const u of[30,38])q+=G(u,N.t2);for(const u of[60,68])q+=G(u,N.t3);for(const u of[88,101,119])q+=G(u,N.bas);
  if(det){q+=G(E1.u+E1.n*E1.pis+1,(N.t1+N.t2)/2)+G(E2.u+E2.n*E2.pis+1,(N.t2+N.t3)/2);}
  return{q,X,Y};};
 o+=tx(70,72,'Sete Selos em Roma: corte A–A′',{s:34,a:'start',b:1})+tx(70,102,'Do portão à abside. Altura e comprimento na mesma escala. A linha vermelha é o chão de hoje; em vermelho cheio, gente de 2,08 m.',{s:17,a:'start'});
 const g=corte(7.8,70,530,-84,155);o+=g.q;for(const[u,h,t]of[[-68,0,'portão'],[-40,hv(-40),'via triunfal'],[2,N.t1,'mercado'],[37,N.t2,'escribas'],[67,N.t3,'selos'],[103,N.bas,'basílica']])o+=tx(g.X(u),582,t,{s:15,b:1})+tx(g.X(u),602,m2(h),{s:15});
 o+=tx(70,672,'O fórum, ampliado',{s:24,a:'start',b:1});
 const s=18.2,d=corte(s,70,1140,-20,82.5,1);o+=`<clipPath id="k"><rect x="60" y="800" width="1900" height="420"/></clipPath><g clip-path="url(#k)">${d.q}</g>`;
 const cx_=(a,b,h,t,dy=0)=>ln(d.X(a),h,d.X(b),h,{w:1.3})+[a,b].map(q=>ln(d.X(q)-5,h+5,d.X(q)+5,h-5,{w:1.8})).join('')+tx(d.X((a+b)/2),h-8+dy,t,{s:15});
 const a1=E1.u+E1.n*E1.pis,b1=a1+E1.pat,c1=b1+E1.n*E1.pis,a2=E2.u+E2.n*E2.pis,b2=a2+E2.pat,c2=b2+E2.n*E2.pis;
 o+=cx_(-18,E1.u,1240,'36,1 m')+cx_(E1.u,c1,1240,`E1: ${(c1-E1.u).toFixed(2).replace('.',',')} m`)+cx_(c1,E2.u,1240,`${(E2.u-c1).toFixed(1).replace('.',',')} m`)+cx_(E2.u,c2,1240,`E2: ${(c2-E2.u).toFixed(1).replace('.',',')} m`)+cx_(c2,BAS.u0-5.4,1240,`${(BAS.u0-5.4-c2).toFixed(1).replace('.',',')} m`);
 o+=tx(d.X(E1.u+4),1272,'2 lances de 7 degraus',{s:14})+tx(d.X(E1.u+4),1290,'17 × 42 cm, patamar 2 m, largura 20 m',{s:14})+tx(d.X(E2.u+5.2),1272,'2 lances de 10 degraus',{s:14})+tx(d.X(E2.u+5.2),1290,'17 × 42 cm, patamar 2 m, largura 18 m',{s:14});
 for(const[u,h,t]of[[-14,N.t1,'mercado'],[41,N.t2,'escribas'],[65.5,N.t3,'selos']]){const x=d.X(u),y=d.Y(h);o+=`<rect x="${x-38}" y="${y+9}" width="76" height="24" rx="3" fill="#efe8da"/>`+tx(x,y+27,m2(h),{s:16,b:1,h:0});}
 o+=tx(d.X(-19.6),d.Y(0)+20,'chão de hoje 0,00',{s:14,a:'start',c:'#f3c9bd',h:0});
 {const x=1630,y=60;o+=[0,1,2,3].map(i=>`<rect x="${x+i*5*7.8}" y="${y}" width="${5*7.8}" height="8" fill="${i%2?'#efe8da':TINTA}" stroke="${TINTA}"/>`).join('')+[0,10,20].map(q=>tx(x+q*7.8,y+26,q+(q===20?' m':''),{s:13})).join('')+tx(x+78,y-8,'corte inteiro',{s:13});}
 S.corte=o+'</svg>';}
export default()=>S;
