const PERSONAGENS={hero:'Nika Vale',senhora:'Vera Holm',zelador:'Bruno Krank',fantasma:'Elias Holm',gata:'Miso'};
const N='hero',V='senhora',B='zelador',E='fantasma',M='gata';
/* v1..v4: as 4 chances de insistir na verdade; 3 delas levam ao Final inevitável */
const easter=()=>['v1','v2','v3','v4'].filter(k=>G.flags&&G.flags[k]).length>=3;
const AVISO=[E,'📻 Quem cava a verdade caminha para um final inevitável.'];
const STORY=[
[[V,'Fechado. Não compro nada e não quero visita.'],
{op:[['Ser gentil',[[N,'Sou Nika Vale, restauradora de casas com memória.'],[V,'Memória? Este prédio tem até demais. Entre, então.']]],
['Insistir na verdade',[[N,'O que aconteceu aqui em 1987? Quero a verdade.'],[V,'Insolente... Entre antes que os vizinhos ouçam.'],AVISO],'v1'],
['Mostrar a lanterna',[[N,'Toda rachadura conta uma história.'],[V,'Apague isso! Luz acesa o atrai. Entre logo.']]]]},
[N,'Theo me contratou. A mãe dele, Lily Holm, morreu em março.'],[N,'O recado: diga ao vovô Elias que eu saí do fogo.'],
[V,'Ele ainda procura a menina. Acha que sua luz é fogo. Se vier, tire o dedo.'],[V,'E regra da casa: ninguém sobe deixando gato no escuro.']],
[[N,'Uma foto: um homem, uma menina e uma gata cinza.'],[V,'Elias, meu irmão. A menina é Lily.'],
[B,'Gato finge de almofada e de vaso. Olhe o rabo. Não é problema meu.'],
{op:[['Perguntar do incêndio',[[N,'Como começou o fogo, Vera?'],[V,'Uma vela. E chega.'],AVISO],'v2'],
['Pedir ajuda a Bruno',[[B,'Ajuda? Sou zelador, não babá.'],[N,'Então não atrapalhe.'],[B,'Não prometo.']]]]}],
[[B,'Desliguei a luz. Economia. Não é problema meu.'],[V,'A porta trancou. Ache 3 fusíveis nos móveis, na ordem: 1, 2, 3.'],
{op:[['Reclamar com Bruno',[[N,'Você fez de propósito!'],[B,'Fiz. E tranquei a porta também.']]],
['Rir da situação',[[N,'Toda rachadura conta uma história. Até a sua.'],[B,'A minha conta que quero dormir.']]]]}],
[[E,'Li... ly...'],[N,'Ele chama a filha. Elias, me escuta!'],[V,'Não escuta. Para ele, ainda é a noite do fogo.'],
{op:[['Chamar baixinho',[[N,'Lily saiu, Elias...'],[E,'...fogo...']]],['Cobrir a lanterna',[[N,'Calma. Sem luz, sem fogo.'],[M,'Miau.']]]]}],
[[N,'O que faria ele escutar?'],[V,'Ele subiu atrás da menina e da gata. Não soube se saíram.'],[V,'Uma bisneta da gata, a Miso, vive no sótão. Se ele a vir...'],
{op:[['Falar com Miso',[[M,'Miau. Miau!'],[N,'Vou entender isso como um sim.']]],['Seguir em frente',[[N,'Então vamos buscar a gata.']]]]}],
[[N,'Outro quadro de luz. Três fusíveis, na ordem.'],[N,'Recorte de 1987: vela no sótão, menina sozinha.'],
[E,'📻 ...quem... acendeu... a vela?'],
{op:[['Exigir a verdade',[[N,'Vera, quem deixou a vela acesa?'],[V,'...Ache os fusíveis.'],AVISO],'v3'],
['Deixar para depois',[[N,'Um problema de cada vez.'],[B,'Enfim alguém sensato. Ainda não é problema meu.']]]]}],
[[E,'Lily! Sai daí! Lily!'],[N,'Agora são dois vultos!'],[V,'Os dois são ele: um procura em cima, o outro embaixo.'],
{op:[['Ter compaixão',[[N,'Ele nunca parou de procurar...'],[V,'Nunca.']]],['Chamar Bruno',[[B,'Dois fantasmas? Hora extra eu não faço.']]]]}],
[[E,'Quem... deixou... a vela...'],[N,'Lily morreu achando que foi ela.'],
{op:[['Encarar Vera',[[N,'A verdade, Vera. Toda.'],[V,'A vela era minha. Saí e, na volta, já ardia.'],[V,'Levei Lily pelos fundos. Ele subiu pela frente.'],AVISO],'v4'],
['Consolar Vera',[[N,'Quando quiser falar, eu escuto.'],[V,'Fui eu. A vela era minha. Lily nunca teve culpa.']]]]}],
[[N,'O sótão. O quadro derreteu em volta. Quatro fusíveis.'],[E,'Lily... está quente... cadê você...'],[V,'Vou subir, com bengala e tudo. Quem deve contar sou eu.'],
[B,'Deixei a escada destrancada. Por engano.']],
[[N,'O quarto dele. A cama pequena ainda está arrumada.'],[E,'Quem... acende... no meu quarto...'],[V,'A Miso está aí. Procure o sininho dela, se puder.'],[N,'É agora.']]];
function finale(){const good=()=>dialog([[N,'Elias, Lily saiu daquele fogo. O neto Theo mandou dizer.'],[E,'Saiu...? E essa gata...'],[M,'Miau.'],[V,'A vela era minha, irmão. Me perdoe.'],[E,'Minha filha saiu. Era só o que eu precisava saber.'],[N,'Recado entregue, Lily.']],()=>ending('😻','Final: O recado entregue','Elias descansou sabendo que a filha viveu. Nika seguiu viagem, e Miso foi junto.'));
 const bad=()=>dialog([[N,'Algumas rachaduras ficam para outro dia.'],[E,'Fogo... Lily, corre...'],[V,'Espere! Ele ainda não sabe!'],[B,'Fecho a porta. Não é problema meu.']],()=>ending('🕯️','Final: A vela acesa','Nika saiu. O recado ficou sem entrega, e à meia-noite alguém ainda chama.'));
 dialog([[E,'Fogo... sai da minha casa...'],[N,'A gata no colo, a lanterna de latão na mão.']],null,[['Entregar o recado e mostrar Miso',good],['Apagar a lanterna e ir embora',bad]])}
function finalInevitavel(){dialog([[E,'📻 Você quis toda a verdade. Este é o final inevitável.'],[V,'O prédio agora precisa de alguém que se lembre.'],[N,'Toda rachadura conta uma história. Esta agora é minha.']],()=>ending('🗝️','Final inevitável','Suas perguntas abriram o selo. Nika ficou como guardiã das casas com memória.'))}
function fimDoJogo(){if(!easter())return finale();typeof chefe==='function'?chefe(finalInevitavel):finalInevitavel()}
/* bônus entre fases e selo do easter egg */
const BONUS={4:['energia','energia',[[V,'A fiação do prédio está em curto. Religue a energia.'],[B,'Fio velho. Não é problema meu.']]],
8:['agua','agua',[[V,'Um cano estourou e alaga a escada. Conserte a água.'],[B,'Eu avisei em 1998. Ninguém ouviu.']]],
9:['selo','selo',[[E,'📻 Suas escolhas levam a um final inevitável. Abra o selo.']]]};
