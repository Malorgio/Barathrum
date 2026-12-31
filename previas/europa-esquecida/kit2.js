/* Segunda e terceira levas: o que se repete entre os lugares novos, para cada ficha caber em uma página.
   Luz, chão, capim e mata por bioma (as mesmas fotos e tons da primeira leva), e peças de obra: torre redonda, casa redonda de barro,
   barranco, paliçada, rocha em camadas com celas cavadas, pintura de parede e o arco de pedra. */
import{THREE,V,PI,R,r_,m4,mix,ss,cl,fbm,noise,hyp,mat,bloco,caixa,tora,entre,semente,mataLonge,solda}from'./comum.js';
import{muroSeco,pedras,colmo,mataAbeto,arvores,lapide,corvo,porta,escada,duasAguas}from'./pecas.js';
export{muroSeco,pedras,colmo,mataAbeto,arvores,lapide,corvo,porta,escada,duasAguas};

/* luz por bioma: céu e névoa iguais aos da primeira leva para a mesma região */
export const LUZ={
 capim:{sol:[-.62,.48,.62],cor:[1,.86,.62],forca:4.0,zen:[.17,.23,.33],hor:[.62,.60,.55],nuv:[[.20,.21,.24],[.80,.75,.68]],cobre:.56,bruma:.0010},
 mata:{sol:[-.72,.30,.42],cor:[1,.80,.56],forca:3.9,zen:[.17,.22,.30],hor:[.60,.57,.52],nuv:[[.15,.17,.20],[.74,.69,.62]],cobre:.66,bruma:.0009},
 pinho:{sol:[-.62,.40,.62],cor:[1,.86,.66],forca:3.7,zen:[.19,.23,.29],hor:[.57,.58,.57],nuv:[[.17,.19,.21],[.72,.71,.68]],cobre:.68,bruma:.0016,expo:2.0},
 gelo:{sol:[-.62,.34,.66],cor:[1,.82,.62],forca:3.0,zen:[.24,.29,.37],hor:[.62,.64,.66],nuv:[[.30,.32,.35],[.76,.75,.74]],cobre:.76,bruma:.0030,expo:1.45},
 brejo:{sol:[-.50,.46,-.62],cor:[1,.84,.62],forca:2.9,zen:[.24,.28,.33],hor:[.60,.60,.57],nuv:[[.26,.28,.30],[.70,.69,.65]],cobre:.80,bruma:.0050,brumaCor:[.46,.47,.45],expo:1.85,amb:1.4},
 seco:{sol:[-.70,.52,.48],cor:[1,.86,.64],forca:4.2,zen:[.16,.23,.34],hor:[.66,.63,.58],nuv:[[.22,.22,.24],[.82,.77,.70]],cobre:.42,bruma:.0008},
 cinza:{sol:[-.66,.40,.56],cor:[1,.80,.60],forca:3.6,zen:[.20,.22,.27],hor:[.64,.58,.54],nuv:[[.24,.22,.22],[.76,.70,.64]],cobre:.64,bruma:.0016,brumaCor:[.52,.46,.42],expo:1.75},
 areia:{sol:[-.58,.62,.52],cor:[1,.86,.62],forca:4.4,zen:[.17,.25,.38],hor:[.72,.66,.58],nuv:[[.24,.23,.24],[.86,.80,.72]],cobre:.30,bruma:.0007,expo:1.6}};
