/* Da Geral ao Camarote por gols (29/12/2026): a ordem é o número de gols na carreira (doze-gols.js), no lugar da maior venda. Escrito à mão; o motores-doze.js continua igual ao protótipo.
   O desafio por gols traz a marca g; sem ela, vale a regra do preço, a dos dias até 29/12/2026 e a das partidas que já tinham começado.
   Entre um e o seguinte, a diferença é de pelo menos 10% e de 5 gols: um erro pequeno na conta não troca a ordem. */
(window.DADOS_NOVOS??={})["motor-camarote-2"]=(M,GOLS)=>{
'use strict';
const O=M.G.camarote,J=M.J,POCO=Object.keys(GOLS).map(Number).filter(i=>J[i]?.[12]&&J[i][11]<600&&GOLS[i]>0);
return {...O,GOLS,POCO,
 valor:(d,i)=>d.g?GOLS[i]:M.preco(i),
 gera(r,h,gols){if(!gols)return O.gera(r);for(;;){const l=r.tira(POCO,8),o=l.map(i=>GOLS[i]).sort((a,b)=>a-b);if(o.every((v,i)=>!i||v-o[i-1]>=Math.max(5,.1*v)))return{l,g:1}}},
 cabe(s,i,k,d){const v=x=>this.valor(d,x);return !s.c[k]&&s.c.every((o,n)=>!o||(n<k?v(o)<v(i):v(o)>v(i)))},
 joga(d,s,k){const i=d.l[s.k];if(k>=0&&s.c[k])return null;const ok=k>=0&&this.cabe(s,i,k,d);if(ok)s.c[k]=i;else s.bar.push(i);s.k++;const n=8-s.bar.length;
  if(s.k===8)s.fim=n>=5?'ganhou':'perdeu';else if(n<5)s.fim='perdeu';return{ok,i,k}}}
};
