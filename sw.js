/* A lista é gerada por pwa_build.py. O escopo separa instalações no mesmo domínio. */
importScripts('./pwa-lista.js');
const raiz = self.registration.scope;
const prefixo = 'resenha-fc:' + new URL(raiz).pathname + ':';
const principal = prefixo + 'app-' + self.PACOTE.versao;
// As imagens passam de uma versão para a outra (27/12/2026). 'modo-' é o Europeu ou um time baixado inteiro; 'baixados' diz o que a pessoa mandou guardar. Quem baixa é o zz_claude_offline.js.
const imagens = prefixo + 'imagens', baixados = prefixo + 'baixados', deModo = prefixo + 'modo-';
const index = new URL('index.html',raiz).href;
// O servidor redireciona index.html para a raiz. Uma resposta redirecionada
// no cache não pode atender a uma navegação iniciada pelo ícone do app.
const arquivos = new Set(self.PACOTE.arquivos.map(path => path==='index.html' ? raiz : new URL(path,raiz).href));

const SEM_VARIAR={ignoreVary:true};

// Conta aos sites abertos quanto da versão nova já chegou, em bytes lidos: é a barra do botão Atualizar (celular.js).
let lidos=0,avisado=0;
function avisar(fim){
 const t=Date.now();if(!fim&&t-avisado<150)return;avisado=t;
 self.clients.matchAll({includeUncontrolled:true,type:'window'}).then(l=>l.forEach(c=>c.postMessage({tipo:'baixando',lidos,total:self.PACOTE.bytes}))).catch(()=>{})
}
async function medir(r){
 try{const le=r.body.getReader();for(;;){const {done,value}=await le.read();if(done)return;lidos+=value.byteLength;avisar()}}catch{ /* Sem a medida, a versão entra do mesmo jeito. */ }
}
// Não ativar uma versão incompleta. Completa, ela assume na hora (24/12/2026): quem está jogando continua na página aberta, e a próxima visita, o F5 ou o botão Atualizar já trazem a nova.
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache = await caches.open(principal);
 const fila = Array.from(arquivos);
 async function baixar() {
  while (fila.length) {
   const url = fila.shift();
   const r = await fetch(url,{cache:'no-cache',credentials:'same-origin'});
   if (!r.ok || (url===raiz ? r.redirected : /text\/html/i.test(r.headers.get('content-type')||'')))
    throw new Error('Arquivo ausente no pacote: '+url);
   const copia=r.clone();
   await Promise.all([cache.put(url,r),medir(copia)]);
  }
 }
 await Promise.all(Array.from({length:5},baixar));
 avisar(true);
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const chaves = await caches.keys();
 // Até 27/12/2026 cada versão tinha a sua gaveta de imagens: o que havia nela vem para a de agora.
 for(const velha of chaves.filter(key=>key.startsWith(prefixo+'midia-')))try{
  const de=await caches.open(velha),para=await caches.open(imagens);
  for(const req of await de.keys())if(!await para.match(req,SEM_VARIAR))await para.put(req,await de.match(req));
 }catch{}
 await Promise.all(chaves.filter(key=>key.startsWith(prefixo)&&key!==principal&&key!==imagens&&key!==baixados&&!key.startsWith(deModo)).map(key=>caches.delete(key)));
 await self.clients.claim();
})()));

async function pacote(url) {
 const cache = await caches.open(principal);
 const salvo = await cache.match(url);
 if (salvo) return salvo;
 const r = await fetch(url,{cache:'no-cache'});
 if(r.ok) await cache.put(url,r.clone()).catch(()=>{});
 return r;
}

// Fotos, escudos e créditos são guardados à medida que aparecem. O limite só
// vale para esta mídia, e só para quem não baixou um modo inteiro. O histórico das partidas continua no armazenamento local.
const LIMITE=3000;
let pendentes=0,limpeza=Promise.resolve();
async function gravar(cache,req,r) {
 await cache.put(req,r);
 if(++pendentes<32)return;
 pendentes=0;
 limpeza=limpeza.catch(()=>{}).then(async()=>{
  if(await caches.has(baixados)&&(await (await caches.open(baixados)).keys()).length)return;
  const keys=await cache.keys();
  if(keys.length>LIMITE)await Promise.all(keys.slice(0,keys.length-LIMITE+200).map(k=>cache.delete(k)));
 });
 await limpeza;
}
// Uma foto pode mudar sem mudar de endereço. A que foi guardada antes da versão de agora aparece na hora e é conferida por trás, uma vez por versão.
let desde;
const quando=r=>Date.parse(r?.headers.get('date')||'')||0;
// Em 28 e 29/12/2026 as fotos ganharam fundo branco sem mudar de endereço. A que foi guardada antes disso espera a nova por até 2,5 segundos: mostrar a antiga na primeira vez parecia que nada tinha mudado. Numa próxima troca geral, atualize a data.
const TROCA_GERAL=Date.parse('2026-12-29T22:30:00Z'),ESPERA=2500;
async function envelheceu(r){desde??=quando(await (await caches.open(principal)).match(raiz));return quando(r)<desde}
// O Europeu e os times: com internet, sempre o que está no ar; sem ela, o pacote que a pessoa baixou, inteiro e de uma versão só.
async function doModo(req,url){
 try{const r=await fetch(req);if(r.ok||r.status<500)return r;throw new Error(r.status)}catch(erro){
  for(const nome of await caches.keys())if(nome.startsWith(deModo)){const r=await (await caches.open(nome)).match(url,SEM_VARIAR);if(r)return r}
  throw erro
 }
}
self.addEventListener('fetch', event=>{
 const req=event.request;
 if(req.method!=='GET'||!req.url.startsWith(raiz)||req.headers.has('range'))return;
 const url=new URL(req.url);
 url.search='';url.hash='';
 if(req.mode==='navigate'&&(url.href===raiz||url.href===index)) {
  event.respondWith(pacote(raiz));
 }else if(arquivos.has(url.href)){
  event.respondWith(pacote(url.href));
 }else if(/^(europeu\/|times\/[a-z-]+\/)?(escudos|fotos|figuras|zz_claude_rostos)\//.test(url.href.slice(raiz.length))&&(req.destination==='image'||req.destination==='script')){
  const salvar=[];
  const resposta=(async()=>{
   const cache=await caches.open(imagens);
   const anterior=await cache.match(req,SEM_VARIAR);
   if(anterior){
    if(navigator.onLine&&await envelheceu(anterior)){
     const nova=fetch(req.url,{cache:'no-cache'}).then(r=>{if(!r.ok||!/^(image\/|(?:text|application)\/javascript)/i.test(r.headers.get('content-type')||''))return null;salvar.push(cache.put(req.url,r.clone()));return r}).catch(()=>null);
     salvar.push(nova);
     if(quando(anterior)<TROCA_GERAL&&/\/(fotos|zz_claude_rostos)\/(v\d+\/)?[^/]+$/.test(url.pathname)){const r=await Promise.race([nova,new Promise(f=>setTimeout(f,ESPERA))]);if(r)return r}
    }
    return anterior
   }
   const r=await fetch(req);
   if(r.ok && !r.redirected && /^(image\/|(?:text|application)\/javascript)/i.test(r.headers.get('content-type')||''))salvar.push(gravar(cache,req,r.clone()));
   return r;
  })();
  event.respondWith(resposta);
  event.waitUntil(resposta.then(()=>Promise.all(salvar)).catch(()=>{}));
 }else if(/^(europeu|times\/[a-z-]+)\//.test(url.href.slice(raiz.length))){
  event.respondWith(doModo(req,url.href.replace(/\/$/,'/index.html')));
 }
});
