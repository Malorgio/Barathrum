// monta o laço do título: planos escolhidos, fusão entre eles e do último para o primeiro, sem som
import AVFoundation
import CoreImage
let a=CommandLine.arguments, F=60.0 // fusão em quadros
// começo, fim (quadros), exposição
let S:[(Int,Int,Double)]=[(0,420,1.0),(420,750,0.70),(750,1140,0.92),(1140,1620,1.0),(1935,2130,1.05),(2130,2460,0.62)]
let W=1920,H=1080,fps:Int32=30
let ctx=CIContext(options:[.workingColorSpace:CGColorSpace(name:CGColorSpace.sRGB)!])
class Leitor{let r:AVAssetReader,o:AVAssetReaderTrackOutput;let e:Double
 init(_ s:(Int,Int,Double)){let as_=AVURLAsset(url:URL(fileURLWithPath:a[1]));r=try! AVAssetReader(asset:as_);o=AVAssetReaderTrackOutput(track:as_.tracks(withMediaType:.video)[0],outputSettings:[kCVPixelBufferPixelFormatTypeKey as String:kCVPixelFormatType_32BGRA]);r.add(o);r.timeRange=CMTimeRange(start:CMTime(value:Int64(s.0),timescale:fps),end:CMTime(value:Int64(s.1),timescale:fps));r.startReading();e=s.2}
 var ult:CIImage?=nil
 func prox()->CIImage{if let s=o.copyNextSampleBuffer(),let b=CMSampleBufferGetImageBuffer(s){let i=CIImage(cvPixelBuffer:b);ult=e==1 ? i:i.applyingFilter("CIColorMatrix",parameters:["inputRVector":CIVector(x:e,y:0,z:0,w:0),"inputGVector":CIVector(x:0,y:e,z:0,w:0),"inputBVector":CIVector(x:0,y:0,z:e,w:0)])};return ult!}}
let out=URL(fileURLWithPath:a[2]);try? FileManager.default.removeItem(at:out)
let w=try! AVAssetWriter(outputURL:out,fileType:.mp4);w.shouldOptimizeForNetworkUse=true
let inp=AVAssetWriterInput(mediaType:.video,outputSettings:[AVVideoCodecKey:AVVideoCodecType.h264,AVVideoWidthKey:W,AVVideoHeightKey:H,AVVideoCompressionPropertiesKey:[AVVideoAverageBitRateKey:Int(a[3])!,AVVideoProfileLevelKey:AVVideoProfileLevelH264HighAutoLevel,AVVideoMaxKeyFrameIntervalKey:90]])
let ad=AVAssetWriterInputPixelBufferAdaptor(assetWriterInput:inp,sourcePixelBufferAttributes:[kCVPixelBufferPixelFormatTypeKey as String:kCVPixelFormatType_32BGRA,kCVPixelBufferWidthKey as String:W,kCVPixelBufferHeightKey as String:H]);w.add(inp);w.startWriting();w.startSession(atSourceTime:.zero)
var n=0
func poe(_ i:CIImage){while !inp.isReadyForMoreMediaData{usleep(1000)};var pb:CVPixelBuffer?;CVPixelBufferPoolCreatePixelBuffer(nil,ad.pixelBufferPool!,&pb);ctx.render(i,to:pb!,bounds:CGRect(x:0,y:0,width:W,height:H),colorSpace:CGColorSpace(name:CGColorSpace.sRGB)!);ad.append(pb!,withPresentationTime:CMTime(value:Int64(n),timescale:fps));n+=1}
let f=Int(F)
var L=Leitor(S[0]);for _ in 0..<f{_=L.prox()} // o começo do primeiro plano entra só na fusão do fim
for k in 0..<S.count{autoreleasepool{let livres=S[k].1-S[k].0-2*f
 for _ in 0..<livres{autoreleasepool{poe(L.prox())}}
 let N=Leitor(S[(k+1)%S.count])
 for j in 0..<f{autoreleasepool{var t=(Double(j)+1)/(F+1);t=t*t*(3-2*t);let A=L.prox(),B=N.prox();poe(A.applyingFilter("CIDissolveTransition",parameters:["inputTargetImage":B,"inputTime":t]))}}
 L=N}}
inp.markAsFinished();let g=DispatchGroup();g.enter();w.finishWriting{g.leave()};g.wait();print(n,w.status.rawValue,w.error as Any)
