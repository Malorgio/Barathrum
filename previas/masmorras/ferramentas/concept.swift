// Calcula o concept da cripta na placa de vídeo, fora do navegador.
// swiftc -O previas/masmorras/ferramentas/concept.swift -o /tmp/concept && /tmp/concept saida.jpg largura altura amostras [cam=x,y,z,ax,ay,az] [fov=.8] [exp=1.5] [liso=6]
// Trabalha em faixas curtas, para não travar a tela. Rode na raiz do repositório.
import Metal
import Foundation
import ImageIO
import CoreGraphics
let a=CommandLine.arguments
guard a.count>4,let W=Int(a[2]),let H=Int(a[3]),let N=Int(a[4]) else{print("uso: concept saida.jpg largura altura amostras");exit(1)}
func op(_ k:String,_ d:String)->String{a.first{$0.hasPrefix(k+"=")}.map{String($0.dropFirst(k.count+1))} ?? d}
let cam=op("cam","-12.1,2.05,-1.35,4,2.35,0.15").split(separator:",").map{Float($0)!}
struct Q{var W,H,S,y0:UInt32;var cam,alvo:SIMD4<Float>;var fov,exp,a,b:Float}
var q=Q(W:UInt32(W),H:UInt32(H),S:0,y0:0,cam:[cam[0],cam[1],cam[2],0],alvo:[cam[3],cam[4],cam[5],0],fov:Float(op("fov",".8"))!,exp:Float(op("exp","1.5"))!,a:Float(op("liso","6"))!,b:0)
let dev=MTLCreateSystemDefaultDevice()!,fila=dev.makeCommandQueue()!
let raiz="previas/masmorras/ferramentas/concept.metal"
let lib:MTLLibrary
do{lib=try dev.makeLibrary(source:String(contentsOfFile:raiz,encoding:.utf8),options:nil)}catch{print(error);exit(2)}
let traca=try dev.makeComputePipelineState(function:lib.makeFunction(name:"traca")!),revela=try dev.makeComputePipelineState(function:lib.makeFunction(name:"revela")!)
let nomes=["ilha/old_stone_wall-c","ilha/old_stone_wall-n","ilha/castle_wall_slates-c","ilha/castle_wall_slates-n","aurelia-nova/sandstone_blocks_05_c","aurelia-nova/sandstone_blocks_05_n","aurelia-nova/monastery_stone_floor_c","aurelia-nova/monastery_stone_floor_n","aurelia-nova/weathered_brown_planks_c","ferrugal-nova/pedra-c"]
let rgb=CGColorSpace(name:CGColorSpace.sRGB)!
let tx:[MTLTexture]=nomes.map{n in
  let s=CGImageSourceCreateWithURL(URL(fileURLWithPath:"assets/"+n+".jpg") as CFURL,nil)!,i=CGImageSourceCreateImageAtIndex(s,0,nil)!,w=i.width,h=i.height
  var b=[UInt8](repeating:0,count:w*h*4)
  let c=CGContext(data:&b,width:w,height:h,bitsPerComponent:8,bytesPerRow:w*4,space:i.colorSpace ?? rgb,bitmapInfo:CGImageAlphaInfo.premultipliedLast.rawValue)!
  c.draw(i,in:CGRect(x:0,y:0,width:w,height:h));let d=MTLTextureDescriptor.texture2DDescriptor(pixelFormat:.rgba8Unorm,width:w,height:h,mipmapped:false)
  let t=dev.makeTexture(descriptor:d)!;t.replace(region:MTLRegionMake2D(0,0,w,h),mipmapLevel:0,withBytes:c.data!,bytesPerRow:w*4);return t}
let d3=MTLTextureDescriptor();d3.textureType = .type3D;d3.pixelFormat = .r8Unorm;d3.width=32;d3.height=32;d3.depth=32
let tn=dev.makeTexture(descriptor:d3)!;var r:UInt64=7;let ru=(0..<32768).map{_->UInt8 in r=r&*6364136223846793005&+1442695040888963407;return UInt8(truncatingIfNeeded:r>>40)}
tn.replace(region:MTLRegionMake3D(0,0,0,32,32,32),mipmapLevel:0,slice:0,withBytes:ru,bytesPerRow:32,bytesPerImage:1024)
let A=dev.makeBuffer(length:W*H*16,options:.storageModeShared)!,O=dev.makeBuffer(length:W*H*4,options:.storageModeShared)!
memset(A.contents(),0,W*H*16)
func manda(_ p:MTLComputePipelineState,_ h:Int)->Double{
  let c=fila.makeCommandBuffer()!,e=c.makeComputeCommandEncoder()!;e.setComputePipelineState(p);e.setBuffer(A,offset:0,index:0);e.setBytes(&q,length:MemoryLayout<Q>.stride,index:1);e.setBuffer(O,offset:0,index:2)
  if p===traca{e.setTextures(tx,range:0..<10);e.setTexture(tn,index:10)}
  e.dispatchThreads(MTLSize(width:W,height:h,depth:1),threadsPerThreadgroup:MTLSize(width:8,height:8,depth:1));e.endEncoding();c.commit();c.waitUntilCompleted()
  if let x=c.error{print("a placa recusou:",x);exit(3)};return c.gpuEndTime-c.gpuStartTime}
var h=4,pior=0.0;let t0=Date()
for s in 0..<N{q.S=UInt32(s);var y=0;while y<H{let k=min(h,H-y);q.y0=UInt32(y);let t=manda(traca,k);pior=max(pior,t);y+=k;if t>0.03{h=max(1,Int(Double(h)*0.02/t))}else if t<0.015&&k==h{h+=max(1,h/4)}}}
_=manda(revela,H)
let ctx=CGContext(data:O.contents(),width:W,height:H,bitsPerComponent:8,bytesPerRow:W*4,space:rgb,bitmapInfo:CGImageAlphaInfo.noneSkipLast.rawValue)!
let dst=CGImageDestinationCreateWithURL(URL(fileURLWithPath:a[1]) as CFURL,"public.jpeg" as CFString,1,nil)!
CGImageDestinationAddImage(dst,ctx.makeImage()!,[kCGImageDestinationLossyCompressionQuality:0.93] as CFDictionary);CGImageDestinationFinalize(dst)
print(String(format:"%d amostras em %.1f s; faixa mais longa %.0f ms",N,Date().timeIntervalSince(t0),pior*1000))
