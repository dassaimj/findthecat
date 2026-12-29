/* retratos: [cor, desenho] por personagem; nomes novos ganham cor própria */
function face(w){const svg=(c,d)=>[c,`<svg class="face" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="23" fill="#2a2144" stroke="${c}" stroke-width="2"/>${d}</svg>`];
 const eyes='<circle cx="19" cy="25" r="2" fill="#221"/><circle cx="29" cy="25" r="2" fill="#221"/>';
 if(/zuleide/i.test(w))return svg('#f2a7d8',`<circle cx="24" cy="10" r="6" fill="#cfc8da"/><circle cx="24" cy="26" r="13" fill="#d9a27e"/><path d="M11 25Q11 12 24 13Q37 12 37 25Q31 17 24 18Q17 17 11 25" fill="#cfc8da"/>${eyes}<g fill="none" stroke="#5a3a6a" stroke-width="1.5"><circle cx="19" cy="25" r="4.5"/><circle cx="29" cy="25" r="4.5"/><path d="M23.5 25h1M19 33q5 3 10 0"/></g>`);
 if(/nina/i.test(w))return svg('#6fe3c5',`<path d="M9 38Q6 8 24 9Q42 8 39 38Z" fill="#4a2c22"/><circle cx="24" cy="26" r="12" fill="#c98f6a"/><path d="M12 23Q16 11 32 15L36 23Q24 16 12 23" fill="#4a2c22"/>${eyes}<path d="M20 32q4 3 8 0" fill="none" stroke="#5a2a2a" stroke-width="1.5"/>`);
 if(/amadeu/i.test(w))return svg('#9fd4ff','<path d="M11 41V23a13 13 0 0 1 26 0v18l-4-4-4 4-5-4-5 4-4-4Z" fill="#cfe9ff"/><ellipse cx="19" cy="22" rx="3" ry="4.5" fill="#10121f"/><ellipse cx="29" cy="22" rx="3" ry="4.5" fill="#10121f"/><ellipse cx="24" cy="32" rx="3" ry="4" fill="#10121f"/>');
 let h=0;for(const ch of w)h=(h*31+ch.charCodeAt(0))%360;return svg(`hsl(${h},70%,72%)`,`<text x="24" y="31" text-anchor="middle" font-size="20" font-weight="800" fill="hsl(${h},70%,72%)">${[...w][0]||'?'}</text>`)}
let typer=0;
function dialog(lines,done,choices){const d=$('dlg'),box=d.firstChild;let i=0,full=null;G.pause=true;touch=null;d.style.display='flex';
 const stop=()=>{clearInterval(typer);typer=0;full=null;d.onclick=null};
 const close=()=>{stop();d.style.display='none';G.pause=false;done&&done()};
 const show=()=>{stop();const[w,t]=lines[i],lastL=i===lines.length-1,[col,img]=face(w);
  box.style.borderColor=col;
  box.innerHTML=`<div class="who">${img}<b style="color:${col}">${w}</b></div><p>${t}</p>`+(lastL&&choices?choices.map((c,k)=>`<button class="big" id="c${k}">${c[0]}</button>`).join(''):`<button id="nx">${lastL?'Vamos':'Continuar'}</button>`+(choices?'':'<button class="sk" id="sk">Pular</button>'));
  if(lastL&&choices)choices.forEach((c,k)=>$('c'+k).onclick=()=>{stop();d.style.display='none';c[1]()});
  else{$('nx').onclick=()=>{if(lastL)return close();i++;show()};const k=$('sk');if(k)k.onclick=()=>{if(choices){i=lines.length-1;show()}else close()}}
  /* texto digitado: o resto fica transparente para a caixa não pular; toque completa */
  const el=box.querySelector('p');if(t.includes('<')||t.includes('&'))return;
  let n=0;const paint=()=>{el.textContent=t.slice(0,n);const r=document.createElement('span');r.className='rest';r.textContent=t.slice(n);el.append(r)};
  full=()=>{clearInterval(typer);typer=0;n=t.length;paint();full=null};paint();
  typer=setInterval(()=>{n+=1;paint();if(n>=t.length)full()},26);
  d.onclick=e=>{if(full&&!e.target.closest('button'))full()}};
 show()}
