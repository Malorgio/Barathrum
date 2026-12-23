/* Traça as estradas entre cidades e as trilhas da orla sobre o relevo do jogo.
   Roda dentro do jogo (console ou janela de teste) e devolve window.__TRI, que vai para assets/ilha/trilhas.json.
   Os pontos de passagem são os do mapa aprovado (previas/ilha-mapa/geo.js, plano B). */
window.__traca=()=>{
  const hyp=Math.hypot,I=V8.ilha,PG=30,GX=-8400,GZ=-6200,PX=561,PZ=381,N=PX*PZ;
  const RO={sal:V8.sul,fer:V8.noroeste,aur:V8.nordeste,der:V8.oeste,ukh:V8.sudeste};
  const cid=[RO.fer.F,RO.aur.F,RO.der.F,RO.ukh.F];
  const P=(n,p)=>V8.relevo.peso(n,p[0],p[1]);
  const alt=new Float32Array(N),cus=new Float32Array(N);
  for(let j=0;j<PZ;j++)for(let i=0;i<PX;i++){const k=j*PX+i,x=GX+i*PG,z=GZ+j*PG,s=V8.relevo.costa(x,z);
    if(s<70){cus[k]=1e6;continue;}
    const h=alt[k]=groundH(x,z),r=I.rio(x,z);let c=1+.7*P('brejo',[x,z])+.4*P('areia',[x,z])+2*Math.max(0,1-(s-70)/200);
    if(cid.some(q=>hyp(q.x-x,q.z-z)<440)||hyp(x,z)<2080||RO.sal.lago(x,z)<1.12||r[0]<r[2]+90)c=1e6;
    cus[k]=c;}
  const no=p=>Math.round((p[1]-GZ)/PG)*PX+Math.round((p[0]-GX)/PG);
  /* a passagem que cair em lugar proibido vai para o chão livre mais perto */
  const livre=p=>{if(cus[no(p)]<1e5)return p;for(let d=30;d<1500;d+=30)for(let t=0;t<6.28;t+=.3){const q=[p[0]+Math.cos(t)*d,p[1]+Math.sin(t)*d];if(cus[no(q)]<1e5)return q;}return p;};
  /* vizinhos de cavalo: a trilha pode virar em 16 rumos */
  const VI=[];for(let y=-2;y<3;y++)for(let x=-2;x<3;x++)if((x||y)&&!(x%2===0&&y%2===0))VI.push([x,y]);
  const vai=(a,b)=>{const A=no(livre(a)),B=no(livre(b)),d=new Float64Array(N).fill(1e15),pr=new Int32Array(N).fill(-1),q=[];const bx=B%PX,bz=B/PX|0;
    const poe=e=>{let i=q.push(e)-1;while(i){const p=(i-1)>>1;if(q[p][0]<=e[0])break;q[i]=q[p];i=p;}q[i]=e;},tira=()=>{const t=q[0],e=q.pop();if(q.length){let i=0;for(;;){let c=2*i+1;if(c>=q.length)break;if(c+1<q.length&&q[c+1][0]<q[c][0])c++;if(q[c][0]>=e[0])break;q[i]=q[c];i=c;}q[i]=e;}return t;};
    d[A]=0;poe([0,A]);while(q.length){const[f,k]=tira();if(k===B)break;const i=k%PX,j=k/PX|0;if(f>d[k]+hyp(i-bx,j-bz)*PG*.9+1e-3)continue;
      for(const[x,y]of VI){const u=i+x,v=j+y;if(u<0||v<0||u>=PX||v>=PZ)continue;const m=v*PX+u;if(cus[m]>1e5&&m!==B)continue;const l=hyp(x,y)*PG,g=Math.abs(alt[m]-alt[k])/l,e=d[k]+l*cus[m]*(1+2.5*g+34*g*g+(g>.22?160*(g-.22):0));if(e<d[m]){d[m]=e;pr[m]=k;poe([e+hyp(u-bx,v-bz)*PG*.9,m]);}}}
    if(pr[B]<0)return null;const o=[];for(let k=B;k>=0;k=pr[k])o.push([GX+(k%PX)*PG,GZ+(k/PX|0)*PG]);return o.reverse();};
  /* ponto da estrada velha mais perto de p, fora da cidade e longe da vila */
  const pega=(R,p)=>{let m=1e9,o=null;for(let i=0;i<R.N;i+=4){const a=[R.PX[i],R.PZ[i]];if(hyp(a[0],a[1])<2150||R.F&&hyp(a[0]-R.F.x,a[1]-R.F.z)<470)continue;const d=hyp(a[0]-p[0],a[1]-p[1]);if(d<m){m=d;o=a;}}return o;};
  const faz=(nome,larga,...V)=>{let r=[];for(let i=0;i<V.length-1;i++){const p=vai(V[i],V[i+1]);if(!p)return{nome,falhou:i};r=r.concat(i?p.slice(1):p);}
    r[0]=V[0];if(V.fim!==0)r[r.length-1]=cus[no(V[V.length-1])]<1e5||RO_.some(q=>q===V[V.length-1])?V[V.length-1]:r[r.length-1];
    /* tira a quina da grade: média corrida, depois curva a cada 14 m; na serra a volta fechada fica */
    let s=r;for(let v=0;v<(larga?3:1);v++)s=s.map((p,i)=>i&&i<s.length-1?[(s[i-1][0]+2*p[0]+s[i+1][0])/4,(s[i-1][1]+2*p[1]+s[i+1][1])/4]:p);
    const C=new T3.CatmullRomCurve3(s.filter((_,i)=>!larga||i%2===0||i===s.length-1).map(p=>new T3.Vector3(p[0],0,p[1])),false,'centripetal'),L=C.getLength(),n=Math.round(L/14);C.arcLengthDivisions=n*3;C.updateArcLengths();
    const p=[];for(let i=0;i<=n;i++){const a=C.getPointAt(i/n);p.push([a.x,a.z]);}
    const g=p.map(a=>groundH(a[0],a[1]));let h=g.map((_,i)=>{let s=0,c=0;for(let k=-3;k<=3;k++){const j=i+k;if(j<0||j>n)continue;s+=g[j];c++;}return s/c;});h[0]=V[0].h??g[0];h[n]=g[n];/* quem sai de outro caminho começa na altura dele */
    /* rampa: o leito não passa de R; corta o alto e enche o baixo por igual */
    const R=14*(larga?.17:.3);for(let v=0;v<4000;v++){let m=0;for(let i=0;i<n;i++){const d=h[i+1]-h[i],e=Math.abs(d)-R;if(e<=.01)continue;m=Math.max(m,e);const q=e*.5*Math.sign(d);if(i>0)h[i]+=q;if(i+1<n)h[i+1]-=q;}if(m<.02)break;}
    let co=0,at=0,rp=0;for(let i=0;i<=n;i++){co=Math.max(co,g[i]-h[i]);at=Math.max(at,h[i]-g[i]);if(i)rp=Math.max(rp,Math.abs(h[i]-h[i-1])/14);}
    return{nome,larga,km:+(L/1000).toFixed(2),corte:+co.toFixed(1),aterro:+at.toFixed(1),rampa:+rp.toFixed(2),p:p.map((a,i)=>[Math.round(a[0]*2)/2,Math.round(a[1]*2)/2,Math.round(h[i]*10)/10])};};
  const J={dF:pega(RO.der,[-3500,100]),fF:pega(RO.fer,[RO.fer.F.x,RO.fer.F.z]),dS:pega(RO.der,[-4300,300]),aU:pega(RO.aur,[3450,-1900]),uA:pega(RO.ukh,[3900,1300]),uF:pega(RO.ukh,[RO.ukh.F.x,RO.ukh.F.z]),aP:pega(RO.aur,[RO.aur.F.x,RO.aur.F.z])};
  /* Salmoura: do ponto da estrada do sul que fica a uns 2.150 m da vila */
  J.sO=[J.sO=0,0];{const R=RO.sal;let o=null;for(let i=0;i<R.N;i+=2){const a=[R.PX[i],R.PZ[i]];if(hyp(a[0],a[1])>2090){o=a;break;}}J.sO=o||[-300,2110];}
  const RO_=Object.values(J);
  const ramo=(o,p)=>{let m=1e9,r=null;for(const q of o.p||[]){const d=hyp(q[0]-p[0],q[1]-p[1]);if(d<m){m=d;r=[q[0],q[1]];r.h=q[2];}}RO_.push(r);return r;};
  const O=[];O.push(faz('Ferrugal a Derradeira',1,J.fF,J.dF));O.push(faz('Derradeira a Salmoura, pelo brejo',1,J.dS,[-2600,1900],J.sO));O.push(faz('Aurelia a Ukhumar',1,J.aU,[3500,-100],J.uA));O.push(faz('Salmoura a Ukhumar',1,J.sO,J.uF));
  O.push(faz('trilha do gelo',0,J.fF,[-4287,-3900],[-2400,-4750],[-300,-4850],[1700,-5000]));/* sai da estrada do brejo: dois caminhos lado a lado brigariam pelo mesmo chão */O.push(faz('trilha da baía de seixo',0,ramo(O[1],[-1650,2600]),[-1200,3520]));O.push(faz('trilha do farol',0,J.uF,[5246,2900],[6700,3350]));O.push(faz('estrada da ponte',1,J.aP,[4420,-900]));O.push(faz('subida da caldeira',0,[5120,-760],[5700,-700]));
  window.__TRI=O;window.__J=J;return O.map(o=>o.p?[o.nome,o.km,o.corte,o.aterro,o.rampa,o.p.length]:o);};
