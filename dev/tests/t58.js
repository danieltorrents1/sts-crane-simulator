const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const d={...devices['iPhone 15 landscape']};delete d.defaultBrowserType;
 const c=await b.newContext({...d,deviceScaleFactor:1});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto('file://'+process.cwd()+'/t2.html');await p.waitForTimeout(1500);
 const r=await p.evaluate(()=>{
  const el=document.getElementById('trkH'),R=el.getBoundingClientRect(),cx=R.left+R.width/2,cy=R.top+R.height/2,out=[];
  const T=(id,x,y,tg)=>new Touch({identifier:id,target:tg||el,clientX:x,clientY:y});
  const fire=(type,tg,changed,touches)=>tg.dispatchEvent(new TouchEvent(type,{bubbles:true,cancelable:true,changedTouches:changed,touches,targetTouches:touches}));
  const st=()=>({h:__ev('ctl.h').toFixed(2),on:el.classList.contains('on')});
  const t1=T(1,cx,cy);fire('touchstart',el,[t1],[t1]);const t1b=T(1,cx,cy-120);fire('touchmove',el,[t1b],[t1b]);out.push(['pushed',st()]);
  // finger-up lost: nothing. Then a tap on the view elsewhere: touches list has only the new finger
  const v=document.getElementById('gl'),t2=T(2,500,150,v);fire('touchstart',v,[t2],[t2]);out.push(['after other touch',st()]);fire('touchend',v,[t2],[]);
  // lost again, then the same stick is grabbed again directly (the case that used to be ignored)
  const t3=T(3,cx,cy);fire('touchstart',el,[t3],[t3]);const t3b=T(3,cx,cy+80);fire('touchmove',el,[t3b],[t3b]);out.push(['regrab',st()]);
  // menu opens while held
  __ev('openSheet()');out.push(['menu',st()]);__ev('closeSheet()');
  const t4=T(4,cx,cy);fire('touchstart',el,[t4],[t4]);fire('touchmove',el,[T(4,cx,cy-60)],[T(4,cx,cy-60)]);fire('touchend',el,[T(4,cx,cy-60)],[]);out.push(['normal release',st()]);
  return out});
 r.forEach(x=>console.log(JSON.stringify(x)));
 // real CDP touches: drag the trolley stick and release
 const tb=await p.locator('#trkT').boundingBox(),x=tb.x+tb.width/2,y=tb.y+tb.height/2;const s=await c.newCDPSession(p);
 await s.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});
 for(let i=1;i<=6;i++)await s.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x,y:y-i*20}]});
 console.log('cdp held',await p.evaluate(()=>__ev('ctl.t').toFixed(2)));
 await s.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
 console.log('cdp released',await p.evaluate(()=>__ev('ctl.t')));
 console.log('errors',errs);await c.close();await b.close()})();
