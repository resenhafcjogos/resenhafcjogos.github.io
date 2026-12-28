/* Conta as visitas no GoatCounter, desde 28/12/2026. Sem cookie e sem ligação com a conta de quem joga. Entra pelo zz_claude_modos.js, nos seis modos.
   Cada linha do painel conta uma vez por visita. A linha "/" é a de pessoas; modo, app e jogo vão como evento, para não inflar esse número.
   Só conta no endereço do site: abrir a pasta no PC, testar ou navegar por robô não conta. Mudou aqui, mude o texto da privacidade (privacidade.html e zz_claude_conta.js). */
(()=>{
'use strict';
const CODIGO='resenhafc',SITE='resenhafcjogos.github.io';
if(location.hostname!==SITE||navigator.webdriver)return;
const ja=new Set(),fila=[];let andando=false;
// O GoatCounter recusa muitos avisos no mesmo segundo: vão um a um. Se falhar ou faltar internet, segue o jogo.
function andar(){
 const q=fila.shift();if(!q){andando=false;return}
 andando=true;
 if(navigator.onLine){const i=new Image();i.referrerPolicy='no-referrer';i.src='https://'+CODIGO+'.goatcounter.com/count?'+new URLSearchParams(q)}
 setTimeout(andar,600)
}
function contar(p,t,evento){
 if(ja.has(p))return;ja.add(p);
 const q={p,t,s:[screen.width,screen.height,devicePixelRatio||1].join(','),rnd:Math.random().toString(36).slice(2,8)};
 if(evento)q.e='true';else q.r=deFora();
 fila.push(q);if(!andando)andar()
}
// De onde a pessoa veio: só o nome do outro site, nunca o endereço inteiro.
function deFora(){try{const h=new URL(document.referrer).hostname;return h===SITE?'':h}catch{return ''}}
function jogo(){
 const [s,m]=location.hash.slice(1).split('/');
 if(!/^(dia|treino|duelo)$/.test(m||'')||typeof slugs==='undefined'||typeof games==='undefined')return;
 const i=slugs.indexOf(s);if(i>=0)contar('jogo-'+s,'Jogo: '+games[i][0].replace(/ (Brasil|Europa|Brasileiro|Europeu)$/,''),true)
}
const time=window.MEU_TIME_SITE||'',modo=time||(window.MODO_EUROPEU?'europeu':'brasil');
contar('/','Pessoas no Resenha FC');
contar('modo-'+modo,'Modo: '+modo[0].toUpperCase()+modo.slice(1).replace('-',' '),true);
if(matchMedia('(display-mode: standalone)').matches||navigator.standalone)contar('app','Abriu pelo aplicativo',true);
// Depois do site.js: ele troca o endereço dos jogos que saíram.
setTimeout(jogo);addEventListener('hashchange',()=>setTimeout(jogo));
})();
