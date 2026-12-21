import base64, wave
from playwright.sync_api import sync_playwright
frames=b''; rep=[]
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=swiftshader","--enable-unsafe-swiftshader"])
    for k in [1,3,6]:
        pg=b.new_page(viewport={'width':320,'height':200}); errs=[]; pg.on('pageerror', lambda e: errs.append(str(e)[:200]))
        pg.goto(f'file:///tmp/anim/game_music.html?song={k}'); pg.wait_for_timeout(1500)
        r=pg.evaluate("""async ()=>{ const D=window.__dbg; const SR=44100, six=60/D.SONG.bpm/4, plan=[['riff',2],['groove',4],['acid',4],['drop',4]]; const secs=14*16*six+1.5; let off;
          window.AudioContext = function(){ off=new OfflineAudioContext(2, Math.ceil(SR*secs), SR); return off; }; window.webkitAudioContext=window.AudioContext;
          D.resetAudio(); D.initAudio(); const a=D.audio2; D.musicBus(); await new Promise(r=>setTimeout(r,800)); a.musLP.frequency.value=16000; a.mus.gain.value=0.34;
          let i=0; for (const [sec,bars] of plan) { window.__forceSec=sec; D.MUSIC2.sec=sec; D.MUSIC2.dropBars = sec==='drop'?8:0; for (let k=0;k<bars*16;k++,i++) { if (sec==='drop' && k===0) D.MUSIC2.dropBars=7; D.scheduleStep(i, 0.05+i*six); } }
          const buf=await off.startRendering(); const L=buf.getChannelData(0),R=buf.getChannelData(1), pcm=new Int16Array(L.length*2);
          for(let j=0;j<L.length;j++){ pcm[2*j]=Math.max(-1,Math.min(1,L[j]*2.2))*32767; pcm[2*j+1]=Math.max(-1,Math.min(1,R[j]*2.2))*32767; }
          let s=''; const by=new Uint8Array(pcm.buffer); for(let j=0;j<by.length;j+=32768) s+=String.fromCharCode.apply(null, by.subarray(j,j+32768)); return [D.SONG.title, btoa(s)]; }""")
        frames+=base64.b64decode(r[1]); rep.append((r[0],errs)); pg.close()
    b.close()
w=wave.open('/tmp/anim/full.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(44100); w.writeframes(frames); w.close(); print(rep)
