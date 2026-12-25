/* keeps the simulator working with no signal: the page, the icons and the pictures (one file, A) are cached on first visit, the
   page is refreshed from the network whenever there is one, and the pictures and fonts are kept once fetched. The page and its
   pictures belong together: a page that asks for other pictures than A is played but not kept, and an update of which one of the
   two doesn't arrive isn't installed: the version before stays, whole */
const V='sts-v71';
const A='assets-b8211538.bin';
const CORE=['manifest.webmanifest','apple-touch-icon.png','icon-192.png','icon-512.png'];
const own=async r=>(await r.clone().text()).includes(A);
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(async c=>{
  const p=await fetch(new Request('./',{cache:'reload'}));if(!p.ok||!await own(p))throw new Error('not this page');   /* past the web's own cache, which may still have the page before */
  const m=await caches.match(A);if(m)await c.put(A,m);else await c.add(A);
  await c.put('index.html',p.clone());await c.put('./',p);await Promise.all(CORE.map(u=>c.add(u).catch(()=>{})))}).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin===location.origin&&/\/assets-\w+\.bin$/.test(u.pathname)){   /* never changes under its name */
    e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res})));
  }else if(u.origin===location.origin){
    const page=r.mode==='navigate'||/(\/|\.html)$/.test(u.pathname),kept=()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(page?caches.match('index.html'):undefined)),
      net=fetch(r).then(async res=>{if(res.ok){const cp=res.clone();if(!page||await own(cp))e.waitUntil(caches.open(V).then(c=>c.put(r,cp)).catch(()=>{}))}return res});   /* own() reads a page to its end: one that is cut off half way would load for ever */
    e.waitUntil(net.catch(()=>{}));
    e.respondWith(new Promise((ok,no)=>{   /* the page we have kept, when the network has nothing to say, an error, half a page, or not a whole one within 4 seconds (a bar of signal between the stacks) */
      const w=page?setTimeout(()=>kept().then(m=>m&&ok(m)),4000):0;
      net.then(v=>{clearTimeout(w);if(v.ok||!page)ok(v);else kept().then(m=>ok(m||v))},x=>{clearTimeout(w);kept().then(m=>m?ok(m):no(x))})}));
  }else if(/(^|\.)fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){
    e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));return res})));
  }
});
