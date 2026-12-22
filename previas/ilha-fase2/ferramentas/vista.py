import sys,json
# nome x z rumo(graus, 0=norte) alturaCam inclinação(graus p/ baixo) hora
S='/private/tmp/claude-501/s/619387772200/scratchpad/'
for l in open(S+'vistas.txt'):
    if not l.strip(): continue
    n,x,z,az,h,inc,hr=l.split()
    open(S+n+'.js','w').write('''(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms)),A=V8.ambiente,X=%s,Z=%s,a=%s*Math.PI/180,q=%s*Math.PI/180;
setDayHour(%s);Object.assign(weather,WEATHERS.find(q=>q.kind==='calma')||WEATHERS[0]);for(const k in weather.cur)if(k in weather)weather.cur[k]=weather[k];
transitioning=false;teleport('vila',X,Z,Math.PI-a,true);await A.pronto;await w(%s);for(let i=0;i<60&&!A.anda(X,Z,30);i++)await w(20);for(let i=0;i<60&&!V8.andaLonge(X,Z,60);i++)await w(5);setDayHour(%s);await w(500);
const c=new T3.PerspectiveCamera(60,1.6,.3,3800),sz=new T3.Vector2();renderer.getSize(sz);const gy=Math.max(-6,groundH(X,Z))+%s;c.position.set(X,gy,Z);c.lookAt(X+Math.sin(a)*Math.cos(q)*100,gy-Math.sin(q)*100,Z-Math.cos(a)*Math.cos(q)*100);c.updateMatrixWorld();V8.P.g.visible=false;
const N=V8.arU,o=[N.uNa.value.x,N.uNb.value.w,V8.aerial.k.value,scene.fog&&scene.fog.density];if(!%s){N.uNa.value.x=0;N.uNb.value.w=0;for(let i=0;i<6;i++)N['uB'+i].value.w=0;V8.aerial.k.value*=.3;if(scene.fog&&scene.fog.density)scene.fog.density*=.3;}renderer.setPixelRatio(1);renderer.setSize(1280,800,false);renderer.render(scene,c);N.uNa.value.x=o[0];N.uNb.value.w=o[1];V8.aerial.k.value=o[2];if(scene.fog&&o[3])scene.fog.density=o[3];const d=renderer.domElement.toDataURL('image/jpeg',.86);renderer.setSize(sz.x,sz.y,false);V8.P.g.visible=true;return d;})()'''%(x,z,az,inc,hr,7000,hr,h,'1' if float(h)<3 else '0'))
