/* Superfícies do ogro: pele de gente esticada demais, com estria, veia e calo; barro nos pés; couro cru, saco, corda, madeira velha e ferro de porteira. */
import {material} from '../../chefes/corpo.js';import {junta} from '../superficies.js';
const lodo=`{float ba=smoothstep(.95,.05,vB.y+(n2-.5)*.7+(n4-.5)*.2);float gr=mn(vB*130.);cc=mix(cc,vec3(.050,.037,.024)*(.45+.6*n4+.4*gr),ba*.85);gRu=mix(gRu,mix(.45,.90,n2),ba);gH+=ba*(.0018*n4+.0006*gr);}`;
/* a mesma carne no corpo e no rosto; o rosto é mais claro e mais fino: é a única parte que ainda é de homem */
const carne=ro=>`{float fi=mn(vB*70.),po=mn(vB*190.),cl=mn(vB*2.3+1.),vv=1.-vC.y;
  vec3 es=mix(vec3(.150,.098,.070),vec3(.255,.180,.130),n2*.5+n4*.5),pa=mix(vec3(.300,.215,.165),vec3(.430,.320,.245),n4);
  cc=mix(es,pa,${ro?'.72':'smoothstep(.35,.70,cl*.6+n1*.4)*.55'});
  /* sangue parado no vão e na junta; roxo de quem carrega peso demais */
  cc=mix(cc,cc*vec3(.62,.38,.36),smoothstep(.18,.70,vv)*.80);cc=mix(cc,cc*vec3(.95,.62,.56),smoothstep(.52,.76,mn(vB*4.1+7.))*.55);
  float ve=min(abs(mn(vB*vec3(9.,4.,9.)+3.)-.5),abs(mn(vB*vec3(21.,9.,21.)+9.)-.5)*1.6),vei=smoothstep(.050,.0,ve)*smoothstep(.45,.65,n2)*${ro?'.25':'1.'};cc=mix(cc,cc*vec3(.55,.58,.66),vei*.55);gH+=vei*.0016;
  ${ro?'':`/* estria: a pele não acompanhou o osso */float lt=smoothstep(.62,.80,mn(vB*vec3(34.,6.,34.)+n2*3.))*smoothstep(.48,.66,mn(vB*1.9+4.));cc=mix(cc,vec3(.42,.28,.24),lt*.45);gH-=lt*.0012;
  /* sujeira e cicatriz velha */float su=smoothstep(.50,.72,n3*.5+n4*.3+n1*.2);cc=mix(cc,cc*vec3(.42,.38,.33),su*.70);float ci=smoothstep(.022,.0,abs(mn(vB*vec3(3.,8.,3.)+21.)-.5))*smoothstep(.60,.72,n1);cc=mix(cc,vec3(.40,.25,.22),ci*.7);gH+=ci*.0014;`}
  cc*=mix(.74,1.10,smoothstep(.25,.7,fi));gRu=mix(.42,.68,n4*.6+fi*.4);gH+=${ro?'.0003*fi+.0002*po':'.0014*fi+.0005*po+.0012*n4'};}`;
export const materias=(TX,U)=>{const mt=(n,o)=>material('ogro-'+n,o),pe={c:TX['couro-c'],n:TX['couro-n'],e:.34,ganho:1,sat:0,rel:.5};
  return{pele:junta(mt('pele',pe),carne(0)+lodo),rosto:junta(mt('rosto',{...pe,e:.16,rel:.15}),carne(1)),
    olho:junta(mt('olho',{...pe,rel:0}),`{vec2 q=abs(vB.x)>.0?vec2(abs(vB.x)-.0315,vB.y-3.250):vec2(0.);float r=length(q);cc=mix(vec3(.46,.40,.33),vec3(.34,.12,.09),smoothstep(.006,.014,r)*.6);cc=mix(cc,vec3(.13,.10,.055),smoothstep(.0068,.0058,r));cc=mix(cc,vec3(.004),smoothstep(.0032,.0026,r));gRu=.06;gH=0.;}`),
    couro:junta(mt('couro',{c:TX['couro-c'],n:TX['couro-n'],e:.45,ganho:.55,sat:.6,rel:1.3}),`{cc*=mix(vec3(.55,.42,.32),vec3(1.05,.86,.66),n2);cc=mix(cc,cc*.35,smoothstep(.55,.75,n4)*.6);gRu=mix(.55,.85,n4);}`+lodo),
    saco:junta(mt('saco',{c:TX['canhamo-c'],n:TX['canhamo-n'],e:.30,ganho:.55,sat:.6,rel:1.5}),`{cc*=mix(vec3(.55,.48,.38),vec3(.95,.86,.70),n2);cc=mix(cc,cc*vec3(.30,.25,.20),smoothstep(.50,.72,n4*.6+n1*.4)*.75);gRu=.95;}`+lodo),
    corda:mt('corda',{c:TX['canhamo-c'],n:TX['canhamo-n'],e:.10,ganho:.42,sat:.6,rel:1.4}),viga:mt('viga',{c:TX['viga-c'],n:TX['viga-n'],e:.75,ganho:.34,sat:.45,rel:1.5}),
    ferro:junta(mt('ferro',{c:TX['couro-c'],n:TX['couro-n'],e:.18,ganho:1,sat:0,rel:.7}),`{float fe=smoothstep(.35,.65,n4*.6+n2*.4);cc=mix(vec3(.050,.046,.043),vec3(.190,.075,.028),fe);gRu=mix(.45,.90,fe);gH+=.0010*fe*n4;}`),
    ouro:junta(mt('ouro',{c:TX['couro-c'],n:TX['couro-n'],e:.1,ganho:1,sat:0,rel:.1}),`{cc=vec3(.78,.50,.16)*(.7+.4*n4);gRu=.24;}`),
    unha:junta(mt('unha',{c:TX['couro-c'],n:TX['couro-n'],e:.1,ganho:1,sat:0,rel:.1}),`{cc=mix(vec3(.12,.085,.050),vec3(.34,.26,.16),n4);gRu=.42;}`),
    cabelo:mt('cabelo',{c:TX['couro-c'],n:TX['couro-n'],e:.1,ganho:.16,sat:.4,rel:.2})};};
