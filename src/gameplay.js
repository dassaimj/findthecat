/* coordenadas 0..1 para sobreviver a rotação de tela */
const P=o=>({x:o.u*W,y:90+o.v*(H-220)});
function ghostAt(){const e=Math.random()<.5;return{u:e?rand(0,.15):rand(.85,1),v:rand(0,1),tu:rand(0,1),tv:rand(0,1),grace:2.5,est:'patrulha',al:0,t:0,fin:rand(8,12)}}
/* fantasma: patrulha -> alerta -> caça; do 1º andar em diante também finge ir embora (saindo -> sumido -> voltando).
   Anda num campo de referência 360x420, então atravessa a tela no mesmo tempo em qualquer aparelho. */
const GW=360,GH=420,SUMIDO=-9;
function moveGhost(g,tu,tv,v,dt){const dx=(tu-g.u)*GW,dy=(tv-g.v)*GH,d=Math.hypot(dx,dy);if(d<1)return d;const s=Math.min(d,v*dt);g.u+=dx/d*s/GW;g.v+=dy/d*s/GH;return d}
function ghostStep(g,L,f,dt){
 if(G.apagao)f={...f,v:f.v*APAGAO.vulto};
 if(g.lu!==undefined&&(g.u!==g.lu||g.v!==g.lv)){g.est='patrulha';g.t=0;if(g.fin<=0)g.fin=rand(8,12)} /* outro código reposicionou (ex.: BU) */
 g.grace-=dt;g.t-=dt;const luz=L&&g.grace<=0;
 if(g.est==='saindo'){moveGhost(g,g.u<.5?0:1,g.v,f.v*.8,dt);if(g.t<=0){g.est='sumido';g.t=rand(2.5,4);g.u=SUMIDO}}
 else if(g.est==='sumido'){if(g.t<=0){g.est='voltando';g.t=1.3;say('Frio na nuca... ele está voltando!');tone(90,1.2,'sawtooth',.18,0,240)}}
 else if(g.est==='voltando'){if(g.t<=0){ /* reaparece no canto oposto à luz */
   g.u=L?(L.x<W/2?1:0):(Math.random()<.5?0:1);g.v=L?(L.y<90+(H-220)/2?1:0):Math.random();g.est='patrulha';g.al=0;g.grace=1;g.fin=rand(10,16);tone(300,.4,'triangle',.15,g.u*2-1,150)}}
 else{
  if(L&&G.f>1)g.fin-=dt;
  if(g.fin<=0){g.est='saindo';g.t=1.2;g.al=0;say('Os passos se afastam... será?');tone(330,1,'sine',.16,g.u*2-1,110)}
  else if(g.est==='caca'){
   if(luz){g.al=.4;moveGhost(g,L.x/W,(L.y-90)/(H-220),f.v*(G.key?1.2:1),dt)}
   else{g.al-=dt;if(g.al<=0){g.est='patrulha';g.al=0;say('Ele perdeu a luz.');tone(220,.35,'sine',.1,0,140)}}}
  else if(luz){g.calma=0;
   if(g.est!=='alerta'){g.est='alerta';say('Ele notou a luz... apague!');tone(180,.6,'sawtooth',.16,g.u*2-1,420)}
   g.al+=dt;if(g.al>=(G.f<2?1.2:.8)*(G.apagao?APAGAO.alerta:1)){g.est='caca';g.al=.4}}
  else{g.est='patrulha';g.calma=(g.calma||0)+dt;if(g.calma>.8)g.al=Math.max(0,g.al-dt*1.2); /* a suspeita fica um tempo: piscar a luz não zera */
   if(moveGhost(g,g.tu,g.tv,f.v*.55,dt)<20){g.tu=Math.random();g.tv=Math.random()}}
 }
 g.lu=g.u;g.lv=g.v}
