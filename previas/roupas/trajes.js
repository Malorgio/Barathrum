/* ---- cores e peças comuns ---- */
const LA={parda:[.092,.062,.040],cinza:[.105,.098,.086],musgo:[.050,.054,.032],ruiva:[.115,.040,.024],azul:[.034,.046,.062],crua:[.36,.315,.235],linho:[.44,.40,.31],preta:[.016,.015,.016],fumo:[.034,.031,.031],couro:[.070,.040,.022],vinho:[.090,.018,.024],oliva:[.066,.064,.034],pedra:[.40,.365,.30],ferro:[.060,.056,.054],ocre:[.170,.100,.045],anil:[.030,.044,.080],mar:[.070,.088,.092],nevoa:[.155,.165,.165],carvao:[.022,.021,.022],oleada:[.075,.058,.036],pelo:[.150,.115,.080]};
const T=(t,cor,m={})=>({t,cor:LA[cor],...m}),BOTA=l=>({n:'bota',pano:T('couro','couro',{lama:l??.20,e:2.2,ro:.62,det:.12,risco:'bota-c'})});
const MANGA=c=>({r:[0,.545,0,.28],cor:LA[c]});
const CALCA=(cor,m)=>({n:'calcaLa',fora:.002,corta:(x,y)=>y>.80,pano:T('feltro',cor,m)});
/* avental: sai o babado de copeira, e o pano desce até o joelho */
const AVENTAL={n:"avental",fora:.006,sobre:.006,so:(x,y)=>y<1.30,corta:(x,y,z)=>y<.775,mexe:(x,y,z)=>y<1.0?[x*(1+(1-y)*.5),Math.max(.545,1-(1-y)*2.3),z+(z>0?(1-y)*.22:0)]:[x,y,z],pano:T('canhamo','crua',{lama:.60,fim:.535})};
const sob=y=>(x,h)=>h>y;
const TUN=(t,cor,m={})=>({n:'tunica',fora:.004,sobre:.007,so:(x,y)=>y<1.02,corta:m.curta?(x,y)=>Math.abs(x)>.235&&y<1.215:null,mexe:m.longa?(x,y,z)=>y<.95?[x*(1+(.95-y)*.35),.95-(.95-y)*m.longa,z*(1+(.95-y)*.35)]:[x,y,z]:null,pano:T(t,cor,{cinto:[.948,1.0],zonas:[MANGA(m.manga||'linho')],...m})});
const SAIA=(cor,m)=>({n:'saia',corta:(x,y)=>y>.985,fora:.001,pano:T('feltro',cor,m)}),VEST=(t,cor,m)=>({n:'vestido',fora:.003,pano:T(t,cor,m)}),HAB=(t,cor,m)=>({n:'habito',pano:T(t,cor,m)}),CAPUZ=(t,cor,m)=>({n:'capuz',pano:T(t,cor,m)}),CAPUZB=(t,cor)=>({n:'capuzBaixo',pano:T(t,cor)}),GORRO=(cor,t='feltro')=>({n:'gorro',fora:.006,pano:T(t,cor)});
const LUVA={n:'luva',fora:.006,corta:(x,y)=>y>1.0,pano:T('couro','couro',{e:2.4,ro:.7})},SAND={n:'corpo',fora:.0035,corta:(x,y)=>y>.17,pano:T('couro','couro',{e:2.4,ro:.6,tiras:1})},BPELE=l=>({n:'botaPele',fora:.015,pano:T('couro','couro',{e:2.2,ro:.7,lama:l??.15,det:.2,risco:'botaPele-c'})});
const AVCOURO={...AVENTAL,sobre:.009,so:(x,y)=>y<1.35,pano:T('couro','oleada',{e:1.6,ro:.6})};const SUJO={...AVENTAL,sobre:.007,so:(x,y)=>y<1.30,pano:T('canhamo','crua',{lama:.60,remendo:.4})};
const OURO=[.42,.35,.24],BORDA={risco:'vestido-c',barra:{v:.95,cor:OURO}},CB={cab:'short02'},CF={cab:'ponytail01',camisa:1.2,semGola:1},CG={cab:'short02',cortaCab:sob(1.645)},SC={cab:null,camisa:1.2};
const P={};
P.alder={
 trabalhoH:['h',{cab:'short02',cortaCab:sob(1.645),pecas:[CALCA('cinza',{lama:.36}),{n:'tunica',fora:.004,pano:T('espinha','parda',{e:2.4,cinto:[.948,1.0],zonas:[MANGA('crua')]})},BOTA(.24),{n:'gorro',fora:.006,pano:T('feltro','musgo')}]}],
 trabalhoM:['m',{cab:null,camisa:1.2,pecas:[{n:'vestido',fora:.003,pano:T('feltro','musgo',{lama:.24})},AVENTAL,BOTA(.24),{n:'capuz',pano:T('linho','linho')}]}],
 festaH:['h',{cab:'short02',pecas:[CALCA('fumo'),{n:'tunica',fora:.004,pano:T('feltro','ruiva',{risco:'vestido-c',fita:[.745,.035],cinto:[.948,1.0],zonas:[MANGA('linho')]})},BOTA(0)]}],
 festaM:['m',{cab:null,camisa:1.2,pecas:[{n:'capuz',pano:T('linho','linho')},{n:'vestido',fora:.003,pano:T('feltro','azul',{risco:'vestido-c',barra:{v:.95,cor:[.42,.35,.24]}})},BOTA(0)]}],
 lutoH:['h',{cab:null,braco:-.005,pecas:[{n:'habito',pano:T('feltro','preta',{lama:.12})},{n:'capuzBaixo',pano:T('feltro','preta')},BOTA(.1)]}],
 lutoM:['m',{cab:null,camisa:1.2,pecas:[{n:'vestido',fora:.003,pano:T('feltro','preta',{lama:.12})},{n:'capuz',pano:T('feltro','fumo')},BOTA(.1)]}]};
