/* arte.js: pixel art gerada por código (personagens, cômodos, luz, intro, finais e balões) */
const SPR={};
const mkCv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
/* pincel sem suavização: retângulo, elipse, polígono e linha em pixels inteiros */
function pincel(k){const r=(c,a,b,w,h)=>{k.fillStyle=c;k.fillRect(Math.round(a),Math.round(b),Math.round(w),Math.round(h))};
 const e=(c,cx,cy,rx,ry)=>{k.fillStyle=c;for(let y=Math.floor(cy-ry);y<cy+ry;y++){const v=(y+.5-cy)/ry,d=1-v*v;if(d<=0)continue;const h=rx*Math.sqrt(d),a=Math.round(cx-h),b=Math.round(cx+h);if(b>a)k.fillRect(a,y,b-a,1)}};
 const g=(c,p)=>{k.fillStyle=c;const ys=p.map(v=>v[1]);for(let y=Math.floor(Math.min(...ys));y<Math.max(...ys);y++){const s=[];p.forEach((a,i)=>{const b=p[(i+1)%p.length],m=y+.5;if((a[1]<=m&&b[1]>m)||(b[1]<=m&&a[1]>m))s.push(a[0]+(m-a[1])/(b[1]-a[1])*(b[0]-a[0]))});s.sort((a,b)=>a-b);for(let i=0;i<s.length;i+=2)k.fillRect(Math.round(s[i]),y,Math.max(1,Math.round(s[i+1])-Math.round(s[i])),1)}};
 const l=(c,a,b,d,f,w=1)=>{const n=Math.max(Math.abs(d-a),Math.abs(f-b))|0||1;for(let i=0;i<=n;i++)r(c,a+(d-a)*i/n-w/2,b+(f-b)*i/n-w/2,w,w)};
 return{r,e,g,l}}
/* acabamento: contorno escuro, sombra do lado direito e luz fria do lado esquerdo */
function acabar(base,borda='#160e1f',lum=true){const w=base.width,h=base.height,k=base.getContext('2d'),im=k.getImageData(0,0,w,h),d=im.data,al=(a,b)=>a>=0&&a<w&&b>=0&&b<h&&d[(b*w+a)*4+3]>40;
 if(lum){const s=new Uint8ClampedArray(d);for(let y=0;y<h;y++)for(let a=0;a<w;a++){if(!al(a,y))continue;const i=(y*w+a)*4;let m=1,p=0;if(!al(a+1,y)||!al(a+2,y))m=.72;else if(!al(a,y+1))m=.8;else if(!al(a-1,y)||!al(a,y-1))p=34;for(let j=0;j<3;j++)s[i+j]=d[i+j]*m+p}k.putImageData(new ImageData(s,w,h),0,0)}
 const out=mkCv(w,h),o=out.getContext('2d'),sil=mkCv(w,h),s=sil.getContext('2d');s.drawImage(base,0,0);s.globalCompositeOperation='source-in';s.fillStyle=borda;s.fillRect(0,0,w,h);
 for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])o.drawImage(sil,a,b);o.drawImage(base,0,0);return out}

/* ---------- personagens de corpo inteiro: grade 48x72, pés em y=70 ----------
   estado: i = parado (quadro 2 = piscando), t = falando, w = andando */
function pose(st,f){const w=st==='w',t=st==='t';return{w,t,f,by:w?(f%2?-1:0):t?(f===1?-1:0):(f===1?1:0),
 pe:w?[[-4,0],[0,-2],[4,0],[0,0]][f]:[0,0],pd:w?[[4,0],[0,0],[-4,0],[0,-2]][f]:[0,0],
 br:w?[3,0,-3,0][f]:0,boca:t?[0,2,1,3][f]:0,pisca:st==='i'&&f===2,gesto:t?[0,3,4,2][f]:0}}
