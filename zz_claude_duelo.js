// 1x1 (pedido do Marcos, 24/12/2026): escolher um ou mais jogos, mandar o link e jogar o mesmo desafio que o rival, cada um no seu celular e na sua hora.
// As regras do placar estão no banco (zz_claude_2_duelos.sql): cada jogo vale um gol, de quem acertou ou, se os dois acertaram, do mais rápido.
const Duelo=(()=>{
// Modo resenha é jogo de roda e fica de fora. Nos times, que têm só alguns jogos no Diário, valem todos os do Treino.
// O mesmo limite do banco (zz_claude_10_mais_jogos.sql). Na prática, cabem todos.
const MAXIMO=60,podem=()=>MODO>1?games.map((_,i)=>i).filter(i=>!JOGOS_FORA.has(i)&&!(i>=8&&Novos.grupo(i))):DO_DIA;
// O banco guarda o modo na centena do número do jogo: 3 é o jogo 3 do Brasil, 103 é o do Europeu, 303 é o do Flamengo (zz_claude_6_times.sql; a lista está no zz_claude_conta.js). Aqui dentro, d.jogos tem o número simples, e d.modo diz de qual modo é.
const {modo:MODO,modos:MODOS,raiz:RAIZ}=Conta,TITULO=document.title;
// Nos times, os anos do desafio vão na frente do número (zz_claude_7_periodo.sql): 5090303 é o jogo 3 do Flamengo de 2005 a 2009. Aqui dentro, d.periodo é [2005,2009], ou null para todos os anos.
const ANO=a=>a+(a>=90?1900:2000),anosDe=n=>n>=1e4?[ANO(Math.floor(n/1e6)),ANO(Math.floor(n/1e4)%100)]:null,codigo=p=>p?((p[0]%100)*100+p[1]%100)*1e4:0;
const ler1=d=>d?.jogos&&d.modo==null?{...d,modo:Math.floor(d.jogos[0]/100)%100,periodo:anosDe(d.jogos[0]),jogos:d.jogos.map(j=>j%100)}:d;
const temPeriodo=()=>MODO>1&&typeof PERIODO!=='undefined'&&!!PERIODO.arma,entre=p=>p[0]+' a '+p[1],arquivosDe=l=>l.flatMap(i=>i>=8||novoEm(i)?Novos.arquivos(i):[]);
const rumo=d=>d.modo===MODO||!MODOS[d.modo]?'':RAIZ+MODOS[d.modo][0]+'index.html';
const {ler,gravar,largar}=Conta,caixa=()=>'duelos.'+(Conta.dono||'solto');
// O que o banco disse por último, para abrir a partida sem esperar e para mostrar alguma coisa sem internet.
// O que estava guardado antes de haver modo é tudo do Brasil.
const abrirCaixa=()=>{const v=ler(caixa())||{};for(const d of Object.values(v))if(d.jogos)d.modo??=0;return v};
let vistos=abrirCaixa(),naTela='',erro='',escolha=[],ocupado=false,copiado='',juntos=false,limite=120;
const lembrar=x=>{const d=ler1(x);if(!d?.id)return d;vistos[d.id]={...vistos[d.id],...d};const l=Object.keys(vistos);if(l.length>80)delete vistos[l[0]];gravar(caixa(),vistos);return d};
// Escalação no 1x1 (26/12/2026): o link leva a chave da partida, #duelo/número/chave, e é ela que vale nos dois lados. O período do treino não entra aqui. Link antigo, sem chave, segue pelo número do duelo.
const chaves=ler('chaves-escalacao')||{};
const guardarChave=(id,x)=>{if(chaves[id]||!/^[0-9a-z]{9}$/.test(x||''))return;chaves[id]=x;const l=Object.keys(chaves);if(l.length>60)delete chaves[l[0]];gravar('chaves-escalacao',chaves)};
const chaveDoDuelo=id=>{const d=vistos[id];return chaves[id]||(typeof Escala!=='undefined'&&!d?.modo&&d?.semente&&d.jogos?.includes(1)&&d.dia<NOVOS_DESDE?Escala.marca(Escala.doDuelo(d.semente,d.dia)):'')};
const nomeDe=x=>esc(x?.nome||'Sem nome'),svg=(x,forma='inteiro')=>Boneco.svg(Boneco.limpo(x?.boneco),forma,Boneco.nivelDe(Number(x?.total)||0),x?.nome||'');
const venceu=d=>Date.parse(d.prazo)<Date.now(),tempo=ms=>{const t=Math.round(ms/1000);return t<60?t+' s':Math.floor(t/60)+' min'+(t%60?' '+String(t%60).padStart(2,'0')+' s':'')};
const falta=d=>{const h=(Date.parse(d.prazo)-Date.now())/36e5;return h>=48?Math.floor(h/24)+' dias':h>=1?Math.floor(h)+(Math.floor(h)===1?' hora':' horas'):Math.max(1,Math.floor(h*60))+' min'};
const meusRestantes=d=>d.limite?d.lado&&d.aceito&&!d.fim&&!venceu(d)?[0]:[]:d.lado&&!d.fim&&!venceu(d)?d.jogos.filter((_,i)=>{const l=d.lances?.[i];return l?.contra?l.vez==='eu':l?.eu?.ganhou==null}):[];
// Contra o rival (zz_claude_contra.js e zz_claude_9_contra_o_rival.sql): nos jogos do Seu Zé, é o adversário que joga no lugar dele. O banco diz de quem é a vez em l.vez.
const temContra=d=>!!d.contra&&d.jogos.some(i=>Contra.vale(i)),CONTRA='Nos jogos do Seu Zé, o rival joga no lugar dele: um joga, o outro responde.';
const vezMinha=()=>Object.values(vistos).filter(d=>d.lado&&d.aceito&&meusRestantes(d).length).length;
const aviso=()=>{const n=Conta.logado?vezMinha():0;return n?'<i class="aviso-duelo" title="Duelos esperando você">'+n+'</i>':''};
// Quem fala com o banco: um pedido que falhou vira frase, nunca silêncio.
const frase=e=>e.periodo?'O período no 1x1 ainda não foi ligado no banco.':MODO&&/jogos inv/.test(e.message)?'O 1x1 '+(MODO>1?'dos times':'do Europeu')+' ainda não foi ligado no banco.':/muitos duelos/.test(e.message)?'Você já criou 30 duelos hoje. Tente amanhã.':/PGRST202|find the function|schema cache/i.test((e.code||'')+(e.message||''))||e.resposta===404?'O modo 1x1 ainda não foi ligado no banco.':/sem login/.test(e.message)?'Sua entrada venceu. Entre de novo na página do boneco.':'Não deu para falar com o servidor. Confira a internet e tente de novo.';

// ---------- a partida
// O número que diz se os dois receberam o mesmo desafio.
function digital(x){
 const vis=new Set(),t=JSON.stringify(x,(c,v)=>{if(typeof v==='function')return undefined;if(v instanceof Set)return [...v];if(v instanceof Map)return [...v];if(v&&typeof v==='object'){if(vis.has(v))return '~';vis.add(v)}return v})||'';
 let a=0x811c9dc5,b=0x1000193;for(let i=0;i<t.length;i++){a=Math.imul(a^t.charCodeAt(i),16777619)>>>0;b=Math.imul(b+t.charCodeAt(i),2654435761)>>>0}
 return versao(k)+'|'+a.toString(36)+b.toString(36)
}
// As respostas do rival (zz_claude_aba_1x1.py): #jogo/duelo/CÓDIGO-rival abre a partida dele, já terminada. Só depois que os dois terminam aquele jogo, ou que o desafio acaba, e quem confere isso é o banco.
const RIVAL='-rival',semRival=id=>String(id||'').replace(RIVAL,'');
// O que vem do rival passa por aqui antes de ir para a tela: sai tudo o que poderia virar código.
const limpo=(x,n=0)=>typeof x==='string'?x.replace(/[<>&"'`\\]/g,''):Array.isArray(x)?x.map(y=>limpo(y,n+1)):x&&typeof x==='object'?n>12?null:Object.fromEntries(Object.entries(x).filter(([c])=>!/^(__proto__|constructor|prototype)$/.test(c)).map(([c,y])=>[limpo(c),limpo(y,n+1)])):x;
function doRival(id,i){
 const d=vistos[id],n=d?.jogos?.indexOf(i)??-1,x=ler('respostas-do-rival');
 if(!isHB||!Conta.logado||!d?.lado||!(d.fim||d.lances?.[n]?.eu?.ganhou!=null)||d.modo!==MODO||n<0||!d.semente||x?.id!==id||x.i!==i||!x.estado?.done||(temPeriodo()?!PERIODO.vale(d.periodo):d.periodo))return null;
 set('duelo.'+id+RIVAL+'.'+i,limpo(x.estado));
 return {id:id+RIVAL,ordem:n+1,semente:d.semente,dia:d.dia,vivo:false,rival:1,...(i===1&&chaves[id]?{esc:chaves[id]}:{})}
}
// Abre um jogo do desafio, em qualquer modo. A lista não traz o sorteio: busca antes.
async function ir(id,i,rival){
 if(ocupado)return;ocupado=true;
 try{
  let d=vistos[id];if(!d?.semente||rival)d=lembrar(await Conta.chamar('ver_duelo',{p_id:id}));if(!d){delete vistos[id];return location.hash==='#duelo/'+id?pagina(id):location.hash='duelo/'+id}
  if(rival){const e=await Conta.chamar('ver_respostas',{p_id:id,p_ordem:d.jogos.indexOf(i)+1});if(!e?.done)return toast('As respostas deste jogo não ficaram guardadas.','erro');gravar('respostas-do-rival',{id,i,estado:e})}
  const h='#'+slugs[i]+'/duelo/'+id+(rival?RIVAL:'');rumo(d)?location.href=rumo(d)+h:location.hash===h?route():location.hash=h
 }catch(e){toast(frase(e),'erro')}finally{ocupado=false}
}
function pintarRival(){
 const e=app.querySelector('.summary');if(!duelo?.rival||!e)return;const id=semRival(duelo.id),d=vistos[id],x=d?.lances?.[duelo.ordem-1]?.outro,p=(q,v)=>{const y=e.querySelector(q);if(y)y.textContent=v};
 e.classList.add('do-rival');p('.palavra-fim',x?.ganhou?'Acertou':x?.empate||s?.empate?'Empate':'Errou');p('h2','Respostas de '+(rivalDe(d).nome||'Sem nome'));p('.detalhe',x?.ganhou&&x.ms?'Fez em '+tempo(x.ms)+'.':'Assim ficou a partida.');
 const v=app.querySelector('.crumb a');if(v)v.href='#duelo/'+id
}
function partida(id,i){
 if(String(id).endsWith(RIVAL))return doRival(semRival(id),i);
 const d=vistos[id],n=d?.jogos?.indexOf(i)??-1;if(!isHB||!Conta.logado||!d?.lado||d.modo!==MODO||n<0||!d.semente)return null;
 if(temPeriodo()?!PERIODO.vale(d.periodo):d.periodo)return null;
 const feito=d.lances?.[n]?.eu?.ganhou!=null,guardada=get('duelo.'+id+'.'+i);
 // Ao vivo, só abre o jogo da vez, dentro do tempo dele.
 if(d.limite&&!guardada?.done&&!(feito&&d.lances[n].contra)&&(d.rodada!==n+1||!d.largada||agora(d)>=fimDaRodada(d)))return null;
 // Já jogada em outro aparelho, ou fora do prazo: só a página do duelo sabe contar.
 const contra=d.lances?.[n]?.contra?{lado:d.lado,comeco:(d.lado===1)===(n%2===0)}:null;
 if((feito?!contra:d.fim||venceu(d))&&!guardada?.done)return null;
 return {id,ordem:n+1,semente:d.semente,dia:d.dia,vivo:!!d.limite,...(contra?{contra}:{}),...(i===1&&chaves[id]?{esc:chaves[id]}:{})}
}
function abriu(){
 if(duelo.contra)Contra.ligar();if(s.done)return;if(duelo.vivo){const d=vistos[duelo.id];s.t0=Date.parse(d.largada)-(d.desvio||0);acordada()}s.t0??=Date.now();s.digital??=digital(g).slice(0,40);
 const {id,ordem,contra}=duelo;if(contra)Contra.abriu();
 // Se o prazo acabou, ou se este jogo já foi feito em outro aparelho, a partida não começa.
 Conta.chamar('abrir_lance',{p_id:id,p_ordem:ordem,p_digital:s.digital}).then(()=>Conta.chamar('ver_duelo',{p_id:id})).then(d=>{
  d=lembrar(d);const feito=d?.lances?.[ordem-1]?.eu?.ganhou!=null;if(duelo?.id!==id||duelo.ordem!==ordem||s.done||contra&&feito||!(feito||d.fim||venceu(d)))return;
  location.hash='duelo/'+id;setTimeout(()=>toast(feito?'Você já fez este jogo em outro aparelho.':'O prazo deste duelo acabou.','erro'),300)
 }).catch(()=>{})
}
// O jogo do duelo só abre com os dados dos anos dele. Se a página está com outros, monta, guarda nesta aba e recarrega no mesmo endereço. Devolve true enquanto monta.
let montando='',naoDeu='';
function prepara(id,porTras){
 id=semRival(id);
 const d=vistos[id];if(!temPeriodo()||!d?.lado||d.modo!==MODO||porTras&&(d.fim||venceu(d)||naoDeu===id)||PERIODO.vale(d.periodo))return false;
 if(!porTras){naoDeu='';document.body.dataset.tela='duelo';app.innerHTML='<section class="pagina-duelo"><h1>1 contra 1</h1><p role="status">'+(d.periodo?'Montando os jogos com '+PERIODO.nome(...d.periodo)+'.<span id="montando-1x1"> Leva alguns segundos.</span>':'Abrindo.')+'</p></section>'}
 if(montando===id)return true;montando=id;
 PERIODO.arma(d.periodo,d.periodo?arquivosDe(d.jogos):[],0,(n,t)=>{const e=document.getElementById('montando-1x1');if(e)e.textContent=' '+n+' de '+t+'.'}).then(()=>{if(montando===id)location.reload()},e=>{
  console.warn('período do duelo',e);if(montando!==id)return;montando='';naoDeu=id;
  if(aqui()&&vistos[id].limite)return verDuelo(vistos[id]);
  app.innerHTML='<section class="pagina-duelo"><h1>1 contra 1</h1><p role="alert">Não deu para montar os jogos deste período. Confira a internet e tente de novo.</p><p><button class="primary" onclick="route()">Tentar de novo</button> <a href="#duelo/'+id+'">Ver o duelo</a></p></section>'
 });
 return true
}
// Com os anos do duelo, este jogo não tem montagem possível. É assim nos dois aparelhos: ninguém marca nele, e o duelo segue.
function naoMonta(nome){
 const d=vistos[duelo.id],l=d?.lances?.[duelo.ordem-1];s={seed:0,picks:{},tries:[],done:true,win:false};g=null;
 if(l?.contra){if(l.eu?.ganhou==null)Conta.chamar('fechar_partida',{p_id:duelo.id,p_ordem:duelo.ordem,p_vencedor:0}).then(lembrar).catch(()=>{}).then(()=>duelo?.vivo&&pulso())}
 else if(l?.eu?.ganhou==null){gravar('lances.'+Conta.dono,[...fila(),{p_id:duelo.id,p_ordem:duelo.ordem,p_ganhou:false,p_ms:1000,p_digital:'sem jogo'}]);if(l){l.eu={ganhou:false,ms:1000};lembrar(d)}mandar().then(()=>duelo?.vivo&&pulso())}
 app.innerHTML='<section class="panel falha" role="alert"><h1>'+esc(nome)+'</h1><p>Com '+PERIODO.nome()+', não dá para montar este jogo. Ninguém marca nele: nem você, nem o rival.</p><div class="controls">'+botoesDoFim()+'</div></section>'
}
const fila=()=>ler('lances.'+Conta.dono)||[];
// A partida como ficou, para o rival ver quando o duelo acabar. O banco aceita até 40 mil letras.
const respostas=()=>{try{const t=JSON.stringify(s);return t.length<25000?JSON.parse(t):undefined}catch{}};
function fim(){
 if(duelo.contra){
  const {id,ordem,vivo}=duelo;if(vivo)pintarFim();
  return Contra.acabou().then(r=>{
   const d=lembrar(r||vistos[id]);if(vivo)return pulso();if(k<0||!s?.done||duelo?.id!==id||duelo.ordem!==ordem)return;
   const c=app.querySelector('.summary .controls');if(c)c.innerHTML=botoesDoFim();if(!r)toast('Resultado guardado. Ele sobe quando a internet voltar.')
  })
 }
 const x={p_id:duelo.id,p_ordem:duelo.ordem,p_ganhou:!!s.win,p_ms:Math.max(1000,Math.round(Date.now()-(s.t0||Date.now()))),p_digital:s.digital||''},d=vistos[duelo.id];
 gravar('lances.'+Conta.dono,[...fila(),{...x,estado:respostas()}]);
 if(d?.lances?.[x.p_ordem-1]){d.lances[x.p_ordem-1].eu={ganhou:x.p_ganhou,ms:x.p_ms,empate:!!s.empate};lembrar(d)}
 if(duelo.vivo){pintarFim();return mandar().then(()=>pulso())}
 mandar().then(d=>{
  if(k<0||!s?.done)return;const l=d?.lances?.[x.p_ordem-1],c=(d?.fim||l?.outro?.tem)&&duelo?.id===x.p_id&&duelo.ordem===x.p_ordem&&app.querySelector('.summary .controls');if(c)c.innerHTML=botoesDoFim();const r=d?.lado===1?d.rival:d?.criador;
  toast(!d?'Resultado guardado. Ele sobe quando a internet voltar.':l?.gol==null?'Resultado mandado'+(r?' para '+r.nome:'')+'.':l.gol===d.lado?'Gol seu!':l.gol?'Gol de '+(r?.nome||'seu rival')+'.':'Ninguém marcou.')
 })
}
async function espiar(){
 if(document.hidden||!duelo||duelo.vivo||duelo.rival||duelo.contra||k<0||!s?.done||!Conta.logado||fila().length)return;const {id,ordem}=duelo,l=vistos[id]?.lances?.[ordem-1];if(!vistos[id]?.aceito||l?.outro?.tem||l?.gol!=null)return;
 try{const d=lembrar(await Conta.chamar('ver_duelo',{p_id:id}));if(duelo?.id===id&&duelo.ordem===ordem&&s?.done&&d?.lances?.[ordem-1]?.outro?.tem){const c=app.querySelector('.summary .controls');if(c)c.innerHTML=botoesDoFim();toast(rivalDe(d).nome+' terminou este jogo.')}}catch{}
}
let mandando=null,recusas=0;
const mandar=()=>mandando||=(async()=>{
 let d=null;
 try{for(let l;(l=fila()).length;){const {estado,...x}=l[0];d=lembrar(await Conta.chamar('fechar_lance',x));
  // Primeiro o resultado; depois, as respostas. Se só elas forem recusadas, o resultado já valeu.
  if(estado&&Conta.passo>=8)await Conta.chamar('guardar_respostas',{p_id:x.p_id,p_ordem:x.p_ordem,p_estado:estado}).catch(e=>{if(!e?.code)throw e});
  // O banco só fica sabendo do empate pelas respostas, que sobem depois do resultado.
  if(estado?.empate&&!x.p_ganhou){const l=d?.lances?.[x.p_ordem-1];if(l?.eu){l.eu.empate=true;lembrar(d)}}
  gravar('lances.'+Conta.dono,fila().slice(1));recusas=0}}
 catch(e){d=null;
  // Sem rede, o resultado espera. Recusado pelo banco cinco vezes, sai da fila para não prender os outros.
  if(e?.code&&++recusas>=5){recusas=0;gravar('lances.'+Conta.dono,fila().slice(1))}}
 mandando=null;return d
})();
// No fim da partida: o próximo jogo do duelo, ou a página dele.
function botoesDoFim(){
 if(duelo.rival){setTimeout(pintarRival,0);const id=semRival(duelo.id);return '<a class="primary" href="#duelo/'+id+'">Voltar ao desafio</a>'+(get('duelo.'+id+'.'+k)?.done?'<a href="#'+slugs[k]+'/duelo/'+id+'">Ver as minhas</a>':'')}
 if(duelo.vivo){setTimeout(pintarFim,0);return '<div id="fim-vivo" role="status"></div>'}
 const d=vistos[duelo.id],i=d?.jogos.findIndex((j,n)=>n+1!==duelo.ordem&&(d.lances?.[n]?.contra?d.lances[n].vez==='eu'&&!d.fim:d.lances?.[n]?.eu?.ganhou==null))??-1;
 return (i>=0?'<a class="primary" href="#'+slugs[d.jogos[i]]+'/duelo/'+duelo.id+'">Próximo jogo</a>':'')+'<a class="'+(i>=0?'':'primary')+'" href="#duelo/'+duelo.id+'">Ver o duelo</a>'+(d?.lances?.[duelo.ordem-1]?.outro?.tem?'<a href="#'+slugs[k]+'/duelo/'+duelo.id+RIVAL+'" onclick="event.preventDefault();Duelo.ir(\''+duelo.id+'\','+k+',1)">Ver as respostas de '+nomeDe(rivalDe(d))+'</a>':'')
}

// ---------- telas
const linha=t=>'<p class="erro-duelo" role="alert">'+esc(t)+'</p>',jogoCurto=i=>'<span class="jogo-curto">'+logo(i)+'<b>'+games[i][0]+'</b></span>';
const PLACAR='Cada jogo vale um gol. Se só um acerta, o gol é dele. Se os dois acertam, é do mais rápido.',COMO='<ol class="como-duelo"><li>Escolha um ou mais jogos e mande o link.</li><li>Os dois recebem o mesmo desafio. Dá para jogar ao vivo, com relógio, ou cada um na sua hora, em até 24 horas depois do aceite.</li><li>'+PLACAR+'</li><!--contra--></ol>',como=()=>COMO.replace('<!--contra-->',Conta.passo>=9&&typeof Contra!=='undefined'?'<li>'+CONTRA+'</li><li>Quando os dois terminam um jogo, cada um pode ver as respostas do outro.</li>':'');
function pagina(id,chave){
 if(String(id).endsWith(RIVAL))return location.replace('#duelo/'+semRival(id));
 if(/^[0-9a-f]{12}$/.test(id||''))guardarChave(id,chave);
 const lista=id==='meus';if(lista)id='';naTela=id||'';copiado='';erro='';document.title='1 contra 1 • Resenha FC';
 if(!isHB){app.innerHTML='<section class="panel"><h1>1 contra 1</h1><p>O 1x1 usa a base histórica.</p><p><a class="primary" href="?base=historica#duelo'+(id?'/'+encodeURIComponent(id):'')+'">Abrir com a base histórica</a></p></section>';return}
 if(id){if(!/^[0-9a-f]{12}$/.test(id))return naoAchei();vistos[id]?verDuelo(vistos[id]):carregando();return buscar()}
 if(lista){meus();if(Conta.logado)listar();return}
 entrada();if(Conta.logado){listar();continuarCriando()}
}
const carregando=()=>{app.innerHTML='<section class="pagina-duelo"><h1>1 contra 1</h1><p role="status">Procurando o duelo.</p></section>'};
const naoAchei=()=>{app.innerHTML='<section class="pagina-duelo"><h1>1 contra 1</h1><p role="alert">Este desafio não existe mais, ou o link não chegou inteiro.</p><p><a class="primary" href="#duelo">Criar um duelo</a></p></section>'};
async function buscar(){
 const id=naTela;if(!id)return;
 try{if(Conta.logado&&fila().length)await mandar();const d=lembrar(await Conta.chamar('ver_duelo',{p_id:id}));if(naTela!==id||!aqui())return;erro='';if(!d)return naoAchei();verDuelo(d)}
 catch(e){if(naTela!==id||!aqui())return;erro=frase(e);if(vistos[id])verDuelo(vistos[id]);else app.innerHTML='<section class="pagina-duelo"><h1>1 contra 1</h1>'+linha(erro)+'<p><button class="primary" onclick="Duelo.pagina(\''+id+'\')">Tentar de novo</button></p></section>'}
}
const aqui=()=>/^#duelo(\/|$)/.test(location.hash);
async function listar(){
 try{if(Conta.passo<8&&aqui())await Conta.passoAgora();await Contra.pendentes();const l=await Conta.chamar('meus_duelos');if(!Array.isArray(l))return;const antes=vistos;vistos={};for(const d of l.map(ler1).reverse())vistos[d.id]={...antes[d.id],...d};gravar(caixa(),vistos);erro='';
  // Partidas de duelos que já saíram da lista não ficam no navegador.
  try{for(const c of Object.keys(localStorage)){const m=c.match(/duelo\.([0-9a-f]{12})(?:-rival)?\.\d+$/);if(m&&c.startsWith(prefixo)&&!vistos[m[1]])localStorage.removeItem(c)}}catch{}
 }catch(e){erro=frase(e)}
 lidos=true;pintarAba();if(location.hash==='#duelo/meus')return meus();
 if(location.hash==='#duelo'){const m=document.getElementById('topo-1x1');if(m)m.innerHTML=topoDoHub()}
 else if(k<0&&document.body.dataset.tela==='inicio'){const b=document.querySelector('.ir-ao-duelo');if(b)b.innerHTML='1x1'+aviso()}
}
const situacao=d=>{
 const r=d.lado===1?d.rival:d.criador,n=meusRestantes(d).length,[a,b]=d.gols||[0,0],eu=d.lado===1?a:b,ele=d.lado===1?b:a;
 if(d.fim)return [eu>ele?'ganhou':ele>eu?'perdeu':'igual',eu>ele?'Você venceu':ele>eu?'Você perdeu':'Empate'];
 if(d.limite&&!venceu(d))return d.aceito?['vez','Ao vivo. Entre na sala']:['espera','Ao vivo. Esperando alguém aceitar'];
 if(!d.aceito)return venceu(d)?['igual','O link venceu']:['espera',n?'Mande o link e jogue':'Esperando alguém aceitar'];
 if(venceu(d))return ['igual','Prazo encerrado'];
 return n?['vez',n===1?'Falta 1 jogo seu':'Faltam '+n+' jogos seus']:['espera','Esperando '+(r?r.nome:'o rival')]
};
// ---------- a aba 1x1 (zz_claude_aba_1x1.py): todos os desafios, com o tempo, o que falta e o que o rival já fez
let lidos=false,listado='',voltas=0;
const grupo=d=>d.fim||venceu(d)?'fim':d.aceito&&(d.limite||meusRestantes(d).length)?'vez':'espera';
const resta=d=>{const m=Math.max(1,Math.floor((Date.parse(d.prazo)-Date.now())/6e4)),h=Math.floor(m/60);return h>=48?Math.floor(h/24)+' dias':h?h+' h'+(m%60?' '+m%60+' min':''):m+' min'};
const nomeJogo=(d,i)=>d.modo!==MODO&&i===0?'Grid':d.modo!==MODO&&i===3?'Bingo':games[i]?.[0]||'Jogo novo',faltam=d=>d.jogos.filter((_,i)=>d.lances?.[i]?.eu?.ganhou==null).length,contraAbertas=d=>d.jogos.filter((_,i)=>d.lances?.[i]?.contra&&d.lances[i].eu?.ganhou==null).length;
// O que falta, numa frase. Com partida contra o rival, o que conta é de quem é a vez.
const quantoFalta=(d,rv)=>{const n=meusRestantes(d).length;return !contraAbertas(d)?n?n===1?'Falta 1 jogo seu.':'Faltam '+n+' jogos seus.':'':n?n===1?'Sua vez em 1 jogo.':'Sua vez em '+n+' jogos.':'Vez de '+rv+'.'};
const abas=q=>{const n=Object.values(vistos).filter(d=>d.lado&&grupo(d)!=='fim').length,a=(h,t,x)=>'<a href="'+h+'"'+(x?' aria-current="page"':'')+'>'+t+'</a>';return '<div class="abas-duelo" role="group" aria-label="Páginas do 1x1">'+a('#duelo/meus','Meus desafios'+(n?' <i>'+n+'</i>':''),q)+a('#duelo','Novo desafio',!q)+'</div>'};
const topoDoHub=()=>{const n=vezMinha();return abas(false)+(erro?linha(erro):'')+(n?'<p><a class="tem-vez" href="#duelo/meus">'+(n===1?'Um desafio espera você.':n+' desafios esperam você.')+' Ver</a></p>':'')};
// O que a pessoa pode fazer com o desafio: excluir (ninguém aceitou), sair (já aceito) ou tirar da lista (acabou).
const acaoDe=d=>!d.lado||Conta.passo<8||d.saiu===d.lado&&!d.fim?'':d.fim||venceu(d)?'tirar':d.aceito?'sair':d.lado===1?'excluir':'';
const botaoDe=d=>{const a=acaoDe(d);return a?'<button class="text" id="'+a+'-'+d.id+'" onclick="Duelo.perguntar(\''+d.id+'\',\''+a+'\')">'+{excluir:'Excluir',sair:'Sair do desafio',tirar:'Tirar da lista'}[a]+'</button>':''};
const abertos=new Set,recolhe=(d,t)=>d.jogos.length<=9?t:'<details class="jogos-do-desafio"'+(abertos.has(d.id)?' open':'')+' ontoggle="Duelo.abrirLista(\''+d.id+'\',this.open)"><summary>Ver os '+d.jogos.length+' jogos</summary>'+t+'</details>';
const verMesa=(d,n,t)=>'<button class="ver-respostas" onclick="Duelo.ir(\''+d.id+'\','+d.jogos[n]+')">'+t+'</button>';
const verDele=(d,n)=>d.lances?.[n]?.contra?d.lances[n].eu?.ganhou!=null&&games[d.jogos[n]]?verMesa(d,n,'Ver a partida'):'':d.lances?.[n]?.outro?.tem&&!(d.limite&&!d.fim&&aqui()&&naTela===d.id)?'<button class="ver-respostas" onclick="Duelo.ir(\''+d.id+'\','+d.jogos[n]+',1)">Ver respostas</button>':'';
function cartao(d){
 const g=grupo(d),r=rivalDe(d),tem=d.lado===2?d.criador:d.rival,[a,b]=golsDe(d),n=faltam(d),link=rumo(d)+'#duelo/'+d.id,modo=(MODOS[d.modo]?.[1]||'Outro modo')+(d.periodo?', de '+entre(d.periodo):''),abre=d.jogos.every(i=>games[i]);
 const jogar=i=>'<button class="jogar" onclick="Duelo.ir(\''+d.id+'\','+i+')">'+(d.lances[d.jogos.indexOf(i)]?.eu?'Continuar':'Jogar')+'</button>';
 const estado=g==='fim'?!d.aceito?'Ninguém aceitou a tempo.':d.fim?(a>b?'Você venceu.':b>a?'Você perdeu.':'Empate.')+(d.saiu?d.saiu===d.lado?' Você saiu.':' '+nomeDe(tem)+' saiu.':''):'O tempo acabou.':
  !d.aceito?d.limite?'Ao vivo, com '+d.limite/60+' min por jogo. Falta alguém aceitar.':'Falta alguém aceitar.'+(meusRestantes(d).length?' Você já pode ir jogando.':''):
  d.limite?'Ao vivo, com '+d.limite/60+' min por jogo. '+(n===d.jogos.length?'Ainda não começou.':n===1?'Falta 1 jogo.':'Faltam '+n+' jogos.'):
  n?quantoFalta(d,tem?nomeDe(tem):'o rival'):'Você já fez tudo. Falta '+(tem?nomeDe(tem):'o rival')+'.';
 const feitos=d.jogos.filter((_,i)=>{const o=d.lances?.[i]?.outro;return o&&(o.feito||o.ganhou!=null)}).length;
 return '<li class="desafio '+g+'"><a class="cara-rival" href="'+link+'">'+(tem?svg(tem,'rosto'):'<span class="sem-rival" aria-hidden="true">?</span>')+'<span><b>'+(tem?nomeDe(tem):d.aceito?'O rival saiu do site':'Sem rival ainda')+'</b><small>'+modo+'</small></span>'+(d.aceito?'<strong>'+a+' x '+b+'</strong>':'')+'</a>'+
  '<p class="estado"><b>'+estado+'</b>'+(g==='fim'?'':' <span class="prazo'+(Date.parse(d.prazo)-Date.now()<108e5?' pouco':'')+'">'+(d.aceito?'Acaba em ':'O link vale por mais ')+resta(d)+'</span>')+'</p>'+
  (d.aceito?d.saiu&&d.saiu!==d.lado&&g!=='fim'?'<p>'+nomeDe(tem)+' saiu. O que faltava para '+nomeDe(tem)+' conta como erro.</p>':g==='fim'||d.limite?'':'<p>'+(tem?nomeDe(tem):'O rival')+' já fez '+feitos+' de '+d.jogos.length+'.</p>':'')+
  recolhe(d,'<table><thead><tr><th scope="col">Jogo</th><th scope="col">Você</th><th scope="col">'+(tem?nomeDe(tem):'Rival')+'</th></tr></thead><tbody>'+d.jogos.map((i,x)=>{const l=d.lances?.[x];return '<tr class="'+(l?.gol===d.lado?'gol-meu':l?.gol?'gol-dele':'')+'"><th scope="row"><span class="nome-jogo">'+(games[i]?logo(i):'')+'<span>'+nomeJogo(d,i)+'</span></span></th><td>'+(g!=='fim'&&!d.limite&&abre&&l?.eu?.ganhou==null?l?.contra&&l.vez!=='eu'?verMesa(d,x,'Ver a mesa'):jogar(i):l?.contra&&g!=='fim'&&l.eu?.ganhou==null?'<span class="nada">Falta</span>':celula(l,'eu',d.lado)||(g==='fim'?'<span class="nada">Não fez</span>':'<span class="nada">Falta</span>'))+'</td><td>'+(d.aceito?g==='fim'&&!l?.outro&&!(l?.contra&&l.gol!=null)?'<span class="nada">Não fez</span>':celula(l,'outro',d.lado):'<span class="nada">Ninguém</span>')+verDele(d,x)+'</td></tr>'}).join('')+'</tbody></table>')+
  '<div class="acoes-desafio">'+(g==='fim'?'':!d.aceito?'<button class="primary" onclick="Duelo.mandarLink(\''+d.id+'\')">Mandar o link</button>':d.limite?'<a class="primary" href="'+link+'">Entrar na sala</a>':'')+(g==='fim'&&d.modo===MODO&&abre?'<button class="light" onclick="Duelo.criar(['+d.jogos+'],'+(d.limite||null)+','+JSON.stringify(d.periodo||null)+')">Desafiar de novo</button>':'')+botaoDe(d)+'</div></li>'
}
function meus(){
 if(!Conta.logado)return entrada();
 const l=Object.values(vistos).filter(d=>d.lado),p=d=>Date.parse(d.prazo),de=q=>l.filter(d=>grupo(d)===q).sort((a,b)=>q==='fim'?p(b)-p(a):p(a)-p(b)),parte=(q,t,x='')=>{const y=de(q);return y.length?'<section><div class="cabeca-desafios"><h2>'+t+' <i>'+y.length+'</i></h2>'+x+'</div><ul class="desafios">'+y.map(cartao).join('')+'</ul></section>':''};
 const h='<div class="pagina-duelo hub"><h1>1 contra 1</h1>'+abas(true)+(erro?linha(erro):'')+'<div id="meus-duelos">'+(l.length?parte('vez','Sua vez')+parte('espera','Esperando')+parte('fim','Encerrados',Conta.passo>=8&&de('fim').length>1?'<button class="text" id="limpar" onclick="Duelo.perguntar(\'\',\'limpar\')">Tirar todos da lista</button>':''):lidos||erro?'<div class="cartao-duelo"><h2>Nenhum desafio por aqui</h2><p>Escolha os jogos, mande o link para um amigo e veja quem ganha.</p><p><a class="primary" href="#duelo">Criar desafio</a></p></div>':'<p role="status">Procurando seus desafios.</p>')+'</div></div>';
 if(h===listado&&document.getElementById('meus-duelos'))return;listado=h;const foco=document.activeElement?.id;app.innerHTML=h;if(foco)document.getElementById(foco)?.focus({preventScroll:true})
}
function perguntar(id,a){
 const d=vistos[id],r=d&&(d.lado===2?d.criador:d.rival),rv=r?nomeDe(r):'o rival',nc=d?contraAbertas(d):0,n=d?faltam(d)-nc:0;if(a==='tirar')return larga(id,a);
 const [t,x,s]=a==='excluir'?['Excluir o desafio?','O link para de funcionar.'+(n+nc<d.jogos.length||nc?' O que você já jogou nele some.':'')+' Não dá para desfazer.','Excluir']:
  a==='limpar'?['Tirar os encerrados da lista?','Eles saem só da sua lista. Seus pontos continuam.','Tirar todos']:
  ['Sair do desafio contra '+rv+'?',d.limite?'Cada jogo que '+rv+' não terminou vira gol de '+rv+'. Não dá para voltar.':!n&&!nc?'Você já fez todos os jogos: o placar continua valendo, e o desafio some da sua lista.':(n?n===1?'O jogo que falta para você conta como erro.':'Os '+n+' jogos que faltam para você contam como erro.':'')+(nc?(n?' ':'')+(nc===1?'A partida contra '+rv+' que não acabou vira gol de '+rv+'.':'As '+nc+' partidas contra '+rv+' que não acabaram viram gols de '+rv+'.'):'')+' '+rv[0].toUpperCase()+rv.slice(1)+' continua jogando. Não dá para voltar.','Sair'];
 openBox(t,'<p>'+x+'</p><div class="between"><button class="light" onclick="modal.close()">Voltar</button><button class="primary" onclick="modal.close();Duelo.larga(\''+id+'\',\''+a+'\')">'+s+'</button></div>')
}
async function larga(id,a){
 if(ocupado)return;ocupado=true;
 try{
  // O que foi jogado sem internet conta antes de sair.
  if(fila().length)await mandar();
  const r=await Conta.chamar('largar_duelo',{p_id:id||null,p_acao:a});
  if(r.feito||a==='tirar'||a==='limpar'){
   for(const x of a==='limpar'?Object.keys(vistos).filter(x=>vistos[x].lado&&grupo(vistos[x])==='fim'):[id])delete vistos[x];
   gravar(caixa(),vistos);if(id)gravar('lances.'+Conta.dono,fila().filter(x=>x.p_id!==id));toast({excluir:'Desafio excluído.',sair:'Você saiu do desafio.',tirar:'Saiu da sua lista.',limpar:'Lista limpa.'}[a]);
   if(location.hash==='#duelo/meus'){meus();listar()}else location.hash='duelo/meus'
  }else{if(r.duelo)lembrar(r.duelo);route();toast('Este desafio mudou agora há pouco. Confira e tente de novo.','erro')}
  pintarAba()
 }catch(e){toast(frase(e),'erro')}finally{ocupado=false}
}
// A aba fica no menu de todos os modos: em cima, no computador; embaixo, no celular.
const ABA='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6.500" cy="7" r="3"/><circle cx="17.500" cy="7" r="3"/><path d="M2 20v-3a4 4 0 0 1 4-4h1a4 4 0 0 1 3 1.500M22 20v-3a4 4 0 0 0-4-4h-1a4 4 0 0 0-3 1.500M10 21l4-4m-4 0 4 4"/></svg>';
function pintarAba(){
 let e=document.querySelector('header nav #duelo');
 if(!e){document.querySelector('header nav #estatisticas')?.insertAdjacentHTML('beforebegin','<a id="duelo" href="#duelo/meus">'+ABA+'<span>1x1</span></a>');e=document.querySelector('header nav #duelo');if(!e)return;if(aqui()){e.classList.add('active');e.setAttribute('aria-current','page')}}
 const n=Conta.logado?vezMinha():0;e.setAttribute('aria-label','1x1, meus desafios'+(n?': '+(n===1?'1 espera você':n+' esperam você'):''));e.querySelector('i')?.remove();if(n)e.insertAdjacentHTML('beforeend','<i class="aviso-duelo" aria-hidden="true">'+n+'</i>')
}
function entrada(){
 if(!Conta.logado){app.innerHTML='<div class="pagina-duelo"><h1>1 contra 1</h1><section class="cartao-duelo">'+como()+'<p>Para criar, aceitar e ver os seus desafios, precisa entrar.</p><p><button class="primary" onclick="Conta.entrar();Duelo.entrando()">Entrar com o Google</button></p><p id="entrando" role="status"></p></section></div>';return}
 app.innerHTML='<div class="pagina-duelo hub"><h1>1 contra 1</h1><div id="topo-1x1">'+topoDoHub()+'</div><section class="novo-duelo">'+(Object.values(vistos).some(d=>d.lado)?'<details><summary>Como funciona</summary>'+como()+'</details>':como())+'<div class="quando"><div role="group" aria-label="Quando jogar"><button data-q="0">Cada um na sua hora</button><button data-q="1">Ao vivo, juntos</button></div><div id="tempo-vivo" role="group" aria-label="Tempo de cada jogo"><span>Tempo de cada jogo</span>'+[60,120,180,300].map(t=>'<button data-t="'+t+'">'+t/60+' min</button>').join('')+'</div><p id="explica-quando"></p>'+camposDosAnos()+'</div>'+
 '<div class="escolher-jogos">'+SETORES.map(x=>'<fieldset><legend>'+x.nome+'</legend><div>'+x.l.filter(i=>podem().includes(i)).map(i=>'<button data-j="'+i+'" aria-pressed="'+escolha.includes(i)+'">'+logo(i)+'<span>'+games[i][0]+'</span></button>').join('')+'</div></fieldset>').join('')+'</div>'+
 '<p id="recado-duelo" class="erro-duelo" role="alert" hidden></p><div class="barra-duelo"><span id="conta-escolha" role="status"></span><button class="light" onclick="Duelo.sortear()">Sortear 3</button><button class="primary" id="criar-duelo" onclick="Duelo.criar()">Criar desafio</button></div></section></div>';
 app.querySelector('.escolher-jogos').addEventListener('click',e=>{const b=e.target.closest('[data-j]');if(!b)return;const i=+b.dataset.j;if(escolha.includes(i))escolha=escolha.filter(x=>x!==i);else if(escolha.length>=MAXIMO)return toast('No máximo '+MAXIMO+' jogos por duelo.','erro');else escolha.push(i);marcar()});
 app.querySelector('.quando').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.q)juntos=b.dataset.q==='1';else limite=+b.dataset.t;marcar()});
 marcar()
}
// Os anos do desafio, só nos times. Começa com o período do Jogo livre, se houver um valendo.
let anos=null;
const todosOsAnos=()=>anos[0]===PERIODO.DESDE&&anos[1]===PERIODO.HOJE,anosEscolhidos=()=>temPeriodo()&&anos&&!todosOsAnos()?[...anos]:null,anosTortos=()=>!anosEscolhidos()?'':anos[0]>anos[1]?'O início vem depois do fim. Troque os anos.':anos[1]-anos[0]+1<PERIODO.MINIMO?'Escolha pelo menos '+PERIODO.MINIMO+' anos. Com menos, falta gente para montar os jogos.':'';
function camposDosAnos(){
 if(!temPeriodo())return '';anos??=PERIODO.meu?[PERIODO.meu.ini,PERIODO.meu.fim]:[PERIODO.DESDE,PERIODO.HOJE];
 return '<div id="anos-duelo" role="group" aria-label="Período dos jogos"><span>Período</span>'+['De','a'].map((t,n)=>'<label>'+t+' <select onchange="Duelo.ano('+n+',+this.value)">'+PERIODO.anos().map(y=>'<option'+(y===anos[n]?' selected':'')+'>'+y+'</option>').join('')+'</select></label>').join('')+'</div><p id="explica-anos" role="status"></p>'
}
function ano(n,v){anos[n]=v;recadoDuelo('');marcar()}
function recadoDuelo(t){const r=document.getElementById('recado-duelo');if(r){r.textContent=t;r.hidden=!t}}
function marcar(){
 if(!app.querySelector('.quando'))return;
 {const e=document.getElementById('explica-anos');if(e){const x=anosTortos();e.className=x?'erro-duelo':'';e.textContent=x||(anosEscolhidos()?'Os dois jogam só com '+PERIODO.nome(...anos)+'. Montar os jogos leva alguns segundos.':'Os jogos usam todos os anos, de '+entre(anos)+'.')}}
 app.querySelectorAll('[data-q]').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.q==='1')===juntos));app.querySelectorAll('[data-t]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.t===limite));
 document.getElementById('tempo-vivo').hidden=!juntos;document.getElementById('explica-quando').textContent=juntos?'Os dois ficam com a tela aberta. O mesmo jogo começa na mesma hora nos dois celulares, com relógio.':'Cada um joga quando puder, em até 24 horas depois do aceite.';
 app.querySelectorAll('[data-j]').forEach(b=>b.setAttribute('aria-pressed',escolha.includes(+b.dataset.j)));
 const n=escolha.length,c=document.getElementById('conta-escolha');if(!c)return;c.textContent=n===1?'1 jogo':n+' jogos';document.getElementById('criar-duelo').disabled=!n||ocupado||!!anosTortos()
}
function sortear(){const l=[...podem()];escolha=Array.from({length:3},()=>l.splice(Math.floor(Math.random()*l.length),1)[0]);marcar();app.querySelector('[data-j="'+escolha[0]+'"]')?.scrollIntoView({block:'center',behavior:'smooth'})}
// Alguns jogos só mostram que não fecham na hora do sorteio ou de desenhar. Confere com os anos já carregados, sem abrir a partida.
const PENDENTE='resenha.1x1.criar';let saindo=false;
async function fechaJogo(i){
 if(i>=8||novoEm(i))await Novos.preparar(i);const fora=[k,mode,key,nv,s,g];
 try{return PERIODO.tenta(()=>{k=i;mode='treino';key='prova.'+i;nv=novoEm(k);if(nv&&!Novos.abrir(true))return false;const t=Date.now();for(let n=0;n<4&&(n<1||Date.now()-t<600);n++){s={v:versao(k),seed:1+Math.floor(Math.random()*1900000),picks:{},tries:[],off:0,errors:0};g=nv?Novos.sortear(s.seed):puzzle(k,s.seed);if(!g||g.falta)return false;if(nv){Novos.iniciar();Novos.tela()}}return true})}
 finally{[k,mode,key,nv,s,g]=fora;Novos.parar()}
}
// O desafio que estava sendo criado quando a página recarregou com os anos dele.
function continuarCriando(){let x=null;try{x=JSON.parse(sessionStorage.getItem(PENDENTE));sessionStorage.removeItem(PENDENTE)}catch{}if(!x||!temPeriodo()||!Conta.logado)return;const [j,t,p]=x;escolha=[...j];juntos=!!t;limite=t||limite;anos=[...p];entrada();criar(j,t,p)}
async function criar(jogos=escolha,t=juntos?limite:null,per=anosEscolhidos()){
 if(ocupado||!jogos.length)return;ocupado=true;if(aqui())marcar();recadoDuelo('');
 try{
  // Monta antes de criar: se algum jogo não fecha com esses anos, avisa quem está escolhendo.
  if(per){
   if(Conta.passo<7&&!(await Conta.passoAgora()>=7))throw {periodo:1};
   const c=document.getElementById('conta-escolha');if(c)c.textContent='Montando os jogos de '+entre(per)+'…';
   const andamento=(n,t)=>{const c=document.getElementById('conta-escolha');if(c)c.textContent='Montando os jogos de '+entre(per)+': '+n+' de '+t+'…'};let ruins=[];
   if(!PERIODO.vale(per)){
    ruins=await PERIODO.arma(per,arquivosDe(jogos),12000,andamento).catch(e=>{console.warn('período do duelo',e);return null});
    if(!ruins)return toast('Não deu para montar os jogos desses anos. Tente de novo.','erro');
    // Os dados estão prontos: recarrega com eles e continua em pagina().
    if(!jogos.some(i=>arquivosDe([i]).some(x=>ruins.includes(x)))){sessionStorage.setItem(PENDENTE,JSON.stringify([jogos,t,per]));if(location.hash!=='#duelo')history.replaceState(null,'','#duelo');saindo=true;return location.reload()}
   }
   const fora=[];for(const i of jogos){if(arquivosDe([i]).some(x=>ruins.includes(x))){fora.push(i);continue}if(!PERIODO.vale(per))continue;if(c)c.textContent='Conferindo os jogos: '+(jogos.indexOf(i)+1)+' de '+jogos.length+'…';await new Promise(r=>setTimeout(r,20));if(!await fechaJogo(i))fora.push(i)}
   if(fora.length){const n=fora.map(i=>games[i][0]),m='De '+entre(per)+' não dá para montar '+(n.length>1?n.slice(0,-1).join(', ')+' e '+n.at(-1):n[0])+'. ';escolha=jogos.filter(i=>!fora.includes(i));
    if(location.hash==='#duelo'){entrada();recadoDuelo(m+(escolha.length?'Tirei da lista: confira e crie de novo, ou aumente o período.':'Escolha outro jogo ou aumente o período.'))}return toast(m,'erro')}
  }
  // Nos jogos do Seu Zé, contra o rival. Se o banco ainda não tem o passo 9, fica como era: cada um contra o Seu Zé.
  const contra=typeof Contra!=='undefined'&&jogos.some(Contra.vale)&&(Conta.passo>=9||await Conta.passoAgora().catch(()=>0)>=9);
  const id=await Conta.chamar('criar_duelo',{p_jogos:jogos.map(j=>codigo(per)+MODO*100+j),...(t?{p_limite:t}:{}),...(contra?{p_contra:true}:{})});lembrar(await Conta.chamar('ver_duelo',{p_id:id}));escolha=[];location.hash='duelo/'+id}
 catch(e){toast(jogos.length>9&&/jogos inv/.test(e.message)?'O banco ainda aceita só 9 jogos por desafio. Escolha até 9.':frase(e),'erro')}finally{if(!saindo){ocupado=false;if(location.hash==='#duelo')marcar()}}
}
const endereco=id=>location.origin+location.pathname.replace(/index\.html$/,'')+'#duelo/'+id+(chaveDoDuelo(id)?'/'+chaveDoDuelo(id):'');
const convite=d=>{const n=d.jogos.map(i=>games[i][0]),t=n.length>3?n.length+' jogos':n.length>1?n.slice(0,-1).join(', ')+' e '+n.at(-1):n[0];return 'Te desafio no Resenha FC'+(MODO>1?' do '+MODOS[MODO][1]:MODO?' Europeu':'')+(d.periodo?', de '+entre(d.periodo):'')+(d.limite?', ao vivo':'')+': '+t+'. '+(d.limite?'Bora agora?':'Aceita?')};
async function mandarLink(id){
 const d=vistos[id],url=endereco(id);
 if(navigator.share&&matchMedia('(pointer:coarse)').matches)try{return await navigator.share({title:'Resenha FC',text:convite(d),url})}catch(e){if(e.name==='AbortError')return}
 open('https://wa.me/?text='+encodeURIComponent(convite(d)+' '+url),'_blank','noopener')
}
async function copiar(id){const c=document.getElementById('link-duelo');try{await navigator.clipboard.writeText(endereco(id));copiado='Link copiado.'}catch{c?.select();copiado='Selecione o link e copie.'}const r=document.getElementById('recado-link');if(r)r.textContent=copiado}
async function aceitar(id){
 if(ocupado)return;ocupado=true;try{const d=lembrar(await Conta.chamar('aceitar_duelo',{p_id:id}));if(!d)delete vistos[id];if(naTela===id)d?verDuelo(d):naoAchei()}catch(e){erro=frase(e);if(naTela===id)verDuelo(vistos[id])}ocupado=false
}
const celula=(l,q,lado)=>{
 if(l?.contra){const o=q==='eu'?'outro':'eu',v=l.gol!=null?l.gol?(l.gol===lado?'eu':'outro'):'nada':l[q]?.ganhou?q:l[o]?.ganhou?o:l[q]?.ganhou===false&&l[o]?.ganhou===false?'nada':'';return v==='nada'&&l[q]?.ganhou==null&&l[o]?.ganhou==null?'<span class="nada">Não fez</span>':v?'<span class="'+(v===q?'certo':v===o?'errado':'nada')+'"><b>'+(v===q?'Ganhou':v===o?'Perdeu':'Empate')+'</b></span>':q==='eu'?'':'<span class="nada">'+(l.vez==='eu'?'Esperando você':'Na vez')+'</span>'}
 const x=l?.[q];return !x?'<span class="nada">'+(q==='eu'?'':'Ainda não')+'</span>':x.ganhou==null?'<span class="nada">'+(q==='eu'?'Começou':x.feito?'Já jogou':'Jogando')+'</span>':'<span class="'+(x.ganhou?'certo':x.empate?'nada':'errado')+'"><b>'+(x.ganhou?'Acertou':x.empate?'Empate':'Errou')+'</b>'+(x.ganhou&&x.ms?'<small>'+tempo(x.ms)+'</small>':'')+'</span>'};
