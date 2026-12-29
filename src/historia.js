const Z='Dona Zuleide 📻',N='Nina',A='Amadeu 👻';
const STORY=[
[[Z,'Nina? É a Zuleide, do 302. Ainda bem que você veio. A luz acabou e os gatos do prédio sumiram.'],[N,'Sumiram todos de uma vez?'],[Z,'À meia-noite em ponto. Logo depois que alguém começou a andar pelos corredores.'],[N,'Alguém quem?'],[Z,'Procure nos móveis. E se a luz chamar a atenção dele, apague. Não discuta, apague.']],
[[N,'Achei os primeiros. Estavam tremendo.'],[Z,'Você viu o homem?'],[N,'Vi uma coisa branca. Homem eu não sei.']],
[[N,'Tem um bilhete aqui: "Fumaça, volte pra casa. A. 1987."'],[Z,'...Guarde isso.'],[N,'A senhora conhece esse A?'],[Z,'Conheci um Amadeu. Era o zelador. Continue subindo.']],
[[A,'Fuuu... maaa... ça...'],[N,'Ele fala! Ele está chamando alguém.'],[Z,'Não responda, menina.']],
[[N,'Dona Zuleide, quem era Fumaça?'],[Z,'O gato dele. Cinzento, manso. Dormia na portaria.'],[N,'E o que aconteceu?'],[Z,'Teve um incêndio no sótão. O Amadeu subiu para buscar o gato.'],[N,'Ele não desceu, né?'],[Z,'Não desceu.']],
[[N,'No livro da portaria diz que alguém deixou uma vela acesa no sótão. A assinatura é... Zuleide.'],[Z,'Eu tinha vinte anos. Nunca contei a ninguém.'],[N,'Ele está preso aqui por causa disso?'],[Z,'Ele está preso porque acha que o gato ainda está lá em cima.']],
[[A,'Luz... quem... acende...'],[N,'Sou só eu. Estou procurando os gatos, como o senhor.'],[A,'Mentira... a luz... queima...'],[N,'Ótimo. Agora são dois vultos.'],[Z,'A lembrança do fogo anda junto com ele. Cuidado.']],
[[Z,'Nina, a Fumaça teve filhotes antes do incêndio. A família dela nunca saiu do prédio.'],[N,'Então um desses gatos é neto dela?'],[Z,'Bisneto. Um cinzento, de uma mancha branca. Está no sótão.']],
[[N,'O sótão. Ainda tem cheiro de queimado.'],[A,'Fu... ma... ça...'],[Z,'Diga a ele que... não. Eu mesma digo, quando chegar a hora.']],
[[N,'Este era o quarto dele. A cama ainda está arrumada.'],[Z,'Estou subindo a escada.'],[N,'Com esse joelho?'],[Z,'Esperei quase quarenta anos, menina. Ache o cinzento.']]];
function finale(){const good=()=>dialog([[N,'Seu Amadeu... olhe. Ela é da família da Fumaça.'],[A,'Fu... maça?'],[Z,'Amadeu, fui eu que deixei a vela. Me perdoe.'],[A,'Faz tanto tempo, Zuleide. Eu só queria saber se ela saiu.'],[N,'Saiu. Os netos dos netos estão todos aqui.'],[A,'Então posso apagar a luz.']],()=>ending('😻','Final: O gato voltou','Amadeu descansou. Dona Zuleide adotou o cinzento.'));
 const bad=()=>dialog([[N,'Fica longe! Toma luz!'],[A,'Queima... de novo...'],[Z,'Menina, o que você fez?'],[N,'Ele sumiu.'],[Z,'Sumiu nada. Escute. Lá embaixo, na portaria...'],[A,'Fuuu... maaa... ça...']],()=>ending('🕯️','Final: A vela acesa','O prédio está em silêncio. Até a próxima meia-noite.'));
 dialog([[A,'Meu... quarto... minha... Fumaça...'],[Z,'O que você vai fazer, Nina?']],null,[['Mostrar o gato cinzento a ele',good],['Apontar a lanterna no rosto dele',bad]])}
