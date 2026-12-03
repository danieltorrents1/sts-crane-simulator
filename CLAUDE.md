# STS crane simulator: session brief

STS Crane Simulator: iPhone game (landscape, offline web app) simulating a ZPMC ship-to-shore container crane with no anti-sway: swing control, landings, twistlock stand with lashers, damage, structural collapse, two-phone LAN race.
Live: https://danieltorrents1.github.io/sts-crane-simulator/ (GitHub Pages, root of `main`).
This brief loads every session and should be enough to start work without reading the 200 KB source. History: `CHANGELOG.md`.

## State (rewrite on every change)
- Live: **sts-v42**: tier off goes road to river (row 1 by the quay first, out to row 19, then the next tier down). v41: lashers come out the moment the box lands on the stand. v38: 62 GL draws a frame (was 213).
- Next: nothing queued. Not done from the fps review (measured, smaller): hoist ropes as one instanced mesh, 4-tap shadow filter, shadow map redrawn only when a caster moves, a 60 fps cap for 120 Hz screens (owner to decide: smoother vs cooler).

## Owner's rules
- Realistic to how the job is really done on a ZPMC STS crane (ZPMC manual values, Bromma spreader specs). Ask when unsure what the real job does.
- No settings screens or options.
- Hoist stick: pull back = hoist (up), push = lower. Trolley stick: push = out (towards the ship). Trolley stops in ~3 s (`C.tdt`).
- Hoist on the LEFT, long travel (trolley) on the RIGHT, as at the owner's port. Never swap them (ISO 7752-5 puts hoist right; owner said no, 2026-12-03).
- Personal photos: never put the original in the repo. Stylise it outside the project (low-poly), paint out names, logos, badges and numbers, embed only the derived art with no metadata (`CAB_PHOTO`).
- The HUD must be neat and professional: nothing overlaps on any iPhone, either orientation (t20 checks the smallest and largest phones).
- Publish every update: build, test, push to `main`, confirm it's live.
- It's a simulator, never a trainer: no "trainer", "training", "practise" or "drill" in names or player-facing text (renamed in v33).
- No siren or horn button to call the lashers (owner: "so annoying", removed 2026-12-04). They come out of the hut as soon as the box lands on the stand, every time: no random distraction delays (tea, phone: tried in v40, owner said remove, 2026-12-04).
- Tier off discharges from the ROAD to the RIVER: road-side row first, out to the river side, then the next tier (owner corrected v35's river-first, 2026-12-04).
- Nothing may block the view down from the cab, landscape or portrait (the spreader must stay in sight). Check both `*_play` screenshots.

## Design notes (from the build so far)
- Crane sound is mechanical, no motor hum (v23); everything synthesised, no audio files.
- Text: short, plain crane-driver words; nothing in the way of the view (`VOICE` note at the top of the CSS).
- New gameplay also goes in the menu tips (`<ul class="tips">`) and `README.txt` (the player's guide).

## Workflow
1. `git pull` first: the claude.ai app pushes to `main` too.
2. Edit only `dev/sts-simulator.html`. Read it by section (outline below), never whole.
3. `python dev/build.py` (Windows: `py` if needed) rebuilds `index.html` and bumps `sts-vN` in `sw.js`. Every run bumps, so build once, right before committing.
4. Test from `dev/`: `npm test` (all), or `python make_harness.py` then `node tests/t56.js`. First time: `npm install && npx playwright install chromium`.
5. Look at it: `python -m http.server 8000` in the root, http://localhost:8000, phone emulation, landscape.
6. Commit (title: what the player gets; body: details and the new `sts-vN`), push `main`. Live in ~1 min: `curl -s https://danieltorrents1.github.io/sts-crane-simulator/sw.js | grep -o "sts-v[0-9]*"`.
7. Update these docs in the same commit (last section).

## Files
- `dev/sts-simulator.html`: CSS ~1-135, HTML ~137-224, game ~229-919, 3D ~920-1935 (cab interior `cabIn` ~1047, `scenery3d` ~1227), HUD/sound/race/loop ~1936-2314 (v33). Outline with current line numbers: `grep -n '^\s*/\* ' dev/sts-simulator.html | cut -c1-90`.
- The build drops the source's first 2 lines and keeps `index.html`'s `<head>` (everything before the fonts `preconnect` link) and its closing service-worker `<script>`. Edit those two parts in `index.html` itself; never edit the rest of it.
- `sw.js` (`const V='sts-vN'`), `manifest.webmanifest`, icons, `README.txt`: published as they are.
- `dev/make_harness.py` writes `dev/t2.html` (source + test hooks, inserted at `let OBS=[],paused=false;`, which must stay exactly once). `dev/tests/t*.js`: Playwright scripts.
- Never read or grep `index.html`, `dev/three.min.js`, `dev/libs/*` or `dev/t2.html`: built or vendored, with lines hundreds of KB long. `.ignore` keeps ripgrep out of them.
- Windows: after a build git may list `index.html` as modified with no real change (line endings). `git diff --stat` shows what really changed.

## Model
- 2D physics in the crane's plane: x across the quay (m, + towards the ship; waterside legs 0, landside legs -30.5, quay edge 3), y up (quay 0, water `SEA` -4). z exists only in 3D, along the quay: our bay z=0, the crane next door (bay 65) z=65. Code uses m/s, the screen m/min.
- Ship (researched: 19 rows = 48.2 m beam, like the Valparaiso Express class at Brisbane): hull sides `HX0` 5.92 / `HX1` 54.12 about `SHX` 30.02, main deck `MDK` = DECK-2.6, coaming to DECK-0.8, pontoon covers to `DECK` 15 (the stacking plane, 15 m above the quay); `SHIP` (stem 140, stern -200, deckhouse z -52, funnel z -91, bays every 13 m), `shipHW(z)` half beam (bow flare). Decorative bays (scenery3d, merged) follow the SOLAS sightline: 5-6 tiers forward, 8 at the worked bay, up to 10 aft of the house. Obstacles: the seabed (`SEA`-14), quay, the ship's side (to MDK), rails, coaming, cover. `wkFloor` ramps never cross a hull side.
- Constants: `TY` 51 trolley, `PV` 48.5 rope pivot, `TIER` 2.59 box height, `HW` 1.22 half box width, `DECK` 15, `SILL` 15 waterside sill, `SILLB` 14 landside sill, `CRIB` 16 (man cage on it), `TIE` 15 (portal ties, 3D only), stand `SX` -25.5 `STH` 1.2, `ROWS` 19 deck rows x=7.7+2.48i, `LANES` -36.5/-40.3/-44.1, flippers `FD FH FG FT FCL` (`FG` 0.155 gather).
- `C`: trolley `tv` 260 m/min, `tt` 4 s to full, `tdt` 3 s to stop; hoist up `hlu/heu` 135/270, down `hl/he` 90/180 m/min (box/empty), ramps `htl/hte`; `tol` 0.05 m twistlock tolerance; soft touch-down `slow sz sa`; `lift` 42 m; cab camera `cd ce pitch`. Trolley X is clamped to [-46, 61]; rope L to [6.5, PV+17].

## Game flow
- `S` holds all state: trolley `X V`, rope `L`, hoist speed `hv` (+ up), swing `th om`, `landed xl yl lp`, `laden boxCol`, `rows[{x,n,c}]`, `lanes[{x,box,sc}]`, `scs`, `src dst lane nextLane pend`, `phase` pick|stand|place, `target{x,top,name,tol,snap}`, `cyc` (this move), `moves drills last`, `fl{W,L}`, `dmg` (`newDmg()`: minor heavy leg dir top shake log), `cones[4]` (1 = in), `boxDmg pickDmg` 0/1/2, `tagged insp reports unsafe`.
- `mode` dis|tier|load|catch (saved in localStorage `sts-mode`); `isDis()` is true for dis and tier (tier off: every stack 8 high, `chooseJob()` always takes the road-most top box (lowest x, nearest the quay), so tier by tier from the road side out to the river). `newScene()` resets: `fillRows()` (uses `RND`), lanes, `chooseJob()` (discharge: top tier from the waterside; load: lowest tier from the landside; the row beside the last one when it can), `setTarget()`. After rows or lanes change: `rebuild()` = `buildObs()` + `rebuild3d()`.
- A move: land on the target, `touchdown()`, LOCK (`toggleLock()`), phase stand (discharged boxes carry cones), land on the stand, `crewLand()`, lashers do the cones, all clear, phase place, land, UNLOCK, `finishCycle()`: move record `{time bumps contacts pick place samp lw unsafe rep}`, toast, `coach(m)` (one tip, in priority: lifted on lashers, damage report, contacts, set-down swing, pick swing, hard set-down, bumps, clean).
- Straddle carriers `dispatchSC(lane,'pick'|'drop')`, `updateSCs()`: discharging, one comes for the box once you are away (`S.pend`); loading, the next box is dropped when you lock.
- Swing catch `startCatch()` (menu: "Swing catch / swinging load"): random swing, done when the swing stays under 0.15 m with the trolley stopped for 1 s.

## Physics
- `step(h,cT,cH)`, fixed 240 Hz: trolley ramps (`tt` up, `tdt` braking), hoist ramps, `softCap()` when lowering out the back (X < -22), variable-length pendulum, then `collide()`.
- `OBS` is a list of columns `{x0,x1,top,n,bot?}` from `buildObs()`: water, quay, deck, coamings, sill beams, crib, stand, deck stacks, lane boxes, carriers (`bot` = starts above the ground; none use it now). `n` is shown in messages, and `impact()` finds the sill beams and crib by name.
- `contact()`, per body from `parts()` (spreader/box `b`, flippers `W`/`L`): on the target within `tol` = `touchdown()`; on top of anything else = bump or "twistlocks missed"; beside it = `hold()`, a one-way wall you slide down; over 0.5 m/s (30 m/min) counts as a contact. Flipper flares gather up to `FG`; `toggleFlip()` refuses when there's no room.
- Flippers: `S.fl` is the command, `S.fa` how far each pair has swung (0.8 s, hydraulic); they guide only fully down. Outside the 155 mm gather, coming down on a box top folds them back (`S.fdef`, relief valve, Bromma) instead of holding the spreader up; they spring down once clear. Scrape (`rattle`) while gathering, clack (`cone`) when seated.
- Unlashed deck boxes (`knock()`): a side hit moves the boxes from the struck tier up as one block (momentum shared, `BOXM` 20 t a box), over 5 cm cones, sliding on steel (0.35). Small slides shift them (`r.sk` lowest moved tier, `r.dx`; `rowDx()`; obstacles and targets follow), past `KNOCK` 0.75 m they fall: `spawnBox()` debris, 2D rigid boxes stepped by `debrisStep()` (240 Hz, from `frame()`), resting ones become obstacles, ones over the side float (`wkWet`). Collapses throw boxes (`crashKnock()` on wreck hits on boxes over 800).
- Landing grade `grade(vx)`: under 0.12 dead, under 0.3 some swing, else swinging. Hard landing: vy over 0.7.
- Trolley drive is jerk limited (`S.A`, corners rounded over 0.3 s): stopping still ~3 s. Wind (`windAt(t)`, 3-7 m/s across the quay, changes over minutes so it leans rather than pumps the swing) pushes the load landward: drag on 31.7 m2 for a box, 3 m2 for the spreader; `S.weq` is the lean and `amp()` measures swing about it. `WIND` = 0 only in tests (t19).
- Slack rope (`S.slk`): an empty spreader landed on a box can't be lowered (ZPMC landed-pin interlock); a box set down pays out slack while you lower, up to `SLK` 3 m (slack-rope switch, message); hoisting winds it in before the lift; coming taut over 0.6 m/s with a box on is a snatch. Slack ropes bow out (`G.ropes2`); the CMS shows SLACK.
- Half landings (`S.perch`, `perchStep()`): a body that comes down with its centre past the edge of what it hits (`support()`) tips about that edge as rope pays out (open side on its taut ropes, `RA` 0.9 m), stops on anything under the open side, slides off past `PSLIP` 0.3 rad, is dragged off if the trolley moves away; hoisting levels it first. `S.ps` is the list angle the spreader is drawn with.
- Fidelity (reviewed v35): pendulum on a moving trolley with variable length, Coriolis term and drive acceleration (the standard STS sway model); period from the sheaves; light damping. Not modelled: rope stretch (~4 cm, too small to feel), skew/trim, the headblock as a second pendulum, ship motion.

## Damage and collapse
- `impact(o,v,dir)`: E = ½mv² in kJ (11 t empty, 32 t with a box). Sill/crib: under 5 nothing, under 20 a dent, else heavy and `dmg.leg += E/80`; leg ≥ 1 calls `topple()`. Anything else: under 6 nothing, under 25 a dent, else heavy. `boxHit()` marks the box on the spreader (`boxDmg`) or the one being picked (`pickDmg`).
- `topple(dir,why)` sets `dmg.top={W:wreck(...)}` and calls `NET.out()`. `wreck()`: 2D rigid bodies (frame `U`, boom halves `B1 B2`), lower legs as push-only struts that buckle, forestays (tension only, part at 4× their static load), ground from `wkFloor(rows)`, sea `wkWet`, fixed 1 kHz steps. Its events (buckle give lift hit splash stay kink snap drop) drive `wreckSnd()` and `G.scn.fxEv()`. `toppleStep()` ends in `crashCard()`.
- Boom joints break (`W.J`): hinge pins shear over `HB` 5× their standing load (20 ms smoothed) or `HS` 3× for 1 s; the hinge stop yields past `SB` 120,000 kNm and tears 0.35 rad past it; the mid-boom joint snaps over `KB` 6× or bent `BB` 0.3 rad. Measured peaks: pins 4-20×, stop ~360,000 kNm. Falls onto the ship: hinge (and usually mid-boom) break, boom on the stacks, outer part into the sea. Landside: boom whips up, stop yields, boom lands behind the crane.
- Contacts: points every ~2.7 m along the boom (nothing passes through stacks or hull); push along the ground's normal (steep hull and stack sides push pieces off, not launch them); per-point spring, damping, friction and water forces scaled by `ne/n` (`ne` = the original point count) or explicit 1 ms steps go unstable.

## Lashers
- `CR.st`: in, coming (`crewLand()` calls `crewCall()` when the box lands on the stand; they react in 0.4-0.8 s), ready, work (box on the stand), clear (phase place), going, in. `CR.P[0]` twistlocker (-z end), `CR.P[1]` foreman (+z end).
- Each works through a queue `q` of actions `{k: go out in wait bin cone wave look photo shake write tag}` in `crewStep()`. Queue builders: `comeQ homeQ workQ inspQ binQ goW`. 3D poses in `crew3d()`.
- Lifting during work: alarm, `S.unsafe++`. Ready for 45 s while you are still picking: back to the hut. Damaged box: the foreman's report comes first (`inspQ`: ~11 s dent, ~15 s heavy, `S.cyc.rep`). Texts in `crewLand()`, `crewMsg()`. The move keeps the stand wait `lw` (not shown, not coached).

## Screen and controls
- `hud(p)` at ~12 Hz: chips `g_tv g_hv g_A g_T g_ct`, target box `#tind` (`.d` lines, `i` separator hidden in portrait), `#lockBtn` LOCK/HOLD/UNLOCK, `#flW #flL`, `#race`. `note(text,kind,ms)` writes `#msg`, `toast(html)` the move summary; each hides the other. Off-screen target arrow: `placeMarker()`.
- Layout: landscape top bar menu, chips, smoke | target box (max-width so it wraps before reaching the smoke button); `@media (orientation:landscape) and (max-width:819px)` is the tighter version for every phone but the Pro Max; race chip under the target box left of the trolley stick (portrait: under the menu); `#app.racing` drops `#msg` below it; messages stay between the sticks; toast above the flippers.
- `slider()` sticks measure from where the thumb lands. They follow touch identifiers and drop lost fingers; `releaseSticks()` runs on menu, blur and background (iOS loses finger-ups). Keys: arrows/WASD (Shift = slow), Space lock, Q/E flippers L/W, C smoke break, R restart, M/Esc menu. Gamepad: left stick hoist (pull = up), right stick trolley, A lock, LB/RB flippers, Start menu. Drag the view to look around (`look`); double-tap resets.
- `#sheet` menu (`openSheet()` pauses): modes, `renderSheet()` stats, last landings, coaching, `drawChart()` trace, tips. `#over` is the crash/race card, `#mp` race pairing.
- Smoke break `toggleSmoke()`: controls dead, cycle clock paused; `G.smk` (`smoke3d()`, `M.st` off, out, smoke, in) walks you out onto the walkway; hold `#puffBtn` to draw.
- Portrait layout is in `@media (orientation:portrait)`. A new control needs: catch-mode visibility (`newScene()` hides lock and flippers), the smoke-mode hide list (`#app.smoke :is(...)`), and t20's overlap list.

## 3D, sound, race, loop
- `G=init3d()` (three.js r128) returns `cabIn bay3d lanes3d sc3d crew3d rbay3d tilt wreckPose smk scn ...`. `render3d(p,dt)` each frame: crane parts, ropes, carriers, `cabLive()`, cab camera (`look`, `cine` auto-turn, shake). `perf()` lowers the pixel ratio (`PF.dpr`) when fps < 45 or frames are uneven. A steady slow cadence may be a frame cap (Low Power Mode: 30 Hz): it steps down until fps rises, and if it never does, restores and stops (`PF.probe` `PF.cap`). `resize3d()` only reallocates the screen when size or ratio changed.
- Two render passes: `G.scn.draw` renders the far pass (camera near 150 m, layer 1: meshes `F1` plain, `F2` containers, sky, far sea) then clears depth and draws the near pass (layer 0) over it. The far pass runs only when `farSeen()` (a near-plane corner of the far camera is above the water); looking down the near pass covers every pixel. When it runs, the shadow map is drawn first (`camS`, an empty view on layer 0) so the phone's GPU draws the screen in one pass. So far-pass things must never stand on near-pass ground (they'd be painted over): near = the terminal on the paving (x > -340, |z| < 580), far = everything else. Far ground is tiles of ≤ 400 m that never overlap (`gnd()`): haze is worked out per vertex, so a huge tile goes all haze, and overlapping ground fights for depth far away. Flat ground renders ~1.4× its colour (sun + sky light): pick dark colours.
- Scenery (`scenery3d()`, seeded, merged into `S1 S2 F1 F2`, no new draw calls): straddle-carrier yard `YD` (shared with the paving in `init3d`): blocks of 24 rows × 6 FEU slots perpendicular to the quay, 4 m row pitch, 1-3 high, one reefer block with walkway; far blocks along the quay as one box per run; parked carriers `strad()`, high-mast lights, workshop, shed, admin, car park, gate; past the fence a train, empty depot, truck park, warehouses, highway, suburbs (houses < 1.9 km, then one patch per two blocks), city towers, hills; silos and a tank farm past the terminal ends. Hidden faces are skipped (`box` `sk` bits +x 1, -x 2, +y 4, -y 8, +z 16, -z 32). Budget: ~125k triangles; GL draws a frame (v38): 62 in the normal view (near ~40 + shadow ~23), 80-140 looking around. Measure by wrapping `gl.drawElements*` (r128's `info.render.calls` is reset by the shadow pass), before and after any change.
- Draw-call economy: `bake(g)` merges a group's direct plain children (opaque, untextured) into one vertex-coloured mesh: crane pieces (`CRN CB1 CB2 CLG`, still posed per piece by `wreckPose`), spreader frame, flipper heads, cones, dent/tag, each lasher limb, carriers, target marks, cab bars. The static `ST` group is baked into three meshes (casters, textured grates, the rest) at boot; parts added to `ST` after the bake (like `cov65`) stay separate. Instanced sets (`inst()`) get their own geometry copy with a bounding sphere round all instances (culled; dispose both on rebuild) and their own materials (`matI`). `R.compile` at boot builds every shader (no stall at the first smoke break or collapse).
- Cab interior `cabIn` (cab coordinates: x waterside, y up, z along the quay, seated eye 0,0,0, floor -1.25, roof 1.15): one merged static mesh (frames, lining, seat back, armrest pods, buttons, blind, wiper, radio, AC, jacket, extinguisher, CMS bezel) plus the CMS screen (canvas, redrawn 2 Hz), the lamp bar (landed amber, locked green, unlocked red) and the two master controllers that tilt with `JOY` (set in `frame()`). Pods sit behind x -0.25 with nothing down to the floor so they stay out of the view; the smoke break's hands use `KNOB` at the controllers. The smoke break's `shell` adds walls, floor, door and seat cushion only during the break.
- `SND` (Web Audio, starts on the first touch): `SND.ev(name,...)` plays an `SFX` entry (clunk rattle brakeOff brakeOn land lock flip bump shutter cone radio alarm creak crash bang groan impact crunch twang thud splash crackle breath); `SND.far(name,delay,...)` plays one from a distance; `SND.update()` runs the trolley, hoist, wind and smoke loops.
- `RACEV` (race protocol version, now 2): bump it whenever the bay or ship changes; a mismatched phone refuses to race.
- `NET` LAN race: WebRTC data channel, no servers. The SDP is trimmed, deflated and base32'd into an `STS1...` code, shown as a QR code (qrcode-generator) and scanned with jsQR, or shared/pasted. The host sends `{t:'race',seed,dur}` (3/5/10 min); both run `mode='dis'` with `RND=seeded(seed)`, so **anything that decides the bay must use `RND`, never `Math.random`**. Messages: `s` (state, 15 Hz), `b` (bay), `sc` (score), `out` (collapse), `bye`. Score = boxes minus heavy damage. The other crane is `RM` (shown 110 ms behind), drawn at bay 65.
- `frame()`: input, `SND.update`, `NET.tick`, stop if `paused`, 240 Hz `step` (or `toppleStep`), carriers, crew, trace samples, drill, `render3d`, `hud`. `boot()` starts it. The `window.claude.hot` hooks come from the claude.ai artifact and do nothing elsewhere.

## Tests: they print, they don't fail. Read the output (`errors []` in every test).
`t2.html` hooks: `__ev(code)` runs code in the game's scope; also `__S __pause __step __render` and more. Screenshots go to `dev/*.png` (git-ignored). Good output as of v37:
- t19 swing/landing (runs with `WIND=0`, flippers set fully down): lands E1 E3 E4 (8, 15 cm) E4b (4 cm) E4c E6 (flipper folds back, lands centred) E7; doesn't land E2 (contact), E4 (20 cm, flippers fold back), E4b (8 cm, "missed by 8 cm"), E5 (flippers fold back).
- t20 layout, iPhone 16 Pro Max and 13 Mini, both ways: `overlaps:[]` and `raceHud:{hud:[],offscreen:[]}` (whole HUD with a race and a message).
- t48 sill hits and topple: stack drop heavy 1; sill 1 leg ≈ 0.83, no topple; sill full (9 s window) topples; the angle grows and `over:true` by t14.
- t56 stand cycles (dis, tier, liftEarly, load): st0 `in`, `coming` on landing ("coming out of the hut"), lw ≈ 2.5 (load ≈ 5.7, the cone bin trip); lifting during work gives STOP and unsafe 1; load ends with cones 1111; `waits` all 2.3-2.6.
- t58 sticks: every case ends `h 0.00, on false`; cdp released 0.
- t60 damage report: dmg 0/1/2 gives reports 0/1/1 and clear at ≈ 12 / 23 / 26 s; knock [0,1,2].

## Keeping these docs (same commit as the change)
- `CHANGELOG.md`: one line under today's date, newest first: `vN · what the player gets (identifiers touched)`, or `docs` instead of `vN` when nothing was built.
- This brief: fix the lines whose facts changed (constants, identifiers, flow, test expectations), rewrite State, and add the owner's decisions (and what they turned down) to Owner's rules. Replace, don't append; stay under ~150 lines. Detail that is only history goes in `CHANGELOG.md`.