function olhos(r,q,y,x1,x2,cor='#2a1a26'){for(const a of[x1,x2]){if(q.pisca){r(cor,a,y+2,3,1)}else{r('#fff',a,y,3,4);r(cor,a+1,y+1,2,3);r('#fff',a+1,y+1,1,1)}}}
function boca(r,q,y,cor='#7a3140'){if(!q.boca)r(cor,22,y+1,5,1);else{r(cor,22,y,5,q.boca);if(q.boca>1)r('#e8788a',23,y+q.boca-1,3,1)}}
const ARTE={
hero({r,e,g,l},q){const b=q.by,[ax,ay]=q.pe,[bx,by]=q.pd;
 e('#8e3f2c',11+(q.w?q.f%2:0),17+b,6,11);e('#b85a38',11,13+b,4,5);r('#ffd23f',13,9+b,5,4);
 for(const[dx,dy]of[[ax+17,ay],[bx+26,by]]){r('#35304f',dx,52+b,6,14+dy-b);r('#8a4b2f',dx-1,63+dy,8,7);r('#b26a42',dx-1,63+dy,8,2);r('#4a2a20',dx-1,69+dy,9,1)}
 g('#e0a81e',[[17,34+b],[31,34+b],[35,56+b],[13,56+b]]);g('#ffd23f',[[18,34+b],[24,34+b],[22,55+b],[15,55+b]]);r('#a87410',24,37+b,1,19);r('#a87410',17,49+b,5,1);r('#a87410',28,49+b,5,1);
 for(const y of[40,45,50])r('#6a4a10',26,y+b,2,2);
 l('#c98a14',17,37+b,13-q.br,49+b,5);r('#e8b08a',11-q.br,49+b,4,4);
 const hx=36+q.br,hy=46+b-q.gesto;l('#e0a81e',31,37+b,hx-1,hy,5);r('#e8b08a',hx-2,hy-1,4,4);
 l('#8a6a30',hx,hy+2,hx+1,hy+5,1);r('#c9a25a',hx-2,hy+5,7,2);r('#fff1b0',hx-1,hy+7,5,6);r('#ffd36b',hx,hy+9,3,4);r('#c9a25a',hx-2,hy+13,7,2);
 l('#4a3022',18,35+b,31,50+b,2);r('#7a5232',28,48+b,9,9);r('#9a6c44',28,48+b,9,3);r('#ffd36b',32,51+b,2,2);
 r('#d99a72',21,31+b,6,4);
 e('#f0bc94',24,21+b,11,11.5);
 g('#a44a30',[[13,22+b],[12,13+b],[18,8+b],[29,8+b],[36,14+b],[36,23+b],[33,17+b],[28,14+b],[20,18+b],[15,18+b],[15,27+b]]);r('#c86a44',19,10+b,11,2);r('#c86a44',17,12+b,4,2);
 olhos(r,q,21+b,19,28);r('#7a3a2a',19,19+b,4,1);r('#7a3a2a',28,19+b,4,1);r('#f29a8a',16,26+b,3,2);r('#f29a8a',31,26+b,3,2);r('#c98068',24,25+b,1,2);boca(r,q,28+b);
 e('#e8485c',24,34+b,9,3.5);g('#e8485c',[[17,34+b],[22,35+b],[18-(q.w?3:0),46+b],[13-(q.w?3:0),43+b]]);r('#b8283e',19,36+b,10,1)},
senhora({r,e,g,l},q){const b=q.by,a=q.pe[0]>>1,c=q.pd[0]>>1;
 r('#2b2130',17+a,66+q.pe[1],7,4);r('#2b2130',26+c,66+q.pd[1],7,4);
 g('#554673',[[17,40+b],[31,40+b],[36,67],[12,67]]);r('#3d3256',18,50+b,2,16);r('#3d3256',24,48+b,2,18);r('#3d3256',30,52+b,2,14);r('#7a68a0',13,64,23,2);
 r('#554673',16,33+b,17,10);
 g('#a3466f',[[16,32+b],[32,32+b],[38,45+b],[29,43+b],[24,52+b],[19,43+b],[10,45+b]]);l('#d0749c',16,33+b,11,44+b,2);l('#d0749c',32,33+b,37,44+b,2);
 for(const[u,v]of[[12,45],[16,44],[21,48],[27,48],[32,44],[36,45]])r('#d0749c',u,v+b,1,3);e('#ffd36b',24,37+b,2,2);r('#fff3c0',23,36+b,1,1);
 l('#a3466f',16,38+b,13,48+b,5);r('#d9a684',11,48+b,4,4);
 const hx=37,hy=46+b-q.gesto;l('#a3466f',32,38+b,hx-1,hy,5);
 l('#6a4228',hx+2,hy,hx+3+a,68,2);l('#8a5c38',hx+2,hy,hx+1,hy-3,2);l('#8a5c38',hx+1,hy-3,hx-2,hy-2,2);r('#c9a25a',hx+2+a,67,3,3);r('#e0ac88',hx-2,hy,5,4);
 e('#dbd6e6',24,8+b,7,6);l('#a9a2bc',20,8+b,28,7+b,1);r('#c9a25a',28,4+b,6,1);
 e('#dfae8a',24,23+b,11,11);
 g('#d8d3e4',[[13,27+b],[12,16+b],[18,11+b],[30,11+b],[36,16+b],[35,27+b],[33,19+b],[27,15+b],[24,17+b],[21,15+b],[15,19+b]]);r('#f4f1fa',18,13+b,5,2);
 olhos(r,q,23+b,18,27);for(const u of[16,26]){r('#5a3a6a',u,21+b,7,1);r('#5a3a6a',u,28+b,7,1);r('#5a3a6a',u,22+b,1,6);r('#5a3a6a',u+6,22+b,1,6)}r('#5a3a6a',23,23+b,3,1);
 r('#b98468',24,26+b,2,3);boca(r,q,30+b,'#8a3a48');r('#c48f70',19,30+b,1,2);r('#c48f70',30,30+b,1,2);r('#f0e8f8',13,27+b,1,2);r('#f0e8f8',35,27+b,1,2)},
zelador({r,e,g,l},q){const b=q.by,[ax,ay]=q.pe,[bx,by]=q.pd;
 for(const[dx,dy]of[[ax+15,ay],[bx+26,by]]){r('#4e5a3c',dx,52+b,8,14+dy-b);r('#2c2730',dx-1,64+dy,10,6);r('#4a4450',dx-1,64+dy,10,2)}
 g('#8a8474',[[14,33+b],[35,33+b],[36,54+b],[13,54+b]]);g('#616c48',[[16,42+b],[33,42+b],[35,56+b],[14,56+b]]);l('#616c48',17,34+b,19,43+b,3);l('#616c48',32,34+b,30,43+b,3);r('#ffd36b',18,42+b,2,2);r('#ffd36b',30,42+b,2,2);r('#4f5838',21,45+b,8,6);r('#3a2c20',14,52+b,22,2);
 r('#ffd36b',15,54+b,3,3);r('#20180f',16,55+b,1,1);l('#e0b24a',16,57+b,14+(q.f%2),62+b,1);l('#e0b24a',17,57+b,18,61+b,1);
 l('#8a8474',15,36+b,11,48+b,6);r('#d39b78',9,47+b,5,5);
 const hx=39,hy=45+b-q.gesto;l('#9a6b42',hx+1,12+b,hx+2,62,2);r('#b9b4a8',hx-2,61,9,4);for(let k=0;k<5;k++)r('#d8d3c4',hx-2+k*2,65,1,4+((k+q.f)%2));
 l('#8a8474',34,36+b,hx-1,hy,6);r('#d39b78',hx-2,hy-2,6,6);
 r('#d39b78',20,31+b,9,3);
 e('#dca47f',24,22+b,11.5,11);
 r('#c9c5cf',12,19+b,4,8);r('#c9c5cf',33,19+b,4,8);
 g('#43566e',[[12,17+b],[15,9+b],[24,7+b],[33,9+b],[36,17+b]]);r('#2e3b4d',12,16+b,30,3);r('#61789a',17,10+b,12,2);r('#ffd36b',23,12+b,3,3);
 l('#6a5560',17,20+b,22,22+b,2);l('#6a5560',32,20+b,27,22+b,2);
 if(q.pisca){r('#20151c',18,24+b,3,1);r('#20151c',29,24+b,3,1)}else{r('#20151c',19,23+b,2,3);r('#20151c',29,23+b,2,3)}
 e('#c4806a',24.5,26.5+b,3,2.5);boca(r,q,32+b,'#5a2430');g('#d8d4de',[[16,31+b],[20,28+b],[24,29+b],[29,28+b],[33,31+b],[28,31+b],[24,30+b],[21,31+b]]);
 for(const[u,v]of[[15,29],[17,32],[31,32],[33,29],[28,33],[21,33]])r('#a58a7c',u,v+b,1,1)},
fantasma({r,e,g,l},q){const b=[0,1,2,1][q.f%4],s=[0,2,0,-2][q.f%4],c='#bfe4ff',d='#93c4ee';
 g(c,[[14,34+b],[34,34+b],[37,50+b],[33+s,58],[37+s,68],[29,61],[26-s,70],[22,60],[15+s,67],[15,56],[11,50+b]]);g(d,[[28,36+b],[34,36+b],[37,50+b],[33+s,58],[37+s,68],[30,60]]);
 g('#7fa9d8',[[19,34+b],[24,44+b],[29,34+b],[28,52+b],[20,52+b]]);r('#e8f6ff',22,35+b,4,9);for(const y of[40,45,50])r('#e8f6ff',24,y+b,1,2);
 l(c,15,37+b,7-(q.gesto>>1),48+b-s-q.gesto,5);l(d,33,37+b,41+(q.gesto>>1),46+b+s-q.gesto,5);r(c,5-(q.gesto>>1),47+b-s-q.gesto,5,4);r(d,39+(q.gesto>>1),45+b+s-q.gesto,5,4);
 e(c,24,21+b,12,13);g(d,[[12,19+b],[13,10+b],[22,6+b],[32,8+b],[37,18+b],[33,15+b],[27,12+b],[16,14+b]]);l('#e8f6ff',17,9+b,30,11+b,1);
 for(const u of[20,29]){e('#14162e',u,22+b,3,q.pisca?.8:4);if(!q.pisca)r('#8fe8ff',u-1,21+b,2,2)}
 l('#6b8fc0',16,17+b,22,16+b,1);l('#6b8fc0',32,17+b,26,16+b,1);l('#6b8fc0',19,28+b,24,27+b,2);l('#6b8fc0',24,27+b,29,28+b,2);e('#14162e',24,31+b,2.5,[1,2.5,1.8,3][q.t?q.f:0])},
gata({r,e,g,l},q){const c='#8a8f99',s=[0,2,3,1][q.f%4],b=q.by;
 l(c,33,65,40,60,5);l(c,40,60,39+s,50-s,4);r('#c9ccd4',37+s,48-s,4,4);
 e(c,24,58+b,12,12);e('#e9e6f2',24,62+b,6,8);
 r(c,16,60,6,10);r(c,26,60,6,10);e('#e9e6f2',19,68,4,2.5);e('#e9e6f2',29,68,4,2.5);
 e(c,24,42+b,12,10);g(c,[[13,40+b],[13,27+b],[22,33+b]]);g(c,[[35,40+b],[35,27+b],[26,33+b]]);g('#e88ca0',[[15,36+b],[15,30+b],[20,34+b]]);g('#e88ca0',[[33,36+b],[33,30+b],[28,34+b]]);
 r('#696e7a',22,33+b,1,4);r('#696e7a',25,33+b,1,4);
 for(const u of[19,29]){if(q.pisca)r('#241820',u-2,42+b,5,1);else{e('#ffe66b',u,42+b,3,3.2);r('#17101c',u-.5,40+b,2,5);r('#fff',u-1,40+b,1,1)}}
 r('#e8788a',23,46+b,3,2);if(q.boca>1){r('#7a3140',23,49+b,3,q.boca)}else r('#59505e',22,49+b,5,1);
 for(const k of[-1,1]){l('#f4efff',24+k*5,47+b,24+k*15,45+b,1);l('#f4efff',24+k*5,49+b,24+k*14,51+b,1)}},
outro({r,e,g},q){const b=q.by;r('#2d2a40',17,52,6,18);r('#2d2a40',26,52,6,18);g('#6a5aa0',[[16,33+b],[32,33+b],[35,55],[13,55]]);e('#d9a27e',24,22+b,11,11);g('#3a2a30',[[13,22+b],[14,11+b],[34,11+b],[35,22+b],[30,16+b],[18,16+b]]);olhos(r,q,21+b,19,27);boca(r,q,29+b)}};
/* olhos de cada um: [x esquerdo, x direito, y] */
const OLHOS={hero:[19,28,21],senhora:[18,27,23],zelador:[18,28,23],fantasma:[18,27,19],gata:[17,27,39],outro:[19,27,21]};
function expressao(p,id,q,h){const[a,b,y]=OLHOS[id]||OLHOS.outro,v=y+(id==='fantasma'?[0,1,2,1][q.f%4]:q.by),cor=id==='fantasma'?'#24305a':'#3a1a20';
 const s=(x0,y0,x1,y1)=>p.l(cor,x0,y0,x1,y1,1.6);
 if(h==='bravo'){s(a-1,v-4,a+4,v-1);s(b+4,v-4,b-1,v-1)}
 else if(h==='triste'){s(a-1,v-1,a+4,v-4);s(b+4,v-1,b-1,v-4);p.r('#8fd8ff',a,v+4,2,3);p.r('#e8f8ff',a,v+4,1,1)}
 else if(h==='susto'){s(a-1,v-5,a+3,v-5);s(b,v-5,b+4,v-5)}
 else if(h==='duvida'){s(a-1,v-3,a+3,v-3);s(b,v-4,b+4,v-6)}}
function folha(id,st,f,h=''){const key=id+st+f+h;if(SPR[key])return SPR[key];const c=mkCv(48,72),p=pincel(c.getContext('2d')),q=pose(st,f);ARTE[id](p,q);if(h)expressao(p,id,q,h);return SPR[key]=acabar(c,id==='fantasma'?'#3b5f9a':'#160e1f')}
/* aceita ids do contrato e os nomes antigos da história */
function idArte(w){if(ARTE[w])return w;w=String(w);if(typeof PERSONAGENS==='object')for(const k in PERSONAGENS){const n=PERSONAGENS[k];if(w===((n&&n.nome)||n)&&ARTE[k])return k}
 return /zuleide/i.test(w)?'senhora':/nina/i.test(w)?'hero':/amadeu/i.test(w)?'fantasma':'outro'}
function nomeDe(w){const p=typeof PERSONAGENS==='object'&&PERSONAGENS[w];if(p)return p.nome||p;return{hero:'Heroína',senhora:'Senhora',zelador:'Zelador',fantasma:'Fantasma',gata:'Gata'}[w]||w}
/* cx = centro, pes_y = chão, altura = altura do corpo em px; st = i, t ou w */
function spr(ctx,id,cx,pes_y,altura,t,st='i',h=''){id=idArte(id);t=t||0;const s=altura/68,f=st==='w'?Math.floor(t*8)%4:st==='t'?Math.floor(t*9)%4:id==='fantasma'||id==='gata'?((t%3.7)<.14?2:[0,1,3,1][Math.floor(t*3)%4]):(t%3.7)<.14?2:Math.floor(t*1.6)%2;
 ctx.save();ctx.imageSmoothingEnabled=false;if(id==='fantasma'){ctx.globalAlpha*=.88;pes_y+=Math.sin(t*2.6)*3*s-3*s}
 ctx.drawImage(folha(id,st==='i'&&(id==='fantasma'||id==='gata')&&f!==2?'i':st,f,h),cx-24*s,pes_y-70*s,48*s,72*s);ctx.restore()}
