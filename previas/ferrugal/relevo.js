/* Ferrugal, fase 1: a conta do relevo proposto. Só números, sem desenho.
   Eixos da cidade atual (16c-ferrugal.js): u sobe a encosta, v vai para a direita de quem sobe.
   Altura 0 = praça de hoje (H0 = 52 m no mundo). Planta, cortes, cena e testes leem daqui. */
export const ss=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};
export const mix=(a,b,t)=>a+(b-a)*t,clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const hyp=Math.hypot;
/* ---- terreno de hoje, medido no jogo ---- */
let AT=null,LO=null;
export const carrega=(atual,longe)=>{AT=atual;LO=longe;};
const bil=(G,U0,V0,st,u,v)=>{const a=clamp((u-U0)/st,0,G.length-1.001),b=clamp((v-V0)/st,0,G[0].length-1.001),i=a|0,j=b|0,f=a-i,g=b-j;return mix(mix(G[i][j],G[i][j+1],g),mix(G[i+1][j],G[i+1][j+1],g),f);};
export const natural=(u,v)=>{const g=AT.grade,d=Math.min(u-g.U0,g.U1-u,v-g.V0,g.V1-v);if(d<=0)return bil(LO.h,LO.U0,LO.V0,LO.st,u,v);const a=bil(AT.cru,g.U0,g.V0,g.st,u,v);return d<40?mix(bil(LO.h,LO.U0,LO.V0,LO.st,u,v),a,d/40):a;};
/* ruído barato, sempre igual */
const H=(x,y,s=0)=>{let h=(x*374761393+y*668265263+s*974634777)|0;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296;};
export const vn=(x,y,s=0)=>{const X=Math.floor(x),Z=Math.floor(y),f=x-X,g=y-Z,a=f*f*(3-2*f),b=g*g*(3-2*g);return mix(mix(H(X,Z,s),H(X+1,Z,s),a),mix(H(X,Z+1,s),H(X+1,Z+1,s),a),b);};
export const fb=(x,y,o=3,s=0)=>{let a=.5,t=0,z=0;for(let i=0;i<o;i++){t+=a*vn(x,y,s+i);z+=a;a*=.5;x*=2.03;y*=2.03;}return t/z;};
/* relevo novo: dois esporões de rocha fecham os lados da cidade e afloramentos quebram a rampa lisa de hoje */
export const esporao=(u,v)=>{const a=Math.abs(v),cr=1-Math.abs(fb(u*.030+4,v*.030,4,41)*2-1),lado=ss(60,84,a)*ss(150,96,a)*ss(-46,6,u)*ss(230,120,u),alto=ss(104,128,u)*ss(330,200,u)*ss(90,40,a)*.6,solto=ss(170,60,Math.min(a,160))*0+ss(.60,.92,cr)*ss(-30,50,u);return lado*(5+24*Math.pow(cr,1.5))+alto*(3+16*cr)+solto*11;};
export const encosta=(u,v)=>natural(u,v)+esporao(u,v);
/* chão de hoje, já com os cinco terraços */
export const hoje=(u,v)=>bil(AT.fim,AT.grade.U0,AT.grade.V0,AT.grade.st,u,v);
export const atual=()=>AT;

