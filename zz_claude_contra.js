/* 1x1 contra o rival (30/12/2026): nos dez jogos contra o Seu Zé, quem joga no lugar dele é o adversário.
   Um arquivo só, na raiz, para todos os modos. Ele não muda os jogos: quando a partida é de um desafio 1x1 (duelo.contra), põe a jogada do rival onde o jogo pediria a do Seu Zé.
   Cada aparelho guarda duas listas de jogadas, a minha e a do rival (s.c.m e s.c.a), e refaz a partida a partir delas. O banco só guarda as listas e diz de quem é a vez (zz_claude_9_contra_o_rival.sql).
   Quem criou o desafio começa o 1º jogo, o 3º...; quem aceitou, os outros. No aparelho de quem não começa, a mesa sai espelhada: "Você" é sempre quem está com o aparelho na mão.
   Dois jogos não têm vez: no Duelo Lado B e no Bingo, cada um joga a sua parte, e as duas se comparam. */
const Contra=(()=>{
'use strict';
const SEG=30000,FOLGA=15000,DEZ={10:'domino-de-boteco',11:'duvido',13:'truco-do-boleiro',27:'bingo-do-seu-ze',38:'rouba-monte',39:'par-ou-impar',40:'deixa-que-eu-deixo',49:'duelo-lado-b',51:'duelo-dos-dez',53:'quente-contra-o-ze'};
const {plural,espera,salva,terminar,redesenhar,tremer,botao}=Novos.pecas;
const vale=i=>!!DEZ[i]&&slugs[i]===DEZ[i],on=()=>typeof duelo!=='undefined'&&!!duelo?.contra&&k>=0&&!!s&&!!s.c;
const duelar=()=>Duelo._.vistos[duelo.id],rival=()=>{const d=duelar();return d&&(d.lado===2?d.criador:d.rival)},nome=()=>rival()?.nome||'o rival',Nome=()=>{const n=nome();return n==='o rival'?'O rival':n},vivo=()=>!!duelo.vivo,comeco=()=>duelo.contra.comeco;
// P é a partida aberta; R diz que as jogadas estão sendo refeitas, sem gravar nem mandar de novo.
let P=null,R=false,fila=false;
const JOGOS={},ad=()=>JOGOS[DEZ[k]];
const obj=id=>Novos.LISTA.find(j=>j.id===id);
// Põe f no lugar de um pedaço do jogo, só enquanto a partida é contra o rival. O primeiro argumento de f é o pedaço original.
const troca=(j,n,f)=>{const o=j[n];j[n]=function(...a){return on()&&JOGOS[j.id]===ad()?f.call(this,o.bind(this),...a):o.apply(this,a)}};
const manda=m=>{if(R)return;s.c.m.push(m);if(!fila){fila=true;setTimeout(()=>{fila=false;if(P&&on()){P.minhaHora=Date.now();guardar();conversa()}},0)}};
// Depois que o save() do jogo roda, e antes de a tela ser refeita: é a hora de acertar o que o motor fez pensando só em um lado.
function noSalvar(f,g){const velho=save;save=()=>{save=velho;f();velho()};try{return g()}finally{save=velho}}
const eu=()=>'Você',conta=(n,a,b)=>n+' '+(n===1?a:b);

// ---------- 10. Dominó
{const id='domino-de-boteco',j=obj(id);
 const diz=q=>{const c=s.log.at(-1),f=s.fala||'',n=Nome();let m;
  if(!q)return c==='e'?'Você encaixou.':c==='p'?'Você passou.':(m=/^(.*) não jogou (.*)! Leva (.*) de presente\.$/.exec(f))?'Você errou: '+m[1]+' não jogou '+m[2]+'. Recebeu '+m[3]+'.':(m=/^Tinha sim! (.*) jogou (.*)\. Leva (.*)\.$/.exec(f))?'Você tinha: '+m[1]+' jogou '+m[2]+'. Recebeu '+m[3]+'.':'Você recebeu uma pedra.';
  return c==='-'?n+' passou.':(m=/^Jurava que (.*) tinha jogado (.*)\. Fico com (.*)\.$/.exec(f))?n+' errou: '+m[1]+' não jogou '+m[2]+'. Recebeu '+m[3]+'.':(m=/Opa, (.*) jogou (.*)! Fico com (.*)\.$/.exec(f))?n+' tinha: '+m[1]+' jogou '+m[2]+'. Recebeu '+m[3]+'.':(m=/^(.*) jogou (.*?)\. (?:Só falta uma!|Agora é .*)$/.exec(f))?n+' encaixou '+m[1]+', que jogou '+m[2]+'.'+(s.e.dele.length===1?' Só falta uma!':''):n+' jogou.'};
 troca(j,'inicio',function(o){o();if(!comeco()){const e=s.e;[e.mao,e.dele]=[e.dele,e.mao];e.vez=1}});
 troca(j,'zeVez',()=>roda());
 troca(j,'faz',function(o,q,a,p){if(q===0&&!R){if(s.done||s.e.vez!==0)return;manda([a,p])}try{o(q,a,p)}finally{s.c.f=diz(q)}});
 JOGOS[id]={vez:()=>s.done||s.e.fim!=null?'fim':s.e.vez?'ele':'eu',depois(){return this.vez()},aplica:m=>j.faz(1,m[0],m[1]),refaz:m=>j.faz(0,m[0],m[1]),placar:()=>s.e.dele.length-s.e.mao.length,tempo:()=>j.naoTenho(),
  fala:()=>s.c.f||(s.e.vez?Nome()+' começa.':'Você começa.'),texto:()=>'Você com '+conta(s.e.mao.length,'pedra','pedras')+', '+nome()+' com '+s.e.dele.length+'.'+(s.fechou==='travou'?' A mesa travou.':''),
  regra:'Encaixe quem jogou no clube de uma das pontas. Errou, recebe uma pedra do rival.',
  passos:['Escolha um jogador da sua mão e uma das duas pontas. Se ele jogou no clube da ponta, a pedra encaixa.','A pedra vira e mostra outro clube dele, que passa a ser a ponta nova: entre os oito clubes da mesa, o que ele mais defendeu.','Errou? Você recebe uma pedra do rival e perde a vez. Para ele vale igual.','Não tem ninguém? Toque em Não tenho. Se tinha, recebe uma pedra também.','As duas mãos ficam abertas: ele vê a sua, e você vê a dele.','Ganha quem ficar sem pedra. Se ninguém tiver o que jogar, ganha quem tem menos. Empate não vale gol.']}
}

// ---------- 13. Truco
{const id='truco-do-boleiro',j=obj(id),ALVO=j.ALVO;let espelho=null;
 const turno=()=>s.mesa[1]==null&&(s.mesa[0]!=null||s.lider===1)?'ze':'eu',seguinte=()=>Math.max(...s.placar)>=ALVO?'fim':((s.mao+1)%2===0)===comeco()?'eu':'ele',ponto=v=>v===3?'truco':'seis';
 troca(j,'cartas',function(o){const c=o();if(comeco())return c;if(espelho?.de!==c)espelho={de:c,minha:c.dele,dele:c.minha,vira:c.vira};return espelho});
 troca(j,'darCartas',function(o){o();if(!comeco()){s.lider=1-s.lider;s.fase=s.lider?'ze':'eu'}s.c.f=''});
 troca(j,'zeJoga',()=>roda());
 // Força igual: no original a carta é do Seu Zé; entre duas pessoas, leva quem jogou primeiro.
 troca(j,'compara',function(o){const c=this.cartas(),a=c.minha[s.mesa[0]],b=c.dele[s.mesa[1]],x=this.forca(a),y=this.forca(b);o();if(x===y)s.venceu=s.lider;const v=s.venceu,w=v?b:a,l=v?a:b;s.fala=null;s.c.f=(v?Nome()+' levou':'Você levou')+' a queda: '+(x===y?'empate em gols, leva quem jogou primeiro.':w[9].includes(c.vira)?w[1]+' é manilha.':w[5]+' a '+l[5]+' em gols.')});
 troca(j,'fecha',function(o,q,p,t){o(q,p,t);s.fala=null;s.c.f=q?'Mão de '+nome()+'.':'Mão sua!'});
 troca(j,'jogar',function(o,i){if(s.fase!=='eu'||s.usadas[0].includes(i))return;manda(['c',i]);o(i)});
 const pede=q=>{if(!q)s.trucos++;s.pedido=j.proximo();s.fase=q?'pedido':'pediu';s.fala=null;s.c.f=(q?Nome():'Você')+' pediu '+ponto(s.pedido)+'!'};
 const responde=(q,x)=>{
  if(x===0){if(!q)s.correu++;j.fecha(1-q,s.valor,(q?Nome():'Você')+' correu.');s.pedido=null;s.c.f=(q?Nome():'Você')+' correu.';return}
  if(x===2){s.valor=3;s.pedido=6;if(!q)s.trucos++;s.fase=q?'pedido':'pediu';s.c.f=(q?Nome():'Você')+' aceitou e pediu seis!';return}
  s.valor=s.pedido;s.ultimo=1-q;s.pedido=null;s.fase=turno();s.c.f=(q?Nome():'Você')+' aceitou. Vale '+s.valor+'.'
 };
 troca(j,'pedir',function(){if(s.fase!=='eu'||s.valor===6||s.ultimo===0)return;manda(['t']);pede(0);this.vai()});
 troca(j,'responder',function(o,x){if(s.fase!=='pedido'||x===2&&s.pedido!==3)return;manda(['r',x]);responde(0,x);this.vai()});
 JOGOS[id]={vez:()=>s.done?'fim':s.fase==='eu'||s.fase==='pedido'?'eu':s.fase==='ze'||s.fase==='pediu'?'ele':'passa',
  depois(){const v=this.vez();if(v!=='passa')return v;if(s.fase==='fim')return seguinte();const a=s.quedas.filter(x=>x===0).length+(s.venceu===0),b=s.quedas.filter(x=>x===1).length+(s.venceu===1);if(a<2&&b<2)return s.venceu?'ele':'eu';const p=s.placar[a===2?0:1]+s.valor;return p>=ALVO?'fim':seguinte()},
  aplica(m){
   if(m[0]==='t'){pede(1);j.vai();return tremer(app.querySelector('.feltro'))}
   if(m[0]==='r'){responde(1,m[1]);return j.vai()}
   const de=app.querySelector('.versos')?.getBoundingClientRect(),i=m[1];s.mesa[1]=i;s.usadas[1].push(i);s.fala=null;if(s.mesa[0]!=null)j.compara();else{s.fase='eu';s.c.f=Nome()+' jogou '+j.cartas().dele[i][1]+'.'}j.vai();j.voa(1,de)
  },
  refaz(m){m[0]==='c'?j.jogar(m[1]):m[0]==='t'?j.pedir():j.responder(m[1])},adianta(){s.fase==='queda'?j.recolhe():j.outraMao()},placar:()=>s.placar[0]-s.placar[1],
  tempo(){if(s.fase==='pedido')return j.responder(0);if(s.fase==='fim')return j.outraMao();if(s.fase==='eu')j.jogar([0,1,2].find(i=>!s.usadas[0].includes(i)))},
  fala:()=>s.c.f||(s.fase==='ze'?'Vez de '+nome()+'.':s.fase==='eu'?'Sua vez.':''),texto:()=>s.placar.join(' a ')+' em '+plural(s.mao+1,'mão','mãos')+'.',
  regra:'A força da carta são os gols do jogador naquele clube. Quem também jogou no clube da vira é manilha. Vence quem fizer 6 pontos.',
  passos:['Cada um recebe três cartas. Você vê o jogador, o clube e os jogos, mas não os gols.','A vira mostra um escudo. Quem já jogou nesse clube é manilha e ganha de qualquer carta comum. Entre manilhas, valem os gols. Força igual, leva quem jogou primeiro.','Quem ganha duas das três quedas leva a mão, que vale 1 ponto. A cada mão, troca quem começa.','Peça truco para valer 3. O outro aceita, corre ou aumenta para 6.','O garçom conta quais das suas cartas são manilha. Ele ajuda cada um duas vezes por partida.']}
}

// ---------- 11. Duvido!
{const id='duvido',j=obj(id);
 const acaba=(p,i)=>i>=j.RODADAS-1&&p[0]!==p[1]||i===g.rodadas.length-1,abre=i=>((g.comeca+i)%2===0)===comeco()?'eu':'ele';
 // A regra de um toque, sem mexer na tela: serve para refazer a partida.
 const toque=i=>{s.toques.push(i);if(!g.rodadas[s.i].cartas[i].ok)s.erros++;if(j.certos()>=s.lance||s.erros>1)s.fase='fechando'};
 troca(j,'zerar',o=>o(true));
 troca(j,'abreQuem',o=>comeco()?o():1-o());
 troca(j,'gente',(o,q)=>q?Nome():'Você');
 troca(j,'noRelogio',()=>!R&&!s.done&&(s.fase==='aponta'||s.fase==='leilao'&&!!(s.i||s.lances))&&ad().vez()==='eu');
 troca(j,'prometer',function(o){if(!R&&s.vez===0)manda(['p',s.oferta]);o()});
 troca(j,'duvidar',function(o){if(!R&&s.vez===0)manda(['d']);o()});
 troca(j,'mexer',function(o,d){if(s.vez===0)o(d)});
 troca(j,'apontar',function(o,i){if(s.fase!=='aponta'||s.toques.includes(i)||!R&&s.dono!==0)return;manda(['a',i]);R?toque(i):o(i)});
 troca(j,'zerouTempo',function(o){if(s.fase==='aponta')manda(['e']);o()});
 troca(j,'tela',function(o){const r=o();if(s.done||ad().vez()!=='ele')return r;if(s.fase==='leilao')r[0]=r[0].replace(/(<div class="oferta">|<div class="controls dupla">)[\s\S]*$/,'');else r[1]=r[1].replace(/ vale"/,'"').replace(/data-a="apontar"/g,'disabled data-a="ficha"');return r});
 JOGOS[id]={vez:()=>s.done?'fim':s.fase==='leilao'?s.vez?'ele':'eu':s.fase==='aponta'?s.dono?'ele':'eu':'passa',
  depois(){const v=this.vez();if(v!=='passa')return v;const p=s.pts.slice();if(s.fase==='fechando')p[j.certos()>=s.lance?s.dono:1-s.dono]+=s.lance;return acaba(p,s.i)?'fim':abre(s.i+1)},
  aplica(m){
   if(m[0]==='p'){s.oferta=m[1];return j.prometer()}if(m[0]==='d')return j.duvidar();
   if(m[0]==='a')return j.toca(m[1]);
   s.erros++;toast(Nome()+' demorou: conta um erro.');if(s.erros>1)s.fase='fechando';salva()
  },
  refaz(m){if(m[0]==='p'){s.oferta=m[1];j.prometer()}else if(m[0]==='d')j.duvidar();else if(m[0]==='a')j.apontar(m[1]);else{s.erros++;if(s.erros>1)s.fase='fechando';salva()}},
  refazDele(m){m[0]==='a'?(toque(m[1]),salva()):this.refaz(m)},
  adianta(){s.fase==='fechando'?j.fecha(j.certos()>=s.lance):j.seguir()},placar:()=>s.pts[0]-s.pts[1],tempo(){s.fase==='placar'?j.seguir():j.zerouTempo()},
  fala:()=>s.fase==='leilao'?(s.lance?(s.dono?Nome():'Você')+' prometeu '+s.lance+'. ':'')+(s.vez?'Vez de '+nome()+'.':s.lance?'Sobe ou duvida?':'Você começa.'):s.fase==='aponta'||s.fase==='fechando'?s.dono?Nome()+' está apontando '+s.lance+'.':'Aponte '+s.lance+'.':'Toque num nome para ver as passagens.',
  antesDoFim(){s.dois=false},texto:()=>s.pts.join(' a ')+' em promessas.',
  regra:'Doze nomes no quadro, seis servem no tema. A promessa sobe até alguém gritar “duvido!”. Quem foi duvidado aponta os nomes e pode errar uma vez. A rodada vale a promessa.',
  passos:['No quadro há doze nomes. Seis servem no tema.','Suba a promessa ou grite “duvido!”. A cada rodada, troca quem começa.','Quem foi duvidado toca nos nomes que prometeu. Pode errar um; no segundo erro, acabou.','Cumpriu, ganha os pontos da promessa. Não cumpriu, os pontos vão para o outro. São três rodadas, e uma de desempate se precisar.','Na sua vez, são 20 segundos para subir ou duvidar, e 10 para apontar cada nome. Zerou na promessa, vale como “duvido!”. Zerou apontando, conta um erro. A primeira resposta não tem relógio.']}
}

// ---------- 38, 39 e 40. Rouba-Monte, Par ou Ímpar e Deixa que Eu Deixo: o motor já sabe de quem é a vez
const doMotor=(id,mais)=>{const j=obj(id);
 troca(j,'depois',o=>{if(!s.done&&!s.e.fim&&s.e.vez===1&&!s.e.pausa)return;o()});
 return [j,{vez:()=>s.done||s.e.fim?'fim':s.e.pausa?'passa':s.e.vez?'ele':'eu',depois(){return this.vez()},...mais}]
};
{const id='rouba-monte',[j,a]=doMotor(id,{aplica:m=>j.vai(m[0],m[1]),refaz:m=>j.vai(m[0],m[1]),placar:()=>s.e.mt[0].length-s.e.mt[1].length,tempo:()=>j.vai(s.e.h[0][0],null),texto:()=>'Seu monte: '+conta(s.e.mt[0].length,'carta','cartas')+'. O de '+nome()+': '+s.e.mt[1].length+'.',
  regra:'Junte dois que <b>jogaram juntos no mesmo time</b>. Se bater com a carta de cima do rival, leve o monte dele.',
  passos:['Escolha uma carta da mão e junte a uma da mesa que <b>jogou com ele no mesmo time, na mesma época</b>. As duas vão para o seu monte, com a sua por cima.','Se a sua carta jogou junto com a carta de cima do monte do rival, <b>roube o monte inteiro</b>. Ele pode fazer o mesmo com você.','As cartas dos dois ficam abertas. Errou, a carta fica na mesa. Ganha o maior monte, e empate não vale gol.']});
 JOGOS[id]=a;
 troca(j,'inicio',function(o){o();if(!comeco()){s.e.h=[s.e.h[1],s.e.h[0]];s.e.vez=1}});
 // O baralho dá primeiro as cartas de quem começou. No aparelho do outro, as duas mãos novas trocam de lugar.
 troca(j,'vai',function(o,c,t){if(s.done)return;if(s.e.vez===0){if(!s.e.h[0].includes(c))return;manda([c,t])}const antes=s.e.k;noSalvar(()=>{if(!comeco()&&s.e.k>antes)s.e.h=[s.e.h[1],s.e.h[0]]},()=>o(c,t))})
}
{const id='par-ou-impar',comecaFila=r=>(r%2===0)===comeco()?0:1,[j,a]=doMotor(id,{aplica:m=>j.pegar(m[0]),refaz:m=>j.pegar(m[0]),adianta:()=>j.proxima(),depois(){const v=this.vez();return v==='passa'?comecaFila(s.e.r+1)?'ele':'eu':v},
  placar:()=>s.e.res.reduce((t,z)=>t+Math.sign(z[0]-z[1]),0),tempo:()=>s.e.pausa?j.proxima():j.pegar(0),texto:()=>s.e.res.map(z=>z[0]+' x '+z[1]).join(' · ')+' em jogos.',
  regra:'Pegue sempre de uma <b>ponta</b>. Vence o time com mais jogos no Brasileirão desde 2003.',
  passos:['Oito jogadores em fila. Na sua vez, pegue o da ponta de cima ou o da ponta de baixo, os dois em amarelo.','Ao pegar um, você abre o próximo para o rival. Às vezes vale levar o pior.','Vence a fila quem somar mais <b>jogos no Brasileirão desde 2003</b>. Ganha quem levar duas de três filas. A cada fila, troca quem começa.']});
 JOGOS[id]=a;
 troca(j,'inicio',function(o){o();s.e.vez=comecaFila(0)});
 troca(j,'pegar',function(o,x){if(s.done||s.e.pausa)return;if(s.e.vez===0)manda([x]);o(x)});
 troca(j,'proxima',function(o){if(!s.e.pausa)return;noSalvar(()=>{s.e.vez=comecaFila(s.e.r)},()=>o())})
}
{const id='deixa-que-eu-deixo',erra=()=>{const e=s.e,q=e.vez;e.er[q]++;s.fala=(q?Nome()+' demorou':'O tempo acabou')+': conta um erro.';s.tom='mau';if(e.er[q]>2){e.fim=q?'ganhou':'perdeu';e.mot='erros'}e.fim?(save(),terminar(e.fim==='ganhou')):salva()};
 const [j,a]=doMotor(id,{aplica:m=>m[0]==='e'?erra():j.chamar(m[0]),refaz:m=>m[0]==='e'?erra():j.chamar(m[0]),placar:()=>s.e.fim==='ganhou'?1:-1,tempo(){manda(['e']);erra()},texto:()=>s.e.mot==='erros'?(s.e.er[0]>2?'Você errou três vezes.':Nome()+' errou três vezes.'):(s.win?Nome()+' ficou':'Você ficou')+' sem jogada.',
  regra:'Toque em quem fez <b>mais gols</b> que o último, no máximo <b>dez a mais</b>. Quem ficar sem jogada perde.',
  passos:['Cada carta é um jogador em um clube, com os anos da passagem. Na sua vez, toque em alguém com <b>mais gols</b> que o último, mas no máximo dez a mais.','Depois joga o rival, com a mesma regra. Quem ficar sem jogada perde.','Pule pouco ou pule muito, conforme o que sobra para ele. Pode errar duas vezes; o terceiro erro perde. Quem erra joga de novo.']});
 JOGOS[id]=a;
 troca(j,'inicio',function(o){o();if(!comeco())s.e.vez=1});
 troca(j,'chamar',function(o,i){if(s.done||s.e.fim||s.e.c.includes(i))return;if(s.e.vez===0)manda([i]);o(i)})
}

// ---------- 51. Duelo dos Dez
const MOT=()=>window.DADOS_NOVOS['motores-escolhidos'],deLa=i=>window.DADOS_NOVOS['escolhidos-nomes'].gente[i]?.[1]||'Um nome';
{const id='duelo-dos-dez',j=obj(id),val=q=>s.inv?10-q:q+1;
 const serve=i=>{if(s.done||s.vez||s.f.includes(i))return false;const q=MOT().vaga(g,s.f,i);return q!==-2&&!(q<0&&s.fora.includes(i))};
 troca(j,'inicio',function(o){o();s.diz='';if(!comeco())s.vez=1});
 troca(j,'ze',()=>roda());
 troca(j,'palpite',function(o,i){if(serve(i)){manda(['n',i]);const q=MOT().vaga(g,s.f,i);s.c.f='Você disse '+deLa(i)+(q<0?', que não está na lista.':': '+(q+1)+'º, +'+val(q)+'.')}o(i)});
 troca(j,'passar',function(o){if(s.done||s.vez)return;manda(['p']);s.c.f='Você passou.';o()});
 JOGOS[id]={vez:()=>s.done?'fim':s.vez?'ele':'eu',depois(){return this.vez()},
  aplica(m){
   if(m[0]==='p'){s.errosZe++;s.c.f=Nome()+' passou.'}
   else{const i=m[1],q=MOT().vaga(g,s.f,i);if(q<0||s.f.includes(i)){s.errosZe++;s.c.f=Nome()+' disse '+deLa(i)+', que não está na lista.'}else{s.f[q]=i;s.dono[q]=1;s.c.f=Nome()+' disse '+deLa(i)+': '+(q+1)+'º, +'+val(q)+'.'}}
   j.troca(1)
  },
  refaz:m=>m[0]==='p'?j.passar():j.palpite(m[1]),placar:()=>j.soma(0)-j.soma(1),tempo:()=>j.passar(),
  fala:()=>esc(s.c.f||(s.vez?Nome()+' começa.':'Você começa.'))+'<small>Erros de '+esc(nome())+': '+Math.min(3,s.errosZe)+' de 3</small>',html:1,texto:()=>'Você '+j.soma(0)+', '+nome()+' '+j.soma(1)+'.',
  regra:'Um nome de cada vez. <b>O 1º da lista vale 10, o 10º vale 1</b>, e quem errar três vezes para. Vence quem somar mais.',
  passos:['Um diz um nome, depois o outro, e assim por diante.','Quanto mais alto na lista, mais vale: o 1º dá 10 pontos, o 2º dá 9, até o 10º, que dá 1.','Errar ou passar gasta uma das três chances. Quem gastar as três para, e o outro segue sozinho.','Vence quem somar mais. Empate não vale gol.']}
}

// ---------- 53. Quente: os dois procuram o mesmo escondido
{const id='quente-contra-o-ze',j=obj(id),TOTAL=16,feitas=()=>s.lance+(comeco()?0:1),dele=()=>Math.ceil(feitas()/2)-(comeco()&&feitas()%2?1:0),meus=()=>feitas()-dele();
 const fechou=()=>{if(!s.done&&feitas()>=TOTAL)terminar(false)};
 // Lance par é a minha vez. No aparelho de quem não começa, a conta parte de -1.
 troca(j,'inicio',function(o){o();if(!comeco())s.lance=-1});
 troca(j,'ze',()=>roda());
 troca(j,'joga',function(o,i,q){o(i,q);fechou()});
 troca(j,'palpite',function(o,i){if(s.done||s.lance%2)return;if(!s.p.some(x=>x[0]===i))manda(['n',i]);o(i)});
 troca(j,'tela',function(o){const r=o();if(!s.done)r[0]=r[0].replace(/(Seus palpites <span[^>]*>)-?\d+/,'$1'+(8-meus())).replace(/(Do Seu Zé <span[^>]*>)-?\d+/,'$1'+(8-dele()));return r});
 const pula=()=>{s.lance++;s.c.f='';feitas()>=TOTAL?(save(),terminar(false)):salva()};
 JOGOS[id]={vez:()=>s.done?'fim':s.lance%2?'ele':'eu',depois(){return this.vez()},aplica:m=>m[0]==='p'?pula():j.joga(m[1],1),refaz:m=>m[0]==='p'?pula():j.joga(m[1],0),
  placar:()=>{const u=s.p.at(-1);return u[1]===100?u[2]?-1:1:0},tempo(){manda(['p']);pula()},titulo:()=>'Quente contra '+nome(),
  fala:()=>{const u=s.p.at(-1);return u[2]===1?Nome()+' disse '+deLa(u[0])+': '+(u[1]<0?'−'+-u[1]:u[1])+'.':u[2]===0&&s.lance%2?'Vez de '+nome()+'.':s.lance%2?Nome()+' começa.':'Sua vez.'},texto:()=>s.p.at(-1)[1]===100?'Em '+conta(feitas(),'palpite','palpites')+', somando os dois.':'O escondido era '+deLa(g.x)+'.',
  regra:'Um palpite você, um palpite o rival. <b>Os dois veem todas as temperaturas</b>, então cada nome seu também ajuda ele.',
  passos:['Há um jogador escondido. Cada nome dito marca de −50 a 99 o quanto se parece com ele.','O que mais aproxima é jogar junto hoje; depois, já ter jogado junto e a mesma posição. Também contam títulos juntos, outros clubes em comum, idade, nacionalidade, Copa do Mundo e prêmios.','Um palpite de cada um, com as mesmas temperaturas para os dois.','Vence quem disser o escondido. Depois de oito palpites de cada um, ninguém leva.']}
}

// ---------- 49. Duelo Lado B: cada um responde às cinco rodadas; a carta do rival vira quando ele responde
{const id='duelo-lado-b',j=obj(id);
 // O nível da resposta sai do selo que o próprio jogo desenha.
 const nivel=(q,i)=>{if(i==null)return null;const m=/es-selo n(\d)/.exec(j.carta(q,i,'',0));return m?+m[1]:null},da=r=>s.c.a[r];
 function calcula(){s.h.forEach((h,r)=>{const o=da(r);if(!o){h.g=0;return}const a=h.erro?-1:nivel(g.q[r],h.i),b=o[1]?-1:nivel(g.q[r],o[0]);h.g=a<0&&b<0?0:a<0?-1:b<0?1:a===b?0:(a>b?1:-1)*Math.max(h.v,o[2])})}
 const pronto=()=>s.h.length===5&&s.c.a.length>=5&&s.c.a[4][0]!=='x',fecha=()=>{calcula();terminar(j.soma()[0]>j.soma()[1])};
 troca(j,'acaba',function(o,h){if(s.done)return;manda([h.i??null,h.erro?1:0,h.v||1]);s.h.push({i:h.i??null,erro:h.erro?1:0,v:h.v||1,g:0});s.fase='mostra';calcula();salva('[data-a="seguir"]')});
 troca(j,'seguir',function(){if(s.done||s.fase!=='mostra')return;if(s.r===4){if(pronto())return fecha();s.fase='aguarda'}else{s.r++;s.fase='pensa';s.i=null}salva(s.fase==='pensa'?'#query':undefined)});
 troca(j,'rodada',function(o,h,r){
  const q=g.q[r],x=da(r),v=(e,i)=>e?(i==null?' passou':' errou o pedido'):'',n=esc(Nome()),t=!x?s.done?n+' não respondeu.':'A carta de '+esc(nome())+' ainda está virada.':h.erro&&x[1]?'Nenhum dos dois acertou o pedido: ninguém pontua.':h.erro?'Você'+v(1,h.i)+': +1 para '+esc(nome())+'.':x[1]?n+v(1,x[0])+': +1 para você.':h.g>0?'A sua é menos óbvia: +'+h.g+' para você.':h.g<0?'A de '+esc(nome())+' é menos óbvia: +'+-h.g+'.':'Mesmo nível: ninguém pontua.';
  return '<section class="es-bloco">'+(s.done||s.fase==='aguarda'?'<h3>'+esc(q.t)+'</h3>':'')+'<div class="es-mesa">'+this.carta(q,h.i,'Você',1)+this.carta(q,x?x[0]:null,n,!!x||s.done)+'</div><p class="es-veredito'+(h.g>0?' sim':h.g<0?' nao':'')+'" role="status">'+t+'</p>'+(s.done?'<p class="es-nota">'+esc(q.regra)+'</p>':'')+'</section>'});
 troca(j,'tela',function(o){calcula();if(s.fase==='aguarda'&&!s.done){const v=s.fase;return ['<p class="fala" role="status">Você já respondeu às cinco. Falta '+esc(nome())+'.</p>','<div class="es-chao">'+s.h.map((h,r)=>this.rodada(h,r)).join('')+'</div>']}return o()});
 JOGOS[id]={partes:1,vez:()=>s.done?'fim':s.h.length<5||s.fase==='mostra'?'eu':'ele',depois:()=>'parte',feito:()=>s.h.length>=5,
  chegou(){if(s.done)return;calcula();if(s.fase==='aguarda'&&pronto()){save();return fecha()}if(s.fase==='mostra'||s.fase==='aguarda'||s.fase==='decide'||s.fase==='pensa'&&!document.getElementById('query')?.value)salva()},
  refazTudo(m){s.h=m.map(x=>({i:x[0],erro:x[1],v:x[2],g:0}));s.i=null;if(m.length>=5){s.r=4;s.fase='aguarda'}else{s.r=m.length;s.fase='pensa'}},
  placar:()=>{calcula();const [a,b]=j.soma();return a-b},tempo(){s.fase==='pensa'?j.passo():s.fase==='decide'?j.virar():s.fase==='mostra'&&j.seguir()},
  fala:()=>da(s.r)?Nome()+' já respondeu. A carta está virada na mesa.':Nome()+' ainda não respondeu esta.',texto:()=>'Você '+j.soma()[0]+', '+nome()+' '+j.soma()[1]+'.',
  regra:'Você e o rival respondem ao mesmo pedido. <b>A resposta menos óbvia leva o ponto.</b> Se confiar na sua, dobre.',
  passos:['São cinco rodadas, e os dois respondem aos mesmos pedidos. Ninguém vê a carta do outro antes de responder.','Depois de ver o nível da sua, escolha: virar valendo 1 ou dobrar. Se um dos dois dobrar, a rodada vale 2 para quem ganhar.','Mesmo nível empata e ninguém pontua. Quem erra o pedido ou passa dá 1 ponto ao outro.','Pode jogar as cinco de uma vez: as cartas do rival viram quando ele responder. Vence quem somar mais.']}
}

// ---------- 27. Bingo: a mesma cartela e as mesmas bolas; vence quem fecha duas linhas em menos bolas
{const id='bingo-do-seu-ze',j=obj(id),LINHAS=[[0,1,2],[3,4,5],[6,7,8],[9,10,11],[0,3,6,9],[1,4,7,10],[2,5,8,11]],linhas=o=>LINHAS.filter(l=>l.every(i=>o[i]!=null)).length,cheias=o=>Object.keys(o).length;
 // A cartela de quem tem estas jogadas depois de n bolas. bingo: em que bola fechou as duas linhas.
 const anda=(l,n=1e9)=>{const o={};let bingo=0,ms=0;l.filter(x=>x[0]!=='x').slice(0,n).forEach((x,q)=>{ms+=x[2]||0;if(x[1]===1&&x[0]>=0)o[x[0]]=g.bolas[q];if(!bingo&&linhas(o)>=2)bingo=q+1});return {o,bingo,ms,n:Math.min(n,l.length)}};
 const acabou=x=>x.bingo||x.n>=g.bolas.length;
 // Devolve 1, -1 ou 0 quando já dá para saber; senão, null.
 function decide(){
  const a=anda(s.c.m),b=anda(s.c.a);
  if(a.bingo&&b.bingo)return Math.sign(b.bingo-a.bingo)||Math.sign(b.ms-a.ms);
  if(a.bingo)return b.n>=a.bingo?1:null;if(b.bingo)return a.n>=b.bingo?-1:null;
  return acabou(a)&&acabou(b)?Math.sign(linhas(a.o)-linhas(b.o))||Math.sign(cheias(a.o)-cheias(b.o)):null
 }
 const poe=()=>{s.z=anda(s.c.a,Math.max(1,s.n)).o};
 function ve(){const r=decide();poe();if(r!=null){s.c.w=0;s.c.r=r;save();terminar(r>0);return true}return false}
 troca(j,'inicio',function(o){o();s.c.t=s.resta||8000});
 troca(j,'tela',function(o){
  g.ze=g.cartela;poe();if(!s.c.w||s.done){const r=o();r[1]=r[1].replace(', e o Seu Zé ainda joga.','.');return r}
  s.done=true;let r;try{r=o()}finally{s.done=false}const a=anda(s.c.m);return ['<div class="bg-mesa"><p class="fala" role="status">'+(a.bingo?'Bingo na bola '+a.bingo+'!':'Suas bolas acabaram, com '+conta(linhas(s.o),'linha','linhas')+'.')+' Falta '+esc(nome())+' jogar.</p></div>',r[1]]});
 for(const n of ['passar','tentar','deixar','comecar'])troca(j,n,function(o,...a){if(s.c.w)return;o(...a)});
 troca(j,'segue',function(){
  const u=s.jogadas.at(-1),passou=u[1]===2;manda([passou?-1:u[2],passou?2:u[1],Math.max(0,Math.round(s.c.t-Math.max(0,s.resta||0)))]);s.n++;s.resta=s.c.t;
  // Errou: perde a próxima bola.
  if(u[1]===-1&&s.n<g.bolas.length&&linhas(s.o)<2){s.jogadas.push([g.bolas[s.n],2,'t']);manda([-2,2,0]);s.n++;toast('Errou: você perdeu a bola seguinte.','erro')}
  if(ve())return;if(linhas(s.o)>=2||s.n>=g.bolas.length)s.c.w=1;salva()});
 JOGOS[id]={partes:1,vez:()=>s.done?'fim':s.c.w?'ele':'eu',depois:()=>'parte',feito:()=>!!acabou(anda(s.c.m)),
  chegou(){if(s.done)return;if(s.c.w&&ve())return;poe();if(s.c.w)salva();else{const e=app.querySelector('.bg-lado');if(e)e.outerHTML=j.lado()}},
  refazTudo(m){const a=anda(m);s.o=a.o;s.n=m.length;s.erros=m.filter(x=>x[1]===-1).length;s.jogadas=m.map((x,q)=>x[0]<0?[g.bolas[q],2,x[0]===-2?'t':undefined]:[g.bolas[q],x[1],x[0]]);s.resta=s.c.t;s.c.w=acabou(a)?1:0;if(decide()!=null)ve()},
  placar:()=>s.c.r??decide()??0,tempo(){},titulo:()=>'Bingo contra '+nome(),
  fala(){const b=anda(s.c.a);return !b.n?Nome()+' ainda não começou.':b.n>s.n&&!s.done&&!s.c.w?Nome()+' já passou daqui. As bolas seguintes ficam escondidas.':acabou(b)?Nome()+(b.bingo?' fechou na bola '+b.bingo+'.':' jogou todas as bolas.'):Nome()+' está na bola '+(b.n+1)+'.'},
  texto(){const a=anda(s.c.m),b=anda(s.c.a),t=x=>x.bingo?'fechou na bola '+x.bingo:'não fechou';if(!a.bingo&&!b.bingo)return 'Ninguém fechou duas linhas. Vale quem tem mais linhas e, depois, mais casas: você, '+conta(cheias(a.o),'casa','casas')+'; '+nome()+', '+cheias(b.o)+'.';return 'Você '+t(a)+', '+nome()+' '+t(b)+'.'+(a.bingo&&a.bingo===b.bingo?' Na mesma bola, vale quem gastou menos tempo.':'')},
  regra:'As bolas e a cartela são as mesmas para os dois. Quem fechar duas linhas em menos bolas vence. São 8 segundos por bola, e quem erra perde a bola seguinte.',
  passos:['A cartela e as bolas são as mesmas para os dois. Toque num clube em que o jogador atuou ou deixe passar: tem bola que não serve em nenhuma casa.','São 8 segundos por bola. Zerou, ela passa sozinha. Com o relógio parado, a bola fica escondida.','Errou? Você perde a bola seguinte.','Vence quem fechar duas linhas, deitadas ou em pé, em menos bolas. Na mesma bola, vale quem gastou menos tempo.']}
}
// Depois de cada tela nova, vê se já há jogada do rival para mostrar.
for(const id of Object.values(DEZ))troca(obj(id),'depois',o=>{o();if(!R)setTimeout(roda,0)});
for(const id of Object.values(DEZ)){const j=obj(id),o=j.inicio;j.inicio=function(){if(typeof duelo!=='undefined'&&duelo?.contra)s.c={m:[],a:[],d:0,f:''};return o.call(this)}}

// ---------- as jogadas
let rodando=0;
function roda(){
 if(!P||!on()||s.done||R||P.s!==s)return;const A=ad();if(A.partes)return;
 const n=s.c.a.length-s.c.d;
 if(n===1&&s.c.a.at(-1)[0]==='x'){s.c.d++;return saiu()}
 if(A.vez()!=='ele'||!n){if(P.fechado!=null&&!n&&!s.c.m.some(m=>m[0]==='x')&&A.vez()!=='passa')porFora();return}
 if(rodando)return;const p=P,m=s.c.a[s.c.d];
 rodando=setTimeout(()=>{rodando=0;if(P!==p||!on()||s.done||ad().vez()!=='ele'||s.c.a[s.c.d]!==m)return;s.c.d++;ad().aplica(m);pinta()},n>2?200:P.cedo?250:650);P.cedo=false
}
// O rival desistiu desta partida.
function saiu(){s.c.wo='x';save();terminar(true)}
// O banco já fechou a partida e as jogadas não explicam por quê: tempo da jogada, saída do desafio ou desistência.
function porFora(){if(s.done)return;s.c.wo='t';save();terminar(!!P.fechado)}
// Refaz a partida toda a partir das duas listas. Serve para outro aparelho e para a partida que o outro acabou.
function refaz(minhas,dele){
 const A=ad(),t=toast;clearTimeout(rodando);rodando=0;R=true;toast=()=>{};
 try{
  const v=s;obj(DEZ[k]).inicio();s.c={m:minhas,a:dele,d:0,f:'',...(s.c.t?{t:s.c.t}:{})};
  if(A.partes)A.refazTudo(minhas);
  else for(let i=0,x=0;x<900&&!s.done;x++){
   const q=A.vez();if(q==='fim')break;if(q==='passa'){A.adianta();continue}
   if(q==='eu'){const m=minhas[i];if(!m||m[0]==='x')break;i++;A.refaz(m)}
   else{const m=dele[s.c.d];if(!m||m[0]==='x')break;s.c.d++;(A.refazDele||A.aplica).call(A,m)}
  }
 }finally{R=false;toast=t}
 if(!s.done&&minhas.at(-1)?.[0]==='x'){s.desistiu=1;s.c.wo='y';return terminar(false)}
 if(!s.done){save();redesenhar()}pinta()
}
// ---------- a conversa com o banco
const lado=()=>duelo.contra.lado,quemVez=()=>{const v=ad().depois();return v==='parte'||v==='fim'?0:v==='eu'?lado():3-lado()};
const caixa=()=>'partidas.'+Conta.dono,guardados=()=>Conta.ler(caixa())||{};
// O que ainda não chegou ao banco fica guardado e sobe depois, mesmo com a partida fechada.
function guardar(fim){const f=guardados(),c=duelo.id+'.'+duelo.ordem;f[c]={id:duelo.id,ordem:duelo.ordem,m:s.c.m,vez:s.done?0:quemVez(),feito:s.done||!!ad().feito?.(),fim:fim??f[c]?.fim??null};Conta.gravar(caixa(),f)}
const larga=c=>{const f=guardados();delete f[c];Conta.gravar(caixa(),f)};
async function conversa(){
 if(!P||!on())return;if(P.indo){P.deNovo=true;return}P.indo=true;const p=P,t=s,manda_=p.lido&&!t.c.vendo;
 try{
  const r=await Conta.chamar('jogar_partida',{p_id:p.id,p_ordem:p.ordem,p_vi:p.lido?t.c.a.length:0,...(manda_?{p_minhas:t.c.m,p_vez:t.done?0:quemVez(),p_feito:t.done||!!ad().feito?.()}:{})});
  if(P!==p||s!==t)return;p.falhas=0;p.ult=performance.now();if(!r)return;
  const primeira=!p.lido;p.lido=true;p.desde=Date.parse(r.desde)||0;p.fechado=r.fechado;
  if(r.diferente&&!t.done){p.torto=true;t.c.wo='d';save();await Conta.chamar('fechar_partida',{p_id:p.id,p_ordem:p.ordem,p_vencedor:0});return terminar(false)}
  const minhas=r.minhas||t.c.m,dele=r.dele||t.c.a;
  if(manda_&&!r.minhas&&!t.done)larga(p.id+'.'+p.ordem);
  if(t.done)return;
  if(minhas.length>t.c.m.length)return refaz(minhas,dele),depoisDeLer();
  if(dele.length>t.c.a.length){t.c.a=dele;save();p.novas=true;if(ad().partes&&dele.at(-1)[0]!=='x')ad().chegou()}
  if(primeira&&t.c.m.length>minhas.length||primeira&&(r.minhas||[]).length<t.c.m.length)p.deNovo=true;
  depoisDeLer()
 }catch(e){if(P===p)p.falhas++}
 finally{if(P===p){p.indo=false;pinta();if(p.deNovo){p.deNovo=false;setTimeout(conversa,60)}}}
}
function depoisDeLer(){if(!P||s.done)return;if(!ad().partes)return roda();if(s.c.a.at(-1)?.[0]==='x')return saiu();if(P.fechado!=null)porFora()}
// Manda o que ficou para trás em outras partidas. Quem chama é a lista de desafios e a volta da internet.
let limpando=false;
async function pendentes(){
 if(limpando||!Conta.logado)return;limpando=true;
 try{for(const [c,x] of Object.entries(guardados())){
  if(P&&on()&&c===P.id+'.'+P.ordem&&!s.done)continue;
  await Conta.chamar('jogar_partida',{p_id:x.id,p_ordem:x.ordem,p_minhas:x.m,p_vi:0,p_vez:x.vez,p_feito:x.feito});
  if(x.fim!=null)await Conta.chamar('fechar_partida',{p_id:x.id,p_ordem:x.ordem,p_vencedor:x.fim});larga(c)
 }}catch{}finally{limpando=false}
}
// ---------- abrir e fechar
function abriu(){
 clearTimeout(rodando);rodando=0;P={id:duelo.id,ordem:duelo.ordem,s,lido:false,falhas:0,ult:0,desde:0,fechado:null,cedo:true,aberta:performance.now(),minhaHora:Date.now()};
 setTimeout(()=>{if(on()&&P?.s===s){pinta();conversa();if(vivo()&&DEZ[k]==='bingo-do-seu-ze'&&!s.done&&!s.c.w)setTimeout(()=>{if(on()&&P?.s===s&&!s.done)obj('bingo-do-seu-ze').comecar()},700)}},0)
}
// O fim da partida no site: quem venceu sai das jogadas, igual nos dois aparelhos. Empate não é de ninguém.
function fimContra(fimDoSite,w){
 if(on()&&!s.done){const A=ad();if(s.desistiu&&!s.c.wo){s.c.m.push(['x']);w=false}else if(!s.c.wo){const x=A.placar();w=x>0;if(!x)s.empate=1}A.antesDoFim?.();if(s.empate||s.c.wo==='d')s.dois=true}
 return fimDoSite(w)
};
// Chamado pelo Duelo.fim(): manda as últimas jogadas e fecha os dois lados.
async function acabou(){
 const d=duelar(),v=s.win?lado():s.empate||s.c.wo==='d'?0:3-lado(),id=duelo.id,ordem=duelo.ordem,l=d?.lances?.[ordem-1];guardar(v);
 if(l){l.eu={ganhou:!!s.win,ms:null};l.vez=null}pinta();
 try{await Conta.chamar('jogar_partida',{p_id:id,p_ordem:ordem,p_minhas:s.c.m,p_vi:0,p_vez:0,p_feito:true});const r=await Conta.chamar('fechar_partida',{p_id:id,p_ordem:ordem,p_vencedor:v});larga(id+'.'+ordem);return r}catch{return null}
}
// ---------- o relógio de cada jogada, só no ao vivo
const servidor=()=>Date.now()+(duelar()?.desvio||0);
function resta(){if(!P||!on()||!vivo()||s.done||DEZ[k]==='bingo-do-seu-ze')return null;if(ad().partes)return SEG-(Date.now()-Math.max(P.minhaHora,Date.parse(duelar()?.largada||0)-(duelar()?.desvio||0)));return P.desde?SEG-(servidor()-P.desde):SEG}
// Ao vivo, a partida bateu no limite de segurança: o gol é de quem estava esperando.
function estourou(){if(!P||!on()||s.done)return;s.c.wo='t';save();terminar(ad().vez()==='ele')}
let cobrou=0;
setInterval(()=>{
 if(!P||!on()||P.s!==s){return}
 if(!s.done&&!vivo()&&Date.parse(duelar()?.prazo)<servidor()&&duelar().aceito){const id=duelo.id;P=null;location.hash='duelo/'+id;return setTimeout(()=>toast('O prazo deste desafio acabou.','erro'),300)}
 if(!s.done&&!P.indo){
  const v=ad().vez(),t=performance.now(),ab=t-P.aberta,pausa=vivo()?v==='eu'?3000:1400:v==='eu'&&!ad().partes?15000:ab<6e4?2000:ab<3e5?5000:15000;
  if((vivo()||!document.hidden)&&(t-P.ult>=pausa||P.falhas&&t-(P.tentou||0)>3000)){P.tentou=t;conversa()}
 }
 // Ao vivo, o Bingo não fica parado: depois de dez segundos de pausa, a bola volta a correr.
 if(vivo()&&DEZ[k]==='bingo-do-seu-ze'&&!s.done&&!s.c.w&&!document.hidden){
  if(!modal.open&&!app.querySelector('.bg-tampa'))P.parou=0;else if(!P.parou)P.parou=Date.now();else if(Date.now()-P.parou>10000){P.parou=0;if(modal.open)modal.close();obj('bingo-do-seu-ze').comecar()}
 }
 if(vivo()&&!s.done&&P.lido){
  const r=resta(),v=ad().vez(),dep=ad().depois(),minha=ad().partes?v==='eu':dep==='eu';
  if(r!=null&&minha&&r<=0&&P.zerou!==P.desde+'|'+s.c.m.length&&!modal.open){P.zerou=P.desde+'|'+s.c.m.length;toast('O tempo da jogada acabou.','erro');if(v==='passa')ad().tempo();if(!s.done&&ad().vez()==='eu')ad().tempo();P.minhaHora=Date.now()}
  const sumiu=ad().partes?v==='ele'&&(duelar()?.sumiu||0)>45:r!=null&&!minha&&r<-FOLGA;
  if(sumiu&&Date.now()-cobrou>5000){cobrou=Date.now();Conta.chamar('cobrar_partida',{p_id:P.id,p_ordem:P.ordem}).then(()=>conversa()).catch(()=>{})}
 }
},400);
addEventListener('online',()=>{pendentes();conversa()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&P&&on()&&!s.done)conversa()});

// ---------- a roupa: onde o jogo escreveu Seu Zé, entra o nome do rival; no lugar do desenho dele, o boneco
const FIM='(?![\\wÀ-ú])',ZE=[[new RegExp('([Cc])ontra o (?:Seu )?Zé'+FIM,'g'),(m,a,n)=>a+'ontra '+n],[new RegExp('(^|[^\\wÀ-ú])([DdNn])o Seu Zé'+FIM,'g'),(m,x,a,n)=>x+(({D:'De',d:'de',N:'Em',n:'em'})[a])+' '+n],[new RegExp('(^|[^\\wÀ-ú])([Aa])o Seu Zé'+FIM,'g'),(m,x,a,n)=>x+a+' '+n],[new RegExp('(^|[^\\wÀ-ú])[Oo] Seu Zé'+FIM,'g'),(m,x,n)=>x+n],[new RegExp('Seu Zé'+FIM,'g'),(m,n)=>n],[new RegExp('monte do Zé'+FIM,'g'),(m,n)=>'monte de '+n],[/^\s*Zé\s*$/,(m,n)=>m.replace('Zé',n)],[/Vez do Jogador 1\./g,()=>'Sua vez.'],[/([Dd])o Jogador 2/g,(m,a,n)=>a+'e '+n],[/Jogador 2/g,(m,n)=>n],[/Jogador 1/g,()=>'Você'],[/([Dd])e o rival/g,(m,a)=>a+'o rival'],[/([ (]|^)em o rival/g,(m,a)=>a+'no rival'],[/ a o rival/g,()=>' ao rival']];
const veste=t=>{const n=nome()==='o rival'&&/^\s*(Seu )?Zé\s*$/.test(t)?'Rival':nome();for(const [q,f] of ZE)t=t.replace(q,(...a)=>{const c=a.slice(0,a.findIndex(x=>typeof x==='number'));return f(...c,n)});return t};
let vestindo=false;
function vestir(){
 if(vestindo||!on())return;vestindo=true;
 try{
  for(const raiz of [app,modal,document.getElementById('toast')]){
   if(!raiz||!/Zé|Jogador [12]|(de|em|a) o rival/.test(raiz.innerHTML))continue;
   const w=document.createTreeWalker(raiz,NodeFilter.SHOW_TEXT);let q;const l=[];while(q=w.nextNode())if(/Seu Zé|(contra|monte d)o Zé|^\s*Zé\s*$|Jogador [12]|(de|em|a) o rival/.test(q.data)&&(!/^\s*Zé\s*$/.test(q.data)||q.parentNode.matches('.dz-placar,.dz-quadro,.dz-topo,.dz-topo *')||q.parentNode.closest('.vez-do-palpite')))l.push(q);
   for(const x of l){const y=veste(x.data);if(y!==x.data)x.data=y}
   for(const a of ['aria-label','placeholder','title'])raiz.querySelectorAll('['+a+'*="Seu Zé"]').forEach(x=>x.setAttribute(a,veste(x.getAttribute(a))))
  }
  const A=ad();app.querySelectorAll('canvas[data-ze]').forEach(c=>{c.removeAttribute('data-ze');c.width=c.width;c.style.background=cara()});
  if(A.fala){const t=A.html?A.fala():esc(A.fala());app.querySelectorAll('.balao-ze,.bg-balao').forEach(e=>{if(e.dataset.t!==t){e.dataset.t=t;e.innerHTML=t}})}
  if(A.titulo){const h=app.querySelector('.crumb h1'),t=A.titulo();if(h&&h.textContent!==t)h.textContent=t}
  // Sem vencedor, o site já tem o fim neutro dos jogos a dois (s.dois): só muda a palavra.
  if(s.done&&s.dois)app.querySelectorAll('.palavra-fim,.carimbo-fim b').forEach(e=>{const x=s.empate?'Empate':'Anulada';if(e.textContent!==x)e.textContent=x});
  pinta()
 }finally{vestindo=false}
}
// O rosto entra como fundo do mesmo quadro, para ficar do tamanho que cada jogo já dá ao Seu Zé.
const cara=()=>{const r=rival(),d=r?Boneco.svg(Boneco.limpo(r.boneco),'rosto',Boneco.nivelDe(Number(r.total)||0),'').replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" '):'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><path fill="#fbfaf3" stroke="#1c1416" stroke-width="2" d="M4 4h40v40H4z"/><path fill="none" stroke="#1c1416" stroke-width="5" d="M16 19c0-10 16-10 16-1 0 6-8 6-8 12"/><path fill="#1c1416" d="M21 34h6v6h-6z"/></svg>';return 'url("data:image/svg+xml,'+encodeURIComponent(d)+'") center/contain no-repeat'};
// A linha que diz de quem é a vez.
function pinta(){
 if(!on())return;const tab=app.querySelector('.match .tabua');if(!tab)return;let e=document.getElementById('vez-contra');
 const v=ad().vez(),d=duelar(),n=esc(nome()),t=s.done||!P?'':P.falhas>1?'Sem internet. Sua jogada vai quando ela voltar.':!d?.aceito&&v!=='eu'?'Falta alguém aceitar o desafio. Quando aceitar, a vez é de quem chegou.':v==='ele'?(ad().partes?'Falta '+n+' terminar.':'<b>Vez de '+n+'.</b>')+(vivo()?'':' Pode sair: a aba 1x1 avisa quando '+(ad().partes?'acabar.':'chegar a sua.')):v==='eu'&&!ad().partes&&s.c.m.length+s.c.d?'<b>Sua vez.</b>':'';
 if(!t){e?.remove();return}if(!e){e=document.createElement('p');e.id='vez-contra';e.setAttribute('role','status')}if(e.parentNode!==tab)tab.append(e);if(e.dataset.t!==t){e.dataset.t=t;e.innerHTML=t}e.className=v==='ele'?'espera':''
}
// ---------- textos do site
const regras=Novos.regras,regra=Novos.regra,resultado=Novos.resultado;
Novos.regras=i=>on()&&i===k?'<p>Este jogo é contra '+esc(nome())+', no lugar do Seu Zé.</p><ol class="passos">'+ad().passos.map(p=>'<li>'+p+'</li>').join('')+'</ol>'+(vivo()?'<p>Ao vivo, são 30 segundos por jogada.</p>':'<p>Um joga, o outro responde. Se o prazo do desafio acabar no meio, o gol é de quem estava esperando.</p>'):regras(i);
Novos.regra=()=>on()?'<span class="longa">'+ad().regra+'</span><span class="curta">'+(ad().partes?'A mesma partida para os dois.':'Um joga, o outro responde.')+'</span>':regra();
Novos.resultado=()=>{
 if(!on())return resultado();const w=s.c.wo;
 return [w==='d'?'Partida anulada.':w==='x'?Nome()+' desistiu.':s.desistiu?'Você desistiu.':w==='t'?s.win?'A partida é sua.':'A partida ficou com '+nome()+'.':s.empate?'Empate.':s.win?'Você venceu '+nome()+'!':Nome()+' venceu.',
  w==='d'?'O site mudou entre um e outro, e os sorteios saíram diferentes. Ninguém marca.':w==='t'?s.win?Nome()+' saiu ou demorou demais.':'O tempo da sua jogada acabou.':w==='x'||s.desistiu?'':ad().texto()]
};
// Desistir: aqui, o gol vai para o rival.
function perguntaContra(){if(on()&&modal.open){const p=modal.querySelector('p');if(p)p.textContent='A partida acaba agora, e o gol é de '+nome()+'.'}}
// Este arquivo carrega antes do site.js, para nenhuma partida abrir sem ele. O que depende do site.js entra aqui, na primeira partida contra o rival.
let ligado=false;
function ligar(){
 if(ligado)return;ligado=true;const fimDoSite=finish,desistirDoSite=end;finish=w=>fimContra(fimDoSite,w);end=()=>{desistirDoSite();perguntaContra()};
 const olho=new MutationObserver(vestir);for(const x of [app,modal,document.getElementById('toast')])if(x)olho.observe(x,{childList:true,subtree:true,characterData:true})
}
return {vale,ligar,abriu,acabou,estourou,pendentes,resta,SEG,vez:()=>on()&&P?ad().vez():'',partes:i=>i===27||i===49,_:{get P(){return P},JOGOS,refaz,ad,on,conversa}}
})();
