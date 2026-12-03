const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const d={...devices['iPhone 16 Pro Max']};delete d.defaultBrowserType;
 const c=await b.newContext({...d,deviceScaleFactor:1});const p=await c.newPage();
 const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/GL Driver|GPU stall/.test(m.text()))errs.push(m.text())});
 await p.goto('file://'+process.cwd()+'/t2.html');await p.waitForTimeout(1500);
 const E=s=>p.evaluate(s=>__ev(s),s);
 await E(`__pause(true);var H=1/240;window.TL=()=>{paused=false;toggleLock();paused=true};window.run=(secs,cT,cH,until)=>{for(let i=0;i<secs*240;i++){step(H,cT,cH);const q=sp();crewStep(H,q);updateSCs(H,q);if(until&&until())return +(i*H).toFixed(2)}return null};
  window.cyc=(fast,liftEarly)=>{newScene();const T=S.target;S.landed=true;S.lp='pick';S.xl=T.x;S.yl=T.top;S.X=T.x;S.cyc.start=S.t;TL();
   const ph=S.phase,c0=S.cones.join('');
   S.landed=false;S.X=SX;S.V=0;S.th=0;S.om=0;S.L=PV-(STH+TIER+(fast?0.3:12));S.hv=0;if(!fast)run(6,0,0);
   const st0=CR.st,tl=run(20,0,-1,()=>S.landed);const land={tl,st:CR.st,msg:document.getElementById('msg').textContent};
   let r={ph,c0,st0,land};
   if(liftEarly){run(30,0,0,()=>CR.st==='work');run(1.5,0,0);r.workSt=CR.st;r.cones=S.cones.join('');run(1,0,1);r.after={st:CR.st,unsafe:S.unsafe,msg:document.getElementById('msg').textContent};
     run(4,0,-1,()=>S.landed);r.relanded=S.landed&&S.lp;}
   const tc=run(40,0,0,()=>CR.st==='clear');r.clear={tc,cones:S.cones.join(''),phase:S.phase,tgt:S.target.name,lw:+(S.cyc.lw||0).toFixed(1),msg:document.getElementById('msg').textContent,tind:document.getElementById('tind').textContent};
   run(4,0,1);run(12,-1,0,()=>S.X<S.target.x+0.05);S.V=0;S.th=0;S.om=0;run(20,0,-1,()=>S.landed);r.place={landed:S.landed,lp:S.lp,phase:S.phase};TL();
   run(15,0,0,()=>CR.st==='in');r.end={st:CR.st,moves:S.moves.length,X:+S.X.toFixed(2),tx:S.target.x,last:S.last&&{lw:+S.last.lw.toFixed(1),unsafe:S.last.unsafe},coach:document.getElementById('coach').textContent.slice(0,90)};return JSON.stringify(r)}`);
 for(const [m,h,l] of [['dis',0,0],['tier',0,0],['dis',0,1],['load',0,0]]){
   await E(`mode='${m}'`);console.log(m,h?'fast':'',l?'liftEarly':'',await E(`cyc(${JSON.stringify(h)},${l})`))}
 // lasher reaction times: share of each mood and its range; a race draws the same on both phones
 console.log('moods',await E(`(()=>{const P={i:0},n={'':[],tea:[],phone:[]};for(let i=0;i<4000;i++){const t=lashMood(P);n[P.why].push(t)}
   const f=a=>a.length?(a.length/40).toFixed(0)+'% '+Math.min(...a).toFixed(1)+'-'+Math.max(...a).toFixed(1)+' s':'-';return 'watching '+f(n[''])+' · tea '+f(n.tea)+' · phone '+f(n.phone)})()`));
 console.log('race same',await E(`(()=>{const o=NET.race;NET.race={seed:12345};const a=[0,1,2,3].map(lashRand).join();const b=[0,1,2,3].map(lashRand).join();S.moves.push({});const c=[0,1,2,3].map(lashRand).join();S.moves.pop();NET.race=o;return [a===b,a!==c]})()`));
 console.log('late note',await E(`(()=>{for(let k=0;k<40;k++){mode='dis';newScene();const T=S.target;S.landed=true;S.lp='pick';S.xl=T.x;S.yl=T.top;S.X=T.x;TL();S.landed=false;S.X=SX;S.V=0;S.th=0;S.om=0;S.L=PV-(STH+TIER+3);S.hv=0;run(10,0,-1,()=>S.landed);
   const t=run(20,0,0,()=>CR.late);if(t!=null)return [k,t,document.getElementById('msg').textContent,crewMsg()].join(' | ')}return 'none in 40'})()`));
 console.log('waits',await E(`(()=>{const w=[];for(let k=0;k<12;k++){mode='dis';const r=JSON.parse(cyc(0,0));w.push(r.clear.lw)}return w.join(' ')})()`));
 // screenshots: discharge, lashers at work
 await E(`mode='dis';newScene();$('toast').hidden=true;{const T=S.target;S.landed=true;S.lp='pick';S.xl=T.x;S.yl=T.top;S.X=T.x;TL()}S.landed=false;S.X=SX;S.V=0;S.th=0;S.om=0;S.L=PV-(STH+TIER+10);run(6,0,0);run(20,0,-1,()=>S.landed);run(3.4,0,0);S.X=SX-3;render3d(sp(),0.016);hud(sp())`);
 await p.screenshot({path:'ls_cab.png'});
 const drone=async(nm,cx,cy,cz,lx,ly,lz)=>{await E(`G.cam.position.set(${cx},${cy},${cz});G.cam.rotation.set(0,0,0);G.cam.lookAt(${lx},${ly},${lz});G.cam.updateMatrixWorld();G.scn.draw(G.cam)`);await p.screenshot({path:nm})};
 await p.evaluate(()=>{const g=document.getElementById('gl');document.querySelectorAll('body *').forEach(e=>{if(e!==g&&!e.contains(g))e.style.visibility='hidden'})});
 await drone('ls_d1.png',-14,9,-17,-25.5,1.5,-3);
 await drone('ls_d2.png',-19,4,-14,-25,1.2,-6.5);
 await E(`run(5,0,0);render3d(sp(),0.016)`);await drone('ls_d3.png',-14,9,17,-25.5,1.5,3);
 console.log('errors',errs);await c.close();await b.close()})();
