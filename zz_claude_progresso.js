/* A partida do dia pela metade, em qualquer aparelho (pedido do Marcos, 26/12/2026).
   Neste aparelho, quem guarda é o site.js, a cada jogada. Este arquivo leva essas partidas para a conta e traz as que a pessoa começou em outro lugar.
   Serve ao modo Brasil, ao Europeu e ao Meu Time, que o carrega pelo zz_claude_modos.js. Só o desafio do dia: treino e 1x1 ficam de fora.
   Sem conta, sem internet ou sem o zz_claude_4_progresso.sql no banco, nada muda: a partida continua guardada aqui e sobe depois. */
const Progresso=(()=>{
'use strict';
const RAIZ=window.MEU_TIME_SITE?'../../':window.MODO_EUROPEU?'../':'',SERVIDOR='https://hkvnianijiivdqrscemg.supabase.co',CHAVE='sb_publishable_0VuyuGJi5M8wSLY5i3Sg6Q_BTlaRyri';
const NOTAS='resenha.progresso',LOGIN='resenha.conta.login',DONO='resenha.conta.dono';
// br: o modo Brasil. eu: o Europeu. Nos times, a sigla do próprio site do time (resenha.time.fla. vira fla). Com um período escolhido não há desafio do dia.
const modo=prefixo==='resenha.h1.'?'br':prefixo==='resenha.eu.'?'eu':(prefixo.match(/^resenha\.time\.([a-z]{2,4})\.$/)||[])[1];
const vazio={baixar(){},mandar(){},_:{}};if(!modo)return vazio;
const DO_DIA=/^20\d\d-\d\d-\d\d\.\d{1,2}$/,ler=c=>{try{return JSON.parse(localStorage.getItem(c))}catch{return null}};
const marca=t=>{let h=5381;for(let i=0;i<t.length;i++)h=(h*33^t.charCodeAt(i))>>>0;return h.toString(36)+t.length.toString(36)};
const ontem=()=>new Date(Date.parse(dateKey()+'T12:00:00Z')-864e5).toISOString().slice(0,10),vale=id=>DO_DIA.test(id)&&id.slice(0,10)>=ontem();
const dono=()=>ler(DONO)||'';
// notas[modo:DIA.JOGO]={p: quantas vezes a partida andou, m: marca do que está guardado aqui, e: 1 enquanto não subiu, u: de quem é}
let notas=ler(NOTAS)||{};
for(const c of Object.keys(notas))if(!(c.split(':')[1]>=ontem()))delete notas[c];
const anotar=()=>{try{localStorage.setItem(NOTAS,JSON.stringify(notas))}catch{}};
// Outra aba também escreve: antes de mexer, vale o que está gravado.
const reler=()=>{const x=ler(NOTAS);if(x)notas=x};
const guardaAntes=set;
function andou(id,obj){
 const c=modo+':'+id,m=marca(JSON.stringify(obj));reler();const n=notas[c];
 if(n&&n.m===m)return;
 // A primeira gravação é a do tabuleiro novo: ainda não é progresso e não sobe.
 notas[c]=n?{...n,p:n.p+1,m,e:1,u:dono()||n.u||''}:{p:0,m,u:dono()};
 anotar();if(notas[c].e)marcarEnvio(obj.done)
}
set=function(id,obj){guardaAntes(id,obj);if(vale(id)&&obj&&obj.v!==undefined)andou(id,obj)};
// O que já estava aberto quando este arquivo chegou.
function conferir(){reler();for(let i=0;i<localStorage.length;i++){const c=localStorage.key(i);if(!c.startsWith(prefixo))continue;const id=c.slice(prefixo.length);if(!vale(id)||notas[modo+':'+id])continue;const x=ler(c);if(x?.v!==undefined)notas[modo+':'+id]={p:x.done?1:0,m:marca(JSON.stringify(x)),e:x.done?1:0,u:dono()}}anotar()}

// ---------- conversa com o banco
let semBanco=false,biblioteca=null;
// A entrada em dia sai na hora, sem espera: com a página fechando, qualquer espera perde o envio.
const emDia=()=>{const x=ler(LOGIN);return x?.access_token&&dono()&&x.expires_at*1000>Date.now()+30000?x.access_token:''};
async function credencial(){
 if(!ler(LOGIN)?.access_token||!dono())return '';
 // Entrada vencida: quem renova é a biblioteca. No modo Brasil, a da Conta; no time, uma só daqui.
 if(typeof Conta!=='undefined'&&Conta.renovar)return Conta.renovar();
 biblioteca||=new Promise((ok,ruim)=>{if(window.supabase)return ok();const e=document.createElement('script');e.src=RAIZ+'zz_claude_supabase.js';e.onload=ok;e.onerror=()=>{e.remove();ruim(new Error('sem rede'))};document.head.append(e)}).then(()=>window.supabase.createClient(SERVIDOR,CHAVE,{auth:{flowType:'pkce',storageKey:LOGIN,persistSession:true,autoRefreshToken:true,detectSessionInUrl:false}}));
 try{return (await (await biblioteca).auth.getSession()).data.session?.access_token||''}catch(e){biblioteca=null;throw e}
}
async function pedir(f,p,saindo){
 const t=emDia()||await credencial();if(!t)return null;const corpo=JSON.stringify(p||{});
 // keepalive deixa o pedido terminar com a página fechando; o navegador só aceita até 64 KB.
 const r=await fetch(SERVIDOR+'/rest/v1/rpc/'+f,{method:'POST',headers:{apikey:CHAVE,authorization:'Bearer '+t,'content-type':'application/json'},body:corpo,keepalive:!!saindo&&corpo.length<60000});
 if(!r.ok){if(r.status===404)semBanco=true;throw new Error('servidor '+r.status)}
 return r.json()
}

// ---------- subir
let tm=0,ultimo=0,indo=false;
function marcarEnvio(ja){clearTimeout(tm);tm=setTimeout(mandar,ja?0:Math.max(300,ultimo+2500-Date.now()))}
async function mandar(saindo){
 clearTimeout(tm);if(semBanco||!dono()||indo&&saindo!==true)return indo&&marcarEnvio();
 reler();const u=dono(),itens={},enviadas={};let tam=0;
 for(const [c,n] of Object.entries(notas)){
  if(!n.e||n.p<1||!c.startsWith(modo+':')||n.u&&n.u!==u)continue;
  const x=ler(prefixo+c.slice(modo.length+1));if(!x)continue;const t=JSON.stringify(x).length;if(tam+t>50000)break;tam+=t;itens[c]={p:n.p,f:!!x.done,s:x};enviadas[c]=n.m
 }
 if(!Object.keys(itens).length)return;
 indo=true;ultimo=Date.now();
 try{
  const volta=await pedir('salvar_progresso',{p_itens:itens},saindo===true);if(!volta||dono()!==u)return;
  reler();for(const [c,m] of Object.entries(enviadas))if(notas[c]?.m===m){notas[c].e=0;notas[c].u=u}anotar();receber(volta);
  if(Object.values(notas).some(n=>n.e&&n.p>0&&(!n.u||n.u===u)))marcarEnvio()
 }catch{}finally{indo=false}
}

// ---------- receber
// Partida de uma versão que este aparelho não conhece fica de fora.
function serve(id,x){const m=mode,antes=localStorage.getItem(prefixo+id);mode='dia';try{localStorage.setItem(prefixo+id,JSON.stringify(x));return !!partida(id,+id.split('.')[1])}catch{return false}finally{mode=m;try{antes===null?localStorage.removeItem(prefixo+id):localStorage.setItem(prefixo+id,antes)}catch{}}}
function receber(l){
 reler();let mudou=false,aberta=false;
 for(const [c,r] of Object.entries(l||{})){
  if(!c.startsWith(modo+':'))continue;const id=c.slice(modo.length+1),n=notas[c],x=ler(prefixo+id);
  if(!vale(id)||x?.done||x&&!r.f&&(n?.p||0)>=r.p||!serve(id,r.s))continue;
  guardaAntes(id,r.s);notas[c]={p:r.p,m:marca(JSON.stringify(r.s)),e:0,u:dono()};mudou=true;
  if(r.s.done){const h=get('hist')||{};if(!h[id]){h[id]={win:!!r.s.win,points:r.s.points,...(r.s.ajuda?{ajuda:1}:{})};guardaAntes('hist',h)}}
  if(k>=0&&mode==='dia'&&key===id)aberta=true
 }
 if(!mudou)return;anotar();
 if(aberta){Novos.parar();modal.close();start();toast(s?.done?'Você já terminou este em outro aparelho.':'Continuando de onde você parou.')}
 else if(k<0&&document.querySelector('#app .inicio')){const y=scrollY;home();scrollTo(0,y)}
 else if(k<0&&location.hash==='#estatisticas')stats()
}
let vista=0,vindo=false;
async function baixar(ja){
 if(semBanco||vindo||!dono()||!ja&&Date.now()-vista<15000)return;vindo=true;vista=Date.now();const u=dono();
 try{const l=await pedir('meu_progresso');if(l&&dono()===u)receber(l)}catch{vista=0}finally{vindo=false}
 mandar()
}
conferir();
const sair=()=>{mandar(true)};
document.addEventListener('visibilitychange',()=>document.visibilityState==='hidden'?sair():baixar());
addEventListener('pagehide',sair);addEventListener('online',()=>baixar(true));addEventListener('hashchange',()=>{mandar();baixar()});
if(document.readyState==='complete')baixar(true);else addEventListener('load',()=>baixar(true));
return {baixar,mandar,_:{get notas(){return notas},get semBanco(){return semBanco}}}
})();
