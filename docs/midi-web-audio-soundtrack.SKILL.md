---
name: "midi-web-audio-soundtrack"
description: "Turn MIDI (or a script that writes MIDI) into an adaptive, synthesized Web Audio soundtrack for a browser game, add sample kits and effects, and balance and check the mix."
---

# MIDI to an adaptive Web Audio soundtrack

Use this when a browser game (one HTML file, no audio files required) should play music from MIDI notes on
its own Web Audio synths, with layers that follow gameplay, and optionally a small embedded sample kit.
The notes are data; the sound comes from code. Keep game physics and scoring untouched.

## 1. Get clean notes

- Accept a `.mid`, a zip of them, or the generator script. Unpack uploads into their own folder and never run
  scripts that came inside an archive.
- Parse with your own small parser (header, `MTrk` chunks, variable-length deltas, running status, meta
  `0xFF` incl. tempo `0x51` and track name `0x03`, sysex `0xF0/0xF7`, program change, note on/off with
  velocity 0 as off). Tolerate a stray `0x00` before a meta event.
- **Validate timing before anything else.** Print per file: tempo, length in bars, and how many notes are
  off the 16th grid. A known broken writer sorts events by list index and writes the index as the time, so
  every event is exactly 1 tick apart and an 8-bar song lasts a fraction of a bar. Its signature: deltas are
  all `01`. Tell the user; the fix in that writer is `idx, (tick, ev) = item` in `sort_key` and
  `for _, (tick, ev) in indexed:` in the write loop. Pitches and velocities in such a file are fine, the
  rhythm is unrecoverable.
- If the user sends the generator script instead, read it, then copy it and monkeypatch `add_note` to record
  `(start, dur, note, vel)` per track and dump JSON, skipping the file write. Only run it after reading it.
- Quantize to 16ths: `step = round(tick / (tpq/4))`, `len = max(1, round(dur / (tpq/4)))`. Assert everything
  was on the grid.

## 2. Song table format

One object per song, everything on a 128-step grid (8 bars):

```js
{ title, bpm, key, steps: 128,
  kick: [vel x128], snare: [...], clap: [...], hat: [...], ohat: [...], crash: [...],  // 0 = no hit
  tom: [[step, note, vel]],
  bass: [[step, len, note, vel]], acid: [...], lead: [...], bells: [...],
  stabs: [[step, len, [notes], vel]], pads: [[step, len, [notes], vel]] }
```

Group chord notes that share step, length and velocity. Build step-indexed lookups once per song
(`SEQ.bass[step]`, and `SEQ.chord[step]` = the pad chord in force, for arps). About 6 KB per 8-bar song.

### Track mapping spec to hand to composers or AI tools

Drums on channel 10 (36 kick, 38 snare, 39 clap, 42 closed hat, 46 open hat, 49 crash, 41-50 toms),
Bass ch 1 (MIDI 28-50), Acid ch 2 (50-76, velocity 104+ = accent), Stabs ch 3 (2-4 note chords, short),
Pads ch 4 (one chord per bar), Bells ch 5 (60-96, sparse), Lead ch 6 (55-84). Type 1 file, 4/4, one tempo,
1-16 bar seamless loop, quantized to 16ths, events in time order. Every track must work alone and in any
combination. Program changes, pitch bend and CCs are ignored unless mapped on purpose.

## 3. Sequencer and sections

- Lookahead scheduler: `setInterval(25 ms)` schedules steps while `next < currentTime + 0.15`, step length
  `60 / bpm / 4`.
- Pick a section on each bar line from game state, e.g. intro (menus: pads + bells + soft pulse), riff
  (drums + bass), groove (+ stabs, ghost hats, claps, crash, arp, shaker, break), acid (+ acid line, sub,
  tom fills, riser), drop (8 bars after a big moment: everything, lead, bass octave jumps), break (results).
  Thin drums and bass in big air via layer gains with `setTargetAtTime`, not by skipping notes.
- Song switching: set `nextSong`, swap on the next bar line, and start the new song from its own step 0
  (`p = (i - songStart) % steps`). Update delay times to the new tempo.
- Per-run random songs use `Math.random`; per-day songs use a seeded RNG from the date. Never use the
  game's seeded course RNG for audio.

## 4. Instruments and effects (all code-built)

