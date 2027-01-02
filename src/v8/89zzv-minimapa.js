/* ---------- V8.89zzv — MINIMAPA ----------
   Pedido de 28/12/2026: um mapa redondo em cima à direita. O norte fica em cima; a seta é quem joga, e o leque é o olhar.
   Nada é desenhado à mão: cada pedaço de 20 m lê o jogo de verdade. O relevo vem do chão, a água e os caminhos do terreno,
   e os muros e as casas da própria colisão, então toda cidade aparece como está. Os pedaços nascem do centro para fora,
   com tempo contado por quadro, e os velhos são relidos (a cidade só monta quando se chega perto).
   As figuras (ameaça, coletável, masmorra, cidade, estalagem, poço, banca, fogo) moram em
   89zzv-icones-mapa.js, prontas: aqui só são coladas. Inimigos reunidos levam uma ameaça só; além da borda, ela encosta no aro.
   Emboscada fica escondida até se mostrar (OCULTO), como antes. Cidade conhecida fica presa no aro até CIDLONGE metros, apontando
   o caminho; 0 = só aparece quando já está dentro do mapa.
   V8.minimapa.ms = custo por quadro. */
{
  const NC=16,CEL=1.25,PED=NC*CEL,ORC=1.6,MX=224,hyp=Math.hypot,R=V8.relevo,clamp=V8.clamp,M=V8.minimapa={ms:0,n:0,feitos:0};
  const css=document.createElement('style');css.textContent=`
  #hx .mm{--d:calc(var(--u)*var(--mm));transition:width .25s,height .25s;position:absolute;right:3vw;top:3.4vh;width:var(--d);height:var(--d);border-radius:50%;filter:drop-shadow(0 calc(var(--u)*.3) calc(var(--u)*.6) rgba(0,0,0,.8))}
  #hx .mm>div:not(.bt){position:absolute;z-index:1;inset:0;border-radius:50%;overflow:hidden;background:#17140f;box-shadow:0 0 0 1px rgba(226,212,178,.62),0 0 0 2px rgba(0,0,0,.55)}
  #hx .mm canvas{position:absolute;inset:0;width:100%;height:100%}
  #hx .mm>div:not(.bt)::after{content:'';position:absolute;inset:0;border-radius:50%;box-shadow:inset 0 0 calc(var(--u)*2.2) rgba(5,4,3,.75)}
  #hx .mm svg{position:absolute;z-index:2;left:50%;top:50%;width:calc(var(--u)*7);height:calc(var(--u)*7);margin:calc(var(--u)*-3.5) 0 0 calc(var(--u)*-3.5);overflow:visible}
  #hx .mm>b{position:absolute;z-index:3;left:50%;top:calc(var(--u)*-.55);width:calc(var(--u)*2);height:calc(var(--u)*2);margin-left:calc(var(--u)*-1);background:#14110e;box-shadow:0 0 0 1px rgba(226,212,178,.62);transform:rotate(45deg)}
  #hx .mm>b span{position:absolute;inset:0;transform:rotate(-45deg);text-align:center;font:600 calc(var(--u)*1.25)/calc(var(--u)*2) Cinzel,serif;color:#e6d6ae}
  #hx .obj2{top:calc(3.4vh + var(--u)*(var(--mm) + 3.5))}
  #hx{--mm:21}#hx.mmG{--mm:40}#hx.mmN{--mm:0}#hx.mmN .mm>*:not(.bt){display:none}
  /* botões redondos presos no aro, embaixo à esquerda; escondido, sobra um no canto */
  #hx .mm .bt{position:absolute;inset:0;z-index:4}#hx .mm .bt button{all:unset;pointer-events:auto;cursor:pointer;position:absolute;width:calc(var(--u)*2.7);height:calc(var(--u)*2.7);transform:translate(-50%,-50%);border-radius:50%;background:#14110e;box-shadow:0 0 0 1px rgba(226,212,178,.62),0 0 0 2px rgba(0,0,0,.55),0 calc(var(--u)*.2) calc(var(--u)*.5) rgba(0,0,0,.6)}
  #hx .mm .bt button:nth-child(1){left:3.6%;top:68.7%}#hx .mm .bt button:nth-child(2){left:17.9%;top:88.3%}#hx.mmN .mm .bt button:nth-child(2){left:auto;right:0;top:0;transform:none}
  #hx .mm .bt button:hover{box-shadow:0 0 0 1px #ecd9ac,0 0 0 2px rgba(0,0,0,.55),0 0 calc(var(--u)*.9) rgba(214,140,60,.5)}
  #hx .mm .bt svg{position:absolute;left:21%;top:21%;margin:0;width:58%;height:58%;fill:none;stroke:#e0d2ae;stroke-width:2.1;stroke-linecap:round;stroke-linejoin:round}
  #hx .mm .bt b{position:absolute;right:calc(100% + var(--u)*.5);top:50%;transform:translateY(-50%);font:600 calc(var(--u)*1.25)/1 "Avenir Next",Alegreya Sans,sans-serif;color:rgba(233,225,207,.8);text-shadow:0 1px 2px #000,0 0 4px #000}`;document.head.appendChild(css);
  const hx=document.getElementById('hx'),el=document.createElement('div');el.className='mm rec';el.setAttribute('aria-label','Minimapa');
  el.innerHTML='<div><canvas></canvas></div><svg viewBox="-50 -50 100 100"><g class="lq"><path d="M0 0L-26 -44A51 51 0 0 1 26 -44z" fill="url(#mmL)"/></g><g class="st"><path d="M0 -13L9 10 0 5 -9 10z" fill="#e9e3d4" stroke="#16110d" stroke-width="2.4" stroke-linejoin="round" paint-order="stroke"/><path d="M0 -13L0 5 -9 10z" fill="#a49c8c"/></g><defs><radialGradient id="mmL" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="50"><stop stop-color="#f3e6c4" stop-opacity=".42"/><stop offset="1" stop-color="#f3e6c4" stop-opacity="0"/></radialGradient></defs></svg><b><span>N</span></b><div class="bt"><button data-m="amplia"></button><button data-m="esconde"></button></div>';
  hx.appendChild(el);
  const cv=el.querySelector('canvas'),g=cv.getContext('2d'),lq=el.querySelector('.lq'),se=el.querySelector('.st'),bas=document.createElement('canvas');const gb=bas.getContext('2d');
  let RAIO=64,W=112,chegou=0,sujo=true,ux=1e9,uz=0,td=0,uzn='',tv=0;
  /* cores do lugar: cada bioma com a sua terra, apagada como no resto da tela */
  const COR={gelo:[150,156,158],pinho:[62,66,50],mata:[66,68,42],capim:[92,88,56],seco:[134,108,72],cinza:[74,69,66],brejo:[60,64,48],areia:[142,124,92]},BI=R.BI;
  const terra=(x,z)=>{let r=0,v=0,b=0,s=0;for(const n of BI){const w=COR[n]?R.peso(n,x,z):0;if(w<=.01)continue;const c=COR[n];r+=c[0]*w;v+=c[1]*w;b+=c[2]*w;s+=w;}return s>.05?[r/s,v/s,b/s]:[84,79,54];};
  const CAM=/caminho|cal[çc]|laje|rua|estrada|pedra|t[áa]bua|ponte|batid|sirga|cais|seixo|assoalho|terra[çc]o|degrau|paralelo|madeira/i,nomes=new Map(),ehCam=n=>{let q=nomes.get(n);if(q===undefined)nomes.set(n,q=CAM.test(n||'')&&!/mata/i.test(n));return q;};
  const P3=new THREE.Vector3(),H=new Float32Array((NC+1)*(NC+1)),im=gb.createImageData(NC,NC),PD=new Map(),TELHA=[96,88,76];let cur=null;
  const solido=(x,z,y,zn)=>{P3.set(x,y,z);P3.sal=P3.hra=undefined;collide(P3,.45,zn);return Math.abs(P3.x-x)+Math.abs(P3.z-z)>.03;};
  /* um pedaço, linha a linha, até o tempo acabar */
  const anda=fim=>{const c=cur,vila=c.zn==='vila';
    if(c.j<0){const N=NC+1;while(c.h<N*N){const i=c.h%N,j=c.h/N|0;H[c.h++]=vila?groundH(c.x+i*CEL,c.z+j*CEL):0;if((c.h&15)===0&&performance.now()>fim)return false;}c.j=0;c.base=vila?terra(c.x+PED/2,c.z+PED/2):[96,84,66];}
    while(c.j<NC){const j=c.j,z=c.z+(j+.5)*CEL;for(let i=0;i<NC;i++){const x=c.x+(i+.5)*CEL,k=j*(NC+1)+i,h=H[k],dx=(H[k+1]-h)/CEL,dz=(H[k+NC+1]-h)/CEL,t=terrainAt(c.zn,x,z)||{};
        let q=c.base,s=clamp(1+(dx*.75+dz*.75)*.8,.5,1.5);
        if(t.water||t.vadeia){q=t.water?[54,68,68]:[70,80,72];s=1;}
        else{let v=ehCam(t.name);if(!v&&vila&&V8.leito){const L=V8.leito.de(x,z);v=L[1]&&L[0]<3;}if(v){q=[150,132,100];s=.6+.4*s;}
          else if(Math.hypot(dx,dz)>1.1){q=[88,82,74];}
          if(solido(x,z,h,c.zn)){q=TELHA;s=.74;c.s[j*NC+i]=1;}}
        const o=(j*NC+i)*4,r=.95+.1*V8.hash2(Math.round(x*8),Math.round(z*8));im.data[o]=q[0]*s*r;im.data[o+1]=q[1]*s*r;im.data[o+2]=q[2]*s*r;im.data[o+3]=255;}
      c.j++;if(performance.now()>fim&&c.j<NC)return false;}
    let p=PD.get(c.k);if(!p){const a=document.createElement('canvas');a.width=a.height=NC;p={a,g:a.getContext('2d')};}else PD.delete(c.k);p.g.putImageData(im,0,0);p.s=c.s;p.t=performance.now();PD.set(c.k,p);if(PD.size>420)PD.delete(PD.keys().next().value);M.feitos++;sujo=true;cur=null;return true;};
  const escolhe=(zn,px,pz)=>{const a=Math.floor(px/PED),b=Math.floor(pz/PED),n=Math.ceil(RAIO/PED);let m=null,md=1e9,v=null,vt=performance.now()-15000;
    for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){const x=(a+i)*PED,z=(b+j)*PED,d=hyp(x+PED/2-px,z+PED/2-pz);if(d>RAIO+PED*.7)continue;const k=zn+'|'+(a+i)+'|'+(b+j),p=PD.get(k);if(!p){if(d<md){md=d;m={k,x,z,zn,h:0,j:-1,s:new Uint8Array(NC*NC)};}}else if(p.t<vt){vt=p.t;v={k,x,z,zn,h:0,j:-1,s:new Uint8Array(NC*NC)};}}
    M.falta=!!m;return m||v;};
  /* ---- o que se colhe: a planta diz o seu nome no uso, o resto se conhece pelo verbo ---- */
  const REC=[[/^(Colher|Apanhar)/,'planta'],[/^(Coletar|Cortar lenha)/,'lenha'],[/^(Minerar|Colher minério)/,'minerio'],[/^Pescar/,'peixe']],IC=V8.icMapa;
  const rot8=new Map(),rec=l=>{let q=rot8.get(l);if(q===undefined){q=null;if(typeof l==='string')for(const r of REC)if(r[0].test(l))q=r;if(/^(Colher minério)/.test(l||''))q=REC[2];rot8.set(l,q);}return q;};
  let RL=[],rt=0;const recursos=(px,pz,zn)=>{const t=performance.now();if(t<rt)return RL;rt=t+900;RL=[];for(const it of interactables){if(it.zone!==zn||it.used||Math.abs(it.x-px)>RAIO+20||Math.abs(it.z-pz)>RAIO+20)continue;const q=rec(it.label);if(!q)continue;try{if(it.cond&&!it.cond())continue;}catch(e){continue;}RL.push([it.x,it.z,q[1]]);}return RL;};
  /* ---- quem está vivo e quer mal: quem arma emboscada só aparece depois que se mostra ---- */
  const OCULTO=/^(assassino|afogado)$/,EN=[];let enT=0,enZn='';const inimigos=(px,pz,zn)=>{const agora=performance.now();if(agora<enT&&zn===enZn)return EN;enT=agora+120;enZn=zn;EN.length=0;const oc=new Set(),T=V8.territorio;if(T)for(const b of T.bandos)if(OCULTO.test(b.e)&&!b.luta&&!b.brigou)for(const a of b.corpos())if(a&&a.e)oc.add(a.e);
    for(const e of enemies){if(e.dead||e.gone||e.prey||e.zone!==zn||oc.has(e)||!e.pos)continue;const d=hyp(e.pos.x-px,e.pos.z-pz);if(d<RAIO*1.9)EN.push([e.pos.x,e.pos.z,d,e.boss]);}
    for(const v of villagers)if(!v.dead&&v.state==='hostile'&&v.zone===zn){const d=hyp(v.pos.x-px,v.pos.z-pz);if(d<RAIO*1.9)EN.push([v.pos.x,v.pos.z,d,0]);}return EN;};M.inimigos=()=>inimigos(player.pos.x,player.pos.z,player.zone).length;M.recursos=()=>recursos(player.pos.x,player.pos.z,player.zone).length;
  /* ---- masmorra é a porta que leva para baixo da terra: arco no lugar da porta comum ---- */
  const PORTA=/^(Entrar|Sair|Abrir a porta)/,POUSO=/^Entrar n[ao] (estalagem|taverna|Taverna|cantina)/,POCO=/^(Encher o cantil no poço|Tirar água do poço)/,FUNDO=/^Descer à (cripta|masmorra)|^Descer pela galeria|^Entrar na mina|^Entrar no arco sob/;let PL=[],pt=0,pk='';
  const portas=(px,pz,zn)=>{const t=performance.now();if(t<pt&&pk===zn)return PL;pt=t+900;pk=zn;PL=[];for(const it of interactables){if(it.zone!==zn||it.used||typeof it.label!=='string'||Math.abs(it.x-px)>RAIO+20||Math.abs(it.z-pz)>RAIO+20)continue;const f=FUNDO.test(it.label);if(!f&&!PORTA.test(it.label))continue;PL.push([it.x,it.z,f?'masmorra':POUSO.test(it.label)?'estalagem':'porta']);}for(const it of interactables){if(it.zone!==zn||typeof it.label!=='string'||!POCO.test(it.label)||Math.abs(it.x-px)>RAIO+20||Math.abs(it.z-pz)>RAIO+20)continue;PL.push([it.x,it.z,'agua']);}return PL;};
  /* ---- cidade conhecida: só quem já esteve nela a vê aqui (o mapa do M mostra todas, sempre). No centro dela a figura some: já se chegou ---- */
  const CIDLONGE=600;let CL=[],ct=0;const cidades=()=>{const t=performance.now();if(t<ct)return CL;ct=t+3000;CL=(V8.mapa&&V8.mapa.lugares||[]).filter(c=>!c.ceu&&(!c.p||knownPlaces.has(c.p)));return CL;};
  /* as figuras, de baixo para cima: lugar, coisa, perigo */
  const sinais=(px,pz,zn,e,c)=>{const u=innerHeight*Math.min(devicePixelRatio||1,2)/900,cola=(n,a,b,gira)=>{const L=Math.round(IC.LADO[n]*u),q=IC.pega(n,L);if(gira===undefined)g.drawImage(q,Math.round(c+a-L/2),Math.round(c+b-L/2));else{g.save();g.translate(c+a,c+b);g.rotate(gira);g.drawImage(q,-L/2,-L/2);g.restore();}},
      pinta=(x,z,n)=>{const a=(x-px)*e,b=(z-pz)*e;if(hyp(a,b)<=c-7*u)cola(n,a,b);},perto=(x,z)=>Math.abs(x-px)<RAIO&&Math.abs(z-pz)<RAIO;
    if(zn==='vila')for(const p of cidades()){let a=(p.x-px)*e,b=(p.z-pz)*e;const l=hyp(a,b),mx=c-(b<0&&Math.abs(a)<l*.2?30:13)*u;/* ao norte, desce para não ficar atrás do N */if(l/e<60)continue;if(l>mx){if(l/e>CIDLONGE)continue;a*=mx/l;b*=mx/l;}cola('cidade',a,b);}
    /* porta comum não entra: só o que serve a quem viaja, pouso e água */
    const P=portas(px,pz,zn);for(const[x,z,n]of P)if((n==='estalagem'||n==='agua')&&perto(x,z))pinta(x,z,n);
    if(zn==='vila'){for(const f of V8.fogueiras||[])if(perto(f.x,f.z))pinta(f.x,f.z,'fogo');for(const q of V8.semGente&&V8.semGente.lojas||[])if(perto(q[1],q[2]))pinta(q[1],q[2],'banca');}
    /* na boca da mina também se minera: o recurso encosta ao lado do arco, para um não tapar o outro */
    const F=P.filter(q=>q[2]==='masmorra'),lado=17*u/e;for(const[x,z,n]of recursos(px,pz,zn)){let X=x;for(const q of F)if(hyp(x-q[0],z-q[1])<lado*.7)X=q[0]+(x>q[0]+.1?lado:-lado);pinta(X,z,'coletavel');}
    for(const[x,z,n]of F)if(perto(x,z))pinta(x,z,n);
    /* inimigo não se marca um a um: os que andam a menos de 18 m uns dos outros são um grupo, e o meio do grupo leva uma ameaça.
       Longe demais, a ameaça encosta na borda, do lado de onde vem */
    const I=inimigos(px,pz,zn),gr=[],vis=new Uint8Array(I.length);for(let k=0;k<I.length;k++){if(vis[k])continue;vis[k]=1;const fila=[k];let sx=0,sz=0,n=0;
      while(fila.length){const a=fila.pop();sx+=I[a][0];sz+=I[a][1];n++;for(let b=0;b<I.length;b++)if(!vis[b]&&hyp(I[a][0]-I[b][0],I[a][1]-I[b][1])<18){vis[b]=1;fila.push(b);}}gr.push([sx/n,sz/n]);}
    const ja=[],perto2=IC.LADO.ameaca*u*.9;for(const[x,z]of gr){let a=(x-px)*e,b=(z-pz)*e;const l=hyp(a,b),mx=c-(b<0&&Math.abs(a)<l*.2?30:11)*u;/* ao norte, desce para não cobrir o N, como a cidade */if(l>mx){a*=mx/l;b*=mx/l;}/* duas ameaças que cairiam uma sobre a outra viram uma */if(ja.some(q=>hyp(q[0]-a,q[1]-b)<perto2))continue;ja.push([a,b]);cola('ameaca',a,b);}};
  /* casa é o que a parede fecha: o que não se alcança a pé, nem de fora nem de onde se está, ganha telhado */
  const SO=new Uint8Array(MX*MX),FI=new Int32Array(MX*MX);let bx=1e9,bz=0,bk='';
  const inunda=(q,v)=>{let a=0,b=0;const poe=k=>{if(!SO[k]){SO[k]=v;FI[b++]=k;}};for(const k of q)poe(k);while(a<b){const k=FI[a++],i=k%W;if(i)poe(k-1);if(i<W-1)poe(k+1);if(k>=W)poe(k-W);if(k<W*W-W)poe(k+W);}return b;};
  const compoe=(zn,x0,z0)=>{gb.fillStyle='#1d1914';gb.fillRect(0,0,W,W);SO.fill(0);
    for(let j=Math.floor(z0/NC);j*NC<z0+W;j++)for(let i=Math.floor(x0/NC);i*NC<x0+W;i++){const p=PD.get(zn+'|'+i+'|'+j);if(!p)continue;const X=i*NC-x0,Z=j*NC-z0;gb.drawImage(p.a,X,Z);for(let b=0;b<NC;b++){const y=Z+b;if(y<0||y>=W)continue;for(let a=0;a<NC;a++){const x=X+a;if(x>=0&&x<W&&p.s[b*NC+a])SO[y*W+x]=1;}}}
    const bo=[(W/2)*W+W/2];for(let i=0;i<W;i++)bo.push(i,W*W-1-i,i*W,i*W+W-1);inunda(bo,2);gb.fillStyle='rgb(104,78,60)';
    for(let k=0;k<W*W;k++)if(!SO[k]){const n=inunda([k],3);if(n>5&&n<700)for(let a=0;a<n;a++)gb.fillRect(FI[a]%W,FI[a]/W|0,1,1);}};
  const desenha=(zn,px,pz)=>{const D=Math.min(devicePixelRatio||1,2),t=Math.round(cv.clientWidth*D);if(!t)return;if(cv.width!==t)cv.width=cv.height=t;const x0=Math.floor(px/CEL)-W/2,z0=Math.floor(pz/CEL)-W/2;
    if(sujo||x0!==bx||z0!==bz||zn!==bk){compoe(zn,x0,z0);bx=x0;bz=z0;bk=zn;}
    const c=t/2,e=c/RAIO,q=CEL*e;g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(bas,c-(px/CEL-x0)*q,c-(pz/CEL-z0)*q,W*q,W*q);sinais(px,pz,zn,e,c);};
  /* três tamanhos: normal, ampliado (mostra mais longe) e escondido; fica guardado nas configurações */
  const bt=[...el.querySelectorAll('button')],ajusta=m=>{settings.minimapa=m;RAIO=m==='grande'?130:64;W=m==='grande'?MX:112;bas.width=bas.height=W;hx.classList.toggle('mmG',m==='grande');hx.classList.toggle('mmN',m==='nada');chegou=performance.now();sujo=true;cur=null;bx=1e9;ux=1e8;rot='';};
  let rot='';const rotula=()=>{const m=settings.minimapa,a=V8.tecla('mmAmplia'),e=V8.tecla('mmEsconde'),k=m+a+e;if(k===rot)return;rot=k;bt[0].style.display=m==='nada'?'none':'';const poe=(q,ic,t,n)=>{q.innerHTML='<svg viewBox="0 0 24 24">'+ic+'</svg><b>'+({',':'vírgula','.':'ponto'}[t]||t)+'</b>';q.setAttribute('aria-label',n);},LU='<circle cx="10" cy="10" r="7"/><path d="M15.300 15.300L21 21M7 10h6';
    poe(bt[0],LU+(m==='grande'?'"/>':'M10 7v6"/>'),a,m==='grande'?'Reduzir o minimapa':'Ampliar o minimapa');
    poe(bt[1],m==='nada'?'<path d="M9 4L3 6.500V20l6-2.500 6 2.500 6-2.500V4l-6 2.500zM9 4v13.500M15 6.500V20"/>':'<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12zM4 20.500L20 3.500"/>',e,m==='nada'?'Mostrar o minimapa':'Esconder o minimapa');};
  M.amplia=()=>{ajusta(settings.minimapa==='grande'?'normal':'grande');persistSettings();};M.esconde=()=>{ajusta(settings.minimapa==='nada'?'normal':'nada');persistSettings();};
  for(const b of bt){b.onclick=e=>{e.stopPropagation();M[b.dataset.m]();b.blur();};b.onmousedown=b.onpointerdown=e=>e.stopPropagation();}
  const graus=a=>(a*180/Math.PI).toFixed(1);
  M.tick=()=>{if(!started||!document.body.classList.contains('playing')||document.body.classList.contains('v8pag')||document.hidden)return;rotula();if(settings.minimapa==='nada')return;const zn=player.zone,px=player.pos.x,pz=player.pos.z,t=performance.now();
    if(zn!==uzn||hyp(px-ux,pz-uz)>60&&ux<1e8){uzn=zn;chegou=t;sujo=true;cur=null;}
    const vx=(player.vel&&player.vel.x)||0,vz=(player.vel&&player.vel.z)||0;
    if(!cur&&t>tv){cur=escolhe(zn,px+vx*2.2,pz+vz*2.2);if(!cur)tv=t+400;}
    if(cur){const fim=t+(M.falta?(PD.size&&t-chegou>9000?ORC:settings.minimapa==='grande'?5.5:3.2):.8);do{if(!anda(fim))break;cur=escolhe(zn,px+vx*2.2,pz+vz*2.2);}while(cur&&performance.now()<fim);}
    if((sujo&&t-td>90)||hyp(px-ux,pz-uz)>.2&&t-td>33||t-td>(EN.length?90:250)){desenha(zn,px,pz);sujo=false;ux=px;uz=pz;td=t;M.desenhos=(M.desenhos||0)+1;}
    lq.setAttribute('transform','rotate('+graus(Math.PI-camYaw)+')');se.setAttribute('transform','rotate('+graus(Math.PI-player.yaw)+')');
    M.ms+=(performance.now()-t-M.ms)*.02;M.n=PD.size;
    if(t-(M.logT||0)>10000){const dt=(t-(M.logT||t))/1000;M.logT=t;
      console.log('minimapa: '+Math.round((M.desenhos||0)/Math.max(1,dt))+' desenhos/s tiles='+PD.size+
        ' feitos10s='+(M.feitos-(M.feitosLog||0))+' falta='+!!M.falta+' ms='+M.ms.toFixed(2));M.desenhos=0;M.feitosLog=M.feitos;}};
  ajusta(['grande','nada'].includes(settings.minimapa)?settings.minimapa:'normal');const loop=()=>{try{M.tick();}catch(e){if(!M.erro){M.erro=e.message;console.error('minimapa',e);}}requestAnimationFrame(loop);};requestAnimationFrame(loop);
}
