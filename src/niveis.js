/* cômodos: andar, nome, gatos, fantasmas, velocidade, móveis */
const ROOMS=[['Térreo','Portaria',2,1,28,7],['Térreo','Lavanderia',3,1,34,8],['1º andar','Sala do 101',3,1,40,9],['1º andar','Cozinha do 102',4,1,44,9],['2º andar','Quarto do 201',4,1,50,10],['2º andar','Biblioteca',4,1,56,11],['3º andar','Ateliê',4,2,44,11],['3º andar','Salão de festas',5,2,48,12],['Sótão','Depósito',5,2,54,12],['Sótão','Quarto do Amadeu',4,2,62,13]].map(([fl,n,cats,g,v,props])=>({fl,n,cats,g,v,props}));
function slots(){const a=[];for(let c=0;c<4;c++)for(let l=0;l<5;l++)a.push({u:.13+c*.247+rand(-.04,.04),v:.13+l*.19+rand(-.03,.03)});return a.sort(()=>Math.random()-.5)}
/* traço próprio de alguns cômodos: índice -> [marca, aviso ao jogador] */
const TRACOS={3:['range','Móveis rangem: abrir um chama o vulto.'],4:['arisco','Gatos ariscos: pulam uma vez. Siga o miado.'],6:['dupla','Agora são dois vultos.'],7:['raio','Relâmpagos mostram o salão. Fique atento!'],8:['poeira','Poeira: a luz alcança menos.']};
const traco=t=>!!TRACOS[G.f]&&TRACOS[G.f][0]===t;
/* modo Apagão (liberado depois de qualquer final): multiplicadores */
const APAGAO={pilha:1.5,vulto:1.25,alerta:.7};
const gasto=()=>1.3*(G.apagao?APAGAO.pilha:1);
const DOOR={u:.5,v:-.02};
const COLS=['#f4a259','#e8e4ef','#c9a27e','#e76f51'];
/* cômodos com quadro de luz: índice -> fusíveis, achados em ordem (o último derruba a chave) */
const QUADRO={2:3,5:3,8:4};
function floor(i){const f=ROOMS[i],sl=slots();G.f=i;G.cats=[];G.key=false;G.door=0;G.note='';G.sino=false;G.prox=null;G.noteT=0;G.bat=100;G.tut=0;
 const hidden=Math.ceil(f.cats/2),loot=[];for(let k=0;k<hidden;k++)loot.push('cat');const nf=QUADRO[i]||0;G.fus=0;G.nf=nf;if(nf){for(let k=1;k<=nf;k++)loot.push('fus'+k);loot.push('bat','bat')}else loot.push('key','bat');if(i>1)loot.push('boo');if(i>5)loot.push('bat','boo');if(i===9)loot.push('sino');while(loot.length<f.props)loot.push('none');
 G.props=loot.map(l=>({...sl.pop(),loot:l,hold:0,open:false,t:Math.random()*5|0,s:rand(.9,1.2)}));
 for(let k=0;k<f.cats-hidden;k++)G.cats.push(newCat(sl.pop(),k));
 /* gatos disfarçados: a partir da Lavanderia; nos dois últimos andares até 2 */
 const nd=i===0?0:Math.min(i>=7?2:1,G.cats.length),d0=Math.random()<.5?0:1;for(let k=0;k<nd;k++)G.cats[k].dis=['almofada','vaso'][(d0+k)%2];
 G.ghosts=[];for(let k=0;k<f.g;k++)G.ghosts.push(ghostAt());G.livres=sl;G.flash=0;G.flashT=2.5;G.meow=1;G.banner=2.5;touch=null;if(TRACOS[i])say(TRACOS[i][1]);else if(nf)say('Quadro de luz: fusíveis 1 a '+nf);else if(i===1)say('Tem gato fingindo ser objeto. Olhe o rabo!');hud()}
const newCat=(p,k)=>({u:p.u,v:p.v,hold:0,got:false,blink:rand(0,6),col:COLS[k%4]});
function say(t){G.note=t;G.noteT=3.5}
/* fusível fora de ordem fica de lado; quando chega a vez dele, o móvel fecha de novo. Nunca trava. */
function fuse(p){const n=+p.loot.slice(3);
 if(n!==G.fus+1){say('Fusível '+n+'. Antes vem o '+(G.fus+1)+'.');tone(180,.3,'square',.12);return}
 G.fus=n;p.loot='none';
 if(n===G.nf){G.key=true;G.bat=100;say('Luz no quadro! A chave caiu.');tone(1200,.5,'sine',.2);return}
 const q=G.props.find(q=>q.loot==='fus'+(n+1));tone(500+n*150,.25,'sine',.2);
 if(q.open){q.open=false;q.hold=0;say('Encaixou! O '+(n+1)+' estalou. Volte lá.')}else say('Encaixou! Agora o fusível '+(n+1)+'.')}
function open(p){p.open=true;
 if(traco('range'))for(const g of G.ghosts){g.tu=p.u;g.tv=p.v}
 if(p.loot.startsWith('fus'))fuse(p);
 else if(p.loot==='cat'){const c=newCat(p,G.cats.length);c.v+=.01;if(G.f===9&&!G.cats.some(q=>q.col==='#8a8f99'))c.col='#8a8f99';G.cats.push(c);say('Um gato estava escondido!');tone(600,.5,'triangle',.2,0,350)}
 else if(p.loot==='key'){G.key=true;say('Você achou a chave. Ele ouviu...');tone(1200,.3,'sine',.2)}
 else if(p.loot==='bat'){G.bat=Math.min(100,G.bat+35);say('Pilha nova!');tone(880,.3,'sine',.2)}
 else if(p.loot==='boo'){say('BU! O barulho chamou o fantasma!');tone(200,.8,'sawtooth',.3,0,80);const g=G.ghosts[0];g.u=clamp(p.u+(p.u<.5?.3:-.3),0,1);g.v=p.v;g.grace=.6}
 else if(p.loot==='sino'){G.sino=true;say('O sininho da Fumaça!');tone(1568,.6,'sine',.2)}
 else say('Vazio.');hud()}
