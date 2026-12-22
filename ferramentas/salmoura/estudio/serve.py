import http.server,sys,os,urllib.parse
raiz,porta,out=sys.argv[1],int(sys.argv[2]),sys.argv[3]
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k):super().__init__(*a,directory=raiz,**k)
    def log_message(s,*a):pass
    def end_headers(s):s.send_header('Cache-Control','no-store');super().end_headers()
    def do_POST(s):
        n=os.path.basename(urllib.parse.parse_qs(urllib.parse.urlparse(s.path).query)['n'][0]);b=s.rfile.read(int(s.headers['Content-Length']));open(os.path.join(out,n),'wb').write(b);s.send_response(200);s.end_headers()
http.server.ThreadingHTTPServer.request_queue_size=128
http.server.ThreadingHTTPServer(('127.0.0.1',porta),H).serve_forever()
