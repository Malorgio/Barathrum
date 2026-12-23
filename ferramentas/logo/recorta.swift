// recorta.swift branco.jpg brasa.jpg pasta: tira o fundo preto dos dois logos. A letra branca é a máscara da de brasa (as duas têm o mesmo desenho).
import AppKit
func le(_ p:String)->([UInt8],Int,Int){let c=NSBitmapImageRep(data:try! Data(contentsOf:URL(fileURLWithPath:p)))!.cgImage!;let w=c.width,h=c.height;var b=[UInt8](repeating:0,count:w*h*4)
 let x=CGContext(data:&b,width:w,height:h,bitsPerComponent:8,bytesPerRow:w*4,space:CGColorSpace(name:CGColorSpace.sRGB)!,bitmapInfo:CGImageAlphaInfo.premultipliedLast.rawValue)!;x.draw(c,in:CGRect(x:0,y:0,width:w,height:h));return(b,w,h)}
let A=CommandLine.arguments;let(B,w,h)=le(A[1]),(F,_,_)=le(A[2])
let ss={(a:Double,b:Double,x:Double)->Double in let t=min(1,max(0,(x-a)/(b-a)));return t*t*(3-2*t)}
func grava(_ n:String,_ x0:Int,_ y0:Int,_ x1:Int,_ y1:Int,_ f:(Int,Int)->(Double,Double,Double,Double)){let W=x1-x0,H=y1-y0
 let r=NSBitmapImageRep(bitmapDataPlanes:nil,pixelsWide:W,pixelsHigh:H,bitsPerSample:8,samplesPerPixel:4,hasAlpha:true,isPlanar:false,colorSpaceName:.deviceRGB,bitmapFormat:.alphaNonpremultiplied,bytesPerRow:W*4,bitsPerPixel:32)!;let d=r.bitmapData!
 for y in 0..<H{for x in 0..<W{let c=f(x+x0,y+y0),k=(y*W+x)*4;d[k]=UInt8(min(255,max(0,c.0)));d[k+1]=UInt8(min(255,max(0,c.1)));d[k+2]=UInt8(min(255,max(0,c.2)));d[k+3]=UInt8(min(255,max(0,c.3*255)))}}
 try! r.representation(using:.png,properties:[:])!.write(to:URL(fileURLWithPath:A[3]+"/"+n+".png"))}
// a mesma moldura nas duas, para uma virar a outra sem pular
let q=(100,190,1244,520)
let m={(x:Int,y:Int)->Double in ss(30,215,Double(B[(y*w+x)*4+1]))}
grava("branco",q.0,q.1,q.2,q.3){x,y in(238,238,244,m(x,y))}
grava("brasa",q.0,q.1,q.2,q.3){x,y in let k=(y*w+x)*4,r=Double(F[k]),g=Double(F[k+1]),b=Double(F[k+2]),M=max(r,max(g,b))
 // fora da letra: só o que brilha (brasa, fagulha, fumaça), com a beira da moldura sumindo
 let e=ss(0,70,Double(min(x-q.0,q.2-1-x)))*ss(0,60,Double(min(y-q.1,q.3-1-y))),fora=ss(20,120,M)*0.9*e,a=max(m(x,y),fora)
 let s=a>0.02 ? 1/max(a,M/255) : 1,t=m(x,y)*1+(1-m(x,y))*s;return(r*t,g*t,b*t,a)}
