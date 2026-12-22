/* Materiais do trecho: a cor e o relevo saem de foto (Poly Haven, CC0; ver docs/CREDITOS.md).
   A foto nunca é estendida sobre a parede: cada tábua, telha ou pedra lê um pedaço sorteado dela, no sentido do veio e sem pegar a junta fotografada.
   Por cima entram só marcas com causa: alcatrão que escorre, prata do sol, linha d'água com alga, sal onde a maré seca, poça. */
import{T,MATS,TEX,MED}from'./kit.js';
export const LISTA=['riet_01','reed_roof_03','roof_tiles_14','dark_wooden_planks','wood_planks_grey','rough_wood','moss_wood','seaworn_stone_tiles','brown_mud_03'];
export async function carrega(aniso=8){await Promise.all(LISTA.flatMap(n=>['c','n','r'].map(async k=>{const im=await createImageBitmap(await(await fetch(new URL(`tex/${n}_${k}.jpg`,import.meta.url))).blob(),{imageOrientation:'flipY'});const t=new T.Texture(im);t.flipY=false;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=aniso;if(k==='c'){t.colorSpace=T.SRGBColorSpace;const c=new OffscreenCanvas(32,32),x=c.getContext('2d');x.drawImage(im,0,0,32,32);const d=x.getImageData(0,0,32,32).data,m=[0,0,0];for(let i=0;i<d.length;i+=4)for(let q=0;q<3;q++)m[q]+=Math.pow(d[i+q]/255,2.2)/1024;MED[n]=new T.Vector3(...m);}t.needsUpdate=true;TEX[n+'_'+k]=t;})));}
const f3=n=>[n+'_c',n+'_n',n+'_r'];
/* lê a foto n: uc é a coordenada contínua (dá a derivada e o relevo), ut a sorteada */
const foto=(n,uc,ut,nk=1)=>`vec2 uc=${uc},gx=dFdx(uc),gy=dFdy(uc),ut=${ut};vec3 ph=textureGrad(t_${n}_c,ut,gx,gy).rgb;NT=textureGrad(t_${n}_n,ut,gx,gy).xyz*2.-1.;float pr=textureGrad(t_${n}_r,ut,gx,gy).g;float ve=lum(ph)/lum(m_${n});vec3 pn=ph/m_${n};UVT=uc;NK=${nk.toFixed(2)};H=0.;`;
/* peça de madeira em caixa unitária: LN ao longo, TV de través (m), TN de través (−.5 a .5) */
const PECA=`vec3 ao=abs(vNO);bool dy=ao.y>ao.z;float LN=vL.x,TV=dy?vL.z:vL.y,TN=dy?vO.z:vO.y,RR=vR,topo=step(.75,ao.x),junta=0.;`;
/* painel (níveis médio e longe): as mesmas tábuas, contadas no material */
const PAINEL=`float bi=floor(vU.x/.23),TN=fract(vU.x/.23)-.5,LN=vU.y,RR=h1(vec2(bi,vR*91.)),TV=vU.x,topo=0.,junta=smoothstep(.455,.495,abs(TN));`;
const ASSOALHO=`float bi=floor(vU.y/.235),TN=fract(vU.y/.235)-.5,LN=vU.x,RR=h1(vec2(bi,vR*91.)),TV=vU.y,topo=0.,junta=smoothstep(.45,.49,abs(TN));`;
const CABO=`float RR=vR,topo=step(.8,abs(vNO.y)),LN=vL.y,TV=vU.x*vS.x;`;
/* topo serrado: anéis e rachadura */
const TOPO=(s='vL.yz')=>`if(topo>.5){vec2 q=${s}+vec2(RR*.05,.03);float an=sin(length(q)*330.+2.*vn(vec3(q*40.,RR*9.)));c=mix(c,vec3(.085,.072,.058)*(.75+.3*an)*(.7+.6*vn(vec3(q*30.,1.))),.8);NK=0.;H=an*.0006;rg=.9;}`;
const LINHA=`{vec3 mo=texture2D(t_moss_wood_c,vec2(vP.x+vP.z,vP.y)*.85).rgb;float ml=lum(mo)/lum(m_moss_wood),w=vP.y+.26*(fb(vP*vec3(2.6,.9,2.6))-.5);
  float sa=smoothstep(.34,.46,w)*smoothstep(.80,.50,w)*smoothstep(.46,.66,fb(vP*6.)+.10*(ve-1.));c*=mix(.42,1.,smoothstep(.10,.66,w));rg=mix(.30,rg,smoothstep(.14,.58,w));
  float al=smoothstep(.34,.10,w)*(.55+.45*ml);c=mix(c,vec3(.040,.046,.022)*(.35+.75*ml),clamp(al,0.,.94));NK=mix(NK,.35,clamp(al,0.,1.));H+=al*ml*.006;c=mix(c,vec3(.46,.45,.42)*(.7+.3*vn(vP*50.)),sa*.50);H+=sa*.002;}`;
