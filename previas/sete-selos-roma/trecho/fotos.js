/* Materiais fotográficos (Poly Haven, CC0). Cada um vira duas texturas: cor+brilho e relevo.
   S: metros por volta; g: correção de cor em GLSL. p = foto linear, L = claridade, a = claridade média, c = cor antiga gerada, w = posição 0..1.
   corte: pedaço da foto sem junta [x,y,largura,altura] e quantas vezes cabe na volta */
const R='tex/',J='../../../assets/textures/';
const claro=(k,g)=>`c=mix(p,L*vec3(1.10,1.,.84),${k})*${g};`;
export const FOTO={
 tijolo:{f:'church_bricks_02',S:2,n:2048,g:'c=mix(p,L*vec3(1.30,.98,.74),.5)*1.75;'},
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
 calcada:{f:'monastery_stone_floor',S:3.6,n:2048,g:'c=mix(p,L*vec3(1.02,1.,.97),.55)*1.55;'},
 reboco:{f:'rough_plaster_brick_04',S:2,n:1024,nf:.8,g:'c=vec3(.40,.30,.19)*mix(1.,L/a,.85);'},
 reboco2:{f:'damaged_plaster',S:1.9,n:1024,g:'float t=smoothstep(.22,.42,(p.r-p.b)/max(p.r,.04));c=mix(vec3(.40,.30,.19)*L/a,p*1.6,t);'},
 terra:{d:J+'brown_mud_leaves_01_diff.jpg',r:J+'brown_mud_leaves_01_nor_gl.jpg',S:2.6,n:1024,g:'c=mix(p,vec3(L)*vec3(1.15,1.,.8),.3)*1.25;'},
 terra2:{d:J+'aerial_grass_rock_diff.jpg',r:J+'aerial_grass_rock_nor_gl.jpg',S:5,n:1024,g:'c=mix(p,L*vec3(.88,1.06,.60),.75)*.95;'},
};
/* segunda alvenaria por cima da primeira: remendo de tijolo, reboco caído, capim no barro. [material, limite] */
export const MISTURA={tijolo:['tijolo2',.60],reboco:['reboco2',.565],terra:['terra2',.44]};
const abre=(T,u,cor)=>new Promise((ok,er)=>new T.TextureLoader().load(u,t=>{t.colorSpace=cor?T.SRGBColorSpace:T.NoColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;ok(t);},undefined,()=>er(new Error('sem '+u))));
const media=t=>{const c=document.createElement('canvas');c.width=c.height=32;const g=c.getContext('2d');g.drawImage(t.image,0,0,32,32);const d=g.getImageData(0,0,32,32).data;let s=0;for(let i=0;i<d.length;i+=4)s+=.2126*(d[i]/255)**2.2+.7152*(d[i+1]/255)**2.2+.0722*(d[i+2]/255)**2.2;return s/1024;};
export async function assaFotos(T,rr,GL,MATS,Q){const cena=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,0,1),q=new T.Mesh(new T.PlaneGeometry(2,2));q.frustumCulled=false;cena.add(q);const O={},cache={};const um=(u,c)=>cache[u]||(cache[u]=abre(T,u,c));
 const vai=(n,frag,un,nome,rep)=>{const rt=new T.WebGLRenderTarget(n,n,{depthBuffer:false,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter}),t=rt.texture;t.wrapS=t.wrapT=rep?T.RepeatWrapping:T.MirroredRepeatWrapping;t.anisotropy=8;t.name=nome;q.material=new T.ShaderMaterial({uniforms:un,vertexShader:'varying vec2 w;void main(){w=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:frag,depthTest:false,depthWrite:false,blending:T.NoBlending});const tm=rr.toneMapping;rr.toneMapping=T.NoToneMapping;rr.setRenderTarget(rt);rr.render(cena,cam);rr.setRenderTarget(null);rr.toneMapping=tm;q.material.dispose();return t;};
 await Promise.all(Object.entries(FOTO).map(async([k,F])=>{F.tx=await Promise.all([um(F.d||R+F.f+'_c.jpg',1),um(F.r||R+F.f+'_n.jpg',0),F.f?um(R+F.f+'_r.jpg',0):null]);}));
 for(const k in FOTO){const F=FOTO[k],[a,b,r]=F.tx,D=MATS[k]||{g:'c=vec3(.5);'},rep=F.rep||[1,1],un={tA:{value:a},tN:{value:b},tR:{value:r}},corta=F.corte?`vec2 f=mod(w*vec2(${rep.map(x=>x.toFixed(3))}),2.);s=vec2(f.x>1.?-1.:1.,f.y>1.?-1.:1.);f=1.-abs(f-1.);u=vec2(${F.corte.slice(0,2).map(x=>x.toFixed(4))})+f*vec2(${F.corte.slice(2).map(x=>x.toFixed(4))});`:`u=w*vec2(${rep.map(x=>x.toFixed(3))});`,S=F.S.toFixed(3);
  const tile=!F.corte&&rep.every(x=>x===Math.round(x));const cab=`varying vec2 w;uniform sampler2D tA,tN,tR;${GL}\nvoid main(){vec2 u,s=vec2(1.);${corta}`;
  const A=vai(F.n,cab+`vec2 PP=w*${S};vec3 vP=${k==='degrau'?'vec3(PP.y,0.,PP.x)':'vec3(PP,.37)'},vNW=vec3(0.,0.,1.),vL=vec3(PP,.2),vC=vec3(1.);float vR=.5,vB=-100.;vec2 SQ=PP;vec3 c=vec3(.5);float H=0.,rg=.8,mt=0.;{${D.g}}
   vec3 p=texture2D(tA,u).rgb;float L=dot(p,vec3(.2126,.7152,.0722)),a=${media(a).toFixed(4)};{${F.g}}gl_FragColor=vec4(sqrt(clamp(c,0.,1.)),${r?'texture2D(tR,u).g':'.95'});}`,un,k,tile);
  const N=vai(Math.min(F.n,1024),cab+`vec3 n=texture2D(tN,u).xyz*2.-1.;n.xy*=s*${(F.nf||1).toFixed(2)};gl_FragColor=vec4(normalize(n)*.5+.5,1.);}`,un,k+'N',tile);
  O[k]={A,N,S:F.S};}
 for(const u in cache)(await cache[u]).dispose();return O;}