function hud(){const f=ROOMS[G.f];$('fl').textContent=(G.apagao?'🌑 ':'')+'Cômodo '+(G.f+1)+'/'+ROOMS.length;$('cats').textContent='🐱 '+G.cats.filter(c=>c.got).length+'/'+f.cats+(G.key?' 🔑':'');$('lv').textContent='❤️'.repeat(Math.max(0,G.lives))}
function audio(){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(!document.hidden)ac.resume()}catch(e){}amb()}
function tone(f,d,type,vol,pan=0,to){if(!sound||!ac||document.hidden)return;const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to){o.frequency.linearRampToValueAtTime(f*1.5,t+d*.3);o.frequency.exponentialRampToValueAtTime(to,t+d)}g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(vol,t+.03);g.gain.exponentialRampToValueAtTime(.001,t+d);let n=g;if(ac.createStereoPanner){n=ac.createStereoPanner();n.pan.value=clamp(pan,-1,1);g.connect(n)}o.connect(g);n.connect(ac.destination);o.onended=()=>{o.disconnect();g.disconnect();n.disconnect()};o.start(t);o.stop(t+d)}
/* trilha: um único conjunto de osciladores (zumbido desafinado + vento grave) e notas soltas */
let bgm=null;
function amb(){const want=sound&&!!ac&&!document.hidden;if(want===!!bgm)return;
 if(!want){const m=bgm;bgm=null;clearInterval(m.timer);const t=ac.currentTime;m.out.gain.cancelScheduledValues(t);m.out.gain.setValueAtTime(0,t);m.osc.forEach(o=>o.stop());m.out.disconnect();return}
 try{const t=ac.currentTime,out=ac.createGain(),lp=ac.createBiquadFilter(),osc=[];lp.type='lowpass';lp.frequency.value=420;out.gain.setValueAtTime(0,t);out.gain.linearRampToValueAtTime(1,t+2.5);lp.connect(out);out.connect(ac.destination);
  const mk=(f,type,v,dest)=>{const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;g.gain.value=v;o.connect(g);g.connect(dest);o.start();osc.push(o);return g};
  mk(55,'sine',.09,lp);mk(110,'triangle',.05,lp);mk(116.5,'triangle',.035,lp);const hi=mk(164.8,'sine',.02,lp);
  const lfo=ac.createOscillator(),depth=ac.createGain();lfo.frequency.value=.07;depth.gain.value=170;lfo.connect(depth);depth.connect(lp.frequency);lfo.start();osc.push(lfo);
  const l2=ac.createOscillator(),d2=ac.createGain();l2.frequency.value=.13;d2.gain.value=.018;l2.connect(d2);d2.connect(hi.gain);l2.start();osc.push(l2);
  const notes=[440,466.2,523.3,622.3,659.3];
  bgm={out,osc,timer:setInterval(()=>{if(Math.random()<.6){const f=notes[Math.random()*notes.length|0];tone(f,2.4,'sine',.025,rand(-.8,.8))}},3700)}}catch(e){bgm=null}}
document.addEventListener('visibilitychange',()=>{if(!ac)return;if(document.hidden){amb();ac.suspend&&ac.suspend()}else{ac.resume&&ac.resume();amb()}});
addEventListener('pagehide',()=>{if(bgm){const m=bgm;bgm=null;clearInterval(m.timer);m.osc.forEach(o=>o.stop());m.out.disconnect()}});
function ell(a,b,rx,ry,c){x.fillStyle=c;x.beginPath();x.ellipse(a,b,rx,ry,0,0,7);x.fill()}
function tri(a,b,c,d,e,f){x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.lineTo(e,f);x.fill()}
function box(a,b,w,h,c,r=3){x.fillStyle=c;x.beginPath();x.roundRect?x.roundRect(a,b,w,h,r):x.rect(a,b,w,h);x.fill();x.stroke()}
function cat(c){const{x:a,y:b}=P(c),rim='#fff6e8';ell(a,b+20,19,4,'#0006');
 x.lineCap='round';for(const[w,col]of[[9,rim],[6,c.col]]){x.strokeStyle=col;x.lineWidth=w;x.beginPath();x.moveTo(a+12,b+15);x.quadraticCurveTo(a+28,b+14,a+22+Math.sin(G.t*2+c.blink)*3,b-4);x.stroke()}
 x.strokeStyle=rim;x.lineWidth=3;x.lineJoin='round';
 const ears=()=>{tri(a-13,b-10,a-12,b-26,a-2,b-16);tri(a+13,b-10,a+12,b-26,a+2,b-16)};
 x.fillStyle=c.col;x.beginPath();x.ellipse(a,b+8,15,13,0,0,7);x.stroke();ears();x.stroke();x.beginPath();x.ellipse(a,b-6,14,12,0,0,7);x.stroke();
 ell(a,b+8,15,13,c.col);x.fillStyle=c.col;ears();ell(a,b-6,14,12,c.col);
 x.fillStyle='#e88ca0';tri(a-11,b-15,a-10.5,b-22,a-5,b-16.5);tri(a+11,b-15,a+10.5,b-22,a+5,b-16.5);
 if(c.col==='#8a8f99')ell(a,b+9,6,7,'#fff');
 ell(a-6,b+18,4.5,3,rim);ell(a+6,b+18,4.5,3,rim);
 ell(a-5,b-7,3.8,4.2,'#ffe66b');ell(a+5,b-7,3.8,4.2,'#ffe66b');ell(a-5,b-7,1.2,3.2,'#111');ell(a+5,b-7,1.2,3.2,'#111');
 x.fillStyle='#c0506a';tri(a-2.5,b-2,a+2.5,b-2,a,b+1);
 x.strokeStyle='#2a1c30';x.lineWidth=1;x.beginPath();for(const k of[-1,1]){x.moveTo(a+k*5,b);x.lineTo(a+k*19,b-3);x.moveTo(a+k*5,b+2);x.lineTo(a+k*18,b+4)}x.stroke();
 x.lineCap='butt';x.lineJoin='miter';ring(a,b,c.hold/1.1)}
