/* Brasil | Europeu | Meu Time: o seletor da entrada, no site e na página de cada time.
   Não mexe no site.js: espera a entrada ser desenhada e põe a barra em cima dela. Os dados do time só baixam na página dele (times/<id>/).
   Time novo: publique a pasta dele e troque pronto:0 por pronto:1. O modo Europeu mora em europeu/ e também só baixa os dados na página dele. */
(()=>{
'use strict';
const TIMES=[
 ['fluminense','Fluminense','2462.svg',1],['flamengo','Flamengo','614.png',1],['vasco','Vasco','978.svg',1],['botafogo','Botafogo','537.svg',1],
 ['corinthians','Corinthians','zz_claude_leve_199.png',0],['palmeiras','Palmeiras','1023.png',0],['sao-paulo','São Paulo','585.png',0],['santos','Santos','221.png',0],
 ['gremio','Grêmio','210.svg',0],['internacional','Internacional','6600.svg',0],['cruzeiro','Cruzeiro','609.svg',0],['atletico-mg','Atlético-MG','330.svg',0]
].map(([id,nome,escudo,pronto])=>({id,nome,escudo,pronto}));
const AQUI=window.MEU_TIME_SITE||'',EU=!!window.MODO_EUROPEU,RAIZ=AQUI?'../../':EU?'../':'',CH='resenha.meutime';
const ler=()=>{try{return localStorage.getItem(CH)||''}catch{return ''}},guardar=v=>{try{localStorage.setItem(CH,v)}catch{}};
const img=t=>'<img src="'+RAIZ+'escudos/'+t.escudo+'" alt="" width="28" height="28" loading="lazy">',vai=t=>RAIZ+'times/'+t.id+'/index.html#inicio';
if(AQUI)guardar(AQUI);
// A partida do dia pela metade vai para a conta também nos times. No Brasil, quem carrega é o index.html.
if(AQUI&&window.sitePronto){const e=document.createElement('script');e.src=RAIZ+'zz_claude_progresso.js';document.head.append(e)}
// A lista abre embaixo da aba, com o time de agora (ou o último visitado) em primeiro.
function lista(meu){
 return TIMES.slice().sort((a,b)=>(b===meu)-(a===meu)).map(t=>t.pronto?'<a href="'+vai(t)+'"'+(t.id===AQUI?' aria-current="true"':'')+'>'+img(t)+'<b>'+t.nome+'</b><small>'+(t.id===AQUI?'Você está aqui':t===meu?'Seu último time':'Jogar')+'</small></a>':'<span class="breve">'+img(t)+'<b>'+t.nome+'</b><small>Em breve</small></span>').join('')
}
function abrir(sim){
 const b=document.querySelector('#app .modos button'),l=document.getElementById('lista-times');if(!b||!l||l.hidden===!sim)return;
 l.hidden=!sim;b.setAttribute('aria-expanded',sim)
}
function barra(){
 const topo=document.querySelector('#app .inicio .topo-placar');if(!topo||document.querySelector('#app .modos'))return;
 if(!RAIZ&&typeof isHB!=='undefined'&&!isHB)return;
 const t=TIMES.find(x=>x.pronto&&x.id===(AQUI||ler()));
 topo.insertAdjacentHTML('beforebegin','<nav class="modos" aria-label="Modo de jogo"><a href="'+(RAIZ?RAIZ+'index.html':'')+'#inicio"'+(RAIZ?'':' aria-current="page"')+'>Brasil</a><a href="'+(EU?'':RAIZ+'europeu/index.html')+'#inicio"'+(EU?' aria-current="page"':'')+'>Europeu</a>'+
  '<button type="button" aria-expanded="false" aria-controls="lista-times"'+(AQUI?' aria-current="page"':'')+'>'+(t?img(t)+'<span class="so-leitor">Meu time: </span>'+t.nome:'Meu Time')+'<i class="seta" aria-hidden="true"></i></button><div class="escolha-time" id="lista-times" hidden>'+lista(t)+'</div></nav>');
 const b=document.querySelector('#app .modos button');b.onclick=()=>abrir(b.getAttribute('aria-expanded')!=='true')
}
// O contador de visitas, igual nos seis modos.
{const e=document.createElement('script');e.src=RAIZ+'zz_claude_visitas.js';document.head.append(e)}
const app=document.getElementById('app');if(!app)return;
new MutationObserver(barra).observe(app,{childList:true});barra();
// Fecha com Esc, com um toque fora ou no time em que já está.
document.addEventListener('click',e=>{const x=e.target.closest?.('.modos button,#lista-times');if(!x||e.target.closest('#lista-times [aria-current]'))abrir(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!document.getElementById('lista-times')?.hidden){abrir(false);document.querySelector('#app .modos button')?.focus()}});
})();
