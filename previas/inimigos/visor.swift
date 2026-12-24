// Visor da prévia sem navegador: abre a página no WebKit do sistema, roda um roteiro JS e imprime a resposta.
// swiftc -O visor.swift -o /tmp/visor && /tmp/visor http://localhost:8961/previas/inimigos/index.html roteiro.js
import Cocoa
import WebKit
let a = CommandLine.arguments, app = NSApplication.shared
app.setActivationPolicy(.accessory)
let w = NSWindow(contentRect: NSRect(x: 40, y: 40, width: 1280, height: 720), styleMask: [.titled], backing: .buffered, defer: false)
let v = WKWebView(frame: w.contentView!.bounds, configuration: WKWebViewConfiguration())
w.contentView!.addSubview(v); w.orderFrontRegardless()
v.load(URLRequest(url: URL(string: a[1])!))
let js = try! String(contentsOfFile: a[2], encoding: .utf8)
let corpo = "for(let i=0;i<600&&!window.pronto;i++){if(window.__e&&__e.length&&i>12)break;await new Promise(r=>setTimeout(r,100));}let r;try{r=await (async()=>{\(js)})();}catch(e){r='ERRO '+e.message+' '+e.stack;}return JSON.stringify({r,erros:(window.__e||[]).slice(0,6)});"
DispatchQueue.main.asyncAfter(deadline: .now() + 0.6) {
  v.callAsyncJavaScript(corpo, arguments: [:], in: nil, in: .page) { r in
    switch r { case .success(let x): print(x); case .failure(let e): print("FALHA \(e)") }
    exit(0)
  }
}
DispatchQueue.main.asyncAfter(deadline: .now() + 110) { print("LIMITE"); exit(1) }
app.run()
