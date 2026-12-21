import json, base64, numpy as np, sys
from playwright.sync_api import sync_playwright
sec=sys.argv[1] if len(sys.argv)>1 else 'riff'
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=swiftshader","--enable-unsafe-swiftshader"]); pg=b.new_page(viewport={'width':320,'height':200})
    pg.goto('file:///tmp/anim/game_music.html?song=1'); pg.wait_for_timeout(2000)
    out={}
    for mode in ['all','kickonly','snareonly','hatonly','bassonly','padonly']:
        r=pg.evaluate("""async ([mode,sec])=>{ const D=window.__dbg; const SR=44100, six=60/D.SONG.bpm/4, secs=16*six+0.6; let off;
          window.AudioContext = function(){ off=new OfflineAudioContext(1, Math.ceil(SR*secs), SR); return off; }; window.webkitAudioContext=window.AudioContext;
          D.resetAudio(); D.initAudio(); const a=D.audio2; D.musicBus(); await new Promise(r=>setTimeout(r,700)); a.musLP.frequency.value=16000; a.mus.gain.value=0.34;
          const S=D.SONG, save={kick:S.kick.slice(),snare:S.snare.slice(),hat:S.hat.slice(),ohat:S.ohat.slice()};
          const keep={kickonly:['kick'],snareonly:['snare'],hatonly:['hat','ohat']}[mode];
          if (keep) for (const k of ['kick','snare','hat','ohat']) if (!keep.includes(k)) S[k]=S[k].map(()=>0);
          if (mode!=='all') for (const k in a.layer) a.layer[k].gain.value = ({kickonly:['core'],snareonly:['core'],hatonly:['hat'],bassonly:['bass'],padonly:['pad']}[mode]).includes(k)?1:0;
          window.__forceSec=sec; D.MUSIC2.sec=sec;
          for (let i=0;i<16;i++) D.scheduleStep(i, 0.05+i*six);
          const buf=await off.startRendering(); Object.assign(S,save); const L=buf.getChannelData(0); const by=new Uint8Array(L.buffer.slice(0)); let s=''; for(let j=0;j<by.length;j+=32768) s+=String.fromCharCode.apply(null, by.subarray(j,j+32768)); return [btoa(s), six]; }""", [mode,sec])
        x=np.frombuffer(base64.b64decode(r[0]),dtype=np.float32); six=r[1]
        d2=np.abs(np.diff(x,2)); lvl=np.convolve(np.abs(x),np.ones(441)/441,'same')[1:-1]+1e-4
        sc=d2/lvl; idx=np.argsort(sc)[-5:]
        out[mode]=[(round(float(sc[i]),1), round(i/44100,3), round(float(d2[i]),3)) for i in idx]
        if mode=='all': np.save('/tmp/anim/riff.npy', x)
    print(json.dumps(out)); b.close()