/* ================= NÍVEIS ================= polígonos [u,v]; vale o mais alto que contém o ponto */
export const Y={patio:0,fund:.9,prat:4.5,padA:2.4,padB:6.6,padC:9.6,moinho:3,merc:13,mercA:14.2,guilda:28,adro:30.4,portal:29.6};
const ret=(u0,u1,v0,v1)=>[[u0,v0],[u1,v0],[u1,v1],[u0,v1]];
export const NIVEIS=[
 {id:'patio',nome:'Pátio de minério',y:Y.patio,p:[[-34,-46],[-30,-58],[2,-64],[25,-64],[25,58],[4,62],[-24,58],[-34,40]]},
 {id:'fund',nome:'Fundição',y:Y.fund,p:ret(1,25,-39,-11)},
 {id:'prat',nome:'Plataforma da mina',y:Y.prat,p:[[10,-64],[38,-64],[38,-47],[13,-47],[13,-43.9],[10,-43.9]]},
 {id:'padA',nome:'Oficina baixa',y:Y.padA,p:ret(3,12.2,-9.6,4.6)},
 {id:'padB',nome:'Oficina alta',y:Y.padB,p:ret(12.2,25,-9.6,5.3)},
 {id:'moinho',nome:'Casa do martelo',y:Y.moinho,p:ret(4,25,16.6,30)},
 {id:'merc',nome:'Mercado e oficinas',y:Y.merc,p:[[27,-47],[27,-11],[22,-11],[22,3.2],[25,3.2],[25,30],[20,30],[20,45],[25,45],[25,62],[62,62],[62,-47]]},
 {id:'mercA',nome:'Mercado alto',y:Y.mercA,p:[[50,-47],[50,-20],[53,-20],[53,12],[62,12],[62,-47]]},
 {id:'guilda',nome:'Terraço da guilda',y:Y.guilda,p:[[62,-47],[62,-8],[60,-8],[60,12],[62,12],[62,54],[63,54],[63,58.4],[67,58.4],[67,53.7],[98,50],[98,-44]]},
 {id:'adro',nome:'Adro da igreja',y:Y.adro,p:[[68,14],[98,14],[98,39],[68,39]]},
 {id:'portal',nome:'Soleira do portal',y:Y.portal,p:ret(91,112,-15,7)}];
export const dentro=(P,u,v)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const[a,b]=P[i],[d,e]=P[j];if((b>v)!==(e>v)&&u<(d-a)*(v-b)/(e-b)+a)c=!c;}return c;};
export const distPol=(P,u,v)=>{let m=1e9;for(let i=0,j=P.length-1;i<P.length;j=i++){const[a,b]=P[i],[d,e]=P[j],x=d-a,y=e-b,t=clamp(((u-a)*x+(v-b)*y)/(x*x+y*y||1),0,1);m=Math.min(m,hyp(u-a-x*t,v-b-y*t));}return m;};

/* ================= SUBIDAS ================= caminho [u,v], largura, y0→y1, espelho; 'pat' = patamares (fração, metros) */
export const SUBIDAS=[
 {id:'rua',nome:'Rua dos Ferreiros',l:6.4,y0:0,y1:Y.merc,esp:.16,pat:[[.33,2.4],[.66,2.4]],c:[[-4,3.5],[10,7.6],[30,8.2],[45,6]]},
 {id:'muralha',nome:'Escadaria da Muralha',l:4.6,y0:Y.mercA,y1:Y.guilda,esp:.17,pat:[[.34,2.2],[.68,2.2]],c:[[59.4,-42],[59.4,-4.5]]},
 {id:'canal',nome:'Escada da Levada',l:3.2,y0:0,y1:Y.merc,esp:.18,pat:[[.5,2]],c:[[-6,37.5],[21,37.5]]},
 {id:'adroE',nome:'Escada do Adro',l:3.4,y0:Y.merc,y1:Y.guilda,esp:.18,pat:[[.5,2]],c:[[33,56.5],[63,56.5]]},
 {id:'mina',nome:'Rampa do trilho',l:3.6,y0:0,y1:Y.prat,liso:1,pat:[],c:[[-19,-31],[-9,-44],[1,-52],[13,-55.5]]},
 {id:'turno',nome:'Escada do Turno',l:2.6,y0:Y.prat,y1:Y.merc,esp:.177,pat:[],c:[[13,-45.4],[30,-45.4]]},
 {id:'fundE',nome:'Degraus da fundição',l:9,y0:0,y1:Y.fund,esp:.18,pat:[],c:[[-1.2,-25],[1.1,-25]]},
 {id:'moiE',nome:'Degraus do martelo',l:3,y0:0,y1:Y.moinho,esp:.176,pat:[],c:[[-3,25],[4.2,25]]},
 {id:'mercE',nome:'Degraus do mercado',l:14,y0:Y.merc,y1:Y.mercA,esp:.171,pat:[],c:[[49.8,-6],[53.2,-6]]},
 {id:'mercF',nome:'Degraus do mercado alto',l:6,y0:Y.merc,y1:Y.mercA,esp:.171,pat:[],c:[[47,-30],[50.2,-30]]},
 {id:'portE',nome:'Degraus do portal',l:12,y0:Y.guilda,y1:Y.portal,esp:.178,pat:[],c:[[87.2,-4],[91.2,-4]]},
 {id:'adro2',nome:'Degraus do adro',l:5,y0:Y.guilda,y1:Y.adro,esp:.171,pat:[],c:[[80,8.2],[80,14.2]]}];
