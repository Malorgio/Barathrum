/* Superfícies da Emboscada: couro escurecido a sebo, lã encardida, pano no rosto, corda alcatroada. Ferro, corda e couro de base são os do Cavaleiro. */
import {material} from '../../chefes/corpo.js';import {THREE} from '../../ferrugal/trecho/kit.js';import {junta,barro,materias as doCavaleiro} from '../superficies.js';import {OSSOS} from '../cavaleiro.js';const MAO=OSSOS.maoE[1];
const PULSO=(MAO[0]-MAO[1])*Math.SQRT1_2+.010;
/* por corpo: túnica, gibão, gola, calça, capuz, pano, pele */
const TOM=[{tu:[.82,.74,.66],gi:[.78,.58,.46],go:[.70,.60,.52],ca:[.74,.68,.60],cp:[.66,.58,.52],pa:[1.15,.62,.48],pe:[.96,.82,.70],cb:[.030,.022,.017,.12,.10,.085]},
  {tu:[1.02,1.02,.74],gi:[1.45,1.02,.66],go:[1.05,.84,.60],ca:[.92,.80,.62],cp:[1,1,1],pa:[1.10,.92,.62],pe:[1.0,.78,.64],cb:[.060,.030,.014,.20,.11,.055]},
  {tu:[.66,.86,1.02],gi:[.74,.70,.64],go:[.62,.74,.76],ca:[.70,.68,.68],cp:[1,1,1],pa:[.80,.86,.76],pe:[1.04,.88,.77],cb:[.045,.026,.016,.17,.105,.062]},
  /* o quarto do bando, só no jogo: corpo do chefe, panos de outra cor */{tu:[.86,.88,.72],gi:[1.02,.80,.58],go:[.74,.76,.60],ca:[.86,.76,.64],cp:[.62,.70,.54],pa:[.74,.78,.66],pe:[1.0,.86,.76],cb:[.030,.022,.017,.12,.10,.085]}];
