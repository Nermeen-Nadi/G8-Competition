import os,json
base=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','assets','events')
d={f:sorted(x for x in os.listdir(os.path.join(base,f)) if x.lower().endswith(('.jpg','.jpeg','.png','.webp'))) for f in sorted(os.listdir(base)) if os.path.isdir(os.path.join(base,f))}
open(os.path.join(base,'manifest.js'),'w').write('window.PHOTOS='+json.dumps(d,indent=1)+';\n')
print(json.dumps(d,indent=1))