for(const s of SUBIDAS){s.L=[0];for(let i=1;i<s.c.length;i++)s.L.push(s.L[i-1]+hyp(s.c[i][0]-s.c[i-1][0],s.c[i][1]-s.c[i-1][1]));s.len=s.L.at(-1);
  s.n=s.liso?0:Math.round((s.y1-s.y0)/s.esp);s.e=s.n?(s.y1-s.y0)/s.n:0;s.util=s.len-s.pat.reduce((a,p)=>a+p[1],0);s.pis=s.n?s.util/s.n:0;s.incl=(s.y1-s.y0)/s.len;
  /* distância andada → distância útil (tira os patamares) */
  s.ut=d=>{let o=d;for(const[f,m]of s.pat){const a=f*s.len-m/2;o-=clamp(d-a,0,m);}return o;};
  s.yd=d=>{const t=clamp(s.ut(d)/s.util,0,1);return s.n?s.y0+Math.min(s.n,Math.floor(t*s.n+1e-6)+(t>0&&t<1?1:0))*s.e:mix(s.y0,s.y1,t);};
  s.em=d=>{d=clamp(d,0,s.len);let i=1;while(i<s.L.length-1&&d>s.L[i])i++;const a=s.c[i-1],b=s.c[i],t=(d-s.L[i-1])/(s.L[i]-s.L[i-1]),l=s.L[i]-s.L[i-1];return[mix(a[0],b[0],t),mix(a[1],b[1],t),(b[0]-a[0])/l,(b[1]-a[1])/l];};
  /* ponto → [distância ao longo, afastamento] */
  s.perto=(u,v)=>{let m=1e9,k=0;for(let i=1;i<s.c.length;i++){const[a,b]=s.c[i-1],[d,e]=s.c[i],x=d-a,y=e-b,l2=x*x+y*y,t0=((u-a)*x+(v-b)*y)/l2,t=clamp(t0,0,1),q=hyp(u-a-x*t,v-b-y*t);if((i===1&&t0<0)||(i===s.c.length-1&&t0>1))continue;if(q<m){m=q;k=s.L[i-1]+t*Math.sqrt(l2);}}return[k,m];};}
export const subida=(u,v)=>{for(const s of SUBIDAS){const[d,q]=s.perto(u,v);if(q<=s.l/2)return[s,d,q];}return null;};

/* ================= ÁGUA ================= trechos da levada: [u,v] de cima para baixo, lâmina d'água em cada ponto, largura */
export const AGUA=[
 {id:'bica',nome:'Bica na rocha',l:1.6,c:[[100,45.5],[92,45.5]],y:[31.2,28.2],queda:1},
 {id:'alto',nome:'Levada da guilda',l:1.6,c:[[92,45.5],[63.6,45.5]],y:[28.0,27.8]},
 {id:'quedaA',nome:'Queda da comporta alta',l:1.5,c:[[63.6,45.5],[60.6,45.5]],y:[27.8,22.9],queda:1},
 {id:'tanque',nome:'Tanque alto e calha',l:1.5,c:[[60.6,45.5],[56.2,45.5]],y:[22.7,22.6],calha:1},
 {id:'fole',nome:'Fuga da roda do fole',l:2,c:[[56,45.5],[46.6,45.5],[46.6,15.2]],y:[12.6,12.55,12.4]},
 {id:'calha',nome:'Calha do martelo',l:1.5,c:[[46.6,15.2],[19.2,13.6]],y:[12.4,12.1],calha:1},
 {id:'degraus',nome:'Cascata da rua',l:2,c:[[14.4,13.6],[9.6,13.6],[4,13.6],[-1.5,13.6]],y:[3.6,2.5,1.2,-.35],queda:1},
 {id:'baixo',nome:'Levada do pátio',l:2,c:[[-1.5,13.6],[-9.5,14.5],[-9.5,27.2]],y:[-.35,-.4,-.45]},
 {id:'fuga',nome:'Fuga do pilão',l:2.4,c:[[-9.5,32.6],[-9.5,44],[-24,48],[-33,48]],y:[-3.55,-3.6,-3.7,-3.8]}];
