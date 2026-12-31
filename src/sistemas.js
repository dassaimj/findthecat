/* progressão: 'predio' guarda só o cômodo (compatível); tempo e capturas vão em 'predio_run' */
const lerJSON=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
const num=v=>typeof v==='number'&&Number.isFinite(v)&&v>=0;
function salvar(){if(!G||G.fim)return;const f=G.prox??G.f;try{localStorage.setItem('predio',f);localStorage.setItem('predio_run',JSON.stringify({f,t:G.t,pego:G.pego,parcial:G.parcial,ap:G.apagao,v:G.lives,fl:G.flags}))}catch(e){}}
/* quem já tem recorde terminou o jogo antes de o Apagão existir */
const liberado=()=>{try{return localStorage.getItem('predio_apagao')==='1'||!!lerJSON('predio_recorde')}catch(e){return false}};
const chaveRecorde=()=>G.apagao?'predio_recorde_apagao':'predio_recorde';
const tempoTxt=s=>{s=Math.floor(s);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const nota=(t,n)=>n===0&&t<=360?'S':n<=1&&t<=480?'A':n<=3&&t<=720?'B':'C';
/* conta cada captura (vida perdida) sem mexer no gameplay */
const updateBase=update;update=function(dt){const v=G.lives;updateBase(dt);if(G.lives<v){G.pego++;salvar()}};
addEventListener('pagehide',salvar);
document.addEventListener('visibilitychange',()=>{if(document.hidden)salvar()});
function enter(i){floor(i);for(const l of STORY[i])for(const o of l.op||[])if(o[2]&&G.flags)delete G.flags[o[2]];salvar();const sala=()=>dialog(STORY[i]),b=BONUS[i];
 if(!b||G.flags[b[1]]||(b[0]==='selo'&&!easter()))return sala();
 const feito=()=>{G.flags[b[1]]=true;salvar();sala()};
 dialog(b[2],()=>typeof puzzle==='function'?puzzle(b[0],feito):feito())}
function start(i=0,ap=false,cont=false){G={apagao:ap,lives:3,bat:100,t:0,beat:0,scare:0,pause:false,f:0,pego:0,parcial:false,fim:false,flags:{}};if(cont){const r=lerJSON('predio_run'),eu=!!r&&r.f===i;if(eu){G.apagao=!!r.ap;G.flags={...r.fl};if(num(r.v)&&r.v>=1)G.lives=Math.min(3,Math.floor(r.v))}if(eu&&num(r.t)&&num(r.pego)){G.t=r.t;G.pego=Math.floor(r.pego);G.parcial=!!r.parcial}else G.parcial=i>0}$('ov').style.display='none';audio();if(!cont&&i===0&&typeof intro==='function'){floor(0);G.pause=true;intro(()=>enter(0))}else enter(i)}
function lose(why){const i=G.f;G.pause=true;touch=null;salvar();panel(`<div style="font-size:56px">👻</div><h1>${G.bat<=0?'Ficou no escuro':'Te pegaram'}</h1><p>${why.replace('Amadeu','Elias')}</p><p>Você volta ao começo deste cômodo.</p><button id="a">Tentar de novo</button>`);$('a').onclick=()=>{$('ov').style.display='none';G.lives=3;G.scare=0;G.pause=false;floor(i);salvar()}}
function textoDesafio(t){const n=nota(G.t,G.pego);
 let txt=`Prédio Assombrado${G.apagao?' (modo Apagão)':''}. ${t}.`+(G.parcial?'':` Nota ${n} em ${tempoTxt(G.t)}.`)+(!G.parcial&&n==='S'?' Consegue S também?':' Consegue S?');
 if(/^https?:/.test(location.protocol))txt+=' '+location.href;
 return txt}
function copiar(txt,b){(navigator.clipboard?navigator.clipboard.writeText(txt):Promise.reject()).then(()=>b.textContent='Copiado!').catch(()=>b.textContent=txt)}
/* compartilha pelo celular; se não der (ou não existir), copia. Cancelar não copia. */
function desafiar(txt,b){if(!navigator.share)return copiar(txt,b);
 try{navigator.share({text:txt}).catch(e=>{if(!e||e.name!=='AbortError')copiar(txt,b)})}catch(e){copiar(txt,b)}}
/* cartão vertical para stories: só o resultado, sem enredo */
function cartao(e,t){const c=document.createElement('canvas');c.width=1080;c.height=1920;const k=c.getContext('2d');
 const txt=(s,y,tam,cor,peso=800)=>{k.font=`${peso} ${tam}px system-ui,sans-serif`;const l=k.measureText(s).width;if(l>940){tam=Math.floor(tam*940/l);k.font=`${peso} ${tam}px system-ui,sans-serif`}k.fillStyle=cor;k.fillText(s,540,y)};
 k.textAlign='center';k.fillStyle='#06050b';k.fillRect(0,0,1080,1920);
 const luz=k.createRadialGradient(540,520,40,540,520,620);luz.addColorStop(0,'#4a3b6a');luz.addColorStop(1,'#06050b');k.fillStyle=luz;k.fillRect(0,0,1080,1920);
 txt('Prédio Assombrado',220,100,'#c9a6ff');txt(e,600,240,'#fff');
 txt('MEU FINAL',800,40,'#c9bfe6',700);txt(t.replace(/^Final: /,''),890,76,'#fff');
 txt('NOTA',1030,40,'#c9bfe6',700);txt(G.parcial?'—':nota(G.t,G.pego),1240,220,'#ffd36b');
 txt((G.parcial?'Tempo parcial: ':'Tempo: ')+tempoTxt(G.t),1390,60,'#fff',700);
 txt('Capturas: '+G.pego,1490,60,'#fff',700);
 txt('Modo: '+(G.apagao?'Apagão':'Normal'),1590,60,'#fff',700);
 txt('Ele segue a sua luz. Tire o dedo.',1800,46,'#ffd36b',700);return c}
/* gera o arquivo na hora do toque (sem espera), para o share continuar permitido */
function arquivoCartao(e,t){const bin=atob(cartao(e,t).toDataURL('image/png').split(',')[1]);return new File([Uint8Array.from(bin,ch=>ch.charCodeAt(0))],'predio-assombrado.png',{type:'image/png'})}
/* dentro do artefato o download comum é bloqueado; usa a permissão 'downloads' quando existir */
let salvador=null;
try{const u=window.claude&&window.claude.use&&window.claude.use('downloads');u&&u.then(d=>salvador=d,()=>{})}catch(_){}
function baixar(f,b){
 if(salvador){b.textContent='Salvando imagem...';return void salvador.save({filename:f.name,data:f}).then(()=>b.textContent='Imagem salva!',()=>b.textContent='Não foi salva. Tocar de novo')}
 if(window.claude)return void(b.textContent='Aqui não dá para salvar. Tire um print.');
 const u=URL.createObjectURL(f),a=document.createElement('a');a.href=u;a.download=f.name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),30000);b.textContent='Baixando imagem...'}
