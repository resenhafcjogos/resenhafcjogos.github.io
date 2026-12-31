// Duelo Lado B, Vale a Posição, Duelo dos Dez, Termômetro e Quente contra o Zé (índices 49 a 53), sempre no fim da lista, para nenhum índice antigo mudar.
// Regras, sorteio, metas e textos são os de zz_claude_prototipos_5\zz_claude_escolhidos. O motor (motores-escolhidos.js) e os dados só baixam quando um deles abre; os jogos dos dez mais não baixam as carreiras.
// Aqui ficam a tela e a partida. Cada tela devolve duas partes: a barra de cima e a cena. O estilo está no zz_claude_escolhidos.css, e toda classe começa por es-.
(()=>{
const {plural,botao,espera,redesenhar,salva,terminar,seuZe,cadaUm}=Novos.pecas;
let M=null,D=null;const montadas={};
// A base volta ao formato do protótipo: [id, nome, ano, posição, nota da carreira, fama, passagens, clubes em dúvida, outros nomes, fonte].
function base(carreiras){
 const N=window.DADOS_NOVOS,g=N['escolhidos-nomes'].gente,C=carreiras&&N['escolhidos-carreiras'];
 return montadas[carreiras?'cheia':'leve']??=carreiras?{nb:C.nb,clubes:C.clubes,crit:C.crit,gente:g.map((p,i)=>[p[0],p[1],p[2],p[3],p[4],p[5],C.carreiras[i][0],C.carreiras[i][1],p[6],p[7]]),duv:N['escolhidos-duvidas']?.duv||{},fatos:N['escolhidos-fatos']?.fatos||[],antes:N['escolhidos-fatos']?.antes}:{listas:N['escolhidos-listas'].listas,gente:g.map(p=>[p[0],p[1],p[2],p[3],p[4],p[5],[],[],p[6],p[7]])}
}
// No dia, o número é o do protótipo. O treino usa números fora da faixa do calendário: nunca repete o desafio de um dia.
// Dois toques seguidos no nome da busca: o segundo cai no que ficou embaixo da lista. Ele não pode gastar dica, "Por quê?", decidir a rodada, pular o resultado nem abrir ficha. No teclado (detail 0) não há esse engano.
let dito=-1e4;
const semToqueDuplo=o=>{
 const p=o.palpite;o.palpite=function(i){dito=performance.now();return p.call(this,i)};
 for(const a of ['dica','dizer','virar','dobrar','seguir','ficha','ligados'])if(o[a]){const f=o[a];o[a]=function(v){if(window.event?.type==='click'&&event.detail&&performance.now()-dito<400)return;return f.call(this,v)}}
 return o
};
const COM_BUSCA=/^(termometro|quente-contra-o-ze)$/;
const jogo=(id,carreiras,f,o)=>semToqueDuplo(Object.assign({quase:()=>false,unidade:0,medida:' pontos',teclado:'No teclado: digite três letras, setas para escolher, Enter para confirmar.'},o,{id,versao:1,classe:'es-jogo es-'+id,arquivos:['escolhidos-nomes',carreiras?'escolhidos-carreiras':'escolhidos-listas','motores-escolhidos',...(id==='duelo-lado-b'||COM_BUSCA.test(id)?['duelo-mais']:[]),...(id==='termometro'||id==='quente-contra-o-ze'?['escolhidos-duvidas','escolhidos-fatos']:[]),...(COM_BUSCA.test(id)?['termometro-historia']:[])],
 sortear(n){M=window.DADOS_NOVOS['motores-escolhidos'];D=base(carreiras);const q=mode==='dia'?n:n+1e5,r={...f(q),n:q};if(id==='duelo-lado-b'||COM_BUSCA.test(id)&&maisAberto())D=comMais(D);return r},
 acha,ficha,
 depois(){cadaUm('[data-ze]',c=>seuZe(c,c.dataset.ze));if(!s.done)o.depois?.call(this)}
}));

// ---------- o que os cinco usam
const POSICAO={gol:'Goleiro',zag:'Zagueiro',lat:'Lateral',mei:'Meio-campo',ata:'Atacante'};
const G=i=>D.gente[i],norm=t=>M.norm(t).replace(/ /g,'');
// Quem foi unido a outra ficha na base continua com o número antigo no sorteio; a foto, a idade e a ficha saem pelo número de hoje.
const hoje=id=>(typeof UNIDOS==='undefined'?0:UNIDOS[id])||id;
// Os quatro de antes de 1990 (número negativo) não têm ficha na base: sem idade, porque ela não diz nem se estão vivos.
const idade=p=>p[0]>0&&p[2]?idadeDe(hoje(p[0]),p[2]):'';
const iguais=(()=>{const c=new WeakMap();return p=>{let m=c.get(D);if(!m){c.set(D,m=new Map());D.gente.forEach(x=>{const n=M.norm(x[1]);m.set(n,(m.get(n)||0)+1)})}return m.get(M.norm(p[1]))>1}})();
const nomeP=i=>{const p=G(i),a=iguais(p)&&idade(p);return esc(p[1])+(a?' <small class="es-ano">('+a+')</small>':'')},soNome=i=>{const p=G(i),a=iguais(p)&&idade(p);return p[1]+(a?' ('+a+')':'')};
const btFicha=i=>'<button class="es-nome" data-a="ficha" data-v="'+i+'">'+nomeP(i)+'</button>';
// Durante a partida, só o rosto: a camisa entrega o clube. Depois da resposta, a foto aberta.
const rosto=i=>fotoMais(i,'jogo')||foto(G(i)[0],'jogo','h'),busto=i=>fotoMais(i,'aberta')||foto(G(i)[0],'aberta','h');
const NO_SITE={'Nacional do Uruguai':'Nacional (Uruguai)'},brasao=n=>'<span class="so-escudo" aria-hidden="true">'+clubeComEscudo(NO_SITE[n]||n,'')+'</span>';
const marcas=(...l)=>'<div class="es-marcas">'+l.map(([r,v,c])=>'<span>'+r+' '+placa(v,c||'')+'</span>').join('')+'</div>';
const chao=(h,c='')=>'<div class="es-chao'+(c?' '+c:'')+'">'+h+'</div>';
const vidas=n=>'<span class="es-vidas" role="img" aria-label="'+plural(n,'erro','erros')+' de 3">Erros '+[0,1,2].map(i=>placa(i<n?'✕':'',i<n?'es-verm':'es-vazia')).join('')+'</span>';
const barra=(m,extra='')=>m.replace(/<\/div>$/,extra+'</div>');
const ze=(t,humor='normal')=>'<div class="ze"><canvas width="48" height="48" data-ze="'+humor+'" aria-hidden="true"></canvas><p class="balao-ze" role="status">'+t+'</p></div>';
const fino=()=>matchMedia('(pointer:fine)').matches,focar=()=>{const c=$('#query');c&&!c.disabled&&fino()&&c.focus({preventScroll:true})};
// Com o mouse ou o teclado, o cursor volta para o campo. No toque, o teclado do celular se recolhe para mostrar o tabuleiro.
const jogada=foco=>{if(!foco&&!fino())document.activeElement?.blur?.();salva(foco||(fino()?'#query':undefined))};
const limpa=()=>{const c=$('#query');if(c){c.value='';mostrarLista('');focar()}};
const campo=(titulo,dica,extra='',trava)=>{const h=campoPalpite(titulo,dica,extra);return trava?h.replace('<input ','<input disabled '):h};
// Busca do protótipo, com a cara da busca do site. Cada linha é um jogador: homônimos ficam separados, porque a resposta é de uma pessoa.
// Nome de duas letras, como Jô, aparece quando está escrito inteiro. São 20 linhas e, depois delas, quem tem exatamente o nome digitado: sem isso, um Bruno e um Daniel pouco conhecidos nunca apareciam.
function acha(t){
 const q=norm(t),l=q.length===2?D.gente.map((p,i)=>i).filter(i=>norm(G(i)[1])===q).sort((a,b)=>G(b)[5]-G(a)[5]):M.buscar(D,t,999).filter((i,k)=>k<20||norm(G(i)[1])===q),nomes=l.map(i=>M.norm(G(i)[1]));
 // Sem posição no Duelo Lado B: há pedido de goleiro.
 mostrarLista(l.map((i,k)=>{const p=G(i),xara=nomes.indexOf(nomes[k])!==nomes.lastIndexOf(nomes[k]);return '<button class="row" data-a="palpite" data-v="'+i+'">'+'<div class="pessoa">'+rosto(i)+'<div>'+'<b>'+esc(p[1])+'</b><small>'+esc([xara&&p[8]&&p[8].split(' | ')[0],this.id!=='duelo-lado-b'&&POSICAO[p[3]],idade(p)].filter(Boolean).join(', '))+'</small></div></div></button>'}).join('')||(q.length>2?'<p>Ninguém com esse nome na base.</p>':''))
}
// Quem não entra no sorteio, mas pode ser resposta (30/12/2026): o resto da base e os nomes do duelo-mais.js. O sorteio, o desafio do dia e o 1x1 não usam esta lista.
// Vale no Duelo Lado B, no Termômetro e no Quente contra o Zé.
// O resto da base fica no índice 100000 + número; os nomes à mão, no 200000 + ordem, ou no próprio índice, quando já estavam na lista sem carreira.
const maior=new WeakMap();
function comMais(B){
 const X=window.DADOS_NOVOS?.['duelo-mais'];if(!X)return B;let r=maior.get(B);if(r)return r;
 const gente=B.gente.slice(),sim=new Map();
 X.gente.forEach((x,k)=>{const i=x.i??200000+k;gente[i]=[-900000-k,x.n,x.ano,x.pos,'A',x.fama,x.pass.filter(p=>p[0]>=0),[],x.outros,x.fonte,x.sel];sim.set(i,{x,s:new Set(x.sim)})});
 if(X.pais&&typeof HB!=='undefined'&&HB.jogadores){
  const tem=new Set(B.gente.map(p=>hoje(p[0]))),pais={},copa=new Set(X.copa),semPais=new Set(X.semPais.split(' '));for(const c in X.pais)for(const k of X.pais[c].split(' '))pais[k]=c;
  for(const p of HB.jogadores){
   if(p[0]<=0||tem.has(p[0]))continue;let g12=0,vago=0;const s=new Set(),pass=[];
   for(const [h,a,b,j] of p[9]){const k=HB.clubes[h][0],d=X.grande[k];if(d!==undefined){pass.push([d,a,b]);if(d<12)g12+=j||0}if(pais[k])s.add(pais[k]);if(semPais.has(k))vago=1}
   if(copa.has(p[0]))s.add('copa');if(p[5]==='gol')s.add('goleiro');if(new Set(p[9].map(x=>x[0])).size>11)s.add('rodado');
   gente[100000+p[0]]=[p[0],p[1],p[4],p[5],p[6],X.fama[p[0]]??Math.round(1.6*g12)+10,pass,(p[8]||[]).map(h=>X.grande[HB.clubes[h]?.[0]]).filter(d=>d!==undefined),[p[2],...(p[3]||[])].filter(Boolean).join(' | '),p[11]||0];
   sim.set(100000+p[0],{s,vago,p})
  }
 }
 maior.set(B,r={...B,gente,mais:sim,puro:B});return r
}
// Uma resposta de fora do sorteio é julgada pelos mesmos pedidos: o motor os monta para uma lista só dele (doze cópias, o mínimo de um pedido), uma vez com o que a base prova e outra com o que ela não nega.
const sozinhos=new Map();
function comEle(i){
 let r=sozinhos.get(i);if(r)return r;const {x,s,vago}=D.mais.get(i),B=D.puro,p=G(i),todos=[...Array(12).keys()],clubes=[...Array(22).keys()];
 // País e posição a base sabe dizer que não. Prêmio, título, seleção, venda e número de clubes, só confirma: sem prova, não vale ponto nem conta como erro.
 const nega=id=>/^p_/.test(id)?!vago&&p[4]<='B':/^n_/.test(id)?!!x?.sel:id==='goleiro'&&!!p[3];
 const monta=pode=>{const q=p.slice();q[5]=999;q[4]='A';q[7]=[];if(pode)q[6]=p[4]>'B'?clubes.map(c=>[c,0,0]):[...p[6],...p[7].map(c=>[c,0,0])];
  return new Set(M.pedidos({...B,gente:todos.map(()=>q),crit:B.crit.map(c=>{const k=c.slice();k[4]=s.has(c[0])||pode&&!nega(c[0])?todos:[];k[5]=[];return k})}).map(y=>y.t))};
 r={sim:monta(0),pode:monta(1)};sozinhos.set(i,r);return r
}
const deFora=i=>!!D.mais?.has(i);
const julgaB=(q,i)=>{if(!deFora(i))return G(i)[0]<0?'talvez':M.julga(q,i);const r=comEle(i);return r.sim.has(q.t)?'sim':r.pode.has(q.t)?'talvez':'nao'};
const nivelB=(q,i)=>{if(!deFora(i))return M.nivel(q,i);if(!comEle(i).sim.has(q.t))return null;const f=G(i)[5],a=q.v.filter(j=>D.puro.gente[j][5]>=f).length;return M.NIVEIS.findIndex(x=>(a+.5)/(q.v.length+1)<x[0])};
const fotoMais=(i,modo)=>{const f=D?.mais?.get(i)?.x?.foto;if(!f)return '';const [h,...c]=f.q,[x,y,l]=modo==='jogo'?c.slice(3):rostoPerto([0,h,...c],c.slice(3)),p=n=>+(n/l*100).toFixed(1)+'%';return '<i class="retrato tem '+(modo==='jogo'?'so-rosto':'')+'"><img alt="" loading="lazy" decoding="async" draggable="false" src="fotos/'+f.a+'" style="width:'+p(1000)+';height:'+p(h)+';left:'+p(-x)+';top:'+p(-y)+'" onerror="semFoto(this)"></i>'};
function fichaMais(i){
 const {x}=D.mais.get(i),f=x.foto,c=f&&f.c;openBox(esc(x.n),(f?'<div class="ficha-topo">'+fotoMais(i,'aberta').replace('retrato tem','retrato tem grande')+'<div><p>'+(POSICAO[x.pos]||'')+'</p><small class="credito-foto">Foto: '+(c[4]?esc(c[4])+' · ':'')+(c[1]?link(c[1],c[0]):esc(c[0]))+(c[2]?' · '+(c[3]?link(c[3],c[2]):esc(c[2])):'')+'</small></div></div>':typeof fotoFora==='function'&&fotoFora(D.puro.gente[i]?.[0])?fotoFicha(fotoFora(D.puro.gente[i][0]),x.n,POSICAO[x.pos]||'','h'):'<p>'+(POSICAO[x.pos]||'')+'</p>')+'<p>Clubes na carreira:</p>'+x.pass.map(([,a,b,n,p])=>'<div class="row"><b>'+esc(n)+(p?' <small>'+esc(p)+'</small>':'')+'</b><span>'+(a===b?a:a+' a '+(b||'hoje'))+'</span></div>').join('')+(x.fonte?'<p>Conferir: '+FONTE(x.fonte)+'.</p>':''))
}
// ---------- Termômetro e Quente contra o Zé com a busca inteira. Treino desde 30/12/2026; desafio do dia e 1x1, de 31/12/2026 em diante. s.mais marca a partida; a que já tinha começado fica com a busca antiga.
// O escondido e a memória do Seu Zé continuam na lista de sempre (D.puro). Quem é de fora entra só como palpite, com lugar próprio na fila das notas.
const MAIS_DESDE='2026-12-31',maisAberto=()=>typeof duelo!=='undefined'&&duelo?duelo.dia>=Date.parse(MAIS_DESDE)/864e5:mode!=='dia'||dateKey()>=MAIS_DESDE;
const puro=()=>D.puro||D,daEpoca=()=>{if(!s.mais&&D.puro)D=D.puro};
// Uma cópia da lista com os de fora no fim, com a carreira toda. Nota C: conta como carreira conhecida, mas nunca vira escondido.
const nomesDe=new WeakMap();
function junta(l){
 const B=D.puro,clubes=B.clubes.slice(),gente=B.gente.slice(),de=new Map(),X=window.DADOS_NOVOS['duelo-mais'];
 let nomes=nomesDe.get(B);if(!nomes){nomes=new Map();B.clubes.forEach((c,k)=>{const n=M.norm(c[0]);if(!nomes.has(n))nomes.set(n,k)});nomesDe.set(B,nomes)}
 const doNome=(n,p)=>{const k=nomes.get(M.norm(n));if(k!==undefined&&(p===undefined||(B.clubes[k][1]||'Brasil')===(p||'Brasil')))return k;if(!p)return -1;clubes.push([n,p]);return clubes.length-1};
 for(const i of l){const {x,p}=D.mais.get(i),q=G(i).slice();
  q[6]=(x?x.pass.map(([k,a,b,n,pais])=>[k>=0?k:doNome(n,pais),a,b||2026]):p[9].map(([h,a,b])=>{const c=HB.clubes[h];return [X.liga[c[0]]??doNome(c[1]),a,b||2026]})).filter(y=>y[0]>=0);
  q[7]=[];if(q[4]<'C')q[4]='C';if(q[3])q[3]=String(q[3]).split(',')[0];de.set(i,gente.length);gente.push(q)}
 return {D:{...B,clubes,gente},de}
}
let mesa=null,juntos=null;
const todosDeFora=()=>{if(juntos?.B!==D.puro){const l=[...D.mais.keys()];juntos={B:D.puro,l,...junta(l),mesas:new Map()}}return juntos};
const naMesa=i=>{if(!deFora(i))return null;if(s?.fila>1){const T=todosDeFora();let k=T.mesas.get(i);if(!k)T.mesas.set(i,k={D:T.D,a:T.de.get(i),m:new Map()});return k}if(mesa?.B!==D.puro||mesa.i!==i){const k=junta([i]);mesa={B:D.puro,i,D:k.D,a:k.de.get(i),m:new Map()}}return mesa};
const calorDe=(i,x,regra)=>{const k=naMesa(i);return k?M.calor(k.D,k.a,x,regra):M.calor(puro(),i,x,regra)};
const palpiteDoZe=regra=>{const l=s.p.map(x=>x[0]).filter(deFora);if(!l.length)return M.palpiteZe(puro(),g.x,cruas(),g.n,regra);const k=junta(l);return M.palpiteZe(k.D,g.x,cruas().map(x=>[k.de.get(x[0])??x[0],x[1],x[2]]),g.n,regra)};
// Na fila 1: o lugar em que ele entraria. Só para reabrir partida terminada.
const somaDe=i=>motivos(i).reduce((t,x)=>t+x[0],0),notaFora=i=>{const t=somaDe(i),f=G(i)[5];let n=0;for(const [j,v] of fila().l)if(j!==i&&(v>t||v===t&&G(j)[5]>=f))n++;return 99-n};
const TM='https://www.transfermarkt.com/-/transfers/spieler/',FONTE=f=>!f?'':typeof f==='number'?link(TM+f,'Transfermarkt'):link(f,f.includes('wikidata')?'Wikidata':f.includes('wikipedia')?'Wikipédia':'fonte');
function ficha(i){
 const p=G(i),id=hoje(p[0]),lacuna=p[4]>'B'?'<p>A base marca lacuna nesta carreira: pode faltar clube.</p>':'';
 if(D.mais?.get(i)?.x)return fichaMais(i);
 if(p[0]<0)return toast('Jogador de antes de 1990: a base não tem a ficha dele.');
 if(isHB&&byId[id]){profile(id);return lacuna&&modal.querySelector('.ficha-topo')?.insertAdjacentHTML('afterend',lacuna)}
 openBox(esc(p[1]),fotoFicha(p[0],p[1],esc([POSICAO[p[3]]||'Posição não registrada',idade(p)].filter(Boolean).join(', ')),'h')+(p[6].length?'<p>Clubes com jogo comprovado na base:</p>'+p[6].slice().sort((x,y)=>x[1]-y[1]).map(([c,a,b])=>'<div class="row"><b>'+esc(D.clubes[c][0])+(D.clubes[c][1]?' <small>'+esc(D.clubes[c][1])+'</small>':'')+'</b><span>'+(!a?'':a===b?a:a+' a '+(b||'hoje'))+'</span></div>').join(''):'')+lacuna+(p[9]?'<p>Conferir: '+FONTE(p[9])+'.</p>':''))
}

// ---------- 49. Duelo Lado B
// Contratado que não jogou pelo clube, com fonte: o aviso diz isso em vez de "a base não confirma". Biro Biro no Botafogo, 10/07 a 18/09/2019: lance.com.br/botafogo/fim-rescisao-biro-biro-com-botafogo-publicada-bid.html
const SEM_JOGO={3299:{Botafogo:'2019'}};
const NV=()=>M.NIVEIS,selo=n=>'<span class="es-selo n'+n+'">'+NV()[n][2]+' <b>'+NV()[n][1]+'</b></span>';
const FALA={sim:['A minha é rara, hein. Quero ver.','Essa aqui só quem viu lembra.','Tirei do fundo do baú.','Pode desistir, a minha é boa.','Essa ninguém fala.'],nao:['Fui no fácil dessa vez.','Peguei um manjado mesmo.','Essa rodada é sua, acho.','Não me veio nada melhor.','Respondi o primeiro que lembrei.']};
const pedido=q=>'<span class="es-pedido">'+q.cs.map(c=>brasao(D.clubes[c][0])).join('')+'<span>'+esc(q.t)+'</span></span>';
const ladoB=jogo('duelo-lado-b',true,n=>M.duelo(D,n),{nome:'Duelo Lado B',chamada:'Sua resposta contra a do Seu Zé.',
 regra:'Você e o Seu Zé respondem ao mesmo pedido. <b>A resposta menos óbvia leva o ponto.</b> Se confiar na sua, dobre.',
 passos:['São cinco rodadas. A carta do Seu Zé já está na mesa, virada.','Ele diz se a dele é rara ou fácil. Fala a verdade em três de cada quatro rodadas.','Depois de ver o nível da sua, escolha: virar valendo 1 ou dobrar valendo 2 para quem ganhar.','Mesmo nível empata e ninguém pontua. Nome errado dá 1 ponto ao Seu Zé. Vence quem somar mais; somas iguais, empate.'],
 teclado:'No teclado: digite três letras, setas para escolher, Enter para confirmar. V vira, D dobra.',
 fonte:'A raridade sai da base: conta mais quem jogou, fez gol e decidiu final pelos clubes grandes. Quem está em dúvida na base não vale ponto nem conta como erro.',
 inicio(){Object.assign(s,{r:0,fase:'pensa',h:[],i:null})},depois(){if(s.fase==='pensa')focar()},
 empate:st=>st.h?.length===5&&!st.h.reduce((a,h)=>a+h.g,0),
 soma(){return s.h.reduce((a,h)=>(a[h.g>0?0:1]+=Math.abs(h.g),a),[0,0])},
 palpite(i){
  if(s.done||s.fase!=='pensa')return;const j=julgaB(g.q[s.r],i);
  if(j==='talvez'){const f=SEM_JOGO[G(i)[0]],c=f&&g.q[s.r].cs.map(c=>D.clubes[c][0]).find(c=>f[c]);toast((c?G(i)[1]+' foi do '+c+' em '+f[c]+', mas não entrou em campo':'A base não confirma '+G(i)[1])+'. Não vale ponto e não conta como erro.');return limpa()}
  if(j==='nao')return this.acaba({i,g:-1,erro:1});s.i=i;s.fase='decide';jogada('.es-mesa')
 },
 passo(){if(!s.done&&s.fase==='pensa')this.acaba({i:null,g:-1,erro:1})},virar(){this.confere(1)},dobrar(){this.confere(2)},
 confere(v){if(s.done||s.fase!=='decide')return;const q=g.q[s.r],a=nivelB(q,s.i),b=nivelB(q,q.ze);this.acaba({i:s.i,g:a>b?v:a<b?-v:0,v})},
 acaba(h){s.h.push(h);s.fase='mostra';jogada('[data-a="seguir"]')},
 seguir(){if(s.done||s.fase!=='mostra')return;if(s.r===4){const [a,b]=this.soma();return terminar(a>b)}s.r++;s.fase='pensa';s.i=null;jogada()},
 carta(q,i,rot,aberta){const n=i==null?null:nivelB(q,i);return '<div class="es-carta"><small>'+rot+'</small>'+(i==null?'<i class="es-verso">'+(aberta?'–':'?')+'</i>':(aberta?busto:rosto)(i)+'<b>'+btFicha(i)+'</b>'+(n==null?'<span class="es-selo fora">Fora do pedido</span>':selo(n)))+'</div>'},
 rodada(h,k){const q=g.q[k];return '<section class="es-bloco">'+(s.done?'<h3>'+pedido(q)+'</h3>':'')+'<div class="es-mesa">'+this.carta(q,h.i,'Você',1)+this.carta(q,q.ze,'Seu Zé',1)+'</div><p class="es-veredito'+(h.g>0?' sim':h.g<0?' nao':'')+'" role="status">'+(h.erro?(h.i==null?'Você passou':'A base não mostra esse nome no pedido')+': 1 ponto para o Seu Zé.':h.g>0?'A sua é menos óbvia: +'+h.g+' para você.':h.g<0?'A dele é menos óbvia: +'+-h.g+' para o Seu Zé.':'Mesmo nível: ninguém pontua.')+'</p>'+(s.done?'<p class="es-nota">'+esc(q.regra)+'</p>':'')+'</section>'},
 tela(){
  if(s.done)return ['',chao(s.h.map((h,k)=>this.rodada(h,k)).join('')||'<p class="es-nota">Você desistiu antes da primeira rodada.</p>')];
  const [a,b]=this.soma(),q=g.q[s.r],topo=marcas(['Você',a,'gema'],['Seu Zé',b],['Rodada',s.r+1+'<small>/5</small>']);
  if(s.fase==='mostra')return [topo+'<div class="palpite-titulo">'+pedido(q)+'</div>'+botao('seguir',s.r===4?'Ver o resultado':'Próxima rodada','primary'),chao(this.rodada(s.h[s.r],s.r))];
  const diz=ze(FALA[q.fala?'sim':'nao'][(g.n+s.r)%5],q.fala?'ri':'normal');
  if(s.fase==='pensa')return [topo+campo(pedido(q),'Sua resposta',botao('passo','Não sei nenhum','light')),chao(diz+'<div class="es-mesa">'+this.carta(q,null,'Você',1)+this.carta(q,null,'Seu Zé')+'</div>')];
  return [topo+'<div class="palpite-titulo">'+pedido(q)+'</div>',chao(diz+'<div class="es-mesa" tabindex="-1">'+this.carta(q,s.i,'Você')+this.carta(q,null,'Seu Zé')+'</div><div class="es-par">'+botao('virar','Virar, valendo 1','light')+botao('dobrar','Dobrar, valendo 2','primary')+'</div>')]
 },
 tecla(e){const t=e.key.toLowerCase();if(s.fase==='decide'&&t==='v')this.virar();else if(s.fase==='decide'&&t==='d')this.dobrar();else if(s.fase==='mostra'&&t==='enter'&&!/^(BUTTON|A)$/.test(document.activeElement?.tagName)){e.preventDefault();this.seguir()}},
 pontos(){return this.soma()[0]},quase(){const [a,b]=this.soma();return !s.desistiu&&b-a<2},letreiro(){return this.soma().join(' x ')},
 resultado(){const [a,b]=this.soma();return [s.desistiu?'Partida encerrada.':a>b?'O Seu Zé pagou o café.':a===b?'Cada um paga o seu café.':'Deu Seu Zé.','Você '+a+', Seu Zé '+b+'.']},
 partilha(){const [a,b]=this.soma();return 'Eu '+a+' x '+b+' Seu Zé\n'+s.h.map(h=>h.g>1?'🔥':h.g>0?'✅':h.g<0?'❌':'➖').join('')}
});

// ---------- os dez mais
const num=v=>String(v).replace('.',',')+(g.u==='mi €'?' mi €':' gols');
const fonteLista=()=>{const v=g.l[9][1];return '<p class="es-nota">Fonte: '+link(g.url,g.f)+'.'+(g.l.length>10?' O décimo lugar está empatado: vale qualquer um destes, com '+num(v)+': '+g.l.filter(x=>x[1]===v).map(x=>btFicha(x[0])).join(', ')+'.':'')+' O banco só liga o nome ao jogador.</p>'};
// Dono de cada linha no fim: quem foi dito, ou o próximo da lista que ainda não apareceu.
function donos(){const ja=new Set(s.f.filter(x=>x!=null));return s.f.map((x,k)=>{if(x!=null)return x;const y=g.l.find(z=>z[1]===g.l[k][1]&&!ja.has(z[0]));if(y)ja.add(y[0]);return y?y[0]:null})}
function tabela({clube,pontos,quem,dica}){
 const don=s.done?donos():s.f;return '<ol class="es-dez">'+don.map((i,k)=>{
  const achou=s.f[k]!=null,x=i!=null?g.l.find(y=>y[0]===i):g.l[k],empate=g.l.filter(y=>y[1]===g.l[k][1]).length>1;
  return '<li class="'+(achou?'achou':s.done?'faltou':'')+(quem&&achou?' de-'+quem(k):'')+'"><span class="es-pos">'+(k+1)+'º</span>'+
   (i!=null?(s.done?busto:rosto)(i)+'<b'+(G(i)[1].length>19?' class="es-longo"':'')+'>'+(s.done?btFicha(i):nomeP(i))+'<small>'+esc(x[2])+'</small></b>':'<i class="retrato"></i><div class="es-oculto">'+(clube(k)?brasao(x[2])+'<small>'+esc(x[2])+(empate?' ou outro empatado':'')+'</small>':dica?botao('dica','Ver o clube, pela metade','text es-dica','',k):'')+'</div>')+
   '<span class="es-valor">'+num(g.l[k][1])+'</span><span class="es-pts">'+pontos(k)+'</span></li>'}).join('')+'</ol>'
}
// A linha que o nome ocupa; -1 se está fora da lista; null se não gasta nada.
function ve(i){
 if(s.f.includes(i)){toast('Esse já saiu.');limpa();return null}
 const k=M.vaga(g,s.f,i);
 if(k===-2){toast(G(i)[1]+' também tem '+num(g.l.find(x=>x[0]===i)[1])+', mas as vagas do empate já saíram.');limpa();return null}
 if(k<0&&s.fora.includes(i)){toast('Esse você já tentou.');limpa();return null}
 return k
}
const foraLista=i=>G(i)[1]+' não está entre os dez.',DEZ_FONTE='As listas vêm de fontes públicas, com link no fim. O banco só liga o nome ao jogador.';
const maisFora=()=>s.fora.length?'<p class="es-nota">Fora da lista: '+s.fora.map(btFicha).join(', ')+'</p>':'';

// ---------- 50. Vale a Posição
const META=30,posicao=jogo('vale-a-posicao',false,n=>M.lista(D,n,0),{nome:'Vale a Posição',unidade:55,chamada:'O décimo vale dez. O primeiro, só um.',
 regra:'Complete os dez mais. <b>O 1º vale 1 ponto e o 10º vale 10.</b> Três nomes errados encerram.',
 passos:['A lista tem dez lugares, com o número de cada um à mostra.','Diga nomes em qualquer ordem. O 1º vale 1 ponto, o 2º vale 2, até o 10º, que vale 10.','A dica mostra o clube e corta os pontos daquela linha pela metade.','São 55 pontos na mesa. Vence quem faz 30 antes do terceiro erro.'],fonte:DEZ_FONTE,
 inicio(){Object.assign(s,{f:Array(10).fill(null),fora:[],metade:[]})},depois(){focar()},
 vale:k=>s.metade.includes(k)?Math.ceil((k+1)/2):k+1,total(){return s.f.reduce((a,x,k)=>a+(x==null?0:this.vale(k)),0)},
 dica(k){if(s.done||s.f[k]!=null||s.metade.includes(k))return;s.metade.push(k);jogada()},
 palpite(i){
  if(s.done)return;const k=ve(i);if(k==null)return;const n=G(i)[1];
  if(k<0){s.fora.push(i);if(s.fora.length===3)return terminar(this.total()>=META)}
  else{s.f[k]=i;if(s.f.every(x=>x!=null))return terminar(this.total()>=META)}
  jogada();toast(k<0?foraLista(i):n+': '+(k+1)+'º, +'+this.vale(k),k<0?'erro':'')
 },
 tela(){
  const t=tabela({clube:k=>s.metade.includes(k),pontos:k=>this.vale(k),dica:!s.done});
  if(s.done)return ['',chao('<h3>'+esc(g.t)+'</h3>'+t+maisFora()+fonteLista())];
  return [barra(marcas(['Pontos',this.total(),'gema'],['Meta',META]),vidas(s.fora.length))+campo(esc(g.t),'Quem está na lista?'),chao(t)]
 },
 pontos(){return this.total()},quase(){return this.total()>=META-8},letreiro(){return this.total()+' de 55'},
 resultado(){const t=this.total(),n=s.f.filter(x=>x!=null).length;return [s.win?n===10?'Os dez na ponta da língua!':'Lista sua!':s.desistiu?'Partida encerrada.':'Três erros.',plural(t,'ponto','pontos')+' com '+plural(n,'nome certo','nomes certos')+'. A meta era '+META+'.']},
 partilha(){return this.total()+' de 55 pontos (meta '+META+')\n'+s.f.map((x,k)=>x==null?'⬜':s.metade.includes(k)?'🟨':'🟩').join('')+(s.fora.length?' '+'✕'.repeat(s.fora.length):'')}
});

// ---------- 51. Duelo dos Dez
// Desde 28/12/2026 o 1º vale 10 e o 10º vale 1. s.inv marca as partidas da conta nova. A que estava aberta passa para ela; só a que já tinha terminado fica na conta antiga.
const valeDez=k=>s.inv?10-k:k+1;
const dueloDez=jogo('duelo-dos-dez',false,n=>M.lista(D,n,2),{nome:'Duelo dos Dez',chamada:'Um nome você, um nome o Seu Zé.',
 regra:'Um nome de cada vez. <b>O 1º da lista vale 10, o 10º vale 1</b>, e quem errar três vezes para. Vence quem somar mais.',
 passos:['Você começa. Depois é a vez do Seu Zé, e assim por diante.','Quanto mais alto na lista, mais vale: o 1º dá 10 pontos, o 2º dá 9, até o 10º, que dá 1.','Errar ou passar gasta uma das três chances. Quem gastar as três para, e o outro segue sozinho.','O Seu Zé também lembra mais dos primeiros: diga logo os do alto, antes dele. Vence quem somar mais; somas iguais, empate.'],fonte:DEZ_FONTE,
 // dono: 0 você, 1 o Seu Zé. lance: quantas vezes ele já falou; recarregar a página repete a mesma fala dele, nunca uma a mais.
 inicio(){Object.assign(s,{f:Array(10).fill(null),dono:Array(10).fill(null),fora:[],passou:0,inv:1,errosZe:0,vez:0,lance:0,diz:'Pode começar, freguês.'})},
 depois(){if(s.vez)this.ze();else focar()},
 empate:st=>!!st.dono&&!st.dono.reduce((a,x,k)=>x==null?a:a+(x?-1:1)*(st.inv?10-k:k+1),0),
 soma:q=>s.dono.reduce((a,x,k)=>a+(x===q?valeDez(k):0),0),errei:()=>s.fora.length+s.passou,
 passar(){if(s.done||s.vez)return;s.passou++;this.troca(0)},
 palpite(i){if(s.done||s.vez)return;const k=ve(i);if(k==null)return;if(k<0){s.fora.push(i);toast(foraLista(i),'erro')}else{s.f[k]=i;s.dono[k]=0;toast(G(i)[1]+': '+(k+1)+'º, +'+valeDez(k))}this.troca(0)},
 troca(quem){const a=this.errei()<3,b=s.errosZe<3;if(s.f.every(x=>x!=null)||!a&&!b)return terminar(this.soma(0)>this.soma(1));s.vez=quem?(a?0:1):(b?1:0);jogada()},
 ze(){clearTimeout(this.pensa);this.pensa=espera(()=>{
  if(s.done||!s.vez)return;const k=M.zeDez(D,g,s.f,M.sorte('zd',g.n,s.lance++));
  if(k<0){s.errosZe++;s.diz=['Esse me fugiu.','Falei um que não está.','Hoje a memória não ajuda.'][s.errosZe%3]}
  else{const x=g.l.find(y=>y[1]===g.l[k][1]&&!s.f.includes(y[0])),v=M.vaga(g,s.f,x[0]);s.f[v]=x[0];s.dono[v]=1;s.diz=G(x[0])[1]+', '+(v+1)+'º. Anota aí.'}
  this.troca(1)},this.errei()<3?1100:650,true)},
 tela(){
  if(!s.done)s.inv=1;
  const t=tabela({clube:()=>1,pontos:valeDez,quem:k=>s.dono[k]?'ze':'eu'});
  if(s.done)return ['',chao('<h3>'+esc(g.t)+'</h3><p class="es-chave"><span class="eu">Você</span><span class="ze-cor">Seu Zé</span></p>'+t+fonteLista())];
  return [barra(marcas(['Você',this.soma(0),'gema'],['Seu Zé',this.soma(1)]),vidas(Math.min(3,this.errei())))+campo(esc(g.t),s.vez?'Vez do Seu Zé':'Sua vez: diga um nome','',s.vez),
   chao('<div class="es-topo">'+ze((s.vez?'Deixa eu pensar…':esc(s.diz))+'<small>Erros dele: '+s.errosZe+' de 3</small>',s.vez?'pensa':'normal')+botao('passar','Passar a vez, gastando uma chance','text',s.vez?'disabled':'')+'</div>'+t)]
 },
 pontos(){return this.soma(0)},quase(){return !s.desistiu&&this.soma(1)-this.soma(0)<=5},letreiro(){return this.soma(0)+' x '+this.soma(1)},
 resultado(){const a=this.soma(0),b=this.soma(1);return [s.desistiu?'Partida encerrada.':a>b?'O Seu Zé pediu revanche.':a===b?'Empate no balcão.':'Deu Seu Zé.','Você '+a+', Seu Zé '+b+'.']},
 partilha(){return 'Eu '+this.soma(0)+' x '+this.soma(1)+' Seu Zé\n'+s.dono.map(x=>x==null?'⬜':x?'🟥':'🟩').join('')}
});

// ---------- a temperatura
// A regra das notas fica gravada na partida: quem começou com a antiga termina com a antiga. s.regra vazio é a de antes de 27/12/2026.
// No 1x1 vale o dia em que o duelo nasceu, para os dois terem a mesma conta.
const REGRA='E',DESDE=Date.parse('2026-12-28')/864e5,regraDaPartida=()=>typeof duelo==='undefined'||!duelo||duelo.dia>DESDE?REGRA:duelo.dia===DESDE?'D':undefined,piso=()=>M?.PISO[s?.regra]||0;
const COMO_NOVO='O que mais aproxima é jogar junto hoje; depois, já ter jogado junto e a mesma posição. Quanto mais anos juntos, mais quente. Também contam títulos juntos, outros clubes em comum, idade, nacionalidade (se não for brasileiro), título da mesma competição, Copa do Mundo, país de fora, prêmios e clube principal. Só perde ponto quem não tem nenhum clube em comum com ele: por posição, idade, época ou nacionalidade opostas. O que a base não sabe não tira ponto.';
const comoE=r=>r==='F'?COMO_HISTORIA:r?COMO_NOVO:COMO;
// O sinal de menos é desenhado: a letra das placas não tem um, e o hífen some no celular.
const grau=c=>c<0?'<i class="es-menos" role="img" aria-label="menos"></i>'+-c:''+c,emTexto=c=>c<0?'−'+-c:''+c;
const COMO='O calor vai de 0 a 99. Pesa mais ter jogado junto (até 40). Depois vêm outros clubes em comum (até 20), a posição (até 18), a idade (até 18), o país de fora em comum (até 10) e a nacionalidade estrangeira (10).';
const corAntes=c=>c>=80?'q4':c>=60?'q3':c>=40?'q2':c>=20?'q1':c>=0?'q0':'qn';
// A lacuna só aparece no fim: durante a partida, o aviso diria um clube do escondido.
const clubeDe=x=>x[0]<0?x[4]:D.clubes[x[0]][0],epoca=x=>x[1]===x[2]?x[1]:x[1]+' a '+x[2],clubesDe=l=>{const c=new Map;for(const x of l)c.set(clubeDe(x),[...(c.get(clubeDe(x))||[]),epoca(x)]);return [...c].slice(0,2).map(([n,a])=>esc(n)+' ('+a.join(', ')+')').join(' e ')};
const lacunaNoFim=i=>{const l=s.regra&&(k=>M.lacuna(k?k.D:puro(),k?k.a:i,g.x,s.regra==='F'?'E':s.regra))(naMesa(i));if(!l)return '';
 return '<small class="es-lac">'+(l.tipo==='passagem'?'A base não comprova jogo por '+clubesDe(l.l)+(s.regra==='F'?'. Se jogou, a ligação pode ser outra.':'. Se jogou, a '+(s.fila?'soma':'nota')+' seria '+emTexto(l.c)+'.'):l.tipo==='parte'?'A base só tem parte desta carreira: pode faltar clube em comum.':'A base não sabe o clube dele em '+l.anos.slice(0,4).join(', ').replace(/, ([^,]*)$/,' e $1')+(l.anos.length>4?' e outros anos':'')+'.')+'</small>'};
const cor=c=>s.fila?'q'+nivel(c)+(c<-99?' larga':''):corAntes(c),nota=c=>s.fila?(c<0?'<i class="es-menos" role="img" aria-label="menos"></i>':'')+fmt(Math.abs(c)):grau(c);
// Termômetro, nota pela fila (29/12/2026): cada nota é de um jogador só. No empate da soma, vem antes o mais conhecido.
const filaVale=()=>2;
// O Quente contra o Zé também, desde 30/12/2026 (zz_claude_quente_nota_unica.py). Partida já começada termina com a nota antiga. cruas: o calor de antes, para a conta do Seu Zé.
const filaQuente=()=>2,cruas=()=>s.fila?s.p.map(x=>[x[0],x[1]===100?100:calorDe(x[0],g.x,regraZe()).c,x[2]]):s.p,regraZe=()=>s.regra==='F'?'E':s.regra;
let filaFeita=null;
// Regra F, História juntos (decisão do dono do site, 29/12/2026): jogos lado a lado, título como peça do time, dupla de gols e começo no mesmo clube. No treino vale já; no dia e no 1x1, da data em diante. O Quente contra o Zé também, desde 31/12/2026; só a conta de cabeça do Seu Zé segue na E (regraZe).
const HISTORIA_DESDE='2027-01-01',regraTermo=()=>(typeof duelo!=='undefined'&&duelo?duelo.dia>=Date.parse(HISTORIA_DESDE)/864e5:mode!=='dia'||dateKey()>=HISTORIA_DESDE)?'F':regraDaPartida();
const aBase=()=>s?.fila>1&&D.mais?todosDeFora().D:puro(),historia=()=>window.DADOS_NOVOS['termometro-historia'],motivosDe=(D,i)=>s.regra==='F'?historia().motivos(D,i,g.x,(a,b)=>M.calor(D,a,b,'E').m):M.calor(D,i,g.x,s.regra).m,motivos=i=>{const k=naMesa(i);if(!k)return motivosDe(aBase(),i);const t=g.x+'|'+s.regra;if(!k.m.has(t))k.m.set(t,motivosDe(k.D,k.a));return k.m.get(t)},semFama=m=>s.regra==='F'?m.filter(x=>x[1]!==historia().CONHECIDO):m;
const COMO_HISTORIA='O que mais aproxima é a história juntos: jogos lado a lado, títulos em que os dois foram peça do time e duplas de gols. Também contam final perdida juntos, começo no mesmo clube, 100 jogos pelo mesmo clube, Copa, outros clubes em comum e ser um jogador conhecido. A posição vale pouco e idade parecida não soma. Só perde ponto quem não tem nenhum clube em comum com ele. O que a base não sabe não tira ponto.';
// Fila 2, desde 31/12/2026 (zz_claude_notas_sem_repetir.py): entra a busca inteira. Na 1, quem não pode ser o escondido ficava de fora, e a nota dele repetia a de alguém da fila.
// A partida em andamento passa para ela ao abrir, com as notas refeitas; a terminada fica como estava.
const refila=()=>{if(s.done||s.fila===2||!s.p)return;daEpoca();s.fila=2;s.p=s.p.map(x=>[x[0],valor(x[0]),...x.slice(2)]);save()};
const soma=m=>m.reduce((t,x)=>t+x[0],0),quantos=()=>puro().gente.length+(s?.fila>1&&D.mais?D.mais.size:0);
function fila(){
 const tudo=s.fila>1&&!!D.mais,de=g.x+'|'+(s.regra||'')+(tudo?'|tudo':'');if(filaFeita?.de===de&&filaFeita.D===puro())return filaFeita;
 const l=[],B=aBase();puro().gente.forEach((p,i)=>{if(i!==g.x&&!(tudo&&deFora(i)))l.push([i,motivosDe(B,i).reduce((t,x)=>t+x[0],0)])});
 if(tudo){const T=todosDeFora();for(const i of T.l)if(i!==g.x)l.push([i,soma(motivosDe(T.D,T.de.get(i)))])}
 l.sort((a,b)=>b[1]-a[1]||G(b[0])[5]-G(a[0])[5]||a[0]-b[0]);return filaFeita={de,D:puro(),l,nota:new Map(l.map((x,n)=>[x[0],99-n]))}
}
const valor=i=>i===g.x?100:s.fila?s.fila===1&&deFora(i)?notaFora(i):fila().nota.get(i):calorDe(i,g.x,s.regra).c;
// Os 20 primeiros fervem e os 100 primeiros estão quentes; depois, morno e frio seguem o tamanho da base do modo.
const nivel=c=>{const n=quantos();return c>=80?4:c>=0?3:c>=-.06*n?2:c>=-.3*n?1:0},FAIXA=['Gelado','Frio','Morno','Quente','Fervendo'];
const numero=c=>(c<0?'−':'')+fmt(Math.abs(c)),largura=c=>!s.fila?Math.max(4,c):c>=0?50+c/2:Math.max(3,50-50*Math.log(-c)/Math.log(quantos()));
const semTeto=t=>t.replace(/^O calor vai de 0 a 99\. /,''),EM_FILA='A soma desses pontos põe todo mundo em fila. O primeiro vale 99, o segundo 98, e cada nota é de um jogador só. O centésimo vale 0; dali para baixo, a nota fica negativa.';
const porque=i=>{const m=motivos(i);return m.length?m.map(x=>esc(x[1])+' <b>'+(x[0]<0?'−'+-x[0]:'+'+x[0])+'</b>').join('; '):'Nada em comum'},porqueFila=i=>{if(s.fila===1&&deFora(i))return porque(i)+'. Soma '+numero(somaDe(i))+': entraria em '+fmt(100-notaFora(i))+'º. Não está na fila, porque não pode ser o escondido.';const f=fila();return porque(i)+(s.fila?'. Soma '+numero(f.l[99-f.nota.get(i)][1])+': '+fmt(100-f.nota.get(i))+'º da fila.':'')};
// No Quente também, desde 31/12/2026. quemDisse: de quem foi o palpite, na lista dos mais ligados.
const quemDisse=i=>{const x=s.p.find(y=>y[0]===i);return x?'<em>'+['Seu palpite','Palpite do Seu Zé','Nome da saída'][x[2]||0]+'</em>':''};
const resposta=()=>{const p=G(g.x);return '<div class="es-revela" data-a="ligados">'+busto(g.x)+'<div><small>Era ele</small><b>'+'<button class="es-nome" data-a="ligados">'+nomeP(g.x)+'</button>'+'</b><p>'+esc([POSICAO[p[3]],idade(p)].filter(Boolean).join(', '))+'. '+[...new Set(p[6].map(x=>x[0]))].slice(0,8).map(c=>esc(D.clubes[c][0])).join(', ')+'.</p>'+botao('ligados','Ver os mais ligados a ele','text es-ver')+'</div></div>'};
// Com nota negativa, o zero fica marcado na barra: o calor cresce para a direita e o frio para a esquerda.
const barraCalor=c=>{const p=s.fila?0:piso(),z=-p/(100-p)*100,w=Math.max(3,Math.abs(c)/(100-p)*100);return p?'<span class="es-calor es-zero '+cor(c)+'" style="--zero:'+z.toFixed(1)+'%"><i style="left:'+(c<0?z-w:z).toFixed(1)+'%;width:'+w.toFixed(1)+'%"></i></span>':'<span class="es-calor '+cor(c)+'"><i style="width:'+largura(c)+'%"></i></span>'};
const linha=(x,extra='',cl='')=>'<li class="'+cl+'">'+(s.done?busto:rosto)(x[0])+'<div class="es-quem"><b>'+(s.done?btFicha(x[0]):nomeP(x[0]))+'</b>'+extra+'</div>'+barraCalor(x[1])+placa(nota(x[1]),cor(x[1]))+'</li>';
const quentes=l=>'<ol class="es-quentes">'+l.join('')+'</ol>',peloCalor=l=>l.slice().sort((a,b)=>b[1]-a[1]);
const fimQuente=quem=>{const l=peloCalor(s.p.filter(x=>x[0]!==g.x));return resposta()+(l.length?'<h3>De onde veio cada temperatura</h3>'+quentes(l.map(x=>linha(x,'<small>'+(quem?quem(x)+'. ':'')+porqueFila(x[0])+'</small>'+lacunaNoFim(x[0])))):'')+'<p class="es-nota">'+(s.fila?semTeto(comoE(s.regra))+' '+EM_FILA:comoE(s.regra))+' Fonte: a base histórica; toque num nome para ver a carreira e o link.</p>'};
// Fim do Termômetro: todos os jogadores da base em ordem de ligação com o escondido, pela conta da partida.
let ordem=[];const LEVA=50;
const razao=i=>semFama(motivos(i)).filter(x=>x[0]>0).slice(0,2).map(x=>esc(x[1])).join('; ')||'Nada em comum';
const ligadas=(de,ate)=>ordem.slice(de,ate).map(([i,c],k)=>'<li value="'+(de+k+1)+'">'+(s.fila?'':'<i class="es-pos">'+(de+k+1)+'</i>')+busto(i)+'<div><b><button class="es-nome" data-i="'+i+'">'+nomeP(i)+'</button></b>'+quemDisse(i)+'<small>'+razao(i)+'</small></div>'+placa(nota(c),cor(c))+'</li>').join('');
function maisLigados(ate=LEVA,alto=0,foco){
 const f=fila();ordem=s.fila?f.l.map(x=>[x[0],f.nota.get(x[0])]):f.l.map(x=>[x[0],valor(x[0])]).filter(x=>x[1]>0);
 openBox('Mais ligados a '+esc(G(g.x)[1]),'<p class="es-comoordem">'+(s.fila?'Uma nota para cada jogador, do 99 para baixo.':'Da maior nota para a menor, pela mesma conta do jogo.')+' Toque num nome para ver a carreira.</p><button class="text" data-i="'+g.x+'">Ver a carreira de '+esc(G(g.x)[1])+'</button><ol class="es-ligados">'+ligadas(0,ate)+'</ol><button class="light es-mais">Mostrar mais '+LEVA+'</button>');
 const ol=modal.querySelector('.es-ligados'),mais=modal.querySelector('.es-mais'),falta=()=>{mais.hidden=ate>=ordem.length};falta();
 mais.onclick=()=>{ol.insertAdjacentHTML('beforeend',ligadas(ate,ate+LEVA));const novo=ol.children[ate];ate+=LEVA;falta();novo?.querySelector('button').focus({preventScroll:true})};
 for(const b of [ol,ol.previousElementSibling])b.onclick=e=>{const n=e.target.closest('[data-i]');if(!n)return;const i=+n.dataset.i,y=modal.scrollTop;ficha(i);if(ol.isConnected)return;modal.scrollTop=0;modal.querySelector('.between').insertAdjacentHTML('afterend','<button class="text es-volta">Voltar à lista</button>');modal.querySelector('.es-volta').onclick=()=>maisLigados(ate,y,i)};
 modal.scrollTop=alto;if(foco!==undefined)modal.querySelector('[data-i="'+foco+'"]')?.focus({preventScroll:true})
}
const repete=i=>{if(!s.p.some(x=>x[0]===i))return false;toast('Esse já foi medido.');limpa();return true};
const TODOS='a base inteira';
const ESCONDIDO='O escondido é sempre alguém conhecido dos clubes grandes, com carreira completa na base.';

// ---------- 52. Termômetro: sem limite de palpites e sem nome de saída (decisões do Marcos, 24/12/2026)
const termometro=jogo('termometro',true,n=>M.termometro(D,n),{nome:'Termômetro',medida:st=>st.win?st.points===1?' palpite':' palpites':' sem achar',chamada:'Chute alguém e siga o calor.',
 regra:()=>!s?.p||s.fila?'Há um jogador escondido. Chute quem quiser. Os outros estão em fila, do mais ligado a ele ao menos ligado: <b>o primeiro vale 99, o segundo 98, e cada nota é de um jogador só.</b> Não há limite de palpites.':'Há um jogador escondido. Cada nome que você chuta marca <b>de '+(s?.regra?'−50':0)+' a 99 o quanto se parece com ele.</b> '+(s?.regra?'O que combina soma; o que é oposto tira.':'Não há limite de palpites.'),
 passos:['Você começa do zero: o primeiro nome é seu, sem nenhuma pista.',COMO_NOVO+' '+EM_FILA,'Duas vezes na partida, o botão “Por quê?” conta o que mais pesou num palpite.','Palpite até achar. Quanto menos palpites, melhor.'],fonte:ESCONDIDO+' A busca traz '+TODOS+'; todo mundo entra na fila, mesmo quem não pode ser o escondido.',
 inicio(){Object.assign(s,{regra:regraTermo(),fila:filaVale(),mais:D.puro?1:0,p:[],pq:[]})},depois(){daEpoca();focar();if(s.fila)setTimeout(()=>{if(s?.fila&&!s.done&&g?.x>=0)fila()},400)},
 palpite(i){if(s.done||repete(i))return;const c=valor(i);s.p.push([i,c]);if(c===100)return terminar(true);jogada();toast(s.fila?FAIXA[nivel(c)]+': '+numero(c):M.faixa(c)+': '+emTexto(c))},
 dizer(i){if(!s.done&&s.pq.length<2&&!s.pq.includes(i)&&s.p.some(x=>x[0]===i)){s.pq.push(i);jogada()}},
 ligados(){if(s.done)maisLigados()},
 melhor:()=>s.p.reduce((a,x)=>Math.max(a,x[1]),-1e9),
 linha(x,cl){return linha(x,s.pq.includes(x[0])?'<small>'+esc((semFama(motivos(x[0]))[0]||[0,'Nada em comum'])[1])+'</small>':(s.pq.length<2?botao('dizer','Por quê?','text es-pq','',x[0]):''),cl)},
 // O último palpite fica no alto, para não se perder numa lista comprida; os outros vão do mais quente ao mais frio.
 tela(){refila();
  if(s.done)return ['',chao(fimQuente())];const u=s.p.at(-1),r=peloCalor(s.p.slice(0,-1));
  return [marcas(['Palpites',s.p.length,'gema'],['Melhor',s.p.length?nota(this.melhor()):'–'],['“Por quê?”',2-s.pq.length])+campo('',u?'Outro palpite':'Chute qualquer jogador'),
   u?chao(quentes([this.linha(u,'novo')])+(r.length?'<div class="es-rola">'+quentes(r.map(x=>this.linha(x,'')))+'</div>':''),'es-lista'):chao('<div class="es-comeco"><i class="es-verso">?</i><p>Sem pista nenhuma. O primeiro nome é por sua conta.</p></div>')]
 },
 pontos:()=>s.p.length,quase(){return this.melhor()>=80},letreiro(){return s.win?''+s.p.length:'?'},
 resultado(){const n=s.p.length;return [s.win?n===1?'De primeira!':'Achou!':'Partida encerrada.',s.win?'Você achou em '+plural(n,'palpite','palpites')+'.':'O escondido era '+soNome(g.x)+'.']},
 partilha(){const n=s.p.length,q=s.p.slice(-10);return (s.win?'Achei em '+plural(n,'palpite','palpites'):'Desisti depois de '+plural(n,'palpite','palpites'))+(n?'\n'+(n>10?'… ':'')+q.map(x=>x[1]===100?'🎯':s.fila?['🧊','🟦','🟨','🟧','🔥'][nivel(x[1])]:x[1]>=80?'🔥':x[1]>=60?'🟥':x[1]>=40?'🟧':x[1]>=20?'🟨':x[1]>=0?'🟦':'🧊').join(''):'')}
});

const PASSOS_TERMO=termometro.passos;Object.defineProperty(termometro,'passos',{configurable:true,enumerable:true,get(){return typeof s!=='undefined'&&typeof mode!=='undefined'&&(s?.fila?s.regra:regraTermo())==='F'?[PASSOS_TERMO[0],COMO_HISTORIA+' '+EM_FILA,...PASSOS_TERMO.slice(2)]:PASSOS_TERMO}});

// ---------- 53. Quente contra o Zé: este começa com um nome medido
const LANCES=16,contraZe=jogo('quente-contra-o-ze',true,n=>M.contra(D,n),{nome:'Quente contra o Zé',chamada:'Os dois veem tudo. Quem acha primeiro?',
 regra:'Um palpite você, um palpite o Seu Zé. <b>Os dois veem todas as temperaturas</b>, então cada nome seu também ajuda ele.',
 passos:['Há um jogador escondido. Cada nome dito marca de −50 a 99 o quanto se parece com ele.',COMO_NOVO,'Você começa. O Seu Zé usa as mesmas temperaturas, mas faz a conta de cabeça e às vezes se engana.','Vence quem disser o escondido. Depois de oito palpites de cada um, é empate.'],fonte:ESCONDIDO,
 // p: [jogador, calor, quem disse: 0 você, 1 o Seu Zé, 2 a saída]. lance par é a sua vez.
 inicio(){Object.assign(s,{regra:regraTermo(),fila:filaQuente(),lance:0,mais:D.puro?1:0});s.p=[[g.ini,valor(g.ini),2]]},depois(){daEpoca();if(s.lance%2)this.ze();else focar()},
 joga(i,q){const c=valor(i);s.p.push([i,c,q]);s.lance++;if(c===100)return terminar(!q);if(s.lance===LANCES)return terminar(false);jogada();if(!q)toast(s.fila?FAIXA[nivel(c)]+': '+numero(c):M.faixa(c)+': '+emTexto(c))},
 palpite(i){if(s.done||s.lance%2||repete(i))return;this.joga(i,0)},
 ze(){clearTimeout(this.pensa);this.pensa=espera(()=>{if(s.done||!(s.lance%2))return;this.joga(palpiteDoZe(regraZe()),1)},1300,true)},
 empate:st=>st.lance===LANCES&&st.p.at(-1)[1]!==100,
 ligados(){if(s.done)maisLigados()},
 quem:x=>['Você','Seu Zé','Saída'][x[2]],
 tela(){refila();
  if(s.done)return ['',chao(fimQuente(this.quem))];const u=s.p.at(-1),z=s.lance%2;
  return [marcas(['Seus palpites',8-Math.ceil(s.lance/2),'gema'],['Do Seu Zé',8-Math.floor(s.lance/2)])+campo('',z?'Vez do Seu Zé':'Sua vez: quem é?','',z),
   chao(ze(z?'Deixa eu ver…':u[2]===1?'Digo '+esc(soNome(u[0]))+'. Deu '+(s.fila?numero:emTexto)(u[1])+'.':'Primeiro você. Eu aproveito.',z?'pensa':'normal')+'<div class="es-rola">'+quentes(peloCalor(s.p).map(x=>linha(x,'<small>'+this.quem(x)+'</small>',x===u&&s.lance?'novo':'')))+'</div>','es-lista')]
 },
 pontos:()=>s.win?1:0,quase(){return s.p.some(x=>x[2]===0&&x[1]>=80)},letreiro(){return s.win?'Você':s.p.at(-1)[1]===100?'Seu Zé':'Ninguém'},
 resultado(){return [s.win?'Você viu primeiro!':s.desistiu?'Partida encerrada.':s.p.at(-1)[1]===100?'O Seu Zé matou.':'Ninguém achou.',s.win?'Com '+plural(Math.ceil(s.lance/2),'palpite','palpites')+(Math.ceil(s.lance/2)===1?' seu.':' seus.'):'O escondido era '+soNome(g.x)+'.']},
 partilha(){return (s.win?'Ganhei do Seu Zé':s.p.at(-1)[1]===100?'O Seu Zé achou antes':'Ninguém achou')+' em '+plural(s.lance,'palpite','palpites')+'\n'+s.p.slice(1).map(x=>(x[2]?'🧢':'🙂')+(x[1]===100?'🎯':s.fila?['🧊','🟦','🟨','🟧','🔥'][nivel(x[1])]:x[1]>=60?'🟥':x[1]>=40?'🟧':x[1]>=20?'🟨':x[1]>=0?'🟦':'🧊')).join(' ')}
});
// Com a nota única, a regra muda junto. Quem está numa partida antiga lê a antiga.
const PASSOS_QUENTE=contraZe.passos;Object.defineProperty(contraZe,'passos',{configurable:true,enumerable:true,get(){return typeof s!=='undefined'&&typeof k!=='undefined'&&k===Novos.PRIMEIRO+Novos.LISTA.indexOf(contraZe)&&s?.p&&!s.fila?PASSOS_QUENTE:['Há um jogador escondido. Os outros estão em fila, do mais ligado a ele ao menos ligado, e cada nome dito mostra a nota do lugar dele.',((typeof mode==='undefined'?'F':typeof k!=='undefined'&&k===Novos.PRIMEIRO+Novos.LISTA.indexOf(contraZe)&&s?.p?s.regra:regraTermo())==='F'?COMO_HISTORIA:COMO_NOVO)+' '+EM_FILA,...PASSOS_QUENTE.slice(2)]}});
Novos.juntar([ladoB,posicao,dueloDez,termometro,contraZe],'<h3>Duelo Lado B, Vale a Posição, Duelo dos Dez, Termômetro e Quente contra o Zé</h3><p>Estes cinco usam sempre os próprios dados, tirados da base histórica em 22/12/2026. No Duelo Lado B, a raridade sai da base: conta mais quem jogou, fez gol e decidiu final pelos clubes grandes, e nome em dúvida não vale ponto nem conta como erro. Em Vale a Posição e no Duelo dos Dez, cada lista vem de uma fonte pública (ESPN, Wikipédia, Esportelândia, SBT Sports, Transfermarkt, Trivela, Goal, Lance! e UmDois Esportes), com o link no fim da partida; a base só liga o nome ao jogador. No Termômetro e no Quente contra o Zé, o calor sai dos clubes, do tempo juntos, da posição, da idade, dos títulos, das Copas, da nacionalidade e dos prêmios registrados na base e nas listas do Grid Brasil; os campeões brasileiros de cada ano vêm da lista da Folhapress; dado que falta não tira ponto, e o fim da partida conta quando uma lacuna podia mudar a nota. A conta nova do Termômetro (Jogo livre, e desafio do dia desde 01/01/2027) usa também os jogos e os gols de cada ano e as escalações da base; em carreiras antigas, parte dos jogos por ano é a média da passagem.</p>')
})();
