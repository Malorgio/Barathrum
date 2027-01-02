/* ---------- CHIFRE DO CHAMADO DA QUIMERA (30/12, branch Muse) ----------
   Era "Apito da quimera": nome e ícone novos. O ícone segue o motor das
   coisas (41c/41d): chifre curvo de verdade, bocal estreito de um lado,
   boca larga do outro, faixas e aro de metal lavrado, cordão de couro —
   como os chifres de caça medievais das referências, no material e na
   escala dos outros ícones. A mecânica não muda: tocar chama a quimera,
   tocar de novo ao lado dela manda embora. */
chifreQuimera:{
  const NOME='Chifre do Chamado da Quimera';
  if(typeof KIT_NAME!=='undefined')KIT_NAME.con_apQuimera=NOME;
  if(typeof IT!=='undefined'&&IT['k:con_apQuimera']){
    IT['k:con_apQuimera'][1]=NOME;
    IT['k:con_apQuimera'][7]='Chifre curvo de carneiro, faixas de bronze e cordão de couro. Três vozes respondem quando ele toca.';
  }
  if(V8.coisas&&V8.banca){
    const{G,L,C,S,U,mt}=V8.banca,PI=Math.PI,sin=Math.sin,cos=Math.cos;
    const chifre=mt('madeira',0x8a6238,0x4a2f18,0xd8b078,{r:.42,b:.65});
    const chifreEscuro=mt('madeira',0x5a3d22,0x2e1c0e,0x9a7448,{r:.5,b:.6});
    const bronze=mt('metal',0x9a7a3a,0x5e4718,0xd8b878,{m:.55,r:.38,b:.5});
    const couro=mt('liso',0x4a2e18,0x2a180a,0x7a5636,{r:.9,b:.4});
    const boca=mt('liso',0x140d08,0x140d08,0x140d08,{r:1,b:0});
    /* eixo do chifre: bocal embaixo à esquerda, boca larga em cima à direita */
    const eixo=[[-13.5,4.2,0],[-9,2.2,0],[-4,1.2,0],[1.5,1.4,0],[6.5,2.8,0],[10.5,5.2,0],[12.8,8.2,0]];
    const raio=t=>.62+4.1*Math.pow(t,2.35);
    const corpo=U(eixo,t=>raio(t)*(1+.045*sin(t*46)),chifre,{n:90,s:22});
    /* faixa de metal: anel curto abraçando o corpo no ponto t do eixo */
    const faixa=(t,extra=.22,larg=.55)=>{
      const i=Math.min(eixo.length-2,Math.floor(t*(eixo.length-1))),f=t*(eixo.length-1)-i;
      const p=eixo[i].map((v,j)=>v+(eixo[i+1][j]-v)*f);
      const d=eixo[i+1].map((v,j)=>v-eixo[i][j]),dl=Math.hypot(d[0],d[1])||1;
      const tg=[d[0]/dl,d[1]/dl],nr=[-tg[1],tg[0]],R=raio(t)+extra;
      const pts=Array.from({length:25},(_,k)=>{const a=k/24*PI*2;
        return[p[0]+nr[0]*cos(a)*R,p[1]+nr[1]*cos(a)*R,sin(a)*R];});
      return U(pts,larg,bronze,{n:60,s:8,f:true});
    };
    /* boca larga: fundo escuro + aro de bronze lavrado */
    const fundo=C(4.35,4.35,.5,boca,[12.55,7.85,0],[0,0,-.72]);
    const aro=faixa(1,.3,.62);
    /* bocal: ponta de madeira clara com dois anéis, onde a boca encosta */
    const bocal=C(.72,1.05,3.4,mt('madeira',0xc8a468,0x8a6c3c,0xe8cc96,{r:.55,b:.5}),[-14.6,4.9,0],[0,0,1.12]);
    const anel1=faixa(.015,.16,.34),anel2=faixa(.07,.16,.34);
    /* entalhes: riscos curtos escuros ao longo do corpo, como o lavrado das referências */
    const entalhes=[.3,.42,.54,.66].map(t=>{
      const i=Math.min(eixo.length-2,Math.floor(t*(eixo.length-1))),f=t*(eixo.length-1)-i;
      const p=eixo[i].map((v,j)=>v+(eixo[i+1][j]-v)*f),R=raio(t)*.98;
      return U([[p[0]-1.1,p[1]+R*.82,R*.45],[p[0],p[1]+R*.95,R*.2],[p[0]+1.1,p[1]+R*.82,-R*.1]],.17,chifreEscuro,{n:24,s:6});
    });
    /* cordão de couro pendurado entre as faixas */
    const cordao=U([[-8.6,1.4,1.2],[-5,-3.4,2.2],[1,-5.2,2.4],[6.8,-2.6,1.6],[9.8,2.6,.8]],.3,couro,{n:70,s:7});
    const argolas=[S(.62,bronze,[-8.6,1.7,1.2]),S(.62,bronze,[9.8,2.9,.8])];
    V8.coisas.LV[NOME]={n:NOME,d:'Chifre curvo · bronze e couro, três vozes respondem',
      f:()=>[corpo,fundo,aro,bocal,anel1,anel2,faixa(.34),faixa(.62),faixa(.86),...entalhes,cordao,...argolas]};
    delete V8.coisas.LV['Apito da quimera'];
  }
}