/* chão por bioma: fotos e tons */
export const CHAO={
 capim:{fotos:{base:'relva',verde:'mata',caminho:'terra',lama:'terra'},tons:{base:[.56,.50,.33],verde:[.60,.66,.38],lama:[.74,.64,.50]}},
 mata:{fotos:{base:'relva',verde:'mata',caminho:'terra',lama:'lama'},tons:{base:[.52,.47,.33],verde:[.62,.70,.44]}},
 pinho:{fotos:{base:'folha',verde:'mata',caminho:'terra',lama:'terra'},tons:{base:[.52,.46,.36],verde:[.52,.60,.36],lama:[.70,.60,.48],longe:[.045,.055,.032]}},
 gelo:{fotos:{base:'relva',verde:'musgo',caminho:'lama',lama:'lama',pedra:'rocha'},tons:{base:[.48,.42,.30],verde:[.45,.45,.30],caminho:[.55,.47,.38],longe:[.30,.32,.35]},neve:.6},
 brejo:{fotos:{base:'seco',verde:'musgo',caminho:'lama',lama:'lama',pedra:'lama'},tons:{base:[.52,.44,.31],verde:[.60,.58,.34],lama:[.40,.30,.22],caminho:[.42,.32,.24],longe:[.085,.078,.050]},brilho:.28,semRocha:1},
 seco:{fotos:{base:'seco',verde:'relva',caminho:'terra',lama:'terra',pedra:'rocha'},tons:{base:[.66,.58,.44],verde:[.58,.56,.36],caminho:[.70,.60,.46],lama:[.62,.52,.40],pedra:[.70,.66,.58],longe:[.11,.10,.07]}},
 cinza:{fotos:{base:'seco',verde:'relva',caminho:'terra',lama:'lama',pedra:'rocha'},tons:{base:[.50,.45,.40],verde:[.46,.46,.34],caminho:[.56,.48,.42],lama:[.40,.34,.30],pedra:[.52,.50,.48],longe:[.085,.075,.065]}},
 areia:{fotos:{base:'seco',verde:'relva',caminho:'terra',lama:'terra',pedra:'rocha'},tons:{base:[.78,.66,.48],verde:[.62,.58,.38],caminho:[.80,.68,.52],lama:[.70,.56,.40],pedra:[.80,.70,.56],longe:[.15,.13,.09]}}};
export const CAPIM={capim:[[.155,.18,.06],[.37,.32,.14]],mata:[[.155,.175,.065],[.34,.30,.145]],pinho:[[.13,.17,.055],[.31,.29,.13]],gelo:[[.24,.22,.10],[.50,.42,.24]],brejo:[[.19,.17,.07],[.40,.31,.14]],seco:[[.30,.26,.12],[.58,.48,.26]],cinza:[[.22,.20,.12],[.46,.40,.26]],areia:[[.36,.30,.14],[.64,.54,.30]]};
export const chaoDe=(K,b,mascara,o={})=>K.chao({...CHAO[b],...o,tons:{...CHAO[b].tons,...(o.tons||{})},mascara});
export const capimDe=(K,b,onde,o={})=>K.capim({n:70000,r:62,h:b==='seco'||b==='areia'?.30:.36,vara:.08,onde,cores:CAPIM[b],...o});
/* mata do bioma ao redor: abeto no frio e no pinho; árvore nua no resto; no seco e na areia, pouca e baixa */
export const mataDe=async(K,b,livre,o={})=>{const r0=o.r0??60,r1=o.r1??150;
  if(b==='pinho'||b==='gelo'){await mataAbeto(K,o.n??150,()=>{const a=R()*6.28,d=r0+R()*(r1-r0),x=Math.cos(a)*d,z=Math.sin(a)*d;return livre&&!livre(x,z)?0:[x,z];},o.h||[9,17],{neve:b==='gelo'?.45:0,cor:b==='gelo'?[.8,.9,.85]:undefined});mataLonge(K,3000,'abeto',r1,1400,{h:[10,18]});return;}
  semente(o.sem||40);const L=[];const n=o.n??(b==='seco'||b==='areia'||b==='cinza'?10:26);for(let i=0;i<n*3&&L.length<n;i++){const a=R()*6.28,d=r0+R()*(r1-r0),x=Math.cos(a)*d,z=Math.sin(a)*d;if(livre&&!livre(x,z))continue;L.push([x,z,(b==='seco'||b==='areia'?4:6.5)+R()*3,i,b==='brejo'?.2:.35]);}
  await arvores(K,L,{cor:b==='areia'||b==='seco'?[.62,.56,.48]:undefined});if(b!=='areia'&&b!=='seco'&&b!=='cinza')mataLonge(K,2400,'nua',r1,1600);};

/* torre redonda de pedra em fiadas. topo(a) = altura no ângulo a (para a torre quebrada); vaos = [[a,y,h,w]] */
export const torreRedonda=(K,pd,o)=>{const{x=0,z=0,r0=2.8,r1=2.3,h=12,topo,vaos=[],sem=12,nome='tr'}=o,y0=K.alt(x,z)-.35,raio=y=>mix(r0,r1,cl(y/28)),ab=([a,Y,H,w])=>(s,y,l,t)=>{let d=s/raio(y)-a;d=Math.atan2(Math.sin(d),Math.cos(d))*raio(y);return Math.abs(d)<w/2+l*.42&&y+t*.42>Y&&y-t*.42<Y+H;};
  const VA=vaos.map(ab);K.parede(nome,pd,{y0:-.4,y1:h,L:y=>2*PI*raio(y),hh:[.24,.46],ll:[.34,.98],esp:.5,junta:.016,red:.12,tor:.055,tom:.17,sem,de:(s,y)=>{const r=raio(y),a=s/r;return{p:[x+Math.cos(a)*r,y0+y,z+Math.sin(a)*r],ry:PI/2-a};},pula:(s,y,l,t)=>VA.some(f=>f(s,y,l,t))||!!topo&&y+t*.3>topo(s/raio(y))});
  return{y0,raio};};
