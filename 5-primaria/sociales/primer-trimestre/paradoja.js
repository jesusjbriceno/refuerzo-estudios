;(function(g){
'use strict'
const S=g.Soc5=g.Soc5||{};
const banco=[
 ['Un escriba ha cambiado la capital del reino visigodo de Hispania. ¿Qué nombre recuperas?','Toledo','Córdoba','Granada',0,'La corte visigoda se estableció en Toledo.'],
 ['En el año 950 llega un mensaje de Córdoba. ¿Quién gobierna allí?','Un rey visigodo','Un califa','Un rey de taifa',1,'Abderramán III se proclamó califa en 929. Las primeras taifas llegaron después.'],
 ['Una acequia desvía agua hasta las parcelas. ¿Para qué se utiliza?','Para cobrar impuestos','Para moler el trigo a mano','Para regar los cultivos',2,'Las acequias son canales que conducen agua para el riego.'],
 ['¿Dónde se formaron los primeros núcleos cristianos de resistencia tras la conquista musulmana?','En las montañas del norte','En el valle del Guadalquivir','En las islas Baleares',0,'En el norte surgieron núcleos como Asturias y los de la zona pirenaica.'],
 ['Una mercadera supera en riqueza a un noble. ¿Qué puedes deducir?','Se convierte en noble al vender más','Debe abandonar el comercio','El dinero y los privilegios de nacimiento eran distintos',2,'La riqueza por sí sola no concedía los privilegios de la nobleza.'],
 ['Ves arcos apuntados, bóvedas de crucería y grandes vidrieras. ¿Qué estilo predomina?','Románico','Gótico','Visigodo',1,'Las tres pistas juntas son características del gótico.'],
 ['¿Qué prueba puedes estudiar directamente en el parque del Emir Mohamed I?','Un dibujo original de todas las casas','La muralla completa sin cambios','Un tramo de la muralla andalusí',2,'Las piedras conservadas son una fuente material. Una reconstrucción incluye hipótesis.'],
 ['En el III Concilio de Toledo de 589, ¿qué decisión tomó Recaredo?','Fundar el califato','Adoptar el catolicismo','Conquistar Granada',1,'Recaredo hizo pública su conversión al catolicismo en el concilio.'],
 ['Al desaparecer el califato de Córdoba en 1031, ¿qué ocurrió en al-Ándalus?','Se dividió en taifas','Volvió el Imperio romano','Se unió bajo un único rey cristiano',0,'Las taifas eran territorios con gobiernos propios.'],
 ['Una artesana quiere vender cerámica en una ciudad andalusí. ¿Adónde va?','Al alcázar','Al zoco','Al alminar',1,'El zoco era el mercado de la ciudad.'],
 ['Una crónica dice que los reinos cristianos siempre actuaron unidos. ¿Cómo la corriges?','Todos obedecían al mismo rey','Nunca pactaron con otros gobernantes','Hubo alianzas y conflictos entre distintos reinos',2,'Las fronteras y los pactos cambiaron a lo largo de los siglos.'],
 ['Una abadesa administra el almacén del monasterio. ¿A qué estamento pertenece?','Al clero','A la nobleza por administrar bienes','Al tercer estado por trabajar',0,'La abadesa dirigía una comunidad religiosa.'],
 ['Un cantero aprende otra forma de tallar en el Camino de Santiago. ¿Qué muestra su historia?','Solo viajaban mercancías','También circulaban conocimientos','Todos los edificios eran iguales',1,'Las rutas de peregrinación favorecían los intercambios culturales.'],
 ['¿Qué ventaja ofrecía una red de atalayas situadas a la vista unas de otras?','Transmitir avisos a distancia','Guardar el grano de cada villa','Organizar mercados cubiertos',0,'Los vigías podían comunicar señales a otros puestos.']]
S.bancoParadoja=banco;
function Paradoja17(root,op){
 const d=document.createElement('dialog');root.append(d);d.className='fin17'
 const temas=['Hispania visigoda','Al-Ándalus','Vida andalusí','Reinos cristianos','Sociedad medieval','Arte y peregrinación','Madrid medieval']
 const arte=['recaredo','moneda','huerta','valle','tejidos','roman','ayer']
 const ALTS={recaredo:'Retrato imaginado del rey Recaredo',moneda:'Moneda de plata con inscripciones de la ceca',huerta:'Huerta regada por una acequia',valle:'Valle del norte con montañas',tejidos:'Puesto de tejidos en el mercado',roman:'Paisaje de la Hispania romana',ayer:'Recreación imaginada de la fortaleza de Mayrit en el siglo IX',taller:'Taller medieval con objetos de distintas épocas','cronos-neutral':'Cronos, el guardián del tiempo, observa el reloj con gesto serio','leo-duda':'Leo, el personaje de la torre, pensativo ante un mensaje','vega-descubrimiento':'Vega descubre una pista entre los restos','cronos-celebracion':'Cronos celebra con las alas abiertas'}

 const eventos=['Fin del Imperio romano de Occidente','Inicio de la conquista musulmana de la Península','Proclamación del califato de Córdoba','Conquista de Granada por los Reyes Católicos']
 const fechas=[476,711,929,1492]
 const s={fase:0,orden:[],primera:[],pendientes:[],...structuredClone(op.estado||{})}
 let pista='',feedback='',ultimo=-1
 function save(){op.guardar?.(structuredClone(s))}
 function draw(){
 d.innerHTML='<header><b>LOS GUARDIANES DEL TIEMPO</b></header><section><aside></aside><article></article></section>'
 const h=d.firstChild,a=d.querySelector('aside'),z=d.querySelector('article')
 function btn(el,x,fn){let b=document.createElement('button');b.textContent=x;b.onclick=()=>{pista='';fn();save();if(d.open)draw()};el.append(b)}
 btn(h,'Observatorio',()=>d.close())
 function escena(f,k,t,p){
 a.innerHTML='<img alt="'+(ALTS[f]||t)+'" src="'+op.imagen(f)+'"><small>'+k+'</small>'
 z.innerHTML='<h2 tabindex="-1">'+t+'</h2><p>'+p+'</p>'
 }
 const puntos=s.primera.filter(Boolean).length
 const completo=s.primera.length===14
 if(s.fase===5&&completo&&!s.pendientes.length&&!feedback)s.fase=6
 if(s.fase===0){
 escena('cronos-neutral','EL ÚLTIMO DESAFÍO','La paradoja temporal','Leo coloca la última reliquia. El reloj da trece campanadas y las páginas de la historia se mezclan. Cronos encuentra una nota en el mecanismo. «Solo volveré a latir cuando descubráis qué puede suceder a la vez».')
 btn(z,'Examinar las anomalías',()=>s.fase++)
 }else if(s.fase===1){
 escena('taller','ANOMALÍA 1 / 3','Un objeto fuera de época','En un taller del siglo X alguien ha dejado tres objetos. Retira el que ha llegado del futuro.')
 ;['Un recipiente de barro','Una linterna de pilas','Una lámpara de aceite'].forEach((x,i)=>btn(z,x,()=>{if(i===1)s.fase++;else pista='El barro y el aceite ya se utilizaban entonces. Busca un objeto que necesite electricidad.'}))
 }else if(s.fase===2){
 escena('moneda','ANOMALÍA 2 / 3','El calendario roto','Elige los hechos del más antiguo al más reciente.')
 s.orden.forEach(i=>z.insertAdjacentHTML('beforeend','<div>✓ '+fechas[i]+' · '+eventos[i]+'</div>'))
 for(let i of [2,0,3,1])if(!s.orden.includes(i))btn(z,eventos[i],()=>{if(i===s.orden.length)s.orden.push(i);else pista='Busca el hecho del año '+fechas[s.orden.length]+'.'})
 if(s.orden.length===4)btn(z,'Ajustar las agujas',()=>s.fase++)
 }else if(s.fase===3){
 escena('leo-duda','ANOMALÍA 3 / 3','Dos noticias del año 950','Leo lee que en León gobernaba un rey y en Córdoba un califa. «¡Uno de los dos mensajes tiene la fecha equivocada!». ¿Tiene razón?')
 btn(z,'Sí, solo podía gobernar una persona',()=>pista='Piensa si ambos gobernantes dirigían el mismo territorio.')
 btn(z,'No, gobernaban territorios distintos',()=>s.fase++)
 }else if(s.fase===4){
 escena('vega-descubrimiento','EVALUACIÓN DEL TRIMESTRE','Las siete historias','¡Los dos mensajes eran ciertos! Ahora revisa dos pistas de cada viaje. Cada acierto al primer intento suma un punto. Al final podrás corregir solo las que fallen. Tu puntuación inicial se conserva.')
 btn(z,'Empezar las 14 preguntas',()=>s.fase++)
 }else if(s.fase===5){
 const i=feedback?ultimo:completo?s.pendientes[0]:s.primera.length
 const [q,x,y,w,ok,exp]=banco[i]
 escena(arte[i%7],feedback?'EXPLICACIÓN':completo?'REPASO · QUEDAN '+s.pendientes.length:'PREGUNTA '+(i+1)+' / 14',temas[i%7],q)
 if(feedback){
 z.insertAdjacentHTML('beforeend','<blockquote role="status"><b>'+feedback+'</b><br>'+exp+'</blockquote>')
 btn(z,completo&&!s.pendientes.length?'Ver el desenlace':completo?'Repasar pendientes':'Continuar',()=>{feedback='';if(completo&&!s.pendientes.length)s.fase=6})
 }else [x,y,w].forEach((v,j)=>btn(z,v,()=>{
 ultimo=i;const bien=j===ok
 if(!completo){s.primera.push(bien);if(!bien)s.pendientes.push(i)}
 else {s.pendientes.shift();if(!bien)s.pendientes.push(i)}
 feedback=bien?'¡Correcto!':'Volverás a esta pista.'
 
 }))
 if(s.primera.length===14)z.insertAdjacentHTML('beforeend','<p>Primer intento · '+puntos+' de 14</p>')
 }else{
 escena('cronos-celebracion','PRIMER INTENTO · '+puntos+' / 14','Guardián del Tiempo','El reloj da una sola campanada. En el atlas se iluminan a la vez León y Córdoba. Leo sonríe. «¡La historia tiene muchos lugares en una misma fecha!». Cronos abre las alas y la torre vuelve al presente.')
 z.insertAdjacentHTML('beforeend','<b>14 pistas resueltas · Aciertos iniciales</b>'+temas.map((x,i)=>'<div>'+x+' · '+(+s.primera[i]+ +s.primera[i+7])+'/2</div>').join(''))
 if(!s.fin){s.fin=true;save();op.resolver?.('paradoja')}
 btn(z,'Regresar a la torre',()=>d.close())
 }
 if(pista)z.insertAdjacentHTML('beforeend','<blockquote role="status">'+pista+'</blockquote>')
 d.scrollTop=0
 }
 return {abrir(){draw();d.showModal()},desmontar(){d.remove()}}
}
S.Paradoja17=Paradoja17;
})(typeof globalThis!=='undefined'?globalThis:this)
