function enter(i){floor(i);try{localStorage.setItem('predio',i)}catch(e){}dialog(STORY[i])}
function start(i=0){G={lives:3,bat:100,t:0,beat:0,scare:0,pause:false,f:0};$('ov').style.display='none';audio();enter(i)}
function lose(why){const i=G.f;G.pause=true;touch=null;panel(`<div style="font-size:56px">👻</div><h1>Te pegaram</h1><p>${why}</p><p>Você volta ao começo deste cômodo.</p><button id="a">Tentar de novo</button>`);$('a').onclick=()=>{$('ov').style.display='none';G.lives=3;G.scare=0;G.pause=false;floor(i)}}
function ending(e,t,d){G.pause=true;try{localStorage.removeItem('predio')}catch(_){}
 const txt=`Prédio Assombrado. ${t}. E você, qual final consegue?`;
 panel(`<div style="font-size:56px">${e}</div><h1>${t}</h1><p>${d}</p><p>Existem 2 finais.</p><button id="a">Jogar de novo</button><button class="sec" id="b">Copiar desafio</button>`);
 $('a').onclick=()=>start(0);$('b').onclick=()=>{const b=$('b');(navigator.clipboard?navigator.clipboard.writeText(txt):Promise.reject()).then(()=>b.textContent='Copiado!').catch(()=>b.textContent=txt)}}
