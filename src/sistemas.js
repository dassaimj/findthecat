/* progressão: 'predio' guarda só o cômodo (compatível); tempo e capturas vão em 'predio_run' */
const lerJSON=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
const num=v=>typeof v==='number'&&Number.isFinite(v)&&v>=0;
function salvar(){if(!G||G.fim)return;const f=G.prox??G.f;try{localStorage.setItem('predio',f);localStorage.setItem('predio_run',JSON.stringify({f,t:G.t,pego:G.pego,parcial:G.parcial,ap:G.apagao}))}catch(e){}}
/* quem já tem recorde terminou o jogo antes de o Apagão existir */
const liberado=()=>{try{return localStorage.getItem('predio_apagao')==='1'||!!lerJSON('predio_recorde')}catch(e){return false}};
const chaveRecorde=()=>G.apagao?'predio_recorde_apagao':'predio_recorde';
const tempoTxt=s=>{s=Math.floor(s);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const nota=(t,n)=>n===0&&t<=360?'S':n<=1&&t<=480?'A':n<=3&&t<=720?'B':'C';
/* conta cada captura (vida perdida) sem mexer no gameplay */
const updateBase=update;update=function(dt){const v=G.lives;updateBase(dt);if(G.lives<v){G.pego++;salvar()}};
addEventListener('pagehide',salvar);
document.addEventListener('visibilitychange',()=>{if(document.hidden)salvar()});
function enter(i){floor(i);salvar();dialog(STORY[i])}
function start(i=0,ap=false){G={apagao:ap,lives:3,bat:100,t:0,beat:0,scare:0,pause:false,f:0,pego:0,parcial:false,fim:false};if(i>0){const r=lerJSON('predio_run');if(r&&r.f===i)G.apagao=!!r.ap;if(r&&r.f===i&&num(r.t)&&num(r.pego)){G.t=r.t;G.pego=Math.floor(r.pego);G.parcial=!!r.parcial}else G.parcial=true}$('ov').style.display='none';audio();enter(i)}
function lose(why){const i=G.f;G.pause=true;touch=null;salvar();panel(`<div style="font-size:56px">👻</div><h1>${G.bat<=0?'Ficou no escuro':'Te pegaram'}</h1><p>${why}</p><p>Você volta ao começo deste cômodo.</p><button id="a">Tentar de novo</button>`);$('a').onclick=()=>{$('ov').style.display='none';G.lives=3;G.scare=0;G.pause=false;floor(i)}}
function textoDesafio(t){const n=nota(G.t,G.pego);
 let txt=`Prédio Assombrado${G.apagao?' (modo Apagão)':''}. ${t}.`+(G.parcial?'':` Nota ${n} em ${tempoTxt(G.t)}.`)+(!G.parcial&&n==='S'?' Consegue S também?':' Consegue S?');
 if(/^https?:/.test(location.protocol))txt+=' '+location.href;
 return txt}
function copiar(txt,b){(navigator.clipboard?navigator.clipboard.writeText(txt):Promise.reject()).then(()=>b.textContent='Copiado!').catch(()=>b.textContent=txt)}
/* compartilha pelo celular; se não der (ou não existir), copia. Cancelar não copia. */
function desafiar(txt,b){if(!navigator.share)return copiar(txt,b);
 try{navigator.share({text:txt}).catch(e=>{if(!e||e.name!=='AbortError')copiar(txt,b)})}catch(e){copiar(txt,b)}}
function ending(e,t,d){G.pause=true;G.fim=true;try{localStorage.removeItem('predio');localStorage.removeItem('predio_run');localStorage.setItem('predio_apagao','1')}catch(_){}
 const tm=tempoTxt(G.t),vezes=G.pego===1?'1 vez':G.pego+' vezes';
 /* nota e recorde são calculados uma vez só: rever finais não mexe neles */
 if(!G.linha){let rec=lerJSON(chaveRecorde());if(!num(rec)||!rec)rec=0;
  /* partida retomada de um save sem dados não vale nota nem recorde */
  G.linha='Partida retomada de um save antigo: sem nota nem recorde.';
  if(!G.parcial){const novo=!rec||G.t<rec;if(novo){rec=G.t;try{localStorage.setItem(chaveRecorde(),JSON.stringify(rec))}catch(_){}}
   G.linha=`Nota <b>${nota(G.t,G.pego)}</b> · ${novo?'Novo recorde':'Recorde'}${G.apagao?' no Apagão':''}${novo?'!':': '+tempoTxt(rec)}`}}
 const txt=textoDesafio(t);
 panel(`<div style="font-size:56px">${e}</div><h1>${t}</h1><p>${d}</p><p>Tempo${G.parcial?' (parcial)':''}: <b>${tm}</b> · Pego ${vezes}</p><p>${G.linha}</p><p>Existem 3 finais.</p>${G.apagao?'':'<p>🌑 Modo <b>Apagão</b> liberado: pilha e vulto mais duros.</p>'}<button id="a">Jogar de novo</button>${G.apagao?'':'<button class="sec" id="ap">Jogar no Apagão</button>'}<button class="sec" id="v">Ver os outros finais</button><button class="sec" id="b">Desafiar um amigo</button><button class="sec" id="mn">Menu</button>`);$('mn').onclick=menu;
 const ap=G.apagao;$('a').onclick=()=>start(0,ap);if(!ap)$('ap').onclick=()=>start(0,true);$('v').onclick=()=>{$('ov').style.display='none';finale()};$('b').onclick=()=>desafiar(txt,$('b'))}
