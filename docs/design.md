# Shredle: game design

Dec 22, 2026 · @Ed

Shredle is a daily snowboard race. Each day brings a new mountain, and every player gets the same course. Your first finish of the day is your official time. After that you can practise as much as you like against your own ghost.

This doc records what the game is trying to be and why it works the way it does. Most of it was reconstructed from `index.html` on Dec 22, where the reasoning lived only in code comments. Check new features against it, and update it when a decision changes.

## Design pillars

- **One mountain, one shot, shared by everyone.** The date seeds the course, so every player's time means the same thing. The first finish counts, which gives each day a little pressure and a reason to come back tomorrow.
- **Choices, not memorisation.** The course forks, boosts are risky shortcuts, and tricks pay out speed. A good run comes from reading the mountain and taking smart risks, not from learning one fixed line.
- **Speed is the only score.** Tricks, boosts and line choice all turn into time. There's no separate points total to balance against the clock.
- **Mistakes cost time, not the run.** Crashes and getting stuck put you back on a line quickly. Nobody should have to restart or wade out of deep snow.
- **Readable at a glance.** The course should explain itself: you can see the fork, the kicker lip and the floating boost. Nothing important depends on signs or a tutorial.
- **Visuals never change the race.** Scenery, weather, effects and music must not affect course generation or physics. A change to the look should leave every time the same.

## The daily loop

1. **Title card.** This shows a resort lift ticket with the day number, the generated peak and run name (for example "Velvet Gully, Kestrel Ridge"), and the difficulty. It also shows today's official time and best practice run if you have them.
2. **Official run.** Your first finish at a difficulty becomes the day's official time. The title card says so up front: "First finish counts. Then practise freely."
3. **Practice.** After that, every run is practice. Your best practice run today is saved as a see-through ghost that races alongside you.
4. **Results and sharing.** The results card shows your time, wipeouts, shortcuts taken, best today and day streak. You can copy a short spoiler-free result to share:

   ```
   Shredle #16 🏂 ◆
   Velvet Gully, Kestrel Ridge
   ⏱ 1:12.40
   💥 2 wipeouts
   ```

5. **New best.** A new best gets a fanfare, confetti, a cheering crowd and a "validated" sticker on the ticket. These celebrations are the main reward.

Records and ghosts are kept per day and per difficulty in local storage. Ghosts from earlier days are deleted.

## Difficulty

There are four difficulties, labelled with the trail signs riders already know. Each one has its own seeded course, so a player can ride all four on the same day.

| Difficulty | Share | Run width | Obstacles | Valley shapes | Forks |
| --- | --- | --- | --- | --- | --- |
| Green circle | 🟢 | Widest | None | Straight, sweep | 3 |
| Blue square | 🟦 | Wide | Some | Sweep, arc, S-bend | 3 |
| Black diamond | ◆ | Narrower | More | Arc, S-bend, dogleg | 4 |
| Double black | ◆◆ | Narrow, with a wider zone | Most | Dogleg, arc, half-circle | 4 |

Harder courses also wind more: the main run is 12% longer than a straight descent on green and 21% longer on double black. Their meanders are bigger and tighter.

**The week has a rhythm.** The default difficulty follows the day: green on Monday and Tuesday, blue on Wednesday and Thursday, black on Friday and Saturday, and double black on Sunday. Players can pick any difficulty on the title screen.

## The course

Every course is about 1.4 km long, with a fixed structure filled in by the seed:

- **Drop-in and big air.** A steep start deck leads into a big kicker and a long, steep landing. Every run opens with a moment of flight.
- **A river-like main run.** The run meanders down a valley that sweeps, doglegs or curls around the mountain. It never turns back uphill, no bend is tighter than a 40 m radius, and long straights get a bend added. Smaller wiggles on top of the big bends keep the rider carving.
- **Rolling terrain.** The slope runs steep and fast at first, then rolls through the middle and ends in a runout. Kickers sit at the end of the straightest stretches.
- **Banks that guide you.** The run's edges rise into gentle banks that turn the board back toward the middle. Off the groomed snow, deep powder slows you down. Edges guide the rider instead of punishing them.
- **A straight finish.** The last stretch runs straight in through a village with a crowd, so the finish line is clear and celebratory.

Trees line the run. Each tree has a hard trunk inside soft branches that narrow toward the top, so brushing the branches is a near miss, while hitting the trunk is a crash.

## Choosing a line

### Forks

The run splits around big bends and joins again further down. Neither route is marked: you just see the fork.

- **The main line** is the long, wide, flowing way round.
- **The branch** is narrower, more direct and twistier, with one of three characters:
  - **A tree run** through the forest.
  - **A mogul field.** Big, round moguls sit either side of a smooth winding channel. Pick the line through the gaps and the moguls pop you around.
  - **A gap jump.** A kicker sits where the branch runs straightest.

Each branch is grown to about 85% of the main line's length, "so neither way is a free win." The branch is shorter, but harder to ride fast. Branch entries and exits fade in smoothly, so the ridge between the routes is a hump you ride over, not a lip that launches you.

### Boost lines

There are three narrow kickers per course. Each sits at the inside edge of a bend, aimed across the wooded hill inside it. Hit one straight at about 20 m/s and you fly over the hill, skip the turns and pass through a floating **B**. Collecting the B banks a 5-second boost, which you fire with Space whenever you choose.

