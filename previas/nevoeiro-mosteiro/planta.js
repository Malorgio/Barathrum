/* Vila do Nevoeiro e mosteiro dos escribas de Cuthbert: todas as medidas. A planta, a cena e a conferência leem daqui.
   Metros. x = leste, z = sul, y = altura sobre a rua (0 = 56 m na escala do jogo).
   Origem no jogo: x −4000, z 320. Nada daqui está no jogo. */
export const ORIGEM=[-4000,56,320];
const hyp=Math.hypot,PI=Math.PI,clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),ss=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x);},mix=(a,b,t)=>a+(b-a)*t;

/* ---- CAMINHOS ---- os três que já existem no jogo, mais dois propostos */
export const ESTRADA=[[162,-256],[132,-198],[96,-131],[64,-96],[27,-65],[-13,-39],[-55,-16],[-99,3],[-146,15],[-192,25],[-238,39],[-284,54]];/* Aldermere (leste) a Derradeira (oeste): traçado do jogo, sem mudança */
export const SALMOURA=[[-276,52],[-256,104],[-234,156],[-212,208],[-190,258],[-168,310],[-146,362],[-119,410],[-88,457],[-50,499]];/* do jogo */
export const FERRO_JOGO=[[-122,-550],[-110,-496],[-73,-455],[-26,-424],[26,-406],[82,-400],[138,-400],[194,-400],[250,-400]];/* do jogo: passa 300 m ao norte e só encontra a estrada 500 m a leste */
export const FERRO=[[40,-404],[10,-386],[-20,-352],[-28,-300],[-40,-245],[-56,-190],[-62,-130],[-60,-70],[-57,-15]];/* PROPOSTO: a Descida do Ferro */
export const LADEIRA=[[6,-2],[12,16],[18.5,40],[30,74],[44,104],[55,122]];/* PROPOSTO: a Ladeira dos Escribas, do largo à portaria */
export const LAGO=[[195.3,165.5,1.12],[192.5,161.6,1.5],[189.9,157.6,1.88],[187.3,153.5,2.25],[184.7,149.5,2.6],[182.1,145.5,2.93],[179.3,141.6,3.25],[176.4,137.8,3.56],[173.3,134.2,3.87],[170.0,130.7,4.16],[166.6,127.3,4.44],[163.2,124.0,4.69],[159.6,120.9,4.92],[155.8,117.8,5.12],[152.0,115.0,5.3],[148.1,112.3,5.46],[144.0,109.7,5.62],[139.9,107.3,5.75],[135.7,105.1,5.86],[131.4,103.0,5.94],[127.0,101.1,5.99],[122.5,99.3,6.02],[118.0,97.6,6.02],[113.5,96.0,5.99],[109.0,94.5,5.95],[104.4,93.0,5.88],[99.9,91.5,5.8],[95.3,90.1,5.7],[90.7,88.7,5.57],[86.1,87.3,5.43],[81.5,85.9,5.28],[77.0,84.6,5.11],[72.4,83.2,4.93],[67.8,81.9,4.74],[63.2,80.6,4.54],[58.6,79.2,4.34],[54.0,77.9,4.13],[49.3,76.6,3.92],[44.7,75.3,3.71],[40.2,74.1,3.52],[35.9,73.1,3.36],[31.6,72.1,3.09],[29.2,71.6,2.92]];/* a estrada do lago, do morro à Ladeira: [x,z,altura]; gravada por ferramentas/lagoa/estrada-vila.py */
export const LARGO=[[21,-60],[22.5,-44],[23.4,-20],[22.6,-2],[21,10],[15,19],[6,17],[-8,8.5],[-22,-5],[-34,-16],[-45,-21],[-13,-39]];

/* ---- CASAS ---- c = centro, w = frente, d = fundo, g = para onde a frente olha (graus: 0 sul, 90 leste, 180 norte, 270 oeste)
   an = andares, h = altura da parede, cob = cobertura. Nenhuma repete a outra. */
