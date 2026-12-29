function dialog(lines,done,choices){const d=$('dlg'),box=d.firstChild;let i=0;G.pause=true;touch=null;d.style.display='flex';
 const close=()=>{d.style.display='none';G.pause=false;done&&done()};
 const show=()=>{const[w,t]=lines[i],lastL=i===lines.length-1;
  box.innerHTML=`<b>${w}</b><p>${t}</p>`+(lastL&&choices?choices.map((c,k)=>`<button class="big" id="c${k}">${c[0]}</button>`).join(''):`<button id="nx">${lastL?'Vamos':'Continuar'}</button>`+(choices?'':'<button class="sk" id="sk">Pular</button>'));
  if(lastL&&choices)choices.forEach((c,k)=>$('c'+k).onclick=()=>{d.style.display='none';c[1]()});
  else{$('nx').onclick=()=>{if(lastL)return close();i++;show()};const k=$('sk');if(k)k.onclick=()=>{if(choices){i=lines.length-1;show()}else close()}}};
 show()}
function hud(){const f=ROOMS[G.f];$('fl').textContent=f.fl;$('cats').textContent='🐱 '+G.cats.filter(c=>c.got).length+'/'+f.cats+(G.key?' 🔑':'');$('lv').textContent='❤️'.repeat(Math.max(0,G.lives))}
function audio(){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume()}catch(e){}}
function tone(f,d,type,vol,pan=0,to){if(!sound||!ac)return;const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to){o.frequency.linearRampToValueAtTime(f*1.5,t+d*.3);o.frequency.exponentialRampToValueAtTime(to,t+d)}g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(vol,t+.03);g.gain.exponentialRampToValueAtTime(.001,t+d);let n=g;if(ac.createStereoPanner){n=ac.createStereoPanner();n.pan.value=clamp(pan,-1,1);g.connect(n)}o.connect(g);n.connect(ac.destination);o.start(t);o.stop(t+d)}
function ell(a,b,rx,ry,c){x.fillStyle=c;x.beginPath();x.ellipse(a,b,rx,ry,0,0,7);x.fill()}
function tri(a,b,c,d,e,f){x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.lineTo(e,f);x.fill()}
function cat(c){const{x:a,y:b}=P(c);ell(a,b+8,17,13,c.col);ell(a,b-6,14,12,c.col);x.fillStyle=c.col;tri(a-13,b-10,a-12,b-26,a-2,b-16);tri(a+13,b-10,a+12,b-26,a+2,b-16);
 ell(a-5,b-7,3.5,4,'#ffe66b');ell(a+5,b-7,3.5,4,'#ffe66b');ell(a-5,b-7,1,3,'#111');ell(a+5,b-7,1,3,'#111');
 ring(a,b,c.hold/1.1)}
function ring(a,b,k){if(k>0){x.strokeStyle='#6fe3a5';x.lineWidth=4;x.beginPath();x.arc(a,b,30,-1.57,-1.57+6.283*Math.min(1,k));x.stroke()}}
function prop(p){const{x:a,y:b}=P(p);x.save();x.globalAlpha=p.open?.35:1;x.translate(a,b);x.scale(p.s,p.s);x.fillStyle='#75599a';
 if(p.t===0){x.fillRect(-20,-28,40,56);x.fillStyle='#31254a';x.fillRect(-16,-22,32,10);x.fillRect(-16,-6,32,10);x.fillRect(-16,10,32,10)}
 else if(p.t===1){x.fillRect(-28,-4,56,20);x.fillRect(-28,-18,12,30);x.fillRect(16,-18,12,30)}
 else if(p.t===2){x.strokeStyle='#7a5c9e';x.lineWidth=5;x.strokeRect(-16,-22,32,40);ell(0,-6,7,9,'#2a2038')}
 else if(p.t===3){x.fillRect(-10,4,20,18);x.fillStyle='#35604a';ell(-8,-6,8,14,'#35604a');ell(8,-8,8,15,'#35604a')}
 else{x.strokeStyle='#8a86a8';x.lineWidth=1;for(let i=0;i<6;i++){x.beginPath();x.moveTo(0,0);x.lineTo(Math.cos(i)*26,Math.sin(i)*26);x.stroke()}for(const r of[9,18]){x.beginPath();x.arc(0,0,r,0,7);x.stroke()}}
 x.restore();ring(a,b,p.open?0:p.hold/1.2)}
