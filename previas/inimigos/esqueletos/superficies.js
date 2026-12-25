/* Superfícies dos esqueletos: o osso, o ferro e o pano do Vazio, mas secos. Quem os cobre é terra de cova, não lodo do charco. */
import {material} from '../../chefes/corpo.js';import {materias as doVazio} from '../vazio/superficies.js';
/* terra: sobe do pé, assenta no que olha para cima e fica nas frestas */
const terra=(k=1,m=1)=>`{float gr=mn(vB*150.),ba=smoothstep(.44,.0,vB.y+(n2-.5)*.46+(n4-.5)*.18),ci=smoothstep(.35,.95,vBN.y)*smoothstep(.42,.66,n1*.4+n2*.4+n4*.2),q=clamp(ba*${(.85*m).toFixed(2)}+ci*${(.62*k).toFixed(2)},0.,1.);
  cc=mix(cc,mix(vec3(.105,.078,.052),vec3(.070,.047,.030),n2)*(.55+.5*n4+.35*gr),q);gMe*=1.-q;gRu=mix(gRu,.96,q);gH+=q*(.0009*n4+.0004*gr);
  float li=smoothstep(.60,.74,n1*.5+mn(vB*23.)*.5)*smoothstep(.2,.8,vBN.y)*${(.5*k).toFixed(2)};cc=mix(cc,vec3(.105,.115,.070)*(.6+.8*gr),li);gMe*=1.-li;}`;
export const materias=TX=>doVazio(TX,{pre:'esq-',lodo:terra,osso:'vec3(.52,.46,.335),vec3(.235,.165,.092)',mais:({roupa,mt,junta,lodo,eC,eN,pre})=>({
  /* cota de malha no corte da roupa: barra comida, anel que abriu, ferrugem em mancha */
  malha:junta(material(pre+'malha',{c:eC,n:eN,e:.066,ganho:1,sat:0,rel:1.9,metal:1,env:1}),`{float an=atan(vB.x,vB.z),ti=mn(vec3(an*4.5,1.7,3.))*.6+mn(vec3(an*15.,4.,1.))*.4,rz=mn(vB*vec3(14.,14.,20.)+5.);if(vB.y<.63+.20*(ti-.45)||vE.z+.07*(rz-.5)<0.)discard;
    float bu=n1*.35+n2*.42+n4*.23;if(bu>.635)discard;float fu=smoothstep(.34,.60,n1*.45+n2*.35+n4*.25),ho=smoothstep(.05,.40,lu);if(ho<.12&&bu>.56)discard;cc=mix(vec3(.010,.008,.006),mix(vec3(.21,.20,.19),vec3(.175,.078,.034),fu)*(.55+.8*lu),ho)*(.72+.55*n3);gRu=mix(.95,mix(.42,.86,fu),ho);gMe=ho*(1.-fu*.75);
    float d1=1.-abs(mn(vec3(vB.x*26.,vB.y*6.,vB.z*26.))*2.-1.);cc*=.70+.5*d1;gH+=.004*d1*d1;}`+lodo(.5,.7)),
  camisa:roupa('camisa','canhamo',{ganho:1.15,cor:[.98,.90,.74],e:.34,y0:.70,tira:.22,furo:.705,manga:.33}),
  veste:roupa('veste','linho',{ganho:.40,cor:[.95,.36,.24],e:.30,y0:.56,tira:.30,furo:.70,manga:.26}),
  habito:roupa('habito','feltro',{ganho:.42,cor:[.86,.62,.44],e:.34,y0:.20,tira:.11,furo:.80}),
  capelo:roupa('capelo','feltro',{ganho:.42,cor:[.86,.62,.44],e:.30,y0:1.30,tira:.07,furo:.86,frente:.128}),
  palha:(()=>{const m=junta(mt('palha','canhamo',{e:.10,ganho:.75,sat:.7,tinta:[1,.80,.46],rel:1.5}),`{float r=length(vB.xz-vec2(0.,.01)),an=atan(vB.x,vB.z-.01),tr=mn(vec3(an*40.,r*90.,1.)),an2=abs(fract(r/.013+an*.16)-.5)*2.,be=mn(vec3(an*3.2,2.,1.))*.6+mn(vec3(an*19.,5.,1.))*.4;if(vB.y<1.735&&r>.245-.12*smoothstep(.45,.85,be)-.02*tr)discard;if(n2*.5+n4*.5>.74)discard;
    cc*=mix(.42,1.15,an2)*(.7+.6*tr);cc=mix(cc,cc*vec3(.45,.40,.34),smoothstep(.4,.7,n2));gRu=.9;gH+=.0016*an2+.0008*tr;}`+lodo(.6,.5));m.side=2;return m;})()})});