/* brilho radial pronto, para não criar gradiente a cada quadro */
function brilho(rgb){const k='g'+rgb;if(SPR[k])return SPR[k];const c=mkCv(128,128),g=c.getContext('2d'),gr=g.createRadialGradient(64,64,2,64,64,64);gr.addColorStop(0,`rgba(${rgb},1)`);gr.addColorStop(.45,`rgba(${rgb},.45)`);gr.addColorStop(1,`rgba(${rgb},0)`);g.fillStyle=gr;g.fillRect(0,0,128,128);return SPR[k]=c}
function halo(k,rgb,a,b,r,al){k.globalAlpha=al;k.drawImage(brilho(rgb),a-r,b-r,r*2,r*2);k.globalAlpha=1}
/* ---------- cômodos: parede com profundidade, chão em perspectiva; um desenho por cômodo, guardado em canvas ---------- */
/* [parede, detalhe, rodapé, chão, junta, tapete, estampa, piso] */
const TEMAS=[['#5a4260','#66506e','#3a2434','#4a3040','#2e1c2a','#6e2a3e','listra','tabua'],
['#3a5560','#46656e','#243a42','#3d5058','#263640','#2e4a6a','azulejo','xadrez'],
['#66503a','#74604a','#3e2c20','#503826','#33231a','#7a3040','losango','tabua'],
['#46604a','#537056','#2a3c2e','#5a5248','#3a342e','#8a5a2a','xadrez','xadrez'],
['#4a4a78','#5a5a8c','#2c2c4c','#46344e','#2c2034','#5a3a7a','estrela','tabua'],
['#533a32','#62483e','#32201c','#47302a','#2c1c18','#2a5a48','listra','tabua'],
['#6a5268','#7a6278','#403040','#544440','#362a28','#3a5a7a','mancha','tabua'],
['#6e3650','#80445e','#44202f','#4c2e30','#301a1e','#8a6a22','losango','xadrez'],
['#4e4236','#5a4e40','#30281e','#443628','#2a2018','#4a3a30','madeira','tabua'],
['#46587a','#556890','#2a3450','#48364a','#2c202e','#7a3a5a','estrela','tabua']];
function pintaComodo(k,i,w,h){const T=TEMAS[i],chao=136,r=(c,a,b,l,m)=>{k.fillStyle=c;k.fillRect(a,b,l,m)},pol=(c,p)=>{k.fillStyle=c;k.beginPath();p.forEach((v,n)=>n?k.lineTo(v[0],v[1]):k.moveTo(v[0],v[1]));k.fill()},
 lin=(c,a,b,d,e,l=1)=>{k.strokeStyle=c;k.lineWidth=l;k.beginPath();k.moveTo(a,b);k.lineTo(d,e);k.stroke()},rnd=n=>{const v=Math.sin(n*91.7+i*13.3)*43758.5;return v-Math.floor(v)};
 r(T[0],0,0,w,chao);
 /* estampa da parede */
 if(T[6]==='listra')for(let a=4;a<w;a+=18){r(T[1],a,0,7,chao);r(T[2]+'66',a+10,0,1,chao)}
 else if(T[6]==='azulejo')for(let b=6,n=0;b<chao;b+=16,n++){r(T[2]+'99',0,b,w,1);for(let a=(n%2)*10;a<w;a+=20){r(T[2]+'99',a,b,1,16);r(T[1],a+2,b+2,6,2)}}
 else if(T[6]==='xadrez')for(let a=0;a<w;a+=14){r(T[1]+'88',a,0,6,chao);r(T[1]+'88',0,a%chao,w,6)}
 else if(T[6]==='losango')for(let b=10,n=0;b<chao;b+=20,n++)for(let a=(n%2)*12+4;a<w;a+=24)pol(T[1],[[a,b-7],[a+5,b],[a,b+7],[a-5,b]]);
 else if(T[6]==='estrela')for(let n=0;n<70;n++){const a=rnd(n)*w,b=rnd(n+99)*chao;r(T[1],a-2,b,5,1);r(T[1],a,b-2,1,5);if(n%5===0)r('#ffe9a0aa',a,b,1,1)}
 else if(T[6]==='mancha')for(let n=0;n<34;n++){k.fillStyle=['#f4a25933','#6fe3c533','#8fb8ff33','#e76f5133'][n%4];k.beginPath();k.arc(rnd(n)*w,rnd(n+50)*chao,2+rnd(n+7)*6,0,7);k.fill()}
 else for(let a=0;a<w;a+=26){r(T[2],a,0,2,chao);r(T[1],a+8,rnd(a)*90,1,24);r('#0006',a+5,14,2,2);r('#0006',a+5,96,2,2)}
 /* lambri e rodapé */
 r(T[2],0,100,w,chao-100);for(let a=6;a<w;a+=34){r('#ffffff12',a,107,26,22);r('#00000040',a+2,109,24,20)}r(T[1],0,98,w,4);r('#ffffff30',0,98,w,1);r('#00000070',0,chao-5,w,5);
 /* teto */
 r('#1c1224',0,0,w,56);r(T[2],0,52,w,7);r('#ffffff25',0,58,w,1);for(let a=10;a<w;a+=60)r('#0005',a,0,5,52);
 decora(k,i,w,r,pol,lin);
 /* chão */
 r(T[3],0,chao,w,h-chao);const fx=w/2,fy=-40,xb=(a,y)=>fx+(a-fx)*(y-fy)/(chao-fy);
 if(T[7]==='tabua'){for(let a=-w*.4;a<w*1.4;a+=34)lin(T[4],a,chao,xb(a,h),h,1.5);for(let n=0;n<60;n++){const y=chao+rnd(n)*(h-chao),a=Math.floor(rnd(n+31)*w/34)*34;lin(T[4],xb(a,y),y,xb(a+34,y),y,1.2);r('#ffffff10',xb(a+12,y),y+2,8,1)}}
 else{for(let y=chao,p=22,n=0;y<h;y+=p,p+=2.2,n++){const y2=y+p;for(let a=-w,m=0;a<w*2;a+=36,m++)if((n+m)%2)pol(T[4],[[xb(a,y),y],[xb(a+36,y),y],[xb(a+36,y2),y2],[xb(a,y2),y2]])}}
 /* tapete em perspectiva */
 const t0=chao+10,tl=(y,m)=>w*.13+(y-chao)*.11-m;
 pol(T[5],[[fx-tl(t0,0),t0],[fx+tl(t0,0),t0],[fx+tl(h,0),h],[fx-tl(h,0),h]]);
 for(const m of[5,9]){lin('#e0b46a88',fx-tl(t0,m),t0+m,fx-tl(h,m),h,m>6?1:2);lin('#e0b46a88',fx+tl(t0,m),t0+m,fx+tl(h,m),h,m>6?1:2);lin('#e0b46a88',fx-tl(t0,m),t0+m,fx+tl(t0,m),t0+m,m>6?1:2)}
 for(let y=t0+40;y<h;y+=64)pol('#e0b46a44',[[fx,y-14],[fx+16,y],[fx,y+14],[fx-16,y]]);
 /* sombra no encontro parede/chão e paredes laterais */
 let g=k.createLinearGradient(0,chao,0,chao+46);g.addColorStop(0,'#000a');g.addColorStop(1,'#0000');r(g,0,chao,w,46);
 for(const s of[0,1]){const X=a=>s?w-a:a;pol(T[0],[[X(0),20],[X(13),58],[X(13),chao],[X(0),chao+56]]);pol('#0007',[[X(0),20],[X(13),58],[X(13),chao],[X(0),chao+56]]);pol(T[2],[[X(0),chao+18],[X(13),chao-24],[X(13),chao],[X(0),chao+56]]);pol('#0008',[[X(0),chao+56],[X(13),chao],[X(5),h],[X(0),h]]);lin('#ffffff22',X(13),56,X(13),chao,1.5);lin('#0008',X(13),chao,X(0),chao+56,2)}
 g=k.createLinearGradient(0,0,0,h);g.addColorStop(0,'#0006');g.addColorStop(.15,'#0000');g.addColorStop(.75,'#0000');g.addColorStop(1,'#0008');r(g,0,0,w,h);
 /* teias e sujeira */
 k.strokeStyle='#d8d4ee55';k.lineWidth=1;for(const s of[0,1]){if(s===0&&i%2)continue;const X=a=>s?w-a:a;for(const a of[0,.4,.8,1.2,1.57]){k.beginPath();k.moveTo(X(0),58);k.lineTo(X(Math.cos(a)*38),58+Math.sin(a)*38);k.stroke()}for(const d of[12,22,32]){k.beginPath();for(let a=0;a<1.6;a+=.392){const p=[X(Math.cos(a)*d),58+Math.sin(a)*d];a?k.lineTo(p[0],p[1]):k.moveTo(p[0],p[1])}k.stroke()}}
 for(let n=0;n<14;n++){const a=rnd(n+200)*w,b=chao+20+rnd(n+230)*(h-chao-40);r('#0004',a,b,7,3);r('#ffffff14',a+1,b,3,1)}}
/* enfeites de parede, dos dois lados da porta (centro livre: porta) */
function decora(k,i,w,r,pol,lin){const m=w/2,quadro=(a,b,l,h,c='#8fb8ff')=>{r('#0006',a+3,b+3,l,h);r('#c9a25a',a,b,l,h);r('#2a1c24',a+3,b+3,l-6,h-6);r(c,a+5,b+5,l-10,h-10)},
 janela=(a,b)=>{r('#2a1a20',a-3,b-3,40,50);r('#1b2450',a,b,34,44);r('#e9e4c8',a+20,b+6,8,8);r('#1b2450',a+18,b+4,7,7);for(const[u,v]of[[6,8],[10,26],[28,30],[5,38]])r('#fff9',a+u,b+v,1,1);r('#6b4a38',a+16,b,2,44);r('#6b4a38',a,b+21,34,2);r('#8a6248',a-5,b+44,44,4);r('#7a2e44',a-7,b-5,9,50);r('#7a2e44',a+32,b-5,9,50)},
 arandela=a=>{k.drawImage(brilho('255,210,130'),a-30,56,60,60);r('#c9a25a',a-2,84,4,11);r('#ffd98a',a-6,75,12,10);r('#fff3c8',a-3,77,6,6)};
 const E=m-Math.min(w*.37,190),D=m+Math.min(w*.37,190);
 arandela(m-44);arandela(m+44);
 if(i===0){for(let u=0;u<3;u++)for(let v=0;v<2;v++){const a=E-27+u*19,b=68+v*15;r('#b98a3c',a,b,17,13);r('#8a6428',a+2,b+2,13,9);r('#20140c',a+5,b+4,7,2)}quadro(D-20,66,40,28,'#c9a27e');r('#2a1c24',D-9,72,18,3);r('#2a1c24',D-12,80,24,3)}
 else if(i===1){lin('#d8d4ee',14,66,m-52,72,1);lin('#d8d4ee',m+52,72,w-14,66,1);[[E-22,'#e8e4ef'],[E+6,'#e8848c'],[D-24,'#8fb8ff'],[D+4,'#ffd36b']].forEach(([a,c],n)=>{r(c,a,69,18,24-n%2*6);r('#0003',a+12,69,6,24-n%2*6);r('#6a4a30',a+2,67,3,5);r('#6a4a30',a+13,67,3,5)})}
 else if(i===2){janela(E-17,62);quadro(D-24,68,20,26,'#e8b08a');quadro(D+2,64,24,20)}
 else if(i===3){for(const a of[E,D]){r('#8a6248',a-28,88,56,4);r('#0006',a-28,92,56,3)}[[E-24,'#c4683f',12],[E-7,'#6f8fb0',16],[E+11,'#d9c8a0',10],[D-24,'#e8e4ef',8],[D-10,'#e8e4ef',8],[D+6,'#b04a4a',14]].forEach(([a,c,h])=>{r(c,a,88-h,12,h);r('#ffffff55',a+1,88-h,2,h)});for(const a of[D-14,D+2,D+16]){lin('#888',a,62,a,70,1);r('#59636e',a-5,70,10,7)}}
 else if(i===4){janela(E-17,62);quadro(D-18,66,36,28,'#f6b8d0');r('#8a4a6a',D-5,78,10,8);r('#8a4a6a',D-8,73,5,6);r('#8a4a6a',D+3,73,5,6)}
 else if(i===5){for(const a of[E,D]){r('#2a1810',a-32,58,64,74);for(let v=0;v<4;v++){const b=62+v*18;r('#1a0e0a',a-28,b,56,15);for(let u=a-27,n=0;u<a+24;n++){const l=3+(n*7+v*3)%4,h=10+(n*5+v)%5;r(['#a8453f','#3f7a58','#b98a3c','#4a5a98','#7a4a80'][(n+v*2)%5],u,b+15-h,l,h);r('#ffffff30',u,b+17-h,l,1);u+=l+1}r('#6b4630',a-30,b+15,60,3)}}}
 else if(i===6){for(const[a,c]of[[E,'#6fe3c5'],[D,'#f4a259']]){lin('#a07850',a-14,132,a,72,3);lin('#a07850',a+14,132,a,72,3);quadro(a-19,66,38,44,'#efe6d0');pol(c,[[a-12,104],[a-2,78],[a+12,102]]);r('#e76f51',a+2,76,8,8)}}
 else if(i===7){for(const s of[0,1]){const a=s?m+54:14,b=s?w-14:m-54;lin('#d8d4ee',a,62,b,62,1);for(let u=a,n=0;u<b-10;u+=14,n++)pol(['#ffd36b','#6fe3c5','#e8848c','#8fb8ff'][n%4],[[u,63],[u+12,63],[u+6,78]])}for(const[a,c]of[[E,'#e8485c'],[D,'#8fb8ff']]){lin('#ccc',a,96,a+4,126,1);k.fillStyle=c;k.beginPath();k.ellipse(a,86,10,13,0,0,7);k.fill();r('#ffffff66',a-5,79,3,5)}}
 else if(i===8){for(const a of[E,D]){r('#3a2a1a',a-7,0,12,136);r('#ffffff18',a-7,0,2,136)}r('#3a2a1a',0,62,w,9);r('#ffffff18',0,62,w,2);[[E-34,104],[E-6,104],[E-22,78],[D+2,104],[D+14,78]].forEach(([a,b])=>{r('#8a6a44',a,b,26,26);r('#6a4e30',a+3,b+3,20,20);lin('#a8865c',a+3,b+3,a+23,b+23,3)})}
 else{janela(E-17,62);quadro(D-24,64,48,34,'#f4efe0');for(const[a,h,c]of[[D-13,14,'#3a5a9a'],[D-1,8,'#b0486a'],[D+11,6,'#777']]){lin(c,a,94,a,94-h,2);k.strokeStyle=c;k.lineWidth=1.5;k.beginPath();k.arc(a,92-h,3,0,7);k.stroke();lin(c,a-4,97-h,a+4,97-h,1.5)}}}
