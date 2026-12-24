// Visor da prévia sem navegador: abre a página no WebKit do sistema, roda um roteiro JS e imprime a resposta.
// No jogo: o 3º argumento é a condição de pronto (ex.: 'window.__v8'), o 4º o limite em segundos, o 5º a pasta das fotos (await foto('nome') no roteiro).
// swiftc -O visor.swift -o /tmp/visor && /tmp/visor http://localhost:8961/previas/inimigos/index.html roteiro.js
import Cocoa
import WebKit
let a = CommandLine.arguments, app = NSApplication.shared
app.setActivationPolicy(.accessory)
final class Olho: NSObject, WKNavigationDelegate { func webViewWebContentProcessDidTerminate(_ v: WKWebView) { print("CAIU: o processo da página fechou"); exit(2) } }
let olho = Olho()
let w = NSWindow(contentRect: NSRect(x: 40, y: 40, width: 1280, height: 720), styleMask: [.titled], backing: .buffered, defer: false)
let pronto = a.count > 3 ? a[3] : "window.pronto", limite = a.count > 4 ? Double(a[4])! : 60, pasta = a.count > 5 ? a[5] : NSTemporaryDirectory()
let conf = WKWebViewConfiguration()
conf.websiteDataStore = .nonPersistent()  // nada fica guardado: os saves de verdade não são tocados
conf.userContentController.addUserScript(WKUserScript(source: "window.__e=window.__e||[];addEventListener('error',e=>__e.push(String(e.message)+' '+(e.filename||'').slice(-40)+':'+e.lineno));addEventListener('unhandledrejection',e=>__e.push(String(e.reason&&e.reason.stack||e.reason)));{const c=console.error;console.error=(...x)=>{__e.push(x.map(y=>String(y&&y.stack||y)).join(' ').slice(0,700));c(...x);};}window.foto=n=>new Promise(r=>{window.__pede=n;const i=setInterval(()=>{if(!window.__pede){clearInterval(i);r();}},60);});", injectionTime: .atDocumentStart, forMainFrameOnly: true))
let v = WKWebView(frame: w.contentView!.bounds, configuration: conf)
v.navigationDelegate = olho; w.contentView!.addSubview(v); w.level = .floating; w.collectionBehavior = [.canJoinAllSpaces, .fullScreenAuxiliary]; w.orderFrontRegardless()  // coberta por outra janela, a página para de desenhar
v.load(URLRequest(url: URL(string: a[1])!))
let js = try! String(contentsOfFile: a[2], encoding: .utf8)
let corpo = "if(location.href!=='about:blank'&&document.body&&!window.__roda){window.__saida=null;window.__roda=(async()=>{for(let i=0;i<\(Int(limite * 10))&&!(\(pronto));i++){await new Promise(r=>setTimeout(r,100));}let r;try{r=await (async()=>{\(js)})();}catch(e){r='ERRO '+e.message+' '+e.stack;}window.__saida=JSON.stringify({r,erros:(window.__e||[]).slice(0,6)});})();}window.__saida"
var tirando = false
Timer.scheduledTimer(withTimeInterval: 0.25, repeats: true) { _ in
  v.evaluateJavaScript("window.__pede||''") { r, _ in
    guard let n = r as? String, !n.isEmpty, !tirando else { return }
    tirando = true
    v.takeSnapshot(with: nil) { im, _ in
      if let t = im?.tiffRepresentation, let b = NSBitmapImageRep(data: t), let j = b.representation(using: .jpeg, properties: [.compressionFactor: 0.88]) { try? j.write(to: URL(fileURLWithPath: pasta + "/" + n + ".jpg")) }
      v.evaluateJavaScript("window.__pede=''") { _, _ in tirando = false }
    }
  }
  v.evaluateJavaScript(corpo) { r, _ in if let x = r as? String { print(x); exit(0) } }
}
DispatchQueue.main.asyncAfter(deadline: .now() + limite) { print("LIMITE"); exit(1) }
app.run()
