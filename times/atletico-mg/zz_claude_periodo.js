/* Modo clube: a pessoa escolhe o ano de início e o de fim, e todos os jogos passam a usar só esses anos.
   O período inteiro usa os arquivos prontos. Qualquer outro é montado aqui mesmo, no navegador, pelos mesmos geradores (zz_claude_gerador.js):
   primeiro o que a página toda usa, guardado no localStorage; depois os dados de cada jogo, na primeira vez que ele abre, guardados no IndexedDB. */
const PERIODO=(()=>{
const DESDE=1990,HOJE=2026,MINIMO=5,VERSAO='39748e87d8',CH='resenha.time.cam.periodo',LENTO=60000;
// 1x1 (zz_claude_times_1x1_periodo.py): com o endereço de um duelo, valem os anos dele, guardados só nesta aba. O período do Jogo livre não muda e volta quando a pessoa sai do 1x1.
const CHD=CH+'.1x1',noDuelo=!!window.MEU_TIME_SITE&&/^#(duelo(\/|$)|[a-z0-9-]+\/duelo\/)/.test(location.hash);
// Diário com um período escolhido: ele fica em pausa, guardado, e a página abre com todos os anos. Volta a valer no Treino.
let P=null,pausado=null;try{P=JSON.parse(localStorage.getItem(CH));if(P&&localStorage.getItem(CH+'.pausa')){pausado={ini:P.ini,fim:P.fim};P=null}}catch{}
function alternar(dia){try{dia?localStorage.setItem(CH+'.pausa','1'):localStorage.removeItem(CH+'.pausa')}catch{}history.replaceState(null,'','#inicio');location.reload()}
const meu=P&&{ini:P.ini,fim:P.fim};let emprestado=false;
if(noDuelo){let x=null;try{x=JSON.parse(sessionStorage.getItem(CHD))}catch{}if(x?.v!==VERSAO)x=null;emprestado=!!(P||x);P=x}
const doDuelo=!!P?.duelo;
const velho=P&&P.v!==VERSAO?P:null;if(velho)P=null;
const tudo=!P,ini=P?P.ini:DESDE,fim=P?P.fim:HOJE,urls={},blob=t=>URL.createObjectURL(new Blob([t],{type:'text/javascript'}));
const url=f=>P&&P.arq[f]?urls[f]??=blob(window.MEU_TIME_SITE&&f==='zz_claude_time.js'?P.arq[f].replace(/^const Conta=\{iniciar\(\)\{\}.*$/m,''):P.arq[f]):f,poe=f=>document.write('<script src="'+url(f)+'" onerror="falhou(this.src)"><\/script>');
// ---------- o gerador, num processo à parte para a tela não travar
let pronto=null,obra=null,fila=Promise.resolve();
const gerador=()=>pronto??=new Promise((ok,erro)=>{const t=document.createElement('script');t.src='zz_claude_gerador.js';t.onload=()=>ok(window.GERADOR);t.onerror=()=>{pronto=null;erro(Error('gerador'))};document.head.append(t)});
const fecha=()=>{obra?.terminate();obra=null};
// No 1x1, o relógio do gerador anda um tanto certo a cada consulta: o que para por tempo para no mesmo ponto em qualquer aparelho.
const RELOGIO='{let t=0;Date.now=()=>t+=1000}';
function monta(a,b,alvo,um=doDuelo,prazo=LENTO){return fila=fila.catch(()=>{}).then(()=>gerador()).then(G=>new Promise((ok,erro)=>{
 if(!obra){obra=new Worker(blob((um?RELOGIO:'')+G));obra.postMessage({per:[a,b]})}
 const tm=setTimeout(()=>{fecha();erro(Error('demorou'))},prazo),fim=f=>x=>{clearTimeout(tm);f(x)};
 obra.onmessage=e=>e.data.erro?(fecha(),fim(erro)(Error(e.data.erro))):fim(ok)(e.data.arq);obra.onerror=e=>{fecha();fim(erro)(Error(e.message||'obra'))};obra.postMessage({alvo})
}))}
// ---------- o que já foi montado
const banco=()=>new Promise(ok=>{try{const r=indexedDB.open('resenha-periodo',1);r.onupgradeneeded=()=>r.result.createObjectStore('a');r.onsuccess=()=>ok(r.result);r.onerror=()=>ok(null)}catch{ok(null)}});
const notaDe=(a,b,um,arq)=>VERSAO+'|'+(um?'1x1 ':'')+a+'-'+b+'|'+arq,nota=arq=>notaDe(ini,fim,doDuelo,arq),le=async c=>{const d=await banco();return d&&new Promise(ok=>{const r=d.transaction('a').objectStore('a').get(c);r.onsuccess=()=>ok(r.result);r.onerror=()=>ok(null)})};
const grava=async l=>{const d=await banco();if(d)try{const s=d.transaction('a','readwrite').objectStore('a');for(const [c,t] of l)s.put(t,c)}catch{}},limpa=async()=>{const d=await banco();if(d)await new Promise(ok=>{const t=d.transaction('a','readwrite');t.objectStore('a').clear();t.oncomplete=t.onerror=ok})};
async function busca(arq,padrao){
 if(tudo||arq.startsWith('motor'))return padrao;if(urls[arq])return urls[arq];
 let t=await le(nota(arq));if(!t){const novos=await monta(ini,fim,arq).catch(e=>{console.warn('período',arq,e.message);throw e});await grava(Object.entries(novos).map(([a,x])=>[nota(a),x]));t=novos[arq];if(!t)throw Error('sem '+arq)}
 return urls[arq]??=blob(t)
}
// ---------- o período de um duelo. Devolve os arquivos que não montam com esses anos. Quem chama recarrega a página depois.
// Quem cria o desafio manda um limite: jogo que demora mais do que isso no aparelho dele também não entra, porque no do rival poderia demorar muito mais.
const vale=p=>p?doDuelo&&ini===p[0]&&fim===p[1]:tudo;
async function arma(p,arqs=[],limite=0,conta){
 if(!p){sessionStorage.removeItem(CHD);return []}
 const [a,b]=p,ruins=[];let x=null;try{x=JSON.parse(sessionStorage.getItem(CHD))}catch{}
 fecha();
 if(x?.v!==VERSAO||x.ini!==a||x.fim!==b){const arq=await monta(a,b,'eager',true,180000);sessionStorage.setItem(CHD,JSON.stringify({v:VERSAO,ini:a,fim:b,duelo:1,arq}));await poda(a,b)}
 const falta=[...new Set(arqs)];let n=0;
 for(const q of falta){
  conta?.(++n,falta.length);
  if(q.startsWith('motor')||await le(notaDe(a,b,1,q)))continue;
  try{const n=await monta(a,b,q,true,limite||180000);if(!n[q])throw Error('sem '+q);await grava(Object.entries(n).map(([k,t])=>[notaDe(a,b,1,k),t]))}catch(e){if(/gerador/.test(e.message)||!limite&&/demorou/.test(e.message))throw e;console.warn('período do duelo',q,e.message);ruins.push(q)}
 }
 fecha();return ruins
}
// Ficam guardados os jogos dos quatro últimos períodos de duelo, somando todos os times.
async function poda(a,b){
 const c='resenha.periodos-1x1',eu=notaDe(a,b,1,'');let l=[];try{l=JSON.parse(localStorage.getItem(c))||[]}catch{}
 l=[eu,...l.filter(x=>x!==eu)];try{localStorage.setItem(c,JSON.stringify(l.slice(0,4)))}catch{}
 const d=l.length>4&&await banco();if(d)try{const s=d.transaction('a','readwrite').objectStore('a');for(const x of l.slice(4))s.delete(IDBKeyRange.bound(x,x+'\uffff'))}catch{}
}
// ---------- tela
const nome=(a=ini,b=fim)=>'o Atlético-MG de '+a+' a '+b,anos=()=>Array.from({length:HOJE-DESDE+1},(_,i)=>DESDE+i),ops=v=>anos().map(y=>'<option'+(y===v?' selected':'')+'>'+y+'</option>').join('');
const tela=()=>'</p><div class="periodo" role="group" aria-label="Período dos jogos"><b>Escolha o período</b><label>De <select id="per-ini">'+ops(ini)+'</select></label><label>a <select id="per-fim">'+ops(fim)+'</select></label><button type="button" class="aplica" onclick="PERIODO.aplicar()">Usar este período</button>'+(tudo?'':'<button type="button" class="volta" onclick="PERIODO.aplicar('+DESDE+','+HOJE+')">Voltar para todos os anos</button>')+
 '<p id="per-nota" role="status">'+(tudo?'Escolha qualquer ano de início e de fim, por exemplo de 2005 a 2009. Todos os jogos passam a usar só quem jogou nesses anos.':'Valem só os '+TIME.n+' jogadores e os '+TIME.nj.toLocaleString('pt-BR')+' jogos de '+ini+' a '+fim+'. Jogos e gols contam só nesses anos.')+'</p></div><p hidden>';
const diz=(t,erro)=>{const e=document.getElementById('per-nota');if(e){e.textContent=t;e.className=erro?'erro':''}};
let ocupado=false;
async function aplicar(a,b){
 if(ocupado)return;a??=+document.getElementById('per-ini').value;b??=+document.getElementById('per-fim').value;
 if(a>b)return diz('O início vem depois do fim. Troque os anos.',1);if(b-a+1<MINIMO)return diz('Escolha pelo menos '+MINIMO+' anos. Com menos, falta gente para montar os jogos.',1);
 if(a===ini&&b===fim&&!velho)return diz('Este período já está valendo.');
 ocupado=true;document.querySelectorAll('.periodo button,.periodo select').forEach(x=>x.disabled=true);
 try{
  localStorage.removeItem(CH+'.pausa');
  if(a===DESDE&&b===HOJE)localStorage.removeItem(CH);
  else{diz('Montando os jogos com '+nome(a,b)+'. Leva alguns segundos…');fecha();const arq=await monta(a,b,'eager');await limpa();localStorage.removeItem(CH);localStorage.setItem(CH,JSON.stringify({v:VERSAO,ini:a,fim:b,arq}))}
  history.replaceState(null,'','#inicio');location.reload()
 }catch(e){console.warn(e);ocupado=false;fecha();document.querySelectorAll('.periodo button,.periodo select').forEach(x=>x.disabled=false);diz('Não deu para montar esse período. O anterior continua valendo.',1)}
}
// Jogo que não fecha com os anos escolhidos: explica, em vez de quebrar.
const semJogo=n=>{if(typeof duelo!=='undefined'&&duelo)return Duelo.naoMonta(n);s={seed:0,picks:{},tries:[],espera:1};g=null;app.innerHTML='<section class="panel falha" role="alert"><h1>'+n+'</h1><p>De '+ini+' a '+fim+' não há jogadores ou partidas suficientes para montar este jogo. Escolha um período maior.</p><button class="primary" onclick="location.hash=\'#inicio\'">Voltar aos jogos</button></section>'};
// Sorteio que procura sem parar: com poucos anos pode não existir resposta. Depois de 5 segundos na mesma busca, desiste.
let prazo=0;if(!tudo)globalThis.VIGIA=()=>{if(prazo&&Date.now()>prazo)throw Error('sorteio sem saída');return true};
// Só diz se dá certo, dentro do mesmo prazo.
function tenta(f){const fora=prazo;prazo=Date.now()+5000;try{return f()}catch(e){console.warn('período',e.message);return false}finally{prazo=fora}}
// No duelo, quem criou já conferiu que o jogo fecha: aparelho mais lento ganha mais tempo.
function guarda(f){if(tudo)return f();const fora=prazo;prazo=Date.now()+(doDuelo?20000:5000);try{return f()}catch(e){console.warn('período',e);semJogo(games[k][0])}finally{prazo=fora}}
// Os dados do site mudaram desde que o período foi montado: monta de novo, sozinho.
if(velho)addEventListener('load',()=>setTimeout(()=>{if(location.hash&&location.hash!=='#inicio')location.hash='#inicio';setTimeout(()=>aplicar(velho.ini,velho.fim),50)}));
return {tudo,ini,fim,pausado,alternar,emprestado,meu,vale,arma,tenta,anos,DESDE,HOJE,MINIMO,suf:tudo?'':ini+'-'+fim+'.',poe,url,busca,tela,aplicar,semJogo,guarda,nome}
})();
