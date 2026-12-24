/* Superfícies do Vazio: ferro comido, malha podre, pele de afogado, osso, pano encharcado, lodo. */
import {material} from '../../chefes/corpo.js';import {THREE} from '../../ferrugal/trecho/kit.js';
import {junta,aco,sarja,elos} from '../superficies.js';
/* o charco marca até a cintura: molhado, verde e com barro nos pés */
const lodo=(k=1)=>`{float al=smoothstep(1.02,.62,vB.y+(n2-.5)*.34+(n4-.5)*.10),ve=smoothstep(.46,.72,n1*.45+n2*.30+n4*.30)*al,ba=smoothstep(.46,.04,vB.y+(n2-.5)*.34+(n4-.5)*.14),gr=mn(vB*150.);
  cc*=mix(1.,.62,al);cc=mix(cc,vec3(.052,.066,.022)*(.45+.8*n4),ve*${(.72*k).toFixed(2)});gMe*=1.-ve*.8;gRu=mix(gRu,.34,al*.75);cc=mix(cc,vec3(.050,.037,.025)*(.4+.6*n4+.4*gr),ba*.92);gMe*=1.-ba;gRu=mix(gRu,mix(.24,.62,n2),ba);gH+=ba*(.0016*n4+.0005*gr)+ve*.0006*gr;}`;
/* a borda some primeiro: a chapa é comida de fora para dentro e abre furo */
const come=`float ro=n2*.42+n4*.38+mn(vB*61.)*.20;if(vE.x<.030*pow(ro,1.6)*1.5||ro>.735)discard;float fi=min(smoothstep(.0,.012,vE.x-.030*pow(ro,1.6)*1.5),smoothstep(.735,.690,ro));`;
const ferro=`{${come}vec3 mk=tp(tC,pt,w3),mg=tp(tC,pt*.31+.37,w3);float oc=1.-vC.y,ox=n1*.26+n2*.30+n4*.22+max(mk.g,mg.g)*.30+oc*.35+(1.-fi)*.30,es=mn(vB*vec3(75.,5.,75.)),la=smoothstep(.44,.52,mn(vB*41.)*.6+mn(vB*88.)*.4);
  vec3 fe=mix(vec3(.040,.024,.018),vec3(.135,.058,.026),smoothstep(.30,.62,ox));fe=mix(fe,vec3(.255,.098,.030),smoothstep(.55,.85,ox*.8+es*.30)*.85);fe*=.55+.75*mk.b;fe=mix(fe,fe*.45,la*.7);
  float br=smoothstep(.43,.30,ox)*(1.-la*.8);cc=mix(fe,mix(vec3(.105,.105,.110),vec3(.27,.265,.255),mk.r*.8+.2*n4),br)*vC.x;gRu=mix(.93-.18*es,.42,br);gMe=mix(.12,.95,br);gH+=la*.0009+(1.-fi)*.0007-max(mk.g,mg.g)*.0006;}`;
