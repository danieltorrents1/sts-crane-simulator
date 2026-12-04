const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const d={...devices['iPhone 16 Pro Max landscape']};delete d.defaultBrowserType;
 const p=await (await b.newContext(d)).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto('file://'+process.cwd()+'/t2.html');await p.waitForTimeout(1500);
 const res=await p.evaluate(()=>{__pause(true);const S=__S,out=[];
   // 1: lower an empty spreader onto a deck stack at full speed (not the target): heavy damage expected
   __ev("S.laden=false;S.landed=false;S.X=S.rows[2].x;S.th=0;S.om=0;S.V=0;S.hv=0;S.L=PV-(DECK+S.rows[2].n*TIER+8);");
   for(let i=0;i<240*8&&!S.landed;i++)__step(1/240,0,-1);
   out.push(['stack drop',JSON.stringify({minor:S.dmg.minor,heavy:S.dmg.heavy}),document.getElementById('msg').textContent]);
   // 2: medium sill hit with a box: leg damage, no topple
   __ev("S.dmg=newDmg();S.laden=true;S.landed=false;S.X=LGX+6.5;S.th=0;S.om=0;S.V=0;S.hv=0;S.L=PV-8;");
   for(let i=0;i<240*6;i++){__step(1/240,__ev("S.X")>__ev("LGX")+3.6?-0.45:0,0)}
   out.push(['sill 1',JSON.stringify({leg:S.dmg.leg.toFixed(2),top:!!S.dmg.top}),document.getElementById('msg').textContent]);
   // 3: full speed into the sill: topple
   __ev("S.dmg=newDmg();S.laden=true;S.landed=false;S.X=LGX+12.5;S.th=0;S.om=0;S.V=0;S.hv=0;S.L=PV-8;");
   for(let i=0;i<240*9&&!S.dmg.top;i++)__step(1/240,-1,0); /* 9 s: the box hangs ~7 m behind the trolley at full acceleration */
   out.push(['sill full',JSON.stringify({leg:S.dmg.leg.toFixed(2),top:S.dmg.top&&S.dmg.top.d}),document.getElementById('msg').textContent]);
   return out});
 console.log(res.map(r=>r.join(' | ')).join('\n'));
 for(const [n,t] of [['t0',0],['t3',3],['t5',5.2],['t9',9],['t14',14]]){
   await p.evaluate(t=>{__ev(`while(S.dmg.top.k<${t})toppleStep(1/60);S.dmg.shake=0`);__look(0.9,0.2);for(let i=0;i<3;i++)__render()},t);
   await p.screenshot({path:`tp_${n}.png`});console.log(n,await p.evaluate(()=>(__S.dmg.top.W.U.a*57.3).toFixed(1)+'deg t='+__S.dmg.top.W.t.toFixed(1)+' over:'+!document.getElementById('over').hidden))}
 console.log('errors',errs);await b.close()})();
