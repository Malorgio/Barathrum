/* Superfícies do que anda na névoa: pele de defunto esticada até o osso, tambor translúcido, barro de charco, limo nas costas. */
import {material} from '../../chefes/corpo.js';import {junta} from '../superficies.js';
export const tam={value:0};
export const materias=(TX,U)=>{const mt=(n,o)=>material('nev-'+n,o),lodo=`{float ba=smoothstep(1.45,.15,vB.y+(n2-.5)*1.1+(n4-.5)*.25),gr=mn(vB*140.);cc=mix(cc,vec3(.040,.031,.022)*(.45+.6*n4+.4*gr),ba*.90);gRu=mix(gRu,mix(.25,.70,n2),ba);gH+=ba*(.0020*n4+.0006*gr);}`;
  const pele=junta(mt('pele',{c:TX['couro-c'],n:TX['couro-n'],e:.30,ganho:1,sat:0,rel:.55}),`{float ma=smoothstep(.40,.68,n1*.35+n2*.40+n3*.30),fi=mn(vB*vec3(70.,7.,70.)),po=mn(vB*210.);
    cc=mix(vec3(.265,.232,.185),vec3(.40,.365,.300),lu*1.5+.35*n4);cc=mix(cc,cc*vec3(.62,.52,.50),ma*.60);cc=mix(cc,cc*vec3(.76,.80,.62),smoothstep(.55,.80,n3)*.6);
    /* osso por baixo clareia a pele; no vão, roxo de sangue parado */
    float vv=1.-vC.y;cc=mix(cc,cc*vec3(.50,.36,.36),smoothstep(.22,.75,vv)*.85);cc*=mix(1.12,.85,fi*.8);
    float ve=min(abs(mn(vB*vec3(13.,5.,13.)+3.)-.5),abs(mn(vB*vec3(29.,11.,29.)+9.)-.5)*1.7);float vei=smoothstep(.10,.0,ve)*smoothstep(.42,.70,n2);vei*=vei;cc=mix(cc,cc*vec3(.50,.49,.56),vei*.30);gH+=vei*.0005;
    /* dobra seca, atravessada no membro */
    float dq=smoothstep(.55,.85,mn(vB*vec3(9.,47.,9.)+vec3(0.,n2*9.+n4*2.,0.)))*smoothstep(.45,.65,n2);gH-=.0007*dq;cc*=1.-.14*dq;
    gRu=mix(.46,.74,lu+.3*n4);gH+=.0016*fi+.0005*po+.0010*n4;
    /* limo e líquen onde a chuva assenta */
    float li=smoothstep(.15,.80,nw.y)*step(4.2,vB.y)*smoothstep(.38,.60,n2*.5+n4*.3+n1*.3);cc=mix(cc,mix(vec3(.060,.072,.030),vec3(.155,.160,.105),mn(vB*60.)),li*.80);gRu=mix(gRu,.92,li);gH+=li*.0030*mn(vB*90.);
    /* tambor: fino, amarelado, com veia grossa; escurece com o vazio atrás */
    float tb=vC.z,ra=length((vB.xy-vec2(0.,4.825))/vec2(.112,.160)),vt=min(abs(mn(vB*26.+2.)-.5),abs(mn(vB*55.+8.)-.5)*1.8);vec3 ct=mix(vec3(.120,.060,.045),vec3(.40,.285,.190),smoothstep(.1,1.,ra));ct=mix(ct,vec3(.085,.026,.030),smoothstep(.05,.0,vt)*.75);cc=mix(cc,ct*(.8+.4*n4),tb);gRu=mix(gRu,.24,tb);}`+lodo,{uni:{uTam:tam,uT:U.t}});
  const f=pele.onBeforeCompile;pele.onBeforeCompile=s=>{f(s);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float uTam,uT;').replace('#include <begin_vertex>','#include <begin_vertex>\n{float r=length((position.xy-vec2(0.,4.825))/vec2(.112,.160));transformed+=normal*aC.z*uTam*(.010*cos(r*9.-uT*61.)+.004*sin(uT*113.));}');};const k=pele.customProgramCacheKey;pele.customProgramCacheKey=()=>k()+'tb';
  return{pele,viga:mt('haste',{c:TX['viga-c'],n:TX['viga-n'],e:.5,ganho:.30,sat:.4,rel:1.4})};};
