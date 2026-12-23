/* ---------- V8.13 — ROUPA DE PANO ----------
   Peças modeladas (MakeHuman Community, CC0 e CC BY; ver docs/CREDITOS.md), preparadas por
   ferramentas/roupa_jogo.py nas mesmas formas do corpo. Aqui elas somam as formas da pessoa
   (idade, peso, força) e entram na malha dela, presas aos mesmos ossos: nada a mais para desenhar. */
{
  const bin=Uint8Array.from(atob(V8_ROUPA),c=>c.charCodeAt(0)).buffer,n0=new DataView(bin).getUint32(0,true),BL={};
  for(const b of JSON.parse(new TextDecoder().decode(new Uint8Array(bin,4,n0))))BL[b.n]=b;
  const AR={h:Int16Array,H:Uint16Array,B:Uint8Array,b:Int8Array},cr=n=>{const b=BL[n];return b&&new AR[b.f](bin,4+n0+b.o,b.c);},fx={};
  const peca=n=>fx[n]||(fx[n]={t:[0,1,2].map(i=>cr(n+':t'+i)),n:cr(n+':n'),uv:cr(n+":uv"),uk:BL[n+":uv"].k/32767*1.7,a:cr(n+':a'),c:cr(n+':c'),z:cr(n+':z')});
  /* a forma que a peça não tem cai na mais próxima do mesmo corpo */
  const forma=(n,k)=>cr(n+':'+k)?k:[k[0]==='C'?'CM':k[0]+'J','HJ','MJ'].find(q=>BL[n+':'+q]);
  V8.roupa={tem:n=>!!BL[n+':n'],peca,pos(n,W){let o=null;for(const k in W){if(!W[k])continue;const f=forma(n,k),a=cr(n+':'+f),q=BL[n+':'+f].k/32767*W[k];o=o||new Float32Array(a.length);for(let i=0;i<a.length;i++)o[i]+=a[i]*q;}return o;}};

  /* ---- Alder: lã, linho e cânhamo ---- */
  const LA={parda:[.092,.062,.040],cinza:[.105,.098,.086],musgo:[.050,.054,.032],ruiva:[.115,.040,.024],azul:[.034,.046,.062],linho:[.44,.40,.31],crua:[.36,.315,.235],preta:[.016,.015,.016],fumo:[.034,.031,.031]};
  const mix3=(a,b,k)=>a.map((x,i)=>x+(b[i]-x)*k);
  V8.trajeAlder=function(sp,v){const n=v.name||'',r=V8.rnd(Math.floor((sp.seed||.5)*7e5)+5),tom=['parda','cinza','musgo','ruiva','azul'],pega=()=>tom[Math.floor(r()*5)],luto=/Viúva|Padre/.test(n),fem=!!sp.fem;
    const c=luto?LA.preta:mix3(sp.c1,LA[pega()],.6),T={cor:c,corpo:/Padre/.test(n)?'habito':fem?'vestido':'tunica',manga:mix3(LA.crua,LA.cinza,r()*.6),calca:mix3(LA.cinza,LA.fumo,r()),lama:.12+r()*.18};
    if(sp.apron&&!sp.kid&&T.corpo!=='habito')T.avental=/Ferreiro|Forj/.test(n)?'couro':'canhamo';
    if(sp.hood)T.cabeca='capuz',T.cabC=mix3(c,LA.fumo,.35);else if(fem&&sp.scarf)T.cabeca='capuz',T.cabC=luto?LA.fumo:mix3(LA.linho,LA.crua,r());else if(!fem&&sp.cap)T.cabeca='gorro',T.cabC=LA[pega()];else if(T.corpo==='habito')T.cabeca='capuzBaixo',T.cabC=c;
    if(!luto&&!T.avental&&r()<.3)T.fita=[.24,.18,.09];sp.rolled=0;sp.vest=0;sp.shawl=0;return T;};
}