function comodo(i){const key='c'+i+'_'+W+'x'+H+'_'+D;if(SPR.fundo&&SPR.fundo.key===key)return SPR.fundo.c;const c=mkCv(Math.ceil(W*D),Math.ceil(H*D)),k=c.getContext('2d');k.setTransform(D,0,0,D,0,0);pintaComodo(k,i,W,H);SPR.fundo={key,c};return c}
function corredor(i){x.drawImage(comodo(i),0,0,W,H)}

/* ---------- porta ---------- */
function folhaPorta(on){const key='porta'+on;if(SPR[key])return SPR[key];const c=mkCv(32,40),{r,e}=pincel(c.getContext('2d'));
 e('#8a6a50',16,10,15,10);r('#8a6a50',1,10,30,29);e(on?'#c98b4a':'#54392a',16,11,13,9);r(on?'#c98b4a':'#54392a',3,11,26,28);
 for(const[a,b,h]of[[6,10,9],[18,10,9],[6,24,12],[18,24,12]]){r(on?'#a86c34':'#3c281e',a,b,8,h);r(on?'#e8ac66':'#6a4c38',a,b+h,8,1)}
 r('#ffd36b',24,22,3,3);r('#fff3c0',24,22,1,1);r('#3a2a30',3,14,2,4);r('#3a2a30',3,31,2,4);return SPR[key]=acabar(c,'#160e1f',false)}
door=function(){corredor(G.f);
 /* lembrança: a mesma sala, agora acesa com a cor do dia */
 if(rev&&rev.g===G){x.save();x.globalCompositeOperation='screen';x.globalAlpha=.34;x.fillStyle=PAREDES[G.f];x.fillRect(0,0,W,H);x.restore()}
 const{x:a,y:b}=P(DOOR),on=ready();if(on)halo(x,'255,211,107',a,b+18,62,.55);
  const ab=on?clamp(G.door,0,1):0;x.save();x.imageSmoothingEnabled=false;x.drawImage(folhaPorta(on?1:0),a-24,b-12,48,60);
 if(ab>0){x.beginPath();x.moveTo(a-20,b+46);x.lineTo(a-20,b+6);x.ellipse(a,b+6,20,14,0,3.14,6.283);x.lineTo(a+20,b+46);x.clip();x.fillStyle='#ffd98a';x.fillRect(a-22,b-12,44,60);halo(x,'255,255,230',a,b+22,30,.9);
  x.drawImage(folhaPorta(1),a-24,b-12,48*(1-ab*.85),60)}x.restore();
 if(ab>0){x.fillStyle=`rgba(255,215,130,${ab*.3})`;x.beginPath();x.moveTo(a-20,b+46);x.lineTo(a+20,b+46);x.lineTo(a+20+ab*34,b+100);x.lineTo(a-20-ab*34,b+100);x.fill()}
 x.fillStyle='#000a';x.fillRect(a-30,b+46,60,3);x.fillStyle='#fff';x.textAlign='center';x.font='700 12px system-ui';if(on){x.strokeStyle='#2a1408';x.lineWidth=3;x.lineJoin='round';x.strokeText('SAIR',a,b+22);x.lineWidth=1;x.lineJoin='miter'}x.fillText(on?'SAIR':'🔒',a,b+22);ring(a,b+18,G.door)};

/* ---------- móveis: grade 44x44, desenhados a 1,4x ---------- */
function folhaMovel(t,aberto){const key='m'+t+aberto;if(SPR[key])return SPR[key];const c=mkCv(44,44),{r,e,g,l}=pincel(c.getContext('2d'));
 if(t===0){r('#8d5f45',8,5,28,35);r('#b07e58',6,3,32,4);for(const y of[10,20,30]){r('#6d4534',11,y,22,8);r('#8a5c44',11,y,22,1);r('#ffd36b',20,y+3,4,2)}r('#5a382a',9,40,4,3);r('#5a382a',31,40,4,3);
  if(aberto){r('#1a0e10',11,20,22,8);r('#a8745a',9,26,26,6);r('#8a5c44',11,26,22,2)}else{r('#e8e4ef',24,0,5,3);r('#c9a25a',13,0,4,3)}}
 else if(t===1){e('#7b58a8',22,13,17,12);r('#7b58a8',7,12,30,17);r('#9a75c8',10,25,24,12);r('#b290da',10,25,24,2);r('#8a66b8',3,19,8,19);r('#8a66b8',33,19,8,19);e('#a684d2',7,20,4.5,3.5);e('#a684d2',37,20,4.5,3.5);l('#5e3f88',22,3,22,23);for(const[a,b]of[[15,9],[29,9],[15,18],[29,18]])r('#5e3f88',a,b,2,2);r('#5a3b2c',6,38,4,4);r('#5a3b2c',34,38,4,4);
  if(aberto){r('#3a2450',10,23,24,5);g('#b290da',[[9,15],[35,13],[36,20],[10,23]])}}
 else if(t===2){e('#c99a48',22,18,14,18);e('#6f8fb0',22,18,10.5,14.5);l('#cfe4f4',15,18,25,7,2);l('#a8c4dc',17,26,29,13,1);r('#ffd36b',20,0,4,3);r('#b98a3c',20,34,4,6);r('#b98a3c',11,39,22,4);
  if(aberto){l('#16202c',22,10,18,19);l('#16202c',18,19,26,23);l('#16202c',26,23,21,31)}}
 else if(t===3){for(const[a,b,d,f]of[[22,27,8,13],[22,27,36,15],[22,27,22,5],[22,28,7,24],[22,28,37,25]]){l('#3f7a54',a,b,d,f,3);e('#4f9a6a',(a+d*2)/3,(b+f*2)/3,5,6);l('#7cc48e',a,b,d,f,1)}r('#c4683f',12,29,20,4);g('#b85a34',[[13,33],[31,33],[28,43],[16,43]]);r('#e08a5a',10,27,24,4);
  if(aberto){e('#3a2418',33,41,7,2.5);r('#3a2418',28,40,3,2)}}
 else{r('#a0784e',5,18,34,23);r('#c49a68',3,13,38,6);for(const y of[24,31])r('#7c5a38',5,y,34,1);l('#7c5a38',7,20,36,39,3);l('#7c5a38',36,20,7,39,3);for(const a of[6,36]){r('#59636e',a,19,2,21);r('#cfd6de',a,21,2,1);r('#cfd6de',a,37,2,1)}
  if(aberto){r('#1a1008',6,13,32,6);g('#c49a68',[[3,8],[34,1],[36,6],[5,13]])}else{r('#e8e4ef',14,9,9,4);r('#c9b890',26,10,7,3)}}
 return SPR[key]=acabar(c)}
prop=function(p){const{x:a,y:b}=P(p),s=p.s||1;ell(a,b+29*s,28*s,5*s,'#0007');x.save();x.imageSmoothingEnabled=false;x.globalAlpha*=p.open?.55:1;x.drawImage(folhaMovel(p.t,p.open?1:0),a-31*s,b-31*s,62*s,62*s);x.restore();ring(a,b,p.open?0:p.hold/1.2)};

/* ---------- gatos do cômodo ---------- */
function folhaGato(col,f,pisca,feliz){const key='k'+col+f+pisca+(feliz?'f':'');if(SPR[key])return SPR[key];const c=mkCv(40,40),{r,e,g,l}=pincel(c.getContext('2d')),s=[-2,0,2,0][f],claro=col==='#e8e4ef'?'#c9c2d8':'#fff0dc';
 l(col,26,32,33,30,4);l(col,33,30,33+s,19,4);r(claro,31+s,16,4,4);
 e(col,19,28,11,9);e(claro,19,31,5,6);e(claro,13,36,4,2.5);e(claro,25,36,4,2.5);
 e(col,19,16,11,9.5);g(col,[[8,15],[9,2],[17,8]]);g(col,[[30,15],[29,2],[21,8]]);g('#e88ca0',[[10,11],[11,5],[15,9]]);g('#e88ca0',[[28,11],[27,5],[23,9]]);
 if(col==='#f4a259'||col==='#c9a27e'){for(const a of[16,19,22])r('#00000038',a,7,1,4);r('#00000038',9,25,4,2);r('#00000038',26,25,4,2)}
 if(col==='#e76f51')e('#5a3040',25,12,5,4);
 for(const a of[15,23]){if(feliz){r('#241820',a-2,16,2,1);r('#241820',a,14,1,2);r('#241820',a+1,16,2,1);r('#f29a8a',a-2,19,3,2)}else if(pisca)r('#241820',a-2,16,5,1);else{e('#ffe66b',a,15.5,3,3.2);r('#17101c',a-.5,13,2,5);r('#fff',a-1,13,1,1)}}
 r('#c0506a',18,20,3,2);r('#5a3040',17,23,5,1);for(const k of[-1,1]){l('#fff6e8',19+k*5,21,19+k*15,19,1);l('#fff6e8',19+k*5,23,19+k*14,25,1)}
 return SPR[key]=acabar(c,'#fff6e8')}
