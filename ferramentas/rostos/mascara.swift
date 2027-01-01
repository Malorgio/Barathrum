import Foundation
import simd
@main struct M{static func main(){
 let so=Set(CommandLine.arguments.dropFirst())
 for m in ["h","l","r"] where DEFS.contains(where:{$0.m==m&&(so.isEmpty||so.contains($0.nome))}){
  let I=ler("m/\(m)-idx.bin",UInt32.self),pf=ler("m/\(m)-pos.bin",Float.self),uf=ler("m/\(m)-uv.bin",Float.self),nf=ler("m/\(m)-nrm.bin",Float.self),n=pf.count/3
  let P=(0..<n).map{V3(pf[$0*3],pf[$0*3+1],pf[$0*3+2])},N=(0..<n).map{V3(nf[$0*3],nf[$0*3+1],nf[$0*3+2])},U=(0..<n).map{V2(uf[$0*2],uf[$0*2+1])}
  let cor=Img("m/\(m)-cor.jpg")
  // solda
  var H=[SIMD3<Int32>:Int32](),W=[Int32](repeating:0,count:n);H.reserveCapacity(n);for i in 0..<n{let q=P[i]*1e5;let k=SIMD3<Int32>(Int32(q.x.rounded()),Int32(q.y.rounded()),Int32(q.z.rounded()));if let j=H[k]{W[i]=j}else{W[i]=Int32(H.count);H[k]=W[i]}}
  let np=H.count;var WP=[V3](repeating:.zero,count:np),WC=[V3](repeating:.zero,count:np),WN=WC,ct=[Float](repeating:0,count:np)
  for i in 0..<n{let j=Int(W[i]);WP[j]=P[i];WC[j]+=cor.bi(U[i]);WN[j]+=N[i];ct[j]+=1};for j in 0..<np{WC[j]/=ct[j];WN[j]=normalize(WN[j])}
  // placa do arquivo r: cinza escura; cortada por cor e lugar
  var pai=(0..<np).map{Int32($0)};func raiz(_ a:Int)->Int{var x=a;while Int(pai[x]) != x{pai[x]=pai[Int(pai[x])];x=Int(pai[x])};return x}
  let nt=I.count/3;var placa=[Float](repeating:0,count:np)
  if m=="r"{for j in 0..<np where WP[j].y<0.155&&WP[j].y > -0.14{if WP[j].y<0.09||true{let l=lab(WC[j]);if abs(l.y)<4.5&&abs(l.z)<6&&l.x<38{placa[j]=1}}}
   for _ in 0..<8{var s=placa,g=[Float](repeating:1,count:np);for t in 0..<nt{let a=Int(W[Int(I[t*3])]),b=Int(W[Int(I[t*3+1])]),c=Int(W[Int(I[t*3+2])]);s[a]+=placa[b]+placa[c];s[b]+=placa[a]+placa[c];s[c]+=placa[a]+placa[b];g[a]+=2;g[b]+=2;g[c]+=2};for j in 0..<np{placa[j]=s[j]/g[j]}}
   for j in 0..<np where WP[j].y<0{var fora=true;for d in DEFS where ["r5","r6","r7","r8"].contains(d.nome)&&abs(WP[j].z-d.z)<0.14&&WP[j].y<d.olho+0.18{fora=false};if !fora{placa[j]=0}}}
  var usa=[Bool](repeating:true,count:nt)
  for t in 0..<nt{let a=Int(W[Int(I[t*3])]),b=Int(W[Int(I[t*3+1])]),c=Int(W[Int(I[t*3+2])]);if a==b||b==c||a==c{usa[t]=false;continue}
   if placa[a]>0.5&&placa[b]>0.5&&placa[c]>0.5{usa[t]=false;continue}
   let ra=raiz(a);pai[raiz(b)]=Int32(ra);pai[raiz(c)]=Int32(raiz(ra))}
  // componente -> cabeça (pelo centro z/y)
  for d in DEFS where d.m==m&&(so.isEmpty||so.contains(d.nome)){
   var cont=[Int:Int]();for j in 0..<np where abs(WP[j].z-d.z)<0.03&&abs(WP[j].y-d.olho)<0.03{cont[raiz(j),default:0]+=1}
   let r=cont.max{$0.value<$1.value}!.key
   var novo=[Int32](repeating:-1,count:n),c=Cab(),sol=[Int32](repeating:-1,count:np);var WI:[Int]=[]
   for t in 0..<nt where usa[t]{let w=(0..<3).map{Int(W[Int(I[t*3+$0])])};if raiz(w[0]) != r{continue}
    for q in 0..<3{let i=Int(I[t*3+q]);if novo[i]<0{novo[i]=Int32(c.P.count);c.P.append(P[i]);c.N.append(N[i]);c.U.append(U[i]);if sol[w[q]]<0{sol[w[q]]=Int32(WI.count);WI.append(w[q])};c.solda.append(sol[w[q]])};c.I.append(novo[i])}}
   let M=WI.count;print(d.nome,"tri",c.I.count/3,"vert",c.P.count,"soldados",M)
   // vizinhos
   var ar=[(Int32,Int32)]();ar.reserveCapacity(c.I.count);for t in stride(from:0,to:c.I.count,by:3){let w=(0..<3).map{c.solda[Int(c.I[t+$0])]};ar.append((w[0],w[1]));ar.append((w[1],w[2]));ar.append((w[2],w[0]))}
   let p=WI.map{WP[$0]},nn=WI.map{WN[$0]},L=WI.map{lab(WC[$0])}
   func media(_ x:[Float],_ k:Int)->[Float]{var x=x;for _ in 0..<k{var s=x,g=[Float](repeating:1,count:M);for(a,b) in ar{s[Int(a)]+=x[Int(b)];s[Int(b)]+=x[Int(a)];g[Int(a)]+=1;g[Int(b)]+=1};for i in 0..<M{x[i]=s[i]/g[i]}};return x}
   // aspereza: 1-|normal média|
   let k=14,ax=media(nn.map{$0.x},k),ay=media(nn.map{$0.y},k),az=media(nn.map{$0.z},k);let asp=(0..<M).map{1-simd_length(V3(ax[$0],ay[$0],az[$0]))}
   // sementes
   var s=[Int8](repeating:0,count:M)
   for i in 0..<M{let y=p[i].y-d.olho,z=abs(p[i].z-d.z),f=p[i].x>0.03;let v=p[i]
    if d.fem{let e:Float=m=="l" ? 1:0.95;let topo:Float=(d.nome=="l4"||d.nome=="r8") ? 9:0.125*e
     if f&&z<0.05*e&&y<0.06*e&&y > -0.12*e{s[i]=1};if f&&z<0.04*e&&y < -0.16*e&&y > -0.22*e&&nn[i].x>0.3{s[i]=1}
     if y>topo{s[i]=2};if (d.nome=="l2"||d.nome=="l4")&&y < -0.27{s[i]=2};if d.nome=="l4"&&y>0.125&&asp[i]>0.12{s[i]=2};if d.nome=="r8"&&y < -0.24{s[i]=2};if d.nome=="r8"&&f&&y>0&&y<0.09{s[i]=1}
     if d.nome=="l4"&&f&&y<0.085&&y>0{s[i]=1}
     if !["l2","l4","r8"].contains(d.nome)&&v.x < -0.09&&y > -0.02{s[i]=2}
    }else{if f&&z<0.055&&y > -0.035&&y<0.07{s[i]=1};if z>0.105&&y<0&&y > -0.05&&v.x<0.05&&v.x > -0.06{s[i]=1}
     if v.x < -0.03&&y < -0.10&&y > -0.16&&z<0.05&&nn[i].x < -0.3&&d.nome != "h2"{s[i]=1};if d.nome != "h4"&&y < -0.25&&nn[i].x < -0.4{s[i]=1}
     if d.careca&&y>0.0{s[i]=1};if !d.careca&&y>0.145{s[i]=2}
     if f&&v.x>0.10&&y < -0.15&&y > -0.24&&z<0.06{s[i]=2}}}
   var certo=[Int8](repeating:0,count:M)
   for i in 0..<M{let v=p[i],y=v.y-d.olho,zz=v.z-d.z,z=abs(zz),n3=nn[i],r=simd_length(V2(v.x+0.02,zz))
    if !d.fem{
     if ["h1","h3"].contains(d.nome)&&v.x < -0.035&&y > -0.045{s[i]=2;if y>0{certo[i]=2}}
     if d.nome=="h2"&&v.x < -0.07&&y < -0.04&&y > -0.15{s[i]=2}
     if y < -0.17&&v.x>0.06{s[i]=2;certo[i]=2}
     if y < -0.165&&v.x<0.03&&d.nome != "h2"{certo[i]=1};if d.nome=="h2"&&v.x < -0.03&&v.x > -0.2&&y < -0.03&&y > -0.165&&z>0.06{s[i]=2};if d.nome=="h2"&&y < -0.18{if v.x<0.03{certo[i]=1}}
     if z>0.112&&z<0.16&&y>(-0.06)&&y<0.03&&v.x<0.03&&v.x > -0.05&&d.nome != "h3"{certo[i]=1}
     if z>0.085&&y>(-0.055)&&y<0.018&&v.x<0.018&&v.x > -0.02{certo[i]=1}
     if y>(-0.08)&&y<0&&z<0.03&&v.x>0.06&&(n3.y<(-0.15)||v.x>0.155){certo[i]=1}
     if (d.nome=="h1"||d.nome=="h3")&&y>0.135{s[i]=2;certo[i]=2}
     if d.nome=="h3"{if v.x<(-0.035)&&y>(-0.07){s[i]=2;certo[i]=2};if y>0.02&&v.x<0.045&&z>0.07{s[i]=asp[i]>0.03 ? 2:0;certo[i]=asp[i]>0.035 ? 2:(asp[i]<0.02 ? 1:0)};if z<0.085&&y>(-0.058)&&y<0.01&&v.x>0.045{certo[i]=1}
      if v.x>0.06&&z<0.06&&y<(-0.082)&&y>(-0.108)&&n3.y>(-0.15){s[i]=2;certo[i]=2};if v.x>0.03&&y<(-0.145){s[i]=2;certo[i]=2};if v.x>0.01&&z>0.055&&y<(-0.095){s[i]=2;certo[i]=2}}
     if d.nome=="h4"{if z>0.085&&y<(-0.06)&&v.x>0.0{s[i]=2;certo[i]=2};if z<0.085&&y>(-0.055)&&v.x>0.04{certo[i]=1}}
     if z<0.05&&y > -0.052&&y<0.012&&v.x>0.03{certo[i]=1};if z<((d.nome=="h2"||d.careca)&&y>0.0 ? 0.10:0.082)&&y > -0.028&&y<0.05&&v.x>0.045{certo[i]=1}
     if d.careca&&y>0.012{certo[i]=1}
    }else{
     if z<0.045&&y > -0.135&&y<0.075&&v.x>0.03{certo[i]=1};if z<0.07&&y > -0.02&&y<0.02&&v.x>0.03&&d.nome != "l1"&&d.nome != "r5"{certo[i]=1}
     if z<0.052&&y > -0.02&&y<0.02&&v.x>0.03{certo[i]=1}
     if d.nome != "l4"&&d.nome != "r8"&&y>0.11{s[i]=2;certo[i]=2}
     if d.nome=="l3"{if v.x>0.045&&y<0.05&&y > -0.13&&z<0.1{certo[i]=1};if y < -0.15&&v.x > -0.06{certo[i]=1}};if d.nome=="l4"&&y < -0.15&&v.x > -0.06&&zz>(-0.05)&&asp[i]<0.03{certo[i]=1}
     if m=="r"&&y < -0.05&&y > -0.12&&v.x>0.03&&z<0.065{certo[i]=1}
     if d.nome=="r7"{if y < -0.05&&y > -0.17&&v.x > -0.03&&z<0.1{certo[i]=1};if v.x < -0.085{s[i]=2;certo[i]=2};if y>0.06&&z>0.07&&v.x<0.05{s[i]=2;certo[i]=2}}
     if m=="r"&&d.nome != "r4"&&d.nome != "r8"&&((v.x<0&&y>0.035)||(v.x < -0.055&&y > -0.16&&y<0.1&&z<0.02)){s[i]=2;certo[i]=2}
     if y < -0.155&&simd_length(V2(v.x-(["r5","r6","r7","r8"].contains(d.nome) ? 0.05:0.0),zz))<0.078 && !(d.nome=="r1"&&asp[i]>0.12) && !(d.nome=="r5"&&asp[i]>0.12) && !(d.nome=="r6"&&zz>0.05) && !((d.nome=="l2"||d.nome=="l4")&&asp[i]>0.03){certo[i]=1}
     if n3.y < -0.6&&y < -0.17&&r<0.11{certo[i]=1};if y < -0.2&&r<0.07{certo[i]=1}
     if y > -0.045&&y<0.012&&z>0.085&&z<0.14&&v.x<0.035&&v.x > -0.03&&asp[i]<0.5&&["l3","l4","r2","r3","r4","r7","r8"].contains(d.nome){certo[i]=1}
     if d.nome=="r7"&&y>0.04&&v.x<0.01{s[i]=2;certo[i]=2};if d.nome=="r7"&&y < -0.165&&r<0.1{certo[i]=1};if d.nome=="r7"&&y>0.03&&z>0.085{s[i]=2;certo[i]=2}
     if ["r1","r2","r3","r5","r6"].contains(d.nome)&&v.x < -0.06&&y > -0.03{s[i]=2;certo[i]=2}
     if d.nome=="r8"&&((zz>0.07&&y>0.02&&v.x<0.03)||y>0.15)&&asp[i]>0.05{s[i]=2}
     if d.nome=="l3"&&v.x < -0.06&&y > -0.05{s[i]=2;certo[i]=2}}}
   for i in 0..<M{let v=p[i],y=v.y-d.olho,z=abs(v.z-d.z),a=L[i].y
    if m=="r"&&a>24&&L[i].z>8&&asp[i]>0.008&&(y>0.082||(a>29&&(y < -0.15||z>0.08)&&asp[i]>0.04)){s[i]=2;certo[i]=2}
    if m=="l"&&y < -0.02&&asp[i]>0.05&&z>0.05&&L[i].y<4.5&&L[i].z>6{s[i]=2;certo[i]=2}
    if d.nome=="h1"&&y > -0.04&&y<0.07&&z>0.08&&v.x>0.018&&v.x<0.055&&a>24{s[i]=2;certo[i]=2}
    if d.nome=="h1"&&y > 0.0&&y<0.075&&z>0.075&&z<0.114&&v.x > -0.025&&v.x<0.06&&a>19&&L[i].z>20{s[i]=2;certo[i]=2}}
   // histogramas
   let B=22;func cel(_ c:V3)->Int{let a=min(B-1,max(0,Int(c.x/100*Float(B)))),b=min(B-1,max(0,Int((c.y+10)/60*Float(B)))),e=min(B-1,max(0,Int((c.z+10)/70*Float(B))));return (a*B+b)*B+e}
   func borra(_ h:[Float])->[Float]{var h=h;for st in [1,B,B*B]{for _ in 0..<2{var o=h;for i in 0..<h.count{let q=(i/st)%B;o[i]=0.5*h[i]+0.25*(q>0 ? h[i-st]:0)+0.25*(q<B-1 ? h[i+st]:0)};h=o}};let t=h.reduce(0,+);return h.map{$0/max(1,t)}}
   var h1=[Float](repeating:0,count:B*B*B),h2=h1,a1=[Float](repeating:0.5,count:30),a2=a1;for i in 0..<M{let q=min(29,Int(asp[i]*60));if s[i]==1{h1[cel(L[i])]+=1;a1[q]+=1}else if s[i]==2{h2[cel(L[i])]+=1;a2[q]+=1}}
   h1=borra(h1);h2=borra(h2);let t1=a1.reduce(0,+),t2=a2.reduce(0,+)
   var x=(0..<M).map{i->Float in let c=cel(L[i]),q=min(29,Int(asp[i]*60));var v=log((h2[c]+2e-6)/(h1[c]+2e-6));v+=(d.nome=="r8"||d.nome=="r4"||d.nome=="h3" ? 1.4:0.7)*log((a2[q]/t2)/(a1[q]/t1));return max(-5,min(5,v))}
   let dado=x;for _ in 0..<6{let y=media(x,2);for i in 0..<M{x[i]=0.35*dado[i]+0.65*y[i]}}
   var w=x.map{suave(-0.6,0.6,$0)};for i in 0..<M{if certo[i]==1{w[i]=0}else if certo[i]==2{w[i]=1}};w=media(w,2)
   // sobrancelha: fio mais escuro que a pele em volta
   let Lb=media(L.map{$0.x},60);var so=[Float](repeating:0,count:M);for i in 0..<M{let v=p[i],y=v.y-d.olho,z=abs(v.z-d.z);if v.x>0.03&&z>0.010&&z<0.078&&y>0.014&&y<0.052&&w[i]<0.5{so[i]=suave(1.5,7,Lb[i]-L[i].x)*suave(0.010,0.018,z)*(1-suave(0.068,0.078,z))*suave(0.014,0.02,y)*(1-suave(0.036,0.044,y))}}
   so=media(so,2);var bar=[Float](repeating:0,count:M);if !d.fem{for i in 0..<M{let v=p[i],y=v.y-d.olho,z=abs(v.z-d.z);var q=1-suave(-0.035,-0.005,y);if v.x < -0.01||(d.nome=="h2"&&(v.x<0.0)){q=0};if d.careca&&y<0.012{q=1};bar[i]=q}}
   bar=media(bar,3);for i in 0..<M{w[i]=max(w[i],so[i])}
   grava("c/\(d.nome).b",bar)
   var ol=(0..<M).map{i->Float in let v=p[i],y=v.y-d.olho,z=abs(v.z-d.z);guard v.x>0.03,y > -0.016,y<0.014,z>0.02,z<0.066 else{return 0};return 1-suave(6.5,10,L[i].y)};ol=media(ol,2)
   if d.nome=="r7"||d.nome=="r3"{for i in 0..<M{let v=p[i],y=v.y-d.olho;if y < -0.15&&simd_length(V2(v.x+0.02,v.z-d.z))<0.1&&abs(L[i].y)<6{ol[i]=1}}}
   grava("c/\(d.nome).o",ol)
   let gi:Float=d.nome=="r8" ? 0.33:0,cg=cos(gi),sg=sin(gi);func vira(_ v:V3)->V3{V3(v.x*cg-v.z*sg,v.y,v.x*sg+v.z*cg)}
   var des=V3.zero;if d.fem{var mxx:Float = -9;for i in 0..<M{let v=vira(V3(p[i].x,p[i].y-d.olho,p[i].z-d.z));if w[i]<0.1&&v.y < -0.02&&v.y > -0.085&&v.x>mxx{mxx=v.x;des=V3(0.162-v.x,0,d.nome=="r8" ? -v.z:0)}}}
   func lev(_ v:V3)->V3{vira(V3(v.x,v.y-d.olho,v.z-d.z))+des};print("  desloca",des)
   grava("c/\(d.nome).q",p.flatMap{let v=lev($0);return [v.x,v.y,v.z]});grava("c/\(d.nome).w",w);grava("c/\(d.nome).asp",asp);grava("c/\(d.nome).c",WI.flatMap{[WC[$0].x,WC[$0].y,WC[$0].z]})
   grava("c/\(d.nome).P",c.P.flatMap{let v=lev($0);return [v.x,v.y,v.z]});grava("c/\(d.nome).N",c.N.flatMap{let v=vira($0);return [v.x,v.y,v.z]});grava("c/\(d.nome).U",c.U.flatMap{[$0.x,$0.y]});grava("c/\(d.nome).I",c.I);grava("c/\(d.nome).S",c.solda)
  }}}}
