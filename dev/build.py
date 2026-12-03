"""Build the published app (../index.html) from the source (sts-simulator.html) and bump the offline cache version.

Run from anywhere:  python dev/build.py
three.js and the two QR libraries are inlined so the app works with no signal once installed.
"""
import os,re
D=os.path.dirname(os.path.abspath(__file__));ROOT=os.path.dirname(D)
P=lambda *a:os.path.join(*a)
cur=open(P(ROOT,'index.html'),encoding='utf-8').read()          # the shipped page: its <head> and service-worker tail are kept
body='\n'.join(open(P(D,'sts-simulator.html'),encoding='utf-8').read().split('\n')[2:])
tag='<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>'
assert body.count(tag)==1
body=body.replace(tag,'<script>/* three.js r128, MIT licence, https://threejs.org */\n'+open(P(D,'three.min.js'),encoding='utf-8').read()+'\n</script>')
for url,f,lic in [('https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js','qrcode-generator-qrcode.min.js','qrcode-generator 1.4.4, MIT licence, Kazuhiko Arase'),
                  ('https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.min.js','jsQR.js','jsQR 1.4.0, Apache 2.0 licence, Cosmo Wolfe')]:
  t='<script defer src="'+url+'"></script>'
  if t in body:body=body.replace(t,'<script>/* '+lic+' */\n'+open(P(D,'libs',f),encoding='utf-8').read().replace('</script','<\\/script')+'\n</script>')
body=body.replace('</style>\n','</style>\n</head>\n<body>\n',1)
head=cur[:cur.index('<link rel="preconnect" href="https://fonts.googleapis.com">')]
tail=cur[cur.index("<script>if('serviceWorker' in navigator"):]
out=head+body.rstrip('\n')+'\n'+tail
open(P(ROOT,'index.html'),'w',encoding='utf-8',newline='\n').write(out)
sw=open(P(ROOT,'sw.js'),encoding='utf-8').read();n=int(re.search(r"sts-v(\d+)",sw).group(1))+1
open(P(ROOT,'sw.js'),'w',encoding='utf-8',newline='\n').write(re.sub(r"sts-v\d+",'sts-v%d'%n,sw,count=1))
print('index.html built (%d bytes), offline cache now sts-v%d'%(len(out),n))
