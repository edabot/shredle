from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(args=["--autoplay-policy=no-user-gesture-required"]); pg=b.new_page(viewport={'width':1000,'height':900})
    errs=[]; pg.on('pageerror', lambda e: errs.append(str(e)[:300])); pg.on('console', lambda m: m.type=='error' and errs.append(m.text[:200]))
    pg.goto('file:///home/claude/player/index.html'); pg.wait_for_timeout(800)
    pg.click('#s3 button'); pg.wait_for_timeout(300); pg.click('#secs .chip[data-sec="drop"]'); pg.wait_for_timeout(2500)
    pg.screenshot(path='/tmp/anim/player.png', full_page=True)
    pg.click('#s5 button'); pg.wait_for_timeout(1500); pg.click('#s5 button'); pg.wait_for_timeout(300)
    print(pg.evaluate("()=>[current, MUSIC.step, MUSIC.sec]"), errs); b.close()
