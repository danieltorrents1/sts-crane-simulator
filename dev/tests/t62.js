// look-around dead zone: a drag that starts beside a stick (a missed grab) must not turn the view; one from the middle does
const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 for(const dev of ['iPhone 16 Pro Max landscape','iPhone 13 Mini landscape','iPhone 16 Pro Max']){
  const d={...devices[dev]};delete d.defaultBrowserType;delete d.hasTouch;delete d.isMobile;
  const c=await b.newContext({...d,deviceScaleFactor:1});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.goto('file://'+process.cwd()+'/t2.html');await p.waitForTimeout(1500);
  const R=await p.evaluate(()=>{const f=id=>{const r=document.getElementById(id).getBoundingClientRect();return [r.left,r.top,r.right,r.bottom]};return {H:f('trkH'),T:f('trkT'),V:f('view')}});
  const mid=(a,b)=>(a+b)/2,cy=mid(R.H[1],R.H[3]);
  const pts={besideH:[R.H[2]+30,cy],aboveH:[mid(R.H[0],R.H[2]),R.H[1]-30],rightOfT:[R.T[0]-40,cy],middle:[mid(R.V[0],R.V[2]),mid(R.V[1],R.V[3])],nearMiddle:[R.H[2]+80,cy]};
  const out={};
  for(const [k,[x,y]] of Object.entries(pts)){
    if(y<R.V[1]+2||y>R.V[3]-2){out[k]='off view';continue}
    await p.evaluate(()=>__ev('look.y=0;look.p=0;cine=null'));
    await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x+60,y+20,{steps:4});await p.mouse.up();
    out[k]=await p.evaluate(()=>__ev('look.y.toFixed(2)'))==='0.00'?'no look':'look';
  }
  // the sticks still drive when grabbed
  const hx=mid(R.H[0],R.H[2]);await p.mouse.move(hx,cy);await p.mouse.down();await p.mouse.move(hx,cy+60,{steps:3});
  out.stick=await p.evaluate(()=>__ev('ctl.h.toFixed(2)'));await p.mouse.up();
  console.log(dev.padEnd(28),JSON.stringify(out),'errors',errs);await c.close()}
 await b.close()})();
