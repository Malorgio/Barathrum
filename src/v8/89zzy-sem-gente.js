/* ---------- V8.89zzy — SEM MORADORES, POR ENQUANTO (docs/CONTINUAR.md) ----------
   Ordem de Felipe, 27/12/2026: tirar todos os NPCs do jogo; serão reconstruídos depois.
   Os arquivos de gente continuam montando elenco, casas, portas e lojas (outros arquivos leem isso); aqui, no fim,
   os corpos saem da cena e das listas que o jogo percorre a cada quadro. Para rever o elenco antigo: ?gente=1.
   Ficam: inimigos, bichos, chefes e encontros de luta. Cada loja vira uma caixa no posto do antigo dono. */
semGente:{
  if(/[?&]gente=1/.test(location.search))break semGente;
  const G=V8.GENTE,E=V8.corpoDe,LO=V8.LOJAS,hyp=Math.hypot,fora=V8.semGente={tirados:0,lojas:[]};
  const nomes=new Set(Object.values(G).map(p=>p.n).filter(Boolean)),ks=new Set();
  const some=v=>{if(!v||!v.g)return;if(v.name)nomes.add(v.name);if(v.k)ks.add(v.k);v.dentro=true;v.gelo=true;v.parado=true;v.rt=null;
    if(v.g.parent)v.g.parent.remove(v.g);Object.defineProperty(v.g,'visible',{get:()=>false,set(){},configurable:true});fora.tirados++;};
  /* o posto de trabalho do meio-dia, lido antes de esvaziar */
  const posto=id=>{const p=G[id],v=E[id];let s=null;for(const q of p.z||[])if(typeof q[1]==='number'&&typeof q[2]==='number'&&q[0]<=11)s=q;const q=s?[s[1],s[2],s[4]||0]:v&&v.home?[v.home.x,v.home.z,0]:null;if(q&&V8.muda)[q[0],q[1]]=V8.muda(q[0],q[1]);/* o elenco de Aldermere guarda o endereço da cidade antiga */return q;};
  /* posto que cai em cima de uma porta fechada: a caixa vai para outro canto da mesma varanda, e "Entrar" não cobre "Ver a banca" */
  const CANTO={leocadia:()=>{const q=((V8.salmoura||{}).casasDentro||[]).find(q=>q.s.id==='credora');return q&&[...q.mundo(1.5,4.3),q.s.ry];}};
  const L=[];for(const id in G){const s=G[id].s;if(typeof s==='string'&&s.startsWith('loja:')&&s!=='loja:nevoa'&&LO[s.slice(5)]&&E[id]&&(E[id].zone||'vila')==='vila'){const p=CANTO[id]&&CANTO[id]()||posto(id);if(p&&isFinite(p[0]+p[1]))L.push([s.slice(5),...p]);}}
  for(const v of villagers.splice(0))some(v);for(const v of residents.splice(0))some(v);for(const id in E)if(E[id].g.parent)some(E[id]);
  /* quem nascer depois (o comerciante da névoa) também não entra; os condenados da estrada são estátua, tiram o próprio corpo */
  villagers.push=function(...a){for(const v of a)if(v.name!=='Condenado')some(v);return 0;};
  if(V8.bodies)for(let i=V8.bodies.length;i--;)if(ks.has(V8.bodies[i]))V8.bodies.splice(i,1);
  /* conversa sem ninguém do outro lado não aparece na tecla E */
  const fixo=/^(Falar com o (coveiro|pescador|padre|taverneiro|guarda do port)|Benzedeira)|comerciante da n[ée]voa/i;let visto=0;
  const cala=()=>{for(;visto<interactables.length;visto++){const i=interactables[visto],l=String(i.label||''),m=/^(?:Falar com|Ouvir) (.+)$/.exec(l);if(fixo.test(l)||m&&nomes.has(m[1]))i.cond=()=>false;}};cala();
  /* a caixa: arca baixa de tábua com cinta de ferro; o Lume cai pela fenda */
  const tab=[],fer=[],cx=(l,w,h,d,x,y,z)=>{const g=new THREE.BoxGeometry(w,h,d);g.translate(x,y,z);l.push(g);};
  cx(tab,.74,.34,.44,0,.20,0);cx(tab,.80,.07,.50,0,.41,0);cx(tab,.10,.06,.40,-.27,.03,0);cx(tab,.10,.06,.40,.27,.03,0);cx(fer,.05,.42,.52,-.24,.235,0);cx(fer,.05,.42,.52,.24,.235,0);cx(fer,.16,.012,.05,0,.45,0);cx(fer,.11,.13,.02,0,.27,.23);
  const FER=new THREE.MeshStandardMaterial({color:0x3a3733,roughness:.72,metalness:.55});
  for(const[id,x0,z0,ry]of L){let x=x0,z=z0;/* se o posto cai dentro de parede, a colisão empurra a caixa para fora */
    const c={x,y:groundH(x,z),z};collide(c,.5,'vila');if(hyp(c.x-x,c.z-z)<4){x=c.x;z=c.z;}
    const g=new THREE.Group();for(const[l,m]of[[tab,woodD],[fer,FER]])for(const q of l){const k=new THREE.Mesh(q,m);k.castShadow=k.receiveShadow=true;g.add(k);}
    g.position.set(x,floorYAt('vila',x,z),z);g.rotation.y=ry;scene.add(g);
    const D=LO[id],n=String(D[0]).replace(/^(O|A) /,(m,a)=>a.toLowerCase()+' ');LO[id]=[D[0],'Não há ninguém. Os preços estão a giz na tampa, e o Lume cai pela fenda.',...D.slice(2)];
    addInteract('vila',x,z,2.4,'Ver a banca: '+n,()=>V8.abreLoja(id));fora.lojas.push([id,x,z,g]);}
  let T=0;const _t=V8.tickPoderes;V8.tickPoderes=function(dt){_t(dt);if((T-=dt)>0)return;T=.7;if(visto<interactables.length)cala();
    for(const q of fora.lojas){const perto=player.zone==='vila'&&hyp(q[1]-player.pos.x,q[2]-player.pos.z)<70;q[3].visible=perto;if(perto)q[3].position.y=floorYAt('vila',q[1],q[2]);/* o piso da cidade só existe depois que ela monta */}};
}