/* casa redonda de barro (ou pedra) e colmo em cone */
export const casaRedonda=async(K,ms,o)=>{const{x,z,r=3.4,h=1.9,cone=3.6,porta:pa=0,sem=1}=o,y0=K.alt(x,z)-.12;
  {const g=new THREE.CylinderGeometry(r,r*1.03,h,40,6,true,pa+.32,2*PI-.64),p=g.attributes.position;for(let i=0;i<p.count;i++){const X=p.getX(i),Z=p.getZ(i),Y=p.getY(i),k=1+(fbm(X*1.3+sem,Z*1.3+Y*2,3)-.5)*.05;p.setXYZ(i,X*k,Y,Z*k);}g.translate(0,h/2,0);g.computeVertexNormals();ms.br.side=THREE.DoubleSide;K.poe(g,ms.br,m4(x,y0,z,0));}
  for(const s of[-1,1]){const a=pa+s*.32;K.poe(tora(h+.1,.09,8,4,.02),ms.vi,m4(x+Math.sin(a)*r,y0+h/2,z+Math.cos(a)*r));}{const[M,l]=entre([x+Math.sin(pa-.36)*r,y0+h-.08,z+Math.cos(pa-.36)*r],[x+Math.sin(pa+.36)*r,y0+h-.08,z+Math.cos(pa+.36)*r]);K.poe(tora(l,.08,8,4,.02),ms.vi,M);}
  /* cone de colmo em gomos, com beiral que passa a parede */
  const n=14,R2=r+.55,ye=y0+h-.22,L=hyp(R2,cone);for(let i=0;i<n;i++){const a=i/n*2*PI,c=Math.cos(a),s=Math.sin(a),X=V(s,0,-c),Y=V(-c*R2,cone,-s*R2).normalize(),Z=X.clone().cross(Y),B=new THREE.Matrix4().makeBasis(X,Y,Z).setPosition(x+c*R2,ye,z+s*R2);colmo(K,ms.co,ms.cf,B,2*R2*Math.sin(PI/n)+.3,L*.96,.34,sem*31+i,36);}
  return y0;};
/* barranco de terra em anel para o terra() do lugar: devolve a altura a somar */
export const barranco=(d,R0,larg,alto,portas=[],ang=0)=>{const b=1-cl(Math.abs(d-R0)/larg);let k=Math.min(1,b*1.45)**1.15;for(const p of portas){const da=Math.abs(Math.atan2(Math.sin(ang-p),Math.cos(ang-p)))*d;k*=ss(2.2,4.6,da);}return alto*k;};
/* fileira de estacas ao longo de P */
export const pali=(K,m,P,h=2.2,passo=.24,o={})=>{semente(o.sem||5);for(let q=1;q<P.length;q++){const[a,b]=P[q-1],[c,d]=P[q],L=hyp(c-a,d-b);for(let s=0;s<L;s+=passo*r_(.85,1.15)){if(o.falha&&R()<o.falha)continue;const x=mix(a,c,s/L),z=mix(b,d,s/L),H=h*r_(.82,1.1),y=(o.y?o.y(x,z):K.alt(x,z))-.25,t=r_(.75,1.15);K.poe(tora(H,r_(.07,.11),7,4,.03),m,m4(x,y+H/2,z,R()*6,1,1,1,r_(-.05,.05),r_(-.05,.05)),[t,t,t*.97]);if(o.ponta)K.poe(new THREE.ConeGeometry(.09,.22,7),m,m4(x,y+H+.1,z),[t,t,t]);}}};
/* cerca de varas */
export const cerca=(K,m,P,h=1.1,o={})=>{semente(o.sem||8);for(let q=1;q<P.length;q++){const[a,b]=P[q-1],[c,d]=P[q],L=hyp(c-a,d-b),n=Math.max(1,Math.round(L/2.2));for(let i=0;i<=n;i++){const x=mix(a,c,i/n),z=mix(b,d,i/n);K.poe(tora(h+.35,.055,7,3,.03),m,m4(x,K.alt(x,z)+h/2-.15,z,R()*6,1,1,1,r_(-.06,.06),r_(-.06,.06)));}for(const y of[.45,.95].slice(0,h>.8?2:1)){const[M,l]=entre([a,K.alt(a,b)+y*h,b],[c,K.alt(c,d)+y*h,d]);K.poe(tora(l+.2,.035,6,4,.04),m,M);}}};
/* paredão de rocha em camadas, de blocos grandes, com vãos cavados atrás (celas): P = linha da base [[x,z],...], h = altura;
   vaos = [[s, y, w, h, fundo]] ao longo da linha; o vão leva o interior (caixa vista por dentro) */