- **Risk:** you need to line up, carry speed and commit. Miss, and you're in the trees.
- **Reward:** you skip a bend and get a boost to spend where it helps most, such as out of a slow corner.
- **Fairness:** every boost line is test-flown with the real rider physics while the course is generated. Only lines that land back on the groomed run are kept. Boost line placement uses no random numbers, so adding boosts didn't change any other part of the course.

## Riding

- **Carving.** Left and right steer. Turning sheds speed, and tighter turns shed more.
- **Tucking and jumping.** Holding ↓ crouches, which tucks and cuts air drag. Releasing ↓ jumps, and a longer crouch (up to one second) gives a bigger pop. One key does both, so riders must choose between tucking for speed and saving a crouch for a jump.
- **Bumps.** A short hop over a bump isn't real air, so you keep carving through it. Crests and walls give a hop, not a launch.
- **Landing.** Landing keeps the speed along the slope and loses the speed that slams into it. Hard impacts cost a little extra speed.

## Tricks

Tricks are a way to win time, not a separate score. Every landed trick gives a speed boost.

- **Spins** (← →) and **flips** (↑ frontflip, ↓ backflip) turn only while the key is held. "Lining up the landing is on you."
- **Grabs:** W Weddle, A Melon, S Indy and D Stalefish. A grab must be held for about a third of a second to count, and only one grab counts per jump.
- **Landing quality:**
  - **Perfect:** within 8° of straight gives double the boost. (A 3° window was tried first, but it lasted a single frame of key release and was too tight to hit on purpose.)
  - **Tight:** a clean rotation finished in the last quarter second before touchdown gives 1.5 times the boost.
  - **Clean:** every push went the same way. Reversing a spin or flip halves the boost.
  - **Crooked:** too far off straight means a crash.
- **Switch:** an odd number of 180° turns lands you riding the other way round.
- **Forgiveness:** hops under 0.4 s in the air never wipe you out. The landing window narrows to normal by 0.9 s, so small jumps are safe to play on and big ones demand precision.
- The trick boost is capped, so tricks can't be chained into unlimited speed.

## Crashes and recovery

| Crash | What happens |
| --- | --- |
| Crooked landing | A 1.5-second slide, then you get up facing down your line |
| Tree trunk | A 1.5-second wipeout, or a tumble if you hit it high in the air |
| Tumble in the air | You fly on, spinning, then slam and slide for 2.2 seconds |
| Pinned against a tree or bank | After 1.5 seconds you're moved a few metres down your line |
| Lost in the trees or bogged in powder | You're put straight back on the nearest line |

After a crash you get up with a push, facing down the nearest line. Crash twice within three seconds and you're reset onto the run instead of struggling on. A held ↓ must be released after a crash before it can trigger a jump. Each crash adds to the wipeout count in your shared result.

## Feedback and feel

- **Music follows the rider.** Each run plays one of eight songs. The riff plays at normal speed, groove and acid sections come in as you speed up, an 8-bar drop follows a perfect landing or a boost, and pads play on the menus. Gemini wrote the songs as MIDI to `music/MIDI-spec.md`, and the game plays them on its own synths. See `docs/midi-web-audio-soundtrack.SKILL.md`.
- **Sound effects** (wind, board, impacts, crowd) come from a free sound library.
- **Boosts are visible.** A trail of flame runs along the snow under the board while a boost is active.
- **Landings read in the body.** The rider sinks and rises cleanly on a perfect landing and slams on a crash.
- **Look:** a crisp winter-morning arcade racer, with a sky-blue background, white snow, an orange jacket and trail-sign badges. The interface is styled as a lift ticket and trail map.

## Fairness and testing

- **The seed is for course content only.** Effects, particles and other decoration use their own randomness, so they can't change the course.
- **Simulation is separate from looks.** All course generation and physics sit between `//#SIM-START` and `//#SIM-END` in `index.html`, with no rendering code. Anything changed there changes race times.
- **The rider bot** (`node tools/tests/rbot.js index.html <date>`) rides every difficulty and reports times, crashes and shortcut use. Run it before and after any simulation change. The current baseline is zero crashes on the main route at all four difficulties.

## Open questions

Nothing in the repo records these decisions yet:

- **Who is the player?** Casual daily-puzzle players, snowboard fans or arcade racers? The answer affects difficulty, controls and how much depth tricks should have.
- **Comparing with friends.** Sharing is text only and records are local. Should there be friend ghosts, a daily leaderboard or shared ghost links?
- **Streaks.** Streaks are tracked and shown. Should they reward anything, and how should a missed day work?
- **Tricks against the line.** Is the trick boost big enough to compete with a clean, fast line, or are tricks mostly for style? Nothing has measured this yet.
- **Fork balance.** Branches are 85% of the main line's length, but no one has checked which route is actually faster at each difficulty, or for skilled and new riders.
- **Daily weather.** The TODO plans seeded weather. Should weather ever affect riding (for example, slower powder after snowfall), or only how the mountain looks?
- **Phones.** Touch controls exist but haven't been checked. Grabs and flips need a touch design.

## Playtesting

No one outside development has played the game yet. Record playtest findings here: what players tried, where they got confused or frustrated, and what made them want another run.
