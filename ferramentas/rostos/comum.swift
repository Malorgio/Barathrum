import Foundation
import CoreGraphics
import ImageIO
import simd
typealias V3=SIMD3<Float>; typealias V2=SIMD2<Float>
func ler<T>(_ n:String,_ t:T.Type)->[T]{let x=try! Data(contentsOf:URL(fileURLWithPath:n));return x.withUnsafeBytes{Array($0.bindMemory(to:T.self))}}
func grava<T>(_ n:String,_ a:[T]){try! a.withUnsafeBytes{Data($0)}.write(to:URL(fileURLWithPath:n))}
struct Img{let w:Int,h:Int;var b:[UInt8]
 init(_ f:String,linear:Bool=false){let s=CGImageSourceCreateWithURL(URL(fileURLWithPath:f) as CFURL,nil)!,i=CGImageSourceCreateImageAtIndex(s,0,nil)!;w=i.width;h=i.height;b=[UInt8](repeating:0,count:w*h*4)
  let sp=i.colorSpace ?? CGColorSpace(name:CGColorSpace.sRGB)!;let c=CGContext(data:&b,width:w,height:h,bitsPerComponent:8,bytesPerRow:w*4,space:sp.model == .rgb ? sp:CGColorSpace(name:CGColorSpace.sRGB)!,bitmapInfo:CGImageAlphaInfo.noneSkipLast.rawValue)!;c.draw(i,in:CGRect(x:0,y:0,width:w,height:h))}
 init(w:Int,h:Int){self.w=w;self.h=h;b=[UInt8](repeating:0,count:w*h*4)}
 func px(_ x:Int,_ y:Int)->V3{let q=(min(h-1,max(0,y))*w+min(w-1,max(0,x)))*4;return V3(Float(b[q]),Float(b[q+1]),Float(b[q+2]))}
 func bi(_ uv:V2)->V3{let x=uv.x*Float(w)-0.5,y=uv.y*Float(h)-0.5,fx=floor(x),fy=floor(y),a=x-fx,c=y-fy,i=Int(fx),j=Int(fy);let p=px(i,j)*(1-a)+px(i+1,j)*a;let q=px(i,j+1)*(1-a)+px(i+1,j+1)*a;return p*(1-c)+q*c}
 func salva(_ f:String,_ q:Double=0.9){var d=b;let c=CGContext(data:&d,width:w,height:h,bitsPerComponent:8,bytesPerRow:w*4,space:CGColorSpace(name:CGColorSpace.sRGB)!,bitmapInfo:CGImageAlphaInfo.noneSkipLast.rawValue)!;let i=c.makeImage()!;let t=(f.hasSuffix("png") ? "public.png":"public.jpeg") as CFString;let o=CGImageDestinationCreateWithURL(URL(fileURLWithPath:f) as CFURL,t,1,nil)!;CGImageDestinationAddImage(o,i,[kCGImageDestinationLossyCompressionQuality:q] as CFDictionary);CGImageDestinationFinalize(o)}
}
func lin(_ c:Float)->Float{let x=c/255;return x<=0.04045 ? x/12.92:pow((x+0.055)/1.055,2.4)}
func srgb(_ l:Float)->Float{let x=max(0,min(1,l));return 255*(x<=0.0031308 ? x*12.92:1.055*pow(x,1/2.4)-0.055)}
func lab(_ c:V3)->V3{let r=lin(c.x),g=lin(c.y),b=lin(c.z);func f(_ t:Float)->Float{t>0.008856 ? pow(t,1/3):7.787*t+16/116};let x=f((0.4124*r+0.3576*g+0.1805*b)/0.9505),y=f(0.2126*r+0.7152*g+0.0722*b),z=f((0.0193*r+0.1192*g+0.9505*b)/1.089);return V3(116*y-16,500*(x-y),200*(y-z))}
func suave(_ a:Float,_ b:Float,_ x:Float)->Float{let t=max(0,min(1,(x-a)/(b-a)));return t*t*(3-2*t)}
// uma cabeça isolada: posições soldadas separadas dos cantos de UV
struct Cab{var P:[V3]=[],N:[V3]=[],U:[V2]=[],I:[Int32]=[],solda:[Int32]=[],np=0}
struct Def{let nome:String,m:String,z:Float,olho:Float,fem:Bool,careca:Bool}
let DEFS:[Def]=[
 Def(nome:"h1",m:"h",z:0.373,olho:0.093,fem:false,careca:false),Def(nome:"h2",m:"h",z:0.126,olho:0.093,fem:false,careca:false),Def(nome:"h3",m:"h",z:-0.123,olho:0.097,fem:false,careca:false),Def(nome:"h4",m:"h",z:-0.372,olho:0.092,fem:false,careca:true),
 Def(nome:"l1",m:"l",z:0.386,olho:0.174,fem:true,careca:false),Def(nome:"l2",m:"l",z:0.12,olho:0.174,fem:true,careca:false),Def(nome:"l3",m:"l",z:-0.136,olho:0.174,fem:true,careca:false),Def(nome:"l4",m:"l",z:-0.381,olho:0.174,fem:true,careca:false),
 Def(nome:"r1",m:"r",z:0.364,olho:0.294,fem:true,careca:false),Def(nome:"r2",m:"r",z:0.10,olho:0.294,fem:true,careca:false),Def(nome:"r3",m:"r",z:-0.131,olho:0.294,fem:true,careca:false),Def(nome:"r4",m:"r",z:-0.386,olho:0.294,fem:true,careca:false),
 Def(nome:"r5",m:"r",z:0.368,olho:-0.18,fem:true,careca:false),Def(nome:"r6",m:"r",z:0.099,olho:-0.18,fem:true,careca:false),Def(nome:"r7",m:"r",z:-0.125,olho:-0.18,fem:true,careca:false),Def(nome:"r8",m:"r",z:-0.416,olho:-0.18,fem:true,careca:false)]
