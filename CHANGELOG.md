# Changelog

Newest first, one line per change: `vN` (the `sts-vN` in `sw.js`) or `docs` · what changed · (identifiers touched).
To find a version's commit: the hash in brackets, or `git log --oneline --grep=sts-vN`.

## 2026-12-03
- v33 · The port looks like a real straddle-carrier terminal: yard rows perpendicular to the quay, 1-3 high, fleet colours, a reefer block, parked carriers, high-mast lights, terminal buildings and gate; past the fence a container train, empty depot, truck park, warehouses, highway, suburbs, city and hills; silos and tanks past the terminal ends. Fixed the far ground drawing as haze (one huge tile; now ≤ 400 m tiles). Real cab interior that never blocks the view down: frames, lining, armrest pods with master controllers that move with your sticks, E-stop and buttons, live lamp bar and CMS screen, blind, wiper, radio, AC. Renamed STS Crane Simulator everywhere (source now `dev/sts-simulator.html`, home-screen name, menu, readmes); "Swing catch drill" is "Swing catch / swinging load". ~115k triangles, draw calls unchanged (`YD` `scenery3d` `gnd` `strad` `cabIn` `cabLive` `JOY`)
- docs · `CLAUDE.md` rewritten as the session brief (map of the source, rules, what good test output looks like, open items); this changelog; `.ignore` keeps search tools out of built and vendored files. Found: the race chip covers the Horn button (see State in `CLAUDE.md`).
- docs · Source, build script, Playwright tests and the first `CLAUDE.md` added (`dev/`) [9a4fdd3]
- v32 · Foreman inspects a damaged box on the stand: looks, photographs, shakes his head, writes the damage report, tags it (~11 s dent, ~15 s heavy). Dent and scrapes on the box's waterside face; shown in the move summary, coaching and menu stats (`boxHit` `boxDmg` `pickDmg` `inspQ` `S.reports` `G.dent/dentH/tag`) [f03fe1c]
- v31 · Real portal clearances: side ties 15 m clear (`TIE`), landside sill beam lowered to 14 m (`SILLB`) with the 2 m crib on top, waterside sill stays 15 m [9b60313]
- v30 · Crib (man cage) sits on top of the landside sill beam, top at 16 m (`CRIB`); a hit on it goes into the landside leg [df98b54]
- v29 · Sticks never stick on iPhone: touch identifiers, drop fingers no longer on the glass, release on menu or background (`slider` `releaseSticks`) [6b04859]
- v28 · Twistlock stand with lashers: discharged boxes keep their cones; land on the stand, hold still, the twistlocker and foreman pull them; Horn calls them out; scores lasher wait and lifting on the lashers; loading, they fit cones (`SX` `STH` `CR` `crewStep` `horn`, phase `stand`) [1b81021]
- v27 · Realistic structural collapse: 2D rigid-body wreck replaces the cartoon one (legs buckle, frame racks over, hinge and kink yield, forestays part); low dust, splash, structural sounds (`wreck` `wreckSnd`) [2657518]
- v26 · Watch the other crane come down in a LAN race: the view turns to it, distant sound arrives late, ground shake (`rcEv` `cine` `G.scn.collapse`) [23d4617]
- v25 · Damage physics (impact energy, dents and heavy damage, leg damage tips the crane over, crash card) and the LAN race (QR pairing, WebRTC, same bay, score = boxes minus heavy damage); QR libraries inlined (`impact` `topple` `NET`) [20532ca]
- v24 · Hoist rope whirr ~12 dB quieter, under the trolley roll [89a2b1d]
- v23 · Mechanical sound, no motor hum (wheel roll, cab rattle, rail-joint clunks hardest at the boom hinge, rope whirr); soft touch-down out the back, easing to 30 m/min ~3 m above the landing (`softCap`); trolley 260 m/min, hoist up 135/270, down 90/180 m/min [cbe1c8e]
- v22 · Straddle-carrier lanes 2.5 m further back, backreach extended; hoist a third faster (up 120/240, down 80/160); synthesised sound added [3feb759]
- v21 · First upload of the built app to GitHub; v1-v20 predate the repo [8dc96da]