export const paredao=(K,m,mi,o)=>{const{P,h,vaos=[],sem=3,hh=[.55,1.3],ll=[1.4,3.6],esp=2.6,inclina=.12,yb}=o,seg=[];let S=0;for(let q=1;q<P.length;q++){const[a,b]=P[q-1],[c,d]=P[q],L=hyp(c-a,d-b);seg.push([S,L,a,b,(c-a)/L,(d-b)/L]);S+=L;}
  const pt=s=>{for(const g of seg)if(s<=g[0]+g[1]+1e-6){const t=s-g[0];return[g[2]+g[4]*t,g[3]+g[5]*t,g[4],g[5]];}const g=seg[seg.length-1];return[g[2]+g[4]*g[1],g[3]+g[5]*g[1],g[4],g[5]];};
  const base=yb??Math.min(...P.map(([x,z])=>K.alt(x,z)))-1.2,ALT=typeof h==='function'?h:()=>h;
  K.parede('pa'+sem,m,{y0:0,y1:Math.max(...[...Array(40)].map((_,i)=>ALT(S*i/39))),L:S,hh,ll,esp,junta:.04,red:.10,tor:.10,tom:.12,salto:.12,gira:.03,sem,
   pula:(s,y,l,t)=>y>ALT(s)+t*.2||vaos.some(([vs,vy,vw,vh])=>Math.abs(s-vs)<vw/2+l*.35&&y+t*.38>vy&&y-t*.38<vy+vh),
   de:(s,y)=>{const[x,z,ux,uz]=pt(s),n=-y*inclina;return{p:[x-uz*n,base+y,z+ux*n],ry:Math.atan2(-uz,ux)};}});
  /* as celas: chão, teto e três paredes vistos por dentro, de rocha mais escura */
  for(const[vs,vy,vw,vh,fu=3.2]of vaos){const[x,z,ux,uz]=pt(vs),n=-(vy+vh/2)*inclina,cx=x-uz*(n-fu/2),cz=z+ux*(n-fu/2),g=caixaAberta(vw+.5,vh+.4,fu+esp*.6,4,3,4,.1,sem);K.poe(g,mi,m4(cx,base+vy+vh/2-.1,cz,Math.atan2(-uz,ux)));}
  return{pt,base,S};};
/* caixa vista por dentro, sem a face +z (a boca) */
export const caixaAberta=(w,h,d,sx=4,sy=3,sz=4,ruido=0,sem=1)=>{const g=new THREE.BoxGeometry(w,h,d,sx,sy,sz),p=g.attributes.position;if(ruido)for(let i=0;i<p.count;i++)p.setXYZ(i,p.getX(i)+(noise(p.getY(i)*2+sem,p.getZ(i)*2)-.5)*ruido*1.8,p.getY(i)+(noise(p.getX(i)*2,p.getZ(i)*2+sem)-.5)*ruido,p.getZ(i));g.computeVertexNormals();const n=g.toNonIndexed(),P=n.attributes.position,keep=[];for(let t=0;t<P.count;t+=3){if(P.getZ(t)>d/2-.01&&P.getZ(t+1)>d/2-.01&&P.getZ(t+2)>d/2-.01)continue;keep.push(t);}
  const q=new THREE.BufferGeometry();for(const a of['position','normal','uv']){const A=n.attributes[a],k=A.itemSize,o=new Float32Array(keep.length*3*k);keep.forEach((t,i)=>{for(let j=0;j<3*k;j++)o[i*3*k+j]=A.array[t*k+j];});q.setAttribute(a,new THREE.BufferAttribute(o,k));}return q;};
