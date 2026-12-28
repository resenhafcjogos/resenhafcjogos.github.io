/* Gerado por zz_claude_ligar_escolhidos.cjs a partir do protótipo. */
(window.DADOS_NOVOS??={})["motores-escolhidos"]=(()=>{
// Motores dos cinco protótipos. Funções puras: o mesmo número gera sempre o mesmo desafio. A tela e os robôs usam este arquivo.
const M=(()=>{
const norm=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[Łł]/g,'l').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
function semente(...v){let h=2166136261;for(const x of v){const s=String(x)+'|';for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}}return h>>>0}
function sorte(...v){let a=semente(...v);return ()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function mistura(a,r){const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
const escolhe=(a,r)=>a[Math.floor(r()*a.length)];
const memo=new WeakMap(),prep=(D,k,f)=>{let m=memo.get(D);if(!m)memo.set(D,m={});return m[k]??=f()};
// gente: [id, nome, ano, posição, nota da carreira, fama, passagens [clube, de, até], clubes em dúvida, outros nomes, fonte]
const indice=D=>prep(D,'ind',()=>D.gente.map(p=>({n:' '+norm(p[1]),t:' '+norm(p[1])+' '+norm(p[8]||'')})));
// Cada pedaço digitado precisa começar uma palavra do nome ou do apelido. Entre homônimos, o mais conhecido vem antes.
function buscar(D,t,max=7){
 const q=norm(t);if(q.replace(/ /g,'').length<3)return [];const w=q.split(' '),I=indice(D),r=[];
 I.forEach((x,i)=>{if(w.every(k=>x.t.includes(' '+k)))r.push([i,(60+D.gente[i][5])*(x.n===' '+q?1.4:x.n.startsWith(' '+q+' ')?1.2:w.every(k=>x.n.includes(' '+k))?1:.45)])});
 return r.sort((a,b)=>b[1]-a[1]).slice(0,max).map(x=>x[0])
}

// ---------- Lado B
// Um pedido é {t, sim, tal}: quem cumpre com prova e quem talvez cumpra. Quem está em dúvida não vale ponto nem conta como erro.
const doClube=(D,c)=>prep(D,'clube'+c,()=>{const s=new Set,t=new Set;D.gente.forEach((p,i)=>{if(p[6].some(x=>x[0]===c))s.add(i);else if(p[7].includes(c)||p[4]>'B')t.add(i)});return {s,t}});
const doCrit=(D,id)=>prep(D,'crit'+id,()=>{const c=D.crit.find(x=>x[0]===id);const t=new Set(c[5]);if(/^p_/.test(id))D.gente.forEach((p,i)=>{if(p[4]>'B')t.add(i)});return {s:new Set(c[4]),t,txt:c[1],regra:c[6],fonte:c[7]}});
function junta(a,b){const sim=new Set,tal=new Set;for(const i of [...a.s,...a.t]){const x=a.s.has(i),y=b.s.has(i);if(x&&y)sim.add(i);else if((x||a.t.has(i))&&(y||b.t.has(i)))tal.add(i)}return {sim,tal}}
const GRANDES=12,no=n=>(/^(Ponte|Chape)/.test(n)?'na ':'no ')+n;
const liga=t=>' e '+t.replace(/^jogou (?=n[ao]s? |em [A-Z])/,'');   // evita "jogou no X e jogou na Y"
const CRUZA=['p_ita','p_jap','p_ing','p_esp','p_por','p_fra','p_ale','p_ara','p_chn','p_mex','p_tur','p_ucr','p_arg','p_eua','n_ar','n_uy','n_py','n_co','copa','prata','cbf','artilheiro','venda','goleiro','lib','cdb','rodado'];
const DUPLAS=[['copa','p_jap'],['copa','p_ara'],['copa','p_chn'],['copa','p_tur'],['copa','p_por'],['copa','p_fra'],['copa','p_ale'],['copa','goleiro'],['prata','p_jap'],['prata','p_ara'],['prata','n_fora'],['artilheiro','p_jap'],['cbf','p_chn'],['venda','p_ing'],['venda','p_ita'],['venda','p_esp'],['prata','goleiro'],['p_ita','p_ing'],['p_jap','p_ita'],['p_esp','p_mex'],['p_ing','p_tur'],['lib','p_jap'],['cdb','p_ita'],['rodado','p_ing']];
const pedidos=D=>prep(D,'pedidos',()=>{
 const r=[],poe=(t,j,tipo,cs,regra)=>{const v=[...j.sim].sort((a,b)=>D.gente[b][5]-D.gente[a][5]);if(v.length<12||v.length>420||v.filter(i=>D.gente[i][5]>=300).length<5)return;r.push({t,...j,v,tipo,cs,regra})},cn=c=>D.clubes[c][0];
 for(let a=0;a<16;a++)for(let b=a+1;b<16;b++)if(a<GRANDES)poe('Jogou '+no(cn(a))+' e '+no(cn(b)),junta(doClube(D,a),doClube(D,b)),'clubes',[a,b],'Pelo menos um jogo profissional por cada clube. A base cobre quem ainda jogava em 1990 ou depois.');
 for(let a=0;a<GRANDES;a++)for(const c of CRUZA){const k=doCrit(D,c);poe('Jogou '+no(cn(a))+liga(k.txt),junta(doClube(D,a),k),/^p_/.test(c)?'pais':'feito',[a],k.regra+' Fonte: '+k.fonte+'.')}
 for(const [a,b] of DUPLAS){const x=doCrit(D,a),y=doCrit(D,b),t=x.txt+(/^jogou /.test(x.txt)?liga(y.txt):' e '+y.txt);poe(t[0].toUpperCase()+t.slice(1),junta(x,y),'dupla',[],x.regra+' '+y.regra+' Fontes: '+x.fonte+'; '+y.fonte+'.')}
 return r
});
// Raridade: a posição na fila de fama entre as respostas certas daquele pedido.
const NIVEIS=[[.12,1,'Óbvia'],[.3,2,'Boa'],[.55,4,'Rara'],[.8,7,'Lado B'],[1.01,10,'Baú']];
const nivel=(q,i)=>{const p=q.v.indexOf(i);return p<0?null:NIVEIS.findIndex(x=>(p+.5)/q.v.length<x[0])};
const julga=(q,i)=>q.sim.has(i)?'sim':q.tal.has(i)?'talvez':'nao';
function pedidosDe(D,n,sal,k,min=0,max=420){const r=sorte(sal,n),P=pedidos(D).filter(q=>q.v.length>=min&&q.v.length<=max),tipos=mistura(['clubes','pais','feito','dupla'],r),out=[];
 while(out.length<k){const t=tipos[out.length%4],q=escolhe(P.filter(x=>x.tipo===t),r);if(!out.includes(q)&&!out.some(o=>o.cs[0]!=null&&o.cs[0]===q.cs[0]))out.push(q)}return out}
// Seu Zé tira um nível por rodada; fala a verdade em três de cada quatro.
function duelo(D,n){const r=sorte('duelo',n);return {q:pedidosDe(D,n,'dueloq',5,25).map(q=>{const nv=[0,1,1,2,2,2,3,3,4][Math.floor(r()*9)],c=q.v.filter(i=>nivel(q,i)===nv&&D.gente[i][5]>=60),i=c.length?escolhe(c,r):q.v[Math.floor(q.v.length*.2)],verdade=r()<.75,forte=nivel(q,i)>=2;return {...q,ze:i,fala:forte===verdade}})}}

// ---------- Os Dez Mais
const lista=(D,n,v)=>D.listas[prep(D,'filaListas',()=>mistura([...D.listas.keys()],sorte('listas')))[(n*3+v)%D.listas.length]];
// Linha que um jogador ocupa: a primeira livre com o mesmo número dele. Empatados no décimo lugar disputam a mesma vaga.
function vaga(l,feitos,i){const x=l.l.find(y=>y[0]===i);if(!x)return -1;for(let k=0;k<10;k++)if(l.l[k][1]===x[1]&&feitos[k]==null)return k;return -2}
const naLista=(l,i)=>l.l.some(x=>x[0]===i);

// Vez do Seu Zé: lembra mais fácil dos primeiros da lista e às vezes se engana. Devolve a linha ou -1.
function zeDez(D,l,feitos,r){const L=[...Array(10).keys()].filter(k=>feitos[k]==null);if(!L.length||r()<.3)return -1;const p=L.map(k=>11-k),t=p.reduce((a,b)=>a+b,0);let x=r()*t;for(let i=0;i<L.length;i++)if((x-=p[i])<=0)return L[i];return L[0]}

// ---------- Tá Quente
const anos=(a,b)=>{const x=Math.max(a[1],b[1]),y=Math.min(a[2]||a[1],b[2]||b[1]);return x&&y>=x?[x,y]:null};
// Clube de número -1 aparece só entre as passagens em dúvida: [-1, de, até, país, nome].
const paisDe=(D,x)=>x[0]<0?x[3]:D.clubes[x[0]][1],paises=(D,l)=>new Set(l.map(x=>paisDe(D,x)).filter(Boolean));
const VIZ={'gol':[],'zag':['lat'],'lat':['zag','mei'],'mei':['lat','ata'],'ata':['mei']},NACS=[['n_ar','argentinos'],['n_uy','uruguaios'],['n_py','paraguaios'],['n_co','colombianos'],['n_cl','chilenos']];
// Conta de 27/12/2026 (regra D), escolhida pelo Marcos no protótipo zz_claude_melhorias\termometro. Sem regra, vale a conta antiga, só de somas: é a das partidas já começadas.
// Só desconta o que a base sabe: posição ou nascimento em branco, carreira parcial e passagem em dúvida nunca tiram ponto.
const PISO={D:-50,E:-50};
// Regra E (28/12/2026): a D com 11 posições e um nascimento que faltavam na base. Partida anterior usa os dados de antes: D.antes[i]=[ano, posição].
const ficha=(D,i,regra)=>{const x=regra!=='E'&&D.antes?.[i];return x?Object.assign([...D.gente[i]],{2:x[0],3:x[1]}):D.gente[i]};
const duvidas=(D,a)=>D.duv?.[a]?.[0]||[],emBranco=(D,a)=>D.duv?.[a]?.[1]||[],vao=l=>[Math.min(...l.map(x=>x[1]||9999)),Math.max(...l.map(x=>x[2]||x[1]))];
// D.fatos[i]=[clube principal, títulos, Copas, nacionalidade, prêmios, clube de hoje]; título é competição*10000+ano.
const COMP={1:'Brasileirão',2:'Copa do Brasil',3:'Libertadores',4:'Sul-Americana'},titulo=t=>COMP[Math.floor(t/1e4)]+' de '+t%1e4,PLURAL_PAIS={Argentina:'argentinos',Uruguai:'uruguaios',Paraguai:'paraguaios','Colômbia':'colombianos',Chile:'chilenos',Equador:'equatorianos',Peru:'peruanos',Venezuela:'venezuelanos','Bolívia':'bolivianos',Portugal:'portugueses'};
const e2=l=>l.join(', ').replace(/, ([^,]*)$/,' e $1');
function calorD(D,a,b,regra,extra){
 if(a===b)return {c:100,m:[]};
 const p=ficha(D,a,regra),q=ficha(D,b,regra),meu=extra?p[6].concat(extra):p[6],m=[],f=D.fatos?.[a]||[-1,[],[],0,[[],0],-1],h=D.fatos?.[b]||[-1,[],[],0,[[],0],-1];const lado=new Map,todos=new Set,nome=c=>D.clubes[c][0];
 // Tempo junto: os anos em que os dois estavam no mesmo clube, somando os clubes. Cada ano conta uma vez.
 for(const x of meu)for(const y of q[6])if(x[0]===y[0]){todos.add(x[0]);const t=anos(x,y);if(t){let s=lado.get(x[0]);if(!s)lado.set(x[0],s=new Set);for(let k=t[0];k<=t[1];k++)s.add(k)}}
 const comum=todos.size>0,n=new Set([...lado.values()].flatMap(s=>[...s])).size,cl=[...lado].sort((x,y)=>y[1].size-x[1].size).map(x=>x[0]),porAnos=n+(n>1?' anos':' ano');
 if(n){
  // Hoje: o clube atual dos dois é o mesmo e os dois têm jogo por ele em 2026. Vale sempre mais do que ter jogado junto no passado.
  const hj=f[5]>=0&&f[5]===h[5]&&lado.has(f[5]);
  m.push(hj?[Math.min(50,40+2*n),'Jogam juntos hoje: '+nome(f[5])+', '+porAnos+' lado a lado']:[Math.min(38,17+3*n),'Já jogaram juntos por '+porAnos+': '+e2(cl.slice(0,3).map(nome))])
 }
 // O segundo clube em que jogaram juntos também conta como outro clube: dividir mais um clube nunca pode tirar ponto.
 const o=[...todos].filter(c=>c!==(f[5]>=0&&f[5]===h[5]&&lado.has(f[5])?f[5]:cl[0]));if(o.length)m.push([Math.min(14,5+3*o.length),(n?'Outro clube em comum: ':'Clube em comum, em épocas diferentes: ')+o.slice(0,3).map(nome).join(', ')]);
 if(f[0]>=0&&f[0]===h[0])m.push([4,'O clube em que cada um mais jogou é o mesmo: '+nome(f[0])]);
 // Títulos: só com jogo comprovado pelo campeão naquela competição e naquele ano, ou titular na final. O mesmo ano e competição é sempre o mesmo time.
 const js=f[1].filter(t=>h[1].includes(t)),cs=[...new Set(f[1].map(t=>Math.floor(t/1e4)))].filter(c=>h[1].some(t=>Math.floor(t/1e4)===c));
 if(js.length)m.push([js.length>1?12:8,'Campeões juntos: '+e2(js.slice(0,2).map(titulo))+(js.length>2?' e mais '+(js.length-2):'')]);
 else if(cs.length)m.push([Math.min(6,cs.reduce((s,c)=>s+(c>2?4:2),0)),'Campeões da mesma competição, em times ou anos diferentes: '+e2(cs.map(c=>COMP[c]))]);
 if(p[3]&&q[3]){if(p[3]===q[3])m.push([28,'Mesma posição']);else if(VIZ[p[3]].includes(q[3]))m.push([11,'Posição vizinha'])}
 const d=p[2]&&q[2]?Math.abs(p[2]-q[2]):null;if(d!==null&&d<7)m.push([14-2*d,d?'Idade parecida: '+d+(d>1?' anos':' ano')+' de diferença':'Nasceram no mesmo ano']);
 const est=x=>x&&x!=='BR'&&x!=='?';if(est(f[3])&&f[3]===h[3])m.push([10,PLURAL_PAIS[f[3]]?'Os dois são '+PLURAL_PAIS[f[3]]:'Mesma nacionalidade: '+f[3]]);else if(f[3]&&h[3]&&f[3]!=='BR'&&h[3]!=='BR')m.push([4,'Os dois são estrangeiros']);
 const cj=f[2].filter(y=>h[2].includes(y));if(cj.length)m.push([6,'Foram à mesma Copa pelo Brasil: '+e2(cj.slice(0,3))]);else if(f[2].length&&h[2].length)m.push([3,'Os dois foram à Copa pelo Brasil, em anos diferentes']);
 const Q=paises(D,q[6]),pc=[...paises(D,meu)].filter(x=>Q.has(x));if(pc.length)m.push([Math.min(6,2+2*pc.length),'Jogaram no mesmo país de fora: '+pc.slice(0,3).join(', ')]);
 const sj=f[4][0].filter(y=>h[4][0].includes(y));if(sj.length)m.push([4,'Na seleção do Brasileirão no mesmo ano: '+e2(sj.slice(0,3))]);if(f[4][1]&&h[4][1])m.push([3,'Os dois foram artilheiros do Brasileirão']);
 // O que tira: só de quem não tem nenhum clube em comum, e só o que a base sabe.
 if(!comum&&!duvidas(D,a).some(x=>q[6].some(y=>y[0]===x[0]))){
  if(p[3]&&q[3]&&p[3]!==q[3]){if(p[3]==='gol'||q[3]==='gol')m.push([-20,'Um é goleiro, o outro é de linha']);else if([p[3],q[3]].sort().join()==='ata,zag')m.push([-14,'Um é zagueiro, o outro é atacante'])}
  if(d>9)m.push([-Math.min(14,2*(d-9)),'Idade distante: '+d+' anos de diferença']);
  if(f[3]&&h[3]&&(f[3]==='BR')!==(h[3]==='BR'))m.push([-6,'Um é brasileiro, o outro é estrangeiro']);
  if(p[4]<'D'&&p[6].length&&q[6].length){const v=D.duv?.[a]?.[2]||vao(p[6]),w=vao(q[6]);if(v[0]>w[1]||w[0]>v[1])m.push([-10,'Carreiras que nunca se cruzaram'])}
 }
 m.sort((x,y)=>Math.abs(y[0])-Math.abs(x[0]));return {c:Math.max(PISO.D,Math.min(99,m.reduce((s,x)=>s+x[0],0))),m}
}
// Calor e os motivos, do mais forte ao mais fraco: [pontos, frase]. extra: passagens em dúvida, para saber quanto a nota mudaria com elas.
function calor(D,a,b,regra,extra){
 if(PISO[regra])return calorD(D,a,b,regra,extra);
 if(a===b)return {c:100,m:[]};const p=ficha(D,a,regra),q=ficha(D,b,regra),meu=extra?p[6].concat(extra):p[6],m=[];let junto=null,outros=new Map;
 for(const x of meu)for(const y of q[6])if(x[0]===y[0]){const t=anos(x,y);if(t&&(!junto||t[1]-t[0]>junto[1][1]-junto[1][0]))junto=[x[0],t];outros.set(x[0],1)}
 if(junto){outros.delete(junto[0]);const [i,f]=junto[1];m.push([f>i?40:34,'Mesmo clube na mesma época: '+D.clubes[junto[0]][0]+', '+(f>i?i+' a '+f:i)])}
 const o=[...outros.keys()];if(o.length)m.push([Math.min(20,12*Math.min(1,o.length)+6*(o.length-1)),(junto?'Outro clube em comum: ':'Clube em comum, em épocas diferentes: ')+o.slice(0,3).map(c=>D.clubes[c][0]).join(', ')]);
 if(p[3]&&q[3]){if(p[3]===q[3])m.push([18,'Mesma posição']);else if(VIZ[p[3]].includes(q[3]))m.push([8,'Posição vizinha'])}
 if(p[2]&&q[2]){const d=Math.abs(p[2]-q[2]);if(d<10)m.push([18-2*d,d?'Idade parecida: '+d+(d>1?' anos':' ano')+' de diferença':'Nasceram no mesmo ano'])}
 const Q=paises(D,q[6]),pc=[...paises(D,meu)].filter(x=>Q.has(x));if(pc.length)m.push([Math.min(10,7+3*(pc.length-1)),'Jogaram no mesmo país de fora: '+pc.slice(0,3).join(', ')]);
 for(const [k,t] of NACS){const s=doCrit(D,k).s;if(s.has(a)&&s.has(b))m.push([10,'Os dois são '+t])}
 m.sort((x,y)=>y[0]-x[0]);return {c:Math.min(99,m.reduce((s,x)=>s+x[0],0)),m}
}
// A lacuna do palpite muda a nota com este escondido? null: não muda.
// passagem: a base tem clube sem jogo comprovado que o escondido também tem (ou no mesmo país de fora); c é a nota se ele valer. parte: só há fontes parciais. anos: ano sem clube conhecido.
function lacuna(D,a,b,regra){
 if(a===b)return null;const q=D.gente[b],cs=new Set(q[6].map(x=>x[0])),ps=paises(D,q[6]),l=duvidas(D,a).filter(x=>cs.has(x[0])||ps.has(paisDe(D,x)));
 if(l.length){const c=calor(D,a,b,regra,l).c;if(c!==calor(D,a,b,regra).c)return {tipo:'passagem',c,l}}
 if(D.gente[a][4]>='D')return {tipo:'parte'};
 return emBranco(D,a).length?{tipo:'anos',anos:emBranco(D,a)}:null
}
const segredos=D=>prep(D,'segredos',()=>D.gente.map((p,i)=>i).filter(i=>{const p=D.gente[i];return p[4]<='B'&&p[5]>=600&&p[3]&&p[2]&&p[6].length>1}));
const fila=(D,sal,n)=>{const L=prep(D,'fs'+sal,()=>mistura(segredos(D),sorte('segredo',sal)));return L[n%L.length]};
const termometro=(D,n)=>({x:fila(D,'t',n)});   // sem nome de saída: a pessoa começa do zero
const FAIXAS=[[80,'Fervendo'],[60,'Quente'],[40,'Morno'],[20,'Frio'],[0,'Gelado'],[-99,'Abaixo de zero']],faixa=c=>c===100?'É ele':FAIXAS.find(f=>c>=f[0])[1];
// Seu Zé lembra das contas só por alto: guarda quem combina com os palpites da mesa, com folga, e às vezes chuta.
// Com a escala mais comprida, o erro dele cresce junto: medido por robôs para ele ganhar tanto quanto antes.
const ERRO_ZE={D:[13.5,7.5],E:[13.5,7.5]};
function palpiteZe(D,x,feitos,n,regra){const [erro,folga]=ERRO_ZE[regra]||[11,6];
 const r=sorte('ze',n,feitos.length),ja=new Set(feitos.map(f=>f[0])),L=segredos(D).filter(i=>!ja.has(i));let c=L.filter(i=>feitos.every(f=>Math.abs(calor(D,f[0],i,regra).c-f[1])<=erro+folga*r()));
 if(!c.length)c=L;if(r()<.25){const m=feitos.reduce((a,b)=>b[1]>a[1]?b:a);const v=L.filter(i=>calor(D,m[0],i,regra).c>=30);if(v.length)c=v}return escolhe(c,r)
}
const contra=(D,n)=>{const x=fila(D,'z',n+17),t=mistura(segredos(D).filter(i=>i!==x),sorte('zi',n));return {x,ini:t.find(i=>{const k=calor(D,i,x).c;return k>=15&&k<=35})}};
return {norm,sorte,mistura,escolhe,buscar,pedidos,NIVEIS,nivel,julga,duelo,lista,vaga,naLista,zeDez,PISO,calor,lacuna,faixa,segredos,termometro,contra,palpiteZe,doCrit}
})();
return M
})();
