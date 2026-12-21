import sys
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw, ImageFont
out=sys.argv[1]; src=sys.argv[2] if len(sys.argv)>2 else '/tmp/anim/game.html'
spots_all=[('Hero: off the start deck','deck',None),('Big air off the kicker, looking down-valley','air',150),('Summit','u',190),('Forest, middle','u',640),('Chairlift side','u',820),('Village, final approach','u',1240),('Big air near the bottom','air',1180),('Finish and lodge','u',1345),('Over the lodge: lake and village','air',1300)]
spots=[x for x in spots_all if len(sys.argv)<4 or x[0].startswith(sys.argv[3])]
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=swiftshader","--enable-unsafe-swiftshader"]); pg=b.new_page(viewport={'width':240,'height':160})
    errs=[]; pg.on('pageerror', lambda e: errs.append(str(e)[:300])); pg.on('console', lambda m: m.type=='error' and errs.append(m.text[:200]))
    pg.goto('file://'+src); pg.wait_for_timeout(2500)
    print('counts', pg.evaluate("()=>({trees:window.__treeCounts, rocks:window.__rockCount, cabins:window.__cabins, lift:window.__lift, lookout:window.__lookout, needle:window.__needle, village:window.__village})"))
    pg.add_style_tag(content='body > *:not(canvas){display:none!important}')
    files=[]
    for label,kind,u in spots:
        pg.set_viewport_size({'width':240,'height':160})
        if kind=='air':
            pg.evaluate(f"""()=>{{ const D=window.__dbg, st=D.st; window.__dtOverride=0.00001; const u={u}, [x,z]=D.toW(D.cx(u),u), [x2,z2]=D.toW(D.cx(u+40),u+40), y=D.hw2(x,z)+14, h=Math.atan2(x2-x,z2-z); window.__camOverride=(cam)=>{{ cam.position.set(x-Math.sin(h)*7, y+3, z-Math.cos(h)*7); cam.lookAt(x+Math.sin(h)*300, y-60, z+Math.cos(h)*300); cam.fov=64; cam.updateProjectionMatrix(); }}; }}""")
        elif kind=='deck':
            pg.evaluate("""()=>{ const D=window.__dbg, st=D.st; window.__dtOverride=0.00001; const x=st.x, y=st.y, z=st.z, h=st.th; window.__camOverride=(cam)=>{ cam.position.set(x-Math.sin(h)*10+Math.cos(h)*5, y+11, z-Math.cos(h)*10-Math.sin(h)*5); cam.lookAt(x+Math.sin(h)*200, y-70, z+Math.cos(h)*200); cam.fov=62; cam.updateProjectionMatrix(); }; }""")
        else:
            pg.evaluate(f"""()=>{{ const D=window.__dbg; window.__camOverride=null; D.camera.fov=64; D.camera.updateProjectionMatrix(); if(D.state!=='run'){{ window.__dtOverride=0.1; D.start(); }} }}""")
            pg.wait_for_function("()=>window.__dbg.state==='run'", timeout=300000)
            pg.evaluate(f"""()=>{{ const D=window.__dbg, st=D.st, u={u}, [x,z]=D.toW(D.cx(u),u), [x2,z2]=D.toW(D.cx(u+2),u+2); st.x=x; st.z=z; st.y=D.hw2(x,z); st.th=Math.atan2(x2-x,z2-z); st.spd=16; st.air=false; st.crash=0; st.finished=false; window.__dtOverride=0.03; }}""")
            pg.wait_for_timeout(3000); pg.evaluate("()=>{ window.__dtOverride=0.00001; }")
        pg.set_viewport_size({'width':960,'height':540}); pg.wait_for_timeout(3500)
        f=f'/tmp/anim/world_{len(files)}.png'; pg.screenshot(path=f); files.append((label,f))
    print('errors', errs[:4]); b.close()
font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',18)
sheet=Image.new('RGB',(960*2,(270+30)*3),(15,30,46)); d=ImageDraw.Draw(sheet)
for k,(label,f) in enumerate(files):
    im=Image.open(f).resize((960,540)); x=(k%2)*960; y=(k//2)*(540//2+30)
    sheet.paste(im.resize((960,540)).crop((0,0,960,540)).resize((960,540)),(0,0)) if False else None
for k,(label,f) in enumerate(files):
    im=Image.open(f).resize((960,540)); x=(k%2)*960; y=(k//2)*570
sheet=Image.new('RGB',(1920,570*((len(files)+1)//2)),(15,30,46)); d=ImageDraw.Draw(sheet)
for k,(label,f) in enumerate(files):
    im=Image.open(f); x=(k%2)*960; y=(k//2)*570; sheet.paste(im,(x,y+30)); d.text((x+10,y+5),label,fill='white',font=font)
sheet.save(out)