/* arco de pedra: vão de largura w e altura h (até o pé do arco), espessura e, em M */
export const arco=(K,m,M,w,h,e=.7,sem=4)=>{const r=w/2,n=Math.ceil(PI*r/.32);semente(sem);for(let i=0;i<n;i++){const a0=PI*i/n,a1=PI*(i+1)/n,a=(a0+a1)/2,g=bloco(200+i%6,.06,.03);K.poe(g,m,M.clone().multiply(m4(Math.cos(a)*(r+.2),h+Math.sin(a)*(r+.2),0,0,1,1,1,0,a-PI/2)).multiply(m4(0,0,0,0,(a1-a0)*(r+.2)-.02,.42,e)),[.95+R()*.1,.95,.93]);}
  for(const s of[-1,1])for(let y=0;y<h;){const t=Math.min(h-y,r_(.3,.46));K.poe(bloco(220+(y*7|0)%6,.06,.03),m,M.clone().multiply(m4(s*(r+.22),y+t/2,0,0,.46,t-.012,e)),[.95+R()*.1,.95,.93]);y+=t;}};
/* pintura sobre a cal: um desenho de canvas (w x h metros) com chuva que apaga um lado e cal que descasca */
export const pintura=(w,h,des,o={})=>{const px=o.px||110,c=document.createElement('canvas');c.width=Math.round(w*px);c.height=Math.round(h*px);const g=c.getContext('2d');g.fillStyle=o.fundo||'#d9d0bd';g.fillRect(0,0,c.width,c.height);g.save();g.scale(px,px);des(g,w,h);g.restore();
  const im=g.getImageData(0,0,c.width,c.height),d=im.data;for(let j=0;j<c.height;j++)for(let i=0;i<c.width;i++){const k=(j*c.width+i)*4,u=i/c.width,v=j/c.height,ch=cl((o.chuva??.5)*(1.15-u*1.3)+(fbm(u*9,v*14,4)-.5)*.6+v*.25*(o.chuva??.5)),cal=ss(.62,.70,fbm(u*w*1.6+3,v*h*1.6,5)),gasto=Math.max(ch,cal*.85);const f=o.fundo2||[214,206,188],L=d[k]*.3+d[k+1]*.55+d[k+2]*.15,sa=o.sat??.62,gr=.86+.2*fbm(i*.08,j*.08,3)+.06*(noise(i*.9,j*.9)-.5);for(let e=0;e<3;e++){const v=mix(L,d[k+e],sa)*gr;d[k+e]=mix(v,f[e]*(cal>.5?.82:1),gasto);}}
  g.putImageData(im,0,0);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;};
/* plano com a pintura, levemente ondulado como cal sobre pedra */
/* material de pintura: no jogo vira uma foto própria (assar.html grava a tela; ferramentas/europa.py a leva para as fotos) */
export const pintMat=(K,t,lado=0)=>{const m=K.mPint||(K.mPint=new Map());let q=m.get(t);if(!q){q=new THREE.MeshStandardMaterial({map:t,roughness:.95,side:lado?THREE.DoubleSide:THREE.FrontSide});K.nPint=(K.nPint||0)+1;q.EU=['p'+(K.l||'x')+K.nPint,{tri:0,cor:[.64,.64,.64],sat:1,escorre:.12,rel:.3,...(lado?{lado:1}:{})}];q.PINT=t.image;m.set(t,q);}return q;};
export const painel=(K,t,M,w,h)=>{const g=new THREE.PlaneGeometry(w,h,Math.round(w*4),Math.round(h*4)),p=g.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,(fbm(p.getX(i)*.9,p.getY(i)*.9,3)-.5)*.05);g.computeVertexNormals();K.poe(g,pintMat(K,t),M);};
/* telhado de quatro águas ou duas águas em placa de pedra, telha de madeira ou palha: faces planas com textura de material */
export const telhadoPlano=(K,m,M,L,W,hc,o={})=>{const be=o.beiral??.45,A=L/2+be,B=W/2+be,t=o.esp??.12,g=new THREE.BufferGeometry(),q=o.quatro?[[-A,0,B],[A,0,B],[A-hc*(A/B)*.9,hc,0],[-A+hc*(A/B)*.9,hc,0]]:[[-A,0,B],[A,0,B],[A,hc,0],[-A,hc,0]],P=[],add=(a,b,c)=>P.push(...a,...b,...c);
  for(const f of[1,-1]){const Q=q.map(([x,y,z])=>[x,y,z*f]);if(f>0){add(Q[0],Q[1],Q[2]);add(Q[0],Q[2],Q[3]);}else{add(Q[1],Q[0],Q[2]);add(Q[2],Q[0],Q[3]);}}
  if(o.quatro)for(const s of[1,-1]){const a=[s*A,0,B],b=[s*A,0,-B],c=[s*(A-hc*(A/B)*.9),hc,0];if(s>0)add(b,c,a);else add(a,c,b);}
  g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.computeVertexNormals();const n=g.toNonIndexed();const uv=[];const p=n.attributes.position;for(let i=0;i<p.count;i++)uv.push(p.getX(i),p.getZ(i)+p.getY(i));n.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));K.poe(n,m,M);
  const e=new THREE.BoxGeometry(L+2*be,t,.2);if(!o.quatro)for(const f of[1,-1])K.poe(e,m,M.clone().multiply(m4(0,-t/2,f*B)));};
