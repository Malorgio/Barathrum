import sys,json,os,time
T='/private/tmp/claude-501/s/619387772200/scratchpad/ti/'
src=open(sys.argv[1]).read().strip();lim=float(sys.argv[2])*.3 if len(sys.argv)>2 else 80
i='Q%d'%time.time_ns()
js='(async()=>{let v;try{v=await eval(%s);}catch(e){v="ERRO "+e.message+" "+(e.stack||"").slice(0,300);}return "%s|"+v;})()'%(json.dumps(src),i)
for f in('done',):
    try:os.remove(T+f)
    except OSError:pass
open(T+'cmd.tmp','w').write(js);os.rename(T+'cmd.tmp',T+'cmd.js')
t=time.time()
while time.time()-t<lim:
    if os.path.exists(T+'done'):
        try:o=open(T+'out.txt').read()
        except OSError:o=''
        if o.startswith(i+'|'):sys.stdout.write(o[len(i)+1:]);sys.exit()
    time.sleep(.1)
print('TIMEOUT')