export const CASAS=[
 {id:'barreira',n:'Casa da Barreira',c:[69,-116],w:6.4,d:6,g:42,an:1,h:3.1,cob:'pedra',t:'chegada',o:'quem chega de Aldermere paga aqui a passagem do gado, em Lume; banco de pedra virado para a estrada'},
 {id:'cocheira',n:'Cocheira Grande',c:[37,-87],w:14,d:9,g:39,an:1,h:4.6,cob:'palha',t:'transporte',o:'carroças de aluguel e troca de parelha; portão de folha dupla que cabe carga alta'},
 {id:'estalagem',n:'Estalagem da Passagem',c:[-3.5,-57.5],w:22,d:8.5,g:31,an:2,h:5.9,cob:'ardosia',t:'estadia',o:'salão no térreo, seis quartos em cima, arco de carroça para o pátio'},
 {id:'ala',n:'Ala da galeria',c:[-2.6,-71.6],w:7,d:14.5,g:31,an:2,h:5.4,cob:'ardosia',t:'estadia',o:'quartos com galeria de madeira aberta sobre o pátio'},
 {id:'estabulo',n:'Estábulo',c:[-22.4,-69.8],w:7,d:17,g:121,an:1,h:3.2,cob:'palha',t:'estadia',o:'nove baias abertas para o pátio, palheiro em cima, cocho corrido'},
 {id:'ferrador',n:'Ferrador',c:[-40.5,-37],w:10,d:8,g:27,an:1,h:3.6,cob:'ardosia',t:'oficina',o:'forja baixa e tronco de ferrar; pega quem desce de Ferrugal com casco gasto'},
 {id:'rodeiro',n:'Carpinteiro de rodas',c:[-81,-15.5],w:12.5,d:8,g:23,an:1,h:3.8,cob:'palha',t:'oficina',o:'telheiro aberto, rodas encostadas, eixo de molho no tanque'},
 {id:'muleteiros',n:'Casa dos Muleteiros',c:[-106,-6.5],w:9,d:6.8,g:17,an:1,h:3,cob:'palha',t:'estadia',o:'cama de palha por uma moeda, para quem não paga estalagem'},
 {id:'abrigo',n:'O Abrigo',c:[-133,1.2],w:7,d:5,g:14,an:1,h:2.6,cob:'pedra',t:'saída',o:'telhado, banco e a faca presa à parede por corrente, como em todo abrigo da ilha'},
 {id:'tanoeiro',n:'Tanoeiro',c:[62,-76.6],w:9,d:7.4,g:220,an:2,h:5.2,cob:'ardosia',t:'oficina',o:'barris para o sal que sobe de Salmoura'},
 {id:'cerieiro',n:'Cerieiro',c:[38.4,-57.4],w:8,d:7,g:214,an:2,h:5.3,cob:'palha',t:'oficina',o:'velas para o mosteiro, que escreve de noite; a cera vem do apiário dos monges'},
 {id:'padaria',n:'Padaria',c:[28.4,-38.4],w:8.4,d:8,g:264,an:1,h:3.4,cob:'pedra',t:'comércio',o:'forno redondo saliente para o beco; pão de viagem, duro e barato'},
 {id:'las',n:'Casa das Lãs',c:[28.3,-27],w:11,d:8.2,g:268,an:3,h:8.4,cob:'ardosia',t:'comércio',o:'a casa mais alta da vila; fardos sobem por guincho'},
 {id:'boticario',n:'Boticário',c:[28.4,-12.9],w:7.6,d:7.2,g:276,an:2,h:5.2,cob:'ardosia',t:'comércio',o:'erva seca na fachada; compra da horta do mosteiro'},
 {id:'esquina',n:'Casa da Esquina',c:[27.4,-3],w:8.6,d:7,g:288,an:2,h:5.4,cob:'pedra',t:'moradia',o:'quina cortada para a carroça passar; loja de sal no térreo'},
 {id:'pergaminho',n:'Pergaminheiro',c:[28.6,21],w:9.4,d:7,g:287,an:2,h:5,cob:'ardosia',t:'oficina',o:'peles esticadas em bastidores ao longo da ladeira'},
 {id:'balanca',n:'Casa dos Pesos',c:[-40.4,-10.6],w:9.6,d:8,g:130,an:2,h:5.6,cob:'pedra',t:'comércio',o:'balança pública; as medidas das cidades gravadas na parede, e nenhuma combina'},
 {id:'cervejaria',n:'Cervejaria da Cevada',c:[-30.6,.6],w:9,d:8.4,g:137,an:2,h:5.1,cob:'palha',t:'comércio',o:'mesa comprida do lado de fora, no único canto de sol da manhã'},
 {id:'seleiro',n:'Seleiro',c:[-20.6,10.6],w:8.4,d:7,g:131,an:2,h:5.4,cob:'ardosia',t:'oficina',o:'arreios pendurados sob o beiral'},
 {id:'tecela',n:'Tecelã',c:[-6.4,25.5],w:9,d:7,g:158,an:1,h:3.2,cob:'palha',t:'oficina',o:'panos tingidos secando no quintal que dá para o vale'},
 {id:'ladeira',n:'Casa do Meio da Ladeira',c:[7.4,47],w:7,d:6.6,g:105,an:2,h:4.9,cob:'pedra',t:'moradia',o:'escada de pedra por fora; do patamar se vê a vila inteira'},
 {id:'ferragens',n:'Ferragens',c:[-69,3.4],w:9.4,d:7.4,g:203,an:2,h:5.2,cob:'ardosia',t:'comércio',o:'prego, dobradiça e panela de Ferrugal, por peso'},
 {id:'lavadouro',n:'Lavadouro',c:[-93,13.8],w:8,d:5.4,g:199,an:1,h:2.7,cob:'pedra',t:'água',o:'tanque coberto, alimentado pela nascente do morro'}];
