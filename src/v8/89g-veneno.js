/* ---------- V8.35 — VENENO DE LÂMINA (botânica, fase 8) ----------
   Regra 7 da bíblia da flora: veneno em gente tem testemunha e reputação.
   O veneno de lâmina (salsa-do-afogado seca com gordura) se passa numa arma de corte.
   Rende três golpes. Cada golpe envenena: o corpo perde vida devagar por alguns segundos.
   Em chefe, o veneno pega pela metade. Em gente: se alguém vê a lâmina suja entrar,
   a vila fica sabendo; se a pessoa morrer do veneno, vale a regra de assassinato de sempre. */
veneno:{
  const E=V8.efeitos;if(!E||!V8.usoExtra){console.warn('veneno sem efeitos');break veneno;}
  const DOSES=3,DUR=6,DPS=2;
  const L=V8.lamina={arma:null,doses:0};
  const corte=()=>{const w=WEAPONS[player.weapon];return w&&w.type!=='ranged'&&!/tocha/i.test(player.weapon);};
  /* usar o pote: passar na arma que está na mão */
  const _uso=V8.usoExtra;V8.usoExtra=k=>{if(k!=='k:prep_veneno')return _uso(k);return['Passar na lâmina',()=>{if((player.kit.prep_veneno||0)<=0)return;
    if(!corte())return flashPrompt('Precisa de uma arma de corte na mão.');
    V8.faz('passando o veneno',2.4,()=>{if((player.kit.prep_veneno||0)<=0||!corte())return;player.kit.prep_veneno--;if(V8.acertaLevas)V8.acertaLevas();L.arma=player.weapon;L.doses=DOSES;if(V8.eq&&!V8.eq.maos&&V8.apuro)V8.apuro.pega(24,'O veneno entrou pela mão nua. Formiga até o cotovelo.');
      flashPrompt('A lâmina fica escura e cheira a lodo. Rende três golpes.');});}];};
  /* a ficha do pote diz o que faz e o cuidado */
  E.prep_veneno=['Passar na lâmina',2.4,0,()=>{},'Quem vê a lâmina suja entrar em gente, conta. Se a pessoa morrer, é assassinato.','Passado numa arma de corte, os três golpes seguintes envenenam.'];
  /* golpe com a lâmina suja */
  const vivos=new Set();V8.envenena=(e,t,dps)=>{if(!e||e.dead||e.hp===undefined)return false;e.veneno={t,dps:e.boss?dps/2:dps};vivos.add(e);return true;};
  const _de=damageEnemy;damageEnemy=function(e,d,k){const antes=!e.dead;_de(e,d,k);
    if(!antes||e.dead||L.doses<=0||L.arma!==player.weapon||!corte()||e.hp===undefined)return;
    L.doses--;if(L.doses===0){L.arma=null;flashPrompt('O veneno da lâmina acabou.');}
    e.veneno={t:DUR,dps:e.boss?DPS/2:DPS};vivos.add(e);
    if(e.isVillager){const visto=villagers.some(v=>!v.dead&&v!==e&&v.zone===player.zone&&v.pos.distanceTo(player.pos)<26);
      if(visto){player.trust=(player.trust||0)-1;flashPrompt('Alguém viu a lâmina suja.');V8.espalha&&V8.espalha('Viram o de fora com a lâmina suja de lodo.','O de fora anda envenenando a água. Dizem.');}
      if(e.p&&V8.lembra)V8.lembra(e.p,'me cortou com lâmina envenenada',-4);}};
  /* o veneno corre: vida baixa devagar; se zerar, a morte passa pelo caminho de sempre */
  const _us=updateSystems;updateSystems=function(dt){_us(dt);if(!vivos.size)return;
    for(const e of vivos){if(e.dead||!e.veneno){vivos.delete(e);continue;}const q=e.veneno;q.t-=dt;
      const p=Math.min(dt,Math.max(0,q.t+dt))*q.dps;e.hp-=p;if(e.hp<=0){e.hp=.5;delete e.veneno;vivos.delete(e);damageEnemy(e,1,0);continue;}
      if(q.t<=0){delete e.veneno;vivos.delete(e);}}};
  /* guardar a lâmina suja */
  const _se=V8.saveExtra;V8.saveExtra=()=>({...(_se?_se():{}),lamina:{arma:L.arma,doses:L.doses}});
  const _ax=V8.applyExtra;V8.applyExtra=v=>{if(_ax)_ax(v);const q=v&&v.lamina||{};const n=parseInt(q.doses);L.doses=Number.isFinite(n)?Math.max(0,Math.min(DOSES,n)):0;L.arma=L.doses&&typeof q.arma==='string'&&WEAPONS[q.arma]?q.arma:null;if(!L.arma)L.doses=0;vivos.clear();};
}
