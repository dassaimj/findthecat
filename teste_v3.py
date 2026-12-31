# roteiro v3: balões, 3 finais + bônus, lembranças, reload no meio do diálogo, desempenho
import re
from pathlib import Path
from playwright.sync_api import sync_playwright
D=Path(__file__).resolve().parent
html=(D/'index.html').read_text()
def ok(n,c,extra=''): print(('OK   ' if c else 'FALHA'),n,extra)
CHK="""window.MAUS=[];window.chk=(tag)=>{const d=$('dlg'),b=d.firstChild,p=b.querySelector('.bal p'),m=[];
 if(b.scrollHeight>b.clientHeight+1)m.push('rola '+(b.scrollHeight-b.clientHeight)+'px');
 if(p&&(p.scrollWidth>p.clientWidth+1))m.push('texto largo');
 for(const e of[b.querySelector('.bal'),...b.querySelectorAll('button')]){if(!e)continue;const r=e.getBoundingClientRect();if(r.top<0||r.bottom>innerHeight+1||r.left<0||r.right>innerWidth+1)m.push('fora da tela '+(e.id||'balao'))}
 if(m.length)MAUS.push([tag,p?p.textContent.slice(0,30):'',m.join(';')])}"""
BALOES="""()=>{MAUS.length=0;let n=0;const roda=(tag,abre)=>{for(const k of[0,1]){abre();for(let i=0;i<60&&$('dlg').style.display==='flex';i++){chk(tag);n++;const c=$('c'+k)||$('c0');if(c)c.click();else $('nx').click()}$('dlg').style.display='none';$('ov').style.display='none'}};
 floor(9);G.flags={};STORY.forEach((l,i)=>roda('STORY'+i,()=>{G.fim=false;dialog(l)}));
 for(const i in BONUS)roda('BONUS'+i,()=>dialog(BONUS[i][2]));
 for(const s of[true,false])roda('finale sino='+s,()=>{G.fim=false;G.sino=s;finale()});
 roda('inevitavel',()=>{G.fim=false;finalInevitavel()});return[n,MAUS]}"""
# joga a partida inteira; modo 0/1 = finais normais, 2 = insiste na verdade
JOGA="""async(modo)=>{const vistos={bonus:[],chefe:false,mem:0,salas:new Set()};let k=0;const zz=()=>new Promise(r=>setTimeout(r,0));
 for(let n=0;n<60000;n++){
  if($('ov').style.display==='flex'&&G.fim)break;
  if($('pzz')){const t=$('pzz').querySelector('h2').textContent;if(!vistos.bonus.includes(t))vistos.bonus.push(t);if(t.includes('Morador'))vistos.chefe=true;resolverPuzzle();
    for(let i=0;i<300&&$('pzz');i++)await new Promise(r=>setTimeout(r,20));continue}
  if($('dlg').style.display==='flex'){chk('jogo'+G.f);if($('nx')){$('nx').click();continue}
    const bs=[...$('dlg').querySelectorAll('.big')];
    if(/Entregar o recado/.test(bs[0].textContent)){bs[modo].click();continue}
    const flag=(STORY[G.f].find(l=>l.op)||{op:[]}).op.filter(o=>o[2]).map(o=>o[0]);
    let b=modo===2?bs.find(b=>flag.includes(b.textContent)):bs.filter(b=>!flag.includes(b.textContent))[modo?bs.length-2:0];(b||bs[0]).click();continue}
  if($('mem').style.display==='flex'){vistos.mem++;$('seg').click();continue}
  vistos.salas.add(G.f);G.ghosts.forEach(q=>q.grace=9);G.bat=100;
  const c=G.cats.find(c=>!c.got),pr=G.props.find(p=>!p.open);
  touch={...P(c||(!G.key||G.cats.filter(c=>c.got).length<ROOMS[G.f].cats?pr:DOOR)),id:1};update(.05)}
 return[vistos.salas.size,vistos.bonus,vistos.mem,$('ov').querySelector('h1')&&$('ov').querySelector('h1').textContent]}"""