function enviarCartao(e,t,b){const f=arquivoCartao(e,t);
 try{if(navigator.share&&navigator.canShare&&navigator.canShare({files:[f]}))return void navigator.share({files:[f]}).catch(x=>{if(!x||x.name!=='AbortError')baixar(f,b)})}catch(_){}
 baixar(f,b)}
function ending(e,t,d){G.pause=true;G.fim=true;try{localStorage.removeItem('predio');localStorage.removeItem('predio_run');localStorage.setItem('predio_apagao','1')}catch(_){}
 const tm=tempoTxt(G.t),vezes=G.pego===1?'1 vez':G.pego+' vezes';
 /* nota e recorde são calculados uma vez só: rever finais não mexe neles */
 if(!G.linha){let rec=lerJSON(chaveRecorde());if(!num(rec)||!rec)rec=0;
  /* partida retomada de um save sem dados não vale nota nem recorde */
  G.linha='Partida retomada de um save antigo: sem nota nem recorde.';
  if(!G.parcial){const novo=!rec||G.t<rec;if(novo){rec=G.t;try{localStorage.setItem(chaveRecorde(),JSON.stringify(rec))}catch(_){}}
   G.linha=`Nota <b>${nota(G.t,G.pego)}</b> · ${novo?'Novo recorde':'Recorde'}${G.apagao?' no Apagão':''}${novo?'!':': '+tempoTxt(rec)}`}}
 const txt=textoDesafio(t);
 panel(`<div style="font-size:56px">${e}</div><h1>${t}</h1><p>${d}</p><p>Tempo${G.parcial?' (parcial)':''}: <b>${tm}</b> · Pego ${vezes}</p><p>${G.linha}</p><p>Existem 3 finais.</p>${G.apagao?'':'<p>🌑 Modo <b>Apagão</b> liberado: pilha e vulto mais duros.</p>'}<button id="a">Jogar de novo</button>${G.apagao?'':'<button class="sec" id="ap">Jogar no Apagão</button>'}<button class="sec" id="v">Ver os outros finais</button><button class="sec" id="card">Cartão do resultado</button><button class="sec" id="b">Desafiar um amigo</button><button class="sec" id="mn">Menu</button>`);$('mn').onclick=menu;$('card').onclick=()=>enviarCartao(e,t,$('card'));
 const ap=G.apagao;$('a').onclick=()=>start(0,ap);if(!ap)$('ap').onclick=()=>start(0,true);$('v').onclick=()=>{$('ov').style.display='none';finale()};$('b').onclick=()=>desafiar(txt,$('b'))}
