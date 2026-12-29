/* Gerado por zz_claude_foto_do_tecnico.py. Fotos dos técnicos da Escalação. f: [arquivo, altura, recorte x, y, lado] em milésimos da largura, ou o número de quem também foi jogador. c: [nome, endereço, crédito]. */
const FOTOS_TECNICOS={"f":{"Luiz Felipe Scolari":["zz_claude_tecnico_luizfelipescolari.webp",1300,0,67,1002],"Mário Zagallo":["zz_claude_tecnico_mariozagallo.webp",1423,61,11,939]},"c":[]};
// Primeiro a foto dele como técnico; sem ela, a de jogador, pelo número; sem nenhuma, a silhueta.
function fotoTecnico(nome,id,modo='aberta'){
 const f=FOTOS_TECNICOS.f[nome];if(!Array.isArray(f))return foto(Math.max(0,f||id||0),modo,'h');
 const p=n=>+(n/f[4]*100).toFixed(1)+'%';
 return '<i class="retrato tem"><img alt="" loading="lazy" decoding="async" draggable="false" src="fotos/'+f[0]+'" style="width:'+p(1000)+';height:'+p(f[1])+';left:'+p(-f[2])+';top:'+p(-f[3])+'" onerror="semFoto(this)"></i>'
}
function creditosTecnicos(){
 const c=FOTOS_TECNICOS.c,n=Object.values(FOTOS_TECNICOS.f).filter(Array.isArray).length;
 return '<h3>Fotos dos técnicos</h3><p>'+(c.length?'As de '+c.length+' técnicos têm crédito: '+c.map(([nome,url,fonte])=>esc(nome)+' ('+(url?link(url,fonte):esc(fonte))+')').join(', ')+'. ':'')+(n>c.length?(c.length?'As outras '+(n-c.length):'As '+n)+' estão sem fonte nem autor indicados. ':'')+'As fotos pertencem aos seus autores.</p>'
}
