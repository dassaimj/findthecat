from playwright.sync_api import sync_playwright
from pathlib import Path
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
    ok('trocar de app abre a pausa',g.is_visible('#cont') and g.evaluate("G.pause"));g.click('#cont')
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
    ok('sem erros nos extras',not errs,str(errs));errs.clear()
    # roteiro x jogo, numa origem http simulada (em file:// o localStorage as vezes se perde no reload do teste)
    html=Path(__file__).resolve().with_name('index.html').read_text()
    g.route('http://predio.test/**',lambda r:r.fulfill(body=html,content_type='text/html; charset=utf-8'))
    g.goto('http://predio.test/');g.evaluate("localStorage.clear()");g.reload();g.click('#a');g.click('#sk')
    r=g.evaluate("""()=>{const t=i=>STORY[i].map(l=>l[1]).join(' '),num={3:/3 fusíveis|Três fusíveis/,4:/Quatro fusíveis/},bad=[];
      if(STORY.length!==ROOMS.length||LEMBRANCAS.length!==ROOMS.length)bad.push('tamanho');
      for(let i=0;i<ROOMS.length;i++){floor(i);if(QUADRO[i]&&!num[QUADRO[i]].test(t(i)))bad.push('fusivel '+i);
        const d=G.cats.filter(c=>c.dis).length;if(i===0?d!==0:d<1)bad.push('disfarce '+i);
        if(G.props.some(p=>p.loot==='sino')!==(i===9))bad.push('sino '+i)}
      if(!/almofada e de vaso/.test(t(1)))bad.push('aviso disfarce');if(!/dois/.test(t(6))||ROOMS[6].g!==2||ROOMS[5].g!==1)bad.push('vultos');return bad}""")
    ok('STORY bate com fusiveis, disfarces, vultos e sininho',not r,str(r))
    # save durante a lembranca
    for i,esp in ((3,4),(9,9)):
        g.evaluate(f"()=>{{floor({i});$('dlg').style.display='none';G.sino=true;lembrar()}}");g.reload()
        sv=g.evaluate("()=>[+localStorage.getItem('predio'),JSON.parse(localStorage.getItem('predio_run')).f]")
        g.click('#k');ok(f'fechar na lembranca do comodo {i+1} retoma no {esp+1}',sv==[esp,esp] and g.evaluate(f"()=>G.f==={esp}&&G.sino===false&&!G.parcial"),str(sv))
    g.click('#sk');g.click('#pa');g.click('#snd');g.reload()
    ok('mudo fica guardado',g.evaluate("()=>localStorage.getItem('predio_som')==='0'&&!sound"))
    g.evaluate("localStorage.clear()");g.reload()
    for ev in ('touchend','click'):
        ok(f'{ev} destrava o audio',g.evaluate(f"()=>{{ac=undefined;document.dispatchEvent(new Event('{ev}'));return !!ac}}"))
    # 3o final, rever finais e desafio
    g.click('#a');g.click('#sk')
    def final(k):
        for n in range(3):
            if g.is_visible('#c0'): break
            g.click('#nx')
        q=g.locator('#dlg .big').count();g.click(f'#c{k}')
        for n in range(12):
            if g.is_visible('#nx'): g.click('#nx')
        return q
    g.evaluate("()=>{floor(9);$('dlg').style.display='none';G.pause=false;const p=G.props.find(p=>p.loot==='sino');open(p);G.t=100;finale()}")
    q=final(2);a=g.inner_text('#ov')
    ok('sininho abre o 3o final',q==3 and 'Pai e filha' in a and 'Existem 3 finais.' in a,str(q))
    rec=g.evaluate("localStorage.getItem('predio_recorde')");g.click('#v');q=final(0);a=g.inner_text('#ov')
    ok('rever finais nao muda tempo nem recorde',q==3 and '1:40' in a and 'Novo recorde' in a and g.evaluate("localStorage.getItem('predio_recorde')")==rec and g.evaluate("G.t")==100)
    g.evaluate("()=>{window.enviado=null;Object.defineProperty(navigator,'share',{value:d=>{enviado=d.text;return Promise.resolve()},configurable:true})}");g.click('#b')
    tx=g.evaluate("enviado");ok('desafio com nota e tempo, sem link fora de http','Nota S em 1:40' in tx and 'Consegue S' in tx and 'file:' not in tx,tx)
    g.evaluate("""()=>{window.copiado=null;Object.defineProperty(navigator,'share',{value:()=>Promise.reject(new Error('x')),configurable:true});
      Object.defineProperty(navigator,'clipboard',{value:{writeText:t=>{copiado=t;return Promise.resolve()}},configurable:true})}""");g.click('#b');g.wait_for_timeout(100)
    ok('sem compartilhar, copia',g.evaluate("copiado")==tx)
    tx=g.evaluate("textoDesafio('x')");ok('desafio inclui o link em http','http://predio.test/' in tx,tx)
    g.click('#a');g.click('#sk');g.evaluate("()=>{floor(9);G.pause=false;finale()}")
    g.click('#nx');ok('sem sininho so ha 2 escolhas',g.locator('#dlg .big').count()==2)
    ok('sem erros nos novos testes',not errs,str(errs));errs.clear()
    # bateria: bot visita gatos e moveis em ordem aleatoria (180 px/s e 0,5 s de pausa por alvo)
    g.goto('http://predio.test/');g.evaluate("localStorage.clear()");g.reload();g.click('#a');g.click('#sk')
    g.click('#pa');ok('botao de pausa para o jogo',g.evaluate("G.pause&&!touch") and g.is_visible('#sair'))
    g.click('#como');g.click('#volta');g.click('#sair');ok('menu pela pausa, com como jogar',g.is_visible('#a') and g.is_visible('#como') and not g.is_visible('#pz'))
    g.evaluate("G=null;localStorage.setItem('predio','3')");g.reload()
    ok('com save, continuar vem primeiro e amarelo',g.evaluate("(()=>{const k=document.querySelector('#ov button');return k.id==='k'&&k.className===''&&$('a').className==='sec'})()"))
    g.click('#a');ok('recomecar pede confirmacao',g.is_visible('#sim') and g.evaluate("localStorage.getItem('predio')")=='3')
    g.click('#volta');g.click('#a');g.click('#sim');g.click('#sk');ok('confirmado, volta a Portaria',g.evaluate("G.f===0"))
    r=g.evaluate(r"""([vel,pausa,N])=>{sound=false;const out=[];
 for(let i=0;i<ROOMS.length;i++){let ok=0,soma=0;
  for(let n=0;n<N;n++){G.pause=false;G.scare=0;floor(i);const pos={x:W/2,y:H/2};let alvo=null,espera=0;
   for(let k=0;k<12000&&!ready()&&G.bat>0;k++){
    const gatos=G.cats.filter(c=>!c.got),pool=[...gatos,...G.props.filter(p=>!p.open)];
    if(!alvo||!pool.includes(alvo)){alvo=pool[Math.random()*pool.length|0];espera=pausa}
    const perto=gatos.find(c=>dist(P(c),P(alvo))<R()*.45);if(perto)alvo=perto;
    const q=P(alvo),d=dist(pos,q),s=Math.min(d,vel*.05);
    if(espera>0)espera-=.05;else if(d>0){pos.x+=(q.x-pos.x)/d*s;pos.y+=(q.y-pos.y)/d*s}
    G.ghosts.forEach(g=>g.grace=9e9);touch={x:pos.x,y:pos.y,id:1};update(.05)}
   const fim=G.bat-(dist(pos,P(DOOR))/vel+1)*1.3;if(ready()&&fim>0){ok++;soma+=fim}touch=null}
  out.push([i+1,Math.round(ok*100/N),Math.round(soma/(ok||1))])}
 $('ov').style.display='none';G.pause=false;return out}""",[180,.5,200])
    ok('bateria basta em 95% das tentativas em todo comodo',all(c[1]>=95 for c in r) and not errs,str([c[1] for c in r]));b.close()
