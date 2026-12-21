import sys, json
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=swiftshader","--enable-unsafe-swiftshader"]); pg=b.new_page(viewport={'width':320,'height':200})
    errs=[]; pg.on('pageerror', lambda e: errs.append(str(e)[:300])); pg.on('console', lambda m: m.type=='error' and errs.append(m.text[:200]))
    pg.goto('file:///tmp/anim/game_music.html?song=1'); pg.wait_for_timeout(2000)
    r=pg.evaluate("""async ()=>{ const D=window.__dbg, out={}; const RealAC=window.AudioContext;
      for (const sec of ['intro','riff','groove','acid','drop','break']) {
        const SR=44100, six=60/D.SONG.bpm/4, secs=4*16*six+1.5; let off;
        window.AudioContext = function(){ off=new OfflineAudioContext(2, Math.ceil(SR*secs), SR); return off; }; window.webkitAudioContext=window.AudioContext;
        D.resetAudio(); D.initAudio(); const a=D.audio2; D.musicBus(); await new Promise(r=>setTimeout(r,800)); a.musLP.frequency.value=16000; a.mus.gain.value=0.34;
        window.__forceSec=sec; D.MUSIC2.sec=sec; D.MUSIC2.dropBars = sec==='drop'?8:0;
        for (let i=0;i<64;i++) D.scheduleStep(i, 0.05+i*six);
        const buf=await off.startRendering(); let pk=0,s=0,sl=0,sr=0,sd=0; const L=buf.getChannelData(0),R=buf.getChannelData(1);
        for(let i=0;i<L.length;i++){ pk=Math.max(pk,Math.abs(L[i]),Math.abs(R[i])); s+=(L[i]*L[i]+R[i]*R[i])/2; const m=(L[i]+R[i])/2, d=(L[i]-R[i])/2; sl+=m*m; sd+=d*d; }
        out[sec]={peak:+pk.toFixed(3), rmsDb:+(10*Math.log10(s/L.length)).toFixed(1), width:+(Math.sqrt(sd/sl)).toFixed(2), kit:Object.keys(a.smp||{}).length}; }
      window.AudioContext=RealAC; return out; }""")
    print(json.dumps(r), errs); b.close()