- Kick: sine 140->42 Hz drop. Snare: noise band + short triangle body. Hats: high-passed noise.
  Clap: three 10 ms noise bursts + tail. Toms: sine pitch drop. 808 sub: sine dropping into the note.
- Bass: saw + square an octave down, filter snap, waveshaper drive; add a quiet saw an octave up through a
  ~900 Hz bandpass and drive so the line reads on small speakers.
- 303 acid: saw, resonant lowpass sweep, accent = brighter and louder. Supersaw: 7 detuned saws panned
  across the field. FM bell: carrier + modulator at 3.5x with decaying index. Pluck arp: saw, fast filter
  close, alternating pan.
- Width: detuned pairs panned +-0.6 on stabs, three pad voices at -0.75/0/+0.75, hats and shaker slightly
  off-centre with small random pitch. Keep kick, snare and bass centred.
- Reverb: `ConvolverNode` fed a generated 2.4 s stereo impulse (decaying, darkening noise). Echo: ping-pong
  with two delays panned L/R, dotted eighth, lowpassed feedback. Sends per layer.
- Sidechain pump: on each kick, set the synth group gain to `1 - depth` and ramp back over 0.2 s.
- Parallel drum compression and bus glue: **`DynamicsCompressorNode` adds automatic make-up gain**, so mix
  only a little of a crushed copy (about 0.18) and keep glue gentle. Saturation must be unity gain at low
  level (`tanh(1.3x)/1.3`), placed after the bus level so the input stays inside +-1.
- EQ glue: -3 dB peak near 320 Hz, +1.5 dB low shelf at 90 Hz, +2.5 dB high shelf at 9 kHz.

## 5. Sample kits

- Prefer sounds the user made or licensed. Pixabay's Content License allows use in games with no credit;
  avoid famous breaks lifted from records.
- If the shell can't reach the site, use the user's built-in browser: read each page's
  `cdn.pixabay.com/...mp3` URL, `fetch` the files in the page, ask permission first (names, sizes), then
  bundle them into one file (4-byte header length + JSON index + concatenated bytes) and trigger one
  download so the user answers a single save dialog. Get read-only access to Downloads and stage it.
  Don't stream megabytes of base64 through tool results.
- Trim with ffmpeg: leading silence removed, tight length, fade-out, mono, 32 kHz, 64-80 kbps MP3. Embed as
  base64 (about 130 KB for a 12-sound kit).
- **Inspect every one-shot's envelope for hidden extra hits** (20 ms RMS frames, flag a frame more than 1.8x
  the previous). One snare sample hid two quieter hits in its tail and sounded like clicks after beats 2/4.
- At runtime: decode once, find the first sample above 2% of peak and start 2 ms before it (MP3 padding
  differs by browser), normalize by peak, and give every start a 3 ms gain fade-in.
- Breakbeat: find the grid with onset detection, cut 16ths at the break's own tempo, replay slice `n` on
  each song step with `playbackRate = songBpm / breakBpm`, fading each slice in (4 ms) and out over its last
  20%. High-pass or keep it under the programmed kick.
- Loops (wind, board on snow): pick the steadiest stretch (lowest RMS variation), then build the loop in JS
  after decoding: drop the padding, crossfade the last 0.35 s into the start with equal-power curves, level
  by RMS, and run it under the existing speed-driven faders. Vary `playbackRate` with speed.
- Layer samples over the synth bodies (sampled kick on the sine sub) rather than replacing them.

## 6. Check it before going live

- Render offline in headless Chromium: override `window.AudioContext` to return an `OfflineAudioContext`,
  reset the audio object, build the bus, wait for samples to decode (~0.7 s), schedule steps at fixed
  times, `startRendering()`.
- Levels: measure RMS dB and peak per section and per layer (zero the other layer gains) for the old and new
  mix. New samples usually come in far too loud; bring them down until each section is about +1 to +2 dB
  over the old mix and the drop is still the loudest. Do the same per sound effect.
- Clicks: render each layer alone and score `|second difference| / local mean level`; isolated spikes at a
  repeating beat position point at a sample or a slice boundary.
- Render a preview MP3 (every section, or every song for ~14 s) and send it; say plainly that you can't hear
  it. Publish only after the user approves.
- A standalone player page (song buttons, section chips, per-layer mutes, a step grid that reads the audio
  clock) is a cheap way to audition everything; build it from the same extracted audio code.