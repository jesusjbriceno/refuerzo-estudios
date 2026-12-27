;(function(g){
'use strict'
const S=g.Soc5=g.Soc5||{};
function Centinelas16(root,op){
 const d=document.createElement('dialog');root.append(d);d.className='cent16'
 const s={sellos:[],...structuredClone(op.estado||{})}
 const sitios=[
 ['Manzanares','Castillo de los Mendoza','Manzanares el Real · Siglo XV',36,46,'Tras las torres defensivas hay un patio con galerías y salas para recibir invitados. ¿Qué nos cuentan juntos estos elementos?',['Solo servía de puesto de vigilancia','También era residencia de nobles'],1,'El castillo combinaba la defensa con la vida de la familia Mendoza. Las galerías y los salones mostraban su poder.','¿Para qué necesitaría un simple vigía tantos salones?'],
 ['Buitrago','La villa amurallada','Buitrago del Lozoya',68,10,'El Lozoya dibuja una curva llamada meandro alrededor de la villa. ¿Dónde hacía más falta reforzar la muralla?',['En el lado sin río','En la orilla más escarpada'],0,'El agua y las laderas dificultaban el acceso. El tramo que daba a tierra firme necesitaba más protección.','Busca el acceso por el que se podía llegar a pie sin cruzar el río.'],
 ['La Coracera','Castillo de la Coracera','San Martín de Valdeiglesias · Siglo XV',16,79,'Álvaro de Luna quiso proteger sus tierras y mostrar su poder. ¿Qué parte del castillo encaja mejor con ambos propósitos?',['La capilla para rezar','La gran torre del homenaje'],1,'La torre del homenaje era la torre principal. Su tamaño y solidez también transmitían la autoridad del señor.','Piensa en qué construcción destacaba desde lejos y ofrecía refugio.'],
 ['Alcalá','Alcalá la Vieja','Alcalá de Henares · Siglo X',82,71,'Una fortaleza andalusí se alzaba sobre el valle del Henares. Para estudiar cómo se vigilaban los caminos, ¿qué harías?',['Comprobar qué se ve desde el cerro','Contar los árboles actuales'],0,'La vista desde el cerro permite estudiar qué pasos se podían vigilar. El paisaje y la vegetación han cambiado con el tiempo.','Busca una prueba relacionada con el campo de visión.'],
 ['El Vellón','La atalaya de El Vellón','Valle del Jarama · Época andalusí',68,39,'El vigía descubre un peligro. Las atalayas formaban una red. ¿Qué característica ayuda a transmitir el aviso?',['Tener un patio de fiestas','Ver las torres vecinas'],1,'Las atalayas eran torres de vigilancia. Los avisos podían pasar de una a otra y llegar a las poblaciones cercanas.','Una señal visual debe poder verse desde otro puesto.'],
 ['El Paular','Santa María de El Paular','Rascafría · 1390',30,20,'Los primeros habitantes de esta cartuja eran monjes cartujos. Tenían espacios para la oración en común y otros para vivir en silencio. ¿Qué plano corresponde a la cartuja?',['Iglesia, claustro y celdas','Muralla, almenas y torre del homenaje'],0,'Una cartuja es un monasterio de la orden de los cartujos. Las celdas eran habitaciones individuales.','Busca una iglesia y habitaciones donde retirarse a meditar.']]
 let n=0,error=''
 function guardar(){
 const nueva=s.mayrit?.diploma&&s.sellos.length===6&&!s.fragmento
 if(nueva)s.fragmento=true
 op.guardar?.(structuredClone(s))
 if(nueva)op.resolver?.('mayrit')
 }
 const ciudad=S.Mayrit15(root,{imagen:op.imagen,estado:s.mayrit,guardar:x=>{s.mayrit=x;guardar()},region:abrir,completo:()=>s.fragmento})
 function abrir(){error='';guardar();draw();d.showModal()}
 function draw(){
 d.innerHTML='<header><strong>Los centinelas de Madrid</strong></header><section><aside><small>↑ N &nbsp; · &nbsp; MAPA ESQUEMÁTICO SIN ESCALA</small><div class="campo"><span>◆ Madrid</span></div></aside><article></article></section>'
 const h=d.firstChild,m=d.querySelector('.campo'),z=d.querySelector('article'),a=m.parentNode
 function btn(el,x,fn,on=false){let b=document.createElement('button');b.textContent=x;b.classList.toggle('sel',on);b.onclick=()=>{error='';fn();if(d.open)draw()};el.append(b);return b}
 const abrirCiudad=()=>{d.close();ciudad.abrir()}
 btn(h,(s.mayrit?.diploma?'✓ ':'')+'Mayrit',abrirCiudad)
 btn(h,'Observatorio',()=>d.close())
 sitios.forEach(([nombre,,,x,y],i)=>{const b=btn(m,(s.sellos.includes(i)?'✓ ':'')+nombre,()=>n=i,i===n);b.style.left=x+'%';b.style.top=y+'%'})
 a.insertAdjacentHTML('beforeend','<b>'+s.sellos.length+' de 6 sellos · '+(s.mayrit?.diploma?'Mayrit investigada':'Mayrit pendiente')+'</b>')
 if(s.fragmento)btn(a,'Fragmento recuperado · Ver reloj',()=>d.close())
 else if(s.sellos.length===6)btn(a,'Completar Mayrit',abrirCiudad)
 const [nombre,t,l,x,y,p,ops,ok,exp,pista]=sitios[n]
 z.innerHTML='<figure><img alt="Ilustración de '+t+'" src="'+op.imagen('lugar'+n)+'"><figcaption>Recreación artística</figcaption></figure><small>'+l+'</small><h2>'+t+'</h2><p>'+p+'</p>'
 if(s.sellos.includes(n)){
 z.insertAdjacentHTML('beforeend','<div role="status">✓ '+exp+'</div>')
 if(s.sellos.length<6)btn(z,'Siguiente parada',()=>n=sitios.findIndex((_,i)=>!s.sellos.includes(i)))
 else z.insertAdjacentHTML('beforeend','<p>'+(s.fragmento?'¡Has unido las dos investigaciones! El fragmento de muralla ya está en el reloj.':'Tienes los seis sellos. Resuelve la investigación de Mayrit para recuperar el fragmento.')+'</p>')
 }else{
 ops.forEach((v,i)=>btn(z,v,()=>{if(i===ok){s.sellos.push(n);guardar()}else error=pista}))
 if(error)z.insertAdjacentHTML('beforeend','<div role="status">'+error+'</div>')}
 }
 return {abrir,desmontar(){ciudad.desmontar();d.remove()}}
}
S.Centinelas16=Centinelas16;
})(typeof globalThis!=='undefined'?globalThis:this)
