function loop(t){const dt=Math.min(.05,(t-last)/1000||0);last=t;if(G)update(dt);draw();requestAnimationFrame(loop)}
let saved=0;try{saved=+localStorage.getItem('predio')||0}catch(e){}
if(!ROOMS[saved])saved=0;
panel(`<div style="font-size:56px">🏚️🔦</div><h1>Prédio Assombrado</h1><p>Ilumine os móveis e os gatos até o círculo fechar. Ache todos, pegue a chave e saia pela porta.</p><p><b>O fantasma segue a luz.</b> Tire o dedo para apagar.</p><p>🎧 Jogue com fone.</p><button id="a">${saved?'Recomeçar do início':'Começar'}</button>${saved?`<button class="sec" id="k">Continuar: ${ROOMS[saved].n}</button>`:''}`);
$('a').onclick=()=>start(0);if(saved)$('k').onclick=()=>start(saved);requestAnimationFrame(loop);