function ring(a,b,k){if(k>0){x.strokeStyle='#6fe3a5';x.lineWidth=4;x.beginPath();x.arc(a,b,30,-1.57,-1.57+6.283*Math.min(1,k));x.stroke()}}
function prop(p){const{x:a,y:b}=P(p);x.save();x.globalAlpha=p.open?.4:1;x.translate(a,b);x.scale(p.s,p.s);x.strokeStyle='#e3d3ff';x.lineWidth=1.5;ell(0,29,27,4,'#0005');
 if(p.t===0){box(-20,-28,40,54,'#8d5f45');box(-23,-31,46,6,'#a8745a');for(const y of[-21,-5,11]){box(-16,y,32,13,'#6d4534');ell(0,y+6,3,2.5,'#ffd36b')}box(-18,26,6,4,'#6d4534',1);box(12,26,6,4,'#6d4534',1)}
 else if(p.t===1){box(-25,-20,50,30,'#7b58a8',9);box(-22,0,44,18,'#9a75c8');box(-30,-6,13,28,'#8a66b8',6);box(17,-6,13,28,'#8a66b8',6);x.beginPath();x.moveTo(0,-19);x.lineTo(0,17);x.stroke();box(-24,22,5,6,'#5a3b2c',1);box(19,22,5,6,'#5a3b2c',1)}
 else if(p.t===2){x.fillStyle='#b98a3c';x.beginPath();x.ellipse(0,-6,19,26,0,0,7);x.fill();x.stroke();ell(0,-6,14,21,'#6f8fb0');x.beginPath();x.moveTo(-9,-10);x.lineTo(3,-22);x.moveTo(-8,0);x.lineTo(8,-16);x.stroke();box(-3,19,6,8,'#b98a3c',1);box(-13,25,26,4,'#b98a3c',2)}
 else if(p.t===3){for(const[u,v,r]of[[-11,-10,-.7],[11,-12,.7],[0,-19,0],[-13,2,-1.1],[13,1,1.1]]){x.fillStyle='#4f9a6a';x.beginPath();x.ellipse(u,v,6,13,r,0,7);x.fill();x.stroke()}x.fillStyle='#c4683f';x.beginPath();x.moveTo(-14,7);x.lineTo(14,7);x.lineTo(9,27);x.lineTo(-9,27);x.closePath();x.fill();x.stroke();box(-16,4,32,6,'#d97d50',2)}
 else{box(-24,-4,48,30,'#a0784e');x.beginPath();x.moveTo(-24,-4);x.lineTo(24,26);x.moveTo(24,-4);x.lineTo(-24,26);x.stroke();box(-27,-10,54,8,'#bd9163');x.strokeStyle='#d8d4ee';x.lineWidth=1;x.beginPath();for(const k of[0,.5,1,1.57]){x.moveTo(-27,-30);x.lineTo(-27+Math.cos(k)*24,-30+Math.sin(k)*24)}x.stroke();for(const r of[9,17]){x.beginPath();x.arc(-27,-30,r,0,1.57);x.stroke()}}
 x.restore();ring(a,b,p.open?0:p.hold/1.2)}
