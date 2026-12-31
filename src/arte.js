/* arte.js: sprites pixelizados por código, intro, corredores e balões de conversa */
const SPR={};
/* grade 32x48, pés em y=47; [cor,x,y,w,h] */
const ARTE={
hero(p,f){p('#33222a',12,36,4,9);p('#33222a',17,36,4,9);p('#8a4b2f',11,43,5,5);p('#8a4b2f',17,43,6,5);
 p('#8e3f2c',7,8,4,9);p('#8e3f2c',6,14,3,7+f);
 p('#e0a81e',10,22,13,15);p('#ffd23f',11,22,5,14);p('#a87410',16,23,1,14);p('#e0a81e',7,23,3,11);p('#e0a81e',23,23,3,9);p('#d99a72',7,34,3,3);p('#d99a72',24,31,3,3);
 p('#5b4230',9,23,2,3);p('#5b4230',11,25,2,3);p('#5b4230',13,28,2,3);p('#8a623c',15,31,7,6);p('#ffd36b',18,32,2,2);
 p('#c7c3d6',26,31,4,3);p('#ffe9a0',30,30,2,5);
 p('#e8b08a',11,8,12,11);p('#8e3f2c',10,5,13,5);p('#8e3f2c',9,8,3,8);p('#8e3f2c',21,8,3,5);p('#b85a38',13,5,7,2);
 p('#241a22',14,13,2,2);p('#241a22',19,13,2,2);p('#a85a55',16,17,3,1);p('#e8485c',11,19,12,4);p('#e8485c',20,22,3,6+f)},
senhora(p,f){p('#2b2130',11,44,5,4);p('#2b2130',18,44,5,4);p('#4b3f63',9,30,15,15);p('#3b3150',13,32,2,13);p('#3b3150',19,32,2,13);
 p('#4b3f63',10,23,13,8);p('#a34f7c',8,21,17,6);p('#a34f7c',10,27,13,3);p('#a34f7c',13,30,7,2);p('#a34f7c',16,32,2,2);p('#c4709c',8,21,17,2);p('#ffd36b',16,24,2,2);
 p('#d9a684',7,31,3,3);p('#a34f7c',7,26,3,5);p('#a34f7c',23,26,3,4);
 p('#7a5236',26,29,2,19);p('#7a5236',23,28,5,2);p('#d9a684',23,29,3,3);
 p('#d9a684',11,10+f,12,11);p('#d7d2e0',10,7+f,14,5);p('#d7d2e0',10,11+f,3,6);p('#d7d2e0',22,11+f,2,6);p('#d7d2e0',13,3+f,8,5);p('#b8b2c6',15,4+f,4,1);
 p('#33243a',13,14+f,4,3);p('#33243a',19,14+f,4,3);p('#cfe9ff',14,15+f,2,1);p('#cfe9ff',20,15+f,2,1);p('#33243a',17,14+f,2,1);p('#8a4a4a',15,19+f,5,1);p('#8a4a4a',14,20+f,1,1);p('#8a4a4a',20,20+f,1,1)},
zelador(p,f){p('#26222a',10,43,6,5);p('#26222a',18,43,6,5);p('#4e5a3c',11,33,5,11);p('#4e5a3c',18,33,5,11);
 p('#8a8474',9,21,16,13);p('#5f6b48',12,25,10,10);p('#5f6b48',12,21,2,5);p('#5f6b48',20,21,2,5);p('#ffd36b',12,26,2,2);p('#ffd36b',20,26,2,2);p('#3a2c20',10,33,14,2);
 p('#8a8474',6,22,3,10);p('#d39b78',6,32,3,3);p('#8a8474',25,22,3,8);p('#d39b78',26,28,3,3);
 p('#9a6b42',28,7,2,36);p('#b9b4a8',25,41,7,3);for(let k=0;k<4;k++)p('#d8d3c4',25+k*2,44,1,3+(k+f)%2);
 p('#ffd36b',9,34,3,3);p('#20180f',10,35,1,1);p('#ffd36b',8,37,1,4+f);p('#ffd36b',10,37,1,5-f);p('#e0b24a',12,36,1,4);
 p('#d39b78',11,10,12,11);p('#c9c5cf',10,13,2,5);p('#c9c5cf',22,13,2,5);p('#3d4a5c',10,6,14,5);p('#3d4a5c',19,10,7,2);p('#56657a',12,6,8,1);
 p('#5a4a50',13,12,4,1);p('#5a4a50',19,12,4,1);p('#20151c',14,14,2,1);p('#20151c',20,14,2,1);p('#b97862',16,15,3,3);p('#c9c5cf',13,18,9,2);p('#c9c5cf',12,19,2,3);p('#c9c5cf',21,19,2,3);p('#7a3b3b',16,21,3,1)},
fantasma(p,f){const c='#bfe4ff';p(c,12,6,9,3);p(c,10,9,13,3);p(c,9,12,15,22);p(c,6,22+f,3,9);p(c,24,21-f,3,9);p('#9fcdf2',20,12,4,22);
 for(let k=0;k<4;k++)p(c,9+k*4,34,3,4+((k+f)%2)*4);p('#12142a',12,14,3,5);p('#12142a',19,14,3,5);p('#12142a',15,23,4,6);p('#e8f6ff',11,10,3,4)},
gata(p,f){const c='#8a8f99';p(c,9,33,14,13);p(c,10,31,12,2);p('#e9e6f2',13,37,6,8);p(c,9,45,5,3);p(c,18,45,5,3);p(c,23,42,5,3);p(c,26,34+f,3,9-f);
 p(c,8,20,16,12);p(c,8,15,4,5);p(c,20,15,4,5);p('#e88ca0',9,17,2,3);p('#e88ca0',21,17,2,3);p('#ffe66b',11,23,3,3);p('#ffe66b',18,23,3,3);p('#111',12,23,1,3);p('#111',19,23,1,3);p('#c0506a',15,27,2,2)}};