function door(){const{x:a,y:b}=P(DOOR);x.fillStyle=ready()?'#c98b4a':'#4a3626';x.fillRect(a-22,b-4,44,46);ell(a+12,b+20,3,3,'#ffd36b');x.fillStyle='#fff';x.textAlign='center';x.font='12px system-ui';x.fillText(ready()?'SAIR':'🔒',a,b+22);ring(a,b+18,G.door)}
function ghost(a,b,s,al){x.save();x.translate(a,b+Math.sin(G.t*3)*4);x.scale(s,s);x.globalAlpha=al;x.fillStyle='#cfe9ff';x.beginPath();x.arc(0,-6,24,3.14,0);x.lineTo(24,28);for(let i=0;i<4;i++)x.quadraticCurveTo(18-i*12,16,12-i*12,28);x.closePath();x.fill();ell(-9,-8,5,8,'#10121f');ell(9,-8,5,8,'#10121f');ell(0,10,7,10,'#10121f');x.restore()}
function draw(){
 x.fillStyle='#06050b';x.fillRect(0,0,W,H);if(!G)return;if(deitado()){x.fillStyle='#c9a6ff';x.textAlign='center';x.font='700 20px system-ui';x.fillText('Vire o celular para jogar em pé 📱',W/2,H/2,W-24);return}const L=touch;
 if(L&&G.scare<=0){const r=R()*(G.bat<20&&Math.random()<.15?.55:1);
  x.save();x.beginPath();x.arc(L.x,L.y,r,0,7);x.clip();x.fillStyle='#3b3052';x.fillRect(0,0,W,H);
  x.strokeStyle='#463a60';x.lineWidth=2;for(let i=0;i<W;i+=34){x.beginPath();x.moveTo(i,0);x.lineTo(i,H);x.stroke()}
  door();G.props.forEach(prop);G.cats.filter(c=>!c.got).forEach(cat);G.ghosts.forEach(g=>{const p=P(g);ghost(p.x,p.y,1,.9)});
  const gr=x.createRadialGradient(L.x,L.y,r*.35,L.x,L.y,r);gr.addColorStop(0,'#06050b00');gr.addColorStop(.55,'#06050b00');gr.addColorStop(1,'#06050bfa');x.fillStyle=gr;x.fillRect(L.x-r,L.y-r,r*2,r*2);x.restore()}
 if(G.scare<=0){
  /* pistas no escuro: olhos que piscam e ondas de miado */
  for(const c of G.cats){if(c.got)continue;const{x:a,y:b}=P(c);if(!L&&(G.t+c.blink)%6<.35){ell(a-5,b-7,2.5,2.5,'#ffe66b');ell(a+5,b-7,2.5,2.5,'#ffe66b')}
   if(c.ping>0){x.strokeStyle=`rgba(201,166,255,${c.ping*.5})`;x.lineWidth=2;x.beginPath();x.arc(a,b,(1-c.ping)*60+8,0,7);x.stroke()}}
  if(!L){x.fillStyle='#8f84ad';x.textAlign='center';x.font='600 15px system-ui';x.fillText('Lanterna apagada. Toque e arraste.',W/2,H-70,W-24)}
  if(G.banner>0){x.globalAlpha=Math.min(1,G.banner);x.fillStyle='#c9a6ff';x.textAlign='center';x.font='800 30px system-ui';x.fillText(ROOMS[G.f].n,W/2,H*.3,W-24);x.font='600 16px system-ui';x.fillText('Ache '+ROOMS[G.f].cats+' gatos e a chave',W/2,H*.3+28);x.globalAlpha=1}
  const tip=ready()?'Ilumine a porta, lá em cima, para sair.':G.noteT>0?G.note:'';if(tip){x.fillStyle='#ffd36b';x.textAlign='center';x.font='700 16px system-ui';x.fillText(tip,W/2,H-44,W-90)}
 }else{x.fillStyle=Math.random()<.5?'#3a0614':'#06050b';x.fillRect(0,0,W,H);ghost(W/2+rand(-10,10),H/2+rand(-10,10),Math.min(W,H)/70*(1.6-G.scare*.4),1)}
 $('bat').firstChild.style.width=G.bat+'%';$('bat').firstChild.style.background=G.bat<20?'#ff5d73':'#ffd36b';
}
function panel(h){$('ov').style.display='flex';$('ov').firstChild.innerHTML=h}
$('snd').onclick=()=>{sound=!sound;$('snd').textContent=sound?'🔊':'🔇'};
