/* Materiais de Salmoura, calculados por peça e por posição no mundo. Paleta sóbria: alcatrão, prata de madeira velha, lodo, ferrugem. */
import{MATS}from'./kit.js';
const TAB=`vec3 p=vL*vec3(1.1,19.,19.)+vR*50.;float ve=fb(p),no=smoothstep(.70,.76,vn(vL*vec3(1.6,11.,11.)+vR*70.));`;
Object.assign(MATS,{
 /* parede de tábua alcatroada: brilho onde o alcatrão está grosso, prata onde o tempo comeu, escorrido */
 alcatrao:{r:.7,g:TAB+`float ga=smoothstep(.50,.70,fb(vP*.55+vR*2.)+.10*(vR-.5));vec3 pi=vec3(.030,.026,.023)*(.7+.8*ve),ve_=mix(vec3(.120,.110,.098),vec3(.270,.252,.222),ve);c=mix(pi,ve_,ga*.72);c=mix(c,mix(vec3(.16,.115,.075),vec3(.27,.20,.135),ve),step(.94,vR));float es=smoothstep(.55,.66,fb(vec3(vP.x*7.,vP.y*.35,vP.z*7.)));c=mix(c,vec3(.017,.014,.012),es*(1.-ga)*.8);c*=1.-.5*no;rg=mix(.46,.86,ga);H=ve*.006;linha(c,rg,vP);`},
 /* tábua de pisar: prata no meio, alcatrão nas pontas, molhada em poça */
 piso:{r:.8,g:TAB+`float g=smoothstep(1.35,.35,abs(vL.x));c=mix(vec3(.075,.067,.057),vec3(.30,.28,.245),clamp(ve*.75+g*.35-.10+.25*(vR-.5),0.,1.));c=mix(c,mix(vec3(.19,.135,.085),vec3(.31,.23,.15),ve),step(.95,vR));float mo=smoothstep(.50,.60,fb(vP*.9+20.));c*=mix(1.,.52,mo);rg=mix(.84,.26,mo);c*=1.-.45*no;H=ve*.006*(1.-mo*.7);`},
 viga:{r:.8,g:TAB+`c=mix(vec3(.050,.043,.036),vec3(.175,.155,.13),ve)*(.7+.6*vR);c*=1.-.4*no;H=ve*.007;linha(c,rg,vP);`},
 estaca:{r:.8,g:`float ve=fb(vec3(vP.x*13.,vP.y*.9,vP.z*13.)+vR*30.);c=mix(vec3(.040,.032,.026),vec3(.165,.14,.112),ve)*(.7+.6*vR);H=ve*.012;linha(c,rg,vP);`},
 /* junco: palha no veio da água do telhado; prata em cima, dourada onde foi trocada, musgo na sombra */
 junco:{r:1,g:`float fi=vn(vec3(vL.x*95.,vL.y*60.,vL.z*3.)+vR*40.),b=fb(vP*.6);c=mix(vec3(.105,.084,.058),vec3(.31,.255,.17),fi)*(.70+.5*vR);c=mix(c,vec3(.36,.28,.165)*(.6+.6*fi),smoothstep(.62,.72,fb(vP*.33+30.))*.6);float mu=smoothstep(.50,.66,fb(vP*.8+3.)+.10*(-vNW.z));c=mix(c,vec3(.085,.095,.042)*(.5+fi),mu*.60);H=fi*.012;`},
 /* telhinha chata de barro velho, quase ardósia, com líquen e sal */
 telhinha:{r:.86,g:`c=mix(vec3(.098,.078,.067),vec3(.165,.112,.086),vR);c=mix(c,vec3(.215,.128,.088),step(.96,vR));c=mix(c,vec3(.092,.086,.080),step(vR,.22));c*=.72+.5*fb(vP*4.+vR*30.);float li=smoothstep(.60,.70,fb(vP*3.1+vR*3.));c=mix(c,vec3(.29,.29,.22),li*.55);float mu=smoothstep(.55,.70,fb(vP*.7+8.));c=mix(c,vec3(.072,.082,.038),mu*.55);H=vn(vP*30.)*.003;`},
 ardosia:{r:.62,g:`c=mix(vec3(.074,.078,.084),vec3(.128,.132,.136),vR);c=mix(c,vec3(.125,.108,.092),step(.95,vR));c*=.74+.5*fb(vP*4.+vR*30.);c=mix(c,vec3(.25,.255,.20),smoothstep(.62,.72,fb(vP*2.7))*.5);H=vn(vP*24.)*.003;rg=mix(.5,.85,vR);`},
 /* cantaria de cais: bloco irregular, junta funda, linha d'água */
 cais:{r:.9,g:`vec2 q=SQ+.03*vec2(vn(vP*3.),vn(vP*3.+9.));vec4 f=fiada(q,.78,.36,.035,.55);float k=h1(f.xy);c=mix(vec3(.155,.148,.135),vec3(.33,.31,.275),k);c=mix(c,vec3(.27,.215,.165),step(.84,k));c*=.62+.72*fb(vP*3.3+k*9.);c=mix(c*.30,c,f.z);H=f.z*.035+fb(vP*6.)*.02;linha(c,rg,vP);`},
 rocha:{r:.9,g:`float ve=fb(vP*4.+vR*30.);c=mix(vec3(.125,.120,.108),vec3(.30,.283,.25),clamp(vR*.8+.25*ve,0.,1.))*(.6+.7*ve);c=mix(c,vec3(.26,.27,.20),smoothstep(.60,.70,fb(vP*3.3+4.))*.4);H=ve*.02+vn(vP*22.)*.004;linha(c,rg,vP);`},
 laje:{r:.8,g:`vec2 q=vP.xz*.95+.12*vec2(fb(vP*1.3),fb(vP*1.3+7.));vec4 f=fiada(q,.95,.62,.04,.5);float k=h1(f.xy);c=mix(vec3(.17,.163,.15),vec3(.31,.295,.265),k)*(.66+.6*fb(vP*3.));c=mix(vec3(.065,.07,.04),c,f.z);float mo=smoothstep(.50,.60,fb(vP*.8));c*=mix(1.,.6,mo);rg=mix(.85,.3,mo);H=f.z*.02+vn(vP*14.)*.003;`},
 sal:{r:.6,g:`float a=fb(vP*2.2+vR*9.),b=vn(vP*42.);c=mix(vec3(.44,.42,.375),vec3(.74,.73,.69),a)*(.84+.24*b);c=mix(c,vec3(.33,.27,.20),smoothstep(.60,.75,fb(vP*1.2+5.))*.55);c*=mix(.62,1.,smoothstep(-.1,.5,vP.y-vB));H=a*.05+b*.008;`},
 /* lodo, capim de sal e caminho, pela altura sobre a água; vC.x = caminho, vC.y = salina */
 brejo:{r:1,cor:1,g:`float a=fb(vP*.30),b=fb(vP*2.1),h=vP.y;vec3 lo=mix(vec3(.048,.042,.034),vec3(.098,.088,.070),b),ca=mix(vec3(.105,.10,.052),vec3(.205,.175,.095),smoothstep(.35,.65,fb(vP*1.1)));ca=mix(ca,vec3(.155,.095,.065),smoothstep(.60,.70,fb(vP*.23+9.))*.6);float t=smoothstep(.22,.80,h+.7*(a-.5));c=mix(lo,ca*(.6+.7*b),t);c=mix(c,vec3(.15,.125,.095)*(.65+.6*b),vC.x);c=mix(c,mix(vec3(.10,.088,.068),vec3(.36,.345,.31),smoothstep(.56,.74,fb(vP*2.7))*.75)*(.7+.5*b),vC.y);rg=mix(.30,1.,smoothstep(.08,.45,h));H=b*.07+vn(vP*9.)*.012;`},
 folha:{r:.95,g:`c=mix(vec3(.085,.085,.035),vec3(.27,.225,.115),clamp(vR*.8+.25*vn(vP*3.),0.,1.));c*=mix(.42,1.15,smoothstep(0.,2.0,vP.y-vB));H=0.;`},
 rede:{r:1,cor:1,g:`vec2 w=vU*1.;w+=.25*vec2(vn(vP*2.3),vn(vP*2.3+5.));vec2 g=abs(fract(vec2(w.x+w.y,w.x-w.y))-.5);if(min(g.x,g.y)>.05)discard;c=vC*(.6+.7*vn(vP*12.));H=0.;`},
 lona:{r:.95,cor:1,g:`float tr=sin(vU.x*900.)*sin(vU.y*900.);float ma=fb(vP*1.1+vR*9.);c=vC*(.58+.65*ma)*(.95+.05*tr);c=mix(c,c*vec3(.42,.42,.36),smoothstep(.52,.68,fb(vP*vec3(2.,.6,2.)+5.))*.7);H=fb(vP*3.)*.01;`},
 casco:{r:.62,cor:1,g:`float ve=fb(vec3(vU.x*2.2,vU.y*46.,vR*40.));c=vC*(.50+.9*ve);float ga=smoothstep(.52,.66,fb(vP*2.1+vR*7.));c=mix(c,vec3(.20,.18,.15)*(.6+.7*ve),ga*.5);H=ve*.004;`},
 cordame:{r:1,g:`float t=sin(vL.x*150.+atan(vNW.y,vNW.z)*2.);c=mix(vec3(.12,.095,.063),vec3(.29,.24,.165),.5+.5*t)*(.7+.6*vR);H=t*.004;`},
 peixe:{r:.28,g:`float d=smoothstep(-.5,.7,vNW.y);c=mix(vec3(.40,.41,.40),vec3(.075,.092,.105),d)*(.75+.5*vR);c*=.8+.4*vn(vP*60.);H=vn(vP*90.)*.0015;`},
 gelo:{r:.22,g:`c=mix(vec3(.36,.42,.45),vec3(.66,.70,.71),vR)*(.8+.4*fb(vP*14.));H=vn(vP*25.)*.012;`},
 pena:{r:.9,g:`c=mix(vec3(.60,.60,.58),vec3(.20,.215,.23),smoothstep(.25,.75,vNW.y+.3*(vR-.5)));H=0.;`},
 pelo:{r:1,g:`c=mix(vec3(.055,.048,.042),vec3(.20,.125,.07),step(.5,vR))*(.6+.8*vn(vP*vec3(60.,14.,60.)));H=vn(vP*70.)*.003;`},
 longe:{r:1,g:`float a=fb(vP*.03);c=mix(vec3(.075,.08,.048),vec3(.14,.125,.075),a)*(.6+.8*fb(vP*.15));H=0.;`},
});
