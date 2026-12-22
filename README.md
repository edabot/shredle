# Shredle

A daily, seeded snowboard race. Everyone gets the same mountain each day. The whole game is one HTML file
(`index.html`): three.js r128 from cdnjs, Web Audio for all sound, no build step.

- Live game: https://claude.ai/artifact/TJESwTExV3pXytPMrKzsNy (public)
- Soundtrack player: https://claude.ai/artifact/NguveDMWRuUZaYymPM73DE (private)

This folder matches the live game at version `1797032761-86a2`.

## Running it

Open `index.html` in a browser, or serve the folder so audio and fonts behave like the live page:

```sh
npm run serve        # http://localhost:8080
```

In VS Code, the recommended Live Server extension works too (right-click `index.html` > Open with Live Server).

Controls: arrows or WASD to carve, hold ↓ to crouch and tuck and release to jump, arrows in the air to spin
and flip, Space to fire a banked boost, R back to the menu, N toggles music.

## Folder layout

| Path | What it is |
|---|---|
| `index.html` | The game. Everything lives here, including the embedded sounds (base64). |
| `player/index.html` | Standalone soundtrack player, built from the game's audio code. |
| `assets/kit/` | The drum kit and music effects as embedded in the game (trimmed mono 32 kHz MP3). |
| `assets/sfx/` | The sound effects as embedded in the game. |
| `assets/source/` | The original Pixabay downloads, untrimmed, for re-cutting. |
| `music/midi/` | The eight songs in the game, as MIDI. |
| `music/MIDI-spec.md` | The spec to hand to a composer or AI tool when making new songs. |
| `docs/design.md` | The game design: pillars, daily loop, course, tricks, fairness and open questions. |
| `docs/midi-web-audio-soundtrack.SKILL.md` | The MIDI-to-Web-Audio workflow, written up as a skill. |
| `tools/tests/` | Node checks that run the course and physics headless. |
| `tools/preview/` | Playwright scripts: screenshots, performance, audio renders, level and click checks. |
| `tools/midi/` | MIDI parser and the converter that writes the `SONGS` table. |

## How `index.html` is organised

Search for these markers and comments:

1. **`//#SIM-START` … `//#SIM-END`**: the pure simulation. Course generation from the date seed, terrain
   height, trees and collisions, kickers, branches, boost lines, physics, trick scoring. No DOM, no three.js.
   Anything changed here changes course times, so test it with the rider bot (below) and keep the seeded
   RNG for course content only. Effects use `Math.random`.
2. **Rendering**: light and fog (`ALPEN`), terrain mesh (`hv()` softens far terrain for looks only),
   instanced trees, scenery (rocks, chairlift, lodge, village, lake, clouds), rider rig. The rider rig must
   stay `rider > trickG > rigG` because the ghost replay depends on it.
3. **Audio**: `KIT_B64` (embedded samples), `loadKit`, `mSmp`, the music bus (`musicBus`: reverb, ping-pong
   echo, sidechain pump, parallel drum compression, EQ, glue, saturation), the instruments (`mKick`, `mSnare`,
   `mBass`, `mAcid`, `mSaw`, `mStab`, `mPad`, `mBell`, `mPluck` …), `SONGS`, and the sequencer
   (`scheduleStep`, `pickSection`). Sound effects are `snd*` functions, plus the wind and board loops.
4. **Game flow and UI**: title screen, countdown, HUD, results, ghost saving, boost button.

## Music

Each run plays one of eight songs at random. Sections follow the rider: riff at normal speed, groove and acid
as you speed up, an 8-bar drop after a perfect landing or a boost, and pads on the menus. To add or replace
songs:

1. Write MIDI to `music/MIDI-spec.md`. Check the file actually lasts the bars it should; one generator
   wrote every note one tick apart.
2. `python3 tools/midi/songs2js.py music/midi` converts every file in the folder and writes the table to
   `/tmp/midi_tools/songs.js` (change that path in the script). Paste it over the `const SONGS = [...]`
   block in `index.html` and in `player/index.html`.

## Checks

The scripts were written for a scratch machine and use absolute `/tmp/...` paths (`/tmp/anim/`, and a local
three.js at `/tmp/t/node_modules/three/build/three.min.js`). Change those paths at the top of each script,
or recreate them, before running.

- `node tools/tests/rbot.js index.html 2026-12-10`: a rider bot runs every difficulty and prints times,
  crashes and shortcut use. Compare before and after any SIM change.
- `node tools/tests/smoke.js`, `realbuild.js`, `rebuild_test2.js`: load and build the game headless.
- `python3 tools/preview/mkpreview.py index.html` builds a test copy with a `window.__dbg` handle, then
  `worldshots.py`, `perf.py`, `ghost.py` and `check.py` take screenshots, measure draw calls and frame
  time, and check the ghost and rider rig.
- `musicoff2.py`, `medley2.py`, `clicktest2.py`, `sfxlevels.py` and `sfxpreview.py` render audio offline
  to measure levels, find clicks and make preview files.

Install Playwright for the preview scripts: `npm install && npx playwright install chromium`.

## Credits

All recorded sounds are from Pixabay (https://pixabay.com/sound-effects/) under the Pixabay Content License,
which allows free use with no attribution required: drum kit, breakbeat, clap, crash, riser, "hey" shout,
vinyl stop, tape stop (AudioCopper), board on snow ("Ski"), mountain wind (CapaholiczSFX), avalanche hit,
snowball hit, tree hit, crowd cheer (DRAGON-STUDIO), whoosh (DRAGON-STUDIO) and power-up (EdR).
