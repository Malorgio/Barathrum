/* ---------- V8.89zzn — A ESPERA ENTRE UM USO E OUTRO (docs/STATUS-E-CINTO.md) ----------
   espera = base × (1 − ganho), com ganho = p × ef(principal) + s × ef(secundário), até 55%.
   ef() é o rendimento que o resto do jogo já usa: inteiro até 30, metade até 60, um quarto depois.
   A mão também aprende: colher, curar, costurar e consertar gastam até 40% menos tempo com Agilidade e Inteligência. */
espera:{
  const IT=V8.ITENS;if(!V8.prog||!IT||!V8.slotCinto){console.warn('espera sem base');break espera;}
  const ef=V8.prog.ef,TETO=.55,
  /* grupo: [segundos, principal, peso, secundário, peso, nome] */
  GR={curativo:[20,'int',.007,'agi',.004,'Curativo'],comida:[12,'agi',.007,'int',.002,'Comida'],bebida:[8,'agi',.007,'int',.002,'Bebida'],tonico:[45,'int',.007,'agi',.003,'Tônico e elixir'],antidoto:[30,'int',.007,'agi',.003,'Antídoto'],oleo:[60,'int',.005,'agi',.005,'Óleo']};
  const DE={'c:food':'comida','c:water':'bebida','c:bandage':'curativo','c:herb':'curativo','k:st_retalho':'curativo','k:prep_panoVerde':'curativo','k:con_opio':'tonico','k:prep_raizMoida':'tonico','k:prep_palida':'tonico','k:st_tonFrio':'tonico','k:st_elixir':'tonico','k:prep_veneno':'oleo','k:con_oleo':'oleo','k:con_oleoCar':'oleo','k:con_felNegro':'oleo','k:con_gordMae':'oleo','k:con_graxa':'oleo'};
  const grupo=k=>{if(!k)return null;if(DE[k])return DE[k];if(/antidoto|st_ant/.test(k))return'antidoto';if(/^k:prep_(cha|inf|caldo)/.test(k))return'tonico';const I=IT[k];if(!I)return null;if(I[2]==='cura')return'curativo';if(V8.EFEITO[k])return'comida';if(I[2]==='comida'){const u=V8.usoExtra&&V8.usoExtra(k);return u&&u[0]==='Comer'?'comida':u?'bebida':null;}return null;};
  const ganho=(g,a)=>{const q=GR[g];a=a||player.at;return Math.min(TETO,q[2]*ef(a[q[1]])+q[4]*ef(a[q[3]]));},tempo=(g,a)=>GR[g][0]*(1-ganho(g,a)),mao=a=>{a=a||player.at;return 1-Math.min(.40,.004*ef(a.agi)+.003*ef(a.int));};
  const F={};let pend=null;
  const falta=g=>F[g]?F[g].f:0;
  const pode=k=>{const g=grupo(k);if(!g)return true;const f=falta(g);if(f>.05){flashPrompt(GR[g][5]+': ainda não. Mais '+Math.ceil(f)+(Math.ceil(f)===1?' segundo.':' segundos.'));return false;}pend={k,g,n:V8.slotCinto(k).n(),t:14};return true;};
  const comeca=g=>{const s=tempo(g);F[g]={f:s,s};};
  /* só conta quando o item foi mesmo gasto: gesto interrompido não custa espera */
  {const o=V8.tickPoderes;V8.tickPoderes=function(dt){o(dt);for(const g in F)if((F[g].f-=dt)<=0)delete F[g];if(pend){if(V8.slotCinto(pend.k).n()<pend.n){comeca(pend.g);pend=null;}else if((pend.t-=dt)<0&&!(V8.fazendo&&V8.fazendo()))pend=null;}pinta();};}
  /* ---- a mão: um ponto só, por onde passa todo gesto com tempo ---- */
  const MAO=/colhend|cortando|minerando|esfolando|costurando|remendando|usando|bebendo|comendo|tomando|amolando|amarrando|enchendo|preparando|lavando|rasgando|reparando|passando|misturando|acendendo|trançando|batendo|colando|curando|consertando/;
  {const o=V8.faz;V8.faz=function(txt,dur,...r){return o.call(this,txt,MAO.test(txt)&&dur>.6?dur*mao():dur,...r);};}
  {const o=tryHeal,B=player.healDur;tryHeal=function(){player.healDur=B*mao();return o.apply(this,arguments);};}
  /* ---- no cinto e no losango da cura: o quadro escurece e volta a clarear de baixo para cima ---- */
  {const s=document.createElement('style');s.textContent='#hx .c4>div,#hx .sl.b{overflow:hidden}#hx .c4>div{overflow:visible}#hx .esp8{position:absolute;left:0;right:0;top:0;height:100%;background:rgba(6,5,4,.70);transform-origin:50% 0;pointer-events:none;z-index:2}#hx .c4 em,#hx .sl em{z-index:3}';document.head.appendChild(s);}
  const veu=(el,k)=>{if(!el)return;const g=grupo(k),q=g&&F[g];let v=el.querySelector('.esp8');if(!q){if(v)v.remove();return;}if(!v){v=document.createElement('i');v.className='esp8';el.appendChild(v);}v.style.transform='scaleY('+(q.f/q.s).toFixed(3)+')';};
  const pinta=()=>{const L=document.querySelectorAll('#hx .c4>div');for(let i=0;i<L.length;i++)veu(L[i],V8.cinto[i]&&V8.cinto[i].k);veu(document.querySelector('#hx .sl.b'),V8.maos4&&V8.maos4.cura().k);};
  /* ---- a tela de personagem ---- [nome, nota, agora, com os pontos postos, unidade] */
  const n1=v=>(Math.round(v*10)/10).toLocaleString('pt-BR'),pc=v=>Math.round(v*100);
  const ficha=(k,a,b)=>k==='vig'?[['Duração do tônico','a mais, em cada um',pc(V8.tonico.dura(a)-1),pc(V8.tonico.dura(b)-1),'%'],['Força do tônico','a mais, em cada um',n1((V8.tonico.forca(a)-1)*100),n1((V8.tonico.forca(b)-1)*100),'%']]:
    k==='int'?[['Espera do curativo','entre um e outro',n1(tempo('curativo',a)),n1(tempo('curativo',b)),' s'],['Espera do tônico','e do elixir',n1(tempo('tonico',a)),n1(tempo('tonico',b)),' s']]:
    [['Mãos ligeiras','tempo a menos ao colher e curar',n1((1-mao(a))*100),n1((1-mao(b))*100),'%'],['Espera da comida','entre uma e outra',n1(tempo('comida',a)),n1(tempo('comida',b)),' s']];
  V8.recarga={GR,grupo,ganho,tempo,mao,falta,pode,comeca,ficha,F,limpa:()=>{for(const g in F)delete F[g];pend=null;}};
  {const a=V8.applyExtra;V8.applyExtra=v=>{a(v);V8.recarga.limpa();};}
}
