// Conexões: temas dos grupos. Cada desafio junta quatro temas de tipos diferentes, e cada jogador só serve para o próprio grupo.
// Um tema tem: tipo, d (dificuldade de 1 a 4), t (título), c (clubes que ganham escudo), ok(p) e sabe(p).
// "sabe" diz se a base tem o dado para julgar aquele jogador. Sem o dado, ele não entra no desafio.
const CLASSICOS=[['Grêmio','Internacional','Gre-Nal'],['Flamengo','Fluminense','Fla-Flu'],['Flamengo','Vasco','Clássico dos Milhões'],['Botafogo','Fluminense','Clássico Vovô'],['Botafogo','Flamengo','Clássico da Rivalidade'],['Vasco','Fluminense','Clássico dos Gigantes'],['Vasco','Botafogo','Clássico da Amizade'],['Corinthians','Palmeiras','Derby Paulista'],['Corinthians','São Paulo','Majestoso'],['Palmeiras','São Paulo','Choque-Rei'],['Santos','Corinthians','Clássico Alvinegro'],['Santos','São Paulo','San-São'],['Santos','Palmeiras','Clássico da Saudade'],['Cruzeiro','Atlético-MG','Clássico Mineiro'],['Bahia','Vitória','Ba-Vi'],['Athletico-PR','Coritiba','Atletiba'],['Fortaleza','Ceará','Clássico-Rei'],['Sport','Náutico','Clássico dos Clássicos'],['Sport','Santa Cruz','Clássico das Multidões'],['Náutico','Santa Cruz','Clássico das Emoções'],['Goiás','Vila Nova','Derby do Cerrado'],['Guarani','Ponte Preta','Derby Campineiro'],['Avaí','Figueirense','Clássico de Florianópolis']];
// Só jogador conhecido, em atividade ou aposentado, na ordem da fama: jogos nos doze grandes, Copas, seleção e a lista de Por onde andei?. São números da base histórica.
const CONEXOES_FAMOSOS=[494,510,8844,501,502,2423,506,5306,643,2803,2707,9803,702,8219,2343,10288,499,554,5236,2440,512,521,2449,509,10068,7704,9430,2452,522,7101,8429,2419,9237,496,5778,10553,2641,7520,2648,2382,4438,495,2384,5636,5569,737,2510,808,2375,5509,2397,704,2380,2347,625,9177,7528,10792,556,11107,588,5890,2511,560,8243,645,2372,2458,2437,514,2434,5680,5202,2427,2517,2807,7792,2454,2430,7771,8756,623,2540,2700,7525,7775,7105,763,2410,2348,2436,2344,691,2379,2599,5849,2451,3859,2646,11191,7936,2753,2394,590,6094,721,613,2392,6194,619,2809,2359,2489,5445,11620,5593,8500,679,2459,9857,11829,7768,7,8158,681,2703,604,8805,5326,541,2431,2395,9025,5299,2535,2569,2509,2607,2656,5351,2501,5641,593,2468,2409,3339,2512,585,2499,9176,9218,729,7103,2504,7104,7702,2528,2708,5549,2514,5667,2383,2456,3291,6133,546,2353,3191,5816,2371,547,8923,508,7100,742,2446,3084,6159,2513,5335,2640,675,2717,2412,2714,7802,7791,8155,587,2534,2349,543,2350,2818,5473,500,8629,2792,2376,3295,2474,5497,9772,1706,2562,2566,2833,5878,793,7461,8507,5634,731,9196,2413,2506,2576,2447,532,5928,2477,2369,2486,2483,5191,5621,2396,565,8857,3521,563,10099,5428,3603,644,8410,614,2345,848,8156,5981,540,9738,2438,2553,572,8501,695,2627,2351,5597,5244,5219,2723,2363,6173,2986,7789,762,7102,2673,586,550,2519,2865,8430,611,5213,2400,4337,5719,2469,2806,2699,603,891,3133,2,8513,5895,4261,2366,520,11447,536,2368,2764,8514,2784,2879,7092,749,8729,12140,2432,5388,12252,516,2507,3218,5626,8407,3380,8966,2813,2492,3630,2810,9240,6017,809,2387,12702,8431,5085,5591,2537,669,7521,2577,528,577,3602,5594,8189,2465,657,12143,8724,2515,830,5620,10807,2552,8708,503,2442,6302,9239,2393,8372,527,2677,4395,2503,2558,5245,2555,2373,6018,523,7517,4597,2445,11277,2747,5635,2794,4994,569,3313,5261,5491,5567,2488,526,5404,595,254,531,693,740,2481,9804,2356,889,551,4204,5093,2425,853,9368,5693,7845,9201,9222,728,2843,10169,2399,7519,237,2472,7501,2667,2885,558,2622,8710,2962,117,2683,2365,2831,3023,9725,5622,5875,760,2778,34,3022,5505,10825,2404,2470,5829,2471,1950,43,2573,5738,24417,5382,1943,8597,8949,3002,544,7106,11081,2508,5625,641,2579,7522,8148,2594,2591,2420,3074,575,3111,2657,7099,713,9546,829,6061,192,8709,11867,8506,5437,723,3666,2874,3482,673,2429,739,49,2842,537,770,2560,654,698,3801,5628,580,583,5924,2490,8376,5251,2484,7093,11613,3044,8143,2897,3312,2711,3493,724,2479,7128,71,2633,6186,2971,9,2109,6153,6301,13031,5726,621,3810,8777,116,5402,2682,4045,143,2531,3146,4214,5978,9441,5433,5679,7158,150,2415,22,875,2866,9389,5398,511,3593,4052,2364,2520,2770,6182,697,892,5967,3164,683,2571,3776,8551,803,5696,8169,6212,2906,3288,10117,9324,3068,3805,155,1726,2450,690,6072,1800,27,5440,4246,817,4948,8737,2374,66,4006,498,5536,5360,2424,504,2418,649,9741,2716,689,2426,1573,2362,8677,2757,748,4531,2787,5862,3195,700,3752,799,5178,20,8744,2093,8401,1585,2663,823,3552,647,10163,631,630,8552,2549,9969,3408,2871,8380,2563,10979,515,1853,2779,3393,16,3103,2357,2457,1281,2177,5639,5592,9781,2769,671,2672,242,2644,5477,6294,10637,8505,7526,3895,4047,3323,534,1881,5457,7189,766,2385,5291,5844,2532,11276,732,2735,663,10047,609,4627,3445,2688,3723,4995,3057,864,12878,2370,610,3127,5218,13018,3179,3096,2543,2615,114,878,2408,570,716,507,2761,2856,828,2439,2938,879,656,2609,5791,2857];
const GRANDES=[['três dos quatro grandes do Rio',['Flamengo','Vasco','Fluminense','Botafogo']],['três dos quatro grandes de São Paulo',['Corinthians','Palmeiras','São Paulo','Santos']]];
const FUTEBOL={PT:'português',AR:'argentino',JP:'japonês',IT:'italiano',ES:'espanhol',UY:'uruguaio',CO:'colombiano',MX:'mexicano',CN:'chinês',KR:'sul-coreano',PY:'paraguaio',US:'dos Estados Unidos',CL:'chileno',TR:'turco',GR:'grego',SA:'da Arábia Saudita',GB:'britânico',FR:'francês',AE:'dos Emirados Árabes',DE:'alemão',EC:'equatoriano',RU:'russo',UA:'ucraniano',QA:'do Catar',NL:'holandês',BE:'belga',CH:'suíço',TH:'tailandês'};
const GENTIO={'Argentina':'Argentinos','Colômbia':'Colombianos','Uruguai':'Uruguaios','Chile':'Chilenos','Paraguai':'Paraguaios','Equador':'Equatorianos','Portugal':'Portugueses','Peru':'Peruanos','Venezuela':'Venezuelanos','Bolívia':'Bolivianos'};
const ESTADO=/(^|\s)(paulista|baiano|bahia|gaúcho|carioca|mineiro|pernambuco|pernambucano|paraíba|paraibano|capixaba|goiano|paraense|cearense|ceará|maranhão|alagoano|sergipano|potiguar|catarina|paraná|piauí|acreano|amazonas|brasília)(\s|$)/i;
// Ano de nascimento não é mais tema: de 30/12/2026 em diante no dia, e já no treino. No 1x1, vale o dia em que o duelo nasceu (número de dias desde 1970), para os dois receberem o mesmo desafio.
const conexoesDeAntes=()=>typeof duelo!=='undefined'&&duelo?duelo.dia<20817:typeof mode!=='undefined'&&mode==='dia'&&dateKey()<'2026-12-30';
let listaTemas=null,temasDeAntes=false,criarTema,indiceClube;
const temasPorAno={},anosTema=()=>isHB?[ANO_INICIAL,ANO_ATUAL]:isEl?[2026,2026]:[2018,2025];
// O elenco de um clube num ano. Só é montado quando sorteado, porque percorre a base inteira.
function temasDoAno(a){
 montarTemas();if(temasPorAno[a])return temasPorAno[a];
 const T=temasPorAno[a]=[];
 for(const t of elencoDoAno(a)){
  if(!GRADE_BR.includes(t.team))continue;const s=new Set(t.ids);
  const estava=p=>isHB?p.carreira.some(r=>r.c===t.team&&r.ini<=a&&r.fim>=a)||a===ANO_ATUAL&&p.atual.includes(t.team):p.history.some(h=>h[0]===t.team&&h[1]===a);
  criarTema('elenco',2,(artigo(clubs[t.team])==='a'?'Da ':'Do ')+clubs[t.team]+' de '+a,estava,{c:[t.team],sabe:p=>s.has(p.id)||!estava(p),de:indiceClube(t.team),em:T})
 }
 return T
}
function montarTemas(){
 const antes=conexoesDeAntes();if(listaTemas&&temasDeAntes===antes)return listaTemas;
 temasDeAntes=antes;for(const a in temasPorAno)delete temasPorAno[a];
 const sig=n=>siglaDe(n),fama=isHB?80:isEl?24:25,simples=p=>p.keys[0];
 // Quem tem o mesmo nome de outro jogador conhecido fica de fora: na peça não daria para saber quem é.
 // Com a lista de conhecidos, basta não haver outro conhecido com o mesmo nome: a foto está na peça.
 const lugar=isHB&&!antes?new Map(CONEXOES_FAMOSOS.map((id,i)=>[id,i])):null;
 const vezes=new Map();for(const p of players)if(lugar?lugar.has(p.id):p.count>=(isHB?30:0))vezes.set(simples(p),(vezes.get(simples(p))||0)+1);
 const bons=players.filter(p=>sorteavel(p)&&(lugar?lugar.has(p.id):p.count>=fama)&&vezes.get(simples(p))===1&&p.n.length<=22),T=[],conhecido=new Set(bons.map(p=>p.id));
 if(lugar)bons.sort((a,b)=>lugar.get(a.id)-lugar.get(b.id));
 const novo=(tipo,d,t,ok,{c=[],sabe=()=>true,de=bons,em=T}={})=>{if(de.length<6)return;const ids=de.filter(p=>sabe(p)&&ok(p)).map(p=>p.id);if(ids.length>=6)em.push({tipo,d,t,c,ok,sabe,ids})};
 const no=n=>'n'+artigo(n)+' '+n,jogou=(p,c)=>p.teams.includes(c)||p.roster.includes(c);
 // Índice por clube: evita percorrer a base inteira para cada tema.
 const doClube={};for(const p of bons)for(const c of new Set([...p.teams,...p.roster]))(doClube[c]??=[]).push(p);const lista=c=>doClube[c]||[];
 const temPos=p=>posicoes(p).length>0,gol=p=>posicoes(p)[0]==='gol';
 for(const c of pool){
  const n=clubs[c],top=GRADE_BR.includes(c);
  novo('clube',top?1:2,'Jogaram '+no(n),p=>jogou(p,c),{c:[c],de:lista(c)});
  if(top)novo('goleiro',2,'Goleiros que jogaram '+no(n),p=>gol(p)&&jogou(p,c),{c:[c],sabe:temPos,de:lista(c)});
 }
 for(const [a,b,nome] of CLASSICOS){const x=sig(a),y=sig(b);if(x&&y)novo('rivais',2,'Jogaram nos dois lados: '+nome,p=>jogou(p,x)&&jogou(p,y),{c:[x,y],de:lista(x)})}
 for(const [t,ns] of GRANDES){const cs=ns.map(sig).filter(Boolean);novo('grandes',3,'Passaram por '+t,p=>cs.filter(c=>jogou(p,c)).length>=3,{c:cs})}
 // Nomes: o que está escrito na peça e o nome de batismo, que não está.
 const fim=(p,x)=>p.n.toLowerCase().split(' ').some(w=>w.length>x.length+1&&w.endsWith(x));
 novo('nome',2,'Têm um apelido ou nome em -inho',p=>fim(p,'inho'));
 novo('nome',2,'Têm um nome que termina em -ão',p=>fim(p,'ão'));
 // Apelido que diz de que estado a pessoa é também saiu.
 if(antes)novo('nome',2,'Levam um estado ou sua gente no nome',p=>ESTADO.test(p.n));
 novo('nome',3,'Apelido de sílaba dobrada',p=>/^([a-z]{2})\1$/.test(simples(p)));
 novo('nome',3,'Nome de até quatro letras',p=>/^\S{2,4}$/.test(p.n));
 novo('nome',2,'Têm Júnior no nome',p=>/(^|\s)j[uú]nior(\s|$)/i.test(p.n));
 const batismo=p=>p.full.trim().split(' ')[0],temBatismo=p=>p.full!==p.n&&p.full.includes(' '),semAcento=new Map(bons.map(p=>[p.id,norm(batismo(p))]));
 const conta={};for(const p of bons){const b=semAcento.get(p.id);if(temBatismo(p)&&!simples(p).includes(b))(conta[b]??=[]).push(batismo(p))}
 for(const [x,l] of Object.entries(conta))if(l.length>=6&&x.length>3)novo('batismo',4,'O nome de batismo começa com '+l[0],p=>(semAcento.get(p.id)??norm(batismo(p)))===x&&!simples(p).includes(x),{sabe:temBatismo});
 if(isHB){
  const pais={};for(const [iso,cs] of Object.entries(TEMAS_BASE.paises))for(const c of cs)pais[c]=iso;
  const paisesDe=new Map(bons.map(p=>[p.id,new Set(p.teams.map(c=>pais[c]).filter(Boolean))])),la=(p,iso)=>!!paisesDe.get(p.id)?.has(iso);
  for(const [iso,nome] of Object.entries(FUTEBOL)){
   novo('pais',2,'Jogaram no futebol '+nome,p=>la(p,iso));
   const de=bons.filter(p=>la(p,iso));
   for(const c of GRADE_BR)novo('dupla',4,'Jogaram '+no(clubs[c])+' e no futebol '+nome,p=>jogou(p,c)&&la(p,iso),{c:[c],de});
  }
  const sem=new Set(TEMAS_BASE.semNac),sabeNac=p=>!sem.has(p.id);
  for(const [n,nome] of Object.entries(GENTIO)){const s=new Set(TEMAS_BASE.nac[n]||[]);novo('nacao',2,nome+' que jogaram no Brasil',p=>s.has(p.id),{sabe:sabeNac})}
  for(const c of HB.clubes)if(c[2]&2&&!(c[2]&4))novo('exterior',3,'Passaram pelo mesmo clube do exterior: '+(NOME_SUL[c[1]]||c[1]),p=>jogou(p,c[0]),{c:[c[0]],de:lista(c[0])});
  // Titulares de uma final, somando os jogos de ida e volta.
  const finais={};for(const e of ESCALACOES)if(/^Final/.test(e.f)){const f=finais[e.c+e.y+e.t]??={e,ids:new Set()};e.x.forEach(v=>f.ids.add(v[2]))}
  for(const {e,ids} of Object.values(finais))novo('final',3,'Titulares '+(artigo(e.t)==='a'?'da ':'do ')+e.t+' na final: '+COPAS[e.c]+' de '+e.y,p=>ids.has(p.id),{c:[sig(e.t)].filter(Boolean),de:[...ids].map(i=>byId[i]).filter(p=>p&&conhecido.has(p.id)).sort((a,b)=>lugar?lugar.get(a.id)-lugar.get(b.id):b.count-a.count)});
  if(antes)for(let a=1968;a<=2004;a++)novo('ano',4,'Nasceram em '+a,p=>p.ano===a,{sabe:p=>p.ano>0});
  novo('rodado',3,'Jogaram em 15 clubes ou mais',p=>p.teams.length>=15,{sabe:p=>p.teams.length>=15||p.teams.length<=10});
 }
 criarTema=novo;indiceClube=lista;
 return listaTemas=T
}
// Peso de cada tipo no sorteio. Tipo com poucos temas pesa menos, para não se repetir todo dia.
const PESO_TEMA={clube:3,goleiro:2,rivais:4,grandes:2,nome:3,batismo:2,pais:4,dupla:2,nacao:3,exterior:3,final:3,ano:2,rodado:1,elenco:2};
// fora: quem já saiu em O Infiltrado no mesmo dia, para um jogo não entregar o outro.
// Só entra quem mostra o rosto durante a partida, a pedido do Marcos em 24/12/2026. Sem o índice das fotos, não há como saber, e ninguém sai.
function temRosto(id){
 if(typeof numeroFoto!=='function'||!TEM_FOTOS)return true;
 const h=numeroFoto(id);return !!h&&!ROSTO_SEM_COR.has(h)&&FOTOS.h[h].length>=8
}
function conexoesNovas(rand,fora=new Set()){
 const T=montarTemas(),porTipo={},[de,ate]=anosTema();for(const t of T)(porTipo[t.tipo]??=[]).push(t);
 const pesos=[...Object.entries(porTipo).map(([t,l])=>[t,Math.min(PESO_TEMA[t],l.length/4)]),['elenco',PESO_TEMA.elenco]],total=pesos.reduce((n,x)=>n+x[1],0),facil=t=>t.d<=2;
 const sorteia=()=>{let r=rand()*total;for(const [t,p] of pesos)if((r-=p)<0)return t;return pesos[0][0]};
 for(let i=0;i<4000;i++){
  const tipos=[sorteia(),sorteia(),sorteia(),sorteia()];
  // Só "jogou no clube" e "do elenco de" podem aparecer duas vezes no mesmo desafio.
  if(tipos.some((t,n)=>tipos.indexOf(t)!==n&&(!['clube','elenco'].includes(t)||tipos.filter(x=>x===t).length>(isHB?1:2))))continue;
  const escolha=l=>l[Math.floor(rand()*l.length)],ts=tipos.map(t=>escolha(t==='elenco'?temasDoAno(de+Math.floor(rand()*(ate-de+1))):porTipo[t]));
  if(!ts.every(Boolean))continue;
  const dif=ts.reduce((n,t)=>n+t.d,0);
  if(new Set(ts).size<4||!ts.some(facil)||dif>11||dif<6)continue;
  // Dois temas com o mesmo clube confundem sem graça.
  const cs=ts.flatMap(t=>t.c);if(new Set(cs).size<cs.length)continue;
  const usados=new Set(),grupos=[];
  for(const t of ts){
   const serve=t.ids.filter(id=>{const p=byId[id];return !usados.has(id)&&!fora.has(id)&&temRosto(id)&&ts.every(o=>o===t||o.sabe(p)&&!o.ok(p))});
   if(serve.length<4)break;
   // Os mais conhecidos primeiro, com algum sorteio entre eles.
   const quatro=mix(serve.slice(0,Math.max(8,Math.ceil(serve.length*.4))),rand).slice(0,4);
   quatro.forEach(id=>usados.add(id));grupos.push({t:t.t,c:t.c,d:t.d,tipo:t.tipo,ids:quatro})
  }
  if(grupos.length<4)continue;
  grupos.sort((a,b)=>a.d-b.d);
  return {groups:grupos,ids:mix(grupos.flatMap(x=>x.ids),rand)}
 }
 throw Error('Sem conexões')
}
// Os quatro têm um tema de verdade em comum, mesmo fora do gabarito de hoje?
function temaEmComum(ids){const ps=ids.map(id=>byId[id]);return montarTemas().find(t=>ps.every(p=>t.sabe(p)&&t.ok(p)))}
