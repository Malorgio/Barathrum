/* relevo da cidade do rio: patamares que sobem da água ao muro; fora dele, encosta até o chão de sempre e leito escavado */
{
  const {ss,mix,clamp}=V8,I=V8.ilha,hyp=Math.hypot,g0=groundH;
  /* distância à água (negativa dentro) e ao muro (positiva dentro), numa grade de 2 m: a conta exata só perto da margem */
  const X0=-420,Z0=-260,ST=2,NX=461,NZ=316,A=new Float32Array(NX*NZ),C=4,cx=Math.ceil(NX/C)+1,cz=Math.ceil(NZ/C)+1,G=new Float32Array(cx*cz);
  for(let j=0;j<cz;j++)for(let i=0;i<cx;i++)G[j*cx+i]=PL.agua(X0+i*C*ST,Z0+j*C*ST);
  for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const a=i/C|0,b=j/C|0,f=i/C-a,g=j/C-b,k=b*cx+a,v=(G[k]*(1-f)+G[k+1]*f)*(1-g)+(G[k+cx]*(1-f)+G[k+cx+1]*f)*g;A[j*NX+i]=Math.abs(v)<16?PL.agua(X0+i*ST,Z0+j*ST):v;}
  const agua=(x,z)=>{const u=(x-X0)/ST,v=(z-Z0)/ST;if(u<0||v<0||u>=NX-1||v>=NZ-1)return 1e3;const i=u|0,j=v|0,f=u-i,g=v-j,k=j*NX+i;return(A[k]*(1-f)+A[k+1]*f)*(1-g)+(A[k+NX]*(1-f)+A[k+NX+1]*f)*g;};
  const muro=(x,z)=>{if(x<-420||x>420||z<-300||z>300)return-1e3;const d=PL.doMuro(x,z);return PL.noMuro(x,z)?d:-d;};
  const LIV=[[7.4,0],[7.8,14],[9.2,60],[11.5,130]],pat=a=>{for(let i=0;i<3;i++)if(a<LIV[i+1][1])return mix(LIV[i][0],LIV[i+1][0],(a-LIV[i][1])/(LIV[i+1][1]-LIV[i][1]));return 11.5;};
  /* a leste o rio vem da serra em corredeira; dentro dos muros e a oeste a água é parada */
  const nivel=(x,z)=>4+Math.max(0,x-296)*.19,leito=(x,z,a)=>nivel(x,z)-.5-2.6*ss(0,-7,a);
  const dentro=(x,z)=>x>X0&&x<X0+(NX-1)*ST&&z>Z0&&z<Z0+(NZ-1)*ST;
  const some=(x,z)=>ss(362,330,z)*ss(498,470,x);/* onde o leito desenhado acaba */
  const h=(x,z)=>{const g=g0(x,z);if(!dentro(x,z))return g;const m=muro(x,z),a=agua(x,z);
    if(m>0)return a<=0?leito(x,z,a):pat(a);
    const n=nivel(x,z),t=ss(4,64,-m);let c=mix(pat(Math.max(0,a)),g,t);const q=some(x,z);if(q<=0)return c;
    if(a<=0)return mix(c,leito(x,z,a),q);
    const up=n+.35+a*(.34+.004*a),dn=n+.5-Math.max(0,a-9)*.25;/* longe da água, e antes da borda da grade, a encosta volta à altura de sempre: sem isso o leito acabava num degrau de 120 m a oeste */c=mix(c,Math.max(dn,Math.min(up,c)),q*(1-ss(45,115,a))*(a<20?1:ss(-418,-376,x)*ss(-258,-226,z)));return c;};
  groundH=h;V8.rebaixo=(x,z)=>h(x,z)-g0(x,z);
  /* dentro dos muros só batem as coisas da cidade: a encosta das estradas empurrava por cima da mureta do cais */
  {const c=collide;collide=function(pos,r,zone='vila'){if(zone!=='vila'||!V8.planta||!V8.planta.cidade(pos.x,pos.z))return c(pos,r,zone);for(const o of obstacles){if(o.casa)continue;const dx=pos.x-o.x,dz=pos.z-o.z,m=o.r+r,d=hyp(dx,dz);if(d<m&&d>.001){pos.x=o.x+dx/d*m;pos.z=o.z+dz/d*m;}}};}
  const naVia=(()=>{const V=[...PL.CAIS,...PL.RUAS,...PL.ILHA_RUAS],B=V.map(v=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const[x,z]of v.L){a=Math.min(a,x);b=Math.min(b,z);c=Math.max(c,x);d=Math.max(d,z);}return[a-9,b-9,c+9,d+9];}),bo=(Q,x,z)=>{const d=PL.ate([...Q,Q[0]],x,z)[0];return PL.dentro(Q,x,z)?d:-d;};
    /* positivo sobre o calçamento, em metros até a beira */
    return(x,z)=>{let m=-9;for(let i=0;i<V.length;i++){const b=B[i];if(x<b[0]||z<b[1]||x>b[2]||z>b[3])continue;m=Math.max(m,V[i].w/2-PL.ate(V[i].L,x,z)[0]);}for(const p of PL.PRACAS)m=Math.max(m,bo(p.Q,x,z));return m;};})();
  const cidade=(x,z)=>x>-330&&x<330&&z>-210&&z<200&&muro(x,z)>-7,rio=(x,z)=>dentro(x,z)&&agua(x,z)<(muro(x,z)>0?0:3)&&some(x,z)>.3;
  const fora=(x,z)=>cidade(x,z)||rio(x,z);
  const _t=terrainAt;terrainAt=function(zn,x,z){if(zn==='vila'&&dentro(x,z)){const a=agua(x,z);if(a<-.2&&some(x,z)>.5&&!(V8.naPonte&&V8.naPonte(x,z)))return a>-1.6?{name:'beira do rio',speed:.7,stam:1.25,noise:1.1,wet:1,vadeia:true}:{name:'o rio',speed:.5,stam:1.5,noise:1.1,water:true,deep:true,wet:1};
    if(muro(x,z)>0)return naVia(x,z)>0?{name:'calçamento',speed:1.04,stam:.95,noise:1.25}:{name:'terra batida',speed:1,stam:1,noise:1};}return _t(zn,x,z);};
  {const c=I.cidade,s=V8.semCapim,l=I.livre,b=I.bosque,p=I.pele;
   I.cidade=(x,z)=>fora(x,z)||!!(c&&c(x,z));V8.semCapim=(x,z)=>fora(x,z)||!!(s&&s(x,z));I.livre=(x,z)=>!fora(x,z)&&l(x,z);I.bosque=(x,z)=>fora(x,z)?0:b(x,z);
   I.pele=(Q,x,z)=>{const r=p(Q,x,z)||Q;if(fora(x,z)){r.g=0;r.t=Math.max(r.t,.8);}return r;};
   const d=I.chaoDe;I.chaoDe=(x,z,s_,l_)=>{const q=d(x,z,s_,l_);return cidade(x,z)?q-1.8*ss(-4.6,-2.2,muro(x,z)):dentro(x,z)&&s_>=5&&agua(x,z)<s_?q-3:q;};}
  /* árvore, cerca e pedra soltas do vale antigo não ficam no meio da rua */
  for(let i=CERCAS.length-1;i>=0;i--)if(fora(CERCAS[i][0],CERCAS[i][1]))CERCAS.splice(i,1);
  if(tree.list)tree.list=tree.list.filter(t=>!fora(t[0],t[1]));
  /* ---- A VILA SE MUDA: casa que abre vai para um lote de verdade; todo ponto do vale antigo tem o seu lugar novo ----
     muda(x,z): perto de casa vai com a casa; St. Cuthbert vai com a igreja; o resto da praça velha cabe na Praça da Feira.
     Só responde pelo vale antigo, e nenhum lugar novo cai nele: aplicar duas vezes não muda nada */
  const L=V8.planta.L=PL.lotes(),velho=(x,z)=>hyp(x,z)<63||Math.abs(x)<24&&z<-31&&z>-107,VC=[];
  {const livre=L.filter(l=>l.tipo!=='ponte'&&l.tipo!=='beco'&&!velho(l.x,l.z)&&!velho(l.x+l.fx*7,l.z+l.fz*7)&&l.w>5.9&&hyp(l.x+95,l.z+85)<95),nota=(l,id)=>hyp(l.x+88,l.z+96)-(/taverna|padaria|ferreiro|ervas|cervejaria/.test(id)?(l.tipo==='praca'?60:l.tipo==='loja'?30:0):0)-(id==='taverna'?(l.w*l.d-60)*4:0)-(id==='pescador'&&l.tipo==='cais'?90:0);
   const ord=CASAS.filter(c=>velho(c.x,c.z)).sort((a,b)=>(b.id==='taverna')-(a.id==='taverna')||(/padaria|ferreiro|ervas|cervejaria|pescador/.test(b.id||'')-/padaria|ferreiro|ervas|cervejaria|pescador/.test(a.id||'')));
   for(const c of ord){let b=null,bn=1e9;for(const l of livre){if(l.casa)continue;const n=nota(l,c.id||'');if(n<bn){bn=n;b=l;}}if(!b){console.warn('Aldermere do rio: faltou lote',c.id);break;}b.casa=c;const an={x:c.x,z:c.z,ry:c.ry,w:c.w,d:c.d};VC.push([an,c]);
     let y=-9;for(const u of[-.5,0,.5])for(const v of[-.5,0,.5])y=Math.max(y,h(b.x-b.fz*u*b.w+b.fx*v*b.d,b.z+b.fx*u*b.w+b.fz*v*b.d));b.FL=y+.12;Object.assign(c,{x:b.x,z:b.z,ry:Math.atan2(b.fx,b.fz),w:b.w-.3,d:b.d-.3,h:Math.min(c.h,2.85),FLn:b.FL,movida:[an.x,an.z]});}}
  /* o castelo em ruínas e o Círculo Ancestral ficavam onde agora há rua: vão inteiros para fora dos muros. [x, z, raio, dx, dz] */
  const BLOCO=PL.BLOCO=[[135,-97,36,95,-118],[92,30,21,-88,-300]];
  const FIXO=[/* a horta velha virou rua: a colheita vai para a horta do norte */[-26,6,-176,-88],[-20,16,-165,-95],[-30,20,-154,-103],[18,12,-160,-84],[26,20,-148,-92],[16,22,-138,-101],[-23,11,-152,-88],[9.5,8,-139,-40.4],[30,37,-206,-30],[12,120,-206,-30]];
  const seco=p=>{let[x,z]=p;if(!cidade(x,z))return p;for(let i=0;i<40&&agua(x,z)<2;i++){const e=1,a=agua(x+e,z)-agua(x-e,z),b=agua(x,z+e)-agua(x,z-e),l=hyp(a,b)||1;x+=a/l*.6;z+=b/l*.6;}return[x,z];};
  const muda=V8.muda=(x,z)=>seco(muda0(x,z)),muda0=(x,z)=>{for(const f of FIXO)if(hyp(x-f[0],z-f[1])<1.2)return[f[2],f[3]];for(const b of BLOCO)if(hyp(x-b[0],z-b[1])<b[2])return[x+b[3],z+b[4]];if(!velho(x,z))return[x,z];let b=null,bd=7.5;for(const v of VC){const d=hyp(v[0].x-x,v[0].z-z);if(d<bd){bd=d;b=v;}}
    if(b){const[a,c]=b,co=Math.cos(a.ry),si=Math.sin(a.ry),dx=x-a.x,dz=z-a.z;let u=dx*co-dz*si,v=dx*si+dz*co;u=clamp(u*c.w/a.w,-c.w/2,c.w/2);if(v>a.d/2-.4)v+=(c.d-a.d)/2;else if(Math.abs(v)>a.d/2||Math.abs(dx*co-dz*si)>a.w/2)v=c.d/2+1.4;/* atrás e ao lado agora é parede do vizinho: fica à porta */const C=Math.cos(c.ry),Q=Math.sin(c.ry);return[c.x+u*C+v*Q,c.z-u*Q+v*C];}
    if(Math.abs(x)<24&&z<-24)return[108-(z+69),20+x];return[-72+x*.36,-114+z*.36];};
  /* as pedras soltas desses dois lugares vão junto, cada uma no chão do seu ponto; o covil vazio e o resto do vale somem em 89zh3 */
  for(const o of[...scene.children]){if(!o.position)continue;const p=o.position;for(const b of BLOCO)if(hyp(p.x-b[0],p.z-b[1])<b[2]&&p.y<120){const y=g0(p.x,p.z);p.x+=b[3];p.z+=b[4];p.y+=h(p.x,p.z)-y;if(!o.matrixAutoUpdate)o.updateMatrix();break;}}
  for(const o of obstacles)for(const b of BLOCO)if(hyp(o.x-b[0],o.z-b[1])<b[2]){o.x+=b[3];o.z+=b[4];break;}
  STONE.x+=BLOCO[1][3];STONE.z+=BLOCO[1][4];
  /* nomes do mapa e ar de cada lugar */
  for(let i=PLACES.length-1;i>=0;i--){const q=PLACES[i];[q.x,q.z]=muda(q.x,q.z);if(!/fogueira|poco|capela|cripta|catedral|ferreiro/.test(q.id)&&cidade(q.x,q.z))PLACES.splice(i,1);}
  if(V8.BIOMAS)for(const k in V8.BIOMAS){const b=V8.BIOMAS[k];if(!(b.r>1))continue;if(k==='vila'){b.x=0;b.z=0;b.r=250;}else if(k==='catedral'){b.x=108;b.z=20;b.r=52;}else if(k==='fundo'){b.x=-150;b.z=262;}else{const[x,z]=muda(b.x,b.z);if(cidade(x,z)){b.r=1;b.x=0;b.z=0;}else{b.x=x;b.z=z;}}}
  {const leva=o=>{const[a,b]=muda(o.x,o.z);if(a===o.x&&b===o.z)return false;o.x=a;o.z=b;return true;};
   for(const v of villagers)if((v.zone||'vila')==='vila'){leva(v.home);leva(v.pos);}
   for(const o of interactables)if(o.zone==='vila'){const x=o.x,z=o.z;if(leva(o)&&o.mesh&&o.mesh.position&&hyp(o.mesh.position.x-x,o.mesh.position.z-z)<2)o.mesh.position.set(o.x,h(o.x,o.z),o.z);}
   const ai=addInteract;addInteract=function(zn,x,z,...r){if(zn==='vila')[x,z]=muda(x,z);return ai(zn,x,z,...r);};
   const mv=makeVillager;makeVillager=function(x,z,...r){[x,z]=muda(x,z);return mv(x,z,...r);};}
  Object.assign(V8.planta,{sdAgua:agua,sdMuro:muro,nivel,naVia,cidade,rioEm:rio,alto:h,semCidade:g0,fora});
}
