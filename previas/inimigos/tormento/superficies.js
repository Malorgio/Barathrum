/* Superfícies do Tormento: couro que virou carvão e rachou, brasa por baixo, arreio de guerra queimado. uFo = força do fogo; uAp = quanto dele já se apagou (some em cinza, com beira acesa). */
import {THREE,material} from '../../chefes/corpo.js';import {junta} from '../superficies.js';
export const TV={uFo:{value:1},uAp:{value:0},uTt:{value:0}};
const TOPO=`uniform float uFo,uAp,uTt;
/* placa de carvão: distância até a fresta, em três dimensões */vec2 cel(vec3 g){vec3 gi=floor(g),gf=fract(g);float a=9.,b=9.;for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)for(int k=-1;k<=1;k++){vec3 o=vec3(float(i),float(j),float(k)),h=fract(sin(vec3(dot(gi+o,vec3(127.1,311.7,74.7)),dot(gi+o,vec3(269.5,183.3,246.1)),dot(gi+o,vec3(113.5,271.9,124.6))))*43758.5);float d=length(o+h*.86-gf);if(d<a){b=a;a=d;}else if(d<b)b=d;}return vec2(b-a,a);}
vec3 brasa(float q){return mix(vec3(.34,.012,.0015),mix(vec3(1.25,.17,.012),vec3(2.6,1.05,.20),smoothstep(.55,1.,q)),smoothstep(.10,.60,q));}`;
/* some de baixo para cima, em flocos */
const SOME=`{float ds=mn(vB*9.+3.)*.55+mn(vB*34.)*.45,q=uAp*1.75-(1.-clamp(vB.y/2.1,0.,1.))*.55-ds*.62;if(q>.12)discard;float bd=smoothstep(-.02,.115,q)*step(.001,uAp);gEm+=brasa(bd*.80)*bd*bd*.9;cc=mix(cc,vec3(.13,.12,.115),smoothstep(-.42,-.05,q)*step(.001,uAp)*.7);gEm*=mix(1.,.35,smoothstep(-.6,-.1,q)*step(.001,uAp)*(1.-bd));}`;
const J=(m,c)=>junta(m,c+SOME,{topo:TOPO,uni:TV});
export const materias=TX=>{const mt=(n,o)=>material('tor-'+n,o);
  const pelo=J(mt('pelo',{c:TX['couro-c'],n:TX['couro-n'],e:.5,ganho:1,sat:0,rel:.35,ru:[.5,.6]}),`{vec3 p=vB;vec3 hd=p-vec3(0.,1.965,.985);float hs=-.815*hd.y+.579*hd.z,hn=.579*hd.y+.815*hd.z,cab=smoothstep(-.06,.02,hs)*step(-.22,hn),pn=smoothstep(.98,.80,p.y);
    /* carvão corre no sentido do pelo: placa comprida no tronco, em anel na perna */vec3 es=mix(vec3(17.,15.,8.0),vec3(24.,11.,24.),pn)*mix(.75,1.5,smoothstep(.35,.7,mn(vB*2.6)));vec2 c1=cel(p*es+1.1*vec3(n2,n4,n1)),c2=cel(p*es*2.9+7.);
    float w1=mix(.03,.11,smoothstep(.35,.75,n1*.6+n2*.4)),fr=smoothstep(w1,.0,c1.x),fi=smoothstep(.07,.0,c2.x);
    /* onde queima por dentro: peito, vão da costela, garganta, virilha */float cos_=smoothstep(.20,.95,sin(p.z*46.+p.y*4.))*smoothstep(.15,.22,abs(p.x))*smoothstep(-.34,-.22,p.z)*smoothstep(.34,.20,p.z)*smoothstep(.86,.98,p.y)*smoothstep(1.38,1.22,p.y);
    float dent=max(max(smoothstep(.95,.55,length((p-vec3(0.,1.02,.42))*vec3(1.6,1.5,1.5))),smoothstep(.55,.2,length((p-vec3(0.,1.02,-.45))*vec3(1.2,1.3,1.6)))*.8),max(cab*smoothstep(.30,.50,hs)*.8,smoothstep(.62,1.,p.y)*smoothstep(1.7,1.2,p.y)*.35));
    float pul=.72+.28*sin(uTt*2.1+p.z*3.-p.y*2.);float ma=smoothstep(.36,.66,n1*.5+n2*.5);
    cc=mix(vec3(.012,.011,.011),vec3(.042,.037,.034),c1.y*.8+lu*.4);cc=mix(cc,vec3(.115,.108,.100),smoothstep(.55,.80,n2*.5+n4*.5)*smoothstep(.0,.55,nw.y)*.75);/* cinza no dorso */cc*=mix(1.,.35,max(fr,fi*.5));
    /* a brasa não corre por toda fresta: vive em bolsões, e o resto é carvão frio */float bol=smoothstep(.50,.72,mn(vB*4.3+5.)*.6+n2*.25+n4*.15+dent*.22);float q=(fr*(.30+.70*ma)*bol+fi*.45*bol*ma+cos_*(.50+.5*n4)*smoothstep(.28,.6,n2+.25*n4))*(.12+1.0*dent)*pul;q=max(q,cos_*.45*pul*n2*1.4);gEm+=brasa(clamp(q*uFo,0.,1.))*smoothstep(.05,.22,q)*uFo*1.25;gEm+=vec3(.20,.018,.002)*dent*ma*bol*uFo*.30;
    gRu=mix(.62,.92,c1.y);gH-=cos_*.0040;cc*=mix(.45,1.,smoothstep(0.,.22,c1.x));
    /* boca e narina: a fornalha */float nar=cab*smoothstep(.030,.010,length(vec2(hs-.535,hn-.034)))*smoothstep(.030,.045,abs(p.x));gEm+=vec3(2.2,.62,.07)*nar*uFo*pul;
    /* casco: ferro em brasa embaixo */float cs=smoothstep(.35,.65,ca),ch=smoothstep(.075,.0,p.y);cc=mix(cc,vec3(.020,.018,.018),cs);gEm+=brasa(clamp((ch*1.1+.25*n4)*uFo,0.,1.))*cs*ch*uFo*1.5;gRu=mix(gRu,.45,cs);}`);
  const couro=J(mt('couro',{c:TX['couro-c'],n:TX['couro-n'],e:.30,ganho:.22,sat:.2,rel:1.2,modo:'couro',sujo:0}),`{float k=smoothstep(.030,.0,abs(mn(vB*34.)-.5));cc*=.55+.6*n4;cc*=1.-.6*k;gEm+=brasa(k*smoothstep(.5,.75,n1*.5+n2*.5)*.75*uFo)*k*smoothstep(.5,.7,n2)*uFo*.6;gRu=.85;gH-=.0012*k;}`);
  /* manta de guerra: o vermelho sobrou em pedaço; furo de beira acesa */
  const manta=J(mt('manta',{c:TX['feltro-c'],n:TX['feltro-n'],e:.22,ganho:1,sat:0,rel:1.2,modo:'pano',sujo:0}),`{float fu=mn(vB*7.+2.)*.55+mn(vB*19.)*.30+n4*.15,be=smoothstep(1.02,.80,vB.y)*.16;fu-=be;if(fu<.40)discard;float bo=smoothstep(.455,.405,fu),tr=mn(vec3(vB.x*30.,vB.y*420.,vB.z*30.));cc=mix(vec3(.105,.016,.011),vec3(.018,.015,.014),smoothstep(.62,.47,fu))*mix(.6,1.2,tr);gEm+=brasa(bo*(.55+.45*sin(uTt*3.+vB.z*21.))*uFo)*bo*uFo*1.1;gRu=.95;gH+=.0009*tr;}`);
  const lona=J(mt('lona',{c:TX['canhamo-c'],n:TX['canhamo-n'],e:.28,ganho:.16,sat:.2,rel:1.2,modo:'pano',sujo:0}),`{cc*=.5+n4;gRu=.95;}`);
  const fe=`{float fu=smoothstep(.42,.66,n1*.4+n2*.35+n4*.25);cc=mix(vec3(.060,.058,.062),vec3(.085,.036,.016),fu*.8)*(.6+.8*lu);gRu=mix(.42,.86,fu);gMe=mix(1.,.2,fu);`;
  const ferro=J(mt('ferro',{c:TX['ferro-c'],n:TX['ferro-n'],e:.4,ganho:.75,sat:.4,metal:1,modo:'ferro',env:1.2}),fe+`}`);
  /* testeira: esteve na pira; a beira de baixo ainda está vermelha */
  const chapa=J(mt('chapa',{c:TX['ferro-c'],n:TX['ferro-n'],e:.45,ganho:1.25,sat:.15,rel:.4,metal:1,modo:'ferro',env:1.3}),fe+`float hs=-.815*(vB.y-1.965)+.579*(vB.z-.985),k=smoothstep(.20,.46,hs+.06*(n2-.5));gEm+=brasa(k*(.42+.25*n4)*uFo)*k*uFo*.55;gH+=.0010*n2+.0006*n4;float fi=smoothstep(.0028,.0012,abs(hs-.075))+smoothstep(.0028,.0012,abs(hs-.085));gH-=.0008*fi;cc*=1.-.5*fi;}`);chapa.side=manta.side=THREE.DoubleSide;
  const olho=J(mt('olho',{e:.2,rel:0,ganho:1,sat:0,c:TX['couro-c'],n:TX['couro-n']}),`{cc=vec3(.01);gEm+=vec3(3.2,1.35,.26)*uFo;}`);
  return{pelo,olho,couro,manta,lona,corda:lona,ferro,chapa};};
