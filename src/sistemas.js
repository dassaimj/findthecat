/* progressão: 'predio' guarda só o cômodo (compatível); tempo e capturas vão em 'predio_run' */
const lerJSON=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
const num=v=>typeof v==='number'&&Number.isFinite(v)&&v>=0;
function salvar(){if(!G||G.fim)return;try{localStorage.setItem('predio',G.f);localStorage.setItem('predio_run',JSON.stringify({f:G.f,t:G.t,pego:G.pego,parcial:G.parcial}))}catch(e){}}
const tempoTxt=s=>{s=Math.floor(s);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const nota=(t,n)=>n===0&&t<=360?'S':n<=1&&t<=480?'A':n<=3&&t<=720?'B':'C';
/* conta cada captura (vida perdida) sem mexer no gameplay */
const updateBase=update;update=function(dt){const v=G.lives;updateBase(dt);if(G.lives<v){G.pego++;salvar()}};
addEventListener('pagehide',salvar);
document.addEventListener('visibilitychange',()=>{if(document.hidden)salvar()});
function enter(i){floor(i);salvar();dialog(STORY[i])}
function start(i=0){G={lives:3,bat:100,t:0,beat:0,scare:0,pause:false,f:0,pego:0,parcial:false,fim:false};if(i>0){const r=lerJSON('predio_run');if(r&&r.f===i&&num(r.t)&&num(r.pego)){G.t=r.t;G.pego=Math.floor(r.pego);G.parcial=!!r.parcial}else G.parcial=true}$('ov').style.display='none';audio();enter(i)}
function lose(why){const i=G.f;G.pause=true;touch=null;salvar();panel(`<div style="font-size:56px">👻</div><h1>${G.bat<=0?'Ficou no escuro':'Te pegaram'}</h1><p>${why}</p><p>Você volta ao começo deste cômodo.</p><button id="a">Tentar de novo</button>`);$('a').onclick=()=>{$('ov').style.display='none';G.lives=3;G.scare=0;G.pause=false;floor(i)}}
function ending(e,t,d){G.pause=true;G.fim=true;try{localStorage.removeItem('predio');localStorage.removeItem('predio_run')}catch(_){}
 const tm=tempoTxt(G.t),vezes=G.pego===1?'1 vez':G.pego+' vezes';let rec=lerJSON('predio_recorde');if(!num(rec)||!rec)rec=0;
 /* partida retomada de um save sem dados não vale nota nem recorde */
 let linha='Partida retomada de um save antigo: sem nota nem recorde.';
 if(!G.parcial){const novo=!rec||G.t<rec;if(novo){rec=G.t;try{localStorage.setItem('predio_recorde',JSON.stringify(rec))}catch(_){}}
  linha=`Nota <b>${nota(G.t,G.pego)}</b> · ${novo?'Novo recorde!':'Recorde: '+tempoTxt(rec)}`}
 const txt=`Prédio Assombrado. ${t}${G.parcial?'':` em ${tm}, pego ${vezes}`}. E você, qual final consegue?`;
 panel(`<div style="font-size:56px">${e}</div><h1>${t}</h1><p>${d}</p><p>Tempo${G.parcial?' (parcial)':''}: <b>${tm}</b> · Pego ${vezes}</p><p>${linha}</p><p>Existem 2 finais.</p><button id="a">Jogar de novo</button><button class="sec" id="b">Copiar desafio</button>`);
 $('a').onclick=()=>start(0);$('b').onclick=()=>{const b=$('b');(navigator.clipboard?navigator.clipboard.writeText(txt):Promise.reject()).then(()=>b.textContent='Copiado!').catch(()=>b.textContent=txt)}}