export const materias=(TX,olhos,q,cor=q)=>{const K=doCavaleiro(TX,{inv:new THREE.Matrix4()}),W=TOM[cor],t=(a,b='c')=>TX[a+'-'+b],mt=(n,a,o)=>material('emb'+cor+'-'+n,{c:t(a),n:t(a,'n'),...o}),v3=v=>'vec3('+v.map(x=>x.toFixed(4)).join(',')+')';
  const roupa=(n,foto,{e=.30,cor=[1,1,1],ganho=.4,sat=.3,rel=1.2,y0=-1,velho=.45,cod='',br=9,ro=.92}={})=>{const m=junta(mt(n,foto,{e,ganho,sat,tinta:cor,rel,modo:'pano',sujo:0}),`{float rz=mn(vB*vec3(23.,23.,29.)+5.)-.5,r2=mn(vB*vec3(9.,9.,11.)+2.)-.5,be=min((vB.y-(${y0.toFixed(3)})-.030*rz-.050*r2)/.02,(vE.z+.010*rz)/.012);be=min(be,(${br.toFixed(4)}-(abs(vB.x)-vB.y)*.70711-.030*rz-.045*r2)/.02);if(be<0.)discard;
      cc*=mix(1.22,.62,smoothstep(.32,.70,n1*.5+n3*.5));float ma=smoothstep(.55,.66,n2*.6+n1*.4)*${velho.toFixed(2)};cc=mix(cc,cc*vec3(.58,.53,.46),ma);cc*=mix(.42,1.15,smoothstep(.30,.95,vC.y));gRu=${ro.toFixed(2)};
      float d1=mn(vec3(vB.x*28.+2.*n2,vB.y*7.+3.*n1,vB.z*28.)),d2=mn(vec3(vB.x*12.+3.*n3,vB.y*22.,vB.z*12.));d1=1.-abs(d1*2.-1.);d2=1.-abs(d2*2.-1.);float dd=d1*d1*.62+d2*d2*.38;cc*=.84+.28*dd;gH+=.0006*lu+.0040*dd;cc*=mix(.55,1.,smoothstep(0.,.5,be));gH+=.0012*smoothstep(1.2,.6,be);${cod}}`+barro+(ro>.8?`gRu=max(gRu,.80);`:''));m.side=THREE.DoubleSide;return m;};
  const fita=(n,foto,cor,o={})=>{const m=junta(mt(n,foto,{e:.20,ganho:.42,sat:.25,rel:1.,modo:'pano',tinta:cor,...o}),`{if(abs(vE.x-.5)*2.>1.02-.45*mn(vB*140.)&&vE.w>.5)discard;cc*=mix(.55,1.35,mn(vB*37.));cc*=.55+.45*vC.y;gRu=.92;}`);m.side=THREE.DoubleSide;return m;};
  const liso=(n,cod,o={})=>{const m=junta(mt(n,'couro',{e:.10,ganho:1,sat:0,rel:.2,...o}),cod);m.side=THREE.DoubleSide;return m;};
  const pau=(n,es,cl)=>junta(mt(n,'couro',{e:.10,ganho:1,sat:0,rel:.25}),`{float ve=mn(vec3(vB.x*150.,vB.y*150.,vB.z*11.))*.6+mn(vec3(vB.x*400.,vB.y*400.,vB.z*26.))*.4;cc=mix(${v3(es)},${v3(cl)},ve)*(.55+.5*vC.x);cc*=mix(.5,1.,vC.y);cc*=mix(1.,.55,smoothstep(.5,.75,n2));gRu=.38+.25*ve;gH+=.0004*ve;}`);
  /* abertura do gibão: na frente (0 e 2) ou cruzada para o lado (1) */
  const frente=q===1?`if(vB.z>.0){float li=abs(vB.x+.055-.16*(vB.y-1.20));cc*=1.-.62*smoothstep(.0045,.002,li);float re=smoothstep(.0070,.0052,length(vec2(li-.020,(fract(vB.y/.055)-.5)*.055)));cc=mix(cc,vec3(.20,.14,.07),re);gMe=mix(gMe,.7,re);gH+=re*.0016;}`
    :`if(vB.z>.02){float ab=.006+.016*smoothstep(1.30,1.43,vB.y)+.050*smoothstep(1.00,.78,vB.y);if(abs(vB.x+.004*rz)<ab)discard;float bo=smoothstep(.010,.004,abs(abs(vB.x)-ab-.009));cc*=1.-.35*bo;float fu=step(vB.y,1.42)*step(1.05,vB.y)*smoothstep(.0045,.003,length(vec2(abs(vB.x)-ab-.010,(fract(vB.y/.040)-.5)*.040)));cc*=1.-.9*fu;}`;
  /* couro acolchoado do chefe: costura em losango; da besteira: gomos em pé */
  const costura=q===0?`{vec2 lz=vec2(atan(vB.x,vB.z)*.17,vB.y);lz=vec2(lz.x+lz.y,lz.x-lz.y)/.066;vec2 fz=abs(fract(lz)-.5);float co=max(fz.x,fz.y);gH+=.0052*(1.-smoothstep(.30,.5,co));cc*=mix(1.12,.60,smoothstep(.44,.495,co));}`:q===2?`{float gz=abs(fract(atan(vB.x,vB.z)*.17/.030)-.5);gH+=.0045*(1.-smoothstep(.25,.5,gz));cc*=mix(1.1,.62,smoothstep(.42,.495,gz));}`:'';
  const mascara=q===1?.04:.0;
  return{fio:K.fio,couro:K.couro,corda:K.corda,placa:K.placa,latao:K.latao,madeira:K.madeira,anel:K.anel,
    tunica:roupa('tunica','feltro',{ganho:.60,cor:W.tu,sat:.15,e:.32,y0:[.745,.720,.700][q],br:PULSO}),
    gibao:roupa('gibao','couro',{ganho:.72,cor:W.gi,sat:.45,e:.24,rel:1.5,y0:[.800,.840,.790][q],velho:.55,ro:.56,cod:costura+`cc*=mix(1.25,.6,smoothstep(.35,.7,n4));gRu=mix(.44,.74,n2);`+frente}),
    calca:roupa('calca','feltro',{ganho:.44,cor:W.ca,sat:.15,e:.34}),
    gola:roupa('gola','canhamo',{ganho:.62,cor:W.go,sat:.2,e:.24,y0:[1.285,1.315,1.250][q],velho:.6,br:-.765}),
    capuz:roupa('capuz','feltro',{ganho:.60,cor:W.cp,sat:.15,e:.30,velho:.55,cod:`if(vB.z>.030&&length(vec2(vB.x/(.062+.004*rz),(vB.y-1.612)/.082))<1.)discard;`}),
    /* pano do rosto ou da cabeça: trama à vista, úmido onde respira */
    pano:roupa('pano','linho',{ganho:.74,cor:W.pa,sat:.25,e:.13,rel:1.8,velho:.4,cod:q===1?`cc*=mix(1.,.72,smoothstep(.55,.72,mn(vB*18.)));`:`float um=exp(-pow(length(vec2(vB.x/.030,(vB.y-1.585)/.024)),2.))*smoothstep(.03,.08,vB.z);cc*=1.-.42*um;`}),
    trapo:fita('trapo','canhamo',q===0?[.52,.44,.38]:q===1?[.70,.62,.46]:[.46,.50,.48],{ganho:.62}),
    rede:liso('rede',`{float to=sin(vB.y*900.+vB.x*500.)*.5+.5;cc=mix(vec3(.085,.062,.038),vec3(.19,.15,.10),mn(vB*60.))*vC.x*(.7+.4*to);cc*=.4+.6*vC.y;gRu=.85;}`),
    cabo:pau('cabo',[.085,.048,.024],[.24,.155,.085]),besta:pau('besta',[.048,.026,.014],[.145,.078,.040]),
    pena:liso('pena',`{cc=mix(vec3(.20,.18,.15),vec3(.075,.068,.06),smoothstep(.45,.62,mn(vB*60.)))*vC.x;cc*=.8+.3*sin(vE.x*110.+vE.y*24.);gRu=.8;}`),
    pelo:liso('pelo',`{cc=mix(${v3(W.cb.slice(0,3))},${v3(W.cb.slice(3))},smoothstep(.50,.85,mn(vB*290.)))*vC.x*.75;gRu=.90;}`),
    bota:junta(mt('bota','couro',{e:.26,ganho:[.34,.48,.32][q],sat:.6,rel:1.3,modo:'couro'}),`{cc=mix(cc,cc*vec3(.5,.45,.38),smoothstep(.4,.7,n2));cc*=mix(.5,1.1,vC.y);gRu=.56;gH+=.0010*n4;}`+barro),
    /* rosto: noite mal dormida, fuligem em volta do olho, cicatriz no redeiro */
    pele:junta(mt('pele','couro',{e:.05,ganho:1,sat:0,rel:.22}),`{vec3 fo=texture2D(uFo,vE.xy).rgb;float fh=texture2D(uFo,vE.xy,-1.).g;cc=fo*${v3(W.pe)};float ro=step(1.50,vB.y)*smoothstep(.02,.07,vB.z);vec3 oa=${v3(olhos[0])};
      float fc=exp(-pow(length(vec2((abs(vB.x)-.040)/.022,(vB.y-oa.y+.034)/.018)),2.))+exp(-pow(length(vec2(vB.x/.014,(vB.y-oa.y+.040)/.016)),2.));cc=mix(cc,cc*vec3(1.12,.80,.72),clamp(fc,0.,1.)*ro*.40);
      float fl=exp(-pow(length(vec2((abs(vB.x)-oa.x)/.030,(vB.y-oa.y+.004)/${q===1?'.012':'.017'})),4.))*ro;cc=mix(cc,cc*vec3(.20,.18,.17)+vec3(.010),fl*${q===1?'.35':'.82'}*(.55+.7*n4));
      ${q===1?`float ci=abs(vB.x-.036-.30*(vB.y-oa.y+.030)+.003*sin(vB.y*300.));ci=smoothstep(.0032,.0010,ci)*step(oa.y-.058,vB.y)*step(vB.y,oa.y+.040)*step(.0,vB.x)*ro;cc=mix(cc,vec3(.42,.24,.19),ci*.8);gH-=ci*.0012;float bq=smoothstep(oa.y-.040,oa.y-.056,vB.y-abs(vB.x)*.25)*smoothstep(1.500,1.530,vB.y)*smoothstep(-.02,.03,vB.z);cc=mix(cc,vec3(.095,.062,.042),bq*.45);`:''}
      ${q===2?`float ca=smoothstep(.0,.012,vB.y-(oa.y+.050-.030*smoothstep(.055,.075,abs(vB.x))-.115*smoothstep(.022,-.055,vB.z)))*step(1.5,vB.y);cc=mix(cc,vec3(.050,.030,.020),ca*.92);`:''}
      float su=smoothstep(.40,.85,(1.-vC.y)*.9+n4*.25);cc=mix(cc,cc*vec3(.42,.34,.27),su*.7);cc=mix(cc,cc*vec3(.60,.53,.44),smoothstep(.52,.70,n2*.6+n4*.4)*.6);gRu=mix(.42,.60,n4);gH+=.0008*(fh-.4)+.00028*mn(vB*vec3(260.));}`,{uni:{uFo:{value:TX.gente}},topo:'uniform sampler2D uFo;'}),
    olho:junta(mt('olho','couro',{e:.12,ganho:1,sat:0,rel:0}),`{vec3 oc=vB.x>0.?${v3(olhos[0])}:${v3(olhos[1])};float r=length((vB-oc).xy);cc=mix(vec3(.52,.49,.45),vec3(.42,.20,.15),smoothstep(.007,.013,r)*.5);cc=mix(cc,${v3([[.13,.075,.035],[.10,.12,.09],[.12,.15,.17]][q])}*(.6+.9*mn(vB*900.)),smoothstep(.0064,.0056,r));cc=mix(cc,vec3(.006),smoothstep(.0030,.0024,r));cc*=mix(.35,1.,smoothstep(oc.y+.007,oc.y+.002,vB.y));gRu=.08;}`)};};