ARTE.outro=(p)=>{p('#2d2a40',11,34,4,14);p('#2d2a40',18,34,4,14);p('#6a5aa0',9,21,15,15);p('#d9a27e',11,9,12,12);p('#3a2a30',10,6,14,5);p('#221',14,14,2,2);p('#221',19,14,2,2)};
/* aceita ids do contrato e os nomes antigos da história */
function idArte(w){if(ARTE[w])return w;w=String(w);if(typeof PERSONAGENS==='object')for(const k in PERSONAGENS){const n=PERSONAGENS[k];if(w===((n&&n.nome)||n)&&ARTE[k])return k}
 return /zuleide/i.test(w)?'senhora':/nina/i.test(w)?'hero':/amadeu/i.test(w)?'fantasma':'outro'}
function nomeDe(w){const p=typeof PERSONAGENS==='object'&&PERSONAGENS[w];if(p)return p.nome||p;return{hero:'Heroína',senhora:'Senhora',zelador:'Zelador',fantasma:'Fantasma',gata:'Gata'}[w]||w}
function folha(id,f){const key=id+f;if(SPR[key])return SPR[key];const mk=()=>{const c=document.createElement('canvas');c.width=34;c.height=50;return c};
 const base=mk(),b=base.getContext('2d');ARTE[id]((c,a,e,w,h)=>{b.fillStyle=c;b.fillRect(a+1,e+1,w,h)},f);
 const sil=mk(),s=sil.getContext('2d');s.drawImage(base,0,0);s.globalCompositeOperation='source-in';s.fillStyle='#140d1c';s.fillRect(0,0,34,50);
 const out=mk(),o=out.getContext('2d');for(const[a,e]of[[1,0],[-1,0],[0,1],[0,-1]])o.drawImage(sil,a,e);o.drawImage(base,0,0);return SPR[key]=out}
