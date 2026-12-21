# builds /tmp/anim/game.html from the game: local three.js, a debug handle, and a dt override (test-only copy)
import sys
src=open(sys.argv[1]).read()
src=src.replace('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js','file:///tmp/t/node_modules/three/build/three.min.js')
a='  renderer.render(scene, camera);\n}\nreset(); showTitle();'
assert a in src
src=src.replace(a,'  if (window.__camOverride) window.__camOverride(camera, rider);\n  renderer.render(scene, camera);\n}\nwindow.__dbg = { get state() { return state; }, setState: s => state = s, get st() { return st; }, RIG, J, pose, poseRider, animLand, animJump, hw, trickG, rigG, rider, body, G, start, ev, get ghost() { return ghost; }, get gm() { return ghostMesh; }, inp: input, get audio() { return audio; }, MUSIC, pickSection, get rec() { return rec; }, RM, get muted() { return muted; }, scene, get boostT() { return boostT; }, toW, cx, L, hw2: hw, kPos, cPos, sun, renderer, camera, trees, phiAt, get treeCounts() { return window.__treeCounts; } };\nreset(); showTitle();')
b='  const dt = Math.min(0.1, (t - last) / 1000); last = t;'
assert b in src
src=src.replace(b,'  const dt = window.__dtOverride ?? Math.min(0.1, (t - last) / 1000); last = t;')

open('/tmp/anim/game.html','w').write(src)