const DW=foto('dark_wooden_planks','vec2(LN*.5,TN*.092)','vec2(LN*.5+RR*13.7,1.-fila[int(RR*7.99)]+TN*.092)',.9);
const FILA=`float fila[8]=float[8](.108,.214,.324,.439,.555,.667,.777,.997);`;
const alc=(P,topo)=>P+FILA+DW+`float ga=smoothstep(.50,.80,fb(vP*.62+RR*2.4)+.16*(RR-.5)+.10*(ve-1.));
   vec3 pi=vec3(.0235,.0200,.0175)*(.35+.85*ve),pra=vec3(.215,.200,.176)*mix(vec3(ve),pn,.35)*(.62+.5*ve);c=mix(pi,pra,ga*.74);
   c=mix(c,vec3(.200,.150,.100)*mix(vec3(ve),pn,.6),step(.945,RR)*.85);
   float es=smoothstep(.54,.66,fb(vec3(vP.x*6.,vP.y*.30,vP.z*6.)));c=mix(c,vec3(.0135,.0112,.0095)*(.6+.4*ve),es*(1.-ga*.7)*.85);c*=.80+.4*RR;
   rg=mix(.40+.25*pr,.74+.2*pr,ga);rg=mix(rg,.33,es*(1.-ga)*.7);H=(ve-1.)*.0012;`+LINHA+(topo?TOPO():'')+`c*=1.-.86*junta;H-=junta*.006;`;
const pis=(P,topo)=>P+foto('wood_planks_grey','vec2(TN*.172,LN*.62)','vec2((floor(RR*4.99)+.5)*.2+TN*.172,LN*.62+RR*7.3)',1.1)+`float g=smoothstep(1.35,.30,abs(LN));
   vec3 al=vec3(.098,.087,.074)*(.4+.75*ve),pra=vec3(.265,.248,.218)*mix(vec3(ve),pn,.35);c=mix(al,pra,clamp(.34+g*.46+.42*(RR-.5)+.25*(ve-1.),0.,1.));c=mix(c,vec3(.245,.180,.118)*mix(vec3(ve),pn,.5),step(.955,RR)*.8);
   float mo=smoothstep(.50,.60,fb(vP*.85+20.)+.05*(1.-ve));c*=mix(1.,.62,mo);rg=mix(.62+.3*pr,.22,mo*.9);NK*=1.-mo*.55;H=(ve-1.)*.0012*(1.-mo);`+(topo?TOPO():'')+`c*=1.-.93*junta;H-=junta*.008;`;
const RW=`vec2(TV*1.75+RR*5.3,LN*.80+RR*9.1)`;
const TELHA=(P)=>P+foto('roof_tiles_14','vec2(tx*.0535,tz*.066)','vec2(.018+.0625*(floor(RR*15.99)+.5)+tx*.0535,1.-(.030+.0770*(floor(fract(RR*37.)*12.99)+.5))+tz*.066)',1.)+`
   vec3 b=mix(vec3(lum(ph)),ph,.72);c=b*mix(.55,1.05,fract(RR*17.));c=mix(c,c*vec3(1.25,.92,.75),step(.93,fract(RR*53.)));c=mix(c,c*vec3(.62,.60,.60),step(fract(RR*29.),.16));
   float li=smoothstep(.60,.72,fb(vP*3.4+RR*3.))*smoothstep(.8,1.2,ve);c=mix(c,vec3(.235,.235,.185),li*.55);float sj=smoothstep(.42,.70,fb(vec3(vP.x*2.2,vP.y*.5,vP.z*2.2)));c*=mix(1.,.62,sj*.7);float mg=smoothstep(.48,.66,fb(vP*.8+5.)+.12*(-vNW.z)+.08*(ve-1.));c=mix(c,vec3(.058,.060,.032)*(.45+.7*ve),mg*.46);rg=.55+.4*pr;H=(ve-1.)*.0008+mg*.002;c*=1.-.8*junta;H-=junta*.01;`;
