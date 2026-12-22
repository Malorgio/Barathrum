/* ---------- V8.16j — A ILHA ----------
   Barathrum é uma ilha de uns 15 por 14 km. Aqui moram só as contas: o contorno (golfos, ria,
   cabos, ilhas de fora), a orla que dá a volta inteira, a baía de seixo ao sul, a cordilheira ao norte, as terras
   novas entre as cidades e o mar, e o fundo do mar até 1 km da costa.
   s = distância à linha d'água em metros: positiva em terra, negativa no mar.
   Perto das cidades e das estradas (tn = 0) o chão é, número por número, o de antes.
   O que se vê do mar está em 84f. */
{
  const {mix,ss,clamp,fbm,noise}=V8,hyp=Math.hypot,D2R=Math.PI/180,R2D=180/Math.PI;
  const MAR=-6,LIMITE=1000;
  const rumo=(x,z)=>{const b=Math.atan2(x,-z)*R2D;return b<0?b+360:b;};
  /* ---- o contorno, desenhado ponto a ponto [x, z] no sentido do relógio; a primeira volta é a terra
     grande, as outras são as ilhas de fora, do outro lado de um estreito ---- */
  const CTL=[[
    /* a costa do nordeste, atrás de Sete Selos */[3200,-4150],[4200,-4550],[5600,-4350],[6500,-3450],[6350,-2500],[5500,-1950],
    /* o leste recua, com uma entrada de mar */[4750,-1350],[4350,-450],[3700,150],[4150,750],
    /* a cauda do sudeste */[5000,1450],[5900,2150],[6900,2750],[7650,3600],[7950,4500],[7450,4950],[6800,4500],[6000,4000],[5250,3900],[4550,4250],[4350,4950],[3850,5250],[3350,4850],
    /* a baía de seixo, em meia-lua */[2900,4350],[2100,4120],[1200,4250],[300,4250],[-500,4100],[-1300,4200],[-2000,4700],
    /* a perna do sudoeste e a ria que entra por trás dela */[-2300,5500],[-3000,6150],[-3900,6050],[-4300,5300],[-3950,4500],[-3300,3750],[-3500,3400],[-4300,3950],[-5000,4550],[-5900,4500],[-6500,3700],
    /* o oeste, largo e baixo */[-6250,2800],[-6850,2100],[-7300,1200],[-6850,450],[-5900,250],[-5250,-200],[-4950,-900],[-5400,-1500],[-6300,-1700],
    /* o braço da cordilheira: sobe pelo oeste e dobra para o nascente */[-7000,-2500],[-7150,-3600],[-6550,-4700],[-5500,-5700],[-4200,-6450],[-2600,-6950],[-900,-7050],[700,-6700],[1900,-6250],[2500,-5550],
    /* o mar de dentro, entre o braço e a terra */[1900,-5050],[900,-5000],[-300,-5300],[-1700,-5200],[-2900,-4750],[-3350,-4050],[-2700,-3500],[-1700,-3700],[-700,-3380],[200,-3500],[1000,-3850],[1700,-3420],[2400,-3500]],
    /* a ilha da ponta da cauda */[[6900,5600],[7500,5750],[7750,6300],[7250,6800],[6550,6700],[6150,6250],[6350,5750]],
    /* a do leste */[[6000,-450],[6600,-250],[6900,350],[6500,850],[5900,700],[5500,300],[5550,-200]],
    /* a do sudoeste, em frente à ria */[[-5200,5450],[-4900,5900],[-5200,6500],[-5900,6600],[-6150,6100],[-5800,5550]]];
  /* distância com sinal ao contorno, numa grade de 60 m */
  const VL_=CTL.map(P=>{const n=P.length,o=[];for(let k=0;k<n;k++){const a=P[(k+n-1)%n],b=P[k],c=P[(k+1)%n],d=P[(k+2)%n];for(let i=0;i<6;i++){const t=i/6,f=q=>.5*(2*b[q]+(c[q]-a[q])*t+(2*a[q]-5*b[q]+4*c[q]-d[q])*t*t+(3*b[q]-a[q]-3*c[q]+d[q])*t*t*t);o.push(f(0),f(1));}}return o;});
  const GP=60,GL=9000,GN=GL*2/GP+1,SD=new Float32Array(GN*GN);
  for(let j=0;j<GN;j++)for(let i=0;i<GN;i++){const x=i*GP-GL,z=j*GP-GL;let m=1e18,d=0;for(const PL of VL_){const M=PL.length;for(let k=0,q=M-2;k<M;q=k,k+=2){const ax=PL[q],az=PL[q+1],ux=PL[k]-ax,uz=PL[k+1]-az,wx=x-ax,wz=z-az;let t=(wx*ux+wz*uz)/(ux*ux+uz*uz);t=t<0?0:t>1?1:t;const ex=wx-ux*t,ez=wz-uz*t,e=ex*ex+ez*ez;if(e<m)m=e;if((az>z)!==(PL[k+1]>z)&&x<ux*(z-az)/uz+ax)d^=1;}}SD[j*GN+i]=(d?1:-1)*Math.sqrt(m);}
  const sdf=(x,z)=>{const u=clamp((x+GL)/GP,0,GN-1.001),v=clamp((z+GL)/GP,0,GN-1.001),i=u|0,j=v|0,a=u-i,b=v-j,k=j*GN+i;return(SD[k]*(1-a)+SD[k+1]*a)*(1-b)+(SD[k+GN]*(1-a)+SD[k+GN+1]*a)*b;};
  /* 1 na praia de seixo do fundo da baía do sul; 0 no resto do litoral */
  const sulK=(x,z)=>z<3300?0:ss(3300,3750,z)*ss(-2350,-1750,x)*ss(3750,3050,x)*ss(5600,5000,z);
  const RMIN=2050;
  const costa=(x,z)=>{if(x*x+z*z<RMIN*RMIN)return 1200;const d=sdf(x,z);if(d>1500)return 1200;if(d<-1750)return d;const k=sulK(x,z);
    /* cabos e enseadas de centenas de metros, recorte de dezenas, e o dente miúdo da pedra */
    return Math.min(1200,d+(fbm(x*.0013+3,z*.0013+7,3)-.5)*mix(620,150,k)+(fbm(x*.0058+3,z*.0058+7,2)-.5)*mix(130,45,k)+(noise(x*.031,z*.031)-.5)*mix(24,9,k));};
  /* rumo (de qualquer ponto) para a terra mais próxima: [x, z] de tamanho 1 */
  const paraTerra=(x,z)=>{const e=90,a=sdf(x+e,z)-sdf(x-e,z),b=sdf(x,z+e)-sdf(x,z-e),l=hyp(a,b)||1;return[a/l,b/l];};
  /* o ponto do litoral num rumo (o de fora, vindo do mar), a s metros da água */
  const ponto=(b,s0)=>{const a=b*D2R,X=Math.sin(a),Z=-Math.cos(a);let r=9000;while(r>RMIN&&costa(X*r,Z*r)<s0)r-=25;for(let e=25;e>.05;e/=2){if(costa(X*(r+e),Z*(r+e))<s0)continue;r+=e;}return[X*r,Z*r];};
  /* ---- ilhotas e agulhas de pedra: [rumo, distância da costa, raio, altura] ---- */
  const ILH=[/* mar de dentro */[250,-4450,55,30],[-1500,-4400,90,22],[-900,-4650,26,30],[2900,-4900,48,34],[3250,-5250,30,26],/* norte */[-3300,-7300,60,30],[1100,-7250,44,34],[-6900,-5300,50,30],[-7350,-4500,34,24],/* oeste */[-6200,-900,110,22],[-6650,-1150,46,30],[-7750,1700,60,28],[-7500,2700,40,22],[-7000,3300,80,16],/* ria */[-4050,4350,34,16],[-4600,5000,50,20],/* sul */[-1300,5050,55,18],[600,5000,60,9],[2300,4900,44,14],/* cauda e leste */[5500,4500,70,20],[5250,4850,34,28],[8250,4350,40,30],[7850,5250,50,24],[5300,-900,46,30],[5350,1000,40,24],[7000,-2900,50,28],[7050,1500,60,20]].map(([x,z,r,h])=>({x,z,r,h}));
  const ilhota=(x,z)=>{let m=-99;for(const q of ILH){const dx=x-q.x,dz=z-q.z;if(dx>220||dx<-220||dz>220||dz<-220)continue;const d=hyp(dx,dz)*(1+.35*(noise(x*.045+q.x,z*.045)-.5)),u=d/q.r;
      /* pedra a pique em cima, pé que chega raso: dá para subir por algum lado */
      const h=u<1?MAR+1.2+(q.h-1.2)*Math.pow(1-u,q.h>25?.6:.85)*(.7+.6*noise(x*.09+4,z*.09)):MAR+1.2-(d-q.r)*.32;if(h>m)m=h;}return m;};
  /* ---- a cordilheira do norte: crista atrás de Ferrugal e de Sete Selos, de mar a mar ---- */
  const CID4=[V8.noroeste.F,V8.nordeste.F,V8.oeste.F,V8.sudeste.F],CID=[V8.noroeste.F,V8.nordeste.F];
  /* a espinha da cordilheira: o braço inteiro e, do outro lado do mar de dentro, o ombro do nordeste */
  const ESP=[[[-6100,-2300],[-6250,-3500],[-5450,-4650],[-4250,-5450],[-2700,-5950],[-1000,-6150],[600,-5900],[1700,-5650]],[[2700,-3550],[3600,-3500],[4600,-3650],[5500,-3300],[5700,-2700]]];
  const espD=(x,z)=>{let m=1e18;for(const E of ESP)for(let i=0;i<E.length-1;i++){const[ax,az]=E[i],ux=E[i+1][0]-ax,uz=E[i+1][1]-az,t=clamp(((x-ax)*ux+(z-az)*uz)/(ux*ux+uz*uz),0,1),a=ax+ux*t-x,b=az+uz*t-z,d=a*a+b*b;if(d<m)m=d;}return Math.sqrt(m);};
  const cordK=(x,z)=>z>-1500?0:ss(1500,1050,espD(x,z)+Math.max(0,z+2300)*1.4);
  /* picos soltos ao longo da espinha, cada um com porte, lugar e parede próprios: [x, z, altura, raio manso, raio íngreme, rumo da parede, forma] */
  const PIC=[];{const r=V8.rnd(4177);for(const E of ESP)for(let i=0;i<E.length-1;i++){const[ax,az]=E[i],ux=E[i+1][0]-ax,uz=E[i+1][1]-az,L=hyp(ux,uz);for(let q=r()*160;q<L;q+=190+r()*210){const n=r()<.55?2:1;for(let k=0;k<n;k++){const o=(k?(r()<.5?-1:1)*(330+r()*430):(r()-.5)*420),x=ax+ux*q/L-uz/L*o,z=az+uz*q/L+ux/L*o,g=r(),cs=sdf(x,z);if(cs<330)continue;
      PIC.push([x,z,(k?170+g*170:270+g*g*400)*ss(250,800,cs+120),(k?300:370)+g*190,190+g*120,r()*6.28,1.05+r()*.45]);}}}}
  const PG=new Map();PIC.forEach(m=>{for(let j=Math.floor((m[1]-m[3])/400);j<=Math.floor((m[1]+m[3])/400);j++)for(let i=Math.floor((m[0]-m[3])/400);i<=Math.floor((m[0]+m[3])/400);i++){const k=(i+50)*100+j+50;PG.has(k)?PG.get(k).push(m):PG.set(k,[m]);}});
  const cord=(x,z,s)=>{if(s<60||z>-1500)return-99;
    let lim=1;for(const c of CID)lim*=ss(430,760,hyp(x-c.x,z-c.z));if(lim<=0)return-99;
    /* o lugar treme antes da conta: nenhuma encosta sai em cone nem em cortina */
    const wx=x+(fbm(x*.0055+1,z*.0055+4,3)-.5)*190,wz=z+(fbm(x*.0055+8,z*.0055+2,3)-.5)*190;let q=0,mx=0;const lo=PG.get((Math.floor(wx/400)+50)*100+Math.floor(wz/400)+50);if(!lo)return-99;
    for(const m of lo){const dx=wx-m[0],dz=wz-m[1];if(dx>m[3]||dx<-m[3]||dz>m[3]||dz<-m[3])continue;const d=hyp(dx,dz);if(d>=m[3])continue;const c=d>1e-3?(dx*Math.cos(m[5])+dz*Math.sin(m[5]))/d:0,R=m[4]+(m[3]-m[4])*(1-c)*.5,u=1-d/R;if(u<=0)continue;const h=m[2]*Math.pow(u,m[6]);q+=Math.exp(h/34);if(h>mx)mx=h;}
    if(mx<=0)return-99;const h=34*Math.log(q),al=ss(.05,.55,mx/420);
    const rv=1-Math.abs(fbm(x*.0062+7,z*.0062+3,5)*2-1),er=1-Math.abs(fbm(x*.021+3,z*.021+9,4)*2-1),es=h/13+fbm(x*.008,z*.008+6,3)*2.4,fr=es-Math.floor(es);
    return MAR+28+(h*(.60+.56*rv)+(er-.62)*58*al+(ss(.5,.85,fr)-.5)*6*al)*lim-(1-ss(60,250,s))*190;};
  /* ---- as trilhas: das estradas até a orla (traçado achado por menor esforço no próprio relevo) ---- */
  const TRI=[
    /* ferrugal */[[-1543,-1351,62.5],[-1561,-1327,63.6],[-1580,-1303,64.9],[-1598,-1280,66.6],[-1617,-1256,69.2],[-1636,-1233,73],[-1656,-1211,78.5],[-1677,-1189,85.8],[-1699,-1169,93.6],[-1722,-1151,101.4],[-1749,-1136,109.2],[-1777,-1128,117],[-1807,-1125,124.8],[-1837,-1124,132.6],[-1867,-1123,140.4],[-1897,-1121,148.2],[-1927,-1116,156],[-1956,-1112,163.8],[-1986,-1110,171.6],[-2016,-1111,179.4],[-2046,-1116,187.2],[-2075,-1121,195],[-2105,-1127,202.8],[-2134,-1131,210.6],[-2164,-1133,218.4],[-2194,-1129,226.2],[-2222,-1121,234],[-2247,-1104,241.8],[-2271,-1086,249.6],[-2294,-1067,257.4],[-2320,-1052,260.4],[-2348,-1041,258.5],[-2377,-1036,255],[-2407,-1035,250],[-2437,-1037,244],[-2467,-1039,237.7],[-2497,-1042,231.7],[-2527,-1043,226.3],[-2557,-1042,221.6],[-2586,-1039,217.4],[-2616,-1034,213.4],[-2645,-1028,209.6],[-2674,-1020,205.8],[-2703,-1011,202.4],[-2731,-1001,199.2],[-2759,-990,196.5],[-2787,-979,194.1],[-2814,-967,191.8],[-2842,-955,189.2],[-2869,-942,186.3],[-2897,-931,182.9],[-2925,-919,179.3],[-2953,-910,175.6],[-2982,-901,172.1],[-3011,-894,168.8],[-3040,-889,165.8],[-3070,-887,162.9],[-3100,-886,160.1],[-3130,-888,157.4],[-3160,-892,154.7],[-3189,-897,152.1],[-3219,-902,149.6],[-3248,-909,147.2],[-3277,-915,144.9],[-3306,-924,143],[-3335,-933,141.5],[-3363,-943,140.2],[-3391,-954,139.2],[-3418,-967,138],[-3445,-979,136.6],[-3472,-992,134.7],[-3499,-1005,132.3],[-3527,-1018,129.3],[-3554,-1031,125.7],[-3581,-1043,121.8],[-3609,-1055,117.8],[-3636,-1067,113.8],[-3664,-1079,110.3],[-3691,-1092,107.2],[-3718,-1105,104.8],[-3743,-1121,102.8],[-3768,-1137,101],[-3792,-1156,99.1],[-3814,-1176,96.9],[-3834,-1198,94.4],[-3855,-1220,91.8],[-3874,-1243,89.1],[-3895,-1265,86.5],[-3916,-1285,84],[-3940,-1304,81.7],[-3964,-1321,79.5],[-3991,-1334,77.5],[-4019,-1345,75.6],[-4049,-1351,74],[-4078,-1356,72.4],[-4108,-1358,71],[-4138,-1359,69.6],[-4168,-1360,68.2],[-4198,-1359,66.9],[-4228,-1359,65.9],[-4258,-1358,65.3],[-4288,-1356,65.4],[-4318,-1353,66.2],[-4348,-1350,67.6],[-4377,-1347,69.4],[-4407,-1344,71.2],[-4437,-1345,72.7],[-4467,-1346,73.5],[-4497,-1350,73.7],[-4527,-1355,73.4],[-4556,-1362,73],[-4585,-1370,72.8],[-4614,-1378,72.7],[-4642,-1387,72.9],[-4671,-1395,73.2],[-4700,-1403,73.5],[-4729,-1410,73.5],[-4759,-1416,73.4],[-4788,-1420,73],[-4818,-1422,72.4],[-4848,-1423,71.4],[-4878,-1423,70.1],[-4908,-1420,68.4],[-4938,-1417,66],[-4967,-1409,62.7],[-4995,-1399,58.4],[-5020,-1383,52.8],[-5044,-1365,45.9],[-5063,-1342,38.1],[-5079,-1317,30.3],[-5092,-1290,22.5],[-5099,-1261,15],[-5104,-1231,8.9],[-5104,-1201,4],[-5104,-1168,-3.7]],
    /* selos */[[1630,-1479,81.9],[1657,-1466,82.5],[1684,-1453,83],[1711,-1440,83.6],[1737,-1427,84.1],[1764,-1414,84.7],[1791,-1400,85.3],[1818,-1387,85.8],[1845,-1373,86.4],[1872,-1360,87],[1899,-1347,87.7],[1926,-1333,88.3],[1952,-1320,89.1],[1979,-1307,90],[2007,-1294,91.2],[2034,-1283,92.7],[2062,-1271,94.5],[2090,-1261,96.9],[2119,-1252,99.8],[2148,-1245,103.3],[2177,-1240,107.3],[2207,-1234,111.7],[2237,-1230,116.5],[2266,-1225,121.4],[2296,-1219,126.3],[2325,-1213,131],[2354,-1204,135.5],[2382,-1195,139.7],[2410,-1183,143.6],[2437,-1171,147.1],[2464,-1158,150.3],[2491,-1144,153],[2517,-1130,155.4],[2543,-1115,157.8],[2569,-1100,160.2],[2594,-1083,162.9],[2619,-1067,166],[2642,-1048,169.1],[2665,-1028,172],[2686,-1006,174.4],[2705,-984,175.9],[2723,-960,176.4],[2741,-935,176.2],[2758,-911,175.2],[2776,-886,173.7],[2794,-863,171.7],[2814,-840,169.2],[2835,-819,166.2],[2858,-799,162.7],[2881,-780,158.8],[2904,-761,154.5],[2927,-742,149.8],[2949,-721,144.7],[2970,-700,139.1],[2991,-679,133],[3012,-658,126.4],[3035,-638,119.5],[3060,-621,112.8],[3087,-611,106.6],[3116,-604,101],[3146,-604,96.1],[3176,-607,91.5],[3206,-611,87.2],[3236,-614,82.8],[3266,-618,78.4],[3295,-621,73.8],[3325,-622,69.2],[3355,-623,64.4],[3385,-622,59.6],[3415,-620,54.7],[3445,-615,49.9],[3474,-608,45.6],[3501,-596,42],[3528,-582,39.3],[3551,-563,37.7],[3574,-543,37],[3594,-521,37],[3613,-498,37.3],[3632,-475,37.8],[3651,-452,38.1],[3671,-429,38.2],[3691,-407,38],[3713,-386,37.3],[3735,-366,36.3],[3758,-347,34.7],[3782,-328,32.6],[3805,-310,29.9],[3828,-291,26.8],[3852,-272,23.2],[3874,-252,19.3],[3897,-232,15.2],[3920,-213,11.1],[3943,-195,7.1],[3967,-177,3.2],[3992,-160,-0.5],[4016,-144,-4]],
    /* derradeira */[[-2929,62,50.1],[-2944,88,51],[-2959,114,51.9],[-2975,139,52.9],[-2992,164,54.1],[-3010,187,55.6],[-3030,210,57.7],[-3050,232,60.3],[-3073,252,63.6],[-3095,272,67.4],[-3119,290,71.4],[-3144,307,75.2],[-3169,324,78.6],[-3194,340,81],[-3219,356,82.4],[-3246,369,82.7],[-3274,382,81.9],[-3302,392,80.3],[-3330,401,78.2],[-3359,409,75.9],[-3388,416,73.7],[-3418,422,71.6],[-3447,427,69.8],[-3477,433,68.3],[-3506,438,67.1],[-3536,443,65.9],[-3565,448,64.6],[-3595,453,63.1],[-3625,458,61.1],[-3654,464,59],[-3683,470,57],[-3712,478,55.6],[-3741,487,54.8],[-3769,497,54.7],[-3796,510,55],[-3823,523,55.7],[-3850,537,56.4],[-3876,552,56.9],[-3902,566,57.3],[-3928,581,57.2],[-3954,596,56.7],[-3980,612,55.5],[-4005,627,53.7],[-4031,644,51.4],[-4056,659,48.9],[-4082,674,46.6],[-4109,687,44.7],[-4137,698,43.4],[-4166,706,42.6],[-4195,711,42.2],[-4225,715,42.1],[-4255,718,42],[-4285,719,42.1],[-4315,720,42.1],[-4345,720,42.1],[-4375,720,42],[-4405,720,41.9],[-4435,720,41.7],[-4465,720,41.7],[-4495,720,41.7],[-4525,720,41.8],[-4555,720,42],[-4585,720,42.3],[-4615,720,42.6],[-4645,720,42.8],[-4675,720,43],[-4705,720,43.3],[-4735,720,43.7],[-4765,720,44.4],[-4795,720,45.4],[-4825,720,46.6],[-4855,719,48.1],[-4885,718,49.6],[-4915,715,50.8],[-4944,710,51.5],[-4974,704,51.7],[-5002,695,51.1],[-5031,685,50],[-5058,674,48.5],[-5086,661,46.9],[-5112,648,45.2],[-5139,633,43.5],[-5165,618,42],[-5190,602,40.6],[-5215,586,39.2],[-5239,568,37.8],[-5263,550,36.3],[-5287,531,34.8],[-5309,512,33.2],[-5332,492,31.5],[-5353,471,29.8],[-5375,450,28.1],[-5397,430,26.4],[-5419,409,24.5],[-5441,388,22.2],[-5461,366,19.5],[-5478,342,16.1],[-5494,316,12.2],[-5504,289,7.9],[-5513,260,3.5],[-5520,208,-5.4]],
    /* ukhumar */[[2231,1717,38.2],[2250,1693,39.2],[2269,1670,40.5],[2289,1648,42.3],[2310,1626,44.7],[2332,1606,48.1],[2357,1589,52.8],[2383,1575,58.7],[2411,1563,65.9],[2439,1554,73.7],[2468,1546,81.5],[2496,1534,89.3],[2521,1519,97.1],[2545,1500,104.9],[2565,1479,112.7],[2586,1457,119.6],[2608,1436,124.7],[2631,1417,129.1],[2655,1399,132.7],[2681,1384,135],[2707,1369,136.1],[2733,1354,135.9],[2758,1339,134.7],[2782,1321,132.8],[2805,1301,130.2],[2826,1279,127],[2846,1257,123.1],[2865,1234,118.5],[2884,1211,113.5],[2903,1188,108.2],[2922,1164,102.7],[2941,1141,97],[2960,1118,91.3],[2980,1096,85.6],[3002,1075,80.1],[3026,1057,75],[3051,1042,70.3],[3079,1029,66.1],[3107,1019,62.4],[3136,1011,58.9],[3165,1004,55.5],[3194,997,52.2],[3223,991,48.9],[3253,986,46],[3283,983,43.6],[3313,981,42.1],[3343,981,41.7],[3373,981,42.2],[3403,982,43.6],[3433,981,45.4],[3463,980,47.2],[3492,977,48.7],[3522,973,49.8],[3552,967,50.5],[3581,960,50.9],[3610,952,51],[3639,945,50.9],[3668,936,50.5],[3696,928,49.6],[3724,916,48.1],[3752,905,46.3],[3779,892,44.1],[3806,878,41.9],[3832,865,39.8],[3859,851,37.7],[3886,839,35.8],[3914,826,33.8],[3942,815,31.8],[3970,805,29.7],[3999,797,27.5],[4028,790,24.9],[4058,788,22],[4088,787,18.4],[4117,791,14.4],[4147,796,10],[4175,805,5.5],[4208,816,-3.6]],
    /* salmoura */[[-121,1855,-1.3],[-147,1870,-2.1],[-173,1885,-2.8],[-199,1900,-3.5],[-225,1915,-4.1],[-251,1930,-4.7],[-277,1945,-5.3],[-303,1961,-5.8],[-329,1975,-6.1],[-355,1990,-6.1],[-381,2005,-5.9],[-408,2019,-5.2],[-434,2033,-4.2],[-461,2046,-3.1],[-488,2060,-1.9],[-515,2073,-0.8],[-542,2087,0.2],[-569,2100,1.3],[-596,2113,2.8],[-623,2126,4.8],[-650,2138,7.6],[-678,2150,11],[-706,2160,14.9],[-734,2169,18.9],[-763,2177,22.8],[-793,2183,26.2],[-822,2188,29.2],[-852,2192,31.9],[-882,2196,34.6],[-911,2200,37.2],[-941,2205,39.6],[-970,2212,41.5],[-1000,2218,42.4],[-1028,2227,42.2],[-1057,2235,40.8],[-1086,2245,38.6],[-1114,2254,36],[-1143,2263,33.6],[-1172,2271,31.6],[-1201,2278,30.2],[-1230,2285,29.3],[-1259,2291,28.9],[-1289,2297,28.7],[-1318,2303,28.6],[-1348,2309,28.5],[-1377,2315,28.1],[-1406,2322,27.6],[-1435,2330,27.1],[-1464,2338,26.7],[-1492,2349,26.8],[-1519,2361,27.4],[-1545,2377,28.5],[-1570,2393,29.9],[-1592,2413,31.7],[-1614,2434,33.6],[-1632,2458,35.5],[-1650,2482,37.5],[-1665,2508,39.2],[-1678,2535,40.5],[-1689,2563,41.1],[-1698,2591,40.7],[-1704,2621,39.6],[-1708,2650,38.1],[-1710,2680,36.5],[-1711,2710,35.3],[-1712,2740,34.6],[-1712,2770,34.2],[-1712,2800,34],[-1712,2830,33.8],[-1712,2860,33.8],[-1712,2890,34],[-1712,2920,34.4],[-1712,2950,35.1],[-1712,2980,36],[-1712,3010,37],[-1712,3040,38],[-1711,3070,39.1],[-1710,3100,40.1],[-1708,3130,40.8],[-1705,3160,41.3],[-1700,3189,41.3],[-1695,3219,41],[-1688,3248,40.4],[-1682,3277,39.9],[-1676,3307,39.7],[-1670,3336,40.3],[-1668,3366,41.9],[-1666,3396,44.4],[-1667,3426,47.7],[-1669,3456,51.6],[-1672,3486,55.5],[-1674,3516,59.3],[-1673,3546,62.7],[-1670,3575,65.4],[-1664,3605,67.2],[-1655,3633,67.9],[-1645,3662,67.7],[-1633,3689,66.5],[-1621,3716,64.6],[-1608,3744,62.2],[-1595,3771,59.4],[-1583,3798,56.3],[-1571,3826,52.8],[-1559,3853,48.9],[-1548,3881,44.3],[-1538,3910,38.9],[-1530,3938,32.9],[-1522,3967,26.6],[-1513,3996,20.3],[-1505,4025,14.5],[-1494,4053,9.6],[-1484,4081,5.6],[-1471,4108,2.6],[-1459,4136,0.3],[-1446,4163,-1.6],[-1424,4208,-4.6]]
  ].map(p=>{const n=p.length;return{n,X:p.map(a=>a[0]),Z:p.map(a=>a[1]),H:p.map(a=>a[2])};});
  /* os trechos guardados por quadro de 200 m: longe de trilha a pergunta sai de graça */
  const TG=new Map();TRI.forEach(T=>{for(let i=0;i<T.n-1;i++)for(let b=Math.floor((Math.min(T.Z[i],T.Z[i+1])-90)/200);b<=Math.floor((Math.max(T.Z[i],T.Z[i+1])+90)/200);b++)for(let a=Math.floor((Math.min(T.X[i],T.X[i+1])-90)/200);a<=Math.floor((Math.max(T.X[i],T.X[i+1])+90)/200);a++){const k=(a+60)*200+b+60;TG.has(k)?TG.get(k).push(T,i):TG.set(k,[T,i]);}});
  const oT=[1e9,0,0];/* distância, altura do leito, peso de ponta */
  const trilha=(x,z)=>{oT[0]=1e9;const L=TG.get((Math.floor(x/200)+60)*200+Math.floor(z/200)+60);if(!L)return oT;for(let q=0;q<L.length;q+=2){const T=L[q],i=L[q+1],ax=T.X[i],az=T.Z[i],ux=T.X[i+1]-ax,uz=T.Z[i+1]-az,t=clamp(((x-ax)*ux+(z-az)*uz)/(ux*ux+uz*uz),0,1),d=hyp(ax+ux*t-x,az+uz*t-z);
        if(d<oT[0]){oT[0]=d;oT[1]=mix(T.H[i],T.H[i+1],t);oT[2]=ss(0,2.2,i+t);}}return oT;};
  /* ---- o chão ---- */
  const _g0=groundH,NO_=V8.noroeste,NE_=V8.nordeste,W_=V8.oeste;
  /* emendas antigas entre as cunhas, que a névoa escondia e a ilha mostra: o corredor reto do norte,
     o degrau na linha z 150 a oeste, e o sudoeste espinhado, que vira brejo ondulado */
  const _g=(x,z)=>{const r=hyp(x,z);if(r<1060)return _g0(x,z);
    if(z<-700&&x>-200&&x<560){const w=ss(1060,1230,r)*ss(-200,-60,x)*ss(560,400,x);if(w>0){const a=NO_.altura(x,z),b=NE_.altura(x,z);return mix(_g0(x,z),mix(a,b,ss(-40,380,x)),w);}}
    if(x<-560&&z>150&&z<1000+ -x){let h=_g0(x,z);const br=ss(-1560,-2100,x);if(br>0){const q=fbm(x*.0019+6,z*.0019+3,3),b=6+70*q*q+(fbm(x*.012,z*.012+4,3)-.5)*9+30*ss(.55,.8,fbm(x*.0036+9,z*.0036,3));h=mix(h,b,br);}
      const w=ss(620,150,z)*ss(-560,-900,x);if(w>0)h=mix(h,W_.altura(x,z),w);return h;}
    return _g0(x,z);};
  /* ---- as terras novas: das serras antigas até a costa, chão de andar ----
     tn = 0 nas cidades, nas estradas e no miolo antigo; 1 nas terras novas. A passagem é longa, para a serra descer em encosta e não em muro */
  const EST=[V8.sul,NO_,NE_,W_,V8.sudeste];
  const tn=(x,z)=>{const r2=x*x+z*z;if(r2<4.2e6)return 0;for(const c of CID4){const a=x-c.x,b=z-c.z;if(a*a+b*b<184900)return 0;}/* dentro da cidade (430 m) a resposta sai de graça */let w=ss(2150,3650,Math.sqrt(r2)+(fbm(x*.0011+5,z*.0011+2,2)-.5)*700);if(w<=0)return 0;
    for(const c of CID4){const d=hyp(x-c.x,z-c.z);if(d<1100)w*=ss(430,1100,d);}if(w<=0)return 0;
    if(x>-1700&&x<1300&&z<4200&&z>1500)w*=ss(1.30,1.75,V8.sul.lago(x,z));if(w<=0)return 0;
    if(r2<1.3e7)for(const R of EST)w*=ss(150,560,R.em(x,z)[0]);return w;};
  const terra=(x,z,s)=>{const a=fbm(x*.00042+3.3,z*.00042+8.1,2),A=mix(16,120,ss(.36,.66,a)),wx=x+(noise(x*.004,z*.004+9)-.5)*120,wz=z+(noise(x*.004+7,z*.004)-.5)*120;
    const q=fbm(wx*.0017+4,wz*.0017+6,4),vl=ss(.03,.30,Math.abs(fbm(wx*.00075+11,wz*.00075+2,3)*2-1)*1.6);/* vales abertos que correm entre os morros */
    const c=cordK(x,z);return MAR+9+20*ss(60,900,s)+Math.pow(q,1.5)*A*1.7*mix(.30,1,vl)+(fbm(x*.011+2,z*.011,3)-.5)*7+c*(26+50*q)+(c>0?c*ss(1000,120,espD(x,z))*(40+170*q):0);};
  const chaoT=(x,z,s)=>{const w=tn(x,z);if(w<=0)return _g(x,z);const n=terra(x,z,s);return w>=1?n:mix(_g(x,z),n,w);};
  const larg=k=>mix(27,78,k);
  const chao=(x,z)=>{const r=hyp(x,z);if(r<RMIN)return r<1500?_g(x,z):comTrilha(x,z,_g(x,z));const s=costa(x,z);if(s>=1190){const t=chaoT(x,z,s),c=cord(x,z,s);return comTrilha(x,z,c>t?c:t);}
    const k=sulK(x,z),W=larg(k);let h;
    if(s<=0){const u=-s,m=noise(x*.013+2,z*.013+8)-.5;h=MAR-mix(36,30,k)*(1-Math.exp(-u/mix(150,330,k)))+m*7*ss(40,260,u)+(noise(x*.11,z*.11)-.5)*.7*ss(3,20,u);const i=ilhota(x,z);return i>h?i:h;}
    /* a orla: rampa de seixo com a berma da maré, depois a terra */
    const or=MAR+mix(.088,.056,k)*Math.min(s,W)+.55*ss(W*.42,W*.62,s)+(noise(x*.21,z*.21)-.5)*.34*ss(1,9,s)+.02*Math.max(0,s-W);
    if(s<=W)return or;
    let t=chaoT(x,z,s);if(t<MAR+3.2&&s<560)t=mix(MAR+3.2,t,ss(330,560,s));/* nenhum buraco abaixo do mar encostado na praia */
    /* a terra desce para a costa; em cada trecho do litoral um tanto: ponta alta, enseada baixa */
    {const f=mix(mix(.22,1,ss(.36,.62,fbm(x*.0011+3,z*.0011+5,2))),.22,k);let pc=1;for(const c of CID4)pc*=ss(330,600,hyp(x-c.x,z-c.z));/* o entorno das cidades fica como era */t=MAR+(t-MAR)*mix(1,mix(f,1,ss(120,600,s)),pc);}
    /* atrás da praia do sul o morro é baixo; no resto, falésia em degraus */
    const B=mix(170,250,k),q=ss(W,W+B,s),fal=mix(Math.pow(q,.62+.5*noise(x*.012+6,z*.012)),q*q,k);
    h=mix(or,t,q>=1?1:fal);const c=cord(x,z,s);if(c>h)h=c;return comTrilha(x,z,h);};
  const comTrilha=(x,z,h)=>{const o=trilha(x,z);if(o[0]>86)return h;const w=ss(5,78,o[0]);return mix(h,mix(o[1]+(noise(x*.2,z*.2)-.5)*.12,h,w),o[2]);};
  groundH=chao;
  /* ---- água funda, rasa, e o corpo que boia ---- */
  const noMar=(x,z)=>{if(x*x+z*z<RMIN*RMIN)return false;return costa(x,z)<14;};
  const fundura=(x,z)=>noMar(x,z)?MAR-groundH(x,z):-1;
  const _ta=terrainAt;terrainAt=function(zn,x,z){if(zn==='vila'&&x*x+z*z>RMIN*RMIN){const s=costa(x,z);if(s<14){const f=MAR-groundH(x,z);
        if(f>1.35)return{name:'mar aberto',speed:1,stam:1,noise:.6,water:true,deep:false,lagoa:true,mar:true,wet:1};
        if(f>.12)return{name:'arrebentação',speed:mix(.9,.6,ss(.1,1.2,f)),stam:1.2,noise:1.1,wet:1,vadeia:true,mar:true};}
      if(s<larg(sulK(x,z))+8)return{name:'seixo da orla',speed:.93,stam:1.08,noise:1.3};}
    return _ta(zn,x,z);};
  const _ph=pisoH;pisoH=function(x,z){if(noMar(x,z)){const g=groundH(x,z);return g<MAR-1.62?MAR-1.62:g;}return _ph(x,z);};
  /* ---- o que segura o passo na borda da ilha: pedra, encosta e, no mar, só a distância ---- */
  const LS=()=>[V8.solidosLonge,V8.solidosU,V8.solidosNO,V8.solidosNE,V8.solidosW,V8.solidosOrla];
  const solto=(x,z)=>{if(V8.ilha.trilha(x,z)[0]<60)return true;if(x*x+z*z<RMIN*RMIN)return false;const s=costa(x,z);if(s<520||tn(x,z)>.25)return true;
    /* entre a cidade e a costa valia "o fim do mundo"; agora só a encosta segura */
    for(const c of[V8.noroeste.F,V8.nordeste.F,V8.oeste.F,V8.sudeste.F])if(hyp(x-c.x,z-c.z)<330)return false;return z<2190||x>1500||x<-1700;};
  const _col=collide;collide=function(pos,r,zone='vila'){
    if(zone!=='vila'||!solto(pos.x,pos.z))return _col(pos,r,zone);
    for(const M of LS())if(M)for(const L of M.values())if(pos.x>L.x0-3&&pos.x<L.x1+3&&pos.z>L.z0-3&&pos.z<L.z1+3)for(const o of L.l){const dx=pos.x-o.x,dz=pos.z-o.z,m=o.r+r;if(dx>m||dx<-m||dz>m||dz<-m)continue;const d=hyp(dx,dz);if(d<m&&d>.001){pos.x=o.x+dx/d*m;pos.z=o.z+dz/d*m;}}
    if(V8.ilha.trilha(pos.x,pos.z)[0]>5&&fundura(pos.x,pos.z)<1.2){const e=1.2,gx=(groundH(pos.x+e,pos.z)-groundH(pos.x-e,pos.z))/(2*e),gz=(groundH(pos.x,pos.z+e)-groundH(pos.x,pos.z-e))/(2*e),l=hyp(gx,gz);
      if(l>.95){const k=Math.min(.5,(l-.95)*.45);pos.x-=gx/l*k;pos.z-=gz/l*k;}}
    const s=costa(pos.x,pos.z);if(s<-LIMITE-30){const v=paraTerra(pos.x,pos.z),k=-LIMITE-30-s;pos.x+=v[0]*k;pos.z+=v[1]*k;}};
  /* ---- o aperto da névoa: na orla é o da estrada; no mar cresce devagar com a distância ---- */
  const _dv=V8.distVila;V8.distVila=(x,z)=>{if(x*x+z*z<RMIN*RMIN)return _dv(x,z);const s=costa(x,z);if(s<=0)return mix(100,136,ss(0,-900,s));const w=Math.max(ss(420,140,s),ss(0,.5,tn(x,z)));return w<=0?_dv(x,z):mix(_dv(x,z),100,w);};
  /* quem desenha o longe: perto do mar e na cordilheira é 84f; no resto, cada estrada */
  const longeMeu=(x,z,m=0)=>{if(x*x+z*z<RMIN*RMIN)return false;const s=costa(x,z);return s<380+m||tn(x,z)>.02||cordK(x,z)>0;};
  V8.ilha={longeMeu,MAR,LIMITE,costa,ponto,paraTerra,tn,rumo,sulK,larg,cordK,trilha,noMar,fundura,ILH,antes:_g0,TRI,
    /* o fim do mar: 0 até 700 m da costa, 1 a 1 km */
    fimK:(x,z)=>ss(-720,-LIMITE,costa(x,z)),
    /* quanto do ar é de mar: 1 na água e na orla, 0 a 420 m terra adentro */
    marK:(x,z)=>ss(420,60,costa(x,z)),
    /* quanto o céu está aberto: na orla e nas terras novas a névoa profunda não manda */
    abertoK:(x,z)=>Math.max(ss(420,60,costa(x,z)),ss(.05,.6,tn(x,z))),
    /* o vento do mar varre a bruma fina; névoa, neve e tempestade continuam fechando o ar. 0 a 1 */
    limpo:(x,z)=>{const a=V8.ilha.abertoK(x,z),w=weather.cur;return a<=0?0:a*(1-ss(.0085,.013,(w.fog||0)*(1-.6*(w.clear||0))))*(1-V8.ilha.fimK(x,z));},
    /* os bosques das terras novas: manchas com clareira; na terra seca do sudeste, ralos. 0 a 1 */
    bosque:(x,z)=>{const w=tn(x,z);if(w<.15)return 0;return ss(.15,.6,w)*ss(.47,.59,fbm(x*.0016+20,z*.0016+4,3))*ss(.30,.52,fbm(x*.011+7,z*.011+1,2)+.06)*ss(45,150,costa(x,z))*(V8.sudeste.noU(x,z)?.38:1);},
    /* a pele do chão na orla: sem capim nem lama, o seixo vem no shader do chão (aMix.z de 1 a 2) */
    pele:(R,x,z)=>{if(x*x+z*z>1e6){const d=trilha(x,z)[0];if(d<7){const k=ss(4.4,1.7,d+(noise(x*.6,z*.6)-.5)*1.6);R.t=Math.max(R.t,k*.95);R.g*=1-k;}}const s=costa(x,z);if(s>420)return R;const W=larg(sulK(x,z)),k=ss(W+16,W-3,s+(noise(x*.09,z*.09)-.5)*14);R.g*=1-k;R.t=mix(R.t,.25,k);return R;},
    cinza:(x,z)=>{const s=costa(x,z);if(s>420)return 0;const W=larg(sulK(x,z));const p=ss(W+20,W-6,s);return p*2;},
    livre:(x,z)=>{if(x*x+z*z<RMIN*RMIN)return trilha(x,z)[0]>5.5;const s=costa(x,z);return s>larg(sulK(x,z))+5&&trilha(x,z)[0]>5.5;}};
}