export const MERCADO={id:'mercado',n:'Mercado coberto',c:[-4,-16.6],w:12.4,d:7,g:31,h:3.2,o:'doze esteios de carvalho; em cima, a sala onde se fecha negócio quando chove'};
export const CRUZ=[10,-3],POCO=[-24.5,-19];
/* bancas: x, z, giro, mercadoria */
export const BANCAS=[[-17.5,-28,31,'sal'],[6.5,-35.5,20,'pano'],[9,-22.5,300,'queijo'],[11.5,-13.5,292,'fruta'],[15.5,-29,100,'fruta'],[17,-13.5,85,'ferro'],[-15,-6.5,205,'queijo'],[.5,1.5,160,'cesto'],[16,5,110,'livro']];
/* muros de quintal: cada um sai da quina de uma casa e chega na de outra; onde se passa há portão. p = pontos, v = portões [metros desde o começo, largura],
   a e b = o que há em cada ponta: 'casa' (entra na parede), 'muro' (encosta noutro muro) ou 'pilar'. A obra está em src/v8/89zzr-nevoeiro-muros.js */
export const MUROS=[
 {n:'padaria a cerieiro',p:[[25.2,-42.4],[30,-47.8],[37,-52.9]],v:[[7.5,1.9]],a:'casa',b:'casa'},
 {n:'padaria a lãs',p:[[24.5,-35],[24.9,-32.2]],v:[],a:'casa',b:'casa'},
 {n:'lãs a boticário',p:[[24.7,-22],[25,-15.9]],v:[[3,1.7]],a:'casa',b:'casa'},
 {n:'boticário a esquina',p:[[26,-9],[25.4,-6]],v:[],a:'casa',b:'casa'},
 {n:'esquina a pergaminho',p:[[25.8,1.8],[25.5,9.5],[24.6,17.8]],v:[[8,1.8]],a:'casa',b:'casa'},
 {n:'fundo da fileira do leste',p:[[43.3,-57],[47.5,-46],[46.6,-29.5],[46,-9],[48.4,4],[45,17],[32.9,24.2]],v:[[52,2.6]],a:'casa',b:'casa'},
 {n:'quintal da padaria',p:[[31.4,-34.2],[46.6,-29.5]],v:[],a:'casa',b:'muro'},
 {n:'quintal do boticário',p:[[32,-10],[46,-9]],v:[],a:'casa',b:'muro'},
 {n:'pesos a cervejaria',p:[[-34.9,-9.4],[-31.2,-5.2]],v:[],a:'casa',b:'casa'},
 {n:'cervejaria a seleiro',p:[[-24.8,.9],[-20.8,5.4]],v:[[3,1.6]],a:'casa',b:'casa'},
 {n:'seleiro a tecelã',p:[[-15.6,11.6],[-12.6,17],[-9.2,20.9]],v:[[6,1.7]],a:'casa',b:'casa'},
 {n:'fundo da fileira do oeste',p:[[-40.4,-4.8],[-45,8],[-38,23],[-25,34],[-11.7,26.8]],v:[[36,2.4]],a:'casa',b:'casa'},
 {n:'quintal da cervejaria',p:[[-25.5,9.4],[-34,26.4]],v:[],a:'casa',b:'muro'},
 {n:'quintal dos panos, por baixo',p:[[-11.5,27],[-14,38],[-6,49],[5.4,50.9]],v:[],a:'casa',b:'casa'},
 {n:'quintal dos panos, pela ladeira',p:[[-1.3,24.2],[4,33],[4.2,45]],v:[[13,1.8]],a:'casa',b:'casa'},
 {n:'pátio da estalagem, oeste',p:[[-14.4,-55.7],[-27.9,-63]],v:[[7.2,3.4]],a:'casa',b:'casa'},
 {n:'pátio da estalagem, fundo',p:[[-17.1,-76.7],[-12,-81.6],[-3.6,-79.2]],v:[],a:'casa',b:'casa'},
 {n:'pátio do ferrador',p:[[-46.5,-38],[-53,-35.4],[-51.4,-28.6],[-43,-31.6]],v:[[14.5,2.4]],a:'casa',b:'casa'},
 {n:'estalagem a cocheira',p:[[7.8,-59.8],[20,-69.4],[34.4,-79.5]],v:[[16,3]],a:'casa',b:'casa'},
 {n:'rodeiro a muleteiros',p:[[-85,-10],[-93,-7.6],[-100.9,-5.2]],v:[[8.2,2.2]],a:'casa',b:'casa'}];

