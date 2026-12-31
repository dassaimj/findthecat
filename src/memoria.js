/* gato disfarçado: objeto que não é móvel; o rabo e as orelhas entregam */
function disfarce(c){const{x:a,y:b}=P(c),f=(G.t+c.blink)%2.6,mexe=f<1?Math.sin(f*12)*7:0;ell(a,b+22,22,4,'#0006');
 x.lineCap='round';x.strokeStyle=c.col;x.lineWidth=7;x.beginPath();x.moveTo(a+14,b+15);x.quadraticCurveTo(a+30,b+20,a+29+mexe*.4,b+2-Math.abs(mexe));x.stroke();x.lineCap='butt';
 if(f>1.5&&f<2.1){x.fillStyle=c.col;tri(a-12,b-12,a-10,b-27,a-2,b-15);tri(a+12,b-12,a+10,b-27,a+2,b-15)}
 x.strokeStyle='#e3d3ff';x.lineWidth=1.5;
 if(c.dis==='vaso'){x.fillStyle='#5f8fc0';x.beginPath();x.moveTo(a-8,b-17);x.quadraticCurveTo(a-6,b-8,a-15,b+1);x.quadraticCurveTo(a-23,b+14,a-10,b+22);x.lineTo(a+10,b+22);x.quadraticCurveTo(a+23,b+14,a+15,b+1);x.quadraticCurveTo(a+6,b-8,a+8,b-17);x.closePath();x.fill();x.stroke();box(a-11,b-21,22,5,'#7fb0dd',2);ell(a,b+7,17,3,'#ffd36b')}
 else{x.fillStyle='#c0567a';x.beginPath();x.moveTo(a-21,b-15);x.quadraticCurveTo(a,b-8,a+21,b-15);x.quadraticCurveTo(a+15,b+4,a+21,b+21);x.quadraticCurveTo(a,b+15,a-21,b+21);x.quadraticCurveTo(a-15,b+4,a-21,b-15);x.fill();x.stroke();ell(a,b+3,3.5,3.5,'#ffd36b');for(const[i,j]of[[-21,-15],[21,-15],[-21,21],[21,21]])ell(a+i,b+j,3,3,'#ffd36b')}
 ring(a,b,c.hold/1.1)}
/* a cor volta: cômodo concluído acende por inteiro e mostra uma lembrança */
const LEMBRANCAS=[
"Lily pulava amarelinha na entrada enquanto o pai varria. Ele sempre errava a contagem de propósito para fazê-la rir.",
"A velha gata cinzenta dormia sobre as roupas limpas. Elias fingia não perceber. Lily sabia que ele adorava.",
"Domingo de futebol no rádio. Lily torcia só para ver o pai pular quando saía um gol.",
"O cheiro de bolo de fubá tomava a cozinha. O primeiro pedaço era sempre de Lily.",
"Quando faltava luz, Elias fazia passarinhos de sombra. Lily dizia que nenhum deles voava tão bem quanto o pai.",
"Ele lia devagar, acompanhando as palavras com o dedo. Ela fingia que estava ensinando o pai a ler.",
"Um desenho de giz na parede: pai, filha e gata. Os três tinham exatamente o mesmo tamanho.",
"Seis velas sobre o bolo. Elias apagou todas junto com Lily, para ela não queimar o dedo.",
"O sininho da gata tocava pelo corredor. Lily chamava, e o pai aparecia de onde estivesse.",
"Na cabeceira, um retrato antigo. Atrás, escrito a lápis: \"Minha menina, seis anos.\""
];
const PAREDES=['#e9b98a','#a9d6d0','#f0c27b','#f3dc8c','#c9b3ea','#b9d49a','#f2a9a0','#f6b8d0','#d8b48c','#a8c4f0'];
let rev=null;
function lembrar(){const i=G.f,jogo=G;G.pause=true;touch=null;rev={g:G,t0:performance.now()};
 /* fechou durante a lembrança: o save já aponta para o cômodo seguinte (no último, para o último) */
 G.prox=Math.min(i+1,ROOMS.length-1);salvar();
 [523,659,784,1047].forEach((f,k)=>setTimeout(()=>tone(f,.9,'sine',.12),k*140));
 const m=$('mem'),b=$('seg');m.querySelector('p').textContent=LEMBRANCAS[i];m.style.display='flex';b.style.visibility='hidden';
 setTimeout(()=>b.style.visibility='visible',1200);
 b.onclick=()=>{if(G!==jogo||!rev)return;rev=null;m.style.display='none';G.pause=false;i===ROOMS.length-1?fimDoJogo():enter(i+1)}}
/* título fixo na cena, para quem gravar um vídeo curto saber de onde é */
function titulo(){const t='Prédio Assombrado · '+ROOMS[G.f].n;x.font='800 20px system-ui';const tam=Math.min(20,Math.floor(20*(W-40)/x.measureText(t).width));x.font=`800 ${tam}px system-ui`;
 const w=x.measureText(t).width+20;x.fillStyle='#06050be6';x.fillRect((W-w)/2,10,w,34);x.fillStyle='#ffd36b';x.textAlign='center';x.fillText(t,W/2,27+tam*.35)}
function drawRev(){const k=clamp((performance.now()-rev.t0)/1800,0,1),alt=$('mem').offsetHeight||150,topo=48,s=clamp((H-alt-topo)/(H-70),.55,1),parede=PAREDES[G.f];
 x.fillStyle=parede;x.fillRect(0,0,W,H);
 x.save();x.translate(W*(1-s)/2,topo);x.scale(s,s);
 x.fillStyle='#ffffff33';for(let i=-34;i<W+34;i+=34)x.fillRect(i,0,12,H);
 door();G.props.forEach(p=>prop({...p,open:false,hold:0}));G.cats.forEach(c=>cat({...c,hold:0}));
 x.restore();
 /* fora do círculo que cresce a partir da porta, tudo continua cinza e escuro */
 const cx=W/2,cy=topo+P(DOOR).y*s,r=k*k*(3-2*k)*Math.hypot(W,H);
 x.save();x.beginPath();x.rect(0,0,W,H);x.arc(cx,cy,r,0,7);x.clip('evenodd');
 x.globalCompositeOperation='saturation';x.fillStyle='#777';x.fillRect(0,0,W,H);
 x.globalCompositeOperation='source-over';x.fillStyle='#06050bb0';x.fillRect(0,0,W,H);x.restore();titulo()}
const drawBase=draw;draw=function(){const cena=!!rev&&rev.g===G;document.body.classList.toggle('rev',cena);
 $('pa').style.display=G&&!G.pause&&!G.fim?'block':'none';if(cena)drawRev();else drawBase()};
