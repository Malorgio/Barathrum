import WebKit
import AppKit
let a=CommandLine.arguments,w=Double(a[3])!,h=Double(a[4])!
class N:NSObject,WKNavigationDelegate{
 func webView(_ v:WKWebView,didFinish n:WKNavigation!){DispatchQueue.main.asyncAfter(deadline:.now()+1.5){
  let c=WKSnapshotConfiguration();c.snapshotWidth=NSNumber(value:w)
  v.takeSnapshot(with:c){i,e in guard let i=i,let t=i.tiffRepresentation,let b=NSBitmapImageRep(data:t),let d=b.representation(using:.jpeg,properties:[.compressionFactor:0.9]) else{print("erro",e as Any);exit(1)}
   try! d.write(to:URL(fileURLWithPath:a[2]));print(b.pixelsWide,b.pixelsHigh);exit(0)}}}}
let app=NSApplication.shared;app.setActivationPolicy(.prohibited)
let v=WKWebView(frame:NSRect(x:0,y:0,width:w,height:h)),n=N();v.navigationDelegate=n
let u=URL(fileURLWithPath:a[1]);v.loadFileURL(u,allowingReadAccessTo:URL(fileURLWithPath:"/"));app.run()
