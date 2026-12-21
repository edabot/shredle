import base64, wave, numpy as np
from playwright.sync_api import sync_playwright
segs=[]
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=swiftshader","--enable-unsafe-swiftshader"]); pg=b.new_page(viewport={'width':320,'height':200})
    errs=[]; pg.on('pageerror', lambda e: errs.append(str(e)[:300]))
    pg.goto('file:///tmp/anim/game_sfx.html'); pg.wait_for_timeout(2000)
    events=[('bed',6),('landSoft',1.2),('land',1.6),('brush',1.0),('tree',1.6),('ground',2.0),('boost',1.8),('pickup',1.8),('crowd',4.5)]
    for name,dur in events:
        r=pg.evaluate("""async ([name,dur])=>{ const D=window.__dbg; window.__noBed=true; let off;
          window.AudioContext = function(){ off=new OfflineAudioContext(2, Math.ceil(44100*dur), 44100); return off; };
          D.resetAudio(); D.initAudio(); const a=D.audio2; await new Promise(r=>setTimeout(r,700));
          const f={ bed:()=>{ a.wind.gain.setValueAtTime(0.02,0); a.wind.gain.linearRampToValueAtTime(0.22,5); a.carve.gain.setValueAtTime(0,0); a.carve.gain.linearRampToValueAtTime(0.18,4); a.carve.gain.setValueAtTime(0.18,4.6); a.carve.gain.linearRampToValueAtTime(0.02,5.2); if (a.carveSrc){ a.carveSrc.playbackRate.setValueAtTime(0.8,0); a.carveSrc.playbackRate.linearRampToValueAtTime(1.25,5);} },
            landSoft:()=>D.sndLand(1.5,0.3), land:()=>D.sndLand(7,1.2), brush:()=>D.sfxSmp('fx_puff',0.15,1.15), tree:()=>D.sndTree(), ground:()=>D.sndGround(1.3),
            boost:()=>{ D.sndBoost(1.6); D.sfxSmp('fx_whoosh',0.07); }, pickup:()=>{ D.sndPerfect(); D.sfxSmp('fx_powerup',0.25); }, crowd:()=>D.sfxSmp('fx_crowd',0.2) }[name]; f();
          const buf=await off.startRendering(); const L=buf.getChannelData(0),R=buf.getChannelData(1), pcm=new Int16Array(L.length*2);
          for(let j=0;j<L.length;j++){ pcm[2*j]=Math.max(-1,Math.min(1,L[j]*2.5))*32767; pcm[2*j+1]=Math.max(-1,Math.min(1,R[j]*2.5))*32767; }
          let s=''; const by=new Uint8Array(pcm.buffer); for(let j=0;j<by.length;j+=32768) s+=String.fromCharCode.apply(null, by.subarray(j,j+32768)); return btoa(s); }""", [name,dur])
        segs.append(base64.b64decode(r))
    print(errs); b.close()
w=wave.open('/tmp/anim/sfx.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(44100); w.writeframes(b''.join(segs)); w.close()
