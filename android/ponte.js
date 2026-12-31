/* Injetado pelo build.sh no index.html do APK (o jogo em src/ nao muda). */
(function(){
if(window.AndroidPonte){
 const def=(n,v)=>Object.defineProperty(navigator,n,{configurable:true,value:v});
 def('canShare',d=>!!d);
 def('share',d=>new Promise((ok,erro)=>{
  const f=d&&d.files&&d.files[0];
  if(!f){AndroidPonte.compartilhar(String(d&&d.text||''),'');return ok()}
  const r=new FileReader();r.onload=()=>{AndroidPonte.compartilhar('',r.result.split(',')[1]);ok()};r.onerror=erro;r.readAsDataURL(f)}));
}
const el=id=>document.getElementById(id);
const aberto=e=>!!e&&getComputedStyle(e).display!=='none';
const toca=e=>{if(e){e.click();return true}return false};
/* botao voltar: 'ok' = tratado; 'sair' = app vai para segundo plano (sem perder o progresso) */
window.__voltar=()=>{
 const pz=el('pz'),ov=el('ov');
 if(aberto(pz))return toca(pz.querySelector('#volta')||pz.querySelector('#cont'))?'ok':'sair';
 if(aberto(ov))return toca(ov.querySelector('#volta')||ov.querySelector('#mn'))?'ok':'sair';
 if(typeof G!=='undefined'&&G&&!G.pause&&!G.fim){pausar();return 'ok'}
 return 'sair'};
window.__fundo=sim=>{try{
 if(sim){if(typeof pausar==='function')pausar();if(typeof salvar==='function')salvar();if(typeof ac!=='undefined'&&ac){if(typeof bgm!=='undefined'&&bgm){clearInterval(bgm.timer);bgm.osc.forEach(o=>o.stop());bgm.out.disconnect();bgm=null}ac.suspend()}}
 else if(typeof ac!=='undefined'&&ac){ac.resume();if(typeof amb==='function')amb()}
}catch(e){}};
/* a Play exige a politica (link ou texto) dentro do app: entra em "Como jogar" */
if(typeof comoJogar==='function'){const base=comoJogar;comoJogar=function(id,voltar){base(id,voltar);
 const b=el(id).querySelector('#volta');if(b)b.insertAdjacentHTML('beforebegin','<p><small><b>Política de privacidade:</b> Prédio Assombrado não coleta, não envia e não vende dados. O progresso fica no aparelho (e no backup do Android, se você o ativar). Só há compartilhamento quando você toca no botão. Contato: pela página do app na Google Play.</small></p>')}}
})();
