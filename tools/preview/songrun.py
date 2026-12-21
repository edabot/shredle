from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--autoplay-policy=no-user-gesture-required"]); pg=b.new_page(viewport={'width':480,'height':270})
    errs=[]; pg.on('pageerror', lambda e: errs.append(str(e)[:300])); pg.on('console', lambda m: m.type=='error' and errs.append(m.text[:200]))
    pg.goto('file:///tmp/anim/game.html'); pg.wait_for_timeout(2500)
    names=[pg.evaluate("()=>document.getElementById('music').textContent")]
    for k in range(4):
        pg.evaluate("()=>{ window.__dtOverride=0.1; window.__dbg.start(); }"); pg.wait_for_timeout(1500)
        names.append(pg.evaluate("()=>document.getElementById('music').textContent"))
    print(names, errs); b.close()
