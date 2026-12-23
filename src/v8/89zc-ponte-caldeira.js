/* ---------- V8.89zc — A PONTE DA CALDEIRA ----------
   714 m de alvenaria sobre o estreito, da ponta da estrada da ponte ao pé da caldeira: dezoito arcos, talha-mares e
   uma casa de porta em ruína no pilar do meio. A mesma alvenaria fotografada das ruínas (Poly Haven, CC0).
   O corpo é malha lisa em trechos; aduela, cimalha e capa do parapeito são cantaria solta, só de perto.
   O mundo só conhece x e z: quem entra pelas cabeceiras anda em cima, quem vem do mar passa por baixo (baixo). */
{
  const {mix,ss,clamp,noise}=V8,I=V8.ilha,A=V8.ambiente,hyp=Math.hypot,MAR=I.MAR;
  const ax=4420,az=-900,bx=5120,bz=-760,L=hyp(bx-ax,bz-az),tx=(bx-ax)/L,tz=(bz-az)/L,ry=Math.atan2(-tz,tx);
  const yA=groundH(ax,az)+.06,yB=groundH(bx,bz)+.06,deck=s=>{const u=clamp(s/L,0,1);return mix(yA,yB,u)+3.4*Math.sin(Math.PI*u);};
  const W=6.6,H=W/2,S0=74,P=34,N=18,PI=3,R=P/2-PI,YS=MAR+1.1,SG=S0+9*P,sw=(x,z)=>{const a=x-ax,b=z-az;return[a*tx+b*tz,a*-tz+b*tx];};
  /* ---- em cima ou embaixo ---- */
  let baixo=false,ux=1e9,uz=1e9;
  const dentro=(x,z,m=0)=>{const q=sw(x,z);return q[0]>=0&&q[0]<=L&&Math.abs(q[1])<H+m?q:null;};
  const olha=()=>{const p=player.pos,q=sw(p.x,p.z),salto=hyp(p.x-ux,p.z-uz)>9;ux=p.x;uz=p.z;
    if(salto){baixo=false;if(q[0]>=0&&q[0]<=L&&Math.abs(q[1])<H)return;}
    if(q[0]<-30||q[0]>L+30||Math.abs(q[1])>60){baixo=false;return;}
    if(Math.abs(q[1])>=H-.35||q[0]<0||q[0]>L)baixo=deck(q[0])-groundH(p.x,p.z)>1.3&&Math.abs(q[1])>=H-.35;};
  const _ph=pisoH;pisoH=function(x,z){const h=_ph(x,z);if(baixo)return h;const q=dentro(x,z);return q?Math.max(h,deck(q[0])+.02):h;};
  const _ta=terrainAt;terrainAt=function(zn,x,z){if(zn==='vila'&&!baixo&&x>ax-9&&x<bx+9&&dentro(x,z))return{name:'ponte da Caldeira',speed:1,stam:1,noise:1.3};return _ta(zn,x,z);};
  const _ny=V8.nadoY;if(_ny)V8.nadoY=(x,z,nv)=>!baixo&&x>ax-9&&x<bx+9&&dentro(x,z)?null:_ny(x,z,nv);
  const fora=(q,s0,s1,w0,w1,r)=>{const a=q[0]-(s0-r),b=s1+r-q[0],c=q[1]-(w0-r),d=w1+r-q[1];if(a<=0||b<=0||c<=0||d<=0)return;const m=Math.min(a,b,c,d);if(m===a)q[0]=s0-r;else if(m===b)q[0]=s1+r;else if(m===c)q[1]=w0-r;else q[1]=w1+r;};
  const _co=collide;collide=function(pos,r,zone='vila'){
    if(zone==='vila'&&pos.x>ax-40&&pos.x<bx+40&&pos.z>az-60&&pos.z<bz+60){const q=sw(pos.x,pos.z);
      if(q[0]>-4&&q[0]<L+4&&Math.abs(q[1])<H+6){
        if(!baixo&&q[0]>=0&&q[0]<=L&&Math.abs(q[1])<H){const k=H-.55-r;q[1]=clamp(q[1],-k,k);for(const e of[-4,4])for(const s of[-1,1])fora(q,SG+e-.55,SG+e+.55,s>0?1.5:-H,s>0?H:-1.5,r);
          pos.x=ax+q[0]*tx-q[1]*tz;pos.z=az+q[0]*tz+q[1]*tx;return;}
        _co(pos,r,zone);const v=sw(pos.x,pos.z),a=v[0],b=v[1];
        if(v[0]<S0+PI)fora(v,0,S0+PI,-H,H,deck(v[0])-groundH(pos.x,pos.z)>.9?r:-9);else{const i=clamp(Math.round((v[0]-S0)/P),0,N);if(groundH(pos.x,pos.z)<deck(v[0])-.9)fora(v,S0+i*P-PI,S0+i*P+PI,-H-2,H+2,r);if(v[0]>S0+N*P)fora(v,S0+N*P,L-2,-H,H,deck(v[0])-groundH(pos.x,pos.z)>.9?r:-9);}
        if(a!==v[0]||b!==v[1]){pos.x=ax+v[0]*tx-v[1]*tz;pos.z=az+v[0]*tz+v[1]*tx;}return;}}
    return _co(pos,r,zone);};
  /* ---- a pedra ---- */
  /* altura do parapeito: inteiro, roído ou quase no chão, nunca zero */
  const par=(s,l)=>{const n=noise(s*.045+l*31,l*7+2),f=ss(.36,.46,n);return mix(.30+.22*noise(s*.9,l+4),1.02,f)+(noise(s*1.7,l*3)-.5)*.10*f;};
  const arcoY=(s,i)=>{const m=S0+(i+.5)*P,d=clamp(Math.abs(s-m)/R,0,1),f=Math.min(R,deck(m)-1.35-YS);return YS+f*Math.sqrt(1-d*d);};
  const cor=(s,y,w)=>{const a=.70+.42*noise(s*.13+w,y*.16+3)+.12*(noise(s*.9,y*.9)-.5),um=ss(MAR+2.1,MAR+.3,y+(noise(s*.35,w)-.5)*1.2),li=ss(MAR+4.6,MAR+1.4,y+(noise(s*.5,w+9)-.5)*2.4),es=.55*ss(.56,.78,noise(s*.55,w*3+1))*ss(-7,-.4,y-deck(s)),k=a*mix(1,.42,um)*(1-.45*es);return[k*mix(1,.72,li),k*mix(1,.92,li),k*mix(1,.62,li)];};
  const malha=(o,B,nu,nv,f,vira)=>{const b=B.p.length/3;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const e=f(i/nu,j/nv),q=o.m(e[0],e[2]);B.p.push(q[0],e[1],q[1]);B.u.push(e[3],e[4]);const c=cor(e[0],e[1],e[2]),t=e[5]??1;B.c.push(c[0]*t,c[1]*t,c[2]*t);}
    for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const p=b+j*(nu+1)+i,q=p+nu+1;vira?B.i.push(p,q+1,p+1,p,q,q+1):B.i.push(p,p+1,q+1,p,q+1,q);}};
  /* nas emendas a face é lisa: as malhas vizinhas têm fiadas diferentes e abririam fresta */
  const em=s=>{const a=(s-S0)/P,d=Math.abs(a-Math.round(a))*P;return Math.min(d,Math.abs(d-PI),s,L-s);};
  const jt=(s,y,w)=>(noise(s*.7+w*5,y*.7+11)-.5)*.16*ss(0,.7,em(s)),K=2.6;
  const fundoY=s=>{let g=1e9;for(const w of[-H-2,0,H+2]){const q=[ax+s*tx-w*tz,az+s*tz+w*tx];g=Math.min(g,groundH(q[0],q[1]));}return Math.max(g-1.6,MAR-9);};
  /* trechos: a cabeceira cheia de cada lado e os vãos três a três */
  const TR=[{a:0,b:S0,cheio:1}];for(let i=0;i<N;i+=3)TR.push({a:S0+i*P,b:S0+(i+3)*P,i,n:3});TR.push({a:S0+N*P,b:L,cheio:1});TR.forEach(t=>{const m=(t.a+t.b)/2;t.x=ax+m*tx;t.z=az+m*tz;});
  const paredao=(o,a,b)=>{const B=o.B[0],n=Math.max(2,Math.ceil((b-a)/2)),y0=Math.min(fundoY(a),fundoY((a+b)/2),fundoY(b));for(const l of[-1,1])malha(o,B,n,7,(u,v)=>{const s=mix(a,b,u),y=mix(y0,deck(s),v);return[s,y,l*(H+jt(s,y,l)),s/K,y/K];},l<0);};
  function* corpo(t){const o=new A.Obra(ax,az,ry,71+t.a),B=o.B[0];
    if(t.cheio)paredao(o,t.a,t.b);else for(let i=t.i;i<t.i+t.n;i++){yield;const c0=S0+i*P,m=c0+P/2;
      paredao(o,c0,c0+PI);paredao(o,c0+P-PI,c0+P);
      /* as colunas juntam nas nascenças, onde a curva é a pino */
      const sx=u=>m-R*Math.cos(Math.PI*u);
      for(const l of[-1,1])malha(o,B,26,5,(u,v)=>{const s=sx(u),y=mix(arcoY(s,i),deck(s),v);return[s,y,l*(H+jt(s,y,l)),s/K,y/K];},l<0);
      malha(o,B,26,3,(u,v)=>{const s=sx(u),w=mix(-H,H,v);return[s,arcoY(s,i),w,u*R*Math.PI/K,w/K,.62];},false);
      for(const[c,d]of[[c0+PI,1],[c0+P-PI,-1]]){const y0=fundoY(c);malha(o,B,3,5,(u,v)=>{const w=mix(-H,H,u),y=mix(y0,YS,v);return[c,y,w,w/K,y/K,.8];},d>0);}}
    /* talha-mar: proa de cada lado do pilar, com chapéu de pedra */
    const pil=t.cheio?(t.a?[S0+N*P]:[]):[0,1,2].map(k=>S0+(t.i+k)*P);
    for(const c of pil){const y0=fundoY(c),yt=Math.min(YS+3.2,deck(c)-2);for(const l of[-1,1]){const pr=H+2.6;for(const d of[-1,1])malha(o,B,3,8,(u,v)=>{const y=mix(y0,yt,v),k=u;return[c+d*PI*.98*(1-k),y,l*(mix(H-.1,pr,k)+jt(c+k,y,l*d)*.6),(k*3.6)/K,y/K,d>0?.94:.84];},l*d>0);
        for(const d of[-1,1])malha(o,B,3,2,(u,v)=>[c+d*PI*.98*(1-u)*(1-v),yt+1.7*v,l*mix(mix(H-.1,pr,u),H-.05,v),u*3.6/K,v*2.4/K,1.12],l*d>0);}}
    yield;/* tabuleiro, com o sulco das rodas no meio de cada lado */
    const n=Math.ceil((t.b-t.a)/1.1),D=o.B[2];malha(o,D,n,10,(u,v)=>{const s=mix(t.a,t.b,u),w=mix(-H+.3,H-.3,v),r=ss(.55,.1,Math.abs(Math.abs(w)-.95))*.045;return[s,deck(s)+(noise(s*.8,w*.8)-.5)*.05-r,w,s*.42,w*.42,.86-r*3.2+.2*(noise(s*.35,w*.5)-.5)];},true);
    yield;/* parapeito: fora, dentro e topo */
    const np=Math.ceil((t.b-t.a)/.85);for(const l of[-1,1]){const y=(s,v)=>deck(s)-.06+(par(s,l)+.06)*v;
      malha(o,B,np,2,(u,v)=>{const s=mix(t.a,t.b,u);return[s,y(s,v),l*(H+.02),s/K,y(s,v)/K];},l<0);malha(o,B,np,2,(u,v)=>{const s=mix(t.a,t.b,u);return[s,y(s,v),l*(H-.5),s/K+.4,y(s,v)/K];},l>0);
      malha(o,B,np,1,(u,v)=>{const s=mix(t.a,t.b,u);return[s,y(s,1),l*mix(H-.5,H+.02,v),s/K,v*.2,1.12];},l>0);}
    return o.fim();}
  function* perto(t){const o=new A.Obra(ax,az,ry,171+t.a),r=o.r;
    if(!t.cheio)for(let i=t.i;i<t.i+t.n;i++){const m=S0+(i+.5)*P,f=arcoY(m,i)-YS,nv=39;for(let k=0;k<nv;k++){const q=Math.PI*(k+.5)/nv,x=-Math.cos(q),y=Math.sin(q),nx=x/R,ny=y/f,nl=hyp(nx,ny),gx=nx/nl,gy=ny/nl,al=k===nv>>1?1.25:1.0,le=hyp(R*y,f*x)*Math.PI/nv*1.03;
        if(k%6===0)yield;for(const l of[-1,1])o.bloco(m+R*x+gx*al*.42,YS+f*y+gy*al*.42,l*(H-.16),le,al,.62,0,0,Math.atan2(gy,gx)-Math.PI/2,.92+.1*r(),.05);}}
    let nq=0;for(let s=t.a+.6;s<t.b;s+=1.24)for(const l of[-1,1]){if(nq++%8===0)yield;o.bloco(s,deck(s)-.30,l*(H+.12),1.22,.32,.62,0,0,0,.95,.05);const h=par(s,l);if(h>.86&&par(s+.6,l)>.8&&par(s-.6,l)>.8)o.bloco(s,deck(s)+h+.07,l*(H-.24),1.2,.2,.72,0,0,(deck(s+1)-deck(s)),1.04,.07);else if(r()<.34)o.bloco(s,deck(s)+.12,l*(H-.95-r()*.5),.4+r()*.5,.3,.34+r()*.2,r()*6,(r()-.5)*.5,(r()-.5)*.5,.95,.14);}
    if(t.a<=SG&&t.b>SG){/* a casa da porta */const g=new A.Obra(ax,az,ry,903);g.g=(u)=>deck(u)-.1;g.B=o.B;const y0=deck(SG),og=(d,y)=>Math.abs(d)<1.5&&y<2.7+1.5*1.75*Math.pow(1-Math.abs(d)/1.5,.62);
      for(const e of[-4,4]){const q=[SG+e,-H],p=[SG+e,H];g.reta(q,p,{esp:1.1,y0,mat:1,fundo:.6,colide:false,alt:u=>(e<0?8.6-2.6*ss(3.6,6,u):6.7)+(noise(u*.9,e)-.5)*1.2,vao:(u,y)=>og(u-H,y)});g.arco(q,p,H,1.5,y0+2.7,1.1,.42,.55);}
      for(const l of[-1,1])g.reta([SG-4,l*(H-.28)],[SG+4,l*(H-.28)],{esp:.85,y0,mat:1,fundo:.6,colide:false,alt:u=>(l<0?7.4-1.1*ss(3,6,u):4.4+2.6*ss(3.4,.6,u))+(noise(u*.9,l+5)-.5)*1.1,vao:(u,y)=>Math.abs(u-4)<.38&&y>1.5&&y<3.2});}
    if(t.cheio){const s=t.a?L-3:3;for(const l of[-1,1]){const y=deck(s);o.bloco(s,y+.5,l*(H-.1),1.7,1.4,1.7,0,0,0,.95,.05);for(let k=0;k<(l>0?5:3);k++)o.bloco(s,y+1.5+k*.72,l*(H-.1),1.25-k*.05,.74,1.25-k*.05,(r()-.5)*.05,0,0,1,.06);if(l>0)o.bloco(s,y+5.05,l*(H-.1),1.5,.4,1.5,0,0,0,1.05,.06);}}
    return o.fim();}
  const tira=(t,k)=>{A.raiz.remove(t[k]);t[k].children.forEach(m=>m.geometry.dispose());t[k]=null;};
  const PC=V8.ponteCaldeira={L,deck,TR,sw,ponto:(s,w=0)=>[ax+s*tx-w*tz,az+s*tz+w*tx],get baixo(){return baixo;},ms:[]};
  /* um trecho por vez, em fatias de 2,5 ms */
  let ger=null;
  const _ru=A.ruinas;A.ruinas=(x,z)=>{_ru&&_ru(x,z);olha();
    for(const t of TR){const d=hyp(t.x-x,t.z-z);if(t.g&&d>1650)tira(t,'g');if(t.p&&d>330)tira(t,'p');if(!ger&&!t.g&&d<1300)ger={t,k:'g',f:corpo(t)};}
    if(!ger)for(const t of TR)if(t.g&&!t.p&&hyp(t.x-x,t.z-z)<240){ger={t,k:'p',f:perto(t)};break;}
    if(ger){const a=performance.now();let r;do r=ger.f.next();while(!r.done&&performance.now()-a<2.5);if(r.done){ger.t[ger.k]=r.value;A.raiz.add(r.value);ger=null;}PC.ms.push(performance.now()-a);if(PC.ms.length>400)PC.ms.shift();}};
}