cat=function(c){const{x:a,y:b}=P(c),t=(G?G.t:0)+(c.blink||0);ell(a,b+20,19,4,'#0007');x.save();x.imageSmoothingEnabled=false;x.drawImage(folhaGato(c.col,Math.floor(t*(c.got?9:2.5))%4,(t%4.3)<.14?1:0,c.got),a-26,b-29,54,54);x.restore();ring(a,b,c.hold/1.1)};

/* ---------- Elias no jogo (e no susto) ---------- */
function rostoSusto(){if(SPR.susto)return SPR.susto;const c=mkCv(48,72),p=pincel(c.getContext('2d'));ARTE.fantasma(p,pose('i',0));
 for(const u of[20,29]){p.e('#0a0612',u,21,4,5.5);p.e('#ff3048',u,22,1.8,1.8);p.r('#fff',u-1,21,1,1)}p.l('#24305a',15,13,23,17,2);p.l('#24305a',33,13,25,17,2);
 p.e('#0a0612',24,31,6,6.5);for(const u of[20,23,26]){p.r('#e8f6ff',u,25,2,2);p.r('#e8f6ff',u,35,2,2)}return SPR.susto=acabar(c,'#3b5f9a')}
ghost=function(a,b,s,al){const t=G?G.t:0;
 if(G&&G.scare>0){const k=clamp((1.4-G.scare)/1.4,0,1),z=s*(.85+k*.35),h=66*z*72/68;halo(x,'255,40,70',W/2,H/2,Math.max(W,H)*.65,.35);
  x.save();x.translate(a,b);x.rotate(Math.sin(G.scare*38)*.04);x.imageSmoothingEnabled=false;x.drawImage(rostoSusto(),-h/3,-h*.42,h*2/3,h);x.restore();
  x.strokeStyle='#ffd8e055';x.lineWidth=2;for(let i=0;i<18;i++){const an=i*.349+G.scare*2,r0=Math.min(W,H)*(.55+(i%3)*.08);x.beginPath();x.moveTo(W/2+Math.cos(an)*r0,H/2+Math.sin(an)*r0);x.lineTo(W/2+Math.cos(an)*(W+H),H/2+Math.sin(an)*(W+H));x.stroke()}return}
 x.save();halo(x,'150,205,255',a,b,44*s,.45*al);x.globalAlpha=al;spr(x,'fantasma',a,b+34*s+Math.sin(t*3)*3*s,66*s,t*1.4);x.restore()};

/* ---------- lanterna: luz quente, facho e poeira no ar (por cima do desenho base) ---------- */
/* quadro de luz como caixa metálica (mesma posição e textos do desenho base) */
function quadroLuz(){const bw=44,w=Math.max(170,G.nf*bw+16),px=W/2-w/2,py=H-116,on=G.fus===G.nf,r=(c,a,b,l,m)=>{x.fillStyle=c;x.fillRect(a,b,l,m)};
 r('#000a',px-2,py+4,w+8,58);r('#59636e',px-3,py-3,w+6,64);r('#8b96a0',px-3,py-3,w+6,2);r('#2a313b',px+1,py+1,w-2,56);for(const a of[px+3,px+w-6])for(const b of[py+4,py+51]){r('#cfd6de',a,b,3,3)}
 x.textAlign='center';x.fillStyle=on?'#6fe3a5':'#ffd36b';x.font='700 12px system-ui';x.fillText(on?'LUZ LIGADA':'QUADRO DE LUZ',W/2,py+15);
 for(let k=0;k<G.nf;k++){const a=W/2-G.nf*bw/2+k*bw+5,lit=k<G.fus;if(lit)halo(x,'111,227,165',a+17,py+36,30,.6);r('#0c0f14',a,py+21,34,31);r(lit?'#6fe3a5':'#4a4460',a+2,py+23,30,27);r('#ffffff33',a+2,py+23,30,3);r('#c9a25a',a+11,py+19,12,3);r('#c9a25a',a+11,py+52,12,3);x.fillStyle=lit?'#0c2b1c':'#e4ddf8';x.font='800 16px system-ui';x.fillText(k+1,a+17,py+42)}}
function coracao(a,b,s,cor){x.fillStyle=cor;x.beginPath();x.moveTo(a,b+s);x.bezierCurveTo(a-s*1.6,b-s*.2,a-s*.7,b-s*1.3,a,b-s*.35);x.bezierCurveTo(a+s*.7,b-s*1.3,a+s*1.6,b-s*.2,a,b+s);x.fill()}
function festaGatos(){for(const c of G.cats){if(!(c.pop>0))continue;const{x:a,y:b}=P(c),k=1-c.pop;x.save();x.globalAlpha=Math.min(1,c.pop*2);
  x.strokeStyle='#ffe9a0';x.lineWidth=3;x.beginPath();x.arc(a,b,16+k*46,0,7);x.globalAlpha*=.6;x.stroke();x.globalAlpha=Math.min(1,c.pop*2);
  for(let i=0;i<8;i++){const an=i*.785+.3,d=20+k*42,u=a+Math.cos(an)*d,v=b+Math.sin(an)*d;x.fillStyle=i%2?'#fff':'#ffd36b';x.fillRect(u-1,v-4,2,8);x.fillRect(u-4,v-1,8,2)}
  for(let i=0;i<3;i++)coracao(a+(i-1)*17+Math.sin(k*9+i)*4,b-26-k*(34+i*9),5+(i%2)*2,'#ff6b8a');x.restore()}}
let entrada={g:null,f:-1,t:0};
function iris(){if(entrada.g!==G||entrada.f!==G.f){if(G.pause)return;entrada={g:G,f:G.f,t:performance.now()}}
 const k=(performance.now()-entrada.t)/550;if(k>=1)return;const d=P(DOOR),r=8+k*k*Math.hypot(W,H);x.fillStyle='#06050b';x.beginPath();x.rect(0,0,W,H);x.arc(W/2,H*.5,r,0,7);x.fill('evenodd');
 x.strokeStyle=`rgba(201,166,255,${1-k})`;x.lineWidth=3;x.beginPath();x.arc(W/2,H*.5,r,0,7);x.stroke()}
const drawArte=draw;draw=function(){drawArte();const L=touch;if(!G||G.scare>0||deitado()||(rev&&rev.g===G))return;if(G.nf)quadroLuz();festaGatos();iris();if(!L)return;
 const r=R()*(traco('poeira')?.78:1),t=G.t;x.save();x.globalCompositeOperation='lighter';
 halo(x,'255,190,100',L.x,L.y,r*(.96+Math.sin(t*11)*.015),G.bat<20?.1:.2);halo(x,'255,240,200',L.x,L.y,r*.4,.14);
 x.fillStyle='#ffe9b0';const n=traco('poeira')?26:12;for(let k=0;k<n;k++){const an=k*2.4+t*(.12+k%3*.05),d=((k*.618+t*.03*(k%2?1:-1))%1+1)%1*r*.85;x.globalAlpha=.18+.22*Math.sin(t*2+k)**2;x.fillRect(L.x+Math.cos(an)*d,L.y+Math.sin(an*1.3)*d,k%4?1.5:2.5,k%4?1.5:2.5)}
 x.restore()};

/* ---------- fachada do prédio com a nuvem (intro, menu e finais) ---------- */
function puf(cor){const k='p'+cor;if(SPR[k])return SPR[k];const c=mkCv(64,48),{e}=pincel(c.getContext('2d')),g=c.getContext('2d');g.globalAlpha=.35;e(`rgb(${cor})`,32,27,30,17);e(`rgb(${cor})`,20,20,15,13);e(`rgb(${cor})`,42,18,17,14);g.globalAlpha=.55;e(`rgb(${cor})`,31,27,22,11);e(`rgb(${cor})`,40,20,11,9);return SPR[k]=c}
function fachada(bw,bh){const key='f'+Math.round(bw)+'x'+Math.round(bh);if(SPR[key])return SPR[key];const c=mkCv(Math.ceil(bw)+16,Math.ceil(bh)+16),k=c.getContext('2d');k.translate(8,12);
 const r=(q,a,b,l,m)=>{k.fillStyle=q;k.fillRect(Math.round(a),Math.round(b),Math.round(l),Math.round(m))},rnd=n=>{const v=Math.sin(n*57.3)*9999;return v-Math.floor(v)};
 r('#4a3a50',0,0,bw,bh);for(let y=4,n=0;y<bh;y+=5,n++){r('#3c2e44',0,y,bw,1);for(let a=(n%2)*6;a<bw;a+=12)r('#3c2e44',a,y-4,1,4)}for(let n=0;n<60;n++)r(n%2?'#584660':'#33263a',rnd(n)*(bw-7),Math.floor(rnd(n+90)*(bh/5-1))*5,6,4);
 r('#ffffff14',0,0,4,bh);r('#0005',bw-10,0,10,bh);r('#7a6478',-5,-5,bw+10,6);r('#9a8496',-5,-5,bw+10,1);r('#2a1c30',-3,1,bw+6,2);
 r('#000',bw*.66,-6,bw*.1,6);k.globalCompositeOperation='destination-out';k.beginPath();k.moveTo(bw*.62,-8);k.lineTo(bw*.8,-8);k.lineTo(bw*.75,1);k.lineTo(bw*.71,-1);k.lineTo(bw*.68,6);k.fill();k.globalCompositeOperation='source-over';
 r('#5a4a60',bw*.12,-11,7,6);r('#2a1c30',bw*.12,-11,7,2);
 const jw=bw*.13,jh=bh*.115;for(let f=0;f<4;f++){const jy=bh*.07+f*bh*.175;r('#7a6478',-1,jy+jh+6,bw+2,2);for(let q=0;q<4;q++){const jx=bw*.08+q*bw*.235;r('#7a6478',jx-3,jy-4,jw+6,3);r('#1c1226',jx-2,jy-2,jw+4,jh+4);r('#7a6478',jx-3,jy+jh+2,jw+6,2)}}
 k.strokeStyle='#160e1c';k.lineWidth=1;for(const[u,v]of[[.05,.04],[.73,.3],[.3,.54],[.95,.66]]){let a=bw*u,b=bh*v;k.beginPath();k.moveTo(a,b);for(let n=0;n<6;n++){a+=n%2?5:-2;b+=6;k.lineTo(a,b)}k.stroke()}
 /* hera */
 for(let n=0;n<70;n++){const v=rnd(n+7),a=n%2?rnd(n)*bw*.07:bw-rnd(n)*bw*.07;r(n%3?'#2f5a44':'#46805a',a,bh-v*v*bh*.6,3,3)}
 return SPR[key]=c}
