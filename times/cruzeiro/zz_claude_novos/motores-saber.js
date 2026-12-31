/* Gerado por zz_claude_saber/montar.cjs. */
(window.DADOS_NOVOS??={})["motores-saber"]=(raiz=>{
// Peças comuns das regras: sorteio com semente e jogadores. A página e os robôs de teste usam estes mesmos arquivos.
// Cada jogo: gera(r) = desafio; ini(d) = partida nova; joga(d,s,m) = faz a jogada m; texto(d,s) = resultado para copiar.
// s.fim: '' enquanto joga; depois 'ganhou', 'perdeu' ou 'desistiu'.
(function(raiz){
'use strict';
const semente=t=>{let h=2166136261;for(const c of t){h^=c.codePointAt(0);h=Math.imul(h,16777619)}return h>>>0};
const sorte=t=>{let a=typeof t==='number'?t:semente(t);const f=()=>{a=a+0x6D2B79F5|0;let x=Math.imul(a^a>>>15,1|a);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296};
 f.i=n=>Math.floor(f()*n);f.um=l=>l[f.i(l.length)];f.entre=(a,b)=>a+(b-a)*f();f.mistura=l=>{l=l.slice();for(let i=l.length-1;i>0;i--){const k=f.i(i+1);[l[i],l[k]]=[l[k],l[i]]}return l};f.tira=(l,k)=>f.mistura(l).slice(0,k);return f};
raiz.MOTOR={G:{},semente,sorte,nome:i=>(raiz.RESENHA_JOGADORES||{})[i][0]};
})(raiz);

// Frases e acontecimentos usados pelos jogos. Final: [copa, ano, campeão, país, vice, país, placares, pênaltis, fonte]
// raiz.CONF: {modo:'br'|'eu'|'time', time, apelido}. raiz.LIGAS: {id:{nome,em,queda,cai,T:{ano:[clubes na ordem final]}}}
(function(raiz){'use strict';const C=raiz.CONF||(raiz.CONF={modo:'br'});
const CP={cdb:'Copa do Brasil',lib:'Libertadores',sul:'Sul-Americana',bra:'Brasileirão',ucl:'Champions League',copa:'Copa do Mundo',euro:'Eurocopa',uel:'Europa League',recopa:'Recopa Europeia',uecl:'Conference League',ing:'Campeonato Inglês',esp:'Campeonato Espanhol',ita:'Campeonato Italiano',ale:'Campeonato Alemão',fra:'Campeonato Francês',por:'Campeonato Português',hol:'Campeonato Holandês',car:'Carioca',pau:'Paulista',spa:'Supercampeonato Paulista',ban:'Copa Bandeirantes',tjh:'Torneio João Havelange',min:'Mineiro',smi:'Supercampeonato Mineiro',cmi:'Copa dos Campeões Mineiros',sum:'Copa Sul-Minas',cto:'Copa Centro-Oeste',msu:'Copa Master da Supercopa',our:'Copa Ouro',sel:'Seletiva da Libertadores',brb:'Série B',brc:'Série C',rsp:'Rio-São Paulo',cnm:'Copa Conmebol',rec:'Recopa',pli:'Primeira Liga',cca:'Copa dos Campeões',mer:'Copa Mercosul',sbr:'Supercopa do Brasil',slb:'Supercopa da Libertadores',mundial:'Mundial de Clubes'};
const MASC=new Set(['bra','car','pau','spa','tjh','rsp','mundial','min','smi','ing','esp','ita','ale','fra','por','hol']),ART=Object.fromEntries(Object.keys(CP).map(c=>[c,MASC.has(c)?'o':'a']));
const cp=(c,y)=>c==='uel'&&y<2010?'Copa da Uefa':CP[c];
const PEQ=new Set(['Ipatinga','Barueri','Grêmio Prudente','América-RN','Joinville','Brasiliense','CSA','Remo','Santa Cruz','Paraná','São Caetano','Santo André']);
const FEM=new Set(['Portuguesa','Chapecoense','Ponte Preta','LDU','Universidad de Chile','Universidad Católica','Juventus','Inter de Milão','Roma','Lazio','Fiorentina','Sampdoria','Atalanta','Real Sociedad','Udinese','Reggina','Salernitana','Cremonese','SPAL','Alemanha','Alemanha Ocidental','França','Itália','Espanha','Holanda','Argentina','Croácia','Inglaterra','Dinamarca','Grécia','República Tcheca']),SEM=new Set(['Portugal']);
const o=c=>SEM.has(c)?c:(FEM.has(c)?'a ':'o ')+c,Ó=c=>SEM.has(c)?c:(FEM.has(c)?'A ':'O ')+c,d=c=>SEM.has(c)?'de '+c:(FEM.has(c)?'da ':'do ')+c,no=c=>SEM.has(c)?'em '+c:(FEM.has(c)?'na ':'no ')+c,g=(c,m,f)=>FEM.has(c)?f:m;
// temporada europeia: o ano é o do fim
const ano=(y,liga)=>liga&&C.modo==='eu'?(y-1)+'/'+String(y).slice(2):''+y;
let E=null;
// acontecimentos com data: cada um só pode ter um ano certo
function eventos(){if(E)return E;let l=[];const q={};
 if(raiz.EVENTOS)l=raiz.EVENTOS.map(e=>Object.assign({},e));else{
 for(const f of raiz.FINAIS){const[c,y,w,wp,v,vp,,,u]=f,br=!wp||wp==='BRA',vb=!vp;if(C.modo==='br'&&!br&&!vb&&c!=='lib')continue;l.push({k:'f'+c+w+'|'+v,y,cp:cp(c,y),cl:[w,v],cq:[wp&&wp!=='BRA'?wp:'',vp],t:w+' '+g(w,'campeão','campeã')+' d'+ART[c]+' '+cp(c,y),c:w+', '+cp(c,y),s:c==='bra'&&y>=2003?v+' foi '+g(v,'o','a')+' vice':'na final contra '+v,u})}
 if(C.modo==='br')for(const y in raiz.LIGAS.bra.T)raiz.LIGAS.bra.T[y].slice(16).forEach(c=>{if(!PEQ.has(c))l.push({k:'z'+c,y:+y,cp:'Brasileirão',cl:[c],cq:[''],t:c+' é '+g(c,'rebaixado','rebaixada'),c:'Cai '+o(c),s:'cai do Brasileirão para a Série B',u:raiz.LIGAS.bra.u})});
 for(const[j,n,y,a,b,v,u]of raiz.VENDAS||[])l.push({k:'v'+j,y,j,c:n+' '+no(b),t:n+' troca de clube',s:d(a)+' para '+o(b)+', € '+(v/1e6).toLocaleString('pt-BR',{maximumFractionDigits:1})+' mi',u})}
 for(const e of l)q[e.k]=(q[e.k]||0)+1;E=l.filter(e=>q[e.k]===1&&(!C.ini||e.y>=C.ini&&e.y<=C.fim)).map((e,i)=>Object.assign(e,{i}));return E}
raiz.FATOS={C,CP,cp,ART,MASC,eventos,PEQ,FEM,o,Ó,d,no,g,ano};
})(raiz);

// Cai na Rede: cerque a posição final do clube em cada ano. A rede é curta: aperte onde tem certeza, abra onde tem dúvida.
(function(raiz){'use strict';const{G}=raiz.MOTOR,C=raiz.CONF,LG=raiz.LIGAS;
const ligaDe=c=>Object.keys(LG).find(l=>raiz.GRANDES[l].includes(c)),pos=(c,y,l=ligaDe(c))=>{const i=LG[l].T[y].indexOf(c);return i<0?21:i+1}; // 21 = fora da primeira divisão
const ANOS=Object.keys(Object.values(LG)[0].T).map(Number).filter(y=>!C.ini||y>=C.ini&&y<=C.fim),N=Math.min(7,ANOS.length);
G.rede={N,TOTAL:3*N,VALE:N-2,FORA:21,ANOS,ligaDe,pos,serve:N>=5,
 gera(r,fora){const ids=Object.keys(LG);for(let z=0;;z++){const l=ids[r.i(ids.length)],CL=raiz.GRANDES[l],n=C.modo==='br'?12:CL.length,c=C.modo==='time'?CL[0]:r()<.78?CL[r.i(n)]:CL[C.modo==='br'?12+r.i(CL.length-12):r.i(n)],y=r.tira(ANOS,N).sort((a,b)=>a-b);if(fora&&fora.has(c))continue;const p=y.map(a=>pos(c,a));if(z<300&&(p.filter(x=>x<21).length<N-2||new Set(p).size<Math.min(N-2,C.modo==='br'?5:4)))continue;return{c,y}}},
 anos:d=>d.y,certo:d=>d.y.map(y=>pos(d.c,y)),
 ini:()=>({fim:'',r:Array.from({length:N},()=>[9,11])}), // [de cima, de baixo]
 gasto:s=>s.r.reduce((a,[x,y])=>a+y-x+1,0),
 // m: {t:'poe',k,a,b} ou {t:'puxa'}
 joga(d,s,m){if(s.fim)return null;const F=G.rede;if(m.t==='poe'){let a=Math.max(1,Math.min(21,Math.round(m.a))),b=Math.max(1,Math.min(21,Math.round(m.b)));if(b<a)return null;const o=s.r[m.k],n=F.gasto(s)-(o[1]-o[0])+(b-a);if(n>F.TOTAL)return{t:'curta'};s.r[m.k]=[a,b];return{t:'poe'}}
  const c=F.certo(d);s.ok=c.map((p,i)=>p>=s.r[i][0]&&p<=s.r[i][1]?1:0);s.n=s.ok.reduce((a,b)=>a+b,0);s.fim=s.n>=F.VALE?'ganhou':'perdeu';return{t:'puxa'}},
 texto:(d,s)=>'🐟 '+(s.n||0)+' de '+N+' na rede\n'+(s.ok||[]).map((o,i)=>o?s.r[i][0]===s.r[i][1]?'🎯':'🐟':'💨').join('')};
})(raiz);

// Rebobina: ponha cada acontecimento no lugar certo da fita. A fita vai ficando apertada.
(function(raiz){'use strict';const{G}=raiz.MOTOR,C=raiz.CONF,EV=()=>raiz.FATOS.eventos();
const ANOS=new Set(EV().map(e=>e.y)).size,CARTAS=Math.min(11,EV().length-1),POR=C.modo==='time'?Math.ceil(12/Math.max(1,ANOS)):1;
// dois do mesmo ano valem dos dois lados
const faixa=(E,f,i)=>[f.filter(j=>E[j].y<E[i].y).length,f.filter(j=>E[j].y<=E[i].y).length];
G.rebobina={CARTAS,VIDAS:3,faixa,serve:CARTAS>=7,
 gera(r,fora){const E=EV();for(let z=0;;z++){const us={},l=[];let v=0;for(const e of r.mistura(E)){if((us[e.y]||0)>=(z<20?POR:99)||fora&&fora.has(e.i))continue;if(e.j){if(v>=(C.modo==='time'?5:3))continue;v++}us[e.y]=(us[e.y]||0)+1;l.push(e.i);if(l.length===CARTAS+1)break}
  if(l.length<=CARTAS&&z<40)continue;
  // a primeira carta da fita fica pelo meio
  const o=l.slice().sort((a,b)=>E[a].y-E[b].y),c=o[(l.length>>1)-1+r.i(2)];return{a:c,m:r.mistura(l.filter(i=>i!==c))}}},
 ini:d=>({fim:'',f:[d.a],mao:d.m.slice(0,3),px:3,er:[],h:[]}),
 // m: {i: carta, p: posição na fita, de 0 a f.length}
 joga(d,s,m){if(s.fim||!s.mao.includes(m.i))return null;const E=EV(),[a,b]=faixa(E,s.f,m.i),ok=m.p>=a&&m.p<=b,certo=ok?m.p:a;s.f.splice(certo,0,m.i);s.h.push(ok?1:0);if(!ok)s.er.push(m.i);
  const k=s.mao.indexOf(m.i);if(s.px<d.m.length)s.mao[k]=d.m[s.px++];else s.mao.splice(k,1);if(s.er.length>=3)s.fim='perdeu';else if(!s.mao.length)s.fim='ganhou';return{ok,certo}},
 texto:(d,s)=>'📼 '+s.h.filter(x=>x).length+' de '+d.m.length+' no lugar\n'+s.h.map(x=>x?'🟩':'🟥').join('')};
})(raiz);

// Caô do Zé: ele afirma, você aposta se é verdade ou caô. Às vezes ele grita "dobro!". Ele só fala de clube e seleção, nunca de pessoa.
(function(raiz){'use strict';const{G}=raiz.MOTOR,{C,cp,ART,PEQ,o,Ó,d,no,g,ano,MASC}=raiz.FATOS,LG=raiz.LIGAS;
const doDa=(c,y)=>'d'+ART[c]+' '+cp(c,y),ordem='º',dentro=y=>!C.ini||y>=C.ini&&y<=C.fim;
const e2=l=>l.join(', ').replace(/, ([^,]*)$/,' e $1');
// cada afirmação: [texto, verdade, explicação, fonte, clubes, copa, países]
function frase(r,v,us,fora){
 for(let z=0;z<900;z++){const f=C.modo==='time'?doTime(r,v):geral(r,v);if(!f)continue;const[k,tx,ex,u,cl,cop,cq]=f;if(us.has(k)&&z<600||us.has(tx)||fora&&fora.has(tx))continue;us.add(k);us.add(tx);return[tx,v?1:0,ex,u,cl,cop,cq||[]]}
 throw Error('frase')}
const sorteiaLiga=r=>{const l=Object.keys(LG)[r.i(Object.keys(LG).length)],as=Object.keys(LG[l].T).map(Number).filter(dentro);return as.length?[l,LG[l],r.um(as)]:null};
function geral(r,v){const F=raiz.FINAIS.filter(f=>C.modo==='eu'||!f[3]||f[3]==='BRA'||!f[5]),t=r.i(6),[c,y,w,wp,l,lp,,,u]=r.um(F),liga=c==='bra'&&y>=2003;
 if(t===0){ // campeão ou vice trocado
  const x=v?w:l;if(C.modo==='br'&&lp&&!v&&r()<.7)return;return['c'+c+y,'Em '+y+', quem levou '+ART[c]+' '+cp(c,y)+' foi '+o(x)+'.',Ó(w)+' foi '+g(w,'o campeão','a campeã')+', e '+o(l)+g(l,' o vice.',' a vice.').replace(' ',', '),u,[x],cp(c,y),[v?wp:lp]]}
 if(t===1){ // final contra outro adversário
  if(liga)return;let x=l,xp=lp;if(!v){const q=F.filter(h=>h[0]===c&&(C.modo==='eu'||!!h[5]===!!lp)&&h[4]!==l&&h[4]!==w&&Math.abs(h[1]-y)<=9);const gr=raiz.GRANDES.bra;if(C.modo==='br'&&!lp){x=r.um(gr.slice(0,13).filter(h=>h!==l&&h!==w));xp=''}else{if(!q.length)return;const h=r.um(q);x=h[4];xp=h[5]}}
  return['c'+c+y,Ó(w)+' ganhou '+ART[c]+' '+cp(c,y)+' de '+y+' em cima '+d(x)+'.','A final foi contra '+o(l)+'.',u,[w,x],cp(c,y),[wp,xp]]}
 if(t===2){ // ano trocado
  let a=y;if(!v){a=y+r.um(c==='copa'||c==='euro'?[-4,4]:[-2,-1,1,2]);if(!raiz.FINAIS.some(h=>h[0]===c&&h[1]===a)||raiz.FINAIS.some(h=>h[0]===c&&h[1]===a&&h[2]===w))return}
  return['c'+c+y,Ó(w)+' foi '+g(w,'campeão','campeã')+' '+doDa(c,y)+' em '+a+'.','O título foi em '+y+(raiz.FINAIS.filter(h=>h[0]===c&&h[2]===w).length>1?', entre outros anos':'')+(v?'.':'. Em '+a+', deu '+raiz.FINAIS.find(h=>h[0]===c&&h[1]===a)[2]+'.'),u,[w],cp(c,y),[wp]]}
 if(t===3){const s=sorteiaLiga(r);if(!s)return;const[l,L,a]=s,T=L.T[a],n=20-L.queda,x=v?r.um(T.slice(n).filter(x=>!PEQ.has(x))):r.um(T.slice(n-4,n));if(!x||PEQ.has(x))return; // rebaixamento
  return['z'+l+a,Ó(x)+' '+L.cai+' em '+ano(a,l)+'.','Caíram '+e2(T.slice(n))+'. '+Ó(x)+' ficou em '+(T.indexOf(x)+1)+ordem+'.',L.u,[x],L.nome]}
 if(t===4)return frente(r,v,null);
 // quantos títulos
 const gr=C.modo==='eu'?null:raiz.GRANDES.bra.slice(0,13),x=C.modo==='eu'?w:r.um(gr),n=raiz.FINAIS.filter(h=>h[0]===c&&h[2]===x).length;if(c==='sul'||c==='uecl'||c==='recopa'||n<1)return;const m=v?n:n+r.um(n>1?[-1,1]:[1]);
 return['n'+c+x,'De 1990 pra cá, '+o(x)+' ganhou '+m+(m===1?' vez':' vezes')+' '+ART[c]+' '+cp(c,2020)+(c==='uel'?', contando a Copa da Uefa':'')+'.',(n>1?'Foram ':'Foi ')+n+': '+raiz.FINAIS.filter(h=>h[0]===c&&h[2]===x).map(h=>h[1]).join(', ')+'.',raiz.FINAIS.find(h=>h[0]===c&&h[2]===x)[8],[x],cp(c,2020),[raiz.FINAIS.find(h=>h[0]===c&&h[2]===x)[3]]]}
// quem ficou na frente na tabela
function frente(r,v,so){const s=sorteiaLiga(r);if(!s)return;const[l,L,a]=s,T=L.T[a],GR=raiz.GRANDES[l],q=T.slice(0,C.modo==='br'?14:17).filter(x=>GR.includes(x)&&(C.modo!=='br'||GR.indexOf(x)<13));let p,b;if(so){p=so;b=r.um(q.filter(x=>x!==so))}else[p,b]=r.tira(q,2);const i=T.indexOf(p),j=T.indexOf(b);if(!b||i<0||Math.abs(i-j)<3)return;const[x,n]=(i<j)===v?[p,b]:[b,p];
 return['q'+l+a,'No '+L.nome+' de '+ano(a,l)+', '+o(x)+' terminou na frente '+d(n)+'.',x+' em '+(T.indexOf(x)+1)+ordem+', '+n+' em '+(T.indexOf(n)+1)+ordem+'.',L.u,[x,n],L.nome]}
// modo de um time só: goleadas, finais, tabela
function doTime(r,v){const A=raiz.CONF.apelido,t=r.i(7),X=raiz.PLACARES,W=raiz.CONF.time; // PLACARES: [ano, copa, adversário, gols a favor, contra, fonte, só um ano?, país]
 const pl=X.filter(p=>dentro(p[0])&&p[6]);
 if(t<=1){if(!pl.length)return;const p=r.um(pl),[y,c,a,x,z,u,,q]=p;let k=y;if(!v){k=y+r.um([-3,-2,-1,1,2,3]);if(!dentro(k)||X.some(h=>h[0]===k&&h[2]===a&&h[3]===x&&h[4]===z))return}
  return['p'+y+c+a,'Em '+k+', '+A+(x>z?' fez '+x+' a '+z+' '+no(a):' levou '+z+' a '+x+' '+d(a))+' '+pela(c)+'.','Foi em '+y+'.',u,[W,a],cp(c,y),['',q]]}
 if(t<=3){if(!pl.length)return;const p=r.um(pl),[y,c,a,x,z,u,,q]=p;let b=a,bq=q;if(!v){const o2=X.filter(h=>h[1]===c&&h[2]!==a&&Math.abs(h[0]-y)<=1&&!X.some(i=>i[0]===y&&i[1]===c&&i[2]===h[2]&&i[3]===x&&i[4]===z));if(!o2.length)return;const h=r.um(o2);b=h[2];bq=h[7]}
  return['p'+y+c+a,'O '+Math.max(x,z)+' a '+Math.min(x,z)+' que '+A+(x>z?' fez ':' levou ')+pela(c)+' em '+y+' foi '+(x>z?no(b):'contra '+o(b))+'.','Foi '+(x>z?no(a):'contra '+o(a))+'.',u,[W,b],cp(c,y),['',bq]]}
 if(t===4){const F=raiz.FINAIS.filter(f=>dentro(f[1]));if(!F.length)return;const[c,y,w,wp,l,lp,,,u]=r.um(F),ga=w===W,riv=ga?l:w,rp=ga?lp:wp;if(!v&&r()<.5){const q=F.filter(h=>h[0]!==c).map(h=>h[2]===W?[h[4],h[5]]:[h[2],h[3]]).filter(h=>h[0]!==riv);if(!q.length||c==='bra'&&y>=2003)return;const h=r.um(q);return['f'+c+y,Aa(A)+' decidiu '+ART[c]+' '+cp(c,y)+' de '+y+' contra '+o(h[0])+'.','A final foi contra '+o(riv)+'.',u,[W,h[0]],cp(c,y),['',h[1]]]}
  return['f'+c+y,Aa(A)+' foi '+(ga===v?'campeão':'vice')+' '+doDa(c,y)+' em '+y+'.',Aa(A)+(ga?' ganhou; '+o(riv)+' ficou com o vice.':' foi vice; quem ganhou foi '+o(riv)+'.'),u,[W],cp(c,y)]}
 if(t===5){const s=sorteiaLiga(r);if(!s)return;const[l,L,a]=s,i=L.T[a].indexOf(W)+1;if(!i)return;let k=i;if(!v){k=i+r.um([-5,-4,-3,3,4,5]);if(k<1||k>20)return}return['q'+a,Aa(A)+' terminou o '+L.nome+' de '+a+' em '+k+ordem+'.','Terminou em '+i+ordem+'.',L.u,[W],L.nome]}
 return frente(r,v,W)}
const Aa=t=>t[0].toUpperCase()+t.slice(1),pela=c=>(MASC.has(c)?'pelo ':'pela ')+cp(c,2020);
G.cao={N:10,INI:10,META:70,MAX:10,serve:true,
 gera(r,fora){const us=new Set(),v=r.mistura([1,1,1,1,1,0,0,0,0,0]);return{f:v.map(x=>frase(r,!!x,us,fora)),d:v.map(()=>[r(),r()])}},
 ini:()=>({fim:'',k:0,c:G.cao.INI,h:[],ap:null}),
 // quando o Zé grita dobro: mais se você está errado, mas também blefa quando está certo
 grita:(d,k,ok)=>ok?d.d[k][0]<.3:d.d[k][0]<.55,
 // m: {t:'aposta',v,n} | {t:'topa'} | {t:'corre'}
 joga(d,s,m){if(s.fim)return null;const g=G.cao;if(m.t==='aposta'){if(s.ap||m.n<1||m.n>Math.min(g.MAX,s.c))return null;const ok=!!d.f[s.k][1]===!!m.v;s.ap=[m.v?1:0,m.n];if(m.n*2<=s.c&&g.grita(d,s.k,ok))return{t:'dobro'};return fecha(1)}
  if(!s.ap)return null;if(m.t==='topa')return fecha(2);if(m.t==='corre'){const p=Math.ceil(s.ap[1]/2);s.c-=p;s.h.push([s.ap[0],s.ap[1],-p,2]);return anda({t:'corre',p,ok:!!d.f[s.k][1]===!!s.ap[0]})}return null;
  function fecha(x){const ok=!!d.f[s.k][1]===!!s.ap[0],v=(ok?1:-1)*s.ap[1]*x;s.c+=v;s.h.push([s.ap[0],s.ap[1],v,x>1?1:0]);return anda({t:'fecha',ok,v})}
  function anda(e){s.ap=null;s.k++;if(s.c<=0){s.c=0;s.fim='perdeu'}else if(s.c>=g.META)s.fim='ganhou';else if(s.k>=g.N)s.fim='perdeu';return e}},
 texto:(d,s)=>'🍺 '+s.c+' tampinhas (meta '+G.cao.META+')\n'+s.h.map(h=>h[3]===2?'🏃':h[2]>0?h[3]?'💰':'🟢':h[3]?'💥':'🔴').join('')};
})(raiz);

// Dança das Cadeiras: cada cadeira é um banco. Sente o técnico certo; um sempre sobra.
// Cadeira: [copa, ano, clube, adversário, técnico, campeão, fonte, texto, país do clube, país do adversário]
(function(raiz){'use strict';const{G}=raiz.MOTOR,K=raiz.CONF,TODAS=raiz.CADEIRAS,vale=TODAS.map((_,i)=>i).filter(i=>!K.ini||TODAS[i][1]>=K.ini&&TODAS[i][1]<=K.fim),C=()=>TODAS,nT=new Set(vale.map(i=>TODAS[i][4])).size;
G.cadeiras={T:[[4,5],[5,6],[5,7]].map(([n,k])=>[Math.min(n,Math.max(3,nT-1)),Math.min(k,nT)]),SEG:[50,60,60],META:8,serve:nT>=5,
 gera(r,fora){const l=[],us=new Set(),nome=new Set(),todos=[...new Set(vale.map(i=>C()[i][4]))];for(const[n,k]of G.cadeiras.T){let ch=[],tc=new Set();for(let z=0;z<4&&ch.length<n;z++){ch=[];tc=new Set();for(const i of r.mistura(vale)){const c=C()[i];if(z<3&&us.has(i)||z<2&&fora&&fora.has(i)||tc.has(c[4]))continue;if(nome.has(c[4])&&z<1&&r()<.7)continue;if(ch.some(j=>C()[j][0]===c[0]&&C()[j][1]===c[1]))continue;ch.push(i);tc.add(c[4]);if(ch.length===n)break}}
   const ys=ch.map(i=>C()[i][1]);ch.forEach(i=>{us.add(i);nome.add(C()[i][4])});
   // quem sobra trabalhou na mesma época, em outra final
   let s=r.mistura(todos.filter(t=>!tc.has(t)&&vale.some(i=>C()[i][4]===t&&ys.some(y=>Math.abs(y-C()[i][1])<=4)))).slice(0,k-n);if(s.length<k-n)s=s.concat(r.mistura(todos.filter(t=>!tc.has(t)&&!s.includes(t))).slice(0,k-n-s.length));l.push({c:ch,t:r.mistura([...tc,...s])})}return{r:l}},
 ini:()=>({fim:'',k:0,p:0,s:[{},{},{}],h:[]}),
 // m: {t:'senta',c: índice da cadeira, n: nome ou ''} | {t:'apita'}
 joga(d,s,m){if(s.fim)return null;const a=s.s[s.k],R=d.r[s.k];if(m.t==='senta'){if(m.n)for(const q in a)if(a[q]===m.n)delete a[q];if(m.n)a[m.c]=m.n;else delete a[m.c];return{t:'senta'}}
  if(m.t!=='apita')return null;const o=R.c.map((i,q)=>!a[q]?0:a[q]===C()[i][4]?1:-1);s.h.push(o);s.p+=o.reduce((x,y)=>x+y,0);s.k++;if(s.k===3)s.fim=s.p>=G.cadeiras.META?'ganhou':'perdeu';return{t:'apita',o}},
 texto:(d,s)=>'🪑 '+s.p+' pontos (meta '+G.cadeiras.META+')\n'+s.h.map(o=>o.map(x=>x>0?'🟩':x<0?'🟥':'⬜').join('')).join(' ')};
{const g=G.cadeiras,n=g.T.reduce((a,x)=>a+x[0],0);if(n<14)g.META=Math.round(n*.57)}
})(raiz);

// Só Pela Escalação: os onze aparecem do menos ao mais famoso. Corte os jogos errados antes que fique fácil.
// Partida: [copa, ano, fase, data, mandante, visitante, [gols], pênaltis, time, [[nome, id]], fonte, país do mandante, país do visitante]
(function(raiz){'use strict';const{G}=raiz.MOTOR,K=raiz.CONF,P=()=>raiz.PARTIDAS,TODAS=raiz.PARTIDAS.map((_,i)=>i).filter(i=>!K.ini||P()[i][1]>=K.ini&&P()[i][1]<=K.fim),VALE=TODAS.filter(i=>i<(raiz.ANTIGAS||1e9)),TIME=K.modo==='time';
// VALE são as partidas de sempre: as regras antigas só olham para elas. TODAS inclui as que vieram do jogo Escalação (só no Brasil).
const rival=p=>p[8]===p[4]?p[5]:p[4],comum=(a,b)=>a[9].filter(x=>b[9].some(z=>z[1]===x[1])).length;
// [anos entre o primeiro e o último ingresso, titulares que dois ingressos podem ter em comum]: tenta sempre o mais apertado
const JANELAS=[[0,7],[1,7],[1,8],[2,7],[2,8],[3,8],[4,8],[6,8],[10,8],[14,8],[20,9],[40,9]];let porTime=null;
const final=p=>TIME?p[3]:p[0]+p[1]+p[8];
G.escalado={R:3,N:6,META:14,serve:TODAS.length>=12,marca:p=>p[3]+p[8],
 // a partida guarda a própria meta (s.m): as que começaram na regra antiga continuam valendo 19
 meta:s=>s.m||19,
 // Desde 31/12/2026 (regra 4) só entram as partidas marcantes: motores-saber-marcantes.js. Nos times, período com menos de 40 completa com as de maior nota.
 famosas(){if(this.fm)return this.fm;const {n=0,l=[]}=raiz.MARCANTES||{},de=new Map(TODAS.map(i=>[P()[i][3]+(TIME?'':P()[i][8]),i])),F=[];l.forEach((x,k)=>{if(de.has(x)&&(k<n||F.length<40))F.push(de.get(x))});return this.fm=F.sort((a,b)=>a-b)},
 // cinco ingressos errados para a partida i: o mesmo time, na menor janela de anos que der. Nunca dois jogos contra o mesmo rival na mesma copa do mesmo ano.
 vizinhos(i,r,ate,velhas,so){if(!porTime){porTime=new Map();for(const j of TODAS){const t=P()[j][8];porTime.has(t)?porTime.get(t).push(j):porTime.set(t,[j])}}
  const p=P()[i],k=q=>q[0]+q[1]+rival(q),l=porTime.get(p[8]).filter(j=>j!==i&&!(velhas&&j>=raiz.ANTIGAS)&&!(so&&!so.has(j))&&k(P()[j])!==k(p)),cm=new Map(),em=j=>{if(!cm.has(j))cm.set(j,comum(p,P()[j]));return cm.get(j)};
  for(const[w,lim]of JANELAS.slice(0,ate)){const c=l.filter(j=>Math.abs(P()[j][1]-p[1])<=w&&em(j)<=lim);if(c.length<5)continue;
   // a partida certa pode ser a mais velha, a mais nova ou a do meio
   for(const a of r.mistura(Array.from({length:w+1},(_,x)=>p[1]-x))){const o=[],v=new Set();for(const j of r.mistura(c)){const q=P()[j];if(q[1]<a||q[1]>a+w||v.has(k(q)))continue;v.add(k(q));o.push(j);if(o.length===5)return o}}}return null},
 // De 29/12/2026 em diante (e em todo treino novo) os seis jogos são do mesmo ano sempre que há partidas para isso: saber em que ano alguém jogou não basta.
 fartas(){if(this.lf)return this.lf;const c=VALE.map(i=>{const p=P()[i],f=new Set([final(p)]);for(const j of VALE){const q=P()[j];if(q[1]===p[1]&&!f.has(final(q))&&p[9].filter(x=>q[9].some(z=>z[1]===x[1])).length<=7)f.add(final(q))}return f.size-1});
  for(let n=5;n>1;n--){const l=VALE.filter((_,k)=>c[k]>=n);if(l.length>=(TIME?30:100)||n===2&&l.length>=12)return this.lf=l}return this.lf=VALE},
 // Partida certa e erradas saem das marcantes, do mesmo time e de até quatro anos de distância; só abre mais se não houver outro jeito.
 marcantes(r,fora){const F=this.famosas(),so=new Set(F),anos=TODAS.map(i=>P()[i][1]),longe=Math.min(4,Math.floor((Math.max(...anos)-Math.min(...anos))/4)),l=[],us=new Set(),ts=new Set();
  for(let k=0;k<3;k++)for(let z=0;z<1500;z++){const f=z<900&&F.length>=12,L=f?F:TODAS,i=L[r.i(L.length)],p=P()[i],a=this.marca(p);if(us.has(a)||us.has(final(p))||z<700&&fora&&(fora.has(a)||z<350&&fora.has('t'+p[8]))||z<500&&(TIME?l.some(x=>Math.abs(P()[x.i][1]-p[1])<longe):ts.has(p[8])))continue;
   const v=this.vizinhos(i,r,z<600?7:99,false,f?so:null);if(!v)continue;us.add(a);us.add(final(p));ts.add(p[8]);l.push({i,o:r.mistura([i,...v])});break}
  return l.length===3?{r:l}:null},
 gera(r,fora,ano){if(ano===4){const x=this.marcantes(r,fora);if(x)return x;ano=K.modo==='eu'?3:2}const l=[],us=new Set(),DE=ano?this.fartas():VALE,ts=new Set();for(let k=0;k<3;k++){
   if(ano>=2){const eu2=ano===2&&K.modo==='eu',DAQUI=eu2?VALE:TODAS;let ok=0;for(let z=0;z<600&&!ok;z++){const i=DAQUI[r.i(DAQUI.length)],p=P()[i],a=this.marca(p);if(us.has(a)||us.has(final(p))||z<400&&fora&&(fora.has(a)||z<200&&fora.has('t'+p[8]))||z<300&&(TIME?l.some(x=>Math.abs(P()[x.i][1]-p[1])<4):ts.has(p[8])))continue;
     // regra 3: a mesma, com as partidas das ligas europeias. A regra 2 do Europeu, de poucos anos vizinhos, só vale para quem já estava no meio dela
     const v=this.vizinhos(i,r,eu2||z>=240?99:z<80?3:z<160?5:8,eu2);if(!v)continue;us.add(a);us.add(final(p));ts.add(p[8]);l.push({i,o:r.mistura([i,...v])});ok=1}if(ok)continue}
   for(let z=0;;z++){const i=DE[r.i(DE.length)],p=P()[i];if(z<200&&fora&&fora.has(final(p))||us.has(final(p)))continue;
   const lim=z<60?6:z<160?7:z<400?8:10,o=[i],f=new Set([final(p)]),bom=j=>{const q=P()[j];return!f.has(final(q))&&P()[i][9].filter(x=>q[9].some(z=>z[1]===x[1])).length<=lim};
   // dois do mesmo clube em outros anos, dois da mesma época e um qualquer
   const m=r.mistura(VALE),pega=(t,n)=>{for(const j of m){if(n<=0)break;if(t(P()[j])&&bom(j)&&!o.includes(j)){o.push(j);f.add(final(P()[j]));n--}}};
   if(ano){pega(q=>q[1]===p[1]&&q[8]===p[8]&&!TIME,1);pega(q=>q[1]===p[1],6-o.length);if(z<150&&o.length<5)continue;for(const v of [1,2,4,8])pega(q=>Math.abs(q[1]-p[1])<=v,6-o.length)}
   else if(TIME){pega(q=>Math.abs(q[1]-p[1])<=2,2);pega(q=>Math.abs(q[1]-p[1])<=5,2);pega(()=>1,6-o.length)}
   else{pega(q=>q[8]===p[8],2);pega(q=>Math.abs(q[1]-p[1])<=2&&q[8]!==p[8],2);pega(q=>Math.abs(q[1]-p[1])<=8,6-o.length)}
   if(o.length<6&&z<2000)continue;us.add(final(p));l.push({i,o:r.mistura(o)});break}}return{r:l}},
 ini:(d,nova=1)=>({fim:'',k:0,p:0,ab:1,x:[],h:[],...(nova?{m:14}:{})}),
 vale:s=>11-s.ab,
 // m: {t:'abre'} | {t:'corta',j}
 joga(d,s,m){if(s.fim)return null;const g=G.escalado,R=d.r[s.k];if(m.t==='abre'){if(s.ab>=11)return null;s.ab++;return{t:'abre'}}
  if(m.t!=='corta'||!R.o.includes(m.j)||s.x.includes(m.j))return null;s.x.push(m.j);let e={t:'corta',ok:m.j!==R.i};if(!e.ok||s.x.length===5){const v=e.ok?g.vale(s):0;s.p+=v;s.h.push([v,s.ab,s.x.length]);e.fecha=1;e.v=v;s.k++;s.ab=1;s.x=[];if(s.k===g.R)s.fim=s.p>=g.meta(s)?'ganhou':'perdeu'}return e},
 texto:(d,s)=>'📋 '+s.p+' pontos (meta '+G.escalado.meta(s)+')\n'+s.h.map(h=>h[0]?'✅'+h[0]:'✂️0').join(' ')};
})(raiz);

// Figurinha Virada: memória em que o par é o feito com o clube (ou, no modo de um time, com o ano). Quem sabe não precisa procurar.
(function(raiz){'use strict';const{G}=raiz.MOTOR,{C,cp,PEQ,FEM}=raiz.FATOS,TIME=C.modo==='time';
let L=null;const lista=()=>{if(L)return L;L=[];if(TIME)for(const e of raiz.FATOS.eventos())L.push({a:e.t,b:e.s,y:e.y,cp:e.cp,w:''+e.y,wp:'',u:e.u,k:e.k,e});else{for(const f of raiz.FINAIS){const[c,y,w,wp,l,lp,,,u]=f;if(C.modo==='br'&&wp&&wp!=='BRA'&&c!=='lib')continue;L.push({a:FEM.has(w)?'Campeã':'Campeão',b:cp(c,y),y,cp:cp(c,y),w,wp:wp==='BRA'?'':wp,u,k:c+y+w});if((C.modo==='eu'||!lp)&&l)L.push({a:'Vice',b:cp(c,y),y,cp:cp(c,y),w:l,wp:C.modo==='eu'?lp:'',u,k:c+y+l})}
 if(C.modo==='br')for(const y in raiz.LIGAS.bra.T)raiz.LIGAS.bra.T[y].slice(16).forEach(c=>PEQ.has(c)||L.push({a:FEM.has(c)?'Rebaixada':'Rebaixado',b:'Brasileirão',y:+y,cp:'Brasileirão',w:c,wp:'',u:raiz.LIGAS.bra.u,k:'z'+y+c}))}L.forEach((x,i)=>x.i=i);return L};
const reb=x=>x.a.startsWith('Rebaixad'),PARES=TIME?Math.min(8,new Set(lista().map(x=>x.y)).size):8;
G.figurinha={PARES,JOG:Math.round(PARES*15/8),lista,serve:PARES>=4,
 // um feito só pode servir a um clube da mesa: nada de dois rebaixados do mesmo ano
 gera(r,fora){for(let z=0;;z++){const l=[],w=new Set(),q=new Set();for(const x of r.mistura(lista())){if(z<20&&fora&&fora.has(x.i)||w.has(x.w))continue;const c=TIME?x.k:(reb(x)?'R':x.a[0])+x.b+x.y;if(q.has(c))continue;if(!TIME){if(reb(x)&&l.filter(i=>reb(lista()[i])).length>=2)continue;if(x.a==='Vice'&&l.filter(i=>lista()[i].a==='Vice').length>=2)continue;if(C.modo==='br'&&x.wp&&l.some(i=>lista()[i].wp))continue}w.add(x.w);q.add(c);l.push(x.i);if(l.length===PARES)break}
  if(l.length<PARES)continue;return{p:l,m:r.mistura(Array.from({length:2*PARES},(_,i)=>i))}}}, // m[casa] = 2*par + (0 feito, 1 clube)
 ini:()=>({fim:'',j:0,ok:[],um:null,h:[],vis:[]}),
 joga(d,s,m){if(s.fim||s.ok.includes(d.m[m.c]>>1)||s.um===m.c)return null;const c=m.c;if(!s.vis.includes(c))s.vis.push(c);if(s.um==null){s.um=c;return{t:'um',c}}const a=d.m[s.um],b=d.m[c],par=(a>>1)===(b>>1),o=s.um;s.um=null;s.j++;s.h.push(par?1:0);if(par)s.ok.push(a>>1);if(s.ok.length===PARES)s.fim='ganhou';else if(s.j>=G.figurinha.JOG)s.fim='perdeu';return{t:'dois',a:o,b:c,par}},
 texto:(d,s)=>'🃏 '+s.ok.length+' de '+PARES+' pares em '+s.j+' jogadas\n'+s.h.map(x=>x?'🟩':'⬜').join('')};
})(raiz);

return raiz
});
