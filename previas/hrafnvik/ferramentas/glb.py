import json,struct,sys,glob
for f in sorted(glob.glob(sys.argv[1]+'/*.glb')):
    b=open(f,'rb').read();n=struct.unpack('<I',b[12:16])[0];j=json.loads(b[20:20+n]);print(f[-40:-34],[ (m.get('name'),m.get('alphaMode'),bool(m.get('normalTexture'))) for m in j['materials']]);ac=j['accessors']
    for i,m in enumerate(j['meshes']):
        for p in m['primitives']:
            a=ac[p['attributes']['POSITION']];print('  ',i,(m.get('name')or'')[:30],'mat',p.get('material'),'v',a['count'],'t',ac[p['indices']]['count']//3 if 'indices' in p else '-',[round(x,2) for x in a['min']],[round(x,2) for x in a['max']],list(p['attributes']))
    print('  nos',[(k.get('name'),k.get('mesh'),k.get('matrix') and 'M',k.get('translation'),k.get('scale')) for k in j['nodes']][:14],'im',[(q.get('mimeType'),j['bufferViews'][q['bufferView']]['byteLength']) for q in j.get('images',[])],j.get('extensionsRequired'))