/* cx = centro, pes_y = chão, altura = altura do corpo em px (a gata ocupa a parte baixa) */
function spr(ctx,id,cx,pes_y,altura,t){id=idArte(id);const s=altura/48,f=Math.floor((t||0)*2)%2;ctx.save();ctx.imageSmoothingEnabled=false;
 if(id==='fantasma'){ctx.globalAlpha*=.85;pes_y+=Math.sin((t||0)*3)*3*s-3*s}ctx.drawImage(folha(id,f),cx-17*s,pes_y-49*s,34*s,50*s);ctx.restore()}

/* ---------- corredor ---------- */
function corredor(i){const chao=136,cores=['#4a3550','#2f4a55','#55402f','#354a38','#4d3346'],c=cores[(i/2|0)%5];x.save();
 const r=(k,a,b,w,h)=>{x.fillStyle=k;x.fillRect(a,b,w,h)};
 r(c,0,58,W,chao-58);for(let a=6;a<W;a+=22)r('#ffffff0d',a,62,4,44);r('#2a1c24',0,106,W,chao-106);for(let a=4;a<W;a+=30)r('#4a3038',a,111,22,20);r('#7a5a48',0,104,W,4);r('#1a1016',0,chao-3,W,5);r('#7a5a48',0,58,W,4);
 for(let b=chao+2,k=0;b<H;b+=26,k++){r('#2c202c',0,b,W,1);for(let a=(k%3)*40;a<W;a+=120)r('#2c202c',a,b,1,26)}
 r('#5a2436',W/2-30,chao+2,60,H-chao);r('#a8794a',W/2-26,chao+2,2,H-chao);r('#a8794a',W/2+24,chao+2,2,H-chao);
 for(const s of[-1,1]){const a=W/2+s*46;r('#c9a25a',a-2,84,4,12);r('#ffd98a',a-6,74,12,10);r('#ffd98a22',a-13,68,26,22);
  const d=W/2+s*Math.min(W*.36,190);r('#24141a',d-20,70,40,chao-70);r('#6b4630',d-17,73,34,chao-73);r('#533522',d-12,80,24,22);r('#ffd36b',d+s*-10,108,4,4);r('#d8c48a',d-9,64,18,9);x.fillStyle='#2a1a10';x.font='700 8px monospace';x.textAlign='center';x.fillText((i/2|0)+'0'+(s<0?1:2),d,71)}
 x.strokeStyle='#120a14';x.lineWidth=2;x.beginPath();const q=30+i*37%(W-60);x.moveTo(q,60);x.lineTo(q+8,74);x.lineTo(q+2,86);x.lineTo(q+12,100);x.moveTo(q+8,74);x.lineTo(q+18,80);x.stroke();
 r('#59636e',7,58,7,H);r('#8b96a0',8,58,2,H);for(let b=120;b<H;b+=90)r('#3d454e',5,b,11,6);
 x.strokeStyle='#d8d4ee55';x.lineWidth=1;x.beginPath();for(const k of[0,.5,1,1.57]){x.moveTo(W,58);x.lineTo(W-Math.cos(k)*40,58+Math.sin(k)*40)}x.stroke();for(const k of[14,28]){x.beginPath();x.arc(W,58,k,1.57,3.14);x.stroke()}
 for(let k=0;k<7;k++){const a=(k*97+i*53)%W,b=chao+20+(k*131+i*29)%Math.max(60,H-chao-60);r('#6a5a60',a,b,5,3);r('#4a3c48',a+6,b+3,3,2)}
 if(i>=8){r('#3a2418',0,62,W,6);for(let a=40;a<W;a+=110)r('#3a2418',a,58,8,48)}
 x.restore()}
const portaBase=door;door=function(){corredor(G.f);portaBase()};

