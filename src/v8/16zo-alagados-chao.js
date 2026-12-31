/* ---------- V8.16zo — OS ALAGADOS: O CHÃO ----------
   O Charco das Vigias, na baixada ao sul da estrada do brejo, e a Mata Afogada, na foz do Rio do Degelo.
   Aqui moram só as contas: onde é água e quanto ela tem, onde é turfa firme, por onde se passa e o que cada pé sente.
   O que se vê está em 89xb (a pele), 89yf (água e plantas) e 89yg (os lugares). ?charco=antigo abre com o brejo de antes.
   Ficha: docs/CHARCO-E-MATA-AFOGADA.md */
alagados:{
  if(new URLSearchParams(location.search).get('charco')==='antigo')break alagados;
  const {mix,ss,clamp,noise,fbm}=V8,hyp=Math.hypot,I=V8.ilha;
  /* corpo: [x, z, raio x, raio z] de cada bacia; fica: o que não se toca, [x, z, raio]
     canal e fundos: água que passa do peito; seco: caminho de turfa; tufo: caminho de touceira em touceira; raso: o atalho molhado; tabua: prancha sobre a água
     ilha: [x, z, raio, altura] */
  const LUG=[/*CHARCO*/{id:'charco',nome:'Charco das Vigias',L:35.2,
    /* erva de margem: a boa e a que mata crescem juntas */ervas:[['salsaAgua',[[-3746,1192],[-3832,1346],[-3420,1372],[-4102,1350]]],['salsaAfogado',[[-3752,1197],[-3838,1351],[-3560,1382]]],['orelhaViuva',[[-3780,1342]]]],
    bichos:[['al_cervo','cervo',-3850,1128,3],['al_javali','javali',-3940,1398,2],['al_coelho','coelho',-3380,1330,2],['al_lobo','lobo',-3600,1470,2]],
    corpo:[[-4070,1345,125,56],[-3950,1318,75,58],[-3775,1300,185,125],[-3780,1420,85,70],[-3800,1165,105,72],[-3640,1366,62,48],[-3500,1402,150,46]],
    fica:[[-3490,1265,92],[-3980,930,60]],
    canal:[[6,1.15,[[-4180,1338],[-4110,1352],[-4040,1336],[-3975,1300],[-3920,1268],[-3860,1252],[-3800,1262],[-3740,1246],[-3680,1262],[-3640,1306],[-3600,1352],[-3550,1392],[-3480,1412],[-3385,1408]]],[4.5,1.05,[[-3812,1100],[-3790,1140],[-3822,1190],[-3838,1252]]],[5,1.10,[[-3772,1488],[-3790,1440],[-3752,1400],[-3702,1372],[-3640,1306]]]],
    pocos:[[-3700,1196,17,1.25],[-3880,1345,20,1.3],[-3668,1395,18,1.25],[-4082,1318,13,1.2],[-3560,1360,12,1.2]],
    ilha:[[-3764,1312,25,.95],[-3808,1212,15,.6],[-3905,1212,19,.75],[-3978,1352,16,.6],[-4150,1368,17,.8],[-3655,1238,15,.6],[-3612,1398,14,.6],[-3508,1384,13,.55],[-3822,1398,17,.65],[-3700,1334,11,.5],[-3868,1290,11,.5],[-3740,1168,12,.5]],
    seco:[["Caminho das Vigias",[[-3722,1022],[-3706,1060],[-3716,1092],[-3738,1130],[-3742,1165],[-3770,1190],[-3806,1210],[-3802,1236],[-3786,1262],[-3776,1284],[-3764,1312],[-3778,1344],[-3806,1374],[-3822,1398],[-3830,1436],[-3818,1474],[-3806,1510]]],
      ["Aterro do nascente",[[-3764,1312],[-3730,1322],[-3700,1334],[-3664,1350],[-3634,1380],[-3612,1398],[-3560,1404],[-3508,1384],[-3448,1392],[-3392,1386],[-3338,1360],[-3310,1310],[-3304,1252]]]],
    tufo:[["Tufos do poente",[[-3806,1210],[-3850,1218],[-3905,1212],[-3932,1244],[-3950,1290],[-3978,1352],[-4030,1366],[-4090,1376],[-4150,1368]]]],
    raso:[[3.2,.24,[[-3905,1212],[-3945,1172],[-3990,1118]]],[3,.26,[[-3742,1165],[-3700,1230],[-3655,1238],[-3690,1290],[-3700,1334]]],[3,.24,[[-3764,1312],[-3822,1306],[-3868,1290],[-3905,1318],[-3978,1352]]],[3,.28,[[-3822,1398],[-3740,1430],[-3660,1424],[-3612,1398]]]]},
    /* a mata: fundo fechado e escuro, menos terra firme e mais longe uma da outra; o rio entra pelo nascente e morre aqui dentro */
    {id:'mata',nome:'Mata Afogada',L:28.1,mata:true,
    ervas:[['orelhaViuva',[[-2652,1066],[-2464,884]]],['orelhaFria',[[-2688,918],[-2592,1158]]],['salsaAgua',[[-2648,1136],[-2728,1012]]],['salsaAfogado',[[-2642,1131],[-2734,1018],[-2508,1004]]]],
    bichos:[['al_urso','urso',-2440,1090,1],['al_javali2','javali',-2700,1262,2],['al_lobo2','lobo',-2840,930,2],['al_cervo2','cervo',-2560,770,3]],
    corpo:[[-2645,1030,130,175],[-2490,940,120,105],[-2720,1140,75,80],[-2600,880,95,70]],fica:[],
    canal:[[7,1.45,[[-2372,868],[-2410,896],[-2455,926],[-2500,960],[-2550,985],[-2595,1030],[-2625,1088],[-2670,1130],[-2715,1165]]],[5,1.35,[[-2680,862],[-2665,925],[-2692,985],[-2676,1036],[-2606,1040]]]],
    pocos:[[-2582,884,21,1.45],[-2712,1072,22,1.4],[-2592,1112,16,1.3],[-2470,985,17,1.3]],
    ilha:[[-2650,1064,17,.75],[-2640,1142,15,.65],[-2556,922,17,.8],[-2656,1006,11,.5],[-2730,1015,12,.55],[-2470,880,15,.75],[-2503,1010,13,.65],[-2590,1160,12,.6],[-2692,915,13,.65],[-2573.2,897.3,2.5,.16]],
    seco:[["Caminho dos Fachos",[[-2745,1372],[-2722,1290],[-2700,1226],[-2672,1180],[-2640,1142],[-2652,1100],[-2650,1064],[-2658,1006],[-2622,968],[-2586,940],[-2556,925],[-2510,900],[-2470,880],[-2425,840],[-2392,800]]]],
    tufo:[["Raízes do poente",[[-2650,1064],[-2690,1044],[-2730,1015],[-2772,1002],[-2806,990]]]],
    raso:[[3.4,.34,[[-2640,1142],[-2596,1090],[-2560,1048],[-2503,1010],[-2486,945],[-2470,880]]],[3,.34,[[-2640,1142],[-2590,1160]]],[3,.36,[[-2658,1006],[-2690,960],[-2692,915]]]]}/*FIM*/];
  /* o rio acaba na mata: dali em diante a terra volta a ser a de antes, e o nível da mata é o nível da foz */
  {const P=LUG.find(P=>P.mata),R=P&&I.RI&&I.RI[0];if(R&&R.nome==='Rio do Degelo'){let n=-1,m=1e9;R.P.forEach((p,i)=>{const d=hyp(p[0]+2378,p[1]-862);if(d<m){m=d;n=i;}});if(m<60){P.L=+(R.A[n]-.02).toFixed(2);const c=P.canal[0][2][0];c[0]=R.P[n][0];c[1]=R.P[n][1];R.n=n;R.P=R.P.slice(0,n+1);R.E=V8.relevo.caminho(R.P);R.X=R.X.filter(u=>u.i<n-2);for(let i=Math.max(0,n-14);i<=n;i++)R.W[i]=mix(R.W[i],8.5,(i-n+14)/14);}}}
  const Q=16,smin=(a,b,k)=>{const h=Math.max(0,k-Math.abs(a-b))/k;return Math.min(a,b)-h*h*k*.25;};
  const calado={v:false},T_=[];
  const bairro=(L,alc)=>{const M=new Map();for(const[p,w,t]of L)for(let i=0;i<p.length-1;i++){const a=p[i],b=p[i+1];for(let v=Math.floor((Math.min(a[1],b[1])-alc)/Q);v<=Math.floor((Math.max(a[1],b[1])+alc)/Q);v++)for(let u=Math.floor((Math.min(a[0],b[0])-alc)/Q);u<=Math.floor((Math.max(a[0],b[0])+alc)/Q);u++){const k=u*4096+v;M.has(k)?M.get(k).push(a,b,w,t):M.set(k,[a,b,w,t]);}}return M;};
  const suave=p=>{/* Catmull-Rom a cada 3 m, com o vaivém do pé */const C=[],n=p.length,at=i=>p[clamp(i,0,n-1)];let s=0;for(let i=0;i<n-1;i++){const a=at(i-1),b=at(i),c=at(i+1),d=at(i+2),q=Math.max(1,Math.round(hyp(c[0]-b[0],c[1]-b[1])/3));for(let j=0;j<q;j++){const u=j/q,f=k=>.5*(2*b[k]+(c[k]-a[k])*u+(2*a[k]-5*b[k]+4*c[k]-d[k])*u*u+(3*b[k]-a[k]-3*c[k]+d[k])*u*u*u),x=f(0),z=f(1);C.push([x+(noise(x*.09+3,z*.09)-.5)*4,z+(noise(x*.09+40,z*.09+9)-.5)*4]);}}C.push(at(n-1).slice());for(let i=1;i<C.length;i++)s=C[i][2]=s+hyp(C[i][0]-C[i-1][0],C[i][1]-C[i-1][1]);C[0][2]=0;return C;};
  const seg=(M,x,z,f)=>{const L=M.get(Math.floor(x/Q)*4096+Math.floor(z/Q));if(L)for(let i=0;i<L.length;i+=4){const a=L[i],b=L[i+1],ux=b[0]-a[0],uz=b[1]-a[1],t=clamp(((x-a[0])*ux+(z-a[1])*uz)/(ux*ux+uz*uz||1),0,1);f(hyp(a[0]+ux*t-x,a[1]+uz*t-z),L[i+2],L[i+3],a[2]+(b[2]-a[2])*t);}};
  for(const P of LUG){
    let x0=1e9,z0=1e9,x1=-1e9,z1=-1e9;for(const[a,b,r,s]of P.corpo){x0=Math.min(x0,a-r);x1=Math.max(x1,a+r);z0=Math.min(z0,b-s);z1=Math.max(z1,b+s);}const B=170;P.box=[x0-B,z0-B,x1+B,z1+B];
    P.canal=P.canal.map(([w,f,p])=>[suave(p),w,f]);P.seco=P.seco.map(([n,p])=>({nome:n,C:suave(p),k:0}));P.tufo=P.tufo.map(([n,p])=>({nome:n,C:suave(p),k:1}));P.raso=P.raso.map(([w,f,p])=>[suave(p),w,f]);P.tr=[...P.seco,...P.tufo];
    P.mC=bairro(P.canal,16);P.mS=bairro(P.tr.map(t=>[t.C,t.k,t]),14);P.mR=bairro(P.raso,10);
    /* metros até a beira da água: negativo dentro */
    P.beira=(x,z)=>{let d=400;for(const[a,b,r,s]of P.corpo){const u=(x-a)/r,v=(z-b)/s,q=hyp(u,v),g=hyp(u/r,v/s);d=smin(d,q<.01?-Math.min(r,s):q*(q-1)/g,34);}if(d>150)return d;for(const[a,b,r]of P.fica)d=Math.max(d,r-hyp(x-a,z-b));return d+(noise(x*.021+7,z*.021)-.5)*30+(noise(x*.07+2,z*.07+5)-.5)*9;};
    P.de=(x,z)=>x>P.box[0]&&z>P.box[1]&&x<P.box[2]&&z<P.box[3];}
  const lug=(x,z)=>{for(const P of LUG)if(P.de(x,z))return P;return null;};
  /* ---- o relevo de dentro, em metros acima da água (negativo = fundura). o = [altura, distância ao caminho, tipo do caminho, passo] ---- */
  const o_=[0,99,-1,0];
  const dentro=(P,x,z,d)=>{
    const a=fbm(x*.019+P.L,z*.019+3,3),b=noise(x*.085+9,z*.085+1),c=noise(x*.33,z*.33+6);
    /* manto de turfa: ilhas baixas de borda rasgada; entre elas, água rasa que afunda para o meio */
    const M=P.mata,fundo=M?-.24-.50*ss(0,-40,d)*ss(.66,.36,a)-.12*b:-.12-.42*ss(0,-46,d)*ss(.62,.36,a)-.10*b,manto=ss(.485,.575,a+(b-.5)*.10+.10*ss(-26,0,d)-(M?.082:0));
    let h=mix(fundo,.16+.26*b,manto)+(c-.5)*.10;
    for(const[X,Z,r,f]of P.pocos||[]){const e=hyp(x-X,z-Z);if(e<r*1.4)h=mix(-f,h,ss(r*.45,r*1.2,e+(b-.5)*r*.5));}
    let vao=9;seg(P.mC,x,z,(e,w,f)=>{/* o canal alarga e aperta */const W=w*(.72+.85*noise(x*.024+w,z*.024+8)),q=e+(b-.5)*2.4;vao=Math.min(vao,e/w);if(q<W*1.25)h=Math.min(h,mix(-f,h,ss(W*.30,W*1.2,q)));});
    /* o atalho vem antes da ilha: a ilha é onde ele descansa */
    seg(P.mR,x,z,(e,w,f)=>{if(e<w*2)h=mix(clamp(h,-f-.06*b,-f*.6),h,ss(w*.7,w*2,e));});
    for(const[X,Z,r,t]of P.ilha){const e=hyp(x-X,z-Z);if(e<r*1.5){const q=e/r+(b-.5)*.36;h=Math.max(h,mix(h,t*(.78+.22*b),ss(1.12,.58,q)));}}
    o_[1]=99;o_[2]=-1;seg(P.mS,x,z,(e,k,t,s)=>{if(e<o_[1]){o_[1]=e;o_[2]=k;o_[3]=s;}});
    const e=o_[1];if(o_[2]===0&&e<7){/* turfa pisada: uma lombada de dois passos, que se rompe onde o canal passa por baixo da prancha */const y=.30+.08*b;h=mix(Math.max(y,Math.min(h,y+.25)),h,Math.max(ss(1.25,4.6,e+(b-.5)*1.2),ss(1.0,.72,vao)));}
    else if(o_[2]===1&&e<4){/* touceira sim, água não: um passo largo entre uma e outra */const q=Math.abs((o_[3]/2.35)%1-.5)*2;h=Math.max(h,mix(-.24,.26,ss(.62,.22,hyp(q,e/1.25))));if(e<2.2)h=Math.max(h,-.30);}
    return o_[0]=h;};
  const natural=groundH;
  const chao=(P,x,z,d)=>{if(d<=0){const h=P.L+dentro(P,x,z,d);if(d<-5)return h;return mix(P.L+.10,h,ss(0,-5,d));}
    /* fora: a terra desce mansa até a água, e a encosta natural volta aos poucos. A estrada não se mexe */
    const g=natural(x,z),r=I.trilha(x,z)[0],up=P.L+.10+Math.min(d,14)*.035+Math.max(0,d-8)*.17,dn=P.L+.10+Math.min(d,30)*.022;let h=clamp(g,dn,up);/* onde a margem foi nivelada pela conta (h longe de g), a terra ganha onda baixa, só para cima, e nunca na beira d'água (31/12: nenhum chão perfeitamente plano) */h+=ss(0,.25,Math.abs(h-g))*ss(1.5,9,d)*(.16*noise(x*.07+1,z*.07+4)+.06*noise(x*.23+7,z*.23+2));h=mix(h,g,ss(70,150,d));h=mix(g,h,ss(9,34,r));return h;};
  /* {P, d, h}: lugar, metros até a beira e altura acima da água */
  const ver=(x,z)=>{const P=lug(x,z);if(!P)return null;const d=P.beira(x,z);return d>150?null:[P,d];};
  const A=V8.alagado={LUG,natural,antes:natural,cala:v=>{calado.v=v;},lug,
    /* 0 fora, 1 dentro (até a beira), com meia luz de 12 m */
    peso:(x,z)=>{if(calado.v)return 0;const q=ver(x,z);return q?ss(12,-1,q[1]):0;},
    beira:(x,z)=>{const q=ver(x,z);return q?q[1]:400;},
    nivel:(x,z)=>{const P=lug(x,z);return P?P.L:null;},
    /* quanto de água há aqui; 0 no seco */
    fundura:(x,z)=>{if(calado.v)return 0;const q=ver(x,z);return!q||q[1]>0?0:Math.max(0,q[0].L-chao(q[0],x,z,q[1]));},
    alto:(x,z)=>{const q=ver(x,z);return q?chao(q[0],x,z,q[1])-q[0].L:9;},
    /* [distância ao caminho, tipo 0 turfa 1 touceira, passo] */
    trilha:(x,z)=>{const P=lug(x,z);let e=99,k=-1,s=0;if(P)seg(P.mS,x,z,(q,t,T,u)=>{if(q<e){e=q;k=t;s=u;}});T_[0]=e;T_[1]=k;T_[2]=s;return T_;},
    /* pranchas: preenchido abaixo */pranchas:[],
    /* [quanto do ar é o daqui, é a mata?] */ar:(x,z)=>{const q=calado.v?null:ver(x,z);return q?[ss(25,-25,q[1]),!!q[0].mata]:[0,false];},
    quadro:(X,Z,T)=>LUG.some(P=>X<P.box[2]-60&&X+T>P.box[0]+60&&Z<P.box[3]-60&&Z+T>P.box[1]+60),
    nomes:LUG.map(P=>[P.nome,(x,z)=>{const q=ver(x,z);return q&&q[0]===P?ss(40,0,q[1])*1.2:0;}])};
  groundH=(x,z)=>{if(calado.v)return natural(x,z);const q=ver(x,z);return q?chao(q[0],x,z,q[1]):natural(x,z);};
  /* ---- pranchas: onde o caminho de turfa cruza água, alguém deitou tábua. Cada vão vira uma ponte [de, até, meia largura, cota] ---- */
  for(const P of LUG)for(const t of P.seco){const C=t.C;let a=-1;const molhado=i=>{const[x,z]=C[i];let m=99;seg(P.mC,x,z,(e,w)=>{m=Math.min(m,e-w*.98);});return P.beira(x,z)<2&&m<0;};
    for(let i=0;i<C.length;i++){const w=molhado(i);if(w&&a<0)a=i;if(!w&&a>=0||w&&i===C.length-1){const p=C[Math.max(0,a-1)],q=C[Math.min(C.length-1,i)];A.pranchas.push({P,ax:p[0],az:p[1],bx:q[0],bz:q[1],l:hyp(q[0]-p[0],q[1]-p[1]),w:.62,y:P.L+.40});/* em cima da tábua o caminho é reto como ela */{const i0=Math.max(0,a-1),i1=Math.min(C.length-1,i),p0=[...p],q0=[...q];for(let k=i0+1;k<i1;k++){const u=(k-i0)/(i1-i0);C[k][0]=p0[0]+(q0[0]-p0[0])*u;C[k][1]=p0[1]+(q0[1]-p0[1])*u;}}a=-1;}}}
  const naP=(x,z)=>{for(const p of A.pranchas){const ux=(p.bx-p.ax)/p.l,uz=(p.bz-p.az)/p.l,dx=x-p.ax,dz=z-p.az,s=dx*ux+dz*uz,l=dx*uz-dz*ux;if(s>-.7&&s<p.l+.7&&Math.abs(l)<p.w)return p;}return null;};A.naPrancha=naP;
  const _ph=pisoH;pisoH=function(x,z){const h=_ph(x,z);if(calado.v||!lug(x,z))return h;const p=naP(x,z);return p?Math.max(h,p.y):h;};
  /* ---- o que o pé sente: a cor avisa antes ---- */
  const _t=terrainAt;terrainAt=function(zn,x,z){if(zn!=='vila'||calado.v)return _t(zn,x,z);const q=ver(x,z);if(!q||q[1]>0)return _t(zn,x,z);
    if(naP(x,z))return{name:'tábua',speed:.98,stam:1,noise:1.15,alagado:0};
    const f=q[0].L-chao(q[0],x,z,q[1]);
    if(f>.72)return{name:'charco',speed:.40,stam:1.9,noise:1.5,wet:1,vadeia:true,alagado:3,fundura:f};
    if(f>.30)return{name:'charco',speed:.58,stam:1.45,noise:1.4,wet:1,vadeia:true,alagado:2,fundura:f};
    if(f>.05)return{name:'charco',speed:.80,stam:1.15,noise:1.3,wet:1,vadeia:true,alagado:1,fundura:f};
    return A.trilha(x,z)[0]<1.5?{name:'caminho de turfa',speed:1,stam:1,noise:.85,alagado:0}:{name:'turfa',speed:.92,stam:1.06,noise:.8,alagado:0};};
  /* ---- quem pergunta o que é esta terra ---- */
  {const lv=I.livre,bo=I.bosque,pe=I.pele,tn=I.tn,lm=I.longeMeu;
    I.livre=(x,z)=>{if(!calado.v){const q=ver(x,z);if(q&&(q[1]<4||A.trilha(x,z)[0]<3))return false;}return lv(x,z);};
    I.bosque=(x,z)=>{const b=bo(x,z);if(b<=0||calado.v)return b;const q=ver(x,z);return q?b*ss(2,26,q[1]):b;};
    I.pele=(R,x,z)=>{const r=pe(R,x,z)||R;if(calado.v)return r;const q=ver(x,z);if(q){const k=ss(10,0,q[1]);r.g*=1-k;const e=A.trilha(x,z)[0];if(e<3){const m=ss(2.4,.8,e);r.t=Math.max(r.t,m*.5*(1-k));r.g*=1-m;}}return r;};
    I.tn=(x,z)=>{const t=tn(x,z);if(t>=1||calado.v)return t;const q=ver(x,z);return q?Math.max(t,ss(30,0,q[1])):t;};
    I.longeMeu=(x,z,m)=>!calado.v&&A.quadro(x-20,z-20,40)||lm(x,z,m);}
  /* malha de perto mais fina: 1,5 m por quadrado, para a touceira existir */
  {const f=V8.finura;V8.finura=(X,Z)=>{for(const P of LUG)if(X>P.box[0]+90&&Z>P.box[1]+90&&X<P.box[2]-90&&Z<P.box[3]-90)return 72;return f?f(X,Z):0;};}
}
