/* Materiais que só a cidade inteira usa. Somam-se aos do trecho; as fotos são as mesmas (Poly Haven, CC0). */
import{MATS}from'../trecho/kit.js';
const PED=(n,cor)=>`vec3 ao=abs(vNO);vec2 q=ao.y>.7?vL.xz:(ao.x>.7?vL.zy:vL.xy);float co=floor(q.y/.33),bx=q.x/.92+.5*mod(co,2.)+.13*h1(vec2(co,3.)),bi=floor(bx),RR=h1(vec2(bi+7.,co+vR*31.));vec2 f=vec2(fract(bx)-.5,fract(q.y/.33)-.5);float junta=max(smoothstep(.462,.492,abs(f.x)),smoothstep(.42,.48,abs(f.y)));
  vec2 uc=vec2(q.x*.42,q.y*.27),gx=dFdx(uc),gy=dFdy(uc),ut=vec2(q.x*.42+RR*7.,(floor(RR*9.99)+.5)*.1008+f.y*.33*.27);vec3 ph=textureGrad(t_seaworn_stone_tiles_c,ut,gx,gy).rgb;NT=textureGrad(t_seaworn_stone_tiles_n,ut,gx,gy).xyz*2.-1.;float pr=textureGrad(t_seaworn_stone_tiles_r,ut,gx,gy).g,ve=lum(ph)/lum(m_seaworn_stone_tiles);vec3 pn=ph/m_seaworn_stone_tiles;UVT=uc;NK=1.2;
  ${cor}`;
const COR=`c=mix(vec3(.135,.128,.115),vec3(.265,.248,.218),fract(RR*7.))*mix(vec3(ve),pn,.5)*(.55+.45*ve);c=mix(c,c*vec3(1.1,.86,.66),step(.82,fract(RR*23.)));c*=.60+.7*fb(vP*.9);rg=.62+.3*pr;
  float es=smoothstep(.52,.70,fb(vec3(vP.x*2.2,vP.y*.35,vP.z*2.2)+3.));c*=1.-.42*es;vec3 mo=texture2D(t_moss_wood_c,vec2(vP.x+vP.z,vP.y)*.85).rgb;float ml=lum(mo)/lum(m_moss_wood),w=vP.y+.3*(fb(vP*vec3(2.,.8,2.))-.5);c*=mix(.45,1.,smoothstep(.10,.75,w));rg=mix(.32,rg,smoothstep(.14,.6,w));float al=smoothstep(.42,.10,w)*(.5+.5*ml);c=mix(c,vec3(.040,.046,.022)*(.35+.75*ml),clamp(al,0.,.94));
  c=mix(c,vec3(.42,.41,.38)*(.7+.3*vn(vP*40.)),smoothstep(.36,.5,w)*smoothstep(.95,.55,w)*smoothstep(.48,.68,fb(vP*5.))*.45);
  c*=1.-.72*junta;H=(ve-1.)*.004-junta*.018;`;
Object.assign(MATS,{
 /* reboco de barro e cal da coifa, com fuligem que sobe; couro engraxado */
 cal:{dupla:1,g:`float ve=.75+.5*fb(vP*5.),tr_=smoothstep(.56,.70,fb(vP*4.+9.)+.15*vn(vP*22.));c=mix(vec3(.27,.245,.205),vec3(.36,.335,.29),fb(vP*2.3))*ve;c=mix(c,vec3(.12,.088,.06)*ve,tr_*.7);float fu=smoothstep(.75,.15,vU.y+.35*(fb(vP*3.)-.5));c*=(1.-.45*fu)*(.86+.28*vn(vP*38.));rg=.97;H=fb(vP*11.)*.010-tr_*.005+vn(vP*46.)*.002;`},
 /* esteira de junco trançado */
 esteira:{g:`vec2 q=vU*vec2(38.,38.);float t=mod(floor(q.x)+floor(q.y*.5),2.);vec2 f=fract(vec2(q.x,q.y*.5))-.5;float s=t>.5?abs(f.x):abs(f.y);c=mix(vec3(.115,.095,.062),vec3(.215,.180,.120),fract(sin(dot(floor(vec2(q.x,q.y*.5)),vec2(12.9,78.2)))*437.))*(1.-.75*s)*(.75+.5*fb(vP*4.));H=-s*.006;rg=.95;`},
 couro:{r:.55,g:`c=vec3(.050,.032,.020)*(.6+.9*fb(vP*14.));rg=.45+.3*fb(vP*9.);H=vn(vP*60.)*.0015;`},
 /* parede de cantaria em painel (médio e longe): as mesmas fiadas, contadas no material */
 caisP:{dupla:1,t:['seaworn_stone_tiles_c','seaworn_stone_tiles_n','seaworn_stone_tiles_r','moss_wood_c'],g:PED('',COR)},
 barro:{g:`float RR=vR,an=sin(vP.y*260.);c=mix(vec3(.150,.082,.050),vec3(.225,.135,.085),fract(RR*7.))*(.70+.5*fb(vP*9.));c=mix(c,vec3(.040,.034,.030),smoothstep(.52,.68,fb(vP*5.+RR*9.))*.8);rg=.72;H=an*.0004+vn(vP*70.)*.0006;`},
 gelo:{r:.22,g:`c=mix(vec3(.30,.35,.37),vec3(.56,.60,.61),vR)*(.8+.4*fb(vP*14.));H=vn(vP*25.)*.012;`},
 pelo:{r:1,g:`c=mix(vec3(.055,.048,.042),vec3(.20,.125,.07),step(.5,vR))*(.6+.8*vn(vP*vec3(60.,14.,60.)));H=vn(vP*70.)*.003;`},
 bronze:{m:.85,dupla:1,g:`float v=smoothstep(.40,.66,fb(vP*vec3(5.,1.6,5.)));c=mix(vec3(.21,.145,.065),vec3(.085,.135,.105)*(.7+.6*vn(vP*30.)),v*.8);rg=mix(.34,.85,v);mt=mix(.9,.15,v);H=vn(vP*24.)*.002;`},
 /* fundo do tanque: lodo alisado a rodo, com crosta branca onde já secou (vC.y = quanto secou) */
 tanque:{t:['brown_mud_03_c','brown_mud_03_n','brown_mud_03_r'],g:`vec2 uc=vP.xz*.38;vec3 ph=texture2D(t_brown_mud_03_c,uc).rgb;NT=texture2D(t_brown_mud_03_n,uc).xyz*2.-1.;float pr=texture2D(t_brown_mud_03_r,uc).g,ve=lum(ph)/lum(m_brown_mud_03);UVT=uc;NK=.8;float ro=.5+.5*sin(vP.x*9.+2.*fb(vP*.8));c=vec3(.105,.088,.066)*(.45+.6*ve)*(.9+.1*ro);
   float cr=smoothstep(.62-.5*vC.y,.74-.35*vC.y,fb(vP*vec3(.9,1.,.9)+vR*7.)+.12*(ve-1.));vec3 sa=mix(vec3(.40,.38,.335),vec3(.66,.645,.60),fb(vP*4.))*(.85+.25*vn(vP*46.));c=mix(c,sa,cr*.9);rg=mix(.34+.3*pr,.75,cr);H=(ve-1.)*.006*(1.-cr)+cr*(.006+.004*vn(vP*30.));`},
});