export const materias=TX=>{const[aC,aN]=aco(),[sC,sN]=sarja(),[eC,eN]=elos(),t=(a,b='c')=>TX[a+'-'+b],mt=(n,a,o)=>material('vaz-'+n,{c:t(a),n:t(a,'n'),...o});
  const pa=(n,cod=ferro,o={})=>junta(material('vaz-'+n,{c:aC,n:aN,e:.21,ganho:1,sat:1,rel:.7,metal:1,env:1,...o}),cod+lodo());
  const pano=(n,tinta,ganho,cod='')=>junta(material('vaz-'+n,{c:sC,n:sN,e:.095,ganho,sat:0,tinta,rel:.95,modo:'pano',sujo:0}),cod+lodo());
  const podre=`{float gs=smoothstep(.42,.72,n2*.55+n4*.45);cc*=mix(1.2,.45,gs);float fu=n2*.5+n4*.5;if(fu>.79)discard;cc*=smoothstep(.79,.72,fu)*.5+.5;gRu=.62;}`;
  const M={ferro:pa('ferro'),
    fio:pa('fio',`{vec3 mk=tp(tC,pt,w3);float es=mn(vB*vec3(300.,300.,18.)),ox=n2*.34+n4*.36+mk.g*.35+mn(vB*47.)*.16,br=smoothstep(.46,.34,ox);cc=mix(mix(vec3(.050,.028,.020),vec3(.20,.082,.030),smoothstep(.45,.78,ox+es*.12)),vec3(.24,.24,.235)*(.6+.6*es),br)*vC.x;gRu=mix(.88,.34,br);gMe=mix(.15,.95,br);gH+=.0007*smoothstep(.4,.6,mn(vB*66.));}`,{rel:.4}),
    anel:junta(material('vaz-anel',{c:eC,n:eN,e:.066,ganho:1,sat:0,rel:1.7,metal:1,env:1}),`{float bu=n1*.35+n2*.40+n4*.25;if(bu>.655)discard;float fu=smoothstep(.36,.60,n1*.45+n2*.35+n4*.25),ho=smoothstep(.05,.40,lu);cc=mix(vec3(.008,.007,.006),mix(vec3(.17,.165,.16),vec3(.150,.064,.028),fu)*(.55+.7*lu),ho);gRu=mix(.95,mix(.45,.86,fu),ho);gMe=ho*(1.-fu*.75);}`+lodo()),
    /* pele de afogado: cera cinzenta, mancha roxa onde o sangue assentou, veia escura, poro molhado */
    pele:junta(mt('pele','couro',{e:.13,ganho:1,sat:0,rel:.55}),`{float ma=smoothstep(.42,.68,n1*.35+n2*.40+n3*.30),po=mn(vB*210.),fp=mn(vB*95.);cc=mix(vec3(.335,.335,.290),vec3(.215,.225,.195),n2)*(.72+.5*lu);cc=mix(cc,vec3(.150,.098,.118),ma*.62);cc=mix(cc,vec3(.205,.200,.105),smoothstep(.60,.80,n3)*.40);
      float ve=abs(mn(vB*15.+3.)-.5);ve=min(ve,abs(mn(vB*31.+9.)-.5)*1.5);cc=mix(cc,vec3(.070,.078,.092),smoothstep(.075,.0,ve)*.42*smoothstep(.35,.6,n1));
      if(vB.y>1.50&&abs(vB.x)<.12){float ol=min(length((vB-vec3(.031,1.654,.108))*vec3(1.,1.15,.8)),length((vB-vec3(-.031,1.654,.108))*vec3(1.,1.15,.8)));cc=mix(cc,vec3(.060,.038,.042),smoothstep(.036,.014,ol)*.85);float bo=length((vB-vec3(0.,1.566,.108))*vec3(.62,1.25,.8));cc=mix(cc,vec3(.045,.018,.016),smoothstep(.034,.012,bo)*.9);}
      float su=smoothstep(.44,.70,n2*.4+n4*.35+(1.-vC.y)*.5);cc=mix(cc,vec3(.055,.043,.028),su*.72);gRu=mix(.40,.66,fp)+su*.12;{float ru=mn(vB*vec3(34.,62.,34.));gH+=.00026*fp+.00008*po+.0011*ru*ru;cc*=.80+.36*ru;}}`+lodo(.7)),
    carne:junta(mt('carne','couro',{e:.10,ganho:1,sat:0,rel:1.1}),`{cc=mix(vec3(.060,.030,.026),vec3(.115,.070,.052),n4*.6+lu*.5);cc=mix(cc,vec3(.040,.043,.022),smoothstep(.45,.7,n2));gRu=mix(.24,.55,n4);gH+=.0016*n4;}`+lodo()),
    osso:junta(mt('osso','couro',{e:.12,ganho:1,sat:0,rel:.35}),`{cc=mix(vec3(.36,.31,.205),vec3(.155,.115,.062),smoothstep(.35,.72,n2*.45+n4*.55));cc=mix(cc,vec3(.045,.033,.021),smoothstep(.55,.85,mn(vB*vec3(90.,90.,30.)))*.6);gRu=.46;}`+lodo(.8)),
    dente:junta(mt('dente','couro',{e:.12,ganho:1,sat:0,rel:.1}),`{cc=mix(vec3(.38,.30,.165),vec3(.10,.060,.030),mn(vB*150.));gRu=.30;}`),
    olho:junta(mt('olho','couro',{e:.12,ganho:1,sat:0,rel:0}),`{vec2 q=vec2(abs(vB.x)-.031,vB.y-1.652);cc=mix(vec3(.115,.105,.088),vec3(.27,.28,.25),smoothstep(.0080,.0020,length(q)));gRu=.10;}`),
    la:pano('la',[.80,.62,.42],.20,podre+`{float a=abs(fract(atan(vB.x,vB.z)*.16/.030)-.5)*2.;cc*=mix(1.1,.5,smoothstep(.75,1.,a));gH+=.003*sqrt(max(0.,1.-a*a));}`),pano:pano('pano',[.60,.56,.44],.15,podre),
    couro:junta(mt('couro','couro',{e:.22,ganho:.42,sat:.6,rel:1.4,modo:'couro'}),`{cc=mix(cc,cc*vec3(.5,.55,.4),smoothstep(.4,.7,n2));gRu=.50;gH+=.0012*n4;}`+lodo()),
    corda:mt('corda','canhamo',{e:.07,ganho:.34,sat:.4,rel:1.3,modo:'pano',sujo:0}),
    madeira:junta(mt('madeira','viga',{e:.55,ganho:.40,sat:.45,rel:1.6}),`{cc=mix(cc,vec3(.050,.058,.024),smoothstep(.50,.76,n2*.6+n4*.4)*.6);cc*=mix(1.2,.6,n3);gRu=.55;}`),
    cabelo:junta(mt('cabelo','feltro',{e:.2,ganho:.05,sat:.3,rel:.5}),`{cc=vec3(.022,.018,.013)*(.6+n4);gRu=.28;}`),
    alga:junta(mt('alga','feltro',{e:.2,ganho:.1,sat:.3,rel:.6}),`{cc=mix(vec3(.030,.044,.012),vec3(.075,.086,.024),n4);gRu=.24;}`),sarja:[sC,sN]};
  for(const n of['ferro','anel','la','pano'])M[n].side=THREE.DoubleSide;return M;};