/* ---- MOSTEIRO ---- medidas no eixo da igreja: a = leste, b = sul; M = centro, giro em graus */
export const M={c:[92,160],g:-12,y:9.2};
const cm=Math.cos(M.g*PI/180),sm=Math.sin(M.g*PI/180);
export const doM=(a,b)=>[M.c[0]+a*cm+b*sm,M.c[1]-a*sm+b*cm],aoM=(x,z)=>{const u=x-M.c[0],v=z-M.c[1];return[u*cm-v*sm,u*sm+v*cm];};
export const IGREJA={a0:-24,a1:14,nave:5.2,lado:9.4,h:13.2,hl:6.4,torre:[3.5,9.6,27],trans:14.5,coro:4.9,abs:4.9,cume:18.6};
/* a0,a1,b0,b1 = retângulo; y = piso em relação ao da igreja */
export const ALAS=[
 {id:'capitular',n:'Sala capitular; dormitório em cima',r:[7.2,15.4,15,45],h:7.6,cume:12},
 {id:'refeitorio',n:'Refeitório; scriptorium em cima',r:[-20.5,7.2,37,45.5],h:9.4,cume:14.4},
 {id:'hospedes',n:'Celeiro; hospedaria em cima',r:[-29.4,-20.5,10,45.5],h:7.2,cume:11.6}];
export const CLAUSTRO={r:[-20.5,7.2,9.4,37],galeria:3.9};
export const BIBLIOTECA={n:'Torre dos Livros',c:[13.5,50],raio:5.6,h:18.5,cume:26};
export const SOLTOS=[
 {id:'portaria',n:'Portaria',c:[58.5,127],w:9.4,d:7,g:212,h:6.6,cume:10.4},
 {id:'enfermaria',n:'Enfermaria e ervas',c:[146,170],w:12,d:6.6,g:258,h:3.4,cume:7},
 {id:'cozinha',n:'Cozinha, afastada pelo fogo',m:[-34.5,40.5],w:7.4,d:7.4,g:-12,h:4.4,cume:9.4}];
/* cerca do mosteiro, em coordenadas da vila; a portaria fica no vão entre a primeira e a última */
export const CERCA=[[62.6,124.6],[84,123],[112,122],[140,130],[158,150],[162,178],[151,206],[126,224],[100,227],[72,222],[48,209],[37,186],[38,160],[45,139],[54.4,129.5]];
export const HORTA=[[40.5,163],[58,160],[62.5,176],[60,206],[50,206],[40.5,186]],CEMITERIO=[[122,128],[138,133],[153,151],[142,156],[126,148]],POMAR=[[136,182],[156,182],[147,205],[134,211]];