/* ---------- introdução ---------- */
function intro(done){const cv2=document.createElement('canvas'),bt=document.createElement('button');
 cv2.id='intro';cv2.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:6;background:#0a0818;image-rendering:pixelated';
 bt.id='pular';bt.textContent='Pular';bt.style.cssText='position:fixed;right:10px;top:10px;z-index:7;border:0;border-radius:10px;padding:10px 18px;background:#ffffff2a;color:#fff;font:700 15px system-ui';
 document.body.append(cv2,bt);const c=cv2.getContext('2d'),t0=performance.now();let fim=false,raf;
 const sair=()=>{if(fim)return;fim=true;cancelAnimationFrame(raf);clearTimeout(timer);cv2.remove();bt.remove();done&&done()};
 const timer=setTimeout(sair,18500);bt.onclick=sair;
 const frame=()=>{if(fim)return;const t=(performance.now()-t0)/1000,w=Math.round(innerWidth/2),h=Math.round(innerHeight/2);if(cv2.width!==w||cv2.height!==h){cv2.width=w;cv2.height=h}
  const r=(k,a,b,l,m)=>{c.fillStyle=k;c.fillRect(a|0,b|0,l|0,m|0)},el=(k,a,b,rx,ry)=>{c.fillStyle=k;c.beginPath();c.ellipse(a,b,rx,ry,0,0,7);c.fill()};
  const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#0a0818');g.addColorStop(1,'#3a2450');c.fillStyle=g;c.fillRect(0,0,w,h);
  for(let k=0;k<50;k++)r((k+(t*3|0))%11?'#ffffff88':'#ffffff22',k*73%w,k*41%(h*.6),1,1);
  const chao=h*.8,bw=Math.min(w*.74,190),bh=Math.min(h*.5,bw*1.25),bx=(w-bw)/2,by=chao-bh,cx=w/2,ny=by-h*.09;
  el('#e9e4c8',w-22,34,11,11);el('#0e0b20',w-18,31,10,10);
  /* nuvem espectral: redemoinho verde-azulado com véus que descem até o prédio */
  el('#5fe0b018',cx,ny,bw*.75,38);
  for(let k=0;k<26;k++){const a=k*.83+t*(.35+k%3*.12),d=(k%9)/9*bw*.55+6;el(['#3f7a78aa','#62b7a088','#7b5aa888','#a8f0d066'][k%4],cx+Math.cos(a)*d,ny+Math.sin(a)*d*.3,9+k%5*3,6+k%4*2)}
  c.strokeStyle='#a8f0d055';c.lineWidth=2;for(let k=0;k<5;k++){const a=cx+(k-2)*bw*.2;c.beginPath();c.moveTo(a,ny+8);c.bezierCurveTo(a+Math.sin(t*2+k)*18,ny+28,a-Math.sin(t*1.6+k)*18,by+12,a+Math.sin(t+k)*10,by+28+k%2*20);c.stroke()}
  for(const s of[-1,1])el('#eafff6',cx+s*13,ny,4,2+Math.abs(Math.sin(t*1.3))*2);
  if(t%3.1<.14){c.strokeStyle='#eafff6';c.lineWidth=1;c.beginPath();c.moveTo(cx+20,ny+8);c.lineTo(cx+12,ny+22);c.lineTo(cx+22,ny+22);c.lineTo(cx+14,by+6);c.stroke()}
  /* prédio */
  r('#4a3a4e',bx,by,bw,bh);r('#6a5262',bx-4,by-4,bw*.62,6);r('#6a5262',bx+bw*.8,by+6,bw*.2+4,5);
  r('#0e0b20',bx+bw*.62,by-5,bw*.18,11);c.fillStyle='#4a3a4e';c.beginPath();c.moveTo(bx+bw*.62,by+6);c.lineTo(bx+bw*.68,by+2);c.lineTo(bx+bw*.72,by+9);c.lineTo(bx+bw*.8,by+6);c.fill();
  for(let k=0;k<40;k++)r('#3a2c40',bx+k*47%(bw-8),by+10+k*31%(bh-16),7,3);
  const jw=bw*.13,jh=bh*.11;for(let f=0;f<4;f++){const jy=by+12+f*bh*.19;r('#6a5262',bx,jy+jh+5,bw,3);for(let k=0;k<4;k++){const jx=bx+bw*.08+k*bw*.235,n=(f*4+k)*7%11;
    r('#20162a',jx-2,jy-2,jw+4,jh+4);r(n===3?'#ffd36b':n===6&&t%2<1.4?'#8fe8c8':'#120d20',jx,jy,jw,jh);r('#4a3a4e',jx+jw/2,jy,1,jh);
    if(n%4===1){c.strokeStyle='#8a5c3c';c.lineWidth=3;c.beginPath();c.moveTo(jx-2,jy+2);c.lineTo(jx+jw+2,jy+jh-2);c.moveTo(jx+jw+2,jy+3);c.lineTo(jx-2,jy+jh-1);c.stroke()}
    if(n%5===2){r('#cfc8da55',jx,jy,4,1);r('#cfc8da55',jx+1,jy+1,1,4)}
    if(n===3){r('#20162a',jx+jw*.25,jy+jh*.35,jw*.3,jh*.65)}}}
  c.strokeStyle='#150e1c';c.lineWidth=1.5;for(const[u,v]of[[.04,.05],[.72,.3],[.3,.55],[.93,.68]]){let a=bx+bw*u,b=by+bh*v;c.beginPath();c.moveTo(a,b);for(let k=0;k<6;k++){a+=k%2?7:-3;b+=8;c.lineTo(a,b)}c.stroke()}
  const ab=clamp((t-11.5)/1,0,1),dw=bw*.2,dh=bh*.2,dx=cx-dw/2,dy=chao-dh;r('#20162a',dx-3,dy-3,dw+6,dh+3);r(ab?'#e8a94e':'#5a3b2c',dx,dy,dw,dh);r('#5a3b2c',dx,dy,dw*(1-ab*.85),dh);
  r('#7a6070',dx-8,chao-2,dw+16,4);r('#171022',0,chao+2,w,h-chao);r('#241a30',0,chao+10,w,3);
  for(let k=0;k<12;k++)r('#0c0814',k*31%w,chao-6-k%3*3,2,8+k%3*3);
  const alt=Math.max(34,bh*.27),hx=-20+(dx-alt*.28+20)*clamp((t-5)/5,0,1);
  if(ab>.5)spr(c,'senhora',cx+dw*.12,chao,alt,t);
  spr(c,'hero',hx,chao+4+(t>5&&t<10?Math.abs(Math.sin(t*9))*-2:0),alt,t);
  const leg=['Um prédio antigo. Abandonado pelo tempo...','Mas nem todas as histórias terminam quando alguém vai embora.','A névoa nunca se dissipa. E há luzes que insistem em acender.','Nika Vale chegou. Bateu à porta.','Vera: Demorou. E não limpe os pés aí.','Vera: Entre logo. Antes que ele perceba.'][Math.min(5,t/3|0)];
  c.font='700 9px system-ui';c.textAlign='center';const ls=[''];for(const p of leg.split(' ')){const n=ls.length-1,u=(ls[n]+' '+p).trim();if(c.measureText(u).width>w-16&&ls[n])ls.push(p);else ls[n]=u}
  r('#0a0818dd',0,h-20-ls.length*11,w,11+ls.length*11);c.fillStyle='#f4efff';ls.forEach((l,k)=>c.fillText(l,cx,h-7-ls.length*11+k*11,w-10));
  raf=requestAnimationFrame(frame)};frame()}

