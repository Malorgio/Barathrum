import json,glob,sys
d={f.split('/')[-1][:-5]:json.load(open(f)) for f in sorted(glob.glob(sys.argv[1]+'/s/*.json'))}
for n,v in d.items():
    if n[0]=='h':v['barba']=1
    for k in('min','max','pele'):v[k]=[round(x,5) for x in v[k]]
    v['pescoco']={'c':[-.003,-.132,-.041],'r':.063} if n[0]=='h' else {'c':[0,-.132,-.02],'r':.053}
d.pop('l3',None)
json.dump(d,open(sys.argv[2]+'/rostos.json','w'),separators=(',',':'),sort_keys=True)