/* medidas da cena para uma tela w x h (chão em .8h) */
function medidas(w,h,chao){chao=chao||h*.8;const bw=Math.min(w*.76,200),bh=Math.min(h*.55,bw*1.2),cx=w/2;return{chao,bw,bh,cx,bx:cx-bw/2,by:chao-bh,dw:bw*.2,dh:bh*.23,dx:cx-bw*.1,dy:chao-bh*.23}}
function cena(c,w,h,t,m,aberta){const{chao,bw,bh,cx,bx,by,dw,dh,dx,dy}=m,r=(q,a,b,l,n)=>{c.fillStyle=q;c.fillRect(a,b,l,n)},el=(q,a,b,rx,ry)=>{c.fillStyle=q;c.beginPath();c.ellipse(a,b,rx,ry,0,0,7);c.fill()};
 c.imageSmoothingEnabled=false;
 const g=c.createLinearGradient(0,0,0,chao);g.addColorStop(0,'#07061a');g.addColorStop(.6,'#1f1a44');g.addColorStop(1,'#4a2e5e');r(g,-w,-h,w*3,h*3);
 for(let k=0;k<70;k++){c.globalAlpha=.35+.55*Math.abs(Math.sin(t*(.6+k%4*.3)+k));r('#fff',k*73%w,k*41%Math.max(1,chao*.7),k%11?1:2,k%11?1:2)}c.globalAlpha=1;
 halo(c,'200,210,255',w-30,30,44,.35);el('#f2eccc',w-30,30,13,13);el('#d8d2ae',w-35,27,3,3);el('#d8d2ae',w-27,35,2,2);
 /* cidade ao longe, em duas camadas */
 for(const[cor,alt,p]of[['#2a2050',.34,23],['#1a1336',.22,31]])for(let a=-8,n=0;a<w+8;a+=p,n++){const ht=chao*alt*(.5+((n*37+p)%10)/18);r(cor,a,chao-ht,p-3,ht);if(n%3===0)r(cor,a+4,chao-ht-6,3,6);for(let j=0;j<3;j++)if((n*5+j*3)%7===0)r('#ffd36b66',a+4+j*5,chao-ht+6+j*7,2,3)}
 /* nuvem espectral atrás e acima do prédio */
 const ny=by-h*.055,lar=bw*.62;halo(c,'95,224,176',cx,ny,bw*.85,.22);
 const cores=['60,52,110','84,70,140','52,110,118','98,183,160'];
 for(let k=0;k<22;k++){const a=k*.83+t*(.22+k%3*.07),d=(.25+(k%7)/8),s=1.25-d*.45;c.drawImage(puf(cores[k%4]),cx+Math.cos(a)*d*lar-32*s,ny+Math.sin(a)*d*17-24*s,64*s,48*s)}
 const raio=t%4.3<.16||(t%4.3>.24&&t%4.3<.3);if(raio)halo(c,'220,255,240',cx+lar*.3,ny+4,46,.55);
 r('#05040c55',0,chao-6,w,8);c.drawImage(fachada(bw,bh),bx-8,by-12);
 /* janelas vivas */
 const jw=bw*.13,jh=bh*.115;for(let f=0;f<4;f++){const jy=by+bh*.07+f*bh*.175;for(let q=0;q<4;q++){const jx=bx+bw*.08+q*bw*.235,n=(f*4+q)*7%11,luz=n===3||n===8,esp=n===6&&t%5<2.2;
   r(luz?(Math.sin(t*13+n)>.93?'#c89a4a':'#ffd36b'):esp?'#7fe0c4':'#120d22',jx,jy,jw,jh);
   if(luz){halo(c,'255,200,100',jx+jw/2,jy+jh/2,jw*1.3,.22);if(n===3){el('#3a2038',jx+jw*.38,jy+jh*.48,jw*.14,jw*.14);r('#3a2038',jx+jw*.2,jy+jh*.62,jw*.36,jh*.38)}}
   else r('#ffffff1c',jx+1,jy+1,Math.max(1,jw*.18),jh*.55);
   if(esp){halo(c,'127,224,196',jx+jw/2,jy+jh/2,jw*1.2,.3);const p=jx+jw*.5+Math.sin(t*1.4)*jw*.2;el('#eafff6',p,jy+jh*.4,jw*.17,jw*.19);r('#eafff6',p-jw*.2,jy+jh*.55,jw*.4,jh*.45);r('#123',p-jw*.1,jy+jh*.36,1.5,2);r('#123',p+jw*.05,jy+jh*.36,1.5,2)}
   r('#4a3a50',jx+jw/2-.5,jy,1,jh);r('#4a3a50',jx,jy+jh*.45,jw,1);
   if(n%4===1){c.strokeStyle='#8a5c3c';c.lineWidth=3;c.beginPath();c.moveTo(jx-2,jy+2);c.lineTo(jx+jw+2,jy+jh-2);c.moveTo(jx+jw+2,jy+3);c.lineTo(jx-2,jy+jh-1);c.stroke()}}}
 /* véus da nuvem descendo pela fachada */
 c.lineCap='round';for(let k=0;k<5;k++){const a=cx+(k-2)*bw*.21;for(const[l,al]of[[7,.07],[2,.22]]){c.strokeStyle=`rgba(168,240,208,${al})`;c.lineWidth=l;c.beginPath();c.moveTo(a,ny+8);c.bezierCurveTo(a+Math.sin(t*1.3+k)*20,ny+30,a-Math.sin(t+k)*20,by+14,a+Math.sin(t*.8+k)*12,by+26+k%2*22);c.stroke()}}c.lineCap='butt';
 for(const s of[-1,1]){halo(c,'234,255,246',cx+s*15,ny,11,.7);el('#f4fff9',cx+s*15,ny,3.5,1.5+Math.abs(Math.sin(t*1.1))*2)}
 if(raio){c.strokeStyle='#eafff6';c.lineWidth=1.5;c.beginPath();c.moveTo(cx+lar*.3,ny+6);c.lineTo(cx+lar*.22,ny+24);c.lineTo(cx+lar*.34,ny+24);c.lineTo(cx+lar*.26,by-4);c.stroke()}
 /* porta, degraus e luz que escapa */
 const ab=aberta||0;r('#8a7288',dx-4,dy-4,dw+8,dh+4);el('#8a7288',cx,dy-3,dw/2+4,7);r('#1c1226',dx,dy,dw,dh);
 if(ab>0){r('#f0b45a',dx,dy,dw,dh);r('#ffd98a',dx+dw*.2,dy,dw*.6,dh)}
 const fw=dw*(1-ab*.82);r('#5e3c30',dx,dy,fw,dh);r('#7a5040',dx+2,dy+3,Math.max(0,fw-4),dh*.36);r('#7a5040',dx+2,dy+dh*.52,Math.max(0,fw-4),dh*.4);r('#ffd36b',dx+fw-5,dy+dh*.5,2,2);
 r('#8a7288',dx-9,chao-2,dw+18,3);r('#6a5470',dx-14,chao+1,dw+28,4);
 /* lampião */
 halo(c,'255,200,110',dx-12,dy+8,24,.35+Math.sin(t*9)*.04);r('#2a1c30',dx-13,dy+3,3,2);r('#ffd98a',dx-13,dy+5,3,6);
 /* calçada, grade e névoa */
 r('#1a1228',-w,chao+4,w*3,h);r('#2e2242',-w,chao+4,w*3,2);for(let y=chao+16,p=10;y<h;y+=p,p+=4)r('#261c38',-w,y,w*3,1);for(let k=-6;k<=6;k++){c.strokeStyle='#261c38';c.beginPath();c.moveTo(cx+k*26,chao+6);c.lineTo(cx+k*70,h);c.stroke()}
 if(ab>0){c.fillStyle=`rgba(255,200,110,${ab*.22})`;c.beginPath();c.moveTo(dx,chao+4);c.lineTo(dx+dw,chao+4);c.lineTo(dx+dw*2.4,h);c.lineTo(dx-dw*1.4,h);c.fill()}
 for(const s of[0,1])for(let k=0;k<7;k++){const a=s?w-4-k*7:4+k*7;if(Math.abs(a-cx)<bw*.34)continue;r('#0a0714',a,chao-14,2,18);r('#0a0714',a-1,chao-16,4,3);r('#0a0714',a,chao-9,7,2)}
 for(let k=0;k<6;k++){const a=((k*71+t*(5+k%3*3))%(w+120))-60;c.drawImage(puf('150,140,190'),a,chao-10+k%3*6,80,22)}}
/* canvas animado dentro de um painel; para sozinho quando o painel muda */
function vivo(cl,w,h,pinta){const c=mkCv(w*2,h*2),k=c.getContext('2d'),t0=performance.now();c.className=cl;c.setAttribute('aria-hidden','true');
 const f=()=>{if(c.dataset.on&&(!c.isConnected||!c.offsetParent))return;c.dataset.on=1;k.setTransform(2,0,0,2,0,0);k.imageSmoothingEnabled=false;pinta(k,(performance.now()-t0)/1000);requestAnimationFrame(f)};requestAnimationFrame(()=>{f()});return c}
function trocaIcone(c){const d=$('ov').firstChild.firstElementChild;if(d&&d.tagName==='DIV')d.replaceWith(c)}
const menuArte=menu;menu=function(){menuArte();trocaIcone(vivo('arte-menu',300,180,(k,t)=>{const m=medidas(300,180,160);m.bw=130;m.bh=112;Object.assign(m,{bx:85,by:48,dw:26,dh:27,dx:137,dy:133});cena(k,300,180,t,m,0);
 spr(k,'hero',60,171,54,t);spr(k,'gata',243,173,40,t+1.3)}))};
