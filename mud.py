s=open('src/historia.js').read()
a=s.index('const STORY=[');b=s.index('function finale(')
story=r"""const STORY=[
[[N,'Minha mãe, Lúcia, morreu em março. O último pedido: "Diga ao meu pai que eu saí."'],[N,'Ela escapou de um incêndio neste prédio, aos seis anos. Ele não.'],[Z,'Nina? É a Zuleide, do 302. Recebi sua carta. Mas hoje a noite está ruim.'],[Z,'Os gatos sumiram, e o vulto do seu avô anda pelos corredores.'],[N,'Então vou achar os gatos. E vou achar ele.'],[Z,'Procure nos móveis. Se ele vier atrás da luz, apague.']],
[[N,'Uma foto: um homem, uma menina e um gato cinza. É a minha mãe!'],[Z,'Esse é o Amadeu, seu avô. Era o zelador. O gato é a Fumaça.'],[N,'A senhora morava aqui na época?'],[Z,'Morava... Suba, menina.']],
[[N,'O corredor está sem luz e a porta, trancada.'],[Z,'É o quadro de luz. Faltam 3 fusíveis, escondidos nos móveis.'],[Z,'Encaixe na ordem: 1, 2, 3. O quadro no rodapé mostra quais já entraram.'],[N,'E quando entrar o último?'],[Z,'A chave cai.']],
[[A,'Lu... ci... nha...'],[N,'Lucinha! Era assim que chamavam a minha mãe.'],[N,'Vô? Sou eu, a Nina!'],[Z,'Ele não escuta. Para ele, ainda é a noite do fogo.']],
[[N,'O que faria ele escutar?'],[Z,'Ele subiu atrás da menina e da gata. Não sabe se saíram.'],[Z,'Uma bisneta da Fumaça vive no sótão. É igualzinha a ela.'],[N,'Se ele vir a gata, pode me ouvir.']],
[[N,'Outro quadro de luz. Três fusíveis, na ordem.'],[N,'E um recorte de 1987: "Incêndio começou com uma vela no sótão."'],[N,'Aqui diz que a menina estava sozinha. Quem cuidava dela?'],[Z,'...Ache os fusíveis.']],
[[A,'Quem... deixou... a vela...'],[N,'Minha mãe cresceu achando que foi ela.'],[Z,'Não foi. Ela nunca teve culpa de nada.'],[N,'Como a senhora pode ter tanta certeza?']],
[[Z,'Porque a vela era minha. Eu cuidava da Lúcia naquela noite.'],[Z,'Acendi a vela, desci para ver um namorado e deixei ela sozinha.'],[N,'E deixou ela carregar essa culpa por trinta e nove anos?'],[Z,'Deixei. Tive medo. Me odeie depois, agora ache a gata.']],
[[N,'O sótão. O quadro está derretido em volta. Quatro fusíveis.'],[A,'Lucinha... está quente... cadê você...'],[Z,'Vou subir, Nina. Com bengala e tudo.'],[N,'Por quê?'],[Z,'Porque quem tem que contar a ele sou eu.']],
[[N,'O quarto dele. A cama pequena ainda está arrumada.'],[A,'Quem... acende... no meu quarto...'],[Z,'Estou na escada.'],[N,'É agora. Ou ele me ouve, ou eu fujo daqui.']]];
"""
s=s[:a]+story+s[b:]
fa=s.index('function finale(')
fim=r"""function finale(){const good=()=>dialog([[N,'Vô, sou filha da Lucinha. Ela saiu. O senhor salvou a sua menina.'],[A,'Saiu...? E essa gata... Fumaça?'],[N,'A bisneta dela.'],[Z,'Amadeu, a vela era minha. Me perdoe.'],[A,'Minha filha saiu. Era só isso que eu precisava saber.'],[N,'Recado entregue, mãe.']],()=>ending('😻','Final: O recado entregue','Amadeu descansou sabendo que a filha viveu. Nina levou a gata cinzenta para casa.'));
 const bad=()=>dialog([[N,'Desculpa. Eu não consigo.'],[A,'Queima... de novo... Lucinha, corre...'],[Z,'Nina, espera! Ele ainda não sabe!'],[N,'Os gatos estão comigo. Acabou.'],[A,'Lu... ci... nha...']],()=>ending('🕯️','Final: A vela acesa','Nina saiu viva. O recado da mãe ficou sem entrega, e à meia-noite alguém ainda chama.'));
 dialog([[A,'Fogo... sai da minha casa...'],[N,'A gata no colo, a lanterna na mão.']],null,[['Dizer quem você é e mostrar a gata',good],['Apontar a luz no vulto e fugir',bad]])}
"""
s=s[:fa]+fim
open('src/historia.js','w').write(s)
u=open('src/ui_audio.js').read()
i=u.index("  const tip=ready()?")
painel="""  if(G.nf){const bw=44,w=Math.max(170,G.nf*bw+16),px=W/2-w/2,py=H-116;x.fillStyle='#1c1630ee';x.fillRect(px,py,w,58);x.strokeStyle='#ffd36b';x.lineWidth=2;x.strokeRect(px,py,w,58);x.textAlign='center';x.fillStyle='#ffd36b';x.font='700 12px system-ui';x.fillText(G.fus===G.nf?'LUZ LIGADA':'QUADRO DE LUZ',W/2,py+15);
   for(let k=0;k<G.nf;k++){const bx=W/2-G.nf*bw/2+k*bw+5,lit=k<G.fus;x.fillStyle=lit?'#6fe3a5':'#3b3052';x.fillRect(bx,py+22,34,28);x.fillStyle=lit?'#0c2b1c':'#c9bfe6';x.font='800 16px system-ui';x.fillText(k+1,bx+17,py+42)}
   for(const p of G.props){if(!p.loot.startsWith('fus'))continue;const n=+p.loot.slice(3),q=P(p),volta=!p.open&&n===G.fus+1&&p.visto;if(p.open)p.visto=true;if((p.open&&n>G.fus)||volta){x.globalAlpha=volta?.6+.4*Math.sin(G.t*6):1;x.fillStyle='#ffd36b';x.font='800 18px system-ui';x.fillText('⚡'+n,q.x,q.y-32);x.globalAlpha=1}}}
"""
u=u[:i]+painel+u[i:]
open('src/ui_audio.js','w').write(u)
