# STS crane simulator: notes for working on it

A phone game for practising an STS (ship-to-shore) container crane without anti-sway, based on a ZPMC crane.
Live at https://danieltorrents1.github.io/sts-crane-simulator/ (GitHub Pages, served from the repo root of `main`).

## Layout
- `dev/sts-trainer.html`: **the source. Edit this.** One file: CSS, HTML, and one script (game state, physics, 3D with three.js r128, sound, LAN race).
- `dev/build.py`: builds `index.html` from the source (inlines three.js and the QR libraries so it works offline) and bumps the cache version in `sw.js`.
- `index.html`, `sw.js`, `manifest.webmanifest`, icons, `README.txt`: the published app. Don't hand-edit `index.html`; rebuild it.
- `dev/make_harness.py` writes `dev/t2.html` (source plus test hooks; `window.__ev(code)` runs code inside the game's scope).
- `dev/tests/*.js`: Playwright checks. Run from `dev/`: `python make_harness.py` then `node tests/t56.js` and so on.
  t19 swing and landing physics, t20 phone layout, t48 sill hits and topple, t56 stand and lashers cycle, t58 sticks never stick, t60 damage report.

## Workflow
1. Edit `dev/sts-trainer.html`.
2. `python dev/build.py`
3. Try it: `python -m http.server 8000` in the repo root, open http://localhost:8000 (use the browser's phone emulation, landscape).
4. Run the tests from `dev/`.
5. Commit and push to `main`. Pages updates in about a minute; check `sw.js` on the live site shows the new `sts-vN`.

## How the game is put together (in the source)
- Physics is 2D in the crane's plane (x across the quay, y up), fixed 240 Hz steps (`step()`). Waterside legs at x=0, landside legs at x=-30.5,
  sill tops: waterside `SILL`=15 m, back `SILLB`=14 m, the crib on it to 16 m (`CRIB`); portal ties leave `TIE`=15 m clear.
- Obstacles are columns in `OBS` (`buildObs()`); `bot` makes one start above the ground. Targets via `setTarget()`; phases `pick` -> `stand` -> `place`.
- Twistlock stand at `SX`=-25.5 (`STH`=1.2 m high). Lashers: `CR` state machine, `crewStep()`, queues of actions (`workQ`, `inspQ` for the damage report).
- Damage: `impact()`; box damage `boxHit()`; leg damage leads to `topple()` and the `wreck()` rigid-body collapse.
- Sound is synthesised with Web Audio (`SND`), no sound files.

## The owner's preferences
- No extra settings screens. Hoist stick: pull back = raise. Trolley takes about 3 s to stop.
- Keep it realistic to how the job is really done on a ZPMC STS crane.
- Publish each update: build, push to `main`, confirm it's live.