/* ---------- telas de final ---------- */
function cenaFinal(e,k,t){const r=(q,a,b,l,m)=>{k.fillStyle=q;k.fillRect(a,b,l,m)},grad=(a,b,d)=>{const g=k.createLinearGradient(0,0,0,200);g.addColorStop(0,a);g.addColorStop(.6,b);g.addColorStop(1,d);r(g,0,0,300,200)},fim=Math.min(1,t/6);
 if(e==='😻'){grad('#2a2a66','#c26a86','#ffc98a');halo(k,'255,220,150',150,150-fim*34,90,.8);k.fillStyle='#fff0c0';k.beginPath();k.arc(150,152-fim*34,24,0,7);k.fill();
  for(let a=-6,n=0;a<300;a+=27,n++){const h=20+(n*37)%30;r('#5a3a64',a,160-h,24,h);if(n%2)r('#ffd36b',a+8,166-h,3,4)}
  r('#3a2648',0,158,300,42);r('#8a5a7a',0,158,300,3);
  k.globalAlpha=1-fim*.45;spr(k,'fantasma',150,160-fim*26,92,t);k.globalAlpha=1;
  for(let n=0;n<28;n++){const v=(t*.22+n*.137)%1;k.globalAlpha=1-v;r('#fff3c0',120+(n*47)%66+Math.sin(t+n)*6,160-v*130,2,2)}k.globalAlpha=1;
  spr(k,'hero',64,180,86,t);spr(k,'senhora',236,180,86,t+.9,'i');spr(k,'gata',100,186,52,t+.4)}
 else if(e==='🕯️'){grad('#07060f','#140c1c','#24121c');r('#1c1030',40,26,60,80);r('#c9d0ff',76,40,12,12);r('#1c1030',72,36,12,12);r('#4a3040',68,26,3,80);r('#4a3040',40,64,60,3);
  r('#2a1a22',0,158,300,42);r('#4a3038',0,158,300,2);r('#5a3b2c',130,134,40,6);r('#43291e',136,140,5,30);r('#43291e',159,140,5,30);
  const p=Math.sin(t*11)*1.5+Math.sin(t*17);halo(k,'255,160,60',150,112,78+p*3,.5);r('#efe6d0',147,120,7,14);k.fillStyle='#ffb347';k.beginPath();k.ellipse(150+p*.4,111,4,9+p,0,0,7);k.fill();k.fillStyle='#fff3c0';k.beginPath();k.ellipse(150,114,2,4,0,0,7);k.fill();
  k.globalAlpha=.55+Math.sin(t*.9)*.2;spr(k,'fantasma',222,174,104,t);k.globalAlpha=1;
  const sai=Math.min(1,t/5);k.globalAlpha=1-sai*.7;spr(k,'hero',92-sai*78,182,80,t,sai<1?'w':'i');k.globalAlpha=1}
 else{grad('#12082a','#3a1a5e','#6a2a6a');k.save();k.translate(150,88);k.rotate(t*.2);k.strokeStyle='#ffd36b88';k.lineWidth=2;for(const s of[52,70]){k.beginPath();k.arc(0,0,s,0,7);k.stroke()}for(let n=0;n<8;n++){k.rotate(.785);r('#ffd36b',-2,-64,4,6)}k.restore();halo(k,'201,166,255',150,100,100,.55);
  for(let n=0;n<14;n++){const a=n*.9+t*.4,d=60+(n%4)*16;k.drawImage(puf(n%2?'98,183,160':'110,80,170'),150+Math.cos(a)*d-24,88+Math.sin(a)*d*.55-18,48,36)}
  r('#1a0e28',0,160,300,40);r('#6a4a8a',0,160,300,2);k.globalAlpha=.6;spr(k,'fantasma',212,166,100,t);k.globalAlpha=1;
  halo(k,'255,210,130',166,140,46,.6);spr(k,'hero',146,184,104,t);spr(k,'gata',96,188,58,t+.7);r('#ffd36b',246,34+Math.sin(t*2)*4,8,8);r('#ffd36b',248,42+Math.sin(t*2)*4,3,16);r('#ffd36b',251,52+Math.sin(t*2)*4,4,3)}
 const g=k.createRadialGradient(150,100,80,150,100,200);g.addColorStop(0,'#0000');g.addColorStop(1,'#000a');r(g,0,0,300,200)}
const fimArte=ending;ending=function(e,t,d){fimArte(e,t,d);trocaIcone(vivo('arte-fim',300,200,(k,s)=>cenaFinal(e,k,s)))};

/* tela de derrota: Elias sobre a lanterna caída (ou apagada, sem pilha) */
const perdeArte=lose;lose=function(why){perdeArte(why);const semPilha=G.bat<=0;trocaIcone(vivo('arte-fim',300,200,(k,t)=>{const g=k.createLinearGradient(0,0,0,200);g.addColorStop(0,'#0a0818');g.addColorStop(1,semPilha?'#141024':'#3a1024');k.fillStyle=g;k.fillRect(0,0,300,200);k.fillStyle='#1a1026';k.fillRect(0,164,300,36);k.fillStyle='#ffffff14';k.fillRect(0,164,300,2);
 if(!semPilha)halo(k,'255,60,90',150,90,120,.3+Math.sin(t*3)*.05);
 spr(k,'fantasma',150,168,130+Math.min(1,t/2)*16,t);
 k.save();k.translate(62,174);k.rotate(1.35);k.fillStyle='#c9a25a';k.fillRect(-7,-14,14,4);k.fillRect(-7,10,14,4);k.fillStyle=semPilha?'#3a3550':'#ffd36b';k.fillRect(-5,-10,10,20);k.restore();
 if(!semPilha)halo(k,'255,200,110',64,174,26,.5+Math.sin(t*17)*.2);
 for(let i=0;i<2;i++){const u=232+i*26;if((t+i*.4)%3>.14){k.fillStyle='#ffe66b';k.fillRect(u,176,3,3);k.fillRect(u+9,176,3,3)}}}))};

/* gato disfarçado em pixel art: o rabo mexe e as orelhas aparecem no mesmo ritmo de antes */
function folhaDisfarce(tipo){const key='d'+tipo;if(SPR[key])return SPR[key];const c=mkCv(36,36),{r,e,g,l}=pincel(c.getContext('2d'));
 if(tipo==='vaso'){g('#5f8fc0',[[12,5],[24,5],[23,10],[31,20],[30,28],[24,33],[12,33],[6,28],[5,20],[13,10]]);r('#7fb0dd',10,2,16,4);e('#ffd36b',18,24,12.5,2.5);l('#a8d0f0',10,19,13,13,2);r('#3f6a94',11,31,14,2)}
 else{g('#c0567a',[[3,5],[10,8],[18,9],[26,8],[33,5],[30,13],[29,19],[30,25],[33,32],[25,30],[18,29],[11,30],[3,32],[6,25],[7,19],[6,13]]);l('#d8789a',8,9,28,9,2);e('#ffd36b',18,19,3,3);for(const[a,b]of[[3,5],[33,5],[3,32],[33,32]])e('#ffd36b',a,b,2.5,2.5)}
 return SPR[key]=acabar(c)}
disfarce=function(c){const{x:a,y:b}=P(c),f=(G.t+c.blink)%2.6,mexe=f<1?Math.sin(f*12)*7:0;ell(a,b+22,22,4,'#0007');
 x.lineCap='round';for(const[l,cor]of[[10,'#160e1f'],[7,c.col]]){x.strokeStyle=cor;x.lineWidth=l;x.beginPath();x.moveTo(a+14,b+15);x.quadraticCurveTo(a+30,b+20,a+29+mexe*.4,b+2-Math.abs(mexe));x.stroke()}x.lineCap='butt';
 if(f>1.5&&f<2.1){x.fillStyle='#160e1f';tri(a-14,b-11,a-11,b-30,a,b-14);tri(a+14,b-11,a+11,b-30,a,b-14);x.fillStyle=c.col;tri(a-12,b-12,a-10,b-27,a-2,b-15);tri(a+12,b-12,a+10,b-27,a+2,b-15)}
 x.save();x.imageSmoothingEnabled=false;x.drawImage(folhaDisfarce(c.dis),a-27,b-27,54,54);x.restore();ring(a,b,c.hold/1.1)};

/* ---------- introdução ---------- */
function intro(done){const cv2=document.createElement('canvas'),bt=document.createElement('button');
 cv2.id='intro';cv2.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:6;background:#0a0818;image-rendering:pixelated';
 bt.id='pular';bt.textContent='Pular';bt.style.cssText='position:fixed;right:10px;top:10px;z-index:7;border:0;border-radius:10px;padding:10px 18px;background:#ffffff2a;color:#fff;font:700 15px system-ui';
 document.body.append(cv2,bt);const c=cv2.getContext('2d'),t0=performance.now();let fim=false,raf;
 const sair=()=>{if(fim)return;fim=true;cancelAnimationFrame(raf);clearTimeout(timer);cv2.remove();bt.remove();done&&done()};
 const timer=setTimeout(sair,18500);bt.onclick=sair;
 const frame=()=>{if(fim)return;const t=(performance.now()-t0)/1000,w=Math.round(innerWidth/2),h=Math.round(innerHeight/2);if(cv2.width!==w*2||cv2.height!==h*2){cv2.width=w*2;cv2.height=h*2}
  c.setTransform(2,0,0,2,0,0);const cx=w/2,m=medidas(w,h,h*.76),{chao,dw,dh,dx,dy}=m,r=(k,a,b,l,n)=>{c.fillStyle=k;c.fillRect(a,b,l,n)};
  /* câmera: aproxima da porta quando Nika chega */
  const z=clamp((t-7.5)/3,0,1),zs=1+z*z*(3-2*z)*.85,ab=clamp((t-11.5)/1,0,1);
  c.save();c.translate(cx,chao);c.scale(zs,zs);c.translate(-cx,-chao);
  cena(c,w,h,t,m,ab);
  const alt=Math.max(34,dh*1.02),alvo=dx-alt*.2,hx=-20+(alvo+20)*clamp((t-5)/5,0,1),anda=t>5&&t<10;
  if(ab>.5){c.globalAlpha=clamp((ab-.5)*2,0,1);spr(c,'senhora',cx+dw*.14,chao+1,alt*.98,t,t>12&&t<18?'t':'i');c.globalAlpha=1}
  spr(c,'hero',hx,chao+5,alt,t,anda?'w':'i');halo(c,'255,200,110',hx+alt*.16,chao-alt*.22,alt*.6,.4);
  if(t>10&&t<11.4){const q=(t-10)%.5;c.strokeStyle=`rgba(255,240,200,${1-q*2})`;c.lineWidth=1;c.beginPath();c.arc(dx+3,dy+dh*.5,3+q*18,1.9,4.4);c.stroke()}
  c.restore();
  const v=c.createRadialGradient(cx,h*.55,h*.25,cx,h*.55,h*.7);v.addColorStop(0,'#0000');v.addColorStop(1,'#05040ccc');r(v,0,0,w,h);
  if(t<1){r(`rgba(10,8,24,${1-t})`,0,0,w,h)}
  const leg=['Um prédio antigo. Abandonado pelo tempo...','Mas nem todas as histórias terminam quando alguém vai embora.','A névoa nunca se dissipa. E há luzes que insistem em acender.','Nika Vale chegou. Bateu à porta.','Vera: Demorou. E não limpe os pés aí.','Vera: Entre logo. Antes que ele perceba.'][Math.min(5,t/3|0)];
  c.font='700 9px system-ui';c.textAlign='center';const ls=[''];for(const p of leg.split(' ')){const n=ls.length-1,u=(ls[n]+' '+p).trim();if(c.measureText(u).width>w-16&&ls[n])ls.push(p);else ls[n]=u}
  r('#0a0818dd',0,h-20-ls.length*11,w,11+ls.length*11);c.fillStyle='#f4efff';ls.forEach((l,k)=>c.fillText(l,cx,h-7-ls.length*11+k*11,w-10));
  raf=requestAnimationFrame(frame)};frame()}