function door(){const{x:a,y:b}=P(DOOR);x.fillStyle=ready()?'#c98b4a':'#4a3626';x.fillRect(a-22,b-4,44,46);ell(a+12,b+20,3,3,'#ffd36b');x.fillStyle='#fff';x.textAlign='center';x.font='12px system-ui';x.fillText(ready()?'SAIR':'🔒',a,b+22);ring(a,b+18,G.door)}
function ghost(a,b,s,al){x.save();x.translate(a,b+Math.sin(G.t*3)*4);x.scale(s,s);x.globalAlpha=al;x.fillStyle='#cfe9ff';x.beginPath();x.arc(0,-6,24,3.14,0);x.lineTo(24,28);for(let i=0;i<4;i++)x.quadraticCurveTo(18-i*12,16,12-i*12,28);x.closePath();x.fill();ell(-9,-8,5,8,'#10121f');ell(9,-8,5,8,'#10121f');ell(0,10,7,10,'#10121f');x.restore()}
function draw(){
 x.fillStyle='#06050b';x.fillRect(0,0,W,H);if(!G)return;if(deitado()){x.fillStyle='#c9a6ff';x.textAlign='center';x.font='700 20px system-ui';x.fillText('Vire o celular para jogar em pé 📱',W/2,H/2,W-24);return}const L=touch;
 /* relâmpago: o cômodo aparece inteiro e some devagar */
 if(G.flash>0&&G.scare<=0){door();G.props.forEach(prop);G.cats.forEach(c=>{if(!c.got)(c.dis?disfarce:cat)(c)});x.fillStyle=`rgba(6,5,11,${1-Math.min(1,G.flash/.6)*.75})`;x.fillRect(0,0,W,H)}
 if(L&&G.scare<=0){const r=R()*(traco('poeira')?.78:1)*(G.bat<20&&Math.random()<.15?.55:1);
  x.save();x.beginPath();x.arc(L.x,L.y,r,0,7);x.clip();x.fillStyle='#3b3052';x.fillRect(0,0,W,H);
  x.strokeStyle='#463a60';x.lineWidth=2;for(let i=0;i<W;i+=34){x.beginPath();x.moveTo(i,0);x.lineTo(i,H);x.stroke()}
  door();G.props.forEach(prop);G.cats.forEach(c=>{if(!c.got)(c.dis?disfarce:cat)(c);else if(c.pop>0)cat({...c,v:c.v-Math.sin(c.pop*3.14)*.06,hold:0})});G.ghosts.forEach(g=>{const p=P(g);ghost(p.x,p.y,1,.9)});
  const gr=x.createRadialGradient(L.x,L.y,r*.35,L.x,L.y,r);gr.addColorStop(0,'#06050b00');gr.addColorStop(.55,'#06050b00');gr.addColorStop(1,'#06050bfa');x.fillStyle=gr;x.fillRect(L.x-r,L.y-r,r*2,r*2);x.restore()}
 if(G.scare<=0){
  /* pistas no escuro: olhos que piscam e ondas de miado */
  for(const c of G.cats){if(c.got)continue;const{x:a,y:b}=P(c);if(!L&&!c.dis&&(G.t+c.blink)%6<.35){ell(a-5,b-7,2.5,2.5,'#ffe66b');ell(a+5,b-7,2.5,2.5,'#ffe66b')}
   if(c.ping>0){x.strokeStyle=`rgba(201,166,255,${c.ping*.5})`;x.lineWidth=2;x.beginPath();x.arc(a,b,(1-c.ping)*60+8,0,7);x.stroke()}}
  /* porta liberada: contorno dourado visível mesmo no escuro */
  if(ready()){const d=P(DOOR);x.strokeStyle=`rgba(255,211,107,${.6+.3*Math.sin(G.t*4)})`;x.lineWidth=3;x.strokeRect(d.x-25,d.y-7,50,52)}
  if(G.banner>0){x.globalAlpha=Math.min(1,G.banner);x.fillStyle='#c9a6ff';x.textAlign='center';x.font='800 30px system-ui';x.fillText(ROOMS[G.f].n,W/2,H*.3,W-24);x.font='600 16px system-ui';x.fillText('Ache '+ROOMS[G.f].cats+' gatos e '+(G.nf?G.nf+' fusíveis':'a chave'),W/2,H*.3+28);x.fillText(ROOMS[G.f].fl+(G.apagao?' · APAGÃO':''),W/2,H*.3-34);x.globalAlpha=1}
  if(G.nf){const bw=44,w=Math.max(170,G.nf*bw+16),px=W/2-w/2,py=H-116;x.fillStyle='#1c1630ee';x.fillRect(px,py,w,58);x.strokeStyle='#ffd36b';x.lineWidth=2;x.strokeRect(px,py,w,58);x.textAlign='center';x.fillStyle='#ffd36b';x.font='700 12px system-ui';x.fillText(G.fus===G.nf?'LUZ LIGADA':'QUADRO DE LUZ',W/2,py+15);
   for(let k=0;k<G.nf;k++){const bx=W/2-G.nf*bw/2+k*bw+5,lit=k<G.fus;x.fillStyle=lit?'#6fe3a5':'#3b3052';x.fillRect(bx,py+22,34,28);x.fillStyle=lit?'#0c2b1c':'#c9bfe6';x.font='800 16px system-ui';x.fillText(k+1,bx+17,py+42)}
   for(const p of G.props){if(!p.loot.startsWith('fus'))continue;const n=+p.loot.slice(3),q=P(p),volta=!p.open&&n===G.fus+1&&p.visto;if(p.open)p.visto=true;if((p.open&&n>G.fus)||volta){x.globalAlpha=volta?.6+.4*Math.sin(G.t*6):1;x.fillStyle='#ffd36b';x.font='800 18px system-ui';x.fillText('⚡'+n,q.x,q.y-32);x.globalAlpha=1}}}
  rodape()
 }else{x.fillStyle=Math.random()<.5?'#3a0614':'#06050b';x.fillRect(0,0,W,H);ghost(W/2+rand(-10,10),H/2+rand(-10,10),Math.min(W,H)/70*(1.6-G.scare*.4),1)}
 $('bat').firstChild.style.width=G.bat+'%';$('bat').firstChild.style.background=G.bat<20?'#ff5d73':'#ffd36b';
 $('fraca').style.display=G.bat<20?'block':'none';
}
/* quebra em linhas que cabem na largura, sem espremer a letra */
function linhas(t,max){const out=[''];for(const w of t.split(' ')){const k=out.length-1,n=out[k]?out[k]+' '+w:w;if(out[k]&&x.measureText(n).width>max)out.push(w);else out[k]=n}return out}
function aviso(t,base,cor){x.textAlign='center';x.fillStyle=cor;const l=linhas(t,W-24);l.forEach((s,k)=>x.fillText(s,W/2,base-(l.length-1-k)*20))}
/* tutorial da Portaria: uma frase por etapa. G.tut: 0 sem alerta ainda, 1 no primeiro alerta, 2 já passou */
function tutorial(){if(G.f!==0)return{};
 const alerta=!!touch&&G.ghosts.some(g=>g.est==='alerta'||g.est==='caca');
 if(alerta&&G.tut<2){G.tut=1;return{urgente:'Solte o dedo agora!'}}
 if(G.tut===1)G.tut=2;
 if(ready())return{dica:'Ilumine a porta'};
 if(G.cats.some(c=>c.got)||G.props.some(p=>p.open))return{};
 return{dica:touch?'Segure a luz até o anel fechar':'Toque e arraste: a luz aparece acima do dedo'}}
/* o rodapé mostra uma frase por vez, abaixo do quadro de luz; o alerta urgente vai no alto, longe do dedo */
function rodape(){const t=tutorial();x.font='700 16px system-ui';
 if(t.urgente){x.font='800 22px system-ui';x.fillStyle='#1c1630ee';const y=Math.max(134,H*.22);x.fillRect(12,y-28,W-24,42);x.textAlign='center';aviso(t.urgente,y,'#ff8d9d');return}
 const tip=t.dica||(ready()?'Ilumine a porta, lá em cima, para sair.':G.noteT>0?G.note:'');
 if(tip)aviso(tip,H-18,'#ffd36b');else if(!touch)aviso('Lanterna apagada. Toque e arraste.',H-18,'#8f84ad')}
function panel(h){$('ov').style.display='flex';$('ov').firstChild.innerHTML=h}
try{sound=localStorage.getItem('predio_som')!=='0'}catch(e){}
function alternarSom(){sound=!sound;try{localStorage.setItem('predio_som',sound?'1':'0')}catch(e){}if(sound)audio();else amb()}
/* iPhone só libera o áudio em alguns gestos: touchend e click também destravam */
['touchend','click'].forEach(n=>document.addEventListener(n,audio,true));
