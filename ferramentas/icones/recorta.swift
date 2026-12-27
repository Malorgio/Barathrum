// Recorta as pranchas de ícones: uma célula por item, fundo preto vira transparente, sai aparado e centrado em PNG.
// uso: swift recorta.swift <pasta das pranchas> <mapa.json> <saida> [lado]
import Foundation
import CoreGraphics
import ImageIO
import UniformTypeIdentifiers
import Vision
let A=CommandLine.arguments, src=A[1], mapa=try! JSONSerialization.jsonObject(with:Data(contentsOf:URL(fileURLWithPath:A[2]))) as! [String:[String:Any]], sai=A[3], lado=A.count>4 ? Int(A[4])! : 320
let cs=CGColorSpace(name:CGColorSpace.sRGB)!
func le(_ p:String)->(Int,Int,[UInt8]){let i=CGImageSourceCreateImageAtIndex(CGImageSourceCreateWithURL(URL(fileURLWithPath:p) as CFURL,nil)!,0,nil)!;let w=i.width,h=i.height;var b=[UInt8](repeating:0,count:w*h*4);b.withUnsafeMutableBytes{q in let c=CGContext(data:q.baseAddress,width:w,height:h,bitsPerComponent:8,bytesPerRow:w*4,space:cs,bitmapInfo:CGImageAlphaInfo.premultipliedLast.rawValue)!;c.draw(i,in:CGRect(x:0,y:0,width:w,height:h))};return(w,h,b)}
func ss(_ a:Float,_ b:Float,_ x:Float)->Float{let t=min(1,max(0,(x-a)/(b-a)));return t*t*(3-2*t)}
// caixa: dilata (ou erode) uma máscara com raio r
func morf(_ m:[Bool],_ w:Int,_ h:Int,_ r:Int,_ alvo:Bool)->[Bool]{var a=m,b=m;for y in 0..<h{for x in 0..<w where m[y*w+x]==alvo{for k in max(0,x-r)...min(w-1,x+r){a[y*w+k]=alvo}}};b=a;for y in 0..<h{for x in 0..<w where a[y*w+x]==alvo{for k in max(0,y-r)...min(h-1,y+r){b[k*w+x]=alvo}}};return b}
func morfMed(_ L:[Float],_ w:Int,_ h:Int)->[Float]{var S=L;for y in 2..<h-2{for x in 2..<w-2{var s:Float=0;for j in -2...2{for k in -2...2{s+=L[(y+j)*w+x+k]}};S[y*w+x]=s/25}};return S}
// o recorte de objeto do macOS acha a peça mesmo onde ela é quase tão escura quanto o fundo
func objeto(_ im:CGImage)->[Float]?{let r=VNGenerateForegroundInstanceMaskRequest(),h=VNImageRequestHandler(cgImage:im,options:[:]);do{try h.perform([r]);guard let o=r.results?.first else{return nil};let b=try o.generateScaledMaskForImage(forInstances:o.allInstances,from:h);CVPixelBufferLockBaseAddress(b,.readOnly);defer{CVPixelBufferUnlockBaseAddress(b,.readOnly)};let w=CVPixelBufferGetWidth(b),q=CVPixelBufferGetHeight(b),l=CVPixelBufferGetBytesPerRow(b)/4,p=CVPixelBufferGetBaseAddress(b)!.assumingMemoryBound(to:Float.self);var m=[Float](repeating:0,count:w*q);for y in 0..<q{for x in 0..<w{m[y*w+x]=p[y*l+x]}};return m}catch{print("sem objeto",error);return nil}}
for (arq,info) in mapa{let (W,H,P)=le(src+"/"+String(arq.split(separator:"#")[0]));let cols=(info["colunas"] as? Int) ?? 1,rows=(info["linhas"] as? Int) ?? 1,celas=info["celas"] as? [[Double]],soObj=(info["so_objeto"] as? Bool) ?? false,mar=(info["margem"] as? Int) ?? 5,itens=info["itens"] as! [String];let T=Float((info["corte"] as? Double) ?? 30)
 for (n,nome) in itens.enumerated() where nome != ""{let cx=n%cols,cy=n/cols,q=celas?[n].map{Int($0*Double(W)/1100)},x0=q?[0] ?? W*cx/cols+mar,x1=q?[2] ?? W*(cx+1)/cols-mar,y0=q?[1] ?? H*cy/rows+mar,y1=q?[3] ?? H*(cy+1)/rows-mar,w=x1-x0,h=y1-y0
  var L=[Float](repeating:0,count:w*h);for y in 0..<h{for x in 0..<w{let i=((y+y0)*W+x+x0)*4;L[y*w+x]=Float(max(P[i],P[i+1],P[i+2]))}}
  var B=L;for y in 1..<h-1{for x in 1..<w-1{var s:Float=0;for j in -1...1{for k in -1...1{s+=L[(y+j)*w+x+k]}};B[y*w+x]=s/9}}
  var M=B.map{$0>T};M=morf(morf(M,w,h,4,true),w,h,4,false)
  // ilhas pequenas (fumaça, moldura) saem; fica o que pesa
  var id=[Int](repeating:0,count:w*h),tam=[0],pi=[Int]();for s in 0..<w*h where M[s]&&id[s]==0{let c=tam.count;tam.append(0);pi=[s];id[s]=c;while let p=pi.popLast(){tam[c]+=1;let x=p%w,y=p/w;for (a,b) in [(x-1,y),(x+1,y),(x,y-1),(x,y+1)] where a>=0&&b>=0&&a<w&&b<h{let o=b*w+a;if M[o]&&id[o]==0{id[o]=c;pi.append(o)}}}}
  let mx=tam.max()!;for i in 0..<w*h where M[i]&&Float(tam[id[i]])<Float(mx)*0.02{M[i]=false}
  // buracos fechados pelo desenho contam como item só se forem pequenos (o vão do arco e do anel fica vazado)
  var fora=[Bool](repeating:false,count:w*h);for s in 0..<w*h where !M[s] && !fora[s]{var g=[s],k=0;fora[s]=true;var borda=false;while k<g.count{let p=g[k];k+=1;let x=p%w,y=p/w;if x==0||y==0||x==w-1||y==h-1{borda=true};for (a,b) in [(x-1,y),(x+1,y),(x,y-1),(x,y+1)] where a>=0&&b>=0&&a<w&&b<h{let o=b*w+a;if !M[o] && !fora[o]{fora[o]=true;g.append(o)}}};if !borda&&g.count<w*h/160{for p in g{M[p]=true}}}
  let perto=morf(M,w,h,5,true);var al=[Float](repeating:0,count:w*h);let mi=morf(M,w,h,1,false)
  for i in 0..<w*h{al[i]=mi[i] ? 1:M[i] ? 0.35+0.65*ss(T*0.6,T*1.6,B[i]):perto[i] ? 0.7*ss(T*0.55,T*1.3,L[i]):0}
  var cel=[UInt8](repeating:255,count:w*h*4);for y in 0..<h{for x in 0..<w{let s=((y+y0)*W+x+x0)*4,d=(y*w+x)*4;for k in 0..<3{cel[d+k]=P[s+k]}}}
  let ci=cel.withUnsafeMutableBytes{CGContext(data:$0.baseAddress,width:w,height:h,bitsPerComponent:8,bytesPerRow:w*4,space:cs,bitmapInfo:CGImageAlphaInfo.premultipliedLast.rawValue)!.makeImage()!}
  if let v=objeto(ci){var a1=0;for i in 0..<w*h where v[i]>0.5{a1+=1}
    // mancha que encosta na borda da célula e quase não toca o objeto é pedaço do ícone vizinho
    var id2=[Int](repeating:0,count:w*h),n2=0;for s in 0..<w*h where al[s]>0.05&&id2[s]==0{n2+=1;var g=[s],k=0,toca=0,borda=false;id2[s]=n2;while k<g.count{let p=g[k];k+=1;if v[p]>0.5{toca+=1};let x=p%w,y=p/w;if x<3||y<3||x>w-4||y>h-4{borda=true};for (a,b) in [(x-1,y),(x+1,y),(x,y-1),(x,y+1)] where a>=0&&b>=0&&a<w&&b<h{let o=b*w+a;if al[o]>0.05&&id2[o]==0{id2[o]=n2;g.append(o)}}};if (borda&&toca*20<g.count)||(toca==0&&g.count<w*h/1500){for p in g{al[p]=0}}}
    for i in 0..<w*h{al[i]=soObj ? v[i]:max(v[i],al[i])};if a1==0{print(nome,"objeto vazio")}}else{print(nome,"SEM OBJETO")}
  // "vaza": o preto preso entre ramos e contas também sai; "apaga": polígonos (em pontos da prancha de 1100) que somem
  if (info["vaza"] as? [String])?.contains(nome) ?? false{let S=morfMed(L,w,h);for i in 0..<w*h{al[i]=min(al[i],max(ss(9,30,S[i]),ss(14,40,L[i])))}}
  if let ps=(info["apaga"] as? [String:[[Double]]])?[nome]{let q=ps.map{($0[0]*Double(W)/1100-Double(x0),$0[1]*Double(W)/1100-Double(y0))};for y in 0..<h{for x in 0..<w{var d=false,j=q.count-1;for i in 0..<q.count{let a=q[i],b=q[j];if (a.1>Double(y)) != (b.1>Double(y)) && Double(x)<(b.0-a.0)*(Double(y)-a.1)/(b.1-a.1)+a.0{d.toggle()};j=i};if d{al[y*w+x]=0}}}}
  var ax=w,ay=h,bx=0,by=0;for y in 0..<h{for x in 0..<w where al[y*w+x]>0.3{ax=min(ax,x);bx=max(bx,x);ay=min(ay,y);by=max(by,y)}}
  // "sem_brilho": o azul aceso vira risco da cor da pedra
  let apagado=(info["sem_brilho"] as? [String])?.contains(nome) ?? false
  var o=[UInt8](repeating:0,count:w*h*4);for y in 0..<h{for x in 0..<w{let i=y*w+x,s=((y+y0)*W+x+x0)*4,a=al[i];var c=[Float(P[s]),Float(P[s+1]),Float(P[s+2])];if apagado{let r=c[0],f=ss(2,14,min(c[1],c[2])-r);c=[r,c[1]+(r*0.97-c[1])*f,c[2]+(r*0.92-c[2])*f]};for k in 0..<3{o[i*4+k]=UInt8(c[k]*a)};o[i*4+3]=UInt8(a*255)}}
  let im=o.withUnsafeMutableBytes{CGContext(data:$0.baseAddress,width:w,height:h,bitsPerComponent:8,bytesPerRow:w*4,space:cs,bitmapInfo:CGImageAlphaInfo.premultipliedLast.rawValue)!.makeImage()!}.cropping(to:CGRect(x:ax,y:ay,width:bx-ax+1,height:by-ay+1))!
  let e=CGFloat(lado)*0.96/CGFloat(max(im.width,im.height)),c=CGContext(data:nil,width:lado,height:lado,bitsPerComponent:8,bytesPerRow:0,space:cs,bitmapInfo:CGImageAlphaInfo.premultipliedLast.rawValue)!;c.interpolationQuality = .high;let f=CGFloat(im.width)*e,g=CGFloat(im.height)*e;c.draw(im,in:CGRect(x:(CGFloat(lado)-f)/2,y:(CGFloat(lado)-g)/2,width:f,height:g))
  let d=CGImageDestinationCreateWithURL(URL(fileURLWithPath:sai+"/"+nome+".png") as CFURL,UTType.png.identifier as CFString,1,nil)!;CGImageDestinationAddImage(d,c.makeImage()!,nil);CGImageDestinationFinalize(d)}}