export const RODAS=[
 {id:'fole',nome:'Roda do fole',tipo:'de cima',u:55.4,v:45.5,d:9,eixo:17.9,larg:1.3,topo:22.6,pe:12.6,move:'dois foles da fundição'},
 {id:'martelo',nome:'Roda do martelo',tipo:'de cima',u:17.6,v:13.6,d:7.6,eixo:8.1,larg:1.3,topo:12.1,pe:3.6,move:'martelo de forja'},
 {id:'pilao',nome:'Roda do pilão',tipo:'de peito',u:-9.5,v:29.9,d:5,eixo:-1.2,larg:1.6,topo:-.45,pe:-3.55,move:'pilão de minério'}];
/* potência no eixo: ρ g Q h × rendimento (0,65 de cima; 0,5 de peito), com 0,22 m³/s */
export const VAZAO=.22;for(const r of RODAS){r.queda=r.topo-r.pe;r.kW=9.81*VAZAO*r.queda*(r.tipo==='de cima'?.65:.5);}
export const agua=(u,v)=>{for(const a of AGUA)for(let i=1;i<a.c.length;i++){const[p,q]=a.c[i-1],[r,s]=a.c[i],x=r-p,y=s-q,t=((u-p)*x+(v-q)*y)/(x*x+y*y);if(t<-.0||t>1)continue;const d=hyp(u-p-x*t,v-q-y*t);if(d<=a.l/2+.35)return[a,mix(a.y[i-1],a.y[i],t),d];}return null;};
export const PONTES=[{u:46.6,v:21,l:3.4,y:Y.merc},{u:46.6,v:36,l:2.8,y:Y.merc},{u:-9.5,v:20.5,l:4,y:0},{u:-24,v:48,l:5,y:0},{u:77,v:45.5,l:3,y:Y.guilda}];
const naPonte=(u,v)=>PONTES.find(p=>Math.abs(u-p.u)<2&&Math.abs(v-p.v)<p.l/2||Math.abs(v-p.v)<2&&Math.abs(u-p.u)<p.l/2&&(p.v===48||p.v===45.5));

/* ================= PASSAGENS NA ROCHA ================= só a boca fica no mapa; o fundo é zona própria */
export const MINA={v:-55.5,u0:38,u1:50,m:2.7,y:Y.prat,vao:[5.4,6.2],face:15.5};
export const SALAO={v:-4,u0:98,u1:112,m:3.4,y:Y.portal,vao:[6.8,10.5],face:27,res:{u0:116,u1:164,v0:-22,v1:14,h:17}};
const tunel=(u,v)=>[MINA,SALAO].find(t=>u>=t.u0-.5&&u<=t.u1&&Math.abs(v-t.v)<=t.m);