/* pessoa para escala, como na primeira leva */
export const gente=(K,L)=>{for(const[i,x,z,ry]of L)K.pessoa(i,x,z,ry);};
/* vistas: [de, para, fov, onde fica quem dá a escala] com altura relativa ao chão */
export const vista=(de,para,fov=56,jog)=>({de,para,fov,jog});
/* hera: folhas pequenas coladas à pedra. onde() => [x,y,z,ry] ou nada (ry = para onde a face olha) */
export const hera=(K,n,onde,o={})=>{const m=K.mHera||(K.mHera=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.75,side:THREE.DoubleSide})),g=K.gHera||(K.gHera=(()=>{const s=new THREE.Shape();s.moveTo(0,0);s.quadraticCurveTo(.07,.02,.06,.07);s.lineTo(.03,.06);s.lineTo(0,.1);s.lineTo(-.03,.06);s.lineTo(-.06,.07);s.quadraticCurveTo(-.07,.02,0,0);return new THREE.ShapeGeometry(s);})());semente(o.sem||91);
  for(let i=0;i<n*2&&n>0;i++){const q=onde();if(!q)continue;const[x,y,z,ry]=q,s=r_(.8,1.6)*(o.esc||1),k=r_(.55,1.1);K.inst('hera',g,m,m4(x+Math.sin(ry)*.02,y,z+Math.cos(ry)*.02,ry+r_(-.5,.5),s,s,s,r_(-.9,.2),r_(-1.2,1.2)),[.10*k,.17*k,.06*k]);n--;}};
/* sino de bronze: boca para baixo, d = diâmetro da boca */
export const sino=(K,m,M,d=.9)=>{const r=d/2,P=[[0,1.28],[.30,1.25],[.43,1.15],[.47,.95],[.50,.6],[.62,.32],[.84,.12],[.98,.02],[1,0],[.92,0],[.80,.08],[.55,.28],[.42,.58],[.38,.95],[.30,1.12],[0,1.16]].map(([a,b])=>new THREE.Vector2(a*r,b*r));const g=new THREE.LatheGeometry(P,36);K.poe(g,m,M);K.poe(new THREE.TorusGeometry(r*.18,r*.05,8,16),m,M.clone().multiply(m4(0,1.32*r,0)));};
/* galhos de ninho no alto */
export const ninho=(K,m,x,y,z,r=.8)=>{for(let i=0;i<70;i++){const a=R()*6.28,b=r*(.55+R()*.5),l=r_(.5,1.1);K.poe(tora(l,r_(.008,.018),5,2,.04),m,m4(x+Math.cos(a)*b,y+R()*.28,z+Math.sin(a)*b,a+PI/2+r_(-.6,.6),1,1,1,PI/2+r_(-.4,.4),r_(-.3,.3)));}};
/* meda de feno: cone arredondado com fios soltos e a vara no meio */
export const meda=(K,m,mv,x,z,r=1.7,h=3.2)=>{const y=K.alt(x,z)-.05,P=[...Array(14)].map((_,i)=>{const t=i/13;return new THREE.Vector2(r*Math.pow(1-t,.55)*(1+.06*Math.sin(t*9))+.02,h*t);});const g=new THREE.LatheGeometry(P,28),p=g.attributes.position;for(let i=0;i<p.count;i++){const k=1+(fbm(p.getX(i)*2,p.getY(i)*2+p.getZ(i)*2,3)-.5)*.12;p.setX(i,p.getX(i)*k);p.setZ(i,p.getZ(i)*k);}g.computeVertexNormals();K.poe(g,m,m4(x,y,z));
  const f=K.Gf||(K.Gf=new THREE.BoxGeometry(.011,.62,.006));for(let i=0;i<420;i++){const t=Math.pow(R(),1.4)*.92,a=R()*6.28,rr=r*Math.pow(1-t,.55)+.02;K.inst('colmo',f,m,m4(x+Math.cos(a)*rr,y+h*t,z+Math.sin(a)*rr,-a,1,r_(.5,1.1),1,r_(-.3,.3)+(1-t)*.2,r_(-.5,.5)),[r_(.8,1.2),r_(.75,1.1),.8]);}K.poe(tora(h*.32,.05,6,2),mv,m4(x,y+h*1.05,z));};
