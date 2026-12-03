const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const p=await b.newPage({viewport:{width:700,height:400}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto('file://'+process.cwd()+'/t2.html');await p.waitForTimeout(1200);
 const res=await p.evaluate(()=>{
  __pause(true);__ev('WIND=0'); /* the landing geometry, without the wind */
  const S=__S,H=1/240,TY=__PV,TIER=2.59,DECK=__ev('DECK'),HW=1.22,k=10;
  const scene=(heights,laden,tgtN,px,bottomAbove,flips)=>{
    S.rows.forEach((r,i)=>r.n=3);Object.entries(heights).forEach(([i,n])=>S.rows[+i].n=n);
    const x=S.rows[k].x;S.laden=laden;S.landed=false;S.phase=laden?'place':'pick';S.src=S.rows[k];
    S.target={x,top:DECK+tgtN*TIER,name:'test',tol:0.05,snap:true};S.fl.W=false;S.fl.L=false;__rebuild();
    const y=S.target.top+bottomAbove+(laden?TIER:0);S.X=x+px;S.V=0;S.hv=0;S.th=0;S.om=0;S.L=TY-y;
    S.cyc={start:0,bumps:0,contacts:0,pick:null,place:null,samp:[],ns:0};S.sideT=S.restT=S.lastBump=S.lastContact=-9;
    S.fa={W:0,L:0};S.fdef={W:0,L:0};(flips||[]).forEach(f=>{S.fl[f]=true;S.fa[f]=1});return x};
  const drive=(x,plan,secs)=>{let t=0,touched=null;for(let i=0;i<secs*240;i++){const [a,c]=plan(t);__step(H,a,c);t+=H;if(touched==null&&S.t-S.sideT<H*1.5)touched=t;if(S.landed)break}
    const rec=S.cyc.pick||S.cyc.place;return{landed:S.landed,offset_cm:rec?+(rec.off*100).toFixed(1):null,sidewaysAtLanding_mps:rec?+rec.vx.toFixed(3):null,contacts:S.cyc.contacts,bumps:S.cyc.bumps,firstTouch_s:touched&&+touched.toFixed(2),msg:document.getElementById('msg').textContent}};
  const out={};
  // E1 empty spreader butts gently against the taller landside stack, then lowers and slides down it
  let x=scene({[k-1]:4},false,3,0.5,1.0);
  out.E1_buttThenSlide=drive(x,t=>{const touching=S.t-S.sideT<0.05;return[touching?-0.05:-0.08,touching||t>6?-0.2:0]},25);
  // E2 same wall, hit at speed
  x=scene({[k-1]:4},false,3,2.5,1.0);
  out.E2_hardHit=drive(x,t=>[t<3?-1:0,0],5);
  // E3 working along a tier: waterside row already lower, landside row same height; waterside flippers down
  x=scene({[k]:4,[k-1]:4,[k+1]:3},false,4,0.6,0.2,['W']);
  out.E3_flippersOnBoxThenLand=drive(x,t=>{const touching=S.t-S.sideT<0.05;return[touching?-0.03:-0.08,touching||t>8?-0.2:0]},25);
  // E4 flipper gather: lowering straight down N cm off with the waterside flippers down
  for(const off of [0.08,0.15]){x=scene({[k]:4,[k-1]:4,[k+1]:3},false,4,-off,1.0,['W']);out['E4_flippers_'+off*100+'cm_off']=drive(x,()=>[0,-0.3],20);}
  x=scene({[k]:4,[k-1]:4,[k+1]:3},false,4,-0.2,1.0,['W']);out.E4_flippers_20cm_off_outsideGather=drive(x,()=>[0,-0.3],8);
  // E4b no flippers: 4 cm off lands (twistlock cones), 8 cm off misses the castings
  x=scene({[k]:4,[k-1]:4,[k+1]:3},false,4,-0.04,1.0,[]);out.E4b_noFlippers_4cm=drive(x,()=>[0,-0.3],20);
  x=scene({[k]:4,[k-1]:4,[k+1]:3},false,4,-0.08,1.0,[]);out.E4b_noFlippers_8cm=drive(x,()=>[0,-0.3],8);
  // E4c both pairs down, 12 cm off the other way: landside flippers gather it
  x=scene({[k]:4,[k-1]:2,[k+1]:2},false,4,0.12,1.0,['W','L']);out.E4c_bothFlippers_12cm_waterside=drive(x,()=>[0,-0.3],20);
  // E5 flipper over the box top (30 cm off) lands on it
  x=scene({[k]:4,[k-1]:4,[k+1]:3},false,4,-0.3,1.0,['W']);
  out.E5_flipperOnTop=drive(x,()=>[0,-0.3],8);
  // E6 landside flipper with a same-height landside neighbour: refused or lands on it
  x=scene({[k]:4,[k-1]:4,[k+1]:3},false,4,0,1.0,['L']);
  out.E6_LSflipperOverSameHeightRow=drive(x,()=>[0,-0.3],8);
  // E7 placing a box: butt it against the taller stack next door, slide it down
  x=scene({[k]:2,[k-1]:3,[k+1]:2},true,2,0.5,1.0);
  out.E7_boxButtThenSlide=drive(x,t=>{const touching=S.t-S.sideT<0.05;return[touching?-0.05:-0.08,touching||t>6?-0.2:0]},25);
  return out;
 });
 console.log(JSON.stringify(res,null,1));console.log('errors',errs);await b.close()})();
