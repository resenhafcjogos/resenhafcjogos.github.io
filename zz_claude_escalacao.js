// Escalação (pedido do Marcos, 26/12/2026): período de um ano a outro no treino, partidas novas num arquivo à parte e a chave da partida no link do 1x1.
// As 310 escalações do jogos-dados.js não mudam de lugar: os dias fixados, as Conexões, as partidas salvas e os duelos antigos contam com a ordem delas.
// As novas ficam no zz_claude_escalacoes_extra.js, que só é baixado quando a Escalação abre.
// NOVAS é escrita pelo zz_claude_gerar_escalacoes_extra.py: quantas escalações, de quantas partidas, e as competições e fontes delas.
const NOVAS={"n":1300,"jogos":1009,"copas":["cdb","lib","sul","bra","pau","car","rsp","mun"],"fontes":["Súmula da CBF","RSSSF Brasil","DataFlu","A Nação","Mundo Botafogo","API-Football (soccer-dataset)","Planeta Flamengo"]};
const Escala=(()=>{
const ARQUIVO=window.ARQUIVO_ESCALACOES_EXTRA||'zz_claude_escalacoes_extra.js';
const temExtras=()=>typeof ESCALACOES_EXTRA!=='undefined';
let faltou=false,pedido=null,todas=null,porMarca=null,aviso='';
// Marca curta e fixa de cada partida: sai da chave (competição, data, fase e time), e não da posição na lista.
function marca(e){
 const t=chaveJogo(e);let a=0x811c9dc5,b=0x1000193;
 for(let i=0;i<t.length;i++){a=Math.imul(a^t.charCodeAt(i),16777619)>>>0;b=Math.imul(b+t.charCodeAt(i),2654435761)>>>0}
 return a.toString(36).padStart(7,'0')+(b%1296).toString(36).padStart(2,'0')
}
const lista=()=>todas??=[...JOGOS_ESC,...(temExtras()?ESCALACOES_EXTRA:[])];
const achar=m=>(porMarca??=new Map(lista().map(e=>[marca(e),e]))).get(m)||null;
const baixar=()=>temExtras()?Promise.resolve():pedido??=new Promise((ok,ruim)=>{
 const t=document.createElement('script');t.src=ARQUIVO;t.onload=()=>temExtras()?ok():ruim();t.onerror=()=>{t.remove();ruim()};document.head.append(t)
}).then(()=>{faltou=false;todas=porMarca=null;esquecerNomes()},()=>{pedido=null;throw 0});

// ---------- abrir a partida. Quem precisa das novas espera o arquivo; se ele não vier, o treino segue com as outras.
function precisa(st){
 if(temExtras())return false;
 if(duelo)return duelo.dia>=NOVOS_DESDE||!!duelo.esc&&!achar(duelo.esc);
 return mode==='dia'?Date.parse(key.slice(0,10))/864e5>=NOVOS_DESDE:!faltou||!!st?.esc&&!achar(st.esc)
}
function erro(titulo,texto,botoes){app.innerHTML='<section class="panel falha" role="alert"><h1>'+titulo+'</h1><p>'+texto+'</p>'+botoes+'</section>';return false}
function abrir(fresh){
 const st=fresh?null:partida(key,1);
 if(precisa(st)){
  const minha=key;s={seed:0,picks:{},tries:[],espera:1};g=null;
  app.innerHTML='<section class="panel"><h1>Escalação</h1><p role="status">Carregando as partidas…</p></section>';
  const aqui=()=>k===1&&key===minha&&s?.espera;
  baixar().then(()=>{if(aqui())start(fresh)},()=>{
   if(!aqui())return;
   if(mode==='treino'&&!duelo&&!(st?.esc&&!achar(st.esc))){faltou=true;return start(fresh)}
   erro('As partidas não chegaram','Confira a internet e tente de novo. Seu progresso continua guardado.','<button class="primary" onclick="start('+(fresh?'true':'')+')">Tentar de novo</button>')
  });
  return false
 }
 if(duelo?.esc&&!st&&!achar(duelo.esc))return erro('Partida nova demais para este site','Seu rival recebeu uma escalação que esta versão ainda não tem.','<button class="primary" onclick="location.reload()">Atualizar</button>');
 return true
}
// Partida nova: no treino, sorteia dentro do período; no 1x1, vale a chave que veio no link e, sem ela, o número do duelo, como sempre.
function novo(){
 if(duelo)s.esc=marca(duelo.esc&&achar(duelo.esc)||doDuelo(duelo.semente,duelo.dia));else if(mode==='treino')s.esc=marca(sortear())
}
const jogo=()=>s.esc?achar(s.esc):null;
const doDuelo=(semente,dia)=>dia>=NOVOS_DESDE?lista()[daVez(lista().length,semente,4111)]:sorteioClassico(1,semente);

// ---------- período
const anos=()=>[...new Set(lista().map(e=>e.y))].sort((a,b)=>a-b);
function periodo(){
 const a=anos(),p=get('esc.periodo')||{},vale=(x,padrao)=>Number.isInteger(x)&&x>=a[0]&&x<=a.at(-1)?x:padrao;
 const de=vale(p.de,a[0]),ate=vale(p.ate,a.at(-1));return de<=ate?{de,ate}:{de:ate,ate:de}
}
const noPeriodo=({de,ate})=>lista().filter(e=>e.y>=de&&e.y<=ate);
const quando=({de,ate})=>de===ate?'de '+de:'de '+de+' a '+ate;
const quantas=(n,p)=>fmt(n)+(n===1?' escalação ':' escalações ')+quando(p);
// Ninguém volta antes de o período inteiro passar. As vistas valem por partida: trocar o período não apaga o que já saiu.
function sortear(){
 const p=periodo(),l=noPeriodo(p),guardadas=get('esc.vistas'),v=new Set(Array.isArray(guardadas)?guardadas:[]);let faltam=l.filter(e=>!v.has(marca(e)));aviso='';
 if(!faltam.length){
  const ultima=[...v].at(-1);l.forEach(e=>v.delete(marca(e)));faltam=l.length>1?l.filter(e=>marca(e)!==ultima):l;
  aviso=l.length===1?'Só há 1 escalação '+quando(p)+', e ela se repete.':'Você passou por todas as '+quantas(l.length,p)+'. Começou de novo, embaralhado.'
 }
 const e=faltam[Math.floor(Math.random()*faltam.length)],m=marca(e);v.delete(m);v.add(m);set('esc.vistas',[...v]);return e
}
const poucas=n=>n>2?'':n===1?'Só esta, e ela se repete':'São poucas e vão se repetir';
const conta=p=>{const n=noPeriodo(p).length;return '<b>'+quantas(n,p)+'</b>'+(poucas(n)?'<small>'+poucas(n)+'</small>':'')};
function mudar(qual,valor){
 const p=periodo();p[qual]=+valor;if(p.de>p.ate)p[qual==='de'?'ate':'de']=+valor;
 set('esc.periodo',p);$('#esc-de').value=p.de;$('#esc-ate').value=p.ate;$('#esc-conta').innerHTML=conta(p);
 const n=noPeriodo(p).length;toast(quantas(n,p)+'.'+(poucas(n)?' '+poucas(n)+'.':'')+(s?.done?'':' Vale na próxima partida.'))
}
// A linha do período, embaixo do nome do jogo. No dia, só a frase; no 1x1, nada: os dois recebem a mesma partida.
function faixa(){
 if(duelo)return '';
 if(mode==='dia')return s.done?'':'<p class="esc-dia">Hoje a escalação é igual para todos, sem período.</p>';
 const p=periodo(),op=v=>anos().map(a=>'<option'+(a===v?' selected':'')+'>'+a+'</option>').join(''),campo=(id,nome,v)=>'<label for="esc-'+id+'">'+nome+'<select id="esc-'+id+'" aria-label="'+nome+'" onchange="Escala.mudar(\''+id+'\',this.value)">'+op(v)+'</select></label>';
 return '<div class="esc-periodo" role="group" aria-label="Período das próximas escalações">'+campo('de','De',p.de)+campo('ate','Até',p.ate)+'<span id="esc-conta">'+conta(p)+'</span></div>'
}
// Depois de a tela montar: avisa que o período acabou e recomeçou.
function avisar(){if(aviso){const t=aviso;aviso='';toast(t)}}
return {marca,lista,achar,baixar,abrir,novo,jogo,doDuelo,periodo,noPeriodo,sortear,mudar,faixa,avisar}
})();