/* rocha de paredão como superfície contínua (não blocos): camadas horizontais de arenito, recuo com a altura, celas furadas e o interior atrás.
   P = base [[x,z],...]; h(s) altura; vaos = [[s,y,w,h,fundo]]; devolve pt(s) = [x,z,ux,uz] e o deslocamento off(s,y) para pôr coisas na face */
export const rochaVertical=(K,m,mi,o)=>{const{P,h,vaos=[],lisos=[],sem=3,inclina=.12,yb,passo=.3,camada=1.0,rugo=1.0}=o,seg=[];let S=0;for(let q=1;q<P.length;q++){const[a,b]=P[q-1],[c,d]=P[q],L=hyp(c-a,d-b);seg.push([S,L,a,b,(c-a)/L,(d-b)/L]);S+=L;}
  const pt=s=>{for(const g of seg)if(s<=g[0]+g[1]+1e-6){const t=s-g[0];return[g[2]+g[4]*t,g[3]+g[5]*t,g[4],g[5]];}const g=seg[seg.length-1];return[g[2]+g[4]*g[1],g[3]+g[5]*g[1],g[4],g[5]];};
  const base=yb??Math.min(...P.map(([x,z])=>K.alt(x,z)))-1.2,H=typeof h==='function'?h:()=>h,perto=(s,y)=>{let d=9;for(const[vs,vy,vw,vh]of vaos)d=Math.min(d,Math.max(Math.abs(s-vs)-vw/2,vy-y,y-vy-vh));return d;};
  const liso=(s,y)=>{let d=9;for(const[vs,vy,vw,vh]of lisos)d=Math.min(d,Math.max(Math.abs(s-vs)-vw/2,vy-y,y-vy-vh));return d;},off=(s,y)=>{const k=Math.min(ss(.05,.9,perto(s,y)),ss(-.2,1.6,liso(s,y))),l=(noise(y/camada*1.0+sem,s*.02)-.5)*.55*rugo+(fbm(s*.09+sem,y*.35,4)-.5)*1.6*rugo+(noise(s*.6,y*2.3+sem)-.5)*.10;return -y*inclina+l*k-.15*(1-k);};
  const ns=Math.ceil(S/passo),hm=Math.max(...[...Array(60)].map((_,i)=>H(S*i/59))),ny=Math.ceil((hm+1.5)/passo),Pt=[],I=[],ok=[];
  for(let j=0;j<=ny;j++)for(let i=0;i<=ns;i++){const s=i*S/ns,y=j*passo-.8,[x,z,ux,uz]=pt(s),top=H(s),yy=Math.min(y,top+.6),n=off(s,yy)-Math.max(0,y-top-.6)*1.6;Pt.push(x-uz*n,base+yy,z+ux*n);ok.push(perto(s,y)>-.02);}
  for(let j=0;j<ny;j++)for(let i=0;i<ns;i++){const a=j*(ns+1)+i,b=a+1,c=a+ns+1,d=c+1;if(!(ok[a]&&ok[b]&&ok[c]&&ok[d]))continue;I.push(a,b,c,b,d,c);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(Pt,3));g.setIndex(I);g.computeVertexNormals();const q=g.toNonIndexed();q.computeVertexNormals();const U=[],p=q.attributes.position;for(let i=0;i<p.count;i++)U.push(p.getX(i),p.getY(i));q.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));K.poe(q,m);
  for(const[vs,vy,vw,vh,fu=3.2]of vaos){const[x,z,ux,uz]=pt(vs),n=off(vs,vy+vh/2)+.06,cx=x-uz*(n-fu/2),cz=z+ux*(n-fu/2);K.poe(caixaAberta(vw+.02,vh+.02,fu,5,4,5,.06,sem),mi,m4(cx,base+vy+vh/2,cz,Math.atan2(-uz,ux),1,1,1,-inclina));}
  return{pt,base,S,off};};
