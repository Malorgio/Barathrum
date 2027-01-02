import AppKit
let a=CommandLine.arguments,R=Int(a[3])!
let src=CGImageSourceCreateWithURL(URL(fileURLWithPath:a[1]) as CFURL,nil)!,im=CGImageSourceCreateImageAtIndex(src,0,nil)!
let W=im.width,H=im.height,cs=CGColorSpace(name:CGColorSpace.sRGB)!
var p=[UInt8](repeating:0,count:W*H*4)
let bi=CGImageAlphaInfo.premultipliedLast.rawValue
let c=CGContext(data:&p,width:W,height:H,bitsPerComponent:8,bytesPerRow:W*4,space:cs,bitmapInfo:bi)!
c.draw(im,in:CGRect(x:0,y:0,width:W,height:H))
var o=[UInt8](repeating:0,count:W*H*4)
p.withUnsafeBufferPointer{P in o.withUnsafeMutableBufferPointer{O in let P=P.baseAddress!,O=O.baseAddress!
 DispatchQueue.concurrentPerform(iterations:H){y in for x in 0..<W{let k=(y*W+x)*4;if P[k+3]==0{continue}
  var best=Float.infinity,m=(Float(0),Float(0),Float(0))
  for(sx,sy)in[(-1,-1),(1,-1),(-1,1),(1,1)]{var n:Float=0,r:Float=0,g:Float=0,b:Float=0,q:Float=0
   for j in 0...R{let yy=y+j*sy;if yy<0||yy>=H{continue};for i in 0...R{let xx=x+i*sx;if xx<0||xx>=W||i*i+j*j>R*R+1{continue};let t=(yy*W+xx)*4;if P[t+3]<128{continue}
     let f=255/Float(P[t+3]),u=Float(P[t])*f,v=Float(P[t+1])*f,w=Float(P[t+2])*f,l=0.3*u+0.59*v+0.11*w;n+=1;r+=u;g+=v;b+=w;q+=l*l}}
   if n<1{continue};let l=(0.3*r+0.59*g+0.11*b)/n,s=q/n-l*l;if s<best{best=s;m=(r/n,g/n,b/n)}}
  if best == .infinity{for z in 0..<4{O[k+z]=P[k+z]};continue}
  let al=Float(P[k+3])/255;O[k]=UInt8(min(255,m.0*al));O[k+1]=UInt8(min(255,m.1*al));O[k+2]=UInt8(min(255,m.2*al));O[k+3]=P[k+3]}}}}
let z=CGContext(data:&o,width:W,height:H,bitsPerComponent:8,bytesPerRow:W*4,space:cs,bitmapInfo:bi)!
let d=CGImageDestinationCreateWithURL(URL(fileURLWithPath:a[2]) as CFURL,(a[2].hasSuffix("png") ? "public.png":"public.jpeg") as CFString,1,nil)!
CGImageDestinationAddImage(d,z.makeImage()!,[kCGImageDestinationLossyCompressionQuality:0.9] as CFDictionary);CGImageDestinationFinalize(d)