/* ================= EDIFÍCIOS ================= centro, largura (na fachada), fundo, giro da fachada: 0 olha para baixo da encosta, 90 para +v, -90 para −v, 180 para cima */
export const CASAS=[
 /* Rua dos Ferreiros, lado esquerdo e direito */
 {id:'ofA',nome:'Oficina da afiadora',u:7.5,v:-3.8,w:8.6,d:9.2,g:90,y:Y.padA,of:'afiar',mor:'Lurdes'},
 {id:'ofB',nome:'Ferraria da rua',u:17.1,v:-3.4,w:9.2,d:9.6,g:90,y:Y.padB,of:'forja',mor:'Borin (se vier)'},
 {id:'ofC',nome:'Casa do carvoeiro',u:36,v:-2.6,w:9.6,d:10,g:90,y:Y.merc,of:'carvao',mor:'Jacinto'},
 {id:'ofD',nome:'Casa da viúva Celina',u:32,v:21.4,w:10,d:9.2,g:180,y:Y.merc,of:'couro',mor:'Celina'},
 /* mercado: fundos sobre o muro, oficina aberta para a praça */
 {id:'m1',nome:'Casa do fundidor',u:33.2,v:-16.6,w:10,d:9.4,g:180,y:Y.merc,of:'forja',mor:'Teodoro'},
 {id:'m2',nome:'Correeiros',u:32.8,v:-27,w:9,d:8.8,g:180,y:Y.merc,of:'couro'},
 {id:'turno',nome:'Casa do Turno',u:33.6,v:-37.6,w:11,d:10,g:180,y:Y.merc,of:'nada',mor:'Agostinho'},
 {id:'m4',nome:'Lamparinas',u:33,v:32.4,w:9,d:9,g:180,y:Y.merc,of:'lamp'},
 {id:'m5',nome:'Casa da roda alta',u:55.4,v:50.8,w:7.4,d:8.6,g:0,y:Y.merc,of:'fole'},
 {id:'m6',nome:'Casa do guincho',u:55,v:35,w:10,d:8.4,g:0,y:Y.merc,of:'corda',mor:'Saturnino'},
 {id:'m7',nome:'Casa do aprendiz',u:55.2,v:23,w:10.4,d:8.6,g:0,y:Y.merc,of:'couro',mor:'Quim e a avó'},
 /* pátio */
 {id:'cantina',nome:'Cantina',u:-22,v:28,w:13,d:9,g:-90,y:0,of:'cozinha',mor:'Dulce'},
 {id:'armazem',nome:'Armazém e balança',u:-22.5,v:-46,w:14,d:9.4,g:90,y:0,of:'armazem',mor:'Nicolau'},
 {id:'martelo',nome:'Casa do martelo',u:16,v:23.4,w:12,d:12,g:0,y:Y.moinho,of:'martelo'},
 /* guilda */
 {id:'guarda',nome:'Casa da guarda',u:69.4,v:-38.6,w:8.4,d:9,g:0,y:Y.guilda,of:'guarda'},
 {id:'mestre',nome:'Casa do mestre',u:85,v:-39,w:9,d:9,g:180,y:Y.guilda,of:'nada'}];
export const OBRAS=[
 {id:'fundicao',nome:'Fundição',u:14.6,v:-25,w:25,d:16,y:Y.fund,h:7.2,cume:14.2,chamines:[[19,-34,30],[20,-25,34],[19,-16.4,31]]},
 {id:'guildaC',nome:'Casa da guilda',u:77,v:-23.2,w:21,d:14,y:Y.guilda,h:11.7,cume:48.9},
 {id:'igreja',nome:'Igreja fortificada',u:86,v:26.5,w:12,d:21,y:Y.adro,h:10.5,cume:49.4},
 {id:'torre',nome:'Torre sineira',u:72.6,v:26.5,w:8,d:8,y:Y.adro,h:27,cume:75.4}];

