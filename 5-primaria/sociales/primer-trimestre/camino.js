;(function(g){
'use strict'
const S=g.Soc5=g.Soc5||{};
function Camino14(root,op){
 const d=document.createElement('dialog')
 d.className='ruta14'
 root.append(d)
 const s={bolsa:[],paso:-1,parada:false,...structuredClone(op.estado||{})}
 let aviso='',ver=-1
 const sitios=['Roncesvalles','Puente la Reina','Burgos','León','Santiago']
 const guia=[
 ['En los Pirineos','Roncesvalles','Ane, hospitalera','Llevas días caminando. Tengo camas, caldo y un lugar para cuidar a los viajeros enfermos. ¿Qué edificio buscas?',['Un castillo','Un hospital de peregrinos'],1,'Los hospitales medievales también ofrecían descanso y acogida.','Un castillo defendía el territorio. Busca un lugar que acoja a los caminantes.'],
 ['El río Arga','Puente la Reina','Martín, cantero','El río separa los dos barrios. ¿Qué obra permite que peregrinos, animales y mercancías crucen juntos sin barca?',['Un puente de piedra','Una muralla'],0,'Aquí se unen caminos que llegan desde Roncesvalles y Somport. El puente facilita el paso y el comercio.','Una muralla protege una villa. Necesitamos salvar la distancia entre las orillas.'],
 ['El mercado','Burgos','Sol, mercadera','Traigo paños para vender. Ayer enseñé a una tejedora de aquí una nueva forma de teñir la lana. ¿Qué ha viajado conmigo?',['Solo mercancías','Mercancías y conocimientos'],1,'Al encontrarse, las personas intercambiaban técnicas, relatos, palabras e ideas.','Piensa en lo que aprendió la tejedora, además de lo que compró.'],
 ['El patio de los arcos','León','Nuño, monje','En mi comunidad rezamos, trabajamos y leemos. Desde las galerías del claustro llegamos a la iglesia y al comedor. ¿Dónde vivimos?',['En un monasterio','En una lonja'],0,'El claustro es un patio rodeado de galerías. Algunas comunidades monásticas también hospedaban a peregrinos.','En una lonja se comercia. Busca el hogar de una comunidad religiosa.'],
 ['La meta en Galicia','Santiago','Elvira, peregrina','He viajado por devoción hasta el lugar donde, según la tradición, está la tumba del apóstol Santiago. ¿Qué edificio es nuestra meta?',['La iglesia catedral','La casa del concejo'],0,'La catedral es la iglesia donde tiene su sede el obispo. La vieira es un símbolo de esta peregrinación.','El concejo gobierna la ciudad. Elvira busca un lugar de culto.']]
 const equip=['Bordón','Yelmo','Calabaza de agua','Tintero','Capa de lana','Laúd']
 const pistas=['Empieza en el extremo oriental, junto a los Pirineos.','Avanza una parada hacia el oeste hasta el cruce del río.','Busca la ciudad entre Puente la Reina y León.','Avanza al oeste de Burgos, sin llegar aún a Galicia.','Termina en Galicia, en el extremo occidental.']
 function guardar(){
 if(s.paso===5&&s.maestro&&!s.concha){s.concha=true;op.resolver?.('camino')}
 op.guardar?.(structuredClone(s))}
 const taller=S.Canteria(root,{imagen:op.imagen,estado:s.taller,guardar:x=>{s.taller=x;guardar()},resolver:()=>{s.maestro=true;guardar()},ruta:()=>{ver=-1;aviso='';abrir()},completo:()=>s.concha})
 function abrir(){draw();d.showModal()}
 function draw(){
 d.innerHTML='<header><b>✦ El Camino de las Estrellas</b></header><main><aside></aside><article></article></main><footer></footer>'
 const [h,m,f]=d.children,z=m.lastChild,a=m.firstChild
 function btn(el,x,fn,on=false){
 let b=document.createElement('button');b.textContent=x;b.classList.toggle('elegido',on)
 b.onclick=()=>{aviso='';fn();guardar();if(d.open)draw()};el.append(b);return b}
 const ir=()=>{d.close();taller.abrir()}
 btn(h,s.maestro?'✓ Cantería':'Cantería',ir)
 btn(h,'Observatorio',()=>d.close())
 a.innerHTML='<img alt="Peregrino ante un puente de piedra" src="'+op.imagen('peregrino')+'"><div>CAMINO FRANCÉS · SIGLO XIII<br><strong>'+Math.max(0,s.paso)+' de 5 encuentros</strong></div>'
 function intro(k,l,p){z.innerHTML='<small>'+k+'</small><h2>'+l+'</h2><p>'+p+'</p>'}
 if(ver>=0){intro('MEMORIA DEL VIAJE',sitios[ver],guia[ver][6]);btn(z,'Seguir viaje',()=>ver=-1)}
 else if(s.paso<0){
 intro('PREPARATIVOS','¿Qué llevas en el zurrón?','Viajas a pie por el norte de la Península. Elige tres objetos para apoyarte, llevar agua y protegerte del frío.')
 const box=document.createElement('div');z.append(box)
 equip.forEach((v,i)=>btn(box,v,()=>{if(s.bolsa.includes(i))s.bolsa=s.bolsa.filter(x=>x!==i);else if(s.bolsa.length<3)s.bolsa.push(i);else aviso='Toca un objeto elegido para dejarlo.'},s.bolsa.includes(i)))
 btn(z,'Emprender viaje',()=>{if([0,2,4].every(i=>s.bolsa.includes(i)))s.paso=0;else aviso='El bordón es un bastón. Busca también un recipiente y una prenda de abrigo.'})}
 else if(s.paso===5){
 intro('SANTIAGO DE COMPOSTELA',s.concha?'🐚 ¡Concha recuperada!':'Has llegado a Santiago',s.concha?'Tu maestría de cantería y los cinco encuentros han encendido la sexta pieza del reloj. Recorre el mapa para recordar lo aprendido.':'Ya tienes los cinco encuentros. Completa los dos planos y el dictamen de cantería para conseguir la concha.')
 btn(z,s.concha?'Ver el reloj':'Ir a cantería',s.concha?()=>d.close():ir)}
 else if(!s.parada){intro('LEE EL MAPA','¿Adónde vamos?',pistas[s.paso]+' Toca el lugar en el mapa inferior.');if(s.paso)z.insertAdjacentHTML('beforeend','<blockquote>'+guia[s.paso-1][6]+'</blockquote>')}
 else{
 let [k,l,n,p,ops,ok,info,error]=guia[s.paso]
 intro(k,l,'<b>'+n+'</b><br>'+p)
 if(s.acierto){z.insertAdjacentHTML('beforeend','<blockquote>'+info+'</blockquote>');btn(z,s.paso===4?'Terminar ruta':'Volver al mapa',()=>{s.acierto=s.parada=false;s.paso++})}
 else ops.forEach((x,i)=>btn(z,x,()=>{if(i===ok)s.acierto=true;else aviso=error}))}
 z.insertAdjacentHTML('beforeend','<div role="status">'+aviso+'</div>')
 f.innerHTML='<small>← OESTE · GALICIA &nbsp; / &nbsp; MAPA ESQUEMÁTICO · SIN ESCALA &nbsp; / &nbsp; PIRINEOS · ESTE →</small><nav></nav>'
 for(let i=4;i>=0;i--)btn(f.lastChild,(i<s.paso?'✓ ':'')+sitios[i],()=>{if(i<s.paso)ver=i;else if(s.paso<0)aviso='Prepara primero tu equipaje.';else if(i===s.paso){s.parada=true;ver=-1}else aviso='Todavía queda camino. Sigue las pistas sin saltarte paradas.'},i===ver||(ver<0&&s.parada&&i===s.paso))
 }
 return {abrir,desmontar(){taller.desmontar();d.remove()}}
}
S.Camino14=Camino14;
})(typeof globalThis!=='undefined'?globalThis:this)
