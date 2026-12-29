from playwright.sync_api import sync_playwright
URL=__import__('pathlib').Path(__file__).resolve().with_name('index.html').as_uri()
def ok(n,c,extra=''): print(('OK   ' if c else 'FALHA'),n,extra)
with sync_playwright() as p:
    b=p.chromium.launch()
    for w,h in [(320,568),(360,640),(390,844),(844,390),(1280,720)]:
        g=b.new_page(viewport={'width':w,'height':h});errs=[];g.on('pageerror',lambda e:errs.append(str(e)))
        g.goto(URL);g.click('#a');g.click('#sk')
        r=g.evaluate("""()=>{let out=0,mind=1e9;for(let n=0;n<300;n++){floor(9);const all=[...G.cats,...G.props].map(P);
          for(const a of all){if(a.y>H-80||a.y<60||a.x<15||a.x>W-15)out++}
          for(let i=0;i<all.length;i++)for(let j=i+1;j<all.length;j++)mind=Math.min(mind,dist(all[i],all[j]))}return[out,Math.round(mind)]}""")
        ms=g.evaluate("""()=>{floor(9);G.pause=false;touch={x:W/2,y:H/2,id:1};const t=performance.now();for(let i=0;i<600;i++){draw()}x.getImageData(0,0,1,1);return (performance.now()-t)/600}""")
        land=w>h and h<500
        if not land:
            ok(f'{w}x{h} alvos alcancaveis com o dedo',r[0]==0,f'fora={r[0]}');ok(f'{w}x{h} objetos sem sobrepor',r[1]>=30,f'min={r[1]}px')
        else: ok(f'{w}x{h} deitado pede para virar',g.evaluate("()=>typeof deitado==='function'&&deitado()"),f'min={r[1]}px')
        ok(f'{w}x{h} desenho {ms:.2f} ms/quadro',ms<8);ok(f'{w}x{h} sem erros',not errs,str(errs));g.close()
    g=b.new_page(viewport={'width':360,'height':640});errs=[];g.on('pageerror',lambda e:errs.append(str(e)))
    g.goto(URL);g.evaluate("localStorage.setItem('predio','99')");g.reload()
    ok('save corrompido nao quebra o menu',g.is_visible('#a') and not errs,str(errs));errs.clear()
    g.evaluate("localStorage.clear()");g.reload();g.click('#a');g.click('#sk')
    two=g.evaluate("""()=>{const ev=(t,id,X)=>cv.dispatchEvent(new PointerEvent(t,{pointerId:id,clientX:X,clientY:300,bubbles:true}));
      ev('pointerdown',1,100);ev('pointerdown',2,250);ev('pointerup',2,250);const r=!!touch&&touch.x===100;ev('pointerup',1,100);return r}""")
    ok('segundo dedo nao apaga a lanterna',two)
    ok('trocar de app apaga a lanterna',g.evaluate("()=>{touch={x:1,y:1,id:1};Object.defineProperty(document,'hidden',{value:true,configurable:true});document.dispatchEvent(new Event('visibilitychange'));return touch===null}"))
    g.evaluate("()=>{floor(3);G.lives=1;G.scare=.01;G.lives=0;update(.05)}");g.click('#a')
    ok('ser pego volta ao comodo com 3 vidas',g.evaluate("()=>G.f===3&&G.lives===3&&!G.pause&&G.bat===100"))
    g.evaluate("localStorage.setItem('predio','3')");g.reload();g.click('#k');ok('continuar retoma o save',g.evaluate("()=>G.f===3"))
    ok('fluxo sem erros',not errs,str(errs));errs.clear()
    r=g.evaluate("""()=>{const perm=a=>a.length<2?[a]:a.flatMap((v,i)=>perm([...a.slice(0,i),...a.slice(i+1)]).map(q=>[v,...q]));let bad=[];
      for(const i of[2,5,8])for(const o of perm([...Array(QUADRO[i])].map((_,k)=>k+1))){floor(i);const ids={};G.props.forEach(p=>{if(p.loot.startsWith('fus'))ids[+p.loot.slice(3)]=p});
        for(let v=0;v<5;v++)for(const n of o){const p=ids[n];if(!p.open)open(p)}if(!G.key)bad.push(i+':'+o)}return bad}""")
    ok('fusiveis em qualquer ordem soltam a chave',not r,str(r))
    r=g.evaluate("""()=>{floor(6);$('dlg').style.display='none';G.pause=false;const q=G.ghosts[0];q.fin=0;touch=null;let s=new Set();for(let n=0;n<200;n++){update(.05);s.add(q.est)}
      const volta=q.est==='patrulha'&&q.u>=0;q.fin=0;update(.05);for(let n=0;n<30;n++)update(.05);q.u=.5;q.v=.5;update(.05);return[volta,q.est,[...s].length]}""")
    ok('fantasma some e volta; BU com ele fora nao o manda embora de novo',r[0] and r[1]=='patrulha',str(r))
    ok('sem erros nos extras',not errs,str(errs));b.close()