/* ---------- balões de conversa: o palco ocupa a tela e o balão fica sobre quem fala ---------- */
{const s=document.createElement('style');s.textContent=`
#dlg{padding:8px;background:#06050b}
#dlg>div{max-width:420px;height:100%;background:none;border:0;padding:0;display:flex;flex-direction:column;max-height:100%;overflow-y:auto}
#dlg .palco{position:relative;flex:1 0 auto;height:0;border-radius:16px;overflow:hidden;border:2px solid #3a2c58;background:#120c22}
#dlg .palco canvas{position:absolute;left:0;top:0;width:100%;height:100%}
#dlg .bal{position:absolute;z-index:1;left:8px;right:8px;top:8px;background:#fdf8ee;color:#22182e;border:3px solid var(--c);border-radius:16px;padding:10px 12px;box-shadow:0 6px 0 #0005}
#dlg .bal:after{content:'';position:absolute;bottom:-10px;left:var(--tx);width:15px;height:15px;background:#fdf8ee;border:solid var(--c);border-width:0 3px 3px 0;transform:rotate(45deg)}
#dlg .bal b{color:#6b2f8a;margin:0 0 2px;font-size:15px}
#dlg .bal p{margin:0;min-height:44px}
#dlg .nav{display:flex;justify-content:space-between;gap:8px;margin-top:8px;flex:none}
#dlg .sk{float:none;margin-left:auto}
#dlg .big{margin-top:6px;flex:none}`;document.head.append(s)}
/* cenário do palco: a mesma sala, desenhada no formato do palco */
function fundoPalco(i,vw,vh){const key=i+'_'+vw+'x'+vh;if(SPR.palco&&SPR.palco.key===key)return SPR.palco.c;const c=mkCv(vw*2,vh*2),k=c.getContext('2d');k.scale(2,2);pintaComodo(k,i,vw,vh);SPR.palco={key,c};return c}
let palcoRaf=0;
/* o humor da fala vem da pontuação; cada um reage do seu jeito */
function humor(id,t){if(id==='gata')return/miau/i.test(t)?'amor':'';if(t.includes('!'))return id==='zelador'||id==='senhora'?'bravo':'susto';if(t.includes('?'))return'duvida';if(t.includes('...'))return'triste';return id==='zelador'?'bravo':''}
/* balãozinho de reação ao lado da cabeça */
function emote(c,h,a,b,t){const q=Math.min(1,t/.25),s=q<1?.4+q*.8:1+Math.sin(t*5)*.05;c.save();c.translate(a,b+Math.sin(t*3)*2);c.scale(s,s);c.fillStyle='#160e1f';c.beginPath();c.arc(0,0,15,0,7);c.fill();c.fillStyle='#fdf8ee';c.beginPath();c.arc(0,0,13,0,7);c.fill();
 c.textAlign='center';c.textBaseline='middle';c.font='900 17px system-ui';c.fillStyle={amor:'#e8485c',bravo:'#d8323c',triste:'#3a78c8',susto:'#d87a10',duvida:'#6b2f8a'}[h];c.fillText({amor:'♥',bravo:'#',triste:'…',susto:'!',duvida:'?'}[h],0,1);c.restore()}
dialog=function(lines,done,choices){const d=$('dlg'),box=d.firstChild;let i=0,full=null,lados=['hero',null],falando='hero',fala='';const desde=[[],[]];lines=lines.slice();G.pause=true;touch=null;d.style.display='flex';
 const stop=()=>{clearInterval(typer);typer=0;full=null;d.onclick=null;cancelAnimationFrame(palcoRaf)};
 const close=()=>{stop();d.style.display='none';G.pause=false;done&&done()};
 const palco=cv3=>{const inicio=performance.now()/1000,c=cv3.getContext('2d'),area=cv3.parentNode,bal=area.querySelector('.bal');area.style.minHeight=bal.offsetHeight+110+'px';
  const f=()=>{const sw=area.clientWidth,sh=area.clientHeight,bh=bal.offsetHeight,t=performance.now()/1000,dp=Math.min(2,devicePixelRatio||1);if(!sw||!sh){palcoRaf=requestAnimationFrame(f);return}
   if(cv3.width!==Math.round(sw*dp)||cv3.height!==Math.round(sh*dp)){cv3.width=Math.round(sw*dp);cv3.height=Math.round(sh*dp)}c.setTransform(dp,0,0,dp,0,0);c.imageSmoothingEnabled=false;
   if(G){const z=clamp((sh-90)/136,1,1.8);c.drawImage(fundoPalco(G.f,Math.ceil(sw/z),Math.ceil(sh/z)),0,0,Math.ceil(sw/z)*z,Math.ceil(sh/z)*z);c.fillStyle='#0d081844';c.fillRect(0,0,sw,sh)}
   /* lustre no teto */
   {const z=clamp((sh-90)/136,1,1.8),ly=44*z,m=sw/2+Math.sin(t*.9)*3;c.strokeStyle='#8a6a48';c.lineWidth=2;c.beginPath();c.moveTo(sw/2,0);c.lineTo(m,ly);c.stroke();halo(c,'255,205,130',m,ly+16,70,.4+Math.sin(t*7)*.02);c.fillStyle='#c9a25a';c.fillRect(m-18,ly,36,4);c.fillStyle='#7a2e44';c.beginPath();c.moveTo(m-9,ly-13);c.lineTo(m+9,ly-13);c.lineTo(m+17,ly);c.lineTo(m-17,ly);c.fill();for(const k of[-12,0,12]){c.fillStyle='#8a6a48';c.fillRect(m+k-1,ly+4,2,6);c.fillStyle='#ffe9b0';c.fillRect(m+k-3,ly+10,6,7)}}
   const chao=sh-18,alt=clamp(sh-bh-44,90,Math.min(sw*.66,250));
   lados.forEach((w,k)=>{if(!w)return;const eu=w===falando;if(desde[k][0]!==w)desde[k]=[w,t];const q=Math.min(1,(t-desde[k][1])/.55),voa=w==='fantasma',base=sw*(k?.74:.26),cx=voa?base:base+(1-q)*(k?sw*.4:-sw*.4);
    const h0=humor(falando,fala);halo(c,'255,220,160',base,chao-alt*.45,alt*.7,eu?.2:.05);c.fillStyle='#0008';c.beginPath();c.ellipse(cx,chao,alt*.27,alt*.04,0,0,7);c.fill();
    c.globalAlpha=(eu?1:.6)*(voa?q:1);spr(c,w,cx,chao-(eu&&h0==='susto'?Math.max(0,Math.sin((t-inicio)*12))*9*Math.max(0,1-(t-inicio)*2):0),eu?alt:alt*.9,eu?t:t*.6+k,q<1&&!voa?'w':eu&&typer?'t':'i',eu&&h0!=='amor'?h0:'');c.globalAlpha=1});
   const h=humor(falando,fala);if(h){const k=lados.indexOf(falando);emote(c,h,sw*(k?.74:.26)+(k?-1:1)*alt*.34,chao-alt*(falando==='gata'?.56:.86),t-inicio)}
   /* o balão desce até a cabeça de quem fala */
   bal.style.top=Math.max(8,chao-alt*1.02-bh-12)+'px';bal.style.setProperty('--tx',(lados.indexOf(falando)?70:22)+'%');
   palcoRaf=requestAnimationFrame(f)};f()};
 const show=()=>{stop();if(i>=lines.length)return close();const l=lines[i],op=l&&l.op;
  let w,t;if(op){const a=lines[i-1];[w,t]=a&&!a.op?a:['hero','...']}else[w,t]=l;
  const id=idArte(w),k=id==='hero'?0:1;fala=op?'':String(t);lados[k]=id==='outro'?'outro':id;falando=lados[k];
  const lastL=i===lines.length-1,fim=lastL&&choices&&!op,bts=op?op:fim?choices:null;
  box.innerHTML=`<div class="palco"><canvas aria-hidden="true"></canvas><div class="bal" style="--c:${['#2fb3a6','#a34f7c'][k]};--tx:${k?70:22}%"><b>${nomeDe(w)}</b><p>${t}</p></div></div>`+
   (bts?bts.map((o,n)=>`<button class="big" id="c${n}">${o[0]}</button>`).join(''):`<div class="nav"><button id="nx">${lastL?'Vamos':'Continuar'}</button>${lastL?'':'<button class="sk" id="sk">Pular</button>'}</div>`);
  palco(box.querySelector('canvas'));
  if(op){op.forEach((o,n)=>$('c'+n).onclick=()=>{if(o[2]){G.flags=G.flags||{};G.flags[o[2]]=true}lines.splice(i,1,...(o[1]||[]));show()});return}
  if(fim){choices.forEach((o,n)=>$('c'+n).onclick=()=>{stop();d.style.display='none';o[1]()})}
  else{$('nx').onclick=()=>{i++;show()};const s=$('sk');if(s)s.onclick=()=>{let j=lines.findIndex((v,n)=>n>i&&v.op);if(j<0){if(!choices)return close();j=lines.length-1}i=j;show()}}
  const el=box.querySelector('p');if(t.includes('<')||t.includes('&'))return;
  let n=0;const paint=()=>{el.textContent=t.slice(0,n);const r=document.createElement('span');r.className='rest';r.textContent=t.slice(n);el.append(r)};
  full=()=>{clearInterval(typer);typer=0;n=t.length;paint();full=null};paint();
  typer=setInterval(()=>{n+=1;paint();if(n>=t.length)full()},26);
  d.onclick=e=>{if(full&&!e.target.closest('button'))full()}};
 show()};
