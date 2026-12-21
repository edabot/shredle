# Shredle TODO

## Next up — mountain scenery

- [ ] Build one exposed rock face above a forest bend. Use fractured slabs, snow shelves and dark crevices. Check the silhouette from the chase camera before placing more.
- [ ] Add a frozen waterfall to a suitable cliff. Layer translucent blue ice, hanging icicles and snow at the base.
- [ ] Place rock and ice clusters across daily courses. Keep riding lines, jump landings and sightlines to the blue poles clear.
- [ ] Improve jump readability with sculpted lips, painted edges and clearer landing zones. Match the visible surface to the physics.

## Bring the resort to life

- [ ] Park a snowcat beside a grooming route with tread marks leading to it.
- [ ] Add snow cannons with drifting mist that clears the rider’s view before bends.
- [ ] Put skiers on some uphill chairs and animate the station wheels.
- [ ] Dress the patrol hut with rescue sleds, skis and a radio aerial.
- [ ] Add avalanche fences on exposed ridges and small groups of spectators at safe overlooks.

## Daily atmosphere

- [ ] Give weather its own date seed so changing the forecast leaves course generation and race times intact.
- [ ] Start with clear daylight, alpenglow and overcast presets. Match the sky, distant ridges, fog, light and snow shadows.
- [ ] Add windblown snow along crests and a fresh snowfall preset. Check boost and trail marker visibility at speed.
- [ ] Prototype a night run with floodlights, reflective poles and warm village windows.

## Rider and presentation

- [ ] Add board flex on hard landings and a glove skim during deep carves. Keep boots attached and the running surface flat at rest.
- [ ] Make boost pickups easier to read against bright snow while preserving the 10 m pickup radius.
- [ ] Update the README and controls help with Weddle (W), Melon (A), Indy (S) and Stalefish (D). Check touch controls on a phone.
- [ ] Try a skippable opening camera sweep and a slow-motion replay of the best landed trick.

## Testing and performance

- [ ] Remove scratch-machine paths from the smoke test and preview scripts. Make npm run smoke work from a fresh checkout.
- [ ] Save repeatable summit, forest, blind bend, jump and finish previews. Use the same date and difficulty for comparisons.
- [ ] Measure frame time on a laptop and phone through the forest and record celebration. Check for visible tree detail changes.
- [ ] Investigate the two shortcut bot crashes on difficulty 3 for 2026-12-21. Establish whether the route or bot steering causes them.
- [ ] Add regression checks for switch grabs, crash recovery, finish braking and ghost playback.

Run `node tools/tests/rbot.js index.html 2026-12-21` before and after gameplay changes. The current main-route baseline is zero crashes on all four difficulties.
