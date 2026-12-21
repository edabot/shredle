# Shredle soundtrack: MIDI spec

Use this when making music for Shredle in another app, or paste it into an AI music tool as the brief. The game plays
MIDI notes on its own built-in synths, so only the notes matter: which pitch, when it starts, how long it lasts, and how
hard it is hit (velocity). Instrument choices in your app are ignored. Each track below gets the game's own sound.

## File format

- Standard MIDI file (`.mid`), type 1 (one track per instrument). Type 0 works too if channels are set as below.
- Any ticks-per-quarter-note value. 480 is typical.
- Events must be in time order with correct delta times. Open the file in a MIDI app and listen to it before sending.
- One tempo for the whole loop. 120–150 BPM suits the game, and the current song is 135. Any key works.
- 4/4 time.

## Length and timing

- A seamless loop of 1, 2, 4, 8 or 16 bars. 8 bars is the sweet spot. The last bar should lead back into the first.
- Every note is snapped to a 16th-note grid. Triplets, swing and off-grid timing are rounded to the nearest 16th.
- Note length is used: a long note rings longer, but it still sounds like the instrument.

## Tracks

Name each track as below, or put it on the listed MIDI channel. Channels are numbered 1–16 here; some apps count from 0.

| Track name | Channel | What the game plays it with | Useful range | Notes |
|---|---|---|---|---|
| Drums | 10 | Drum kit (see below) | General MIDI drum notes | Velocity sets loudness; soft hits (under 60) work as ghost notes. |
| Bass | 1 | Distorted saw and square bass with a filter snap | MIDI 28–50 (E1–D3) | The game adds an 808-style sub an octave below in the faster sections. |
| Acid | 2 | 303-style acid line (resonant filter, sweeping) | MIDI 50–76 | Velocity 104 or higher plays an accented, brighter note. Mostly 8ths and 16ths. |
| Stabs | 3 | Short detuned saw chord stabs | MIDI 45–72; the game plays them an octave up | Stack 2–4 notes per stab. Short notes work best. |
| Pads | 4 | Slow, wide saw pad with a filter swell | MIDI 45–72 | One chord per bar or two. Plays on the menus and the results screen. |
| Bells | 5 | FM bell with reverb and echo | MIDI 60–96 | Sparse arpeggios. Plays on the menus and the results screen. |
| Lead | 6 | Wide seven-voice supersaw | MIDI 55–84 | Plays in the drop only. Leave it out and the game doubles the acid line an octave up. |

If Pads or Bells are missing, the game builds them from the stab chords. If Lead is missing, the acid line is used.

### Drum notes (channel 10)

| Note | Sound |
|---|---|
| 36 | Kick (also pumps the synths down on every hit) |
| 38 | Snare |
| 39 | Clap |
| 42 | Closed hi-hat |
| 46 | Open hi-hat |
| 49 | Crash |
| 41, 43, 45, 47, 48, 50 | Toms, low to high |

Hi-hats softer than velocity 60 are treated as ghost notes and only play in the busier sections.

## How the game layers your tracks

The music follows the rider. Sections change only on bar lines, so write every track to work on its own and in any
combination.

| Section | When it plays | What plays |
|---|---|---|
| Intro | Menus and countdown | Pads, bells, a soft kick pulse |
| Riff | Normal speed | Drums (kick, snare, 8th-note hats), bass |
| Groove | Faster | + stabs, ghost hats, claps on loud snares, crashes |
| Acid | Fastest | + acid line, sub bass, tom fills in bars 4 and 8, a noise riser into the top of the loop |
| Drop | 8 bars after a perfect landing or a boost | Everything, with the lead/supersaw and the bass jumping an octave on the offbeats |
| Break | Results screen | Pads, bells |

In big air the drums and bass fade down and the rest floats, then everything slams back in on landing.

Added automatically by the game, so you don't need to write them: reverb, a dotted-8th echo on stabs, acid, lead and
bells, sidechain pumping on every kick, the sub bass, and the riser.

## Not used (yet)

- Pitch bend, mod wheel and other controller (CC) data. Ask if you want filter sweeps (CC74) mapped to the acid line.
- Program changes and instrument names. The track name or channel decides the sound.
- Tempo or time-signature changes partway through.
- Audio, samples and SoundFonts.

## Brief to paste into an AI music tool

> Write an original 8-bar looping track as a type 1 Standard MIDI file at [tempo] BPM in [key], 4/4, quantized to
> 16th notes, with events in correct time order. Use these tracks: "Drums" on channel 10 (36 kick, 38 snare, 39 clap,
> 42 closed hat, 46 open hat, 49 crash, 41–50 toms), "Bass" on channel 1 (MIDI 28–50), "Acid" on channel 2 (MIDI 50–76,
> velocity 104+ for accents), "Stabs" on channel 3 (2–4 note chords, short), "Pads" on channel 4 (one chord per bar),
> "Bells" on channel 5 (sparse arpeggio, MIDI 60–96) and an optional "Lead" on channel 6 (MIDI 55–84). Each track must
> also work alone and in any combination, because a game turns them on and off with the player's speed. The last bar
> should lead smoothly back into the first. Style: [describe it].
