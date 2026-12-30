from playwright.sync_api import sync_playwright
def passa(g):
    for _ in range(12):
        if g.is_visible('#sk'): g.click('#sk')
        elif g.is_visible('#c0'): g.click('#c0')
        elif g.is_visible('#nx'): g.click('#nx')
        else: break
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':360,'height':640});errs=[]
    g.on('pageerror',lambda e:errs.append(str(e)))
    g.goto(__import__('pathlib').Path(__file__).resolve().with_name('index.html').as_uri());g.evaluate("()=>{window.puzzle=(t,d)=>{G.pause=false;d()}}");g.click('#a');g.screenshot(path='/tmp/d.png');g.click('#pular');passa(g)
    g.mouse.move(180,330);g.mouse.down();g.wait_for_timeout(600);g.screenshot(path='/tmp/e.png');g.mouse.up()
    for ch in (0,1):
      if ch: g.click('#a');g.click('#pular');passa(g)
      print(g.evaluate("""()=>{let n=0,rooms=new Set();while(n++<40000){if($('dlg').style.display==='flex'){const k=$('sk')||$('nx');if(k){k.click();continue}if(/Entregar o recado/.test($('dlg').innerText))break;[...$('dlg').querySelectorAll('.big')].pop().click();continue}
        if($('mem').style.display==='flex'){$('seg').click();continue}rooms.add(G.f);G.ghosts.forEach(q=>q.grace=9);G.bat=100;
        const c=G.cats.find(c=>!c.got),pr=G.props.find(p=>!p.open);
        touch={...P(c||(!G.key||G.cats.filter(c=>c.got).length<ROOMS[G.f].cats?pr:DOOR)),id:1};update(.05)}return[rooms.size,G.t,$('dlg').innerText]}"""))
      g.click('#c%d'%ch)
      for i in range(12):
        if g.is_visible('#nx'): g.click('#nx')
      print(g.inner_text('#ov'))
    print(errs);b.close()