P.aure={
 trabalhoH:['h',{...CB,pecas:[CALCA('pedra'),TUN('linho','pedra',{longa:1.45,manga:'pedra',risco:'vestido-c'}),BOTA(.18)]}],
 trabalhoM:['m',{...CF,pecas:[HAB('linho','oliva',{lama:.1}),SAND]}],
 festaH:['h',{...CB,semGola:1,pecas:[HAB('linho','pedra'),SAND],mais:[faixa(T('feltro','vinho',{e:2.6}))]}],
 festaM:['m',{...CF,pecas:[VEST('linho','vinho',BORDA),SAND],mais:[faixa(T('linho','pedra'),{larg:.15})]}],
 lutoH:['h',{...CB,semGola:1,pecas:[HAB('feltro','carvao'),SAND],mais:[faixa(T('feltro','fumo'))]}],
 lutoM:['m',{...SC,pecas:[HAB('feltro','carvao'),CAPUZ('linho','vinho'),SAND]}]};
P.rugl={
 trabalhoH:['h',{...CG,pecas:[CALCA('ferro',{lama:.3}),TUN('feltro','ferro',{manga:'ferro'}),AVCOURO,LUVA,BPELE(.3),GORRO('parda')],linho:LA.cinza}],
 trabalhoM:['m',{...CG,cab:null,camisa:1.0,pecas:[SAIA('ferro',{lama:.25}),TUN('espinha','cinza',{manga:'cinza'}),AVCOURO,BPELE(.25),CAPUZ('feltro','parda')],linho:LA.cinza}],
 festaH:['h',{...CB,pecas:[CALCA('fumo'),TUN('feltro','ocre',{risco:'vestido-c',fita:[.745,.035]}),BPELE(0)]}],
 festaM:['m',{...CF,camisa:1.0,pecas:[SAIA('parda'),TUN('feltro','ruiva',{risco:'vestido-c',fita:[.745,.035]}),BPELE(0)]}],
 lutoH:['h',{...SC,braco:-.005,pecas:[HAB('feltro','ferro',{lama:.1}),CAPUZB('feltro','carvao'),BOTA(.1)]}],
 lutoM:['m',{...SC,camisa:1.0,linho:LA.ferro,pecas:[SAIA('carvao',{lama:.1}),TUN('feltro','carvao',{manga:'fumo'}),CAPUZ('feltro','carvao'),BPELE(.1)]}]};
P.ukhur={
 trabalhoH:['h',{...SC,pecas:[{n:'bufante',fora:.002,pano:T('linho','crua')},TUN('linho','ocre',{longa:1.35,manga:'ocre'}),CAPUZ('linho','linho'),SAND]}],
 trabalhoM:['m',{...SC,pecas:[VEST('linho','anil'),CAPUZ('linho','ocre'),SAND]}],
 festaH:['h',{...SC,pecas:[HAB('linho','anil'),CAPUZ('linho','ocre'),SAND],mais:[faixa(T('linho','ocre',{e:2.4}),{larg:.13}),broche([.30,.24,.15],.075,1.33,.168,.017,1)]}],
 festaM:['m',{...CF,pecas:[VEST('linho','ocre',BORDA),SAND],mais:[capa(T('linho','anil'),{ab:[1.0,1.45],fim:.12,folga:.012}),broche([.30,.24,.15],0,1.33,.152,.017,1)]}],
 lutoH:['h',{...SC,pecas:[HAB('linho','linho'),CAPUZB('linho','linho'),SAND]}],
 lutoM:['m',{...SC,pecas:[VEST('linho','linho'),CAPUZ('linho','linho'),SAND],mais:[capa(T('linho','crua'),{ab:[1.0,1.4],fim:.12,folga:.012})]}]};
