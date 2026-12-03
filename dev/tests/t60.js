const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const d={...devices['iPhone 16 Pro Max']};delete d.defaultBrowserType;
 const c=await b.newContext({...d,deviceScaleFactor:1});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto('file://'+process.cwd()+'/t2.html');await p.waitForTimeout(1500);
 const E=s=>p.evaluate(s=>__ev(s),s);
 await E(`__pause(true);var H=1/240;window.run=(secs,cT,cH,until)=>{for(let i=0;i<secs*240;i++){step(H,cT,cH);const q=sp();crewStep(H,q);if(until&&until())return +(i*H).toFixed(2)}return null};
  window.setup=(dm,how)=>{mode='dis';newScene();const T=S.target;S.landed=true;S.lp='pick';S.xl=T.x;S.yl=T.top;S.X=T.x;S.cyc.start=S.t;paused=false;toggleLock();horn();paused=true;
   S.landed=false;S.X=SX;S.V=0;S.th=0;S.om=0;S.L=PV-(STH+TIER+(how==='hard'?4:10));S.hv=0;run(8,0,0);if(how!=='hard')S.boxDmg=dm;
   const tl=how==='hard'?run(10,0,-1,()=>S.landed):run(20,0,-1,()=>S.landed);return {tl,dmg:S.boxDmg,msg:document.getElementById('msg').textContent}}`);
 for(const [dm,how] of [[0,''],[1,''],[2,''],[0,'hard']]){
   const r=JSON.parse(JSON.stringify(await E(`setup(${dm},'${how}')`)));
   if(how==='hard'){await E(`S.hv=0`)}
   const seen={};await E(`window.SEEN={};`);
   const tc=await E(`run(40,0,0,()=>{const F=CR.P[1].cur;if(F)SEEN[F.k]=1;return CR.st==='clear'})`);
   r.clear=tc;r.seen=Object.keys(await E('SEEN')).join(',');r.tagged=await E('S.tagged');r.rep=await E('S.cyc.rep&&+S.cyc.rep.toFixed(1)');r.hud=await E('crewMsg()');r.reports=await E('S.reports');
   console.log(dm,how,JSON.stringify(r));
 }





 console.log('knock',await E(`mode='dis';newScene();{const T=S.target;S.landed=true;S.lp='pick';S.xl=T.x;S.yl=T.top;S.X=T.x;paused=false;toggleLock();paused=true}const a=S.boxDmg;impact({n:'the row 3 stack',x0:0,x1:1,top:9},1.2,1);const b1=S.boxDmg;impact({n:'the row 3 stack',x0:0,x1:1,top:9},1.8,1);JSON.stringify([a,b1,S.boxDmg])`));
 // screenshots
 await E(`setup(2,'')`);
 await p.evaluate(()=>{const g=document.getElementById('gl');document.querySelectorAll('body *').forEach(e=>{if(e!==g&&!e.contains(g))e.style.visibility='hidden'})});
 const drone=async(nm,cx,cy,cz,lx,ly,lz)=>{await E(`render3d(sp(),0.016);G.cam.position.set(${cx},${cy},${cz});G.cam.rotation.set(0,0,0);G.cam.lookAt(${lx},${ly},${lz});G.cam.updateMatrixWorld();G.scn.draw(G.cam)`);await p.screenshot({path:nm})};
 const at=k=>E(`run(30,0,0,()=>CR.P[1].cur&&CR.P[1].cur.k==='${k}'&&CR.P[1].cur.e>0.6)`);
 const cam=[-20.6,2.4,7.6,-23.6,1.5,3.6];
 for(const k of ['look','photo','shake','write','tag']){await at(k);if(k==='photo')await E(`run(0.25,0,0)`);if(k==='tag')await E(`run(0.4,0,0)`);await drone('fm_'+k+'.png',...cam)}
 await E(`run(3,0,0)`);await drone('fm_after.png',-20.5,4.5,6.5,-24.3,2.2,3.8);
 console.log('errors',errs);await c.close();await b.close()})();