const placaDosAnos=d=>d.periodo?'<p class="anos-do-duelo">Só com '+(temPeriodo()?PERIODO.nome(...d.periodo):'os anos de '+entre(d.periodo))+'</p>':'';
const peDoDuelo=d=>'<p class="pe-duelo"><a href="#duelo/meus">Meus desafios</a>'+botaoDe(d)+'</p>';
let ultimo='';
function verDuelo(d){
 // O link é de outro modo: abre lá, com os jogos e os jogadores certos.
 if(rumo(d))return location.replace(rumo(d)+'#duelo/'+d.id);
 // O link traz um jogo que este app ainda não tem: ele está desatualizado.
 if(d.modo!==MODO||d.jogos.some(i=>!games[i])){app.innerHTML='<section class="pagina-duelo"><h1>1 contra 1</h1><p role="alert">Este duelo tem um jogo novo, e o seu app está desatualizado.</p><p><button class="primary" onclick="location.reload()">Atualizar</button></p></section>';return}
 // Ao vivo, os jogos ficam prontos antes da largada.
 if(d.limite&&d.lado&&!prepara(d.id,true)&&d.periodo&&!d.fim&&naoDeu!==d.id&&!adiantado.has(d.id)&&temPeriodo()){adiantado.add(d.id);for(const i of d.jogos)if(i>=8||novoEm(i))Novos.preparar(i)}
 const x=JSON.stringify([d,erro,Conta.dono,Conta.passo,Math.floor(Date.now()/6e4)]);if(x===ultimo&&document.querySelector('.pagina-duelo.um'))return;ultimo=x;
 const parado=venceu(d),eu=d.lado===2?d.rival:d.criador,outro=d.lado===2?d.criador:d.rival,[ga,gb]=d.gols||[0,0],meus=d.lado===2?gb:ga,dele=d.lado===2?ga:gb,foco=document.activeElement?.id;
 let topo,corpo='';
 if(!d.lado){
  topo='<div class="campo-duelo"><div>'+svg(d.criador)+'<b>'+nomeDe(d.criador)+'</b><small>'+Boneco.NIVEIS[Boneco.nivelDe(Number(d.criador?.total)||0)][0]+'</small></div><div class="placar-duelo">x</div><div><span class="sem-rival">?</span><b>'+(d.aceito?'Outra pessoa':'Você')+'</b></div></div>';
  corpo=d.aceito?'<p>Este duelo já tem os dois jogadores.</p><p><a class="primary" href="#duelo">Criar o meu</a></p>':parado?'<p>Este desafio venceu. Peça outro link.</p>':'<h2>'+nomeDe(d.criador)+' te desafiou'+(d.jogos.length>1?' em '+d.jogos.length+' jogos':'')+'</h2>'+placaDosAnos(d)+(Conta.logado?'<p><button class="primary" onclick="Duelo.aceitar(\''+d.id+'\')">Aceitar o desafio</button></p>':'<p><button class="primary" onclick="Conta.entrar();Duelo.entrando()">Entrar com o Google para aceitar</button></p><p id="entrando" role="status"></p>')+'<p>'+(d.limite?'É ao vivo: os dois jogam ao mesmo tempo, com '+d.limite/60+' min para cada jogo. Aceite só quando puder jogar agora. ':'Os dois recebem o mesmo desafio, e você tem 24 horas depois de aceitar. ')+PLACAR+(temContra(d)?' '+CONTRA:'')+'</p><ul class="jogos-do-duelo so-nomes">'+d.jogos.map(i=>'<li>'+jogoCurto(i)+'</li>').join('')+'</ul>'
 }else{
  topo='<div class="campo-duelo"><div>'+svg(eu)+'<b>'+nomeDe(eu)+'</b></div><div class="placar-duelo">'+(d.aceito?meus+' x '+dele:'x')+'</div><div>'+(outro?svg(outro)+'<b>'+nomeDe(outro)+'</b>':'<span class="sem-rival">?</span><b>'+(d.aceito?'Saiu':'Rival')+'</b>')+'</div></div>';
   if(d.limite&&!d.fim&&!parado&&d.aceito)return sala(d,topo);
  const n=meusRestantes(d).length,rv=outro?nomeDe(outro):'o rival';
  corpo='<h2 class="situacao">'+(d.fim?meus>dele?'Você venceu o duelo!':dele>meus?rv+' venceu o duelo.':'Empate.':!d.aceito?parado?'Ninguém aceitou a tempo.':'Falta alguém aceitar.':quantoFalta(d,rv)||'Você já jogou tudo. Agora é com '+rv+'.')+'</h2>'+placaDosAnos(d)+(d.saiu?'<p>'+(d.saiu===d.lado?'Você saiu deste desafio.':rv+' saiu do desafio.')+(d.limite?' Cada jogo que '+(d.saiu===d.lado?rv+' não terminou virou gol de '+rv:'você não terminou virou gol seu')+'.':' O que faltava para '+(d.saiu===d.lado?'você':rv)+' conta como erro'+(temContra(d)?', e as partidas contra o rival que não tinham acabado viraram gol de '+(d.saiu===d.lado?rv:'quem ficou'):'')+'.')+'</p>':'')+'<p>'+(d.fim?meus>dele?'Você ganha 50 pontos, em até 5 duelos por dia.':'':parado?'':d.aceito?'Acaba em '+falta(d)+'. Jogo que alguém não jogar conta como erro.'+(contraAbertas(d)?' Partida contra o rival que ficar no meio é gol de quem estava esperando.':''):d.limite?'É ao vivo, com '+d.limite/60+' min para cada jogo. Deixe esta tela aberta: quando o rival aceitar, ela avisa.':'O link vale por '+falta(d)+'. Você já pode ir jogando.')+'</p>'+
  (!d.aceito&&!parado?'<div class="mandar-link"><label for="link-duelo">Mande este link para o rival</label><input id="link-duelo" readonly value="'+esc(endereco(d.id))+'" onfocus="this.select()"><div><button class="primary" onclick="Duelo.mandarLink(\''+d.id+'\')">Mandar no WhatsApp</button><button class="light" onclick="Duelo.copiar(\''+d.id+'\')">Copiar</button></div><p id="recado-link" role="status">'+copiado+'</p></div>':'')+
  '<ul class="jogos-do-duelo">'+d.jogos.map((i,n)=>{const l=d.lances?.[n],pode=!d.limite&&!d.fim&&!parado&&l?.eu?.ganhou==null,cl=l?.gol===d.lado?'gol-meu':l?.gol?'gol-dele':'';return '<li class="'+cl+'"><div class="meu">'+(pode?'<a class="'+(l?.contra&&l.vez!=='eu'?'ver-respostas':'primary')+'" href="#'+slugs[i]+'/duelo/'+d.id+'">'+(l?.contra&&l.vez!=='eu'?'Ver a mesa':l?.eu?'Continuar':'Jogar')+'</a>':celula(l,'eu',d.lado)||'')+((d.fim||l?.outro?.tem)&&!l?.contra&&l?.eu?.ganhou!=null&&get('duelo.'+d.id+'.'+i)?.done?'<a class="ver-respostas" href="#'+slugs[i]+'/duelo/'+d.id+'">Ver as suas</a>':'')+'</div>'+jogoCurto(i)+'<div class="dele">'+(l?.contra&&!d.aceito?'':celula(l,'outro',d.lado))+verDele(d,n)+'</div>'+(l?.diferente?'<p>O site mudou entre um e outro, e os desafios saíram diferentes. Este jogo não vale gol.</p>':'')+'</li>'}).join('')+'</ul>'+
  (faltam(d)>contraAbertas(d)&&!d.limite&&!d.fim&&!parado?'<p class="relogio-corre">O relógio começa quando você abre o jogo e não para.</p>':'')+
  (d.fim||parado?'<p><button class="primary" onclick="Duelo.criar(['+d.jogos+'],'+(d.limite||null)+','+JSON.stringify(d.periodo||null)+')">Desafiar de novo nos mesmos jogos</button></p>':'')
 }
 app.innerHTML='<div class="pagina-duelo um"><h1>1 contra 1</h1>'+topo+(erro?linha(erro):'')+'<section class="cartao-duelo">'+corpo+'</section>'+peDoDuelo(d)+'</div>';
 if(foco)document.getElementById(foco)?.focus({preventScroll:true})
}
// ---------- ao vivo (pedido do Marcos, 24/12/2026). O banco dá a largada e guarda a hora dela; os dois celulares perguntam a cada segundo e meio.
const adiantado=new Set();
const agora=d=>Date.now()+(d.desvio||0),contraNaRodada=d=>!!d.lances?.[d.rodada-1]?.contra,fimDaRodada=d=>Date.parse(d.largada)+(contraNaRodada(d)?d.tempo||900:d.limite)*1000,relogio=ms=>{const t=Math.max(0,Math.ceil(ms/1000));return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')};
const rivalDe=d=>(d.lado===2?d.criador:d.rival)||{nome:'Rival'},golsDe=d=>{const [a,b]=d.gols||[0,0];return d.lado===2?[b,a]:[a,b]};
// O duelo ao vivo que está na tela: a sala ou uma partida dele.
const emCena=()=>duelo?.vivo?duelo.id:naTela&&aqui()&&vistos[naTela]?.limite&&vistos[naTela].modo===MODO&&vistos[naTela].lado&&!vistos[naTela].fim&&!venceu(vistos[naTela])?naTela:'';
let batendo=false,mudos=0,melhor={},prontos={},seguinte=null,cortina=null,luz=null;
// A tela não apaga enquanto a pessoa espera ou joga ao vivo.
const acordada=async()=>{if(luz&&!luz.released||!navigator.wakeLock)return;try{luz=await navigator.wakeLock.request('screen')}catch{}};
async function pulso(){
 const id=emCena();if(!id||batendo||document.hidden||!Conta.logado)return;batendo=true;
 try{
  if(fila().length)await mandar();
  const a=Date.now(),d=await Conta.chamar('sala_duelo',{p_id:id,p_pronto:prontos[id]||0,p_leve:!!vistos[id]?.rival}),b=Date.now();
  if(d){
   // A diferença entre os relógios sai da resposta que voltou mais depressa.
   if(d.agora&&(!melhor[id]||b-a<=melhor[id].ida))melhor[id]={ida:b-a,desvio:Math.round(Date.parse(d.agora)-(a+b)/2)};
   const chegou=!vistos[id]?.aceito&&d.aceito;d.desvio=melhor[id]?.desvio||0;mudos=0;lembrar(d);if(chegou)navigator.vibrate?.(200);if(emCena()===id||d.fim)reagir(vistos[id])
  }
 }catch{mudos++;pintarFim();pintarSelo()}
 batendo=false
}
const feitoPorMim=(d,r)=>d.lances?.[r-1]?.eu?.ganhou!=null||!!get('duelo.'+d.id+'.'+d.jogos[r-1])?.done;
function reagir(d){
 if(d.fim&&d.saiu){
  if(cortina){cortina.remove();cortina=null;app.inert=false}
  if(duelo?.id===d.id&&duelo.vivo&&!s?.done){modal.close();setTimeout(()=>toast(rivalDe(d).nome+' saiu do desafio.'),300);return location.hash='duelo/'+d.id}
 }
 const naPartida=duelo?.id===d.id&&duelo.ordem===d.rodada&&k>=0;
 if(d.rodada>0&&!d.fim&&!naPartida&&!feitoPorMim(d,d.rodada)&&agora(d)<fimDaRodada(d))return largar_(d);
 if(duelo?.vivo){pintarSelo();pintarFim()}else if(naTela===d.id&&aqui())verDuelo(d)
}
// A cortina: os dois veem a contagem e o jogo só abre na hora marcada. Nenhum relógio do jogo corre por baixo dela.
function largar_(d){
 if(cortina)return;const i=d.jogos[d.rodada-1],r=rivalDe(d),abre=()=>{cortina?.remove();cortina=null;app.inert=false;location.hash=slugs[i]+'/duelo/'+d.id};
 if(i>=8||novoEm(i,undefined)||i===0||i===3||i===5||i===4)Novos.preparar(i);
 if(agora(d)>=Date.parse(d.largada))return abre();
 modal.close();app.inert=true;navigator.vibrate?.(100);
 cortina=document.createElement('div');cortina.className='cortina-duelo';cortina.setAttribute('role','alert');
 cortina.innerHTML='<div>'+logo(i)+'<b>'+games[i][0]+'</b><p>Jogo '+d.rodada+' de '+d.jogos.length+', contra '+nomeDe(r)+'. '+(contraNaRodada(d)?i===27?'A mesma cartela para os dois.':'30 segundos por jogada.':d.limite/60+' min no relógio.')+'</p><strong></strong></div>';document.body.append(cortina);
 const conta=()=>{if(!cortina)return;const f=Date.parse(d.largada)-agora(vistos[d.id]);if(f<=0)return abre();cortina.querySelector('strong').textContent=Math.ceil(f/1000);setTimeout(conta,Math.min(100,f))};conta()
}
// Cinco vezes por segundo: o relógio da partida e o tempo esgotado.
function tique(){
 if(!duelo?.vivo||k<0||!s||s.espera)return;const d=vistos[duelo.id];if(!d?.largada||d.rodada!==duelo.ordem&&!s.done)return;
 pintarSelo();
 if(!s.done&&agora(d)>=fimDaRodada(d)){
  modal.close();if(duelo.contra)return Contra.estourou();
  // Quem já tinha vencido e seguia jogando fica com a vitória.
  if(nv&&Novos.fimAntes()){s.parou=1;return finish(true)}
  s.estourou=1;s.desistiu=1;finish(false)
 }else if(s.done&&seguinte&&document.getElementById('conta-vivo'))document.getElementById('conta-vivo').textContent=Math.max(0,Math.ceil((seguinte.hora-Date.now())/1000))
 if(s.done&&seguinte&&Date.now()>=seguinte.hora)pronto(seguinte.id,seguinte.r)
}
const comoVaiORival=d=>{const x=d.do_outro;if(duelo?.contra&&!s?.done)return d.sumiu>10?['sumiu','sem sinal']:['joga',Contra.vez()==='ele'?'na vez':'esperando'];return x?x.ganhou?['certo','acertou em '+tempo(x.ms)]:x.empate?['joga','empatou']:['errado','errou']:d.sumiu>10?['sumiu','sem sinal']:['joga','jogando']};
function selo(){return duelo.vivo?'<span class="selo-vivo"><b id="relogio-vivo" role="timer" aria-label="Tempo"></b><span id="rival-vivo"></span></span>':'<b class="selo-duelo">1x1</b>'}
function pintarSelo(){
 const r=document.getElementById('relogio-vivo');if(!r)return;const d=vistos[duelo.id],rj=duelo.contra?Contra.resta():null,f=rj??fimDaRodada(d)-agora(d),t=duelo.contra&&rj==null?'1x1':relogio(f);if(r.textContent!==t)r.textContent=t;r.classList.toggle('acabando',f<15000);
 const e=document.getElementById('rival-vivo'),[cl,x]=mudos>2?['sumiu','você está sem internet']:comoVaiORival(d),n=nomeDe(rivalDe(d))+': '+x;if(e.dataset.x!==n){e.dataset.x=n;e.className=cl;e.title=rivalDe(d).nome+': '+x;e.innerHTML=svg(rivalDe(d),'rosto')+'<em>'+n+'</em>'}
}
function pintarFim(){
 const e=document.getElementById('fim-vivo');if(!e||!s?.done||!duelo?.vivo)return;const d=vistos[duelo.id],r=duelo.ordem,rv=nomeDe(rivalDe(d)),[a,b]=golsDe(d),l=d.lances?.[r-1],fechou=d.rodada>r||d.rodada===r&&d.fechada&&l?.eu?.ganhou!=null&&l?.gol!=null||d.fim;let h;
 if(!fechou){const x=comoVaiORival(d);h='<p>'+(mudos>2?'Sem internet. O resultado sobe quando ela voltar.':d.do_outro||duelo.contra?'Fechando o placar.':x[0]==='sumiu'?rv+' está sem sinal. O tempo dele continua correndo.':'Esperando '+rv+' terminar.')+'</p>'}
 else{
  const gol=l?.gol===d.lado?'Gol seu!':l?.gol?'Gol de '+rv+'.':'Ninguém marcou.';h='<p><b>'+gol+'</b> <span class="placar-vivo">'+a+' x '+b+'</span></p>';
  if(d.fim)h+='<a class="primary" href="#duelo/'+d.id+'">Ver o placar final</a>'+(l?.outro?.tem?'<a href="#'+slugs[k]+'/duelo/'+d.id+RIVAL+'" onclick="event.preventDefault();Duelo.ir(\''+d.id+'\','+k+',1)">Ver as respostas de '+rv+'</a>':'');
  else if((prontos[d.id]||0)>r)h+='<p>'+(d.sumiu>10?rv+' está sem sinal.':'Esperando '+rv+'.')+'</p>'+(d.sumiu>60?'<button class="light" onclick="Duelo.encerrar(\''+d.id+'\')">Encerrar o duelo</button>':'');
  else{if(seguinte?.id!==d.id||seguinte.r!==r+1)seguinte={id:d.id,r:r+1,hora:Date.now()+9000};h+='<button class="primary" onclick="Duelo.pronto(\''+d.id+'\','+(r+1)+')">Próximo jogo em <span id="conta-vivo">'+Math.max(0,Math.ceil((seguinte.hora-Date.now())/1000))+'</span></button>'}
 }
 const y=h.replace(/(id="conta-vivo">)\d+/,'$1');if(e.dataset.x!==y){e.dataset.x=y;e.innerHTML=h}
}
function pronto(id,r){prontos[id]=r;seguinte=null;acordada();if(duelo?.vivo)pintarFim();else if(vistos[id])verDuelo(vistos[id]);pulso()}
async function encerrar(id){try{lembrar(await Conta.chamar('encerrar_duelo',{p_id:id}));location.hash==='#duelo/'+id?verDuelo(vistos[id]):location.hash='duelo/'+id}catch(e){toast(frase(e),'erro')}}
// A sala: quem está, quem já disse que pode ir, e o placar até aqui.
function sala(d,topo){
 const rv=nomeDe(rivalDe(d)),r=d.rodada||0,eu=(prontos[d.id]||0)>r,fora=d.sumiu==null||d.sumiu>10,jogados=d.lances?.filter(l=>l.eu?.ganhou!=null).length||0;
 const x=placaDosAnos(d)+'<h2 class="situacao">'+(eu?fora?rv+' não está na sala.':'Esperando '+rv+' ficar pronto.':fora?rv+' ainda não está na sala.':d.pronto_outro?rv+' está pronto. Só falta você.':rv+' está na sala.')+'</h2><p>'+(r?'Já '+(jogados===1?'foi 1 jogo':'foram '+jogados+' jogos')+' de '+d.jogos.length+'. ':'')+'São '+d.limite/60+' min para cada jogo'+(temContra(d)?', e 30 segundos por jogada nas partidas contra '+rv:'')+'. Quando os dois estiverem prontos, a contagem começa.</p>'+
  (naoDeu===d.id?'<p role="alert">Não deu para montar os jogos deste período neste aparelho.</p>':'')+'<p>'+(montando===d.id?'<button class="primary" disabled>Montando os jogos</button>':naoDeu===d.id?'<button class="primary" onclick="Duelo.denovo(\''+d.id+'\')">Montar de novo</button>':eu?'<button class="primary" disabled>Você está pronto</button>':'<button class="primary" id="estou-pronto" onclick="Duelo.pronto(\''+d.id+'\','+(r+1)+')">Estou pronto</button>')+(d.sumiu>60?' <button class="light" onclick="Duelo.encerrar(\''+d.id+'\')">Encerrar o duelo</button>':'')+'</p>'+
  '<ul class="jogos-do-duelo">'+d.jogos.map((i,n)=>{const l=d.lances?.[n],cl=l?.gol===d.lado?'gol-meu':l?.gol?'gol-dele':'';return '<li class="'+cl+'"><div class="meu">'+(l?.eu?.ganhou!=null?celula(l,'eu',d.lado):'')+'</div>'+jogoCurto(i)+'<div class="dele">'+(l?.outro?.ganhou!=null?celula(l,'outro',d.lado):'')+'</div></li>'}).join('')+'</ul>';
 const foco=document.activeElement?.id;app.innerHTML='<div class="pagina-duelo um"><h1>1 contra 1 ao vivo</h1>'+topo+'<section class="cartao-duelo">'+x+'</section>'+peDoDuelo(d)+'</div>';if(foco)document.getElementById(foco)?.focus({preventScroll:true});acordada()
}
// O aviso da conta (sem internet, Google desligado) aparece aqui também.
function entrando(){const t=setInterval(()=>{const e=document.getElementById('entrando');if(!e||!aqui())return clearInterval(t);e.textContent=Conta.estado},300)}
function chegou(){vistos=abrirCaixa();ultimo='';listado='';pintarAba();if(Conta.logado&&fila().length)mandar();if(aqui()&&isHB)pagina(location.hash.slice(1).split('/')[1]);else if(Conta.logado)listar()}
function iniciar(){
 pintarAba();
 // A lista aberta: o tempo anda a cada quinze segundos, e o banco responde a cada trinta.
 setInterval(()=>{if(document.hidden||location.hash!=='#duelo/meus'||modal.open||ocupado||!Conta.logado)return;++voltas%2?meus():listar()},15000);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&location.hash==='#duelo/meus'&&Conta.logado)listar()});
 addEventListener('online',()=>{if(Conta.logado&&fila().length)mandar()});
 const olhar=()=>{if(!document.hidden&&/^#duelo\/./.test(location.hash)&&vistos[naTela]&&!vistos[naTela].fim&&!emCena()&&!modal.open)buscar()};
 setInterval(olhar,12000);setInterval(espiar,12000);setInterval(pulso,1500);setInterval(tique,200);document.addEventListener('visibilitychange',olhar);
 addEventListener('hashchange',()=>{if(!aqui()&&!/\/duelo\//.test(location.hash))montando='';if(!aqui()){naTela='';ultimo='';if(document.title.startsWith('1 contra'))document.title=TITULO}})
}
pintarAba();
return {abrirLista:(id,a)=>{a?abertos.add(id):abertos.delete(id)},ir,perguntar,larga,meus,modo:MODO,prepara,naoMonta,ano,denovo(id){naoDeu='';ultimo='';verDuelo(vistos[id])},selo,pronto,encerrar,partida,abriu,fim,botoesDoFim,pagina,sortear,criar,aceitar,mandarLink,copiar,entrando,chegou,iniciar,aviso,_:{digital,mandar,fila,get vistos(){return vistos}}}
})();