const JUN=`vec2 jc=vU/.62;`+foto('riet_01','vU','vU+vR*7.7',1.25)+`vec2 u2=vec2(jc.x*.5+vR*3.,.06+.58*abs(fract(jc.y*.26+vR)*2.-1.));vec3 p2=textureGrad(t_reed_roof_03_c,u2,vec2(dFdx(jc.x*.5),dFdx(jc.y*.30)),vec2(dFdy(jc.x*.5),dFdy(jc.y*.30))).rgb;float v2=lum(p2)/lum(m_reed_roof_03);
   float fi=vn(vec3(jc.x*110.,jc.y*4.,vR*40.));vec3 pra=vec3(.150,.132,.105)*(.25+.80*ve),pal=mix(vec3(lum(p2)),p2,.75)*.95*(.55+.5*ve);float no=smoothstep(.50,.66,fb(vP*.36+30.));c=mix(pra,pal,.28+.60*no)*(.70+.45*fi);
   float mu=smoothstep(.50,.68,fb(vP*.75+3.)+.14*(-vNW.z)+.10*(ve-1.));c=mix(c,vec3(.066,.076,.032)*(.35+.8*ve),mu*.62);float cs=smoothstep(.50,.70,fb(vec3(vP.x*1.8,vP.y*.35,vP.z*1.8)+9.));c*=1.-.38*cs;c*=smoothstep(-.1,.45,vNW.y)*.45+.55;rg=.95;H=(ve-1.)*.006+fi*.002;`;