const deitado=()=>H<500&&W>H;
const ready=()=>G.key&&G.cats.filter(c=>c.got).length===ROOMS[G.f].cats;
function update(dt){
 if(G.pause)return;if(deitado()){touch=null;return}G.t+=dt;G.banner-=dt;G.noteT-=dt;
 if(G.scare>0){G.scare-=dt;if(G.scare<=0){if(G.lives<=0)return lose('Amadeu achou que a sua luz era fogo.');G.ghosts=G.ghosts.map(ghostAt);touch=null}return}
 const L=touch,f=ROOMS[G.f];
 if(traco('raio')){G.flash-=dt;G.flashT-=dt;if(G.flashT<=0){G.flash=.6;G.flashT=rand(6,9);tone(55,1,'sawtooth',.12,0,35)}}
 if(L){G.bat-=dt*gasto();if(G.bat<=0){G.bat=0;return lose('A lanterna apagou.')}}
 let near=1e9;
 for(const g of G.ghosts){
  ghostStep(g,L,f,dt);if(g.est==='sumido'||g.est==='voltando')continue;
  if(L){const k=dist(P(g),L);near=Math.min(near,k);if(k<30&&g.est==='caca'&&g.grace<=0){G.lives--;G.scare=1.4;hud();tone(900,1.2,'sawtooth',.35,0,60);tone(131,1.2,'square',.25);tone(139,1.2,'square',.25);navigator.vibrate&&navigator.vibrate([200,60,300]);return}}
 }
 G.beat-=dt;if(near<R()*2.4&&G.beat<=0){const k=1-near/(R()*2.4);tone(62,.18,'sine',.25+k*.4);setTimeout(()=>tone(52,.2,'sine',.2+k*.3),130);G.beat=1-k*.65}
 for(const c of G.cats)if(c.pop>0)c.pop-=dt;
 G.meow-=dt;const left=G.cats.filter(c=>!c.got);
 if(G.meow<=0&&left.length){const c=left[Math.random()*left.length|0],p=P(c),close=L?clamp(1-dist(p,L)/(W+H)*2,0,1):.4;tone(rand(520,720),.55,'triangle',.05+close*.2,p.x/W*2-1,330);c.ping=1;G.meow=rand(1.4,2.6)}
 for(const c of left){c.ping=Math.max(0,(c.ping||0)-dt);
  if(L&&dist(P(c),L)<R()*.45){c.hold+=dt;if(traco('arisco')&&!c.fugiu&&c.hold>=.55)fugir(c);else if(c.hold>=1.1){c.got=true;c.pop=1;if(c.dis)say('Não era '+(c.dis==='vaso'?'um vaso':'uma almofada')+'. Era um gato!');else{const n=ROOMS[G.f].cats-G.cats.filter(c=>c.got).length;say(n?'Gato salvo! '+(n>1?'Faltam ':'Falta ')+n+'.':'Todos os gatos salvos!')}tone(660,.15,'sine',.2);setTimeout(()=>tone(990,.3,'sine',.2),120);hud()}}else c.hold=Math.max(0,c.hold-dt*2)}
 if(L){const busy=left.some(c=>dist(P(c),L)<R()*.45);
  for(const p of G.props){if(!p.open&&!busy&&dist(P(p),L)<34){p.hold+=dt;if(p.hold>=1.2)open(p)}else p.hold=Math.max(0,p.hold-dt*2)}
  if(ready()&&dist(P(DOOR),L)<45){G.door+=dt;if(G.door>=1){return lembrar()}}else G.door=0}
}
/* arisco: um pulo só, sempre para um lugar vago da grade (nunca sobre outro alvo) */
function fugir(c){c.fugiu=true;c.hold=0;const s=G.livres.pop();if(!s)return;c.u=s.u;c.v=s.v;c.ping=1;say('Arisco! Pulou. Siga o miado.');const p=P(c);tone(700,.5,'triangle',.22,p.x/W*2-1,420)}
/* a luz fica acima do dedo para não ser coberta */
const pos=e=>({x:e.clientX,y:e.clientY-(e.pointerType==='touch'?70:0),id:e.pointerId});
cv.addEventListener('pointerdown',e=>{e.preventDefault();audio();if(G&&!G.pause&&!touch){touch=pos(e);try{cv.setPointerCapture(e.pointerId)}catch(_){}}});
cv.addEventListener('pointermove',e=>{if(touch&&e.pointerId===touch.id)touch=pos(e)});
['pointerup','pointercancel'].forEach(n=>cv.addEventListener(n,e=>{if(touch&&e.pointerId===touch.id)touch=null}));
document.addEventListener('visibilitychange',()=>{if(document.hidden)touch=null});
addEventListener('contextmenu',e=>e.preventDefault());
