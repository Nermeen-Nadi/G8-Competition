import os,json
try:
    from PIL import Image,ImageOps
except ImportError:
    Image=None
base=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','assets','events')
d={}
for f in sorted(os.listdir(base)):
    p=os.path.join(base,f)
    if not os.path.isdir(p):continue
    d[f]=sorted(x for x in os.listdir(p) if x.lower().endswith(('.jpg','.jpeg','.png','.webp')))
    if Image:  # small preview copies in thumbs/ (created only when missing)
        os.makedirs(os.path.join(p,'thumbs'),exist_ok=True)
        for x in d[f]:
            t=os.path.join(p,'thumbs',x)
            if not os.path.exists(t):
                im=ImageOps.exif_transpose(Image.open(os.path.join(p,x))).convert('RGB');im.thumbnail((360,360));im.save(t,quality=76)
open(os.path.join(base,'manifest.js'),'w').write('window.PHOTOS='+json.dumps(d,indent=1)+';\n')
print({k:len(v) for k,v in d.items()})
