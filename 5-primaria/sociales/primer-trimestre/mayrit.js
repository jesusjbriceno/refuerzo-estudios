;(function(g){
'use strict'
const S=g.Soc5=g.Soc5||{};
function Mayrit15(root,op){
 const d=document.createElement('dialog');root.append(d);d.className='may15'
 const s={capa:0,abierto:[],orden:[],prueba:false,...structuredClone(op.estado||{})}
 let tab=0,msg='',vista=50
 const niveles=[
 ['Pavimento reciente','Una ficha de plástico','¿Puede pertenecer al Madrid medieval?',['Sí, está enterrada','No, es moderna'],1,'El plástico es un material moderno. Estar bajo tierra no basta para fechar un objeto.','🎟'],
 ['Tierra de relleno','Un trozo de vasija','¿Qué puedes afirmar al observar el borde curvo de barro cocido?',['Es parte de un recipiente','Pertenecía al emir'],0,'La forma y el material dan pistas sobre su uso. Para conocer al dueño harían falta otras pruebas.','🏺'],
 ['Base de piedra','Bloques unidos con argamasa','El plano del yacimiento indica que esta hilera continúa bajo una torre. ¿Qué hipótesis encaja mejor?',['Un montón de piedras sueltas','La base de una defensa'],1,'En la cuesta de la Vega se conservan bloques de sílex en la parte baja de la muralla. La argamasa ayudaba a unir las piedras.','🧱']]
 const historia=[
 ['Siglo IX','La fortaleza de Mayrit','El emir Muhammad I de Córdoba mandó levantar una fortaleza en una colina. Desde allí se vigilaban los caminos. La muralla protegía el recinto andalusí.'],
 ['Hacia 1085','El cambio de gobierno','En tiempos de Alfonso VI, Madrid pasó a manos cristianas. La villa creció y se construyó otro recinto amurallado. La primera muralla siguió en pie.'],
 ['1202','Las normas de la villa','El concejo, que gobernaba la villa, redactó el Fuero de Madrid con el consentimiento de Alfonso VIII. Sus normas regulaban la vida de los vecinos.']]
 const listo=()=>s.capa===3&&s.orden.length===3&&s.prueba
 function save(){const nuevo=listo()&&!s.diploma;if(nuevo)s.diploma=true;op.guardar?.(structuredClone(s));if(nuevo)op.resolver?.('mayrit-investigacion')}
 function draw(){
 d.innerHTML='<header><strong>El misterio de Mayrit</strong></header><section></section>'
 const [h,p]=d.children
 function btn(el,x,fn,on=false){let b=document.createElement('button');b.textContent=x;b.classList.toggle('activo',on);b.onclick=()=>{msg='';fn();save();if(d.open)draw()};el.append(b);return b}
 const ir=i=>tab=i
 ;['Excavar','Archivo','Antes y hoy','Informe'].forEach((x,i)=>btn(h,([s.capa===3,s.orden.length===3,s.prueba,listo()][i]?'✓ ':'')+x,()=>ir(i),tab===i))
 btn(h,'Mapa regional',()=>{d.close();op.region()});btn(h,'Observatorio',()=>d.close())
 const img=(x,alt)=>'<img src="'+op.imagen(x)+'" alt="'+alt+'">'
 if(tab===0){
 p.innerHTML='<aside><small>SONDEO SIMULADO · MADRID</small></aside><article></article>'
 const [a,z]=p.children
 niveles.forEach(([l,n,,, , ,icon],i)=>{
 const row=document.createElement('div');a.append(row)
 if(i<s.capa)row.textContent='✓ '+n
 else if(i>s.capa)row.textContent='Estrato '+(i+1)+' · Cubierto'
 else for(let j=0;j<3;j++){const b=btn(row,s.abierto.includes(j)?(j===1?icon:'·'):'⚒ '+(j+1),()=>s.abierto.push(j));b.disabled=s.abierto.includes(j);b.setAttribute('aria-label','Cuadrícula '+(j+1))}
 })
 if(s.capa<3){
 const [l,n,q,ops,ok,pista]=niveles[s.capa]
 z.innerHTML='<small>CAPA '+(s.capa+1)+' DE 3</small><h2>'+l+'</h2>'
 if(s.abierto.length<3)z.insertAdjacentHTML('beforeend','<p>En esta excavación imaginaria, limpia las tres cuadrículas de la capa superior para estudiar el hallazgo en su entorno.</p><p>Un estrato es una capa de terreno. Si nadie ha removido la tierra, las capas inferiores suelen ser más antiguas.</p>')
 else{z.insertAdjacentHTML('beforeend','<h3>'+n+'</h3><p>'+q+'</p>');ops.forEach((v,i)=>btn(z,v,()=>{if(i===ok){s.capa++;s.abierto=[];msg=pista}else msg='Revisa las pruebas. '+pista}))}
 }else{z.innerHTML='<h2>Cuaderno de campo</h2>'+niveles.map(r=>'<p><b>'+r[1]+'. </b>'+r[5]+'</p>').join('');btn(z,'Consultar el archivo',()=>ir(1))}
 }else if(tab===1){
 p.innerHTML='<article><small>ARCHIVO DE LA VILLA</small><h2>De fortaleza a villa</h2>'+historia.map(([x,y,v])=>'<p><b>'+x+' · '+y+'</b><br>'+v+'</p>').join('')+'</article><article><h2>Ordena los hechos</h2><p>Empieza por el más antiguo.</p></article>'
 const z=p.lastChild
 s.orden.forEach(i=>z.insertAdjacentHTML('beforeend','<p>✓ '+historia[i][0]+' · '+historia[i][1]+'</p>'))
 for(let i of [2,0,1])if(!s.orden.includes(i))btn(z,historia[i][1],()=>{if(i===s.orden.length)s.orden.push(i);else msg='Busca primero lo que sucedió en '+historia[s.orden.length][0]+'.'})
 if(s.orden.length===3)btn(z,'Comparar las vistas',()=>ir(2))
 }else if(tab===2){
 p.className='comparar'
 p.innerHTML='<div class="vistas">'+img('hoy','Recreación del parque actual con restos de muralla')+img('ayer','Hipótesis de la fortificación andalusí')+'</div><label>Hoy <input type="range" min="0" max="100" aria-label="Porción medieval visible" value="'+vista+'"> Siglo IX</label><article><b>¿Qué puedes estudiar como resto medieval en el parque del Emir Mohamed I?</b><p>Desliza para comparar dos ilustraciones. Los edificios y sus posiciones son aproximados.</p></article>'
 const input=p.querySelector('input'),actualiza=()=>{vista=+input.value;p.querySelector('img:last-child').style.clipPath='inset(0 '+(100-vista)+'% 0 0)'}
 input.oninput=actualiza;actualiza()
 const z=p.lastChild
 if(!s.prueba){btn(z,'El dibujo de las casas',()=>msg='Las casas se han imaginado para reconstruir el paisaje. Busca lo que sigue físicamente en el parque.');btn(z,'La muralla conservada',()=>s.prueba=true)}
 else{z.insertAdjacentHTML('beforeend','<p>El tramo conservado pertenece al primer recinto. Las ilustraciones ayudan a imaginarlo, pero no demuestran la forma exacta de cada casa.</p>');btn(z,'Leer informe',()=>ir(3))}
 }else{
 p.innerHTML='<article>'+img('hoy','Parque actual ilustrado')+'<small>RECREACIÓN · CUESTA DE LA VEGA</small></article><article><h2>'+(listo()?'Investigación completada':'Tu informe de campo')+'</h2></article>'
 const z=p.lastChild
 ;['Interpretar los tres hallazgos','Ordenar la historia de Madrid','Distinguir un resto de una hipótesis'].forEach((x,i)=>btn(z,([s.capa===3,s.orden.length===3,s.prueba][i]?'✓ ':'')+x,()=>ir(i)))
 if(listo())z.insertAdjacentHTML('beforeend','<p>Ya puedes explicar por qué una muralla del siglo IX sigue en un parque actual. '+(op.completo()?'¡Fragmento de muralla recuperado!':'Busca los sellos que faltan en el mapa regional.')+'</p>')
 }
 if(msg)p.lastChild.insertAdjacentHTML('beforeend','<p role="status">'+msg+'</p>')
 }
 return {abrir(){draw();d.showModal()},desmontar(){d.remove()}}
}
S.Mayrit15=Mayrit15;
})(typeof globalThis!=='undefined'?globalThis:this)
