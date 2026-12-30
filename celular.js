/* A navegação das partidas continua em site.js. Este arquivo acrescenta os controles do app. */
(() => {
 'use strict';
 const barra=document.querySelector('header .nav'), nav=barra.querySelector('nav');
 const standalone=matchMedia('(display-mode: standalone)');
 const noApp=()=>standalone.matches||navigator.standalone===true;
 const ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 const desenho=d=>'<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+d+'</svg>';
 const busca=desenho('<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>');
 const baixar=desenho('<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>');
 const celular=desenho('<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>');
 const inicio=desenho('<path d="M3 6h18v13H3zM12 6v13M3 10h3v5H3m18-5h-3v5h3"/><circle cx="12" cy="12.5" r="3"/>');
 const grafico=desenho('<path d="M4 3v17h17M9 16V9m5 7V4m5 12v-5"/>');
 const livros=desenho('<path d="M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14"/>');
 nav.querySelector('#estatisticas').insertAdjacentHTML('afterbegin',grafico);
 nav.querySelector('#acervo').insertAdjacentHTML('afterbegin',livros);
 nav.insertAdjacentHTML('afterbegin','<a id="inicio" class="so-movel" href="#inicio">'+inicio+'Jogos</a><button id="buscar-jogo" type="button" class="so-movel" aria-haspopup="dialog">'+busca+'Buscar</button>');
 barra.insertAdjacentHTML('beforeend','<button id="instalar" type="button" aria-haspopup="dialog"></button>');
 const botao=document.getElementById('instalar');
 const pop=document.createElement('dialog');
 pop.id='app-opcoes';pop.setAttribute('aria-labelledby','titulo-app');document.body.append(pop);
 function abrir(titulo,conteudo){
  pop.innerHTML='<div class="app-topo"><h2 id="titulo-app">'+titulo+'</h2><button aria-label="Fechar" type="button">'+desenho('<path d="m6 6 12 12M18 6 6 18"/>')+'</button></div>'+conteudo;
  pop.querySelector('button').onclick=()=>pop.close();
  if(!pop.open)pop.showModal();
  pop.scrollTop=0;
 }
 pop.addEventListener('click',e=>{
  if(e.target===pop){const b=pop.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)pop.close()}
 });
 const normal=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
 document.getElementById('buscar-jogo').onclick=()=>{
  if(!window.sitePronto)return;
  abrir('Buscar jogo','<label class="pesquisa-app">'+busca+'<input type="search" autocomplete="off" aria-label="Nome do jogo" placeholder="Buscar entre '+(slugs.length-JOGOS_FORA.size)+' jogos"></label><small id="achados" role="status"></small><div id="lista-app"></div>');
  const input=pop.querySelector('input'),lista=pop.querySelector('#lista-app');
  function filtrar(){
   const termos=normal(input.value).split(' ');
   const ids=games.map((_,i)=>i).filter(i=>!JOGOS_FORA.has(i)&&termos.every(t=>normal(games[i][0]+' '+slugs[i]).includes(t)));
   const treino=aba==='treino'||!isHB;
   pop.querySelector('#achados').textContent=ids.length?(ids.length===1?'1 jogo':ids.length+' jogos')+' · '+(treino?'Jogo livre':'Diário'):'Nenhum jogo encontrado. Tente outro nome.';
   lista.innerHTML=ids.map(i=>'<a href="#'+slugs[i]+'/'+(foraDoDia(i)||treino?'treino':'dia')+'">'+logo(i)+'<span>'+games[i][0]+'</span>'+desenho('<path d="m9 5 7 7-7 7"/>')+'</a>').join('');
   lista.scrollTop=0;
  }
  input.oninput=filtrar;
  input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();lista.querySelector('a')?.click()}};
  filtrar();input.focus();
 };
 function pagina(){
  if(pop.open)pop.close();
  const nome=location.hash.slice(1).split('/')[0]||'inicio';
  nav.querySelectorAll('a').forEach(a=>{if(a.id===nome)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 }
 pagina();addEventListener('hashchange',pagina);
 let convite=null,pronto=false,atualizacao=false,falhou=false,instalado=noApp(),registro=null,buscando='',ultima=0;
 const suportado='serviceWorker'in navigator && isSecureContext && /^https?:$/.test(location.protocol);
 function atualizar(){
  const online=navigator.onLine;
  const label=!online?'Sem internet':atualizacao?'Atualizar':instalado?'Meu app':'Instalar';
  botao.innerHTML=(!online||instalado||atualizacao?celular:baixar)+label;
  botao.setAttribute('aria-label',label==='Instalar'?'Instalar Resenha FC':label==='Atualizar'?'Atualizar o site: há uma versão nova':label);
  botao.classList.toggle('tem-nova',online&&atualizacao);
  const status=pop.querySelector('#estado-app');
  if(!status)return;
  const buscar=pop.querySelector('#buscar-atualizacao');buscar.hidden=!suportado;buscar.disabled=!!buscando||!online;buscar.textContent=atualizacao?'Atualizar agora':buscando||'Buscar atualização';
  status.textContent=atualizacao?'Há uma versão nova.':
    pronto?'Os jogos do modo Brasil abrem sem internet. As imagens, só as que já apareceram aqui ou as que você baixou.':
    !suportado?'Para instalar e jogar offline, abra o site publicado com HTTPS.':
    falhou?'Não foi possível preparar os jogos. Verifique a conexão e recarregue a página.':
    'Preparando os jogos para uso offline. Mantenha a conexão até terminar.';
  pop.querySelector('#instalar-direto').hidden=!convite||instalado;
  pop.querySelector('#instrucoes').hidden=!!convite||instalado;
 }
 // A barra do Atualizar (28/12/2026). O desenho está no index.html, porque ela continua depois de recarregar. Baixar vai até 90%; abrir a página, o resto. Versão que já chegou começa em 0%, só com a parte de abrir.
 let recebido={lidos:0,total:0},quieto=0,seguir=null;
 if(suportado)navigator.serviceWorker.addEventListener('message',e=>{if(e.data?.tipo==='baixando'){recebido=e.data;quieto=0;seguir?.()}});
 const barraNova=(p,t)=>window.barraDeAtualizar?.(p,t);
 function trocar(de){
  try{sessionStorage.setItem('resenha.atualizando',JSON.stringify({t:Date.now(),de,n:document.querySelectorAll('script[src]').length}))}catch{}
  barraNova(de,'Abrindo a versão nova');
  // Um instante para a barra aparecer antes de a página recarregar.
  setTimeout(()=>location.reload(),80)
 }
 // O botão do app (24/12/2026): procura, baixa e troca, sem fechar nada.
 const responder=t=>{const r=pop.querySelector('#resposta-app');if(r)r.textContent=t};
 async function procurar(){
  if(atualizacao)return trocar(0);
  if(buscando)return;
  buscando='Procurando';responder('');atualizar();
  try{
   const reg=registro||await navigator.serviceWorker.getRegistration();if(!reg)throw new Error('sem registro');
   await reg.update();ultima=Date.now();
   const sw=reg.installing||reg.waiting;
   if(!sw){buscando='';atualizar();return responder('Você já está com a versão mais nova.')}
   buscando='Baixando';atualizar();quieto=0;
   seguir=()=>barraNova(recebido.total?90*Math.min(1,recebido.lidos/recebido.total):0,'Baixando a versão nova');seguir();
   let parado;
   try{await new Promise((ok,ruim)=>{
    const ver=()=>sw.state==='activated'?ok():sw.state==='redundant'&&ruim(new Error('não baixou'));sw.addEventListener('statechange',ver);ver();
    // Sem internet, ou 40 segundos sem chegar nada: a barra sai e a pessoa volta ao site. Conta de segundo em segundo, para o tempo com a tela apagada não valer.
    parado=setInterval(()=>{if(!navigator.onLine||++quieto>40)ruim(new Error('parou'))},1000)
   })}finally{clearInterval(parado);seguir=null}
   trocar(90);
  }catch{barraNova(null);buscando='';atualizar();responder('Não deu para baixar. Confira a internet e tente de novo.')}
 }
 // A versão que está rodando nesta tela é a que estava guardada quando a página abriu. Outra pode ter chegado depois, por trás.
 const guardada=async()=>{try{return (await caches.keys()).find(x=>x.includes(':app-'))?.split(':app-')[1].slice(0,4)||''}catch{return ''}},rodando=guardada();
 async function mostrarVersao(){const v=await rodando||await guardada(),e=pop.querySelector('#versao-app');if(v&&e)e.textContent='Versão '+v+(atualizacao?'. Já chegou outra: toque em Atualizar agora':'')}
 botao.onclick=()=>{
  // As partidas estão guardadas a cada jogada: recarregar não perde nada.
  if(atualizacao&&navigator.onLine){botao.disabled=true;return trocar(0)}
  const instrucoes=ios?'No Safari, toque em <b>Compartilhar</b>, depois em <b>Adicionar à Tela de Início</b>. Ative <b>Abrir como App da Web</b>, se aparecer, e toque em <b>Adicionar</b>.':
   'No Chrome, abra o menu <b>⋮</b> e procure <b>Adicionar à tela inicial</b> ou <b>Instalar aplicativo</b>. Se já instalou, abra pelo ícone do Resenha FC.';
  abrir(instalado?'Meu aplicativo':'Instalar Resenha FC','<div class="app-conteudo"><div class="app-identidade"><img src="app-192.png" width="64" height="64" alt=""><div><b>Resenha FC</b><span>Futebol brasileiro</span><small id="versao-app"></small></div></div><p id="instrucoes">'+instrucoes+'</p><button type="button" class="primary" id="instalar-direto" hidden>Instalar aplicativo</button><button type="button" class="light" id="buscar-atualizacao">Buscar atualização</button><p id="resposta-app" role="status"></p><p id="estado-app"></p><div id="offline-app"></div><p>Seu progresso fica salvo neste navegador ou aplicativo, neste aparelho.</p></div>');
  atualizar();
  pop.querySelector('#buscar-atualizacao').onclick=procurar;mostrarVersao();window.Offline?.painel(pop.querySelector('#offline-app'),noApp());
  pop.querySelector('#instalar-direto').onclick=async()=>{
   const acao=convite;if(!acao)return;
   convite=null;
   try{await acao.prompt();await acao.userChoice}catch{ /* Instruções manuais continuam disponíveis. */ }
   atualizar();
  };
 };
 addEventListener('beforeinstallprompt',e=>{e.preventDefault();convite=e;atualizar()});
 addEventListener('appinstalled',()=>{instalado=true;convite=null;pop.close();atualizar()});
 addEventListener('online',atualizar);addEventListener('offline',atualizar);
 atualizar();
 if(suportado){
  navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).then(reg=>{
   // Só é atualização quando já havia uma versão cuidando desta página.
   const havia=!!navigator.serviceWorker.controller;
   function observar(){
    const sw=reg.installing;if(!sw)return;
    sw.addEventListener('statechange',()=>{
     if(sw.state==='redundant'&&!reg.active)falhou=true;
     if(sw.state==='activated'&&havia)atualizacao=true;
     atualizar();
    });
   }
   observar();reg.addEventListener('updatefound',observar);registro=reg;ultima=Date.now();
   // No celular o app fica aberto por trás: ao voltar, procura versão nova. Se ela já chegou e ninguém está jogando, troca.
   document.addEventListener('visibilitychange',()=>{
    if(document.hidden)return;
    if(atualizacao&&typeof k!=='undefined'&&k<0&&/^(#inicio)?$/.test(location.hash)&&!pop.open&&!document.getElementById('modal').open)return location.reload();
    if(Date.now()-ultima>3e5&&navigator.onLine){ultima=Date.now();reg.update().catch(()=>{})}
   });
   navigator.serviceWorker.ready.then(()=>{pronto=true;atualizar()});
  }).catch(()=>{falhou=true;atualizar()});
 }
 // A altura visível muda quando o teclado ocupa parte da tela, sem redimensionar o tabuleiro.
 const raiz=document.documentElement, vv=window.visualViewport;
 let quadro;
 function ajustar(){
  const h=window.innerHeight,w=window.innerWidth;
  const toque=matchMedia('(pointer:coarse)').matches;
  const paisagem=w>h&&h<520&&toque;
  const base=paisagem?(w>760?510:555):w<346?610:555;
  const escala=toque&&h<base?Math.max(.57,h/base):1;
  raiz.style.setProperty('--ajuste',escala);
  raiz.style.setProperty('--altura-partida',(h/escala).toFixed(2)+'px');
  cancelAnimationFrame(quadro);
  quadro=requestAnimationFrame(()=>{
   if(toque&&typeof acomodar==='function')document.querySelectorAll('.match .nome-band').forEach(acomodar);
  });
  teclado();
 }
 function teclado(){
  const altura=vv?.height||innerHeight;
  raiz.style.setProperty('--visivel',altura+'px');
  const campo=document.querySelector('#query:focus');
  const aberto=campo&&altura<innerHeight-80&&vv?.scale<1.1;
  raiz.classList.toggle('editando-acervo',!!document.querySelector('[data-tela=acervo] input:focus')&&altura<innerHeight-80);
  raiz.classList.toggle('com-teclado',!!aberto);
  if(aberto){
   const b=campo.getBoundingClientRect();
   raiz.style.setProperty('--limite-lista',Math.max(72,(altura+(vv.offsetTop||0)-b.bottom-14)/Number(raiz.style.getPropertyValue('--ajuste')||1))+'px');
  }
 }
 addEventListener('resize',ajustar);vv?.addEventListener('resize',teclado);vv?.addEventListener('scroll',teclado);
 document.addEventListener('focusin',teclado);document.addEventListener('focusout',()=>requestAnimationFrame(teclado));
 ajustar();
})();