/* parede em faixas de pedra e tijolo, retangular: centro, giro, comprimento, largura, altura; faixa a cada 'f' m, 'ft' m de tijolo; vaos na face +w */
export const caixaFaixas=(K,pd,tj,o)=>{const{x,z,ry=0,L,W,h,f=1.1,ft=.32,vaos=[],sem=1,empena=0,nome='fx'}=o,y0=o.y0??Math.min(...[[-L/2,-W/2],[L/2,-W/2],[-L/2,W/2],[L/2,W/2]].map(([u,w])=>K.alt(x+u*Math.cos(ry)+w*Math.sin(ry),z-u*Math.sin(ry)+w*Math.cos(ry))))-.3,c=Math.cos(ry),s=Math.sin(ry),
  F=[[L,0,W/2,0],[W,L/2,0,PI/2],[L,0,-W/2,PI],[W,-L/2,0,-PI/2]],tij=y=>((y%f)+f)%f>f-ft;
  F.forEach(([l,cu,cw,g],i)=>{const a=Math.cos(g),b=-Math.sin(g),de=(q,y)=>{const u=cu+a*(q-l/2),w=cw+b*(q-l/2);return{p:[x+u*c+w*s,y0+y,z-u*s+w*c],ry:g+ry};},topo=q=>(i%2&&empena)?h+empena*(1-Math.abs(q-l/2)/(l/2)):h,vao=(q,y,d,t)=>i===0&&vaos.some(([p,Y,A,H])=>Math.abs(q-p)<A/2+d*.42&&y+t*.4>Y&&y-t*.4<Y+H);
   K.parede(nome+'p'+sem,pd,{y0:-.6,y1:h+empena,L:l,hh:[.22,.36],ll:[.35,.9],esp:.6,red:.12,tor:.05,tom:.15,sem:sem*7+i,de,pula:(q,y,d,t)=>tij(y)||y>topo(q)-.05||vao(q,y,d,t)});
   K.parede(nome+'t'+sem,tj,{y0:-.6,y1:h+empena,L:l,hh:[.07,.08],ll:[.26,.30],esp:.55,red:.05,tor:.02,tom:.12,junta:.012,sem:sem*7+i+50,de,pula:(q,y,d,t)=>!tij(y)||y>topo(q)-.05||vao(q,y,d,t)});});
  return{y0,em:(u,y,w,a=0)=>m4(x+u*c+w*s,y0+y,z-u*s+w*c,ry+a)};};
/* cúpula sobre tambor */
export const cupula=(K,pd,tj,co,M,r=2.2,ht=2.4)=>{K.parede('cup',tj,{y0:0,y1:ht,L:2*PI*r,hh:[.07,.08],ll:[.26,.3],esp:.4,red:.05,tor:.02,tom:.12,junta:.012,sem:9,pula:(s,y)=>y>.5&&y<1.7&&((s/(2*PI*r)*8)%1)<.18,de:(s,y)=>{const a=s/r,p=V(Math.cos(a)*r,y,Math.sin(a)*r).applyMatrix4(M);return{p:[p.x,p.y,p.z],ry:PI/2-a};}});
  const g=new THREE.SphereGeometry(r+.2,24,10,0,2*PI,0,PI/2);K.poe(g,co,M.clone().multiply(m4(0,ht,0)));K.poe(new THREE.ConeGeometry(.12,.8,8),co,M.clone().multiply(m4(0,ht+r+.5,0)));};
/* torre quadrada de pedra que afina para cima: centro, giro, lado embaixo e em cima, altura; janelas [[face,u,y,w,h]] */
export const torreQuadrada=(K,pd,o)=>{const{x,z,ry=0,l0=5,l1=4.2,h=20,jan=[],sem=1,nome='tq'}=o,y0=o.y0??K.alt(x,z)-.4,c=Math.cos(ry),s=Math.sin(ry),lad=y=>mix(l0,l1,y/h);
  for(let f=0;f<4;f++){const g=f*PI/2;K.parede(nome+sem,pd,{y0:-.6,y1:h,L:y=>lad(y),hh:[.18,.52],ll:[.3,1.25],esp:.65,red:.17,tor:.10,tom:.24,salto:.08,gira:.03,sem:sem*9+f,
   pula:(q,y,d,t)=>jan.some(([F,u,Y,w,H])=>F===f&&Math.abs(q-lad(y)/2-u)<w/2+d*.42&&y+t*.4>Y&&y-t*.4<Y+H),
   de:(q,y)=>{const L=lad(y),u=q-L/2,w=L/2,a=Math.cos(g),b=-Math.sin(g),U=u*a+w*Math.sin(g),W=-u*Math.sin(g)*0+w*a+u*b*0;const lu=a*u+Math.sin(g)*w,lw=-Math.sin(g)*u+a*w;return{p:[x+lu*c+lw*s,y0+y,z-lu*s+lw*c],ry:ry+g};}});}
  return{y0,em:(u,y,w,a=0)=>m4(x+u*c+w*s,y0+y,z-u*s+w*c,ry+a)};};
