/* Jogar sem internet (pedido do Marcos, 27/12/2026). Só na página do modo Brasil, que é por onde o app abre.
   1. No app instalado, baixa sozinho as fotos e os escudos dos desafios de hoje e de amanhã: zz_claude_midia/dias/AAAA-MM-DD.json.
   2. Na janela do app, um botão por modo baixa tudo: zz_claude_midia/<modo>.json. O Europeu e os times só abrem sem internet depois disso.
   As listas dos modos saem do pwa_build.py; as dos dias, do zz_claude_dias_fotos.cjs. Quem entrega as imagens guardadas é o sw.js. Sem uma lista, nada quebra: fica valendo o que a pessoa já viu. */
const Offline=(()=>{
'use strict';
const nada={painel(){},dia(){}};
if(!('serviceWorker' in navigator)||!('caches' in window)||!isSecureContext||!/^https?:$/.test(location.protocol))return nada;
const RAIZ=new URL('./',location.href.split('#')[0].split('?')[0]).href,P='resenha-fc:'+new URL(RAIZ).pathname+':',IMG=P+'imagens',BAIXADOS=P+'baixados',MODO=P+'modo-',JA={ignoreVary:true};
const CH='resenha.offline.dia',SOZINHO='resenha.offline.sozinho',ler=c=>{try{return localStorage.getItem(c)}catch{return null}},gravar=(c,v)=>{try{localStorage.setItem(c,v)}catch{}};
const lista=async f=>{const r=await fetch(RAIZ+'zz_claude_midia/'+f+'.json',{cache:'no-cache'});if(!r.ok)throw new Error('lista '+r.status);return r.json()};
const abrirLista=l=>Object.entries(l||{}).flatMap(([pasta,nomes])=>nomes.map(n=>RAIZ+pasta+n));
// Baixa o que falta. Para se a internet cair ou se mandarem parar. Devolve quantos não vieram.
async function buscar(cache,urls,{parar=()=>false,passo,novo}={}){
 const tem=new Set((await cache.keys()).map(r=>r.url)),fila=urls.filter(u=>!tem.has(u)),total=urls.length;let feitos=total-fila.length,ruins=0,seguidas=0;passo?.(feitos,total);
 const um=async()=>{while(fila.length&&!parar()&&seguidas<12){const u=fila.shift();let ok=false;
  for(let t=0;t<2&&!ok&&!parar();t++)try{const r=await fetch(u,novo?{cache:'no-cache'}:undefined);if(r.status===404)break;if(!r.ok)throw 0;await cache.put(u,r.redirected?new Response(await r.blob(),{headers:r.headers}):r);ok=true}catch(e){if(e?.name==='QuotaExceededError')throw e;await new Promise(f=>setTimeout(f,900))}
  if(ok){feitos++;seguidas=0;passo?.(feitos,total)}else{ruins++;seguidas++}}};
 await Promise.all(Array.from({length:6},um));return ruins+fila.length
}
// ---------- 1. as imagens do dia
let rodando=false;
const diaDe=n=>new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Sao_Paulo'}).format(new Date(Date.now()+n*864e5));
async function dia(){
 const app=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true,rede=navigator.connection;
 if(rodando||!app||!navigator.onLine||ler(SOZINHO)==='0'||rede?.saveData||rede?.type==='cellular'||ler(CH)===diaDe(0))return;
 rodando=true;
 try{
  if(await guardado('brasil'))return;
  let faltou=0;const cache=await caches.open(IMG);
  for(const d of [diaDe(0),diaDe(1)])try{faltou+=await buscar(cache,abrirLista(await lista('dias/'+d)))}catch{faltou++}
  if(!faltou)gravar(CH,diaDe(0))
 }catch{}finally{rodando=false}
}
// ---------- 2. um modo inteiro
const guardado=async id=>{if(!await caches.has(BAIXADOS))return null;const r=await (await caches.open(BAIXADOS)).match(RAIZ+'zz_claude_midia/'+id);return r?r.json():null};
const marcar=async(id,x)=>(await caches.open(BAIXADOS)).put(RAIZ+'zz_claude_midia/'+id,new Response(JSON.stringify(x),{headers:{'content-type':'application/json'}}));
let atual=null; // {id,parar,feitos,total}
async function baixar(id,tela){
 if(atual)return;atual={id,parou:false,feitos:0,total:1};tela?.();
 try{
  const l=await lista(id),cod=abrirLista(l.codigo),img=abrirLista(l.midia),q=await navigator.storage?.estimate?.().catch(()=>null);
  const tem=new Set((await (await caches.open(IMG)).keys()).map(r=>r.url)),falta=l.bytes*(img.length?img.filter(u=>!tem.has(u)).length/img.length:1);
  if(q?.quota&&q.quota-q.usage<falta*1.1)return 'Não cabe neste aparelho: faltam '+tamanho(falta)+' livres para o navegador.';
  navigator.storage?.persist?.().catch(()=>{});
  const op={parar:()=>atual.parou||!navigator.onLine,passo:(f,t)=>{atual.feitos=base+f;tela?.(1)}};let base=0,ruins=0;atual.total=cod.length+img.length;
  // O programa do modo vai para uma gaveta nova; só quando ela está completa a velha sai.
  if(cod.length){const nome=MODO+id+'-'+l.versao;ruins=await buscar(await caches.open(nome),cod,{...op,novo:true});if(ruins){return atual.parou?'Parado. Dá para continuar depois.':'Não deu para baixar tudo. Confira a internet e toque de novo.'}for(const c of await caches.keys())if(c.startsWith(MODO+id+'-')&&c!==nome)await caches.delete(c);base=cod.length}
  // A marca entra antes das imagens: sem ela, o limite do app apagaria as primeiras.
  const antes=await guardado(id);await marcar(id,{versao:l.versao,total:atual.total,pronto:!!antes?.pronto&&antes.versao===l.versao});
  ruins=await buscar(await caches.open(IMG),img,op);const parou=atual.parou||!navigator.onLine;
  if(!parou&&ruins<=img.length*.005)await marcar(id,{versao:l.versao,total:atual.total,pronto:true});
  return parou?'Parado. Dá para continuar depois.':ruins>img.length*.005?'Faltaram '+ruins+' arquivos. Toque de novo para completar.':'Pronto para jogar sem internet.'
 }catch(e){return e?.name==='QuotaExceededError'?'Acabou o espaço do navegador neste aparelho.':'Não deu para baixar. Confira a internet e tente de novo.'}
 finally{atual=null}
}
async function apagar(id){
 (await caches.open(BAIXADOS)).delete(RAIZ+'zz_claude_midia/'+id);for(const c of await caches.keys())if(c.startsWith(MODO+id+'-'))await caches.delete(c);
 // Imagem que outro modo baixado também usa fica.
 const fica=new Set();for(const m of modos||[])if(m.id!==id&&await guardado(m.id))abrirLista((await lista(m.id).catch(()=>({}))).midia).forEach(u=>fica.add(u));
 const cache=await caches.open(IMG);for(const u of abrirLista((await lista(id)).midia))if(!fica.has(u))await cache.delete(u,JA)
}
// Modo baixado cujo programa mudou no site: troca sozinho, com internet.
async function manter(){
 if(!navigator.onLine||!await caches.has(BAIXADOS))return;
 try{modos=(await lista('modos')).modos;for(const m of modos){const g=await guardado(m.id);if(g?.pronto&&g.versao!==m.versao)await baixar(m.id)}}catch{}
}
// ---------- a tela, dentro da janela do app
let modos=null,recado={};
const tamanho=b=>Math.max(1,Math.round(b/1e6))+' MB';
async function painel(el,app){
 const desenhar=async so=>{
  if(!el.isConnected)return;
  if(so&&atual){const b=el.querySelector('[data-barra]'),t=el.querySelector('[data-conta]');if(b){b.style.width=100*atual.feitos/atual.total+'%';t.textContent=Math.floor(100*atual.feitos/atual.total)+'%'}return}
  const g=Object.fromEntries(await Promise.all((modos||[]).map(async m=>[m.id,await guardado(m.id)])));
  el.innerHTML='<h3>Jogar sem internet</h3>'+(app?'<label class="off-sozinho"><input type="checkbox"'+(ler(SOZINHO)==='0'?'':' checked')+'> Baixar sozinho as imagens do dia (uns 14 MB)</label>':'')+(modos?'<p>Para ter tudo, baixe o modo inteiro. Use o Wi-Fi e deixe esta tela aberta.</p><ul>'+modos.map(m=>{const x=g[m.id],a=atual?.id===m.id;
   return '<li><div><b>'+m.nome+'</b><small role="status">'+(a?'<span data-conta>'+Math.floor(100*atual.feitos/atual.total)+'%</span>':recado[m.id]||(x?.pronto?'Baixado':x?'Pela metade':tamanho(m.bytes)))+'</small></div>'+(a?'<button type="button" class="light" data-parar>Parar</button>':x?.pronto?'<button type="button" class="light" data-apagar="'+m.id+'"'+(atual?' disabled':'')+'>Apagar</button>':'<button type="button" class="light" data-baixar="'+m.id+'"'+(atual||!navigator.onLine?' disabled':'')+' aria-label="'+(x?'Continuar':'Baixar')+' '+m.nome+'">'+(x?'Continuar':'Baixar')+'</button>')+(a?'<i class="off-barra"><i data-barra style="width:'+100*atual.feitos/atual.total+'%"></i></i>':'')+'</li>'}).join('')+'</ul>':'<p>'+(navigator.onLine?'Vendo o que dá para baixar…':'Conecte-se à internet para baixar os modos.')+'</p>')
 };
 el.onclick=async e=>{const b=e.target.closest('button');if(!b)return;const id=b.dataset.baixar||b.dataset.apagar;
  if('parar' in b.dataset){atual&&(atual.parou=true);return}
  if(b.dataset.baixar){delete recado[id];const r=await baixar(id,desenhar);recado[id]=r;return desenhar()}
  if(b.dataset.apagar){if(!b.dataset.certeza){b.dataset.certeza=1;b.textContent='Apagar mesmo?';return}b.disabled=true;await apagar(id).catch(()=>{});recado={};desenhar()}};
 el.onchange=e=>{if(e.target.type==='checkbox'){gravar(SOZINHO,e.target.checked?'1':'0');dia()}};
 await desenhar();if(!modos)try{modos=(await lista('modos')).modos}catch{if(navigator.onLine)el.innerHTML='';return}
 if(atual){const t=setInterval(()=>{if(!el.isConnected)return clearInterval(t);atual?desenhar(1):(clearInterval(t),desenhar())},500)}desenhar()
}
const ocioso=f=>window.requestIdleCallback?requestIdleCallback(f,{timeout:8000}):setTimeout(f,4000);
navigator.serviceWorker.ready.then(()=>ocioso(()=>dia().then(manter)));
document.addEventListener('visibilitychange',()=>{if(!document.hidden)ocioso(dia)});addEventListener('online',()=>ocioso(dia));
return {painel,dia,_:{baixar,guardado,manter}}
})();
window.Offline=Offline;
