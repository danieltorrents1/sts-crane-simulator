const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
for(const name of ['iPhone 16 Pro Max landscape','iPhone 16 Pro Max','iPhone 13 Mini landscape','iPhone 13 Mini']){
 const d={...devices[name]};delete d.defaultBrowserType;const tag=name.endsWith('landscape')?'L':'P';
 const c=await b.newContext(d);const pg=await c.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto('file://'+process.cwd()+'/t2.html');await pg.waitForTimeout(1500);
 const cdp=await c.newCDPSession(pg);
 const tap=async sel=>{const bx=await pg.locator(sel).boundingBox();const pt={x:bx.x+bx.width/2,y:bx.y+bx.height/2,id:9};
   await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[pt]});await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await pg.waitForTimeout(150)};
 // put the spreader just above the target so the flippers are easy to see
 await pg.evaluate(()=>{const S=__S;S.X=S.target.x;S.V=0;S.th=0;S.om=0;S.L=__PV-(S.target.top+3)});
 await tap('#flW');await tap('#flL');
 const st1=await pg.evaluate(()=>[__S.fl.W,__S.fl.L,document.getElementById('flW').className,document.getElementById('msg').textContent]);
 await pg.waitForTimeout(800);await pg.screenshot({path:'k_'+tag+'1.png'});
 await tap('#flL');const st2=await pg.evaluate(()=>[__S.fl.W,__S.fl.L]);
 const lay=await pg.evaluate(()=>{const o={};['trkH','lockBtn','flW','flL','trkT','tind','view'].forEach(id=>{const r=document.getElementById(id).getBoundingClientRect();o[id]=[r.left,r.top,r.right,r.bottom].map(Math.round)});o.chips=(r=>[r.left,r.top,r.right,r.bottom].map(Math.round))(document.querySelector('.chips').getBoundingClientRect());o.W=innerWidth;o.H=innerHeight;return o});
 // overlaps between controls
 const ids=['trkH','lockBtn','flW','flL','trkT','chips'];const ov=[];for(let i=0;i<ids.length;i++)for(let j=i+1;j<ids.length;j++){const a=lay[ids[i]],q=lay[ids[j]];if(a[0]<q[2]&&q[0]<a[2]&&a[1]<q[3]&&q[1]<a[3])ov.push(ids[i]+'/'+ids[j])}
 /* the whole HUD with a race on and a message showing: nothing may overlap */
 const top=await pg.evaluate(()=>{__ev("document.getElementById('race').hidden=false;document.getElementById('app').classList.add('racing');note('The lashers were not out. They saw the box land and are coming now. Siren as you leave the ship.','bad',60000);hud(sp())");
   const ids=['menuBtn','smokeBtn','hornBtn','tind','race','msg','trkH','trkT','lockBtn','flW','flL'],b={};ids.forEach(id=>{const r=document.getElementById(id).getBoundingClientRect();b[id]=[r.left,r.top,r.right,r.bottom]});
   {const r=document.querySelector('.chips').getBoundingClientRect();b.chips=[r.left,r.top,r.right,r.bottom]}
   const k=Object.keys(b),o=[];for(let i=0;i<k.length;i++)for(let j=i+1;j<k.length;j++){const p=b[k[i]],q=b[k[j]];if(p[0]<q[2]-1&&q[0]<p[2]-1&&p[1]<q[3]-1&&q[1]<p[3]-1)o.push(k[i]+'/'+k[j])}
   return{hud:o,offscreen:k.filter(x=>b[x][0]<0||b[x][2]>innerWidth||b[x][1]<0||b[x][3]>innerHeight)}});
 console.log(name,JSON.stringify({afterTapBoth:st1,afterTapLSagain:st2,overlaps:ov,raceHud:top}));console.log(JSON.stringify(lay),'errors',errs);
 await c.close()}
await b.close()})();