/* ================= ALTURA QUE SE PISA ================= */
export const nivel=(u,v)=>{let r=null;for(const n of NIVEIS)if((!r||n.y>=r.y)&&dentro(n.p,u,v))r=n;return r;};
export const piso=(u,v)=>{const t=tunel(u,v);if(t)return t.y;if(naPonte(u,v))return naPonte(u,v).y;const s=subida(u,v);if(s)return s[0].yd(s[1]);const a=agua(u,v);const n=nivel(u,v);if(a&&n&&!a[0].calha&&a[1]<n.y+.6)return a[1]-.5;return n?n.y:rocha(u,v);};
/* fora dos terraços: corte de 2,3:1 na rocha (mais íngreme no portal e na mina) até achar a encosta de hoje */
const TODOS=NIVEIS.filter(n=>['patio','prat','merc','guilda'].includes(n.id));
export const rocha=(u,v,q=0)=>{let h=encosta(u,v);const ing=Math.max(2.3,2.3+7*ss(27,18,Math.abs(v+4))*ss(88,96,u),2.3+5*ss(13,9,Math.abs(v+55.5))*ss(30,37,u));for(const n of TODOS){const d=distPol(n.p,u,v)+q*(n.id==='patio'?ss(-10,20,u):1);const lim=n.y+Math.max(0,d)*(n.id==='patio'?.5+ss(-16,14,u)*1.8:ing);if(lim<h)h=lim;}/* capa da mina: baixa atrás do frontão, sem lâmina de rocha solta */if(u>36&&u<66&&v>-68&&v<-46)h=Math.min(h,20.5+Math.max(0,u-46)*1.1+Math.max(0,-60-v)*3);return h;};
/* o que barra o passo: caixas dos edifícios, muros (desnível), água e rodas */
export const caixa=(u,v,r=.36)=>{for(const c of CASAS){const g=Math.abs(c.g)===90,a=(g?c.w:c.d)/2+r,b=(g?c.d:c.w)/2+r;if(Math.abs(u-c.u)<a&&Math.abs(v-c.v)<b)return c;}for(const c of OBRAS)if(Math.abs(u-c.u)<c.d/2+r&&Math.abs(v-c.v)<c.w/2+r)return c;for(const q of RODAS)if(Math.abs(u-q.u)<q.d/2&&Math.abs(v-q.v)<1.2)return q;return null;};
/* busca em grade com a regra dos moradores de hoje: célula de 0,8 m, desnível menor que 0,6 m (88h) */
export const alcance=(ini=[-32,6],CL=.4,DH=.3)=>{const U0=-36,U1=113,V0=-66,V1=64,NU=Math.ceil((U1-U0)/CL),NV=Math.ceil((V1-V0)/CL),h=new Float32Array(NU*NV),ok=new Uint8Array(NU*NV),vis=new Uint8Array(NU*NV);
  for(let j=0;j<NV;j++)for(let i=0;i<NU;i++){const u=U0+i*CL,v=V0+j*CL,k=j*NU+i;h[k]=piso(u,v);const a=agua(u,v);ok[k]=(nivel(u,v)||subida(u,v)||tunel(u,v))&&!caixa(u,v)&&!(a&&!naPonte(u,v)&&!a[0].calha&&!subida(u,v)&&h[k]<a[1])?1:0;}
  const id=(u,v)=>Math.round((v-V0)/CL)*NU+Math.round((u-U0)/CL),Q=[id(...ini)];vis[Q[0]]=1;for(let q=0;q<Q.length;q++){const k=Q[q],i=k%NU;for(const d of[1,-1,NU,-NU]){const m=k+d;if(m<0||m>=h.length||(d===1&&i===NU-1)||(d===-1&&i===0)||vis[m]||!ok[m]||Math.abs(h[m]-h[k])>DH)continue;vis[m]=1;Q.push(m);}}
  return{n:Q.length,ve:(u,v)=>!!vis[id(u,v)],vis,ok,h,NU,NV,U0,V0,CL};};
/* prédio não pode encostar em prédio, subida, água nem sair do seu nível */
export const conflitos=()=>{const T=[...CASAS,...OBRAS].map(c=>{const g=Math.abs(c.g)===90;return{c,a:(g?c.w:c.d)/2,b:(g?c.d:c.w)/2};}),o=[];for(let i=0;i<T.length;i++){const p=T[i];for(let k=i+1;k<T.length;k++){const q=T[k];if(p.c.id==='igreja'&&q.c.id==='torre')continue;if(Math.abs(p.c.u-q.c.u)<p.a+q.a&&Math.abs(p.c.v-q.c.v)<p.b+q.b)o.push(p.c.id+' x '+q.c.id);}
  const m=new Set();for(let u=-p.a;u<=p.a;u+=.4)for(let v=-p.b;v<=p.b;v+=.4){const U=p.c.u+u,V=p.c.v+v,s=subida(U,V),n=nivel(U,V);if(s)m.add('subida '+s[0].id);const w=agua(U,V);if(w)m.add('água '+w[0].id);if(!n||Math.abs(n.y-p.c.y)>.05)m.add('nível '+(n?n.id:'fora'));}for(const x of m)o.push(p.c.id+' x '+x);}return o;};
