/* ---------- V8.41b — AURELIA, A IMPERIAL: A OBRA ----------
   A cidade aprovada na prévia, assada uma vez (previas/sete-selos-roma/assar) e carregada pronta
   quando você chega perto: 74 casas, via, fórum, basílica, claustro, muralha e aqueduto.
   Gerado por ferramentas/aurelia.py a partir de ferramentas/aurelia-obra.js. A planta está em 16e. */
{
  const {ss,mix}=V8,S=V8.aurelia,{H0,mundo,local,ang,G,LUG,PORTA,BAS,ATR,N}=S,hyp=Math.hypot,V=(x,y,z)=>new THREE.Vector3(x,y,z);
  const raiz=new THREE.Group();raiz.name='aurelia';raiz.userData.keep=true;raiz.position.set(S.F.x,H0,S.F.z);raiz.rotation.y=Math.atan2(-S.UZ,S.UX);raiz.visible=false;scene.add(raiz);raiz.updateMatrixWorld(true);S.obra=raiz;
  const folga=()=>new Promise(r=>setTimeout(r,0));let ATIVO=null;
  const VENTO={value:0},uDia={value:1};
  const GL=`
  float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
  float h3(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
  float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
  float fb(vec3 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*vn(p);p=p*2.03+17.;a*=.5;}return s;}
  /* pedra ou tijolo assentado: devolve a peça (id), a distância até a junta e a relevância da junta */
  vec4 fiada(vec2 q,float l,float a,float j,float var){float r=floor(q.y/a);float o=h1(vec2(r,3.7))*l;float x=(q.x+o)/l;float c=floor(x),fx=fract(x);
    float w=var*(h1(vec2(c,r))-.5),w2=var*(h1(vec2(c+1.,r))-.5);float dl=(fx-w)*l,dr=(1.+w2-fx)*l;if(dl<0.){c-=1.;dl=-dl;}else if(dr<0.){c+=1.;dr=-dr;}
    float dy=min(fract(q.y/a),1.-fract(q.y/a))*a;float d=min(min(abs(dl),abs(dr)),dy);return vec4(c,r,smoothstep(j*.35,j*.85,d),d);}`;
  const MATS={
   /* tijolo romano: fino, junta larga, fiada mestra a cada metro e meio, remendo de outra época */
   tijolo:{r:.94,g:`vec2 q=SQ;float rem=step(.585,fb(vec3(floor(q/vec2(1.3,.86)),3.)*.31+5.));vec4 f=fiada(q+rem*3.,mix(.30,.24,rem),mix(.078,.095,rem),.03,.35);float me=step(mod(q.y,1.56),.078);
     float k=h1(f.xy+7.);vec3 b=mix(vec3(.40,.17,.095),vec3(.56,.30,.17),k);b=mix(b,vec3(.60,.40,.24),step(.86,k));b=mix(b,vec3(.17,.09,.075),step(.93,h1(f.yx+2.)));b=mix(b,vec3(.47,.29,.19)*(.8+.4*k),rem);b=mix(b,vec3(.57,.36,.22),me*.6);
     b*=.8+.4*vn(vP*23.);vec3 m=vec3(.46,.41,.34)*(.75+.5*vn(vP*31.));c=mix(m,b,f.z);H=f.z*.012+vn(vP*40.)*.004+k*.004;`},
   /* travertino em blocos, para embasamento e muros de arrimo */
   bloco:{r:.9,g:`vec2 q=SQ;vec4 f=fiada(q,1.25,.56,.016,.3);float k=h1(f.xy);c=mix(vec3(.47,.42,.34),vec3(.63,.57,.46),k);float ve=fb(vec3(q.x*1.2,q.y*9.,k*20.));c*=.72+.5*ve;c*=1.-.35*smoothstep(.62,.72,vn(vec3(q.x*7.,q.y*34.,k*9.)));c=mix(c*.42,c,f.z);H=f.z*.014+ve*.006;`},
   /* embasamento de pedra bruta; no concept usa a mesma conta do bloco */
   rustico:{r:.95,g:`vec4 f=fiada(SQ,.8,.4,.03,.4);c=mix(vec3(.40,.36,.29),vec3(.55,.5,.40),h1(f.xy))*(.7+.5*fb(vP*3.));c=mix(c*.45,c,f.z);H=f.z*.03+fb(vP*5.)*.01;`},
   /* degrau: pedra comprida, só a junta de topo; o pé clareia a quina */
   degrau:{r:.82,g:`float fi=floor(vP.y*7.+.5);float x=vP.z+h1(vec2(fi,4.))*1.7;float k=h1(vec2(floor(x/1.7),fi)),j=min(fract(x/1.7),1.-fract(x/1.7))*1.7;c=mix(vec3(.50,.455,.375),vec3(.65,.595,.49),k)*(.78+.4*fb(vec3(vP.x*5.,vP.y*9.,vP.z*1.3)));float jt=smoothstep(.006,.016,j);c*=mix(.4,1.,jt);H=jt*.008+vn(vP*26.)*.002;`},
   /* a mesma pedra, quando a peça já é geometria */
   pedra:{r:.86,g:`float ve=fb(vec3(vP.x*2.,vP.y*7.,vP.z*2.)+vR*30.);c=mix(vec3(.50,.45,.365),vec3(.66,.60,.49),vR);c*=.74+.48*ve;c*=1.-.3*smoothstep(.64,.74,vn(vP*vec3(9.,30.,9.)));H=ve*.007+vn(vP*28.)*.003;`},
   marmore:{r:.5,g:`vec3 p=vP*1.5+vR*40.;float w=fb(p+fb(p*1.7)*1.8);float ve=1.-smoothstep(0.,.07,abs(w-.47));c=mix(vec3(.60,.565,.49),vec3(.71,.675,.60),fb(p*.8));c=mix(c,vec3(.32,.31,.30),ve*.55);c*=.86+.2*vn(vP*19.);H=vn(vP*34.)*.0016+ve*.0008;rg=mix(.42,.7,fb(vP*2.));`},
   porfiro:{r:.42,g:`float s=vn(vP*70.);c=vec3(.165,.072,.068)*(.75+.5*fb(vP*2.+vR*9.));c=mix(c,vec3(.52,.36,.32),step(.8,s)*.7);H=0.;`},
   granito:{r:.55,g:`float s=vn(vP*55.),s2=vn(vP*90.+4.);c=vec3(.33,.32,.31)*(.8+.4*fb(vP*1.4+vR*30.));c=mix(c,vec3(.55,.53,.5),step(.7,s)*.7);c=mix(c,vec3(.1),step(.76,s2)*.7);H=s*.0012;`},
   basalto:{r:.72,g:`c=vec3(.115,.115,.12)*(.7+.7*fb(vP*3.+vR*30.));c*=.8+.4*vR;H=vn(vP*16.)*.005;`},
   /* telha de barro: tom por peça; peça nova denuncia o conserto; musgo do lado do norte (-v) */
   telha:{r:.93,g:`c=mix(vec3(.36,.165,.095),vec3(.55,.29,.165),vR);c=mix(c,vec3(.66,.34,.18),step(.955,vR));c=mix(c,vec3(.24,.15,.115),step(vR,.09));c*=.72+.5*fb(vP*5.+vR*30.);float mu=smoothstep(.5,.72,fb(vP*1.1+3.)+.16*(-vNW.z));c=mix(c,vec3(.17,.175,.09)*(.7+.6*vn(vP*30.)),mu*.65);H=vn(vP*30.)*.004;`},
   /* barro cozido: vaso, ânfora e aduela de tijolo */
   barro:{r:.93,g:`c=mix(vec3(.36,.165,.095),vec3(.55,.29,.165),vR);c=mix(c,vec3(.66,.34,.18),step(.955,vR));c=mix(c,vec3(.24,.15,.115),step(vR,.09));c*=.72+.5*fb(vP*5.+vR*30.);float mu=.0*smoothstep(.5,.72,fb(vP*1.1+3.)+.16*(-vNW.z));c=mix(c,vec3(.17,.175,.09)*(.7+.6*vn(vP*30.)),mu*.65);H=vn(vP*30.)*.004;`},
   chumbo:{r:.62,m:.35,g:`float ve=fb(vP*1.3+vR*9.);c=mix(vec3(.20,.225,.24),vec3(.36,.385,.39),ve);float es=fb(vec3(vP.x*5.,vP.y*.5,vP.z*5.));c=mix(c,vec3(.52,.53,.50),smoothstep(.55,.75,es)*.5);H=ve*.01;rg=.5+.3*ve;`},
   bronze:{r:.42,m:.85,g:`float pt=smoothstep(.46,.66,fb(vP*4.+vR*20.)+.12*(1.-abs(vNW.y)));c=mix(vec3(.40,.25,.11),vec3(.56,.38,.17),vn(vP*9.));c=mix(c,vec3(.13,.21,.17),pt*.75);mt=mix(.9,.25,pt);rg=mix(.36,.8,pt);H=vn(vP*24.)*.002;`},
   ferro:{r:.62,m:.7,g:`c=vec3(.10,.093,.088)*(.7+.6*fb(vP*6.));c=mix(c,vec3(.23,.11,.06),smoothstep(.56,.7,fb(vP*5.+8.))*.6);H=vn(vP*24.)*.004;`},
   madeira:{r:.88,g:`vec3 p=vL*vec3(.9,16.,16.)+vR*50.;float ve=fb(p);c=mix(vec3(.115,.07,.042),vec3(.30,.195,.115),ve)*(.7+.6*vR);c*=1.-.6*smoothstep(.66,.72,vn(vL*vec3(.6,30.,30.)+vR*70.));H=ve*.007;`},
   /* reboco velho, ocre ou vermelho, que cai e mostra o tijolo */
   reboco:{r:.95,g:`vec2 q=SQ;float ca=fb(vP*.55+vR*20.)+.22*smoothstep(1.6,0.,vP.y-vB);vec4 f=fiada(q,.29,.08,.028,.35);float k=h1(f.xy);vec3 ti=mix(vec3(.38,.18,.105),vec3(.53,.31,.19),k);ti=mix(vec3(.42,.37,.30),ti,f.z);
     vec3 rb=vC*(.72+.5*fb(vP*1.3))*(.9+.2*vn(vP*17.));float t=smoothstep(.60,.63,ca);c=mix(rb,ti,t);H=mix(.02+vn(vP*9.)*.004,f.z*.01,t);`,cor:1},
   pano:{r:.96,g:`float tr=sin(vP.x*420.)*sin(vP.y*420.);c=vC*(.66+.6*fb(vP*1.7+vR*9.))*(.93+.07*tr);c=mix(c,vec3(dot(c,vec3(.33)))*1.25,.35*fb(vP*.9+4.));H=fb(vP*3.)*.01;`,cor:1},
   /* calçada de basalto em polígonos, com sulco de roda no meio (vC.x = quanto a roda passou) */
   calcada:{r:.8,g:`vec2 q=vP.xz*1.55;vec2 n=floor(q),f=fract(q);float a=9.,b=9.;vec2 id=n;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=vec2(i,j),o=vec2(h1(n+g),h1(n.yx+g.yx+9.))*.72+.14;float d=length(g+o-f);if(d<a){b=a;a=d;id=n+g;}else if(d<b)b=d;}
     float ed=smoothstep(.03,.13,b-a),k=h1(id+3.);c=mix(vec3(.15,.148,.15),vec3(.27,.26,.245),k)*(.75+.5*fb(vP*4.));c=mix(vec3(.13,.11,.085)*(.7+.6*vn(vP*22.)),c,ed);c=mix(c,c*1.35+.02,vC.x*.6);rg=mix(.86,.5,vC.x*ed);H=ed*.022*(1.-.4*vC.x)+k*.005+vn(vP*14.)*.004;`,cor:1},
   terra:{r:1,g:`float a=fb(vP*.35),b=fb(vP*2.6);c=mix(vec3(.20,.165,.115),vec3(.15,.165,.085),smoothstep(.42,.6,a));c=mix(c,vec3(.235,.195,.145),vC.x*.9);float lo=smoothstep(120.,235.,length(vP.xz-vec2(10.,0.)));vec3 mo=mix(vec3(.085,.095,.055),vec3(.17,.15,.085),smoothstep(.4,.62,fb(vP*.02)));c=mix(c,mo*(.8+.5*fb(vP*.11)),lo);c*=.6+.8*b;H=b*.05;`,cor:1},
   /* encosta longe: mato escuro no que é deitado, rocha no que é em pé */
   monte:{r:1,g:`float a=fb(vP*.02),b=fb(vP*.11),s=smoothstep(.93,.70,vNW.y+.12*(b-.5));c=mix(vec3(.085,.095,.055),vec3(.17,.15,.085),smoothstep(.4,.62,a));c=mix(c,vec3(.25,.22,.185)*(.6+.7*fb(vP*vec3(.05,.35,.05))),s);c*=.55+.9*b;H=0.;`},
   agua:{r:.06,m:.0,g:`c=vec3(.012,.018,.018);H=fb(vP*vec3(3.,1.,3.))*.02;rg=.05;`},
   cera:{r:.4,g:`c=vec3(.25,.035,.028)*(.7+.6*fb(vP*6.));H=fb(vP*8.)*.004;`},
   opaco:{r:.95,g:`c=vC*(.8+.4*fb(vP*5.));H=0.;`,cor:1},
   breu:{r:1,g:`c=vec3(.012,.010,.009);H=0.;`},
  };
  
  const claro=(k,g)=>`c=mix(p,L*vec3(1.10,1.,.84),${k})*${g};`;
  const FOTO={
   tijolo:{f:'church_bricks_02',S:2,n:1024,g:'c=mix(p,L*vec3(1.30,.98,.74),.5)*1.75;'},
   tijolo2:{f:'castle_brick_02_red',S:1.5,n:1024,g:'c=mix(p,L*vec3(1.30,.98,.76),.55)*1.75;'},
   bloco:{f:'sandstone_blocks_08',S:3,n:1024,nf:2.4,g:claro(.65,1.5)+'c*=mix(.5,1.,smoothstep(.70,.93,L/a));'},
   rustico:{f:'sandstone_blocks_05',S:3,n:1024,g:claro(.5,1.15)},
   pedra:{f:'sandstone_cracks',S:2,n:1024,g:'c=L/a*vec3(.55,.495,.405);c*=.8+.4*fb(vec3(w.x*3.,w.y*13.,1.));'},
   degrau:{f:'sandstone_cracks',S:5.1,rep:[2.55,2.55],n:1024,g:'c=c*mix(1.,L/a,.8);'},
   marmore:{f:'marble_01',S:3.2,corte:[.10,.585,.34,.18],rep:[4,7],n:1024,nf:.5,g:'c=c*mix(1.,L/a,.9);'},
   granito:{f:'granite_tile_03',S:2,corte:[.36,.03,.28,.45],rep:[3,2],n:1024,nf:.5,g:'c=mix(c,vec3(.30,.29,.28)*L/a,.7);'},
   porfiro:{f:'granite_tile_03',S:2,corte:[.36,.03,.28,.45],rep:[3,2],n:512,nf:.4,g:'c=c*(.45+.55*L/a);'},
   telha:{f:'clay_roof_tiles_02',S:5,n:1024,g:'c=mix(p,L*vec3(1.45,.95,.68),  .68)*1.75;'},
   madeira:{f:'weathered_brown_planks',S:1.8,n:1024,g:'c=p*1.5;'},
   calcada:{f:'monastery_stone_floor',S:3.6,n:1024,g:'c=mix(p,L*vec3(1.02,1.,.97),.55)*1.55;'},
   reboco:{f:'rough_plaster_brick_04',S:2,n:1024,nf:.8,g:'c=vec3(.40,.30,.19)*mix(1.,L/a,.85);'},
   reboco2:{f:'damaged_plaster',S:1.9,n:1024,g:'float t=smoothstep(.22,.42,(p.r-p.b)/max(p.r,.04));c=mix(vec3(.40,.30,.19)*L/a,p*1.6,t);'},
   terra:{d:V8_TEX.brown_mud_leaves_01_diff,r:V8_TEX.brown_mud_leaves_01_nor_gl,S:2.6,n:1024,g:'c=mix(p,vec3(L)*vec3(1.15,1.,.8),.3)*1.25;'},
   terra2:{d:V8_TEX.aerial_grass_rock_diff,r:V8_TEX.aerial_grass_rock_nor_gl,S:5,n:1024,g:'c=mix(p,L*vec3(.88,1.06,.60),.75)*.95;'},
  };
  /* segunda alvenaria por cima da primeira: remendo de tijolo, reboco caído, capim no barro. [material, limite] */
  const MISTURA={tijolo:['tijolo2',.60],reboco:['reboco2',.565],terra:['terra2',.44]};
  const abreFoto=(u,cor)=>new Promise((ok,er)=>new THREE.TextureLoader().load(u,t=>{t.colorSpace=cor?THREE.SRGBColorSpace:THREE.NoColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;ok(t);},undefined,()=>er(new Error('sem '+u))));
  const media=t=>{const c=document.createElement('canvas');c.width=c.height=32;const g=c.getContext('2d');g.drawImage(t.image,0,0,32,32);const d=g.getImageData(0,0,32,32).data;let s=0;for(let i=0;i<d.length;i+=4)s+=.2126*(d[i]/255)**2.2+.7152*(d[i+1]/255)**2.2+.0722*(d[i+2]/255)**2.2;return s/1024;};
  async function assaFotos(rr){const cena=new THREE.Scene(),cam=new THREE.OrthographicCamera(-1,1,1,-1,0,1),q=new THREE.Mesh(new THREE.PlaneGeometry(2,2));q.frustumCulled=false;cena.add(q);const O={},cache={};const um=(u,c)=>cache[u]||(cache[u]=abreFoto(u,c));
   const vai=(n,frag,un,nome,rep)=>{const rt=new THREE.WebGLRenderTarget(n,n,{depthBuffer:false,generateMipmaps:true,minFilter:THREE.LinearMipmapLinearFilter,magFilter:THREE.LinearFilter}),t=rt.texture;t.wrapS=t.wrapT=rep?THREE.RepeatWrapping:THREE.MirroredRepeatWrapping;t.anisotropy=8;t.name=nome;q.material=new THREE.ShaderMaterial({uniforms:un,vertexShader:'varying vec2 w;void main(){w=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:frag,depthTest:false,depthWrite:false,blending:THREE.NoBlending});const tm=rr.toneMapping;rr.toneMapping=THREE.NoToneMapping;rr.setRenderTarget(rt);V8.renderCru.call(rr,cena,cam);rr.setRenderTarget(null);rr.toneMapping=tm;q.material.dispose();return t;};
   await Promise.all(Object.entries(FOTO).map(async([k,F])=>{F.tx=await Promise.all([um(F.d||ATIVO[F.f+'_c'],1),um(F.r||ATIVO[F.f+'_n'],0),F.f?um(ATIVO[F.f+'_r'],0):null]);}));
   for(const k in FOTO){await folga();const F=FOTO[k],[a,b,r]=F.tx,D=MATS[k]||{g:'c=vec3(.5);'},rep=F.rep||[1,1],un={tA:{value:a},tN:{value:b},tR:{value:r}},corta=F.corte?`vec2 f=mod(w*vec2(${rep.map(x=>x.toFixed(3))}),2.);s=vec2(f.x>1.?-1.:1.,f.y>1.?-1.:1.);f=1.-abs(f-1.);u=vec2(${F.corte.slice(0,2).map(x=>x.toFixed(4))})+f*vec2(${F.corte.slice(2).map(x=>x.toFixed(4))});`:`u=w*vec2(${rep.map(x=>x.toFixed(3))});`,S=F.S.toFixed(3);
    const tile=!F.corte&&rep.every(x=>x===Math.round(x));const cab=`varying vec2 w;uniform sampler2D tA,tN,tR;${GL}\nvoid main(){vec2 u,s=vec2(1.);${corta}`;
    const A=vai(F.n,cab+`vec2 PP=w*${S};vec3 vP=${k==='degrau'?'vec3(PP.y,0.,PP.x)':'vec3(PP,.37)'},vNW=vec3(0.,0.,1.),vL=vec3(PP,.2),vC=vec3(1.);float vR=.5,vB=-100.;vec2 SQ=PP;vec3 c=vec3(.5);float H=0.,rg=.8,mt=0.;{${D.g}}
     vec3 p=texture2D(tA,u).rgb;float L=dot(p,vec3(.2126,.7152,.0722)),a=${media(a).toFixed(4)};{${F.g}}gl_FragColor=vec4(sqrt(clamp(c,0.,1.)),${r?'texture2D(tR,u).g':'.95'});}`,un,k,tile);
    const N=vai(Math.min(F.n,1024),cab+`vec3 n=texture2D(tN,u).xyz*2.-1.;n.xy*=s*${(F.nf||1).toFixed(2)};gl_FragColor=vec4(normalize(n)*.5+.5,1.);}`,un,k+'N',tile);
    O[k]={A,N,S:F.S};}
   for(const u in cache)(await cache[u]).dispose();return O;}
  
  const LADO={tijolo:[4.68,1024],bloco:[5.04,1024],calcada:[7,1024],reboco:[5,512],pedra:[2.6,512],marmore:[3.2,512],degrau:[5.1,512],telha:[2.4,512],madeira:[3,512],terra:[9,512],monte:[90,512]},PAD=[1.8,512];
  const RELEVO={tijolo:.03,bloco:.03,calcada:.045,reboco:.04,terra:.09,madeira:.016};
  const MUNDO={tijolo:1,bloco:1,rustico:1,reboco:1,terra:1,monte:1,calcada:1};
  const TX={},FT={};let RUIDO=null;
  const lado=k=>FOTO[k]?FOTO[k].S:(LADO[k]||PAD)[0];
  async function assa(rr){Object.assign(FT,await assaFotos(rr));const cena=new THREE.Scene(),cam=new THREE.OrthographicCamera(-1,1,1,-1,0,1),q=new THREE.Mesh(new THREE.PlaneGeometry(2,2));q.frustumCulled=false;cena.add(q);
   const faz=(n,corpo,nome)=>{const rt=new THREE.WebGLRenderTarget(n,n,{depthBuffer:false,generateMipmaps:true,minFilter:THREE.LinearMipmapLinearFilter,magFilter:THREE.LinearFilter});const t=rt.texture;t.wrapS=t.wrapT=THREE.MirroredRepeatWrapping;t.anisotropy=8;t.name=nome;
    q.material=new THREE.ShaderMaterial({vertexShader:'varying vec2 w;void main(){w=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`varying vec2 w;${GL}\nvoid main(){${corpo}}`,depthTest:false,depthWrite:false,blending:THREE.NoBlending});const a=rr.getRenderTarget(),tm=rr.toneMapping;rr.toneMapping=THREE.NoToneMapping;rr.setRenderTarget(rt);V8.renderCru.call(rr,cena,cam);rr.setRenderTarget(a);rr.toneMapping=tm;q.material.dispose();return t;};
   for(const k in MATS){if(FT[k]||k==='monte'||k==='agua')continue;await folga();const D=MATS[k],[S,n]=LADO[k]||PAD,deit=k==='terra'||k==='monte'||k==='calcada';
    TX[k]=faz(n,`vec2 p=w*${S.toFixed(3)};vec3 vP=${deit?'vec3(p.x,0.,p.y)':k==='degrau'?'vec3(p.y,0.,p.x)':'vec3(p,.37)'},vNW=${deit?'vec3(0.,1.,0.)':'vec3(0.,0.,1.)'},vL=vec3(p,.2),vC=${k==='reboco'?'vec3(.36,.27,.17)':k==='calcada'||k==='terra'?'vec3(0.)':'vec3(1.)'};float vR=.5,vB=-100.;vec2 SQ=p;vec3 c=vec3(.5);float H=0.,rg=.8,mt=0.;{${D.g.replace('1.-.35*smoothstep(.62,.72','1.-.16*smoothstep(.55,.8')}}
     gl_FragColor=vec4(sqrt(clamp(c*${k==='pano'||k==='opaco'?'.8':'1.'},0.,1.)),clamp(H/${(RELEVO[k]||.012).toFixed(3)}*.9+.03,0.,1.));`,k);}
   RUIDO=faz(512,`vec3 p=vec3(w*9.,2.);gl_FragColor=vec4(smoothstep(.25,.75,fb(p)),smoothstep(.34,.6,fb(p*vec3(1.,1.,1.)+9.)),fb(p*3.),1.);`,'ruido');return TX;}
  /* material de foto: cor, brilho e relevo da pedra real, com uma segunda alvenaria por manchas */
  const ganchoFoto=(m,k,F)=>{const X=MISTURA[k],G=X&&FT[X[0]];m.onBeforeCompile=s=>{Object.assign(s.uniforms,{tB:{value:F.A},tR:{value:F.N},tN:{value:RUIDO}});if(G)Object.assign(s.uniforms,{tB2:{value:G.A},tR2:{value:G.N}});
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying float vS;varying vec3 vQ;varying vec2 vT;').replace('#include <begin_vertex>','#include <begin_vertex>\nvS=color.a;vColor=vec4(color.rgb*2.,1.);vQ=position;vT=uv;');
    const chao=k==='calcada'||k==='terra'||k==='telha';
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vS;varying vec3 vQ;varying vec2 vT;uniform sampler2D tB,tR,tN'+(G?',tB2,tR2':'')+';')
     .replace('#include <map_fragment>',`vec4 bt=texture2D(tB,vT);float mx=0.;vec3 mb=texture2D(tN,vQ.xz*.045+vQ.y*.03).rgb;${G?`vec2 v2=vT*${(F.S/G.S).toFixed(4)}+.37;float nz=texture2D(tN,${k==='terra'?'vQ.xz*.031':'vec2((vQ.x+vQ.z)*.052,vQ.y*.08)'}).r*.7+texture2D(tN,${k==='terra'?'vQ.zx*.13':'vec2((vQ.z-vQ.x)*.19,vQ.y*.23)'}).b*.3;mx=smoothstep(${X[1].toFixed(2)},${(X[1]+.07).toFixed(2)},nz);bt=mix(bt,texture2D(tB2,v2),mx);`:''}
       ${k==='terra'?'{float dd=smoothstep(8.,55.,length(vViewPosition));vec3 fa=texture2D(tB2,vQ.xz*.037+.3).rgb*.55+texture2D(tB,vQ.zx*.0113).rgb*.45;bt.rgb=mix(bt.rgb,fa*(.82+.3*mb.g),dd*.85);}':''}
       diffuseColor.rgb*=bt.rgb*bt.rgb*(.74+.52*mb.r)${chao?'':'*mix(1.,.74+.26*texture2D(tN,vec2((vQ.x+vQ.z)*.16,vQ.y*.018)).g,1.-smoothstep(.4,.9,abs(normalize(cross(dFdx(vQ),dFdy(vQ))).y)))'};`)
     .replace('#include <roughnessmap_fragment>','float roughnessFactor=clamp(bt.a*'+({marmore:1.05,porfiro:.6,granito:.8,calcada:.92}[k]||1.08).toFixed(2)+',.22,1.);')
     .replace('#include <normal_fragment_maps>',`{vec3 mn=texture2D(tR,vT).xyz*2.-1.;${G?'mn=mix(mn,texture2D(tR2,v2).xyz*2.-1.,mx);':''}mn.xy*=1.15;vec3 q0=dFdx(-vViewPosition),q1=dFdy(-vViewPosition);vec2 s0=dFdx(vT),s1=dFdy(vT);vec3 a1=cross(q1,normal),a0=cross(normal,q0);vec3 tt=a1*s0.x+a0*s1.x,bb=a1*s0.y+a0*s1.y;float de=max(dot(tt,tt),dot(bb,bb));float sc=de==0.?0.:inversesqrt(de);normal=normalize(tt*mn.x*sc+bb*mn.y*sc+normal*mn.z);}`)
     .replace('#include <aomap_fragment>','reflectedLight.indirectDiffuse*=mix(vec3(.34,.29,.23),vec3(1.),vS);');};m.customProgramCacheKey=()=>'aurelia-foto'+k;return m;};
  /* gancho comum: luz do céu por vértice multiplica só a luz indireta */
  const gancho=(m,k)=>{m.vertexColors=true;const F=FT[k];if(F)return ganchoFoto(m,k,F);m.onBeforeCompile=s=>{s.uniforms.tB={value:TX[k]};s.uniforms.tN={value:RUIDO};s.uniforms.hr={value:(RELEVO[k]||.012)/.9};
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying float vS;varying vec3 vQ;varying vec2 vT;').replace('#include <begin_vertex>','#include <begin_vertex>\nvS=color.a;vColor=vec4(color.rgb*2.,1.);vQ=position;vT=uv;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vS;varying vec3 vQ;varying vec2 vT;uniform sampler2D tB,tN;uniform float hr;')
     .replace('#include <aomap_fragment>','reflectedLight.indirectDiffuse*=mix(vec3(.34,.29,.23),vec3(1.),vS);');
    if(!k){s.uniforms.tG={value:FT.pedra?.A||RUIDO};s.fragmentShader=s.fragmentShader.replace('uniform float hr;','uniform float hr;uniform sampler2D tG;').replace('#include <map_fragment>','#include <map_fragment>\n{float g1=texture2D(tG,(vQ.xz+vQ.y)*.83).g,g2=texture2D(tG,(vQ.zx-vQ.y)*.31).g;diffuseColor.rgb*=mix(1.,g1*g1/.47,.55)*mix(1.,g2*g2/.47,.4);}');}
    if(k)s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`vec4 bt=texture2D(tB,vT);vec3 mb=texture2D(tN,vQ.xz*.045+vQ.y*.03).rgb;float es=texture2D(tN,vec2((vQ.x+vQ.z)*.16,vQ.y*.018)).g;diffuseColor.rgb*=bt.rgb*bt.rgb*(.78+.44*mb.r)${k==='telha'||k==='calcada'||k==='terra'||k==='monte'?'':'*mix(1.,.72+.28*es,1.-smoothstep(.4,.9,abs(normalize(cross(dFdx(vQ),dFdy(vQ))).y)))'};`)
     .replace('#include <normal_fragment_maps>',`{vec2 e1=dFdx(vT),e2=dFdy(vT);float ha=texture2D(tB,vT+e1).a-bt.a,hb=texture2D(tB,vT+e2).a-bt.a;vec3 dx=dFdx(vViewPosition),dy=dFdy(vViewPosition),r1=cross(dy,normal),r2=cross(normal,dx);float de=dot(dx,r1);normal=normalize(abs(de)*normal-sign(de)*(ha*r1+hb*r2)*hr*-1.3);}`);};
   m.customProgramCacheKey=()=>'aurelia-leve'+(k||'')+(m.map?'m':'')+(m.normalMap?'n':'');return m;};
  /* folha: a normal é a da copa, sem virar no verso; balança no vento e deixa passar um pouco de sol */
  const folha=m=>{m.vertexColors=true;m.onBeforeCompile=s=>{s.uniforms.tV=VENTO;s.uniforms.dia=uDia;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying float vS;varying vec3 vQ;uniform float tV;').replace('#include <begin_vertex>','#include <begin_vertex>\nvS=color.a;vColor=vec4(color.rgb*2.,1.);vQ=position;transformed.xz+=vec2(sin(tV*1.3+position.x*.7+position.z*.4),cos(tV*1.1+position.z*.8))*.022*(.4+uv.y);');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vS;varying vec3 vQ;uniform float dia;').replace('#include <normal_fragment_begin>',THREE.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0','1.0')).replace('#include <map_fragment>','#include <map_fragment>\ndiffuseColor.rgb*=.86+.28*sin(floor(vQ.x*.11)*3.1+floor(vQ.z*.13)*5.3);').replace('#include <opaque_fragment>','outgoingLight+=diffuseColor.rgb*vec3(.34,.27,.13)*.35*dia;\n#include <opaque_fragment>');};m.customProgramCacheKey=()=>'aurelia-folha';return m;};
  const cacheM={};const matLeve=k=>cacheM[k]||(cacheM[k]=(()=>{const D=MATS[k],m=new THREE.MeshStandardMaterial({roughness:D.r,metalness:(D.m||0)*.7,side:k==='pano'||k==='madeira'?THREE.DoubleSide:THREE.FrontSide});m.name=k;return gancho(m,k);})());
  S.matLeve=matLeve;S.aguaM=()=>aguaM();/* os arredores (88j2) usam os mesmos materiais */
  S.fotos={FT,TX,lado,ruido:()=>RUIDO};/* os interiores (88l2) usam as mesmas fotos */
  /* água: escura, com o céu no rasante */
  const aguaM=()=>{const m=new THREE.MeshStandardMaterial({color:0x0b1110,roughness:.12});m.onBeforeCompile=s=>{Object.assign(s.uniforms,{tt:VENTO,tN:{value:RUIDO},dia:uDia});s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vQ;').replace('#include <begin_vertex>','#include <begin_vertex>\nvQ=position;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vQ;uniform float tt,dia;uniform sampler2D tN;')
     .replace('#include <normal_fragment_maps>','{vec2 q=vQ.xz*.32;vec2 a=texture2D(tN,q+vec2(tt*.021,tt*.013)).rb-.5,b=texture2D(tN,q.yx*1.7-vec2(tt*.017,-tt*.02)).br-.5;normal=normalize(normal+(viewMatrix*vec4(a.x+b.x,0.,a.y+b.y,0.)).xyz*.16);}')
     .replace('#include <opaque_fragment>','{vec3 e=normalize(vViewPosition);float f=.03+.97*pow(1.-max(dot(normal,e),0.),5.);outgoingLight+=vec3(.12,.125,.12)*f*dia;}\n#include <opaque_fragment>');};m.customProgramCacheKey=()=>'aurelia-agua';return m;};
  /* o escuro das janelas: à noite, em parte delas há gente acordada */
  const uNoite={value:0},janela=m=>{const f=m.onBeforeCompile;m.onBeforeCompile=(s,r)=>{f(s,r);s.uniforms.nte=uNoite;s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float nte;').replace('#include <opaque_fragment>','{vec3 q=floor(vQ/vec3(2.6,2.9,2.6));float a=fract(sin(dot(q,vec3(12.9,78.2,37.7)))*4375.5);float casa=step(vQ.x,20.)+step(26.,abs(vQ.z));outgoingLight+=vec3(1.,.46,.16)*step(.52,a)*(.35+.6*a)*nte*min(1.,casa);}\n#include <opaque_fragment>');};m.customProgramCacheKey=()=>'aurelia-janela';};
  /* ================= ABRIR O PACOTE ================= */
  const bytes=b=>{const s=atob(b),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u;};
  async function abre(){const b=bytes(ATIVO.obra);await folga();const n=new DataView(b.buffer).getUint32(0,true),H=JSON.parse(new TextDecoder().decode(b.subarray(4,4+n)));let q=4+n;
    const tex=await Promise.all(H.im.map(async k=>{const bl=new Blob([b.subarray(q,q+=k.l)],{type:'image/webp'}),u=URL.createObjectURL(bl),i=new Image();i.src=u;await i.decode();URL.revokeObjectURL(u);return[i,k];}));
    const geo=new Uint8Array(await new Response(new Blob([b.subarray(q,q+H.gz)]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());return{H,tex,geo};}
  let O=null,fase=0;
  async function obra(){const{H,tex,geo}=await abre(),rr=renderer;
    await assa(rr);await folga();
    const T_=(i,cor)=>{if(i<0)return null;const[im,k]=tex[i];if(k.t&&k.t[+cor])return k.t[+cor];const t=new THREE.Texture(im);t.flipY=!!k.f;t.wrapS=t.wrapT=k.p?THREE.RepeatWrapping:THREE.ClampToEdgeWrapping;t.anisotropy=8;if(cor)t.colorSpace=THREE.SRGBColorSpace;t.needsUpdate=true;(k.t=k.t||{})[+cor]=t;return t;};
    const ag=aguaM(),M=H.mats.map(m=>{let o;if(m.k==='agua')o=ag;else if(m.k){o=matLeve(m.k);if(m.k==='breu')janela(o);}
      else if(m.t){o=new THREE.MeshStandardMaterial({color:new THREE.Color(...m.c),roughness:m.r,transparent:true,opacity:m.t,depthWrite:false});}
      else if(m.b)o=null;
      else{o=new THREE.MeshStandardMaterial({map:T_(m.m,true),normalMap:T_(m.nm,false),color:new THREE.Color(...m.c),roughness:m.n==='marmore'?.42:m.r,alphaTest:m.a,side:m.d});o=m.n==='folha'?folha(o):gancho(o,null);}
      if(o){o.userData.v8a=true;if(!o.name)o.name=m.k||m.n;}return o;});
    const VT=H.V,IT=H.I;let q=0;const L=[];let vo=0,io=0,t0=performance.now();
    const pP=q;q+=VT*6;const pN=q;q+=VT*3;const pU=q;q+=VT*4;const pC=q;q+=VT*4;const pI=q;
    for(const b of H.B){const n=b.V,P=new Float32Array(n*3),N=new Int8Array(n*4),U=new Float32Array(n*2),C=new Uint8Array(n*4),X=n>65535?new Uint32Array(b.I):new Uint16Array(b.I);
      for(let k=0;k<3;k++){const lo=pP+k*2*VT+vo,hi=lo+VT,nn=pN+k*VT+vo,o=b.o[k],s=b.s;let a=0,c=0;for(let i=0;i<n;i++){const z=geo[lo+i]|geo[hi+i]<<8;a=(a+((z>>>1)^-(z&1)))&65535;P[i*3+k]=o+a*s;c=(c+geo[nn+i])<<24>>24;N[i*4+k]=c;}}
      for(let k=0;k<2;k++){const lo=pU+k*2*VT+vo,hi=lo+VT,o=b.uo[k],s=b.us;let a=0;for(let i=0;i<n;i++){const z=geo[lo+i]|geo[hi+i]<<8;a=(a+((z>>>1)^-(z&1)))&65535;U[i*2+k]=o+a*s;}}
      for(let k=0;k<4;k++){const p=pC+k*VT+vo;let a=0;for(let i=0;i<n;i++){a=(a+geo[p+i])&255;C[i*4+k]=a;}}
      {let a=0;const A=pI+io,B=A+IT,D=B+IT,E=D+IT;for(let i=0;i<b.I;i++){const z=geo[A+i]|geo[B+i]<<8|geo[D+i]<<16|geo[E+i]<<24;a+=(z>>>1)^-(z&1);X[i]=a;}}
      vo+=n;io+=b.I;const m=M[b.m];if(!m)continue;
      const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(N,4,true));g.setAttribute('uv',new THREE.BufferAttribute(U,2));g.setAttribute('color',new THREE.BufferAttribute(C,4,true));g.setIndex(new THREE.BufferAttribute(X,1));g.computeBoundingSphere();g.computeBoundingBox();
      const o=new THREE.Mesh(g,m);o.name=b.n;o.userData={keep:true,nv:b.nv,cu:b.cu,cw:b.cw};o.matrixAutoUpdate=false;o.castShadow=!(m.transparent||b.n==='agua'||b.n==='terra'||b.n==='calcada'||b.nv==='a'||b.nv==='b'||b.nv==='i');o.receiveShadow=true;raiz.add(o);L.push(o);
      if(performance.now()-t0>14){await folga();t0=performance.now();}}
    /* a sétima boca (31/12): a obra traz os seis jatos da prévia aprovada, que correm desde o começo; o sétimo é a cópia do jato vizinho,
       um passo adiante, e só aparece com o sétimo selo quebrado (S.fonteCorre). O lado sai do tanque: o meio das sete bocas é o meio dele. */
    try{const J=L.find(o=>o.userData.nv==='w'&&/^jato/.test(o.name)),A=L.find(o=>o.userData.nv==='w'&&o.name==='agua');
      if(J&&A){const g=J.geometry,P=g.attributes.position.array,n=P.length/3;let mx=0,mz=0;for(let i=0;i<n;i++){mx+=P[i*3];mz+=P[i*3+2];}mx/=n;mz/=n;
        let a=0,b=0,c=0;for(let i=0;i<n;i++){const dx=P[i*3]-mx,dz=P[i*3+2]-mz;a+=dx*dx;b+=dx*dz;c+=dz*dz;}const th=.5*Math.atan2(2*b,a-c),ax=Math.cos(th),az=Math.sin(th),pr=i=>(P[i*3]-mx)*ax+(P[i*3+2]-mz)*az;
        const ord=[...Array(n).keys()].sort((p,q)=>pr(p)-pr(q)),gaps=[];for(let k=1;k<n;k++)gaps.push([pr(ord[k])-pr(ord[k-1]),k]);gaps.sort((p,q)=>q[0]-p[0]);
        const cortes=gaps.slice(0,5).map(x=>x[1]).sort((p,q)=>p-q),G=[];let s0=0;for(const k of[...cortes,n]){G.push(ord.slice(s0,k));s0=k;}
        const cs=G.map(gr=>gr.reduce((t,i)=>t+pr(i),0)/gr.length),passo=(cs[5]-cs[0])/5,Q=A.geometry.attributes.position.array,m=Q.length/3;let bx=0,bz=0;for(let i=0;i<m;i++){bx+=Q[i*3];bz+=Q[i*3+2];}
        const pb=(bx/m-mx)*ax+(bz/m-mz)*az,meio=(cs[0]+cs[5])/2,folga_=Math.abs(pb-meio)/Math.abs(passo);
        if(gaps.length>5&&gaps[4][0]>.25&&folga_>.2&&folga_<.8){const lado=Math.sign(pb-meio),base=lado>0?G[5]:G[0],d=lado*Math.abs(passo),novo=new Map(base.map((v,i)=>[v,i]));
          const h=new THREE.BufferGeometry();for(const nm in g.attributes){const at=g.attributes[nm],k=at.itemSize,arr=new at.array.constructor(base.length*k);base.forEach((v,i)=>{for(let j=0;j<k;j++)arr[i*k+j]=at.array[v*k+j];});if(nm==='position')for(let i=0;i<base.length;i++){arr[i*3]+=d*ax;arr[i*3+2]+=d*az;}h.setAttribute(nm,new THREE.BufferAttribute(arr,k,at.normalized));}
          const X=g.index.array,ix=[];for(let i=0;i<X.length;i+=3)if(novo.has(X[i])&&novo.has(X[i+1])&&novo.has(X[i+2]))ix.push(novo.get(X[i]),novo.get(X[i+1]),novo.get(X[i+2]));h.setIndex(ix);h.computeBoundingSphere();h.computeBoundingBox();
          const o=new THREE.Mesh(h,J.material);o.name='jato7';o.userData={keep:true,nv:'w7',cu:J.userData.cu,cw:J.userData.cw};o.matrixAutoUpdate=false;o.matrix.copy(J.matrix);o.receiveShadow=true;o.visible=!!S.fonteCorre;raiz.add(o);L.push(o);
          console.log('aurelia fonte: seis jatos correm, a setima boca espera o selo ('+ix.length/3+' tri, passo '+Math.abs(passo).toFixed(2)+' m, meio '+folga_.toFixed(2)+')');}
        else console.warn('aurelia fonte: sétima boca não achada',gaps.length>4?gaps[4][0].toFixed(2):gaps.length,folga_.toFixed(2));}}catch(e){console.warn('aurelia fonte',e);}
    return{L};}
  /* perto: miúdo até 48 m, pequeno até 80, estátua e capitel de perto até 40; dentro da nave e do claustro só para quem está lá ou à porta */
  const nivel=(L,c)=>{const nave=c.x>57&&c.x<153&&Math.abs(c.z-BAS.v)<34&&c.y<24,cla=c.y>20||c.x>70&&c.x<130&&c.z>-1&&c.z<50;
    for(const o of L){const d=o.userData,n=d.nv;let v=true;if(n==='w')v=true;else if(n==='w7')v=!!S.fonteCorre;else if(n==='i')v=nave;else if(n==='c')v=cla;else if(n){const r=hyp(d.cu-c.x,d.cw-c.z);v=n==='a'?r<48:n==='b'?r<80:n==='p'?r<40:r>=40;}o.visible=v;
      if(v&&!o.material.transparent)o.renderOrder=-500+Math.min(300,o.geometry.boundingBox.distanceToPoint(c));}};
  (V8.obras=V8.obras||[]).push({perto:(x,z)=>hyp(x-S.F.x,z-S.F.z)<420,monta:()=>S.monta(),pronta:()=>!!V8.aureliaPronta||!!S.erro});
  S.monta=()=>{if(fase)return S.pronta;fase=1;return S.pronta=(async()=>{const t0=performance.now();ATIVO=await __pacote('aurelia');const q=await obra();ATIVO=null;S.aqueceMs=await V8.aquece(raiz);raiz.visible=true;O=q;S.ms=performance.now()-t0;V8.aureliaPronta=1;})().catch(e=>{console.error('Aurelia',e);S.erro=String(e&&e.stack||e);});};
  /* ================= LUGARES ================= */
  const em=(n,r,t,f,o)=>{const[x,z]=mundo(...LUG[n]);addInteract('vila',x,z,r,t,f,o);};
  em('banco',3,'Ler a tábua dos devedores',()=>showDialogue('A tábua dos devedores','Nomes a giz, cada um com um número ao lado. Os riscados pagaram. Os outros dormem aqui, do lado de fora, até pagar ou até a névoa cobrar antes. Embaixo, pintado e não a giz: «A cidade não fecha a porta para ninguém. Fecha às dez e meia.»'));
  em('selos',3,'Ler os sete selos',()=>showDialogue('Os sete selos','Seis matrizes de bronze em pedestais de pórfiro: uma chave, um barco, uma balança, uma espiga, um sino, uma mão aberta. Seis famílias, seis cadeiras. A sétima fica longe das outras, é de mármore liso, sem sinal, e alguém jogou um pano cinza por cima. O bronze das seis está gasto, como se fosse polido toda manhã. A sétima, ninguém toca.'));
  {const troca=(...q)=>V8.sis?V8.sis.trocarMoeda(...q):'O câmbio ainda não abriu.',dia=()=>dayCycle.hour>=7.5&&dayCycle.hour<19.5;
   em('cambio',2.6,'Comprar 5 créditos de Aurelia',()=>flashPrompt(troca('credito',5,true)),{cond:dia});
   em('cambio',2.6,'Vender os créditos',()=>flashPrompt(troca('credito',player.moedas.credito||0,false)),{cond:()=>dia()&&(player.moedas.credito||0)>0});}
  /* ================= O PORTÃO À NOITE: a grade desce ================= */
  const grade=new THREE.Group();grade.userData.keep=true;{const fe=new THREE.MeshStandardMaterial({color:0x1a1715,roughness:.7,metalness:.5});fe.userData.v8a=true;const ra=PORTA.v-.15,ad=(w,h,d,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),fe);m.position.set(x,y,z);m.castShadow=true;grade.add(m);};
   for(let i=0;i<11;i++)ad(.075,3.75,.075,PORTA.u-1.75,1.9,-ra+.25+i*(2*ra-.5)/10);for(let k=0;k<6;k++)ad(.08,.07,2*ra-.1,PORTA.u-1.75,.45+k*.62,0);grade.position.y=3.8;grade.visible=false;raiz.add(grade);}
  {const[x,z]=mundo(PORTA.u-4.2,0);addInteract('vila',x,z,3.4,'Bater no portão',()=>{S.divida=(S.divida||0)+1;G.abre=14;showDialogue('A guarda da noite','Uma lanterna sobe atrás da grade. Capa cinza, a mesma de todos eles. «Depois do sino das dez e meia, quem entra assina.» Ele anota seu nome num livro grosso, com um número ao lado, e a grade sobe o suficiente para um.');bellTone(320,.3,.15);},{cond:()=>G.fechado&&G.abre<=0&&local(player.pos.x,player.pos.z)[0]<PORTA.u-1.9});}
  /* ================= SONS: gravações (Freesound CC0) em laço ================= */
  const LACOS={bazar:{},fonte:{}};
  const laco=(n,alvo)=>{const L=LACOS[n];if(!L.g){if(alvo<=.001||typeof audioCtx==='undefined'||!audioCtx||!realAudio.ready||!started||!realAudio.buffers[n+'1'])return;const ac=audioCtx;L.g=ac.createGain();L.g.gain.value=0;L.g.connect(typeof ambMaster!=='undefined'&&ambMaster?ambMaster:ac.destination);V8.fio(realAudio.buffers[n+'1'],L.g);}L.g.gain.setTargetAtTime(alvo,audioCtx.currentTime,.6);};
  /* ================= TEMPO ================= */
  const luz=new THREE.PointLight(0xffa860,0,38,1.3);raiz.add(luz);
  let tt=0,horaV=-1,un=0;const sino=[],olho=V(1e9,0,0),oq=new THREE.Quaternion(),lc=V(0,0,0);
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);const p=player.pos,d=hyp(p.x-S.F.x,p.z-S.F.z),on=player.zone==='vila'&&d<1500;if(on&&d<900&&!fase)S.monta();
    raiz.visible=on&&!!O;const[u,v]=local(p.x,p.z);
    {const f=hyp(Math.max(-14-u,u-56,0),Math.max(Math.abs(v)-36,0)),dia=1-ss(.3,.75,dayCycle.darkness||0);try{laco('bazar',on&&d<300&&!V8.semGente?.36*dia*ss(40,3,f):0);laco('fonte',on&&d<300?(S.fonteCorre?.34:.29)*ss(26,3,hyp(u-22,v+19)):0);}catch(e){}}
    if(!on)return;tt+=dt;VENTO.value=tt;uDia.value=Math.max(.04,1-(dayCycle.darkness||0));uNoite.value=ss(.3,.75,dayCycle.darkness||0)*(dayCycle.hour>1&&dayCycle.hour<5?.45:1);
    const h=dayCycle.hour;G.fechado=h>=22.5||h<5.5;if(G.abre>0)G.abre-=dt;{const alvo=G.fechado&&G.abre<=0?0:3.8;grade.position.y+=(alvo-grade.position.y)*Math.min(1,dt*1.6);grade.visible=grade.position.y<3.7;}
    if(O){camera.updateMatrixWorld();raiz.worldToLocal(lc.setFromMatrixPosition(camera.matrixWorld));un-=dt;if(un<=0||olho.distanceTo(lc)>.7){un=.5;olho.copy(lc);nivel(O.L,lc);}}
    {const nave=u>BAS.u0&&u<BAS.u2+5&&Math.abs(v-BAS.v)<BAS.b,cla=u>ATR.u0&&u<ATR.u1&&v>ATR.v0&&v<ATR.v1;const e=nave?16:cla?2.2:0;S.coberto=(S.coberto||0)+((nave?1:0)-(S.coberto||0))*Math.min(1,dt*2.5);luz.intensity+=(e*(1+.06*Math.sin(tt*8))-luz.intensity)*Math.min(1,dt*2);if(nave||cla)luz.position.set(u+2,nave?N.bas+4.5:14,nave?BAS.v:22);}
    /* a hora certa: o sino da torre bate as horas cheias, ouvido até 900 m */
    const hi=Math.floor(h);if(horaV<0)horaV=hi;if(hi!==horaV){horaV=hi;if(d<900)for(let k=0;k<(hi%12||12);k++)sino.push(k*1.7);}
    for(let i=sino.length-1;i>=0;i--){sino[i]-=dt;if(sino[i]<=0){sino.splice(i,1);bellTone(146,2.6,.32*Math.max(.06,1-d/900));}}};
  /* ================= GUARDAR ================= */
  const _se=V8.saveExtra;V8.saveExtra=()=>({..._se(),aurelia:{divida:S.divida||0}});
  const _ax=V8.applyExtra;V8.applyExtra=dd=>{_ax(dd);S.divida=+(dd&&dd.aurelia&&dd.aurelia.divida)||0;};
}
