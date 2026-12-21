import json
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=swiftshader","--enable-unsafe-swiftshader"]); pg=b.new_page(viewport={'width':160,'height':120})
    errs=[]; pg.on('pageerror', lambda e: errs.append(str(e)[:300]))
    pg.goto('file:///tmp/anim/game.html'); pg.wait_for_timeout(1500); pg.evaluate("()=>{window.__dtOverride=0.0001}")
    pg.add_script_tag(path='/tmp/anim/harness.js')
    names=pg.evaluate("()=>scenNames")
    for n in names:
        a=pg.evaluate(f"()=>runScen('{n}',{{dt:1/30}})"); j=pg.evaluate(f"()=>runScen('{n}',{{dt:1/120}})"); jj=pg.evaluate(f"()=>runScen('{n}',{{jitter:true}})")
        for k in jj:
            if k not in ('name','final','steps') and not k.endswith('At') and isinstance(jj[k],(int,float)) and k!='maxSpeed': j[k]=max(j[k],jj[k])
        dev2=max(abs(x-y) for pa,pb in zip(a['final'],jj['final']) for x,y in zip(pa,pb))
        dev=max(abs(x-y) for pa,pb in zip(a['final'],j['final']) for x,y in zip(pa,pb))
        boot=f"shin lean {min(a['leanMin'],j['leanMin'],jj['leanMin']):.0f} to {max(a['leanMax'],j['leanMax'],jj['leanMax']):.0f} deg, side {max(a['sideMax'],j['sideMax'],jj['sideMax']):.0f} deg"
        bad={k:(round(v,3) if isinstance(v,float) else v) for k,v in a.items() if k not in('name','final','steps','leanMin','leanMax','sideMax','maxSpeed') and v and not k.endswith('At')}
        badj={k:(round(v,3) if isinstance(v,float) else v) for k,v in j.items() if k not in('name','final','steps','maxSpeed','leanMin','leanMax','sideMax') and v and not k.endswith('At')}
        at={k:v for k,v in a.items() if k.endswith('At')}
        print(f"{n:12s} problems 30fps {bad or 'none'} / 120+jittery {badj or 'none'} | {boot} | end pose 30 vs 120 fps {dev:.3f} m, jittery {dev2:.3f} m")
    print('errors', errs[:3]); b.close()
