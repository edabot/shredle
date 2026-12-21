import json, sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=swiftshader","--enable-unsafe-swiftshader"]); pg=b.new_page(viewport={'width':320,'height':200})
    errs=[]; pg.on('pageerror', lambda e: errs.append(str(e)[:300]))
    pg.goto('file:///tmp/anim/game_sfx.html'); pg.wait_for_timeout(2000)
    r=pg.evaluate("""async ()=>{ const D=window.__dbg, out={}; window.__noBed=true;
      const tests = { wind: a=>{a.wind.gain.value=0.2;}, carve: a=>{a.carve.gain.value=0.2;}, land: a=>D.sndLand(6,1), landSoft: a=>D.sndLand(1.5,0.3), tree: a=>D.sndTree(), ground: a=>D.sndGround(1), boost: a=>{D.sndBoost(1.6); if (D.sfxSmp) D.sfxSmp('fx_whoosh',0.07);}, pickup: a=>{D.sndPerfect(); if (D.sfxSmp) D.sfxSmp('fx_powerup',0.25);}, crowd: a=>{ if (D.sfxSmp) D.sfxSmp('fx_crowd',0.2); } };
      for (const [name, fn] of Object.entries(tests)) { let off;
        window.AudioContext = function(){ off=new OfflineAudioContext(2, 44100*3, 44100); return off; }; window.webkitAudioContext=window.AudioContext;
        D.resetAudio(); D.initAudio(); const a=D.audio2; await new Promise(r=>setTimeout(r,700)); fn(a);
        const buf=await off.startRendering(); let s=0,pk=0; const L=buf.getChannelData(0); for(let i=0;i<L.length;i++){ s+=L[i]*L[i]; pk=Math.max(pk,Math.abs(L[i])); }
        out[name]=[+(10*Math.log10(s/L.length+1e-12)).toFixed(1), +pk.toFixed(2)]; }
      return out; }""")
    print(json.dumps(r), errs); b.close()