/* o que fica no nível do claustro, no eixo da igreja: a faixa diante do celeiro e o chão da cozinha. Sem ela, as portas do celeiro abriam a quase três metros do chão. O arrimo segue esta linha */
export const ARRIMO=[[-32.9,5.5],[-32.9,33],[-40,33],[-40,47.6],[-29,47.6]];
/* ---- RELEVO ---- o do jogo, com os aterros propostos */
let G=null;export const poeRelevo=g=>G=g;
const w4=t=>{const s=1-t;return[s*s*s/6,(3*t*t*t-6*t*t+4)/6,(3*s*s*s-6*s*s+4)/6,t*t*t/6];};
export const cru=(x,z)=>{const u=clamp((x+ORIGEM[0]-G.x0)/G.st,1,G.nx-3.001),v=clamp((z+ORIGEM[2]-G.z0)/G.st,1,G.nz-3.001),i=u|0,j=v|0,p=w4(u-i),q=w4(v-j);let h=0;for(let b=0;b<4;b++){const k=(j+b-1)*G.nx+i-1;h+=q[b]*(p[0]*G.H[k]+p[1]*G.H[k+1]+p[2]*G.H[k+2]+p[3]*G.H[k+3]);}return h/G.k-ORIGEM[1];};
export const dLinha=(L,x,z)=>{let m=1e9,s=0,at=0;for(let i=1;i<L.length;i++){const[a,b]=L[i-1],u=L[i][0]-a,v=L[i][1]-b,l=u*u+v*v,t=clamp(((x-a)*u+(z-b)*v)/l,0,1),d=hyp(x-a-u*t,z-b-v*t);if(d<m){m=d;at=s+t*Math.sqrt(l);}s+=Math.sqrt(l);}return[m,at,s];};
export const dentro=(P,x,z)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const[a,b]=P[i],[e,f]=P[j];if((b>z)!==(f>z)&&x<(e-a)*(z-b)/(f-b)+a)c=!c;}return c;};
export const dPoli=(P,x,z)=>{const d=dLinha([...P,P[0]],x,z)[0];return dentro(P,x,z)?-d:d;};
/* o chão da vila: o largo e o chão de cada casa são quase planos; o morro é o do jogo, com o terraço do mosteiro */
const RL={};
const suave=(L,n,k)=>{/* perfil do caminho: média corrida, para não haver degrau */const p=[],S=dLinha(L,...L[0])[2];for(let i=0;i<=n;i++){let r=i/n*S,x=L[0][0],z=L[0][1];for(let q=1;q<L.length;q++){const l=hyp(L[q][0]-L[q-1][0],L[q][1]-L[q-1][1]);if(r<=l){x=mix(L[q-1][0],L[q][0],r/l);z=mix(L[q-1][1],L[q][1],r/l);break;}r-=l;x=L[q][0];z=L[q][1];}p.push(cru(x,z));}return{S,h:p.map((_,i)=>{let s=0,c=0;for(let j=Math.max(0,i-k);j<=Math.min(n,i+k);j++){s+=p[j];c++;}return s/c;}),n};};
export const prepara=()=>{RL.f=suave(FERRO,120,14);RL.l=suave(LADEIRA,40,5);const n=RL.l.h.length;for(let i=0;i<n;i++)RL.l.h[i]=mix(RL.l.h[i],M.y-1.2,ss(.55,1,i/(n-1)));};
const noPerfil=(R,s)=>{const u=clamp(s/R.S*R.n,0,R.n-.001),i=u|0;return mix(R.h[i],R.h[i+1],u-i);};
/* distância à estrada do lago e a altura do leito ali */
export const noLago=(x,z)=>{let m=99,h=0;if(z<62||z>240||x<20)return[m,h];for(let i=1;i<LAGO.length;i++){const a=LAGO[i-1],b=LAGO[i],u=b[0]-a[0],v=b[1]-a[1],t=clamp(((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1),0,1),d=hyp(x-a[0]-u*t,z-a[1]-v*t);if(d<m){m=d;h=mix(a[2],b[2],t);}}return[m,h];};
export const plat=[];/* preenchido por conferir(): chão de cada casa */
export const chao=(x,z)=>{let h=cru(x,z);
  const f=dLinha(FERRO,x,z);if(f[0]<26&&z<-22)h=mix(h,noPerfil(RL.f,f[1]),ss(26,5,f[0])*ss(-22,-40,z));
  for(const p of plat){const u=x-p.x,v=z-p.z;if(u*u+v*v>p.r2)continue;const a=Math.abs(u*p.c-v*p.s)-p.w,b=Math.abs(u*p.s+v*p.c)-p.d,d=Math.max(a,b);if(d<5)h=mix(h,p.y,ss(5,.6,d));}
  const g=noLago(x,z);if(g[0]<7)h=mix(h,g[1],ss(7,1.9,g[0]));/* o leito da estrada do lago */
  const l=dLinha(LADEIRA,x,z);if(l[0]<9)h=mix(h,noPerfil(RL.l,l[1]),ss(9,2.6,l[0])*ss(0,14,l[1]));
  const dc=dPoli(CERCA,x,z);if(dc<0){/* terraço: corta o cume e completa a borda; a horta desce em três degraus */const[a,b]=aoM(x,z);let y=M.y-.15;const w=-38-a;if(dPoli(HORTA,x,z)<1.5&&b>-4)y-=clamp(Math.floor((b+3)/13)+1,1,3)*.9*ss(.1,2.5,b<33?-32.9-a:Math.max(-40-a,b-47.6,a>-40?33-b:-9));h=mix(h,y,ss(0,-1.2,dc));}
  return h;};
export const cantos=(c,w,d,g)=>{const s=Math.sin(g*PI/180),k=Math.cos(g*PI/180);return[[-w/2,-d/2],[w/2,-d/2],[w/2,d/2],[-w/2,d/2]].map(([a,b])=>[c[0]+a*k+b*s,c[1]-a*s+b*k]);};
export const assenta=()=>{prepara();plat.length=0;for(const c of[...CASAS,MERCADO]){const q=cantos(c.c,c.w,c.d,c.g).map(p=>cru(...p)),f=c.g*PI/180,fr=cru(c.c[0]+Math.sin(f)*c.d/2,c.c[1]+Math.cos(f)*c.d/2);c.y=+((fr*2+Math.max(...q)+Math.min(...q))/4+.12).toFixed(2);c.dh=Math.max(...q)-Math.min(...q);plat.push({x:c.c[0],z:c.c[1],w:c.w/2,d:c.d/2,c:Math.cos(f),s:Math.sin(f),y:c.y-.1,r2:(hyp(c.w,c.d)/2+6)**2});}};
/* casas que se tocam ou que invadem rua */
const sep=(A,B)=>{let m=-1e9;for(const[P,Q]of[[A,B],[B,A]])for(let i=0;i<4;i++){const a=P[i],b=P[(i+1)%4],n=[b[1]-a[1],a[0]-b[0]],l=hyp(...n);m=Math.max(m,Math.min(...Q.map(q=>((q[0]-a[0])*n[0]+(q[1]-a[1])*n[1])/l)));}return m;};
export const conferir=()=>{const L=[...CASAS,MERCADO].map(c=>[c,cantos(c.c,c.w,c.d,c.g)]),r=[];for(let i=0;i<L.length;i++){const[c,q]=L[i];for(let j=i+1;j<L.length;j++){const s=sep(q,L[j][1]);if(s<1)r.push(c.id+' × '+L[j][0].id+' '+s.toFixed(1));}
   for(const[n,T,m]of[['estrada',ESTRADA,3],['ferro',FERRO,2.6],['ladeira',LADEIRA,2]]){let d=1e9;for(let k=0;k<4;k++)for(let t=0;t<1;t+=.1){const a=q[k],b=q[(k+1)%4];d=Math.min(d,dLinha(T,mix(a[0],b[0],t),mix(a[1],b[1],t))[0]);}if(d<m&&!(c.id==='mercado'))r.push(c.id+' na '+n+' '+d.toFixed(1));}
   if(c.dh>2.4)r.push(c.id+' desnível '+c.dh.toFixed(1));}
  const ramp=(T,f)=>{let m=0,L_=0,ac=0,y0=f(...T[0]);for(let i=1;i<T.length;i++){const l=hyp(T[i][0]-T[i-1][0],T[i][1]-T[i-1][1]),n=Math.ceil(l/4);for(let k=1;k<=n;k++){const y=f(mix(T[i-1][0],T[i][0],k/n),mix(T[i-1][1],T[i][1],k/n));m=Math.max(m,Math.abs(y-y0)/(l/n));y0=y;}L_+=l;}return[+L_.toFixed(0),+m.toFixed(2)];};
  return{conflitos:r,ferro:ramp(FERRO,chao),ladeira:ramp(LADEIRA,chao),estrada:ramp(ESTRADA,chao)};};
