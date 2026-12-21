from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=swiftshader","--enable-unsafe-swiftshader"]); pg=b.new_page(viewport={'width':960,'height':540})
    errs=[]; pg.on('pageerror', lambda e: errs.append(str(e)[:300]))
    pg.goto('file:///tmp/anim/game.html'); pg.wait_for_timeout(2500)
    pg.evaluate("()=>{ window.__dtOverride=0.1; window.__dbg.start(); }"); pg.wait_for_function("()=>window.__dbg.state==='run'", timeout=300000); pg.wait_for_timeout(800)
    pg.evaluate("()=>{ window.__dtOverride=null; }")
    pg.keyboard.press('KeyR'); pg.wait_for_timeout(1500)
    st=pg.evaluate("()=>[window.__dbg.state, !document.getElementById('ov').classList.contains('hide'), window.__dbg.st.u.toFixed(1)]")
    pg.screenshot(path='/tmp/anim/rkey.png')
    pg.click('#go'); pg.wait_for_timeout(1200)
    print(st, pg.evaluate("()=>window.__dbg.state"), errs); b.close()