with sync_playwright() as p:
    br=p.chromium.launch()
    for w,h in [(360,640),(320,568)]:
        V=f'{w}x{h}'
        cx=br.new_context(viewport={'width':w,'height':h},has_touch=True);g=cx.new_page();errs=[];g.on('pageerror',lambda e:errs.append(str(e)))
        g.route('http://predio.test/**',lambda r:r.fulfill(body=html,content_type='text/html; charset=utf-8'))
        g.goto('http://predio.test/');g.click('#a');g.click('#pular');g.evaluate(CHK)
        n,m=g.evaluate(BALOES);ok(f'{V} {n} balões sem corte',not m,str(m[:8]))
        longas=g.evaluate("""()=>{const a=[];const v=l=>l.forEach(x=>{if(x.op)x.op.forEach(o=>v(o[1]||[]));else if(x[1].length>90)a.push([x[1].length,x[1].slice(0,30)])});STORY.forEach(v);Object.values(BONUS).forEach(b=>v(b[2]));return a}""")
        ok(f'{V} falas até 90 caracteres',not longas,str(longas))
        # lembranças
        r=[]
        for i in range(10):
            g.evaluate(f"()=>{{floor({i});$('dlg').style.display='none';lembrar()}}");g.wait_for_timeout(1300)
            v=g.evaluate("""()=>{const d=$('mem').firstChild.getBoundingClientRect(),b=$('seg').getBoundingClientRect(),alt=$('mem').offsetHeight;return[Math.round(d.top),b.bottom<=innerHeight,(H-alt-48)/(H-70),Math.round(alt),$('mem').querySelector('p').textContent.length]}""")
            if not(v[0]>=0 and v[1] and v[2]>=.55): r.append([i+1,v])
            if i==9 or i==0: g.screenshot(path=f'/tmp/qa_mem{i}_{w}.png')
            g.evaluate("()=>{rev=null;$('mem').style.display='none';G.pause=false}")
        ok(f'{V} lembranças cabem sem cobrir a cena',not r,str(r))
        # legendas da introdução (quebradas em linhas; nenhuma pode passar de 3 linhas)
        legs=re.findall(r"'([^'\n]+)'",re.search(r"const leg=(.*);",(D/'src/arte.js').read_text()).group(1))
        q=g.evaluate("""([l,w])=>{const c=document.createElement('canvas').getContext('2d');c.font='700 9px system-ui';return l.map(t=>{const ls=[''];for(const p of t.split(' ')){const n=ls.length-1,u=(ls[n]+' '+p).trim();if(c.measureText(u).width>w/2-16&&ls[n])ls.push(p);else ls[n]=u}return ls.length})}""",[legs,w])
        ok(f'{V} legendas da intro em até 3 linhas',len(q)>=6 and max(q)<=3,str(q))
        # 3 finais e bônus
        for modo,esp in enumerate(['O recado entregue','A vela acesa','Final inevitável']):
            g.evaluate("localStorage.clear()");g.reload();g.evaluate(CHK);g.click('#a');g.click('#pular')
            r=g.evaluate(JOGA,modo);mm=g.evaluate("MAUS.slice(0,5)")
            bon=['Caixa de força','Encanamento']
            ok(f'{V} final {modo+1} "{esp}"',r[0]==10 and esp in (r[3] or '') and r[2]==10 and all(x in r[1] for x in bon) and (modo!=2 or len(r[1])==4) and not mm,str(r)+str(mm))
            g.screenshot(path=f'/tmp/qa_fim{modo}_{w}.png')
        # puzzles na tela
        for t in ['energia','agua','selo','chefe']:
            g.evaluate(f"()=>puzzle('{t}',()=>{{}})")
            v=g.evaluate("()=>{const e=$('pzz');return[e.scrollHeight-e.clientHeight,e.scrollWidth-e.clientWidth]}")
            ok(f'{V} puzzle {t} sem rolagem',v==[0,0],str(v));g.evaluate("resolverPuzzle()");g.wait_for_timeout(1100)
        # reload no meio do diálogo / do bônus
        def reload_em(nome,prep,cond):
            g.evaluate("localStorage.clear()");g.reload();g.evaluate("()=>{start(0,false,true)}");g.evaluate(prep);g.reload();g.click('#k')
            v=g.evaluate(cond);ok(f'{V} reload {nome}',bool(v[0]),str(v[1:]))
        reload_em('no meio do diálogo do cômodo 6',"()=>{$('dlg').style.display='none';enter(5);$('nx').click()}","()=>[G.f===5&&$('dlg').style.display==='flex'&&G.pause&&$('dlg').querySelector('p').textContent===STORY[5][0][1],G.f]")
        reload_em('dentro do puzzle de energia',"()=>{enter(4);while($('nx'))  {$('nx').click();if($('pzz'))break}}","()=>[G.f===4&&!G.flags.energia&&$('dlg').style.display==='flex',G.f,G.flags]")
        reload_em('depois de escolher insistir (flag não deve ficar se refizer a escolha)',
          "()=>{enter(0);while($('nx'))$('nx').click();$('c1').click()}",
          "()=>{while($('nx'))$('nx').click();if($('c0'))$('c0').click();return[!G.flags.v1,G.flags]}")
        reload_em('no diálogo final',"()=>{enter(9);$('dlg').style.display='none';G.pause=false;finale()}","()=>[G.f===9&&$('dlg').style.display==='flex',G.f]")
        # desempenho, CPU 4x mais lenta
        cdp=cx.new_cdp_session(g);cdp.send('Emulation.setCPUThrottlingRate',{'rate':4})
        ms=g.evaluate("""()=>{const med=f=>{const t=performance.now();for(let i=0;i<120;i++)f();x.getImageData(0,0,1,1);return +((performance.now()-t)/120).toFixed(1)};
          floor(9);$('dlg').style.display='none';G.pause=false;touch={x:W/2,y:H/2,id:1};const jogo=med(draw);lembrar();rev.t0-=900;const lemb=med(draw);rev=null;$('mem').style.display='none';return[jogo,lemb]}""")
        ok(f'{V} quadro com CPU 4x: jogo/lembrança ms',ms[0]<16 and ms[1]<33,str(ms));cdp.send('Emulation.setCPUThrottlingRate',{'rate':1})
        ok(f'{V} sem erros de página',not errs,str(errs[:3]));cx.close()
    br.close()
