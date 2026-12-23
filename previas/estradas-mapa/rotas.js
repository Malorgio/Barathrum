/* ESTRADAS E RELEVO, FASE 1: as contas. Lê o mapa aprovado da ilha (../ilha-mapa/geo.js, plano B) e as estradas do jogo
   (../ilha-fase2/estradas.json). Soma à planície um relevo baixo e com causa, e acha cada estrada pelo terreno.
   x leste, z sul, metros; a praça de Aldermere é [0,0]. */
window.ROTAS=(M,JOGO)=>{
  const{hyp,ss,mix,cl,fbm,noise,G,GX,GZ,NX,NZ,S,C}=M;
  const seg=(P,x,z)=>{let m=1e9;for(let i=1;i<P.length;i++){const[a,b]=P[i-1],ux=P[i][0]-a,uz=P[i][1]-b,t=cl(((x-a)*ux+(z-b)*uz)/(ux*ux+uz*uz||1),0,1),d=hyp(x-a-ux*t,z-b-uz*t);if(d<m)m=d;}return m;};
  /* ---- o relevo novo: [tipo, nome, pontos, meia largura, altura, causa] ---- */
  const F=[
    ['bacia','Bacia da Cinza Funda',[[3420,-1560],[3720,-1480]],430,-15,'lago morto que a cinza encheu; volta a ser lagoa rasa depois de chuva'],
    ['lomba','Lomba do Vento',[[4950,-520],[4300,-760],[3600,-820],[2850,-620]],210,17,'cinza que o vento da Caldeira empilha, sempre no mesmo rumo'],
    ['lomba','Lomba Velha',[[4750,-1830],[4150,-1900],[3600,-2060],[3050,-2300]],180,13,'cinza de outra erupção, já com capim'],
    ['aflora','O Dente',[[4230,-1330]],120,30,'basalto duro; a planície baixou em volta e ele ficou'],
    ['seco','Vale do Rio Morto',[[2650,-1740],[3050,-1690],[3420,-1560],[3720,-1480],[4080,-1130],[4420,-1010]],120,-8,'leito do rio que a cinza secou; ainda corre um dia por ano'],
    ['bacia','Bacia dos Juncos',[[-4850,330],[-4350,420]],420,-9,'o brejo já chegou até aqui e recuou'],
    ['lomba','Lomba dos Enterrados',[[-6150,60],[-5400,130],[-4700,-80],[-3950,-60],[-3300,120]],190,13,'cascalho que o gelo largou; por isso é seco e serve de cemitério'],
    ['terraco','Terraços do Degelo',[[-2640,-900],[-2560,-300],[-2650,200],[-2700,700]],330,-8,'o rio já foi três vezes mais largo'],
    ['bacia','Bacia das Pedras em Pé',[[2650,1560],[3150,1760]],480,-13,'antigo braço do canal, hoje pasto na chuva e sal na seca'],
    ['lomba','Lomba dos Menires',[[2150,2250],[2750,2380],[3350,2250],[3900,2050]],200,15,'duna velha que virou pedra; ergueram os menires no alto para serem vistos'],
    ['aflora','A Mesa',[[3560,1180]],150,26,'arenito que resistiu ao vento'],
    ['seco','Vale da Sede',[[1950,2700],[2550,2720],[3200,2880],[3800,3180]],120,-8,'enxurrada de deserto, seca o ano todo menos um dia'],
    ['bacia','Baixa da Lama',[[-1450,240],[-1100,330]],330,-7,'água da Mata do Meio que não acha saída'],
    ['lomba','Dorso do Trigo',[[-1150,-420],[-700,-330],[-560,-700]],170,9,'terra boa largada pelo rio; quem ara, ara aqui'],
    ['terraco','Terraços do Maciço',[[1500,-900],[1650,-300],[1560,500],[1500,1100]],300,-7,'o rio desce em degrau, e a estrada desce por eles'],
  ];
  /* a planície ganha relevo; cidade, orla, lago e serra ficam como foram aprovados */
  const amacia=A=>{const o=new Float32Array(A.length);for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const k=j*NX+i;if(S[k]<0){o[k]=A[k];continue;}let s=0,w=0;for(let b=-1;b<2;b++)for(let c=-1;c<2;c++){const u=i+c,v=j+b;if(u<0||v<0||u>=NX||v>=NZ||S[v*NX+u]<0)continue;const p=(b?1:2)*(c?1:2);s+=A[v*NX+u]*p;w+=p;}o[k]=s/w;}return o;};
  const H0=amacia(amacia(M.H)),V=Object.values(C);
  const livre=(x,z,s)=>{let f=ss(90,330,s)*ss(-140,-420,M.noLago(x,z));for(const c of V)f*=ss(560,900,hyp(c[0]-x,c[1]-z));return f;};
  const D=new Float32Array(NX*NZ);for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const k=j*NX+i,s=S[k];if(s<60)continue;const x=GX+i*G,z=GZ+j*G,f=livre(x,z,s);if(f<=0)continue;const pl=ss(120,40,H0[k]);let d=0;for(const[t,,P,r,h]of F){const e=P.length>1?seg(P,x,z):hyp(P[0][0]-x,P[0][1]-z);if(e>r*1.7)continue;const e2=e*(1+.35*(fbm(x*.004+r,z*.004,3)-.5));const w_=t==='terraco'?h*(.5*ss(r*1.15,r*.95,e2)+.5*ss(r*.62,r*.45,e2)):t==='aflora'?h*ss(r,r*.45,e2):h*ss(r*1.5,r*.12,e2);/* duas baixas no mesmo lugar não somam */d=w_*d>0?Math.sign(d)*Math.max(Math.abs(d),Math.abs(w_)):d+w_;}
    /* ondulação longa, para nenhum campo ser mesa */d+=pl*((fbm(x*.0021+40,z*.0021+7,2)-.5)*15);D[k]=d*f;}
  const H=new Float32Array(NX*NZ);for(let k=0;k<H.length;k++)H[k]=S[k]>0?Math.max(1.2,H0[k]+D[k]):H0[k];
  const alt=(x,z)=>M.ler(H,x,z),alt0=(x,z)=>M.ler(H0,x,z);
  /* ---- estrada: anda por onde uma carroça andaria ---- */
  const VZ=[];for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++){const m=Math.max(Math.abs(a),Math.abs(b));if(!m)continue;let g=(p,q)=>q?g(q,p%q):p;if(g(Math.abs(a),Math.abs(b))===1)VZ.push([a,b,hyp(a,b)*G]);}
  const agua=new Float32Array(NX*NZ).fill(1e9),AG=M.RIOS.map(q=>q[1]).concat([M.CANAL]);for(const P of AG)for(const[x,z]of P){const i=Math.round((x-GX)/G),j=Math.round((z-GZ)/G);for(let a=-9;a<=9;a++)for(let b=-9;b<=9;b++){const u=i+a,v=j+b;if(u<0||v<0||u>=NX||v>=NZ)continue;agua[v*NX+u]=Math.min(agua[v*NX+u],hyp(a,b)*G);}}
  const feito=new Uint8Array(NX*NZ),marca=(P,n)=>{for(let q=1;q<P.length;q++){const l=hyp(P[q][0]-P[q-1][0],P[q][1]-P[q-1][1]);for(let t=0;t<=l;t+=15){const i=Math.round((mix(P[q-1][0],P[q][0],t/l)-GX)/G),j=Math.round((mix(P[q-1][1],P[q][1],t/l)-GZ)/G);feito[j*NX+i]=Math.max(feito[j*NX+i],n);}}};
  for(const k in JOGO)marca(JOGO[k].M,1);
  const acha=(a,b,rmax)=>{const no=(p)=>Math.round((p[1]-GZ)/G)*NX+Math.round((p[0]-GX)/G),A=no(a),B=no(b),bx=B%NX,bz=B/NX|0,g=new Float32Array(NX*NZ).fill(1e12),de=new Int32Array(NX*NZ).fill(-1),fe=new Uint8Array(NX*NZ),hp=[],hv=[];
    const poe=(k,v)=>{let i=hp.length;hp.push(k);hv.push(v);while(i){const p=(i-1)>>1;if(hv[p]<=v)break;hp[i]=hp[p];hv[i]=hv[p];i=p;}hp[i]=k;hv[i]=v;},tira=()=>{const r=hp[0],k=hp.pop(),v=hv.pop(),n=hp.length;if(n){let i=0;for(;;){let c=i*2+1;if(c>=n)break;if(c+1<n&&hv[c+1]<hv[c])c++;if(hv[c]>=v)break;hp[i]=hp[c];hv[i]=hv[c];i=c;}hp[i]=k;hv[i]=v;}return r;};
    g[A]=0;poe(A,0);while(hp.length){const k=tira();if(k===B)break;if(fe[k])continue;fe[k]=1;const i=k%NX,j=k/NX|0;for(const[dx,dz,l]of VZ){const u=i+dx,v=j+dz;if(u<1||v<1||u>=NX-1||v>=NZ-1)continue;const q=v*NX+u;if(fe[q]||S[q]<70||M.noLago(GX+u*G,GZ+v*G)>-25)continue;
        const r=Math.abs(H[q]-H[k])/l,lat=Math.abs((H[q+1]-H[q-1])*dz-(H[q+NX]-H[q-NX])*dx)/(2*G*hyp(dx,dz));let c=l*(1+(r/.055)**2+lat*lat*7);if(r>rmax)c+=l*(2+(r-rmax)*140);
        if(agua[q]<20)c+=190;else if(agua[q]<75)c+=l*.8;c*=1+M.peso('brejo',GX+u*G,GZ+v*G)*.55;c*=.86+.28*noise(u*.13,v*.13);if(feito[q])c*=feito[q]>1?.62:.80;
        const n=g[k]+c;if(n<g[q]){g[q]=n;de[q]=k;poe(q,n+hyp(u-bx,v-bz)*G*.5);}}}
    if(de[B]<0)return null;const P=[];for(let k=B;k!==-1;k=de[k])P.push([GX+k%NX*G,GZ+(k/NX|0)*G]);P.reverse();P[0]=a;P[P.length-1]=b;
    /* curva de verdade: tira o serrilhado da grade */let Q=P;for(let n=0;n<3;n++){const o=[Q[0]];for(let i=1;i<Q.length;i++){const p=Q[i-1],q=Q[i];o.push([mix(p[0],q[0],.25),mix(p[1],q[1],.25)],[mix(p[0],q[0],.75),mix(p[1],q[1],.75)]);}o.push(Q[Q.length-1]);Q=o;}
    const o=[Q[0]];let s=0;for(let i=1;i<Q.length;i++){s+=hyp(Q[i][0]-Q[i-1][0],Q[i][1]-Q[i-1][1]);if(s>=24||i===Q.length-1){o.push(Q[i]);s=0;}}return o;};
  /* [nome, porta, porta, rampa, [[até, idade]…]]; idade P pavimentada, D decadente, I improvisada, sempre do primeiro nome para o segundo */
  const porta=(n,m)=>{for(const q of M.E.concat(M.T))for(const e of[0,q.p.length-1])if(hyp(q.p[e][0]-C[n][0],q.p[e][1]-C[n][1])<230&&q.n.includes(m))return q.p[e];return C[n];};
  const L=[['Aldermere','Aurelia',.12,[[.08,'P'],[.45,'D'],[1,'P']],[[1169,-1071],[1890,-1070],[2740,-1036]]],['Aldermere','Ukhumar',.11,[[.06,'P'],[.74,'D'],[1,'P']],[[1211,905],[2576,1542]]],['Aldermere','Ferrugal',.13,[[.06,'P'],[.70,'D'],[1,'P']],[[-1230,-981],[-2142,-1205],[-2894,-1033]]],['Aldermere','Derradeira',.13,[[.05,'D'],[.80,'I'],[1,'D']]],['Aldermere','Salmoura',.12,[[.24,'D'],[1,'I']]],['Aurelia','Ukhumar',.10,[[.40,'P'],[.80,'D'],[1,'P']]],['Aurelia','Hrafnvik',.12,[[.18,'P'],[.48,'D'],[1,'I']]],['Salmoura','Ukhumar',.14,[[.80,'I'],[1,'D']],[[1320,2900]]],['Derradeira','Ferrugal',.13,[[.12,'D'],[.82,'I'],[1,'D']]],['Derradeira','Salmoura',.13,[[.16,'D'],[1,'I']]]];
  const R=[];for(const[a,b,r,id,via=[]]of L){const m=[a,b].includes('Aldermere')?(a==='Aldermere'?b:a):null,pa=porta(a,b),pb=porta(b,a),pt=[pa,...via,pb],le=pt.slice(1).map((q,i)=>acha(pt[i],q,r)),P=le.some(q=>!q)?null:le.reduce((u,v)=>u.concat(v.slice(1)));if(!P){R.push({n:a+' a '+b,erro:1});continue;}marca(P,2);R.push({n:a+' a '+b,p:P,id,r});}
  const medida=P=>{const s=[0];for(let i=1;i<P.length;i++)s.push(s[i-1]+hyp(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));return s;};
  /* rampa medida em janela de 60 m, que é o que o leito de terra consegue vencer com corte pequeno */
  for(const q of R)if(q.p){const s=q.s=medida(q.p),h=q.h=q.p.map(a=>alt(...a));q.km=s.at(-1);const n=s.length,lo=h.slice(),hi=h.slice();for(let i=1;i<n;i++){lo[i]=Math.min(lo[i],lo[i-1]+q.r*(s[i]-s[i-1]));hi[i]=Math.max(hi[i],hi[i-1]-q.r*(s[i]-s[i-1]));}for(let i=n-2;i>=0;i--){lo[i]=Math.min(lo[i],lo[i+1]+q.r*(s[i+1]-s[i]));hi[i]=Math.max(hi[i],hi[i+1]-q.r*(s[i+1]-s[i]));}
    /* leito: a rampa nunca passa do limite; o que sobra é corte no alto e aterro no baixo */q.leito=lo.map((v,i)=>(v+hi[i])/2);q.corte=0;q.obra=0;for(let i=0;i<n;i++){const c=h[i]-q.leito[i];if(Math.abs(c)>Math.abs(q.corte)){q.corte=c;q.pior=q.p[i];}if(i&&Math.abs(c)>1.5)q.obra+=s[i]-s[i-1];}
    q.nat=0;for(let i=1;i<n;i++)q.nat=Math.max(q.nat,Math.abs(h[i]-h[i-1])/(s[i]-s[i-1]||1));q.sobe=0;for(let i=1;i<n;i++)q.sobe+=Math.max(0,q.leito[i]-q.leito[i-1]);
    q.idade=t=>q.id.find(e=>t<=e[0]+1e-6)[1];q.agua=[];for(let i=1;i<q.p.length;i++){const d=Math.min(...AG.map(P=>seg(P,...q.p[i])));if(d<18&&(!q.agua.length||s[i]-q.agua.at(-1)[0]>260))q.agua.push([s[i],q.p[i]]);}}
  /* ---- marco longe: de cada ponto da estrada, qual se vê por cima do relevo (sem contar árvore) ---- */
  const MARCO=[['Catedral de Aldermere',0,-30,42],['Catedral de Aurelia',4500,-2700,48],['Zigurate de Ukhumar',4600,2650,50],['Torre de Salmoura',-208,2084,13],['Chaminés de Ferrugal',-4250,-2700,38],['Farol de Derradeira',-6950,420,40],['O Dente',4230,-1330,18],['A Mesa',3560,1180,10],['Árvore do cruzamento',-62,330,16],['Paliçada de Hrafnvik',1560,-3130,22]];
  const ve=(x,z,m,R=3200)=>{const d=hyp(m[1]-x,m[2]-z);if(d>R||d<40)return d<40;const a=alt(x,z)+1.9,b=alt(m[1],m[2])+m[3]*.9;for(let t=45/d;t<1-45/d;t+=45/d)if(alt(mix(x,m[1],t),mix(z,m[2],t))>mix(a,b,t))return false;return true;};
  const AM=[];for(const q of R)if(q.p){let u=-1e9;q.s.forEach((s,i)=>{if(s-u>=110){u=s;AM.push({q,p:q.p[i],s});}});}
  const TORRE=ROTAS.TORRE||[];for(const o of TORRE)MARCO.push(o);for(const a of AM)a.m=MARCO.filter(m=>ve(a.p[0],a.p[1],m)).map(m=>m[0]);
  return{MARCO,AM,ve,F,H,H0,D,alt,alt0,R,AG,seg,medida,porta,acha,marca};
};
/* marcos novos: postos onde a conta mostrou estrada sem nada à vista. Nomes propostos. */
ROTAS.TORRE=[['Torre da Sentinela',-2521,-1290,14],['Carvalho dos Enforcados',-3409,295,14],['Torre do Passo Sul',960,302,14],['Capela do Passo',329,-830,14],['Vela da Baía',1754,3244,14],['Forno Velho',-3324,-2465,14],['Menir Grande',2462,1290,14],['Torre dos Lenhadores',-4635,-1230,14],['Torre do Frio',2371,-2327,14],['Arco Partido',2669,-1324,14]];
