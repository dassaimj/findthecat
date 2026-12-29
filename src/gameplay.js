/* coordenadas 0..1 para sobreviver a rotação de tela */
const P=o=>({x:o.u*W,y:90+o.v*(H-220)});
function ghostAt(){const e=Math.random()<.5;return{u:e?rand(0,.15):rand(.85,1),v:rand(0,1),tu:rand(0,1),tv:rand(0,1),grace:2.5}}
const deitado=()=>H<500&&W>H;
const ready=()=>G.key&&G.cats.filter(c=>c.got).length===ROOMS[G.f].cats;
function update(dt){
 if(G.pause)return;if(deitado()){touch=null;return}G.t+=dt;G.banner-=dt;G.noteT-=dt;
 if(G.scare>0){G.scare-=dt;if(G.scare<=0){if(G.lives<=0)return lose('O fantasma te pegou.');G.ghosts=G.ghosts.map(ghostAt);touch=null}return}
 const L=touch,f=ROOMS[G.f];
 if(L){G.bat-=dt*1.3;if(G.bat<=0){G.bat=0;return lose('A lanterna apagou.')}}
 let near=1e9;
 for(const g of G.ghosts){
  g.grace-=dt;const p=P(g);let tx=g.tu*W,ty=90+g.tv*(H-220),v=f.v*.55;
  if(L&&g.grace<=0){tx=L.x;ty=L.y;v=f.v*(G.key?1.2:1)}else if(Math.hypot(tx-p.x,ty-p.y)<20){g.tu=Math.random();g.tv=Math.random()}
  const dx=tx-p.x,dy=ty-p.y,d=Math.hypot(dx,dy)||1;g.u+=dx/d*v*dt/W;g.v+=dy/d*v*dt/(H-220);
  if(L){const k=dist(P(g),L);near=Math.min(near,k);if(k<30&&g.grace<=0){G.lives--;G.scare=1.4;hud();tone(900,1.2,'sawtooth',.35,0,60);tone(131,1.2,'square',.25);tone(139,1.2,'square',.25);navigator.vibrate&&navigator.vibrate([200,60,300]);return}}
 }
 G.beat-=dt;if(near<R()*2.4&&G.beat<=0){const k=1-near/(R()*2.4);tone(62,.18,'sine',.25+k*.4);setTimeout(()=>tone(52,.2,'sine',.2+k*.3),130);G.beat=1-k*.65}
 G.meow-=dt;const left=G.cats.filter(c=>!c.got);
 if(G.meow<=0&&left.length){const c=left[Math.random()*left.length|0],p=P(c),close=L?clamp(1-dist(p,L)/(W+H)*2,0,1):.4;tone(rand(520,720),.55,'triangle',.05+close*.2,p.x/W*2-1,330);c.ping=1;G.meow=rand(1.4,2.6)}
 for(const c of left){c.ping=Math.max(0,(c.ping||0)-dt);
  if(L&&dist(P(c),L)<R()*.45){c.hold+=dt;if(c.hold>=1.1){c.got=true;tone(660,.15,'sine',.2);setTimeout(()=>tone(990,.3,'sine',.2),120);hud()}}else c.hold=Math.max(0,c.hold-dt*2)}
 if(L){const busy=left.some(c=>dist(P(c),L)<R()*.45);
  for(const p of G.props){if(!p.open&&!busy&&dist(P(p),L)<34){p.hold+=dt;if(p.hold>=1.2)open(p)}else p.hold=Math.max(0,p.hold-dt*2)}
  if(ready()&&dist(P(DOOR),L)<45){G.door+=dt;if(G.door>=1){if(G.f===ROOMS.length-1)return finale();enter(G.f+1)}}else G.door=0}
}
/* a luz fica acima do dedo para não ser coberta */
const pos=e=>({x:e.clientX,y:e.clientY-(e.pointerType==='touch'?70:0),id:e.pointerId});
cv.addEventListener('pointerdown',e=>{e.preventDefault();audio();if(G&&!G.pause&&!touch){touch=pos(e);try{cv.setPointerCapture(e.pointerId)}catch(_){}}});
cv.addEventListener('pointermove',e=>{if(touch&&e.pointerId===touch.id)touch=pos(e)});
['pointerup','pointercancel'].forEach(n=>cv.addEventListener(n,e=>{if(touch&&e.pointerId===touch.id)touch=null}));
document.addEventListener('visibilitychange',()=>{if(document.hidden)touch=null});
addEventListener('contextmenu',e=>e.preventDefault());
