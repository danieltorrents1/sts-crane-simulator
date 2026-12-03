"""Write dev/t2.html: the source with local libraries and test hooks (window.__ev runs code inside the game). Tests load it."""
import os
D=os.path.dirname(os.path.abspath(__file__))
s=open(os.path.join(D,'sts-simulator.html'),encoding='utf-8').read()
for a,b in [('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js','three.min.js'),
            ('https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js','libs/qrcode-generator-qrcode.min.js'),
            ('https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.min.js','libs/jsQR.js')]:s=s.replace(a,b)
hooks=("let OBS=[],paused=false;window.__SND=()=>SND;window.__ev=c=>eval(c);window.__soft=v=>softCap(v);window.__S=S;window.__pause=v=>paused=v;"
 "window.__render=()=>render3d(sp(),1/60);window.__look=(y,p)=>{look.y=y;look.p=p};window.__BL=(y,p)=>{BL.y=y;BL.p=p};window.__PV=PV;window.__G=()=>G;"
 "window.__smk=()=>toggleSmoke();window.__smkU=dt=>G.smk.update(dt);window.__smkM=()=>({st:G.smk.M.st,t:G.smk.M.t,tl:G.smk.M.tl});window.__brk=()=>brk;window.__C=C;"
 "window.__lock=()=>toggleLock();window.__ctl=()=>[ctl.t,ctl.h];window.__step=(h,a,b)=>step(h,a,b);window.__obs=()=>OBS;window.__setObs=v=>OBS=v;"
 "window.__flip=k=>toggleFlip(k);window.__rebuild=()=>rebuild();window.__amp=()=>amp();window.__target=()=>setTarget();window.__upd=(dt,p)=>updateSCs(dt,p);"
 "window.__sp=()=>sp();window.__disp=(l,k,c)=>dispatchSC(l,k,c);")
assert s.count('let OBS=[],paused=false;')==1
s=s.replace('let OBS=[],paused=false;',hooks)
open(os.path.join(D,'t2.html'),'w',encoding='utf-8',newline='\n').write('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n'+s)
print('dev/t2.html written')