/* ---------- balões de conversa ---------- */
{const s=document.createElement('style');s.textContent=`
#dlg{padding:10px;background:#06050b}
#dlg>div{max-width:420px;background:none;border:0;padding:0;display:flex;flex-direction:column;max-height:100%;overflow-y:auto}
#dlg .bal{position:relative;background:#fdf8ee;color:#22182e;border:3px solid var(--c);border-radius:16px;padding:10px 12px;margin-bottom:14px}
#dlg .bal:after{content:'';position:absolute;bottom:-13px;left:var(--tx);width:16px;height:16px;background:#fdf8ee;border:solid var(--c);border-width:0 3px 3px 0;transform:translateY(-3px) rotate(45deg)}
#dlg .bal b{color:#6b2f8a;margin:0 0 2px;font-size:15px}
#dlg .bal p{margin:0;min-height:66px}
#dlg canvas{display:block;width:100%;height:auto;flex:none}
#dlg .nav{display:flex;justify-content:space-between;gap:8px;margin-top:8px}
#dlg .sk{float:none;margin-left:auto}
#dlg .big{margin-top:6px}`;document.head.append(s)}
let palcoRaf=0;
dialog=function(lines,done,choices){const d=$('dlg'),box=d.firstChild;let i=0,full=null,lados=['hero',null],falando='hero';lines=lines.slice();G.pause=true;touch=null;d.style.display='flex';
 const stop=()=>{clearInterval(typer);typer=0;full=null;d.onclick=null;cancelAnimationFrame(palcoRaf)};
 const close=()=>{stop();d.style.display='none';G.pause=false;done&&done()};
 const palco=cv3=>{const c=cv3.getContext('2d');const f=()=>{c.clearRect(0,0,400,190);c.fillStyle='#2a1f3c';c.fillRect(0,168,400,22);c.fillStyle='#7a5a48';c.fillRect(0,168,400,3);
   const t=performance.now()/1000;lados.forEach((w,k)=>{if(!w)return;const eu=w===falando;c.globalAlpha=eu?1:.5;spr(c,w,k?305:95,178,eu?172:156,eu?t:0)});c.globalAlpha=1;palcoRaf=requestAnimationFrame(f)};f()};
 const show=()=>{stop();if(i>=lines.length)return close();const l=lines[i],op=l&&l.op;
  let w,t;if(op){const a=lines[i-1];[w,t]=a&&!a.op?a:['hero','...']}else[w,t]=l;
  const id=idArte(w),k=id==='hero'?0:1;lados[k]=id==='outro'?'outro':id;falando=lados[k];
  const lastL=i===lines.length-1,fim=lastL&&choices&&!op,bts=op?op:fim?choices:null;
  box.innerHTML=`<div class="bal" style="--c:${['#2fb3a6','#a34f7c'][k]};--tx:${k?72:20}%"><b>${nomeDe(w)}</b><p>${t}</p></div><canvas width="400" height="190" aria-hidden="true"></canvas>`+
   (bts?bts.map((o,n)=>`<button class="big" id="c${n}">${o[0]}</button>`).join(''):`<div class="nav"><button id="nx">${lastL?'Vamos':'Continuar'}</button>${lastL?'':'<button class="sk" id="sk">Pular</button>'}</div>`);
  palco(box.querySelector('canvas'));
  if(op){op.forEach((o,n)=>$('c'+n).onclick=()=>{if(o[2]){G.flags=G.flags||{};G.flags[o[2]]=true}lines.splice(i,1,...(o[1]||[]));show()});return}
  if(fim){choices.forEach((o,n)=>$('c'+n).onclick=()=>{stop();d.style.display='none';o[1]()})}
  else{$('nx').onclick=()=>{i++;show()};const s=$('sk');if(s)s.onclick=()=>{let j=lines.findIndex((v,n)=>n>i&&v.op);if(j<0){if(!choices)return close();j=lines.length-1}i=j;show()}}
  const el=box.querySelector('p');if(t.includes('<')||t.includes('&'))return;
  let n=0;const paint=()=>{el.textContent=t.slice(0,n);const r=document.createElement('span');r.className='rest';r.textContent=t.slice(n);el.append(r)};
  full=()=>{clearInterval(typer);typer=0;n=t.length;paint();full=null};paint();
  typer=setInterval(()=>{n+=1;paint();if(n>=t.length)full()},26);
  d.onclick=e=>{if(full&&!e.target.closest('button'))full()}};
 show()};
