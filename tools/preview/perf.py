# draw calls, triangles and frame time at three points down the course (software GPU: compare before/after only)
import sys, json
from playwright.sync_api import sync_playwright
src=sys.argv[1]; label=sys.argv[2]
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=swiftshader","--enable-unsafe-swiftshader"]); pg=b.new_page(viewport={'width':240,'height':160})
    errs=[]; pg.on('pageerror', lambda e: errs.append(str(e)[:300]))
    pg.goto('file://'+src); pg.wait_for_timeout(1500)
    pg.add_style_tag(content='body > *:not(canvas){display:none!important}')
    pg.evaluate("()=>{ window.__dtOverride=0.05; window.__dbg.start(); }")
    pg.wait_for_function("()=>window.__dbg.state==='run'", timeout=300000)
    out=[]
    for u in [60, 650, 1330]:
        pg.set_viewport_size({'width':240,'height':160})
        pg.evaluate(f"""()=>{{ const D=window.__dbg, st=D.st, u={u}, [x,z]=D.toW(D.cx(u),u), [x2,z2]=D.toW(D.cx(u+2),u+2); st.x=x; st.z=z; st.y=D.hw2(x,z); st.th=Math.atan2(x2-x,z2-z); st.spd=18; st.air=false; st.crash=0; window.__dtOverride=0.03; }}""")
        pg.wait_for_timeout(2500)
        pg.set_viewport_size({'width':800,'height':450}); pg.wait_for_timeout(1500)
        r=pg.evaluate("""()=>new Promise(res=>{ const D=window.__dbg, R=D.renderer; let n=0, t0=0, calls=0, tris=0; const f=(t)=>{ if(n===2) t0=t; if(n>=2){ calls=R.info.render.calls; tris=R.info.render.triangles; } n++; if(n<14) requestAnimationFrame(f); else res({ms:(t-t0)/11, calls, tris}); }; requestAnimationFrame(f); })""")
        out.append((u,r))
    print(label, ' | '.join(f"u={u}: {r['calls']} draw calls, {r['tris']/1000:.0f}k triangles, {r['ms']:.0f} ms/frame" for u,r in out))
    print('errors', errs[:3]); b.close()