Object.assign(MATS,{
 alcatrao:{t:[...f3('dark_wooden_planks'),'moss_wood_c'],g:alc(PECA,1)},
 alcatraoP:{dupla:1,t:[...f3('dark_wooden_planks'),'moss_wood_c'],g:alc(PAINEL,0)},
 piso:{t:f3('wood_planks_grey'),g:pis(PECA,1)},pisoP:{t:f3('wood_planks_grey'),g:pis(ASSOALHO,0)},
 viga:{t:[...f3('rough_wood'),'moss_wood_c'],g:PECA+foto('rough_wood','vec2(TV*1.75,LN*.80)',RW,1.1)+`c=mix(vec3(.058,.049,.041)*(.35+.85*ve),vec3(.180,.165,.142)*mix(vec3(ve),pn,.5),smoothstep(.40,.68,fb(vP*.8+RR*4.)+.2*(RR-.5)));rg=.60+.35*pr;H=(ve-1.)*.0018;`+LINHA+TOPO()},
 /* a mesma viga, longe da água: barco, corrimão, moldura */
 vigaS:{t:[...f3('rough_wood')],g:PECA+foto('rough_wood','vec2(TV*1.75,LN*.80)',RW,1.1)+`c=mix(vec3(.058,.049,.041)*(.35+.85*ve),vec3(.180,.165,.142)*mix(vec3(ve),pn,.5),smoothstep(.40,.68,fb(vP*.8+RR*4.)+.2*(RR-.5)));rg=.60+.35*pr;H=(ve-1.)*.0018;`+TOPO()},
 estaca:{t:[...f3('rough_wood'),'moss_wood_c'],g:CABO+foto('rough_wood','vec2(TV*1.5,LN*.80)','vec2(TV*1.5+RR*5.3,LN*.80+RR*9.1)',1.3)+`c=mix(vec3(.050,.041,.034)*(.30+.9*ve),vec3(.165,.148,.124)*mix(vec3(ve),pn,.5),smoothstep(.42,.70,fb(vP*.9+RR*4.)))*(.75+.4*RR);rg=.62+.33*pr;H=(ve-1.)*.004;`+LINHA+TOPO('vL.xz')},
 junco:{t:[...f3('riet_01'),'reed_roof_03_c'],g:JUN},
 telhinha:{t:f3('roof_tiles_14'),g:TELHA(`float RR=vR,tx=vO.x,tz=vO.z,junta=0.;`)},
 /* fiada inteira ou água inteira: as telhas são contadas no material */
 telhaP:{t:f3('roof_tiles_14'),g:TELHA(`float ln=vS.z>.6?floor(vL.z/.27):floor(vR*97.),xx=vL.x/.235+.5*mod(ln,2.),tx=fract(xx)-.5,tz=vS.z>.6?fract(vL.z/.27)-.5:vO.z,RR=h1(vec2(floor(xx)+3.,ln+vR*7.)),junta=max(smoothstep(.44,.49,abs(tx)),vS.z>.6?smoothstep(-.36,-.48,tz):0.);`)},
 /* cantaria: cada pedra lê uma fiada da foto */
 cais:{t:[...f3('seaworn_stone_tiles'),'moss_wood_c'],g:`vec3 ao=abs(vNO);vec2 q=ao.y>.7?vL.xz:(ao.x>.7?vL.zy:vL.xy);float hh=.5;float RR=vR;`+foto('seaworn_stone_tiles','vec2(q.x*.42,q.y*.27)','vec2(q.x*.42+RR*7.,(floor(RR*9.99)+.5)*.1008+q.y*.27)',1.3)+`c=mix(vec3(.135,.128,.115),vec3(.265,.248,.218),fract(RR*7.))*mix(vec3(ve),pn,.5)*(.55+.45*ve);c=mix(c,c*vec3(1.1,.86,.66),step(.82,fract(RR*23.)));c*=.60+.7*fb(vP*3.3+RR*9.);rg=.6+.35*pr;H=(ve-1.)*.004;`+LINHA},
 rocha:{t:[...f3('seaworn_stone_tiles'),'moss_wood_c'],g:`vec3 ao=abs(vNO);vec2 q=ao.y>.7?vL.xz:(ao.x>.7?vL.zy:vL.xy);float RR=fract(vR*13.7);`+foto('seaworn_stone_tiles','vec2(q.x*.36,q.y*.22)','vec2(q.x*.36+RR*7.,(floor(RR*9.99)+.5)*.1008+q.y*.22)',1.3)+`c=mix(vec3(.115,.108,.097),vec3(.250,.235,.208),RR)*mix(vec3(ve),pn,.5)*(.5+.5*ve)*(.65+.6*fb(vP*3.5));c=mix(c,vec3(.19,.195,.145),smoothstep(.60,.72,fb(vP*3.3+4.))*.4);rg=.6+.35*pr;H=(ve-1.)*.004;`+LINHA},
 /* lodo com palha caída, capim de sal acima da linha da água, barro pisado no caminho (vC.x) */
 brejo:{t:[...f3('brown_mud_03'),'riet_01_c'],g:foto('brown_mud_03','vP.xz*.38','vP.xz*.38',1.5)+`vec3 p3=texture2D(t_brown_mud_03_c,vP.zx*.083+.3).rgb;ve*=.35+.65*lum(p3)/lum(m_brown_mud_03);vec3 pl=texture2D(t_riet_01_c,vP.xz*.55).rgb;float vl=lum(pl)/lum(m_riet_01),h=vP.y,a=fb(vP*.30);
   vec3 lo=mix(vec3(ve),pn,.5)*vec3(.070,.060,.047)*(.35+.75*ve),ca=mix(vec3(.088,.084,.040),vec3(.185,.155,.088),smoothstep(.35,.65,fb(vP*1.1)))*(.25+.9*vl);ca=mix(ca,ca*vec3(1.1,.72,.55),smoothstep(.58,.70,fb(vP*.23+9.))*.7);
   float t=smoothstep(.20,.62,h+.55*(a-.5)+.14*(vl-1.));c=mix(lo,ca,t*(1.-vC.x));c=mix(c,vec3(.120,.098,.074)*(.4+.75*ve),vC.x);rg=mix(.46+.3*pr,.95,max(smoothstep(.10,.42,h),vC.x*.8));NK=mix(NK,.7,t);H=(ve-1.)*.010+t*(vl-1.)*.012;`},
 /* casco trincado: vU.x ao longo, vU.y conta as fiadas; tinta gasta no lombo de cada tábua */
 casco:{dupla:1,t:[...f3('rough_wood'),'moss_wood_c'],g:`float fi=floor(vU.y),fy=fract(vU.y),RR=h1(vec2(fi,vR*31.));`+foto('rough_wood','vec2(vU.y*.22,vU.x*.70)','vec2(vU.y*.22+RR*3.,vU.x*.70+RR*9.)',1.)+`float ga=smoothstep(.48,.66,fb(vP*1.9+vR*7.)+.16*(ve-1.)+.12*smoothstep(.7,.9,fy));c=vC*(.35+.75*ve);c=mix(c,vec3(.185,.166,.138)*mix(vec3(ve),pn,.4),ga*.62);rg=mix(.40+.2*pr,.86,ga);H=(ve-1.)*.0016;float ju=vU.y<35.?smoothstep(.17,.115,fy):0.;c*=1.-.80*ju;H-=ju*.006;c*=.82+.36*RR;float den=max(step(35.,vU.y),gl_FrontFacing?0.:1.),w=vP.y-uMare+den*3.;float al=smoothstep(.16,.02,w+.10*(fb(vP*4.)-.5));vec3 mo=texture2D(t_moss_wood_c,vU*vec2(.7,.3)).rgb;c=mix(c,vec3(.040,.047,.024)*(.4+.7*lum(mo)/lum(m_moss_wood)),al*.75);c*=mix(.62,1.,smoothstep(.05,.34,w));rg=mix(.28,rg,smoothstep(.05,.34,w));`},
 cordame:{r:1,g:`float t=sin(vL.x*150.+atan(vNW.y,vNW.z)*2.);c=mix(vec3(.085,.068,.046),vec3(.235,.195,.135),.5+.5*t)*(.65+.6*vR);H=t*.004;`},
 rede:{dupla:1,g:`vec2 w=vU;w+=.25*vec2(vn(vP*2.3),vn(vP*2.3+5.));vec2 g=abs(fract(vec2(w.x+w.y,w.x-w.y))-.5);if(min(g.x,g.y)>.05)discard;c=vC*(.6+.7*vn(vP*12.));`},
 lona:{dupla:1,g:`float tr_=sin(vU.x*900.)*sin(vU.y*900.),ma=fb(vP*1.1+vR*9.);c=vC*(.55+.7*ma)*(.95+.05*tr_)*(.8+.4*vn(vP*30.));c=mix(c,c*vec3(.42,.42,.36),smoothstep(.52,.68,fb(vP*vec3(2.,.6,2.)+5.))*.7);H=fb(vP*vec3(5.,3.,5.))*.012;`},
 ferro:{m:.7,g:`float o=smoothstep(.44,.62,fb(vP*7.+vR*9.));c=mix(vec3(.075,.070,.066),vec3(.165,.075,.038)*(.6+.7*vn(vP*40.)),o*.85);rg=mix(.5,.92,o);mt=mix(.75,.12,o);H=vn(vP*34.)*.003;`},
 folha:{dupla:1,g:`c=mix(vec3(.070,.074,.028),vec3(.232,.200,.118),clamp(vR*.75+.35*vn(vP*3.)-.05,0.,1.));c*=.75+.5*vn(vec3(vP.x*60.,vP.y*3.,vP.z*60.));c*=mix(.30,1.12,smoothstep(0.,1.6,vP.y-vB));rg=.8;`},
 folhaM:{dupla:1,g:`c=mix(vec3(.115,.112,.042),vec3(.255,.205,.105),clamp(vR,0.,1.))*(.55+.6*vn(vP*12.));rg=.8;`},
 peixe:{g:`float d=smoothstep(-.5,.7,vNW.y);c=mix(vec3(.36,.37,.36),vec3(.060,.076,.088),d)*(.75+.5*vR);c*=.75+.5*vn(vP*60.);rg=.26;H=vn(vP*90.)*.0015;`},
 sal:{g:`float a=fb(vP*2.2+vR*9.),b=vn(vP*42.);c=mix(vec3(.42,.40,.36),vec3(.72,.71,.67),a)*(.84+.24*b);c=mix(c,vec3(.33,.27,.20),smoothstep(.60,.75,fb(vP*1.2+5.))*.5);rg=.6;H=a*.05+b*.008;`},
 pena:{g:`c=mix(vec3(.60,.60,.58),vec3(.20,.215,.23),smoothstep(.25,.75,vNW.y+.3*(vR-.5)));`},
 /* poça no assoalho */poca:{r:.06,g:`c=vec3(.012,.011,.009);rg=.06;`},
 opaco:{r:.95,g:`c=vC*(.8+.4*fb(vP*5.));`},pelo:{r:.9,g:`c=mix(vec3(.045,.040,.036),vec3(.20,.13,.075),step(.5,vR))*(.7+.5*vn(vP*60.));`},bronze:{m:.8,r:.5,g:`float a=fb(vP*6.+vR*9.);c=mix(vec3(.16,.105,.045),vec3(.07,.13,.105),smoothstep(.42,.66,a));rg=mix(.42,.8,a);mt=mix(.85,.2,smoothstep(.42,.66,a));H=a*.004;`},breu:{r:1,g:`c=vec3(.010,.009,.008);`},
 longe:{r:1,g:`float a=fb(vP*.03);c=mix(vec3(.060,.066,.040),vec3(.115,.105,.064),a)*(.6+.8*fb(vP*.15));`},
});
