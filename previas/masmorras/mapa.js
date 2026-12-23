/* MASMORRAS, FASE 1: o mapa da ilha e o quadro das fichas. O chão, a costa, os rios e as estradas são os do jogo:
   o traço vem de previas/ilha-mapa/desenho.js, com os caminhos de do-jogo.json (tirados de 16a e 16k). Os lugares vêm de masmorras.json. */
const INK='#3a281b',SANGUE='#7d2418',OSSO='#f1e3c2';
/* onde o nome fica em volta da marca: [dx, dy em metros, alinhamento] */
const ROT={cripta:[170,-20,'left'],fumeiro:[-150,30,'right'],sumidouro:[150,30,'left'],mina:[150,-60,'left'],forte:[-150,20,'right'],catacumba:[-140,30,'right'],anfiteatro:[150,30,'left'],igreja:[0,-180,'center'],comportas:[0,270,'center'],templo:[0,280,'center'],tumulo:[0,-160,'center'],mare:[0,300,'center'],barco:[0,-190,'center'],prisao:[-20,290,'left'],casa:[170,110,'left']};
const DESVIO={catacumba:[-440,-60],anfiteatro:[430,-30],templo:[430,190],casa:[230,110],cripta:[330,-190],igreja:[0,-190]};/* marca perto demais da cidade: sai do ponto e um fio leva até ele */
const selo=(g,x,y,r,n,grande)=>{g.save();g.shadowColor='rgba(30,15,5,.55)';g.shadowBlur=r*.35;g.shadowOffsetY=r*.12;g.beginPath();
  for(let i=0;i<=40;i++){const a=i/40*6.2832,q=r*(1+.045*Math.sin(a*5+n)+.03*Math.sin(a*9+n*2));g[i?'lineTo':'moveTo'](x+Math.cos(a)*q,y+Math.sin(a)*q);}g.closePath();g.fillStyle=grande?SANGUE:OSSO;g.fill();g.restore();
  g.lineWidth=r*.09;g.strokeStyle=grande?'#4d120a':INK;g.stroke();g.beginPath();g.arc(x,y,r*.78,0,7);g.lineWidth=r*.05;g.strokeStyle=grande?'#c98a63':'#8b6a48';g.stroke();
  g.fillStyle=grande?OSSO:INK;g.font='600 '+r*(n>9?.95:1.1)+'px Cinzel';g.textAlign='center';g.textBaseline='middle';g.fillText(n,x,y+r*.06);g.textBaseline='alphabetic';};
const halo=(g,t,x,y,cor=INK,e=9)=>{g.lineJoin='round';g.lineWidth=e;g.strokeStyle='rgba(238,220,180,.88)';g.strokeText(t,x,y);g.fillStyle=cor;g.fillText(t,x,y);};
export const mapa=(M,J,E=.25)=>{
  M.E=M.E.filter(q=>!q.nova).map(q=>{const k=Object.keys(J.EST).find(n=>q.n.endsWith(n));return k?{n:q.n,p:q.p.filter(a=>Math.hypot(...a)<Math.hypot(...J.EST[k].M[0])).concat(J.EST[k].M,[J.EST[k].F])}:q;});
  M.T=[];M.CANAL=null;M.PONTE=null;M.RIOS=J.RIOS;M.semLegenda=1;M.letra={n:1.05,c:46,p:34,o:36};
  /* a mata do desenho abre clareira em volta de cada marca */M.RU=[...J.RU||[],...J.D.map(d=>['',...d.p])];
  const c=DESENHA(M,E,'as masmorras'),g=c.getContext('2d'),u=E/.19,X=x=>(x+8400)*E,Y=z=>(z+6350)*E;
  for(const[n,p]of J.X){const x=X(p[0]),y=Y(p[1]),r=9*u;g.beginPath();g.moveTo(x,y-r);g.lineTo(x+r,y);g.lineTo(x,y+r);g.lineTo(x-r,y);g.closePath();g.fillStyle=INK;g.fill();g.lineWidth=2.4*u;g.strokeStyle=OSSO;g.stroke();}
  for(const d of J.D){const[ax,ay]=[X(d.p[0]),Y(d.p[1])],v=DESVIO[d.id]||[0,0],x=ax+v[0]*E*1.5,y=ay+v[1]*E*1.5,G=d.porte==='grande';
    if(v[0]||v[1]){g.beginPath();g.moveTo(ax,ay);g.lineTo(x,y);g.lineWidth=3*u;g.strokeStyle=SANGUE;g.stroke();g.beginPath();g.arc(ax,ay,5*u,0,7);g.fillStyle=SANGUE;g.fill();}
    selo(g,x,y,(G?25:19)*u,d.n,G);const[a,b,al]=ROT[d.id];g.textAlign=al;g.font=(G?'600 ':'500 ')+(G?25:21)*u+'px Alegreya';halo(g,d.nome,x+a*E*1.05,y+b*E*1.05,G?'#5e160d':INK,7*u);}
  /* legenda solta sobre o mar, sem caixa */
  const lx=X(4700),ly=Y(4560);g.textAlign='left';[['g','as sete provas, uma por bioma'],['m','as oito menores'],['e','o que já existe no jogo']].forEach(([k,t],i)=>{const y=ly+i*46*u;if(k==='e'){const r=9*u;g.beginPath();g.moveTo(lx,y-r);g.lineTo(lx+r,y);g.lineTo(lx,y+r);g.lineTo(lx-r,y);g.fillStyle=INK;g.fill();}else selo(g,lx,y,(k==='g'?20:15)*u,k==='g'?1:2,k==='g');g.textAlign='left';g.font='italic 500 '+27*u+'px Alegreya';halo(g,t,lx+34*u,y+9*u,INK,6*u);});
  return c;};