P.hrafir={
 trabalhoH:['h',{cab:null,pecas:[CALCA('fumo',{lama:.3}),TUN('feltro','mar',{manga:'cinza'}),LUVA,BPELE(.3),{n:'gorroPele',fora:.004,corta:(x,y)=>y<1.545,pano:T('pele','pelo',{e:4.2,rel:1.2})}],mais:[capa(T('couro','oleada',{e:1.3,ro:.45}),{ab:[.55,1.25],fim:.62})]}],
 trabalhoM:['m',{...SC,pecas:[VEST('feltro','mar',{lama:.2}),AVENTAL,BPELE(.2),CAPUZ('feltro','cinza')]}],
 festaH:['h',{...CB,pecas:[CALCA('fumo'),TUN('feltro','azul',{risco:'vestido-c',fita:[.745,.035]}),BPELE(0)],mais:[capa(T('feltro','ruiva'),{ab:[.6,1.3],fim:.45}),golaPele({cor:LA.pelo}),broche([.46,.40,.29],0,1.405,.150,.024)]}],
 festaM:['m',{...CF,pecas:[VEST('feltro','ruiva',BORDA),BPELE(0)],mais:[capa(T('feltro','mar'),{ab:[.8,1.35],fim:.25}),golaPele({cor:LA.pelo}),broche([.30,.17,.07],0,1.405,.150,.022)]}],
 lutoH:['h',{...SC,pecas:[HAB('feltro','carvao',{lama:.1}),BOTA(.1),CAPUZ('feltro','carvao')],mais:[capa(T('feltro','fumo'),{ab:[.5,1.1],fim:.3}),golaPele({cor:[.05,.045,.042]})]}],
 lutoM:['m',{...SC,pecas:[VEST('feltro','carvao',{lama:.1}),BPELE(.1),CAPUZ('feltro','carvao')],mais:[capa(T('feltro','fumo'),{ab:[.7,1.2],fim:.25}),golaPele({cor:[.05,.045,.042]})]}]};
P.salmoura={
 trabalhoH:['h',{...CG,pecas:[CALCA('cinza',{sal:.45,remendo:.35}),TUN('canhamo','mar',{remendo:.45,sal:.9,manga:'crua'}),BOTA(.1),GORRO('azul')],mais:[rede()]}],
 trabalhoM:['m',{...SC,pecas:[VEST('canhamo','mar',{remendo:.35,sal:.5}),SUJO,BOTA(.1),CAPUZ('linho','crua')]}],
 festaH:['h',{...CB,pecas:[CALCA('fumo'),TUN('feltro','azul',{risco:'vestido-c',fita:[.745,.03]}),BOTA(0)]}],
 festaM:['m',{...CF,pecas:[VEST('feltro','mar',BORDA),BOTA(0)]}],
 lutoH:['h',{...CG,pecas:[CALCA('carvao',{sal:.35}),TUN('feltro','carvao',{sal:.8,manga:'fumo'}),BOTA(.1),GORRO('carvao')],mais:[capa(T('feltro','carvao',{sal:.55}),{ab:[.5,1.1],fim:.45})]}],
 lutoM:['m',{...SC,pecas:[VEST('feltro','carvao',{sal:.4}),BOTA(.1),CAPUZ('linho','crua')],mais:[capa(T('feltro','carvao',{sal:.5}),{ab:[.8,1.3],fim:.5})]}]};
P.derradeira={
 trabalhoH:['h',{...CB,cab:null,pecas:[CALCA('parda',{remendo:.4,lama:.4}),TUN('canhamo','cinza',{remendo:.5,manga:'crua'}),BOTA(.3),CAPUZ('feltro','nevoa')],mais:[capa(T('feltro','nevoa',{remendo:.25,lama:.35}),{ab:[.35,.85],fim:.32})]}],
 trabalhoM:['m',{...SC,pecas:[VEST('canhamo','cinza',{remendo:.4,lama:.3}),SUJO,BOTA(.3),CAPUZ('feltro','nevoa')]}],
 festaH:['h',{...CB,pecas:[CALCA('fumo'),TUN('feltro','musgo',{remendo:.12}),BOTA(0)]}],
 festaM:['m',{...CF,pecas:[VEST('feltro','ruiva',{...BORDA,remendo:.10}),BOTA(0)]}],
 lutoH:['h',{...SC,pecas:[HAB('feltro','carvao',{remendo:.2,lama:.2}),BOTA(.2),CAPUZ('feltro','carvao')],mais:[capa(T('feltro','nevoa',{lama:.35}),{ab:[.5,1.0],fim:.28})]}],
 lutoM:['m',{...SC,pecas:[VEST('feltro','carvao',{remendo:.2,lama:.2}),BOTA(.2),CAPUZ('feltro','nevoa')],mais:[capa(T('feltro','nevoa',{lama:.35}),{ab:[.7,1.2],fim:.28})]}]};
let TRAJE=P.alder;window.povo=n=>{TRAJE=P[n];};
window.cena=k=>monta([[...TRAJE[k+'H'],0],[...TRAJE[k+'H'],Math.PI],[...TRAJE[k+'M'],0],[...TRAJE[k+'M'],Math.PI]],{passo:.80,d:6.1});
window.perto=k=>monta([[...TRAJE[k+'H'],-.25],[...TRAJE[k+'M'],.25]],{passo:.72,d:3.0,alvo:[0,1.32,0]});
cena('trabalho');
