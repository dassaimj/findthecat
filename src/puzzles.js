/* puzzles bônus e chefe final: overlay próprio #pzz */
const PZ=(()=>{
const d=document,st=d.createElement('style');
st.textContent=`#pzz{position:fixed;inset:0;z-index:10;background:#06050bfa;display:flex;overflow-y:auto;padding:12px;text-align:center;color:#f4efff}
#pzz>div{margin:auto;width:100%;max-width:296px;display:flex;flex-direction:column;gap:8px;align-items:stretch}
#pzz h2{margin:0;color:#c9a6ff;font-size:22px}#pzz p{margin:0;font-size:14px;min-height:40px}
#pzz button{font:inherit;font-weight:800;border:0;border-radius:10px;padding:8px;background:#ffffff1c;color:#fff;touch-action:manipulation}
#pzz .pz-go,#pzz .pz-skip{background:#ffd36b;color:#241800;padding:12px}
#pzz .pz-grid{display:grid;gap:6px}#pzz .pz-grid button{aspect-ratio:1;padding:0;min-width:0}
#pzz svg{width:100%;height:100%;display:block}
#pzz .pz-bar{height:12px;background:#ffffff22;border-radius:6px;overflow:hidden}#pzz .pz-bar i{display:block;height:100%;width:100%}`;
d.head.appendChild(st);
let atual=null;
const sorteia=n=>Math.floor(Math.random()*n),mistura=a=>{for(let i=a.length-1;i>0;i--){const j=sorteia(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
function abrir(titulo,done,pulavel){
 if(atual)atual.fechar();
 if(typeof G!=='undefined'&&G)G.pause=true;
 if(typeof touch!=='undefined')touch=null;
 const el=d.createElement('div');el.id='pzz';el.setAttribute('role','dialog');
 el.innerHTML=`<div><h2>${titulo}</h2><p role="status"></p><div class="pz-c"></div></div>`;d.body.appendChild(el);
 const ts=[],api={el,c:el.querySelector('.pz-c'),diz:t=>el.querySelector('p').textContent=t,
  depois:(f,ms)=>ts.push(setTimeout(f,ms)),cada:(f,ms)=>ts.push(setInterval(f,ms)),
  fechar(){ts.forEach(t=>{clearTimeout(t);clearInterval(t)});el.remove();atual=null;window.resolverPuzzle=()=>false},
  fim(){api.fechar();if(typeof G!=='undefined'&&G)G.pause=false;done&&done()},
  vencer(msg){if(api.acabou)return;api.acabou=true;api.diz(msg);api.c.style.pointerEvents='none';api.depois(api.fim,900)}};
 if(pulavel)api.depois(()=>{const b=d.createElement('button');b.className='pz-skip';b.textContent='Pular puzzle';b.onclick=api.fim;el.firstChild.appendChild(b)},45000);
 atual=api;return api}

/* ENERGIA: ligar cada fio ao borne da mesma cor e símbolo */
const FIOS=[['#ff6b7d','●'],['#ffd36b','▲'],['#6fe3c5','■'],['#8fb8ff','★']];
function gerarEnergia(){const dir=[0,1,2,3];do mistura(dir);while(dir.every((v,i)=>v===i));return dir}
function energia(done){const p=abrir('Caixa de força',done,true),dir=gerarEnergia(),ok=new Set();let sel=null;
 p.diz('Toque num fio à esquerda e depois no borne igual à direita.');
 p.c.innerHTML=`<div class="pz-grid" style="grid-template-columns:1fr 1fr;column-gap:80px"></div>`;const g=p.c.firstChild;
 const bot=(k,lado)=>{const b=d.createElement('button');b.dataset[lado]=k;b.textContent=FIOS[k][1];b.style.cssText=`aspect-ratio:auto;height:60px;font-size:24px;color:${FIOS[k][0]};border:3px solid ${FIOS[k][0]}`;g.appendChild(b);return b};
 const E=[],Dd=[];dir.forEach((k,i)=>{E[i]=bot(i,'e');Dd[k]=bot(k,'d')});
 const liga=k=>{ok.add(k);[E[k],Dd[k]].forEach(b=>{b.disabled=true;b.style.background=FIOS[k][0];b.style.color='#111'});sel=null;if(ok.size===4)p.vencer('Energia restaurada!')};
 E.forEach((b,i)=>b.onclick=()=>{E.forEach(o=>o.style.outline='');sel=i;b.style.outline='3px solid #fff'});
 Dd.forEach((b,k)=>b.onclick=()=>{if(sel===null)return p.diz('Primeiro escolha um fio à esquerda.');if(sel===k){E[k].style.outline='';liga(k);if(ok.size<4)p.diz('Ligado!')}else p.diz('Faísca! Esse borne não é o desse fio.')});
 window.resolverPuzzle=()=>{for(let k=0;k<4;k++)if(!ok.has(k))liga(k);return true}}

/* AGUA: girar canos. bits N=1 L=2 S=4 O=8 */
const gira=m=>((m<<1)|(m>>3))&15,PASSO=[[1,0,-1,4],[2,1,0,8],[4,0,1,1],[8,-1,0,2]];
function molhados(m,N,ini,fim){const v=new Set();let ok=false;if(!(m[ini*N]&8))return{v,ok};const f=[ini*N];v.add(f[0]);
 while(f.length){const i=f.pop(),cx=i%N,cy=(i/N)|0;if(cx===N-1&&cy===fim&&m[i]&2)ok=true;
  for(const[b,dx,dy,op]of PASSO){const a=cx+dx,c=cy+dy,j=c*N+a;if(m[i]&b&&a>=0&&a<N&&c>=0&&c<N&&m[j]&op&&!v.has(j)){v.add(j);f.push(j)}}}
 return{v,ok}}
function gerarAgua(N=4){const ini=sorteia(N),fim=sorteia(N),sol=[];let y=ini,entra=8;
 /* caminho: avança coluna a coluna, subindo ou descendo em cada uma */
 for(let cx=0;cx<N;cx++){const alvo=cx===N-1?fim:sorteia(N);
  while(y!==alvo){const s=alvo>y?4:1;sol[y*N+cx]=entra|s;entra=s===4?1:4;y+=s===4?1:-1}
  sol[y*N+cx]=entra|2;entra=8}
 for(let i=0;i<N*N;i++)if(!sol[i])sol[i]=[5,3,10,6,12,9][sorteia(6)];
 let m;do m=sol.map(v=>{for(let k=sorteia(4);k--;)v=gira(v);return v});while(molhados(m,N,ini,fim).ok);
 return{N,ini,fim,sol,m}}
function agua(done){const p=abrir('Encanamento',done,true),q=gerarAgua(),{N,ini,fim}=q;
 p.diz('Toque nos canos para girar. Leve a água da entrada (esquerda) até a saída (direita).');
 p.c.innerHTML=`<div style="display:grid;grid-template-columns:20px 1fr 20px;align-items:stretch"><div></div><div class="pz-grid" style="grid-template-columns:repeat(${N},1fr);gap:2px"></div><div></div></div>`;
 const[l,g,r]=p.c.firstChild.children;
 [l,r].forEach((c,s)=>{c.style.cssText=`display:grid;grid-template-rows:repeat(${N},1fr);align-items:center;font-size:18px`;for(let i=0;i<N;i++){const e=d.createElement('span');e.textContent=i===(s?fim:ini)?(s?'🚿':'💧'):'';c.appendChild(e)}});
 const bs=q.m.map((_,i)=>{const b=d.createElement('button');b.setAttribute('aria-label','Cano '+(i+1));b.style.borderRadius='4px';g.appendChild(b);b.onclick=()=>{q.m[i]=gira(q.m[i]);pinta()};return b});
 function pinta(){const w=molhados(q.m,N,ini,fim);bs.forEach((b,i)=>{const m=q.m[i],c=w.v.has(i)?'#4fc3ff':'#8b85a0';
   b.innerHTML=`<svg viewBox="0 0 40 40">${[[1,20,0],[2,40,20],[4,20,40],[8,0,20]].filter(a=>m&a[0]).map(a=>`<line x1="20" y1="20" x2="${a[1]}" y2="${a[2]}" stroke="${c}" stroke-width="11"/>`).join('')}<circle cx="20" cy="20" r="6.5" fill="${c}"/></svg>`});
  if(w.ok)p.vencer('A água voltou a correr!')}
 pinta();window.resolverPuzzle=()=>{q.sol.forEach((v,i)=>q.m[i]=v);pinta();return true}}

/* SELO: fase 1 sequência de 5 runas; fase 2 luzes que se invertem (gerado a partir do resolvido) */
const aperta=(s,i)=>s.map((v,j)=>Math.abs(i%3-j%3)+Math.abs((i/3|0)-(j/3|0))<=1?!v:v);
function gerarSelo(){const seq=Array.from({length:5},()=>sorteia(4));let luz,sol;
 do{sol=mistura([0,1,2,3,4,5,6,7,8]).slice(0,3+sorteia(2));luz=sol.reduce(aperta,Array(9).fill(true))}while(luz.every(v=>v));
 return{seq,luz,sol}}
function selo(done){const p=abrir('O Selo',done,false),q=gerarSelo(),R=['☽','☀','✦','♆'];let pos=0,vendo=true,fase=1,n=0,luz=q.luz.slice();
 p.c.innerHTML=`<div class="pz-grid" style="grid-template-columns:1fr 1fr;max-width:240px;margin:auto"></div><button style="width:100%;margin-top:8px">Ver a sequência de novo</button>`;
 const[g,rep]=p.c.children;
 const bs=R.map((r,k)=>{const b=d.createElement('button');b.textContent=r;b.style.fontSize='40px';g.appendChild(b);b.onclick=()=>{if(vendo)return;if(k!==q.seq[pos]){pos=0;p.diz('O selo recusou. Recomece a sequência.')}else if(++pos===q.seq.length)fase2();else p.diz(`${pos} de ${q.seq.length}`)};return b});
 const mostra=()=>{if(fase!==1)return;const vez=++n;vendo=true;pos=0;rep.disabled=true;p.diz('Memorize as runas...');
  q.seq.forEach((k,i)=>{p.depois(()=>{if(vez===n&&fase===1)bs[k].style.background='#c9a6ff'},600+i*750);p.depois(()=>bs[k].style.background='',1100+i*750)});
  p.depois(()=>{if(vez===n&&fase===1){vendo=false;rep.disabled=false;p.diz('Agora repita.')}},600+q.seq.length*750)};
 rep.onclick=mostra;
 function fase2(){if(fase!==1)return;fase=2;rep.remove();g.innerHTML='';g.style.gridTemplateColumns='repeat(3,1fr)';
  p.diz('Acenda as 9 luzes. Cada toque inverte a casa e as vizinhas.');
  const cs=luz.map((_,i)=>{const b=d.createElement('button');b.setAttribute('aria-label','Luz '+(i+1));g.appendChild(b);b.onclick=()=>{luz=aperta(luz,i);pinta()};return b});
  const re=d.createElement('button');re.textContent='Recomeçar luzes';re.style.cssText='width:100%;margin-top:8px';re.onclick=()=>{luz=q.luz.slice();pinta()};p.c.appendChild(re);
  p.pinta=pinta;pinta();
  function pinta(){cs.forEach((b,i)=>{b.style.background=luz[i]?'#ffd36b':'#1c1630';b.setAttribute('aria-pressed',luz[i])});if(luz.every(v=>v))p.vencer('O selo se rompeu. Algo acordou lá em cima.')}}
 mostra();window.resolverPuzzle=()=>{fase2();luz.fill(true);p.pinta();return true}}

/* CHEFE: feito para ser impossível; a derrota chega entre 20 e 40 s */
function chefe(done){const p=abrir('O Último Morador',done,false);let t=0,vida=100,boss=100,lado=0,aviso=0,prox=2.5,fugiu=0,antes=Date.now();const limite=rand(26,36);
 p.diz('Toque na criatura para atacar. Quando o perigo vier de um lado, fuja para o outro.');
 p.c.innerHTML=`<div class="pz-bar" aria-label="Vida da criatura"><i style="background:#c95bff"></i></div>
<button aria-label="Atacar" style="width:100%;height:190px;margin:8px 0;font-size:110px">👁️</button>
<div class="pz-bar" aria-label="Sua vida"><i style="background:#6fe3c5"></i></div>
<div class="pz-grid" style="grid-template-columns:1fr 1fr;margin-top:8px"><button style="aspect-ratio:auto;height:60px">⬅ Fugir</button><button style="aspect-ratio:auto;height:60px">Fugir ➡</button></div>`;
 const[bb,alvo,bv,fu]=p.c.children,[esq,dr]=fu.children;
 const pinta=()=>{bb.firstChild.style.width=boss+'%';bv.firstChild.style.width=Math.max(0,vida)+'%'};
 alvo.onclick=()=>{boss=Math.max(35,boss-4);alvo.style.transform='scale(.94)';p.depois(()=>alvo.style.transform='',80)};
 esq.onclick=()=>{fugiu=-1};dr.onclick=()=>{fugiu=1};
 function perder(){if(p.acabou)return;p.acabou=true;p.el.querySelector('h2').textContent='Final inevitável';
  p.diz('');p.c.innerHTML=`<div style="font-size:64px">🕯️</div><p style="margin:10px 0 16px">Não havia como vencer. Cada escolha sua trouxe você até aqui: este era o final inevitável.</p><button class="pz-go" style="width:100%">Continuar</button>`;
  p.c.querySelector('.pz-go').onclick=p.fim}
 p.cada(()=>{const agora=Date.now(),dt=Math.min(.25,(agora-antes)/1000);antes=agora;if(p.acabou||d.hidden)return;t+=dt;
  boss=Math.min(100,boss+dt*14);vida-=dt*(100/limite)*.6;
  if(!aviso&&t>=prox){lado=Math.random()<.5?-1:1;aviso=Math.max(.6,1.5-t*.03);fugiu=0;p.diz(lado<0?'⚠ Ataque pela ESQUERDA!':'⚠ Ataque pela DIREITA!')}
  else if(aviso){aviso-=dt;if(aviso<=0){aviso=0;prox=t+1.4;if(fugiu!==-lado){vida-=9;p.diz('Ela acertou você!')}else p.diz('Escapou por pouco... ela se refaz.')}}
  if(t<21)vida=Math.max(8,vida);if(vida<=0||t>=limite)perder();else pinta()},100);
 pinta();window.resolverPuzzle=()=>{perder();p.fim();return true}}
window.resolverPuzzle=()=>false;
return{energia,agua,selo,chefe,gerarEnergia,gerarAgua,gerarSelo,molhados,aperta}})();
function puzzle(tipo,done){(PZ[tipo]||PZ.energia)(done)}
function chefe(done){PZ.chefe(done)}