export const papel=(L,A,M)=>{const c=document.createElement('canvas');c.width=L;c.height=A;const g=c.getContext('2d'),w=L>>1,h=A>>1,I=new ImageData(w,h),p=I.data;
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const f=M.fbm(i*.008+3,j*.008,5),r=M.noise(i*.9,j*.9)-.5,b=Math.min(i,j,w-i,h-j)/w,k=(j*w+i)*4,e=M.ss(.05,0,b);p[k]=231+(f-.5)*46+r*8-e*46;p[k+1]=211+(f-.5)*50+r*8-e*56;p[k+2]=170+(f-.5)*54+r*8-e*62;p[k+3]=255;}
  const t=document.createElement('canvas');t.width=w;t.height=h;t.getContext('2d').putImageData(I,0,0);g.drawImage(t,0,0,L,A);return[c,g];};
export const escreve=(g,t,x,y,l,a,seco)=>{let s='',n=0;for(const w of t.split(' ')){const q=s?s+' '+w:w;if(g.measureText(q).width>l&&s){if(!seco)g.fillText(s,x,y+n*a);n++;s=w;}else s=q;}if(!seco)g.fillText(s,x,y+n*a);return n+1;};
export const quadro=(J,M)=>{const L=4200,CO=3,MX=150,GAP=90,W=(L-2*MX-(CO-1)*GAP)/CO,F=[['entrada','Entrada'],['uso','Uso antigo'],['dono','Dono atual'],['recompensa','Recompensa'],['atalho','Atalho']],PX=37,LH=46,RX=218;
  const m=document.createElement('canvas').getContext('2d');const fonte=(g,b)=>g.font=(b?'700 ':'400 ')+PX+'px "Alegreya Sans"';
  const alt=d=>{fonte(m);let h=150;for(const[k]of F)h+=escreve(m,d[k],0,0,W-RX,LH,1)*LH+12;return h;};
  /* por bioma, na ordem das fichas, sempre na coluna mais curta não embaralha a leitura: linhas de três */
  const D=J.D,R=[];for(let i=0;i<D.length;i+=CO)R.push(D.slice(i,i+CO));const HR=R.map(r=>Math.max(...r.map(alt))+62),A=330+HR.reduce((a,b)=>a+b,0)+40;
  const[c,g]=papel(L,A,M);g.fillStyle=INK;g.textAlign='center';g.font='600 104px Cinzel';g.fillText('AS MASMORRAS DE BARATHRUM',L/2,190);g.font='italic 500 46px Alegreya';g.fillText('os números são os do mapa; selo vermelho é uma das sete provas',L/2,256);
  let y=330;R.forEach((r,j)=>{r.forEach((d,i)=>{const x=MX+i*(W+GAP),G=d.porte==='grande';selo(g,x+50,y+56,G?50:42,d.n,G);g.textAlign='left';g.fillStyle=G?'#6a190f':INK;let e=58;do{g.font='600 '+e+'px Alegreya';e-=2;}while(g.measureText(d.nome).width>W-130);g.fillText(d.nome,x+122,y+56);g.fillStyle='#6b5138';g.font='italic 500 38px Alegreya';g.fillText(d.bioma,x+122,y+102);
      let q=y+176;for(const[k,t]of F){fonte(g,1);g.fillStyle='#7a4a2c';g.fillText(t,x,q);fonte(g);g.fillStyle='#2c1e14';q+=escreve(g,d[k],x+RX,q,W-RX,LH)*LH+12;}});
    y+=HR[j];if(j<R.length-1){g.fillStyle='rgba(90,60,35,.35)';g.fillRect(MX,y-34,L-2*MX,2);}});return c;};
