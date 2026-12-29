function loop(t){const dt=Math.min(.05,(t-last)/1000||0);last=t;if(G)update(dt);draw();requestAnimationFrame(loop)}
/* como jogar, menu e pausa */
const salvo=()=>{let n=0;try{n=+localStorage.getItem('predio')||0}catch(e){}return ROOMS[n]?n:0};
/* o painel escondido é esvaziado, para não sobrar botão com id repetido */
function tela(id,h){$(id==='ov'?'pz':'ov').firstChild.innerHTML='';$(id).style.display='flex';$(id).firstChild.innerHTML=h}
function comoJogar(id,voltar){tela(id,`<h1>Como jogar</h1><p>Toque e arraste: a luz aparece acima do dedo.</p><p>Segure a luz nos gatos e móveis até o anel fechar.</p><p>Ache os gatos e a chave, depois ilumine a porta.</p><p><b>O fantasma segue a luz.</b> Tire o dedo para apagar.</p><p>A pilha gasta com a luz acesa.</p><button id="volta">Voltar</button>`);$('volta').onclick=voltar}
function menu(){const n=salvo(),r=lerJSON('predio_run'),ap=!!(n&&r&&r.f===n&&r.ap);
 tela('ov',`<div style="font-size:56px">🏚️🔦</div><h1>Prédio Assombrado</h1><p>Ache os gatos no escuro, pegue a chave e saia pela porta.</p><p><b>O fantasma segue a luz.</b></p><p>🎧 Jogue com fone.</p>${n?`<button id="k">Continuar: ${ROOMS[n].n}${ap?' (Apagão)':''}</button><button class="sec" id="a">Recomeçar</button>`:'<button id="a">Começar</button>'}${liberado()?'<button class="sec" id="apg">🌑 Modo Apagão</button>':''}<button class="sec" id="como">Como jogar</button>`);
 $('a').onclick=n?()=>confirmar():()=>start(0);if(liberado())$('apg').onclick=n?()=>confirmar(true):()=>start(0,true);if(n)$('k').onclick=()=>start(n);$('como').onclick=()=>comoJogar('ov',menu)}
function confirmar(apag){tela('ov',`<h1>Recomeçar?</h1><p>O progresso salvo será apagado e o jogo volta à Portaria${apag?', no modo Apagão: pilha gasta mais e o vulto é mais rápido':''}.</p><button id="volta">Voltar</button><button class="sec" id="sim">Sim, recomeçar</button>`);$('volta').onclick=menu;$('sim').onclick=()=>start(0,apag)}
function fecharPausa(){$('pz').style.display='none';$('pz').firstChild.innerHTML=''}
function telaPausa(){tela('pz',`<h1>Pausa</h1><button id="cont">Continuar</button><button class="sec" id="como">Como jogar</button><button class="sec" id="snd" aria-pressed="${sound}">${sound?'🔊 Som: ligado':'🔇 Som: desligado'}</button><button class="sec" id="sair">Menu</button>`);
 $('cont').onclick=()=>{fecharPausa();G.pause=false};$('como').onclick=()=>comoJogar('pz',telaPausa);$('snd').onclick=()=>{alternarSom();telaPausa()};
 $('sair').onclick=()=>{salvar();fecharPausa();menu()}}
function pausar(){if(!G||G.pause||G.fim)return;G.pause=true;touch=null;telaPausa()}
$('pa').onclick=pausar;
document.addEventListener('visibilitychange',()=>{if(document.hidden)pausar()});
menu();requestAnimationFrame(loop);
